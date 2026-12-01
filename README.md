# Kaprosys Innovations website

Polished company website for **Kaprosys Innovations (OPC) Private Limited** — multi-domain IT, cloud, AI, networking, workforce, and infrastructure services.

Built with Next.js, TypeScript, and Tailwind CSS.

## What’s included

- Company-grade UI with consistent Home / Services / About / Contact navigation
- Full-bleed photographic hero and clearer brand presence
- Old HTML routes redirected (`/about.html` → `/about`, etc.)
- Contact form that uses a **company inbox**, not a personal Gmail
- Security headers (CSP, clickjacking protection, MIME sniffing protection)
- Honeypot spam protection on the contact form
- GitHub Actions build check

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://127.0.0.1:3457](http://127.0.0.1:3457) if you start with the script below, or the URL printed by `next dev`.

```bash
npm run dev -- --port 3457 --hostname 127.0.0.1
```

## Important security fix

The previous GitHub Pages site posted the contact form to:

`https://formsubmit.co/prpratik24@gmail.com`

That exposed a **personal** inbox on a company website. This project defaults to a company address:

`hello@kaprosys.in`

### What you must change on GitHub / hosting

1. Create a real mailbox on your domain, for example `hello@yourdomain.com` or `contact@yourdomain.com`.
2. Set these values in your host / GitHub Actions secrets & variables:
   - `CONTACT_EMAIL`
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`
3. Activate FormSubmit once by sending a test message (FormSubmit emails a confirmation link the first time).
4. Do **not** put `@gmail.com` / `@yahoo.com` personal addresses in the site config.

Also update `src/lib/site.ts` if your legal address or domain copy changes.

## Deploy options

### Option A — Recommended for this Next.js app (Vercel + GitHub)

1. Push this repository to GitHub (or replace the contents of `PrPratik24/kaprosys-website`).
2. Import the repo in [Vercel](https://vercel.com).
3. Add environment variables from `.env.example`.
4. In Vercel → Project → Domains, add `kaprosys.in` / `www.kaprosys.in`.
5. At your domain registrar, create the DNS records Vercel shows (usually an `A` record / `CNAME`).

This keeps the secure `/api/contact` route working.

### Option B — Keep GitHub Pages

GitHub Pages serves static files and does **not** run the Next.js API route.

If you insist on GitHub Pages:

1. Prefer Option A for contact-form security and redirects.
2. Or host a static export and accept that the browser will call FormSubmit with your **company** email (still better than personal Gmail).

## Map your custom domain (checklist)

1. Buy/manage domain at your registrar (GoDaddy, Namecheap, Google Domains, etc.).
2. Point DNS:
   - Vercel: use the records Vercel provides
   - GitHub Pages: add a `CNAME` file with `kaprosys.in` and set DNS `A`/`CNAME` per [GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
3. Enable HTTPS after DNS propagates.
4. Set `NEXT_PUBLIC_SITE_URL` to `https://your-domain`.
5. Create the company email mailbox on the same domain.

## Replacing the old site on GitHub

Your previous live site:

- Repo: `https://github.com/PrPratik24/kaprosys-website`
- URL: `https://prpratik24.github.io/kaprosys-website/`

To replace it:

1. Create a new branch or clone that repo.
2. Remove the old `index.html` / `about.html` / `services.html` stack.
3. Copy this project in as the new root.
4. Push to `main`.
5. Switch hosting to Vercel (recommended) or reconfigure Pages.

## Brand / content notes

- Brand color retained from your logo maroon (`#8B1C4A`).
- Registered office and CIN are shown for company credibility.
- Contact page explicitly states inquiries go to the company inbox.
