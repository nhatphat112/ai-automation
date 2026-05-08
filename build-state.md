$project-code-rules

Task:
Revise the base project plan and build the initial monorepo structure using the new required stack.

Important change:
The project must use apps structure with:
- AI Monitoring Web: Next.js
- AI Monitoring API: NestJS + MongoDB + Redis
- Book Web: Next.js, temporarily using the same stack style to speed up development
- Book API: NestJS + MongoDB, temporarily sharing the same DB/server setup pattern as AI Monitoring

Do not use Express.
Do not use PostgreSQL.
Do not use Prisma.
Use MongoDB with Mongoose.
Use Redis for AI Monitoring queue/cache foundation.

Project Goal:
Create the base monorepo for a Book Store + AI Monitoring system.

The Book Store app will be used to generate real business errors.
The AI Monitoring app will collect error events, display bug tasks, track server/app status, and prepare future AI bug fixing workflows.

Expected root structure:

book-ai-system/
├── apps/
│   ├── ai-monitoring-web/
│   ├── ai-monitoring-api/
│   ├── book-web/
│   └── book-api/
├── packages/
│   ├── shared/
│   └── config/
├── docs/
├── .agents/
├── docker-compose.yml
├── AGENTS.md
├── package.json
├── README.md
└── .gitignore

Use npm workspaces unless this repo already has another package manager configured.

==================================================
1. AI Monitoring API
==================================================

Create app:

apps/ai-monitoring-api

Stack:
- NestJS
- TypeScript
- MongoDB
- Mongoose
- Redis
- ConfigModule
- ValidationPipe
- class-validator / class-transformer
- BullMQ or Redis queue foundation if reasonable

Required modules:

- health
- error-events
- bug-tasks
- agent-runs
- notifications
- server-metrics
- ai-analyzer placeholder

Required endpoints:

Health:
- GET /health

Error Events:
- POST /api/error-events
- GET /api/error-events
- GET /api/error-events/:id
- PATCH /api/error-events/:id/status

Bug Tasks:
- POST /api/bug-tasks
- GET /api/bug-tasks
- GET /api/bug-tasks/:id
- PATCH /api/bug-tasks/:id/status
- PATCH /api/bug-tasks/:id/verify

Agent Runs:
- POST /api/agent-runs
- GET /api/agent-runs
- GET /api/agent-runs/:id

Notifications:
- POST /api/notifications/test
- GET /api/notifications

Server Metrics:
- GET /api/server-metrics/current
- GET /api/server-metrics/history

AI Analyzer placeholder:
- POST /api/ai-analyzer/analyze-error/:errorEventId

For now, AI Analyzer can be a placeholder service that:
- reads an error event
- assigns severity by simple rule
- creates or updates a bug task
- does not call external AI yet

Mongo schemas:

ErrorEvent:
- appName
- environment
- businessFlow
- action
- module
- endpoint
- method
- statusCode
- errorName
- errorMessage
- stackTrace
- requestId
- userId optional
- payloadSnapshot object optional
- branch optional
- commitHash optional
- severity: low | medium | high | critical
- status: new | analyzing | ignored | linked_to_task | resolved
- occurredAt
- createdAt
- updatedAt

BugTask:
- errorEventId
- title
- description
- severity
- status: new | analyzing | ready_to_fix | fixing | fixed | ready_to_test | test_failed | verified | ready_to_production | deployed | done
- aiSummary optional
- suspectedCause optional
- suggestedFix optional
- assignedAgent optional
- branchName optional
- testStatus optional
- buildStatus optional
- verifyNote optional
- createdAt
- updatedAt

BugTaskLog:
- bugTaskId
- action
- message
- metadata
- createdAt

AgentRun:
- bugTaskId optional
- agentName
- status: pending | running | success | failed
- command optional
- outputSummary optional
- startedAt optional
- finishedAt optional
- createdAt
- updatedAt

