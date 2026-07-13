# Inventory Tracker - MVP Definition

## Document Purpose

This document defines the minimum viable product for the restaurant Inventory Tracker application. It describes what the first usable version must include, what it should intentionally exclude, and what business outcomes the MVP should prove.

The MVP is intentionally focused on business value rather than technical implementation. It should help a restaurant move from spreadsheet-based inventory tracking to a simple, accountable inventory workflow.

## MVP Statement

The MVP is now a two-location restaurant inventory tracker that helps staff maintain an item catalog, update stock manually, transfer stock between Main Kitchen and Patio Bar, submit end-of-day physical counts, record every approved quantity change with a reason and user, see current stock levels per location, and identify items that need reordering.

The first version should be manual but accountable. It does not need automation, integrations, forecasting, or advanced restaurant operations. It needs to make inventory easier to understand and harder to change without explanation.

## MVP Goal

The MVP should prove that a restaurant can replace its basic inventory spreadsheet for daily stock tracking and get better visibility into low-stock items and stock movement history.

The restaurant should be able to answer practical operational questions such as:

- What do we currently have in stock at Main Kitchen and Patio Bar?
- Which items are running low at each location?
- What changed since the last inventory check?
- Who changed a quantity?
- Why was stock increased or decreased?
- Which items may need to be reordered soon?

## Must-Have Workflows

The MVP must support the core workflows needed for basic restaurant inventory tracking.

### Manage Inventory Items

Users must be able to create and maintain an item catalog for ingredients, raw materials, consumables, and products for sale. Each item should have enough information for staff to recognize it, understand its unit of measure, and know when it is considered low stock.

### Set Current Stock Quantity

Users must be able to enter and view the current stock quantity for each item. The system should make the current quantity easy to see because this is the main replacement for spreadsheet-based tracking.

Quantities are now location-specific for Main Kitchen and Patio Bar.

### Set Low-Stock Threshold

Users must be able to define a low-stock threshold for each item. When the current quantity reaches or falls below that threshold, the item should be visible as needing attention.

### Receive Stock

Users must be able to increase stock when new items are received. This may represent supplier delivery, restocking, or items being added back into inventory.

### Decrease Stock

Users must be able to decrease stock when items are used, sold, wasted, spoiled, damaged, or manually corrected.

### Transfer Stock Between Locations

Manager and Admin users must be able to move stock from Main Kitchen to Patio
Bar or from Patio Bar to Main Kitchen. Transfers must create linked movement
history for both locations and must not make the source location negative.

### Submit And Reconcile End-Of-Day Counts

Staff users must be able to submit end-of-day physical counts per item and
location. Count differences create pending reconciliations. Manager/Admin users
can approve or reject pending reconciliations, and approved reconciliations
create adjustment movement history.

### Record Stock Change Reason

Every stock change must include a reason. The restaurant should never see inventory quantities change without an explanation.

### View Movement History

Users must be able to view movement history for inventory items. The history should show what changed, when it changed, who changed it, and why it changed.

### View Low-Stock Items

Users must be able to see which items are low or need reorder attention. This should help the restaurant prevent stockouts before they disrupt service.

### See Responsible User

The system must show who made each stock change. Accountability is one of the main business goals of the MVP.

## Must-Have Features

The MVP should include the following business-facing features:

1. Item catalog
2. Item categories such as ingredients, beverages, consumables, and products for sale
3. Units of measure such as kilograms, grams, liters, bottles, pieces, and cases
4. Current stock level per item per location
5. Low-stock threshold per item
6. Manual stock adjustment
7. Stock movement log
8. Movement reasons
9. User role labels
10. Low-stock view
11. Basic dashboard summary

The feature set should stay simple. The value of the MVP comes from trustworthy inventory visibility and movement accountability, not from advanced automation.

## Out Of Scope For MVP

The following capabilities are intentionally excluded from the MVP:

1. Barcode scanning
2. Point-of-sale integration
3. Accounting integration
4. Supplier purchase orders
5. Automated reordering
6. AI demand forecasting
7. Multi-tenant or production multi-site infrastructure
8. Recipe costing
9. Expiration tracking
10. Batch or lot tracking
11. Dedicated mobile app
12. Offline mode
13. Automated supplier ordering
14. Production approval workflows beyond local/demo count reconciliation

These features may be useful later, but they should not be required to prove the first version. The MVP should work without external integrations.

## Local Demo Persistence In MVP

