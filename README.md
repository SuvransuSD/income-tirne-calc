# Income Time Calculator

A Next.js application for calculating time required to earn money for specific goals, with Supabase database integration.

## Performance Optimizations

### Database Performance
- ✅ Added composite indexes for frequently queried fields
- ✅ Optimized Prisma queries with `select` to fetch only needed fields
- ✅ Implemented pagination for large datasets
- ✅ Connection pooling with PgBouncer via Supabase
- ✅ Optimized connection limits for serverless deployment

### Build Performance
- ✅ Fixed TypeScript configuration for faster builds
- ✅ Enabled Turbopack for faster development and builds
- ✅ Optimized Next.js configuration for Vercel deployment
- ✅ Added proper Prisma generation in build pipeline

## Deployment

### Vercel Deployment
1. Connect your repository to Vercel
2. Set environment variables:
   ```
   DATABASE_URL=your_supabase_connection_string_with_pooling
   DIRECT_URL=your_supabase_direct_connection_string
   PRISMA_GENERATE_SKIP_AUTOINSTALL=true
   ```
3. Deploy using the optimized build command: `npm run vercel-build`

### Environment Variables
- `DATABASE_URL`: Supabase connection string with PgBouncer pooling
- `DIRECT_URL`: Direct Supabase connection for migrations
- `PRISMA_GENERATE_SKIP_AUTOINSTALL`: Prevents duplicate Prisma generation

## Database Schema

The application uses PostgreSQL via Supabase with the following optimized indexes:

- **Users**: Indexed on email and createdAt
- **Goals**: Composite indexes on userId+deletedAt, userId, createdAt
- **Transactions**: Composite indexes on userId+date, userId+type, userId, date
- **Investments**: Composite indexes on userId+date, userId, date
- **StableExpenses**: Composite indexes on userId+createdAt, userId

## API Performance

### Optimizations Applied
- Query result limiting and pagination
- Selective field fetching with Prisma `select`
- Connection pooling optimization
- Performance monitoring utilities
- Simple caching layer for frequently accessed data

### API Endpoints
- `GET /api/user` - Fetch user profile with recent goals
- `GET /api/goals` - Fetch user goals with pagination
- `GET /api/transactions` - Fetch transactions with limit/offset
- `POST /api/goal` - Create new goal with time calculations

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate
```

## Performance Monitoring

The application includes built-in performance monitoring:
- Query execution time logging
- Slow query detection (>1000ms)
- Development-time database query logging
- Simple in-memory caching for API responses

## Troubleshooting

### Build Issues
- Ensure `PRISMA_GENERATE_SKIP_AUTOINSTALL=true` is set
- Run `npx prisma generate` before building
- Check that all TypeScript errors are resolved

### Database Issues
- Verify Supabase connection strings are correct
- Ensure connection pooling is enabled in DATABASE_URL
- Check that migrations are applied: `npm run db:migrate`

### Performance Issues
- Monitor slow queries in logs
- Check database indexes are properly created
- Verify connection pooling is working
- Use pagination for large datasets
