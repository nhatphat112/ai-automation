import { AgentRunStatus } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type AgentRunDocument = HydratedDocument<AgentRunEntity>;

@Schema({ timestamps: true })
export class AgentRunEntity {
  @Prop()
  bugTaskId?: string;

  @Prop({ required: true })
  agentName!: string;

  @Prop({
    enum: Object.values(AgentRunStatus),
    default: AgentRunStatus.PENDING
  })
  status!: AgentRunStatus;

  @Prop()
  command?: string;

  @Prop()
  outputSummary?: string;

  @Prop()
  startedAt?: Date;

  @Prop()
  finishedAt?: Date;
}

export const AgentRunSchema = SchemaFactory.createForClass(AgentRunEntity);
