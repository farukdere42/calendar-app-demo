---
name: calendar-app project overview
description: Tech stack, architecture, and key facts about the calendar-app-demo project for use when updating docs or answering questions
type: project
---

Pure HTML/CSS/JS monthly calendar app. No npm, no bundler, no server — opens directly from `index.html` via `file://`.

**Why:** Written in ES5 (not ESM) specifically so it runs without a dev server.

**How to apply:** Never suggest `npm install` or a dev server for setup instructions. The only prerequisite is a browser.

## Files

- `index.html` — page shell, calendar grid container, modal form
- `style.css` — all styles including responsive 600px breakpoint
- `app.js` — IIFE with six modules: Storage, State, Render, Modal, Validation, Events
- `tasks/todo.md` — full dev log (Phases 1–12)

## Tech stack

- HTML5, CSS3 (Flexbox + Grid), Vanilla JS (ES5)
- Browser `localStorage` for persistence (key: `calendarApp_events`)

## Features (verified in code)

- Monthly calendar grid, prev/next/today navigation
- Today's date highlighted (blue circle on day number)
- Click a day cell to add an event; click an event chip to edit
- Event fields: title (required, max 80 chars), date (required), start time, end time, description (max 500 chars)
- Events within a day sorted by startTime
- Delete with window.confirm confirmation
- localStorage persistence across page refreshes
- Form validation: required title, valid date, end time must be >= start time
- Responsive layout: 600px breakpoint; on mobile, chips 4+ are hidden, modal goes full-screen
- Keyboard accessible: role="button" + tabindex on cells/chips, Enter/Space activates, focus trap in modal, focus returns to trigger on close

## GitHub URL

https://github.com/farukdere42/calendar-app-demo.git

## License

MIT
