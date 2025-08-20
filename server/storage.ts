import { type GroceryItem, type InsertGroceryItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getGroceryItems(): Promise<GroceryItem[]>;
  getGroceryItem(id: string): Promise<GroceryItem | undefined>;
  createGroceryItem(item: InsertGroceryItem): Promise<GroceryItem>;
  updateGroceryItem(id: string, updates: Partial<GroceryItem>): Promise<GroceryItem | undefined>;
  deleteGroceryItem(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private groceryItems: Map<string, GroceryItem>;

  constructor() {
    this.groceryItems = new Map();
  }

  async getGroceryItems(): Promise<GroceryItem[]> {
    return Array.from(this.groceryItems.values());
  }

  async getGroceryItem(id: string): Promise<GroceryItem | undefined> {
    return this.groceryItems.get(id);
  }

  async createGroceryItem(insertItem: InsertGroceryItem): Promise<GroceryItem> {
    const id = randomUUID();
    const item: GroceryItem = { 
      ...insertItem, 
      id,
      createdAt: new Date()
    };
    this.groceryItems.set(id, item);
    return item;
  }

  async updateGroceryItem(id: string, updates: Partial<GroceryItem>): Promise<GroceryItem | undefined> {
    const existingItem = this.groceryItems.get(id);
    if (!existingItem) {
      return undefined;
    }
    
    const updatedItem = { ...existingItem, ...updates };
    this.groceryItems.set(id, updatedItem);
    return updatedItem;
  }

  async deleteGroceryItem(id: string): Promise<boolean> {
    return this.groceryItems.delete(id);
  }
}

export const storage = new MemStorage();
