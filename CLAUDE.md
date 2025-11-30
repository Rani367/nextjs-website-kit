# CLAUDE.md

This file provides guidance to Claude Code when working with this Next.js Website Kit.

## CRITICAL RULE: NO EMOJIS

**NEVER use emojis in any code, comments, console output, or documentation.**

Use text prefixes instead: `[OK]`, `[ERROR]`, `[WARNING]`, `[INFO]`, `[SETUP]`, etc.

## CRITICAL RULE: NO MARKDOWN FILES (except CLAUDE.md and README.md)

**NEVER create .md files except CLAUDE.md and README.md.**

Put all documentation in code comments, JSDoc, or in CLAUDE.md/README.md.

## CRITICAL RULE: TypeScript Type Safety

**NEVER use the 'any' type in TypeScript code.**

Use proper TypeScript types instead:
- For error handling: `catch (error)` then `error instanceof Error ? error.message : String(error)`
- For unknown types: Use `unknown` and narrow with type guards
- For generic objects: Define proper interfaces or use `Record<string, T>`

## CRITICAL RULE: Git Workflow

**NEVER commit directly using `git commit`. NEVER push to GitHub.**

**ONLY use `pnpm run pre-deploy` to commit changes.**

The user will push to GitHub manually. DO NOT run `git push`.

## CRITICAL RULE: File Size Limit

**NO file should exceed 500 lines of code.**

If a file exceeds 500 lines, refactor it into smaller modules.

## CRITICAL RULE: Never Edit Validation/Tests Without Permission

**NEVER modify validation scripts, tests, or checks unless explicitly instructed.**

If validation fails, fix the actual code, not the validation.

## Project Overview

A Next.js 16 starter kit with authentication, database abstraction, and comprehensive tooling.

**Stack**: Next.js 16.0.5 (App Router), React 19.2, TypeScript, Tailwind CSS 4, PostgreSQL, JWT authentication

## Essential Commands

### Development
```bash
pnpm install              # ONE-COMMAND SETUP
pnpm run dev              # Start dev server
pnpm run build            # Production build
pnpm run lint             # ESLint check
```

### Database
```bash
pnpm run setup            # Interactive setup
pnpm run db:init          # Initialize schema
pnpm run db:migrate       # Run migrations
pnpm run create-test-user # Create test user
```

### Testing
```bash
pnpm test                 # Run tests in watch mode
pnpm test:run             # Run tests once
pnpm test:coverage        # Coverage report
```

### Deployment
```bash
pnpm run validate         # Comprehensive validation
pnpm run pre-deploy       # Tests + validation + build + commit
git push                  # Deploy (user does this manually)
```

## Architecture

### Authentication System

TWO SEPARATE authentication systems:

#### 1. User Authentication (Regular Users)
- Requires `POSTGRES_URL` for database-backed user accounts
- JWT-based sessions stored in HTTP-only cookies
- Users stored in PostgreSQL `users` table
- Test user: username=`user`, password=`12345678`

#### 2. Admin Panel Authentication (Separate System)
- Accessed at `/admin` route
- Uses `ADMIN_PASSWORD` from `.env.local`
- Simple password-based authentication
- Stored in separate cookie `adminAuth`
- NOT a user account - separate system

### Database Abstraction Layer

**Key File**: `src/lib/db/client.ts`

Automatically adapts to environment:
- **Production (Vercel)**: Uses `@vercel/postgres` with WebSocket
- **Local Development**: Uses standard `pg` Pool

```typescript
import { db } from '@/lib/db/client';
const result = await db.query`SELECT * FROM users WHERE id = ${id}`;
```

### Type System

**Key Files**: `src/types/`

```typescript
interface User {
  id: string;
  username: string;
  displayName: string;
  email?: string;
  grade: Grade;
  classNumber: number;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
}
```

### API Route Structure

**Public APIs**:
- `/api/auth/login` - User login
- `/api/auth/register` - User registration
- `/api/auth/session` - Get current session
- `/api/check-auth` - Check authentication

**Protected APIs** (require user auth):
- `/api/user/profile` - User profile management
- `/api/upload` - Image upload to Vercel Blob

**Admin Panel APIs** (require `ADMIN_PASSWORD`):
- `/api/admin/verify-password` - Verify admin password
- `/api/admin/users` - User management

## Development Workflows

### Adding a New API Route

1. Create route file: `src/app/api/[route]/route.ts`
2. Export HTTP method handlers: `GET/POST/PUT/DELETE`
3. For protected routes, add authentication:

```typescript
import { getCurrentUser } from '@/lib/auth/middleware';

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // ... rest of handler
}
```

### Adding a New Feature

1. Update types in `src/types/`
2. Update database schema in `src/lib/db/schema.sql`
3. Create migration script
4. Add API routes
5. Create components
6. Add pages
7. Write tests
8. Run `pnpm run validate`

## Common Gotchas

### 1. Database Connection in Development

If you see "Database connection not configured":
- Check `.env.local` has `POSTGRES_URL` set
- Verify PostgreSQL is running
- Try `pnpm run setup`

### 2. JWT Token Errors

"JWT malformed" or "Invalid token":
- Check `JWT_SECRET` is set in `.env.local`
- Ensure `JWT_SECRET` is at least 32 characters
- Clear browser cookies and re-login

### 3. Admin Mode vs Database Mode

System automatically falls back to admin-only mode when:
- `POSTGRES_URL` is not set OR
- Database connection fails

### 4. Vercel Console Output

Avoid these keywords in console.log messages:
- "error" (use "issue", "problem" instead)
- "fail" in standalone context
- Use descriptive progress messages

## Validation System

`pnpm run validate` checks:
1. TypeScript strict compilation
2. ESLint (zero errors/warnings)
3. Security (no exposed secrets)
4. Imports (no circular dependencies)
5. Database schema
6. Configuration files
7. Runtime structure
8. Dependencies
9. Code quality
10. File size (500-line limit)

## Deployment Process

1. Run validation: `pnpm run pre-deploy`
2. Fix any errors
3. Commit prompted by script
4. Push: `git push`
5. Vercel auto-deploys

## Important Files

- `src/lib/auth/jwt.ts` - JWT token operations
- `src/lib/auth/middleware.ts` - Authentication middleware
- `src/lib/db/client.ts` - Database connection wrapper
- `src/lib/db/schema.sql` - Database schema
- `src/lib/users/index.ts` - User CRUD operations
- `src/types/user.types.ts` - User type definitions
- `src/test/setup.ts` - Test configuration

## Environment Variables

Required:
- `ADMIN_PASSWORD` - Admin panel password
- `JWT_SECRET` - JWT signing secret (min 32 chars)
- `NEXT_PUBLIC_SITE_URL` - Site URL

Optional (for user auth):
- `POSTGRES_URL` - PostgreSQL connection
- `SESSION_DURATION` - Session duration in seconds

Auto-configured:
- `BLOB_READ_WRITE_TOKEN` - Vercel Blob (set by Vercel)

## Testing

- Framework: Vitest with React Testing Library
- Setup: `src/test/setup.ts`
- Coverage targets: 90% for auth code
- Can run without database (all mocked)

## Key Patterns

### Server-side Auth Check
```typescript
const user = await getCurrentUser();
if (!user) redirect('/login');
```

### Protected API Route
```typescript
const user = await requireAuth();
```

### Database Query
```typescript
const result = await db.query`SELECT * FROM users WHERE id = ${id}`;
```

### Type-safe API Response
```typescript
return Response.json<ApiResponse<User>>({ data: user });
```

---

This kit is production-ready and fully documented. Customize as needed for your project.
