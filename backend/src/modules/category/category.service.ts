import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Category } from "@/database/entities/category.entity";
import { CreateCategoryDto, UpdateCategoryDto } from "./dto/category.dto";

@Injectable()
export class CategoryService {
  private readonly logger = new Logger(CategoryService.name);

  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>
  ) {}

  async findAll(
    navigationId?: number,
    parentId?: number
  ): Promise<Category[]> {
    const query = this.categoryRepository.createQueryBuilder("category");

    if (navigationId) {
      query.where("category.navigationId = :navigationId", { navigationId });
    }

    if (parentId !== undefined) {
      query.andWhere("category.parentId = :parentId", { parentId });
    }

    return query.orderBy("category.createdAt", "ASC").getMany();
  }

  async findById(id: number): Promise<Category> {
    return this.categoryRepository.findOne({
      where: { id },
      relations: ["children", "products"],
    });
  }

  async findBySlug(slug: string, navigationId: number): Promise<Category> {
    return this.categoryRepository.findOne({
      where: { slug, navigationId },
      relations: ["children", "parent"],
    });
  }

  async create(createDto: CreateCategoryDto): Promise<Category> {
    const category = this.categoryRepository.create(createDto);
    return this.categoryRepository.save(category);
  }

  async update(id: number, updateDto: UpdateCategoryDto): Promise<Category> {
    await this.categoryRepository.update(id, updateDto);
    return this.categoryRepository.findOneBy({ id });
  }

  async updateLastScraped(id: number): Promise<void> {
    await this.categoryRepository.update(id, {
      lastScrapedAt: new Date(),
    });
  }

  async updateProductCount(id: number, count: number): Promise<void> {
    await this.categoryRepository.update(id, {
      productCount: count,
    });
  }
}
