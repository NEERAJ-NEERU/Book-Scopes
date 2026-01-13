import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
} from "@nestjs/common";
import { ProductService } from "./product.service";
import {
  CreateProductDto,
  UpdateProductDto,
  GetProductsQueryDto,
} from "./dto/product.dto";
import { Product } from "@/database/entities/product.entity";

@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async findAll(@Query() query: GetProductsQueryDto) {
    const categoryId = query.categoryId
      ? parseInt(query.categoryId)
      : undefined;
    const limit = query.limit ? parseInt(query.limit) : 12;
    const page = query.page ? parseInt(query.page) : 1;

    return this.productService.findAll(
      categoryId,
      limit,
      page,
      query.search
    );
  }

  @Get(":id")
  async findById(@Param("id") id: string): Promise<Product> {
    return this.productService.findById(parseInt(id));
  }

  @Get("source/:sourceId")
  async findBySourceId(@Param("sourceId") sourceId: string): Promise<Product> {
    return this.productService.findBySourceId(sourceId);
  }

  @Post()
  async create(@Body() createDto: CreateProductDto): Promise<Product> {
    return this.productService.create(createDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateDto: UpdateProductDto
  ): Promise<Product> {
    return this.productService.update(parseInt(id), updateDto);
  }
}
