import { ErrorEventStatus, ErrorSeverity } from "@book-ai/shared";
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsObject,
  IsOptional,
  IsString
} from "class-validator";

export class CreateErrorEventDto {
  @IsString()
  appName!: string;

  @IsString()
  environment!: string;

  @IsString()
  businessFlow!: string;

  @IsString()
  action!: string;

  @IsString()
  module!: string;

  @IsString()
  endpoint!: string;

  @IsString()
  method!: string;

  @IsNumber()
  statusCode!: number;

  @IsString()
  errorName!: string;

  @IsString()
  errorMessage!: string;

  @IsOptional()
  @IsString()
  stackTrace?: string;

  @IsString()
  requestId!: string;

  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @IsObject()
  payloadSnapshot?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  branch?: string;

  @IsOptional()
  @IsString()
  commitHash?: string;

  @IsOptional()
  @IsEnum(ErrorSeverity)
  severity?: ErrorSeverity;

  @IsOptional()
  @IsEnum(ErrorEventStatus)
  status?: ErrorEventStatus;

  @IsDateString()
  occurredAt!: string;
}
