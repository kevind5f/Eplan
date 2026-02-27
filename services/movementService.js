import db from '../models/db.js';

export function listMovements() {
  return db.movements;
}

export function createMovement({ date, amount, type, category, accountId, description, tags }) {
  if (!date || !amount || !type || !category || !accountId || !description) return null;
  const account = db.accounts.find(a => a.id === accountId);
  if (!account) return undefined;
  const movement = {
    id: `m${db.movements.length + 1}`,
    date,
    amount,
    type,
    category,
    accountId,
    description,
    tags: tags || []
  };
  db.movements.push(movement);
  account.balance += type === 'INGRESO' ? amount : -amount;
  return movement;
}

export function updateMovement(id, { date, amount, type, category, accountId, description, tags }) {
  const movement = db.movements.find(m => m.id === id);
  if (!movement) return null;
  const account = db.accounts.find(a => a.id === accountId);
  if (!account) return undefined;
  const oldAccount = db.accounts.find(a => a.id === movement.accountId);
  if (oldAccount) {
    oldAccount.balance -= movement.type === 'INGRESO' ? movement.amount : -movement.amount;
  }
  Object.assign(movement, { date, amount, type, category, accountId, description, tags });
  account.balance += type === 'INGRESO' ? amount : -amount;
  return movement;
}

export function deleteMovement(id) {
  const index = db.movements.findIndex(m => m.id === id);
  if (index === -1) return false;
  const movement = db.movements[index];
  const account = db.accounts.find(a => a.id === movement.accountId);
  if (account) {
    account.balance -= movement.type === 'INGRESO' ? movement.amount : -movement.amount;
  }
  db.movements.splice(index, 1);
  return true;
}
