```md
# Code Rules

## 1. General Coding Rules

- Keep changes small and focused.
- Do not modify unrelated modules.
- Do not introduce unnecessary dependencies.
- Do not silence errors without fixing the root cause.
- Do not hardcode secrets, tokens, passwords, or production URLs.
- Prefer clear names over short unclear names.
- Prefer readable code over clever code.

## 2. Backend Rules

- All API errors must pass through the global exception/error handler.
- Every important business API must include business context when throwing or logging errors.
- Do not leak sensitive data in logs.
- Do not save passwords, tokens, refresh tokens, or private payment information in error logs.
- Validate input before business processing.
- Use database transactions for multi-step business flows such as checkout, payment, order creation, and stock update.
- Avoid changing API response format unless the task explicitly requires it.

## 3. Frontend Rules

- Keep UI state predictable.
- Handle loading, empty, error, and success states.
- Do not call API directly from deeply nested components if a service layer exists.
- Reuse existing components before creating new ones.
- Do not duplicate business logic in UI if backend already owns it.

## 4. Error Context Rules

Every saved error event should include:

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
- userId if available
- payloadSnapshot after sanitization
- branch if available
- commitHash if available
- occurredAt

Never save:

- password
- access token
- refresh token
- API key
- private `.env` value
- full credit card information

## 5. Testing Rules

When changing business logic:

- Add or update unit tests.
- Add integration tests for critical flows when possible.
- At minimum, test the bug reproduction case and the fixed case.

Critical flows:

- login/register
- checkout
- create order
- payment mock
- stock update
- error tracking
- bug task creation
- notification sending

## 6. Git Rules

- Work on a feature or fix branch.
- Do not commit directly to production branch.
- Do not mix refactor and bug fix unless necessary.
- Write a short summary of changed files.