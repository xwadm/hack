#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# HackLabs – Docker 部署（DockerLabs 风格）
# 用法：sudo bash deploy.sh
# ─────────────────────────────────────────────────────────────────

# ── 颜色（使用 $'…' 确保转义序列在赋值时被解析） ──
RED=$'\033[0;31m'; GREEN=$'\033[0;32m'; YELLOW=$'\033[1;33m'
CYAN=$'\033[0;36m'; BOLD=$'\033[1m'; DIM=$'\033[2m'; NC=$'\033[0m'

CONTAINER_NAME="hacklabs"
IMAGE_NAME="hacklabs:latest"
NET_NAME="hacklabs_net"
SHIM="macvlan0"

log()  { echo "${GREEN}[+]${NC} $1"; }
warn() { echo "${YELLOW}[!]${NC} $1"; }
err()  { echo "${RED}[✗] $1${NC}"; exit 1; }

# ── 横幅 ──
clear
echo ""
echo "${RED}    __  __              __    __           __         ${NC}"
echo "${RED}   / / / /____ _ _____ / /__ / /   ____ _ / /_   _____${NC}"
echo "${RED}  / /_/ // __ \`// ___// //_// /   / __ \`// __ \\ / ___/${NC}"
echo "${RED} / __  // /_/ // /__ / ,<  / /___/ /_/ // /_/ /(__  ) ${NC}"
echo "${RED}/_/ /_/ \\__,_/ \\___//_/|_|/_____/\\__,_//_.___//____/  ${NC}"
echo ""
echo "  ${DIM}故意留有漏洞的实验室 · 作者 afsh4ck${NC}"
echo "  ${RED}[!] 警告：仅限在隔离且受控的环境中使用${NC}"
echo ""

# ── 检查 root 权限 ──
[[ $EUID -ne 0 ]] && err "请使用 root 权限执行：${YELLOW}sudo bash deploy.sh${NC}"

# ── 检查 Docker ──
if ! command -v docker &>/dev/null; then
    echo "${YELLOW}[!]${NC} 系统中未安装 Docker。"
    read -rp "    是否现在安装 Docker？(y/n): " INSTALL_DOCKER
    if [[ "$INSTALL_DOCKER" =~ ^[yYsS]$ ]]; then
        log "正在安装 Docker..."
        apt-get update -qq
        apt-get install -y -qq docker.io > /dev/null 2>&1 || err "安装 Docker 失败。"
        systemctl enable --now docker > /dev/null 2>&1
        log "Docker 安装成功。"
    else
        err "部署 HackLabs 需要 Docker。"
    fi
fi

if ! docker info &>/dev/null; then
    echo "${YELLOW}[!]${NC} Docker 服务未运行。"
    read -rp "    是否现在启动 Docker？(y/n): " START_DOCKER
    if [[ "$START_DOCKER" =~ ^[yYsS]$ ]]; then
        systemctl start docker
        sleep 2
        docker info &>/dev/null || err "无法启动 Docker。"
        log "Docker 已启动。"
    else
        err "部署 HackLabs 需要 Docker 处于运行状态。"
    fi
fi

# ── 检测网络接口 ──
IFACE="eth0"
if ! ip link show "$IFACE" &>/dev/null; then
    IFACE=$(ip route | awk '/default/{print $5; exit}')
    [[ -z "$IFACE" ]] && err "未检测到任何活动网络接口。"
    warn "eth0 不可用 — 改用 ${BOLD}$IFACE${NC}"
fi

HOST_IP_CIDR=$(ip -4 addr show "$IFACE" | grep -oP '(?<=inet\s)\d+\.\d+\.\d+\.\d+/\d+' | head -1)
[[ -z "$HOST_IP_CIDR" ]] && err "无法检测到 $IFACE 的 IP 地址。"

# 提取各组成部分
HOST_IP=$(echo "$HOST_IP_CIDR" | cut -d/ -f1)
CIDR_MASK=$(echo "$HOST_IP_CIDR" | cut -d/ -f2)
NET_BASE=$(echo "$HOST_IP" | grep -oP '^\d+\.\d+\.\d+')

# 计算正确的网络地址（供 Docker macvlan 使用）
IFS='.' read -r O1 O2 O3 O4 <<< "$HOST_IP"
if [[ "$CIDR_MASK" -eq 24 ]]; then
    NETWORK_ADDR="${O1}.${O2}.${O3}.0"
