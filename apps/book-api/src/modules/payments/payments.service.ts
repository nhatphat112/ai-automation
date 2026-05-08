import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { OrdersService } from "../orders/orders.service.js";
import { CreatePaymentDto } from "./dto/create-payment.dto.js";
import {
  PaymentDocument,
  PaymentEntity
} from "./schemas/payment.schema.js";

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(PaymentEntity.name)
    private readonly paymentModel: Model<PaymentDocument>,
    private readonly ordersService: OrdersService
  ) {}

  async createMockPayment(createPaymentDto: CreatePaymentDto) {
    const payment = await this.paymentModel.create(createPaymentDto);

    await this.ordersService.markPaid(createPaymentDto.orderId);

    return payment;
  }
}
