import { IsString, IsNotEmpty, IsOptional, IsInt, IsNumberString } from "class-validator";

export class CreateCategoryDto {
  @IsInt()
  @IsNotEmpty()
  navigationId: number;

  @IsInt()
  @IsOptional()
  parentId?: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateCategoryDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  slug?: string;

  @IsString()
  @IsOptional()
  description?: string;
}

export class GetCategoriesQueryDto {
  @IsNumberString()
  @IsOptional()
  navigationId?: string;

  @IsNumberString()
  @IsOptional()
  parentId?: string;
}
