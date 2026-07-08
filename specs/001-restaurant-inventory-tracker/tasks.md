# Tasks: Restaurant Inventory Tracker MVP

**Input**: Design documents from `specs/001-restaurant-inventory-tracker/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui-contracts.md`, `quickstart.md`

**Testing/QA**: Manual owner QA is the default. Do not create automated test tasks or run test suites unless the owner explicitly requests them later.

**Organization**: Tasks are grouped by user story to enable independent implementation and manual validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and has no dependency on incomplete tasks in the same phase
- **[Story]**: User story label from `spec.md`
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare the existing Next.js App Router scaffold for the inventory tracker without adding app behavior yet.

- [X] T001 Create planned feature folders in `src/components/inventory/`, `src/domain/`, `src/data/`, `src/types/`, and `src/lib/`
- [X] T002 [P] Replace default metadata with Inventory Tracker metadata in `src/app/layout.tsx`
- [X] T003 [P] Establish base application styling tokens and responsive shell defaults in `src/app/globals.css`
- [X] T004 [P] Create shared class name helper using `clsx` in `src/lib/utils.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define shared types, seed data, and domain helpers required by every story.

**CRITICAL**: No user story work should begin until this phase is complete.

- [X] T005 Create domain enums, entity interfaces, and form input types for inventory items, movement reasons, users, roles, dashboard summary, and toast payloads in `src/types/inventory.ts`
- [X] T006 [P] Implement stock status calculation with red priority and yellow 20% rule in `src/domain/stock-status.ts`
- [X] T007 [P] Implement role permission helpers for Admin, Manager, Staff, and Purchasing in `src/domain/permissions.ts`
- [X] T008 [P] Create realistic single-location seed users, inventory items, and starter movements in `src/data/inventory-seed.ts`
- [X] T009 Implement inventory item helpers for active filtering, item lookup, status derivation, reorder attention, and dashboard summary in `src/domain/inventory.ts`
- [X] T010 Implement stock movement helpers for applying quantity changes, blocking negative stock, creating append-only movement records, and preserving correction history in `src/domain/movements.ts`
- [X] T011 Create Zod schemas for item creation/editing and stock movement forms in `src/domain/validation.ts`

**Checkpoint**: Foundation is ready; user story implementation can now begin.

---

## Phase 3: User Story 1 - View Current Inventory And Attention Status (Priority: P1) MVP

**Goal**: Users can open the app and quickly understand current inventory, stock status, and reorder attention.

**Manual Validation**: Open the app and confirm recognizable restaurant items show name, category, quantity, unit, threshold, normal/yellow/red status, and first-screen attention summary. Validate reorder attention generically in this story; Manager/Purchasing-specific role review is completed in User Story 5 after role switching exists.

### Implementation for User Story 1

- [X] T012 [P] [US1] Create stock status badge component for normal, yellow, and red inventory states in `src/components/inventory/stock-status-badge.tsx`
- [X] T013 [P] [US1] Create dashboard summary cards for red count, yellow count, normal count, and total active items in `src/components/inventory/dashboard-summary.tsx`
- [X] T014 [P] [US1] Create reorder attention list for active yellow and red items in `src/components/inventory/reorder-attention.tsx`
- [X] T015 [P] [US1] Create inventory table/list component showing item name, category, quantity, unit, threshold, and status in `src/components/inventory/inventory-list.tsx`
- [X] T016 [US1] Create main client inventory workspace with local seeded state and derived dashboard/list data in `src/components/inventory/inventory-workspace.tsx`
- [X] T017 [US1] Replace default landing page with the inventory workspace in `src/app/page.tsx`
- [X] T018 [US1] Wire responsive operational layout for dashboard, reorder attention, and inventory list in `src/components/inventory/inventory-workspace.tsx`

**Checkpoint**: User Story 1 is manually verifiable without stock update, catalog management, role switching, or toast behavior. The role-specific part of the reorder attention acceptance scenario is deferred to User Story 5.

---

## Phase 4: User Story 2 - Record Stock Changes With Accountability (Priority: P1)

**Goal**: Users can record received, used, sold, wasted, returned, or adjusted stock, and every successful change creates movement history.

**Manual Validation**: Perform stock increases, decreases, and corrections; confirm quantity changes, movement history entries, required reasons/users, and negative-stock blocking.

### Implementation for User Story 2

- [X] T019 [P] [US2] Create movement reason option metadata and labels in `src/domain/movement-reasons.ts`
- [X] T020 [P] [US2] Create stock update form component with reason, quantity/change mode, responsible user, and optional note fields in `src/components/inventory/stock-update-form.tsx`
- [X] T021 [P] [US2] Create item-specific movement history component showing quantity change, reason, user, time, and note in `src/components/inventory/movement-history.tsx`
- [X] T022 [US2] Integrate stock update submission into local inventory and movement state in `src/components/inventory/inventory-workspace.tsx`
- [X] T023 [US2] Apply negative-stock and missing-reason failures from `src/domain/movements.ts` as clear user-facing messages in `src/components/inventory/stock-update-form.tsx`
- [X] T024 [US2] Add item selection and item-specific movement history display to the workspace in `src/components/inventory/inventory-workspace.tsx`
- [X] T025 [US2] Ensure successful Received, Used, Sold, Wasted, Adjusted, and Returned to stock updates refresh dashboard, inventory list, and movement history in `src/components/inventory/inventory-workspace.tsx`

**Checkpoint**: User Story 2 is manually verifiable with append-only movement accountability and negative-stock blocking.

---

## Phase 5: User Story 3 - Manage Inventory Item Catalog (Priority: P2)

**Goal**: Manager/Admin users can create, edit, delete no-history items, and deactivate/hide items with movement history.

**Manual Validation**: Create and edit an item as Manager/Admin, confirm Staff cannot delete, delete a no-history item, and deactivate/hide a history-bearing item.

### Implementation for User Story 3

- [X] T026 [P] [US3] Create item create/edit form component with React Hook Form and Zod validation in `src/components/inventory/item-form.tsx`
- [X] T027 [P] [US3] Add item lifecycle helper for create, edit, delete-if-no-history, and deactivate-if-history behavior in `src/domain/item-lifecycle.ts`
- [X] T028 [US3] Add create and edit item flows to the workspace in `src/components/inventory/inventory-workspace.tsx`
- [X] T029 [US3] Add role-aware item action controls to inventory rows in `src/components/inventory/inventory-list.tsx`
- [X] T030 [US3] Integrate item removal behavior so no-history items are removed and history-bearing items are deactivated/hidden in `src/components/inventory/inventory-workspace.tsx`
- [X] T031 [US3] Display inactive/deactivated item context where needed for movement history readability in `src/components/inventory/movement-history.tsx`

**Checkpoint**: User Story 3 is manually verifiable while preserving movement history.

---

## Phase 6: User Story 4 - Review Recent Activity And Operational Summary (Priority: P2)

**Goal**: Managers and owners can review recent movements and a useful visual summary of inventory status.

**Manual Validation**: After sample movements or manual updates, confirm recent activity and the items-by-stock-status visual summary are understandable without a spreadsheet.

### Implementation for User Story 4

- [X] T032 [P] [US4] Create recent movement activity component for dashboard-level review in `src/components/inventory/recent-movements.tsx`
- [X] T033 [P] [US4] Create Recharts status distribution chart for normal, yellow, and red item counts in `src/components/inventory/status-chart.tsx`
- [X] T034 [US4] Add recent movement and status chart sections to the workspace dashboard in `src/components/inventory/inventory-workspace.tsx`
- [X] T035 [US4] Ensure dashboard summary, chart counts, reorder attention, and recent movements update after stock changes and item edits in `src/components/inventory/inventory-workspace.tsx`

**Checkpoint**: User Story 4 is manually verifiable from the dashboard after seeded or manual activity.

---

## Phase 7: User Story 5 - Use Role-Aware Controls (Priority: P3)

**Goal**: The MVP clearly demonstrates Admin, Manager, Staff, and Purchasing role expectations without real authentication.

**Manual Validation**: Switch roles and confirm controls, item actions, movement history behavior, and Manager/Purchasing reorder attention access match the UI contract.

### Implementation for User Story 5

- [X] T036 [P] [US5] Create role switcher component for Admin, Manager, Staff, and Purchasing users in `src/components/inventory/role-switcher.tsx`
- [X] T037 [P] [US5] Create role context summary component explaining active role capabilities through operational labels in `src/components/inventory/role-summary.tsx`
- [X] T038 [US5] Integrate role switching into active user state in `src/components/inventory/inventory-workspace.tsx`
- [X] T039 [US5] Apply role permission helpers to item actions, stock update access, movement history visibility, and reorder attention emphasis in `src/components/inventory/inventory-workspace.tsx`
- [X] T040 [US5] Ensure movement history deletion controls are absent for all roles in `src/components/inventory/movement-history.tsx`

**Checkpoint**: User Story 5 is manually verifiable by switching roles without adding authentication.

---

## Phase 8: User Story 6 - Receive Meaningful Stock Status Toasts (Priority: P3)

**Goal**: Stock updates that transition an item into yellow or red show a single meaningful toast with the item name and reason.

**Manual Validation**: Move an item from normal to yellow and into red; confirm toasts appear only for meaningful transitions and do not repeat for unchanged status or dashboard load.

### Implementation for User Story 6

- [X] T041 [P] [US6] Create toast message helper for yellow and red stock transition payloads in `src/domain/toast-notifications.ts`
- [X] T042 [US6] Add Sonner toaster provider to the app shell in `src/app/layout.tsx`
- [X] T043 [US6] Trigger yellow/red Sonner toasts only after stock update status transitions in `src/components/inventory/inventory-workspace.tsx`
- [X] T044 [US6] Prevent duplicate unchanged-status toasts by comparing previous and next stock status in `src/components/inventory/inventory-workspace.tsx`

**Checkpoint**: User Story 6 is manually verifiable through stock update transitions.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improve consistency, accessibility, manual validation guidance, and traceability across completed stories.

- [X] T045 [P] Review UI copy for restaurant-friendly terms from the docs in `src/components/inventory/inventory-workspace.tsx`
- [X] T046 [P] Add concise implementation comments for non-obvious stock status, movement append-only, negative-stock, and item deactivation rules in `src/domain/stock-status.ts`, `src/domain/movements.ts`, and `src/domain/item-lifecycle.ts`
- [X] T047 [P] Update manual validation notes with any implementation-specific owner steps in `specs/001-restaurant-inventory-tracker/quickstart.md`
- [X] T048 Check responsive layout, text fit, keyboard access, and color contrast for dashboard, forms, tables, and role controls in `src/app/globals.css` and `src/components/inventory/`
- [X] T049 Confirm no database, auth provider, backend persistence, API route, automated test, or out-of-scope integration files were introduced in the repository root and `src/`
- [ ] T050 Perform the manual quickstart scenarios in `specs/001-restaurant-inventory-tracker/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 Setup**: No dependencies; can start immediately.
- **Phase 2 Foundational**: Depends on Setup; blocks all user stories.
- **Phase 3 US1**: Depends on Foundational; establishes first usable MVP screen.
- **Phase 4 US2**: Depends on Foundational and integrates with US1 workspace/list state.
- **Phase 5 US3**: Depends on Foundational and benefits from US1 list/workspace state.
- **Phase 6 US4**: Depends on US1 and US2 for dashboard data and movement activity.
- **Phase 7 US5**: Depends on Foundational and integrates across US1-US4 controls.
- **Phase 8 US6**: Depends on US2 stock update flow.
- **Phase 9 Polish**: Depends on all desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: First independent MVP slice after foundation.
- **US2 (P1)**: Can be developed after foundation but integrates most cleanly once US1 workspace exists.
- **US3 (P2)**: Can be developed after foundation and US1 list/workspace scaffolding.
- **US4 (P2)**: Depends on movement data from US2 for recent activity.
- **US5 (P3)**: Cross-cuts controls and visibility; best after core workflows exist.
- **US6 (P3)**: Depends on stock update transitions from US2.

