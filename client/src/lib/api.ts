import { apiRequest } from "./queryClient";

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    const response = await apiRequest("POST", "/api/auth/login", { email, password });
    return response.json();
  },

  register: async (userData: any) => {
    const response = await apiRequest("POST", "/api/auth/register", userData);
    return response.json();
  },

  // Weather
  getWeather: async (location: string = "Springfield, IL") => {
    const response = await apiRequest("GET", `/api/weather?location=${encodeURIComponent(location)}`);
    return response.json();
  },

  // Crops
  getCrops: async (userId: string) => {
    const response = await apiRequest("GET", `/api/crops?userId=${userId}`);
    return response.json();
  },

  getCrop: async (id: string) => {
    const response = await apiRequest("GET", `/api/crops/${id}`);
    return response.json();
  },

  createCrop: async (cropData: any) => {
    const response = await apiRequest("POST", "/api/crops", cropData);
    return response.json();
  },

  // Marketplace
  getMarketplaceItems: async () => {
    const response = await apiRequest("GET", "/api/marketplace");
    return response.json();
  },

  // Orders
  createOrder: async (orderData: any) => {
    const response = await apiRequest("POST", "/api/orders", orderData);
    return response.json();
  },

  getOrders: async (userId: string) => {
    const response = await apiRequest("GET", `/api/orders?userId=${userId}`);
    return response.json();
  },

  // Activities
  getActivities: async (userId: string) => {
    const response = await apiRequest("GET", `/api/activities?userId=${userId}`);
    return response.json();
  },

  createActivity: async (activityData: any) => {
    const response = await apiRequest("POST", "/api/activities", activityData);
    return response.json();
  }
};
