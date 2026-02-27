import db from '../models/db.js';

export function listAccounts() {
  return db.accounts;
}

export function createAccount(data) {
  const account = { id: `a${db.accounts.length + 1}`, ...data };
  db.accounts.push(account);
  return account;
}

export function updateAccount(id, data) {
  const account = db.accounts.find(a => a.id === id);
  if (!account) return null;
  Object.assign(account, data);
  return account;
}

export function deleteAccount(id) {
  const index = db.accounts.findIndex(a => a.id === id);
  if (index === -1) return false;
  db.accounts.splice(index, 1);
  return true;
}
