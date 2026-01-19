# Next Gen Labs Website

A modern, production-ready website with a fully functional contact form backend.

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for complete setup instructions.

### Quick Commands

**Backend:**
```bash
cd backend
npm install
cp .env.example .env  # Edit with your values
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

**Frontend:**
```bash
npm install
# Create .env.local with: NEXT_PUBLIC_API_URL=http://localhost:3001
npm run dev
```

## 📁 Project Structure

```
├── backend/              # Express + TypeScript API server
│   ├── src/
│   │   ├── config/      # Environment configuration
│   │   ├── db/          # Prisma database client
│   │   ├── middleware/  # Rate limiting
│   │   ├── routes/      # API endpoints
│   │   ├── services/    # Email service (Resend)
│   │   └── index.ts     # Server entry point
│   └── prisma/          # Database schema
├── components/           # React components
├── app/                  # Next.js app directory
└── SETUP.md             # Detailed setup guide
```

## 🔑 Key Features

- ✅ **Contact Form** - Fully functional with validation
- ✅ **PostgreSQL Database** - Stores all submissions
- ✅ **Email Notifications** - Admin alerts via Resend
- ✅ **Auto-Reply** - Confirmation emails to submitters
- ✅ **Rate Limiting** - Spam protection
- ✅ **Production Ready** - Clean architecture, error handling

## 📧 Email Configuration

Admin notifications are sent to: **imnani2006@gmail.com**

This email address is:
- ✅ Configured in backend only
- ✅ Never exposed in frontend code
- ✅ Never shown in UI

## 🔐 Environment Variables

**Backend** (`backend/.env`):
- `DATABASE_URL` - PostgreSQL connection string
- `RESEND_API_KEY` - Resend API key
- `ADMIN_EMAIL` - Where notifications are sent
- `FROM_EMAIL` - Verified domain email
- `PORT` - Server port (default: 3001)
- `FRONTEND_URL` - Frontend URL for CORS

**Frontend** (`.env.local`):
- `NEXT_PUBLIC_API_URL` - Backend API URL

## 📚 Documentation

- [SETUP.md](./SETUP.md) - Complete setup guide
- [backend/README.md](./backend/README.md) - Backend API documentation

## 🛠️ Tech Stack

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion

**Backend:**
- Node.js + Express
- TypeScript
- PostgreSQL + Prisma
- Resend (Email)
- Zod (Validation)

## 📝 License

Private - Next Gen Labs
