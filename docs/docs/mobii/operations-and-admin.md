---
sidebar_position: 6
title: Operations and Admin
description: Day-2 operations — accounts, modules, docs URL, production hosts.
---

# Operations and Admin

## Sign-in

Production Admin: [https://admin.mobiib2b.com](https://admin.mobiib2b.com).

If you have no account yet, ask a platform administrator. Operators with shell access can create
accounts via CLI — see [Creating an administrator](/getting-started#creating-an-administrator).
The Admin login footer links to that section on **this** documentation site
(`https://admin.mobiib2b.com/doc/…`).

## Module toggles

Use Admin → platform modules to disable domains you do not run. Off is reversible and
non-destructive.

## Documentation publish path

1. Build: `pnpm --filter docs run build`  
2. Publish static output to the docs release directory on the VPS  
3. Host nginx must serve that tree under **`location /doc/`** on `admin.mobiib2b.com`, **before**
   the Admin SPA `location /` fallback — see `pro_doc/admin-doc-path-publish.md` and
   `chatlog/2026-12-04-chat1-Admin手册doc上线/`  

Local preview: `pnpm --filter docs run dev`, then open paths under `/doc/`.

## Languages

- **Admin product UI:** en / zh-CN / zh-TW / pl  
- **This docs site switcher:** en / zh-CN / zh-TW  
