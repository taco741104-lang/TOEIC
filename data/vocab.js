/* ==========================================================================
   TOEIC 獨立字彙與易混淆字資料庫 (data/vocab.js)
   --------------------------------------------------------------------------
   ★ 隨時可擴充設計：
     每個單字皆使用固定字串 ID（例如 "core-01"、"shaun-f-01"、"shaun-g-01"）。
     日後新增多益 G 或其他新講義單字時，只需往下追加新物件，
     絕對不會覆蓋瀏覽器裡原本已標記「已掌握」的學習紀錄！
   ========================================================================== */

window.TOEIC_VOCAB = [
  // ======================== 基礎核心 96 字 ========================
  // 1. 辦公室行政 (12)
  { id:"core-01", src:"核心96字", cat:"辦公室行政", w:"schedule", pos:"n. / v.", zh:"時間表；排定行程", fam:"scheduled (adj. 預定的)", ex:"The meeting is scheduled for 2:00 PM.", exzh:"會議排定在下午兩點。" },
  { id:"core-02", src:"核心96字", cat:"辦公室行政", w:"reschedule", pos:"v.", zh:"重新安排時間、改期", fam:"rescheduling (n.)", ex:"We need to reschedule the appointment to Friday.", exzh:"我們需要把預約改到週五。" },
  { id:"core-03", src:"核心96字", cat:"辦公室行政", w:"submit", pos:"v.", zh:"提交、呈交（報告/申請）", fam:"submission (n. 提交物)", ex:"Please submit your expense report by Monday.", exzh:"請在週一前提交你的報帳單。" },
  { id:"core-04", src:"核心96字", cat:"辦公室行政", w:"approve", pos:"v.", zh:"核准、批准", fam:"approval (n. 核准)", ex:"The director approved the new office policy.", exzh:"主管核准了新的辦公室規定。" },
  { id:"core-05", src:"核心96字", cat:"辦公室行政", w:"attach", pos:"v.", zh:"附上（檔案）", fam:"attached (adj. 附上的) / attachment (n. 附件)", ex:"Please see the attached file for details.", exzh:"詳細內容請見附件檔案。" },
  { id:"core-06", src:"核心96字", cat:"辦公室行政", w:"notify", pos:"v.", zh:"通知", fam:"notification (n. 通知)", ex:"We will notify you once your order is ready.", exzh:"訂單備妥後我們會通知您。" },
  { id:"core-07", src:"核心96字", cat:"辦公室行政", w:"deadline", pos:"n.", zh:"截止期限", fam:"meet a deadline (趕上期限)", ex:"We must finish the project before the deadline.", exzh:"我們必須在截止日前完成專案。" },
  { id:"core-08", src:"核心96字", cat:"辦公室行政", w:"procedure", pos:"n.", zh:"程序、手續（＝ process）", fam:"procedural (adj.)", ex:"Follow the standard safety procedure at all times.", exzh:"請隨時遵守標準安全程序。" },
  { id:"core-09", src:"核心96字", cat:"辦公室行政", w:"equipment", pos:"n. (不可數)", zh:"設備、器材", fam:"equip (v. 配備)", ex:"The office ordered new computer equipment.", exzh:"辦公室訂購了新的電腦設備。" },
  { id:"core-10", src:"核心96字", cat:"辦公室行政", w:"maintenance", pos:"n.", zh:"維修、保養", fam:"maintain (v. 維持/保養)", ex:"The elevator is closed for routine maintenance.", exzh:"電梯因例行保養而暫停使用。" },
  { id:"core-11", src:"核心96字", cat:"辦公室行政", w:"policy", pos:"n.", zh:"政策、規定", fam:"return policy (退貨政策)", ex:"Our company has a strict privacy policy.", exzh:"我們公司有嚴格的隱私政策。" },
  { id:"core-12", src:"核心96字", cat:"辦公室行政", w:"facility", pos:"n.", zh:"設施、場所", fam:"facilities (pl. 設施)", ex:"The new training facility opens next month.", exzh:"新的培訓中心將於下個月啟用。" },

  // 2. 會議與簡報 (12)
  { id:"core-13", src:"核心96字", cat:"會議與簡報", w:"conference", pos:"n.", zh:"大型會議、研討會", fam:"conference room (會議室)", ex:"Over 200 guests attended the annual conference.", exzh:"超過兩百位來賓參加了年度研討會。" },
  { id:"core-14", src:"核心96字", cat:"會議與簡報", w:"agenda", pos:"n.", zh:"議程", fam:"on the agenda (在議程上)", ex:"Budget cuts are the first item on the agenda.", exzh:"刪減預算是議程上的第一項。" },
  { id:"core-15", src:"核心96字", cat:"會議與簡報", w:"postpone", pos:"v.", zh:"延後、推遲（＝ put off）", fam:"postponement (n.)", ex:"They decided to postpone the launch until May.", exzh:"他們決定將發表會延後到五月。" },
  { id:"core-16", src:"核心96字", cat:"會議與簡報", w:"attend", pos:"v.", zh:"參加、出席", fam:"attendance (n. 出席率) / attendee (n. 出席者)", ex:"All department heads must attend the briefing.", exzh:"所有部門主管都必須出席簡報會。" },
  { id:"core-17", src:"核心96字", cat:"會議與簡報", w:"proposal", pos:"n.", zh:"提案、建議書", fam:"propose (v. 提議)", ex:"The client accepted our marketing proposal.", exzh:"客戶接受了我們的行銷提案。" },
  { id:"core-18", src:"核心96字", cat:"會議與簡報", w:"confirm", pos:"v.", zh:"確認（＝ certify）", fam:"confirmation (n. 確認信)", ex:"Please confirm your attendance by email.", exzh:"請以電子郵件確認您是否出席。" },
  { id:"core-19", src:"核心96字", cat:"會議與簡報", w:"distribute", pos:"v.", zh:"分發、配送", fam:"distribution (n.) / distributor (n. 經銷商)", ex:"She distributed the handouts before the talk.", exzh:"她在演講前分發了講義。" },
  { id:"core-20", src:"核心96字", cat:"會議與簡報", w:"summarize", pos:"v.", zh:"總結、摘要", fam:"summary (n. 摘要)", ex:"Let me briefly summarize the main points.", exzh:"讓我簡短總結一下重點。" },
  { id:"core-21", src:"核心96字", cat:"會議與簡報", w:"conduct", pos:"v.", zh:"進行、實施（調查/面試）", fam:"conduct a survey / meeting", ex:"We will conduct a customer survey next week.", exzh:"我們下週將進行顧客滿意度調查。" },
  { id:"core-22", src:"核心96字", cat:"會議與簡報", w:"consensus", pos:"n.", zh:"共識", fam:"reach a consensus (達成共識)", ex:"The committee finally reached a consensus.", exzh:"委員會終於達成了共識。" },
  { id:"core-23", src:"核心96字", cat:"會議與簡報", w:"address", pos:"v. / n.", zh:"1. 處理（＝ handle） 2. 演說 3. 地址", fam:"address an issue (處理問題)", ex:"The manager will address the issue immediately.", exzh:"經理將立即處理這個問題。" },
  { id:"core-24", src:"核心96字", cat:"會議與簡報", w:"presenter", pos:"n.", zh:"簡報者、主講人", fam:"present (v. 簡報/出示) / presentation (n.)", ex:"Each presenter has fifteen minutes to speak.", exzh:"每位主講人有十五分鐘的發言時間。" },

  // 3. 人事與招募 (12)
  { id:"core-25", src:"核心96字", cat:"人事與招募", w:"applicant", pos:"n.", zh:"申請人、應徵者、候選人", fam:"apply (v.) / application (n. 申請/APP)", ex:"We received fifty resumes from qualified applicants.", exzh:"我們收到五十份合格應徵者的履歷。" },
  { id:"core-26", src:"核心96字", cat:"人事與招募", w:"candidate", pos:"n.", zh:"候選人、面試者", fam:"strong candidate (有力人選)", ex:"Three candidates were invited for a second interview.", exzh:"三位候選人受邀參加第二次面試。" },
  { id:"core-27", src:"核心96字", cat:"人事與招募", w:"recruit", pos:"v. / n.", zh:"招募（＝ hire, employ）；新進人員", fam:"recruitment (n. 招募)", ex:"The firm plans to recruit ten software engineers.", exzh:"公司計畫招募十名軟體工程師。" },
  { id:"core-28", src:"核心96字", cat:"人事與招募", w:"qualified", pos:"adj.", zh:"合格的、有資格的", fam:"qualification (n. 資格)", ex:"Only qualified candidates will be contacted.", exzh:"只有符合資格的候選人才會收到通知。" },
  { id:"core-29", src:"核心96字", cat:"人事與招募", w:"promote", pos:"v.", zh:"1. 升遷 2. 推廣、促銷", fam:"promotion (n. 升遷 / 促銷)", ex:"Mr. Chen was promoted to senior manager.", exzh:"陳先生被升遷為資深經理。" },
  { id:"core-30", src:"核心96字", cat:"人事與招募", w:"retire", pos:"v.", zh:"退休", fam:"retirement (n. 退休)", ex:"Our vice president will retire at the end of the year.", exzh:"我們的副總裁將於年底退休。" },
  { id:"core-31", src:"核心96字", cat:"人事與招募", w:"resign", pos:"v.", zh:"辭職", fam:"resignation (n. 辭呈)", ex:"He resigned from his position to start a business.", exzh:"他辭去職位去創業。" },
  { id:"core-32", src:"核心96字", cat:"人事與招募", w:"supervisor", pos:"n.", zh:"主管、監督者", fam:"supervise (v. 監督) / supervision (n.)", ex:"Ask your supervisor before taking time off.", exzh:"請假前請先詢問你的主管。" },
  { id:"core-33", src:"核心96字", cat:"人事與招募", w:"colleague", pos:"n.", zh:"同事（＝ coworker）", fam:"colleagues (pl.)", ex:"I discussed the design with my colleagues.", exzh:"我和同事討論了這個設計。" },
  { id:"core-34", src:"核心96字", cat:"人事與招募", w:"evaluate", pos:"v.", zh:"評估、考核", fam:"evaluation (n. 評估)", ex:"Managers evaluate staff performance twice a year.", exzh:"主管每年考核員工績效兩次。" },
  { id:"core-35", src:"核心96字", cat:"人事與招募", w:"benefit", pos:"n. / v.", zh:"福利；好處；受益", fam:"beneficial (adj. 有益的)", ex:"The job offers excellent health benefits.", exzh:"這份工作提供很棒的健康福利。" },
  { id:"core-36", src:"核心96字", cat:"人事與招募", w:"vacancy", pos:"n.", zh:"職缺；空房", fam:"vacant (adj. 空著的)", ex:"There is currently a vacancy in the accounting team.", exzh:"會計團隊目前有一個職缺。" },

  // 4. 財務與預算 (12)
  { id:"core-37", src:"核心96字", cat:"財務與預算", w:"budget", pos:"n. / v.", zh:"預算；編列預算", fam:"budget surplus (預算盈餘)", ex:"We completed the renovation within budget.", exzh:"我們在預算內完成了翻修。" },
  { id:"core-38", src:"核心96字", cat:"財務與預算", w:"invoice", pos:"n. / v.", zh:"請款單、發票", fam:"pay an invoice (支付款項)", ex:"Please pay the invoice within 30 days.", exzh:"請在 30 天內支付這張請款單。" },
  { id:"core-39", src:"核心96字", cat:"財務與預算", w:"receipt", pos:"n.", zh:"收據（p 不發音！）", fam:"keep the receipt (保留收據)", ex:"Keep your receipt if you want a refund.", exzh:"如果要退款請保留收據。" },
  { id:"core-40", src:"核心96字", cat:"財務與預算", w:"reimburse", pos:"v.", zh:"報銷、補償費用", fam:"reimbursement (n. 報銷)", ex:"The company will reimburse your travel expenses.", exzh:"公司會報銷你的差旅費用。" },
  { id:"core-41", src:"核心96字", cat:"財務與預算", w:"expense", pos:"n.", zh:"開支、費用", fam:"expensive (adj.) / at company expense", ex:"We need to reduce operating expenses this quarter.", exzh:"我們本季需要降低營運開支。" },
  { id:"core-42", src:"核心96字", cat:"財務與預算", w:"revenue", pos:"n.", zh:"營收、收入", fam:"annual revenue (年營收)", ex:"Online sales increased our total revenue by 15%.", exzh:"網路銷售使我們的總營收增加了 15%。" },
  { id:"core-43", src:"核心96字", cat:"財務與預算", w:"profit", pos:"n. / v.", zh:"利潤、獲利", fam:"profitable (adj. 有利潤的)", ex:"The firm reported a record profit last year.", exzh:"該公司去年公佈了創紀錄的利潤。" },
  { id:"core-44", src:"核心96字", cat:"財務與預算", w:"estimate", pos:"v. / n.", zh:"估計；估價單", fam:"estimated (adj. 預估的)", ex:"We estimate that repairs will cost $500.", exzh:"我們估計維修費將花費 500 美元。" },
  { id:"core-45", src:"核心96字", cat:"財務與預算", w:"refund", pos:"n. / v.", zh:"退款", fam:"full refund (全額退款)", ex:"Damaged items are eligible for a full refund.", exzh:"損壞的商品符合全額退款資格。" },
  { id:"core-46", src:"核心96字", cat:"財務與預算", w:"transaction", pos:"n.", zh:"交易", fam:"transact (v.)", ex:"All credit card transactions are encrypted.", exzh:"所有信用卡交易皆經過加密。" },
  { id:"core-47", src:"核心96字", cat:"財務與預算", w:"quarter", pos:"n.", zh:"一季（三個月）；四分之一", fam:"quarterly (adj./adv. 每季的)", ex:"Sales grew steadily in the third quarter.", exzh:"第三季的銷售穩健成長。" },
  { id:"core-48", src:"核心96字", cat:"財務與預算", w:"audit", pos:"n. / v.", zh:"查帳、稽核", fam:"auditor (n. 稽核員)", ex:"An external firm will conduct our annual audit.", exzh:"一家外部機構將進行我們的年度查帳。" },

  // 5. 差旅與交通 (12)
  { id:"core-49", src:"核心96字", cat:"差旅與交通", w:"itinerary", pos:"n.", zh:"行程表", fam:"travel itinerary (旅遊行程)", ex:"I emailed you the updated travel itinerary.", exzh:"我已經把更新後的差旅行程表寄給你了。" },
  { id:"core-50", src:"核心96字", cat:"差旅與交通", w:"reservation", pos:"n.", zh:"預訂、預約", fam:"reserve (v. 預訂)", ex:"I would like to make a reservation for two.", exzh:"我想預訂兩位。" },
  { id:"core-51", src:"核心96字", cat:"差旅與交通", w:"accommodation", pos:"n.", zh:"住宿、膳宿", fam:"accommodate (v. 容納/配合)", ex:"The conference fee includes hotel accommodation.", exzh:"研討會費用包含飯店住宿。" },
  { id:"core-52", src:"核心96字", cat:"差旅與交通", w:"departure", pos:"n.", zh:"出發、起飛", fam:"depart for (＝ leave for 前往)", ex:"Please arrive two hours before your departure time.", exzh:"請在起飛時間前兩小時抵達。" },
  { id:"core-53", src:"核心96字", cat:"差旅與交通", w:"boarding pass", pos:"n.", zh:"登機證", fam:"board (v. 登機/上車/上船)", ex:"Have your passport and boarding pass ready.", exzh:"請準備好您的護照與登機證。" },
  { id:"core-54", src:"核心96字", cat:"差旅與交通", w:"delay", pos:"n. / v.", zh:"延誤、耽擱", fam:"delayed (adj. 延誤的)", ex:"The train was delayed due to bad weather.", exzh:"火車因惡劣天氣而延誤。" },
  { id:"core-55", src:"核心96字", cat:"差旅與交通", w:"complimentary", pos:"adj.", zh:"免費招待的（＝ free, no cost）", fam:"complimentary breakfast / Wi-Fi", ex:"Guests enjoy complimentary breakfast every morning.", exzh:"房客每天早上皆可享用免費早餐。" },
  { id:"core-56", src:"核心96字", cat:"差旅與交通", w:"shuttle", pos:"n.", zh:"接駁車", fam:"airport shuttle (機場接駁車)", ex:"A free shuttle runs to the airport every 30 minutes.", exzh:"免費接駁車每 30 分鐘開往機場一班。" },
  { id:"core-57", src:"核心96字", cat:"差旅與交通", w:"luggage", pos:"n. (不可數)", zh:"行李（英式；美式為 baggage）", fam:"carry-on luggage (手提行李)", ex:"Do not leave your luggage unattended.", exzh:"請勿讓您的行李無人看管。" },
  { id:"core-58", src:"核心96字", cat:"差旅與交通", w:"commute", pos:"v. / n.", zh:"通勤", fam:"commuter (n. 通勤族)", ex:"She commutes to the city by train every day.", exzh:"她每天搭火車通勤進市區。" },
  { id:"core-59", src:"核心96字", cat:"差旅與交通", w:"destination", pos:"n.", zh:"目的地", fam:"final destination (最終目的地)", ex:"Taipei is a popular destination for business travelers.", exzh:"台北是商務旅客熱門的目的地。" },
  { id:"core-60", src:"核心96字", cat:"差旅與交通", w:"cancel", pos:"v.", zh:"取消（⚠️ 勿與 conceal 隱藏混淆）", fam:"cancellation (n. 取消)", ex:"Cancellation fees apply within 24 hours of check-in.", exzh:"入住前 24 小時內取消將收取取消費。" },

  // 6. 行銷與業務 (12)
  { id:"core-61", src:"核心96字", cat:"行銷與業務", w:"launch", pos:"v. / n.", zh:"推出、上市；發表會", fam:"product launch (產品發表)", ex:"We will launch our new smartphone in October.", exzh:"我們將在十月推出新款智慧型手機。" },
  { id:"core-62", src:"核心96字", cat:"行銷與業務", w:"campaign", pos:"n.", zh:"行銷活動、宣傳活動", fam:"advertising campaign (廣告活動)", ex:"The social media campaign attracted many young buyers.", exzh:"社群媒體宣傳活動吸引了許多年輕買家。" },
  { id:"core-63", src:"核心96字", cat:"行銷與業務", w:"competitor", pos:"n.", zh:"競爭對手", fam:"compete (v.) / competitive (adj. 有競爭力的)", ex:"Our prices are lower than those of our competitors.", exzh:"我們的價格比競爭對手低。" },
  { id:"core-64", src:"核心96字", cat:"行銷與業務", w:"discount", pos:"n. / v.", zh:"折扣", fam:"at a 20% discount (打八折)", ex:"Members receive a 15% discount on all items.", exzh:"會員購買所有商品皆享八五折。" },
  { id:"core-65", src:"核心96字", cat:"行銷與業務", w:"strategy", pos:"n.", zh:"策略", fam:"strategic (adj. 策略性的)", ex:"We need a new strategy to increase online sales.", exzh:"我們需要新策略來提升網路銷售。" },
  { id:"core-66", src:"核心96字", cat:"行銷與業務", w:"client", pos:"n.", zh:"客戶（常指企業/專業服務客戶）", fam:"corporate clients (企業客戶)", ex:"Building strong relationships with clients is vital.", exzh:"與客戶建立穩固關係至關重要。" },
  { id:"core-67", src:"核心96字", cat:"行銷與業務", w:"survey", pos:"n. / v.", zh:"問卷調查（＝ inspect 調查）", fam:"complete a survey (填寫問卷)", ex:"Thank you for completing our customer survey.", exzh:"感謝您填寫我們的顧客問卷。" },
  { id:"core-68", src:"核心96字", cat:"行銷與業務", w:"merchandise", pos:"n. (不可數)", zh:"商品、貨品", fam:"merchandise availability (商品供貨狀況)", ex:"All seasonal merchandise is on sale this week.", exzh:"所有換季商品本週特價中。" },
  { id:"core-69", src:"核心96字", cat:"行銷與業務", w:"warranty", pos:"n.", zh:"保固、保證書", fam:"covered under warranty (在保固期內)", ex:"The laptop comes with a two-year warranty.", exzh:"這台筆電附有兩年保固。" },
  { id:"core-70", src:"核心96字", cat:"行銷與業務", w:"subscribe", pos:"v.", zh:"訂閱", fam:"subscription (n.) / subscriber (n. 訂戶)", ex:"Subscribe to our newsletter for weekly updates.", exzh:"訂閱我們的電子報以獲得每週最新消息。" },
  { id:"core-71", src:"核心96字", cat:"行銷與業務", w:"demand", pos:"n. / v.", zh:"需求；要求", fam:"in high demand (需求量大)", ex:"Due to high demand, the item is temporarily out of stock.", exzh:"因需求量大，此商品暫時缺貨。" },
  { id:"core-72", src:"核心96字", cat:"行銷與業務", w:"feature", pos:"n. / v.", zh:"特色、功能；以…為特色", fam:"key features (主要功能)", ex:"The new app features a cleaner user interface.", exzh:"新 App 具有更簡潔的使用者介面。" },

  // 7. 物流與合約 (12)
  { id:"core-73", src:"核心96字", cat:"物流與合約", w:"shipment", pos:"n.", zh:"出貨、運送的貨物", fam:"ship (v. 運送) / shipping (n. 運費/運送)", ex:"Your shipment will arrive within three business days.", exzh:"您的貨件將在三個工作天內送達。" },
  { id:"core-74", src:"核心96字", cat:"物流與合約", w:"inventory", pos:"n.", zh:"庫存、存貨清單", fam:"in stock / out of stock", ex:"We check our warehouse inventory every Friday.", exzh:"我們每週五盤點倉庫庫存。" },
  { id:"core-75", src:"核心96字", cat:"物流與合約", w:"warehouse", pos:"n.", zh:"倉庫", fam:"warehouse staff (倉儲人員)", ex:"Goods are stored in our central warehouse.", exzh:"商品儲存在我們的中央倉庫。" },
  { id:"core-76", src:"核心96字", cat:"物流與合約", w:"supplier", pos:"n.", zh:"供應商", fam:"supply (v./n. 供應)", ex:"We switched to a more reliable local supplier.", exzh:"我們換成了一家更可靠的在地供應商。" },
  { id:"core-77", src:"核心96字", cat:"物流與合約", w:"defective", pos:"adj.", zh:"有瑕疵的、故障的", fam:"defect (n. 瑕疵)", ex:"We will replace any defective parts free of charge.", exzh:"我們將免費更換任何有瑕疵的零件。" },
  { id:"core-78", src:"核心96字", cat:"物流與合約", w:"manufacture", pos:"v. / n.", zh:"製造、生產", fam:"manufacturer (n. 製造商 ＝ makers)", ex:"This factory manufactures electronic components.", exzh:"這間工廠製造電子零件。" },
  { id:"core-79", src:"核心96字", cat:"物流與合約", w:"inspect", pos:"v.", zh:"檢查、視察", fam:"inspection (n.) / inspector (n.)", ex:"Every product is carefully inspected before shipping.", exzh:"每件產品出貨前都經過仔細檢查。" },
  { id:"core-80", src:"核心96字", cat:"物流與合約", w:"contract", pos:"n. / v.", zh:"合約；簽約", fam:"sign / renew a contract", ex:"Both parties signed the two-year contract.", exzh:"雙方簽署了為期兩年的合約。" },
  { id:"core-81", src:"核心96字", cat:"物流與合約", w:"negotiate", pos:"v.", zh:"談判、協商", fam:"negotiation (n. 協商)", ex:"We are negotiating better terms with the vendor.", exzh:"我們正與廠商協商更好的條件。" },
  { id:"core-82", src:"核心96字", cat:"物流與合約", w:"comply", pos:"v.", zh:"遵守（法規/規定）", fam:"comply with + N / compliance (n.)", ex:"All products must comply with safety standards.", exzh:"所有產品皆須符合安全標準。" },
  { id:"core-83", src:"核心96字", cat:"物流與合約", w:"expire", pos:"v.", zh:"到期、失效", fam:"expiration date (有效期限)", ex:"Your membership will expire on December 31.", exzh:"您的會員資格將於 12 月 31 日到期。" },
  { id:"core-84", src:"核心96字", cat:"物流與合約", w:"renew", pos:"v.", zh:"續約、更新", fam:"renewal (n. 續約)", ex:"Please let us know if you wish to renew your lease.", exzh:"若您希望續租，請告知我們。" },

  // 8. 基礎陷阱字 (12)
  { id:"core-85", src:"核心96字", cat:"易混淆陷阱字", w:"available", pos:"adj.", zh:"（人）有空的；（物）有貨的、可租售的", fam:"unavailable (沒空/缺貨) ＝ keep the schedule clear", ex:"Is Ms. Wang available for a quick call?", exzh:"王小姐現在有空接一通簡短的電話嗎？" },
  { id:"core-86", src:"核心96字", cat:"易混淆陷阱字", w:"eligible", pos:"adj.", zh:"符合資格的（be eligible for）", fam:"eligibility (n. 資格)", ex:"Full-time staff are eligible for paid leave.", exzh:"全職員工符合有薪假資格。" },
  { id:"core-87", src:"核心96字", cat:"易混淆陷阱字", w:"promptly", pos:"adv.", zh:"準時地、迅速地", fam:"prompt (adj. 迅速的)", ex:"The workshop will begin promptly at 9:00 AM.", exzh:"工作坊將於上午九點準時開始。" },
  { id:"core-88", src:"核心96字", cat:"易混淆陷阱字", w:"significantly", pos:"adv.", zh:"顯著地、大幅地（＝ substantially）", fam:"significant (adj. 重大的)", ex:"Sales rose significantly after the redesign.", exzh:"重新設計後，銷售額大幅上升。" },
  { id:"core-89", src:"核心96字", cat:"易混淆陷阱字", w:"prior to", pos:"prep.", zh:"在…之前（＝ before, by，後接 N/V-ing）", fam:"prior knowledge (先備知識)", ex:"Please register prior to the event.", exzh:"請在活動前完成報名。" },
  { id:"core-90", src:"核心96字", cat:"易混淆陷阱字", w:"regardless of", pos:"prep.", zh:"不管、不論（後接 N）", fam:"regardless (adv.)", ex:"The event is open to everyone regardless of age.", exzh:"此活動不分年齡向所有人開放。" },
  { id:"core-91", src:"核心96字", cat:"易混淆陷阱字", w:"instead of", pos:"prep.", zh:"代替、而不是（後接 N/V-ing）", fam:"instead (adv. 放句尾)", ex:"Let's hold the meeting online instead of in person.", exzh:"我們改用線上開會，而不是實體見面吧。" },
  { id:"core-92", src:"核心96字", cat:"易混淆陷阱字", w:"timely", pos:"adj. (⚠️不是副詞!)", zh:"及時的（in a timely manner）", fam:"time (n.)", ex:"Thank you for your timely response.", exzh:"感謝您及時的回覆。" },
  { id:"core-93", src:"核心96字", cat:"易混淆陷阱字", w:"costly", pos:"adj. (⚠️不是副詞!)", zh:"昂貴的、代價高的", fam:"cost (n./v.)", ex:"Replacing the entire system would be very costly.", exzh:"更換整個系統會非常昂貴。" },
  { id:"core-94", src:"核心96字", cat:"易混淆陷阱字", w:"hardly", pos:"adv.", zh:"幾乎不（⚠️不是「努力地」!）", fam:"hard (adj./adv. 努力地)", ex:"There is hardly any space left in the parking lot.", exzh:"停車場幾乎沒有剩餘的車位了。" },
  { id:"core-95", src:"核心96字", cat:"易混淆陷阱字", w:"lately", pos:"adv.", zh:"最近（＝ recently，⚠️不是「遲到」!）", fam:"late (adj./adv. 遲到的)", ex:"Have you noticed any changes in the system lately?", exzh:"你最近有注意到系統有任何改變嗎？" },
  { id:"core-96", src:"核心96字", cat:"易混淆陷阱字", w:"access", pos:"n. / v.", zh:"1. 通道 2. 進入權限 3. 存取（⚠️勿與 assess 評估混淆）", fam:"have access to / accessible (adj.)", ex:"Only authorized staff have access to this room.", exzh:"只有授權人員可以進入這間房間。" },

  // ======================== 尚老師多益 F 上課筆記必考字 (64字) ========================
  // A. 尚老師必考「一字多義」 (36字)
  { id:"shaun-f-01", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"dish", pos:"n.", zh:"1. 碗盤（＝ plate） 2. 餐點 3. 衛星接收盤", fam:"do the dishes (洗碗) / satellite dish (小耳朵)", ex:"Why has the satellite dish stopped working?", exzh:"為什麼衛星天線盤停止運作了？" },
  { id:"shaun-f-02", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"sink", pos:"v. / n.", zh:"v. 沉下去、滲入 / n. 臉盆、洗手槽", fam:"kitchen sink (廚房流理台水槽)", ex:"She is washing dishes at the kitchen sink.", exzh:"她正在廚房水槽洗碗。" },
  { id:"shaun-f-03", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"wear", pos:"v.", zh:"1. 穿、戴（＝ put on） 2. 磨損、耗損", fam:"wear gloves (戴手套) / wear and tear (磨損)", ex:"Workers must wear safety helmets in the factory.", exzh:"工人在工廠內必須配戴安全帽。" },
  { id:"shaun-f-04", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"stand", pos:"v. / n.", zh:"v. 1. 站 2. 忍受 / n. 攤位（＝ booth）", fam:"food stand (美食攤位) / can't stand (無法忍受)", ex:"The waiter is standing near the doorway.", exzh:"服務生正站在門口附近。" },
  { id:"shaun-f-05", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"carry", pos:"v.", zh:"1. 拿、提、攜帶 2. 販賣（多益必考！）", fam:"carry products (販售商品)", ex:"The store is carrying more organic products now.", exzh:"這家店現在販售更多有機產品。" },
  { id:"shaun-f-06", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"branch", pos:"n.", zh:"1. 分行、分店、分公司 2. 樹枝", fam:"branch manager (分店經理)", ex:"We have twelve branches across the country.", exzh:"我們在全國有十二間分店。" },
  { id:"shaun-f-07", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"ramp", pos:"n. / v.", zh:"n. 坡道 / v. 增加（＝ increase）", fam:"ramp up production (提高產量)", ex:"Workers are pushing a sofa up a ramp.", exzh:"工人正把沙發推上坡道。" },
  { id:"shaun-f-08", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"dust", pos:"n. / v.", zh:"n. 塵土、灰塵 / v. 擦拭（抹去灰塵）", fam:"dust the furniture (擦拭家具)", ex:"He is dusting the shelves in the showroom.", exzh:"他正在擦拭展示間的架子。" },
  { id:"shaun-f-09", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"instrument", pos:"n.", zh:"1. 儀器、儀表板 2. 樂器（常代替 piano）", fam:"musical instrument (樂器)", ex:"A man is playing a musical instrument on stage.", exzh:"一名男子正在台上演奏樂器。" },
  { id:"shaun-f-10", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"fountain", pos:"n.", zh:"1. 飲水機（water fountain） 2. 噴泉、噴水池", fam:"drinking fountain (飲水機)", ex:"There is a fountain in the center of the park.", exzh:"公園中央有一座噴水池。" },
  { id:"shaun-f-11", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"senior", pos:"adj.", zh:"1. 資深的（senior manager） 2. 年長的（senior discount）", fam:"senior citizen (銀髮族)", ex:"Do you offer a senior discount on tickets?", exzh:"你們的票價有提供敬老優惠嗎？" },
  { id:"shaun-f-12", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"handle", pos:"v. / n.", zh:"v. 處理（＝ address） / n. 把手", fam:"handle a complaint (處理客訴)", ex:"Mr. Lin is responsible for handling client inquiries.", exzh:"林先生負責處理客戶詢問。" },
  { id:"shaun-f-13", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"complex", pos:"adj. / n.", zh:"adj. 1. 複雜的 2. 複合式的 / n. 建築群、大樓", fam:"apartment complex (複合式公寓大樓)", ex:"The apartment complex has its own fitness center.", exzh:"這棟複合式公寓擁有自己的健身中心。" },
  { id:"shaun-f-14", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"express", pos:"v. / n.", zh:"v. 表達 / n./adj. 快遞、特快車", fam:"express interest in (對…表達興趣)", ex:"Several clients expressed interest in the new model.", exzh:"多位客戶對新款型號表達了興趣。" },
  { id:"shaun-f-15", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"review", pos:"v. / n.", zh:"1. 檢閱（＝ look over, go over） 2. 評論（＝ comment）⚠️忘掉複習！", fam:"performance review (績效考核) / positive review (好評)", ex:"I would like to review the recent sales figures.", exzh:"我想查閱最近的銷售數據。" },
  { id:"shaun-f-16", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"degree", pos:"n.", zh:"1. 學位（pursue a degree） 2. 程度 3. 溫度", fam:"advanced degree (碩博士學位)", ex:"Jim decided to pursue an advanced business degree.", exzh:"吉姆決定攻讀高階商學學位。" },
  { id:"shaun-f-17", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"decline", pos:"v. / n.", zh:"1. 下跌、下降（＝ drop, decrease） 2. 婉拒", fam:"decline an invitation (婉拒邀請)", ex:"Sales declined slightly during the winter months.", exzh:"冬季期間銷售量略微下滑。" },
  { id:"shaun-f-18", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"admission", pos:"n.", zh:"1. 門票（＝ ticket） 2. 允許、准許（＝ allow）", fam:"free admission (免費入場)", ex:"What is included in the price of admission?", exzh:"門票價格包含哪些項目？" },
  { id:"shaun-f-19", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"board", pos:"n. / v.", zh:"n. 1. 板子 2. 董事會（board of directors） / v. 登機、搭車", fam:"bulletin board (佈告欄) / board meeting (董事會)", ex:"The board of directors elected a new chairperson.", exzh:"董事會選出了新任董事長。" },
  { id:"shaun-f-20", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"due", pos:"adj.", zh:"1. 到期的（＝ deadline） 2. 因為（due to）", fam:"due upon arrival (貨到付款/現場付款)", ex:"The final project proposal is due on August 10.", exzh:"最終專案提案將於 8 月 10 日截止。" },
  { id:"shaun-f-21", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"initial", pos:"adj. / v.", zh:"adj. 剛開始的、最初的 / v. 簽名（簽縮寫）", fam:"initial draft (初稿)", ex:"Please wait for the client's initial approval.", exzh:"請等待客戶對初稿的初步核准。" },
  { id:"shaun-f-22", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"vendor", pos:"n.", zh:"1. 廠商、供應商 2. 小販", fam:"video-conferencing vendor (視訊系統廠商)", ex:"We need to get in touch with our local vendors.", exzh:"我們需要聯繫當地的合作廠商。" },
  { id:"shaun-f-23", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"charge", pos:"v. / n.", zh:"1. 收費（no interest charged） 2. 充電 3. 負責（in charge of）", fam:"free of charge (免費)", ex:"The electric truck goes farther on a single charge.", exzh:"這台電動卡車充電一次可以跑得更遠。" },
  { id:"shaun-f-24", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"grant", pos:"v. / n.", zh:"v. （正式）同意、准許 / n. （政府）補助金", fam:"grant permission (核准許可)", ex:"The city council granted permission for the autumn festival.", exzh:"市議會已核准舉辦秋季慶典。" },
  { id:"shaun-f-25", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"raise", pos:"v.", zh:"1. 增加 2. 募款 3. 撫養 4. 提出問題（＝ direct）", fam:"raise funds (募款) / raise a question (提問)", ex:"Employees may raise any questions with their supervisor.", exzh:"員工可以向主管提出任何問題。" },
  { id:"shaun-f-26", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"deal", pos:"n. / v.", zh:"n. 1. 交易 2. 價格（＝ price） / v. 處理（deal with）", fam:"a great deal of + 不可數名詞 (大量的)", ex:"You won't find a better deal anywhere else.", exzh:"你在別處找不到更划算的價格了。" },
  { id:"shaun-f-27", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"secure", pos:"adj. / v.", zh:"adj. 安全的 / v. 取得、確保（＝ get）", fam:"keep belongings secure (妥善保管物品)", ex:"Lockers help keep personal items secure in the office.", exzh:"置物櫃有助於確保辦公室個人物品的安全。" },
  { id:"shaun-f-28", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"advance", pos:"n. / adj.", zh:"1. 事先的（in advance） 2. 進階的（advanced） 3. 升遷", fam:"advance notice (事先通知) / advance opportunity (升遷機會)", ex:"Group visits require two weeks' advance notice.", exzh:"團體參訪需要提前兩週通知。" },
  { id:"shaun-f-29", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"quote", pos:"v. / n.", zh:"1. 報價（＝ estimate） 2. 引用、舉例", fam:"price quote (報價單)", ex:"Why is Ms. Ross quoted in the article?", exzh:"為什麼文章中引用了羅斯小姐的話？" },
  { id:"shaun-f-30", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"rate", pos:"n. / v.", zh:"1. 比率 2. 速度 3. 價格（room rate） 4. v. 評分（＝ rank）", fam:"hourly rate (時薪)", ex:"Managers can rate job applicants during video interviews.", exzh:"主管可以在視訊面試過程中為應徵者評分。" },
  { id:"shaun-f-31", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"issue", pos:"n. / v.", zh:"n. 1. 議題、問題 2. 雜誌的期數（fall issue） / v. 發布、發放", fam:"issue an invitation (發出邀請)", ex:"The article appeared in the fall issue of the journal.", exzh:"這篇文章刊登在該期刊的秋季號中。" },
  { id:"shaun-f-32", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"contribute", pos:"v.", zh:"1. 貢獻 2. 捐款 3. 投稿", fam:"contribution (n.) / contributor (n. 投稿者/捐款人)", ex:"Please consider making a contribution before June 30.", exzh:"請考慮在 6 月 30 日前捐款支持。" },
  { id:"shaun-f-33", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"object", pos:"n. / v.", zh:"n. 1. 物品（＝ item） 2. 主題 / v. 反對（＝ oppose）", fam:"objective (adj. 客觀的 / n. 目標)", ex:"Several residents objected to the new parking fee.", exzh:"幾位居民反對新的停車費方案。" },
  { id:"shaun-f-34", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"minutes", pos:"n. (pl.)", zh:"1. 分鐘 2. 會議紀錄（多益 Part 2 超愛考！）", fam:"check the meeting minutes (查閱會議紀錄)", ex:"Let's check the minutes from yesterday's meeting.", exzh:"我們來查看昨天會議的紀錄吧。" },
  { id:"shaun-f-35", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"shift", pos:"n. / v.", zh:"1. 排班、輪班（cover a shift 代班） 2. 轉移", fam:"night shift (夜班)", ex:"Why couldn't they find someone to cover your shift?", exzh:"為什麼他們找不到人幫你代班？" },
  { id:"shaun-f-36", src:"尚老師多益F", cat:"🔥 尚老師一字多義", w:"breakdown", pos:"n.", zh:"1. 故障 2. 細目數字 3. 摘要（＝ summary）", fam:"cost breakdown (費用明細表)", ex:"Below is an approximate breakdown of the renovation costs.", exzh:"以下是翻修費用的大略明細。" },

  // B. 尚老師高頻必考字與同義替換 (28字)
  { id:"shaun-f-37", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"vehicle", pos:"n.", zh:"車輛（聽力常代替 car / truck / van 等所有車！）", fam:"commercial vehicle (商用車)", ex:"A driver is getting into a vehicle.", exzh:"一名司機正要上車。" },
  { id:"shaun-f-38", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"container", pos:"n.", zh:"容器（大到貨櫃、小到收納盒都用它代替！）", fam:"shipping container (貨櫃)", ex:"Reducing the metal thickness makes the container lighter.", exzh:"減少金屬厚度可以讓容器變輕。" },
  { id:"shaun-f-39", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"refreshment", pos:"n.", zh:"點心、茶點（包含吃＋喝 ＝ snack, coffee, tea）", fam:"light refreshments (輕食茶點)", ex:"Help yourself to some refreshments in the lobby.", exzh:"請自取大廳的茶點與飲料。" },
  { id:"shaun-f-40", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"voucher", pos:"n.", zh:"禮券、兌換券（＝ gift card, coupon, ticket）", fam:"food voucher (餐券)", ex:"Each attendee will receive a $10 food voucher.", exzh:"每位出席者將獲得一張 10 美元餐券。" },
  { id:"shaun-f-41", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"exhibit", pos:"v. / n.", zh:"展覽（＝ exhibition, expo, display, show）", fam:"special exhibit (特展)", ex:"A special exhibit on pottery is on display at the museum.", exzh:"一場陶器特展正在博物館展出。" },
  { id:"shaun-f-42", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"acquire", pos:"v.", zh:"取得、獲得（＝ get）；併購（＝ purchase）", fam:"acquisition (n. 併購 / 館藏)", ex:"The museum's latest acquisition is on display in Gallery G.", exzh:"博物館最新的館藏正在 G 畫廊展出。" },
  { id:"shaun-f-43", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"diversify", pos:"v.", zh:"使多樣化", fam:"diversity (n. 多樣性)", ex:"The company hopes to diversify its product line.", exzh:"公司希望讓產品線更加多樣化。" },
  { id:"shaun-f-44", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"load / unload", pos:"v. / n.", zh:"裝貨 / 卸貨；n. 量（workload 工作量 / overload 超載）", fam:"unload a shipment (卸貨)", ex:"Where should I park the truck after I unload it?", exzh:"我卸完貨後應該把卡車停在哪裡？" },
  { id:"shaun-f-45", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"assemble", pos:"v.", zh:"組裝（＝ arrange, install, set up）", fam:"assembly line (裝配線)", ex:"He has broad experience assembling factory equipment.", exzh:"他擁有組裝工廠設備的廣泛經驗。" },
  { id:"shaun-f-46", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"stack", pos:"v. / n.", zh:"堆疊（＝ pile）", fam:"stack boxes (堆疊箱子)", ex:"Several boxes have been stacked against the wall.", exzh:"幾個箱子正靠牆堆疊著。" },
  { id:"shaun-f-47", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"seal", pos:"v. / n.", zh:"v. 密封 / n. 海豹、封條", fam:"sealed envelope (密封的信封)", ex:"Please make sure all packages are tightly sealed.", exzh:"請確保所有包裹都已緊密密封。" },
  { id:"shaun-f-48", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"dedicated", pos:"adj.", zh:"1. 專用的 2. 致力於（be dedicated to + V-ing）", fam:"dedicate (v. 奉獻)", ex:"Orders can be placed through our dedicated website.", exzh:"可透過我們的專用網站下單。" },
  { id:"shaun-f-49", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"exceptional", pos:"adj.", zh:"卓越的、傑出的（＝ outstanding）", fam:"exception (n. 例外)", ex:"Mr. Kim received an award for his exceptional record.", exzh:"金先生因其傑出表現獲得表揚。" },
  { id:"shaun-f-50", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"outperform", pos:"v.", zh:"表現超越、勝過（out- 超越 + perform 表現）", fam:"performance (n. 表現)", ex:"Last year, the chain outperformed all local competitors.", exzh:"去年這家連鎖店表現超越了所有在地競爭對手。" },
  { id:"shaun-f-51", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"occur to", pos:"phr.", zh:"突然想到（＝ come up with）；occur ＝ happen 發生", fam:"it occurred to me that...", ex:"It occurred to him that there must be a better way.", exzh:"他突然想到一定有更好的做法。" },
  { id:"shaun-f-52", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"discontinue", pos:"v.", zh:"停止生產、停售（dis- 不 + continue 繼續）", fam:"discontinued items (停產商品)", ex:"The flyer lists several discontinued items on clearance.", exzh:"傳單列出了幾項出清的停產商品。" },
  { id:"shaun-f-53", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"sign up", pos:"phr.", zh:"報名、註冊（＝ register = enroll）", fam:"sign up for a workshop", ex:"Space is limited, so sign up online today.", exzh:"名額有限，今天就上網報名吧。" },
  { id:"shaun-f-54", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"host", pos:"v. / n.", zh:"v. 1. 招待（＝ treat, entertain） 2. 主持 3. 舉辦", fam:"host a guest for lunch (招待來賓吃午餐)", ex:"Dr. Lin hosted Ms. Chen for lunch at the faculty club.", exzh:"林博士在教職員俱樂部招待陳小姐吃午餐。" },
  { id:"shaun-f-55", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"commercial", pos:"adj. / n.", zh:"adj. 商業的 / n. 電視或廣播廣告（commercial break）", fam:"commercial property (商用不動產)", ex:"We will hear from our guest right after this commercial break.", exzh:"廣告休息後我們馬上請來賓發言。" },
  { id:"shaun-f-56", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"proficient", pos:"adj.", zh:"精通的、熟練的（be proficient in）", fam:"proficiency (n. 熟練度)", ex:"The ideal candidate will quickly become proficient in our software.", exzh:"理想人選要能很快精通公司的軟體。" },
  { id:"shaun-f-57", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"compatible", pos:"adj.", zh:"相容的（電腦軟體/配備常考！）", fam:"compatible with + N", ex:"Make sure the new printer is compatible with your system.", exzh:"請確認新印表機與你的系統相容。" },
  { id:"shaun-f-58", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"emphasis", pos:"n.", zh:"強調、重點（place emphasis on）", fam:"emphasize (v. 強調)", ex:"The speech will place more emphasis on welcoming new hires.", exzh:"這場演說將更強調歡迎新進員工。" },
  { id:"shaun-f-59", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"eventually", pos:"adv.", zh:"最後、終於（＝ finally）", fam:"eventual (adj. 最終的)", ex:"Some form of maintenance will eventually be needed.", exzh:"終究還是需要某種形式的維護工程。" },
  { id:"shaun-f-60", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"reach out to", pos:"phr.", zh:"主動聯繫（＝ contact）；reach for 伸手拿", fam:"reach (1. 抵達 2. 聯繫)", ex:"Please feel free to reach out to him directly.", exzh:"請隨時直接與他聯繫。" },
  { id:"shaun-f-61", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"on behalf of", pos:"phr.", zh:"代表（＝ represent）", fam:"representative (n. 代表、專員)", ex:"He agreed to attend the luncheon on behalf of his colleague.", exzh:"他同意代表同事出席午宴。" },
  { id:"shaun-f-62", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"prominent", pos:"adj.", zh:"顯眼的、突出的、重要的", fam:"prominently displayed (顯眼展示)", ex:"Donor names will appear in a prominent place on our website.", exzh:"捐款人姓名將會顯示在我們網站的顯眼位置。" },
  { id:"shaun-f-63", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"in one's best interest", pos:"phr.", zh:"為了某人的最大利益（interest：1.興趣 2.利息 3.利益）", fam:"interest rate (利率)", ex:"It is in your best interest to schedule the repair soon.", exzh:"盡快安排維修最符合您的最大利益。" },
  { id:"shaun-f-64", src:"尚老師多益F", cat:"🔥 尚老師高頻必考", w:"gear toward", pos:"phr.", zh:"適合、針對…設計（＝ be suitable for）", fam:"gear (n. 1.排檔 2.齒輪 3.裝備 4.衣服)", ex:"The weekly news summary is geared toward younger readers.", exzh:"這份每週新聞摘要是針對年輕讀者設計的。" },

  // ======================== 尚老師多益 E 上課筆記必考字 (44字) ========================
  // C. 尚老師多益 E 一字多義 (24字)
  { id:"shaun-e-01", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"case", pos:"n.", zh:"1. 案子、事例 2. 盒子、展示櫃（＝ box, container）", fam:"display case (展示櫃) / in case of (萬一)", ex:"A customer is pointing at a display case.", exzh:"一名顧客正指著展示櫃。" },
  { id:"shaun-e-02", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"weigh", pos:"v.", zh:"1. 秤重 2. 權衡、考慮（＝ consider）", fam:"weight (n. 重量)", ex:"A shopper is weighing fruit at the market.", exzh:"一名購物者正在市場秤水果重量。" },
  { id:"shaun-e-03", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"arrange", pos:"v.", zh:"1. 安排 2. 籌備 3. 布置、擺放 4. 組裝", fam:"arrangement (n. 安排)", ex:"Furniture has been arranged in the outdoor area.", exzh:"戶外區域已經擺放好家具。" },
  { id:"shaun-e-04", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"suggest", pos:"v.", zh:"1. 建議 2. 暗示（What is suggested ＝ 下列何者為真）", fam:"suggestion (n. 建議)", ex:"What is suggested about the new software policy?", exzh:"關於新的軟體政策，下列哪一項敘述為真？" },
  { id:"shaun-e-05", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"appear", pos:"v.", zh:"1. 出現 2. 出席（＝ attend） 3. 似乎（appear to ＝ seem to）", fam:"appearance (n. 出現/外表)", ex:"The same error message keeps appearing on my screen.", exzh:"同樣的錯誤訊息一直出現在我的螢幕上。" },
  { id:"shaun-e-06", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"through", pos:"prep.", zh:"1. 穿越 2. 直到（＝ until，多益常考 through + 日期！）", fam:"through August 1 (直到 8 月 1 日)", ex:"The office will accept bids through August 1.", exzh:"辦公室將接受競標直到 8 月 1 日。" },
  { id:"shaun-e-07", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"credit", pos:"n.", zh:"1. 信用 2. 學分 3. 貸款（＝ loan）", fam:"earn credit (獲得學分) / credit card", ex:"Evening classes allow students to earn credit while working.", exzh:"夜間課程讓學生可以邊工作邊修學分。" },
  { id:"shaun-e-08", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"stock", pos:"n. / v.", zh:"n. 1. 庫存（＝ inventory） 2. 股票 / v. 補貨（restock）", fam:"in stock (有現貨) / out of stock (缺貨)", ex:"Defective items will be replaced as long as they are in stock.", exzh:"只要仍有庫存，有瑕疵的商品都會更換。" },
  { id:"shaun-e-09", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"fair", pos:"n. / adj.", zh:"n. 展覽會（＝ expo, show） / adj. 公平的", fam:"job fair / career fair (就業博覽會)", ex:"The library is excited to announce its annual book fair.", exzh:"圖書館很興奮地宣佈年度書展即將開幕。" },
  { id:"shaun-e-10", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"token", pos:"n.", zh:"1. 禮券、折價券（＝ coupon, voucher） 2. 代幣 3. 象徵", fam:"a token of appreciation (聊表謝意)", ex:"As a token of thanks, I am enclosing a $50 voucher.", exzh:"為表謝意，我隨函附上一張 50 美元禮券。" },
  { id:"shaun-e-11", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"compensation", pos:"n.", zh:"1. 薪資報酬（＝ salary, paycheck） 2. 賠償、補償", fam:"compensate (v. 補償)", ex:"The company offers a competitive compensation package.", exzh:"公司提供極具競爭力的薪資福利方案。" },
  { id:"shaun-e-12", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"opening", pos:"n.", zh:"1. 開幕（grand opening） 2. 職缺（job opening ＝ vacancy）", fam:"opening ceremony (開幕典禮)", ex:"We are hosting a grand opening event tomorrow evening.", exzh:"我們明天晚上將舉辦盛大開幕活動。" },
  { id:"shaun-e-13", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"official", pos:"adj. / n.", zh:"adj. 官方的、正式的 / n. 政府官員", fam:"city official (市府官員)", ex:"The mayor is an official who will answer questions today.", exzh:"市長是今天將回答問題的政府官員。" },
  { id:"shaun-e-14", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"stage", pos:"n.", zh:"1. 階段（專案進度） 2. 舞台", fam:"next stage of the project (專案下一階段)", ex:"The next stage of the renovation starts tomorrow.", exzh:"翻修工程的下一階段將於明天開始。" },
  { id:"shaun-e-15", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"extension", pos:"n.", zh:"1. 延長、延伸（延長保固） 2. 電話分機！", fam:"extend an invitation (發出邀請 ＝ issue)", ex:"Please call me at extension 305 if you have questions.", exzh:"若有疑問請撥分機 305 找我。" },
  { id:"shaun-e-16", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"stress", pos:"n. / v.", zh:"n. 壓力 / v. 強調（＝ emphasize）", fam:"stress the importance of (強調…的重要性)", ex:"The report stresses the need to improve customer service.", exzh:"該報告強調了改善顧客服務的必要性。" },
  { id:"shaun-e-17", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"operate", pos:"v.", zh:"1. 操作（機器） 2. 經營、營運（公司）", fam:"operator (操作員 / 經營者)", ex:"The textile firm operates near the company headquarters.", exzh:"這家紡織廠在公司總部附近營運。" },
  { id:"shaun-e-18", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"reference", pos:"n.", zh:"1. 推薦函（多益 90% 考此意！） 2. 參考資料（10%）", fam:"professional references (專業推薦人/推薦函)", ex:"Please provide two professional references for the interview.", exzh:"面試時請提供兩份專業推薦函。" },
  { id:"shaun-e-19", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"pick up", pos:"phr.", zh:"1. 接送（人） 2. 挑選 3. 領取、拿取", fam:"pick up supplies (領取辦公用品)", ex:"Could you pick up the office supplies on your way back?", exzh:"你回來的路上可以順便拿一下辦公用品嗎？" },
  { id:"shaun-e-20", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"lead to", pos:"phr.", zh:"1. 導致（＝ result in） 2. 通往（街道通往車站）", fam:"narrow streets leading to the depot", ex:"All narrow streets leading to the railroad depot will be repaved.", exzh:"所有通往火車站的狹窄街道本月都將重鋪。" },
  { id:"shaun-e-21", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"depot", pos:"n.", zh:"1. 車站（＝ station, stop） 2. 倉庫、物資站", fam:"railroad depot (火車站)", ex:"The bus stops right outside the central depot.", exzh:"公車就停在中央車站正門外。" },
  { id:"shaun-e-22", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"administration", pos:"n.", zh:"1. 行政、管理 2. （藥物的）服用、施用", fam:"administrative (adj. 行政的)", ex:"Review the package directions for proper administration.", exzh:"請仔細閱讀包裝說明以確保正確用藥。" },
  { id:"shaun-e-23", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"provided that", pos:"conj.", zh:"假如、只要（＝ if！⚠️不是「提供」，後接 S+V）", fam:"provide (v. 提供)", ex:"Provided that the director approves, we will submit it tomorrow.", exzh:"只要主管核准，我們明天就會提交提案。" },
  { id:"shaun-e-24", src:"尚老師多益E", cat:"🔥 尚老師一字多義", w:"accommodate", pos:"v.", zh:"1. 滿足、符合（＝ meet, satisfy） 2. 容納 3. 提供住宿", fam:"accommodation (n. 住宿)", ex:"The invoice template can be revised to accommodate new pricing.", exzh:"發票模板可修改以配合新的價格方案。" },

  // D. 尚老師多益 E 高頻必考字 (20字)
  { id:"shaun-e-25", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"initiate", pos:"v.", zh:"開始、發起（＝ start, begin）", fam:"initiative (n. 計畫、倡議)", ex:"Mr. Su initiated a competitive process to fill the director position.", exzh:"蘇先生啟動了一項競爭流程來填補主管職缺。" },
  { id:"shaun-e-26", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"apparel", pos:"n. (不可數)", zh:"服飾、衣服（＝ clothes, clothing, attire, outfit）", fam:"outdoor apparel (戶外服飾)", ex:"The apparel shipment was delayed due to adverse weather.", exzh:"這批服飾貨件因惡劣天氣而延誤。" },
  { id:"shaun-e-27", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"adverse", pos:"adj.", zh:"惡劣的、不利的（＝ poor, bad）", fam:"adverse weather conditions (惡劣天氣狀況)", ex:"Outdoor flights may be canceled in adverse weather.", exzh:"戶外航班在惡劣天氣下可能會取消。" },
  { id:"shaun-e-28", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"familiarity", pos:"n.", zh:"熟悉、精通（familiar with + N）", fam:"familiar (adj. 熟悉的)", ex:"Familiarity with multiple coding languages improves job prospects.", exzh:"熟悉多種程式語言能大幅提升工作前景。" },
  { id:"shaun-e-29", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"simultaneously", pos:"adv.", zh:"同時地（＝ at the same time）", fam:"simultaneous (adj. 同時的)", ex:"She earned her degree while working full-time simultaneously.", exzh:"她全職工作的同時也取得了學位。" },
  { id:"shaun-e-30", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"accompany", pos:"v.", zh:"伴隨、隨附", fam:"accompanied by (附帶…)", ex:"Your order is accompanied by a blank return form.", exzh:"您的訂單隨附一張空白退貨單。" },
  { id:"shaun-e-31", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"courteous", pos:"adj.", zh:"有禮貌的、親切的（＝ polite）", fam:"courtesy (n. 禮貌)", ex:"Our customer service representatives are courteous and efficient.", exzh:"我們的客服專員既親切又有效率。" },
  { id:"shaun-e-32", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"regarding", pos:"prep.", zh:"關於（＝ about, in regard to）", fam:"with regard to (關於)", ex:"I am writing regarding the exceptional service I received.", exzh:"我寫這封信是關於我所享受到的傑出服務。" },
  { id:"shaun-e-33", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"prestigious", pos:"adj.", zh:"有聲望的、享譽盛名的（＝ well-known, famous）", fam:"prestige (n. 聲望)", ex:"The chef is prestigious for hosting a popular cooking show.", exzh:"這位主廚因主持熱門烹飪節目而享譽盛名。" },
  { id:"shaun-e-34", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"extensive", pos:"adj.", zh:"大量的、廣泛的、全面的", fam:"extensively (adv. 廣泛地)", ex:"The speaker has traveled extensively across Asia.", exzh:"這位講者在亞洲各地進行過廣泛的旅行。" },
  { id:"shaun-e-35", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"optional", pos:"adj.", zh:"非必要的、可自由選擇的", fam:"option (n. 選項)", ex:"Attendance at the afternoon workshop is completely optional.", exzh:"下午的工作坊可自由選擇是否參加。" },
  { id:"shaun-e-36", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"individual", pos:"n. / adj.", zh:"n. 個人（＝ person） / adj. 個人的、個別的", fam:"interested individuals (有興趣的人士)", ex:"Interested individuals are invited to fill out an online form.", exzh:"歡迎有興趣的人士填寫線上表單。" },
  { id:"shaun-e-37", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"priority", pos:"n.", zh:"優先事項、優先權", fam:"priority seat (博愛座) / top priority (首要任務)", ex:"Improving product quality is our top priority this year.", exzh:"提升產品品質是我們今年的首要任務。" },
  { id:"shaun-e-38", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"alternative", pos:"n. / adj.", zh:"替代方案；替代的", fam:"popular alternative (受歡迎的替代方案)", ex:"Coworking spaces have become a popular alternative to offices.", exzh:"共享辦公室已成為傳統辦公室的熱門替代方案。" },
  { id:"shaun-e-39", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"emerge", pos:"v.", zh:"浮現、崛起、出現（＝ appear）", fam:"emerge as a leader (崛起成為領導者)", ex:"The startup emerged as a strong competitor in the market.", exzh:"這家新創公司崛起成為市場上的強勁對手。" },
  { id:"shaun-e-40", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"pour", pos:"v.", zh:"倒（飲料/咖啡）；傾瀉", fam:"pouring rain (傾盆大雨)", ex:"A waiter is pouring coffee for a customer.", exzh:"一名服務生正在幫顧客倒咖啡。" },
  { id:"shaun-e-41", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"modify", pos:"v.", zh:"修改、調整（＝ change, revise）", fam:"modification (n. 修改)", ex:"We modified the recipe based on customer feedback.", exzh:"我們根據顧客回饋修改了食譜。" },
  { id:"shaun-e-42", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"understaffed", pos:"adj.", zh:"人手不足的", fam:"staff (n. 全體員工)", ex:"The department is currently understaffed and needs help.", exzh:"該部門目前人手不足，需要支援。" },
  { id:"shaun-e-43", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"utility", pos:"n.", zh:"公營事業、水電瓦斯（utility cost 水電費）", fam:"utility bill (水電帳單)", ex:"Installing solar panels can reduce monthly utility costs.", exzh:"安裝太陽能板能降低每個月的水電費用。" },
  { id:"shaun-e-44", src:"尚老師多益E", cat:"🔥 尚老師高頻必考", w:"debut", pos:"n. / v.", zh:"首次亮相、初登場（＝ first；t 不發音！）", fam:"debut novel (處女作小說)", ex:"The bookstore is hosting a reading for her debut novel.", exzh:"書店正為她的處女作小說舉辦朗讀會。" },

  // ======================== 42支 YT 精華跨影片重複高頻字 (16字) ========================
  { id:"yt-hot-01", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"allocate", pos:"v.", zh:"分配、撥出（資金／資源）", fam:"allocation (n. 分配)", ex:"The company allocated extra funds for staff training this year.", exzh:"公司今年撥出額外資金用於員工培訓。" },
  { id:"yt-hot-02", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"implement", pos:"v.", zh:"實施、執行（政策／系統）", fam:"implementation (n. 實施)", ex:"They plan to implement the new policy starting next month.", exzh:"他們計畫從下個月開始實施新政策。" },
  { id:"yt-hot-03", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"initiative", pos:"n.", zh:"新措施、倡議、主動性", fam:"launch an initiative (發起新計畫)", ex:"The firm launched a green initiative to reduce paper waste.", exzh:"公司發起一項環保措施以減少紙張浪費。" },
  { id:"yt-hot-04", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"collaborate", pos:"v.", zh:"合作、協作（collaborate with）", fam:"collaboration (n. 合作)", ex:"Two departments collaborated to launch the new mobile app.", exzh:"兩個部門合作推出了新的手機應用程式。" },
  { id:"yt-hot-05", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"projection", pos:"n.", zh:"財務預測、預估（＝ forecast）", fam:"project (v. 預估；投影)", ex:"Quarterly sales projections look very promising this year.", exzh:"今年的季度銷售預測看起來非常有前景。" },
  { id:"yt-hot-06", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"promising", pos:"adj.", zh:"有前景的、大有可為的", fam:"promise (v./n. 承諾)", ex:"The startup showed promising results in its first quarter.", exzh:"這家新創公司在第一季展現了大有可為的成果。" },
  { id:"yt-hot-07", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"incentive", pos:"n.", zh:"激勵措施、獎金誘因", fam:"travel incentives (旅遊獎勵)", ex:"The company offers travel incentives to top-performing staff.", exzh:"公司向表現頂尖的員工提供旅遊獎勵。" },
  { id:"yt-hot-08", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"satisfaction", pos:"n.", zh:"滿意度（customer satisfaction）", fam:"satisfy (v.) / satisfied (adj. 感到滿意)", ex:"Customer satisfaction rose significantly after the upgrade.", exzh:"系統升級後，顧客滿意度大幅提升。" },
  { id:"yt-hot-09", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"predictable", pos:"adj.", zh:"可預測的（字根 pre+dict+able）", fam:"predict (v.) / predictably (adv.)", ex:"The sales increase was predictable given the holiday discount.", exzh:"考慮到節日折扣，業績成長是可預期的。" },
  { id:"yt-hot-10", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"preliminary", pos:"adj.", zh:"初步的、預備的", fam:"preliminary blueprint / report (初步藍圖/報告)", ex:"The board reviewed the preliminary design on Monday.", exzh:"董事會於週一審閱了初步設計圖。" },
  { id:"yt-hot-11", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"dismiss", pos:"v.", zh:"解散、解僱、駁回（字根 dis+miss）", fam:"dismissal (n. 解僱/駁回)", ex:"Management dismissed concerns about a possible delay.", exzh:"管理層打消了關於可能延誤的疑慮。" },
  { id:"yt-hot-12", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"remit", pos:"v.", zh:"匯款、支付；免除（字根 re+mit）", fam:"remittance (n. 匯款)", ex:"Please remit the balance within ten business days.", exzh:"請於十個工作天內匯出餘款。" },
  { id:"yt-hot-13", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"commission", pos:"n.", zh:"佣金、抽成；委員會（字根 com+miss）", fam:"earn a commission (賺取佣金)", ex:"Agents receive a five percent commission on each sale.", exzh:"業務員每筆成交可獲得 5% 的佣金。" },
  { id:"yt-hot-14", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"intermittent", pos:"adj.", zh:"間歇性的、斷斷續續的（inter+mit）", fam:"intermittent rain / signal (陣雨/斷續訊號)", ex:"Users reported intermittent Wi-Fi outages in Building B.", exzh:"使用者回報 B 棟出現間歇性 Wi-Fi 斷線。" },
  { id:"yt-hot-15", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"encounter", pos:"v.", zh:"遭遇、遇到（問題／困難）", fam:"encounter a problem / error", ex:"Contact IT if you encounter any installation issues.", exzh:"若您遇到任何安裝問題請聯繫 IT 部門。" },
  { id:"yt-hot-16", src:"🔥 YT精華高頻", cat:"🏆 跨影片必熟高頻", w:"infrastructure", pos:"n. (不可數)", zh:"基礎設施（交通、網路、電力）", fam:"字根 infra(下)+struct(建)", ex:"The government invested heavily in transit infrastructure.", exzh:"政府在交通基礎設施上投入大量資金。" },

  // ======================== 威林英文新聞多益高頻字彙 (20字，融入現有分類) ========================
  { id:"news-01", src:"📰 威林新聞精華", cat:"財務與預算", w:"inflation", pos:"n. (不可數)", zh:"通貨膨脹（反義：deflation 通貨緊縮）", fam:"tame / control inflation (控制通膨)", ex:"Wages are struggling to keep up with rising inflation.", exzh:"薪資正努力跟上不斷上升的通貨膨脹。" },
  { id:"news-02", src:"📰 威林新聞精華", cat:"財務與預算", w:"asset", pos:"n.", zh:"資產（常複數 total assets 總資產）", fam:"valuable asset (寶貴資產)", ex:"Experienced staff are our company's most valuable asset.", exzh:"有經驗的員工是我們公司最寶貴的資產。" },
  { id:"news-03", src:"📰 威林新聞精華", cat:"財務與預算", w:"share", pos:"n. / v.", zh:"n. 市場份額、股份、一份 / v. 分享", fam:"market share (市佔率) / share price (股價)", ex:"The firm expects to gain a bigger share of the Asian market.", exzh:"該公司預期將在亞洲市場獲得更大的市佔率。" },
  { id:"news-04", src:"📰 威林新聞精華", cat:"財務與預算", w:"household", pos:"n. / adj.", zh:"家庭、一家人（household expenses 家庭開銷）", fam:"household name (家喻戶曉的品牌/名字)", ex:"Rising food costs have increased monthly household expenses.", exzh:"食物成本上升增加了每月的家庭開銷。" },
  { id:"news-05", src:"📰 威林新聞精華", cat:"辦公室行政", w:"consequence", pos:"n.", zh:"（常指不利的）後果、結果", fam:"take / accept the consequences (承擔後果)", ex:"Ignoring safety rules can have serious consequences.", exzh:"忽視安全規定可能會帶來嚴重的後果。" },
  { id:"news-06", src:"📰 威林新聞精華", cat:"行銷與業務", w:"dominant", pos:"adj.", zh:"主要的、佔主導地位的", fam:"dominate (v. 主導、支配)", ex:"Customer retention has become a dominant issue this year.", exzh:"留住客戶已成為今年的主要議題。" },
  { id:"news-07", src:"📰 威林新聞精華", cat:"辦公室行政", w:"majority", pos:"n.", zh:"大多數（反義：minority 少數；major vs minor）", fam:"an overwhelming majority (壓倒性多數)", ex:"The majority of employees voted in favor of remote work.", exzh:"大多數員工投票贊成遠距工作。" },
  { id:"news-08", src:"📰 威林新聞精華", cat:"辦公室行政", w:"disclose", pos:"v.", zh:"公開、透露、揭露（＝ reveal）", fam:"disclosure (n. 揭露)", ex:"The firm declined to disclose the terms of the merger.", exzh:"該公司拒絕透露這起合併案的條款。" },
  { id:"news-09", src:"📰 威林新聞精華", cat:"🔥 尚老師一字多義", w:"document", pos:"v. / n.", zh:"v. 記錄、以文件佐證 / n. 文件", fam:"document the process (記錄流程)", ex:"Please document all software errors during the trial.", exzh:"請在試用期間記錄所有軟體錯誤。" },
  { id:"news-10", src:"📰 威林新聞精華", cat:"🔥 尚老師一字多義", w:"monitor", pos:"v. / n.", zh:"v. 監控、追蹤 / n. 電腦螢幕、監督員", fam:"monitor progress (追蹤進度)", ex:"Managers closely monitor monthly sales performance.", exzh:"主管密切追蹤每月的銷售表現。" },
  { id:"news-11", src:"📰 威林新聞精華", cat:"辦公室行政", w:"compile", pos:"v.", zh:"編纂、彙整（資料／報告）", fam:"compile a report / list (彙整報告/清單)", ex:"She compiled the survey data into a clear presentation.", exzh:"她將問卷資料彙整成一份清楚的簡報。" },
  { id:"news-12", src:"📰 威林新聞精華", cat:"辦公室行政", w:"interchangeable", pos:"adj.", zh:"可互換的、可交替使用的", fam:"字根 inter(之間)+change+able", ex:"These two technical terms are not interchangeable.", exzh:"這兩個專業術語不能互換使用。" },
  { id:"news-13", src:"📰 威林新聞精華", cat:"物流與合約", w:"mitigate", pos:"v.", zh:"緩和、減輕（風險／衝擊）", fam:"mitigate risks / impacts (降低風險/衝擊)", ex:"New measures were adopted to mitigate flood risks.", exzh:"已採取新措施來減輕洪水風險。" },
  { id:"news-14", src:"📰 威林新聞精華", cat:"物流與合約", w:"hazardous", pos:"adj.", zh:"危險的、有害的（＝ dangerous）", fam:"hazardous materials / impacts (危險物品/衝擊)", ex:"Workers must wear gear when handling hazardous materials.", exzh:"員工處理危險物品時必須穿戴防護裝備。" },
  { id:"news-15", src:"📰 威林新聞精華", cat:"易混淆陷阱字", w:"excess", pos:"adj. / n.", zh:"過多的、超額的（excessive adj. 過度的）", fam:"excess baggage (超重行李) / excess heat", ex:"Passengers must pay a fee for excess luggage.", exzh:"旅客必須為超重行李支付費用。" },
  { id:"news-16", src:"📰 威林新聞精華", cat:"行銷與業務", w:"exceed", pos:"v.", zh:"超過、超越（預期／預算）", fam:"exceed expectations (超出預期)", ex:"Third-quarter revenue exceeded our initial projections.", exzh:"第三季營收超越了我們原先的預估。" },
  { id:"news-17", src:"📰 威林新聞精華", cat:"辦公室行政", w:"investigate", pos:"v.", zh:"調查、查明（＝ look into）", fam:"investigation (n. 調查)", ex:"Officials are investigating the cause of the signal failure.", exzh:"官員正在調查訊號故障的原因。" },
  { id:"news-18", src:"📰 威林新聞精華", cat:"行銷與業務", w:"overwhelming", pos:"adj.", zh:"壓倒性的、極龐大的（overwhelming number）", fam:"overwhelm (v. 淹沒、壓垮)", ex:"We received an overwhelming number of job applications.", exzh:"我們收到了極為龐大的應徵申請。" },
  { id:"news-19", src:"📰 威林新聞精華", cat:"會議與簡報", w:"in favor of", pos:"phr.", zh:"支持、贊同（反義：against）", fam:"vote in favor of a proposal", ex:"The committee voted in favor of expanding the branch.", exzh:"委員會投票贊成擴張該分店。" },
  { id:"news-20", src:"📰 威林新聞精華", cat:"行銷與業務", w:"keep up with", pos:"phr.", zh:"跟上（潮流／需求／通膨）", fam:"keep up with demand (跟上需求)", ex:"Production was increased to keep up with growing demand.", exzh:"已提高產量以跟上不斷成長的需求。" }
];

