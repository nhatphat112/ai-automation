import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type CategoryDocument = HydratedDocument<CategoryEntity>;

@Schema({ timestamps: true })
export class CategoryEntity {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, unique: true })
  slug!: string;
}

export const CategorySchema = SchemaFactory.createForClass(CategoryEntity);
