import {
  ConflictException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CategoriesService } from "../categories/categories.service.js";
import { CreateBookDto } from "./dto/create-book.dto.js";
import { UpdateBookDto } from "./dto/update-book.dto.js";
import { BookDocument, BookEntity } from "./schemas/book.schema.js";

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(BookEntity.name)
    private readonly bookModel: Model<BookDocument>,
    private readonly categoriesService: CategoriesService
  ) {}

  async findAll() {
    return this.bookModel.find().sort({ createdAt: -1 }).lean();
  }

  async findOne(id: string) {
    const book = await this.bookModel.findById(id).lean();

    if (!book) {
      throw new NotFoundException("Book not found");
    }

    return book;
  }

  /**
   * Validates that the related category already exists so admin data does not
   * drift into orphaned book records during the bootstrap phase.
   */
  async create(createBookDto: CreateBookDto) {
    const existingBook = await this.bookModel.findOne({ slug: createBookDto.slug });

    if (existingBook) {
      throw new ConflictException("Book slug already exists");
    }

    const categories = await this.categoriesService.findAll();
    const matchingCategory = categories.find(
      (category) => String(category._id) === createBookDto.categoryId
    );

    if (!matchingCategory) {
      throw new NotFoundException("Category not found");
    }

    return this.bookModel.create(createBookDto);
  }

  async update(id: string, updateBookDto: UpdateBookDto) {
    const book = await this.bookModel
      .findByIdAndUpdate(id, updateBookDto, { new: true })
      .lean();

    if (!book) {
      throw new NotFoundException("Book not found");
    }

    return book;
  }

  async remove(id: string) {
    const deletedBook = await this.bookModel.findByIdAndDelete(id).lean();

    if (!deletedBook) {
      throw new NotFoundException("Book not found");
    }

    return deletedBook;
  }
}
