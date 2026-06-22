// ── HackLabs 主脚本 ──────────────────────────────────────────────

// ── 翻译 ─────────────────────────────────────────────────
const T = {
  es: {
    home: "首页",
    logout: "退出",
    footer_warning: "仅限隔离环境中的教育用途",
    modal_title: "实验解析",
    btn_resolution: "查看解析",
    close: "关闭",
    cat_owasp_top_10: "OWASP Top 10",
    cat_extras: "额外",
    cat_vulnerabilidades: "漏洞",
    cat_ia_attacks: "AI攻击",
    labs: "实验室",
    resolution_steps: "利用步骤",
    tools_label: "工具",
    // 首页
    badge_text: "故意存在漏洞 · 仅供教育用途",
    filter_label: "过滤:",
    filter_all: "全部",
    open_lab: "打开实验",
    test_credentials: "用户与密码",
    col_username: "用户名",
    col_password: "密码",
    col_hash: "MD5哈希值",
    col_role: "角色",
    stat_total: "实验总数",
    stat_critical: "严重",
    stat_high: "高",
    stat_medium: "中",
    hero_by: "道德黑客平台，由",
    hero_rest:
      "使用Burp Suite、sqlmap、hydra以及Kali Linux的其他工具，练习OWASP Top 10 (2021) 及更多。",
    lab_cat_count: "个实验",
    // A05 错误配置
    misconfig_title: "不安全配置",
    misconfig_item1: "无需认证即可访问的管理面板",
    misconfig_item2: "暴露的Git仓库",
    misconfig_item3: "错误中暴露的完整服务器堆栈跟踪",
    misconfig_item4: "无需认证即可访问的内部用户API",
    misconfig_hint: "使用目录模糊测试工具来发现暴露的端点。",
    misconfig_admin_panel: "管理面板 — 无需认证",
    // 共享表单标签
    lbl_username: "用户名",
    lbl_password: "密码",
    lbl_search: "搜索",
    lbl_search_products: "搜索产品",
    lbl_host_ip: "主机 / IP",
    lbl_output: "输出",
    lbl_result: "结果",
    lbl_target_url: "目标URL",
    lbl_file_path: "文件路径",
    lbl_xml_payload: "XML负载",
    lbl_jwt_token: "JWT令牌",
    // 共享按钮
    btn_login: "登录",
    btn_search: "搜索",
    btn_render: "渲染",
    btn_fetch: "获取",
    gh_star_tooltip: "在GitHub上星标",
    btn_read: "读取",
    btn_ping: "Ping",
    btn_upload: "上传文件",
    btn_parse_xml: "解析XML",
    btn_go: "前往目标",
    btn_change_pw: "修改密码",
    btn_post_comment: "发表评论",
    btn_continue: "继续",
    btn_verify: "验证",
    btn_send_put: "发送PUT",
    btn_launch_csrf: "发起CSRF",
    // 共享占位符
    ph_search: "搜索...",
    ph_search_products: "搜索产品...",
    ph_redirect_url: "https://ejemplo.com/dashboard",
    ph_comment_name: "名称",
    ph_new_email: "nuevo@email.com",
    // SSTI
    ssti_label: "模板输入",
    ssti_rendered: "渲染输出",
    // 开放重定向
    or_desc: "此门户网站在完成操作后重定向用户。目标参数未经验证。",
    or_examples: "示例",
    or_comment1: "# 重定向到外部站点（钓鱼）",
    or_comment2: "# 绕过基础过滤器",
    // JWT
    jwt_generate: "生成令牌",
    jwt_btn_gen: "生成JWT",
    jwt_secret_used: "使用的密钥:",
    jwt_verify: "验证 / 操作令牌",
    jwt_btn_verify: "验证",
    jwt_decoded: "解码后的负载",
    // 反序列化
    deser_title: "反序列化Python对象（pickle）",
    deser_label: "负载（base64 pickle）",
    deser_ph: "输入一个base64序列化的pickle对象...",
    deser_btn: "反序列化",
    deser_example: "安全示例（字典）:",
    deser_result: "结果",
    // CORS
    cors_api_title: "内部数据API",
    cors_api_desc:
      "该API返回敏感数据，并会在响应中回显任何Origin头，同时设置Access-Control-Allow-Credentials: true。",
    cors_comment1: "# 易受攻击的端点",
    cors_comment2: "# 使用curl测试（观察CORS头）",
    cors_btn: "发起跨源请求",
    cors_response: "响应:",
    cors_poc_title: "概念验证 – 恶意页面",
    // XSS
    xss_tab_reflected: "反射型",
    xss_tab_stored: "存储型",
    xss_tab_dom: "基于DOM",
    xss_results_for: "搜索结果:",
    xss_name_ph: "名称",
    xss_btn_post: "发表评论",
    xss_dom_label: "动态输出（来自URL片段）:",
    xss_dom_hint: "在URL中添加片段：#<img src=x onerror=alert(1)>",
    // CSRF
    csrf_user_label: "用户:",
    csrf_id_label: "ID:",
    csrf_role_label: "角色:",
    csrf_new_pw: "新密码",
    csrf_ph_new_pw: "输入密码",
    csrf_btn_change: "修改密码",
    csrf_attack_title: "CSRF攻击 — 自动提交",
    csrf_victim_id: "受害者用户ID",
    csrf_btn_launch: "发起CSRF",
    // 文件上传
    // 实验标题（仅默认标题非西班牙语/中性时）
    lab_title_file_upload: "无限制文件上传",
    lab_title_api_attacks: "API攻击 – 不安全API实验",
    lab_title_business_logic: "业务逻辑缺陷",
    lab_title_container_escape: "容器逃逸",
    lab_title_forgot_recovery: "忘记密码恢复（认证缺陷）",
    lab_title_html_injection: "HTML注入（GET/POST/存储型）",
    lab_title_oauth: "OAuth 2.0攻击",
    lab_title_race_condition: "竞争条件 / TOCTOU",
    lab_title_session_hijacking: "会话劫持",
    htmlinj_tab_get: "GET反射型",
    htmlinj_tab_post: "渲染POST",
    htmlinj_tab_stored: "存储型博客",
    // OAuth
    oauth_flow: "授权流程",
    oauth_flow_desc:
      "点击按钮以启动OAuth 2.0授权流程。服务器将重定向到回调地址并附带授权码。",
    oauth_start_btn: "启动OAuth流程",
    oauth_token: "访问令牌",
    oauth_userinfo_hint: "使用此令牌访问受保护的资源:",
    oauth_how: "redirect_uri参数攻击的工作原理",
    oauth_how_desc:
      "在OAuth 2.0中，当授权应用时，服务器会将用户重定向回redirect_uri参数指定的地址，并附带授权码。如果服务器未验证该URI是否属于合法应用，攻击者可将redirect_uri替换为自己控制的URL，从而窃取授权码以获取访问令牌。",
    oauth_step1: "用户在合法应用中点击“授权”",
    oauth_step2: "攻击者拦截请求，并将redirect_uri参数替换为自己控制的URL",
    oauth_step3: "授权码被发送到攻击者的服务器",
    oauth_step4: "攻击者用授权码交换访问令牌",
    oauth_step5: "攻击者访问受害者的资源",
    // 业务逻辑
    shop_catalog: "产品目录",
    shop_balance: "余额:",
    shop_prod1_name: "HackLabs专业版许可证",
    shop_prod1_desc: "完整访问所有实验",
    shop_qty: "数量:",
    shop_add_btn: "加入购物车",
    shop_prod2_name: "零日漏洞利用工具包",
    shop_prod2_desc: "模拟漏洞利用框架",
    shop_prod3_name: "VPN服务",
    shop_prod3_desc: "1年匿名VPN",
    shop_cart: "购物车",
    shop_total: "总计",
    shop_cart_empty: "购物车为空。",
    shop_apply_coupon: "应用",
    shop_checkout: "结账",
    shop_clear_cart: "清空",
    // 竞争条件
    race_balances: "余额",
    race_alice: "Alice",
    race_bob: "Bob",
    race_transfer_btn: "转账 Alice → Bob",
    race_reset_btn: "重置",
    race_attack_panel: "竞争攻击",
    race_attack_desc:
      "发起10个并发请求，每个$5。如果Alice有$10.00且服务器存在竞争条件，Bob最终可能获得超过$10.00。",
    race_run_btn: "执行竞争攻击",
    race_log: "结果日志",
    // 容器逃逸
    container_recon: "容器侦察",
    container_check_in: "运行在容器中",
    container_check_socket: "/var/run/docker.sock",
    container_check_root: "以root身份运行",
    container_check_priv: "特权模式",
    container_check_hostpath: "挂载的可写主机路径",
    container_check_id: "id命令输出",
    container_check_cap: "CapEff（有效能力集）",
    upload_dropzone: "点击或拖拽文件到此处",
    upload_no_restrict: "无文件类型限制",
    upload_btn: "上传文件",
    upload_open: "打开文件",
    upload_list: "已上传文件 (/uploads/)",
    upload_access: "访问 →",
    upload_del_title: "删除文件",
    upload_del_irrev: "此操作无法撤销",
    upload_del_confirm: "删除",
    upload_del_cancel: "取消",
    upload_del_ok: "删除",
    // XXE
    xxe_btn_normal: "正常XML",
    xxe_btn_xxe: "XXE负载",
    xxe_form_title: "创建支持工单",
    xxe_lbl_full_name: "全名",
    xxe_lbl_email: "邮箱",
    xxe_lbl_department: "部门",
    xxe_lbl_priority: "优先级",
    xxe_lbl_description: "问题描述",
    xxe_ph_name: "Juan Pérez",
    xxe_ph_email: "juan@empresa.com",
    xxe_ph_message: "详细描述问题...",
    xxe_btn_send: "提交工单",
    xxe_ticket_created: "工单创建成功",
    xxe_subject: "主题:",
    xxe_message: "消息:",
    xxe_recent_tickets: "近期工单",
    xxe_col_user: "用户",
    xxe_col_subject: "主题",
    xxe_col_status: "状态",
    xxe_opt_support: "技术支持",
    xxe_opt_sales: "销售",
    xxe_opt_hr: "人力资源",
    xxe_opt_admin: "管理",
    xxe_opt_security: "IT安全",
    xxe_opt_low: "🟢 低",
    xxe_opt_medium: "🟡 中",
    xxe_opt_high: "🟠 高",
    xxe_opt_critical: "🔴 严重",
    xxe_status_resolved: "✓ 已解决",
    xxe_status_pending: "⏳ 待处理",
    xxe_parsed: "解析结果",
    xxe_name: "姓名:",
    xxe_email: "邮箱:",
    // 路径遍历
    pt_btn_read: "读取",
    // 暴力破解
    bf_tab_http: "HTTP登录",
    bf_login_title: "无速率限制登录",
    bf_ssh_desc:
      "针对目标机器SSH服务的暴力攻击。没有速率限制；身份验证由主机SSH服务器管理。",
    bf_smb_desc: "针对目标机器SMB/CIFS服务（端口445）的暴力攻击。",
    bf_ftp_desc: "针对目标机器FTP服务（端口21）的暴力攻击。无速率限制。",
    // SQL注入
    sqli_label: "搜索产品",
    sqli_query: "查询:",
    sqli_no_results: "没有结果:",
    // 命令注入
    cmdi_output: "输出",
    // IDOR
    idor_label_id: "用户ID",
    idor_btn_view: "查看资料",
    idor_profile: "资料 — ID:",
    idor_no_user: "未找到ID为的用户:",
    // 不安全设计
    insec_btn_continue: "继续",
    insec_user_label: "用户:",
    insec_lbl_answer: "答案",
    insec_btn_verify: "验证",
    insec_compromised: "账户已被入侵！",
    insec_user_inline: "用户:",
    insec_pw_label: "明文密码:",
    // 过期组件
    out_label: "搜索",
    out_ph: "搜索产品...",
    out_searching: "搜索:",
    out_enter: "输入搜索词...",
    // 完整性失败
    int_target_id: "目标用户ID",
    int_new_role: "新角色",
    int_new_email: "新邮箱（可选）",
    int_btn_send: "发送PUT",
    // 日志与监控不足
    log_empty: "（空 — 没有记录任何安全事件）",
    // SSRF
    ssrf_label: "目标URL",
    ssrf_response: "来自的响应:",
    // 认证失败
    auth_lbl_user: "用户名",
    auth_lbl_pass: "密码",
    auth_btn_login: "登录",
    difficulty_label: "难度",
    sidebar_search: "搜索实验...",
    // 用户菜单
    nav_profile: "个人资料",
    nav_progress: "我的进度",
    nav_logout: "退出登录",
    // 进度 / 完成按钮
    complete_lab: "完成",
    completed_lab: "已完成",
    progress_hint_title: "实验进度",
    progress_hint_body:
      "要保存进度，请使用自己的账户。实验用户（admin, alice…）仅供练习。",
    progress_hint_cta: "创建账户",
    // 证书页面
    nav_certificate: "证书",
    cert_page_title: "结业证书",
    cert_page_sub: "完成100%的实验以解锁免费证书。",
    cert_unlocked: "证书已解锁",
    cert_holder: "持证人",
    cert_rank: "等级",
    cert_issuer: "颁发者",
    cert_issued: "颁发日期",
    cert_code_label: "证书代码",
    cert_code_label2: "代码",
    cert_view: "查看证书",
    cert_download: "下载HTML",
    cert_download_pdf: "下载PDF",
    cert_share_linkedin: "分享到领英",
    cert_verify_title: "验证证书",
    cert_verify_sub: "验证由HackLabs颁发的证书代码。",
    cert_verify_btn: "验证代码",
    cert_verify_hint: "由HackLabs签署的证书通过密码学签名离线验证。",
    cert_valid: "有效证书",
    cert_invalid: "无效证书",
    cert_user: "用户",
    cert_err_format: "格式无效。请复制完整的HackLabs证书代码。",
    cert_err_sig: "无效代码：密码学签名与HackLabs颁发的证书不匹配。",
    cert_err_notfound: "在此HackLabs实例中未找到该代码。",
    cert_err_empty: "输入要验证的代码。",
    cert_locked_title: "证书已锁定",
    cert_locked_pre: "完成 ",
    cert_locked_highlight: "100%的实验",
    cert_locked_post: " 以解锁你的免费结业证书。",
    cert_progress_label: "当前进度:",
    cert_go_progress: "查看我的进度",
  },
  en: {
    home: "Home",
    logout: "Log out",
    footer_warning: "For educational use in isolated environments only",
    modal_title: "Lab Resolution",
    btn_resolution: "View Resolution",
    close: "Close",
    cat_owasp_top_10: "OWASP Top 10",
    cat_extras: "Extras",
    cat_vulnerabilidades: "Vulnerabilidades",
    cat_ia_attacks: "AI Attacks",
    labs: "Labs",
    resolution_steps: "Exploitation Steps",
    tools_label: "Tools",
    // Home
    badge_text: "Intentionally Vulnerable · Educational Use Only",
    filter_label: "Filter:",
    filter_all: "All",
    open_lab: "Open lab",
    test_credentials: "Users & Passwords",
    col_username: "Username",
    col_password: "Password",
    col_hash: "MD5 Hash",
    col_role: "Role",
    stat_total: "Total Labs",
    stat_critical: "Critical",
    stat_high: "High",
    stat_medium: "Medium",
    hero_by: "Ethical hacking training platform by",
    hero_rest:
      "Practice OWASP Top 10 (2021) and more with Burp Suite, sqlmap, hydra and other Kali Linux tools.",
    lab_cat_count: "labs",
    // A05 Misconfig
    misconfig_title: "Misconfigurations",
    misconfig_item1: "Admin panel accessible without authentication",
    misconfig_item2: "Git repository configuration exposed",
    misconfig_item3: "Full server stack trace disclosed on error",
    misconfig_item4: "Internal user API accessible without auth",
    misconfig_hint:
      "Use directory fuzzing tools to discover exposed endpoints.",
    misconfig_admin_panel: "Admin Panel — No Authentication Required",
    // Shared form labels
    lbl_username: "Username",
    lbl_password: "Password",
    lbl_search: "Search",
    lbl_search_products: "Search products",
    lbl_host_ip: "Host / IP",
    lbl_output: "Output",
    lbl_result: "Result",
    lbl_target_url: "Target URL",
    lbl_file_path: "File path",
    lbl_xml_payload: "XML Payload",
    lbl_jwt_token: "JWT Token",
    // Shared buttons
    btn_login: "Login",
    btn_search: "Search",
    btn_render: "Render",
    btn_fetch: "Fetch",
    gh_star_tooltip: "Star on GitHub",
    btn_read: "Read",
    btn_ping: "Ping",
    btn_upload: "Upload",
    btn_parse_xml: "Parse XML",
    btn_go: "Go to destination",
    btn_change_pw: "Change Password",
    btn_post_comment: "Post Comment",
    btn_continue: "Continue",
    btn_verify: "Verify",
    btn_send_put: "Send PUT",
    btn_launch_csrf: "Launch CSRF",
    // Shared placeholders
    ph_search: "Search...",
    ph_search_products: "Search products...",
    ph_redirect_url: "https://example.com/dashboard",
    ph_comment_name: "Name",
    ph_new_email: "new@email.com",
    // SSTI
    ssti_label: "Template Input",
    ssti_rendered: "Rendered output",
    // Open Redirect
    or_desc:
      "This portal redirects users after completing actions. The destination parameter is not validated.",
    or_examples: "Examples",
    or_comment1: "# Redirect to external site (phishing)",
    or_comment2: "# Bypass basic filters",
    // JWT
    jwt_generate: "Generate Token",
    jwt_btn_gen: "Generate JWT",
    jwt_secret_used: "Secret used:",
    jwt_verify: "Verify / Manipulate Token",
    jwt_btn_verify: "Verify",
    jwt_decoded: "Decoded payload",
    // Deserialization
    deser_title: "Deserialize Python object (pickle)",
    deser_label: "Payload (base64 pickle)",
    deser_ph: "Enter a base64-serialized pickle object...",
    deser_btn: "Deserialize",
    deser_example: "Safe example (dict):",
    deser_result: "Result",
    // CORS
    cors_api_title: "Internal data API",
    cors_api_desc:
      "The API returns sensitive data and reflects any Origin header with Access-Control-Allow-Credentials: true.",
    cors_comment1: "# Vulnerable endpoint",
    cors_comment2: "# Test with curl (observe CORS headers)",
    cors_btn: "Make cross-origin request",
    cors_response: "Response:",
    cors_poc_title: "PoC – Malicious page",
    // XSS
    xss_tab_reflected: "Reflected",
    xss_tab_stored: "Stored",
    xss_tab_dom: "DOM-based",
    xss_results_for: "Results for:",
    xss_name_ph: "Name",
    xss_btn_post: "Post Comment",
    xss_dom_label: "Dynamic output (from URL fragment):",
    xss_dom_hint: "Add a fragment to the URL: #<img src=x onerror=alert(1)>",
    // CSRF
    csrf_user_label: "User:",
    csrf_id_label: "ID:",
    csrf_role_label: "Role:",
    csrf_new_pw: "New Password",
    csrf_ph_new_pw: "Enter a password",
    csrf_btn_change: "Change Password",
    csrf_attack_title: "CSRF Attack — Auto-submit",
    csrf_victim_id: "Victim User ID",
    csrf_btn_launch: "Launch CSRF",
    // File Upload
    // Lab titles
    lab_title_file_upload: "File Upload – No Restrictions",
    lab_title_api_attacks: "API Attacks – Insecure APIs Lab",
    lab_title_business_logic: "Business Logic Flaws",
    lab_title_container_escape: "Container Escape",
    lab_title_forgot_recovery:
      "Forgot Password Recovery (Authentication Flaws)",
    lab_title_html_injection: "HTML Injection (GET/POST/Stored)",
    lab_title_oauth: "OAuth 2.0 Attacks",
    lab_title_race_condition: "Race Condition / TOCTOU",
    lab_title_session_hijacking: "Session Hijacking",
    htmlinj_tab_get: "GET Reflected",
    htmlinj_tab_post: "POST Render",
    htmlinj_tab_stored: "Stored Blog",
    // OAuth
    oauth_flow: "Authorization Flow",
    oauth_flow_desc:
      "Click the button below to start the OAuth 2.0 authorization flow. The server will redirect you to the callback with an authorization code.",
    oauth_start_btn: "Start OAuth Flow",
    oauth_token: "Access Token",
    oauth_userinfo_hint: "Use this token to access protected resources:",
    oauth_how: "How the redirect_uri Attack Works",
    oauth_how_desc:
      "In OAuth 2.0, after authorizing an application the server redirects the user back to the redirect_uri parameter with an authorization code. If the server does not validate that this URI belongs to the legitimate application, an attacker can replace redirect_uri with a URL they control to steal the code and exchange it for an access token.",
    oauth_step1: 'User clicks "Authorize" in the legitimate application',
    oauth_step2:
      "Attacker intercepts the request and replaces redirect_uri with a URL under their control",
    oauth_step3: "Authorization code is sent to the attacker's server",
    oauth_step4: "Attacker exchanges the code for an access token",
    oauth_step5: "Attacker accesses the victim's resources",
    // Business Logic
    shop_catalog: "Product Catalog",
    shop_balance: "Balance:",
    shop_prod1_name: "HackLabs Pro License",
    shop_prod1_desc: "Full access to all labs",
    shop_qty: "Qty:",
    shop_add_btn: "Add to Cart",
    shop_prod2_name: "Zero-Day Exploit Kit",
    shop_prod2_desc: "Simulated exploit framework",
    shop_prod3_name: "VPN Service",
    shop_prod3_desc: "1-year anonymous VPN",
    shop_cart: "Cart",
    shop_total: "Total",
    shop_cart_empty: "Cart is empty.",
    shop_apply_coupon: "Apply",
    shop_checkout: "Checkout",
    shop_clear_cart: "Clear",
    // Race Condition
    race_balances: "Balances",
    race_alice: "Alice",
    race_bob: "Bob",
    race_transfer_btn: "Transfer Alice → Bob",
    race_reset_btn: "Reset",
    race_attack_panel: "Race Attack",
    race_attack_desc:
      "Fires 10 concurrent requests of $5 each. If Alice has $10.00 and the server has a race condition, Bob may end up with more than $10.00.",
    race_run_btn: "Run Race Attack",
    race_log: "Result Log",
    // Container Escape
    container_recon: "Container Recon",
    container_check_in: "Running in container",
    container_check_socket: "/var/run/docker.sock",
    container_check_root: "Running as root",
    container_check_priv: "Privileged mode",
    container_check_hostpath: "Writable host path mounted",
    container_check_id: "id output",
    container_check_cap: "CapEff (effective capabilities)",
    upload_dropzone: "Click or drag file here",
    upload_no_restrict: "No file type restrictions",
    upload_btn: "Upload",
    upload_open: "Open file",
    upload_list: "Uploaded files (/uploads/)",
    upload_access: "Access →",
    upload_del_title: "Delete file",
    upload_del_irrev: "This action cannot be undone",
    upload_del_confirm: "Delete",
    upload_del_cancel: "Cancel",
    upload_del_ok: "Delete",
    // XXE
    xxe_btn_normal: "Normal XML",
    xxe_btn_xxe: "XXE Payload",
    xxe_form_title: "Create Support Ticket",
    xxe_lbl_full_name: "Full name",
    xxe_lbl_email: "Email",
    xxe_lbl_department: "Department",
    xxe_lbl_priority: "Priority",
    xxe_lbl_description: "Issue description",
    xxe_ph_name: "John Doe",
    xxe_ph_email: "john@company.com",
    xxe_ph_message: "Describe the issue in detail...",
    xxe_btn_send: "Submit Ticket",
    xxe_ticket_created: "Ticket created successfully",
    xxe_subject: "Subject:",
    xxe_message: "Message:",
    xxe_recent_tickets: "Recent tickets",
    xxe_col_user: "User",
    xxe_col_subject: "Subject",
    xxe_col_status: "Status",
    xxe_opt_support: "Technical Support",
    xxe_opt_sales: "Sales",
    xxe_opt_hr: "Human Resources",
    xxe_opt_admin: "Administration",
    xxe_opt_security: "IT Security",
    xxe_opt_low: "🟢 Low",
    xxe_opt_medium: "🟡 Medium",
    xxe_opt_high: "🟠 High",
    xxe_opt_critical: "🔴 Critical",
    xxe_status_resolved: "✓ Resolved",
    xxe_status_pending: "⏳ Pending",
    xxe_parsed: "Parsed result",
    xxe_name: "name:",
    xxe_email: "email:",
    // Path Traversal
    pt_btn_read: "Read",
    // Bruteforce
    bf_tab_http: "HTTP Login",
    bf_login_title: "Login without rate-limiting",
    bf_ssh_desc:
      "Brute force attack against the SSH service of the target machine. No rate-limiting is active; authentication is handled by the host SSH server.",
    bf_smb_desc:
      "Brute force attack against the SMB/CIFS service of the target machine (port 445).",
    // SQLi
    sqli_label: "Search products",
    sqli_query: "Query:",
    sqli_no_results: "No results for",
    // CMDi
    cmdi_output: "Output",
    // IDOR
    idor_label_id: "User ID",
    idor_btn_view: "View Profile",
    idor_profile: "Profile — ID:",
    idor_no_user: "No user found with ID=",
    // Insecure Design
    insec_btn_continue: "Continue",
    insec_user_label: "User:",
    insec_lbl_answer: "Answer",
    insec_btn_verify: "Verify",
    insec_compromised: "Account compromised!",
    insec_user_inline: "User:",
    insec_pw_label: "Plaintext password:",
    // Outdated
    out_label: "Search",
    out_ph: "Search products...",
    out_searching: "Searching for:",
    out_enter: "Enter a search term...",
    // Integrity
    int_target_id: "Target User ID",
    int_new_role: "New Role",
    int_new_email: "New Email (optional)",
    int_btn_send: "Send PUT",
    // Logging
    log_empty: "(empty — no security events are ever logged)",
    // SSRF
    ssrf_label: "Target URL",
    ssrf_response: "Response from:",
    // Auth Failures
    auth_lbl_user: "Username",
    auth_lbl_pass: "Password",
    auth_btn_login: "Login",
    difficulty_label: "Difficulty",
    sidebar_search: "Search lab...",
    // User menu
    nav_profile: "My profile",
    nav_progress: "My progress",
    nav_logout: "Log out",
    // Progress / complete button
    complete_lab: "Complete",
    completed_lab: "Completed",
    progress_hint_title: "Lab Progress",
    progress_hint_body:
      "To save your progress you need a custom account. Lab users (admin, alice…) are for practice only.",
    progress_hint_cta: "Create account",
    // Certificate page
    nav_certificate: "Certificate",
    cert_page_title: "Certificate of Completion",
    cert_page_sub: "Complete 100% of the labs to unlock your free certificate.",
    cert_unlocked: "Certificate unlocked",
    cert_holder: "Holder",
    cert_rank: "Rank",
    cert_issuer: "Issuer",
    cert_issued: "Issued",
    cert_code_label: "Certificate code",
    cert_code_label2: "Code",
    cert_view: "View certificate",
    cert_download: "Download HTML",
    cert_download_pdf: "Download PDF",
    cert_share_linkedin: "Share on LinkedIn",
    cert_verify_title: "Validate certificate",
    cert_verify_sub: "Verify certificate codes issued by HackLabs.",
    cert_verify_btn: "Validate code",
    cert_verify_hint:
      "HackLabs-signed certificates are validated offline by cryptographic signature.",
    cert_valid: "Valid certificate",
    cert_invalid: "Invalid certificate",
    cert_user: "User",
    cert_err_format: "Invalid format. Copy the full HackLabs certificate code.",
    cert_err_sig:
      "Invalid code: the cryptographic signature does not match a certificate issued by HackLabs.",
    cert_err_notfound: "Code not found in this HackLabs instance.",
    cert_err_empty: "Enter a code to validate.",
    cert_locked_title: "Certificate locked",
    cert_locked_pre: "Complete ",
    cert_locked_highlight: "100% of the labs",
    cert_locked_post: " to unlock your free certificate of completion.",
    cert_progress_label: "Current progress:",
    cert_go_progress: "View my progress",
  },
};

