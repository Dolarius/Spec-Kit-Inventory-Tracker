# Implementation Plan: Restaurant Inventory Tracker MVP

**Branch**: `001-restaurant-inventory-tracker` | **Date**: 2026-07-10 | **Spec**: `specs/001-restaurant-inventory-tracker/spec.md`

**Input**: Feature specification from `specs/001-restaurant-inventory-tracker/spec.md`

**Note**: This file is filled by the repo-local `speckit-plan` workflow. It plans the feature only; `tasks.md` is intentionally not created until the Tasks phase is explicitly requested.

## Summary

Build the Restaurant Inventory Tracker MVP as a single Next.js App Router web app backed by seeded sample data plus local/demo JSON-file persistence. The second major amendment expands the MVP from one location to Main Kitchen and Patio Bar, with location-specific quantities/status, per-location and all-location reorder attention, Manager/Admin transfers with linked movement history, Staff physical count submissions, and Manager/Admin reconciliation approval or rejection. The implementation should preserve inventory items, locations, location-specific quantities, active/inactive state, catalog changes, transfer history, stock movement history, submitted physical counts, and reconciliation states across page refreshes and local development server restarts. Business logic for stock status, stock movements, transfers, reconciliation, role permissions, item lifecycle, and persistence validation must stay outside page/component rendering where practical so the code remains traceable to the docs and Spec Kit artifacts.

## Technical Context

**Language/Version**: TypeScript 5, React 19.2.4, Next.js 16.2.10 App Router

**Primary Dependencies**: Next.js, React, Tailwind CSS 4, `lucide-react`, `recharts`, `sonner`, `react-hook-form`, `zod`, `clsx`

**Storage**: Seeded local sample data plus local/demo JSON-file persistence read and written through one minimal Next.js App Router route handler or equivalent server-side function; persisted state includes locations, location quantities, transfers, counts, and reconciliations; no external database, ORM, real authentication, production backend persistence, separate backend service, or external integrations

**Testing/QA**: Manual owner QA by default using `quickstart.md`; automated tests and test-suite execution are out of scope unless explicitly requested later

**Target Platform**: Modern browser-based web app for desktop and tablet-first restaurant operations, with responsive mobile support

**Project Type**: Single Next.js web application

**Performance Goals**: First-screen inventory attention should be understandable within 30 seconds during manual review; stock update flow should complete within 60 seconds for a known item; UI updates and local persistence for the seed-scale dataset should feel immediate for typical MVP-scale sample data; persisted state should be visible after one refresh and one local restart during manual review

**Constraints**: Use existing npm/Next.js App Router/React/TypeScript/Tailwind setup; honor `src/app` project structure; keep first screen as the usable tracker experience; separate business rules from UI where practical; block negative stock; preserve append-only movement history; use role simulation instead of auth; persist only local/demo inventory state; avoid automated tests by default

**Scale/Scope**: Two local/demo restaurant locations, one primary unit per item, seeded MVP inventory catalog, persisted local/demo inventory state, Admin/Manager/Staff/Purchasing role simulation, eight user-story slices from the feature spec

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Docs authority**: PASS. Plan is downstream of `docs/spec-kit-implementation-brief.md`, `docs/functional-requirements.md`, `docs/business-rules-catalog.md`, `docs/domain-model.md`, `docs/brd.md`, `docs/mvp-definition.md`, `docs/product-brief.md`, and `docs/user-stories.md` through `spec.md`.
- **Traceability**: PASS. Planned artifacts preserve traceability for stock status rules, movement history, role behavior, item lifecycle, dashboard summary, toast behavior, and local/demo persistence.
- **Explicit decisions**: PASS. Clarified decisions are recorded in `spec.md`; remaining future questions stay as open questions rather than hidden implementation choices.
- **MVP restraint**: PASS. The owner explicitly amended the mock/local data boundary to allow local JSON-file demo persistence through the Next.js app only and then explicitly expanded MVP workflow scope to two local/demo locations, transfers, and count reconciliation. The plan still excludes external databases, ORMs, real auth, production backend persistence, separate backend services, integrations, multi-tenant support, and production deployment infrastructure.
- **Business logic separation**: PASS. Plan calls for reusable domain helpers and type/data modules for stock status, movements, permissions, item lifecycle, seed data, and persistence validation.
- **Manual QA default**: PASS. Plan produces manual validation scenarios and does not introduce automated tests.

## Project Structure

### Documentation (this feature)

```text
specs/001-restaurant-inventory-tracker/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-contracts.md
├── checklists/
│   └── requirements.md
└── tasks.md                 # Created later by the Tasks phase, not by Plan
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── api/
│   │   └── inventory-state/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── inventory/
├── data/
│   └── inventory-seed.ts
├── domain/
│   ├── item-lifecycle.ts
│   ├── inventory.ts
│   ├── movements.ts
│   ├── permissions.ts
│   └── stock-status.ts
├── lib/
│   ├── inventory-persistence.ts
│   └── utils.ts
└── types/
    └── inventory.ts

data/
└── inventory-state.json     # Local/demo persistence file, seeded on first use
```

**Structure Decision**: Use the existing `src/app` App Router layout and keep feature-specific UI under `src/components/inventory`, domain helpers under `src/domain`, seed data under `src/data`, shared utilities under `src/lib`, and shared types under `src/types`. Add one minimal App Router route handler under `src/app/api/inventory-state/route.ts` plus a small server-side persistence helper in `src/lib/inventory-persistence.ts` to read, validate, seed, and write `data/inventory-state.json`. UI components may remain client components for interactive MVP behavior, but domain calculations, permission logic, item lifecycle rules, movement application, and persistence validation should remain importable helpers where practical. Do not add an external database, ORM, auth provider, separate backend service, or broad API surface.

## Phase 0 Research Summary

See `specs/001-restaurant-inventory-tracker/research.md`.

All planning uncertainties required for MVP implementation have been resolved from `spec.md` and source docs. The persistence amendment resolves storage as local/demo JSON-file persistence and explicitly rejects production database persistence for this experiment. Remaining open questions are explicitly future-facing and do not block this plan.

## Phase 1 Design Summary

See:

- `specs/001-restaurant-inventory-tracker/data-model.md`
- `specs/001-restaurant-inventory-tracker/contracts/ui-contracts.md`
- `specs/001-restaurant-inventory-tracker/quickstart.md`

Design artifacts cover domain entities, state transitions, validation rules, UI interaction contracts, and manual validation scenarios.

## Post-Design Constitution Check

- **Docs authority**: PASS. Design artifacts cite the spec and preserve the business-doc terminology and precedence.
- **Traceability**: PASS. Data model and UI contracts map directly to functional requirements, clarified assumptions, and the 2026-07-09 persistence amendment.
- **Explicit decisions**: PASS. Negative-stock blocking, 20% yellow status, no movement deletion, item deactivation, dashboard status chart, and update-triggered toasts are documented. Future questions remain visible.
- **MVP restraint**: PASS. Contracts specify local UI behavior plus a narrow local/demo persistence contract; no external backend, production database, ORM, auth provider, or integration design is introduced.
- **Business logic separation**: PASS. Data model and contracts identify domain helper and persistence helper responsibilities before implementation tasks are generated.
- **Manual QA default**: PASS. Quickstart uses manual validation and explicitly avoids automated test-suite work.

**Agent Context Update**: No repo-local agent context update script exists under `.specify/scripts`; no context file was generated or changed during this plan run.

## Complexity Tracking

No constitution violations. No complexity exceptions required.
