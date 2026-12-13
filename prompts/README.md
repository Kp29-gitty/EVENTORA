EVENTORA – Event Discovery and Ticket Booking Platform

1. Project Overview

EVENTORA is a full-stack web application developed for discovering events and booking tickets online. It allows users to explore events, search and filter events, book tickets, view booking details, access digital QR tickets, and cancel eligible bookings.

The platform also provides administrator functionality for creating and managing event listings.

2. Key Features

User Features

- User registration and login.
- Browse upcoming events.
- Search events by name, venue, or category.
- Filter events by category.
- Sort events by date and ticket price.
- Book tickets.
- View booking history.
- Cancel eligible bookings.
- Generate digital QR tickets.
- Download QR tickets as SVG files.

Administrator Features

- Administrator authentication.
- Create new events.
- View available events.

3. Technology Stack

Frontend

- React.js
- TypeScript
- Vite
- CSS

Backend

- Node.js
- Express.js
- TypeScript
- REST API

Database

- PostgreSQL
- Prisma ORM

Authentication and Security

- JWT authentication
- bcrypt password hashing
- Role-based authorization
- Zod input validation

Testing

- Vitest

4. Project Structure

eventora/
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   └── package.json
├── documentation/
├── prompts/
├── screenshots/
└── README.md

5. Application Setup

Prerequisites

- Node.js
- PostgreSQL
- VS Code
- npm

Backend Setup

cd backend
npm install

Configure the backend ".env" file with the PostgreSQL database URL, JWT secret, port, and frontend URL.

Run database migrations:

npx prisma migrate dev

Seed sample events:

npm run db:seed

Start the backend:

npm run dev

Frontend Setup

Open another terminal:

cd frontend
npm install

Configure the frontend ".env" file:

VITE_API_URL=http://localhost:4000/api

Start the frontend:

npm run dev

Open the local URL displayed by Vite in your browser.

6. Database Models

The application uses the following primary database models:

- User: Stores user information, authentication details, and roles.
- Event: Stores event information, venue, date, ticket price, and seat availability.
- Booking: Stores booking details, ticket quantity, total price, booking status, and cancellation information.

7. API Overview

The backend provides REST API functionality for:

- User registration and login.
- Retrieving and searching events.
- Creating and updating event listings.
- Booking tickets.
- Retrieving user bookings.
- Cancelling bookings.

8. Security

- Passwords are hashed using bcrypt.
- JWT tokens are used for authenticated requests.
- Role-based access restricts administrator operations.
- Zod validates event input.
- Prisma ORM is used for database operations.

9. Conclusion

EVENTORA demonstrates the development of a full-stack event discovery and ticket-booking application with authentication, database integration, booking management, administrator functionality, and digital ticket generation.Place the complete, unedited exports of every AI conversation used for this assessment in this directory, in the original format. Do not summarise or edit them. Redact credentials and personal information only as permitted by the assessment instructions. This placeholder is not a substitute for the required conversation exports.
My AI Usage

AI Tools Used

- ChatGPT (OpenAI)

How AI Was Used

ChatGPT was used as an AI assistant throughout the development of EVENTORA.

Its assistance included:

- Understanding backend API development using Node.js, Express and TypeScript.
- Improving frontend functionality and user interface components.
- Understanding authentication, authorization and booking workflows.
- Reviewing business rules and suggesting validation improvements.


My Experience and Reflection

Using AI accelerated development and helped me understand technical issues more effectively. It was particularly useful when troubleshooting database connectivity.

However, AI-generated suggestions were not accepted blindly. I reviewed the suggested changes, integrated them into the project and manually verified important application workflows.

This experience helped me improve my debugging, problem-solving and full-stack development skills while understanding the importance of reviewing and testing AI-assisted code.