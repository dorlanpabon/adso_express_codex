const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const env = require("../config/env");

const dbPath = path.resolve(process.cwd(), env.dbFile);
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Se usa una sola conexion SQLite para toda la app.
const db = new Database(dbPath);
db.pragma("foreign_keys = ON");

module.exports = db;
