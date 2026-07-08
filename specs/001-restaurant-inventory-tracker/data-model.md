# Data Model: Restaurant Inventory Tracker MVP

This model is a planning artifact for the local/mock MVP. It is not a database schema and does not introduce backend persistence.

## Entity: RestaurantLocation

Represents the single restaurant location in MVP scope.

**Fields**

- `id`: Stable local identifier
- `name`: Restaurant/location display name

**Relationships**

- Owns the local inventory catalog and movement history for the MVP.

**Rules**

- Exactly one active location is used in the MVP.

## Entity: InventoryItem

Represents a trackable restaurant item.

**Fields**

- `id`: Stable local identifier
- `name`: Staff-recognizable item name
- `category`: `ItemCategory`
- `unit`: `UnitOfMeasure`
- `currentQuantity`: Non-negative number
- `lowStockThreshold`: Non-negative number
- `status`: Derived `StockStatus`
- `isActive`: Boolean used to hide/deactivate items with movement history
- `createdAt`: Local timestamp
- `updatedAt`: Local timestamp

**Relationships**

- Has zero or more `StockMovement` entries.
- Belongs to one `RestaurantLocation`.

**Validation Rules**

- Name is required and must be understandable to restaurant staff.
- Category is required.
- Unit is required.
- Current quantity must be zero or greater.
- Low-stock threshold must be zero or greater.
- Stock status is derived from quantity and threshold, not manually edited.

**State Transitions**

- `active -> edited`: Manager/Admin changes editable details.
- `active -> deleted`: Manager/Admin removes item with no movement history.
- `active -> inactive`: Manager/Admin removes item with movement history.
- `inactive -> active`: Future-compatible restoration; not required as a prominent MVP workflow unless simple to support.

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

- Any stock movement or threshold edit may transition an item between normal, yellow, and red.
- Toasts are triggered only by stock update actions that transition into yellow or red.

## Entity: StockMovement

Append-only record explaining a quantity change.

**Fields**

- `id`: Stable local identifier
- `itemId`: Inventory item identifier
- `itemNameSnapshot`: Item name at movement time for history readability
- `quantityChange`: Signed number, positive for increases and negative for decreases
- `quantityBefore`: Non-negative number
- `quantityAfter`: Non-negative number
- `reason`: `MovementReason`
- `responsibleUserId`: User identifier
- `responsibleUserName`: User display name at movement time
- `timestamp`: Local timestamp
- `note`: Optional text

**Relationships**

- Belongs to one `InventoryItem`.
- References the responsible `User`.

**Validation Rules**

- Movement reason is required.
- Responsible user is required.
- `quantityAfter` must not be negative.
- Every successful stock quantity change creates exactly one movement.
- Movement history cannot be deleted by any role in the MVP.
- Corrections use a new `Adjusted` movement instead of editing prior history.

**State Transitions**

- `created -> immutable`: Once created, movement history remains visible and non-deletable in the MVP.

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
- `reorderAttentionItems`: Active yellow and red items
- `recentMovements`: Most recent stock movements visible for the active role

**Rules**

- The visual summary for MVP is items by stock status.
- Dashboard should highlight red and yellow items and recent activity.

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
- `name`
- `currentQuantity`
- `unit`
- `lowStockThreshold`
- `status`

**Rules**

- Includes active yellow and red items.
- Visible to Manager/Admin/Purchasing and useful on the dashboard.
- Purchase order creation and supplier workflow are out of scope.
