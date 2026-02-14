import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number | null;
  distance: number | null;
  address: string | null;
  latitude?: number;
  longitude?: number;
}

export interface Preferences {
  id: string;
  userId: string;
  dietType: string | null;
  allergies: string | null;
  taste: string | null;
  budgetMin: number | null;
  budgetMax: number | null;
  maxDistanceKm: number | null;
  updatedAt: string;
}

export interface Meal {
  id: string;
  userId: string;
  restaurantName: string | null;
  itemName: string | null;
  portion: number;
  eatenAt: string;
  note: string | null;
  createdAt: string;
}

export interface RecommendationItem {
  restaurant: Restaurant;
  score: number;
  reason: string;
}

export interface MealRecommendation {
  breakfast: RecommendationItem[];
  lunch: RecommendationItem[];
  dinner: RecommendationItem[];
}

export interface RecommendationsResponse {
  timeSegment: string;
  recommendations: MealRecommendation;
}

export const preferencesApi = {
  get: () => api.get<Preferences>('/preferences'),
  update: (data: Partial<Preferences>) => api.put<Preferences>('/preferences', data),
};

export const restaurantsApi = {
  search: (params: { keyword?: string; category?: string; radius?: number }) =>
    api.get<{ total: number; restaurants: Restaurant[] }>('/restaurants/search', { params }),
};

export const mealsApi = {
  create: (data: { restaurantName?: string; itemName?: string; portion: number; eatenAt?: string; note?: string }) =>
    api.post<Meal>('/meals', data),
  getAll: (params?: { dateRange?: string }) =>
    api.get<Meal[]>('/meals', { params }),
};

export const recommendationsApi = {
  getToday: () => api.get<RecommendationsResponse>('/recommendations/today'),
};

export default api;
