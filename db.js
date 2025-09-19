// db.js
const Database = require("better-sqlite3");

const db = new Database("./attendance.db", { verbose: console.log });
  
module.exports = db;

