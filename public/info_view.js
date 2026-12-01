/* CivicLedger v2.2 — Legal, Open Data Attribution, Contact & Takedown Page */
(() => {
  "use strict";

  const REPO_URL = "https://github.com/8ki29/tw-civic-ledger";
  // 請替換成你想對外公開的專案專用聯絡信箱（例如透過 Cloudflare Email Routing 建立的轉寄信箱）
  const CONTACT_EMAIL = "contact@8ki29.jp";

  const SOURCES_LIST = [
    {
      org_zh: "環境部 環境資料開放平臺（大氣環境司）",
      org_en: "Ministry of Environment (MOENV) Open Data Platform",
      dataset_zh: "空氣品質指標（AQI / PM2.5，資料集 AQX_P_432）",
      dataset_en: "Air Quality Index (AQI / PM2.5, Dataset AQX_P_432)",
      license: "政府資料開放授權條款-第1版 (OGDL 1.0)",
      url: "https://data.moenv.gov.tw/dataset/detail/aqx_p_432",
    },
    {
      org_zh: "內政部國土管理署 不動產資訊平台",
      org_en: "Ministry of the Interior (MOI) Real Estate Info Platform",
      dataset_zh: "全國及六都社會住宅興辦進度統計",
      dataset_en: "National & 6-City Social Housing Progress Statistics",
      license: "政府資料開放授權條款-第1版 (OGDL 1.0)",
      url: "https://pip.moi.gov.tw/Publicize/Info/B5010?mode=7",
    },
    {
      org_zh: "中央選舉委員會（CEC）",
      org_en: "Central Election Commission (CEC)",
      dataset_zh: "直轄市長選舉公報與政見原文 PDF",
      dataset_en: "Mayoral Election Bulletins & Original Pledges (PDF)",
      license: "政府公開資訊",
      url: "https://bulletin.cec.gov.tw/",
    },
    {
      org_zh: "審計部（National Audit Office）",
      org_en: "National Audit Office (NAO)",
      dataset_zh: "各直轄市地方總決算審核報告",
      dataset_en: "Municipal Annual Final Account Audit Reports",
      license: "政府公開資訊",
      url: "https://auditreport.audit.gov.tw/",
    },
    {
      org_zh: "臺北市政府交通局 / 臺中市政府交通局",
      org_en: "Taipei DOT & Taichung DOT Open Data",
      dataset_zh: "YouBike 2.0 及電輔車 2.0E 即時站點與可借車數 API",
      dataset_en: "YouBike 2.0 & 2.0E Real-Time Station Availability APIs",
      license: "政府資料開放授權條款-第1版 (OGDL 1.0)",
      url: "https://data.gov.tw/",
    },
    {
      org_zh: "公共工程委員會 政府電子採購網",
      org_en: "PCC Government e-Procurement System",
      dataset_zh: "重大公共建設標案與決標紀錄",
      dataset_en: "Major Public Infrastructure Tenders & Awards",
      license: "政府公開資訊",
      url: "https://web.pcc.gov.tw/",
    },
    {
      org_zh: "中央通訊社（CNA）、台灣事實查核中心（TFC）、OURs 都市改革組織",
      org_en: "Central News Agency (CNA), Taiwan FactCheck Center (TFC), OURs",
      dataset_zh: "新聞脈絡 RSS、事實查核報告與民間社宅評比（僅供脈絡參考，不計入量化分數）",
      dataset_en: "News RSS context, fact-checks & NGO housing audits (context only, unscored)",
      license: "各原著作權人所有（僅引用標題連結與客觀摘要）",
      url: "https://www.cna.com.tw/",
    },
  ];

  const COPY = {
    zh: {
      backBtn: "← 返回全臺 2.5D 地圖",
      title: "關於本站、資料授權與聯絡管道",
      subtitle: "透明開源、無黨派立場、公開查證來源——以及清晰的錯誤更正與法務下架窗口。",
      secLegalTitle: "⚖️ 獨立立場與法律免責聲明",
      legalPoints: [
        "<strong>非政府、無黨派公民科技專案：</strong>政見對帳單（CivicLedger）為獨立開發之非營利開源公民工具，與任何政府機關、政黨、候選人或商業團體均無隸屬、授權或合作關係。",
        "<strong>資料正確性與時差說明：</strong>本站所有指標、預算執行率與進度條皆整理自公開政府資訊與媒體報導，並附原始連結供自行核對。各政府 API 與決算資料可能存在更新時差，任何決策請以各機關原始公告為準。",
        "<strong>不作價值定論（Show Receipts, Let Citizens Think）：</strong>爭議與正反觀點區僅彙整雙方公開說法與法源權責，不代表本站對任何人物或政策下達對錯定論。",
        "<strong>隱私與純靜態資安架構：</strong>本站採純靜態前端託管於 Cloudflare Pages，不設會員系統、不寫入追蹤型 Cookie，亦不蒐集訪客個人資料。",
      ],
      secCreditTitle: "📡 開放資料致謝與授權標示（OGDL 1.0）",
      creditIntro:
        "誠摯感謝臺灣各級政府機關與公民團體持續釋出高品質開放資料。本站所引用之政府開放資料（含透過環境部開放資料 API 取得之即時空氣品質指標）皆依《政府資料開放授權條款-第1版》使用並標示來源；各資料提供機關對本站之二次整理、視覺化與計算方式不負連帶責任。",
      cols: ["資料提供機關 / 組織", "使用資料集與用途", "授權方式", "來源"],
      secContactTitle: "✉️ 聯絡我們：資料勘誤、功能建議與法務下架申請",
      contactIntro:
        "發現數據落差、想補充某縣市的 2022/2026 政見來源、對網站有新功能建議，或您認為站上任何內容涉及著作權、不實記載或其他法律權益問題，歡迎透過以下管道聯繫。經核實之勘誤與合理下架請求將於 72 小時內處理並於公開 Git 紀錄留存修訂軌跡。",
      cardSuggestTitle: "📝 資料勘誤・政見補充・功能建議",
      cardSuggestDesc:
        "歡迎附上官方 .gov.tw 連結或公報頁碼，透過公開 GitHub Issue 提交建議，讓每次修改都可公開稽核。",
      cardSuggestBtn: "前往 GitHub 提交建議 / 勘誤 ↗",
      cardTakedownTitle: "🛡️ 著作權・法務通知・內容下架申請",
      cardTakedownDesc:
        "若您為著作權人、機關代表或當事人，認為特定連結、摘要或描述有侵權或法律疑慮，請註明卡片編號（如 TXG-08）、具體原因與佐證文件聯繫我們優先處理。",
      cardTakedownIssueBtn: "提交法務／下架通知表單（GitHub）↗",
      cardEmailBtn: `寄信至法務／聯絡信箱（${CONTACT_EMAIL}）`,
      repoLinkText: "檢視本站完整公開原始碼與歷史資料修訂紀錄（GitHub）↗",
    },
    en: {
      backBtn: "← Back to 2.5D Taiwan Map",
      title: "About, Open Data Attribution & Contact",
      subtitle: "Independent, non-partisan civic tech with verifiable receipts, clear licensing, and a takedown/suggestion channel.",
      secLegalTitle: "⚖️ Independence & Legal Disclaimer",
      legalPoints: [
        "<strong>Independent & Non-Partisan:</strong> CivicLedger is an independent, open-source civic-tech project with zero affiliation, endorsement, or sponsorship from any government agency, political party, or candidate.",
        "<strong>Data Accuracy & Timing:</strong> Metrics, budget rates, and progress bars are compiled from public records and open APIs with direct source links. Official government publications always take precedence in case of update lag.",
        "<strong>No Partisan Verdicts:</strong> Controversy and Pro/Con sections present public positions and legal jurisdictions side by side without declaring political right or wrong.",
        "<strong>Privacy-First Static Architecture:</strong> Hosted as a pure static site on Cloudflare Pages with zero user accounts, zero tracking cookies, and zero personal data collection.",
      ],
      secCreditTitle: "📡 Open Data Attribution & Acknowledgments (OGDL 1.0)",
      creditIntro:
        "We gratefully acknowledge Taiwan's public agencies and civic organizations for publishing open data. Government open datasets (including real-time air quality data retrieved via the Ministry of Environment Open Data API) are used under Taiwan's Open Government Data License v1.0. Source agencies do not endorse and bear no responsibility for our secondary presentation.",
      cols: ["Provider / Organization", "Dataset & Usage", "License", "Link"],
      secContactTitle: "✉️ Contact: Suggestions, Corrections & Legal Takedown",
      contactIntro:
        "Spotted an outdated number, want to suggest a feature or missing pledge, or need to submit a copyright/legal takedown notice? Reach out below. Verified corrections and valid legal/takedown requests are processed within 72 hours with transparent Git revision logs.",
      cardSuggestTitle: "📝 Data Corrections & Feature Suggestions",
      cardSuggestDesc:
        "Submit suggestions or official .gov.tw citations via public GitHub Issues so every edit remains openly auditable.",
      cardSuggestBtn: "Open Suggestion / Correction Issue ↗",
      cardTakedownTitle: "🛡️ Legal Notice & Content Takedown Request",
      cardTakedownDesc:
        "For copyright, defamation, or legal concerns, please include the card ID (e.g., TXG-08), specific URL/text in question, and supporting details for priority review.",
      cardTakedownIssueBtn: "Submit Legal / Takedown Notice (GitHub) ↗",
      cardEmailBtn: `Email Legal & Contact Desk (${CONTACT_EMAIL})`,
      repoLinkText: "Inspect Full Source Code & Public Audit History on GitHub ↗",
    },
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render({ container, lang, onBack }) {
    const c = COPY[lang] || COPY.zh;

    const suggestUrl =
      `${REPO_URL}/issues/new?title=` +
      encodeURIComponent(lang === "zh" ? "[勘誤/建議] " : "[Suggestion/Correction] ") +
      `&body=` +
      encodeURIComponent(
        lang === "zh"
          ? "### 涉及縣市或卡片編號（例如 TXG-08，可選）\n\n### 建議或勘誤內容\n\n### 官方佐證連結（.gov.tw 優先）\n"
          : "### City / Card ID (e.g. TXG-08, optional)\n\n### Details\n\n### Official Proof Link (.gov.tw preferred)\n"
      );

    const takedownUrl =
      `${REPO_URL}/issues/new?title=` +
      encodeURIComponent(lang === "zh" ? "[法務/下架通知] " : "[Legal/Takedown Notice] ") +
      `&body=` +
      encodeURIComponent(
        lang === "zh"
          ? "### 涉及頁面或卡片編號\n\n### 請求事項（更正 / 移除 / 著作權主張）\n\n### 聯絡方式與佐證說明\n"
          : "### Page or Card ID\n\n### Requested Action (Correction / Removal / Copyright)\n\n### Contact & Supporting Basis\n"
      );

    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}?subject=` +
      encodeURIComponent("[CivicLedger] Legal / Takedown / Inquiry");

    const rowsHtml = SOURCES_LIST.map((s) => {
      const org = lang === "zh" ? s.org_zh : s.org_en;
      const ds = lang === "zh" ? s.dataset_zh : s.dataset_en;
      return `
        <tr>
          <td><strong>${esc(org)}</strong></td>
          <td class="muted-text">${esc(ds)}</td>
          <td class="mono-muted">${esc(s.license)}</td>
          <td style="white-space:nowrap;">
            <a class="src-chip src-central_audit" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
          </td>
        </tr>
      `;
    }).join("");

    const theadHtml = c.cols.map((col) => `<th>${esc(col)}</th>`).join("");
    const legalListHtml = c.legalPoints.map((p) => `<li>${p}</li>`).join("");

    container.innerHTML = `
      <div class="info-top-bar">
        <button type="button" class="ctrl-btn" data-info-back="1">${esc(c.backBtn)}</button>
      </div>

      <div class="info-hero">
        <h2>${esc(c.title)}</h2>
        <p class="muted-text">${esc(c.subtitle)}</p>
      </div>

      <section class="info-card">
        <h3>${esc(c.secLegalTitle)}</h3>
        <ul class="info-list">${legalListHtml}</ul>
      </section>

      <section class="info-card">
        <h3>${esc(c.secCreditTitle)}</h3>
        <p class="muted-text" style="margin-bottom:12px;">${esc(c.creditIntro)}</p>
        <div class="housing-history-wrap">
          <table class="data-table">
            <thead><tr>${theadHtml}</tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="info-card" id="info-contact-anchor">
        <h3>${esc(c.secContactTitle)}</h3>
        <p class="muted-text" style="margin-bottom:14px;">${esc(c.contactIntro)}</p>
        <div class="info-contact-grid">
          <div class="contact-box">
            <h4>${esc(c.cardSuggestTitle)}</h4>
            <p class="muted-text">${esc(c.cardSuggestDesc)}</p>
            <div class="contact-actions">
              <a class="primary-btn link-btn" href="${esc(suggestUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.cardSuggestBtn)}</a>
            </div>
          </div>

          <div class="contact-box takedown">
            <h4>${esc(c.cardTakedownTitle)}</h4>
            <p class="muted-text">${esc(c.cardTakedownDesc)}</p>
            <div class="contact-actions">
              <a class="ctrl-btn link-btn" href="${esc(takedownUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.cardTakedownIssueBtn)}</a>
              <a class="ctrl-btn link-btn" href="${esc(mailtoUrl)}">${esc(c.cardEmailBtn)}</a>
            </div>
          </div>
        </div>
        <div style="margin-top:14px;">
          <a class="src-chip src-ngo_media" href="${esc(REPO_URL)}" target="_blank" rel="noopener noreferrer">${esc(c.repoLinkText)}</a>
        </div>
      </section>
    `;

    container.querySelector("[data-info-back]")?.addEventListener("click", onBack);
  }

  window.CivicInfoView = { render };
})();