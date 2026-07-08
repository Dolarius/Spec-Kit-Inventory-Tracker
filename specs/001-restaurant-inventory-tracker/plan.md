# Implementation Plan: Restaurant Inventory Tracker MVP

**Branch**: `001-restaurant-inventory-tracker` | **Date**: 2026-07-08 | **Spec**: `specs/001-restaurant-inventory-tracker/spec.md`

**Input**: Feature specification from `specs/001-restaurant-inventory-tracker/spec.md`

**Note**: This file is filled by the repo-local `speckit-plan` workflow. It plans the feature only; `tasks.md` is intentionally not created until the Tasks phase is explicitly requested.

## Summary

Build the Restaurant Inventory Tracker MVP as a single Next.js App Router web app backed by mock/local sample data and reusable domain helpers. The implementation should replace the current default scaffold with a usable inventory workspace covering dashboard visibility, inventory list, stock updates, movement history, role simulation, item management, reorder attention, stock-status charting, and yellow/red toast transitions. Business logic for stock status, stock movements, role permissions, and sample data must stay outside page/component rendering where practical so the code remains traceable to the docs and Spec Kit artifacts.

## Technical Context

**Language/Version**: TypeScript 5, React 19.2.4, Next.js 16.2.10 App Router

**Primary Dependencies**: Next.js, React, Tailwind CSS 4, `lucide-react`, `recharts`, `sonner`, `react-hook-form`, `zod`, `clsx`

**Storage**: Mock/local sample data in client-side state for the MVP; no database, ORM, backend persistence, real authentication, or external integrations

**Testing/QA**: Manual owner QA by default using `quickstart.md`; automated tests and test-suite execution are out of scope unless explicitly requested later

**Target Platform**: Modern browser-based web app for desktop and tablet-first restaurant operations, with responsive mobile support

**Project Type**: Single Next.js web application

**Performance Goals**: First-screen inventory attention should be understandable within 30 seconds during manual review; stock update flow should complete within 60 seconds for a known item; UI updates for the seed dataset should feel immediate for typical MVP-scale sample data

**Constraints**: Use existing npm/Next.js App Router/React/TypeScript/Tailwind setup; honor `src/app` project structure; keep first screen as the usable tracker experience; separate business rules from UI where practical; block negative stock; preserve movement history; use role simulation instead of auth; avoid automated tests by default

**Scale/Scope**: One restaurant location, one primary unit per item, seeded MVP inventory catalog, Admin/Manager/Staff/Purchasing role simulation, six user-story slices from the feature spec

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Docs authority**: PASS. Plan is downstream of `docs/spec-kit-implementation-brief.md`, `docs/functional-requirements.md`, `docs/business-rules-catalog.md`, `docs/domain-model.md`, `docs/brd.md`, `docs/mvp-definition.md`, `docs/product-brief.md`, and `docs/user-stories.md` through `spec.md`.
- **Traceability**: PASS. Planned artifacts preserve traceability for stock status rules, movement history, role behavior, item lifecycle, dashboard summary, and toast behavior.
- **Explicit decisions**: PASS. Clarified decisions are recorded in `spec.md`; remaining future questions stay as open questions rather than hidden implementation choices.
- **MVP restraint**: PASS. Plan keeps the existing Next.js App Router stack and mock/local data boundary, with no database, real auth, backend persistence, or integrations.
- **Business logic separation**: PASS. Plan calls for reusable domain helpers and type/data modules for stock status, movements, permissions, and sample data.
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
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── inventory/
├── data/
│   └── inventory-seed.ts
├── domain/
│   ├── inventory.ts
│   ├── movements.ts
│   ├── permissions.ts
│   └── stock-status.ts
├── lib/
│   └── utils.ts
└── types/
    └── inventory.ts
```

**Structure Decision**: Use the existing `src/app` App Router layout and add feature-specific modules under `src/components/inventory`, `src/domain`, `src/data`, `src/lib`, and `src/types`. UI components may be client components for interactive MVP behavior, but domain calculations and permission logic should remain importable pure functions where practical. No API route, database folder, auth provider, or persistence layer is planned for this MVP.

## Phase 0 Research Summary

See `specs/001-restaurant-inventory-tracker/research.md`.

All planning uncertainties required for MVP implementation have been resolved from `spec.md` and source docs. Remaining open questions are explicitly future-facing and do not block this plan.

## Phase 1 Design Summary

See:

- `specs/001-restaurant-inventory-tracker/data-model.md`
- `specs/001-restaurant-inventory-tracker/contracts/ui-contracts.md`
- `specs/001-restaurant-inventory-tracker/quickstart.md`

Design artifacts cover domain entities, state transitions, validation rules, UI interaction contracts, and manual validation scenarios.

## Post-Design Constitution Check

- **Docs authority**: PASS. Design artifacts cite the spec and preserve the business-doc terminology and precedence.
- **Traceability**: PASS. Data model and UI contracts map directly to functional requirements and clarified assumptions.
- **Explicit decisions**: PASS. Negative-stock blocking, 20% yellow status, no movement deletion, item deactivation, dashboard status chart, and update-triggered toasts are documented. Future questions remain visible.
- **MVP restraint**: PASS. Contracts specify local UI behavior only; no backend/API/auth/database design is introduced.
- **Business logic separation**: PASS. Data model and contracts identify domain helper responsibilities before implementation tasks are generated.
- **Manual QA default**: PASS. Quickstart uses manual validation and explicitly avoids automated test-suite work.

## Complexity Tracking

No constitution violations. No complexity exceptions required.
