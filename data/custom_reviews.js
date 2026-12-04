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
  },
  {
    id: "cloud-20261204",
    title: "實戰第 1 回（12/04 課堂重點延伸）· 氣象、交通、建築與商務聽讀",
    date: "2026-12-05",
    sourceNote: "整合自你雲端《多益考試重點》12/04 課堂主題字彙（氣象警報、交通路況、環保與零售保價）所編寫的原創擬真考題，可搭配你雲端錄音檔同步複習！",
    driveLink: "",
    questions: [
      {
        id: "c1204-01",
        type: "listening",
        label: "🎧 聽力實戰（氣象與交通播報）· Q1",
        audioSrc: "",
        audioScript: "Good afternoon, drivers. Due to heavy precipitation and high winds along the coastal highway, visibility is extremely low. Authorities urge commuters to take precautions and avoid non-essential trips until the storm passes. In addition, a multi-vehicle collision near Exit 12 has blocked the left lane, creating a two-mile backup.",
        audioZh: "各位駕駛午安。由於濱海公路出現強降雨與強風，能見度極低。當局呼籲通勤族採取預防措施，在暴風雨過去前避免非必要外出。此外，12 號出口附近發生多車追撞事故，導致左側車道封閉並回堵兩英里。",
        q: "What are commuters advised to do?",
        opts: [
          "A. Take the left lane near Exit 12",
          "B. Cancel all coastal ferry tickets",
          "C. Avoid unnecessary travel for now",
          "D. Report power blackouts to the studio"
        ],
        ans: 2,
        optionDetails: [
          "A. 走 12 號出口的左側車道 — ❌ 原文說左側車道已被事故封閉（blocked the left lane）。",
          "B. 取消所有渡輪票 — ❌ 原文未提及渡輪（ferry）。",
          "C. 暫時避免不必要的出行 — ✅ 正解！原文 avoid non-essential trips 完美對應 avoid unnecessary travel（高頻同義替換）。",
          "D. 向播音室回報停電 — ❌ 原文未要求駕駛回報停電。"
        ],
        vocabNotes: [
          { w: "precipitation", pos: "n. (不可數)", grammar: "氣象預報高頻正式字，涵蓋雨、雪、冰雹", zh: "降雨量、降水" },
          { w: "precaution", pos: "n. (常複數)", grammar: "固定搭配：take precautions（採取預防措施）", zh: "預防措施、防範" },
          { w: "collision", pos: "n.", grammar: "動詞為 collide（collide with 碰撞）；多車追撞常說 pileup", zh: "碰撞、車禍事故" },
          { w: "backup", pos: "n.", grammar: "交通語境指「車流回堵」；電腦語境指「資料備份」", zh: "1. 交通回堵 2. 備份／後備支援" }
        ],
        trapAlert: "⚠️ 氣象／交通播報必背字群：severe weather alert（惡劣天氣警報）、blackout（大停電）、flash flooding（瞬間淹水）、take shelter（避難）、stay tuned（持續鎖定頻道）。"
      },
      {
        id: "c1204-02",
        type: "grammar",
        label: "📖 閱讀文法（課堂高頻字詞性）· Q2",
        q: "The newly renovated factory features _______ equipment designed to reduce energy consumption by 30 percent.",
        opts: [
          "A. state-of-the-art",
          "B. conservation",
          "C. depict",
          "D. shortage"
        ],
        ans: 0,
        optionDetails: [
          "A. state-of-the-art — ✅ 正解！連字號複合形容詞，修飾後方名詞 equipment，意為「最先進的、最尖端的」。",
          "B. conservation — ❌ 名詞「保育、節約」，填入後語意不合（應為 energy conservation）。",
          "C. depict — ❌ 動詞「描繪、描述」，此處缺少修飾名詞的形容詞。",
          "D. shortage — ❌ 名詞「短缺、不足」（如 water shortage 缺水）。"
        ],
        vocabNotes: [
          { w: "state-of-the-art", pos: "adj.", grammar: "複合形容詞，常修飾 technology / equipment / facility", zh: "最先進的、最新科技的" },
          { w: "conservation", pos: "n. (不可數)", grammar: "動詞 conserve（節約、保護）；常搭 conservation efforts", zh: "保育、節約（能源/生態）" },
          { w: "depict", pos: "v.", grammar: "及物動詞，常搭配畫作、報告：The painting depicts...", zh: "描繪、刻畫" },
          { w: "shortage", pos: "n.", grammar: "常搭配 a shortage of + N（…的短缺）", zh: "短缺、不足" }
        ],
        trapAlert: "⚠️ 易混淆字：conserve（節約／保育）vs reserve（預訂／保留）vs preserve（保存／維護）；equipment 為不可數名詞不可加 s！"
      },
      {
        id: "c1204-03",
        type: "reading",
        label: "📄 文章閱讀（零售價格保證與折扣）· Q3",
        passageTitle: "門市公告 · Price-Match Guarantee & Member Rebate",
        passage: "<b>BrightHome Appliances</b> guarantees the lowest everyday prices on all kitchen and home electronics. If you find an identical item advertised at a lower price by an authorized local competitor within 14 days of purchase, simply bring your original receipt to our customer service counter, and we will gladly refund you the difference.<br><br>In addition, loyalty members who spend more than $250 in a single transaction this weekend will receive a $15 voucher valid toward their next in-store purchase.",
        q: "What must a customer provide to receive a price-difference refund?",
        opts: [
          "A. A signed warranty card",
          "B. The original purchase receipt",
          "C. A loyalty membership ID",
          "D. A $15 promotional voucher"
        ],
        ans: 1,
        optionDetails: [
          "A. 簽名的保固卡 — ❌ 原文未要求保固卡（warranty card）。",
          "B. 原始購買收據 — ✅ 正解！原文 bring your original receipt to our customer service counter，直接定位即可秒殺。",
          "C. 忠誠會員證 — ❌ 會員資格是用來領取第二段「滿 $250 送 $15 禮券」的條件，不是退差價的條件（張冠李戴陷阱！）。",
          "D. 15 美元促銷禮券 — ❌ 這是活動贈品，並非退款所需文件。"
        ],
        vocabNotes: [
          { w: "guarantee", pos: "v. / n.", grammar: "v. 保證（guarantee the lowest prices）；n. 保固、保證", zh: "保證；保固" },
          { w: "difference", pos: "n.", grammar: "退貨／比價語境必考：refund the difference（退還差額）", zh: "差額；差異" },
          { w: "identical", pos: "adj.", grammar: "be identical to（與…完全相同）", zh: "完全相同的" },
          { w: "voucher", pos: "n.", grammar: "多益同義組：voucher ＝ coupon ＝ gift card", zh: "禮券、抵用券" }
        ],
        trapAlert: "⚠️ 閱讀必防「張冠李戴陷阱」：題目問第一段「退差價」條件，選項 C 故意拿第二段「會員滿額禮」來干擾！先看題目關鍵字再定位段落就能避開。"
      }
    ]
  }
];
