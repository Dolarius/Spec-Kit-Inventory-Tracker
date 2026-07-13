# Inventory Tracker - User Stories And Acceptance Criteria

## Document Purpose

This document translates the restaurant Inventory Tracker business requirements into user stories and acceptance criteria.

The stories describe what users need to accomplish and why it matters. They are written from a business and product perspective, not as technical implementation instructions.

## Story Status Definitions

- MVP: Expected in the first usable version.
- Assumption: Included based on current source material, but may need confirmation.
- Needs Decision: The behavior is important but not fully decided.
- Future: Not expected in the MVP.

## Epic 1: Inventory Item Catalog

### US-001: Create Inventory Item

Status: MVP
Role: Manager / Admin

As a Manager, I want to create inventory items so that the restaurant has a reliable list of ingredients, consumables, and saleable products to track.

Acceptance Criteria:

- A Manager or Admin can create an inventory item.
- The item includes a recognizable name.
- The item includes a category.
- The item includes a unit of measure.
- The item includes starting quantities for the supported locations.
- The item includes a low-stock threshold.
- The item appears in the inventory list after creation.

### US-002: View Inventory List

Status: MVP
Role: Staff / Manager / Admin / Purchasing

As a restaurant user, I want to view the inventory list so that I can understand what the restaurant currently has in stock.

Acceptance Criteria:

- Users can see inventory items in a list.
- Each item shows name, category, location-specific current quantity, unit, threshold, and stock status.
- Yellow and red stock states are visually distinguishable.
- Users can identify items that need attention without scanning a spreadsheet.

### US-003: Edit Inventory Item

Status: MVP
Role: Manager / Admin

As a Manager, I want to edit inventory item details so that the catalog stays accurate when restaurant needs change.

Acceptance Criteria:

- A Manager or Admin can edit an item name.
- A Manager or Admin can edit category.
- A Manager or Admin can edit unit of measure.
- A Manager or Admin can edit low-stock threshold.
- Changes are reflected in the inventory list.

### US-004: Remove Inventory Item

Status: Needs Decision
Role: Admin / Manager

As an Admin, I want a safe way to remove inventory items that are no longer used so that the inventory list does not become cluttered.

Acceptance Criteria:

- The system defines whether old items are deleted, archived, hidden, or deactivated.
- Items with movement history are not casually removed without preserving accountability.
- Staff cannot remove inventory items.
- The final behavior is decided before implementation.

## Epic 2: Stock Updates

### US-005: Receive Stock

Status: MVP
Role: Staff / Manager / Admin

As a staff member, I want to record received stock so that the current quantity increases when deliveries or restocking happen.

Acceptance Criteria:

- A user can choose an inventory item.
- A user can enter a quantity received.
- The item quantity increases after the update.
- The update creates a movement history entry.
- The movement reason is Received.
- The movement shows who recorded it and when.

### US-006: Record Stock Used

Status: MVP
Role: Staff / Manager / Admin

As a staff member, I want to record stock used during prep or service so that inventory quantities reflect restaurant operations.

Acceptance Criteria:

- A user can choose an inventory item.
- A user can enter a quantity used.
- The item quantity decreases after the update.
- The update creates a movement history entry.
- The movement reason is Used.
- The movement shows who recorded it and when.

### US-007: Record Sold Stock

Status: MVP
Role: Staff / Manager / Admin

As a staff member, I want to record saleable products as sold so that products like bottled drinks are removed from inventory.

Acceptance Criteria:

- A user can choose a saleable inventory item.
- A user can enter a quantity sold.
- The item quantity decreases after the update.
- The update creates a movement history entry.
- The movement reason is Sold.

### US-008: Record Waste Or Spoilage

Status: MVP
Role: Staff / Manager / Admin

As a staff member, I want to record wasted or spoiled items so that the owner can understand losses separately from normal usage.

Acceptance Criteria:

- A user can choose an inventory item.
- A user can enter a wasted quantity.
- The item quantity decreases after the update.
- The update creates a movement history entry.
- The movement reason is Wasted or a similar waste/spoilage reason.
- The user can provide an explanatory note if needed.

### US-009: Correct Stock Quantity

Status: MVP
Role: Staff / Manager / Admin

