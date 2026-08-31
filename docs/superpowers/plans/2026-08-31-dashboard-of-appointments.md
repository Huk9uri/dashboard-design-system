# Dashboard of Appointments Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Figma `Dashboard of Appointments`를 현재 design system의 첫 reference feature로 구현한다.

**Architecture:** 기존 `AuthenticatedLayout`, layout components, shared DataTable infrastructure와 shadcn/Radix primitives를 조합한다. Appointment business model, filters, columns, actions와 dialog state는 `src/features/appointments`에 유지하고 shared layer를 추가 확장하지 않는다.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Radix UI, TanStack Router, TanStack Table, Zod, Vitest Browser/Playwright

**Spec:** `AGENTS.md`, `HANDOFF.md`, `DESIGN_SYSTEM.md`, Figma dashboard node `342:4402`, components node `342:3846`

## Global Constraints

- Pixel copy보다 design-system composition을 우선한다.
- 기존 primitive → shared infrastructure → feature component 순서로 재사용한다.
- 기존 DataTable, DataTableToolbar, Layout, Sidebar, Header, Main을 사용한다.
- Radix/shadcn primitive를 복제하지 않는다.
- JSX/TSX에 hardcoded HEX를 추가하지 않는다.
- `src/styles/theme.css` semantic tokens를 사용한다.
- Figma에서 검증되지 않은 spacing, typography, state 또는 shadow 값을 생성하지 않는다.
- Appointment-specific semantics는 `src/features/appointments`에 둔다.
- `useReactTable`과 URL state는 appointments feature가 소유한다.
- `Show Empty`, 실제 Edit/Reschedule form, 신규 status Badge variant는 최초 구현 범위에서 제외한다.
- 구현은 TDD로 진행하고 각 task에서 failing test를 먼저 확인한다.

---

## SCREEN STRUCTURE

```text
AuthenticatedLayout
├── AppSidebar
│   └── Appointments navigation item
└── AppointmentsPage
    ├── Header
    │   ├── SidebarTrigger
    │   ├── Search
    │   ├── ThemeSwitch
    │   ├── ConfigDrawer
    │   └── ProfileDropdown
    └── Main
        ├── AppointmentsPageHeader
        │   ├── Title: Appointments
        │   └── New Appointment button
        ├── AppointmentDateControls
        │   ├── Today
        │   ├── Previous/Next date
        │   └── Selected date
        ├── AppointmentsTable
        │   ├── DataTableToolbar
        │   │   ├── Text search
        │   │   ├── Insurance/status filters
        │   │   ├── Reset
        │   │   ├── Hide visited
        │   │   └── Column visibility
        │   ├── DataTable
        │   └── DataTablePagination
        └── AppointmentsDialogs
            └── Delete confirmation
```

Figma sidebar에서 확인되는 Patients, Statistics, Settings의 route는 Phase 5 범위에 포함하지 않는다. 기존 sidebar 전체를 Figma 전용 구조로 교체하지 않고 Appointments navigation item만 추가한다.

## REUSE

| Element | Existing file | Reason |
|---|---|---|
| App shell | `src/components/layout/authenticated-layout.tsx` | Sidebar provider, responsive inset, skip link 유지 |
| Header | `src/components/layout/header.tsx` | 기존 feature header composition 유지 |
| Main | `src/components/layout/main.tsx` | responsive width와 spacing convention 유지 |
| Global search | `src/components/search.tsx` | Header command search로 유지; table filter와 분리 |
| Table renderer | `src/components/data-table/data-table.tsx` | 기존 TanStack instance를 받는 shared renderer |
| Toolbar | `src/components/data-table/toolbar.tsx` | text/faceted filters, reset, visibility, action slots 지원 |
| Column header | `src/components/data-table/column-header.tsx` | unsorted/ascending/descending 및 `aria-sort` 지원 |
| Pagination | `src/components/data-table/pagination.tsx` | 기존 pagination controls 재사용 |
| Primitives | `src/components/ui` | Button, Checkbox, Badge, Calendar, DropdownMenu 등 재사용 |
| Confirmation | `src/components/confirm-dialog.tsx` | destructive confirmation과 focus return 지원 |

