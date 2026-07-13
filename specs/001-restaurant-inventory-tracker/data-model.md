# Data Model: Restaurant Inventory Tracker MVP

This model is a planning artifact for the local/demo MVP. It is not a
production database schema and does not introduce external database
persistence, an ORM, real authentication, or a separate backend service.

## Entity: RestaurantLocation

Represents one of the two local/demo restaurant locations in amended MVP scope.

**Fields**

- `id`: Stable local identifier
- `name`: Restaurant/location display name

**Relationships**

- Owns the local inventory catalog, movement history, and persisted demo
  inventory snapshot for the MVP.

**Rules**

- Exactly two seeded locations are used in the MVP: Main Kitchen and Patio Bar.
- Location state is local/demo scope and does not imply multi-tenant support or
  production multi-site infrastructure.

## Entity: InventoryItem

Represents a trackable restaurant item.

**Fields**

- `id`: Stable local identifier
- `name`: Staff-recognizable item name
- `category`: `ItemCategory`
- `unit`: `UnitOfMeasure`
- `lowStockThreshold`: Non-negative number
- `status`: Derived `StockStatus`
- `isActive`: Boolean used to hide/deactivate items with movement history
- `createdAt`: Local timestamp
- `updatedAt`: Local timestamp

**Relationships**

- Has zero or more `StockMovement` entries.
- Has one `LocationInventory` record per supported location.

**Validation Rules**

- Name is required and must be understandable to restaurant staff.
- Category is required.
- Unit is required.
- Low-stock threshold must be zero or greater.
- Stock status is derived from quantity and threshold, not manually edited.

**State Transitions**

- `active -> edited`: Manager/Admin changes editable details.
- `active -> deleted`: Manager/Admin removes item with no movement history.
- `active -> inactive`: Manager/Admin removes item with movement history.
- `inactive -> active`: Future-compatible restoration; not required as a prominent MVP workflow unless simple to support.
- Item create, edit, delete, and inactive state changes are part of the
  persisted local/demo inventory snapshot.

## Entity: LocationInventory

Represents the current quantity for one item at one location.

**Fields**

- `itemId`: Inventory item identifier
- `locationId`: Restaurant location identifier
- `currentQuantity`: Non-negative number
- `updatedAt`: Local timestamp

**Relationships**

- Belongs to one `InventoryItem`.
- Belongs to one `RestaurantLocation`.
- Has zero or more `StockMovement` entries for the same item and location.

**Validation Rules**

- Quantity must be zero or greater.
- Each active item should have a quantity record for each MVP location.
- Stock status is derived from this quantity and the item's low-stock threshold.

**State Transitions**

- `unchanged -> changed by stock movement`: standard received/used/sold/wasted/returned/adjusted workflow.
- `unchanged -> transferred out`: transfer source quantity decreases and source movement is created.
- `unchanged -> transferred in`: transfer destination quantity increases and destination movement is created.
- `unchanged -> reconciled`: approved reconciliation updates quantity and creates an Adjusted movement.

## Entity: ItemCategory

Restaurant-friendly grouping for inventory items.

**Values**

- `Ingredient`
- `Raw material`
- `Consumable`
- `Beverage`
- `Product for sale`
- `Cleaning supply`

**Rules**

- Categories support scanning and filtering/summary behavior.
- Category labels should remain business-facing, not technical.

## Entity: UnitOfMeasure

Primary unit used to count an item in the MVP.

**Example Values**

- `kg`
- `grams`
- `liters`
- `bottles`
- `pieces`
- `cases`
- `heads`

**Rules**

- Each item uses one primary unit in the MVP.
- Multiple-unit conversion remains a future/open decision.

## Entity: StockStatus

Derived attention state for an inventory item.

**Values**

- `Normal`
- `Yellow`
- `Red`

**Rules**

- `Red`: `currentQuantity <= lowStockThreshold`
- `Yellow`: `currentQuantity > lowStockThreshold` and `currentQuantity <= lowStockThreshold * 1.2`
- `Normal`: neither red nor yellow
- Red takes priority if a calculation could otherwise overlap.

**State Transitions**

- Any stock movement, transfer, approved reconciliation, or threshold edit may transition an item-location pair between normal, yellow, and red.
- Toasts are triggered only by stock update, transfer, or approved reconciliation actions that transition an item-location pair into yellow or red.

