# 2026-12-04-chat1-Admin手册doc上线 会话沟通记录

用途：归档 Admin 登录页手册链接改为同域 `/doc/`、Docusaurus 构建排错、以及 ECS 主机 nginx + 静态发布上线全过程；并沉淀可复用的上线操作手册。
范围：登录 URL 改造（批次 77）、`pnpm --filter docs run build` broken links、生产 `/doc/` 404、WSL scp 失败、Windows 传包与解压挂载。
本文件夹同时存放提问截图：无单独 fig 落盘（过程截图保留在 Cursor assets，正文以步骤与结论为准）。

配套代码/说明：`pro_doc/admin-doc-path-publish.md`、`deploy/nginx.example.conf`、`docs/docusaurus.config.js`（`baseUrl: /doc/`）。

---

## chat ask

时间：2026-12-03 ~ 2026-12-04

Admin 登录页「see the Getting started guide」原指向开源 `docs.commerce.endora.software`。改为同域 `https://admin.mobiib2b.com/doc/...`，并建设 Mobii 深菜单三语文档。本地 `pnpm --filter docs run build` 报 broken links；Docker 发布 Admin 后点击链接仍进登录壳或 nginx 404。请分析原因并指导 ECS（`/usr/local/nginx`）上线。

---

## chat rep

时间：2026-12-04 ~ 2026-12-05（CST）

### 结论摘要

1. **链接改造**：`packages/admin-shell` 的 `ADMIN_ACCOUNT_HELP_URL` → `https://admin.mobiib2b.com/doc/getting-started/#creating-an-administrator`（需重建并发布 admin 镜像）。
2. **手册构建**：Docusaurus `baseUrl=/doc/`，语系 en / zh-CN / zh-TW；Mobii 深菜单在 `docs/docs/mobii/`。站内链接须用绝对路径（如 `/mobii/overview`），勿用 `./xxx.md`（`trailingSlash: true` 会解析错）。
3. **Docker 不够**：`docs build` 产物**不会**打进 admin 镜像。生产必须：**主机目录放静态文件** + **主机 nginx `location ^~ /doc/`**（在 Admin `location /` 之前）。
4. **上线现象对照**  
   - 仍显示登录壳 → `/doc/` 未配置，请求进了 Admin SPA。  
   - 显示 nginx 404 → `/doc/` 已命中，但 `current/` 无文件，或 `alias`+`try_files` 踩坑。  
5. **传包**：WSL 内 `ssh`/`scp`/`rsync` 可能被代理打到 `198.18.0.61` 失败；用 **Windows `scp.exe`** 传到 ECS，再在 SSH 会话解压。

---

## 上线操作手册（可复用）

### 环境约定（本部署）

| 项 | 值 |
| --- | --- |
| Admin | `https://admin.mobiib2b.com` |
| 手册根 | `https://admin.mobiib2b.com/doc/` |
| 登录锚点 | `https://admin.mobiib2b.com/doc/getting-started/#creating-an-administrator` |
| 主机 nginx | `/usr/local/nginx`，vhost：`/usr/local/nginx/conf/vhost/mobii-b2b.conf` |
| 静态根 | `/var/www/admin.mobiib2b.com-doc/current/`（symlink → `releases/<REL>/`） |
| 业务容器 | `/opt/b2b` + `compose.prod.yml`（admin 仍只负责 SPA :8080） |

### A. 本机构建

```bash
cd /home/eden/github/endora-commerce
pnpm --filter docs run build
test -f docs/build/index.html && echo BUILD_OK
REL=$(date +%y%m%d-%H%M%S)
echo REL=$REL
tar -C docs/build -czf /tmp/mobii-doc-${REL}.tgz .
cp /tmp/mobii-doc-${REL}.tgz /mnt/c/Users/90/Desktop/   # 按本机 Windows 用户改路径
```

### B. 上传到 ECS（Windows PowerShell，勿在坏掉的 WSL ssh 里用 `\\wsl$\`）

```powershell
scp.exe C:\Users\90\Desktop\mobii-doc-XXXX.tgz root@8.138.24.251:/tmp/
```

### C. ECS 解压并切换 current

```bash
TGZ=/tmp/mobii-doc-XXXX.tgz          # 改成实际上传文件名
REL=XXXX                             # 与包名中时间戳一致，如 261204-173511

mkdir -p /var/www/admin.mobiib2b.com-doc/releases/${REL}
tar -C /var/www/admin.mobiib2b.com-doc/releases/${REL} -xzf "$TGZ"
ln -sfn /var/www/admin.mobiib2b.com-doc/releases/${REL} /var/www/admin.mobiib2b.com-doc/current

test -f /var/www/admin.mobiib2b.com-doc/current/index.html && echo HAS_INDEX
test -f /var/www/admin.mobiib2b.com-doc/current/getting-started/index.html && echo HAS_GS
```

### D. 主机 nginx（admin.mobiib2b.com 的 443 server，且在 `location /` 之前）

```nginx
    location ^~ /doc/ {
        alias /var/www/admin.mobiib2b.com-doc/current/;
        index index.html;
        gzip on;
        gzip_types application/json application/javascript text/css application/xml image/svg+xml;
    }
```

注意：

- `alias` 路径**末尾必须有 `/`**
- **不要**与 `alias` 同用 `try_files $uri $uri/ =404;`（易误 404）
- 改完后：

```bash
/usr/local/nginx/sbin/nginx -t
/usr/local/nginx/sbin/nginx -s reload
```

### E. 验收

```bash
curl -sI https://admin.mobiib2b.com/doc/ | head -15
curl -sI https://admin.mobiib2b.com/doc/getting-started/ | head -15
curl -s https://admin.mobiib2b.com/doc/getting-started/ | head -20
```

期望：HTTP 200；HTML 为 Docusaurus 手册（非登录页、非 nginx 404 短页）。

浏览器：打开登录页红框链接，或直接访问  
https://admin.mobiib2b.com/doc/getting-started/#creating-an-administrator

### F. 以后只更新手册内容（nginx 已配好时）

1. 本机 `pnpm --filter docs run build` → 打 tgz → Windows `scp.exe` 上传  
2. ECS 解压新 `releases/<REL>` → `ln -sfn ... current`  
3. **一般无需**改 nginx / 无需重建 admin 镜像（除非改了登录 URL 常量）

### G. 回滚手册静态站

```bash
ls -la /var/www/admin.mobiib2b.com-doc/releases/
ln -sfn /var/www/admin.mobiib2b.com-doc/releases/<旧REL> /var/www/admin.mobiib2b.com-doc/current
# 通常不必 reload nginx（symlink 下一次请求即生效）
```

---

## chat ask

时间：2026-12-04 17:47

已经部署上了，请总结一个上线 doc 手册，放到 chatlog 下面。

---

## chat rep

时间：2026-12-04 17:47

已按 chat-log 规则落盘本文件：`chatlog/2026-12-04-chat1-Admin手册doc上线/`。上文「上线操作手册（可复用）」即为正式步骤；日常发布以本节 A～G 为准，细节指针仍见 `pro_doc/admin-doc-path-publish.md`。