## COMPOSE

- `Appointments`: Provider, Header, Main, Table, Dialogs를 조합한다.
- `AppointmentsPageHeader`: semantic heading과 기존 Button을 feature 내부에서 조합한다.
- `AppointmentDateControls`: Button, Popover, Calendar primitive를 feature 내부에서 조합한다. 기존 `DatePicker`는 미래 날짜를 막으므로 appointment navigation에 직접 사용하지 않는다.
- `AppointmentsTable`: feature에서 `useReactTable`과 URL state를 구성한 뒤 shared `DataTable`에 전달한다.
- `AppointmentStatus`: 기존 Badge `outline` 또는 `secondary`와 text/icon을 조합한다.
- `AppointmentRowActions`: DropdownMenu, ConfirmDialog, 기존 toast pattern을 조합한다.

## ADD

- `/appointments` authenticated route
- Appointments feature entry와 provider
- Appointment schema와 최소 mock data
- Date navigation control
- Table column definitions와 table composition
- Row action menu와 Delete confirmation orchestration
- Sidebar의 Appointments navigation item
- Feature-level browser/accessibility tests

새 shared component나 primitive는 추가하지 않는다.

## FEATURE FILE STRUCTURE

```text
src/features/appointments/
├── components/
│   ├── appointment-date-controls.tsx
│   ├── appointment-status.tsx
│   ├── appointments-columns.tsx
│   ├── appointments-dialogs.tsx
│   ├── appointments-provider.tsx
│   ├── appointments-table.tsx
│   ├── data-table-row-actions.tsx
│   └── appointments-table.accessibility.test.tsx
├── data/
│   ├── appointments.ts
│   ├── data.ts
│   ├── schema.test.ts
│   └── schema.ts
└── index.tsx

src/routes/_authenticated/appointments/
└── index.tsx
```

별도 `hooks/`, `schema/`, service 또는 API layer는 만들지 않는다.

## DATA MODEL

```ts
type AppointmentStatus = 'scheduled' | 'not-confirmed' | 'visited'
type CommunicationType = 'email' | 'phone' | 'sms'

type Appointment = {
  id: string
  // Repository convention: parsed with z.coerce.date() and used as Date at runtime.
  startsAt: Date
  endsAt: Date
  patient: string
  insurance: string
  test: string
  technician: string
  location: string
  status: AppointmentStatus
  communication: CommunicationType
}
```

- `startsAt`은 선택 날짜, 표시 시간과 정렬에 사용한다.
- `startsAt`과 `endsAt`은 기존 users schema와 동일하게 `z.coerce.date()`로 parse한다.
- Route의 selected date는 timezone 변환이 없는 local calendar date `YYYY-MM-DD` 문자열로 유지한다.
- Figma dashboard의 STATUS 열에 `Visited`가 표시되고 `Hide visited` control이 함께 존재하므로 `status: 'visited'`가 해당 조건을 담당한다.
- `id`는 row key, selection과 action 식별에 사용한다.
- Mock data는 status, communication과 Figma에서 확인된 보험 종류를 표현할 수 있는 최소 수량만 둔다.
- Billing, diagnosis, notes 등 화면에 없는 business field는 추가하지 않는다.

## TABLE DESIGN

