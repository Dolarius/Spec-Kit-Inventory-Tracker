# Inventory Tracker - Business Rules Catalog

## Document Purpose

This document catalogs the business rules for the restaurant Inventory Tracker MVP. It translates the product brief, MVP definition, BRD, and messy source material into specific rules the product should follow.

This document is still business-facing. It does not define database design, API routes, code structure, or implementation details.

## Rule Status Definitions

- Confirmed: Strongly supported by the current source material and should be treated as part of the MVP.
- Assumption: Reasonable interpretation of the source material, but not explicitly finalized.
- Needs Decision: Important rule that remains unresolved and should be decided before or during implementation planning.
- Future: Useful rule, but not required for the MVP.

## Inventory Item Rules

### BRC-001: Inventory Items Must Be Trackable

Status: Confirmed

The system must allow the restaurant to track inventory items such as ingredients, raw materials, consumables, and products for sale.

Business reason: The restaurant needs to replace spreadsheet-based inventory tracking with a clearer item catalog.

### BRC-002: Each Item Must Have A Recognizable Name

Status: Confirmed

Each inventory item must have a name that restaurant staff can recognize.

Business reason: Staff need to find and update items quickly during daily operations.

### BRC-003: Each Item Should Have A Category

Status: Confirmed

Each inventory item should belong to a category such as ingredient, raw material, consumable, beverage, or product for sale.

Business reason: Categories help staff and managers understand inventory status and may support dashboard summaries.

### BRC-004: Each Item Must Have A Current Quantity

Status: Confirmed

Each inventory item must show its current stock quantity.

Business reason: Current stock quantity is the main replacement for the restaurant's spreadsheet inventory count.

### BRC-005: Each Item Must Have A Unit Of Measure

Status: Confirmed

Each item must have a unit of measure such as kilograms, grams, liters, bottles, pieces, cases, or heads.

Business reason: Restaurant inventory uses different units, and staff need to understand what each quantity means.

### BRC-006: Multiple Units For One Item Are Not Required In MVP

Status: Assumption

The MVP may store one primary unit per item rather than supporting unit conversion between cases, bottles, trays, pieces, kilograms, and grams.

Business reason: Multiple units are useful, but they add complexity. Source material identifies this as an open question rather than a must-have.

### BRC-007: Items With History Should Not Be Casually Deleted

Status: Assumption

If an inventory item has movement history, the preferred behavior is to prevent casual deletion and use deactivation or hiding instead.

Business reason: The owner cares about accountability and does not want history to disappear.

## Stock Quantity Rules

### BRC-008: Stock Quantity Must Change Only Through A Recorded Action

Status: Confirmed

Inventory quantity should not change silently. Every increase or decrease must be tied to a recorded stock action.

Business reason: The restaurant does not trust the current spreadsheet because quantities can change without explanation.

### BRC-009: Stock Increases Must Be Recorded As Movements

Status: Confirmed

When stock is received or returned to inventory, the quantity increase must create a movement history entry.

Business reason: The business needs to know when stock was added and who added it.

### BRC-010: Stock Decreases Must Be Recorded As Movements

Status: Confirmed

When stock is used, sold, wasted, spoiled, damaged, or corrected downward, the quantity decrease must create a movement history entry.

Business reason: The business needs to understand why stock went down.

### BRC-011: Stock Corrections Must Have A Reason

Status: Confirmed

If the system count does not match the physical count, the correction must include a reason.

Business reason: Corrections are common in restaurant inventory, but unexplained corrections reduce trust.

### BRC-012: Negative Stock Behavior Is Not Final

Status: Needs Decision

The business has not decided whether stock may go below zero. The current preference is probably to prevent negative stock, but some notes suggest a warning may be better in edge cases.

Business reason: Physical counts can be wrong, but allowing negative stock may hide operational issues.

### BRC-013: Quantity Updates Should Be Fast Enough For Staff

