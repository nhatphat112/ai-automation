import test from "node:test";
import assert from "node:assert/strict";
import { sanitizePayload } from "./sanitize-payload.js";

test("sanitizePayload redacts sensitive keys recursively", () => {
  const payload = {
    password: "secret-password",
    nested: {
      authorization: "Bearer token",
      safe: "value"
    }
  };

  assert.deepEqual(sanitizePayload(payload), {
    password: "[REDACTED]",
    nested: {
      authorization: "[REDACTED]",
      safe: "value"
    }
  });
});
