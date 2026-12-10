// =====================================================
// 韓語發音引擎（還原最初純淨同步版：iPhone/iPad 鈴鐺靜音也能播）
// =====================================================
function speakKorean(text) {
  if (!('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ko-KR';
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
}
