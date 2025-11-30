# Next.js Website Kit

A production-ready Next.js 16 starter kit with authentication, database abstraction, and comprehensive tooling. Built for scalability and developer experience.

## Features

### Authentication & Authorization
- JWT-based authentication with HTTP-only cookies
- User registration and login system
- Password hashing with bcrypt
- Admin panel with separate authentication
- Session management (7-day default, configurable)
- Protected routes and API endpoints

### Database
- PostgreSQL with automatic environment detection
- Vercel Postgres support for production
- Local development with standard pg library
- Database migration system
- Connection pooling and optimization
- Schema versioning

### Developer Experience
- Comprehensive testing with Vitest
- Pre-deploy validation (100+ checks)
- TypeScript strict mode
- ESLint configuration
- Auto-setup on `pnpm install`
- One-command deployment workflow

### UI/UX
- Tailwind CSS 4 with modern design system
- Radix UI components
- Responsive design patterns
- Dark mode ready (via next-themes)
- Framer Motion animations
- Accessible components

### Performance
- Optimized bundle size with tree-shaking
- Image optimization (AVIF/WebP)
- Parallel compilation (webpackBuildWorker)
- Server-side rendering
- Automatic code splitting
- Security headers

## Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm 10+
- PostgreSQL (optional, for user authentication)

### Installation

```bash
# Clone or download this kit
cd nextjs-website-kit

# Install dependencies (auto-configures environment)
pnpm install

# Start development server
pnpm run dev
```

The `pnpm install` command automatically:
1. Creates `.env.local` with secure JWT secret
2. Detects PostgreSQL and creates database
3. Initializes schema and creates test user
4. Falls back to admin-only mode if no PostgreSQL

### Test User
- Username: `user`
- Password: `12345678`

### Admin Panel
- URL: `/admin`
- Password: Check `ADMIN_PASSWORD` in `.env.local` (default: `admin123`)

## Project Structure

```
nextjs-website-kit/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # API routes
│   │   │   ├── auth/           # Authentication endpoints
│   │   │   ├── admin/          # Admin panel endpoints
│   │   │   ├── user/           # User management
│   │   │   └── upload/         # File upload
│   │   ├── login/              # Login page
│   │   ├── register/           # Registration page
│   │   ├── dashboard/          # User dashboard (example)
│   │   ├── admin/              # Admin panel (example)
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── ui/                 # Shadcn UI components
│   │   ├── features/           # Feature-specific components
│   │   │   ├── auth/           # Auth forms (Login, Register)
│   │   │   └── admin/          # Admin components
│   │   ├── layout/             # Layout components
│   │   └── shared/             # Shared/reusable components
│   ├── lib/
│   │   ├── auth/               # Authentication logic
│   │   │   ├── jwt.ts          # JWT operations
│   │   │   └── middleware.ts   # Auth middleware
│   │   ├── db/                 # Database layer
│   │   │   ├── client.ts       # DB connection wrapper
│   │   │   ├── schema.sql      # Database schema
│   │   │   └── migrations/     # Migration files
│   │   ├── users/              # User management
│   │   ├── api/                # API utilities
│   │   ├── utils/              # Helper functions
│   │   ├── validation/         # Input validation (Zod)
│   │   └── constants/          # App constants
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript type definitions
│   └── test/                   # Test setup and utilities
├── scripts/                    # Utility scripts
│   ├── postinstall.ts          # Auto-setup
│   ├── setup.ts                # Interactive setup
│   ├── db-migrate.ts           # Database migrations
│   ├── validate-comprehensive.ts # Full validation
│   └── ...
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── vitest.config.ts            # Test configuration
└── package.json                # Dependencies and scripts
```

## Essential Commands

### Development
```bash
pnpm run dev              # Start dev server
pnpm run build            # Production build
pnpm run start            # Start production server
pnpm run lint             # Run ESLint
```

### Database
```bash
pnpm run setup            # Interactive setup
pnpm run db:init          # Initialize database schema
pnpm run db:migrate       # Run migrations
pnpm run db:migrate:status # Check migration status
pnpm run db:migrate:rollback # Rollback last migration
pnpm run db:create-migration "name" # Create new migration
pnpm run create-test-user # Create test user
pnpm run hash-admin-password # Hash admin password
```

### Testing
```bash
pnpm test                 # Run tests in watch mode
pnpm test:run             # Run tests once
pnpm test:coverage        # Run with coverage
pnpm test:ui              # Open Vitest UI
```

### Deployment
```bash
pnpm run validate         # Comprehensive validation
pnpm run pre-deploy       # Tests + validation + build + commit
git push                  # Deploy to Vercel (after pre-deploy)
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

### Required
```env
# Admin panel password (not a user account)
ADMIN_PASSWORD=your_secure_password_here

