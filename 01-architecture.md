MealFlow — Backend Architecture Proposal

1. Architectural Layer and Development Step

1.1 Identified Architectural Layer

The backend of MealFlow belongs to the Application/Business Logic Layer within a three-tier architecture.

MealFlow will adopt a three-tier architecture consisting of:

- Presentation Layer (Frontend): The interface through which students, distribution personnel and administrators interact with the application.
- Application Layer (Backend): Processes requests, applies business rules, authenticates users, verifies meal passes, manages meal allocations and records meal collections.
- Data Layer (Database): Stores and retrieves student information, centre assignments, meal allocation information and meal collection records.

The backend serves as the intermediary between the frontend and the database. It ensures that requests are processed according to MealFlow's requirements before information is returned or stored.

1.2 Backend Development Step

The backend implementation step follows the requirements definition and frontend design stages of the application development process.

At this stage, the backend will be developed to support the core functional requirements identified in the MealFlow PRD.

These include:

- Student authentication.
- Retrieval of assigned collection centres.
- QR meal pass generation and access.
- QR code verification.
- Prevention of duplicate meal collection.
- Recording of meal collection transactions.
- Administrative assignment of students to collection centres.
- Meal allocation management.

The backend will also support the non-functional requirements of security, performance, reliability, availability, accuracy, usability and scalability.

1.3 Proposed Architectural Pattern

MealFlow will use a Modular Monolithic Architecture.

This means that the backend will be deployed as one application but organized into separate modules responsible for specific functionalities.

The proposed modules will include authentication, student management, collection centre management, meal allocation, QR verification and meal collection tracking.

This architecture is suitable for the initial version of MealFlow because it allows the development team to organize and maintain the application without introducing the additional deployment and communication complexity associated with multiple independent services.

---

2. Components of the Backend

2.1 API and Routing Component

The API component provides communication between the frontend and the backend.

It exposes endpoints through which the frontend can request information or submit actions.

Responsibilities:

- Receive frontend requests.
- Route requests to the appropriate backend modules.
- Return responses to the frontend.
- Handle HTTP request and response processing.

2.2 Authentication and Authorization Component

This component manages user authentication and access control.

Responsibilities:

- Authenticate students and authorized staff.
- Manage user authentication sessions or tokens.
- Restrict access to protected endpoints.
- Apply role-based access control.
- Ensure administrative functionalities are accessible only to authorized administrators.

2.3 Student Management Component

This component manages student information required by MealFlow.

Responsibilities:

- Retrieve student information.
- Identify eligible students.
- Retrieve student collection centre assignments.
- Provide student information required during QR verification.

2.4 Collection Centre Management Component

This component manages designated meal collection centres.

Responsibilities:

- Store collection centre information.
- Retrieve centre details.
- Associate students with designated centres.
- Support administrative assignment and management of collection centres.

2.5 Meal Allocation Component

This component manages the distribution of meals across designated collection centres.

Responsibilities:

- Manage meal allocation quantities.
- Associate meal allocations with collection centres.
- Allow authorized administrators to manage allocations.
- Provide allocation information to distribution personnel.
- Support monitoring of allocated, collected and remaining meals.

2.6 QR Code Verification Component

This component validates student meal collection credentials.

Responsibilities:

- Validate a student's QR-based meal credential.
- Confirm the student's eligibility for meal collection.
- Check the relevant meal allocation or distribution period.
- Prevent duplicate meal collection.
- Return verification results to distribution personnel.

The backend will be responsible for verification rather than relying solely on the frontend or QR scanner.

2.7 Meal Collection Tracking Component

This component records successful meal collection transactions.

Responsibilities:

- Record successful meal collection.
- Associate collection records with the student and collection centre.
- Record the distribution period and collection timestamp.
- Maintain collection history.
- Support monitoring and accountability.

2.8 Database Component

The database component stores and manages persistent application information.

The database will contain records relating to:

