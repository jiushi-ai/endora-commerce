---
sidebar_position: 1
title: 平台总览
description: Mobii_Bidding_Platform_by_Endora — 产品是什么、服务谁。
---

# 平台总览

**Mobii_Bidding_Platform_by_Endora**（简称 **Mobii 竞价批采平台**）基于 Endora Commerce 内核构建。同一套系统服务 B2B / B2C，并支持三条并行成交路径：

- **直购**：标价目录 → 购物车 → 结账 → 订单
- **询价 RFQ**：报价请求 → 销售报价 → 接受 → 订单
- **竞价批采**：密封意向 → 多角色审核 → 配额分配 → 预付确认 → 订单

客户以 **组织（Organization）** 为边界；运营使用权限化 **Admin**；买家使用 **Storefront**；集成走 **API / Webhook**。

## 本部署生产入口

| 端 | 角色 | URL |
| --- | --- | --- |
| Admin（大 B） | 平台运营 | https://admin.mobiib2b.com |
| Storefront（小 b / 买家） | 采购组织 | https://www.mobiib2b.com |
| 本文档 | 运营与研发 | https://admin.mobiib2b.com/doc/ |

口令请勿写入文档，经团队安全渠道保管与轮换。

## 继续阅读

1. [架构](/mobii/architecture)
2. [角色与入口](/mobii/roles-and-surfaces)
3. [能力全景](/mobii/capabilities)
4. [竞价批采](/mobii/bidding-procurement)
5. [运维与 Admin](/mobii/operations-and-admin)
6. [与 Endora 的关系](/mobii/relation-to-endora)
