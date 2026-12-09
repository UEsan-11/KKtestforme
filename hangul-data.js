// =====================================================
// 韓文 40 音資料與自動拼音規則分析引擎
// =====================================================

// 19 個子音（保留你的自訂羅馬拼音）
const CONSONANTS = [
  { char: 'ㄱ', rom: 'g',  idx: 0 },
  { char: 'ㄲ', rom: 'kk', idx: 1 },
  { char: 'ㄴ', rom: 'n',  idx: 2 },
  { char: 'ㄷ', rom: 'd',  idx: 3 },
  { char: 'ㄸ', rom: 'dd', idx: 4 },
  { char: 'ㄹ', rom: 'l',  idx: 5 },
  { char: 'ㅁ', rom: 'm',  idx: 6 },
  { char: 'ㅂ', rom: 'b',  idx: 7 },
  { char: 'ㅃ', rom: 'bb', idx: 8 },
  { char: 'ㅅ', rom: 's',  idx: 9 },
  { char: 'ㅆ', rom: 'ss', idx: 10 },
  { char: 'ㅇ', rom: '-',  idx: 11 },
  { char: 'ㅈ', rom: 'j',  idx: 12 },
  { char: 'ㅉ', rom: 'jj', idx: 13 },
  { char: 'ㅊ', rom: 'ch', idx: 14 },
  { char: 'ㅋ', rom: 'k',  idx: 15 },
  { char: 'ㅌ', rom: 't',  idx: 16 },
  { char: 'ㅍ', rom: 'p',  idx: 17 },
  { char: 'ㅎ', rom: 'h',  idx: 18 }
];

// 21 個母音
const VOWELS = [
  { char: 'ㅏ', rom: 'a',   idx: 0,  type: 'basic' },
  { char: 'ㅐ', rom: 'ae',  idx: 1,  type: 'compound' },
  { char: 'ㅑ', rom: 'ya',  idx: 2,  type: 'basic' },
  { char: 'ㅒ', rom: 'yae', idx: 3,  type: 'compound' },
  { char: 'ㅓ', rom: 'eo',  idx: 4,  type: 'basic' },
  { char: 'ㅔ', rom: 'e',   idx: 5,  type: 'compound' },
  { char: 'ㅕ', rom: 'yeo', idx: 6,  type: 'basic' },
  { char: 'ㅖ', rom: 'ye',  idx: 7,  type: 'compound' },
  { char: 'ㅗ', rom: 'o',   idx: 8,  type: 'basic' },
  { char: 'ㅘ', rom: 'wa',  idx: 9,  type: 'compound' },
  { char: 'ㅙ', rom: 'wae', idx: 10, type: 'compound' },
  { char: 'ㅚ', rom: 'oe',  idx: 11, type: 'compound' },
  { char: 'ㅛ', rom: 'yo',  idx: 12, type: 'basic' },
  { char: 'ㅜ', rom: 'u',   idx: 13, type: 'basic' },
  { char: 'ㅝ', rom: 'wo',  idx: 14, type: 'compound' },
  { char: 'ㅞ', rom: 'we',  idx: 15, type: 'compound' },
  { char: 'ㅟ', rom: 'wi',  idx: 16, type: 'compound' },
  { char: 'ㅠ', rom: 'yu',  idx: 17, type: 'basic' },
  { char: 'ㅡ', rom: 'eu',  idx: 18, type: 'basic' },
  { char: 'ㅢ', rom: 'eui', idx: 19, type: 'compound' },
  { char: 'ㅣ', rom: 'i',   idx: 20, type: 'basic' }
];

function combineHangul(choIdx, jungIdx) {
  return String.fromCharCode(0xAC00 + (choIdx * 21 + jungIdx) * 28);
}

// Unicode 韓文字拆解／組合與自動發音規則分析
const CHO_LIST  = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const JUNG_LIST = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const JONG_LIST = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

const CHO_ROM_WORD  = { 'ㄱ':'g','ㄲ':'kk','ㄴ':'n','ㄷ':'d','ㄸ':'tt','ㄹ':'r','ㅁ':'m','ㅂ':'b','ㅃ':'pp','ㅅ':'s','ㅆ':'ss','ㅇ':'','ㅈ':'j','ㅉ':'jj','ㅊ':'ch','ㅋ':'k','ㅌ':'t','ㅍ':'p','ㅎ':'h' };
const JUNG_ROM_WORD = { 'ㅏ':'a','ㅐ':'ae','ㅑ':'ya','ㅒ':'yae','ㅓ':'eo','ㅔ':'e','ㅕ':'yeo','ㅖ':'ye','ㅗ':'o','ㅘ':'wa','ㅙ':'wae','ㅚ':'oe','ㅛ':'yo','ㅜ':'u','ㅝ':'wo','ㅞ':'we','ㅟ':'wi','ㅠ':'yu','ㅡ':'eu','ㅢ':'ui','ㅣ':'i' };
const JONG_ROM_WORD = { '':'','ㄱ':'k','ㄲ':'k','ㄳ':'k','ㄴ':'n','ㄵ':'n','ㄶ':'n','ㄷ':'t','ㄹ':'l','ㄺ':'k','ㄻ':'m','ㄼ':'l','ㄽ':'l','ㄾ':'l','ㄿ':'p','ㅀ':'l','ㅁ':'m','ㅂ':'p','ㅄ':'p','ㅅ':'t','ㅆ':'t','ㅇ':'ng','ㅈ':'t','ㅊ':'t','ㅋ':'k','ㅌ':'t','ㅍ':'p','ㅎ':'t' };

