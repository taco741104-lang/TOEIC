# 多益備考平台（TOEIC Interactive Study Hub）

專為**國中英文程度**衝刺多益設計的靜態互動講義，整合：
- **U1 文法教學**（`grammar.html`）：8 大 Part 5/6 核心文法＋互動詞性判斷器＋章末測驗
- **U2 常考字彙**（`vocab.html` + `data/vocab.js`）：基礎 96 字＋尚老師多益 E（13 堂）＋多益 F（12 堂）Word 筆記必考 108 字（共 204 字）＋38 組易混淆字對決，支援英語發音（正常／慢速／例句）
- **U3 模擬試題**（`mock.html`）：36 題實戰（Part 2 語音聽力＋Part 5/6/7）＋自動錯題本
- **U4 家教班中心**（`courses.html`）：多益 F & 多益 G 雲端講義、CD1/CD2、尚老師 YouTube 清單與筆記
- **U5 免費資源庫**（`resources.html`）：精選 YouTube 頻道、免費全真模考網站、60 天衝刺表

---

## 📱 如何發佈到 GitHub Pages（手機／平板隨時用）

### 步驟 1：建立 GitHub Repository
1. 登入 [GitHub](https://github.com/)，點右上角 **`+`** → **New repository**。
2. Repository name 填例如 `toeic-study-hub`（公開 Public 才能免費開 GitHub Pages）。
3. 直接按 **Create repository**（不要勾選 Add a README）。

### 步驟 2：將本資料夾推上 GitHub（第一次）
在本資料夾打開 PowerShell 或終端機，貼上以下指令（把 `<你的帳號>` 換成你的 GitHub 帳號）：

```powershell
git init
git add .
git commit -m "Initial TOEIC interactive study hub"
git branch -M main
git remote add origin https://github.com/<你的帳號>/toeic-study-hub.git
git push -u origin main
```

### 步驟 3：開啟 GitHub Pages
1. 進入該 Repository 的 **Settings** → 左側選單 **Pages**。
2. **Build and deployment** → Source 選 **Deploy from a branch**。
3. Branch 選 **`main`**、資料夾選 **`/ (root)`**，按 **Save**。
4. 等待約 1–2 分鐘，頁面最上方就會出現你的專屬網址：
   `https://<你的帳號>.github.io/toeic-study-hub/`

### 步驟 4：加到手機／平板主畫面（像 App 一樣使用！）
- **iPhone / iPad (Safari)**：打開網址 → 點底部「分享」圖示 → **加入主畫面**。
- **Android (Chrome)**：打開網址 → 點右上角 `⋮` → **加到主畫面**。

---

## 🔄 日後如何隨時新增單字或更新教材？
1. 編輯 `data/vocab.js`（往下追加新單字或新易混淆字組，每個項目使用不重複的 `id`，**不會影響手機上原本已標記的「已掌握」進度**）。
2. 執行 3 行指令推送更新，1 分鐘後手機重新整理即刻生效：

```powershell
git add .
git commit -m "Add new TOEIC vocab"
git push
```
