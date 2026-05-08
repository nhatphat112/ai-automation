import {
  Injectable,
  NotFoundException,
  UnauthorizedException
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { BooksService } from "../books/books.service.js";
import { CreateCartItemDto } from "./dto/create-cart-item.dto.js";
import { UpdateCartItemDto } from "./dto/update-cart-item.dto.js";
import { CartDocument, CartEntity } from "./schemas/cart.schema.js";

@Injectable()
export class CartService {
  constructor(
    @InjectModel(CartEntity.name)
    private readonly cartModel: Model<CartDocument>,
    private readonly booksService: BooksService
  ) {}

  private ensureUserId(userId?: string): string {
    if (!userId) {
      throw new UnauthorizedException("x-user-id header is required");
    }

    return userId;
  }

  async getCart(userId?: string) {
    const normalizedUserId = this.ensureUserId(userId);
    return (
      (await this.cartModel.findOne({ userId: normalizedUserId }).lean()) ?? {
        userId: normalizedUserId,
        items: []
      }
    );
  }

  async addItem(userId: string | undefined, dto: CreateCartItemDto) {
    const normalizedUserId = this.ensureUserId(userId);
    await this.booksService.findOne(dto.bookId);

    const cart =
      (await this.cartModel.findOne({ userId: normalizedUserId })) ??
      new this.cartModel({
        userId: normalizedUserId,
        items: []
      });

    const existingItem = cart.items.find((item) => item.bookId === dto.bookId);

    if (existingItem) {
      existingItem.quantity += dto.quantity;
    } else {
      cart.items.push(dto);
    }

    await cart.save();
    return cart.toObject();
  }

  async updateItem(userId: string | undefined, itemId: string, dto: UpdateCartItemDto) {
    const normalizedUserId = this.ensureUserId(userId);
    const cart = await this.cartModel.findOne({ userId: normalizedUserId });

    if (!cart) {
      throw new NotFoundException("Cart not found");
    }

    const cartItem = cart.items.find((item) => String((item as { _id?: unknown })._id) === itemId);

    if (!cartItem) {
      throw new NotFoundException("Cart item not found");
    }

    cartItem.quantity = dto.quantity;
    await cart.save();

    return cart.toObject();
  }

  async removeItem(userId: string | undefined, itemId: string) {
    const normalizedUserId = this.ensureUserId(userId);
    const cart = await this.cartModel.findOne({ userId: normalizedUserId });

    if (!cart) {
      throw new NotFoundException("Cart not found");
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter(
      (item) => String((item as { _id?: unknown })._id) !== itemId
    );

    if (cart.items.length === initialLength) {
      throw new NotFoundException("Cart item not found");
    }

    await cart.save();
    return cart.toObject();
  }
}
