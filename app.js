// =====================================================
// 主程式邏輯（畫面切換、測驗流程、改卷、弱點分析、查詢渲染）
// =====================================================

// 防呆機制：若 rules.js 或 vocab.js 編輯時暫時出錯，不影響其他功能運作
if (typeof RULE_CATEGORIES === 'undefined') {
  window.RULE_CATEGORIES = [];
  window.CORE_5_GUIDE = { zh: [], en: [], ko: [] };
  window.RULE_QUESTIONS = [];
}
if (typeof VOCAB_CATEGORIES === 'undefined') {
  window.VOCAB_CATEGORIES = [];
  window.VOCAB_QUESTIONS = [];
}

let currentLang = localStorage.getItem('hangul_quiz_lang') || 'zh';
if (!I18N[currentLang]) currentLang = 'zh';

let currentTab = 'hangul'; // 'hangul' | 'rules' | 'vocab' | 'lookup'
let quizMode = 'typing';   // 'typing' | 'self' | 'type_ko' | 'listen_ko'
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

const rulesGuideWrapper = document.getElementById('rulesGuideWrapper');
const guideToggleBtn = document.getElementById('guideToggleBtn');
const guideBox = document.getElementById('guideBox');
const guideArrow = document.getElementById('guideArrow');

const vocabGuideWrapper = document.getElementById('vocabGuideWrapper');
const vocabGuideToggleBtn = document.getElementById('vocabGuideToggleBtn');
const vocabGuideBox = document.getElementById('vocabGuideBox');
const vocabGuideArrow = document.getElementById('vocabGuideArrow');

const hangulPoolGroup = document.getElementById('hangulPoolGroup');
const rulesPoolGroup = document.getElementById('rulesPoolGroup');
const vocabPoolGroup = document.getElementById('vocabPoolGroup');
const poolSelect = document.getElementById('poolSelect');
const ruleSelect = document.getElementById('ruleSelect');
const vocabSelect = document.getElementById('vocabSelect');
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
const qWord = document.getElementById('qWord');
const qMeaning = document.getElementById('qMeaning');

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
const ruleBadge = document.getElementById('ruleBadge');
const ruleNote = document.getElementById('ruleNote');
const userWrongNote = document.getElementById('userWrongNote');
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

function t() { return I18N[currentLang]; }

function getRuleLabel(ruleId) {
  const found = RULE_CATEGORIES.find(r => r.id === ruleId);
  return found ? found[currentLang] : ruleId;
}

function getVocabCatLabel(catId) {
  const found = VOCAB_CATEGORIES.find(c => c.id === catId);
  return found ? found[currentLang] : catId;
}

function renderCore5Guide() {
  const list = CORE_5_GUIDE[currentLang] || CORE_5_GUIDE.zh || [];
  guideBox.innerHTML = list.map(item => `
    <div class="guide-item">
      <h3>${item.title}</h3>
      <div class="guide-formula">${item.formula}</div>
      <div class="guide-examples">
        ${item.examples.map(ex => `<span>${ex}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderVocabGuide() {
  const dict = t();
  vocabGuideBox.innerHTML = VOCAB_CATEGORIES.map(cat => {
    const items = VOCAB_QUESTIONS.filter(v => v.cat === cat.id);
    return `
      <div class="guide-item">
        <h3>${cat[currentLang]}</h3>
        <div class="vocab-list-grid">
          ${items.map(v => `
            <div class="vocab-row">
              <div class="vocab-row-left">
                <span class="vocab-ko">${v.word}</span>
                <span class="vocab-rom">${v.rom}</span>
                <span class="vocab-mean">${v.meaning[currentLang]}</span>
              </div>
              <button type="button" class="mini-speak" data-speak="${v.word}">${dict.miniSpeak}</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  vocabGuideBox.querySelectorAll('.mini-speak').forEach(btn => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speak));
  });
}

function populateRuleSelect() {
  const prevVal = ruleSelect.value || 'all';
  const dict = t();
  ruleSelect.innerHTML = `<option value="all">${dict.ruleAll}</option>` +
    RULE_CATEGORIES.map(r => `<option value="${r.id}">${r[currentLang]}</option>`).join('');
  ruleSelect.value = prevVal;
}

function populateVocabSelect() {
  const prevVal = vocabSelect.value || 'all';
  const dict = t();
  vocabSelect.innerHTML = `<option value="all">${dict.vocabAll}</option>` +
    VOCAB_CATEGORIES.map(c => `<option value="${c.id}">${c[currentLang]}</option>`).join('');
  vocabSelect.value = prevVal;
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
    document.getElementById('tQuestionHint').textContent = dict.questionHintRules;
    answerInput.placeholder = dict.inputPlaceholderRules;
    answerInput.removeAttribute('lang');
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
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.toggle('selected', b.dataset.mode === mode);
  });
  updateQuizHints();
}

