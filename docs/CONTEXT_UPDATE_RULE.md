
---

# 7. `docs/CONTEXT_UPDATE_RULE.md`

```md
# Context Update Rule

This project uses context docs to reduce repeated full-repo scanning by AI agents.

After code changes, update project memory when behavior changes.

## Must Update Context When Changing

- API endpoint behavior
- database schema
- business flow
- module responsibility
- error context format
- task status workflow
- notification behavior
- deployment command
- test command
- important file path
- security rule
- validation rule

## Usually No Need To Update Context For

- typo fixes
- pure CSS color changes
- small UI spacing changes
- internal variable rename
- test-only refactor
- comments that do not affect behavior

## Required Context Docs

- SYSTEM_OVERVIEW.md
- FEATURE_MAP.md
- API_MAP.md
- DATABASE_SCHEMA.md
- CODE_RULES.md
- BUG_FIX_PLAYBOOK.md
- RAG_INDEX.md

## Rule

If future agents would misunderstand the system without this information, update context.