// =====================================================
// 韓語發音引擎（v15.10：全裝置開放 3 段語速 0.5x / 0.7x / 正常，加入記憶體備份避免 storage 被擋，過濾機械／卡通音）
// =====================================================
const STORAGE_DESKTOP_VOICE_KEY = 'hangul_quiz_desktop_voice_v1';
const STORAGE_DESKTOP_RATE_KEY = 'hangul_quiz_desktop_rate_v1';
const STORAGE_SPEECH_RATE_KEY = 'hangul_quiz_speech_rate_v1';

const ROBOTIC_NOVELTY_RE = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|fred|albert|junior|kathy|ralph|trinoids|zarvox|boing|bubbles|cellos|deranged|good news|bad news|bahh|bells|jester|organ|superstar|whisper|wobble|hysterical|pipe organ|princess|vicki|bruce|agnes|eloquence|novelty|espeak|festival|mbrola|pico)\b/i;
const COMPACT_VOICE_RE = /\bcompact\b|[._-]compact[._-]/i;
const NATURAL_VOICE_RE = /natural|neural|online/i;
const PREMIUM_VOICE_RE = /premium/i;
const ENHANCED_OR_SIRI_RE = /enhanced|siri/i;
const GOOGLE_VOICE_RE = /google/i;
const KNOWN_KO_VOICE_RE = /sunhi|injoon|hyunsu|bongjin|gookmin|jimin|seohyeon|soonbok|yu-jin|yujin|sora|jiyoung|hyunsik|minji|yuna/i;

let _pendingSpeakTimer = null;
let _lastUtterRef = null;
let _memorySpeechRate = null;

function isMobileSpeechDevice() {
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const isAppleMobile = /iPhone|iPad|iPod/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return isAppleMobile || /Android/i.test(ua);
}

function isChromiumDesktop() {
  if (isMobileSpeechDevice()) return false;
  const ua = navigator.userAgent || '';
  return /Chrome|Chromium|Edg/i.test(ua);
}

function normalizeLangTag(lang) {
  return String(lang || 'ko-KR').replace(/_/g, '-');
}

function normalizeSpeechRate(val) {
  const n = parseFloat(val);
  if (!isNaN(n)) {
    if (n <= 0.6) return 0.5;
    if (n <= 0.85) return 0.7;
  }
  return 1;
}

function isKoreanVoice(v) {
  return !!(v && typeof v.lang === 'string' && /^ko([-_]|$)/i.test(v.lang));
}

function isRoboticNoveltyVoice(v) {
  if (!v) return false;
  const label = `${v.name || ''} ${v.voiceURI || ''}`;
  return ROBOTIC_NOVELTY_RE.test(label);
}

function getKoreanVoices() {
  if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') {
    return [];
  }
  return window.speechSynthesis.getVoices().filter(isKoreanVoice);
}

function scoreKoreanVoice(v) {
  if (!v) return -999;
  const label = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
  let score = 0;

  if (ROBOTIC_NOVELTY_RE.test(label)) score -= 200;
  if (NATURAL_VOICE_RE.test(label)) score += 100;
  if (PREMIUM_VOICE_RE.test(label)) score += 90;
  if (ENHANCED_OR_SIRI_RE.test(label)) score += 80;
  if (GOOGLE_VOICE_RE.test(label)) score += 70;
  if (KNOWN_KO_VOICE_RE.test(label)) score += 25;
  if (COMPACT_VOICE_RE.test(label)) score -= 35;
  if (/heami/i.test(label)) score -= 25;
  if (/^ko[-_]kr$/i.test(v.lang || '')) score += 10;
  if (v.localService) score += 2;
  return score;
}

function getKoreanVoiceTier(v) {
  if (!v) return 'none';
  const s = scoreKoreanVoice(v);
  if (s >= 70) return 'natural';
  if (s < -50) return 'robotic';
  return 'basic';
}

function getSortedKoreanVoices() {
  return getKoreanVoices().sort((a, b) => scoreKoreanVoice(b) - scoreKoreanVoice(a));
}

function getDesktopVoicePref() {
  try {
    return localStorage.getItem(STORAGE_DESKTOP_VOICE_KEY) || 'auto';
  } catch (e) {
    return 'auto';
  }
}

function setDesktopVoicePref(val) {
  try {
    localStorage.setItem(STORAGE_DESKTOP_VOICE_KEY, val || 'auto');
  } catch (e) {}
}

function getSpeechRatePref() {
  if (_memorySpeechRate !== null) return _memorySpeechRate;
  try {
    const saved = localStorage.getItem(STORAGE_SPEECH_RATE_KEY);
    if (saved !== null && saved !== '') {
      _memorySpeechRate = normalizeSpeechRate(saved);
      return _memorySpeechRate;
    }
    const legacy = localStorage.getItem(STORAGE_DESKTOP_RATE_KEY);
    if (legacy !== null && legacy !== '') {
      _memorySpeechRate = normalizeSpeechRate(legacy);
      return _memorySpeechRate;
    }
  } catch (e) {}
  return 1;
}

