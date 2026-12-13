# 數簿仔 HKBookJai｜香港免費理財 ＆ 生活工具箱

零伺服器成本、100% 瀏覽器本地運算、專為繁體中文及香港搜尋需求而設嘅免費小工具站群架構。

## 已上線工具

1. **🎯 無痛存錢 ＆ 目標倒數計算機**（`/`）
   - 支援 HK$ / NT$ / US$、按月複息、無痛省錢加速、一鍵複製分享
   - 支援由其他工具透過 URL 參數（`?goal=...&target=...&currency=HKD`）直接匯入目標
2. **🏠 香港買樓全成本計算器**（`/hk-buy-home/`）
   - 內置 2026 年 2 月 26 日生效之最新住宅從價印花稅（400 萬或以下 $100、1 億以上最高 6.5%）
   - 涵蓋 HKMA 70% 基本按揭與 HKMC 9 成按保上限提示、按揭保費加借選項、50% DSR 最低月入要求、佣金／律師費／裝修全明細
   - 計完入場現金後可一鍵跳轉返「存錢目標倒數」計算儲首期達標日
3. **💼 香港強積金（MPF）＆ TVC 扣稅計算器**（`/hk-mpf/`）
   - 支援月薪僱員與自僱人士，自動套用 $7,100–$30,000 有關入息上下限計算強制性供款與實收月薪
   - 內置 2026/27 課稅年度最新基本免稅額（$145,000／已婚 $290,000）精準估算 TVC 慳稅額及即時稅務回報率
   - 提供 65 歲退休強積金複息滾存預測，並可一鍵將 TVC 目標帶入「存錢目標倒數」
4. **💵 香港人工、加班費（OT）及薪俸稅計算器**（`/hk-salary/`）
   - 支援有薪 OT（1.0x–2.0x）與無薪 OT（0x），自動對比標準合約時薪與稅後真實時薪
   - 內置 2026/27 課稅年度最新免稅額（$145,000／已婚 $290,000）及快速免稅額按鈕（子女、父母、TVC、租金／供樓利息）
   - 計算每月建議預留交稅儲備，並可一鍵帶入「存錢目標倒數」儲起交稅基金
5. **✈️ 免下載旅行 AA 分帳小工具**（`/trip-split/`）
   - 免裝 App、免登入，`localStorage` 自動儲帳；支援 JPY / TWD / KRW / THB / EUR / USD / HKD 多幣種自動換算港幣
   - 支援自訂匯率、部分旅伴攤分、最簡轉帳路徑算法，並可一鍵複製清數方案貼入 WhatsApp 群組
6. **🛍️ 香港網店／IG Shop 利潤與定價計算器**（`/shop-profit/`）
   - 內置 FPS / PayMe / Stripe / PayPal / HKTVmall 常見收款及平台費率預設
   - 一秒計出每單淨利、淨利率、保本 ROAS、每月損益平衡銷量及目標 30% 淨利率建議售價

## 站群架構

```text
saved-today/
├── assets/
│   ├── site.css            # 全站共用設計系統（導航、卡片、表單、FAQ、Footer）
│   ├── tools-registry.js   # 工具中央註冊表（所有工具名稱、路徑、狀態、描述）
│   └── site-shell.js       # 自動渲染頂部導航、工具目錄內鏈與頁尾
├── index.html              # 主頁（存錢目標倒數 ＋ 工具箱總入口）
├── hk-buy-home/
│   └── index.html          # 香港買樓全成本計算器（獨立 SEO 頁）
├── hk-mpf/
│   └── index.html          # 香港強積金 ＆ TVC 扣稅計算器（獨立 SEO 頁）
├── hk-salary/
│   └── index.html          # 香港人工、加班費及薪俸稅計算器（獨立 SEO 頁）
├── trip-split/
│   └── index.html          # 免下載旅行 AA 分帳小工具（獨立 SEO 頁）
├── shop-profit/
│   └── index.html          # 香港網店／IG Shop 利潤與定價計算器（獨立 SEO 頁）
├── sitemap.xml             # SEO Sitemap（提交 Google Search Console 用）
└── README.md
```

## 3 步快速新增下一個工具（SOP）

1. **新增資料夾與頁面**：建立 `<tool-slug>/index.html`（例如 `hk-mpf/index.html`），引入 `../assets/site.css`、`../assets/tools-registry.js` 及 `../assets/site-shell.js`，並喺 `<body>` 加上 `data-tool-id="<tool-slug>" data-root="../"`。
2. **更新中央註冊表**：喺 `assets/tools-registry.js` 將對應工具嘅 `status` 由 `'planned'` 改為 `'live'`（或新增一筆），全站頂部導航列同底部「免費工具箱」卡片會自動同步更新。
3. **更新 Sitemap**：喺 `sitemap.xml` 加入新工具網址並推送至 GitHub。
