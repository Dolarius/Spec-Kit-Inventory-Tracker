# Inventory Tracker - Domain Model

## Document Purpose

This document defines the core business concepts used by the restaurant Inventory Tracker. It exists so product, business, and implementation documents use the same language.

This is a business-level domain model, not a database schema. It does not prescribe tables, fields, foreign keys, API routes, or component structure.

## Domain Summary

The Inventory Tracker helps a restaurant with two operating locations understand what inventory it has, what needs attention, and why stock quantities changed.

The central concept is the Inventory Item. Each item has a unit of measure and a low-stock threshold, while current quantity and stock status are tracked per Restaurant Location. Quantity changes are explained through Stock Movements. Users perform those movements according to their role.

## Core Domain Concepts

### Restaurant Location

A Restaurant Location represents a physical stock area using the inventory tracker.

For the second major amendment, the MVP supports two restaurant locations:

- Main Kitchen
- Patio Bar

Notes:

- Inventory quantities and stock status are location-specific.
- Multi-tenant support is still out of scope.
- Production multi-site infrastructure is still out of scope.

### Inventory Item

An Inventory Item is anything the restaurant wants to track in stock.

This can include ingredients, raw materials, consumables, beverages, cleaning supplies, packaging, or products sold directly to customers.

Examples:

- Tomatoes
- Mozzarella
- Flour
- Olive oil
- Chicken breast
- Bottled water
- Beer bottles
- Takeout boxes
- Cleaning spray

Business meaning:

- Inventory Items are the main things staff view, update, and monitor.
- Each Inventory Item should be recognizable to restaurant staff.
- An Inventory Item may become low, near-low, or normal at each location based on that location's current quantity and the item's threshold.

### Location Inventory

Location Inventory is the quantity of one Inventory Item at one Restaurant Location.

Business meaning:

- The same item can exist in Main Kitchen and Patio Bar with different quantities.
- Stock status is calculated from the location-specific quantity.
- Reorder attention can be reviewed for one location or across all locations.
- Location Inventory should not change silently; any quantity change still needs Stock Movement history.

### Item Category

An Item Category groups Inventory Items by business meaning.

Example categories:

- Ingredient
- Raw material
- Consumable
- Beverage
- Product for sale
- Cleaning supply

Business meaning:

- Categories help users scan inventory more easily.
- Categories may support dashboard summaries or filtering.
- Categories should use restaurant-friendly wording, not technical labels.

### Unit Of Measure

A Unit Of Measure describes how an Inventory Item quantity is counted.

Examples:

- kg
- grams
- liters
- bottles
- pieces
- cases
- heads

Business meaning:

- Staff need to understand what a quantity means.
- The MVP should support one main unit per item.
- Multiple-unit conversion is an open question, not an MVP requirement.

Example:

- Eggs may be counted as pieces, even if staff sometimes think in trays.
- Beer may be counted as bottles, even if ordered by case.

### Stock Quantity

Stock Quantity is the current amount of an Inventory Item available at a specific Restaurant Location.

Business meaning:

- This is the number staff and managers look at to understand current stock at Main Kitchen, Patio Bar, or both.
- Stock Quantity should not change silently.
- Stock Quantity should be explainable through Stock Movements.

Example:

- Main Kitchen tomatoes: 8 kg
- Patio Bar bottled water: 32 bottles
- Main Kitchen takeout boxes: 80 pieces

### Inventory State Snapshot

An Inventory State Snapshot is the current local/demo record of the MVP's
inventory state.

Business meaning:

- It represents the Inventory Items, Restaurant Locations, location-specific
  quantities, active or inactive item state, Stock Movement history,
  submitted physical counts, and pending/approved/rejected reconciliations
  available during MVP review.
- It should survive page refreshes and local development server restarts.
- It is a local/demo concept, not a production database model.
- Restoring it must not change the business meaning of Stock Movements,
  append-only history, item deactivation, negative-stock blocking, role-aware
  behavior, stock status, or toast behavior.

### Low-Stock Threshold

A Low-Stock Threshold is the quantity at or below which an Inventory Item needs urgent attention.

Business meaning:

