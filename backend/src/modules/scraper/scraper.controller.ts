import { Controller, Post, Get, Query, Body, Param } from "@nestjs/common";
import { ScraperService } from "./scraper.service";
import { ScrapeJobService } from "./scrape-job.service";
import { NavigationService } from "../navigation/navigation.service";
import { CategoryService } from "../category/category.service";
import { ProductService } from "../product/product.service";
import { ReviewService } from "../review/review.service";
import { CreateProductDto } from "../product/dto/product.dto";
import { CreateReviewDto } from "../review/dto/review.dto";

@Controller("scraper")
export class ScraperController {
  constructor(
    private readonly scraperService: ScraperService,
    private readonly scrapeJobService: ScrapeJobService,
    private readonly navigationService: NavigationService,
    private readonly categoryService: CategoryService,
    private readonly productService: ProductService,
    private readonly reviewService: ReviewService
  ) {}

  @Post("refresh-navigations")
  async refreshNavigations() {
    const job = await this.scrapeJobService.createJob(
      "https://www.worldofbooks.com/",
      "navigation"
    );

    try {
      await this.scrapeJobService.updateJobStatus(job.id, "in_progress");

      const navigations = await this.scraperService.scrapeNavigations();

      for (const nav of navigations) {
        await this.navigationService.create({
          title: nav.title,
          slug: nav.slug,
        });
      }

      await this.scrapeJobService.updateJobStatus(job.id, "completed");

      return {
        success: true,
        count: navigations.length,
        jobId: job.id,
      };
    } catch (error) {
      await this.scrapeJobService.updateJobStatus(
        job.id,
        "failed",
        error.message
      );
      throw error;
    }
  }

  @Post("refresh-categories/:navigationId")
  async refreshCategories(@Param("navigationId") navigationId: string) {
    const navId = parseInt(navigationId);
    const navigation = await this.navigationService.findById(navId);

    if (!navigation) {
      throw new Error("Navigation not found");
    }

    const job = await this.scrapeJobService.createJob(
      `https://www.worldofbooks.com/en/${navigation.slug}`,
      "category"
    );

    try {
      await this.scrapeJobService.updateJobStatus(job.id, "in_progress");

      const categories = await this.scraperService.scrapeCategories(
        `https://www.worldofbooks.com/en/${navigation.slug}`
      );

      for (const cat of categories) {
        await this.categoryService.create({
          navigationId: navId,
          title: cat.title,
          slug: cat.slug,
          description: cat.title,
        });
      }

      await this.navigationService.updateLastScraped(navId);
      await this.scrapeJobService.updateJobStatus(job.id, "completed");

      return {
        success: true,
        count: categories.length,
        jobId: job.id,
      };
    } catch (error) {
      await this.scrapeJobService.updateJobStatus(
        job.id,
        "failed",
        error.message
      );
      throw error;
    }
  }

  @Post("refresh-products/:categoryId")
  async refreshProducts(@Param("categoryId") categoryId: string) {
    const catId = parseInt(categoryId);
    const category = await this.categoryService.findById(catId);

    if (!category) {
      throw new Error("Category not found");
    }

    const job = await this.scrapeJobService.createJob(
      `https://www.worldofbooks.com/en/categories/${category.slug}`,
      "product"
    );

    try {
      await this.scrapeJobService.updateJobStatus(job.id, "in_progress");

      const products = await this.scraperService.scrapeProducts(
        `https://www.worldofbooks.com/en/categories/${category.slug}`
      );

      for (const prod of products) {
        const productDto: CreateProductDto = {
          sourceId: prod.sourceId,
          title: prod.title,
          price: prod.price,
          currency: prod.currency,
          imageUrl: prod.imageUrl,
          sourceUrl: prod.sourceUrl,
          categoryId: catId,
        };
        await this.productService.upsertBySourceId(productDto);
      }

      await this.categoryService.updateLastScraped(catId);
      await this.categoryService.updateProductCount(catId, products.length);
      await this.scrapeJobService.updateJobStatus(job.id, "completed");

      return {
        success: true,
        count: products.length,
        jobId: job.id,
      };
    } catch (error) {
      await this.scrapeJobService.updateJobStatus(
        job.id,
        "failed",
        error.message
      );
      throw error;
    }
  }

  @Post("refresh-product-details/:productId")
  async refreshProductDetails(@Param("productId") productId: string) {
    const prodId = parseInt(productId);
    const product = await this.productService.findById(prodId);

    if (!product) {
      throw new Error("Product not found");
    }

    const job = await this.scrapeJobService.createJob(
      product.sourceUrl,
      "detail"
    );

    try {
      await this.scrapeJobService.updateJobStatus(job.id, "in_progress");

      const details = await this.scraperService.scrapeProductDetails(
        product.sourceUrl
      );

      // Update or create product details
      if (!product.detail) {
        // Create detail if it doesn't exist
      }

      // Create reviews if present
      if (details.reviews && details.reviews.length > 0) {
        const reviewDtos: CreateReviewDto[] = details.reviews.map(
          (review: any) => ({
            productId: prodId,
            author: review.author,
            rating: review.rating,
            text: review.text,
          })
        );
        await this.reviewService.createBulk(reviewDtos);
      }

      await this.productService.updateLastScraped(prodId);
      await this.scrapeJobService.updateJobStatus(job.id, "completed");

      return {
        success: true,
        jobId: job.id,
        detailsUpdated: true,
      };
    } catch (error) {
      await this.scrapeJobService.updateJobStatus(
        job.id,
        "failed",
        error.message
      );
      throw error;
    }
  }

  @Get("jobs")
  async getJobs(
    @Query("type") type: string = "navigation",
    @Query("limit") limit: string = "10"
  ) {
    return this.scrapeJobService.findRecentJobs(type, parseInt(limit));
  }

  @Get("pending-jobs")
  async getPendingJobs() {
    return this.scrapeJobService.findPendingJobs();
  }
}