Status: Confirmed

Stock update actions should not require excessive detail from staff.

Business reason: Kitchen and restaurant staff may avoid the system if updates are too slow during service.

## Movement History Rules

### BRC-014: Every Stock Change Must Create Movement History

Status: Confirmed

Every stock change must create a movement history record.

Business reason: Movement history is central to accountability and is one of the biggest gaps in the spreadsheet process.

### BRC-015: Movement History Must Show The Responsible User

Status: Confirmed

Each movement record must show who made the stock change.

Business reason: The owner wants to know who changed stock when numbers look wrong.

### BRC-016: Movement History Must Show The Reason Or Action Type

Status: Confirmed

Each movement record must show why the stock changed, using an action type or reason.

Business reason: Stock changes need business context, not just a new number.

### BRC-017: Movement History Must Show Timing

Status: Confirmed

Each movement record must show when the stock change happened.

Business reason: Managers and owners need to understand inventory changes during the flow of a restaurant day.

### BRC-018: Staff Must Not Delete Movement History

Status: Confirmed

Staff users must not be able to delete movement history.

Business reason: Staff deletion rights would undermine accountability.

### BRC-019: Corrections Should Be New Movements Instead Of Edited History

Status: Assumption

When a past quantity appears wrong, the preferred behavior is to add a new correction movement instead of editing or deleting the old movement.

Business reason: This preserves an explainable history while still allowing the business to fix stock counts.

### BRC-020: Admin Deletion Of Movement History Is Not Final

Status: Needs Decision

It is not yet decided whether Admin users can delete movement history. Admins are expected to have broad rights, but audit/history rules may still restrict them.

Business reason: Admins need control, but the business also wants movement history to remain trustworthy.

## Movement Reason Rules

### BRC-021: Received Must Be A Supported Movement Reason

Status: Confirmed

The system must support a received movement reason for stock added through deliveries, restocking, or other incoming inventory.

Business reason: Receiving stock is a daily restaurant inventory workflow.

### BRC-022: Used Must Be A Supported Movement Reason

Status: Confirmed

The system must support a used movement reason for ingredients or consumables consumed during prep or service.

Business reason: The restaurant needs to reduce inventory when items are used in operations.

### BRC-023: Sold Must Be A Supported Movement Reason

Status: Confirmed

The system must support a sold movement reason for products sold directly to customers.

Business reason: Products for sale, such as drinks, need to decrease when sold.

### BRC-024: Wasted Must Be A Supported Movement Reason

Status: Confirmed

The system must support a wasted movement reason for spoiled, damaged, prepared incorrectly, or unusable items.

Business reason: Waste is different from normal usage and matters to the owner.

### BRC-025: Adjusted Must Be A Supported Movement Reason

Status: Confirmed

The system must support an adjusted movement reason for manual corrections.

Business reason: Physical counts may not match system counts, and corrections need to be explainable.

### BRC-026: Returned To Stock Should Be A Supported Movement Reason

Status: Assumption

The system should support a returned-to-stock reason when items are added back into inventory after being removed or set aside.

Business reason: This was included in MVP notes, but may be less common than received, used, wasted, sold, and adjusted.

### BRC-027: Waste And Spoilage May Need Separate Reasons

Status: Needs Decision

The business has not decided whether waste and spoilage should be separate movement reasons or grouped together.

Business reason: Separate reasons may help reporting, but too many options may slow staff down.

## Low-Stock Rules

### BRC-028: Each Item Must Support A Low-Stock Threshold

Status: Confirmed

Each inventory item must be able to have a low-stock threshold.

Business reason: The restaurant needs to identify items that require reorder attention.

### BRC-029: Items At Or Below Threshold Are Red

Status: Confirmed

Items with current quantity at or below the low-stock threshold should be shown as red.

Business reason: Red represents urgent reorder attention or an active low-stock problem.

### BRC-030: Items Near Threshold Are Yellow

