import { validateCredentials, findByEmail } from '../services/userService.js';

export default function authMiddleware(req, res, next) {
  if (req.path === '/api/login' || req.path === '/api/register') return next();
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Unauthorized' });
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const [email, password] = Buffer.from(token, 'base64').toString().split(':');
    const user = validateCredentials(email, password);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}
