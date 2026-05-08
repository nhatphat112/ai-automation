import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { UserRole } from "@book-ai/shared";
import { hashPassword } from "../../common/utils/hash-password.js";
import { UserDocument, UserEntity } from "./schemas/user.schema.js";

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly userModel: Model<UserDocument>
  ) {}

  async createUser(email: string, password: string, name: string, role = UserRole.USER) {
    return this.userModel.create({
      email,
      passwordHash: hashPassword(password),
      name,
      role
    });
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async findById(id: string) {
    return this.userModel.findById(id);
  }
}
