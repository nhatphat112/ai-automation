import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { AppConfig } from "./config/app.config.js";
import { HealthModule } from "./modules/health/health.module.js";
import { ErrorEventsModule } from "./modules/error-events/error-events.module.js";
import { BugTasksModule } from "./modules/bug-tasks/bug-tasks.module.js";
import { AgentRunsModule } from "./modules/agent-runs/agent-runs.module.js";
import { NotificationsModule } from "./modules/notifications/notifications.module.js";
import { ServerMetricsModule } from "./modules/server-metrics/server-metrics.module.js";
import { AiAnalyzerModule } from "./modules/ai-analyzer/ai-analyzer.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [AppConfig]
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>("mongodb.uri")
      })
    }),
    HealthModule,
    ErrorEventsModule,
    BugTasksModule,
    AgentRunsModule,
    NotificationsModule,
    ServerMetricsModule,
    AiAnalyzerModule
  ]
})
export class AppModule {}
