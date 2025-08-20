import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGroceryItemSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all grocery items
  app.get("/api/grocery-items", async (req, res) => {
    try {
      const items = await storage.getGroceryItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch grocery items" });
    }
  });

  // Create new grocery item
  app.post("/api/grocery-items", async (req, res) => {
    try {
      const validatedData = insertGroceryItemSchema.parse(req.body);
      const item = await storage.createGroceryItem(validatedData);
      res.status(201).json(item);
    } catch (error) {
      res.status(400).json({ message: "Invalid grocery item data" });
    }
  });

  // Update grocery item
  app.patch("/api/grocery-items/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedItem = await storage.updateGroceryItem(id, updates);
      
      if (!updatedItem) {
        return res.status(404).json({ message: "Grocery item not found" });
      }
      
      res.json(updatedItem);
    } catch (error) {
      res.status(400).json({ message: "Failed to update grocery item" });
    }
  });

  // Delete grocery item
  app.delete("/api/grocery-items/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteGroceryItem(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Grocery item not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ message: "Failed to delete grocery item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
