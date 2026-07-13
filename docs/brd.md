# Inventory Tracker - Business Requirements Document

## 1. Purpose

This document defines the business requirements for a restaurant inventory tracker. It explains what the business needs the product to support, why those needs matter, and what outcomes the MVP must enable.

This document is business-first. It does not define database structure, API routes, UI component architecture, infrastructure, or implementation details.

## 2. Business Context

The restaurant currently relies on spreadsheets to track inventory. The spreadsheet is difficult to trust because staff can overwrite quantities without explanation, low-stock items are easy to miss, and there is no reliable movement history.

The business needs a simple web-based inventory system that helps staff maintain stock information, helps managers prevent stockouts, and helps the owner understand why inventory changed.

The amended MVP should support two local/demo restaurant locations, Main Kitchen and Patio Bar, and should be useful without point-of-sale integration, accounting integration, supplier purchasing workflows, production multi-site infrastructure, or barcode scanning.

## 3. Business Objectives

The Inventory Tracker should help the restaurant:

1. Replace day-to-day spreadsheet inventory tracking.
2. Make current stock levels easier to understand.
3. Prevent stockouts by making low-stock items visible before they affect service.
4. Improve accountability for stock changes.
5. Help managers and purchasing staff decide what needs reorder attention.
6. Keep the first version simple enough for restaurant staff to use during normal operations.
7. Make inventory status understandable from a dashboard or list view without requiring spreadsheet review.

## 4. Stakeholders And Users

### Owner / Admin

The Owner or Admin needs full visibility and broad control over the inventory system. This user wants trustworthy inventory numbers, accountability for stock changes, and the ability to manage inventory records and users.

### Manager

The Manager needs to review inventory status, check low-stock items, update or correct stock, and understand recent changes. This user is responsible for keeping daily operations running without surprise stockouts.

### Staff

Staff need to update stock quickly when items are received, used, wasted, sold, returned to stock, or corrected. Staff should be able to use the system without understanding technical inventory terminology.

### Purchasing

The Purchasing user needs to see what items need reorder attention. In a small restaurant, this may be the same person as the Owner or Manager.

## 5. Business Scope

### In Scope

The MVP is expected to include:

1. Two local/demo restaurant locations: Main Kitchen and Patio Bar
2. Inventory item catalog
3. Location-specific stock quantities
4. Item categories
5. Units of measure
6. Low-stock thresholds
7. Yellow warning state for near-threshold items
8. Red warning state for items at or below threshold
9. Manual stock updates
10. Movement history
11. Movement reasons
12. User accountability for stock changes
13. Basic dashboard
14. Basic graph or visual summary, if useful for understanding inventory status
15. In-app toast notifications for yellow and red warning events
16. Low-stock review for managers or purchasing users
17. Basic role expectations for Admin, Manager, Staff, and Purchasing users

### Out Of Scope

The MVP is not expected to include:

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

## 6. Business Workflows

### Inventory Setup

Managers or Admins create inventory items with enough information for staff to recognize the item, understand its category and unit, see its current quantity per location, and know when it is considered low stock.

The item catalog should support restaurant inventory such as ingredients, raw materials, consumables, and products for sale.

### Daily Stock Review

Before service, a Manager or kitchen lead reviews current stock and checks which items need attention. Critical items should be easy to identify before lunch or dinner service begins.

The dashboard or inventory list should make urgent and near-urgent stock issues visible without requiring spreadsheet-style filtering.

### Receiving Stock

When deliveries arrive or stock is added, a user records the received quantity. The stock quantity increases, and the system records who made the change, when it happened, and why it happened.

Purchase orders are not required in the MVP. The business only needs to record that stock was received.

### Using Or Selling Stock

When ingredients are used during prep or service, or products are sold, a user records a stock decrease with a reason. The system should allow staff to record practical inventory decreases without requiring too much detail.

Some stock updates may happen in batches, such as after prep or at the end of the day.

### Waste Or Spoilage

When items are wasted, spoiled, damaged, prepared incorrectly, or otherwise unusable, staff should record the loss separately from normal usage. Waste matters to the owner because it helps explain losses and operational problems.

### Stock Correction

When the physical count does not match the system count, a user records a correction with a reason. Corrections should explain why the change was made.

The preferred business expectation is that corrections are added as new movement records instead of silently editing past history.

