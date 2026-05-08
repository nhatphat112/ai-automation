import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { ErrorContext } from "@book-ai/shared";

@Injectable()
export class ErrorClientService {
  private readonly logger = new Logger(ErrorClientService.name);

  constructor(private readonly configService: ConfigService) {}

  /**
   * Sends sanitized error context to AI Monitoring. Failures are downgraded
   * to warnings so the bookstore API stays available during monitoring outages.
   */
  async sendErrorEvent(errorContext: ErrorContext): Promise<void> {
    try {
      await fetch(`${this.configService.getOrThrow<string>("monitoring.apiUrl")}/error-events`, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(errorContext)
      });
    } catch (error) {
      const warningMessage =
        error instanceof Error ? error.message : "Unknown monitoring client error";
      this.logger.warn(`Failed to send error event: ${warningMessage}`);
    }
  }
}
