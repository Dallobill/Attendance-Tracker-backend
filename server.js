// server.js
const express = require("express");
const app = express();
const PORT = 4000;

const db = require("./db");
require("./models/init"); // make sure tables exist

// Middleware
app.use(express.json());

// Import routes
const attendanceRoutes = require("./routes/attendance");
const playersRoutes = require("./routes/players");
const eventsRoutes = require("./routes/events");

// Use routes
app.use("/api/attendance", attendanceRoutes);
app.use("/api/players", playersRoutes);
app.use("/api/events", eventsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
