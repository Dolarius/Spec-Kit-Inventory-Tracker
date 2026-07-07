# Restaurant Inventory Tracker

This project is a Spec Kit experiment for building a restaurant Inventory
Tracker MVP from business documentation as the source of truth.

## Source Of Truth

Business and product requirements live in `docs/`. Start with:

```text
docs/spec-kit-implementation-brief.md
```

Then use the referenced documents in their stated precedence order:

1. `docs/functional-requirements.md`
2. `docs/business-rules-catalog.md`
3. `docs/domain-model.md`
4. `docs/brd.md`
5. `docs/mvp-definition.md`
6. `docs/product-brief.md`
7. `docs/source-material/*`

Source material is supporting context only. Unclear decisions should be captured
as assumptions, TODOs, or open questions in Spec Kit artifacts.

## Spec Kit Workflow

Implementation must be downstream of Spec Kit artifacts:

```text
business docs -> constitution -> spec -> plan -> tasks -> implementation
```

Run only the requested phase, then stop for owner review before continuing.

## MVP Constraints

- Existing stack: Next.js App Router, React, TypeScript, Tailwind CSS, npm.
- Use mock/local sample data first.
- Do not add database persistence, real authentication, backend persistence, or
  external integrations unless explicitly requested.
- Do not create automated tests or run test suites by default; the owner will
  perform manual QA.

## Development

Run the local app with:

```bash
npm run dev
```

Open `http://localhost:3000`.
