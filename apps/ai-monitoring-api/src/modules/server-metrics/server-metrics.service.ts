import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ServerMetricDocument,
  ServerMetricEntity
} from "./schemas/server-metric.schema.js";

@Injectable()
export class ServerMetricsService {
  constructor(
    @InjectModel(ServerMetricEntity.name)
    private readonly serverMetricModel: Model<ServerMetricDocument>
  ) {}

  async getCurrent() {
    return this.serverMetricModel.findOne().sort({ createdAt: -1 }).lean();
  }

  async getHistory() {
    return this.serverMetricModel.find().sort({ createdAt: -1 }).limit(20).lean();
  }
}
