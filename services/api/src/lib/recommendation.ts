import { Restaurant, Recommendation, Preferences, TimeSegment } from '../../../packages/shared/src/index.js';
import { searchRestaurants } from './mockData.js';

const WEIGHTS = {
  pref: 0.4,
  dist: 0.3,
  rate: 0.3
};

export function getTimeSegment(): TimeSegment {
  const hour = new Date().getHours();
  
  if (hour >= 5 && hour < 9) return 'breakfast';
  if (hour >= 9 && hour < 14) return 'lunch';
  if (hour >= 17 && hour < 21) return 'dinner';
  if (hour >= 21 || hour < 5) return 'late-night';
  return 'non-fixed';
}

export function calculateScore(
  restaurant: Restaurant,
  preferences: Preferences | null,
  maxDistanceKm: number | null
): { score: number; reason: string } {
  let prefScore = 0.5;
  let reasonParts: string[] = [];

  if (preferences) {
    if (preferences.dietType) {
      const dietTypes = preferences.dietType.toLowerCase();
      if (
        restaurant.category.toLowerCase().includes('川菜') && dietTypes.includes('辣') ||
        restaurant.category.toLowerCase().includes('粤菜') && dietTypes.includes('清淡') ||
        restaurant.category.toLowerCase().includes('火锅') && dietTypes.includes('火锅')
      ) {
        prefScore += 0.3;
        reasonParts.push('符合您的饮食偏好');
      }
    }

    if (preferences.taste) {
      const tastes = preferences.taste.toLowerCase();
      if (
        (tastes.includes('辣') && restaurant.category.toLowerCase().includes('川菜')) ||
        (tastes.includes('清淡') && restaurant.category.toLowerCase().includes('粤菜')) ||
        (tastes.includes('鲜') && restaurant.category.toLowerCase().includes('日料'))
      ) {
        prefScore += 0.2;
      }
    }

    if (preferences.budgetMin && preferences.budgetMax) {
      const avgPrice = 30 + Math.random() * 70;
      if (avgPrice >= preferences.budgetMin && avgPrice <= preferences.budgetMax) {
        reasonParts.push('在您的预算范围内');
      }
    }
  }

  prefScore = Math.min(prefScore, 1);

  let distScore = 0.5;
  if (restaurant.distance !== null && maxDistanceKm) {
    distScore = Math.max(0, 1 - (restaurant.distance / maxDistanceKm));
    if (restaurant.distance <= 1) {
      reasonParts.push(`距离 ${restaurant.distance}km`);
    }
  } else if (restaurant.distance !== null) {
    if (restaurant.distance <= 1) {
      distScore = 0.9;
      reasonParts.push(`距离 ${restaurant.distance}km`);
    } else if (restaurant.distance <= 2) {
      distScore = 0.6;
      reasonParts.push(`距离 ${restaurant.distance}km`);
    }
  }

  let rateScore = 0.5;
  if (restaurant.rating !== null) {
    rateScore = restaurant.rating / 5;
    if (restaurant.rating >= 4.5) {
      reasonParts.push(`评分 ${restaurant.rating}`);
    }
  }

  const score =
    WEIGHTS.pref * prefScore +
    WEIGHTS.dist * distScore +
    WEIGHTS.rate * rateScore;

  const reason = reasonParts.length > 0
    ? reasonParts.join('；')
    : '综合评分推荐';

  return { score: Math.round(score * 100) / 100, reason };
}

export function getRecommendations(
  preferences: Preferences | null,
  timeSegment?: TimeSegment
): { breakfast: Recommendation[]; lunch: Recommendation[]; dinner: Recommendation[] } {
  const segment = timeSegment || getTimeSegment();
  const restaurants = searchRestaurants();
  const maxDistance = preferences?.maxDistanceKm || 5;

  const categoryBySegment: Record<TimeSegment, string[]> = {
    breakfast: ['面馆', '小吃', '快餐', '粤菜'],
    lunch: ['川菜', '粤菜', '火锅', '快餐', '面馆', '江浙菜', '西北菜'],
    dinner: ['火锅', '川菜', '粤菜', '日料', '江浙菜', '西北菜'],
    'late-night': ['火锅', '烧烤', '小吃', '快餐'],
    'non-fixed': ['川菜', '粤菜', '火锅', '日料', '面馆', '快餐', '江浙菜', '西北菜']
  };

  const categories = categoryBySegment[segment];

  const filtered = restaurants.filter(r => 
    categories.includes(r.category)
  );

  const scored: Recommendation[] = filtered.map(r => {
    const { score, reason } = calculateScore(r, preferences, maxDistance);
    return { restaurant: r, score, reason };
  });

  scored.sort((a, b) => b.score - a.score);

  const top3 = scored.slice(0, 3);

  return {
    breakfast: segment === 'breakfast' ? top3 : scored.slice(0, 3),
    lunch: segment === 'lunch' ? top3 : scored.slice(0, 3),
    dinner: segment === 'dinner' ? top3 : scored.slice(0, 3)
  };
}
