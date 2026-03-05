# Backend Server for Userpage

This folder contains an Express/MongoDB backend that the React front-end can communicate with.

## Setup

1. **Install dependencies**

   ```bash
   cd backend
   npm init -y
   npm install express mongoose cors dotenv
   # optionally install nodemon for development
   npm install -D nodemon
   ```

2. **Configure environment**

   - Create a `.env` file in the `backend` directory (or set environment variables in your shell).
   - Provide at least the following variables:
     ```dotenv
     MONGO_URI=mongodb://localhost:27017/your-db-name
     PORT=8000        # optional, defaults to 8000
     ```

3. **Start the server**

   ```bash
   node server.js            # or use `npx nodemon server.js` during development
   ```

   The server will log `MongoDB Connected` and `Server running on port 8000` when ready.

## Available routes

- `GET /api/fleet/` &rarr; returns a sample fleet array
- `GET /api/users/` &rarr; sample user route
- `GET /api/bookings/` &rarr; sample booking route
- `GET /api/flights/` &rarr; sample flight route

Feel free to expand these files with real models and controller logic.