- Each Inventory Item should be able to have its own threshold.
- Different items need different thresholds because restaurant usage patterns differ.
- Items at or below threshold should be treated as red.

Example:

- Tomatoes threshold: 10 kg
- Flour threshold: 15 kg
- Takeout boxes threshold: 100 pieces

### Stock Status

Stock Status describes whether an Inventory Item is currently normal, near low stock, or low stock.

Expected statuses:

- Normal
- Warning / Yellow
- Low / Red

Business meaning:

- Normal means the item does not currently need attention.
- Yellow means the item is close to its low-stock threshold and should be watched.
- Red means the item is at or below its low-stock threshold and needs urgent attention.

Open question:

- The exact calculation for yellow status is not final. A possible assumption is that yellow means the item is within 20% above the low-stock threshold.

### Stock Movement

A Stock Movement is a recorded explanation for a change in location-specific Stock Quantity.

Business meaning:

- Every stock quantity change should create a Stock Movement for the affected location.
- Stock Movements are the main source of accountability.
- A Stock Movement should explain what changed, where it changed, why it changed, who changed it, and when.

Examples:

- Received 5 kg tomatoes
- Used 2 liters olive oil
- Wasted 1 kg lettuce
- Adjusted flour from physical count
- Sold 6 bottles of water

### Stock Transfer

A Stock Transfer moves quantity for the same Inventory Item from one Restaurant Location to another.

Business meaning:

- Transfers are allowed for Manager and Admin users.
- A transfer decreases the source location and increases the destination location.
- Negative stock is blocked at the source location.
- A transfer creates two append-only Stock Movement entries, one for the source and one for the destination.
- The two movement entries should be visibly linked as one transfer.

### Physical Count

A Physical Count is an end-of-day count submitted by Staff for an item at a specific location.

Business meaning:

- The submitted count records what Staff physically observed.
- Submitting a count does not immediately change stock quantity.
- If the physical count differs from expected stock, the system creates a pending reconciliation.
- Physical counts support accountability without giving Staff unilateral correction approval.

### Reconciliation

A Reconciliation is the Manager/Admin review of a submitted Physical Count discrepancy.

Business meaning:

- Pending reconciliations can be approved or rejected by Manager/Admin users.
- Staff users must not approve their own submitted count.
- Approved reconciliations create an append-only Adjusted movement and update location-specific quantity.
- Rejected reconciliations do not change stock quantity and do not create stock adjustment movements.

### Movement Reason

A Movement Reason explains why a Stock Movement happened.

Expected MVP reasons:

- Received
- Used
- Sold
- Wasted
- Adjusted
- Returned to stock

Business meaning:

- Reasons help managers and owners understand whether stock changed because of normal operations, sales, waste, delivery, or correction.
- Waste should be distinguishable from normal usage.
- Adjustments should be used when the system count does not match the physical count.

Open question:

- Waste and spoilage may need to be separate reasons later.

### Stock Correction

A Stock Correction is a type of Stock Movement used when the real physical quantity does not match the system quantity.

Business meaning:

- Corrections are expected in restaurant inventory.
- Corrections must include an explanation.
- Corrections should be added as new movements rather than silently editing old history.

Example:

- System says 10 kg flour, physical count is 7 kg, user records an adjustment with reason "physical count after morning prep."

### Movement History

Movement History is the chronological list of Stock Movements for an Inventory Item or for the whole restaurant inventory.

Business meaning:

- Movement History answers why a quantity changed.
- Owners and Managers use it to investigate questionable numbers.
- Staff should not be able to delete Movement History.

Typical history entry should communicate:

- Item
- Quantity change
- Reason
- Responsible user
- Time of change
- Optional note

### User

A User is a person who uses the inventory tracker.

Examples:

- Restaurant owner
- Manager
- Kitchen staff
- Purchasing person

Business meaning:

- Users perform inventory actions.
- Users are associated with roles.
- Stock changes should show which user was responsible.

### Role

A Role describes the kind of access and responsibility a User has in the inventory workflow.

Expected MVP roles:

- Owner / Admin
- Manager
- Staff
- Purchasing

Business meaning:

