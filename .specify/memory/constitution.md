<!--
Sync Impact Report
Version change: 0.0.0 -> 1.0.0
Modified principles:
- Placeholder Principle 1 -> I. Business Documentation Authority
- Placeholder Principle 2 -> II. Spec Kit Phase Traceability
- Placeholder Principle 3 -> III. Explicit Assumptions And Open Decisions
- Placeholder Principle 4 -> IV. MVP Scope And Technical Restraint
- Placeholder Principle 5 -> V. Manual QA By Default
Added sections:
- Product And Technical Constraints
- Spec Kit Workflow And Quality Gates
Removed sections:
- None
Templates requiring updates:
- .specify/templates/plan-template.md: updated
- .specify/templates/spec-template.md: updated
- .specify/templates/tasks-template.md: updated
- .specify/templates/constitution-template.md: updated
- README.md: updated
Follow-up TODOs:
- None
-->
# Inventory Tracker Constitution

## Core Principles

### I. Business Documentation Authority
The documents in `docs/` are the authoritative business source for the
Inventory Tracker MVP. Spec Kit work MUST start with
`docs/spec-kit-implementation-brief.md` and MUST use the referenced business
documents as source material. If documents conflict, the precedence order is:
Functional Requirements, Business Rules Catalog, Domain Model, BRD, MVP
Definition, Product Brief, then source material. Source material is supporting
context only.

Rationale: This project is an experiment in whether structured business
documentation can reliably drive a quality app through Spec Kit.

### II. Spec Kit Phase Traceability
Implementation MUST be downstream of Spec Kit artifacts. Requirements,
business rules, domain concepts, role behavior, stock status logic, movement
history behavior, and assumptions MUST be traceable from `docs/` into the
feature spec, implementation plan, tasks, and code. Direct ad hoc
implementation from the docs before the relevant Spec Kit phases exist is not
allowed.

Rationale: The project tests the docs-to-Spec-Kit-to-code workflow, so the
intermediate artifacts are part of the product quality standard.

### III. Explicit Assumptions And Open Decisions
Ambiguous business decisions MUST be preserved as assumptions, TODOs, or open
questions in the relevant Spec Kit artifact. The project MUST NOT silently
resolve unclear behavior in implementation. Known open decisions include yellow
stock calculation, negative stock behavior, deletion/deactivation behavior,
movement history deletion rights, waste versus spoilage reasons, dashboard-load
toast behavior, graph scope, and multiple-unit handling.

Rationale: The application must remain honest about what the business has and
has not decided.

### IV. MVP Scope And Technical Restraint
The MVP MUST stay focused on single-location restaurant inventory tracking with
manual stock updates, movement history, low-stock visibility, role-aware
behavior, dashboard summaries, and toast notifications. It MUST use the
existing Next.js App Router, React, TypeScript, Tailwind CSS, and npm setup.
It MUST use mock or local sample data first and MUST NOT add database
persistence, real authentication, backend persistence, POS/accounting/supplier
integrations, automated reordering, barcode scanning, or other out-of-scope
capabilities unless explicitly requested later.

Rationale: The first version must prove business value without hiding the
business workflow under unnecessary platform complexity.

### V. Manual QA By Default
Automated tests and test-suite execution MUST NOT be added or run by default
for this MVP. Spec Kit artifacts MAY include manual validation steps,
acceptance checks, and quickstart scenarios. Automated test tasks MAY be added
only after an explicit later request from the owner.

Rationale: This is a small personal project where the owner will perform
manual QA, and automated testing overhead would slow the experiment.

## Product And Technical Constraints

- Business logic MUST be separated from UI where practical, including reusable
  helpers for stock status, stock movements, role permissions, and domain data.
- Every stock quantity change represented in the product MUST create a movement
  history entry with item, quantity change, movement reason, responsible user,
  timestamp, and optional note where applicable.
- Red stock status MUST mean current quantity is at or below the low-stock
  threshold. Yellow status MUST remain explicit as either a resolved rule or a
  documented assumption; red takes priority over yellow.
- The UI MUST prioritize operational clarity for restaurant staff over
  decorative presentation. The first screen MUST be the usable inventory
  tracker experience, not a marketing landing page.
- Role-aware behavior MUST cover Admin, Manager, Staff, and Purchasing users,
  with Staff prevented from deleting inventory items or movement history.
- The MVP MUST use restaurant-friendly terms from the domain docs, especially
  Inventory Item, Stock Movement, Movement Reason, Low-Stock Threshold, Stock
  Status, and Reorder Attention.

## Spec Kit Workflow And Quality Gates

Each phase MUST stop for owner review before the next phase starts. Phase
outputs MUST satisfy these checks:

- Constitution: establishes the docs-as-source-of-truth workflow and propagates
  required gates into dependent templates.
- Specify: maps user stories, functional requirements, success criteria, key
  entities, assumptions, and open questions back to the business docs.
- Plan: documents technical choices, MVP constraints, manual QA approach,
  mock/local data decision, and business-logic separation.
- Tasks: creates actionable implementation tasks from the approved plan and
  spec, avoids automated test tasks unless explicitly requested, and includes
  manual validation checkpoints.
- Implementation: follows `tasks.md`, marks completed tasks, preserves
  traceability, and does not introduce out-of-scope infrastructure or hidden
  business-rule decisions.

Any phase that cannot satisfy these checks MUST stop and report the blocking
gap instead of proceeding.

## Governance

This constitution supersedes informal implementation habits for this project.
Changes require an explicit owner request or approval, a version bump using
semantic versioning, and updates to dependent Spec Kit templates when the
change affects phase behavior.

Versioning rules:

- MAJOR: Removes or redefines a core principle or changes the phase-control
  workflow incompatibly.
- MINOR: Adds a principle, governance section, or material quality gate.
- PATCH: Clarifies wording without changing project obligations.

All Spec Kit phase work MUST review this constitution before producing or
changing phase artifacts. Compliance review MUST check source traceability,
assumption handling, MVP scope, manual QA preference, and phase-stop behavior.

**Version**: 1.0.0 | **Ratified**: 2026-07-07 | **Last Amended**: 2026-07-07
