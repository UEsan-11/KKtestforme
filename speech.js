// =====================================================
// 韓語發音引擎（手機／平板音訊解鎖 + 備援 TTS）
// =====================================================
window._activeUtter = null;
window._sharedAudio = new Audio();
window._audioUnlocked = false;
let speakWatchdog = null;

// 手機與平板瀏覽器需要在「第一次手指點擊」時解鎖音訊通道
function unlockMobileAudio() {
  if (window._audioUnlocked) return;
  window._audioUnlocked = true;

  try {
    // 播放極短無聲片段解鎖 HTMLAudioElement
    window._sharedAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
    window._sharedAudio.play().then(() => {
      window._sharedAudio.pause();
    }).catch(() => {});
  } catch (e) {}

  try {
    if ('speechSynthesis' in window) {
      const silentUtter = new SpeechSynthesisUtterance('');
      silentUtter.volume = 0;
      window.speechSynthesis.speak(silentUtter);
    }
  } catch (e) {}
}

document.addEventListener('touchstart', unlockMobileAudio, { once: true, passive: true });
document.addEventListener('click', unlockMobileAudio, { once: true });

function playFallbackAudio(text) {
  try {
    const url = 'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=ko&q=' + encodeURIComponent(text);
    window._sharedAudio.pause();
    window._sharedAudio.src = url;
    window._sharedAudio.play().catch(() => {});
  } catch (e) {}
}

function speakKorean(text) {
  if (!text) return;
  clearTimeout(speakWatchdog);

  try {
    window._sharedAudio.pause();
  } catch (e) {}

  if (!('speechSynthesis' in window)) {
    playFallbackAudio(text);
    return;
  }

  // 檢查手機系統是否有安裝韓語語音包，若完全沒有則直接走備援音訊，不浪費等待時間
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0 && !voices.some(v => v.lang && v.lang.toLowerCase().startsWith('ko'))) {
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

    window._activeUtter = utter;
    window.speechSynthesis.speak(utter);

    // 若 0.5 秒內系統語音未啟動（例如手機處於靜音模式或語音引擎卡住），切換為備援音訊
    speakWatchdog = setTimeout(() => {
      if (!started) {
        playFallbackAudio(text);
      }
    }, 500);
  };

  if (wasSpeaking) {
    setTimeout(startNativeSpeak, 60);
  } else {
    startNativeSpeak();
  }
}
