# Database Schema

## Purpose
This file documents the persistence model used by the repository.

## Current State
- Database engine: MongoDB
- ORM or query layer: Mongoose
- Queue/cache layer: Redis with BullMQ foundation
- Seed support: yes, for `book-api`

## AI Monitoring Collections

### `errorevents`
- Purpose: stores structured runtime errors received from monitored apps
- Source: `apps/ai-monitoring-api/src/modules/error-events/schemas/error-event.schema.ts`
- Important fields:
  - `appName`
  - `environment`
  - `businessFlow`
  - `action`
  - `module`
  - `endpoint`
  - `method`
  - `statusCode`
  - `errorName`
  - `errorMessage`
  - `stackTrace`
  - `requestId`
  - `userId`
  - `payloadSnapshot`
  - `branch`
  - `commitHash`
  - `severity`
  - `status`
  - `occurredAt`

### `bugtasks`
- Purpose: tracks engineering repair work linked to error events
- Source: `apps/ai-monitoring-api/src/modules/bug-tasks/schemas/bug-task.schema.ts`
- Important fields:
  - `errorEventId`
  - `title`
  - `description`
  - `severity`
  - `status`
  - `aiSummary`
  - `suspectedCause`
  - `suggestedFix`
  - `assignedAgent`
  - `branchName`
  - `testStatus`
  - `buildStatus`
  - `verifyNote`

### `bugtasklogs`
- Purpose: records bug task workflow history
- Source: `apps/ai-monitoring-api/src/modules/bug-tasks/schemas/bug-task-log.schema.ts`

### `agentruns`
- Purpose: stores agent execution records
- Source: `apps/ai-monitoring-api/src/modules/agent-runs/schemas/agent-run.schema.ts`

### `notifications`
- Purpose: stores notification delivery attempts and metadata
- Source: `apps/ai-monitoring-api/src/modules/notifications/schemas/notification.schema.ts`

### `servermetrics`
- Purpose: stores current and historical infrastructure measurements
- Source: `apps/ai-monitoring-api/src/modules/server-metrics/schemas/server-metric.schema.ts`

## Book Store Collections

### `users`
- Purpose: stores bookstore user identities
- Source: `apps/book-api/src/modules/users/schemas/user.schema.ts`
- Important fields:
  - `email`
  - `passwordHash`
  - `name`
  - `role`

### `categories`
- Purpose: stores catalog groupings
- Source: `apps/book-api/src/modules/categories/schemas/category.schema.ts`
- Important fields:
  - `name`
  - `slug`

### `books`
- Purpose: stores catalog entries
- Source: `apps/book-api/src/modules/books/schemas/book.schema.ts`
- Important fields:
  - `title`
  - `slug`
  - `description`
  - `author`
  - `price`
  - `stock`
  - `coverImageUrl`
  - `status`
  - `categoryId`

### `carts`
- Purpose: stores the current in-progress cart for one user
- Source: `apps/book-api/src/modules/cart/schemas/cart.schema.ts`
- Important fields:
  - `userId`
  - `items[]`
    - `bookId`
    - `quantity`

### `orders`
- Purpose: stores order snapshots created from cart state
- Source: `apps/book-api/src/modules/orders/schemas/order.schema.ts`
- Important fields:
  - `userId`
  - `items[]`
    - `bookId`
    - `quantity`
    - `price`
  - `totalAmount`
  - `status`
  - `paymentStatus`

### `payments`
- Purpose: stores mock payment results
- Source: `apps/book-api/src/modules/payments/schemas/payment.schema.ts`
- Important fields:
  - `orderId`
  - `amount`
  - `method`
  - `status`

## Relationships

- `books.categoryId` references a category document by ID value
- `carts.userId` references a user document by ID value
- `orders.userId` references a user document by ID value
- `orders.items[].bookId` references a book document by ID value
- `payments.orderId` references an order document by ID value
- `bugtasks.errorEventId` references an error event document by ID value
- `bugtasklogs.bugTaskId` references a bug task document by ID value
- `agentruns.bugTaskId` optionally references a bug task document by ID value

## Seed Data

`apps/book-api/src/seed.ts` creates:
- admin user
- normal user
- engineering category
- product category
- two sample books
