# BookScope - Product Data Explorer

**A production-ready full-stack application for exploring millions of books from World of Books.**

A modern product exploration platform that lets users navigate from high-level headings → categories → products → product detail pages powered by live, on-demand scraping and intelligent caching.

## 🚀 Quick Start

**Get up and running in 5 minutes:**

```bash
# Option 1: Docker (Recommended)
docker-compose up -d
# Visit http://localhost:3000

# Option 2: Manual setup
# See QUICKSTART.md for detailed instructions
```

📖 [Full Quick Start Guide](QUICKSTART.md)

## Project Structure

```
BookScope/
├── frontend/              # Next.js + React + TypeScript
├── backend/               # NestJS + PostgreSQL + TypeORM
├── docs/                  # Complete documentation
│   ├── API.md            # REST API reference
│   ├── SCHEMA.md         # Database schema
│   ├── ARCHITECTURE.md   # System design
│   ├── DEPLOYMENT.md     # Deployment guide
│   └── seed.sql          # Sample data
├── docker-compose.yml     # Local dev environment
└── .github/workflows/ci.yml  # CI/CD pipeline
```

## 🎯 Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Data Fetching**: SWR (Stale-While-Revalidate)
- **HTTP Client**: Native Fetch API
- **Features**: 
  - Responsive design (mobile-first)
  - WCAG AA accessibility
  - Skeleton loading states
  - Dark mode support

### Backend
- **Framework**: NestJS 10
- **Language**: TypeScript 5
- **Database**: PostgreSQL 15
- **ORM**: TypeORM 0.3
- **Web Scraping**: Crawlee + Playwright
- **Features**:
  - RESTful API design
  - DTO validation with class-validator
  - Global error handling
  - Rate limiting & caching
  - Job queue for scraping
  - Comprehensive logging

### DevOps
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (Frontend), Render/Railway (Backend)
- **Database**: PostgreSQL (cloud-managed)

## ✨ Features

### Core Features
- ✅ Browse navigation headings (5+ top categories)
- ✅ Explore categories and subcategories
- ✅ Product grid with pagination (12 items/page)
- ✅ Product detail pages with metadata
- ✅ User reviews and ratings
- ✅ On-demand scrape refresh
- ✅ Data caching with 24-hour TTL
- ✅ Responsive design (desktop & mobile)
- ✅ WCAG AA accessibility compliance
- ✅ Client-side browsing history

### Data Management
- ✅ PostgreSQL relational database
- ✅ Normalized schema (3NF)
- ✅ Foreign key relationships
- ✅ Unique constraints & indexes
- ✅ Automatic timestamp tracking

### Scraping & Caching
- ✅ Crawlee + Playwright for headless browsing
- ✅ Rate limiting (1 req/sec to external sites)
- ✅ Deduplication on source_id
- ✅ Exponential backoff for retries
- ✅ Cache-first strategy
- ✅ Manual refresh endpoints

### Engineering Quality
- ✅ Input validation (DTOs)
- ✅ Global error handling
- ✅ Structured logging
- ✅ TypeScript strict mode
- ✅ Environment variable management
- ✅ Unit & integration test setup

## 📊 Database Schema

8 carefully designed tables:

| Table | Purpose |
|-------|---------|
| `navigations` | Top-level headings |
| `categories` | Hierarchical categories |
| `products` | Product listings |
| `product_details` | Extended metadata |
| `reviews` | User reviews & ratings |
| `scrape_jobs` | Job tracking |
| `view_history` | User analytics |

📖 [Full Schema Documentation](docs/SCHEMA.md)

## 🔌 API Endpoints

### Navigations
- `GET /api/navigations` - List all navigations
- `GET /api/navigations/:slug` - Get by slug

### Categories
- `GET /api/categories` - List categories
- `GET /api/categories/:id` - Get by ID

### Products
- `GET /api/products` - List products (paginated)
- `GET /api/products/:id` - Get by ID

### Scraper (On-Demand)
- `POST /api/scraper/refresh-navigations` - Refresh headings
- `POST /api/scraper/refresh-categories/:id` - Refresh categories
- `POST /api/scraper/refresh-products/:id` - Refresh products

📖 [Complete API Documentation](docs/API.md)

## 🚀 Deployment

### Frontend (Vercel)
```bash
vercel deploy
```

### Backend (Render/Railway)
- Connect GitHub repository
- Select `backend` folder
- Configure PostgreSQL
- Auto-deploys on push

📖 [Detailed Deployment Guide](docs/DEPLOYMENT.md)

## 🔧 Development

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose (optional)

### Setup
```bash
# Install frontend
cd frontend && npm install

# Install backend
cd backend && npm install

# Configure .env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# Create database
createdb bookscope

# Run migrations
cd backend && npm run db:migrate

# Start services
# Terminal 1: cd backend && npm run start:dev
# Terminal 2: cd frontend && npm run dev
```

