# Inventory Tracker - Functional Requirements

## Document Purpose

This document defines the functional requirements for the restaurant Inventory Tracker MVP. It describes what the system must allow users to do and what behavior the system must provide.

This document is not a technical implementation plan. It does not prescribe database schema, API routes, frontend component structure, styling framework, or infrastructure.

## Requirement Status Definitions

- Required: Must be included in the MVP.
- Assumption: Included as a reasonable interpretation of current business material, but may need confirmation.
- Deferred: Not required for the MVP, but may be considered later.
- Needs Decision: Important behavior that is not yet finalized.

## Inventory Item Management

### FR-001: Create Inventory Item

Status: Required

The system must allow an Admin or Manager to create an Inventory Item.

The item should include enough information for staff to recognize and track it, including:

- Item name
- Item category
- Unit of measure
- Current stock quantity
- Low-stock threshold

### FR-002: View Inventory Items

Status: Required

The system must allow users to view the list of Inventory Items.

The list should show the information needed to understand current stock status, including:

- Item name
- Category
- Current quantity
- Unit of measure
- Low-stock threshold
- Stock status

### FR-003: Edit Inventory Item

Status: Required

The system must allow Admins and Managers to edit Inventory Item details.

Editable details may include item name, category, unit of measure, and low-stock threshold.

### FR-004: Delete Or Deactivate Inventory Item

Status: Needs Decision

The system must define what happens when a user wants to remove an Inventory Item.

Current business preference: items with movement history should not be casually deleted. Deactivation or hiding may be safer than deletion.

### FR-005: Categorize Inventory Items

Status: Required

The system must allow each Inventory Item to be assigned to a category such as ingredient, raw material, consumable, beverage, or product for sale.

### FR-006: Use One Primary Unit Per Item

Status: Assumption

The MVP should allow one primary unit of measure per Inventory Item.

Multiple-unit conversion, such as cases to bottles or trays to pieces, is not required for the MVP unless later decided.

## Stock Quantity Management

### FR-007: View Current Stock Quantity

Status: Required

The system must show the current stock quantity for each Inventory Item.

### FR-008: Increase Stock Quantity

Status: Required

The system must allow authorized users to increase the stock quantity of an Inventory Item.

Typical reason: stock was received or returned to inventory.

### FR-009: Decrease Stock Quantity

Status: Required

The system must allow authorized users to decrease the stock quantity of an Inventory Item.

Typical reasons: stock was used, sold, wasted, spoiled, damaged, or corrected downward.

### FR-010: Prevent Silent Quantity Changes

Status: Required

The system must not allow stock quantity to change without creating a Stock Movement record.

### FR-011: Require Reason For Quantity Change

Status: Required

The system must require a Movement Reason whenever stock quantity changes.

### FR-012: Require Responsible User For Quantity Change

Status: Required

The system must associate every stock quantity change with the responsible User.

### FR-013: Handle Stock Corrections

Status: Required

The system must allow users to correct stock quantity when the physical count does not match the system count.

Corrections must include a reason or note explaining why the correction was made.

### FR-014: Handle Negative Stock

Status: Needs Decision

The system must define whether stock quantity can go below zero.

Current business preference: probably prevent negative stock, but some situations may require a warning rather than a hard block.

## Stock Movement History

### FR-015: Create Movement History Entry

Status: Required

The system must create a Movement History entry for every stock quantity change.

### FR-016: Show Movement History Per Item

Status: Required

The system must allow users to view Movement History for a specific Inventory Item.

### FR-017: Show Recent Movement History

Status: Required

The system must allow Managers and Owners to view recent Stock Movements across inventory.

### FR-018: Movement History Details

Status: Required

Each Movement History entry must show:

- Inventory Item
- Quantity change
- Movement Reason
- Responsible User
- Time of change
- Optional note, if provided

### FR-019: Restrict Staff From Deleting Movement History

Status: Required

The system must prevent Staff users from deleting Movement History.

### FR-020: Correct History Through New Movements

Status: Assumption

The system should handle corrections by creating new Stock Movement entries rather than silently editing or deleting past entries.

### FR-021: Admin Ability To Delete Movement History

Status: Needs Decision

The system must define whether Admin users can delete Movement History.

Current business concern: Admins need broad rights, but movement history must remain trustworthy.

## Movement Reasons

### FR-022: Support Received Reason

Status: Required

The system must support Received as a Movement Reason.

### FR-023: Support Used Reason

Status: Required

The system must support Used as a Movement Reason.

### FR-024: Support Sold Reason

Status: Required

The system must support Sold as a Movement Reason.

### FR-025: Support Wasted Reason

Status: Required

The system must support Wasted as a Movement Reason.

### FR-026: Support Adjusted Reason

Status: Required

The system must support Adjusted as a Movement Reason.

### FR-027: Support Returned To Stock Reason

Status: Assumption

The system should support Returned To Stock as a Movement Reason.

### FR-028: Separate Waste And Spoilage

Status: Needs Decision

The system must decide whether waste and spoilage are separate Movement Reasons or grouped together.

## Stock Status And Thresholds

