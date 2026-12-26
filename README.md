# LiteHRMS India

Lightweight web-based HRMS for Indian businesses, built with Next.js, TypeScript,
Tailwind CSS, shadcn-style components, and Supabase.

## Scope

- Supabase Auth: email/password, magic link, cookie-backed SSR sessions.
- Role access: super admin, admin, manager, employee.
- HR modules: dashboard, employees, attendance, leave, payroll, documents, reports.
- India payroll fields: PF, ESIC, professional tax, TDS, bonus, overtime.
- Storage buckets: employee documents, attendance selfies, salary slips.
- Deployment target: Vercel free tier + Supabase free tier for low-scale usage.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Add your Supabase URL and publishable key:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

4. Start the app:

```bash
npm run dev
```

## Supabase Setup

Run the SQL files in this order from the Supabase SQL Editor:

1. `supabase/schema.sql`
2. `supabase/storage.sql`

Keep Row Level Security enabled. Do not expose service role or secret keys in
Next.js client code.

## GitHub

The local repository is connected to:

```text
git@github.com:mis762/TalwarsonsHRMS.git
```

Deployment can be connected later from Vercel after the first push.
