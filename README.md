# BCT Flood Light Cricket Tournament

A tournament management website for 5-over cricket with 24 teams (6 players each), 4 groups, and UPI payment verification.

## Security Notice

⚠️ **This is a production-ready application. Before deploying, ensure you:**

- Generate secure bcrypt password hashes for admin accounts
- Never commit `.env.local` to version control
- Enable GitHub security features (Dependabot, Secret Scanning)
- Use environment-specific admin credentials
- Configure CORS and RLS policies in Supabase
- Enable rate limiting on API endpoints

## Features

- **Multi-step team registration** (Team info → Players → Payment)
- **UPI payment verification** via UTR ID and screenshot upload
- **Admin dashboard** for approving/rejecting registrations
- **Free hosting** with Vercel + Supabase (free tier)
- **Floodlight dark theme** with cyan/blue aesthetic

## Quick Setup

### 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials and admin passwords:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

NEXT_PUBLIC_TOURNAMENT_VPA=tournament@upi
NEXT_PUBLIC_TOURNAMENT_AMOUNT=500

ADMIN_1_USER=admin1
ADMIN_1_HASH=<bcrypt-hash>
ADMIN_2_USER=admin2
ADMIN_2_HASH=<bcrypt-hash>
```

### 2. Database Setup

Run the SQL migration file `sql/migrations/20240101000000_initial_schema.sql` in your Supabase SQL Editor.

### 3. Storage Bucket

Create a storage bucket named `payment-receipts` in Supabase with public read access.

### 4. Run Locally

```bash
npm install
npm run dev
```

### 5. Deploy to Vercel

1. Push code to GitHub
2. Connect repository in Vercel dashboard
3. Set the same environment variables in Vercel
4. Deploy!

## Default Admin Accounts

- Username: `admin1`, Password: `admin123`
- Username: `admin2`, Password: `admin456`

⚠️ **Change these immediately in production!**

Generate secure bcrypt hashes:

```bash
node -e "console.log(require('bcryptjs').hashSync('your-secure-password', 12))"
```

## Project Structure

```
src/
├── app/                 # Next.js pages
│   ├── api/             # API routes
│   │   ├── admin/       # Admin auth & management
│   │   │   └── teams/[id]/approve, [id]/reject
│   │   └── teams/       # Public team registration
│   ├── components/      # React components
│   ├── register/        # Registration flow
│   ├── teams/           # Teams listing
│   ├── fixtures/        # Match fixtures
│   ├── admin/           # Admin pages
│   └── rules/           # Rules page
├── lib/                 # Utilities (auth, supabase)
├── styles/              # Global styles
└── ...                  # Other files
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/teams` | Get approved teams (public) |
| POST | `/api/teams` | Register new team |
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/teams` | Get all teams (admin) |
| POST | `/api/admin/teams/[id]/approve` | Approve team |
| POST | `/api/admin/teams/[id]/reject` | Reject team |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with tournament info |
| `/register` | Multi-step team registration |
| `/teams` | List of approved teams by group |
| `/fixtures` | Match schedule and knockout bracket |
| `/rules` | Tournament rules and regulations |
| `/admin/login` | Admin authentication |
| `/admin/dashboard` | Admin dashboard |

## Development

```bash
npm run dev      # Development server
npm run build    # Production build
npm start        # Start production server
```

## Technical Notes

- Uses Next.js 14+ with App Router
- In-memory database for local development (replace with Supabase in production)
- bcrypt for password hashing
- Two-tier admin system (strictly 2 admin accounts via env vars)
- Phone validation: Indian mobile number format (`^[6-9]\d{9}$`)
- Exactly 6 players per team, no changes allowed after registration

## GitHub Security Setup

This repository includes GitHub Actions security workflows:

### Enable Security Features

1. **Go to Repository Settings → Code Security and analysis**
2. Enable:
   - ✅ Dependabot alerts
   - ✅ Dependabot security updates
   - ✅ Secret scanning
   - ✅ Code scanning (GitHub Advanced Security)

### Security Workflow Files

- `.github/workflows/security.yml` - Automated security scans
- `.github/workflows/deploy.yml` - Secure CI/CD pipeline

## Deployment Checklist

### Pre-Deployment

- [ ] Generate secure bcrypt hashes for admin passwords
- [ ] Update `NEXT_PUBLIC_TOURNAMENT_VPA` with your UPI ID
- [ ] Configure Supabase project with proper keys

### Supabase Setup

1. Create project at https://supabase.com
2. Run SQL migration: `sql/migrations/20240100100000_initial_schema.sql`
3. Create storage bucket:
   - Name: `payment-receipts`
   - Public read: Enabled
   - Folder: `/` (root)
4. Configure RLS (Row Level Security) policies if using production

### Vercel Deployment

1. Fork/clone this repository
2. Go to https://vercel.com/new
3. Connect your GitHub repository
4. Set environment variables in Vercel dashboard:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `NEXT_PUBLIC_TOURNAMENT_VPA` | Your UPI ID (e.g., tournament@ybl) |
| `NEXT_PUBLIC_TOURNAMENT_AMOUNT` | 500 |
| `ADMIN_1_USER` | admin1 |
| `ADMIN_1_HASH` | bcrypt hash of secure password |
| `ADMIN_2_USER` | admin2 |
| `ADMIN_2_HASH` | bcrypt hash of secure password |

5. Deploy!

### Post-Deployment Security

- [ ] Change default admin credentials
- [ ] Set up custom domain (optional)
- [ ] Configure DNS records if using custom domain
- [ ] Test payment verification flow
- [ ] Enable domain verification for UPI links
- [ ] Set up admin email notifications (optional)

## Environment Variables Security

### Never commit these to version control:

- `.env.local` - Contains sensitive credentials
- Any file with `.env.local` extension
- Supabase URL and keys
- Admin password hashes

### Add to `.gitignore` (already present):

```gitignore
.env*
```

## Rate Limiting (Recommended for Production)

For production deployments, add rate limiting to prevent abuse. Consider using:

- Vercel Edge Functions with rate limiting
- Cloudflare Workers (free tier)
- Supabase middleware

## Support

For issues and feature requests, please open a GitHub issue.