function setSpeechRatePref(val) {
  const rate = normalizeSpeechRate(val);
  _memorySpeechRate = rate;
  try {
    localStorage.setItem(STORAGE_SPEECH_RATE_KEY, String(rate));
    localStorage.setItem(STORAGE_DESKTOP_RATE_KEY, String(rate));
  } catch (e) {}
  return rate;
}

// 保留舊函式名稱以維持相容
function getDesktopRatePref() {
  return getSpeechRatePref();
}

function setDesktopRatePref(val) {
  return setSpeechRatePref(val);
}

function pickBestDesktopKoreanVoice() {
  const sorted = getSortedKoreanVoices();
  if (sorted.length === 0) return null;

  const pref = getDesktopVoicePref();
  if (pref && pref !== 'auto') {
    const matched = sorted.find(v => (v.voiceURI || v.name) === pref || v.name === pref);
    if (matched) return matched;
  }
  return sorted[0];
}

function pickBestMobileKoreanVoice() {
  const sorted = getSortedKoreanVoices();
  if (sorted.length === 0) return null;
  const nonNovelty = sorted.find(v => !isRoboticNoveltyVoice(v));
  return nonNovelty || null;
}

function pickLocalFallbackVoice(excludeVoice) {
  const sorted = getSortedKoreanVoices();
  const candidates = sorted.filter(v =>
    v !== excludeVoice &&
    !isRoboticNoveltyVoice(v) &&
    v.localService
  );
  return candidates[0] || null;
}

function getDesktopAudioState() {
  const mobile = isMobileSpeechDevice();
  const koVoices = mobile ? [] : getSortedKoreanVoices();
  const activeVoice = mobile ? null : pickBestDesktopKoreanVoice();
  return {
    isMobile: mobile,
    hasSpeech: 'speechSynthesis' in window,
    voices: koVoices,
    selectedPref: getDesktopVoicePref(),
    activeVoice: activeVoice,
    activeTier: mobile ? 'none' : getKoreanVoiceTier(activeVoice),
    activeScore: activeVoice ? scoreKoreanVoice(activeVoice) : -999,
    rate: getSpeechRatePref()
  };
}

function registerVoicesChangedCallback(cb) {
  if (isMobileSpeechDevice() || !('speechSynthesis' in window) || typeof cb !== 'function') return;
  try {
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', cb);
    } else {
      window.speechSynthesis.onvoiceschanged = cb;
    }
  } catch (e) {}
}

function createUtterance(text, voice, rate, allowFallback) {
  const utter = new SpeechSynthesisUtterance(text);
  if (voice) {
    utter.voice = voice;
    utter.lang = normalizeLangTag(voice.lang);
  } else {
    utter.lang = 'ko-KR';
  }
  const safeRate = Math.min(2, Math.max(0.1, Number(rate) || 1));
  utter.rate = safeRate;
  utter.pitch = 1.0;

  if (allowFallback && voice && !voice.localService) {
    utter.onerror = (ev) => {
      const errCode = ev && ev.error ? ev.error : '';
      if (errCode === 'canceled' || errCode === 'interrupted') return;
      const fallback = pickLocalFallbackVoice(voice);
      if (!fallback) return;
      const synth = window.speechSynthesis;
      const retryUtter = createUtterance(text, fallback, rate, false);
      _lastUtterRef = retryUtter;
      try {
        synth.speak(retryUtter);
      } catch (e) {}
    };
  }
  return utter;
}

function speakKorean(text, rateOverride) {
  const cleanText = String(text || '').trim();
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined' || !cleanText) return;

  const synth = window.speechSynthesis;
  if (_pendingSpeakTimer) {
    clearTimeout(_pendingSpeakTimer);
    _pendingSpeakTimer = null;
  }

  const rate = (rateOverride !== undefined && rateOverride !== null)
    ? normalizeSpeechRate(rateOverride)
    : getSpeechRatePref();

  // 手機與平板（iOS / iPadOS / Android）：保持 100% 同步（不使用 setTimeout），並套用使用者選擇的 0.5x / 0.7x / 正常 語速
  if (isMobileSpeechDevice()) {
    if (synth.paused) {
      try { synth.resume(); } catch (e) {}
    }
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    const mobileVoice = pickBestMobileKoreanVoice();
    const utter = createUtterance(cleanText, mobileVoice, rate, false);
    _lastUtterRef = utter;
    synth.speak(utter);
    return;
  }

  // 電腦網頁版：只在播放中或排隊中才 cancel；Chromium 取消後留極短間隔避開競爭 bug；Safari 保持同步
  if (synth.paused) {
    try { synth.resume(); } catch (e) {}
  }
  let didCancel = false;
  if (synth.speaking || synth.pending) {
    synth.cancel();
    didCancel = true;
  }

  const voice = pickBestDesktopKoreanVoice();
  const utter = createUtterance(cleanText, voice, rate, true);
  _lastUtterRef = utter;

  if (didCancel && isChromiumDesktop()) {
    _pendingSpeakTimer = setTimeout(() => {
      _pendingSpeakTimer = null;
      try { synth.speak(utter); } catch (e) {}
    }, 50);
  } else {
    synth.speak(utter);
  }
}
