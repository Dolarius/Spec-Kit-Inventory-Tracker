import type {
  InventoryItem,
  InventoryUser,
  MovementApplyResult,
  StockMovement,
  StockMovementInput,
} from "@/types/inventory";
import { getItemStatus } from "./stock-status";

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function applyStockMovement(
  items: InventoryItem[],
  input: StockMovementInput,
  responsibleUser: InventoryUser | undefined,
): MovementApplyResult {
  const item = items.find((candidate) => candidate.id === input.itemId);

  if (!item) {
    return { ok: false, message: "Choose an inventory item before recording stock." };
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

  const quantityAfter = item.currentQuantity + input.quantityChange;

  if (quantityAfter < 0) {
    return {
      ok: false,
      message: "Negative stock is not allowed. Reduce the quantity change or record a correction.",
    };
  }

  // Movement history is append-only for the MVP; corrections are new movements.
  const now = new Date().toISOString();
  const updatedItem: InventoryItem = {
    ...item,
    currentQuantity: quantityAfter,
    updatedAt: now,
  };

  const movement: StockMovement = {
    id: createId("mov"),
    itemId: item.id,
    itemNameSnapshot: item.name,
    quantityChange: input.quantityChange,
    quantityBefore: item.currentQuantity,
    quantityAfter,
    reason: input.reason,
    responsibleUserId: responsibleUser.id,
    responsibleUserName: responsibleUser.name,
    timestamp: now,
    note: input.note?.trim() || undefined,
  };

  return {
    ok: true,
    item: updatedItem,
    movement,
    previousStatus: getItemStatus(item),
    nextStatus: getItemStatus(updatedItem),
  };
}
