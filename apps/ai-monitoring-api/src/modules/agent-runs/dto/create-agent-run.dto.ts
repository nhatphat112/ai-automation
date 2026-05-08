import { AgentRunStatus } from "@book-ai/shared";
import { IsEnum, IsOptional, IsString } from "class-validator";

export class CreateAgentRunDto {
  @IsOptional()
  @IsString()
  bugTaskId?: string;

  @IsString()
  agentName!: string;

  @IsOptional()
  @IsEnum(AgentRunStatus)
  status?: AgentRunStatus;

  @IsOptional()
  @IsString()
  command?: string;

  @IsOptional()
  @IsString()
  outputSummary?: string;
}
