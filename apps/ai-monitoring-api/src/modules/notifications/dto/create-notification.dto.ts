import { NotificationStatus } from "@book-ai/shared";
import { IsEnum, IsObject, IsOptional, IsString } from "class-validator";

export class CreateNotificationDto {
  @IsString()
  type!: string;

  @IsString()
  target!: string;

  @IsString()
  title!: string;

  @IsString()
  message!: string;

  @IsOptional()
  @IsEnum(NotificationStatus)
  status?: NotificationStatus;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}
