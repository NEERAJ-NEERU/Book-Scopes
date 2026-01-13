# BookScope Backend

NestJS REST API for the BookScope product data explorer.

## Features

- ✅ REST API with TypeScript
- ✅ PostgreSQL database with TypeORM
- ✅ Crawlee + Playwright web scraping
- ✅ Rate limiting and caching
- ✅ Robust error handling
- ✅ Job queue for scraping operations
- ✅ Comprehensive logging

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=bookscope
PORT=3001
CORS_ORIGIN=http://localhost:3000
```

### 3. Database Setup

Ensure PostgreSQL is running. The app will auto-create tables on first run.

### 4. Start Development Server

```bash
npm run start:dev
```

Backend will be available at `http://localhost:3001`

## API Endpoints

### Navigations

- `GET /api/navigations` - List all navigations
- `GET /api/navigations/:slug` - Get navigation by slug
- `POST /api/navigations` - Create navigation

### Categories

- `GET /api/categories` - List categories
- `GET /api/categories?navigationId=1` - Filter by navigation
- `GET /api/categories/:id` - Get category by ID

### Products

- `GET /api/products` - List products (paginated)
- `GET /api/products?categoryId=1&limit=12&page=1` - Filter products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/source/:sourceId` - Get by source ID

### Reviews

- `GET /api/reviews/product/:productId` - List reviews for product
- `POST /api/reviews` - Create review
- `POST /api/reviews/bulk` - Create multiple reviews

### Scraper (On-Demand)

- `POST /api/scraper/refresh-navigations` - Refresh navigation headings
- `POST /api/scraper/refresh-categories/:navigationId` - Refresh categories
- `POST /api/scraper/refresh-products/:categoryId` - Refresh products
- `POST /api/scraper/refresh-product-details/:productId` - Refresh details
- `GET /api/scraper/jobs` - List scrape jobs
- `GET /api/scraper/pending-jobs` - List pending jobs

## Database Schema

```
navigations
├── id (PK)
├── title
├── slug (UNIQUE)
├── lastScrapedAt
└── createdAt

categories
├── id (PK)
├── navigationId (FK)
├── parentId (FK, nullable)
├── title
├── slug
├── productCount
├── lastScrapedAt
└── createdAt

products
├── id (PK)
├── sourceId (UNIQUE)
├── title
├── price
├── currency
├── imageUrl
├── sourceUrl
├── categoryId (FK)
├── lastScrapedAt
└── createdAt

product_details
├── id (PK)
├── productId (FK)
├── description
├── author
├── publisher
├── publicationDate
├── isbn
├── ratingsAvg
├── reviewsCount
└── createdAt

reviews
├── id (PK)
├── productId (FK)
├── author
├── rating
├── text
├── createdAt
└── ...

scrape_jobs
├── id (PK)
├── targetUrl
├── targetType
├── status
├── retryCount
├── errorLog
├── startedAt
├── finishedAt
└── createdAt

view_history
├── id (PK)
├── userId (nullable)
├── sessionId
├── pathJson
└── createdAt
```

## Running Tests

```bash
npm run test
npm run test:watch
npm run test:cov
```

## Building for Production

```bash
npm run build
npm run start:prod
```

## Deployment

### Docker

```bash
docker build -t bookscope-api .
docker run -p 3001:3001 --env-file .env bookscope-api
```

### Render / Railway / Fly.io

Connect your GitHub repo and configure environment variables. The app will auto-build and deploy.

## Architecture

- **Controllers** - Handle HTTP requests/responses
- **Services** - Business logic and database operations
- **Entities** - TypeORM database models
- **DTOs** - Data transfer objects with validation
- **Modules** - Feature grouping (Navigation, Category, Product, etc.)
- **Scraper** - World of Books web scraping with Crawlee + Playwright

## Rate Limiting & Scraping Strategy

- 1-second delay between HTTP requests to World of Books
- Deduplication on sourceId to prevent duplicate products
- Cache-first approach: check DB before scraping
- Exponential backoff for failed requests (up to 3 retries)
- TTL on cached data (default 24 hours)

## Contributing

Ensure code passes linting and tests:

```bash
npm run lint
npm run test
```

## License

MIT