### Parallel Opportunities

- Setup tasks T002-T004 can run in parallel after T001 creates folders.
- Foundational tasks T006-T008 can run in parallel after T005 defines shared types.
- In US1, T012-T015 can run in parallel before workspace integration.
- In US2, T019-T021 can run in parallel before workspace integration.
- In US3, T026-T027 can run in parallel before workspace integration.
- In US4, T032-T033 can run in parallel before dashboard integration.
- In US5, T036-T037 can run in parallel before role-state integration.
- Polish tasks T045-T047 can run in parallel.

---

## Parallel Example: User Story 1

```bash
Task: "T012 [US1] Create stock status badge component in src/components/inventory/stock-status-badge.tsx"
Task: "T013 [US1] Create dashboard summary cards in src/components/inventory/dashboard-summary.tsx"
Task: "T014 [US1] Create reorder attention list in src/components/inventory/reorder-attention.tsx"
Task: "T015 [US1] Create inventory table/list in src/components/inventory/inventory-list.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "T019 [US2] Create movement reason option metadata in src/domain/movement-reasons.ts"
Task: "T020 [US2] Create stock update form in src/components/inventory/stock-update-form.tsx"
Task: "T021 [US2] Create item-specific movement history in src/components/inventory/movement-history.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "T032 [US4] Create recent movement activity component in src/components/inventory/recent-movements.tsx"
Task: "T033 [US4] Create Recharts status distribution chart in src/components/inventory/status-chart.tsx"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 Setup.
2. Complete Phase 2 Foundational.
3. Complete Phase 3 User Story 1.
4. Stop and manually validate first-screen inventory visibility and stock status.

### Incremental Delivery

1. Add User Story 2 for stock movements and accountability.
2. Add User Story 3 for catalog management.
3. Add User Story 4 for recent activity and chart summary.
4. Add User Story 5 for role-aware controls.
5. Add User Story 6 for stock status toasts.
6. Run Phase 9 manual validation and scope checks.

### Manual QA Only

- Do not add automated tests unless the owner explicitly requests them later.
- Use `specs/001-restaurant-inventory-tracker/quickstart.md` for validation.
- Treat failed manual validation as implementation feedback for the relevant task or story.

---

## Notes

- Tasks are intentionally downstream of `spec.md`, `plan.md`, `data-model.md`, `contracts/ui-contracts.md`, and `quickstart.md`.
- Do not implement database persistence, real authentication, backend persistence, API routes, POS/accounting/supplier integrations, barcode scanning, automated reordering, or automated tests in this MVP.
- Preserve explicit assumptions and future open questions from `spec.md`; do not silently resolve them during implementation.
