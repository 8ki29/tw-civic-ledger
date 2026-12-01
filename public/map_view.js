/* CivicLedger v2.2 — Stylized 2.5D Blocky SVG Taiwan Map Selector */
(() => {
  "use strict";

  const BASE_COUNTIES = [
    { id: "mat", zh: "連江縣（馬祖）", en: "Matsu", pts: "56,74 82,70 84,88 58,92" },
    { id: "kin", zh: "金門縣", en: "Kinmen", pts: "44,142 78,138 82,160 48,164" },
    { id: "kee", zh: "基隆市", en: "Keelung", pts: "332,46 354,60 336,74 322,64" },
    { id: "ila", zh: "宜蘭縣", en: "Yilan", pts: "364,104 352,168 284,186 284,154 310,124" },
    { id: "hsz", zh: "新竹縣市", en: "Hsinchu", pts: "216,96 252,134 284,154 268,186 232,164 196,126" },
    { id: "mia", zh: "苗栗縣", en: "Miaoli", pts: "196,126 232,164 268,186 242,202 158,196 174,166" },
    { id: "hua", zh: "花蓮縣", en: "Hualien", pts: "352,168 334,228 316,296 302,344 260,336 248,246 284,224 284,186" },
    { id: "cha", zh: "彰化縣", en: "Changhua", pts: "146,236 194,254 186,294 128,284" },
    { id: "nan", zh: "南投縣", en: "Nantou", pts: "194,254 248,246 260,336 206,334 186,294" },
    { id: "yun", zh: "雲林縣", en: "Yunlin", pts: "128,284 186,294 186,324 114,322" },
    { id: "pen", zh: "澎湖縣", en: "Penghu", pts: "62,318 86,314 90,342 66,346" },
    { id: "cyi", zh: "嘉義縣市", en: "Chiayi", pts: "114,322 186,324 206,334 260,336 220,368 116,356" },
    { id: "ttt", zh: "臺東縣", en: "Taitung", pts: "302,344 284,404 256,464 234,424 268,366 260,336" },
    { id: "pif", zh: "屏東縣", en: "Pingtung", pts: "174,474 234,424 256,464 236,522 222,534 202,516" },
  ];

  /* 六都 2.5D 立體區塊幾何與引線標籤座標（依由北到南繪製，臺北浮於新北盆地內） */
  const SIX_CITY_SHAPES = [
    {
      id: "ntp",
      extrude: 11,
      pts: "295,38 332,46 336,74 354,60 378,76 364,104 310,124 274,108 242,72 266,58",
      dot: [346, 94],
      pill: [430, 102],
    },
    {
      id: "tpe",
      extrude: 15,
      pts: "294,54 322,58 326,84 302,94 284,80",
      dot: [306, 74],
      pill: [430, 46],
    },
    {
      id: "tao",
      extrude: 11,
      pts: "242,72 274,108 310,124 284,154 252,134 216,96",
      dot: [256, 114],
      pill: [108, 104],
    },
    {
      id: "txg",
      extrude: 11,
      pts: "158,196 242,202 268,186 284,186 284,224 248,246 194,254 146,236",
      dot: [212, 222],
      pill: [76, 222],
    },
    {
      id: "tnn",
      extrude: 11,
      pts: "116,356 220,368 192,414 126,422 112,386",
      dot: [158, 390],
      pill: [66, 390],
    },
    {
      id: "khh",
      extrude: 11,
      pts: "126,422 192,414 220,368 260,336 268,366 234,424 174,474 148,456",
      dot: [192, 430],
      pill: [396, 444],
    },
  ];

  const PALETTES = {
    party: {
      KMT: { top: "#2563eb", side: "#1e3a8a", text: "#ffffff" },
      DPP: { top: "#16a34a", side: "#14532d", text: "#ffffff" },
      TPP: { top: "#28c8c8", side: "#0f766e", text: "#0f172a" },
      IND: { top: "#64748b", side: "#334155", text: "#ffffff" },
    },
    completion: {
      high: { top: "#16a34a", side: "#14532d", text: "#ffffff" },
      mid: { top: "#0284c7", side: "#075985", text: "#ffffff" },
      low: { top: "#d97706", side: "#92400e", text: "#ffffff" },
      na: { top: "#64748b", side: "#334155", text: "#ffffff" },
    },
  };

  const MAP_I18N = {
    zh: {
      title: "臺灣六都施政對帳入口（2.5D 互動地圖）",
      subtitle: "無預設偏重單一縣市——直接點選你想查帳的城市，或切換色階比較完成度與 2026 政黨版圖。",
      modes: {
        completion: "📊 政見完成度熱圖（無黨派色）",
        term1_party: "🗳️ 2022–26 執政黨色",
        term2_party: "✨ 2026–30 新任黨色",
      },
      legendCompletion: [
        { color: "#16a34a", label: "≥ 80% 高完成度" },
        { color: "#0284c7", label: "60–79% 推進中" },
        { color: "#d97706", label: "< 60% 落後／待補" },
        { color: "#cbd5e1", label: "非六都（未來擴充）" },
      ],
      legendParty: [
        { color: "#2563eb", label: "國民黨 KMT" },
        { color: "#16a34a", label: "民進黨 DPP" },
        { color: "#28c8c8", label: "民眾黨 TPP" },
        { color: "#cbd5e1", label: "非六都（未來擴充）" },
      ],
      hoverHint: "點擊地圖區塊或下方卡片，直接進入該市對帳單",
      avgLabel: "2022–26 可量化平均進度",
      term1Label: "2022–26 考核",
      term2Label: "2026–30 新任",
      countsFmt: (c) => `任期政見 ${c.term1} · 新任 ${c.term2} · 政見外 ${c.bonus} · 爭議 ${c.controversies}`,
      enterBtn: "進入此城市查帳 ➔",
      comingTitle: "未來擴充縣市",
      comingDesc: "目前已優先上線六都對帳資料；此縣市將於下一階段匯入中選會選舉公報與審計部決算後開放。",
      quickListTitle: "六都總覽快選",
      compareCta: "🏆 直接看六都社宅排行比較 ➔",
      flipBadge: "政黨輪替",
    },
    en: {
      title: "Taiwan 6-City Civic Ledger Map (2.5D Selector)",
      subtitle: "Zero Taipei-first default bias — click any municipality to inspect receipts, or toggle color modes.",
      modes: {
        completion: "📊 Completion Heatmap (Neutral)",
        term1_party: "🗳️ 2022–26 Term 1 Party",
        term2_party: "✨ 2026–30 Term 2 Elect",
      },
      legendCompletion: [
        { color: "#16a34a", label: "≥ 80% High" },
        { color: "#0284c7", label: "60–79% Active" },
        { color: "#d97706", label: "< 60% Lagging" },
        { color: "#cbd5e1", label: "Other Counties (Soon)" },
      ],
      legendParty: [
        { color: "#2563eb", label: "KMT" },
        { color: "#16a34a", label: "DPP" },
        { color: "#28c8c8", label: "TPP" },
        { color: "#cbd5e1", label: "Other Counties (Soon)" },
      ],
      hoverHint: "Click any 2.5D block or scorecard below to open that city's ledger",
      avgLabel: "2022–26 Quantifiable Avg.",
      term1Label: "2022–26 Audit",
      term2Label: "2026–30 Elect",
      countsFmt: (c) => `Term1 ${c.term1} · Term2 ${c.term2} · Bonus ${c.bonus} · Issues ${c.controversies}`,
      enterBtn: "Open City Ledger ➔",
      comingTitle: "Coming Soon",
      comingDesc: "The 6 Special Municipalities are live first. Remaining 16 counties will be added via CEC bulletins & audit reports.",
      quickListTitle: "6-City Quick Directory",
      compareCta: "🏆 Open 6-City Housing Leaderboard ➔",
      flipBadge: "Flip",
    },
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parsePts(str) {
    return str.trim().split(/\s+/).map((pair) => {
      const [x, y] = pair.split(",").map(Number);
      return [x, y];
    });
  }

  function formatPts(arr) {
    return arr.map(([x, y]) => `${x},${y}`).join(" ");
  }

  /* 產生 2.5D 實心擠出稜柱 SVG（側面牆＋頂面） */
  function buildExtrudedGroup({ id, pts, extrude, topFill, sideFill, cls, labelAttrs }) {
    const coords = parsePts(pts);
    const bottomCoords = coords.map(([x, y]) => [x, y + extrude]);

    const skirts = coords
      .map((p1, idx) => {
        const p2 = coords[(idx + 1) % coords.length];
        const b2 = bottomCoords[(idx + 1) % coords.length];
        const b1 = bottomCoords[idx];
        return `<polygon points="${formatPts([p1, p2, b2, b1])}" fill="${sideFill}" stroke="${sideFill}" stroke-width="0.6" />`;
      })
      .join("");

    return `
      <g class="${cls}" data-map-id="${esc(id)}" ${labelAttrs || ""}>
        <polygon points="${formatPts(bottomCoords)}" fill="${sideFill}" />
        ${skirts}
        <polygon class="map-top-face" points="${formatPts(coords)}" fill="${topFill}" />
      </g>
    `;
  }

  function getCityPalette(city, mode) {
    if (mode === "term1_party") {
      return PALETTES.party[city.term1_mayor?.party] || PALETTES.party.IND;
    }
    if (mode === "term2_party") {
      return PALETTES.party[city.term2_mayor?.party] || PALETTES.party.IND;
    }
    const pct = city.term1_avg_pct;
    if (typeof pct !== "number") return PALETTES.completion.na;
    if (pct >= 80) return PALETTES.completion.high;
    if (pct >= 60) return PALETTES.completion.mid;
    return PALETTES.completion.low;
  }

  function render({ container, summary, lang, theme, colorMode, hoverId, onSelectCity, onChangeMode, onHover, onOpenCompare }) {
    const dict = MAP_I18N[lang] || MAP_I18N.zh;
    const cities = summary?.cities || [];
    const cityMap = new Map(cities.map((c) => [c.id, c]));

    const baseTop = theme === "dark" ? "#1e293b" : "#e2e8f0";
    const baseSide = theme === "dark" ? "#0f172a" : "#cbd5e1";

    const baseSvgs = BASE_COUNTIES.map((b) =>
      buildExtrudedGroup({
        id: b.id,
        pts: b.pts,
        extrude: 5,
        topFill: baseTop,
        sideFill: baseSide,
        cls: "map-region map-base-county",
        labelAttrs: `data-county-name="${esc(lang === "zh" ? b.zh : b.en)}"`,
      })
    ).join("");

    const sixSvgs = SIX_CITY_SHAPES.map((s) => {
      const city = cityMap.get(s.id);
      if (!city) return "";
      const pal = getCityPalette(city, colorMode);
      const isHovered = hoverId === s.id;
      return buildExtrudedGroup({
        id: s.id,
        pts: s.pts,
        extrude: s.extrude,
        topFill: pal.top,
        sideFill: pal.side,
        cls: `map-region map-six-city ${isHovered ? "is-hovered" : ""}`,
        labelAttrs: `role="button" tabindex="0" aria-label="${esc(city.name[lang] || city.name.zh)}"`,
      });
    }).join("");

    const calloutSvgs = SIX_CITY_SHAPES.map((s) => {
      const city = cityMap.get(s.id);
      if (!city) return "";
      const pal = getCityPalette(city, colorMode);
      const name = city.name[lang] || city.name.zh;
      const pctText = typeof city.term1_avg_pct === "number" ? `${city.term1_avg_pct}%` : "N/A";
      const [dx, dy] = s.dot;
      const [px, py] = s.pill;
      const pillW = lang === "zh" ? 116 : 126;
      const pillH = 26;
      const rx = px - pillW / 2;
      const ry = py - pillH / 2;
      const isHovered = hoverId === s.id;

      return `
        <g class="map-callout ${isHovered ? "is-hovered" : ""}" data-map-id="${esc(s.id)}" role="button" tabindex="0">
          <line x1="${dx}" y1="${dy}" x2="${px}" y2="${py}" class="map-leader-line" />
          <circle cx="${dx}" cy="${dy}" r="3.5" fill="#ffffff" stroke="${pal.side}" stroke-width="2" />
          <rect x="${rx}" y="${ry}" width="${pillW}" height="${pillH}" rx="7" class="map-pill-bg" />
          <circle cx="${rx + 12}" cy="${py}" r="4.5" fill="${pal.top}" />
          <text x="${rx + 22}" y="${py + 4}" class="map-pill-text">${esc(name)}</text>
          <text x="${rx + pillW - 8}" y="${py + 4}" text-anchor="end" class="map-pill-pct">${esc(pctText)}</text>
        </g>
      `;
    }).join("");

    const legendList = colorMode === "completion" ? dict.legendCompletion : dict.legendParty;
    const legendHtml = legendList
      .map(
        (l) => `<span class="map-legend-item"><i style="background:${l.color}"></i>${esc(l.label)}</span>`
      )
      .join("");

    const modeButtons = Object.entries(dict.modes)
      .map(
        ([k, lbl]) =>
          `<button type="button" class="sub-tab ${colorMode === k ? "active" : ""}" data-map-mode="${k}">${esc(lbl)}</button>`
      )
      .join("");

    const activeCity = cityMap.get(hoverId);
    const activeBase = BASE_COUNTIES.find((b) => b.id === hoverId);
    let inspectorHtml = "";

    if (activeCity) {
      const pal = getCityPalette(activeCity, colorMode);
      const pct = activeCity.term1_avg_pct ?? 0;
      const flip =
        activeCity.transition_type === "flip"
          ? `<span class="flip-dot-tag">${esc(dict.flipBadge)}</span>`
          : "";
      inspectorHtml = `
        <div class="map-inspector-card">
          <div class="map-insp-head">
            <div>
              <div class="hero-title-row">
                <h3>${esc(activeCity.name[lang] || activeCity.name.zh)}</h3>
                <span class="hero-code">${esc(activeCity.code)}</span>
                ${flip}
              </div>
              <div class="muted-text" style="margin-top:4px;">${esc(dict.countsFmt(activeCity.counts))}</div>
            </div>
            <div class="map-insp-pct" style="color:${pal.top}">${pct}%</div>
          </div>
          <div class="progress-track" style="margin:10px 0;">
            <div class="progress-fill" style="width:${Math.min(100, pct)}%;background:${pal.top}"></div>
          </div>
          <div class="map-insp-mayors">
            <div><strong>${esc(dict.term1Label)}:</strong> <span class="party-dot party-${activeCity.term1_mayor.party}"></span> ${esc(activeCity.term1_mayor[lang] || activeCity.term1_mayor.zh)}</div>
            <div><strong>${esc(dict.term2Label)}:</strong> <span class="party-dot party-${activeCity.term2_mayor.party}"></span> ${esc(activeCity.term2_mayor[lang] || activeCity.term2_mayor.zh)}</div>
          </div>
          <button type="button" class="primary-btn" style="width:100%;margin-top:12px;" data-enter-city="${esc(activeCity.id)}">
            ${esc(dict.enterBtn)}
          </button>
        </div>
      `;
    } else if (activeBase) {
      inspectorHtml = `
        <div class="map-inspector-card">
          <span class="badge">${esc(dict.comingTitle)}</span>
          <h3 style="margin:8px 0 6px;">${esc(lang === "zh" ? activeBase.zh : activeBase.en)}</h3>
          <p class="muted-text">${esc(dict.comingDesc)}</p>
        </div>
      `;
    } else {
      inspectorHtml = `
        <div class="map-inspector-card muted-center">
          <div style="font-size:1.4rem;margin-bottom:4px;">🗺️</div>
          <p class="muted-text">${esc(dict.hoverHint)}</p>
        </div>
      `;
    }

    const quickCards = cities
      .map((c) => {
        const pal = getCityPalette(c, colorMode);
        const pct = typeof c.term1_avg_pct === "number" ? `${c.term1_avg_pct}%` : "N/A";
        const flip =
          c.transition_type === "flip"
            ? `<span class="flip-dot-tag">${esc(dict.flipBadge)}</span>`
            : "";
        return `
          <button type="button" class="map-quick-card ${hoverId === c.id ? "is-hovered" : ""}" data-quick-city="${esc(c.id)}">
            <div class="map-qc-top">
              <span><strong>${esc(c.name[lang] || c.name.zh)}</strong> ${flip}</span>
              <span class="mono-muted" style="color:${pal.top};font-weight:800;">${esc(pct)}</span>
            </div>
            <div class="map-qc-sub">
              <span class="party-dot party-${c.term1_mayor.party}"></span>
              ${esc(c.short_mayor[lang] || c.short_mayor.zh)}
            </div>
            <div class="cat-bar-track" style="margin-top:6px;margin-bottom:0;">
              <div class="cat-bar-fill" style="width:${c.term1_avg_pct ?? 0}%;background:${pal.top}"></div>
            </div>
          </button>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="map-header">
        <div>
          <h2>${esc(dict.title)}</h2>
          <p class="muted-text">${esc(dict.subtitle)}</p>
        </div>
        <div class="metric-pills">${modeButtons}</div>
      </div>

      <div class="map-layout">
        <div class="map-canvas-card">
          <div class="map-legend-bar">${legendHtml}</div>
          <svg class="taiwan-svg" viewBox="0 0 500 560" role="img" aria-label="Taiwan 2.5D Interactive Map">
            ${baseSvgs}
            ${sixSvgs}
            ${calloutSvgs}
          </svg>
        </div>

        <div class="map-side-panel">
          ${inspectorHtml}
          <div class="map-quick-section">
            <div class="section-mini-head">
              <span>${esc(dict.quickListTitle)}</span>
              <span class="mono-muted">6 / 22</span>
            </div>
            <div class="map-quick-grid">${quickCards}</div>
            <button type="button" class="ctrl-btn" style="width:100%;margin-top:10px;" data-open-compare="1">
              ${esc(dict.compareCta)}
            </button>
          </div>
        </div>
      </div>
    `;

    /* 事件綁定（點擊進城市、滑入預覽） */
    container.querySelectorAll("[data-map-mode]").forEach((btn) => {
      btn.addEventListener("click", () => onChangeMode(btn.dataset.mapMode));
    });
    container.querySelectorAll(".map-six-city, .map-callout").forEach((el) => {
      const id = el.dataset.mapId;
      el.addEventListener("mouseenter", () => { if (hoverId !== id) onHover(id); });
      el.addEventListener("click", () => onSelectCity(id));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelectCity(id); }
      });
    });
    container.querySelectorAll(".map-base-county").forEach((el) => {
      const id = el.dataset.mapId;
      el.addEventListener("mouseenter", () => { if (hoverId !== id) onHover(id); });
    });
    container.querySelectorAll("[data-quick-city]").forEach((btn) => {
      const id = btn.dataset.quickCity;
      btn.addEventListener("mouseenter", () => { if (hoverId !== id) onHover(id); });
      btn.addEventListener("click", () => onSelectCity(id));
    });
    const enterBtn = container.querySelector("[data-enter-city]");
    if (enterBtn) {
      enterBtn.addEventListener("click", () => onSelectCity(enterBtn.dataset.enterCity));
    }
    const cmpBtn = container.querySelector("[data-open-compare]");
    if (cmpBtn) cmpBtn.addEventListener("click", onOpenCompare);
  }

  window.CivicMapView = { render };
})();