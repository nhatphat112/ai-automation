import test from "node:test";
import assert from "node:assert/strict";
import { ErrorSeverity } from "@book-ai/shared";
import { inferSeverity } from "./severity.helper.js";

test("inferSeverity marks 500-level errors as critical", () => {
  assert.equal(
    inferSeverity(500, "Unhandled checkout failure"),
    ErrorSeverity.CRITICAL
  );
});

test("inferSeverity marks auth-related 400 errors as high", () => {
  assert.equal(
    inferSeverity(401, "Auth token missing"),
    ErrorSeverity.HIGH
  );
});
