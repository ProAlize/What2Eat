export interface User {
  id: string;
  email: string;
  createdAt: Date;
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
  updatedAt: Date;
}

export interface Meal {
  id: string;
  userId: string;
  restaurantName: string | null;
  itemName: string | null;
  portion: number;
  eatenAt: Date;
  note: string | null;
}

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

export interface Recommendation {
  restaurant: Restaurant;
  score: number;
  reason: string;
}

export interface MealRecommendation {
  breakfast: Recommendation[];
  lunch: Recommendation[];
  dinner: Recommendation[];
}

export type TimeSegment = 'breakfast' | 'lunch' | 'dinner' | 'late-night' | 'non-fixed';

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface UpdatePreferencesRequest {
  dietType?: string | null;
  allergies?: string | null;
  taste?: string | null;
  budgetMin?: number | null;
  budgetMax?: number | null;
  maxDistanceKm?: number | null;
}

export interface CreateMealRequest {
  restaurantName?: string | null;
  itemName?: string | null;
  portion: number;
  eatenAt: string;
  note?: string | null;
}

export interface SearchRestaurantsQuery {
  city?: string;
  keyword?: string;
  radius?: number;
  lat?: number;
  lng?: number;
}
