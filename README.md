# 周聿朗 (Yu-Lang Chou) — Personal Portfolio & Research Site

朝陽科技大學資訊管理研究所碩士生，專注於 **LLM 可靠度控制**、**可驗證 RAG（Retrieval-Augmented Generation）** 與 **FinTech AI 系統開發**。本專案為純靜態、零框架的繁體中文／英文雙語個人履歷與研究展示網站，部署於 GitHub Pages。

- **線上網站**：[https://cyl121.github.io/personal-website/](https://cyl121.github.io/personal-website/)
- **精選代表作**：[esg-financial-rag（ESG 與財報可驗證問答系統）](https://github.com/cyl121/esg-financial-rag)

---

## 設計理念與核心特色

- **Apple.com Pro × WWDC Liquid Glass 設計系統**：零外部框架，採用 `980px` 旗艦展示舞台、置頂滿版 `52px` 毛玻璃 LocalNav（整合 Apple 藍 `#0071E3` 履歷 PDF 按鈕）、居中雙色階大標、24px 大圓角厚液態玻璃 Bento Grid、捲動進場揭露（Scroll Reveal）、游標動態鏡面微反光與蘋果彈簧滑動分段控制器。
- **零閃白深／淺雙模式**：預設採用 `#000000` 純黑深色舞台與午夜藍銀棚拍背光（支援切換至 `#F5F5F7` 珍珠淺色模式），於各頁 `<head>` 內同步讀取 `localStorage` 主題偏好，避免換頁瞬間閃白。
- **中／英雙語同頁即時切換**：`zh/` 與 `en/` 四大頁面提供一對一無縫跳轉（例如 `zh/resume.html` ↔ `en/resume.html`），並配置對應的 SEO `hreflang` 標記。
- **互動式可驗證 RAG 查核預覽器**：於作品集分頁（`projects.html`）以原生 JavaScript 打造互動式管線追蹤預覽器，可切換檢視 `BM25 + Gemini Embedding` 混合檢索（RRF）、`Gemini Flash` 結構化引文輸出與無佐證情境防幻覺拒答軌跡。
- **研究數據單色視覺化、一頁式 PDF 與克制微互動**：履歷頁內建碩士研究 RCPS 風險控制實驗對照條（`1,792 題` 繁中 ESG 基準保留測試集達成 `65.6%` 作答率、`1.04%` 錯誤率與 `98.4%` 精確率，對比同模型自我檢查基線 `0.0%` 覆蓋率），並支援專屬 `@media print` 一頁式 A4 黑白列印排版與靜態 PDF（`zh/resume.pdf`、`en/resume.pdf`）；全站支援相容 `prefers-reduced-motion` 的 Staggered Blur-Fade 進場淡入與閱讀聚光燈 Hover，首頁與聯絡頁亦提供一鍵複製 Email 功能。

---

## 專案目錄結構

```text
personal-website/
├── index.html          # 根目錄入口，直接導向 zh/index.html
├── style.css           # 共用 Apple Liquid Glass 光學設計系統（深／淺色、微互動、@media print）
├── glass.js            # 游標鏡面微反光（Specular Glint）與蘋果滑動分段控制器腳本
├── README.md           # 專案說明文件
├── zh/                 # 繁體中文版頁面
│   ├── index.html      # 個人定位、實習狀態、Email 與精選研究／代表作索引
│   ├── resume.html     # 碩士研究方向（含實驗對照條）、學歷、經歷與技術專長
│   ├── resume.pdf      # 一頁式 A4 中文履歷 PDF
│   ├── projects.html   # esg-financial-rag 互動查核預覽器與三段式工程拆解
│   └── contact.html    # 實習狀態、一鍵複製 Email 與聯絡名錄
└── en/                 # English pages (1-to-1 bilingual mirror)
    ├── index.html
    ├── resume.html
    ├── resume.pdf      # One-page A4 English resume PDF
    ├── projects.html
    └── contact.html
```

---

## 技術棧與本地預覽

- **技術棧**：HTML5、CSS3（CSS Custom Properties、Flexbox / Grid）、Vanilla JavaScript、GitHub Pages。
- **零建置依賴**：無需安裝套件或編譯步驟。

若要於本機預覽，可直接以瀏覽器開啟 `index.html`，或於專案根目錄啟動輕量靜態伺服器：

```bash
python -m http.server 8000
```

啟動後開啟 `http://localhost:8000/` 即可瀏覽；推送至 GitHub 主分支後由 GitHub Pages 自動發佈。

---

## 聯絡與連結

- **GitHub**：[https://github.com/cyl121](https://github.com/cyl121)
- **Email**：`cyl.0121haha@gmail.com`
