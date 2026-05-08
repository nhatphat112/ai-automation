import { Controller, Get } from "@nestjs/common";

/**
 * Health controller for local orchestration and uptime verification.
 */
@Controller("/health")
export class HealthController {
  /**
   * Returns a lightweight liveness response.
   */
  @Get()
  getHealth() {
    return {
      status: "ok",
      timestamp: new Date().toISOString()
    };
  }
}
