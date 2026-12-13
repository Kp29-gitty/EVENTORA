import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../db.js';
const router = Router();
const credentials = z.object({ name: z.string().min(2).max(80).optional(), email: z.string().email(), password: z.string().min(8) });
router.post('/register', async (req, res, next) => { try {
  const data = credentials.extend({ name: z.string().min(2).max(80) }).parse(req.body);
  const passwordHash = await bcrypt.hash(data.password, 12);
  const user = await prisma.user.create({ data: { name: data.name, email: data.email.toLowerCase(), passwordHash } });
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
} catch (e:any) { if (e.code === 'P2002') return res.status(409).json({ error: 'An account with this email already exists' }); next(e); } });
router.post('/login', async (req, res, next) => { try {
  const data = credentials.omit({ name: true }).parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password' });
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'dev-only-secret', { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
} catch (e) { next(e); } });
export default router;