As a Manager or staff member, I want to correct stock when the physical count does not match the system count so that inventory remains useful.

Acceptance Criteria:

- A user can choose an inventory item.
- A user can enter a corrected quantity or adjustment amount.
- A correction requires a reason or note.
- The correction creates a movement history entry.
- The old history is not silently erased.

### US-010: Handle Negative Stock Attempt

Status: Needs Decision
Role: Staff / Manager / Admin

As a user updating stock, I need the system to handle cases where a stock decrease would make quantity negative so that incorrect or risky updates are not accepted silently.

Acceptance Criteria:

- The system defines whether negative stock is blocked or allowed with warning.
- If negative stock is blocked, the user receives a clear message.
- If negative stock is allowed, the movement is clearly recorded as an exceptional case.
- The final behavior is decided before implementation.

## Epic 3: Movement History And Accountability

### US-011: View Movement History For Item

Status: MVP
Role: Manager / Admin / Staff

As a Manager, I want to see movement history for an inventory item so that I can understand why its quantity changed.

Acceptance Criteria:

- A user can open movement history for an item.
- The history shows stock increases and decreases.
- Each movement shows reason, quantity change, user, and time.
- Corrections are visible in the history.

### US-012: View Recent Movements

Status: MVP
Role: Manager / Admin

As a Manager, I want to see recent stock movements so that I can understand what changed during the day.

Acceptance Criteria:

- A Manager or Admin can view recent movement activity.
- Recent movements include item name, reason, quantity change, user, and time.
- The view helps with morning, service, or end-of-day review.

### US-013: Prevent Staff From Deleting History

Status: MVP
Role: Owner / Admin

As the Owner, I want staff to be unable to delete movement history so that inventory accountability is preserved.

Acceptance Criteria:

- Staff users cannot delete movement history.
- Staff users cannot erase past quantity changes.
- Mistakes are handled through correction movements rather than deleted history.

### US-014: Decide Admin History Deletion Rights

Status: Needs Decision
Role: Owner / Admin

As the Owner, I need to decide whether Admin users can delete movement history so that broad admin control does not undermine audit trust.

Acceptance Criteria:

- The project explicitly decides whether Admins can delete movement history.
- If Admin deletion is allowed, the system must still preserve business trust in history.
- If Admin deletion is not allowed, corrections must be the accepted path for fixing mistakes.

## Epic 4: Low-Stock Visibility

### US-015: See Red Low-Stock Items

Status: MVP
Role: Manager / Admin / Purchasing / Staff

As a Manager, I want items at or below their threshold to appear red so that urgent reorder needs are obvious.

Acceptance Criteria:

- Items with current quantity at or below threshold are marked red.
- Red items are easy to find in the inventory list or dashboard.
- Red status is more visually urgent than yellow status.

### US-016: See Yellow Warning Items

Status: MVP
Role: Manager / Admin / Purchasing / Staff

As a Manager, I want items close to their threshold to appear yellow so that the restaurant can act before they become urgent.

Acceptance Criteria:

- Items close to threshold are marked yellow.
- Yellow items are distinguishable from red items.
- Yellow status does not override red status.
- The exact yellow calculation is defined before implementation or handled as a clear assumption.

### US-017: Review Items Needing Reorder Attention

Status: MVP
Role: Purchasing / Manager / Admin

As a Purchasing user, I want to review items needing reorder attention so that I can prepare restocking decisions.

Acceptance Criteria:

- The user can see red items.
- The user can see yellow items.
- The user can tell which items are urgent and which are warnings.
- The user can see item quantity, unit, and threshold.

## Epic 5: Toast Notifications

### US-018: Yellow Toast Notification

Status: MVP
Role: Staff / Manager / Admin

As a user updating stock, I want a toast notification when an item becomes yellow so that warning-level stock changes are noticed.

Acceptance Criteria:

- A toast appears when a stock update changes an item into yellow status.
- The toast includes the item name.
- The toast explains that the item is close to its threshold.
- The toast is visually associated with warning status.

### US-019: Red Toast Notification

Status: MVP
Role: Staff / Manager / Admin

As a user updating stock, I want a toast notification when an item becomes red so that urgent stock issues are noticed immediately.

Acceptance Criteria:

