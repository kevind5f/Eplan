import { listDebts, createDebt, updateDebt, deleteDebt } from '../services/debtService.js';

export function getAll(req, res) {
  res.json(listDebts());
}

export function create(req, res) {
  const created = createDebt(req.body || {});
  if (!created) return res.status(400).json({ message: 'All fields are required' });
  res.status(201).json(created);
}

export function update(req, res) {
  const updated = updateDebt(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ message: 'Debt not found' });
  res.json(updated);
}

export function remove(req, res) {
  const ok = deleteDebt(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Debt not found' });
  res.status(204).send();
}
