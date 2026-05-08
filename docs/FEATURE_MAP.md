# Feature Map

## Purpose
This file tracks implemented product features and where they live in the codebase.

## Implemented Features

| Feature | Status | Notes | Code Location |
| --- | --- | --- | --- |
| Monitoring dashboard and navigation | Partial | Uses API client with mock fallback for early UI continuity | `apps/ai-monitoring-web/app/dashboard`, `apps/ai-monitoring-web/components/ui.tsx` |
| Error event ingestion and triage | Partial | Persistent Mongo schema, list/detail/status endpoints, placeholder severity inference | `apps/ai-monitoring-api/src/modules/error-events`, `apps/ai-monitoring-api/src/modules/ai-analyzer` |
| Bug task management | Partial | CRUD-lite workflow for list, detail, status update, and verify actions | `apps/ai-monitoring-api/src/modules/bug-tasks`, `apps/ai-monitoring-web/app/bug-tasks` |
| Agent run tracking | Partial | Records and lists agent execution metadata | `apps/ai-monitoring-api/src/modules/agent-runs`, `apps/ai-monitoring-web/app/agent-runs` |
| Notification tracking | Partial | Saves test notifications and enqueues placeholder Redis jobs | `apps/ai-monitoring-api/src/modules/notifications`, `apps/ai-monitoring-web/app/settings/notifications` |
| Server metrics visibility | Partial | Mongo schema and current/history endpoints with monitoring UI pages | `apps/ai-monitoring-api/src/modules/server-metrics`, `apps/ai-monitoring-web/app/server-metrics` |
| Bookstore auth foundation | Partial | Register, login, and current-user lookup with simple token placeholder | `apps/book-api/src/modules/auth`, `apps/book-web/app/login`, `apps/book-web/app/register` |
| Book catalog management | Partial | Public list/detail plus admin create/update/delete foundations | `apps/book-api/src/modules/books`, `apps/book-api/src/modules/categories`, `apps/book-web/app/books`, `apps/book-web/app/admin/books` |
| Cart and checkout foundation | Partial | Cart item operations, order creation from cart snapshot, mock payment | `apps/book-api/src/modules/cart`, `apps/book-api/src/modules/orders`, `apps/book-api/src/modules/payments`, `apps/book-web/app/cart`, `apps/book-web/app/checkout` |
| Structured bookstore error forwarding | Partial | Request ID middleware, global exception filter, payload sanitization, safe monitoring client | `apps/book-api/src/common`, `apps/book-api/src/modules/error-client` |

## Common Risk Areas

- Auth foundation currently relies on simple token placeholders and request headers
- Cart and order flows do not yet include stronger transactional protections
- Monitoring UI depends on mock fallback if paired APIs are unavailable
- Queue processors are not implemented yet, only queue registration
