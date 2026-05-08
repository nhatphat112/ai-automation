# Bug Fix Playbook

## Purpose
This file defines a safe debugging and repair workflow for the repository as it grows.

## Current State
There is no application logic yet, so bug fixing is currently limited to repository structure and documentation issues.

## Default Debugging Workflow
1. Reproduce the issue from source code, tests, logs, or a reliable report.
2. Identify the owning module and confirm the intended business behavior.
3. Trace the failure from entry point to side effects before editing code.
4. Prefer the smallest maintainable fix that preserves readability and consistency.
5. Add or update tests when executable code exists.
6. Update project memory files if the fix changes architecture, APIs, schema, or feature ownership.

## Safe Change Rules
- Do not mix bug fixes with unrelated refactors.
- Do not change behavior without documenting the reason.
- Preserve existing user changes that are unrelated to the task.
- Prefer explicit exceptions, validation, and early returns.
- Keep permission and ownership logic centralized and easy to trace.

## Investigation Checklist
- What is the expected business behavior?
- What is the actual behavior?
- Where is the first incorrect state introduced?
- Is the issue caused by validation, mapping, permissions, persistence, or UI state?
- Could the fix introduce regressions in adjacent flows?

## Repository-Specific Notes
- Because the repository is currently empty, future contributors should update this playbook once real runtimes, tests, and operational tooling are added.
- Add concrete debugging commands and environment notes after package scripts and framework tooling exist.
