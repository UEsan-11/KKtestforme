// =====================================================
// 問答反射練習模組（v10：整合 korean_sentences.js）
// 支援：盲聽搶答、3/5秒思考倒數（純視覺計時不觸發非同步語音，確保 iOS/iPadOS 穩定）、
//       課別篩選、題型篩選、疑問詞搶答速查表、對話與句型總表、錯題重練
// =====================================================

(function () {
  const QA_STORAGE_LESSONS_KEY = 'hangul_quiz_qa_lessons_v4';
  const QA_STORAGE_MODE_KEY = 'hangul_quiz_qa_mode_v1';
  const QA_STORAGE_TIMER_KEY = 'hangul_quiz_qa_timer_v1';
  const QA_STORAGE_POOL_KEY = 'hangul_quiz_qa_pool_v1';

  const qaState = {
    mode: 'blind',       // 'blind' | 'show'
    timerSec: 3,         // 3 | 5 | 0
    poolType: 'qa_all',  // 'qa_all' | 'qa_answered' | 'all_audio'
    selectedLessons: new Set(['0', '3loc', '3', '4', '5', '6', '7', '8', '9', '10', 'rp1']),
    questions: [],
    index: 0,
    correct: 0,
    wrong: [],
    revealed: false,
    zhHintShown: false,
    timerId: null,
    timerRemaining: 0,
    timerPaused: false,
    gradedCurrent: false,
    autoTriggeredReveal: false
  };

  function qaLoadPrefs() {
    try {
      const m = localStorage.getItem(QA_STORAGE_MODE_KEY);
      if (m === 'blind' || m === 'show') qaState.mode = m;
      const sec = parseInt(localStorage.getItem(QA_STORAGE_TIMER_KEY), 10);
      if ([0, 3, 5].includes(sec)) qaState.timerSec = sec;
      const p = localStorage.getItem(QA_STORAGE_POOL_KEY);
      if (p === 'qa_all' || p === 'qa_answered' || p === 'qa_yesno' || p === 'qa_direct' || p === 'all_audio') qaState.poolType = p;
      const rawLessons = localStorage.getItem(QA_STORAGE_LESSONS_KEY);
      if (rawLessons) {
        const parsed = JSON.parse(rawLessons);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(id => ['0', '3loc', '3', '4', '5', '6', '7', '8', '9', '10', 'rp1'].includes(String(id))).map(String);
          if (valid.length > 0) qaState.selectedLessons = new Set(valid);
        }
      }
    } catch (e) {}
  }

  function qaSavePrefs() {
    try {
      localStorage.setItem(QA_STORAGE_MODE_KEY, qaState.mode);
      localStorage.setItem(QA_STORAGE_TIMER_KEY, String(qaState.timerSec));
      localStorage.setItem(QA_STORAGE_POOL_KEY, qaState.poolType);
      localStorage.setItem(QA_STORAGE_LESSONS_KEY, JSON.stringify(Array.from(qaState.selectedLessons)));
    } catch (e) {}
  }

  function qaEsc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function qaDict() {
    return (typeof t === 'function') ? t() : I18N.zh;
  }

  // 針對韓語 TTS 清理括號讀音與斜線，避免數字與括號唸兩遍
  function cleanKoreanForSpeech(rawText, readingOverride) {
    if (readingOverride && String(readingOverride).trim()) {
      return String(readingOverride).trim();
    }
    let s = String(rawText || '').trim();
    if (!s) return '';
    // 例：820-5034(팔이공의 오공삼사)예요. -> 팔이공의 오공삼사예요.
    // 例：523번(오백이십삼 번) 버스를 타요. -> 오백이십삼 번 버스를 타요.
    s = s.replace(/[\d,-]+\s*(?:번|층|쪽|호선)?\s*\(([^)]+)\)/g, '$1');
    // 例：(아버지 / 어머니)의 직업은 무엇입니까? -> 아버지의 직업은 무엇입니까?
    s = s.replace(/\(([^)/]+?)\s*\/[^)]+\)/g, '$1');
    // 例：누가 / 누구예요? -> 누가, 누구예요?
    s = s.replace(/\s*\/\s*/g, ', ');
    s = s.replace(/[()[\]]/g, '').trim();
    return s;
  }

  function getQAItemSpeakQuestion(it) {
    if (it.itemKind === 'phone') return cleanKoreanForSpeech(it.ko);
    if (it.itemKind === 'sentence') return cleanKoreanForSpeech(it.ko, it.koReading);
    if (it.itemKind === 'tf') return cleanKoreanForSpeech(it.statement);
    return cleanKoreanForSpeech(it.question, it.questionReading);
  }

  function getQAItemAnswerType(it) {
    if (!it || it.itemKind !== 'qa') return '';
    if (it.answerType === 'statement' || it.answerType === 'none') {
      return '';
    }
    if (it.answerType === 'yesno' || it.answerType === 'direct' || it.answerType === 'both') {
      return it.answerType;
    }
    const a = String(it.answer || '').trim();
    if (/^(네|아니요)(\s|,|\.)/.test(a)) return 'yesno';
    const q = String(it.question || '');
    if (/(누가|누구|무엇|뭐|무슨|어디|언제|몇|며칠|얼마|어때|어떻|어느|왜)/.test(q)) {
      return 'direct';
    }
    return 'yesno';
  }

  function getQAItemSpeakAnswer(it) {
    if (!it.answer) return '';
    return cleanKoreanForSpeech(it.answer, it.answerReading);
  }

  function getQALessonList() {
    if (typeof koreanSentences === 'undefined' || !koreanSentences) return [];
    const list = [];
    (koreanSentences.lessons || []).forEach(les => {
      if (les.lesson === 3 && (les.sections || []).some(s => s.id === 'p64_65_locations')) {
        list.push({
          id: '3loc',
          lesson: '3loc',
          pages: '64-65',
          title: '위치와 장소'
        });
        list.push({
          id: '3',
          lesson: 3,
          pages: '68-69 + 動作地點',
          title: '하고・대화'
        });
      } else {
        list.push({
          id: String(les.lesson),
          lesson: les.lesson,
          pages: les.pages || '',
          title: les.title || ''
        });
      }
    });
    if (Array.isArray(koreanSentences.roleplayRound1) && koreanSentences.roleplayRound1.length > 0) {
      list.push({
        id: 'rp1',
        lesson: 'rp1',
        pages: '',
        title: 'Roleplay'
      });
    }
    return list;
  }

  function getAllNormalizedQAItems() {
    if (typeof koreanSentences === 'undefined' || !koreanSentences) return [];
    const out = [];
    (koreanSentences.lessons || []).forEach(les => {
      (les.sections || []).forEach(sec => {
        const isLocSec = sec.id === 'p64_65_locations';
        const lessonId = isLocSec ? '3loc' : String(les.lesson);
        const lessonLabel = isLocSec ? '3課 方位' : `${les.lesson}課`;
        (sec.items || []).forEach(it => {
          if (it.question) {
            out.push({
              ...it,
              lessonId,
              lessonLabel,
              page: sec.page,
              sectionTitle: sec.title || '',
              grammar: sec.grammar || '',
              itemKind: 'qa',
              hasAnswer: !!it.answer
            });
          } else if (it.type === 'sentence' && it.ko) {
            out.push({
              ...it,
              lessonId,
              lessonLabel: `${les.lesson}課`,
              page: sec.page,
              sectionTitle: sec.title || '',
              grammar: sec.grammar || '',
              itemKind: 'sentence',
              hasAnswer: false
            });
          } else if (it.type === 'phone' && it.ko) {
            out.push({
              ...it,
              lessonId,
              lessonLabel: `${les.lesson}課`,
              page: sec.page,
              sectionTitle: sec.title || '',
              grammar: sec.grammar || '',
              itemKind: 'phone',
              hasAnswer: false
            });
          } else if (it.type === 'true_false' && it.statement) {
            out.push({
              ...it,
              lessonId,
              lessonLabel: `${les.lesson}課`,
              page: sec.page,
              sectionTitle: sec.title || '',
              grammar: sec.grammar || '',
              itemKind: 'tf',
              hasAnswer: false
            });
          }
        });
      });
    });

    (koreanSentences.roleplayRound1 || []).forEach(it => {
      if (it.question) {
        out.push({
          ...it,
          lessonId: 'rp1',
          lessonLabel: 'Roleplay',
          page: '',
          sectionTitle: 'Roleplay Round 1',
          grammar: '',
          itemKind: 'qa',
          hasAnswer: !!it.answer
        });
      }
    });
    return out;
  }

  function matchQAPoolType(it, poolType) {
    if (poolType === 'qa_answered') return it.itemKind === 'qa' && it.hasAnswer;
    if (poolType === 'qa_yesno') {
      const tp = getQAItemAnswerType(it);
      return it.itemKind === 'qa' && (tp === 'yesno' || tp === 'both');
    }
    if (poolType === 'qa_direct') {
      const tp = getQAItemAnswerType(it);
      return it.itemKind === 'qa' && (tp === 'direct' || tp === 'both');
    }
    if (poolType === 'qa_all') return it.itemKind === 'qa';
    return true; // all_audio
  }

  function filterQAPool() {
    const all = getAllNormalizedQAItems();
    return all.filter(it => {
      if (!qaState.selectedLessons.has(it.lessonId)) return false;
      return matchQAPoolType(it, qaState.poolType);
    });
  }

  function qaShuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function el(id) {
    return document.getElementById(id);
  }

  function stopQACountdown() {
    if (qaState.timerId) {
      clearInterval(qaState.timerId);
      qaState.timerId = null;
    }
  }

  function updateCountdownDisplay() {
    const wrap = el('qaCountdownWrap');
    const numEl = el('qaCountdownNum');
    const barEl = el('qaCountdownBar');
    const labelEl = el('qaCountdownLabel');
    const pauseBtn = el('qaPauseTimerBtn');
    const restartBtn = el('qaRestartTimerBtn');
    const dict = qaDict();

    if (!wrap) return;
    if (qaState.timerSec === 0 || qaState.revealed) {
      if (qaState.timerSec === 0) {
        wrap.style.display = 'none';
      } else {
        wrap.style.display = 'flex';
        wrap.classList.toggle('done', qaState.autoTriggeredReveal);
        wrap.classList.remove('paused');
        numEl.textContent = qaState.autoTriggeredReveal ? '!' : '✓';
        barEl.style.width = '0%';
        labelEl.textContent = qaState.autoTriggeredReveal ? dict.qaTimerUp : dict.qaTimerDone;
        pauseBtn.style.display = 'none';
        restartBtn.style.display = 'none';
      }
      return;
    }

    wrap.style.display = 'flex';
    wrap.classList.remove('done');
    wrap.classList.toggle('paused', qaState.timerPaused);
    numEl.textContent = String(Math.max(0, Math.ceil(qaState.timerRemaining)));
    const pct = Math.max(0, Math.min(100, (qaState.timerRemaining / qaState.timerSec) * 100));
    barEl.style.width = pct + '%';
    labelEl.textContent = qaState.timerPaused ? dict.qaTimerPaused : dict.qaTimerThinking;
    pauseBtn.style.display = 'inline-block';
    pauseBtn.textContent = qaState.timerPaused ? dict.qaTimerResume : dict.qaTimerPause;
    restartBtn.style.display = 'inline-block';
    restartBtn.textContent = dict.qaTimerRestart;
  }

  // 純視覺倒數（刻意不在 setInterval 裡呼叫 speakKorean，確保 iPhone/iPad Safari 音訊不鎖死）
  function startQACountdown() {
    stopQACountdown();
    qaState.autoTriggeredReveal = false;
    qaState.timerPaused = false;
    if (qaState.timerSec === 0 || qaState.revealed) {
      updateCountdownDisplay();
      return;
    }
    qaState.timerRemaining = qaState.timerSec;
    updateCountdownDisplay();

    qaState.timerId = setInterval(() => {
      if (qaState.timerPaused || qaState.revealed) return;
      qaState.timerRemaining -= 0.1;
      if (qaState.timerRemaining <= 0) {
        qaState.timerRemaining = 0;
        stopQACountdown();
        qaState.autoTriggeredReveal = true;
        revealQAAnswer();
      } else {
        updateCountdownDisplay();
      }
    }, 100);
  }

  function showQAView(viewName) {
    ['qaSetupView', 'qaQuizView', 'qaResultView'].forEach(id => {
      const node = el(id);
      if (node) node.style.display = (id === viewName) ? 'block' : 'none';
    });
  }

  function renderQALessonGrid() {
    const grid = el('qaLessonGrid');
    const summary = el('qaPoolSummary');
    const warn = el('qaLessonWarning');
    if (!grid) return;

    const dict = qaDict();
    const lessons = getQALessonList();
    const allItems = getAllNormalizedQAItems();

    grid.innerHTML = lessons.map(l => {
      const isSel = qaState.selectedLessons.has(l.id);
      const cnt = allItems.filter(it => it.lessonId === l.id && matchQAPoolType(it, qaState.poolType)).length;
      let name = '';
      if (l.id === 'rp1') name = dict.qaLessonRP1;
      else if (l.id === '0') name = dict.qaLesson0;
      else if (l.id === '3loc') name = dict.qaLesson3Loc;
      else if (l.id === '3') name = dict.qaLesson3Ch;
      else if (l.id === '4') name = dict.qaLesson4;
      else if (l.id === '5') name = dict.qaLesson5;
      else if (l.id === '6') name = dict.qaLesson6;
      else if (l.id === '7') name = dict.qaLesson7;
      else if (l.id === '8') name = dict.qaLesson8;
      else if (l.id === '9') name = dict.qaLesson9;
      else if (l.id === '10') name = dict.qaLesson10;
      else name = dict.qaLessonLabel(l.lesson, l.pages);
      return `
        <button type="button" class="topic-chip${isSel ? ' selected' : ''}" data-qa-lesson="${qaEsc(l.id)}" aria-pressed="${isSel}">
          <span class="topic-check">✓</span>
          <span class="topic-text">
            <span class="topic-name">${qaEsc(name)}</span>
            <span class="topic-count">${cnt}</span>
          </span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.topic-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const lid = btn.dataset.qaLesson;
        if (qaState.selectedLessons.has(lid)) {
          qaState.selectedLessons.delete(lid);
        } else {
          qaState.selectedLessons.add(lid);
        }
        qaSavePrefs();
        renderQALessonGrid();
      });
    });

    const pool = filterQAPool();
    if (summary) summary.textContent = dict.qaPoolSummary(qaState.selectedLessons.size, pool.length);
    if (warn && qaState.selectedLessons.size > 0) warn.style.display = 'none';
  }

  function renderQAQuickRef() {
    const box = el('qaQuickRefBox');
    if (!box || typeof koreanSentences === 'undefined') return;
    const list = koreanSentences.quickReference || [];
    const dict = qaDict();

    box.innerHTML = `
      <div class="qa-ref-list">
        ${list.map(r => {
          const speakTarget = r.speak ? String(r.speak) : cleanKoreanForSpeech(r.keyword);
          return `
            <div class="qa-ref-row">
              <div class="qa-ref-top">
                <div class="qa-ref-left">
                  <span class="qa-ref-kw">${qaEsc(r.keyword)}</span>
                  <span class="qa-ref-rom">${qaEsc(r.rom)}</span>
                </div>
                <button type="button" class="mini-speak" data-qa-speak="${qaEsc(speakTarget)}">${qaEsc(dict.qaMiniPlay)}</button>
              </div>
              <div class="qa-ref-meaning">${qaEsc(r.meaning)}</div>
              <div class="qa-ref-reply">→ ${qaEsc(r.replyPattern)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    box.querySelectorAll('[data-qa-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakKorean(btn.dataset.qaSpeak));
    });
  }

  function renderQALocationGuide() {
    const box = el('qaLocGuideBox');
    if (!box || typeof koreanSentences === 'undefined' || !koreanSentences.locationReference) return;
    const loc = koreanSentences.locationReference;
    const dict = qaDict();

    const formulasHtml = (loc.formulas || []).map(f => `
      <div class="qa-loc-formula-card">
        <div class="qa-loc-formula-title">${qaEsc(f.label)}</div>
        <div class="qa-loc-formula-code">${qaEsc(f.formula)}</div>
        <div class="qa-loc-formula-note">${qaEsc(f.note)}</div>
      </div>
    `).join('');

    const wordsHtml = (loc.words || []).map(w => `
      <div class="qa-loc-card">
        <div class="qa-loc-card-top">
          <div class="qa-loc-word-group">
            <span class="qa-loc-ko">${qaEsc(w.ko)}</span>
            <span class="qa-loc-arrow">→</span>
            <span class="qa-loc-withe">${qaEsc(w.withE)}</span>
            <span class="qa-loc-pron">[${qaEsc(w.pron)}]</span>
          </div>
          <button type="button" class="mini-speak" data-qa-speak="${qaEsc(w.withE)}">🔊</button>
        </div>
        <div class="qa-loc-mean">${qaEsc(w.zh)} · <span class="qa-loc-rom">${qaEsc(w.rom)}</span></div>
        <div class="qa-loc-ex-row">
          <span class="qa-loc-ex">${qaEsc(w.example)}</span>
          <button type="button" class="mini-speak conj-base-speak" data-qa-speak="${qaEsc(w.example)}">${qaEsc(dict.qaMiniPlay)}</button>
        </div>
      </div>
    `).join('');

    box.innerHTML = `
      <div class="qa-source-note">${qaEsc(dict.qaLocHeaderNote)}</div>
      <div class="qa-loc-formulas">${formulasHtml}</div>
      <div class="qa-loc-grid">${wordsHtml}</div>
    `;

    box.querySelectorAll('[data-qa-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakKorean(btn.dataset.qaSpeak));
    });
  }

  function formatPageBadge(p) {
    if (p === undefined || p === null || p === '') return '';
    const s = String(p).trim();
    return /^\d/.test(s) ? `p.${s}` : s;
  }

  function renderQATopicsRef() {
    const box = el('qaTopicsRefBox');
    if (!box || typeof koreanSentences === 'undefined' || !Array.isArray(koreanSentences.topicCheatSheets)) return;
    const dict = qaDict();
    box.innerHTML = koreanSentences.topicCheatSheets.map(sheet => `
      <div class="qa-topic-sheet">
        <div class="qa-topic-sheet-title">${qaEsc(sheet.title)}</div>
        <div class="qa-topic-sheet-formula">${qaEsc(sheet.formula)}</div>
        <div class="qa-topic-sheet-list">
          ${(sheet.items || []).map(it => `
            <div class="qa-topic-item">
              <div class="qa-topic-item-text">
                <strong>${qaEsc(it.ko)}</strong>
                <span class="qa-browse-pron">[${qaEsc(it.pron)}] · ${qaEsc(it.zh)}</span>
              </div>
              <button type="button" class="mini-speak" data-qa-speak="${qaEsc(it.speak || it.ko)}">${qaEsc(dict.qaMiniPlay)}</button>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    box.querySelectorAll('[data-qa-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakKorean(btn.dataset.qaSpeak));
    });
  }

  function renderQABrowseGuide() {
    const box = el('qaBrowseBox');
    if (!box || typeof koreanSentences === 'undefined') return;
    const dict = qaDict();
    const parts = [];

    (koreanSentences.lessons || []).forEach(les => {
      parts.push(`<div class="qa-browse-lesson-title">${qaEsc(les.lesson + '課')}（${qaEsc(les.pages)}） · ${qaEsc(les.title)}</div>`);
      (les.sections || []).forEach(sec => {
        parts.push(`<div class="qa-browse-sec">`);
        parts.push(`<div class="qa-browse-sec-head">${qaEsc(formatPageBadge(sec.page))} ${qaEsc(sec.title)}</div>`);
        if (sec.grammar) {
          parts.push(`<div class="guide-formula" style="margin-bottom:6px;">${qaEsc(sec.grammar)}</div>`);
        }
        if (sec.sourceNote) {
          parts.push(`<div class="qa-source-note">${qaEsc(sec.sourceNote)}</div>`);
        }
        if (Array.isArray(sec.dialogue) && sec.dialogue.length > 0) {
          parts.push(`<div class="qa-dlg-box">`);
          sec.dialogue.forEach(line => {
            const spk = cleanKoreanForSpeech(line.ko);
            parts.push(`
              <div class="qa-dlg-line">
                <div class="qa-dlg-text">
                  <span class="qa-dlg-speaker">${qaEsc(line.speaker)}:</span>
                  <span class="qa-dlg-ko">${qaEsc(line.ko)}</span>
                  <div class="qa-dlg-sub">[${qaEsc(line.pron)}] · ${qaEsc(line.zh)}</div>
                </div>
                <button type="button" class="mini-speak" data-qa-speak="${qaEsc(spk)}">🔊</button>
              </div>
            `);
          });
          parts.push(`</div>`);
        }
        (sec.items || []).forEach(it => {
          if (it.question) {
            const qSpk = cleanKoreanForSpeech(it.question, it.questionReading);
            const aSpk = it.answer ? cleanKoreanForSpeech(it.answer, it.answerReading) : '';
            const aType = getQAItemAnswerType({ ...it, itemKind: 'qa' });
            const aTypeTag = aType === 'yesno'
              ? `<span class="qa-anstype-mini yesno">${qaEsc(dict.qaAnsTagYesNo)}</span> `
              : (aType === 'direct'
                ? `<span class="qa-anstype-mini direct">${qaEsc(dict.qaAnsTagDirect)}</span> `
                : (aType === 'both' ? `<span class="qa-anstype-mini both">${qaEsc(dict.qaAnsTagBoth)}</span> ` : ''));
            parts.push(`
              <div class="qa-browse-item">
                <div class="qa-browse-row">
                  <div class="qa-browse-text">
                    ${aTypeTag}<span class="qa-tag-q">Q</span> <strong>${qaEsc(it.question)}</strong>
                    ${it.questionPron ? `<span class="qa-browse-pron">[${qaEsc(it.questionPron)}]</span>` : ''}
                  </div>
                  <button type="button" class="mini-speak" data-qa-speak="${qaEsc(qSpk)}">🔊</button>
                </div>
                ${it.answer ? `
                  <div class="qa-browse-row" style="margin-top:4px;">
                    <div class="qa-browse-text">
                      <span class="qa-tag-a">A</span> <span>${qaEsc(it.answer)}</span>
                      ${it.answerPron ? `<span class="qa-browse-pron">[${qaEsc(it.answerPron)}]</span>` : ''}
                    </div>
                    <button type="button" class="mini-speak" data-qa-speak="${qaEsc(aSpk)}">🔊</button>
                  </div>
                ` : ''}
                ${it.answerTemplate ? `<div class="qa-browse-tpl">${qaEsc(dict.qaTemplateLabel)}: ${qaEsc(it.answerTemplate)}</div>` : ''}
                <div class="qa-browse-zh">${qaEsc(it.zh || '')}</div>
              </div>
            `);
          } else if (it.type === 'sentence' && it.ko) {
            const spk = cleanKoreanForSpeech(it.ko, it.koReading);
            parts.push(`
              <div class="qa-browse-item">
                <div class="qa-browse-row">
                  <div class="qa-browse-text">
                    ${it.baseForm ? `<span class="pos-badge pos-a">${qaEsc(it.baseForm)}</span> ` : ''}
                    <strong>${qaEsc(it.ko)}</strong>
                    <span class="qa-browse-pron">[${qaEsc(it.pron)}]</span>
                  </div>
                  <button type="button" class="mini-speak" data-qa-speak="${qaEsc(spk)}">🔊</button>
                </div>
                <div class="qa-browse-zh">${qaEsc(it.zh || '')}</div>
                ${it.note ? `<div class="qa-browse-tpl" style="color:#fde68a;">📌 ${qaEsc(it.note)}</div>` : ''}
              </div>
            `);
          } else if (it.type === 'phone' && it.ko) {
            const spk = cleanKoreanForSpeech(it.ko);
            parts.push(`
              <div class="qa-browse-item">
                <div class="qa-browse-row">
                  <div class="qa-browse-text">
                    <span class="lesson-badge">${qaEsc(it.label)}</span> <strong>${qaEsc(it.number)}</strong>
                    <span class="qa-browse-pron">${qaEsc(it.ko)} [${qaEsc(it.pron)}]</span>
                  </div>
                  <button type="button" class="mini-speak" data-qa-speak="${qaEsc(spk)}">🔊</button>
                </div>
              </div>
            `);
          } else if (it.type === 'true_false' && it.statement) {
            const spk = cleanKoreanForSpeech(it.statement);
            parts.push(`
              <div class="qa-browse-item">
                <div class="qa-browse-row">
                  <div class="qa-browse-text">
                    <span class="lesson-badge">O/X</span> <strong>${qaEsc(it.statement)}</strong>
                    <span class="qa-browse-pron">[${qaEsc(it.pron)}]</span>
                  </div>
                  <button type="button" class="mini-speak" data-qa-speak="${qaEsc(spk)}">🔊</button>
                </div>
                <div class="qa-browse-zh">${qaEsc(it.zh || '')}</div>
                ${it.note ? `<div class="qa-browse-tpl" style="color:#fde68a;">📌 ${qaEsc(it.note)}</div>` : ''}
              </div>
            `);
          }
        });
        parts.push(`</div>`);
      });
    });

    if (Array.isArray(koreanSentences.roleplayRound1) && koreanSentences.roleplayRound1.length > 0) {
      parts.push(`<div class="qa-browse-lesson-title">${qaEsc(dict.qaLessonRP1)}</div>`);
      parts.push(`<div class="qa-browse-sec">`);
      koreanSentences.roleplayRound1.forEach(it => {
        const spk = cleanKoreanForSpeech(it.question);
        parts.push(`
          <div class="qa-browse-item">
            <div class="qa-browse-row">
              <div class="qa-browse-text">
                <span class="qa-tag-q">Q</span> <strong>${qaEsc(it.question)}</strong>
                <span class="qa-browse-pron">[${qaEsc(it.questionPron)}]</span>
              </div>
              <button type="button" class="mini-speak" data-qa-speak="${qaEsc(spk)}">🔊</button>
            </div>
            <div class="qa-browse-tpl">${qaEsc(dict.qaTemplateLabel)}: ${qaEsc(it.answerTemplate)}</div>
            <div class="qa-browse-zh">${qaEsc(it.zh || '')}</div>
          </div>
        `);
      });
      parts.push(`</div>`);
    }

    box.innerHTML = parts.join('');
    box.querySelectorAll('[data-qa-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakKorean(btn.dataset.qaSpeak));
    });
  }

  function updateQAGuideToggleLabels() {
    const dict = qaDict();
    const refBox = el('qaQuickRefBox');
    const refOpen = refBox && refBox.classList.contains('open');
    const refText = el('tQaQuickRefToggle');
    const refArrow = el('qaQuickRefArrow');
    if (refText) refText.textContent = refOpen ? dict.qaQuickRefToggleOpen : dict.qaQuickRefToggle;
    if (refArrow) refArrow.textContent = refOpen ? '▲' : '▼';

    const locBox = el('qaLocGuideBox');
    const locOpen = locBox && locBox.classList.contains('open');
    const locText = el('tQaLocGuideToggle');
    const locArrow = el('qaLocGuideArrow');
    if (locText) locText.textContent = locOpen ? dict.qaLocGuideToggleOpen : dict.qaLocGuideToggle;
    if (locArrow) locArrow.textContent = locOpen ? '▲' : '▼';

    const tpBox = el('qaTopicsRefBox');
    const tpOpen = tpBox && tpBox.classList.contains('open');
    const tpText = el('tQaTopicsRefToggle');
    const tpArrow = el('qaTopicsRefArrow');
    if (tpText) tpText.textContent = tpOpen ? dict.qaTopicsRefToggleOpen : dict.qaTopicsRefToggle;
    if (tpArrow) tpArrow.textContent = tpOpen ? '▲' : '▼';

    const brBox = el('qaBrowseBox');
    const brOpen = brBox && brBox.classList.contains('open');
    const brText = el('tQaBrowseToggle');
    const brArrow = el('qaBrowseArrow');
    if (brText) brText.textContent = brOpen ? dict.qaBrowseToggleOpen : dict.qaBrowseToggle;
    if (brArrow) brArrow.textContent = brOpen ? '▲' : '▼';
  }

  function applyQALanguage() {
    const dict = qaDict();
    if (!el('qaScreen')) return;

    el('tQaTitle').textContent = dict.qaTitle;
    el('tQaSubtitle').textContent = dict.qaSubtitle;
    el('tQaLessonLabel').textContent = dict.qaLessonLabelTitle;
    el('qaLessonAllBtn').textContent = dict.vocabSelectAll;
    el('qaLessonClearBtn').textContent = dict.vocabClearAll;
    el('qaLessonWarning').textContent = dict.qaLessonWarning;
    el('tQaPoolTypeLabel').textContent = dict.qaPoolTypeLabel;

    const poolSel = el('qaPoolTypeSelect');
    if (poolSel) {
      poolSel.innerHTML = `
        <option value="qa_all">${qaEsc(dict.qaPoolAll)}</option>
        <option value="qa_answered">${qaEsc(dict.qaPoolAnswered)}</option>
        <option value="qa_yesno">${qaEsc(dict.qaPoolYesNo)}</option>
        <option value="qa_direct">${qaEsc(dict.qaPoolDirect)}</option>
        <option value="all_audio">${qaEsc(dict.qaPoolAllAudio)}</option>
      `;
      poolSel.value = qaState.poolType;
    }

    el('tQaCountLabel').textContent = dict.qaCountLabel;
    el('tQaModeLabel').textContent = dict.qaModeLabel;
    el('tQaModeBlind').textContent = dict.qaModeBlind;
    el('tQaModeBlindSub').textContent = dict.qaModeBlindSub;
    el('tQaModeShow').textContent = dict.qaModeShow;
    el('tQaModeShowSub').textContent = dict.qaModeShowSub;
    el('tQaTimerLabel').textContent = dict.qaTimerLabel;
    el('tQaTimer3').textContent = dict.qaTimerSec(3);
    el('tQaTimer5').textContent = dict.qaTimerSec(5);
    el('tQaTimer0').textContent = dict.qaTimerOff;
    el('tQaAutoSpeak').textContent = dict.qaAutoSpeak;
    el('qaStartBtn').textContent = dict.qaStartBtn;
    el('qaQuitBtn').textContent = dict.quitBtn;
    el('qaListenBtn').textContent = dict.qaListenBtn;
    el('qaHintZhBtn').textContent = dict.qaHintZhBtn;
    el('qaRevealBtn').textContent = dict.qaRevealBtn;
    el('qaMissedBtn').textContent = dict.qaMissedBtn;
    el('qaGotItBtn').textContent = dict.qaGotItBtn;
    el('tQaResultTitle').textContent = dict.qaResultTitle;
    el('tQaAnalysisTitle').textContent = dict.qaAnalysisTitle;
    el('qaPlayAgainBtn').textContent = dict.qaPlayAgain;
    el('qaBackSetupBtn').textContent = dict.qaBackSetup;

    // sync count chips & selected buttons
    const curQaCount = el('qaCountInput') ? el('qaCountInput').value.trim() : '8';
    document.querySelectorAll('[data-qa-count]').forEach(b => {
      const val = b.dataset.qaCount;
      b.textContent = (val === 'all') ? 'ALL' : dict.countUnit(val);
      b.classList.toggle('selected', (curQaCount === '' && val === 'all') || val === curQaCount);
    });
    document.querySelectorAll('[data-qa-mode]').forEach(b => {
      b.classList.toggle('selected', b.dataset.qaMode === qaState.mode);
    });
    document.querySelectorAll('[data-qa-timer]').forEach(b => {
      b.classList.toggle('selected', parseInt(b.dataset.qaTimer, 10) === qaState.timerSec);
    });

    updateQAGuideToggleLabels();
    renderQALessonGrid();
    renderQALocationGuide();
    renderQATopicsRef();
    renderQAQuickRef();
    renderQABrowseGuide();

    if (el('qaQuizView').style.display === 'block' && qaState.questions.length > 0) {
      renderQAQuestionText();
      updateCountdownDisplay();
    } else if (el('qaResultView').style.display === 'block' && qaState.questions.length > 0) {
      renderQAResults();
    }
  }

  function startQA(customList) {
    let pool = [];
    if (Array.isArray(customList) && customList.length > 0) {
      pool = qaShuffle(customList);
    } else {
      if (qaState.selectedLessons.size === 0) {
        el('qaLessonWarning').style.display = 'block';
        return;
      }
      const filtered = filterQAPool();
      if (filtered.length === 0) {
        el('qaLessonWarning').style.display = 'block';
        return;
      }
      const countVal = el('qaCountInput').value.trim();
      let limit = filtered.length;
      if (countVal !== '') {
        const parsed = parseInt(countVal, 10);
        if (!isNaN(parsed) && parsed >= 1) limit = Math.min(parsed, filtered.length);
      }
      pool = qaShuffle(filtered).slice(0, limit);
    }

    qaState.questions = pool;
    qaState.index = 0;
    qaState.correct = 0;
    qaState.wrong = [];
    showQAView('qaQuizView');
    renderQAQuestion(true);
  }

  function renderQAQuestionText() {
    const dict = qaDict();
    const it = qaState.questions[qaState.index];
    if (!it) return;

    el('qaProgressText').textContent = dict.progress(qaState.index + 1, qaState.questions.length);
    el('qaLiveScoreText').textContent = dict.liveScore(qaState.correct);
    el('qaProgressFill').style.width = `${(qaState.index / qaState.questions.length) * 100}%`;

    const pgStr = formatPageBadge(it.page);
    const meta = pgStr ? `${it.lessonLabel} · ${pgStr}` : it.lessonLabel;
    el('qaMetaBadge').textContent = meta;

    const showPrompt = (qaState.mode === 'show') || qaState.revealed;
    const promptBox = el('qaPromptDetail');
    const blindMsg = el('qaBlindMsg');
    const hintZhBtn = el('qaHintZhBtn');
    const hintZhBox = el('qaHintZhBox');

    if (showPrompt) {
      blindMsg.style.display = 'none';
      promptBox.style.display = 'block';
      let mainText = it.question || it.ko || it.statement || '';
      let pronText = it.questionPron || it.pron || '';
      let romText = it.questionRom || it.rom || '';
      if (it.itemKind === 'phone') {
        mainText = `${it.label}: ${it.number}`;
        pronText = `${it.ko} [${it.pron}]`;
      }
      el('qaQuestionText').textContent = mainText;
      el('qaQuestionPron').textContent = it.itemKind === 'phone' ? pronText : (pronText ? `[${pronText}]` : '');
      el('qaQuestionRom').textContent = romText;
      el('qaQuestionZh').textContent = it.zh || '';
      el('qaQuestionZh').style.display = qaState.revealed ? 'block' : (qaState.zhHintShown ? 'block' : 'none');
    } else {
      blindMsg.style.display = 'block';
      blindMsg.textContent = it.itemKind === 'phone'
        ? dict.qaBlindPromptPhone
        : (it.itemKind === 'qa' ? dict.qaBlindPrompt : dict.qaBlindPromptSentence);
      promptBox.style.display = 'none';
    }

    if (qaState.revealed) {
      hintZhBtn.style.display = 'none';
      hintZhBox.style.display = 'none';
    } else {
      hintZhBtn.style.display = 'inline-block';
      if (qaState.zhHintShown) {
        const hintParts = [];
        if (it.listeningTip) hintParts.push(`💡 ${it.listeningTip}`);
        if (it.zh) hintParts.push(it.itemKind === 'qa' ? it.zh.split('／')[0] : it.zh);
        hintZhBox.textContent = hintParts.join(' · ');
        hintZhBox.style.display = 'block';
      } else {
        hintZhBox.style.display = 'none';
      }
    }

    // Answer reveal box
    const ansBox = el('qaAnswerBox');
    const gradeRow = el('qaGradeRow');
    const revealBtn = el('qaRevealBtn');

    if (!qaState.revealed) {
      ansBox.style.display = 'none';
      gradeRow.style.display = 'none';
      revealBtn.style.display = 'block';
    } else {
      revealBtn.style.display = 'none';
      ansBox.style.display = 'block';
      gradeRow.style.display = 'grid';

      const typeEl = el('qaAnsTypeBadge');
      if (typeEl) {
        const aType = getQAItemAnswerType(it);
        if (aType === 'yesno') {
          typeEl.textContent = dict.qaAnsTypeYesNo;
          typeEl.className = 'qa-anstype-badge yesno';
          typeEl.style.display = 'inline-block';
        } else if (aType === 'direct') {
          typeEl.textContent = dict.qaAnsTypeDirect;
          typeEl.className = 'qa-anstype-badge direct';
          typeEl.style.display = 'inline-block';
        } else if (aType === 'both') {
          typeEl.textContent = dict.qaAnsTypeBoth;
          typeEl.className = 'qa-anstype-badge both';
          typeEl.style.display = 'inline-block';
        } else {
          typeEl.style.display = 'none';
        }
      }

      const tipEl = el('qaListeningTip');
      if (it.listeningTip) {
        tipEl.textContent = `💡 ${it.listeningTip}`;
        tipEl.style.display = 'block';
      } else {
        tipEl.style.display = 'none';
      }

      const tplEl = el('qaAnswerTemplate');
      if (it.answerTemplate) {
        tplEl.textContent = `${dict.qaTemplateLabel}：${it.answerTemplate}`;
        tplEl.style.display = 'block';
      } else {
        tplEl.style.display = 'none';
      }

      const refBlock = el('qaRefAnswerBlock');
      const altBlock = el('qaAltAnswerBlock');
      const noteEl = el('qaNoteBox');
      const baseEl = el('qaBaseFormPill');

      if (it.itemKind === 'qa' && it.answer) {
        refBlock.style.display = 'block';
        el('qaRefAnswerLabel').textContent = dict.qaRefAnswerLabel;
        el('qaRefAnswerText').textContent = it.answer;
        el('qaRefAnswerReading').textContent = it.answerReading ? it.answerReading : '';
        el('qaRefAnswerReading').style.display = it.answerReading ? 'block' : 'none';
        el('qaRefAnswerPron').textContent = it.answerPron ? `[${it.answerPron}]` : '';
        el('qaRefAnswerRom').textContent = it.answerRom || '';
        el('qaSpeakAnswerBtn').textContent = dict.qaSpeakAnswerBtn;
        el('qaSpeakAnswerBtn').style.display = 'inline-block';
      } else if (it.itemKind === 'sentence' && it.baseForm) {
        refBlock.style.display = 'none';
        el('qaSpeakAnswerBtn').style.display = 'none';
      } else {
        refBlock.style.display = 'none';
        el('qaSpeakAnswerBtn').style.display = 'none';
      }

      if (it.baseForm) {
        baseEl.textContent = `${dict.qaBaseFormLabel}: ${it.baseForm}`;
        baseEl.style.display = 'inline-block';
      } else if (it.focus) {
        baseEl.textContent = `${dict.qaFocusLabel}: ${it.focus}`;
        baseEl.style.display = 'inline-block';
      } else {
        baseEl.style.display = 'none';
      }

      if (it.altAnswer) {
        altBlock.style.display = 'flex';
        el('qaAltAnswerText').textContent = `${dict.qaAltLabel}：${it.altAnswer}`;
        el('qaSpeakAltBtn').textContent = dict.qaMiniPlay;
      } else {
        altBlock.style.display = 'none';
      }

      if (it.note) {
        noteEl.textContent = `📌 ${it.note}`;
        noteEl.style.display = 'block';
      } else {
        noteEl.style.display = 'none';
      }
    }
  }

  function renderQAQuestion(playAudioNow) {
    qaState.revealed = false;
    qaState.zhHintShown = false;
    qaState.gradedCurrent = false;
    qaState.autoTriggeredReveal = false;
    renderQAQuestionText();
    startQACountdown();

    const it = qaState.questions[qaState.index];
    if (playAudioNow && it && el('qaAutoSpeakCheck').checked) {
      speakKorean(getQAItemSpeakQuestion(it));
    }
  }

  function revealQAAnswer() {
    if (qaState.revealed) return;
    stopQACountdown();
    qaState.revealed = true;
    renderQAQuestionText();
    updateCountdownDisplay();
  }

  function gradeQA(isGotIt) {
    if (qaState.gradedCurrent) return;
    qaState.gradedCurrent = true;
    stopQACountdown();

    const it = qaState.questions[qaState.index];
    if (isGotIt) {
      qaState.correct++;
    } else if (it) {
      qaState.wrong.push(it);
    }

    qaState.index++;
    if (qaState.index < qaState.questions.length) {
      renderQAQuestion(true);
    } else {
      el('qaProgressFill').style.width = '100%';
      showQAView('qaResultView');
      renderQAResults();
    }
  }

  function renderQAResults() {
    const dict = qaDict();
    const total = qaState.questions.length;
    const rate = total > 0 ? Math.round((qaState.correct / total) * 100) : 0;

    el('qaFinalScore').textContent = `${qaState.correct} / ${total}`;
    el('qaFinalRate').textContent = dict.rate(rate);

    let comment = dict.commentLow;
    if (rate === 100) comment = dict.comment100;
    else if (rate >= 80) comment = dict.comment80;
    else if (rate >= 60) comment = dict.comment60;
    el('qaResultComment').textContent = comment;

    const wrongList = el('qaWrongList');
    const summary = el('qaWeakSummary');
    const retryBtn = el('qaRetryWrongBtn');
    wrongList.innerHTML = '';

    if (qaState.wrong.length === 0) {
      summary.innerHTML = `<p style="color:#34d399; font-size:0.95rem;">${qaEsc(dict.qaNoWrongMsg)}</p>`;
      retryBtn.style.display = 'none';
      return;
    }

    const lMap = {};
    qaState.wrong.forEach(it => {
      const k = it.lessonLabel;
      lMap[k] = (lMap[k] || 0) + 1;
    });
    const tags = Object.entries(lMap).sort((a, b) => b[1] - a[1]);
    summary.innerHTML = `
      <div style="font-size:0.85rem; color:#9ca3af; margin-bottom:6px;">${qaEsc(dict.qaWeakLessons)}</div>
      <div class="weak-tags">${tags.map(([k, n]) => `<span class="weak-tag">${qaEsc(k)} ×${n}</span>`).join('')}</div>
    `;

    qaState.wrong.forEach(it => {
      const qSpk = getQAItemSpeakQuestion(it);
      const aSpk = getQAItemSpeakAnswer(it);
      const title = it.question || (it.itemKind === 'phone' ? `${it.label}: ${it.number}` : (it.ko || it.statement || ''));
      const sub = it.answer || it.answerTemplate || it.zh || '';
      const row = document.createElement('div');
      row.className = 'wrong-item';
      row.innerHTML = `
        <div class="wrong-detail" style="flex:1; min-width:0;">
          <div class="ans">${qaEsc(title)}</div>
          <div class="rule-mini">${qaEsc(it.lessonLabel)}${it.page ? ` ${qaEsc(formatPageBadge(it.page))}` : ''} · ${qaEsc(sub)}</div>
          ${it.questionPron ? `<div style="font-size:0.74rem; color:#93c5fd;">[${qaEsc(it.questionPron)}]</div>` : ''}
        </div>
        <div class="wrong-actions">
          <button type="button" class="mini-speak conj-base-speak" data-qa-speak="${qaEsc(qSpk)}">${qaEsc(dict.qaBtnPlayQ)}</button>
          ${aSpk ? `<button type="button" class="mini-speak" data-qa-speak="${qaEsc(aSpk)}">${qaEsc(dict.qaBtnPlayA)}</button>` : ''}
        </div>
      `;
      row.querySelectorAll('[data-qa-speak]').forEach(btn => {
        btn.addEventListener('click', () => speakKorean(btn.dataset.qaSpeak));
      });
      wrongList.appendChild(row);
    });

    retryBtn.textContent = dict.qaRetryWrong(qaState.wrong.length);
    retryBtn.style.display = 'block';
  }

  function bindQAEvents() {
    if (!el('qaScreen')) return;

    el('qaLocGuideToggleBtn').addEventListener('click', () => {
      el('qaLocGuideBox').classList.toggle('open');
      updateQAGuideToggleLabels();
    });

    el('qaTopicsRefToggleBtn').addEventListener('click', () => {
      el('qaTopicsRefBox').classList.toggle('open');
      updateQAGuideToggleLabels();
    });

    el('qaQuickRefToggleBtn').addEventListener('click', () => {
      el('qaQuickRefBox').classList.toggle('open');
      updateQAGuideToggleLabels();
    });

    el('qaBrowseToggleBtn').addEventListener('click', () => {
      el('qaBrowseBox').classList.toggle('open');
      updateQAGuideToggleLabels();
    });

    el('qaLessonAllBtn').addEventListener('click', () => {
      qaState.selectedLessons = new Set(getQALessonList().map(l => l.id));
      qaSavePrefs();
      renderQALessonGrid();
    });

    el('qaLessonClearBtn').addEventListener('click', () => {
      qaState.selectedLessons.clear();
      qaSavePrefs();
      renderQALessonGrid();
    });

    el('qaPoolTypeSelect').addEventListener('change', (e) => {
      qaState.poolType = e.target.value;
      qaSavePrefs();
      renderQALessonGrid();
    });

    document.querySelectorAll('[data-qa-count]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.qaCount;
        el('qaCountInput').value = (val === 'all') ? '' : val;
        document.querySelectorAll('[data-qa-count]').forEach(c => c.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    el('qaCountInput').addEventListener('input', () => {
      const v = el('qaCountInput').value.trim();
      document.querySelectorAll('[data-qa-count]').forEach(c => {
        c.classList.toggle('selected', (v === '' && c.dataset.qaCount === 'all') || c.dataset.qaCount === v);
      });
    });

    document.querySelectorAll('[data-qa-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        qaState.mode = btn.dataset.qaMode;
        qaSavePrefs();
        document.querySelectorAll('[data-qa-mode]').forEach(b => b.classList.toggle('selected', b === btn));
      });
    });

    document.querySelectorAll('[data-qa-timer]').forEach(btn => {
      btn.addEventListener('click', () => {
        qaState.timerSec = parseInt(btn.dataset.qaTimer, 10);
        qaSavePrefs();
        document.querySelectorAll('[data-qa-timer]').forEach(b => b.classList.toggle('selected', b === btn));
      });
    });

    el('qaStartBtn').addEventListener('click', () => startQA());
    el('qaQuitBtn').addEventListener('click', () => {
      stopQACountdown();
      showQAView('qaSetupView');
    });

    el('qaListenBtn').addEventListener('click', () => {
      const it = qaState.questions[qaState.index];
      if (it) speakKorean(getQAItemSpeakQuestion(it));
    });

    el('qaPauseTimerBtn').addEventListener('click', () => {
      qaState.timerPaused = !qaState.timerPaused;
      updateCountdownDisplay();
    });

    el('qaRestartTimerBtn').addEventListener('click', () => {
      const it = qaState.questions[qaState.index];
      if (it) speakKorean(getQAItemSpeakQuestion(it));
      startQACountdown();
    });

    el('qaHintZhBtn').addEventListener('click', () => {
      qaState.zhHintShown = !qaState.zhHintShown;
      renderQAQuestionText();
    });

    el('qaRevealBtn').addEventListener('click', revealQAAnswer);

    el('qaSpeakAnswerBtn').addEventListener('click', () => {
      const it = qaState.questions[qaState.index];
      if (it && it.answer) speakKorean(getQAItemSpeakAnswer(it));
    });

    el('qaSpeakAltBtn').addEventListener('click', () => {
      const it = qaState.questions[qaState.index];
      if (it && it.altAnswer) speakKorean(cleanKoreanForSpeech(it.altAnswer));
    });

    el('qaMissedBtn').addEventListener('click', () => gradeQA(false));
    el('qaGotItBtn').addEventListener('click', () => gradeQA(true));

    el('qaRetryWrongBtn').addEventListener('click', () => {
      startQA([...qaState.wrong]);
    });
    el('qaPlayAgainBtn').addEventListener('click', () => startQA());
    el('qaBackSetupBtn').addEventListener('click', () => {
      stopQACountdown();
      showQAView('qaSetupView');
    });
  }

  // Expose minimal global hooks for app.js
  window.applyQALanguage = applyQALanguage;
  window.getQAItemAnswerType = getQAItemAnswerType;
  window.stopQACountdown = stopQACountdown;
  window.cleanKoreanForSpeech = cleanKoreanForSpeech;
  window.openQATab = function () {
    stopQACountdown();
    showQAView('qaSetupView');
    applyQALanguage();
  };

  qaLoadPrefs();
  bindQAEvents();
})();
