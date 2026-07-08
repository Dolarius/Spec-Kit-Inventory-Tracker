# UI Contracts: Restaurant Inventory Tracker MVP

These contracts define user-visible behavior for the local web app. The MVP exposes no external API, backend service, database contract, or authentication contract.

## Contract: First-Screen Dashboard

**Purpose**: Let a restaurant user understand inventory attention state without opening a spreadsheet.

**Inputs**

- Active inventory items
- Movement history
- Active simulated role

**Behavior**

- Shows red items, yellow items, recent movements, and overall attention counts.
- Includes a visual summary of items by stock status: Normal, Yellow, Red.
- Uses restaurant-friendly labels from the domain docs.
- Keeps the first screen as the usable tracker workspace, not a marketing page.

**Acceptance Link**

- Supports FR-001, FR-002, FR-011, FR-032, SC-001, SC-006.

## Contract: Inventory List

**Purpose**: Let users scan and manage current stock.

**Inputs**

- Active inventory items
- Active simulated role

**Behavior**

- Displays item name, category, current quantity, unit, low-stock threshold, and stock status.
- Visually distinguishes normal, yellow, and red states.
- Makes red and yellow items easy to find.
- Shows only role-appropriate item actions.
- Hides or separates inactive items so movement history remains understandable without cluttering the active catalog.

**Acceptance Link**

- Supports FR-001, FR-003 through FR-011, FR-025 through FR-027, SC-001, SC-004, SC-005.

## Contract: Stock Update Flow

**Purpose**: Record quantity changes quickly while preserving accountability.

**Inputs**

- Selected inventory item
- Quantity change or corrected physical quantity
- Movement reason
- Responsible simulated user
- Optional note

**Behavior**

- Requires movement reason and responsible user.
- Applies increases for Received and Returned to stock.
- Applies decreases for Used, Sold, and Wasted.
- Allows Adjusted movements for physical-count corrections.
- Blocks any update that would make quantity negative.
- On success, updates item quantity and creates exactly one movement history entry.
- On failure, leaves quantity and movement history unchanged and shows a clear message.

**Acceptance Link**

- Supports FR-012 through FR-024, FR-035, SC-002, SC-003.

## Contract: Movement History

**Purpose**: Explain every stock quantity change.

**Inputs**

- Stock movements
- Selected item, when viewing item-specific history
- Active simulated role

**Behavior**

- Shows item, quantity change, movement reason, responsible user, time, and note when present.
- Supports item-specific movement history.
- Shows recent movement activity for Manager/Admin dashboard review.
- Does not expose delete controls for movement history to any role in the MVP.
- Corrections appear as new Adjusted movements rather than edits to prior history.

**Acceptance Link**

- Supports FR-016 through FR-023, SC-003, SC-004, SC-006.

## Contract: Item Create/Edit/Remove

**Purpose**: Let authorized users keep the catalog accurate without damaging history.

**Inputs**

- Item name
- Category
- Unit of measure
- Current quantity for create
- Low-stock threshold
- Active simulated role

**Behavior**

- Manager/Admin can create items with required fields.
- Manager/Admin can edit item name, category, unit, and threshold.
- Staff cannot delete items.
- Manager/Admin can delete an item only when it has no movement history.
- Removing an item with movement history deactivates or hides it instead of hard-deleting it.
- Movement history remains available and understandable after deactivation.

**Acceptance Link**

- Supports FR-003 through FR-006, FR-025, SC-004.

## Contract: Role Simulation

**Purpose**: Demonstrate role-aware behavior without real authentication.

**Inputs**

- Active role: Admin, Manager, Staff, or Purchasing

**Behavior**

- Role changes update visible controls and dashboard/list emphasis.
- Admin has broad controls except movement history deletion.
- Manager can manage catalog and review movement history.
- Staff can view inventory and record stock updates but cannot delete inventory items or movement history.
- Purchasing can review red/yellow reorder attention without purchase order features.

**Acceptance Link**

- Supports FR-025 through FR-027, SC-004, SC-005.

## Contract: Toast Notifications

**Purpose**: Notify users when a stock update creates an attention state.

**Inputs**

- Previous stock status
- New stock status
- Item name
- Item threshold and quantity

**Behavior**

- Shows a yellow toast when a stock update changes an item into yellow.
- Shows a red toast when a stock update changes an item into red.
- Includes item name and a short reason.
- Does not show repeated toasts for unchanged yellow/red items.
- Does not show yellow/red toasts merely because the dashboard loads.

**Acceptance Link**

- Supports FR-028 through FR-031, SC-007.

## Contract: Manual Validation

**Purpose**: Validate the MVP without automated tests by default.

**Behavior**

- `quickstart.md` defines manual scenarios mapped to user stories and success criteria.
- Automated test tasks are not part of Plan output and must not be introduced in Tasks unless the owner explicitly requests them later.

**Acceptance Link**

- Supports Constitution Principle V and SC-001 through SC-008.
