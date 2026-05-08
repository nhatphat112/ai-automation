==================================================
12. Migration And Test Data Requirement
==================================================

Add migration and seed data support for local development and automated testing.

Important:
This project uses MongoDB + Mongoose, not Prisma.
Do not use Prisma migrations.
Do not use PostgreSQL migrations.

Use simple TypeScript-based migration and seed scripts for MVP.

Required goals:
- create development seed data
- create test seed data
- reset test database before automated tests
- make test data predictable
- support local migration/seed commands from root package.json

==================================================
1. Migration Strategy
==================================================

Create a simple migration system for MongoDB.

For each API app:

apps/ai-monitoring-api
apps/book-api

Create folder:

src/database/
├── migrations/
├── seeds/
├── scripts/
└── database.module.ts

Migration script requirements:
- connect to MongoDB using env MONGODB_URI
- create required indexes where useful
- create default collections if needed
- be idempotent
- safe to run multiple times
- never delete production data
- check NODE_ENV before destructive operations

For MVP, migrations can focus on:
- creating indexes
- ensuring default admin/test data if needed
- ensuring required baseline settings

Do not create real production credentials.

==================================================
2. Book API Seed Data
==================================================

Create seed data for apps/book-api.

Seed file:

apps/book-api/src/database/seeds/seed-dev.ts

Seed dev data:
- admin user
- normal user
- categories
- books
- sample cart
- sample order
- sample payment

Use safe dummy credentials:

Admin:
- email: admin@example.com
- password: Admin123456

User:
- email: user@example.com
- password: User123456

Categories:
- Programming
- Business
- Japanese Learning
- Fiction

Books:
- at least 8 sample books
- different categories
- different stock values
- active/inactive status
- realistic prices

Important:
- password must be hashed
- seed must be idempotent
- running seed multiple times must not duplicate data
- use upsert where possible

==================================================
3. AI Monitoring API Seed Data
==================================================

Create seed data for apps/ai-monitoring-api.

Seed file:

apps/ai-monitoring-api/src/database/seeds/seed-dev.ts

Seed dev data:
- sample error events
- sample bug tasks
- sample bug task logs
- sample agent runs
- sample notifications
- sample server metrics

Sample error events should include:
- checkout critical error
- login high error
- book management medium error
- UI low error

Sample bug tasks should include statuses:
- new
- analyzing
- ready_to_fix
- fixing
- ready_to_test
- verified
- done

Important:
- seed must be idempotent
- use stable IDs or unique keys where useful
- do not duplicate records on repeated seed runs

==================================================
4. Test Database Reset
==================================================

Create test database utilities for both API apps.

Required files:

apps/book-api/src/database/scripts/reset-test-db.ts
apps/book-api/src/database/seeds/seed-test.ts

apps/ai-monitoring-api/src/database/scripts/reset-test-db.ts
apps/ai-monitoring-api/src/database/seeds/seed-test.ts

Test reset requirements:
- only run when NODE_ENV=test
- only run when MONGODB_URI contains "test" or database name ends with "_test"
- delete test collections
- recreate required seed data
- never run against development or production DB
- fail fast if safety check fails

Test seed data should be small and predictable.

Book API test seed:
- test admin
- test user
- one category
- several books:
  - book with enough stock
  - book with low stock
  - inactive book

AI Monitoring API test seed:
- one error event
- one critical error event
- one bug task
- one server metric

==================================================
5. Root Scripts
==================================================

Add root package.json scripts:

- migrate
- migrate:book-api
- migrate:monitoring-api

- seed
- seed:book-api
- seed:monitoring-api

- seed:test
- seed:test:book-api
- seed:test:monitoring-api

- db:reset:test
- db:reset:test:book-api
- db:reset:test:monitoring-api

Expected root scripts:

"migrate": "npm run migrate:book-api && npm run migrate:monitoring-api"
"seed": "npm run seed:book-api && npm run seed:monitoring-api"
"seed:test": "npm run seed:test:book-api && npm run seed:test:monitoring-api"
"db:reset:test": "npm run db:reset:test:book-api && npm run db:reset:test:monitoring-api"

Each workspace should expose its own scripts.

Book API scripts:
- db:migrate
- db:seed
- db:seed:test
- db:reset:test

AI Monitoring API scripts:
- db:migrate
- db:seed
- db:seed:test
- db:reset:test

==================================================
6. Test Integration
==================================================

Update automated tests so API tests can use seeded data.

Before API tests:
- reset test database
- seed test database

Tests should not depend on development seed data.
Tests must use test seed only.

Update test setup files if needed:
- jest setup
- e2e setup
- test database helpers

==================================================
7. Docker Compose
==================================================

Ensure docker-compose.yml supports local MongoDB and Redis.

Add clear local database names in README:

Development:
- book_ai_system_dev

Testing:
- book_ai_system_test

Do not use production database names.

==================================================
8. Documentation Update
==================================================

After implementation, use $sync-context-after-code.

Update:
- README.md
- docs/DATABASE_SCHEMA.md
- docs/BUG_FIX_PLAYBOOK.md
- docs/RAG_INDEX.md
- docs/SYSTEM_OVERVIEW.md if needed

