import { Controller, Get } from "@nestjs/common";
import { ServerMetricsService } from "./server-metrics.service.js";

@Controller("server-metrics")
export class ServerMetricsController {
  constructor(private readonly serverMetricsService: ServerMetricsService) {}

  @Get("current")
  getCurrent() {
    return this.serverMetricsService.getCurrent();
  }

  @Get("history")
  getHistory() {
    return this.serverMetricsService.getHistory();
  }
}
