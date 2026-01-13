import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Navigation } from "@/database/entities/navigation.entity";
import { CreateNavigationDto, UpdateNavigationDto } from "./dto/navigation.dto";

@Injectable()
export class NavigationService {
  private readonly logger = new Logger(NavigationService.name);

  constructor(
    @InjectRepository(Navigation)
    private navigationRepository: Repository<Navigation>
  ) {}

  async findAll(): Promise<Navigation[]> {
    return this.navigationRepository.find({
      order: { createdAt: "ASC" },
    });
  }

  async findById(id: number): Promise<Navigation> {
    return this.navigationRepository.findOne({
      where: { id },
      relations: ["categories"],
    });
  }

  async findBySlug(slug: string): Promise<Navigation> {
    return this.navigationRepository.findOne({
      where: { slug },
      relations: ["categories"],
    });
  }

  async create(createDto: CreateNavigationDto): Promise<Navigation> {
    const navigation = this.navigationRepository.create(createDto);
    return this.navigationRepository.save(navigation);
  }

  async update(id: number, updateDto: UpdateNavigationDto): Promise<Navigation> {
    await this.navigationRepository.update(id, updateDto);
    return this.navigationRepository.findOneBy({ id });
  }

  async updateLastScraped(id: number): Promise<void> {
    await this.navigationRepository.update(id, {
      lastScrapedAt: new Date(),
    });
  }
}