// ── 状态 ─────────────────────────────────────────────────────────
const HL = {
  lang: localStorage.getItem("hl_lang") || "es",
  theme: localStorage.getItem("hl_theme") || "dark",
  sidebar: localStorage.getItem("hl_sidebar") !== "closed",
};

// ── 国际化 ──────────────────────────────────────────────────────────
function t(key) {
  return (T[HL.lang] || T.es)[key] || key;
}

function applyTranslations() {
  const dict = T[HL.lang] || T.es;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = dict[key];
    if (val === undefined) return;

    if (el.tagName === "INPUT" && el.type !== "submit") {
      el.placeholder = val;
    } else if (el.children.length === 0) {
      el.textContent = val;
    } else {
      [...el.childNodes].forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          node.textContent = " " + val;
        }
      });
    }
  });

  // 仅占位符元素（带有data-i18n-placeholder属性的input/textarea）
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const val = dict[key];
    if (val !== undefined) el.placeholder = val;
  });

  // 同步语言按钮的激活状态
  ["es", "en"].forEach((l) => {
    const btn = document.getElementById("lang-" + l);
    if (btn) btn.classList.toggle("active-lang", l === HL.lang);
  });

  // 在整个页面中应用语言内容可见性（不仅仅是模态框）
  applyResolutionLang("body");
}

