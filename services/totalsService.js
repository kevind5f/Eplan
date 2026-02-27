import db from '../models/db.js';

export function computeTotals() {
  const balance = db.accounts.reduce((sum, a) => sum + a.balance, 0);
  const movements = db.movements.map(m => ({
    date: m.date,
    amount: m.amount,
    category: m.category,
    type: m.type
  }));
  return { balance, movements };
}
