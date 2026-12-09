// =====================================================
// 韓語發音引擎（iOS Safari 安全修復 + 線上備援音訊）
// =====================================================
window._activeUtter = null;
window._fallbackAudio = null;
let speakWatchdog = null;

function playFallbackAudio(text) {
  try {
    if (window._fallbackAudio) {
      window._fallbackAudio.pause();
      window._fallbackAudio = null;
    }
    const url = 'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=ko&q=' + encodeURIComponent(text);
    const audio = new Audio(url);
    window._fallbackAudio = audio;
    audio.play().catch(() => {});
  } catch (e) {}
}

function speakKorean(text) {
  if (!text) return;
  clearTimeout(speakWatchdog);

  if (window._fallbackAudio) {
    window._fallbackAudio.pause();
    window._fallbackAudio = null;
  }

  if (!('speechSynthesis' in window)) {
    playFallbackAudio(text);
    return;
  }

  const wasSpeaking = window.speechSynthesis.speaking;
  if (wasSpeaking) {
    window.speechSynthesis.cancel();
  }
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }

  const startNativeSpeak = () => {
    let started = false;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = 0.9;
    utter.pitch = 1.0;

    utter.onstart = () => {
      started = true;
      clearTimeout(speakWatchdog);
    };

    utter.onerror = () => {
      clearTimeout(speakWatchdog);
      if (!started) playFallbackAudio(text);
    };

    // 保留全域參照，防止 iOS Safari 提前記憶體回收導致無聲
    window._activeUtter = utter;
    window.speechSynthesis.speak(utter);

    // 若 0.65 秒內系統語音沒啟動，自動切換備援音訊
    speakWatchdog = setTimeout(() => {
      if (!started) {
        playFallbackAudio(text);
      }
    }, 650);
  };

  if (wasSpeaking) {
    setTimeout(startNativeSpeak, 60);
  } else {
    startNativeSpeak();
  }
}
