import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

class CartItemEntity {
  @Prop({ required: true })
  bookId!: string;

  @Prop({ required: true })
  quantity!: number;
}

@Schema({ timestamps: true })
export class CartEntity {
  @Prop({ required: true, unique: true })
  userId!: string;

  @Prop({ type: [CartItemEntity], default: [] })
  items!: CartItemEntity[];
}

export type CartDocument = HydratedDocument<CartEntity>;
export const CartSchema = SchemaFactory.createForClass(CartEntity);
