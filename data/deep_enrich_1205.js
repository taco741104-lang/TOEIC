// 深度解析強化模組（第 1 批：12/05 壓軸 36 題全面升級）
// 補齊：① 完整全文中文翻譯 (qZh) ② 多益考場命題預測 (examForecast) ③ 文法易混淆對比 (confusableGrammar) ④ 高頻考題字彙提醒
(function () {
  window.enrichReviewQuestions = function (map) {
    (window.CUSTOM_REVIEW_SETS || []).forEach(function (st) {
      (st.questions || []).forEach(function (q) {
        var patch = map[q.id];
        if (!patch) return;
        if (patch.qZh) q.qZh = patch.qZh;
        if (patch.passageZh) q.passageZh = patch.passageZh;
        if (patch.examForecast) q.examForecast = patch.examForecast;
        if (patch.confusableGrammar) q.confusableGrammar = patch.confusableGrammar;
        if (patch.extraVocab && patch.extraVocab.length) {
          q.vocabNotes = (q.vocabNotes || []).concat(patch.extraVocab);
        }
      });
    });
  };

  window.enrichReviewQuestions({
    // === 實戰第 17 回（d1205a-01 ~ d1205a-18）===
    "d1205a-01": {
      qZh: "每一位新聘的區域主管都已獲配一台專用的公司筆記型電腦與安全識別證。",
      examForecast: "多益 Part 5 超愛在 Each / One / Neither 與動詞之間塞入長長的「of the + 複數名詞」甚至「關代子句」來干擾你。變形考法：<b>One of the applicants who attended the seminar ___ selected</b> → 記得看主詞 One 配單數 <b>was</b>！",
      confusableGrammar: "<b>Each of the + 複數名詞 + 單數動詞</b> vs <b>All / Both / Most of the + 複數名詞 + 複數動詞</b>！此外，<b>each</b> 可放 of 前（each of the...），但 <b>every</b> 絕不能直接接 of（❌ every of the...，須寫 every one of the...）！",
      extraVocab: [
        { w: "dedicated", pos: "adj.", grammar: "商務 IT 必考：① 專用的（dedicated laptop / portal） ② 致力於…的", zh: "專用的；敬業的" },
        { w: "security badge", pos: "n.", grammar: "辦公室門禁識別證（Part 1/3/7 常考）", zh: "安全識別證" }
      ]
    },
    "d1205a-02": {
      qZh: "在簽署商業租約之前，這位新創公司創辦人向我們的法務顧問尋求關於提前解約條款的建議。",
      examForecast: "多益不只考 advice，還會把 <b>information / equipment / furniture / luggage / software / feedback</b> 放進選項，並刻意加上 -s 或冠詞 a/an 騙你。看到 <b>a piece of advice / much equipment</b> 才是正解！",
      confusableGrammar: "<b>advice (n. 不可數，建議)</b> vs <b>advise (v. 動詞，建議)</b>：字尾 c 是名詞、字尾 s 是動詞！同理：<b>practice (n./v.)</b>、<b>device (n. 裝置) vs devise (v. 設計)</b>。",
      extraVocab: [
        { w: "legal counsel", pos: "n.", grammar: "商務合約常指「法務顧問／律師」（不可數或集體稱呼）", zh: "法務顧問、律師" },
        { w: "early termination clause", pos: "n.", grammar: "合約必背詞：termination（終止）、clause（條款）", zh: "提前解約條款" }
      ]
    },
    "d1205a-03": {
      qZh: "根據修訂後的安全規範，公司車隊中的每一輛配送車都必須在擋風玻璃上貼有有效的檢驗貼紙。",
      examForecast: "多益常考 <b>Every + 單數N + and + 單數N</b>（例：Every manager and intern ___ required to attend），就算有 and 連接兩個名詞，只要前面有 Every，動詞依然是<b>單數 is</b>！",
      confusableGrammar: "<b>every + 單數名詞</b>（每一個，側重全體）vs <b>each + 單數名詞</b>（每一個，側重個體）vs <b>all + 複數名詞</b>（全部）。切記：every 後方絕不可接複數名詞！",
      extraVocab: [
        { w: "fleet", pos: "n.", grammar: "物流／租車超高頻字（company fleet 公司車隊／機隊）", zh: "車隊、機隊" },
        { w: "valid", pos: "adj.", grammar: "有效力的（反義詞 invalid 無效的；動詞 validate 驗證）", zh: "有效的" }
      ]
    },
    "d1205a-04": {
      qZh: "我們的品牌使用數個數位管道來觸及消費者：社群媒體是其一，而電子報則是另一個。",
      examForecast: "多益 Part 6 填空超常考 <b>another / other / others / the other</b> 四選一！先數總數：題目若出現 two / both（總數＝2）→ 選 <b>the other</b>；出現 several / many（總數 ≥ 3）→ 選 <b>another</b>。",
      confusableGrammar: "<b>other + 複數名詞</b>（其他的…）＝ <b>others</b>（代名詞，後面不再接名詞）；<b>another + 單數名詞</b>（另一個）；<b>the others</b>（剩餘全部）。千萬別寫 ❌ another + 複數名詞（除非表時間金額如 another two weeks）！",
      extraVocab: [
        { w: "digital channel", pos: "n.", grammar: "行銷常指「數位通路／管道」（reach shoppers 觸及消費者）", zh: "數位通路" }
      ]
    },
    "d1205a-05": {
      qZh: "公司物流團隊本季超越了所有目標，因為所有成員都緊密合作。",
      examForecast: "多益 Part 5 代名詞題常把 <b>its / it's / their / theirs</b> 放一起考。先看前面主詞是單數組織（the company / the team / the board）就配單數 <b>its</b>；若是複數人（the employees / members）才配 <b>their</b>！",
      confusableGrammar: "<b>所有格（its / your / their）＋名詞</b> vs <b>所有格代名詞（theirs / yours）不加名詞</b> vs <b>縮寫（it's ＝ it is / you're ＝ you are / they're ＝ they are）</b>。",
      extraVocab: [
        { w: "outperform", pos: "v.", grammar: "字首 out(超越) + perform(表現) → 表現優於、超越目標", zh: "表現超越" },
        { w: "collaborate", pos: "v.", grammar: "常搭介系詞 with（collaborate with partners 合作）；名詞 collaboration", zh: "合作、協作" }
      ]
    },
    "d1205a-06": {
      qZh: "下週二，工程副總裁將啟程前往我們的歐洲廠區進行為期三天的視察之旅。",
      examForecast: "多益非常愛考「數字複合形容詞」：<b>a five-year contract / a two-hour workshop / a 20-page manual</b>。若改寫成所有格，則可寫 <b>three days' trip</b>（不加連字號、複數加撇號），但有連字號就絕不加 s！",
      confusableGrammar: "<b>a three-day trip</b>（有連字號，day 單數，有冠詞 a）vs <b>a trip of three days</b>（無連字號，days 複數）vs <b>three days' notice</b>（三天前通知，複數所有格）。",
      extraVocab: [
        { w: "depart for", pos: "v. 片語", grammar: "商旅高頻：depart for + 目的地（出發前往…）；名詞 departure", zh: "啟程前往" },
        { w: "inspection", pos: "n.", grammar: "動詞 inspect（視察、檢查）；inspector（檢驗員）", zh: "視察、檢查" }
      ]
    },
    "d1205a-07": {
      qZh: "技師向陳女士保證，她公司廂型車的煞車檢查將於今天下午 4:30 前完成。",
      examForecast: "多益 Part 5 時態＋語態混合題最常搭 <b>by + 未來時間點</b>，除了 <b>will be + p.p.</b>，進階題也會考 <b>will have been + p.p.（未來完成被動）</b>，只要確認主詞是「物品被完成」就對了一半！",
      confusableGrammar: "<b>will finish（主動）</b> vs <b>will be finished（被動）</b>：finish 當及物動詞時，主詞是人用主動（He will finish the inspection），主詞是事／物必用被動（The inspection will be finished）！",
      extraVocab: [
        { w: "assure sb that...", pos: "v.", grammar: "多益易混淆三兄弟：assure（向人保證，後必接人）、ensure（確保，後接事）、insure（投保）！", zh: "向…保證" }
      ]
    },
    "d1205a-08": {
      qZh: "雖然 Marcus 在技術面試中感到緊張，但他昨天還是獲得錄取，擔任資深軟體分析師一職。",
      examForecast: "多益聽力與閱讀中，<b>get + p.p.</b> 出現頻率超高（例如 get promoted / get laid off / get reimbursed 獲得報銷），考題常問你同義替換（got hired ＝ was recruited / offered the job）！",
      confusableGrammar: "<b>get + p.p.（強調動作變化：被錄取／被炒）</b> vs <b>be + p.p.（強調狀態或一般被動）</b>；切記不可寫 ❌ got hiring（主動進行式錯）。",
      extraVocab: [
        { w: "analyst", pos: "n.", grammar: "字族：analyze (v.) / analysis (n.) / analytical (adj.) / analyst (n. 分析師)", zh: "分析師" }
      ]
    },
    "d1205a-09": {
      qZh: "我們的非營利基金會致力於在資源匱乏的偏鄉社區推動潔淨水技術的發展。",
      examForecast: "這題是多益 Part 5 必考「介系詞 to + V-ing / N」的招牌句型！下次空格可能挖在 <b>to 後面</b>（is dedicated to ___ clean water → 選 <b>advancing</b>，絕不選原形 advance）！",
      confusableGrammar: "<b>be dedicated to / be committed to / be devoted to</b> 的 to 全都是<b>介系詞</b>，後接名詞或動名詞 V-ing；不可與 <b>decide to / plan to（不定詞 to + 原V）</b>混淆！",
      extraVocab: [
        { w: "nonprofit", pos: "adj. / n.", grammar: "非營利組織（nonprofit foundation / organization）", zh: "非營利的" },
        { w: "advancement", pos: "n.", grammar: "發展、推進；職場也指「升遷（career advancement）」", zh: "進展、推動；升遷" }
      ]
    },
    "d1205a-10": {
      qZh: "儘管 Ed 上週一才加入會計分部，但他很快就適應了辦公室既定的工作流程。",
      examForecast: "多益 Part 5 最愛考「冠詞 a/the ＋ 空格 ＋ 名詞」的分詞形容詞題！常考字包括：<b>revised（修訂後的）、updated（更新後的）、proposed（提議中的）、enclosed（隨函附上的）、established（既定的）</b>。",
      confusableGrammar: "<b>V-ing 形容詞（主動／令人…的）</b> vs <b>p.p. 形容詞（被動／已完成狀態的）</b>：例 <b>developing country（開發中國家，進行中）</b> vs <b>developed country（已開發國家，已完成）</b>。",
      extraVocab: [
        { w: "adapt to", pos: "v. 片語", grammar: "超愛考易混淆：adapt（適應，常配 to）vs adopt（採納、收養，及物不配 to）！", zh: "適應" }
      ]
    },
    "d1205a-11": {
      qZh: "二十多年前，創始工程師們研發了一套節能冷卻演算法，至今仍驅動著我們的伺服器。",
      examForecast: "多益很喜歡在主詞和動詞都像被動的情境裡，反過來考「主動過去式」！判斷唯一標準：<b>看空格後面有沒有直接名詞受詞</b>——有受詞幾乎都是主動！",
      confusableGrammar: "<b>過去簡單式（developed）</b>搭配明確過去時間（two decades ago / in 2005 / last year）；<b>現在完成式（have developed）</b>絕不可搭配 ago 或過去特定年份！",
      extraVocab: [
        { w: "algorithm", pos: "n.", grammar: "科技文章高頻字（演算法）", zh: "演算法" },
        { w: "decade", pos: "n.", grammar: "十年（two decades ＝ 20 years，聽力閱讀常做數字替換！）", zh: "十年" }
      ]
    },
    "d1205a-12": {
      qZh: "根據公司通訊錄，我們的首席建築師已與一名小兒科外科醫師幸福結婚十二年。",
      examForecast: "多益 Part 5 固定介系詞配對題最愛考「不配 by 的被動」：<b>be known for（因…聞名）、be covered with（覆蓋著）、be equipped with（配備有）、be married to（與…結婚）</b>。",
      confusableGrammar: "<b>marry + 人（及物動詞，不加介系詞）</b>：He married Lisa in 2014（強調結婚動作）vs <b>be married to + 人</b>：He has been married to Lisa for 12 years（強調已婚狀態，可配 for + 一段時間）！",
      extraVocab: [
        { w: "directory", pos: "n.", grammar: "公司通訊錄／大樓樓層指示牌（company / building directory）", zh: "名錄、通訊錄、樓層指南" }
      ]
    },
    "d1205a-13": {
      qZh: "在貿易展開幕前，資深設計師協助新進實習生排列好所有展示海報。",
      examForecast: "多益考 help 時有兩種變化：① <b>help + 人 + 原V / to V</b> ② <b>help + 人 + with + 名詞</b>（例：help the intern with the posters）。看到後面是名詞而非動詞時，要選介系詞 with！",
      confusableGrammar: "<b>help + 人 + (to) V</b>（兩種皆可）vs <b>assist + 人 + in + V-ing / with + N</b>（同義字 assist 絕不可接原形動詞！）。",
      extraVocab: [
        { w: "intern", pos: "n.", grammar: "實習生（internship 實習計畫）", zh: "實習生" },
        { w: "exhibition", pos: "n.", grammar: "展覽會（動詞 exhibit 展出）", zh: "展覽" }
      ]
    },
    "d1205a-14": {
      qZh: "在我們出發前往會議中心之前，請行政助理為客座講者列印一份清楚的路線圖吧。",
      examForecast: "Part 5 使役動詞考題幾乎每回必出 1 題！除了考 <b>have 人 + 原V</b>，更常與 <b>get 人 + to V</b> 和 <b>ask/request 人 + to V</b> 混在一起考，一定要把「哪幾個不用 to」背成反射動作！",
      confusableGrammar: "三大免 to 使役動詞：<b>make / have / let + 人 + 原V</b>；需要 to 的請託動詞：<b>get / ask / tell / advise / urge / require + 人 + to V</b>！",
      extraVocab: [
        { w: "administrative", pos: "adj.", grammar: "行政管理的（administrative assistant 行政助理；administration 行政部門）", zh: "行政的" }
      ]
    },
    "d1205a-15": {
      qZh: "在公務專線一再接到騷擾電話後，Elena 聯繫電信業者並請對方更改了她的分機號碼。",
      examForecast: "多益最愛的商務外包句型：<b>have + 物品（contract / report / equipment / roof）+ p.p.（reviewed / translated / repaired）</b>，考場看到「請專業人士處理某物」一律選 p.p.！",
      confusableGrammar: "<b>had her number changed（使役被動：請別人改掉號碼）</b> vs <b>had changed her number（過去完成式：她自己早就改掉了）</b>——看受詞位置即可一秒分辨！",
      extraVocab: [
        { w: "provider", pos: "n.", grammar: "供應商／服務業者（telecom / internet / service provider）", zh: "供應商、業者" }
      ]
    },
    "d1205a-16": {
      qZh: "當我的筆電電池在客戶簡報前剛好沒電時，櫃檯人員親切地讓我使用她桌上的備用平板。",
      examForecast: "多益若把 let 換成 <b>allow / permit / enable</b>，空格答案就會瞬間變成 <b>to use</b>！做題時一定要看清楚前面動詞是 let（不加 to）還是 allow（要加 to）！",
      confusableGrammar: "<b>let + 人 + 原V</b>（主動；且 let 很少用被動）vs <b>allow / permit + 人 + to V</b>（主動）vs <b>allow / permit + V-ing</b>（中間沒「人」時直接接 V-ing！例：We don't permit smoking here）。",
      extraVocab: [
        { w: "client pitch", pos: "n.", grammar: "商務提案簡報（pitch a proposal 提案推銷）", zh: "客戶提案簡報" },
        { w: "spare", pos: "adj.", grammar: "備用的、多餘的（spare tablet / spare key / spare parts 備用零件）", zh: "備用的" }
      ]
    },
    "d1205a-17": {
      qZh: "您的班機一降落在新加坡，請別忘記要打電話給區域經理。",
      examForecast: "多益最愛考「接 to V 與 V-ing 意思完全不同」的五大動詞：<b>forget / remember / stop / regret / try</b>！看到 <b>regret to inform you（很遺憾通知您）</b>永遠是 to V！",
      confusableGrammar: "<b>forget to V（忘記要去做）</b> vs <b>forget V-ing（忘記曾做過）</b>；<b>stop to V（停下來去做另一件事）</b> vs <b>stop V-ing（停止正在做的事）</b>；<b>regret to say/inform（遺憾告知）</b> vs <b>regret V-ing（後悔曾做過）</b>！",
      extraVocab: [
        { w: "as soon as", pos: "conj.", grammar: "一…就…（時間子句用現在式 lands 代未來式！）", zh: "一…就…" }
      ]
    },
    "d1205a-18": {
      qZh: "深夜不適當休息還持續查看工作郵件，經常會導致員工職業倦怠。",
      examForecast: "多益 Part 5 句首挖空題有兩大高頻答案：① <b>V-ing 當主詞</b>（後面有單數動詞如 leads / requires / is）② <b>To V 表目的</b>（後面有逗號，如 To reduce costs, the firm...）。看有沒有「逗號＋主詞」就能秒分！",
      confusableGrammar: "<b>Checking emails leads to...（動名詞主詞，後面直接接動詞 leads，無逗號）</b> vs <b>Checking emails, he noticed...（分詞構句，有逗號＋人主詞 he）</b>！",
      extraVocab: [
        { w: "burnout", pos: "n.", grammar: "職場健康閱讀高頻詞（職業倦怠、過勞）", zh: "職業倦怠、精疲力竭" },
        { w: "lead to", pos: "phr.", grammar: "導致、造成（to 是介系詞，後接名詞或 V-ing；＝ result in）", zh: "導致、引發" }
      ]
    },

    // === 實戰第 18 回（d1205b-01 ~ d1205b-18）===
    "d1205b-01": {
      qZh: "在開設海外分公司之前，顧問團隊必須研究消費者在新興市場中的行為模式。",
      examForecast: "多益 Part 5/6 常在 <b>tell me / explain / determine / understand / wonder</b> 後面接疑問詞子句（how / where / why / when + S + V），故意放一個倒裝選項（do consumers...）當陷阱！",
      confusableGrammar: "<b>直接問句（倒裝）</b>：How do consumers behave? vs <b>間接問句／名詞子句（不倒裝）</b>：...study how consumers behave. 唯一例外：疑問詞本身當主詞時（who called），語序本來就是 S + V！",
      extraVocab: [
        { w: "emerging market", pos: "n.", grammar: "財經商務必背詞（新興市場；動詞 emerge 浮現、興起）", zh: "新興市場" }
      ]
    },
    "d1205b-02": {
      qZh: "採購經理為新實驗室所申請的項目，超出了我們剩餘的季度設備預算。",
      examForecast: "句首挖空＋後方有個缺少受詞的句子（___ the manager requested / ___ impressed the clients）→ 99% 選 <b>What</b>；若後方句子完整（___ the store will close surprised us）→ 選 <b>That</b>！",
      confusableGrammar: "<b>What（複合關代 ＝ the thing that，子句缺主詞或受詞）</b> vs <b>That（名詞子句連接詞，無語意，子句必須完整）</b>。記住：What 前面絕不可再出現先行詞名詞！",
      extraVocab: [
        { w: "procurement", pos: "n.", grammar: "多益企業採購部門必背字（procurement manager 採購經理；動詞 procure 採購）", zh: "採購" },
        { w: "exceed", pos: "v.", grammar: "超過、超出（預算／預期：exceed the budget / expectations）", zh: "超過、超出" }
      ]
    },
    "d1205b-03": {
      qZh: "鑑於複雜的稅法變動，我們的稽核員強烈建議公司立即諮詢國際稅務專家。",
      examForecast: "這是多益 800+ 分水嶺必考題！不只動詞（recommend / suggest / insist / require），形容詞句型 <b>It is essential / imperative / mandatory / vital that + S + (should) + 原形 V</b> 也是完全一樣的考法！",
      confusableGrammar: "<b>recommend + V-ing</b>（不接人，例：recommend consulting）vs <b>recommend + that + S + 原V</b>（接子句，例：recommend that the firm consult）vs <b>recommend + 人 + to V</b>（較少考，多益最愛前兩種）！",
      extraVocab: [
        { w: "Given + N", pos: "prep.", grammar: "放句首表「鑑於、考慮到（＝ Considering）」，多益 Part 5/6 超高頻介系詞！", zh: "鑑於、考慮到" },
        { w: "auditor", pos: "n.", grammar: "稽核員、審計師（audit 審計、查帳）", zh: "稽核員、審計師" }
      ]
    },
    "d1205b-04": {
      qZh: "市議會計畫為凡是符合低收入補助資格的民眾擴大可負擔住宅方案。",
      examForecast: "多益 Part 5 超愛把這題反過來挖空在 <b>those</b> 的位置：...for ___ who qualify for assistance → 答案秒選 <b>those</b>（不選 they / them / anyone，因後方動詞 qualify 是複數）！",
      confusableGrammar: "<b>those who + 複數動詞</b>（凡是…的人們）vs <b>anyone who + 單數動詞</b>（任何…的人，例：anyone who qualifies）。看動詞有沒有加 -s 就能反推前面選 those 還是 anyone！",
      extraVocab: [
        { w: "affordable", pos: "adj.", grammar: "負擔得起的、平價的（動詞 afford 負擔得起）", zh: "負擔得起的" }
      ]
    },
    "d1205b-05": {
      qZh: "幸好，我原本預期的供應鏈瓶頸在假期出貨高峰期並未成真。",
      examForecast: "多益 Part 6 與長難句閱讀最常出現「省略受格關代」的結構（例：the vendor we contacted yesterday），讀到「兩個名詞直接撞在一起（bottleneck + I）」時，立刻知道中間省略了 that/which！",
      confusableGrammar: "<b>受格關代可省略</b>：the problem (that/which) I expected（後方不可再加 it）vs <b>主格關代不可省略</b>：the problem that occurred yesterday（缺主詞，that 不可省）！",
      extraVocab: [
        { w: "materialize", pos: "v.", grammar: "（計畫／擔憂）成真、具體化、實現", zh: "實現、成真" },
        { w: "bottleneck", pos: "n.", grammar: "物流與專案管理高頻字（瓶頸、阻礙進度的環節）", zh: "瓶頸" }
      ]
    },
    "d1205b-06": {
      qZh: "早上八點前的清晨，是我唯一能不被打斷、專心審閱複雜財務稽核報告的安靜時段。",
      examForecast: "多益最愛考 <b>when vs which</b> 的陷阱！若題目改成 Early morning is the time ___ I enjoy most（enjoy 缺受詞！），這時即使先行詞是時間，也必須選 <b>which / that</b> 而非 when！",
      confusableGrammar: "<b>when（關係副詞 ＝ at/on/in which）</b>：後方子句必須完整不缺名詞；<b>which（關係代名詞）</b>：後方子句必須缺主詞或受詞！",
      extraVocab: [
        { w: "without being interrupted", pos: "被動動名詞", grammar: "複習 12/05 Ch15：介系詞 without ＋ being p.p.（不被打斷地）", zh: "不被打斷地" }
      ]
    },
    "d1205b-07": {
      qZh: "上週末，我讀了一本關於丹下健三的精彩傳記，他是一位重塑現代都市建築的知名日本建築師。",
      examForecast: "多益 Part 6 人物介紹、新聞稿（Press Release）與演講介紹詞幾乎必考同位語結構（例：Ms. Lee, <b>the newly appointed CFO</b>, will speak...），考你不要多加無關代的動詞 is！",
      confusableGrammar: "<b>同位語（名詞片語，無動詞）</b>：Tange, a renowned architect, ... vs <b>完整非限定子句（有 who + 動詞）</b>：Tange, who was a renowned architect, ...。切記不可寫一半（❌ , is a architect 或 ❌ , who a architect）！",
      extraVocab: [
        { w: "renowned", pos: "adj.", grammar: "＝ famous / well-known / prestigious（知名的、享譽盛名的）", zh: "知名的、享負盛名的" },
        { w: "insightful", pos: "adj.", grammar: "富有洞察力的、見解深刻的（名詞 insight 洞察力）", zh: "有見地的、深刻的" }
      ]
    },
    "d1205b-08": {
      qZh: "在主廳觀看現場原型機示範的投資人們，對電池的快速充電速度印象深刻。",
      examForecast: "這是多益 Part 5 出現頻率最高的高分題型（每回 2–3 題）！只要句子裡已經有一個主要動詞（were impressed），空格在名詞後面修飾它，就只在 <b>V-ing（主動有受詞）</b> 與 <b>p.p.（被動無受詞）</b> 之間二選一！",
      confusableGrammar: "<b>The investors watching the demo...（主動：正在觀看示範的投資人）</b> vs <b>The demo watched by the investors...（被動：被投資人觀看的示範）</b>！",
      extraVocab: [
        { w: "prototype", pos: "n.", grammar: "研發與製造業高頻詞（產品原型、樣機）", zh: "原型機、樣機" }
      ]
    },
    "d1205b-09": {
      qZh: "由於全國合格商用駕駛嚴重短缺，第三季的區域貨運成本大幅上漲。",
      examForecast: "多益每次必考 2 題以上「介系詞 vs 連接詞」判斷！常考同義表：<b>because of ＝ due to ＝ owing to ＝ on account of (+ 名詞)</b> vs <b>because ＝ since ＝ as ＝ now that (+ 子句)</b>。",
      confusableGrammar: "<b>due to + N</b>（介系詞）vs <b>due to the fact that + S + V</b>（連接詞）；同樣地，<b>despite + N</b> vs <b>despite the fact that + S + V</b>！",
      extraVocab: [
        { w: "freight", pos: "n.", grammar: "貨運、貨物運費（freight costs 貨運成本）", zh: "貨運、貨物" }
      ]
    },
    "d1205b-10": {
      qZh: "這場年度金融科技高峰會吸引了如此熱烈的人潮，以致於主辦單位不得不加開備用禮堂。",
      examForecast: "多益除了考 <b>such + a/an + adj. + 單數N</b>，也常考複數或不可數名詞：<b>such + adj. + 複數／不可數名詞 + that</b>（例：such complex regulations that... / such helpful advice that...），一樣選 such！",
      confusableGrammar: "<b>such + a/an + adj. + 單數N</b>（such an enthusiastic crowd）＝ <b>so + adj. + a/an + 單數N</b>（so enthusiastic a crowd，較罕見但正確）！看冠詞 a/an 在形容詞前面就 100% 選 such！",
      extraVocab: [
        { w: "overflow", pos: "n. / adj.", grammar: "超額容納的（overflow auditorium 備用／分流禮堂）", zh: "溢流、備用分流的" }
      ]
    },
    "d1205b-11": {
      qZh: "這套新的報關軟體顯得如此複雜，以致於幾位船務人員需要額外的實作訓練。",
      examForecast: "多益常把 <b>so / such / too / enough</b> 四個放一起考！看後半句：接 <b>that + 完整子句</b> → 鎖定 so / such；接 <b>to + 原形動詞</b> → 鎖定 too / enough！",
      confusableGrammar: "<b>so + adj. + that...</b>（如此…以致於…）vs <b>too + adj. + to V</b>（太…而不能…）vs <b>adj. + enough + to V</b>（足夠…可以…，注意 enough 放形容詞後方！）。",
      extraVocab: [
        { w: "customs declaration", pos: "n.", grammar: "國際貿易必背：海關申報（customs 恆複數表「海關」）", zh: "海關申報" }
      ]
    },
    "d1205b-12": {
      qZh: "這場客戶導入線上研討會獲得了如此多正面回饋，以致於行銷部決定每月定期舉辦系列講座。",
      examForecast: "這是考場殺手級例外！題目只要出現 <b>___ many applicants / ___ much feedback / ___ few seats / ___ little time + that</b>，別懷疑，立刻選 <b>so</b>！",
      confusableGrammar: "唯一例外：當 <b>little</b> 意思不是「少」，而是「小小的（體積小）」時，配可數名詞依然用 <b>such</b>（例：such a little box ＝ 這麼小的盒子）！但表數量少（little energy / little time）必用 <b>so little</b>！",
      extraVocab: [
        { w: "onboarding", pos: "n.", grammar: "新員工入職引導／新客戶導入流程（現代職場超高頻字）", zh: "入職引導、客戶導入" }
      ]
    },
    "d1205b-13": {
      qZh: "除非完成強制的九十天考核期，否則試用期員工將不符合完整醫療福利的資格。",
      examForecast: "多益條件子句題最常拿 <b>unless（除非）</b>、<b>until（直到）</b>、<b>provided that（只要）</b>、<b>as long as（只要）</b> 放在一起考邏輯判斷，務必先讀懂「肯定條件」還是「否定條件（如果不…就不會…）」！",
      confusableGrammar: "<b>unless（＝ if ... not）</b> 後方通常接肯定句，不要重複否定（❌ unless he doesn't complete）；且引導條件子句時用<b>現在簡單式（completes）代替未來式</b>！",
      extraVocab: [
        { w: "probationary", pos: "adj.", grammar: "試用期的（probation period 試用期）", zh: "試用期的" },
        { w: "evaluation", pos: "n.", grammar: "考核、評估（動詞 evaluate 評估）", zh: "評估、考核" }
      ]
    },
    "d1205b-14": {
      qZh: "因為這座戶外音樂節場地配有伸縮式屋頂，就算下大雨，晚間音樂會仍將如期舉行。",
      examForecast: "多益最愛考 <b>even if（即使，假設）</b> 與 <b>unless（除非）</b> 的邏輯相反對決！看到主句是「照常進行（will proceed / will go ahead）」＋後面是壞狀況（it rains / costs rise）→ 秒選 <b>even if</b>！",
      confusableGrammar: "<b>even if（連接詞，接句子：即使…）</b> vs <b>even though（連接詞，接句子：雖然…）</b> vs <b>even（副詞，不能單獨連接兩句子！❌ Even it rains）</b>！",
      extraVocab: [
        { w: "retractable", pos: "adj.", grammar: "字根 re(回) + tract(拉) + -able → 可伸縮收合的", zh: "可伸縮的" }
      ]
    },
    "d1205b-15": {
      qZh: "很遺憾您下個月無法參加大阪客戶參訪團，但萬一您的行程空出時間，我們仍會為您保留一個名額。",
      examForecast: "多益商業書信超高頻雙胞胎：<b>in the event of + 名詞</b>（例：in the event of an emergency）vs <b>in the event that + 主詞＋動詞</b>（例：in the event that you need assistance），考前一定要會秒辨！",
      confusableGrammar: "同類「of（介系詞）vs that（連接詞）」必背組：① <b>in case of + N</b> vs <b>in case (that) + S+V</b> ② <b>in the event of + N</b> vs <b>in the event that + S+V</b> ③ <b>regardless of + N</b>（不接 that）。",
      extraVocab: [
        { w: "open up", pos: "phr.", grammar: "（行程）空出時間／（機會、職缺）出現", zh: "空出時間；出現機會" }
      ]
    },
    "d1205b-16": {
      qZh: "業務總監偏好舉辦面對面的客戶晚宴；另一方面，區域財務主管則傾向簡短的線上會議以節省差旅費用。",
      examForecast: "多益 Part 6 段落填空最常考「雙逗號夾心副詞」：<b>, however, / , therefore, / , moreover, / , on the other hand, / , for instance,</b>。只要看到左右都是逗號夾在主詞與動詞之間，就只能選副詞！",
      confusableGrammar: "<b>whereas / while（連接詞，放句中逗號後直接接 S+V）</b>：The sales director prefers X, whereas the finance head favors Y. vs <b>on the other hand（副詞片語，可夾在主詞與動詞中間）</b>！",
      extraVocab: [
        { w: "favor", pos: "v. / n.", grammar: "當動詞＝「偏好、支持（＝ prefer）」；當名詞＝「幫忙（do me a favor）」", zh: "偏好、支持；幫忙" }
      ]
    },
    "d1205b-17": {
      qZh: "Kevin 在大學修了四年商用日語。儘管如此，他在大阪參加快節奏的技術談判時仍然聽得很吃力。",
      examForecast: "多益 Part 6 轉折詞幾乎每篇必考 1 題！記得把轉折副詞家族整組背起來：<b>However ＝ Nevertheless ＝ Nonetheless ＝ Still ＝ Yet（然而／儘管如此）</b>。",
      confusableGrammar: "<b>Nonetheless / Nevertheless（副詞，前有句號或分號、後有逗號）</b> vs <b>Although / Even though（連接詞，後面直接接主詞動詞，不加逗號）</b>！",
      extraVocab: [
        { w: "negotiation", pos: "n.", grammar: "談判、協商（動詞 negotiate）", zh: "談判、協商" }
      ]
    },
    "d1205b-18": {
      qZh: "所有部門主管必須在週五中午前上傳第四季人力預測，否則薪資系統將會自動鎖定。",
      examForecast: "這題是檢查「標點符號敏感度」的經典考法！若是<b>句號或分號</b>隔開兩句，選連接副詞 <b>otherwise</b>；若是<b>逗號</b>隔開兩句，就必須選具備連接功能的 <b>or / or else</b>！",
      confusableGrammar: "<b>, or else + S + V</b>（對等連接詞，逗號即可接兩句）vs <b>; otherwise, + S + V</b>（副詞，前面須用分號或句號，不可只用逗號直接黏兩句）！",
      extraVocab: [
        { w: "forecast", pos: "n. / v.", grammar: "商務預測（sales / staffing / weather forecast）；過去式與 p.p. 皆同形 forecast", zh: "預測、預報" }
      ]
    }
  });
})();
