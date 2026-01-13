# Database Schema

This document describes the PostgreSQL database schema for BookScope.

## Entity Relationship Diagram

```
Navigation (1) ──────────── (Many) Category
                                        │
                                        ├─ (Self-Referential: Parent-Child)
                                        │
                                        └──── (Many) Product
                                                     │
                                                     ├──── (1) ProductDetail
                                                     │
                                                     └──── (Many) Review

ScrapeJob (tracks scraping operations)
ViewHistory (tracks user browsing)
```

## Tables

### `navigations`

Top-level navigation headings from World of Books homepage.

```sql
CREATE TABLE navigations (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  last_scraped_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_navigations_slug ON navigations(slug);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| title | VARCHAR(255) | No | Display name (e.g., "Books", "Children's Books") |
| slug | VARCHAR(255) | No | URL-friendly slug (e.g., "books") |
| last_scraped_at | TIMESTAMPTZ | Yes | Timestamp of last scrape |
| created_at | TIMESTAMPTZ | No | Record creation timestamp |
| updated_at | TIMESTAMPTZ | No | Last update timestamp |

---

### `categories`

Categories and subcategories under each navigation.

```sql
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  navigation_id INTEGER NOT NULL REFERENCES navigations(id),
  parent_id INTEGER REFERENCES categories(id),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  product_count INTEGER DEFAULT 0,
  description TEXT,
  last_scraped_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (navigation_id, slug)
);

CREATE INDEX idx_categories_navigation_id ON categories(navigation_id);
CREATE INDEX idx_categories_parent_id ON categories(parent_id);
CREATE INDEX idx_categories_last_scraped ON categories(last_scraped_at);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| navigation_id | INTEGER | No | Reference to parent navigation |
| parent_id | INTEGER | Yes | Reference to parent category (for subcategories) |
| title | VARCHAR(255) | No | Category name |
| slug | VARCHAR(255) | No | URL-friendly slug |
| product_count | INTEGER | Yes | Count of products in category |
| description | TEXT | Yes | Category description |
| last_scraped_at | TIMESTAMPTZ | Yes | Last scrape timestamp |
| created_at | TIMESTAMPTZ | No | Creation timestamp |
| updated_at | TIMESTAMPTZ | No | Update timestamp |

---

### `products`

Product listings from World of Books.

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  source_id VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  price VARCHAR(50),
  currency VARCHAR(10) DEFAULT 'GBP',
  image_url TEXT,
  source_url TEXT NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  last_scraped_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_source_id ON products(source_id);
CREATE INDEX idx_products_source_url ON products(source_url);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_last_scraped ON products(last_scraped_at);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| source_id | VARCHAR(255) | No | Unique ID from World of Books |
| title | VARCHAR(255) | No | Product title |
| price | VARCHAR(50) | Yes | Product price |
| currency | VARCHAR(10) | No | Currency code (default: GBP) |
| image_url | TEXT | Yes | Product image URL |
| source_url | TEXT | No | URL to product on World of Books |
| category_id | INTEGER | Yes | Reference to category |
| last_scraped_at | TIMESTAMPTZ | Yes | Last scrape timestamp |
| created_at | TIMESTAMPTZ | No | Creation timestamp |
| updated_at | TIMESTAMPTZ | No | Update timestamp |

---

### `product_details`

Extended product information scraped from detail pages.

```sql
CREATE TABLE product_details (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL UNIQUE REFERENCES products(id) ON DELETE CASCADE,
  description TEXT,
  author VARCHAR(255),
  publisher VARCHAR(255),
  publication_date VARCHAR(50),
  isbn VARCHAR(50),
  isbn13 VARCHAR(50),
  pages INTEGER DEFAULT 0,
  language VARCHAR(50),
  ratings_avg DECIMAL(3,2) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  specs JSONB,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_product_details_product_id ON product_details(product_id);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| product_id | INTEGER | No | Reference to product (unique) |
| description | TEXT | Yes | Full product description |
| author | VARCHAR(255) | Yes | Author name |
| publisher | VARCHAR(255) | Yes | Publisher name |
| publication_date | VARCHAR(50) | Yes | Publication date |
| isbn | VARCHAR(50) | Yes | ISBN-10 |
| isbn13 | VARCHAR(50) | Yes | ISBN-13 |
| pages | INTEGER | Yes | Number of pages |
| language | VARCHAR(50) | Yes | Language of publication |
| ratings_avg | DECIMAL(3,2) | No | Average rating (0-5) |
| reviews_count | INTEGER | No | Number of reviews |
| specs | JSONB | Yes | Additional specs as JSON |
| created_at | TIMESTAMPTZ | No | Creation timestamp |
| updated_at | TIMESTAMPTZ | No | Update timestamp |

---

### `reviews`

Product reviews and ratings.

```sql
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  product_detail_id INTEGER REFERENCES product_details(id) ON DELETE CASCADE,
  author VARCHAR(255),
  rating DECIMAL(3,2) DEFAULT 0,
  text TEXT,
  helpful INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_reviews_product_detail_id ON reviews(product_detail_id);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| product_id | INTEGER | No | Reference to product |
