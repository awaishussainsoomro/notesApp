# Notes App

A browser-based notes app that lets you create, edit, and delete notes — with automatic saving via localStorage so your notes persist even after closing the browser.

## Features

- Create unlimited notes with a single click
- Edit notes directly in the browser (contenteditable)
- Delete individual notes with the delete button
- Notes are saved automatically to localStorage | no data loss on refresh or close
- Clean gradient UI with a responsive layout
- Zero dependencies | pure HTML, CSS, and JavaScript

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- Web Storage API (localStorage) | built into all modern browsers

## Demo

🔗 [Live Demo](https://awaishussainsoomro.github.io/notesApp/)

## Getting Started

No build tools or installation needed — this is a static frontend project.

1. Clone the repository
   ```bash
   git clone https://github.com/awaishussainsoomro/notesApp.git
   ```
2. Navigate into the project folder
   ```bash
   cd notesApp
   ```
3. Open `index.html` in your browser
   - Double-click the file, or
   - Use the **Live Server** extension in VS Code

## How It Works

1. Click **Create Note** to add a new note
2. Click inside the note and start typing — it saves automatically
3. Click the **delete icon** (bottom right of each note) to remove it
4. Close and reopen the browser — your notes are still there (saved in localStorage)

## Project Structure

```
notesApp/
├── index.html
├── style.css
├── app.js
├── images/
│   ├── notes.png
│   ├── edit.png
│   └── delete.png
└── README.md
```

## Future Improvements

- [ ] Add note titles
- [ ] Add ability to change note colors
- [ ] Add a search/filter feature
- [ ] Replace deprecated `execCommand` with modern Input Events API
- [ ] Add drag-and-drop to reorder notes

## License

This project is open source and available under the [MIT License](LICENSE).
