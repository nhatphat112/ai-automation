import { OrderStatus } from "@book-ai/shared";
import { IsEnum } from "class-validator";

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus)
  status!: OrderStatus;
}
