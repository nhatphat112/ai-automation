import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { CreateAgentRunDto } from "./dto/create-agent-run.dto.js";
import { AgentRunsService } from "./agent-runs.service.js";

@Controller("agent-runs")
export class AgentRunsController {
  constructor(private readonly agentRunsService: AgentRunsService) {}

  @Post()
  create(@Body() createAgentRunDto: CreateAgentRunDto) {
    return this.agentRunsService.create(createAgentRunDto);
  }

  @Get()
  findAll() {
    return this.agentRunsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.agentRunsService.findOne(id);
  }
}
