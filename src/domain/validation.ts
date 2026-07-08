import { z } from "zod";

export const itemFormSchema = z.object({
  name: z.string().trim().min(1, "Item name is required"),
  category: z.enum([
    "Ingredient",
    "Raw material",
    "Consumable",
    "Beverage",
    "Product for sale",
    "Cleaning supply",
  ]),
  unit: z.enum(["kg", "grams", "liters", "bottles", "pieces", "cases", "heads"]),
  currentQuantity: z.coerce.number().min(0, "Quantity cannot be negative"),
  lowStockThreshold: z.coerce.number().min(0, "Low-stock threshold cannot be negative"),
});

export const stockMovementSchema = z.object({
  itemId: z.string().min(1, "Choose an item"),
  quantityChange: z.coerce.number().refine((value) => value !== 0, "Quantity change cannot be zero"),
  reason: z.enum(["Received", "Used", "Sold", "Wasted", "Adjusted", "Returned to stock"]),
  responsibleUserId: z.string().min(1, "Choose a responsible user"),
  note: z.string().optional(),
});
