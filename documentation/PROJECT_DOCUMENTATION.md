EVENTORA – Project Documentation

1. Introduction

EVENTORA is a full-stack web-based event discovery and ticket-booking platform. It provides a centralized platform where users can explore upcoming events, view event details, book tickets, and manage their bookings.

The application also provides administrator access for creating and publishing events.

2. Problem Statement

Finding events and managing ticket bookings can involve multiple platforms and manual processes.

EVENTORA aims to simplify this experience by providing:

- Centralized event discovery.
- Easy event searching and filtering.
- Online ticket booking.
- Booking history and cancellation.
- Digital QR ticket generation.

3. Objectives

1. Develop a user-friendly event discovery platform.
2. Implement secure user registration and authentication.
3. Provide event search, filtering, and sorting.
4. Enable users to book and cancel tickets.
5. Generate downloadable QR-based digital tickets.
6. Provide administrator functionality for event creation.
7. Maintain booking and seat availability information in a database.

4. System Architecture

EVENTORA follows a client-server architecture.

Frontend

The React and TypeScript frontend provides the user interface for registration, login, event discovery, booking, and booking management.

Backend

The Express and TypeScript backend provides REST APIs, authentication, authorization, validation, and application logic.

Database

PostgreSQL stores user, event, and booking information. Prisma ORM manages database interactions.

Architecture Flow

User
  |
  v
React Frontend
  |
  v
Express REST API
  |
  v
Authentication and Validation
  |
  v
Prisma ORM
  |
  v
PostgreSQL Database

5. Functional Modules

5.1 User Authentication

- User registration.
- User login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.

5.2 Event Discovery

- Display available events.
- Search by event name, venue, or category.
- Filter events by category.
- Sort by upcoming date.
- Sort ticket prices from low to high and high to low.

5.3 Ticket Booking

- Select an event.
- Choose ticket quantity.
- Calculate total booking price.
- Confirm booking.
- Update available seats.

5.4 My Bookings

- Display the user's booking history.
- Show event and booking details.
- Display booking status.
- Cancel eligible confirmed bookings.
- Restore available seats after successful cancellation.

5.5 Digital Ticket

- Generate a QR code for confirmed bookings.
- Encode the unique booking reference.
- Display the booking ID.
- Download the QR code as an SVG file.

5.6 Administrator Module

- Administrator authentication.
- Create new events.
- Enter event details such as event code, name, description, venue, category, date, price, and seat availability.
- Display created events in the application.

6. Database Design

The application uses three primary models.

User

Stores:

- User ID
- Name
- Email
- Password hash
- Role
- Created and updated timestamps

Event

Stores:

- Event ID
- Event code
- Event name
- Description
- Venue
- Category
- Event date
- Ticket price
- Total seats
- Available seats

Booking

Stores:

- Booking ID
- User ID
- Event ID
- Ticket quantity
- Total price
- Booking status
- Booking date
- Cancellation date

Relationships

- One user can have multiple bookings.
- One event can have multiple bookings.
- Each booking belongs to one user and one event.

7. Security Implementation

- bcrypt password hashing.
- JWT-based authentication.
- Role-based administrator authorization.
- Protected API routes.
- Zod input validation.
- Prisma ORM for database operations.

8. Tools and Technologies

Component| Technology
Frontend| React, TypeScript
Build Tool| Vite
Styling| CSS
Backend| Node.js, Express
Database| PostgreSQL
ORM| Prisma
Authentication| JWT
Password Security| bcrypt
Validation| Zod
QR Generation| qrcode.react
Testing Framework| Vitest

9. Conclusion

EVENTORA demonstrates the implementation of a full-stack event discovery and ticket-booking system. It integrates frontend development, REST API development, relational database management, authentication, booking workflows, and digital QR ticket generation.

The project provides practical experience in building and integrating a modern web application.