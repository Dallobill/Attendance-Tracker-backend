// routes/players.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// Create new player
router.post("/", (req, res) => {
  const { name, team } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const stmt = db.prepare(`INSERT INTO players (name, team) VALUES (?, ?)`);
  const result = stmt.run(name, team);

  res.json({ id: result.lastInsertRowid, name, team });
});

// Get all players
router.get("/", (req, res) => {
  const rows = db.prepare(`SELECT * FROM players`).all();
  res.json(rows);
});

// Get single player
router.get("/:id", (req, res) => {
  const stmt = db.prepare(`SELECT * FROM players WHERE id = ?`);
  const player = stmt.get(req.params.id);

  if (!player) {
    return res.status(404).json({ error: "Player not found" });
  }

  res.json(player);
});

// Update player
router.put("/:id", (req, res) => {
  const { name, team } = req.body;
  db.prepare(`UPDATE players SET name = ?, team = ? WHERE id = ?`)
    .run(name, team, req.params.id);

  res.json({ message: "Player updated" });
});

// Delete player
router.delete("/:id", (req, res) => {
  db.prepare(`DELETE FROM players WHERE id = ?`).run(req.params.id);
  res.json({ message: "Player deleted" });
});

module.exports = router;
