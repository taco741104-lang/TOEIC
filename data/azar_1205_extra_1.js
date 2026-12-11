// 12/05 Azar 剩餘文法題海加碼 ①（實戰第 23 回：Ch8 主詞一致＋Ch11 特殊被動＋Ch12–13 子句進階 · 20 題）
(window.CUSTOM_REVIEW_SETS = window.CUSTOM_REVIEW_SETS || []).push({
  id: "azar-1205-extra-1",
  title: "實戰第 23 回（12/05 Azar 文法題海加碼 ①：Ch8/11/12/13 進階陷阱）· 20 題",
  date: "2026-12-11",
  sourceNote: "針對 12/05 課堂 79 張 Azar 講義剩餘練習頁深度加碼！專攻 Ch8（the number of vs a number of、neither...nor、學科單數）、Ch11（不及物無被動、固定介系詞被動）、Ch12–13（whomever、many of which、整句關代 , which、被動減化），全 20 題附 6 大深度解析！",
  driveLink: "",
  questions: [
    {
      id: "azex1-01",
      type: "grammar",
      label: "📖 Ch8 主詞一致 ①（The number of 單數 vs A number of 複數）· Q1",
      q: "The number of international visitors attending our annual robotics expo _______ risen by 22 percent since last spring.",
      qZh: "自去年春天以來，參加我們年度機器人博覽會的國際訪客人數已成長了 22%。",
      opts: ["A. have", "B. has", "C. are", "D. were"],
      ans: 1,
      optionDetails: [
        "A. have — ❌ 看到複數 visitors 別被騙！真正主詞是單數 The number（人數）！",
        "B. has — ✅ 正解！<b>The number of + 複數N + 單數動詞（has risen）</b>，搭配 since last spring 用現在完成式！",
        "C. are — ❌ 複數且後面 risen 為不及物動詞過去分詞，不能用被動 are risen。",
        "D. were — ❌ 複數且時態語態皆錯。"
      ],
      examForecast: "多益 Part 5 每年必考雙胞胎：<b>The number of + 複數N → 單數動詞</b>（…的數量）；<b>A number of + 複數N → 複數動詞</b>（許多的… ＝ Many）！",
      confusableGrammar: "記住口訣：「<b>The</b> 單 <b>A</b> 複」（The number 單數；A number 複數）！",
      vocabNotes: [{ w: "the number of / a number of", pos: "主詞一致必考", grammar: "The number of orders has grown. vs A number of orders have arrived.", zh: "…的數量／許多的…" }],
      trapAlert: "⚠️ 看到句首 The number of，別看中間複數名詞，0.5 秒鎖定單數動詞 <b>has / is</b>！"
    },
    {
      id: "azex1-02",
      type: "grammar",
      label: "📖 Ch8 主詞一致 ②（Neither A nor B 就近一致原則）· Q2",
      q: "Neither the regional sales managers nor the finance director _______ authorized to approve capital expenditures above $50,000.",
      qZh: "區域業務經理們和財務總監都無權批准超過五萬美元的資本支出。",
      opts: ["A. are", "B. is", "C. were being", "D. have"],
      ans: 1,
      optionDetails: [
        "A. are — ❌ 陷阱！neither...nor 採用「就近原則」，看離動詞最近的主詞 the finance director（單數），不看前面的 managers！",
        "B. is — ✅ 正解！Neither A nor B / Either A or B / Not only A but also B 一律跟「<b>靠近動詞的 B</b>」一致 → director（單數）配 <b>is</b>！",
        "C. were being — ❌ 複數且時態語意不合。",
        "D. have — ❌ 複數且缺 been 無法構成被動。"
      ],
      examForecast: "Part 5 最愛把「複數放前面、單數放後面」（Neither the managers nor the director ___）專門抓憑感覺選複數的考生！",
      confusableGrammar: "<b>Both A and B（永遠複數）</b> vs <b>Either A or B / Neither A nor B（跟靠近動詞的 B 一致）</b>！",
      vocabNotes: [{ w: "capital expenditure", pos: "n.", grammar: "企業資本支出（簡稱 CapEx）", zh: "資本支出" }],
      trapAlert: "⚠️ Neither...nor / Either...or 永遠只看 <b>nor / or 後面那個主詞</b>決定單複數！"
    },
    {
      id: "azex1-03",
      type: "grammar",
      label: "📖 Ch8 假複數真單數名詞（economics / news / logistics）· Q3",
      q: "International logistics _______ become a critical competitive advantage for e-commerce retailers expanding across Southeast Asia.",
      qZh: "國際物流已成為在東南亞擴張的電商零售商一項關鍵競爭優勢。",
      opts: ["A. have", "B. has", "C. are", "D. were"],
      ans: 1,
      optionDetails: [
        "A. have — ❌ logistics 雖然以 -s 結尾，但屬於「學科／專業領域名詞」，恆視為單數！",
        "B. has — ✅ 正解！以 -ics 結尾的學科或領域（logistics / economics / statistics / ethics）配單數動詞 <b>has</b>！",
        "C. are — ❌ 複數且不接 become。",
        "D. were — ❌ 複數且不接 become。"
      ],
      examForecast: "多益常考「字尾有 -s 但其實是單數」的必背字：<b>news（新聞）、economics（經濟學）、logistics（物流）、ethics（商業倫理）、series（一系列，單複同形）</b>！",
      confusableGrammar: "<b>statistics（統計學 → 單數 is）</b> vs <b>the latest statistics（統計數據 → 複數 are）</b>！",
      vocabNotes: [{ w: "competitive advantage", pos: "n.", grammar: "商管必背詞：競爭優勢", zh: "競爭優勢" }],
      trapAlert: "⚠️ logistics / economics / news 字尾有 -s 依然是單數，動詞配 <b>is / has</b>！"
    },
    {
      id: "azex1-04",
      type: "grammar",
      label: "📖 Ch8 數字單位（hundreds of vs two hundred）· Q4",
      q: "Nearly _______ industry delegates registered for the opening sustainability workshop within the first forty-eight hours.",
      qZh: "在開放後的前四十八小時內，將近三百名業界代表報名了開幕永續發展工作坊。",
      opts: ["A. three hundreds", "B. three hundred", "C. three hundred of", "D. three hundreds of"],
      ans: 1,
      optionDetails: [
        "A. three hundreds — ❌ 前面有明確數字 three 時，hundred / thousand / million 絕對不可加 -s！",
        "B. three hundred — ✅ 正解！明確數字用法：<b>數字 + hundred / thousand + 複數名詞</b>（three hundred delegates）！",
        "C. three hundred of — ❌ 後方沒有 the / these / our 限定詞，不可加 of。",
        "D. three hundreds of — ❌ 明確數字不可加 -s。"
      ],
      examForecast: "Part 5 數字單位兩大正確公式：① <b>two hundred / five thousand + N</b>（精確數字不加 s、不加 of）② <b>hundreds of / thousands of + N</b>（概數加 s 又加 of）！",
      confusableGrammar: "<b>three hundred delegates（三百位代表）</b> vs <b>hundreds of delegates（數百位代表）</b>！",
      vocabNotes: [{ w: "delegate", pos: "n.", grammar: "會議代表（industry delegates 業界代表）", zh: "與會代表" }],
      trapAlert: "⚠️ 看到明確數字（two / three / five）→ hundred / thousand 絕不加 -s！"
    },
    {
      id: "azex1-05",
      type: "grammar",
      label: "📖 Ch8 時間金額例外（another + 數字 + 複數名詞）· Q5",
      q: "Because the customs audit is still pending, the importer expects to wait _______ before receiving clearance.",
      qZh: "由於海關稽核仍在待審中，進口商預期在獲得通關放行前還得再等兩週。",
      opts: ["A. other two weeks", "B. another two weeks", "C. others two weeks", "D. the another two weeks"],
      ans: 1,
      optionDetails: [
        "A. other two weeks — ❌ 表示「再多（一段時間／金額）」固定用 another，不用 other。",
        "B. another two weeks — ✅ 正解！經典例外：another 通常接單數，但當後面是「<b>數字＋複數時間／距離／金額</b>」（視為一個整體）時，必須用 <b>another two weeks / another $500</b>！",
        "C. others two weeks — ❌ others 後面絕不可再接名詞。",
        "D. the another... — ❌ 英文中不存在 the another。"
      ],
      examForecast: "多益聽力（11/21 病假題 another two weeks off）與閱讀都超常考 <b>another + 數字 + 時間／金額</b>！",
      confusableGrammar: "<b>another two weeks（再多兩週）</b> ＝ <b>two more weeks</b>！",
      vocabNotes: [{ w: "pending", pos: "adj.", grammar: "待處理的、審核中的（still pending 仍在審理中）", zh: "待決的、待審的" }],
      trapAlert: "⚠️ 「再多兩週／再多五百元」→ <b>another two weeks / another $500</b>！"
    },
    {
      id: "azex1-06",
      type: "grammar",
      label: "📖 Ch8 相互代名詞（each other / one another）· Q6",
      q: "The design and engineering divisions hold weekly sync meetings so both teams can keep _______ informed of specification changes.",
      qZh: "設計部門與工程部門每週舉行同步會議，好讓兩個團隊能隨時讓彼此得知規格異動。",
      opts: ["A. themselves", "B. each other", "C. another", "D. other"],
      ans: 1,
      optionDetails: [
        "A. themselves — ❌ 反身代名詞「自己」，意思變成各團隊只通知自己，而非互相通知。",
        "B. each other — ✅ 正解！相互代名詞「彼此、互相」（both teams → each other；三者以上亦可用 one another）！",
        "C. another — ❌ 意為「另一個」，非「彼此」。",
        "D. other — ❌ 不可單獨當受詞。"
      ],
      examForecast: "看到 <b>both teams / the two partners</b> ＋ 互動動詞（help / support / communicate with / keep ___ informed）→ 秒選 <b>each other</b>！",
      confusableGrammar: "<b>keep each other informed（讓彼此掌握最新狀況）</b> vs <b>do it by themselves（靠他們自己完成）</b>！",
      vocabNotes: [{ w: "specification", pos: "n.", grammar: "產品規格（常簡稱 specs）", zh: "規格、規範" }],
      trapAlert: "⚠️ 「互相通知」選 <b>each other</b>，別選成反身代名詞 themselves！"
    },
    {
      id: "azex1-07",
      type: "grammar",
      label: "📖 Ch11 被動大陷阱 ①（不及物動詞絕無被動：occurred）· Q7",
      q: "According to the IT incident log, the unexpected server outage _______ right after midnight during the automated backup.",
      qZh: "根據 IT 事故紀錄，這起意外的伺服器當機發生在午夜過後自動備份期間。",
      opts: ["A. was occurred", "B. occurred", "C. has been occurred", "D. is occurring"],
      ans: 1,
      optionDetails: [
        "A. was occurred — ❌ 多益最毒語態陷阱！occur（發生）是不及物動詞，絕對沒有被動語態！",
        "B. occurred — ✅ 正解！過去事件（right after midnight）＋不及物動詞只能用主動過去式 <b>occurred</b>！",
        "C. has been occurred — ❌ 不及物動詞絕無被動。",
        "D. is occurring — ❌ 紀錄的是已發生的過去事故。"
      ],
      examForecast: "多益五大「<b>絕對沒有被動語態</b>」的不及物動詞必背：<b>occur（發生）、happen（發生）、take place（舉行）、consist of（由…組成）、appear / disappear（出現／消失）</b>！",
      confusableGrammar: "<b>occur / happen / take place（主動）</b> vs <b>be held（舉行，必用被動！）</b>！",
      vocabNotes: [{ w: "incident log", pos: "n.", grammar: "系統／安全事故紀錄表", zh: "事故紀錄" }],
      trapAlert: "⚠️ 看到 was occurred / was happened / was taken place → 0.5 秒直接劃掉！"
    },
    {
      id: "azex1-08",
      type: "grammar",
      label: "📖 Ch11 固定介系詞被動 ②（be known for vs be known as）· Q8",
      q: "Headquartered in Kyoto, the precision optics manufacturer is internationally known _______ its ultra-durable camera lenses.",
      qZh: "總部位於京都的這家精密光學製造商，以其超耐用相機鏡頭聞名國際。",
      opts: ["A. as", "B. for", "C. to", "D. with"],
      ans: 1,
      optionDetails: [
        "A. as — ❌ be known as + 身分／稱號（以「某稱號」聞名，例：known as an industry leader）。",
        "B. for — ✅ 正解！<b>be known for + 特色／原因／產品</b>（因其超耐用鏡頭而聞名）！",
        "C. to — ❌ be known to + 對象（為「某群人」所熟知，例：known to consumers）。",
        "D. with — ❌ 不與 known 搭配。"
      ],
      examForecast: "Part 5 介系詞超高頻三選一：<b>be known for（因特色產品聞名）</b>、<b>be known as（以身分稱號聞名）</b>、<b>be known to（為某族群所知）</b>！",
      confusableGrammar: "同樣適用於 renowned / famous：<b>renowned for + 特色</b>！",
      vocabNotes: [{ w: "headquartered in", pos: "p.p. 片語", grammar: "總部設於…（公司簡介句首減化超高頻！）", zh: "總部位於…" }],
      trapAlert: "⚠️ 後面是產品特色（ultra-durable lenses）→ 秒選 <b>for</b>；後面是身分（a leader）才選 <b>as</b>！"
    },
    {
      id: "azex1-09",
      type: "grammar",
      label: "📖 Ch11 固定介系詞被動 ③（be equipped with 配備有）· Q9",
      q: "Every conference suite on the tenth floor is fully equipped _______ dual 4K displays and noise-canceling microphones.",
      qZh: "十樓的每一間會議套房都完整配備了雙 4K 顯示器與降噪麥克風。",
      opts: ["A. by", "B. with", "C. for", "D. in"],
      ans: 1,
      optionDetails: [
        "A. by — ❌ 不配 by。",
        "B. with — ✅ 正解！固定搭配 <b>be equipped with + 設備</b>（配備有…）！",
        "C. for — ❌ be equipped for + 用途／任務（為某任務做好準備），但後方是具體設備 displays and microphones。",
        "D. in — ❌ 介系詞錯誤。"
      ],
      examForecast: "飯店、廠房與辦公室介紹必考 <b>be equipped with + 設備</b> 與 <b>be furnished with + 家具</b>！",
      confusableGrammar: "<b>equipped with + 設備（名詞）</b> vs <b>equipped to + 原V（具備條件去做某事）</b>！",
      vocabNotes: [{ w: "noise-canceling", pos: "adj.", grammar: "抗噪的、降噪的", zh: "降噪的" }],
      trapAlert: "⚠️ 看到 is equipped ＋ 具體設備 → 0.5 秒秒殺 <b>with</b>！"
    },
    {
      id: "azex1-10",
      type: "grammar",
      label: "📖 Ch11 固定介系詞被動 ④（be composed of ＝ consist of）· Q10",
      q: "The external review committee is composed _______ five independent auditors and two senior legal advisors.",
      qZh: "外部審查委員會由五名獨立稽核員與兩名資深法務顧問組成。",
      opts: ["A. with", "B. of", "C. from", "D. by"],
      ans: 1,
      optionDetails: [
        "A. with — ❌ 不與 composed 搭配。",
        "B. of — ✅ 正解！固定搭配 <b>be composed of ＝ be made up of ＝ consist of</b>（由…組成）！",
        "C. from — ❌ 不搭配。",
        "D. by — ❌ 不配 by。"
      ],
      examForecast: "「由…組成」三胞胎是 Part 5/6 常客：<b>consist of（主動！絕無被動）</b> ＝ <b>be composed of（被動）</b> ＝ <b>be made up of（被動）</b>！",
      confusableGrammar: "切記：<b>The team consists of 5 members（主動）</b> ＝ <b>The team is composed of 5 members（被動）</b>！",
      vocabNotes: [{ w: "independent auditor", pos: "n.", grammar: "獨立審計師／外部稽核員", zh: "獨立稽核員" }],
      trapAlert: "⚠️ 看到 is composed / is made up → 秒選 <b>of</b>！"
    },
    {
      id: "azex1-11",
      type: "grammar",
      label: "📖 Ch11 未來使役被動（will have + 物 + p.p.）· Q11",
      q: "Before the Japanese executives visit next Thursday, Facilities will have all lobby directional signs _______ in both English and Japanese.",
      qZh: "在下週四日本高層來訪前，廠務部將請人把所有大廳指標重新印製成英日雙語。",
      opts: ["A. reprint", "B. reprinting", "C. reprinted", "D. to reprint"],
      ans: 2,
      optionDetails: [
        "A. reprint — ❌ 指標（物品）是被重印的，不可用主動原形。",
        "B. reprinting — ❌ 主動進行式語態錯誤。",
        "C. reprinted — ✅ 正解！未來使役被動：<b>will have + 物品（directional signs）+ p.p.（reprinted）</b>！",
        "D. to reprint — ❌ 使役動詞 have 後絕不接 to V。"
      ],
      examForecast: "不要只認識 had + 物 + p.p.，未來式 <b>will have + 物 + p.p.</b> 在商務公告裡出現率極高！",
      confusableGrammar: "<b>will have signs reprinted（請人重印指標）</b> vs <b>will have reprinted the signs（未來完成式：自己將已完成重印）</b>！",
      vocabNotes: [{ w: "directional sign", pos: "n.", grammar: "方向指引標示牌（Facilities 廠務／總務部）", zh: "方向指示牌" }],
      trapAlert: "⚠️ will have + 物品受詞 + 空格 → 秒選 <b>p.p.</b>！"
    },
    {
      id: "azex1-12",
      type: "grammar",
      label: "📖 Ch12 名詞子句 ①（It is essential that + S + 原形 V）· Q12",
      q: "To avoid shipment penalties, it is essential that every supplier _______ its digital customs manifest at least 24 hours prior to departure.",
      qZh: "為避免出貨罰款，每位供應商務必在起運前至少 24 小時上傳其電子報關艙單。",
      opts: ["A. uploads", "B. upload", "C. uploaded", "D. uploading"],
      ans: 1,
      optionDetails: [
        "A. uploads — ❌ 陷阱！雖然 every supplier 是單數，但 It is essential that... 後方省略了 should，必須用「原形動詞」！",
        "B. upload — ✅ 正解！<b>It is essential / imperative / mandatory / vital / necessary that + S + (should) + 原形 V</b>！",
        "C. uploaded — ❌ 不可用過去式。",
        "D. uploading — ❌ 缺助動詞無法當子句動詞。"
      ],
      examForecast: "與 recommend / suggest / require + that + 原V 完全同一套規則！看到 <b>It is essential / imperative / vital that + 單數主詞</b>，勇敢選不加 -s 的原形動詞！",
      confusableGrammar: "若為被動語態則用 <b>be + p.p.</b>（例：it is essential that the manifest <b>be uploaded</b>）！",
      vocabNotes: [{ w: "customs manifest", pos: "n.", grammar: "海關貨運艙單（進出口必背字）", zh: "海關艙單" }],
      trapAlert: "⚠️ 看到 It is essential / imperative that → 單數主詞後依然選<b>原形動詞</b>！"
    },
    {
      id: "azex1-13",
      type: "grammar",
      label: "📖 Ch12 名詞子句 ②（介系詞後表「是否」只能用 whether）· Q13",
      q: "Whether the subsidiary expands into Vietnam depends largely on _______ local manufacturing partners can meet our quality standards.",
      qZh: "子公司是否進軍越南，很大程度上取決於當地製造夥伴能否符合我們的品質標準。",
      opts: ["A. if", "B. whether", "C. that", "D. what"],
      ans: 1,
      optionDetails: [
        "A. if — ❌ 介系詞（on / about / of）正後方表「是否」絕對不可用 if！",
        "B. whether — ✅ 正解！<b>depends on whether + 完整子句</b>（取決於是否…），介系詞後表「是否」唯一正解 whether！",
        "C. that — ❌ 介系詞正後方通常不直接接 that 名詞子句，且語意為「是否」。",
        "D. what — ❌ 後方子句主詞受詞皆完整（partners can meet standards），不缺名詞。"
      ],
      examForecast: "記住 <b>whether 專屬三大禁區（絕不可用 if 替代）</b>：① 放句首當主詞 ② 放介系詞正後方（depends on whether）③ 直接接 or not（whether or not）！",
      confusableGrammar: "<b>subsidiary（子公司）</b> vs <b>subsidy（政府補助金）</b>——長得超像必分清！",
      vocabNotes: [{ w: "subsidiary", pos: "n.", grammar: "子公司、附屬企業（母公司 parent company）", zh: "子公司" }],
      trapAlert: "⚠️ 看到介系詞 on / about 後面要表「是否」→ 唯一選 <b>whether</b>！"
    },
    {
      id: "azex1-14",
      type: "grammar",
      label: "📖 Ch12 名詞子句 ③（That + 完整句當單數主詞）· Q14",
      q: "_______ the flagship store doubled its foot traffic within a single month surprised even the most optimistic retail analysts.",
      qZh: "旗艦店在短短一個月內就讓進店人潮翻倍這件事，連最樂觀的零售分析師都感到驚訝。",
      opts: ["A. What", "B. That", "C. Which", "D. Whether"],
      ans: 1,
      optionDetails: [
        "A. What — ❌ 後方子句 the flagship store doubled its foot traffic 主詞受詞完全齊備，不缺名詞，絕不可用 What！",
        "B. That — ✅ 正解！<b>That + 完整事實子句</b>當整句的單數主詞（配動詞 surprised），意為「…這件事實」！",
        "C. Which — ❌ 無先行詞且不可引導事實主詞子句。",
        "D. Whether — ❌ 語意是已經發生的既成事實，不是「是否」。"
      ],
      examForecast: "句首挖空＋後方子句結構完整＋句尾動詞為 surprised / proves / demonstrates → 秒選 <b>That</b>！",
      confusableGrammar: "<b>That he resigned surprised us（完整事實句 → That）</b> vs <b>What he said surprised us（said 缺受詞 → What）</b>！",
      vocabNotes: [{ w: "foot traffic", pos: "n.", grammar: "實體門市進店人流／客流量", zh: "進店人潮、客流量" }],
      trapAlert: "⚠️ 句首 What vs That：檢查第一個動詞（doubled）後面有沒有受詞（its foot traffic）→ 有受詞就選 <b>That</b>！"
    },
    {
      id: "azex1-15",
      type: "grammar",
      label: "📖 Ch12 名詞子句 ④（whoever vs whomever 受格對決！）· Q15",
      q: "The HR director confirmed that the leadership fellowship will be awarded to _______ the executive committee selects on Friday.",
      qZh: "人資總監確認，這項領導力獎助計畫將頒給執行委員會週五選出的任何人。",
      opts: ["A. whoever", "B. whomever", "C. whichever", "D. whatever"],
      ans: 1,
      optionDetails: [
        "A. whoever — ❌ 這次後面子句已經有主詞（the executive committee），動詞 selects 缺的是「受詞」，應選受格 whomever！",
        "B. whomever — ✅ 正解！口訣「只看後面子句缺什麼」：the executive committee selects ___（缺受詞）→ 正式英文唯一正解 <b>whomever</b>！",
        "C. whichever — ❌ 用於有限選項事物，不指人。",
        "D. whatever — ❌ 指事物，不指人。"
      ],
      examForecast: "拿這題跟實戰第 12 回 Q3 對照看就徹底通透：<code>to whoever submits...</code>（後面直接動詞，缺主詞 → whoever）vs <code>to whomever the committee selects</code>（後面有主詞＋及物動詞，缺受詞 → whomever）！",
      confusableGrammar: "判斷 <b>whoever vs whomever</b> 100% 只看後面子句缺主詞還是受詞！",
      vocabNotes: [{ w: "fellowship", pos: "n.", grammar: "研究獎助金／進修培育計畫", zh: "獎助計畫、研究員資格" }],
      trapAlert: "⚠️ 後面是「主詞 committee + 及物動詞 selects」→ 缺受詞，選受格 <b>whomever</b>！"
    },
    {
      id: "azex1-16",
      type: "grammar",
      label: "📖 Ch13 關係子句 ①（, which 修飾前面「整件事」配單數動詞）· Q16",
      q: "All three regional warehouses achieved zero shipping errors last month, _______ earned the operations team a quarterly bonus.",
      qZh: "三個區域倉庫上個月全部達成零出貨失誤，這件事為營運團隊贏得了季度獎金。",
      opts: ["A. that", "B. which", "C. what", "D. it"],
      ans: 1,
      optionDetails: [
        "A. that — ❌ 逗號後方絕不可用 that！",
        "B. which — ✅ 正解！<b>逗號 + which</b> 可以代表前面「整件事情」（三個倉庫零失誤這件事），且視為單數主詞（配動詞 earned / is）！",
        "C. what — ❌ what 不可放逗號後引導非限定補述。",
        "D. it — ❌ 代名詞沒有連接詞功能，會造成逗號誤連兩句（comma splice）。"
      ],
      examForecast: "看到「<b>完整句子, ___ + 單數動詞（makes / proves / earned / is）</b>」，0.5 秒秒殺 <b>which</b>！",
      confusableGrammar: "<b>, which + 單數動詞</b>（修飾前面整件事）vs <b>, and it + 動詞</b>（用對等連接詞 and 才能配代名詞 it）！",
      vocabNotes: [{ w: "quarterly bonus", pos: "n.", grammar: "季度獎金（annual bonus 年終獎金）", zh: "季度獎金" }],
      trapAlert: "⚠️ 看到「完整句, ___ + 動詞」→ 劃掉 that 與 it，唯一正解 <b>which</b>！"
    },
    {
      id: "azex1-17",
      type: "grammar",
      label: "📖 Ch13 關係子句 ②（數量詞 + of which / of whom）· Q17",
      q: "The research institute published twelve white papers this year, several of _______ were cited by national policy makers.",
      qZh: "該研究機構今年發表了十二篇白皮書，其中數篇被國家政策制定者引用。",
      opts: ["A. them", "B. which", "C. whom", "D. that"],
      ans: 1,
      optionDetails: [
        "A. them — ❌ 超級大陷阱！逗號後面沒有連接詞 and，如果選 them 會導致兩個完整句子只用逗號黏在一起！",
        "B. which — ✅ 正解！<b>數量詞（several / many / most / all / two）+ of + which（指物）/ whom（指人）</b>，同時具備連接詞功能！",
        "C. whom — ❌ white papers 是物，不可用 whom。",
        "D. that — ❌ 介系詞 of 正後方絕不可用 that！"
      ],
      examForecast: "多益 800+ 經典必考題！分辨 <b>, most of which（無 and）</b> vs <b>, and most of them（有 and）</b>，只要看逗號後面有沒有出現 <b>and</b> 就一秒秒殺！",
      confusableGrammar: "有 <b>and</b> → 選代名詞（and several of <b>them</b>）；沒有 <b>and</b> → 選關代（several of <b>which / whom</b>）！",
      vocabNotes: [{ w: "white paper", pos: "n.", grammar: "官方／企業專業白皮書、政策研究報告", zh: "白皮書" }],
      trapAlert: "⚠️ 逗號後沒有 and → 看到 several of ___ 直接選 <b>which</b>（物）或 <b>whom</b>（人），絕不選 them！"
    },
    {
      id: "azex1-18",
      type: "grammar",
      label: "📖 Ch13 關係子句 ③（被動分詞減化：The documents submitted...）· Q18",
      q: "Any vendor proposals _______ after the Friday 5:00 PM cutoff will automatically be disqualified from the bidding process.",
      qZh: "任何在週五下午五點截止時間後提交的供應商提案，都將自動喪失投標資格。",
      opts: ["A. submit", "B. submitting", "C. submitted", "D. are submitted"],
      ans: 2,
      optionDetails: [
        "A. submit — ❌ 句尾已有主要動詞 will automatically be disqualified，不可再放動詞。",
        "B. submitting — ❌ 提案（proposals）是「被提交」的，且空格後沒有受詞，不用主動 V-ing。",
        "C. submitted — ✅ 正解！省略關代 which are 的被動分詞減化（Any vendor proposals [which are] submitted after...）！",
        "D. are submitted — ❌ 缺少關代 which，無法出現兩個主要動詞。"
      ],
      examForecast: "多益 Part 5 出現頻率前五名！看到「名詞主詞 ＋ 空格 ＋ 介系詞片語（after / by / in）＋ 真正動詞 will be...」，95% 選過去分詞 <b>p.p.</b>！",
      confusableGrammar: "<b>disqualify（取消資格）</b>＝ 字首 dis(取消) + qualify(具備資格)！",
      vocabNotes: [{ w: "cutoff", pos: "n.", grammar: "截止時間點（＝ deadline）", zh: "截止期限" }],
      trapAlert: "⚠️ 數引擎法：後方已有動詞 will be disqualified → 空格選被動分詞 <b>submitted</b>！"
    },
    {
      id: "azex1-19",
      type: "grammar",
      label: "📖 Ch13 關係子句 ④（介系詞＋which：in which ＝ where）· Q19",
      q: "The quarterly strategy report outlines several emerging sectors _______ our logistics network could expand profitably.",
      qZh: "這份季度策略報告概述了數個新興領域，我們的物流網絡可在其中獲利擴張。",
      opts: ["A. which", "B. in which", "C. that", "D. what"],
      ans: 1,
      optionDetails: [
        "A. which — ❌ expand 是不及物動詞（expand in those sectors），若單選 which 句尾會缺少介系詞 in！",
        "B. in which — ✅ 正解！<b>in which（＝ where）</b>＋ 完整子句（our logistics network could expand profitably）！",
        "C. that — ❌ 同 A，缺少介系詞 in。",
        "D. what — ❌ 前已有先行詞 sectors，不可用 what。"
      ],
      examForecast: "當選項裡沒有 where 時，立刻尋找它的正式替身：<b>in which / at which / on which</b>！",
      confusableGrammar: "<b>expand into / in a sector（在某領域擴張）</b>；把先行詞放回句尾檢驗：expand profitably [in] those sectors → 需要 <b>in which</b>！",
      vocabNotes: [{ w: "outline", pos: "v. / n.", grammar: "概述、條列說明（report outlines...）", zh: "概述、大綱" }],
      trapAlert: "⚠️ 後面子句完整、選項又沒 where → 立刻選 <b>in which</b>！"
    },
    {
      id: "azex1-20",
      type: "grammar",
      label: "📖 Ch13 關係子句 ⑤（the reason why ＋ 完整句）· Q20",
      q: "Lack of local warehouse capacity was the primary reason _______ the retailer postponed its autumn expansion.",
      qZh: "缺乏當地倉儲容量，是該零售商延後秋季擴張的主要原因。",
      opts: ["A. which", "B. why", "C. what", "D. where"],
      ans: 1,
      optionDetails: [
        "A. which — ❌ 後方子句 the retailer postponed its autumn expansion 主詞受詞皆完整，若用 which 須寫 for which。",
        "B. why — ✅ 正解！先行詞為 reason ＋ 後方子句完整 → 關係副詞 <b>why（＝ for which）</b>！",
        "C. what — ❌ 前面已有先行詞 reason。",
        "D. where — ❌ where 用於地點，非原因。"
      ],
      examForecast: "三組關係副詞一次鎖死：地點 → <b>where（in/at which）</b>；時間 → <b>when（on/in which）</b>；原因 → <b>why（for which）</b>！",
      confusableGrammar: "切記不可寫 ❌ <code>The reason why... is because...</code>，正式英文要寫 <b>The reason why... is that...</b>！",
      vocabNotes: [{ w: "capacity", pos: "n.", grammar: "容量、產能（warehouse capacity 倉儲容量）", zh: "容量、產能" }],
      trapAlert: "⚠️ 看到 the primary reason ＋ 完整子句 → 秒選 <b>why</b>（或 for which）！"
    }
  ]
});
