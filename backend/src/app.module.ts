import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DatabaseConfig } from "./database/database.config";
import { NavigationModule } from "./modules/navigation/navigation.module";
import { CategoryModule } from "./modules/category/category.module";
import { ProductModule } from "./modules/product/product.module";
import { ReviewModule } from "./modules/review/review.module";
import { ScraperModule } from "./modules/scraper/scraper.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    TypeOrmModule.forRoot(DatabaseConfig),
    NavigationModule,
    CategoryModule,
    ProductModule,
    ReviewModule,
    ScraperModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
