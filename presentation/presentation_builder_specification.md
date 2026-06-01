# 📚 學術風格大師簡報開發框架與能力規範 (Academic Presentation Framework Specification)

本文件定義了一套高規格、全響應式、高互動性的**「學術殿堂風格二級導航簡報開發框架」**。本框架專為中大型階梯教室、投影幕強光環境以及學術師培教育設計，旨在透過極致的視覺美學、雙層智能分頁與 100% 防禦性技術架構，將枯燥的教科書內容轉化為令人驚豔的動態教學神器。

未來在開發其他學術科目（如體育行政、運動科學、教育學）時，可直接指示 AI 助理讀取此規範，並 100% 複製本簡報開發流程。

---

## 🎨 一、 核心視覺與設計美學標準 (Visual Design & Typography)

為確保簡報在投影幕上的極致可讀性與高貴質感，必須強制遵守以下 CSS 變數與排版標準：

### 1. 溫潤學術淺色調配色系統 (Palette System)
避免使用大面積刺眼的純白背景，亦應避免深色調（深色調在階梯教室後排反光嚴重、易造成視覺疲勞）。
*   **主背景 (`--bg-main`)**：沉穩淡雅的石板灰白 `#f8fafc`。
*   **玻片卡片背景 (`--card-bg`)**：高對比純白紙質卡片 `rgba(255, 255, 255, 0.95)`。
*   **卡片邊框 (`--card-border`)**：細緻優雅的淺灰微線 `rgba(15, 23, 42, 0.08)`。
*   **學術主色調 (`--accent-indigo`)**：深邃的學術海軍藍 `#1e40af` (用於主要標題、重點強調)。
*   **學術二級輔助色**：
    *   📘 產業與國際：學術深紫 `#6d28d9` (`--accent-purple`)
    *   📗 課程與技術：森林深綠 `#047857` (`--accent-emerald`)
    *   📙 政策與法令：極致青藍 `#0369a1` (`--accent-cyan`)
    *   📔 警告與警訊：深琥珀金 `#b45309` (`--accent-amber`) / 經典深紅 `#be123c` (`--accent-rose`)

### 2. 字體與黃金比例大小 (Supreme Typography - Scaled +15%)
為保證教室後排學生的閱讀舒適度，所有字體必須等比放大 15%：
*   **簡報大標題 (`.slide-title`)**：大字重 `800`，字體大小 `2.64rem`，使用深色至海軍藍漸層。
*   **小標題與章節 Tag (`.chapter-tag`)**：大小 `1.09rem`，大字重 `700`，加寬間距。
*   **正文描述與清單 (`ul.point-list li`)**：字體大小 `1.44rem`，行距 `1.6`。
*   **卡片內文與表格單元格 (`td`)**：字體大小 `1.32rem`，行距 `1.5`。
*   **學術大引言 (`.quote-text`)**：字體大小 `1.67rem`，傾斜（Italic）呈現。

### 3. 字體堆疊與 Emoji 彩色保障 (.color-emoji)
全網頁必須啟用無影陰 (No Text-Shadow) 以免強光下字體邊緣模糊，並對 Emoji 進行彩色保護：
```css
body {
    font-family: 'Outfit', 'Noto Sans TC', 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', 'Segoe UI Symbol', sans-serif;
    -webkit-font-smoothing: antialiased;
}

/* 彩色 Emoji 保障樣式 */
.color-emoji {
    -webkit-text-fill-color: initial !important;
    text-fill-color: initial !important;
    background: none !important;
    -webkit-background-clip: initial !important;
    background-clip: initial !important;
    display: inline-block;
    font-family: 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', 'Segoe UI Symbol', sans-serif !important;
    vertical-align: middle;
}
```

---

## 🗂️ 二、 雙層智能導航技術標準 (Navigation Architecture)

簡報必須採用「一級章節跨頁切換」與「二級節 Pills 動態生成導航」的雙層控制。

```
[頂部一級導航] 📕 第一章 | 📙 第二章 | 📘 第三章 (跨 HTML 切換)
    ↓
[二級 Pills 導航] (在 JS 中依據目前 Slide Index 與 Section 範圍動態繪製)
 ➔ [1 封面] [2 師培交會點] [3 核心地圖] (點擊一鍵直達特定 Slide)
```

### 1. 二級導航動態生成演算法 (JS)
在簡報腳本中，必須定義 `sections` 數組對應頁碼範圍，並在每次切換投影片時，由 `updateSubNav()` 動態繪製與目前 active section 相對應的頁碼 Pills：
```javascript
const sections = [
    { label: "📌 導言與背景", start: 0, end: 4 },
    { label: "📊 第一節：需求分析", start: 5, end: 13 },
    { label: "⚙️ 第二節：資源發展", start: 14, end: 24 }
];

const slideShortTitles = [
    "封面", "學科導論", "章節地圖", "歷史沿革", "全球衝擊",
    "政策架構", "三大癥結", "實務分析", "合作機制",
    "發展戰略", "精準健康", "人資佈局"
];

function updateSubNav() {
    if (!subNavContainer) return;
    subNavContainer.innerHTML = '';
    
    const currentSection = sections.find(sec => currentSlideIdx >= sec.start && currentSlideIdx <= sec.end);
    if (!currentSection) return;
    
    for (let i = currentSection.start; i <= currentSection.end; i++) {
        const title = slideShortTitles[i] || `頁 ${i + 1}`;
        const pill = document.createElement('button');
        pill.className = 'sub-nav-pill' + (i === currentSlideIdx ? ' active' : '');
        pill.innerHTML = `<span style="font-size: 0.8rem; opacity: 0.8; margin-right: 4px;">${i + 1}</span>${title}`;
        
        // 滑鼠懸停顯示完整標題
        if (slides && slides[i]) {
            const slide = slides[i];
            const fullTitleEl = slide.querySelector('.slide-title') || slide.querySelector('.cover-title');
            if (fullTitleEl) pill.title = fullTitleEl.textContent.trim();
        }
        
        pill.addEventListener('click', () => {
            currentSlideIdx = i;
            updateSlideView();
        });
        
        subNavContainer.appendChild(pill);
    }
}
```

