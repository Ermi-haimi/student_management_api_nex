# Student Management REST API

A RESTful API for managing student records, built with Node.js, Express, and PostgreSQL.

## Project Evolution

The project was developed in three phases:

1. **Student CRUD Operations:** Implemented student creation, retrieval, updating, deletion, searching, and filtering using in-memory storage.
2. **Authentication and Authorization:** Added user registration, login, password hashing, JWT authentication, and role-based access control (Admin and User).
3. **PostgreSQL Integration:** Replaced in-memory storage with PostgreSQL using Prisma ORM. Added database migrations and administrator seeding.

## Technologies and Versions

| Technology    | Version |
| ------------- | ------- |
| Node.js       | 24.22.1 |
| npm           | 11.19.1 |
| Express.js    | 5.3.0   |
| Prisma CLI    | 7.10.1  |
| Prisma Client | 7.10.1  |
| PostgreSQL    | 18.7    |
| bcrypt        | 6.0.0   |
| jsonwebtoken  | 9.0.3   |
| dotenv        | 18.0.10 |

## Features

- Student CRUD operations.
- Search students by name or email.
- Filter students by course, status, and minimum GPA.
- Student statistics (total students and average GPA).
- User registration and login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Input validation and centralized error handling.
- PostgreSQL persistence using Prisma ORM.

### User Roles

| Operation                           | Admin | User |
| ----------------------------------- | ----- | ---- |
| View, search, and filter students   | Yes   | Yes  |
| View student statistics             | Yes   | No   |
| Create, update, and delete students | Yes   | No   |

Public registration creates regular users. Admin accounts are created through database seeding.

## Project Structure

```text
student_management_api_nex/
├── config/
├── controllers/
├── middleware/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
├── routes/
├── services/
├── generated/
├── app.js
├── prisma7.config.ts
├── package.json
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/Ermi-haimi/student_management_api_nex.git
cd student_management_api_nex
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file:

```env
PORT=4000
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1h

DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/student_management_db?schema=public"

ADMIN_NAME="System Administrator"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your_admin_password"
```

**4. Create the PostgreSQL database**

```sql
CREATE DATABASE student_management_db;
```

**5. Generate Prisma Client and run migrations**

```bash
npx prisma generate
npx prisma migrate dev
```

**6. Seed the administrator account**

```bash
npx prisma db seed
```

**7. Start the server**

```bash
npx nodemon app.js
```

The API runs at `http://localhost:4000`.

## API Endpoints

### Authentication — `/api/auth`

| Method | Endpoint    | Description           |
| ------ | ----------- | --------------------- |
| POST   | `/register` | Register a user       |
| POST   | `/login`    | Login and receive JWT |
| GET    | `/me`       | Get current user      |
| POST   | `/logout`   | Logout                |

### Students — `/api/students`

| Method | Endpoint  | Access        |
| ------ | --------- | ------------- |
| GET    | `/`       | Authenticated |
| GET    | `/search` | Authenticated |
| GET    | `/stats`  | Admin         |
| GET    | `/:id`    | Authenticated |
| POST   | `/`       | Admin         |
| PUT    | `/:id`    | Admin         |
| PATCH  | `/:id`    | Admin         |
| DELETE | `/:id`    | Admin         |

Protected endpoints require a JWT in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Author

**Ermias Haimanot Tsegaye**

GitHub: [Ermi-haimi](https://github.com/Ermi-haimi)