// ── GitHub星标助手 ──────────────────────────────────────────
async function fetchGitHubStars() {
  const repo = "afsh4ck/HackLabs";
  const elWrap = document.getElementById("gh-stars");
  const elCount = document.getElementById("gh-star-count");
  const elBtn = document.getElementById("gh-star-btn");
  if (!elWrap || !elCount || !elBtn) return;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`);
    if (!res.ok) throw new Error("GitHub API error");
    const data = await res.json();
    elCount.textContent = (data.stargazers_count || 0).toLocaleString();
    elWrap.classList.remove("hidden");
  } catch (err) {
    elCount.textContent = "N/A";
    elWrap.classList.remove("hidden");
  }
  // 设置本地化的自定义提示
  try {
    const title = t("gh_star_tooltip");
    const tooltip = document.getElementById("gh-star-tooltip");
    if (tooltip) tooltip.textContent = title;
    elBtn.setAttribute("aria-label", title);
  } catch (e) {}

  // 点击行为：打开仓库页面以便用户轻松星标（需要GitHub登录）
  elBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.open("https://github.com/afsh4ck/HackLabs", "_blank");
  });
}

// DOMContentLoaded时初始化
document.addEventListener("DOMContentLoaded", () => {
  try {
    fetchGitHubStars();
  } catch (e) {}
});

function setLang(lang) {
  HL.lang = lang;
  localStorage.setItem("hl_lang", lang);
  // 更改主按钮文本
  const langSelected = document.getElementById("lang-selected");
  if (langSelected)
    langSelected.textContent = lang === "en" ? "English" : "Español";
  // 更新视觉勾选标记
  ["es", "en"].forEach((l) => {
    const check = document.getElementById("lang-check-" + l);
    if (check) {
      check.innerHTML =
        l === lang
          ? '<i class="ph-fill ph-check-circle" style="color:#CEFF00;font-size:1.1em"></i>'
          : "";
    }
  });
  // 更新按钮的激活状态
  ["es", "en"].forEach((l) => {
    const btn = document.getElementById("lang-" + l);
    if (btn) {
      btn.classList.toggle("active", l === lang);
      // 为激活选项的文字应用黄色
      if (l === lang) {
        btn.querySelector("span.font-semibold").style.color = "#CEFF00";
      } else {
        btn.querySelector("span.font-semibold").style.color = "";
      }
    }
  });
  applyTranslations();
  // 同步自定义下拉框/选择框UI
  const langSelect = document.getElementById("lang-select");
  if (langSelect) langSelect.value = HL.lang || "es";
  if (window._initLangDropdown) window._initLangDropdown();
  // 如果模态框已打开，重新应用解析语言
  if (
    !document.getElementById("resolution-modal").classList.contains("hidden")
  ) {
    applyResolutionLang("#modal-body");
  }
}

// 加载时初始化视觉勾选标记和文本
document.addEventListener("DOMContentLoaded", function () {
  setLang(HL.lang);
});
// 自定义语言下拉框行为
function initLangDropdown() {
  const wrap = document.getElementById("lang-wrap");
  if (!wrap) return;
  const btn = document.getElementById("lang-btn");
  const list = document.getElementById("lang-list");
  const selected = document.getElementById("lang-selected");

  // 根据HL.lang设置初始状态
  selected.textContent = HL.lang === "en" ? "English" : "Español";
  // 标记激活选项
  list
    .querySelectorAll(".lang-option")
    .forEach((li) =>
      li.classList.toggle("active", li.dataset.lang === HL.lang),
    );

  function open() {
    list.classList.remove("hidden");
    btn.setAttribute("aria-expanded", "true");
  }
  function close() {
    list.classList.add("hidden");
    btn.setAttribute("aria-expanded", "false");
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (list.classList.contains("hidden")) open();
    else close();
  });

  list.addEventListener("click", (e) => {
    const li = e.target.closest(".lang-option");
    if (!li) return;
    const lang = li.dataset.lang;
    setLang(lang);
    selected.textContent = li.textContent;
    list
      .querySelectorAll(".lang-option")
      .forEach((x) => x.classList.remove("active"));
    li.classList.add("active");
    close();
  });

  // 点击外部时关闭
  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) close();
  });

  // 应用翻译后同步UI的辅助函数
  window._initLangDropdown = () => {
    const sel = document.getElementById("lang-selected");
    const hl = HL.lang || "es";
    sel && (sel.textContent = hl === "en" ? "English" : "Español");
    list
      .querySelectorAll(".lang-option")
      .forEach((li) => li.classList.toggle("active", li.dataset.lang === hl));
  };
}

function applyResolutionLang(scope) {
  document.querySelectorAll(scope + " .lang-content").forEach((el) => {
    el.style.display = el.dataset.lang === HL.lang ? "" : "none";
  });
}

// ── 主题 ─────────────────────────────────────────────────────────
function applyTheme() {
  const isDark = HL.theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
}

function toggleTheme() {
  HL.theme = HL.theme === "dark" ? "light" : "dark";
  localStorage.setItem("hl_theme", HL.theme);
  applyTheme();
}

// ── 侧边栏分类折叠 ─────────────────────────────────────
function toggleCategory(catId) {
  const items = document.getElementById("cat-" + catId);
  const caret = document.querySelector(`[data-cat="${catId}"] .sidebar-caret`);
  if (!items) return;
  const isCollapsed = items.classList.contains("collapsed");
  items.classList.toggle("collapsed", !isCollapsed);
  caret && caret.classList.toggle("rotated", !isCollapsed);
  const state = JSON.parse(localStorage.getItem("hl_cats") || "{}");
  state[catId] = !isCollapsed; // true = 已折叠
  localStorage.setItem("hl_cats", JSON.stringify(state));
}

function initCategories() {
  const state = JSON.parse(localStorage.getItem("hl_cats") || "{}");
  Object.entries(state).forEach(([catId, collapsed]) => {
    if (!collapsed) return;
    const items = document.getElementById("cat-" + catId);
    const caret = document.querySelector(
      `[data-cat="${catId}"] .sidebar-caret`,
    );
    if (items) items.classList.add("collapsed");
    if (caret) caret.classList.add("rotated");
  });
}

// ── 侧边栏 ───────────────────────────────────────────────────────
function applySidebar() {
  const sb = document.getElementById("sidebar");
  const iOp = document.getElementById("sidebar-icon-open");
  const iCl = document.getElementById("sidebar-icon-close");
  const ft = document.getElementById("app-footer");
  if (!sb) return;
  if (!sb.classList.contains("transition-all"))
    sb.classList.add("transition-all", "duration-300");
  sb.classList.toggle("sidebar-open", HL.sidebar);
  sb.classList.toggle("sidebar-closed", !HL.sidebar);
  iOp && iOp.classList.toggle("hidden", HL.sidebar);
  iCl && iCl.classList.toggle("hidden", !HL.sidebar);
  if (ft) ft.style.marginLeft = HL.sidebar ? "var(--sidebar-width)" : "0";
}

function toggleSidebar() {
  HL.sidebar = !HL.sidebar;
  localStorage.setItem("hl_sidebar", HL.sidebar ? "open" : "closed");
  applySidebar();
}

// ── 解析模态框 ──────────────────────────────────────────────
function openResolution() {
  const data = document.getElementById("resolution-data");
  if (!data) return;
  const body = document.getElementById("modal-body");
  body.innerHTML = data.innerHTML;
  applyResolutionLang("#modal-body");
  document.querySelectorAll("#modal-body [data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  // 高亮模态框内的代码并添加复制按钮
  body.querySelectorAll("pre").forEach((pre) => {
    pre.style.position = "relative";
    let code = pre.querySelector("code");
    if (!code) {
      const rawText = (pre.textContent || "").trim();
      code = document.createElement("code");
      code.className = "language-" + detectLang(rawText);
      code.textContent = rawText;
      pre.textContent = "";
      pre.appendChild(code);
    }
    pre.classList.add("hljs-block");
    if (
      code &&
      typeof hljs !== "undefined" &&
      !code.classList.contains("hljs")
    ) {
      hljs.highlightElement(code);
    }
    const btn = document.createElement("button");
    btn.title = HL.lang === "en" ? "Copy" : "Copiar";
    btn.innerHTML = '<i class="ph ph-copy"></i>';
    btn.style.cssText = [
      "position:absolute",
      "top:8px",
      "right:8px",
      "background:rgba(255,255,255,0.08)",
      "border:1px solid rgba(255,255,255,0.15)",
      "color:#9ca3af",
      "border-radius:6px",
      "padding:3px 7px",
      "cursor:pointer",
      "font-size:13px",
      "line-height:1",
      "transition:all .15s",
    ].join(";");
    btn.addEventListener("mouseenter", () => {
      btn.style.color = "#fff";
      btn.style.background = "rgba(255,255,255,0.16)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.color = "#9ca3af";
      btn.style.background = "rgba(255,255,255,0.08)";
    });
    btn.addEventListener("click", () => {
      const text = (code || pre).innerText.trim();
      copyToClipboard(text, () => {
        btn.innerHTML = '<i class="ph ph-check"></i>';
        btn.style.color = "#4ade80";
        setTimeout(() => {
          btn.innerHTML = '<i class="ph ph-copy"></i>';
          btn.style.color = "#9ca3af";
        }, 1500);
        showToast(HL.lang === "en" ? "Copied!" : "¡Copiado!");
      });
    });
    pre.appendChild(btn);
  });
  document.getElementById("resolution-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeResolution() {
  document.getElementById("resolution-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeResolution();
});

// 双击代码块复制
document.addEventListener("dblclick", (e) => {
  const target = e.target.closest("pre, code");
  if (!target) return;
  copyToClipboard(target.textContent.trim(), () => {
    showToast(HL.lang === "en" ? "Copied!" : "¡Copiado!");
  });
});

// ── 剪贴板辅助（支持HTTP和HTTPS） ─────────────────────
function copyToClipboard(text, onSuccess) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(onSuccess)
      .catch(() => _fallbackCopy(text, onSuccess));
  } else {
    _fallbackCopy(text, onSuccess);
  }
}
function _fallbackCopy(text, onSuccess) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    if (document.execCommand("copy") && onSuccess) onSuccess();
  } catch (e) {}
  document.body.removeChild(ta);
}

// ── 语法高亮 ───────────────────────────────────────────
function detectLang(text) {
  if (/SELECT\s+|INSERT\s+|UPDATE\s+|DROP\s+/i.test(text)) return "sql";
  if (/<\?xml|<!DOCTYPE|<\/\w+>/i.test(text)) return "xml";
  if (/<html|<script|<div/i.test(text)) return "html";
  if (/^\s*\{[\s\S]*\}/m.test(text) && /":/.test(text)) return "json";
  return "bash";
}

function initCodeHighlight() {
  if (typeof hljs === "undefined") return;

  // 配置hljs
  hljs.configure({ ignoreUnescapedHTML: true });

  // 转换包含<div>子行元素的.hl-code div
  document.querySelectorAll(".hl-code").forEach((el) => {
    const divChildren = el.querySelectorAll(":scope > div");
    if (divChildren.length === 0) return; // 跳过动态内容

    const lines = [...divChildren].map((d) => d.textContent);
    const rawText = lines.join("\n").trim();
    if (!rawText) return;

    const lang = el.dataset.lang || detectLang(rawText);

    const pre = document.createElement("pre");
    const code = document.createElement("code");
    code.className = "language-" + lang;
    code.textContent = rawText;
    pre.appendChild(code);
    pre.className = "hljs-block";
    el.replaceWith(pre);
    hljs.highlightElement(code);
  });

  // 将普通<pre>块转换为<pre><code>，以便所有实验都能获得语法高亮
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.closest("script, style")) return;
    if (pre.querySelector("code")) return;

    const rawText = (pre.textContent || "").trim();
    if (!rawText) return;

    const code = document.createElement("code");
    code.className = "language-" + detectLang(rawText);
    code.textContent = rawText;
    pre.textContent = "";
    pre.appendChild(code);
    pre.classList.add("hljs-block");
  });

  // 同时高亮DOM中已有的<pre><code>块
  document.querySelectorAll("pre code:not(.hljs)").forEach((b) => {
    if (!b.className) b.className = "language-bash";
    const pre = b.closest("pre");
    if (pre) pre.classList.add("hljs-block");
    hljs.highlightElement(b);
  });
}

// ── 自定义选择下拉框 ────────────────────────────────────────
function initCustomSelects() {
  document.querySelectorAll("select.hl-input").forEach((native) => {
    // 构建包装器
    const wrapper = document.createElement("div");
    wrapper.className = "hl-select";

    // 触发按钮
    const trigger = document.createElement("div");
    trigger.className = "hl-select-trigger";
    trigger.setAttribute("tabindex", "0");

    const label = document.createElement("span");
    label.className = "hl-select-label";
    const selectedOpt = native.options[native.selectedIndex];
    label.textContent = selectedOpt ? selectedOpt.text : "";

    // 下拉箭头SVG
    const caret = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    caret.setAttribute("viewBox", "0 0 24 24");
    caret.setAttribute("fill", "none");
    caret.setAttribute("stroke", "currentColor");
    caret.setAttribute("stroke-width", "2");
    caret.setAttribute("stroke-linecap", "round");
    caret.setAttribute("stroke-linejoin", "round");
    caret.classList.add("hl-select-caret");
    const poly = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polyline",
    );
    poly.setAttribute("points", "6 9 12 15 18 9");
    caret.appendChild(poly);

    trigger.appendChild(label);
    trigger.appendChild(caret);

    // 菜单
    const menu = document.createElement("div");
    menu.className = "hl-select-menu";
    menu.style.display = "none";

    Array.from(native.options).forEach((opt, i) => {
      const item = document.createElement("div");
      item.className =
        "hl-select-option" + (i === native.selectedIndex ? " selected" : "");
      item.textContent = opt.text;
      item.dataset.value = opt.value;
      item.addEventListener("click", () => {
        native.value = opt.value;
        label.textContent = opt.text;
        menu
          .querySelectorAll(".hl-select-option")
          .forEach((o) => o.classList.remove("selected"));
        item.classList.add("selected");
        closeMenu();
        // 触发原始select的change事件，以便监听器正常工作
        native.dispatchEvent(new Event("change", { bubbles: true }));
      });
      menu.appendChild(item);
    });

    function openMenu() {
      menu.style.display = "";
      trigger.classList.add("open");
    }
    function closeMenu() {
      menu.style.display = "none";
      trigger.classList.remove("open");
    }
    function toggleMenu(e) {
      e.stopPropagation();
      menu.style.display === "none" ? openMenu() : closeMenu();
    }

    trigger.addEventListener("click", toggleMenu);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleMenu(e);
      }
      if (e.key === "Escape") closeMenu();
    });

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);

    // 将包装器插入原生select之前，原生select通过CSS隐藏
    native.parentNode.insertBefore(wrapper, native);
  });

  // 点击外部时关闭所有菜单
  document.addEventListener("click", () => {
    document.querySelectorAll(".hl-select-menu").forEach((m) => {
      m.style.display = "none";
      const trigger = m.previousElementSibling;
      if (trigger) trigger.classList.remove("open");
    });
  });
}

// ── 侧边栏搜索/过滤 ─────────────────────────────────────────
function initSidebarSearch() {
  const input = document.getElementById("sidebar-search");
  if (!input) return;

  input.addEventListener("input", (e) => {
    const q = (e.target.value || "").trim().toLowerCase();

    const items = document.querySelectorAll(".sidebar-item");
    // 如果查询为空，恢复默认可见性和分类折叠状态
    if (!q) {
      items.forEach((i) => (i.style.display = ""));
      document
        .querySelectorAll(".sidebar-category")
        .forEach((cat) => (cat.style.display = ""));
      initCategories();
      return;
    }

    // 相应地过滤项目并显示/隐藏分类
    document.querySelectorAll(".sidebar-category").forEach((cat) => {
      const catItems = cat.querySelectorAll(".sidebar-item");
      let anyVisible = false;
      catItems.forEach((it) => {
        const txt = (it.textContent || it.innerText || "").toLowerCase();
        if (txt.indexOf(q) !== -1) {
          it.style.display = "";
          anyVisible = true;
        } else {
          it.style.display = "none";
        }
      });
      // 仅在有匹配项时显示分类标题
      cat.style.display = anyVisible ? "" : "none";
      // 展开有匹配项的分类
      const itemsEl = cat.querySelector(".sidebar-cat-items");
      if (itemsEl && anyVisible) itemsEl.classList.remove("collapsed");
    });
  });
}

// ── Toast提示 ─────────────────────────────────────────────────────────
function showToast(msg) {
  const el = document.createElement("div");
  el.innerHTML =
    '<i class="ph ph-check-circle" style="font-size:1rem"></i><span>' +
    msg +
    "</span>";
  el.style.cssText =
    "position:fixed;bottom:5rem;right:1.75rem;background:var(--hl-primary);color:var(--hl-on-primary);font-size:.75rem;font-weight:700;padding:.5rem 1rem;border-radius:.75rem;z-index:9999;font-family:Inter,sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3);transition:opacity .3s;display:flex;align-items:center;gap:.5rem";
  document.body.appendChild(el);
  setTimeout(() => (el.style.opacity = "0"), 1800);
  setTimeout(() => el.remove(), 2200);
}

function showErrorToast(msg) {
  const el = document.createElement("div");
  el.innerHTML =
    '<i class="ph ph-warning" style="font-size:1rem"></i><span>' +
    msg +
    "</span>";
  el.style.cssText =
    "position:fixed;bottom:5rem;right:1.75rem;background:#ef4444;color:#fff;font-size:.75rem;font-weight:700;padding:.5rem 1rem;border-radius:.75rem;z-index:9999;font-family:Inter,sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3);transition:opacity .3s;display:flex;align-items:center;gap:.5rem";
  document.body.appendChild(el);
  setTimeout(() => (el.style.opacity = "0"), 1800);
  setTimeout(() => el.remove(), 2200);
}

// ── 奖励覆盖层 ─────────────────────────────────────────────
function showLevelUpOverlay(level, levelName, levelIcon, opts = {}) {
  if (document.getElementById("levelup-overlay")) return;
  const isEn = typeof HL !== "undefined" && HL.lang === "en";
  let done = false;

  const overlay = document.createElement("div");
  overlay.id = "levelup-overlay";

  let particlesHTML = "";
  const angles = [
    0, 18, 36, 54, 72, 90, 108, 126, 144, 162, 180, 198, 216, 234, 252, 270,
    288, 306, 324, 342,
  ];
  angles.forEach((deg, i) => {
    const rad = (deg * Math.PI) / 180;
    const dist = 120 + Math.random() * 140;
    const dx = Math.round(Math.cos(rad) * dist);
    const dy = Math.round(Math.sin(rad) * dist);
    const size = 3 + Math.random() * 5;
    const delay = (i * 0.018).toFixed(3);
    const dur = (0.55 + Math.random() * 0.45).toFixed(2);
    particlesHTML += `<div class="lu-particle" style="
      width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;
      top:50%;left:50%;
      --dx:${dx}px;--dy:${dy}px;
      animation:lu-particle-burst ${dur}s ease ${delay}s both;
      opacity:${(0.5 + Math.random() * 0.5).toFixed(2)};
    "></div>`;
  });

  const lvlLabel = `LVL ${level + 1}`;
  const titleText = "LEVEL UP";
  const accessTxt = isEn ? "// ACCESS GRANTED //" : "// 访问已授权 //";
  const btnLabel = isEn ? "Continue" : "继续";
  const hintTxt = isEn ? "Click to continue" : "点击继续";
  const iconClass = levelIcon || "ph-graduation-cap";
  const shareLabel = isEn ? "Share on LinkedIn" : "分享到领英";
  const shareBtn = opts.linkedinShareUrl
    ? `<a class="overlay-share-btn" href="${opts.linkedinShareUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation();"><i class="ph ph-linkedin-logo"></i>${shareLabel}</a>`
    : "";

  function finish() {
    if (done) return;
    done = true;
    overlay.remove();
    if (typeof opts.onDone === "function") opts.onDone();
  }

  overlay.innerHTML = `
    <div class="levelup-card">
      ${particlesHTML}
      <div class="levelup-access">${accessTxt}</div>
      <div class="levelup-title">${titleText}</div>
      <div class="levelup-icon-circle"><i class="ph ${iconClass}"></i></div>
      <div class="levelup-lvl-badge">${lvlLabel}</div>
      <div class="levelup-name">${levelName}</div>
      <div>
        <button class="levelup-btn" onclick="event.stopPropagation();">
          <i class="ph ph-arrow-square-right" style="font-size:1rem"></i>${btnLabel}
        </button>
      </div>
      ${shareBtn}
      <div class="levelup-hint">${hintTxt}</div>
    </div>`;

  overlay.addEventListener("click", finish);
  const btn = overlay.querySelector(".levelup-btn");
  if (btn) btn.addEventListener("click", finish);
  document.body.appendChild(overlay);
  setTimeout(finish, opts.timeout || 4200);
}

