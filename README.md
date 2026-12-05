# Todo MERN

A simple full-stack Todo application built using the MERN stack.

## Tech Stack

- **Frontend:** React, Vite, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Other:** REST API, Fetch API, dotenv, CORS

## Features

- Create todos
- View all todos
- Update todos
- Delete todos
- Persistent storage using MongoDB

## Project Structure

- `client/` – React frontend
- `server/` – Express backend and MongoDB integration

## Run Locally

**Backend**
```bash
cd server
npm install
node server.js
```

**Frontend** (in a separate terminal)
```bash
cd client
npm install
npm run dev
```

Configure the required environment variables using the provided `.env.example` files before running.