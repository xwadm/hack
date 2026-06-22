#!/bin/sh
set -e

echo ''
echo '    __  __              __    __           __         '
echo '   / / / /____ _ _____ / /__ / /   ____ _ / /_   _____'
echo '  / /_/ // __ `// ___// //_// /   / __ `// __ \ / ___/'
echo ' / __  // /_/ // /__ / ,<  / /___/ /_/ // /_/ /(__  ) '
echo '/_/ /_/ \__,_/ \___//_/|_|/_____/\__,_//_.___//____/  '
echo ''
echo '  故意留有漏洞的实验室 · 作者 afsh4ck'
echo '  [!] 警告：此应用故意留有漏洞。仅限在隔离环境中使用。'
echo ''

# 如果数据库文件丢失（可能因挂载卷而被删除），则重新初始化数据库
if [ ! -f /app/data/hacklabs.db ]; then
    echo '  [*] 正在初始化数据库...'
    python /app/init_db.py
fi

# 检测容器 IP
IP=$(hostname -i 2>/dev/null | awk '{print $1}')

echo '  ╔════════════════════════════════════════════════════════════╗'
printf '  ║  目标机器 IP:  http://%-32s║\n' "${IP}"
echo '  ╚════════════════════════════════════════════════════════════╝'
echo ''
echo "  HTTP  →  http://${IP}"
echo "  FTP   →  ${IP}:21"
echo "  SSH   →  ${IP}:22"
echo "  SMB   →  ${IP}:445"
echo ''

# ── SSH 服务 ────────────────────────────────────────────────
echo '  [*] 正在配置 SSH...'
mkdir -p /var/run/sshd /run/sshd
ssh-keygen -A 2>/dev/null || true
cat >> /etc/ssh/sshd_config << 'SSHEOF'
PasswordAuthentication yes
PermitRootLogin no
UsePAM no
StrictModes no
MaxAuthTries 100
MaxStartups 200:30:400
LoginGraceTime 120
SSHEOF
/usr/sbin/sshd
sleep 1

# ── Samba 服务及相关共享 ───────────────────────────────────
echo '  [*] 正在配置 SMB...'
mkdir -p /var/run/samba /var/lib/samba/private /var/log/samba
mkdir -p /srv/smb/hacklabs /srv/smb/admin_backup
printf 'HL{smb_sh4r3_3num3r4ti0n_succ3ss}\n'  > /srv/smb/hacklabs/flag.txt
printf 'HackLabs 内部文件共享。\n'        > /srv/smb/hacklabs/README.txt
printf 'HL{4dm1n_b4ckup_3xf1ltr4ti0n}\n'       > /srv/smb/admin_backup/root.txt
printf 'admin:Summer2019!\n'                    > /srv/smb/admin_backup/passwords.txt
chmod -R 755 /srv/smb/
cat > /etc/samba/smb.conf << 'SMBEOF'
[global]
   workgroup = WORKGROUP
   server string = HackLabs
   security = user
   map to guest = Never
   ntlm auth = ntlmv1-permitted
   lanman auth = no
   disable netbios = yes
   smb ports = 445
   min protocol = NT1

[hacklabs]
   path = /srv/smb/hacklabs
   comment = HackLabs 文件
   browseable = yes
   writable = no
   valid users = admin alice bob charlie dave

[admin_backup]
   path = /srv/smb/admin_backup
   comment = 管理员备份（受限）
   browseable = yes
   writable = no
   valid users = admin
SMBEOF

# ── FTP 服务（真实 vsftpd）──────────────────────────────────
echo '  [*] 正在配置 FTP (vsftpd)...'
mkdir -p /var/run/vsftpd/empty
cat > /etc/vsftpd.conf << FTPEOF
listen=YES
listen_ipv6=NO
anonymous_enable=NO
local_enable=YES
write_enable=NO
local_umask=022
dirmessage_enable=YES
connect_from_port_20=YES
chroot_local_user=YES
allow_writeable_chroot=YES
secure_chroot_dir=/var/run/vsftpd/empty
pam_service_name=vsftpd
pasv_enable=YES
pasv_min_port=40000
pasv_max_port=40010
pasv_address=${IP}
user_config_dir=/etc/vsftpd/users
FTPEOF

