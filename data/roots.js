/* ==========================================================================
   U8 · 字首・字根・字尾單字記憶資料庫 (data/roots.js)
   --------------------------------------------------------------------------
   ★ 融會貫通自 ClarkHuang老師「字首字根字尾 15 字」全系列、Jennifer「mit 字根 11 字」、
     JS 愛功英文「高效單字記憶法」與尚老師詞類秒殺重點！
   ★ 每個字根附「拆解邏輯 + 多益衍生詞族 + 必要外部影片詳解連結」。
   ========================================================================== */

window.TOEIC_ROOTS = [
  {
    id: "rt-mit",
    root: "mit / miss",
    meaning: "送、派遣（send）",
    hot: true,
    note: "🔥 跨影片重複王！多益商業英文超高頻字根，背 1 個字根一次收割 11 個必考字！",
    videos: [
      { label: "Jennifer：7分鐘熟記11個 mit 字根", url: "https://youtu.be/e8i2wBOFdX8" },
      { label: "Clark：dismiss 拆解", url: "https://youtu.be/179weUsT8So" },
      { label: "Clark：remit 拆解", url: "https://youtu.be/77kIFKJZac0" }
    ],
    words: [
      { w: "submit", split: "sub (往下) + mit (送)", pos: "v.", zh: "提交、呈交（報告/申請）", ex: "Please submit the proposal by Friday.", exzh: "請在週五前提交提案。" },
      { w: "dismiss", split: "dis (分開/走) + miss (送)", pos: "v.", zh: "解散、解僱、駁回", ex: "The manager dismissed the rumor immediately.", exzh: "經理立刻駁斥了這項謠言。" },
      { w: "remit", split: "re (回) + mit (送)", pos: "v.", zh: "匯款、寄錢；寬恕、免除", ex: "Please remit payment within 14 business days.", exzh: "請在 14 個工作天內匯款。" },
      { w: "permit", split: "per (貫穿/完全) + mit (送)", pos: "v. / n.", zh: "v. 允許 / n. 許可證（parking permit）", ex: "Visitors must display a parking permit.", exzh: "訪客必須出示停車許可證。" },
      { w: "admit", split: "ad (朝向) + mit (送)", pos: "v.", zh: "承認；准許進入（admission 門票）", ex: "He admitted making a calculation error.", exzh: "他承認犯了計算錯誤。" },
      { w: "commit", split: "com (共同/完全) + mit (送)", pos: "v.", zh: "致力於（be committed to V-ing）；承諾", ex: "We are committed to reducing carbon emissions.", exzh: "我們致力於減少碳排放。" },
      { w: "transmit", split: "trans (跨越) + mit (送)", pos: "v.", zh: "傳輸（訊號/資料）", ex: "Data is transmitted securely over the network.", exzh: "資料透過網路安全傳輸。" },
      { w: "omit", split: "o (向外/掉) + mit (送)", pos: "v.", zh: "省略、遺漏", ex: "Do not omit any required details on the form.", exzh: "請勿遺漏表格上任何必填細節。" },
      { w: "commission", split: "com (共同) + miss (送) + ion", pos: "n.", zh: "佣金、抽成；委員會", ex: "Sales staff earn a 10% commission on orders.", exzh: "業務人員每筆訂單可獲得 10% 佣金。" }
    ]
  },
  {
    id: "rt-spect",
    root: "spect / spic",
    meaning: "看（look, see）",
    hot: true,
    note: "🔥 多益必考字根！看到 spect 就想到「眼睛看」，搭配字首秒懂字義。",
    videos: [
      { label: "Clark：inspect 拆解", url: "https://youtu.be/ov40AzudS94" }
    ],
    words: [
      { w: "inspect", split: "in (往裡面) + spect (看)", pos: "v.", zh: "檢查、視察（inspection / inspector）", ex: "All items are inspected before shipment.", exzh: "所有商品在出貨前都會經過檢查。" },
      { w: "expect", split: "ex (向外) + spect (看)", pos: "v.", zh: "期待、預期（expect to V）", ex: "Sales are expected to rise next quarter.", exzh: "下一季業績預期將會上升。" },
      { w: "respect", split: "re (再一次) + spect (看)", pos: "v. / n.", zh: "尊敬、尊重（respected 受敬重的）", ex: "It is a widely respected insurance firm.", exzh: "這是一家備受敬重的保險公司。" },
      { w: "prospect", split: "pro (向前) + spect (看)", pos: "n.", zh: "前景、展望；潛在客戶", ex: "Learning coding improves your job prospects.", exzh: "學習寫程式能提升你的職涯前景。" },
      { w: "perspective", split: "per (穿透) + spect (看) + ive", pos: "n.", zh: "觀點、視角", ex: "Her feedback offered a fresh perspective.", exzh: "她的回饋提供了全新的視角。" }
    ]
  },
  {
    id: "rt-dict",
    root: "dict",
    meaning: "說、宣稱（say, speak）",
    hot: true,
    note: "🔥 尚老師 10 秒詞類挑戰＋Clark 必背字根：`predict / predictable / predictably` 是 Part 5 詞性題常客！",
    videos: [
      { label: "Clark：predict 拆解", url: "https://youtu.be/brFmOHSzdA8" },
      { label: "尚老師：predict 10秒詞類題", url: "https://youtu.be/gBYpv-MeanA" }
    ],
    words: [
      { w: "predict", split: "pre (預先) + dict (說)", pos: "v.", zh: "預測、預言（predictable adj. / predictably adv.）", ex: "Analysts predict strong growth in Asia.", exzh: "分析師預測亞洲市場將強勁成長。" },
      { w: "indicate", split: "in (向內) + dic (說/指) + ate", pos: "v.", zh: "指出、顯示（What is indicated ＝ 何者為真）", ex: "The chart indicates a drop in operating costs.", exzh: "圖表顯示營運成本有所下降。" },
      { w: "contradict", split: "contra (相反) + dict (說)", pos: "v.", zh: "反駁、與…矛盾", ex: "The new figures contradict earlier estimates.", exzh: "新數據與先前的估計互相矛盾。" },
      { w: "dictate", split: "dict (說) + ate (動詞尾)", pos: "v.", zh: "口述（聽寫 dictation）；規定", ex: "Market demand often dictates product pricing.", exzh: "市場需求往往決定產品定價。" }
    ]
  },
  {
    id: "rt-port",
    root: "port",
    meaning: "搬運、港口（carry）",
    hot: true,
    note: "🔥 物流、進出口與商業報告主題必考字根！",
    videos: [
      { label: "Clark：transport 拆解", url: "https://youtu.be/wk6xprf1kmQ" }
    ],
    words: [
      { w: "transport", split: "trans (跨越) + port (運)", pos: "v. / n.", zh: "運輸、運送（transportation 交通）", ex: "Goods are transported by rail and truck.", exzh: "貨物透過鐵路與卡車運送。" },
      { w: "export / import", split: "ex (出) / im (入) + port (港口)", pos: "v. / n.", zh: "出口 / 進口", ex: "The firm exports electronics to Europe.", exzh: "該公司將電子產品出口至歐洲。" },
      { w: "portable", split: "port (搬運) + able (能夠)", pos: "adj.", zh: "輕便的、可攜式的", ex: "We launched a lightweight portable charger.", exzh: "我們推出了一款輕量級行動電源。" },
      { w: "support", split: "sup (在下面) + port (扛起)", pos: "v. / n.", zh: "支持、支援（supportive adj.）", ex: "Thank you for supporting our annual event.", exzh: "感謝您支持我們的年度活動。" }
    ]
  },
  {
    id: "rt-fer",
    root: "fer",
    meaning: "帶來、搬運（bring, carry）",
    hot: true,
    note: "🔥 商業溝通最高頻字根之一！`offer / transfer / refer / conference / prefer` 全部同源。",
    videos: [
      { label: "Clark：offer 拆解", url: "https://youtu.be/fnv_RAh3_7A" }
    ],
    words: [
      { w: "offer", split: "of (朝向) + fer (帶來)", pos: "v. / n.", zh: "v. 提供 / n. 優惠、工作錄取（job offer）", ex: "The hotel offers complimentary airport shuttles.", exzh: "飯店提供免費機場接駁車。" },
      { w: "transfer", split: "trans (跨越) + fer (搬運)", pos: "v. / n.", zh: "轉調、轉帳、轉乘", ex: "She was transferred to the Tokyo branch.", exzh: "她被調職到東京分公司。" },
      { w: "refer", split: "re (回) + fer (帶)", pos: "v.", zh: "提及（refer to）；轉介（reference 推薦函）", ex: "Please refer to the attached manual for details.", exzh: "詳細資訊請參閱隨附手冊。" },
      { w: "conference", split: "con (一起) + fer (帶來) + ence", pos: "n.", zh: "研討會、大型會議", ex: "He will speak at the international conference.", exzh: "他將在國際研討會上發表演說。" },
      { w: "prefer", split: "pre (更前面) + fer (拿)", pos: "v.", zh: "偏好、較喜歡（preference n.）", ex: "Most clients prefer receiving invoices by email.", exzh: "多數客戶偏好以電子郵件接收帳單。" }
    ]
  },
  {
    id: "rt-scrib",
    root: "scrib / script",
    meaning: "寫（write）",
    hot: true,
    note: "🔥 訂閱、描述、手稿、逐字稿全靠這個字根！",
    videos: [
      { label: "Clark：unsubscribe 拆解", url: "https://youtu.be/DDbYT-ya1v4" }
    ],
    words: [
      { w: "unsubscribe", split: "un (取消) + sub (下面) + scrib (簽寫)", pos: "v.", zh: "取消訂閱（電子報/服務）", ex: "Click the link below to unsubscribe anytime.", exzh: "隨時點擊下方連結即可取消訂閱。" },
      { w: "subscribe", split: "sub (在下面) + scrib (簽名寫下)", pos: "v.", zh: "訂閱（subscription n. 訂閱費）", ex: "Subscribe to our newsletter for weekly deals.", exzh: "訂閱我們的電子報以獲得每週優惠。" },
      { w: "describe", split: "de (向下/詳盡) + scrib (寫)", pos: "v.", zh: "描述（description n. / descriptive adj.）", ex: "The brochure describes all workshop topics.", exzh: "手冊詳述了所有工作坊主題。" },
      { w: "transcript", split: "tran (轉換) + script (文字)", pos: "n.", zh: "文字稿、成績單", ex: "Please attach your official college transcript.", exzh: "請附上您的正式大學成績單。" }
    ]
  },
  {
    id: "rt-struct",
    root: "struct",
    meaning: "建造、結構（build）",
    hot: true,
    note: "🔥 工程、教學指導與基礎建設高頻字根！",
    videos: [
      { label: "Clark：destruction 拆解", url: "https://youtu.be/i-TTu8gLw4w" }
    ],
    words: [
      { w: "destruction", split: "de (向下/毀) + struct (建) + tion", pos: "n.", zh: "破壞、毀滅（destructive adj.）", ex: "The storm caused widespread destruction.", exzh: "這場暴風雨造成大範圍破壞。" },
      { w: "construct", split: "con (共同) + struct (建造)", pos: "v.", zh: "建造（construction site 工地）", ex: "They are constructing a new parking garage.", exzh: "他們正在興建一座新的立體停車場。" },
      { w: "instruct", split: "in (在裡面) + struct (建立知識)", pos: "v.", zh: "指導、指示（instruction / instructor）", ex: "The manual instructs users on proper setup.", exzh: "手冊指導使用者如何正確安裝。" },
      { w: "infrastructure", split: "infra (底下) + struct (結構) + ure", pos: "n.", zh: "基礎設施（道路、網路、電力）", ex: "The city is upgrading its transit infrastructure.", exzh: "市府正在升級大眾運輸基礎設施。" }
    ]
  },
  {
    id: "rt-aud",
    root: "aud / audit",
    meaning: "聽（hear）",
    hot: false,
    note: "查帳（audit）原意就是「聽取帳目報告」！跟 audience（聽眾）是親戚。",
    videos: [
      { label: "Clark：inaudible 拆解", url: "https://youtu.be/AtyZFW_HFF0" }
    ],
    words: [
      { w: "inaudible", split: "in (不) + aud (聽) + ible (能)", pos: "adj.", zh: "聽不見的（反義：audible 聽得見的）", ex: "His voice was almost inaudible over the noise.", exzh: "在噪音中幾乎聽不見他的聲音。" },
      { w: "audience", split: "aud (聽) + ience (群體)", pos: "n.", zh: "觀眾、聽眾", ex: "The audience applauded the keynote speaker.", exzh: "聽眾為主題演講者鼓掌。" },
      { w: "audit", split: "audit (聽取帳目)", pos: "n. / v.", zh: "稽核、查帳（auditor 稽核員）", ex: "An annual financial audit will begin Monday.", exzh: "年度財務稽核將於週一開始。" }
    ]
  },
  {
    id: "rt-log",
    root: "log / logue",
    meaning: "說、詞、邏輯（word, speak）",
    hot: false,
    note: "從 epilogue（結尾）延伸到多益必考 catalog（型錄）與 apologize（道歉）！",
    videos: [
      { label: "Clark：epilogue 拆解", url: "https://youtu.be/eRC04jMyxMM" }
    ],
    words: [
      { w: "epilogue", split: "epi (在後面) + logue (說的話)", pos: "n.", zh: "（書/劇的）結尾、後記（反義：prologue 序言）", ex: "The author added a brief epilogue to the book.", exzh: "作者在書末加了一段簡短的後記。" },
      { w: "catalog", split: "cata (逐一) + log (列出說明)", pos: "n.", zh: "商品型錄、目錄（多益購物必考！）", ex: "Browse our spring catalog for seasonal discounts.", exzh: "瀏覽我們的春季型錄以獲得換季折扣。" },
      { w: "apologize", split: "apo (離開) + log (說) + ize", pos: "v.", zh: "道歉（apologize for any inconvenience）", ex: "We apologize for the shipping delay.", exzh: "我們對出貨延誤深表歉意。" }
    ]
  },
  {
    id: "rt-path",
    root: "path",
    meaning: "感受、情感（feeling）",
    hot: false,
    note: "empathy（同理心）vs sympathy（同情心）是職場溝通超常出現的搭檔。",
    videos: [
      { label: "Clark：empathy 拆解", url: "https://youtu.be/ULLlXwge9_w" }
    ],
    words: [
      { w: "empathy", split: "em (進入裡面) + path (感受)", pos: "n.", zh: "同理心、感同身受", ex: "Good leaders listen to staff with empathy.", exzh: "優秀的領導者會帶著同理心傾聽員工。" },
      { w: "sympathy", split: "sym (共同) + path (感受)", pos: "n.", zh: "同情、慰問", ex: "We expressed our deepest sympathy to his family.", exzh: "我們向他的家人表達最深切的慰問。" }
    ]
  },
  {
    id: "rt-counter",
    root: "counter / contra",
    meaning: "相對、反對（against, opposite）",
    hot: false,
    note: "encounter（遭遇問題）是多益閱讀 Part 7 客訴與 IT 故障信件的超高頻動詞！",
    videos: [
      { label: "Clark：encounter 拆解", url: "https://youtu.be/FhbC_gpQ9PM" }
    ],
    words: [
      { w: "encounter", split: "en (使) + counter (正面相對)", pos: "v. / n.", zh: "遭遇、遇到（問題/困難）", ex: "Let us know if you encounter any login errors.", exzh: "若您遇到任何登入錯誤請告知我們。" },
      { w: "counter", split: "counter (面對面)", pos: "n. / v.", zh: "n. 櫃檯（service counter）/ v. 反擊", ex: "Please check in at the front counter.", exzh: "請至前台櫃檯辦理報到。" }
    ]
  },
  {
    id: "rt-gen",
    root: "gen",
    meaning: "產生、出生（produce, birth）",
    hot: false,
    note: "generate revenue（創造營收）是多益財報文章必考片語！",
    videos: [
      { label: "Clark：antigen 拆解", url: "https://youtu.be/-kf8D-GbxMw" }
    ],
    words: [
      { w: "generate", split: "gen (產生) + erate (動詞尾)", pos: "v.", zh: "產生、創造（營收/電力）", ex: "The campaign generated record online sales.", exzh: "這波宣傳活動創造了破紀錄的網路銷售。" },
      { w: "antigen", split: "anti (對抗) + gen (產生)", pos: "n.", zh: "抗原（醫療/生技文章常見）", ex: "The lab developed a rapid antigen test.", exzh: "實驗室研發了一款快速抗原檢測。" },
      { w: "genuine", split: "gen (天生/正統) + uine", pos: "adj.", zh: "真正的、真誠的", ex: "Only buy genuine replacement parts.", exzh: "請只購買原廠正版替換零件。" }
    ]
  },
  {
    id: "rt-medi",
    root: "medi",
    meaning: "中間（middle）",
    hot: false,
    note: "intermediate（中級）與 immediate（立刻＝中間沒有間隔）都是多益高頻字！",
    videos: [
      { label: "Clark：intermediate 拆解", url: "https://youtu.be/jaXhWkSbJlQ" }
    ],
    words: [
      { w: "intermediate", split: "inter (在之間) + medi (中間) + ate", pos: "adj.", zh: "中級的、居中的", ex: "This workshop is for intermediate Excel users.", exzh: "這場工作坊適合中級 Excel 使用者。" },
      { w: "immediate", split: "im (沒有) + medi (中間隔閡) + ate", pos: "adj.", zh: "立刻的、直接的（immediately adv.）", ex: "This safety issue requires immediate attention.", exzh: "這項安全問題需要立即處理。" }
    ]
  },
  {
    id: "rt-duc",
    root: "duc / duct",
    meaning: "引導（lead）",
    hot: true,
    note: "🔥 職場超高頻字根：`conduct / produce / reduce / introduce / productive` 全家桶一次背！",
    videos: [
      { label: "Clark：何謂字首字根字尾", url: "https://youtu.be/HAx_84GwdYQ" },
      { label: "JS愛功：字根字典與高效記憶法", url: "https://youtu.be/nWsQodxuyAs" }
    ],
    words: [
      { w: "conduct", split: "con (一起) + duct (引導)", pos: "v.", zh: "進行、實施（conduct a survey / interview）", ex: "HR will conduct interviews all afternoon.", exzh: "人資部整個下午都將進行面試。" },
      { w: "reduce", split: "re (往回) + duc (拉引)", pos: "v.", zh: "減少、降低（reduction n.）", ex: "New LED lights reduced power bills by 20%.", exzh: "新 LED 燈將電費降低了 20%。" },
      { w: "productive", split: "pro (向前) + duct (引導出) + ive", pos: "adj.", zh: "有生產力的、有效率的（productivity n.）", ex: "We had a very productive planning session.", exzh: "我們開了一場非常有效率的規劃會議。" }
    ]
  }
];

