import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type ServerMetricDocument = HydratedDocument<ServerMetricEntity>;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class ServerMetricEntity {
  @Prop({ required: true })
  cpuUsage!: number;

  @Prop({ required: true })
  memoryUsage!: number;

  @Prop()
  diskUsage?: number;

  @Prop({ required: true })
  uptime!: number;

  @Prop({ required: true })
  appName!: string;

  @Prop({ required: true })
  environment!: string;
}

export const ServerMetricSchema =
  SchemaFactory.createForClass(ServerMetricEntity);
