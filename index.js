require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Hangman Duel API is running" });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

const ScoreSchema = new mongoose.Schema({
  team1: String,
  team2: String,
  winner: String,
  score1: Number,
  score2: Number,
  category: String,
  date: { type: Date, default: Date.now }
});

const Score = mongoose.model("Score", ScoreSchema);

// Save a match result
app.post("/scores", async (req, res) => {
  const score = new Score(req.body);
  await score.save();
  res.json({ success: true, score });
});

// Get leaderboard (top 10 recent matches)
app.get("/scores", async (req, res) => {
  const scores = await Score.find().sort({ date: -1 }).limit(10);
  res.json(scores);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
