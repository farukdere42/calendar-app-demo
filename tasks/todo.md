# Calendar App — Todo Checklist

## Phase 1 — Scaffolding
- [x] **1.1** Create `tasks/todo.md` (this file)
  - AC: File exists
- [x] **1.2** Create `index.html` with shell, viewport meta, linked CSS + JS
  - AC: Opens in browser with no errors, correct `<title>`
- [x] **1.3** Create empty `style.css` and `app.js`
  - AC: No 404 errors in console

## Phase 2 — HTML Structure
- [x] **2.1** Add `#cal-header` (prev/next/today + `#month-label`)
  - AC: Three buttons and heading visible
- [x] **2.2** Add `#day-labels` (Sun–Sat, 7 divs)
  - AC: Seven labels in a row
- [x] **2.3** Add empty `#cal-grid` container
  - AC: Container in DOM
- [x] **2.4** Add `#modal-overlay` with full form (all fields, all buttons)
  - AC: Modal HTML exists with correct IDs; hidden on load

## Phase 3 — CSS
- [x] **3.1** Reset, custom properties, body/app base layout
  - AC: White page, system font, no default margins
- [x] **3.2** Header flexbox
  - AC: Month label centered, buttons flanking, ~60px height
- [x] **3.3** Grid columns `repeat(7, 1fr)` for labels + grid
  - AC: Day labels align with columns
- [x] **3.4** Cell styles: base, `.other-month`, `.today`, `.cell-day-number`
  - AC: Borders visible, today highlighted, out-of-month muted
- [x] **3.5** `.event-chip` styles
  - AC: Blue pill with ellipsis overflow renders in cells
- [x] **3.6** Modal overlay + card
  - AC: `.hidden` toggle shows/hides correctly
- [x] **3.7** Form fields, labels, error messages, buttons
  - AC: Full-width fields, labels above, red errors below
- [x] **3.8** Responsive breakpoint at 600px
  - AC: Narrow screens: smaller cells, full-screen modal, chips truncated

## Phase 4 — JS: Storage & State
- [x] **4.1** `Storage` module
  - AC: `load()` returns `[]` on first run; `add()` persists across refresh
- [x] **4.2** `State` module
  - AC: `init()` sets today's month/year and loads events from storage

## Phase 5 — JS: Render
- [x] **5.1** `Render.renderCalendar()` — header label
  - AC: `#month-label` shows correct "Month YYYY"
- [x] **5.2** Cell generation (leading/current/trailing)
  - AC: 35 or 42 cells; first day of month lands on correct weekday
- [x] **5.3** `.today`, `.other-month`, `data-date` attributes
  - AC: Today cell highlighted; out-of-month cells muted
- [x] **5.4** Event chips rendered in matching cells
  - AC: Stored events appear as chips on correct dates

## Phase 6 — JS: Modal
- [x] **6.1** `Modal.openAdd(dateStr)` and `Modal.close()`
  - AC: Clicking cell opens modal with date pre-filled; Escape/Cancel closes cleanly
- [x] **6.2** `Modal.openEdit(eventId)` — populate all fields, show Delete button
  - AC: Clicking chip opens modal with all fields populated
- [x] **6.3** `Modal.getFormData()`
  - AC: Returns trimmed values as a plain object

## Phase 7 — JS: Validation & Save
- [x] **7.1** `Validation.validate(formData)`
  - AC: Empty title → `{valid:false, errors:{title:"Title is required."}}`; valid data → `{valid:true, errors:{}}`
- [x] **7.2** Form submit: validate → errors OR save + re-render + close
  - AC: Empty form shows inline error; valid data adds chip to calendar
- [x] **7.3** Edit save: update existing event
  - AC: Changing title and saving updates the chip text
- [x] **7.4** Delete: confirm → remove → re-render → close
  - AC: Browser confirm on delete; confirming removes chip

## Phase 8 — JS: Event Wiring
- [x] **8.1** Wire prev/next/today buttons
  - AC: Navigation changes month; Today snaps to current month
- [x] **8.2** Delegated click on `#cal-grid` for cells and chips
  - AC: Cell click → Add modal; chip click → Edit modal (no bubbling to cell)
- [x] **8.3** Close behaviors: X button, Cancel, click-outside overlay, Escape key
  - AC: All four paths hide modal without saving
- [x] **8.4** `DOMContentLoaded` bootstrap
  - AC: Page loads fully functional with no console errors

## Phase 9 — Polish & Edge Cases
- [x] **9.1** Month boundary navigation (Dec→Jan year rollover, Jan→Dec)
  - AC: Year increments/decrements correctly
- [x] **9.2** localStorage persistence: add event, refresh, chip reappears
  - AC: Events survive page refresh
- [x] **9.3** Validation edge cases: end before start, empty title, invalid date
  - AC: Each shows the correct inline error
- [x] **9.4** Mobile layout at 375px width
  - AC: All 7 columns visible, no horizontal scroll, modal full-screen

## Phase 10 — README
- [x] **10.1** Create `README.md` with title, features, tech stack, getting started, usage, project structure, and license

## Review

All 34 tasks completed. Four files created:

| File | What it does |
|---|---|
| `tasks/todo.md` | This checklist |
| `index.html` | App shell: header, day-label row, grid container, modal with full form |
| `style.css` | CSS Grid layout, cell styles, event chips, modal, responsive 600px breakpoint |
| `app.js` | IIFE with Storage, State, Render, Modal, Validation, Events modules |

Key decisions made during implementation:
- Used IIFE (not ESM) so the app opens directly from `file://` with no dev server
- Single `Render.renderCalendar()` does a full re-render on every state change — simple and correct for a 42-cell grid
- Event delegation on `#cal-grid` means one listener handles all cell/chip clicks
- `Storage.update()` / `Storage.remove()` always go through `localStorage` to keep persistence consistent
- `window.confirm()` used for delete confirmation — minimal and universally supported
