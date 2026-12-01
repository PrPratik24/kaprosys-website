# Domain + GitHub setup for Kaprosys

Use this checklist after you push the new site.

## 1) Decide the public domain

Examples:

- `kaprosys.in`
- `www.kaprosys.in`

Update these to match:

- `NEXT_PUBLIC_SITE_URL`
- `src/lib/site.ts` → `url`
- `public/robots.txt`
- `public/.well-known/security.txt`

## 2) Create a company email (required security fix)

Do **not** use `prpratik24@gmail.com` or any personal inbox on the website.

Create one of:

- `hello@yourdomain.com`
- `contact@yourdomain.com`
- `info@yourdomain.com`

Then set:

```bash
CONTACT_EMAIL=hello@yourdomain.com
NEXT_PUBLIC_CONTACT_EMAIL=hello@yourdomain.com
```

## 3) Recommended hosting path (GitHub repo → Vercel → domain)

1. Push this code to your GitHub repository (new repo or replace `kaprosys-website`).
2. Import the GitHub repo in Vercel.
3. Add the env vars above in Vercel → Settings → Environment Variables.
4. Deploy.
5. Vercel → Domains → add `yourdomain.com` and `www.yourdomain.com`.
6. At your DNS provider, add the records Vercel shows.
7. Wait for HTTPS to become active.

## 4) If you stay on GitHub Pages

GitHub Pages cannot run `/api/contact`.

Better options:

- Move the same GitHub repo to Vercel (keeps GitHub as source of truth)
- Or keep Pages only for a brochure site and accept client-side FormSubmit with the **company** email

GitHub Pages custom domain steps:

1. Repo → Settings → Pages
2. Add custom domain
3. Create DNS records GitHub requests
4. Enable “Enforce HTTPS”

## 5) Remove personal-email exposure from the old site

After the new site is live, confirm these are gone:

- Form action containing `@gmail.com`
- Any mailto links to personal accounts
- Old `index.html` / `about.html` / `services.html` links that 404

Old paths are redirected in this app:

- `/index.html` → `/`
- `/about.html` → `/about`
- `/services.html` → `/services`
