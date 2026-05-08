import { BugTaskStatus, ErrorSeverity } from "@book-ai/shared";
import { IsEnum, IsOptional, IsString } from "class-validator";

export class CreateBugTaskDto {
  @IsString()
  errorEventId!: string;

  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsEnum(ErrorSeverity)
  severity!: ErrorSeverity;

  @IsOptional()
  @IsEnum(BugTaskStatus)
  status?: BugTaskStatus;
}