### FR-029: Set Low-Stock Threshold

Status: Required

The system must allow each Inventory Item to have a low-stock threshold.

### FR-030: Calculate Red Status

Status: Required

The system must classify an Inventory Item as red when its current quantity is at or below its low-stock threshold.

### FR-031: Calculate Yellow Status

Status: Required

The system must classify an Inventory Item as yellow when its current quantity is close to its low-stock threshold but not yet red.

### FR-032: Define Yellow Calculation

Status: Needs Decision

The exact calculation for yellow status must be defined.

Current possible assumption: yellow means the current quantity is within 20% above the low-stock threshold.

### FR-033: Show Normal Status

Status: Required

The system must classify an Inventory Item as normal when it is neither yellow nor red.

### FR-034: Visually Distinguish Stock Status

Status: Required

The system must visually distinguish normal, yellow, and red stock states.

### FR-035: Prioritize Red Over Yellow

Status: Required

When an item qualifies as red, the system must show it as red rather than yellow.

### FR-036: Make Low-Stock Items Easy To Find

Status: Required

The system must make red and yellow Inventory Items easy to find from the inventory list or dashboard.

## Notifications

### FR-037: Show Yellow Toast Notification

Status: Required

The system must show an in-app toast notification when a stock change causes an Inventory Item to become yellow.

### FR-038: Show Red Toast Notification

Status: Required

The system must show an in-app toast notification when a stock change causes an Inventory Item to become red.

### FR-039: Include Item Name In Toast

Status: Required

Toast notifications must include the Inventory Item name.

### FR-040: Explain Toast Reason

Status: Required

Toast notifications must explain why the item needs attention, such as close to threshold or at/below threshold.

### FR-041: Avoid Repeating Toasts Constantly

Status: Required

The system must avoid repeatedly showing the same toast for an unchanged item.

### FR-042: Toasts On Dashboard Load

Status: Needs Decision

The system must define whether yellow/red toast notifications appear only after stock changes or also when opening the dashboard with existing yellow/red items.

## Dashboard And Visibility

### FR-043: Provide Dashboard

Status: Required

The system must provide a dashboard for quick inventory status review.

### FR-044: Show Red Items On Dashboard

Status: Required

The dashboard must show items that are at or below their low-stock threshold.

### FR-045: Show Yellow Items On Dashboard

Status: Required

The dashboard must show items that are close to their low-stock threshold.

### FR-046: Show Recent Stock Movements On Dashboard

Status: Required

The dashboard must show recent Stock Movements or recent inventory activity.

### FR-047: Show Basic Inventory Summary

Status: Required

The dashboard must provide a basic summary of inventory status, such as counts of red and yellow items.

### FR-048: Include Graphs Or Visual Summaries

Status: Assumption

The dashboard should include simple graphs or visual summaries if they help users understand inventory status.

### FR-049: Define Graph Types

Status: Needs Decision

The exact graph types are not final.

Possible graph ideas include:

- Items by stock status
- Items by category
- Recent movements by reason
- Most frequently changed items

## Role-Based Behavior

### FR-050: Support Admin Role

Status: Required

The system must support an Admin role with broad control over the inventory system.

### FR-051: Support Manager Role

Status: Required

The system must support a Manager role for day-to-day inventory oversight.

### FR-052: Support Staff Role

Status: Required

The system must support a Staff role for viewing inventory and recording stock updates.

### FR-053: Support Purchasing Role

Status: Required

The system must support a Purchasing role for viewing reorder needs.

### FR-054: Restrict Staff Deletion Rights

Status: Required

The system must prevent Staff users from deleting Inventory Items or Movement History.

### FR-055: Allow Staff To Record Stock Updates

Status: Required

The system must allow Staff users to record stock updates.

### FR-056: Allow Managers To Manage Inventory Items

Status: Required

The system must allow Managers to create and edit Inventory Items.

### FR-057: Define Manager Delete Rights

Status: Needs Decision

The system must define whether Managers can delete Inventory Items.

### FR-058: Allow Purchasing To View Reorder Needs

Status: Required

The system must allow Purchasing users to view yellow and red items for reorder attention.

### FR-059: Define Full Permission Matrix

Status: Needs Decision

The detailed permission matrix for all roles must be finalized before implementation.

## Restaurant Workflow Support

### FR-060: Support Morning Stock Review

Status: Required

The system must support a Manager or kitchen lead reviewing inventory before service.

### FR-061: Support Receiving Deliveries Without Purchase Orders

Status: Required

The system must allow users to record received stock without requiring purchase orders.

### FR-062: Support Practical Batch Updates

Status: Assumption

The system should allow stock updates that happen after prep, after service, or at end of day, not only immediate per-use updates.

### FR-063: Support Waste Recording

Status: Required

The system must allow users to record waste or spoilage as a stock decrease with an appropriate reason.

### FR-064: Support End-Of-Day Review

Status: Required

The system must support review of recent changes and reorder needs near the end of the day.

## Search, Filtering, And Review

### FR-065: Filter Or Identify Items By Status

Status: Required

The system must allow users to identify items by stock status, especially yellow and red.

### FR-066: Filter Or Group Items By Category

