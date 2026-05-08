import { OrderStatus, PaymentStatus } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

class OrderItemEntity {
  @Prop({ required: true })
  bookId!: string;

  @Prop({ required: true })
  quantity!: number;

  @Prop({ required: true })
  price!: number;
}

@Schema({ timestamps: true })
export class OrderEntity {
  @Prop({ required: true })
  userId!: string;

  @Prop({ type: [OrderItemEntity], default: [] })
  items!: OrderItemEntity[];

  @Prop({ required: true })
  totalAmount!: number;

  @Prop({ enum: Object.values(OrderStatus), default: OrderStatus.PENDING })
  status!: OrderStatus;

  @Prop({ enum: Object.values(PaymentStatus), default: PaymentStatus.UNPAID })
  paymentStatus!: PaymentStatus;
}

export type OrderDocument = HydratedDocument<OrderEntity>;
export const OrderSchema = SchemaFactory.createForClass(OrderEntity);
