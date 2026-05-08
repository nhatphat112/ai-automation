# System Overview

## Purpose
This file captures the actual architecture implemented in the repository.

## Current State
- Repository maturity: initial monorepo scaffold
- Source code present: yes
- Frontend present: yes
- Backend present: yes
- Shared packages present: yes
- Infrastructure-as-code present: yes, local Docker Compose only
- CI/CD configuration present: no

## Confirmed Repository Structure

```text
/
├── apps/
│   ├── ai-monitoring-api/
│   ├── ai-monitoring-web/
│   ├── book-api/
│   └── book-web/
├── packages/
│   ├── config/
│   └── shared/
├── docs/
├── .agents/
├── docker-compose.yml
├── AGENTS.md
└── package.json
```

## Architecture Summary

The repository now uses an npm workspace monorepo with four applications and two shared packages.

- `ai-monitoring-api`: NestJS + MongoDB + Redis foundation for error collection, bug task tracking, notifications, agent runs, server metrics, and a placeholder AI analyzer
- `ai-monitoring-web`: Next.js App Router dashboard for error review, bug task review, notifications, server metrics, and agent run visibility
- `book-api`: NestJS + MongoDB bookstore backend with auth, books, categories, cart, orders, payments, and structured error forwarding to the monitoring API
- `book-web`: Next.js App Router bookstore frontend with catalog, auth, cart, checkout, orders, and admin route foundations
- `packages/shared`: shared enums and response/domain types
- `packages/config`: shared app names, local URLs, and default ports

## Runtime Communication

- `book-web` calls `book-api`
- `ai-monitoring-web` calls `ai-monitoring-api`
- `book-api` forwards sanitized backend errors to `ai-monitoring-api /api/error-events`
- `ai-monitoring-api` includes Redis queue foundation for analyzer and notification workflows

## Data Layer

- Primary database for both APIs: MongoDB via Mongoose
- Queue and cache foundation for monitoring workflows: Redis via BullMQ/ioredis
- Local infrastructure bootstrap: `docker-compose.yml`

## Known Limits In This Phase

- No production auth strategy yet
- No external AI integration yet
- No deployment pipeline yet
- Several web pages still fall back to mock UI data if the paired API is unavailable

## Open Questions

- Whether future monitoring automation will execute queue processors inside `ai-monitoring-api` or a separate worker app
- When bookstore business flows should move from controller/service foundations into deeper repository and policy layers
