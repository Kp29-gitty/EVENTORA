EVENTORA – System Architecture

1. Architecture Overview

EVENTORA follows a three-tier client-server architecture consisting of:

1. Presentation Layer
2. Application Layer
3. Database Layer

These layers work together to provide event discovery, authentication, ticket booking, and booking management.

2. Presentation Layer – Frontend

Technologies: React, TypeScript, Vite, CSS

Responsibilities:

- Display the user interface.
- Handle user registration and login.
- Display available events.
- Provide search, filtering, and sorting.
- Handle ticket booking.
- Display booking history and digital QR tickets.
- Provide administrator event creation interface.

3. Application Layer – Backend

Technologies: Node.js, Express.js, TypeScript

Responsibilities:

- Process HTTP requests.
- Implement REST API endpoints.
- Authenticate users using JWT.
- Authorize administrator operations.
- Validate incoming data using Zod.
- Manage ticket booking and cancellation.
- Generate responses for frontend requests.

4. Database Layer

Technologies: PostgreSQL, Prisma ORM

The database maintains three primary entities:

- User
- Event
- Booking

Prisma ORM provides communication between the backend application and PostgreSQL.

5. System Communication

The application follows this communication flow:

+-----------------------+
|       User            |
+-----------------------+
            |
            v
+-----------------------+
|    React Frontend     |
|  TypeScript + Vite    |
+-----------------------+
            |
       HTTP Requests
            |
            v
+-----------------------+
|    Express Backend    |
|     REST APIs         |
+-----------------------+
            |
            v
+-----------------------+
| Authentication and    |
| Input Validation      |
+-----------------------+
            |
            v
+-----------------------+
|      Prisma ORM       |
+-----------------------+
            |
            v
+-----------------------+
|    PostgreSQL DB      |
+-----------------------+

6. Authentication Flow

1. User submits registration or login information.
2. Backend validates the submitted information.
3. Passwords are securely hashed using bcrypt during registration.
4. Backend verifies credentials during login.
5. A JWT token is issued after successful authentication.
6. The frontend uses the token for protected API requests.
7. Administrator routes additionally verify the user's role.

7. Ticket Booking Workflow

1. User selects an event.
2. User selects the required ticket quantity.
3. Frontend submits the booking request.
4. Backend verifies the event and seat availability.
5. Booking information is stored in PostgreSQL.
6. Available seat count is updated.
7. Booking confirmation is returned to the frontend.

8. Booking Cancellation Workflow

1. User selects an eligible confirmed booking.
2. Frontend sends a cancellation request.
3. Backend verifies booking ownership and status.
4. Booking status changes to CANCELLED.
5. Cancellation timestamp is recorded.
6. Available event seats are restored.

9. Digital Ticket Workflow

1. Confirmed booking information is retrieved.
2. A QR code is generated using the booking ID.
3. QR code is displayed in My Bookings.
4. User can download the QR code as an SVG image.

10. Conclusion

The architecture separates the frontend, backend, and database responsibilities. This separation supports maintainability, organized development, and independent management of application components.