## Entity: StockMovement

Append-only record explaining a quantity change.

**Fields**

- `id`: Stable local identifier
- `itemId`: Inventory item identifier
- `locationId`: Restaurant location identifier
- `locationNameSnapshot`: Location name at movement time
- `itemNameSnapshot`: Item name at movement time for history readability
- `quantityChange`: Signed number, positive for increases and negative for decreases
- `quantityBefore`: Non-negative number
- `quantityAfter`: Non-negative number
- `reason`: `MovementReason`
- `responsibleUserId`: User identifier
- `responsibleUserName`: User display name at movement time
- `timestamp`: Local timestamp
- `note`: Optional text
- `transferId`: Optional identifier linking source and destination transfer movements
- `relatedMovementId`: Optional identifier for the opposite side of a transfer
- `reconciliationId`: Optional identifier linking an approved reconciliation adjustment

**Relationships**

- Belongs to one `InventoryItem`.
- Belongs to one `RestaurantLocation`.
- References the responsible `User`.

**Validation Rules**

- Movement reason is required.
- Responsible user is required.
- `quantityAfter` must not be negative.
- Every successful stock quantity change creates exactly one movement.
- Every transfer creates exactly two linked movements.
- Movement history cannot be deleted by any role in the MVP.
- Corrections use a new `Adjusted` movement instead of editing prior history.

**State Transitions**

- `created -> immutable`: Once created, movement history remains visible and non-deletable in the MVP.
- `immutable -> persisted`: Persisting and restoring movement history must not
  delete, rewrite, duplicate, or collapse existing movement entries.

## Entity: MovementReason

Business reason for a stock movement.

**Values**

- `Received`
- `Used`
- `Sold`
- `Wasted`
- `Adjusted`
- `Returned to stock`

**Rules**

- Received and Returned to stock normally increase stock.
- Used, Sold, and Wasted normally decrease stock.
- Adjusted may increase or decrease stock depending on physical count.
- Waste and spoilage are grouped under Wasted for MVP simplicity.

## Entity: StockTransfer

Represents one Manager/Admin transfer between two locations.

**Fields**

- `id`: Stable local identifier used to link both movements
- `itemId`
- `sourceLocationId`
- `destinationLocationId`
- `quantity`: Positive number
- `responsibleUserId`
- `responsibleUserName`
- `timestamp`
- `note`: Optional text

**Rules**

- Source and destination locations must differ.
- Quantity must be greater than zero.
- Source quantity after transfer must not be negative.
- Transfer creates one negative source movement and one positive destination movement.

## Entity: PhysicalCount

Represents a Staff-submitted end-of-day count for one item at one location.

**Fields**

- `id`
- `itemId`
- `locationId`
- `expectedQuantity`
- `countedQuantity`
- `submittedByUserId`
- `submittedByUserName`
- `submittedAt`
- `note`: Optional text

**Rules**

- Counted quantity must be zero or greater.
- Submitting the count does not change quantity.
- A count mismatch creates a pending `Reconciliation`.

## Entity: Reconciliation

Represents review of a physical count discrepancy.

**Fields**

- `id`
- `physicalCountId`
- `itemId`
- `locationId`
- `expectedQuantity`
- `countedQuantity`
- `adjustmentQuantity`
- `status`: `Pending`, `Approved`, or `Rejected`
- `submittedByUserId`
- `reviewedByUserId`: Optional until reviewed
- `reviewedByUserName`: Optional until reviewed
- `reviewedAt`: Optional until reviewed
- `movementId`: Optional approved adjustment movement reference
- `note`: Optional text

**Rules**

- Pending reconciliations do not change quantity.
- Approved reconciliations update location-specific quantity and create one Adjusted movement.
- Rejected reconciliations do not change quantity and do not create adjustment movements.
- Staff users must not approve their own submitted count.

## Entity: User

Person represented in the inventory workflow.

**Fields**

- `id`: Stable local identifier
- `name`: Display name
- `role`: `Role`

**Relationships**

- Responsible user for stock movements and catalog actions.

**Rules**

- Users are simulated locally; no real authentication is planned.

## Entity: Role

Simulated responsibility level for the MVP.

