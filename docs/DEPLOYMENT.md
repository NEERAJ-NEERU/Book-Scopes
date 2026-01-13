# Deployment Guide

This guide covers deploying BookScope to production environments.

## Prerequisites

- GitHub account with the project repository
- Vercel account (for frontend) or Render/Railway account (for backend)
- PostgreSQL database (managed service or self-hosted)
- Domain name (optional, for custom domain)

## Frontend Deployment (Vercel)

Vercel is the easiest way to deploy Next.js applications.

### Steps

1. **Connect to GitHub**

   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the `frontend` folder as root directory

2. **Configure Environment Variables**

   In Vercel project settings, add:

   ```
   NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
   ```

3. **Deploy**

   - Click "Deploy"
   - Vercel will automatically build and deploy on git push

4. **Custom Domain (Optional)**

   - In project settings, add your domain
   - Update DNS records as instructed

**Live URL:** `https://bookscope.vercel.app` (or your custom domain)

## Backend Deployment

### Option 1: Render

1. **Create PostgreSQL Database**

   - Go to [render.com](https://render.com)
   - Create new PostgreSQL database
   - Save connection details

2. **Deploy Backend**

   - Click "New+"
   - Select "Web Service"
   - Connect your GitHub repository
   - Set root directory to `backend`

3. **Configure Environment Variables**

   ```
   NODE_ENV=production
   DB_HOST=your-render-postgres-host
   DB_PORT=5432
   DB_USER=your-user
   DB_PASSWORD=your-password
   DB_NAME=bookscope
   PORT=3001
   CORS_ORIGIN=https://your-frontend-domain.com
   ```

4. **Deploy**

   - Click "Create Web Service"
   - Render will build and deploy automatically

**API URL:** `https://your-api.onrender.com/api`

### Option 2: Railway

1. **Create PostgreSQL Plugin**

   - Go to [railway.app](https://railway.app)
   - Create new project
   - Add PostgreSQL plugin
   - Get connection details from plugin settings

2. **Deploy Backend**

   - Connect GitHub repository
   - Select `backend` folder
   - Railway automatically detects Node.js

3. **Configure Environment Variables**

   Same as Render above

4. **Deploy**

   - Railway deploys automatically on push

### Option 3: Fly.io

1. **Install Fly CLI**

   ```bash
   curl -L https://fly.io/install.sh | sh
   ```

2. **Create PostgreSQL Database**

   ```bash
   flyctl postgres create
   ```

3. **Deploy Backend**

   ```bash
   cd backend
   flyctl launch
   # Follow prompts
   flyctl deploy
   ```

## Database Setup

### Cloud PostgreSQL Services

**Recommended options:**

- **Render PostgreSQL**: Free tier available, integrated
- **Railway PostgreSQL**: Free tier available, integrated
- **AWS RDS**: Scalable, production-ready
- **Heroku Postgres**: Reliable, easy setup
- **Neon**: Serverless PostgreSQL, generous free tier

### Connection String Format

```
postgresql://user:password@host:port/database
```

Example:
```
postgresql://postgres:mypass@localhost:5432/bookscope
```

## CI/CD Pipeline

GitHub Actions automatically runs tests and builds on push.

### Deployment Workflow

1. Push to `main` branch
2. GitHub Actions runs tests
3. On success, deploy to Render/Railway automatically

### Manual Deployment

```bash
# Frontend
cd frontend
vercel deploy

# Backend
cd backend
fly deploy  # or manual deploy via Render/Railway dashboard
```

## Monitoring & Logging

### Vercel

- Logs available in project dashboard
- Real-time monitoring included
- Error tracking with Sentry (optional)

### Render/Railway

- Real-time logs in dashboard
- Metrics and uptime monitoring
- Email alerts on deployment failures

### Application Logging

Backend logs to console and optionally to external service:

```bash
# Enable Winston logging in production
NODE_ENV=production npm run start:prod
```

## Database Migrations

After deploying, run migrations:

```bash
# Manually via SSH
flyctl ssh console
npm run db:migrate

# Or via Render shell
render-sh
npm run db:migrate
```

## Environment Variables Checklist

**Frontend (.env.local or Vercel):**

- [ ] `NEXT_PUBLIC_API_URL` - Backend API URL

**Backend (.env or platform):**

- [ ] `NODE_ENV=production`
- [ ] `DB_HOST` - PostgreSQL host
- [ ] `DB_PORT` - PostgreSQL port (5432)
- [ ] `DB_USER` - PostgreSQL username
- [ ] `DB_PASSWORD` - PostgreSQL password
- [ ] `DB_NAME` - Database name
- [ ] `PORT=3001`
- [ ] `CORS_ORIGIN` - Frontend domain

## Troubleshooting

### Database Connection Errors

```bash
# Test connection
psql postgresql://user:pass@host:port/database

# Check logs for connection string issues
```

### CORS Errors

- Ensure `CORS_ORIGIN` matches frontend domain
- Must include protocol: `https://example.com`

### Build Failures

- Check logs in deployment platform
- Ensure `package.json` scripts match platform build command
- Verify Node version (18+ required)

### Scraper Not Working

- Check World of Books availability
- Verify Playwright chromium installation
- Check rate limiting in logs

## Scaling

### Frontend

Vercel automatically scales - no action needed.

### Backend

**Increase resources on Render/Railway:**

1. Go to service settings
2. Upgrade plan (more CPU/RAM)
3. Scale to multiple instances

### Database

```sql
-- Add indexes for better performance
CREATE INDEX idx_products_source_id ON products(source_id);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_reviews_product_id ON reviews(product_id);
```

## Backup Strategy

**Database Backups:**

- Render: Automatic daily backups (free tier: 7 days)
- Railway: Manual backups recommended
- AWS RDS: Automated backups with point-in-time recovery

**Configuration Backup:**

```bash
# Backup environment variables
env > .env.backup
git add .env.backup.example
```

## Security Checklist

- [ ] Environment variables not committed to git
- [ ] `.env.example` file included (without secrets)
- [ ] CORS restricted to frontend domain
- [ ] Database password is strong
- [ ] HTTPS enforced on both frontend and backend
- [ ] API keys/secrets stored in platform settings, not code
- [ ] Regular dependency updates (`npm audit`)

## Performance Tips

1. **Frontend**
   - Enable image optimization
   - Use CDN (Vercel provides)
   - Minify and bundle
   - Cache headers configured

2. **Backend**
   - Add database connection pooling
   - Use Redis for caching (optional)
   - Implement rate limiting
   - Monitor slow queries

3. **Database**
   - Add indexes on frequently queried columns
   - Regular VACUUM/ANALYZE (PostgreSQL)
   - Monitor disk space

## Post-Deployment

1. **Test live site**
   - Frontend loads
   - API responds
   - Scraper works
   - Database accessible

2. **Set up monitoring**
   - Uptime checks
   - Error tracking (Sentry optional)
   - Performance monitoring

3. **Document URLs**
   - Frontend: https://...
   - API: https://...
   - Admin: (if applicable)

## Rollback Plan

If issues occur in production:

1. **Frontend**: Vercel allows easy rollback to previous deployment
2. **Backend**: Use git to revert, re-deploy
3. **Database**: Restore from backup if data corruption

## Support

For deployment issues:

1. Check platform documentation
2. Review application logs
3. Open GitHub issue with error details
4. Check World of Books availability for scraper issues
