# Complete Setup Guide

This guide will help you set up both the frontend and backend for the Next Gen Labs website.

## 📋 Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Resend account for email (sign up at [resend.com](https://resend.com))
- pnpm or npm installed

## 🗄️ Database Setup

### Option 1: Local PostgreSQL

1. Install PostgreSQL locally
2. Create a database:
   ```sql
   CREATE DATABASE nextgenlabs;
   ```

### Option 2: Cloud PostgreSQL (Recommended for Production)

Use services like:
- [Supabase](https://supabase.com) (free tier available)
- [Neon](https://neon.tech) (free tier available)
- [Railway](https://railway.app)
- [Render](https://render.com)

Get your connection string (it will look like):
```
postgresql://user:password@host:5432/database?schema=public
```

## 🔧 Backend Setup

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
# Database - Use your PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/nextgenlabs?schema=public"

# Email Service - Get API key from resend.com
RESEND_API_KEY="re_your_api_key_here"

# Admin email - Where you'll receive notifications
ADMIN_EMAIL="imnani2006@gmail.com"

# From email - Must be verified in Resend
FROM_EMAIL="noreply@yourdomain.com"

# Server port
PORT=3001

# Environment
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL="http://localhost:3000"
```

### 4. Set Up Database Schema

Generate Prisma client:
```bash
npm run prisma:generate
```

Run migrations:
```bash
npm run prisma:migrate
```

This creates the `contact_submissions` table.

### 5. Start Backend Server

Development mode:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`

## 🎨 Frontend Setup

### 1. Navigate to Root Directory

```bash
cd ..
```

### 2. Install Dependencies

```bash
pnpm install
# or
npm install
```

### 3. Configure Frontend Environment

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

For production, update this to your backend URL:
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

### 4. Start Frontend Development Server

```bash
pnpm dev
# or
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📧 Email Setup (Resend)

### 1. Create Resend Account

1. Go to [resend.com](https://resend.com)
2. Sign up for a free account
3. Verify your email

### 2. Get API Key

1. Go to API Keys section
2. Create a new API key
3. Copy the key (starts with `re_`)
4. Add it to `backend/.env` as `RESEND_API_KEY`

### 3. Verify Domain (Required for Production)

1. Go to Domains section in Resend
2. Add your domain
3. Add the DNS records they provide
4. Wait for verification
5. Use that domain in `FROM_EMAIL` (e.g., `noreply@yourdomain.com`)

**For Development/Testing:**
- Resend provides a test domain: `onboarding@resend.dev`
- You can use this for testing, but emails will have a Resend banner

## ✅ Testing the Setup

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `cd .. && pnpm dev`
3. **Open Browser**: Go to `http://localhost:3000`
4. **Submit Form**: Fill out the contact form and submit
5. **Check Email**: You should receive:
   - Admin alert at `imnani2006@gmail.com`
   - Auto-reply to the submitter's email

## 🚀 Production Deployment

### Backend Deployment

**Option 1: Railway / Render**
1. Connect GitHub repository
2. Set environment variables
3. Deploy

**Option 2: Vercel (Serverless Functions)**
- Convert Express routes to Vercel serverless functions
- Set environment variables
- Deploy

**Option 3: Traditional Server**
- Use PM2 or similar
- Set up reverse proxy (nginx)
- Configure SSL

### Frontend Deployment

**Vercel (Recommended)**
1. Connect GitHub repository
2. Set `NEXT_PUBLIC_API_URL` environment variable
3. Deploy

### Environment Variables for Production

**Backend (.env):**
```env
DATABASE_URL="your_production_database_url"
RESEND_API_KEY="your_resend_api_key"
ADMIN_EMAIL="imnani2006@gmail.com"
FROM_EMAIL="noreply@yourdomain.com"
PORT=3001
NODE_ENV=production
FRONTEND_URL="https://your-frontend-domain.com"
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL="https://your-backend-domain.com"
```

### Database Migration in Production

Before deploying, run migrations:

```bash
DATABASE_URL="your_production_url" npm run prisma:migrate deploy
```

## 🔍 Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify `DATABASE_URL` is correct
- Ensure all environment variables are set

### Emails not sending
- Verify `RESEND_API_KEY` is correct
- Check `FROM_EMAIL` domain is verified in Resend
- Check Resend dashboard for delivery status
- Review server logs

### CORS errors
- Ensure `FRONTEND_URL` in backend matches your frontend URL exactly
- Include protocol (`http://` or `https://`)
- No trailing slash

### Form submission fails
- Check browser console for errors
- Verify backend is running
- Check `NEXT_PUBLIC_API_URL` is set correctly
- Review backend logs

## 📁 Project Structure

```
next-gen-labs-website/
├── backend/                 # Express API server
│   ├── src/
│   │   ├── config/         # Environment config
│   │   ├── db/             # Prisma client
│   │   ├── middleware/     # Rate limiting
│   │   ├── routes/         # API routes
│   │   ├── services/       # Email service
│   │   └── index.ts        # Server entry
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   └── .env                # Backend environment variables
├── components/              # React components
├── app/                     # Next.js app directory
└── .env.local               # Frontend environment variables
```

## 🔐 Security Notes

- **Never commit `.env` files** - They're in `.gitignore`
- **Admin email is backend-only** - Never exposed in frontend
- **Rate limiting** - Prevents spam (5 submissions per 15 min)
- **Input validation** - All inputs validated server-side
- **CORS** - Configured to only allow your frontend domain

## 📞 Support

If you encounter issues:
1. Check the logs (backend and frontend)
2. Verify all environment variables are set
3. Ensure database is accessible
4. Check Resend dashboard for email delivery status

---

**Ready to go!** Your contact form is now connected to a production-ready backend. 🎉
