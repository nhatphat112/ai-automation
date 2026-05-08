import { BugTaskStatus } from "@book-ai/shared";
import { IsEnum, IsOptional, IsString } from "class-validator";

export class UpdateBugTaskStatusDto {
  @IsEnum(BugTaskStatus)
  status!: BugTaskStatus;

  @IsOptional()
  @IsString()
  verifyNote?: string;
}
