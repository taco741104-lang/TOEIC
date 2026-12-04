/* ==========================================================================
   U7 · 雲端習題＆聽力深度複習資料庫 (data/custom_reviews.js)
   --------------------------------------------------------------------------
   ★ 每次你將「老師聽力錄影檔」與「習題照片」放進 Google Drive 並傳給我，
     我就會把題目解析成一個新的「複習回次 (Set)」追加到這個陣列中！
   ★ 每題支援：
     - type: "listening"（聽力，支援真實 audioSrc 或內建語音播放＋0.8x/1.0x/1.2x）
             "grammar"（閱讀文法）
             "reading"（文章閱讀，含 passage 原文）
     - optionDetails: 每個選項 (A/B/C/D) 獨立詳細解析
     - vocabNotes: 重要英文字彙的詞性、語法與搭配說明
     - trapAlert: 常考考點與易混淆字提醒
   ========================================================================== */

window.CUSTOM_REVIEW_SETS = [
  {
    id: "demo-set-01",
    title: "範例體驗回 · 聽力＋文法＋文章閱讀（深度解析格式預覽）",
    date: "2026-12-05",
    sourceNote: "此為格式示範回！等你把雲端「聽力錄影檔＋習題照片」資料夾傳給我，我就會照這個完整格式幫你建立第 1 回、第 2 回…",
    driveLink: "",
    questions: [
      {
        id: "cr-01",
        type: "listening",
        label: "🎧 聽力實戰 · Q1",
        audioSrc: "", // 若日後剪輯出老師真實音檔 (如 assets/audio/set1_q1.mp3) 會優先播放真實音檔；留空則自動用內建英語語音朗讀
        driveAudioUrl: "", // 可選：若為大型影片，亦可放 Google Drive 影片直達連結
        audioScript: "W: Excuse me, has the shipment of ergonomic chairs from Apex Furnishings arrived yet?\nM: Actually, the supplier called this morning. It was delayed by two days due to adverse weather conditions, so it should be delivered this Thursday.",
        audioZh: "女：請問一下，Apex 家具寄來的那批人體工學椅送到了嗎？\n男：其實供應商今天早上打電話來說，因為惡劣天氣延誤了兩天，所以應該會在這個星期四送達。",
        q: "Why has the shipment been delayed?",
        opts: [
          "A. The warehouse ran out of chairs.",
          "B. The delivery truck broke down.",
          "C. The weather conditions were poor.",
          "D. The invoice has not been paid yet."
        ],
        ans: 2,
        optionDetails: [
          "A. 倉庫椅子缺貨 — ❌ 原文未提到缺貨（out of stock）。",
          "B. 送貨卡車故障 — ❌ 常見干擾項，原文完全沒提卡車故障（broke down）。",
          "C. 天氣狀況不佳 — ✅ 正解！原文說 due to adverse weather conditions，對應 poor weather conditions（同義替換）。",
          "D. 發票尚未付款 — ❌ 原文未提及付款或發票問題。"
        ],
        vocabNotes: [
          { w: "shipment", pos: "n. (可數)", grammar: "動詞 ship + -ment；常搭配 a shipment of + 商品", zh: "出貨、運送的貨物" },
          { w: "adverse", pos: "adj.", grammar: "常修飾天氣或環境：adverse weather / adverse effects", zh: "惡劣的、不利的（＝ poor, bad）" },
          { w: "due to", pos: "prep. (介系詞片語)", grammar: "後面只能接名詞或 V-ing，不可接 S + V 句子", zh: "因為、由於（＝ because of）" }
        ],
        trapAlert: "⚠️ 常考同義替換：adverse weather ＝ poor / severe weather。⚠️ 易混淆：due to（介系詞＋名詞）vs because（連接詞＋S+V）；另注意 invoice（請款單）vs receipt（收據）。"
      },
      {
        id: "cr-02",
        type: "grammar",
        label: "📖 閱讀文法 · Q2",
        q: "Each of the updated policy manuals on the front desk _______ to be signed by the department manager before Friday.",
        opts: [
          "A. need",
          "B. needs",
          "C. needing",
          "D. are needing"
        ],
        ans: 1,
        optionDetails: [
          "A. need — ❌ 複數動詞；這是誤把緊鄰的複數名詞 manuals 或單數 desk 混淆的陷阱。",
          "B. needs — ✅ 正解！主詞核心是單數 Each（Each of the + 複數名詞 → 單數動詞），故選第三人稱單數 needs。",
          "C. needing — ❌ 現在分詞不能單獨當作整個句子的主要動詞（缺 be 動詞）。",
          "D. are needing — ❌ 一來主詞 Each 是單數不能用 are；二來 need 表示狀態通常不用進行式。"
        ],
        vocabNotes: [
          { w: "manual", pos: "n. / adj.", grammar: "名詞指「使用手冊」；形容詞指「手動的、人工的（manual labor）」", zh: "手冊、操作指南" },
          { w: "Each of the + 複數N", pos: "文法結構", grammar: "無論中間夾了多長的介系詞片語（on the front desk），動詞一律用單數！", zh: "每一個…" },
          { w: "updated", pos: "adj. (過去分詞)", grammar: "手冊是「被更新」的，用 -ed 當形容詞修飾名詞", zh: "已更新的" }
        ],
        trapAlert: "⚠️ 個人盲點提醒：劃掉介系詞片語 [on the front desk] 再找真主詞！⚠️ 易混淆字：manual（手冊）vs menu（菜單）；update（更新）vs upgrade（升級）。"
      },
      {
        id: "cr-03",
        type: "reading",
        label: "📄 文章閱讀 · Q3",
        passageTitle: "內部公告 · Annual Software Maintenance Notice",
        passage: "<b>To:</b> All Employees<br><b>From:</b> IT Operations<br><b>Subject:</b> Scheduled System Upgrade<br><br>Please be advised that our accounting database will undergo a mandatory upgrade this Saturday from 10:00 PM to 2:00 AM. During this maintenance window, staff will be unable to access financial records or submit expense reports.<br><br>All pending reimbursement forms must be uploaded by Friday at 5:00 PM so they can be processed on time. Should you experience any login issues on Monday morning, please contact the IT help desk at extension 402.",
        q: "What are employees asked to do before Friday at 5:00 PM?",
        opts: [
          "A. Call the IT help desk at extension 402",
          "B. Install the accounting software manually",
          "C. Upload any unfinished expense reimbursement forms",
          "D. Work overtime on Saturday night"
        ],
        ans: 2,
        optionDetails: [
          "A. 撥打分機 402 聯繫 IT — ❌ 原文說這是「週一早上如果登入有問題」才要做的事，時間點不符。",
          "B. 手動安裝會計軟體 — ❌ 系統升級是由 IT 部門在週六夜間自動進行，未要求員工自行安裝。",
          "C. 上傳尚未完成的費用報銷單 — ✅ 正解！原文 All pending reimbursement forms must be uploaded by Friday at 5:00 PM，其中 pending（待處理的）對應 unfinished。",
          "D. 週六晚上加班 — ❌ 週六晚上是系統維護暫停存取時間，並非要求員工加班。"
        ],
        vocabNotes: [
          { w: "Please be advised that", pos: "商業固定句型", grammar: "正式公告開頭，後面直接接完整子句", zh: "敬請注意、特此通知（＝ Please note that）" },
          { w: "mandatory", pos: "adj.", grammar: "常修飾訓練、會議、升級：mandatory training", zh: "強制的、必須的（＝ required；反義詞 optional）" },
          { w: "pending", pos: "adj.", grammar: "放在名詞前表示「尚未處理完的、待定的」", zh: "待處理的、未決的" },
          { w: "extension", pos: "n.", grammar: "辦公室電話必考：at extension + 號碼", zh: "1. 電話分機 2. 延長" }
        ],
        trapAlert: "⚠️ 常考陷阱：Please be advised that 絕對不是「請被建議」！⚠️ 易混淆字：access（進入／存取）vs assess（評估／收費）；mandatory（強制）vs optional（選修／非必要）。"
      }
    ]
  }
];
