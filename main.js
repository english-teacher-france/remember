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
const settingsBtn = $('settings-btn');
const settingsModal = $('settings-modal');
const settingsCloseBtn = $('settings-close-btn');
const keywordCountSelect = $('keyword-count');
const swapSidesCheckbox = $('swap-sides');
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
const projectionBtn = $('projection-btn');

/* ======================================================
   PARAMÈTRES (nombre de mots-clés, inversion recto/verso)
   ====================================================== */
const savedDelimiter = localStorage.getItem('fc_delimiter');
if (savedDelimiter && [...delimiterSelect.options].some(option => option.value === savedDelimiter)) delimiterSelect.value = savedDelimiter;
delimiterSelect.addEventListener('change', (e) => localStorage.setItem('fc_delimiter', e.target.value));

const savedDelimiter = localStorage.getItem('fc_delimiter');
if (savedDelimiter && [...delimiterSelect.options].some(option => option.value === savedDelimiter)) delimiterSelect.value = savedDelimiter;
delimiterSelect.addEventListener('change', (e) => localStorage.setItem('fc_delimiter', e.target.value));

const savedCount = parseInt(localStorage.getItem('fc_keyword_count'), 10);
if (savedCount >= 3 && savedCount <= 10) {
  keywordCountSelect.value = String(savedCount);
}

keywordCountSelect.addEventListener('change', (e) => {
  localStorage.setItem('fc_keyword_count', e.target.value);
});

swapSidesCheckbox.checked = localStorage.getItem('fc_swap_sides') === 'true';
swapSidesCheckbox.addEventListener('change', (e) => {
  localStorage.setItem('fc_swap_sides', e.target.checked ? 'true' : 'false');
});

let settingsReturnFocus = null;
let keywordReturnFocus = null;
function openSettingsModal() {
  settingsReturnFocus = document.activeElement;
  settingsModal.hidden = false;
  settingsCloseBtn.focus();
}

function closeSettingsModal() {
  if (settingsModal.hidden) return;
  settingsModal.hidden = true;
  settingsReturnFocus?.focus();
}

settingsBtn.addEventListener('click', openSettingsModal);
settingsCloseBtn.addEventListener('click', closeSettingsModal);
settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) closeSettingsModal();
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
  settingsBtn.title = t('settingsBtnTitle');
  settingsBtn.setAttribute('aria-label', t('settingsBtnTitle'));
  $('settings-title').textContent = t('settingsTitle');
  projectionBtn.textContent = t(document.body.classList.contains('projection-mode') ? 'projectionOn' : 'projectionOff');
  settingsCloseBtn.title = t('closeModalTitle');
  settingsCloseBtn.setAttribute('aria-label', t('closeModalTitle'));
  $('delimiter-label').textContent = t('delimiterLabel');
  delimiterSelect.options[0].textContent = t('delimAuto');
  delimiterSelect.options[1].textContent = t('delimSemicolon');
  delimiterSelect.options[2].textContent = t('delimSlash');
  delimiterSelect.options[3].textContent = t('delimComma');
  delimiterSelect.options[4].textContent = t('delimTab');
  $('lang-label').textContent = t('langLabel');
  $('keyword-count-label').textContent = t('keywordCountLabel');
  $('swap-sides-label').textContent = t('swapSidesLabel');
  startBtn.textContent = t('start');
  editBtn.textContent = t('changeList');
  editBtn.title = t('changeListTitle');
  drawBtn.textContent = t('drawBtn');
  drawBtn.title = t('drawBtnTitle');
  modalCloseBtn.title = t('closeModalTitle');
  modalCloseBtn.setAttribute('aria-label', t('closeModalTitle'));
  $('keyword-modal-title').textContent = t('answerTitle');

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

function setProjectionMode(enabled) {
  document.body.classList.toggle('projection-mode', enabled);
  projectionBtn.classList.toggle('active', enabled);
  projectionBtn.setAttribute('aria-pressed', String(enabled));
  projectionBtn.textContent = t(enabled ? 'projectionOn' : 'projectionOff');
  localStorage.setItem('fc_projection_mode', String(enabled));
}
projectionBtn.addEventListener('click', () => setProjectionMode(!document.body.classList.contains('projection-mode')));
setProjectionMode(localStorage.getItem('fc_projection_mode') === 'true');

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
  csvInput.classList.add('drag-over');
});
csvInput.addEventListener('dragleave', (e) => {
  if (!csvInput.contains(e.relatedTarget)) csvInput.classList.remove('drag-over');
});
csvInput.addEventListener('drop', (e) => {
  csvInput.classList.remove('drag-over');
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
let clearConfirmPending = false;
let clearConfirmTimer;
clearInputBtn.addEventListener('click', () => {
  if (!clearConfirmPending) {
    clearConfirmPending = true;
    clearInputBtn.textContent = t('confirmClearAction');
    showToast(t('confirmClear'));
    clearTimeout(clearConfirmTimer);
    clearConfirmTimer = setTimeout(() => {
      clearConfirmPending = false;
      clearInputBtn.textContent = t('clearAll');
    }, 4000);
    return;
  }
  clearTimeout(clearConfirmTimer);
  clearConfirmPending = false;
  clearInputBtn.textContent = t('clearAll');
  csvInput.value = '';
  clearCheckedFiles();
  cards = [];
  showToast(t('clearedToast'));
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
  keywordReturnFocus = document.activeElement;
  modalVersoText.textContent = verso;
  modalVersoText.scrollTop = 0;
  keywordModal.hidden = false;
  modalCloseBtn.focus();
}

function closeModal() {
  if (keywordModal.hidden) return;
  keywordModal.hidden = true;
  keywordReturnFocus?.focus();
}

keywordModal.addEventListener('click', (e) => {
  if (e.target === keywordModal) closeModal();
});

function trapModalFocus(modal, e) {
  if (e.key !== 'Tab') return;
  const focusable = [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')].filter(el => !el.hidden && el.getAttribute('aria-hidden') !== 'true');
  if (!focusable.length) { e.preventDefault(); return; }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
}

modalCloseBtn.addEventListener('click', closeModal);

window.addEventListener('keydown', (e) => {
  if (!keywordModal.hidden) trapModalFocus(keywordModal, e);
  else if (!settingsModal.hidden) trapModalFocus(settingsModal, e);
  if (e.key === 'Escape') {
    if (!keywordModal.hidden) closeModal();
    if (!settingsModal.hidden) closeSettingsModal();
  }
});

function startFromText() {
  const text = csvInput.value.trim();
  if (!text) { showToast(t('alertNoData')); return; }

  const delim = detectDelimiter(text, delimiterSelect.value);
  const rows = parseCSV(text, delim);
  const swap = swapSidesCheckbox.checked;
  cards = [];

  for (const parts of rows) {
    if (parts.length < 2) continue;
    const col1 = parts[0];
    const col2 = parts.slice(1).join(delim === '\t' ? ' ' : delim + ' ').trim();
    if (col1 && col2) {
      cards.push(swap ? { front: col2, back: col1 } : { front: col1, back: col2 });
    }
  }

  if (cards.length === 0) {
    showToast(t('alertNoValidCards'));
    return;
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
