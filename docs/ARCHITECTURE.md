# Architecture Overview

## System Design

BookScope follows a **three-tier architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                        │
│  Next.js 15 + React 19 + TypeScript + Tailwind CSS         │
│  (SWR for data fetching, responsive, accessible)           │
└────────────────────────────┬────────────────────────────────┘
                             │
                    HTTP/REST (JSON)
                             │
┌────────────────────────────▼────────────────────────────────┐
│                      Backend API Layer                       │
│       NestJS + TypeORM + Express + TypeScript              │
│  (DTOs, Validation, Error Handling, Rate Limiting)          │
└────────────────────────────┬────────────────────────────────┘
                             │
                    Raw SQL (TypeORM)
                             │
┌────────────────────────────▼────────────────────────────────┐
│                     Data Layer                               │
│     PostgreSQL 15 (Relational Database)                     │
│  (Schema, Constraints, Indexes, Query Optimization)         │
└─────────────────────────────────────────────────────────────┘

Parallel: Web Scraper
┌─────────────────────────────────────────────────────────────┐
│  Crawlee + Playwright (Headless Browser)                    │
│  Rate Limiting (1 req/sec) → DB Persistence                │
│  Job Queue, Deduplication, Cache-First Strategy            │
└─────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
BookScope/
├── frontend/                    # Next.js React frontend
│   ├── src/
│   │   ├── app/                # App Router pages
│   │   │   ├── layout.tsx       # Root layout
│   │   │   ├── page.tsx         # Home/landing
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── categories/[slug]/  # Dynamic category pages
│   │   │   └── products/[id]/      # Dynamic product pages
│   │   ├── components/          # Reusable React components
│   │   │   ├── NavigationList.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   └── Skeleton.tsx
│   │   ├── lib/
│   │   │   └── fetcher.ts       # SWR fetcher utility
│   │   └── app/globals.css      # Global styles
│   ├── public/                  # Static assets
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── backend/                     # NestJS REST API
│   ├── src/
│   │   ├── main.ts              # Entry point
│   │   ├── app.module.ts        # Root module
│   │   ├── database/
│   │   │   ├── database.config.ts
│   │   │   └── entities/        # TypeORM entities
│   │   │       ├── navigation.entity.ts
│   │   │       ├── category.entity.ts
│   │   │       ├── product.entity.ts
│   │   │       ├── product-detail.entity.ts
│   │   │       ├── review.entity.ts
│   │   │       ├── scrape-job.entity.ts
│   │   │       └── view-history.entity.ts
│   │   ├── modules/
│   │   │   ├── navigation/      # Feature module
│   │   │   │   ├── navigation.controller.ts
│   │   │   │   ├── navigation.service.ts
│   │   │   │   ├── navigation.module.ts
│   │   │   │   └── dto/
│   │   │   ├── category/
│   │   │   ├── product/
│   │   │   ├── review/
│   │   │   └── scraper/         # Web scraping module
│   │   │       ├── scraper.controller.ts
│   │   │       ├── scraper.service.ts
│   │   │       ├── scrape-job.service.ts
│   │   │       └── scraper.module.ts
│   │   └── common/
│   │       └── filters/         # Global exception filter
│   ├── test/                    # Integration tests
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
│
├── docs/                        # Documentation
│   ├── API.md                   # API documentation
│   ├── SCHEMA.md                # Database schema
│   ├── DEPLOYMENT.md            # Deployment guide
│   └── ARCHITECTURE.md          # This file
│
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI/CD
│
├── docker-compose.yml           # Local development setup
├── .gitignore
└── README.md                    # Root README
```

## Module Architecture

### Frontend Modules

**Pages:**
- `/` - Home/landing page with navigation list
- `/categories/[slug]` - Category with product grid
- `/products/[id]` - Product detail page
- `/about` - About page
- `/contact` - Contact page

**Components:**
- `NavigationList` - Fetches and displays navigations (SWR)
- `ProductGrid` - Paginated product listing
- `Skeleton` - Loading placeholder

**Utilities:**
- `fetcher.ts` - SWR fetcher configuration
- `lib/` - Helper functions (future: auth, storage, etc.)

### Backend Modules

**Feature Modules** (Vertical Slices):

1. **NavigationModule**
   - Controller: HTTP endpoints for navigations
   - Service: Business logic
   - DTOs: Input/output validation
   - Entity: Database model

2. **CategoryModule**
   - Categories and subcategories
   - Hierarchical relationships
   - Product counting

3. **ProductModule**
   - Product listing and search
   - Pagination and filtering
   - Source deduplication

4. **ReviewModule**
   - Product reviews and ratings
   - Bulk operations
   - Rating aggregation

5. **ScraperModule**
   - Web scraping (Crawlee + Playwright)
   - Job queue tracking
   - Rate limiting and caching
   - On-demand refresh endpoints

**Cross-Cutting Concerns:**
- Global exception filter
- Validation pipe (DTOs)
- Logger (Winston)
- Database configuration

## Data Flow

### Reading Products

```
User Browser
    ↓