function decomposeSyllable(ch) {
  const code = ch.charCodeAt(0);
  if (code < 0xAC00 || code > 0xD7A3) return null;
  const offset = code - 0xAC00;
  return {
    cho: CHO_LIST[Math.floor(offset / 588)],
    jung: JUNG_LIST[Math.floor((offset % 588) / 28)],
    jong: JONG_LIST[offset % 28]
  };
}

function composeSyllable(cho, jung, jong = '') {
  const cIdx = CHO_LIST.indexOf(cho);
  const jIdx = JUNG_LIST.indexOf(jung);
  const fIdx = JONG_LIST.indexOf(jong);
  if (cIdx < 0 || jIdx < 0 || fIdx < 0) return '';
  return String.fromCharCode(0xAC00 + (cIdx * 21 + jIdx) * 28 + fIdx);
}

function neutralizeCoda(jong) {
  if (['ㄱ','ㄲ','ㅋ','ㄳ','ㄺ'].includes(jong)) return 'ㄱ';
  if (['ㄴ','ㄵ','ㄶ'].includes(jong)) return 'ㄴ';
  if (['ㄷ','ㅌ','ㅅ','ㅆ','ㅈ','ㅊ','ㅎ'].includes(jong)) return 'ㄷ';
  if (['ㄹ','ㄼ','ㄽ','ㄾ','ㅀ'].includes(jong)) return 'ㄹ';
  if (['ㅁ','ㄻ'].includes(jong)) return 'ㅁ';
  if (['ㅂ','ㅍ','ㅄ','ㄿ'].includes(jong)) return 'ㅂ';
  return jong;
}

function analyzeKoreanText(input) {
  const chars = Array.from(input);
  const items = chars.map(ch => {
    const dec = decomposeSyllable(ch);
    return dec ? { isHangul: true, orig: ch, ...dec } : { isHangul: false, orig: ch };
  });

  const triggeredRules = new Set();

  for (let i = 0; i < items.length - 1; i++) {
    const a = items[i];
    const b = items[i + 1];
    if (!a.isHangul || !b.isHangul || !a.jong) continue;

    // 1. 口蓋音化
    if ((a.jong === 'ㄷ' || a.jong === 'ㅌ' || a.jong === 'ㄾ') && b.cho === 'ㅇ' && b.jung === 'ㅣ') {
      if (a.jong === 'ㄷ') { a.jong = ''; b.cho = 'ㅈ'; }
      else if (a.jong === 'ㅌ') { a.jong = ''; b.cho = 'ㅊ'; }
      else if (a.jong === 'ㄾ') { a.jong = 'ㄹ'; b.cho = 'ㅊ'; }
      triggeredRules.add('palatalization');
      continue;
    }

    // 2. ㅎ 脫落
    if ((a.jong === 'ㅎ' || a.jong === 'ㄶ' || a.jong === 'ㅀ') && b.cho === 'ㅇ') {
      if (a.jong === 'ㅎ') { a.jong = ''; }
      else if (a.jong === 'ㄶ') { a.jong = ''; b.cho = 'ㄴ'; }
      else if (a.jong === 'ㅀ') { a.jong = ''; b.cho = 'ㄹ'; }
      triggeredRules.add('h_weakening');
      continue;
    }

    // 3. 氣音化 (ㅎ + ㄱ/ㄷ/ㅈ)
    if ((a.jong === 'ㅎ' || a.jong === 'ㄶ' || a.jong === 'ㅀ') && ['ㄱ','ㄷ','ㅈ'].includes(b.cho)) {
      const aspMap = { 'ㄱ':'ㅋ', 'ㄷ':'ㅌ', 'ㅈ':'ㅊ' };
      b.cho = aspMap[b.cho];
      a.jong = a.jong === 'ㅎ' ? '' : (a.jong === 'ㄶ' ? 'ㄴ' : 'ㄹ');
      triggeredRules.add('aspiration');
      continue;
    }

    // 4. 氣音化 (ㄱ/ㄷ/ㅂ/ㅈ + ㅎ) 或 ㅎ 弱化
    if (b.cho === 'ㅎ') {
      const coda = neutralizeCoda(a.jong);
      if (['ㄱ','ㄷ','ㅂ'].includes(coda)) {
        if (a.jong === 'ㅈ' || a.jong === 'ㅊ') b.cho = 'ㅊ';
        else if (coda === 'ㄱ') b.cho = 'ㅋ';
        else if (coda === 'ㄷ') b.cho = 'ㅌ';
        else if (coda === 'ㅂ') b.cho = 'ㅍ';
        a.jong = '';
        triggeredRules.add('aspiration');
        continue;
      } else if (['ㄴ','ㄹ','ㅁ'].includes(a.jong)) {
        b.cho = a.jong;
        a.jong = '';
        triggeredRules.add('h_weakening');
        continue;
      }
    }

    // 5. 基本連音（含雙收尾音）
    if (b.cho === 'ㅇ' && a.jong !== 'ㅇ') {
      const doubleLiaison = {
        'ㄳ': ['ㄱ','ㅆ'], 'ㄵ': ['ㄴ','ㅈ'], 'ㄺ': ['ㄹ','ㄱ'],
        'ㄻ': ['ㄹ','ㅁ'], 'ㄼ': ['ㄹ','ㅂ'], 'ㄽ': ['ㄹ','ㅆ'],
        'ㄾ': ['ㄹ','ㅌ'], 'ㄿ': ['ㄹ','ㅍ'], 'ㅄ': ['ㅂ','ㅆ']
      };
      if (doubleLiaison[a.jong]) {
        const [stay, move] = doubleLiaison[a.jong];
        a.jong = stay;
        b.cho = move;
      } else {
        b.cho = a.jong;
        a.jong = '';
      }
      triggeredRules.add('liaison');
      continue;
    }

    const coda = neutralizeCoda(a.jong);

    // 6. 流音化
    if ((coda === 'ㄴ' && b.cho === 'ㄹ') || (coda === 'ㄹ' && b.cho === 'ㄴ')) {
      a.jong = 'ㄹ';
      b.cho = 'ㄹ';
      triggeredRules.add('liquidization');
      continue;
    }

    // 7. 鼻音化
    if ((coda === 'ㅁ' || coda === 'ㅇ') && b.cho === 'ㄹ') {
      a.jong = coda;
      b.cho = 'ㄴ';
      triggeredRules.add('nasalization');
      continue;
    }
    if ((coda === 'ㅂ' || coda === 'ㄱ') && b.cho === 'ㄹ') {
      a.jong = coda === 'ㅂ' ? 'ㅁ' : 'ㅇ';
      b.cho = 'ㄴ';
      triggeredRules.add('nasalization');
      continue;
    }
    if (['ㅂ','ㄷ','ㄱ'].includes(coda) && ['ㅁ','ㄴ'].includes(b.cho)) {
      const nasalMap = { 'ㅂ':'ㅁ', 'ㄷ':'ㄴ', 'ㄱ':'ㅇ' };
      a.jong = nasalMap[coda];
      triggeredRules.add('nasalization');
      continue;
    }

    // 8. 硬音／緊音化
    if (['ㅂ','ㄷ','ㄱ'].includes(coda) && ['ㅂ','ㄷ','ㅈ','ㅅ','ㄱ'].includes(b.cho)) {
      const tenseMap = { 'ㅂ':'ㅃ', 'ㄷ':'ㄸ', 'ㅈ':'ㅉ', 'ㅅ':'ㅆ', 'ㄱ':'ㄲ' };
      a.jong = coda;
      b.cho = tenseMap[b.cho];
      triggeredRules.add('tensification');
    }
  }

  let pronText = '';
  const romTokens = [];
  const breakdown = [];

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (!it.isHangul) {
      pronText += it.orig;
      romTokens.push(it.orig);
      continue;
    }

    const pronChar = composeSyllable(it.cho, it.jung, it.jong);
    pronText += pronChar;

    let cRom = CHO_ROM_WORD[it.cho] ?? '';
    if (it.cho === 'ㄹ' && i > 0 && items[i - 1].isHangul && items[i - 1].jong === 'ㄹ') {
      cRom = 'l';
    }
    const jRom = JUNG_ROM_WORD[it.jung] ?? '';
    const fRom = JONG_ROM_WORD[it.jong] ?? '';
    const sylRom = cRom + jRom + fRom;

    romTokens.push(sylRom);

    const origDec = decomposeSyllable(it.orig);
    breakdown.push({
      orig: it.orig,
      pron: pronChar,
      parts: origDec.jong ? `${origDec.cho}+${origDec.jung}+${origDec.jong}` : `${origDec.cho}+${origDec.jung}`,
      rom: sylRom
    });
  }

  let romText = '';
  for (let i = 0; i < items.length; i++) {
    if (items[i].isHangul) {
      if (i > 0 && items[i - 1].isHangul) romText += '-';
      romText += romTokens[i];
    } else {
      romText += romTokens[i];
    }
  }

  return { pronText, romText, rules: Array.from(triggeredRules), breakdown };
}
