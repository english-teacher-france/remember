export const TRANSLATIONS = {
  en: {
    themeToggleTitle: 'Toggle theme',
    clearAll: 'Clear all',
    decksLabel: 'GitHub repository decks (select one or more files / folders):',
    treeFilterPlaceholder: 'Filter decks…',
    expand: 'Expand',
    expandTitle: 'Expand all',
    collapse: 'Collapse',
    collapseTitle: 'Collapse all',
    uncheck: 'Uncheck',
    uncheckTitle: 'Uncheck all',
    searchingFiles: 'Searching for files...',
    loadSelected: 'Load selection into text area',
    csvInputLabel: 'Or paste your CSV / text list below:',
    uploadFile: '📁 Open file',
    fileLoadedToast: (name) => `Loaded ${name} ✓`,
    csvInputPlaceholder: 'Question 1 ; Answer 1\nQuestion 2 ; Answer 2\n"Question, with comma" ; "Answer on\ntwo lines"',
    settingsBtnTitle: 'Settings',
    settingsTitle: 'Settings',
    delimiterLabel: 'Delimiter: ',
    delimAuto: 'Auto-detect',
    delimSemicolon: 'Semicolon ( ; )',
    delimSlash: 'Slash ( / )',
    delimComma: 'Comma ( , )',
    delimTab: 'Tab',
    langLabel: 'Language: ',
    keywordCountLabel: 'Keywords: ',
    swapSidesLabel: 'Swap front and back',
    start: 'Start',
    changeList: 'Change list',
    changeListTitle: 'Back to home and change lists',
    drawBtn: '🎲 Draw again',
    drawBtnTitle: 'Draw new random keywords',
    closeModalTitle: 'Close',
    noRepoDetected: '(Detection active on GitHub Pages — or set MANUAL_GITHUB_USER / REPO in the script)',
    noDeckFilesFound: '(No .csv or .txt files found in /decks)',
    repoLoadError: '(Unable to load repository files)',
    noDeckMatches: 'No deck matches the filter.',
    noDeckSelected: 'No deck selected.',
    decksSelected: (n) => `${n} deck${n > 1 ? 's' : ''} selected.`,
    loading: 'Loading...',
    decksLoadedToast: (n) => `${n} deck${n > 1 ? 's' : ''} loaded ✓`,
    downloadError: (msg) => 'Error downloading: ' + msg,
    confirmClear: 'Click Clear all again to confirm.',
    confirmClearAction: 'Confirm clear',
    clearedToast: 'Content cleared.',
    projectionOff: 'Projection mode',
    projectionOn: 'Exit projection',
    answerTitle: 'Answer',
    drawnToast: 'New keywords drawn! 🎲',
    alertNoData: 'Please paste data or select a file.',
    alertNoValidCards: 'No valid cards found. Please check that your delimiter matches.'
  },
  fr: {
    themeToggleTitle: 'Basculer le thème',
    clearAll: 'Tout effacer',
    decksLabel: 'Decks du dépôt GitHub (cochez un ou plusieurs fichiers / dossiers) :',
    treeFilterPlaceholder: 'Filtrer les decks…',
    expand: 'Déplier',
    expandTitle: 'Tout déplier',
    collapse: 'Replier',
    collapseTitle: 'Tout replier',
    uncheck: 'Décocher',
    uncheckTitle: 'Tout décocher',
    searchingFiles: 'Recherche des fichiers...',
    loadSelected: 'Charger la sélection dans la zone de texte',
    csvInputLabel: 'Ou collez votre liste CSV / texte ci-dessous :',
    uploadFile: '📁 Ouvrir un fichier',
    fileLoadedToast: (name) => `${name} chargé ✓`,
    csvInputPlaceholder: 'Question 1 ; Réponse 1\nQuestion 2 ; Réponse 2\n"Question, avec virgule" ; "Réponse sur\ndeux lignes"',
    settingsBtnTitle: 'Paramètres',
    settingsTitle: 'Paramètres',
    delimiterLabel: 'Séparateur : ',
    delimAuto: 'Détection automatique',
    delimSemicolon: 'Point-virgule ( ; )',
    delimSlash: 'Slash ( / )',
    delimComma: 'Virgule ( , )',
    delimTab: 'Tabulation',
    langLabel: 'Langue : ',
    keywordCountLabel: 'Mots-clés : ',
    swapSidesLabel: 'Inverser recto et verso',
    start: 'Démarrer',
    changeList: 'Changer de liste',
    changeListTitle: 'Revenir à l\'accueil et modifier les listes',
    drawBtn: '🎲 Tirer au hasard',
    drawBtnTitle: 'Tirer à nouveau des mots-clés au hasard',
    closeModalTitle: 'Fermer',
    noRepoDetected: '(Détection active sur GitHub Pages — ou renseignez MANUAL_GITHUB_USER / REPO dans le script)',
    noDeckFilesFound: '(Aucun fichier .csv ou .txt trouvé dans /decks)',
    repoLoadError: '(Impossible de charger les fichiers du dépôt)',
    noDeckMatches: 'Aucun deck ne correspond au filtre.',
    noDeckSelected: 'Aucun deck sélectionné.',
    decksSelected: (n) => `${n} deck${n > 1 ? 's' : ''} sélectionné${n > 1 ? 's' : ''}.`,
    loading: 'Chargement en cours...',
    decksLoadedToast: (n) => `${n} deck${n > 1 ? 's' : ''} chargé${n > 1 ? 's' : ''} ✓`,
    downloadError: (msg) => 'Erreur lors du téléchargement de : ' + msg,
    confirmClear: 'Cliquez à nouveau sur Tout effacer pour confirmer.',
    confirmClearAction: 'Confirmer',
    clearedToast: 'Contenu effacé.',
    projectionOff: 'Mode projection',
    projectionOn: 'Quitter la projection',
    answerTitle: 'Réponse',
    drawnToast: 'Nouveaux mots-clés tirés ! 🎲',
    alertNoData: 'Veuillez coller des données ou sélectionner un fichier.',
    alertNoValidCards: 'Aucune carte valide trouvée. Vérifiez que votre séparateur correspond bien.'
  }
};

let currentLang = localStorage.getItem('fc_lang') || 'en';
if (!TRANSLATIONS[currentLang]) currentLang = 'en';

export function getCurrentLang() {
  return currentLang;
}

export function setCurrentLang(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'en';
  localStorage.setItem('fc_lang', currentLang);
  return currentLang;
}

export function t(key, ...args) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}
