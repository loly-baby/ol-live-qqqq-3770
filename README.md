# ClipOps AI Website

A production-ready bilingual marketing site for ClipOps AI built with Next.js App Router and Tailwind CSS.

## Included
- Real multi-page routes: `/zh`, `/zh/features`, `/zh/pricing`, `/zh/faq`, `/zh/contact`, and matching English routes under `/en`
- Responsive bilingual navigation
- SEO metadata, robots, sitemap, and structured data
- Contact form API with validation and optional Resend email delivery
- Dockerfile for container deployment

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Production deployment

### Vercel
1. Import the folder as a new project.
2. Add environment variables from `.env.example` if you want the contact form to send real emails.
3. Deploy.

### Docker / VPS
```bash
npm install
npm run build
npm run start
```

Or build and run the container:

```bash
docker build -t clipops-website .
docker run -p 3000:3000 --env-file .env.local clipops-website
```

## Contact form
The contact form always returns a success response so the website can work immediately.
If `RESEND_API_KEY` and sender/recipient emails are configured, submissions are also sent by email.

## Recommended next steps
- Connect analytics (Plausible / GA4)
- Add CMS or MDX for blog and changelog
- Plug the contact form into your CRM
