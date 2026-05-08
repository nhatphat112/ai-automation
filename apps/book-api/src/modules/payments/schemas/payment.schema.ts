import { PaymentStatus } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type PaymentDocument = HydratedDocument<PaymentEntity>;

@Schema({ timestamps: true })
export class PaymentEntity {
  @Prop({ required: true })
  orderId!: string;

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  method!: string;

  @Prop({ enum: Object.values(PaymentStatus), default: PaymentStatus.SUCCESS })
  status!: PaymentStatus;
}

export const PaymentSchema = SchemaFactory.createForClass(PaymentEntity);
