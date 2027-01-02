// =====================================================
// 主程式邏輯（畫面切換、測驗流程、改卷、弱點分析、查詢渲染）
// =====================================================

// 防呆機制：若 rules.js 或 vocab.js 編輯時暫時出錯，不影響其他功能運作
if (typeof RULE_CATEGORIES === 'undefined') {
  window.RULE_CATEGORIES = [];
  window.CORE_5_GUIDE = { zh: [], en: [], ko: [] };
  window.RULE_QUESTIONS = [];
  window.GRAMMAR_GUIDE = { zh: [], en: [], ko: [] };
  window.GRAMMAR_QUESTIONS = [];
}
if (typeof CONJUGATION_DATA === 'undefined') {
  window.CONJUGATION_LESSONS = [];
  window.CONJUGATION_DATA = [];
  window.buildConjugationQuestions = () => [];
}
if (typeof VOCAB_CATEGORIES === 'undefined') {
  window.VOCAB_CATEGORIES = [];
  window.VOCAB_QUESTIONS = [];
}

const STORAGE_CUSTOM_VOCAB_KEY = 'hangul_quiz_custom_vocab_v1';
const STORAGE_CUSTOM_CATS_KEY = 'hangul_quiz_custom_cats_v1';
const STORAGE_SELECTED_CATS_KEY = 'hangul_quiz_selected_cats_v1';
const STORAGE_VOCAB_POS_KEY = 'hangul_quiz_vocab_pos_v1';

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripTrailingCount(label) {
  return String(label || '')
    .replace(/\s*[（(]\s*\d+\s*(個|개)?\s*[）)]\s*$/, '')
    .trim();
}

let customCategories = safeGetStorage(STORAGE_CUSTOM_CATS_KEY, []);
if (!Array.isArray(customCategories)) customCategories = [];
let customVocab = safeGetStorage(STORAGE_CUSTOM_VOCAB_KEY, []);
if (!Array.isArray(customVocab)) customVocab = [];

function getAllVocabCategories() {
  const seen = new Set();
  const merged = [];
  for (const c of VOCAB_CATEGORIES) {
    if (!seen.has(c.id)) {
      seen.add(c.id);
      merged.push({ ...c, isCustom: false });
    }
  }
  for (const c of customCategories) {
    if (c && c.id && !seen.has(c.id)) {
      seen.add(c.id);
      merged.push({ ...c, isCustom: true });
    }
  }
  return merged;
}

function getAllVocabQuestions() {
  const builtIn = VOCAB_QUESTIONS.map(q => ({ ...q, isCustom: false }));
  const userItems = customVocab.map(q => ({ ...q, isCustom: true }));
  return builtIn.concat(userItems);
}

function saveCustomData() {
  safeSetStorage(STORAGE_CUSTOM_CATS_KEY, customCategories);
  safeSetStorage(STORAGE_CUSTOM_VOCAB_KEY, customVocab);
}

function makeUniqueCustomId() {
  return 'cv_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

let selectedVocabCats = (() => {
  const allIds = getAllVocabCategories().map(c => c.id);
  const saved = safeGetStorage(STORAGE_SELECTED_CATS_KEY, null);
  if (Array.isArray(saved) && saved.length > 0) {
    const valid = saved.filter(id => allIds.includes(id));
    if (valid.length > 0) return new Set(valid);
  }
  return new Set(allIds);
})();

function saveSelectedVocabCats() {
  safeSetStorage(STORAGE_SELECTED_CATS_KEY, Array.from(selectedVocabCats));
}

function getVocabCatName(catId) {
  const found = getAllVocabCategories().find(c => c.id === catId);
  if (!found) return catId;
  return stripTrailingCount(found[currentLang] || found.zh || found.id);
}

function ensureCategoryExists(rawName) {
  const name = String(rawName || '').trim();
  if (!name) return null;
  const all = getAllVocabCategories();
  const existing = all.find(c =>
    c.id === name ||
    stripTrailingCount(c.zh) === name ||
    stripTrailingCount(c.en) === name ||
    stripTrailingCount(c.ko) === name
  );
  if (existing) return existing.id;

  const newCat = { id: name, zh: name, en: name, ko: name };
  customCategories.push(newCat);
  return newCat.id;
}

function cleanupEmptyCustomCategories() {
  const usedCats = new Set(customVocab.map(v => v.cat));
  const removed = [];
  customCategories = customCategories.filter(c => {
    if (usedCats.has(c.id)) return true;
    removed.push(c.id);
    return false;
  });
  removed.forEach(id => selectedVocabCats.delete(id));
}

function autoRomanize(word) {
  try {
    if (typeof analyzeKoreanText === 'function') {
      const res = analyzeKoreanText(word);
      return (res.romText || '').replace(/-/g, '').trim() || word;
    }
  } catch (e) {}
  return word;
}

let currentLang = (() => {
  try {
    return localStorage.getItem('hangul_quiz_lang') || 'zh';
  } catch (e) {
    return 'zh';
  }
})();
if (!I18N[currentLang]) currentLang = 'zh';

let currentTab = 'hangul'; // 'hangul' | 'rules' | 'vocab' | 'lookup'
let quizMode = 'typing';   // 'typing' | 'self' | 'type_ko' | 'listen_ko'
let importSubtab = 'single'; // 'single' | 'bulk'
let vocabPoolPos = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_VOCAB_POS_KEY);
    if (['all', 'v', 'n', 'a', 'other'].includes(saved)) return saved;
  } catch (e) {}
  return 'all';
})();
let vocabGuidePos = 'all';   // 'all' | 'v' | 'n' | 'a' | 'other'
let vocabMaskMode = 'none';  // 'none' | 'zh' | 'ko'
let vocabRevealedKeys = new Set();
let questions = [];
let currentIndex = 0;
let correctCount = 0;
let wrongRecords = [];
let isAnswered = false;
let lastFeedbackState = null;

// DOM 參照
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const lookupScreen = document.getElementById('lookupScreen');
const qaScreen = document.getElementById('qaScreen');

const rulesGuideWrapper = document.getElementById('rulesGuideWrapper');
const guideToggleBtn = document.getElementById('guideToggleBtn');
const guideBox = document.getElementById('guideBox');
const guideArrow = document.getElementById('guideArrow');

const conjGuideWrapper = document.getElementById('conjGuideWrapper');
const conjGuideToggleBtn = document.getElementById('conjGuideToggleBtn');
const conjGuideBox = document.getElementById('conjGuideBox');
const conjGuideArrow = document.getElementById('conjGuideArrow');
const conjGuideSearchInput = document.getElementById('conjGuideSearchInput');
const conjGuideSearchClearBtn = document.getElementById('conjGuideSearchClearBtn');
const conjGuideLessonSelect = document.getElementById('conjGuideLessonSelect');
const conjGuidePosSelect = document.getElementById('conjGuidePosSelect');
const conjGuidePatternSelect = document.getElementById('conjGuidePatternSelect');
const conjGuideTip = document.getElementById('conjGuideTip');
const conjGuideCount = document.getElementById('conjGuideCount');
const conjGuideList = document.getElementById('conjGuideList');

const grammarGuideWrapper = document.getElementById('grammarGuideWrapper');
const grammarGuideToggleBtn = document.getElementById('grammarGuideToggleBtn');
const grammarGuideBox = document.getElementById('grammarGuideBox');
const grammarGuideArrow = document.getElementById('grammarGuideArrow');

const conjFilterPanel = document.getElementById('conjFilterPanel');
const conjLessonSelect = document.getElementById('conjLessonSelect');
const conjPosSelect = document.getElementById('conjPosSelect');
const conjFormSelect = document.getElementById('conjFormSelect');
const conjPoolSummary = document.getElementById('conjPoolSummary');

const vocabGuideWrapper = document.getElementById('vocabGuideWrapper');
const vocabGuideToggleBtn = document.getElementById('vocabGuideToggleBtn');
const vocabGuideBox = document.getElementById('vocabGuideBox');
const vocabGuideSearchInput = document.getElementById('vocabGuideSearchInput');
const vocabGuideSearchClearBtn = document.getElementById('vocabGuideSearchClearBtn');
const vocabGuidePosBar = document.getElementById('vocabGuidePosBar');
const vocabMaskZhBtn = document.getElementById('vocabMaskZhBtn');
const vocabMaskKoBtn = document.getElementById('vocabMaskKoBtn');
const vocabGuideCount = document.getElementById('vocabGuideCount');
const vocabPosLegend = document.getElementById('vocabPosLegend');
const vocabGuideList = document.getElementById('vocabGuideList');
const vocabGuideArrow = document.getElementById('vocabGuideArrow');

const vocabImportWrapper = document.getElementById('vocabImportWrapper');
const vocabImportToggleBtn = document.getElementById('vocabImportToggleBtn');
const vocabImportBox = document.getElementById('vocabImportBox');
const vocabImportArrow = document.getElementById('vocabImportArrow');
const subtabSingle = document.getElementById('subtabSingle');
const subtabBulk = document.getElementById('subtabBulk');
const importSinglePane = document.getElementById('importSinglePane');
const importBulkPane = document.getElementById('importBulkPane');
const addVocabCatSelect = document.getElementById('addVocabCatSelect');
const addVocabNewCatInput = document.getElementById('addVocabNewCatInput');
const addVocabWordInput = document.getElementById('addVocabWordInput');
const addVocabZhInput = document.getElementById('addVocabZhInput');
const addVocabRomInput = document.getElementById('addVocabRomInput');
const addVocabEnInput = document.getElementById('addVocabEnInput');
const addVocabPosSelect = document.getElementById('addVocabPosSelect');
const addVocabSubmitBtn = document.getElementById('addVocabSubmitBtn');
const bulkVocabCatSelect = document.getElementById('bulkVocabCatSelect');
const bulkVocabNewCatInput = document.getElementById('bulkVocabNewCatInput');
const bulkVocabInput = document.getElementById('bulkVocabInput');
const bulkFileInput = document.getElementById('bulkFileInput');
const bulkFileBtn = document.getElementById('bulkFileBtn');
const bulkImportBtn = document.getElementById('bulkImportBtn');
const vocabImportStatus = document.getElementById('vocabImportStatus');
const exportVocabJsBtn = document.getElementById('exportVocabJsBtn');
const exportCustomCsvBtn = document.getElementById('exportCustomCsvBtn');
const clearCustomVocabBtn = document.getElementById('clearCustomVocabBtn');

const hangulPoolGroup = document.getElementById('hangulPoolGroup');
const rulesPoolGroup = document.getElementById('rulesPoolGroup');
const vocabPoolGroup = document.getElementById('vocabPoolGroup');
const poolSelect = document.getElementById('poolSelect');
const ruleSelect = document.getElementById('ruleSelect');
const vocabPoolPosBar = document.getElementById('vocabPoolPosBar');
const vocabTopicGrid = document.getElementById('vocabTopicGrid');
const vocabSelectAllBtn = document.getElementById('vocabSelectAllBtn');
const vocabClearAllBtn = document.getElementById('vocabClearAllBtn');
const vocabSelectedSummary = document.getElementById('vocabSelectedSummary');
const vocabSelectWarning = document.getElementById('vocabSelectWarning');
const countInput = document.getElementById('countInput');
const autoSpeakCheck = document.getElementById('autoSpeakCheck');
const modeTypeKoBtn = document.getElementById('modeTypeKoBtn');
const modeListenKoBtn = document.getElementById('modeListenKoBtn');

const progressText = document.getElementById('progressText');
const liveScoreText = document.getElementById('liveScoreText');
const progressFill = document.getElementById('progressFill');
const hangulQuestionView = document.getElementById('hangulQuestionView');
const hangulListenView = document.getElementById('hangulListenView');
const ruleQuestionView = document.getElementById('ruleQuestionView');
const qConsonant = document.getElementById('qConsonant');
const qVowel = document.getElementById('qVowel');
const qRomDisplay = document.getElementById('qRomDisplay');
const qListenBtn = document.getElementById('qListenBtn');
const desktopAudioBar = document.getElementById('desktopAudioBar');
const desktopVoiceGroup = document.getElementById('desktopVoiceGroup');
const desktopVoiceSelect = document.getElementById('desktopVoiceSelect');
const desktopVoiceWarn = document.getElementById('desktopVoiceWarn');
const tSpeechRateLabel = document.getElementById('tSpeechRateLabel');
const rateBtnSlowest = document.getElementById('rateBtnSlowest');
const rateBtnSlow = document.getElementById('rateBtnSlow');
const rateBtnNormal = document.getElementById('rateBtnNormal');

const qFormBadge = document.getElementById('qFormBadge');
const qWord = document.getElementById('qWord');
const qMeaning = document.getElementById('qMeaning');
const qBaseSpeakBtn = document.getElementById('qBaseSpeakBtn');

const typingArea = document.getElementById('typingArea');
const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const dontKnowBtn = document.getElementById('dontKnowBtn');

const selfRevealArea = document.getElementById('selfRevealArea');
const selfRevealBtn = document.getElementById('selfRevealBtn');

const feedbackBox = document.getElementById('feedbackBox');
const statusTag = document.getElementById('statusTag');
const resultChar = document.getElementById('resultChar');
const resultRom = document.getElementById('resultRom');
const ruleExplainBox = document.getElementById('ruleExplainBox');
const vocabPosFeedbackBadge = document.getElementById('vocabPosFeedbackBadge');
const vocabPosFeedbackSub = document.getElementById('vocabPosFeedbackSub');
const vocabConjFeedbackNote = document.getElementById('vocabConjFeedbackNote');
const ruleBadge = document.getElementById('ruleBadge');
const ruleNote = document.getElementById('ruleNote');
const userWrongNote = document.getElementById('userWrongNote');
const speakBaseBtn = document.getElementById('speakBaseBtn');
const speakBtn = document.getElementById('speakBtn');
const nextBtn = document.getElementById('nextBtn');
const selfGradeBtns = document.getElementById('selfGradeBtns');

const lookupInput = document.getElementById('lookupInput');
const lookupEmptyMsg = document.getElementById('lookupEmptyMsg');
const lookupOutput = document.getElementById('lookupOutput');
const lookupPron = document.getElementById('lookupPron');
const lookupRom = document.getElementById('lookupRom');
const lookupRulesBadges = document.getElementById('lookupRulesBadges');
const jamoBreakdown = document.getElementById('jamoBreakdown');
const lookupConjSection = document.getElementById('lookupConjSection');
const lookupConjSub = document.getElementById('lookupConjSub');
const lookupConjList = document.getElementById('lookupConjList');
const lookupConjMore = document.getElementById('lookupConjMore');

function t() { return I18N[currentLang]; }

function renderSpeechRateToggle() {
  const dict = t();
  const curRate = (typeof getSpeechRatePref === 'function') ? getSpeechRatePref() : 1;
  if (tSpeechRateLabel) tSpeechRateLabel.textContent = dict.speechRateLabel;
  if (rateBtnSlowest) {
    const isSlowest = curRate <= 0.6;
    rateBtnSlowest.textContent = dict.speechRateSlowest;
    rateBtnSlowest.classList.toggle('active', isSlowest);
    rateBtnSlowest.setAttribute('aria-pressed', isSlowest ? 'true' : 'false');
  }
  if (rateBtnSlow) {
    const isSlow = curRate > 0.6 && curRate <= 0.85;
    rateBtnSlow.textContent = dict.speechRateSlow;
    rateBtnSlow.classList.toggle('active', isSlow);
    rateBtnSlow.setAttribute('aria-pressed', isSlow ? 'true' : 'false');
  }
  if (rateBtnNormal) {
    const isNorm = curRate > 0.85;
    rateBtnNormal.textContent = dict.speechRateNormal;
    rateBtnNormal.classList.toggle('active', isNorm);
    rateBtnNormal.setAttribute('aria-pressed', isNorm ? 'true' : 'false');
  }
}

