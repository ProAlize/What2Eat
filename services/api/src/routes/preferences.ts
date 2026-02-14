import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

const router = Router();

const DEFAULT_USER_ID = 'default-user';

router.get('/', async (req: Request, res: Response) => {
  try {
    let preferences = await prisma.preferences.findFirst({
      where: { userId: DEFAULT_USER_ID }
    });

    if (!preferences) {
      preferences = await prisma.preferences.create({
        data: { userId: DEFAULT_USER_ID }
      });
    }

    res.json(preferences);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get preferences' });
  }
});

router.put('/', async (req: Request, res: Response) => {
  try {
    const { dietType, allergies, taste, budgetMin, budgetMax, maxDistanceKm } = req.body;

    let preferences = await prisma.preferences.findFirst({
      where: { userId: DEFAULT_USER_ID }
    });

    if (preferences) {
      preferences = await prisma.preferences.update({
        where: { id: preferences.id },
        data: {
          dietType: dietType ?? undefined,
          allergies: allergies ?? undefined,
          taste: taste ?? undefined,
          budgetMin: budgetMin ?? undefined,
          budgetMax: budgetMax ?? undefined,
          maxDistanceKm: maxDistanceKm ?? undefined
        }
      });
    } else {
      preferences = await prisma.preferences.create({
        data: {
          userId: DEFAULT_USER_ID,
          dietType,
          allergies,
          taste,
          budgetMin,
          budgetMax,
          maxDistanceKm
        }
      });
    }

    res.json(preferences);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update preferences' });
  }
});

export default router;
