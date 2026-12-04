---
sidebar_position: 2
title: 架構
description: 核心、模組、租戶，以及 Mobii 如何建於 Endora 之上。
---

# 架構

Mobii 競價批採平台保留 Endora **模組化商務核心**，並在其上疊加產品語意（競價批採、營運角色、品牌入口）。

## 分層

| 層 | 含義 |
| --- | --- |
| **Apps** | backend / admin / storefront / docs |
| **Platform** | 組合、EventBus、Command Bus、租戶、模組生命週期 |
| **Contracts** | Zod API 契約 |
| **Modules** | packages/modules/* 業務能力包 |

跨模組呼叫只能走匯出服務或 EventBus。Admin 寫操作走 Command Bus，稽核一致。

## 租戶

**Organization** 是買家活動的租戶邊界。平台管理員可跨組織；受限角色按組織收窄。銷售管道繼續約束前台內容與目錄可見性。

## 模組啟停

「部署可用」×「營運啟用」。關閉的模組對 API / Admin / Storefront 形同未安裝。優先在後台關閉未使用的電商模組，實體刪除另開批次。

## 文件託管

本站 Docusaurus 發佈於 **https://admin.mobiib2b.com/doc/**（`baseUrl: /doc/`）。不再使用開源 `docs.commerce.endora.software` 作為 Admin 說明連結目標。