| Key | Label | Sortable | Filterable | Cell composition | Alignment |
|---|---|---:|---:|---|---|
| `select` | 없음 | 아니요 | 아니요 | Checkbox | center |
| `startsAt` | Time | 예 | date control | 시작–종료 시간 | start |
| `patient` | Patient | 미검증/비활성 | global text | text | start |
| `insurance` | Insurance | 미검증/비활성 | faceted | text | start |
| `test` | Test | 미검증/비활성 | global text | truncated text | start |
| `technician` | Technician | 미검증/비활성 | 선택하지 않음 | text | start |
| `location` | Location | 미검증/비활성 | 아니요 | truncated text | start |
| `status` | Status | 미검증/비활성 | faceted | Badge composition | start |
| `communication` | 시각적 label 없음 | 아니요 | 아니요 | icon-only Button | center |
| `actions` | 시각적 label 없음 | 아니요 | 아니요 | Dropdown trigger | end |

Figma에서 sorting state와 Time header 표현만 확인되므로 최초 구현에서는 Time만 sortable로 둔다. Communication과 Actions header에는 `sr-only` accessible name을 제공한다.

## SEARCH / FILTER

- Text search는 `DataTableToolbar` global filter를 사용한다.
- Global Header Search와 table text search는 독립 상태로 유지한다.
- Insurance와 status만 faceted filter로 제공한다.
- Filter option은 `src/features/appointments/data/data.ts`에 둔다.
- Selected date와 date navigation은 toolbar extension point로 주입하고 filtering state는 feature가 소유한다.
- Hide visited는 appointment status filter를 변경하는 feature control로 구현한다.
- Reset은 text 및 faceted filters를 초기화하되 selected date는 유지한다.
- Column visibility는 기존 `DataTableViewOptions`를 사용하며 selection/actions column은 숨길 수 없게 한다.
- Figma의 Show Empty 의미가 검증되지 않았으므로 최초 구현에서 제외한다.

## ROW ACTIONS

| Action | Composition | Initial behavior |
|---|---|---|
| Edit | DropdownMenuItem | form이 검증되지 않아 placeholder toast |
| Reschedule | DropdownMenuItem | date/time form이 검증되지 않아 placeholder toast |
| Archive | DropdownMenuItem | archive contract가 없어 placeholder toast |
| Delete | destructive DropdownMenuItem + ConfirmDialog | 대상 확인 후 mock submission/notification |

- Delete만 destructive semantic을 사용한다.
- Trigger는 `Open actions for {patient}` accessible name을 갖는다.
- Delete confirmation을 닫으면 원래 trigger로 focus가 돌아간다.
- Backend mutation이나 존재하지 않는 form contract를 가장하지 않는다.

## VISUAL GAPS

현재 components/tokens로 표현한다:

- `Main`의 page width
- 기존 heading/body hierarchy
- 기존 `gap-4 sm:gap-6` section spacing
- 기존 table density
- `border-border`
- 기존 radius architecture
- 기존 typography convention
- 기존 icon sizing과 icon-only Button

추가 확인 전에는 구현하지 않는다:

- 정확한 table row height와 column width
- 정확한 typography 값
- `Shade Line` shadow 값
- Search inactive의 opacity와 interaction 의미
- Show Empty의 business 의미
- status별 신규 palette/Badge variant
- date formatting과 timezone의 별도 product requirement
- action icon이 hover/selected 상태에서만 보이는지 여부

## RESPONSIVE STRATEGY

- Desktop: expanded sidebar, 모든 주요 table column, header/date/new appointment controls를 상위 content hierarchy에 배치한다.
- Tablet: 기존 sidebar collapse를 사용하고 header/toolbar를 wrap한다. 보조 column은 column visibility로 숨길 수 있게 한다.
- Mobile: 기존 Sidebar Sheet를 사용한다. Card list를 새로 만들지 않고 horizontal table overflow와 column visibility를 유지한다.
- 모든 viewport에서 primary controls의 DOM/focus 순서를 동일하게 유지한다.
- Figma에 없는 bottom action bar나 mobile navigation을 설계하지 않는다.
- Responsive test는 Figma에 없는 visual snapshot을 검증하지 않는다. Horizontal overflow, 필수 control 접근 가능성, 기존 sidebar behavior, keyboard/focus accessibility만 검증한다.

## IMPLEMENTATION ORDER

