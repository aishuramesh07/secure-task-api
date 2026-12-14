# Secure Task API

A secure RESTful API built using Next.js, TypeScript, MongoDB, and JWT Authentication.

## Features

- User Registration and Login
- JWT Authentication
- HTTP-only Cookie Sessions
- Password Hashing using bcryptjs
- CRUD Operations for Tasks
- Request Validation using Zod
- Centralized Error Handling
- Rate Limiting
- MongoDB Atlas Integration

## Tech Stack

- Next.js 16
- TypeScript
- MongoDB Atlas
- Mongoose
- JWT (Jose)
- bcryptjs
- Zod

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all user tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/[id]` | Update a task |
| DELETE | `/api/tasks/[id]` | Delete a task |

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check MongoDB connection |

## Installation

1. Clone the repository:

```bash
git clone https://github.com/aishuramesh07/secure-task-api.git
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_at_least_32_characters
NODE_ENV=development
```

4. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000

## Testing

API endpoints were tested using Postman.

## Author

Secure Task API – Internship Project