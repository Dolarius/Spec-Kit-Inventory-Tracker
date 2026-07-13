# Inventory Tracker - Spec Kit Implementation Brief

## Document Purpose

This document tells Spec Kit how to approach implementation of the restaurant Inventory Tracker MVP.

The business and product documents in `/docs` remain the source of truth for what the application must do. This brief adds technical guardrails, library preferences, and code organization expectations so the implementation is clean without replacing the business requirements.

## Source Of Truth

Spec Kit should use the following documents as the primary source of truth:

- `docs/product-brief.md`
- `docs/mvp-definition.md`
- `docs/brd.md`
- `docs/business-rules-catalog.md`
- `docs/domain-model.md`
- `docs/functional-requirements.md`
- `docs/user-stories.md`

Spec Kit should also consider the messy source material as supporting context:

- `docs/source-material/rough-notes.md`
- `docs/source-material/owner-email.md`
- `docs/source-material/slack-notes.md`
- `docs/source-material/current-spreadsheet-notes.md`
- `docs/source-material/fake-jira-tickets.md`
- `docs/source-material/daily-restaurant-workflow.md`
- `docs/source-material/example-inventory-list.md`

If source documents conflict, prefer the more formal documents in this order:

1. Functional Requirements
2. Business Rules Catalog
3. Domain Model
4. BRD
5. MVP Definition
6. Product Brief
7. Source material

Open decisions should be preserved as assumptions or TODOs rather than silently resolved in a way that contradicts the docs.

## Implementation Goal

Build the MVP of a restaurant inventory tracker as a usable web application.

The implementation should focus on the core business value:

- Track restaurant inventory items.
- Show current quantities and units per location.
- Show low-stock status with yellow and red states per location.
- Allow stock updates with reasons.
- Allow Manager/Admin transfers between Main Kitchen and Patio Bar.
- Allow Staff end-of-day physical counts and Manager/Admin reconciliation.
- Create movement history for every stock change.
- Show who changed stock and why.
- Provide a dashboard that highlights items needing attention.
- Support role-aware behavior for Admin, Manager, Staff, and Purchasing users.
- Show toast notifications when items become yellow or red.

## Technical Stack

Use the existing project setup:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- npm

Do not replace the framework or styling approach unless explicitly requested later.

## Library Preferences

Use these libraries unless there is a strong reason not to:

- Charts: `recharts`
- Toast notifications: `sonner`
- Icons: `lucide-react`
- Forms: `react-hook-form`
- Validation: `zod`
- Utility class helpers: `clsx` and/or a local `cn` helper

Use the libraries in a way that supports the MVP without overcomplicating the app.

## Data And Persistence

For the first implementation, mock/local sample data is acceptable as an
initial seed.

Amendment 2026-07-09: the MVP should now persist demo inventory state between
page refreshes and local development server restarts. Use a local JSON file as
the persistence store for this demo requirement.

Persist:

- Inventory items
- Restaurant locations
- Location-specific quantities
- Active/inactive item state
- Item create, edit, remove, deactivate, and hide changes
- Stock transfer history
- Stock movement history
- Submitted physical counts
- Pending, approved, and rejected reconciliations

This is explicitly local/demo persistence, not production database
persistence. The implementation may add a minimal Next.js server-side route or
equivalent server-side function only for reading and writing the local JSON
file.

Do not introduce database, authentication provider, ORM, production backend
persistence, or a backend service separate from the Next.js app unless
explicitly requested later.

The app should still model the business behavior clearly, even with mock data:

- Inventory items should have realistic categories, quantities, units, and thresholds.
- Stock movements should appear as real history entries.
- Location-specific quantities should be realistic for Main Kitchen and Patio Bar.
- Transfer movement pairs should be visibly linked in history.
- Reconciliation approvals should create adjustment movement history; rejections should not.
- Role behavior should be represented clearly enough for MVP demonstration.
- Toast notifications should trigger from meaningful stock status changes.

## Code Organization Expectations

Keep business logic separate from UI wherever practical.

Suggested organization:

- Domain/shared types in a dedicated file or folder.
- Mock inventory data in a dedicated file or folder.
- Stock status calculation in a reusable helper.
- Movement creation/update logic in reusable functions.
- Role/permission logic in a reusable helper or clearly isolated module.
- UI components split into reusable pieces.

Avoid putting all business logic directly inside a single page component.

## Expected UI Areas

The MVP should include the following user-facing areas:

1. Dashboard
2. Inventory item list
3. Low-stock / reorder attention view or dashboard section
4. Stock update flow
5. Stock transfer flow
6. End-of-day count and reconciliation flow
7. Movement history view
8. Item create/edit flow
9. Role-aware controls or role simulation
10. Toast notification behavior for yellow/red transitions
11. Basic chart or visual summary

