import { initDb } from './db.js';

const FREQUENCY_MULTIPLIERS = {
  Weekly: 52,
  Fortnightly: 26,
  Monthly: 12,
  Quarterly: 4,
  Annually: 1,
  'One-off': 1,
};

function computeAnnualCost(db, propertyId) {
  const outgoings = db
    .prepare('SELECT amount, frequency FROM outgoings WHERE property_id = ?')
    .all(propertyId);

  return outgoings.reduce((sum, o) => {
    const multiplier = FREQUENCY_MULTIPLIERS[o.frequency] ?? 1;
    return sum + o.amount * multiplier;
  }, 0);
}

export function getProperties() {
  const db = initDb();
  const properties = db
    .prepare('SELECT * FROM properties ORDER BY created_at DESC')
    .all();

  return properties.map((p) => ({
    ...p,
    annual_cost: computeAnnualCost(db, p.id),
  }));
}

export function getProperty(id) {
  const db = initDb();
  const property = db
    .prepare('SELECT * FROM properties WHERE id = ?')
    .get(id);

  if (!property) return null;

  return {
    ...property,
    annual_cost: computeAnnualCost(db, property.id),
  };
}

export function createProperty(data) {
  const db = initDb();
  const stmt = db.prepare(`
    INSERT INTO properties (address, suburb, state, postcode, property_type, purchase_price, purchase_date, notes)
    VALUES (@address, @suburb, @state, @postcode, @property_type, @purchase_price, @purchase_date, @notes)
  `);

  const result = stmt.run({
    address: data.address ?? null,
    suburb: data.suburb ?? null,
    state: data.state ?? null,
    postcode: data.postcode ?? null,
    property_type: data.property_type ?? null,
    purchase_price: data.purchase_price ? Number(data.purchase_price) : null,
    purchase_date: data.purchase_date ?? null,
    notes: data.notes ?? null,
  });

  return getProperty(result.lastInsertRowid);
}

export function updateProperty(id, data) {
  const db = initDb();
  const stmt = db.prepare(`
    UPDATE properties
    SET address = @address,
        suburb = @suburb,
        state = @state,
        postcode = @postcode,
        property_type = @property_type,
        purchase_price = @purchase_price,
        purchase_date = @purchase_date,
        notes = @notes
    WHERE id = @id
  `);

  stmt.run({
    id: Number(id),
    address: data.address ?? null,
    suburb: data.suburb ?? null,
    state: data.state ?? null,
    postcode: data.postcode ?? null,
    property_type: data.property_type ?? null,
    purchase_price: data.purchase_price ? Number(data.purchase_price) : null,
    purchase_date: data.purchase_date ?? null,
    notes: data.notes ?? null,
  });

  return getProperty(id);
}

export function deleteProperty(id) {
  const db = initDb();
  db.prepare('DELETE FROM properties WHERE id = ?').run(Number(id));
}
