---
sidebar_position: 2
title: 架构
description: 应用、模块、租户，以及 Mobii 平台如何组合。
---

# 架构

Mobii 竞价批采平台采用 **模块化商务内核**：上层应用、中层平台服务、下层业务 **模块**。

## 分层

| 层 | 含义 |
| --- | --- |
| **Apps** | backend / admin / storefront / docs |
| **Platform** | 组合、EventBus、Command Bus、租户、模块生命周期 |
| **Contracts** | 共享 API 契约（Zod） |
| **Modules** | 业务能力包（认证、组织、竞价、目录等） |

跨模块调用只能走导出服务或 EventBus。Admin 写操作走 Command Bus，审计一致。

## 租户

**Organization** 是买家活动的租户边界。平台管理员可跨组织；受限角色按组织收窄。销售渠道继续约束前台内容与目录可见性。

## 模块启停

「部署可用」×「运营启用」。关闭的模块对 API / Admin / Storefront 形同未安装。优先在后台关闭未使用的模块。

## 文档托管

本站发布于 **https://admin.mobiib2b.com/doc/**。语系切换：English / 简体中文 / 繁體中文。