[GET /api/products?categoryId=1]
    ↓
ProductController
    ↓
ProductService.findAll()
    ↓
TypeORM QueryBuilder
    ↓
PostgreSQL
    ↓
Response → [Products Array]
    ↓
Frontend renders ProductGrid
```

### Scraping Products (On-Demand)

```
User clicks "Refresh"
    ↓
[POST /api/scraper/refresh-products/:categoryId]
    ↓
ScraperController
    ↓
ScraperService.scrapeProducts()
    ↓
Playwright + Crawlee (with rate limiting)
    ↓
ScraperService.parseProductsFromHtml()
    ↓
ProductService.upsertBySourceId() (dedup)
    ↓
PostgreSQL INSERT/UPDATE
    ↓
Response → {success: true, count: 150}
    ↓
Frontend refreshes ProductGrid
```

## Caching Strategy

### Database-Level Caching

**TTL (Time-To-Live):**
- Navigation data: 24 hours
- Categories: 24 hours
- Products: 24 hours
- Product details: 7 days

**Implementation:**
- Store `lastScrapedAt` timestamp
- Check in scraper: if `Date.now() - lastScrapedAt < TTL`, return cached
- Allow manual refresh via `/scraper/refresh-*` endpoints

### Frontend Caching (SWR)

```typescript
useSWR(url, fetcher, {
  revalidateOnFocus: false,        // Don't revalidate on focus
  dedupingInterval: 60000,          // Dedupe within 60 seconds
  focusThrottleInterval: 300000,    // Throttle focus checks
})
```

**Benefits:**
- Automatic stale-while-revalidate
- Background revalidation
- Optimistic UI updates possible
- Memory efficient

## Security Considerations

### Input Validation

```typescript
// DTOs with class-validator
export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsNumberString()
  @IsOptional()
  price?: string;
}

