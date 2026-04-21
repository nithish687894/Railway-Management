const path = require("path");
const fs = require("fs");
const sqlite3 = require("sqlite3").verbose();

const customDbPath = process.env.SQLITE_DB_PATH;
const databaseDir = customDbPath
  ? path.dirname(customDbPath)
  : path.join(__dirname, "../../database");
const databaseFilePath = customDbPath || path.join(databaseDir, "railway.db");

if (!fs.existsSync(databaseDir)) {
  fs.mkdirSync(databaseDir, { recursive: true });
}

const db = new sqlite3.Database(databaseFilePath, (error) => {
  if (error) {
    console.error("Database connection failed:", error.message);
  } else {
    console.log("Connected to SQLite database.");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticketNumber INTEGER UNIQUE NOT NULL,
      trainName TEXT NOT NULL,
      source TEXT NOT NULL,
      destination TEXT NOT NULL,
      passengerName TEXT NOT NULL,
      passengerID TEXT NOT NULL,
      age INTEGER NOT NULL,
      coach TEXT NOT NULL,
      seatNumber TEXT NOT NULL,
      fare REAL NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;
