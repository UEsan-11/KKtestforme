/**
 * 中央韓國語 1 — 對話與句型練習資料集（v15：新增 0課超簡單對話＋是非vs疑問詞判斷＋寫作積木）
 * - 原頁對照：第 3 課 p. 68-69、第 5 課 p. 101-105、第 6 課 p. 111-116
 * - 補充練習：0課(最簡配對對話＆一句寫作積木)、3課(p.64-65方位 + 動作地點)、4課、5課、
 *   6課、7課(+5句行事曆問句)、8課、9課、10課
 *
 * 欄位說明：
 * - answerType : 'yesno' (先回 네/아니요) | 'direct' (直接答重點) | 'both' (複合問句)
 * - question / answer / ko : 韓文原句
 * - questionReading / answerReading : 韓語 TTS 專用純韓文讀音（避免數字／括號唸錯）
 * - questionPron / answerPron / pron : 實際連音／變音唸法
 * - questionRom / answerRom / rom : 羅馬拼音
 * - zh : 中文意思
 * - altAnswer / answerTemplate / note / listeningTip / focus : 替換寫法、回答模板或文法備註
 * - locationReference : 第 3 課方位詞速查與變化說明
 * - topicCheatSheets : 第 0、4、5、7、8、9、10 課核心文法與讀音速查
 */

