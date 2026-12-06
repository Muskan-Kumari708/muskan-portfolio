# Muskan Kumari Portfolio

A responsive developer portfolio built with Next.js and TypeScript. Public profile and portfolio content are read from Supabase. The protected admin panel uses Supabase Auth and saves portfolio changes to Supabase.

## Features

- Public portfolio with profile, education, skills, projects, achievements, contact form, and responsive navigation
- Supabase Auth email/password login for the admin panel
- Admin profile and site settings editing
- Create, update, and remove projects, skill categories/items, education entries, and achievements
- Upload project images to the public Supabase Storage bucket named `project-images`
- Save contact form submissions in Supabase `messages` and send email notifications with Resend
- Admin Messages inbox with read/unread and delete actions
- Dark/light theme toggle
- SEO metadata, Person structured data, `robots.txt`, and `sitemap.xml`
- Loading, not-found, page error, and global error UI

The public page reads content through `lib/portfolio-data.ts`. If Supabase is not configured, its queries fail, or the required profile/settings rows are missing, the app uses the fallback content in `lib/data.ts`.

## Tech stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Zod
- Supabase PostgreSQL, Auth, and Storage
- Resend
- Vitest

## Local setup

Requirements: Node.js 20.9 or newer and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a Supabase project and complete the [Supabase setup](#supabase-setup) below.

3. Copy the example environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   Add your own project values to `.env.local`. Do not copy real credentials into source files.

4. Configure Resend if you want contact submissions to send email. See [Resend sender setup](#resend-sender-setup).

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000`. Admin sign-in is at `/admin/login`.

## Supabase setup

1. Create a Supabase project and note its project URL and publishable key.
2. Open the project's **SQL Editor**, then run [`supabase/schema.sql`](./supabase/schema.sql). It creates the portfolio tables and policies, seeds the current portfolio data, and creates the `project-images` storage bucket and policies.
3. In **Authentication → Users**, create the admin user with an email and password. Use the same email in the SQL statement below, replacing the example address:

   ```sql
   insert into public.admin_users (user_id)
   select id
   from auth.users
   where email = 'admin@example.com'
   on conflict (user_id) do nothing;
   ```

   Confirm the statement added one row. The account must have a matching `admin_users.user_id` to use the admin panel.
4. The schema script creates the public `project-images` bucket. Public visitors can read uploaded images; only authenticated admins can upload, update, or delete them.
5. Add the environment variables described below to `.env.local`.

The schema script is safe to rerun for its policies, triggers, and seeded rows. Portfolio seed rows with matching IDs are updated to the values in the script.

## Environment variables

These are the variables present in [`.env.example`](./.env.example). Replace placeholders locally or in the deployment dashboard; do not put real values in this README.

| Variable | Purpose | Public or secret |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, structured data, sitemap, and robots. Use the local origin for development and the deployed HTTPS origin in production. | Public configuration |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL used by the browser and server clients. | Public configuration |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key used by the browser and server clients; access is controlled by RLS. | Public key; not a secret |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role key. The current app does not read or require it. If used by future server-only code, it must stay server-side and must never use a `NEXT_PUBLIC_` prefix. | Secret; currently unused |
| `RESEND_API_KEY` | API key used by the contact route to send notification email. | Server-side secret |
| `CONTACT_NOTIFY_EMAIL` | Destination inbox for contact form notifications. | Server-side configuration; not an API secret |

Never commit `.env.local` or any real API key, password, or service-role key. `.env.local` is ignored by Git.

## Vercel deployment

1. Import the Git repository into Vercel.
2. In **Project Settings → Environment Variables**, set the variables from the table above for the environments you use. `SUPABASE_SERVICE_ROLE_KEY` is not required by the current application.
3. Set `NEXT_PUBLIC_SITE_URL` to the deployed HTTPS URL. Add the Supabase project URL and publishable key. Add the Resend key and recipient inbox if the contact email feature should be enabled.
4. Confirm the Supabase schema, RLS policies, admin user mapping, and Resend sender are configured.
5. Deploy. Redeploy after changing environment variables so the deployment loads the new values.

`vercel.json` configures the `bom1` (Mumbai) region.

## Resend sender setup

The contact route currently sends from `Muskan Kumari Portfolio <onboarding@resend.dev>`. Resend's onboarding sender only delivers to the email address associated with the Resend account. To send to another inbox, verify a custom domain in Resend and change the `from` address in `app/api/contact/route.ts` to an address on that verified domain. The visitor's email is used as `Reply-To`.

The contact API saves the message before sending email. If saving fails, it returns an error and does not send. If email delivery fails after the save, the message remains available in the admin inbox.

## Security notes

- Row Level Security is enabled for portfolio, messages, and admin tables in the schema. Public visitors can read portfolio content and insert contact messages; admin writes and message management require an authenticated admin membership.
- `proxy.ts` checks the Supabase Auth user and their `admin_users` row before allowing protected admin routes. The protected admin layout checks them again.
- The application uses the Supabase publishable key with RLS. The service-role key is not used by current application code and must not be exposed if it is ever added to server-only code.
- Contact requests validate the origin, content type, size, and form fields, and check a honeypot field.
- Contact rate limiting allows up to five attempts per IP per 15-minute window in each running server process. It is in-memory, so it is not shared across serverless instances and may reset when a process restarts.
- `robots.txt` disallows `/admin` and `/api`; crawler rules are not access control. Admin access is enforced by authentication, membership checks, and RLS.

## Project structure

```text
app/
  admin/
    (protected)/
      achievements/page.tsx
      dashboard/page.tsx
      education/page.tsx
      messages/page.tsx
      profile/page.tsx
      projects/page.tsx
      settings/page.tsx
      skills/page.tsx
    login/page.tsx
  api/contact/route.ts
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  admin/
    pages/
  public/
  shared/
lib/
  supabase/
    browser.ts
    server.ts
  admin-messages.ts
  contact-rate-limit.ts
  data.ts
  portfolio-data.ts
  validation.ts
public/
  images/projects/
  Muskan_Kumari_Resume.pdf
  profile.jpg
supabase/
  schema.sql
tests/
  admin-messages.test.ts
  contact-api.test.ts
  contact-rate-limit.test.ts
  contact-validation.test.ts
  proxy-admin-auth.test.ts
types/
  portfolio.ts
proxy.ts
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite |
