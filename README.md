# Remember?

A lightweight, client-side web application for reviewing flashcards and memorizing key concepts through random keyword draws.

## Features

- **GitHub Deck Browser**: Browse, filter, expand/collapse, and select one or multiple `.csv` / `.txt` decks directly from the repository's `decks/` folder.
- **Local Import & Paste**: Paste CSV/text lists directly, open a local `.csv` or `.txt` file, or drag and drop a file into the text area.
- **Random Keyword Draw**: Draws a configurable number of random keywords (3 to 10) from your active list. Click any keyword chip to reveal its back/answer in a modal.
- **Flexible Parsing**: Supports auto-detection or manual selection of delimiters (`;`, `/`, `,`, or Tab), including quoted multi-line fields.
- **Customizable Settings**:
  - **Keyword count**: Choose between 3 and 10 keywords per draw.
  - **Swap sides**: Flip front and back sides.
  - **Language**: English (`en`) and French (`fr`) interface.
  - **Theme**: Dark and light mode toggle, saved in `localStorage`.

## Project Structure

- `index.html` — Main HTML layout (setup view, keywords view, settings & verso modals)
- `main.js` — Application state, UI events, theme/settings persistence, and keyword drawing
- `tree.js` — GitHub repository deck tree browser
- `csv.js` — Delimiter detection and CSV parser
- `i18n.js` — English and French translations
- `styles.css` — Styling and dark/light theme variables
- `decks/` — Repository flashcard decks

## Usage

1. Open `index.html` via a local web server (e.g. `npx serve` or GitHub Pages) since it uses ES modules (`type="module"`).
2. Select decks from the tree and click **Load selection into text area**, or paste/drop your own CSV list.
3. Adjust delimiter, language, keyword count, or side-swapping in **Settings (⚙️)** if needed.
4. Click **Start** to draw random keywords, click any keyword to view its answer, and use **🎲 Draw again** for a new set.
