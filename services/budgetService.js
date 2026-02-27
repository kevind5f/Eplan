import db from '../models/db.js';

export function listBudgets() {
  return db.budgets;
}

export function createBudget({ category, limit, period, spent }) {
  if (!category || !limit || !period) return null;
  const budget = { id: `b${db.budgets.length + 1}`, category, limit, period, spent: spent || 0 };
  db.budgets.push(budget);
  return budget;
}

export function updateBudget(id, data) {
  const budget = db.budgets.find(b => b.id === id);
  if (!budget) return null;
  Object.assign(budget, data);
  return budget;
}

export function deleteBudget(id) {
  const index = db.budgets.findIndex(b => b.id === id);
  if (index === -1) return false;
  db.budgets.splice(index, 1);
  return true;
}
