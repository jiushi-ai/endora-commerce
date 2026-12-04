---
sidebar_position: 3
title: 角色與入口
description: 大 B 營運、小 b 採購組織，以及三端產品入口。
---

# 角色與入口

## 業務角色

| 角色 | 含義 | 主入口 |
| --- | --- | --- |
| **大 B（平台）** | Mobii 營運：目錄、價格、競價活動、審核、履約、權限 | Admin |
| **小 b（採購組織）** | 客戶組織：商城、詢價、競價回執、訂單、成員 | Storefront |
| **Admin 內職責角色** | 銷售 / 財務 / 售後等收窄權限 | Admin（角色） |

目前為 **單一 Admin + 角色模型 A**。二期可 B-lite 拆第二管理前端，仍共用一套 API / 資料庫。

## 產品入口

1. **Admin** — 權限後台；命令面板；模組開關  
2. **Storefront** — SSR 商城；帳戶中心；競價中心  
3. **API** — REST + OpenAPI；API Key；Webhook  

帳號建立見 [建立管理員](../getting-started.md#creating-an-administrator)。
