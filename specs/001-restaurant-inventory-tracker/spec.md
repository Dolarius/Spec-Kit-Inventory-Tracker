# Feature Specification: Restaurant Inventory Tracker MVP

**Feature Branch**: `001-restaurant-inventory-tracker`

**Created**: 2026-07-07

**Status**: Draft

**Input**: User description: "Build the Restaurant Inventory Tracker MVP from the business docs as a Spec Kit-driven experiment. The app must help a single-location restaurant manage inventory items, stock quantities, low-stock status, movement history, role-aware behavior, dashboard visibility, and toast notifications while preserving assumptions and open decisions."

## Source Traceability *(mandatory)*

- **Primary source docs**: `docs/spec-kit-implementation-brief.md`,
  `docs/functional-requirements.md`, `docs/business-rules-catalog.md`,
  `docs/domain-model.md`, `docs/brd.md`, `docs/mvp-definition.md`,
  `docs/product-brief.md`, `docs/user-stories.md`.
- **Supporting source docs**: `docs/source-material/rough-notes.md`,
  `docs/source-material/owner-email.md`,
  `docs/source-material/slack-notes.md`,
  `docs/source-material/current-spreadsheet-notes.md`,
  `docs/source-material/fake-jira-tickets.md`,
  `docs/source-material/daily-restaurant-workflow.md`,
  `docs/source-material/example-inventory-list.md`.
- **Conflict handling**: No direct contradiction blocked this specification.
  Where behavior is not finalized, this spec records an assumption or open
  question using the project precedence order: Functional Requirements,
  Business Rules Catalog, Domain Model, BRD, MVP Definition, Product Brief,
  then source material.
- **Traceability notes**:
  - Inventory item catalog maps to FR-001 through FR-006, BRC-001 through
    BRC-007, US-001 through US-004, and the Inventory Item, Item Category,
    Unit Of Measure, and Low-Stock Threshold domain concepts.
  - Stock updates and movement history map to FR-012 through FR-024,
    BRC-008 through BRC-027, US-005 through US-014, and the Stock Movement,
    Movement Reason, Stock Correction, and Movement History domain concepts.
  - Low-stock status and toast notifications map to FR-007 through FR-011 and
    FR-028 through FR-031,
    BRC-028 through BRC-039, US-015 through US-020, and the Stock Status,
    Toast Notification, and Reorder Attention domain concepts.
  - Dashboard, visual summaries, workflow review, and role behavior map to
    FR-002, FR-025 through FR-027, and FR-032,
    BRC-040 through BRC-054, US-021 through US-027,
    and the User, Role, Dashboard Summary, and Reorder Attention concepts.
  - MVP boundaries map to FR-033 through FR-036, BRD out-of-scope items,
    MVP Definition out-of-scope items, Product Brief MVP scope, and US-028
    through US-030.

## Clarifications

### Session 2026-07-07

- Q: How should the MVP handle stock updates that would make quantity negative? -> A: Block stock updates that would make quantity negative.
- Q: How should the MVP handle removing inventory items that have movement history? -> A: Deactivate or hide items with movement history; allow deletion only for items with no history.
- Q: Who can delete movement history in the MVP? -> A: No one can delete movement history in the MVP.
- Q: Which visual summary should the MVP dashboard include? -> A: Items by stock status.
- Q: How should yellow stock status be calculated for the MVP? -> A: Yellow means current quantity is above threshold and within 20% of threshold.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Current Inventory And Attention Status (Priority: P1)

As a restaurant user, I want to see the inventory list and dashboard summary
so that I can quickly understand what the restaurant has in stock and what
needs attention.

**Why this priority**: Current stock visibility and low-stock awareness are the
core replacement for spreadsheet tracking and the fastest path to MVP value.

**Manual Validation**: The owner can open the app, review the dashboard and
inventory list, and confirm that recognizable restaurant items show current
quantity, unit, threshold, category, stock status, and yellow/red attention
states.

**Acceptance Scenarios**:

1. **Given** inventory items with quantities more than 20% above their
   low-stock threshold,
   **When** a user views the inventory list, **Then** those items show normal
   stock status with item name, category, quantity, unit, and threshold.
2. **Given** items at or below their low-stock threshold, **When** a user views
   the dashboard or inventory list, **Then** those items are visually marked
   red and are easy to find.
3. **Given** items above their low-stock threshold and within 20% of that
   threshold, **When** a user views the dashboard or inventory list, **Then**
   those items are visually marked yellow and are distinguishable from red
   items.
4. **Given** a Purchasing user or Manager reviews reorder attention, **When**
   they inspect the low-stock view or dashboard section, **Then** they can tell
   which items are urgent and which are warnings.

---

### User Story 2 - Record Stock Changes With Accountability (Priority: P1)

