# Quickstart: Manual Validation Guide

This guide is for owner-led manual QA of the Restaurant Inventory Tracker MVP. Automated tests are intentionally not part of the default MVP workflow.

The 2026-07-09 persistence amendment adds local/demo state preservation across
page refreshes and local development server restarts. Manual QA should confirm
that persisted state remains aligned with the same movement history, item
lifecycle, role, stock status, and toast rules.

The 2026-07-10 second major amendment adds Main Kitchen and Patio Bar,
location-specific quantities/status, transfers, physical count submissions,
and reconciliation review. Manual QA should confirm these workflows remain
local/demo only and persist through refresh/restart.

## Prerequisites

- Node/npm dependencies installed for the repo.
- Current feature artifacts reviewed:
  - `specs/001-restaurant-inventory-tracker/spec.md`
  - `specs/001-restaurant-inventory-tracker/plan.md`
  - `specs/001-restaurant-inventory-tracker/data-model.md`
  - `specs/001-restaurant-inventory-tracker/contracts/ui-contracts.md`
- If validating persistence after previous manual runs, note that existing
  local/demo inventory state may already reflect earlier owner changes.

## Run Locally

```bash
npm run dev
```

Open the local URL printed by Next.js, usually `http://localhost:3000`.

## Implementation Verification

The implementation phase uses compile/lint checks only, not automated test suites:

```bash
npm run lint
npm run build
```

The owner remains responsible for the manual scenarios below.

## Manual Scenario 1: First-Screen Inventory Visibility

1. Open the app.
2. Confirm the first screen is the usable inventory tracker experience.
3. Verify the dashboard or first-view summary shows red items, yellow items, recent movement activity, and overall stock attention.
4. Verify the inventory list shows location, item name, category, quantity, unit, low-stock threshold, and stock status.

**Expected**: Red/yellow items can be identified from the first screen or inventory list in under 30 seconds.

## Manual Scenario 2: Stock Status Rules

1. Find or create an item with quantity at or below its low-stock threshold.
2. Confirm it appears red.
3. Find or create an item above threshold but within 20% of the threshold.
4. Confirm it appears yellow.
5. Find or create an item above the 20% warning range.
6. Confirm it appears normal.

**Expected**: Red takes priority, yellow uses the 20% rule, and normal applies only outside both attention states.

## Manual Scenario 3: Stock Update And Movement History

1. Choose a known item.
2. Record a Received or Returned to stock movement.
3. Confirm quantity increases.
4. Record a Used, Sold, or Wasted movement.
5. Confirm quantity decreases.
6. Open movement history for the item.

**Expected**: Each successful stock update creates one movement showing item, quantity change, reason, responsible user, time, and optional note.

## Manual Scenario 4: Negative Stock Blocking

1. Choose an item with a small quantity.
2. Attempt a decrease larger than the current quantity.

**Expected**: The update is blocked, a clear message explains negative stock is not allowed, quantity remains unchanged, and no movement is created.

## Manual Scenario 5: Correction Movement

1. Choose an item whose physical count should differ from the displayed count.
2. Record an Adjusted movement with a note.
3. Review item movement history.

**Expected**: The current quantity changes, the correction appears as a new movement, and prior movement history remains intact.

## Manual Scenario 6: Item Catalog Management

1. Switch to Manager or Admin role.
2. Create a new item with name, category, unit, quantity, and threshold.
3. Edit the item's name, category, unit, or threshold.
4. Remove an item with no movement history.
5. Remove an item with movement history.

**Expected**: Authorized create/edit actions work; no-history item can be deleted; item with history is deactivated or hidden instead of hard-deleted.

## Manual Scenario 7: Role-Aware Controls

1. Switch to Staff role.
2. Confirm Staff can view inventory and record stock updates.
3. Confirm Staff cannot delete inventory items or movement history.
4. Switch to Purchasing role.
5. Confirm Purchasing can review red/yellow reorder attention.
6. Switch to Admin role.
7. Confirm Admin still cannot delete movement history in the MVP.

**Expected**: Controls and available actions match the role contract without requiring real authentication.

## Manual Scenario 8: Toast Notifications

1. Update an item so it moves from normal into yellow.
2. Confirm a yellow toast appears with item name and reason.
3. Update an item so it moves into red.
4. Confirm a red toast appears with item name and reason.
5. Leave an item unchanged in yellow or red.

**Expected**: Toasts appear only after meaningful stock update transitions and do not repeat constantly for unchanged status or dashboard load.

## Manual Scenario 9: Status Chart

1. Review the dashboard visual summary.
2. Compare chart/status counts with the visible inventory list.

**Expected**: The visual summary shows item-location counts by Normal, Yellow, and Red status and helps explain inventory risk without a spreadsheet.

## Manual Scenario 10: Multi-Location Inventory

1. Open the app.
2. Review Main Kitchen inventory.
3. Review Patio Bar inventory.
4. Review all locations together.
5. Find the same item at both locations.

**Expected**: The same item can show different quantities and red/yellow/normal
status per location. Reorder attention can be reviewed for Main Kitchen, Patio
Bar, and all locations.

## Manual Scenario 11: Transfer Stock Between Locations

1. Switch to Manager or Admin role.
2. Choose an item with enough source quantity.
3. Transfer stock from Main Kitchen to Patio Bar or from Patio Bar to Main Kitchen.
4. Review both location quantities.
5. Review recent movement history.
6. Attempt a transfer that would make the source quantity negative.

**Expected**: A successful transfer decreases source quantity, increases
destination quantity, and creates two visibly linked movement entries. A
negative-source transfer is blocked and creates no movements.

## Manual Scenario 12: Physical Counts And Reconciliation

1. Switch to Staff role.
2. Submit an end-of-day physical count for an item and location that differs
   from expected stock.
3. Confirm stock quantity does not immediately change.
4. Switch to Manager or Admin role.
5. Approve one pending reconciliation.
6. Submit or find another pending reconciliation and reject it.
7. Review movement history.

**Expected**: Count differences create pending reconciliations. Approval updates
location-specific quantity and creates one Adjusted movement. Rejection does
not change quantity and does not create an adjustment movement. Staff cannot
approve their own submitted count.

## Manual Scenario 13: Local Demo Persistence

1. Start the app with `npm run dev`.
2. Switch to Manager or Admin role.
3. Create a new item with a recognizable name, quantity, unit, category, and
   low-stock threshold.
4. Record at least one stock movement for that item.
5. Edit the item name, category, unit, or threshold.
6. Remove one item with movement history and confirm it is deactivated or
   hidden rather than hard-deleted.
7. Remove one item without movement history and confirm it is deleted.
8. Refresh the browser page.
9. Confirm the created/edited item, current quantities, item removal outcomes,
   and movement history still reflect the saved changes.
10. Stop the local dev server.
11. Start the app again with `npm run dev`.
12. Open the app and repeat the same checks.

13. Confirm locations, location-specific quantities, transfer movement links,
    physical counts, and reconciliation statuses also survive refresh and local
    dev-server restart.

**Expected**: Inventory items, locations, location-specific quantities,
active/inactive item state, catalog changes, transfer history, movement
history, physical counts, and reconciliations survive one refresh and one local
dev server restart. Restored state does not duplicate movement history and
still enforces negative-stock blocking, item deletion/deactivation rules,
role-aware behavior, stock status logic, and toast behavior.
