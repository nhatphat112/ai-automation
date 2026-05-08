import { BookStatus } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type BookDocument = HydratedDocument<BookEntity>;

@Schema({ timestamps: true })
export class BookEntity {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true, unique: true })
  slug!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  author!: string;

  @Prop({ required: true })
  price!: number;

  @Prop({ required: true })
  stock!: number;

  @Prop()
  coverImageUrl?: string;

  @Prop({ enum: Object.values(BookStatus), default: BookStatus.ACTIVE })
  status!: BookStatus;

  @Prop({ required: true })
  categoryId!: string;
}

export const BookSchema = SchemaFactory.createForClass(BookEntity);
