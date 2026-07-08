# Research: Restaurant Inventory Tracker MVP

## Decision: Use mock/local data with client-side state for the MVP

**Rationale**: The constitution and implementation brief prohibit database persistence, real authentication, backend persistence, and out-of-scope integrations unless explicitly requested. Mock/local sample data is sufficient to validate inventory visibility, stock movement accountability, role behavior, toasts, and dashboard summaries.

**Alternatives considered**: Database persistence, browser storage, API routes, ORM-backed models. These were rejected for the MVP because they add infrastructure before the docs-to-Spec-Kit workflow proves the business behavior.

## Decision: Keep business logic in reusable domain helpers

**Rationale**: Stock status calculation, movement application, negative-stock blocking, role permissions, and item deletion/deactivation are business rules that must be traceable and easy to inspect. Keeping them outside presentational components supports the constitution's business-logic separation rule.

**Alternatives considered**: Put all logic directly in `src/app/page.tsx` or component event handlers. This would be faster initially but makes rule traceability and future changes harder.

## Decision: Use `src/app` App Router structure

**Rationale**: The existing project uses `src/app/layout.tsx`, `src/app/page.tsx`, and `src/app/globals.css`. Next.js 16 documentation confirms the App Router is file-system based and supports React Server Components, Suspense, and Server Functions. For this interactive MVP, a server-rendered shell may host client components for local state and UI interaction.

**Alternatives considered**: Root `app/` directory, Pages Router, custom routing. These conflict with the existing scaffold and project instructions.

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
