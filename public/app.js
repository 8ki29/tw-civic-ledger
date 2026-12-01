/* CivicLedger v2.2 — Zero-CDN Vanilla JS Controller (Lazy-Loaded Per-City JSON) */
(() => {
  "use strict";

  const YOUBIKE_API =
    "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json";

  const I18N = {
    zh: {
      brandTitle: "政見對帳單 CivicLedger",
      brandSubtitle: "看證據，讓民眾自己判斷 · 臺灣六都施政與預算公開對帳",
      searchPlaceholder: "搜尋政見、鮮奶、砍樹、社宅...",
      btnModal: "📡 爬蟲架構 & 即時測試",
      btnLang: "EN",
      mapTab: "全臺地圖",
      mapSub: "2.5D 縣市選擇",
      compareTab: "六都比較",
      compareSub: "社宅排行對帳",
      loading: "正在讀取公開對帳資料...",
      loadError:
        "讀取 data/*.json 失敗。請確認是透過本機伺服器（如 python3 -m http.server）開啟，而非直接雙擊 file://。",
      subTabs: {
        term1: "2022–2026 任期總結",
        term2: "2026–2030 新任即時",
        bonus: "政見外成果",
        controversies: "爭議與權責釐清",
      },
      toggleBonus: "同時顯示政見外成果（如生生喝鮮奶）",
      toggleDirectional: "顯示方向性願景",
      categoryHint: "依施政領域篩選（點擊即可切換）",
      heroScoreLabel: "可量化平均進度",
      heroScoreSub: (n) => `共 ${n} 項可量化政見（不含方向性願景）`,
      heroFiscalLabel: "財政與施政焦點",
      heroReceiptLabel: "公開查證覆蓋率",
      heroReceiptSub: (n) => `100% 附來源 · 共 ${n} 個可點擊查證連結`,
      term1Label: "2022–26 考核",
      term2Label: "2026–30 新任",
      inaugNote: "新任期自 2026/12/25 就職起算",
      flipTag: "輪替",
      legendHtml:
        '<strong>來源可信度分層：</strong>' +
        '<span class="src-chip src-central_audit">Tier 1A 中央／獨立審計 .gov.tw（驅動計分）</span>' +
        '<span class="src-chip src-municipal_gov">Tier 1B 地方市府公開資料（市府自報）</span>' +
        '<span class="src-chip src-factcheck">TFC 事實查核</span>' +
        '<span class="src-chip src-ngo_media">CNA 新聞脈絡</span>' +
        '<span class="src-chip src-ngo_media is-ngo">NGO 民間評比（附立場提醒・不計分）</span>',
      stageLabels: {
        done: "100% 完成",
        active: "推進／施工中",
        budgeted: "25% 預算啟動",
        day0: "0% Day 0 待啟動",
      },
      quantBadge: "可量化計分",
      dirBadge: "方向性／不計分",
      carryBadge: "跨屆延續",
      bonusBadge: "政見外成果",
      latestUpdateTag: "最新進展",
      latestUpdateLink: "查證最新狀態 ↗",
      budgetNA: "預算 N/A",
      budgetEst: "編列／預估預算",
      budgetAct: "實際執行／決算",
      budgetExec: "預算執行率",
      execTags: {
        low: "執行率偏低",
        mid: "執行推進中",
        good: "執行良好",
        warn: "小幅超支／追加",
        over: "顯著超支",
      },
      relayTitle: "🔄 跨屆接力軸（點擊各任期可查證來源，公平呈現歷任分工）",
      relayCurrentSuffix: "[本屆考核]",
      expandOpen: "展開原文與正反觀點 ▾",
      expandClose: "收合明細 ▴",
      excerptLabel: "選舉公報／政策摘要",
      proLabel: "支持／市府主張",
      conLabel: "質疑／在野或審計觀點",
      housingHistLabel: "歷任市長社宅拆解（開工 vs 完工 vs 留給下任儲備）",
      housingCols: ["歷任市長", "任期", "任內動工（年均）", "任內完工", "移交下任案源", "備註"],
      noResults: "目前篩選條件下沒有符合的項目。",
      crossTabHint: "在其他分頁找到相符資料，點此快速切換：",
      convJurisdiction: "⚖️ 法源與權責歸屬（客觀事實）",
      convCity: "🏛️ 市府／當事方說法",
      convCritic: "🔍 議員／民團／審計質疑",
      convNeutralFoot: "本區不對爭議下「對或錯」定論，完整呈現權責與雙方來源供市民自行判斷。",
      compareTitle: "六都社宅對帳排行（2022–2026）",
      compareSubtitle:
        "拆開「地方自辦」與「中央住都中心」實績，避免帳面總量掩蓋真實貢獻與下屆案源斷層。",
      compareMetrics: {
        local_net: "地方自建淨增量（最能看出市長實績）",
        headline_pct: "帳面總量達成率 (%)",
        local_pipeline: "留給下屆地方規劃儲備",
      },
      whyNegativeHtml:
        '<strong>❓ 為什麼會出現「負成長」（例如台北中央 -3,706、高雄地方 -45）？</strong><br />' +
        "沒有任何市政府「拆掉蓋好的社宅」！內政部社宅總量將「規劃中」納入統計；當原本列於規劃階段的基地因土地可行性或中央目標下修而<b>撤案或縮減戶數</b>時，帳面淨變動就會呈現負數。" +
        '<div class="why-links">' +
        '<a class="src-chip src-central_audit" href="https://pip.moi.gov.tw/Publicize/Info/B5010?mode=7" target="_blank" rel="noopener noreferrer">內政部原始報表 ↗</a>' +
        '<a class="src-chip src-ngo_media is-ngo" href="https://ours.org.tw/2026/10/19/2022-2026-social-housing-mayors-performance/" target="_blank" rel="noopener noreferrer">OURs 六都對帳分析 ↗</a>' +
        "</div>",
      compareCols: [
        "城市／2022–26 市長",
        "帳面總量 / 目標",
        "達成率",
        "地方淨增",
        "中央淨增",
        "2026/09 地方儲備",
        "原因摘要",
        "查證文件",
      ],
      units: "戶",
      modalHeading: "Push-Only 爬蟲架構與即時資料驗證",
      mtabArch: "🔒 資安與拆檔架構",
      mtabLive: "📡 即時 API 抓取測試",
      archIntro:
        "本站採用單向推送（Push-Only）靜態架構：Linux 主機不開對外 Port，爬蟲先寫入私有 SQLite 資料庫保留歷史紀錄，再匯出純靜態 JSON 推上 Cloudflare Pages。",
      liveIntro:
        "可直接向臺北市交通局 YouBike 2.0 官方開放資料端點發起即時請求，驗證並更新臺北「YouBike 前 30 分鐘免費」卡片上的即時站數。",
      btnFetchYoubike: "🚲 即時抓取臺北 YouBike 2.0 開放資料",
      youbikeFetching: "正在向臺北市交通局開放資料端點請求最新 JSON...",
      youbikeUpdated: "即時驗證成功！已同步更新臺北市 TPE-06 卡片。",
      footerLeft: "政見對帳單 CivicLedger v2.2 · 純靜態 JSON 開源公民對帳工具",
      ngoTooltip: "民間倡議團體資料（可能帶倡議立場，僅供脈絡參考，不影響量化分數）",
      municipalPrefix: "[市府] ",
      footerAttrib: "Open data attributed under Taiwan OGDL 1.0 (MOENV, MOI, CEC, NAO & Municipal DOTs). Source agencies bear no liability for this site.",
      footerLegalBtn: "⚖️ Legal & Open Data",
      footerContactBtn: "✉️ Contact / Takedown / Suggest",
    },
    en: {
      brandTitle: "CivicLedger",
      brandSubtitle: "Show Receipts, Let Citizens Think · Taiwan 6-City Policy & Budget Audit",
      searchPlaceholder: "Search pledges, milk, trees, housing...",
      btnModal: "📡 Scraper & Live API",
      btnLang: "繁中",
      mapTab: "TW Map",
      mapSub: "2.5D Selector",
      compareTab: "6-City Rank",
      compareSub: "Housing Audit",
      loading: "Loading open civic ledger data...",
      loadError:
        "Failed to fetch data/*.json. Serve public/ via HTTP (e.g. python3 -m http.server) instead of opening file:// directly.",
      subTabs: {
        term1: "2022–2026 Term 1",
        term2: "2026–2030 Term 2",
        bonus: "Bonus / Unpromised",
        controversies: "Controversies (Neutral)",
      },
      toggleBonus: "Include Bonus / Unpromised Policies (e.g. Student Milk)",
      toggleDirectional: "Show Directional Visions",
      categoryHint: "Filter by Policy Domain (Click to filter)",
      heroScoreLabel: "Quantifiable Avg.",
      heroScoreSub: (n) => `${n} quantifiable pledges (excludes slogans)`,
      heroFiscalLabel: "Fiscal & Audit Highlight",
      heroReceiptLabel: "Receipt Coverage",
      heroReceiptSub: (n) => `100% cited · ${n} clickable proof links`,
      term1Label: "2022–26 Audit",
      term2Label: "2026–30 Elect",
      inaugNote: "Term 2 begins Dec 25, 2026",
      flipTag: "Flip",
      legendHtml:
        '<strong>Source Tiers:</strong>' +
        '<span class="src-chip src-central_audit">Tier 1A Central / Audit .gov.tw (Scored)</span>' +
        '<span class="src-chip src-municipal_gov">Tier 1B Municipal .gov.tw (Self-Reported)</span>' +
        '<span class="src-chip src-factcheck">TFC Fact-Check</span>' +
        '<span class="src-chip src-ngo_media">CNA Press</span>' +
        '<span class="src-chip src-ngo_media is-ngo">NGO Audit (Advocacy Context · Unscored)</span>',
      stageLabels: {
        done: "100% Done",
        active: "In Progress",
        budgeted: "25% Budgeted",
        day0: "0% Day 0",
      },
      quantBadge: "Quantifiable",
      dirBadge: "Directional / Unscored",
      carryBadge: "Carry-Over",
      bonusBadge: "Unpromised Bonus",
      latestUpdateTag: "Latest Update",
      latestUpdateLink: "Verify Status ↗",
      budgetNA: "Budget N/A",
      budgetEst: "Budgeted / Est.",
      budgetAct: "Actual / Audited",
      budgetExec: "Execution Rate",
      execTags: {
        low: "Low Exec",
        mid: "In Progress",
        good: "On Budget",
        warn: "Slightly Over",
        over: "Over Budget",
      },
      relayTitle: "🔄 Multi-Mayor Relay Timeline (Click any phase to verify fair cross-term credit)",
      relayCurrentSuffix: "[Scored Term]",
      expandOpen: "Show Excerpt & Pro/Con ▾",
      expandClose: "Hide Details ▴",
      excerptLabel: "CEC Bulletin / Policy Excerpt",
      proLabel: "Pro / City Hall Position",
      conLabel: "Con / Audit & Critic View",
      housingHistLabel: "Past-Mayor Social Housing Breakdown (Started vs Completed vs Pipeline)",
      housingCols: ["Mayor", "Term", "Started (/yr)", "Completed", "Pipeline Left", "Notes"],
      noResults: "No items match your current filter.",
      crossTabHint: "Matches found in other tabs — click to jump:",
      convJurisdiction: "⚖️ Legal Authority & Rules (Facts)",
      convCity: "🏛️ City Hall / Official Response",
      convCritic: "🔍 Council / NGO / Audit Critique",
      convNeutralFoot:
        "No right/wrong verdict is declared here. Review jurisdiction, numbers, and both sides directly.",
      compareTitle: "6-City Social Housing Audit (2022–2026)",
      compareSubtitle:
        "Separates Local vs. Central builds so headline totals never hide real municipal effort or empty pipelines.",
      compareMetrics: {
        local_net: "Local Net Added (True Municipal Effort)",
        headline_pct: "Headline Goal Completion (%)",
        local_pipeline: "Local Pipeline Left for Next Term",
      },
      whyNegativeHtml:
        '<strong>❓ Why are some housing numbers negative (e.g., Taipei Central -3,706, Kaohsiung Local -45)?</strong><br />' +
        "Nobody demolished apartments! MOI totals bundle 'Planning' units; when planning-stage sites are <b>canceled or downsized</b> due to land feasibility or central target cuts, net totals drop below zero." +
        '<div class="why-links">' +
        '<a class="src-chip src-central_audit" href="https://pip.moi.gov.tw/Publicize/Info/B5010?mode=7" target="_blank" rel="noopener noreferrer">MOI Official Table ↗</a>' +
        '<a class="src-chip src-ngo_media is-ngo" href="https://ours.org.tw/2026/10/19/2022-2026-social-housing-mayors-performance/" target="_blank" rel="noopener noreferrer">OURs 6-City Audit ↗</a>' +
        "</div>",
      compareCols: [
        "City / 2022–26 Mayor",
        "Total / Target",
        "Goal %",
        "Local Net",
        "Central Net",
        "Local Pipeline",
        "Why / Notes",
        "Proof",
      ],
      units: "units",
      modalHeading: "Push-Only Scraper Architecture & Live API Test",
      mtabArch: "🔒 Security & Split JSON",
      mtabLive: "📡 Live API Fetch Test",
      archIntro:
        "Push-Only Static Edge architecture: Zero open inbound ports on Linux. Scrapers update private SQLite for history, then export split static JSON to Cloudflare Pages.",
      liveIntro:
        "Test fetching Taipei DOT's live YouBike 2.0 open API directly from your browser and update card TPE-06 in real time.",
      btnFetchYoubike: "🚲 Live Fetch Taipei YouBike 2.0 API",
      youbikeFetching: "Fetching live JSON from Taipei DOT YouBike 2.0 endpoint...",
      youbikeUpdated: "Verified live! Updated Taipei card TPE-06.",
      footerLeft: "CivicLedger v2.2 · Open-Source Static JSON Civic Audit",
      ngoTooltip: "Civic advocacy NGO (context only; does not change quantitative score)",
      municipalPrefix: "[City] ",
      footerAttrib: "Open data attributed under Taiwan OGDL 1.0 (MOENV, MOI, CEC, NAO & Municipal DOTs). Source agencies bear no liability for this site.",
      footerLegalBtn: "⚖️ Legal & Open Data",
      footerContactBtn: "✉️ Contact / Takedown / Suggest",
    },
  };

  const state = {
    lang: "zh",
    theme: "light",
    activeView: "map",
    mapColorMode: "completion",
    mapHoverId: null,
    activeSubTab: "term1",
    activeCategory: "all",
    includeBonus: false,
    showDirectional: true,
    searchQuery: "",
    compareMetric: "local_net",
    expandedIds: new Set(),
    meta: null,
    summary: null,
    cityCache: new Map(),
    liveYoubikeOverride: null,
  };

  const $ = (id) => document.getElementById(id);

  function t() {
    return I18N[state.lang];
  }

  function pick(obj, fallback = "") {
    if (!obj) return fallback;
    if (typeof obj === "string") return obj;
    return obj[state.lang] ?? obj.zh ?? obj.en ?? fallback;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (typeof url !== "string") return "#";
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : "#";
  }

  function partyDotHtml(partyCode) {
    const code = ["KMT", "DPP", "TPP", "IND"].includes(partyCode) ? partyCode : "IND";
    const info = state.meta?.party_colors?.[code];
    const title = info ? pick(info, code) : code;
    return `<span class="party-dot party-${code}" title="${escapeHtml(title)}"></span>`;
  }

  function getExecBadgeInfo(rate) {
    const th = state.meta?.budget_thresholds || {
      low_exec_max: 70,
      healthy_min: 85,
      healthy_max: 100,
      slight_over_max: 110,
    };
    const tags = t().execTags;
    if (rate < th.low_exec_max) return { cls: "exec-low", label: tags.low };
    if (rate < th.healthy_min) return { cls: "exec-mid", label: tags.mid };
    if (rate <= th.healthy_max) return { cls: "exec-good", label: tags.good };
    if (rate <= th.slight_over_max) return { cls: "exec-warn", label: tags.warn };
    return { cls: "exec-over", label: tags.over };
  }

  function formatSigned(n) {
    if (typeof n !== "number") return "N/A";
    return (n > 0 ? "+" : "") + n.toLocaleString();
  }

  async function fetchJson(path) {
    const res = await fetch(path, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status} (${path})`);
    return res.json();
  }

  async function loadCity(cityId) {
    if (state.cityCache.has(cityId)) return state.cityCache.get(cityId);
    const cityData = await fetchJson(`./data/cities/${encodeURIComponent(cityId)}.json`);
    if (cityId === "tpe" && state.liveYoubikeOverride) {
      applyYoubikeToCity(cityData, state.liveYoubikeOverride);
    }
    state.cityCache.set(cityId, cityData);
    return cityData;
  }

  function applyYoubikeToCity(cityData, override) {
    const item = cityData?.term1?.find((p) => p.id === "TPE-06");
    if (!item) return;
    item.live_metric = {
      label_zh: "YouBike 2.0 即時驗證",
      label_en: "YouBike 2.0 Live Verified",
      value_zh: override.value_zh,
      value_en: override.value_en,
      updated_at: override.updated_at,
    };
  }

  /* ---------- UI Static Strings ---------- */
  function syncStaticLabels() {
    const dict = t();
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    $("brand-title").textContent = dict.brandTitle;
    $("brand-subtitle").textContent = dict.brandSubtitle;
    $("global-search").placeholder = dict.searchPlaceholder;
    $("btn-modal").textContent = dict.btnModal;
    $("btn-lang").textContent = dict.btnLang;
    $("btn-theme").textContent = state.theme === "dark" ? "☀️" : "🌙";
    $("transition-pill").textContent = pick(state.meta?.transition_label, "");
    $("lbl-toggle-bonus").textContent = dict.toggleBonus;
    $("lbl-toggle-directional").textContent = dict.toggleDirectional;
    $("lbl-category-hint").textContent = dict.categoryHint;
    $("source-legend").innerHTML = dict.legendHtml;
    $("compare-title").textContent = dict.compareTitle;
    $("compare-subtitle").textContent = dict.compareSubtitle;
    $("why-negative-box").innerHTML = dict.whyNegativeHtml;
    $("modal-heading").textContent = dict.modalHeading;
    $("mtab-arch-btn").textContent = dict.mtabArch;
    $("mtab-live-btn").textContent = dict.mtabLive;
    $("arch-intro").textContent = dict.archIntro;
    $("live-intro").textContent = dict.liveIntro;
    $("btn-fetch-youbike").textContent = dict.btnFetchYoubike;
    $("footer-left").textContent = dict.footerLeft;
    if ($("footer-attrib")) $("footer-attrib").textContent = dict.footerAttrib;
    if ($("btn-footer-legal")) $("btn-footer-legal").textContent = dict.footerLegalBtn;
    if ($("btn-footer-contact")) $("btn-footer-contact").textContent = dict.footerContactBtn;
  }

  /* ---------- 7-Column City Switcher Bar (No Vote %, Never Clips Kaohsiung) ---------- */
  function renderCityBar() {
    const bar = $("city-bar");
    const cities = state.summary?.cities || [];
    const dict = t();

    const cityHtml = cities
      .map((c) => {
        const isActive = state.activeView === c.id;
        const flipBadge =
          c.transition_type === "flip"
            ? `<span class="flip-dot-tag">${escapeHtml(dict.flipTag)}</span>`
            : "";
        const dots =
          c.term1_mayor.party === c.term2_mayor.party
            ? partyDotHtml(c.term1_mayor.party)
            : `${partyDotHtml(c.term1_mayor.party)}${partyDotHtml(c.term2_mayor.party)}`;

        return `
          <button type="button" class="city-pill ${isActive ? "active" : ""}" data-city="${escapeHtml(c.id)}">
            <div class="city-pill-top">
              <span class="city-pill-name">${escapeHtml(pick(c.name))}</span>
              <span class="party-dots">${flipBadge}${dots}</span>
            </div>
            <span class="city-pill-sub">${escapeHtml(pick(c.short_mayor))}</span>
          </button>
        `;
      })
      .join("");

    const compareActive = state.activeView === "compare";
    const compareHtml = `
      <button type="button" class="city-pill ${compareActive ? "active" : ""}" data-city="compare">
        <div class="city-pill-top">
          <span class="city-pill-name">🏆 ${escapeHtml(dict.compareTab)}</span>
        </div>
        <span class="city-pill-sub">${escapeHtml(dict.compareSub)}</span>
      </button>
    `;
    const mapActive = state.activeView === "map";
    const mapHtml = `
      <button type="button" class="city-pill ${mapActive ? "active" : ""}" data-city="map">
        <div class="city-pill-top">
          <span class="city-pill-name">🗺️ ${escapeHtml(dict.mapTab)}</span>
        </div>
        <span class="city-pill-sub">${escapeHtml(dict.mapSub)}</span>
      </button>
    `;
    bar.innerHTML = mapHtml + cityHtml + compareHtml;
  }

  /* ---------- City Hero ---------- */
  function renderCityHero(city) {
    const dict = t();
    const quantItems = (city.term1 || []).filter(
      (p) => p.quantifiable && typeof p.progress_pct === "number"
    );
    const avg = quantItems.length
      ? Number(
          (
            quantItems.reduce((acc, p) => acc + p.progress_pct, 0) /
            quantItems.length
          ).toFixed(1)
        )
      : 0;

    const allCollections = [
      ...(city.term1 || []),
      ...(city.term2 || []),
      ...(city.bonus || []),
      ...(city.controversies || []),
    ];
    const totalLinks = allCollections.reduce(
      (sum, item) => sum + (item.sources ? item.sources.length : 0),
      0
    );

    const circumference = 2 * Math.PI * 21;
    const offset = circumference * (1 - Math.min(100, Math.max(0, avg)) / 100);

    $("city-hero").innerHTML = `
      <div>
        <div class="hero-title-row">
          <h2>${escapeHtml(pick(city.name))}</h2>
          <span class="hero-code">${escapeHtml(city.code)}</span>
          ${
            city.transition_type === "flip"
              ? `<span class="flip-dot-tag">${escapeHtml(dict.flipTag)}</span>`
              : ""
          }
        </div>
        <div class="hero-mayors">
          <span class="mayor-chip">
            ${partyDotHtml(city.term1_mayor.party)}
            <strong>${escapeHtml(dict.term1Label)}:</strong> ${escapeHtml(pick(city.term1_mayor))}
          </span>
          <span class="mayor-chip">
            ${partyDotHtml(city.term2_mayor.party)}
            <strong>${escapeHtml(dict.term2Label)}:</strong> ${escapeHtml(pick(city.term2_mayor))}
          </span>
        </div>
        <div class="stat-sub" style="margin-top:4px;">${escapeHtml(dict.inaugNote)}</div>
      </div>

      <div class="hero-stat-box">
        <div class="donut-wrap">
          <svg class="donut-svg" viewBox="0 0 52 52" aria-hidden="true">
            <circle class="donut-track" cx="26" cy="26" r="21"></circle>
            <circle class="donut-fill" cx="26" cy="26" r="21"
              stroke-dasharray="${circumference.toFixed(2)}"
              stroke-dashoffset="${offset.toFixed(2)}"></circle>
          </svg>
          <div class="donut-text">${avg}%</div>
        </div>
        <div>
          <div class="stat-label">${escapeHtml(dict.heroScoreLabel)}</div>
          <div class="stat-sub">${escapeHtml(dict.heroScoreSub(quantItems.length))}</div>
        </div>
      </div>

      <div class="hero-stat-box stack">
        <div class="stat-label">${escapeHtml(dict.heroFiscalLabel)}</div>
        <div class="stat-val">${escapeHtml(pick(city.fiscal_highlight))}</div>
      </div>

      <div class="hero-stat-box stack">
        <div class="stat-label">${escapeHtml(dict.heroReceiptLabel)}</div>
        <div class="stat-val">100% · ${totalLinks} Links</div>
        <div class="stat-sub">${escapeHtml(dict.heroReceiptSub(totalLinks))}</div>
      </div>
    `;
  }

  /* ---------- Sub-Tabs & Category Bar ---------- */
  function renderSubTabs(city) {
    const dict = t();
    const tabs = [
      { id: "term1", count: (city.term1 || []).length },
      { id: "term2", count: (city.term2 || []).length },
      { id: "bonus", count: (city.bonus || []).length },
      { id: "controversies", count: (city.controversies || []).length },
    ];

    $("sub-tabs").innerHTML = tabs
      .map(
        (tb) => `
        <button type="button" class="sub-tab ${state.activeSubTab === tb.id ? "active" : ""}" data-subtab="${tb.id}">
          ${escapeHtml(dict.subTabs[tb.id])} <span class="mono-muted">(${tb.count})</span>
        </button>
      `
      )
      .join("");

    const isPolicyTab = state.activeSubTab !== "controversies";
    $("toggle-bonus-wrap").classList.toggle("hidden", state.activeSubTab !== "term1");
    $("toggle-directional-wrap").classList.toggle("hidden", !isPolicyTab);
    $("category-section").classList.toggle("hidden", !isPolicyTab);
  }

  function getActivePool(city) {
    if (state.activeSubTab === "term1") {
      return state.includeBonus
        ? [...(city.term1 || []), ...(city.bonus || [])]
        : [...(city.term1 || [])];
    }
    return [...(city[state.activeSubTab] || [])];
  }

  function renderCategoryBar(pool) {
    const cats = state.meta?.categories || [];
    const bar = $("category-bar");

    bar.innerHTML = cats
      .map((cat) => {
        const subset =
          cat.id === "all" ? pool : pool.filter((p) => p.category === cat.id);
        const quant = subset.filter(
          (p) => p.quantifiable && typeof p.progress_pct === "number"
        );
        const avg = quant.length
          ? Math.round(quant.reduce((s, p) => s + p.progress_pct, 0) / quant.length)
          : null;

        const isActive = state.activeCategory === cat.id;
        return `
          <button type="button" class="cat-card ${isActive ? "active" : ""}" data-cat="${escapeHtml(cat.id)}">
            <div class="cat-card-top">
              <span>${escapeHtml(pick(cat))}</span>
              <span class="mono-muted">${subset.length}</span>
            </div>
            <div class="cat-bar-track">
              <div class="cat-bar-fill" style="width:${avg ?? 0}%"></div>
            </div>
            <div class="cat-pct">${avg !== null ? `${avg}%` : "N/A"}</div>
          </button>
        `;
      })
      .join("");
  }

  /* ---------- Policy Card Renderer ---------- */
  function matchesSearch(item, q) {
    if (!q) return true;
    const hay = JSON.stringify(item).toLowerCase();
    return hay.includes(q.toLowerCase());
  }

  function renderSourceChips(sources) {
    const dict = t();
    return (sources || [])
      .map((s) => {
        const tier = s.tier || "ngo_media";
        const isNgo = Boolean(s.is_ngo);
        const prefix = tier === "municipal_gov" ? dict.municipalPrefix : "";
        const rawLabel = state.lang === "zh" ? s.label_zh : s.label_en;
        const label = rawLabel?.startsWith("[") ? rawLabel : prefix + (rawLabel || "");
        const titleAttr = isNgo ? ` title="${escapeHtml(dict.ngoTooltip)}"` : "";
        return `
          <a class="src-chip src-${escapeHtml(tier)} ${isNgo ? "is-ngo" : ""}"
             href="${escapeHtml(safeUrl(s.url))}"
             target="_blank" rel="noopener noreferrer"${titleAttr}>
            ${escapeHtml(label)} ↗
          </a>
        `;
      })
      .join("");
  }

  function renderFiscalStrip(budget) {
    const dict = t();
    if (!budget || budget.exec_rate_pct === null || budget.exec_rate_pct === undefined) {
      const reason = pick(budget?.na_reason, "—");
      return `
        <div class="fiscal-strip na-mode">
          <span class="badge mono">${escapeHtml(dict.budgetNA)}</span>
          <span class="muted-text">${escapeHtml(reason)}</span>
        </div>
      `;
    }

    const rate = Number(budget.exec_rate_pct);
    const execInfo = getExecBadgeInfo(rate);
    return `
      <div class="fiscal-strip">
        <div>
          <span class="fiscal-cell-label">${escapeHtml(dict.budgetEst)}</span>
          <span class="fiscal-cell-val">${escapeHtml(budget.estimated_display || "N/A")}</span>
        </div>
        <div>
          <span class="fiscal-cell-label">${escapeHtml(dict.budgetAct)}</span>
          <span class="fiscal-cell-val">${escapeHtml(budget.actual_display || "N/A")}</span>
        </div>
        <div>
          <span class="fiscal-cell-label">${escapeHtml(dict.budgetExec)}</span>
          <span class="exec-pill ${execInfo.cls}">${rate.toFixed(1)}% · ${escapeHtml(execInfo.label)}</span>
        </div>
      </div>
    `;
  }

  function renderRelayTimeline(nodes) {
    if (!nodes || !nodes.length) return "";
    const dict = t();
    const items = nodes
      .map((n, idx) => {
        const mayor = state.lang === "zh" ? n.mayor_zh : n.mayor_en;
        const role = state.lang === "zh" ? n.role_zh : n.role_en;
        const curTag = n.is_current ? ` ${dict.relayCurrentSuffix}` : "";
        const arrow = idx < nodes.length - 1 ? `<span class="relay-arrow">→</span>` : "";
        return `
          <a class="relay-node ${n.is_current ? "current" : ""}"
             href="${escapeHtml(safeUrl(n.url))}"
             target="_blank" rel="noopener noreferrer">
            ${partyDotHtml(n.party)}
            <span>${escapeHtml(mayor)}${escapeHtml(curTag)}: ${escapeHtml(role)} ↗</span>
          </a>${arrow}
        `;
      })
      .join("");

    return `
      <div class="relay-box">
        <div class="relay-title">${escapeHtml(dict.relayTitle)}</div>
        <div class="relay-track">${items}</div>
      </div>
    `;
  }

  function renderPastMayorHousing(rows) {
    if (!rows || !rows.length) return "";
    const dict = t();
    const head = dict.housingCols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
    const body = rows
      .map((r) => {
        const mayor = state.lang === "zh" ? r.mayor_zh : r.mayor_en;
        const note = state.lang === "zh" ? r.note_zh : r.note_en;
        return `
          <tr>
            <td><span class="mayor-chip">${partyDotHtml(r.party)}<strong>${escapeHtml(mayor)}</strong></span></td>
            <td>${escapeHtml(r.term)}</td>
            <td>${escapeHtml(r.started)} <span class="mono-muted">(${escapeHtml(r.started_per_yr)})</span></td>
            <td><strong>${escapeHtml(r.completed)}</strong></td>
            <td>${escapeHtml(r.pipeline_left)}</td>
            <td class="muted-text">${escapeHtml(note)}</td>
          </tr>
        `;
      })
      .join("");

    return `
      <div>
        <span class="drawer-label">${escapeHtml(dict.housingHistLabel)}</span>
        <div class="housing-history-wrap">
          <table class="data-table">
            <thead><tr>${head}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderPolicyCard(item) {
    const dict = t();
    const catObj = (state.meta?.categories || []).find((c) => c.id === item.category);
    const catName = catObj ? pick(catObj) : item.category;
    const isExpanded = state.expandedIds.has(item.id);
    const stageCls = `stage-${item.status_stage || "active"}`;
    const stageLabel = dict.stageLabels[item.status_stage] || item.status_stage;

    const pct = item.progress_pct;
    const pctDisplay = item.quantifiable && typeof pct === "number" ? `${pct}%` : "—";
    const barCls = pct >= 85 ? "high" : pct >= 40 ? "mid" : "low";

    const liveHtml = item.live_metric
      ? `
        <div class="live-metric-pill">
          <span class="live-dot"></span>
          <strong>${escapeHtml(state.lang === "zh" ? item.live_metric.label_zh : item.live_metric.label_en)}:</strong>
          <span>${escapeHtml(state.lang === "zh" ? item.live_metric.value_zh : item.live_metric.value_en)}</span>
          <span class="mono-muted">(${escapeHtml(item.live_metric.updated_at)})</span>
        </div>
      `
      : "";

    const latestHtml = item.latest_update
      ? `
        <div class="latest-update-strip">
          <div>
            <strong>${escapeHtml(dict.latestUpdateTag)} (${escapeHtml(item.latest_update.date)}):</strong>
            ${escapeHtml(pick(item.latest_update))}
          </div>
          <a href="${escapeHtml(safeUrl(item.latest_update.url))}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(dict.latestUpdateLink)}
          </a>
        </div>
      `
      : "";

    const proConHtml = item.pro_con
      ? `
        <div class="pro-con-grid">
          <div class="pro-box">
            <span class="drawer-label">${escapeHtml(dict.proLabel)}</span>
            <div>${escapeHtml(state.lang === "zh" ? item.pro_con.pro_zh : item.pro_con.pro_en)}</div>
          </div>
          <div class="con-box">
            <span class="drawer-label">${escapeHtml(dict.conLabel)}</span>
            <div>${escapeHtml(state.lang === "zh" ? item.pro_con.con_zh : item.pro_con.con_en)}</div>
          </div>
        </div>
      `
      : "";

    return `
      <article class="policy-card" data-card-id="${escapeHtml(item.id)}">
        <div class="card-top-row">
          <div class="badge-row">
            <span class="badge mono">${escapeHtml(item.id)}</span>
            <span class="badge">${escapeHtml(catName)}</span>
            <span class="badge ${item.quantifiable ? "" : "directional"}">
              ${escapeHtml(item.quantifiable ? dict.quantBadge : dict.dirBadge)}
            </span>
            <span class="badge ${escapeHtml(stageCls)}">${escapeHtml(stageLabel)}</span>
            ${item.carry_over ? `<span class="badge carry">${escapeHtml(dict.carryBadge)}</span>` : ""}
            ${item.is_bonus ? `<span class="badge bonus">${escapeHtml(dict.bonusBadge)}</span>` : ""}
          </div>
          <div class="card-big-pct">${escapeHtml(pctDisplay)}</div>
        </div>

        <div class="card-source-ref">${escapeHtml(pick(item.source_ref))}</div>
        <h3 class="card-title">${escapeHtml(pick(item.title))}</h3>
        <div class="card-metric">${escapeHtml(pick(item.metric_summary))}</div>

        ${
          item.quantifiable && typeof pct === "number"
            ? `<div class="progress-track"><div class="progress-fill ${barCls}" style="width:${Math.min(100, Math.max(0, pct))}%"></div></div>`
            : ""
        }

        ${liveHtml}
        ${latestHtml}
        ${renderFiscalStrip(item.budget)}
        ${renderRelayTimeline(item.relay_timeline)}

        <div class="card-footer-row">
          <div class="source-chips">${renderSourceChips(item.sources)}</div>
          <button type="button" class="expand-btn" data-expand="${escapeHtml(item.id)}">
            ${escapeHtml(isExpanded ? dict.expandClose : dict.expandOpen)}
          </button>
        </div>

        <div class="card-drawer ${isExpanded ? "" : "hidden"}">
          <div class="excerpt-box">
            <span class="drawer-label">${escapeHtml(dict.excerptLabel)}</span>
            <div>${escapeHtml(pick(item.excerpt))}</div>
          </div>
          ${proConHtml}
          ${renderPastMayorHousing(item.past_mayor_housing)}
        </div>
      </article>
    `;
  }

  /* ---------- Controversy Card Renderer ---------- */
  function renderControversyCard(conv) {
    const dict = t();
    return `
      <article class="controversy-card">
        <div class="card-top-row">
          <div class="badge-row">
            <span class="badge mono">${escapeHtml(conv.id)}</span>
            <span class="badge stage-budgeted">${escapeHtml(conv.date_tag || "")}</span>
          </div>
        </div>
        <h3 class="card-title">${escapeHtml(pick(conv.title))}</h3>
        <div class="controversy-grid">
          <div class="conv-col jurisdiction">
            <span class="drawer-label">${escapeHtml(dict.convJurisdiction)}</span>
            <div>${escapeHtml(pick(conv.jurisdiction))}</div>
          </div>
          <div class="conv-col">
            <span class="drawer-label">${escapeHtml(dict.convCity)}</span>
            <div>${escapeHtml(pick(conv.city_position))}</div>
          </div>
          <div class="conv-col">
            <span class="drawer-label">${escapeHtml(dict.convCritic)}</span>
            <div>${escapeHtml(pick(conv.critic_position))}</div>
          </div>
        </div>
        <div class="card-footer-row">
          <div class="source-chips">${renderSourceChips(conv.sources)}</div>
          <span class="muted-text" style="font-size:0.76rem;">${escapeHtml(dict.convNeutralFoot)}</span>
        </div>
      </article>
    `;
  }

  /* ---------- Render City Cards & Cross-Tab Search Hints ---------- */
  function renderCityCards(city) {
    const dict = t();
    const container = $("cards-container");
    const q = state.searchQuery.trim();

    if (state.activeSubTab === "controversies") {
      const list = (city.controversies || []).filter((c) => matchesSearch(c, q));
      if (!list.length) {
        container.innerHTML = renderEmptyWithCrossTabHints(city, q);
        return;
      }
      container.innerHTML = list.map(renderControversyCard).join("");
      return;
    }

    const pool = getActivePool(city);
    renderCategoryBar(pool);

    const filtered = pool.filter((item) => {
      if (!state.showDirectional && !item.quantifiable) return false;
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) return false;
      return matchesSearch(item, q);
    });

    $("cards-count-badge").textContent = `${filtered.length} / ${pool.length}`;

    if (!filtered.length) {
      container.innerHTML = renderEmptyWithCrossTabHints(city, q);
      return;
    }

    container.innerHTML = filtered.map(renderPolicyCard).join("");
  }

  function renderEmptyWithCrossTabHints(city, q) {
    const dict = t();
    let hintsHtml = "";
    if (q) {
      const others = ["term1", "term2", "bonus", "controversies"].filter(
        (tb) => tb !== state.activeSubTab
      );
      const found = others
        .map((tb) => ({
          tb,
          count: (city[tb] || []).filter((it) => matchesSearch(it, q)).length,
        }))
        .filter((x) => x.count > 0);

      if (found.length) {
        const btns = found
          .map(
            (x) =>
              `<button type="button" class="ctrl-btn" data-jump-subtab="${x.tb}">
                ${escapeHtml(dict.subTabs[x.tb])} (${x.count}) ➔
              </button>`
          )
          .join(" ");
        hintsHtml = `<div style="margin-top:10px;">${escapeHtml(dict.crossTabHint)} ${btns}</div>`;
      }
    }
    return `<div class="state-banner">${escapeHtml(dict.noResults)}${hintsHtml}</div>`;
  }

  /* ---------- 6-City Housing Comparison View ---------- */
  function renderCompareView() {
    const dict = t();
    const rows = [...(state.summary?.housing_comparison || [])];

    $("compare-metrics").innerHTML = Object.entries(dict.compareMetrics)
      .map(
        ([key, label]) => `
        <button type="button" class="sub-tab ${state.compareMetric === key ? "active" : ""}" data-cmetric="${key}">
          ${escapeHtml(label)}
        </button>
      `
      )
      .join("");

    rows.sort((a, b) => (b[state.compareMetric] ?? -999999) - (a[state.compareMetric] ?? -999999));

    const maxVal = Math.max(
      1,
      ...rows.map((r) => Math.abs(r[state.compareMetric] ?? 0))
    );

    $("compare-chart").innerHTML = rows
      .map((r) => {
        const cityName = state.lang === "zh" ? r.city_zh : r.city_en;
        const val = r[state.compareMetric];
        const pctWidth = Math.max(val === 0 ? 0 : 4, Math.round((Math.abs(val) / maxVal) * 100));
        const segCls = val < 0 ? "bar-seg-neg" : state.compareMetric === "local_pipeline" ? "bar-seg-central" : "bar-seg-local";
        const valLabel =
          state.compareMetric === "headline_pct"
            ? `${val.toFixed(1)}%`
            : `${state.compareMetric === "local_net" ? formatSigned(val) : val.toLocaleString()} ${dict.units}`;

        return `
          <div class="bar-row">
            <span class="mayor-chip">${partyDotHtml(r.party)}<strong>${escapeHtml(cityName)}</strong></span>
            <div class="bar-track">
              <div class="${segCls}" style="width:${pctWidth}%"></div>
            </div>
            <div class="bar-val">${escapeHtml(valLabel)}</div>
          </div>
        `;
      })
      .join("");

    const thead = dict.compareCols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
    const tbody = rows
      .map((r) => {
        const cityName = state.lang === "zh" ? r.city_zh : r.city_en;
        const mayorName = state.lang === "zh" ? r.mayor_zh : r.mayor_en;
        const why = state.lang === "zh" ? r.why_zh : r.why_en;
        return `
          <tr>
            <td>
              <span class="mayor-chip">
                ${partyDotHtml(r.party)}
                <strong>${escapeHtml(cityName)}</strong> · ${escapeHtml(mayorName)}
              </span>
            </td>
            <td class="num">${r.total.toLocaleString()} / ${r.target.toLocaleString()}</td>
            <td class="num"><strong>${r.headline_pct.toFixed(1)}%</strong></td>
            <td class="num" style="color:${r.local_net < 0 ? "var(--exec-over-text)" : "var(--exec-good-text)"};font-weight:700;">
              ${formatSigned(r.local_net)}
            </td>
            <td class="num" style="color:${r.central_net < 0 ? "var(--exec-over-text)" : "var(--text-muted)"};">
              ${formatSigned(r.central_net)}
            </td>
            <td class="num" style="color:${r.local_pipeline === 0 ? "var(--exec-over-text)" : "var(--text)"};font-weight:700;">
              ${r.local_pipeline.toLocaleString()}
            </td>
            <td class="muted-text">${escapeHtml(why)}</td>
            <td style="white-space:nowrap;">
              <a class="src-chip src-central_audit" href="${escapeHtml(safeUrl(r.proof_url))}" target="_blank" rel="noopener noreferrer">MOI ↗</a>
              <a class="src-chip src-ngo_media is-ngo" href="${escapeHtml(safeUrl(r.ours_url))}" target="_blank" rel="noopener noreferrer">OURs ↗</a>
            </td>
          </tr>
        `;
      })
      .join("");

    $("compare-table-wrap").innerHTML = `
      <table class="data-table">
        <thead><tr>${thead}</tr></thead>
        <tbody>${tbody}</tbody>
      </table>
    `;
  }

  /* ---------- Main Render Orchestrator ---------- */
  async function render() {
  syncStaticLabels();
  renderCityBar();

  const mapEl = $("map-view");
  const cityEl = $("city-view");
  const cmpEl = $("compare-view");
  const infoEl = $("info-view");

  if (state.activeView === "map") {
    cityEl.classList.add("hidden");
    cmpEl.classList.add("hidden");
    mapEl.classList.remove("hidden");
    if (window.CivicMapView) {
      window.CivicMapView.render({
        container: mapEl,
        summary: state.summary,
        lang: state.lang,
        theme: state.theme,
        colorMode: state.mapColorMode,
        hoverId: state.mapHoverId,
        onSelectCity: (cid) => {
          state.activeView = cid;
          state.activeCategory = "all";
          render();
        },
        onChangeMode: (mode) => {
          state.mapColorMode = mode;
          render();
        },
        onHover: (id) => {
          state.mapHoverId = id;
          render();
        },
        onOpenCompare: () => {
          state.activeView = "compare";
          render();
        },
      });
    }
    return;
  }

  mapEl.classList.add("hidden");

  if (state.activeView === "info") {
    mapEl.classList.add("hidden");
    cityEl.classList.add("hidden");
    cmpEl.classList.add("hidden");
    infoEl.classList.remove("hidden");
    if (window.CivicInfoView) {
      window.CivicInfoView.render({
        container: infoEl,
        lang: state.lang,
        onBack: () => {
          state.activeView = "map";
          render();
        },
      });
    }
    return;
  }

  infoEl.classList.add("hidden");

  if (state.activeView === "compare") {
    cityEl.classList.add("hidden");
    cmpEl.classList.remove("hidden");
    renderCompareView();
    return;
  }

  cmpEl.classList.add("hidden");
  cityEl.classList.remove("hidden");

  try {
    const city = await loadCity(state.activeView);
    renderCityHero(city);
    renderSubTabs(city);
    renderCityCards(city);
  } catch (err) {
    showError(`${t().loadError} (${err.message})`);
  }
}

  function showError(msg) {
    $("loading-state").classList.add("hidden");
    const el = $("error-state");
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  /* ---------- Modal & Live YouBike Fetch ---------- */
  function openModal() {
    $("scraper-modal").classList.remove("hidden");
    const info = {
      version: state.meta?.version,
      updated_at: state.meta?.updated_at,
      exported_at: state.summary?.exported_at,
      loaded_cities_in_memory: Array.from(state.cityCache.keys()),
      architecture: "Linux SQLite -> split public/data/cities/*.json -> Cloudflare Pages",
    };
    $("live-meta-info").textContent = JSON.stringify(info, null, 2);
  }

  function closeModal() {
    $("scraper-modal").classList.add("hidden");
  }

  async function handleLiveYoubikeFetch() {
    const out = $("youbike-status");
    const btn = $("btn-fetch-youbike");
    btn.disabled = true;
    out.textContent = t().youbikeFetching;

    try {
      const res = await fetch(YOUBIKE_API, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const stations = await res.json();
      if (!Array.isArray(stations)) throw new Error("Unexpected payload");

      const totalStations = stations.length;
      const totalBikes = stations.reduce(
        (sum, s) => sum + Number(s.available_rent_bikes ?? s.sbi ?? 0),
        0
      );
      const stamp = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

      state.liveYoubikeOverride = {
        value_zh: `${totalStations.toLocaleString()} 站 / ${totalBikes.toLocaleString()} 台可借`,
        value_en: `${totalStations.toLocaleString()} stations / ${totalBikes.toLocaleString()} bikes ready`,
        updated_at: stamp,
      };

      const tpe = await loadCity("tpe");
      applyYoubikeToCity(tpe, state.liveYoubikeOverride);

      out.textContent =
        `${t().youbikeUpdated}\n` +
        `Stations: ${totalStations.toLocaleString()} | Available Bikes: ${totalBikes.toLocaleString()}\n` +
        `Timestamp: ${stamp}`;

      if (state.activeView === "tpe") {
        renderCityCards(tpe);
      }
    } catch (err) {
      out.textContent = `Fetch failed: ${err.message}`;
    } finally {
      btn.disabled = false;
    }
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    $("city-bar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-city]");
      if (!btn) return;
      state.activeView = btn.dataset.city;
      state.activeCategory = "all";
      render();
    });

    $("sub-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-subtab]");
      if (!btn) return;
      state.activeSubTab = btn.dataset.subtab;
      state.activeCategory = "all";
      render();
    });

    $("category-bar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.activeCategory = btn.dataset.cat;
      render();
    });

    $("cards-container").addEventListener("click", (e) => {
      const exp = e.target.closest("[data-expand]");
      if (exp) {
        const id = exp.dataset.expand;
        if (state.expandedIds.has(id)) state.expandedIds.delete(id);
        else state.expandedIds.add(id);
        render();
        return;
      }
      const jump = e.target.closest("[data-jump-subtab]");
      if (jump) {
        state.activeSubTab = jump.dataset.jumpSubtab;
        state.activeCategory = "all";
        render();
      }
    });

    $("compare-metrics").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmetric]");
      if (!btn) return;
      state.compareMetric = btn.dataset.cmetric;
      renderCompareView();
    });

    $("toggle-bonus").addEventListener("change", (e) => {
      state.includeBonus = e.target.checked;
      render();
    });

    $("toggle-directional").addEventListener("change", (e) => {
      state.showDirectional = e.target.checked;
      render();
    });

    $("global-search").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      if (state.activeView !== "compare" && state.activeView !== "map" && state.activeView !== "info") render();
    });

    $("btn-lang").addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      render();
    });

    $("btn-theme").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", state.theme);
      if (state.activeView === "map") render();
      else syncStaticLabels();
    });

    $("btn-modal").addEventListener("click", openModal);
    $("btn-close-modal").addEventListener("click", closeModal);
    $("scraper-modal").addEventListener("click", (e) => {
      if (e.target === $("scraper-modal")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    $("modal-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mtab]");
      if (!btn) return;
      const target = btn.dataset.mtab;
      document.querySelectorAll(".modal-tab").forEach((el) => {
        el.classList.toggle("active", el.dataset.mtab === target);
      });
      $("modal-tab-arch").classList.toggle("hidden", target !== "arch");
      $("modal-tab-live").classList.toggle("hidden", target !== "live");
    });

    $("btn-fetch-youbike").addEventListener("click", handleLiveYoubikeFetch);

    document.querySelector(".brand-group")?.addEventListener("click", () => { state.activeView = "map"; render(); });

    document.querySelectorAll("[data-open-info]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const focus = btn.dataset.openInfo;
        state.activeView = "info";
        render().then(() => {
          if (focus === "contact") {
            $("info-contact-anchor")?.scrollIntoView({ behavior: "smooth" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      });
    });
  }

  /* ---------- Bootstrap ---------- */
  async function init() {
    bindEvents();
    try {
      const [meta, summary] = await Promise.all([
        fetchJson("./data/meta.json"),
        fetchJson("./data/summary.json"),
      ]);
      state.meta = meta;
      state.summary = summary;
      $("loading-state").classList.add("hidden");
      await render();
    } catch (err) {
      showError(`${t().loadError} (${err.message})`);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();