import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { CurrentUserId } from "../../common/decorators/current-user-id.decorator.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto.js";
import { OrdersService } from "./orders.service.js";

@Controller()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post("orders")
  createOrder(
    @CurrentUserId() userId: string | undefined,
    @Body() createOrderDto: CreateOrderDto
  ) {
    return this.ordersService.createOrder(userId, createOrderDto);
  }

  @Get("orders")
  findAll(@CurrentUserId() userId?: string) {
    return this.ordersService.findAll(userId);
  }

  @Get("orders/:id")
  findOne(@CurrentUserId() userId: string | undefined, @Param("id") id: string) {
    return this.ordersService.findOne(userId, id);
  }

  @Patch("admin/orders/:id/status")
  updateStatus(@Param("id") id: string, @Body() updateOrderStatusDto: UpdateOrderStatusDto) {
    return this.ordersService.updateStatus(id, updateOrderStatusDto);
  }
}