Status: Confirmed

Items close to the low-stock threshold should be shown as yellow.

Business reason: Yellow gives staff and managers advance warning before an item becomes urgent.

### BRC-031: Exact Yellow Calculation Is Not Final

Status: Needs Decision

The exact rule for yellow status is not final. A possible rule is that yellow means current quantity is within 20% above the threshold.

Business reason: The source material mentions 20% as an idea, but not a final decision.

### BRC-032: Red Is More Urgent Than Yellow

Status: Confirmed

Red stock status must be visually and operationally more urgent than yellow stock status.

Business reason: Staff and managers need to distinguish items that are already a problem from items that are approaching a problem.

### BRC-033: Low-Stock Items Must Be Easy To Find

Status: Confirmed

Users must be able to quickly find items that are red or yellow.

Business reason: Low-stock visibility is one of the main reasons the restaurant wants the app.

### BRC-034: Critical Item Behavior Is Not Final

Status: Needs Decision

The business has not decided whether certain items should be marked as critical and shown more prominently than other items.

Business reason: Some ingredients and consumables affect service more quickly than others.

## Notification Rules

### BRC-035: Yellow Status May Trigger A Toast Notification

Status: Confirmed

When an item becomes yellow because of a stock change, the system should show a yellow toast notification.

Business reason: Managers and staff should notice warning-level stock changes when they happen.

### BRC-036: Red Status May Trigger A Toast Notification

Status: Confirmed

When an item becomes red because of a stock change, the system should show a red toast notification.

Business reason: Urgent stock issues should not be missed.

### BRC-037: Red Toasts Should Feel More Urgent Than Yellow Toasts

Status: Confirmed

Red toast notifications should be more urgent than yellow toast notifications.

Business reason: Red means the item is at or below threshold, while yellow is only a warning.

### BRC-038: Toast Notifications Should Not Repeat Constantly

Status: Confirmed

Toast notifications should not repeatedly appear for the same unchanged item.

Business reason: Too many repeated alerts would annoy users and reduce trust in the warning system.

### BRC-039: Dashboard-Load Toast Behavior Is Not Final

Status: Needs Decision

It is not decided whether toast notifications should appear only after stock updates or also when users open the dashboard and existing items are already yellow or red.

Business reason: Showing alerts on dashboard load may help visibility, but could create repeated notification noise.

## Role And Permission Rules

### BRC-040: Admins Have Broad System Rights

Status: Confirmed

Admin users should have broad rights to view, create, edit, and delete system records, subject to audit and movement history constraints.

Business reason: The owner or admin needs control over the system.

### BRC-041: Managers Can Manage Inventory Information

Status: Confirmed

Managers should be able to create and edit inventory information and review stock movement history.

Business reason: Managers run day-to-day operations and need practical inventory control.

### BRC-042: Manager Deletion Rights Are Not Final

Status: Needs Decision

It is not decided whether Managers can delete inventory items.

Business reason: Managers may need control, but deletion could remove important context.

### BRC-043: Staff Can View Inventory And Record Stock Updates

Status: Confirmed

Staff users should be able to view inventory and record stock updates.

Business reason: Staff are often the people who know when items are received, used, wasted, sold, or corrected.

### BRC-044: Staff Cannot Delete Items Or History

Status: Confirmed

Staff users should not be able to delete inventory items or movement history.

Business reason: The business wants accountability and does not want lower roles removing important records.

### BRC-045: Purchasing Can View Reorder Needs

Status: Confirmed

Purchasing users should be able to view items that need reorder attention.

Business reason: Purchasing needs visibility into yellow and red items to prepare orders.

### BRC-046: Detailed Permission Matrix Is Not Final

Status: Needs Decision

The exact permission matrix for each role is not final.

Business reason: Role expectations are clear enough for MVP direction, but detailed permissions should be refined before implementation.

## Dashboard And Reporting Rules