elif [[ "$CIDR_MASK" -eq 16 ]]; then
    NETWORK_ADDR="${O1}.${O2}.0.0"
elif [[ "$CIDR_MASK" -eq 8 ]]; then
    NETWORK_ADDR="${O1}.0.0.0"
else
    NETWORK_ADDR="${O1}.${O2}.${O3}.0"
fi
SUBNET="${NETWORK_ADDR}/${CIDR_MASK}"

GATEWAY=$(ip route | awk "/default.*$IFACE/{print \$3; exit}")
[[ -z "$GATEWAY" ]] && GATEWAY=$(ip route | awk '/default/{print $3; exit}')
[[ -z "$GATEWAY" ]] && err "无法检测到网关。"

log "检测到网络：${BOLD}$SUBNET${NC} 位于 ${BOLD}$IFACE${NC}（网关 ${BOLD}$GATEWAY${NC}）"

# ── 在 .100–.199 范围内选择一个空闲 IP ──
CONTAINER_IP=""
while read -r OCTET; do
    CANDIDATE="${NET_BASE}.${OCTET}"
    ping -c1 -W1 "$CANDIDATE" &>/dev/null 2>&1 || { CONTAINER_IP="$CANDIDATE"; break; }
done < <(shuf -i 100-199)
[[ -z "$CONTAINER_IP" ]] && err "在 ${NET_BASE}.100-199 中未找到任何空闲 IP。"
log "为实验室分配 IP：${BOLD}${CONTAINER_IP}${NC}"

# ── 清理之前的实例 ──
warn "正在清理之前的实例（如果存在）..."
docker stop  "$CONTAINER_NAME" &>/dev/null || true
docker rm    "$CONTAINER_NAME" &>/dev/null || true
docker network rm "$NET_NAME"  &>/dev/null || true
ip link del  "$SHIM"           &>/dev/null || true

# ── 清理函数（Ctrl+C） ──
cleanup() {
    echo ""
    warn "正在停止实验室..."
    docker stop  "$CONTAINER_NAME" &>/dev/null || true
    docker rm    "$CONTAINER_NAME" &>/dev/null || true
    docker network rm "$NET_NAME"  &>/dev/null || true
    ip link del  "$SHIM"           &>/dev/null || true
    echo "${GREEN}[+] 实验室已成功移除。再见！${NC}"
    echo ""
    exit 0
}
trap cleanup SIGINT SIGTERM

# ── 构建 Docker 镜像 ──
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GIT_HASH=$(git -C "$SCRIPT_DIR" rev-parse --short HEAD 2>/dev/null || date +%s)
log "正在构建 Docker 镜像..."
docker build -t "$IMAGE_NAME" --build-arg CACHEBUST="$GIT_HASH" "$SCRIPT_DIR" --quiet \
    || err "构建 Docker 镜像失败。"

# ── 创建 macvlan 网络 ──
log "正在创建 macvlan 网络 '${BOLD}$NET_NAME${NC}'..."
docker network create \
    --driver macvlan \
    --subnet="$SUBNET" \
    --gateway="$GATEWAY" \
    --opt parent="$IFACE" \
    "$NET_NAME" > /dev/null \
    || err "无法创建 macvlan 网络。"

# ── 创建 macvlan 垫片，使主机能够访问容器 ──
ip link add "$SHIM" link "$IFACE" type macvlan mode bridge 2>/dev/null || true
ip addr add "${NET_BASE}.200/32" dev "$SHIM"               2>/dev/null || true
ip link set "$SHIM" up
ip route add "${CONTAINER_IP}/32" dev "$SHIM"              2>/dev/null || true

# ── 启动容器 ──
log "正在启动 HackLabs 容器..."
docker run -d \
    --name "$CONTAINER_NAME" \
    --network "$NET_NAME" \
    --ip "$CONTAINER_IP" \
    --hostname hacklabs \
    --cap-add NET_ADMIN \
    -v hacklabs_db:/app/data \
    -v hacklabs_uploads:/app/uploads \
    -v hacklabs_logs:/app/logs \
    "$IMAGE_NAME" > /dev/null \
    || err "无法启动容器。"

