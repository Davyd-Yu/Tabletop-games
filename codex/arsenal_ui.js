// Інтерактивний Арсенал BG3: Зачаровані стріли (32), Магічні сувої (0–9 + Епік) та Спецприйоми зброї BG3 (21 + 34 види зброї)
// Для Кодексу Триєдності

(function () {
  "use strict";

  const rootEl = document.getElementById("bg3-arsenal-root");
  const data = window.TRINITY_BG3_ARSENAL;
  if (!rootEl || !data) return;

  const {
    ARROWS_META,
    ARROWS,
    SCROLLS_META,
    SCROLL_TIERS,
    SCROLLS_CATALOG,
    WEAPON_ACTIONS_META,
    WEAPON_ACTIONS,
    BG3_WEAPONS,
    getArsenalIconSvg
  } = data;

  let activeTab = "arrows"; // arrows | scrolls | actions
  let arrowFilter = "all"; // all | regular | special | slaying | elemental | tactical | utility | unusable | unavailable
  let arrowQuery = "";

  let scrollFilter = "all"; // all | low (1-3) | mid (4-6) | high (9-12) | evocation | abjuration | ...
  let scrollQuery = "";

  let actionsView = "actions"; // actions | weapons
  let actionQuery = "";
  let highlightedActionId = null;

  const dcCalcState = {
    pb: 4,
    strMod: 4,
    dexMod: 3,
    spellDc: 16,
    gearDc: 1
  };

  function render() {
    rootEl.innerHTML = `
      <div class="arsenal-subtabs" role="tablist" aria-label="Підрозділи Арсеналу BG3">
        <button type="button" class="arsenal-tab-btn ${activeTab === "arrows" ? "active" : ""}" data-arsenal-tab="arrows">
          ${getArsenalIconSvg("arrow", "arrow_many_targets", "#f4d06f")}
          <span>Зачаровані стріли (${ARROWS.length})</span>
        </button>
        <button type="button" class="arsenal-tab-btn ${activeTab === "scrolls" ? "active" : ""}" data-arsenal-tab="scrolls">
          ${getArsenalIconSvg("scroll", "wish", "#38bdf8")}
          <span>Магічні сувої (${SCROLLS_CATALOG.length} + таблиця 0–Епік)</span>
        </button>
        <button type="button" class="arsenal-tab-btn ${activeTab === "actions" ? "active" : ""}" data-arsenal-tab="actions">
          ${getArsenalIconSvg("action", "cleave", "#fb7185")}
          <span>Спецприйоми та Зброя BG3 (${WEAPON_ACTIONS.length} / ${BG3_WEAPONS.length})</span>
        </button>
      </div>
      <div id="arsenal-tab-body" class="arsenal-tab-body"></div>
    `;

    renderTabBody();
    attachEvents();
  }

  function renderTabBody() {
    const body = document.getElementById("arsenal-tab-body");
    if (!body) return;

    if (activeTab === "arrows") {
      renderArrowsTab(body);
    } else if (activeTab === "scrolls") {
      renderScrollsTab(body);
    } else {
      renderActionsTab(body);
    }
  }

  function renderArrowsTab(container) {
    const filtered = ARROWS.filter((a) => {
      const matchCat =
        arrowFilter === "all" ||
        a.category === arrowFilter ||
        a.subtag === arrowFilter;
      const q = arrowQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.effect.toLowerCase().includes(q) ||
        a.damage.toLowerCase().includes(q) ||
        a.rarity.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    container.innerHTML = `
      <div class="arsenal-rules-row">
        <article class="calc-panel">
          <h4>Хоумбрю-крафт стріл (ДВ)</h4>
          <p>${ARROWS_META.craftingRule}</p>
        </article>
        <article class="calc-panel">
          <h4>Формула Slaying (2× / 4×)</h4>
          <p>${ARROWS_META.slayingFormula}</p>
        </article>
        <article class="calc-panel">
          <h4>Каскад «Багатьох цілей» &amp; Curving Shot</h4>
          <p>${ARROWS_META.manyTargetsRule}</p>
        </article>
      </div>

      <div class="toolbar">
        <div class="filter-tabs">
          <button type="button" class="tab-btn ${arrowFilter === "all" ? "active" : ""}" data-arr-f="all">Усі (${ARROWS.length})</button>
          <button type="button" class="tab-btn ${arrowFilter === "regular" ? "active" : ""}" data-arr-f="regular">Регулярні (21)</button>
          <button type="button" class="tab-btn ${arrowFilter === "slaying" ? "active" : ""}" data-arr-f="slaying">Вбивства (Slaying)</button>
          <button type="button" class="tab-btn ${arrowFilter === "elemental" ? "active" : ""}" data-arr-f="elemental">Стихійні</button>
          <button type="button" class="tab-btn ${arrowFilter === "tactical" ? "active" : ""}" data-arr-f="tactical">Тактичні</button>
          <button type="button" class="tab-btn ${arrowFilter === "special" ? "active" : ""}" data-arr-f="special">Спеціальні (2)</button>
          <button type="button" class="tab-btn ${arrowFilter === "unavailable" ? "active" : ""}" data-arr-f="unavailable">Вирізані (5)</button>
          <button type="button" class="tab-btn ${arrowFilter === "unusable" ? "active" : ""}" data-arr-f="unusable">Світу (4)</button>
        </div>
        <input id="arrow-search" class="search-input" type="search" placeholder="Пошук стріли (вогонь, дракон, рикошет)..." value="${arrowQuery.replace(/"/g, "&quot;")}" />
      </div>

      <div class="arsenal-grid">
        ${filtered
          .map(
            (a) => `
          <article class="arsenal-card" style="--ac:${a.color};">
            <div class="ac-head">
              <div class="ac-ico">${getArsenalIconSvg("arrow", a.id, a.color)}</div>
              <div>
                <h4 class="ac-title">${a.name}</h4>
                <div class="ac-badges">
                  <span class="meta-pill">${a.rarity}</span>
                  <span class="meta-pill">${a.saveAoe}</span>
                </div>
              </div>
            </div>
            <div class="ac-formula"><strong>Шкода:</strong> ${a.damage}</div>
            <p class="ac-desc">${a.effect}</p>
          </article>
        `
          )
          .join("") || `<div class="muted">Не знайдено стріл за вашим фільтром.</div>`}
      </div>
    `;
  }

  function renderScrollsTab(container) {
    const filtered = SCROLLS_CATALOG.filter((s) => {
      const matchF =
        scrollFilter === "all" ||
        (scrollFilter === "low" && s.level >= 1 && s.level <= 3) ||
        (scrollFilter === "mid" && s.level >= 4 && s.level <= 6) ||
        (scrollFilter === "high" && s.level >= 7) ||
        s.school === scrollFilter;
      const q = scrollQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.effect.toLowerCase().includes(q);
      return matchF && matchQ;
    });

    container.innerHTML = `
      <div class="arsenal-rules-row">
        <article class="calc-panel">
          <h4>Сувої в BG3 та Кодексі Триєдності</h4>
          <p>${SCROLLS_META.bg3Rule}</p>
        </article>
        <article class="calc-panel">
          <h4>Стандарт D&amp;D 5e [2024]</h4>
          <p>${SCROLLS_META.d2024Rule}</p>
        </article>
        <article class="calc-panel">
          <h4>Час застосування й Епічні сувої</h4>
          <p>${SCROLLS_META.castingRule}</p>
        </article>
      </div>

      <div class="calc-panel scroll-tier-panel">
        <h4>Таблиця параметрів Магічних сувоїв (Замовляння – 9 коло + Epic Legacy I–III)</h4>
        <div class="table-scroll">
          <table class="bg3-weapon-table">
            <thead>
              <tr>
                <th>Рівень заклинання</th>
                <th>Рідкість сувою</th>
                <th>Save DC сувою</th>
                <th>Атака закл.</th>
                <th>Ціна / Вартість</th>
                <th>Час крафту</th>
              </tr>
            </thead>
            <tbody>
              ${SCROLL_TIERS.map(
                (t) => `
                <tr>
                  <td><strong>${t.tier}</strong></td>
                  <td>${t.rarity}</td>
                  <td>DC ${t.saveDc}</td>
                  <td>${t.attack}</td>
                  <td>${t.cost}</td>
                  <td>${t.craft}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="toolbar">
        <div class="filter-tabs">
          <button type="button" class="tab-btn ${scrollFilter === "all" ? "active" : ""}" data-scr-f="all">Усі (${SCROLLS_CATALOG.length})</button>
          <button type="button" class="tab-btn ${scrollFilter === "low" ? "active" : ""}" data-scr-f="low">1–3 кола</button>
          <button type="button" class="tab-btn ${scrollFilter === "mid" ? "active" : ""}" data-scr-f="mid">4–6 кола</button>
          <button type="button" class="tab-btn ${scrollFilter === "high" ? "active" : ""}" data-scr-f="high">9 / Епічні</button>
          <button type="button" class="tab-btn ${scrollFilter === "evocation" ? "active" : ""}" data-scr-f="evocation">Втілення</button>
          <button type="button" class="tab-btn ${scrollFilter === "abjuration" ? "active" : ""}" data-scr-f="abjuration">Огородження</button>
          <button type="button" class="tab-btn ${scrollFilter === "conjuration" ? "active" : ""}" data-scr-f="conjuration">Виклик</button>
        </div>
        <input id="scroll-search" class="search-input" type="search" placeholder="Пошук сувою (щит, блискавка, бажання)..." value="${scrollQuery.replace(/"/g, "&quot;")}" />
      </div>

      <div class="arsenal-grid">
        ${filtered
          .map(
            (s) => `
          <article class="arsenal-card" style="--ac:${s.color};">
            <div class="ac-head">
              <div class="ac-ico">${getArsenalIconSvg("scroll", s.id, s.color)}</div>
              <div>
                <h4 class="ac-title">${s.name}</h4>
                <div class="ac-badges">
                  <span class="meta-pill">${s.level >= 10 ? `Епічний ${s.level - 9} р.` : `${s.level} коло`}</span>
                  <span class="meta-pill">${s.castingTime}</span>
                  <span class="meta-pill">${s.range}</span>
                  <span class="meta-pill">${s.costGp.toLocaleString("uk-UA")} зм</span>
                </div>
              </div>
            </div>
            <div class="ac-formula"><strong>Рідкість:</strong> ${s.rarity} • <strong>Школа:</strong> ${s.school}</div>
            <p class="ac-desc">${s.effect}</p>
          </article>
        `
          )
          .join("") || `<div class="muted">Не знайдено сувоїв за вашим фільтром.</div>`}
      </div>
    `;
  }

  function renderActionsTab(container) {
    const maxPhys = Math.max(dcCalcState.strMod, dcCalcState.dexMod);
    const baseDc = 8 + dcCalcState.pb + maxPhys + dcCalcState.gearDc;
    const stdDc = baseDc + 2;
    const hybridDc = Math.max(dcCalcState.spellDc, baseDc + 2);

    const actionById = new Map(WEAPON_ACTIONS.map((a) => [a.id, a]));
    const q = actionQuery.trim().toLowerCase();

    const filteredActions = WEAPON_ACTIONS.filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.weapons.toLowerCase().includes(q) ||
        a.effect.toLowerCase().includes(q)
    );

    const filteredWeapons = BG3_WEAPONS.filter((w) => {
      if (!q) return true;
      const actNames = w.actionIds.map((id) => (actionById.get(id) ? actionById.get(id).name : "")).join(" ");
      return (
        w.name.toLowerCase().includes(q) ||
        w.cat.toLowerCase().includes(q) ||
        w.props.toLowerCase().includes(q) ||
        actNames.toLowerCase().includes(q)
      );
    });

    container.innerHTML = `
      <div class="arsenal-rules-row">
        <article class="calc-panel">
          <h4>Математика Weapon Action DC</h4>
          <p>${WEAPON_ACTIONS_META.dcFormula}</p>
        </article>
        <article class="calc-panel">
          <h4>Hybrid DC &amp; Влучання</h4>
          <p>${WEAPON_ACTIONS_META.hybridDcFormula}<br/><strong>Атака:</strong> ${WEAPON_ACTIONS_META.attackFormula}</p>
        </article>
        <article class="calc-panel">
          <h4>Перезарядка та Економіка рук</h4>
          <p>${WEAPON_ACTIONS_META.economyRule}</p>
        </article>
      </div>

      <div class="calc-panel dc-calc-box">
        <div class="dc-calc-top">
          <div>
            <h4>Калькулятор Weapon Action DC &amp; Hybrid DC</h4>
            <p class="muted">Налаштуйте параметри бійця (включно з Епічним БМ +9 та статами до 30):</p>
          </div>
          <div class="dc-readouts">
            <div class="dc-badge"><span>Базовий DC (+0)</span><strong id="dc-out-base">${baseDc}</strong></div>
            <div class="dc-badge is-gold"><span>Стандартний DC (+2)</span><strong id="dc-out-std">${stdDc}</strong></div>
            <div class="dc-badge is-teal"><span>Hybrid DC</span><strong id="dc-out-hyb">${hybridDc}</strong></div>
          </div>
        </div>
        <div class="dc-calc-grid">
          <label>БМ (Proficiency)<input type="number" id="dc-in-pb" min="2" max="12" value="${dcCalcState.pb}" /></label>
          <label>Мод. СИЛ<input type="number" id="dc-in-str" min="-5" max="12" value="${dcCalcState.strMod}" /></label>
          <label>Мод. СПР<input type="number" id="dc-in-dex" min="-5" max="12" value="${dcCalcState.dexMod}" /></label>
          <label>Spell Save DC<input type="number" id="dc-in-spell" min="8" max="40" value="${dcCalcState.spellDc}" /></label>
          <label>Бонус DC предметів<input type="number" id="dc-in-gear" min="0" max="10" value="${dcCalcState.gearDc}" /></label>
        </div>
      </div>

      <div class="toolbar">
        <div class="filter-tabs">
          <button type="button" class="tab-btn ${actionsView === "actions" ? "active" : ""}" data-act-view="actions">Спецприйоми (${WEAPON_ACTIONS.length})</button>
          <button type="button" class="tab-btn ${actionsView === "weapons" ? "active" : ""}" data-act-view="weapons">Реєстр 34 видів зброї BG3</button>
        </div>
        <input id="action-search" class="search-input" type="search" placeholder="${actionsView === "actions" ? "Пошук прийому (Cleave, Dazed, молот)..." : "Пошук зброї або прийому..."}" value="${actionQuery.replace(/"/g, "&quot;")}" />
      </div>

      ${
        actionsView === "actions"
          ? `<div class="arsenal-grid">
              ${filteredActions
                .map((a) => {
                  const effDc =
                    a.dcInherent === "hybrid"
                      ? `Hybrid DC = ${hybridDc}`
                      : a.dcInherent === 2
                      ? `DC ${stdDc}`
                      : a.dcInherent === 0
                      ? `DC ${baseDc}`
                      : "Без DC";
                  const isHi = highlightedActionId === a.id ? " is-highlighted-card" : "";
                  return `
                    <article class="arsenal-card${isHi}" id="act-card-${a.id}" style="--ac:${a.color};">
                      <div class="ac-head">
                        <div class="ac-ico">${getArsenalIconSvg("action", a.id, a.color)}</div>
                        <div>
                          <h4 class="ac-title">${a.name}</h4>
                          <div class="ac-badges">
                            <span class="meta-pill">${a.cost}</span>
                            <span class="meta-pill">${effDc}</span>
                          </div>
                        </div>
                      </div>
                      <div class="ac-formula"><strong>Зброя:</strong> ${a.weapons}</div>
                      <div class="ac-formula"><strong>Шкода:</strong> ${a.damageFormula} • <strong>Сейв:</strong> ${a.saveDc}</div>
                      <p class="ac-desc">${a.effect}</p>
                    </article>
                  `;
                })
                .join("") || `<div class="muted">Не знайдено прийомів.</div>`}
            </div>`
          : `<div class="calc-panel">
              <div class="table-scroll">
                <table class="bg3-weapon-table">
                  <thead>
                    <tr>
                      <th>Зброя (UA / EN)</th>
                      <th>Категорія</th>
                      <th>Базова шкода</th>
                      <th>Властивості (у фт)</th>
                      <th>Базові спецприйоми (натисніть для перегляду)</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredWeapons
                      .map(
                        (w) => `
                      <tr>
                        <td><strong>${w.name}</strong></td>
                        <td>${w.cat}</td>
                        <td>${w.damage}</td>
                        <td>${w.props}</td>
                        <td>
                          <div class="wpn-act-pills">
                            ${
                              w.actionIds.length
                                ? w.actionIds
                                    .map((aid) => {
                                      const act = actionById.get(aid);
                                      return `<button type="button" class="wpn-act-link" data-jump-action="${aid}">${act ? act.name : aid}</button>`;
                                    })
                                    .join("")
                                : `<span class="muted">Немає базових прийомів</span>`
                            }
                          </div>
                        </td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>`
      }
    `;
  }

  function updateDcReadoutsOnly() {
    const maxPhys = Math.max(dcCalcState.strMod, dcCalcState.dexMod);
    const baseDc = 8 + dcCalcState.pb + maxPhys + dcCalcState.gearDc;
    const stdDc = baseDc + 2;
    const hybridDc = Math.max(dcCalcState.spellDc, baseDc + 2);
    const elBase = document.getElementById("dc-out-base");
    const elStd = document.getElementById("dc-out-std");
    const elHyb = document.getElementById("dc-out-hyb");
    if (elBase) elBase.textContent = baseDc;
    if (elStd) elStd.textContent = stdDc;
    if (elHyb) elHyb.textContent = hybridDc;
  }

  function attachEvents() {
    rootEl.addEventListener("click", (ev) => {
      const tabBtn = ev.target.closest("[data-arsenal-tab]");
      if (tabBtn) {
        activeTab = tabBtn.dataset.arsenalTab;
        highlightedActionId = null;
        render();
        return;
      }

      const arrBtn = ev.target.closest("[data-arr-f]");
      if (arrBtn) {
        arrowFilter = arrBtn.dataset.arrF;
        renderTabBody();
        return;
      }

      const scrBtn = ev.target.closest("[data-scr-f]");
      if (scrBtn) {
        scrollFilter = scrBtn.dataset.scrF;
        renderTabBody();
        return;
      }

      const viewBtn = ev.target.closest("[data-act-view]");
      if (viewBtn) {
        actionsView = viewBtn.dataset.actView;
        highlightedActionId = null;
        renderTabBody();
        return;
      }

      const jumpAct = ev.target.closest("[data-jump-action]");
      if (jumpAct) {
        highlightedActionId = jumpAct.dataset.jumpAction;
        actionsView = "actions";
        actionQuery = "";
        renderTabBody();
        const target = document.getElementById(`act-card-${highlightedActionId}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    rootEl.addEventListener("input", (ev) => {
      const t = ev.target;
      if (t.id === "arrow-search") {
        const pos = t.selectionStart;
        arrowQuery = t.value;
        renderTabBody();
        const restored = document.getElementById("arrow-search");
        if (restored) {
          restored.focus();
          restored.setSelectionRange(pos, pos);
        }
        return;
      }
      if (t.id === "scroll-search") {
        const pos = t.selectionStart;
        scrollQuery = t.value;
        renderTabBody();
        const restored = document.getElementById("scroll-search");
        if (restored) {
          restored.focus();
          restored.setSelectionRange(pos, pos);
        }
        return;
      }
      if (t.id === "action-search") {
        const pos = t.selectionStart;
        actionQuery = t.value;
        renderTabBody();
        const restored = document.getElementById("action-search");
        if (restored) {
          restored.focus();
          restored.setSelectionRange(pos, pos);
        }
        return;
      }
      if (t.id && t.id.startsWith("dc-in-")) {
        const val = parseInt(t.value, 10) || 0;
        if (t.id === "dc-in-pb") dcCalcState.pb = val;
        if (t.id === "dc-in-str") dcCalcState.strMod = val;
        if (t.id === "dc-in-dex") dcCalcState.dexMod = val;
        if (t.id === "dc-in-spell") dcCalcState.spellDc = val;
        if (t.id === "dc-in-gear") dcCalcState.gearDc = val;
        updateDcReadoutsOnly();
      }
    });
  }

  render();
})();
