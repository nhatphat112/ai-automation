import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { CategoriesModule } from "../categories/categories.module.js";
import { BooksController } from "./books.controller.js";
import { BooksService } from "./books.service.js";
import { BookEntity, BookSchema } from "./schemas/book.schema.js";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: BookEntity.name, schema: BookSchema }]),
    CategoriesModule
  ],
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService, MongooseModule]
})
export class BooksModule {}
