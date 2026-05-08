import {
  Injectable,
  NotFoundException,
  UnauthorizedException
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { OrderStatus, PaymentStatus } from "@book-ai/shared";
import { BooksService } from "../books/books.service.js";
import { CartService } from "../cart/cart.service.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto.js";
import { OrderDocument, OrderEntity } from "./schemas/order.schema.js";

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(OrderEntity.name)
    private readonly orderModel: Model<OrderDocument>,
    private readonly cartService: CartService,
    private readonly booksService: BooksService
  ) {}

  private ensureUserId(userId?: string): string {
    if (!userId) {
      throw new UnauthorizedException("x-user-id header is required");
    }

    return userId;
  }

  /**
   * Builds an order from the current cart snapshot so later cart edits do not
   * silently rewrite historical order totals or purchased quantities.
   */
  async createOrder(userId: string | undefined, _dto: CreateOrderDto) {
    const normalizedUserId = this.ensureUserId(userId);
    const cart = await this.cartService.getCart(normalizedUserId);

    if (!cart.items.length) {
      throw new NotFoundException("Cart is empty");
    }

    const orderItems = await Promise.all(
      cart.items.map(async (item) => {
        const book = await this.booksService.findOne(item.bookId);
        return {
          bookId: item.bookId,
          quantity: item.quantity,
          price: book.price
        };
      })
    );

    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return this.orderModel.create({
      userId: normalizedUserId,
      items: orderItems,
      totalAmount,
      status: OrderStatus.PENDING
    });
  }

  async findAll(userId?: string) {
    const normalizedUserId = this.ensureUserId(userId);
    return this.orderModel.find({ userId: normalizedUserId }).sort({ createdAt: -1 }).lean();
  }

  async findOne(userId: string | undefined, id: string) {
    const normalizedUserId = this.ensureUserId(userId);
    const order = await this.orderModel.findOne({ _id: id, userId: normalizedUserId }).lean();

    if (!order) {
      throw new NotFoundException("Order not found");
    }

    return order;
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto) {
    const order = await this.orderModel
      .findByIdAndUpdate(id, { status: dto.status }, { new: true })
      .lean();

    if (!order) {
      throw new NotFoundException("Order not found");
    }

    return order;
  }

  async markPaid(orderId: string) {
    const order = await this.orderModel
      .findByIdAndUpdate(
        orderId,
        {
          paymentStatus: PaymentStatus.PAID,
          status: OrderStatus.PAID
        },
        { new: true }
      )
      .lean();

    if (!order) {
      throw new NotFoundException("Order not found");
    }

    return order;
  }
}
