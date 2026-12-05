---
sidebar_position: 6
title: 运维与 Admin
description: 账号、模块、文档 URL 与生产主机。
---

# 运维与 Admin

## 登录

生产 Admin：https://admin.mobiib2b.com  

无账号时请联系平台管理员；有主机权限时可用 CLI 创建，见 [创建管理员](/getting-started#creating-an-administrator)。登录页页脚指向 **本站** `/doc/`。

## 模块开关

Admin → 平台模块中关闭暂不使用的能力。关闭可逆、不删数据。

## 文档发布

1. `pnpm --filter docs run build`  
2. 将静态产物发布到 VPS 文档目录  
3. 主机 nginx 在 `admin.mobiib2b.com` 上用 **`location /doc/`** 提供该目录（须在 SPA `location /` 之前）  

细则见 `pro_doc/admin-doc-path-publish.md` 与 `chatlog/2026-12-04-chat1-Admin手册doc上线/`。

## 语系

- 产品 Admin UI：en / zh-CN / zh-TW / pl  
- 本手册切换：en / zh-CN / zh-TW  
