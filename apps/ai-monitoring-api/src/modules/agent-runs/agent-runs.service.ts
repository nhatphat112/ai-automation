import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateAgentRunDto } from "./dto/create-agent-run.dto.js";
import {
  AgentRunDocument,
  AgentRunEntity
} from "./schemas/agent-run.schema.js";

@Injectable()
export class AgentRunsService {
  constructor(
    @InjectModel(AgentRunEntity.name)
    private readonly agentRunModel: Model<AgentRunDocument>
  ) {}

  async create(createAgentRunDto: CreateAgentRunDto) {
    return this.agentRunModel.create(createAgentRunDto);
  }

  async findAll() {
    return this.agentRunModel.find().sort({ createdAt: -1 }).lean();
  }

  async findOne(id: string) {
    const agentRun = await this.agentRunModel.findById(id).lean();

    if (!agentRun) {
      throw new NotFoundException("Agent run not found");
    }

    return agentRun;
  }
}
