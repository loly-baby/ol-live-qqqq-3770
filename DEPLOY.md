# Deployment Notes

## Local preview
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Vercel
- Framework: Next.js
- Build command: `npm run build`
- Output: default
- Environment variables:
  - `NEXT_PUBLIC_SITE_URL`
  - `RESEND_API_KEY` (optional)
  - `CONTACT_TO_EMAIL` (optional)
  - `CONTACT_FROM_EMAIL` (optional)

## VPS / Docker
```bash
docker build -t clipops-website .
docker run -p 3000:3000 --env-file .env.local clipops-website
```

## Contact form behavior
- Works immediately with success feedback.
- Sends real email only when Resend variables are configured.

## Launch checklist
- Replace placeholder email addresses and phone number.
- Set your production domain in `NEXT_PUBLIC_SITE_URL`.
- Connect analytics.
- Configure email sending domain.
- Add privacy policy and terms pages if needed.
