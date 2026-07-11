# Lofy Assistant Console

Internal admin dashboard for the Lofy Assistant platform. Built with [Next.js](https://nextjs.org), it provides analytics, logs, finance views, and debug tools for managing users, messages, events, reminders, and memories.

## Getting Started

1. Copy `.env.example` to `.env` and fill in the required values.
2. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Unauthenticated visitors are redirected to the login page.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS, shadcn/ui
- **Data:** PostgreSQL (Prisma), MongoDB (Mongoose)
- **Auth:** JWT session cookies
