import { initDb, saveDb, queryAll, queryOne, runSql } from './db.js';

export async function getOutgoings(propertyId) {
  const db = await initDb();
  return queryAll(db, 'SELECT * FROM outgoings WHERE property_id = ? ORDER BY category, created_at DESC', [Number(propertyId)]);
}

export async function getOutgoing(id) {
  const db = await initDb();
  return queryOne(db, 'SELECT * FROM outgoings WHERE id = ?', [Number(id)]);
}

export async function createOutgoing(data) {
  const db = await initDb();
  const lastId = runSql(db,
    `INSERT INTO outgoings (property_id, category, description, amount, frequency, due_date, paid_date, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      Number(data.property_id),
      data.category,
      data.description ?? null,
      Number(data.amount),
      data.frequency,
      data.due_date ?? null,
      data.paid_date ?? null,
      data.notes ?? null,
    ]
  );
  saveDb(db);
  return getOutgoing(lastId);
}

export async function updateOutgoing(id, data) {
  const db = await initDb();
  db.run(
    `UPDATE outgoings
     SET category = ?, description = ?, amount = ?, frequency = ?,
         due_date = ?, paid_date = ?, notes = ?
     WHERE id = ?`,
    [
      data.category,
      data.description ?? null,
      Number(data.amount),
      data.frequency,
      data.due_date ?? null,
      data.paid_date ?? null,
      data.notes ?? null,
      Number(id),
    ]
  );
  saveDb(db);
  return getOutgoing(id);
}

export async function deleteOutgoing(id) {
  const db = await initDb();
  db.run('DELETE FROM outgoings WHERE id = ?', [Number(id)]);
  saveDb(db);
}
