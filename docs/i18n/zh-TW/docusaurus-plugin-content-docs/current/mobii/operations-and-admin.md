---
sidebar_position: 6
title: 維運與 Admin
description: 帳號、模組、文件 URL 與生產主機。
---

# 維運與 Admin

## 登入

生產 Admin：https://admin.mobiib2b.com  

無帳號時請聯繫平台管理員；有主機權限時可用 CLI 建立，見 [建立管理員](../getting-started.md#creating-an-administrator)。登入頁頁腳指向 **本站** `/doc/`，不再指向開源 Endora 文件網域。

## 模組開關

Admin → 平台模組中關閉暫不使用的能力。關閉可逆、不刪資料。

## 文件發佈

1. `pnpm --filter docs run build`  
2. 將靜態產物發佈到 VPS 文件目錄  
3. 主機 nginx 在 `admin.mobiib2b.com` 上用 **`location /doc/`** 提供該目錄，且須排在 SPA `location /` 之前（見 `deploy/nginx.example.conf`）

## 語系

- 產品 Admin UI：en / zh-CN / zh-TW / pl  
- 本文件切換：en / zh-CN / zh-TW  
