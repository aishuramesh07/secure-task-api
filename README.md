# Secure Task API

A secure, versioned RESTful API built using Next.js 16, TypeScript, MongoDB Atlas, and JWT Authentication.

## Features

- User Registration and Login
- JWT-based Authentication
- HTTP-only Cookie Sessions
- Password Hashing using bcryptjs
- Task CRUD Operations (GET, POST, PATCH, DELETE)
- Request Body Validation using Zod
- Centralized API Error Handling
- Rate Limiting for Authentication
- Authentication Guard using Next.js 16 `proxy.ts`
- MongoDB Atlas Integration
- Versioned REST API (`/api/v1`)

## Tech Stack

- Next.js 16
- TypeScript
- MongoDB Atlas
- Mongoose
- JWT (Jose)
- bcryptjs
- Zod
- Postman

## API Endpoints

All main API endpoints are versioned using `/api/v1`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login and create a session |
| POST | `/api/v1/auth/logout` | Logout and clear the session |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/tasks` | Get all tasks of the authenticated user |
| POST | `/api/v1/tasks` | Create a new task |
| PATCH | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and MongoDB connection |

## Authentication

- Users register and log in using their email and password.
- Passwords are hashed using bcryptjs.
- After successful login, a JWT is created.
- The JWT is stored in an HTTP-only cookie named `auth_token`.
- The authentication guard verifies the token before allowing access to protected task endpoints.
- Unauthorized requests receive a `401 Unauthorized` response.

## Request Validation and Error Handling

- Zod is used to validate incoming request data.
- Invalid requests are rejected with appropriate error responses.
- Centralized error handling provides consistent API responses.
- Rate limiting helps reduce repeated authentication attempts.

## Architecture Decisions

1. **Next.js Route Handlers:** Used to build RESTful API endpoints.
2. **API Versioning:** `/api/v1` makes future API updates easier.
3. **JWT Authentication:** Used to verify authenticated users.
4. **HTTP-only Cookies:** Helps protect session tokens from JavaScript access.
5. **MongoDB Atlas:** Stores user and task information.
6. **Zod Validation:** Validates incoming request bodies.
7. **Next.js 16 Proxy:** Used as the authentication guard. Next.js 16 uses `proxy.ts` as the current convention instead of the deprecated `middleware.ts` convention.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/aishuramesh07/secure-task-api.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_at_least_32_characters
NODE_ENV=development
```

Use your own MongoDB connection string and a strong secret. Never commit `.env.local` to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open:

`http://localhost:3000`

## Sample cURL Requests

### Register

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
-H "Content-Type: application/json" \
-d '{"name":"Test User","email":"test@example.com","password":"Test@123456"}'
```

### Login

```bash
curl -i -c cookies.txt -X POST http://localhost:3000/api/v1/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"test@example.com","password":"Test@123456"}'
```

### Get Tasks

```bash
curl -b cookies.txt http://localhost:3000/api/v1/tasks
```

### Create Task

```bash
curl -b cookies.txt -X POST http://localhost:3000/api/v1/tasks \
-H "Content-Type: application/json" \
-d '{"title":"Internship Project","description":"Testing Secure Task API","completed":false}'
```

### Update Task

Replace `TASK_ID` with the actual task ID.

```bash
curl -b cookies.txt -X PATCH http://localhost:3000/api/v1/tasks/TASK_ID \
-H "Content-Type: application/json" \
-d '{"completed":true}'
```

### Delete Task

```bash
curl -b cookies.txt -X DELETE http://localhost:3000/api/v1/tasks/TASK_ID
```

### Logout

```bash
curl -b cookies.txt -c cookies.txt -X POST http://localhost:3000/api/v1/auth/logout
```

## Testing

The API was tested using Postman.

| Test | Expected Result | Status |
|---|---|---|
| User Registration | 201 Created | Passed |
| User Login | 200 OK | Passed |
| Create Task | 201 Created | Passed |
| Get Tasks | 200 OK | Passed |
| Update Task | 200 OK | Passed |
| Delete Task | 200 OK | Passed |
| Logout | 200 OK | Passed |
| Access after Logout | 401 Unauthorized | Passed |

TypeScript validation, ESLint, and production build were also executed successfully.

## Deployment

**GitHub Repository:**  
https://github.com/aishuramesh07/secure-task-api

**Live API:**  
https://secure-task-api-p2cd.vercel.app/

**Health Check:**  
https://secure-task-api-p2cd.vercel.app/api/health

## Implementation Notes

- The project uses an in-memory rate limiter. In a multi-instance production deployment, a shared rate-limit store is recommended.
- The authentication cookie uses secure settings in production.
- Environment variables are configured separately from the source code.

## Author

Secure Task API – Internship Project