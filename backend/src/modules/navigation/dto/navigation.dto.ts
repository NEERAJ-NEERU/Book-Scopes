import { IsString, IsNotEmpty, IsOptional, IsSlug } from "class-validator";

export class CreateNavigationDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  slug: string;
}

export class UpdateNavigationDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  slug?: string;
}
