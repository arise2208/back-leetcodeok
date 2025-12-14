require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const leetcodeRoutes = require("./routes/leetcode");
const userRoutes = require("./routes/users");
const questionRoutes = require("./routes/questions");
const leaderboardRoutes = require("./routes/leaderboard");

const app = express();

/* ===========================
   MIDDLEWARE
=========================== */
app.use(cors());
app.use(express.json());

/* ===========================
   HEALTH CHECK
=========================== */
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "leetcode-backend",
    timestamp: Date.now()
  });
});

/* ===========================
   ROUTES
=========================== */
app.use("/leetcode", leetcodeRoutes);
app.use("/users", userRoutes);
app.use("/questions", questionRoutes);
app.use("/leaderboard", leaderboardRoutes);

/* ===========================
   MONGODB CONNECTION
=========================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB error", err);
    process.exit(1);
  });

/* ===========================
   START SERVER
=========================== */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
