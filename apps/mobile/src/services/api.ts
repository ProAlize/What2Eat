const API_BASE_URL = 'http://localhost:3000';

async function fetchApi<T>(endpoint: string, options?: RequestInit & { params?: Record<string, string | number | undefined> }): Promise<T> {
  let url = `${API_BASE_URL}${endpoint}`;
  
  if (options?.params) {
    const searchParams = new URLSearchParams();
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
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
  get: () => fetchApi<Preferences>('/preferences'),
  update: (data: Partial<Preferences>) => fetchApi<Preferences>('/preferences', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
};

export const restaurantsApi = {
  search: (params: { keyword?: string; category?: string; radius?: number }) =>
    fetchApi<{ total: number; restaurants: Restaurant[] }>('/restaurants/search', { params }),
};

export const mealsApi = {
  create: (data: { restaurantName?: string; itemName?: string; portion: number; eatenAt?: string; note?: string }) =>
    fetchApi<Meal>('/meals', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getAll: (params?: { dateRange?: string }) =>
    fetchApi<Meal[]>('/meals', { params }),
};

export const recommendationsApi = {
  getToday: () => fetchApi<RecommendationsResponse>('/recommendations/today'),
};
