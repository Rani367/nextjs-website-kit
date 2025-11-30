# Getting Started with Next.js Website Kit

This guide will help you get up and running quickly.

## 1. Installation

```bash
cd nextjs-website-kit
pnpm install
```

This automatically:
- Creates `.env.local` with secure defaults
- Detects PostgreSQL if available
- Creates database and schema
- Creates test user
- Falls back to admin-only mode if no database

## 2. Start Development

```bash
pnpm run dev
```

Visit: http://localhost:3000

## 3. Test the Authentication

### User Login (requires PostgreSQL)
- Go to http://localhost:3000/login
- Username: `user`
- Password: `12345678`

### Admin Panel
- Go to http://localhost:3000/admin
- Password: Check `ADMIN_PASSWORD` in `.env.local` (default: `admin123`)

## 4. Explore the Kit

### Example Pages
- `/` - Homepage with feature overview
- `/login` - User login form
- `/register` - User registration form
- `/dashboard` - Protected user dashboard (requires login)
- `/admin` - Admin panel (requires admin password)

### Example API Routes
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration
- `GET /api/auth/session` - Current session
- `POST /api/admin/verify-password` - Admin authentication
- `GET /api/admin/users` - User management (admin only)

## 5. Database Setup (Optional)

If PostgreSQL is not detected during installation:

```bash
# Interactive setup wizard
pnpm run setup

# Or manually:
# 1. Install PostgreSQL
# 2. Add POSTGRES_URL to .env.local
# 3. Initialize database
pnpm run db:init
pnpm run create-test-user
```

## 6. Run Tests

```bash
# Watch mode (for development)
pnpm test

# Run once (for CI/CD)
pnpm test:run

# With coverage
pnpm test:coverage
```

## 7. Build for Production

```bash
# Full validation and build
pnpm run pre-deploy

# This runs:
# 1. All tests
# 2. Comprehensive validation (100+ checks)
# 3. Production build
# 4. Git commit (prompts for message)

# Then push to deploy
git push
```

## 8. Customize for Your Project

### Update Branding
1. Edit `src/app/page.tsx` - Homepage content
2. Update `package.json` - Name and description
3. Replace assets in `public/` - Logo, favicon, etc.

### Modify User Model
1. Edit `src/types/user.types.ts` - Type definitions
2. Update `src/lib/db/schema.sql` - Database schema
3. Create migration: `pnpm run db:create-migration "update_users"`
4. Run migration: `pnpm run db:migrate`

### Add Features
1. Define types in `src/types/`
2. Create API routes in `src/app/api/`
3. Build components in `src/components/features/`
4. Add pages in `src/app/`
5. Write tests alongside code
6. Validate: `pnpm run validate`

## 9. Deploy to Vercel

### First Time

1. Push to GitHub:
```bash
git add .
git commit -m "Initial setup"
git remote add origin <your-repo-url>
git push -u origin main
```

2. Connect to Vercel:
   - Go to vercel.com
   - Import your GitHub repository
   - Enable Vercel Postgres in Storage tab
   - Enable Vercel Blob (optional, for uploads)

3. Set environment variables in Vercel:
   - `ADMIN_PASSWORD` - Your admin password
   - `JWT_SECRET` - Generate with `openssl rand -base64 32`
   - `NEXT_PUBLIC_SITE_URL` - Your production URL

4. After first deploy:
```bash
# Initialize database
pnpm run db:init

# (Optional) Create test user
pnpm run create-test-user
```

### Subsequent Deploys

```bash
pnpm run pre-deploy  # Tests + validation + build + commit
git push             # Triggers Vercel deployment
```

## 10. Troubleshooting

### "Database connection not configured"
- Check `.env.local` has `POSTGRES_URL`
- Verify PostgreSQL is running: `psql -h localhost -U postgres`
- Run setup: `pnpm run setup`

### "JWT malformed"
- Check `JWT_SECRET` in `.env.local`
- Must be at least 32 characters
- Clear browser cookies and retry

### Port 3000 in use
```bash
# The kit auto-kills port 3000
# If needed manually:
lsof -ti:3000 | xargs kill -9
```

### Tests failing
```bash
# Check test output for details
pnpm test:run

# Common issues:
# - Missing mocks in src/test/setup.ts
# - Incorrect imports (use @/ alias)
# - Async/await issues in tests
```

## 11. Next Steps

- Read the full README.md for comprehensive documentation
- Explore example code in `src/app/` and `src/components/`
- Check test files for usage patterns
- Review validation checks in `scripts/validate-comprehensive.ts`
- Customize authentication flows as needed
- Add your application features

## 12. Common Tasks

### Create a new API endpoint
```typescript
// src/app/api/hello/route.ts
export async function GET() {
  return Response.json({ message: 'Hello World' });
}
```

### Add a protected page
```typescript
// src/app/my-page/page.tsx
import { getCurrentUser } from '@/lib/auth/middleware';
import { redirect } from 'next/navigation';

export default async function MyPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  
  return <div>Welcome {user.displayName}</div>;
}
```

### Create a database migration
```bash
pnpm run db:create-migration "add_posts_table"
# Edit the generated file in src/lib/db/migrations/
pnpm run db:migrate
```

### Add a new component
```typescript
// src/components/features/my-feature/MyComponent.tsx
export function MyComponent() {
  return <div>My Component</div>;
}

// Test it
// src/components/features/my-feature/__tests__/MyComponent.test.tsx
import { render, screen } from '@testing-library/react';
import { MyComponent } from '../MyComponent';

test('renders correctly', () => {
  render(<MyComponent />);
  expect(screen.getByText('My Component')).toBeInTheDocument();
});
```

---

Need help? Check README.md for detailed documentation or explore the example code!
