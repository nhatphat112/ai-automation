import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type BugTaskLogDocument = HydratedDocument<BugTaskLogEntity>;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class BugTaskLogEntity {
  @Prop({ required: true })
  bugTaskId!: string;

  @Prop({ required: true })
  action!: string;

  @Prop({ required: true })
  message!: string;

  @Prop({ type: Object })
  metadata?: Record<string, unknown>;
}

export const BugTaskLogSchema = SchemaFactory.createForClass(BugTaskLogEntity);
