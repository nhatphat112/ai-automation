---
name: project-code-rules
description: Use this skill before and during any code implementation, bug fix, refactor, backend change, frontend change, API change, database change, or test update in the Book AI System repository. This skill enforces project coding rules and prevents unsafe or unrelated changes.
---

# Project Code Rules Skill

Use this skill whenever you are asked to write, modify, refactor, or debug code.

## Required Inputs

The user request may include:
- feature name
- bug description
- error event
- stack trace
- business flow
- target module
- files to modify

If some inputs are missing, inspect the relevant docs and source files. Do not scan unrelated files unless needed.

## Step 1: Read Required Context

Before changing code, read:

1. `AGENTS.md`
2. `docs/CODE_RULES.md`
3. `docs/RAG_INDEX.md`
4. Relevant section of `docs/FEATURE_MAP.md`
5. Relevant section of `docs/API_MAP.md`
6. Relevant section of `docs/DATABASE_SCHEMA.md` if DB behavior may change

## Step 2: Identify Scope

Before editing, identify:

- app affected: bookstore-web, bookstore-api, monitoring-web, monitoring-api
- module affected
- business flow affected
- API affected
- DB tables affected
- test files affected
- docs that may need update

Do not modify unrelated modules.

## Step 3: Apply Code Rules

Follow these rules:

- Make the smallest safe change.
- Keep existing architecture.
- Reuse existing services, helpers, DTOs, validators, and components.
- Do not bypass validation.
- Do not hide exceptions.
- Do not remove logs unless they leak sensitive data.
- Do not change public API response shape unless required.
- Do not add dependencies unless clearly justified.
- Do not edit `.env` files with real secrets.
- Do not add production credentials.

## Step 4: Error Handling Rules

If working on backend errors:

- Ensure errors include businessFlow, action, module, requestId, endpoint, and sanitized payload.
- Ensure sensitive fields are removed before saving logs.
- Ensure expected business errors and unexpected system errors are separated.
- Ensure critical business flows have useful error context.

## Step 5: Tests

When logic changes:

- Add or update tests.
- Include reproduction case if fixing a bug.
- Include success case after fix.
- Include error case if relevant.

Run relevant commands:

```bash
npm run lint
npm run test
npm run build