- A toast appears when a stock update changes an item into red status.
- The toast includes the item name.
- The toast explains that the item is at or below threshold.
- The toast is more urgent than the yellow warning toast.

### US-020: Avoid Repeating Toasts

Status: MVP
Role: Staff / Manager / Admin

As a user, I do not want the same stock warning toast to repeat constantly so that alerts stay useful and not annoying.

Acceptance Criteria:

- The same unchanged item does not trigger repeated identical toasts continuously.
- Toasts are tied to meaningful stock status changes or defined review events.
- Dashboard-load toast behavior is decided before implementation.

## Epic 6: Dashboard And Visual Summaries

### US-021: View Inventory Dashboard

Status: MVP
Role: Owner / Manager / Admin / Purchasing

As an Owner or Manager, I want a dashboard so that I can quickly understand what needs attention in the restaurant inventory.

Acceptance Criteria:

- The dashboard shows red low-stock items or a red item count.
- The dashboard shows yellow warning items or a yellow item count.
- The dashboard shows recent movement activity.
- The dashboard helps answer: what needs attention right now?

### US-022: View Basic Graphs Or Visual Summaries

Status: Assumption
Role: Owner / Manager

As an Owner, I want simple graphs or visual summaries so that I can understand inventory status faster than reading a spreadsheet.

Acceptance Criteria:

- The app includes at least one useful visual summary if it does not make the MVP too complex.
- Possible summaries include items by status, items by category, or recent movements by reason.
- Graphs should support inventory understanding, not just decoration.
- Exact graph types are decided before implementation.

### US-023: Review Before Service

Status: MVP
Role: Manager / Kitchen Lead

As a Manager or kitchen lead, I want to review low-stock items before service so that missing ingredients do not surprise the team during lunch or dinner.

Acceptance Criteria:

- The user can quickly see items needing attention.
- Red items are easy to identify before service.
- Yellow items are visible as early warnings.
- The view is simple enough for busy restaurant operations.

## Epic 7: Roles And Permissions

### US-024: Admin Has Broad Control

Status: MVP
Role: Admin

As an Admin, I want broad control over the inventory system so that I can manage the restaurant's inventory setup.

Acceptance Criteria:

- Admin can view inventory.
- Admin can create inventory items.
- Admin can edit inventory items.
- Admin can record stock movements.
- Admin delete behavior respects movement history and audit rules.

### US-025: Manager Manages Day-To-Day Inventory

Status: MVP
Role: Manager

As a Manager, I want to manage inventory items and stock updates so that daily restaurant operations are covered.

Acceptance Criteria:

- Manager can view inventory.
- Manager can create and edit inventory items.
- Manager can record stock movements.
- Manager can view movement history.
- Manager delete rights are decided before implementation.

### US-026: Staff Updates Stock Without Full Control

Status: MVP
Role: Staff

As a staff member, I want to record inventory updates without having full system control so that I can keep stock current without risking important data.

Acceptance Criteria:

- Staff can view inventory items.
- Staff can record stock updates.
- Staff cannot delete inventory items.
- Staff cannot delete movement history.

### US-027: Purchasing Reviews Reorder Needs

Status: MVP
Role: Purchasing

As a Purchasing user, I want to see items needing reorder attention so that I can prepare restocking decisions.

Acceptance Criteria:

- Purchasing can view yellow and red items.
- Purchasing can see current quantity, unit, threshold, and location.
- Purchasing does not need supplier purchase order functionality in the MVP.

## Epic 8: MVP Boundaries

### US-028: Use Without POS Integration

Status: MVP
Role: Owner / Manager

As the Owner, I want the inventory tracker to work without POS integration so that the first version can be useful quickly.

Acceptance Criteria:

- The app does not require POS data to manage inventory.
- Users can manually record stock updates.
- Saleable products can still be reduced manually when sold.

### US-029: Use Without Purchase Orders

Status: MVP
Role: Manager / Purchasing

As a Manager, I want to receive stock without a purchase order workflow so that deliveries can be recorded simply in the MVP.

Acceptance Criteria:

- Users can record received stock manually.
- Receiving stock does not require supplier or purchase order setup.
- Supplier purchase order workflows remain out of scope for MVP.

### US-030: Keep MVP Simple For Staff

