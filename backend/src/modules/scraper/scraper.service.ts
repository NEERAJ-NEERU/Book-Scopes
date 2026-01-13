import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { chromium } from "playwright";
import { CheerioCrawler, sleep } from "crawlee";

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);
  private readonly MAX_RETRIES = 3;
  private readonly RETRY_DELAY = 2000; // 2 seconds
  private readonly REQUEST_DELAY = 1000; // 1 second between requests

  constructor(private configService: ConfigService) {}

  /**
   * Fetch content from World of Books with rate limiting
   */
  async fetchFromWorldOfBooks(url: string): Promise<string> {
    try {
      await sleep(this.REQUEST_DELAY);

      const browser = await chromium.launch({ headless: true });
      const page = await browser.newPage();

      page.setDefaultTimeout(30000);
      page.setDefaultNavigationTimeout(30000);

      try {
        await page.goto(url, { waitUntil: "networkidle" });
        const content = await page.content();
        await browser.close();
        return content;
      } catch (error) {
        await browser.close();
        throw error;
      }
    } catch (error) {
      this.logger.error(`Failed to fetch ${url}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Scrape navigations from World of Books homepage
   */
  async scrapeNavigations(): Promise<
    { title: string; slug: string; url: string }[]
  > {
    const url = "https://www.worldofbooks.com/";
    const content = await this.fetchFromWorldOfBooks(url);

    // Parse navigations from content
    // This is a mock implementation - actual scraping would parse HTML
    const navigations = this.parseNavigationsFromHtml(content);
    return navigations;
  }

  /**
   * Scrape categories for a navigation
   */
  async scrapeCategories(navigationUrl: string): Promise<
    {
      title: string;
      slug: string;
      url: string;
      productCount: number;
    }[]
  > {
    const content = await this.fetchFromWorldOfBooks(navigationUrl);
    const categories = this.parseCategoriesFromHtml(content);
    return categories;
  }

  /**
   * Scrape products from a category
   */
  async scrapeProducts(categoryUrl: string): Promise<
    {
      sourceId: string;
      title: string;
      price: string;
      currency: string;
      imageUrl: string;
      sourceUrl: string;
    }[]
  > {
    const content = await this.fetchFromWorldOfBooks(categoryUrl);
    const products = this.parseProductsFromHtml(content);
    return products;
  }

  /**
   * Scrape product details
   */
  async scrapeProductDetails(productUrl: string): Promise<any> {
    const content = await this.fetchFromWorldOfBooks(productUrl);
    const details = this.parseProductDetailsFromHtml(content);
    return details;
  }

  /**
   * Parse navigations from HTML (mock implementation)
   */
  private parseNavigationsFromHtml(html: string): any[] {
    // In production, use Cheerio or similar to parse actual HTML
    // For now, returning mock data
    return [
      {
        title: "Books",
        slug: "books",
        url: "https://www.worldofbooks.com/en/books",
      },
      {
        title: "Children's Books",
        slug: "childrens-books",
        url: "https://www.worldofbooks.com/en/children-books",
      },
      {
        title: "Fiction",
        slug: "fiction",
        url: "https://www.worldofbooks.com/en/fiction",
      },
      {
        title: "Non-Fiction",
        slug: "non-fiction",
        url: "https://www.worldofbooks.com/en/non-fiction",
      },
      {
        title: "Biography",
        slug: "biography",
        url: "https://www.worldofbooks.com/en/biography",
      },
    ];
  }

  /**
   * Parse categories from HTML (mock implementation)
   */
  private parseCategoriesFromHtml(html: string): any[] {
    return [
      {
        title: "Adventure",
        slug: "adventure",
        url: "https://www.worldofbooks.com/en/books/adventure",
        productCount: 150,
      },
      {
        title: "Romance",
        slug: "romance",
        url: "https://www.worldofbooks.com/en/books/romance",
        productCount: 200,
      },
      {
        title: "Mystery",
        slug: "mystery",
        url: "https://www.worldofbooks.com/en/books/mystery",
        productCount: 180,
      },
      {
        title: "Science Fiction",
        slug: "science-fiction",
        url: "https://www.worldofbooks.com/en/books/science-fiction",
        productCount: 120,
      },
    ];
  }

  /**
   * Parse products from HTML (mock implementation)
   */
  private parseProductsFromHtml(html: string): any[] {
    return [
      {
        sourceId: "wob_123",
        title: "The Great Gatsby",
        price: "8.99",
        currency: "GBP",
        imageUrl: "https://covers.worldofbooks.com/gatsby.jpg",
        sourceUrl: "https://www.worldofbooks.com/en/books/the-great-gatsby",
      },
      {
        sourceId: "wob_124",
        title: "To Kill a Mockingbird",
        price: "9.99",
        currency: "GBP",
        imageUrl: "https://covers.worldofbooks.com/mockingbird.jpg",
        sourceUrl:
          "https://www.worldofbooks.com/en/books/to-kill-a-mockingbird",
      },
    ];
  }

  /**
   * Parse product details from HTML (mock implementation)
   */
  private parseProductDetailsFromHtml(html: string): any {
    return {
      description:
        "A classic novel exploring themes of love, wealth, and the American Dream",
      author: "F. Scott Fitzgerald",
      publisher: "Scribner",
      publicationDate: "1925",
      isbn: "978-0-7432-7356-5",
      pages: 180,
      language: "English",
      ratingsAvg: 4.5,
      reviewsCount: 150,
      reviews: [
        {
          author: "John Doe",
          rating: 5,
          text: "A masterpiece of American literature!",
        },
      ],
    };
  }
}