Status: Assumption

The system should allow users to filter or group items by category.

### FR-067: Review Reorder Attention Items

Status: Required

The system must provide a way for Managers or Purchasing users to review items needing reorder attention.

## MVP Exclusions

### FR-068: Barcode Scanning Not Required

Status: Deferred

The system does not need barcode scanning in the MVP.

### FR-069: POS Integration Not Required

Status: Deferred

The system does not need point-of-sale integration in the MVP.

### FR-070: Accounting Integration Not Required

Status: Deferred

The system does not need accounting integration in the MVP.

### FR-071: Supplier Purchase Orders Not Required

Status: Deferred

The system does not need supplier purchase order workflows in the MVP.

### FR-072: Multi-Location Inventory Not Required

Status: Superseded by second major amendment

The original MVP did not require multi-location inventory. The second major
amendment now requires two local/demo locations: Main Kitchen and Patio Bar.

### FR-073: Recipe Costing Not Required

Status: Deferred

The system does not need recipe costing in the MVP.

### FR-074: Expiration Tracking Not Required

Status: Deferred

The system does not need expiration tracking in the MVP.

### FR-075: Dedicated Mobile App Not Required

Status: Deferred

The system does not need a dedicated mobile app in the MVP.

## Local Demo Persistence

### FR-076: Persist MVP Inventory State Locally

Status: Required

The system must preserve MVP inventory state between page refreshes and local development server restarts.

Preserved state must include:

- Inventory Items
- Current stock quantities
- Active or inactive item state
- Item creation, editing, removal, deactivation, or hiding changes
- Stock Movement history
- Restaurant Locations
- Location-specific quantities
- Stock transfer history
- Submitted physical counts
- Pending, approved, and rejected reconciliations

### FR-077: Preserve Movement History Append-Only Behavior During Persistence

Status: Required

Persisted movement history must remain append-only. Reloading or restarting the local demo must not remove, rewrite, or silently collapse prior Stock Movement entries.

### FR-078: Preserve Business Rules After Reload

Status: Required

After persisted state is restored, the system must continue to enforce the same business rules for negative stock blocking, item deletion or deactivation, role-aware behavior, stock status calculation, and toast behavior.

### FR-079: Keep Persistence Local To The Demo

Status: Required

Persistence must remain local to the MVP demo. The system must not require an external database, ORM, real authentication, separate backend service, POS integration, accounting integration, supplier integration, automated reordering, or barcode scanning to preserve MVP inventory state.

## Multi-Location Amendment

### FR-080: Support Two Restaurant Locations

Status: Required

The system must support Main Kitchen and Patio Bar as the two MVP restaurant locations.

### FR-081: Track Quantities Per Location

Status: Required

Inventory quantities must be location-specific. The same Inventory Item may have different quantities at Main Kitchen and Patio Bar.

### FR-082: Calculate Stock Status Per Location

Status: Required

Red, yellow, and normal stock status must be calculated from the location-specific quantity and the item's low-stock threshold.

### FR-083: Show Reorder Attention Per Location And Across All Locations

Status: Required

Purchasing users and Managers must be able to review reorder attention for each location and across all locations.

### FR-084: Transfer Stock Between Locations

Status: Required

Manager and Admin users must be able to transfer stock from one location to another.

### FR-085: Transfer Creates Linked Movements

Status: Required

A transfer must decrease the source location, increase the destination location, and create two visibly linked append-only Stock Movement entries.

### FR-086: Block Negative Source Stock For Transfers

Status: Required

The system must block transfers that would make the source location quantity negative.

### FR-087: Submit End-Of-Day Physical Counts

Status: Required

Staff users must be able to submit end-of-day physical counts for an item at a specific location.

### FR-088: Physical Counts Do Not Immediately Change Quantity

Status: Required

Submitting a physical count must not immediately change the location-specific stock quantity.

### FR-089: Create Pending Reconciliations For Count Differences

Status: Required

If a physical count differs from expected stock, the system must create a pending reconciliation adjustment.

### FR-090: Approve Or Reject Reconciliations

Status: Required

Manager and Admin users must be able to approve or reject pending reconciliations.

### FR-091: Prevent Staff Self-Approval

Status: Required

Staff users must not approve their own submitted physical count.

### FR-092: Approved Reconciliations Adjust Stock With Movement History

Status: Required

Approved reconciliations must update the location-specific quantity and create append-only Adjusted movement history.

### FR-093: Rejected Reconciliations Do Not Adjust Stock

Status: Required

Rejected reconciliations must not change quantity and must not create stock adjustment movements.

## Highest-Priority Open Functional Decisions

The following decisions should be resolved before implementation or explicitly handled as assumptions:

1. Exact yellow stock calculation.
2. Whether stock can go negative.
3. Whether Admins can delete Movement History.
4. Whether Managers can delete Inventory Items.
5. Whether items with history should be deactivated instead of deleted.
6. Whether waste and spoilage are separate Movement Reasons.
7. Whether toast notifications appear on dashboard load.
8. Which graphs or visual summaries are required for MVP.
9. Whether multiple units per item are required.
