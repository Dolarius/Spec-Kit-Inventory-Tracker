---

description: "Task list template for feature implementation"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Testing/QA**: Manual owner QA is the default. Do not create automated test
tasks or run test suites unless the feature specification explicitly requests
automated tests.

**Organization**: Tasks are grouped by user story to enable independent
implementation and manual validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Next.js app**: `app/` for routes/layout, `src/components/` for UI,
  `src/domain/` for business logic, `src/data/` for mock/local data,
  `src/types/` for shared types, and `src/lib/` for utilities.
- **Automated tests**: Do not add `tests/` paths unless automated tests were
  explicitly requested by the owner.

<!--
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.

  The /speckit-tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/
  - Constitution gates from .specify/memory/constitution.md

  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Manually validated independently
  - Delivered as an MVP increment

  Automated test tasks MUST NOT be generated unless the owner explicitly requested
  automated tests in the spec or current instruction.

  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure per implementation plan
- [ ] T002 Initialize [language] project with [framework] dependencies
- [ ] T003 [P] Configure project styling and shared utility structure

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [ ] T004 Create domain types and shared business-rule helpers
- [ ] T005 [P] Create mock/local sample data structure
- [ ] T006 [P] Create role/permission helper structure
- [ ] T007 Create movement history update helper structure
- [ ] T008 Create stock status calculation helper structure
- [ ] T009 Document unresolved assumptions in implementation-facing comments or artifacts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - [Title] (Priority: P1) 🎯 MVP

**Goal**: [Brief description of what this story delivers]

**Manual Validation**: [How the owner can verify this story works on its own]

### Implementation for User Story 1

- [ ] T010 [P] [US1] Create [Entity1] model in src/domain/[entity1].ts
- [ ] T011 [P] [US1] Create [Entity2] model in src/domain/[entity2].ts
- [ ] T012 [US1] Implement [Service] in src/domain/[service].ts (depends on T010, T011)
- [ ] T013 [US1] Implement [feature UI] in app/[location]/page.tsx
- [ ] T014 [US1] Add validation and error handling
- [ ] T015 [US1] Add manual validation notes for this story in specs/[###-feature-name]/quickstart.md

**Checkpoint**: At this point, User Story 1 should be fully functional and manually verifiable independently

---

## Phase 4: User Story 2 - [Title] (Priority: P2)

**Goal**: [Brief description of what this story delivers]

**Manual Validation**: [How the owner can verify this story works on its own]

### Implementation for User Story 2

- [ ] T016 [P] [US2] Create [Entity] model in src/domain/[entity].ts
- [ ] T017 [US2] Implement [Service] in src/domain/[service].ts
- [ ] T018 [US2] Implement [feature UI] in app/[location]/page.tsx
- [ ] T019 [US2] Integrate with User Story 1 components (if needed)
- [ ] T020 [US2] Add manual validation notes for this story in specs/[###-feature-name]/quickstart.md

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - [Title] (Priority: P3)

**Goal**: [Brief description of what this story delivers]

**Manual Validation**: [How the owner can verify this story works on its own]

### Implementation for User Story 3

- [ ] T021 [P] [US3] Create [Entity] model in src/domain/[entity].ts
- [ ] T022 [US3] Implement [Service] in src/domain/[service].ts
- [ ] T023 [US3] Implement [feature UI] in app/[location]/page.tsx
- [ ] T024 [US3] Add manual validation notes for this story in specs/[###-feature-name]/quickstart.md

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Documentation updates in docs/
- [ ] TXXX Code cleanup and refactoring
- [ ] TXXX Performance optimization across all stories
- [ ] TXXX [P] Manual QA checklist updates in specs/[###-feature-name]/quickstart.md
- [ ] TXXX Security hardening
- [ ] TXXX Perform quickstart.md manual validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently manually verifiable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently manually verifiable

### Within Each User Story

- Automated tests MUST be omitted unless explicitly requested by the owner
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all independent model/domain tasks for User Story 1 together:
Task: "Create [Entity1] model in src/domain/[entity1].ts"
Task: "Create [Entity2] model in src/domain/[entity2].ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Manually validate User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Manual validation → Deploy/Demo (MVP!)
3. Add User Story 2 → Manual validation → Deploy/Demo
4. Add User Story 3 → Manual validation → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and manually verifiable
- Do not add automated test tasks unless explicitly requested
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
