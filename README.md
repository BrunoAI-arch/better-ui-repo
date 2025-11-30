# Next.js Dashboard

A modern, production-ready dashboard application built with Next.js 14, TypeScript, TailwindCSS, and shadcn/ui.

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript
- ✅ TailwindCSS with dark/light mode
- ✅ shadcn/ui components
- ✅ Zustand for state management
- ✅ React Query for async data fetching
- ✅ PostgreSQL with Prisma ORM
- ✅ Edge-safe API routes
- ✅ Error boundaries
- ✅ Responsive layout with sidebar navigation

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your database:
   - Create a `.env` file in the root directory
   - Add your database connection string:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"
   ```

3. Generate Prisma client:
```bash
npm run db:generate
```

4. Push the schema to your database:
```bash
npm run db:push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app
  /(dashboard)      # Dashboard pages
  /api              # API routes
/components         # React components
/lib                # Utilities and stores
/styles             # Global styles
/types              # TypeScript types
/utils              # Helper functions
/prisma             # Prisma schema
```

## Pages

- `/dashboard` - Main dashboard with stats
- `/leads` - Lead management
- `/hub` - Project hub
- `/automations` - Automation management
- `/settings` - Settings page

## API Routes

- `GET /api/leads` - Fetch all leads
- `POST /api/leads` - Create a new lead
- `GET /api/automations` - Fetch all automations
- `POST /api/automations/toggle` - Toggle automation status
- `GET /api/projects` - Fetch all projects

## Build

```bash
npm run build
npm start
```

