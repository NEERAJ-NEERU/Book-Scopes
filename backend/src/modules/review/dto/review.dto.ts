import { IsString, IsOptional, IsDecimal, IsInt } from "class-validator";

export class CreateReviewDto {
  @IsInt()
  productId: number;

  @IsString()
  @IsOptional()
  author?: string;

  @IsDecimal()
  @IsOptional()
  rating?: number;

  @IsString()
  @IsOptional()
  text?: string;
}

export class UpdateReviewDto {
  @IsString()
  @IsOptional()
  text?: string;

  @IsInt()
  @IsOptional()
  helpful?: number;
}
