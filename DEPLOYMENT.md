# 🚀 Production Deployment Guide

**Step-by-step instructions to go live with your Next Gen Labs website.**

---

## ✅ Pre-Deployment Checklist

Before starting, ensure:
- [ ] Code is pushed to GitHub
- [ ] You have a Resend account with API key
- [ ] You have a PostgreSQL database (we'll set one up during deployment)
- [ ] Your domain is verified in Resend (for production emails)

---

## 📦 PART 1: Backend Deployment (Railway)

### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click **"Start a New Project"** or **"Login"** if you have an account
3. Sign up with GitHub (recommended) or email

### Step 2: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Find and select your `next-gen-labs-website` repository
4. Railway will detect it's a Node.js project

### Step 3: Configure Backend Service

1. Railway should auto-detect the project
2. **IMPORTANT**: Click on the service, then go to **Settings**
3. Set the **Root Directory** to: `backend`
4. Set the **Start Command** to: `npm start`
5. Set the **Build Command** to: `npm run build`

### Step 4: Add PostgreSQL Database

1. In your Railway project dashboard, click **"+ New"**
2. Select **"Database"**
3. Choose **"Add PostgreSQL"**
4. Railway will create a PostgreSQL database automatically
5. **Copy the DATABASE_URL** - you'll need this in the next step

### Step 5: Set Environment Variables

1. Go back to your backend service
2. Click on **"Variables"** tab
3. Click **"+ New Variable"** and add each of these:

```
DATABASE_URL = <paste the PostgreSQL connection string from Step 4>
```

```
RESEND_API_KEY = <your Resend API key from resend.com>
```

```
ADMIN_EMAIL = imnani2006@gmail.com
```

```
FROM_EMAIL = noreply@yourdomain.com
```
*(Use your verified domain in Resend, or `onboarding@resend.dev` for testing)*

```
NODE_ENV = production
```

```
PORT = <leave empty, Railway sets this automatically>
```

```
FRONTEND_URL = https://your-frontend-domain.vercel.app
```
*(We'll update this after deploying frontend - use placeholder for now)*

### Step 6: Run Database Migrations

1. In Railway, go to your backend service
2. Click on **"Deployments"** tab
3. Wait for the first deployment to complete
4. Click on the deployment, then click **"View Logs"**
5. Open the **"Shell"** tab (or use Railway CLI)

**Using Railway Dashboard:**
- Click on your backend service
- Click **"Connect"** → **"Open Shell"**
- Run: `npx prisma migrate deploy`

**OR using Railway CLI:**
```bash
# Install Railway CLI (if not installed)
npm i -g @railway/cli

# Login
railway login

# Link to your project
railway link

# Run migrations
railway run npx prisma migrate deploy
```

### Step 7: Get Your Backend URL

1. In Railway, go to your backend service
2. Click on **"Settings"** tab
3. Scroll to **"Networking"** section
4. Click **"Generate Domain"** (or use the auto-generated one)
5. **Copy the URL** - it will look like: `https://your-backend.up.railway.app`
6. **Save this URL** - you'll need it for frontend deployment

### Step 8: Test Backend Health

1. Open your backend URL in browser: `https://your-backend.up.railway.app/health`
2. You should see: `{"status":"ok","timestamp":"..."}`
3. If you see this, backend is live! ✅

---

## 🎨 PART 2: Frontend Deployment (Vercel)

### Step 1: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Sign up with GitHub (recommended)

### Step 2: Import Project

1. Click **"Add New..."** → **"Project"**
2. Find and select your `next-gen-labs-website` repository
3. Click **"Import"**

### Step 3: Configure Project Settings

1. **Framework Preset**: Should auto-detect "Next.js" ✅
2. **Root Directory**: Leave as `.` (root)
3. **Build Command**: Leave default (`next build`)
4. **Output Directory**: Leave default (`.next`)
5. **Install Command**: Leave default (`npm install` or `pnpm install`)

### Step 4: Set Environment Variable

1. Before deploying, expand **"Environment Variables"** section
2. Click **"+ Add"**
3. Add this variable:

**Name:** `NEXT_PUBLIC_API_URL`  
**Value:** `https://your-backend.up.railway.app`  
*(Use the backend URL from Railway Step 7)*

4. Make sure it's set for **Production**, **Preview**, and **Development**
5. Click **"Add"**

### Step 5: Deploy

1. Click **"Deploy"** button
2. Wait 2-3 minutes for build to complete
3. Vercel will show you the deployment URL: `https://your-project.vercel.app`

### Step 6: Update Backend CORS

1. Go back to Railway
2. Update the `FRONTEND_URL` environment variable:
   - Go to backend service → **Variables**
   - Edit `FRONTEND_URL`
   - Set it to: `https://your-project.vercel.app`
   - Save
3. Railway will automatically redeploy

---

## ✅ PART 3: Production Testing Checklist

Test each item below to verify everything works:

### 1. Frontend Loads
- [ ] Open your Vercel URL: `https://your-project.vercel.app`
- [ ] Website loads without errors
- [ ] No console errors (F12 → Console tab)

### 2. Contact Form Submission
- [ ] Fill out the contact form with test data:
  - School Name: "Test School"
  - Contact Person: "Test User"
  - Email: "test@example.com"
  - Phone: "+1 555-123-4567" (optional)
  - Message: "This is a test submission"
- [ ] Click "Send Message"
- [ ] See success message: "Message sent"

### 3. Database Write
- [ ] Go to Railway → Your PostgreSQL database
- [ ] Click **"Query"** tab
- [ ] Run: `SELECT * FROM contact_submissions ORDER BY created_at DESC LIMIT 1;`
- [ ] Verify your test submission appears in the database

### 4. Admin Email Alert
- [ ] Check inbox for `imnani2006@gmail.com`
- [ ] Find email with subject: "New Contact Form Submission: Test School"
- [ ] Verify email contains all form data
- [ ] Verify email is formatted correctly

### 5. Auto-Reply Email
- [ ] Check inbox for the email you used in test submission (`test@example.com`)
- [ ] Find confirmation email from Next Gen Labs
- [ ] Verify it's a polite auto-reply message

### 6. Security Check
- [ ] Open browser DevTools (F12)
- [ ] Go to **Network** tab
- [ ] Submit form again
- [ ] Check the API request/response
- [ ] **VERIFY**: No email addresses visible in frontend code
- [ ] **VERIFY**: `imnani2006@gmail.com` is NOT in frontend code
- [ ] **VERIFY**: Only API URL is visible, no secrets

### 7. Rate Limiting
- [ ] Try submitting the form 6+ times quickly
- [ ] After 5 submissions, you should see: "Too many submissions. Please try again later."
- [ ] Wait 15 minutes, then try again - should work

### 8. Error Handling
- [ ] Submit form with invalid email (e.g., "notanemail")
- [ ] Verify error message appears
- [ ] Submit form with very short message (< 10 chars)
- [ ] Verify validation error appears

---

## 🎯 PART 4: Final Confirmation

### Your Live URLs

**Frontend (Website):**
```
https://your-project.vercel.app
```

**Backend API:**
```
https://your-backend.up.railway.app
```

**Health Check:**
```
https://your-backend.up.railway.app/health
```

### System Status

✅ **Backend**: Deployed on Railway  
✅ **Frontend**: Deployed on Vercel  
✅ **Database**: PostgreSQL on Railway  
✅ **Email**: Resend configured  
✅ **Admin Alerts**: Sent to imnani2006@gmail.com  
✅ **Auto-Reply**: Enabled  
✅ **Security**: Admin email never exposed in frontend  

### What's Working

- ✅ Contact form submissions are saved to PostgreSQL
- ✅ Admin receives email alerts at imnani2006@gmail.com
- ✅ Submitters receive auto-reply confirmation
- ✅ Rate limiting prevents spam
- ✅ All validation works server-side
- ✅ CORS configured correctly
- ✅ Environment variables secure

---

## 🔧 Optional Improvements (Only if Needed)

### Custom Domain (Optional)

**Frontend:**
1. In Vercel → Your Project → Settings → Domains
2. Add your custom domain
3. Follow DNS instructions

**Backend:**
1. In Railway → Your Service → Settings → Networking
2. Add custom domain (if you have one)

### Monitoring (Optional)

- Railway provides basic logs in dashboard
- Vercel provides analytics in dashboard
- Consider adding error tracking (Sentry) if needed later

### Database Backups (Recommended)

Railway PostgreSQL includes automatic backups, but consider:
- Setting up manual backup schedule
- Exporting data periodically

---

## 🆘 Troubleshooting

### Backend Not Starting
- Check Railway logs: Service → Deployments → View Logs
- Verify all environment variables are set
- Check `DATABASE_URL` is correct

### Frontend Can't Connect to Backend
- Verify `NEXT_PUBLIC_API_URL` is set in Vercel
- Check backend URL is accessible: `https://your-backend.up.railway.app/health`
- Verify CORS: Check `FRONTEND_URL` in Railway matches Vercel URL

### Emails Not Sending
- Verify `RESEND_API_KEY` is correct in Railway
- Check Resend dashboard for delivery status
- Verify `FROM_EMAIL` domain is verified in Resend
- Check Railway logs for email errors

### Database Migrations Failed
- Run manually: `railway run npx prisma migrate deploy`
- Check `DATABASE_URL` is correct
- Verify database is accessible

---

## 📞 Quick Reference

**Railway Dashboard:** https://railway.app  
**Vercel Dashboard:** https://vercel.com  
**Resend Dashboard:** https://resend.com  

**Backend Logs:** Railway → Service → Deployments → View Logs  
**Frontend Logs:** Vercel → Project → Deployments → View Logs  

---

**🎉 You're live! Your contact form is now production-ready and handling submissions.**
