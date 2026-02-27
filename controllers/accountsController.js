import { listAccounts, createAccount, updateAccount, deleteAccount } from '../services/accountService.js';

export function getAll(req, res) {
  res.json(listAccounts());
}

export function create(req, res) {
  const account = createAccount(req.body || {});
  res.status(201).json(account);
}

export function update(req, res) {
  const account = updateAccount(req.params.id, req.body || {});
  if (!account) return res.status(404).json({ message: 'Account not found' });
  res.json(account);
}

export function remove(req, res) {
  const ok = deleteAccount(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Account not found' });
  res.status(204).send();
}