function renderDesktopAudioBar() {
  if (typeof getDesktopAudioState !== 'function') return;
  const dict = t();
  const state = getDesktopAudioState();
  if (!state.hasSpeech) {
    desktopAudioBar.style.display = 'none';
    desktopVoiceWarn.style.display = 'none';
    return;
  }

  desktopAudioBar.style.display = 'flex';
  renderSpeechRateToggle();

  if (state.isMobile) {
    desktopAudioBar.classList.add('is-mobile-rate-only');
    if (desktopVoiceGroup) desktopVoiceGroup.style.display = 'none';
    desktopVoiceWarn.style.display = 'none';
    return;
  }

  desktopAudioBar.classList.remove('is-mobile-rate-only');
  if (desktopVoiceGroup) desktopVoiceGroup.style.display = 'flex';
  document.getElementById('tDesktopVoiceLabel').textContent = dict.desktopVoiceLabel;

  const opts = [];
  if (state.voices.length === 0) {
    opts.push(`<option value="auto">${escapeHtml(dict.desktopNoKoVoice)}</option>`);
    desktopVoiceWarn.textContent = dict.desktopVoiceWarnText;
    desktopVoiceWarn.style.display = 'block';
  } else {
    const tierBadge = (v) => {
      if (typeof getKoreanVoiceTier !== 'function') return '';
      const tier = getKoreanVoiceTier(v);
      if (tier === 'natural') return `⭐ ${dict.desktopVoiceTagNatural}`;
      if (tier === 'robotic') return `⚠ ${dict.desktopVoiceTagRobotic}`;
      return `· ${dict.desktopVoiceTagBasic}`;
    };
    const autoLabel = state.activeVoice
      ? `${dict.desktopVoiceAuto} (${state.activeVoice.name})`
      : dict.desktopVoiceAuto;
    opts.push(`<option value="auto">${escapeHtml(autoLabel)}</option>`);
    state.voices.forEach(v => {
      const id = v.voiceURI || v.name;
      const badge = tierBadge(v);
      const label = badge ? `${v.name} [${v.lang}] — ${badge}` : `${v.name} [${v.lang}]`;
      opts.push(`<option value="${escapeHtml(id)}">${escapeHtml(label)}</option>`);
    });
    if (state.activeVoice && state.activeTier !== 'natural' && typeof dict.desktopVoiceRoboticWarnText === 'function') {
      desktopVoiceWarn.textContent = dict.desktopVoiceRoboticWarnText(state.activeVoice.name);
      desktopVoiceWarn.style.display = 'block';
    } else {
      desktopVoiceWarn.style.display = 'none';
    }
  }

  desktopVoiceSelect.innerHTML = opts.join('');
  const validPref = state.selectedPref !== 'auto' &&
    state.voices.some(v => (v.voiceURI || v.name) === state.selectedPref);
  desktopVoiceSelect.value = validPref ? state.selectedPref : 'auto';
}

function updateFeedbackSpeakButtons(q) {
  const dict = t();
  if (q && q.kind === 'rule' && q.rule === 'conjugation' && q.answer) {
    speakBaseBtn.textContent = dict.speakBaseWord(q.word);
    speakBaseBtn.style.display = 'inline-block';
    speakBtn.textContent = dict.speakConjWord(q.answer);
  } else {
    speakBaseBtn.style.display = 'none';
    speakBtn.textContent = dict.speakBtn;
  }
}

function getRuleLabel(ruleId) {
  const found = RULE_CATEGORIES.find(r => r.id === ruleId);
  return found ? found[currentLang] : ruleId;
}

function getPosLabel(pos) {
  const dict = t();
  if (pos === 'a') return dict.posA;
  if (pos === 'va') return dict.posVA;
  if (pos === 'n') return dict.posN;
  if (pos === 'adv') return dict.posAdv;
  if (pos === 'conj') return dict.posConj;
  if (pos === 'interrog') return dict.posInterrog;
  if (pos === 'pron') return dict.posPron;
  if (pos === 'other') return dict.posOther;
  return dict.posV;
}

const POS_STRIPE_CLASSES = ['pos-stripe-v', 'pos-stripe-n', 'pos-stripe-a', 'pos-stripe-va', 'pos-stripe-other'];

function clearPosStripes(el) {
  if (!el) return;
  POS_STRIPE_CLASSES.forEach(cls => el.classList.remove(cls));
}

let _conjLookupCache = null;
function getConjugationEntry(word) {
  if (!word || typeof CONJUGATION_DATA === 'undefined' || !Array.isArray(CONJUGATION_DATA)) return null;
  if (!_conjLookupCache || _conjLookupCache._len !== CONJUGATION_DATA.length) {
    const map = {};
    CONJUGATION_DATA.forEach(it => {
      if (it && it.base) map[it.base] = it;
    });
    _conjLookupCache = { map, _len: CONJUGATION_DATA.length };
  }
  return _conjLookupCache.map[word] || null;
}

function normalizePosInput(raw) {
  const s = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
  if (!s || s === 'auto' || s === '自動') return { pos: '', posSub: '' };
  if (['v', 'verb', '動詞', '動', '동사', '동'].includes(s)) return { pos: 'v', posSub: '' };
  if (['n', 'noun', '名詞', '名', '명사', '명'].includes(s)) return { pos: 'n', posSub: '' };
  if (['counter', 'n-counter', 'n/counter', 'ncounter', '量', '量詞', '單位', '單位詞', '단위', '단위명사'].includes(s)) return { pos: 'n', posSub: 'counter' };
  if (['a', 'adj', 'adjective', '形容詞', '形', '형용사', '형'].includes(s)) return { pos: 'a', posSub: '' };
  if (['va', 'v/a', 'v+a', '動/形', '動／形', '動形', '共用', '동형', '동·형'].includes(s)) return { pos: 'va', posSub: '' };
  if (['adv', 'adverb', '副', '副詞', '부사', '부'].includes(s)) return { pos: 'adv', posSub: '' };
  if (['conj', 'conjunction', '連', '連接詞', '접속사', '접'].includes(s)) return { pos: 'conj', posSub: '' };
  if (['interrog', 'interrogative', 'q', '疑', '疑問', '疑問詞', '의문사', '의'].includes(s)) return { pos: 'interrog', posSub: '' };
  if (['pron', 'pronoun', '代', '代名詞', '대명사', '대'].includes(s)) return { pos: 'pron', posSub: '' };
  return { pos: 'other', posSub: '' };
}

function getVocabPosMeta(item) {
  const dict = t();
  const conj = item ? getConjugationEntry(item.word) : null;
  const pos = (item && item.pos) ? item.pos : (conj ? conj.pos : 'other');
  const posUsage = (item && item.posUsage) ? item.posUsage : '';
  const posSub = (item && item.posSub) ? item.posSub : '';

  let badgeCls = 'pos-other';
  let stripeCls = 'pos-stripe-other';
  let qBadgeCls = 'vocab-pos-other';
  let shortLabel = dict.posShortOther;
  let fullLabel = dict.posOther;

  if (pos === 'v') {
    badgeCls = 'pos-v'; stripeCls = 'pos-stripe-v'; qBadgeCls = 'vocab-pos-v';
    shortLabel = dict.posShortV; fullLabel = dict.posV;
  } else if (pos === 'n') {
    badgeCls = 'pos-n'; stripeCls = 'pos-stripe-n'; qBadgeCls = 'vocab-pos-n';
    shortLabel = dict.posShortN; fullLabel = dict.posN;
  } else if (pos === 'a') {
    badgeCls = 'pos-a'; stripeCls = 'pos-stripe-a'; qBadgeCls = 'vocab-pos-a';
    shortLabel = dict.posShortA; fullLabel = dict.posA;
  } else if (pos === 'va') {
    badgeCls = 'pos-va'; stripeCls = 'pos-stripe-va'; qBadgeCls = 'vocab-pos-va';
    shortLabel = dict.posShortVA; fullLabel = dict.posVA;
  } else if (pos === 'adv') {
    badgeCls = 'pos-adv'; stripeCls = 'pos-stripe-other'; qBadgeCls = 'vocab-pos-other';
    shortLabel = dict.posShortAdv; fullLabel = dict.posAdv;
  } else if (pos === 'conj') {
    badgeCls = 'pos-conj'; stripeCls = 'pos-stripe-other'; qBadgeCls = 'vocab-pos-other';
    shortLabel = dict.posShortConj; fullLabel = dict.posConj;
  } else if (pos === 'interrog') {
    badgeCls = 'pos-interrog'; stripeCls = 'pos-stripe-other'; qBadgeCls = 'vocab-pos-other';
    shortLabel = dict.posShortInterrog; fullLabel = dict.posInterrog;
  } else if (pos === 'pron') {
    badgeCls = 'pos-pron'; stripeCls = 'pos-stripe-other'; qBadgeCls = 'vocab-pos-other';
    shortLabel = dict.posShortPron; fullLabel = dict.posPron;
  }

  let subTag = '';
  let subCls = '';
  if (pos === 'va' && posUsage === 'v') {
    subTag = dict.posUsageV; subCls = 'usage-v';
  } else if (pos === 'va' && posUsage === 'a') {
    subTag = dict.posUsageA; subCls = 'usage-a';
  } else if (pos === 'n' && posSub === 'counter') {
    subTag = dict.posCounterShort; subCls = 'counter';
  }

  const showConj = conj && (pos === 'v' || pos === 'a' || pos === 'va');
  return { pos, posUsage, posSub, badgeCls, stripeCls, qBadgeCls, shortLabel, fullLabel, subTag, subCls, conj: showConj ? conj : null };
}

function renderVocabPosBadgeHtml(item) {
  const m = getVocabPosMeta(item);
  const sub = m.subTag ? `<span class="pos-sub-tag ${m.subCls}">${escapeHtml(m.subTag)}</span>` : '';
  return `<span class="pos-badge ${m.badgeCls}" title="${escapeHtml(m.fullLabel)}">${escapeHtml(m.shortLabel)}</span>${sub}`;
}

function matchesVocabPosFilter(item, filter) {
  if (!filter || filter === 'all') return true;
  const m = getVocabPosMeta(item);
  if (filter === 'v') return m.pos === 'v' || (m.pos === 'va' && (!m.posUsage || m.posUsage === 'v'));
  if (filter === 'a') return m.pos === 'a' || (m.pos === 'va' && (!m.posUsage || m.posUsage === 'a'));
  if (filter === 'n') return m.pos === 'n';
  if (filter === 'other') return ['adv', 'conj', 'interrog', 'pron', 'other'].includes(m.pos);
  return true;
}

function renderPosFilterButtons(container, activeVal, wordsList, onSelect) {
  if (!container) return;
  const dict = t();
  const defs = [
    { key: 'all', label: dict.vocabPosAll },
    { key: 'v', label: dict.vocabPosV },
    { key: 'n', label: dict.vocabPosN },
    { key: 'a', label: dict.vocabPosA },
    { key: 'other', label: dict.vocabPosOther },
  ];
  container.innerHTML = defs.map(d => {
    const cnt = wordsList.filter(w => matchesVocabPosFilter(w, d.key)).length;
    return `<button type="button" class="pos-filter-chip${activeVal === d.key ? ' active' : ''}" data-pos-filter="${d.key}">${escapeHtml(d.label)} (${cnt})</button>`;
  }).join('');
  container.querySelectorAll('.pos-filter-chip').forEach(btn => {
    btn.addEventListener('click', () => onSelect(btn.dataset.posFilter));
  });
}

function populateAddVocabPosSelect() {
  if (!addVocabPosSelect) return;
  const dict = t();
  const prev = addVocabPosSelect.value || 'auto';
  addVocabPosSelect.innerHTML = `
    <option value="auto">${escapeHtml(dict.addPosAuto)}</option>
    <option value="v">${escapeHtml(dict.addPosV)}</option>
    <option value="n">${escapeHtml(dict.addPosN)}</option>
    <option value="n:counter">${escapeHtml(dict.addPosNCounter)}</option>
    <option value="a">${escapeHtml(dict.addPosA)}</option>
    <option value="va">${escapeHtml(dict.addPosVA)}</option>
    <option value="adv">${escapeHtml(dict.addPosAdv)}</option>
    <option value="conj">${escapeHtml(dict.addPosConj)}</option>
    <option value="interrog">${escapeHtml(dict.addPosInterrog)}</option>
    <option value="pron">${escapeHtml(dict.addPosPron)}</option>
  `;
  addVocabPosSelect.value = prev;
}

function getConjBadgeInfo(targetForm, pos, negStyle) {
  const dict = t();
  const isN = pos === 'n';
  const isAn = !isN && negStyle === 'an';
  const map = isN ? {
    formal:        { text: dict.conjNBadgeFormal,        isNeg: false, isPast: false },
    negFormal:     { text: dict.conjNBadgeNegFormal,     isNeg: true,  isPast: false },
    formalPast:    { text: dict.conjNBadgeFormalPast,    isNeg: false, isPast: true  },
    negFormalPast: { text: dict.conjNBadgeNegFormalPast, isNeg: true,  isPast: true  },
    polite:        { text: dict.conjNBadgePolite,        isNeg: false, isPast: false },
    negPolite:     { text: dict.conjNBadgeNegPolite,     isNeg: true,  isPast: false },
    politePast:    { text: dict.conjNBadgePolitePast,    isNeg: false, isPast: true  },
    negPolitePast: { text: dict.conjNBadgeNegPolitePast, isNeg: true,  isPast: true  },
  } : {
    formal:        { text: dict.conjBadgeFormal,        isNeg: false, isPast: false },
    negFormal:     { text: isAn ? dict.conjAnBadgeNegFormal     : dict.conjBadgeNegFormal,     isNeg: true,  isPast: false },
    formalPast:    { text: dict.conjBadgeFormalPast,                                              isNeg: false, isPast: true  },
    negFormalPast: { text: isAn ? dict.conjAnBadgeNegFormalPast : dict.conjBadgeNegFormalPast, isNeg: true,  isPast: true  },
    polite:        { text: dict.conjBadgePolite,                                                  isNeg: false, isPast: false },
    negPolite:     { text: isAn ? dict.conjAnBadgeNegPolite     : dict.conjBadgeNegPolite,     isNeg: true,  isPast: false },
    politePast:    { text: dict.conjBadgePolitePast,                                              isNeg: false, isPast: true  },
    negPolitePast: { text: isAn ? dict.conjAnBadgeNegPolitePast : dict.conjBadgeNegPolitePast, isNeg: true,  isPast: true  },
  };
  return map[targetForm] || map.polite;
}

function getConjHintText(targetForm, pos, negStyle) {
  const dict = t();
  const isN = pos === 'n';
  const isAn = !isN && negStyle === 'an';
  const map = isN ? {
    formal:        dict.conjNHintFormal,
    negFormal:     dict.conjNHintNegFormal,
    formalPast:    dict.conjNHintFormalPast,
    negFormalPast: dict.conjNHintNegFormalPast,
    polite:        dict.conjNHintPolite,
    negPolite:     dict.conjNHintNegPolite,
    politePast:    dict.conjNHintPolitePast,
    negPolitePast: dict.conjNHintNegPolitePast,
  } : {
    formal:        dict.conjHintFormal,
    negFormal:     isAn ? dict.conjAnHintNegFormal     : dict.conjHintNegFormal,
    formalPast:    dict.conjHintFormalPast,
    negFormalPast: isAn ? dict.conjAnHintNegFormalPast : dict.conjHintNegFormalPast,
    polite:        dict.conjHintPolite,
    negPolite:     isAn ? dict.conjAnHintNegPolite     : dict.conjHintNegPolite,
    politePast:    dict.conjHintPolitePast,
    negPolitePast: isAn ? dict.conjAnHintNegPolitePast : dict.conjHintNegPolitePast,
  };
  return map[targetForm] || map.polite;
}

const CONJ_FORM_KEYS = [
  'formal', 'negFormal', 'formalPast', 'negFormalPast',
  'polite', 'negPolite', 'politePast', 'negPolitePast'
];

const CONJ_PATTERN_ORDER = [
  'hada', 'vowel', 'cons', 'b_irreg', 'eu', 'double_coda',
  'l_drop', 'reu_irreg', 'd_irreg', 'h_coda', 'noun_batchim', 'noun_vowel'
];

const CONJ_IRREG_PATTERNS = new Set(['b_irreg', 'eu', 'l_drop', 'reu_irreg', 'd_irreg', 'double_coda', 'h_coda']);

function getConjPatternLabel(pattern) {
  const dict = t();
  const map = {
    hada: dict.conjPatternHada,
    vowel: dict.conjPatternVowel,
    cons: dict.conjPatternCons,
    b_irreg: dict.conjPatternBIrreg,
    eu: dict.conjPatternEu,
    double_coda: dict.conjPatternDoubleCoda,
    l_drop: dict.conjPatternLDrop,
    reu_irreg: dict.conjPatternReuIrreg,
    d_irreg: dict.conjPatternDIrreg,
    h_coda: dict.conjPatternHCoda,
    noun_batchim: dict.conjPatternNounBatchim,
    noun_vowel: dict.conjPatternNounVowel,
  };
  return map[pattern] || pattern || '';
}

