---
name: sync-context-after-code
description: Use this skill after any code change that affects behavior, APIs, database schema, business flows, error handling, monitoring, notifications, tests, deployment commands, or project structure. This skill updates project memory, context docs, and RAG index so future Codex sessions understand the system without rescanning the whole repo.
---

# Sync Context After Code Skill

Use this skill after implementing code changes.

The purpose is to keep project memory updated so future agents can understand the system quickly.

## Step 1: Inspect What Changed

Review the changed files and identify whether the change affects:

- system architecture
- feature behavior
- API contract
- database schema
- error logging format
- bug task workflow
- notification workflow
- server/deployment setup
- test/build commands
- module ownership
- important file paths

## Step 2: Update Relevant Docs

Update only the docs affected by the change.

### Update `docs/SYSTEM_OVERVIEW.md` when:

- a new app is added
- architecture changes
- communication between systems changes
- monitoring flow changes
- deployment structure changes

### Update `docs/FEATURE_MAP.md` when:

- a new feature is added
- business flow changes
- feature severity changes
- module ownership changes
- common bug cases change

### Update `docs/API_MAP.md` when:

- API endpoint is added, removed, or changed
- request body changes
- response shape changes
- API error behavior changes
- controller/service file path changes

### Update `docs/DATABASE_SCHEMA.md` when:

- table is added
- column is added/removed/renamed
- enum changes
- relationship changes
- index/constraint changes

### Update `docs/CODE_RULES.md` when:

- the user gives repeated review feedback
- a recurring mistake is found
- a new coding convention is introduced
- a new safety rule is needed

### Update `docs/BUG_FIX_PLAYBOOK.md` when:

- bug fixing process changes
- verification process changes
- test/build commands change
- branch/deploy workflow changes

### Update `docs/RAG_INDEX.md` when:

- important files move
- feature-to-file mapping changes
- businessFlow-to-module mapping changes
- new docs are added
- new common bug patterns are found

## Step 3: RAG Index Format

Keep `docs/RAG_INDEX.md` concise and searchable.

Use this format:

```md
## businessFlow: checkout

Purpose:
- Handles cart validation, stock check, order creation, and mock payment.

Primary docs:
- docs/FEATURE_MAP.md#checkout
- docs/API_MAP.md#post-api-orders
- docs/DATABASE_SCHEMA.md#orders

Primary files:
- apps/bookstore-api/src/modules/order/order.controller.ts
- apps/bookstore-api/src/modules/order/order.service.ts
- apps/bookstore-api/src/modules/cart/cart.service.ts
- apps/bookstore-api/src/modules/payment/payment.service.ts

Related tables:
- carts
- cart_items
- orders
- order_items
- payments
- books

Common bugs:
- empty cart
- stock not enough
- transaction rollback missing
- invalid order status
- payment mock failed