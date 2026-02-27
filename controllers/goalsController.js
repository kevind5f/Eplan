import { listGoals, createGoal, updateGoal, deleteGoal } from '../services/goalService.js';

export function getAll(req, res) {
  res.json(listGoals());
}

export function create(req, res) {
  const created = createGoal(req.body || {});
  if (!created) return res.status(400).json({ message: 'All fields are required' });
  res.status(201).json(created);
}

export function update(req, res) {
  const updated = updateGoal(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ message: 'Goal not found' });
  res.json(updated);
}

export function remove(req, res) {
  const ok = deleteGoal(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Goal not found' });
  res.status(204).send();
}