Notification:
- type: email | discord
- target
- title
- message
- status: pending | sent | failed
- metadata
- createdAt
- updatedAt

ServerMetric:
- cpuUsage
- memoryUsage
- diskUsage optional
- uptime
- appName
- environment
- createdAt

Redis:
- create Redis connection provider
- create queue foundation for:
  - error-analyzer-queue
  - notification-queue
- It is okay to keep queue processors simple or placeholder for now.

==================================================
2. AI Monitoring Web
==================================================

Create app:

apps/ai-monitoring-web

Stack:
- Next.js
- TypeScript
- Tailwind CSS
- App Router preferred
- API service layer

Pages:

- /dashboard
- /errors
- /errors/[id]
- /bug-tasks
- /bug-tasks/[id]
- /agent-runs
- /server-metrics
- /settings/notifications

Required UI components:
- AppLayout
- Sidebar
- Topbar
- Card
- Button
- Input
- Badge
- StatusBadge
- SeverityBadge
- DataTable
- EmptyState
- LoadingState
- ErrorState

Dashboard should show:
- total errors
- critical/high errors
- open bug tasks
- ready to test tasks
- server health card
- recent errors
- recent bug tasks

Use mock data only if backend integration cannot be completed immediately.
Prefer creating API client functions that call ai-monitoring-api.

==================================================
3. Book API
==================================================

Create app:

apps/book-api

Stack:
- NestJS
- TypeScript
- MongoDB
- Mongoose
- ConfigModule
- ValidationPipe

This app is temporary and should be built quickly using the same backend style as ai-monitoring-api.

Required modules:

- health
- auth
- users
- books
- categories
- cart
- orders
- payments
- error-client

Required endpoints:

Health:
- GET /health

Auth:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

Books:
- GET /api/books
- GET /api/books/:id
- POST /api/admin/books
- PATCH /api/admin/books/:id
- DELETE /api/admin/books/:id

Categories:
- GET /api/categories
- POST /api/admin/categories

Cart:
- GET /api/cart
- POST /api/cart/items
- PATCH /api/cart/items/:id
- DELETE /api/cart/items/:id

Orders:
- POST /api/orders
- GET /api/orders
- GET /api/orders/:id
- PATCH /api/admin/orders/:id/status

Payments:
- POST /api/payments/mock

Book API Mongo schemas:

User:
- email
- passwordHash
- name
- role: user | admin
- createdAt
- updatedAt

Category:
- name
- slug
- createdAt
- updatedAt

Book:
- title
- slug
- description
- author
- price
- stock
- coverImageUrl optional
- status: active | inactive
- categoryId
- createdAt
- updatedAt

Cart:
- userId
- items: bookId, quantity
- createdAt
- updatedAt

Order:
- userId
- items: bookId, quantity, price
- totalAmount
- status: pending | paid | processing | completed | cancelled
- paymentStatus: unpaid | paid | failed
- createdAt
- updatedAt

Payment:
- orderId
- amount
- method
- status: pending | success | failed
- createdAt
- updatedAt

Error tracking requirement:
Book API must include:
- requestId middleware
- global exception filter
- AppError or BusinessError equivalent
- sanitizePayload utility
- error client service that can send structured errors to AI Monitoring API

When a backend error occurs, the error context should include:
- appName: book-api
- environment
- businessFlow
- action
- module
- endpoint
- method
- statusCode
- errorName
- errorMessage
- stackTrace
- requestId
- userId if available
- sanitized payloadSnapshot
- branch if available
- commitHash if available
- occurredAt

Do not save or send:
- password
- token
- authorization header
- refresh token
- API key
- secret
- real payment info

For MVP:
- error client can send HTTP POST to ai-monitoring-api /api/error-events
- if AI Monitoring API is unavailable, it should not crash the Book API
- log a safe warning instead

==================================================
4. Book Web
==================================================

Create app:

apps/book-web

Stack:
- Next.js
- TypeScript
- Tailwind CSS
- App Router preferred

