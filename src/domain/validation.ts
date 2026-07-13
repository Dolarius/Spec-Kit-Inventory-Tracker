import { z } from "zod";
import type { InventoryStateSnapshot, StockMovement } from "@/types/inventory";

const itemCategorySchema = z.enum([
  "Ingredient",
  "Raw material",
  "Consumable",
  "Beverage",
  "Product for sale",
  "Cleaning supply",
]);

const unitSchema = z.enum(["kg", "grams", "liters", "bottles", "pieces", "cases", "heads"]);
const movementReasonSchema = z.enum([
  "Received",
  "Used",
  "Sold",
  "Wasted",
  "Adjusted",
  "Returned to stock",
]);

export const itemFormSchema = z.object({
  name: z.string().trim().min(1, "Item name is required"),
  category: itemCategorySchema,
  unit: unitSchema,
  currentQuantity: z.coerce.number().min(0, "Quantity cannot be negative"),
  lowStockThreshold: z.coerce.number().min(0, "Low-stock threshold cannot be negative"),
});

export const stockMovementSchema = z.object({
  itemId: z.string().min(1, "Choose an item"),
  locationId: z.string().min(1, "Choose a location"),
  quantityChange: z.coerce.number().refine((value) => value !== 0, "Quantity change cannot be zero"),
  reason: movementReasonSchema,
  responsibleUserId: z.string().min(1, "Choose a responsible user"),
  note: z.string().optional(),
});

export const stockTransferSchema = z.object({
  itemId: z.string().min(1, "Choose an item"),
  sourceLocationId: z.string().min(1, "Choose a source location"),
  destinationLocationId: z.string().min(1, "Choose a destination location"),
  quantity: z.coerce.number().positive("Transfer quantity must be greater than zero"),
  responsibleUserId: z.string().min(1, "Choose a responsible user"),
  note: z.string().optional(),
});

export const physicalCountSchema = z.object({
  itemId: z.string().min(1, "Choose an item"),
  locationId: z.string().min(1, "Choose a location"),
  countedQuantity: z.coerce.number().min(0, "Physical count cannot be negative"),
  submittedByUserId: z.string().min(1, "Choose the submitting user"),
  note: z.string().optional(),
});

const inventoryItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1),
  category: itemCategorySchema,
  unit: unitSchema,
  lowStockThreshold: z.number().min(0),
  isActive: z.boolean(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

const restaurantLocationSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
});

const locationInventorySchema = z.object({
  itemId: z.string().min(1),
  locationId: z.string().min(1),
  currentQuantity: z.number().min(0),
  updatedAt: z.string().min(1),
});

const stockMovementSnapshotSchema = z.object({
  id: z.string().min(1),
  itemId: z.string().min(1),
  locationId: z.string().min(1),
  itemNameSnapshot: z.string().min(1),
  locationNameSnapshot: z.string().min(1),
  quantityChange: z.number().refine((value) => value !== 0),
  quantityBefore: z.number().min(0),
  quantityAfter: z.number().min(0),
  reason: movementReasonSchema,
  responsibleUserId: z.string().min(1),
  responsibleUserName: z.string().min(1),
  timestamp: z.string().min(1),
  note: z.string().optional(),
  transferId: z.string().optional(),
  relatedMovementId: z.string().optional(),
  reconciliationId: z.string().optional(),
});

const stockTransferSnapshotSchema = z.object({
  id: z.string().min(1),
  itemId: z.string().min(1),
  sourceLocationId: z.string().min(1),
  destinationLocationId: z.string().min(1),
  quantity: z.number().positive(),
  responsibleUserId: z.string().min(1),
  responsibleUserName: z.string().min(1),
  timestamp: z.string().min(1),
  note: z.string().optional(),
});

const physicalCountSnapshotSchema = z.object({
  id: z.string().min(1),
  itemId: z.string().min(1),
  locationId: z.string().min(1),
  expectedQuantity: z.number().min(0),
  countedQuantity: z.number().min(0),
  submittedByUserId: z.string().min(1),
  submittedByUserName: z.string().min(1),
  submittedAt: z.string().min(1),
  note: z.string().optional(),
});

