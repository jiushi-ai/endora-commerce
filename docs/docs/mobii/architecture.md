---
sidebar_position: 2
title: Architecture
description: Apps, modules, tenancy and how the Mobii platform is composed.
---

# Architecture

Mobii Bidding Platform uses a **modular commerce kernel**: applications on top, shared platform
services in the middle, and domain **modules** for business capability.

## Layers

| Layer | What it is |
| --- | --- |
| **Apps** | `backend` (API + workers), `admin` (Vite SPA), `storefront` (Next.js), `docs` (this site) |
| **Platform** | Composition, EventBus, Command Bus, tenancy, module lifecycle |
| **Contracts** | Shared API schemas (Zod) — API-first shapes |
| **Modules** | Domain capability packs (auth, organizations, bidding, catalog, …) |

Cross-module calls go through exported services or the in-process EventBus — never another module’s
internals. Admin writes go through the Command Bus so auditing stays uniform.

## Tenancy

The **Organization** is the tenant boundary for buyer activity. Platform administrators may see
across organizations; confined admin roles are scoped. Sales channels further scope storefront
content and catalog visibility.

## Module activation

Presence is **platform availability** (deployment) × **operator activation** (Admin module screen).
A module that is off behaves as if never installed for API, Admin UI and Storefront (except its own
activation control). Prefer turning off unused modules rather than deleting packages until a
dedicated trim batch is planned.

## Documentation hosting

This site is built with Docusaurus and published at **`https://admin.mobiib2b.com/doc/`**
(`baseUrl: /doc/`). Language switcher: English / 简体中文 / 繁體中文.
