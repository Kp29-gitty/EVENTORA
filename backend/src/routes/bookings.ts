import { Router } from 'express';
import { prisma } from '../db.js';
import { requireAuth, type AuthRequest } from '../middleware/auth.js';

const router = Router();

router.get('/me', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const rows = await prisma.booking.findMany({
      where: { userId: req.user!.id },
      include: { event: true },
      orderBy: { bookedAt: 'desc' }
    });

    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.post('/:id/cancel', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const booking = await prisma.$transaction(async (tx) => {
      const current = await tx.booking.findUnique({
        where: { id: req.params.id },
        include: { event: true }
      });

      if (!current) {
        throw Object.assign(new Error('Booking not found'), { status: 404 });
      }

      if (current.userId !== req.user!.id) {
        throw Object.assign(
          new Error('You can only cancel your own bookings'),
          { status: 403 }
        );
      }

      if (current.status === 'CANCELLED') {
        throw Object.assign(new Error('Booking is already cancelled'), { status: 409 });
      }

      if (current.event.date <= new Date()) {
        throw Object.assign(
          new Error('Cancellation is closed because the event has started'),
          { status: 400 }
        );
      }

      const changed = await tx.booking.updateMany({
        where: { id: current.id, status: 'CONFIRMED' },
        data: {
          status: 'CANCELLED',
          cancelledAt: new Date()
        }
      });

      if (changed.count !== 1) {
        throw Object.assign(new Error('Booking is already cancelled'), { status: 409 });
      }

      const updated = await tx.booking.findUniqueOrThrow({
        where: { id: current.id },
        include: { event: true }
      });

      await tx.event.update({
        where: { id: current.eventId },
        data: {
          seatsAvailable: { increment: current.quantity }
        }
      });

      return updated;
    });

    res.json(booking);
  } catch (e) {
    next(e);
  }
});

export default router;