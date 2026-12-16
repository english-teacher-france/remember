import { getCurrentLang, setCurrentLang, t } from './i18n.js';
import { detectDelimiter, parseCSV } from './csv.js';
import { initTree, updateTreeCollator, clearCheckedFiles } from './tree.js';

/* ======================================================
   ÉTAT
   ====================================================== */
let cards = [];

/* ======================================================
   ÉLÉMENTS UI
   ====================================================== */
const $ = (id) => document.getElementById(id);

const setupView = $('setup-view');
const appView = $('app-view');
const csvInput = $('csv-input');
const uploadFileBtn = $('upload-file-btn');
const csvFileInput = $('csv-file-input');
const keywordCountSelect = $('keyword-count');
const startBtn = $('start-btn');
const editBtn = $('edit-btn');
const drawBtn = $('draw-btn');
const clearInputBtn = $('clear-input-btn');
const keywordsContainer = $('keywords-container');
const keywordModal = $('keyword-modal');
const modalCloseBtn = $('modal-close-btn');
const modalVersoText = $('modal-verso-text');
const delimiterSelect = $('delimiter');
const langSelect = $('lang-select');
const toast = $('toast');
const themeToggleBtn = $('theme-toggle');
const themeIcon = $('theme-icon');

/* ======================================================
   PARAMÈTRE NOMBRE DE MOTS-CLÉS (3 à 10, défaut 5)
   ====================================================== */
const savedCount = parseInt(localStorage.getItem('fc_keyword_count'), 10);
if (savedCount >= 3 && savedCount <= 10) {
  keywordCountSelect.value = String(savedCount);
}

keywordCountSelect.addEventListener('change', (e) => {
  localStorage.setItem('fc_keyword_count', e.target.value);
});

function applyLanguage(lang) {
  const activeLang = setCurrentLang(lang);
  document.documentElement.lang = activeLang;
  if (langSelect) langSelect.value = activeLang;

  themeToggleBtn.title = t('themeToggleTitle');
  clearInputBtn.textContent = t('clearAll');
  $('decks-label').textContent = t('decksLabel');
  $('tree-filter').placeholder = t('treeFilterPlaceholder');
  $('expand-all-btn').textContent = t('expand');
  $('expand-all-btn').title = t('expandTitle');
  $('collapse-all-btn').textContent = t('collapse');
  $('collapse-all-btn').title = t('collapseTitle');
  $('uncheck-all-btn').textContent = t('uncheck');
  $('uncheck-all-btn').title = t('uncheckTitle');
  $('load-selected-btn').textContent = t('loadSelected');
  $('csv-input-label').textContent = t('csvInputLabel');
  uploadFileBtn.textContent = t('uploadFile');
  csvInput.placeholder = t('csvInputPlaceholder');
  $('delimiter-label').textContent = t('delimiterLabel');
  delimiterSelect.options[0].textContent = t('delimAuto');
  delimiterSelect.options[1].textContent = t('delimSemicolon');
  delimiterSelect.options[2].textContent = t('delimSlash');
  delimiterSelect.options[3].textContent = t('delimComma');
  delimiterSelect.options[4].textContent = t('delimTab');
  $('lang-label').textContent = t('langLabel');
  $('keyword-count-label').textContent = t('keywordCountLabel');
  startBtn.textContent = t('start');
  editBtn.textContent = t('changeList');
  editBtn.title = t('changeListTitle');
  drawBtn.textContent = t('drawBtn');
  drawBtn.title = t('drawBtnTitle');
  modalCloseBtn.title = t('closeModalTitle');
  modalCloseBtn.setAttribute('aria-label', t('closeModalTitle'));

  updateTreeCollator(activeLang);
}

langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));
applyLanguage(getCurrentLang());

/* ======================================================
   THÈME
   ====================================================== */
function initTheme() {
  const saved = localStorage.getItem('fc_theme');
  if (saved) return setTheme(saved);
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  setTheme(prefersLight ? 'light' : 'dark');
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('fc_theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

initTheme();

/* ======================================================
   TOAST
   ====================================================== */
let toastTimeout;
function showToast(message) {
  toast.innerText = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
}

/* ======================================================
   IMPORT FICHIER (bouton + glisser-déposer)
   ====================================================== */
async function loadLocalFile(file) {
  if (!file) return;
  let text = await file.text();
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  csvInput.value = text.replace(/\r\n?/g, '\n').trim();
  showToast(t('fileLoadedToast', file.name));
}

uploadFileBtn.addEventListener('click', () => csvFileInput.click());
csvFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  loadLocalFile(file);
  csvFileInput.value = '';
});

csvInput.addEventListener('dragover', (e) => {
  e.preventDefault();
});

csvInput.addEventListener('drop', (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (file) {
    e.preventDefault();
    loadLocalFile(file);
  }
});

/* ======================================================
   ARBORESCENCE GITHUB
   ====================================================== */
initTree(
  {
    deckTreeEl: $('deck-tree'),
    treeFilter: $('tree-filter'),
    treeSummary: $('tree-summary'),
    expandAllBtn: $('expand-all-btn'),
    collapseAllBtn: $('collapse-all-btn'),
    uncheckAllBtn: $('uncheck-all-btn'),
    loadSelectedBtn: $('load-selected-btn')
  },
  { csvInput, showToast }
);

/* ======================================================
   MOTS-CLÉS & MODALE
   ====================================================== */
clearInputBtn.addEventListener('click', () => {
  if (confirm(t('confirmClear'))) {
    csvInput.value = '';
    clearCheckedFiles();
    cards = [];
  }
});

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function drawRandomKeywords() {
  if (cards.length === 0) return;

  const count = Math.min(parseInt(keywordCountSelect.value, 10) || 5, cards.length);
  const pool = [...cards];
  shuffleArray(pool);
  const selected = pool.slice(0, count);

  keywordsContainer.innerHTML = '';
  for (const card of selected) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'keyword-chip';
    btn.textContent = card.front;
    btn.addEventListener('click', () => openModal(card.back));
    keywordsContainer.appendChild(btn);
  }
}

function openModal(verso) {
  modalVersoText.textContent = verso;
  modalVersoText.scrollTop = 0;
  keywordModal.hidden = false;
  modalCloseBtn.focus();
}

function closeModal() {
  keywordModal.hidden = true;
}

modalCloseBtn.addEventListener('click', closeModal);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !keywordModal.hidden) {
    closeModal();
  }
});

function startFromText() {
  const text = csvInput.value.trim();
  if (!text) return alert(t('alertNoData'));

  const delim = detectDelimiter(text, delimiterSelect.value);
  const rows = parseCSV(text, delim);
  cards = [];

  for (const parts of rows) {
    if (parts.length < 2) continue;
    const front = parts[0];
    const back = parts.slice(1).join(delim === '\t' ? ' ' : delim + ' ').trim();
    if (front && back) cards.push({ front, back });
  }

  if (cards.length === 0) {
    return alert(t('alertNoValidCards'));
  }

  drawRandomKeywords();
  setupView.style.display = 'none';
  appView.style.display = 'flex';
}

startBtn.addEventListener('click', startFromText);

drawBtn.addEventListener('click', () => {
  drawRandomKeywords();
  showToast(t('drawnToast'));
});

editBtn.addEventListener('click', () => {
  closeModal();
  appView.style.display = 'none';
  setupView.style.display = 'flex';
});
