# melodyBee portfolio (React + Vite)

## Run locally

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/

Public site: `/` Admin: `/#/admin`
With no `.env`, the app runs in DEMO MODE (content saved in this browser only, no real security).

## Turn on real login + cloud storage (Supabase, free tier)

1. Create a project at supabase.com.
2. Authentication > Users: add yourself (email + password). Authentication > Providers > Email: turn OFF "Allow new users to sign up".
3. SQL Editor: paste supabase.sql, replace YOUR_EMAIL with your admin email, run it.
4. Copy `.env.example` to `.env`; fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (Project Settings > API, the anon/public key only; never put the service_role key in this app).
5. Open /#/admin, sign in, then press Save once in Settings to publish your first content to the database.

## Deploy (Vercel or Netlify)

Push to GitHub, import the repo, build command `npm run build`, output `dist`, add the two env vars. Then manage content from any device at your-site/#/admin.

## Structure

src/content.js (seed data + data layer), Public.jsx, ProjectCard.jsx, Admin.jsx, ambient.js (bee/notes), fx.js, styles.css