# ── 创建实验室用户 ────────────────────────────
echo '  [*] 正在创建实验室用户...'
for entry in "admin:password1" "alice:Password1" "bob:welcome1" "charlie:changeme" "dave:P@ssw0rd"; do
    u=$(echo "$entry" | cut -d: -f1)
    p=$(echo "$entry" | cut -d: -f2-)
    id "$u" >/dev/null 2>&1 || useradd -m -s /bin/bash "$u"
    printf '%s:%s\n' "$u" "$p" | chpasswd
    printf '%s\n%s\n' "$p" "$p" | smbpasswd -s -a "$u" 2>/dev/null || true
done

# ── 主机名 ─────────────────────────────────────────────────
hostname hacklabs 2>/dev/null || true
echo 'hacklabs' > /etc/hostname 2>/dev/null || true

# ── 各服务中的标志（每个服务单独设置）─────
# SSH 标志：仅存放在家目录中 → 通过 SSH 连接后可见
printf 'HL{ssh_brut3f0rc3_l0gin_succ3ss}\n' > /home/admin/user.txt
chmod 644 /home/admin/user.txt
for u in alice bob charlie dave; do
    printf 'HL{%s_ssh_l0gin_succ3ss}\n' "$u" > /home/${u}/user.txt 2>/dev/null || true
    chmod 644 /home/${u}/user.txt 2>/dev/null || true
done

# FTP 标志：存放在专用目录 → vsftpd 会将其 chroot 到该处（SSH 下不可见）
mkdir -p /etc/vsftpd/users /home/admin/ftp
printf 'HL{ftp_cr3d3nti4ls_r3us3d}\n' > /home/admin/ftp/ftp_flag.txt
chmod 755 /home/admin/ftp
chmod 644 /home/admin/ftp/ftp_flag.txt
# 配置 vsftpd，使 admin 用户登录后的根目录为 /home/admin/ftp
printf 'local_root=/home/admin/ftp\n' > /etc/vsftpd/users/admin

# ── 权限提升漏洞（SSH）────────────────────────────────
echo '  [*] 正在配置权限提升途径...'

# root 标志（所有途径的最终目标）
printf 'HL{r00t_pr1v3sc_succ3ss}\n' > /root/root.txt

# 最终 Boss 标志（专用位置 root/final_boss）
mkdir -p /root/final_boss
printf 'HL{f1n4l_b055_0v3rdr1v3}\n' > /root/final_boss/final_flag.txt

# A05 – 安全配置错误：标志位于 static/files/（暴露的目录列表）
# 文件 A05-flag.txt 位于应用程序源代码的 static/files/ 内
chmod 600 /root/root.txt 2>/dev/null || true
chmod 600 /root/final_boss/final_flag.txt 2>/dev/null || true

# --- admin：完整 sudo 权限（用于检查机器上的权限）---
mkdir -p /etc/sudoers.d
printf 'admin ALL=(ALL) NOPASSWD: ALL\n' > /etc/sudoers.d/admin
chmod 440 /etc/sudoers.d/admin 2>/dev/null || true

# --- bob：sudo 错误配置 → vim（GTFOBins：sudo vim -c ':!/bin/bash'）---
printf 'bob ALL=(ALL) NOPASSWD: /usr/bin/vim\n' > /etc/sudoers.d/bob
chmod 440 /etc/sudoers.d/bob 2>/dev/null || true

# --- dave：sudo 错误配置 → find（GTFOBins：sudo find . -exec /bin/bash \; -quit）---
printf 'dave ALL=(ALL) NOPASSWD: /usr/bin/find\n' > /etc/sudoers.d/dave
chmod 440 /etc/sudoers.d/dave 2>/dev/null || true

# --- alice：python3 具有 SUID 权限（python3 -c 'import os; os.setuid(0); os.system("/bin/bash")') ---
# 在 python:3.11-slim 镜像中，二进制文件位于 /usr/local/bin/python3
chmod u+s /usr/local/bin/python3 2>/dev/null || chmod u+s /usr/bin/python3 2>/dev/null || true
cat > /home/alice/note.txt << 'ALICEEOF'
如果你是从 A03 - 命令注入来到这里的，你还没有完成。

