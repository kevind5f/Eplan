import { registerUser, validateCredentials } from '../services/userService.js';

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' });
  const user = await registerUser({ name, email, password });
  if (!user) return res.status(400).json({ message: 'User already exists' });
  res.status(201).json(user);
}

export function login(req, res) {
  const { email, password } = req.body;
  const user = validateCredentials(email, password);
  if (!user) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } });
}
