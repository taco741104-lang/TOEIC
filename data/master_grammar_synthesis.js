// 融會貫通：多益文法・解題・字彙 15 大核心主題寶典
// 整合《旋元佑文法 Ch01–25》×《旋元佑文法解題》× 尚老師 E/F/G × 羅拉/TOEIC Coach YT × Azar 185張照片精華
window.MASTER_SYNTHESIS_TOPICS = [
  {
    id: "t01",
    badge: "旋 Ch01 · 句型地基",
    title: "主題 01｜五大基本句型與「數動詞引擎」破題法",
    core: "英文再長的句子，骨幹都只有「主詞 S ＋ 動詞 V（引擎）」。動詞的種類決定後面要接「受詞 O」還是「補語 C（形容詞／名詞）」，多益 70% 的結構題只要先抓出 S 和 V 就能瞬間破題！",
    formulas: [
      "S + V（不及物，無受詞，如 arrive / happen / rise）",
      "S + V + C（連綴動詞 be / look / seem / remain / become + 形容詞）",
      "S + V + O + C（不完全及物：find / make / keep / consider + 受詞 + 形容詞或 p.p.）"
    ],
    voices: [
      { who: "📘 旋元佑（結構邏輯）", text: "不要死背句型編號，關鍵是看「動詞」需不需要受詞或補語。特別注意 <code>find / make / keep + O + adj.</code>，補語是用來說明受詞狀態的，所以必須用形容詞而非副詞！" },
      { who: "🔥 羅拉／TOEIC Coach（考場口訣）", text: "「數引擎法」：一個簡單句只能有一顆引擎（動詞）。如果句尾已經有動詞、中間又沒有連接詞，空格絕對不能再填動詞，立刻改找分詞或介系詞！" },
      { who: "🎓 尚老師（閱讀實戰）", text: "Part 6/7 讀長句時「除了 S 跟 V，盡量不要做繁瑣分析」——先抓主詞跟動詞懂核心大意，速度才會快！" }
    ],
    exampleEn: "The board of directors found the external auditor's revised report extremely informative.",
    exampleZh: "董事會認為外部稽核員修訂後的報告極具參考價值。",
    traps: "看到 <code>found the report extremely ___</code>，別被副詞 extremely 騙去選副詞！extremely 是修飾後面的形容詞補語（informative）。另外 <code>remain / become / seem</code> 後面也要接形容詞！",
    vocab: [["informative", "資訊豐富的"], ["remain", "保持／仍然是"], ["external auditor", "外部稽核員"]],
    drillLink: "review.html",
    drillLabel: "🎧 去 U7 刷旋元佑＆基礎句型題（第 3 回）"
  },
  {
    id: "t02",
    badge: "旋 Ch02 · Azar Ch8",
    title: "主題 02｜名詞片語、不可數名詞與複合形容詞",
    core: "名詞片語的標準結構是「限定詞（a / the / my / this）＋（副詞）＋形容詞＋名詞」。多益最愛考「不可數名詞絕不加 a/an 或 -s」以及「連字號複合形容詞絕不加 -s」！",
    formulas: [
      "限定詞 + (副詞) + 形容詞 + 名詞（例：a highly effective strategy）",
      "六大不可數名詞：advice / information / equipment / furniture / luggage / correspondence",
      "連字號複合形容詞：a + 數字-單數名詞 + 名詞（a three-day trip / a five-year study）"
    ],
    voices: [
      { who: "📘 旋元佑（名詞片語觀）", text: "英文名詞很少光溜溜出現，前面幾乎一定帶著限定詞（冠詞或所有格）。如果看到單數可數名詞前面沒有 a / the / my，那句話十有八九有文法錯誤！" },
      { who: "📝 Azar 12/05 課堂筆記", text: "你的手寫講義重點：<code>some advice</code>（❌ an advice / advices）、<code>a three-day trip</code>（❌ three-days trip）。" },
      { who: "🎓 尚老師（字彙考點）", text: "多益特別愛考「看似複數其實不可數」或「特定集合名詞」，例如 <code>merchandise（商品）</code>、<code>correspondence（書信）</code>、<code>luggage（行李）</code>，一律配單數動詞！" }
    ],
    exampleEn: "Before signing the lease, our team requested some legal advice and scheduled a three-day inspection trip.",
    exampleZh: "在簽署租約前，我們團隊尋求了一些法律建議，並安排了為期三天的視察之旅。",
    traps: "易混淆拼字：<code>advice (n. 不可數建議)</code> vs <code>advise (v. 動詞建議)</code>；<code>correspondence (n. 書信往來)</code> vs <code>correspondent (n. 通訊記者)</code>！",
    vocab: [["equipment", "設備（不可數）"], ["correspondence", "往來信件（不可數）"], ["merchandise", "商品（不可數）"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 17 回（Q2, Q6）實戰"
  },
  {
    id: "t03",
    badge: "旋 Ch03 · 尚老師 F-11",
    title: "主題 03｜代名詞格位、反身代名詞與 another / other 家族",
    core: "代名詞題是 Part 5 佔分最甜的 10 秒秒殺題！只要看空格在句子中的位置（主詞／受詞／所有格＋名詞／反身強調），搭配「總數＝2 用 the other、總數≥3 用 another」，幾乎零失誤！",
    formulas: [
      "主格 (he) + V｜V/介系詞 + 受格 (him)｜所有格 (his) + N｜所有格代名詞 (his/theirs) 不加 N",
      "總數＝2：one ..., the other ...｜總數 ≥ 3：one ..., another ...｜other + 複數N ＝ others",
      "凡是…的人：those who + 複數動詞（絕不寫 they who！）"
    ],
    voices: [
      { who: "📘 旋元佑（指稱一致性）", text: "代名詞一定要回頭找它代替的「先行詞」，確認單複數一致！公司、團隊（the company / the team）在美式英文視為單數，所有格用 <code>its</code>（無撇號）！" },
      { who: "🎓 尚老師（多益 F-11 必考）", text: "看到空格後緊接 <code>who + 複數動詞</code>，不要猶豫，直接秒殺 <b>those</b>（those who complete the survey...）！" },
      { who: "📝 Azar 12/05 課堂筆記", text: "區分 <code>its（所有格：它的）</code> 與 <code>it's（＝ it is 縮寫）</code>，以及反身代名詞 <code>by oneself（獨自）</code>。" }
    ],
    exampleEn: "To express our gratitude, those who complete the survey will receive an exclusive coupon for their next purchase.",
    exampleZh: "為表達感謝，凡是完成問卷的人都將獲得下次消費的專屬優惠券。",
    traps: "千萬別把 <code>it's</code> 當成所有格！也不要寫 ❌ <code>the another</code>（英文沒這寫法）或 ❌ <code>another + 複數名詞</code>（除非表時間金額如 another two weeks）。",
    vocab: [["exclusive", "獨家的、專屬的"], ["collaborate", "合作"], ["outperform", "表現超越"]],
    drillLink: "grammar.html",
    drillLabel: "📘 去 U1 Ch9 個人名詞代名詞盲點特訓"
  },
  {
    id: "t04",
    badge: "旋 Ch04–06 · 詞性秒殺",
    title: "主題 04｜形容詞、副詞位置與比較級／最高級句法",
    core: "多益 Part 5 有將近三分之一考詞性！掌握「形容詞修飾名詞、副詞修飾動詞／形容詞／副詞／整句話」，加上比較級修飾副詞（much / far / significantly + 比較級），就能 5 秒秒殺！",
    formulas: [
      "修飾名詞：限定詞 + 副詞 + 形容詞 + 名詞（a remarkably practical workshop）",
      "修飾動作：動詞 + 副詞（rose sharply / expanded significantly）",
      "加強比較級：much / far / even / significantly + 比較級（絕不用 very + 比較級！）"
    ],
    voices: [
      { who: "📘 旋元佑（比較句對稱原則）", text: "比較級 <code>than</code> 與 <code>as ... as</code> 前後比較的對象必須「結構對等」！例如比較兩家公司的營收，後方要用 <code>that of</code>（單數）或 <code>those of</code>（複數）避免重複。" },
      { who: "🎓 尚老師（Part 5 先看選項法）", text: "先看 ABCD 四選項，如果是同字根不同字尾（analyze / analysis / analytical / analytically），只看空格前後兩個字，10 秒內拿分！" },
      { who: "🔥 42 支 YT 高頻統計", text: "小心「長得像副詞其實是形容詞」的字：<code>friendly, costly, timely, likely, daily</code>，以及「加 -ly 意思大變」：<code>hard（努力）vs hardly（幾乎不）</code>、<code>late（遲）vs lately（最近）</code>！" }
    ],
    exampleEn: "Consumer demand for winter coats rose dramatically, making this season far more profitable than last year.",
    exampleZh: "消費者對冬季大衣的需求急劇攀升，使本季獲利遠高於去年。",
    traps: "切記 <code>very</code> 不能修飾比較級（❌ very more profitable → ✅ far / much more profitable）；修飾 <code>worth</code> 要用 <code>well worth</code>（❌ very worth）！",
    vocab: [["dramatically", "急劇地"], ["analytical", "分析的"], ["timely", "及時的（adj.）"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 刷詞性與比較題（第 2 & 6 回）"
  },
  {
    id: "t05",
    badge: "旋 Ch07 · 尚老師 F/G",
    title: "主題 05｜介系詞核心意象與多益必考複合介系詞",
    core: "介系詞後面永遠接「名詞或動名詞 V-ing」（絕不接原形動詞或完整句子！）。除了基本時間地點，多益更愛考商務書信常見的「複合介系詞片語」與「by vs until」！",
    formulas: [
      "時間截止 vs 持續：by Friday（週五前完成一次動作）vs until Friday（持續到週五為止）",
      "商務複合介系詞：on behalf of（代表）/ in the event of（萬一）/ in compliance with（遵守）/ prior to（在…前）",
      "Under 固定搭配：under the guidance of / under construction / under warranty / under review"
    ],
    voices: [
      { who: "📘 旋元佑（空間與抽象延伸）", text: "每個介系詞都有核心空間意象：<code>on</code> 是「接觸表面／持續狀態」、<code>under</code> 是「在…覆蓋／管轄之下」、<code>upon</code> 是「一接觸就立刻發生（upon returning）」！" },
      { who: "🔥 羅拉老師（灰姑娘 vs 阿甘口訣）", text: "「灰姑娘 <b>by</b>」午夜 12 點前一定要完成（一次性動作：submit by Friday）；「阿甘 <b>until</b>」一直跑到某個時間點為止（持續性狀態：stay open until 9 PM）！" },
      { who: "🎓 尚老師（多益 F/G 講義）", text: "多益 G-4 與 G-10 狂考：<code>under the guidance of</code>、<code>in the event of</code>、<code>by means of</code>、<code>on behalf of</code>，以及 <code>be of great help ＝ very helpful</code>！" }
    ],
    exampleEn: "Under the guidance of the project lead, all reimbursement claims must be submitted by Friday in compliance with company policy.",
    exampleZh: "在專案負責人指導下，所有報帳申請必須依循公司規定於週五前提交。",
    traps: "區分 <code>prior to / in addition to / due to / be dedicated to</code> 的 <b>to</b> 全是介系詞，後面動詞必須加 <b>-ing</b>！另外 <code>Despite</code> 絕不加 of！",
    vocab: [["in compliance with", "遵守"], ["prior to", "在…之前"], ["on behalf of", "代表"]],
    drillLink: "hacks.html",
    drillLabel: "🔥 去 U6 複習羅拉老師介系詞口訣"
  },
  {
    id: "t06",
    badge: "旋 Ch09 · 羅拉 & 尚老師 G",
    title: "主題 06｜動詞時態時間軸＆「時間條件子句」現在式代未來",
    core: "時態題不用靠語感猜，只要在句子裡抓出「時間線索詞」！掌握過去式、現在完成式、過去完成式，以及最毒的「時間／條件副詞子句禁用 will」，時態題全拿！",
    formulas: [
      "過去點（yesterday / ago / in 2021）→ 過去簡單式 (V-ed)",
      "過去至今（since / for / over the past 5 years）→ 現在完成式 (has/have + p.p.)",
      "時間／條件子句（when / once / until / before / as soon as / if / unless）→ 用「現在式或現在完成式」代未來（禁用 will！）",
      "By the time + 過去式 → 主句配「過去完成式 (had p.p.)」｜By the time + 現在式 → 主句配「未來完成式 (will have p.p.)」"
    ],
    voices: [
      { who: "📘 旋元佑（簡化時間軸觀念）", text: "把動詞的「時間（過去／現在／未來）」與「狀態（簡單／進行／完成）」分開看！完成式（have + p.p.）本質就是「到某個時間基準點為止已經累積完成」。" },
      { who: "🔥 羅拉老師（By the time 雙完成式）", text: "看到 <code>By the time</code> 立刻檢查它的時態：配過去式就選 <b>had + p.p.</b>，配現在式就選 <b>will have + p.p.</b>，考場一秒秒殺！" },
      { who: "🎓 尚老師（多益 G-10 進階考點）", text: "時間子句不只能用現在簡單式代未來，強調「直到修好／完成為止」時常用<b>現在完成式</b>：<code>Until the heating system has been fixed, staff may work from home.</code>" }
    ],
    exampleEn: "Over the past five years, the firm has expanded rapidly; once the new warehouse opens next month, delivery times will drop.",
    exampleZh: "過去五年來該公司快速擴張；一旦新倉庫下個月啟用，交貨時間將會縮短。",
    traps: "現在完成式（<code>has expanded</code>）絕不可搭配明確過去時間 <code>ago / yesterday / last year</code>！看到 <code>five years ago</code> 必選過去式 <code>expanded</code>！",
    vocab: [["over the past...", "過去…以來"], ["once", "一旦（連接詞）"], ["automatically", "自動地"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 2 & 6 回刷時態與 Until 考題"
  },
  {
    id: "t07",
    badge: "旋 Ch10 · Azar Ch11/15",
    title: "主題 07｜被動語態、使役動詞鐵三角與「物 + need + V-ing」",
    core: "判斷主動或被動最準的方法不是翻中文，而是看「空格後面有沒有直接名詞受詞」！再把使役動詞鐵三角與「物品 + need + V-ing 表被動」背成反射，這區穩拿滿分！",
    formulas: [
      "基本被動：be / get + p.p.（助動詞 be p.p. / 進行 being p.p. / 完成 have been p.p.）",
      "使役鐵三角：① make / have / let + 人 + 原V ② get + 人 + to V ③ have / get + 物 + p.p.",
      "特殊被動：物品主詞 + need / require + V-ing ＝ need to be + p.p.（The office needs painting.）",
      "不配 by 的固定被動：be dedicated to / be married to / be equipped with / be satisfied with"
    ],
    voices: [
      { who: "📘 旋元佑（及物性檢查）", text: "只有「及物動詞」才有被動語態！像 <code>happen / occur / take place / consist of / break down / rise</code> 這些不及物動詞，永遠不能寫成 be + p.p.！" },
      { who: "📝 Azar 11/21 & 12/05 課堂講義", text: "兩堂課重複狂考 <code>have + 物 + p.p.</code>（外包服務：have the office refurbished）與 <code>物 + need + V-ing</code>（The AC needs inspecting / The oven needed replacing）！" },
      { who: "🎓 尚老師（主被動快篩）", text: "空格後有 <code>by + 行為者</code> 或沒有受詞 → 優先找被動；空格後直接黏著名詞受詞 → 95% 是主動！" }
    ],
    exampleEn: "Before the visiting executives arrive, we should have the conference room refurbished because the carpet urgently needs replacing.",
    exampleZh: "在來訪高階主管抵達前，我們應該請人把會議室重新翻修，因為地毯迫切需要更換。",
    traps: "區分 <code>had her number changed（使役被動：請電信公司改掉號碼）</code> vs <code>had changed her number（過去完成式：自己早就改了）</code>；<code>be married to</code> 絕不可寫 married with！",
    vocab: [["refurbish", "翻新裝修"], ["disrupt", "干擾、中斷"], ["dismiss", "解僱、駁回"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 17 回（Q7–Q16）刷被動與使役題海"
  },
  {
    id: "t08",
    badge: "旋 Ch11–12, 21 · 羅拉倒裝",
    title: "主題 08｜假設語氣、意志動詞原形 V 與「省略 If 倒裝」",
    core: "多益 750+ 分水嶺必考三大語氣結構：① 與現在／過去相反的 If 假設 ② 省略 If 把 Should / Were / Had 提到句首倒裝 ③ recommend / require + that + (should) 原形 V！",
    formulas: [
      "省略 If 三大倒裝：① Should you need...（萬一需要）② Were I you...（若我是你）③ Had we known...（早知道的話）",
      "意志動詞假設：recommend / suggest / insist / require / demand + that + S + (should) 原形 V",
      "過去遺憾：should have (been) + p.p.（過去本該做／本該被做，卻沒做）"
    ],
    voices: [
      { who: "📘 旋元佑（語氣＝表達「非事實」）", text: "英文用「動詞退一個時態」來表達假設（非事實）：現在相反用過去式 <code>were</code>，過去相反用 <code>had + p.p.</code>。而 <code>Should</code> 放句首則表達未來「萬一」的客氣假設！" },
      { who: "🔥 羅拉老師（省略 If 倒裝必考）", text: "多益商業書信結尾 10 封有 8 封會寫 <b>Should you have any questions, please contact us.</b>！看到句首空格＋主詞＋原形動詞，直接秒選 <b>Should</b>！" },
      { who: "📝 Azar Ch12 課堂考點", text: "看到 <code>auditor recommends that the firm ___ a specialist</code>，雖然 the firm 是單數，但因為省略了 should，千萬別加 -s，勇敢選原形動詞 <b>consult</b>！" }
    ],
    exampleEn: "Should you require further assistance, our auditor strongly recommends that your team consult a tax specialist immediately.",
    exampleZh: "萬一您需要進一步協助，我們的稽核員強烈建議貴團隊立即諮詢稅務專家。",
    traps: "看到句首 <code>Had the manager known...</code> 不要以為是問句！只要句尾是句點且主句有 <code>would have p.p.</code>，那就是省略 If 的過去假設倒裝！",
    vocab: [["consult", "諮詢"], ["imperative", "極為重要的"], ["auditor", "稽核員"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 2 & 18 回刷倒裝與意志動詞題"
  },
  {
    id: "t09",
    badge: "旋 Ch08 · TOEIC Coach",
    title: "主題 09｜分詞（V-ing vs p.p.）與考場「分詞決策樹」",
    core: "分詞就是「把動詞變成形容詞」！多益考分詞分為兩大戰場：① 放在名詞前（a revised contract / a thriving business）② 放在名詞後或句首減化修飾（The investors watching... / Attached is...）。",
    formulas: [
      "情緒分詞：V-ing 令人…（exciting / confusing）vs p.p. 人感到…（excited / confused）",
      "狀態分詞：V-ing 進行中／主動（developing / upcoming）vs p.p. 已完成／被動（revised / updated / enclosed / established）",
      "獨立分詞慣用語：Weather permitting（若天氣允許）/ All things considered（綜合考量下）"
    ],
    voices: [
      { who: "📘 旋元佑（分詞本質＝形容詞）", text: "不要把現在分詞與過去分詞想得太複雜：<code>V-ing</code> 帶有「主動、正在進行」的語感；<code>p.p.</code> 帶有「被動、已經完成」的語感，修飾名詞時直接看兩者關係即可！" },
      { who: "🔥 TOEIC Coach（分詞決策樹）", text: "遇到分詞選項四選一，三秒走完決策樹：① 確認句子已有主要動詞 ② 看被修飾名詞是主動（＋受詞）→ <b>V-ing</b>，還是被動（無受詞／＋by）→ <b>p.p.</b>！" },
      { who: "🎓 尚老師（高頻商務分詞清單）", text: "直接背熟這 6 個考場送分字：<code>enclosed（隨附的）</code>、<code>revised（修訂的）</code>、<code>proposed（提議的）</code>、<code>updated（更新的）</code>、<code>dedicated（專用的）</code>、<code>established（既定的）</code>！" }
    ],
    exampleEn: "The investors watching the prototype demonstration were impressed by the revised design shown in the enclosed brochure.",
    exampleZh: "觀看原型機示範的投資人們，對隨函附上的型錄中所展示的修訂設計印象深刻。",
    traps: "小心 <code>surprising / impressed / interested</code> 等情緒分詞：形容「人」的感覺用 p.p.（were impressed），形容「事物」的特質用 V-ing（an impressive / exciting demo）！",
    vocab: [["enclosed", "隨函附上的"], ["revised", "修訂後的"], ["prototype", "原型機"]],
    drillLink: "hacks.html",
    drillLabel: "🔥 去 U6 看 TOEIC Coach 分詞決策樹"
  },
  {
    id: "t10",
    badge: "旋 Ch13–14 · Azar Ch14–15",
    title: "主題 10｜動名詞（V-ing）vs 不定詞（to V）終極分類",
    core: "多益最容易靠「死背清單」直接秒殺的大題！抓住「動名詞表『經驗／持續／已發生』、不定詞表『未來／目的／尚未做』」的語感，再背熟常考專屬動詞表與被動形式（to be p.p. / being p.p.）！",
    formulas: [
      "只接 V-ing（Azar 14-11）：avoid / consider / delay / postpone / recommend / suggest / appreciate / anticipate / admit / deny / enjoy / finish / mind / risk",
      "只接 to V：decide / plan / expect / hope / manage / fail / afford / offer / refuse / agree / promise / volunteer",
      "被動變化：hope to be considered（被動不定詞）vs appreciate being interrupted（被動動名詞）",
      "意義不同：forget / remember / stop / regret ＋ to V（還沒做／目的）vs ＋ V-ing（做過了／停止原動作）"
    ],
    voices: [
      { who: "📘 旋元佑（語感區分法）", text: "不定詞 <code>to V</code> 其實就是助動詞 will/should 的縮寫，帶有「還沒發生、未來計畫」的色彩（plan to / expect to / hope to）；動名詞 <code>V-ing</code> 則像名詞一樣指稱一件事或過往經驗（admit / deny / enjoy / finish）！" },
      { who: "📝 Azar 11/27 & 12/05 講義", text: "必考黃金對比：<code>expect + to V</code> vs <code>anticipate + V-ing</code>（都是預期，搭配完全不同！）；<code>refuse + to V</code> vs <code>deny + V-ing</code>；動名詞當主詞配單數動詞（<code>Checking emails leads to...</code>）！" },
      { who: "🎓 尚老師（介系詞 to 大地雷）", text: "看到 <code>look forward to / be dedicated to / be committed to / be used to / get around to</code>，裡面的 <b>to 是介系詞</b>，後面 100% 選 <b>V-ing</b>！" },
      { who: "🔥 羅拉老師（Part 5 to V / V-ing 大魔王）", text: "三大必殺判斷：① 句首有逗號＋新主詞表目的 → <b>To V</b>（無逗號直接接動詞才選 V-ing）② <code>allow / permit / advise</code> 沒受詞人接 <b>V-ing</b>、有人才接 <b>to V</b> ③ <code>object to / contribute to / be accustomed to</code> 全配 <b>V-ing</b>！<a href='https://youtu.be/1ZibYabAbnw' target='_blank' rel='noopener'>▶ 羅拉老師原片 ↗</a>" }
    ],
    exampleEn: "We truly appreciate your reviewing the contract and recommend postponing the launch to avoid facing unexpected delays.",
    exampleZh: "我們由衷感謝您審閱合約，並建議延後上市以避免面臨意外延誤。",
    traps: "魔王陷阱：<code>appreciate your ___ the contract</code> → 因為後面有受詞 the contract，不能填純名詞 review，要填動名詞 <b>reviewing</b>！還有 <code>be well worth + V-ing</code>、<code>end up + V-ing</code>、<code>no point in + V-ing</code> 全部只接 V-ing！",
    vocab: [["anticipate", "預期（+V-ing）"], ["postpone", "延後（+V-ing）"], ["manage to", "設法做到（+to V）"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 15 回（Q19–Q24）刷動名詞題海"
  },
  {
    id: "t11",
    badge: "旋 Ch15–16 · Azar Ch16–19",
    title: "主題 11｜對等連接詞、連接副詞與標點符號秒殺法",
    core: "多益 Part 5/6 最常拿「標點符號」來區分「連接詞」與「副詞」！記得：<b>逗號不能單獨連接兩個完整句子</b>，必須靠連接詞；如果是分號或句號隔開，後面配逗號的則是連接副詞！",
    formulas: [
      "對等連接詞（逗號可接兩句）：and / but / or / so / yet / , or else",
      "連接副詞（前分號或句號，後逗號）：; however, / ; therefore, / ; otherwise, / ; nonetheless, / ; furthermore,",
      "雙逗號夾心副詞（插在主詞與動詞中間）：The finance head, however / on the other hand, favors...",
      "相關連接詞（前後對稱）：both A and B / either A or B / neither A nor B / not only A but also B"
    ],
    voices: [
      { who: "📘 旋元佑（對等平行原則）", text: "對等連接詞 <code>and / but / or / rather than</code> 左右兩邊的詞性與結構必須完全對稱！例如 <code>to upgrade the servers rather than purchase a new system</code>（兩邊都是原形動詞）。" },
      { who: "📝 Azar 12/05 Ch16–19 講義", text: "必背標點對決：<code>, or else + S + V</code>（逗號配連接詞）＝ <code>; otherwise, + S + V</code>（分號配副詞，兩者都是「否則」）！" },
      { who: "🎓 尚老師（Part 6 轉折題必殺）", text: "Part 6 看到轉折副詞（However / Nevertheless / Nonetheless / Therefore / Moreover），千萬別只看空格那一句，一定要讀「前一句」判斷是順向因果還是逆向轉折！" }
    ],
    exampleEn: "All technicians must seal the drums immediately; otherwise, the samples will lose stability, and the entire batch will be rejected.",
    exampleZh: "所有技師必須立即密封儲存桶；否則樣本將會失去穩定性，整批貨都會被退回。",
    traps: "雙逗號夾心（<code>S, ______, V</code>）只能填副詞（<code>however / on the other hand</code>），絕不可填連接詞（❌ <code>although / whereas</code>）！",
    vocab: [["otherwise", "否則（副詞）"], ["nonetheless", "儘管如此（副詞）"], ["consequently", "因此（副詞）"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 18 回（Q16–Q18）刷標點與轉折題"
  },
  {
    id: "t12",
    badge: "旋 Ch17, 24 · Azar Ch12",
    title: "主題 12｜名詞子句（that / whether / what / 疑問詞 / whoever）",
    core: "名詞子句就是「把一整句話打包成一個大名詞」，放在主詞、受詞或介系詞後面（當主詞時永遠視為單數！）。掌握四個關鍵檢查：缺不缺名詞（What vs That）、句首是否（Whether 禁用 If）、直述語序、whoever 看後面！",
    formulas: [
      "子句完整不缺名詞 → That｜子句缺主詞或受詞 → What（＝ the thing that）",
      "放句首當主詞表「是否」→ 只能用 Whether (or not)（絕不可用 If！）",
      "間接問句語序：疑問詞 + 主詞 + 動詞（study how consumers behave，不倒裝！）",
      "whoever vs whomever：只看「後面子句」缺主詞（whoever）還是缺受詞（whomever）！"
    ],
    voices: [
      { who: "📘 旋元佑（名詞子句＝大名詞）", text: "只要把整個子句用括號括起來當成一個 <code>it</code> 看待，句子結構立刻一目了然！例如 <code>[What the manager requested] exceeds our budget.</code>（單數動詞 exceeds）。" },
      { who: "📝 Azar 12/05 Ch12 魔王題", text: "<code>grant funding to ___ submits an application first</code> → 雖然前面有介系詞 to，但空格在後面子句當主詞（___ submits），所以必須選主格 <b>whoever</b>！" },
      { who: "🔥 旋元佑文法解題", text: "區分 <code>Whatever（可當主詞名詞子句）</code> vs <code>No matter what（只能當副詞子句，絕不能當主詞！）</code>。" }
    ],
    exampleEn: "Whether or not an applicant has overseas experience determines how the committee evaluates what they can bring to the role.",
    exampleZh: "應徵者是否具備海外經歷，決定了委員會如何評估他們能為該職位帶來的價值。",
    traps: "看到句子中間有 <code>how / where / why</code>，立刻刪掉所有帶 <code>do / does / did</code> 倒裝的選項！",
    vocab: [["procurement", "採購"], ["evaluate", "評估"], ["exceed", "超過、超出"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 12 & 18 回刷名詞子句魔王題"
  },
  {
    id: "t13",
    badge: "旋 Ch18 · Azar Ch17/19",
    title: "主題 13｜副詞子句 vs 介系詞大對決＆ so...that / such...that",
    core: "這是多益 Part 5 出現頻率第一名的考題類型！解題只有一招：「先看空格後面有沒有『主詞＋動詞』」——有動詞選連接詞，沒動詞（只有名詞片語）選介系詞！",
    formulas: [
      "讓步：Although / Even though (+ S+V) vs Despite / In spite of (+ N)",
      "因果：Because / Since / Due to the fact that (+ S+V) vs Because of / Due to / Owing to (+ N)",
      "萬一：In the event that / In case (+ S+V) vs In the event of / In case of (+ N)",
      "結果：so + adj./adv. + that vs such + (a/an) + adj. + N + that（例外：so many/much/few/little + N！）"
    ],
    voices: [
      { who: "📘 旋元佑（詞類分工觀念）", text: "連接詞是用來接「句子（S+V）」，介系詞是用來接「名詞片語（N）」，兩者絕對不能混用！同時 <code>Although</code> 與 <code>but</code>、<code>Because</code> 與 <code>so</code> 絕不能同時出現！" },
      { who: "📝 Azar 12/05 Ch17/19 必考例外", text: "<code>so ... that</code> vs <code>such ... that</code> 的最毒例外：只要名詞前面出現 <b>many / much / few / little</b>，一律只能選 <b>so</b>（<code>so much positive feedback</code>）！" },
      { who: "🎓 尚老師（條件連接詞）", text: "區分 <code>unless（除非 ＝ if...not）</code>、<code>even if（即使，假設）</code>、<code>so that（以便，後接 can/could）</code>，做題時順手翻譯前後邏輯就萬無一失！" }
    ],
    exampleEn: "In spite of the severe storm, the webinar drew so much positive feedback that we will host it monthly unless funding is cut.",
    exampleZh: "儘管風暴猛烈，這場線上研討會仍獲得如此多正面回饋，除非資金遭刪減，否則我們將每月舉辦。",
    traps: "切記 <code>Despite</code> 後面絕不加 of；<code>During</code> 是介系詞（後接名詞），<code>While</code> 是連接詞（後接句子或 V-ing）！",
    vocab: [["in the event that", "萬一（連接詞）"], ["unless", "除非"], ["due to the fact that", "由於（連接詞）"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 18 回（Q9–Q15）刷連接詞與 so/such"
  },
  {
    id: "t14",
    badge: "旋 Ch19 · Azar Ch13",
    title: "主題 14｜關係子句（限定／非限定／介系詞+whom／whose／where）",
    core: "關係子句就是用來修飾前面「先行詞」的大型形容詞！只要背熟 4 條鐵律（逗號後禁用 that、介系詞後指人用 whom、所有格用 whose、後句完整用 where/when），關代題全數秒殺！",
    formulas: [
      "逗號後（非限定補述）：禁用 that、不可省略 → 指人用 , who / , whom；指物或整句話用 , which",
      "介系詞正後方：to whom（指人）/ in which（指物），禁用 who 與 that！",
      "所有格關代：先行詞 + whose + 名詞（人與物皆可用：a company whose revenue grew 20%）",
      "關係副詞 vs 關代：後句完整不缺名詞 → where / when；後句缺主詞或受詞 → which / that"
    ],
    voices: [
      { who: "📘 旋元佑（關代兩大功能）", text: "關係代名詞同時身兼「連接詞」與「代名詞」兩職！所以關代子句裡面<b>絕對不可以重複出現原本的受詞 it / them</b>（❌ the problem that I expected it → ✅ the problem I expected）！" },
      { who: "📝 Azar 12/04 & 12/05 Ch13 講義", text: "看到 <code>Daniel, ___ department achieved...</code>，千萬別選 <code>his</code>（沒有連接詞功能！），必須選 <b>whose</b>；看到 <code>the mentor to ___ analysts bring questions</code> 秒選 <b>whom</b>！" },
      { who: "🎓 尚老師（地點陷阱提醒）", text: "不要看到地點（room / building）就無腦選 where！一定要檢查後面子句缺不缺主詞／受詞：<code>the room which seats 50 people</code>（缺主詞 → which）vs <code>the room where the meeting is held</code>（完整 → where）！" }
    ],
    exampleEn: "Dr. Patel, whose team developed the battery, confirmed the conference room where the audit will be conducted.",
    exampleZh: "其團隊研發出該電池的 Patel 博士，確認了明天將進行稽核的會議室。",
    traps: "區分 <code>whose（所有格關代）</code> vs <code>who's（＝ who is 縮寫）</code>！逗號後如果修飾前面「整件事」，只能用 <code>, which</code>（配單數動詞）！",
    vocab: [["biodegradable", "可生物分解的"], ["approachable", "平易近人的"], ["retention rate", "留存率"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 16 回（Q22–Q24）＆第 18 回實戰"
  },
  {
    id: "t15",
    badge: "旋 Ch20–25 · 滿分終極關",
    title: "主題 15｜主詞動詞一致、減化子句與長難句去雜訊",
    core: "多益 800–900+ 的最後一哩路就是「看穿長難句」！其實所有看似複雜的長句，都只是《旋元佑文法》Part 3 的「減化子句（省略主詞＋be 動詞）」加上介系詞片語修飾而已！",
    formulas: [
      "主詞一致去雜訊：Each / One / Neither + of the + 複數N + 單數V｜The number of（單數V）vs A number of（複數V）",
      "同位語減化（省略 who is）：Kenzo Tange, a renowned architect, reshaped urban design.",
      "形容詞子句減化（省略 who/which + be）：The investors watching... / The manual borrowed by...",
      "副詞子句減化（前後主詞相同）：Before signing the contract, the team... / Completed ahead of schedule, the bridge..."
    ],
    voices: [
      { who: "📘 旋元佑（全書最高心法：減化子句）", text: "《旋元佑文法》最後五章（Ch21–25）的核心只有一句話：<b>把重複的主詞與空洞的 be 動詞省略掉</b>，剩下的 V-ing、p.p. 或名詞片語就是最精簡道地的商務英文！" },
      { who: "🔥 羅拉老師（刪介系詞去雜訊法）", text: "遇到 3 行長的主詞別慌，拿筆把 <code>of / in / on / with / for / from</code> 後面的修飾片語全部劃掉，真正的主詞馬上現形！" },
      { who: "📝 Azar 12/05 手寫筆記公式", text: "你親筆抄的 <code>(Each + 複數) + 單數</code>、<code>Every + 單數N + 單數V</code>，正是主詞動詞一致最高頻的兩大送分題！" }
    ],
    exampleEn: "Each of the managers attending the summit, a three-day international forum, has reviewed the proposal submitted yesterday.",
    exampleZh: "參加這場為期三天國際論壇高峰會的每一位經理，都已審閱昨天提交的提案。",
    traps: "副詞子句減化時，逗號前後的「主詞必須一致」！如果前句寫 <code>Completed on time, ...</code>，逗號後的主詞必須是被完成的「the project」，絕不能是「the engineers」！",
    vocab: [["renowned", "知名的、享負盛名的"], ["submit", "提交"], ["forum", "論壇"]],
    drillLink: "review.html",
    drillLabel: "📖 去 U7 第 17–18 回總驗收（36 題）"
  }
];