---

## 🛡️ 三、 防禦性編程與快取清除標準 (Defensive & Robust System)

為防堵簡報在大規模 Rename、載入延遲 or 瀏覽器快取時癱瘓連結，必須強制執行以下防禦規範：

### 1. 100% 軟守衛防護 (Null Pointer Protection)
在 JavaScript 中，**絕對不允許**在未經檢查的情況下直接對 DOM 查詢結果進行操作。所有操作必須套用 defensive 檢查：
```javascript
// ➔ 錯誤示範 (極易因某頁面缺少該元素而癱瘓整頁 JS)
document.querySelector('.section-nav-btn[data-target-slide="0"]').classList.add('active');

// ➔ 正確防禦示範 (100% 安全)
const targetBtn = document.querySelector(`.section-nav-btn[data-target-slide="${targetVal}"]`);
if (targetBtn) {
    targetBtn.classList.add('active');
}
```

### 2. 全域異常沙盒封裝 (Safe Sandbox IIFE)
將所有 Slide Deck 初始化與事件監聽程式碼封裝在自執行函數（IIFE）與 `try...catch` 中，確保就算發生非預期的異常，瀏覽器也不會阻斷預設的 `<a>` 標籤跨網頁導航事件：
```javascript
(function() {
    try {
        // 初始化與事件監聽
        updateSlideView();
    } catch (criticalErr) {
        console.error("Defensive slide init encountered an error:", criticalErr);
    }
})();
```

### 3. 快取自適應刷新 (Cache Busting)
所有 HTML 檔案在引入共用 CSS 與特定 JS 時，**必須手動加入版本控制 query string**，強制瀏覽器即刻更新，絕不執行舊版快取快照：
```html
<!-- 頂部 CSS 快取清除 -->
<link rel="stylesheet" href="style.css?v=1.0.2">

<!-- 底部 JS 快取清除 -->
<script src="script_ch3.js?v=1.0.2"></script>
```

---

## 📝 四、 格式合規與數據即時補強流程 (Content & Formatting Compliance)

### 1. 0 殘留 Markdown 星號 `**` (100% Asterisks Clean)
在 HTML 玻片中，**嚴禁**使用 markdown 的 `**` 語法來進行重點標註。所有重點必須採用以下雙軌螢光高亮標記：
*   **核心重點 / 專有名詞強調 (`.highlight-yellow`)**：黃色螢光筆感高亮。
    ```html
    <strong class="highlight-yellow">務實致用</strong>
    ```
*   **最新數據 / 課外補強 / 警訊提醒 (`.highlight-red-bg`)**：微淡紅底、紅字、虛線邊框。
    ```html
    <strong class="highlight-red-bg">114學年度统測人數僅剩 66,311 人</strong>
    ```

### 2. 師培實務導向與資料即時更新原則 (Pedagogical & Data Updates)
簡報開發並非照本宣科，必須進行以下雙重增值：
*   **體育師培專題融合 (NTSU Sports Pedagogy)**：每張簡報必須設計與體育班、基層運動教練、銀髮健康休閒、可穿戴式運動科技以及清寒運動選手輔導專題對接的教學實務案例，讓體育學子深刻共鳴。
*   **即時大數據與法規檢索 (Real-time Fact-Checking)**：如果課本數據過時，必須上網檢索教育部與勞動部最新統計（如退場私校名單、統測報考人數、高中職分流最新佔比、發證最新里程碑），並以 **紅色網底高亮 (`.highlight-red-bg`)** 清楚標示出更新時間與修正數據。

---

## 🛠️ 五、 開發與裝配標準工作流 (Standard Workflow)

當開始新科目簡報開發時，請嚴格遵循以下五大裝配步驟：

```
Step 1: 規劃核心地圖 ➔ Step 2: 部署 style.css?v=X.X.X ➔ Step 3: 建置 33 頁 HTML 玻片 (嵌入彩色Emoji與高亮)
                                                                           ↓
Step 5: 部署發布與 cache-busting 測試 🠴 Step 4: 編寫對應的 defensive script_chX.js?v=X.X.X
```

1.  **結構規劃**：將該科目 textbook 單元分解為 **5 個一級章節**，每章精準規劃為 **33 頁投影片（合計 165 頁）**，對應二級導航的大節。
2.  **基石部署**：以本文檔定義之 CSS 設計系統為核心，在 `/presentation` 目錄部署 `style.css`，並在頂部加入快取清除參數。
3.  **HTML 骨架裝配**：建立 HTML 簡報玻片，全數將 `**` 剔除，重點以雙軌高亮包裹，Emoji 全數以 `<span class="color-emoji">` 包裹。
4.  **JS 邏輯注入**：基於防禦性編程規範，建立專用的 `script_chX.js`，部署動態 Pills 生成與互動元件按鈕監聽（利用 `try...catch` 進行 IIFE 沙盒防禦）。
5.  **全局驗證**：運行自動化檢測腳本，確保留有 0 星號、100% 標籤閉合、Switcher 點擊無阻擋，發布並開啟教學！