As a staff member or manager, I want to record received, used, sold, wasted,
returned, or adjusted stock so that quantities stay current and every change
has a reason, user, and time.

**Why this priority**: The main business problem is that spreadsheet quantities
can change without explanation; movement accountability is central to product
trust.

**Manual Validation**: The owner can perform several stock increases and
decreases, then confirm the quantity changes and movement history entries
match the item, reason, user, time, quantity change, and optional note.

**Acceptance Scenarios**:

1. **Given** a user records received stock for an item, **When** the update is
   saved, **Then** the item quantity increases and a Received movement appears
   in movement history.
2. **Given** a user records used, sold, or wasted stock, **When** the update is
   saved, **Then** the item quantity decreases and the selected movement reason
   appears in movement history.
3. **Given** a user corrects a physical count mismatch, **When** the correction
   is saved, **Then** a correction movement is created and prior history is not
   silently erased.
4. **Given** a user attempts any stock quantity change, **When** no movement
   reason is provided, **Then** the change is rejected or cannot be completed.
5. **Given** a movement history entry is created, **When** a user reviews item
   history or recent movements, **Then** the entry shows item, quantity change,
   reason, responsible user, time, and note if provided.
6. **Given** a stock decrease would make an item's quantity negative, **When**
   the user attempts to save it, **Then** the update is blocked with a clear
   message and no movement is created.

---

### User Story 3 - Manage Inventory Item Catalog (Priority: P2)

As a Manager or Admin, I want to create and edit inventory items so that the
restaurant catalog stays accurate as items, thresholds, categories, and units
change.

**Why this priority**: The item catalog is required for stock tracking, but the
app can still demonstrate operational value with seeded items while catalog
management is completed next.

**Manual Validation**: The owner can create a new restaurant inventory item,
edit its key details, and verify that the item appears correctly in the
inventory list and stock-status calculations.

**Acceptance Scenarios**:

1. **Given** a Manager or Admin creates an item with name, category, unit,
   current quantity, and low-stock threshold, **When** the item is saved,
   **Then** it appears in the inventory list with those details.
2. **Given** a Manager or Admin edits an item name, category, unit, or
   low-stock threshold, **When** the change is saved, **Then** the inventory
   list reflects the updated details.
3. **Given** a Staff user views inventory, **When** item-management actions are
   shown, **Then** Staff cannot delete inventory items.
4. **Given** an item has movement history, **When** a user attempts to remove
   it, **Then** the app deactivates or hides the item instead of deleting it so
   movement history remains available.
5. **Given** an item has no movement history, **When** an authorized Manager or
   Admin removes it, **Then** the item can be deleted from the active catalog.

---

### User Story 4 - Review Recent Activity And Operational Summary (Priority: P2)

As a Manager or Owner, I want a dashboard with recent movement activity and a
basic visual summary so that I can understand what changed during the day and
where inventory risk exists.

**Why this priority**: Daily review and end-of-day visibility help the
restaurant prepare for service and trust stock changes without needing a
spreadsheet.

**Manual Validation**: The owner can view the dashboard after sample movements
or manual updates and confirm that recent activity, red/yellow counts, and at
least one useful summary make inventory status easier to understand.

**Acceptance Scenarios**:

1. **Given** movement history exists, **When** a Manager opens the dashboard,
   **Then** recent movements show item name, reason, quantity change, user, and
   time.
2. **Given** red and yellow items exist, **When** a Manager opens the dashboard,
   **Then** the dashboard summarizes the attention state and highlights items
   needing reorder review.
3. **Given** visual summaries are included, **When** a user reviews them,
   **Then** the dashboard shows items by stock status so the user can quickly
   compare normal, yellow, and red inventory counts.

---

### User Story 5 - Use Role-Aware Controls (Priority: P3)

As the Owner, I want the app to reflect Admin, Manager, Staff, and Purchasing
role expectations so that users only see or perform actions appropriate for
their responsibilities.

**Why this priority**: Role expectations are important to accountability, but
full authentication is out of scope for the MVP; role simulation is enough for
first validation.

**Manual Validation**: The owner can switch or simulate roles and confirm that
Admin, Manager, Staff, and Purchasing each see appropriate controls and that
Staff cannot delete inventory items or movement history.

**Acceptance Scenarios**:

1. **Given** the active role is Staff, **When** the user views inventory, **Then**
   they can view items and record stock updates but cannot delete items or
   movement history.
2. **Given** the active role is Manager, **When** the user manages inventory,
   **Then** they can create and edit inventory items and review movement
   history.
3. **Given** the active role is Purchasing, **When** the user reviews reorder
   attention, **Then** they can see yellow and red items without requiring
   purchase order functionality.
4. **Given** the active role is Admin, **When** the user accesses inventory
   controls, **Then** broad control is available but movement history deletion
   is not available in the MVP.

---

### User Story 6 - Receive Meaningful Stock Status Toasts (Priority: P3)