function normalizeSearchStr(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, '');
}

function getConjFormAlts(it, key) {
  const fromMap = (it.altForms && Array.isArray(it.altForms[key])) ? it.altForms[key] : [];
  const fromLegacy = (key === 'polite' && Array.isArray(it.altPolite)) ? it.altPolite : [];
  return Array.from(new Set([...fromMap, ...fromLegacy]));
}

function getConjFormAltProns(it, key) {
  return (it.altPron && Array.isArray(it.altPron[key])) ? it.altPron[key] : [];
}

function evaluateConjMatch(it, normQ, exactOnly) {
  let score = 0;
  const matchedKeys = new Set();
  if (!normQ) return { score: 0, matchedKeys };

  const baseNorm = normalizeSearchStr(it.base);
  if (baseNorm === normQ) score = Math.max(score, 100);
  else if (!exactOnly && baseNorm.startsWith(normQ)) score = Math.max(score, 58);
  else if (!exactOnly && baseNorm.includes(normQ)) score = Math.max(score, 50);

  CONJ_FORM_KEYS.forEach(fk => {
    const mainVal = normalizeSearchStr(it[fk]);
    const altVals = getConjFormAlts(it, fk).map(normalizeSearchStr);
    const pronVals = [normalizeSearchStr(it[fk + 'Pron']), ...getConjFormAltProns(it, fk).map(normalizeSearchStr)].filter(Boolean);
    const romVal = normalizeSearchStr(it[fk + 'Rom']);

    const exactForm = (mainVal && mainVal === normQ) || altVals.includes(normQ);
    const exactPronRom = pronVals.includes(normQ) || (romVal && romVal === normQ);
    if (exactForm) {
      score = Math.max(score, 95);
      matchedKeys.add(fk);
    } else if (exactPronRom) {
      score = Math.max(score, 82);
      matchedKeys.add(fk);
    } else if (!exactOnly) {
      const subForm = (mainVal && mainVal.includes(normQ)) || altVals.some(a => a && a.includes(normQ));
      const subPronRom = pronVals.some(p => p.includes(normQ)) || (romVal && romVal.includes(normQ));
      if (subForm) {
        score = Math.max(score, 46);
        matchedKeys.add(fk);
      } else if (subPronRom) {
        score = Math.max(score, 38);
        matchedKeys.add(fk);
      }
    }
  });

  if (!exactOnly && it.meaning) {
    const means = [it.meaning.zh, it.meaning.en, it.meaning.ko].map(normalizeSearchStr).filter(Boolean);
    if (means.includes(normQ)) score = Math.max(score, 72);
    else if (means.some(m => m.includes(normQ))) score = Math.max(score, 30);
  }

  return { score, matchedKeys };
}

