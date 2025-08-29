import { 
  type User, 
  type InsertUser,
  type Crop,
  type InsertCrop,
  type MarketplaceItem,
  type InsertMarketplaceItem,
  type Order,
  type InsertOrder,
  type Activity,
  type InsertActivity,
  type Weather,
  type InsertWeather
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Crop operations
  getCrops(userId: string): Promise<Crop[]>;
  getCrop(id: string): Promise<Crop | undefined>;
  createCrop(crop: InsertCrop): Promise<Crop>;
  updateCrop(id: string, crop: Partial<Crop>): Promise<Crop | undefined>;
  
  // Marketplace operations
  getMarketplaceItems(): Promise<MarketplaceItem[]>;
  getMarketplaceItem(id: string): Promise<MarketplaceItem | undefined>;
  createMarketplaceItem(item: InsertMarketplaceItem): Promise<MarketplaceItem>;
  
  // Order operations
  getOrders(userId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  // Activity operations
  getActivities(userId: string): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  
  // Weather operations
  getWeather(location: string): Promise<Weather | undefined>;
  updateWeather(weather: InsertWeather): Promise<Weather>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private crops: Map<string, Crop> = new Map();
  private marketplaceItems: Map<string, MarketplaceItem> = new Map();
  private orders: Map<string, Order> = new Map();
  private activities: Map<string, Activity> = new Map();
  private weather: Map<string, Weather> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed marketplace items
    const marketplaceData: InsertMarketplaceItem[] = [
      {
        name: "Organic Tomato Seeds",
        category: "seeds",
        supplier: "GreenGrow Supplies",
        price: "12.99",
        description: "Premium organic cherry tomato seeds",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        inStock: 50
      },
      {
        name: "Organic Fertilizer",
        category: "fertilizer",
        supplier: "EcoFarm Solutions",
        price: "24.50",
        description: "All-natural organic fertilizer blend",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        inStock: 25
      },
      {
        name: "Smart Irrigation Kit",
        category: "tools",
        supplier: "TechFarm Pro",
        price: "149.99",
        description: "Automated smart irrigation system",
        imageUrl: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
        inStock: 10
      }
    ];

    marketplaceData.forEach(item => {
      const id = randomUUID();
      this.marketplaceItems.set(id, {
        ...item,
        id,
        createdAt: new Date()
      });
    });

    // Seed weather data
    const weatherData: InsertWeather = {
      location: "Springfield, IL",
      temperature: 28,
      condition: "Sunny",
      humidity: 65,
      windSpeed: 12,
      uvIndex: 7,
      rainfall: "0"
    };

    this.weather.set("Springfield, IL", {
      ...weatherData,
      id: randomUUID(),
      updatedAt: new Date()
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getCrops(userId: string): Promise<Crop[]> {
    return Array.from(this.crops.values()).filter(crop => crop.userId === userId);
  }

  async getCrop(id: string): Promise<Crop | undefined> {
    return this.crops.get(id);
  }

  async createCrop(insertCrop: InsertCrop): Promise<Crop> {
    const id = randomUUID();
    const crop: Crop = {
      ...insertCrop,
      id,
      createdAt: new Date()
    };
    this.crops.set(id, crop);
    return crop;
  }

  async updateCrop(id: string, updates: Partial<Crop>): Promise<Crop | undefined> {
    const crop = this.crops.get(id);
    if (!crop) return undefined;

    const updatedCrop = { ...crop, ...updates };
    this.crops.set(id, updatedCrop);
    return updatedCrop;
  }

  async getMarketplaceItems(): Promise<MarketplaceItem[]> {
    return Array.from(this.marketplaceItems.values());
  }

  async getMarketplaceItem(id: string): Promise<MarketplaceItem | undefined> {
    return this.marketplaceItems.get(id);
  }

  async createMarketplaceItem(insertItem: InsertMarketplaceItem): Promise<MarketplaceItem> {
    const id = randomUUID();
    const item: MarketplaceItem = {
      ...insertItem,
      id,
      createdAt: new Date()
    };
    this.marketplaceItems.set(id, item);
    return item;
  }

  async getOrders(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => order.userId === userId);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;

    const updatedOrder = { ...order, status };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async getActivities(userId: string): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .filter(activity => activity.userId === userId)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      ...insertActivity,
      id,
      createdAt: new Date()
    };
    this.activities.set(id, activity);
    return activity;
  }

  async getWeather(location: string): Promise<Weather | undefined> {
    return this.weather.get(location);
  }

  async updateWeather(insertWeather: InsertWeather): Promise<Weather> {
    const existing = this.weather.get(insertWeather.location);
    const weather: Weather = {
      ...insertWeather,
      id: existing?.id || randomUUID(),
      updatedAt: new Date()
    };
    this.weather.set(insertWeather.location, weather);
    return weather;
  }
}

export const storage = new MemStorage();
