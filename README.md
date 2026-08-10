# BlogHub

BlogHub is a full-stack blog application built with Node.js, Express, MongoDB, React, and Vite. It supports creating and viewing blog posts, authors, categories, and comments.

## Project Overview

- Backend: Express + MongoDB + Mongoose
- Frontend: React + Vite + React Router
- Database seeding included for quick local testing
- API runs on port 5000 by default
- Frontend runs on port 5173 by default

---

## Prerequisites

Make sure you have the following installed:

- Node.js 18+ and npm
- MongoDB running locally or a MongoDB Atlas connection string

If MongoDB is not installed locally, you can use a MongoDB Atlas URI instead.

---

## 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd "BLOG-HUB Project"
```

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

---

## 2. Environment variables

Create a `.env` file inside the backend folder.

### Backend `.env`

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/bloghub
FRONTEND_URL=http://localhost:5173
```

If you are using MongoDB Atlas, replace the `MONGODB_URI` with your Atlas connection string.

### Frontend environment (optional)

You can optionally create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

If this file is not created, the frontend will use the default API URL:

```text
http://localhost:5000/api
```

---

## 3. Run the project

### Start the backend

```bash
cd backend
npm run dev
```

The backend will start at:

```text
http://localhost:5000
```

### Start the frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will start at:

```text
http://localhost:5173
```

---

## 4. Seed the database

To populate the database with sample authors, categories, and posts:

```bash
cd backend
npm run seed
```

This will create sample data for testing.

---

## 5. Health check

Backend health endpoint:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is running! ✅"
}
```

---

## API Documentation

All API routes are prefixed with:

```text
/api
```

### Base URL

```text
http://localhost:5000/api
```

### Posts

| Method | Endpoint   | Description                         |
| ------ | ---------- | ----------------------------------- |
| GET    | /posts     | Get all posts with optional filters |
| POST   | /posts     | Create a new post                   |
| GET    | /posts/:id | Get a single post by ID             |
| PUT    | /posts/:id | Update a post                       |
| DELETE | /posts/:id | Delete a post                       |

#### Query parameters for GET /posts

- `category` - filter by category name or slug
- `author` - filter by author name
- `isPublished=true|false`
- `isFeatured=true|false`
- `tags=react,javascript`
- `search=keyword`
- `page=1`
- `limit=10`
- `sortBy=latest|views`

#### Create post payload example

```json
{
  "title": "My New Post",
  "content": "This is the full content of the post.",
  "excerpt": "Short preview text",
  "author": "64f2a1b2c3d4e5f6a7b8c9d0",
  "category": "64f2a1b2c3d4e5f6a7b8c9d1",
  "tags": ["react", "blog"],
  "featuredImage": "https://example.com/image.jpg"
}
```

### Authors

| Method | Endpoint     | Description            |
| ------ | ------------ | ---------------------- |
| GET    | /authors     | Get all active authors |
| POST   | /authors     | Create an author       |
| GET    | /authors/:id | Get one author         |
| PUT    | /authors/:id | Update an author       |
| DELETE | /authors/:id | Delete an author       |

#### Create author payload example

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "bio": "Writer and developer",
  "profileImage": "https://example.com/profile.jpg"
}
```

### Categories

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| GET    | /categories     | Get all categories |
| POST   | /categories     | Create a category  |
| GET    | /categories/:id | Get one category   |
| PUT    | /categories/:id | Update a category  |
| DELETE | /categories/:id | Delete a category  |

#### Create category payload example

```json
{
  "name": "Programming",
  "description": "Posts about coding",
  "color": "#3498db"
}
```

### Comments

| Method | Endpoint               | Description                      |
| ------ | ---------------------- | -------------------------------- |
| GET    | /comments/post/:postId | Get approved comments for a post |
| POST   | /comments              | Create a comment                 |
| PUT    | /comments/:id          | Update a comment                 |
| DELETE | /comments/:id          | Delete a comment                 |

#### Create comment payload example

```json
{
  "text": "Great article!",
  "authorName": "Sam",
  "authorEmail": "sam@example.com",
  "post": "64f2a1b2c3d4e5f6a7b8c9d0"
}
```

---

## 6. Frontend usage

Once both servers are running:

- Open http://localhost:5173
- Browse posts, create posts, and interact with the blog features

The frontend communicates with the backend through the API base URL configured in the frontend environment.

---

## 7. Useful scripts

### Backend

```bash
cd backend
npm start        # start production-style server
npm run dev      # start with nodemon
npm run seed     # seed the database
```

### Frontend

```bash
cd frontend
npm run dev      # start development server
npm run build    # create production build
npm run preview  # preview the production build locally
```

---

## 8. Troubleshooting

- If the backend cannot connect to MongoDB, check your `MONGODB_URI`.
- If the frontend cannot reach the backend, verify that the backend is running on port 5000.
- If you get a 404 on an API route, make sure the route is spelled correctly and the backend is running.
- If you want to reset the database, run the seed script again.

---

## 9. Folder structure

```text
backend/
  server.js
  src/
    app.js
    config/
    features/
  scripts/

frontend/
  src/
    features/
    shared/
```

---

## 10. Notes

- This project currently uses simple CRUD routes without authentication.
- Comments are stored as pending by default and are marked as approved when retrieved by the API logic.
- The app is intended for local development and learning purposes.
