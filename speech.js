function speakKorean(text) {
  if (!('speechSynthesis' in window) || !text) return;
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ko-KR';
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
}
