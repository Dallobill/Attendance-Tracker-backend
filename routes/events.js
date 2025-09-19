// routes/events.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// Create event
router.post("/", (req, res) => {
  const { title, date, location } = req.body;

  if (!title || !date) {
    return res.status(400).json({ error: "Title and date are required" });
  }

  const stmt = db.prepare(`INSERT INTO events (title, date, location) VALUES (?, ?, ?)`);
  const result = stmt.run(title, date, location);

  res.json({ id: result.lastInsertRowid, title, date, location });
});

// Get all events
router.get("/", (req, res) => {
  const rows = db.prepare(`SELECT * FROM events`).all();
  res.json(rows);
});

// Get single event
router.get("/:id", (req, res) => {
  const stmt = db.prepare(`SELECT * FROM events WHERE id = ?`);
  const event = stmt.get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.json(event);
});

// Update event
router.put("/:id", (req, res) => {
  const { title, date, location } = req.body;
  db.prepare(`UPDATE events SET title = ?, date = ?, location = ? WHERE id = ?`)
    .run(title, date, location, req.params.id);

  res.json({ message: "Event updated" });
});

// Delete event
router.delete("/:id", (req, res) => {
  db.prepare(`DELETE FROM events WHERE id = ?`).run(req.params.id);
  res.json({ message: "Event deleted" });
});

module.exports = router;
