# 🎯 Hangman Duel - Backend Service

Backend REST API for **Hangman Duel**, providing match result tracking, dynamic leaderboard queries, and MongoDB persistence.

---

## ⚡ Features

* 🚀 **Express.js Server:** Lightweight, high-throughput REST API with CORS enabled.
* 🗄️ **MongoDB & Mongoose:** Scalable document persistence for match history, participant records, and score tracking.
* 🩺 **Health Checks:** Native `/` and `/health` endpoints for uptime monitoring and hosting platforms (Render, Railway, Fly.io, etc.).
* 🏆 **Leaderboard Retrieval:** Quick lookup for recent matches and duel statistics.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API status verification |
| `GET` | `/health` | System health check and uptime stats |
| `POST` | `/scores` | Record a match result |
| `GET` | `/scores` | Fetch top 10 most recent match scores |

### Sample Score Payload (`POST /scores`)

```json
{
  "team1": "Player 1",
  "team2": "Gallows Bot",
  "winner": "Player 1",
  "score1": 2,
  "score2": 1,
  "category": "Technology"
}
```

---

## 🛠️ Tech Stack

* **Runtime:** Node.js (v20.x)
* **Framework:** Express.js
* **Database:** MongoDB via Mongoose
* **Middleware:** CORS, Dotenv

---

## 🚀 Getting Started

### 1. Installation

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory (refer to `.env.example`):

```env
PORT=3001
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/hangman?retryWrites=true&w=majority
```

### 3. Run Locally

```bash
npm start
```

The server will spin up on [http://localhost:3001](http://localhost:3001).

---

## 🛡️ License

Distributed under the MIT License. Created with ❤️ by Ansika.
