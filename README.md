# Muskan Kumari Portfolio

A responsive, single-page developer portfolio built with Next.js. Public portfolio content lives in TypeScript source in `lib/data.ts`; there is no database. Contact form submissions are emailed through Resend. The protected admin area is a demo editor: it saves changes in the current browser's `localStorage` and does not update the public website.

## Tech stack

- Next.js App Router and React
- TypeScript with strict checking
- Tailwind CSS
- Zod validation
- Resend for contact email
- `jose` signed admin sessions
- Vercel deployment in the Mumbai region (`bom1`)

## Features

- Responsive portfolio from Navbar through Footer, with dark/light theme toggle
- Profile, education, skills, projects, achievements, contact form and SEO metadata
- Generated sitemap and robots file; admin pages are excluded from indexing
- Loading, not-found, page error and global error UI
- Contact form sends validated messages through Resend; messages are not stored by this app
- Admin login with signed HTTP-only session cookie, same-origin checks and basic login throttling
- Demo admin editors for profile, projects, skills, education, achievements and settings
- Admin demo edits are stored only in this browser and do not change the public portfolio

## How to update portfolio content

Public portfolio content lives in `lib/data.ts`. Edit the relevant profile, settings, projects, skills, education or achievements data in that file, then commit and push the change to GitHub. When the Vercel project is connected to that repository, Vercel automatically builds and deploys the updated site.

## Local setup

Use Node.js 20 or newer and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local`:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   On macOS or Linux, use `cp .env.example .env.local`.

3. Fill in the environment variables listed below. Generate a session secret with:

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`. Admin sign-in is at `/admin/login`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin used by metadata, sitemap and robots. Use `http://localhost:3000` locally and the deployed HTTPS URL in production. |
| `RESEND_API_KEY` | Server-side Resend API key used to send contact messages. Keep it private. |
| `CONTACT_NOTIFY_EMAIL` | Inbox that receives contact form messages. |
| `ADMIN_USERNAME` | Username required to sign in to the admin area. |
| `ADMIN_PASSWORD` | Password required to sign in to the admin area. Keep it private. |
| `ADMIN_SESSION_SECRET` | Secret used to sign and verify admin session tokens. Use at least 32 random characters; generate one with the command above. |

`.env.example` contains placeholders only. Never commit `.env.local` or put secrets in source code.

## Vercel deployment

1. Push the project to a Git repository and import that repository in Vercel.
2. In the Vercel project dashboard, open **Settings → Environment Variables**.
3. Add every variable from the table above for each environment where the site will run (Production, Preview and/or Development). Set `NEXT_PUBLIC_SITE_URL` to the correct HTTPS origin for that deployment. Set `CONTACT_NOTIFY_EMAIL` to the inbox that should receive messages.
4. Confirm the Resend API key is active and the sender setup below is appropriate for the recipient.
5. Deploy the project.
6. After changing any Vercel environment variable, redeploy so the new value is loaded.

`vercel.json` configures the deployment region as `bom1` (Mumbai).

### Resend sender setup

The contact route currently sends from `onboarding@resend.dev`. Resend's onboarding sender only delivers to the email address used to create the Resend account. To deliver to a different recipient, verify a custom domain in Resend and change the `from` address in `app/api/contact/route.ts` to an address on that verified domain. Keep the visitor's address in `Reply-To` so replies go to them.

## Admin and security notes

- The admin area is a demo only. Editors save data in this browser's `localStorage`; the data is not shared across browsers and does not change the public website, whose content comes from `lib/data.ts`.
- The Messages admin page is informational. Real contact messages are sent by email through Resend and are not stored on the server or shown in an admin inbox.
- Admin login and contact email sending each allow up to five attempts per IP per 15-minute window in each running server process. These are in-memory limits; on serverless hosting they are less strict because requests can reach different instances and the state is not shared.
- Admin session cookies use `HttpOnly` and `SameSite=Strict`; `Secure` is enabled in production. The signed session expires after eight hours.
- Contact requests also check the request origin, validate input, check a honeypot field and limit the request body size. The in-memory limit may reset when a serverless instance restarts or route requests to another instance.
- `robots.txt` disallows `/admin` and `/api`; all `/admin` pages also include `noindex,nofollow`. The sitemap contains only the public home page. These crawler directives are not access control; admin access is protected by the signed session.
- Do not commit `.env.local`. It is ignored by Git.

## Profile image

The current profile photo is stored at `public/profile.jpg`, and `lib/data.ts` points to it with `profile.imageUrl: "/profile.jpg"`. To replace it, put the new image at `public/profile.jpg` (keeping the same filename), or update `profile.imageUrl` in `lib/data.ts` to match the new file path. If the image cannot load, the site shows an `MK` placeholder.

## Project structure

```text
app/
  admin/                 Admin metadata and routes
    (protected)/         Authenticated dashboard and demo pages
  api/
    admin/               Login and logout handlers
    contact/             Resend contact handler
  page.tsx               Public portfolio page
  robots.ts              Crawler rules
  sitemap.ts             Public sitemap
components/
  admin/                 Admin shell, demo editors and localStorage hook
  public/                Portfolio sections
  shared/                Theme, loading and error UI
lib/
  data.ts                Public portfolio content
  admin-demo-data.ts     Demo schemas and browser-storage defaults
  admin-session.ts       Signed session helpers
  validation.ts          Zod request schemas
proxy.ts                 Security headers and admin session redirect
public/                  Static assets, including profile.jpg and the resume PDF
```
