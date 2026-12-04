---
sidebar_position: 2
title: Architecture
description: Kernel, modules, tenancy and how Mobii sits on Endora Commerce.
---

# Architecture

Mobii Bidding Platform keeps the Endora **modular commerce kernel** and layers product meaning
(bidding procurement, operator roles, branded surfaces) on top.

## Layers

| Layer | What it is |
| --- | --- |
| **Apps** | `backend` (Fastify API + workers), `admin` (Vite SPA), `storefront` (Next.js), `docs` (this site) |
| **Platform** | `@endora-commerce/platform` — composition, EventBus, Command Bus, tenancy, module lifecycle |
| **Contracts** | Zod schemas in `@endora-commerce/contracts` — API-first shapes |
| **Modules** | `packages/modules/*` — domain capability packs (auth, organizations, bidding, catalog, …) |

Cross-module calls go through exported services or the in-process EventBus — never another module’s
internals. Admin writes go through the Command Bus so auditing stays uniform.

## Tenancy

The **Organization** is the tenant boundary for buyer activity. Platform administrators may see
across organizations; confined admin roles are scoped. Sales channels further scope storefront
content and catalog visibility.

## Module activation

Presence is **platform availability** (deployment) × **operator activation** (Admin module screen).
A module that is off behaves as if never installed for API, Admin UI and Storefront (except its own
activation control). Prefer turning off unused commerce modules rather than deleting packages until
a dedicated trim batch is planned.

## Documentation hosting

This site is built with Docusaurus and published at **`https://admin.mobiib2b.com/doc/`**
(`baseUrl: /doc/`). Upstream Endora published at `docs.commerce.endora.software`; that origin is
not used for Mobii Admin help links.
