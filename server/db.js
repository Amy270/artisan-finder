const path = require("path");
const Database = require("better-sqlite3");

const dbPath = path.join(__dirname, "artisan-finder.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS artisans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    trade TEXT NOT NULL,
    location TEXT NOT NULL,
    bio TEXT,
    years_experience INTEGER DEFAULT 0,
    rating REAL DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    verified INTEGER DEFAULT 0,
    price_range TEXT,
    phone TEXT,
    initials TEXT
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    artisan_id INTEGER NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    job_description TEXT NOT NULL,
    preferred_date TEXT NOT NULL,
    preferred_time TEXT,
    status TEXT DEFAULT 'pending',
    ticket_code TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artisan_id) REFERENCES artisans (id)
  );
`);

module.exports = db;
