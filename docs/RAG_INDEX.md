# RAG Index

This file maps business flows to docs, modules, source files, database tables, and common bug patterns.

Use this file before scanning the whole repository.

---

## businessFlow: auth

Purpose:
- Handles register, login, current user, and role-based access.

Primary docs:
- docs/FEATURE_MAP.md#auth
- docs/API_MAP.md#auth-api
- docs/DATABASE_SCHEMA.md#users

Primary files:
- apps/bookstore-api/src/modules/auth
- apps/bookstore-api/src/modules/users
- apps/bookstore-web/src/features/auth

Related tables:
- users

Common bugs:
- invalid credentials
- token expired
- wrong role permission
- password hashing issue

Severity:
- High

---

## businessFlow: book-management

Purpose:
- Handles admin book creation, update, delete, listing, and category relation.

Primary docs:
- docs/FEATURE_MAP.md#book-management
- docs/API_MAP.md#book-api
- docs/DATABASE_SCHEMA.md#books

Primary files:
- apps/bookstore-api/src/modules/books
- apps/bookstore-api/src/modules/categories
- apps/bookstore-web/src/features/admin/books

Related tables:
- books
- categories

Common bugs:
- invalid price
- missing category
- wrong stock value
- book status not updated

Severity:
- Medium

---

## businessFlow: checkout

Purpose:
- Handles cart validation, stock check, order creation, order items, and mock payment.

Primary docs:
- docs/FEATURE_MAP.md#checkout
- docs/API_MAP.md#order-api
- docs/DATABASE_SCHEMA.md#orders

Primary files:
- apps/bookstore-api/src/modules/cart
- apps/bookstore-api/src/modules/order
- apps/bookstore-api/src/modules/payment
- apps/bookstore-web/src/features/cart
- apps/bookstore-web/src/features/checkout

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

Severity:
- Critical

---

## businessFlow: error-tracking

Purpose:
- Captures backend exceptions with business context and saves them to monitoring DB.

Primary docs:
- docs/ERROR_CONTEXT_RULE.md
- docs/API_MAP.md#error-events-api
- docs/DATABASE_SCHEMA.md#error_events

Primary files:
- apps/bookstore-api/src/common/filters
- apps/bookstore-api/src/common/middleware
- apps/bookstore-api/src/common/logger
- apps/monitoring-api/src/modules/error-events

Related tables:
- error_events

Common bugs:
- missing requestId
- missing businessFlow
- sensitive data leaked in payloadSnapshot
- stack trace not saved
- duplicate error event

Severity:
- High

---

## businessFlow: bug-task-handling

Purpose:
- Creates and manages bug tasks from error events.

Primary docs:
- docs/FEATURE_MAP.md#bug-task-handling
- docs/API_MAP.md#bug-tasks-api
- docs/DATABASE_SCHEMA.md#bug_tasks

Primary files:
- apps/monitoring-api/src/modules/bug-tasks
- apps/monitoring-web/src/features/bug-tasks

Related tables:
- bug_tasks
- bug_task_logs
- agent_runs
- test_results

Common bugs:
- wrong status transition
- duplicate task creation
- task not linked to error event
- ready_to_test without test result

Severity:
- High