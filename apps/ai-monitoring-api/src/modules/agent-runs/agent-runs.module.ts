import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AgentRunsController } from "./agent-runs.controller.js";
import { AgentRunsService } from "./agent-runs.service.js";
import {
  AgentRunEntity,
  AgentRunSchema
} from "./schemas/agent-run.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AgentRunEntity.name, schema: AgentRunSchema }
    ])
  ],
  controllers: [AgentRunsController],
  providers: [AgentRunsService]
})
export class AgentRunsModule {}
