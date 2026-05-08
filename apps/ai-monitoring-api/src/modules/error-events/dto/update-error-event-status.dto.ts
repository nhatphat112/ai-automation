import { ErrorEventStatus } from "@book-ai/shared";
import { IsEnum } from "class-validator";

export class UpdateErrorEventStatusDto {
  @IsEnum(ErrorEventStatus)
  status!: ErrorEventStatus;
}
