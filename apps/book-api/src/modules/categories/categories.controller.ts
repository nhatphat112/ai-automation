import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateCategoryDto } from "./dto/create-category.dto.js";
import { CategoriesService } from "./categories.service.js";

@Controller()
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get("categories")
  findAll() {
    return this.categoriesService.findAll();
  }

  @Post("admin/categories")
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }
}