**Values**

- `Admin`
- `Manager`
- `Staff`
- `Purchasing`

**Rules**

- Admin: broad inventory controls except movement history deletion.
- Manager: create/edit items, record stock updates, review movement history, remove items according to history rules.
- Staff: view inventory and record stock updates; cannot delete inventory items or movement history.
- Purchasing: review reorder attention items; purchase orders are out of scope.

## Entity: DashboardSummary

Derived first-screen summary of inventory state.

**Fields**

- `normalCount`: Count of active normal items
- `yellowCount`: Count of active yellow items
- `redCount`: Count of active red items
- `reorderAttentionItems`: Active yellow and red item-location rows
- `recentMovements`: Most recent stock movements visible for the active role

**Rules**

- The visual summary for MVP is items by stock status.
- Dashboard should highlight red and yellow item-location rows and recent activity.

## Entity: ToastNotification

Transient UI notification for stock status transitions.

**Fields**

- `status`: `Yellow` or `Red`
- `itemName`: Inventory item name
- `message`: Short reason for the warning/urgent state

**Rules**

- Trigger only after stock update actions.
- Trigger when an item changes into yellow or red.
- Do not repeatedly show identical warnings for unchanged status.

## Entity: ReorderAttention

Derived set of active inventory items needing review.

**Fields**

- `itemId`
- `locationId`
- `locationName`
- `name`
- `currentQuantity`
- `unit`
- `lowStockThreshold`
- `status`

**Rules**

- Includes active yellow and red items.
- Visible to Manager/Admin/Purchasing and useful on the dashboard.
- Purchase order creation and supplier workflow are out of scope.

## Entity: InventoryStateSnapshot

Local/demo record of the inventory state persisted across page refreshes and
local development server restarts.

**Fields**

- `schemaVersion`: Snapshot shape version for future compatibility
- `locations`: Restaurant location collection
- `items`: Inventory item collection, including inactive items retained for
  history
- `locationQuantities`: Location-specific item quantity collection
- `movements`: Append-only stock movement collection
- `physicalCounts`: Submitted physical count collection
- `reconciliations`: Pending, approved, and rejected reconciliation collection
- `updatedAt`: Local timestamp for the most recent successful snapshot write

**Relationships**

- Contains the complete local/demo inventory catalog and location quantity state.
- Contains the complete local/demo movement history.
- Contains submitted counts and reconciliation review state.
- References the same simulated users and roles used by the workspace.

**Validation Rules**

- Snapshot must include Main Kitchen and Patio Bar locations.
- Snapshot must include all active items and any inactive items needed for
  movement history readability.
- Each location-specific item quantity must be zero or greater.
- Each movement must reference a known item or include enough item snapshot
  information for deactivated/deleted history readability.
- Transfer movements must keep visible linkage between source and destination entries.
- Pending reconciliations must not change quantity; approved reconciliations must reference an adjustment movement; rejected reconciliations must not reference adjustment movement history.
- Restored movement history remains append-only; writes must not delete,
  rewrite, duplicate, or silently collapse existing movement entries.
- Snapshot persistence must preserve negative-stock blocking, item lifecycle
  rules, role-aware behavior, stock status calculation, and toast behavior.
- Snapshot persistence must not depend on external databases, ORMs, real
  authentication, separate backend services, or external integrations.

**State Transitions**

- `seed missing -> initialized`: If no local demo snapshot exists, initialize
  from seeded sample data.
- `loaded -> edited`: Workspace actions create a new in-memory state.
- `edited -> persisted`: Successful save writes a complete valid snapshot.
- `persisted -> restored`: Refresh or local restart reloads the last valid
  snapshot.
- `invalid -> rejected`: Invalid or rule-breaking snapshot writes are rejected
  without replacing the last valid persisted state.

## Entity: PersistenceResult

Outcome returned when the app loads or saves the local/demo inventory snapshot.

**Fields**

- `ok`: Whether the operation succeeded
- `snapshot`: Current valid `InventoryStateSnapshot` when available
- `errorMessage`: User-safe message when load or save fails

**Rules**

- Load failures should use a clear fallback path rather than silently showing
  misleading inventory state.
- Save failures should leave the visible state explainable and should not
  create duplicate movement history entries.
