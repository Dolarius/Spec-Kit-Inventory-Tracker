import type {
  DashboardSummary,
  InventoryItem,
  InventoryItemWithStatus,
  StockMovement,
} from "@/types/inventory";
import { getItemStatus } from "./stock-status";

export function withStatus(item: InventoryItem): InventoryItemWithStatus {
  return {
    ...item,
    status: getItemStatus(item),
  };
}

export function getActiveItems(items: InventoryItem[]) {
  return items.filter((item) => item.isActive).map(withStatus);
}

export function findItem(items: InventoryItem[], itemId: string) {
  return items.find((item) => item.id === itemId);
}

export function getItemMovements(movements: StockMovement[], itemId: string) {
  return movements
    .filter((movement) => movement.itemId === itemId)
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

export function getReorderAttention(items: InventoryItem[]) {
  return getActiveItems(items).filter((item) => item.status === "Yellow" || item.status === "Red");
}

export function buildDashboardSummary(
  items: InventoryItem[],
  movements: StockMovement[],
): DashboardSummary {
  const activeItems = getActiveItems(items);
  const reorderAttentionItems = activeItems.filter(
    (item) => item.status === "Yellow" || item.status === "Red",
  );

  return {
    normalCount: activeItems.filter((item) => item.status === "Normal").length,
    yellowCount: activeItems.filter((item) => item.status === "Yellow").length,
    redCount: activeItems.filter((item) => item.status === "Red").length,
    totalActiveItems: activeItems.length,
    reorderAttentionItems,
    recentMovements: [...movements]
      .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
      .slice(0, 8),
  };
}
