---
sidebar_position: 5
title: Bidding procurement
description: Sealed-intent bidding flow for scarce allocation deals.
---

# Bidding procurement

Bidding procurement is the **primary narrative** for scarce / high-value goods: seller-controlled
allocation, sealed intents, human review and prepayment gates — not a pure price auction.

## End-to-end story

1. Buyer organization is registered and eligible; users sign in on the Storefront  
2. Operators publish a campaign (SKU/quota, visibility, rules, intent template, deadlines)  
3. Buyers download the intent form, upload attachments, submit a **sealed** receipt  
4. After close: ops review → sales confirm (+ optional legal) → allocate win / lose  
5. Finance confirms prepayment matches the rule → convert to a real order (stable deal id)  
6. Fulfilment checklist passes → ship; reject / timeout / lose releases quota and stock  

## Rules of thumb

- Published bidding SKUs should not compete with ordinary cart purchase for the same stock  
- Receipt review is multi-role and audited (who / when / status)  
- Prepayment mismatch blocks convertible / shippable state  
- Direct buy and RFQ remain available for non-scarce catalog paths  

Implementation lives mainly in the `bidding` module plus cart/order gates documented in `pro_doc/PRO.md`
for operator-facing state machines.
