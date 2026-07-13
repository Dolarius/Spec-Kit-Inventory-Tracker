# Inventory Tracker - Product Brief

## Document Purpose

This Product Brief defines the initial business direction for the Inventory Tracker application. It is intended to act as an early source of truth for future product, business requirements, MVP, and technical specification work.

This document focuses on business intent, user needs, product boundaries, and early assumptions. It does not define detailed implementation, database structure, or UI design.

## Product Summary

Inventory Tracker is a web application for restaurant businesses that need a more reliable way to manage food, beverages, consumables, ingredients, and saleable products.

The application helps restaurant teams understand what inventory they have, when stock changes, who made each change, and when items need to be reordered. The first version should replace spreadsheet-based tracking with a simple operational system focused on accountability and preventing stockouts.

## Target Business

The initial target customer is a restaurant operating from a single location.

The restaurant uses inventory in day-to-day operations and needs to track items such as ingredients, raw materials, consumables, and products for sale. The business may currently rely on spreadsheets, manual notes, or informal staff communication to manage stock.

## Problems To Solve

The restaurant has three main problems:

1. Staff do not reliably know when items need to be reordered.
2. The business has no trustworthy movement history showing why stock changed.
3. Inventory tracking depends on spreadsheets, which are easy to forget, overwrite, duplicate, or misread.

These problems create operational risk. The restaurant may run out of ingredients, lose accountability for waste or adjustments, and spend unnecessary time reconciling inventory manually.

## Business Goals

The product should help the restaurant:

1. Prevent stockouts by making low-stock items visible before they affect service.
2. Improve accountability by recording inventory movements and showing who made each change.
3. Reduce dependence on spreadsheets for day-to-day inventory tracking.
4. Make stock levels easier for owners, managers, and staff to understand.
5. Create a clear foundation for future purchasing, reporting, and operational planning.

## Primary Users

### Owner / Admin

The owner or admin manages the inventory system, users, products, business settings, and permissions. This role needs visibility into stock levels, movement history, and operational risks.

### Manager

The manager oversees day-to-day restaurant operations. This role needs to review low-stock items, monitor staff activity, approve or investigate adjustments, and make sure stock is available for service.

### Warehouse / Stock Staff

Stock staff receive inventory, update quantities, move items, and perform counts. In a restaurant context, this may be a stockroom worker, kitchen staff member, or person responsible for inventory checks.

### Sales / Operations Staff

Sales or operations staff need to see whether products or ingredients are available. They may consume, reserve, or update stock depending on the restaurant workflow.

### Purchasing Person

The purchasing person reviews low-stock items and decides what needs to be reordered. In smaller restaurants, this may be the owner or manager rather than a dedicated role.

## Inventory Types

The application should support restaurant inventory such as:

- Ingredients
- Raw materials
- Consumables
- Products for sale
- Prepared or packaged items, if applicable

Examples may include flour, cheese, meat, vegetables, beverages, takeout packaging, cleaning supplies, bottled drinks, and retail food products.

## MVP Scope

The amended MVP should focus on local/demo inventory tracking for Main Kitchen and Patio Bar.

The MVP should include:

1. Product or item catalog
2. Current stock levels per location
3. Basic units of measure
4. Manual stock updates
5. Stock movement history
6. Low-stock thresholds
7. Low-stock alerts or visibility
8. User roles for owner/admin, manager, stock staff, sales/operations staff, and purchasing person
9. Basic accountability for who changed stock and why
10. Simple reporting views for stock levels and movement history

## Out Of Scope For MVP

The MVP should exclude:

1. Barcode scanning
2. Accounting integration
3. Supplier purchase orders
4. AI forecasting
5. Dedicated mobile app
6. Multi-tenant or production multi-site infrastructure
7. Advanced batch, lot, or expiration tracking
8. Recipe costing
9. Point-of-sale integration
10. Automated supplier ordering

These may be considered future enhancements after the core inventory workflow is validated.

## Key Product Principles

### Business Logic First

The application should prioritize correct inventory behavior over visual complexity. The most important requirement is that stock quantities are understandable and explainable.

### Every Stock Change Should Have Context

The business should be able to see why stock changed, who changed it, when it changed, and what the previous and new quantities were.

### Prevent Operational Surprises

The application should help staff notice low stock before it disrupts restaurant service.

### Keep The MVP Simple

The first version should avoid complex restaurant features such as POS integration, recipe costing, automated purchasing, and multi-location logistics. The goal is to prove that the restaurant can manage inventory more reliably than with spreadsheets.

## Early Business Rules

The following early rules should be refined in the Business Rules Catalog:

1. Each inventory item should have a current stock quantity per location.
2. Each inventory item may have a low-stock threshold.
3. Items at or below their low-stock threshold should be visible as needing attention.
4. Every stock quantity change should create a movement history record.
5. Each movement should record the responsible user, timestamp, item, quantity change, and reason.
6. Manual adjustments should require a reason.
7. Staff should not be able to reduce stock below zero unless the business explicitly allows negative stock.
8. In the amended MVP, inventory is tracked for Main Kitchen and Patio Bar.

## Success Criteria

The MVP is successful if a restaurant can:

1. Replace its basic inventory spreadsheet for day-to-day tracking.
2. See current stock levels for important ingredients, consumables, and products.
3. Identify low-stock items before they affect service.
4. Review stock movement history for accountability.
5. Understand who changed inventory and why.

## Assumptions

1. The amended MVP supports two local/demo locations: Main Kitchen and Patio Bar.
2. The restaurant has multiple staff roles, but a small team may assign several roles to the same person.
3. Inventory updates are entered manually in the MVP.
4. The product is web-based and intended to be built with React / Next.js.
5. The MVP does not need external integrations to be useful.

## Open Questions

1. Should the MVP support different units of measure for the same item, such as cases, bottles, kilograms, and grams?
2. Should the system track ingredient usage through recipes, or only manual inventory changes?
3. Should managers approve stock adjustments, or is a required reason enough for the MVP?
4. Should low-stock thresholds be global per item, or should they depend on expected demand by day or week?
5. Should the system track waste, spoilage, and staff meals as separate movement reasons?
6. Should the restaurant need exportable reports for accounting or management review?