// Global validation pipe in main.ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  })
);
```

### CORS Protection

```typescript
app.enableCors({
  origin: process.env.CORS_ORIGIN,
  credentials: true,
});
```

### Environment Variables

- Never committed to git
- `.env.example` for reference
- Secrets stored in platform (Vercel, Render, etc.)

## Error Handling

### Backend

```typescript
// Global exception filter
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // Centralized error handling
    // Logs errors
    // Returns consistent error response
  }
}
```

### Frontend

```typescript
// Error fallback in components
{error && (
  <div className="text-red-600 bg-red-50 p-4 rounded">
    Failed to load products
  </div>
)}
```

## Performance Optimizations

### Frontend
1. **Code Splitting**: Next.js automatic per-route
2. **Image Optimization**: Next.js `Image` component with lazy loading
3. **Skeleton Screens**: Loading states improve perceived performance
4. **SWR Caching**: Reduces API calls
5. **Responsive Images**: Tailwind breakpoints

### Backend
1. **Database Indexing**: Foreign keys, sourceId, lastScrapedAt
2. **Query Optimization**: Efficient QueryBuilder usage
3. **Pagination**: Default limit of 12 items
4. **Rate Limiting**: 1 request/second to external sites
5. **Connection Pooling**: TypeORM default pool (pending for production)

### Database
1. **Indexes**: PK, FK, unique constraints
2. **Query Plans**: Analyzed with EXPLAIN
3. **Normalization**: 3NF design
4. **Partitioning**: Future optimization for 10M+ rows

## Scalability

### Horizontal Scaling

**Frontend:**
- Stateless → Multiple Vercel instances
- CDN caches static assets globally

**Backend:**
- Stateless → Multiple instances on Render/Railway
- Load balanced automatically

**Database:**
- Read replicas for read-heavy queries (future)
- Sharding by category_id for product table (future)

### Vertical Scaling

- Upgrade Node.js instance size
- Increase PostgreSQL CPU/RAM
- Add Redis cache layer (future)

## Testing Strategy

### Unit Tests

```typescript
// Service test
describe('ProductService', () => {
  it('should find products by category', async () => {
    // Test business logic in isolation
  });
});
```

### Integration Tests

```typescript
// API test
describe('ProductController', () => {
  it('should return paginated products', async () => {
    // Test full API flow
  });
});
```

### E2E Tests (Optional)

```typescript
// Browser automation tests
describe('Product Grid', () => {
  it('should display products and allow pagination', async () => {
    // Test frontend user flows
  });
});
```

## CI/CD Pipeline

```
Push to GitHub
    ↓
[GitHub Actions Triggered]
    ├─ Install dependencies
    ├─ Run linting (if configured)
    ├─ Run tests
    ├─ Build artifacts
    └─ Deploy (if main branch)
        ├─ Frontend → Vercel
        ├─ Backend → Render/Railway
        └─ Database → Migrations auto-run
```

## Monitoring & Observability

### Logging

**Backend (Winston):**
```typescript
logger.log('Product created', { productId: 1 });
logger.error('Scrape failed', error.message);
```

**Frontend (Browser Console):**
```typescript
console.error('API call failed:', error);
```

### Error Tracking (Optional)

- **Frontend**: Sentry integration
- **Backend**: Sentry or cloud logging

### Metrics (Future)

- Request latency
- Error rate
- Scrape success rate
- Database query performance

## Disaster Recovery

### Backup Strategy

1. **Database Backups**
   - Automated daily (cloud provider)
   - Point-in-time recovery available
   - Test restore process monthly

2. **Code Backup**
   - GitHub is source of truth
   - Push frequently
   - Tags for releases

3. **Configuration Backup**
   - Document in `.env.example`
   - Secrets in platform settings
   - IaC with docker-compose.yml

### Recovery Time Objectives (RTO)

- Frontend: < 5 minutes (redeploy from git)
- Backend: < 15 minutes (redeploy + migrations)
- Database: < 1 hour (restore from backup)

## Future Improvements

1. **Search & Filtering**
   - Full-text search with PostgreSQL
   - Advanced filters (price, rating, author)
   - Elasticsearch for scale

2. **Recommendations**
   - Collaborative filtering
   - Content-based similarity
   - Machine learning models

3. **User Accounts**
   - Authentication (JWT)
   - Wishlist/saved books
   - Personalized recommendations

4. **Analytics**
   - User behavior tracking
   - Product popularity
   - Search trends

5. **Performance**
   - Redis caching layer
   - GraphQL API alternative
   - Serverless functions for scraping

6. **Accessibility**
   - Screen reader testing
   - Keyboard navigation audit
   - WCAG AAA compliance

## Conclusion

BookScope's architecture prioritizes:

- **Scalability**: Stateless services, database indexing
- **Maintainability**: Modular code, clear separation of concerns
- **Reliability**: Error handling, validation, testing
- **Performance**: Caching, optimized queries, CDN
- **Security**: Input validation, CORS, environment variables
- **Accessibility**: Semantic HTML, responsive design, loading states

The design allows for easy extension and modification to meet evolving business requirements.
