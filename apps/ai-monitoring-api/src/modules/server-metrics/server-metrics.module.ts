import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ServerMetricsController } from "./server-metrics.controller.js";
import { ServerMetricsService } from "./server-metrics.service.js";
import {
  ServerMetricEntity,
  ServerMetricSchema
} from "./schemas/server-metric.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ServerMetricEntity.name, schema: ServerMetricSchema }
    ])
  ],
  controllers: [ServerMetricsController],
  providers: [ServerMetricsService]
})
export class ServerMetricsModule {}
