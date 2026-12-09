// =====================================================
// 單字分類清單（之後有新單元，照格式往下加一行即可）
// =====================================================
const VOCAB_CATEGORIES = [
  { id: 'job',     zh: '1과 직업 職業', en: 'Ch.1 Occupations', ko: '1과 직업' },
  { id: 'country', zh: '1과 나라 國家', en: 'Ch.1 Countries',   ko: '1과 나라' },
  // 範例：之後要加第 2 課，把下面這行最前面的 // 刪掉就能啟用
  // { id: 'place', zh: '2과 장소 場所', en: 'Ch.2 Places', ko: '2과 장소' },
];

// =====================================================
// 單字題庫（之後要加單字，直接照格式往下貼就行）
// cat 要對應上面 VOCAB_CATEGORIES 的 id
// =====================================================
const VOCAB_QUESTIONS = [
  // ---------- 1과 직업（職業）----------
  { cat: 'job', word: '선생님',   rom: 'seonsaengnim', meaning: { zh: '老師', en: 'Teacher', ko: '가르치는 사람 (老師)' } },
  { cat: 'job', word: '학생',     rom: 'haksaeng',     meaning: { zh: '學生', en: 'Student', ko: '공부하는 사람 (學生)' } },
  { cat: 'job', word: '회사원',   rom: 'hoesawon',     meaning: { zh: '上班族、公司職員', en: 'Office worker', ko: '회사에서 일하는 사람 (上班族)' } },
  { cat: 'job', word: '요리사',   rom: 'yorisa',       meaning: { zh: '廚師', en: 'Chef / Cook', ko: '음식을 만드는 사람 (廚師)' } },
  { cat: 'job', word: '의사',     rom: 'uisa',         meaning: { zh: '醫生', en: 'Doctor', ko: '병을 고치는 사람 (醫生)' } },
  { cat: 'job', word: '간호사',   rom: 'ganhosa',      meaning: { zh: '護理師、護士', en: 'Nurse', ko: '환자를 돌보는 사람 (護理師)' } },
  { cat: 'job', word: '영화배우', rom: 'yeonghwabaeu', meaning: { zh: '電影演員', en: 'Movie actor / actress', ko: '영화에 나오는 배우 (電影演員)' } },
  { cat: 'job', word: '경찰',     rom: 'gyeongchal',   meaning: { zh: '警察', en: 'Police officer', ko: '치안을 지키는 사람 (警察)' } },
  { cat: 'job', word: '기자',     rom: 'gija',         meaning: { zh: '記者', en: 'Reporter / Journalist', ko: '뉴스를 취재하는 사람 (記者)' } },
  { cat: 'job', word: '군인',     rom: 'gunin',        meaning: { zh: '軍人', en: 'Soldier', ko: '나라를 지키는 사람 (軍人)' } },
  { cat: 'job', word: '가수',     rom: 'gasu',         meaning: { zh: '歌手', en: 'Singer', ko: '노래를 부르는 사람 (歌手)' } },

  // ---------- 1과 나라（國家）----------
  { cat: 'country', word: '한국',     rom: 'hanguk',     meaning: { zh: '韓國', en: 'South Korea', ko: '대한민국 (韓國)' } },
  { cat: 'country', word: '일본',     rom: 'ilbon',      meaning: { zh: '日本', en: 'Japan', ko: '일본 (日本)' } },
  { cat: 'country', word: '중국',     rom: 'jungguk',    meaning: { zh: '中國', en: 'China', ko: '중국 (中國)' } },
  { cat: 'country', word: '베트남',   rom: 'beteunam',   meaning: { zh: '越南', en: 'Vietnam', ko: '베트남 (越南)' } },
  { cat: 'country', word: '인도',     rom: 'indo',       meaning: { zh: '印度', en: 'India', ko: '인도 (印度)' } },
  { cat: 'country', word: '호주',     rom: 'hoju',       meaning: { zh: '澳洲', en: 'Australia', ko: '호주 (澳洲)' } },
  { cat: 'country', word: '러시아',   rom: 'reosia',     meaning: { zh: '俄羅斯', en: 'Russia', ko: '러시아 (俄羅斯)' } },
  { cat: 'country', word: '독일',     rom: 'dogil',      meaning: { zh: '德國', en: 'Germany', ko: '독일 (德國)' } },
  { cat: 'country', word: '이탈리아', rom: 'itallia',    meaning: { zh: '義大利', en: 'Italy', ko: '이탈리아 (義大利)' } },
  { cat: 'country', word: '프랑스',   rom: 'peurangseu', meaning: { zh: '法國', en: 'France', ko: '프랑스 (法國)' } },
  { cat: 'country', word: '영국',     rom: 'yeongguk',   meaning: { zh: '英國', en: 'United Kingdom', ko: '영국 (英國)' } },
  { cat: 'country', word: '미국',     rom: 'miguk',      meaning: { zh: '美國', en: 'United States', ko: '미국 (美國)' } },
  { cat: 'country', word: '캐나다',   rom: 'kaenada',    meaning: { zh: '加拿大', en: 'Canada', ko: '캐나다 (加拿大)' } },
];
