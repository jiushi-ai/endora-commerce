---
sidebar_position: 1
slug: /
title: 平台總覽
description: Mobii 競價批採平台 — 產品是什麼、服務誰。
---

# 平台總覽

**Mobii 競價批採平台**（英文：**Mobii Bidding Platform**）面向營運方，在同一套系統中服務 B2B / B2C，並支援三條並行成交路徑：

- **直購**：標價目錄 → 購物車 → 結帳 → 訂單
- **詢價 RFQ**：報價請求 → 銷售報價 → 接受 → 訂單
- **競價批採**：密封意向 → 多角色審核 → 配額分配 → 預付確認 → 訂單

客戶以 **組織（Organization）** 為邊界；營運使用權限化 **Admin**；買家使用 **Storefront**；整合走 **API / Webhook**。

## 生產入口

| 端 | 角色 | URL |
| --- | --- | --- |
| Admin | 平台營運 | https://admin.mobiib2b.com |
| Storefront | 採購組織 | https://www.mobiib2b.com |
| 本文件 | 營運與研發 | https://admin.mobiib2b.com/doc/ |

口令請勿寫入文件，經團隊安全管道保管與輪換。

## 繼續閱讀

1. [架構](/mobii/architecture)
2. [角色與入口](/mobii/roles-and-surfaces)
3. [能力全景](/mobii/capabilities)
4. [競價批採](/mobii/bidding-procurement)
5. [維運與 Admin](/mobii/operations-and-admin)
