import { getUserById, updateUser } from '../services/userService.js';

export function getCurrentUser(req, res) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { passwordHash, ...userWithoutPassword } = req.user;
  res.json(userWithoutPassword);
}

export function updateCurrentUser(req, res) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const user = updateUser(req.user.id, req.body || {});
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { passwordHash, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
}
