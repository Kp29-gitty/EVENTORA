# EVENTORA — Discover Moments. Book Experiences.

EVENTORA is a full-stack event discovery and ticket-booking application created for the Incubyte Event Ticket Booking System assessment. It includes a React/TypeScript frontend, Express/TypeScript REST API, PostgreSQL persistence through Prisma, JWT authentication, and automated business-rule tests.

> Important: The frontend includes a curated demo catalogue so the experience can be explored before a database is configured. Real registration, authentication, event persistence and bookings require the backend and PostgreSQL to be running.

## Technology
- Frontend: React 18, TypeScript, Vite, custom CSS
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT and bcrypt
- Validation: Zod
- Tests: Vitest

## Project structure
- `frontend/` — React application and responsive page layouts
- `backend/` — REST API, middleware, Prisma schema and tests
- `prompts/` — place complete, unedited AI conversation exports here
- `screenshots/` — capture screenshots of the running application here
- `.env.example` — environment variable template

## Prerequisites
Install Node.js 20 or newer and PostgreSQL. Create a PostgreSQL database named `eventora`.

## Setup
1. Copy `.env.example` to `backend/.env` and update `DATABASE_URL` and `JWT_SECRET`.
2. Install root tooling: `npm install`.
3. Install backend dependencies: `cd backend && npm install`.
4. Generate Prisma client: `npx prisma generate`.
5. Create database tables: `npx prisma migrate dev --name init`.
6. Install frontend dependencies: `cd ../frontend && npm install`.
7. Start the API in one terminal: `cd backend && npm run dev`.
8. Start the frontend in another terminal: `cd frontend && npm run dev`.
9. Open the Vite URL, normally `http://localhost:5173`.

For frontend production builds, set `VITE_API_URL` to the deployed API base URL ending in `/api`, then run `npm run build` inside `frontend/`.

## API endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/events` | Public |
| GET | `/api/events/search?q=&category=` | Public |
| POST | `/api/events` | Admin |
| PUT | `/api/events/:id` | Admin |
| DELETE | `/api/events/:id` | Admin |
| POST | `/api/events/:id/book` | Authenticated |
| POST | `/api/events/:id/add-seats` | Admin |
| GET | `/api/bookings/me` | Authenticated |
| POST | `/api/bookings/:id/cancel` | Booking owner |
| GET | `/api/health` | Public |

## Example event payload
```json
{
  "code": "EV-CONCERT-001",
  "name": "Neon Frequencies",
  "description": "An immersive evening of live electronic music and visual art.",
  "venue": "The Dome, Mumbai",
  "category": "Music",
  "startsAt": "2027-01-17T19:30:00.000Z",
  "price": 1499,
  "seatsAvailable": 120,
  "imageUrl": "https://example.com/event.jpg"
}
```

## Tests
Run `npm test --prefix backend`. The current test file covers pure ticket quantity and cancellation rules. Add database-backed integration tests for authentication, authorization, concurrent seat reservations, event CRUD and booking ownership before treating the application as assessment-complete. A test report must reflect the actual command output.

## Security and implementation notes
- Passwords are hashed with bcrypt.
- JWTs are required for protected routes.
- Admin-only event mutations use role middleware.
- Event codes are unique in PostgreSQL.
- Booking and seat decrement are performed in a Prisma transaction.
- Booking records preserve the unit price at booking time.
- Cancellation checks booking ownership, status and event start time, then restores seats in a transaction.
- For production, use a strong secret, HTTPS, restricted CORS origins, rate limiting, structured logging and a managed PostgreSQL service.

## My AI Usage
This project was developed with AI assistance. The candidate must accurately record the AI tools used, the tasks they assisted with (for example architecture brainstorming, code scaffolding, test drafting and debugging), the candidate's own review and modifications, and a reflection on the impact of AI on the workflow. Add the complete, unedited conversation exports for every assessment-related AI session to `prompts/`. Do not replace original exports with summaries. Add AI co-author trailers to AI-assisted Git commits in accordance with the assessment instructions.

## Current implementation status
This repository is a generated starter implementation, not a claim of completed verification. Before submission, install dependencies, configure PostgreSQL, run migrations, execute tests, manually verify each required user journey, improve admin UI workflows, add integration tests and capture genuine screenshots. Do not claim deployment or passing tests until verified.
