// models/init.js
// Initialize database tables: players, events, attendance

const db = require("../db");

// Players table
db.prepare(`
  CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    team TEXT
  )
`).run();

// Events table
db.prepare(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT
  )
`).run();

// Attendance table (links players & events)
db.prepare(`
  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    playerId INTEGER NOT NULL,
    eventId INTEGER NOT NULL,
    status TEXT CHECK(status IN ('present','absent','late')) NOT NULL,
    FOREIGN KEY (playerId) REFERENCES players(id),
    FOREIGN KEY (eventId) REFERENCES events(id)
  )
`).run();

console.log("Database initialized with tables: players, events, attendance");
