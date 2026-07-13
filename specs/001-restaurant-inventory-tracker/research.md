# Research: Restaurant Inventory Tracker MVP

## Decision: Use seeded sample data plus local/demo JSON-file persistence

**Rationale**: The 2026-07-09 amendment explicitly asks the MVP to preserve inventory changes between page refreshes and local development server restarts while keeping persistence local/demo-only. Seeded sample data should remain the first-run starting point, but owner-made changes should be stored in a local JSON file so inventory items, quantities, active/inactive item state, catalog changes, and movement history survive manual review.

**Alternatives considered**: Client-only state was rejected because it loses changes after refresh/restart. Browser storage was rejected because it may survive refresh but is tied to a browser profile and does not satisfy the local dev-server restart requirement as clearly as a local file. External database and ORM-backed models were rejected because production database persistence remains out of scope. A separate backend service was rejected because the amendment allows only local/demo persistence inside the Next.js app.

## Decision: Read and write persistence through one narrow App Router route handler

**Rationale**: Next.js 16 App Router route handlers are defined as `route.ts` files under `app`, support Web `Request` and `Response` APIs, and are not cached by default. A single local route for inventory state keeps the persistence boundary small, avoids a broad API surface, and matches the implementation brief's allowance for a minimal Next.js server-side route or equivalent server-side function. This route should serve only the demo inventory snapshot and should not introduce authentication, external services, or integrations.

**Alternatives considered**: Server Functions were considered because Next.js supports server-side mutations, but they are better suited to form/action workflows and are reachable by POST, which still requires careful authorization checks. A route handler gives a simple GET/write contract for the existing client workspace. Multiple item/movement-specific endpoints were rejected as unnecessary API expansion for a local demo.

## Decision: Model multi-location inventory inside the same local/demo snapshot

**Rationale**: The 2026-07-10 amendment expands the domain model but keeps
persistence explicitly local/demo only. Locations, location quantities,
transfers, physical counts, and reconciliations should therefore be added to
the same versioned JSON snapshot instead of introducing an external database,
ORM, or separate backend service. This keeps the experiment focused on how the
artifact flow absorbs domain complexity.

**Alternatives considered**: A relational database was rejected because
production persistence is still out of scope. Separate API resources for
locations, transfers, counts, and reconciliations were rejected as unnecessary
surface area for a local MVP. Client-only browser storage was rejected for the
same reasons as the persistence amendment.

## Decision: Transfers and reconciliations create movement history only when quantity changes

**Rationale**: Existing business rules say every stock quantity change creates
movement history and movement history is append-only. A transfer changes two
location quantities, so it creates two linked movement entries. A submitted
count does not change quantity, so it creates no movement by itself. An
approved reconciliation changes quantity, so it creates one Adjusted movement.
A rejected reconciliation changes no quantity, so it creates no adjustment
movement.

**Alternatives considered**: Creating movement entries for submitted or
rejected counts was rejected because it would imply a stock quantity change
where none happened. Silently changing quantity from submitted counts was
rejected because the amendment requires Manager/Admin review.

## Decision: Validate full inventory snapshots at the persistence boundary

**Rationale**: Persisted data must not weaken business rules. The persistence helper should validate or normalize the complete snapshot before accepting a write: inventory quantities must remain non-negative, movement entries must remain append-only relative to the current stored snapshot, item removal/deactivation rules must be preserved, and restored state must still support stock status, role behavior, and toast logic. The existing Zod dependency can validate snapshot shape without adding a new dependency.

**Alternatives considered**: Blindly writing client state is faster but risks corrupting movement history or restoring invalid quantities. Per-field persistence was rejected because it creates more synchronization paths than the MVP needs. A migration/version system is not required for the first local demo but the snapshot should include a simple schema version to make future changes explicit.

## Decision: Keep business logic in reusable domain helpers

**Rationale**: Stock status calculation, movement application, negative-stock blocking, role permissions, and item deletion/deactivation are business rules that must be traceable and easy to inspect. Keeping them outside presentational components supports the constitution's business-logic separation rule.