The MVP should preserve inventory changes between page refreshes and local
development server restarts so the demo behaves more like a usable daily
tracker.

This persistence is limited to local/demo state. It should preserve inventory
items, locations, location-specific quantities, active or inactive item state,
catalog changes, transfer history, stock movement history, submitted physical
counts, and pending/approved/rejected reconciliations.

This amendment does not make production database persistence, external
services, or advanced integrations part of the MVP.

## User Roles In MVP

The MVP should support the following role concepts:

### Owner / Admin

The Owner or Admin is responsible for managing the inventory system, users, product settings, and overall visibility. This role should have the most control.

### Manager

The Manager is responsible for day-to-day inventory oversight. This role should be able to review low-stock items, inspect movement history, and understand operational issues.

### Staff

Staff members may update stock when items are received, used, wasted, sold, or corrected. Staff actions should be visible in movement history.

### Purchasing

The Purchasing role reviews items that need reorder attention. In a small restaurant, this may be the same person as the Owner or Manager.

For the MVP, permissions should stay simple. The app should recognize these roles in the business workflow, but detailed permission rules can be refined later unless needed for the first implementation.

## Inventory Actions In MVP

The MVP should support a small set of understandable inventory actions. These actions should appear in movement history so managers can understand why quantities changed.

### Received

Used when stock is added because items were delivered, restocked, or otherwise added to inventory.

### Used

Used when ingredients, raw materials, or consumables are consumed during restaurant operations.

### Sold

Used when products for sale are sold and should be removed from inventory.

### Wasted

Used when items are lost due to waste, spoilage, damage, preparation error, or other loss.

### Adjusted

Used when a quantity is corrected manually because the system count does not match reality.

### Returned To Stock

Used when items are added back into inventory after being removed or set aside.

The action list should be simple enough for restaurant staff to understand without training. If staff cannot quickly choose the right reason, the movement history will become less useful.

## Success Criteria

The MVP is successful if it enables a restaurant to manage basic inventory without relying on a spreadsheet for day-to-day tracking.

Specific success criteria:

1. Staff can enter and maintain inventory items without using a spreadsheet.
2. Staff can update stock quantities and provide a reason for each change.
3. A manager can see which items are at or below their low-stock threshold per location.
4. A manager can trace stock changes by item, date, user, action, and reason.
5. The system prevents unexplained quantity changes.
6. The system helps the restaurant avoid running out of critical ingredients or consumables.
7. The restaurant can understand current inventory status from the app without needing to inspect a separate spreadsheet.
8. Inventory changes remain available after refreshing the app or restarting the local demo.
9. A Manager/Admin can transfer stock between Main Kitchen and Patio Bar with linked movement history.
10. Staff can submit end-of-day counts, and Manager/Admin users can approve or reject reconciliation adjustments.

## Assumptions

The MVP is based on the following assumptions:

1. The amended MVP supports two local/demo restaurant locations: Main Kitchen and Patio Bar.
2. Manual inventory updates are acceptable for the MVP.
3. Users are willing to enter stock changes from a web app.
4. The app does not need to connect to POS, supplier, or accounting systems in the first version.
5. The restaurant values accountability and low-stock visibility more than automation in version 1.
6. A small restaurant may have one person filling multiple roles.
7. Inventory can be useful even if it is not yet connected to recipes, sales data, or supplier purchase orders.
8. Local/demo persistence is enough for the amendment; production database persistence is still not required.

## Deferred Questions

The following questions do not need to be fully resolved before defining the MVP, but they should be answered before or during detailed implementation planning:

1. Should the app support multiple units for the same item, such as case, bottle, kilogram, and gram?
2. Should stock ever be allowed to go negative?
3. Should manual adjustments require manager approval, or is a required reason enough for version 1?
4. Should waste and spoilage be separate movement reasons?
5. Should low-stock thresholds be static, or should they consider expected usage by day or week?
6. Should prepared food items be tracked separately from raw ingredients?
7. Should the app provide exportable reports for accounting or management review?
8. Should staff be able to edit or delete past stock movements, or should corrections always be added as new movements?
9. Should the system track cost per item in the MVP, or only quantity?
10. Should the MVP include notification behavior for low-stock items, or is a visible low-stock view enough?

## MVP Boundary

The MVP should remain focused on one question: can the restaurant manage inventory more reliably than it can with spreadsheets?

If a feature does not help staff maintain an item catalog, record stock changes, view current quantities, understand movement history, or identify low-stock items, it should probably wait until after the MVP.
