# DESIGN_SYSTEM.md

## 1. Intent

This document defines the engineering interpretation of the Figma
**Dashboard of Appointments** design.

Figma is the visual reference. This document, `src/styles/theme.css`,
and reusable React components define the implementation.

The goal is a coherent reusable dashboard system, not a collection of
independent pixel copies.

## 2. Source Hierarchy

Use:

1.  This document
2.  Existing reusable components
3.  `src/styles/theme.css`
4.  Existing reference dashboard
5.  Figma when a design fact has not yet been encoded

## 3. Principles

-   Semantic over literal color naming.
-   Reuse over duplication.
-   System consistency over isolated pixel matching.
-   Do not invent unverified Figma typography, spacing, radius, or
    effects.

## 4. Color Foundations

### Brand

  Role         Value
  ------------ --------------------
  Primary      `#344293`
  Pink Light   `#E91868`
  Pink Dark    `#D0165D`
  Yellow       `#F8B114`
  Purple       `#6D5BD0`
  Grey         `rgb(0 0 0 / 40%)`

### Text

  Role           Value
  -------------- --------------------
  Base           `rgb(0 0 0 / 87%)`
  Secondary      `#575859`
  Link Default   `#374BBE`
  Link Hover     `#7983BD`
  Link Visited   `#BC37BE`

### Actions / Controls

  Role                  Value
  --------------------- --------------------------
  Gray                  `#4A4A4A`
  Blue                  `#424F9B`
  Blue Light            `#A5ADD7`
  Pink                  `#D0165D`
  Orange                `#F24E1E`
  Orange Light          `#FF7D34`
  Negative              `#D01619`
  Positive              `#24993E`
  Notification Accent   `#FFCD60`
  Stroke                `#EBEBEB`
  Stroke Hover          `#A5ADD7`
  Input                 `#DCDFE3`
  Input Hover           `#7983BD`
  Inactive              `rgb(102 110 125 / 40%)`

### Grey

  Level   Value
  ------- -----------
  800     `#585E6A`
  700     `#666E7D`
  400     `#DCDFE3`
  200     `#F9F9FB`
  100     `#F9F9FB`

Grey 100 and 200 currently share the observed value.

## 5. Semantic Token Direction

Retain the existing shadcn semantic token architecture where possible.

Initial mapping direction:

  Figma role       Semantic role
  ---------------- ----------------------
  Brand Primary    `--primary`
  Text Base        `--foreground`
  Text Secondary   `--muted-foreground`
  Negative         `--destructive`
  Stroke           `--border`
  Input            `--input`

Potential additional roles:

-   `--positive`
-   `--positive-foreground`
-   `--notification`
-   `--notification-foreground`
-   `--link`
-   `--link-hover`
-   `--link-visited`

Do not expose every palette color globally unless it has a real semantic
role.

## 6. Component Model

### Primitive layer

Prefer existing shadcn/Radix implementations for Button, Input,
Checkbox, Radio, Select, Badge, Dialog, Dropdown Menu, and Table
primitives.

### Shared dashboard layer

Reuse or extend shared infrastructure for Sidebar, dashboard layout,
DataTable, Search, filters, sorting, actions, and status indicators.

Prefer `src/components/data-table` and `src/components/layout`.

### Feature layer

Feature-specific compositions belong under
`src/features/{feature}/components`.

## 7. Known Component States

Sorting: Unsorted, Ascending, Descending.

Actions: Edit, Delete, Reschedule, Archive. Destructive actions use
destructive semantic treatment.

Communication: Email, Phone, SMS.

Search: Default, Inactive.

Selection controls: Checkbox, Radio, selected/checked,
deselected/unchecked.

Use accessible Radix/shadcn behavior, not merely visual copies.

## 8. Tables

-   Use TanStack Table for data behavior.
-   Reuse `src/components/data-table`.
-   Keep sorting state explicit.
-   Use shared selection primitives.
-   Keep destructive actions semantically differentiated.
-   Avoid duplicated per-page table frameworks.

## 9. Forms and Filters

Use shared Input, Select, Checkbox, Radio, and Search primitives.
Implement visual states through variants and semantic tokens.

## 10. Layout

The observed reference frame is 1728 × 1040, but this is not a fixed
application viewport.

Keep the implementation responsive and reuse existing layout/sidebar
infrastructure. Do not create a fixed-position pixel copy.

## 11. Typography

Detailed Figma typography values have not been verified.

The repository currently exposes Inter and Manrope. Preserve existing
repository typography conventions until typography is deliberately
verified or redesigned.

## 12. Spacing

A complete Figma spacing scale has not been verified.

Use the existing Tailwind spacing scale and avoid arbitrary values
unless a verified requirement cannot reasonably be represented
otherwise.

## 13. Radius

A Figma radius system has not been verified. Preserve the repository's
existing radius token architecture until an explicit design decision is
made.

## 14. Shadows / Effects

An effect style named `Shade Line` was observed, but exact values were
not captured. Do not invent its CSS implementation.

## 15. Dark Mode

No verified Figma dark-mode design exists.

Focus initial migration on the light theme, preserve existing dark-mode
architecture, and treat any dark redesign as a separate task.

## 16. Figma References

Community source:

`https://www.figma.com/community/file/1136286099350449583/dashboard-of-appointments`

Duplicated file:

`https://www.figma.com/design/MRFz8tPkuGz0qTy2mzbhFl/Dashboard-of-Appointments--Community-`

Known nodes:

-   Dashboard frame `342:4402`
-   Components area `342:3846`

## 17. Migration Strategy

1.  Preserve and document repository architecture.
2.  Map verified colors into the light semantic theme.
3.  Adapt existing primitive variants.
4.  Adapt shared table/layout/dashboard infrastructure.
5.  Build Dashboard of Appointments as a reference implementation.
6.  Validate system consistency.
7.  Build future dashboards using the resulting design system without
    routine Figma access.
