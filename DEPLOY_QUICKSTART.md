# 🚀 Quick Deployment Checklist

**Follow these steps in order. Each step takes 2-5 minutes.**

---

## ✅ VERIFICATION: Deployment Readiness

Your code is ready! ✅
- ✅ Backend has proper build/start scripts
- ✅ Frontend is Next.js (Vercel-ready)
- ✅ Environment variables configured
- ✅ Database migrations ready
- ✅ No blockers found

---

## 📦 BACKEND: Railway Deployment (15 minutes)

### Step 1: Railway Setup
1. Go to [railway.app](https://railway.app) → Sign up/Login
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository

### Step 2: Configure Service
1. Click on the service → **Settings**
2. Set **Root Directory**: `backend`
3. Set **Start Command**: `npm start`
4. Set **Build Command**: `npm run build`

### Step 3: Add Database
1. Click **"+ New"** → **"Database"** → **"Add PostgreSQL"**
2. **Copy the DATABASE_URL** (you'll need it)

### Step 4: Set Environment Variables
Go to service → **Variables** → Add these:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | *(Paste from Step 3)* |
| `RESEND_API_KEY` | *(Your Resend API key)* |
| `ADMIN_EMAIL` | `imnani2006@gmail.com` |
| `FROM_EMAIL` | `noreply@yourdomain.com` *(or `onboarding@resend.dev` for testing)* |
| `NODE_ENV` | `production` |
| `FRONTEND_URL` | `https://placeholder.vercel.app` *(update after frontend deploy)* |

**Note:** Leave `PORT` empty - Railway sets it automatically.

### Step 5: Run Migrations
1. Wait for first deployment to complete
2. Click service → **Connect** → **Open Shell**
3. Run: `npx prisma migrate deploy`

### Step 6: Get Backend URL
1. Service → **Settings** → **Networking**
2. Click **"Generate Domain"**
3. **Copy URL**: `https://your-backend.up.railway.app`
4. Test: Open `https://your-backend.up.railway.app/health` (should show `{"status":"ok"}`)

✅ **Backend is live!**

---

## 🎨 FRONTEND: Vercel Deployment (10 minutes)

### Step 1: Vercel Setup
1. Go to [vercel.com](https://vercel.com) → Sign up/Login
2. Click **"Add New..."** → **"Project"**
3. Import your repository

### Step 2: Configure
1. Framework: Auto-detected as "Next.js" ✅
2. Root Directory: `.` (leave default)
3. Build/Output: Leave defaults

### Step 3: Set Environment Variable
1. Expand **"Environment Variables"**
2. Add:
   - **Name**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://your-backend.up.railway.app` *(from Railway Step 6)*
   - Set for: Production, Preview, Development

### Step 4: Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes
3. **Copy your Vercel URL**: `https://your-project.vercel.app`

### Step 5: Update Backend CORS
1. Go back to Railway
2. Update `FRONTEND_URL` variable to: `https://your-project.vercel.app`
3. Railway auto-redeploys

✅ **Frontend is live!**

---

## ✅ TESTING: Production Checklist

Test each item:

- [ ] **Frontend loads**: Open Vercel URL, no console errors
- [ ] **Submit form**: Fill and submit contact form, see success message
- [ ] **Database**: Check Railway PostgreSQL → Query tab → `SELECT * FROM contact_submissions;` → See your submission
- [ ] **Admin email**: Check `imnani2006@gmail.com` → Received alert email
- [ ] **Auto-reply**: Check test email inbox → Received confirmation
- [ ] **Security**: DevTools → Network → Verify no email addresses in frontend
- [ ] **Rate limit**: Submit 6 times quickly → 6th should fail with rate limit message

---

## 🎯 FINAL CONFIRMATION

### Your Live URLs

**Website:** `https://your-project.vercel.app`  
**Backend API:** `https://your-backend.up.railway.app`  
**Health Check:** `https://your-backend.up.railway.app/health`

### System Status

✅ Backend: Railway  
✅ Frontend: Vercel  
✅ Database: PostgreSQL (Railway)  
✅ Email: Resend  
✅ Admin Alerts: imnani2006@gmail.com  
✅ Auto-Reply: Enabled  
✅ Security: Admin email never exposed  

---

## 🆘 Quick Troubleshooting

**Backend not starting?**
→ Check Railway logs: Service → Deployments → View Logs

**Frontend can't connect?**
→ Verify `NEXT_PUBLIC_API_URL` in Vercel matches Railway URL

**Emails not sending?**
→ Check Resend dashboard, verify API key in Railway

**Migrations failed?**
→ Run manually: Railway Shell → `npx prisma migrate deploy`

---

**🎉 You're live! See DEPLOYMENT.md for detailed instructions.**