要获得实验的标志，你必须将权限提升到 root 并读取 /root/root.txt。
提示：枚举 SUID 二进制文件，并在提权之前稳定你的 TTY。
ALICEEOF
chown alice:alice /home/alice/note.txt 2>/dev/null || true
chmod 644 /home/alice/note.txt 2>/dev/null || true

# --- charlie：一个全局可写的 cron 脚本，由 root 每分钟执行一次 ---
mkdir -p /opt/scripts
cat > /opt/scripts/cleanup.sh << 'CRONEOF'
#!/bin/bash
# 维护清理脚本 - 由 root 每分钟运行一次
find /tmp -type f -mmin +60 -delete 2>/dev/null
CRONEOF
chown root:root /opt/scripts/cleanup.sh
chmod 777 /opt/scripts/cleanup.sh
printf '* * * * * root /opt/scripts/cleanup.sh\n' > /etc/cron.d/maintenance
chmod 644 /etc/cron.d/maintenance
# 在 charlie 的家目录中提供提示
printf '提示：检查此系统上自动运行的任务...\n' > /home/charlie/note.txt
chmod 644 /home/charlie/note.txt 2>/dev/null || true

# 启动 cron（charlie 提权途径所必需）
cron 2>/dev/null || true

echo '  [+] 提权途径已配置。'

/usr/sbin/smbd 2>/dev/null &
/usr/sbin/vsftpd &
sleep 1
echo '  [+] FTP、SSH 和 SMB 已就绪。'

# 运行 Flask（FTP/SSH/SMB 由上述真实系统服务处理）
exec python /app/app.py

# 在 443 端口启动一个小型 HTTPS 重定向器，将所有请求重定向到 HTTP。
# 这可以确保那些自动升级到 HTTPS 的客户端仍能访问应用程序。
cat > /app/https_redirect.py << 'PY'
#!/usr/bin/env python3
from http.server import BaseHTTPRequestHandler, HTTPServer
import ssl
import os

IP = os.environ.get('IP', '127.0.0.1')
PORT = 443

class RedirectHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        location = f'http://{IP}{self.path}'
        self.send_response(302)
        self.send_header('Location', location)
        self.end_headers()
    def do_POST(self):
        location = f'http://{IP}{self.path}'
        self.send_response(302)
        self.send_header('Location', location)
        self.end_headers()
    def log_message(self, format, *args):
        return

if __name__ == '__main__':
    cert = '/app/redirect.crt'
    key  = '/app/redirect.key'
    # 如果证书缺失，生成自签名证书
    if not (os.path.exists(cert) and os.path.exists(key)):
        try:
            os.system(f"openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout {key} -out {cert} -subj '/CN={IP}' >/dev/null 2>&1")
        except Exception:
            pass
    httpd = HTTPServer(('', PORT), RedirectHandler)
    try:
        httpd.socket = ssl.wrap_socket(httpd.socket, certfile=cert, keyfile=key, server_side=True)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
PY

chmod +x /app/https_redirect.py || true
# 为容器 IP 生成带有 SAN 的自签名证书（如果可用，使用 openssl -addext）
if [ ! -f /app/redirect.crt ] || [ ! -f /app/redirect.key ]; then
    echo "  [*] 正在为 HTTPS 重定向生成自签名证书..."
    if command -v openssl >/dev/null 2>&1; then
        # 尝试使用 -addext（OpenSSL >=1.1.1）
        openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
            -keyout /app/redirect.key -out /app/redirect.crt -subj "/CN=${IP}" \
            -addext "subjectAltName=IP:${IP}" >/dev/null 2>&1 || \
        {
            # 后备方案：为 SAN 创建一个最小配置文件
            cat > /tmp/openssl_san.cnf <<-EOF
[req]
distinguished_name = req_distinguished_name
[req_distinguished_name]
[v3_req]
subjectAltName = @alt_names
[alt_names]
IP.1 = ${IP}
EOF
            openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
                -keyout /app/redirect.key -out /app/redirect.crt -subj "/CN=${IP}" \
                -extensions v3_req -config /tmp/openssl_san.cnf >/dev/null 2>&1 || true
        }
    fi
fi

# 为重定向器导出 IP 并启动它
IP=${IP} python /app/https_redirect.py &

exec python /app/app.py