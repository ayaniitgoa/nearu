# SkillBridge Setup Guide

Complete setup instructions for SkillBridge MVP 1.

## Quick Start

### 1. Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Go to Project Settings → API
3. Copy your:
   - Project URL
   - anon/public key
   - service_role key (keep this secret!)

### 2. Database Setup

1. Go to SQL Editor in Supabase
2. Copy and run the SQL script from `backend/DATABASE_SCHEMA.md`
3. This will create all tables, indexes, and RLS policies

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Run:
```bash
npm run dev
```

Visit: http://localhost:3000

### 4. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Run:
```bash
npm run dev
```

Visit: http://localhost:5000

## Testing the Application

### User Flow
1. Visit `/` - Select a city
2. Browse listings on `/home`
3. Click a coaching center to see details
4. Submit an enquiry or review

### Owner Flow
1. Visit `/dashboard/login` - Sign up/Login
2. Go to `/dashboard/add` - Create a listing
3. View your listings at `/dashboard/manage`
4. Check enquiries at `/dashboard/enquiries`

### Admin Flow
1. Visit `/admin` - View all listings
2. Approve or disable listings

## Environment Variables Checklist

### Frontend (.env.local)
- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY

### Backend (.env)
- [ ] PORT
- [ ] NODE_ENV
- [ ] SUPABASE_URL
- [ ] SUPABASE_ANON_KEY
- [ ] SUPABASE_SERVICE_ROLE_KEY

## Common Issues

### "Missing Supabase environment variables"
- Make sure `.env.local` (frontend) or `.env` (backend) exists
- Check that variable names match exactly
- Restart the dev server after adding variables

### "Database connection failed"
- Verify Supabase URL and keys are correct
- Check that database tables are created
- Verify RLS policies are set up correctly

### "Authentication error"
- Make sure Supabase Auth is enabled
- Check email confirmation settings in Supabase
- Verify user exists in auth.users table

## Next Steps

1. Add sample data to test the application
2. Configure email templates in Supabase
3. Set up image storage (Supabase Storage)
4. Deploy to production

## Support

For issues or questions, check:
- `backend/DATABASE_SCHEMA.md` - Database documentation
- `frontend/README.md` - Frontend documentation
- `backend/README.md` - Backend documentation


