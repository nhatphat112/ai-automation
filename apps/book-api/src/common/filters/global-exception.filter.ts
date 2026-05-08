import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Inject,
  Logger
} from "@nestjs/common";
import type { Request, Response } from "express";
import { APP_NAMES } from "@book-ai/config";
import { ErrorClientService } from "../../modules/error-client/error-client.service.js";
import { sanitizePayload } from "../utils/sanitize-payload.js";

interface RequestWithContext extends Request {
  requestId?: string;
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  constructor(
    @Inject(ErrorClientService)
    private readonly errorClientService: ErrorClientService
  ) {}

  /**
   * Converts every error into a consistent response and forwards safe context
   * to AI Monitoring without turning monitoring failures into storefront outages.
   */
  async catch(exception: unknown, host: ArgumentsHost): Promise<void> {
    const context = host.switchToHttp();
    const request = context.getRequest<RequestWithContext>();
    const response = context.getResponse<Response>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.message
        : "Unexpected server error";

    await this.errorClientService.sendErrorEvent({
      appName: APP_NAMES.BOOK_API,
      environment: process.env.NODE_ENV ?? "development",
      businessFlow: request.url.includes("/orders")
        ? "checkout"
        : request.url.includes("/auth")
          ? "auth"
          : "book-management",
      action: `${request.method} ${request.url}`,
      module: request.url.split("/")[2] ?? "unknown",
      endpoint: request.url,
      method: request.method,
      statusCode: status,
      errorName: exception instanceof Error ? exception.name : "UnknownError",
      errorMessage: message,
      stackTrace: exception instanceof Error ? exception.stack : undefined,
      requestId: request.requestId ?? "unknown-request-id",
      payloadSnapshot: sanitizePayload(request.body ?? {}) as
        | Record<string, unknown>
        | undefined,
      occurredAt: new Date().toISOString()
    });

    if (status >= 500) {
      this.logger.error(message);
    }

    response.status(status).json({
      success: false,
      data: null,
      message,
      requestId: request.requestId
    });
  }
}
