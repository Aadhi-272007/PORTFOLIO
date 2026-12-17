# Project Instructions

This is an independently hosted personal portfolio built with React 19 and TanStack Start using JavaScript.

## Technology
- React 19
- TanStack Start
- Vite and Nitro
- Neon PostgreSQL
- Vercel Blob
- Resend
- Vercel

## Project Rules

- Preserve the existing portfolio design and responsive layouts.
- Keep changes focused and avoid unnecessary rewrites.
- Use TanStack Start server functions for application data operations.
- Keep database access and secrets exclusively on the server.
- Use Neon PostgreSQL for persistent application data.
- Protect all admin operations with the existing admin authentication.
- Keep contact form submissions available in the private Admin Inbox.
- Send contact notifications through Resend.
- Use Vercel Blob for project image uploads.
- Validate user input on the server.
- Never expose passwords, API keys, database URLs or session tokens to the browser.
- Never commit `.env` files, credentials or private database backups.
- Do not reintroduce Base44 dependencies or platform-specific integrations.
- Do not replace working features with placeholder implementations.

## Commands

- `npm run dev` — local development
- `npm run build` — production build
- `npm run lint` — lint checks

## Deployment

The application is intended for deployment on Vercel.
Configure environment variables through Vercel project settings.