Status: MVP
Role: Staff / Manager

As restaurant staff, we need the system to be simple enough to use during normal operations so that it does not become another ignored process.

Acceptance Criteria:

- Common stock update flows require only practical information.
- Staff can record stock movement without excessive fields.
- The app uses restaurant-friendly language.
- The MVP avoids advanced features that are not needed for daily tracking.

### US-031: Continue Work After Refresh Or Local Restart

Status: MVP
Role: Owner / Manager

As a Manager, I want inventory changes to remain after a page refresh or local
demo restart so that MVP review reflects real tracking behavior instead of a
temporary screen state.

Acceptance Criteria:

- Item create, edit, remove, deactivate, and hide changes remain available
  after refreshing the app.
- Stock quantity changes remain available after refreshing the app.
- Movement history remains available after refreshing the app.
- The same inventory state remains available after stopping and restarting the
  local demo.
- Local persistence does not require an external database, separate backend
  service, real authentication, POS/accounting/supplier integration, automated
  reordering, or barcode scanning.

## Epic 9: Multi-Location Operations

### US-032: View Inventory By Location

Status: MVP
Role: Staff / Manager / Admin / Purchasing

As a restaurant user, I want to view inventory for Main Kitchen and Patio Bar
so that I can understand stock risk where it actually exists.

Acceptance Criteria:

- Users can see Main Kitchen and Patio Bar as supported locations.
- Inventory quantities are shown per location.
- The same item may show different quantities and stock statuses at different locations.
- Red, yellow, and normal stock status are calculated per location.

### US-033: Review Reorder Attention By Location Or Across All Locations

Status: MVP
Role: Purchasing / Manager / Admin

As a Purchasing user, I want reorder attention by location and across all
locations so that I can plan restocking without missing location-specific risk.

Acceptance Criteria:

- Purchasing users can review red and yellow items for Main Kitchen.
- Purchasing users can review red and yellow items for Patio Bar.
- Purchasing users can review red and yellow items across both locations.
- Reorder attention remains informational and does not create purchase orders.

### US-034: Transfer Stock Between Locations

Status: MVP
Role: Manager / Admin

As a Manager, I want to transfer stock between Main Kitchen and Patio Bar so
that one location can be restocked from another without losing accountability.

Acceptance Criteria:

- Manager/Admin users can choose an item, source location, destination location, quantity, and optional note.
- Transfers decrease source quantity and increase destination quantity.
- Transfers are blocked if the source quantity would become negative.
- Each transfer creates two append-only movement entries.
- The source and destination movement entries are visibly linked as one transfer.
- Staff and Purchasing users cannot perform transfers.

### US-035: Submit End-Of-Day Physical Counts

Status: MVP
Role: Staff

As a Staff user, I want to submit end-of-day physical counts by location so
that discrepancies are captured without immediately changing stock.

Acceptance Criteria:

- Staff can choose item, location, physical count, and optional note.
- Submitting a count does not immediately change stock quantity.
- If the submitted count matches expected stock, no adjustment movement is created.
- If the submitted count differs from expected stock, a pending reconciliation is created.

### US-036: Approve Or Reject Reconciliations

Status: MVP
Role: Manager / Admin

As a Manager, I want to approve or reject pending count reconciliations so that
stock corrections remain reviewed and accountable.

Acceptance Criteria:

- Manager/Admin users can approve pending reconciliations.
- Manager/Admin users can reject pending reconciliations.
- Staff users cannot approve their own submitted count.
- Approved reconciliations update location-specific quantity and create append-only Adjusted movement history.
- Rejected reconciliations do not change quantity and do not create stock adjustment movements.
- Pending, approved, and rejected reconciliation records persist across refresh and local demo restart.

## Open Story Decisions

The following decisions affect acceptance criteria and should be resolved before implementation or explicitly handled as assumptions:

1. Exact yellow threshold calculation.
2. Whether stock can go negative.
3. Whether Admins can delete movement history.
4. Whether Managers can delete inventory items.
5. Whether items with movement history are deactivated instead of deleted.
6. Whether waste and spoilage are separate reasons.
7. Whether toast notifications appear on dashboard load.
8. Which graph or visual summaries are required for MVP.
9. Whether multiple units per item are required in MVP.
