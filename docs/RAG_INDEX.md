# RAG Index

This file maps business flows to docs, modules, source files, and common bug patterns.

## businessFlow: auth

Purpose:
- Handles register, login, and current user lookup for the bookstore.

Primary docs:
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md

Primary files:
- apps/book-api/src/modules/auth
- apps/book-api/src/modules/users
- apps/book-web/app/login/page.tsx
- apps/book-web/app/register/page.tsx

Related tables:
- users

Common bugs:
- invalid credentials
- duplicate email registration
- missing user header on `me`

## businessFlow: book-management

Purpose:
- Handles public catalog browsing and admin catalog maintenance.

Primary docs:
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md

Primary files:
- apps/book-api/src/modules/books
- apps/book-api/src/modules/categories
- apps/book-web/app/books
- apps/book-web/app/admin/books

Related tables:
- books
- categories

Common bugs:
- missing category on book creation
- duplicate book slug
- stale admin catalog data

## businessFlow: checkout

Purpose:
- Handles cart mutation, order creation, and mock payment.

Primary docs:
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md

Primary files:
- apps/book-api/src/modules/cart
- apps/book-api/src/modules/orders
- apps/book-api/src/modules/payments
- apps/book-web/app/cart/page.tsx
- apps/book-web/app/checkout/page.tsx

Related tables:
- carts
- orders
- payments
- books

Common bugs:
- empty cart
- missing `x-user-id`
- order not updated after mock payment

## businessFlow: error-tracking

Purpose:
- Captures bookstore backend exceptions and stores them in the monitoring system.

Primary docs:
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md

Primary files:
- apps/book-api/src/common/filters/global-exception.filter.ts
- apps/book-api/src/common/middleware/request-id.middleware.ts
- apps/book-api/src/common/utils/sanitize-payload.ts
- apps/book-api/src/modules/error-client/error-client.service.ts
- apps/ai-monitoring-api/src/modules/error-events

Related tables:
- errorevents

Common bugs:
- missing request ID
- sensitive payload keys not redacted
- monitoring API unavailable during bookstore failure

## businessFlow: bug-task-handling

Purpose:
- Creates and updates repair tasks from monitored errors.

Primary docs:
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md

Primary files:
- apps/ai-monitoring-api/src/modules/bug-tasks
- apps/ai-monitoring-api/src/modules/ai-analyzer
- apps/ai-monitoring-web/app/bug-tasks

Related tables:
- bugtasks
- bugtasklogs
- agentruns

Common bugs:
- missing task log on status transition
- duplicate analyzer task creation
- verification note not preserved
