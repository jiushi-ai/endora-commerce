---
sidebar_position: 3
title: Roles and surfaces
description: 大 B operators, 小 b buyer orgs, and the three product surfaces.
---

# Roles and surfaces

## Business roles (Mobii vocabulary)

| Role | Meaning | Primary surface |
| --- | --- | --- |
| **大 B (platform)** | Mobii operators: catalog, pricing, bidding campaigns, review, fulfilment, permissions | Admin |
| **小 b (buyer org)** | Customer organization: shop, RFQ, bid intents, orders, members | Storefront |
| **Operators inside Admin** | Sales / finance / support with narrower permissions | Admin (roles) |

Today **one Admin app** serves platform and confined operators (role model **A**). A future
**B-lite** split can add a second Admin shell that still shares one API and one database.

## Product surfaces

1. **Admin** — permissioned back office; command palette (⌘K / Ctrl+K); module toggles  
2. **Storefront** — SSR shop; account centre; bidding centre and receipts  
3. **API** — REST + OpenAPI; API keys; outbound webhooks  

## Creating access

- New Admin users: ask a platform administrator, or use the CLI described in
  [Creating an administrator](../getting-started.md#creating-an-administrator).
- Buyer users: organization invite / registration flows on the Storefront.
