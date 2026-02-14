import { Router, Request, Response } from 'express';
import { searchRestaurants } from '../lib/mockData.js';

const router = Router();

router.get('/search', (req: Request, res: Response) => {
  try {
    const { keyword, category, radius, city } = req.query;

    let maxDistance: number | undefined;
    if (radius) {
      maxDistance = parseFloat(radius as string);
    }

    const restaurants = searchRestaurants(
      keyword as string | undefined,
      category as string | undefined,
      maxDistance
    );

    res.json({
      total: restaurants.length,
      restaurants
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to search restaurants' });
  }
});

export default router;