# JWT secret (generate with: openssl rand -base64 32)
JWT_SECRET=your_jwt_secret_at_least_32_chars

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Optional (for user authentication)
```env
# PostgreSQL connection (enables multi-user mode)
POSTGRES_URL=postgres://user:password@host:port/database
POSTGRES_URL_NON_POOLING=postgres://user:password@host:port/database

# Session duration in seconds (default: 7 days)
SESSION_DURATION=604800
```

### Auto-configured by Vercel
```env
# Vercel Blob Storage (for file uploads)
BLOB_READ_WRITE_TOKEN=

# These are set automatically when you enable Vercel Postgres/Blob
```

## Authentication Systems

This kit has **two separate authentication systems**:

### 1. User Authentication (Multi-user)
- **Requires**: `POSTGRES_URL` environment variable
- **Features**: Registration, login, user accounts in database
- **Routes**: `/login`, `/register`, `/dashboard`
- **API**: `/api/auth/login`, `/api/auth/register`
- **Test user**: username=`user`, password=`12345678`

### 2. Admin Panel Authentication
- **Requires**: `ADMIN_PASSWORD` environment variable
- **Features**: Simple password-based access to admin panel
- **Routes**: `/admin`
- **API**: `/api/admin/*`
- **Note**: This is NOT a user account - it's a separate authentication system

## Database Architecture

### Connection Abstraction
The `db.query` wrapper automatically adapts to your environment:
- **Production (Vercel)**: Uses `@vercel/postgres` with WebSocket
- **Local Development**: Uses standard `pg` Pool with `POSTGRES_URL`

```typescript
import { db } from '@/lib/db/client';

// Template literal syntax (recommended)
const result = await db.query`SELECT * FROM users WHERE id = ${userId}`;

// Array syntax also supported
const result = await db.query(['SELECT * FROM users WHERE id = $1', userId]);
```

### Schema
See `src/lib/db/schema.sql` for the complete schema. Key tables:
- `users` - User accounts with authentication
- `migrations` - Schema version tracking

### Migrations
```bash
# Create a new migration
pnpm run db:create-migration "add_user_avatar"

# Run pending migrations
pnpm run db:migrate

# Check status
pnpm run db:migrate:status

# Rollback last migration
pnpm run db:migrate:rollback
```

Migration files are in `src/lib/db/migrations/`.

## API Routes

### Public APIs
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/session` - Get current session
- `POST /api/auth/logout` - Logout
- `GET /api/check-auth` - Check authentication status

### Protected APIs (require user authentication)
- `GET /api/user/profile` - Get user profile
- `PATCH /api/user/profile` - Update user profile
- `POST /api/upload` - Upload files to Vercel Blob

### Admin Panel APIs (require ADMIN_PASSWORD)
- `POST /api/admin/verify-password` - Verify admin password
- `POST /api/admin/logout` - Logout from admin panel
- `GET /api/admin/users` - List all users
- `POST /api/admin/users` - Create user
- `GET /api/admin/users/[id]` - Get user by ID
- `PUT /api/admin/users/[id]` - Update user
- `DELETE /api/admin/users/[id]` - Delete user

## Testing

### Test Setup
- Framework: Vitest with React Testing Library
- Environment: jsdom for DOM testing
- Coverage: v8 provider with HTML/JSON reports
- Global setup: `src/test/setup.ts`

### Writing Tests
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Coverage Requirements
- Security-critical areas (src/lib/auth/): 90% minimum
- Tests can run without database (all DB calls are mocked)

## Deployment to Vercel

### First Time Setup

1. **Connect your repository to Vercel**
   ```bash
   # Push your code to GitHub
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   
   # Connect to Vercel via dashboard or CLI
   ```

2. **Enable Vercel Postgres**
   - Go to Vercel dashboard → Storage → Create Database → Postgres
   - This automatically sets `POSTGRES_URL` and `POSTGRES_URL_NON_POOLING`

3. **Enable Vercel Blob (optional, for file uploads)**
   - Go to Vercel dashboard → Storage → Create Store → Blob
   - This automatically sets `BLOB_READ_WRITE_TOKEN`

4. **Set required environment variables**
   - `ADMIN_PASSWORD` - Password for /admin panel
   - `JWT_SECRET` - Generate with `openssl rand -base64 32`
   - `NEXT_PUBLIC_SITE_URL` - Your production URL (https://yourdomain.com)

5. **After first deployment**
   ```bash
   # Initialize database schema
   pnpm run db:init
   
   # (Optional) Create test user
   pnpm run create-test-user
   ```

### Subsequent Deployments

```bash
# Run pre-deploy checks locally
pnpm run pre-deploy