function findConjugationMatches(query, list, opts = {}) {
  const arr = Array.isArray(list) ? list : [];
  const rawQ = String(query || '').trim();
  const normQ = normalizeSearchStr(rawQ);
  if (!normQ) return [];

  const hits = [];
  arr.forEach(it => {
    const res = evaluateConjMatch(it, normQ, false);
    if (res.score > 0) hits.push({ item: it, score: res.score, matchedKeys: res.matchedKeys });
  });

  if (hits.length === 0 && opts.allowTokenFallback) {
    const tokens = Array.from(new Set(
      rawQ.split(/[\s.,?!~·/()\[\]"'、，。？！]+/)
        .map(normalizeSearchStr)
        .filter(tok => tok.length >= 2)
    ));
    if (tokens.length > 1 || (tokens.length === 1 && tokens[0] !== normQ)) {
      const mergedMap = new Map();
      tokens.forEach(tok => {
        arr.forEach(it => {
          const res = evaluateConjMatch(it, tok, true);
          if (res.score > 0) {
            if (!mergedMap.has(it.base)) {
              mergedMap.set(it.base, { item: it, score: res.score, matchedKeys: new Set(res.matchedKeys) });
            } else {
              const cur = mergedMap.get(it.base);
              cur.score = Math.max(cur.score, res.score);
              res.matchedKeys.forEach(k => cur.matchedKeys.add(k));
            }
          }
        });
      });
      mergedMap.forEach(val => hits.push(val));
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits;
}

function matchesVocabSearch(item, normQ) {
  if (!normQ) return true;
  if (normalizeSearchStr(item.word).includes(normQ)) return true;
  if (normalizeSearchStr(item.rom).includes(normQ)) return true;
  const m = item.meaning || {};
  if (normalizeSearchStr(m.zh).includes(normQ)) return true;
  if (normalizeSearchStr(m.en).includes(normQ)) return true;
  if (normalizeSearchStr(m.ko).includes(normQ)) return true;
  const conj = getConjugationEntry(item.word);
  if (conj) {
    const res = evaluateConjMatch(conj, normQ, false);
    if (res.score > 0) return true;
  }
  return false;
}

function renderConjCardHtml(it, matchedKeys = null, isSearchHit = false) {
  const dict = t();
  const lessonText = Array.isArray(it.cats) ? it.cats.join(' / ') : it.cat;
  const isN = it.pos === 'n';
  const isAn = !isN && it.negStyle === 'an';
  const posCls = isN ? 'pos-n' : (it.pos === 'a' ? 'pos-a' : (it.pos === 'va' ? 'pos-va' : 'pos-v'));
  const patLabel = it.pattern ? getConjPatternLabel(it.pattern) : '';
  const patCls = CONJ_IRREG_PATTERNS.has(it.pattern) ? 'pattern-badge is-irreg' : 'pattern-badge';
  const fmtAlt = (key) => {
    const merged = getConjFormAlts(it, key);
    return merged.length > 0 ? ` (${merged.join('/')})` : '';
  };
  const pill = (formKey, label, ko, pron, cls = '') => {
    const safeKo = ko ? String(ko) : '—';
    const safePron = pron ? `[${pron}]` : '';
    const speakKo = ko ? String(ko).split(' (')[0] : '';
    const isHit = matchedKeys && matchedKeys.has(formKey);
    const hitTag = isHit ? `<span class="conj-match-pill-tag">${escapeHtml(dict.conjMatchTag)}</span>` : '';
    return `
      <div class="conj-form-pill ${cls}${isHit ? ' is-match' : ''}">
        <div class="conj-form-text">
          <span class="conj-form-label">${escapeHtml(label)}${hitTag}</span>
          <span class="conj-form-ko">${escapeHtml(safeKo)}</span>
          ${safePron ? `<span class="conj-form-pron">${escapeHtml(safePron)}</span>` : ''}
        </div>
        ${speakKo ? `<button type="button" class="mini-speak" data-speak="${escapeHtml(speakKo)}">🔊</button>` : ''}
      </div>`;
  };
  const cardHitCls = (isSearchHit || (matchedKeys && matchedKeys.size > 0)) ? ' is-match' : '';
  return `
    <div class="conj-card${cardHitCls}">
      <div class="conj-card-top">
        <div class="conj-card-badges">
          <span class="conj-base">${escapeHtml(it.base)}</span>
          <button type="button" class="mini-speak conj-base-speak" data-speak="${escapeHtml(it.base)}">${escapeHtml(dict.conjBaseSpeakShort)}</button>
          <span class="pos-badge ${posCls}">${escapeHtml(getPosLabel(it.pos))}</span>
          <span class="lesson-badge">${escapeHtml(lessonText)}</span>
          ${patLabel ? `<span class="${patCls}">${escapeHtml(patLabel)}</span>` : ''}
        </div>
        <span class="conj-mean">${escapeHtml(it.meaning[currentLang] || it.meaning.zh)}</span>
      </div>
      <div class="conj-tense-label">${escapeHtml(dict.conjTensePresent)}</div>
      <div class="conj-forms-grid">
        ${pill('formal', isN ? dict.conjNFormalLabel : dict.conjFormalLabel, it.formal ? it.formal + fmtAlt('formal') : '', it.formalPron)}
        ${pill('polite', isN ? dict.conjNPoliteLabel : dict.conjPoliteLabel, it.polite ? it.polite + fmtAlt('polite') : '', it.politePron)}
        ${pill('negFormal', isN ? dict.conjNNegFormalLabel : (isAn ? dict.conjAnNegFormalLabel : dict.conjNegFormalLabel), it.negFormal ? it.negFormal + fmtAlt('negFormal') : '', it.negFormalPron, 'neg')}
        ${pill('negPolite', isN ? dict.conjNNegPoliteLabel : (isAn ? dict.conjAnNegPoliteLabel : dict.conjNegPoliteLabel), it.negPolite ? it.negPolite + fmtAlt('negPolite') : '', it.negPolitePron, 'neg')}
      </div>
      <div class="conj-tense-label past">${escapeHtml(dict.conjTensePast)}</div>
      <div class="conj-forms-grid">
        ${pill('formalPast', isN ? dict.conjNFormalPastLabel : dict.conjFormalPastLabel, it.formalPast ? it.formalPast + fmtAlt('formalPast') : '', it.formalPastPron, 'past')}
        ${pill('politePast', isN ? dict.conjNPolitePastLabel : dict.conjPolitePastLabel, it.politePast ? it.politePast + fmtAlt('politePast') : '', it.politePastPron, 'past')}
        ${pill('negFormalPast', isN ? dict.conjNNegFormalPastLabel : (isAn ? dict.conjAnNegFormalPastLabel : dict.conjNegFormalPastLabel), it.negFormalPast ? it.negFormalPast + fmtAlt('negFormalPast') : '', it.negFormalPastPron, 'neg past')}
        ${pill('negPolitePast', isN ? dict.conjNNegPolitePastLabel : (isAn ? dict.conjAnNegPolitePastLabel : dict.conjNegPolitePastLabel), it.negPolitePast ? it.negPolitePast + fmtAlt('negPolitePast') : '', it.negPolitePastPron, 'neg past')}
      </div>
      <div class="conj-note">${escapeHtml(it.note[currentLang] || it.note.zh)}</div>
    </div>
  `;
}

function populateConjFilters() {
  const dict = t();
  const lessons = (typeof CONJUGATION_LESSONS !== 'undefined' && Array.isArray(CONJUGATION_LESSONS))
    ? CONJUGATION_LESSONS : [];
  const totalWords = (typeof CONJUGATION_DATA !== 'undefined' && Array.isArray(CONJUGATION_DATA))
    ? CONJUGATION_DATA.length : 0;

  const prevLesson = conjLessonSelect.value || 'all';
  const prevGuideLesson = conjGuideLessonSelect.value || 'all';
  const prevPos = conjPosSelect.value || 'all';
  const prevGuidePos = conjGuidePosSelect.value || 'all';
  const prevForm = conjFormSelect.value || 'all';

  const lessonOpts = `<option value="all">${escapeHtml(dict.conjLessonAll(totalWords))}</option>` +
    lessons.map(l => {
      const cnt = CONJUGATION_DATA.filter(it => it.cat === l.id || (Array.isArray(it.cats) && it.cats.includes(l.id))).length;
      return `<option value="${escapeHtml(l.id)}">${escapeHtml(l[currentLang] || l.zh)} (${cnt})</option>`;
    }).join('');

  conjLessonSelect.innerHTML = lessonOpts;
  conjGuideLessonSelect.innerHTML = lessonOpts;
  conjLessonSelect.value = prevLesson;
  conjGuideLessonSelect.value = prevGuideLesson;

  const posOpts = `
    <option value="all">${escapeHtml(dict.conjPosAll)}</option>
    <option value="v">${escapeHtml(dict.conjPosV)}</option>
    <option value="a">${escapeHtml(dict.conjPosA)}</option>
    <option value="n">${escapeHtml(dict.conjPosN)}</option>
  `;
  conjPosSelect.innerHTML = posOpts;
  conjGuidePosSelect.innerHTML = posOpts;
  conjPosSelect.value = prevPos;
  conjGuidePosSelect.value = prevGuidePos;

  if (conjGuidePatternSelect) {
    const prevPat = conjGuidePatternSelect.value || 'all';
    const counts = {};
    (typeof CONJUGATION_DATA !== 'undefined' && Array.isArray(CONJUGATION_DATA) ? CONJUGATION_DATA : []).forEach(it => {
      if (it.pattern) counts[it.pattern] = (counts[it.pattern] || 0) + 1;
    });
    const presentPats = CONJ_PATTERN_ORDER.filter(p => counts[p] > 0);
    Object.keys(counts).forEach(p => { if (!presentPats.includes(p)) presentPats.push(p); });
    conjGuidePatternSelect.innerHTML = `<option value="all">${escapeHtml(dict.conjPatternAll(totalWords))}</option>` +
      presentPats.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(getConjPatternLabel(p))} (${counts[p]})</option>`).join('');
    conjGuidePatternSelect.value = (prevPat === 'all' || counts[prevPat]) ? prevPat : 'all';
  }

  conjFormSelect.innerHTML = `
    <option value="all">${escapeHtml(dict.conjFormAll)}</option>
    <option value="present">${escapeHtml(dict.conjFormPresent)}</option>
    <option value="past">${escapeHtml(dict.conjFormPast)}</option>
    <option value="formal_group">${escapeHtml(dict.conjFormFormalGroup)}</option>
    <option value="polite_group">${escapeHtml(dict.conjFormPoliteGroup)}</option>
    <option value="formal">${escapeHtml(dict.conjFormFormal)}</option>
    <option value="negFormal">${escapeHtml(dict.conjFormNegFormal)}</option>
    <option value="formalPast">${escapeHtml(dict.conjFormFormalPast)}</option>
    <option value="negFormalPast">${escapeHtml(dict.conjFormNegFormalPast)}</option>
    <option value="polite">${escapeHtml(dict.conjFormPolite)}</option>
    <option value="negPolite">${escapeHtml(dict.conjFormNegPolite)}</option>
    <option value="politePast">${escapeHtml(dict.conjFormPolitePast)}</option>
    <option value="negPolitePast">${escapeHtml(dict.conjFormNegPolitePast)}</option>
  `;
  conjFormSelect.value = prevForm;

  updateConjFilterVisibility();
}

function updateConjFilterVisibility() {
  const showConj = currentTab === 'rules' && ruleSelect.value === 'conjugation';
  conjFilterPanel.style.display = showConj ? 'block' : 'none';
  if (showConj) {
    const l = conjLessonSelect.value || 'all';
    const p = conjPosSelect.value || 'all';
    const fm = conjFormSelect.value || 'all';
    const qs = buildConjugationQuestions(l, p, fm);
    const uniqueWords = new Set(qs.map(q => q.word)).size;
    conjPoolSummary.textContent = t().conjPoolSummary(uniqueWords, qs.length);
  }
}

function getVocabCatLabel(catId) {
  return getVocabCatName(catId);
}

function showImportStatus(message, isError = false) {
  vocabImportStatus.textContent = message;
  vocabImportStatus.className = 'import-status ' + (isError ? 'err' : 'ok');
  vocabImportStatus.style.display = 'block';
}

function updateVocabDynamicTexts() {
  const dict = t();
  const allWords = getAllVocabQuestions();
  if (currentTab === 'vocab') {
    document.getElementById('tSubtitle').textContent = customVocab.length > 0
      ? dict.subtitleVocabDynamic(allWords.length)
      : dict.subtitleVocab;
  }
  updateGuideToggleText();
}

function renderCore5Guide() {
  const list = CORE_5_GUIDE[currentLang] || CORE_5_GUIDE.zh || [];
  guideBox.innerHTML = list.map(item => `
    <div class="guide-item">
      <h3>${escapeHtml(item.title)}</h3>
      <div class="guide-formula">${escapeHtml(item.formula)}</div>
      <div class="guide-examples">
        ${item.examples.map(ex => {
          const speakWord = String(ex).split('[')[0].replace(/^-/, '').trim();
          return `<button type="button" class="guide-ex-btn" data-speak="${escapeHtml(speakWord)}">${escapeHtml(ex)} 🔊</button>`;
        }).join('')}
      </div>
    </div>
  `).join('');

  guideBox.querySelectorAll('.guide-ex-btn').forEach(btn => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speak));
  });
}

function renderGrammarGuide() {
  if (!grammarGuideBox) return;
  const list = (typeof GRAMMAR_GUIDE !== 'undefined' && GRAMMAR_GUIDE[currentLang]) || (typeof GRAMMAR_GUIDE !== 'undefined' && GRAMMAR_GUIDE.zh) || [];
  grammarGuideBox.innerHTML = list.map(item => `
    <div class="guide-item">
      <h3>${escapeHtml(item.title)}</h3>
      <div class="guide-formula">${escapeHtml(item.formula)}</div>
      <div class="guide-examples">
        ${(item.examples || []).map(obj => {
          const label = typeof obj === 'string' ? obj : obj.ex;
          const speakWord = typeof obj === 'string' ? obj.split('[')[0].trim() : (obj.speak || obj.ex);
          return `<button type="button" class="guide-ex-btn" data-speak="${escapeHtml(speakWord)}">${escapeHtml(label)} 🔊</button>`;
        }).join('')}
      </div>
    </div>
  `).join('');

  grammarGuideBox.querySelectorAll('.guide-ex-btn').forEach(btn => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speak));
  });
}

function renderConjugationGuide() {
  const dict = t();
  const rawList = (typeof CONJUGATION_DATA !== 'undefined' && Array.isArray(CONJUGATION_DATA))
    ? CONJUGATION_DATA : [];
  const lFilter = conjGuideLessonSelect.value || 'all';
  const pFilter = conjGuidePosSelect.value || 'all';
  const patFilter = conjGuidePatternSelect ? (conjGuidePatternSelect.value || 'all') : 'all';
  const rawQuery = conjGuideSearchInput ? conjGuideSearchInput.value.trim() : '';
  const hasQuery = rawQuery.length > 0;

  if (conjGuideSearchClearBtn) {
    conjGuideSearchClearBtn.style.display = hasQuery ? 'flex' : 'none';
  }
  conjGuideBox.classList.toggle('is-searching', hasQuery);

  const subset = rawList.filter(it => {
    const matchL = lFilter === 'all' || it.cat === lFilter || (Array.isArray(it.cats) && it.cats.includes(lFilter));
    const matchP = pFilter === 'all' || (it.pos === 'va' && (pFilter === 'v' || pFilter === 'a')) || it.pos === pFilter;
    const matchPat = patFilter === 'all' || it.pattern === patFilter;
    return matchL && matchP && matchPat;
  });

  const entries = hasQuery
    ? findConjugationMatches(rawQuery, subset, { allowTokenFallback: false })
    : subset.map(it => ({ item: it, score: 0, matchedKeys: null }));

  const missingPast = rawList.length > 0 && !rawList[0].formalPast;
  const staleWarn = missingPast
    ? '<div class="inline-warning" style="margin-bottom:8px;">⚠️ 偵測到舊版 conjugation.js（缺少過去式欄位）。請確認 GitHub 已覆蓋上傳新版 conjugation.js（檔名必須是 conjugation.js），並強制重新整理網頁。</div>'
    : '';
  conjGuideTip.innerHTML = staleWarn + dict.conjTip;
  conjGuideTip.style.display = hasQuery ? 'none' : 'block';
  conjGuideCount.textContent = hasQuery
    ? dict.conjGuideCountSearch(entries.length, rawList.length)
    : dict.conjGuideCount(entries.length);

  if (entries.length === 0) {
    const globalMatches = hasQuery ? findConjugationMatches(rawQuery, rawList, { allowTokenFallback: false }) : [];
    const hasFilter = lFilter !== 'all' || pFilter !== 'all' || patFilter !== 'all';
    const resetHtml = (hasFilter && globalMatches.length > 0)
      ? `<div><button type="button" class="guide-empty-reset-btn" id="conjSearchResetBtn">${escapeHtml(dict.conjSearchResetBtn(globalMatches.length))}</button></div>`
      : '';
    conjGuideList.innerHTML = `<div class="guide-empty-box">${escapeHtml(dict.conjSearchEmpty)}${resetHtml}</div>`;
    const resetBtn = document.getElementById('conjSearchResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        conjGuideLessonSelect.value = 'all';
        conjGuidePosSelect.value = 'all';
        if (conjGuidePatternSelect) conjGuidePatternSelect.value = 'all';
        renderConjugationGuide();
      });
    }
    return;
  }

  conjGuideList.innerHTML = `<div class="conj-card-list">` +
    entries.map(en => renderConjCardHtml(en.item, en.matchedKeys, hasQuery)).join('') +
    `</div>`;

  conjGuideList.querySelectorAll('.mini-speak').forEach(btn => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speak));
  });
}

function renderVocabGuide() {
  const dict = t();
  const allCats = getAllVocabCategories();
  const allWords = getAllVocabQuestions();
  const rawQuery = vocabGuideSearchInput ? vocabGuideSearchInput.value.trim() : '';
  const normQ = normalizeSearchStr(rawQuery);
  const hasQuery = normQ.length > 0;

  if (vocabGuideSearchClearBtn) {
    vocabGuideSearchClearBtn.style.display = hasQuery ? 'flex' : 'none';
  }
  vocabGuideBox.classList.toggle('is-searching', hasQuery);

  const searchPool = hasQuery ? allWords.filter(v => matchesVocabSearch(v, normQ)) : allWords;

  renderPosFilterButtons(vocabGuidePosBar, vocabGuidePos, searchPool, (newPos) => {
    vocabGuidePos = newPos;
    vocabRevealedKeys.clear();
    renderVocabGuide();
  });

  vocabMaskZhBtn.textContent = dict.vocabMaskZh;
  vocabMaskKoBtn.textContent = dict.vocabMaskKo;
  vocabMaskZhBtn.classList.toggle('active', vocabMaskMode === 'zh');
  vocabMaskKoBtn.classList.toggle('active', vocabMaskMode === 'ko');
  vocabPosLegend.textContent = dict.vocabPosLegend;

  const filteredAll = searchPool.filter(v => matchesVocabPosFilter(v, vocabGuidePos));
  vocabGuideCount.textContent = hasQuery
    ? dict.vocabGuideCountSearch(filteredAll.length, allWords.length)
    : dict.vocabGuideCount(filteredAll.length, allWords.length);

  if (filteredAll.length === 0) {
    const canResetPos = vocabGuidePos !== 'all' && searchPool.length > 0;
    const resetHtml = canResetPos
      ? `<div><button type="button" class="guide-empty-reset-btn" id="vocabSearchResetBtn">${escapeHtml(dict.vocabSearchResetBtn(searchPool.length))}</button></div>`
      : '';
    vocabGuideList.innerHTML = `<div class="guide-empty-box">${escapeHtml(dict.vocabSearchEmpty)}${resetHtml}</div>`;
    const resetBtn = document.getElementById('vocabSearchResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        vocabGuidePos = 'all';
        renderVocabGuide();
      });
    }
    return;
  }

  vocabGuideList.innerHTML = allCats.map(cat => {
    const catAll = allWords.filter(v => v.cat === cat.id);
    const items = searchPool.filter(v => v.cat === cat.id && matchesVocabPosFilter(v, vocabGuidePos));
    if (items.length === 0) return '';
    const catTitle = stripTrailingCount(cat[currentLang] || cat.zh || cat.id);
    const countLabel = vocabGuidePos === 'all' ? `(${items.length})` : `(${items.length} / ${catAll.length})`;
    return `
      <div class="guide-item">
        <h3>${escapeHtml(catTitle)} ${escapeHtml(countLabel)}</h3>
        <div class="vocab-list-grid">
          ${items.map((v, idx) => {
            const m = getVocabPosMeta(v);
            const rowKey = v._uid || `${v.cat}||${v.word}||${idx}`;
            const isRev = vocabRevealedKeys.has(rowKey);
            const maskKo = vocabMaskMode === 'ko';
            const maskZh = vocabMaskMode === 'zh';
            const koClasses = maskKo ? `vocab-masked${isRev ? ' revealed' : ''}` : '';
            const zhClasses = maskZh ? `vocab-masked${isRev ? ' revealed' : ''}` : '';
            const conjText = m.conj
              ? dict.vocabConjHintGuide(m.conj.polite, m.conj.politePast)
              : '';
            return `
              <div class="vocab-row ${m.stripeCls}">
                <div class="vocab-row-main">
                  <div class="vocab-row-left">
                    ${renderVocabPosBadgeHtml(v)}
                    <span class="vocab-ko ${koClasses}" ${maskKo ? `data-mask-key="${escapeHtml(rowKey)}" data-mask-label="${escapeHtml(dict.vocabTapReveal)}"` : ''}>${escapeHtml(v.word)}</span>
                    ${!maskKo ? `<span class="vocab-rom">${escapeHtml(v.rom || '')}</span>` : (isRev ? `<span class="vocab-rom">${escapeHtml(v.rom || '')}</span>` : '')}
                    <span class="vocab-mean ${zhClasses}" ${maskZh ? `data-mask-key="${escapeHtml(rowKey)}" data-mask-label="${escapeHtml(dict.vocabTapReveal)}"` : ''}>${escapeHtml(v.meaning[currentLang] || v.meaning.zh || '')}</span>
                    ${v.isCustom ? `<span class="custom-badge">${escapeHtml(dict.customBadge)}</span>` : ''}
                  </div>
                  ${conjText && (!maskKo || isRev) ? `<div class="vocab-conj-hint">${escapeHtml(conjText)}</div>` : ''}
                </div>
                <div class="vocab-row-actions">
                  <button type="button" class="mini-speak" data-speak="${escapeHtml(v.word)}">${escapeHtml(dict.miniSpeak)}</button>
                  ${v.isCustom ? `<button type="button" class="mini-del" data-del-id="${escapeHtml(v._uid)}" aria-label="Delete">✕</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  vocabGuideList.querySelectorAll('.vocab-masked').forEach(span => {
    span.addEventListener('click', () => {
      const k = span.dataset.maskKey;
      if (!k) return;
      if (vocabRevealedKeys.has(k)) vocabRevealedKeys.delete(k);
      else vocabRevealedKeys.add(k);
      renderVocabGuide();
    });
  });

  vocabGuideList.querySelectorAll('.mini-speak').forEach(btn => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speak));
  });

  vocabGuideList.querySelectorAll('.mini-del').forEach(btn => {
    btn.addEventListener('click', () => deleteCustomWord(btn.dataset.delId));
  });
}

function populateRuleSelect() {
  const prevVal = ruleSelect.value || 'all';
  const dict = t();
  ruleSelect.innerHTML = `<option value="all">${dict.ruleAll}</option>` +
    RULE_CATEGORIES.map(r => `<option value="${r.id}">${r[currentLang]}</option>`).join('');
  ruleSelect.value = prevVal;
}

function updateVocabSelectedSummary() {
  const dict = t();
  const allWords = getAllVocabQuestions();
  const selectedWordCount = allWords.filter(v => selectedVocabCats.has(v.cat) && matchesVocabPosFilter(v, vocabPoolPos)).length;
  vocabSelectedSummary.textContent = dict.vocabSelectedSummary(selectedVocabCats.size, selectedWordCount);
  if (selectedVocabCats.size > 0 && selectedWordCount > 0) {
    vocabSelectWarning.style.display = 'none';
  }
}

function populateVocabSelect() {
  const dict = t();
  const allCats = getAllVocabCategories();
  const allWords = getAllVocabQuestions();

  const validIds = new Set(allCats.map(c => c.id));
  for (const id of Array.from(selectedVocabCats)) {
    if (!validIds.has(id)) selectedVocabCats.delete(id);
  }

  renderPosFilterButtons(vocabPoolPosBar, vocabPoolPos, allWords.filter(v => selectedVocabCats.has(v.cat)), (newPos) => {
    vocabPoolPos = newPos;
    try { localStorage.setItem(STORAGE_VOCAB_POS_KEY, newPos); } catch (e) {}
    populateVocabSelect();
  });

  vocabTopicGrid.innerHTML = allCats.map(c => {
    const catWords = allWords.filter(v => v.cat === c.id);
    const matchedCount = catWords.filter(v => matchesVocabPosFilter(v, vocabPoolPos)).length;
    const countText = vocabPoolPos === 'all' ? `${catWords.length}` : `${matchedCount} / ${catWords.length}`;
    const isSel = selectedVocabCats.has(c.id);
    const label = stripTrailingCount(c[currentLang] || c.zh || c.id);
    return `
      <button type="button" class="topic-chip${isSel ? ' selected' : ''}" data-cat-id="${escapeHtml(c.id)}" aria-pressed="${isSel}">
        <span class="topic-check">✓</span>
        <span class="topic-text">
          <span class="topic-name">${escapeHtml(label)}${c.isCustom ? ` · ${escapeHtml(dict.customBadge)}` : ''}</span>
          <span class="topic-count">${countText}</span>
        </span>
      </button>
    `;
  }).join('');

  vocabTopicGrid.querySelectorAll('.topic-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const catId = btn.dataset.catId;
      if (selectedVocabCats.has(catId)) {
        selectedVocabCats.delete(catId);
        btn.classList.remove('selected');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        selectedVocabCats.add(catId);
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
      }
      saveSelectedVocabCats();
      populateVocabSelect();
    });
  });

  updateVocabSelectedSummary();

  const prevAddVal = addVocabCatSelect.value;
  const prevBulkVal = bulkVocabCatSelect.value;

  const optionsHtml = allCats.map(c => {
    const label = stripTrailingCount(c[currentLang] || c.zh || c.id);
    return `<option value="${escapeHtml(c.id)}">${escapeHtml(label)}</option>`;
  }).join('') + `<option value="__new__">${escapeHtml(dict.newCatOption)}</option>`;

  addVocabCatSelect.innerHTML = optionsHtml;
  bulkVocabCatSelect.innerHTML = optionsHtml;

  if (prevAddVal && (prevAddVal === '__new__' || validIds.has(prevAddVal))) {
    addVocabCatSelect.value = prevAddVal;
  } else if (customCategories.length > 0) {
    addVocabCatSelect.value = customCategories[0].id;
  } else if (allCats.length > 0) {
    addVocabCatSelect.value = '__new__';
  }

  if (prevBulkVal && (prevBulkVal === '__new__' || validIds.has(prevBulkVal))) {
    bulkVocabCatSelect.value = prevBulkVal;
  } else if (customCategories.length > 0) {
    bulkVocabCatSelect.value = customCategories[0].id;
  } else {
    bulkVocabCatSelect.value = '__new__';
  }

  syncNewCatInputVisibility();
}

function syncNewCatInputVisibility() {
  addVocabNewCatInput.style.display = addVocabCatSelect.value === '__new__' ? 'block' : 'none';
  bulkVocabNewCatInput.style.display = bulkVocabCatSelect.value === '__new__' ? 'block' : 'none';
}

function refreshVocabUI() {
  populateVocabSelect();
  renderVocabGuide();
  updateVocabDynamicTexts();
}

function deleteCustomWord(uid) {
  const idx = customVocab.findIndex(v => v._uid === uid);
  if (idx === -1) return;
  const removed = customVocab.splice(idx, 1)[0];
  cleanupEmptyCustomCategories();
  saveCustomData();
  saveSelectedVocabCats();
  refreshVocabUI();
  showImportStatus(t().msgDeletedWord(removed.word), false);
}

function addSingleCustomWord() {
  const dict = t();
  const word = addVocabWordInput.value.trim();
  const zh = addVocabZhInput.value.trim();
  const en = addVocabEnInput.value.trim() || zh;
  const romInput = addVocabRomInput.value.trim();

  if (!word || !zh) {
    showImportStatus(dict.msgMissingWordOrMean, true);
    return;
  }

  let catId = addVocabCatSelect.value;
  if (catId === '__new__') {
    const newCatName = addVocabNewCatInput.value.trim();
    if (!newCatName) {
      showImportStatus(dict.msgMissingNewCat, true);
      addVocabNewCatInput.focus();
      return;
    }
    catId = ensureCategoryExists(newCatName);
  }

  const cleanWord = word.replace(/\s+/g, '');
  const duplicate = getAllVocabQuestions().some(
    v => v.cat === catId && v.word.replace(/\s+/g, '') === cleanWord
  );
  if (duplicate) {
    showImportStatus(dict.msgDuplicateWord(word, getVocabCatName(catId)), true);
    return;
  }

  const rom = romInput || autoRomanize(word);
  const rawPosSel = addVocabPosSelect ? addVocabPosSelect.value : 'auto';
  const normPos = rawPosSel === 'n:counter'
    ? { pos: 'n', posSub: 'counter' }
    : normalizePosInput(rawPosSel);
  const conjMatch = (!normPos.pos) ? getConjugationEntry(word) : null;
  const newItem = {
    _uid: makeUniqueCustomId(),
    cat: catId,
    word,
    rom,
    meaning: { zh, en, ko: `${word} (${zh})` }
  };
  if (normPos.pos) {
    newItem.pos = normPos.pos;
    if (normPos.posSub) newItem.posSub = normPos.posSub;
  } else if (conjMatch && conjMatch.pos) {
    newItem.pos = conjMatch.pos;
  }
  customVocab.push(newItem);

  selectedVocabCats.add(catId);
  saveCustomData();
  saveSelectedVocabCats();

  addVocabWordInput.value = '';
  addVocabZhInput.value = '';
  addVocabRomInput.value = '';
  addVocabEnInput.value = '';
  addVocabNewCatInput.value = '';
  if (addVocabPosSelect) addVocabPosSelect.value = 'auto';
  addVocabCatSelect.value = catId;

  refreshVocabUI();
  showImportStatus(dict.msgAddedSingle(word, rom, getVocabCatName(catId)), false);
  addVocabWordInput.focus();
}

function splitDelimitedLine(line) {
  if (line.includes('\t')) return line.split('\t').map(s => s.trim());
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((ch === ',' || ch === '，') && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function importWordObjects(entries, defaultCatId) {
  const dict = t();
  const existingKeys = new Set(
    getAllVocabQuestions().map(v => `${v.cat}||${v.word.replace(/\s+/g, '')}`)
  );

  let added = 0;
  let skipped = 0;

  entries.forEach(item => {
    const word = String(item.word || '').trim();
    const zh = String(item.zh || '').trim();
    if (!word || !zh) {
      skipped++;
      return;
    }

    const rawCat = String(item.cat || '').trim();
    const catId = rawCat ? ensureCategoryExists(rawCat) : defaultCatId;
    const key = `${catId}||${word.replace(/\s+/g, '')}`;
    if (existingKeys.has(key)) {
      skipped++;
      return;
    }

    existingKeys.add(key);
    const en = String(item.en || '').trim() || zh;
    const ko = String(item.ko || '').trim() || `${word} (${zh})`;
    const rom = String(item.rom || '').trim() || autoRomanize(word);
    const normPos = normalizePosInput(item.pos);
    const conjMatch = (!normPos.pos) ? getConjugationEntry(word) : null;
    const rec = {
      _uid: makeUniqueCustomId(),
      cat: catId,
      word,
      rom,
      meaning: { zh, en, ko }
    };
    if (normPos.pos) {
      rec.pos = normPos.pos;
      if (normPos.posSub || item.posSub) rec.posSub = normPos.posSub || item.posSub;
      if (item.posUsage) rec.posUsage = item.posUsage;
    } else if (conjMatch && conjMatch.pos) {
      rec.pos = conjMatch.pos;
    }

    customVocab.push(rec);
    selectedVocabCats.add(catId);
    added++;
  });

  cleanupEmptyCustomCategories();
  if (added > 0) {
    saveCustomData();
    saveSelectedVocabCats();
    refreshVocabUI();
    showImportStatus(dict.msgBulkResult(added, skipped), false);
  } else {
    showImportStatus(dict.msgBulkNone, true);
  }
}

function getBulkDefaultCategoryId() {
  const dict = t();
  if (bulkVocabCatSelect.value === '__new__') {
    const name = bulkVocabNewCatInput.value.trim() || dict.defaultCustomCat;
    return ensureCategoryExists(name);
  }
  return bulkVocabCatSelect.value || ensureCategoryExists(dict.defaultCustomCat);
}

function parseDelimitedText(text) {
  const cleaned = String(text || '').replace(/^\uFEFF/, '');
  const lines = cleaned.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const parsed = [];

  lines.forEach((line, idx) => {
    const cols = splitDelimitedLine(line);
    if (cols.length < 2) return;
    const first = cols[0].toLowerCase();
    if (idx === 0 && ['word', 'korean', 'hangul', '韓文', '韓文單字', '단어', '한글'].includes(first)) {
      return;
    }
    parsed.push({
      word: cols[0],
      zh: cols[1],
      cat: cols[2] || '',
      rom: cols[3] || '',
      en: cols[4] || '',
      pos: cols[5] || ''
    });
  });
  return parsed;
}

function handleBulkTextImport() {
  const dict = t();
  const raw = bulkVocabInput.value.trim();
  if (!raw) {
    showImportStatus(dict.msgBulkEmpty, true);
    return;
  }

  let entries = [];
  if (raw.startsWith('[') || raw.startsWith('{')) {
    try {
      entries = parseJsonVocab(raw);
    } catch (e) {
      showImportStatus(dict.msgFileError, true);
      return;
    }
  } else {
    entries = parseDelimitedText(raw);
  }

  if (entries.length === 0) {
    showImportStatus(dict.msgBulkNone, true);
    return;
  }
  const defaultCatId = getBulkDefaultCategoryId();
  importWordObjects(entries, defaultCatId);
  bulkVocabInput.value = '';
}

function parseJsonVocab(raw) {
  const data = JSON.parse(raw.replace(/^\uFEFF/, ''));
  let arr = [];
  if (Array.isArray(data)) {
    arr = data;
  } else if (data && Array.isArray(data.words)) {
    if (Array.isArray(data.categories)) {
      data.categories.forEach(c => {
        if (c && c.id && !getAllVocabCategories().some(existing => existing.id === c.id)) {
          customCategories.push({
            id: String(c.id).trim(),
            zh: stripTrailingCount(c.zh || c.id),
            en: stripTrailingCount(c.en || c.zh || c.id),
            ko: stripTrailingCount(c.ko || c.zh || c.id)
          });
        }
      });
    }
    arr = data.words;
  }
  return arr.map(it => ({
    word: it.word || it.ko || it.hangul || '',
    zh: (it.meaning && it.meaning.zh) || it.zh || (typeof it.meaning === 'string' ? it.meaning : ''),
    en: (it.meaning && it.meaning.en) || it.en || '',
    ko: (it.meaning && it.meaning.ko) || '',
    cat: it.cat || it.category || '',
    rom: it.rom || it.romanization || '',
    pos: it.pos || '',
    posSub: it.posSub || '',
    posUsage: it.posUsage || ''
  }));
}

function downloadBlobFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportMergedVocabJs() {
  const allCats = getAllVocabCategories();
  const allWords = getAllVocabQuestions();

  const lines = [];
  lines.push('// =====================================================');
  lines.push('// 韓文單字分類清單（含內建 1과～10과 + 自訂匯入單字）');
  lines.push('// =====================================================');
  lines.push('const VOCAB_CATEGORIES = [');
  allCats.forEach(c => {
    const cnt = allWords.filter(v => v.cat === c.id).length;
    const zhBase = stripTrailingCount(c.zh || c.id);
    const enBase = stripTrailingCount(c.en || zhBase);
    const koBase = stripTrailingCount(c.ko || zhBase);
    lines.push(
      `  { id: ${JSON.stringify(c.id)}, zh: ${JSON.stringify(`${zhBase}（${cnt}個）`)}, en: ${JSON.stringify(`${enBase} (${cnt})`)}, ko: ${JSON.stringify(`${koBase} (${cnt}개)`)} },`
    );
  });
  lines.push('];');
  lines.push('');
  lines.push('// =====================================================');
  lines.push(`// 單字題庫（共 ${allWords.length} 個單字）`);
  lines.push('// =====================================================');
  lines.push('const VOCAB_QUESTIONS = [');
  allCats.forEach(c => {
    const items = allWords.filter(v => v.cat === c.id);
    if (items.length === 0) return;
    lines.push('');
    lines.push(`  // ---------- ${c.id}（共 ${items.length} 個）----------`);
    items.forEach(v => {
      const m = {
        zh: (v.meaning && v.meaning.zh) || '',
        en: (v.meaning && v.meaning.en) || (v.meaning && v.meaning.zh) || '',
        ko: (v.meaning && v.meaning.ko) || `${v.word} (${(v.meaning && v.meaning.zh) || ''})`
      };
      const extraFields = [];
      if (v.pos) extraFields.push(`pos: ${JSON.stringify(v.pos)}`);
      if (v.posUsage) extraFields.push(`posUsage: ${JSON.stringify(v.posUsage)}`);
      if (v.posSub) extraFields.push(`posSub: ${JSON.stringify(v.posSub)}`);
      const extraStr = extraFields.length > 0 ? ', ' + extraFields.join(', ') : '';
      lines.push(
        `  { cat: ${JSON.stringify(v.cat)}, word: ${JSON.stringify(v.word)}, rom: ${JSON.stringify(v.rom || autoRomanize(v.word))}${extraStr}, meaning: ${JSON.stringify(m)} },`
      );
    });
  });
  lines.push('];');
  lines.push('');

  downloadBlobFile('vocab.js', lines.join('\n'), 'application/javascript;charset=utf-8');
  showImportStatus(t().msgExportedVocabJs, false);
}

function exportCustomWordsCsv() {
  const dict = t();
  if (customVocab.length === 0) {
    showImportStatus(dict.msgNoCustomToExport, true);
    return;
  }
  const csvEsc = (s) => {
    const val = String(s ?? '');
    if (/[",\n\r]/.test(val)) return '"' + val.replace(/"/g, '""') + '"';
    return val;
  };
  const rows = ['word,zh,category,romanization,en,pos'];
  customVocab.forEach(v => {
    const posOut = v.posSub === 'counter' ? 'counter' : (v.pos || '');
    rows.push([
      csvEsc(v.word),
      csvEsc(v.meaning.zh),
      csvEsc(v.cat),
      csvEsc(v.rom),
      csvEsc(v.meaning.en),
      csvEsc(posOut)
    ].join(','));
  });
  downloadBlobFile('custom-vocab.csv', '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8');
}

function updateQuizHints() {
  const dict = t();
  if (currentTab === 'hangul') {
    if (quizMode === 'type_ko') {
      document.getElementById('tQuestionHint').textContent = dict.questionHintTypeKo;
      answerInput.placeholder = dict.inputPlaceholderTypeKo;
      answerInput.setAttribute('lang', 'ko');
    } else if (quizMode === 'listen_ko') {
      document.getElementById('tQuestionHint').textContent = dict.questionHintListenKo;
      answerInput.placeholder = dict.inputPlaceholderTypeKo;
      answerInput.setAttribute('lang', 'ko');
    } else {
      document.getElementById('tQuestionHint').textContent = dict.questionHintHangul;
      answerInput.placeholder = dict.inputPlaceholderHangul;
      answerInput.removeAttribute('lang');
    }
  } else if (currentTab === 'rules') {
    const curQ = (quizScreen.classList.contains('active') && questions[currentIndex]) ? questions[currentIndex] : null;
    if (curQ && curQ.rule === 'conjugation') {
      if (quizMode === 'listen_ko') {
        document.getElementById('tQuestionHint').textContent = dict.conjHintListen;
      } else {
        document.getElementById('tQuestionHint').textContent = getConjHintText(curQ.targetForm, curQ.pos, curQ.negStyle);
      }
      answerInput.placeholder = dict.conjInputPlaceholder;
      answerInput.setAttribute('lang', 'ko');
    } else if (curQ && curQ.rule === 'grammar') {
      document.getElementById('tQuestionHint').textContent = quizMode === 'listen_ko' ? dict.grammarHintListen : dict.grammarHintTyping;
      answerInput.placeholder = dict.grammarInputPlaceholder;
      answerInput.setAttribute('lang', 'ko');
    } else if (quizMode === 'listen_ko') {
      document.getElementById('tQuestionHint').textContent = dict.questionHintRulesListen;
      answerInput.placeholder = dict.inputPlaceholderRulesListen;
      answerInput.setAttribute('lang', 'ko');
    } else {
      document.getElementById('tQuestionHint').textContent = dict.questionHintRules;
      answerInput.placeholder = dict.inputPlaceholderRules;
      answerInput.removeAttribute('lang');
    }
  } else if (currentTab === 'vocab') {
    if (quizMode === 'typing') {
      document.getElementById('tQuestionHint').textContent = dict.questionHintVocabType;
      answerInput.placeholder = dict.inputPlaceholderVocab;
      answerInput.setAttribute('lang', 'ko');
    } else if (quizMode === 'self') {
      document.getElementById('tQuestionHint').textContent = dict.questionHintVocabSelf;
    } else {
      document.getElementById('tQuestionHint').textContent = dict.questionHintVocabListen;
      answerInput.placeholder = dict.inputPlaceholderVocab;
      answerInput.setAttribute('lang', 'ko');
    }
  }
}

function selectMode(mode) {
  quizMode = mode;
  document.querySelectorAll('.mode-btn[data-mode]').forEach(b => {
    b.classList.toggle('selected', b.dataset.mode === mode);
  });
  updateQuizHints();
}

function showScreen(screenEl) {
  [startScreen, quizScreen, resultScreen, lookupScreen, qaScreen].forEach(s => { if (s) s.classList.remove('active'); });
  screenEl.classList.add('active');
}

function applyTabUI() {
  const dict = t();
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === currentTab);
  });

  if (currentTab === 'qa') {
    showScreen(qaScreen);
    if (typeof openQATab === 'function') openQATab();
    return;
  }
  if (typeof stopQACountdown === 'function') stopQACountdown();
  if (currentTab === 'lookup') {
    showScreen(lookupScreen);
    renderLookup();
    return;
  }

  hangulPoolGroup.style.display = 'none';
  rulesPoolGroup.style.display = 'none';
  vocabPoolGroup.style.display = 'none';
  rulesGuideWrapper.style.display = 'none';
  conjGuideWrapper.style.display = 'none';
  if (grammarGuideWrapper) grammarGuideWrapper.style.display = 'none';
  vocabGuideWrapper.style.display = 'none';
  vocabImportWrapper.style.display = 'none';

  if (currentTab === 'hangul') {
    hangulPoolGroup.style.display = 'block';
    modeTypeKoBtn.style.display = 'block';
    modeTypeKoBtn.classList.remove('full-span');
    modeListenKoBtn.style.display = 'block';
    modeListenKoBtn.classList.remove('full-span');
    document.getElementById('tTitle').textContent = dict.titleHangul;
    document.getElementById('tSubtitle').textContent = dict.subtitleHangul;
    document.getElementById('tModeTypingSub').textContent = dict.modeTypingSubHangul;
    document.getElementById('tModeSelfSub').textContent = dict.modeSelfSub;
    document.getElementById('tModeTypeKo').textContent = dict.modeTypeKo;
    document.getElementById('tModeTypeKoSub').textContent = dict.modeTypeKoSub;
    document.getElementById('tModeListenKo').textContent = dict.modeListenKo;
    document.getElementById('tModeListenKoSub').textContent = dict.modeListenKoSub;
  } else if (currentTab === 'rules') {
    rulesPoolGroup.style.display = 'block';
    rulesGuideWrapper.style.display = 'block';
    conjGuideWrapper.style.display = 'block';
    if (grammarGuideWrapper) grammarGuideWrapper.style.display = 'block';
    modeTypeKoBtn.style.display = 'none';
    modeListenKoBtn.style.display = 'block';
    modeListenKoBtn.classList.add('full-span');
    if (quizMode === 'type_ko') selectMode('typing');
    document.getElementById('tTitle').textContent = dict.titleRules;
    document.getElementById('tSubtitle').textContent = dict.subtitleRules;
    document.getElementById('tModeTypingSub').textContent = dict.modeTypingSubRules;
    document.getElementById('tModeSelfSub').textContent = dict.modeSelfSub;
    document.getElementById('tModeListenKo').textContent = dict.modeRulesListenKo;
    document.getElementById('tModeListenKoSub').textContent = dict.modeRulesListenKoSub;
    updateConjFilterVisibility();
  } else if (currentTab === 'vocab') {
    vocabPoolGroup.style.display = 'block';
    vocabGuideWrapper.style.display = 'block';
    vocabImportWrapper.style.display = 'block';
    modeTypeKoBtn.style.display = 'block';
    modeTypeKoBtn.classList.add('full-span');
    modeListenKoBtn.style.display = 'none';
    if (quizMode === 'listen_ko') selectMode('typing');
    document.getElementById('tTitle').textContent = dict.titleVocab;
    updateVocabDynamicTexts();
    document.getElementById('tModeTypingSub').textContent = dict.modeTypingSubVocab;
    document.getElementById('tModeSelfSub').textContent = dict.modeSelfSubVocab;
    document.getElementById('tModeTypeKo').textContent = dict.modeTypeKoVocab;
    document.getElementById('tModeTypeKoSub').textContent = dict.modeTypeKoVocabSub;
  }
  updateQuizHints();
}

function updateGuideToggleText() {
  const dict = t();
  const isRulesOpen = guideBox.classList.contains('open');
  document.getElementById('tGuideToggle').textContent = isRulesOpen ? dict.guideToggleOpen : dict.guideToggle;
  guideArrow.textContent = isRulesOpen ? '▲' : '▼';

  const isConjOpen = conjGuideBox.classList.contains('open');
  const conjCount = (typeof CONJUGATION_DATA !== 'undefined') ? CONJUGATION_DATA.length : 0;
  document.getElementById('tConjGuideToggle').textContent = isConjOpen
    ? dict.conjGuideToggleOpen
    : dict.conjGuideToggle(conjCount);
  conjGuideArrow.textContent = isConjOpen ? '▲' : '▼';

  if (grammarGuideBox) {
    const isGramOpen = grammarGuideBox.classList.contains('open');
    const gramTextEl = document.getElementById('tGrammarGuideToggle');
    if (gramTextEl) gramTextEl.textContent = isGramOpen ? dict.grammarGuideToggleOpen : dict.grammarGuideToggle;
    if (grammarGuideArrow) grammarGuideArrow.textContent = isGramOpen ? '▲' : '▼';
  }

  const isVocabOpen = vocabGuideBox.classList.contains('open');
  const totalWords = getAllVocabQuestions().length;
  document.getElementById('tVocabGuideToggle').textContent = isVocabOpen
    ? dict.vocabGuideToggleOpen
    : dict.vocabGuideToggleDynamic(totalWords);
  vocabGuideArrow.textContent = isVocabOpen ? '▲' : '▼';

  const isImportOpen = vocabImportBox.classList.contains('open');
  document.getElementById('tVocabImportToggle').textContent = isImportOpen
    ? dict.vocabImportToggleOpen
    : dict.vocabImportToggle(customVocab.length);
  vocabImportArrow.textContent = isImportOpen ? '▲' : '▼';
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('hangul_quiz_lang', lang);
  const dict = t();

  document.documentElement.lang = dict.htmlLang;
  document.title = dict.titleHangul;
  document.getElementById('testAudioBtn').textContent = dict.testAudio;
  renderDesktopAudioBar();

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.getElementById('tabHangul').textContent = dict.tabHangul;
  document.getElementById('tabRules').textContent = dict.tabRules;
  document.getElementById('tabVocab').textContent = dict.tabVocab;
  document.getElementById('tabQA').textContent = dict.tabQA;
  document.getElementById('tabLookup').textContent = dict.tabLookup;

  document.getElementById('tPoolLabel').textContent = dict.poolLabel;
  document.getElementById('tPoolAll').textContent = dict.poolAll;
  document.getElementById('tPoolBasic').textContent = dict.poolBasic;
  document.getElementById('tPoolCompound').textContent = dict.poolCompound;
  document.getElementById('tRuleLabel').textContent = dict.ruleLabel;
  document.getElementById('tConjLessonLabel').textContent = dict.conjLessonLabel;
  document.getElementById('tConjPosLabel').textContent = dict.conjPosLabel;
  document.getElementById('tConjFormLabel').textContent = dict.conjFormLabel;
  document.getElementById('tVocabLabel').textContent = dict.vocabLabel;
  vocabSelectAllBtn.textContent = dict.vocabSelectAll;
  vocabClearAllBtn.textContent = dict.vocabClearAll;
  vocabSelectWarning.textContent = dict.vocabSelectWarning;
  subtabSingle.textContent = dict.subtabSingle;
  subtabBulk.textContent = dict.subtabBulk;
  document.getElementById('tAddCatLabel').textContent = dict.addCatLabel;
  addVocabNewCatInput.placeholder = dict.newCatPlaceholder;
  document.getElementById('tAddWordLabel').textContent = dict.addWordLabel;
  addVocabWordInput.placeholder = dict.addWordPlaceholder;
  document.getElementById('tAddZhLabel').textContent = dict.addZhLabel;
  addVocabZhInput.placeholder = dict.addZhPlaceholder;
  document.getElementById('tAddRomLabel').textContent = dict.addRomLabel;
  addVocabRomInput.placeholder = dict.addRomPlaceholder;
  document.getElementById('tAddEnLabel').textContent = dict.addEnLabel;
  document.getElementById('tAddPosLabel').textContent = dict.addPosLabel;
  document.getElementById('tVocabPoolPosLabel').textContent = dict.vocabPoolPosLabel;
  populateAddVocabPosSelect();
  addVocabEnInput.placeholder = dict.addEnPlaceholder;
  addVocabSubmitBtn.textContent = dict.addVocabBtn;
  document.getElementById('tBulkCatLabel').textContent = dict.bulkCatLabel;
  bulkVocabNewCatInput.placeholder = dict.newCatPlaceholder;
  document.getElementById('tBulkFormatHint').innerHTML = dict.bulkFormatHint;
  bulkVocabInput.placeholder = dict.bulkPlaceholder;
  bulkFileBtn.textContent = dict.bulkFileBtn;
  bulkImportBtn.textContent = dict.bulkImportBtn;
  document.getElementById('tImportManageNote').textContent = dict.importManageNote;
  exportVocabJsBtn.textContent = dict.exportVocabJs;
  exportCustomCsvBtn.textContent = dict.exportCustomCsv;
  clearCustomVocabBtn.textContent = dict.clearCustomVocab;
  populateRuleSelect();
  populateConjFilters();
  populateVocabSelect();
  renderCore5Guide();
  renderConjugationGuide();
  renderGrammarGuide();
  renderVocabGuide();
  updateGuideToggleText();

  document.getElementById('tCountLabel').textContent = dict.countLabel;
  document.querySelectorAll('.chip[data-count]').forEach(c => {
    c.textContent = dict.countUnit(c.dataset.count);
  });
  document.getElementById('tModeLabel').textContent = dict.modeLabel;
  document.getElementById('tModeTyping').textContent = dict.modeTyping;
  document.getElementById('tModeSelf').textContent = dict.modeSelf;
  document.getElementById('tAutoSpeak').textContent = dict.autoSpeak;
  document.getElementById('startBtn').textContent = dict.startBtn;

  document.getElementById('quitBtn').textContent = dict.quitBtn;
  qListenBtn.textContent = dict.listenBtn;
  dontKnowBtn.textContent = dict.dontKnowBtn;
  submitBtn.textContent = dict.submitBtn;
  selfRevealBtn.textContent = dict.selfRevealBtn;
  speakBtn.textContent = dict.speakBtn;
  document.getElementById('markWrongBtn').textContent = dict.markWrongBtn;
  document.getElementById('markCorrectBtn').textContent = dict.markCorrectBtn;

  document.getElementById('tResultTitle').textContent = dict.resultTitle;
  document.getElementById('tAnalysisTitle').textContent = dict.analysisTitle;
  document.getElementById('playAgainBtn').textContent = dict.playAgain;
  document.getElementById('backHomeBtn').textContent = dict.backHome;

  document.getElementById('tLookupTitle').textContent = dict.lookupTitle;
  document.getElementById('tLookupSubtitle').textContent = dict.lookupSubtitle;
  lookupInput.placeholder = dict.lookupPlaceholder;
  lookupEmptyMsg.textContent = dict.lookupEmpty;
  document.getElementById('tLookupPronLabel').textContent = dict.lookupPronLabel;
  document.getElementById('lookupSpeakBtn').textContent = dict.lookupSpeak;
  document.getElementById('lookupClearBtn').textContent = dict.lookupClear;
  document.getElementById('tLookupConjTitle').textContent = dict.lookupConjTitle;
  if (conjGuideSearchInput) conjGuideSearchInput.placeholder = dict.conjSearchPlaceholder;
  if (vocabGuideSearchInput) vocabGuideSearchInput.placeholder = dict.vocabSearchPlaceholder;

  if (typeof applyQALanguage === 'function') applyQALanguage();
  applyTabUI();

  if (quizScreen.classList.contains('active') && questions.length > 0) {
    const q = questions[currentIndex];
    progressText.textContent = dict.progress(currentIndex + 1, questions.length);
    liveScoreText.textContent = dict.liveScore(correctCount);
    nextBtn.textContent = currentIndex === questions.length - 1 ? dict.finishBtn : dict.nextBtn;

    if (q.kind === 'rule') {
      qMeaning.textContent = q.meaning[currentLang];
      ruleBadge.textContent = getRuleLabel(q.rule);
      if (q.rule === 'conjugation') {
        const bInfo = getConjBadgeInfo(q.targetForm, q.pos, q.negStyle);
        qFormBadge.textContent = `${getPosLabel(q.pos)} · ${bInfo.text}`;
        qFormBadge.className = 'q-form-badge' + (bInfo.isNeg ? ' neg' : '') + (bInfo.isPast ? ' past' : '');
        qFormBadge.style.display = 'inline-block';
        const formsText = q.allForms ? ` | ${dict.conjAllFormsLabel(q.allForms)}` : '';
        ruleNote.textContent = `${q.meaning[currentLang]}｜${q.note[currentLang]}${formsText}`;
        if (quizMode !== 'listen_ko') {
          qBaseSpeakBtn.textContent = dict.speakBaseWord(q.word);
          qBaseSpeakBtn.style.display = 'inline-block';
        }
      } else if (q.rule === 'grammar') {
        qFormBadge.textContent = `${dict.grammarBadgePrefix} · ${q.grammarTag || ''}`;
        qFormBadge.className = 'q-form-badge grammar-badge';
        qFormBadge.style.display = 'inline-block';
        qBaseSpeakBtn.style.display = 'none';
        const fullTxt = q.fullSentence ? ` | ${dict.grammarFullLabel}${q.fullSentence}` : '';
        ruleNote.textContent = `${q.meaning[currentLang]}｜${q.note[currentLang]}${fullTxt}`;
      } else {
        qFormBadge.style.display = 'none';
        qBaseSpeakBtn.style.display = 'none';
        ruleNote.textContent = quizMode === 'listen_ko'
          ? `${q.meaning[currentLang]}｜${q.note[currentLang]}`
          : q.note[currentLang];
      }
    } else if (q.kind === 'vocab') {
      const m = getVocabPosMeta(q);
      if (quizMode === 'typing') qWord.textContent = q.meaning[currentLang];
      if (quizMode === 'typing' || quizMode === 'self') {
        qFormBadge.textContent = `${m.shortLabel} · ${m.fullLabel}${m.subTag ? ` · ${m.subTag}` : ''}`;
        qFormBadge.className = `q-form-badge ${m.qBadgeCls}`;
        qFormBadge.style.display = 'inline-block';
      }
      vocabPosFeedbackBadge.textContent = m.shortLabel;
      vocabPosFeedbackBadge.className = `pos-badge ${m.badgeCls}`;
      vocabPosFeedbackBadge.style.display = 'inline-block';
      if (m.subTag) {
        vocabPosFeedbackSub.textContent = m.subTag;
        vocabPosFeedbackSub.className = `pos-sub-tag ${m.subCls}`;
        vocabPosFeedbackSub.style.display = 'inline-block';
      } else {
        vocabPosFeedbackSub.style.display = 'none';
      }
      ruleBadge.textContent = getVocabCatLabel(q.cat);
      ruleNote.textContent = q.meaning[currentLang];
      if (m.conj) {
        vocabConjFeedbackNote.textContent = dict.vocabConjHintQuiz(m.conj.polite, m.conj.formal, m.conj.politePast);
        vocabConjFeedbackNote.style.display = 'block';
      } else {
        vocabConjFeedbackNote.style.display = 'none';
      }
    }

    updateFeedbackSpeakButtons(q);
    if (lastFeedbackState) {
      if (lastFeedbackState.type === 'correct') statusTag.textContent = dict.statusCorrect;
      else if (lastFeedbackState.type === 'wrong') {
        statusTag.textContent = dict.statusWrong;
        userWrongNote.textContent = dict.yourAnswer(lastFeedbackState.userAns || dict.noAnswer);
      } else if (lastFeedbackState.type === 'skipped') {
        statusTag.textContent = dict.statusSkipped;
        userWrongNote.textContent = dict.yourAnswer(dict.noAnswer);
      } else if (lastFeedbackState.type === 'self') {
        statusTag.textContent = dict.statusSelf;
      }
    }
  } else if (resultScreen.classList.contains('active') && questions.length > 0) {
    renderResultContent();
  } else if (lookupScreen.classList.contains('active')) {
    renderLookup();
  }
}

function renderLookup() {
  const dict = t();
  const val = lookupInput.value.trim();
  if (!val) {
    lookupEmptyMsg.style.display = 'block';
    lookupOutput.style.display = 'none';
    lookupConjSection.style.display = 'none';
    lookupConjList.innerHTML = '';
    return;
  }

  const conjListData = (typeof CONJUGATION_DATA !== 'undefined' && Array.isArray(CONJUGATION_DATA))
    ? CONJUGATION_DATA : [];
  const conjMatches = findConjugationMatches(val, conjListData, { allowTokenFallback: true });
  const hasHangul = /[\uAC00-\uD7A3\u3131-\u318E]/.test(val);

  if (!hasHangul && conjMatches.length > 0) {
    lookupEmptyMsg.style.display = 'none';
    lookupOutput.style.display = 'none';
  } else {
    const res = analyzeKoreanText(val);
    lookupEmptyMsg.style.display = 'none';
    lookupOutput.style.display = 'block';

    lookupPron.textContent = `[${res.pronText}]`;
    lookupRom.textContent = res.romText;

    lookupRulesBadges.innerHTML = res.rules.length > 0
      ? res.rules.map(r => `<span class="rule-badge">${getRuleLabel(r)}</span>`).join('')
      : '';

    jamoBreakdown.innerHTML = res.breakdown.map(b => `
      <div class="jamo-card">
        <div class="jamo-char">${escapeHtml(b.orig)}${b.orig !== b.pron ? ` → ${escapeHtml(b.pron)}` : ''}</div>
        <div class="jamo-parts">${escapeHtml(b.parts)}</div>
        <div class="jamo-rom">${escapeHtml(b.rom)}</div>
      </div>
    `).join('');
  }

  if (conjMatches.length > 0) {
    const MAX_CARDS = 8;
    const shown = conjMatches.slice(0, MAX_CARDS);
    lookupConjSub.textContent = dict.lookupConjSub(conjMatches.length);
    lookupConjList.innerHTML = `<div class="conj-card-list">` +
      shown.map(en => renderConjCardHtml(en.item, en.matchedKeys, true)).join('') +
      `</div>`;
    lookupConjList.querySelectorAll('.mini-speak').forEach(btn => {
      btn.addEventListener('click', () => speakKorean(btn.dataset.speak));
    });
    if (conjMatches.length > MAX_CARDS) {
      lookupConjMore.textContent = dict.lookupConjMore(MAX_CARDS, conjMatches.length);
      lookupConjMore.style.display = 'block';
    } else {
      lookupConjMore.style.display = 'none';
    }
    lookupConjSection.style.display = 'block';
  } else {
    lookupConjSection.style.display = 'none';
    lookupConjList.innerHTML = '';
    lookupConjMore.style.display = 'none';
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz(customList = null) {
  if (customList && customList.length > 0) {
    questions = shuffle(customList);
  } else {
    let count = parseInt(countInput.value, 10);
    if (isNaN(count) || count < 1) count = 8;
    if (count > 50) count = 50;
    countInput.value = count;

    if (currentTab === 'hangul') {
      const poolType = poolSelect.value;
      const filteredVowels = poolType === 'all' ? VOWELS : VOWELS.filter(v => v.type === poolType);
      const all = [];
      for (const c of CONSONANTS) {
        for (const v of filteredVowels) {
          all.push({
            kind: 'hangul',
            consonant: c,
            vowel: v,
            combined: combineHangul(c.idx, v.idx),
            romanization: c.rom + v.rom
          });
        }
      }
      questions = shuffle(all).slice(0, count);
    } else if (currentTab === 'rules') {
      const selectedRule = ruleSelect.value;
      let pool = [];
      if (selectedRule === 'all') {
        const gList = (typeof GRAMMAR_QUESTIONS !== 'undefined' && Array.isArray(GRAMMAR_QUESTIONS)) ? GRAMMAR_QUESTIONS : [];
        pool = RULE_QUESTIONS.map(item => ({ kind: 'rule', ...item }))
          .concat(gList.map(item => ({ kind: 'rule', ...item })))
          .concat(buildConjugationQuestions('all', 'all', 'all'));
      } else if (selectedRule === 'grammar') {
        const gList = (typeof GRAMMAR_QUESTIONS !== 'undefined' && Array.isArray(GRAMMAR_QUESTIONS)) ? GRAMMAR_QUESTIONS : [];
        pool = gList.map(item => ({ kind: 'rule', ...item }));
      } else if (selectedRule === 'conjugation') {
        pool = buildConjugationQuestions(
          conjLessonSelect.value || 'all',
          conjPosSelect.value || 'all',
          conjFormSelect.value || 'all'
        );
      } else {
        pool = RULE_QUESTIONS.filter(item => item.rule === selectedRule)
          .map(item => ({ kind: 'rule', ...item }));
      }
      if (pool.length === 0) return;
      questions = shuffle(pool).slice(0, Math.min(count, pool.length));
    } else if (currentTab === 'vocab') {
      if (selectedVocabCats.size === 0) {
        vocabSelectWarning.textContent = t().vocabSelectWarning;
        vocabSelectWarning.style.display = 'block';
        vocabTopicGrid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const pool = getAllVocabQuestions().filter(item => selectedVocabCats.has(item.cat) && matchesVocabPosFilter(item, vocabPoolPos));
      if (pool.length === 0) {
        vocabSelectWarning.textContent = vocabPoolPos === 'all' ? t().msgEmptyVocabCat : t().msgEmptyVocabPos;
        vocabSelectWarning.style.display = 'block';
        return;
      }
      vocabSelectWarning.style.display = 'none';
      questions = shuffle(pool).slice(0, Math.min(count, pool.length)).map(item => ({ kind: 'vocab', ...item }));
    }
  }

  currentIndex = 0;
  correctCount = 0;
  wrongRecords = [];
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  isAnswered = false;
  lastFeedbackState = null;
  const dict = t();
  const q = questions[currentIndex];

  updateQuizHints();
  progressText.textContent = dict.progress(currentIndex + 1, questions.length);
  liveScoreText.textContent = dict.liveScore(correctCount);
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  hangulQuestionView.style.display = 'none';
  hangulListenView.style.display = 'none';
  ruleQuestionView.style.display = 'none';
  const qBoxEl = quizScreen.querySelector('.question-box');
  clearPosStripes(qBoxEl);
  clearPosStripes(feedbackBox);

  if (q.kind === 'hangul') {
    if (quizMode === 'type_ko') {
      hangulListenView.style.display = 'block';
      qRomDisplay.style.display = 'block';
      qRomDisplay.textContent = q.romanization;
      if (autoSpeakCheck.checked) speakKorean(q.combined);
    } else if (quizMode === 'listen_ko') {
      hangulListenView.style.display = 'block';
      qRomDisplay.style.display = 'none'; // 先隱藏羅馬拼音，作答後才顯示
      if (autoSpeakCheck.checked) speakKorean(q.combined);
    } else {
      hangulQuestionView.style.display = 'block';
      qConsonant.textContent = q.consonant.char;
      qVowel.textContent = q.vowel.char;
    }
  } else if (q.kind === 'rule') {
    if (quizMode === 'listen_ko') {
      hangulListenView.style.display = 'block';
      qRomDisplay.style.display = 'none';
      qFormBadge.style.display = 'none';
      qBaseSpeakBtn.style.display = 'none';
      if (autoSpeakCheck.checked) speakKorean(getSpeakText(q));
    } else {
      ruleQuestionView.style.display = 'block';
      if (q.rule === 'conjugation') {
        const bInfo = getConjBadgeInfo(q.targetForm, q.pos, q.negStyle);
        qFormBadge.textContent = `${getPosLabel(q.pos)} · ${bInfo.text}`;
        qFormBadge.className = 'q-form-badge' + (bInfo.isNeg ? ' neg' : '') + (bInfo.isPast ? ' past' : '');
        qFormBadge.style.display = 'inline-block';
        qBaseSpeakBtn.textContent = dict.speakBaseWord(q.word);
        qBaseSpeakBtn.style.display = 'inline-block';
      } else if (q.rule === 'grammar') {
        qFormBadge.textContent = `${dict.grammarBadgePrefix} · ${q.grammarTag || ''}`;
        qFormBadge.className = 'q-form-badge grammar-badge';
        qFormBadge.style.display = 'inline-block';
        qBaseSpeakBtn.style.display = 'none';
      } else {
        qFormBadge.style.display = 'none';
        qBaseSpeakBtn.style.display = 'none';
      }
      qWord.textContent = q.word;
      qMeaning.textContent = q.meaning[currentLang];
    }
  } else if (q.kind === 'vocab') {
    const m = getVocabPosMeta(q);
    if (quizMode === 'type_ko') {
      // 純聽音打韓文：作答後才顯示詞性徽章與色條，避免提前爆雷
      qFormBadge.style.display = 'none';
      qBaseSpeakBtn.style.display = 'none';
      hangulListenView.style.display = 'block';
      qRomDisplay.style.display = 'none';
      if (autoSpeakCheck.checked) speakKorean(q.word);
    } else if (quizMode === 'typing') {
      qFormBadge.textContent = `${m.shortLabel} · ${m.fullLabel}${m.subTag ? ` · ${m.subTag}` : ''}`;
      qFormBadge.className = `q-form-badge ${m.qBadgeCls}`;
      qFormBadge.style.display = 'inline-block';
      if (qBoxEl) qBoxEl.classList.add(m.stripeCls);
      qBaseSpeakBtn.style.display = 'none';
      ruleQuestionView.style.display = 'block';
      qWord.textContent = q.meaning[currentLang];
      qMeaning.textContent = getVocabCatLabel(q.cat);
    } else {
      qFormBadge.textContent = `${m.shortLabel} · ${m.fullLabel}${m.subTag ? ` · ${m.subTag}` : ''}`;
      qFormBadge.className = `q-form-badge ${m.qBadgeCls}`;
      qFormBadge.style.display = 'inline-block';
      if (qBoxEl) qBoxEl.classList.add(m.stripeCls);
      qBaseSpeakBtn.style.display = 'none';
      ruleQuestionView.style.display = 'block';
      qWord.textContent = q.word;
      qMeaning.textContent = getVocabCatLabel(q.cat);
    }
  }

  feedbackBox.className = 'feedback';
  ruleExplainBox.style.display = 'none';
  userWrongNote.style.display = 'none';
  nextBtn.style.display = 'none';
  selfGradeBtns.style.display = 'none';

  if (quizMode === 'typing' || quizMode === 'type_ko' || quizMode === 'listen_ko') {
    typingArea.style.display = 'flex';
    selfRevealArea.style.display = 'none';
    answerInput.value = '';
    answerInput.disabled = false;
    submitBtn.disabled = false;
    dontKnowBtn.disabled = false;
    setTimeout(() => answerInput.focus(), 50);
  } else {
    typingArea.style.display = 'none';
    selfRevealArea.style.display = 'block';
  }
}

function populateAnswerBox(q) {
  updateFeedbackSpeakButtons(q);
  clearPosStripes(feedbackBox);
  vocabPosFeedbackBadge.style.display = 'none';
  vocabPosFeedbackSub.style.display = 'none';
  vocabConjFeedbackNote.style.display = 'none';
  if (q.kind === 'hangul') {
    resultChar.textContent = q.combined;
    resultRom.textContent = (quizMode === 'type_ko' || quizMode === 'listen_ko')
      ? `${q.consonant.char} + ${q.vowel.char} (${q.romanization})`
      : q.romanization;
    ruleExplainBox.style.display = 'none';
  } else if (q.kind === 'rule') {
    if (q.rule === 'conjugation') {
      const formWord = q.answer || q.pron;
      resultChar.textContent = formWord === q.pron ? formWord : `${formWord} [${q.pron}]`;
      const formsText = q.allForms ? ` | ${t().conjAllFormsLabel(q.allForms)}` : '';
      ruleNote.textContent = `${q.word}（${q.meaning[currentLang]}）｜${q.note[currentLang]}${formsText}`;
    } else if (q.rule === 'grammar') {
      resultChar.textContent = q.fullSentence || q.answer;
      const altTxt = (Array.isArray(q.altAnswers) && q.altAnswers.length > 0) ? `（亦可：${q.altAnswers.join(' / ')}）` : '';
      ruleNote.textContent = `${q.answer}${altTxt}｜${q.meaning[currentLang]}｜${q.note[currentLang]}`;
    } else if (quizMode === 'listen_ko') {
      resultChar.textContent = `${q.word} → [${q.pron}]`;
      ruleNote.textContent = `${q.meaning[currentLang]}｜${q.note[currentLang]}`;
    } else {
      resultChar.textContent = `[${q.pron}]`;
      ruleNote.textContent = q.note[currentLang];
    }
    resultRom.textContent = q.rom;
    ruleBadge.textContent = getRuleLabel(q.rule);
    ruleExplainBox.style.display = 'block';
  } else if (q.kind === 'vocab') {
    const dict = t();
    const m = getVocabPosMeta(q);
    feedbackBox.classList.add(m.stripeCls);
    vocabPosFeedbackBadge.textContent = `${m.shortLabel}`;
    vocabPosFeedbackBadge.className = `pos-badge ${m.badgeCls}`;
    vocabPosFeedbackBadge.title = m.fullLabel;
    vocabPosFeedbackBadge.style.display = 'inline-block';
    if (m.subTag) {
      vocabPosFeedbackSub.textContent = m.subTag;
      vocabPosFeedbackSub.className = `pos-sub-tag ${m.subCls}`;
      vocabPosFeedbackSub.style.display = 'inline-block';
    }
    resultChar.textContent = q.word;
    resultRom.textContent = q.rom;
    ruleBadge.textContent = getVocabCatLabel(q.cat);
    ruleNote.textContent = q.meaning[currentLang];
    if (m.conj) {
      vocabConjFeedbackNote.textContent = dict.vocabConjHintQuiz(m.conj.polite, m.conj.formal, m.conj.politePast);
      vocabConjFeedbackNote.style.display = 'block';
    }
    ruleExplainBox.style.display = 'block';
  }
}

function getSpeakText(q) {
  if (q.kind === 'hangul') return q.combined;
  if (q.rule === 'conjugation' && q.answer) return q.answer;
  if (q.rule === 'grammar' && q.fullSentence) return q.fullSentence;
  return q.word;
}

function checkTypingAnswer(skipped = false) {
  if (isAnswered) return;
  isAnswered = true;

  const dict = t();
  const q = questions[currentIndex];
  const rawInput = answerInput.value.trim();
  const cleanInput = rawInput.replace(/\s+/g, '');
  const normalized = cleanInput.toLowerCase();

  let isCorrect = false;
  if (!skipped && normalized) {
    if (q.kind === 'hangul') {
      isCorrect = (quizMode === 'type_ko' || quizMode === 'listen_ko')
        ? cleanInput === q.combined
        : normalized === q.romanization.toLowerCase();
    } else if (q.kind === 'rule') {
      const cleanPron = q.pron.replace(/\s+/g, '');
      const cleanWord = q.word.replace(/\s+/g, '');
      const cleanAns = (q.answer || '').replace(/\s+/g, '');
      if (q.rule === 'conjugation') {
        const altAnsMatch = Array.isArray(q.altAnswers) && q.altAnswers.some(a => cleanInput === String(a).replace(/\s+/g, ''));
        const altPronMatch = Array.isArray(q.altProns) && q.altProns.some(p => cleanInput === String(p).replace(/\s+/g, ''));
        isCorrect = (cleanAns && cleanInput === cleanAns) || (cleanInput === cleanPron) || altAnsMatch || altPronMatch || (normalized === q.rom.toLowerCase());
      } else if (q.rule === 'grammar') {
        const altAnsMatch = Array.isArray(q.altAnswers) && q.altAnswers.some(a => cleanInput === String(a).replace(/\s+/g, ''));
        const normFull = String(q.fullSentence || '').replace(/[\s?!.,~。？！，、]/g, '');
        const normIn = String(rawInput || '').replace(/[\s?!.,~。？！，、]/g, '');
        isCorrect = (cleanAns && cleanInput === cleanAns) || (cleanInput === cleanPron) || altAnsMatch || (normalized === q.rom.toLowerCase()) || (quizMode === 'listen_ko' && normFull && normIn === normFull);
      } else if (quizMode === 'listen_ko') {
        isCorrect = (cleanInput === cleanWord) || (cleanInput === cleanPron) || (normalized === q.rom.toLowerCase());
      } else {
        isCorrect = (cleanInput === cleanPron) || (normalized === q.rom.toLowerCase());
      }
    } else if (q.kind === 'vocab') {
      const normVocab = s => String(s || '').replace(/[\s?!.,~。？！，、]/g, '');
      isCorrect = normVocab(rawInput) === normVocab(q.word);
    }
  }

  answerInput.disabled = true;
  submitBtn.disabled = true;
  dontKnowBtn.disabled = true;

  populateAnswerBox(q);

  if (isCorrect) {
    correctCount++;
    lastFeedbackState = { type: 'correct', userAns: rawInput };
    const _st = q.kind === 'vocab' ? getVocabPosMeta(q).stripeCls : '';
    feedbackBox.className = 'feedback show correct' + (_st ? ' ' + _st : '');
    statusTag.textContent = dict.statusCorrect;
  } else {
    wrongRecords.push({
      ...q,
      userAnswerType: skipped || !rawInput ? 'noAnswer' : 'typed',
      userAnswerRaw: rawInput
    });
    lastFeedbackState = { type: skipped ? 'skipped' : 'wrong', userAns: rawInput };
    const _st = q.kind === 'vocab' ? getVocabPosMeta(q).stripeCls : '';
    feedbackBox.className = 'feedback show wrong' + (_st ? ' ' + _st : '');
    statusTag.textContent = skipped ? dict.statusSkipped : dict.statusWrong;
    userWrongNote.textContent = dict.yourAnswer(skipped || !rawInput ? dict.noAnswer : rawInput);
    userWrongNote.style.display = 'block';
  }

  liveScoreText.textContent = dict.liveScore(correctCount);
  nextBtn.textContent = currentIndex === questions.length - 1 ? dict.finishBtn : dict.nextBtn;
  nextBtn.style.display = 'block';

  if (autoSpeakCheck.checked) speakKorean(getSpeakText(q));
}

function revealSelfAnswer() {
  const dict = t();
  const q = questions[currentIndex];
  lastFeedbackState = { type: 'self' };
  selfRevealArea.style.display = 'none';
  populateAnswerBox(q);
  statusTag.textContent = dict.statusSelf;
  const _st = q.kind === 'vocab' ? getVocabPosMeta(q).stripeCls : '';
  feedbackBox.className = 'feedback show neutral' + (_st ? ' ' + _st : '');
  selfGradeBtns.style.display = 'grid';

  if (autoSpeakCheck.checked) speakKorean(getSpeakText(q));
}

function gradeSelf(isCorrect) {
  const q = questions[currentIndex];
  if (isCorrect) correctCount++;
  else wrongRecords.push({ ...q, userAnswerType: 'selfWrong', userAnswerRaw: '' });
  goNext();
}

function goNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    progressFill.style.width = '100%';
    showScreen(resultScreen);
    renderResultContent();
  }
}

function renderResultContent() {
  const dict = t();
  const total = questions.length;
  const rate = Math.round((correctCount / total) * 100);

  document.getElementById('finalScore').textContent = `${correctCount} / ${total}`;
  document.getElementById('finalRate').textContent = dict.rate(rate);

  let comment = dict.commentLow;
  if (rate === 100) comment = dict.comment100;
  else if (rate >= 80) comment = dict.comment80;
  else if (rate >= 60) comment = dict.comment60;
  document.getElementById('resultComment').textContent = comment;

  const weakSummary = document.getElementById('weakSummary');
  const wrongList = document.getElementById('wrongList');
  const retryWrongBtn = document.getElementById('retryWrongBtn');

  wrongList.innerHTML = '';

  if (wrongRecords.length === 0) {
    weakSummary.innerHTML = `<p style="color:#34d399; font-size:0.95rem;">${dict.noWrongMsg}</p>`;
    retryWrongBtn.style.display = 'none';
    return;
  }

  if (currentTab === 'hangul') {
    const cMap = {};
    const vMap = {};
    wrongRecords.forEach(item => {
      const cKey = `${item.consonant.char} (${item.consonant.rom || dict.silent})`;
      const vKey = `${item.vowel.char} (${item.vowel.rom})`;
      cMap[cKey] = (cMap[cKey] || 0) + 1;
      vMap[vKey] = (vMap[vKey] || 0) + 1;
    });

    const topC = Object.entries(cMap).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const topV = Object.entries(vMap).sort((a, b) => b[1] - a[1]).slice(0, 4);

    weakSummary.innerHTML = `
      <div style="font-size:0.85rem; color:#9ca3af; margin-bottom:6px;">${dict.weakC}</div>
      <div class="weak-tags">${topC.map(([k, n]) => `<span class="weak-tag">${k} ×${n}</span>`).join('')}</div>
      <div style="font-size:0.85rem; color:#9ca3af; margin-bottom:6px;">${dict.weakV}</div>
      <div class="weak-tags">${topV.map(([k, n]) => `<span class="weak-tag">${k} ×${n}</span>`).join('')}</div>
    `;

    wrongRecords.forEach(item => {
      let ansLabel = item.userAnswerRaw;
      if (item.userAnswerType === 'noAnswer') ansLabel = dict.noAnswer;
      else if (item.userAnswerType === 'selfWrong') ansLabel = dict.selfWrong;

      const row = document.createElement('div');
      row.className = 'wrong-item';
      row.innerHTML = `
        <div class="wrong-left">
          <div class="wrong-combined">${item.combined}</div>
          <div class="wrong-detail">
            <div>${item.consonant.char} + ${item.vowel.char} → <span class="ans">${item.romanization}</span></div>
            <div class="yours">${dict.yourAnswer(ansLabel)}</div>
          </div>
        </div>
        <button type="button" class="mini-speak">${dict.miniSpeak}</button>
      `;
      row.querySelector('.mini-speak').addEventListener('click', () => speakKorean(item.combined));
      wrongList.appendChild(row);
    });
  } else if (currentTab === 'rules') {
    const rMap = {};
    wrongRecords.forEach(item => { rMap[item.rule] = (rMap[item.rule] || 0) + 1; });
    const topR = Object.entries(rMap).sort((a, b) => b[1] - a[1]);

    weakSummary.innerHTML = `
      <div style="font-size:0.85rem; color:#9ca3af; margin-bottom:6px;">${dict.weakRules}</div>
      <div class="weak-tags">${topR.map(([ruleId, n]) => `<span class="weak-tag">${getRuleLabel(ruleId)} ×${n}</span>`).join('')}</div>
    `;

    wrongRecords.forEach(item => {
      let ansLabel = item.userAnswerRaw;
      if (item.userAnswerType === 'noAnswer') ansLabel = dict.noAnswer;
      else if (item.userAnswerType === 'selfWrong') ansLabel = dict.selfWrong;

      const row = document.createElement('div');
      row.className = 'wrong-item';
      const targetDisplay = (item.rule === 'conjugation' || item.rule === 'grammar') && item.answer
        ? `${escapeHtml(item.answer)}${item.rule === 'grammar' && item.fullSentence ? ` · ${escapeHtml(item.fullSentence)}` : (item.answer !== item.pron ? ` [${escapeHtml(item.pron)}]` : '')}`
        : `[${escapeHtml(item.pron)}]`;
      const isConj = item.rule === 'conjugation' && item.answer;
      const targetAudio = isConj ? item.answer : (item.rule === 'grammar' && item.fullSentence ? item.fullSentence : item.word);
      const btnsHtml = isConj
        ? `<div class="wrong-actions">
             <button type="button" class="mini-speak conj-base-speak" data-speak="${escapeHtml(item.word)}">${escapeHtml(dict.conjBaseSpeakShort)}</button>
             <button type="button" class="mini-speak" data-speak="${escapeHtml(targetAudio)}">${escapeHtml(dict.conjAnswerSpeakShort)}</button>
           </div>`
        : `<button type="button" class="mini-speak" data-speak="${escapeHtml(targetAudio)}">${escapeHtml(dict.miniSpeak)}</button>`;
      row.innerHTML = `
        <div class="wrong-left">
          <div class="wrong-combined">${escapeHtml(item.word)}</div>
          <div class="wrong-detail">
            <div>→ <span class="ans">${targetDisplay}</span> (${escapeHtml(item.rom)})</div>
            <div class="rule-mini">${escapeHtml(getRuleLabel(item.rule))}</div>
            <div class="yours">${escapeHtml(dict.yourAnswer(ansLabel))}</div>
          </div>
        </div>
        ${btnsHtml}
      `;
      row.querySelectorAll('.mini-speak').forEach(b => {
        b.addEventListener('click', () => speakKorean(b.dataset.speak));
      });
      wrongList.appendChild(row);
    });
  } else if (currentTab === 'vocab') {
    const cMap = {};
    wrongRecords.forEach(item => { cMap[item.cat] = (cMap[item.cat] || 0) + 1; });
    const topC = Object.entries(cMap).sort((a, b) => b[1] - a[1]);

    weakSummary.innerHTML = `
      <div style="font-size:0.85rem; color:#9ca3af; margin-bottom:6px;">${dict.weakVocab}</div>
      <div class="weak-tags">${topC.map(([catId, n]) => `<span class="weak-tag">${getVocabCatLabel(catId)} ×${n}</span>`).join('')}</div>
    `;

    wrongRecords.forEach(item => {
      let ansLabel = item.userAnswerRaw;
      if (item.userAnswerType === 'noAnswer') ansLabel = dict.noAnswer;
      else if (item.userAnswerType === 'selfWrong') ansLabel = dict.selfWrong;

      const m = getVocabPosMeta(item);
      const conjLine = m.conj
        ? `<div class="vocab-conj-hint">${escapeHtml(dict.vocabConjHintGuide(m.conj.polite, m.conj.politePast))}</div>`
        : '';
      const row = document.createElement('div');
      row.className = `wrong-item ${m.stripeCls}`;
      row.innerHTML = `
        <div class="wrong-left">
          <div class="wrong-combined">${escapeHtml(item.word)}</div>
          <div class="wrong-detail">
            <div>${renderVocabPosBadgeHtml(item)} <span class="ans">${escapeHtml(item.meaning[currentLang] || item.meaning.zh || '')}</span> (${escapeHtml(item.rom || '')})</div>
            ${conjLine}
            <div class="rule-mini">${escapeHtml(getVocabCatLabel(item.cat))}</div>
            <div class="yours">${escapeHtml(dict.yourAnswer(ansLabel))}</div>
          </div>
        </div>
        <button type="button" class="mini-speak">${escapeHtml(dict.miniSpeak)}</button>
      `;
      row.querySelector('.mini-speak').addEventListener('click', () => speakKorean(item.word));
      wrongList.appendChild(row);
    });
  }

  retryWrongBtn.textContent = dict.retryWrong(wrongRecords.length);
  retryWrongBtn.style.display = 'block';
}

// 事件綁定
document.getElementById('testAudioBtn').addEventListener('click', () => {
  renderDesktopAudioBar();
  speakKorean('안녕하세요');
});

desktopVoiceSelect.addEventListener('change', () => {
  setDesktopVoicePref(desktopVoiceSelect.value);
  speakKorean('안녕하세요');
});

document.querySelectorAll('.rate-btn[data-rate]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (typeof setSpeechRatePref === 'function') {
      setSpeechRatePref(btn.dataset.rate);
    }
    renderSpeechRateToggle();
    const qaQuizEl = document.getElementById('qaQuizView');
    const inActiveQuiz = quizScreen.classList.contains('active') ||
      (qaScreen && qaScreen.classList.contains('active') && qaQuizEl && qaQuizEl.style.display !== 'none');
    if (!inActiveQuiz) {
      speakKorean('오늘 날씨가 정말 좋아요.');
    }
  });
});