function showScreen(screenEl) {
  [startScreen, quizScreen, resultScreen, lookupScreen].forEach(s => s.classList.remove('active'));
  screenEl.classList.add('active');
}

function applyTabUI() {
  const dict = t();
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === currentTab);
  });

  if (currentTab === 'lookup') {
    showScreen(lookupScreen);
    renderLookup();
    return;
  }

  hangulPoolGroup.style.display = 'none';
  rulesPoolGroup.style.display = 'none';
  vocabPoolGroup.style.display = 'none';
  rulesGuideWrapper.style.display = 'none';
  vocabGuideWrapper.style.display = 'none';

  if (currentTab === 'hangul') {
    hangulPoolGroup.style.display = 'block';
    modeTypeKoBtn.style.display = 'block';
    modeTypeKoBtn.classList.remove('full-span');
    modeListenKoBtn.style.display = 'block';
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
    modeTypeKoBtn.style.display = 'none';
    modeListenKoBtn.style.display = 'none';
    if (quizMode === 'type_ko' || quizMode === 'listen_ko') selectMode('typing');
    document.getElementById('tTitle').textContent = dict.titleRules;
    document.getElementById('tSubtitle').textContent = dict.subtitleRules;
    document.getElementById('tModeTypingSub').textContent = dict.modeTypingSubRules;
    document.getElementById('tModeSelfSub').textContent = dict.modeSelfSub;
  } else if (currentTab === 'vocab') {
    vocabPoolGroup.style.display = 'block';
    vocabGuideWrapper.style.display = 'block';
    modeTypeKoBtn.style.display = 'block';
    modeTypeKoBtn.classList.add('full-span');
    modeListenKoBtn.style.display = 'none';
    if (quizMode === 'listen_ko') selectMode('typing');
    document.getElementById('tTitle').textContent = dict.titleVocab;
    document.getElementById('tSubtitle').textContent = dict.subtitleVocab;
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

  const isVocabOpen = vocabGuideBox.classList.contains('open');
  document.getElementById('tVocabGuideToggle').textContent = isVocabOpen ? dict.vocabGuideToggleOpen : dict.vocabGuideToggle;
  vocabGuideArrow.textContent = isVocabOpen ? '▲' : '▼';
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('hangul_quiz_lang', lang);
  const dict = t();

  document.documentElement.lang = dict.htmlLang;
  document.title = dict.titleHangul;
  document.getElementById('testAudioBtn').textContent = dict.testAudio;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.getElementById('tabHangul').textContent = dict.tabHangul;
  document.getElementById('tabRules').textContent = dict.tabRules;
  document.getElementById('tabVocab').textContent = dict.tabVocab;
  document.getElementById('tabLookup').textContent = dict.tabLookup;

  document.getElementById('tPoolLabel').textContent = dict.poolLabel;
  document.getElementById('tPoolAll').textContent = dict.poolAll;
  document.getElementById('tPoolBasic').textContent = dict.poolBasic;
  document.getElementById('tPoolCompound').textContent = dict.poolCompound;
  document.getElementById('tRuleLabel').textContent = dict.ruleLabel;
  document.getElementById('tVocabLabel').textContent = dict.vocabLabel;
  populateRuleSelect();
  populateVocabSelect();
  renderCore5Guide();
  renderVocabGuide();
  updateGuideToggleText();

  document.getElementById('tCountLabel').textContent = dict.countLabel;
  document.querySelectorAll('.chip').forEach(c => {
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

  applyTabUI();

  if (quizScreen.classList.contains('active') && questions.length > 0) {
    const q = questions[currentIndex];
    progressText.textContent = dict.progress(currentIndex + 1, questions.length);
    liveScoreText.textContent = dict.liveScore(correctCount);
    nextBtn.textContent = currentIndex === questions.length - 1 ? dict.finishBtn : dict.nextBtn;

    if (q.kind === 'rule') {
      qMeaning.textContent = q.meaning[currentLang];
      ruleBadge.textContent = getRuleLabel(q.rule);
      ruleNote.textContent = q.note[currentLang];
    } else if (q.kind === 'vocab') {
      if (quizMode === 'typing') qWord.textContent = q.meaning[currentLang];
      ruleBadge.textContent = getVocabCatLabel(q.cat);
      ruleNote.textContent = q.meaning[currentLang];
    }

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
  const val = lookupInput.value.trim();
  if (!val) {
    lookupEmptyMsg.style.display = 'block';
    lookupOutput.style.display = 'none';
    return;
  }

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
      <div class="jamo-char">${b.orig}${b.orig !== b.pron ? ` → ${b.pron}` : ''}</div>
      <div class="jamo-parts">${b.parts}</div>
      <div class="jamo-rom">${b.rom}</div>
    </div>
  `).join('');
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
      const pool = selectedRule === 'all' ? RULE_QUESTIONS : RULE_QUESTIONS.filter(item => item.rule === selectedRule);
      if (pool.length === 0) return;
      questions = shuffle(pool).slice(0, Math.min(count, pool.length)).map(item => ({ kind: 'rule', ...item }));
    } else if (currentTab === 'vocab') {
      const selectedCat = vocabSelect.value;
      const pool = selectedCat === 'all' ? VOCAB_QUESTIONS : VOCAB_QUESTIONS.filter(item => item.cat === selectedCat);
      if (pool.length === 0) return;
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
    ruleQuestionView.style.display = 'block';
    qWord.textContent = q.word;
    qMeaning.textContent = q.meaning[currentLang];
  } else if (q.kind === 'vocab') {
    if (quizMode === 'type_ko') {
      hangulListenView.style.display = 'block';
      qRomDisplay.style.display = 'none';
      if (autoSpeakCheck.checked) speakKorean(q.word);
    } else if (quizMode === 'typing') {
      ruleQuestionView.style.display = 'block';
      qWord.textContent = q.meaning[currentLang];
      qMeaning.textContent = getVocabCatLabel(q.cat);
    } else {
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
  if (q.kind === 'hangul') {
    resultChar.textContent = q.combined;
    resultRom.textContent = (quizMode === 'type_ko' || quizMode === 'listen_ko')
      ? `${q.consonant.char} + ${q.vowel.char} (${q.romanization})`
      : q.romanization;
    ruleExplainBox.style.display = 'none';
  } else if (q.kind === 'rule') {
    resultChar.textContent = `[${q.pron}]`;
    resultRom.textContent = q.rom;
    ruleBadge.textContent = getRuleLabel(q.rule);
    ruleNote.textContent = q.note[currentLang];
    ruleExplainBox.style.display = 'block';
  } else if (q.kind === 'vocab') {
    resultChar.textContent = q.word;
    resultRom.textContent = q.rom;
    ruleBadge.textContent = getVocabCatLabel(q.cat);
    ruleNote.textContent = q.meaning[currentLang];
    ruleExplainBox.style.display = 'block';
  }
}

function getSpeakText(q) {
  return q.kind === 'hangul' ? q.combined : q.word;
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
      isCorrect = (normalized === q.pron) || (normalized === q.rom.toLowerCase());
    } else if (q.kind === 'vocab') {
      isCorrect = cleanInput === q.word;
    }
  }

  answerInput.disabled = true;
  submitBtn.disabled = true;
  dontKnowBtn.disabled = true;

  populateAnswerBox(q);

  if (isCorrect) {
    correctCount++;
    lastFeedbackState = { type: 'correct', userAns: rawInput };
    feedbackBox.className = 'feedback show correct';
    statusTag.textContent = dict.statusCorrect;
  } else {
    wrongRecords.push({
      ...q,
      userAnswerType: skipped || !rawInput ? 'noAnswer' : 'typed',
      userAnswerRaw: rawInput
    });
    lastFeedbackState = { type: skipped ? 'skipped' : 'wrong', userAns: rawInput };
    feedbackBox.className = 'feedback show wrong';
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
  feedbackBox.className = 'feedback show neutral';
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
      row.innerHTML = `
        <div class="wrong-left">
          <div class="wrong-combined">${item.word}</div>
          <div class="wrong-detail">
            <div>→ <span class="ans">[${item.pron}]</span> (${item.rom})</div>
            <div class="rule-mini">${getRuleLabel(item.rule)}</div>
            <div class="yours">${dict.yourAnswer(ansLabel)}</div>
          </div>
        </div>
        <button type="button" class="mini-speak">${dict.miniSpeak}</button>
      `;
      row.querySelector('.mini-speak').addEventListener('click', () => speakKorean(item.word));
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

      const row = document.createElement('div');
      row.className = 'wrong-item';
      row.innerHTML = `
        <div class="wrong-left">
          <div class="wrong-combined">${item.word}</div>
          <div class="wrong-detail">
            <div><span class="ans">${item.meaning[currentLang]}</span> (${item.rom})</div>
            <div class="rule-mini">${getVocabCatLabel(item.cat)}</div>
            <div class="yours">${dict.yourAnswer(ansLabel)}</div>
          </div>
        </div>
        <button type="button" class="mini-speak">${dict.miniSpeak}</button>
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
  speakKorean('안녕하세요');
});

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentTab === btn.dataset.tab) return;
    currentTab = btn.dataset.tab;
    if (currentTab === 'lookup') {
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

vocabGuideToggleBtn.addEventListener('click', () => {
  vocabGuideBox.classList.toggle('open');
  updateGuideToggleText();
});

document.querySelectorAll('.chip').forEach(btn => {
  btn.addEventListener('click', () => {
    countInput.value = btn.dataset.count;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

countInput.addEventListener('input', () => {
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('selected', c.dataset.count === countInput.value);
  });
});

document.querySelectorAll('.mode-btn').forEach(btn => {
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
