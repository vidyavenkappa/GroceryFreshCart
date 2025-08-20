import { type GroceryItem, type InsertGroceryItem } from "@shared/schema";
import { randomUUID } from "crypto";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

export interface IStorage {
  getGroceryItems(): Promise<GroceryItem[]>;
  getGroceryItem(id: string): Promise<GroceryItem | undefined>;
  createGroceryItem(item: InsertGroceryItem): Promise<GroceryItem>;
  updateGroceryItem(id: string, updates: Partial<GroceryItem>): Promise<GroceryItem | undefined>;
  deleteGroceryItem(id: string): Promise<boolean>;
}

export class JsonFileStorage implements IStorage {
  private dataFile: string;
  private groceryItems: Map<string, GroceryItem>;

  constructor(dataFile: string = "grocery-data.json") {
    this.dataFile = dataFile;
    this.groceryItems = new Map();
    this.loadFromFile();
  }

  private loadFromFile() {
    try {
      if (existsSync(this.dataFile)) {
        const data = JSON.parse(readFileSync(this.dataFile, "utf8"));
        this.groceryItems = new Map(data.map((item: GroceryItem) => [item.id, {
          ...item,
          createdAt: new Date(item.createdAt!)
        }]));
      }
    } catch (error) {
      console.warn("Failed to load grocery data from file:", error);
      this.groceryItems = new Map();
    }
  }

  private saveToFile() {
    try {
      const data = Array.from(this.groceryItems.values());
      writeFileSync(this.dataFile, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("Failed to save grocery data to file:", error);
    }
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
      purchased: insertItem.purchased ?? false,
      createdAt: new Date()
    };
    this.groceryItems.set(id, item);
    this.saveToFile();
    return item;
  }

  async updateGroceryItem(id: string, updates: Partial<GroceryItem>): Promise<GroceryItem | undefined> {
    const existingItem = this.groceryItems.get(id);
    if (!existingItem) {
      return undefined;
    }
    
    const updatedItem = { ...existingItem, ...updates };
    this.groceryItems.set(id, updatedItem);
    this.saveToFile();
    return updatedItem;
  }

  async deleteGroceryItem(id: string): Promise<boolean> {
    const deleted = this.groceryItems.delete(id);
    if (deleted) {
      this.saveToFile();
    }
    return deleted;
  }
}

export const storage = new JsonFileStorage();
