import { listBudgets, createBudget, updateBudget, deleteBudget } from '../services/budgetService.js';

export function getAll(req, res) {
  res.json(listBudgets());
}

export function create(req, res) {
  const created = createBudget(req.body || {});
  if (!created) return res.status(400).json({ message: 'All fields are required' });
  res.status(201).json(created);
}

export function update(req, res) {
  const updated = updateBudget(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ message: 'Budget not found' });
  res.json(updated);
}

export function remove(req, res) {
  const ok = deleteBudget(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Budget not found' });
  res.status(204).send();
}
