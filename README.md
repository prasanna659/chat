# BotBundle

A production-ready SaaS platform for selling digital chatbot asset packs.

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** + Shadcn/ui components
- **Prisma** + PostgreSQL
- **Clerk** – Authentication (email, password, Google)
- **Razorpay** – Payments (INR)
- **Sonner** – Toast notifications

---

## Local Setup

### 1. Prerequisites

- Node.js 18+
- PostgreSQL database (local or [Neon](https://neon.tech) / [Supabase](https://supabase.com))
- Clerk account → [clerk.com](https://clerk.com)
- Razorpay account → [razorpay.com](https://razorpay.com)

### 2. Clone & Install

```bash
git clone <your-repo>
cd botbundle
npm install
```

### 3. Environment Variables

Copy `.env.example` to `.env` and fill in all values:

```bash
cp .env.example .env
```

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | Your PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Dashboard → API Keys |
| `CLERK_SECRET_KEY` | Clerk Dashboard → API Keys |
| `RAZORPAY_KEY_ID` | Razorpay Dashboard → Settings → API Keys |
| `RAZORPAY_KEY_SECRET` | Razorpay Dashboard → Settings → API Keys |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Same as `RAZORPAY_KEY_ID` |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay Dashboard → Webhooks → Secret |
| `ADMIN_CLERK_USER_ID` | Clerk Dashboard → Users → your user ID |

### 4. Database Setup

```bash
npm run db:push      # Push schema to database
npm run db:generate  # Generate Prisma client
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Setting Up Admin Access

1. Sign up on your app at `/sign-up`
2. Go to [Clerk Dashboard](https://dashboard.clerk.com) → Users
3. Copy your User ID (starts with `user_`)
4. Add it to `.env` as `ADMIN_CLERK_USER_ID=user_xxxx`
5. Restart the dev server
6. Visit `/admin` — you now have admin access

---

## Razorpay Webhook Setup

1. Go to Razorpay Dashboard → Settings → Webhooks
2. Add webhook URL: `https://yourdomain.com/api/webhooks/razorpay`
3. Select events: `payment.captured`, `payment.failed`
4. Copy the webhook secret to `RAZORPAY_WEBHOOK_SECRET`

For local testing, use [ngrok](https://ngrok.com):
```bash
ngrok http 3000
# Use the https URL as your webhook endpoint
```

---

## Deployment (Vercel)

```bash
npm install -g vercel
vercel
```

Add all environment variables in Vercel Dashboard → Project → Settings → Environment Variables.

After deploying, run:
```bash
vercel env pull .env.local
npm run db:push
```

---

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Home, Bundles pages
│   ├── (user)/dashboard/  # User panel (purchases, profile)
│   ├── admin/             # Admin panel
│   ├── api/               # API routes
│   │   ├── admin/         # Bundle & content management
│   │   ├── payment/       # Razorpay order creation & verification
│   │   └── webhooks/      # Razorpay & Clerk webhooks
│   ├── sign-in/
│   └── sign-up/
├── components/
│   ├── ui/                # Shadcn UI primitives
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── bundle-card.tsx
│   ├── bundle-form.tsx
│   └── buy-button.tsx
└── lib/
    ├── prisma.ts
    ├── auth.ts
    ├── razorpay.ts
    ├── site-content.ts
    └── utils.ts
```

---

## Payment Flow

1. User clicks "Buy Now" → `POST /api/payment/create-order` creates Razorpay order + pending Purchase record
2. Razorpay checkout opens in browser
3. On success → `POST /api/payment/verify` verifies HMAC signature → marks Purchase as COMPLETED
4. User is immediately redirected to Google Drive link + `/dashboard/purchases`
5. Razorpay webhook (`/api/webhooks/razorpay`) provides a backup confirmation

## Google Drive Setup

For each bundle's Drive link:
1. Upload your assets to a Google Drive folder
2. Right-click folder → Share → Change to "Anyone with the link" → Viewer
3. Copy the link and paste it in the bundle's Drive Link field
