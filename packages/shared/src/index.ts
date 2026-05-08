export enum UserRole {
  USER = "user",
  ADMIN = "admin"
}

export enum BookStatus {
  ACTIVE = "active",
  INACTIVE = "inactive"
}

export enum OrderStatus {
  PENDING = "pending",
  PAID = "paid",
  PROCESSING = "processing",
  COMPLETED = "completed",
  CANCELLED = "cancelled"
}

export enum PaymentStatus {
  UNPAID = "unpaid",
  PAID = "paid",
  FAILED = "failed",
  PENDING = "pending",
  SUCCESS = "success"
}

export enum ErrorSeverity {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical"
}

export enum ErrorEventStatus {
  NEW = "new",
  ANALYZING = "analyzing",
  IGNORED = "ignored",
  LINKED_TO_TASK = "linked_to_task",
  RESOLVED = "resolved"
}

export enum BugTaskStatus {
  NEW = "new",
  ANALYZING = "analyzing",
  READY_TO_FIX = "ready_to_fix",
  FIXING = "fixing",
  FIXED = "fixed",
  READY_TO_TEST = "ready_to_test",
  TEST_FAILED = "test_failed",
  VERIFIED = "verified",
  READY_TO_PRODUCTION = "ready_to_production",
  DEPLOYED = "deployed",
  DONE = "done"
}

export enum AgentRunStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  FAILED = "failed"
}

export enum NotificationStatus {
  PENDING = "pending",
  SENT = "sent",
  FAILED = "failed"
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface ErrorContext {
  appName: string;
  environment: string;
  businessFlow: string;
  action: string;
  module: string;
  endpoint: string;
  method: string;
  statusCode: number;
  errorName: string;
  errorMessage: string;
  stackTrace?: string;
  requestId: string;
  userId?: string;
  payloadSnapshot?: Record<string, unknown>;
  branch?: string;
  commitHash?: string;
  occurredAt: string;
}

export interface ErrorEvent extends ErrorContext {
  id: string;
  severity: ErrorSeverity;
  status: ErrorEventStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BugTask {
  id: string;
  errorEventId: string;
  title: string;
  description: string;
  severity: ErrorSeverity;
  status: BugTaskStatus;
  aiSummary?: string;
  suspectedCause?: string;
  suggestedFix?: string;
  assignedAgent?: string;
  branchName?: string;
  testStatus?: string;
  buildStatus?: string;
  verifyNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServerMetric {
  id: string;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage?: number;
  uptime: number;
  appName: string;
  environment: string;
  createdAt: string;
}
