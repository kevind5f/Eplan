import db from '../models/db.js';

export function listDebts() {
  return db.debts;
}

export function createDebt({ creditor, amount, monthlyPayment, termMonths }) {
  if (!creditor || !amount || !monthlyPayment || !termMonths) return null;
  const debt = { id: `d${db.debts.length + 1}`, creditor, amount, monthlyPayment, termMonths };
  db.debts.push(debt);
  return debt;
}

export function updateDebt(id, data) {
  const debt = db.debts.find(d => d.id === id);
  if (!debt) return null;
  Object.assign(debt, data);
  return debt;
}

export function deleteDebt(id) {
  const index = db.debts.findIndex(d => d.id === id);
  if (index === -1) return false;
  db.debts.splice(index, 1);
  return true;
}