### Task 1: Route and feature skeleton

**Files:**
- Create: `src/routes/_authenticated/appointments/index.tsx`
- Create: `src/features/appointments/index.tsx`
- Create: `src/features/appointments/components/appointments-provider.tsx`
- Modify: `src/components/layout/data/sidebar-data.ts`
- Test: `src/features/appointments/appointments-page.test.tsx`

**Interfaces:**
- Produces route `/appointments` and feature component `Appointments`.
- Search schema owns `page`, `pageSize`, `filter`, `insurance`, `status`, and local-date `date` values.

- [ ] Write a failing browser test that renders the authenticated feature composition and finds heading `Appointments`.
- [ ] Run `npm test -- src/features/appointments/appointments-page.test.tsx`; expect failure because the feature does not exist.
- [ ] Add the route search schema, provider, Header/Main composition, and sidebar item.
- [ ] Re-run the focused test and `npx tsc -b --pretty false`; expect both to pass.
- [ ] Review the diff to confirm no alternate layout/sidebar system was introduced.

### Task 2: Appointment schema and mock data

**Files:**
- Create: `src/features/appointments/data/schema.ts`
- Create: `src/features/appointments/data/schema.test.ts`
- Create: `src/features/appointments/data/data.ts`
- Create: `src/features/appointments/data/appointments.ts`

**Interfaces:**
- Produces `appointmentSchema`, `Appointment`, `AppointmentStatus`, `CommunicationType`, `appointmentStatuses`, `insuranceOptions`, and `appointments`.

- [ ] Write schema tests for a complete valid row and rejection of missing display fields.
- [ ] Run `npm test -- src/features/appointments/data/schema.test.ts`; expect missing-module failure.
- [ ] Implement the exact minimum model defined in DATA MODEL using `z.coerce.date()` for `startsAt` and `endsAt`.
- [ ] Add compact mock rows covering scheduled, not-confirmed, visited and email/phone/SMS.
- [ ] Re-run the focused schema tests; expect pass.

### Task 3: Shared DataTable composition and columns

**Files:**
- Create: `src/features/appointments/components/appointments-columns.tsx`
- Create: `src/features/appointments/components/appointment-status.tsx`
- Create: `src/features/appointments/components/appointments-table.tsx`
- Test: `src/features/appointments/components/appointments-table.accessibility.test.tsx`

**Interfaces:**
- Consumes `Appointment[]` and an existing route `search`/`navigate` pair.
- Produces `AppointmentsTable` that owns `useReactTable` and passes its instance to shared `DataTable`.

- [ ] Write failing tests for visible columns, Time sorting, row selection, `aria-sort`, and `aria-selected`.
- [ ] Run the focused accessibility test; expect failure because columns/table do not exist.
- [ ] Define the exact TABLE DESIGN columns and enable sorting only for `startsAt`.
- [ ] Implement `AppointmentStatus` with existing Badge variants only.
- [ ] Compose `AppointmentsTable` from DataTable, DataTableToolbar and DataTablePagination without moving `useReactTable` into shared code.
- [ ] Re-run the focused tests; expect pass.

### Task 4: Date, search and categorical filters

**Files:**
- Create: `src/features/appointments/components/appointment-date-controls.tsx`
- Modify: `src/features/appointments/components/appointments-table.tsx`
- Modify: `src/routes/_authenticated/appointments/index.tsx`
- Test: `src/features/appointments/components/appointments-table.accessibility.test.tsx`

**Interfaces:**
- `AppointmentDateControls` consumes `date: string` and callbacks for previous, next and today.
- DataTableToolbar consumes appointment filters and receives feature controls through its existing action slots.

- [ ] Add failing tests for text filtering, insurance/status faceting, Hide visited, reset, and date navigation.
- [ ] Run the focused test; expect the new controls to be absent.
- [ ] Bind route search state through the existing table URL-state convention.
- [ ] Compose Button, Popover and Calendar for date navigation without using the past-only DatePicker restriction.
- [ ] Add insurance/status filters and Hide visited control from feature-owned option data.
- [ ] Re-run the focused tests; expect pass and unchanged date after Reset.

