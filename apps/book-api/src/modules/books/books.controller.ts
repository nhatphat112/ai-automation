import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { BooksService } from "./books.service.js";
import { CreateBookDto } from "./dto/create-book.dto.js";
import { UpdateBookDto } from "./dto/update-book.dto.js";

@Controller()
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get("books")
  findAll() {
    return this.booksService.findAll();
  }

  @Get("books/:id")
  findOne(@Param("id") id: string) {
    return this.booksService.findOne(id);
  }

  @Post("admin/books")
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Patch("admin/books/:id")
  update(@Param("id") id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete("admin/books/:id")
  remove(@Param("id") id: string) {
    return this.booksService.remove(id);
  }
}
