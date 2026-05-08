import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { BugTasksController } from "./bug-tasks.controller.js";
import { BugTasksService } from "./bug-tasks.service.js";
import {
  BugTaskEntity,
  BugTaskSchema
} from "./schemas/bug-task.schema.js";
import {
  BugTaskLogEntity,
  BugTaskLogSchema
} from "./schemas/bug-task-log.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: BugTaskEntity.name, schema: BugTaskSchema },
      { name: BugTaskLogEntity.name, schema: BugTaskLogSchema }
    ])
  ],
  controllers: [BugTasksController],
  providers: [BugTasksService],
  exports: [BugTasksService]
})
export class BugTasksModule {}