README must explain:

- how to start MongoDB and Redis
- how to run migrations
- how to seed dev data
- how to reset test DB
- how to run tests with test data

Example commands:

npm run docker:up
npm run migrate
npm run seed
npm run db:reset:test
npm run test

==================================================
9. Safety Rules
==================================================

Do not:
- run destructive reset unless NODE_ENV=test
- delete development data unless explicitly requested
- create real credentials
- connect to production DB
- use production database name
- seed secrets or API keys
- skip safety checks

==================================================
10. Definition of Done
==================================================

Migration and seed setup is complete only when:

- dev seed exists for book-api
- dev seed exists for ai-monitoring-api
- test seed exists for book-api
- test seed exists for ai-monitoring-api
- test DB reset exists and has safety checks
- root scripts are added
- API tests can use test seed data
- README documents all commands
- docs/RAG_INDEX.md includes migration/seed file locations
==================================================
13. Automated Testing Requirement
==================================================

Add automated testing foundation for the monorepo.

The project must support automated tests for:
- ai-monitoring-api
- book-api
- ai-monitoring-web
- book-web

Do not skip testing setup.

Use these testing tools:

For NestJS APIs:
- Jest
- Supertest
- testing module from @nestjs/testing
- MongoDB test database or isolated test setup
- mock Redis where possible, or use local Redis only for integration tests

For Next.js Web apps:
- Playwright for E2E tests
- Keep component testing optional for now
- Do not overcomplicate frontend unit tests in this phase

Required root scripts:

- test
- test:api
- test:web
- test:e2e
- test:monitoring-api
- test:book-api
- test:monitoring-web
- test:book-web

Required app scripts:

For apps/ai-monitoring-api:
- test
- test:watch
- test:e2e

For apps/book-api:
- test
- test:watch
- test:e2e

For apps/ai-monitoring-web:
- test:e2e

For apps/book-web:
- test:e2e

==================================================
API Test Requirements
==================================================

Create basic automated tests for ai-monitoring-api:

1. Health
- GET /health should return ok status

2. Error Events
- POST /api/error-events should create an error event
- GET /api/error-events should return error event list
- GET /api/error-events/:id should return one error event
- PATCH /api/error-events/:id/status should update status

3. Bug Tasks
- POST /api/bug-tasks should create a bug task
- GET /api/bug-tasks should return task list
- PATCH /api/bug-tasks/:id/status should update task status
- PATCH /api/bug-tasks/:id/verify should save verify note and status

4. AI Analyzer Placeholder
- POST /api/ai-analyzer/analyze-error/:errorEventId should:
  - read error event
  - assign severity
  - create or update bug task
  - not call external AI yet

Create basic automated tests for book-api:

1. Health
- GET /health should return ok status

2. Auth
- POST /api/auth/register should create user
- POST /api/auth/login should return token or basic auth response
- GET /api/auth/me should return current user when authenticated

3. Books
- GET /api/books should return book list
- POST /api/admin/books should create a book
- PATCH /api/admin/books/:id should update a book

4. Cart
- POST /api/cart/items should add book to cart
- PATCH /api/cart/items/:id should update quantity
- DELETE /api/cart/items/:id should remove item

5. Orders / Checkout
- POST /api/orders should create order successfully
- stock should decrease after successful checkout
- checkout should fail when stock is not enough
- checkout error should include businessFlow = checkout

6. Error Tracking
- global exception filter should create structured error context
- sanitizePayload should remove sensitive fields:
  - password
  - token
  - authorization
  - refreshToken
  - apiKey
  - secret
- error client should not crash book-api if ai-monitoring-api is unavailable

==================================================
Web E2E Test Requirements
==================================================

Create Playwright setup for ai-monitoring-web.

Basic tests:
- /dashboard loads
- /errors loads
- /bug-tasks loads
- /server-metrics loads
- empty/loading/error states are displayed safely if API is unavailable

Create Playwright setup for book-web.

Basic tests:
- / loads
- /books loads
- /cart loads
- /checkout loads
- /admin/books loads
- page should not crash if API is unavailable

==================================================
Test Data
==================================================

Create test data helpers where needed.

For APIs:
- create test users
- create test admin
- create test categories
- create test books
- create test cart
- create test order

Do not use real secrets.

Use safe dummy data only.

==================================================
Testing Rules
==================================================

When implementing tests:

- Keep tests small and maintainable.
- Do not require production services.
- Do not depend on real external APIs.
- Do not call real AI APIs.
- Do not send real email or Discord messages.
- Mock notification sending.
- Mock external error reporting when needed.
- Use isolated test database or test collections.
- Clean test data before/after tests.

==================================================
Definition of Done For Base Project
==================================================

The base project is complete only when:

- npm run build works or known setup issue is documented
- npm run test works or known setup issue is documented
- API health tests exist
- ErrorEvent tests exist
- BugTask tests exist
- Book checkout tests exist
- sanitizePayload tests exist
- Playwright E2E foundation exists for both web apps
- README explains how to run tests
- docs/BUG_FIX_PLAYBOOK.md includes test commands
- docs/RAG_INDEX.md includes test file locations