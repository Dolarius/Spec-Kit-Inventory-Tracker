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
export type LocationScope = "all" | string;
export type ReconciliationStatus = "Pending" | "Approved" | "Rejected";

export interface RestaurantLocation {
  id: string;
  name: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  unit: UnitOfMeasure;
  lowStockThreshold: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LocationInventory {
  itemId: string;
  locationId: string;
  currentQuantity: number;
  updatedAt: string;
}

export interface InventoryItemWithStatus extends InventoryItem {
  rowId: string;
  locationId: string;
  locationName: string;
  currentQuantity: number;
  status: StockStatus;
}

export interface StockMovement {
  id: string;
  itemId: string;
  locationId: string;
  itemNameSnapshot: string;
  locationNameSnapshot: string;
  quantityChange: number;
  quantityBefore: number;
  quantityAfter: number;
  reason: MovementReason;
  responsibleUserId: string;
  responsibleUserName: string;
  timestamp: string;
  note?: string;
  transferId?: string;
  relatedMovementId?: string;
  reconciliationId?: string;
}

export interface StockTransfer {
  id: string;
  itemId: string;
  sourceLocationId: string;
  destinationLocationId: string;
  quantity: number;
  responsibleUserId: string;
  responsibleUserName: string;
  timestamp: string;
  note?: string;
}

export interface PhysicalCount {
  id: string;
  itemId: string;
  locationId: string;
  expectedQuantity: number;
  countedQuantity: number;
  submittedByUserId: string;
  submittedByUserName: string;
  submittedAt: string;
  note?: string;
}

export interface Reconciliation {
  id: string;
  physicalCountId: string;
  itemId: string;
  locationId: string;
  expectedQuantity: number;
  countedQuantity: number;
  adjustmentQuantity: number;
  status: ReconciliationStatus;
  submittedByUserId: string;
  reviewedByUserId?: string;
  reviewedByUserName?: string;
  reviewedAt?: string;
  movementId?: string;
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
  locationId: string;
  quantityChange: number;
  reason: MovementReason;
  responsibleUserId: string;
  note?: string;
}

export interface StockTransferInput {
  itemId: string;
  sourceLocationId: string;
  destinationLocationId: string;
  quantity: number;
  responsibleUserId: string;
  note?: string;
}

export interface PhysicalCountInput {
  itemId: string;
  locationId: string;
  countedQuantity: number;
  submittedByUserId: string;
  note?: string;
}

export interface ReconciliationDecisionInput {
  reconciliationId: string;
  reviewedByUserId: string;
  decision: "Approved" | "Rejected";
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
  locationQuantities: LocationInventory[];
  movement: StockMovement;
  previousStatus: StockStatus;
  nextStatus: StockStatus;
}

export interface TransferResult {
  ok: true;
  locationQuantities: LocationInventory[];
  movements: [StockMovement, StockMovement];
  transfer: StockTransfer;
  sourcePreviousStatus: StockStatus;
  sourceNextStatus: StockStatus;
  destinationPreviousStatus: StockStatus;
  destinationNextStatus: StockStatus;
}

export interface PhysicalCountResult {
  ok: true;
  physicalCount: PhysicalCount;
  reconciliation?: Reconciliation;
}

export interface ReconciliationDecisionResult {
  ok: true;
  reconciliation: Reconciliation;
  locationQuantities: LocationInventory[];
  movement?: StockMovement;
  previousStatus?: StockStatus;
  nextStatus?: StockStatus;
}

export interface DomainError {
  ok: false;
  message: string;
}

export type MovementApplyResult = MovementResult | DomainError;
export type TransferApplyResult = TransferResult | DomainError;
export type PhysicalCountApplyResult = PhysicalCountResult | DomainError;
export type ReconciliationApplyResult = ReconciliationDecisionResult | DomainError;

export interface InventoryStateSnapshot {
  schemaVersion: 2;
  locations: RestaurantLocation[];
  items: InventoryItem[];
  locationQuantities: LocationInventory[];
  movements: StockMovement[];
  transfers: StockTransfer[];
  physicalCounts: PhysicalCount[];
  reconciliations: Reconciliation[];
  updatedAt: string;
}

export interface PersistenceSuccess {
  ok: true;
  snapshot: InventoryStateSnapshot;
}

export interface PersistenceError {
  ok: false;
  errorMessage: string;
}

export type PersistenceResult = PersistenceSuccess | PersistenceError;
