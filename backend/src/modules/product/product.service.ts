import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, ILike } from "typeorm";
import { Product } from "@/database/entities/product.entity";
import { CreateProductDto, UpdateProductDto } from "./dto/product.dto";

@Injectable()
export class ProductService {
  private readonly logger = new Logger(ProductService.name);

  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>
  ) {}

  async findAll(
    categoryId?: number,
    limit: number = 12,
    page: number = 1,
    search?: string
  ): Promise<{
    products: Product[];
    total: number;
    page: number;
    limit: number;
  }> {
    const query = this.productRepository.createQueryBuilder("product");

    if (categoryId) {
      query.where("product.categoryId = :categoryId", { categoryId });
    }

    if (search) {
      query.andWhere("product.title ILIKE :search", {
        search: `%${search}%`,
      });
    }

    const total = await query.getCount();

    const products = await query
      .orderBy("product.createdAt", "DESC")
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    return {
      products,
      total,
      page,
      limit,
    };
  }

  async findById(id: number): Promise<Product> {
    return this.productRepository.findOne({
      where: { id },
      relations: ["detail", "reviews", "category"],
    });
  }

  async findBySourceId(sourceId: string): Promise<Product> {
    return this.productRepository.findOne({
      where: { sourceId },
      relations: ["detail", "reviews"],
    });
  }

  async create(createDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createDto);
    return this.productRepository.save(product);
  }

  async update(id: number, updateDto: UpdateProductDto): Promise<Product> {
    await this.productRepository.update(id, updateDto);
    return this.productRepository.findOneBy({ id });
  }

  async updateLastScraped(id: number): Promise<void> {
    await this.productRepository.update(id, {
      lastScrapedAt: new Date(),
    });
  }

  async upsertBySourceId(
    createDto: CreateProductDto
  ): Promise<Product> {
    const existing = await this.findBySourceId(createDto.sourceId);

    if (existing) {
      await this.update(existing.id, createDto as UpdateProductDto);
      return this.findById(existing.id);
    }

    return this.create(createDto);
  }

  async findByCategoryId(categoryId: number): Promise<Product[]> {
    return this.productRepository.find({
      where: { categoryId },
      order: { createdAt: "DESC" },
    });
  }
}
