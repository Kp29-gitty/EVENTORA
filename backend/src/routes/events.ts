import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import {
  requireAuth,
  requireAdmin,
  type AuthRequest
} from '../middleware/auth.js';

const router = Router();

const eventInput = z.object({
  code: z.string().min(3).max(30),
  name: z.string().min(3),
  description: z.string().min(10),
  venue: z.string().min(2),
  category: z.string().min(2),
  date: z.string().datetime(),
  price: z.number().nonnegative(),
  totalSeats: z.number().int().positive(),
  seatsAvailable: z.number().int().nonnegative()
});
// GET all upcoming events
router.get('/', async (_req, res, next) => {
  try {
    const events = await prisma.event.findMany({
      where: {
        date: { gte: new Date() }
      },
      orderBy: {
        date: 'asc'
      }
    });

    res.json(events);
  } catch (error) {
    next(error);
  }
});

// SEARCH events
router.get('/search', async (req, res, next) => {
  try {
    const q = String(req.query.q || '');
    const category = String(req.query.category || '');
    const minPrice = req.query.minPrice
      ? Number(req.query.minPrice)
      : undefined;
    const maxPrice = req.query.maxPrice
      ? Number(req.query.maxPrice)
      : undefined;
    const startDate = req.query.startDate
      ? new Date(String(req.query.startDate))
      : undefined;
    const endDate = req.query.endDate
      ? new Date(String(req.query.endDate))
      : undefined;

    if (
      (minPrice !== undefined && (!Number.isFinite(minPrice) || minPrice < 0)) ||
      (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0)) ||
      (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) ||
      (startDate && Number.isNaN(startDate.getTime())) ||
      (endDate && Number.isNaN(endDate.getTime())) ||
      (startDate && endDate && startDate > endDate)
    ) {
      return res.status(400).json({ error: 'Invalid search filters' });
    }

    const events = await prisma.event.findMany({
      where: {
        date: {
          gte: startDate && startDate > new Date() ? startDate : new Date(),
          ...(endDate ? { lte: endDate } : {})
        },
        ...(q
          ? {
              OR: [
                { name: { contains: q, mode: 'insensitive' } },
                { venue: { contains: q, mode: 'insensitive' } },
                { category: { contains: q, mode: 'insensitive' } }
              ]
            }
          : {}),
        ...(category
          ? {
              category: {
                equals: category,
                mode: 'insensitive'
              }
            }
          : {}),
        ...(minPrice !== undefined || maxPrice !== undefined
          ? {
              price: {
                ...(minPrice !== undefined ? { gte: minPrice } : {}),
                ...(maxPrice !== undefined ? { lte: maxPrice } : {})
              }
            }
          : {})
      },
      orderBy: { date: 'asc' },
      take: 100
    });

    res.json(events);
  } catch (error) {
    next(error);
  }
});
// CREATE event (Admin only)
router.post(
  '/',
  requireAuth,
  requireAdmin,
  async (req, res, next) => {
    try {
      const data = eventInput.parse(req.body);

      const event = await prisma.event.create({
        data: {
          ...data,
          date: new Date(data.date)
        }
      });

      res.status(201).json(event);
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(409).json({
          error: 'Event code already exists'
        });
      }

      next(error);
    }
  }
);

// UPDATE event (Admin only)
router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  async (req, res, next) => {
    try {
      const data = eventInput.partial().parse(req.body);

      const event = await prisma.event.update({
        where: { id: req.params.id },
        data: {
          ...data,
          ...(data.date ? { date: new Date(data.date) } : {})
        }
      });

      res.json(event);
    } catch (error) {
      next(error);
    }
  }
);

// DELETE event (Admin only)
router.delete(
  '/:id',
  requireAuth,
  requireAdmin,
  async (req, res, next) => {
    try {
      await prisma.event.delete({
        where: { id: req.params.id }
      });

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// ADD seats (Admin only)
router.post(
  '/:id/add-seats',
  requireAuth,
  requireAdmin,
  async (req, res, next) => {
    try {
      const seats = z.number().int().positive().parse(req.body.seats);

      const event = await prisma.event.update({
        where: { id: req.params.id },
        data: {
          seatsAvailable: {
            increment: seats
          }
        }
      });

      res.json(event);
    } catch (error) {
      next(error);
    }
  }
);

// BOOK tickets
router.post(
  '/:id/book',
  requireAuth,
  async (req: AuthRequest, res, next) => {
    try {
      const tickets = z.number().int().min(1).parse(req.body.tickets);
      const eventId = req.params.id;

      const result = await prisma.$transaction(async (tx) => {
        const event = await tx.event.findUnique({
          where: { id: eventId }
        });

        if (!event) {
          throw Object.assign(
            new Error('Event not found'),
            { status: 404 }
          );
        }

        if (event.date <= new Date()) {
          throw Object.assign(
            new Error('This event has already started'),
            { status: 400 }
          );
        }

        if (event.seatsAvailable < tickets) {
          throw Object.assign(
            new Error('Not enough seats available'),
            { status: 409 }
          );
        }

        // Atomically reserve available seats
        const seatUpdate = await tx.event.updateMany({
          where: {
            id: eventId,
            seatsAvailable: { gte: tickets },
            date: { gt: new Date() }
          },
          data: {
            seatsAvailable: {
              decrement: tickets
            }
          }
        });

        if (seatUpdate.count !== 1) {
          throw Object.assign(
            new Error('Not enough seats available; please refresh and try again'),
            { status: 409 }
          );
        }

        const price = Number(event.price);

        // Create booking using actual Prisma Booking fields
        return tx.booking.create({
          data: {
            userId: req.user!.id,
            eventId,
            quantity: tickets,
            totalPrice: price * tickets
          },
          include: {
            event: true
          }
        });
      });

      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
);

export default router;