window.TOEIC_PREFIXES = [
  { pre: "re-", mean: "再一次 / 往回", ex: "reschedule (改期), renew (續約), remit (匯回), reduce (減少)" },
  { pre: "pre-", mean: "預先、在…之前", ex: "predict (預測), prepare (準備), preview (預覽), preliminary (初步的)" },
  { pre: "dis- / un-", mean: "否定、取消、分開", ex: "dismiss (解散), discontinue (停產), unsubscribe (取消訂閱), unavailable (沒空/缺貨)" },
  { pre: "in- / im-", mean: "① 否定「不」 ② 往裡面", ex: "inaudible (聽不見), inconvenience (不便) / inspect (往內看→檢查), import (進口)" },
  { pre: "trans-", mean: "跨越、轉換", ex: "transport (運輸), transfer (轉調/轉帳), transmit (傳輸), transaction (交易)" },
  { pre: "sub-", mean: "在下面、次級", ex: "submit (呈交), subscribe (訂閱), subtotal (小計), subordinate (部屬)" },
  { pre: "inter-", mean: "在…之間、互相", ex: "intermediate (中級的), international (國際的), interactive (互動的), interview (面試)" },
  { pre: "ex-", mean: "向外、超出", ex: "export (出口), expand (擴張), extend (延長), exceed (超過)" },
  { pre: "pro-", mean: "向前、支持", ex: "promote (升遷/促銷), proposal (提案), prospect (前景), productive (有效率的)" },
  { pre: "out- / over-", mean: "超越 / 過度", ex: "outperform (表現超越), outstanding (傑出的) / overtime (加班), overload (超載)" }
];

window.TOEIC_SUFFIXES = [
  { pos: "名詞 (N)", suf: "-tion / -sion / -ment / -ity / -ance / -ence / -er / -ee", ex: "destruction, agreement, productivity, attendance, employer (老闆) / employee (員工)" },
  { pos: "形容詞 (Adj)", suf: "-able / -ible / -ive / -al / -ous / -ful / -ent / -ant", ex: "predictable, inaudible, productive, financial, courteous, helpful, prominent" },
  { pos: "動詞 (V)", suf: "-ize / -ate / -ify / -en", ex: "apologize, generate, evaluate, notify, certify, strengthen" },
  { pos: "副詞 (Adv)", suf: "-ly（⚠️ 陷阱：friendly, timely, costly 是形容詞！）", ex: "predictably, significantly, promptly, extensively, simultaneously" }
];