function showBadgeOverlay(badge, opts = {}) {
  if (document.getElementById("badgeup-overlay")) return;
  const isEn = typeof HL !== "undefined" && HL.lang === "en";
  let done = false;
  const overlay = document.createElement("div");
  overlay.id = "badgeup-overlay";

  const title = isEn ? "NEW BADGE" : "新徽章";
  const subtitle = isEn ? "Achievement unlocked" : "成就已解锁";
  const btnLabel = isEn ? "Continue" : "继续";
  const hintTxt = isEn ? "Click to continue" : "点击继续";
  const shareLabel = isEn ? "Share on LinkedIn" : "分享到领英";
  const shareBtn = badge.linkedin_share_url
    ? `<a class="overlay-share-btn" href="${badge.linkedin_share_url}" target="_blank" rel="noopener" onclick="event.stopPropagation();"><i class="ph ph-linkedin-logo"></i>${shareLabel}</a>`
    : "";

  function finish() {
    if (done) return;
    done = true;
    overlay.remove();
    if (typeof opts.onDone === "function") opts.onDone();
  }

  overlay.innerHTML = `
    <div class="badgeup-card">
      <div class="badgeup-access">// ${subtitle.toUpperCase()} //</div>
      <div class="badgeup-title">${title}</div>
      <div class="badgeup-icon-circle">${badge.icon || "🏆"}</div>
      <div class="badgeup-name">${badge.name || "Badge"}</div>
      <div>
        <button class="levelup-btn" onclick="event.stopPropagation();">
          <i class="ph ph-arrow-square-right" style="font-size:1rem"></i>${btnLabel}
        </button>
      </div>
      ${shareBtn}
      <div class="levelup-hint">${hintTxt}</div>
    </div>`;

  overlay.addEventListener("click", finish);
  const btn = overlay.querySelector(".levelup-btn");
  if (btn) btn.addEventListener("click", finish);
  document.body.appendChild(overlay);
  setTimeout(finish, opts.timeout || 3200);
}

