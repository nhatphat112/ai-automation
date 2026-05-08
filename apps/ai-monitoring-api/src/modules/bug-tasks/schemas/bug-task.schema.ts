import { BugTaskStatus, ErrorSeverity } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type BugTaskDocument = HydratedDocument<BugTaskEntity>;

@Schema({ timestamps: true })
export class BugTaskEntity {
  @Prop({ required: true })
  errorEventId!: string;

  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ enum: Object.values(ErrorSeverity), required: true })
  severity!: ErrorSeverity;

  @Prop({
    enum: Object.values(BugTaskStatus),
    default: BugTaskStatus.NEW
  })
  status!: BugTaskStatus;

  @Prop()
  aiSummary?: string;

  @Prop()
  suspectedCause?: string;

  @Prop()
  suggestedFix?: string;

  @Prop()
  assignedAgent?: string;

  @Prop()
  branchName?: string;

  @Prop()
  testStatus?: string;

  @Prop()
  buildStatus?: string;

  @Prop()
  verifyNote?: string;
}

export const BugTaskSchema = SchemaFactory.createForClass(BugTaskEntity);
