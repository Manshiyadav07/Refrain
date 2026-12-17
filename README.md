# 🌿 Refrain - Full-Stack MERN Recovery & Wellness Platform

**Refrain** is a modern, responsive full-stack MERN (MongoDB, Express, React, Node.js) web application designed to support individuals through their recovery and personal wellness journeys. It features behavioral assessments, personalized goal tracking, interactive journaling, milestone celebrations, and community support.

---

## 🛠 Tech Stack

- **Frontend**: React 18, React Router v6, Tailwind CSS, Lucide Icons, Recharts, Vite
- **Backend**: Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, CORS
- **Database**: MongoDB Atlas cloud cluster with Mongoose ODM

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm (v9+)

### 2. Environment Variables
Copy `server/.env.example` to `server/.env` (and optionally `client/.env.example` to `client/.env`) and configure your own private credentials:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/refrain?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret_string
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=optional_google_gemini_api_key
```

### 3. Running the Application

#### Run Both Frontend and Backend Concurrently (Recommended)
From the root folder, simply run:
```bash
npm run dev
```
This single command uses `concurrently` to start:
- **Backend API server** at `http://localhost:5000`
- **Frontend Vite client** at `http://localhost:5173`

#### Running Independently
- **Client only:** `npm run client`
- **Server only:** `npm run server` (or `npm run server:dev` with live reload)
- **Re-seed Database:** `npm run seed`

---

## 🔑 Demo Login Credentials
You can log in immediately using the pre-seeded account or create your own account from the Sign Up page:

- **Email**: `alex.wellness@refrain.com`
- **Password**: `password123`

---

## 📁 Architecture Overview

```
Refrain_Proj/
├── client/                    # React Frontend (Vite)
│   ├── src/
│   │   ├── components/        # Reusable UI (Buttons, Inputs, Cards, Toasts)
│   │   ├── context/
│   │   │   └── AppContext.jsx # Global state synced with MongoDB API
│   │   ├── services/
│   │   │   └── api.js         # Centralized HTTP client with JWT headers
│   │   ├── layouts/           # AppLayout with sidebar & header
│   │   ├── pages/             # Dashboard, Goals, Assessments, Journal, Community
│   │   ├── App.jsx            # Protected routes & app flows
│   │   └── index.css          # Design system & Tailwind styling
│   ├── public/                # Static assets & icons
│   ├── index.html             # HTML entry point
│   ├── vite.config.js         # Vite config with API proxy to port 5000
│   ├── tailwind.config.js     # Tailwind CSS theme configuration
│   └── package.json           # Frontend dependencies
├── server/                    # Express Backend (Node.js & MongoDB Atlas)
│   ├── config/
│   │   └── db.js              # Mongoose MongoDB Atlas connection
│   ├── models/                # Mongoose Database Models
│   │   ├── User.js            # User accounts, preferences, achievements
│   │   ├── Goal.js            # User recovery goals & progress
│   │   ├── Assessment.js      # Behavioral check-ins & recovery scores
│   │   ├── Journal.js         # Daily reflections & entries
│   │   └── CommunityPost.js   # Community posts, likes, comments
│   ├── middleware/
│   │   └── auth.js            # JWT Bearer token authentication
│   ├── routes/
│   │   ├── auth.js            # Signup, Login, Me, Profile, Onboarding
│   │   ├── goals.js           # Full CRUD for goals
│   │   ├── assessments.js     # Assessment scoring & logging
│   │   ├── journal.js         # Journal entry management
│   │   └── community.js       # Community posts, likes, & comments
│   ├── server.js              # Express app entry point
│   ├── seed.js                # Database initialization script
│   ├── .env                   # Server environment variables
│   └── package.json           # Backend dependencies
├── package.json               # Root monorepo script runner
└── README.md
```


---

## 📡 REST API Endpoints

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| `GET` | `/api/health` | Service status check | No |
| `POST` | `/api/auth/signup` | Register new user & issue JWT | No |
| `POST` | `/api/auth/login` | Log in & issue JWT | No |
| `GET` | `/api/auth/me` | Fetch authenticated profile | Yes |
| `PUT` | `/api/auth/profile` | Update profile preferences | Yes |
| `POST` | `/api/auth/onboarding` | Complete onboarding & create goal | Yes |
| `GET` | `/api/goals` | Fetch all user goals | Yes |
| `POST` | `/api/goals` | Create a new goal | Yes |
| `PATCH/PUT` | `/api/goals/:id` | Update goal progress or status | Yes |
| `DELETE` | `/api/goals/:id` | Remove a goal | Yes |
| `GET` | `/api/assessments` | Fetch user assessment history | Yes |
| `POST` | `/api/assessments` | Log assessment & compute recovery score | Yes |
| `GET` | `/api/journal` | Fetch user journal entries | Yes |
| `POST` | `/api/journal` | Create journal entry | Yes |
| `DELETE` | `/api/journal/:id` | Remove journal entry | Yes |
| `GET` | `/api/community` | Fetch community feed | No |
| `POST` | `/api/community` | Create community post | Yes |
| `POST` | `/api/community/:id/like` | Toggle like on post | Yes |
| `POST` | `/api/community/:id/comment`| Add comment to post | Yes |
