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
  },
  {
    id: "yt42-master-set",
    title: "實戰第 2 回（42 支 YT 名師精華全真練習）· 聽力＋文法＋字根＋閱讀",
    date: "2026-12-08",
    sourceNote: "將你分享的 42 支 YT 影片（Ricky 英語小蛋糕、尚老師、Clark、Jennifer、萊特教室、English 1314、750必備30字）直接轉化為 10 題擬真練習題，不用只看影片，直接刷題檢驗！",
    driveLink: "",
    questions: [
      {
        id: "yt42-01",
        type: "listening",
        label: "🎧 聽力實戰（750 必備 30 字職場對話）· Q1",
        audioSrc: "",
        audioScript: "M: Hi, Rachel. Did the finance committee approve our proposal for the green office initiative?\nW: Yes, they allocated extra funds for it this quarter. They also want the marketing and operations departments to collaborate closely so we can implement the new recycling policy starting next month.",
        audioZh: "男：嗨 Rachel，財務委員會核准我們的綠色辦公室倡議提案了嗎？\n女：核准了，他們本季撥了額外資金給這個計畫。他們也希望行銷部和營運部密切合作，好讓我們下個月起實施新的回收政策。",
        q: "What did the finance committee decide to do?",
        opts: [
          "A. Postpone the recycling policy until next year",
          "B. Provide additional funding for the new initiative",
          "C. Merge the marketing and operations departments",
          "D. Cancel the quarterly budget review"
        ],
        ans: 1,
        optionDetails: [
          "A. 將回收政策延至明年 — ❌ 原文說下個月起開始實施（starting next month）。",
          "B. 為新計畫提供額外資金 — ✅ 正解！原文 allocated extra funds（撥出額外資金）對應 provide additional funding（同義替換）。",
          "C. 合併行銷與營運部 — ❌ 原文是要求兩部門合作（collaborate），並非合併（merge）。",
          "D. 取消季度預算審查 — ❌ 原文未提及。"
        ],
        vocabNotes: [
          { w: "allocate", pos: "v.", grammar: "allocate + 資源/資金 + for/to + 對象", zh: "分配、撥出（資金）" },
          { w: "initiative", pos: "n.", grammar: "常搭動詞 launch / approve an initiative", zh: "新措施、倡議計畫" },
          { w: "collaborate", pos: "v.", grammar: "不及物動詞，常搭 with 或 closely", zh: "合作、協作" },
          { w: "implement", pos: "v.", grammar: "及物動詞，常接受詞 policy / plan / system", zh: "實施、執行" }
        ],
        trapAlert: "⚠️ 750+ 必背同義替換：allocate extra funds ＝ provide additional funding；implement a policy ＝ put a policy into effect。"
      },
      {
        id: "yt42-02",
        type: "grammar",
        label: "📖 文法實戰（Ricky · while 五大用法）· Q2",
        q: "_______ the updated software requires a short training period, it will cut processing time in half.",
        opts: [
          "A. During",
          "B. Despite",
          "C. While",
          "D. Because of"
        ],
        ans: 2,
        optionDetails: [
          "A. During — ❌ 介系詞，後面只能接名詞，不能接主詞＋動詞（requires）。",
          "B. Despite — ❌ 介系詞，雖然意思也是「儘管」，但後面不可接動詞。",
          "C. While — ✅ 正解！連接詞放句首可等同 Although（雖然），連接完整子句 the updated software requires...。",
          "D. Because of — ❌ 介系詞片語，且因果語意與前後轉折不合。"
        ],
        vocabNotes: [
          { w: "while", pos: "conj.", grammar: "句首常表「雖然（＝ although）」；句中常表「當…」或「然而（對比）」", zh: "雖然；然而；當…時" },
          { w: "cut ... in half", pos: "phr.", grammar: "商業數據高頻表達：將時間/成本減半", zh: "減半、縮減一半" }
        ],
        trapAlert: "⚠️ Ricky 老師必考提醒：先數動詞引擎（requires 與 will cut 共 2 個），立刻刪掉三個介系詞 A/B/D，秒選 While！"
      },
      {
        id: "yt42-03",
        type: "grammar",
        label: "📖 文法實戰（Ricky · rather than 平行對稱）· Q3",
        q: "Management decided to upgrade the existing servers _______ purchase an entirely new system.",
        opts: [
          "A. instead of",
          "B. rather than",
          "C. despite",
          "D. whereas"
        ],
        ans: 1,
        optionDetails: [
          "A. instead of — ❌ 介系詞，後面必須接 V-ing（purchasing），不能接原形動詞 purchase。",
          "B. rather than — ✅ 正解！對等平行結構，對應前面的原形動詞 (to) upgrade，後面直接接原形動詞 purchase！",
          "C. despite — ❌ 介系詞，後接名詞/V-ing，且語意不合。",
          "D. whereas — ❌ 連接詞，後面必須接完整主詞＋動詞。"
        ],
        vocabNotes: [
          { w: "rather than", pos: "conj.", grammar: "前後詞性必對稱：to V rather than (to) V / V-ing rather than V-ing", zh: "而不是、寧願…而不…" },
          { w: "existing", pos: "adj.", grammar: "放在名詞前表示「現有的、既有的」", zh: "現有的" }
        ],
        trapAlert: "⚠️ 超高頻陷阱：instead of 後面必接 V-ing/名詞；看到原形動詞對稱（upgrade ... purchase），秒選 rather than！"
      },
      {
        id: "yt42-04",
        type: "grammar",
        label: "📖 文法實戰（萊特＆Ricky · 獨立分詞構句）· Q4",
        q: "Weather _______, the company's annual outdoor charity run will begin at 8:00 AM sharp.",
        opts: [
          "A. permits",
          "B. permitted",
          "C. permitting",
          "D. to permit"
        ],
        ans: 2,
        optionDetails: [
          "A. permits — ❌ 若選 permits 會變成兩個動詞沒有連接詞（缺 If）。",
          "B. permitted — ❌ 天氣是主動「允許（條件許可）」，不是被允許。",
          "C. permitting — ✅ 正解！獨立分詞構句固定用法：Weather permitting（＝ If weather permits，如果天氣允許），前後主詞不同所以保留 Weather。",
          "D. to permit — ❌ 不定詞不合獨立分詞構句結構。"
        ],
        vocabNotes: [
          { w: "Weather permitting", pos: "獨立分詞構句", grammar: "原句 If weather permits，省略 If 保留主詞 Weather，動詞主動改 V-ing", zh: "如果天氣允許的話" },
          { w: "sharp", pos: "adv.", grammar: "放在整點時間後面：at 8:00 AM sharp（準時八點）", zh: "準時地" }
        ],
        trapAlert: "⚠️ 必背兩大獨立分詞構句：Weather permitting（天氣允許的話）、Time permitting（時間允許的話），一律用主動 -ing！"
      },
      {
        id: "yt42-05",
        type: "grammar",
        label: "📖 文法實戰（Ricky · 5 秒假設語氣）· Q5",
        q: "If the regional manager _______ about the shipping delay earlier, she would have notified the client immediately.",
        opts: [
          "A. knows",
          "B. knew",
          "C. had known",
          "D. would know"
        ],
        ans: 2,
        optionDetails: [
          "A. knows — ❌ 現在簡單式，應搭配主句 will + V。",
          "B. knew — ❌ 過去簡單式（與現在相反），主句應為 would + 原形 V（無 have p.p.）。",
          "C. had known — ✅ 正解！看到主句 would have notified（would have + p.p.），代表與過去事實相反，If 子句必選過去完成式 had + p.p.！",
          "D. would know — ❌ If 條件子句內不可用 would。"
        ],
        vocabNotes: [
          { w: "notify", pos: "v.", grammar: "notify + 人 + of + 事 / notify + 人 + that 子句", zh: "通知" },
          { w: "earlier", pos: "adv.", grammar: "常暗示「過去沒做到」的假設語氣時間點", zh: "早一點、先前" }
        ],
        trapAlert: "⚠️ 5 秒秒殺公式：主句看到 would have + p.p. → If 子句直接找 had + p.p.！"
      },
      {
        id: "yt42-06",
        type: "grammar",
        label: "📖 文法實戰（尚老師 10 秒詞類題 · 字根 dict）· Q6",
        q: "Consumer demand for winter coats rose _______ after the unexpected cold snap last week.",
        opts: [
          "A. predict",
          "B. predictable",
          "C. predictably",
          "D. prediction"
        ],
        ans: 2,
        optionDetails: [
          "A. predict — ❌ 動詞「預測」，句中已有主要動詞 rose。",
          "B. predictable — ❌ 形容詞「可預測的」，無法修飾一般動詞 rose。",
          "C. predictably — ✅ 正解！修飾動詞 rose（上升）必須用副詞 -ly，意為「如預期地上升」。",
          "D. prediction — ❌ 名詞「預測」，無法接在不及物動詞 rose 後方。"
        ],
        vocabNotes: [
          { w: "predictably", pos: "adv.", grammar: "字根 pre(先) + dict(說) + able(形) + ly(副)", zh: "可預期地、不出所料地" },
          { w: "rise / rose / risen", pos: "v. (不及物)", grammar: "後面不接受詞，常接副詞（rose sharply / predictably）", zh: "上升、增加" }
        ],
        trapAlert: "⚠️ 尚老師鐵律：四個選項同一字族不同字尾就是「3 秒詞類題」！看到不及物動詞 rose 後面直接填副詞 -ly！"
      },
      {
        id: "yt42-07",
        type: "grammar",
        label: "📖 字根實戰（Jennifer & Clark · mit 字根家族）· Q7",
        q: "All travel reimbursement claims must be _______ to the accounting office within ten business days.",
        opts: [
          "A. dismissed",
          "B. omitted",
          "C. submitted",
          "D. transmitted"
        ],
        ans: 2,
        optionDetails: [
          "A. dismissed — ❌ dis(走)+miss(送)＝解散、解僱、駁回，語意不合。",
          "B. omitted — ❌ o(掉)+mit(送)＝省略、遺漏，語意不合。",
          "C. submitted — ✅ 正解！sub(呈上)+mit(送)＝提交、呈交，常搭配 submit a claim/report to + 部門。",
          "D. transmitted — ❌ trans(跨)+mit(送)＝傳輸（訊號、病毒、電子資料），不搭報帳申請單。"
        ],
        vocabNotes: [
          { w: "submit", pos: "v.", grammar: "submit + 文件 + to + 單位（過去分詞雙寫 t：submitted）", zh: "提交、呈交" },
          { w: "omit", pos: "v.", grammar: "過去分詞雙寫 t：omitted", zh: "省略、遺漏" },
          { w: "dismiss", pos: "v.", grammar: "dismiss employees (解僱) / dismiss a rumor (駁斥謠言)", zh: "解散、解僱、駁回" }
        ],
        trapAlert: "⚠️ mit/miss（送）家族拼字提醒：單音節重音在後（submit / permit / admit / commit / omit / remit），加 -ed/-ing 都要雙寫 t！"
      },
      {
        id: "yt42-08",
        type: "grammar",
        label: "📖 文法實戰（English 1314 & Ricky · 12 時態）· Q8",
        q: "Over the past five years, the electronics firm _______ its overseas distribution network significantly.",
        opts: [
          "A. expands",
          "B. expanded",
          "C. has expanded",
          "D. will expand"
        ],
        ans: 2,
        optionDetails: [
          "A. expands — ❌ 現在簡單式表習慣或事實，無法表現「過去五年持續至今」。",
          "B. expanded — ❌ 過去簡單式用於明確過去時間點（如 in 2021 / last year）。",
          "C. has expanded — ✅ 正解！看到關鍵時間片語 Over the past five years（過去五年來），必配現在完成式 have/has + p.p.！",
          "D. will expand — ❌ 未來式與 past five years 矛盾。"
        ],
        vocabNotes: [
          { w: "over the past + 時間", pos: "時間副詞片語", grammar: "多益現在完成式黃金訊號（同 in the last + 時間 / since + 過去時間點）", zh: "在過去…期間" },
          { w: "distribution network", pos: "n.", grammar: "商業物流高頻詞組", zh: "配銷網絡、經銷網" }
        ],
        trapAlert: "⚠️ 時態關鍵字區分：看到 last year（單純過去）→ V-ed；看到 in/over the last 5 years（持續至今）→ have/has + p.p.！"
      },
      {
        id: "yt42-09",
        type: "grammar",
        label: "📖 文法實戰（Ricky · 10 大介系詞常犯錯）· Q9",
        q: "Employees must comply _______ all data privacy guidelines when working remotely.",
        opts: [
          "A. to",
          "B. with",
          "C. for",
          "D. at"
        ],
        ans: 1,
        optionDetails: [
          "A. to — ❌ 常見錯誤！conform 才配 to（conform to），comply 絕不配 to。",
          "B. with — ✅ 正解！固定搭配 comply with + 規定/法律/準則（＝ abide by / conform to）。",
          "C. for — ❌ 不搭 comply。",
          "D. at — ❌ 不搭 comply。"
        ],
        vocabNotes: [
          { w: "comply with", pos: "v. + prep.", grammar: "名詞片語為 in compliance with（符合…）", zh: "遵守、符合" },
          { w: "remotely", pos: "adv.", grammar: "work remotely（遠距工作 ＝ work from home）", zh: "遠距地" }
        ],
        trapAlert: "⚠️ 介系詞死背鐵三角：comply WITH ＝ conform TO ＝ abide BY（全都是「遵守」！）"
      },
      {
        id: "yt42-10",
        type: "reading",
        label: "📄 閱讀實戰（尚老師多篇閱讀定位法）· Q10",
        passageTitle: "商務雙訊 · Q4 Sales Projections & Incentive Program",
        passage: "<b>[Memo 1 — Oct 10]</b><br>To: All Sales Representatives<br>Thanks to strong Q3 performance, our Q4 sales projections look highly promising. To maintain momentum, management is introducing a year-end incentive program: any representative who exceeds their quarterly target by 15% will receive a complimentary three-day resort package.<br><br><b>[Email — Nov 18]</b><br>Hi David, I just checked the latest figures—you are already at 118% of your Q4 target! Please contact HR by December 5 to select your preferred travel dates for next spring.",
        q: "What is indicated about David?",
        opts: [
          "A. He works in the human resources department.",
          "B. He has qualified for the complimentary resort package.",
          "C. He missed his third-quarter sales target.",
          "D. He will relocate to a new branch next spring."
        ],
        ans: 1,
        optionDetails: [
          "A. 他在人資部工作 — ❌ 信件叫他聯繫 HR，可見他是業務員而非人資。",
          "B. 他已符合免費度假行程資格 — ✅ 正解！跨篇整合：Memo 1 規定超越目標 15%（即達 115%）即可獲獎，Email 指出 David 已達 118%！",
          "C. 他沒達標第三季業績 — ❌ 原文說 Q3 表現強勁（strong Q3 performance）。",
          "D. 他明年春天要調職 — ❌ 原文是指明年春天去度假旅遊（travel dates）。"
        ],
        vocabNotes: [
          { w: "projection", pos: "n.", grammar: "sales projections（銷售預測 ＝ forecast）", zh: "預測、預估" },
          { w: "incentive", pos: "n.", grammar: "incentive program（獎勵計畫）", zh: "激勵措施、獎金誘因" },
          { w: "exceed", pos: "v.", grammar: "exceed a target / budget（超越目標／預算）", zh: "超過、超越" }
        ],
        trapAlert: "⚠️ 尚老師多篇閱讀核心心法：跨篇題一定會把「第一篇的門檻數字（15%）」跟「第二篇的實際數字（118%）」配對，先看題目再對照兩篇數字就能秒解！"
      }
    ]
  },
  {
    id: "xuan-vocab-set",
    title: "實戰第 3 回（旋元佑文法＆多益必備單字大全核心特訓）· 8 題",
    date: "2026-12-08",
    sourceNote: "整合你雲端《旋元佑文法／文法解題／英文字匯》核心句型觀念（五大句型補語、簡化子句、名詞子句）與《粉絲專屬-多益必備單字大全》高頻字彙與 40 組同義詞！",
    driveLink: "",
    questions: [
      {
        id: "xv-01",
        type: "grammar",
        label: "📖 旋元佑核心（五大句型與受詞補語）· Q1",
        q: "The board of directors found the external auditor's report extremely _______.",
        opts: [
          "A. inform",
          "B. information",
          "C. informative",
          "D. informatively"
        ],
        ans: 2,
        optionDetails: [
          "A. inform — ❌ 動詞原形，無法當受詞補語修飾名詞 report。",
          "B. information — ❌ 名詞，不能被副詞 extremely 修飾。",
          "C. informative — ✅ 正解！S + V (found) + O (report) + OC (形容詞補語 informative)，意為「覺得這份報告極具資訊價值」。",
          "D. informatively — ❌ 副詞不能當作受詞補語說明 report 的特質。"
        ],
        vocabNotes: [
          { w: "find / consider / keep / make + O + Adj", pos: "第五大句型 S+V+O+OC", grammar: "旋元佑文法核心：這些動詞後面常接「受詞＋形容詞補語」，千萬別選成副詞 -ly！", zh: "覺得／認為／保持／使…處於某狀態" },
          { w: "informative", pos: "adj.", grammar: "動詞 inform + -ative（富含資訊的）", zh: "有幫助的、內容豐富的" }
        ],
        trapAlert: "⚠️ 多益 Part 5 超愛考 S + V + O + OC！看到 find / consider / make / keep + 名詞 + 空格，90% 填「形容詞」不是副詞！"
      },
      {
        id: "xv-02",
        type: "grammar",
        label: "📖 旋元佑核心（名詞子句 what vs that）· Q2",
        q: "_______ the committee decides at tomorrow's meeting will determine our annual hiring budget.",
        opts: [
          "A. That",
          "B. What",
          "C. Which",
          "D. Who"
        ],
        ans: 1,
        optionDetails: [
          "A. That — ❌ that 引導名詞子句時，子句內必須結構完整（不缺主詞或受詞）；但 decides 缺少受詞！",
          "B. What — ✅ 正解！what ＝ the thing that，同時當作 decides 的受詞與整個主詞子句的引導詞，意為「委員會明天決定的事情」。",
          "C. Which — ❌ 表「哪一個（有限範圍選擇）」，語意不符。",
          "D. Who — ❌ 指人，無法當 decides 的決定事項。"
        ],
        vocabNotes: [
          { w: "What + S + V（缺受詞）", pos: "名詞子句", grammar: "整串當單數主詞，後面配單數動詞（will determine / is）", zh: "…的事情" },
          { w: "determine", pos: "v.", grammar: "determine + N / whether 子句", zh: "決定、確定" }
        ],
        trapAlert: "⚠️ 旋元佑秒判口訣：看名詞子句裡「有沒有缺名詞」！完整不缺 → 選 that；缺主詞或受詞 → 選 what！"
      },
      {
        id: "xv-03",
        type: "grammar",
        label: "📖 單字大全必考（財務／貿易高頻字）· Q3",
        q: "Non-profit educational organizations are _______ from paying local property taxes.",
        opts: [
          "A. adjourned",
          "B. endorsed",
          "C. exempt",
          "D. gross"
        ],
        ans: 2,
        optionDetails: [
          "A. adjourned — ❌ 動詞 adjourn（休會、延期），多搭配會議（adjourn the meeting）。",
          "B. endorsed — ❌ 動詞 endorse（贊同、背書、代言），語意不合。",
          "C. exempt — ✅ 正解！固定片語 be exempt from + N/V-ing（免除…、豁免…），多益財務稅務超高頻！",
          "D. gross — ❌ 形容詞「總共的、毛利的」（如 gross income 總收入）。"
        ],
        vocabNotes: [
          { w: "exempt", pos: "adj. / v.", grammar: "固定搭配：be exempt from + N/V-ing；名詞 exemption（豁免）", zh: "免除的、豁免的" },
          { w: "adjourn", pos: "v.", grammar: "會議結束休會：The meeting was adjourned at 5 PM.", zh: "休會、暫時延期" },
          { w: "endorse", pos: "v.", grammar: "endorse a proposal / product（支持提案／代言產品）", zh: "贊同、背書、代言" }
        ],
        trapAlert: "⚠️ 來自《多益必備單字大全》財務必背群：deficit（赤字）、depreciation（折舊/貶值）、tariff（關稅）、exempt from（免除）！"
      },
      {
        id: "xv-04",
        type: "grammar",
        label: "📖 單字大全必考（40 組高頻同義詞）· Q4",
        q: "Every employee undergoes an annual performance _______ to discuss career goals and salary adjustments.",
        opts: [
          "A. appraisal",
          "B. corridor",
          "C. pastime",
          "D. tariff"
        ],
        ans: 0,
        optionDetails: [
          "A. appraisal — ✅ 正解！performance appraisal ＝ evaluation / assessment（績效評估、考核），人事管理超高頻！",
          "B. corridor — ❌ 走廊（＝ hallway），語意不合。",
          "C. pastime — ❌ 消遣、嗜好（＝ hobby），語意不合。",
          "D. tariff — ❌ 關稅（貿易用語），語意不合。"
        ],
        vocabNotes: [
          { w: "appraisal", pos: "n.", grammar: "同義字組：appraisal ＝ assessment ＝ evaluation", zh: "評估、績效考核、估價" },
          { w: "undergo", pos: "v.", grammar: "後接手術、訓練、維修、考核（undergo training/maintenance）", zh: "經歷、接受" }
        ],
        trapAlert: "⚠️ 《多益必備單字大全》必背 40 組同義詞：appraisal＝evaluation、brochure＝pamphlet＝booklet、correspondence＝communication、remuneration＝reward/pay！"
      },
      {
        id: "xv-05",
        type: "grammar",
        label: "📖 旋元佑核心（簡化子句：介系詞＋V-ing）· Q5",
        q: "Before _______ any binding contract, the legal team must verify all liability clauses.",
        opts: [
          "A. sign",
          "B. signed",
          "C. signing",
          "D. signature"
        ],
        ans: 2,
        optionDetails: [
          "A. sign — ❌ 介系詞/連接詞簡化後不可直接接原形動詞。",
          "B. signed — ❌ 後方有名詞受詞 any binding contract，表主動動作不可用被動 signed。",
          "C. signing — ✅ 正解！原句 Before the legal team signs any binding contract，前後主詞相同省略主詞，主動動作改為 V-ing！",
          "D. signature — ❌ 名詞「簽名」後面不能直接接受詞 contract。"
        ],
        vocabNotes: [
          { w: "liability", pos: "n.", grammar: "法律／保險高頻字（同義詞：responsibility）", zh: "法律責任、負債" },
          { w: "binding", pos: "adj.", grammar: "a legally binding contract（具法律約束力的合約）", zh: "有約束力的" }
        ],
        trapAlert: "⚠️ 看到 Before / After / Upon + 空格 + 名詞受詞 → 主動直接選 V-ing！"
      },
      {
        id: "xv-06",
        type: "grammar",
        label: "📖 單字大全必考（會議與協商高頻字）· Q6",
        q: "After hours of negotiation, both sides finally reached a mutually acceptable _______.",
        opts: [
          "A. settlement",
          "B. novice",
          "C. stapler",
          "D. odor"
        ],
        ans: 0,
        optionDetails: [
          "A. settlement — ✅ 正解！reach a settlement（達成和解／協議），為商務談判與會議高頻字。",
          "B. novice — ❌ 新手、初學者，語意不合。",
          "C. stapler — ❌ 釘書機（辦公室文具）。",
          "D. odor — ❌ 氣味（＝ smell）。"
        ],
        vocabNotes: [
          { w: "settlement", pos: "n.", grammar: "動詞 settle（解決、結清帳款）；reach a settlement（達成協議）", zh: "協議、和解、結算" },
          { w: "mutually", pos: "adv.", grammar: "mutually beneficial / acceptable（互惠的／雙方皆可接受的）", zh: "互相地、共同地" }
        ],
        trapAlert: "⚠️ 會議談判必背字群：amendment（修正案）、concede（讓步）、dispute（糾紛）、reconcile（調解）、settlement（協議）。"
      },
      {
        id: "xv-07",
        type: "grammar",
        label: "📖 單字大全必考（商務通信與文件）· Q7",
        q: "Please keep all written _______ with the supplier in the project folder for future reference.",
        opts: [
          "A. correspondence",
          "B. intermission",
          "C. exemption",
          "D. buyout"
        ],
        ans: 0,
        optionDetails: [
          "A. correspondence — ✅ 正解！不可數名詞，指「書信往來、電子郵件通信紀錄」（同義詞 communication）。",
          "B. intermission — ❌ 中場休息時間（＝ pause / break）。",
          "C. exemption — ❌ 豁免、免除。",
          "D. buyout — ❌ 收購企業（＝ takeover）。"
        ],
        vocabNotes: [
          { w: "correspondence", pos: "n. (不可數)", grammar: "不可加 s！常搭配 written / email correspondence", zh: "通信、書信往來" },
          { w: "for future reference", pos: "phr.", grammar: "商用信件結尾超高頻片語", zh: "以供日後參考" }
        ],
        trapAlert: "⚠️ 不可數名詞必背提醒：correspondence（通信）、merchandise（商品）、equipment（設備）、luggage（行李）都不可加 s！"
      },
      {
        id: "xv-08",
        type: "reading",
        label: "📄 閱讀實戰（企業併購與人事公告）· Q8",
        passageTitle: "新聞稿 · Corporate Merger & Remuneration Update",
        passage: "<b>Apex Logistics</b> announced today that it has completed the buyout of Harbor Freight Solutions. The merger will integrate both companies' regional warehouses and expand long-range shipping routes across Southeast Asia.<br><br>Management emphasized that no staff layoffs are planned. All current employees will retain their permanent contracts, and an updated pamphlet outlining enhanced pension and remuneration benefits will be distributed next Monday.",
        q: "What will employees receive next Monday?",
        opts: [
          "A. A new warehouse access badge",
          "B. A booklet explaining improved pay and pension benefits",
          "C. Notice of temporary staff layoffs",
          "D. An invitation to a trade tariff seminar"
        ],
        ans: 1,
        optionDetails: [
          "A. 新倉庫門禁卡 — ❌ 原文未提及門禁卡。",
          "B. 說明更優渥薪資與退休金福利的小冊子 — ✅ 正解！原文 pamphlet（小冊子）對應 booklet；enhanced pension and remuneration benefits 對應 improved pay and pension benefits！",
          "C. 暫時裁員通知 — ❌ 原文強調 no staff layoffs are planned（無裁員計畫）。",
          "D. 關稅研討會邀請 — ❌ 原文未提及。"
        ],
        vocabNotes: [
          { w: "buyout / merger", pos: "n.", grammar: "buyout ＝ takeover（收購）；merger（合併）", zh: "收購／合併" },
          { w: "remuneration", pos: "n. (不可數)", grammar: "正式商業字，同義詞 reward / compensation / pay", zh: "報酬、酬勞、薪資" },
          { w: "pamphlet", pos: "n.", grammar: "同義字組：pamphlet ＝ brochure ＝ booklet", zh: "小冊子、宣傳單" }
        ],
        trapAlert: "⚠️ 多益閱讀同義替換示範：pamphlet → booklet；enhanced → improved；remuneration → pay！"
      }
    ]
  },
  {
    id: "photos-1120-1205-set",
    title: "實戰第 4 回（11/20–12/05 課堂 185 張照片重點擬真考題）· 8 題",
    date: "2026-12-08",
    sourceNote: "整合你雲端《2027電腦整理/.../文字照片》185 張課堂照片核心考點：11/21 廣告簽核對話、11/27 必接 to V 與動詞+人+to V 總表、12/05 進階被動語態（have sth done / need + V-ing）所編寫的原創擬真題！",
    driveLink: "",
    questions: [
      {
        id: "ph-01",
        type: "listening",
        label: "🎧 聽力實戰（11/21 廣告活動簽核對話）· Q1",
        audioSrc: "",
        audioScript: "W1: Have you heard back from our creative director about next quarter's print and TV ad campaign?\nW2: Not yet, and it's starting to hold up production. We really can't sign off on the final layout until she approves the budget.\nW1: Let me give her a call right now. The last thing we need is another round of last-minute revisions.",
        audioZh: "女1：你有收到創意總監關於下一季平面與電視廣告活動的回覆嗎？\n女2：還沒，這已經開始拖延製作進度了。在她核准預算前，我們真的無法簽核最終版面。\n女1：我現在馬上打給她。我們現在最不需要的就是再來一輪臨時大改稿。",
        q: "What does the first woman offer to do?",
        opts: [
          "A. Redesign the television commercial",
          "B. Contact the creative director by phone",
          "C. Approve the advertising budget herself",
          "D. Cancel the print advertisement"
        ],
        ans: 1,
        optionDetails: [
          "A. 重新設計電視廣告 — ❌ 原文兩人都不希望再改稿。",
          "B. 打電話聯繫創意總監 — ✅ 正解！原文 Let me give her a call right now 對應 contact her by phone。",
          "C. 自己核准廣告預算 — ❌ 她們必須等創意總監核准才能簽核（sign off on）。",
          "D. 取消平面廣告 — ❌ 原文未提及取消。"
        ],
        vocabNotes: [
          { w: "sign off on", pos: "phr.", grammar: "商業審核超高頻片語（＝ formally approve）", zh: "簽核、正式批准" },
          { w: "the last thing we need", pos: "慣用語", grammar: "多益聽力 Part 3 語氣題必考：最不想發生的事！", zh: "我們最不需要／最怕發生的事" },
          { w: "hold up", pos: "phr.", grammar: "hold up production / traffic（拖延進度／堵住交通）", zh: "延誤、阻礙" }
        ],
        trapAlert: "⚠️ 聽力慣用語陷阱：The last thing we need is... 不是「我們最後需要的東西」，而是「我們最不需要（最怕遇到）的事」！"
      },
      {
        id: "ph-02",
        type: "grammar",
        label: "📖 文法實戰（11/27 講義 · 動詞 + 人 + to V）· Q2",
        q: "The safety inspector urged all factory supervisors _______ the emergency exits before the audit.",
        opts: [
          "A. inspect",
          "B. inspecting",
          "C. to inspect",
          "D. inspected"
        ],
        ans: 2,
        optionDetails: [
          "A. inspect — ❌ urge 不是使役動詞（make/let/have），後面不可接原形動詞。",
          "B. inspecting — ❌ urge + 人 後面不接 V-ing。",
          "C. to inspect — ✅ 正解！11/27 講義核心表：urge / persuade / remind / require / advise / forbid + 人 + to V！",
          "D. inspected — ❌ 主動檢查動作，不選過去分詞。"
        ],
        vocabNotes: [
          { w: "urge + 人 + to V", pos: "v. 句型", grammar: "同類必背：persuade（說服）、encourage（鼓勵）、forbid（禁止）、warn（警告）+ 人 + to V", zh: "敦促、力勸某人做某事" }
        ],
        trapAlert: "⚠️ 對應你 11/27 拍攝的 Chart 14-10 文法表：凡是「叫／勸／提醒／要求／禁止」某人去做某事，結構一律是「動詞 + 人 + to V」！"
      },
      {
        id: "ph-03",
        type: "grammar",
        label: "📖 文法實戰（11/27 講義 · 必接 to V 進階動詞）· Q3",
        q: "Despite the tight schedule, the engineering team managed _______ the prototype ahead of the deadline.",
        opts: [
          "A. complete",
          "B. completing",
          "C. to complete",
          "D. completed"
        ],
        ans: 2,
        optionDetails: [
          "A. complete — ❌ manage 後面不可直接接原形動詞。",
          "B. completing — ❌ manage 屬於必接不定詞 to V 的動詞。",
          "C. to complete — ✅ 正解！manage to V 意為「設法成功做到…」，為多益必考不定詞動詞。",
          "D. completed — ❌ 語法結構不合。"
        ],
        vocabNotes: [
          { w: "manage to V", pos: "v. + to V", grammar: "同表必背：consent to V（同意）、deserve to V（值得）、hesitate to V（猶豫）、struggle to V（努力掙扎）", zh: "設法做到、成功完成" },
          { w: "ahead of the deadline", pos: "phr.", grammar: "ahead of schedule（進度超前）", zh: "在截止期限之前" }
        ],
        trapAlert: "⚠️ 易混淆：manage + N（管理公司/團隊）；manage + to V（設法完成某件困難的事）！"
      },
      {
        id: "ph-04",
        type: "grammar",
        label: "📖 文法實戰（12/05 講義 · 使役被動 have sth done）· Q4",
        q: "Before the visiting executives arrive, we should have the main conference room _______.",
        opts: [
          "A. refurbish",
          "B. refurbishing",
          "C. refurbished",
          "D. to refurbish"
        ],
        ans: 2,
        optionDetails: [
          "A. refurbish — ❌ 會議室是「物品」，無法自己翻修，不能用主動原形。",
          "B. refurbishing — ❌ 會議室是被翻修的受詞，不用主動 -ing。",
          "C. refurbished — ✅ 正解！12/05 被動講義核心：have + 物品 + p.p.（請別人把某物弄好，如 have my suit cleaned / have the office painted）！",
          "D. to refurbish — ❌ 使役動詞 have 後方不接 to V。"
        ],
        vocabNotes: [
          { w: "have + 物 + p.p.", pos: "使役被動句型", grammar: "委託專業人士服務必用：have the car repaired / have the office refurbished", zh: "請人把…處理好" },
          { w: "refurbish", pos: "v.", grammar: "多益不動產／辦公室高頻字（＝ renovate 翻修）", zh: "翻新、重新裝修" }
        ],
        trapAlert: "⚠️ 12/05 講義超重點區分：have + 人 + 原形 V（叫人做）；have + 物 + p.p.（請人把物處理好）！"
      },
      {
        id: "ph-05",
        type: "grammar",
        label: "📖 文法實戰（12/05 講義 · need + V-ing 表被動）· Q5",
        q: "The air-conditioning system on the fourth floor is making strange noises and urgently needs _______.",
        opts: [
          "A. inspect",
          "B. inspecting",
          "C. inspected",
          "D. to inspect"
        ],
        ans: 1,
        optionDetails: [
          "A. inspect — ❌ 動詞 needs 後不可直接接原形。",
          "B. inspecting — ✅ 正解！12/05 講義特考句型：物 + need + V-ing ＝ 物 + need + to be p.p.（例：This office needs painting ＝ needs to be painted）！",
          "C. inspected — ❌ 缺少 to be，不可寫 needs inspected。",
          "D. to inspect — ❌ 主詞是空調系統（物品），若用不定詞必須寫被動 to be inspected。"
        ],
        vocabNotes: [
          { w: "物 + need + V-ing", pos: "特殊被動語法", grammar: "主詞為物品時，need + V-ing 本身就帶有被動意義（＝ need to be p.p.）", zh: "某物需要被…" },
          { w: "urgently", pos: "adv.", grammar: "形容詞 urgent（緊急的）", zh: "緊急地、迫切地" }
        ],
        trapAlert: "⚠️ 看到「物品 + needs + 空格」，只有兩種正確寫法：① needs + V-ing（如 needs cleaning/painting）或 ② needs to be + p.p.！"
      },
      {
        id: "ph-06",
        type: "grammar",
        label: "📖 文法實戰（12/05 講義 · 助動詞被動＆過去完成被動）· Q6",
        q: "Production at the northern plant should not _______ by the temporary supply delay.",
        opts: [
          "A. disrupt",
          "B. be disrupting",
          "C. be disrupted",
          "D. have disrupted"
        ],
        ans: 2,
        optionDetails: [
          "A. disrupt — ❌ 主動原形；後方有 by the temporary supply delay，明顯為被動。",
          "B. be disrupting — ❌ 主動進行式，語態錯誤。",
          "C. be disrupted — ✅ 正解！助動詞 should not + be + p.p.（不應該被干擾／中斷）。",
          "D. have disrupted — ❌ 主動完成式，語態錯誤。"
        ],
        vocabNotes: [
          { w: "disrupt", pos: "v.", grammar: "disruption (n. 中斷、混亂)；常搭交通、生產線、行程", zh: "中斷、干擾、打亂" },
          { w: "plant", pos: "n.", grammar: "商務文章常指「工廠」（northern plant 北部廠區）", zh: "工廠；植物" }
        ],
        trapAlert: "⚠️ 12/05 講義提醒：只有及物動詞才有被動語態；看到空格後有 by + 行為者，立刻鎖定 be + p.p.！"
      },
      {
        id: "ph-07",
        type: "grammar",
        label: "📖 文法實戰（12/05 講義 · 被動解僱＆違規字彙）· Q7",
        q: "Two senior contractors were _______ last month for breaching the company's confidentiality rules.",
        opts: [
          "A. dismissed",
          "B. dismissing",
          "C. dismiss",
          "D. dismissal"
        ],
        ans: 0,
        optionDetails: [
          "A. dismissed — ✅ 正解！were + p.p. 表過去簡單式被動「被解僱」（for + V-ing 表原因）。",
          "B. dismissing — ❌ 主動進行式，承包商是「被解僱」而非解僱別人。",
          "C. dismiss — ❌ be 動詞後不可接原形動詞。",
          "D. dismissal — ❌ 名詞，不能接在主詞 Two contractors + were 後。"
        ],
        vocabNotes: [
          { w: "breach", pos: "v. / n.", grammar: "法律與合約超高頻字：breach a contract / company rules（違約／違規）", zh: "違反、破壞（規定/合約）" },
          { w: "confidentiality", pos: "n.", grammar: "形容詞 confidential（機密的）", zh: "保密性、機密" }
        ],
        trapAlert: "⚠️ 字根複習：dismiss ＝ dis(走) + miss(送) → 解僱／駁回；breach ＝ violate（違反規定）！"
      },
      {
        id: "ph-08",
        type: "reading",
        label: "📄 閱讀實戰（辦公室翻修與搬遷通知）· Q8",
        passageTitle: "內部公告 · Office Refurbishment Schedule",
        passage: "<b>MEMO: Third-Floor Office Refurbishment</b><br>Starting next Monday, our third-floor offices are being refurbished to install energy-efficient lighting and new acoustic panels. Because Room 304 needs repainting and new carpeting, all weekly team meetings normally held there have been relocated to Conference Room B on the second floor.<br><br>Employees are reminded to have their personal files stored in locked cabinets by Friday at 4:00 PM. Expense claims related to temporary coworking passes must be submitted to Finance before the end of the month.",
        q: "Why have weekly meetings been moved to the second floor?",
        opts: [
          "A. The third-floor elevator is out of order.",
          "B. Room 304 is scheduled for painting and carpet replacement.",
          "C. Conference Room B has more locked cabinets.",
          "D. The finance department requested a larger venue."
        ],
        ans: 1,
        optionDetails: [
          "A. 三樓電梯故障 — ❌ 原文未提及電梯故障。",
          "B. 304 室預定重新粉刷與更換地毯 — ✅ 正解！原文 Because Room 304 needs repainting and new carpeting，直接對應！",
          "C. B 會議室有更多上鎖櫃子 — ❌ 上鎖櫃子是提醒員工收個人檔案用的。",
          "D. 財務部要求更大場地 — ❌ 財務部僅負責受理共同工作空間的報帳單。"
        ],
        vocabNotes: [
          { w: "relocate", pos: "v.", grammar: "relocate A to B（將 A 搬遷／移至 B）；名詞 relocation", zh: "搬遷、遷移" },
          { w: "acoustic panel", pos: "n.", grammar: "辨別：這裡指隔音板；若為 review panel 則指審查小組！", zh: "隔音板" }
        ],
        trapAlert: "⚠️ 一題複習三個 12/05 文法亮點：are being refurbished（現在進行被動）、needs repainting（物 + need + V-ing 表被動）、have their files stored（have + 物 + p.p.）！"
      }
    ]
  },
  {
    id: "toeic-f-master",
    title: "實戰第 5 回（多益 F 班 F-1～F-12 全冊核心總複習）· 8 題",
    date: "2026-12-08",
    sourceNote: "完整整合你家教班二期《多益 F 上課講義與 12 堂筆記》核心考點（保固、分期付款、be dedicated to、those who、in sb's best interest、on behalf of、退款日推算）編寫的 100% 原創擬真考題！",
    driveLink: "https://drive.google.com/drive/folders/1hskyqlrF4saKUReOYj0_xohPy6Zjp7ZT",
    questions: [
      {
        id: "tf-01",
        type: "listening",
        label: "🎧 多益 F 聽力重點（商務設施與接管帳務）· Q1",
        audioSrc: "",
        audioScript: "M: Hi, Claire. As you know, Jason is leaving the company this Friday to pursue a graduate business degree.\nW: Yes, I heard. Who is going to take over his client accounts once he leaves?\nM: The management team would like you to handle them. Jason is in his office right now if you want to go over the files with him.",
        audioZh: "男：嗨 Claire，妳知道 Jason 這週五要離職去攻讀商學研究所學位吧。\n女：對，我聽說了。他離開後誰要接管他的客戶帳務？\n男：管理階層希望由妳負責處理。Jason 現在人在辦公室，妳如果想跟他一起檢閱檔案可以過去。",
        q: "What does the man ask the woman to do?",
        opts: [
          "A. Apply for a business degree program",
          "B. Take responsibility for a colleague's client accounts",
          "C. Schedule a farewell luncheon on Friday",
          "D. Conduct interviews for a new account manager"
        ],
        ans: 1,
        optionDetails: [
          "A. 申請商學學位課程 — ❌ 要去唸書的是 Jason，不是女生。",
          "B. 接手同事的客戶帳務 — ✅ 正解！原文 take over his client accounts / handle them 對應 take responsibility for。",
          "C. 安排週五歡送午宴 — ❌ 原文未提及歡送會。",
          "D. 面試新任客戶經理 — ❌ 原文未提及招募面試。"
        ],
        vocabNotes: [
          { w: "pursue a degree", pos: "phr.", grammar: "degree 一字多義：1. 學位 2. 程度 3. 溫度", zh: "攻讀學位" },
          { w: "go over", pos: "phr.", grammar: "尚老師必考同義組：go over ＝ look over ＝ review（檢閱）", zh: "仔細檢閱、檢查" }
        ],
        trapAlert: "⚠️ 多益 F 必考一字多義：review 忘掉「複習」，多益幾乎都考「1. 檢閱（go over） 2. 評論（comment）」！"
      },
      {
        id: "tf-02",
        type: "grammar",
        label: "📖 多益 F 文法重點（be dedicated to + V-ing）· Q2",
        q: "Through its dedicated portal, the supplier is committed to _______ faster order tracking for retail partners.",
        opts: [
          "A. provide",
          "B. providing",
          "C. provided",
          "D. provision"
        ],
        ans: 1,
        optionDetails: [
          "A. provide — ❌ be committed to / be dedicated to 的 to 是介系詞，不能接原形動詞！",
          "B. providing — ✅ 正解！介系詞 to 後面必接動名詞 V-ing，且後方有名詞受詞 faster order tracking。",
          "C. provided — ❌ 過去分詞無法帶受詞。",
          "D. provision — ❌ 名詞後面不能直接接名詞受詞 faster order tracking（缺 of）。"
        ],
        vocabNotes: [
          { w: "dedicated", pos: "adj.", grammar: "① dedicated website/portal（專用網站）② be dedicated/committed to + V-ing（致力於）", zh: "專用的；致力於…" }
        ],
        trapAlert: "⚠️ 多益 F 第 4 堂重點：介系詞 to + V-ing 三天王：look forward to / be dedicated to / be committed to！"
      },
      {
        id: "tf-03",
        type: "grammar",
        label: "📖 多益 F 文法重點（installment vs installation）· Q3",
        q: "Customers who prefer not to pay the full amount upfront may join our interest-free monthly _______ plan.",
        opts: [
          "A. installation",
          "B. installment",
          "C. installer",
          "D. installed"
        ],
        ans: 1,
        optionDetails: [
          "A. installation — ❌ 「安裝、架設」（＝ set up），最常見的視覺陷阱！",
          "B. installment — ✅ 正解！installment plan ＝「分期付款方案」，搭配 interest-free（無息）最自然！",
          "C. installer — ❌ 安裝人員／安裝程式。",
          "D. installed — ❌ 過去分詞，語意與詞性不合。"
        ],
        vocabNotes: [
          { w: "installment", pos: "n.", grammar: "monthly installment plan（每月分期付款計畫）", zh: "分期付款" },
          { w: "interest-free", pos: "adj.", grammar: "interest 一字多義：1. 利息 2. 利益 3. 興趣", zh: "免利息的" }
        ],
        trapAlert: "⚠️ 多益 F 第 6 堂超愛考易混淆：install / installation（安裝）vs installment（分期付款）！"
      },
      {
        id: "tf-04",
        type: "grammar",
        label: "📖 多益 F 文法重點（those who 關代結構）· Q4",
        q: "To express our gratitude, _______ who complete the anonymous customer survey will receive an exclusive coupon.",
        opts: [
          "A. their",
          "B. theirs",
          "C. those",
          "D. that"
        ],
        ans: 2,
        optionDetails: [
          "A. their — ❌ 所有格後面必須接名詞，不能直接接 who。",
          "B. theirs — ❌ 所有格代名詞（＝ their + N），不指人。",
          "C. those — ✅ 正解！those who + 複數動詞 ＝「凡是…的人（those people who...）」，多益 Part 5/6 超高頻！",
          "D. that — ❌ 單數指示代名詞，不搭配複數動詞 complete。"
        ],
        vocabNotes: [
          { w: "those who", pos: "代名詞結構", grammar: "固定指「凡是…的人」，後方動詞用複數", zh: "凡是…的人" },
          { w: "exclusive", pos: "adj.", grammar: "exclusive offer / coupon（獨家專屬優惠）", zh: "獨家的、專屬的" }
        ],
        trapAlert: "⚠️ 多益 F 第 11 堂必考：看到空格後面緊接 who + 複數動詞，直接秒選 those！"
      },
      {
        id: "tf-05",
        type: "grammar",
        label: "📖 多益 F 文法重點（動詞與介系詞：assess vs access）· Q5",
        q: "A $20 administrative fee will be _______ for any reservation changes requested fewer than 24 hours in advance.",
        opts: [
          "A. accessed",
          "B. assessed",
          "C. assisted",
          "D. assembled"
        ],
        ans: 1,
        optionDetails: [
          "A. accessed — ❌ access 是「進入、存取（資料/房間）」，不搭配費用。",
          "B. assessed — ✅ 正解！assess 除了「評估」，在租車／帳單語境必考「課徵、收取（費用）」（A fee will be assessed）。",
          "C. assisted — ❌ assist 是「協助」。",
          "D. assembled — ❌ assemble 是「組裝（設備）」。"
        ],
        vocabNotes: [
          { w: "assess", pos: "v.", grammar: "① 評估、估價 ② 課徵／收取費用（assess a fee）", zh: "評估；課徵（費用）" },
          { w: "in advance", pos: "phr.", grammar: "24 hours in advance（提前 24 小時）", zh: "提前、事先" }
        ],
        trapAlert: "⚠️ 多益 F 第 12 堂陷阱：雙 s 的 assess（評估／收費）vs 雙 c 的 access（進入／存取）！"
      },
      {
        id: "tf-06",
        type: "grammar",
        label: "📖 多益 F 文法重點（on behalf of / represent）· Q6",
        q: "Because Ms. Lin is traveling for work, her deputy will attend the awards banquet _______ her.",
        opts: [
          "A. in spite of",
          "B. on behalf of",
          "C. instead",
          "D. regardless"
        ],
        ans: 1,
        optionDetails: [
          "A. in spite of — ❌ 「儘管」，語意不合。",
          "B. on behalf of — ✅ 正解！意為「代表某人（＝ representing）」，為多益職場代理出席必考片語！",
          "C. instead — ❌ 副詞，後面不能直接接受詞 her（須加 of）。",
          "D. regardless — ❌ 副詞，缺 of 無法接受詞 her。"
        ],
        vocabNotes: [
          { w: "on behalf of", pos: "prep. 片語", grammar: "同義動詞：represent（代表）", zh: "代表…" },
          { w: "banquet", pos: "n.", grammar: "awards banquet（頒獎晚宴）", zh: "宴會、晚宴" }
        ],
        trapAlert: "⚠️ 多益 F 第 11 堂同義必背：on behalf of ＝ represent（代表）；in one's best interest（為了某人的最大利益）。"
      },
      {
        id: "tf-07",
        type: "grammar",
        label: "📖 多益 F 文法重點（outperform 與時間子句）· Q7",
        q: "Once the regional warehouse _______ its automated sorting system, delivery times will drop significantly.",
        opts: [
          "A. will install",
          "B. installs",
          "C. installing",
          "D. installed"
        ],
        ans: 1,
        optionDetails: [
          "A. will install — ❌ Once（一旦）引導時間副詞子句，絕不可用未來式 will！",
          "B. installs — ✅ 正解！時間子句用「現在簡單式代替未來式」，主詞 warehouse 為單數故選 installs。",
          "C. installing — ❌ 缺少助動詞，無法當子句動詞。",
          "D. installed — ❌ 過去式與主句未來式 will drop 不符。"
        ],
        vocabNotes: [
          { w: "once", pos: "conj.", grammar: "引導時間子句（一旦…），必須以現在式代替未來式", zh: "一旦…" }
        ],
        trapAlert: "⚠️ 時間／條件子句 6 大關鍵字：when / before / after / until / as soon as / once → 後面用現在式代未來式！"
      },
      {
        id: "tf-08",
        type: "reading",
        label: "📄 多益 F 閱讀重點（退款時間與捐款表揚推論）· Q8",
        passageTitle: "租車退款規定 · Vehicle Rental Refund Policy",
        passage: "<b>MetroDrive Rentals — Modification &amp; Refund Policy</b><br>If you shorten the length of your reservation or switch to a lower-priced vehicle category, you will be refunded the price difference immediately <b>upon returning the vehicle</b>. Please note that modifications made less than 24 hours prior to pickup are subject to a $20 processing fee.<br><br><b>Booking Summary — Mr. Huang</b><br>• Original Pickup: May 14 | Revised Return Date: May 18 (shortened from May 20)",
        q: "When will Mr. Huang receive his refund for shortening the rental period?",
        opts: [
          "A. On May 14",
          "B. On May 18",
          "C. On May 20",
          "D. Within 24 hours of May 20"
        ],
        ans: 1,
        optionDetails: [
          "A. 5 月 14 日 — ❌ 這是取車日（Pickup），不是還車日。",
          "B. 5 月 18 日 — ✅ 正解！原文說「在還車時立刻退差額（upon returning the vehicle）」，而黃先生修改後的還車日是 May 18！",
          "C. 5 月 20 日 — ❌ 這是「原本」的還車日，已經縮短改掉了（陷阱！）。",
          "D. 5 月 20 日後 24 小時內 — ❌ 24 小時是取車前變更手續費的規定，張冠李戴。"
        ],
        vocabNotes: [
          { w: "upon + V-ing / N", pos: "prep.", grammar: "＝ on + V-ing/N（一…就…），正式文件超高頻", zh: "一…就…、在…之時" },
          { w: "be subject to", pos: "phr.", grammar: "be subject to a fee / change（須支付費用／可能變動）", zh: "受…約束、須繳交…" }
        ],
        trapAlert: "⚠️ 多益 F 第 12 堂經典陷阱：看到 immediately（立刻）別誤以為是「更改當天」，要看後面的 upon returning the vehicle（還車當下）！"
      }
    ]
  },
  {
    id: "toeic-g-master",
    title: "實戰第 6 回（多益 G 班 G-1～G-12 全冊核心總複習）· 8 題",
    date: "2026-12-08",
    sourceNote: "完整整合你家教班三期《多益 G 上課講義 G-4 / G-10 等核心考點》（Under the guidance of、in the event of、Until 現在完成式、so that、retire 停用、whose、remainder、feasibility）編寫的原創擬真考題！",
    driveLink: "https://drive.google.com/drive/folders/1RNMMdN7wBGBqpBA0Zjv17a13L1Mz4SHV",
    questions: [
      {
        id: "tg-01",
        type: "grammar",
        label: "📖 多益 G 文法重點（Under the guidance of）· Q1",
        q: "_______ the guidance of an experienced project lead, the junior engineers completed the migration ahead of schedule.",
        opts: [
          "A. Under",
          "B. Along",
          "C. Toward",
          "D. Among"
        ],
        ans: 0,
        optionDetails: [
          "A. Under — ✅ 正解！固定介系詞搭配：under the guidance / supervision / leadership of（在…的指導／監督／領導下）。",
          "B. Along — ❌ 沿著（空間路徑），不搭 guidance。",
          "C. Toward — ❌ 朝向，不搭 guidance。",
          "D. Among — ❌ 在三者以上之間，不搭單數抽象名詞 guidance。"
        ],
        vocabNotes: [
          { w: "under the guidance of", pos: "固定片語", grammar: "同類必背：under construction（施工中）、under warranty（保固中）、under review（審核中）", zh: "在…的指導下" }
        ],
        trapAlert: "⚠️ 多益 G-4 必背 under 片語家族：under guidance / under supervision / under construction / under warranty！"
      },
      {
        id: "tg-02",
        type: "grammar",
        label: "📖 多益 G 文法重點（in the event of 萬一）· Q2",
        q: "The traffic-signal cabinets are equipped with backup batteries to keep signals operating _______ a power outage.",
        opts: [
          "A. by means of",
          "B. on top of",
          "C. in the event of",
          "D. on behalf of"
        ],
        ans: 2,
        optionDetails: [
          "A. by means of — ❌ 藉由、透過（方法），語意不合。",
          "B. on top of — ❌ 除…之外／在…上面，語意不合。",
          "C. in the event of — ✅ 正解！介系詞片語＝ in case of（萬一發生…），後面直接接名詞 a power outage（停電）！",
          "D. on behalf of — ❌ 代表某人，語意不合。"
        ],
        vocabNotes: [
          { w: "in the event of", pos: "prep. 片語", grammar: "後接名詞（＝ in case of）；若接句子則用 in the event that + S + V", zh: "萬一、如果發生…" },
          { w: "outage", pos: "n.", grammar: "power outage ＝ blackout（停電）", zh: "中斷、停電" }
        ],
        trapAlert: "⚠️ 多益 G-10 高頻必背四胞胎介系詞：in the event of（萬一）、by means of（藉由）、on behalf of（代表）、in compliance with（遵守）！"
      },
      {
        id: "tg-03",
        type: "grammar",
        label: "📖 多益 G 文法重點（Until ＋ 現在完成式代未來）· Q3",
        q: "Until the building's heating system _______, all third-floor employees are permitted to work from home.",
        opts: [
          "A. will be fixed",
          "B. has been fixed",
          "C. had been fixed",
          "D. fixing"
        ],
        ans: 1,
        optionDetails: [
          "A. will be fixed — ❌ Until 引導時間副詞子句，絕不可用未來式 will！",
          "B. has been fixed — ✅ 正解！時間子句用「現在完成式被動（has been fixed）」表達未來「直到已經修好為止」，多益 G-10 經典考點！",
          "C. had been fixed — ❌ 過去完成式與主句現在式 are permitted 時態衝突。",
          "D. fixing — ❌ 缺助動詞且語態為主動錯誤。"
        ],
        vocabNotes: [
          { w: "Until + 現在式／現在完成式", pos: "時間副詞子句", grammar: "表達「直到某事完成為止」，子句不可出現 will，可用現在完成式強調完成結果", zh: "直到…為止" }
        ],
        trapAlert: "⚠️ 多益 G-10 進階時態陷阱：時間子句不只能用「現在簡單式」代未來，也能用「現在完成式（has been p.p.）」強調修好／完成！"
      },
      {
        id: "tg-04",
        type: "grammar",
        label: "📖 多益 G 文法重點（retire 一字多義：停用商標）· Q4",
        q: "After twenty years of using the same design, the beverage brand has decided to _______ its classic logo next spring.",
        opts: [
          "A. approach",
          "B. retire",
          "C. appoint",
          "D. enroll"
        ],
        ans: 1,
        optionDetails: [
          "A. approach — ❌ 接近、接洽，語意不合。",
          "B. retire — ✅ 正解！retire 除了指人「退休」，當及物動詞接受詞（logo / model / fleet）時意為「停用、淘汰、讓…退役」！",
          "C. appoint — ❌ 任命（職位），後接人。",
          "D. enroll — ❌ 報名、註冊（enroll in）。"
        ],
        vocabNotes: [
          { w: "retire", pos: "v.", grammar: "不及物：人退休（retire from）；及物：停用舊系統／商標（retire an old logo）", zh: "1. 退休 2. 停用、退役" }
        ],
        trapAlert: "⚠️ 多益 G-4 一字多義陷阱：別以為 retire 只能用在人身上，retire a logo / retire old machinery 是超道地的商務用法！"
      },
      {
        id: "tg-05",
        type: "grammar",
        label: "📖 多益 G 文法重點（so that 目的子句）· Q5",
        q: "The grand opening ceremony was rescheduled to Saturday _______ the mayor could attend and deliver a speech.",
        opts: [
          "A. so that",
          "B. such as",
          "C. due to",
          "D. except for"
        ],
        ans: 0,
        optionDetails: [
          "A. so that — ✅ 正解！連接詞片語「以便、為了」，後面必接完整子句（常搭配 can / could / may / will）！",
          "B. such as — ❌ 介系詞「例如」，後接名詞。",
          "C. due to — ❌ 介系詞「因為」，後接名詞。",
          "D. except for — ❌ 介系詞「除了…之外」，後接名詞。"
        ],
        vocabNotes: [
          { w: "so that + S + can/could + V", pos: "目的連接詞", grammar: "後面一定接完整子句（有動詞）；若後面只接原形動詞則用 in order to + V", zh: "以便、為了讓…" }
        ],
        trapAlert: "⚠️ 看到空格後有「主詞 + could/can + 原形動詞」，立刻秒選連接詞 so that！"
      },
      {
        id: "tg-06",
        type: "grammar",
        label: "📖 多益 G 文法重點（名詞 remainder 餘款）· Q6",
        q: "A 40 percent deposit is required at booking, and the _______ is due upon completion of the landscaping work.",
        opts: [
          "A. remain",
          "B. remains",
          "C. remained",
          "D. remainder"
        ],
        ans: 3,
        optionDetails: [
          "A. remain — ❌ 動詞原形，無法放定冠詞 the 後面當主詞。",
          "B. remains — ❌ 當名詞複數指「遺骸、遺跡（ancient remains）」，且不配單數動詞 is。",
          "C. remained — ❌ 過去式動詞。",
          "D. remainder — ✅ 正解！單數名詞「剩餘部分、餘款」，完美搭配 the ___ is due！"
        ],
        vocabNotes: [
          { w: "remainder", pos: "n. (單數)", grammar: "財務付款必考：pay the remainder upon completion（完工時支付餘款）", zh: "剩餘部分、餘款" },
          { w: "deposit", pos: "n. / v.", grammar: "訂金、押金；存款", zh: "訂金、押金" }
        ],
        trapAlert: "⚠️ 多益 G-10 高難度詞性題：the remainder（餘款，配單數 is）vs remains（遺跡／剩菜，配複數 are）！"
      },
      {
        id: "tg-07",
        type: "grammar",
        label: "📖 多益 G 文法重點（詞性：analytical skills）· Q7",
        q: "Automating routine data entry allows staff to focus on projects that require stronger _______ skills.",
        opts: [
          "A. analyze",
          "B. analysis",
          "C. analytical",
          "D. analytically"
        ],
        ans: 2,
        optionDetails: [
          "A. analyze — ❌ 動詞「分析」。",
          "B. analysis — ❌ 名詞「分析」，修飾名詞 skills 應優先用正宗形容詞。",
          "C. analytical — ✅ 正解！形容詞「分析的」，固定職場搭配 analytical skills（分析能力）！",
          "D. analytically — ❌ 副詞，不能修飾名詞 skills。"
        ],
        vocabNotes: [
          { w: "analytical", pos: "adj.", grammar: "字族：analyze (v.) / analysis (n. 複數 analyses) / analyst (n. 分析師) / analytical (adj.)", zh: "分析的、善於分析的" }
        ],
        trapAlert: "⚠️ 順便記不規則複數：analysis（單數）→ analyses（複數），同 basis → bases、crisis → crises！"
      },
      {
        id: "tg-08",
        type: "reading",
        label: "📄 多益 G 閱讀重點（倉庫自動化可行性報告）· Q8",
        passageTitle: "商務電郵 · Warehouse Robotics Feasibility Study",
        passage: "<b>From:</b> Brian Chen &lt;bchen@nordicgoods.com&gt;<br><b>Subject:</b> Feasibility of Warehouse Robotics<br><br>Dear Ms. Keller,<br>Following our strategy meeting last week, I researched the feasibility of deploying automated robots at our main warehouse. Despite the high initial expenditure, I believe we will save substantially in the long run. <b>For one thing</b>, robots can perform repetitive sorting tasks around the clock without errors. This frees up our team to concentrate on complex logistics planning.<br><br>I have attached a brief summary comparing the upfront costs and long-term benefits of adopting this technology. Let me know when you are available to review it.",
        q: "What is one advantage of warehouse robots mentioned by Brian Chen?",
        opts: [
          "A. They require zero upfront investment.",
          "B. They can handle repetitive sorting continuously without mistakes.",
          "C. They are already installed in every overseas branch.",
          "D. They eliminate the need for logistics planning."
        ],
        ans: 1,
        optionDetails: [
          "A. 不需要任何前期投資 — ❌ 原文說前期支出很高（high initial expenditure）。",
          "B. 可以持續無誤地處理重複性分類工作 — ✅ 正解！原文 perform repetitive sorting tasks around the clock without errors（around the clock ＝ 全天候 24 小時連續不斷）！",
          "C. 已安裝於所有海外分店 — ❌ 目前僅在研究可行性（feasibility）階段。",
          "D. 消除物流規劃需求 — ❌ 是讓員工更能專注於複雜的物流規劃（concentrate on complex logistics planning）。"
        ],
        vocabNotes: [
          { w: "feasibility", pos: "n.", grammar: "feasibility study（可行性研究）", zh: "可行性" },
          { w: "expenditure", pos: "n.", grammar: "initial expenditure（初期支出 ＝ upfront cost）", zh: "支出、經費開銷" },
          { w: "For one thing", pos: "轉折片語", grammar: "多益 Part 6 常考舉例片語：一來…、首先…", zh: "一來、舉個例子來說" },
          { w: "around the clock", pos: "phr.", grammar: "＝ 24 hours a day / continuously", zh: "全天候、日以繼夜地" }
        ],
        trapAlert: "⚠️ 多益 G-10 必背片語：in the long run（從長遠來看）、For one thing（一來／舉例而言）、around the clock（全天候）！"
      }
    ]
  },
  {
    id: "photos-20261120",
    title: "實戰第 7 回（11/20 課堂 17 張照片完整主題擬真）· 6 題",
    date: "2026-12-08",
    sourceNote: "完整涵蓋 11/20 課堂 17 張照片的 6 大多益職場情境（3C 促銷附加條件、水電與保險理賠、商展攤位追蹤、飯店退房報修、音樂廳座位、跨國匯款傳真授權），每題附播放鍵與全選項詳解！",
    driveLink: "",
    questions: [
      {
        id: "p1120-01",
        type: "listening",
        label: "🎧 11/20 情境 ①（3C 門市促銷與會員條件）· Q1",
        audioSrc: "",
        audioScript: "M: Excuse me, I saw your ad offering 25 percent off laser printers this month. Does that apply to all models?\nW: It applies to our selected models displayed by the window. They aren't the newest releases, but they offer excellent value.\nM: Hmm, so what's the catch?\nW: No catch at all! You just need to register for a free business account, and I can fill out the form for you right here.",
        audioZh: "男：請問，我看到你們廣告說這個月雷射印表機打七五折，所有型號都適用嗎？\n女：適用於窗邊展示區的精選型號。它們雖然不是最新款，但性價比非常高。\n男：嗯，那有什麼附加條件嗎？\n女：完全沒有陷阱！您只需要註冊一個免費的商業帳號，我現在就可以幫您填表。",
        q: "What must the man do to receive the discount?",
        opts: [
          "A. Purchase the newest printer model",
          "B. Bring a printed newspaper coupon",
          "C. Open a free business account",
          "D. Order at least two printers"
        ],
        ans: 2,
        optionDetails: [
          "A. 購買最新款印表機 — ❌ 店員明確說特價的是非最新款（aren't the newest releases）。",
          "B. 帶報紙折價券 — ❌ 男子只是提到看到廣告，店員並未要求出示折價券。",
          "C. 開立免費商業帳號 — ✅ 正解！原文 register for a free business account 對應 open a free business account。",
          "D. 訂購至少兩台印表機 — ❌ 原文未提及最低購買數量。"
        ],
        vocabNotes: [
          { w: "What's the catch?", pos: "聽力高頻慣用語", grammar: "購物／合約對話必考，意為「這優惠背後有什麼隱藏條件／陷阱嗎？」", zh: "有什麼附加條件／陷阱嗎？" },
          { w: "excellent value", pos: "n. 片語", grammar: "商業購物常指「物超所值、CP 值高」", zh: "物超所值" }
        ],
        trapAlert: "⚠️ 多益聽力必背口語：What's the catch?（catch 在這裡不是「接球」，而是「隱藏的附加條件」！）"
      },
      {
        id: "p1120-02",
        type: "listening",
        label: "🎧 11/20 情境 ②（水電維修與保險理賠）· Q2",
        audioSrc: "",
        audioScript: "M: I've finished fixing the leak for you. One of the pipes under the kitchen sink had a small crack, so I replaced it.\nW: Thank you for coming over so quickly. There was water all over the floor!\nM: No problem. Just sign at the bottom of this service form. Your home insurance gives you full coverage for this repair, so there's no charge today.",
        audioZh: "男：我幫您把漏水修好了。廚房水槽下方有根水管出現小裂縫，所以我把它換掉了。\n女：謝謝你這麼快趕過來，剛剛地板上全是水！\n男：不客氣。請在這張維修單最下方簽名即可。您的居家保險對這次維修提供全額保障，所以今天不需要付費。",
        q: "Who most likely is the man?",
        opts: [
          "A. A furniture delivery driver",
          "B. A plumber",
          "C. An insurance agent",
          "D. A kitchen designer"
        ],
        ans: 1,
        optionDetails: [
          "A. 家具送貨司機 — ❌ 對話內容為修漏水與換水管，非送家具。",
          "B. 水電工 — ✅ 正解！關鍵字 fixing the leak（修漏水）、pipes under the sink（水槽下水管）直接指向 plumber（水電工，注意 b 不發音！）。",
          "C. 保險業務員 — ❌ 男子只是告知保險有涵蓋（full coverage），他是實際動手換水管的人。",
          "D. 廚房設計師 — ❌ 男子是來緊急修繕，不是設計廚房。"
        ],
        vocabNotes: [
          { w: "plumber", pos: "n.", grammar: "發音陷阱：字母 b 不發音（/ˈplʌm.ər/）！", zh: "水電工、管線維修工" },
          { w: "full coverage", pos: "n. 片語", grammar: "保險與保固超高頻字；take out a policy（購買保單）", zh: "全額理賠／保障範圍" }
        ],
        trapAlert: "⚠️ 職業推論題必背關鍵字：leak / pipe / sink → plumber（水電工）；policy / coverage → insurance（保險）。"
      },
      {
        id: "p1120-03",
        type: "listening",
        label: "🎧 11/20 情境 ③（商展攤位與飯店退房）· Q3",
        audioSrc: "",
        audioScript: "M: Welcome back, Susan! How did the trade show go last week? Was it busy?\nW: It was packed the entire time—over 3,000 attendees! Our booth was right in the center of the main hall, so the location couldn't have been better.\nM: Awesome. Did we land any confirmed orders?\nW: No firm orders yet, but I collected several promising contacts that I need to follow up on this week.",
        audioZh: "男：歡迎回來 Susan！上週的貿易展進行得如何？人多嗎？\n女：全程都擠滿了人——超過三千位參觀者！我們的攤位就在主廳正中央，位置好得不能再好了。\n男：太棒了。有拿到確定的訂單嗎？\n女：還沒有正式訂單，但我收集了好幾位很有潛力的聯絡人，這週需要後續追蹤。",
        q: "What does Susan plan to do this week?",
        opts: [
          "A. Relocate the company's trade-show booth",
          "B. Contact potential clients she met at the event",
          "C. Ship 3,000 product samples to the main hall",
          "D. Cancel several firm orders"
        ],
        ans: 1,
        optionDetails: [
          "A. 移動商展攤位 — ❌ 展覽上週已經結束，而且她對攤位位置非常滿意。",
          "B. 聯繫在展覽上認識的潛在客戶 — ✅ 正解！原文 follow up on several promising contacts（追蹤有潛力的聯絡人）對應 contact potential clients！",
          "C. 寄出三千份樣品 — ❌ 3,000 是參觀人數（attendees），屬於數字張冠李戴陷阱。",
          "D. 取消正式訂單 — ❌ 原文說目前還沒有正式訂單（No firm orders yet）。"
        ],
        vocabNotes: [
          { w: "packed", pos: "adj.", grammar: "＝ extremely crowded（擠滿人的）；展場、餐廳聽力必考", zh: "人滿為患的、擠滿的" },
          { w: "follow up on", pos: "phr.", grammar: "職場溝通高頻片語（follow up on contacts / an inquiry）", zh: "後續追蹤、跟進" },
          { w: "firm order", pos: "n.", grammar: "firm 當名詞是「公司」，當形容詞指「確定的、穩固的」", zh: "正式確定的訂單" }
        ],
        trapAlert: "⚠️ 一字多義提醒：firm（n. 公司 / adj. 確定的）；couldn't have been better ＝「好得不能再好了（非常棒）」！"
      },
      {
        id: "p1120-04",
        type: "listening",
        label: "🎧 11/20 情境 ④（跨國匯款與傳真號碼錯誤）· Q4",
        audioSrc: "",
        audioScript: "W: Hello, this is Gina from Pacific Securities. I'm calling about the overseas currency transfer to Tokyo we discussed yesterday. We're still waiting for your signed fax authorizing the payment.\nM: Really? I sent that fax right after our call yesterday. Didn't it come through?\nW: We have no record of it. Did you dial 555-9453?\nM: Hang on—9453? I think I dialed 9458 by mistake! I'll resend it right away.",
        audioZh: "女：您好，我是太平洋證券的 Gina。打來確認昨天談到的東京跨國匯款。我們還在等您簽名授權付款的傳真。\n男：真的嗎？我昨天掛完電話就馬上傳過去了。你們沒收到嗎？\n女：我們這邊沒有紀錄。您是撥 555-9453 嗎？\n男：等等——9453？我好像不小心撥成 9458 了！我馬上重傳。",
        q: "Why has the payment not been processed yet?",
        opts: [
          "A. The Tokyo bank is closed for a holiday.",
          "B. The man sent the authorization fax to the wrong number.",
          "C. The company lacks sufficient funds for the transfer.",
          "D. Gina forgot to check the incoming fax machine."
        ],
        ans: 1,
        optionDetails: [
          "A. 東京銀行休假 — ❌ 原文未提及銀行休假。",
          "B. 男子把授權傳真寄錯號碼了 — ✅ 正解！男子發現自己把 9453 誤撥成 9458（dialed 9458 by mistake）。",
          "C. 公司資金不足 — ❌ 原文未提及資金不足。",
          "D. Gina 忘記檢查傳真機 — ❌ 是男子撥錯號碼，並非 Gina 疏忽。"
        ],
        vocabNotes: [
          { w: "come through", pos: "phr.", grammar: "傳真、電郵、匯款或批准「順利抵達／通過」", zh: "（訊息/款項）送達、接通" },
          { w: "authorize", pos: "v.", grammar: "名詞 authority（權限／當局）、authorization（授權書）", zh: "授權、批准" },
          { w: "hang on", pos: "phr.", grammar: "電話對話必考（＝ hold on / wait a moment）", zh: "等一下、別掛斷" }
        ],
        trapAlert: "⚠️ 電話與銀行聽力必背：currency transfer（外幣匯款）、come through（收到／通過）、by mistake（不小心、誤操作）。"
      },
      {
        id: "p1120-05",
        type: "grammar",
        label: "📖 11/20 文法延伸（飯店報修與 sealed 被動語態）· Q5",
        q: "The guest rooms on the upper floors are completely _______ to maintain a quiet indoor temperature.",
        opts: [
          "A. seal",
          "B. sealing",
          "C. sealed",
          "D. sealant"
        ],
        ans: 2,
        optionDetails: [
          "A. seal — ❌ 動詞原形，be 動詞後不可直接接原形動詞。",
          "B. sealing — ❌ 客房是「被密封」的，不用主動進行式。",
          "C. sealed — ✅ 正解！be + 副詞 (completely) + 過去分詞 (sealed)，表示「完全密封的（窗戶無法打開）」。",
          "D. sealant — ❌ 名詞「密封劑、填縫劑」。"
        ],
        vocabNotes: [
          { w: "seal", pos: "v. / n.", grammar: "v. 密封（completely sealed）；n. 封條、印章（也指海豹）", zh: "密封；封條" },
          { w: "pass ... on to", pos: "phr.", grammar: "飯店／客服必考：pass the message on to maintenance（轉告維修部）", zh: "將訊息轉達給…" }
        ],
        trapAlert: "⚠️ 對應 11/20 飯店退房題重點：Was everything to your satisfaction?（一切都讓您滿意嗎？）、pass the message on to（轉達訊息）。"
      },
      {
        id: "p1120-06",
        type: "reading",
        label: "📄 11/20 閱讀延伸（音樂廳購票與入場須知）· Q6",
        passageTitle: "票券須知 · Symphony Hall Seating & Entry Guide",
        passage: "<b>Grand Symphony Hall — Guest Information</b><br>Your seat numbers are printed along the right margin of your ticket. Because security screening at the main entrance can take up to 20 minutes, guests are advised to arrive <b>well in advance</b> so you have plenty of time to make your way to your seats.<br><br>Seats in Row K (K20–K30) are located halfway back in the center section, offering an unobstructed view of the stage and balanced acoustics for the orchestra.",
        q: "Why are guests encouraged to arrive early?",
        opts: [
          "A. To purchase discounted tickets at the box office",
          "B. To allow enough time for entrance security checks and finding seats",
          "C. To meet the orchestra conductor before the concert",
          "D. To exchange their seats for the front row"
        ],
        ans: 1,
        optionDetails: [
          "A. 去售票口買折扣票 — ❌ 原文未提及折扣票。",
          "B. 預留足夠時間通過安檢並找到座位 — ✅ 正解！原文 security screening ... can take up to 20 minutes + make your way to your seats，精準對應！",
          "C. 演出前與指揮見面 — ❌ 原文未提及。",
          "D. 更換到前排座位 — ❌ 原文僅說明 K 排位於中段視野極佳。"
        ],
        vocabNotes: [
          { w: "well in advance", pos: "phr.", grammar: "well 在此當副詞加強語氣＝「大大地、提早很多」", zh: "提早很多、充分提前" },
          { w: "make one's way to", pos: "phr.", grammar: "正式場合引導用語（＝ go / head to）", zh: "前往、走向" },
          { w: "unobstructed", pos: "adj.", grammar: "字根 un(無) + ob(擋) + struct(建) → 無遮蔽的！", zh: "無遮蔽的、暢通無阻的" }
        ],
        trapAlert: "⚠️ 字根串聯複習：un-ob-struct-ed（un 無 + ob 阻擋 + struct 建造）＝ 視野無遮蔽的，正好對應 U8 字根庫的 struct 家族！"
      }
    ]
  },
  {
    id: "photos-20261121",
    title: "實戰第 8 回（11/21 課堂 38 張照片完整主題擬真）· 6 題",
    date: "2026-12-08",
    sourceNote: "完整涵蓋 11/21 課堂 38 張照片的 6 大多益高頻情境（包裹快遞取件、差旅預算大刪與 let alone、市區公車投幣零錢、主管週行程調換、餐廳翻修與 need+V-ing、行銷簡報案例應用），100% 原創擬真考題！",
    driveLink: "",
    questions: [
      {
        id: "p1121-01",
        type: "listening",
        label: "🎧 11/21 情境 ①（重型包裹擋路與快遞取件）· Q1",
        audioSrc: "",
        audioScript: "W: David, those heavy boxes of brochures have been sitting by the stairwell all week. People keep having to step over them.\nM: Sorry, Sarah. I meant to call the courier to have them picked up, but I just haven't gotten around to it yet.\nW: They're really in the way, so we should clear them out sooner rather than later.\nM: You're right. I'll schedule a pickup first thing Monday morning.",
        audioZh: "女：David，樓梯間旁邊那些重型型錄紙箱已經堆一整週了，大家經過都得一直跨過去。\n男：抱歉 Sarah，我原本打算打電話請快遞來收件，但我一直還沒抽出時間處理。\n女：它們真的非常擋路，我們越快清掉越好。\n男：妳說得對，我週一早上第一件事就馬上預約取件。",
        q: "What does the man promise to do on Monday morning?",
        opts: [
          "A. Print an updated batch of brochures",
          "B. Arrange for a courier to collect the boxes",
          "C. Move the boxes to the stairwell",
          "D. Repair the broken elevator door"
        ],
        ans: 1,
        optionDetails: [
          "A. 加印新版型錄 — ❌ 紙箱裡裝的是型錄，並未說要加印。",
          "B. 安排快遞來收走紙箱 — ✅ 正解！原文 schedule a pickup / call the courier to have them picked up 對應 arrange for a courier to collect the boxes！",
          "C. 把箱子搬到樓梯間 — ❌ 箱子本來就已經堆在樓梯間擋路了。",
          "D. 修理故障電梯門 — ❌ 原文未提及電梯故障。"
        ],
        vocabNotes: [
          { w: "get around to + N / V-ing", pos: "聽力高頻片語", grammar: "這裡的 to 是介系詞！意為「（忙完之後）終於抽出時間去做某事」", zh: "抽空處理、騰出時間去做" },
          { w: "in the way", pos: "phr.", grammar: "對比：on the way（在路上）vs in the way（擋路、礙事）！", zh: "擋路、妨礙通行" },
          { w: "sooner rather than later", pos: "phr.", grammar: "職場催辦超高頻說法（＝ as soon as possible）", zh: "越早越好、宜早不宜遲" },
          { w: "first thing Monday morning", pos: "phr.", grammar: "口語省去 in the，指「週一早上一上班第一件事」", zh: "週一早上第一件事" }
        ],
        trapAlert: "⚠️ 一題收服 4 個 11/21 聽力必殺片語：have them picked up（請人取件）、get around to（抽空去做）、in the way（擋路）、sooner rather than later（越快越好）！"
      },
      {
        id: "p1121-02",
        type: "listening",
        label: "🎧 11/21 情境 ②（三人對話：差旅預算大刪 40%）· Q2",
        audioSrc: "",
        audioScript: "M1: Thanks for meeting, everyone. As you saw in the memo, our regional travel budget has been cut by up to 40 percent for the next two quarters.\nW: That's going to be tough. My sales territory covers four provinces, and that allowance barely covers train fares, let alone hotel accommodations.\nM2: I agree. Our clients expect face-to-face visits. If we aren't on the road regularly, there could be serious consequences for our renewal rates.\nM1: I understand. Let's list our top accounts so we can request a targeted exception from Finance.",
        audioZh: "男1：謝謝大家來開會。如備忘錄所寫，我們接下來兩季的區域差旅預算最多被刪減了 40%。\n女：這會很棘手。我的業務轄區涵蓋四個省分，這筆津貼勉強只夠付火車票，更別說飯店住宿了。\n男2：我同意。客戶期待面對面拜訪。如果我們沒辦法定期出差在外，對續約率可能會造成嚴重後果。\n男1：我理解。我們先把重點大客戶列出來，再去向財務部申請專案例外額度。",
        q: "Why is the woman concerned about the budget reduction?",
        opts: [
          "A. Her sales territory is being transferred to another manager.",
          "B. The reduced funds will not be enough to cover her travel and lodging costs.",
          "C. The finance department rejected her hotel receipts from last quarter.",
          "D. Train services between the four provinces have been canceled."
        ],
        ans: 1,
        optionDetails: [
          "A. 她的業務轄區要移交給別人 — ❌ 原文未提及轄區移交。",
          "B. 刪減後的經費不足以負擔她的交通與住宿費用 — ✅ 正解！原文 barely covers train fares, let alone hotel accommodations 精準對應 travel and lodging costs！",
          "C. 財務部退回了她上季的飯店收據 — ❌ 原文未提及收據被退回。",
          "D. 四省之間的火車停駛 — ❌ 是預算不夠買票，不是火車停駛。"
        ],
        vocabNotes: [
          { w: "let alone", pos: "高頻片語", grammar: "用於否定或 barely（幾乎不）之後，意為「更不用說、何況」", zh: "更別說、何況" },
          { w: "territory", pos: "n.", grammar: "商務業務指「負責的業務轄區／市場區域」（sales territory）", zh: "業務轄區、領域" },
          { w: "on the road", pos: "phr.", grammar: "業務與顧問聽力必考，意為「在外奔波／出差中」", zh: "出差在外、在旅途中" },
          { w: "consequence", pos: "n.", grammar: "常搭複數 serious consequences（嚴重後果）；同義副詞 consequently（因此）", zh: "後果、結果" }
        ],
        trapAlert: "⚠️ 11/21 三人對話核心考點：barely A, let alone B（連 A 都勉強不夠，更別說 B）＋ lodging ＝ accommodations（住宿）同義替換！"
      },
      {
        id: "p1121-03",
        type: "listening",
        label: "🎧 11/21 情境 ③（市區公車路線與投幣箱零錢）· Q3",
        audioSrc: "",
        audioScript: "W: Excuse me, does the Express 14 bus stop near the convention center?\nM: Yes, it stops right across from the east entrance—but please note that Express 14 doesn't operate on weekends.\nW: Oh, I'm going there today, so that works! Can I buy a one-way ticket with a ten-dollar bill?\nM: Unfortunately, drivers don't carry change, and the farebox only accepts exact change in coins or a prepaid transit card.",
        audioZh: "女：請問 14 號快速公車有停靠會議中心附近嗎？\n男：有的，就在東側入口正對面——但請注意 14 號快車週末不行駛。\n女：喔，我是今天要去，所以沒問題！我可以用十元紙鈔買單程票嗎？\n男：很抱歉，司機不帶零錢找零，而且投幣箱只收剛好的硬幣零錢或預付交通卡。",
        q: "What is required if the woman pays in cash on the bus?",
        opts: [
          "A. A ten-dollar bill",
          "B. Exact change in coins",
          "C. A weekend transfer pass",
          "D. A printed reservation from the convention center"
        ],
        ans: 1,
        optionDetails: [
          "A. 一張十元紙鈔 — ❌ 男子明確說明司機不找零，無法使用十元紙鈔。",
          "B. 剛好的硬幣零錢 — ✅ 正解！原文 the farebox only accepts exact change in coins 直接對應！",
          "C. 週末轉乘券 — ❌ 14 號快車週末不行駛。",
          "D. 會議中心的列印預約單 — ❌ 原文未提及。"
        ],
        vocabNotes: [
          { w: "exact change", pos: "n. 片語", grammar: "交通／投幣機超高頻用語（不找零，請自備剛好零錢）", zh: "剛好的零錢" },
          { w: "farebox", pos: "n.", grammar: "fare（車資、票價）＋ box（箱子）→ 公車投幣箱", zh: "投幣箱" },
          { w: "operate", pos: "v.", grammar: "交通工具「行駛、營運」（doesn't operate on weekends 週末停駛）", zh: "營運、行駛；操作" }
        ],
        trapAlert: "⚠️ 交通聽力圖表題必考：one-way ticket（單程票）vs round-trip ticket（來回票）；bill 在美式英文指「紙鈔／帳單」！千萬別跟 change（零錢）搞混。"
      },
      {
        id: "p1121-04",
        type: "listening",
        label: "🎧 11/21 情境 ④（秘書確認主管週行程調換）· Q4",
        audioSrc: "",
        audioScript: "W: Hi, Mr. Novak. I've finalized your schedule for next week and emailed you the updated contact list.\nM: Great, thanks! Did we keep my midday lunch with the legal advisor on Tuesday?\nW: Actually, his assistant called because he had a family commitment on Tuesday, so we swapped it to Thursday at 12:15 instead.\nM: Good catch—Thursday works even better for me since I'll have the contract draft ready by then.",
        audioZh: "女：嗨 Novak 先生，我已經把您下週的行程定案了，也把更新後的聯絡人名單寄給您了。\n男：太好了，謝謝！我們週二中午跟法務顧問的午餐有保留嗎？\n女：其實他的助理打來說他週二有家庭事務要處理，所以我們把它調換到週四中午 12:15 了。\n男：處理得太好了——週四對我來說反而更適合，因為我到時候合約草稿也準備好了。",
        q: "Why was the lunch meeting with the legal advisor moved to Thursday?",
        opts: [
          "A. Mr. Novak had not finished reviewing the contact list.",
          "B. The legal advisor had a personal family matter on Tuesday.",
          "C. The restaurant was fully booked at midday on Tuesday.",
          "D. The contract draft was delayed until next Friday."
        ],
        ans: 1,
        optionDetails: [
          "A. Novak 先生沒看完聯絡人名單 — ❌ 名單是秘書剛寄出的，非改期原因。",
          "B. 法務顧問週二有家庭事務 — ✅ 正解！原文 he had a family commitment on Tuesday 同義替換為 a personal family matter！",
          "C. 餐廳週二中午客滿 — ❌ 原文未提及餐廳客滿。",
          "D. 合約草稿延到下週五 — ❌ Novak 先生是說週四前就能準備好草稿。"
        ],
        vocabNotes: [
          { w: "finalize", pos: "v.", grammar: "final（最終的）＋ -ize（使…化）→ 使定案、拍板（finalize a schedule / deal）", zh: "定案、最終確定" },
          { w: "swap", pos: "v. / n.", grammar: "swap A for B / swap it to Thursday（調換時間／交換班表）", zh: "交換、調換" },
          { w: "commitment", pos: "n.", grammar: "prior commitment / family commitment（既定行程／家庭事務，婉拒或改期常用）", zh: "承諾、既定事務" },
          { w: "midday", pos: "n. / adj.", grammar: "＝ noon（正午 12 點前後）", zh: "正午、中午" }
        ],
        trapAlert: "⚠️ 多益改期題超愛考同義替換：family commitment（家庭事務）＝ personal matter；midday ＝ around noon（中午 12:00 左右）！"
      },
      {
        id: "p1121-05",
        type: "grammar",
        label: "📖 11/21 文法實戰（餐廳翻修 · 物 + need + V-ing 表被動）· Q5",
        q: "Although the three-week closure cost the bistro significant earnings, the outdated kitchen ventilation system urgently needed _______ before the peak tourist season.",
        opts: [
          "A. replace",
          "B. replacing",
          "C. replaced",
          "D. replacement"
        ],
        ans: 1,
        optionDetails: [
          "A. replace — ❌ needed 後面不可直接接原形動詞。",
          "B. replacing — ✅ 正解！11/21 與 12/05 課堂重複出現的超重點句型：物品（ventilation system）＋ need ＋ V-ing ＝ need to be p.p.（需要被更換）！",
          "C. replaced — ❌ 缺少 to be，不可寫 needed replaced。",
          "D. replacement — ❌ 雖為名詞，但在多益常考句型中「needed replacing / repairing / painting」為最道地標準的被動動名詞用法（且前面沒有冠詞 a）。"
        ],
        vocabNotes: [
          { w: "物 + need + V-ing", pos: "高頻特殊被動", grammar: "主詞為物品時，need replacing ＝ need to be replaced（需要被更換）", zh: "需要被…" },
          { w: "earnings", pos: "n. (恆複數)", grammar: "商務財報常用複數 earnings（營收、獲利）；cost sb earnings（讓某人損失營收）", zh: "營收、盈餘、收入" },
          { w: "regular diners", pos: "n. 片語", grammar: "餐廳情境高頻字：regular customers / diners（常客、熟客）", zh: "餐廳常客" }
        ],
        trapAlert: "⚠️ 11/21 與 12/05 兩堂課都考到「物 + need + V-ing（表被動）」！記住經典例句：The oven needed replacing ＝ needed to be replaced！"
      },
      {
        id: "p1121-06",
        type: "reading",
        label: "📄 11/21 閱讀實戰（研討會簡報回饋與案例應用）· Q6",
        passageTitle: "會後電郵 · Feedback on Marketing Case Study",
        passage: "<b>From:</b> Hannah Park &lt;hpark@meridianmedia.com&gt;<br><b>To:</b> Daniel Ortiz &lt;dortiz@meridianmedia.com&gt;<br><b>Subject:</b> Great presentation today!<br><br>Hi Daniel,<br>I just wanted to tell you how much I enjoyed your workshop this afternoon. The retail <b>case study</b> you walked us through was remarkably <b>practical</b>—I filled three pages taking notes! In fact, I already see two customer-retention strategies from your slides that I can <b>work into</b> my current product launch.<br><br>Could you share the slide deck before Friday? I'd love to review the budget layout with my design team before our next client check-in.",
        q: "What does Hannah plan to do with the ideas from Daniel's presentation?",
        opts: [
          "A. Publish them in a retail textbook",
          "B. Incorporate some of them into her ongoing launch project",
          "C. Present the same slide deck to the finance department",
          "D. Cancel her upcoming client check-in meeting"
        ],
        ans: 1,
        optionDetails: [
          "A. 出版到零售業教科書 — ❌ 原文未提及出版書籍。",
          "B. 將其中幾個策略融入她目前的上市專案中 — ✅ 正解！原文 work into my current product launch（融入目前產品上市案）精準同義替換為 incorporate into her ongoing launch project！",
          "C. 把同一份簡報報告給財務部 — ❌ 她是要和設計團隊（design team）一起看預算配置。",
          "D. 取消即將到來的客戶確認會議 — ❌ 她是為了在會前準備好才索取簡報。"
        ],
        vocabNotes: [
          { w: "work A into B", pos: "phr.", grammar: "商務簡報與專案管理必考同義組：work into ＝ incorporate into（將 A 融入 B 中）", zh: "將…融入／納入…" },
          { w: "practical", pos: "adj.", grammar: "名詞 practicality（實用性）；常搭 practical advice / case study（實用的建議／案例研究）", zh: "實用的、切合實際的" },
          { w: "layout", pos: "n.", grammar: "多益一字多義：1. 空間格局動線（餐廳/辦公室） 2. 頁面排版配置（簡報/型錄）", zh: "格局動線；版面配置" }
        ],
        trapAlert: "⚠️ 閱讀必考同義替換：work ... into（融入）＝ incorporate ... into；current（目前的）＝ ongoing（進行中的）！"
      }
    ]
  },
  {
    id: "photos-20261127",
    title: "實戰第 9 回（11/27 課堂 27 張照片完整主題擬真）· 6 題",
    date: "2026-12-09",
    sourceNote: "完整涵蓋 11/27 課堂 27 張照片的 6 大多益核心考點（Part 4 年度聚餐條件篩選、新影印機卡紙與培訓公告、語音客服分機轉接、旅遊廣告 cut corners 與 party 團體義、動名詞必背動詞表、閱讀防「以偏概全」陷阱），100% 原創擬真考題！",
    driveLink: "",
    questions: [
      {
        id: "p1127-01",
        type: "listening",
        label: "🎧 11/27 Part 4 公告（年度聚餐場地篩選與預算上限）· Q1",
        audioSrc: "",
        audioScript: "W: Before we wrap up, let's finalize the venue for next Friday's quarterly team dinner. Thank you for nominating four local restaurants: Harbor Bistro ($48), Spice Garden ($30), Olive Terrace ($34), and Oakwood Kitchen ($32). Our company policy says dinner cannot exceed $38 a head, so Harbor Bistro is out. Also, several colleagues aren't too big on spicy dishes, and Olive Terrace doesn't offer a private room for our awards toast. That leaves us with a clear winner! Please email my assistant Kevin by Wednesday afternoon so we can get the final reservation done.",
        audioZh: "女：在結束會議前，我們先定案下週五季度團隊聚餐的地點。謝謝大家提名四家當地餐廳：Harbor Bistro（$48）、Spice Garden（$30）、Olive Terrace（$34）和 Oakwood Kitchen（$32）。公司規定聚餐每人不能超過 38 美元，所以 Harbor Bistro 出局。此外，好幾位同事不太吃辣，而 Olive Terrace 沒有包廂可以讓我們頒獎敬酒。這樣冠軍就非常明確了！請在週三下午前寄信給我的助理 Kevin，方便我們盡快完成訂位。",
        q: "Which restaurant will the team choose for the dinner?",
        opts: [
          "A. Harbor Bistro",
          "B. Spice Garden",
          "C. Olive Terrace",
          "D. Oakwood Kitchen"
        ],
        ans: 3,
        optionDetails: [
          "A. Harbor Bistro — ❌ 每人 $48，超過公司 $38 上限（cannot exceed $38 a head）。",
          "B. Spice Garden — ❌ 許多同事不太喜歡辛辣料理（aren't too big on spicy dishes）。",
          "C. Olive Terrace — ❌ 沒有提供頒獎用的獨立包廂（doesn't offer a private room）。",
          "D. Oakwood Kitchen — ✅ 正解！價位 $32 在預算內，且沒有上述兩項限制，為唯一留下來的選項！"
        ],
        vocabNotes: [
          { w: "exceed $38 a head", pos: "phr.", grammar: "exceed（超過）；a head ＝ per person（每人、按人頭計算）", zh: "超過每人 38 美元" },
          { w: "not big on + N", pos: "聽力口語片語", grammar: "商務對話委婉表達「不太喜歡某事物」（aren't too big on spicy food）", zh: "不太喜歡、不熱衷於…" },
          { w: "nominate", pos: "v.", grammar: "提名（候選人／獎項／聚餐地點）；名詞 nomination", zh: "提名、推薦" }
        ],
        trapAlert: "⚠️ 11/27 經典 Part 4 圖表刪去題：聽到「預算上限（cannot exceed）→ 飲食偏好（not big on）→ 設施限制（doesn't have）」，邊聽邊刪選項就能秒殺！"
      },
      {
        id: "p1127-02",
        type: "listening",
        label: "🎧 11/27 Part 4 職場公告（新影印機與員工種子培訓）· Q2",
        audioSrc: "",
        audioScript: "M: I have one quick update before we close today's briefing. We've finally ordered a replacement for our main office copier. As you all know, the current model is quite outdated—the paper constantly jams on double-sided jobs, and it has to be restarted several times a week. The new machine should arrive in two weeks. Because it's fairly sophisticated, the supplier is sending a technician to install it and demonstrate its features. Elena from Operations has volunteered to get trained first, and she'll pass on her knowledge to each department the following week.",
        audioZh: "男：在今天簡報結束前我有一則快訊。我們終於訂購了辦公室主影印機的替換機型。大家都很清楚，目前這台非常老舊——印雙面文件時老是卡紙，而且每週都得重開機好幾次。新機器預計兩週後到貨。因為功能相當精密先進，供應商會派技術人員過來安裝並示範操作。營運部的 Elena 已經自願先接受培訓，並在隔週把所學傳授給各部門。",
        q: "What does the speaker say about Elena?",
        opts: [
          "A. She repaired the double-sided feeder on the old copier.",
          "B. She will learn how to use the new machine and train other teams.",
          "C. She works as an outside technician for the supplier.",
          "D. She requested that the delivery be delayed by two weeks."
        ],
        ans: 1,
        optionDetails: [
          "A. 她修好了舊影印機的雙面進紙器 — ❌ 舊影印機是直接訂購新機汰換。",
          "B. 她將學習操作新機器並培訓其他團隊 — ✅ 正解！原文 volunteered to get trained first, and she'll pass on her knowledge to each department 精準對應！",
          "C. 她是供應商的外部技師 — ❌ Elena 是公司內部營運部（Operations）同仁。",
          "D. 她要求交貨延後兩週 — ❌ 新機器原本就預計兩週後到貨（arrive in two weeks）。"
        ],
        vocabNotes: [
          { w: "jam", pos: "v. / n.", grammar: "辦公室機器必考：paper tends to jam（容易卡紙）；traffic jam（塞車）", zh: "卡住、塞住" },
          { w: "sophisticated", pos: "adj.", grammar: "形容設備／軟體時指「精密先進、高階複雜的」", zh: "精密的、先進的" },
          { w: "pass on", pos: "phr.", grammar: "pass on knowledge / a message（傳授知識／轉達訊息）", zh: "傳承、轉交、轉達" }
        ],
        trapAlert: "⚠️ 辦公室設備公告常考「三段式結構」：① 舊機痛點（jam / restart）→ ② 新機到貨＋技師安裝 → ③ 內部員工先受訓再教大家（pass on knowledge）！"
      },
      {
        id: "p1127-03",
        type: "listening",
        label: "🎧 11/27 Part 4 語音留言（公用事業客服自動分機選單）· Q3",
        audioSrc: "",
        audioScript: "W: Thank you for calling Metro Grid Utilities. All of our customer service representatives are currently busy assisting other callers. If you know the four-digit extension of the person you are trying to reach, please dial it now. To help us direct your call, please select from the following menu: press 1 for electricity outages, press 2 for natural gas service, press 3 for smart-meter upgrades, press 4 for billing inquiries, or for all other questions—including online account setup—press 5 to speak with an operator.",
        audioZh: "女：感謝您致電都會電網公用事業。目前所有客服專員都在忙線中。若您知道要聯繫對象的四位數分機號碼，請現在直撥。為了協助我們轉接您的來電，請從以下選單選擇：停電通報請按 1，天然氣服務請按 2，智慧電表升級請按 3，帳單查詢請按 4；所有其他問題——包含線上帳號設定——請按 5 由專員為您服務。",
        q: "Why is a caller hearing this recorded message?",
        opts: [
          "A. The utility office is closed for a national holiday.",
          "B. The caller dialed an invalid extension number.",
          "C. All customer service agents are occupied with other calls.",
          "D. The online billing portal is undergoing emergency maintenance."
        ],
        ans: 2,
        optionDetails: [
          "A. 公司因國定假日休假 — ❌ 並非休假，只是專員目前全數忙線。",
          "B. 來電者撥錯分機 — ❌ 錄音只是提醒「若知道分機可直接撥」。",
          "C. 所有客服專員都在忙於其他來電 — ✅ 正解！原文 All of our customer service representatives are currently busy assisting other callers 完美對應 occupied with other calls！",
          "D. 線上帳單網站緊急維護 — ❌ 原文僅說明線上帳號設定問題可按 5 找專員。"
        ],
        vocabNotes: [
          { w: "extension", pos: "n.", grammar: "電話語境指「分機號碼」（dial the extension）；合約語境指「展延、延長」", zh: "分機號碼；延長" },
          { w: "direct a call", pos: "v. 片語", grammar: "客服系統必考（＝ route / transfer a call 轉接電話）", zh: "轉接來電、引導" },
          { w: "billing inquiry", pos: "n. 片語", grammar: "inquiry（查詢、詢問，動詞為 inquire）", zh: "帳單查詢" }
        ],
        trapAlert: "⚠️ 語音選單題必考同義替換：busy assisting other callers ＝ occupied / nobody is available to take the call；遇到「選單裡沒列出的雜項」通常都歸在 press 5 (all other inquiries)！"
      },
      {
        id: "p1127-04",
        type: "listening",
        label: "🎧 11/27 Part 4 廣播廣告（旅行社方案與 party 一字多義）· Q4",
        audioSrc: "",
        audioScript: "W: Meetings, deadlines, emails—you work hard day in, day out! So when it's finally time for a getaway, don't cut corners. Visit Horizon Travel Agency! Our experienced advisors are ready to plan the trip of your dreams. Choose from five-day coastal cruises starting at $420 per person, week-long mountain ski packages, or two-night, fully inclusive city escapes from just $119. Located at the corner of Pine Street and Second Avenue, Horizon Travel has proudly served local travelers for over six years. Ask about our special group rates for parties of eight or more!",
        audioZh: "女：開會、截稿、回信——你日復一日辛苦工作！所以終於要出門度假時，千萬別省過頭委屈自己。快來地平線旅行社！我們經驗豐富的顧問隨時準備好為你規劃夢幻旅程。五天海岸郵輪每人 420 美元起、一週滑雪套裝行程，或兩晚全包式城市輕旅行只要 119 美元起。地平線旅行社位於松樹街與第二大道轉角，在地服務超過六年。八人以上同行還可洽詢團體優惠價！",
        q: "Who qualifies for special discounted rates at Horizon Travel Agency?",
        opts: [
          "A. Travelers who book flights six months ahead",
          "B. Groups consisting of at least eight people",
          "C. Residents who live along Pine Street",
          "D. Customers purchasing a second ski package"
        ],
        ans: 1,
        optionDetails: [
          "A. 提前六個月訂機票的旅客 — ❌ 六年是旅行社在地服務年資（over six years），非提前六個月。",
          "B. 至少八人組成的團體 — ✅ 正解！原文 special group rates for parties of eight or more（party ＝ 同行團體）精準對應！",
          "C. 住在松樹街的居民 — ❌ 松樹街是旅行社地址。",
          "D. 購買第二套滑雪行程的顧客 — ❌ 原文未提及第二套折扣。"
        ],
        vocabNotes: [
          { w: "cut corners", pos: "高頻慣用語", grammar: "字面「切掉轉角走捷徑」→ 為了省錢／省時間而「偷工減料、敷衍省過頭」", zh: "偷工減料、省過頭" },
          { w: "party", pos: "n. (一字多義)", grammar: "餐廳／旅遊必考：① 團體、一行人（a party of eight） ② 合約當事方（both parties） ③ 派對", zh: "一行人／團體；當事方；派對" },
          { w: "day in, day out", pos: "phr.", grammar: "＝ every single day continuously（日復一日地）", zh: "日復一日、每天不斷" },
          { w: "fully inclusive", pos: "adj.", grammar: "旅遊／報價超高頻（＝ all-inclusive 費用全包的）", zh: "全包式的、包含一切費用的" }
        ],
        trapAlert: "⚠️ 11/27 廣告超愛考的兩大地雷：① don't cut corners（別偷工減料／別太省） ② parties of eight or more（不是「八場派對」，而是「八人以上的團體」！）"
      },
      {
        id: "p1127-05",
        type: "grammar",
        label: "📖 11/27 文法實戰（Azar 動名詞清單 · 只接 V-ing 的高頻動詞）· Q5",
        q: "Because the shipping forecast predicts heavy storms along the coast, the logistics director recommended _______ the overseas shipment until Monday.",
        opts: [
          "A. postpone",
          "B. to postpone",
          "C. postponing",
          "D. postponed"
        ],
        ans: 2,
        optionDetails: [
          "A. postpone — ❌ recommend 後面若無受詞（人），不可接原形動詞。",
          "B. to postpone — ❌ recommend / suggest / consider / avoid / delay / postpone 都是「只接動名詞 V-ing」、絕不接 to V 的多益必考動詞！",
          "C. postponing — ✅ 正解！11/27 文法講義 Chart 14-11 核心規則：recommend + V-ing（建議延後…）。",
          "D. postponed — ❌ 過去分詞無法帶受詞 the overseas shipment。"
        ],
        vocabNotes: [
          { w: "只接 V-ing 的高頻動詞", pos: "必背清單", grammar: "admit / anticipate / appreciate / avoid / consider / delay / deny / enjoy / finish / mind / postpone / recommend / suggest / risk + V-ing", zh: "動名詞專屬動詞" },
          { w: "postpone", pos: "v.", grammar: "同義片語：put off（延後、推遲）；後面同樣接 V-ing！", zh: "延後、推遲" }
        ],
        trapAlert: "⚠️ 11/27 講義 Chart 14-11 必殺口訣：建議（recommend/suggest）、考慮（consider）、避免（avoid）、延後（delay/postpone）、感激（appreciate）→ 後面一律直接配 V-ing！"
      },
      {
        id: "p1127-06",
        type: "reading",
        label: "📄 11/27 閱讀實戰（破解「以偏概全 Overgeneralization」選項陷阱）· Q6",
        passageTitle: "培訓評估摘要 · Internal Pilot Report on Self-Paced E-Learning",
        passage: "<b>Training &amp; Development Brief — Q3 Pilot Findings</b><br>Over the past quarter, 60 employees across two regional offices participated in a pilot program comparing self-paced online workshops with traditional classroom sessions. Preliminary feedback indicates that <b>many participants appreciated the flexible schedule</b> of online modules, particularly those working in field sales. However, completion rates varied across departments, and several trainees noted that hands-on software troubleshooting remained easier in person.<br><br><b>Next Steps:</b> Because the sample size was limited to two branches, HR recommends conducting a broader trial next quarter before making any permanent changes to company-wide training policies.",
        q: "What can be inferred from the report?",
        opts: [
          "A. Every employee prefers online workshops over classroom sessions.",
          "B. Online training never helps staff learn technical software skills.",
          "C. HR wants more data before permanently revising training policies.",
          "D. Traditional classroom sessions will be discontinued immediately."
        ],
        ans: 2,
        optionDetails: [
          "A. 每位員工都偏好線上工作坊 — ❌ 經典「以偏概全（Overgeneralization）」陷阱！原文只說 many participants appreciated（許多人喜歡），絕非 Every（每個人）。",
          "B. 線上培訓從來無法幫助學習軟體技能 — ❌ 過度武斷陷阱（never）！原文只說實作排錯在實體課比較容易（easier），不是從來沒用。",
          "C. 人資部在永久修改培訓政策前希望蒐集更多數據 — ✅ 正解！原文 Because the sample size was limited... recommends conducting a broader trial next quarter 精準對應！",
          "D. 傳統實體課程將立即停辦 — ❌ 原文明確表示尚未要做任何永久變更（before making any permanent changes）。"
        ],
        vocabNotes: [
          { w: "overgeneralization", pos: "閱讀解題概念", grammar: "多益 Part 7 錯誤選項最常藏著極端字眼：always / never / every / all / completely / no one", zh: "以偏概全、過度推論" },
          { w: "preliminary", pos: "adj.", grammar: "preliminary findings / results（初步研究結果）", zh: "初步的、預備的" },
          { w: "hands-on", pos: "adj.", grammar: "hands-on training / experience（實作的、親身動手的）", zh: "實作的、親自參與的" }
        ],
        trapAlert: "⚠️ 11/27 閱讀課大絕招「抓極端字避雷」：Part 7 推論題選項若出現 every / never / always / immediately，90% 是以偏概全的陷阱選項，優先回原文核對限定詞（many / several / preliminary）！"
      }
    ]
  },
  {
    id: "photos-20261204",
    title: "實戰第 10 回（12/04 課堂 24 張照片完整主題擬真）· 6 題",
    date: "2026-12-09",
    sourceNote: "完整涵蓋 12/04 課堂 24 張照片的 6 大 Part 4 必考題材（城市導覽行程對調、製造工廠噪音安全規定、財經新聞工業產出、房地產客服語音、健康與法規片語 in line with / be of help、消費者假特價調查報告），100% 原創擬真考題！",
    driveLink: "",
    questions: [
      {
        id: "p1204-01",
        type: "listening",
        label: "🎧 12/04 Part 4 導覽公告（城市導覽與下午行程對調）· Q1",
        audioSrc: "",
        audioScript: "M: Good morning, everyone, and welcome to our historic harbor tour! I'm passing around the printed itinerary for today. We'll begin at the Old Customs House, a nineteenth-century landmark that survived the great storm of 1894, and then stroll along Harbor Avenue past several flagship stores. Please note one switch to our afternoon schedule: because several guests suggested avoiding a boat ride right after lunch, we've moved the harbor cruise from 1:00 PM to 3:30 PM, and we'll tour the Maritime Gallery at 1:00 PM instead. The cruise will conveniently finish right by the Pier Ferris Wheel.",
        audioZh: "男：各位早安，歡迎參加我們的歷史港灣導覽！我現在發下今天的紙本行程表。我們會從十九世紀的地標「舊海關大樓」出發——它是 1894 年大風暴中倖存的建築——接著沿著港灣大道散步經過幾家旗艦店。請注意下午行程有一項更動：因為有幾位貴賓建議避免剛吃完午餐就搭船，我們把港灣遊船從下午 1:00 改到下午 3:30，下午 1:00 改為參觀海事藝廊。遊船結束地點剛好就在碼頭摩天輪旁邊，非常方便。",
        q: "Why did the tour guide change the afternoon schedule?",
        opts: [
          "A. The Old Customs House is closed for repairs.",
          "B. Some participants preferred not to ride the boat immediately after lunch.",
          "C. The Pier Ferris Wheel is only open after 3:30 PM.",
          "D. The flagship stores along Harbor Avenue are holding a private sale."
        ],
        ans: 1,
        optionDetails: [
          "A. 舊海關大樓維修關閉 — ❌ 舊海關大樓是上午第一站，照常參觀。",
          "B. 部分團員不想剛吃完午餐就搭船 — ✅ 正解！原文 several guests suggested avoiding a boat ride right after lunch 精準對應！",
          "C. 碼頭摩天輪只在 3:30 後開放 — ❌ 只是說明遊船結束在摩天輪旁很方便。",
          "D. 旗艦店舉辦私人特賣 — ❌ 原文未提及特賣活動。"
        ],
        vocabNotes: [
          { w: "itinerary", pos: "n.", grammar: "旅遊／商務出差必背單字（printed itinerary 紙本行程表）", zh: "行程表、旅行計畫" },
          { w: "flagship store", pos: "n.", grammar: "品牌規模最大、最具代表性的門市（retail 高頻字）", zh: "旗艦店" },
          { w: "switch", pos: "n. / v.", grammar: "＝ change / swap（行程對調、切換）", zh: "更動、對調、切換" }
        ],
        trapAlert: "⚠️ 順便複習 11/27 動名詞文法：suggest + V-ing 與 avoid + V-ing 同時出現（suggested avoiding taking...）！"
      },
      {
        id: "p1204-02",
        type: "listening",
        label: "🎧 12/04 Part 4 廠區廣播（工廠機房噪音防護與強制規定）· Q2",
        audioSrc: "",
        audioScript: "W: Attention, all floor staff. Due to elevated noise levels inside the assembly machine room, every employee entering the area must wear the foam earplugs provided. Earplugs are stocked in the blue containers by each entrance and must be kept on at all times. Additionally, anyone remaining in the machine room for longer than 30 minutes is required to wear heavy-duty earmuffs, which are stored in the red containers next to the main door. These noise-control measures have been put in place to prevent hearing loss and are strictly mandatory.",
        audioZh: "女：各位現場同仁請注意。由於組裝機房內噪音分貝偏高，每位進入該區域的員工都必須配戴公司提供的泡棉耳塞。耳塞放在各入口處的藍色容器內，且必須全程配戴。此外，在機房內停留超過 30 分鐘的人員，必須配戴高效能耳罩，耳罩存放在主入口旁的紅色容器內。這些噪音管制措施是為了預防聽力受損而設立，屬於嚴格的強制規定。",
        q: "Where do the listeners most likely work?",
        opts: [
          "A. At a retail department store",
          "B. At a manufacturing plant",
          "C. At a medical clinic",
          "D. At a travel agency"
        ],
        ans: 1,
        optionDetails: [
          "A. 百貨零售業 — ❌ 不會有組裝機房與高分貝耳罩規定。",
          "B. 製造工廠 — ✅ 正解！關鍵字 assembly machine room（組裝機房）、floor staff（產線人員）、earplugs / earmuffs（防噪音護具）直接指向 Manufacturing（製造業）！",
          "C. 醫療診所 — ❌ 原文只是提到預防聽力受損（prevent hearing loss），並非醫療機構。",
          "D. 旅行社 — ❌ 情境完全不符。"
        ],
        vocabNotes: [
          { w: "put ... in place", pos: "phr.", grammar: "商務政策必考（put safety measures in place 實施／建立安全措施）", zh: "實施、建立（制度／措施）" },
          { w: "mandatory", pos: "adj.", grammar: "＝ compulsory / required（強制性的、必須的），反義詞 optional（選填的）", zh: "強制的、規定的" },
          { w: "at all times", pos: "phr.", grammar: "安全規定超高頻片語（＝ always，全程、隨時）", zh: "隨時、全程" }
        ],
        trapAlert: "⚠️ 12/04 產業推論題必考：聽到 assembly / machine room / earplugs / noise control → 秒選 Manufacturing（製造業）；同時分清藍色箱（耳塞）vs 紅色箱（超過 30 分鐘戴耳罩）！"
      },
      {
        id: "p1204-03",
        type: "listening",
        label: "🎧 12/04 Part 4 財經新聞（工業產出回升與消費需求）· Q3",
        audioSrc: "",
        audioScript: "W: In tonight's business bulletin, our top story is a welcome rebound in industrial production, which climbed 2.4 percent from the previous month. The latest figures from the National Economic Statistics Bureau bring relief to domestic manufacturers struggling with softer overseas exports. Marking the first monthly increase in half a year, the report lifted market confidence, with corporate bond prices recovering slightly by the closing bell. Analysts expect the upward trend to hold ahead of next week's global trade summit, in line with rising consumer demand heading into the year-end holiday season.",
        audioZh: "女：今晚財經快訊的頭條新聞，是工業產出迎來令人欣喜的反彈，較上月攀升 2.4%。國家經濟統計局最新數據，讓飽受海外出口疲軟所苦的國內製造商鬆了一口氣。這份報告創下半年來首次月增長，提振了市場信心，公司債價格在收盤時微幅回升。分析師預期在下週全球貿易高峰會前，這股上升趨勢將持續維持，並與年底假期旺季攀升的消費需求一致。",
        q: "What is the news bulletin mainly about?",
        opts: [
          "A. A merger between two overseas exporters",
          "B. A recent increase in industrial output",
          "C. The cancellation of next week's trade summit",
          "D. A sharp drop in year-end holiday shopping"
        ],
        ans: 1,
        optionDetails: [
          "A. 兩家海外出口商的合併 — ❌ 原文未提及併購（merger）。",
          "B. 工業產出近期出現成長 — ✅ 正解！開頭第一句 top story is a welcome rebound in industrial production（industrial production ＝ industrial output）直接破題！",
          "C. 下週貿易高峰會取消 — ❌ 高峰會如期舉行（ahead of next week's summit）。",
          "D. 年底假期消費暴跌 — ❌ 原文說是 rising consumer demand（消費需求攀升）。"
        ],
        vocabNotes: [
          { w: "industrial production", pos: "n. 片語", grammar: "財經新聞必考同義詞：production ＝ output（產出、產量）", zh: "工業產出" },
          { w: "ahead of", pos: "prep.", grammar: "時間上「在…之前」（ahead of next week's summit）；進度上「超前」（ahead of schedule）", zh: "在…之前；超前" },
          { w: "in line with", pos: "prep. 片語", grammar: "多益 Part 5/6/7 超高頻片語（＝ consistent with 符合、與…一致）", zh: "符合、與…一致" }
        ],
        trapAlert: "⚠️ Part 4 新聞主旨題黃金法則：90% 的主旨答案就在開頭前兩句（our top story is...）！記住同義替換：production ＝ output、climbed / rebound ＝ increase。"
      },
      {
        id: "p1204-04",
        type: "listening",
        label: "🎧 12/04 Part 4 客服語音（房地產仲介服務與等候指示）· Q4",
        audioSrc: "",
        audioScript: "W: Thank you for calling Crestview Realty, the region's trusted partner for residential and commercial property services. Whether you are looking to buy or rent a home, or hoping to sell or lease office space, our award-winning team is here to assist you. You can find answers to frequently asked questions, locate a nearby branch, or book an appointment online anytime at crestviewrealty.com. Alternatively, if your inquiry is urgent and you prefer to speak with an agent right away, please continue to hold and the next available representative will be with you shortly.",
        audioZh: "女：感謝您致電 Crestview 房產公司，本區最值得信賴的住宅與商用不動產服務夥伴。無論您想買房、租屋，或是出售、出租辦公空間，我們屢獲殊榮的團隊都竭誠為您服務。您隨時可上 crestviewrealty.com 查詢常見問題、尋找鄰近分行或線上預約。或者，若您的詢問非常緊急且希望立刻與專員通話，請繼續在線上等候，下一位有空的專員將盡快為您接聽。",
        q: "What should a caller with an urgent question do?",
        opts: [
          "A. Visit the nearest branch in person",
          "B. Leave a voicemail after the tone",
          "C. Wait on the line for an agent",
          "D. Send an inquiry through the website"
        ],
        ans: 2,
        optionDetails: [
          "A. 親自前往最近的分行 — ❌ 網站可查分行地址，但緊急詢問並非叫他跑一趟。",
          "B. 嗶聲後留言 — ❌ 原文未提及語音信箱留言。",
          "C. 在線上繼續等候專員接聽 — ✅ 正解！原文 if your inquiry is urgent... please continue to hold 完美同義替換為 wait on the line！",
          "D. 透過網站寄送詢問 — ❌ 網站是給一般常見問題與預約用的，緊急者請直接線上等候。"
        ],
        vocabNotes: [
          { w: "lease", pos: "v. / n.", grammar: "不動產必考字：v. 出租／承租（lease office space）；n. 租約（sign a lease）", zh: "出租、租賃；租約" },
          { w: "Alternatively", pos: "adv.", grammar: "轉折副詞放句首，用來提出「另一個替代方案」（＝ Or instead）", zh: "或者、作為另一種選擇" },
          { w: "continue to hold", pos: "phr.", grammar: "電話用語超高頻同義組：hold / stay on the line ＝ wait on the line（請稍候別掛斷）", zh: "繼續線上等候" }
        ],
        trapAlert: "⚠️ 看到 property services / buy, rent, sell, or lease → 立刻判斷是 Real Estate Agency（房地產公司）；聽到 continue to hold → 秒選 wait on the line！"
      },
      {
        id: "p1204-05",
        type: "grammar",
        label: "📖 12/04 文法實戰（of + 抽象名詞 ＝ 形容詞＆健康飲食字彙）· Q5",
        q: "According to the corporate wellness seminar, restricting the daily intake of processed sugars can be _______ great help in maintaining steady energy levels.",
        opts: [
          "A. of",
          "B. for",
          "C. with",
          "D. at"
        ],
        ans: 0,
        optionDetails: [
          "A. of — ✅ 正解！多益正式書信與報告必考結構：be of (great) help ＝ be (very) helpful（大有幫助）！同理 be of importance ＝ be important、be of value ＝ be valuable！",
          "B. for — ❌ 無法構成「非常有幫助的」修飾語結構。",
          "C. with — ❌ 介系詞搭配錯誤。",
          "D. at — ❌ 介系詞搭配錯誤。"
        ],
        vocabNotes: [
          { w: "be of + 抽象名詞", pos: "高分必考結構", grammar: "of great help (＝ very helpful) / of great importance (＝ very important) / of no use (＝ useless)", zh: "非常有幫助／重要性／價值" },
          { w: "restrict the intake of", pos: "v. 片語", grammar: "健康報告高頻搭配：restrict（限制）＋ intake（攝取量）", zh: "限制…的攝取量" },
          { w: "processed food", pos: "n.", grammar: "形容詞 processed（經過加工處理的）", zh: "加工食品" }
        ],
        trapAlert: "⚠️ 12/04 講義亮點結構：看到「be ___ great help / importance / value / benefit」，直接秒選介系詞 of！"
      },
      {
        id: "p1204-06",
        type: "reading",
        label: "📄 12/04 閱讀實戰（消保組織調查超市「假特價」報告）· Q6",
        passageTitle: "消費調查簡報 · Consumer Watch Six-Month Pricing Audit",
        passage: "<b>Consumer Watch Bulletin — Are Supermarket \"Bargains\" Really Cheaper?</b><br>We have just concluded a six-month investigation monitoring prices across five major supermarket chains, and our findings show that not all discounts are what they appear. In several cases, \"family-size value packs\" of cooking oil cost 18 percent more per liter than standard bottles, and certain \"two-for-one\" promotions priced items higher than buying two units separately a month earlier.<br><br>In one notable example, a frozen meal brand quietly raised its regular price for four weeks, then lowered it slightly while <b>prominently displaying</b> bright \"Special Offer\" tags—still above its original price. Because misleading discount claims may be <b>in breach of</b> federal consumer regulations, we are submitting our full report to the Fair Trade Commission this week. We'll <b>keep you posted</b> on their response.",
        q: "What action will Consumer Watch take next?",
        opts: [
          "A. Launch its own chain of discount supermarkets",
          "B. Forward its investigation findings to a government regulatory agency",
          "C. Offer refunds to shoppers who bought family-size cooking oil",
          "D. Ask frozen-meal brands to redesign their bright price tags"
        ],
        ans: 1,
        optionDetails: [
          "A. 開設自己的折扣超市 — ❌ 原文未提及。",
          "B. 將調查結果提交給政府監管機構 — ✅ 正解！原文 submitting our full report to the Fair Trade Commission（公平交易委員會）精準對應 forward findings to a regulatory agency！",
          "C. 退款給買大包裝油的顧客 — ❌ 消保組織負責監測與通報，並非退款單位。",
          "D. 要求冷凍食品重設標籤顏色 — ❌ 重點是虛假降價違反法規，非標籤顏色設計。"
        ],
        vocabNotes: [
          { w: "prominently displayed", pos: "adv. + p.p.", grammar: "廣告／賣場超高頻搭配：prominently（醒目地、顯眼地）", zh: "醒目地展示／張貼" },
          { w: "in breach of", pos: "prep. 片語", grammar: "＝ in violation of（違反法規／合約），法律與消保閱讀必考！", zh: "違反（法規／合約）" },
          { w: "keep sb posted", pos: "phr.", grammar: "商務電郵與新聞結尾超常用（＝ keep sb updated / informed）", zh: "隨時向某人更新最新消息" }
        ],
        trapAlert: "⚠️ 12/04 消保報告三大必背高分語塊：prominently displayed（醒目展示）、in breach of regulations（違反規定）、keep you posted（隨時回報最新進展）！"
      }
    ]
  },
  {
    id: "photos-20261205-a",
    title: "實戰第 11 回（12/05 上半場：聽力弦外之音＋被動不定詞／動名詞）· 6 題",
    date: "2026-12-09",
    sourceNote: "整合 12/05（79 張照片）上半場精華：Part 3/4 弦外之音三大必考慣用語（out of my hands、blown away、believe it or not）＋ Azar Ch15 被動不定詞（to be p.p.）、被動動名詞（being p.p.）與使役動詞（make / get），100% 原創擬真考題！",
    driveLink: "",
    questions: [
      {
        id: "p1205a-01",
        type: "listening",
        label: "🎧 12/05 聽力弦外之音 ①（out of my hands 與帳單爭議轉接）· Q1",
        audioSrc: "",
        audioScript: "M: Hello, I'm calling about invoice #4821. I was charged a $45 late fee, even though I paid online two days before the deadline. Could you remove that charge?\nW: Let me pull up your account... I see your payment arrived on time, Mr. Park. Normally I could waive a fee like this, but since the billing cycle closed yesterday, the situation is out of my hands now.\nM: Oh, I see. Who can help me get it resolved?\nW: I'll transfer you directly to David in our Payment Options department—he has supervisor clearance to issue a credit.",
        audioZh: "男：您好，我打來詢問 4821 號帳單。我明明在截止日前兩天就線上付款了，卻被收了 45 美元逾期費。請問可以幫我取消這筆費用嗎？\n女：我幫您調出帳號看看… Park 先生，我看到您的款項準時入帳了。平常這類費用我都能直接減免，但因為帳單週期昨天已經結算，這件事現在不在我的權限範圍內了。\n男：喔，原來如此。那請問誰能幫我處理？\n女：我直接幫您轉接付款方案部門的 David——他有主管權限可以開立折讓退費。",
        q: "What does the woman mean when she says, \"the situation is out of my hands now\"?",
        opts: [
          "A. She lost the customer's payment receipt.",
          "B. She no longer has the authority to fix the charge herself.",
          "C. The late fee has already been refunded to his account.",
          "D. She refuses to check the details of his invoice."
        ],
        ans: 1,
        optionDetails: [
          "A. 她弄丟了顧客的付款收據 — ❌ 她已清楚看到款項準時入帳。",
          "B. 她已經沒有權限親自處理這筆費用 — ✅ 正解！out of my hands ＝「超出我的掌控／無能為力（has no control / authority over the matter）」，多益 Part 3 弦外之音超高頻！",
          "C. 逾期費已經退還 — ❌ 還需要轉給 David 處理。",
          "D. 她拒絕核對帳單 — ❌ 她已經查過帳號且態度積極協助轉接。"
        ],
        vocabNotes: [
          { w: "out of one's hands", pos: "聽力高頻慣用語", grammar: "＝ beyond one's control（超出掌控、愛莫能助、不在權限內）", zh: "無法控制、不在權限內" },
          { w: "waive a fee", pos: "v. 片語", grammar: "客服／銀行必考：waive（免除、放棄收取費用）", zh: "免除費用" }
        ],
        trapAlert: "⚠️ 12/05 講義必殺弦外之音：聽到 \"It's out of my hands\" 千萬別照字面翻「掉出我手心」，標準答案就是「no control / no authority」！ "
      },
      {
        id: "p1205a-02",
        type: "listening",
        label: "🎧 12/05 聽力弦外之音 ②（blown away 與研討會場地技術準備）· Q2",
        audioSrc: "",
        audioScript: "M: Good afternoon, everyone, and welcome back from lunch! I hope you all enjoyed this morning's keynote talk on digital transformation—I was completely blown away by the live product demo. Before our 2:00 PM breakout sessions begin, please note one brief delay: our technical crew is still testing the microphones in Room 220, where the panel discussion \"Managing Workplace Change\" will take place. Please wait in the lobby for about ten minutes until we give the all-clear. All other workshops in Rooms 205 and 218 will start right on time.",
        audioZh: "男：各位午安，歡迎午休回來！希望大家喜歡今天早上關於數位轉型的專題演講——我完全被現場的產品示範給驚豔到了。在下午 2:00 分組場次開始前，請注意一項短暫延誤：技術人員還在 220 室測試麥克風，該教室將舉行「管理職場變革」座談會。請先在大廳稍候約十分鐘，直到我們通知可以入場。205 室和 218 室的其他工作坊都將準時開始。",
        q: "What does the speaker imply when he says he was \"blown away\"?",
        opts: [
          "A. He was confused by the technical terminology.",
          "B. He was extremely impressed by the demonstration.",
          "C. He was frustrated by the microphone delay.",
          "D. He was unable to attend the morning keynote."
        ],
        ans: 1,
        optionDetails: [
          "A. 他對技術術語感到困惑 — ❌ 語氣是正向讚嘆，非困惑。",
          "B. 他對這場示範感到極度驚豔佩服 — ✅ 正解！be blown away ＝「非常驚豔、大受震撼（very impressed）」，多益 Part 4 弦外之音經典考點！",
          "C. 他對麥克風延誤感到沮喪 — ❌ blown away 是用來形容早上的 product demo。",
          "D. 他沒參加早上演講 — ❌ 他親眼看了示範並大力稱讚。"
        ],
        vocabNotes: [
          { w: "be blown away", pos: "聽力高頻慣用語", grammar: "＝ be amazed / very impressed（令人驚豔不已）", zh: "大感驚豔、佩服得五體投地" },
          { w: "panel discussion", pos: "n.", grammar: "研討會四大常見場次：keynote（專題演講）、workshop（工作坊）、panel discussion（專家座談會）、breakout session（分組討論）", zh: "專家座談會、小組討論" }
        ],
        trapAlert: "⚠️ 12/05 手寫筆記重點：be blown away ≠ 被風吹走，在職場聽力幾乎一律考「very impressed（非常驚豔）」！"
      },
      {
        id: "p1205a-03",
        type: "listening",
        label: "🎧 12/05 聽力弦外之音 ③（believe it or not 與演講決賽名單）· Q3",
        audioSrc: "",
        audioScript: "W: Welcome to the finals of the Annual Regional Public Speaking Competition! Tonight, four talented finalists will take the stage to present topics ranging from urban wildlife to the secrets of prime numbers. Believe it or not, all four of tonight's competitors are still full-time university students—even though their research rivals that of seasoned professionals. Up first tonight is Ashley Lin, who will open the evening with her talk on conserving endangered coastal birds. Please give her a warm round of applause!",
        audioZh: "女：歡迎來到年度區域公開演講大賽總決賽！今晚四位才華洋溢的決賽選手將登台發表主題，範圍涵蓋都市野生動物到質數的奧秘。信不信由你，今晚四位參賽者全都是全職大學生——儘管他們的研究水準堪比資深專家。今晚第一位上場的是 Ashley Lin，她將以「保育瀕危海岸鳥類」為題揭開序幕。請給她熱烈掌聲！",
        q: "Why does the speaker say \"believe it or not\"?",
        opts: [
          "A. To suggest that the competitors' research is unreliable",
          "B. To introduce a surprising fact that is actually true",
          "C. To remind the audience to vote honestly",
          "D. To question whether the finalists are from the same university"
        ],
        ans: 1,
        optionDetails: [
          "A. 暗示研究不可靠 — ❌ 她稱讚研究水準堪比專家（rivals seasoned professionals）。",
          "B. 引出一個令人驚訝但千真萬確的事實 — ✅ 正解！believe it or not 用來鋪陳「雖然很難相信，但真的是如此（true, but surprising）」！",
          "C. 提醒觀眾誠實投票 — ❌ 原文未提及投票。",
          "D. 質疑選手是否同校 — ❌ 原文只是驚訝他們全都是大學生。"
        ],
        vocabNotes: [
          { w: "believe it or not", pos: "聽力高頻片語", grammar: "用於引導「令人意外的真實資訊」（true, but surprising）", zh: "信不信由你、說出來你可能不信" },
          { w: "finalist", pos: "n.", grammar: "進入總決賽的入圍選手（final + -ist）", zh: "決賽選手、入圍者" },
          { w: "seasoned", pos: "adj.", grammar: "形容職場人時指「經驗老到的、資深的」（seasoned professionals）", zh: "資深的、老練的" }
        ],
        trapAlert: "⚠️ 看到弦外之音題問 \"believe it or not\"，標準正解結構就是「something that is true, but surprising」！"
      },
      {
        id: "p1205a-04",
        type: "grammar",
        label: "📖 12/05 文法實戰（Azar Ch15-4 被動不定詞 to be + p.p.）· Q4",
        q: "After submitting her updated portfolio, Ms. Gomez hopes _______ for the newly created creative director position.",
        opts: [
          "A. to consider",
          "B. to be considered",
          "C. considering",
          "D. being considered"
        ],
        ans: 1,
        optionDetails: [
          "A. to consider — ❌ 主動不定詞，後方沒有受詞；Ms. Gomez 是希望「被納入考量」。",
          "B. to be considered — ✅ 正解！12/05 第 5 週講義重點：hope / want / expect / be supposed ＋ 被動不定詞 to be + p.p.（希望被考慮）！",
          "C. considering — ❌ hope 後面只接不定詞（to V），不接動名詞。",
          "D. being considered — ❌ hope 後不接動名詞。"
        ],
        vocabNotes: [
          { w: "hope / want / expect + to be p.p.", pos: "被動不定詞", grammar: "主詞是「動作承受者」時，不定詞必須改為被動 to be + p.p.（例：is supposed to be delivered）", zh: "希望／預期被…" }
        ],
        trapAlert: "⚠️ 12/05 講義解題 2 步驟：① 先看前面動詞配 to V 還是 V-ing（hope → to V） ② 再看空格後有沒有受詞：沒受詞表被動 → 立刻選 to be + p.p.！"
      },
      {
        id: "p1205a-05",
        type: "grammar",
        label: "📖 12/05 文法實戰（Azar Ch15-4 被動動名詞 being + p.p.）· Q5",
        q: "During quarterly board reviews, the chief financial officer does not appreciate _______ in the middle of his revenue presentation.",
        opts: [
          "A. interrupting",
          "B. to interrupt",
          "C. being interrupted",
          "D. to be interrupted"
        ],
        ans: 2,
        optionDetails: [
          "A. interrupting — ❌ 主動動名詞，意思是「打斷別人」，但財務長是不喜歡「被打斷」。",
          "B. to interrupt — ❌ appreciate 只接動名詞 V-ing，不接不定詞 to V。",
          "C. being interrupted — ✅ 正解！appreciate ＋ 被動動名詞 being + p.p.（不喜歡被插話打斷），12/05 講義 Practice 6 核心題型！",
          "D. to be interrupted — ❌ appreciate 後不可接不定詞。"
        ],
        vocabNotes: [
          { w: "appreciate / mind / avoid + being p.p.", pos: "被動動名詞", grammar: "同樣適用於介系詞後：in danger of being canceled / kept her from being admitted", zh: "（不喜歡／介意／避免）被…" }
        ],
        trapAlert: "⚠️ 同樣 2 步驟秒殺：appreciate / mind / 介系詞（from / of / instead of）後面必接 V-ing → 語意是被動 → 直接鎖定 being + p.p.！"
      },
      {
        id: "p1205a-06",
        type: "grammar",
        label: "📖 12/05 文法實戰（使役動詞 get vs make ＆ stop 用法）· Q6",
        q: "Before the regional audit began, the branch manager got the senior accountant _______ every expense receipt from the third quarter.",
        opts: [
          "A. verify",
          "B. to verify",
          "C. verifying",
          "D. verified"
        ],
        ans: 1,
        optionDetails: [
          "A. verify — ❌ make / have / let + 人 + 原形 V；但使役動詞 get + 人 必須接 to V！",
          "B. to verify — ✅ 正解！12/05 講義 Ch15 經典陷阱：get + 人 + to V（請／說服某人去做某事），如 got Barbara to let me borrow！",
          "C. verifying — ❌ get + 人 不接現在分詞表請託任務。",
          "D. verified — ❌ 後方已有受詞 every expense receipt，代表會計師是「主動去核對」，不用被動 p.p.。"
        ],
        vocabNotes: [
          { w: "get + 人 + to V", pos: "使役動詞必考對比", grammar: "① make / have / let + 人 + 原形 V ② get + 人 + to V ③ have / get + 物 + p.p.", zh: "請／說服某人去做…" }
        ],
        trapAlert: "⚠️ 12/05 講義 Ch15 使役黃金鐵三角：make/have/let 人＋原V；get 人＋to V；have/get 物＋p.p.！背熟這三條保證不掉坑！"
      }
    ]
  },
  {
    id: "photos-20261205-b",
    title: "實戰第 12 回（12/05 下半場：三大子句總複習・185 張照片完美收官！）· 6 題",
    date: "2026-12-09",
    sourceNote: "整合 12/05（79 張照片）下半場壓軸精華：Azar Ch13 非限定關代（逗號後禁用 that）、Ch12 名詞子句（whether or not 放句首、whoever vs whomever）、Ch16–19 連接詞與副詞（otherwise、in spite of、in the event that）＋機場航班異動閱讀，185 張課堂照片 100% 圓滿收官！",
    driveLink: "",
    questions: [
      {
        id: "p1205b-01",
        type: "grammar",
        label: "📖 12/05 文法實戰（Ch13-10 非限定關代：逗號後絕不用 that）· Q1",
        q: "A research grant of $1.5 million was awarded to Dr. Patel, _______ has spent a decade developing biodegradable packaging.",
        opts: [
          "A. that",
          "B. whom",
          "C. who",
          "D. which"
        ],
        ans: 2,
        optionDetails: [
          "A. that — ❌ 多益三大鐵律之一：逗號後面（非限定用法）絕對不能用 that！",
          "B. whom — ❌ 空格後直接接動詞 has spent，缺少的是主詞，應選主格 who 而非受格 whom。",
          "C. who — ✅ 正解！先行詞 Dr. Patel 是專有名詞（人），逗號後補述說明且缺主詞，唯一正解 who！",
          "D. which — ❌ which 指事物，不能指人 Dr. Patel。"
        ],
        vocabNotes: [
          { w: ", who / , which", pos: "非限定關係子句", grammar: "逗號後的關代「禁用 that、不可省略」；指人用 who/whom，指物或整句話用 which", zh: "（逗號後補述）關係代名詞" }
        ],
        trapAlert: "⚠️ 12/05 講義 Chart 13-10 秒殺鐵律：看到空格前面有逗號「,」，立刻先把 that 劃掉！再看先行詞是人（who）還是物（which）。"
      },
      {
        id: "p1205b-02",
        type: "grammar",
        label: "📖 12/05 文法實戰（Ch12 名詞子句放句首：Whether or not）· Q2",
        q: "_______ an applicant has prior overseas experience is one of the key factors the hiring committee evaluates.",
        opts: [
          "A. If",
          "B. Whether or not",
          "C. That whether",
          "D. What"
        ],
        ans: 1,
        optionDetails: [
          "A. If — ❌ 表「是否」的名詞子句放在「句首當主詞」時，絕對不能用 If！",
          "B. Whether or not — ✅ 正解！12/05 講義 Ch12 重點：Whether (or not) + 完整子句 可以放句首當主詞，且視為單數（配單數動詞 is）！",
          "C. That whether — ❌ 兩個從屬連接詞不可重複疊用。",
          "D. What — ❌ 後方子句 an applicant has prior overseas experience 主詞受詞完整，不缺名詞，不能用 What。"
        ],
        vocabNotes: [
          { w: "Whether (or not) + S + V", pos: "名詞子句主詞", grammar: "放句首當主詞只能用 Whether，不可用 If；整個子句當單數主詞配單數動詞", zh: "無論是否…" }
        ],
        trapAlert: "⚠️ 12/05 講義 Ch12 必考對比：表「是否」當受詞時 if / whether 皆可，但「放句首當主詞」或「介系詞後面」只能用 Whether！"
      },
      {
        id: "p1205b-03",
        type: "grammar",
        label: "📖 12/05 文法實戰（Ch12 名詞子句：whoever vs whomever）· Q3",
        q: "The scholarship foundation does not grant funding simply to _______ submits an application first; every proposal must pass a peer review.",
        opts: [
          "A. whoever",
          "B. whomever",
          "C. who",
          "D. whichever"
        ],
        ans: 0,
        optionDetails: [
          "A. whoever — ✅ 正解！超高難度必考題！雖然前面有介系詞 to，但空格在後面子句「___ submits an application first」裡擔任「主詞」，所以必須選主格 whoever（＝ anyone who）！",
          "B. whomever — ❌ 最大視覺陷阱！看到介系詞 to 別衝動選受格，必須看空格在「後面子句」的格位（缺主詞 → whoever）。",
          "C. who — ❌ 語意上需要「無論是誰（anyone who）」的複合關代 whoever。",
          "D. whichever — ❌ 用於有限範圍內的選擇（哪一個），此處泛指任何人。"
        ],
        vocabNotes: [
          { w: "whoever vs whomever", pos: "複合關係代名詞", grammar: "口訣「看後面不看前面」：後面直接接動詞（缺主詞）→ whoever；後面有主詞＋及物動詞（缺受詞）→ whomever", zh: "無論是誰、任何…的人" }
        ],
        trapAlert: "⚠️ 12/05 講義 Ch12 Q19 魔王題口訣：介系詞後遇 whoever / whomever，「只看後面子句缺什麼」——後面直接是動詞 submits，缺主詞就大膽選 whoever！"
      },
      {
        id: "p1205b-04",
        type: "grammar",
        label: "📖 12/05 文法實戰（Ch16-19 連接副詞：Otherwise 否則）· Q4",
        q: "All lab technicians must seal the chemical storage drums immediately after use; _______, the samples will lose their stability within minutes.",
        opts: [
          "A. consequently",
          "B. otherwise",
          "C. nonetheless",
          "D. furthermore"
        ],
        ans: 1,
        optionDetails: [
          "A. consequently — ❌ 「因此、結果」（順向因果），語意相反。",
          "B. otherwise — ✅ 正解！連接副詞「否則、不然的話」，放分號後＋逗號前（; otherwise,），引出沒做到前句條件的負面後果！",
          "C. nonetheless — ❌ 「儘管如此」（轉折讓步，＝ nevertheless），語意不合。",
          "D. furthermore — ❌ 「此外、而且」（遞進補充），語意不合。"
        ],
        vocabNotes: [
          { w: "otherwise", pos: "連接副詞", grammar: "標點辨識：前有分號或句號、後有逗號（; otherwise,）；表「否則」", zh: "否則、不然的話" },
          { w: "nonetheless / nevertheless", pos: "連接副詞", grammar: "兩者完全同義，皆表「儘管如此、然而」", zh: "儘管如此、然而" }
        ],
        trapAlert: "⚠️ 12/05 講義 Ch16–19 連接詞辨識：看到「必須做 A；___，就會發生壞事 B」→ 秒選 otherwise（否則）！"
      },
      {
        id: "p1205b-05",
        type: "grammar",
        label: "📖 12/05 文法實戰（Ch16-19 介系詞 vs 連接詞：In spite of / Unless / In the event that）· Q5",
        q: "_______ the severe winter storm warning along the northern highway, our regional logistics team decided not to cancel the morning delivery.",
        opts: [
          "A. Even though",
          "B. In spite of",
          "C. Unless",
          "D. In the event that"
        ],
        ans: 1,
        optionDetails: [
          "A. Even though — ❌ 從屬連接詞「雖然」，後面必須接完整句子（S + V），但逗號前只有名詞片語 the severe winter storm warning（無動詞）！",
          "B. In spite of — ✅ 正解！介系詞片語「儘管（＝ Despite）」，後面直接接名詞片語，與後句「決定不取消配送」形成讓步轉折！",
          "C. Unless — ❌ 連接詞「除非」，後接句子且語意不合。",
          "D. In the event that — ❌ 連接詞「萬一、如果」（＝ if），後接完整句子，非名詞片語。"
        ],
        vocabNotes: [
          { w: "In spite of / Despite + N", pos: "讓步介系詞", grammar: "切記：Despite 後面絕不加 of！In spite of ＝ Despite", zh: "儘管、雖然" },
          { w: "in the event that + S + V", pos: "條件連接詞", grammar: "對比多益 G：in the event of + N（介系詞）vs in the event that + S + V（連接詞）", zh: "萬一、如果" }
        ],
        trapAlert: "⚠️ 12/05 講義 Practice 17 終極鐵律：先看逗號前有沒有動詞！沒動詞 → 找介系詞（In spite of / Despite / Because of）；有動詞 → 找連接詞（Even though / Unless / In the event that）！"
      },
      {
        id: "p1205b-06",
        type: "reading",
        label: "📄 12/05 閱讀實戰（機場航班延誤與登機門異動公告）· Q6",
        passageTitle: "機場旅客公告 · Departure Gate & Flight Delay Notice",
        passage: "<b>Pacific Air — Passenger Advisory (Terminal 2)</b><br>We sincerely apologize for the delay to <b>Flight ML952</b> bound for Sydney, originally scheduled to board at 10:15 AM. Due to an extended aircraft inspection, boarding has been rescheduled to 11:05 AM.<br><br><b>Updated Gate Assignment:</b><br>• Flight MA527 (Bangkok) — Gate 16 (On Time)<br>• <b>Flight ML952 (Sydney) — Gate 12 (Delayed; moved from Gate 14)</b><br>• Flight LM599 (Singapore) — Gate 19 (Boarding Now)<br><br>All passengers traveling on Flight ML952 are requested to <b>check the overhead display screens</b> periodically and listen for further announcements. Complimentary refreshment vouchers are available at the Gate 12 service desk.",
        q: "According to the notice, what are passengers on Flight ML952 asked to do?",
        opts: [
          "A. Proceed to Gate 19 immediately for boarding",
          "B. Monitor the departure display screens and listen for updates",
          "C. Rebook their tickets for Flight MA527 to Bangkok",
          "D. Return to the main check-in counter at Terminal 1"
        ],
        ans: 1,
        optionDetails: [
          "A. 立刻前往 19 號登機門登機 — ❌ Gate 19 是飛新加坡的 LM599，張冠李戴陷阱！",
          "B. 留意航班顯示螢幕並聽取最新廣播 — ✅ 正解！原文 check the overhead display screens periodically and listen for further announcements 精準對應！",
          "C. 改訂飛曼谷的 MA527 — ❌ 原文未要求改訂其他航線。",
          "D. 回到第一航廈報到櫃檯 — ❌ 免費餐券是在第二航廈的 Gate 12 服務台領取。"
        ],
        vocabNotes: [
          { w: "bound for", pos: "adj. 片語", grammar: "航空／鐵路必考：Flight ML952 bound for Sydney（飛往雪梨的班機）", zh: "開往…、飛往…" },
          { w: "overhead display screen", pos: "n.", grammar: "機場聽力與閱讀必備字（航班資訊螢幕）", zh: "上方資訊顯示螢幕" },
          { w: "complimentary", pos: "adj.", grammar: "多益必背字：免費贈送的（complimentary refreshment vouchers 免費點心券）", zh: "免費的、贈送的" }
        ],
        trapAlert: "⚠️ 恭喜完成 185 張課堂照片全系列！機場表格題防雷要訣：先對準「航班號碼（ML952）→ 對應登機門（Gate 12）」，千萬別看錯行誤選成隔壁航班！"
      }
    ]
  }
];
