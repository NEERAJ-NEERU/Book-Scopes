import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ScrapeJob } from "@/database/entities/scrape-job.entity";
import { ScraperController } from "./scraper.controller";
import { ScraperService } from "./scraper.service";
import { ScrapeJobService } from "./scrape-job.service";
import { NavigationModule } from "../navigation/navigation.module";
import { CategoryModule } from "../category/category.module";
import { ProductModule } from "../product/product.module";
import { ReviewModule } from "../review/review.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([ScrapeJob]),
    NavigationModule,
    CategoryModule,
    ProductModule,
    ReviewModule,
  ],
  controllers: [ScraperController],
  providers: [ScraperService, ScrapeJobService],
  exports: [ScraperService, ScrapeJobService],
})
export class ScraperModule {}
