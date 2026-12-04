---
sidebar_position: 3
title: 角色与入口
description: 大 B 运营、小 b 采购组织，以及三端产品入口。
---

# 角色与入口

## 业务角色

| 角色 | 含义 | 主入口 |
| --- | --- | --- |
| **大 B（平台）** | Mobii 运营：目录、价格、竞价活动、审核、履约、权限 | Admin |
| **小 b（采购组织）** | 客户组织：商城、询价、竞价回执、订单、成员 | Storefront |
| **Admin 内职责角色** | 销售 / 财务 / 售后等收窄权限 | Admin（角色） |

当前为 **单一 Admin + 角色模型 A**。二期可 B-lite 拆第二管理前端，仍共享一套 API / 库。

## 产品入口

1. **Admin** — 权限后台；命令面板；模块开关  
2. **Storefront** — SSR 商城；账户中心；竞价中心  
3. **API** — REST + OpenAPI；API Key；Webhook  

账号创建见 [创建管理员](../getting-started.md#creating-an-administrator)。
