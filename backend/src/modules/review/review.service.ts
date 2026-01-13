import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Review } from "@/database/entities/review.entity";
import { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto";

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>
  ) {}

  async findByProductId(productId: number): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { productId },
      order: { createdAt: "DESC" },
    });
  }

  async create(createDto: CreateReviewDto): Promise<Review> {
    const review = this.reviewRepository.create(createDto);
    return this.reviewRepository.save(review);
  }

  async createBulk(reviews: CreateReviewDto[]): Promise<Review[]> {
    const entities = this.reviewRepository.create(reviews);
    return this.reviewRepository.save(entities);
  }

  async update(id: number, updateDto: UpdateReviewDto): Promise<Review> {
    await this.reviewRepository.update(id, updateDto);
    return this.reviewRepository.findOneBy({ id });
  }

  async findById(id: number): Promise<Review> {
    return this.reviewRepository.findOneBy({ id });
  }

  async deleteByProductId(productId: number): Promise<void> {
    await this.reviewRepository.delete({ productId });
  }
}
