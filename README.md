# Book AI System

Book AI System is a monorepo foundation for two related products:

- `book-web` + `book-api`: a bookstore application used to generate realistic business activity and error conditions
- `ai-monitoring-web` + `ai-monitoring-api`: an internal monitoring system that collects error events, tracks bug tasks, and prepares future AI-assisted repair workflows

This implementation phase sets up the shared monorepo structure, NestJS APIs, Next.js web apps, MongoDB/Redis local infrastructure, and project memory updates. It does not yet implement external AI calls or production-grade deployment flows.

## Workspace Layout

```text
.
├── apps
│   ├── ai-monitoring-api
│   ├── ai-monitoring-web
│   ├── book-api
│   └── book-web
├── packages
│   ├── config
│   └── shared
├── docs
├── .agents
├── docker-compose.yml
├── AGENTS.md
└── package.json
```

## Local Services

Start MongoDB and Redis:

```bash
npm run docker:up
```

Stop local services:

```bash
npm run docker:down
```

## Install

```bash
npm install
```

## Environment Setup

Create local environment files from the examples in each app:

```bash
cp apps/ai-monitoring-api/.env.example apps/ai-monitoring-api/.env
cp apps/book-api/.env.example apps/book-api/.env
cp apps/ai-monitoring-web/.env.example apps/ai-monitoring-web/.env.local
cp apps/book-web/.env.example apps/book-web/.env.local
```

## Development Commands

Run all apps:

```bash
npm run dev
```

Run a single app:

```bash
npm run dev:monitoring:web
npm run dev:monitoring:api
npm run dev:book:web
npm run dev:book:api
```

## Verification

```bash
npm run build
npm run lint
npm run test
```

## Seed Data

Book API includes a seed script with safe dummy data:

```bash
npm run db:seed
```

Dummy accounts:

- Admin: `admin@book-ai.local` / `Admin123!`
- User: `reader@book-ai.local` / `Reader123!`

## MVP Notes

- Both APIs use NestJS and MongoDB to keep backend structure consistent during the first phase.
- AI Monitoring API includes Redis connection and queue foundation, but queue processors remain placeholders.
- Both Next.js apps use App Router and a small API service layer.
- Book API error handling is structured to forward safe error context to AI Monitoring API without crashing if the monitoring service is unavailable.

## Next Recommended Task

Replace the remaining placeholder service logic with persistent Mongo-backed repository flows for auth, cart, orders, and bug-task lifecycle automation.