| product_detail_id | INTEGER | Yes | Reference to product detail |
| author | VARCHAR(255) | Yes | Review author name |
| rating | DECIMAL(3,2) | Yes | Star rating (0-5) |
| text | TEXT | Yes | Review text |
| helpful | INTEGER | Yes | Helpful votes count |
| created_at | TIMESTAMPTZ | No | Review creation timestamp |

---

### `scrape_jobs`

Tracks web scraping operations for monitoring and debugging.

```sql
CREATE TABLE scrape_jobs (
  id SERIAL PRIMARY KEY,
  target_url VARCHAR(500) NOT NULL,
  target_type VARCHAR(50) DEFAULT 'navigation',
  status VARCHAR(50) DEFAULT 'pending',
  retry_count INTEGER DEFAULT 0,
  error_log TEXT,
  started_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  finished_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_scrape_jobs_status ON scrape_jobs(status);
CREATE INDEX idx_scrape_jobs_target_type ON scrape_jobs(target_type, created_at);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| target_url | VARCHAR(500) | No | URL being scraped |
| target_type | VARCHAR(50) | No | Type (navigation, category, product, detail) |
| status | VARCHAR(50) | No | Status (pending, in_progress, completed, failed, cached) |
| retry_count | INTEGER | No | Number of retry attempts |
| error_log | TEXT | Yes | Error message if failed |
| started_at | TIMESTAMPTZ | No | Job start time |
| finished_at | TIMESTAMPTZ | Yes | Job completion time |
| updated_at | TIMESTAMPTZ | No | Last update time |

---

### `view_history`

Tracks user browsing history for analytics and UX.

```sql
CREATE TABLE view_history (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255),
  session_id VARCHAR(255) NOT NULL,
  path_json TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_view_history_session_id ON view_history(session_id, created_at);
CREATE INDEX idx_view_history_user_id ON view_history(user_id);
```

**Fields:**

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | SERIAL | No | Primary key |
| user_id | VARCHAR(255) | Yes | User ID (if tracked) |
| session_id | VARCHAR(255) | No | Browser session ID |
| path_json | TEXT | No | JSON array of visited paths |
| created_at | TIMESTAMPTZ | No | Record timestamp |

---

## Constraints & Indexing

### Primary Keys
- All tables have a SERIAL PRIMARY KEY

### Foreign Keys
- `categories.navigation_id` → `navigations.id`
- `categories.parent_id` → `categories.id` (self-referential)
- `products.category_id` → `categories.id`
- `product_details.product_id` → `products.id` (UNIQUE, 1:1)
- `reviews.product_id` → `products.id`
- `reviews.product_detail_id` → `product_details.id`

### Unique Constraints
- `navigations.slug` - unique navigation slug
- `categories (navigation_id, slug)` - unique per navigation
- `products.source_id` - prevents duplicate products
- `product_details.product_id` - one detail per product

### Indexes (for Performance)
- All foreign keys indexed automatically
- `products.source_id` - for deduplication
- `products.last_scraped_at` - for cache expiry queries
- `scrape_jobs.status` - for job queue processing
- `view_history.session_id` - for user session tracking

---

## Sample Data

### Navigation
```sql
INSERT INTO navigations (title, slug)
VALUES ('Books', 'books');
```

### Category
```sql
INSERT INTO categories (navigation_id, title, slug)
VALUES (1, 'Fiction', 'fiction');
```

### Product
```sql
INSERT INTO products (source_id, title, price, currency, source_url, category_id)
VALUES (
  'wob_123',
  'The Great Gatsby',
  '8.99',
  'GBP',
  'https://worldofbooks.com/...',
  1
);
```

### Product Detail
```sql
INSERT INTO product_details (product_id, description, author, publisher)
VALUES (1, 'A novel of wealth...', 'F. Scott Fitzgerald', 'Scribner');
```

### Review
```sql
INSERT INTO reviews (product_id, author, rating, text)
VALUES (1, 'John Doe', 4.5, 'Excellent classic!');
```

---

## Maintenance

### Regular Tasks

**Weekly:**
```sql
-- Analyze query performance
ANALYZE;

-- Check for missing indexes
SELECT * FROM pg_stat_user_indexes;
```

**Monthly:**
```sql
-- Vacuum to reclaim space
VACUUM ANALYZE;

-- Check slow queries
SELECT * FROM pg_stat_statements ORDER BY mean_time DESC;
```

---

## Migration Strategy

### Creating New Tables
1. Write migration script
2. Test in development
3. Run migration in staging
4. Apply to production
5. Verify data integrity

### Schema Changes
1. Add column as nullable first
2. Backfill with data
3. Add NOT NULL constraint
4. Handle dependent queries

---

## Backup & Recovery

### Backup Command
```bash
pg_dump bookscope > bookscope_backup.sql
```

### Restore Command
```bash
psql bookscope < bookscope_backup.sql
```

---

## Performance Tips

1. **Indexing**: All foreign keys and frequently searched columns should be indexed
2. **Partitioning**: For large tables (>10M rows), consider partitioning by date
3. **Connection Pooling**: Use PgBouncer in production
4. **Stats**: Update table statistics regularly with `ANALYZE`
