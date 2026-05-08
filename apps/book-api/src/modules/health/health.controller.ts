import { Controller, Get } from "@nestjs/common";

/**
 * Health controller for local orchestration and deployment checks.
 */
@Controller("/health")
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: "ok",
      timestamp: new Date().toISOString()
    };
  }
}
