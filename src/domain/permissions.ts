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

export function canDeleteMovementHistory() {
  return false;
}
