import type { InventoryItem, ItemFormInput, StockMovement } from "@/types/inventory";

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createInventoryItem(input: ItemFormInput): InventoryItem {
  const now = new Date().toISOString();

  return {
    id: createId("item"),
    name: input.name.trim(),
    category: input.category,
    unit: input.unit,
    currentQuantity: input.currentQuantity,
    lowStockThreshold: input.lowStockThreshold,
    isActive: true,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateInventoryItem(item: InventoryItem, input: ItemFormInput): InventoryItem {
  return {
    ...item,
    name: input.name.trim(),
    category: input.category,
    unit: input.unit,
    lowStockThreshold: input.lowStockThreshold,
    updatedAt: new Date().toISOString(),
  };
}

export function removeInventoryItem(items: InventoryItem[], movements: StockMovement[], itemId: string) {
  const hasHistory = movements.some((movement) => movement.itemId === itemId);

  if (!hasHistory) {
    return {
      items: items.filter((item) => item.id !== itemId),
      mode: "deleted" as const,
    };
  }

  // Items with history are hidden instead of deleted so past movements stay trustworthy.
  return {
    items: items.map((item) =>
      item.id === itemId ? { ...item, isActive: false, updatedAt: new Date().toISOString() } : item,
    ),
    mode: "deactivated" as const,
  };
}