**Alternatives considered**: Put all logic directly in `src/app/page.tsx` or component event handlers. This would be faster initially but makes rule traceability and future changes harder.

## Decision: Use `src/app` App Router structure

**Rationale**: The existing project uses `src/app/layout.tsx`, `src/app/page.tsx`, and `src/app/globals.css`. Next.js 16 documentation confirms the App Router is file-system based and supports React Server Components, Suspense, and Server Functions. For this interactive MVP, a server-rendered shell may host client components for local state and UI interaction.

**Alternatives considered**: Root `app/` directory, Pages Router, custom routing. These conflict with the existing scaffold and project instructions.

## Decision: Store local demo state outside `src`

**Rationale**: The persisted JSON file should be part of local demo state rather than source code. Planning the file under a root-level `data/inventory-state.json` keeps it separate from TypeScript seed data in `src/data`, avoids treating persisted owner changes as domain code, and makes reset/review behavior easier to understand during manual QA.

**Alternatives considered**: Storing the file under `src/data` was rejected because writes inside `src` can be confused with source edits and may interact poorly with local development reload behavior. Storing it outside the repository was rejected because the experiment benefits from a visible local artifact in the shared workspace. A production storage directory or database migration path is out of scope.

## Decision: Stock status is red, yellow, or normal using the clarified 20% rule

**Rationale**: Clarify phase resolved the yellow rule: red means current quantity is at or below threshold; yellow means current quantity is above threshold and within 20% of threshold; normal means neither. Red takes priority.

**Alternatives considered**: Keep yellow unspecified, use a fixed quantity buffer, or make yellow configurable. These are unnecessary for MVP and would weaken traceability.

## Decision: Block negative stock updates

**Rationale**: Clarify phase resolved negative stock behavior. Any stock update that would make quantity negative must be blocked with a clear message and no movement entry.

**Alternatives considered**: Allow negative stock with a warning, or allow only managers to override. These are not the clarified MVP behavior.

## Decision: Movement history is append-only in the MVP

**Rationale**: Every quantity change must create movement history, corrections must be new movements, and no role may delete movement history in the MVP. This preserves accountability and directly addresses the spreadsheet trust problem.

**Alternatives considered**: Admin-only deletion, editing previous movements, or deleting corrections. These remain out of scope or explicitly rejected for MVP.

## Decision: Item removal depends on movement history

**Rationale**: Items without movement history may be deleted by authorized Manager/Admin users. Items with movement history must be deactivated or hidden instead so historical movement records remain understandable.

**Alternatives considered**: Always hard-delete, never delete, or archive all removals. The clarified split behavior best matches current spec requirements.

## Decision: Role behavior is simulated in the UI

**Rationale**: Full authentication is out of scope. A role selector or equivalent role simulation can demonstrate Admin, Manager, Staff, and Purchasing behavior clearly enough for owner review.

**Alternatives considered**: Authentication provider, users database, session handling. These violate MVP restraint unless explicitly requested later.

## Decision: Use the preferred MVP libraries already installed

**Rationale**: `recharts`, `sonner`, `lucide-react`, `react-hook-form`, `zod`, and `clsx` are already declared and match the implementation brief. They cover the status chart, warning toasts, iconography, forms, validation, and class composition without introducing new dependencies.

**Alternatives considered**: Hand-rolled chart/toast/form systems or adding new UI kits. These are unnecessary for the MVP and increase implementation surface.

## Decision: Toasts trigger only after stock update status transitions

**Rationale**: The spec assumes toast notifications occur after stock update actions only, not dashboard load, to avoid repeated notification noise. Toasts should appear when an update changes an item into yellow or red and should include item name plus a short reason.

**Alternatives considered**: Toasts on dashboard load or repeated warnings while viewing unchanged items. These risk noisy behavior and remain an open future question.

## Decision: Manual QA is the validation path

**Rationale**: The constitution prohibits automated tests and test-suite execution by default for this MVP. Validation should be expressed as manual acceptance checks and quickstart scenarios.

**Alternatives considered**: Unit tests for domain helpers, component tests, end-to-end tests. These may be useful later but require explicit owner request.