### Task 5: Row actions and destructive confirmation

**Files:**
- Create: `src/features/appointments/components/data-table-row-actions.tsx`
- Create: `src/features/appointments/components/appointments-dialogs.tsx`
- Modify: `src/features/appointments/components/appointments-provider.tsx`
- Modify: `src/features/appointments/components/appointments-columns.tsx`
- Test: `src/features/appointments/components/appointments-table.accessibility.test.tsx`

**Interfaces:**
- Provider owns the active action, current appointment and focus-return element.
- Row actions expose Edit, Reschedule, Archive and destructive Delete.

- [ ] Add failing tests for trigger accessible name, four menu actions, Delete destructive variant, confirmation dialog, and focus return.
- [ ] Run the focused test; expect row actions to be absent.
- [ ] Implement Edit/Reschedule/Archive placeholder notifications without creating unverified forms.
- [ ] Implement Delete with existing ConfirmDialog and feature provider state.
- [ ] Re-run the focused tests; expect pass.

### Task 6: Visual and responsive refinement

**Files:**
- Modify: `src/features/appointments/index.tsx`
- Modify: `src/features/appointments/components/appointment-date-controls.tsx`
- Modify: `src/features/appointments/components/appointments-table.tsx`
- Test: `src/features/appointments/appointments-page.test.tsx`

**Interfaces:**
- Preserves existing Header/Main/DataTable markup and semantic tokens.

- [ ] Add assertions for heading hierarchy, horizontal table overflow, essential control availability, existing sidebar behavior, and keyboard/focus order.
- [ ] Run the focused page test and confirm the behavior/accessibility assertions fail before layout composition is complete.
- [ ] Apply only existing Tailwind scale values and semantic classes needed for wrapping and overflow.
- [ ] Confirm no hardcoded HEX, new shadow, fixed 1728×1040 viewport, or mobile card system was added.
- [ ] Re-run the focused tests; expect pass.

### Task 7: Final accessibility and repository verification

**Files:**
- Modify only files implicated by a failing verification.

- [ ] Run appointments-focused tests and confirm all pass.
- [ ] Run `npm run lint`; expect zero errors.
- [ ] Run `npx tsc -b --pretty false`; expect exit code 0.
- [ ] Run `npm test`; expect all repository tests to pass.
- [ ] Run `npm run build`; expect exit code 0.
- [ ] Run `git diff --check`; expect no whitespace errors.
- [ ] Review the final diff against Global Constraints and confirm shared infrastructure was not expanded beyond existing extension points.

## RISKS

- Show Empty의 의미가 불명확하므로 최초 구현에서 제외한다.
- Edit/Reschedule form 화면이 없으므로 placeholder 이상을 구현하면 Figma 추측이 된다.
- Status color 체계가 충분히 검증되지 않아 기존 Badge에 제한한다.
- 기존 DatePicker의 미래 날짜 제한은 appointment navigation 요구와 맞지 않는다.
- 긴 Test/Location 값은 좁은 화면에서 horizontal overflow를 유발할 수 있다.
- URL date는 UTC ISO timestamp가 아니라 local calendar date 문자열로 직렬화해 날짜 이동을 방지해야 한다.
- 현재 worktree에는 Phase 2–4 변경이 미커밋 상태로 있으므로 task별 diff 범위를 엄격히 관리해야 한다.

## READY TO IMPLEMENT

이 계획은 Phase 5 최초 구현 범위를 다음과 같이 고정한다.

- 포함: route, feature shell, mock model/data, table, filters, date controls, row actions, Delete confirmation, accessibility, responsive degradation.
- 제외: Show Empty, backend/API, 실제 Edit/Reschedule forms, 신규 status variant, 별도 mobile layout, shared infrastructure 재설계.
