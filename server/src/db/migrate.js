import db from "./index.js";

db.exec(`
  CREATE TABLE IF NOT EXISTS planets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    subtitle TEXT,
    image BLOB NOT NULL,
    image_mime TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS satellites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    subtitle TEXT,
    image BLOB NOT NULL,
    image_mime TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messier (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    catalog_id TEXT,
    title TEXT,
    subtitle TEXT,
    image BLOB NOT NULL,
    image_mime TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log("Database migrated.");

export default db;
