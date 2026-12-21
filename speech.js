// =====================================================
// 韓語發音引擎（v9：手機／平板維持純淨同步版；電腦版自動挑選最佳韓語語音與語速）
// =====================================================
const STORAGE_DESKTOP_VOICE_KEY = 'hangul_quiz_desktop_voice_v1';
const STORAGE_DESKTOP_RATE_KEY = 'hangul_quiz_desktop_rate_v1';

function isMobileSpeechDevice() {
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const isAppleMobile = /iPhone|iPad|iPod/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return isAppleMobile || /Android/i.test(ua);
}

function isKoreanVoice(v) {
  return !!(v && typeof v.lang === 'string' && /^ko([-_]|$)/i.test(v.lang));
}

function getKoreanVoices() {
  if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') {
    return [];
  }
  return window.speechSynthesis.getVoices().filter(isKoreanVoice);
}

function scoreKoreanVoice(v) {
  const label = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
  let score = 0;
  if (/natural|neural|online/i.test(label)) score += 60;
  if (/premium|enhanced|siri/i.test(label)) score += 50;
  if (/google/i.test(label)) score += 40;
  if (/sunhi|injoon|yuna|sora|jiyoung|hyunsik/i.test(label)) score += 30;
  if (/^ko[-_]kr$/i.test(v.lang || '')) score += 15;
  if (/heami/i.test(label)) score += 10;
  if (v.localService) score += 3;
  return score;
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

function getDesktopRatePref() {
  try {
    const raw = parseFloat(localStorage.getItem(STORAGE_DESKTOP_RATE_KEY));
    if (!isNaN(raw) && raw >= 0.5 && raw <= 1.5) return raw;
  } catch (e) {}
  return 0.9;
}

function setDesktopRatePref(val) {
  const n = parseFloat(val);
  if (!isNaN(n) && n >= 0.5 && n <= 1.5) {
    try {
      localStorage.setItem(STORAGE_DESKTOP_RATE_KEY, String(n));
    } catch (e) {}
  }
}

function pickBestDesktopKoreanVoice() {
  const koVoices = getKoreanVoices();
  if (koVoices.length === 0) return null;

  const pref = getDesktopVoicePref();
  if (pref && pref !== 'auto') {
    const matched = koVoices.find(v => (v.voiceURI || v.name) === pref || v.name === pref);
    if (matched) return matched;
  }
  return [...koVoices].sort((a, b) => scoreKoreanVoice(b) - scoreKoreanVoice(a))[0];
}

function getDesktopAudioState() {
  const mobile = isMobileSpeechDevice();
  const koVoices = mobile ? [] : getKoreanVoices().sort((a, b) => scoreKoreanVoice(b) - scoreKoreanVoice(a));
  return {
    isMobile: mobile,
    hasSpeech: 'speechSynthesis' in window,
    voices: koVoices,
    selectedPref: getDesktopVoicePref(),
    activeVoice: mobile ? null : pickBestDesktopKoreanVoice(),
    rate: getDesktopRatePref()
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

function speakKorean(text) {
  if (!('speechSynthesis' in window) || !text) return;

  // 手機與平板（iOS / iPadOS / Android）：保持純淨同步版，不指定 voice、不用 setTimeout
  if (isMobileSpeechDevice()) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
    return;
  }

  // 電腦網頁版：只在播放中或排隊中才 cancel，避免吞掉首音；明確指定最佳韓語 voice
  const synth = window.speechSynthesis;
  if (synth.paused) {
    try { synth.resume(); } catch (e) {}
  }
  if (synth.speaking || synth.pending) {
    synth.cancel();
  }

  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickBestDesktopKoreanVoice();
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang || 'ko-KR';
  } else {
    utter.lang = 'ko-KR';
  }
  utter.rate = getDesktopRatePref();
  utter.pitch = 1.0;
  synth.speak(utter);
}
