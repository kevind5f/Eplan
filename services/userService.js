import bcrypt from 'bcrypt';
import db from '../models/db.js';

export function findByEmail(email) {
  return db.users.find(u => u.email === email);
}

export async function registerUser({ name, email, password }) {
  const exists = findByEmail(email);
  if (exists) return null;
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: `u${db.users.length + 1}`, name, email, passwordHash };
  db.users.push(user);
  return user;
}

export function validateCredentials(email, password) {
  const user = findByEmail(email);
  if (!user) return null;
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return null;
  return user;
}

export function getUserById(id) {
  return db.users.find(u => u.id === id);
}

export function updateUser(id, { name, phone, cci }) {
  const user = getUserById(id);
  if (!user) return null;
  if (name !== undefined) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (cci !== undefined) user.cci = cci;
  return user;
}
