import express from 'express';
import cors from 'cors';
import db, { initDb } from './db';
import { adminOnly, issueAdminToken, validateAdminCreds } from './auth';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
const PAGE_SIZE = 3;

function isValidEmail(email: string) {
  return /.+@.+\..+/.test(email);
}

const sortableColumns = new Set(['username', 'email', 'status']);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (validateAdminCreds(username, password)) {
    const token = issueAdminToken();
    return res.json({ token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

app.post('/api/tasks', async (req, res) => {
  const { username, email, text } = req.body || {};
  if (!username || !email || !text) return res.status(400).json({ error: 'username, email and text are required' });
  if (!isValidEmail(email)) return res.status(400).json({ error: 'Invalid email' });
  const createdAt = new Date().toISOString();
  await db.execute({ sql: `INSERT INTO tasks (username, email, text, completed, editedByAdmin, createdAt) VALUES (?, ?, ?, 0, 0, ?)`, args: [username, email, text, createdAt] });
  const result = await db.execute({ sql: `SELECT * FROM tasks ORDER BY id DESC LIMIT 1` });
  res.status(201).json(result.rows[0]);
});

app.get('/api/tasks', async (req, res) => {
  const page = Math.max(parseInt(String(req.query.page || '1'), 10) || 1, 1);
  const sort = String(req.query.sort || 'username');
  const order = String(req.query.order || 'asc').toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  if (!sortableColumns.has(sort)) return res.status(400).json({ error: 'Invalid sort column' });
  const sortColumn = sort === 'status' ? 'completed' : sort;
  const totalRes = await db.execute({ sql: 'SELECT COUNT(*) as c FROM tasks' });
  const total = Number(totalRes.rows[0].c);
  const offset = (page - 1) * PAGE_SIZE;
  const tasksRes = await db.execute({ sql: `SELECT * FROM tasks ORDER BY ${sortColumn} ${order} LIMIT ? OFFSET ?`, args: [PAGE_SIZE, offset] });
  res.json({ tasks: tasksRes.rows, total, page, pageSize: PAGE_SIZE, sort, order: order.toLowerCase() });
});

app.put('/api/tasks/:id', adminOnly, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid id' });
  const { text, completed } = req.body as { text?: string; completed?: boolean };
  if (text === undefined && completed === undefined) return res.status(400).json({ error: 'Nothing to update' });
  const rowRes = await db.execute({ sql: 'SELECT * FROM tasks WHERE id = ?', args: [id] });
  if (rowRes.rows.length === 0) return res.status(404).json({ error: 'Not found' });
  const row: any = rowRes.rows[0];
  const newText = text !== undefined ? String(text) : row.text;
  const newCompleted = completed !== undefined ? (completed ? 1 : 0) : row.completed;
  const editedByAdmin = text !== undefined && newText !== row.text ? 1 : row.editedByAdmin;
  await db.execute({ sql: 'UPDATE tasks SET text=?, completed=?, editedByAdmin=? WHERE id=?', args: [newText, newCompleted, editedByAdmin, id] });
  const updatedRes = await db.execute({ sql: 'SELECT * FROM tasks WHERE id = ?', args: [id] });
  res.json(updatedRes.rows[0]);
});

async function bootstrap() {
  await initDb();
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
}
bootstrap().catch((e) => { console.error('Failed to start server:', e); process.exit(1); });
