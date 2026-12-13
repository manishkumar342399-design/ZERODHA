# Zerodha Clone – Full-Stack Trading Platform

A full-stack clone of the Zerodha online stock trading and investment platform, featuring a landing portal, an interactive Kite-style trading dashboard, and a Node.js/MongoDB backend API.

## Architecture & Project Structure

- **`frontend/`**: Public-facing landing pages (Home, About, Products, Pricing, Support, Signup) built with React and Vite.
- **`dashboard/dash/`**: Interactive trading dashboard (Watchlist, Holdings, Positions, Orders, Funds, and Buy/Sell order modals).
- **`backend/`**: REST API built with Node.js, Express, and MongoDB (Mongoose) for managing holdings, positions, and order execution.

## Tech Stack

- **Frontend & Dashboard:** React, Vite, CSS / Bootstrap / Material UI
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose

## Getting Started (Local Setup)

### 1. Clone the repository
```bash
git clone https://github.com
cd ZERODHA
```

### 2. Setup the Backend
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend/` folder and add:
```env
MONGO_URL=your_mongodb_connection_string
PORT=3002
```
Start the backend server:
```bash
npm start
```

### 3. Setup the Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

### 4. Setup the Dashboard
Open another terminal:
```bash
cd dashboard/dash
npm install
npm run dev
```

## Features

- Responsive Zerodha-inspired landing pages and support portal
- Real-time watchlist and portfolio holdings tracking
- Interactive Buy/Sell order placement connected to MongoDB
-
