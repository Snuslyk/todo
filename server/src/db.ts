import { createClient } from '@libsql/client';

const db = createClient({
  url: process.env.DATABASE_URL || 'file:data.db',
});

export async function initDb() {
  await db.execute(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT NOT NULL,
    text TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    editedByAdmin INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL
  );
  `);
}

export default db;