### Low-Stock Review

Managers or Purchasing users review items that need reorder attention. Red items are urgent because they are at or below their low-stock threshold. Yellow items are warning items because they are close to the threshold.

The exact definition of yellow is not final and should be refined in business rules.

### Movement History Review

Managers and Owners review stock movement history when they need to understand why a quantity changed. Movement history should show the item, quantity change, responsible user, action or reason, and time of change.

Movement history should not be easy for lower-level users to erase.

## 7. Business Requirements

BRD-001: The system must allow restaurant inventory items to be created and maintained.

BRD-002: The system must show the current quantity for each inventory item.

BRD-003: The system must allow each inventory item to have a low-stock threshold.

BRD-004: The system must visually distinguish normal, near-threshold, and at-or-below-threshold inventory states.

BRD-005: Near-threshold items should appear yellow.

BRD-006: Items at or below their low-stock threshold should appear red.

BRD-007: The system must allow users to record stock increases and stock decreases.

BRD-008: Every stock change must include a reason or action type.

BRD-009: Every stock change must record the responsible user.

BRD-010: The system must provide movement history for each inventory item.

BRD-011: Staff should not be able to delete movement history.

BRD-012: Admins should have full access to read, create, edit, and delete system records, subject to audit and history rules.

BRD-013: Managers should be able to create and edit inventory information, but deletion rights may be restricted.

BRD-014: Staff should be able to view inventory and record stock updates, but not delete items or history.

BRD-015: Purchasing users should be able to view items that need reorder attention.

BRD-016: The dashboard must show items needing attention.

BRD-017: The dashboard should include basic visual summaries or graphs if they help users understand inventory status.

BRD-018: The system should show toast notifications when items become yellow or red due to stock changes.

BRD-019: Toast notifications should not repeat constantly for unchanged items.

BRD-020: The system should support restaurant inventory categories such as ingredients, consumables, raw materials, and products for sale.

BRD-021: The system should support units of measure such as kilograms, grams, liters, bottles, pieces, cases, and heads.

BRD-022: Waste or spoilage should be distinguishable from normal usage.

BRD-023: Stock corrections should require an explanation.

BRD-024: The system should help users identify what needs attention before service begins.

BRD-025: The amended MVP should support Main Kitchen and Patio Bar as two local/demo restaurant locations.

## 8. Reporting And Visibility Needs

The MVP should provide simple visibility rather than advanced reporting.

The business needs to see:

1. Current stock levels by location
2. Items at or below threshold
3. Items near threshold
4. Recent stock movements
5. Who changed stock
6. Why stock changed
7. Basic inventory status summaries by category or alert status, if useful

Graphs are considered useful if they make the stock situation easier to understand. They should not make the MVP overly complex.

## 9. Business Rules To Refine Later

The following rules require more precise definition before or during implementation planning:

1. What exactly counts as near threshold for yellow status?
2. Are items exactly at the low-stock threshold red?
3. Can stock ever go negative?
4. Can Admins delete movement history, or should all history be immutable?
5. Should Managers be able to delete inventory items?
6. Should items with movement history be deactivated instead of deleted?
7. Should waste and spoilage be separate reasons?
8. Should multiple units per item be supported, such as tray and pieces for eggs?
9. Should certain critical items receive stronger alerts?
10. Should low-stock toast notifications appear only after stock updates or also when opening the dashboard?
11. Should the system track cost per item in the MVP?
12. Should low-stock thresholds be static or based on expected usage?

## 10. Success Criteria

The MVP is successful if:

1. Staff can manage daily inventory without relying on the spreadsheet.
2. Managers can quickly identify low-stock and near-low-stock items.
3. The Owner can review who changed stock and why.
4. Stock changes are no longer unexplained.
5. The restaurant can prepare for service with fewer surprise stockouts.
6. Staff can record stock changes quickly enough that they are willing to use the system during normal operations.
7. The system provides enough accountability that the Owner trusts it more than the current spreadsheet.

## 11. Source Context

This BRD is informed by the following project documents and source materials:

- Product Brief
- MVP Definition
- Rough Notes
- Owner Email
- Slack Notes
- Current Spreadsheet Notes
- Fake Jira Tickets
- Daily Restaurant Workflow Notes
- Example Inventory List
