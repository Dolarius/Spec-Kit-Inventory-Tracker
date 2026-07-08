import type { InventoryItem, StockStatus } from "@/types/inventory";

export function calculateStockStatus(
  currentQuantity: number,
  lowStockThreshold: number,
): StockStatus {
  // Red is evaluated first because it takes priority over the yellow warning range.
  if (currentQuantity <= lowStockThreshold) {
    return "Red";
  }

  if (currentQuantity <= lowStockThreshold * 1.2) {
    return "Yellow";
  }

  return "Normal";
}

export function getItemStatus(item: Pick<InventoryItem, "currentQuantity" | "lowStockThreshold">) {
  return calculateStockStatus(item.currentQuantity, item.lowStockThreshold);
}

export function isAttentionStatus(status: StockStatus) {
  return status === "Yellow" || status === "Red";
}
