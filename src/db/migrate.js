const db = require("./connection");

function migrate() {
  // Esta tabla guarda solo el hash de la clave, nunca la clave real.
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

if (require.main === module) {
  migrate();
  console.log("Migraciones ejecutadas correctamente");
}

module.exports = migrate;
