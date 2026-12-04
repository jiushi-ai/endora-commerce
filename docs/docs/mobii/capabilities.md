---
sidebar_position: 4
title: Capabilities
description: Business domains available on Mobii Bidding Platform.
---

# Capabilities

Business-oriented map of what the platform can do. Detail for each module also lives under
**Modules** in the sidebar (generated from module packages).

## Catalog and merchandising

Products, variants, categories, attributes, asset library; channel- and language-aware content;
custom fields; search; comparisons; SEO.

## Pricing, tax, promotions

Price lists by currency / catalog / organization / channel; tax resolution; cart promotions.
Bidding campaigns carry their own rule versions (floors, caps, prepayment).

## Customers and organizations

Organization as tenant; members and roles; addresses; sales-rep assignment; MFA; credit limits.

## Deal paths

| Path | When | Outcome |
| --- | --- | --- |
| Direct buy | Clear list price | Order → fulfilment |
| RFQ | Large / unpriced deals | Quote → accept → order |
| **Bidding procurement** | Scarce allocation | Sealed intent → review → allocate → prepay → order |
| Quick order / shopping lists | Repeat buyers | Faster replenishment |

## Orders, payments, credit

Configurable payment methods (bank transfer, pickup, credit limit, …). Online card gateways are
extension points. Bidding deals gate fulfilment on prepayment confirmation.

## Inventory, shipping, returns, invoices

Stock and reservations; shipment lifecycle; RMA; invoice / proforma PDFs and ledger abstractions;
document templates (including bid intent forms).

## Content and outreach

CMS, blog, megamenu, transactional email, newsletter tooling, product feeds, analytics tags.

## Collaboration

CRM opportunities; projects and tasks; bidding review workflows with audit trails; admin search and
notifications.

## Governance

Multi-channel, multi-currency, multi-language Admin UI (en / zh-CN / zh-TW / pl in product UI).
Docs site language switcher exposes **en / zh-CN / zh-TW** only. Modules can be deactivated without
destroying data.
