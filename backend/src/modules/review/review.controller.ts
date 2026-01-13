import { Controller, Get, Post, Put, Body, Param } from "@nestjs/common";
import { ReviewService } from "./review.service";
import { CreateReviewDto, UpdateReviewDto } from "./dto/review.dto";
import { Review } from "@/database/entities/review.entity";

@Controller("reviews")
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get("product/:productId")
  async findByProductId(@Param("productId") productId: string): Promise<Review[]> {
    return this.reviewService.findByProductId(parseInt(productId));
  }

  @Get(":id")
  async findById(@Param("id") id: string): Promise<Review> {
    return this.reviewService.findById(parseInt(id));
  }

  @Post()
  async create(@Body() createDto: CreateReviewDto): Promise<Review> {
    return this.reviewService.create(createDto);
  }

  @Post("bulk")
  async createBulk(@Body() reviews: CreateReviewDto[]): Promise<Review[]> {
    return this.reviewService.createBulk(reviews);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateDto: UpdateReviewDto
  ): Promise<Review> {
    return this.reviewService.update(parseInt(id), updateDto);
  }
}
