$project-code-rules

Review the current monorepo base project after the stack change.

Required stack:
- ai-monitoring-web: Next.js
- ai-monitoring-api: NestJS + MongoDB + Redis
- book-web: Next.js
- book-api: NestJS + MongoDB
- shared package
- config package
- docker-compose with mongodb and redis

Check:
1. No Express usage
2. No Prisma usage
3. No PostgreSQL usage
4. Root npm workspaces are correct
5. Each app has correct scripts
6. Each app has .env.example
7. NestJS apps compile
8. Next.js apps compile
9. MongoDB schemas exist
10. Redis provider exists in ai-monitoring-api
11. Book API can send structured errors to AI Monitoring API
12. Context docs match the current stack

Do not add new features.
Only fix setup mistakes, broken imports, TypeScript errors, missing scripts, wrong docs, or incorrect stack usage.

After fixes, use $sync-context-after-code if structure or behavior changed.

Final output:
- Issues found
- Issues fixed
- Remaining TODOs
- Commands run