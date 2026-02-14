import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { getRecommendations, getTimeSegment } from '../lib/recommendation.js';

const router = Router();

const DEFAULT_USER_ID = 'default-user';

router.get('/today', async (req: Request, res: Response) => {
  try {
    const preferences = await prisma.preferences.findFirst({
      where: { userId: DEFAULT_USER_ID }
    });

    const timeSegment = getTimeSegment();
    const recommendations = getRecommendations(preferences, timeSegment);

    res.json({
      timeSegment,
      recommendations
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

export default router;
