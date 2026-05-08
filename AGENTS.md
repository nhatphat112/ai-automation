# AGENTS.md

## Project Name

Book AI System

This repository contains:
- Book Store Web
- Book Store API
- AI Monitoring Web
- AI Monitoring API
- Project memory / context docs
- Agent skills for code rules and context synchronization

## Main Goal

Build a Book Store system with an AI Monitoring system that can:
- collect runtime errors
- save error context
- create bug tasks
- analyze bug severity
- help the developer fix bugs with Codex
- keep project context updated after code changes

## Required Docs

Before making code changes, read these files when relevant:

- docs/CODE_RULES.md
- docs/BUG_FIX_PLAYBOOK.md
- docs/FEATURE_MAP.md
- docs/API_MAP.md
- docs/DATABASE_SCHEMA.md
- docs/RAG_INDEX.md

## Required Skills

Use these skills when relevant:

- project-code-rules: before and during any code implementation or bug fix
- sync-context-after-code: after modifying code, API behavior, DB schema, feature logic, error handling, or folder structure

## General Rules

- Do not change unrelated features.
- Do not rewrite large parts of the system unless necessary.
- Prefer small, safe, focused changes.
- Always explain the root cause when fixing bugs.
- Always update or add tests when fixing business logic.
- Always update context docs after code behavior changes.
- Do not edit production secrets or real `.env` values.
- Do not delete database data.
- Do not auto-deploy production.

## Verification

Before marking work as complete, run the relevant commands:

```bash
npm run lint
npm run test
npm run build