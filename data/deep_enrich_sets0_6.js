// 深度解析強化模組（補齊第 1 批：前 7 回共 48 題 — 示範回、12/04雲端、42支YT、旋元佑、照片精選、多益F、多益G）
(function () {
  if (!window.enrichReviewQuestions) return;
  window.enrichReviewQuestions({
    // === Set 0: demo-set-01 ===
    "cr-01": {
      examForecast: "Part 3 延誤題最愛考「原因同義替換」：音檔說 severe storms / customs inspection / supplier shortage，選項常換成 inclement weather / regulatory check / lack of materials。",
      confusableGrammar: "<b>delay (v. 及物，延後某事)</b>：The storm delayed the shipment（主動）／The shipment was delayed（被動）；切記不可寫 ❌ The shipment delayed（貨物不會自己延後）。"
    },
    "cr-02": {
      qZh: "前台上的每一本最新政策手冊都必須在週五前由部門經理簽署。",
      examForecast: "多益 Part 5 主詞動詞一致必考「<b>Each of the + 複數N + 介系詞片語 + 單數動詞</b>」。下次可能挖空在後面的 <b>to be signed</b>（考被動不定詞：手冊是「被簽署」）。",
      confusableGrammar: "<b>Each of the manuals needs...（單數動詞）</b> vs <b>All of the manuals need...（複數動詞）</b>；同時注意 <b>need + to be signed</b> ＝ <b>need + signing</b>（物當主詞表被動）！"
    },
    "cr-03": {
      passageZh: "【全文翻譯】致全體員工／來自 IT 營運部／主旨：排定系統升級。謹通知您，會計資料庫將於本週六晚間 10:00 至凌晨 2:00 進行強制升級。在維護期間，員工將無法存取財務紀錄或提交費用報表。所有待處理的報帳單必須於週五下午 5:00 前上傳，以便準時處理。",
      qZh: "題目：員工被要求在週五下午 5:00 前完成什麼事？",
      examForecast: "IT 維護公告是 Part 7 超高頻體裁！必考 3 種題目：① 維護時間（Saturday 10 PM–2 AM）② 受影響功能（unable to access records）③ 員工須提前完成的動作（upload forms by Friday 5 PM）。",
      confusableGrammar: "<b>be unable to + 原V</b>（無法做…）vs <b>be capable of + V-ing</b>（有能力做…）；<b>by Friday</b>（截止於週五前）vs <b>until Friday</b>（持續到週五為止）。"
    },

    // === Set 1: cloud-20261204 ===
    "c1204-01": {
      examForecast: "交通路況廣播必考「替代方案建議」：聽到 commuters are advised to... / take an alternate route / use public transit → 答案直接鎖定該建議動作！",
      confusableGrammar: "<b>advise + 人 + to V</b>（建議某人做…）vs <b>advise + V-ing</b>（沒有受詞「人」時直接接 V-ing！例：We advise taking the train）。"
    },
    "c1204-02": {
      qZh: "這座全新翻修的工廠配備了最先進的設備，旨在將能源消耗降低 30%。",
      examForecast: "多益 Part 5 最常在名詞 equipment / technology / software 前面挖空考複合形容詞：<b>state-of-the-art（最先進的）、cutting-edge（尖端的）、cost-effective（具成本效益的）</b>。",
      confusableGrammar: "<b>equipment 是不可數名詞</b>（絕不加 -s 或 a/an）；<b>reduce ... by 30%（降低幅度為 30%）</b> vs <b>reduce ... to 30%（降到只剩 30%）</b>！"
    },
    "c1204-03": {
      passageZh: "【全文翻譯】BrightHome 家電保證所有廚房與家用電器皆為每日最低價。若您在購買後 14 天內，發現當地授權競爭對手廣告相同品項價格更低，只需攜帶原始收據至客服櫃檯，我們很樂意退還差額。此外，單筆消費滿 250 美元的忠誠會員將獲得額外回饋。",
      qZh: "題目：顧客必須提供什麼才能獲得價差退款？",
      examForecast: "零售業「買貴退差價（Price Match）」公告必考條件細節：① 期限（within 14 days）② 必備憑證（original receipt）③ 限制條件（authorized local competitor 當地授權商家，不含網路拍賣）。",
      confusableGrammar: "<b>within 14 days of purchase</b>（購買後 14 天內）；<b>identical to</b>（與…完全相同，介系詞配 to 不配 with）。"
    },

    // === Set 2: yt42-master-set ===
    "yt42-01": {
      examForecast: "財務會議聽力題常考「折衷決策」：先提到兩派意見（全數刪減 vs 維持原案），最後由主管拍板折衷方案——答案永遠在最後定案句！",
      confusableGrammar: "<b>decide to + 原V</b>（決定做…）vs <b>make a decision to + 原V / on + N</b>（做決定）。"
    },
    "yt42-02": {
      qZh: "雖然更新後的軟體需要短暫的培訓期，但它將使處理時間減半。",
      examForecast: "多益每次必考 2–3 題「讓步連接詞 vs 讓步介系詞」：空格後有主詞＋動詞（the updated software requires）→ 選 <b>Although / Though / Even though / While</b>；若只有名詞 → 選 <b>Despite / In spite of</b>！",
      confusableGrammar: "<b>Although + S + V</b> 絕不可在後半句再加 <b>but</b>（❌ Although..., but... 是中式英文大忌！）！只能二選一！"
    },
    "yt42-03": {
      qZh: "管理層決定升級現有伺服器，而不是購買一整套全新系統。",
      examForecast: "看到前後對稱的兩個原形動詞（upgrade ... ___ purchase ...），多益最愛考 <b>rather than（而不是）</b> 與 <b>instead of</b> 的詞性對決！",
      confusableGrammar: "<b>rather than + 原形 V</b>（連接對等動詞：to upgrade ... rather than purchase）vs <b>instead of + V-ing / N</b>（介系詞，後面動詞必須加 -ing：instead of purchasing）！"
    },
    "yt42-04": {
      qZh: "若天氣允許，公司的年度戶外公益路跑將於上午 8:00 準時開跑。",
      examForecast: "「獨立分詞構句」固定慣用語是多益 750+ 必背送分題：<b>Weather permitting（若天氣允許）、Time permitting（若時間允許）、All things considered（綜合考量下）</b>！",
      confusableGrammar: "<b>Weather permitting</b> 用主動 V-ing（＝ If weather permits）；但 <b>All things considered</b> 用被動 p.p.（所有事情「被考量」完畢）！"
    },
    "yt42-05": {
      qZh: "如果區域經理早一點知道出貨延誤，她就會立刻通知客戶了。",
      examForecast: "與過去事實相反的假設語氣，多益進階考法會「<b>省略 If 並把 Had 倒裝到句首</b>」：<b>Had the regional manager known about the delay earlier, she would have notified...</b>！看到句首 Had + 人 + p.p.，立刻知道是省略 If！",
      confusableGrammar: "三種假設公式一次記：① 未來可能：If + 現在式, will 原V ② 與現在相反：If + 過去式 (were), would 原V ③ 與過去相反：If + had p.p., would have p.p.！"
    },
    "yt42-06": {
      qZh: "上週意外寒流來襲後，消費者對冬季大衣的需求急劇攀升。",
      examForecast: "多益 Part 5「動詞＋副詞」題每回必考 3–4 題！修飾上升／下降動詞（rose / increased / dropped / fell）的王牌副詞：<b>sharply / dramatically / significantly / substantially / steadily</b>。",
      confusableGrammar: "<b>rise (rose, risen)</b> 是不及物動詞（需求自己上升，不接受詞、無被動）vs <b>raise (raised, raised)</b> 是及物動詞（人調漲價格／籌募資金，必接受詞）！"
    },
    "yt42-07": {
      qZh: "所有差旅報帳申請必須在十個工作天內提交至會計部門。",
      examForecast: "多益 Part 5 被動語態常在 <b>must be / should be / will be</b> 後挖空，考你辨別同根四詞性（submit / submission / submitted / submitting）——直接找 <b>p.p.</b> 就秒殺！",
      confusableGrammar: "<b>submit A to B</b>（將 A 提交給 B，介系詞配 to）；區分 <b>within 10 business days（10 個工作天內，不含週末）</b> vs <b>calendar days（日曆天）</b>。"
    },
    "yt42-08": {
      qZh: "在過去五年中，這家電子公司大幅擴展了其海外分銷網絡。",
      examForecast: "看到句首出現 <b>Over the past / last + 一段時間</b>（Over the past five years / For the last decade / Since 2020），99% 直接秒選<b>現在完成式（has / have + p.p.）</b>！",
      confusableGrammar: "<b>Over the past five years（過去五年來至今 → 現在完成式 has expanded）</b> vs <b>Five years ago（五年前的過去時間點 → 過去簡單式 expanded）</b>！"
    },
    "yt42-09": {
      qZh: "遠距工作時，員工必須遵守所有資料隱私準則。",
      examForecast: "多益法規「遵守」三巨頭介系詞必考配對：<b>comply with</b>、<b>adhere to</b>、<b>abide by</b>、<b>conform to</b>；名詞片語則是 <b>in compliance with</b>！",
      confusableGrammar: "<b>follow / observe</b>（及物動詞，直接接規定，不加介系詞）vs <b>comply with / adhere to</b>（不及物動詞，必須加介系詞才能接規定）！"
    },
    "yt42-10": {
      passageZh: "【全文翻譯】〔備忘錄 1 — 10/10〕致全體業務代表：歸功於強勁的第三季表現，第四季銷售預測相當看好。為維持動能，管理層推出年終激勵計畫：凡超越季度目標 15% 的代表，將獲贈免費三天度假村套裝行程。〔電郵 — 11/18〕嗨 David，我剛查了最新業績數字——你已經超標達成了！",
      qZh: "題目：關於 David，文章暗示了什麼？",
      examForecast: "多益雙篇閱讀（Double Passage）最愛考「<b>跨篇條件比對</b>」：第一篇給「獎勵門檻（超標 15% → 送度假村行程）」，第二篇給「David 的實際達成度」，把兩篇拼起來就能推論 David 符合領獎資格！",
      confusableGrammar: "<b>Thanks to + N（歸功於，正向原因）</b> vs <b>Due to / Because of + N（因為，中性或負面皆可）</b>；<b>complimentary（免費贈送的）</b> vs <b>complementary（互補的）</b>！"
    },

    // === Set 3: xuan-vocab-set ===
    "xv-01": {
      qZh: "董事會認為外部稽核員的報告極具參考價值（非常詳盡有用）。",
      examForecast: "多益超愛考 <b>find / make / keep / consider + 受詞 + 形容詞</b> 的五句型受詞補語！看到 <b>found the report extremely ___</b>，別被副詞 extremely 騙去選副詞，它是在修飾後面的<b>形容詞</b>！",
      confusableGrammar: "<b>find + O + adj.</b>（認為某物是…的，例：found the report informative）vs <b>find + O + adv.（❌ 錯！）</b>。副詞 extremely 只是用來修飾形容詞的程度副詞！"
    },
    "xv-02": {
      qZh: "委員會在明天會議上所做的任何決定，都將左右我們的年度招募預算。",
      examForecast: "句首名詞子句主詞常在 <b>Whatever / What / That / Whether</b> 之間四選一！看到後方 decides 缺少受詞且帶有「無論決定什麼」語氣 → 秒選 <b>Whatever</b>！",
      confusableGrammar: "<b>Whatever（名詞子句 ＝ anything that，可當主詞）</b> vs <b>No matter what（只能引導副詞子句，前面需有逗號隔開主句，絕不能當主詞！）</b>！"
    },
    "xv-03": {
      qZh: "非營利教育機構免繳當地不動產稅。",
      examForecast: "稅務與法規 Part 5 常考「免除／免責」搭配：<b>be exempt from + N / V-ing</b>（免除…，如 exempt from taxes / exempt from fees）。",
      confusableGrammar: "<b>exempt (adj. / v.)</b>：be exempt from（免於…）；易混淆拼字 <b>excerpt (n. 節錄、摘錄)</b>、<b>except (prep. 除了…之外)</b>！"
    },
    "xv-04": {
      qZh: "每位員工每年都會接受一次績效考核，以討論職涯目標與調薪幅度。",
      examForecast: "人資 HR 必考複合名詞：<b>performance evaluation / appraisal / review（績效考核）</b>、<b>salary adjustment（調薪）</b>，看到 undergo an annual performance ___ 直接秒殺！",
      confusableGrammar: "<b>undergo (underwent, undergone)</b> 為及物動詞「經歷、接受（審查／手術／翻修）」，主動語態即可表達「接受…」，不須寫成被動！"
    },
    "xv-05": {
      qZh: "在簽署任何具法律約束力的合約之前，法務團隊必須核對所有責任條款。",
      examForecast: "多益 Part 5 時間介系詞／連接詞（<b>Before / After / While / Upon</b>）後直接挖空，沒有主詞時只看語態：後面有受詞（any binding contract）→ 秒選主動 <b>V-ing</b>！",
      confusableGrammar: "<b>Before signing the contract（主動減化，主詞同為 legal team）</b> vs <b>Before being signed（被動減化，主詞須為 the contract）</b>！"
    },
    "xv-06": {
      qZh: "經過數小時談判後，雙方終於達成了一項彼此都能接受的協議（妥協方案）。",
      examForecast: "商務談判固定動詞搭配（Collocation）必背：<b>reach an agreement / a compromise / a consensus（達成協議／妥協／共識）</b>！",
      confusableGrammar: "<b>mutually acceptable（副詞＋形容詞＋名詞）</b>：看到冠詞 a ＋ 副詞 mutually ＋ 形容詞 acceptable ＋ 空格 → 100% 缺<b>名詞</b>！"
    },
    "xv-07": {
      qZh: "請將與供應商的所有書面往來信件保存在專案資料夾中以備日後參考。",
      examForecast: "多益超高頻「不可數集合名詞」：<b>correspondence（往來信件）</b>、<b>merchandise（商品）</b>、<b>postage（郵資）</b>，看到 keep all written ___ with the supplier 秒選 correspondence！",
      confusableGrammar: "<b>correspondence（n. 不可數：通信、書信往來）</b> vs <b>correspondent（n. 可數：駐外記者、通訊員）</b>——字尾 -ence 是事物、-ent 是人！"
    },
    "xv-08": {
      passageZh: "【全文翻譯】Apex 物流今天宣布已完成對 Harbor Freight Solutions 的併購。此次合併將整合兩家公司的區域倉庫並拓展東南亞長途航線。管理層強調目前沒有裁員計畫。所有現任員工將保留永久合約，下週一將發放更新版手冊，詳述升級後的退休金與薪酬福利。",
      qZh: "題目：員工下週一將會收到什麼？",
      examForecast: "企業併購（Merger / Buyout）公告在 Part 7 必考兩大焦點：① 會不會裁員（no layoffs planned）② 員工何時會拿到新福利手冊（updated pamphlet / handbook on remuneration & pension）。",
      confusableGrammar: "<b>layoff (n. 裁員)</b> vs <b>lay off (v. 資遣、裁員)</b>；<b>remuneration ＝ compensation / salary（薪酬）</b>，多益高分閱讀必背同義字！"
    },

    // === Set 4: photos-1120-1205-set ===
    "ph-01": {
      examForecast: "Part 3 問「What does X offer to do?（某人主動提議幫忙做什麼？）」，注意聽 <b>I can... / Why don't I... / Let me... / I'd be happy to...</b> 後面的動作！",
      confusableGrammar: "<b>offer + to V</b>（主動提議做某事，只接 to V，絕不接 V-ing！）。"
    },
    "ph-02": {
      qZh: "安全稽查員敦促所有工廠主管在稽核前檢查緊急出口。",
      examForecast: "多益超愛考「人＋to V」受詞補語動詞家族：<b>urge / encourage / advise / remind / ask / require / instruct + 人 + to V</b>！",
      confusableGrammar: "<b>urge + 人 + to V</b>（敦促某人做…）vs <b>urge + V-ing</b>（沒有「人」時直接接 V-ing，如 11/27 Azar 表格：The official urged using caution）！"
    },
    "ph-03": {
      qZh: "儘管時程緊迫，工程團隊仍設法在截止日前完成了原型機。",
      examForecast: "看到 <b>manage / fail / afford / attempt / refuse / strive</b> 後面挖空 → 全部都是「只接不定詞 <b>to V</b>」的必考動詞！",
      confusableGrammar: "<b>manage to V（設法成功做到 ＝ succeed in V-ing）</b> vs <b>try to V（嘗試去做，不一定成功）</b>！"
    },
    "ph-04": {
      qZh: "在來訪高階主管抵達之前，我們應該請人把主會議室重新翻修好。",
      examForecast: "商務翻修與服務外包情境最常考 <b>have / get + 物品 + p.p.</b>（have the office refurbished / have the system upgraded / have the suit cleaned）。",
      confusableGrammar: "<b>have + 人 + 原V（請某人做）</b> vs <b>have + 物 + p.p.（請人把某物處理好）</b>；切記主詞不是自己動手刷油漆，是外包給專業人員！"
    },
    "ph-05": {
      qZh: "四樓的空調系統發出奇怪的噪音，迫切需要檢修。",
      examForecast: "「<b>物品 + need / require / want + V-ing</b>」表被動是多益隱藏版高分殺手題！下次看到 The printer needs ___ → 選 <b>repairing</b> 或 <b>to be repaired</b>（兩種皆對，選項通常只放其一）！",
      confusableGrammar: "<b>人 + need + to V（主動：我需要去檢查）</b> vs <b>物 + need + V-ing / to be p.p.（被動：機器需要被檢查）</b>！"
    },
    "ph-06": {
      qZh: "北部廠區的生產不應該受到暫時性供應延誤的干擾。",
      examForecast: "助動詞（should / must / can / may / will）後方的被動語態 <b>助動詞 + be + p.p.</b> 是 Part 5 基本盤送分題，看到空格後有 <b>by + 行為者／原因</b> 立刻秒選！",
      confusableGrammar: "<b>should not be disrupted（不應該被干擾，現在／未來）</b> vs <b>should not have been disrupted（過去本不該被干擾，表遺憾）</b>！"
    },
    "ph-07": {
      qZh: "兩名資深承包商上個月因違反公司保密規定而被解僱。",
      examForecast: "法律與人資情境必背違規動詞：<b>breach / violate + rules / a contract / confidentiality</b>，以及解僱同義字 <b>dismiss / terminate / let go</b>！",
      confusableGrammar: "<b>were dismissed（過去被動：被解僱）</b> vs <b>for breaching（介系詞 for 表原因＋動名詞 V-ing）</b>！"
    },
    "ph-08": {
      passageZh: "【全文翻譯】內部備忘錄：三樓辦公室翻修。下週一起，三樓辦公室將進行翻修以安裝節能照明與新隔音板。由於 304 室需要重新粉刷與更換地毯，原本在該室舉行的所有每週團隊會議已改至二樓 B 會議室。提醒員工於週五下午 4:00 前將個人檔案收進上鎖櫃子；臨時共享工作空間通行證的費用報銷須於月底前提交給財務部。",
      qZh: "題目：為什麼每週會議被移到了二樓？",
      examForecast: "辦公室翻修公告（Refurbishment / Renovation Memo）必考三題：① 哪間會議室改地點及原因 ② 員工週五前要收什麼 ③ 報銷截止日（end of the month）。",
      confusableGrammar: "注意同一篇裡三種高頻被動並存：<b>are being refurbished（現在進行被動）</b>、<b>needs repainting（物 + need + V-ing）</b>、<b>have their files stored（使役被動）</b>！"
    },

    // === Set 5: toeic-f-master ===
    "tf-01": {
      examForecast: "職務交接對話（take over / handle client accounts / go over the files）是 Part 3 超級常客，常考「誰要離職」vs「誰要接手」的人物配對！",
      confusableGrammar: "<b>take over（接管、接手）</b> vs <b>hand over（移交給別人）</b>——方向完全相反，聽力務必分清主詞！"
    },
    "tf-02": {
      qZh: "透過其專用入口網站，該供應商致力於為零售夥伴提供更快速的訂單追蹤服務。",
      examForecast: "多益 Part 5 最毒陷阱之一：只要看到 <b>be committed to / be dedicated to / look forward to / object to / contribute to</b>，後面 100% 接 <b>V-ing</b>（絕不接原形動詞）！",
      confusableGrammar: "<b>be committed to + V-ing（致力於）</b> vs <b>promise / decide / plan to + 原V（承諾／決定／計畫）</b>！"
    },
    "tf-03": {
      qZh: "不願一次付清全額的顧客，可以加入我們的無息每月分期付款方案。",
      examForecast: "多益最愛考「同字根但不同意思的名詞雙胞胎」：<b>installment（分期付款）vs installation（安裝）</b>、<b>compliance（遵守）vs compliment（讚美）</b>！",
      confusableGrammar: "<b>pay in installments（分期付款）</b> vs <b>pay upfront / in full（預付／一次付清）</b>。"
    },
    "tf-04": {
      qZh: "為表達感謝之意，凡是完成匿名顧客問卷的人都將獲得一張獨家優惠券。",
      examForecast: "多益 Part 5 幾乎每兩回就出一次 <b>those who + 複數動詞</b>！切記不能選 ❌ they who 或 ❌ them who，英文裡「凡是…的人」固定用 <b>those who</b>！",
      confusableGrammar: "<b>those who complete...（複數）</b> vs <b>anyone who completes...（單數）</b>！"
    },
    "tf-05": {
      qZh: "任何在不到 24 小時前提出預訂變更的要求，將收取 20 美元的行政手續費。",
      examForecast: "多益字彙題常考一字多義：<b>assess a fee（收取／課徵費用）</b>、<b>charge a fee（收費）</b>、<b>waive a fee（免除費用）</b>，三個動詞一定要一起背！",
      confusableGrammar: "<b>fewer than 24 hours（修飾可數複數名詞 hours）</b> vs <b>less than $20（修飾金額／不可數名詞）</b>；拼字對比 <b>assess（評估／收費）vs access（進入／存取）</b>！"
    },
    "tf-06": {
      qZh: "因為林女士正在出差，她的副手將代表她出席頒獎晚宴。",
      examForecast: "多益 Part 5 複合介系詞片語四選一常客：<b>on behalf of（代表）</b>、<b>in spite of（儘管）</b>、<b>in charge of（負責）</b>、<b>in favor of（贊成）</b>、<b>regardless of（不管）</b>！",
      confusableGrammar: "<b>instead（副詞，單獨放句尾）</b> vs <b>instead of + N / V-ing（介系詞，後必接受詞）</b>；同理 <b>regardless of + N</b> 不可漏掉 of！"
    },
    "tf-07": {
      qZh: "一旦區域倉庫安裝了自動化分類系統，交貨時間將大幅縮短。",
      examForecast: "時間／條件副詞子句（<b>once / when / as soon as / before / after / until / if / unless</b>）永遠「<b>以現在式代替未來式</b>」，選項裡只要看到 will 直接先劃掉！",
      confusableGrammar: "<b>Once + S + V（從屬連接詞：一旦…）</b> vs <b>once（副詞：曾經／一次）</b>；看到句首 Once 後面有主詞動詞＋逗號＋未來式主句 → 立刻用現在式！"
    },
    "tf-08": {
      passageZh: "【全文翻譯】MetroDrive 租車 — 修改與退款政策：若您縮短預訂天數或改租較低價車型，我們將於您「還車當下」立即退還價差。請注意，取車前不到 24 小時內所做的變更將收取 20 美元手續費。黃先生預訂摘要：原定取車日 5 月 14 日｜修訂還車日 5 月 18 日（由原定 5 月 20 日縮短）。",
      qZh: "題目：黃先生何時會收到縮短租期的退款？",
      examForecast: "租車／飯店政策閱讀必考「<b>原定日期 vs 修改後日期</b>」以及「<b>退款觸發時機（upon returning / within 7 business days）</b>」，絕對要對準 revised return date！",
      confusableGrammar: "<b>upon + V-ing（一…就…，正式用法）</b>＝ <b>as soon as + S + V</b>；<b>prior to + N（在…之前，to 是介系詞）</b>＝ <b>before</b>！"
    },

    // === Set 6: toeic-g-master ===
    "tg-01": {
      qZh: "在經驗豐富的專案負責人指導下，資淺工程師們提前完成了系統遷移。",
      examForecast: "多益介系詞 <b>Under</b> 固定搭配必背：<b>under the guidance / supervision / leadership / management of</b>、<b>under construction / renovation / review / warranty</b>！",
      confusableGrammar: "<b>ahead of schedule（進度超前）</b> vs <b>on schedule（如期）</b> vs <b>behind schedule（進度落後）</b>！"
    },
    "tg-02": {
      qZh: "交通號誌控制箱配備了備用電池，以便萬一停電時仍能維持號誌運作。",
      examForecast: "這組複合介系詞片語在 Part 5/6 出現率極高：<b>in the event of（萬一）</b>、<b>by means of（藉由）</b>、<b>on behalf of（代表）</b>、<b>in addition to（除了…之外）</b>！",
      confusableGrammar: "<b>in the event of + 名詞（a power outage）</b> vs <b>in the event that + 完整子句（the power goes out）</b>！"
    },
    "tg-03": {
      qZh: "在大樓暖氣系統修復完成之前，所有三樓員工皆獲准居家辦公。",
      examForecast: "時間子句（Until / Once / After / As soon as）不只能用「現在簡單式」代未來，當強調「<b>直到某事已經徹底修好／審核完畢</b>」時，多益高分題常考「<b>現在完成式 has/have been + p.p.</b>」！",
      confusableGrammar: "<b>by + 時間（截止點，動作一次完成）</b> vs <b>until + 時間／子句（動作或狀態持續到那時為止）</b>！"
    },
    "tg-04": {
      qZh: "在使用相同設計二十年後，這家飲料品牌決定於明年春天停用其經典商標。",
      examForecast: "多益 Part 5 字彙題最愛考「熟詞僻義」：<b>retire（停用舊系統／商標）</b>、<b>address（處理問題／向聽眾演說）</b>、<b>clear（清理／通過審核）</b>、<b>cover（涵蓋／支付費用）</b>！",
      confusableGrammar: "<b>retire from + 職位／公司（不及物：人退休）</b> vs <b>retire + 產品／商標（及物：淘汰停用）</b>！"
    },
    "tg-05": {
      qZh: "盛大開幕典禮改期至週六，以便市長能夠出席並發表演說。",
      examForecast: "表達「目的（為了…）」三大結構必考切換：<b>so that / in order that + 完整子句</b> vs <b>in order to / so as to + 原形動詞</b> vs <b>for + 名詞／V-ing</b>！",
      confusableGrammar: "<b>so that + S + can/could + V（目的：以便…）</b> vs <b>so + adj. + that + S + V（結果：如此…以致於…）</b>！"
    },
    "tg-06": {
      qZh: "預訂時需支付 40% 訂金，餘款則於景觀工程完工時支付。",
      examForecast: "付款條款（Payment Terms）閱讀與 Part 5 必考字彙：<b>deposit（訂金）</b>、<b>remainder / balance（餘款）</b>、<b>due upon completion（完工時到期應付）</b>！",
      confusableGrammar: "<b>the remainder（單數名詞：剩餘部分／餘款，配單數 is）</b> vs <b>remains（複數名詞：遺跡／遺骸，配複數 are）</b> vs <b>remaining（形容詞：剩餘的，後必接名詞）</b>！"
    },
    "tg-07": {
      qZh: "將例行資料輸入自動化，讓員工能專注於需要更強分析能力的專案。",
      examForecast: "Part 5 詞性題看到「<b>比較級形容詞（stronger）＋ 空格 ＋ 名詞（skills）</b>」，空格必填<b>形容詞（analytical）</b>修飾名詞！",
      confusableGrammar: "四詞性一次記清：<b>analyze (v. 分析)</b> / <b>analysis (n. 分析，複數 analyses)</b> / <b>analyst (n. 分析師)</b> / <b>analytical (adj. 分析的)</b>！"
    },
    "tg-08": {
      passageZh: "【全文翻譯】寄件人：Brian Chen／主旨：倉庫機器人可行性研究。親愛的 Keller 女士：延續上週策略會議，我研究了在主倉庫部署自動化機器人的可行性。儘管初期支出高昂，我相信長遠來看將大幅節省成本。一來，機器人可以全天候零失誤地執行重複性分類作業，這讓我們的團隊能更專注於複雜的物流規劃。我已附上比較前期成本與長期效益的簡短摘要，請告訴我您何時方便審閱。",
      qZh: "題目：Brian Chen 提到倉庫機器人的其中一項優勢是什麼？",
      examForecast: "商業提案電郵（Feasibility Study / Proposal Email）必考：① 缺點（high initial expenditure）② 優點（save in the long run / work around the clock without errors）③ 附件內容（cost-benefit summary）。",
      confusableGrammar: "<b>Despite + N（Despite the high expenditure）</b> 絕不加 of！<b>free up（釋放出時間／人力）</b>、<b>in the long run（從長遠來看）</b>皆為 Part 6/7 高頻片語。"
    }
  });
})();
