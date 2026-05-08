import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Queue } from "bullmq";
import { CreateNotificationDto } from "./dto/create-notification.dto.js";
import {
  NOTIFICATION_QUEUE_PROVIDER
} from "../../common/queues/queue.providers.js";
import {
  NotificationDocument,
  NotificationEntity
} from "./schemas/notification.schema.js";
import { Inject } from "@nestjs/common";

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(NotificationEntity.name)
    private readonly notificationModel: Model<NotificationDocument>,
    @Inject(NOTIFICATION_QUEUE_PROVIDER)
    private readonly notificationQueue: Queue
  ) {}

  async sendTestNotification(createNotificationDto: CreateNotificationDto) {
    const notification = await this.notificationModel.create(createNotificationDto);

    await this.notificationQueue.add("test-notification", {
      notificationId: notification.id
    });

    return notification;
  }

  async findAll() {
    return this.notificationModel.find().sort({ createdAt: -1 }).lean();
  }
}
