# Quick Start Guide

Get BookScope running locally in 5 minutes!

## Prerequisites

- **Node.js 18+** - [Download](https://nodejs.org/)
- **PostgreSQL 14+** - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)

## Option 1: Docker Compose (Recommended)

The easiest way to run everything locally with one command.

### 1. Clone and Setup

```bash
cd c:\Users\mr\OneDrive\Attachments\Desktop\BookScope
git clone <your-repo-url> . # or just cd if already there
```

### 2. Run with Docker

```bash
docker-compose up -d
```

This starts:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **PostgreSQL**: localhost:5432

### 3. Seed Database (Optional)

```bash
docker-compose exec backend npm run db:seed
# or manually run the seed SQL from docs/seed.sql
```

### 4. Visit the App

Open http://localhost:3000 in your browser!

### Stop Everything

```bash
docker-compose down
```

---

## Option 2: Manual Setup (Development)

For more control and debugging.

### Backend Setup

#### 1. Create Database

```bash
# Windows (PowerShell)
$env:PGPASSWORD = "postgres"
psql -U postgres -c "CREATE DATABASE bookscope;"

# macOS/Linux
createdb -U postgres bookscope
```

#### 2. Install & Run

```bash
cd backend

# Copy environment file
copy .env.example .env
# Edit .env with your database credentials

# Install dependencies
npm install

# Run migrations (creates tables)
npm run db:migrate

# Start development server
npm run start:dev
```

Backend runs on http://localhost:3001

#### 3. Test Backend

```bash
# List navigations
curl http://localhost:3001/api/navigations

# Seed sample data
npm run db:seed
```

### Frontend Setup

#### 1. Install & Run

```bash
cd frontend

# Copy environment file
copy .env.example .env.local

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on http://localhost:3000

#### 2. Open in Browser

http://localhost:3000

---

## Project Structure

```
BookScope/
├── frontend/           - Next.js React app
├── backend/            - NestJS API server
├── docs/               - Documentation
│   ├── API.md          - API reference
│   ├── SCHEMA.md       - Database schema
│   ├── ARCHITECTURE.md - System design
│   ├── DEPLOYMENT.md   - Deploy to production
│   └── seed.sql        - Sample data
├── docker-compose.yml  - Local dev setup
└── README.md           - Project overview
```

---

## Key Commands

### Frontend

```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run tests
```

### Backend

```bash
cd backend
npm run start:dev    # Start with hot reload
npm run build        # Build for production
npm run test         # Run tests
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed sample data
```

### Docker

```bash
docker-compose up -d        # Start all services
docker-compose down         # Stop all services
docker-compose logs -f      # View logs
docker-compose ps          # Check status
```

---

## Common Tasks

### Load Sample Data

```bash
# Option 1: Via Backend
cd backend
npm run db:seed

# Option 2: Via Docker
docker-compose exec backend npm run db:seed

# Option 3: Manually
psql -U postgres -d bookscope < docs/seed.sql
```

### View Database

```bash
# Connect to PostgreSQL
psql -U postgres -d bookscope

# List tables
\dt

# Query navigations
SELECT * FROM navigations;
\q
```

### Reset Everything

```bash
# Remove database
dropdb -U postgres bookscope

# Recreate and seed
createdb -U postgres bookscope
cd backend
npm run db:migrate
npm run db:seed
```

### Test Scraper

```bash
# Refresh navigations
curl -X POST http://localhost:3001/api/scraper/refresh-navigations

# Refresh categories
curl -X POST http://localhost:3001/api/scraper/refresh-categories/1

# View jobs
curl http://localhost:3001/api/scraper/jobs
```

---

## Troubleshooting

### "Cannot connect to database"

```bash
# Check PostgreSQL is running
psql -U postgres

# Check database exists
psql -U postgres -l | grep bookscope

# Check .env variables
cat backend/.env
```

### "Port 3000 already in use"

```bash
# Use different port
cd frontend
npm run dev -- -p 3001
```

### "Port 3001 already in use"

```bash
# Find and kill process
lsof -i :3001              # macOS/Linux
netstat -ano | grep 3001   # Windows
```

### Database migration failed

```bash
# Check migrations
cd backend
npm run typeorm migration:show -d src/database/database.config.ts

# Revert last migration
npm run typeorm migration:revert -d src/database/database.config.ts

# Run again
npm run db:migrate
```

### Frontend not connecting to backend

```bash
# Check API URL in frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Test API directly
curl http://localhost:3001/api/navigations
```

---

## Environment Variables

### Frontend (frontend/.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Backend (backend/.env)

```env
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=bookscope
PORT=3001
CORS_ORIGIN=http://localhost:3000
```

---

## Next Steps

1. ✅ Start the app locally (follow above)
2. 📚 Read the [API documentation](docs/API.md)
3. 🏗️  Review the [architecture](docs/ARCHITECTURE.md)
4. 🚀 Deploy to production (see [deployment guide](docs/DEPLOYMENT.md))
5. 💻 Start developing features

---

## Useful Links

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [API Documentation](docs/API.md)
- [Database Schema](docs/SCHEMA.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

---

## Need Help?

1. Check the troubleshooting section above
2. Review documentation in `/docs`
3. Check backend logs: `docker-compose logs backend`
4. Check frontend browser console
5. Open an issue on GitHub

---

## Development Tips

### Hot Reload

Both frontend and backend support hot reload in development:

```bash
# Frontend watches src files
npm run dev

# Backend watches src files
npm run start:dev
```

### Database Inspection

```bash
# Connect to database
psql -U postgres -d bookscope

# View schema
\d

# View specific table
\d products

# Exit
\q
```

### API Testing

```bash
# Using curl
curl http://localhost:3001/api/navigations
curl http://localhost:3001/api/products?limit=5

# Or use Postman: import docs/API.md
```

---

Happy coding! 🚀
