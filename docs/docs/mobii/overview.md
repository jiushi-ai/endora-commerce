---
sidebar_position: 1
title: Platform overview
description: Mobii_Bidding_Platform_by_Endora — what the product is and who it serves.
---

# Platform overview

**Mobii_Bidding_Platform_by_Endora** (short: **Mobii Bidding Platform**) is the operator-facing
product built on the Endora Commerce kernel. It serves **B2B** and **B2C** buying on one codebase,
with three parallel deal paths:

- **Direct purchase** — priced catalog → cart → checkout → order
- **RFQ** — quote request → sales quote → accept → order
- **Bidding procurement** — sealed intent → multi-role review → allocation → prepayment → order

Customers are organised as **Organizations** (companies or personal orgs) with members, roles,
addresses and optional credit limits. Operators use a permissioned **Admin**; buyers use the
**Storefront**; integrations use **API / Webhooks**.

## Production surfaces (this deployment)

| Surface | Role | URL |
| --- | --- | --- |
| Admin (大 B ops) | Platform operators | [https://admin.mobiib2b.com](https://admin.mobiib2b.com) |
| Storefront (小 b / buyers) | Buyer organizations | [https://www.mobiib2b.com](https://www.mobiib2b.com) |
| This documentation | Operators & builders | [https://admin.mobiib2b.com/doc/](https://admin.mobiib2b.com/doc/) |

API traffic uses the deployment’s API host (see your ops runbook). Do not publish passwords in docs;
rotate credentials through the team’s secure channel.

## Read next

1. [Architecture](/mobii/architecture) — kernel, modules, tenancy
2. [Roles & surfaces](/mobii/roles-and-surfaces) — 大 B / 小 b / operators
3. [Capabilities](/mobii/capabilities) — business domains
4. [Bidding procurement](/mobii/bidding-procurement) — sealed-bid flow
5. [Operations & Admin](/mobii/operations-and-admin) — accounts, modules, day-2
6. [Relation to Endora](/mobii/relation-to-endora) — what we inherit vs customise
