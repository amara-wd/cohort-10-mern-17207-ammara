
# MERN Notes App

**Cohort 10 — MERN (Node.js + React.js) Assignment**  
Developed by **Ammara Inayat**

A full-stack Notes Management application built using the MERN stack. It allows users to securely register, log in, and manage their personal notes through a responsive interface.

## Features

### Authentication
- User registration and login.
- Password hashing for secure storage.
- JWT-based authentication.
- Protected routes for authenticated users.

### Notes Management
- Create new notes with a title and content.
- View and manage personal notes.
- Edit existing notes.
- Delete notes.
- Rich-text note content.
- Each user can access only their own notes.

### Backend
- RESTful API built with Express.js and TypeScript.
- MongoDB database integration using Mongoose.
- Request and application logging with Pino.
- Centralized error handling.
- CORS configuration for approved frontend origins.
- Security enhancement to disable the `X-Powered-By` header.

### Testing and Code Quality
- Backend API tests using Mocha, Chai, and Supertest.
- Frontend tests using Jest and React Testing Library.
- SonarQube analysis for code quality and maintainability.

## Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React.js, TypeScript, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Requests | Axios |
| Logging | Pino, pino-http |
| Backend Testing | Mocha, Chai, Supertest |
| Frontend Testing | Jest, React Testing Library |
| Code Quality | SonarQube |
| Version Control | Git, GitHub |

## Project Structure

```text
cohort-10-mern-17207-ammara/
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Authentication context
│   │   ├── pages/           # Login, Register, Dashboard
│   │   ├── services/        # API and note services
│   │   └── tests/           # Frontend tests
│   ├── .env                 # Frontend environment variables
│   └── package.json
│
├── server/                  # Express backend
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Authentication and error handling
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API routes
│   │   └── server.ts        # Server entry point
│   ├── tests/               # Backend API tests
│   └── package.json
│
├── sonar-project.properties
├── .gitignore
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/amara-wd/cohort-10-mern-17207-ammara.git
cd cohort-10-mern-17207-ammara
```

### 2. Set up the backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own configuration. Never commit real secrets to GitHub.

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open a second terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Running Tests

### Backend tests

From the `server` directory:

```bash
npm test
```

### Frontend tests

From the `client` directory:

```bash
npm test
```

### Production build

To create a frontend production build:

```bash
cd client
npm run build
```

To compile the backend TypeScript:

```bash
cd server
npm run build
```

## API Endpoints

The backend API uses the base URL:

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in an existing user |

### Notes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/notes` | Retrieve the authenticated user's notes |
| POST | `/notes` | Create a new note |
| PUT | `/notes/:id` | Update an existing note |
| DELETE | `/notes/:id` | Delete a note |

**Note:** Notes endpoints require a valid authentication token.

## Security

- Passwords are hashed before storage.
- JWT authentication protects private resources.
- Notes are associated with their respective users.
- CORS is configured to allow approved frontend origins.
- Environment variables are used for sensitive configuration.
- Real credentials and secrets should never be committed to the repository.

## Author

**Ammara Inayat**

GitHub: [amara-wd](https://github.com/amara-wd)

Repository: [Cohort 10 MERN Notes App](https://github.com/amara-wd/cohort-10-mern-17207-ammara)

---

Developed as part of the **10Pearls Shine Program — Cohort 10 MERN Assignment**.
