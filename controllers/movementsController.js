import { listMovements, createMovement, updateMovement, deleteMovement } from '../services/movementService.js';

export function getAll(req, res) {
  res.json(listMovements());
}

export function create(req, res) {
  const created = createMovement(req.body || {});
  if (created === null) return res.status(400).json({ message: 'All fields are required' });
  if (created === undefined) return res.status(404).json({ message: 'Account not found' });
  res.status(201).json(created);
}

export function update(req, res) {
  const updated = updateMovement(req.params.id, req.body || {});
  if (updated === null) return res.status(404).json({ message: 'Movement not found' });
  if (updated === undefined) return res.status(404).json({ message: 'Account not found' });
  res.json(updated);
}

export function remove(req, res) {
  const ok = deleteMovement(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Movement not found' });
  res.status(204).send();
}
