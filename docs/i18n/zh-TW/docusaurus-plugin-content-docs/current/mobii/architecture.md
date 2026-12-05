---
sidebar_position: 2
title: 架構
description: 應用、模組、租戶，以及 Mobii 平台如何組合。
---

# 架構

Mobii 競價批採平台採用 **模組化商務核心**：上層應用、中層平台服務、下層業務 **模組**。

## 分層

| 層 | 含義 |
| --- | --- |
| **Apps** | backend / admin / storefront / docs |
| **Platform** | 組合、EventBus、Command Bus、租戶、模組生命週期 |
| **Contracts** | 共用 API 契約（Zod） |
| **Modules** | 業務能力包（認證、組織、競價、目錄等） |

跨模組呼叫只能走匯出服務或 EventBus。Admin 寫操作走 Command Bus，稽核一致。

## 租戶

**Organization** 是買家活動的租戶邊界。平台管理員可跨組織；受限角色按組織收窄。銷售管道繼續約束前台內容與目錄可見性。

## 模組啟停

「部署可用」×「營運啟用」。關閉的模組對 API / Admin / Storefront 形同未安裝。優先在後台關閉未使用的模組。

## 文件託管

本站發佈於 **https://admin.mobiib2b.com/doc/**。語系切換：English / 簡體中文 / 繁體中文。