As a user updating stock, I want meaningful yellow or red toast notifications
when an update changes an item into an attention state so that stock risks are
noticed when they happen.

**Why this priority**: Toasts improve awareness, but the app remains useful if
dashboard and list attention states are already visible.

**Manual Validation**: The owner can perform stock updates that move an item
from normal to yellow and from yellow or normal to red, then confirm that a
single meaningful toast appears with the item name and reason.

**Acceptance Scenarios**:

1. **Given** an update causes an item to become yellow, **When** the stock
   change is saved, **Then** a yellow warning toast appears with the item name
   and threshold reason.
2. **Given** an update causes an item to become red, **When** the stock change
   is saved, **Then** a more urgent red toast appears with the item name and
   threshold reason.
3. **Given** an item remains unchanged in yellow or red status, **When** the user
   continues viewing the app, **Then** identical warning toasts do not repeat
   constantly.

### Edge Cases

- A stock decrease would make quantity negative and must be blocked.
- A quantity update is submitted without a movement reason.
- A correction is needed because physical count differs from recorded count.
- A red item also qualifies for yellow by the warning calculation.
- A user tries to remove an inventory item that has movement history.
- A user tries to delete an item that has no movement history.
- A Staff user tries to delete an item or movement history.
- An Admin user tries to delete movement history.
- A stock update changes an item into yellow or red more than once.
- Dashboard-load toast behavior may create repeated notification noise.
- An item uses a unit that staff understand differently from purchasing units.
- Waste and spoilage may need to be separate reasons later.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow users to view an inventory list containing
  item name, category, current quantity, unit of measure, low-stock threshold,
  and stock status.
- **FR-002**: The system MUST provide a dashboard or equivalent first-view
  summary that highlights red items, yellow items, recent movement activity,
  and overall inventory attention status.
- **FR-003**: The system MUST allow Manager and Admin users to create inventory
  items with name, category, unit of measure, current quantity, and low-stock
  threshold.
- **FR-004**: The system MUST allow Manager and Admin users to edit inventory
  item name, category, unit of measure, and low-stock threshold.
- **FR-005**: The system MUST allow authorized Manager and Admin users to delete
  inventory items only when those items have no movement history.
- **FR-006**: The system MUST deactivate or hide inventory items that have
  movement history instead of deleting them.
- **FR-007**: The system MUST classify an item as red when current quantity is
  at or below the item's low-stock threshold.
- **FR-008**: The system MUST classify an item as yellow when current quantity
  is above the low-stock threshold and within 20% of that threshold.
- **FR-009**: The system MUST classify an item as normal when it is neither
  yellow nor red.
- **FR-010**: The system MUST show red status as more urgent than yellow status
  whenever an item qualifies for both.
- **FR-011**: The system MUST make red and yellow items easy to find from the
  dashboard, inventory list, or reorder attention view.
- **FR-012**: The system MUST allow authorized users to increase stock quantity
  with a movement reason such as Received or Returned to stock.
- **FR-013**: The system MUST allow authorized users to decrease stock quantity
  with a movement reason such as Used, Sold, Wasted, or Adjusted.
- **FR-014**: The system MUST require a movement reason for every stock quantity
  change.
- **FR-015**: The system MUST associate every stock quantity change with a
  responsible user.
- **FR-016**: The system MUST create a movement history entry for every stock
  quantity change.
- **FR-017**: Movement history entries MUST show inventory item, quantity
  change, movement reason, responsible user, time of change, and optional note
  when provided.
- **FR-018**: The system MUST allow users to view movement history for a
  specific inventory item.
- **FR-019**: The system MUST allow Managers and Admins to view recent movement
  history across inventory.
- **FR-020**: The system MUST support movement reasons for Received, Used, Sold,
  Wasted, Adjusted, and Returned to stock for MVP demonstration.
- **FR-021**: The system MUST support correction movements when physical count
  differs from recorded quantity.
- **FR-022**: The system MUST preserve correction accountability by adding a new
  movement rather than silently erasing prior history.
- **FR-023**: The system MUST prevent all users, including Admin users, from
  deleting movement history in the MVP.
- **FR-024**: The system MUST block stock updates that would make an item's
  quantity negative and show a clear message explaining that negative stock is
  not allowed.
- **FR-025**: The system MUST prevent Staff users from deleting inventory items
  or movement history.
- **FR-026**: The system MUST represent Admin, Manager, Staff, and Purchasing
  role behavior clearly enough for MVP review.
- **FR-027**: Purchasing users MUST be able to review red and yellow items with
  current quantity, unit, and threshold.
- **FR-028**: The system MUST show a yellow toast when a stock update changes an
  item into yellow status.
- **FR-029**: The system MUST show a red toast when a stock update changes an
  item into red status.
