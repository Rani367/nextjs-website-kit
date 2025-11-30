# Quick Reference Card

## One-Command Setup
```bash
pnpm install && pnpm run dev
```

## Test Credentials
- **User**: username=`user`, password=`12345678`
- **Admin**: password in `.env.local` (default: `admin123`)

## Key URLs
- Homepage: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Dashboard: `http://localhost:3000/dashboard`
- Admin: `http://localhost:3000/admin`

## Essential Commands
```bash
pnpm run dev              # Start dev server
pnpm test                 # Run tests
pnpm run validate         # Full validation
pnpm run pre-deploy       # Deploy workflow
pnpm run db:migrate       # Run migrations
```

## Project Structure
```
src/
├── app/              # Pages & API routes
├── components/       # React components
├── lib/              # Core logic
│   ├── auth/         # Authentication
│   ├── db/           # Database
│   └── users/        # User management
├── hooks/            # Custom hooks
└── types/            # TypeScript types
```

## Add New Feature
1. Create types in `src/types/`
2. Add API route in `src/app/api/`
3. Create components in `src/components/features/`
4. Add page in `src/app/`
5. Write tests
6. Run `pnpm run validate`

## Environment Variables
```env
ADMIN_PASSWORD=your_password
JWT_SECRET=generate_with_openssl_rand_base64_32
NEXT_PUBLIC_SITE_URL=http://localhost:3000
POSTGRES_URL=postgres://user:pass@host:port/db
```

## Auth Helpers
```typescript
import { getCurrentUser } from '@/lib/auth/middleware';
const user = await getCurrentUser();
if (!user) redirect('/login');
```

## Database Query
```typescript
import { db } from '@/lib/db/client';
const result = await db.query`SELECT * FROM users WHERE id = ${id}`;
```

## Deploy to Vercel
1. Push to GitHub
2. Connect repo in Vercel
3. Enable Postgres & Blob in dashboard
4. Set env vars: ADMIN_PASSWORD, JWT_SECRET, NEXT_PUBLIC_SITE_URL
5. Run `pnpm run db:init` after deploy

## Documentation
- `README.md` - Complete guide
- `GETTING_STARTED.md` - Step-by-step setup
- `FEATURES.md` - Full feature list
- `CLAUDE.md` - AI assistant guidance

---
Built on Next.js 16 • Production Ready • MIT License
