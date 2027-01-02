// =====================================================
// 發音規則分類、講義核心 5 大規則速查表、核心文法速查表與題庫（v15.11b）
// （動作／形容詞變化式已獨立拆分至 conjugation.js）
// =====================================================

const RULE_CATEGORIES = [
  { id: 'liaison',        zh: '基本⓵ 連音規則',         en: 'Rule ① Liaison',                 ko: '기본⓵ 연음 법칙' },
  { id: 'tensification',  zh: '基本⓶ 硬音、緊音化',     en: 'Rule ② Tensification',           ko: '기본⓶ 경음화 (된소리되기)' },
  { id: 'aspiration',     zh: '基本⓷ 氣音、激音化',     en: 'Rule ③ Aspiration',              ko: '기본⓷ 격음화 (거센소리되기)' },
  { id: 'palatalization', zh: '基本⓸ 顎音化、口蓋音化', en: 'Rule ④ Palatalization',          ko: '기본⓸ 구개음화' },
  { id: 'liquidization',  zh: '基本⓹ 流音化、同化',     en: 'Rule ⑤ Liquidization',           ko: '기본⓹ 유음화' },
  { id: 'nasalization',   zh: '基本⓺ 鼻音化',           en: 'Rule ⑥ Nasalization',            ko: '기본⓺ 비음화' },
  { id: 'h_weakening',    zh: '基本⓻ ㅎ的脫落與弱化',   en: 'Rule ⑦ ㅎ Deletion & Weakening', ko: '기본⓻ ㅎ 탈락 및 약화' },
  { id: 'conjugation',    zh: '動／形／名詞變化（現在・過去・正式・日常）', en: 'Conjugation (Present/Past · V/Adj/N)', ko: '동·형·명사 활용 (현재·과거·격식·해요체)' },
  { id: 'grammar',        zh: '核心文法助詞・句型（와/과 같이・에게/에게서・부터~까지 等）', en: 'Core Grammar (와/과 같이, 에게/에게서, 부터~까지…)', ko: '핵심 문법·조사 (와/과 같이·에게/에게서·부터~까지 등)' }
];

const CORE_5_GUIDE = {
  zh: [
    {
      title: '1. 基本連音（연음）',
      formula: '收尾音 + ㅇ(母音) ⇒ 收尾音移到後方發音（雙收尾音留前、後移）',
      examples: ['집이 [지비]', '받으세요 [바드세요]', '도서관에 [도서과네]', '깎아 [까까]', '앉아도 [안자도]', '읽으세요 [일그세요]', '값이 [갑씨]', '짧은 [짤븐]', '앞에 [아페]']
    },
    {
      title: '2. 硬音／緊音化（경음화・심화 1）',
      formula: '/ㅂ, ㄷ, ㄱ/ + /ㅂ, ㄷ, ㅈ, ㅅ, ㄱ/ ⇒ 後方變 [ㅃ, ㄸ, ㅉ, ㅆ, ㄲ]',
      examples: ['잡지 [잡찌]', '입국 [입꾹]', '답장 [답짱]', '엽서 [엽써]', '십분 [십뿐]', '믿다 [믿따]', '듣고 [듣꼬]', '걷자 [걷짜]', '몇시 [멷씨]', '곧장 [곧짱]', '식당 [식땅]', '학생 [학쌩]', '학교 [학꾜]', '맥주 [맥쭈]', '떡국 [떡꾹]']
    },
    {
      title: '3. 顎音／口蓋音化（구개음화・심화 2）',
      formula: '/ㄷ/ + 이 ⇒ [지] ｜ /ㅌ/ + 이 ⇒ [치]',
      examples: ['맏이 [마지]', '미닫이 [미다지]', '해돋이 [해도지]', '굳이 [구지]', '여닫이 [여다지]', '같이 [가치]', '끝이 [끄치]', '밭이 [바치]', '햇볕이 [핻뼈치]', '낱낱이 [난나치]']
    },
    {
      title: '4. 鼻音化（비음화・심화 3-1~5）',
      formula: '/ㅂ,ㄷ,ㄱ/ + /ㅁ,ㄴ/ ⇒ [ㅁ,ㄴ,ㅇ] ｜ /ㅁ,ㅇ/+ㄹ ⇒ [ㄴ] ｜ /ㅂ,ㄱ/+ㄹ ⇒ [ㅁ,ㅇ]+[ㄴ]',
      examples: ['밥맛 [밤맛]', '잡는 [잠는]', '앞마당 [암마당]', '-입니다 [-임니다]', '낮마다 [난마다]', '꽃만 [꼰만]', '끝내 [끈내]', '국물 [궁물]', '한국말 [한궁말]', '백년 [뱅년]', '음력 [음녁]', '종로 [종노]', '대통령 [대통녕]', '독립문 [동닙문]', '국립 [궁닙]', '박람회 [방남회]', '식료품 [싱뇨품]', '격려 [경녀]']
    },
    {
      title: '5. 流音化（유음화・심화 3-6）',
      formula: '/ㄴ/ + /ㄹ/ 或 /ㄹ/ + /ㄴ/ ⇒ [ㄹ][ㄹ]',
      examples: ['진리 [질리]', '연락 [열락]', '신라 [실라]', '신림동 [실림동]', '편리 [펼리]']
    }
  ],
  en: [
    {
      title: '1. Basic Liaison (연음)',
      formula: 'Final consonant + ㅇ (vowel) ⇒ consonant links to next syllable',
      examples: ['집이 [지비]', '받으세요 [바드세요]', '앉아도 [안자도]', '읽으세요 [일그세요]', '값이 [갑씨]', '짧은 [짤븐]', '앞에 [아페]']
    },
    {
      title: '2. Tensification (경음화)',
      formula: '/ㅂ, ㄷ, ㄱ/ + /ㅂ, ㄷ, ㅈ, ㅅ, ㄱ/ ⇒ [ㅃ, ㄸ, ㅉ, ㅆ, ㄲ]',
      examples: ['잡지 [잡찌]', '입국 [입꾹]', '답장 [답짱]', '믿다 [믿따]', '몇시 [멷씨]', '식당 [식땅]', '학교 [학꾜]', '맥주 [맥쭈]', '떡국 [떡꾹]']
    },
    {
      title: '3. Palatalization (구개음화)',
      formula: '/ㄷ/ + 이 ⇒ [지] ｜ /ㅌ/ + 이 ⇒ [치]',
      examples: ['맏이 [마지]', '미닫이 [미다지]', '해돋이 [해도지]', '굳이 [구지]', '여닫이 [여다지]', '같이 [가치]', '끝이 [끄치]', '밭이 [바치]', '낱낱이 [난나치]']
    },
    {
      title: '4. Nasalization (비음화)',
      formula: '/ㅂ,ㄷ,ㄱ/+/ㅁ,ㄴ/ ⇒ [ㅁ,ㄴ,ㅇ] ｜ /ㅁ,ㅇ/+ㄹ ⇒ [ㄴ] ｜ /ㅂ,ㄱ/+ㄹ ⇒ [ㅁ,ㅇ]+[ㄴ]',
      examples: ['밥맛 [밤맛]', '앞마당 [암마당]', '꽃만 [꼰만]', '국물 [궁물]', '한국말 [한궁말]', '종로 [종노]', '대통령 [대통녕]', '독립문 [동닙문]', '국립 [궁닙]', '박람회 [방남회]', '식료품 [싱뇨품]']
    },
    {
      title: '5. Liquidization (유음화)',
      formula: '/ㄴ/ + /ㄹ/ or /ㄹ/ + /ㄴ/ ⇒ [ㄹ][ㄹ]',
      examples: ['진리 [질리]', '연락 [열락]', '신라 [실라]', '신림동 [실림동]', '편리 [펼리]']
    }
  ],
  ko: [
    {
      title: '1. 기본 연음 법칙',
      formula: '받침 + 모음(ㅇ) ⇒ 받침이 뒤 음절 첫소리로 연음 (겹받침은 뒤 자음 이동)',
      examples: ['집이 [지비]', '받으세요 [바드세요]', '깎아 [까까]', '앉아도 [안자도]', '읽으세요 [일그세요]', '값이 [갑씨]', '짧은 [짤븐]', '앞에 [아페]']
    },
    {
      title: '2. 경음화 (심화 1)',
      formula: '/ㅂ, ㄷ, ㄱ/ + /ㅂ, ㄷ, ㅈ, ㅅ, ㄱ/ ⇒ [ㅃ, ㄸ, ㅉ, ㅆ, ㄲ]',
      examples: ['잡지 [잡찌]', '입국 [입꾹]', '답장 [답짱]', '엽서 [엽써]', '믿다 [믿따]', '몇시 [멷씨]', '식당 [식땅]', '학생 [학쌩]', '맥주 [맥쭈]', '떡국 [떡꾹]']
    },
    {
      title: '3. 구개음화 (심화 2)',
      formula: '/ㄷ/ + 이 ⇒ [지] ｜ /ㅌ/ + 이 ⇒ [치]',
      examples: ['맏이 [마지]', '미닫이 [미다지]', '해돋이 [해도지]', '굳이 [구지]', '여닫이 [여다지]', '같이 [가치]', '끝이 [끄치]', '밭이 [바치]', '햇볕이 [핻뼈치]', '낱낱이 [난나치]']
    },
    {
      title: '4. 비음화 (심화 3-1~5)',
      formula: '/ㅂ,ㄷ,ㄱ/+/ㅁ,ㄴ/ ⇒ [ㅁ,ㄴ,ㅇ] ｜ /ㅁ,ㅇ/+ㄹ ⇒ [ㄴ] ｜ /ㅂ,ㄱ/+ㄹ ⇒ [ㅁ,ㅇ]+[ㄴ]',
      examples: ['밥맛 [밤맛]', '앞마당 [암마당]', '-입니다 [-임니다]', '꽃만 [꼰만]', '국물 [궁물]', '백년 [뱅년]', '음력 [음녁]', '종로 [종노]', '대통령 [대통녕]', '독립문 [동닙문]', '국립 [궁닙]', '식료품 [싱뇨품]', '격려 [경녀]']
    },
    {
      title: '5. 유음화 (심화 3-6)',
      formula: '/ㄴ/ + /ㄹ/, /ㄹ/ + /ㄴ/ ⇒ [ㄹ][ㄹ]',
      examples: ['진리 [질리]', '연락 [열락]', '신라 [실라]', '신림동 [실림동]', '편리 [펼리]']
    }
  ]
};

