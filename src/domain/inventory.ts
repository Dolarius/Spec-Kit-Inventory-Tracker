import type {
  DashboardSummary,
  InventoryItem,
  InventoryItemWithStatus,
  LocationInventory,
  LocationScope,
  RestaurantLocation,
  StockMovement,
} from "@/types/inventory";
import { getItemStatus } from "./stock-status";

export function makeRowId(itemId: string, locationId: string) {
  return `${itemId}::${locationId}`;
}

export function splitRowId(rowId: string) {
  const [itemId, locationId] = rowId.split("::");
  return { itemId, locationId };
}

export function getQuantity(
  locationQuantities: LocationInventory[],
  itemId: string,
  locationId: string,
) {
  return (
    locationQuantities.find(
      (quantity) => quantity.itemId === itemId && quantity.locationId === locationId,
    )?.currentQuantity ?? 0
  );
}

export function getItemLocationRows(
  items: InventoryItem[],
  locations: RestaurantLocation[],
  locationQuantities: LocationInventory[],
  scope: LocationScope = "all",
): InventoryItemWithStatus[] {
  return items
    .filter((item) => item.isActive)
    .flatMap((item) =>
      locations
        .filter((location) => scope === "all" || location.id === scope)
        .map((location) => {
          const currentQuantity = getQuantity(locationQuantities, item.id, location.id);

          return {
            ...item,
            rowId: makeRowId(item.id, location.id),
            locationId: location.id,
            locationName: location.name,
            currentQuantity,
            status: getItemStatus(currentQuantity, item.lowStockThreshold),
          };
        }),
    );
}

export function getActiveItems(
  items: InventoryItem[],
  locations: RestaurantLocation[],
  locationQuantities: LocationInventory[],
  scope: LocationScope = "all",
) {
  return getItemLocationRows(items, locations, locationQuantities, scope);
}

export function findItem(items: InventoryItem[], itemId: string) {
  return items.find((item) => item.id === itemId);
}

export function findLocation(locations: RestaurantLocation[], locationId: string) {
  return locations.find((location) => location.id === locationId);
}

export function getItemMovements(
  movements: StockMovement[],
  itemId?: string,
  locationId?: string,
) {
  return movements
    .filter((movement) => !itemId || movement.itemId === itemId)
    .filter((movement) => !locationId || movement.locationId === locationId)
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

export function getReorderAttention(rows: InventoryItemWithStatus[]) {
  return rows.filter((item) => item.status === "Yellow" || item.status === "Red");
}

export function buildDashboardSummary(
  rows: InventoryItemWithStatus[],
  movements: StockMovement[],
  scope: LocationScope = "all",
): DashboardSummary {
  const scopedMovements = movements.filter(
    (movement) => scope === "all" || movement.locationId === scope,
  );
  const reorderAttentionItems = getReorderAttention(rows);

  return {
    normalCount: rows.filter((item) => item.status === "Normal").length,
    yellowCount: rows.filter((item) => item.status === "Yellow").length,
    redCount: rows.filter((item) => item.status === "Red").length,
    totalActiveItems: rows.length,
    reorderAttentionItems,
    recentMovements: [...scopedMovements]
      .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
      .slice(0, 8),
  };
}

export function upsertLocationQuantity(
  locationQuantities: LocationInventory[],
  nextQuantity: LocationInventory,
) {
  const exists = locationQuantities.some(
    (quantity) =>
      quantity.itemId === nextQuantity.itemId && quantity.locationId === nextQuantity.locationId,
  );

  if (!exists) {
    return [nextQuantity, ...locationQuantities];
  }

  return locationQuantities.map((quantity) =>
    quantity.itemId === nextQuantity.itemId && quantity.locationId === nextQuantity.locationId
      ? nextQuantity
      : quantity,
  );
}
