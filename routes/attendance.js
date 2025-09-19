// routes/attendance.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// Create attendance record
router.post("/", (req, res) => {
  const { playerId, eventId, status } = req.body;

  if (!playerId || !eventId || !status) {
    return res.status(400).json({ error: "playerId, eventId, and status required" });
  }

  const stmt = db.prepare(`
    INSERT INTO attendance (playerId, eventId, status)
    VALUES (?, ?, ?)
  `);
  const result = stmt.run(playerId, eventId, status);

  res.json({ id: result.lastInsertRowid, playerId, eventId, status });
});

// Get all attendance records
router.get("/", (req, res) => {
  const rows = db.prepare(`
    SELECT a.id, p.name AS player, e.title AS event, a.status
    FROM attendance a
    JOIN players p ON a.playerId = p.id
    JOIN events e ON a.eventId = e.id
  `).all();

  res.json(rows);
});

// Get attendance by event
router.get("/event/:eventId", (req, res) => {
  const { eventId } = req.params;
  const rows = db.prepare(`
    SELECT a.id, p.name AS player, a.status
    FROM attendance a
    JOIN players p ON a.playerId = p.id
    WHERE a.eventId = ?
  `).all(eventId);

  res.json(rows);
});

// Update attendance
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.prepare(`UPDATE attendance SET status = ? WHERE id = ?`)
    .run(status, id);

  res.json({ message: "Attendance updated" });
});

// Delete attendance
router.delete("/:id", (req, res) => {
  db.prepare(`DELETE FROM attendance WHERE id = ?`).run(req.params.id);
  res.json({ message: "Attendance deleted" });
});

module.exports = router;