const reconciliationSnapshotSchema = z.object({
  id: z.string().min(1),
  physicalCountId: z.string().min(1),
  itemId: z.string().min(1),
  locationId: z.string().min(1),
  expectedQuantity: z.number().min(0),
  countedQuantity: z.number().min(0),
  adjustmentQuantity: z.number(),
  status: z.enum(["Pending", "Approved", "Rejected"]),
  submittedByUserId: z.string().min(1),
  reviewedByUserId: z.string().optional(),
  reviewedByUserName: z.string().optional(),
  reviewedAt: z.string().optional(),
  movementId: z.string().optional(),
  note: z.string().optional(),
});

export const inventoryStateSnapshotSchema = z.object({
  schemaVersion: z.literal(2),
  locations: z.array(restaurantLocationSchema).min(2),
  items: z.array(inventoryItemSchema),
  locationQuantities: z.array(locationInventorySchema),
  movements: z.array(stockMovementSnapshotSchema),
  transfers: z.array(stockTransferSnapshotSchema),
  physicalCounts: z.array(physicalCountSnapshotSchema),
  reconciliations: z.array(reconciliationSnapshotSchema),
  updatedAt: z.string().min(1),
});

function movementMatches(existing: StockMovement, next: StockMovement) {
  return JSON.stringify(existing) === JSON.stringify(next);
}

export function validateAppendOnlyMovements(
  nextMovements: StockMovement[],
  existingMovements: StockMovement[] = [],
) {
  const seenIds = new Set<string>();

  for (const movement of nextMovements) {
    if (seenIds.has(movement.id)) {
      return `Duplicate movement id "${movement.id}" is not allowed.`;
    }

    seenIds.add(movement.id);
  }

  for (const existingMovement of existingMovements) {
    const nextMovement = nextMovements.find((movement) => movement.id === existingMovement.id);

    if (!nextMovement) {
      return "Persisted movement history is append-only; existing movements cannot be removed.";
    }

    if (!movementMatches(existingMovement, nextMovement)) {
      return "Persisted movement history is append-only; existing movements cannot be rewritten.";
    }
  }

  return null;
}

export function validateInventoryStateSnapshot(
  snapshot: unknown,
  existingSnapshot?: InventoryStateSnapshot,
):
  | { ok: true; snapshot: InventoryStateSnapshot }
  | { ok: false; errorMessage: string } {
  const parsed = inventoryStateSnapshotSchema.safeParse(snapshot);

  if (!parsed.success) {
    return {
      ok: false,
      errorMessage: "Inventory state could not be saved because its shape is invalid.",
    };
  }

  const itemIds = new Set(parsed.data.items.map((item) => item.id));
  const locationIds = new Set(parsed.data.locations.map((location) => location.id));

  for (const quantity of parsed.data.locationQuantities) {
    if (!itemIds.has(quantity.itemId) || !locationIds.has(quantity.locationId)) {
      return {
        ok: false,
        errorMessage: "Inventory state includes a quantity for an unknown item or location.",
      };
    }
  }

  for (const transfer of parsed.data.transfers) {
    const linkedMovements = parsed.data.movements.filter((movement) => movement.transferId === transfer.id);

    if (linkedMovements.length !== 2) {
      return {
        ok: false,
        errorMessage: "Transfers must have two linked movement history entries.",
      };
    }
  }

  for (const reconciliation of parsed.data.reconciliations) {
    if (reconciliation.status === "Approved" && !reconciliation.movementId) {
      return {
        ok: false,
        errorMessage: "Approved reconciliations must reference an adjustment movement.",
      };
    }

    if (reconciliation.status === "Rejected" && reconciliation.movementId) {
      return {
        ok: false,
        errorMessage: "Rejected reconciliations must not reference an adjustment movement.",
      };
    }
  }

  for (const existingItem of existingSnapshot?.items ?? []) {
    const hasMovementHistory = parsed.data.movements.some(
      (movement) => movement.itemId === existingItem.id,
    );
    const nextItem = parsed.data.items.find((item) => item.id === existingItem.id);

    if (hasMovementHistory && !nextItem) {
      return {
        ok: false,
        errorMessage: "Items with movement history must be deactivated or hidden, not deleted.",
      };
    }
  }

  const movementError = validateAppendOnlyMovements(
    parsed.data.movements,
    existingSnapshot?.movements,
  );

  if (movementError) {
    return {
      ok: false,
      errorMessage: movementError,
    };
  }

  return { ok: true, snapshot: parsed.data };
}
