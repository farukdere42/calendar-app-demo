# Calendar App

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen?style=flat)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat)

A lightweight monthly calendar where you can add, edit, and delete events — built with pure HTML, CSS, and JavaScript. No frameworks, no build tools, no internet connection required.

---

## Table of Contents

- [About the App](#about-the-app)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
- [Example Usage](#example-usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## About the App

Calendar App is a simple, browser-based calendar that lets you keep track of personal events. You can click any day to add an event, give it a title, start and end times, and a short description. Your events are saved automatically in your browser, so they will still be there the next time you open the page.

This project is a great learning resource for anyone who wants to see how a real-world app is built using only the web's three core languages — HTML, CSS, and JavaScript — without reaching for a framework.

---

## Features

- **Monthly calendar view** — see all the days of the current month laid out in a familiar grid
- **Navigate between months** — step forward and backward one month at a time using the arrow buttons
- **Jump to today** — a "Today" button snaps the calendar back to the current month instantly
- **Today's date is highlighted** — the current day is visually distinguished so you can always find your place
- **Add events** — click any day cell to open a form and create a new event
- **Optional start and end times** — you can record what time an event begins and ends
- **Optional description** — add extra notes up to 500 characters
- **Events sorted by start time** — if a day has multiple events, they appear in chronological order
- **Edit events** — click any existing event to reopen the form and change its details
- **Delete events** — remove an event from the edit form with a single click and a confirmation prompt
- **Persistent storage** — events are saved in your browser's `localStorage`, so they survive page refreshes and browser restarts
- **Form validation** — the form checks for a required title, a valid date, and that the end time is not before the start time, and shows clear error messages if something is wrong
- **Responsive design** — the layout adapts to smaller screens (phones and tablets)
- **Keyboard accessible** — every interactive element can be reached and activated with a keyboard alone; the modal dialog traps focus correctly

---

## Tech Stack

| Technology | Role |
|---|---|
| **HTML5** | Page structure and the event form markup |
| **CSS3** — Flexbox and Grid | Layout, styling, and the responsive breakpoint |
| **Vanilla JavaScript (ES5)** | All calendar logic, event management, and DOM updates |
| **Browser `localStorage`** | Saving and loading events with no backend required |

No npm, no bundler, no server. The app opens directly from a file on your computer.

---

## Prerequisites

This project has **no dependencies to install**. All you need is:

- A modern web browser (Chrome, Firefox, Edge, or Safari)

That is it. You do not need Node.js, Python, or any other software.

---

## Setup Instructions

### Option A — Download the ZIP (easiest for beginners)

1. Go to the repository page on GitHub.
2. Click the green **Code** button, then click **Download ZIP**.
3. Unzip the downloaded file anywhere on your computer.
4. Open the unzipped folder and double-click `index.html`.

The calendar will open in your default browser immediately.

### Option B — Clone with Git

If you have [Git](https://git-scm.com/downloads) installed, you can use the terminal instead:

**Step 1 — Clone the repository**

This downloads a copy of the project to your computer.

```bash
git clone https://github.com/farukdere42/calendar-app-demo.git
```

**Step 2 — Navigate into the project folder**

```bash
cd calendar-app-demo
```

**Step 3 — Open the app**

On macOS:
```bash
open index.html
```

On Windows (Command Prompt or PowerShell):
```bash
start index.html
```

Or simply open your file manager, browse to the `calendar-app-demo` folder, and double-click `index.html`.

There is no `npm install` step and no development server to start. The app is ready to use the moment the file opens.

---

## Example Usage

### Adding an event

1. The calendar opens showing the current month. Today's date has a blue highlighted number.
2. Click any day cell — for example, click on the 25th.
3. A form appears. Type a title such as `Team lunch`.
4. The date is already filled in for you.
5. Optionally set a **Start Time** of `12:00` and an **End Time** of `13:00`.
6. Optionally add a **Description** such as `Ground floor meeting room`.
7. Click **Save**. The event appears as a small chip inside the day cell.

![Add Event Screenshot](./screenshots/add-event.png)

### Editing an event

1. Click the event chip (the small coloured label showing the event title).
2. The form reopens with all the existing details filled in.
3. Change the title or any other field.
4. Click **Save** to apply your changes.

### Deleting an event

1. Click the event chip to open the edit form.
2. Click the red **Delete** button.
3. A confirmation prompt appears — click **OK** to permanently remove the event.

### Navigating between months

- Click the **<** (left arrow) button in the header to go to the previous month.
- Click the **>** (right arrow) button to go to the next month.
- Click **Today** to jump back to the current month at any time.

---

## Project Structure

```
calendar-app-demo/
├── index.html      # Page shell: header, calendar grid container, and event modal
├── style.css       # All visual styling, including the responsive mobile layout
├── app.js          # All JavaScript: calendar rendering, event CRUD, localStorage
└── tasks/
    └── todo.md     # Development task log used during the build
```

The entire app lives in three files. There are no hidden folders, build artifacts, or configuration files to worry about.

**Inside `app.js`**, the code is organized into clearly named modules:

| Module | What it does |
|---|---|
| `Storage` | Reads and writes events to `localStorage` |
| `State` | Holds the current year, month, and event list in memory |
| `Render` | Builds the calendar grid and event chips in the DOM |
| `Modal` | Opens, populates, and closes the event form dialog |
| `Validation` | Checks form data and returns any error messages |
| `Events` | Wires all click and keyboard listeners to the above modules |

---

## Contributing

Contributions are welcome. If you find a bug or have an idea for a small improvement:

1. Fork the repository on GitHub.
2. Create a new branch for your change: `git checkout -b my-fix`
3. Make your change, keeping it focused and minimal.
4. Open a pull request with a clear description of what you changed and why.

Because the project deliberately uses no build tools, there is nothing to set up — just edit the three source files and open `index.html` to test your changes.

---

## License

MIT — free to use, modify, and distribute. See the [LICENSE](./LICENSE) file if present, or refer to the [MIT License text](https://opensource.org/licenses/MIT).
