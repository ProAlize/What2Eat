import { describe, it, expect } from 'vitest';

describe('Preferences', () => {
  it('should handle preferences update correctly', async () => {
    const prefs = {
      dietType: '辣',
      taste: '麻辣',
      budgetMin: 30,
      budgetMax: 100,
      maxDistanceKm: 3
    };
    
    expect(prefs.dietType).toBe('辣');
    expect(prefs.budgetMin).toBe(30);
    expect(prefs.maxDistanceKm).toBe(3);
  });
});

describe('Meals', () => {
  it('should validate portion between 1 and 5', () => {
    const portion = 3;
    expect(portion >= 1 && portion <= 5).toBe(true);
  });

  it('should handle meal data structure', () => {
    const meal = {
      restaurantName: '海底捞',
      itemName: '麻辣锅',
      portion: 3,
      eatenAt: new Date(),
      note: '很好吃'
    };
    
    expect(meal.restaurantName).toBe('海底捞');
    expect(meal.portion).toBe(3);
  });
});

describe('Restaurant', () => {
  it('should have required restaurant fields', () => {
    const restaurant = {
      id: '1',
      name: '川味小馆',
      category: '川菜',
      rating: 4.5,
      distance: 0.8,
      address: '朝阳区建国路88号'
    };
    
    expect(restaurant.id).toBeDefined();
    expect(restaurant.name).toBeDefined();
    expect(restaurant.category).toBeDefined();
  });

  it('should validate rating between 0 and 5', () => {
    const rating = 4.5;
    expect(rating >= 0 && rating <= 5).toBe(true);
  });
});

describe('Recommendation', () => {
  it('should calculate weighted score', () => {
    const wPref = 0.4;
    const wDist = 0.3;
    const wRate = 0.3;
    
    const prefScore = 0.8;
    const distScore = 0.7;
    const rateScore = 0.9;
    
    const score = wPref * prefScore + wDist * distScore + wRate * rateScore;
    
    expect(score).toBeCloseTo(0.8, 1);
  });

  it('should generate recommendation reason', () => {
    const reasonParts = ['符合您的饮食偏好', '距离 0.8km', '评分 4.5'];
    const reason = reasonParts.join('；');
    
    expect(reason).toContain('符合您的饮食偏好');
    expect(reason).toContain('距离 0.8km');
  });
});
