# Admin 同域手册 `/doc/` 发布说明（Mobii）

## 目标 URL

- 手册根：`https://admin.mobiib2b.com/doc/`
- 创建管理员锚点：`https://admin.mobiib2b.com/doc/getting-started/#creating-an-administrator`
- Admin 登录页链接常量：`packages/admin-shell` → `ADMIN_ACCOUNT_HELP_URL`

## 构建

```bash
pnpm --filter docs run build
# 产物目录一般为 docs/build/（以 Docusaurus 输出为准）
```

`docs/docusaurus.config.js`：`url = https://admin.mobiib2b.com`，`baseUrl = /doc/`。  
语系切换：`en` / `zh-CN` / `zh-TW`（产品 Admin 仍可有 pl；手册不展示 pl）。

## 主机 nginx

在 **admin** 的 `server` 中，于 SPA `location /` **之前**增加 `location ^~ /doc/`，将静态文档目录 alias/root 到发布目录。模板见 `deploy/nginx.example.conf` 内注释块。

注意：`alias` 路径末尾 `/` 与 `location /doc/` 的拼接规则；发布后用浏览器验证：

1. `/doc/` 打开手册首页  
2. `/doc/zh-CN/`、`/doc/zh-TW/` 语言切换  
3. Admin 登录页「Getting started」链到本域 `/doc/…`，不再跳到 `docs.commerce.endora.software`

## 回滚

保留上一版 `releases/<sha>`，将 `current` 符号链接指回旧版即可（与独立 docs 主机发布相同思路）。