The app does not need a marketing landing page. The first screen should be the usable inventory tracker experience.

## Dashboard Expectations

The dashboard should help a restaurant user answer:

- What needs attention right now?
- Which items are red at each location?
- Which items are yellow at each location?
- What changed recently?
- Is inventory generally healthy or risky?

The dashboard should prioritize operational clarity over decoration.

Use charts only where they clarify inventory status. Good chart candidates include:

- Items by stock status
- Items by category
- Recent movements by reason

## Inventory List Expectations

The inventory list should show practical restaurant inventory information:

- Location
- Item name
- Category
- Current quantity at that location
- Unit
- Low-stock threshold
- Stock status
- Key actions available for the current role

Red and yellow states should be visually clear and accessible.

## Stock Movement Expectations

Every stock update should create a movement history entry.

Movement history should show:

- Inventory item
- Quantity change
- Movement reason
- Responsible user
- Time of change
- Optional note

Movement reasons should include at least:

- Received
- Used
- Sold
- Wasted
- Adjusted
- Returned to stock, if included without adding complexity

## Stock Status Behavior

Implement red status per location as:

- Location-specific current quantity is at or below the low-stock threshold.

Implement yellow status per location using a clear assumption if the exact calculation is not otherwise decided.

Recommended assumption:

- Yellow means location-specific current quantity is above the low-stock threshold but within 20% of that threshold.

Red must take priority over yellow.

Document the yellow calculation in code comments or user-facing assumptions only where useful.

## Toast Behavior

Use `sonner` for toast notifications.

Expected behavior:

- Show a yellow toast when a stock update causes an item to become yellow.
- Show a red toast when a stock update causes an item to become red.
- Include the item name in the toast.
- Explain why attention is needed.
- Avoid repeatedly showing the same toast for an unchanged item.

If dashboard-load toast behavior is unclear, prefer triggering toasts after stock update actions only.

## Transfers And Reconciliations

Transfers and count reconciliation are local/demo MVP workflows, not
integration workflows.

- Manager/Admin users may transfer stock between Main Kitchen and Patio Bar.
- Transfers create one source movement and one destination movement linked by a transfer identifier.
- Source negative stock is blocked.
- Staff users may submit end-of-day physical counts per item and location.
- Submitted counts do not immediately change quantity.
- Count differences create pending reconciliations.
- Manager/Admin users may approve or reject pending reconciliations.
- Staff users must not approve their own submitted count.
- Approved reconciliations create Adjusted movement history and update location-specific quantity.
- Rejected reconciliations do not change quantity and do not create adjustment movements.

## Role Behavior

Represent the following roles:

- Admin
- Manager
- Staff
- Purchasing

MVP expectations:

- Admin has broad control, subject to movement history trust rules.
- Manager can manage inventory, stock updates, transfers, and reconciliation review.
- Staff can view inventory, record stock updates, and submit physical counts.
- Staff cannot delete inventory items or movement history.
- Purchasing can review reorder attention items.

If full authentication is not implemented, role simulation is acceptable for the first implementation.

## Open Decisions To Preserve

The implementation should not hide these unresolved decisions:

1. Exact yellow threshold calculation, if not using the 20% assumption.
2. Whether stock can go negative.
3. Whether Admins can delete movement history.
4. Whether Managers can delete inventory items.
5. Whether items with movement history should be deactivated instead of deleted.
6. Whether waste and spoilage are separate movement reasons.
7. Whether toast notifications appear on dashboard load.
8. Which chart types are required beyond the MVP summary.
9. Whether multiple units per item are required.

If an open decision affects implementation, make a reasonable MVP assumption and keep the behavior visible and easy to change.

## Out Of Scope For Implementation

Do not implement the following unless explicitly requested later:

- Barcode scanning
- POS integration
- Accounting integration
- Supplier purchase orders
- Automated reordering
- AI demand forecasting
- Multi-tenant support
- Production deployment infrastructure
- Recipe costing
- Expiration tracking
- Batch or lot tracking
- Dedicated mobile app
- Offline mode
- Real authentication
- Database persistence
- Production backend persistence

## Quality Expectations

The implementation should be clean enough to inspect and extend.

Expected qualities:

- Clear component boundaries
- Type-safe domain objects
- Reusable business logic helpers
- Realistic sample data
- No unexplained stock changes
- No hardcoded business behavior hidden inside styling-only code
- UI labels that restaurant staff can understand
- Responsive layout suitable for desktop and browser-based tablet/mobile use

## Final Instruction To Spec Kit

Build from the business meaning first, then apply the technical preferences in this brief.

The app should not merely look like an inventory dashboard. It should behave like a restaurant inventory tracker where stock quantities, warning states, movement history, and accountability are the core product value.