if (typeof registerVoicesChangedCallback === 'function') {
  registerVoicesChangedCallback(renderDesktopAudioBar);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentTab === btn.dataset.tab) return;
    currentTab = btn.dataset.tab;
    if (currentTab === 'lookup' || currentTab === 'qa') {
      applyTabUI();
    } else {
      showScreen(startScreen);
      applyTabUI();
    }
  });
});

guideToggleBtn.addEventListener('click', () => {
  guideBox.classList.toggle('open');
  updateGuideToggleText();
});

conjGuideToggleBtn.addEventListener('click', () => {
  conjGuideBox.classList.toggle('open');
  updateGuideToggleText();
});

if (grammarGuideToggleBtn) {
  grammarGuideToggleBtn.addEventListener('click', () => {
    grammarGuideBox.classList.toggle('open');
    updateGuideToggleText();
  });
}

ruleSelect.addEventListener('change', updateConjFilterVisibility);
conjLessonSelect.addEventListener('change', updateConjFilterVisibility);
conjPosSelect.addEventListener('change', updateConjFilterVisibility);
conjFormSelect.addEventListener('change', updateConjFilterVisibility);
conjGuideLessonSelect.addEventListener('change', renderConjugationGuide);
conjGuidePosSelect.addEventListener('change', renderConjugationGuide);
if (conjGuidePatternSelect) conjGuidePatternSelect.addEventListener('change', renderConjugationGuide);
if (conjGuideSearchInput) conjGuideSearchInput.addEventListener('input', renderConjugationGuide);
if (conjGuideSearchClearBtn) {
  conjGuideSearchClearBtn.addEventListener('click', () => {
    conjGuideSearchInput.value = '';
    renderConjugationGuide();
    conjGuideSearchInput.focus();
  });
}
if (vocabGuideSearchInput) vocabGuideSearchInput.addEventListener('input', renderVocabGuide);
if (vocabGuideSearchClearBtn) {
  vocabGuideSearchClearBtn.addEventListener('click', () => {
    vocabGuideSearchInput.value = '';
    renderVocabGuide();
    vocabGuideSearchInput.focus();
  });
}

