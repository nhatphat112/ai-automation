import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { queueProviders } from "../../common/queues/queue.providers.js";
import { NotificationsController } from "./notifications.controller.js";
import { NotificationsService } from "./notifications.service.js";
import {
  NotificationEntity,
  NotificationSchema
} from "./schemas/notification.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: NotificationEntity.name, schema: NotificationSchema }
    ])
  ],
  controllers: [NotificationsController],
  providers: [...queueProviders, NotificationsService]
})
export class NotificationsModule {}
