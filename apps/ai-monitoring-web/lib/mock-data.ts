import {
  AgentRunStatus,
  BugTaskStatus,
  ErrorEventStatus,
  ErrorSeverity
} from "@book-ai/shared";

export const monitoringDashboard = {
  totalErrors: 18,
  criticalErrors: 3,
  openBugTasks: 7,
  readyToTestTasks: 2,
  serverHealth: "stable"
};

export const mockErrors = [
  {
    id: "err-1",
    appName: "book-api",
    environment: "development",
    businessFlow: "checkout",
    action: "POST /api/orders",
    module: "orders",
    endpoint: "/api/orders",
    method: "POST",
    statusCode: 500,
    errorName: "PaymentTimeoutError",
    errorMessage: "Payment provider response exceeded timeout threshold.",
    requestId: "req-1001",
    severity: ErrorSeverity.CRITICAL,
    status: ErrorEventStatus.NEW,
    occurredAt: new Date().toISOString()
  },
  {
    id: "err-2",
    appName: "book-web",
    environment: "development",
    businessFlow: "auth",
    action: "POST /api/auth/login",
    module: "auth",
    endpoint: "/api/auth/login",
    method: "POST",
    statusCode: 401,
    errorName: "UnauthorizedException",
    errorMessage: "Invalid credentials supplied by test account.",
    requestId: "req-1002",
    severity: ErrorSeverity.HIGH,
    status: ErrorEventStatus.ANALYZING,
    occurredAt: new Date().toISOString()
  }
];

export const mockBugTasks = [
  {
    id: "bug-1",
    errorEventId: "err-1",
    title: "Checkout fails when payment gateway stalls",
    description: "Order submission does not recover cleanly from slow payment response.",
    severity: ErrorSeverity.CRITICAL,
    status: BugTaskStatus.READY_TO_FIX,
    assignedAgent: "codex",
    createdAt: new Date().toISOString()
  },
  {
    id: "bug-2",
    errorEventId: "err-2",
    title: "Login errors need clearer telemetry",
    description: "Authentication failures are not consistently tagged with request source.",
    severity: ErrorSeverity.HIGH,
    status: BugTaskStatus.READY_TO_TEST,
    assignedAgent: "developer",
    createdAt: new Date().toISOString()
  }
];

export const mockAgentRuns = [
  {
    id: "run-1",
    bugTaskId: "bug-1",
    agentName: "codex",
    status: AgentRunStatus.RUNNING,
    outputSummary: "Analyzing checkout exception path."
  }
];

export const mockNotifications = [
  {
    id: "notif-1",
    type: "discord",
    target: "#alerts",
    title: "Critical checkout error",
    message: "A new critical checkout error requires triage."
  }
];

export const mockMetrics = [
  {
    id: "metric-1",
    cpuUsage: 42,
    memoryUsage: 68,
    diskUsage: 51,
    uptime: 86400,
    appName: "ai-monitoring-api",
    environment: "development",
    createdAt: new Date().toISOString()
  }
];