# ── 等待 HTTP 服务就绪 ──
echo -n "${GREEN}[+]${NC} 正在等待服务启动"
sleep 5
for _ in $(seq 1 30); do
    curl -sf --connect-timeout 1 "http://${CONTAINER_IP}" &>/dev/null && break
    echo -n "."
    sleep 1
done
echo ""

# ── 信息面板 ──
echo ""
echo "  ${GREEN}════════════════════════════════════════════════════${NC}"
echo "  ${BOLD}${GREEN}  ✓  实验室部署成功${NC}"
echo "  ${GREEN}════════════════════════════════════════════════════${NC}"
echo ""
echo "  ${CYAN}${BOLD}  目标 IP：   ${CONTAINER_IP}${NC}"
echo ""
echo "  ${DIM}  HTTP  →  http://${CONTAINER_IP}${NC}"
echo "  ${DIM}  FTP   →  ftp://${CONTAINER_IP}  (端口 21)${NC}"
echo "  ${DIM}  SSH   →  ssh user@${CONTAINER_IP}  (端口 22)${NC}"
echo "  ${DIM}  SMB   →  //${CONTAINER_IP}/  (端口 445)${NC}"
echo ""
echo "  ${DIM}  nmap -sV -p 21,22,80,445 ${CONTAINER_IP}${NC}"
echo ""
echo "  ${GREEN}════════════════════════════════════════════════════${NC}"
echo ""
echo "  ${YELLOW}  按 Ctrl+C 停止实验室${NC}"
echo ""

# ── 打开 Firefox ──
# 如果用户的会话中已打开 Firefox，则在同一个会话中（相同的登录配置文件、扩展等）打开新标签页。
_BROWSER_USER="${SUDO_USER:-}"
if [[ -n "$_BROWSER_USER" ]]; then
    _FF=$(command -v firefox-esr 2>/dev/null || command -v firefox 2>/dev/null)
    if [[ -n "$_FF" ]]; then
        _URL="http://${CONTAINER_IP}"
        _FF_PID=$(pgrep -u "$_BROWSER_USER" -x firefox | head -1)
        [[ -z "$_FF_PID" ]] && _FF_PID=$(pgrep -u "$_BROWSER_USER" -x firefox-esr | head -1)

        # 尝试继承用户实际会话的图形环境。
        _DISPLAY=":0"
        _DBUS=""
        if [[ -n "$_FF_PID" ]] && [[ -r "/proc/${_FF_PID}/environ" ]]; then
            _ENV_DUMP=$(tr '\0' '\n' < "/proc/${_FF_PID}/environ" 2>/dev/null || true)
            _DISPLAY=$(printf '%s\n' "$_ENV_DUMP" | awk -F= '/^DISPLAY=/{print $2; exit}')
            _DBUS=$(printf '%s\n' "$_ENV_DUMP" | awk -F= '/^DBUS_SESSION_BUS_ADDRESS=/{print substr($0,index($0,$2)); exit}')
            [[ -z "$_DISPLAY" ]] && _DISPLAY=":0"
        fi

        if [[ -n "$_FF_PID" ]]; then
            # Firefox 已打开：强制在现有会话中打开新标签页。
            if [[ -n "$_DBUS" ]]; then
                sudo -u "$_BROWSER_USER" env DISPLAY="$_DISPLAY" \
                    DBUS_SESSION_BUS_ADDRESS="$_DBUS" \
                    HOME="/home/${_BROWSER_USER}" \
                    "$_FF" --new-tab "$_URL" &>/dev/null &
            else
                sudo -u "$_BROWSER_USER" env DISPLAY="$_DISPLAY" \
                    HOME="/home/${_BROWSER_USER}" \
                    "$_FF" --new-tab "$_URL" &>/dev/null &
            fi
        else
            # 未打开 Firefox：使用用户的正常配置文件启动。
            sudo -u "$_BROWSER_USER" env DISPLAY="$_DISPLAY" \
                HOME="/home/${_BROWSER_USER}" \
                "$_FF" "$_URL" &>/dev/null &
        fi
    fi
fi

# ── 保持脚本运行，直到按下 Ctrl+C ──
while true; do
    # 检查容器是否仍在运行
    if ! docker inspect -f '{{.State.Running}}' "$CONTAINER_NAME" &>/dev/null 2>&1; then
        echo ""
        warn "容器意外停止。"
        break
    fi
    sleep 5
done