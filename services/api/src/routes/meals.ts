import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

const router = Router();

const DEFAULT_USER_ID = 'default-user';

router.post('/', async (req: Request, res: Response) => {
  try {
    const { restaurantName, itemName, portion, eatenAt, note } = req.body;

    if (!portion || portion < 1 || portion > 5) {
      return res.status(400).json({ error: 'Portion must be between 1 and 5' });
    }

    const meal = await prisma.meal.create({
      data: {
        userId: DEFAULT_USER_ID,
        restaurantName,
        itemName,
        portion,
        eatenAt: new Date(eatenAt || new Date()),
        note
      }
    });

    res.status(201).json(meal);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create meal' });
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    const { dateRange, startDate, endDate } = req.query;

    let where: any = { userId: DEFAULT_USER_ID };

    if (dateRange === 'today') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      where.eatenAt = { gte: today };
    } else if (dateRange === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      where.eatenAt = { gte: weekAgo };
    } else if (dateRange === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      where.eatenAt = { gte: monthAgo };
    } else if (startDate && endDate) {
      where.eatenAt = {
        gte: new Date(startDate as string),
        lte: new Date(endDate as string)
      };
    }

    const meals = await prisma.meal.findMany({
      where,
      orderBy: { eatenAt: 'desc' }
    });

    res.json(meals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get meals' });
  }
});

export default router;
