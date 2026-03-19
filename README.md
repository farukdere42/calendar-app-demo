# Calendar App

A lightweight monthly calendar with event management — built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies, no build step.

## Screenshot

> Open `index.html` in any browser to see it in action.

## Features

- Monthly calendar view with Previous / Next navigation
- Add events to any day with a title, date, and optional time
- Edit existing events inline
- Delete events with one click
- Events persist across page reloads via `localStorage`
- Today's date is highlighted automatically

## Tech Stack

| Layer  | Technology                |
|--------|---------------------------|
| Markup | HTML5                     |
| Style  | CSS3 (Flexbox/Grid)       |
| Logic  | Vanilla JavaScript (ES5)  |
| Store  | Browser `localStorage`    |

No npm, no bundler, no server required.

## Getting Started

1. Clone or download the repository.
2. Open `index.html` in your browser.

```bash
git clone https://github.com/farukdere42/calendar-app-demo.git
cd calendar-app-demo
# then just open index.html in your browser
```

That's it — no `npm install`, no `npm start`.

## Usage

| Action           | How                                                   |
|------------------|-------------------------------------------------------|
| Navigate months  | Click **← Prev** or **Next →** in the header         |
| Add an event     | Click **+ Add Event**, fill in the form, click Save  |
| Edit an event    | Click the pencil icon on any event                   |
| Delete an event  | Click the trash icon on any event                    |

Events are saved automatically in your browser's `localStorage`.

## Project Structure

```
calendar-app-demo/
├── index.html      # App shell and modal markup
├── style.css       # All styling
├── app.js          # Calendar logic, event CRUD, localStorage
└── tasks/
    └── todo.md     # Development task log
```

## License

MIT — feel free to use, modify, and distribute.
