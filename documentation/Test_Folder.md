EVENTORA – Comprehensive Testing Report

1. Testing Overview

Manual functional testing was performed on EVENTORA to verify its main application workflows, authentication, event discovery, ticket booking, booking management, administrator functionality, and digital ticket generation.

2. Test Environment

- Operating System: Windows
- Browser: Google Chrome
- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT
- QR Code Library: qrcode.react

3. Functional Testing

Test ID| Test Scenario| Expected Result| Status
TC-01| User registration| New account is created| PASS
TC-02| User login| User successfully signs in| PASS
TC-03| View events| Events are displayed| PASS
TC-04| Search by event name| Matching events appear| PASS
TC-05| Search by venue| Matching events appear| NOT RUN
TC-06| Search by category| Matching events appear| PASS
TC-07| Category filtering| Selected category is displayed| PASS
TC-08| Sort by upcoming date| Events are sorted by date| PASS
TC-09| Sort price low to high| Lowest-priced events appear first| PASS
TC-10| Sort price high to low| Highest-priced events appear first| NOT RUN
TC-11| Open event details| Correct event information appears| PASS
TC-12| Select ticket quantity| Selected quantity is accepted| PASS
TC-13| Calculate booking amount| Correct total price is calculated| PASS
TC-14| Confirm ticket booking| Booking is created successfully| PASS
TC-15| View My Bookings| User booking history appears| PASS
TC-16| Cancel confirmed booking| Booking status changes to cancelled| PASS
TC-17| Restore available seats| Available seats increase after cancellation| PASS
TC-18| Generate QR ticket| QR code is displayed| PASS
TC-19| Display booking ID| Unique booking ID is displayed| PASS
TC-20| Download digital ticket| QR ticket downloads as SVG| PASS

4. Administrator Testing

Test ID| Test Scenario| Expected Result| Status
TC-21| Administrator login| Administrator can sign in| PASS
TC-22| Access Admin page| Administrator can access the page| PASS
TC-23| Create a new event| Event is created successfully| PASS
TC-24| Display newly created event| Event appears in Discover| PASS
TC-25| Create event with missing fields| Validation prevents invalid input| NOT RUN
TC-26| Normal user accessing admin API| Access is denied| NOT RUN
TC-27| Edit existing event| Event details are updated| NOT RUN
TC-28| Delete existing event| Event is deleted| NOT RUN

5. Negative Testing

Test ID| Test Scenario| Expected Result| Status
TC-29| Register with an existing email| Duplicate registration is rejected| NOT RUN
TC-30| Login with incorrect password| Login is rejected| NOT RUN
TC-31| Submit empty registration form| Validation error is displayed| NOT RUN
TC-32| Book more tickets than available| Booking is rejected| NOT RUN
TC-33| Cancel an already cancelled booking| Duplicate cancellation is prevented| NOT RUN
TC-34| Access protected API without token| Authentication error is returned| NOT RUN
TC-35| Access admin functionality as a normal user| Authorization error is returned| NOT RUN
TC-36| Submit invalid event information| Input validation rejects the request| NOT RUN

6. Database and API Testing

Test ID| Test Scenario| Expected Result| Status
TC-37| Backend health endpoint| API returns healthy status| PASS
TC-38| Retrieve events through API| Event data is returned| PASS
TC-39| Store user information| User record is stored in database| NOT RUN
TC-40| Store booking information| Booking record is stored in database| NOT RUN
TC-41| Update booking status| Database reflects cancellation| NOT RUN
TC-42| Database connection| Backend connects to PostgreSQL| PASS
TC-43| Retrieve bookings for logged-in user| Only the user's bookings are returned| NOT RUN

7. User Interface and Usability Testing

Test ID| Test Scenario| Expected Result| Status
TC-44| Discover page display| Event cards are visible| PASS
TC-45| Search and sorting interface| Controls are displayed and usable| PASS
TC-46| Booking confirmation display| Confirmation is visible| PASS
TC-47| My Bookings interface| Booking information is visible| PASS
TC-48| Digital ticket interface| QR code and download button are visible| PASS
TC-49| Mobile view| Main event and booking screens fit mobile display| PASS
TC-50| Responsive admin page| Admin interface adapts to mobile screens| NOT RUN
TC-51| Empty booking state| Appropriate empty-state message appears| NOT RUN
TC-52| Browser refresh| Application continues to load correctly| NOT RUN

8. Automated Testing

Automated business-rule tests were executed using Vitest.

Test| Description| Result
1| Accepts a valid ticket quantity| PASS
2| Rejects zero, negative and fractional quantities| PASS
3| Rejects booking quantities exceeding available seats| PASS
4| Allows cancellation before the event starts| PASS
5| Rejects cancellation after the event starts| PASS
6| Prevents duplicate cancellation| PASS

Automated test results:

- Total automated tests: 6
- Passed: 6
- Failed: 0

9. Testing Summary

The current verification results are:

- Manual test cases passed: 31
- Manual test cases not executed or verified: 21
- Total documented manual test cases: 52
- Automated business-rule tests passed: 6
- Automated business-rule tests failed: 0

Manual functional testing covered the main user and administrator workflows. Automated testing covered selected ticket-booking and cancellation business rules.

10. Testing Limitations


- Performance and load testing have not been completed.
- Comprehensive security testing has not been completed.
- The QR code contains a booking identifier; it has not been tested as a real-world entry validation system.

11. Conclusion

Testing verified the main EVENTORA workflows, including user authentication, event discovery, search, filtering, sorting, ticket booking, cancellation, seat restoration, digital QR ticket generation, ticket download and administrator event creation.

Six automated business-rule tests also passed successfully using Vitest.

Further testing is required for complete API integration, security, performance and cross-browser coverage.