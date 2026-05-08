# API Map

## Purpose
This file inventories the repository API surface and summarizes request and response responsibilities.

## Implemented HTTP Applications

- `apps/ai-monitoring-api`: NestJS API with `/health` and `/api/*` routes
- `apps/book-api`: NestJS API with `/health` and `/api/*` routes

## AI Monitoring API

### GET `/health`
- File: `apps/ai-monitoring-api/src/modules/health/health.controller.ts`
- Access: public
- Purpose: liveness check

### POST `/api/error-events`
- File: `apps/ai-monitoring-api/src/modules/error-events/error-events.controller.ts`
- Access: internal application callers
- Request: `CreateErrorEventDto`
- Purpose: save structured runtime error context

### GET `/api/error-events`
- File: `apps/ai-monitoring-api/src/modules/error-events/error-events.controller.ts`
- Access: internal UI
- Purpose: list recent error events

### GET `/api/error-events/:id`
- File: `apps/ai-monitoring-api/src/modules/error-events/error-events.controller.ts`
- Access: internal UI
- Purpose: retrieve one error event

### PATCH `/api/error-events/:id/status`
- File: `apps/ai-monitoring-api/src/modules/error-events/error-events.controller.ts`
- Access: internal UI or automation
- Request: `UpdateErrorEventStatusDto`
- Purpose: update triage status

### POST `/api/bug-tasks`
- File: `apps/ai-monitoring-api/src/modules/bug-tasks/bug-tasks.controller.ts`
- Access: internal automation
- Request: `CreateBugTaskDto`
- Purpose: create a bug task

### GET `/api/bug-tasks`
- File: `apps/ai-monitoring-api/src/modules/bug-tasks/bug-tasks.controller.ts`
- Access: internal UI
- Purpose: list bug tasks

### GET `/api/bug-tasks/:id`
- File: `apps/ai-monitoring-api/src/modules/bug-tasks/bug-tasks.controller.ts`
- Access: internal UI
- Purpose: retrieve one bug task

### PATCH `/api/bug-tasks/:id/status`
- File: `apps/ai-monitoring-api/src/modules/bug-tasks/bug-tasks.controller.ts`
- Access: internal UI or automation
- Request: `UpdateBugTaskStatusDto`
- Purpose: update workflow status

### PATCH `/api/bug-tasks/:id/verify`
- File: `apps/ai-monitoring-api/src/modules/bug-tasks/bug-tasks.controller.ts`
- Access: internal UI or automation
- Request: `UpdateBugTaskStatusDto`
- Purpose: record verification status and note

### POST `/api/agent-runs`
### GET `/api/agent-runs`
### GET `/api/agent-runs/:id`
- File: `apps/ai-monitoring-api/src/modules/agent-runs/agent-runs.controller.ts`
- Access: internal UI or automation
- Request: `CreateAgentRunDto` on POST
- Purpose: record and inspect agent execution state

### POST `/api/notifications/test`
### GET `/api/notifications`
- File: `apps/ai-monitoring-api/src/modules/notifications/notifications.controller.ts`
- Access: internal UI or automation
- Request: `CreateNotificationDto` on POST
- Purpose: save notification intent and queue a placeholder test send

### GET `/api/server-metrics/current`
### GET `/api/server-metrics/history`
- File: `apps/ai-monitoring-api/src/modules/server-metrics/server-metrics.controller.ts`
- Access: internal UI
- Purpose: inspect current and recent infrastructure metrics

### POST `/api/ai-analyzer/analyze-error/:errorEventId`
- File: `apps/ai-monitoring-api/src/modules/ai-analyzer/ai-analyzer.controller.ts`
- Access: internal automation
- Purpose: placeholder severity analysis and bug task creation

## Book API

### GET `/health`
- File: `apps/book-api/src/modules/health/health.controller.ts`
- Access: public
- Purpose: liveness check

### POST `/api/auth/register`
### POST `/api/auth/login`
### GET `/api/auth/me`
- File: `apps/book-api/src/modules/auth/auth.controller.ts`
- Access: public for register/login, header-based for `me`
- Request: `RegisterDto`, `LoginDto`
- Purpose: auth foundation for account creation and session bootstrap

### GET `/api/books`
### GET `/api/books/:id`
### POST `/api/admin/books`
### PATCH `/api/admin/books/:id`
### DELETE `/api/admin/books/:id`
- File: `apps/book-api/src/modules/books/books.controller.ts`
- Access: public read, admin-intended write
- Request: `CreateBookDto`, `UpdateBookDto`
- Purpose: catalog browsing and admin catalog maintenance

### GET `/api/categories`
### POST `/api/admin/categories`
- File: `apps/book-api/src/modules/categories/categories.controller.ts`
- Access: public read, admin-intended write
- Request: `CreateCategoryDto`
- Purpose: category list and admin category creation

### GET `/api/cart`
### POST `/api/cart/items`
### PATCH `/api/cart/items/:id`
### DELETE `/api/cart/items/:id`
- File: `apps/book-api/src/modules/cart/cart.controller.ts`
- Access: header-based user context
- Request: `CreateCartItemDto`, `UpdateCartItemDto`
- Purpose: cart retrieval and item mutation

### POST `/api/orders`
### GET `/api/orders`
### GET `/api/orders/:id`
### PATCH `/api/admin/orders/:id/status`
- File: `apps/book-api/src/modules/orders/orders.controller.ts`
- Access: header-based user context for user routes, admin-intended status route
- Request: `CreateOrderDto`, `UpdateOrderStatusDto`
- Purpose: create and track orders

### POST `/api/payments/mock`
- File: `apps/book-api/src/modules/payments/payments.controller.ts`
- Access: internal or test clients
- Request: `CreatePaymentDto`
- Purpose: simulate a successful payment and mark the order as paid

## Error Behavior

- Both APIs return a unified JSON envelope with `success`, `data`, and optional message metadata
- `book-api` uses a global exception filter that also sends sanitized error context to `ai-monitoring-api`
- `ai-monitoring-api` uses a global exception filter for consistent failure payloads

## Non-HTTP Interfaces

- Redis queues declared in `apps/ai-monitoring-api/src/common/queues`
- Book API seed command: `apps/book-api/src/seed.ts`
