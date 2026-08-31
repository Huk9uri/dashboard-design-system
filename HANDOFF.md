# HANDOFF.md

## 1. Purpose

This repository is being converted from a fork of
`satnaing/shadcn-admin` into a reusable dashboard design system based
visually on the Figma Community template **Dashboard of Appointments**.

Long-term goal:

`Figma → design interpretation → repository design system → Codex-driven feature development`

Routine feature development should eventually require no Figma MCP
access.

## 2. Repository

Repository: `Huk9uri/dashboard-design-system`

Upstream: `satnaing/shadcn-admin`

Stack includes React, TypeScript, Vite, Tailwind CSS, shadcn/ui,
TanStack Router, and TanStack Table.

## 3. Figma Source

Community file:

`https://www.figma.com/community/file/1136286099350449583/dashboard-of-appointments`

Duplicated file:

`https://www.figma.com/design/MRFz8tPkuGz0qTy2mzbhFl/Dashboard-of-Appointments--Community-`

Known nodes:

-   Dashboard frame: `342:4402`
-   Components area: `342:3846`

Observed dashboard frame: 1728 × 1040.

## 4. Figma Findings

The template is mainly based on Color Styles, Components, and Component
Variants rather than a modern Variables system.

Only one notable variable was observed:

-   Icon / Orange Light: `#FF8D6B`

Therefore the repository's semantic theme and React components will
become the engineering design system.

## 5. Observed Components

Observed concepts include:

-   Table Header
-   Sorting: ascending / descending / unsorted
-   Actions: edit / delete / reschedule / archive
-   Communication: email / phone / SMS
-   Search: default / inactive
-   Checkbox
-   Radio
-   Select
-   Select Control

Translate these through existing shadcn/Radix primitives and React
variants/props where possible.

## 6. Verified Colors

### Brand

-   Primary `#344293`
-   Pink Light `#E91868`
-   Pink Dark `#D0165D`
-   Yellow `#F8B114`
-   Purple `#6D5BD0`
-   Grey: black at 40% opacity

### Text

-   Base: black at 87% opacity
-   Secondary `#575859`
-   Link Default `#374BBE`
-   Link Hover `#7983BD`
-   Link Visited `#BC37BE`

### Buttons / Icons

-   Gray `#4A4A4A`
-   Blue `#424F9B`
-   Blue L1 `#A5ADD7`
-   Pink `#D0165D`
-   Orange `#F24E1E`
-   Orange L1 `#FF7D34`
-   Negative `#D01619`
-   Positive `#24993E`
-   Accent `#FFCD60`
-   Stroke `#EBEBEB`
-   Stroke Hover `#A5ADD7`
-   Input `#DCDFE3`
-   Input Hover `#7983BD`
-   Inactive `#666E7D` at 40%

Negative is intended for destructive/deleting actions, Positive for
approving/success, and Accent for notifications/attention.

### Grey

-   Grey 800 `#585E6A`
-   Grey 700 `#666E7D`
-   Grey 400 `#DCDFE3`
-   Grey 200 `#F9F9FB`
-   Grey 100 `#F9F9FB`

Grey 100 and 200 were observed with the same value; do not invent a
distinction.

## 7. Existing Architecture

The repository already contains `src/components`, `src/features`,
`src/routes`, `src/styles`, and other supporting directories.

Relevant shared infrastructure includes:

-   `src/components/data-table`
-   `src/components/layout`
-   shadcn UI primitives
-   shared dialogs
-   date picker
-   command menu
-   profile-related UI

Inspect these before building replacements.

## 8. Theme Architecture

Use `src/styles/theme.css` as the token source of truth. Do not create
`tokens.css` merely to mirror Figma.

Existing semantic tokens include background, foreground, card, primary,
secondary, muted, accent, destructive, border, input, ring, sidebar, and
chart roles.

Focus initial Figma migration on the light theme. Do not invent a
Figma-derived dark theme.

## 9. Tool Decisions

-   `figma/mcp-server-guide`: use its design-to-code principles as
    guidance.
-   `figma/code-connect`: not currently adopted; reconsider if
    persistent Figma ↔ React component mapping becomes necessary.
-   `southleft/figma-console-mcp-skills`: not currently adopted;
    reconsider if Figma-side automation becomes important.

## 10. Planned Work

Phase 1: analyze repository and finalize `AGENTS.md` /
`DESIGN_SYSTEM.md`.

Phase 2: map verified Figma colors into the light semantic theme.

Phase 3: adapt existing Button, Input, Checkbox, Radio, Select, Badge,
Table, and Dropdown primitives.

Phase 4: adapt Sidebar, dashboard layout, Search, filters, DataTable,
sorting, status indicators, and actions.

Phase 5: implement Dashboard of Appointments as a reusable-component
reference page.

## 11. Immediate Codex Task

Before changing application code, inspect:

-   `package.json`
-   `components.json`
-   `src/components/ui`
-   `src/components/data-table`
-   `src/components/layout`
-   `src/features`
-   `src/styles/theme.css`
-   `src/routes`

Report findings as:

-   KEEP
-   MODIFY
-   ADD
-   REMOVE
-   RISKS

Do not perform a large refactor or delete files until this analysis has
been reviewed.

## 12. Definition of Success

A new dashboard feature should be implementable consistently using
existing components, semantic tokens, documented layout rules, and
shared table/layout infrastructure without routine Figma MCP access.