function playProgressUnlockSequence(data, fallbackToast) {
  const queue = [];

  if (data.level_up) {
    queue.push((next) =>
      showLevelUpOverlay(
        data.new_level,
        data.new_level_name,
        data.new_level_icon,
        {
          onDone: next,
          timeout: 4200,
          linkedinShareUrl: data.level_linkedin_share_url,
        },
      ),
    );
  }

  if (Array.isArray(data.new_badges) && data.new_badges.length > 0) {
    data.new_badges.forEach((badge) => {
      queue.push((next) =>
        showBadgeOverlay(badge, { onDone: next, timeout: 3200 }),
      );
    });
  }

  if (!queue.length) {
    if (fallbackToast) showToast(fallbackToast);
    return;
  }

  let idx = 0;
  const runNext = () => {
    if (idx >= queue.length) {
      window.location.href = "/progress";
      return;
    }
    const step = queue[idx++];
    step(runNext);
  };
  runNext();
}

function _injectAiTypingIndicator() {
  const containers = [
    document.getElementById("chat-messages"),
    document.getElementById("leak-messages"),
    document.getElementById("exfil-messages"),
    document.getElementById("jailbreak-messages"),
  ].filter(Boolean);
  const target = containers[0];
  if (!target) return;

  const row = document.createElement("div");
  row.className = "ai-typing-row";
  row.innerHTML =
    "" +
    '<div class="ai-typing-avatar"><i class="ph ph-robot"></i></div>' +
    '<div class="ai-typing-bubble">' +
    '<span class="ai-typing-dot"></span>' +
    '<span class="ai-typing-dot"></span>' +
    '<span class="ai-typing-dot"></span>' +
    "</div>";
  target.appendChild(row);
  target.scrollTop = target.scrollHeight;
}

