# AGENTS.md

## Project Goal

This repository implements a reusable dashboard design system based on
the Figma Community template **Dashboard of Appointments** and the
`satnaing/shadcn-admin` codebase.

Primary stack: React, TypeScript, Vite, Tailwind CSS, shadcn/ui,
TanStack Router, and TanStack Table.

The intended workflow is:

`Figma visual reference → DESIGN_SYSTEM.md → theme.css + reusable components → application features`

Figma is not a runtime dependency. Once a design rule is encoded in this
repository, the code design system becomes the engineering source of
truth.

## Required Reading

Before UI or design-system changes, read:

1.  `AGENTS.md`
2.  `DESIGN_SYSTEM.md`
3.  `HANDOFF.md` when history or pending work is relevant
4.  Existing `src/components`
5.  `src/styles/theme.css`

## Existing Components First

Before creating a component, search for an existing implementation.

Priority:

1.  Existing feature component
2.  Shared component in `src/components`
3.  shadcn primitive in `src/components/ui`
4.  Existing Radix primitive
5.  New component

Prefer extending variants/styles over creating parallel component
systems.

## Component Ownership

-   Generic primitives → `src/components/ui`
-   Shared dashboard infrastructure → existing directories such as
    `src/components/data-table` and `src/components/layout`
-   Feature-specific UI → `src/features/{feature}/components`

Do not promote feature-specific UI to shared components unless it is
genuinely reusable.

## Design Tokens

`src/styles/theme.css` is the source of truth for code-level design
tokens.

Do not hardcode known design-system colors in JSX/TSX. Prefer semantic
tokens such as `bg-primary`, `text-muted-foreground`, and
`border-border`.

Add semantic tokens only when existing roles cannot represent the
intended meaning.

## Spacing

Prefer the Tailwind spacing scale. Avoid arbitrary values such as
`gap-[17px]` or `mt-[13px]` unless required by a verified design
constraint.

## Layout and Tables

Reuse existing layout infrastructure. Do not create independent
Sidebar/Header systems for each feature.

Use the existing TanStack Table and `src/components/data-table`
implementation before creating new table infrastructure.

## Routing

Keep the existing TanStack Router architecture. Do not add another
routing library without an explicit requirement.

## Figma Policy

Figma is a visual reference. Figma MCP should be used sparingly.

When implementation details are unclear, use:

1.  `DESIGN_SYSTEM.md`
2.  Existing components
3.  `src/styles/theme.css`
4.  Existing reference dashboard
5.  Figma only when necessary

Do not invent missing Figma values.

## Dark Mode

The Figma source has no verified dark theme. Preserve the existing
dark-mode architecture unless a separate dark-mode task is requested.

## Implementation Safety

Before large refactors, inspect the architecture, identify reusable
code, keep changes scoped, and run relevant typecheck/lint/build/tests.

Do not delete large portions of the upstream project simply because the
first reference dashboard does not use them.

## Initial Migration Order

1.  Document and analyze.
2.  Map semantic tokens.
3.  Adapt primitives.
4.  Adapt shared dashboard infrastructure.
5.  Build the reference dashboard from reusable components.