- **FR-030**: Toast notifications MUST include the inventory item name and a
  short reason for the warning or urgent status.
- **FR-031**: The system MUST avoid repeatedly showing the same toast for an
  unchanged item.
- **FR-032**: The system MUST include a basic visual summary of items by stock
  status, showing normal, yellow, and red item counts.
- **FR-033**: The system MUST use restaurant-friendly domain language from the
  business docs, including Inventory Item, Stock Movement, Movement Reason,
  Low-Stock Threshold, Stock Status, and Reorder Attention.
- **FR-034**: The MVP MUST work for one restaurant location without requiring
  barcode scanning, POS integration, accounting integration, supplier purchase
  orders, automated reordering, multi-location inventory, recipe costing,
  expiration tracking, real authentication, or database persistence.
- **FR-035**: The system MUST support practical manual stock updates that may
  occur during prep, after service, at receiving time, or at end-of-day review.
- **FR-036**: The system MUST preserve unresolved business decisions as visible
  assumptions or open questions until the owner finalizes them.

### Key Entities *(include if feature involves data)*

- **Restaurant Location**: The single restaurant location using the inventory
  tracker for MVP scope.
- **Inventory Item**: A trackable restaurant item such as an ingredient,
  consumable, beverage, cleaning supply, packaging item, or product for sale.
  Key business attributes include name, category, unit of measure, current
  quantity, low-stock threshold, stock status, and movement history.
- **Item Category**: A restaurant-friendly grouping such as Ingredient, Raw
  material, Consumable, Beverage, Product for sale, or Cleaning supply.
- **Unit Of Measure**: The primary unit used to count an item in the MVP, such
  as kg, grams, liters, bottles, pieces, cases, or heads.
- **Stock Status**: The item's current attention state: Normal, Yellow warning,
  or Red low stock.
- **Stock Movement**: A recorded explanation for a quantity change, including
  item, quantity change, movement reason, responsible user, time, and optional
  note.
- **Movement Reason**: The business reason for a stock movement, including
  Received, Used, Sold, Wasted, Adjusted, and Returned to stock.
- **User**: A person represented in the inventory workflow as the responsible
  actor for stock movements or catalog actions.
- **Role**: A user's responsibility category: Admin, Manager, Staff, or
  Purchasing.
- **Dashboard Summary**: A high-level view of attention items, status counts,
  recent movement activity, and basic visual summaries.
- **Toast Notification**: A temporary message shown when stock changes create
  yellow or red attention status.
- **Reorder Attention**: The set of yellow and red items that Managers or
  Purchasing users review for restocking decisions.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: During manual review, a restaurant user can identify all red and
  yellow items from the first screen or inventory list in under 30 seconds.
- **SC-002**: During manual review, a user can complete a stock update with a
  reason and responsible user in under 60 seconds for a known item.
- **SC-003**: After any stock update, the owner can find a matching movement
  history entry showing item, quantity change, reason, user, and time.
- **SC-004**: Staff role review confirms Staff can record stock updates but
  cannot delete inventory items or movement history.
- **SC-005**: Manager or Purchasing role review confirms red and yellow reorder
  attention items show quantity, unit, threshold, and urgency level.
- **SC-006**: Manual dashboard review confirms recent activity and at least one
  useful status summary are understandable without opening a spreadsheet.
- **SC-007**: Manual toast review confirms yellow and red toasts appear only
  after meaningful status transitions and do not repeat constantly for unchanged
  items.
- **SC-008**: Owner review confirms the MVP excludes out-of-scope integrations
  and advanced workflows while still supporting day-to-day inventory tracking.

## Assumptions

- The first version supports one restaurant location.
- Mock or local sample data is acceptable for the first MVP review.
- Full authentication is not required; role simulation is acceptable for MVP
  demonstration.
- Each inventory item uses one primary unit of measure in the MVP.
- Yellow status means current quantity is above the low-stock threshold and
  within 20% of that threshold.
- Red status takes priority over yellow status.
- Negative stock is blocked in the MVP.
- Items with movement history are deactivated or hidden rather than deleted.
- Items without movement history may be deleted by authorized Manager or Admin
  users.
- Movement history cannot be deleted by any role in the MVP; correction
  movements are the default way to preserve trust.
- Waste and spoilage are grouped under Wasted for MVP simplicity.
- Toast notifications are triggered after stock update actions only, not on
  dashboard load, to avoid repeated notification noise.
- The MVP dashboard visual summary is items by stock status.
- Manual QA is the default; automated tests are not part of this MVP unless the
  owner explicitly requests them later.

## Open Questions

- Should waste and spoilage become separate movement reasons?
- Should yellow/red toast notifications ever appear on dashboard load?
- Should multiple units per item be supported after MVP?
- Should certain inventory items be marked as critical and shown more
  prominently?
- Should cost per item or exportable reports be included later?
