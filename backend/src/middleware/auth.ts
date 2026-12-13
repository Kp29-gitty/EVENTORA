import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
export type AuthRequest = Request & { user?: { id: string; role: 'USER' | 'ADMIN' } };
export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Authentication required' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-only-secret') as AuthRequest['user']; next(); }
  catch { return res.status(401).json({ error: 'Invalid or expired token' }); }
}
export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== 'ADMIN') return res.status(403).json({ error: 'Administrator access required' });
  next();
}
