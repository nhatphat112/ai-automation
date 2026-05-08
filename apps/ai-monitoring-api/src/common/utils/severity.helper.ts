import { ErrorSeverity } from "@book-ai/shared";

/**
 * Assigns a baseline severity without external AI so the monitoring flow
 * can already create and prioritize bug tasks during the MVP phase.
 */
export function inferSeverity(
  statusCode: number,
  errorMessage: string
): ErrorSeverity {
  const normalizedMessage = errorMessage.toLowerCase();

  if (statusCode >= 500 || normalizedMessage.includes("payment")) {
    return ErrorSeverity.CRITICAL;
  }

  if (statusCode >= 400 || normalizedMessage.includes("auth")) {
    return ErrorSeverity.HIGH;
  }

  if (normalizedMessage.includes("warning")) {
    return ErrorSeverity.MEDIUM;
  }

  return ErrorSeverity.LOW;
}
