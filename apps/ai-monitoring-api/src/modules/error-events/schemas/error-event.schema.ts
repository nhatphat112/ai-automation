import {
  ErrorEventStatus,
  ErrorSeverity
} from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type ErrorEventDocument = HydratedDocument<ErrorEventEntity>;

@Schema({ timestamps: true })
export class ErrorEventEntity {
  @Prop({ required: true })
  appName!: string;

  @Prop({ required: true })
  environment!: string;

  @Prop({ required: true })
  businessFlow!: string;

  @Prop({ required: true })
  action!: string;

  @Prop({ required: true })
  module!: string;

  @Prop({ required: true })
  endpoint!: string;

  @Prop({ required: true })
  method!: string;

  @Prop({ required: true })
  statusCode!: number;

  @Prop({ required: true })
  errorName!: string;

  @Prop({ required: true })
  errorMessage!: string;

  @Prop()
  stackTrace?: string;

  @Prop({ required: true })
  requestId!: string;

  @Prop()
  userId?: string;

  @Prop({ type: Object })
  payloadSnapshot?: Record<string, unknown>;

  @Prop()
  branch?: string;

  @Prop()
  commitHash?: string;

  @Prop({
    enum: Object.values(ErrorSeverity),
    default: ErrorSeverity.MEDIUM
  })
  severity!: ErrorSeverity;

  @Prop({
    enum: Object.values(ErrorEventStatus),
    default: ErrorEventStatus.NEW
  })
  status!: ErrorEventStatus;

  @Prop({ required: true })
  occurredAt!: Date;
}

export const ErrorEventSchema = SchemaFactory.createForClass(ErrorEventEntity);
