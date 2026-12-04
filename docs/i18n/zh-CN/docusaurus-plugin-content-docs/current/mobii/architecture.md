---
sidebar_position: 2
title: 架构
description: 内核、模块、租户，以及 Mobii 如何坐落在 Endora 之上。
---

# 架构

Mobii 竞价批采平台保留 Endora **模块化商务内核**，并在其上叠加产品语义（竞价批采、运营角色、品牌入口）。

## 分层

| 层 | 含义 |
| --- | --- |
| **Apps** | backend / admin / storefront / docs |
| **Platform** | 组合、EventBus、Command Bus、租户、模块生命周期 |
| **Contracts** | Zod API 契约 |
| **Modules** | packages/modules/* 业务能力包 |

跨模块调用只能走导出服务或 EventBus。Admin 写操作走 Command Bus，审计一致。

## 租户

**Organization** 是买家活动的租户边界。平台管理员可跨组织；受限角色按组织收窄。销售渠道继续约束前台内容与目录可见性。

## 模块启停

「部署可用」×「运营启用」。关闭的模块对 API / Admin / Storefront 形同未安装。优先在后台关闭未使用的电商模块，物理删除另开批次。

## 文档托管

本站 Docusaurus 发布于 **https://admin.mobiib2b.com/doc/**（`baseUrl: /doc/`）。不再使用开源 `docs.commerce.endora.software` 作为 Admin 帮助链接目标。
