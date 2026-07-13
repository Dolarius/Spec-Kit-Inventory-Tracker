import type { Role } from "@/types/inventory";

export function canRecordStockUpdate(role: Role) {
  return role === "Admin" || role === "Manager" || role === "Staff";
}

export function canManageItems(role: Role) {
  return role === "Admin" || role === "Manager";
}

export function canRemoveItems(role: Role) {
  return role === "Admin" || role === "Manager";
}

export function canViewRecentMovements(role: Role) {
  return role === "Admin" || role === "Manager";
}

export function canViewReorderAttention(role: Role) {
  return role === "Admin" || role === "Manager" || role === "Purchasing";
}

export function canTransferStock(role: Role) {
  return role === "Admin" || role === "Manager";
}

export function canSubmitPhysicalCounts(role: Role) {
  return role === "Admin" || role === "Manager" || role === "Staff";
}

export function canReviewReconciliations(role: Role) {
  return role === "Admin" || role === "Manager";
}

export function canDeleteMovementHistory() {
  return false;
}
