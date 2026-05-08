export const APP_NAMES = {
  AI_MONITORING_API: "ai-monitoring-api",
  AI_MONITORING_WEB: "ai-monitoring-web",
  BOOK_API: "book-api",
  BOOK_WEB: "book-web"
} as const;

export const ENVIRONMENT_NAMES = {
  LOCAL: "local",
  DEVELOPMENT: "development",
  TEST: "test",
  PRODUCTION: "production"
} as const;

export const DEFAULT_PORTS = {
  AI_MONITORING_API: 4001,
  AI_MONITORING_WEB: 3001,
  BOOK_API: 4002,
  BOOK_WEB: 3002
} as const;

export const LOCAL_SERVICE_URLS = {
  AI_MONITORING_API: "http://localhost:4001",
  AI_MONITORING_WEB: "http://localhost:3001",
  BOOK_API: "http://localhost:4002",
  BOOK_WEB: "http://localhost:3002"
} as const;