vocabGuideToggleBtn.addEventListener('click', () => {
  vocabGuideBox.classList.toggle('open');
  updateGuideToggleText();
});

vocabMaskZhBtn.addEventListener('click', () => {
  vocabMaskMode = (vocabMaskMode === 'zh') ? 'none' : 'zh';
  vocabRevealedKeys.clear();
  renderVocabGuide();
});

vocabMaskKoBtn.addEventListener('click', () => {
  vocabMaskMode = (vocabMaskMode === 'ko') ? 'none' : 'ko';
  vocabRevealedKeys.clear();
  renderVocabGuide();
});

vocabImportToggleBtn.addEventListener('click', () => {
  vocabImportBox.classList.toggle('open');
  updateGuideToggleText();
});

function setImportSubtab(tab) {
  importSubtab = tab;
  subtabSingle.classList.toggle('active', tab === 'single');
  subtabBulk.classList.toggle('active', tab === 'bulk');
  importSinglePane.style.display = tab === 'single' ? 'block' : 'none';
  importBulkPane.style.display = tab === 'bulk' ? 'block' : 'none';
  vocabImportStatus.style.display = 'none';
}

subtabSingle.addEventListener('click', () => setImportSubtab('single'));
subtabBulk.addEventListener('click', () => setImportSubtab('bulk'));

