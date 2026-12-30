# Remember?

Une application web légère, côté client, pour réviser des fiches de révision (flashcards) en tirant au sort des mots-clés.

## Fonctionnalités

- **Chargement des paquets depuis GitHub :** Parcourez, filtrez et sélectionnez un ou plusieurs fichiers ou dossiers `.csv` / `.txt` directement depuis le répertoire `decks/`.
- **Import local & saisie manuelle :** Ouvrez un fichier `.csv` ou `.txt`, glissez-déposez-le dans la zone de texte ou collez votre propre liste.
- **Tirage aléatoire de mots-clés :** Affiche un nombre configurable de mots-clés aléatoires (de 3 à 10) sous forme de boutons cliquables. Cliquez sur un mot-clé pour afficher sa réponse (verso) dans une fenêtre modale.
- **Mode projection :** Un bouton dédié dans la vue de révision permet d'activer un affichage adapté à la projection (état enregistré dans `localStorage`).
- **Confirmation en deux clics pour « Tout effacer » :** Le bouton **Tout effacer** demande une seconde confirmation (sous 4 secondes) avant de vider la zone de texte et les paquets cochés.
- **Paramètres personnalisables :**
  - **Délimiteur :** Détection automatique, point-virgule (`;`), barre oblique (`/`), virgule (`,`) ou tabulation (`\t`).
  - **Langue :** Anglais (`en`) et Français (`fr`).
  - **Nombre de mots-clés :** De 3 à 10 mots-clés tirés par tour.
  - **Inverser recto et verso :** Échangez la question et la réponse.
  - **Thème :** Mode sombre et mode clair (enregistré dans `localStorage`).

## Utilisation

1. Ouvrez `index.html` dans votre navigateur (ou servez le dépôt via GitHub Pages / un serveur statique local).
2. Sélectionnez un ou plusieurs paquets dans l'arborescence et cliquez sur **Charger la sélection dans la zone de texte**, ou collez / importez votre propre fichier CSV/texte.
3. Ajustez les paramètres via l'icône **⚙️** si nécessaire.
4. Cliquez sur **Commencer** pour tirer des mots-clés aléatoires.
5. Cliquez sur n'importe quel mot-clé pour révéler sa réponse, sur **Mode projection** pour adapter l'affichage, ou sur **🎲 Tirer à nouveau** pour obtenir un nouveau tirage.

## Structure du projet

- `index.html` — Structure de l'interface (vue de configuration, vue des mots-clés, modales).
- `main.js` — Logique de l'application, gestion des paramètres, import de fichiers et tirage des mots-clés.
- `csv.js` — Détection du délimiteur et analyseur CSV.
- `tree.js` — Explorateur d'arborescence des paquets GitHub.
- `i18n.js` — Traductions (anglais / français).
- `styles.css` — Styles et thèmes (clair / sombre).
- `decks/` — Dossier contenant les paquets de fiches.
