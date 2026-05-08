import { Controller, Param, Post } from "@nestjs/common";
import { AiAnalyzerService } from "./ai-analyzer.service.js";

@Controller("ai-analyzer")
export class AiAnalyzerController {
  constructor(private readonly aiAnalyzerService: AiAnalyzerService) {}

  @Post("analyze-error/:errorEventId")
  analyzeError(@Param("errorEventId") errorEventId: string) {
    return this.aiAnalyzerService.analyzeError(errorEventId);
  }
}