Pages:
- /
- /login
- /register
- /books
- /books/[id]
- /cart
- /checkout
- /orders
- /admin
- /admin/books
- /admin/orders

Required UI components:
- AppLayout
- Navbar
- Card
- Button
- Input
- BookCard
- CartItem
- EmptyState
- LoadingState
- ErrorState

For now:
- build simple UI quickly
- use API service layer to call book-api
- mock data is acceptable only where backend integration is not ready
- do not over-design

==================================================
5. Shared Package
==================================================

Create:

packages/shared

Include shared TypeScript enums and types:

Enums:
- UserRole
- BookStatus
- OrderStatus
- PaymentStatus
- ErrorSeverity
- ErrorEventStatus
- BugTaskStatus
- AgentRunStatus
- NotificationStatus

Types:
- ApiResponse
- PaginatedResponse
- ErrorContext
- ErrorEvent
- BugTask
- ServerMetric

==================================================
6. Config Package
==================================================

Create:

packages/config

Include shared constants for:
- app names
- environment names
- default ports
- local service URLs

Do not store secrets here.

==================================================
7. Docker Compose
==================================================

Create or update docker-compose.yml for local development:

Services:
- mongodb
- redis

Optional services:
- mongo-express if simple and safe

Do not include production credentials.

Use safe local defaults only.

==================================================
8. Environment Examples
==================================================

Create:

apps/ai-monitoring-api/.env.example
apps/ai-monitoring-web/.env.example
apps/book-api/.env.example
apps/book-web/.env.example

Required variables:

ai-monitoring-api:
- PORT
- MONGODB_URI
- REDIS_HOST
- REDIS_PORT
- NODE_ENV
- CORS_ORIGIN

ai-monitoring-web:
- NEXT_PUBLIC_API_URL

book-api:
- PORT
- MONGODB_URI
- AI_MONITORING_API_URL
- NODE_ENV
- CORS_ORIGIN

book-web:
- NEXT_PUBLIC_API_URL

Do not create real .env files.

==================================================
9. Root Scripts
==================================================

Add root scripts:

- dev
- dev:monitoring-web
- dev:monitoring-api
- dev:book-web
- dev:book-api
- build
- build:monitoring-web
- build:monitoring-api
- build:book-web
- build:book-api
- lint
- test
- docker:up
- docker:down

If full implementation is not possible yet, add TODO and explain.

==================================================
10. README
==================================================

Update README.md with:

- project overview
- architecture
- apps explanation
- stack
- folder structure
- local setup
- docker compose setup
- environment setup
- run commands
- build commands
- current MVP scope
- what is not implemented yet
- next phase

==================================================
11. Documentation Sync
==================================================

After implementation, use $sync-context-after-code.

Update:
- docs/SYSTEM_OVERVIEW.md
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md
- docs/RAG_INDEX.md
- docs/BUG_FIX_PLAYBOOK.md
- docs/CODE_RULES.md only if needed

Make sure docs reflect the new stack:
- Next.js
- NestJS
- MongoDB
- Redis
- no Express
- no PostgreSQL
- no Prisma

==================================================
12. Safety Rules
==================================================

Do not:
- deploy anything
- connect to production
- create real secrets
- delete existing docs or skills
- remove AGENTS.md
- implement GitLab CI/CD
- implement auto production deploy
- implement real AI API calls yet
- use PostgreSQL
- use Prisma
- use Express

==================================================
13. Verification
==================================================

After creating the base project:

Run or prepare:

- npm install
- npm run build
- npm run lint
- npm run test if tests exist
- docker compose config

If a command fails:
- fix it if reasonable
- otherwise explain clearly why it failed

Final Output:
Return:

1. What was created
2. Final folder structure
3. Apps and ports
4. MongoDB/Redis setup
5. Important files
6. Commands run
7. Commands failed or skipped
8. How to run AI Monitoring Web/API
9. How to run Book Web/API
10. Next recommended task
