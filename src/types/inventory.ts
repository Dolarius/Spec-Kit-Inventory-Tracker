export type ItemCategory =
  | "Ingredient"
  | "Raw material"
  | "Consumable"
  | "Beverage"
  | "Product for sale"
  | "Cleaning supply";

export type UnitOfMeasure =
  | "kg"
  | "grams"
  | "liters"
  | "bottles"
  | "pieces"
  | "cases"
  | "heads";

export type StockStatus = "Normal" | "Yellow" | "Red";

export type MovementReason =
  | "Received"
  | "Used"
  | "Sold"
  | "Wasted"
  | "Adjusted"
  | "Returned to stock";

export type Role = "Admin" | "Manager" | "Staff" | "Purchasing";

export interface RestaurantLocation {
  id: string;
  name: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  unit: UnitOfMeasure;
  currentQuantity: number;
  lowStockThreshold: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItemWithStatus extends InventoryItem {
  status: StockStatus;
}

export interface StockMovement {
  id: string;
  itemId: string;
  itemNameSnapshot: string;
  quantityChange: number;
  quantityBefore: number;
  quantityAfter: number;
  reason: MovementReason;
  responsibleUserId: string;
  responsibleUserName: string;
  timestamp: string;
  note?: string;
}

export interface InventoryUser {
  id: string;
  name: string;
  role: Role;
}

export interface DashboardSummary {
  normalCount: number;
  yellowCount: number;
  redCount: number;
  totalActiveItems: number;
  reorderAttentionItems: InventoryItemWithStatus[];
  recentMovements: StockMovement[];
}

export interface StockMovementInput {
  itemId: string;
  quantityChange: number;
  reason: MovementReason;
  responsibleUserId: string;
  note?: string;
}

export interface ItemFormInput {
  id?: string;
  name: string;
  category: ItemCategory;
  unit: UnitOfMeasure;
  currentQuantity: number;
  lowStockThreshold: number;
}

export interface ToastNotificationPayload {
  status: Extract<StockStatus, "Yellow" | "Red">;
  itemName: string;
  message: string;
}

export interface MovementResult {
  ok: true;
  item: InventoryItem;
  movement: StockMovement;
  previousStatus: StockStatus;
  nextStatus: StockStatus;
}

export interface MovementError {
  ok: false;
  message: string;
}

export type MovementApplyResult = MovementResult | MovementError;