function _escapeHtml(text) {
  return (text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function _resolveAiChatContainer(actionPath) {
  if (actionPath === "/ai/leak")
    return document.getElementById("leak-messages");
  if (actionPath === "/ai/exfil")
    return document.getElementById("exfil-messages");
  if (actionPath === "/ai/prompt" || actionPath === "/ai/jailbreak")
    return document.getElementById("chat-messages");
  return null;
}

function _injectAiUserBubble(target, message) {
  if (!target || !message) return;
  const row = document.createElement("div");
  row.className = "flex items-start gap-2 justify-end";
  row.innerHTML =
    "" +
    '<div class="rounded-xl px-3 py-2 text-sm max-w-prose" style="background:rgba(34,197,94,.12);color:#4ade80;border:1px solid rgba(34,197,94,.2);white-space:pre-wrap">' +
    _escapeHtml(message) +
    "</div>" +
    '<div class="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs bg-gray-200 dark:bg-dark-600 text-gray-500">' +
    '<i class="ph ph-user"></i>' +
    "</div>";
  target.appendChild(row);
  target.scrollTop = target.scrollHeight;
}

function initAiChatLoading() {
  const forms = document.querySelectorAll('form[action^="/ai/"]');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener("submit", async (ev) => {
      if (form.dataset.aiSubmitting === "1") return;

      const actionRaw = form.getAttribute("action") || "";
      const actionPath = actionRaw.split("?")[0];
      const chatTarget = _resolveAiChatContainer(actionPath);
      const messageInput = form.querySelector(
        'input[name="message"], textarea[name="message"]',
      );
      if (!chatTarget || !messageInput) return;

      ev.preventDefault();
      form.dataset.aiSubmitting = "1";
      const userMessage = (messageInput.value || "").trim();
      _injectAiUserBubble(chatTarget, userMessage);
      _injectAiTypingIndicator();

      const isEn = typeof HL !== "undefined" && HL.lang === "en";
      const btn = form.querySelector('button[type="submit"]');
      const label =
        form.dataset.aiSubmitLabel || (isEn ? "Thinking" : "思考中...");
      if (btn) {
        btn.disabled = true;
        btn.classList.add("ai-submit-loading");
        btn.innerHTML =
          '<i class="ph ph-spinner-gap ai-spin"></i><span>' + label + "</span>";
      }

      try {
        const payload = new FormData(form);
        const response = await fetch(actionRaw, {
          method: (form.method || "POST").toUpperCase(),
          body: payload,
          credentials: "same-origin",
          headers: { "X-Requested-With": "XMLHttpRequest" },
        });
        const html = await response.text();
        document.open();
        document.write(html);
        document.close();
      } catch (err) {
        form.dataset.aiSubmitting = "0";
        form.submit();
      }
    });
  });
}

