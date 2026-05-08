const SENSITIVE_KEYS = [
  "password",
  "token",
  "authorization",
  "refreshToken",
  "apiKey",
  "secret",
  "cardNumber"
];

/**
 * Removes sensitive fields recursively before error context leaves the service.
 */
export function sanitizePayload(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizePayload(item));
  }

  if (value && typeof value === "object") {
    return Object.entries(value).reduce<Record<string, unknown>>((acc, [key, current]) => {
      if (SENSITIVE_KEYS.includes(key)) {
        acc[key] = "[REDACTED]";
        return acc;
      }

      acc[key] = sanitizePayload(current);
      return acc;
    }, {});
  }

  return value;
}
