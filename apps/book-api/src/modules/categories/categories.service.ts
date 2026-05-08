import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateCategoryDto } from "./dto/create-category.dto.js";
import {
  CategoryDocument,
  CategoryEntity
} from "./schemas/category.schema.js";

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(CategoryEntity.name)
    private readonly categoryModel: Model<CategoryDocument>
  ) {}

  async findAll() {
    return this.categoryModel.find().sort({ name: 1 }).lean();
  }

  async create(createCategoryDto: CreateCategoryDto) {
    const existingCategory = await this.categoryModel.findOne({
      slug: createCategoryDto.slug
    });

    if (existingCategory) {
      throw new ConflictException("Category slug already exists");
    }

    return this.categoryModel.create(createCategoryDto);
  }
}
