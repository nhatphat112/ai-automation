import { Body, Controller, Post } from "@nestjs/common";
import { CreatePaymentDto } from "./dto/create-payment.dto.js";
import { PaymentsService } from "./payments.service.js";

@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post("mock")
  createMockPayment(@Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentsService.createMockPayment(createPaymentDto);
  }
}
