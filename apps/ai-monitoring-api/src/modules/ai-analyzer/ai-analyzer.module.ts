import { Module } from "@nestjs/common";
import { queueProviders } from "../../common/queues/queue.providers.js";
import { ErrorEventsModule } from "../error-events/error-events.module.js";
import { BugTasksModule } from "../bug-tasks/bug-tasks.module.js";
import { AiAnalyzerController } from "./ai-analyzer.controller.js";
import { AiAnalyzerService } from "./ai-analyzer.service.js";

@Module({
  imports: [ErrorEventsModule, BugTasksModule],
  controllers: [AiAnalyzerController],
  providers: [...queueProviders, AiAnalyzerService]
})
export class AiAnalyzerModule {}
