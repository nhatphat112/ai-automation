import { UserRole } from "@book-ai/shared";
import { HydratedDocument } from "mongoose";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type UserDocument = HydratedDocument<UserEntity>;

@Schema({ timestamps: true })
export class UserEntity {
  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ required: true })
  passwordHash!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ enum: Object.values(UserRole), default: UserRole.USER })
  role!: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(UserEntity);
