# API Documentation

## Overview

BookScope API provides RESTful endpoints for exploring products from World of Books. All responses are JSON-formatted.

## Base URL

```
http://localhost:3001/api
```

For production:
```
https://your-deployed-api.com/api
```

## Authentication

Currently, the API does not require authentication. In production, you may want to add API key authentication.

## Response Format

All responses follow a consistent JSON structure:

### Success Response (2xx)

```json
{
  "data": {
    // response data
  },
  "statusCode": 200,
  "message": "Success message"
}
```

### Error Response (4xx, 5xx)

```json
{
  "statusCode": 400,
  "message": "Error description",
  "timestamp": "2026-01-12T10:30:00.000Z"
}
```

## Endpoints

### Navigations

#### List All Navigations

```http
GET /api/navigations
```

**Response:**

```json
[
  {
    "id": 1,
    "title": "Books",
    "slug": "books",
    "lastScrapedAt": "2026-01-12T10:00:00Z",
    "createdAt": "2026-01-12T09:00:00Z",
    "updatedAt": "2026-01-12T10:00:00Z"
  }
]
```

#### Get Navigation by Slug

```http
GET /api/navigations/{slug}
```

**Parameters:**
- `slug` (string, required): Navigation slug

**Response:** Single navigation object

#### Create Navigation

```http
POST /api/navigations
```

**Body:**

```json
{
  "title": "New Category",
  "slug": "new-category"
}
```

**Response:** Created navigation object

### Categories

#### List Categories

```http
GET /api/categories
```

**Query Parameters:**
- `navigationId` (number, optional): Filter by navigation ID
- `parentId` (number, optional): Filter by parent category ID

**Response:**

```json
[
  {
    "id": 1,
    "navigationId": 1,
    "parentId": null,
    "title": "Fiction",
    "slug": "fiction",
    "productCount": 150,
    "description": "All fiction books",
    "lastScrapedAt": "2026-01-12T10:00:00Z",
    "createdAt": "2026-01-12T09:00:00Z",
    "updatedAt": "2026-01-12T10:00:00Z"
  }
]
```

#### Get Category by ID

```http
GET /api/categories/{id}
```

**Parameters:**
- `id` (number, required): Category ID

**Response:** Single category object with children and products

#### Create Category

```http
POST /api/categories
```

**Body:**

```json
{
  "navigationId": 1,
  "parentId": null,
  "title": "New Category",
  "slug": "new-category",
  "description": "Optional description"
}
```

### Products

#### List Products

```http
GET /api/products
```

**Query Parameters:**
- `categoryId` (number, optional): Filter by category
- `limit` (number, optional, default: 12): Items per page
- `page` (number, optional, default: 1): Page number
- `search` (string, optional): Search by title

**Response:**

```json
{
  "products": [
    {
      "id": 1,
      "sourceId": "wob_123",
      "title": "The Great Gatsby",
      "price": "8.99",
      "currency": "GBP",
      "imageUrl": "https://...",
      "sourceUrl": "https://worldofbooks.com/...",
      "categoryId": 1,
      "lastScrapedAt": "2026-01-12T10:00:00Z",
      "createdAt": "2026-01-12T09:00:00Z",
      "updatedAt": "2026-01-12T10:00:00Z"
    }
  ],
  "total": 1000,
  "page": 1,
  "limit": 12
}
```

#### Get Product by ID

```http
GET /api/products/{id}
```

**Response:** Single product object with details and reviews

#### Get Product by Source ID

```http
GET /api/products/source/{sourceId}
```

**Parameters:**
- `sourceId` (string, required): Source ID from World of Books

### Reviews

#### List Reviews for Product

```http
GET /api/reviews/product/{productId}
```

**Parameters:**
- `productId` (number, required): Product ID

**Response:**

```json
[
  {
    "id": 1,
    "productId": 1,
    "author": "John Doe",
    "rating": 4.5,
    "text": "Great book!",
    "helpful": 10,
    "createdAt": "2026-01-12T09:00:00Z"
  }
]
```

#### Create Review

```http
POST /api/reviews
```

**Body:**

```json
{
  "productId": 1,
  "author": "Jane Doe",
  "rating": 5,
  "text": "Amazing read!"
}
```

#### Bulk Create Reviews

```http
POST /api/reviews/bulk
```

**Body:**

```json
[
  {
    "productId": 1,
    "author": "User 1",
    "rating": 5,
    "text": "Great!"
  },
  {
    "productId": 2,
    "author": "User 2",
    "rating": 4,
    "text": "Good"
  }
]
```

### Scraper (On-Demand)

#### Refresh Navigations

```http
POST /api/scraper/refresh-navigations
```

**Response:**

```json
{
  "success": true,
  "count": 5,
  "jobId": 1
}
```

#### Refresh Categories

```http
POST /api/scraper/refresh-categories/{navigationId}
```

**Parameters:**
- `navigationId` (number, required): Navigation ID to refresh

**Response:** Job completion details

#### Refresh Products

```http
POST /api/scraper/refresh-products/{categoryId}
```

**Parameters:**
- `categoryId` (number, required): Category ID to refresh

**Response:** Job completion details

#### Refresh Product Details

```http
POST /api/scraper/refresh-product-details/{productId}
```

**Parameters:**
- `productId` (number, required): Product ID to refresh

**Response:** Job completion details

#### List Scrape Jobs

```http
GET /api/scraper/jobs
```

**Query Parameters:**
- `type` (string, optional, default: "navigation"): Job type
- `limit` (number, optional, default: 10): Number of jobs to return

**Response:**

```json
[
  {
    "id": 1,
    "targetUrl": "https://worldofbooks.com/",
    "targetType": "navigation",
    "status": "completed",
    "retryCount": 0,
    "errorLog": null,
    "startedAt": "2026-01-12T09:00:00Z",
    "finishedAt": "2026-01-12T09:05:00Z",
    "updatedAt": "2026-01-12T09:05:00Z"
  }
]
```

#### Get Pending Jobs

```http
GET /api/scraper/pending-jobs
```

**Response:** Array of pending scrape jobs

## Rate Limiting

- 1 request per second to World of Books (enforced by scraper)
- No rate limits on API endpoints themselves (in production, add rate limiting)

## Error Codes

| Code | Description |
|------|-------------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

## Caching

- Product data is cached for 24 hours by default
- Cache can be manually refreshed via scraper endpoints
- Check `lastScrapedAt` timestamp to see when data was last updated

## Pagination

List endpoints support pagination:

```
GET /api/products?page=2&limit=20
```

- `page`: 1-based page number
- `limit`: Items per page (default 12, max 100)

## Examples

### Get all products from a category

```bash
curl http://localhost:3001/api/products?categoryId=1&limit=20&page=1
```

### Search for a specific product

```bash
curl http://localhost:3001/api/products?search=gatsby
```

### Refresh a category's products

```bash
curl -X POST http://localhost:3001/api/scraper/refresh-products/1
```

### Get recent scrape jobs

```bash
curl http://localhost:3001/api/scraper/jobs?type=product&limit=5
```

## Support

For issues or questions, please open an issue on our GitHub repository.
