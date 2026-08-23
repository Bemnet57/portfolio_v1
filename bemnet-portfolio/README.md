# Bemnet Asseged — Portfolio

React + TypeScript + Tailwind CSS, built with Vite.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
```

## Before you deploy

- Swap `public/images/profile.svg` for a real photo (`profile.jpg`) and update the
  `src` in `src/components/sections/About.tsx`.
- Drop your real CV at `public/resume.pdf` (the "Download CV" button links to `/resume.pdf`).
- Update the GitHub/LinkedIn/email links in `Sidebar.tsx` and `Contact.tsx`.
- Add real project thumbnails to `public/images/projects/` and reference them via
  the `image` field in `src/data/projects.ts` (each project currently falls back
  to a CSS gradient placeholder).
- All page copy lives in `src/data/*.ts` — edit those files rather than the
  components to update content.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel — framework preset "Vite" is auto-detected.
3. Build command: `npm run build`, output directory: `dist` (Vercel fills these in
   automatically).
4. Deploy. Every push to `main` redeploys automatically.

## Contact form / backend

The "Send Me a Message" button currently opens a `mailto:` link, so no backend
is required to ship this site. If you'd rather have an in-page form that
delivers to your inbox, see the note in the chat where this was built for a
recommendation — short version: a single small API endpoint (Spring Boot or
Django, or a Vercel serverless function) that accepts `{ name, email, message }`
and sends it via an email API (Resend, SendGrid) is enough; you don't need a
database for that.
