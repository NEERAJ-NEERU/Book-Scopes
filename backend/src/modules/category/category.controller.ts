import { Controller, Get, Post, Put, Body, Param, Query } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { CreateCategoryDto, UpdateCategoryDto, GetCategoriesQueryDto } from "./dto/category.dto";
import { Category } from "@/database/entities/category.entity";

@Controller("categories")
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  async findAll(
    @Query() query: GetCategoriesQueryDto
  ): Promise<Category[]> {
    return this.categoryService.findAll(
      query.navigationId ? parseInt(query.navigationId) : undefined,
      query.parentId ? parseInt(query.parentId) : undefined
    );
  }

  @Get(":id")
  async findById(@Param("id") id: string): Promise<Category> {
    return this.categoryService.findById(parseInt(id));
  }

  @Get("slug/:slug")
  async findBySlug(
    @Param("slug") slug: string,
    @Query("navigationId") navigationId: string
  ): Promise<Category> {
    return this.categoryService.findBySlug(slug, parseInt(navigationId));
  }

  @Post()
  async create(@Body() createDto: CreateCategoryDto): Promise<Category> {
    return this.categoryService.create(createDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateDto: UpdateCategoryDto
  ): Promise<Category> {
    return this.categoryService.update(parseInt(id), updateDto);
  }
}
