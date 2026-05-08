import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateNotificationDto } from "./dto/create-notification.dto.js";
import { NotificationsService } from "./notifications.service.js";

@Controller("notifications")
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post("test")
  sendTestNotification(@Body() createNotificationDto: CreateNotificationDto) {
    return this.notificationsService.sendTestNotification(createNotificationDto);
  }

  @Get()
  findAll() {
    return this.notificationsService.findAll();
  }
}
