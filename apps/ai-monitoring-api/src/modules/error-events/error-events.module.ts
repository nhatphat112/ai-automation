import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
  ErrorEventEntity,
  ErrorEventSchema
} from "./schemas/error-event.schema.js";
import { ErrorEventsController } from "./error-events.controller.js";
import { ErrorEventsService } from "./error-events.service.js";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ErrorEventEntity.name, schema: ErrorEventSchema }
    ])
  ],
  controllers: [ErrorEventsController],
  providers: [ErrorEventsService],
  exports: [ErrorEventsService]
})
export class ErrorEventsModule {}
