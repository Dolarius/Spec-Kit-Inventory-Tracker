import type {
  InventoryItem,
  InventoryUser,
  LocationInventory,
  PhysicalCount,
  PhysicalCountApplyResult,
  PhysicalCountInput,
  Reconciliation,
  ReconciliationApplyResult,
  ReconciliationDecisionInput,
  RestaurantLocation,
  StockMovement,
} from "@/types/inventory";
import { getItemStatus } from "./stock-status";
import { createId } from "./movements";
import { getQuantity, upsertLocationQuantity } from "./inventory";

export function submitPhysicalCount(
  items: InventoryItem[],
  locations: RestaurantLocation[],
  locationQuantities: LocationInventory[],
  input: PhysicalCountInput,
  submittingUser: InventoryUser | undefined,
): PhysicalCountApplyResult {
  const item = items.find((candidate) => candidate.id === input.itemId);
  const location = locations.find((candidate) => candidate.id === input.locationId);

  if (!item) {
    return { ok: false, message: "Choose an inventory item before submitting a count." };
  }

  if (!location) {
    return { ok: false, message: "Choose a location before submitting a count." };
  }

  if (!submittingUser) {
    return { ok: false, message: "Choose the user submitting this count." };
  }

  if (!Number.isFinite(input.countedQuantity) || input.countedQuantity < 0) {
    return { ok: false, message: "Physical count must be zero or greater." };
  }

  const now = new Date().toISOString();
  const expectedQuantity = getQuantity(locationQuantities, item.id, location.id);
  const physicalCount: PhysicalCount = {
    id: createId("count"),
    itemId: item.id,
    locationId: location.id,
    expectedQuantity,
    countedQuantity: input.countedQuantity,
    submittedByUserId: submittingUser.id,
    submittedByUserName: submittingUser.name,
    submittedAt: now,
    note: input.note?.trim() || undefined,
  };

  if (input.countedQuantity === expectedQuantity) {
    return { ok: true, physicalCount };
  }

  const reconciliation: Reconciliation = {
    id: createId("rec"),
    physicalCountId: physicalCount.id,
    itemId: item.id,
    locationId: location.id,
    expectedQuantity,
    countedQuantity: input.countedQuantity,
    adjustmentQuantity: input.countedQuantity - expectedQuantity,
    status: "Pending",
    submittedByUserId: submittingUser.id,
    note: input.note?.trim() || undefined,
  };

  return { ok: true, physicalCount, reconciliation };
}

export function decideReconciliation(
  items: InventoryItem[],
  locations: RestaurantLocation[],
  locationQuantities: LocationInventory[],
  reconciliations: Reconciliation[],
  input: ReconciliationDecisionInput,
  reviewingUser: InventoryUser | undefined,
): ReconciliationApplyResult {
  const reconciliation = reconciliations.find((candidate) => candidate.id === input.reconciliationId);

  if (!reconciliation) {
    return { ok: false, message: "Choose a pending reconciliation to review." };
  }

  if (reconciliation.status !== "Pending") {
    return { ok: false, message: "Only pending reconciliations can be reviewed." };
  }

  if (!reviewingUser) {
    return { ok: false, message: "Choose the Manager or Admin reviewing this reconciliation." };
  }

  if (reviewingUser.id === reconciliation.submittedByUserId) {
    return { ok: false, message: "Users cannot approve their own submitted count." };
  }

  const item = items.find((candidate) => candidate.id === reconciliation.itemId);
  const location = locations.find((candidate) => candidate.id === reconciliation.locationId);

  if (!item || !location) {
    return { ok: false, message: "Reconciliation item or location is no longer available." };
  }

  const now = new Date().toISOString();

  if (input.decision === "Rejected") {
    return {
      ok: true,
      reconciliation: {
        ...reconciliation,
        status: "Rejected",
        reviewedByUserId: reviewingUser.id,
        reviewedByUserName: reviewingUser.name,
        reviewedAt: now,
      },
      locationQuantities,
    };
  }

  const quantityBefore = getQuantity(locationQuantities, item.id, location.id);
  const quantityAfter = reconciliation.countedQuantity;

  if (quantityAfter < 0) {
    return { ok: false, message: "Approved reconciliation would make stock negative." };
  }

  const movementId = createId("mov");
  const movement: StockMovement = {
    id: movementId,
    itemId: item.id,
    locationId: location.id,
    itemNameSnapshot: item.name,
    locationNameSnapshot: location.name,
    quantityChange: quantityAfter - quantityBefore,
    quantityBefore,
    quantityAfter,
    reason: "Adjusted",
    responsibleUserId: reviewingUser.id,
    responsibleUserName: reviewingUser.name,
    timestamp: now,
    note: reconciliation.note ?? "Approved physical count reconciliation",
    reconciliationId: reconciliation.id,
  };

  const nextQuantities = upsertLocationQuantity(locationQuantities, {
    itemId: item.id,
    locationId: location.id,
    currentQuantity: quantityAfter,
    updatedAt: now,
  });

  return {
    ok: true,
    reconciliation: {
      ...reconciliation,
      status: "Approved",
      reviewedByUserId: reviewingUser.id,
      reviewedByUserName: reviewingUser.name,
      reviewedAt: now,
      movementId,
    },
    locationQuantities: nextQuantities,
    movement,
    previousStatus: getItemStatus(quantityBefore, item.lowStockThreshold),
    nextStatus: getItemStatus(quantityAfter, item.lowStockThreshold),
  };
}
