import type { StockStatus } from "@/types/inventory";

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

export function getItemStatus(currentQuantity: number, lowStockThreshold: number) {
  return calculateStockStatus(currentQuantity, lowStockThreshold);
}

export function isAttentionStatus(status: StockStatus) {
  return status === "Yellow" || status === "Red";
}
