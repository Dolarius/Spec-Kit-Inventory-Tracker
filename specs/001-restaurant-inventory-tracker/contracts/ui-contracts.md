# UI Contracts: Restaurant Inventory Tracker MVP

These contracts define user-visible behavior for the local web app and the
narrow local/demo persistence boundary added by the 2026-07-09 amendment. The
MVP exposes no external API, production backend service, database contract, or
authentication contract.

## Contract: First-Screen Dashboard

**Purpose**: Let a restaurant user understand inventory attention state without opening a spreadsheet.

**Inputs**

- Active inventory items
- Restaurant locations
- Location-specific quantities
- Movement history
- Active simulated role
- Restored local/demo inventory snapshot when available

**Behavior**

- Shows red item-location rows, yellow item-location rows, recent movements, and overall attention counts.
- Includes a visual summary of items by stock status: Normal, Yellow, Red.
- Uses restaurant-friendly labels from the domain docs.
- Keeps the first screen as the usable tracker workspace, not a marketing page.

**Acceptance Link**

- Supports FR-001, FR-002, FR-011, FR-032, FR-037 through FR-040, SC-001,
  SC-006, SC-009.

## Contract: Inventory List

**Purpose**: Let users scan and manage current stock.

**Inputs**

- Active inventory items with location-specific quantities
- Selected location scope: Main Kitchen, Patio Bar, or all locations
- Active simulated role
- Restored active/inactive item state

**Behavior**

- Displays location, item name, category, current quantity, unit, low-stock threshold, and stock status.
- Visually distinguishes normal, yellow, and red states.
- Makes red and yellow items easy to find.
- Calculates red/yellow/normal status per location.
- Shows only role-appropriate item actions.
- Hides or separates inactive items so movement history remains understandable without cluttering the active catalog.

**Acceptance Link**

- Supports FR-001, FR-003 through FR-011, FR-025 through FR-027, FR-037
  through FR-040, SC-001, SC-004, SC-005, SC-009.

## Contract: Stock Update Flow

**Purpose**: Record quantity changes quickly while preserving accountability.

**Inputs**

- Selected inventory item
- Selected location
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
- Status transition toasts include the affected location.
- On success, persists the resulting inventory quantity and movement history
  for refresh/restart recovery.
- On failure, leaves quantity and movement history unchanged and shows a clear message.

**Acceptance Link**

- Supports FR-012 through FR-024, FR-035, FR-037 through FR-040, SC-002,
  SC-003, SC-009.

## Contract: Stock Transfer Flow

**Purpose**: Move stock between Main Kitchen and Patio Bar without losing movement accountability.

**Inputs**

- Selected inventory item
- Source location
- Destination location
- Transfer quantity
- Responsible Manager/Admin user
- Optional note

**Behavior**

- Available only to Manager/Admin users.
- Requires different source and destination locations.
- Requires positive transfer quantity.
- Blocks transfers that would make source quantity negative.
- On success, decreases source quantity and increases destination quantity.
- On success, creates two append-only movement entries linked by one transfer identifier.
- On failure, leaves both location quantities and movement history unchanged.
- Persists resulting quantities and linked movement history.

**Acceptance Link**

- Supports FR-046 through FR-049, FR-057, SC-011.

## Contract: Physical Count And Reconciliation Flow

**Purpose**: Capture Staff end-of-day counts and let Manager/Admin users review discrepancies before stock changes.

**Inputs**

- Selected inventory item
- Selected location
- Counted quantity
- Submitting Staff user
- Optional count note
- Reviewing Manager/Admin user
- Review decision: approve or reject

**Behavior**

- Staff can submit counts per item and location.
- Submitted counts do not immediately change stock quantity.
- Matching counts are recorded without creating adjustment movements.
- Count differences create pending reconciliation records.
- Manager/Admin users can approve or reject pending reconciliations.
- Staff users cannot approve their own submitted count.
- Approval updates location-specific quantity and creates one append-only Adjusted movement.
- Rejection leaves quantity unchanged and creates no stock adjustment movement.
- Count and reconciliation records persist across refresh and local demo restart.

**Acceptance Link**

- Supports FR-050 through FR-057, SC-012.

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
- Restored movement history appears unchanged after refresh or local demo
  restart and does not gain duplicate entries.

**Acceptance Link**

- Supports FR-016 through FR-023, FR-037 through FR-040, SC-003, SC-004,
  SC-006, SC-009.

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
- Item create, edit, delete, deactivate, and hide changes persist across
  refreshes and local demo restarts.

**Acceptance Link**

- Supports FR-003 through FR-006, FR-025, FR-037 through FR-040, SC-004,
  SC-009.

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

## Contract: Local Demo Persistence

**Purpose**: Preserve MVP inventory state across page refreshes and local
development server restarts without adding production database persistence.

**Inputs**

- Complete inventory state snapshot
- Seed inventory state for first run when no local snapshot exists
- Existing persisted snapshot, when present

**Behavior**

- Loads the last valid local/demo inventory snapshot when the app starts.
- Initializes from seed data only when no valid local/demo snapshot exists.
- Saves complete valid snapshots after catalog changes, item lifecycle changes,
  and stock movements.
- Persists inventory items, locations, location-specific quantities,
  active/inactive item state, item create/edit/remove/deactivate/hide changes,
  stock transfer history, stock movement history, submitted physical counts,
  and pending/approved/rejected reconciliations.
- Rejects invalid writes that would violate negative-stock blocking, movement
  append-only behavior, item lifecycle rules, or required snapshot shape.
- Does not delete, rewrite, duplicate, or silently collapse movement history
  during save or restore.
- Does not require or introduce an external database, ORM, real authentication,
  production backend service, separate backend service, POS/accounting/supplier
  integration, automated reordering, or barcode scanning.

**Interface Shape**

- Load current snapshot: returns the current valid inventory snapshot or a
  user-safe failure result.
- Save current snapshot: accepts one complete inventory snapshot and returns the
  saved valid snapshot or a user-safe failure result.
- Reset behavior is not part of the MVP contract unless explicitly requested
  later.

**Acceptance Link**

- Supports FR-037 through FR-041 and SC-009.

## Contract: Manual Validation

**Purpose**: Validate the MVP without automated tests by default.

**Behavior**

- `quickstart.md` defines manual scenarios mapped to user stories and success criteria.
- Automated test tasks are not part of Plan output and must not be introduced in Tasks unless the owner explicitly requests them later.

**Acceptance Link**

- Supports Constitution Principle V and SC-001 through SC-009.
