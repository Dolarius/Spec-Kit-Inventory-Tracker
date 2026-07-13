import type {
  InventoryItem,
  InventoryUser,
  LocationInventory,
  MovementApplyResult,
  RestaurantLocation,
  StockMovement,
  StockMovementInput,
} from "@/types/inventory";
import { getItemStatus } from "./stock-status";
import { getQuantity, upsertLocationQuantity } from "./inventory";

export function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function applyStockMovement(
  items: InventoryItem[],
  locations: RestaurantLocation[],
  locationQuantities: LocationInventory[],
  input: StockMovementInput,
  responsibleUser: InventoryUser | undefined,
): MovementApplyResult {
  const item = items.find((candidate) => candidate.id === input.itemId);
  const location = locations.find((candidate) => candidate.id === input.locationId);

  if (!item) {
    return { ok: false, message: "Choose an inventory item before recording stock." };
  }

  if (!location) {
    return { ok: false, message: "Choose a location before recording stock." };
  }

  if (!responsibleUser) {
    return { ok: false, message: "Choose a responsible user for this stock movement." };
  }

  if (!input.reason) {
    return { ok: false, message: "Choose a movement reason before changing stock." };
  }

  if (!Number.isFinite(input.quantityChange) || input.quantityChange === 0) {
    return { ok: false, message: "Enter a non-zero quantity change." };
  }

  const quantityBefore = getQuantity(locationQuantities, item.id, location.id);
  const quantityAfter = quantityBefore + input.quantityChange;

  if (quantityAfter < 0) {
    return {
      ok: false,
      message: "Negative stock is not allowed. Reduce the quantity change or record a correction.",
    };
  }

  const now = new Date().toISOString();
  const nextQuantity: LocationInventory = {
    itemId: item.id,
    locationId: location.id,
    currentQuantity: quantityAfter,
    updatedAt: now,
  };

  // Movement history is append-only for the MVP; corrections are new movements.
  const movement: StockMovement = {
    id: createId("mov"),
    itemId: item.id,
    locationId: location.id,
    itemNameSnapshot: item.name,
    locationNameSnapshot: location.name,
    quantityChange: input.quantityChange,
    quantityBefore,
    quantityAfter,
    reason: input.reason,
    responsibleUserId: responsibleUser.id,
    responsibleUserName: responsibleUser.name,
    timestamp: now,
    note: input.note?.trim() || undefined,
  };

  return {
    ok: true,
    locationQuantities: upsertLocationQuantity(locationQuantities, nextQuantity),
    movement,
    previousStatus: getItemStatus(quantityBefore, item.lowStockThreshold),
    nextStatus: getItemStatus(quantityAfter, item.lowStockThreshold),
  };
}
