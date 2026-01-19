# Next Gen Labs Backend API

Production-ready backend API for handling contact form submissions.

## 🏗️ Architecture

```
backend/
├── src/
│   ├── config/          # Environment configuration
│   ├── db/              # Prisma database client
│   ├── middleware/      # Express middleware (rate limiting)
│   ├── routes/          # API route handlers
│   ├── services/        # Business logic (email service)
│   └── index.ts         # Express server entry point
├── prisma/
│   └── schema.prisma    # Database schema
├── .env.example         # Environment variables template
└── package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/pnpm
- PostgreSQL database (local or cloud)
- Resend API account (for email)

### 1. Install Dependencies

```bash
cd backend
npm install
# or
pnpm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your actual values:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/nextgenlabs?schema=public"

# Email Service (Resend)
RESEND_API_KEY="re_your_api_key_here"
ADMIN_EMAIL="imnani2006@gmail.com"
FROM_EMAIL="noreply@yourdomain.com"

# Server
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL="http://localhost:3000"
```

**Important Notes:**
- `ADMIN_EMAIL`: This is where contact form notifications are sent (never exposed in frontend)
- `FROM_EMAIL`: Must be a verified domain in Resend
- `DATABASE_URL`: Your PostgreSQL connection string

### 3. Set Up Database

Generate Prisma client:

```bash
npm run prisma:generate
```

Run migrations to create the database schema:

```bash
npm run prisma:migrate
```

This creates the `contact_submissions` table with:
- `id` (auto-increment)
- `school_name`
- `contact_person`
- `email`
- `phone` (optional)
- `message`
- `created_at`

### 4. Run the Server

**Development mode** (with hot reload):

```bash
npm run dev
```

**Production mode**:

```bash
npm run build
npm start
```

The server will start on `http://localhost:3001` (or your configured PORT).

## 📧 Email Configuration

### Using Resend (Recommended)

1. Sign up at [resend.com](https://resend.com)
2. Create an API key
3. Verify your domain (for `FROM_EMAIL`)
4. Add the API key to `.env` as `RESEND_API_KEY`

### Email Flow

When a contact form is submitted:

1. **Admin Alert** → Sent to `ADMIN_EMAIL` (imnani2006@gmail.com)
   - Includes all form data
   - Formatted HTML email
   - Never exposed in frontend code

2. **Auto-Reply** → Sent to the submitter
   - Confirmation message
   - Sent asynchronously (doesn't block the request)

## 🔒 Security Features

- **Rate Limiting**: 5 submissions per 15 minutes per IP
- **Input Validation**: Zod schema validation on all inputs
- **Data Sanitization**: Phone numbers sanitized, emails normalized
- **CORS**: Configured to only allow requests from `FRONTEND_URL`
- **Environment Variables**: All secrets stored in `.env` (never committed)

## 📡 API Endpoints

### POST /api/contact

Submit a contact form.

**Request Body:**
```json
{
  "schoolName": "Example School",
  "contactPerson": "John Doe",
  "email": "john@example.com",
  "phone": "+1 555-123-4567",  // optional
  "message": "Interested in your services..."
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Thank you for your message. We'll get back to you soon!"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🌐 Frontend Integration

The frontend is configured to call the backend API. Set the API URL:

**Development:**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Production:**
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

The contact form automatically connects to `/api/contact` endpoint.

## 🚢 Deployment

### Option 1: Vercel / Railway / Render

1. Push code to GitHub
2. Connect your repository
3. Set environment variables in the platform dashboard
4. Deploy

### Option 2: Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "start"]
```

### Option 3: Traditional Server

1. Build the project: `npm run build`
2. Set up PM2 or similar process manager
3. Configure reverse proxy (nginx) if needed
4. Set environment variables
5. Run migrations: `npm run prisma:migrate`

### Database Migration in Production

Before deploying, ensure your production database is migrated:

```bash
DATABASE_URL="your_production_url" npm run prisma:migrate deploy
```

## 🔍 Troubleshooting

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check firewall/network settings

### Email Not Sending

- Verify `RESEND_API_KEY` is correct
- Ensure `FROM_EMAIL` domain is verified in Resend
- Check Resend dashboard for delivery status
- Check server logs for error messages

### CORS Errors

- Ensure `FRONTEND_URL` matches your frontend domain exactly
- Include protocol (`http://` or `https://`)
- No trailing slash

## 📝 Development Commands

```bash
# Run in development mode
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio
```

## 🛠️ Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL + Prisma ORM
- **Email**: Resend
- **Validation**: Zod
- **Rate Limiting**: express-rate-limit

## 📄 License

Private - Next Gen Labs
