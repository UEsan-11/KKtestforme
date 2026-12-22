/**
 * 中央韓國語 1 — 對話與句型練習資料集
 * 涵蓋範圍：第 3 課 (p. 64-65 方位練習、p. 68-69)、第 5 課 (p. 101-105)、第 6 課 (p. 111-116)
 *
 * 欄位說明：
 * - question / answer / ko : 韓文原句
 * - questionPron / answerPron / pron : 實際連音／變音唸法
 * - questionRom / answerRom / rom : 羅馬拼音
 * - zh : 中文意思
 * - altAnswer / answerTemplate / note : 替換寫法、回答模板或文法備註
 * - locationReference : 第 3 課方位詞速查與變化說明
 *
 * 使用方式：
 * - 瀏覽器：<script src="korean_sentences.js"></script> 後直接使用 `koreanSentences`
 * - Node.js：`const koreanSentences = require('./korean_sentences.js');`
 */

const koreanSentences = {
  "metadata": {
    "title": "中央韓國語 1 — 對話與句型練習資料集",
    "textbook": "중앙 한국어 1",
    "coveredLessons": [
      3,
      5,
      6
    ],
    "coveredPages": [
      "64-65",
      "68-69",
      "101-105",
      "111-116"
    ],
    "updatedAt": "2026-12-22"
  },
  "lessons": [
    {
      "lesson": 3,
      "title": "地點、相對位置與 하고",
      "pages": "64-65, 68-69",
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
        }
      ]
    },
    {
      "lesson": 5,
      "title": "家族、動作與自我介紹",
      "pages": "101-105",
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
        }
      ]
    },
    {
      "lesson": 6,
      "title": "口語 -아/어요、예요/이에요、數字與問價錢",
      "pages": "111-116",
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
  }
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