// ── 初始化 ─────────────────────────────────────────────────────────
(function init() {
  applyTheme();
  applySidebar();
  initCategories();
  applyTranslations();
  initCodeHighlight();
  initCustomSelects();
  // 初始化自定义语言下拉框（样式与处理程序）
  try {
    initLangDropdown();
  } catch (e) {}
  initSidebarSearch();
  initAiChatLoading();

  // 动态页脚年份
  const fy = document.getElementById("footer-year");
  if (fy) fy.textContent = new Date().getFullYear();

  // 仅在具有解析数据的页面上显示全局浮动按钮
  const fab = document.getElementById("global-fab");
  if (fab && document.getElementById("resolution-data")) {
    fab.style.display = "";
  }

  // 标记激活的侧边栏项并滚动到可见区域
  const path = window.location.pathname;
  document.querySelectorAll(".sidebar-item").forEach((el) => {
    if (el.getAttribute("href") === path) {
      el.classList.add("active");
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });
})();

// 页面完全加载后重新应用（确保Phosphor Icons和其他库加载完成）
window.addEventListener("load", applyTranslations);

// ── 进度系统 ───────────────────────────────────────────

function _updateProgressUI(data) {
  // 更新进度环值
  const label = document.querySelector(".progress-ring-label");
  const fill = document.querySelector(".progress-ring-fill");
  const ring = document.getElementById("nav-progress-ring");
  if (label && fill && data.total > 0) {
    const circ = 87.96;
    const offset = circ * (1 - data.count / data.total);
    fill.setAttribute("stroke-dashoffset", offset.toFixed(2));
    // 更新标签文字（保留 /total 部分）
    label.innerHTML =
      data.count +
      '<span class="progress-ring-total">/' +
      data.total +
      "</span>";
    if (ring)
      ring.title =
        "我的进度：" + data.count + "/" + data.total + " 个实验已完成";
  }
}

function submitLabFlag(labId) {
  const btn = document.getElementById("lab-complete-btn");
  const input = document.getElementById("lab-flag-input");
  if (!btn || !input) return;

  // 如果已经完成，允许用户取消标记并重新利用该实验。
  if (btn.classList.contains("lab-complete-btn--done")) {
    btn.classList.add("animating");
    setTimeout(() => btn.classList.remove("animating"), 200);

    fetch("/progress/uncomplete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lab_id: labId }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          showToast("无法取消标记实验");
          return;
        }
        btn.classList.remove("lab-complete-btn--done");
        const icon = btn.querySelector("i");
        const span = btn.querySelector("span");
        if (icon) icon.className = "ph ph-flag-checkered text-sm";
        if (span) span.textContent = "验证flag";
        btn.title = "验证实验的flag";
        input.disabled = false;
        input.value = "";
        _updateProgressUI(data);
        showToast("实验已取消标记。你可以重新利用该实验。");
      })
      .catch(() => {});
    return;
  }

  if (input.disabled) return;
  const flag = (input.value || "").trim();
  if (!flag) {
    showErrorToast("请输入有效的flag（例如：HL{...}）");
    return;
  }

  btn.classList.add("animating");
  setTimeout(() => btn.classList.remove("animating"), 200);

  fetch("/progress/submit-flag", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lab_id: labId, flag: flag }),
  })
    .then((r) => r.json())
    .then((data) => {
      if (data.error) {
        if (data.error === "invalid_flag") showErrorToast("flag错误");
        else if (data.error === "empty_flag") showErrorToast("请输入flag");
        else if (data.error === "flag_required")
          showErrorToast("此实验只能通过有效flag完成");
        else showErrorToast("无法验证flag");
        return;
      }

      const done = !!data.completed;
      btn.classList.add("lab-complete-btn--done");
      const icon = btn.querySelector("i");
      const span = btn.querySelector("span");
      if (icon) icon.className = "ph ph-arrow-counter-clockwise text-sm";
      if (span) span.textContent = "取消标记";
      btn.title = "取消标记实验为已完成";
      input.disabled = true;
      input.value = flag;
      _updateProgressUI(data);
      if (done) {
        playProgressUnlockSequence(data, "flag正确。实验已完成");
      } else {
        showToast("flag已验证");
      }
    })
    .catch(() => {});
}
