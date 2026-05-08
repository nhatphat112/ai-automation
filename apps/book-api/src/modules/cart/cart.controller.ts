import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { CurrentUserId } from "../../common/decorators/current-user-id.decorator.js";
import { CartService } from "./cart.service.js";
import { CreateCartItemDto } from "./dto/create-cart-item.dto.js";
import { UpdateCartItemDto } from "./dto/update-cart-item.dto.js";

@Controller("cart")
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@CurrentUserId() userId?: string) {
    return this.cartService.getCart(userId);
  }

  @Post("items")
  addItem(
    @CurrentUserId() userId: string | undefined,
    @Body() createCartItemDto: CreateCartItemDto
  ) {
    return this.cartService.addItem(userId, createCartItemDto);
  }

  @Patch("items/:id")
  updateItem(
    @CurrentUserId() userId: string | undefined,
    @Param("id") id: string,
    @Body() updateCartItemDto: UpdateCartItemDto
  ) {
    return this.cartService.updateItem(userId, id, updateCartItemDto);
  }

  @Delete("items/:id")
  removeItem(@CurrentUserId() userId: string | undefined, @Param("id") id: string) {
    return this.cartService.removeItem(userId, id);
  }
}