addVocabCatSelect.addEventListener('change', syncNewCatInputVisibility);
bulkVocabCatSelect.addEventListener('change', syncNewCatInputVisibility);
addVocabSubmitBtn.addEventListener('click', addSingleCustomWord);
bulkImportBtn.addEventListener('click', handleBulkTextImport);

bulkFileBtn.addEventListener('click', () => bulkFileInput.click());
bulkFileInput.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const content = String(reader.result || '');
    const lowerName = file.name.toLowerCase();
    try {
      let entries = [];
      if (lowerName.endsWith('.json')) {
        entries = parseJsonVocab(content);
      } else {
        entries = parseDelimitedText(content);
      }
      if (entries.length === 0) {
        cleanupEmptyCustomCategories();
        showImportStatus(t().msgBulkNone, true);
      } else {
        const defaultCatId = getBulkDefaultCategoryId();
        importWordObjects(entries, defaultCatId);
      }
    } catch (err) {
      cleanupEmptyCustomCategories();
      showImportStatus(t().msgFileError, true);
    }
    bulkFileInput.value = '';
  };
  reader.onerror = () => {
    showImportStatus(t().msgFileError, true);
    bulkFileInput.value = '';
  };
  reader.readAsText(file, 'utf-8');
});

exportVocabJsBtn.addEventListener('click', exportMergedVocabJs);
exportCustomCsvBtn.addEventListener('click', exportCustomWordsCsv);