const RULE_QUESTIONS = [
  // ⓵ 連音規則
  { rule: 'liaison', word: '한국어', pron: '한구거', rom: 'hangugeo',
    meaning: { zh: '韓語', en: 'Korean language', ko: '한국어' },
    note: { zh: '收尾音 ㄱ 遇到母音 ㅇ，連音變成 거', en: 'Final ㄱ links to ㅇ → 거', ko: '받침 ㄱ + 모음 ㅇ → 거' } },
  { rule: 'liaison', word: '집이', pron: '지비', rom: 'jibi',
    meaning: { zh: '家（主格）', en: 'House (subject)', ko: '집이' },
    note: { zh: '收尾音 ㅂ 連到助詞 이 → 비', en: 'Final ㅂ links to 이 → 비', ko: '받침 ㅂ + 이 → 비' } },
  { rule: 'liaison', word: '받으세요', pron: '바드세요', rom: 'badeuseyo',
    meaning: { zh: '請收下／請接聽', en: 'Please receive', ko: '받으세요' },
    note: { zh: '收尾音 ㄷ 連到母音 으 → 드', en: 'Final ㄷ links to 으 → 드', ko: '받침 ㄷ + 으 → 드' } },
  { rule: 'liaison', word: '깎아', pron: '까까', rom: 'kkakka',
    meaning: { zh: '削、算便宜', en: 'Peel / discount', ko: '깎아' },
    note: { zh: '雙子音收尾 ㄲ 直接連到 아 → 까', en: 'Final ㄲ links to 아 → 까', ko: '받침 ㄲ + 아 → 까' } },
  { rule: 'liaison', word: '앉아도', pron: '안자도', rom: 'anjado',
    meaning: { zh: '坐著也可以', en: 'Even if sitting', ko: '앉아도' },
    note: { zh: '雙收尾音 ㄵ，ㄴ 留原位、ㅈ 連音 → 자', en: 'ㄵ splits: ㄴ stays, ㅈ links → 자', ko: '겹받침 ㄵ: ㄴ 남고 ㅈ 연음 → 자' } },
  { rule: 'liaison', word: '읽으세요', pron: '일그세요', rom: 'ilgeuseyo',
    meaning: { zh: '請唸／請讀', en: 'Please read', ko: '읽으세요' },
    note: { zh: '雙收尾音 ㄺ，ㄹ 留原位、ㄱ 連音 → 그', en: 'ㄺ splits: ㄹ stays, ㄱ links → 그', ko: '겹받침 ㄺ: ㄹ 남고 ㄱ 연음 → 그' } },
  { rule: 'liaison', word: '값이', pron: '갑씨', rom: 'gapssi',
    meaning: { zh: '價格（主格）', en: 'Price (subject)', ko: '값이' },
    note: { zh: '雙收尾音 ㅄ，ㅂ 留原位、ㅅ 連音緊音化 → 씨', en: 'ㅄ splits: ㅂ stays, ㅅ links as ㅆ → 씨', ko: '겹받침 ㅄ: ㅂ 남고 ㅅ 연음·경음화 → 씨' } },
  { rule: 'liaison', word: '짧은', pron: '짤븐', rom: 'jjalbeun',
    meaning: { zh: '短的', en: 'Short', ko: '짧은' },
    note: { zh: '雙收尾音 ㄼ，ㄹ 留原位、ㅂ 連音 → 븐', en: 'ㄼ splits: ㄹ stays, ㅂ links → 븐', ko: '겹받침 ㄼ: ㄹ 남고 ㅂ 연음 → 븐' } },
  { rule: 'liaison', word: '앞에', pron: '아페', rom: 'ape',
    meaning: { zh: '在前面', en: 'In front', ko: '앞에' },
    note: { zh: '收尾音 ㅍ 連到母音 에 → 페', en: 'Final ㅍ links to 에 → 페', ko: '받침 ㅍ + 에 → 페' } },
  { rule: 'liaison', word: '음악', pron: '으막', rom: 'eumak',
    meaning: { zh: '音樂', en: 'Music', ko: '음악' },
    note: { zh: '收尾音 ㅁ 遇到母音 ㅇ，連音變成 막', en: 'Final ㅁ links to ㅇ → 막', ko: '받침 ㅁ + ㅇ → 막' } },

  // ⓶ 硬音、緊音化
  { rule: 'tensification', word: '잡지', pron: '잡찌', rom: 'japjji',
    meaning: { zh: '雜誌', en: 'Magazine', ko: '잡지' },
    note: { zh: '/ㅂ/ + ㅈ ⇒ ㅉ（잡찌）', en: '/ㅂ/ + ㅈ → ㅉ (잡찌)', ko: '/ㅂ/ + ㅈ → ㅉ (잡찌)' } },
  { rule: 'tensification', word: '입국', pron: '입꾹', rom: 'ipkkuk',
    meaning: { zh: '入境', en: 'Immigration / Entry', ko: '입국' },
    note: { zh: '/ㅂ/ + ㄱ ⇒ ㄲ（입꾹）', en: '/ㅂ/ + ㄱ → ㄲ (입꾹)', ko: '/ㅂ/ + ㄱ → ㄲ (입꾹)' } },
  { rule: 'tensification', word: '답장', pron: '답짱', rom: 'dapjjang',
    meaning: { zh: '回信、回覆', en: 'Reply', ko: '답장' },
    note: { zh: '/ㅂ/ + ㅈ ⇒ ㅉ（답짱）', en: '/ㅂ/ + ㅈ → ㅉ (답짱)', ko: '/ㅂ/ + ㅈ → ㅉ (답짱)' } },
  { rule: 'tensification', word: '엽서', pron: '엽써', rom: 'yeopsseo',
    meaning: { zh: '明信片', en: 'Postcard', ko: '엽서' },
    note: { zh: '/ㅂ/ + ㅅ ⇒ ㅆ（엽써）', en: '/ㅂ/ + ㅅ → ㅆ (엽써)', ko: '/ㅂ/ + ㅅ → ㅆ (엽써)' } },
  { rule: 'tensification', word: '십분', pron: '십뿐', rom: 'sipppun',
    meaning: { zh: '十分鐘', en: '10 minutes', ko: '십분' },
    note: { zh: '/ㅂ/ + ㅂ ⇒ ㅃ（십뿐）', en: '/ㅂ/ + ㅂ → ㅃ (십뿐)', ko: '/ㅂ/ + ㅂ → ㅃ (십뿐)' } },
  { rule: 'tensification', word: '믿다', pron: '믿따', rom: 'mitta',
    meaning: { zh: '相信', en: 'To believe', ko: '믿다' },
    note: { zh: '/ㄷ/ + ㄷ ⇒ ㄸ（믿따）', en: '/ㄷ/ + ㄷ → ㄸ (믿따)', ko: '/ㄷ/ + ㄷ → ㄸ (믿따)' } },
  { rule: 'tensification', word: '듣고', pron: '듣꼬', rom: 'deutkko',
    meaning: { zh: '聽了之後', en: 'Listen and...', ko: '듣고' },
    note: { zh: '/ㄷ/ + ㄱ ⇒ ㄲ（듣꼬）', en: '/ㄷ/ + ㄱ → ㄲ (듣꼬)', ko: '/ㄷ/ + ㄱ → ㄲ (듣꼬)' } },
  { rule: 'tensification', word: '걷자', pron: '걷짜', rom: 'geotjja',
    meaning: { zh: '走路吧', en: "Let's walk", ko: '걷자' },
    note: { zh: '/ㄷ/ + ㅈ ⇒ ㅉ（걷짜）', en: '/ㄷ/ + ㅈ → ㅉ (걷짜)', ko: '/ㄷ/ + ㅈ → ㅉ (걷짜)' } },
  { rule: 'tensification', word: '몇시', pron: '멷씨', rom: 'myeotssi',
    meaning: { zh: '幾點', en: 'What time', ko: '몇시' },
    note: { zh: 'ㅊ 代表音 /ㄷ/ + ㅅ ⇒ ㅆ（멷씨）', en: '/ㄷ/ + ㅅ → ㅆ (멷씨)', ko: 'ㅊ 대표음 /ㄷ/ + ㅅ → ㅆ (멷씨)' } },
  { rule: 'tensification', word: '곧장', pron: '곧짱', rom: 'gotjjang',
    meaning: { zh: '直接、筆直', en: 'Straight / Directly', ko: '곧장' },
    note: { zh: '/ㄷ/ + ㅈ ⇒ ㅉ（곧짱）', en: '/ㄷ/ + ㅈ → ㅉ (곧짱)', ko: '/ㄷ/ + ㅈ → ㅉ (곧짱)' } },
  { rule: 'tensification', word: '식당', pron: '식땅', rom: 'sikttang',
    meaning: { zh: '餐廳', en: 'Restaurant', ko: '식당' },
    note: { zh: '/ㄱ/ + ㄷ ⇒ ㄸ（식땅）', en: '/ㄱ/ + ㄷ → ㄸ (식땅)', ko: '/ㄱ/ + ㄷ → ㄸ (식땅)' } },
  { rule: 'tensification', word: '학생', pron: '학쌩', rom: 'hakssaeng',
    meaning: { zh: '學生', en: 'Student', ko: '학생' },
    note: { zh: '/ㄱ/ + ㅅ ⇒ ㅆ（학쌩）', en: '/ㄱ/ + ㅅ → ㅆ (학쌩)', ko: '/ㄱ/ + ㅅ → ㅆ (학쌩)' } },
  { rule: 'tensification', word: '학교', pron: '학꾜', rom: 'hakkyo',
    meaning: { zh: '學校', en: 'School', ko: '학교' },
    note: { zh: '/ㄱ/ + ㄱ ⇒ ㄲ（학꾜）', en: '/ㄱ/ + ㄱ → ㄲ (학꾜)', ko: '/ㄱ/ + ㄱ → ㄲ (학꾜)' } },
  { rule: 'tensification', word: '맥주', pron: '맥쭈', rom: 'maekjju',
    meaning: { zh: '啤酒', en: 'Beer', ko: '맥주' },
    note: { zh: '/ㄱ/ + ㅈ ⇒ ㅉ（맥쭈）', en: '/ㄱ/ + ㅈ → ㅉ (맥쭈)', ko: '/ㄱ/ + ㅈ → ㅉ (맥쭈)' } },
  { rule: 'tensification', word: '떡국', pron: '떡꾹', rom: 'tteokkuk',
    meaning: { zh: '年糕湯', en: 'Rice cake soup', ko: '떡국' },
    note: { zh: '/ㄱ/ + ㄱ ⇒ ㄲ（떡꾹）', en: '/ㄱ/ + ㄱ → ㄲ (떡꾹)', ko: '/ㄱ/ + ㄱ → ㄲ (떡꾹)' } },

  // ⓷ 氣音、激音化
  { rule: 'aspiration', word: '축하', pron: '추카', rom: 'chuka',
    meaning: { zh: '祝賀', en: 'Congratulations', ko: '축하' },
    note: { zh: '收尾音 ㄱ + ㅎ ⇒ ㅋ（추카）', en: 'ㄱ + ㅎ → ㅋ (추카)', ko: 'ㄱ + ㅎ → ㅋ (추카)' } },
  { rule: 'aspiration', word: '입학', pron: '이팍', rom: 'ipak',
    meaning: { zh: '入學', en: 'Admission', ko: '입학' },
    note: { zh: '收尾音 ㅂ + ㅎ ⇒ ㅍ（이팍）', en: 'ㅂ + ㅎ → ㅍ (이팍)', ko: 'ㅂ + ㅎ → ㅍ (이팍)' } },
  { rule: 'aspiration', word: '좋다', pron: '조타', rom: 'jota',
    meaning: { zh: '好', en: 'Good', ko: '좋다' },
    note: { zh: '收尾音 ㅎ + ㄷ ⇒ ㅌ（조타）', en: 'ㅎ + ㄷ → ㅌ (조타)', ko: 'ㅎ + ㄷ → ㅌ (조타)' } },
  { rule: 'aspiration', word: '백화점', pron: '배콰점', rom: 'baekwajeom',
    meaning: { zh: '百貨公司', en: 'Department store', ko: '백화점' },
    note: { zh: '收尾音 ㄱ + ㅎ ⇒ ㅋ（배콰점）', en: 'ㄱ + ㅎ → ㅋ (배콰점)', ko: 'ㄱ + ㅎ → ㅋ (배콰점)' } },
  { rule: 'aspiration', word: '많다', pron: '만타', rom: 'manta',
    meaning: { zh: '多', en: 'Many / Much', ko: '많다' },
    note: { zh: '雙收尾音 ㄶ 的 ㅎ + ㄷ ⇒ ㅌ（만타）', en: 'ㅎ(ㄶ) + ㄷ → ㅌ (만타)', ko: 'ㄶ의 ㅎ + ㄷ → ㅌ (만타)' } },
  { rule: 'aspiration', word: '어떻게', pron: '어떠케', rom: 'eotteoke',
    meaning: { zh: '怎麼辦', en: 'How', ko: '어떻게' },
    note: { zh: '收尾音 ㅎ + ㄱ ⇒ ㅋ（어떠케）', en: 'ㅎ + ㄱ → ㅋ (어떠케)', ko: 'ㅎ + ㄱ → ㅋ (어떠케)' } },

  // ⓸ 顎音化、口蓋音化
  { rule: 'palatalization', word: '맏이', pron: '마지', rom: 'maji',
    meaning: { zh: '長子／長女', en: 'Eldest child', ko: '맏이' },
    note: { zh: '/ㄷ/ + 이 ⇒ [지]（마지）', en: '/ㄷ/ + 이 → [지]', ko: '/ㄷ/ + 이 → [지]' } },
  { rule: 'palatalization', word: '미닫이', pron: '미다지', rom: 'midaji',
    meaning: { zh: '拉門', en: 'Sliding door', ko: '미닫이' },
    note: { zh: '/ㄷ/ + 이 ⇒ [지]（미다지）', en: '/ㄷ/ + 이 → [지]', ko: '/ㄷ/ + 이 → [지]' } },
  { rule: 'palatalization', word: '해돋이', pron: '해도지', rom: 'haedoji',
    meaning: { zh: '日出', en: 'Sunrise', ko: '해돋이' },
    note: { zh: '/ㄷ/ + 이 ⇒ [지]（해도지）', en: '/ㄷ/ + 이 → [지]', ko: '/ㄷ/ + 이 → [지]' } },
  { rule: 'palatalization', word: '굳이', pron: '구지', rom: 'guji',
    meaning: { zh: '偏偏、特意', en: 'Intentionally', ko: '굳이' },
    note: { zh: '/ㄷ/ + 이 ⇒ [지]（구지）', en: '/ㄷ/ + 이 → [지]', ko: '/ㄷ/ + 이 → [지]' } },
  { rule: 'palatalization', word: '여닫이', pron: '여다지', rom: 'yeodaji',
    meaning: { zh: '開合門', en: 'Hinged door', ko: '여닫이' },
    note: { zh: '/ㄷ/ + 이 ⇒ [지]（여다지）', en: '/ㄷ/ + 이 → [지]', ko: '/ㄷ/ + 이 → [지]' } },
  { rule: 'palatalization', word: '같이', pron: '가치', rom: 'gachi',
    meaning: { zh: '一起', en: 'Together', ko: '같이' },
    note: { zh: '/ㅌ/ + 이 ⇒ [치]（가치）', en: '/ㅌ/ + 이 → [치]', ko: '/ㅌ/ + 이 → [치]' } },
  { rule: 'palatalization', word: '끝이', pron: '끄치', rom: 'kkeuchi',
    meaning: { zh: '結尾（主格）', en: 'End (subject)', ko: '끝이' },
    note: { zh: '/ㅌ/ + 이 ⇒ [치]（끄치）', en: '/ㅌ/ + 이 → [치]', ko: '/ㅌ/ + 이 → [치]' } },
  { rule: 'palatalization', word: '밭이', pron: '바치', rom: 'bachi',
    meaning: { zh: '田地（主格）', en: 'Field (subject)', ko: '밭이' },
    note: { zh: '/ㅌ/ + 이 ⇒ [치]（바치）', en: '/ㅌ/ + 이 → [치]', ko: '/ㅌ/ + 이 → [치]' } },
  { rule: 'palatalization', word: '햇볕이', pron: '핻뼈치', rom: 'haetppyeochi',
    meaning: { zh: '陽光（主格）', en: 'Sunlight (subject)', ko: '햇볕이' },
    note: { zh: '/ㅌ/ + 이 ⇒ [치]（핻뼈치 / 해뼈치）', en: '/ㅌ/ + 이 → [치]', ko: '/ㅌ/ + 이 → [치]' } },
  { rule: 'palatalization', word: '낱낱이', pron: '난나치', rom: 'nannachi',
    meaning: { zh: '逐一、詳細地', en: 'One by one / Thoroughly', ko: '낱낱이' },
    note: { zh: '前鼻音化(난) + 後口蓋音化(치) ⇒ 난나치', en: 'Nasalization + /ㅌ/+이 → 난나치', ko: '비음화(난) + 구개음화(치) → 난나치' } },

  // ⓹ 流音化、同化
  { rule: 'liquidization', word: '진리', pron: '질리', rom: 'jilli',
    meaning: { zh: '真理', en: 'Truth', ko: '진리' },
    note: { zh: '/ㄴ/ + /ㄹ/ ⇒ [ㄹ][ㄹ]（질리）', en: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]', ko: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]' } },
  { rule: 'liquidization', word: '연락', pron: '열락', rom: 'yeollak',
    meaning: { zh: '聯絡', en: 'Contact', ko: '연락' },
    note: { zh: '/ㄴ/ + /ㄹ/ ⇒ [ㄹ][ㄹ]（열락）', en: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]', ko: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]' } },
  { rule: 'liquidization', word: '신라', pron: '실라', rom: 'silla',
    meaning: { zh: '新羅', en: 'Silla', ko: '신라' },
    note: { zh: '/ㄴ/ + /ㄹ/ ⇒ [ㄹ][ㄹ]（실라）', en: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]', ko: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]' } },
  { rule: 'liquidization', word: '신림동', pron: '실림동', rom: 'sillimdong',
    meaning: { zh: '新林洞', en: 'Sillim-dong', ko: '신림동' },
    note: { zh: '/ㄴ/ + /ㄹ/ ⇒ [ㄹ][ㄹ]（실림동）', en: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]', ko: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]' } },
  { rule: 'liquidization', word: '편리', pron: '펼리', rom: 'pyeolli',
    meaning: { zh: '便利', en: 'Convenient', ko: '편리' },
    note: { zh: '/ㄴ/ + /ㄹ/ ⇒ [ㄹ][ㄹ]（펼리）', en: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]', ko: '/ㄴ/ + /ㄹ/ → [ㄹ][ㄹ]' } },
  { rule: 'liquidization', word: '설날', pron: '설랄', rom: 'seollal',
    meaning: { zh: '春節、過年', en: 'Lunar New Year', ko: '설날' },
    note: { zh: '/ㄹ/ + /ㄴ/ ⇒ [ㄹ][ㄹ]（설랄）', en: '/ㄹ/ + /ㄴ/ → [ㄹ][ㄹ]', ko: '/ㄹ/ + /ㄴ/ → [ㄹ][ㄹ]' } },

  // ⓺ 鼻音化
  { rule: 'nasalization', word: '밥맛', pron: '밤맛', rom: 'bammat',
    meaning: { zh: '胃口、飯味', en: 'Appetite', ko: '밥맛' },
    note: { zh: '/ㅂ/ + /ㅁ/ ⇒ [ㅁ]（밤맛）', en: '/ㅂ/ + /ㅁ/ → [ㅁ]', ko: '/ㅂ/ + /ㅁ/ → [ㅁ]' } },
  { rule: 'nasalization', word: '잡는', pron: '잠는', rom: 'jamneun',
    meaning: { zh: '抓住的', en: 'Catching', ko: '잡는' },
    note: { zh: '/ㅂ/ + /ㄴ/ ⇒ [ㅁ]（잠는）', en: '/ㅂ/ + /ㄴ/ → [ㅁ]', ko: '/ㅂ/ + /ㄴ/ → [ㅁ]' } },
  { rule: 'nasalization', word: '앞마당', pron: '암마당', rom: 'ammadang',
    meaning: { zh: '前院', en: 'Front yard', ko: '앞마당' },
    note: { zh: 'ㅍ 代表音 /ㅂ/ + /ㅁ/ ⇒ [ㅁ]（암마당）', en: '/ㅂ/ + /ㅁ/ → [ㅁ]', ko: 'ㅍ(/ㅂ/) + /ㅁ/ → [ㅁ]' } },
  { rule: 'nasalization', word: '입니다', pron: '임니다', rom: 'imnida',
    meaning: { zh: '是（敬語）', en: 'Is / Am / Are', ko: '입니다' },
    note: { zh: '/ㅂ/ + /ㄴ/ ⇒ [ㅁ]（임니다）', en: '/ㅂ/ + /ㄴ/ → [ㅁ]', ko: '/ㅂ/ + /ㄴ/ → [ㅁ]' } },
  { rule: 'nasalization', word: '낮마다', pron: '난마다', rom: 'nanmada',
    meaning: { zh: '每天白天', en: 'Every daytime', ko: '낮마다' },
    note: { zh: 'ㅈ 代表音 /ㄷ/ + /ㅁ/ ⇒ [ㄴ]（난마다）', en: '/ㄷ/ + /ㅁ/ → [ㄴ]', ko: 'ㅈ(/ㄷ/) + /ㅁ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '꽃만', pron: '꼰만', rom: 'kkonman',
    meaning: { zh: '只有花', en: 'Only flowers', ko: '꽃만' },
    note: { zh: 'ㅊ 代表音 /ㄷ/ + /ㅁ/ ⇒ [ㄴ]（꼰만）', en: '/ㄷ/ + /ㅁ/ → [ㄴ]', ko: 'ㅊ(/ㄷ/) + /ㅁ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '끝내', pron: '끈내', rom: 'kkeunnae',
    meaning: { zh: '終究、到底', en: 'In the end', ko: '끝내' },
    note: { zh: 'ㅌ 代表音 /ㄷ/ + /ㄴ/ ⇒ [ㄴ]（끈내）', en: '/ㄷ/ + /ㄴ/ → [ㄴ]', ko: 'ㅌ(/ㄷ/) + /ㄴ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '찾니', pron: '찬니', rom: 'channi',
    meaning: { zh: '在找嗎？', en: 'Are you looking for?', ko: '찾니' },
    note: { zh: '/ㄷ/ + /ㄴ/ ⇒ [ㄴ]（찬니）', en: '/ㄷ/ + /ㄴ/ → [ㄴ]', ko: '/ㄷ/ + /ㄴ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '국물', pron: '궁물', rom: 'gungmul',
    meaning: { zh: '湯汁', en: 'Broth / Soup', ko: '국물' },
    note: { zh: '/ㄱ/ + /ㅁ/ ⇒ [ㅇ]（궁물）', en: '/ㄱ/ + /ㅁ/ → [ㅇ]', ko: '/ㄱ/ + /ㅁ/ → [ㅇ]' } },
  { rule: 'nasalization', word: '한국말', pron: '한궁말', rom: 'hangungmal',
    meaning: { zh: '韓文、韓國話', en: 'Korean language', ko: '한국말' },
    note: { zh: '/ㄱ/ + /ㅁ/ ⇒ [ㅇ]（한궁말）', en: '/ㄱ/ + /ㅁ/ → [ㅇ]', ko: '/ㄱ/ + /ㅁ/ → [ㅇ]' } },
  { rule: 'nasalization', word: '백년', pron: '뱅년', rom: 'baengnyeon',
    meaning: { zh: '百年', en: '100 years', ko: '백년' },
    note: { zh: '/ㄱ/ + /ㄴ/ ⇒ [ㅇ]（뱅년）', en: '/ㄱ/ + /ㄴ/ → [ㅇ]', ko: '/ㄱ/ + /ㄴ/ → [ㅇ]' } },
  { rule: 'nasalization', word: '작년', pron: '장년', rom: 'jangnyeon',
    meaning: { zh: '去年', en: 'Last year', ko: '작년' },
    note: { zh: '/ㄱ/ + /ㄴ/ ⇒ [ㅇ]（장년）', en: '/ㄱ/ + /ㄴ/ → [ㅇ]', ko: '/ㄱ/ + /ㄴ/ → [ㅇ]' } },
  { rule: 'nasalization', word: '음력', pron: '음녁', rom: 'eumnyeok',
    meaning: { zh: '農曆', en: 'Lunar calendar', ko: '음력' },
    note: { zh: '/ㅁ/ + /ㄹ/ ⇒ [ㄴ]（음녁）', en: '/ㅁ/ + /ㄹ/ → [ㄴ]', ko: '/ㅁ/ + /ㄹ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '종로', pron: '종노', rom: 'jongno',
    meaning: { zh: '鐘路', en: 'Jongno', ko: '종로' },
    note: { zh: '/ㅇ/ + /ㄹ/ ⇒ [ㄴ]（종노）', en: '/ㅇ/ + /ㄹ/ → [ㄴ]', ko: '/ㅇ/ + /ㄹ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '대통령', pron: '대통녕', rom: 'daetongnyeong',
    meaning: { zh: '總統', en: 'President', ko: '대통령' },
    note: { zh: '/ㅇ/ + /ㄹ/ ⇒ [ㄴ]（대통녕）', en: '/ㅇ/ + /ㄹ/ → [ㄴ]', ko: '/ㅇ/ + /ㄹ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '강릉', pron: '강능', rom: 'gangneung',
    meaning: { zh: '江陵', en: 'Gangneung', ko: '강릉' },
    note: { zh: '/ㅇ/ + /ㄹ/ ⇒ [ㄴ]（강능）', en: '/ㅇ/ + /ㄹ/ → [ㄴ]', ko: '/ㅇ/ + /ㄹ/ → [ㄴ]' } },
  { rule: 'nasalization', word: '국립', pron: '궁닙', rom: 'gungnip',
    meaning: { zh: '國立', en: 'National', ko: '국립' },
    note: { zh: '/ㄱ/ + /ㄹ/ ⇒ [ㅇ]+[ㄴ]（궁닙）', en: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]', ko: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]' } },
  { rule: 'nasalization', word: '박람회', pron: '방남회', rom: 'bangnamhoe',
    meaning: { zh: '博覽會', en: 'Expo / Fair', ko: '박람회' },
    note: { zh: '/ㄱ/ + /ㄹ/ ⇒ [ㅇ]+[ㄴ]（방남회）', en: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]', ko: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]' } },
  { rule: 'nasalization', word: '식료품', pron: '싱뇨품', rom: 'singnyopum',
    meaning: { zh: '食品、雜貨', en: 'Groceries', ko: '식료품' },
    note: { zh: '/ㄱ/ + /ㄹ/ ⇒ [ㅇ]+[ㄴ]（싱뇨품）', en: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]', ko: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]' } },
  { rule: 'nasalization', word: '격려', pron: '경녀', rom: 'gyeongnyeo',
    meaning: { zh: '激勵、鼓勵', en: 'Encouragement', ko: '격려' },
    note: { zh: '/ㄱ/ + /ㄹ/ ⇒ [ㅇ]+[ㄴ]（경녀）', en: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]', ko: '/ㄱ/ + /ㄹ/ → [ㅇ]+[ㄴ]' } },

  // ⓻ ㅎ的脫落與弱化
  { rule: 'h_weakening', word: '좋아요', pron: '조아요', rom: 'joayo',
    meaning: { zh: '很好、喜歡', en: 'Good / Like', ko: '좋아요' },
    note: { zh: '收尾音 ㅎ 遇到母音 ㅇ，ㅎ 脫落 → 조아요', en: 'Final ㅎ drops before vowel', ko: '받침 ㅎ + 모음 → 탈락' } },
  { rule: 'h_weakening', word: '많아요', pron: '마나요', rom: 'manayo',
    meaning: { zh: '很多', en: 'Many / A lot', ko: '많아요' },
    note: { zh: '雙收尾音 ㄶ 的 ㅎ 脫落，ㄴ 連音 → 마나요', en: 'ㅎ drops, ㄴ links → 마나요', ko: 'ㄶ의 ㅎ 탈락 후 ㄴ 연음' } },
  { rule: 'h_weakening', word: '전화', pron: '저놔', rom: 'jeonwa',
    meaning: { zh: '電話', en: 'Phone', ko: '전화' },
    note: { zh: 'ㅎ 在有聲音 ㄴ 後弱化脫落 → 저놔', en: 'ㅎ weakens after ㄴ → 저놔', ko: '유성음 뒤 ㅎ 약화·탈락' } },
  { rule: 'h_weakening', word: '결혼', pron: '겨론', rom: 'gyeoron',
    meaning: { zh: '結婚', en: 'Marriage', ko: '결혼' },
    note: { zh: 'ㅎ 在 ㄹ 後弱化，ㄹ 連音 → 겨론', en: 'ㅎ weakens after ㄹ → 겨론', ko: '받침 ㄹ 뒤 ㅎ 약화' } },
  { rule: 'h_weakening', word: '은행', pron: '으냉', rom: 'eunaeng',
    meaning: { zh: '銀行', en: 'Bank', ko: '은행' },
    note: { zh: 'ㅎ 在 ㄴ 後弱化，ㄴ 連音 → 으냉', en: 'ㅎ weakens after ㄴ → 으냉', ko: '받침 ㄴ 뒤 ㅎ 약화' } },
  { rule: 'h_weakening', word: '괜찮아요', pron: '괜차나요', rom: 'gwaenchanayo',
    meaning: { zh: '沒關係', en: "It's okay", ko: '괜찮아요' },
    note: { zh: '雙收尾音 ㄶ 的 ㅎ 脫落，ㄴ 連音 → 괜차나요', en: 'ㅎ drops, ㄴ links → 괜차나요', ko: 'ㄶ의 ㅎ 탈락 후 ㄴ 연음' } }
];

// =====================================================
// 核心文法與助詞速查表（v15.11b：10 大文法卡）
// =====================================================
const GRAMMAR_GUIDE = {
  "zh": [
    {
      "title": "1. N와 / 과 같이・N하고 같이（和…一起・9課 p.164）",
      "formula": "無收尾音 + 와 같이 ｜ 有收尾音 + 과 같이 ｜ 口語通用 + 하고 같이（같이 固定唸 [가치]）｜ 一個人說 혼자（不加 같이）",
      "examples": [
        {
          "ex": "친구와 같이",
          "speak": "친구와 같이 점심을 먹어요."
        },
        {
          "ex": "부모님과 같이",
          "speak": "부모님과 같이 여행을 가요."
        },
        {
          "ex": "가족과 같이 [가족꽈 가치]",
          "speak": "가족과 같이 여행을 가요."
        },
        {
          "ex": "친구들하고 같이",
          "speak": "친구들하고 같이 바다에 갔어요."
        },
        {
          "ex": "혼자 가요",
          "speak": "혼자 가요."
        }
      ]
    },
    {
      "title": "2. N에게 / 한테 / 께 / 에 vs N에게서 / 한테서（給・向／從…那裡・9課 p.163）",
      "formula": "【給／向】人・動物 → 에게(書面) / 한테(口語) ｜ 長輩敬語 → 께 ｜ 植物・無生物 → 에 ‖ 【從…收到】來源 → 에게서(書面) / 한테서(口語)",
      "examples": [
        {
          "ex": "동생에게 전화해요",
          "speak": "동생에게 전화를 해요."
        },
        {
          "ex": "친구한테 줘요",
          "speak": "친구한테 선물을 줘요."
        },
        {
          "ex": "어머니께 전화해요",
          "speak": "어머니께 전화를 해요."
        },
        {
          "ex": "꽃에 물을 줘요 [꼬체]",
          "speak": "꽃에 물을 줘요."
        },
        {
          "ex": "고양이에게 생선을 줘요",
          "speak": "고양이에게 생선을 줘요."
        },
        {
          "ex": "친구에게서 편지를 받았어요",
          "speak": "친구에게서 편지를 받았어요."
        },
        {
          "ex": "친구한테서 선물을 받았어요",
          "speak": "친구한테서 생일 선물을 받았어요."
        }
      ]
    },
    {
      "title": "3. N부터 N까지（從 N 到 N・9課 p.162）",
      "formula": "[起點]부터 [終點]까지 ｜ 時(點)用固有詞（한/두/세/네…）｜ 分/日/月用漢字詞（⚠ 6월 = 유월、10월 = 시월）",
      "examples": [
        {
          "ex": "5시부터 6시 10분까지",
          "speak": "다섯 시부터 여섯 시 십 분까지 운동해요."
        },
        {
          "ex": "월요일부터 금요일까지",
          "speak": "월요일부터 금요일까지 공부해요."
        },
        {
          "ex": "5일부터 9일까지",
          "speak": "오 일부터 구 일까지 여행을 가요."
        },
        {
          "ex": "3월부터 6월까지 [유월]",
          "speak": "삼월부터 유월까지 한국어를 공부해요."
        },
        {
          "ex": "9시부터 4시까지 [네 시]",
          "speak": "아홉 시부터 네 시까지 해요."
        }
      ]
    },
    {
      "title": "4. 그래서（所以／因此・9課 p.161）",
      "formula": "[原因句]. 그래서 [結果句].（兩句時態各自依實際發生時間決定：現在或過去）",
      "examples": [
        {
          "ex": "배가 아파요. 그래서 약을 먹어요.",
          "speak": "배가 아파요. 그래서 약을 먹어요."
        },
        {
          "ex": "바빴어요. 그래서 안 갔어요.",
          "speak": "바빴어요. 그래서 안 갔어요."
        },
        {
          "ex": "길이 막혔어요. 그래서 늦었어요. [마켜써요]",
          "speak": "길이 많이 막혔어요. 그래서 학교에 늦었어요."
        }
      ]
    },
    {
      "title": "5. V-겠-（將會／意願・禮貌詢問・推測・8課 p.149）",
      "formula": "動詞詞幹 + -겠어요 / -겠습니다（不論有無收尾音皆直加）｜ 否定：안 V-겠어요 / V-지 않겠어요 [안케써요]",
      "examples": [
        {
          "ex": "열심히 공부하겠어요. [열씨미]",
          "speak": "열심히 공부하겠어요."
        },
        {
          "ex": "피우지 않겠어요. [안케써요]",
          "speak": "피우지 않겠어요."
        },
        {
          "ex": "무엇을 드시겠어요?",
          "speak": "무엇을 드시겠어요?"
        },
        {
          "ex": "비빔밥을 먹겠어요. [먹께써요]",
          "speak": "저는 비빔밥을 먹겠어요."
        },
        {
          "ex": "잘 모르겠어요.",
          "speak": "저도 잘 모르겠어요."
        }
      ]
    },
    {
      "title": "6. V/A-고 · N(이)고（然後／而且・7課 p.88–89）",
      "formula": "動／形詞幹直加 -고（時態只標在最後一個動詞）｜ 名詞有收尾音 -이고、無收尾音 -이고 / -고",
      "examples": [
        {
          "ex": "공부를 하고 식사를 했어요.",
          "speak": "공부를 하고 식사를 했어요."
        },
        {
          "ex": "신문을 읽고 음악을 들어요. [일꼬]",
          "speak": "신문을 읽고 음악을 들어요."
        },
        {
          "ex": "예쁘고 날씬해요.",
          "speak": "제인 씨는 예쁘고 날씬해요."
        },
        {
          "ex": "가수이고 영화배우예요.",
          "speak": "수지 씨는 가수이고 영화배우예요."
        },
        {
          "ex": "일본 사람이고 프랑스 사람이에요.",
          "speak": "요코 씨는 일본 사람이고 세실 씨는 프랑스 사람이에요."
        }
      ]
    },
    {
      "title": "7. 안 vs -지 않-（否定句・含 8과 形容詞用 안）",
      "formula": "8과 形容詞否定用 안（放在形容詞前；過去 안 -았/었어요）｜ 쓰다(苦) 兩者皆通 ｜ 其餘動／形多用 -지 않- ｜ 名詞用 이/가 아니에요·아닙니다",
      "examples": [
        {
          "ex": "안 매워요",
          "speak": "안 매워요."
        },
        {
          "ex": "안 좁아요 [안 조바요]",
          "speak": "안 좁아요."
        },
        {
          "ex": "안 더워요 / 안 추워요",
          "speak": "안 더워요. 안 추워요."
        },
        {
          "ex": "안 써요",
          "speak": "안 써요."
        },
        {
          "ex": "먹지 않아요",
          "speak": "사과를 먹지 않아요."
        },
        {
          "ex": "읽지 않았어요",
          "speak": "어제 신문을 읽지 않았어요."
        },
        {
          "ex": "학생이 아니에요",
          "speak": "학생이 아니에요."
        }
      ]
    },
    {
      "title": "8. 에 vs 에서 & 方位詞（3課 p.64–65・4課）",
      "formula": "靜態存在(있다/없다/살다)・移動目的地(가다/오다/다니다) → 에 ｜ 動態做動作 → 에서 ｜ 方位詞本身不變化",
      "examples": [
        {
          "ex": "집에 있어요 [지베 이써요]",
          "speak": "집에 있어요."
        },
        {
          "ex": "학교에 가요",
          "speak": "학교에 가요."
        },
        {
          "ex": "도서관에서 공부해요",
          "speak": "도서관에서 공부해요."
        },
        {
          "ex": "도서관 옆에 [여페]",
          "speak": "은행은 도서관 옆에 있어요."
        },
        {
          "ex": "교실 밖에 [바께]",
          "speak": "학생들이 교실 밖에 있어요."
        },
        {
          "ex": "병원하고 은행 사이에",
          "speak": "약국은 병원하고 은행 사이에 있어요."
        }
      ]
    },
    {
      "title": "9. N예요 / 이에요 & A/V-아/어요（6課 p.111–112）",
      "formula": "名詞有收尾音 → 이에요 / 無收尾音 → 예요 ｜ 動／形：하다→해요；陽母音 ㅏ/ㅗ→아요；其他→어요（可縮約）",
      "examples": [
        {
          "ex": "책이에요 [채기에요]",
          "speak": "책이에요."
        },
        {
          "ex": "지갑이에요 [지가비에요]",
          "speak": "지갑이에요."
        },
        {
          "ex": "모자예요",
          "speak": "모자예요."
        },
        {
          "ex": "학교예요 [학꾜예요]",
          "speak": "학교예요."
        }
      ]
    },
    {
      "title": "10. 兩套數字系統與量詞（6課 p.114–116・7～9課）",
      "formula": "漢字詞：년/월(6월=유월,10월=시월)/일/분/원/번/층/쪽/호선/인분 ｜ 固有詞：시/시간/개/명/분(位)/잔/그릇/병/권/장/대/마리/살",
      "examples": [
        {
          "ex": "한 시 / 네 시",
          "speak": "한 시, 네 시"
        },
        {
          "ex": "일곱 시 반 [일곱 씨 반]",
          "speak": "오후 일곱 시 반이에요."
        },
        {
          "ex": "일 인분 [이린분]",
          "speak": "된장찌개 일 인분 주세요."
        },
        {
          "ex": "커피 두 잔",
          "speak": "커피 두 잔 주세요."
        },
        {
          "ex": "유월 십오 일",
          "speak": "유월 십오 일이에요."
        },
        {
          "ex": "시월 삼 일",
          "speak": "시월 삼 일에 가요."
        }
      ]
    }
  ],
  "en": [
    {
      "title": "1. N와 / 과 같이 · N하고 같이 (Together with · Ch.9 p.164)",
      "formula": "No batchim + 와 같이 | Batchim + 과 같이 | Spoken (any) + 하고 같이 (같이 → [가치]) | Alone: 혼자",
      "examples": [
        {
          "ex": "친구와 같이",
          "speak": "친구와 같이 점심을 먹어요."
        },
        {
          "ex": "부모님과 같이",
          "speak": "부모님과 같이 여행을 가요."
        },
        {
          "ex": "가족과 같이 [가족꽈 가치]",
          "speak": "가족과 같이 여행을 가요."
        },
        {
          "ex": "친구들하고 같이",
          "speak": "친구들하고 같이 바다에 갔어요."
        },
        {
          "ex": "혼자 가요",
          "speak": "혼자 가요."
        }
      ]
    },
    {
      "title": "2. N에게 / 한테 / 께 / 에 vs N에게서 / 한테서 (To / From · Ch.9 p.163)",
      "formula": "[To] Person/Animal: 에게 (written) / 한테 (spoken) | Elders: 께 | Plants/Inanimate: 에 || [From] 에게서 / 한테서",
      "examples": [
        {
          "ex": "동생에게 전화해요",
          "speak": "동생에게 전화를 해요."
        },
        {
          "ex": "친구한테 줘요",
          "speak": "친구한테 선물을 줘요."
        },
        {
          "ex": "어머니께 전화해요",
          "speak": "어머니께 전화를 해요."
        },
        {
          "ex": "꽃에 물을 줘요 [꼬체]",
          "speak": "꽃에 물을 줘요."
        },
        {
          "ex": "고양이에게 생선을 줘요",
          "speak": "고양이에게 생선을 줘요."
        },
        {
          "ex": "친구에게서 편지를 받았어요",
          "speak": "친구에게서 편지를 받았어요."
        },
        {
          "ex": "친구한테서 선물을 받았어요",
          "speak": "친구한테서 생일 선물을 받았어요."
        }
      ]
    },
    {
      "title": "3. N부터 N까지 (From N to N · Ch.9 p.162)",
      "formula": "[Start]부터 [End]까지 | Hours (시): Native | Minutes/Dates/Months: Sino (⚠ 6월 = 유월, 10월 = 시월)",
      "examples": [
        {
          "ex": "5시부터 6시 10분까지",
          "speak": "다섯 시부터 여섯 시 십 분까지 운동해요."
        },
        {
          "ex": "월요일부터 금요일까지",
          "speak": "월요일부터 금요일까지 공부해요."
        },
        {
          "ex": "5일부터 9일까지",
          "speak": "오 일부터 구 일까지 여행을 가요."
        },
        {
          "ex": "3월부터 6월까지 [유월]",
          "speak": "삼월부터 유월까지 한국어를 공부해요."
        },
        {
          "ex": "9시부터 4시까지 [네 시]",
          "speak": "아홉 시부터 네 시까지 해요."
        }
      ]
    },
    {
      "title": "4. 그래서 (So / Therefore · Ch.9 p.161)",
      "formula": "[Reason]. 그래서 [Result]. (Each clause uses its own actual tense: present or past)",
      "examples": [
        {
          "ex": "배가 아파요. 그래서 약을 먹어요.",
          "speak": "배가 아파요. 그래서 약을 먹어요."
        },
        {
          "ex": "바빴어요. 그래서 안 갔어요.",
          "speak": "바빴어요. 그래서 안 갔어요."
        },
        {
          "ex": "길이 막혔어요. 그래서 늦었어요.",
          "speak": "길이 많이 막혔어요. 그래서 학교에 늦었어요."
        }
      ]
    },
    {
      "title": "5. V-겠- (Will / Willingness · Polite Request · Guess · Ch.8 p.149)",
      "formula": "Verb stem + -겠어요 / -겠습니다 | Neg.: 안 V-겠어요 / V-지 않겠어요 [안케써요]",
      "examples": [
        {
          "ex": "열심히 공부하겠어요.",
          "speak": "열심히 공부하겠어요."
        },
        {
          "ex": "피우지 않겠어요. [안케써요]",
          "speak": "피우지 않겠어요."
        },
        {
          "ex": "무엇을 드시겠어요?",
          "speak": "무엇을 드시겠어요?"
        },
        {
          "ex": "비빔밥을 먹겠어요. [먹께써요]",
          "speak": "저는 비빔밥을 먹겠어요."
        },
        {
          "ex": "잘 모르겠어요.",
          "speak": "저도 잘 모르겠어요."
        }
      ]
    },
    {
      "title": "6. V/A-고 · N(이)고 (And / And then · Ch.7 p.88–89)",
      "formula": "V/A stem + -고 (tense goes only on the final verb) | Noun w/ batchim -이고, w/o -이고/-고",
      "examples": [
        {
          "ex": "공부를 하고 식사를 했어요.",
          "speak": "공부를 하고 식사를 했어요."
        },
        {
          "ex": "신문을 읽고 음악을 들어요. [일꼬]",
          "speak": "신문을 읽고 음악을 들어요."
        },
        {
          "ex": "예쁘고 날씬해요.",
          "speak": "제인 씨는 예쁘고 날씬해요."
        },
        {
          "ex": "가수이고 영화배우예요.",
          "speak": "수지 씨는 가수이고 영화배우예요."
        },
        {
          "ex": "일본 사람이고 프랑스 사람이에요.",
          "speak": "요코 씨는 일본 사람이고 세실 씨는 프랑스 사람이에요."
        }
      ]
    },
    {
      "title": "7. 안 vs -지 않- (Negation · Ch.8 Adj. uses 안)",
      "formula": "Ch.8 adjectives use 안 + adj. (쓰다 accepts both) | Others typically use -지 않- | Nouns: 이/가 아니에요·아닙니다",
      "examples": [
        {
          "ex": "안 매워요",
          "speak": "안 매워요."
        },
        {
          "ex": "안 좁아요 [안 조바요]",
          "speak": "안 좁아요."
        },
        {
          "ex": "안 더워요 / 안 추워요",
          "speak": "안 더워요. 안 추워요."
        },
        {
          "ex": "안 써요",
          "speak": "안 써요."
        },
        {
          "ex": "먹지 않아요",
          "speak": "사과를 먹지 않아요."
        },
        {
          "ex": "읽지 않았어요",
          "speak": "어제 신문을 읽지 않았어요."
        },
        {
          "ex": "학생이 아니에요",
          "speak": "학생이 아니에요."
        }
      ]
    },
    {
      "title": "8. 에 vs 에서 & Position Words (Ch.3 p.64–65 · Ch.4)",
      "formula": "Static existence / Destination → 에 | Action location → 에서 | Position nouns do not conjugate",
      "examples": [
        {
          "ex": "집에 있어요 [지베 이써요]",
          "speak": "집에 있어요."
        },
        {
          "ex": "학교에 가요",
          "speak": "학교에 가요."
        },
        {
          "ex": "도서관에서 공부해요",
          "speak": "도서관에서 공부해요."
        },
        {
          "ex": "도서관 옆에 [여페]",
          "speak": "은행은 도서관 옆에 있어요."
        },
        {
          "ex": "교실 밖에 [바께]",
          "speak": "학생들이 교실 밖에 있어요."
        },
        {
          "ex": "병원하고 은행 사이에",
          "speak": "약국은 병원하고 은행 사이에 있어요."
        }
      ]
    },
    {
      "title": "9. N예요 / 이에요 & A/V-아/어요 (Ch.6 p.111–112)",
      "formula": "Noun batchim → 이에요 / no batchim → 예요 | V/A: 하다→해요; ㅏ/ㅗ→아요; others→어요",
      "examples": [
        {
          "ex": "책이에요 [채기에요]",
          "speak": "책이에요."
        },
        {
          "ex": "지갑이에요 [지가비에요]",
          "speak": "지갑이에요."
        },
        {
          "ex": "모자예요",
          "speak": "모자예요."
        },
        {
          "ex": "학교예요 [학꾜예요]",
          "speak": "학교예요."
        }
      ]
    },
    {
      "title": "10. Sino vs Native Numbers & Counters (Ch.6–9)",
      "formula": "Sino: 년/월(6월=유월,10월=시월)/일/분/원/번/층/쪽/호선/인분 | Native: 시/시간/개/명/분(hon.)/잔/그릇/병/권/장/대/마리/살",
      "examples": [
        {
          "ex": "한 시 / 네 시",
          "speak": "한 시, 네 시"
        },
        {
          "ex": "일곱 시 반",
          "speak": "오후 일곱 시 반이에요."
        },
        {
          "ex": "일 인분 [이린분]",
          "speak": "된장찌개 일 인분 주세요."
        },
        {
          "ex": "커피 두 잔",
          "speak": "커피 두 잔 주세요."
        },
        {
          "ex": "유월 십오 일",
          "speak": "유월 십오 일이에요."
        },
        {
          "ex": "시월 삼 일",
          "speak": "시월 삼 일에 가요."
        }
      ]
    }
  ],
  "ko": [
    {
      "title": "1. N와 / 과 같이 · N하고 같이 (9과 p.164)",
      "formula": "받침 없음 + 와 같이 | 받침 있음 + 과 같이 | 구어 공통 + 하고 같이 (같이 [가치]) | 혼자서는 혼자",
      "examples": [
        {
          "ex": "친구와 같이",
          "speak": "친구와 같이 점심을 먹어요."
        },
        {
          "ex": "부모님과 같이",
          "speak": "부모님과 같이 여행을 가요."
        },
        {
          "ex": "가족과 같이 [가족꽈 가치]",
          "speak": "가족과 같이 여행을 가요."
        },
        {
          "ex": "친구들하고 같이",
          "speak": "친구들하고 같이 바다에 갔어요."
        },
        {
          "ex": "혼자 가요",
          "speak": "혼자 가요."
        }
      ]
    },
    {
      "title": "2. N에게 / 한테 / 께 / 에 vs N에게서 / 한테서 (9과 p.163)",
      "formula": "[대상] 사람·동물 에게/한테 | 어른 께 | 식물·무생물 에 || [출처] 에게서 / 한테서",
      "examples": [
        {
          "ex": "동생에게 전화해요",
          "speak": "동생에게 전화를 해요."
        },
        {
          "ex": "친구한테 줘요",
          "speak": "친구한테 선물을 줘요."
        },
        {
          "ex": "어머니께 전화해요",
          "speak": "어머니께 전화를 해요."
        },
        {
          "ex": "꽃에 물을 줘요 [꼬체]",
          "speak": "꽃에 물을 줘요."
        },
        {
          "ex": "고양이에게 생선을 줘요",
          "speak": "고양이에게 생선을 줘요."
        },
        {
          "ex": "친구에게서 편지를 받았어요",
          "speak": "친구에게서 편지를 받았어요."
        },
        {
          "ex": "친구한테서 선물을 받았어요",
          "speak": "친구한테서 생일 선물을 받았어요."
        }
      ]
    },
    {
      "title": "3. N부터 N까지 (9과 p.162)",
      "formula": "[시작]부터 [끝]까지 | 시: 고유어 | 분·일·월: 한자어 (⚠ 6월 = 유월, 10월 = 시월)",
      "examples": [
        {
          "ex": "5시부터 6시 10분까지",
          "speak": "다섯 시부터 여섯 시 십 분까지 운동해요."
        },
        {
          "ex": "월요일부터 금요일까지",
          "speak": "월요일부터 금요일까지 공부해요."
        },
        {
          "ex": "5일부터 9일까지",
          "speak": "오 일부터 구 일까지 여행을 가요."
        },
        {
          "ex": "3월부터 6월까지 [유월]",
          "speak": "삼월부터 유월까지 한국어를 공부해요."
        },
        {
          "ex": "9시부터 4시까지 [네 시]",
          "speak": "아홉 시부터 네 시까지 해요."
        }
      ]
    },
    {
      "title": "4. 그래서 (원인 → 결과 · 9과 p.161)",
      "formula": "[원인]. 그래서 [결과]. (각 문장 시제는 실제 시간에 맞춤)",
      "examples": [
        {
          "ex": "배가 아파요. 그래서 약을 먹어요.",
          "speak": "배가 아파요. 그래서 약을 먹어요."
        },
        {
          "ex": "바빴어요. 그래서 안 갔어요.",
          "speak": "바빴어요. 그래서 안 갔어요."
        },
        {
          "ex": "길이 막혔어요. 그래서 늦었어요.",
          "speak": "길이 많이 막혔어요. 그래서 학교에 늦었어요."
        }
      ]
    },
    {
      "title": "5. V-겠- (의지·요청·추측 · 8과 p.149)",
      "formula": "동사 어간 + -겠어요 / -겠습니다 | 부정: 안 V-겠어요 / V-지 않겠어요 [안케써요]",
      "examples": [
        {
          "ex": "열심히 공부하겠어요.",
          "speak": "열심히 공부하겠어요."
        },
        {
          "ex": "피우지 않겠어요. [안케써요]",
          "speak": "피우지 않겠어요."
        },
        {
          "ex": "무엇을 드시겠어요?",
          "speak": "무엇을 드시겠어요?"
        },
        {
          "ex": "비빔밥을 먹겠어요. [먹께써요]",
          "speak": "저는 비빔밥을 먹겠어요."
        },
        {
          "ex": "잘 모르겠어요.",
          "speak": "저도 잘 모르겠어요."
        }
      ]
    },
    {
      "title": "6. V/A-고 · N(이)고 (7과 p.88–89)",
      "formula": "동·형 어간 + -고 (시제는 마지막 동사에만) | 명사 받침 있음 -이고 / 없음 -이고·-고",
      "examples": [
        {
          "ex": "공부를 하고 식사를 했어요.",
          "speak": "공부를 하고 식사를 했어요."
        },
        {
          "ex": "신문을 읽고 음악을 들어요. [일꼬]",
          "speak": "신문을 읽고 음악을 들어요."
        },
        {
          "ex": "예쁘고 날씬해요.",
          "speak": "제인 씨는 예쁘고 날씬해요."
        },
        {
          "ex": "가수이고 영화배우예요.",
          "speak": "수지 씨는 가수이고 영화배우예요."
        },
        {
          "ex": "일본 사람이고 프랑스 사람이에요.",
          "speak": "요코 씨는 일본 사람이고 세실 씨는 프랑스 사람이에요."
        }
      ]
    },
    {
      "title": "7. 안 vs -지 않- (부정 표현 · 8과 형용사는 안)",
      "formula": "8과 형용사는 안 + 형용사 (쓰다 둘 다 가능) | 일반 동·형 -지 않- | 명사 이/가 아니에요·아닙니다",
      "examples": [
        {
          "ex": "안 매워요",
          "speak": "안 매워요."
        },
        {
          "ex": "안 좁아요 [안 조바요]",
          "speak": "안 좁아요."
        },
        {
          "ex": "안 더워요 / 안 추워요",
          "speak": "안 더워요. 안 추워요."
        },
        {
          "ex": "안 써요",
          "speak": "안 써요."
        },
        {
          "ex": "먹지 않아요",
          "speak": "사과를 먹지 않아요."
        },
        {
          "ex": "읽지 않았어요",
          "speak": "어제 신문을 읽지 않았어요."
        },
        {
          "ex": "학생이 아니에요",
          "speak": "학생이 아니에요."
        }
      ]
    },
    {
      "title": "8. 에 vs 에서 & 위치 명사 (3과 p.64–65 · 4과)",
      "formula": "존재·목적지 → 에 | 동작 장소 → 에서 | 위치어는 명사이므로 불변",
      "examples": [
        {
          "ex": "집에 있어요 [지베 이써요]",
          "speak": "집에 있어요."
        },
        {
          "ex": "학교에 가요",
          "speak": "학교에 가요."
        },
        {
          "ex": "도서관에서 공부해요",
          "speak": "도서관에서 공부해요."
        },
        {
          "ex": "도서관 옆에 [여페]",
          "speak": "은행은 도서관 옆에 있어요."
        },
        {
          "ex": "교실 밖에 [바께]",
          "speak": "학생들이 교실 밖에 있어요."
        },
        {
          "ex": "병원하고 은행 사이에",
          "speak": "약국은 병원하고 은행 사이에 있어요."
        }
      ]
    },
    {
      "title": "9. N예요 / 이에요 & A/V-아/어요 (6과 p.111–112)",
      "formula": "명사 받침 있음 이에요 / 없음 예요 | 하다→해요; ㅏ/ㅗ→아요; 기타→어요",
      "examples": [
        {
          "ex": "책이에요 [채기에요]",
          "speak": "책이에요."
        },
        {
          "ex": "지갑이에요 [지가비에요]",
          "speak": "지갑이에요."
        },
        {
          "ex": "모자예요",
          "speak": "모자예요."
        },
        {
          "ex": "학교예요 [학꾜예요]",
          "speak": "학교예요."
        }
      ]
    },
    {
      "title": "10. 한자어 vs 고유어 숫자 & 단위명사 (6~9과)",
      "formula": "한자어: 년/월(6월=유월,10월=시월)/일/분/원/번/층/쪽/호선/인분 | 고유어: 시/시간/개/명/분(높임)/잔/그릇/병/권/장/대/마리/살",
      "examples": [
        {
          "ex": "한 시 / 네 시",
          "speak": "한 시, 네 시"
        },
        {
          "ex": "일곱 시 반",
          "speak": "오후 일곱 시 반이에요."
        },
        {
          "ex": "일 인분 [이린분]",
          "speak": "된장찌개 일 인분 주세요."
        },
        {
          "ex": "커피 두 잔",
          "speak": "커피 두 잔 주세요."
        },
        {
          "ex": "유월 십오 일",
          "speak": "유월 십오 일이에요."
        },
        {
          "ex": "시월 삼 일",
          "speak": "시월 삼 일에 가요."
        }
      ]
    }
  ]
};

// =====================================================
// 核心文法填空測驗題庫（共 33 題）
// =====================================================
const GRAMMAR_QUESTIONS = [
  {"rule": "grammar", "grammarTag": "와/과 같이", "word": "친구(__) 같이 점심을 먹어요.", "fullSentence": "친구와 같이 점심을 먹어요.", "answer": "와", "pron": "와", "rom": "wa", "meaning": {"zh": "和朋友一起吃午餐（填 와 或 과）", "en": "Have lunch together with a friend (와/과)", "ko": "친구와 같이 (와/과)"}, "note": {"zh": "친구 無收尾音 → 接 와（口語也可用 하고）", "en": "No batchim on 친구 → 와 (하고 in speech)", "ko": "받침 없음 → 와"}},
  {"rule": "grammar", "grammarTag": "와/과 같이", "word": "부모님(__) 같이 여행을 가요.", "fullSentence": "부모님과 같이 여행을 가요.", "answer": "과", "pron": "과", "rom": "gwa", "meaning": {"zh": "和父母一起去旅行（填 와 或 과）", "en": "Travel together with parents (와/과)", "ko": "부모님과 같이 (와/과)"}, "note": {"zh": "부모님 有收尾音 ㅁ → 接 과（口語也可用 하고）", "en": "Batchim ㅁ on 부모님 → 과", "ko": "받침 있음 → 과"}},
  {"rule": "grammar", "grammarTag": "와/과 같이", "word": "가족(__) 같이 여행을 가요.", "fullSentence": "가족과 같이 여행을 가요.", "answer": "과", "pron": "과", "rom": "gwa", "meaning": {"zh": "和家人一起去旅行（填 와 或 과）", "en": "Travel together with family (와/과)", "ko": "가족과 같이 (와/과)"}, "note": {"zh": "가족 有收尾音 ㄱ → 接 과，連讀 [가족꽈 가치]", "en": "Batchim ㄱ on 가족 → 과 [가족꽈 가치]", "ko": "받침 ㄱ → 과 [가족꽈 가치]"}},
  {"rule": "grammar", "grammarTag": "와/과 같이", "word": "친구들(__) 같이 바다에 갔어요.", "fullSentence": "친구들과 같이 바다에 갔어요.", "answer": "과", "pron": "과", "rom": "gwa", "meaning": {"zh": "和朋友們一起去了海邊（填 와 或 과）", "en": "Went to the beach with friends (와/과)", "ko": "친구들과 같이 (와/과)"}, "note": {"zh": "친구들 有收尾音 ㄹ → 接 과（非 와）", "en": "Batchim ㄹ on 친구들 → 과", "ko": "받침 ㄹ → 과"}},
  {"rule": "grammar", "grammarTag": "와/과 같이", "word": "주영 씨(__) 같이 살아요.", "fullSentence": "주영 씨와 같이 살아요.", "answer": "와", "pron": "와", "rom": "wa", "meaning": {"zh": "和珠英一起住（填 와 或 과）", "en": "Live together with Juyoung (와/과)", "ko": "주영 씨와 같이 (와/과)"}, "note": {"zh": "씨 無收尾音 → 接 와", "en": "No batchim on 씨 → 와", "ko": "받침 없음 → 와"}},
  {"rule": "grammar", "grammarTag": "하고 같이", "word": "재석 씨(__) 같이 테니스를 쳤어요.", "fullSentence": "재석 씨하고 같이 테니스를 쳤어요.", "answer": "하고", "pron": "하고", "rom": "hago", "meaning": {"zh": "和在錫一起打了網球（口語通用）", "en": "Played tennis with Jaeseok (casual)", "ko": "재석 씨하고 같이 (구어)"}, "note": {"zh": "口語不分有無收尾音皆用 하고（書面無收尾音為 와）", "en": "하고 works regardless of batchim", "ko": "받침 유무 관계없이 하고"}, "altAnswers": ["와"]},
  {"rule": "grammar", "grammarTag": "와/과 같이", "word": "친구와 (__) 점심을 먹어요.", "fullSentence": "친구와 같이 점심을 먹어요.", "answer": "같이", "pron": "가치", "rom": "gachi", "meaning": {"zh": "和朋友「一起」吃午餐（口蓋音化）", "en": "Have lunch 'together' with a friend", "ko": "친구와 같이 [가치]"}, "note": {"zh": "같이 口蓋音化固定唸 [가치]；一個人則用 혼자（不加 같이）", "en": "같이 palatalizes to [가치]; alone = 혼자", "ko": "구개음화 [가치]"}},
  {"rule": "grammar", "grammarTag": "에게/한테", "word": "동생(__) 전화를 해요.", "fullSentence": "동생에게 전화를 해요.", "answer": "에게", "pron": "에게", "rom": "ege", "meaning": {"zh": "打電話「給」弟妹（書面對象）", "en": "Call younger sibling (written 'to')", "ko": "동생에게 전화해요 (문어)"}, "note": {"zh": "人・動物對象（給／向）：書面用 에게、口語用 한테", "en": "Person/animal recipient: 에게 (written) / 한테 (spoken)", "ko": "사람·동물: 에게(문어) / 한테(구어)"}, "altAnswers": ["한테"]},
  {"rule": "grammar", "grammarTag": "에게/한테", "word": "친구(__) 선물을 줘요.", "fullSentence": "친구한테 선물을 줘요.", "answer": "한테", "pron": "한테", "rom": "hante", "meaning": {"zh": "送禮物「給」朋友（口語對象）", "en": "Give a gift 'to' a friend (spoken)", "ko": "친구한테 줘요 (구어)"}, "note": {"zh": "口語給平輩朋友常用 한테（書面用 에게）", "en": "Spoken 'to': 한테 (written: 에게)", "ko": "구어: 한테 / 문어: 에게"}, "altAnswers": ["에게"]},
  {"rule": "grammar", "grammarTag": "께 (敬語)", "word": "어머니(__) 전화를 해요.", "fullSentence": "어머니께 전화를 해요.", "answer": "께", "pron": "께", "rom": "kke", "meaning": {"zh": "打電話「給」母親（長輩敬語）", "en": "Call mother (honorific 'to')", "ko": "어머니께 전화해요 (높임)"}, "note": {"zh": "父母・老師等長輩對象用敬語助詞 께", "en": "Honorific dative particle for elders: 께", "ko": "어른 높임 조사: 께"}},
  {"rule": "grammar", "grammarTag": "께 (敬語)", "word": "부모님(__) 편지를 보내요.", "fullSentence": "부모님께 편지를 보내요.", "answer": "께", "pron": "께", "rom": "kke", "meaning": {"zh": "寄信「給」父母（長輩敬語）", "en": "Send a letter 'to' parents (honorific)", "ko": "부모님께 편지를 보내요 (높임)"}, "note": {"zh": "對父母等長輩用 께（非 에게/한테）", "en": "Use 께 for parents/elders", "ko": "부모님 등 어른에게는 께"}},
  {"rule": "grammar", "grammarTag": "에게/한테", "word": "고양이(__) 생선을 줘요.", "fullSentence": "고양이에게 생선을 줘요.", "answer": "에게", "pron": "에게", "rom": "ege", "meaning": {"zh": "給貓咪吃魚（動物對象）", "en": "Give fish to the cat (animal)", "ko": "고양이에게 생선을 줘요"}, "note": {"zh": "有生命的動物（貓・狗）同樣用 에게 / 한테", "en": "Animals also take 에게 / 한테", "ko": "동물도 에게 / 한테"}, "altAnswers": ["한테"]},
  {"rule": "grammar", "grammarTag": "에 (植物)", "word": "꽃(__) 물을 줘요.", "fullSentence": "꽃에 물을 줘요.", "answer": "에", "pron": "에", "rom": "e", "meaning": {"zh": "給花澆水（植物・無生物）", "en": "Water the flowers (plant/inanimate)", "ko": "꽃에 물을 줘요 [꼬체]"}, "note": {"zh": "花・樹等植物或無生物不可用 에게，必須用 에（꽃에 [꼬체]）", "en": "Plants/objects take 에 (NOT 에게); 꽃에 [꼬체]", "ko": "식물·무생물은 에 (꽃에 [꼬체])"}},
  {"rule": "grammar", "grammarTag": "에게서/한테서", "word": "친구(__) 편지를 받았어요.", "fullSentence": "친구에게서 편지를 받았어요.", "answer": "에게서", "pron": "에게서", "rom": "egeseo", "meaning": {"zh": "「從」朋友那裡收到信（書面來源）", "en": "Received a letter 'from' a friend (written)", "ko": "친구에게서 받았어요 (문어)"}, "note": {"zh": "動作來源「從…收到」：書面用 에게서、口語用 한테서（方向與 에게 相反）", "en": "Source 'from': 에게서 (written) / 한테서 (spoken)", "ko": "출처: 에게서(문어) / 한테서(구어)"}, "altAnswers": ["한테서"]},
  {"rule": "grammar", "grammarTag": "에게서/한테서", "word": "친구(__) 생일 선물을 받았어요.", "fullSentence": "친구한테서 생일 선물을 받았어요.", "answer": "한테서", "pron": "한테서", "rom": "hanteseo", "meaning": {"zh": "「從」朋友那裡收到生日禮物（口語來源）", "en": "Received a birthday gift 'from' a friend (spoken)", "ko": "친구한테서 받았어요 (구어)"}, "note": {"zh": "「收到(받다)」配合口語來源 한테서（書面用 에게서）", "en": "With 받다 (receive), use 한테서 / 에게서", "ko": "받다 + 한테서 / 에게서"}, "altAnswers": ["에게서"]},
  {"rule": "grammar", "grammarTag": "부터~까지", "word": "5시(__) 6시까지 운동해요.", "fullSentence": "다섯 시부터 여섯 시까지 운동해요.", "answer": "부터", "pron": "부터", "rom": "buteo", "meaning": {"zh": "「從」5點到6點運動", "en": "'From' 5 to 6 o'clock", "ko": "다섯 시부터 여섯 시까지"}, "note": {"zh": "時間／日期起點用 부터（時用固有詞：다섯 시）", "en": "Starting point uses 부터", "ko": "시작: 부터"}},
  {"rule": "grammar", "grammarTag": "부터~까지", "word": "5시부터 6시(__) 운동해요.", "fullSentence": "다섯 시부터 여섯 시까지 운동해요.", "answer": "까지", "pron": "까지", "rom": "kkaji", "meaning": {"zh": "從5點「到」6點運動", "en": "From 5 'to' 6 o'clock", "ko": "다섯 시부터 여섯 시까지"}, "note": {"zh": "時間／日期終點用 까지", "en": "Ending point uses 까지", "ko": "끝: 까지"}},
  {"rule": "grammar", "grammarTag": "부터~까지", "word": "월요일(__) 금요일까지 공부해요.", "fullSentence": "월요일부터 금요일까지 공부해요.", "answer": "부터", "pron": "부터", "rom": "buteo", "meaning": {"zh": "「從」星期一到星期五讀書", "en": "Study 'from' Monday to Friday", "ko": "월요일부터 금요일까지"}, "note": {"zh": "星期範圍起點同樣用 부터", "en": "Weekdays take 부터 ... 까지", "ko": "요일 시작: 부터"}},
  {"rule": "grammar", "grammarTag": "부터~까지", "word": "3월부터 6월(__) 한국어를 공부해요.", "fullSentence": "삼월부터 유월까지 한국어를 공부해요.", "answer": "까지", "pron": "까지", "rom": "kkaji", "meaning": {"zh": "從3月「到」6月學韓文", "en": "Study Korean from March 'to' June", "ko": "삼월부터 유월까지"}, "note": {"zh": "月份範圍終點用 까지；留意 6월 唸 [유월]", "en": "End of month range: 까지 (June = 유월)", "ko": "끝: 까지 (6월 = 유월)"}},
  {"rule": "grammar", "grammarTag": "月份例外", "word": "6월（寫出標準韓文讀音）", "fullSentence": "유월이에요.", "answer": "유월", "pron": "유월", "rom": "yuwol", "meaning": {"zh": "六月的特殊讀音（非 육월）", "en": "Standard reading of 6월 (June)", "ko": "6월 표준 발음"}, "note": {"zh": "必考例外：6월 去掉 ㄱ 讀成 [유월]（不可唸 육월）", "en": "Exception: 6월 is pronounced 유월 (NOT 육월)", "ko": "예외: 6월 → 유월"}},
  {"rule": "grammar", "grammarTag": "月份例外", "word": "10월（寫出標準韓文讀音）", "fullSentence": "시월이에요.", "answer": "시월", "pron": "시월", "rom": "siwol", "meaning": {"zh": "十月的特殊讀音（非 십월）", "en": "Standard reading of 10월 (October)", "ko": "10월 표준 발음"}, "note": {"zh": "必考例外：10월 去掉 ㅂ 讀成 [시월]（不可唸 십월）", "en": "Exception: 10월 is pronounced 시월 (NOT 십월)", "ko": "예외: 10월 → 시월"}},
  {"rule": "grammar", "grammarTag": "그래서", "word": "배가 아파요. (__) 약을 먹어요.", "fullSentence": "배가 아파요. 그래서 약을 먹어요.", "answer": "그래서", "pron": "그래서", "rom": "geuraeseo", "meaning": {"zh": "肚子痛，「所以」吃藥", "en": "Stomach hurts, 'so' I take medicine", "ko": "그래서 (원인→결과)"}, "note": {"zh": "原因句 ＋ 그래서 ＋ 結果句", "en": "Cause + 그래서 + Result", "ko": "원인 + 그래서 + 결과"}},
  {"rule": "grammar", "grammarTag": "그래서", "word": "길이 막혔어요. (__) 늦었어요.", "fullSentence": "길이 막혔어요. 그래서 늦었어요.", "answer": "그래서", "pron": "그래서", "rom": "geuraeseo", "meaning": {"zh": "塞車了，「所以」遲到了", "en": "Traffic was jammed, 'so' I was late", "ko": "그래서 (과거)"}, "note": {"zh": "前後原因結果皆在過去，維持各自過去式", "en": "Both clauses stay in past tense", "ko": "과거 원인·결과"}},
  {"rule": "grammar", "grammarTag": "V-겠-", "word": "열심히 공부하(__).", "fullSentence": "열심히 공부하겠어요.", "answer": "겠어요", "pron": "게써요", "rom": "gesseoyo", "meaning": {"zh": "我會認真讀書（日常：將會／意願）", "en": "I will study hard (polite -겠어요)", "ko": "공부하겠어요"}, "note": {"zh": "動詞詞幹 + -겠어요 表達將會／意願（非保證「一定」）", "en": "Stem + -겠어요 expresses intention/will", "ko": "의지·예정: -겠어요"}},
  {"rule": "grammar", "grammarTag": "V-겠-", "word": "피우지 않(__).", "fullSentence": "피우지 않겠어요.", "answer": "겠어요", "pron": "게써요", "rom": "gesseoyo", "meaning": {"zh": "我不會抽了（日常否定：將不會）", "en": "I won't smoke (polite negative -겠어요)", "ko": "피우지 않겠어요 [안케써요]"}, "note": {"zh": "않(ㅎ)+겠(ㄱ) 激音化，整句唸 [피우지 안케써요]", "en": "않+겠 aspirates to [안케써요]", "ko": "격음화 [안케써요]"}},
  {"rule": "grammar", "grammarTag": "V-겠-", "word": "비빔밥을 먹(__).", "fullSentence": "비빔밥을 먹겠어요.", "answer": "겠어요", "pron": "게써요", "rom": "gesseoyo", "meaning": {"zh": "我要吃拌飯（餐廳點餐）", "en": "I'll have bibimbap (ordering)", "ko": "비빔밥을 먹겠어요 [먹께써요]"}, "note": {"zh": "먹(ㄱ)+겠(ㄱ) 緊音化，整句唸 [비빔빠블 먹께써요]", "en": "먹+겠 tensifies to [먹께써요]", "ko": "경음화 [먹께써요]"}},
  {"rule": "grammar", "grammarTag": "-고", "word": "공부를 하(__) 식사를 했어요.", "fullSentence": "공부를 하고 식사를 했어요.", "answer": "고", "pron": "고", "rom": "go", "meaning": {"zh": "讀了書「然後」吃了飯", "en": "Studied 'and then' ate a meal", "ko": "하고 ... 했어요"}, "note": {"zh": "連接兩個動作時，時態只標在最後一個動詞（不寫 했고）", "en": "Tense goes only on the final verb", "ko": "시제는 마지막 동사에만"}},
  {"rule": "grammar", "grammarTag": "-이고/-고", "word": "요코 씨는 일본 사람(__) 세실 씨는 프랑스 사람이에요.", "fullSentence": "요코 씨는 일본 사람이고 세실 씨는 프랑스 사람이에요.", "answer": "이고", "pron": "이고", "rom": "igo", "meaning": {"zh": "陽子是日本人，「而」塞西爾是法國人", "en": "Yoko is Japanese 'and' Cecile is French", "ko": "사람이고 (받침 있음)"}, "note": {"zh": "名詞 사람 有收尾音 ㅁ → 必須接 이고", "en": "Noun with batchim takes 이고", "ko": "명사 받침 있음 → 이고"}},
  {"rule": "grammar", "grammarTag": "-이고/-고", "word": "수지 씨는 가수(__) 영화배우예요.", "fullSentence": "수지 씨는 가수이고 영화배우예요.", "answer": "이고", "pron": "이고", "rom": "igo", "meaning": {"zh": "秀智是歌手，「而」志龍是演員（名詞無收尾）", "en": "Suji is a singer 'and' ... (no batchim)", "ko": "가수이고 / 가수고"}, "note": {"zh": "名詞 가수 無收尾音 → 이고 或簡縮為 고 皆正確", "en": "No batchim: 이고 or 고 both valid", "ko": "받침 없음: 이고 / 고"}, "altAnswers": ["고"]},
  {"rule": "grammar", "grammarTag": "안 (8과 形)", "word": "(__) 매워요.", "fullSentence": "안 매워요.", "answer": "안", "pron": "안", "rom": "an", "meaning": {"zh": "不辣（8과 形容詞否定）", "en": "Not spicy (Ch.8 adj. negation)", "ko": "안 매워요"}, "note": {"zh": "8과 形容詞否定用 안 放在詞前（過去：안 매웠어요）", "en": "Ch.8 adjectives negate with 안 before the word", "ko": "8과 형용사 부정: 안"}},
  {"rule": "grammar", "grammarTag": "안 (8과 形)", "word": "(__) 좁았어요.", "fullSentence": "안 좁았어요.", "answer": "안", "pron": "안", "rom": "an", "meaning": {"zh": "不窄（8과 形容詞過去否定）", "en": "Was not narrow (Ch.8 adj. past neg.)", "ko": "안 좁았어요"}, "note": {"zh": "좁다 是規則 ㅂ（조바요），否定為 안 좁았어요 [안 조바써요]", "en": "좁다 is regular ㅂ; past neg.: 안 좁았어요", "ko": "규칙 ㅂ · 안 좁았어요"}},
  {"rule": "grammar", "grammarTag": "에 vs 에서", "word": "도서관(__) 있어요.", "fullSentence": "도서관에 있어요.", "answer": "에", "pron": "에", "rom": "e", "meaning": {"zh": "「在」圖書館（靜態存在）", "en": "Is 'at' the library (static existence)", "ko": "도서관에 있어요"}, "note": {"zh": "靜態存在（있다/없다/살다）用助詞 에", "en": "Static existence uses 에", "ko": "존재·위치: 에"}},
  {"rule": "grammar", "grammarTag": "에 vs 에서", "word": "도서관(__) 공부해요.", "fullSentence": "도서관에서 공부해요.", "answer": "에서", "pron": "에서", "rom": "eseo", "meaning": {"zh": "「在」圖書館讀書（動態動作）", "en": "Study 'at' the library (action)", "ko": "도서관에서 공부해요"}, "note": {"zh": "在某地進行動態動作（讀書・吃飯・運動）用 에서", "en": "Action location uses 에서", "ko": "동작 장소: 에서"}},
];