/* ==========================================================================
   尚老師必考「易混淆字對決」專區 (window.TOEIC_CONFUSABLES)
   日後有新易混淆字，直接往下新增即可！
   ========================================================================== */
window.TOEIC_CONFUSABLES = [
  {
    id:"conf-01", tag:"多益F 第1堂",
    pair:[
      { w:"chef", pos:"n.", zh:"主廚、廚師" },
      { w:"cooker", pos:"n.", zh:"廚具、電鍋（⚠️不是廚師！）" },
      { w:"chapter", pos:"n.", zh:"（書的）章節" }
    ],
    tip:"多益聽力 Part 1/3 經典陷阱！指「人」是 chef / cook；加了 -er 的 cooker 反而變成「烹飪器具（如 rice cooker 電鍋）」！"
  },
  {
    id:"conf-02", tag:"多益F 第1堂",
    pair:[
      { w:"leave", pos:"v.", zh:"1. 離開（leave work 下班） 2. 留下 3. leave for 前往" },
      { w:"leaf / leaves", pos:"n.", zh:"葉子（複數 leaves，與動詞第三人稱 leaves 同拼法！）" }
    ],
    tip:"看到 leaves 要看詞性！當動詞是「離開」（He leaves at 5.），當名詞是「落葉」（sweeping leaves 掃落葉）。另外 leave for work 是「去上班」，leave work 是「下班」！"
  },
  {
    id:"conf-03", tag:"多益F 第6堂",
    pair:[
      { w:"install / installation", pos:"v. / n.", zh:"安裝、架設（＝ set up）" },
      { w:"installment", pos:"n.", zh:"分期付款（installment plan 分期付款方案）" }
    ],
    tip:"長得超像但意思差十萬八千里！看到 installment plan 就是「無息分期付款（no interest charged）」，多益閱讀超級愛考！"
  },
  {
    id:"conf-04", tag:"多益F 第4堂",
    pair:[
      { w:"except", pos:"prep.", zh:"除了…之外（不包含）" },
      { w:"expect", pos:"v.", zh:"期待、預期（expect to V）" }
    ],
    tip:"Part 5 必考視覺陷阱！ex-cept（c＝cut 切掉 → 除了）；ex-pect（p＝plan 計畫 → 預期）。"
  },
  {
    id:"conf-05", tag:"多益F 第5堂",
    pair:[
      { w:"affect", pos:"v.", zh:"影響（動詞！）" },
      { w:"effect", pos:"n.", zh:"效果、影響（名詞！take effect 生效）" }
    ],
    tip:"口訣：A 動 E 名（Affect 是動詞，Effect 是名詞）。看到冠詞或形容詞後面（beneficial ___）選 effect；缺動詞選 affect。"
  },
  {
    id:"conf-06", tag:"多益F 第12堂",
    pair:[
      { w:"assess", pos:"v.", zh:"評估、估價、課徵費用" },
      { w:"access", pos:"n. / v.", zh:"通道、進入權限、存取（have access to）" }
    ],
    tip:"雙 s 的 assess 是「評估/收費」（A $20 fee will be assessed.）；雙 c 的 access 是「進入/存取」（access to the files）。"
  },
  {
    id:"conf-07", tag:"多益F 第10堂",
    pair:[
      { w:"beside", pos:"prep.", zh:"在…旁邊（＝ next to）" },
      { w:"besides", pos:"prep. / adv.", zh:"此外、除此之外（＝ in addition to）" }
    ],
    tip:"多一個 s 就多一層意思！beside 是空間上的「旁邊」，besides 則是語意上的「而且、此外」。"
  },
  {
    id:"conf-08", tag:"多益F 第10堂",
    pair:[
      { w:"conceal", pos:"v.", zh:"隱藏、隱瞞（＝ hide）" },
      { w:"cancel", pos:"v.", zh:"取消（cancel a reservation）" }
    ],
    tip:"發音跟拼法都像！例句：He could not conceal his gratitude（他無法隱藏對同事的感激）。"
  },
  {
    id:"conf-09", tag:"多益F 第5堂",
    pair:[
      { w:"archaeological", pos:"adj.", zh:"考古的" },
      { w:"agricultural", pos:"adj.", zh:"農業的（agriculture 農業）" }
    ],
    tip:"閱讀常出現相似長單字！看到 fertilizer（肥料）、farm（農場）搭配的是 agricultural（農業的）。"
  },
  {
    id:"conf-10", tag:"多益F 第1 & 5堂",
    pair:[
      { w:"put on", pos:"phr.", zh:"穿上、戴上（＝ wear）" },
      { w:"put off", pos:"phr.", zh:"延後、推遲（＝ postpone）" },
      { w:"put away", pos:"phr.", zh:"收拾整齊（⚠️不是丟掉！）" }
    ],
    tip:"尚老師特別提醒：put away 是「把東西收好」（例如下班前把文件收進抽屜），千萬不要翻成丟掉！"
  },
  {
    id:"conf-11", tag:"多益F 第3堂",
    pair:[
      { w:"employ", pos:"v.", zh:"雇用（＝ hire, recruit）" },
      { w:"employee", pos:"n.", zh:"員工（-ee＝被動接受動作的人）" },
      { w:"employer", pos:"n.", zh:"雇主、老闆（-er＝主動做動作的人）" }
    ],
    tip:"記住字尾規則：-er 主動（employer 老闆、interviewer 面試官），-ee 被動（employee 員工、interviewee 面試者、attendee 出席者）。"
  },
  {
    id:"conf-12", tag:"多益F 第4堂",
    pair:[
      { w:"occupancy", pos:"n. (單數)", zh:"使用、居住、佔用（率）" },
      { w:"occupation", pos:"n.", zh:"職業（＝ job, profession）" },
      { w:"occupant", pos:"n.", zh:"居住者、使用者、佔用者" }
    ],
    tip:"Part 5 經典詞性＋字義題！看到單數動詞 has，選不可數/單數名詞；指人選 occupant，指職業選 occupation。"
  },
  {
    id:"conf-13", tag:"多益F 第4堂",
    pair:[
      { w:"despite", pos:"prep.", zh:"儘管（後面直接接 N/V-ing，❌絕不可加 of！）" },
      { w:"in spite of", pos:"prep.", zh:"儘管（三個字缺一不可，❌不可省掉 of！）" }
    ],
    tip:"尚老師重點警告：despite ＝ in spite of，千萬不要寫成 despite of 或 in spite！"
  },
  {
    id:"conf-14", tag:"多益F 第11堂",
    pair:[
      { w:"few", pos:"adj.", zh:"很少、幾乎沒有（否定語氣）" },
      { w:"rare", pos:"adj.", zh:"稀少的、罕見的" }
    ],
    tip:"Part 7 閱讀陷阱！原文說「他很少修進口車（few imported cars）」，選項故意寫成「他專修稀少進口車（rare cars）」來騙你！"
  },
  {
    id:"conf-15", tag:"多益F 第7堂",
    pair:[
      { w:"move up", pos:"phr.", zh:"（把行程）提前（⚠️不是往上移動！）" },
      { w:"push back / postpone", pos:"phr. / v.", zh:"延後、往後順延" }
    ],
    tip:"時間軸上「往前拉」叫 move up（The meeting was moved up by a week 提前一週），「往後推」叫 push back / postpone！"
  },
  {
    id:"conf-16", tag:"多益F 第12堂",
    pair:[
      { w:"please be advised that", pos:"phr.", zh:"請注意（＝ please note that / please be aware that）" },
      { w:"advise", pos:"v.", zh:"建議、勸告（但在商業信件開頭是「通知、告知」！）" }
    ],
    tip:"尚老師提醒：商業公告開頭看到 Please be advised that... 絕對不是「請被建議」，而是正式的「敬請注意／特此通知」！"
  },
  {
    id:"conf-17", tag:"多益F 第1堂",
    pair:[
      { w:"luggage", pos:"n. (不可數)", zh:"行李（英式用法）" },
      { w:"baggage", pos:"n. (不可數)", zh:"行李（美式用法，baggage claim 行李提領處）" }
    ],
    tip:"兩者都不可數（不能加 s！），多益聽力會混用英澳與美加口音，聽到哪個都要立刻反應是「行李」。"
  },
  {
    id:"conf-18", tag:"多益F 第8堂",
    pair:[
      { w:"sweep", pos:"v.", zh:"掃地（用掃把 broom）" },
      { w:"mop", pos:"v.", zh:"拖地（用拖把）" }
    ],
    tip:"Part 1 照片描述必考清潔動作！看到乾掃把選 sweep，看到濕拖把＋水桶選 mop。"
  },
  {
    id:"conf-19", tag:"多益F 第1堂",
    pair:[
      { w:"bench", pos:"n.", zh:"公園長椅（多人坐、有靠背或無靠背長條）" },
      { w:"stool", pos:"n.", zh:"高腳凳、板凳（無靠背單人凳）" }
    ],
    tip:"Part 1 戶外公園照常考 bench along a path（沿著小徑的長椅）；吧台或實驗室常考 stool。"
  },
  {
    id:"conf-20", tag:"多益F 第7堂",
    pair:[
      { w:"freight", pos:"n.", zh:"（公路/鐵路/貨運的）貨物" },
      { w:"cargo", pos:"n.", zh:"（海運/空運的）貨物" }
    ],
    tip:"Part 7 運輸主題常同時出現！看到 highway freight 指公路貨運，overseas cargo 指海外海空貨運。"
  },
  {
    id:"conf-21", tag:"多益F 第8堂",
    pair:[
      { w:"window seat", pos:"n.", zh:"靠窗座位" },
      { w:"aisle seat", pos:"n.", zh:"靠走道座位（aisle 的 s 不發音！也指超市走道）" }
    ],
    tip:"aisle 唸起來像「愛爾」(aɪl)，在飛機上指「走道座位」，在超市指「第幾號走道（Which aisle has paper plates?）」。"
  },
  {
    id:"conf-22", tag:"多益F 第11堂",
    pair:[
      { w:"behind", pos:"prep.", zh:"在…後面、背後（例：the purpose behind each activity 活動背後的嚴肅目的）" },
      { w:"after", pos:"prep.", zh:"時間上在…之後（later than）" }
    ],
    tip:"抽象語意題陷阱！表達「每個活動背後隱藏的目的」要用 behind，不是時間上的 after。"
  },
  // ======================== 尚老師多益 E 易混淆字 (16組) ========================
  {
    id:"conf-e-01", tag:"多益E 第1堂",
    pair:[
      { w:"cloth", pos:"n.", zh:"布、抹布" },
      { w:"clothes", pos:"n. (恆複數)", zh:"衣服（接複數動詞）" },
      { w:"clothing", pos:"n. (不可數)", zh:"衣物總稱（接單數動詞，同 apparel）" }
    ],
    tip:"Part 1/5 超愛考單複數！clothes 永遠複數，clothing 永遠不可數單數，cloth 則是「布料」不是成衣。"
  },
  {
    id:"conf-e-02", tag:"多益E 第1堂",
    pair:[
      { w:"paint", pos:"v. / n.", zh:"1. 畫畫 2. 刷油漆（paintbrush 油漆刷）" },
      { w:"plant", pos:"n.", zh:"1. 植物 2. 工廠！（manufacturing plant 製造廠）" }
    ],
    tip:"只差一個字母 l！在 Part 1 看到 plant 常指「盆栽植物」，在 Part 3/7 商務文章看到 plant 幾乎都指「工廠」！ "
  },
  {
    id:"conf-e-03", tag:"多益E 第1堂",
    pair:[
      { w:"lie / lay / lain / lying", pos:"v. (不及物)", zh:"躺、位於（Artwork is lying on the floor.）" },
      { w:"lie / lied / lied / lying", pos:"v.", zh:"說謊" },
      { w:"lay / laid / laid / laying", pos:"v. (及物)", zh:"放置、鋪設（後面必須接受詞）" }
    ],
    tip:"尚老師必考三態大魔王！記住：躺是 lie-lay-lain，放置是 lay-laid-laid，Part 1 照片常考物品「平躺」在地上或桌上。"
  },
  {
    id:"conf-e-04", tag:"多益E 第1堂",
    pair:[
      { w:"occupied", pos:"adj.", zh:"有人的、使用中的" },
      { w:"unoccupied", pos:"adj.", zh:"無人使用的、空著的（＝ vacant）" }
    ],
    tip:"Part 1 無人圖片必考！空椅子/空會議室常說 Some armchairs are unoccupied（扶手椅沒人坐）。"
  },
  {
    id:"conf-e-05", tag:"多益E 第2堂",
    pair:[
      { w:"commercial", pos:"n.", zh:"（電視／廣播）動態廣告" },
      { w:"advertisement", pos:"n.", zh:"（報紙／海報／網路）平面廣告（簡稱 ad）" }
    ],
    tip:"聽力 Part 4 廣播聽到 after this commercial break 就是「電視/廣播廣告時間後」。"
  },
  {
    id:"conf-e-06", tag:"多益E 第2堂",
    pair:[
      { w:"convention", pos:"n.", zh:"大型會議、年會、博覽大會" },
      { w:"conference", pos:"n.", zh:"一般研討會、商務會議" }
    ],
    tip:"兩者都指會議，convention 規模通常更大（如 convention center 國際會議中心）。"
  },
  {
    id:"conf-e-07", tag:"多益E 第5堂",
    pair:[
      { w:"receipt", pos:"n.", zh:"收據（p 不發音！）" },
      { w:"recipe", pos:"n.", zh:"食譜（cooking recipe）" }
    ],
    tip:"拼法與發音超容易搞混！報帳交收據是 submit a receipt；烹飪課改食譜是 modify a recipe。"
  },
  {
    id:"conf-e-08", tag:"多益E 第5堂",
    pair:[
      { w:"update", pos:"v. / n.", zh:"更新（讓資料/軟體變最新）" },
      { w:"upgrade", pos:"v. / n.", zh:"升級、升等（變高級，如艙等/系統升級）" }
    ],
    tip:"聽力選項常同時出現！更新資訊或軟體版本用 update，升等房間/機位/設備等級用 upgrade。"
  },
  {
    id:"conf-e-09", tag:"多益E 第5堂",
    pair:[
      { w:"manual", pos:"n.", zh:"使用手冊、操作指南（instruction manual）" },
      { w:"menu", pos:"n.", zh:"菜單" }
    ],
    tip:"聽力發音很接近！看到印出公司手冊（printed manuals）千萬別聽成餐廳菜單（menu）。"
  },
  {
    id:"conf-e-10", tag:"多益E 第5堂",
    pair:[
      { w:"adopt", pos:"v.", zh:"採用（政策/方法）、領養" },
      { w:"adapt", pos:"v.", zh:"適應（環境）、改編" }
    ],
    tip:"口訣：adopt（o＝option 選擇 → 採用新政策 adopt a policy）；adapt（a＝adjust 調整 → 適應環境 adapt to）。"
  },
  {
    id:"conf-e-11", tag:"多益E 第7堂",
    pair:[
      { w:"recognize", pos:"v.", zh:"認出；表揚、肯定（＝ honor）" },
      { w:"reorganize", pos:"v.", zh:"重組、改組（部門/公司）" }
    ],
    tip:"Part 4/7 頒獎與人事新聞常考！表揚員工財務成就用 recognize achievements；部門改組用 reorganize。"
  },
  {
    id:"conf-e-12", tag:"多益E 第7堂",
    pair:[
      { w:"fellow", pos:"n. / adj.", zh:"夥伴、同事、同行（fellow consumers）" },
      { w:"follow", pos:"v.", zh:"跟隨、遵守（follow the link 點擊連結）" }
    ],
    tip:"差一個母音！e 的 fellow 是「同伴」，o 的 follow 是「跟隨」。"
  },
  {
    id:"conf-e-13", tag:"多益E 第10堂",
    pair:[
      { w:"compliment", pos:"n. / v.", zh:"稱讚、讚美（customer compliment）" },
      { w:"complain / complaint", pos:"v. / n.", zh:"抱怨 / 客訴（customer complaint）" }
    ],
    tip:"一字之差意思完全相反！收到顧客稱讚是 compliment（也有免費 complimentary），收到客訴是 complaint！"
  },
  {
    id:"conf-e-14", tag:"多益E 第12堂",
    pair:[
      { w:"physics", pos:"n.", zh:"物理學" },
      { w:"physical", pos:"adj.", zh:"1. 身體的（physical therapy 物理治療） 2. 物理的" },
      { w:"physician", pos:"n.", zh:"內科醫生（⚠️不是物理學家！物理學家是 physicist）" }
    ],
    tip:"醫療診所主題必考陷阱！看到 physician 就是「醫生（MD）」，不是物理老師！"
  },
  {
    id:"conf-e-15", tag:"多益E 第10堂",
    pair:[
      { w:"library", pos:"n.", zh:"圖書館（librarian 圖書館員）" },
      { w:"laboratory", pos:"n.", zh:"實驗室（簡稱 lab）" }
    ],
    tip:"聽力發音容易快到糊在一起！聽到 librarian 立刻推論地點在 public library，聽到 test/samples 則在 laboratory。"
  },
  {
    id:"conf-e-16", tag:"多益E 第4堂",
    pair:[
      { w:"vary", pos:"v.", zh:"變化、不同（a variety of 各式各樣的）" },
      { w:"very", pos:"adv.", zh:"非常" }
    ],
    tip:"拼法只差 a 與 e！多益閱讀極常出現 a variety of（各式各樣的 ＝ varieties of），動詞原型就是 vary。"
  },
  // ======================== TOEIC Coach (Chris 老師) 2026 考前猜題易混淆字 (4組) ========================
  {
    id:"conf-c-01", tag:"TOEIC Coach 考猜",
    pair:[
      { w:"trial", pos:"n.", zh:"試驗、試用、審判（clinical trials 臨床試驗）" },
      { w:"trail", pos:"n.", zh:"小徑、步道（hiking trail 登山步道）" }
    ],
    tip:"看中間是 tri 還是 tra！Chris 老師舉例：休旅車 X-Trail 指崎嶇步道；醫藥公司進行的是 clinical trials（臨床試驗）。"
  },
  {
    id:"conf-c-02", tag:"TOEIC Coach 考猜",
    pair:[
      { w:"device", pos:"n.", zh:"裝置、設備（mobile device 行動裝置）" },
      { w:"devise", pos:"v.", zh:"設計、制定（devise a strategy 制定策略）" }
    ],
    tip:"發音幾乎一樣但詞性完全不同！結尾 c 是名詞 device（裝置），結尾 s 是動詞 devise（規劃、制定，同 advise vs advice）。"
  },
  {
    id:"conf-c-03", tag:"TOEIC Coach 考猜",
    pair:[
      { w:"auditor", pos:"n.", zh:"查帳員、稽核員（internal audit 內部稽核）" },
      { w:"editor", pos:"n.", zh:"編輯（出版社／期刊編輯）" }
    ],
    tip:"財務與出版主題常考的視覺干擾字！audit 是查帳，edit 是編輯。"
  },
  {
    id:"conf-c-04", tag:"TOEIC Coach 考猜",
    pair:[
      { w:"conform to", pos:"v. + prep.", zh:"遵守、符合（後面必配 to！）" },
      { w:"comply with", pos:"v. + prep.", zh:"遵守（後面必配 with！）" },
      { w:"coincide with", pos:"v. + prep.", zh:"巧合重疊（後面必配 with！）" }
    ],
    tip:"多益 Part 5 超愛考介系詞搭配！看到空格後面是 to 就秒選 conform；看到 with 看語意選 comply 或 coincide；satisfy 則是及物動詞不加介系詞！"
  },
  // ======================== 42支 YT 精華必考易混淆 (4組) ========================
  {
    id:"conf-yt-01", tag:"Ricky 專題 · 連接詞",
    pair:[
      { w:"while", pos:"conj. (＋ S+V)", zh:"① 當…時候 ② 然而（對比） ③ 雖然（放句首可同 although！）" },
      { w:"although", pos:"conj. (＋ S+V)", zh:"雖然（讓步轉折）" },
      { w:"during", pos:"prep. (＋ N)", zh:"在…期間（後面不能接動詞！）" }
    ],
    tip:"Ricky 老師必考提醒：While 放句首時常等於 Although（例：While the plan is costly, it is effective.）；放句中常表「對比（然而）」或「同時進行」。"
  },
  {
    id:"conf-yt-02", tag:"Ricky 專題 · 平行對稱",
    pair:[
      { w:"rather than", pos:"conj. / prep.", zh:"而不是（★ 前後詞性與結構必須對稱！如 V vs V、to V vs to V）" },
      { w:"instead of", pos:"prep.", zh:"代替、而不是（後面只能接名詞或 V-ing！）" }
    ],
    tip:"看到前後都是原形動詞或不定詞（例：expand rather than cut costs），選 rather than；看到單純名詞片語對比，instead of 與 rather than 都可留意詞性。"
  },
  {
    id:"conf-yt-03", tag:"Clark 字根 · path",
    pair:[
      { w:"empathy", pos:"n.", zh:"同理心（em- 進入＋path 感受 → 設身處地感同身受）" },
      { w:"sympathy", pos:"n.", zh:"同情、慰問（sym- 共同＋path 感受）" }
    ],
    tip:"職場領導與客服文章常出現 empathy（理解對方處境）；慰問喪事或災難常用 sympathy。"
  },
  {
    id:"conf-yt-04", tag:"Jennifer & Clark · mit",
    pair:[
      { w:"submit", pos:"v.", zh:"提交、呈交（sub- 往上/呈給上級 + mit 送）" },
      { w:"remit", pos:"v.", zh:"匯款、免除（re- 回 + mit 送）" },
      { w:"omit", pos:"v.", zh:"省略、遺漏（o- 掉 + mit 送）" },
      { w:"dismiss", pos:"v.", zh:"解散、解僱、駁回（dis- 走 + miss 送）" }
    ],
    tip:"全都是字根 mit/miss（送）家族！只要記住字首方向（sub 呈上、re 匯回、o 漏掉、dis 趕走），一秒區分不混淆！"
  },
  {
    id:"conf-news-01", tag:"威林新聞 · 同音陷阱",
    pair:[
      { w:"pore", pos:"n.", zh:"毛細孔、小孔" },
      { w:"pour", pos:"v.", zh:"倒（咖啡/飲料）、傾瀉（pouring rain 傾盆大雨）" }
    ],
    tip:"發音完全相同！健康/科學文章看 pore（毛孔），多益 Part 1 餐廳照片必考 pour coffee（倒咖啡）。"
  },
  {
    id:"conf-news-02", tag:"威林新聞 · 適應比較",
    pair:[
      { w:"adjust to", pos:"v.", zh:"調整、短期微調適應（adjust to the light 適應光線）" },
      { w:"adapt to", pos:"v.", zh:"（較長時間）適應環境、改編" },
      { w:"adopt", pos:"v.", zh:"採用（政策/措施）、領養" }
    ],
    tip:"三者超常出現在多益閱讀！短期微調用 adjust，長期適應改變自身用 adapt，採用新政策用 adopt。"
  }
];
