# Remember?

[English](#english) | [Français](#français)

---

## English

A lightweight, client-side web application for reviewing flashcards and memorizing key concepts through random keyword draws.

### Features

- **GitHub Deck Browser**: Browse, filter, expand/collapse, and select one or multiple `.csv` / `.txt` decks directly from the repository's `decks/` folder.
- **Local Import & Paste**: Paste CSV/text lists directly, open a local `.csv` or `.txt` file, or drag and drop a file into the text area.
- **Random Keyword Draw**: Draws a configurable number of random keywords (3 to 10) from your active list. Click any keyword chip to reveal its back/answer in a modal.
- **Flexible Parsing**: Supports auto-detection or manual selection of delimiters (`;`, `/`, `,`, or Tab), including quoted multi-line fields.
- **Customizable Settings**:
  - **Keyword count**: Choose between 3 and 10 keywords per draw.
  - **Swap sides**: Flip front and back sides.
  - **Language**: English (`en`) and French (`fr`) interface.
  - **Theme**: Dark and light mode toggle, saved in `localStorage`.

### Project Structure

- `index.html` — Main HTML layout (setup view, keywords view, settings & verso modals)
- `main.js` — Application state, UI events, theme/settings persistence, and keyword drawing
- `tree.js` — GitHub repository deck tree browser
- `csv.js` — Delimiter detection and CSV parser
- `i18n.js` — English and French translations
- `styles.css` — Styling and dark/light theme variables
- `decks/` — Repository flashcard decks

### Usage

1. Open `index.html` via a local web server (e.g. `npx serve` or GitHub Pages) since it uses ES modules (`type="module"`).
2. Select decks from the tree and click **Load selection into text area**, or paste/drop your own CSV list.
3. Adjust delimiter, language, keyword count, or side-swapping in **Settings (⚙️)** if needed.
4. Click **Start** to draw random keywords, click any keyword to view its answer, and use **🎲 Draw again** for a new set.

---

## Français

Une application web légère, côté client, pour réviser des flashcards et mémoriser des concepts clés grâce à des tirages aléatoires de mots-clés.

### Fonctionnalités

- **Explorateur de decks GitHub** : Parcourez, filtrez, dépliez/repliez et sélectionnez un ou plusieurs fichiers `.csv` / `.txt` directement depuis le dossier `decks/` du dépôt.
- **Importation locale et collage** : Collez des listes CSV/texte directement, ouvrez un fichier local `.csv` ou `.txt`, ou glissez-déposez un fichier dans la zone de texte.
- **Tirage aléatoire de mots-clés** : Tire un nombre configurable de mots-clés aléatoires (de 3 à 10) depuis votre liste active. Cliquez sur n'importe quel mot-clé pour révéler son verso/réponse dans une fenêtre modale.
- **Analyse flexible** : Prend en charge la détection automatique ou la sélection manuelle des séparateurs (`;`, `/`, `,` ou Tabulation), y compris les champs multi-lignes entre guillemets.
- **Paramètres personnalisables** :
  - **Nombre de mots-clés** : Choisissez entre 3 et 10 mots-clés par tirage.
  - **Inverser recto/verso** : Inversez les faces avant et arrière.
  - **Langue** : Interface en anglais (`en`) et en français (`fr`).
  - **Thème** : Bascule entre le mode sombre et le mode clair, sauvegardé dans `localStorage`.

### Structure du projet

- `index.html` — Structure HTML principale (vue de configuration, vue des mots-clés, modales de paramètres et de verso)
- `main.js` — État de l'application, événements d'interface, persistance du thème/paramètres et tirage des mots-clés
- `tree.js` — Explorateur d'arborescence des decks du dépôt GitHub
- `csv.js` — Détection du séparateur et analyseur CSV
- `i18n.js` — Traductions en anglais et en français
- `styles.css` — Styles et variables de thèmes sombre/clair
- `decks/` — Paquets de flashcards du dépôt

### Utilisation

1. Ouvrez `index.html` via un serveur web local (par ex. `npx serve` ou GitHub Pages) car l'application utilise des modules ES (`type="module"`).
2. Sélectionnez des paquets dans l'arborescence et cliquez sur **Charger la sélection dans la zone de texte**, ou collez/déposez votre propre liste CSV.
3. Ajustez le séparateur, la langue, le nombre de mots-clés ou l'inversion recto/verso dans **Paramètres (⚙️)** si nécessaire.
4. Cliquez sur **Démarrer** pour tirer des mots-clés aléatoires, cliquez sur un mot-clé pour voir sa réponse et utilisez **🎲 Nouveau tirage** pour obtenir une nouvelle série.