# This runs:
# 1. All tests (must pass)
# 2. Comprehensive validation (100+ checks)
# 3. Production build
# 4. Git commit (prompts for message)

# Push to trigger Vercel deployment
git push
```

## Validation System

The `pnpm run validate` command checks:

1. **TypeScript**: Strict compilation, no 'any' types
2. **ESLint**: Zero errors, zero warnings
3. **Security**: No exposed secrets, no vulnerabilities
4. **Imports**: No circular dependencies
5. **Database**: Schema validation, connection test
6. **Configuration**: Valid package.json, tsconfig, env vars
7. **Runtime**: API route structure, module resolution
8. **Dependencies**: Proper versioning, no pre-release
9. **Code Quality**: Error handling, naming conventions
10. **File Size**: 500-line limit enforced

## Customization Guide

### Adding a New Feature

1. **Define types** in `src/types/`
2. **Create database schema** changes in `src/lib/db/migrations/`
3. **Add API routes** in `src/app/api/`
4. **Create components** in `src/components/features/`
5. **Add pages** in `src/app/`
6. **Write tests** alongside your code
7. **Run validation** with `pnpm run validate`

### Example: Adding a Blog Feature

```bash
# 1. Create migration
pnpm run db:create-migration "add_posts_table"

# 2. Define types
# src/types/post.types.ts

# 3. Create API routes
# src/app/api/posts/route.ts
# src/app/api/posts/[id]/route.ts

# 4. Add components
# src/components/features/posts/PostList.tsx
# src/components/features/posts/PostForm.tsx

# 5. Create pages
# src/app/posts/page.tsx
# src/app/posts/[id]/page.tsx

# 6. Write tests
# src/app/api/posts/__tests__/route.test.ts
# src/components/features/posts/__tests__/PostList.test.tsx

# 7. Validate and deploy
pnpm run pre-deploy
git push
```

### Removing School-Specific Code

This kit is derived from a school newspaper project. To fully customize:

1. **Update branding**
   - Edit `src/app/page.tsx` for your homepage
   - Update `package.json` name and description
   - Replace logo/favicon in `public/`

2. **Customize user model**
   - Modify `src/types/user.types.ts`
   - Update `src/lib/db/schema.sql`
   - Create migration to alter users table

3. **Adjust authentication**
   - Keep the existing auth system or modify as needed
   - The JWT and admin systems are production-ready

## Troubleshooting

### Database Connection Errors

If you see "Database connection not configured":
- Check `.env.local` has `POSTGRES_URL` set
- Verify PostgreSQL is running: `psql -h localhost -U postgres`
- Try running `pnpm run setup` for interactive configuration

### JWT Token Errors

"JWT malformed" or "Invalid token":
- Check `JWT_SECRET` is set in `.env.local`
- Ensure `JWT_SECRET` is at least 32 characters
- Clear browser cookies and re-login

### Build Errors

TypeScript or linting errors:
- Run `pnpm run lint` to see detailed errors
- Check for missing types or incorrect imports
- Ensure all dependencies are installed

### Port Already in Use

```bash
# The kit automatically kills port 3000 before dev
# If manual intervention needed:
lsof -ti:3000 | xargs kill -9
```

## Tech Stack

- **Framework**: Next.js 16.0.5 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.9.3
- **Styling**: Tailwind CSS 4.1.17
- **UI Components**: Radix UI
- **Database**: PostgreSQL (via @vercel/postgres or pg)
- **Authentication**: JWT (jsonwebtoken) + bcrypt
- **Validation**: Zod
- **Testing**: Vitest + Testing Library
- **Package Manager**: pnpm 10.23.0

## Scripts Reference

| Script | Purpose |
|--------|---------|
| `postinstall.ts` | Auto-setup on `pnpm install` |
| `setup.ts` | Interactive setup wizard |
| `init-db.ts` | Initialize database schema |
| `db-migrate.ts` | Run/manage migrations |
| `create-migration.ts` | Generate migration file |
| `create-test-user-simple.ts` | Create test user |
| `hash-admin-password.ts` | Hash admin password |
| `validate-comprehensive.ts` | Full validation suite |
| `validate-env.ts` | Validate environment variables |
| `validate-build.ts` | Validate build configuration |
| `post-build-deploy.ts` | Git commit workflow |
| `vercel-build.ts` | Optimized Vercel build |

## Contributing

This is a starter kit template. Feel free to:
- Fork and customize for your needs
- Remove features you don't need
- Add features specific to your project
- Adapt the architecture to your use case

## License

MIT License - Use freely for personal and commercial projects

## Support

For issues or questions:
- Check the troubleshooting section
- Review example code in `src/app/`
- Examine test files for usage patterns
- Read inline code comments

---

Built with Next.js 16 • Production-ready • Developer-friendly
