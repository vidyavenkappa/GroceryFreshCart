import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const groceryItems = pgTable("grocery_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  shop: text("shop").notNull(),
  frequency: text("frequency").notNull(), // "weekly", "bi-weekly", "monthly"
  purchased: boolean("purchased").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGroceryItemSchema = createInsertSchema(groceryItems).omit({
  id: true,
  createdAt: true,
});

export type InsertGroceryItem = z.infer<typeof insertGroceryItemSchema>;
export type GroceryItem = typeof groceryItems.$inferSelect;

export const categories = [
  "Fruits & Vegetables",
  "Toiletries", 
  "Dairy & Eggs",
  "Pantry Staples",
  "Meat & Seafood",
  "Beverages",
  "Snacks",
  "Frozen Foods"
] as const;

export const shops = [
  "Whole Foods",
  "Trader Joe's", 
  "Safeway",
  "Target",
  "Costco",
  "CVS",
  "Walmart",
  "Kroger"
] as const;

export const frequencies = [
  "weekly",
  "bi-weekly", 
  "monthly"
] as const;
