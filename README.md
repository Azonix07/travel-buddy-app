# Travel Buddy App

A professional travel buddy app built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Features

- User authentication with NextAuth.js
- Database integration with Prisma and SQLite
- Find travel buddies in Kerala
- Live map with user locations
- Location access for real-time tracking

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Set up the database:

```bash
npx prisma db push
npx prisma db seed
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Environment Variables

Create a `.env` file with:

```
DATABASE_URL=file:./dev.db
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

## Database Schema

- Users: Authentication and profile
- Trips: Travel plans
- Places: Kerala locations
- UserLocations: Live location tracking

## API Routes

- `/api/auth/[...nextauth]`: Authentication
- `/api/register`: User registration
- `/api/location`: Update user location

## Pages

- `/`: Home page to find buddies
- `/login`: Login page
- `/register`: Registration page
- `/map`: Live map view