const koreanSentences = {
  "metadata": {
    "title": "中央韓國語 1 — 對話與句型練習資料集",
    "textbook": "중앙 한국어 1",
    "coveredLessons": [
      0,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "coveredPages": [
      "入門",
      "64-65",
      "68-69",
      "4課",
      "101-105",
      "111-116",
      "7課",
      "8課",
      "9課",
      "10課"
    ],
    "updatedAt": "2026-12-25"
  },
  "lessons": [
    {
      "lesson": 0,
      "title": "超簡單對話・是非 vs 疑問詞・一句寫作積木",
      "pages": "入門",
      "sections": [
        {
          "id": "basic_yn_vs_wh",
          "page": "入門",
          "title": "是非問句 vs 疑問詞直答（同主題成對練習）",
          "grammar": "有疑問詞(뭐/누구/어디/언제/무슨 요일/몇 시/어때요) → 直接答重點 ｜ 無疑問詞 → 先回 네 / 아니요",
          "sourceNote": "註：專為初學寫作與口語反射設計的 24 句超短配對對話（含「每週幾運動」＋現在／過去式）。",
          "items": [
            {
              "id": "basic_1",
              "type": "practice",
              "number": 1,
              "answerType": "direct",
              "focus": "疑問詞直答：무슨 요일 (每週幾)",
              "question": "매주 무슨 요일에 운동해요?",
              "questionPron": "매주 무슨 요이레 운동해요?",
              "questionRom": "mae-ju mu-seun yo-i-re un-dong-hae-yo?",
              "answer": "목요일에 운동해요.",
              "altAnswer": "매주 목요일에 해요.",
              "answerPron": "모교이레 운동해요.",
              "answerRom": "mo-gyo-i-re un-dong-hae-yo.",
              "answerTemplate": "[星期]에 운동해요.",
              "zh": "每週星期幾運動？／星期四運動。",
              "listeningTip": "聽到「무슨 요일（星期幾）」→ 直接回答星期幾，不用加 네/아니요！",
              "note": "「每週」= 매주；把疑問詞「무슨 요일」直接換成「목요일」就完成回答！목요일에 連音唸 [모교이레]。"
            },
            {
              "id": "basic_2",
              "type": "practice",
              "number": 2,
              "answerType": "yesno",
              "focus": "是非問句：先回 네 / 아니요",
              "question": "목요일에 운동해요?",
              "questionPron": "모교이레 운동해요?",
              "questionRom": "mo-gyo-i-re un-dong-hae-yo?",
              "answer": "네, 목요일에 운동해요.",
              "altAnswer": "아니요, 금요일에 운동해요.",
              "answerPron": "네, 모교이레 운동해요.",
              "answerRom": "ne, mo-gyo-i-re un-dong-hae-yo.",
              "answerTemplate": "네, [照抄]. / 아니요, [改正確星期]에 운동해요.",
              "zh": "星期四運動嗎？／是的，星期四運動。",
              "listeningTip": "整句沒有疑問詞（沒問幾／什麼／哪），先喊 네 或 아니요！",
              "note": "跟上一題對比：把「무슨 요일」換成確定的「목요일」，就變成是非問句。"
            },
            {
              "id": "basic_3",
              "type": "practice",
              "number": 3,
              "answerType": "direct",
              "focus": "疑問詞直答：名詞結尾 -이에요",
              "question": "운동하는 날이 무슨 요일이에요?",
              "questionPron": "운동하는 나리 무슨 요이리에요?",
              "questionRom": "un-dong-ha-neun na-ri mu-seun yo-i-ri-e-yo?",
              "answer": "목요일이에요.",
              "altAnswer": "매주 목요일이에요.",
              "answerPron": "모교이리에요.",
              "answerRom": "mo-gyo-i-ri-e-yo.",
              "answerTemplate": "[星期]이에요.",
              "zh": "運動的日子是星期幾？／是星期四。",
              "listeningTip": "問「무슨 요일이에요?」可直接短回「목요일이에요.」，不用加 네/아니요。",
              "note": "想講得更短：不用重複「운동」，直接答「목요일이에요 [모교이리에요]」即可。"
            },
            {
              "id": "basic_4",
              "type": "practice",
              "number": 4,
              "answerType": "yesno",
              "focus": "是非問句：오늘 운동해요?",
              "question": "오늘 운동해요?",
              "questionPron": "오늘 운동해요?",
              "questionRom": "o-neul un-dong-hae-yo?",
              "answer": "네, 운동해요.",
              "altAnswer": "아니요, 오늘은 쉬어요.",
              "answerPron": "네, 운동해요.",
              "answerRom": "ne, un-dong-hae-yo.",
              "answerTemplate": "네, 운동해요. / 아니요, 쉬어요.",
              "zh": "今天運動嗎？／是的，要運動。",
              "listeningTip": "無疑問詞，先回 네 / 아니요。",
              "note": "不想重複句子時，最低限度回「네, 해요. / 아니요, 안 해요.」也可以。"
            },
            {
              "id": "basic_5",
              "type": "practice",
              "number": 5,
              "answerType": "direct",
              "focus": "疑問詞直答：뭐 먹어요?",
              "question": "오늘 뭐 먹어요?",
              "questionPron": "오늘 뭐 머거요?",
              "questionRom": "o-neul mwo meo-geo-yo?",
              "answer": "김밥을 먹어요.",
              "altAnswer": "라면을 먹어요.",
              "answerPron": "김빠블 머거요.",
              "answerRom": "gim-ppa-beul meo-geo-yo.",
              "answerTemplate": "[食物]을/를 먹어요.",
              "zh": "今天吃什麼？／吃紫菜包飯。",
              "listeningTip": "抓「뭐（什麼）」→ 直接換成食物名稱，不用加 네/아니요。",
              "note": "把「뭐」替換成食物＋을/를（김밥 標準音常唸 [김빱]，加 을 唸 [김빠블]）。"
            },
            {
              "id": "basic_6",
              "type": "practice",
              "number": 6,
              "answerType": "yesno",
              "focus": "是非問句：김밥을 먹어요?",
              "question": "김밥을 먹어요?",
              "questionPron": "김빠블 머거요?",
              "questionRom": "gim-ppa-beul meo-geo-yo?",
              "answer": "네, 김밥을 먹어요.",
              "altAnswer": "아니요, 라면을 먹어요.",
              "answerPron": "네, 김빠블 머거요.",
              "answerRom": "ne, gim-ppa-beul meo-geo-yo.",
              "answerTemplate": "네, 먹어요. / 아니요, [其他食物]을/를 먹어요.",
              "zh": "吃紫菜包飯嗎？／是的，吃紫菜包飯。",
              "listeningTip": "已把「什麼」換成「김밥」，所以變是非題 → 先回 네/아니요。",
              "note": "只要回答「是」，也可以短答「네, 먹어요.」"
            },
            {
              "id": "basic_7",
              "type": "practice",
              "number": 7,
              "answerType": "direct",
              "focus": "疑問詞直答：어디에서",
              "question": "어디에서 커피를 마셔요?",
              "questionPron": "어디에서 커피를 마셔요?",
              "questionRom": "eo-di-e-seo keo-pi-reul ma-syeo-yo?",
              "answer": "카페에서 마셔요.",
              "altAnswer": "집에서 마셔요.",
              "answerPron": "카페에서 마셔요.",
              "answerRom": "ka-pe-e-seo ma-syeo-yo.",
              "answerTemplate": "[地點]에서 마셔요.",
              "zh": "在哪裡喝咖啡？／在咖啡廳喝。",
              "listeningTip": "聽到「어디에서（在哪裡做動作）」→ 直接回地點＋에서，不用加 네/아니요。",
              "note": "做動作（喝、吃、讀、運動）的地點固定用 에서。"
            },
            {
              "id": "basic_8",
              "type": "practice",
              "number": 8,
              "answerType": "yesno",
              "focus": "是非問句：집에서 커피를 마셔요?",
              "question": "집에서 커피를 마셔요?",
              "questionPron": "지베서 커피를 마셔요?",
              "questionRom": "ji-be-seo keo-pi-reul ma-syeo-yo?",
              "answer": "아니요, 카페에서 마셔요.",
              "altAnswer": "네, 집에서 마셔요.",
              "answerPron": "아니요, 카페에서 마셔요.",
              "answerRom": "a-ni-yo, ka-pe-e-seo ma-syeo-yo.",
              "answerTemplate": "네, 집에서 마셔요. / 아니요, [地點]에서 마셔요.",
              "zh": "在家喝咖啡嗎？／不，在咖啡廳喝。",
              "listeningTip": "無疑問詞，先喊 아니요 或 네！",
              "note": "否定答案直接套：아니요, ＋正確地點＋에서＋同樣動詞。"
            },
            {
              "id": "basic_9",
              "type": "practice",
              "number": 9,
              "answerType": "direct",
              "focus": "疑問詞直答：어디에 가요?",
              "question": "오늘 어디에 가요?",
              "questionPron": "오늘 어디에 가요?",
              "questionRom": "o-neul eo-di-e ga-yo?",
              "answer": "학교에 가요.",
              "altAnswer": "집에 가요.",
              "answerPron": "학꾜에 가요.",
              "answerRom": "hak-gyo-e ga-yo.",
              "answerTemplate": "[地點]에 가요.",
              "zh": "今天去哪裡？／去學校。",
              "listeningTip": "聽到「어디에（去哪裡）」→ 把 어디 換成地點即可，不用加 네/아니요。",
              "note": "移動目的地用 에（학교에 가요），和做動作用 에서 不同。"
            },
            {
              "id": "basic_10",
              "type": "practice",
              "number": 10,
              "answerType": "yesno",
              "focus": "是非問句：오늘 학교에 가요?",
              "question": "오늘 학교에 가요?",
              "questionPron": "오늘 학꾜에 가요?",
              "questionRom": "o-neul hak-gyo-e ga-yo?",
              "answer": "네, 학교에 가요.",
              "altAnswer": "아니요, 집에 있어요.",
              "answerPron": "네, 학꾜에 가요.",
              "answerRom": "ne, hak-gyo-e ga-yo.",
              "answerTemplate": "네, 학교에 가요. / 아니요, 안 가요.",
              "zh": "今天去學校嗎？／是的，去學校。",
              "listeningTip": "無疑問詞，先答 네 / 아니요。",
              "note": "最簡否定也能說：아니요, 안 가요.（不，不去。）"
            },
            {
              "id": "basic_11",
              "type": "practice",
              "number": 11,
              "answerType": "direct",
              "focus": "疑問詞直答：몇 시에",
              "question": "몇 시에 일어나요?",
              "questionPron": "멷 씨에 이러나요?",
              "questionRom": "myeot ssi-e i-reo-na-yo?",
              "answer": "7시에 일어나요.",
              "answerReading": "일곱 시에 일어나요.",
              "answerPron": "일곱 씨에 이러나요.",
              "answerRom": "il-gop ssi-e i-reo-na-yo.",
              "answerTemplate": "[固有詞]시에 일어나요.",
              "zh": "幾點起床？／7 點起床。",
              "listeningTip": "聽到「몇 시（幾點）」→ 直接回時間，不用加 네/아니요。",
              "note": "幾點用固有詞數字（한/두/세/네/다섯/여섯/일곱…）＋시에。"
            },
            {
              "id": "basic_12",
              "type": "practice",
              "number": 12,
              "answerType": "yesno",
              "focus": "是非問句：아침에 일찍 일어나요?",
              "question": "아침에 일찍 일어나요?",
              "questionPron": "아치메 일찍 이러나요?",
              "questionRom": "a-chi-me il-jjik i-reo-na-yo?",
              "answer": "네, 일찍 일어나요.",
              "altAnswer": "아니요, 늦게 일어나요.",
              "answerPron": "네, 일찍 이러나요.",
              "answerRom": "ne, il-jjik i-reo-na-yo.",
              "answerTemplate": "네, 일찍 일어나요. / 아니요, 늦게 일어나요.",
              "zh": "早上早起嗎？／是的，早起。",
              "listeningTip": "無疑問詞（沒問幾點）→ 先回 네 / 아니요。",
              "note": "일찍（早）↔ 늦게（晚）。"
            },
            {
              "id": "basic_13",
              "type": "practice",
              "number": 13,
              "answerType": "direct",
              "focus": "疑問詞直答（過去式）：어제 뭐 했어요?",
              "question": "어제 뭐 했어요?",
              "questionPron": "어제 뭐 해써요?",
              "questionRom": "eo-je mwo hae-sseo-yo?",
              "answer": "친구를 만났어요.",
              "altAnswer": "집에서 쉬었어요.",
              "answerPron": "친구를 만나써요.",
              "answerRom": "chin-gu-reul man-na-sseo-yo.",
              "answerTemplate": "[過去式動作 -았/었어요].",
              "zh": "昨天做了什麼？／見了朋友。",
              "listeningTip": "問過去「어제 뭐 했어요?」→ 回答直接用過去式，不用加 네/아니요。",
              "note": "最簡作文句：어제 ＋ 動詞過去式（만났어요 / 먹었어요 / 갔어요 / 쉬었어요）。"
            },
            {
              "id": "basic_14",
              "type": "practice",
              "number": 14,
              "answerType": "yesno",
              "focus": "是非問句（過去式）：만났어요?",
              "question": "어제 친구를 만났어요?",
              "questionPron": "어제 친구를 만나써요?",
              "questionRom": "eo-je chin-gu-reul man-na-sseo-yo?",
              "answer": "네, 만났어요.",
              "altAnswer": "아니요, 집에 있었어요.",
              "answerPron": "네, 만나써요.",
              "answerRom": "ne, man-na-sseo-yo.",
              "answerTemplate": "네, 만났어요. / 아니요, 안 만났어요.",
              "zh": "昨天見了朋友嗎？／是的，見了。",
              "listeningTip": "無疑問詞 → 先回 네 / 아니요，動詞維持過去式。",
              "note": "把 v14 學到的過去式直接拿來練短答：네, 갔어요 / 봤어요 / 먹었어요。"
            },
            {
              "id": "basic_15",
              "type": "practice",
              "number": 15,
              "answerType": "direct",
              "focus": "疑問詞直答（過去式）：어디에 갔어요?",
              "question": "어제 어디에 갔어요?",
              "questionPron": "어제 어디에 가써요?",
              "questionRom": "eo-je eo-di-e ga-sseo-yo?",
              "answer": "명동에 갔어요.",
              "altAnswer": "백화점에 갔어요.",
              "answerPron": "명동에 가써요.",
              "answerRom": "myeong-dong-e ga-sseo-yo.",
              "answerTemplate": "[地點]에 갔어요.",
              "zh": "昨天去了哪裡？／去了明洞。",
              "listeningTip": "抓「어디에 갔어요」→ 直接回地點＋에 갔어요，不用加 네/아니요。",
              "note": "把問句裡的「어디」換成地點名稱就完成。"
            },
            {
              "id": "basic_16",
              "type": "practice",
              "number": 16,
              "answerType": "yesno",
              "focus": "是非問句（過去式）：영화 봤어요?",
              "question": "어제 영화 봤어요?",
              "questionPron": "어제 영화 봐써요?",
              "questionRom": "eo-je yeong-hwa bwa-sseo-yo?",
              "answer": "네, 봤어요.",
              "altAnswer": "아니요, 안 봤어요.",
              "answerPron": "네, 봐써요.",
              "answerRom": "ne, bwa-sseo-yo.",
              "answerTemplate": "네, 봤어요. / 아니요, 안 봤어요.",
              "zh": "昨天看電影了嗎？／是的，看了。",
              "listeningTip": "無疑問詞 → 先回 네 / 아니요；動詞直接回 봤어요 / 안 봤어요。",
              "note": "口語否定常用「안＋動詞」（안 봤어요），書面常用「보지 않았어요」。"
            },
            {
              "id": "basic_17",
              "type": "practice",
              "number": 17,
              "answerType": "direct",
              "focus": "疑問詞直答：이거 뭐예요?",
              "question": "이거 뭐예요?",
              "questionPron": "이거 뭐예요?",
              "questionRom": "i-geo mwo-ye-yo?",
              "answer": "우산이에요.",
              "altAnswer": "책이에요.",
              "answerPron": "우사니에요.",
              "answerRom": "u-sa-ni-e-yo.",
              "answerTemplate": "[名詞]이에요 / 예요.",
              "zh": "這是什麼？／是雨傘。",
              "listeningTip": "聽到「뭐예요（是什麼）」→ 直接回名詞＋이에요/예요，不用加 네/아니요。",
              "note": "名詞有收尾音接 이에요（우산이에요 [우사니에요]），無收尾音接 예요（모자예요）。"
            },
            {
              "id": "basic_18",
              "type": "practice",
              "number": 18,
              "answerType": "yesno",
              "focus": "是非問句：이거 책이에요?",
              "question": "이거 책이에요?",
              "questionPron": "이거 채기에요?",
              "questionRom": "i-geo chae-gi-e-yo?",
              "answer": "네, 책이에요.",
              "altAnswer": "아니요, 공책이에요.",
              "answerPron": "네, 채기에요.",
              "answerRom": "ne, chae-gi-e-yo.",
              "answerTemplate": "네, 책이에요. / 아니요, [名詞]이에요·예요.",
              "zh": "這是書嗎？／是的，是書。",
              "listeningTip": "無疑問詞 → 先回 네 / 아니요。",
              "note": "對比上一題：뭐예요（直答） vs 책이에요?（先答 네/아니요）。"
            },
            {
              "id": "basic_19",
              "type": "practice",
              "number": 19,
              "answerType": "direct",
              "focus": "疑問詞直答：누구하고",
              "question": "누구하고 가요?",
              "questionPron": "누구하고 가요?",
              "questionRom": "nu-gu-ha-go ga-yo?",
              "answer": "친구하고 가요.",
              "altAnswer": "혼자 가요.",
              "answerPron": "친구하고 가요.",
              "answerRom": "chin-gu-ha-go ga-yo.",
              "answerTemplate": "[對象]하고 가요 / 혼자 가요.",
              "zh": "跟誰一起去？／跟朋友去。",
              "listeningTip": "抓「누구하고（跟誰）」→ 直接回對象，不用加 네/아니요。",
              "note": "自己一個人去只要說「혼자 가요」（不需要加 하고）。"
            },
            {
              "id": "basic_20",
              "type": "practice",
              "number": 20,
              "answerType": "yesno",
              "focus": "是非問句：혼자 가요?",
              "question": "혼자 가요?",
              "questionPron": "혼자 가요?",
              "questionRom": "hon-ja ga-yo?",
              "answer": "아니요, 친구하고 가요.",
              "altAnswer": "네, 혼자 가요.",
              "answerPron": "아니요, 친구하고 가요.",
              "answerRom": "a-ni-yo, chin-gu-ha-go ga-yo.",
              "answerTemplate": "네, 혼자 가요. / 아니요, [對象]하고 가요.",
              "zh": "一個人去嗎？／不，跟朋友去。",
              "listeningTip": "無疑問詞 → 先回 아니요 / 네。",
              "note": "口語超常用的兩字問句！"
            },
            {
              "id": "basic_21",
              "type": "practice",
              "number": 21,
              "answerType": "direct",
              "focus": "疑問詞直答：어때요?",
              "question": "오늘 날씨가 어때요?",
              "questionPron": "오늘 날씨가 어때요?",
              "questionRom": "o-neul nal-ssi-ga eo-ttae-yo?",
              "answer": "좋아요.",
              "altAnswer": "조금 추워요.",
              "answerPron": "조아요.",
              "answerRom": "jo-a-yo.",
              "answerTemplate": "[形容詞：좋아요 / 더워요 / 추워요 / 맑아요].",
              "zh": "今天天氣怎麼樣？／很好。",
              "listeningTip": "聽到「어때요（怎麼樣）」→ 直接回形容詞，不用加 네/아니요。",
              "note": "一個形容詞就是完整句子：좋아요 [조아요] / 추워요 / 더워요。"
            },
            {
              "id": "basic_22",
              "type": "practice",
              "number": 22,
              "answerType": "yesno",
              "focus": "是非問句：오늘 추워요?",
              "question": "오늘 추워요?",
              "questionPron": "오늘 추워요?",
              "questionRom": "o-neul chu-wo-yo?",
              "answer": "네, 추워요.",
              "altAnswer": "아니요, 따뜻해요.",
              "answerPron": "네, 추워요.",
              "answerRom": "ne, chu-wo-yo.",
              "answerTemplate": "네, 추워요. / 아니요, 안 추워요.",
              "zh": "今天冷嗎？／是的，很冷。",
              "listeningTip": "無疑問詞 → 先回 네 / 아니요。",
              "note": "춥다（ㅂ 不規則）→ 추워요；따뜻하다 → 따뜻해요 [따뜨태요]。"
            },
            {
              "id": "basic_23",
              "type": "practice",
              "number": 23,
              "answerType": "direct",
              "focus": "疑問詞直答：음식이 어때요?",
              "question": "음식이 어때요?",
              "questionPron": "음시기 어때요?",
              "questionRom": "eum-si-gi eo-ttae-yo?",
              "answer": "맛있어요.",
              "altAnswer": "조금 매워요.",
              "answerPron": "마시써요.",
              "answerRom": "ma-si-sseo-yo.",
              "answerTemplate": "[味道形容詞：맛있어요 / 매워요 / 달아요 / 짜요].",
              "zh": "食物怎麼樣？／很好吃。",
              "listeningTip": "問「어때요（怎麼樣）」→ 直接丟形容詞，不用加 네/아니요。",
              "note": "맛있다 標準讀音 [마시써요]（亦許 [마디써요]）。"
            },
            {
              "id": "basic_24",
              "type": "practice",
              "number": 24,
              "answerType": "yesno",
              "focus": "是非問句：매워요?",
              "question": "매워요?",
              "questionPron": "매워요?",
              "questionRom": "mae-wo-yo?",
              "answer": "네, 조금 매워요.",
              "altAnswer": "아니요, 안 매워요.",
              "answerPron": "네, 조금 매워요.",
              "answerRom": "ne, jo-geum mae-wo-yo.",
              "answerTemplate": "네, 매워요. / 아니요, 안 매워요.",
              "zh": "辣嗎？／是的，有點辣。",
              "listeningTip": "只有一個形容詞＋問號 → 絕對是非問句，先回 네 / 아니요！",
              "note": "맵다（ㅂ 不規則）→ 매워요。"
            }
          ]
        },
        {
          "id": "basic_diary_builder",
          "page": "寫作積木",
          "title": "一句話寫作積木（從 2 字短句慢慢疊成長句）",
          "grammar": "積木公式：[時間]에 ＋ [地點]에서 ＋ [對象/東西]을/를 ＋ [動作]（＋ 그래서 [第二句]）",
          "sourceNote": "註：從 Q&A 過渡到小作文的練習句，在「題型範圍 → 全部可聽句子」或總表中皆可點聽。",
          "items": [
            {
              "id": "bd_1",
              "type": "sentence",
              "number": 1,
              "ko": "목요일에 운동해요.",
              "pron": "모교이레 운동해요.",
              "rom": "mo-gyo-i-re un-dong-hae-yo.",
              "zh": "（積木第 1 層：時間＋動作）星期四運動。",
              "listeningTip": "先寫最短 2 塊積木：[時間]에 ＋ [動詞]。"
            },
            {
              "id": "bd_2",
              "type": "sentence",
              "number": 2,
              "ko": "매주 목요일에 공원에서 운동해요.",
              "pron": "매주 모교이레 공워네서 운동해요.",
              "rom": "mae-ju mo-gyo-i-re gong-wo-ne-seo un-dong-hae-yo.",
              "zh": "（積木第 2 層：＋地點）每週四在公園運動。",
              "listeningTip": "在時間和動作中間，插進 [地點]에서。"
            },
            {
              "id": "bd_3",
              "type": "sentence",
              "number": 3,
              "ko": "토요일에 명동에서 친구를 만나요.",
              "pron": "토요이레 명동에서 친구를 만나요.",
              "rom": "to-yo-i-re myeong-dong-e-seo chin-gu-reul man-na-yo.",
              "zh": "（積木第 3 層：＋對象）星期六在明洞見朋友。",
              "listeningTip": "時間(토요일에) ＋ 地點(명동에서) ＋ 對象(친구를) ＋ 動詞(만나요)。"
            },
            {
              "id": "bd_4",
              "type": "sentence",
              "number": 4,
              "ko": "어제 집에서 한국어를 공부했어요.",
              "pron": "어제 지베서 한구거를 공부해써요.",
              "rom": "eo-je ji-be-seo han-gu-geo-reul gong-bu-hae-sseo-yo.",
              "zh": "（過去式套用）昨天在家讀了韓文。",
              "listeningTip": "只要換成 어제 和句尾過去式 -았/었어요，就變日記句！"
            },
            {
              "id": "bd_5",
              "type": "sentence",
              "number": 5,
              "ko": "오늘 날씨가 좋아요. 그래서 기분이 좋아요.",
              "pron": "오늘 날씨가 조아요. 그래서 기부니 조아요.",
              "rom": "o-neul nal-ssi-ga jo-a-yo. geu-rae-seo gi-bu-ni jo-a-yo.",
              "zh": "（兩句接成短文）今天天氣很好，所以心情很好。",
              "listeningTip": "用「그래서（所以）」把兩句短句連起來，就開始像作文了！"
            },
            {
              "id": "bd_6",
              "type": "sentence",
              "number": 6,
              "ko": "주말에 피곤해요. 그래서 집에서 쉬어요.",
              "pron": "주마레 피곤해요. 그래서 지베서 쉬어요.",
              "rom": "ju-ma-re pi-gon-hae-yo. geu-rae-seo ji-be-seo swi-eo-yo.",
              "zh": "（兩句接成短文）週末很累，所以在家休息。",
              "listeningTip": "狀態句 ＋ 그래서 ＋ 行動句，最實用的初級作文萬用模板。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 3,
      "title": "地點、相對位置、動作地點與 하고",
      "pages": "64-65, 68-69 (+補充)",
      "sections": [
        {
          "id": "p64_65_locations",
          "page": "64-65",
          "title": "위치와 장소（地點與相對位置：方位詞練習）",
          "grammar": "N1은/는 N2 + 方位詞(앞/뒤/옆/안/밖/위/아래/오른쪽/왼쪽/건너편/근처) + 에 있다/없다 ｜ A하고 B 사이에 있다",
          "sourceNote": "註：依 vocab.js 第 3 課全部 12 個方位詞與地點單字編寫的練習句（非 p.64–65 原頁掃描題；若補傳照片可再替換為課本原圖題）。",
          "items": [
            {
              "id": "loc_1",
              "type": "practice",
              "number": 1,
              "focus": "옆 (旁邊)",
              "question": "은행이 어디에 있습니까?",
              "questionPron": "으냉이 어디에 이씀니까?",
              "questionRom": "eu-naeng-i eo-di-e is-seum-ni-kka?",
              "answer": "은행은 도서관 옆에 있습니다.",
              "answerPron": "으냉은 도서관 여페 이씀니다.",
              "answerRom": "eu-naeng-eun do-seo-gwan yeo-pe is-seum-ni-da.",
              "answerTemplate": "[地點1]은/는 [地點2] 옆에 있습니다.",
              "zh": "銀行在哪裡？／銀行在圖書館旁邊。",
              "listeningTip": "抓「어디에」問位置；옆 + 에 連音唸 [여페]。",
              "note": "靜態「在某處」用助詞 에，不用 에서；結尾只變化 있다 → 있습니다。"
            },
            {
              "id": "loc_2",
              "type": "practice",
              "number": 2,
              "focus": "옆 (旁邊)",
              "question": "식당이 어디에 있어요?",
              "questionPron": "식땅이 어디에 이써요?",
              "questionRom": "sik-dang-i eo-di-e is-seo-yo?",
              "answer": "식당은 커피숍 옆에 있어요.",
              "answerPron": "식땅은 커피숍 여페 이써요.",
              "answerRom": "sik-dang-eun keo-pi-syop yeo-pe is-seo-yo.",
              "answerTemplate": "[地點1]은/는 [地點2] 옆에 있어요.",
              "zh": "餐廳在哪裡？／餐廳在咖啡廳旁邊。",
              "listeningTip": "식당 緊音化 [식땅]；옆에 連音 [여페]。",
              "note": "口語 해요體：있습니까 → 있어요?；있습니다 → 있어요。"
            },
            {
              "id": "loc_3",
              "type": "practice",
              "number": 3,
              "focus": "앞 (前面)",
              "question": "우체국이 어디에 있습니까?",
              "questionPron": "우체구기 어디에 이씀니까?",
              "questionRom": "u-che-gu-gi eo-di-e is-seum-ni-kka?",
              "answer": "우체국은 학교 앞에 있습니다.",
              "answerPron": "우체구근 학꾜 아페 이씀니다.",
              "answerRom": "u-che-gu-geun hak-gyo a-pe is-seum-ni-da.",
              "answerTemplate": "[地點1]은/는 [地點2] 앞에 있습니다.",
              "zh": "郵局在哪裡？／郵局在學校前面。",
              "listeningTip": "앞 + 에 連音唸 [아페]（收尾 ㅍ 直接移過去）。",
              "note": "問句主詞用 이/가（우체국이），回答改為主題 은/는（우체국은）。"
            },
            {
              "id": "loc_4",
              "type": "practice",
              "number": 4,
              "focus": "앞 (前面)",
              "question": "공원이 어디에 있어요?",
              "questionPron": "공워니 어디에 이써요?",
              "questionRom": "gong-wo-ni eo-di-e is-seo-yo?",
              "answer": "공원은 기숙사 앞에 있어요.",
              "answerPron": "공워는 기숙싸 아페 이써요.",
              "answerRom": "gong-wo-neun gi-suk-sa a-pe is-seo-yo.",
              "answerTemplate": "[地點1]은/는 [地點2] 앞에 있어요.",
              "zh": "公園在哪裡？／公園在宿舍前面。",
              "listeningTip": "기숙사 內部 ㄱ+ㅅ 緊音化 [기숙싸]；앞에 [아페]。"
            },
            {
              "id": "loc_5",
              "type": "practice",
              "number": 5,
              "focus": "뒤 (後面)",
              "question": "기숙사가 어디에 있습니까?",
              "questionPron": "기숙싸가 어디에 이씀니까?",
              "questionRom": "gi-suk-sa-ga eo-di-e is-seum-ni-kka?",
              "answer": "기숙사는 도서관 뒤에 있습니다.",
              "answerPron": "기숙싸는 도서관 뒤에 이씀니다.",
              "answerRom": "gi-suk-sa-neun do-seo-gwan dwi-e is-seum-ni-da.",
              "answerTemplate": "[地點1]은/는 [地點2] 뒤에 있습니다.",
              "zh": "宿舍在哪裡？／宿舍在圖書館後面。",
              "listeningTip": "뒤 無收尾音，接 에 直接唸 [뒤에]。",
              "note": "기숙사 無收尾音 → 問句接 가（기숙사가），回答接 는（기숙사는）。"
            },
            {
              "id": "loc_6",
              "type": "practice",
              "number": 6,
              "focus": "뒤 (後面)",
              "question": "서점이 어디에 있어요?",
              "questionPron": "서저미 어디에 이써요?",
              "questionRom": "seo-jeo-mi eo-di-e is-seo-yo?",
              "answer": "서점은 백화점 뒤에 있어요.",
              "answerPron": "서저믄 배콰점 뒤에 이써요.",
              "answerRom": "seo-jeo-meun baek-hwa-jeom dwi-e is-seo-yo.",
              "answerTemplate": "[地點1]은/는 [地點2] 뒤에 있어요.",
              "zh": "書店在哪裡？／書店在百貨公司後面。",
              "listeningTip": "백화점 ㄱ+ㅎ 激音化 [배콰점]；뒤에 [뒤에]。"
            },
            {
              "id": "loc_7",
              "type": "practice",
              "number": 7,
              "focus": "건너편 (對面)",
              "question": "병원이 어디에 있습니까?",
              "questionPron": "병원이 어디에 이씀니까?",
              "questionRom": "byeong-wo-ni eo-di-e is-seum-ni-kka?",
              "answer": "병원은 약국 건너편에 있습니다.",
              "answerPron": "병원은 약꾹 건너펴네 이씀니다.",
              "answerRom": "byeong-wo-neun yak-guk geon-neo-pyeo-ne is-seum-ni-da.",
              "answerTemplate": "[地點1]은/는 [地點2] 건너편에 있습니다.",
              "zh": "醫院在哪裡？／醫院在藥局對面。",
              "listeningTip": "약국 ㄱ+ㄱ 緊音化 [약꾹]；건너편+에 連音 [건너펴네]。",
              "note": "건너편（對面）常見同義詞為 맞은편 [마즌편]。"
            },
            {
              "id": "loc_8",
              "type": "practice",
              "number": 8,
              "focus": "건너편 (對面)",
              "question": "영화관이 어디에 있어요?",
              "questionPron": "영화과니 어디에 이써요?",
              "questionRom": "yeong-hwa-gwa-ni eo-di-e is-seo-yo?",
              "answer": "영화관은 공원 건너편에 있어요.",
              "answerPron": "영화과는 공원 건너펴네 이써요.",
              "answerRom": "yeong-hwa-gwa-neun gong-won geon-neo-pyeo-ne is-seo-yo.",
              "answerTemplate": "[地點1]은/는 [地點2] 건너편에 있어요.",
              "zh": "電影院在哪裡？／電影院在公園對面。",
              "listeningTip": "抓「영화관」＋「건너편에 [건너펴네]」。"
            },
            {
              "id": "loc_9",
              "type": "practice",
              "number": 9,
              "focus": "사이 (之間)",
              "question": "약국이 어디에 있습니까?",
              "questionPron": "약꾸기 어디에 이씀니까?",
              "questionRom": "yak-gu-gi eo-di-e is-seum-ni-kka?",
              "answer": "약국은 병원하고 은행 사이에 있습니다.",
              "altAnswer": "약국은 병원과 은행 사이에 있습니다.",
              "answerPron": "약꾸근 병원하고 으냉 사이에 이씀니다.",
              "answerRom": "yak-gu-geun byeong-won-ha-go eu-naeng sa-i-e is-seum-ni-da.",
              "answerTemplate": "[地點]은/는 [A]하고 [B] 사이에 있습니다.",
              "zh": "藥局在哪裡？／藥局在醫院和銀行之間。",
              "listeningTip": "聽到兩個地點中間夾 하고（或 와/과），後面通常接 사이에。",
              "note": "用 하고 最簡單（不用管收尾音）；書面也常用 와/과（有收尾音 과、無收尾音 와）。"
            },
            {
              "id": "loc_10",
              "type": "practice",
              "number": 10,
              "focus": "사이 (之間)",
              "question": "커피숍이 어디에 있어요?",
              "questionPron": "커피쇼비 어디에 이써요?",
              "questionRom": "keo-pi-syo-bi eo-di-e is-seo-yo?",
              "answer": "커피숍은 서점하고 슈퍼마켓 사이에 있어요.",
              "altAnswer": "커피숍은 서점과 슈퍼마켓 사이에 있어요.",
              "answerPron": "커피쇼븐 서점하고 슈퍼마켇 싸이에 이써요.",
              "answerRom": "keo-pi-syo-beun seo-jeom-ha-go syu-peo-ma-ket sa-i-e is-seo-yo.",
              "answerTemplate": "[地點]은/는 [A]하고 [B] 사이에 있어요.",
              "zh": "咖啡廳在哪裡？／咖啡廳在書店和超市之間。",
              "listeningTip": "커피숍+은 連音 [커피쇼븐]；슈퍼마켓 ㅅ 收尾 [ㄷ] 遇 사 緊音化為 [슈퍼마켇 싸이에]。",
              "note": "記住兩點之間一定是：[A]하고 [B] 사이에 있어요。"
            },
            {
              "id": "loc_11",
              "type": "practice",
              "number": 11,
              "focus": "사이 (之間)",
              "question": "병원하고 은행 사이에 무엇이 있습니까?",
              "questionPron": "병원하고 으냉 사이에 무어시 이씀니까?",
              "questionRom": "byeong-won-ha-go eu-naeng sa-i-e mu-eo-si is-seum-ni-kka?",
              "answer": "약국이 있습니다.",
              "altAnswer": "병원하고 은행 사이에 약국이 있습니다.",
              "answerPron": "약꾸기 이씀니다.",
              "answerRom": "yak-gu-gi is-seum-ni-da.",
              "answerTemplate": "[地點]이/가 있습니다.",
              "zh": "醫院和銀行之間有什麼？／有藥局。",
              "listeningTip": "問「무엇이」不是問在哪裡，直接回答中間那個地點＋이/가 있습니다。",
              "note": "反射技巧：聽到「사이에 무엇이…?」不用重講整句，直接回「약국이 있어요/있습니다.」即可。"
            },
            {
              "id": "loc_12",
              "type": "practice",
              "number": 12,
              "focus": "오른쪽 (右邊)",
              "question": "도서관이 어디에 있습니까?",
              "questionPron": "도서과니 어디에 이씀니까?",
              "questionRom": "do-seo-gwa-ni eo-di-e is-seum-ni-kka?",
              "answer": "도서관은 학생 식당 오른쪽에 있습니다.",
              "answerPron": "도서과는 학쌩 식땅 오른쪼게 이씀니다.",
              "answerRom": "do-seo-gwa-neun hak-saeng sik-dang o-reun-jjo-ge is-seum-ni-da.",
              "answerTemplate": "[地點1]은/는 [地點2] 오른쪽에 있습니다.",
              "zh": "圖書館在哪裡？／圖書館在學生餐廳右邊。",
              "listeningTip": "오른쪽+에 連音唸 [오른쪼게]。",
              "note": "右邊 오른쪽 / 左邊 왼쪽，口訣：「右 오른 / 左 왼」，後接 쪽+에 → [쪼게]。"
            },
            {
              "id": "loc_13",
              "type": "practice",
              "number": 13,
              "focus": "왼쪽 (左邊)",
              "question": "슈퍼마켓이 어디에 있어요?",
              "questionPron": "슈퍼마케시 어디에 이써요?",
              "questionRom": "syu-peo-ma-ke-si eo-di-e is-seo-yo?",
              "answer": "슈퍼마켓은 우체국 왼쪽에 있어요.",
              "answerPron": "슈퍼마케슨 우체국 왼쪼게 이써요.",
              "answerRom": "syu-peo-ma-ke-seun u-che-guk oen-jjo-ge is-seo-yo.",
              "answerTemplate": "[地點1]은/는 [地點2] 왼쪽에 있어요.",
              "zh": "超市在哪裡？／超市在郵局左邊。",
              "listeningTip": "슈퍼마켓+이 連音 [슈퍼마케시]；왼쪽+에 連音 [왼쪼게]。"
            },
            {
              "id": "loc_14",
              "type": "practice",
              "number": 14,
              "focus": "안 (裡面)",
              "question": "사과가 어디에 있어요?",
              "questionPron": "사과가 어디에 이써요?",
              "questionRom": "sa-gwa-ga eo-di-e is-seo-yo?",
              "answer": "냉장고 안에 있어요.",
              "altAnswer": "사과는 냉장고 안에 있어요.",
              "answerPron": "냉장고 아네 이써요.",
              "answerRom": "naeng-jang-go a-ne is-seo-yo.",
              "answerTemplate": "[地點／容器] 안에 있어요.",
              "zh": "蘋果在哪裡？／在冰箱裡面。",
              "listeningTip": "안 + 에 連音唸 [아네]。",
              "note": "問東西或人的位置，句型跟問建築物一模一樣。"
            },
            {
              "id": "loc_15",
              "type": "practice",
              "number": 15,
              "focus": "밖 (外面)",
              "question": "학생들이 교실 안에 있습니까?",
              "questionPron": "학쌩드리 교실 아네 이씀니까?",
              "questionRom": "hak-saeng-deu-ri gyo-sil a-ne is-seum-ni-kka?",
              "answer": "아니요, 교실 밖에 있습니다.",
              "altAnswer": "아니요, 교실 안에 없습니다. 교실 밖에 있습니다.",
              "answerPron": "아니요, 교실 바께 이씀니다.",
              "answerRom": "a-ni-yo, gyo-sil ba-kke is-seum-ni-da.",
              "answerTemplate": "아니요, [地點] 밖에 있습니다.",
              "zh": "學生們在教室裡面嗎？／不，在教室外面。",
              "listeningTip": "밖 + 에 連音唸 [바께]（雙子音 ㄲ 整個移到 에）。",
              "note": "遇到是非問句（裡面嗎？），先說 아니요, 爭取 1 秒再接正確位置。"
            },
            {
              "id": "loc_16",
              "type": "practice",
              "number": 16,
              "focus": "위 (上面)",
              "question": "우유가 어디에 있어요?",
              "questionPron": "우유가 어디에 이써요?",
              "questionRom": "u-yu-ga eo-di-e is-seo-yo?",
              "answer": "책상 위에 있어요.",
              "altAnswer": "우유는 책상 위에 있어요.",
              "answerPron": "책쌍 위에 이써요.",
              "answerRom": "chaek-sang wi-e is-seo-yo.",
              "answerTemplate": "[東西] 위에 있어요.",
              "zh": "牛奶在哪裡？／在書桌上面。",
              "listeningTip": "책상 [책쌍]；위 無收尾音，直接唸 [위에]。"
            },
            {
              "id": "loc_17",
              "type": "practice",
              "number": 17,
              "focus": "아래 (下面)",
              "question": "가방이 책상 위에 있어요?",
              "questionPron": "가방이 책쌍 위에 이써요?",
              "questionRom": "ga-bang-i chaek-sang wi-e is-seo-yo?",
              "answer": "아니요, 책상 아래에 있어요.",
              "altAnswer": "아니요, 책상 밑에 있어요.",
              "answerPron": "아니요, 책쌍 아래에 이써요.",
              "answerRom": "a-ni-yo, chaek-sang a-rae-e is-seo-yo.",
              "answerTemplate": "아니요, [東西] 아래에 있어요.",
              "zh": "包包在書桌上面嗎？／不，在書桌下面。",
              "listeningTip": "抓反義詞：위（上）↔ 아래（下，口語也常說 밑에 [미테]）。",
              "note": "아래 是第 3 課單字表用詞；替換詞 밑 + 에 連音唸 [미테]。"
            },
            {
              "id": "loc_18",
              "type": "practice",
              "number": 18,
              "focus": "근처 (附近)",
              "question": "집 근처에 슈퍼마켓이 있어요?",
              "questionPron": "집 근처에 슈퍼마케시 이써요?",
              "questionRom": "jip geun-cheo-e syu-peo-ma-ke-si is-seo-yo?",
              "answer": "네, 집 근처에 있어요.",
              "altAnswer": "아니요, 집 근처에 없어요.",
              "answerPron": "네, 집 근처에 이써요.",
              "answerRom": "ne, jip geun-cheo-e is-seo-yo.",
              "answerTemplate": "네, [地點] 근처에 있어요. / 아니요, 없어요.",
              "zh": "家附近有超市嗎？／是的，家附近有。",
              "listeningTip": "聽到「근처에 … 있어요?」是問「附近有沒有…」，先答 네 / 아니요。"
            },
            {
              "id": "loc_19",
              "type": "practice",
              "number": 19,
              "focus": "건너편 / 없다 (對面／不在)",
              "question": "식당이 은행 옆에 있습니까?",
              "questionPron": "식땅이 으냉 여페 이씀니까?",
              "questionRom": "sik-dang-i eu-naeng yeo-pe is-seum-ni-kka?",
              "answer": "아니요, 은행 옆에 없습니다. 은행 건너편에 있습니다.",
              "altAnswer": "아니요, 은행 건너편에 있습니다.",
              "answerPron": "아니요, 으냉 여페 업씀니다. 으냉 건너펴네 이씀니다.",
              "answerRom": "a-ni-yo, eu-naeng yeo-pe eop-seum-ni-da. eu-naeng geon-neo-pyeo-ne is-seum-ni-da.",
              "answerTemplate": "아니요, [A] [錯的位置]에 없습니다. [對的位置]에 있습니다.",
              "zh": "餐廳在銀行旁邊嗎？／不，不在銀行旁邊。在銀行對面。",
              "listeningTip": "없습니다 雙收尾 ㅄ 唸 [업씀니다]；口語可直接短答「아니요, 건너편에 있어요.」。",
              "note": "練習先否認「아니요,」再補對的位置，不必硬憋三句。"
            },
            {
              "id": "loc_20",
              "type": "practice",
              "number": 20,
              "focus": "옆 / 무엇 (旁邊有什麼)",
              "question": "학교 옆에 무엇이 있습니까?",
              "questionPron": "학꾜 여페 무어시 이씀니까?",
              "questionRom": "hak-gyo yeo-pe mu-eo-si is-seum-ni-kka?",
              "answer": "학교 옆에 우체국이 있습니다.",
              "altAnswer": "우체국이 있습니다.",
              "answerPron": "학꾜 여페 우체구기 이씀니다.",
              "answerRom": "hak-gyo yeo-pe u-che-gu-gi is-seum-ni-da.",
              "answerTemplate": "[地點1] 옆에 [地點2]이/가 있습니다.",
              "zh": "學校旁邊有什麼？／學校旁邊有郵局。",
              "listeningTip": "聽到「옆에 무엇이…」只要回答旁邊是什麼東西／建築即可。"
            }
          ]
        },
        {
          "id": "p68_hago",
          "page": 68,
          "title": "N하고 例句與練習",
          "grammar": "N하고 (和/跟)、에 있다 (在……)、이/가",
          "items": [
            {
              "id": "p68_ex1",
              "type": "example",
              "question": "공원에 누가 있습니까?",
              "questionPron": "공워네 누가 이씀니까?",
              "questionRom": "gong-wo-ne nu-ga is-seum-ni-kka?",
              "answer": "마이클 씨하고 안나 씨가 있습니다.",
              "answerPron": "마이클 씨하고 안나 씨가 이씀니다.",
              "answerRom": "ma-i-keul ssi-ha-go an-na ssi-ga is-seum-ni-da.",
              "zh": "公園裡有誰？／有麥可和安娜。"
            },
            {
              "id": "p68_ex2",
              "type": "example",
              "question": "도서관에 무엇이 있습니까?",
              "questionPron": "도서과네 무어시 이씀니까?",
              "questionRom": "do-seo-gwa-ne mu-eo-si is-seum-ni-kka?",
              "answer": "도서관에 책상하고 컴퓨터가 있습니다.",
              "answerPron": "도서과네 책쌍하고 컴퓨터가 이씀니다.",
              "answerRom": "do-seo-gwa-ne chaek-sang-ha-go keom-pyu-teo-ga is-seum-ni-da.",
              "zh": "圖書館裡有什麼？／有書桌和電腦。"
            },
            {
              "id": "p68_ex3",
              "type": "example",
              "question": "집에 무엇이 있습니까?",
              "questionPron": "지베 무어시 이씀니까?",
              "questionRom": "ji-be mu-eo-si is-seum-ni-kka?",
              "answer": "집에 텔레비전하고 침대가 있습니다.",
              "answerPron": "지베 텔레비전하고 침대가 이씀니다.",
              "answerRom": "ji-be tel-le-bi-jeon-ha-go chim-dae-ga is-seum-ni-da.",
              "zh": "家裡有什麼？／有電視和床。"
            },
            {
              "id": "p68_1",
              "type": "practice",
              "number": 1,
              "question": "무엇이 있습니까?",
              "questionPron": "무어시 이씀니까?",
              "questionRom": "mu-eo-si is-seum-ni-kka?",
              "answer": "안경하고 우유가 있습니다.",
              "answerPron": "안경하고 우유가 이씀니다.",
              "answerRom": "an-gyeong-ha-go u-yu-ga is-seum-ni-da.",
              "zh": "有什麼？／有眼鏡和牛奶。"
            },
            {
              "id": "p68_2",
              "type": "practice",
              "number": 2,
              "question": "책상에 무엇이 있습니까?",
              "questionPron": "책쌍에 무어시 이씀니까?",
              "questionRom": "chaek-sang-e mu-eo-si is-seum-ni-kka?",
              "answer": "책상에 사과하고 바나나가 있습니다.",
              "answerPron": "책쌍에 사과하고 바나나가 이씀니다.",
              "answerRom": "chaek-sang-e sa-gwa-ha-go ba-na-na-ga is-seum-ni-da.",
              "zh": "書桌上有什麼？／有蘋果和香蕉。"
            },
            {
              "id": "p68_3",
              "type": "practice",
              "number": 3,
              "question": "가방에 무엇이 있습니까?",
              "questionPron": "가방에 무어시 이씀니까?",
              "questionRom": "ga-bang-e mu-eo-si is-seum-ni-kka?",
              "answer": "가방에 사전하고 지우개하고 연필이 있습니다.",
              "altAnswer": "가방에 사전, 지우개하고 연필이 있습니다.",
              "answerPron": "가방에 사전하고 지우개하고 연피리 이씀니다.",
              "answerRom": "ga-bang-e sa-jeon-ha-go ji-u-gae-ha-go yeon-pi-ri is-seum-ni-da.",
              "zh": "包包裡有什麼？／有字典、橡皮擦和鉛筆。",
              "note": "필 有墊字 ㄹ，最後接 이；列三項時可全部用 하고，也可前面換逗號只留最後一個 하고。"
            },
            {
              "id": "p68_4",
              "type": "practice",
              "number": 4,
              "question": "교실에 무엇이 있습니까?",
              "questionPron": "교시레 무어시 이씀니까?",
              "questionRom": "gyo-si-re mu-eo-si is-seum-ni-kka?",
              "answer": "교실에 책상하고 의자가 있습니다.",
              "answerPron": "교시레 책쌍하고 의자가 이씀니다.",
              "answerRom": "gyo-si-re chaek-sang-ha-go ui-ja-ga is-seum-ni-da.",
              "zh": "教室裡有什麼？／有書桌和椅子。"
            },
            {
              "id": "p68_5",
              "type": "practice",
              "number": 5,
              "question": "극장에 누가 있습니까?",
              "questionPron": "극짱에 누가 이씀니까?",
              "questionRom": "geuk-jang-e nu-ga is-seum-ni-kka?",
              "answer": "극장에 니콜 씨하고 필립 씨가 있습니다.",
              "answerPron": "극짱에 니콜 씨하고 필립 씨가 이씀니다.",
              "answerRom": "geuk-jang-e ni-kol ssi-ha-go pil-lip ssi-ga is-seum-ni-da.",
              "zh": "電影院裡有誰？／有妮可和菲利普。"
            }
          ]
        },
        {
          "id": "p69_dialogue",
          "page": 69,
          "title": "대화해 봅시다（敏洙在哪裡）",
          "dialogue": [
            {
              "speaker": "카일",
              "ko": "민수 씨가 식당에 있습니까?",
              "pron": "민수 씨가 식땅에 이씀니까?",
              "rom": "min-su ssi-ga sik-dang-e is-seum-ni-kka?",
              "zh": "敏洙在餐廳嗎？"
            },
            {
              "speaker": "제인",
              "ko": "아니요, 식당에 없습니다.",
              "pron": "아니요, 식땅에 업씀니다.",
              "rom": "a-ni-yo, sik-dang-e eop-seum-ni-da.",
              "zh": "不，不在餐廳。"
            },
            {
              "speaker": "카일",
              "ko": "민수 씨가 어디에 있습니까?",
              "pron": "민수 씨가 어디에 이씀니까?",
              "rom": "min-su ssi-ga eo-di-e is-seum-ni-kka?",
              "zh": "敏洙在哪裡？"
            },
            {
              "speaker": "제인",
              "ko": "교실에 있습니다.",
              "pron": "교시레 이씀니다.",
              "rom": "gyo-si-re is-seum-ni-da.",
              "zh": "在教室裡。"
            },
            {
              "speaker": "카일",
              "ko": "교실이 어디에 있습니까?",
              "pron": "교시리 어디에 이씀니까?",
              "rom": "gyo-si-ri eo-di-e is-seum-ni-kka?",
              "zh": "教室在哪裡？"
            },
            {
              "speaker": "제인",
              "ko": "교실은 도서관 옆에 있습니다.",
              "pron": "교시른 도서관 여페 이씀니다.",
              "rom": "gyo-si-reun do-seo-gwan yeo-pe is-seum-ni-da.",
              "zh": "教室在圖書館旁邊。"
            },
            {
              "speaker": "카일",
              "ko": "교실에 무엇이 있습니까?",
              "pron": "교시레 무어시 이씀니까?",
              "rom": "gyo-si-re mu-eo-si is-seum-ni-kka?",
              "zh": "教室裡有什麼？"
            },
            {
              "speaker": "제인",
              "ko": "교실에 책상하고 의자가 있습니다.",
              "pron": "교시레 책쌍하고 의자가 이씀니다.",
              "rom": "gyo-si-re chaek-sang-ha-go ui-ja-ga is-seum-ni-da.",
              "zh": "教室裡有書桌和椅子。"
            }
          ],
          "items": [
            {
              "id": "p69_q1",
              "type": "qa",
              "number": 1,
              "question": "민수 씨가 식당에 있습니까?",
              "questionPron": "민수 씨가 식땅에 이씀니까?",
              "questionRom": "min-su ssi-ga sik-dang-e is-seum-ni-kka?",
              "answer": "아니요, 식당에 없습니다.",
              "answerPron": "아니요, 식땅에 업씀니다.",
              "answerRom": "a-ni-yo, sik-dang-e eop-seum-ni-da.",
              "zh": "敏洙在餐廳嗎？／不，不在餐廳。"
            },
            {
              "id": "p69_q2",
              "type": "qa",
              "number": 2,
              "question": "민수 씨는 어디에 있습니까?",
              "questionPron": "민수 씨는 어디에 이씀니까?",
              "questionRom": "min-su ssi-neun eo-di-e is-seum-ni-kka?",
              "answer": "교실에 있습니다.",
              "answerPron": "교시레 이씀니다.",
              "answerRom": "gyo-si-re is-seum-ni-da.",
              "zh": "敏洙在哪裡？／在教室裡。"
            },
            {
              "id": "p69_q3",
              "type": "qa",
              "number": 3,
              "question": "교실은 도서관 안에 있습니까?",
              "questionPron": "교시른 도서관 아네 이씀니까?",
              "questionRom": "gyo-si-reun do-seo-gwan a-ne is-seum-ni-kka?",
              "answer": "아니요, 도서관 옆에 있습니다.",
              "answerPron": "아니요, 도서관 여페 이씀니다.",
              "answerRom": "a-ni-yo, do-seo-gwan yeo-pe is-seum-ni-da.",
              "zh": "教室在圖書館裡面嗎？／不，在圖書館旁邊。"
            },
            {
              "id": "p69_q4",
              "type": "qa",
              "number": 4,
              "question": "교실에 무엇이 있습니까?",
              "questionPron": "교시레 무어시 이씀니까?",
              "questionRom": "gyo-si-re mu-eo-si is-seum-ni-kka?",
              "answer": "책상하고 의자가 있습니다.",
              "answerPron": "책쌍하고 의자가 이씀니다.",
              "answerRom": "chaek-sang-ha-go ui-ja-ga is-seum-ni-da.",
              "zh": "教室裡有什麼？／有書桌和椅子。"
            }
          ]
        },
        {
          "id": "l3_action_place",
          "page": "3課補充",
          "title": "동작과 장소（動作＋地點：에 가다 vs 에서 動作・지금）",
          "grammar": "去／在某地（靜態・移動）→ 에 가다 / 에 있다 ｜ 在某地做動作（動態）→ 에서 [動詞]",
          "sourceNote": "註：依 vocab.js 第 3 課（補齊 지금）與第 4 課常見動詞編寫的補充練習（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l3a_1",
              "type": "practice",
              "number": 1,
              "focus": "지금 / 에 있다",
              "question": "지금 어디에 있습니까?",
              "questionPron": "지금 어디에 이씀니까?",
              "questionRom": "ji-geum eo-di-e is-seum-ni-kka?",
              "answer": "지금 도서관에 있습니다.",
              "altAnswer": "지금 집에 있어요.",
              "answerPron": "지금 도서과네 이씀니다.",
              "answerRom": "ji-geum do-seo-gwa-ne is-seum-ni-da.",
              "answerTemplate": "지금 [地點]에 있습니다 / 있어요.",
              "zh": "現在在哪裡？／現在在圖書館。",
              "listeningTip": "聽到「지금 어디에…?」問的是「現在在哪裡」，直接答「[地點]에 있어요/있습니다」。",
              "note": "靜態存在用 에，不用 에서。"
            },
            {
              "id": "l3a_2",
              "type": "practice",
              "number": 2,
              "focus": "에 가다 (去哪裡)",
              "question": "지금 어디에 가요?",
              "questionPron": "지금 어디에 가요?",
              "questionRom": "ji-geum eo-di-e ga-yo?",
              "answer": "은행하고 우체국에 가요.",
              "altAnswer": "학교에 가요.",
              "answerPron": "으냉하고 우체구게 가요.",
              "answerRom": "eu-naeng-ha-go u-che-gu-ge ga-yo.",
              "answerTemplate": "[地點]에 가요 / 갑니다.",
              "zh": "現在要去哪裡？／要去銀行和郵局。",
              "listeningTip": "句尾是 가요（去）→ 目的地助詞固定用 에。",
              "note": "去銀行、郵局、學校等目的地都接 에。"
            },
            {
              "id": "l3a_3",
              "type": "practice",
              "number": 3,
              "focus": "에서 + 공부하다",
              "question": "어디에서 공부해요?",
              "questionPron": "어디에서 공부해요?",
              "questionRom": "eo-di-e-seo gong-bu-hae-yo?",
              "answer": "도서관에서 공부해요.",
              "altAnswer": "교실에서 공부합니다.",
              "answerPron": "도서과네서 공부해요.",
              "answerRom": "do-seo-gwa-ne-seo gong-bu-hae-yo.",
              "answerTemplate": "[地點]에서 공부해요.",
              "zh": "在哪裡讀書？／在圖書館讀書。",
              "listeningTip": "抓「어디에서」＋動作「공부해요」→ 回答也要用 에서。",
              "note": "做動作（讀書／吃飯／運動）的地點一律用 에서。"
            },
            {
              "id": "l3a_4",
              "type": "practice",
              "number": 4,
              "focus": "에서 + 먹다",
              "question": "어디에서 식사합니까?",
              "questionPron": "어디에서 식싸함니까?",
              "questionRom": "eo-di-e-seo sik-sa-ham-ni-kka?",
              "answer": "식당에서 식사합니다.",
              "altAnswer": "집에서 밥을 먹어요.",
              "answerPron": "식땅에서 식싸함니다.",
              "answerRom": "sik-dang-e-seo sik-sa-ham-ni-da.",
              "answerTemplate": "[地點]에서 식사합니다 / 먹어요.",
              "zh": "在哪裡用餐？／在餐廳用餐。",
              "listeningTip": "식당 緊音化 [식땅]；식사 緊音化 [식싸]。"
            },
            {
              "id": "l3a_5",
              "type": "practice",
              "number": 5,
              "focus": "에서 + 산책하다",
              "question": "공원에서 무엇을 해요?",
              "questionPron": "공워네서 무어슬 해요?",
              "questionRom": "gong-wo-ne-seo mu-eo-seul hae-yo?",
              "answer": "공원에서 산책해요.",
              "altAnswer": "산책해요.",
              "answerPron": "공워네서 산채캐요.",
              "answerRom": "gong-wo-ne-seo san-chae-kae-yo.",
              "answerTemplate": "[地點]에서 [動作 -아요/어요/해요].",
              "zh": "在公園做什麼？／在公園散步。",
              "listeningTip": "산책 + 해요 ㄱ+ㅎ 激音化 [산채캐요]。"
            },
            {
              "id": "l3a_6",
              "type": "practice",
              "number": 6,
              "focus": "에서 + 쇼핑하다",
              "question": "백화점에서 쇼핑해요?",
              "questionPron": "배콰저메서 쇼핑해요?",
              "questionRom": "baek-hwa-jeo-me-seo syo-ping-hae-yo?",
              "answer": "아니요, 슈퍼마켓에서 쇼핑해요.",
              "altAnswer": "네, 백화점에서 쇼핑해요.",
              "answerPron": "아니요, 슈퍼마케세서 쇼핑해요.",
              "answerRom": "a-ni-yo, syu-peo-ma-ke-se-seo syo-ping-hae-yo.",
              "answerTemplate": "네, [地點]에서 쇼핑해요. / 아니요, [另一地點]에서 해요.",
              "zh": "在百貨公司購物嗎？／不，在超市購物。",
              "listeningTip": "백화점 [배콰점]；슈퍼마켓+에서 連音 [슈퍼마케세서]。"
            },
            {
              "id": "l3a_7",
              "type": "practice",
              "number": 7,
              "focus": "에서 + 마시다",
              "question": "커피숍에서 무엇을 마십니까?",
              "questionPron": "커피쇼베서 무어슬 마심니까?",
              "questionRom": "keo-pi-syo-be-seo mu-eo-seul ma-sim-ni-kka?",
              "answer": "커피숍에서 커피를 마십니다.",
              "altAnswer": "우유를 마셔요.",
              "answerPron": "커피쇼베서 커피를 마심니다.",
              "answerRom": "keo-pi-syo-be-seo keo-pi-reul ma-sim-ni-da.",
              "answerTemplate": "[飲料]을/를 마십니다 / 마셔요.",
              "zh": "在咖啡廳喝什麼？／在咖啡廳喝咖啡。",
              "listeningTip": "聽到「마십니까 / 마셔요」直接回飲料名稱＋마십니다/마셔요。"
            },
            {
              "id": "l3a_8",
              "type": "practice",
              "number": 8,
              "focus": "앞에서 + 만나다",
              "question": "극장 앞에서 친구를 만나요?",
              "questionPron": "극짱 아페서 친구를 만나요?",
              "questionRom": "geuk-jang a-pe-seo chin-gu-reul man-na-yo?",
              "answer": "네, 극장 앞에서 만나요. 그리고 영화관에서 영화를 봐요.",
              "altAnswer": "아니요, 약국 앞에서 만나요.",
              "answerPron": "네, 극짱 아페서 만나요. 그리고 영화과네서 영화를 봐요.",
              "answerRom": "ne, geuk-jang a-pe-seo man-na-yo. geu-ri-go yeong-hwa-gwa-ne-seo yeong-hwa-reul bwa-yo.",
              "answerTemplate": "네, [地點] 앞에서 만나요.",
              "zh": "在電影院前面見朋友嗎？／是的，在電影院前面見面，然後去電影院看電影。",
              "listeningTip": "方位詞後面也可以直接接 에서（앞에서「在前面做動作」）。",
              "note": "靜態「在前面」用 앞에；動態「在前面見面」用 앞에서！"
            }
          ]
        }
      ]
    },
    {
      "lesson": 4,
      "title": "日常對話：聽說讀寫、跳舞學習與場所",
      "pages": "4課",
      "sections": [
        {
          "id": "l4_daily_conv",
          "page": "4課",
          "title": "일상 대화（聽・說・讀・寫・跳舞・學習・常用場所）",
          "grammar": "V-(ㅂ/습)니다 / V-아/어요 ｜ 을/를 (受詞) ｜ 에서 (動作地點) ｜ 에 가다/오다/다니다 ｜ ㄷ·ㄹ·으·르 不規則",
          "sourceNote": "註：依 vocab.js 第 4 課全部動詞、名詞與場所編寫的練習句（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l4_1",
              "type": "practice",
              "number": 1,
              "focus": "듣다 (聽・ㄷ不規則)",
              "question": "지금 무엇을 들어요?",
              "questionPron": "지금 무어슬 드러요?",
              "questionRom": "ji-geum mu-eo-seul deu-reo-yo?",
              "answer": "한국어 음악을 들어요.",
              "altAnswer": "음악을 듣습니다.",
              "answerPron": "한구거 으마글 드러요.",
              "answerRom": "han-gu-geo eu-ma-geul deu-reo-yo.",
              "answerTemplate": "[東西]을/를 들어요 / 듣습니다.",
              "zh": "現在在聽什麼？／在聽韓文音樂。",
              "listeningTip": "듣다 是 ㄷ 不規則：遇 -어요 變 [드러요]，遇 -습니다 維持 [듣씀니다]。",
              "note": "必記變化：듣다 → 듣습니다 / 들어요 / 듣지 않아요。"
            },
            {
              "id": "l4_2",
              "type": "practice",
              "number": 2,
              "focus": "말하다 (說)",
              "question": "수업에서 한국어로 말합니까?",
              "questionPron": "수어베서 한구거로 말함니까?",
              "questionRom": "su-eo-be-seo han-gu-geo-ro mal-ham-ni-kka?",
              "answer": "네, 한국어로 말해요.",
              "altAnswer": "아니요, 아직 조금만 말해요.",
              "answerPron": "네, 한구거로 말해요.",
              "answerRom": "ne, han-gu-geo-ro mal-hae-yo.",
              "answerTemplate": "네, [語言](으)로 말해요 / 말합니다.",
              "zh": "上課時用韓文說話嗎？／是的，用韓文說。",
              "listeningTip": "抓「수업（課程）」與「말합니까 / 말해요（說）」。",
              "note": "用什麼語言說話：한국어로 말해요（無收尾音或 ㄹ 接 로）。"
            },
            {
              "id": "l4_3",
              "type": "practice",
              "number": 3,
              "focus": "읽다 (讀・겹받침 ㄺ)",
              "question": "도서관에서 무엇을 읽습니까?",
              "questionPron": "도서과네서 무어슬 익씀니까?",
              "questionRom": "do-seo-gwa-ne-seo mu-eo-seul ik-seum-ni-kka?",
              "answer": "한국어 책을 읽어요.",
              "altAnswer": "책을 읽습니다.",
              "answerPron": "한구거 채글 일거요.",
              "answerRom": "han-gu-geo chae-geul il-geo-yo.",
              "answerTemplate": "[書／文章]을/를 읽어요 / 읽습니다.",
              "zh": "在圖書館讀什麼？／讀韓文書。",
              "listeningTip": "읽다 雙收尾 ㄺ：子音前 [익씀니다]，母音前連音 [일거요]（읽기則唸 [일끼]）。"
            },
            {
              "id": "l4_4",
              "type": "practice",
              "number": 4,
              "focus": "쓰다 (寫・으脫落)",
              "question": "공책에 무엇을 써요?",
              "questionPron": "공채게 무어슬 써요?",
              "questionRom": "gong-chae-ge mu-eo-seul sseo-yo?",
              "answer": "한국어 단어를 써요.",
              "altAnswer": "숙제를 씁니다.",
              "answerPron": "한구거 다너를 써요.",
              "answerRom": "han-gu-geo da-neo-reul sseo-yo.",
              "answerTemplate": "[內容]을/를 써요 / 씁니다.",
              "zh": "在筆記本上寫什麼？／寫韓文單字。",
              "listeningTip": "쓰다 去掉 ㅡ 加 어요 變成 [써요]；敬體 [씀니다]。"
            },
            {
              "id": "l4_5",
              "type": "practice",
              "number": 5,
              "focus": "춤추다 / 노래하다 (跳舞／唱歌)",
              "question": "노래방에서 노래해요?",
              "questionPron": "노래방에서 노래해요?",
              "questionRom": "no-rae-bang-e-seo no-rae-hae-yo?",
              "answer": "네, 노래해요. 그리고 친구들하고 춤춰요.",
              "altAnswer": "아니요, 춤추지 않아요. 노래만 해요.",
              "answerPron": "네, 노래해요. 그리고 친구들하고 춤춰요.",
              "answerRom": "ne, no-rae-hae-yo. geu-ri-go chin-gu-deul-ha-go chum-chwo-yo.",
              "answerTemplate": "네, 노래해요 / 춤춰요.",
              "zh": "在練歌房唱歌嗎？／是的，唱歌，然後跟朋友們跳舞。",
              "listeningTip": "춤추다 的 ㅜ+어요 縮約成 [춤춰요]；敬體 [춤춥니다]。"
            },
            {
              "id": "l4_6",
              "type": "practice",
              "number": 6,
              "focus": "공부하다 (學習)",
              "question": "오늘 어디에서 공부합니까?",
              "questionPron": "오늘 어디에서 공부함니까?",
              "questionRom": "o-neul eo-di-e-seo gong-bu-ham-ni-kka?",
              "answer": "학원에서 한국어를 공부합니다.",
              "altAnswer": "집에서 공부해요.",
              "answerPron": "하궈네서 한구거를 공부함니다.",
              "answerRom": "ha-gwo-ne-seo han-gu-geo-reul gong-bu-ham-ni-da.",
              "answerTemplate": "[地點]에서 [科目]을/를 공부해요 / 공부합니다.",
              "zh": "今天在哪裡學習？／在補習班學韓文。",
              "listeningTip": "학원+에서 連音 [하궈네서]。"
            },
            {
              "id": "l4_7",
              "type": "practice",
              "number": 7,
              "focus": "배우다 / 가르치다 (學／教)",
              "question": "마이클 씨는 한국어를 가르쳐요?",
              "questionPron": "마이클 씨는 한구거를 가르쳐요?",
              "questionRom": "ma-i-keul ssi-neun han-gu-geo-reul ga-reu-chyeo-yo?",
              "answer": "아니요, 가르치지 않아요. 한국어를 배워요.",
              "altAnswer": "선생님이 가르칩니다. 저는 배웁니다.",
              "answerPron": "아니요, 가르치지 아나요. 한구거를 배워요.",
              "answerRom": "a-ni-yo, ga-reu-chi-ji a-na-yo. han-gu-geo-reul bae-wo-yo.",
              "answerTemplate": "아니요, 가르치지 않아요. 배워요.",
              "zh": "麥可教韓文嗎？／不，不是教，是學韓文。",
              "listeningTip": "배우다 → [배워요 / 배움니다]；가르치다 → [가르쳐요 / 가르침니다]。"
            },
            {
              "id": "l4_8",
              "type": "practice",
              "number": 8,
              "focus": "이야기하다 (聊天)",
              "question": "지금 누구하고 이야기해요?",
              "questionPron": "지금 누구하고 이야기해요?",
              "questionRom": "ji-geum nu-gu-ha-go i-ya-gi-hae-yo?",
              "answer": "친구들하고 이야기해요.",
              "answerPron": "친구들하고 이야기해요.",
              "answerRom": "chin-gu-deul-ha-go i-ya-gi-hae-yo.",
              "answerTemplate": "[對象]하고 이야기해요.",
              "zh": "現在在跟誰聊天？／跟朋友們聊天。",
              "listeningTip": "聽到「누구하고」→ 回答「[對象]하고」＋同樣的動詞。"
            },
            {
              "id": "l4_9",
              "type": "practice",
              "number": 9,
              "focus": "숙제하다 / 자다 (做作業／睡覺)",
              "question": "오늘 숙제해요? 지금 자요?",
              "questionPron": "오늘 숙쩨해요? 지금 자요?",
              "questionRom": "o-neul suk-je-hae-yo? ji-geum ja-yo?",
              "answer": "아니요, 자지 않아요. 숙제해요.",
              "altAnswer": "네, 내일 왜 일찍 일어나요? 그래서 지금 자요.",
              "answerPron": "아니요, 자지 아나요. 숙쩨해요.",
              "answerRom": "a-ni-yo, ja-ji a-na-yo. suk-je-hae-yo.",
              "answerTemplate": "아니요, 자지 않아요. 숙제해요.",
              "zh": "今天在做作業嗎？現在在睡覺嗎？／不，沒在睡覺，在做作業。",
              "listeningTip": "왜 是「為什麼」；숙제 緊音化 [숙쩨]。"
            },
            {
              "id": "l4_10",
              "type": "practice",
              "number": 10,
              "focus": "요리하다 / 식사하다 (做菜／吃飯)",
              "question": "집에서 요리해요? 그러면 밖에서 식사해요?",
              "questionPron": "지베서 요리해요? 그러면 바께서 식싸해요?",
              "questionRom": "ji-be-seo yo-ri-hae-yo? geu-reo-myeon ba-kke-seo sik-sa-hae-yo?",
              "answer": "아니요, 집에서 요리하고 식사해요.",
              "altAnswer": "네, 집에서 요리해요.",
              "answerPron": "아니요, 지베서 요리하고 식싸해요.",
              "answerRom": "a-ni-yo, ji-be-seo yo-ri-ha-go sik-sa-hae-yo.",
              "answerTemplate": "[地點]에서 요리해요 / 식사해요.",
              "zh": "在家做菜嗎？那是在外面吃飯嗎？／不，在家做菜跟吃飯。",
              "listeningTip": "그러면 是「那麼／那樣的話」；식사 [식싸]。"
            },
            {
              "id": "l4_11",
              "type": "practice",
              "number": 11,
              "focus": "운동하다 (運動・體育館／操場)",
              "question": "어디에서 운동해요?",
              "questionPron": "어디에서 운동해요?",
              "questionRom": "eo-di-e-seo un-dong-hae-yo?",
              "answer": "체육관하고 운동장에서 운동해요.",
              "answerPron": "체육꽌하고 운동장에서 운동해요.",
              "answerRom": "che-yuk-gwan-ha-go un-dong-jang-e-seo un-dong-hae-yo.",
              "answerTemplate": "[地點]에서 운동해요.",
              "zh": "在哪裡運動？／在體育館和操場運動。",
              "listeningTip": "체육관 ㄱ+ㄱ 緊音化 [체육꽌]。"
            },
            {
              "id": "l4_12",
              "type": "practice",
              "number": 12,
              "focus": "청소하다 (打掃)",
              "question": "지금 청소합니까?",
              "questionPron": "지금 청소함니까?",
              "questionRom": "ji-geum cheong-so-ham-ni-kka?",
              "answer": "네, 집을 청소합니다.",
              "altAnswer": "아니요, 청소하지 않습니다.",
              "answerPron": "네, 지블 청소함니다.",
              "answerRom": "ne, ji-beul cheong-so-ham-ni-da.",
              "answerTemplate": "네, [地方]을/를 청소합니다.",
              "zh": "現在在打掃嗎？／是的，在打掃家裡。"
            },
            {
              "id": "l4_13",
              "type": "practice",
              "number": 13,
              "focus": "일하다 / 회사 / 다니다 (工作／公司)",
              "question": "어디에 다녀요? 회사에서 일해요?",
              "questionPron": "어디에 다녀요? 회사에서 일해요?",
              "questionRom": "eo-di-e da-nyeo-yo? hoe-sa-e-seo il-hae-yo?",
              "answer": "네, 회사에 다녀요. 거기에서 일해요.",
              "altAnswer": "아니요, 대사관에 다녀요.",
              "answerPron": "네, 회사에 다녀요. 거기에서 일해요.",
              "answerRom": "ne, hoe-sa-e da-nyeo-yo. geo-gi-e-seo il-hae-yo.",
              "answerTemplate": "네, [公司/學校]에 다녀요. 거기에서 일해요.",
              "zh": "在哪裡上班／上學？在公司工作嗎？／是的，在公司上班，在那裡工作。",
              "listeningTip": "다니다（來往／上班上學）接 에；일하다（工作）接 에서。",
              "note": "다니다 → 다닙니다 / 다녀요 / 다니지 않아요。",
              "answerType": "both"
            },
            {
              "id": "l4_14",
              "type": "practice",
              "number": 14,
              "focus": "비행기 / 공항 / 타다 (機場／搭飛機)",
              "question": "내일 공항에 가요?",
              "questionPron": "내일 공항에 가요?",
              "questionRom": "nae-il gong-hang-e ga-yo?",
              "answer": "네, 고향에 가요. 비행기를 타요.",
              "altAnswer": "아니요, 정류장에서 버스를 타요.",
              "answerPron": "네, 고향에 가요. 비행기를 타요.",
              "answerRom": "ne, go-hyang-e ga-yo. bi-haeng-gi-reul ta-yo.",
              "answerTemplate": "네, [地點]에 가요. [交通工具]을/를 타요.",
              "zh": "明天要去機場嗎？／是的，要回故鄉，搭飛機。",
              "listeningTip": "타다（搭乘）→ 탑니다 / 타요；정류장 [정뉴장]。"
            },
            {
              "id": "l4_15",
              "type": "practice",
              "number": 15,
              "focus": "기다리다 / 만나다 (等待／見面)",
              "question": "정류장에서 누구를 기다려요?",
              "questionPron": "정뉴장에서 누구를 기다려요?",
              "questionRom": "jeong-nyu-jang-e-seo nu-gu-reul gi-da-ryeo-yo?",
              "answer": "여기에서 친구들을 기다려요.",
              "answerPron": "여기에서 친구드를 기다려요.",
              "answerRom": "yeo-gi-e-seo chin-gu-deu-reul gi-da-ryeo-yo.",
              "answerTemplate": "[對象]을/를 기다려요.",
              "zh": "在公車站等誰？／在這裡等朋友們。",
              "listeningTip": "기다리다 → 기다립니다 / 기다려요；정류장 [정뉴장]。"
            },
            {
              "id": "l4_16",
              "type": "practice",
              "number": 16,
              "focus": "사다 / 문구점 / 편의점 (買／商店)",
              "question": "문구점하고 편의점에서 무엇을 사요?",
              "questionPron": "문구점하고 펴늬저메서 무어슬 사요?",
              "questionRom": "mun-gu-jeom-ha-go pyeo-nui-jeo-me-seo mu-eo-seul sa-yo?",
              "answer": "문구점에서 펜을 사요. 편의점에서 빵하고 우유를 사요.",
              "answerPron": "문구저메서 페늘 사요. 펴늬저메서 빵하고 우유를 사요.",
              "answerRom": "mun-gu-jeo-me-seo pe-neul sa-yo. pyeo-nui-jeo-me-seo ppang-ha-go u-yu-reul sa-yo.",
              "answerTemplate": "[地點]에서 [東西]을/를 사요.",
              "zh": "在文具店和便利商店買什麼？／在文具店買筆，在便利商店買麵包和牛奶。",
              "listeningTip": "편의점 [펴늬점]（口語常唸 [펴니점]）；注意賣東西 팔다 → 팝니다 / 팔아요。"
            },
            {
              "id": "l4_17",
              "type": "practice",
              "number": 17,
              "focus": "시장 / 옷 가게 / 쇼핑하다 (市場／服裝店)",
              "question": "저기 시장에서 쇼핑해요?",
              "questionPron": "저기 시장에서 쇼핑해요?",
              "questionRom": "jeo-gi si-jang-e-seo syo-ping-hae-yo?",
              "answer": "아니요, 저기 옷 가게에서 옷을 사요.",
              "answerPron": "아니요, 저기 옫 까게에서 오슬 사요.",
              "answerRom": "a-ni-yo, jeo-gi ot ga-ge-e-seo o-seul sa-yo.",
              "answerTemplate": "아니요, [地點]에서 쇼핑해요 / 사요.",
              "zh": "在那邊的市場購物嗎？／不，在那邊的服裝店買衣服。",
              "listeningTip": "옷 가게 ㅅ→ㄷ、ㄱ→ㄲ 唸 [옫 까게]；여기（這）/ 거기（那）/ 저기（那邊較遠）。"
            },
            {
              "id": "l4_18",
              "type": "practice",
              "number": 18,
              "focus": "자르다 / 미용실 (剪・르不規則)",
              "question": "미용실에서 머리를 잘라요?",
              "questionPron": "미용시레서 머리를 잘라요?",
              "questionRom": "mi-yong-si-re-seo meo-ri-reul jal-la-yo?",
              "answer": "네, 오늘 미용실에서 머리를 잘라요.",
              "answerPron": "네, 오늘 미용시레서 머리를 잘라요.",
              "answerRom": "ne, o-neul mi-yong-si-re-seo meo-ri-reul jal-la-yo.",
              "answerTemplate": "네, 미용실에서 머리를 잘라요.",
              "zh": "要去美容院剪頭髮嗎？／是的，今天要去美容院剪頭髮。",
              "listeningTip": "자르다 是 르 不規則：자릅니다 / 잘라요。"
            },
            {
              "id": "l4_19",
              "type": "practice",
              "number": 19,
              "focus": "주다 / 받다 (給／收到)",
              "question": "친구에게 선물을 줘요?",
              "questionPron": "친구에게 선무를 줘요?",
              "questionRom": "chin-gu-e-ge seon-mu-reul jwo-yo?",
              "answer": "네, 선물을 줘요. 친구가 선물을 받아요.",
              "answerPron": "네, 선무를 줘요. 친구가 선무를 바다요.",
              "answerRom": "ne, seon-mu-reul jwo-yo. chin-gu-ga seon-mu-reul ba-da-yo.",
              "answerTemplate": "[對象]에게 [東西]을/를 줘요 / 받아요.",
              "zh": "要給朋友禮物嗎？／是的，我給禮物，朋友收禮物。",
              "listeningTip": "주다 → 줍니다 / 줘요；받다 是規則 ㄷ：받습니다 / 받아요 [바다요]。"
            },
            {
              "id": "l4_20",
              "type": "practice",
              "number": 20,
              "focus": "드라마 / 좋아하다 / 박물관",
              "question": "박물관하고 한국 드라마를 좋아해요?",
              "questionPron": "방물관하고 한국 드라마를 조아해요?",
              "questionRom": "bang-mul-gwan-ha-go han-guk deu-ra-ma-reul jo-a-hae-yo?",
              "answer": "네, 한국 드라마를 아주 좋아해요.",
              "altAnswer": "박물관에 자주 가요.",
              "answerPron": "네, 한국 드라마를 아주 조아해요.",
              "answerRom": "ne, han-guk deu-ra-ma-reul a-ju jo-a-hae-yo.",
              "answerTemplate": "네, [東西]을/를 좋아해요.",
              "zh": "喜歡博物館和韓劇嗎？／是的，非常喜歡韓劇。",
              "listeningTip": "박물관 ㄱ+ㅁ 鼻音化 [방물관]；좋아하다 ㅎ脫落 [조아하다]。"
            },
            {
              "id": "l4_21",
              "type": "practice",
              "number": 21,
              "focus": "오다 / 여기 (來／這裡)",
              "question": "내일 여기에 와요?",
              "questionPron": "내일 여기에 와요?",
              "questionRom": "nae-il yeo-gi-e wa-yo?",
              "answer": "네, 내일 여기에 와요.",
              "altAnswer": "아니요, 내일 여기에 오지 않아요.",
              "answerPron": "네, 내일 여기에 와요.",
              "answerRom": "ne, nae-il yeo-gi-e wa-yo.",
              "answerTemplate": "네, [地點]에 와요 / 옵니다.",
              "zh": "明天會來這裡嗎？／是的，明天會來這裡。",
              "listeningTip": "오다 → 옵니다 / 와요 / 오지 않아요。"
            },
            {
              "id": "l4_22",
              "type": "practice",
              "number": 22,
              "focus": "팔다 (賣・ㄹ脫落)",
              "question": "이 가게에서 무엇을 팝니까?",
              "questionPron": "이 가게에서 무어슬 팜니까?",
              "questionRom": "i ga-ge-e-seo mu-eo-seul pam-ni-kka?",
              "answer": "빵하고 과일을 팝니다.",
              "altAnswer": "옷을 팔아요.",
              "answerPron": "빵하고 과이를 팜니다.",
              "answerRom": "ppang-ha-go gwa-i-reul pam-ni-da.",
              "answerTemplate": "[東西]을/를 팝니다 / 팔아요.",
              "zh": "這間店賣什麼？／賣麵包和水果。",
              "listeningTip": "팔다 遇 -ㅂ니다 脫落 ㄹ → [팜니다]；遇 -아요 保留 ㄹ → [파라요]。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 5,
      "title": "家族、形容詞、動作與自我介紹",
      "pages": "101-105 (+形容詞補充)",
      "sections": [
        {
          "id": "p101_listening",
          "page": 101,
          "title": "들어 봅시다（聽力問句：瑪莉與張偉）",
          "items": [
            {
              "id": "p101_1_1",
              "type": "listening_question",
              "number": 1,
              "question": "마리 씨는 어느 나라 사람입니까?",
              "questionPron": "마리 씨는 어느 나라 사라밈니까?",
              "questionRom": "ma-ri ssi-neun eo-neu na-ra sa-ra-mim-ni-kka?",
              "answerTemplate": "[國家] 사람입니다.",
              "zh": "瑪莉是哪國人？",
              "listeningTip": "抓國家名（如 한국、중국、일본、미국、프랑스）"
            },
            {
              "id": "p101_1_2",
              "type": "listening_question",
              "number": 2,
              "question": "마리 씨는 어디에서 무엇을 먹습니까?",
              "questionPron": "마리 씨는 어디에서 무어슬 먹씀니까?",
              "questionRom": "ma-ri ssi-neun eo-di-e-seo mu-eo-seul meok-seum-ni-kka?",
              "answerTemplate": "[地點]에서 [食物]을/를 먹습니다.",
              "zh": "瑪莉在哪裡吃什麼？",
              "listeningTip": "抓 ~에서 地點＋食物＋먹습니다"
            },
            {
              "id": "p101_1_3",
              "type": "listening_question",
              "number": 3,
              "question": "마리 씨는 무엇과 무엇을 좋아합니까?",
              "questionPron": "마리 씨는 무얻꽈 무어슬 조아함니까?",
              "questionRom": "ma-ri ssi-neun mu-eot-gwa mu-eo-seul jo-a-ham-ni-kka?",
              "answerTemplate": "[A]와/과 [B]을/를 좋아합니다.",
              "zh": "瑪莉喜歡什麼和什麼？",
              "listeningTip": "抓兩個名詞中間夾 와/과 或 하고，後接 좋아합니다"
            },
            {
              "id": "p101_1_4",
              "type": "listening_question",
              "number": 4,
              "question": "마리 씨는 무엇을 좋아하지 않습니까?",
              "questionPron": "마리 씨는 무어슬 조아하지 안씀니까?",
              "questionRom": "ma-ri ssi-neun mu-eo-seul jo-a-ha-ji an-seum-ni-kka?",
              "answerTemplate": "[東西]을/를 좋아하지 않습니다.",
              "zh": "瑪莉不喜歡什麼？",
              "listeningTip": "抓 좋아하지 않습니다 前面的名詞"
            },
            {
              "id": "p101_1_5",
              "type": "listening_question",
              "number": 5,
              "question": "마리 씨는 학교에서 무엇을 합니까?",
              "questionPron": "마리 씨는 학꾜에서 무어슬 함니까?",
              "questionRom": "ma-ri ssi-neun hak-gyo-e-seo mu-eo-seul ham-ni-kka?",
              "answerTemplate": "학교에서 [動作]합니다 / ㅂ니다 / 습니다.",
              "zh": "瑪莉在學校做什麼？",
              "listeningTip": "抓 학교에서 後面的動作"
            },
            {
              "id": "p101_2_1",
              "type": "true_false",
              "number": 1,
              "statement": "장위 씨는 영화를 좋아합니다.",
              "pron": "장위 씨는 영화를 조아함니다.",
              "rom": "jang-wi ssi-neun yeong-hwa-reul jo-a-ham-ni-da.",
              "zh": "張偉喜歡電影。"
            },
            {
              "id": "p101_2_2",
              "type": "true_false",
              "number": 2,
              "statement": "장위 씨의 아내는 한국어를 가르칩니다.",
              "pron": "장위 씨에 아내는 한구거를 가르침니다.",
              "rom": "jang-wi ssi-ui a-nae-neun han-gu-geo-reul ga-reu-chim-ni-da.",
              "zh": "張偉的妻子教韓語。"
            },
            {
              "id": "p101_2_3",
              "type": "true_false",
              "number": 3,
              "statement": "장위 씨의 아들과 딸은 대학생입니다.",
              "pron": "장위 씨에 아들과 따른 대학쌩임니다.",
              "rom": "jang-wi ssi-ui a-deul-gwa tta-reun dae-hak-saeng-im-ni-da.",
              "zh": "張偉的兒子和女兒都是大學生。"
            },
            {
              "id": "p101_2_4",
              "type": "true_false",
              "number": 4,
              "statement": "장위 씨의 아들은 중앙대학교에서 노래를 배웁니다.",
              "pron": "장위 씨에 아드른 중앙대학꾜에서 노래를 배움니다.",
              "rom": "jang-wi ssi-ui a-deu-reun jung-ang-dae-hak-gyo-e-seo no-rae-reul bae-um-ni-da.",
              "zh": "張偉的兒子在中央大學學唱歌。"
            },
            {
              "id": "p101_2_5",
              "type": "true_false",
              "number": 5,
              "statement": "장위 씨의 딸은 한국 드라마를 좋아합니다.",
              "pron": "장위 씨에 따른 한국 드라마를 조아함니다.",
              "rom": "jang-wi ssi-ui tta-reun han-guk deu-ra-ma-reul jo-a-ham-ni-da.",
              "zh": "張偉的女兒喜歡韓劇。"
            }
          ]
        },
        {
          "id": "p102_speaking",
          "page": 102,
          "title": "말해 봅시다（看圖糾正：-지 않습니다）",
          "grammar": "V-지 않습니다 (不……)",
          "items": [
            {
              "id": "p102_1",
              "type": "example",
              "number": 1,
              "characters": [
                "주영",
                "여동생"
              ],
              "question": "주영 씨가 사과를 먹습니까?",
              "questionPron": "주영 씨가 사과를 먹씀니까?",
              "questionRom": "ju-yeong ssi-ga sa-gwa-reul meok-seum-ni-kka?",
              "answer": "아니요, 사과를 먹지 않습니다. 주스를 마십니다. 주영 씨의 여동생이 사과를 먹습니다.",
              "answerPron": "아니요, 사과를 먹찌 안씀니다. 주스를 마심니다. 주영 씨에 여동생이 사과를 먹씀니다.",
              "answerRom": "a-ni-yo, sa-gwa-reul meok-ji an-seum-ni-da. ju-seu-reul ma-sim-ni-da. ju-yeong ssi-ui yeo-dong-saeng-i sa-gwa-reul meok-seum-ni-da.",
              "zh": "珠英吃蘋果嗎？／不，不吃蘋果。喝果汁。珠英的妹妹吃蘋果。"
            },
            {
              "id": "p102_2",
              "type": "practice",
              "number": 2,
              "characters": [
                "안나",
                "필립"
              ],
              "question": "안나 씨가 춤춥니까?",
              "questionPron": "안나 씨가 춤춤니까?",
              "questionRom": "an-na ssi-ga chum-chum-ni-kka?",
              "answer": "아니요, 춤추지 않습니다. 노래합니다. 필립 씨가 춤춥니다.",
              "answerPron": "아니요, 춤추지 안씀니다. 노래함니다. 필립 씨가 춤춤니다.",
              "answerRom": "a-ni-yo, chum-chu-ji an-seum-ni-da. no-rae-ham-ni-da. pil-lip ssi-ga chum-chum-ni-da.",
              "zh": "安娜跳舞嗎？／不，不跳舞。在唱歌。菲利普在跳舞。"
            },
            {
              "id": "p102_3",
              "type": "practice",
              "number": 3,
              "characters": [
                "어머니",
                "아버지"
              ],
              "question": "어머니가 운동합니까?",
              "questionPron": "어머니가 운동함니까?",
              "questionRom": "eo-meo-ni-ga un-dong-ham-ni-kka?",
              "answer": "아니요, 운동하지 않습니다. 요리합니다. 아버지가 운동합니다.",
              "answerPron": "아니요, 운동하지 안씀니다. 요리함니다. 아버지가 운동함니다.",
              "answerRom": "a-ni-yo, un-dong-ha-ji an-seum-ni-da. yo-ri-ham-ni-da. a-beo-ji-ga un-dong-ham-ni-da.",
              "zh": "媽媽運動嗎？／不，不運動。在做菜。爸爸在運動。"
            },
            {
              "id": "p102_4",
              "type": "practice",
              "number": 4,
              "characters": [
                "할아버지",
                "할머니"
              ],
              "question": "할아버지가 씁니까?",
              "questionPron": "하라버지가 씀니까?",
              "questionRom": "ha-ra-beo-ji-ga sseum-ni-kka?",
              "answer": "아니요, 쓰지 않습니다. 신문을 읽습니다. 할머니가 씁니다.",
              "answerPron": "아니요, 쓰지 안씀니다. 신무늘 익씀니다. 할머니가 씀니다.",
              "answerRom": "a-ni-yo, sseu-ji an-seum-ni-da. sin-mu-neul ik-seum-ni-da. hal-meo-ni-ga sseum-ni-da.",
              "zh": "爺爺在寫字嗎？／不，沒在寫字。在看報紙。奶奶在寫字。"
            },
            {
              "id": "p102_5",
              "type": "practice",
              "number": 5,
              "characters": [
                "다나카",
                "미호"
              ],
              "question": "다나카 씨가 가방을 삽니까?",
              "questionPron": "다나카 씨가 가방을 삼니까?",
              "questionRom": "da-na-ka ssi-ga ga-bang-eul sam-ni-kka?",
              "answer": "아니요, 사지 않습니다. 가방을 팝니다. 미호 씨가 가방을 삽니다.",
              "answerPron": "아니요, 사지 안씀니다. 가방을 팜니다. 미호 씨가 가방을 삼니다.",
              "answerRom": "a-ni-yo, sa-ji an-seum-ni-da. ga-bang-eul pam-ni-da. mi-ho ssi-ga ga-bang-eul sam-ni-da.",
              "zh": "田中買包包嗎？／不，不買。在賣包包。美穗在買包包。",
              "note": "팔다 遇到 ㅂ니다 時，ㄹ 會脫落變成 팝니다。"
            },
            {
              "id": "p102_6",
              "type": "practice",
              "number": 6,
              "characters": [
                "선생님",
                "마이클"
              ],
              "question": "선생님이 배웁니까?",
              "questionPron": "선생니미 배움니까?",
              "questionRom": "seon-saeng-ni-mi bae-um-ni-kka?",
              "answer": "아니요, 배우지 않습니다. 가르칩니다. 마이클 씨가 배웁니다.",
              "answerPron": "아니요, 배우지 안씀니다. 가르침니다. 마이클 씨가 배움니다.",
              "answerRom": "a-ni-yo, bae-u-ji an-seum-ni-da. ga-reu-chim-ni-da. ma-i-keul ssi-ga bae-um-ni-da.",
              "zh": "老師在學習嗎？／不，沒在學習。在教書。麥可在學習。"
            }
          ]
        },
        {
          "id": "p103_interview",
          "page": 103,
          "title": "친구에게 가족을 소개하십시오（完整訪談對話）",
          "items": [
            {
              "id": "p103_1",
              "type": "dialogue_pair",
              "question": "이름이 무엇입니까?",
              "questionPron": "이르미 무어심니까?",
              "questionRom": "i-reu-mi mu-eo-sim-ni-kka?",
              "answer": "김민수입니다.",
              "answerPron": "김민수임니다.",
              "answerRom": "gim-min-su-im-ni-da.",
              "answerTemplate": "[自己名字]입니다.",
              "zh": "名字是什麼？／我是金敏洙。"
            },
            {
              "id": "p103_2",
              "type": "dialogue_pair",
              "question": "고향이 어디입니까?",
              "questionPron": "고향이 어디임니까?",
              "questionRom": "go-hyang-i eo-di-im-ni-kka?",
              "answer": "부산입니다.",
              "answerPron": "부사님니다.",
              "answerRom": "bu-sa-nim-ni-da.",
              "answerTemplate": "[自己家鄉，如 타이베이]입니다.",
              "zh": "家鄉是哪裡？／是釜山。"
            },
            {
              "id": "p103_3",
              "type": "dialogue_pair",
              "question": "지금 어디에 삽니까?",
              "questionPron": "지금 어디에 삼니까?",
              "questionRom": "ji-geum eo-di-e sam-ni-kka?",
              "answer": "흑석동에 삽니다.",
              "answerPron": "흑썩똥에 삼니다.",
              "answerRom": "heuk-sseok-ttong-e sam-ni-da.",
              "answerTemplate": "[現在住的地方]에 삽니다.",
              "zh": "現在住在哪裡？／住在黑石洞。",
              "note": "這裡的 삽니다 是 살다（住），遇到 ㅂ니다 時 ㄹ 脫落。"
            },
            {
              "id": "p103_4",
              "type": "dialogue_pair",
              "question": "김민수 씨는 무엇을 좋아합니까?",
              "questionPron": "김민수 씨는 무어슬 조아함니까?",
              "questionRom": "gim-min-su ssi-neun mu-eo-seul jo-a-ham-ni-kka?",
              "answer": "저는 농구와 노래를 좋아합니다.",
              "answerPron": "저는 농구와 노래를 조아함니다.",
              "answerRom": "jeo-neun nong-gu-wa no-rae-reul jo-a-ham-ni-da.",
              "answerTemplate": "저는 [A]와/과 [B]을/를 좋아합니다.",
              "zh": "金敏洙喜歡什麼？／我喜歡籃球和唱歌。"
            },
            {
              "id": "p103_5",
              "type": "dialogue_pair",
              "question": "축구도 좋아합니까?",
              "questionPron": "축꾸도 조아함니까?",
              "questionRom": "chuk-gu-do jo-a-ham-ni-kka?",
              "answer": "네, 축구도 좋아합니다.",
              "answerPron": "네, 축꾸도 조아함니다.",
              "answerRom": "ne, chuk-gu-do jo-a-ham-ni-da.",
              "altAnswer": "아니요, 축구는 좋아하지 않습니다.",
              "zh": "也喜歡足球嗎？／是的，也喜歡足球。"
            },
            {
              "id": "p103_6",
              "type": "dialogue_pair",
              "question": "무엇을 좋아하지 않습니까?",
              "questionPron": "무어슬 조아하지 안씀니까?",
              "questionRom": "mu-eo-seul jo-a-ha-ji an-seum-ni-kka?",
              "answer": "컴퓨터 게임을 좋아하지 않습니다.",
              "answerPron": "컴퓨터 게이믈 조아하지 안씀니다.",
              "answerRom": "keom-pyu-teo ge-i-meul jo-a-ha-ji an-seum-ni-da.",
              "answerTemplate": "[不喜歡的東西]을/를 좋아하지 않습니다.",
              "zh": "不喜歡什麼？／不喜歡電腦遊戲。"
            },
            {
              "id": "p103_7",
              "type": "dialogue_pair",
              "question": "가족이 있습니까?",
              "questionPron": "가조기 이씀니까?",
              "questionRom": "ga-jo-gi is-seum-ni-kka?",
              "answer": "네, 있습니다. 아버지와 어머니와 동생이 있습니다.",
              "answerPron": "네, 이씀니다. 아버지와 어머니와 동생이 이씀니다.",
              "answerRom": "ne, is-seum-ni-da. a-beo-ji-wa eo-meo-ni-wa dong-saeng-i is-seum-ni-da.",
              "zh": "有家人嗎？／有的，有爸爸、媽媽和弟妹。"
            },
            {
              "id": "p103_8",
              "type": "dialogue_pair",
              "question": "(아버지 / 어머니)의 직업은 무엇입니까?",
              "questionPron": "(아버지 / 어머니)에 지거븐 무어심니까?",
              "questionRom": "(a-beo-ji / eo-meo-ni)-ui ji-geo-beun mu-eo-sim-ni-kka?",
              "answer": "회사원입니다.",
              "answerPron": "회사워님니다.",
              "answerRom": "hoe-sa-wo-nim-ni-da.",
              "answerTemplate": "[職業，如 선생님 / 요리사 / 자영업자]입니다.",
              "zh": "爸爸／媽媽的職業是什麼？／是上班族。"
            }
          ]
        },
        {
          "id": "p105_reading_qa",
          "page": 105,
          "title": "읽어 봅시다 — 閱讀後問答（對應 p. 104 王明短文）",
          "items": [
            {
              "id": "p105_1",
              "type": "qa",
              "number": 1,
              "question": "아버지의 직업은 무엇입니까?",
              "questionPron": "아버지에 지거븐 무어심니까?",
              "questionRom": "a-beo-ji-ui ji-geo-beun mu-eo-sim-ni-kka?",
              "answer": "회사원입니다.",
              "answerPron": "회사워님니다.",
              "answerRom": "hoe-sa-wo-nim-ni-da.",
              "zh": "爸爸的職業是什麼？／是上班族。"
            },
            {
              "id": "p105_2",
              "type": "qa",
              "number": 2,
              "question": "어머니의 직업은 무엇입니까?",
              "questionPron": "어머니에 지거븐 무어심니까?",
              "questionRom": "eo-meo-ni-ui ji-geo-beun mu-eo-sim-ni-kka?",
              "answer": "음악 선생님입니다.",
              "answerPron": "으막 선생니밈니다.",
              "answerRom": "eu-mak seon-saeng-ni-mim-ni-da.",
              "zh": "媽媽的職業是什麼？／是音樂老師。"
            },
            {
              "id": "p105_3",
              "type": "qa",
              "number": 3,
              "question": "누나는 어디에 다닙니까?",
              "questionPron": "누나는 어디에 다님니까?",
              "questionRom": "nu-na-neun eo-di-e da-nim-ni-kka?",
              "answer": "방송국에 다닙니다.",
              "answerPron": "방송구게 다님니다.",
              "answerRom": "bang-song-gu-ge da-nim-ni-da.",
              "zh": "姊姊在哪裡上班／上學？／在電視台（廣播電台）上班。"
            },
            {
              "id": "p105_4",
              "type": "qa",
              "number": 4,
              "question": "형은 대학교에서 무엇을 공부합니까?",
              "questionPron": "형은 대학꾜에서 무어슬 공부함니까?",
              "questionRom": "hyeong-eun dae-hak-gyo-e-seo mu-eo-seul gong-bu-ham-ni-kka?",
              "answer": "영화를 공부합니다.",
              "answerPron": "영화를 공부함니다.",
              "answerRom": "yeong-hwa-reul gong-bu-ham-ni-da.",
              "zh": "哥哥在大學讀什麼？／讀電影。"
            },
            {
              "id": "p105_5",
              "type": "qa",
              "number": 5,
              "question": "누가 운동을 좋아합니까?",
              "questionPron": "누가 운동을 조아함니까?",
              "questionRom": "nu-ga un-dong-eul jo-a-ham-ni-kka?",
              "answer": "왕명 씨가 운동을 좋아합니다.",
              "altAnswer": "저는 운동을 좋아합니다.",
              "answerPron": "왕명 씨가 운동을 조아함니다.",
              "answerRom": "wang-myeong ssi-ga un-dong-eul jo-a-ham-ni-da.",
              "zh": "誰喜歡運動？／王明（我）喜歡運動。"
            }
          ]
        },
        {
          "id": "l5_family_adj",
          "page": "5課補充",
          "title": "가족과 형용사（家族稱呼＋第 5 課形容詞全整理）",
          "grammar": "N이/가 + A(-ㅂ/습니다 / -아/어요) ｜ 反義詞配對記憶 ｜ ㅂ·으·ㄹ 變化",
          "sourceNote": "註：依 vocab.js 第 5 課全部家族詞彙與形容詞編寫的補充練習（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l5a_1",
              "type": "practice",
              "number": 1,
              "focus": "할아버지 / 할머니 / 외할아버지 / 외할머니",
              "question": "외할아버지하고 외할머니도 계세요?",
              "questionPron": "외하라버지하고 외할머니도 계세요?",
              "questionRom": "oe-ha-ra-beo-ji-ha-go oe-hal-meo-ni-do gye-se-yo?",
              "answer": "네, 할아버지, 할머니, 외할아버지, 외할머니가 다 있어요.",
              "answerPron": "네, 하라버지, 할머니, 외하라버지, 외할머니가 다 이써요.",
              "answerRom": "ne, ha-ra-beo-ji, hal-meo-ni, oe-ha-ra-beo-ji, oe-hal-meo-ni-ga da is-seo-yo.",
              "answerTemplate": "네, 다 계세요 / 있어요.",
              "zh": "外公和外婆也健在嗎？／是的，爺爺、奶奶、外公、外婆都在。",
              "listeningTip": "외(外) 加在前面就是母系長輩（外公、外婆）；계세요 是 있어요 的敬語。"
            },
            {
              "id": "l5a_2",
              "type": "practice",
              "number": 2,
              "focus": "오빠 / 언니 / 형 / 누나",
              "question": "형이나 누나가 있어요? 오빠나 언니가 있어요?",
              "questionPron": "형이나 누나가 이써요? 오빠나 언니가 이써요?",
              "questionRom": "hyeong-i-na nu-na-ga is-seo-yo? o-ppa-na eon-ni-ga is-seo-yo?",
              "answer": "저는 오빠하고 언니가 있어요.",
              "altAnswer": "저는 형하고 누나가 있어요.",
              "answerPron": "저는 오빠하고 언니가 이써요.",
              "answerRom": "jeo-neun o-ppa-ha-go eon-ni-ga is-seo-yo.",
              "answerTemplate": "저는 [兄姊弟妹]가 있어요.",
              "zh": "有哥哥或姊姊嗎？／（女生）我有哥哥和姊姊。（男生用 형 / 누나）",
              "note": "男生叫 형（哥）/ 누나（姊）；女生叫 오빠（哥）/ 언니（姊）。",
              "answerType": "yesno"
            },
            {
              "id": "l5a_3",
              "type": "practice",
              "number": 3,
              "focus": "남편 / 아내 / 주부 / 남동생",
              "question": "남동생하고 아내가 무슨 일을 해요?",
              "questionPron": "남동생하고 아내가 무스니를 해요?",
              "questionRom": "nam-dong-saeng-ha-go a-nae-ga mu-seu-ni-reul hae-yo?",
              "answer": "남동생은 고등학생이고 아내는 주부예요.",
              "altAnswer": "남편은 회사원이고 여동생은 중학생이에요.",
              "answerPron": "남동생은 고등학쌩이고 아내는 주부예요.",
              "answerRom": "nam-dong-saeng-eun go-deung-hak-saeng-i-go a-nae-neun ju-bu-ye-yo.",
              "answerTemplate": "[家人]은/는 [職業／學生]이에요 / 예요.",
              "zh": "弟弟和妻子做什麼？／弟弟是高中生，妻子是家庭主婦。"
            },
            {
              "id": "l5a_4",
              "type": "practice",
              "number": 4,
              "focus": "키가 크다 ↔ 키가 작다 (高↔矮)",
              "question": "오빠가 키가 커요?",
              "questionPron": "오빠가 키가 커요?",
              "questionRom": "o-ppa-ga ki-ga keo-yo?",
              "answer": "네, 키가 커요. 저는 키가 작아요.",
              "answerPron": "네, 키가 커요. 저는 키가 자가요.",
              "answerRom": "ne, ki-ga keo-yo. jeo-neun ki-ga ja-ga-yo.",
              "answerTemplate": "네, 키가 커요. / 아니요, 키가 작아요.",
              "zh": "哥哥個子高嗎？／是的，個子高。我個子矮。",
              "listeningTip": "크다（으脫落）→ 커요；작다（規則）→ 작아요 [자가요]。"
            },
            {
              "id": "l5a_5",
              "type": "practice",
              "number": 5,
              "focus": "뚱뚱하다 ↔ 날씬하다 (胖↔苗條)",
              "question": "여동생이 뚱뚱해요?",
              "questionPron": "여동생이 뚱뚱해요?",
              "questionRom": "yeo-dong-saeng-i ttung-ttung-hae-yo?",
              "answer": "아니요, 뚱뚱하지 않아요. 아주 날씬해요.",
              "answerPron": "아니요, 뚱뚱하지 아나요. 아주 날씬해요.",
              "answerRom": "a-ni-yo, ttung-ttung-ha-ji a-na-yo. a-ju nal-ssin-hae-yo.",
              "answerTemplate": "아니요, [反義形容詞]해요.",
              "zh": "妹妹胖嗎？／不，不胖，非常苗條。",
              "listeningTip": "하다 形容詞接 -아요/어요 都變 해요；否定接 -지 않아요。"
            },
            {
              "id": "l5a_6",
              "type": "practice",
              "number": 6,
              "focus": "길다 ↔ 짧다 (長↔短)",
              "question": "언니 머리가 길어요?",
              "questionPron": "언니 머리가 기러요?",
              "questionRom": "eon-ni meo-ri-ga gi-reo-yo?",
              "answer": "아니요, 길지 않아요. 짧아요.",
              "answerPron": "아니요, 길지 아나요. 짤바요.",
              "answerRom": "a-ni-yo, gil-ji a-na-yo. jjal-ba-yo.",
              "answerTemplate": "네, 길어요. / 아니요, 짧아요.",
              "zh": "姊姊的頭髮長嗎？／不，不長，很短。",
              "listeningTip": "길다 ㄹ脫落 → 깁니다 / 길어요 [기러요]；짧다 ㄼ → 짧습니다 [짤씀니다] / 짧아요 [짤바요]。"
            },
            {
              "id": "l5a_7",
              "type": "practice",
              "number": 7,
              "focus": "예쁘다 / 친절하다 (漂亮／親切)",
              "question": "선생님이 어때요?",
              "questionPron": "선생니미 어때요?",
              "questionRom": "seon-saeng-ni-mi eo-ttae-yo?",
              "answer": "예쁘고 친절해요.",
              "altAnswer": "아주 친절합니다.",
              "answerPron": "예쁘고 친절해요.",
              "answerRom": "ye-ppeu-go chin-jeol-hae-yo.",
              "answerTemplate": "[形容詞1]고 [形容詞2]해요 / 어요.",
              "zh": "老師怎麼樣？／又漂亮又親切。",
              "listeningTip": "聽到「어때요?」就是在問感覺／評價，直接丟形容詞就能回！"
            },
            {
              "id": "l5a_8",
              "type": "practice",
              "number": 8,
              "focus": "깨끗하다 ↔ 더럽다 (乾淨↔髒)",
              "question": "기숙사가 깨끗해요?",
              "questionPron": "기숙싸가 깨끄태요?",
              "questionRom": "gi-suk-sa-ga kkae-kkeu-tae-yo?",
              "answer": "네, 깨끗해요. 더럽지 않아요.",
              "altAnswer": "아니요, 조금 더러워요.",
              "answerPron": "네, 깨끄태요. 더럽찌 아나요.",
              "answerRom": "ne, kkae-kkeu-tae-yo. deo-reop-ji a-na-yo.",
              "answerTemplate": "네, 깨끗해요. / 아니요, 더러워요.",
              "zh": "宿舍乾淨嗎？／是的，很乾淨，不髒。",
              "listeningTip": "깨끗해요 激音化 [깨끄태요]；더럽다 是 ㅂ 不規則 → [더러워요]。"
            },
            {
              "id": "l5a_9",
              "type": "practice",
              "number": 9,
              "focus": "편하다 ↔ 불편하다 (舒服/方便↔不舒服)",
              "question": "새 구두가 편해요?",
              "questionPron": "새 구두가 편해요?",
              "questionRom": "sae gu-du-ga pyeon-hae-yo?",
              "answer": "아니요, 조금 불편해요.",
              "altAnswer": "네, 아주 편해요.",
              "answerPron": "아니요, 조금 불편해요.",
              "answerRom": "a-ni-yo, jo-geum bul-pyeon-hae-yo.",
              "answerTemplate": "네, 편해요. / 아니요, 불편해요.",
              "zh": "新皮鞋舒服嗎？／不，有點不舒服。",
              "listeningTip": "조금 是「一點點」；불- 否定字首：편하다 ↔ 불편하다。"
            },
            {
              "id": "l5a_10",
              "type": "practice",
              "number": 10,
              "focus": "비싸다 ↔ 싸다 (貴↔便宜)",
              "question": "이 가방이 비싸요?",
              "questionPron": "이 가방이 비싸요?",
              "questionRom": "i ga-bang-i bi-ssa-yo?",
              "answer": "아니요, 비싸지 않아요. 싸요.",
              "answerPron": "아니요, 비싸지 아나요. 싸요.",
              "answerRom": "a-ni-yo, bi-ssa-ji a-na-yo. ssa-yo.",
              "answerTemplate": "네, 비싸요. / 아니요, 싸요.",
              "zh": "這個包包貴嗎？／不，不貴，很便宜。"
            },
            {
              "id": "l5a_11",
              "type": "practice",
              "number": 11,
              "focus": "맛있다 ↔ 맛없다 (好吃↔難吃)",
              "question": "학생 식당 밥이 맛있어요?",
              "questionPron": "학쌩 식땅 바비 마시써요?",
              "questionRom": "hak-saeng sik-dang ba-bi ma-si-sseo-yo?",
              "answer": "네, 아주 맛있어요. 맛없지 않아요.",
              "altAnswer": "아니요, 조금 맛없어요.",
              "answerPron": "네, 아주 마시써요. 마덥찌 아나요.",
              "answerRom": "ne, a-ju ma-si-sseo-yo. ma-deop-ji a-na-yo.",
              "answerTemplate": "네, 맛있어요. / 아니요, 맛없어요.",
              "zh": "學生餐廳的飯好吃嗎？／是的，非常好吃，不難吃。",
              "listeningTip": "맛있어요 [마시써요/마디써요]；맛없어요 [마덥써요]（ㅄ+代表音）。"
            },
            {
              "id": "l5a_12",
              "type": "practice",
              "number": 12,
              "focus": "재미있다 ↔ 재미없다 (有趣↔無聊)",
              "question": "한국어 수업이 재미있어요?",
              "questionPron": "한구거 수어비 재미이써요?",
              "questionRom": "han-gu-geo su-eo-bi jae-mi-i-sseo-yo?",
              "answer": "네, 재미있어요. 재미없지 않아요.",
              "answerPron": "네, 재미이써요. 재미업찌 아나요.",
              "answerRom": "ne, jae-mi-i-sseo-yo. jae-mi-eop-ji a-na-yo.",
              "answerTemplate": "네, 재미있어요. / 아니요, 재미없어요.",
              "zh": "韓文課有趣嗎？／是的，很有趣，不無聊。"
            },
            {
              "id": "l5a_13",
              "type": "practice",
              "number": 13,
              "focus": "많다 ↔ 적다 (多↔少)",
              "question": "오늘 숙제가 많아요?",
              "questionPron": "오늘 숙쩨가 마나요?",
              "questionRom": "o-neul suk-je-ga ma-na-yo?",
              "answer": "아니요, 많지 않아요. 적어요.",
              "answerPron": "아니요, 만치 아나요. 저거요.",
              "answerRom": "a-ni-yo, man-chi a-na-yo. jeo-geo-yo.",
              "answerTemplate": "네, 많아요. / 아니요, 적어요.",
              "zh": "今天的作業多嗎？／不，不多，很少。",
              "listeningTip": "많다 雙收尾 ㄶ：많아요 [마나요]、많지 [만치]、많습니다 [만씀니다]。"
            },
            {
              "id": "l5a_14",
              "type": "practice",
              "number": 14,
              "focus": "좋다 ↔ 나쁘다 (好↔壞)",
              "question": "사진하고 음악을 좋아해요?",
              "questionPron": "사진하고 으마글 조아해요?",
              "questionRom": "sa-jin-ha-go eu-ma-geul jo-a-hae-yo?",
              "answer": "네, 기분이 좋아요. 나쁘지 않아요.",
              "answerPron": "네, 기부니 조아요. 나쁘지 아나요.",
              "answerRom": "ne, gi-bu-ni jo-a-yo. na-ppeu-ji a-na-yo.",
              "answerTemplate": "네, 좋아요. / 아니요, 나빠요.",
              "zh": "喜歡拍照和聽音樂嗎？／是的，心情很好，不差。",
              "listeningTip": "좋아요 [조아요]（ㅎ脫落）；나쁘다（으脫落＋前字 ㅏ）→ [나빠요]。"
            },
            {
              "id": "l5a_15",
              "type": "practice",
              "number": 15,
              "focus": "잘하다 / 등산 / 축구 / 농구 / 매일",
              "question": "무슨 운동을 잘해요?",
              "questionPron": "무슨 운동을 잘해요?",
              "questionRom": "mu-seun un-dong-eul jal-hae-yo?",
              "answer": "매일 등산을 해요. 축구하고 농구도 잘해요.",
              "answerPron": "매일 등사늘 해요. 축꾸하고 농구도 잘해요.",
              "answerRom": "mae-il deung-sa-neul hae-yo. chuk-gu-ha-go nong-gu-do jal-hae-yo.",
              "answerTemplate": "[運動]을/를 잘해요.",
              "zh": "擅長什麼運動？／每天爬山，足球和籃球也打得不錯。",
              "listeningTip": "잘하다（擅長）反義是 못하다（不擅長）；축구 [축꾸]。"
            },
            {
              "id": "l5a_16",
              "type": "practice",
              "number": 16,
              "focus": "크다 ↔ 작다 (大↔小)",
              "question": "사진 속 우리 집이 커요?",
              "questionPron": "사진 속 우리 지비 커요?",
              "questionRom": "sa-jin sok u-ri ji-bi keo-yo?",
              "answer": "아니요, 조금 작아요. 그렇지만 깨끗해요.",
              "answerPron": "아니요, 조금 자가요. 그러치만 깨끄태요.",
              "answerRom": "a-ni-yo, jo-geum ja-ga-yo. geu-reo-chi-man kkae-kkeu-tae-yo.",
              "answerTemplate": "네, 커요. / 아니요, 작아요.",
              "zh": "照片裡我們家大嗎？／不，有點小，不過很乾淨。",
              "listeningTip": "그렇지만（但是／不過）ㅎ+ㅈ 激音化唸 [그러치만]。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 6,
      "title": "口語 -아/어요、地點、購物買東西、數字與價格",
      "pages": "111-116 (+購物補充)",
      "sections": [
        {
          "id": "p111_aoeyo",
          "page": 111,
          "title": "A/V-아/어요（日常口語結尾）",
          "grammar": "하다 → 해요；母音 ㅏ/ㅗ → 아요；其他母音 → 어요（可母音縮約）",
          "items": [
            {
              "id": "p111_ex1",
              "type": "example",
              "question": "필립 씨는 어디에 살아요?",
              "questionPron": "필립 씨는 어디에 사라요?",
              "questionRom": "pil-lip ssi-neun eo-di-e sa-ra-yo?",
              "answer": "학교 앞에 살아요.",
              "answerPron": "학꾜 아페 사라요.",
              "answerRom": "hak-gyo a-pe sa-ra-yo.",
              "zh": "菲利普住在哪裡？／住在學校前面。"
            },
            {
              "id": "p111_ex2",
              "type": "example",
              "question": "수미 씨는 어디에서 밥을 먹어요?",
              "questionPron": "수미 씨는 어디에서 바블 머거요?",
              "questionRom": "su-mi ssi-neun eo-di-e-seo ba-beul meo-geo-yo?",
              "answer": "학생 식당에서 밥을 먹어요.",
              "answerPron": "학쌩 식땅에서 바블 머거요.",
              "answerRom": "hak-saeng sik-dang-e-seo ba-beul meo-geo-yo.",
              "zh": "秀美在哪裡吃飯？／在學生餐廳吃飯。"
            },
            {
              "id": "p111_ex3",
              "type": "example",
              "question": "마이클 씨는 커피를 좋아해요?",
              "questionPron": "마이클 씨는 커피를 조아해요?",
              "questionRom": "ma-i-keul ssi-neun keo-pi-reul jo-a-hae-yo?",
              "answer": "아니요, 저는 커피를 좋아하지 않아요.",
              "answerPron": "아니요, 저는 커피를 조아하지 아나요.",
              "answerRom": "a-ni-yo, jeo-neun keo-pi-reul jo-a-ha-ji a-na-yo.",
              "zh": "麥可喜歡咖啡嗎？／不，我不喜歡咖啡。"
            },
            {
              "id": "p111_1",
              "type": "practice",
              "number": 1,
              "question": "지금 뭐 해요?",
              "questionPron": "지금 뭐 해요?",
              "questionRom": "ji-geum mwo hae-yo?",
              "answer": "선물을 사요.",
              "altAnswer": "가방을 사요.",
              "answerPron": "선무를 사요.",
              "answerRom": "seon-mu-reul sa-yo.",
              "zh": "現在在做什麼？／買禮物（或買包包）。"
            },
            {
              "id": "p111_2",
              "type": "practice",
              "number": 2,
              "question": "지금 뭐 해요?",
              "questionPron": "지금 뭐 해요?",
              "questionRom": "ji-geum mwo hae-yo?",
              "answer": "책을 읽어요.",
              "answerPron": "채글 일거요.",
              "answerRom": "chae-geul il-geo-yo.",
              "zh": "現在在做什麼？／看書（讀書）。"
            },
            {
              "id": "p111_3",
              "type": "practice",
              "number": 3,
              "question": "지금 뭐 해요?",
              "questionPron": "지금 뭐 해요?",
              "questionRom": "ji-geum mwo hae-yo?",
              "answer": "주스를 마셔요.",
              "answerPron": "주스를 마셔요.",
              "answerRom": "ju-seu-reul ma-syeo-yo.",
              "zh": "現在在做什麼？／喝果汁。"
            },
            {
              "id": "p111_4",
              "type": "practice",
              "number": 4,
              "question": "지금 뭐 해요?",
              "questionPron": "지금 뭐 해요?",
              "questionRom": "ji-geum mwo hae-yo?",
              "answer": "영화를 봐요.",
              "answerPron": "영화를 봐요.",
              "answerRom": "yeong-hwa-reul bwa-yo.",
              "zh": "現在在做什麼？／看電影。"
            },
            {
              "id": "p111_5",
              "type": "practice",
              "number": 5,
              "question": "공부해요?",
              "questionPron": "공부해요?",
              "questionRom": "gong-bu-hae-yo?",
              "answer": "아니요, 운동해요.",
              "altAnswer": "아니요, 공부하지 않아요. 운동해요.",
              "answerPron": "아니요, 운동해요.",
              "answerRom": "a-ni-yo, un-dong-hae-yo.",
              "zh": "在讀書嗎？／不，在運動。"
            },
            {
              "id": "p111_6",
              "type": "practice",
              "number": 6,
              "question": "숙제해요?",
              "questionPron": "숙쩨해요?",
              "questionRom": "suk-je-hae-yo?",
              "answer": "아니요, 청소해요.",
              "altAnswer": "아니요, 숙제하지 않아요. 청소해요.",
              "answerPron": "아니요, 청소해요.",
              "answerRom": "a-ni-yo, cheong-so-hae-yo.",
              "zh": "在寫作業嗎？／不，在打掃。"
            }
          ]
        },
        {
          "id": "p112_yeyo_ieyo",
          "page": 112,
          "title": "N예요 / 이에요（名詞的口語「是」）",
          "grammar": "有收尾音 → 이에요；無收尾音 → 예요",
          "items": [
            {
              "id": "p112_ex1",
              "type": "example",
              "question": "이것이 뭐예요?",
              "questionPron": "이거시 뭐예요?",
              "questionRom": "i-geo-si mwo-ye-yo?",
              "answer": "그것은 책이에요.",
              "answerPron": "그거슨 채기에요.",
              "answerRom": "geu-geo-seun chae-gi-e-yo.",
              "zh": "這個是什麼？／那個是書。"
            },
            {
              "id": "p112_ex2",
              "type": "example",
              "question": "저 사람이 누구예요?",
              "questionPron": "저 사라미 누구예요?",
              "questionRom": "jeo sa-ra-mi nu-gu-ye-yo?",
              "answer": "제 친구예요.",
              "answerPron": "제 친구예요.",
              "answerRom": "je chin-gu-ye-yo.",
              "zh": "那個人是誰？／是我的朋友。"
            },
            {
              "id": "p112_ex3",
              "type": "example",
              "question": "제인 씨는 선생님이에요?",
              "questionPron": "제인 씨는 선생니미에요?",
              "questionRom": "je-in ssi-neun seon-saeng-ni-mi-e-yo?",
              "answer": "아니요, 저는 학생이에요.",
              "answerPron": "아니요, 저는 학쌩이에요.",
              "answerRom": "a-ni-yo, jeo-neun hak-saeng-i-e-yo.",
              "zh": "珍是老師嗎？／不，我是學生。"
            },
            {
              "id": "p112_1",
              "type": "practice",
              "number": 1,
              "question": "무엇이에요?",
              "questionPron": "무어시에요?",
              "questionRom": "mu-eo-si-e-yo?",
              "answer": "지갑이에요.",
              "answerPron": "지가비에요.",
              "answerRom": "ji-ga-bi-e-yo.",
              "zh": "是什麼？／是錢包。"
            },
            {
              "id": "p112_2",
              "type": "practice",
              "number": 2,
              "question": "무엇이에요?",
              "questionPron": "무어시에요?",
              "questionRom": "mu-eo-si-e-yo?",
              "answer": "모자예요.",
              "answerPron": "모자예요.",
              "answerRom": "mo-ja-ye-yo.",
              "zh": "是什麼？／是帽子。"
            },
            {
              "id": "p112_3",
              "type": "practice",
              "number": 3,
              "question": "어디예요?",
              "questionPron": "어디예요?",
              "questionRom": "eo-di-ye-yo?",
              "answer": "학교예요.",
              "answerPron": "학꾜예요.",
              "answerRom": "hak-gyo-ye-yo.",
              "zh": "是哪裡？／是學校。"
            },
            {
              "id": "p112_4",
              "type": "practice",
              "number": 4,
              "question": "어디예요?",
              "questionPron": "어디예요?",
              "questionRom": "eo-di-ye-yo?",
              "answer": "은행이에요.",
              "altAnswer": "중앙은행이에요.",
              "answerPron": "으냉이에요.",
              "answerRom": "eu-naeng-i-e-yo.",
              "zh": "是哪裡？／是銀行（招牌為중앙은행）。"
            },
            {
              "id": "p112_5",
              "type": "practice",
              "number": 5,
              "question": "누구예요?",
              "questionPron": "누구예요?",
              "questionRom": "nu-gu-ye-yo?",
              "answer": "선생님이에요.",
              "answerPron": "선생니미에요.",
              "answerRom": "seon-saeng-ni-mi-e-yo.",
              "zh": "是誰？／是老師。"
            },
            {
              "id": "p112_6",
              "type": "practice",
              "number": 6,
              "question": "누구예요?",
              "questionPron": "누구예요?",
              "questionRom": "nu-gu-ye-yo?",
              "answer": "요리사예요.",
              "answerPron": "요리사예요.",
              "answerRom": "yo-ri-sa-ye-yo.",
              "zh": "是誰？／是廚師。"
            }
          ]
        },
        {
          "id": "p113_eu_irregular",
          "page": 113,
          "title": "'ㅡ' 불규칙（'ㅡ' 脫落規則）",
          "grammar": "詞幹末字為 ㅡ 且無收尾音時，接 -아/어요 刪去 ㅡ；前一字母音為 ㅏ/ㅗ 補 아요，否則補 어요",
          "items": [
            {
              "id": "p113_ex1",
              "type": "example",
              "question": "지금 뭐 해요?",
              "questionPron": "지금 뭐 해요?",
              "questionRom": "ji-geum mwo hae-yo?",
              "answer": "편지를 써요.",
              "answerPron": "편지를 써요.",
              "answerRom": "pyeon-ji-reul sseo-yo.",
              "zh": "現在在做什麼？／在寫信。"
            },
            {
              "id": "p113_ex2",
              "type": "example",
              "question": "집이 커요?",
              "questionPron": "지비 커요?",
              "questionRom": "ji-bi keo-yo?",
              "answer": "네, 커요.",
              "answerPron": "네, 커요.",
              "answerRom": "ne, keo-yo.",
              "zh": "房子大嗎？／是的，很大。"
            },
            {
              "id": "p113_ex3",
              "type": "example",
              "question": "지금 배가 고파요?",
              "questionPron": "지금 배가 고파요?",
              "questionRom": "ji-geum bae-ga go-pa-yo?",
              "answer": "네, 배가 고파요.",
              "answerPron": "네, 배가 고파요.",
              "answerRom": "ne, bae-ga go-pa-yo.",
              "zh": "現在肚子餓嗎？／是的，肚子餓。"
            },
            {
              "id": "p113_1",
              "type": "sentence",
              "number": 1,
              "ko": "우리 아버지는 키가 커요.",
              "pron": "우리 아버지는 키가 커요.",
              "rom": "u-ri a-beo-ji-neun ki-ga keo-yo.",
              "baseForm": "크다",
              "zh": "我爸爸個子很高。"
            },
            {
              "id": "p113_2",
              "type": "sentence",
              "number": 2,
              "ko": "머리가 아파요. 오늘 학교에 가지 않아요.",
              "pron": "머리가 아파요. 오늘 학꾜에 가지 아나요.",
              "rom": "meo-ri-ga a-pa-yo. o-neul hak-gyo-e ga-ji a-na-yo.",
              "baseForm": "아프다",
              "zh": "頭痛，今天不去學校。"
            },
            {
              "id": "p113_3",
              "type": "sentence",
              "number": 3,
              "ko": "저는 편지를 써요.",
              "pron": "저는 편지를 써요.",
              "rom": "jeo-neun pyeon-ji-reul sseo-yo.",
              "baseForm": "쓰다",
              "zh": "我在寫信。"
            },
            {
              "id": "p113_4",
              "type": "sentence",
              "number": 4,
              "ko": "제 여자 친구는 예뻐요.",
              "pron": "제 여자 친구는 예뻐요.",
              "rom": "je yeo-ja chin-gu-neun ye-ppeo-yo.",
              "baseForm": "예쁘다",
              "zh": "我女朋友很漂亮。"
            },
            {
              "id": "p113_5",
              "type": "sentence",
              "number": 5,
              "ko": "밥을 먹지 않아요. 배가 고파요.",
              "pron": "바블 먹찌 아나요. 배가 고파요.",
              "rom": "ba-beul meok-ji a-na-yo. bae-ga go-pa-yo.",
              "baseForm": "고프다",
              "zh": "沒吃飯，肚子餓。"
            }
          ]
        },
        {
          "id": "p114_numbers",
          "page": 114,
          "title": "수 ①（電話號碼練習）",
          "items": [
            {
              "id": "p114_1",
              "type": "phone",
              "label": "필립",
              "number": "010-354-1357",
              "ko": "공일공 삼오사의 일삼오칠",
              "pron": "공일공 사모사에 일사모칠",
              "rom": "gong-il-gong sam-o-sa-e il-sam-o-chil",
              "zh": "菲利普的電話"
            },
            {
              "id": "p114_2",
              "type": "phone",
              "label": "수미",
              "number": "010-4736-3275",
              "ko": "공일공 사칠삼육의 삼이칠오",
              "pron": "공일공 사칠삼유게 사미치로",
              "rom": "gong-il-gong sa-chil-sam-yu-ge sam-i-chil-o",
              "zh": "秀美的電話"
            },
            {
              "id": "p114_3",
              "type": "phone",
              "label": "재석",
              "number": "011-9789-1004",
              "ko": "공일일 구칠팔구의 일공공사",
              "pron": "공이릴 구칠팔구에 일공공사",
              "rom": "gong-il-il gu-chil-pal-gu-e il-gong-gong-sa",
              "zh": "在錫的電話"
            },
            {
              "id": "p114_4",
              "type": "phone",
              "label": "여명",
              "number": "532-5400",
              "ko": "오삼이의 오사공공",
              "pron": "오사미에 오사공공",
              "rom": "o-sam-i-e o-sa-gong-gong",
              "zh": "黎明的電話"
            },
            {
              "id": "p114_5",
              "type": "phone",
              "label": "학교",
              "number": "813-3824",
              "ko": "팔일삼의 삼팔이사",
              "pron": "파릴사메 삼파리사",
              "rom": "pal-il-sam-e sam-pal-i-sa",
              "zh": "學校的電話"
            },
            {
              "id": "p114_6",
              "type": "phone",
              "label": "중앙은행",
              "number": "2268 9637",
              "ko": "이이육팔의 구육삼칠",
              "altKo": "이이육팔 구육삼칠",
              "pron": "이이육파레 구육쌈칠",
              "rom": "i-i-yuk-pal(-e) gu-yuk-sam-chil",
              "zh": "中央銀行的電話"
            }
          ]
        },
        {
          "id": "p115_units",
          "page": 115,
          "title": "數字單位（번 / 층 / 쪽 / 호선）",
          "grammar": "漢字詞數字＋번(號)、층(樓，地下室加 지하)、쪽(頁)、호선(號線)",
          "items": [
            {
              "id": "p115_ex1",
              "type": "example",
              "question": "전화번호가 몇 번이에요?",
              "questionPron": "전화번호가 멷 버니에요?",
              "questionRom": "jeon-hwa-beon-ho-ga myeot beo-ni-e-yo?",
              "answer": "820-5034(팔이공의 오공삼사)예요.",
              "answerPron": "파리공에 오공삼사예요.",
              "answerRom": "pa-ri-gong-e o-gong-sam-sa-ye-yo.",
              "zh": "電話號碼是幾號？／是 820-5034。"
            },
            {
              "id": "p115_ex2",
              "type": "example",
              "question": "민수 씨는 몇 번 버스를 타요?",
              "questionPron": "민수 씨는 멷 뻔 버스를 타요?",
              "questionRom": "min-su ssi-neun myeot beon beo-seu-reul ta-yo?",
              "answer": "523번(오백이십삼 번) 버스를 타요.",
              "answerPron": "오배기십쌈 번 버스를 타요.",
              "answerRom": "o-bae-gi-sip-sam beon beo-seu-reul ta-yo.",
              "zh": "敏洙搭幾號公車？／搭 523 號公車。"
            },
            {
              "id": "p115_ex3",
              "type": "example",
              "question": "서점이 몇 층에 있어요?",
              "questionPron": "서저미 멷 층에 이써요?",
              "questionRom": "seo-jeo-mi myeot cheung-e is-seo-yo?",
              "answer": "지하 1층(일 층)에 있어요.",
              "answerPron": "지하 일 층에 이써요.",
              "answerRom": "ji-ha il cheung-e is-seo-yo.",
              "zh": "書店在幾樓？／在地下一樓。"
            },
            {
              "id": "p115_ex4",
              "type": "example",
              "question": "지금 몇 쪽을 공부해요?",
              "questionPron": "지금 멷 쪼글 공부해요?",
              "questionRom": "ji-geum myeot jjo-geul gong-bu-hae-yo?",
              "answer": "115쪽(백십오 쪽)을 공부해요.",
              "answerPron": "백씨보 쪼글 공부해요.",
              "answerRom": "baek-si-bo jjo-geul gong-bu-hae-yo.",
              "zh": "現在在讀第幾頁？／在讀第 115 頁。"
            },
            {
              "id": "p115_ex5",
              "type": "example",
              "question": "지하철 몇 호선을 타요?",
              "questionPron": "지하철 멷 호서늘 타요?",
              "questionRom": "ji-ha-cheol myeot ho-seo-neul ta-yo?",
              "answer": "지하철 9호선(구 호선)을 타요.",
              "answerPron": "지하철 구 호서늘 타요.",
              "answerRom": "ji-ha-cheol gu ho-seo-neul ta-yo.",
              "zh": "搭地鐵幾號線？／搭地鐵 9 號線。"
            },
            {
              "id": "p115_1",
              "type": "practice",
              "number": 1,
              "question": "미나 씨, 몇 번 버스를 타요?",
              "questionPron": "미나 씨, 멷 뻔 버스를 타요?",
              "questionRom": "mi-na ssi, myeot beon beo-seu-reul ta-yo?",
              "answer": "426번(사백이십육 번) 버스를 타요.",
              "answerPron": "사배기심뉵 번 버스를 타요.",
              "answerRom": "sa-bae-gi-sim-nyuk beon beo-seu-reul ta-yo.",
              "zh": "美娜，妳搭幾號公車？／搭 426 號公車。"
            },
            {
              "id": "p115_2",
              "type": "practice",
              "number": 2,
              "question": "유민 씨 전화번호가 몇 번이에요?",
              "questionPron": "유민 씨 전화번호가 멷 버니에요?",
              "questionRom": "yu-min ssi jeon-hwa-beon-ho-ga myeot beo-ni-e-yo?",
              "answer": "010-1234-5678(공일공의 일이삼사의 오육칠팔)이에요.",
              "answerPron": "공일공에 이리삼사에 오육칠파리에요.",
              "answerRom": "gong-il-gong-e i-ri-sam-sa-e o-yuk-chil-pa-ri-e-yo.",
              "zh": "裕民的電話號碼是幾號？／是 010-1234-5678。"
            },
            {
              "id": "p115_3",
              "type": "practice",
              "number": 3,
              "question": "백화점에 식당이 몇 층에 있어요?",
              "questionPron": "배콰저메 식땅이 멷 층에 이써요?",
              "questionRom": "baek-hwa-jeo-me sik-dang-i myeot cheung-e is-seo-yo?",
              "answer": "4층(사 층)에 있어요.",
              "answerPron": "사 층에 이써요.",
              "answerRom": "sa cheung-e is-seo-yo.",
              "zh": "百貨公司的餐廳在幾樓？／在 4 樓。"
            },
            {
              "id": "p115_4",
              "type": "practice",
              "number": 4,
              "question": "마이클 씨, 오늘 숙제가 몇 쪽이에요?",
              "questionPron": "마이클 씨, 오늘 숙쩨가 멷 쪼기에요?",
              "questionRom": "ma-i-keul ssi, o-neul suk-je-ga myeot jjo-gi-e-yo?",
              "answer": "124쪽(백이십사 쪽)이에요.",
              "answerPron": "배기십싸 쪼기에요.",
              "answerRom": "bae-gi-sip-sa jjo-gi-e-yo.",
              "zh": "麥可，今天的作業是第幾頁？／是第 124 頁。"
            },
            {
              "id": "p115_5",
              "type": "practice",
              "number": 5,
              "question": "저는 지하철 2호선을 타요. 주영 씨는 지하철 몇 호선을 타요?",
              "questionPron": "저는 지하철 이 호서늘 타요. 주영 씨는 지하철 멷 호서늘 타요?",
              "questionRom": "jeo-neun ji-ha-cheol i ho-seo-neul ta-yo. ju-yeong ssi-neun ji-ha-cheol myeot ho-seo-neul ta-yo?",
              "answer": "지하철 9호선(구 호선)을 타요.",
              "answerPron": "지하철 구 호서늘 타요.",
              "answerRom": "ji-ha-cheol gu ho-seo-neul ta-yo.",
              "zh": "我搭地鐵 2 號線，珠英妳搭幾號線？／搭地鐵 9 號線。"
            }
          ]
        },
        {
          "id": "p116_price",
          "page": 116,
          "title": "얼마예요?（多少錢？）",
          "grammar": "[東西]이/가 얼마예요? / 모두 얼마예요? → [數字]원이에요 / 원입니다",
          "items": [
            {
              "id": "p116_ex1",
              "type": "example",
              "question": "펜이 얼마예요?",
              "questionPron": "페니 얼마예요?",
              "questionRom": "pe-ni eol-ma-ye-yo?",
              "answer": "600원이에요.",
              "answerReading": "육백 원이에요.",
              "answerPron": "육빼궈니에요.",
              "answerRom": "yuk-bae-gwo-ni-e-yo.",
              "zh": "筆多少錢？／600 韓元。"
            },
            {
              "id": "p116_ex2",
              "type": "example",
              "question": "이 가방이 얼마예요?",
              "questionPron": "이 가방이 얼마예요?",
              "questionRom": "i ga-bang-i eol-ma-ye-yo?",
              "answer": "15,000원입니다.",
              "answerReading": "만 오천 원입니다.",
              "answerPron": "만 오천 워님니다.",
              "answerRom": "man o-cheon wo-nim-ni-da.",
              "zh": "這個包包多少錢？／15,000 韓元。"
            },
            {
              "id": "p116_ex3",
              "type": "example",
              "question": "모두 얼마예요?",
              "questionPron": "모두 얼마예요?",
              "questionRom": "mo-du eol-ma-ye-yo?",
              "answer": "124,500원입니다.",
              "answerReading": "십이만 사천오백 원입니다.",
              "answerPron": "시비만 사처노배궈님니다.",
              "answerRom": "si-bi-man sa-cheon o-baek wo-nim-ni-da.",
              "zh": "全部多少錢？／124,500 韓元。"
            },
            {
              "id": "p116_1",
              "type": "practice",
              "number": 1,
              "question": "가방이 얼마예요?",
              "questionPron": "가방이 얼마예요?",
              "questionRom": "ga-bang-i eol-ma-ye-yo?",
              "answer": "32,000원이에요.",
              "answerReading": "삼만 이천 원이에요.",
              "answerPron": "삼만 이천 워니에요.",
              "answerRom": "sam-man i-cheon wo-ni-e-yo.",
              "zh": "包包多少錢？／32,000 韓元。"
            },
            {
              "id": "p116_2",
              "type": "practice",
              "number": 2,
              "question": "볼펜이 얼마예요?",
              "altQuestion": "펜이 얼마예요?",
              "questionPron": "볼페니 얼마예요?",
              "questionRom": "bol-pe-ni eol-ma-ye-yo?",
              "answer": "700원이에요.",
              "answerReading": "칠백 원이에요.",
              "answerPron": "칠배궈니에요.",
              "answerRom": "chil-bae-gwo-ni-e-yo.",
              "zh": "原子筆多少錢？／700 韓元。"
            },
            {
              "id": "p116_3",
              "type": "practice",
              "number": 3,
              "question": "사전이 얼마예요?",
              "altQuestion": "한국어 사전이 얼마예요?",
              "questionPron": "사저니 얼마예요?",
              "questionRom": "sa-jeo-ni eol-ma-ye-yo?",
              "answer": "26,000원이에요.",
              "answerReading": "이만 육천 원이에요.",
              "answerPron": "이만 육천 워니에요.",
              "answerRom": "i-man yuk-cheon wo-ni-e-yo.",
              "zh": "字典多少錢？／26,000 韓元。"
            },
            {
              "id": "p116_4",
              "type": "practice",
              "number": 4,
              "question": "휴대폰이 얼마예요?",
              "questionPron": "휴대포니 얼마예요?",
              "questionRom": "hyu-dae-po-ni eol-ma-ye-yo?",
              "answer": "480,000원이에요.",
              "answerReading": "사십팔만 원이에요.",
              "answerPron": "사십팔만 워니에요.",
              "answerRom": "sa-sip-pal-man wo-ni-e-yo.",
              "zh": "手機多少錢？／480,000 韓元。"
            },
            {
              "id": "p116_5",
              "type": "practice",
              "number": 5,
              "question": "컴퓨터가 얼마예요?",
              "questionPron": "컴퓨터가 얼마예요?",
              "questionRom": "keom-pyu-teo-ga eol-ma-ye-yo?",
              "answer": "1,590,000원이에요.",
              "answerReading": "백오십구만 원이에요.",
              "answerPron": "배고십꾸만 워니에요.",
              "answerRom": "bae-go-sip-gu-man wo-ni-e-yo.",
              "zh": "電腦多少錢？／1,590,000 韓元。"
            },
            {
              "id": "p116_6",
              "type": "practice",
              "number": 6,
              "question": "시계가 얼마예요?",
              "questionPron": "시계가 얼마예요?",
              "questionRom": "si-gye-ga eol-ma-ye-yo?",
              "answer": "12,000원이에요.",
              "answerReading": "만 이천 원이에요.",
              "answerPron": "만 이천 워니에요.",
              "answerRom": "man i-cheon wo-ni-e-yo.",
              "zh": "鬧鐘（時鐘）多少錢？／12,000 韓元。"
            }
          ]
        },
        {
          "id": "l6_shopping_extra",
          "page": "6課補充",
          "title": "쇼핑과 위치（在那裡・購物買東西・設施樓層・心情）",
          "grammar": "세일해요? ｜ 이 [物品] 얼마예요? ｜ [設施]이/가 어디에 있어요? / 몇 층에 있어요? ｜ 그래서 / 그렇지만 / 그리고",
          "sourceNote": "註：依 vocab.js 第 6 課購物、衣物、食物、設施與形容詞補寫（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l6s_1",
              "type": "practice",
              "number": 1,
              "focus": "화장실 / 지하 / 층",
              "question": "실례지만 화장실이 어디에 있어요?",
              "questionPron": "실례지만 화장시리 어디에 이써요?",
              "questionRom": "sil-lye-ji-man hwa-jang-si-ri eo-di-e is-seo-yo?",
              "answer": "지하 1층에 있어요.",
              "answerReading": "지하 일 층에 있어요.",
              "answerPron": "지하 일 층에 이써요.",
              "answerRom": "ji-ha il cheung-e is-seo-yo.",
              "answerTemplate": "[樓層／方位]에 있어요.",
              "zh": "不好意思，洗手間在哪裡？／在地下一樓。"
            },
            {
              "id": "l6s_2",
              "type": "practice",
              "number": 2,
              "focus": "주차장 / 몇 층 / 쪽",
              "question": "주차장이 몇 층에 있어요?",
              "questionPron": "주차장이 멷 층에 이써요?",
              "questionRom": "ju-cha-jang-i myeot cheung-e is-seo-yo?",
              "answer": "지하 2층에 있어요. 오른쪽에 있어요.",
              "answerReading": "지하 이 층에 있어요. 오른쪽에 있어요.",
              "answerPron": "지하 이 층에 이써요. 오른쪼게 이써요.",
              "answerRom": "ji-ha i cheung-e is-seo-yo. o-reun-jjo-ge is-seo-yo.",
              "answerTemplate": "지하 [數字]층에 있어요.",
              "zh": "停車場在幾樓？／在地下二樓，在右邊。"
            },
            {
              "id": "l6s_3",
              "type": "practice",
              "number": 3,
              "focus": "손님 / 주인 / 세일하다",
              "question": "주인 아저씨, 오늘 세일해요?",
              "questionPron": "주이 나저씨, 오늘 세일해요?",
              "questionRom": "ju-in a-jeo-ssi, o-neul se-il-hae-yo?",
              "answer": "네, 손님! 오늘 티셔츠하고 바지를 세일해요.",
              "answerPron": "네, 손님! 오늘 티셔츠하고 바지를 세일해요.",
              "answerRom": "ne, son-nim! o-neul ti-syeo-cheu-ha-go ba-ji-reul se-il-hae-yo.",
              "answerTemplate": "네, [物品]을/를 세일해요.",
              "zh": "老闆，今天有打折嗎？／有喔，客人！今天 T 恤和褲子打折。"
            },
            {
              "id": "l6s_4",
              "type": "practice",
              "number": 4,
              "focus": "옷 / 입다 / 바지 / 티셔츠",
              "question": "보통 무슨 옷을 입어요?",
              "questionPron": "보통 무슨 오슬 이버요?",
              "questionRom": "bo-tong mu-seun o-seul i-beo-yo?",
              "answer": "보통 티셔츠하고 바지를 입어요.",
              "answerPron": "보통 티셔츠하고 바지를 이버요.",
              "answerRom": "bo-tong ti-syeo-cheu-ha-go ba-ji-reul i-beo-yo.",
              "answerTemplate": "보통 [衣服]을/를 입어요.",
              "zh": "平常穿什麼衣服？／平常穿 T 恤和褲子。",
              "listeningTip": "입다（穿）是規則 ㅂ：입습니다 [입씀니다] / 입어요 [이버요]；不是 이워요！"
            },
            {
              "id": "l6s_5",
              "type": "practice",
              "number": 5,
              "focus": "신발 / 구두 / 예쁘다",
              "question": "이 신발하고 구두가 어때요?",
              "questionPron": "이 신발하고 구두가 어때요?",
              "questionRom": "i sin-bal-ha-go gu-du-ga eo-ttae-yo?",
              "answer": "구두가 예뻐요. 그렇지만 조금 비싸요.",
              "answerPron": "구두가 예뻐요. 그러치만 조금 비싸요.",
              "answerRom": "gu-du-ga ye-ppeo-yo. geu-reo-chi-man jo-geum bi-ssa-yo.",
              "answerTemplate": "[東西]이/가 예뻐요. 그렇지만 [形容詞].",
              "zh": "這雙鞋和皮鞋怎麼樣？／皮鞋很漂亮，不過有點貴。"
            },
            {
              "id": "l6s_6",
              "type": "practice",
              "number": 6,
              "focus": "마트 / 과일 / 귤 / 포도",
              "question": "마트에서 무슨 과일을 사요?",
              "questionPron": "마트에서 무슨 과이를 사요?",
              "questionRom": "ma-teu-e-seo mu-seun gwa-i-reul sa-yo?",
              "answer": "귤하고 포도를 사요.",
              "answerPron": "귤하고 포도를 사요.",
              "answerRom": "gyul-ha-go po-do-reul sa-yo.",
              "answerTemplate": "[水果1]하고 [水果2]을/를 사요.",
              "zh": "在超市買什麼水果？／買橘子和葡萄。",
              "listeningTip": "귤하고 照字面唸 [귤하고]，口語連讀常聽成 [규라고]。"
            },
            {
              "id": "l6s_7",
              "type": "practice",
              "number": 7,
              "focus": "김밥 / 김치 / 라면 / 모두",
              "question": "김밥하고 김치하고 라면이 모두 얼마예요?",
              "questionPron": "김밥하고 김치하고 라며니 모두 얼마예요?",
              "questionRom": "gim-bap-ha-go gim-chi-ha-go ra-myeo-ni mo-du eol-ma-ye-yo?",
              "answer": "모두 11,500원입니다.",
              "answerReading": "모두 만 천오백 원입니다.",
              "answerPron": "모두 만 처노배궈님니다.",
              "answerRom": "mo-du man cheo-no-bae-gwo-nim-ni-da.",
              "answerTemplate": "모두 [數字]원이에요 / 원입니다.",
              "zh": "紫菜包飯、泡菜和泡麵全部多少錢？／全部 11,500 韓元。",
              "listeningTip": "聽到「모두 얼마예요?」就是「總共多少錢」，數字通常比較大。"
            },
            {
              "id": "l6s_8",
              "type": "practice",
              "number": 8,
              "focus": "카메라 / 비누 / 가위",
              "question": "여기에서 카메라하고 비누하고 가위를 팔아요?",
              "questionPron": "여기에서 카메라하고 비누하고 가위를 파라요?",
              "questionRom": "yeo-gi-e-seo ka-me-ra-ha-go bi-nu-ha-go ga-wi-reul pa-ra-yo?",
              "answer": "네, 비누하고 가위를 팔아요. 그리고 카메라도 있어요.",
              "answerPron": "네, 비누하고 가위를 파라요. 그리고 카메라도 이써요.",
              "answerRom": "ne, bi-nu-ha-go ga-wi-reul pa-ra-yo. geu-ri-go ka-me-ra-do i-sseo-yo.",
              "answerTemplate": "네, [物品]을/를 팔아요.",
              "zh": "這裡賣相機、肥皂和剪刀嗎？／有，賣肥皂和剪刀，而且也有相機。"
            },
            {
              "id": "l6s_9",
              "type": "practice",
              "number": 9,
              "focus": "음료수 / 술",
              "question": "음료수를 마셔요? 술도 마셔요?",
              "questionPron": "음뇨수를 마셔요? 술도 마셔요?",
              "questionRom": "eum-nyo-su-reul ma-syeo-yo? sul-do ma-syeo-yo?",
              "answer": "음료수는 마셔요. 그렇지만 술은 마시지 않아요.",
              "answerPron": "음뇨수는 마셔요. 그러치만 수른 마시지 아나요.",
              "answerRom": "eum-nyo-su-neun ma-syeo-yo. geu-reo-chi-man su-reun ma-si-ji a-na-yo.",
              "answerTemplate": "[A]는 마셔요. 그렇지만 [B]은/는 마시지 않아요.",
              "zh": "喝飲料嗎？也喝酒嗎？／喝飲料，不過不喝酒。",
              "listeningTip": "음료수 ㅁ+ㄹ 鼻音化唸 [음뇨수]。",
              "answerType": "yesno"
            },
            {
              "id": "l6s_10",
              "type": "practice",
              "number": 10,
              "focus": "걷다 / 앉다 (走路／坐)",
              "question": "어디로 걸어요? 여기 의자에 앉으세요.",
              "questionPron": "어디로 거러요? 여기 의자에 안즈세요.",
              "questionRom": "eo-di-ro geo-reo-yo? yeo-gi ui-ja-e an-jeu-se-yo?",
              "answer": "네, 감사합니다. 다리가 아파서 잠깐 앉아요.",
              "answerPron": "네, 감사함니다. 다리가 아파서 잠깐 안자요.",
              "answerRom": "ne, gam-sa-ham-ni-da. da-ri-ga a-pa-seo jam-kkan an-ja-yo.",
              "answerTemplate": "네, 앉아요 / 감사합니다.",
              "zh": "要走到哪裡呢？請坐這裡的椅子。／好的謝謝，腳有點痛，先坐一下。",
              "listeningTip": "걷다 ㄷ不規則 → [거러요]；앉다 ㄵ → [안자요]。",
              "answerType": "both"
            },
            {
              "id": "l6s_11",
              "type": "practice",
              "number": 11,
              "focus": "기쁘다 / 슬프다 / 바쁘다",
              "question": "오늘 바빠요? 기분이 어때요?",
              "questionPron": "오늘 바빠요? 기부니 어때요?",
              "questionRom": "o-neul ba-ppa-yo? gi-bu-ni eo-ttae-yo?",
              "answer": "조금 바빠요. 그렇지만 기뻐요. 슬프지 않아요.",
              "answerPron": "조금 바빠요. 그러치만 기뻐요. 슬프지 아나요.",
              "answerRom": "jo-geum ba-ppa-yo. geu-reo-chi-man gi-ppeo-yo. seul-peu-ji a-na-yo.",
              "answerTemplate": "바빠요 / 기뻐요 / 슬퍼요.",
              "zh": "今天忙嗎？心情怎麼樣？／有點忙，不過很開心，不難過。",
              "listeningTip": "으脫落：바쁘다 → [바빠요]；기쁘다 → [기뻐요]；슬프다 → [슬퍼요]。"
            },
            {
              "id": "l6s_12",
              "type": "practice",
              "number": 12,
              "focus": "그래서 / 아프다 / 나쁘다",
              "question": "왜 쇼핑하지 않아요?",
              "questionPron": "왜 쇼핑하지 아나요?",
              "questionRom": "wae syo-ping-ha-ji a-na-yo?",
              "answer": "배가 고프고 머리가 아파요. 그래서 집에 가요.",
              "answerPron": "배가 고프고 머리가 아파요. 그래서 지베 가요.",
              "answerRom": "bae-ga go-peu-go meo-ri-ga a-pa-yo. geu-rae-seo ji-be ga-yo.",
              "answerTemplate": "[理由]. 그래서 [結果].",
              "zh": "為什麼不逛街呢？／肚子餓又頭痛，所以要回家了。",
              "listeningTip": "所以 그래서；然後 그리고；但是 그렇지만。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 7,
      "title": "日期、年月日與星期",
      "pages": "7課",
      "sections": [
        {
          "id": "l7_dates_week",
          "page": "7課",
          "title": "날짜와 요일（年月日・星期幾・上/這/下週與去年/今年/明年）",
          "grammar": "[漢字數字]년 [월] [일] [요일] ｜ 必記例外：6월 = 유월、10월 = 시월（不可唸 육월/십월）｜ 몇 월 며칠?",
          "sourceNote": "註：依 vocab.js 第 7 課全部日期、星期與活動單字編寫的練習句（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l7_1",
              "type": "practice",
              "number": 1,
              "focus": "날짜 / 년 / 월 / 일",
              "question": "오늘이 몇 월 며칠이에요?",
              "questionPron": "오느리 며둴 며치리에요?",
              "questionRom": "o-neu-ri myeo-dwol myeo-chi-ri-e-yo?",
              "answer": "2026년 12월 23일이에요.",
              "answerReading": "이천이십육 년 십이월 이십삼 일이에요.",
              "answerPron": "이처니심늉 년 시비월 이십싸미리에요.",
              "answerRom": "i-cheo-ni-sim-nyung nyeon si-bi-wol i-sip-sa-mi-ri-e-yo.",
              "answerTemplate": "[數字]년 [數字]월 [數字]일이에요.",
              "zh": "今天是幾月幾號？／是 2026 年 12 月 23 日。",
              "listeningTip": "聽到「며둴 며칠」就是在問幾月幾號！年・月・日全用漢字詞數字。"
            },
            {
              "id": "l7_2",
              "type": "practice",
              "number": 2,
              "focus": "요일 (星期幾)",
              "question": "오늘이 무슨 요일이에요?",
              "questionPron": "오느리 무슨 요이리에요?",
              "questionRom": "o-neu-ri mu-seun yo-i-ri-e-yo?",
              "answer": "수요일이에요.",
              "altAnswer": "월요일이에요 / 화요일이에요 / 목요일이에요 / 금요일이에요.",
              "answerPron": "수요이리에요.",
              "answerRom": "su-yo-i-ri-e-yo.",
              "answerTemplate": "[월/화/수/목/금/토/일]요일이에요.",
              "zh": "今天是星期幾？／是星期三。",
              "listeningTip": "抓「무슨 요일」→ 直接回星期幾＋요일이에요！",
              "note": "一월 二화 三수 四목 五금 六토 日일；連音注意 월요일 [워료일]、목요일 [모교일]、금요일 [그묘일]、일요일 [이료일]。"
            },
            {
              "id": "l7_3",
              "type": "practice",
              "number": 3,
              "focus": "6월 유월 (例外月份)",
              "question": "생일이 언제예요?",
              "questionPron": "생이리 언제예요?",
              "questionRom": "saeng-i-ri eon-je-ye-yo?",
              "answer": "6월 15일이에요.",
              "answerReading": "유월 십오 일이에요.",
              "answerPron": "유월 시보이리에요.",
              "answerRom": "yu-wol si-bo-i-ri-e-yo.",
              "answerTemplate": "[數字]월 [數字]일이에요.",
              "zh": "生日是什麼時候？／是 6 月 15 日。",
              "listeningTip": "必考例外：6월 唸 [유월]（不唸 육월）！",
              "note": "언제 是「什麼時候」，問日期、月份、星期都可以用 언제。"
            },
            {
              "id": "l7_4",
              "type": "practice",
              "number": 4,
              "focus": "10월 시월 (例外月份)",
              "question": "언제 한국에 가요?",
              "questionPron": "언제 한구게 가요?",
              "questionRom": "eon-je han-gu-ge ga-yo?",
              "answer": "10월 3일에 가요.",
              "answerReading": "시월 삼 일에 가요.",
              "answerPron": "시월 사미레 가요.",
              "answerRom": "si-wol sa-mi-re ga-yo.",
              "answerTemplate": "[數字]월 [數字]일에 가요.",
              "zh": "什麼時候去韓國？／10 月 3 日去。",
              "listeningTip": "必考例外：10월 唸 [시월]（不唸 십월）！",
              "note": "特定日期後面要加助詞 에（10월 3일에）。"
            },
            {
              "id": "l7_5",
              "type": "practice",
              "number": 5,
              "focus": "어제 / 그제 (昨天／前天)",
              "question": "어제하고 그제가 무슨 요일이었어요?",
              "questionPron": "어제하고 그제가 무슨 요이리어써요?",
              "questionRom": "eo-je-ha-go geu-je-ga mu-seun yo-i-ri-eo-sseo-yo?",
              "answer": "어제는 화요일, 그제는 월요일이에요.",
              "answerPron": "어제는 화요일, 그제는 워료이리에요.",
              "answerRom": "eo-je-neun hwa-yo-il, geu-je-neun wo-ryo-i-ri-e-yo.",
              "answerTemplate": "어제는 [星期], 그제는 [星期].",
              "zh": "昨天和前天是星期幾？／昨天星期二、前天星期一。",
              "note": "前天 그제(그저께) → 昨天 어제(어저께) → 今天 오늘 → 明天 내일 → 後天 모레。"
            },
            {
              "id": "l7_6",
              "type": "practice",
              "number": 6,
              "focus": "내일 / 모레 (明天／後天)",
              "question": "모레가 며칠이에요?",
              "questionPron": "모레가 며치리에요?",
              "questionRom": "mo-re-ga myeo-chi-ri-e-yo?",
              "answer": "내일은 24일, 모레는 25일이에요.",
              "answerReading": "내일은 이십사 일, 모레는 이십오 일이에요.",
              "answerPron": "내이른 이십싸일, 모레는 이시보이리에요.",
              "answerRom": "nae-i-reun i-sip-sa-il, mo-re-neun i-sip-o-i-ri-e-yo.",
              "answerTemplate": "내일은 [數字]일, 모레는 [數字]일이에요.",
              "zh": "後天是幾號？／明天 24 號，後天 25 號。"
            },
            {
              "id": "l7_7",
              "type": "practice",
              "number": 7,
              "focus": "작년 / 올해 / 내년 (去年／今年／明年)",
              "question": "올해가 몇 년이에요?",
              "questionPron": "올해가 면 녀니에요?",
              "questionRom": "ol-hae-ga myeon nyeo-ni-e-yo?",
              "answer": "올해는 2026년이에요. 작년은 2025년, 내년은 2027년이에요.",
              "answerReading": "올해는 이천이십육 년이에요. 작년은 이천이십오 년, 내년은 이천이십칠 년이에요.",
              "answerPron": "올해는 이처니심늉녀니에요. 장녀는 이처니시보년, 내녀는 이처니십칠려니에요.",
              "answerRom": "ol-hae-neun i-cheo-ni-sim-nyung-nyeo-ni-e-yo. jang-nyeo-neun i-cheo-ni-si-bo-nyeon, nae-nyeo-neun i-cheo-ni-sip-chil-lyeo-ni-e-yo.",
              "answerTemplate": "올해는 [數字]년이에요.",
              "zh": "今年是幾年？／今年 2026 年，去年 2025 年，明年 2027 年。",
              "listeningTip": "작년 鼻音化 [장년]；올해 [올해]（口語常弱化為 [오래]）。"
            },
            {
              "id": "l7_8",
              "type": "practice",
              "number": 8,
              "focus": "지난달 / 이번 달 / 다음 달",
              "question": "다음 달이 몇 월이에요?",
              "questionPron": "다음 따리 며둬리에요?",
              "questionRom": "da-eum dda-ri myeo-dwo-ri-e-yo?",
              "answer": "이번 달은 12월이에요. 지난달은 11월, 다음 달은 1월이에요.",
              "answerReading": "이번 달은 십이월이에요. 지난달은 십일월, 다음 달은 일월이에요.",
              "answerPron": "이번 다른 시비워리에요. 지난다른 시비뤌, 다음 따른 이뤌이에요.",
              "answerRom": "i-beon da-reun si-bi-wo-ri-e-yo. ji-nan-da-reun si-bi-rwol, da-eum dda-reun i-rwo-ri-e-yo.",
              "answerTemplate": "다음 달은 [數字]월이에요.",
              "zh": "下個月是幾月？／這個月 12 月，上個月 11 月，下個月 1 月。",
              "listeningTip": "지난（上個）→ 이번（這個）→ 다음（下個）；接 달 不加空格的有 지난달。"
            },
            {
              "id": "l7_9",
              "type": "practice",
              "number": 9,
              "focus": "지난주 / 이번 주 / 다음 주 / 시험",
              "question": "한국어 시험이 언제예요?",
              "questionPron": "한구거 시허미 언제예요?",
              "questionRom": "han-gu-geo si-heo-mi eon-je-ye-yo?",
              "answer": "다음 주 금요일이에요.",
              "altAnswer": "이번 주 목요일이에요.",
              "answerPron": "다음 쭈 그묘이리에요.",
              "answerRom": "da-eum jju geu-myo-i-ri-e-yo.",
              "answerTemplate": "[지난주 / 이번 주 / 다음 주] [星期]이에요.",
              "zh": "韓文考試是什麼時候？／是下週五。",
              "listeningTip": "지난주（上週）/ 이번 주（這週）/ 다음 주（下週）；금요일 連音 [그묘일]。"
            },
            {
              "id": "l7_10",
              "type": "practice",
              "number": 10,
              "focus": "주중 / 평일 / 주말 / 쉬다",
              "question": "주말에 뭐 해요?",
              "questionPron": "주마레 뭐 해요?",
              "questionRom": "ju-ma-re mwo hae-yo?",
              "answer": "평일에는 공부해요. 주말에는 집에서 쉬어요.",
              "altAnswer": "주중에는 일하고 주말에는 쉬어요.",
              "answerPron": "평이레는 공부해요. 주마레는 지베서 쉬어요.",
              "answerRom": "pyeong-i-re-neun gong-bu-hae-yo. ju-ma-re-neun ji-be-seo swi-eo-yo.",
              "answerTemplate": "주말에 [活動 / 쉬어요].",
              "zh": "週末做什麼？／平日讀書，週末在家休息。",
              "listeningTip": "주중/평일（平日）↔ 주말（週末）；쉬다 → 쉽니다 / 쉬어요。"
            },
            {
              "id": "l7_11",
              "type": "practice",
              "number": 11,
              "focus": "듣기 / 읽기 / 시험 / 끝나다",
              "question": "듣기하고 읽기 시험이 언제 끝나요?",
              "questionPron": "듣끼하고 일끼 시허미 언제 끈나요?",
              "questionRom": "deut-kki-ha-go il-kki si-heo-mi eon-je kkeun-na-yo?",
              "answer": "이번 주 토요일에 끝나요.",
              "answerPron": "이번 쭈 토요이레 끈나요.",
              "answerRom": "i-beon jju to-yo-i-re kkeun-na-yo.",
              "answerTemplate": "[日期／星期]에 끝나요 / 끝납니다.",
              "zh": "聽力和閱讀考試什麼時候結束？／這週六結束。",
              "listeningTip": "읽기 ㄺ 遇 ㄱ 唸 [일끼]；끝나다 鼻音化 [끈나요]。"
            },
            {
              "id": "l7_12",
              "type": "practice",
              "number": 12,
              "focus": "방학 (寒暑假)",
              "question": "방학이 언제예요?",
              "questionPron": "방하기 언제예요?",
              "questionRom": "bang-ha-gi eon-je-ye-yo?",
              "answer": "7월하고 8월이 방학이에요.",
              "answerReading": "칠월하고 팔월이 방학이에요.",
              "answerPron": "치뤌하고 파뤄리 방하기에요.",
              "answerRom": "chi-rwol-ha-go pa-rwo-ri bang-ha-gi-e-yo.",
              "answerTemplate": "[數字]월부터 [數字]월까지 방학이에요.",
              "zh": "什麼時候放假？／7 月和 8 月放假。",
              "listeningTip": "7월 連音 [치뤌]；8월 連音 [파뤌]。"
            },
            {
              "id": "l7_13",
              "type": "practice",
              "number": 13,
              "focus": "달력 (月曆)",
              "question": "가방에 달력이 있어요?",
              "questionPron": "가방에 달려기 이써요?",
              "questionRom": "ga-bang-e dal-lyeo-gi is-seo-yo?",
              "answer": "아니요, 책상 위에 달력이 있어요.",
              "answerPron": "아니요, 책쌍 위에 달려기 이써요.",
              "answerRom": "a-ni-yo, chaek-sang wi-e dal-lyeo-gi is-seo-yo.",
              "answerTemplate": "[位置]에 달력이 있어요.",
              "zh": "包包裡有月曆嗎？／不，書桌上面有月曆。",
              "listeningTip": "달력+이 連音 [달려기]。"
            },
            {
              "id": "l7_14",
              "type": "practice",
              "number": 14,
              "focus": "북한산 / 아름답다 / 정말",
              "question": "북한산이 어때요?",
              "questionPron": "부칸사니 어때요?",
              "questionRom": "bu-kan-sa-ni eo-ttae-yo?",
              "answer": "정말 아름다워요!",
              "answerPron": "정말 아름다워요!",
              "answerRom": "jeong-mal a-reum-da-wo-yo!",
              "answerTemplate": "정말 아름다워요 / 아름답습니다.",
              "zh": "北漢山怎麼樣？／真的很美麗！",
              "listeningTip": "북한산 ㄱ+ㅎ 激音化 [부칸산]；아름답다 ㅂ不規則 → [아름다워요]。"
            },
            {
              "id": "l7_15",
              "type": "practice",
              "number": 15,
              "focus": "놀이공원 (遊樂園)",
              "question": "일요일에 어디에 가요?",
              "questionPron": "이료이레 어디에 가요?",
              "questionRom": "i-ryo-i-re eo-di-e ga-yo?",
              "answer": "일요일에 놀이공원에 가요.",
              "answerPron": "이료이레 노리공워네 가요.",
              "answerRom": "i-ryo-i-re no-ri-gong-wo-ne ga-yo.",
              "answerTemplate": "[星期]에 놀이공원에 가요.",
              "zh": "星期天要去哪裡？／星期天要去遊樂園。"
            },
            {
              "id": "l7_16",
              "type": "practice",
              "number": 16,
              "focus": "수영장 / 많이 (游泳池／很多)",
              "question": "수영장에 사람이 많아요?",
              "questionPron": "수영장에 사라미 마나요?",
              "questionRom": "su-yeong-jang-e sa-ra-mi ma-na-yo?",
              "answer": "네, 주말에는 사람이 많이 와요.",
              "answerPron": "네, 주마레는 사라미 마니 와요.",
              "answerRom": "ne, ju-ma-re-neun sa-ra-mi ma-ni wa-yo.",
              "answerTemplate": "네, 많이 와요 / 많아요.",
              "zh": "游泳池人多嗎？／是的，週末很多人來。",
              "listeningTip": "副詞 많이（很多地）ㅎ 脫落唸 [마니]。"
            },
            {
              "id": "l7_17",
              "type": "practice",
              "number": 17,
              "focus": "막걸리 (馬格利酒)",
              "question": "금요일 저녁에 막걸리를 마셔요?",
              "questionPron": "그묘일 저녀게 막껄리를 마셔요?",
              "questionRom": "geu-myo-il jeo-nyeo-ge mak-kkeol-li-reul ma-syeo-yo?",
              "answer": "네, 친구하고 막걸리를 마셔요.",
              "answerPron": "네, 친구하고 막껄리를 마셔요.",
              "answerRom": "ne, chin-gu-ha-go mak-kkeol-li-reul ma-syeo-yo.",
              "answerTemplate": "네, 막걸리를 마셔요.",
              "zh": "週五晚上喝馬格利酒嗎？／是的，跟朋友喝馬格利酒。",
              "listeningTip": "막걸리 ㄱ+ㄱ 緊音化 [막껄리]。"
            },
            {
              "id": "l7_18",
              "type": "practice",
              "number": 18,
              "focus": "피곤하다 / 쉬다 (疲累／休息)",
              "question": "오늘 많이 피곤해요?",
              "questionPron": "오늘 마니 피곤해요?",
              "questionRom": "o-neul ma-ni pi-gon-hae-yo?",
              "answer": "네, 정말 피곤해요. 그래서 집에서 쉬어요.",
              "answerPron": "네, 정말 피곤해요. 그래서 지베서 쉬어요.",
              "answerRom": "ne, jeong-mal pi-gon-hae-yo. geu-rae-seo ji-be-seo swi-eo-yo.",
              "answerTemplate": "네, 피곤해요. 그래서 쉬어요.",
              "zh": "今天很累嗎？／是的，真的很累，所以在家休息。"
            },
            {
              "id": "l7_19",
              "type": "practice",
              "number": 19,
              "focus": "언제 / 백화점에 (激音化＋連音)",
              "question": "언제 백화점에 가요?",
              "questionPron": "언제 배콰저메 가요?",
              "questionRom": "eon-je bae-kwa-jeo-me ga-yo?",
              "answer": "이번 주 토요일에 가요.",
              "altAnswer": "주말에 백화점에 가요.",
              "answerPron": "이번 쭈 토요이레 가요.",
              "answerRom": "i-beon jju to-yo-i-re ga-yo.",
              "answerTemplate": "[日期／星期]에 가요.",
              "zh": "什麼時候去百貨公司？／這週六去。",
              "listeningTip": "抓開頭「언제（何時）」＋「배콰저메（百貨公司）」→ 直接回時間＋에 가요！",
              "note": "백(ㄱ) + 화(ㅎ) 激音化變「콰」，점(ㅁ) + 에 連音變「저메」→ [배콰저메]。"
            },
            {
              "id": "l7_20",
              "type": "practice",
              "number": 20,
              "focus": "몇 월 며칠에 / 명동에서",
              "question": "몇 월 며칠에 명동에서 친구를 만나요?",
              "questionPron": "며둴 며치레 명동에서 친구를 만나요?",
              "questionRom": "myeo-dwol myeo-chi-re myeong-dong-e-seo chin-gu-reul man-na-yo?",
              "answer": "12월 27일에 명동에서 친구를 만나요.",
              "answerReading": "십이월 이십칠 일에 명동에서 친구를 만나요.",
              "answerPron": "시비월 이십치리레 명동에서 친구를 만나요.",
              "answerRom": "si-bi-wol i-sip-chi-ri-re myeong-dong-e-seo chin-gu-reul man-na-yo.",
              "answerTemplate": "[數字]월 [數字]일에 만나요.",
              "zh": "幾月幾號在明洞見朋友？／12 月 27 號在明洞見朋友。",
              "listeningTip": "必背兩大音變：몇 월 → [며둴]（不是 며철）；며칠에 → [며치레]。",
              "note": "몇(ㅊ) 在實質語素 월 前先變代表音 ㄷ(멷)，再連音成 [며둴]；며칠 本身就是 ㅊ 收尾，加 에 連音成 [며치레]；명동(ㅇ) 不連音。"
            },
            {
              "id": "l7_21",
              "type": "practice",
              "number": 21,
              "focus": "화요일에 무엇을 (連音)",
              "question": "화요일에 무엇을 해요?",
              "questionPron": "화요이레 무어슬 해요?",
              "questionRom": "hwa-yo-i-re mu-eo-seul hae-yo?",
              "answer": "화요일에 한국어를 공부해요.",
              "altAnswer": "화요일에 영화를 봐요.",
              "answerPron": "화요이레 한구거를 공부해요.",
              "answerRom": "hwa-yo-i-re han-gu-geo-reul gong-bu-hae-yo.",
              "answerTemplate": "화요일에 [動作 -아요/어요/해요].",
              "zh": "星期二做什麼？／星期二學韓文。",
              "listeningTip": "抓「화요이레（週二）」＋「무어슬 해요（做什麼）」，回答直接接動作即可。",
              "note": "連音兩處：화요일(ㄹ)+에 → [화요이레]；무엇(ㅅ)+을 → [무어슬]（口語常簡化成 뭐 해요?）。"
            },
            {
              "id": "l7_22",
              "type": "practice",
              "number": 22,
              "focus": "무슨 요일에 집에 있어요?",
              "question": "무슨 요일에 집에 있어요?",
              "questionPron": "무슨 요이레 지베 이써요?",
              "questionRom": "mu-seun yo-i-re ji-be is-seo-yo?",
              "answer": "일요일에 집에 있어요.",
              "altAnswer": "주말에 집에 있어요.",
              "answerPron": "이료이레 지베 이써요.",
              "answerRom": "i-ryo-i-re ji-be is-seo-yo.",
              "answerTemplate": "[월/화/수/목/금/토/일]요일에 집에 있어요.",
              "zh": "星期幾在家？／星期日在家。",
              "listeningTip": "抓「무슨 요일（星期幾）」，快讀時「무슨 요일」有時會帶點黏音感。",
              "note": "三處連音：요일(ㄹ)+에 → [요이레]；집(ㅂ)+에 → [지베]；있(ㅆ)+어요 → [이써요]。回答 일요일에 唸 [이료이레]。"
            },
            {
              "id": "l7_23",
              "type": "practice",
              "number": 23,
              "focus": "며칠에 운동을 해요?",
              "question": "며칠에 운동을 해요?",
              "questionPron": "며치레 운동을 해요?",
              "questionRom": "myeo-chi-re un-dong-eul hae-yo?",
              "answer": "15일에 운동을 해요.",
              "answerReading": "십오 일에 운동을 해요.",
              "answerPron": "시보이레 운동을 해요.",
              "answerRom": "si-bo-i-re un-dong-eul hae-yo.",
              "altAnswer": "수요일에 운동을 해요.",
              "answerTemplate": "[數字]일에 운동을 해요.",
              "zh": "幾號做運動？／15 號做運動。",
              "listeningTip": "聽到「며치레」就是問「幾號」，直接回「[漢字數字]일에」；口語快讀「운동을 해요」有時會略微黏音。",
              "note": "며칠(ㄹ)+에 → [며치레]；운동(ㅇ) 不連音 → [운동을]。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 8,
      "title": "旅行、料理點餐、量詞與味道形容詞",
      "pages": "8課",
      "sections": [
        {
          "id": "l8_travel_food",
          "page": "8課",
          "title": "여행과 음식（旅行＋料理點餐・量詞・味道與形容詞）",
          "grammar": "몇 명/분/인분/잔/그릇/개? ｜ ㅂ 불규칙(맵다→매워요) ｜ 規則 ㅂ(좁다→좁아요) ｜ 르 불규칙(다르다→달라요)",
          "sourceNote": "註：依 vocab.js 第 8 課全部料理、量詞與形容詞編寫，並結合旅行常用詞（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l8_1",
              "type": "practice",
              "number": 1,
              "focus": "분 / 명 / 한식집",
              "question": "어서 오세요! 한식집입니다. 몇 분이세요?",
              "questionPron": "어서 오세요! 한식찌빔니다. 멷 부니세요?",
              "questionRom": "eo-seo o-se-yo! han-sik-jji-bim-ni-da. myeot bu-ni-se-yo?",
              "answer": "두 명이에요.",
              "altAnswer": "네 명입니다.",
              "answerReading": "두 명이에요.",
              "answerPron": "두 명이에요.",
              "answerRom": "du myeong-i-e-yo.",
              "answerTemplate": "[한/두/세/네] 명이에요 / 분입니다.",
              "zh": "歡迎光臨！這裡是韓式餐廳。請問幾位？／兩位。",
              "listeningTip": "店員問「멷 부니세요?」是在問幾位！用固有詞數字（한/두/세/네）＋명/분。"
            },
            {
              "id": "l8_2",
              "type": "practice",
              "number": 2,
              "focus": "주문하다 / 1인분 / 된장찌개 / 순두부찌개",
              "question": "뭐 주문하시겠어요?",
              "questionPron": "뭐 주문하시게써요?",
              "questionRom": "mwo ju-mun-ha-si-ge-sseo-yo?",
              "answer": "된장찌개 1인분하고 순두부찌개 1인분 주세요.",
              "answerReading": "된장찌개 일 인분하고 순두부찌개 일 인분 주세요.",
              "answerPron": "된장찌개 이린분하고 순두부찌개 이린분 주세요.",
              "answerRom": "doen-jang-jji-gae i-rin-bun-ha-go sun-du-bu-jji-gae i-rin-bun ju-se-yo.",
              "answerTemplate": "[料理] [數字]인분 주세요.",
              "zh": "請問要點什麼？／請給我一份大醬湯和一份嫩豆腐鍋。",
              "listeningTip": "抓「주문」直接回「[料理] … 주세요」；인분 用漢字詞數字（일 인분 [이린분]、이 인분）。"
            },
            {
              "id": "l8_3",
              "type": "practice",
              "number": 3,
              "focus": "그릇 / 삼계탕 / 냉면",
              "question": "삼계탕하고 냉면, 몇 그릇 드시겠어요?",
              "questionPron": "삼계탕하고 냉면, 멷 그륻 드시게써요?",
              "questionRom": "sam-gye-tang-ha-go naeng-myeon, myeot geu-reut deu-si-ge-sseo-yo?",
              "answer": "삼계탕 한 그릇하고 냉면 두 그릇 주세요.",
              "answerPron": "삼계탕 한 그륻하고 냉면 두 그륻 주세요.",
              "answerRom": "sam-gye-tang han geu-reu-ta-go naeng-myeon du geu-reut ju-se-yo.",
              "answerTemplate": "[料理] [한/두/세] 그릇 주세요.",
              "zh": "蔘雞湯和冷麵要吃幾碗？／請給我一碗蔘雞湯和兩碗冷麵。",
              "listeningTip": "드시다 是「吃／喝」的敬語；碗盤量詞 그릇 配固有詞數字（한/두/세）。"
            },
            {
              "id": "l8_4",
              "type": "practice",
              "number": 4,
              "focus": "분식집 / 떡볶이 / 튀김",
              "question": "분식집에서 무엇을 주문해요?",
              "questionPron": "분식찌베서 무어슬 주문해요?",
              "questionRom": "bun-sik-jji-be-seo mu-eo-seul ju-mun-hae-yo?",
              "answer": "떡볶이하고 튀김을 주문해요.",
              "answerPron": "떡뽀끼하고 튀기믈 주문해요.",
              "answerRom": "tteok-ppo-kki-ha-go twi-gi-meul ju-mun-hae-yo.",
              "answerTemplate": "[小吃]을/를 주문해요.",
              "zh": "在小吃店點什麼？／點辣炒年糕和炸物。",
              "listeningTip": "분식집 [분식찝]；떡볶이 [떡뽀끼]。"
            },
            {
              "id": "l8_5",
              "type": "practice",
              "number": 5,
              "focus": "중국집 / 자장면 / 짬뽕 / 탕수육",
              "question": "중국집에서 자장면하고 짬뽕을 먹어요?",
              "questionPron": "중국찌베서 자장면하고 짬뽕을 머거요?",
              "questionRom": "jung-guk-jji-be-seo ja-jang-myeon-ha-go jjam-ppong-eul meo-geo-yo?",
              "answer": "네, 그리고 탕수육도 주문해요.",
              "answerPron": "네, 그리고 탕수육또 주문해요.",
              "answerRom": "ne, geu-ri-go tang-su-yuk-tto ju-mun-hae-yo.",
              "answerTemplate": "네, [中華料理]을/를 먹어요.",
              "zh": "在中華料理店吃炸醬麵和炒碼麵嗎？／是的，而且也點糖醋肉。"
            },
            {
              "id": "l8_6",
              "type": "practice",
              "number": 6,
              "focus": "일식집 / 초밥 / 생선회 / 생선 / 돈가스",
              "question": "일식집에서는 무엇이 제일 맛있어요?",
              "questionPron": "일식찌베서는 무어시 제일 마시써요?",
              "questionRom": "il-sik-jji-be-seo-neun mu-eo-si je-il ma-si-sseo-yo?",
              "answer": "초밥하고 생선회하고 돈가스가 제일 맛있어요.",
              "answerPron": "초밥하고 생선회하고 돈가스가 제일 마시써요.",
              "answerRom": "cho-bap-ha-go saeng-seon-hoe-ha-go don-ga-seu-ga je-il ma-si-sseo-yo.",
              "answerTemplate": "[料理]이/가 제일 맛있어요.",
              "zh": "日式料理店什麼最好吃？／壽司、生魚片和炸豬排最好吃。",
              "listeningTip": "제일 是「最」。"
            },
            {
              "id": "l8_7",
              "type": "practice",
              "number": 7,
              "focus": "패밀리 레스토랑 / 스테이크 / 스파게티 / 피자",
              "question": "패밀리 레스토랑에서 뭐 드세요?",
              "questionPron": "패밀리 레스토랑에서 뭐 드세요?",
              "questionRom": "pae-mil-li re-seu-to-rang-e-seo mwo deu-se-yo?",
              "answer": "스테이크하고 스파게티하고 피자를 먹어요.",
              "answerPron": "스테이크하고 스파게티하고 피자를 머거요.",
              "answerRom": "seu-te-i-keu-ha-go seu-pa-ge-ti-ha-go pi-ja-reul meo-geo-yo.",
              "answerTemplate": "[西餐料理]을/를 먹어요.",
              "zh": "在家庭餐廳吃什麼？／吃牛排、義大利麵和披薩。"
            },
            {
              "id": "l8_8",
              "type": "practice",
              "number": 8,
              "focus": "잔 / 콜라 / 사이다 / 맥주 / 소주",
              "question": "음료수나 술, 몇 잔 드릴까요?",
              "questionPron": "음뇨수나 술, 멷 짠 드릴까요?",
              "questionRom": "eum-nyo-su-na sul, myeot jjan deu-ril-kka-yo?",
              "answer": "콜라 한 잔, 사이다 한 잔, 맥주 두 잔, 소주 한 병 주세요.",
              "answerPron": "콜라 한 잔, 사이다 한 잔, 맥쭈 두 잔, 소주 한 병 주세요.",
              "answerRom": "kol-la han jan, sa-i-da han jan, maek-jju du jan, so-ju han byeong ju-se-yo.",
              "answerTemplate": "[飲料/酒] [한/두/세] 잔 주세요.",
              "zh": "飲料或酒需要幾杯呢？／請給我一杯可樂、一杯汽水、兩杯啤酒和一瓶燒酒。",
              "listeningTip": "잔（杯）配固有詞數字；맥주 緊音化 [맥쭈]。"
            },
            {
              "id": "l8_9",
              "type": "practice",
              "number": 9,
              "focus": "맵다 / 뜨겁다 (辣／燙・ㅂ不規則)",
              "question": "순두부찌개가 어때요? 매워요?",
              "questionPron": "순두부찌개가 어때요? 매워요?",
              "questionRom": "sun-du-bu-jji-gae-ga eo-ttae-yo? mae-wo-yo?",
              "answer": "조금 맵고 뜨거워요. 그렇지만 아주 맛있어요.",
              "answerPron": "조금 맵꼬 뜨거워요. 그러치만 아주 마시써요.",
              "answerRom": "jo-geum maep-kko tteu-geo-wo-yo. geu-reo-chi-man a-ju ma-si-sseo-yo.",
              "answerTemplate": "조금 매워요 / 뜨거워요.",
              "zh": "嫩豆腐鍋怎麼樣？辣嗎？／有點辣也很燙，不過非常好吃。",
              "listeningTip": "ㅂ不規則：맵다 → [매워요]；뜨겁다 → [뜨거워요]。"
            },
            {
              "id": "l8_10",
              "type": "practice",
              "number": 10,
              "focus": "차갑다 / 달다 / 아이스크림 / 사탕",
              "question": "아이스크림하고 사탕이 어때요?",
              "questionPron": "아이스크림하고 사탕이 어때요?",
              "questionRom": "a-i-seu-keu-rim-ha-go sa-tang-i eo-ttae-yo?",
              "answer": "아이스크림은 차갑고 사탕은 달아요.",
              "answerPron": "아이스크리믄 차갑꼬 사탕은 다라요.",
              "answerRom": "a-i-seu-keu-ri-meun cha-gap-kko sa-tang-eun da-ra-yo.",
              "answerTemplate": "[食物]은/는 차가워요 / 달아요.",
              "zh": "冰淇淋和糖果怎麼樣？／冰淇淋很冰涼，糖果很甜。",
              "listeningTip": "차갑다 ㅂ不規則 → [차가워요]；달다 ㄹ脫落 → 답니다 / 달아요 [다라요]。"
            },
            {
              "id": "l8_11",
              "type": "practice",
              "number": 11,
              "focus": "짜다 / 싱겁다 / 시다 / 쓰다 / 설탕 / 소금",
              "question": "음식 맛이 어때요? 짜요? 싱거워요?",
              "questionPron": "음식 마시 어때요? 짜요? 싱거워요?",
              "questionRom": "eum-sik ma-si eo-ttae-yo? jja-yo? sing-geo-wo-yo?",
              "answer": "조금 싱거워요. 소금 주세요. 커피는 쓰고 귤은 셔요.",
              "altAnswer": "설탕을 많이 넣으면 달아요.",
              "answerPron": "조금 싱거워요. 소금 주세요. 커피는 쓰고 규른 셔요.",
              "answerRom": "jo-geum sing-geo-wo-yo. so-geum ju-se-yo. keo-pi-neun sseu-go gyu-reun syeo-yo.",
              "answerTemplate": "짜요 / 싱거워요 / 셔요 / 써요.",
              "zh": "味道怎麼樣？鹹嗎？淡嗎？／有點淡，請給我鹽。咖啡苦、橘子酸。",
              "note": "味道詞：달다(甜)/짜다(鹹)/싱겁다(淡→싱거워요)/시다(酸→셔요)/쓰다(苦→써요)/맵다(辣→매워요)。"
            },
            {
              "id": "l8_12",
              "type": "practice",
              "number": 12,
              "focus": "처음 / 값 / 그럼",
              "question": "한국 음식은 처음이에요? 값이 어때요?",
              "questionPron": "한국 음시근 처으미에요? 갑씨 어때요?",
              "questionRom": "han-guk eum-si-geun cheo-eu-mi-e-yo? gap-ssi eo-ttae-yo?",
              "answer": "네, 처음이에요. 값도 싸요. 그럼 자주 올게요!",
              "answerPron": "네, 처으미에요. 갑또 싸요. 그럼 자주 올게요!",
              "answerRom": "ne, cheo-eu-mi-e-yo. gap-tto ssa-yo. geu-reom ja-ju ol-ge-yo!",
              "answerTemplate": "네, 처음이에요. 값이 싸요 / 비싸요.",
              "zh": "第一次吃韓式料理嗎？價格怎麼樣？／是的，第一次，價格也便宜！那我常來！",
              "listeningTip": "값（價格）雙收尾 ㅄ：單唸 [갑]，接도 [갑또]，接이 [갑씨]。",
              "answerType": "both"
            },
            {
              "id": "l8_13",
              "type": "practice",
              "number": 13,
              "focus": "여행 + 가깝다 ↔ 멀다 (近↔遠)",
              "question": "여행할 때 공항이 호텔에서 가까워요?",
              "questionPron": "여행할 때 공항이 호테레서 가까워요?",
              "questionRom": "yeo-haeng-hal ttae gong-hang-i ho-te-re-seo ga-kka-wo-yo?",
              "answer": "아니요, 조금 멀어요. 비행기 타고 가요.",
              "altAnswer": "네, 아주 가까워요.",
              "answerPron": "아니요, 조금 머러요. 비행기 타고 가요.",
              "answerRom": "a-ni-yo, jo-geum meo-reo-yo. bi-haeng-gi ta-go ga-yo.",
              "answerTemplate": "네, 가까워요. / 아니요, 멀어요.",
              "zh": "旅行時機場離飯店近嗎？／不，有點遠，要搭飛機去。",
              "listeningTip": "가깝다 ㅂ不規則 → [가까워요]；멀다 ㄹ脫落 → 멉니다 / 멀어요 [머러요]。"
            },
            {
              "id": "l8_14",
              "type": "practice",
              "number": 14,
              "focus": "여행 + 여권 / 지도 / 비자",
              "question": "여행 갈 때 여권하고 지도하고 비자가 다 있어요?",
              "questionPron": "여행 갈 때 여꿘하고 지도하고 비자가 다 이써요?",
              "questionRom": "yeo-haeng gal ttae yeo-kkwon-ha-go ji-do-ha-go bi-ja-ga da is-seo-yo?",
              "answer": "네, 가방 안에 여권하고 지도가 다 있어요.",
              "answerPron": "네, 가방 아네 여꿘하고 지도가 다 이써요.",
              "answerRom": "ne, ga-bang a-ne yeo-kkwon-ha-go ji-do-ga da is-seo-yo.",
              "answerTemplate": "네, 다 있어요.",
              "zh": "去旅行時護照、地圖和簽證都在嗎？／是的，包包裡護照和地圖都在。"
            },
            {
              "id": "l8_15",
              "type": "practice",
              "number": 15,
              "focus": "넓다 ↔ 좁다 (寬↔窄・規則ㅂ陷阱)",
              "question": "식당이 넓어요?",
              "questionPron": "식땅이 널버요?",
              "questionRom": "sik-dang-i neol-beo-yo?",
              "answer": "아니요, 좁아요. 그렇지만 깨끗해요.",
              "answerPron": "아니요, 조바요. 그러치만 깨끄태요.",
              "answerRom": "a-ni-yo, jo-ba-yo. geu-reo-chi-man kkae-kkeu-tae-yo.",
              "answerTemplate": "네, 넓어요. / 아니요, 좁아요.",
              "zh": "餐廳寬廣嗎？／不，很窄，不過很乾淨。",
              "listeningTip": "超常考陷阱：좁다 是規則變化 [조바요]，絕對不是 조워요！"
            },
            {
              "id": "l8_16",
              "type": "practice",
              "number": 16,
              "focus": "높다 ↔ 낮다 (高↔低)",
              "question": "산이 높아요?",
              "questionPron": "사니 노파요?",
              "questionRom": "sa-ni no-pa-yo?",
              "answer": "네, 높아요. 이 건물은 낮아요.",
              "answerPron": "네, 노파요. 이 건무른 나자요.",
              "answerRom": "ne, no-pa-yo. i geon-mu-reun na-ja-yo.",
              "answerTemplate": "네, 높아요. / 아니요, 낮아요.",
              "zh": "山高嗎？／是的，很高，這棟建築很矮。",
              "listeningTip": "높다 [놉따 / 노파요]；낮다 [낟따 / 나자요]。"
            },
            {
              "id": "l8_17",
              "type": "practice",
              "number": 17,
              "focus": "무겁다 ↔ 가볍다 (重↔輕)",
              "question": "여행 가방이 무거워요?",
              "questionPron": "여행 가방이 무거워요?",
              "questionRom": "yeo-haeng ga-bang-i mu-geo-wo-yo?",
              "answer": "아니요, 가벼워요.",
              "altAnswer": "네, 아주 무거워요.",
              "answerPron": "아니요, 가벼워요.",
              "answerRom": "a-ni-yo, ga-byeo-wo-yo.",
              "answerTemplate": "네, 무거워요. / 아니요, 가벼워요.",
              "zh": "行李箱重嗎？／不，很輕。",
              "listeningTip": "都是 ㅂ 불규칙：무겁다 → [무거워요]；가볍다 → [가벼워요]。"
            },
            {
              "id": "l8_18",
              "type": "practice",
              "number": 18,
              "focus": "두껍다 ↔ 얇다 / 권 / 장 / 종이",
              "question": "이 책이 몇 권이에요? 두꺼워요?",
              "questionPron": "이 채기 멷 꿔니에요? 두꺼워요?",
              "questionRom": "i chae-gi myeot kkwo-ni-e-yo? du-kkeo-wo-yo?",
              "answer": "두 권이에요. 한 권은 두껍고 종이 한 장은 얇아요.",
              "answerPron": "두 궈니에요. 한 궈는 두껍꼬 종이 한 장은 얄바요.",
              "answerRom": "du gwo-ni-e-yo. han gwo-neun du-kkeop-kko jong-i han jang-eun yal-ba-yo.",
              "answerTemplate": "[한/두/세] 권이에요. 두꺼워요 / 얇아요.",
              "zh": "這書有幾本？厚嗎？／有兩本。一本很厚，一張紙很薄。",
              "listeningTip": "권（本/冊）、장（張）配固有詞數字；두껍다 → [두꺼워요]；얇다 → [얄바요]。"
            },
            {
              "id": "l8_19",
              "type": "practice",
              "number": 19,
              "focus": "어렵다 ↔ 쉽다 / 열심히 / 요즘",
              "question": "요즘 한국어가 어려워요?",
              "questionPron": "요즘 한구거가 어려워요?",
              "questionRom": "yo-jeum han-gu-geo-ga eo-ryeo-wo-yo?",
              "answer": "조금 어려워요. 그렇지만 열심히 공부해요.",
              "altAnswer": "아니요, 쉬워요!",
              "answerPron": "조금 어려워요. 그러치만 열씨미 공부해요.",
              "answerRom": "jo-geum eo-ryeo-wo-yo. geu-reo-chi-man yeol-ssi-mi gong-bu-hae-yo.",
              "answerTemplate": "어려워요 / 쉬워요.",
              "zh": "最近韓文難嗎？／有點難，不過我有認真讀。",
              "listeningTip": "어렵다 → [어려워요]；쉽다 → [쉬워요]；열심히 → [열씨미]。",
              "answerType": "yesno"
            },
            {
              "id": "l8_20",
              "type": "practice",
              "number": 20,
              "focus": "귀엽다 / 마리 / 개 / 대 / 살",
              "question": "강아지가 몇 마리예요? 몇 살이에요?",
              "questionPron": "강아지가 면 마리예요? 멷 싸리에요?",
              "questionRom": "gang-a-ji-ga myeon ma-ri-ye-yo? myeot ssa-ri-e-yo?",
              "answer": "두 마리예요. 세 살이고 정말 귀여워요! 자전거도 한 대, 사과 두 개 있어요.",
              "answerPron": "두 마리예요. 세 사리고 정말 귀여워요! 자전거도 한 대, 사과 두 개 이써요.",
              "answerRom": "du ma-ri-ye-yo. se sa-ri-go jeong-mal gwi-yeo-wo-yo! ja-jeon-geo-do han dae, sa-gwa du gae is-seo-yo.",
              "answerTemplate": "[數字] 마리예요 / 살이에요 / 대 있어요 / 개 있어요.",
              "zh": "小狗有幾隻？幾歲了？／兩隻，三歲了，超可愛！還有一台腳踏車和兩顆蘋果。",
              "listeningTip": "動物 마리、歲數 살、車輛大機器 대、物品個 개 全都用固有詞數字。"
            },
            {
              "id": "l8_21",
              "type": "practice",
              "number": 21,
              "focus": "같다 ↔ 다르다 / 덥다 ↔ 춥다",
              "question": "한국하고 대만 날씨가 같아요?",
              "questionPron": "한국하고 대만 날씨가 가타요?",
              "questionRom": "han-guk-ha-go dae-man nal-ssi-ga ga-ta-yo?",
              "answer": "아니요, 달라요. 한국은 겨울에 춥고 대만은 여름에 아주 더워요.",
              "answerPron": "아니요, 달라요. 한구근 겨우레 춥꼬 대마는 여르메 아주 더워요.",
              "answerRom": "a-ni-yo, dal-la-yo. han-gu-geun gyeo-u-re chup-kko dae-ma-neun yeo-reu-me a-ju deo-wo-yo.",
              "answerTemplate": "아니요, 달라요. / 네, 같아요.",
              "zh": "韓國跟台灣天氣一樣嗎？／不，不一樣。韓國冬天冷，台灣夏天非常熱。",
              "listeningTip": "다르다 르不規則 → [달라요]；춥다 → [추워요]；덥다 → [더워요]。"
            },
            {
              "id": "l8_22",
              "type": "practice",
              "number": 22,
              "focus": "담배 / 담배를 피우다 / 건강 / 잡다",
              "question": "여기에서 담배를 피워요?",
              "questionPron": "여기에서 담배를 피워요?",
              "questionRom": "yeo-gi-e-seo dam-bae-reul pi-wo-yo?",
              "answer": "아니요, 담배를 피우지 않아요. 건강에 좋지 않아요.",
              "altAnswer": "가방을 잡아요.",
              "answerPron": "아니요, 담배를 피우지 아나요. 건강에 조치 아나요.",
              "answerRom": "a-ni-yo, dam-bae-reul pi-u-ji a-na-yo. geon-gang-e jo-chi a-na-yo.",
              "answerTemplate": "아니요, 담배를 피우지 않아요.",
              "zh": "在這裡抽菸嗎？／不，不抽菸，對健康不好。",
              "listeningTip": "피우다 → [피워요]；좋지 ㅎ+ㅈ 激音化 → [조치]；잡다（抓）是規則 ㅂ → [자바요]。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 9,
      "title": "時間、幾點幾分與日常行程",
      "pages": "9課",
      "sections": [
        {
          "id": "l9_time",
          "page": "9課",
          "title": "시간과 하루（幾點幾分・固有詞時＋漢字詞分・一日行程）",
          "grammar": "시(點) = 固有詞(한/두/세/네/다섯/여섯/일곱/여덟/아홉/열/열한/열두) ｜ 분(分) = 漢字詞(오/십/이십/삼십=반) ｜ [時間]에",
          "sourceNote": "註：依 vocab.js 第 9 課全部時間與動作詞彙編寫的練習句（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l9_1",
              "type": "practice",
              "number": 1,
              "focus": "몇 시 몇 분 (現在幾點)",
              "question": "지금 몇 시 몇 분이에요?",
              "questionPron": "지금 멷 시 멷 부니에요?",
              "questionRom": "ji-geum myeot si myeot bu-ni-e-yo?",
              "answer": "오전 9시 20분이에요.",
              "answerReading": "오전 아홉 시 이십 분이에요.",
              "answerPron": "오전 아홉 시 이십 뿌니에요.",
              "answerRom": "o-jeon a-hop si i-sip ppu-ni-e-yo.",
              "answerTemplate": "[오전/오후] [固有詞]시 [漢字詞]분이에요.",
              "zh": "現在幾點幾分？／上午 9 點 20 分。",
              "listeningTip": "「시」用固有詞（한/두/세/네…），「분」用漢字詞（오/십/이십…）！"
            },
            {
              "id": "l9_2",
              "type": "practice",
              "number": 2,
              "focus": "오전 / 오후 / 반 (30分)",
              "question": "지금 몇 시예요?",
              "questionPron": "지금 멷 시예요?",
              "questionRom": "ji-geum myeot si-ye-yo?",
              "answer": "오후 2시 반이에요.",
              "answerReading": "오후 두 시 반이에요.",
              "answerPron": "오후 두 시 바니에요.",
              "answerRom": "o-hu du si ba-ni-e-yo.",
              "answerTemplate": "[오전/오후] [固有詞]시 반이에요.",
              "zh": "現在幾點？／下午 2 點半。",
              "listeningTip": "30분（삼십 분）＝ 반（半）。"
            },
            {
              "id": "l9_3",
              "type": "practice",
              "number": 3,
              "focus": "아침 / 일어나다 (早上起床)",
              "question": "아침 몇 시에 일어나요?",
              "questionPron": "아침 멷 시에 이러나요?",
              "questionRom": "a-chim myeot si-e i-reo-na-yo?",
              "answer": "아침 7시 30분에 일어나요.",
              "answerReading": "아침 일곱 시 삼십 분에 일어나요.",
              "answerPron": "아침 일곱 씨 삼십 뿌네 이러나요.",
              "answerRom": "a-chim il-gop ssi sam-sip ppu-ne i-reo-na-yo.",
              "answerTemplate": "아침 [數字]시에 일어나요.",
              "zh": "早上幾點起床？／早上 7 點 30 分起床。",
              "listeningTip": "일어나다 連音 [이러나요]；일곱 시 ㅂ+ㅅ 緊音化 [일곱 씨]。"
            },
            {
              "id": "l9_4",
              "type": "practice",
              "number": 4,
              "focus": "수업 / 시작하다 / 끝나다 (上課開始／結束)",
              "question": "수업이 몇 시에 시작해요?",
              "questionPron": "수어비 멷 시에 시자캐요?",
              "questionRom": "su-eo-bi myeot si-e si-ja-kae-yo?",
              "answer": "오전 9시에 시작해요. 오후 1시에 끝나요.",
              "answerReading": "오전 아홉 시에 시작해요. 오후 한 시에 끝나요.",
              "answerPron": "오전 아홉 시에 시자캐요. 오후 한 시에 끈나요.",
              "answerRom": "o-jeon a-hop si-e si-ja-kae-yo. o-hu han si-e kkeun-na-yo.",
              "answerTemplate": "[時間]에 시작해요. [時間]에 끝나요.",
              "zh": "幾點開始上課？／上午 9 點開始，下午 1 點結束。",
              "listeningTip": "시작해요 [시자캐요]（ㄱ+ㅎ激音化）；끝나요 [끈나요]（鼻音化）。"
            },
            {
              "id": "l9_5",
              "type": "practice",
              "number": 5,
              "focus": "점심 / 시간 (午餐時間)",
              "question": "점심 시간이 몇 시부터 몇 시까지예요?",
              "questionPron": "점심 시가니 멷 시부터 멷 시까지예요?",
              "questionRom": "jeom-sim si-ga-ni myeot si-bu-teo myeot si-kka-ji-ye-yo?",
              "answer": "12시부터 1시까지예요. 한 시간 있어요.",
              "answerReading": "열두 시부터 한 시까지예요. 한 시간 있어요.",
              "answerPron": "열뚜 시부터 한 시까지예요. 한 시간 이써요.",
              "answerRom": "yeol-ttu si-bu-teo han si-kka-ji-ye-yo. han si-gan is-seo-yo.",
              "answerTemplate": "[A]시부터 [B]시까지예요.",
              "zh": "午餐時間幾點到幾點？／12 點到 1 點，有一小時。",
              "listeningTip": "시＝幾點（시간＝小時/時間長度），兩者都用固有詞數字！"
            },
            {
              "id": "l9_6",
              "type": "practice",
              "number": 6,
              "focus": "저녁 / 아르바이트 (晚餐／打工)",
              "question": "저녁에 뭐 해요?",
              "questionPron": "저녀게 뭐 해요?",
              "questionRom": "jeo-nyeo-ge mwo hae-yo?",
              "answer": "저녁 6시부터 10시까지 아르바이트해요.",
              "answerReading": "저녁 여섯 시부터 열 시까지 아르바이트해요.",
              "answerPron": "저녁 여섣 시부터 열 시까지 아르바이트해요.",
              "answerRom": "jeo-nyeok yeo-seot si-bu-teo yeol si-kka-ji a-reu-ba-i-teu-hae-yo.",
              "answerTemplate": "저녁 [時間]에 아르바이트해요.",
              "zh": "晚上做什麼？／晚上 6 點到 10 點打工。"
            },
            {
              "id": "l9_7",
              "type": "practice",
              "number": 7,
              "focus": "새벽 / 밤 (凌晨／夜晚)",
              "question": "밤 몇 시에 자요?",
              "questionPron": "밤 멷 시에 자요?",
              "questionRom": "bam myeot si-e ja-yo?",
              "answer": "밤 11시 반에 자요. 가끔 새벽 1시에 자요.",
              "answerReading": "밤 열한 시 반에 자요. 가끔 새벽 한 시에 자요.",
              "answerPron": "밤 여란 시 바네 자요. 가끔 새벽 한 시에 자요.",
              "answerRom": "bam yeo-ran si ba-ne ja-yo. ga-kkeum sae-byeok han si-e ja-yo.",
              "answerTemplate": "밤 [時間]에 자요.",
              "zh": "晚上幾點睡覺？／晚上 11 點半睡，偶爾凌晨 1 點睡。",
              "listeningTip": "하루 順序：새벽(凌晨) → 아침(早上) → 오전(上午) → 점심(中午) → 오후(下午) → 저녁(晚上) → 밤(夜裡)。"
            },
            {
              "id": "l9_8",
              "type": "practice",
              "number": 8,
              "focus": "길이 막히다 / 늦다 (塞車／遲到)",
              "question": "왜 늦었어요?",
              "questionPron": "왜 느저써요?",
              "questionRom": "wae neu-jeo-sseo-yo?",
              "answer": "길이 막혀서 15분 늦어요. 죄송합니다.",
              "answerReading": "길이 막혀서 십오 분 늦어요. 죄송합니다.",
              "answerPron": "기리 마켜서 시보 분 느저요. 죄송함니다.",
              "answerRom": "gi-ri ma-kyeo-seo si-bo bun neu-jeo-yo. joe-song-ham-ni-da.",
              "answerTemplate": "길이 막혀서 늦어요.",
              "zh": "為什麼遲到了？／因為塞車遲到了 15 分鐘，抱歉。",
              "listeningTip": "길이 막혀요 [기리 마켜요]（ㄱ+ㅎ激音化）；늦다 → [느저요 / 늗씀니다]。"
            },
            {
              "id": "l9_9",
              "type": "practice",
              "number": 9,
              "focus": "회의하다 / 들어가다 (開會／進去)",
              "question": "지금 회의해요?",
              "questionPron": "지금 회의해요?",
              "questionRom": "ji-geum hoe-ui-hae-yo?",
              "answer": "네, 10분 전에 회의실에 들어가요. 곧 회의해요.",
              "answerReading": "네, 십 분 전에 회의실에 들어가요. 곧 회의해요.",
              "answerPron": "네, 십 뿐 저네 회의시레 드러가요. 곧 회의해요.",
              "answerRom": "ne, sip ppun jeo-ne hoe-ui-si-re deu-reo-ga-yo. got hoe-ui-hae-yo.",
              "answerTemplate": "[數字]분 전에 들어가요.",
              "zh": "現在在開會嗎？／是的，10 分鐘前進會議室，馬上開會。",
              "listeningTip": "전（前／以前）：10분 전（10 分鐘前）；들어가다 → [드러가요]。"
            },
            {
              "id": "l9_10",
              "type": "practice",
              "number": 10,
              "focus": "전화하다 (打電話)",
              "question": "언제 전화해요?",
              "questionPron": "언제 전화해요?",
              "questionRom": "eon-je jeon-hwa-hae-yo?",
              "answer": "오후 3시에 전화해요.",
              "answerReading": "오후 세 시에 전화해요.",
              "answerPron": "오후 세 시에 전화해요.",
              "answerRom": "o-hu se si-e jeon-hwa-hae-yo.",
              "answerTemplate": "[時間]에 전화해요.",
              "zh": "什麼時候打電話？／下午 3 點打電話。"
            },
            {
              "id": "l9_11",
              "type": "practice",
              "number": 11,
              "focus": "이메일 / 보내다 (Email／寄送)",
              "question": "선생님께 이메일을 보내요?",
              "questionPron": "선생님께 이메이를 보내요?",
              "questionRom": "seon-saeng-nim-kke i-me-i-reul bo-nae-yo?",
              "answer": "네, 지금 이메일을 보내요.",
              "answerPron": "네, 지금 이메이를 보내요.",
              "answerRom": "ne, ji-geum i-me-i-reul bo-nae-yo.",
              "answerTemplate": "네, 이메일을 보내요.",
              "zh": "要寄 Email 給老師嗎？／是的，現在寄 Email。"
            },
            {
              "id": "l9_12",
              "type": "practice",
              "number": 12,
              "focus": "테니스 / 테니스를 치다 (打網球)",
              "question": "오후 4시에 뭐 해요?",
              "questionReading": "오후 네 시에 뭐 해요?",
              "questionPron": "오후 네 시에 뭐 해요?",
              "questionRom": "o-hu ne si-e mwo hae-yo?",
              "answer": "친구들하고 테니스를 쳐요.",
              "answerPron": "친구들하고 테니스를 쳐요.",
              "answerRom": "chin-gu-deul-ha-go te-ni-seu-reul chyeo-yo.",
              "answerTemplate": "테니스를 쳐요 / 칩니다.",
              "zh": "下午 4 點做什麼？／跟朋友們打網球。",
              "listeningTip": "치다（打球）→ 칩니다 / 쳐요。"
            },
            {
              "id": "l9_13",
              "type": "practice",
              "number": 13,
              "focus": "생일 / 파티 / 보내다 (度過時間)",
              "question": "생일 파티는 몇 시에 시작해요?",
              "questionPron": "생일 파티는 멷 시에 시자캐요?",
              "questionRom": "saeng-il pa-ti-neun myeot si-e si-ja-kae-yo?",
              "answer": "저녁 7시에 시작해요. 즐거운 하루를 보내요!",
              "answerReading": "저녁 일곱 시에 시작해요. 즐거운 하루를 보내요!",
              "answerPron": "저녁 일곱 씨에 시자캐요. 즐거운 하루를 보내요!",
              "answerRom": "jeo-nyeok il-gop ssi-e si-ja-kae-yo. jeul-geo-un ha-ru-reul bo-nae-yo!",
              "answerTemplate": "저녁 [時間]에 시작해요.",
              "zh": "生日派對幾點開始？／晚上 7 點開始。祝你度過愉快的一天！",
              "listeningTip": "보내다 除了「寄信」，還可以當「度過（時間）」。"
            },
            {
              "id": "l9_14",
              "type": "practice",
              "number": 14,
              "focus": "약 (藥)",
              "question": "몇 시에 약을 먹어요?",
              "questionPron": "멷 시에 야글 머거요?",
              "questionRom": "myeot si-e ya-geul meo-geo-yo?",
              "answer": "식사 30분 전에 약을 먹어요.",
              "answerReading": "식사 삼십 분 전에 약을 먹어요.",
              "answerPron": "식싸 삼십 뿐 저네 야글 머거요.",
              "answerRom": "sik-sa sam-sip ppun jeo-ne ya-geul meo-geo-yo.",
              "answerTemplate": "식사 [數字]분 전에 약을 먹어요.",
              "zh": "幾點吃藥？／飯前 30 分鐘吃藥。"
            },
            {
              "id": "l9_15",
              "type": "practice",
              "number": 15,
              "focus": "여행 / 기분 / 꽃 / 나무",
              "question": "오늘 여행 기분이 어때요?",
              "questionPron": "오늘 여행 기부니 어때요?",
              "questionRom": "o-neul yeo-haeng gi-bu-ni eo-ttae-yo?",
              "answer": "꽃하고 나무가 많아요. 기분이 아주 좋아요!",
              "answerPron": "꼬타고 나무가 마나요. 기부니 아주 조아요!",
              "answerRom": "kko-ta-go na-mu-ga ma-na-yo. gi-bu-ni a-ju jo-a-yo!",
              "answerTemplate": "기분이 좋아요 / 나빠요.",
              "zh": "今天旅行的心情怎麼樣？／有很多花和樹，心情非常好！",
              "listeningTip": "꽃+하고 激音化唸 [꼬타고]！"
            },
            {
              "id": "l9_16",
              "type": "practice",
              "number": 16,
              "focus": "하루 (一天) / 8시간",
              "question": "하루에 몇 시간 자요?",
              "questionPron": "하루에 멷 시간 자요?",
              "questionRom": "ha-ru-e myeot si-gan ja-yo?",
              "answer": "하루에 8시간 자요.",
              "answerReading": "하루에 여덟 시간 자요.",
              "answerPron": "하루에 여덜 시간 자요.",
              "answerRom": "ha-ru-e yeo-deol si-gan ja-yo.",
              "answerTemplate": "하루에 [固有詞]시간 자요.",
              "zh": "一天睡幾小時？／一天睡 8 小時。"
            },
            {
              "id": "l9_17",
              "type": "practice",
              "number": 17,
              "focus": "5시 / 40분 (時間聽力)",
              "question": "오후 5시 40분에 어디에 가요?",
              "questionReading": "오후 다섯 시 사십 분에 어디에 가요?",
              "questionPron": "오후 다섣 시 사십 뿌네 어디에 가요?",
              "questionRom": "o-hu da-seot si sa-sip ppu-ne eo-di-e ga-yo?",
              "answer": "5시 40분에 운동장에 가요.",
              "answerReading": "다섯 시 사십 분에 운동장에 가요.",
              "answerPron": "다섣 시 사십 뿌네 운동장에 가요.",
              "answerRom": "da-seot si sa-sip ppu-ne un-dong-jang-e ga-yo.",
              "answerTemplate": "[時間]에 [地點]에 가요.",
              "zh": "下午 5 點 40 分要去哪裡？／5 點 40 分去操場。"
            },
            {
              "id": "l9_18",
              "type": "practice",
              "number": 18,
              "focus": "하루 일정 (8시 50분)",
              "question": "오전 8시 50분에 학교에 가요?",
              "questionReading": "오전 여덟 시 오십 분에 학교에 가요?",
              "questionPron": "오전 여덜 시 오십 뿌네 학꾜에 가요?",
              "questionRom": "o-jeon yeo-deol si o-sip ppu-ne hak-gyo-e ga-yo?",
              "answer": "네, 보통 8시 50분에 들어가요.",
              "answerReading": "네, 보통 여덟 시 오십 분에 들어가요.",
              "answerPron": "네, 보통 여덜 시 오십 뿌네 드러가요.",
              "answerRom": "ne, bo-tong yeo-deol si o-sip ppu-ne deu-reo-ga-yo.",
              "answerTemplate": "네, [時間]에 들어가요.",
              "zh": "上午 8 點 50 分去學校嗎？／是的，通常 8 點 50 分進去。"
            }
          ]
        }
      ]
    },
    {
      "lesson": 10,
      "title": "四季、氣候天氣與季節活動",
      "pages": "10課",
      "sections": [
        {
          "id": "l10_seasons_weather",
          "page": "10課",
          "title": "계절과 날씨（四季氣候・天氣變化・季節活動）",
          "grammar": "봄/여름/가을/겨울에 ｜ 날씨가 어때요? ｜ 맑아요 [말가요] / 흐려요 / 더워요 / 추워요 / 비가 와요 / 눈이 와요 / 바람이 불어요",
          "sourceNote": "註：依 vocab.js 第 10 課全部四季、氣候與生活單字編寫的練習句（非課本原頁掃描題）。",
          "items": [
            {
              "id": "l10_1",
              "type": "practice",
              "number": 1,
              "focus": "계절 (四季・最喜歡)",
              "question": "무슨 계절을 제일 좋아해요?",
              "questionPron": "무슨 계저를 제일 조아해요?",
              "questionRom": "mu-seun gye-jeo-reul je-il jo-a-hae-yo?",
              "answer": "봄하고 가을을 제일 좋아해요.",
              "altAnswer": "여름 / 겨울을 좋아해요.",
              "answerPron": "봄하고 가으를 제일 조아해요.",
              "answerRom": "bom-ha-go ga-eu-reul je-il jo-a-hae-yo.",
              "answerTemplate": "[봄 / 여름 / 가을 / 겨울]을 좋아해요.",
              "zh": "最喜歡什麼季節？／最喜歡春天和秋天。"
            },
            {
              "id": "l10_2",
              "type": "practice",
              "number": 2,
              "focus": "봄 / 따뜻하다 / 꽃이 피다 / 소풍",
              "question": "봄 날씨가 어때요? 봄에 뭐 해요?",
              "questionPron": "봄 날씨가 어때요? 보메 뭐 해요?",
              "questionRom": "bom nal-ssi-ga eo-ttae-yo? bo-me mwo hae-yo?",
              "answer": "따뜻하고 꽃이 펴요. 그래서 소풍을 가요.",
              "answerPron": "따뜨타고 꼬치 펴요. 그래서 소풍을 가요.",
              "answerRom": "tta-tteu-ta-go kko-chi pyeo-yo. geu-rae-seo so-pung-eul ga-yo.",
              "answerTemplate": "봄에는 따뜻해요. 꽃이 펴요.",
              "zh": "春天天氣怎麼樣？春天做什麼？／很溫暖又花開，所以去郊遊野餐。",
              "listeningTip": "따뜻해요 [따뜨태요]；꽃이 펴요 [꼬치 펴요]（口蓋音化）。"
            },
            {
              "id": "l10_3",
              "type": "practice",
              "number": 3,
              "focus": "여름 / 덥다 / 수영하다",
              "question": "여름 날씨가 어때요?",
              "questionPron": "여름 날씨가 어때요?",
              "questionRom": "yeo-reum nal-ssi-ga eo-ttae-yo?",
              "answer": "아주 더워요. 그래서 바다에서 수영해요.",
              "answerPron": "아주 더워요. 그래서 바다에서 수영해요.",
              "answerRom": "a-ju deo-wo-yo. geu-rae-seo ba-da-e-seo su-yeong-hae-yo.",
              "answerTemplate": "여름에는 더워요. 수영해요.",
              "zh": "夏天天氣怎麼樣？／非常熱，所以在海裡游泳。",
              "listeningTip": "덥다 ㅂ불규칙 → 덥습니다 [덥씀니다] / 더워요 [더워요]。"
            },
            {
              "id": "l10_4",
              "type": "practice",
              "number": 4,
              "focus": "수박 / 빙수 / 바닷가 (西瓜／刨冰／海邊)",
              "question": "여름에 바닷가에서 무엇을 먹어요?",
              "questionPron": "여르메 바닫까에서 무어슬 머거요?",
              "questionRom": "yeo-reu-me ba-dat-kka-e-seo mu-eo-seul meo-geo-yo?",
              "answer": "수박하고 빙수를 먹어요.",
              "answerPron": "수박하고 빙수를 머거요.",
              "answerRom": "su-bak-ha-go bing-su-reul meo-geo-yo.",
              "answerTemplate": "수박하고 빙수를 먹어요.",
              "zh": "夏天在海邊吃什麼？／吃西瓜和刨冰。",
              "listeningTip": "바닷가 唸 [바닫까 / 바다까]。"
            },
            {
              "id": "l10_5",
              "type": "practice",
              "number": 5,
              "focus": "가을 / 선선하다 / 단풍이 들다",
              "question": "가을 날씨가 어때요?",
              "questionPron": "가을 날씨가 어때요?",
              "questionRom": "ga-eul nal-ssi-ga eo-ttae-yo?",
              "answer": "선선하고 단풍이 들어요. 아주 예뻐요.",
              "answerPron": "선선하고 단풍이 드러요. 아주 예뻐요.",
              "answerRom": "seon-seon-ha-go dan-pung-i deu-reo-yo. a-ju ye-ppeo-yo.",
              "answerTemplate": "가을에는 선선해요. 단풍이 들어요.",
              "zh": "秋天天氣怎麼樣？／涼爽又楓葉變紅，非常漂亮。",
              "listeningTip": "단풍이 들다 ㄹ脫落 → 듭니다 [듬니다] / 들어요 [드러요]。"
            },
            {
              "id": "l10_6",
              "type": "practice",
              "number": 6,
              "focus": "시원하다 / 독서하다 (涼快／閱讀)",
              "question": "시원한 가을에 무엇을 해요?",
              "questionPron": "시원한 가으레 무어슬 해요?",
              "questionRom": "si-won-han ga-eu-re mu-eo-seul hae-yo?",
              "answer": "공원에서 독서해요.",
              "answerPron": "공워네서 독써해요.",
              "answerRom": "gong-wo-ne-seo dok-sseo-hae-yo.",
              "answerTemplate": "독서해요 / 독서합니다.",
              "zh": "涼快的秋天做什麼？／在公園閱讀。",
              "listeningTip": "독서 內部 ㄱ+ㅅ 緊音化 [독써해요]。"
            },
            {
              "id": "l10_7",
              "type": "practice",
              "number": 7,
              "focus": "겨울 / 춥다 / 눈이 오다 / 눈사람을 만들다",
              "question": "겨울 날씨가 어때요?",
              "questionPron": "겨울 날씨가 어때요?",
              "questionRom": "gyeo-ul nal-ssi-ga eo-ttae-yo?",
              "answer": "추워요. 눈이 와요. 그래서 눈사람을 만들어요.",
              "answerPron": "추워요. 누니 와요. 그래서 눈사라믈 만드러요.",
              "answerRom": "chu-wo-yo. nu-ni wa-yo. geu-rae-seo nun-sa-ra-meul man-deu-reo-yo.",
              "answerTemplate": "겨울에는 추워요. 눈이 와요.",
              "zh": "冬天天氣怎麼樣？／很冷、下雪，所以堆雪人。",
              "listeningTip": "춥다 → [추워요]；눈이 [누니]；만들다 ㄹ脫落 → 만듭니다 / 만들어요。"
            },
            {
              "id": "l10_8",
              "type": "practice",
              "number": 8,
              "focus": "스키 (滑雪)",
              "question": "겨울에 스키를 타요?",
              "questionPron": "겨우레 스키를 타요?",
              "questionRom": "gyeo-u-re seu-ki-reul ta-yo?",
              "answer": "네, 주말에 스키를 타요.",
              "answerPron": "네, 주마레 스키를 타요.",
              "answerRom": "ne, ju-ma-re seu-ki-reul ta-yo.",
              "answerTemplate": "네, 스키를 타요.",
              "zh": "冬天去滑雪嗎？／是的，週末去滑雪。"
            },
            {
              "id": "l10_9",
              "type": "practice",
              "number": 9,
              "focus": "맑다 ↔ 흐리다 (晴朗↔陰天)",
              "question": "오늘 날씨가 맑아요?",
              "questionPron": "오늘 날씨가 말가요?",
              "questionRom": "o-neul nal-ssi-ga mal-ga-yo?",
              "answer": "아니요, 오늘은 흐려요. 맑지 않아요.",
              "altAnswer": "네, 맑습니다.",
              "answerPron": "아니요, 오느른 흐려요. 막찌 아나요.",
              "answerRom": "a-ni-yo, o-neu-reun heu-ryeo-yo. mak-jji a-na-yo.",
              "answerTemplate": "네, 맑아요. / 아니요, 흐려요.",
              "zh": "今天天氣晴朗嗎？／不，今天陰天，不晴朗。",
              "listeningTip": "맑다 ㄺ：맑습니다 [막씀니다]、맑지 [막찌]、맑아요 [말가요]。"
            },
            {
              "id": "l10_10",
              "type": "practice",
              "number": 10,
              "focus": "비가 오다 (下雨)",
              "question": "지금 비가 와요?",
              "questionPron": "지금 비가 와요?",
              "questionRom": "ji-geum bi-ga wa-yo?",
              "answer": "네, 비가 와요. 우산 있어요?",
              "altAnswer": "아니요, 비가 오지 않아요.",
              "answerPron": "네, 비가 와요. 우산 이써요?",
              "answerRom": "ne, bi-ga wa-yo. u-san is-seo-yo?",
              "answerTemplate": "네, 비가 와요. / 아니요, 비가 오지 않아요.",
              "zh": "現在在下雨嗎？／是的，在下雨，有雨傘嗎？"
            },
            {
              "id": "l10_11",
              "type": "practice",
              "number": 11,
              "focus": "바람이 불다 / 쌀쌀하다 (颳風／微冷)",
              "question": "오늘 바람이 불어요?",
              "questionPron": "오늘 바라미 부러요?",
              "questionRom": "o-neul ba-ra-mi bu-reo-yo?",
              "answer": "네, 바람이 불고 날씨가 쌀쌀해요.",
              "answerPron": "네, 바라미 불고 날씨가 쌀쌀해요.",
              "answerRom": "ne, ba-ra-mi bul-go nal-ssi-ga ssal-ssal-hae-yo.",
              "answerTemplate": "네, 바람이 불어요. 쌀쌀해요.",
              "zh": "今天颳風嗎？／是的，颳風又涼颼颼微冷。",
              "listeningTip": "불다 ㄹ脫落 → 붑니다 [붐니다] / 불어요 [부러요]。"
            },
            {
              "id": "l10_12",
              "type": "practice",
              "number": 12,
              "focus": "휴가 / 비자 (休假／簽證)",
              "question": "이번 휴가에 어디에 가요?",
              "questionPron": "이번 휴가에 어디에 가요?",
              "questionRom": "i-beon hyu-ga-e eo-di-e ga-yo?",
              "answer": "외국에 가요. 그래서 비자가 필요해요.",
              "answerPron": "외구게 가요. 그래서 비자가 피료해요.",
              "answerRom": "oe-gu-ge ga-yo. geu-rae-seo bi-ja-ga pi-ryo-hae-yo.",
              "answerTemplate": "[地點]에 가요.",
              "zh": "這次休假要去哪裡？／去國外，所以需要簽證。"
            },
            {
              "id": "l10_13",
              "type": "practice",
              "number": 13,
              "focus": "돈 / 돈을 찾다 (錢／領錢)",
              "question": "은행에서 돈을 찾아요?",
              "questionPron": "으냉에서 도늘 차자요?",
              "questionRom": "eu-naeng-e-seo do-neul cha-ja-yo?",
              "answer": "네, 여행 가기 전에 돈을 찾아요.",
              "answerPron": "네, 여행 가기 저네 도늘 차자요.",
              "answerRom": "ne, yeo-haeng ga-gi jeo-ne do-neul cha-ja-yo.",
              "answerTemplate": "네, 은행에서 돈을 찾아요.",
              "zh": "要在銀行領錢嗎？／是的，去旅行前領錢。",
              "listeningTip": "돈을 찾아요 [도늘 차자요]。"
            },
            {
              "id": "l10_14",
              "type": "practice",
              "number": 14,
              "focus": "건물 / 복잡하다 (建築／擁擠複雜)",
              "question": "서울이 어때요? 건물이 많아요?",
              "questionPron": "서우리 어때요? 건무리 마나요?",
              "questionRom": "seo-u-ri eo-ttae-yo? geon-mu-ri ma-na-yo?",
              "answer": "네, 건물이 많고 조금 복잡해요.",
              "answerPron": "네, 건무리 만코 조금 복짜패요.",
              "answerRom": "ne, geon-mu-ri man-ko jo-geum bok-jja-pae-yo.",
              "answerTemplate": "복잡해요 / 복잡하지 않아요.",
              "zh": "首爾怎麼樣？建築物多嗎？／是的，建築物很多，而且有點擁擠。",
              "listeningTip": "복잡해요 雙音變：ㄱ+ㅈ→ㅉ、ㅂ+ㅎ→ㅍ → [복짜패요]。",
              "answerType": "both"
            },
            {
              "id": "l10_15",
              "type": "practice",
              "number": 15,
              "focus": "시끄럽다 (吵鬧)",
              "question": "이 거리가 시끄러워요?",
              "questionPron": "이 거리가 시끄러워요?",
              "questionRom": "i geo-ri-ga si-kkeu-reo-wo-yo?",
              "answer": "네, 사람이 많아서 아주 시끄러워요.",
              "answerPron": "네, 사라미 마나서 아주 시끄러워요.",
              "answerRom": "ne, sa-ra-mi ma-na-seo a-ju si-kkeu-reo-wo-yo.",
              "answerTemplate": "네, 시끄러워요. / 아니요, 조용해요.",
              "zh": "這條街吵嗎？／是的，人很多所以非常吵。",
              "listeningTip": "시끄럽다 ㅂ불규칙 → [시끄러워요]。"
            },
            {
              "id": "l10_16",
              "type": "practice",
              "number": 16,
              "focus": "심심하다 (無聊)",
              "question": "비가 와서 집에 있어요? 심심해요?",
              "questionPron": "비가 와서 지베 이써요? 심심해요?",
              "questionRom": "bi-ga wa-seo ji-be is-seo-yo? sim-sim-hae-yo?",
              "answer": "아니요, 심심하지 않아요. 드라마를 봐요.",
              "answerPron": "아니요, 심심하지 아나요. 드라마를 봐요.",
              "answerRom": "a-ni-yo, sim-sim-ha-ji a-na-yo. deu-ra-ma-reul bwa-yo.",
              "answerTemplate": "네, 심심해요. / 아니요, 심심하지 않아요.",
              "zh": "因為下雨待在家嗎？無聊嗎？／不，不無聊，我在看連續劇。"
            },
            {
              "id": "l10_17",
              "type": "practice",
              "number": 17,
              "focus": "모르다 (不知道・르不規則)",
              "question": "내일 날씨를 알아요?",
              "questionPron": "내일 날씨를 아라요?",
              "questionRom": "nae-il nal-ssi-reul a-ra-yo?",
              "answer": "아니요, 잘 몰라요.",
              "altAnswer": "모릅니다.",
              "answerPron": "아니요, 잘 몰라요.",
              "answerRom": "a-ni-yo, jal mol-la-yo.",
              "answerTemplate": "아니요, 몰라요 / 모릅니다.",
              "zh": "知道明天天氣嗎？／不，不太清楚（不知道）。",
              "listeningTip": "모르다 르不規則 → 모릅니다 [모름니다] / 몰라요 [몰라요]。"
            },
            {
              "id": "l10_18",
              "type": "practice",
              "number": 18,
              "focus": "날씨 종합 (四種季節)",
              "question": "대만은 겨울에도 따뜻해요?",
              "questionPron": "대마는 겨우레도 따뜨태요?",
              "questionRom": "dae-ma-neun gyeo-u-re-do tta-tteu-tae-yo?",
              "answer": "네, 춥지 않아요. 그렇지만 비가 자주 와요.",
              "answerPron": "네, 춥찌 아나요. 그러치만 비가 자주 와요.",
              "answerRom": "ne, chup-jji a-na-yo. geu-reo-chi-man bi-ga ja-ju wa-yo.",
              "answerTemplate": "네, 따뜻해요. / 아니요, 추워요.",
              "zh": "台灣冬天也很溫暖嗎？／是的，不冷，不過常下雨。"
            }
          ]
        }
      ]
    }
  ],
  "roleplayRound1": [
    {
      "id": "rp1_1",
      "question": "안녕하세요! 이름이 뭐예요?",
      "questionPron": "안녕하세요! 이르미 뭐예요?",
      "questionRom": "an-nyeong-ha-se-yo! i-reu-mi mwo-ye-yo?",
      "answerTemplate": "안녕하세요! 저는 [名字]예요 / 이에요.",
      "zh": "你好！你叫什麼名字？"
    },
    {
      "id": "rp1_2",
      "question": "지금 어디에 살아요?",
      "questionPron": "지금 어디에 사라요?",
      "questionRom": "ji-geum eo-di-e sa-ra-yo?",
      "answerTemplate": "[地名]에 살아요.",
      "zh": "你現在住在哪裡？"
    },
    {
      "id": "rp1_3",
      "question": "어디에 살아요?",
      "questionPron": "어디에 사라요?",
      "questionRom": "eo-di-e sa-ra-yo?",
      "answerTemplate": "(反問對方) 你住在哪裡？",
      "zh": "你住在哪裡？"
    }
  ],
  "quickReference": [
    {
      "keyword": "누가 / 누구예요?",
      "rom": "nu-ga / nu-gu-ye-yo",
      "meaning": "誰？",
      "replyPattern": "[人名/稱呼] + 이/가 있습니다 或 예요/이에요"
    },
    {
      "keyword": "무엇이 / 뭐예요?",
      "rom": "mu-eo-si / mwo-ye-yo",
      "meaning": "什麼？",
      "replyPattern": "[東西] + 이/가 있습니다 或 예요/이에요"
    },
    {
      "keyword": "어디에 / 어디예요?",
      "rom": "eo-di-e / eo-di-ye-yo",
      "meaning": "在哪／哪裡？",
      "replyPattern": "[地點] + 에 있어요(있습니다) 或 예요/이에요"
    },
    {
      "keyword": "뭐 해요?",
      "rom": "mwo hae-yo",
      "meaning": "做什麼？",
      "replyPattern": "[動作]（用 -아요/어요/해요）"
    },
    {
      "keyword": "몇 번?",
      "rom": "myeot beon",
      "meaning": "幾號（電話／公車）？",
      "replyPattern": "[漢字數字] + 번（電話用 공일공의…）"
    },
    {
      "keyword": "몇 층?",
      "rom": "myeot cheung",
      "meaning": "幾樓？",
      "replyPattern": "[數字]층에 있어요（地下室加 지하）"
    },
    {
      "keyword": "몇 쪽?",
      "rom": "myeot jjok",
      "meaning": "第幾頁？",
      "replyPattern": "[數字]쪽이에요"
    },
    {
      "keyword": "몇 호선?",
      "rom": "myeot ho-seon",
      "meaning": "幾號線？",
      "replyPattern": "[數字]호선을 타요"
    },
    {
      "keyword": "얼마예요?",
      "rom": "eol-ma-ye-yo",
      "meaning": "多少錢？",
      "replyPattern": "[數字]원이에요"
    },
    {
      "keyword": "[A]하고 [B] 사이에?",
      "speak": "병원하고 은행 사이에 있어요.",
      "rom": "ha-go ... sa-i-e",
      "meaning": "在 A 和 B 之間？",
      "replyPattern": "[地點]은/는 [A]하고 [B] 사이에 있어요（書面：와/과）"
    },
    {
      "keyword": "[B] 옆 / 앞 / 뒤 / 건너편에?",
      "speak": "도서관 옆에 있어요.",
      "rom": "yeo-pe / a-pe / dwi-e / geon-neo-pyeo-ne",
      "meaning": "在 B 的旁／前／後／對面",
      "replyPattern": "方位詞是名詞不變化，接 에 後加 있어요(있습니다)／없어요(없습니다)"
    },
    {
      "keyword": "어디에서 뭐 해요?",
      "speak": "어디에서 공부해요?",
      "rom": "eo-di-e-seo mwo hae-yo?",
      "meaning": "在哪裡做什麼？（3/4課）",
      "replyPattern": "[地點]에서 [動作 -아요/어요/해요]（靜態/移動用 에，做動作用 에서）"
    },
    {
      "keyword": "어때요? / 어떻습니까?",
      "speak": "선생님이 어때요?",
      "rom": "eo-ttae-yo? / eo-tteok-sseum-ni-kka?",
      "meaning": "怎麼樣？（5/8/10課形容詞）",
      "replyPattern": "直接丟形容詞：예뻐요 / 맛있어요 / 매워요 / 더워요 / 친절해요"
    },
    {
      "keyword": "몇 월 며칠 / 무슨 요일 / 언제?",
      "speak": "오늘이 몇 월 며칠이에요?",
      "rom": "myeo-dwol myeo-chil / mu-seun yo-il / eon-je",
      "meaning": "幾月幾號／星期幾／何時？（7課）",
      "replyPattern": "漢字數字 년/월/일（例外：6월=유월, 10월=시월）；[월~일]요일이에요"
    },
    {
      "keyword": "몇 시(에) / 몇 분?",
      "speak": "지금 몇 시 몇 분이에요?",
      "rom": "myeot si / myeot bun",
      "meaning": "幾點幾分？（9課）",
      "replyPattern": "시(點)用固有詞(한/두/세/네…)；분(分)用漢字詞(오/십/삼십=반)"
    },
    {
      "keyword": "몇 명 / 분 / 인분 / 잔 / 그릇?",
      "speak": "몇 분이세요? 뭐 주문하시겠어요?",
      "rom": "myeot myeong / bun / in-bun / jan / geu-reut",
      "meaning": "幾位／幾份／幾杯／幾碗？（8課）",
      "replyPattern": "인분 用漢字詞(일/이 인분)；명/분/잔/그릇/개/권/대/마리/장/살 用固有詞"
    },
    {
      "keyword": "날씨가 어때요? / 무슨 계절?",
      "speak": "오늘 날씨가 어때요?",
      "rom": "nal-ssi-ga eo-ttae-yo? / mu-seun gye-jeol",
      "meaning": "天氣如何／什麼季節？（10課）",
      "replyPattern": "봄/여름/가을/겨울；맑아요[말가요]/흐려요/더워요/추워요/비가 와요/눈이 와요"
    }
  ],
  "vocabularyAndConjugation": {
    "p102Verbs": [
      {
        "base": "먹다",
        "formal": "먹습니다",
        "aoeyo": "먹어요",
        "zh": "吃"
      },
      {
        "base": "마시다",
        "formal": "마십니다",
        "aoeyo": "마셔요",
        "zh": "喝"
      },
      {
        "base": "노래하다",
        "formal": "노래합니다",
        "aoeyo": "노래해요",
        "zh": "唱歌"
      },
      {
        "base": "춤추다",
        "formal": "춤춥니다",
        "aoeyo": "춤춰요",
        "zh": "跳舞"
      },
      {
        "base": "요리하다",
        "formal": "요리합니다",
        "aoeyo": "요리해요",
        "zh": "料理"
      },
      {
        "base": "운동하다",
        "formal": "운동합니다",
        "aoeyo": "운동해요",
        "zh": "運動"
      },
      {
        "base": "읽다",
        "formal": "읽습니다",
        "aoeyo": "읽어요",
        "zh": "讀"
      },
      {
        "base": "쓰다",
        "formal": "씁니다",
        "aoeyo": "써요",
        "zh": "寫"
      },
      {
        "base": "팔다",
        "formal": "팝니다",
        "aoeyo": "팔아요",
        "zh": "賣"
      },
      {
        "base": "사다",
        "formal": "삽니다",
        "aoeyo": "사요",
        "zh": "買"
      },
      {
        "base": "가르치다",
        "formal": "가르칩니다",
        "aoeyo": "가르쳐요",
        "zh": "教"
      },
      {
        "base": "배우다",
        "formal": "배웁니다",
        "aoeyo": "배워요",
        "zh": "學"
      }
    ],
    "p113EuIrregular": [
      {
        "base": "바쁘다",
        "formal": "바쁩니다",
        "negative": "바쁘지 않아요",
        "aoeyo": "바빠요",
        "rom": "ba-ppa-yo",
        "zh": "忙"
      },
      {
        "base": "아프다",
        "formal": "아픕니다",
        "negative": "아프지 않아요",
        "aoeyo": "아파요",
        "rom": "a-pa-yo",
        "zh": "痛／生病"
      },
      {
        "base": "(배가) 고프다",
        "formal": "(배가) 고픕니다",
        "negative": "(배가) 고프지 않아요",
        "aoeyo": "(배가) 고파요",
        "rom": "go-pa-yo",
        "zh": "肚子餓"
      },
      {
        "base": "예쁘다",
        "formal": "예쁩니다",
        "negative": "예쁘지 않아요",
        "aoeyo": "예뻐요",
        "rom": "ye-ppeo-yo",
        "zh": "漂亮"
      },
      {
        "base": "기쁘다",
        "formal": "기쁩니다",
        "negative": "기쁘지 않아요",
        "aoeyo": "기뻐요",
        "rom": "gi-ppeo-yo",
        "zh": "開心"
      },
      {
        "base": "크다",
        "formal": "큽니다",
        "negative": "크지 않아요",
        "aoeyo": "커요",
        "rom": "keo-yo",
        "zh": "大／高"
      },
      {
        "base": "쓰다",
        "formal": "씁니다",
        "negative": "쓰지 않아요",
        "aoeyo": "써요",
        "rom": "sseo-yo",
        "zh": "寫／用"
      }
    ]
  },
  "locationReference": {
    "formulas": [
      {
        "label": "重點觀念（為什麼不用背「方位詞變化」？）",
        "formula": "方位詞是名詞，本身不會變化！只要後面接 에，變化的是句尾的 있다 / 없다",
        "note": "敬體：있습니다 [이씀니다] / 없습니다 [업씀니다] ｜ 口語：있어요 [이써요] / 없어요 [업써요]"
      },
      {
        "label": "① 問一個地點在哪裡",
        "formula": "Q: [A]이/가 어디에 있어요(있습니까)?  →  A: [A]은/는 [B] [方位]에 있어요(있습니다).",
        "note": "有收尾音 → 이 / 은（은행이 → 은행은）；無收尾音 → 가 / 는（학교가 → 학교는）"
      },
      {
        "label": "② 問在兩個地點「之間」",
        "formula": "[地點]은/는 [A]하고 [B] 사이에 있어요(있습니다).",
        "note": "用 하고 最簡單（不用管收尾音）；書面也常用 와/과（無收尾音 와、有收尾音 과）"
      },
      {
        "label": "③ 易混淆提醒：에 vs 에서",
        "formula": "靜態存在（있다 / 없다 / 살다）→ 에 ｜ 動態做動作（먹다 / 공부하다 / 일하다）→ 에서",
        "note": "例：도서관 옆에 있어요（在旁邊，靜態用 에）；도서관에서 공부해요（在裡面讀書，動態用 에서）"
      }
    ],
    "words": [
      {
        "ko": "앞",
        "withE": "앞에",
        "pron": "아페",
        "rom": "a-pe",
        "zh": "前面",
        "example": "학교 앞에 있어요."
      },
      {
        "ko": "뒤",
        "withE": "뒤에",
        "pron": "뒤에",
        "rom": "dwi-e",
        "zh": "後面",
        "example": "도서관 뒤에 있어요."
      },
      {
        "ko": "옆",
        "withE": "옆에",
        "pron": "여페",
        "rom": "yeo-pe",
        "zh": "旁邊",
        "example": "은행 옆에 있어요."
      },
      {
        "ko": "안",
        "withE": "안에",
        "pron": "아네",
        "rom": "a-ne",
        "zh": "裡面",
        "example": "냉장고 안에 있어요."
      },
      {
        "ko": "밖",
        "withE": "밖에",
        "pron": "바께",
        "rom": "ba-kke",
        "zh": "外面",
        "example": "교실 밖에 있어요."
      },
      {
        "ko": "위",
        "withE": "위에",
        "pron": "위에",
        "rom": "wi-e",
        "zh": "上面",
        "example": "책상 위에 있어요."
      },
      {
        "ko": "아래",
        "withE": "아래에",
        "pron": "아래에",
        "rom": "a-rae-e",
        "zh": "下面（同義：밑에 [미테]）",
        "example": "책상 아래에 있어요."
      },
      {
        "ko": "오른쪽",
        "withE": "오른쪽에",
        "pron": "오른쪼게",
        "rom": "o-reun-jjo-ge",
        "zh": "右邊",
        "example": "식당 오른쪽에 있어요."
      },
      {
        "ko": "왼쪽",
        "withE": "왼쪽에",
        "pron": "왼쪼게",
        "rom": "oen-jjo-ge",
        "zh": "左邊",
        "example": "우체국 왼쪽에 있어요."
      },
      {
        "ko": "건너편",
        "withE": "건너편에",
        "pron": "건너펴네",
        "rom": "geon-neo-pyeo-ne",
        "zh": "對面（同義：맞은편）",
        "example": "약국 건너편에 있어요."
      },
      {
        "ko": "사이",
        "withE": "사이에",
        "pron": "사이에",
        "rom": "sa-i-e",
        "zh": "之間（A하고 B 사이에）",
        "example": "병원하고 은행 사이에 있어요."
      },
      {
        "ko": "근처",
        "withE": "근처에",
        "pron": "근처에",
        "rom": "geun-cheo-e",
        "zh": "附近",
        "example": "집 근처에 있어요."
      }
    ]
  },
  "topicCheatSheets": [
    {
      "id": "ch0_yesno_wh",
      "title": "0課・是非(네/아니요) vs 疑問詞直答 判斷表",
      "formula": "無疑問詞 → ⭕ 先回 네/아니요 ｜ 有疑問詞(누구/뭐/어디/언제/무슨 요일/몇/얼마/어때요/왜) → 🎯 直接答重點（不用加 네/아니요）",
      "items": [
        {
          "ko": "목요일에 운동해요? → 네, 목요일에 운동해요.",
          "pron": "모교이레 운동해요? → 네, 모교이레 운동해요.",
          "zh": "⭕ 是非問句（沒有疑問詞）→ 一定要先回 네 / 아니요！",
          "speak": "목요일에 운동해요? 네, 목요일에 운동해요."
        },
        {
          "ko": "매주 무슨 요일에 운동해요? → 목요일에 운동해요.",
          "pron": "매주 무슨 요이레 운동해요? → 모교이레 운동해요.",
          "zh": "🎯 疑問詞問句（含 무슨 요일）→ 直接換成答案，不用加 네/아니요！",
          "speak": "매주 무슨 요일에 운동해요? 목요일에 운동해요."
        },
        {
          "ko": "이거 책이에요? vs 이거 뭐예요?",
          "pron": "이거 채기에요? vs 이거 뭐예요?",
          "zh": "前句 ⭕ 先回 네/아니요；後句 🎯 直接答「우산이에요.」",
          "speak": "이거 책이에요? 네, 책이에요. 이거 뭐예요? 우산이에요."
        },
        {
          "ko": "作文積木：[時間]에 ＋ [地點]에서 ＋ [東西]을/를 ＋ [動作]",
          "pron": "매주 모교이레 공워네서 운동해요.",
          "zh": "先疊 1 句短句，再用 그래서（所以）/ 그리고（然後）接第 2 句！",
          "speak": "매주 목요일에 공원에서 운동해요."
        }
      ]
    },
    {
      "id": "ch4_verbs",
      "title": "4課・核心對話動詞（聽說讀寫・跳舞・學習）",
      "formula": "無收尾音→-ㅂ니다 / 有收尾音→-습니다 ｜ 不規則：듣다(ㄷ→ㄹ)、쓰다(으脫落)、팔다(ㄹ脫落)、자르다(르→ㄹ라)",
      "items": [
        {
          "ko": "듣다 → 들어요",
          "pron": "드러요",
          "zh": "聽（ㄷ不規則；敬體 듣습니다 [듣씀니다]）",
          "speak": "음악을 들어요."
        },
        {
          "ko": "말하다 → 말해요",
          "pron": "말해요",
          "zh": "說（敬體 말합니다 [말함니다]）",
          "speak": "한국어로 말해요."
        },
        {
          "ko": "읽다 → 읽어요",
          "pron": "일거요",
          "zh": "讀（ㄺ：읽습니다 [익씀니다]、읽기 [일끼]）",
          "speak": "책을 읽어요."
        },
        {
          "ko": "쓰다 → 써요",
          "pron": "써요",
          "zh": "寫／用（으脫落；敬體 씁니다 [씀니다]）",
          "speak": "단어를 써요."
        },
        {
          "ko": "춤추다 → 춤춰요",
          "pron": "춤춰요",
          "zh": "跳舞（ㅜ+어요→ㅝ요；敬體 춤춥니다）",
          "speak": "춤춰요."
        },
        {
          "ko": "공부하다 → 공부해요",
          "pron": "공부해요",
          "zh": "學習／讀書（敬體 공부합니다）",
          "speak": "한국어를 공부해요."
        },
        {
          "ko": "배우다 → 배워요",
          "pron": "배워요",
          "zh": "學（ㅜ+어요→ㅝ요；敬體 배웁니다）",
          "speak": "한국어를 배워요."
        },
        {
          "ko": "가르치다 → 가르쳐요",
          "pron": "가르쳐요",
          "zh": "教（ㅣ+어요→ㅕ요；敬體 가르칩니다）",
          "speak": "한국어를 가르쳐요."
        },
        {
          "ko": "팔다 → 팔아요",
          "pron": "파라요",
          "zh": "賣（ㄹ脫落；敬體 팝니다 [팜니다]）",
          "speak": "빵을 팝니다."
        },
        {
          "ko": "자르다 → 잘라요",
          "pron": "잘라요",
          "zh": "剪／切（르不規則；敬體 자릅니다）",
          "speak": "머리를 잘라요."
        }
      ]
    },
    {
      "id": "ch5_adj",
      "title": "5課・家族稱呼＋高頻反義形容詞",
      "formula": "男生叫 형(哥)/누나(姊) ｜ 女生叫 오빠(哥)/언니(姊) ｜ 母系長輩加 외(외할아버지/외할머니)",
      "items": [
        {
          "ko": "크다 ↔ 작다",
          "pron": "커요 ↔ 자가요",
          "zh": "大 ↔ 小（키가 크다/작다＝高/矮）",
          "speak": "키가 커요. 키가 작아요."
        },
        {
          "ko": "뚱뚱하다 ↔ 날씬하다",
          "pron": "뚱뚱해요 ↔ 날씬해요",
          "zh": "胖 ↔ 苗條",
          "speak": "뚱뚱하지 않아요. 날씬해요."
        },
        {
          "ko": "길다 ↔ 짧다",
          "pron": "기러요 ↔ 짤바요",
          "zh": "長 ↔ 短（길다 ㄹ脫落→깁니다）",
          "speak": "머리가 길어요. 짧아요."
        },
        {
          "ko": "깨끗하다 ↔ 더럽다",
          "pron": "깨끄태요 ↔ 더러워요",
          "zh": "乾淨 ↔ 髒（더럽다 ㅂ不規則）",
          "speak": "깨끗해요. 더러워요."
        },
        {
          "ko": "편하다 ↔ 불편하다",
          "pron": "편해요 ↔ 불편해요",
          "zh": "舒服/方便 ↔ 不舒服",
          "speak": "편해요. 불편해요."
        },
        {
          "ko": "비싸다 ↔ 싸다",
          "pron": "비싸요 ↔ 싸요",
          "zh": "貴 ↔ 便宜",
          "speak": "비싸요. 싸요."
        },
        {
          "ko": "맛있다 ↔ 맛없다",
          "pron": "마시써요 ↔ 마덥써요",
          "zh": "好吃 ↔ 難吃（맛있다亦許 [마디써요]）",
          "speak": "맛있어요. 맛없어요."
        },
        {
          "ko": "많다 ↔ 적다",
          "pron": "마나요 ↔ 저거요",
          "zh": "多 ↔ 少（많지 [만치]）",
          "speak": "많아요. 적어요."
        }
      ]
    },
    {
      "id": "ch7_dates",
      "title": "7課・日期年月日與星期（必記 유월・시월）",
      "formula": "年/月/日 全用漢字詞數字 ｜ 6월 = 유월、10월 = 시월（不可唸 육월/십월）｜ 몇 월 [며둴]・며칠 [며칠]",
      "items": [
        {
          "ko": "월/화/수/목/금/토/일요일",
          "pron": "워료일/화요일/수요일/모교일/그묘일/토요일/이료일",
          "zh": "星期一～星期日",
          "speak": "월요일, 화요일, 수요일, 목요일, 금요일, 토요일, 일요일"
        },
        {
          "ko": "6월 / 10월",
          "pron": "유월 / 시월",
          "zh": "六月／十月（特殊讀音！）",
          "speak": "유월, 시월"
        },
        {
          "ko": "작년 / 올해 / 내년",
          "pron": "장년 / 올해 / 내년",
          "zh": "去年／今年／明年",
          "speak": "작년, 올해, 내년"
        },
        {
          "ko": "지난달 / 이번 달 / 다음 달",
          "pron": "지난달 / 이번 달 / 다음 딸",
          "zh": "上個月／這個月／下個月",
          "speak": "지난달, 이번 달, 다음 달"
        },
        {
          "ko": "지난주 / 이번 주 / 다음 주",
          "pron": "지난주 / 이번 쭈 / 다음 쭈",
          "zh": "上週／這週／下週",
          "speak": "지난주, 이번 주, 다음 주"
        },
        {
          "ko": "그제 / 어제 / 오늘 / 내일 / 모레",
          "pron": "그제 / 어제 / 오늘 / 내일 / 모레",
          "zh": "前天／昨天／今天／明天／後天",
          "speak": "그제, 어제, 오늘, 내일, 모레"
        },
        {
          "ko": "주중(평일) ↔ 주말",
          "pron": "주중(평일) ↔ 주말",
          "zh": "平日 ↔ 週末",
          "speak": "평일, 주말"
        },
        {
          "ko": "몇 월 며칠에",
          "pron": "며둴 며치레",
          "zh": "幾月幾號（몇+월→[며둴]，不是 며철；며칠+에→[며치레]）",
          "speak": "몇 월 며칠에 명동에서 친구를 만나요?"
        },
        {
          "ko": "백화점에 / 집에 있어요",
          "pron": "배콰저메 / 지베 이써요",
          "zh": "去百貨公司（ㄱ+ㅎ→ㅋ）／在家（ㅂ+에、ㅆ+어 連音）",
          "speak": "언제 백화점에 가요? 무슨 요일에 집에 있어요?"
        }
      ]
    },
    {
      "id": "ch8_food",
      "title": "8課・料理量詞＆味道/形容詞變化（含 좁다 陷阱）",
      "formula": "인분(份) 用漢字詞(일 인분 [이린분]) ｜ 명/분/잔/그릇/개/권/대/마리/장/살 用固有詞(한/두/세/네/스무)",
      "items": [
        {
          "ko": "맵다 → 매워요",
          "pron": "매워요",
          "zh": "辣（ㅂ不規則；敬體 맵습니다）",
          "speak": "매워요."
        },
        {
          "ko": "싱겁다 → 싱거워요",
          "pron": "싱거워요",
          "zh": "淡／無味（ㅂ不規則）",
          "speak": "싱거워요."
        },
        {
          "ko": "달다 / 짜다 / 시다 / 쓰다",
          "pron": "다라요 / 짜요 / 셔요 / 써요",
          "zh": "甜／鹹／酸／苦（달다→답니다）",
          "speak": "달아요, 짜요, 셔요, 써요."
        },
        {
          "ko": "뜨겁다 ↔ 차갑다",
          "pron": "뜨거워요 ↔ 차가워요",
          "zh": "燙／熱 ↔ 冰涼（ㅂ不規則）",
          "speak": "뜨거워요. 차가워요."
        },
        {
          "ko": "가깝다 ↔ 멀다",
          "pron": "가까워요 ↔ 머러요",
          "zh": "近 ↔ 遠（멀다 ㄹ脫落→멉니다）",
          "speak": "가까워요. 멀어요."
        },
        {
          "ko": "넓다 ↔ 좁다",
          "pron": "널버요 ↔ 조바요",
          "zh": "寬廣 ↔ 窄（⚠ 좁다 是規則！非 조워요）",
          "speak": "넓어요. 좁아요."
        },
        {
          "ko": "무겁다 ↔ 가볍다",
          "pron": "무거워요 ↔ 가벼워요",
          "zh": "重 ↔ 輕（ㅂ不規則）",
          "speak": "무거워요. 가벼워요."
        },
        {
          "ko": "어렵다 ↔ 쉽다",
          "pron": "어려워요 ↔ 쉬워요",
          "zh": "難 ↔ 容易（ㅂ不規則）",
          "speak": "어려워요. 쉬워요."
        },
        {
          "ko": "두껍다 ↔ 얇다",
          "pron": "두꺼워요 ↔ 얄바요",
          "zh": "厚 ↔ 薄",
          "speak": "두꺼워요. 얇아요."
        },
        {
          "ko": "같다 ↔ 다르다",
          "pron": "가타요 ↔ 달라요",
          "zh": "相同 ↔ 不同（다르다 르不規則）",
          "speak": "같아요. 달라요."
        }
      ]
    },
    {
      "id": "ch9_time",
      "title": "9課・時間（固有詞時＋漢字詞分＋一日時段）",
      "formula": "시(點) / 시간(小時)：한, 두, 세, 네, 다섯, 여섯, 일곱, 여덟, 아홉, 열, 열한, 열두 ｜ 분(分)：일, 이, 삼… 삼십(=반)",
      "items": [
        {
          "ko": "한 시 / 두 시 / 세 시 / 네 시",
          "pron": "한 시 / 두 시 / 세 시 / 네 시",
          "zh": "1點／2點／3點／4點（注意 하나→한、둘→두、셋→세、넷→네）",
          "speak": "한 시, 두 시, 세 시, 네 시"
        },
        {
          "ko": "다섯~열두 시",
          "pron": "다섣~열뚜 시",
          "zh": "5點～12點（7시 [일곱 씨]）",
          "speak": "다섯 시, 여섯 시, 일곱 시, 여덟 시, 아홉 시, 열 시, 열한 시, 열두 시"
        },
        {
          "ko": "오 분 / 십 분 / 이십 분 / 삼십 분(반)",
          "pron": "오 분 / 십 뿐 / 이십 뿐 / 삼십 뿐(반)",
          "zh": "5分／10分／20分／30分（半）",
          "speak": "오 분, 십 분, 이십 분, 삼십 분, 반"
        },
        {
          "ko": "새벽→아침→오전→점심→오후→저녁→밤",
          "pron": "새벽/아침/오전/점심/오후/저녁/밤",
          "zh": "凌晨→早上→上午→中午→下午→晚上→夜裡",
          "speak": "새벽, 아침, 오전, 점심, 오후, 저녁, 밤"
        },
        {
          "ko": "길이 막혀요 / 늦어요",
          "pron": "기리 마켜요 / 느저요",
          "zh": "塞車／遲到",
          "speak": "길이 막혀서 늦어요."
        },
        {
          "ko": "일어나요 / 시작해요 / 끝나요",
          "pron": "이러나요 / 시자캐요 / 끈나요",
          "zh": "起床／開始／結束",
          "speak": "일어나요, 시작해요, 끝나요."
        }
      ]
    },
    {
      "id": "ch10_seasons",
      "title": "10課・四季與氣候天氣（含雙收尾 맑다・꽃이）",
      "formula": "春天 봄 / 夏天 여름 / 秋天 가을 / 冬天 겨울 ｜ 季節＋에",
      "items": [
        {
          "ko": "봄：따뜻해요 / 꽃이 펴요",
          "pron": "따뜨태요 / 꼬치 펴요",
          "zh": "春：溫暖／花開（小活動：소풍 郊遊）",
          "speak": "봄에는 따뜻하고 꽃이 펴요."
        },
        {
          "ko": "여름：더워요 / 수영해요",
          "pron": "더워요 / 수영해요",
          "zh": "夏：熱／游泳（수박 西瓜・빙수 刨冰）",
          "speak": "여름에는 더워요. 수영해요."
        },
        {
          "ko": "가을：선선해요 / 단풍이 들어요",
          "pron": "선선해요 / 단풍이 드러요",
          "zh": "秋：涼爽／楓葉變紅（독서 閱讀）",
          "speak": "가을에는 선선하고 단풍이 들어요."
        },
        {
          "ko": "겨울：추워요 / 눈이 와요",
          "pron": "추워요 / 누니 와요",
          "zh": "冬：冷／下雪（눈사람 雪人・스키 滑雪）",
          "speak": "겨울에는 추워요. 눈이 와요."
        },
        {
          "ko": "맑아요 ↔ 흐려요",
          "pron": "말가요 ↔ 흐려요",
          "zh": "晴朗（맑습니다 [막씀니다]）↔ 陰天",
          "speak": "맑아요. 흐려요."
        },
        {
          "ko": "비가 와요 / 바람이 불어요 / 쌀쌀해요",
          "pron": "비가 와요 / 바라미 부러요 / 쌀쌀해요",
          "zh": "下雨／颳風／微冷（불다 ㄹ脫落→붑니다）",
          "speak": "비가 와요. 바람이 불어요. 쌀쌀해요."
        },
        {
          "ko": "복잡해요 / 시끄러워요 / 몰라요",
          "pron": "복짜패요 / 시끄러워요 / 몰라요",
          "zh": "複雜擁擠／吵鬧／不知道",
          "speak": "복잡해요. 시끄러워요. 몰라요."
        }
      ]
    }
  ]
};

/**
 * 依頁碼取得該頁的練習區塊（例如：getSectionByPage(115)）
 */
function getSectionByPage(page) {
  for (const lesson of koreanSentences.lessons) {
    const found = lesson.sections.find((s) => s.page === page);
    if (found) return found;
  }
  return null;
}

/**
 * 依課數取得所有對話／問答項目（例如：getItemsByLesson(6)）
 */
function getItemsByLesson(lessonNumber) {
  const lesson = koreanSentences.lessons.find((l) => l.lesson === lessonNumber);
  if (!lesson) return [];
  return lesson.sections.flatMap((s) => s.items || []);
}

/**
 * 取得所有含有 question 與 answer（可做 Q&A 抽考）的句子
 */
function getAllQuizItems() {
  return koreanSentences.lessons.flatMap((lesson) =>
    lesson.sections.flatMap((section) =>
      (section.items || [])
        .filter((item) => item.question && item.answer)
        .map((item) => ({
          lesson: lesson.lesson,
          page: section.page,
          ...item
        }))
    )
  );
}

// 掛載輔助方法，同時相容瀏覽器與 Node.js CommonJS
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ...koreanSentences,
    getSectionByPage,
    getItemsByLesson,
    getAllQuizItems
  };
}
