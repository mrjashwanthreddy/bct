# BCT Flood Light Cricket Tournament - Claude Code Guide

## Project Overview
Next.js 14 App Router site for cricket tournament registration with multi-step form, admin dashboard, and UPI payment verification.

## Key Patterns & Conventions

### API Routes
- Use `@/app/api/lib/db` for shared in-memory database (replace with Supabase in production)
- Admin routes: `/api/admin/login` (login), `/api/admin/teams` (GET all), `/api/admin/teams/[id]/approve`, `/api/admin/teams/[id]/reject`
- Public routes: `/api/teams` (GET approved teams, POST create registration with PENDING status)

### Component Architecture
- Multi-step registration: `Step1TeamInfo` → `Step2Players` → `Step3Payment`
- Each step validates its own data before proceeding
- Use `fetch('/api/teams', { method: 'POST', ... })` for submissions (not direct Supabase client)

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=<supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
NEXT_PUBLIC_TOURNAMENT_VPA=tournament@upi
NEXT_PUBLIC_TOURNAMENT_AMOUNT=500
ADMIN_1_USER=admin1
ADMIN_1_HASH=<bcrypt-hash>
ADMIN_2_USER=admin2
ADMIN_2_HASH=<bcrypt-hash>
```

### Database Schema (Supabase SQL)
- Table: `teams` - status (PENDING/APPROVED/REJECTED), utr_id, payment_screenshot_url, players JSONB
- Storage bucket: `payment-receipts` (public read)

### Default Admin Credentials
- admin1 / admin123
- admin2 / admin456
**⚠️ MUST CHANGE IN PRODUCTION**

## Gotchas
- `/api/admin/teams/[id]/approve` and `/api/admin/teams/[id]/reject` require separate route.ts files in subdirectories (Next.js dynamic route + catchall)
- The multi-step-form uses fetch() not direct Supabase client to work with both mock and production databases
- Phone validation: `^[6-9]\d{9}$` (Indian mobile numbers)
- Exactly 6 players required per team, no changes allowed after registration

## File Locations
- API routes: `src/app/api/`
- Components: `src/components/`
- Lib utilities: `src/lib/` or `src/app/api/lib/`
- SQL migrations: `sql/migrations/`

## Recent Fixes
- Fixed typo in `src/app/register/page.tsx` - gradient class `bg-gradient-to-b` (correct)
- Added fixtures page at `src/app/fixtures/page.tsx`
- Fixed admin dashboard gradient class typos
- Created SQL migration file at `sql/migrations/20240101000000_initial_schema.sql`