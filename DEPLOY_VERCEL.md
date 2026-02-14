# Deploying to Vercel

This project is configured to deploy on [Vercel](https://vercel.com).

## Steps

1. **Push your code to GitHub** (if you haven’t already).

2. **Import the project on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in.
   - Click **Add New… → Project** and import your Valentine-Venture repo.
   - Vercel will use the existing `vercel.json` (build command, output directory, rewrites).

3. **Set environment variables**
   - In the Vercel project: **Settings → Environment Variables**.
   - Add **`DATABASE_URL`** with your Postgres connection string (e.g. [Vercel Postgres](https://vercel.com/storage/postgres) or any Postgres host).
   - Without `DATABASE_URL`, the API will fail when saving responses (e.g. when someone clicks “Yes”).

4. **Deploy**
   - Click **Deploy**. Vercel will run `npm run build:vercel` (Vite build), serve the app from `dist/public`, and run the serverless function at `/api/responses`.

## What’s configured

- **Build:** `npm run build:vercel` (builds the React client with Vite).
- **Output:** `dist/public` (static SPA).
- **API:** `api/responses.ts` handles `POST /api/responses` (serverless).
- **SPA routing:** All non-API routes are rewritten to `index.html` so client-side routing works.

## Optional: database schema

If you use a real Postgres database, run the schema push once (e.g. locally with `DATABASE_URL` set):

```bash
npm run db:push
```

You can also run this in a one-off script or CI step with `DATABASE_URL` pointing at your Vercel Postgres (or other) database.