### BRC-047: Dashboard Must Show Items Needing Attention

Status: Confirmed

The dashboard must show items that need attention, especially yellow and red items.

Business reason: The owner and manager need to understand what requires action quickly.

### BRC-048: Dashboard Should Show Recent Stock Changes

Status: Confirmed

The dashboard should show recent stock movements or recent inventory activity.

Business reason: Recent changes help managers understand what happened during the day.

### BRC-049: Dashboard May Include Graphs

Status: Confirmed

The dashboard may include graphs or visual summaries if they help users understand inventory status.

Business reason: The source material asks for graphs to better visualize inventory, but the MVP should not become too complex.

### BRC-050: Graph Scope Is Not Final

Status: Needs Decision

The exact graph types are not final. Possible summaries include items by category, items by status, recent movements, or most-used items.

Business reason: Graphs are desired, but not yet fully specified.

## Restaurant Workflow Rules

### BRC-051: Morning Review Must Be Supported

Status: Confirmed

The system should support the manager or kitchen lead reviewing stock before service begins.

Business reason: The restaurant wants to identify stock problems before lunch or dinner service, not during service.

### BRC-052: Delivery Receiving Must Be Supported Without Purchase Orders

Status: Confirmed

The MVP must allow received stock to be recorded without requiring a purchase order workflow.

Business reason: Supplier purchase orders are out of scope, but receiving stock is still required.

### BRC-053: Batch Updates Should Be Acceptable

Status: Assumption

The system should allow practical stock updates that may happen after prep or at the end of the day, rather than requiring every tiny usage event immediately.

Business reason: Restaurant staff may not update every small usage during service.

### BRC-054: End-Of-Day Review Should Be Supported

Status: Confirmed

The system should support a manager reviewing recent changes and reorder needs near the end of the day.

Business reason: End-of-day review helps prepare for the next service period or purchasing cycle.

## Future Or Out-Of-Scope Rules

### BRC-055: Barcode Scanning Is Future Scope

Status: Future

Barcode scanning is not required for the MVP.

Business reason: It may be useful later, but the first version should stay simple.

### BRC-056: POS Integration Is Future Scope

Status: Future

Point-of-sale integration is not required for the MVP.

Business reason: Manual inventory tracking must be useful before external integrations are added.

### BRC-057: Supplier Purchase Orders Are Future Scope

Status: Future

Supplier purchase orders are not required for the MVP.

Business reason: The first version should support receiving stock without full purchasing workflows.

### BRC-058: Recipe Costing Is Future Scope

Status: Future

Recipe costing is not required for the MVP.

Business reason: Recipe costing adds complexity and is not needed to replace spreadsheet inventory tracking.

### BRC-059: Multi-Location Inventory Is Future Scope

Status: Superseded by second major amendment

The original MVP supported one restaurant location only. The second major
amendment now requires Main Kitchen and Patio Bar as local/demo inventory
locations.

Business reason: The experiment is now testing how the project absorbs a larger
domain-model and workflow change after the initial MVP and persistence
amendment.

## Local Demo Persistence Rules

### BRC-060: Inventory State Should Survive Local Demo Restarts

Status: Confirmed

Inventory state should remain available after a user refreshes the app or
restarts the local development demo.

Business reason: A tracker that loses changes after refresh or restart is less
useful for owner review and daily workflow validation.

### BRC-061: Local Persistence Must Preserve Catalog State

Status: Confirmed

Local demo persistence must preserve inventory items, locations,
location-specific quantities, active or inactive state, item create, edit,
remove, deactivate, or hide changes, transfers, movement history, submitted
physical counts, and pending/approved/rejected reconciliations.

Business reason: Catalog changes are part of the restaurant's operational
inventory state and should not disappear during demo review.

### BRC-062: Local Persistence Must Preserve Movement History

Status: Confirmed

