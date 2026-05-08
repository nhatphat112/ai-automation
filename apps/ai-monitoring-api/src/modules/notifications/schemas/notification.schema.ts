import { NotificationStatus } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type NotificationDocument = HydratedDocument<NotificationEntity>;

@Schema({ timestamps: true })
export class NotificationEntity {
  @Prop({ required: true })
  type!: string;

  @Prop({ required: true })
  target!: string;

  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  message!: string;

  @Prop({
    enum: Object.values(NotificationStatus),
    default: NotificationStatus.PENDING
  })
  status!: NotificationStatus;

  @Prop({ type: Object })
  metadata?: Record<string, unknown>;
}

export const NotificationSchema =
  SchemaFactory.createForClass(NotificationEntity);
