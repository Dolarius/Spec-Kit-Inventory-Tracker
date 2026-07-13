import type {
  InventoryItem,
  InventoryUser,
  LocationInventory,
  RestaurantLocation,
  StockMovement,
  StockTransfer,
  StockTransferInput,
  TransferApplyResult,
} from "@/types/inventory";
import { getItemStatus } from "./stock-status";
import { createId } from "./movements";
import { getQuantity, upsertLocationQuantity } from "./inventory";

export function applyStockTransfer(
  items: InventoryItem[],
  locations: RestaurantLocation[],
  locationQuantities: LocationInventory[],
  input: StockTransferInput,
  responsibleUser: InventoryUser | undefined,
): TransferApplyResult {
  const item = items.find((candidate) => candidate.id === input.itemId);
  const sourceLocation = locations.find((candidate) => candidate.id === input.sourceLocationId);
  const destinationLocation = locations.find(
    (candidate) => candidate.id === input.destinationLocationId,
  );

  if (!item) {
    return { ok: false, message: "Choose an inventory item before transferring stock." };
  }

  if (!sourceLocation || !destinationLocation) {
    return { ok: false, message: "Choose source and destination locations." };
  }

  if (sourceLocation.id === destinationLocation.id) {
    return { ok: false, message: "Source and destination locations must be different." };
  }

  if (!responsibleUser) {
    return { ok: false, message: "Choose a responsible Manager or Admin for this transfer." };
  }

  if (!Number.isFinite(input.quantity) || input.quantity <= 0) {
    return { ok: false, message: "Enter a transfer quantity greater than zero." };
  }

  const sourceBefore = getQuantity(locationQuantities, item.id, sourceLocation.id);
  const destinationBefore = getQuantity(locationQuantities, item.id, destinationLocation.id);
  const sourceAfter = sourceBefore - input.quantity;
  const destinationAfter = destinationBefore + input.quantity;

  if (sourceAfter < 0) {
    return {
      ok: false,
      message: "Transfer blocked because the source location would become negative.",
    };
  }

  const now = new Date().toISOString();
  const transferId = createId("transfer");
  const sourceMovementId = createId("mov");
  const destinationMovementId = createId("mov");
  const note = input.note?.trim() || undefined;

  const sourceMovement: StockMovement = {
    id: sourceMovementId,
    itemId: item.id,
    locationId: sourceLocation.id,
    itemNameSnapshot: item.name,
    locationNameSnapshot: sourceLocation.name,
    quantityChange: -input.quantity,
    quantityBefore: sourceBefore,
    quantityAfter: sourceAfter,
    reason: "Adjusted",
    responsibleUserId: responsibleUser.id,
    responsibleUserName: responsibleUser.name,
    timestamp: now,
    note: note ?? `Transfer to ${destinationLocation.name}`,
    transferId,
    relatedMovementId: destinationMovementId,
  };

  const destinationMovement: StockMovement = {
    id: destinationMovementId,
    itemId: item.id,
    locationId: destinationLocation.id,
    itemNameSnapshot: item.name,
    locationNameSnapshot: destinationLocation.name,
    quantityChange: input.quantity,
    quantityBefore: destinationBefore,
    quantityAfter: destinationAfter,
    reason: "Adjusted",
    responsibleUserId: responsibleUser.id,
    responsibleUserName: responsibleUser.name,
    timestamp: now,
    note: note ?? `Transfer from ${sourceLocation.name}`,
    transferId,
    relatedMovementId: sourceMovementId,
  };

  const transfer: StockTransfer = {
    id: transferId,
    itemId: item.id,
    sourceLocationId: sourceLocation.id,
    destinationLocationId: destinationLocation.id,
    quantity: input.quantity,
    responsibleUserId: responsibleUser.id,
    responsibleUserName: responsibleUser.name,
    timestamp: now,
    note,
  };

  const nextQuantities = upsertLocationQuantity(
    upsertLocationQuantity(locationQuantities, {
      itemId: item.id,
      locationId: sourceLocation.id,
      currentQuantity: sourceAfter,
      updatedAt: now,
    }),
    {
      itemId: item.id,
      locationId: destinationLocation.id,
      currentQuantity: destinationAfter,
      updatedAt: now,
    },
  );

  return {
    ok: true,
    locationQuantities: nextQuantities,
    movements: [sourceMovement, destinationMovement],
    transfer,
    sourcePreviousStatus: getItemStatus(sourceBefore, item.lowStockThreshold),
    sourceNextStatus: getItemStatus(sourceAfter, item.lowStockThreshold),
    destinationPreviousStatus: getItemStatus(destinationBefore, item.lowStockThreshold),
    destinationNextStatus: getItemStatus(destinationAfter, item.lowStockThreshold),
  };
}