Local demo persistence must preserve Stock Movement history without allowing
past movements to be deleted, rewritten, or silently collapsed.

Business reason: Movement history is the accountability record, so persistence
must strengthen trust rather than weaken it.

### BRC-063: Local Persistence Must Not Change Core Business Rules

Status: Confirmed

After persisted state is restored, the same rules must still apply for
negative stock blocking, item deletion or deactivation, append-only movement
history, role-aware behavior, stock status, and toast behavior.

Business reason: Persistence should only make demo state durable; it should not
change how restaurant inventory decisions work.

## Multi-Location Rules

### BRC-065: Quantities Are Location-Specific

Status: Confirmed

Each Inventory Item must track quantity separately for Main Kitchen and Patio
Bar.

Business reason: The same item can be healthy in one operating area and low in
another.

### BRC-066: Stock Status Is Location-Specific

Status: Confirmed

Red, yellow, and normal status must be calculated per location using the
location-specific quantity and the item's threshold.

Business reason: Reorder and restocking decisions depend on where the shortage
exists.

### BRC-067: Reorder Attention Can Be Reviewed Per Location Or Across All Locations

Status: Confirmed

Purchasing and Manager users should be able to review reorder attention for
Main Kitchen, Patio Bar, or both locations.

Business reason: Purchasing may need an overall view, while operations may need
location-specific restocking.

### BRC-068: Transfers Require Manager Or Admin Role

Status: Confirmed

Only Manager and Admin users can transfer stock between locations.

Business reason: Transfers affect two stock records at once and need stronger
accountability than a simple count submission.

### BRC-069: Transfers Create Linked Movement History

Status: Confirmed

Every transfer must create one source movement and one destination movement
that are visibly linked as the same transfer.

Business reason: Movement history must explain both sides of the stock move.

### BRC-070: Transfers Cannot Make Source Stock Negative

Status: Confirmed

The system must block any transfer that would make the source location's
quantity negative.

Business reason: Negative source stock hides operational errors.

### BRC-071: Staff Can Submit Physical Counts

Status: Confirmed

Staff users can submit end-of-day physical counts for an item at a specific
location.

Business reason: Staff often perform the actual count, but the count should not
automatically rewrite system stock.

### BRC-072: Count Differences Create Pending Reconciliations

Status: Confirmed

When a submitted physical count differs from expected stock, the system creates
a pending reconciliation instead of immediately changing quantity.

Business reason: Discrepancies require review while still capturing the
observed count.

### BRC-073: Staff Must Not Approve Their Own Count

Status: Confirmed

Staff users must not approve their own submitted physical count.

Business reason: The review step is meant to preserve accountability.

### BRC-074: Approved Reconciliations Create Adjustment Movements

Status: Confirmed

Approved reconciliations update the location-specific quantity and create a new
append-only Adjusted movement.

Business reason: Corrections remain explainable through movement history.

### BRC-075: Rejected Reconciliations Do Not Change Quantity

Status: Confirmed

Rejected reconciliations do not change stock and do not create stock adjustment
movements.

Business reason: Rejection records the review decision without inventing a
quantity change.

### BRC-064: Persistence Remains Local Demo Scope

Status: Confirmed

The MVP may use local/demo persistence, but external databases, ORMs, real
authentication, separate backend services, POS/accounting/supplier
integrations, automated reordering, and barcode scanning remain out of scope.

Business reason: The amendment improves demo usefulness while preserving the
MVP's technical restraint.

## Highest-Priority Open Decisions

The following decisions should be resolved before detailed implementation:

1. Exact yellow threshold calculation.
2. Whether stock can go negative.
3. Whether Admins can delete movement history.
4. Whether Managers can delete inventory items.
5. Whether items with movement history should be deactivated instead of deleted.
6. Whether stock status toasts appear only after stock changes or also on dashboard load.
7. Whether multiple units per item are required in MVP.
8. Whether waste and spoilage are separate reasons.
