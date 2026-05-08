# Bug Fix Playbook

## Purpose
This file defines a safe debugging and repair workflow for the repository.

## Default Debugging Workflow
1. Reproduce the issue from code, logs, or a reliable report.
2. Confirm which app owns the behavior: `book-web`, `book-api`, `ai-monitoring-web`, or `ai-monitoring-api`.
3. Trace the flow through shared packages when enums, URLs, or response shapes are involved.
4. For backend issues, inspect whether the failure should create or update structured error context.
5. Make the smallest maintainable fix and add or update tests when executable logic changes.
6. Update project memory docs if the change affects architecture, APIs, schema, commands, or business flow ownership.

## Verification Commands

```bash
npm install
npm run build
npm run lint
npm run test
npm run db:seed
```

## Repository-Specific Notes

- `docker compose up -d` starts local MongoDB and Redis
- `book-api` should never crash if `ai-monitoring-api` is unavailable
- When fixing bookstore backend issues, verify payload sanitization still removes secrets before forwarding error events
- When fixing monitoring issues, verify queue foundation changes do not silently break notification or analyzer job registration