- Admin has broad system rights.
- Manager oversees inventory and daily operations.
- Staff can view inventory and record stock updates.
- Purchasing can review items needing reorder attention.

Open question:

- The exact permission matrix is not final.

### Dashboard Summary

A Dashboard Summary is a high-level view of inventory status.

Business meaning:

- The dashboard should help the Owner or Manager quickly answer: what needs attention right now?
- It should emphasize low-stock and near-low-stock items.
- It may include recent stock movements and basic graphs.

Possible dashboard information:

- Count of red items
- Count of yellow items
- Recent stock movements
- Inventory status by category
- Most-used or frequently changed items, if available

### Toast Notification

A Toast Notification is a temporary in-app message shown when stock status needs attention.

Business meaning:

- Yellow toast means an item became close to threshold.
- Red toast means an item became at or below threshold.
- Red should feel more urgent than yellow.
- Toasts should not repeat constantly for unchanged items.

Open question:

- It is not final whether toasts appear only after stock updates or also when the dashboard opens with existing yellow/red items.

### Reorder Attention

Reorder Attention means an item may need to be purchased or restocked soon.

Business meaning:

- Red items need urgent reorder attention.
- Yellow items may need upcoming reorder attention.
- Purchasing users and Managers use this concept to prepare ordering decisions.

This does not mean the MVP includes supplier purchase orders or automated ordering.

## Relationships Between Concepts

- A Restaurant Location has many Inventory Items.
- An Inventory Item belongs to one Item Category.
- An Inventory Item has one primary Unit Of Measure in the MVP.
- An Inventory Item has a current Stock Quantity.
- An Inventory Item may have a Low-Stock Threshold.
- An Inventory Item has a Stock Status based on current quantity and threshold.
- An Inventory Item has many Stock Movements over time.
- A Stock Movement changes the Stock Quantity of one Inventory Item.
- A Stock Movement has one Movement Reason.
- A Stock Movement is performed by one User.
- A User has one or more Roles, depending on how detailed role handling becomes.
- A Role influences which actions a User can perform.
- Dashboard Summary uses Inventory Items and Stock Movements to show operational status.
- Toast Notifications may be triggered when an Inventory Item changes to yellow or red status.

## Conceptual Lifecycle Examples

### Inventory Item Lifecycle

1. Item is added to the catalog.
2. Item receives a current quantity and unit.
3. Item receives a low-stock threshold.
4. Item quantity changes through Stock Movements.
5. Item may become yellow or red based on quantity.
6. Item may later be edited, deactivated, or possibly deleted depending on business rules.

### Stock Movement Lifecycle

1. User chooses an item.
2. User records an increase or decrease.
3. User selects a Movement Reason.
4. User may add a short note.
5. System updates the current quantity.
6. System adds the movement to Movement History.
7. System may update stock status and show a toast notification.

### Low-Stock Status Lifecycle

1. Item starts in normal status.
2. Quantity decreases through use, sale, waste, or adjustment.
3. Item may become yellow when close to threshold.
4. Item becomes red when at or below threshold.
5. Item returns to normal or yellow when stock is received or corrected upward.

## Terms To Avoid Or Clarify

### Product

The word Product can mean a saleable item, but restaurant inventory also includes ingredients and consumables. Use Inventory Item unless specifically referring to something sold directly to customers.

### Adjustment

Adjustment should mean a correction to match reality, not normal usage or waste.

### Low Stock

Low Stock should generally mean red status: current quantity at or below threshold.

### Near Low Stock

Near Low Stock should generally mean yellow status: current quantity close to threshold, with the exact calculation still unresolved.

### Deletion

Deletion needs careful handling because the business wants accountability. Items or history may need to be deactivated or corrected instead of deleted.

## Open Domain Questions

1. Can one Inventory Item support multiple units of measure?
2. Should certain Inventory Items be marked as critical?
3. Should waste and spoilage be separate Movement Reasons?
4. Can Admins delete Movement History?
5. Should Managers be able to delete Inventory Items?
6. Should items with history be deactivated instead of deleted?
7. Can stock quantity go below zero?
8. Should toast notifications be considered part of the domain or only a user-interface behavior?
9. Should Reorder Attention become its own concept later if purchasing workflows are added?
