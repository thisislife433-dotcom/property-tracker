import { initDb, saveDb, queryAll, queryOne, runSql } from './db.js';

const FREQUENCY_MULTIPLIERS = {
  Weekly: 52,
  Fortnightly: 26,
  Monthly: 12,
  Quarterly: 4,
  Annually: 1,
  'One-off': 1,
};

function computeAnnualCost(db, propertyId) {
  const outgoings = queryAll(db, 'SELECT amount, frequency FROM outgoings WHERE property_id = ?', [propertyId]);
  return outgoings.reduce((sum, o) => {
    const multiplier = FREQUENCY_MULTIPLIERS[o.frequency] ?? 1;
    return sum + o.amount * multiplier;
  }, 0);
}

export async function getProperties() {
  const db = await initDb();
  const properties = queryAll(db, 'SELECT * FROM properties ORDER BY created_at DESC');
  return properties.map((p) => ({ ...p, annual_cost: computeAnnualCost(db, p.id) }));
}

export async function getProperty(id) {
  const db = await initDb();
  const property = queryOne(db, 'SELECT * FROM properties WHERE id = ?', [Number(id)]);
  if (!property) return null;
  return { ...property, annual_cost: computeAnnualCost(db, property.id) };
}

export async function createProperty(data) {
  const db = await initDb();
  const lastId = runSql(db,
    `INSERT INTO properties (address, suburb, state, postcode, property_type, purchase_price, purchase_date, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.address ?? null,
      data.suburb ?? null,
      data.state ?? null,
      data.postcode ?? null,
      data.property_type ?? null,
      data.purchase_price ? Number(data.purchase_price) : null,
      data.purchase_date ?? null,
      data.notes ?? null,
    ]
  );
  saveDb(db);
  return getProperty(lastId);
}

export async function updateProperty(id, data) {
  const db = await initDb();
  db.run(
    `UPDATE properties
     SET address = ?, suburb = ?, state = ?, postcode = ?, property_type = ?,
         purchase_price = ?, purchase_date = ?, notes = ?
     WHERE id = ?`,
    [
      data.address ?? null,
      data.suburb ?? null,
      data.state ?? null,
      data.postcode ?? null,
      data.property_type ?? null,
      data.purchase_price ? Number(data.purchase_price) : null,
      data.purchase_date ?? null,
      data.notes ?? null,
      Number(id),
    ]
  );
  saveDb(db);
  return getProperty(id);
}

export async function deleteProperty(id) {
  const db = await initDb();
  db.run('DELETE FROM properties WHERE id = ?', [Number(id)]);
  saveDb(db);
}