clearCustomVocabBtn.addEventListener('click', () => {
  const dict = t();
  if (customVocab.length === 0) {
    showImportStatus(dict.msgNoCustomToExport, true);
    return;
  }
  if (!confirm(dict.msgConfirmClearCustom(customVocab.length))) return;
  customVocab = [];
  cleanupEmptyCustomCategories();
  saveCustomData();
  saveSelectedVocabCats();
  refreshVocabUI();
  showImportStatus(dict.msgClearedCustom, false);
});

vocabSelectAllBtn.addEventListener('click', () => {
  selectedVocabCats = new Set(getAllVocabCategories().map(c => c.id));
  saveSelectedVocabCats();
  populateVocabSelect();
});

vocabClearAllBtn.addEventListener('click', () => {
  selectedVocabCats.clear();
  saveSelectedVocabCats();
  populateVocabSelect();
});

document.querySelectorAll('.chip[data-count]').forEach(btn => {
  btn.addEventListener('click', () => {
    countInput.value = btn.dataset.count;
    document.querySelectorAll('.chip[data-count]').forEach(c => c.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

countInput.addEventListener('input', () => {
  document.querySelectorAll('.chip[data-count]').forEach(c => {
    c.classList.toggle('selected', c.dataset.count === countInput.value);
  });
});

document.querySelectorAll('.mode-btn[data-mode]').forEach(btn => {
  btn.addEventListener('click', () => selectMode(btn.dataset.mode));
});

document.getElementById('startBtn').addEventListener('click', () => startQuiz());
document.getElementById('quitBtn').addEventListener('click', () => showScreen(startScreen));
submitBtn.addEventListener('click', () => checkTypingAnswer(false));
dontKnowBtn.addEventListener('click', () => checkTypingAnswer(true));
selfRevealBtn.addEventListener('click', revealSelfAnswer);
document.getElementById('markCorrectBtn').addEventListener('click', () => gradeSelf(true));
document.getElementById('markWrongBtn').addEventListener('click', () => gradeSelf(false));
nextBtn.addEventListener('click', goNext);

qListenBtn.addEventListener('click', () => {
  const q = questions[currentIndex];
  if (q) speakKorean(getSpeakText(q));
});

qBaseSpeakBtn.addEventListener('click', () => {
  const q = questions[currentIndex];
  if (q && q.word) speakKorean(q.word);
});

speakBaseBtn.addEventListener('click', () => {
  const q = questions[currentIndex];
  if (q && q.word) speakKorean(q.word);
});

speakBtn.addEventListener('click', () => {
  const q = questions[currentIndex];
  if (q) speakKorean(getSpeakText(q));
});

document.getElementById('retryWrongBtn').addEventListener('click', () => {
  const retryPool = wrongRecords.map(({ userAnswerType, userAnswerRaw, ...rest }) => rest);
  startQuiz(retryPool);
});

document.getElementById('playAgainBtn').addEventListener('click', () => startQuiz());
document.getElementById('backHomeBtn').addEventListener('click', () => showScreen(startScreen));

lookupInput.addEventListener('input', renderLookup);

document.querySelectorAll('.ex-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    lookupInput.value = btn.dataset.text;
    renderLookup();
    speakKorean(btn.dataset.text);
  });
});

document.getElementById('lookupSpeakBtn').addEventListener('click', () => {
  const text = lookupInput.value.trim();
  if (text) speakKorean(text);
});

document.getElementById('lookupClearBtn').addEventListener('click', () => {
  lookupInput.value = '';
  renderLookup();
  lookupInput.focus();
});

document.addEventListener('keydown', (e) => {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key !== 'Enter') return;
  if (!quizScreen.classList.contains('active')) return;
  if (quizMode !== 'typing' && quizMode !== 'type_ko' && quizMode !== 'listen_ko') return;
  e.preventDefault();
  if (!isAnswered) checkTypingAnswer(false);
  else goNext();
});

// 初始化
applyLanguage(currentLang);