- Students and user accounts.
- User roles.
- Collection centres.
- Student-centre assignments.
- Meal allocations.
- Meal collection transactions.

The database will support relationships between these records and help maintain data accuracy and consistency.

---

3. Proposed Backend Technology Stack

3.1 Node.js

Node.js will serve as the backend runtime environment.

Reasons for choosing Node.js:

- It allows JavaScript to be used for both frontend and backend development.
- It supports asynchronous, event-driven operations.
- It is suitable for building network applications and APIs.
- It has a large ecosystem of packages through npm.
- It can support concurrent requests to the backend.

3.2 Express.js

Express.js will be used as the backend web framework.

Reasons for choosing Express.js:

- It simplifies API development.
- It supports routing and middleware.
- It provides flexibility in organizing backend modules.
- It integrates with database tools and authentication libraries.
- It is lightweight and suitable for the initial development of MealFlow.

3.3 PostgreSQL

PostgreSQL will be used as the relational database management system.

Reasons for choosing PostgreSQL:

- MealFlow contains structured information relating to students, centres, allocations and collection records.
- It supports relationships between data entities.
- It supports transactions, which are important for reliable meal collection recording.
- It supports database constraints that help maintain data consistency.
- It is suitable for structured application data.

3.4 Prisma ORM

Prisma will be proposed as the database access and ORM tool.

Reasons for choosing Prisma:

- It simplifies database access from the backend application.
- It provides a structured way to define database models.
- It supports database migrations.
- It helps organize database queries and relationships.
- It can reduce repetitive database access code.

---

4. Backend Request Flow

The proposed backend request flow for MealFlow is as follows:

1. A student or distribution personnel interacts with the frontend.
2. The frontend sends an HTTP request to the backend API.
3. The API routing component receives the request.
4. Authentication and authorization checks are performed where required.
5. The appropriate backend module processes the request.
6. The backend communicates with the database where information needs to be retrieved or modified.
7. The backend returns a response to the frontend.
8. The frontend displays the result to the user.

Example: Meal Collection Verification

1. A student presents their QR meal pass.
2. Distribution personnel scan the QR code using the application interface.
3. The frontend sends the verification request to the backend.
4. The backend validates the credential and checks eligibility.
5. The backend checks whether the student has already collected their meal for the applicable distribution period.
6. If eligible and not previously collected, the backend records the collection.
7. The backend returns a successful verification response.
8. If the student has already collected their meal or is not eligible, the backend rejects the request and returns an appropriate response.

The collection verification and recording process should be designed to handle concurrent requests safely so that duplicate collection records are not created.

---

5. Proposed Backend Folder Structure

The backend can be organized as follows:

backend/

- src/
  - routes/
  - controllers/
  - services/
  - middleware/
  - config/
  - utils/
- prisma/
  - schema.prisma
- package.json
- .env
- README.md

Folder Responsibilities

- routes: Defines API endpoints.
- controllers: Handles requests and responses.
- services: Contains application business logic.
- middleware: Handles authentication, authorization and request validation.
- config: Manages application configuration.
- utils: Contains reusable helper functions.
- prisma: Contains database models and migration-related files.
- .env: Stores environment configuration such as database connection settings.

---

6. Conclusion

The proposed MealFlow backend will operate within the Application/Business Logic Layer of a three-tier architecture. It will use a modular monolithic approach and the proposed technology stack of Node.js, Express.js, PostgreSQL and Prisma.

The backend will support the application's core requirements, including student authentication, collection centre assignment, QR meal verification, duplicate collection prevention, meal collection tracking and meal allocation management.

This architecture is proposed to provide a maintainable, reliable and structured foundation for the initial development of MealFlow.

---

7. References

- Node.js Documentation: https://nodejs.org/docs/
- Express.js Documentation: https://expressjs.com/
- PostgreSQL Documentation: https://www.postgresql.org/docs/
- Prisma Documentation: https://www.prisma.io/docs/ 