### Testing
```bash
# Run tests
npm run test

# Watch mode
npm run test:watch

# Coverage
npm run test:cov
```

### Linting
```bash
npm run lint
```

## 📈 Performance

- **Frontend**: Code splitting, image optimization, SWR caching
- **Backend**: Database indexes, query optimization, pagination
- **Database**: Optimized queries, proper indexing, connection pooling
- **Scraping**: Rate limiting (1 req/sec), caching, deduplication

## 🔒 Security

- Input validation with DTOs
- CORS protection
- Environment variable management
- No secrets in code
- Global error handling
- SQL injection protection (TypeORM)

## 🎨 UX/Accessibility

- Responsive design (mobile-first)
- Semantic HTML
- Keyboard navigation
- ARIA labels
- Loading skeletons
- Proper color contrast
- Focus states

## 📚 Documentation

- [Quick Start Guide](QUICKSTART.md) - Get running in 5 minutes
- [API Documentation](docs/API.md) - REST endpoint reference
- [Database Schema](docs/SCHEMA.md) - Complete schema details
- [Architecture Overview](docs/ARCHITECTURE.md) - System design
- [Deployment Guide](docs/DEPLOYMENT.md) - Production setup
- [Frontend README](frontend/README.md) - Frontend details
- [Backend README](backend/README.md) - Backend details

## 📊 Project Stats

- **Frontend Files**: 10+ components, pages, and utilities
- **Backend Files**: 20+ controllers, services, and entities
- **Database Tables**: 8 with proper relationships
- **API Endpoints**: 15+ RESTful endpoints
- **Documentation**: 4 comprehensive guides
- **Test Setup**: Jest configured for unit/integration tests
- **CI/CD**: GitHub Actions workflow included

## 🚀 Future Improvements

- Search & advanced filtering
- Machine learning recommendations
- User authentication & accounts
- Analytics dashboard
- GraphQL API alternative
- Full-text search (Elasticsearch)
- Redis caching layer
- Serverless scraping functions

## 📝 License

MIT - See LICENSE file for details

## 🤝 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure tests pass
5. Submit a pull request

## 📞 Support

- 📖 See [QUICKSTART.md](QUICKSTART.md) for common tasks
- 📚 Check [docs/](docs/) folder for detailed guides
- 🐛 Report issues on GitHub
- 💬 Discuss in GitHub Discussions

## 🎓 Learning Resources

This project demonstrates:
- Full-stack TypeScript development
- Modern React patterns (Server Components, Client Components)
- NestJS architecture and dependency injection
- PostgreSQL relational design
- Web scraping best practices
- Docker and containerization
- CI/CD with GitHub Actions
- RESTful API design
- Production-ready code structure

## Features

### Core Features
- ✅ Navigation heading browsing from World of Books
- ✅ Category and subcategory drilldown
- ✅ Product grid with pagination
- ✅ Product detail pages with reviews and ratings
- ✅ Responsive design (desktop & mobile)
- ✅ WCAG AA accessibility compliance
- ✅ Client-side browsing history persistence
- ✅ On-demand scraping with caching

### Data Persistence
- User navigation history stored in browser IndexedDB
- Browsing sessions synced to backend
- Scraped data cached in PostgreSQL with TTL

### Ethical Scraping
- Rate limiting and delays between requests
- robots.txt compliance
- Deduplication to avoid duplicate scrapes
- Exponential backoff for retries
- Cache-first strategy to minimize scraping frequency

## Architecture

### Database Schema
- `navigation` - Top-level navigation headings
- `category` - Categories and subcategories
- `product` - Product listings with metadata
- `product_detail` - Detailed product information
- `review` - User reviews and ratings
- `scrape_job` - Tracking scraping operations
- `view_history` - User browsing history

### API Flow
1. Frontend requests headings/categories/products
2. Backend checks cache in PostgreSQL
3. If cache expired or missing, triggers on-demand scrape
4. Scraper fetches from World of Books with rate limiting
5. Results stored in DB with timestamp
6. Cached data returned to frontend

## Deployment

### Frontend (Vercel)
```bash
vercel deploy
```

### Backend (Render/Railway)
Deploy the `backend/` folder with PostgreSQL addon

## Environment Variables

Create `.env` files in both frontend and backend folders. See `.env.example` files for required variables.

## Documentation

- [Backend API Documentation](./backend/README.md)
- [Frontend Setup](./frontend/README.md)
- [Database Schema](./docs/SCHEMA.md)
- [Scraping Strategy](./docs/SCRAPING.md)

## Testing

```bash
# Frontend tests
cd frontend && npm run test

# Backend tests
cd backend && npm run test
```

## CI/CD

GitHub Actions workflows included for:
- Linting and formatting
- Running tests
- Building artifacts

See `.github/workflows/` for configuration.

## Contributing

Please ensure code passes linting and tests before committing:

```bash
npm run lint
npm run test
```

## License

MIT
