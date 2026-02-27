import db from '../models/db.js';

export function listCurrencies() {
  return db.currencies;
}

export function createCurrency({ code, symbol }) {
  if (!code || !symbol) return null;
  if (!db.currencies) db.currencies = [];
  const currency = { id: `cur${Date.now()}`, code, symbol };
  db.currencies.push(currency);
  return currency;
}

export function deleteCurrency(id) {
  const index = db.currencies.findIndex(c => c.id === id);
  if (index === -1) return false;
  db.currencies.splice(index, 1);
  return true;
}
