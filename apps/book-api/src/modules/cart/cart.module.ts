import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { BooksModule } from "../books/books.module.js";
import { CartController } from "./cart.controller.js";
import { CartService } from "./cart.service.js";
import { CartEntity, CartSchema } from "./schemas/cart.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: CartEntity.name, schema: CartSchema }]),
    BooksModule
  ],
  controllers: [CartController],
  providers: [CartService],
  exports: [CartService, MongooseModule]
})
export class CartModule {}
