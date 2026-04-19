# Befar – Setup Guide

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in (or create an account)
2. Click **"New project"**
3. Fill in:
   - **Name:** `befar`
   - **Database password:** (save this somewhere safe!)
   - **Region:** `West EU (Ireland)` – closest to Norway
4. Wait for the project to be provisioned (~2 minutes)

## 2. Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Paste the contents of `befar-db-schema.sql`
4. Click **Run** – this creates all tables, RLS policies, triggers, and seed data

## 3. Set Up Storage Buckets

In the Supabase dashboard, go to **Storage** and create these buckets:

| Bucket | Public | Purpose |
|--------|--------|---------|
| `floor-plans` | Yes | 2D floor plans from LiDAR scans |
| `inspection-photos` | No | Customer-uploaded photos (signed URLs) |
| `avatars` | Yes | User profile pictures |
| `quote-attachments` | No | Files attached to quotes |

## 4. Get Your API Keys

Go to **Settings → API** and copy:
- `Project URL` → this is your `NEXT_PUBLIC_SUPABASE_URL`
- `anon / public` key → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` key → this is your `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

## 5. Configure the Next.js Project

Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

## 6. Run the Dev Server

```bash
cd befar
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) – you should see the Befar landing page.

## 7. Enable Auth Providers

In Supabase dashboard → **Authentication → Providers**:
- Enable **Email** (already on by default)
- Optional: Enable **Phone (SMS)** via Twilio for OTP login

## 8. Set Up Email (Resend)

1. Create an account at [resend.com](https://resend.com)
2. Add and verify your domain
3. Get your API key
4. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_your-key-here
   ```

## Next Steps

Once everything is running, you can start building:
- The customer inspection flow (room scanning → questions → photos)
- The contractor dashboard (leads → quotes → messages)
- AI analysis integration with Claude API
