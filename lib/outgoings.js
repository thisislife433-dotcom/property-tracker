import { initDb } from './db.js';

export function getOutgoings(propertyId) {
  const db = initDb();
  return db
    .prepare('SELECT * FROM outgoings WHERE property_id = ? ORDER BY category, created_at DESC')
    .all(Number(propertyId));
}

export function getOutgoing(id) {
  const db = initDb();
  return db.prepare('SELECT * FROM outgoings WHERE id = ?').get(Number(id));
}

export function createOutgoing(data) {
  const db = initDb();
  const stmt = db.prepare(`
    INSERT INTO outgoings (property_id, category, description, amount, frequency, due_date, paid_date, notes)
    VALUES (@property_id, @category, @description, @amount, @frequency, @due_date, @paid_date, @notes)
  `);

  const result = stmt.run({
    property_id: Number(data.property_id),
    category: data.category,
    description: data.description ?? null,
    amount: Number(data.amount),
    frequency: data.frequency,
    due_date: data.due_date ?? null,
    paid_date: data.paid_date ?? null,
    notes: data.notes ?? null,
  });

  return getOutgoing(result.lastInsertRowid);
}

export function updateOutgoing(id, data) {
  const db = initDb();
  db.prepare(`
    UPDATE outgoings
    SET category = @category,
        description = @description,
        amount = @amount,
        frequency = @frequency,
        due_date = @due_date,
        paid_date = @paid_date,
        notes = @notes
    WHERE id = @id
  `).run({
    id: Number(id),
    category: data.category,
    description: data.description ?? null,
    amount: Number(data.amount),
    frequency: data.frequency,
    due_date: data.due_date ?? null,
    paid_date: data.paid_date ?? null,
    notes: data.notes ?? null,
  });

  return getOutgoing(id);
}

export function deleteOutgoing(id) {
  const db = initDb();
  db.prepare('DELETE FROM outgoings WHERE id = ?').run(Number(id));
}
