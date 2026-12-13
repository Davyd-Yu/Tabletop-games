// Кодекс Триєдності — загальна інтерактивна логіка сайту
(function () {
  "use strict";

  const DATA = window.TRINITY_DATA;
  const SVG = window.TRINITY_SVG;
  if (!DATA) return;

  const EDITION_LABELS = {
    r2014: { label: "D&D 2014", pill: "ed-2014" },
    r2024: { label: "D&D 2024", pill: "ed-2024" },
    bg3: { label: "BG3 (Patch 8)", pill: "ed-bg3" },
    epic: { label: "Epic Legacy (21–30)", pill: "ed-epic" }
  };

  const SPELL_SLOTS_TABLE = {
    0:  [0,0,0,0,0,0,0,0,0],
    1:  [2,0,0,0,0,0,0,0,0],
    2:  [3,0,0,0,0,0,0,0,0],
    3:  [4,2,0,0,0,0,0,0,0],
    4:  [4,3,0,0,0,0,0,0,0],
    5:  [4,3,2,0,0,0,0,0,0],
    6:  [4,3,3,0,0,0,0,0,0],
    7:  [4,3,3,1,0,0,0,0,0],
    8:  [4,3,3,2,0,0,0,0,0],
    9:  [4,3,3,3,1,0,0,0,0],
    10: [4,3,3,3,2,0,0,0,0],
    11: [4,3,3,3,2,1,0,0,0],
    12: [4,3,3,3,2,1,0,0,0],
    13: [4,3,3,3,2,1,1,0,0],
    14: [4,3,3,3,2,1,1,0,0],
    15: [4,3,3,3,2,1,1,1,0],
    16: [4,3,3,3,2,1,1,1,0],
    17: [4,3,3,3,2,1,1,1,1],
    18: [4,3,3,3,3,1,1,1,1],
    19: [4,3,3,3,3,2,1,1,1],
    20: [4,3,3,3,3,2,2,1,1]
  };

  function getPactMagic(warlockLevel) {
    if (warlockLevel <= 0) return { slots: 0, slotLevel: 0 };
    const slots = warlockLevel === 1 ? 1 : warlockLevel <= 10 ? 2 : warlockLevel <= 16 ? 3 : 4;
    const slotLevel = Math.min(5, Math.ceil(warlockLevel / 2));
    return { slots, slotLevel };
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const THEME_PARTICLES = {
    obsidian_gold:   ["rgba(212,175,55,", "rgba(46,196,182,", "rgba(184,51,54,"],
    crimson_shadow:  ["rgba(225,29,72,",  "rgba(244,63,94,",  "rgba(226,232,240,"],
    astral_weave:    ["rgba(56,189,248,", "rgba(168,85,247,", "rgba(165,243,252,"],
    emerald_feywild: ["rgba(16,185,129,", "rgba(234,179,8,",  "rgba(110,231,183,"]
  };
  let activeThemeId = "obsidian_gold";

  function initThemeSwitcher() {
    const btns = document.querySelectorAll(".theme-dot-btn");
    const apply = (themeId) => {
      activeThemeId = THEME_PARTICLES[themeId] ? themeId : "obsidian_gold";
      if (activeThemeId === "obsidian_gold") delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = activeThemeId;
      btns.forEach(b => b.classList.toggle("active", b.dataset.setTheme === activeThemeId));
      try { localStorage.setItem("trinity_site_theme", activeThemeId); } catch {}
    };

    let saved = "obsidian_gold";
    try { saved = localStorage.getItem("trinity_site_theme") || "obsidian_gold"; } catch {}
    apply(saved);

    btns.forEach(btn => {
      btn.addEventListener("click", () => apply(btn.dataset.setTheme));
    });
  }

  // 1. Тематичний Canvas (унікальна фізика і форма частинок під кожну з 4 тем)
  function initEmberCanvas() {
    const canvas = document.getElementById("ember-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = 48;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function spawnParticle(randomY) {
      const colors = THEME_PARTICLES[activeThemeId] || THEME_PARTICLES.obsidian_gold;
      const fromTop = activeThemeId === "crimson_shadow";
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : (fromTop ? -12 : height + 12),
        r: 1.0 + Math.random() * 2.5,
        vy: 0.22 + Math.random() * 0.58,
        vx: (Math.random() - 0.5) * 0.34,
        alpha: 0.24 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    }

    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < COUNT; i++) particles.push(spawnParticle(true));

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const isAstral = activeThemeId === "astral_weave";
      const isCrimson = activeThemeId === "crimson_shadow";
      const isFey = activeThemeId === "emerald_feywild";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.028;
        p.rot += 0.015;
        if (isCrimson) {
          p.y += p.vy * 1.15;
          p.x += p.vx + Math.cos(p.phase) * 0.25;
          if (p.y > height + 14) { particles[i] = spawnParticle(false); continue; }
        } else {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(p.y * 0.014 + p.phase) * (isFey ? 0.35 : 0.16);
          if (p.y < -14) { particles[i] = spawnParticle(false); continue; }
        }

        const pulseA = isFey ? Math.max(0.15, Math.min(0.88, p.alpha + Math.sin(p.phase * 2) * 0.26)) : p.alpha;
        ctx.save();
        ctx.translate(p.x, p.y);
        if (isCrimson) {
          // Гострі багряні рубінові уламки (ромби)
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.moveTo(0, -p.r * 1.9);
          ctx.lineTo(p.r * 1.1, 0);
          ctx.lineTo(0, p.r * 1.9);
          ctx.lineTo(-p.r * 1.1, 0);
          ctx.closePath();
          ctx.fillStyle = `${p.color}${pulseA})`;
          ctx.fill();
        } else if (isAstral) {
          // 4-променеві астральні зірки
          ctx.fillStyle = `${p.color}${pulseA})`;
          ctx.beginPath();
          const s = p.r * 2.1;
          ctx.moveTo(0, -s); ctx.lineTo(s * 0.25, -s * 0.25);
          ctx.lineTo(s, 0); ctx.lineTo(s * 0.25, s * 0.25);
          ctx.lineTo(0, s); ctx.lineTo(-s * 0.25, s * 0.25);
          ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.25, -s * 0.25);
          ctx.closePath();
          ctx.fill();
        } else if (isFey) {
          // Світлячки з м'яким фейським ореолом
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r * 3.6);
          grad.addColorStop(0, `${p.color}${pulseA})`);
          grad.addColorStop(1, `${p.color}0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 3.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Класичні золоті обсидіанові вуглинки-квадратики/іскри
          ctx.rotate(p.rot);
          ctx.fillStyle = `${p.color}${pulseA})`;
          ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
        }
        ctx.restore();

        // Астральне Плетіння: лінії сузір'їв між близькими зірками
        if (isAstral) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 11000) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(125,211,252,${(1 - d2 / 11000) * 0.22})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // 2. Interactive Dice Oracle
  function initDiceOracle() {
    const rollBtn = document.getElementById("dice-roll-btn");
    const modeBtn = document.getElementById("dice-mode-btn");
    const resEl = document.getElementById("dice-result");
    if (!rollBtn || !modeBtn || !resEl) return;

    let isBg3Mode = false;

    modeBtn.addEventListener("click", () => {
      isBg3Mode = !isBg3Mode;
      modeBtn.textContent = isBg3Mode ? "d4 (BG3 Ініц.)" : "d20 (5e)";
      resEl.className = "dice-result-num";
      resEl.textContent = isBg3Mode ? "Режим BG3 d4" : "Режим d20";
    });

    rollBtn.addEventListener("click", () => {
      rollBtn.classList.remove("rolling");
      void rollBtn.offsetWidth;
      rollBtn.classList.add("rolling");

      const sides = isBg3Mode ? 4 : 20;
      const roll = Math.floor(Math.random() * sides) + 1;
      resEl.className = "dice-result-num";

      if (roll === sides) {
        resEl.classList.add("crit-20");
        resEl.textContent = `${roll} — Критичний успіх!`;
      } else if (roll === 1) {
        resEl.classList.add("crit-1");
        resEl.textContent = `${roll} — Критичний провал!`;
      } else {
        resEl.textContent = `Випало: ${roll} (d${sides})`;
      }
    });
  }

  // 3. Render Axioms
  function renderAxioms() {
    const grid = document.getElementById("axioms-grid");
    if (!grid) return;
    grid.innerHTML = DATA.axioms.map(ax => `
      <article class="axiom-card" data-accent="${escapeHtml(ax.color)}">
        <div class="axiom-head">
          <span class="axiom-num">${escapeHtml(ax.num)}</span>
          <span class="axiom-tag">${escapeHtml(ax.tag)}</span>
        </div>
        <h3>${escapeHtml(ax.title)}</h3>
        <p class="axiom-summary">${escapeHtml(ax.summary)}</p>
        <p class="axiom-details">${escapeHtml(ax.details)}</p>
      </article>
    `).join("");
  }

  // 4. Rules Matrix
  function initRulesMatrix() {
    const listEl = document.getElementById("matrix-list");
    const filtersEl = document.getElementById("matrix-filters");
    const searchEl = document.getElementById("matrix-search");
    if (!listEl || !filtersEl || !searchEl) return;

    let activeCat = "all";
    let query = "";

    const VERDICT_LABELS = {
      free: "Вільна сумісність",
      hybrid: "Гібридне правило",
      strict: "Суворе обмеження"
    };

    function draw() {
      const q = query.trim().toLowerCase();
      const filtered = DATA.rulesMatrix.filter(item => {
        if (activeCat !== "all" && item.category !== activeCat) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.r2014.toLowerCase().includes(q) ||
          item.r2024.toLowerCase().includes(q) ||
          item.bg3.toLowerCase().includes(q) ||
          item.verdict.toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        listEl.innerHTML = `<div class="matrix-card">За запитом правил не знайдено.</div>`;
        return;
      }

      listEl.innerHTML = filtered.map(item => `
        <article class="matrix-card">
          <div class="matrix-card-head">
            <div style="display:flex;align-items:center;gap:0.65rem;">
              ${SVG ? SVG.getUniqueSvg("rule", item.id, { icon: item.category === "magic" ? "magic" : item.category === "combat" ? "martial" : "utility", size: 34 }) : ""}
              <h3>${escapeHtml(item.title)}</h3>
            </div>
            <span class="verdict-badge verdict-${escapeHtml(item.verdictType)}">
              ${escapeHtml(VERDICT_LABELS[item.verdictType] || "Вердикт")}
            </span>
          </div>
          <div class="editions-3col">
            <div class="ed-box">
              <div class="ed-box-title t2014">D&amp;D 2014</div>
              <div>${escapeHtml(item.r2014)}</div>
            </div>
            <div class="ed-box">
              <div class="ed-box-title t2024">D&amp;D 2024</div>
              <div>${escapeHtml(item.r2024)}</div>
            </div>
            <div class="ed-box">
              <div class="ed-box-title tbg3">Baldur's Gate 3</div>
              <div>${escapeHtml(item.bg3)}</div>
            </div>
          </div>
          <div class="verdict-box">
            <strong>Вердикт Кодексу:</strong> ${escapeHtml(item.verdict)}
          </div>
        </article>
      `).join("");
    }

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      filtersEl.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      draw();
    });

    searchEl.addEventListener("input", (e) => {
      query = e.target.value;
      draw();
    });

    draw();
  }

  // 5. Classes & Subclasses Compendium (unique SVG per class & subclass)
  function initClassesCompendium() {
    const gridEl = document.getElementById("class-selector-grid");
    const detailEl = document.getElementById("class-detail-panel");
    const searchEl = document.getElementById("subclass-search");
    if (!gridEl || !detailEl || !searchEl) return;

    let selectedId = DATA.classes[0].id;
    let subclassQuery = "";

    function renderSelector() {
      const q = subclassQuery.trim().toLowerCase();
      gridEl.innerHTML = DATA.classes.map(cls => {
        const allSubs = [...cls.subclasses.r2014, ...cls.subclasses.r2024, ...cls.subclasses.bg3];
        const hasMatch = !q || cls.name.toLowerCase().includes(q) || allSubs.some(s => s.toLowerCase().includes(q));
        const svgHtml = SVG ? SVG.getUniqueSvg("class", cls.id, { icon: cls.id, size: 34 }) : "";
        return `
          <button class="class-tile ${cls.id === selectedId ? "active" : ""}" data-id="${escapeHtml(cls.id)}" style="${hasMatch ? "" : "opacity:0.35;"}">
            ${svgHtml}
            <span>${escapeHtml(cls.name)}</span>
          </button>
        `;
      }).join("");
    }

    function renderSubclassCol(clsId, edKey, title, colorClass, list, q) {
      const items = q ? list.filter(s => s.toLowerCase().includes(q)) : list;
      const body = items.length
        ? items.map(s => `
            <li style="display:flex;align-items:center;gap:0.45rem;">
              ${SVG ? SVG.getUniqueSvg("subclass", `${clsId}:${edKey}:${s}`, { edition: edKey, icon: clsId, size: 22 }) : ""}
              <span>${escapeHtml(s)}</span>
            </li>
          `).join("")
        : `<li style="color:var(--text-dim);">Немає збігів або відсутній у цій версії</li>`;
      return `
        <div class="subclass-col">
          <h4 class="ed-box-title ${colorClass}">
            <span>${title}</span>
            <span>(${list.length})</span>
          </h4>
          <ul class="subclass-list">${body}</ul>
        </div>
      `;
    }

    function renderDetail() {
      const cls = DATA.classes.find(c => c.id === selectedId) || DATA.classes[0];
      const q = subclassQuery.trim().toLowerCase();
      const subLvlText = `Підклас: ${cls.subclassLvl.r2014} [2014] / ${cls.subclassLvl.r2024} [2024] / ${cls.subclassLvl.bg3 || "—"} [BG3]`;
      const crestSvg = SVG ? SVG.getUniqueSvg("class", cls.id, { icon: cls.id, size: 44 }) : "";

      detailEl.innerHTML = `
        <div class="class-detail-top">
          <div class="class-title-wrap">
            <div class="class-crest-large">${crestSvg}</div>
            <div>
              <h3>${escapeHtml(cls.name)}</h3>
              <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(subLvlText)}</div>
            </div>
          </div>
          <div class="class-meta-pills">
            <span class="meta-pill">Кістка здоров'я: <strong>${escapeHtml(cls.hitDieText)}</strong></span>
            <span class="meta-pill">Мультиклас: <strong>${escapeHtml(cls.multiclassReq)}</strong></span>
          </div>
        </div>

        <div class="editions-3col">
          <div class="ed-box">
            <div class="ed-box-title t2014">D&amp;D 2014</div>
            <div>${escapeHtml(cls.editions.r2014)}</div>
          </div>
          <div class="ed-box">
            <div class="ed-box-title t2024">D&amp;D 2024</div>
            <div>${escapeHtml(cls.editions.r2024)}</div>
          </div>
          <div class="ed-box">
            <div class="ed-box-title tbg3">Baldur's Gate 3</div>
            <div>${escapeHtml(cls.editions.bg3)}</div>
          </div>
        </div>

        <div class="verdict-box">
          <strong>Правило сумісності класу:</strong> ${escapeHtml(cls.multiclassRule)}
        </div>

        <div class="subclasses-columns">
          ${renderSubclassCol(cls.id, "r2014", "D&D 2014", "t2014", cls.subclasses.r2014, q)}
          ${renderSubclassCol(cls.id, "r2024", "D&D 2024", "t2024", cls.subclasses.r2024, q)}
          ${renderSubclassCol(cls.id, "bg3", "Baldur's Gate 3", "tbg3", cls.subclasses.bg3, q)}
        </div>
      `;
    }

    gridEl.addEventListener("click", (e) => {
      const tile = e.target.closest(".class-tile");
      if (!tile) return;
      selectedId = tile.dataset.id;
      renderSelector();
      renderDetail();
    });

    searchEl.addEventListener("input", (e) => {
      subclassQuery = e.target.value;
      const q = subclassQuery.trim().toLowerCase();
      if (q) {
        const matchCls = DATA.classes.find(cls =>
          [...cls.subclasses.r2014, ...cls.subclasses.r2024, ...cls.subclasses.bg3]
            .some(s => s.toLowerCase().includes(q))
        );
        if (matchCls) selectedId = matchCls.id;
      }
      renderSelector();
      renderDetail();
    });

    renderSelector();
    renderDetail();
  }

  // 6. Quick Multiclass Calculator (No ability score requirements)
  function initCalculator() {
    const classSel = document.getElementById("calc-class");
    const edSel = document.getElementById("calc-edition");
    const lvlInput = document.getElementById("calc-level");
    const addBtn = document.getElementById("calc-add-btn");
    const entriesEl = document.getElementById("build-entries");
    const statsEl = document.getElementById("calc-stats");
    const slotsWrap = document.getElementById("calc-slots-wrap");
    const alertsEl = document.getElementById("calc-alerts");
    if (!classSel || !addBtn || !entriesEl) return;

    classSel.innerHTML = DATA.classes.map(c =>
      `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`
    ).join("");

    let build = [
      { classId: "paladin", edition: "r2024", level: 2 },
      { classId: "sorcerer", edition: "bg3", level: 6 },
      { classId: "warlock", edition: "r2014", level: 2 }
    ];

    const PRESETS = {
      sorcadin: [
        { classId: "paladin", edition: "r2024", level: 2 },
        { classId: "sorcerer", edition: "bg3", level: 6 },
        { classId: "warlock", edition: "r2014", level: 2 }
      ],
      gloomthief: [
        { classId: "ranger", edition: "bg3", level: 5 },
        { classId: "rogue", edition: "bg3", level: 3 },
        { classId: "fighter", edition: "r2024", level: 2 }
      ],
      triplefighter: [
        { classId: "fighter", edition: "r2014", level: 2 },
        { classId: "fighter", edition: "r2024", level: 5 },
        { classId: "fighter", edition: "bg3", level: 3 }
      ],
      triplewarlock: [
        { classId: "warlock", edition: "r2014", level: 2 },
        { classId: "warlock", edition: "r2024", level: 2 },
        { classId: "warlock", edition: "bg3", level: 2 }
      ],
      clear: []
    };

    function addEntry(classId, edition, level) {
      if (classId === "artificer" && edition === "bg3") {
        alertsEl.innerHTML = `<div class="alert-item alert-conflict">Винахідник (Artificer) офіційно відсутній у Baldur's Gate 3 — оберіть 2014 або 2024.</div>`;
        return;
      }
      const total = build.reduce((s, e) => s + e.level, 0);
      const safeLvl = Math.max(1, Math.min(30 - total, level));
      if (total >= 30) return;

      const existing = build.find(e => e.classId === classId && e.edition === edition);
      if (existing) existing.level = Math.min(30, existing.level + safeLvl);
      else build.push({ classId, edition, level: safeLvl });
      renderBuild();
    }

    function analyzeBuild() {
      const totalLevel = build.reduce((s, e) => s + e.level, 0);
      let ecl = 0;
      let warlockTotal = 0;
      let maxAttacks = 1;
      let bonusActions = 1;
      let hasWeaponMastery = false;
      let unarmoredSources = [];
      let actionSurgeEditions = [];
      let monkLevels = 0;
      let sorcLevels = 0;
      let paladinDiv = [];
      let hasWizardBg3 = false;
      let wizardBg3Lvl = 0;
      let hasRogueBg3 = false;

      build.forEach(entry => {
        const cls = DATA.classes.find(c => c.id === entry.classId);
        if (!cls) return;
        const cType = entry.edition === "epic"
          ? ((entry.classId === "paladin" || entry.classId === "artificer") ? "epic_half" : "none")
          : cls.casterType[entry.edition];
        if (cType === "full") ecl += entry.level;
        else if (cType === "half_ceil") ecl += Math.ceil(entry.level / 2);
        else if (cType === "half_floor") ecl += Math.floor(entry.level / 2);
        else if (cType === "epic_half") ecl += Math.ceil(entry.level / 2);
        else if (cType === "pact") warlockTotal += entry.level;

        if (entry.classId === "fighter") {
          if (entry.level >= 20) maxAttacks = Math.max(maxAttacks, 4);
          else if (entry.level >= 11) maxAttacks = Math.max(maxAttacks, 3);
          else if (entry.level >= 5) maxAttacks = Math.max(maxAttacks, 2);
          if (entry.level >= 2) actionSurgeEditions.push(entry.edition);
        } else if (cls.extraAttackLvl[entry.edition] && entry.level >= cls.extraAttackLvl[entry.edition]) {
          maxAttacks = Math.max(maxAttacks, 2);
        }

        if (entry.edition === "r2024" && ["barbarian", "fighter", "paladin", "ranger", "rogue"].includes(entry.classId)) {
          hasWeaponMastery = true;
        }
        if (entry.classId === "barbarian") unarmoredSources.push(`Варвар [${entry.edition}]`);
        if (entry.classId === "monk") {
          unarmoredSources.push(`Монах [${entry.edition}]`);
          monkLevels += entry.level;
        }
        if (entry.classId === "sorcerer") sorcLevels += entry.level;
        if (entry.classId === "paladin") paladinDiv.push(entry.edition);
        if (entry.classId === "rogue" && entry.edition === "bg3" && entry.level >= 3) {
          bonusActions = 2;
          hasRogueBg3 = true;
        }
        if (entry.classId === "wizard" && entry.edition === "bg3") {
          hasWizardBg3 = true;
          wizardBg3Lvl = entry.level;
        }
      });

      const cappedEcl = Math.min(20, ecl);
      const slots = SPELL_SLOTS_TABLE[cappedEcl] || SPELL_SLOTS_TABLE[0];
      const pact = getPactMagic(Math.min(20, warlockTotal));
      const pb = totalLevel === 0 ? 2 : totalLevel <= 20 ? Math.ceil(totalLevel / 4) + 1 : totalLevel <= 22 ? 6 : totalLevel <= 26 ? 7 : 8;

      const alerts = [];
      alerts.push({
        type: "ok",
        text: "Правило BG3: жодних вимог характеристик для мультикласування та жодних обмежень на кількість заклинань за хід."
      });
      alerts.push({
        type: "ok",
        text: `Збройові дії (Weapon Actions) [BG3] доступні для всієї зброї з володінням. ${hasWeaponMastery ? "Додатково активна Збройова майстерність (Weapon Mastery) [2024]!" : "Класова Збройова майстерність [2024] не взята."}`
      });

      if (hasRogueBg3) {
        alerts.push({
          type: "ok",
          text: "Злодій (Thief) [BG3] 3+ дає 2 Бонусні дії за хід (не стакається з іншими ефектами додаткових БД)."
        });
      }

      if (actionSurgeEditions.length > 1) {
        alerts.push({
          type: "warn",
          text: "Декілька Поривів дій (Action Surge): спільний пул 1/КВ. Активуйте версію [2014/BG3], щоб творити магію, бо [2024] забороняє Магічну дію."
        });
      } else if (actionSurgeEditions[0] === "r2024") {
        alerts.push({
          type: "warn",
          text: "Порив дій (Action Surge) [2024]: забороняє Магічну дію в додаткову дію."
        });
      }

      const eaSources = build.filter(e => {
        const cls = DATA.classes.find(c => c.id === e.classId);
        return cls && cls.extraAttackLvl[e.edition] && e.level >= cls.extraAttackLvl[e.edition];
      });
      if (eaSources.length > 1) {
        alerts.push({
          type: "conflict",
          text: `Правило Ідентичності: ${eaSources.length} джерела Додаткової атаки (Extra Attack) не складаються — діє ${maxAttacks} атаки.`
        });
      }

      if (unarmoredSources.length > 1) {
        alerts.push({
          type: "conflict",
          text: `Беззбройний захист (${unarmoredSources.join(", ")}): обирається лише ОДНА формула КБ.`
        });
      }

      if (warlockTotal > 0 && build.filter(e => e.classId === "warlock").length > 1) {
        alerts.push({
          type: "warn",
          text: `Об'єднана Магія договору (Pact Magic): рівні Чаклуна склалися в ${warlockTotal} рівень (${pact.slots} комірки ${pact.slotLevel}-го рівня на КВ).`
        });
      }

      if (paladinDiv.includes("r2024") && (paladinDiv.includes("r2014") || paladinDiv.includes("bg3"))) {
        alerts.push({
          type: "warn",
          text: "Подвійний Паладин: [2024] дає ceil(рівень/2) до комірок і БД-Кару; [2014/BG3] карає без БД."
        });
      }

      if (monkLevels > 0) alerts.push({ type: "ok", text: `Пул Ци/Фокусу: ${monkLevels} очок на КВ.` });
      if (sorcLevels > 0) alerts.push({ type: "ok", text: `Очки чародійства: ${sorcLevels} очок (Прискорене заклинання = 3 SP).` });
      if (hasWizardBg3 && ecl > wizardBg3Lvl) {
        alerts.push({
          type: "warn",
          text: `Чарівник (Wizard) [BG3] ${wizardBg3Lvl}: вчити зі сувоїв можна лише заклинання до ${Math.ceil(wizardBg3Lvl / 2)}-го рівня.`
        });
      }

      return { totalLevel, pb, cappedEcl, slots, pact, maxAttacks, bonusActions, alerts };
    }

    function renderBuild() {
      if (!build.length) {
        entriesEl.innerHTML = `<div style="color:var(--text-dim);font-size:0.9rem;">Додайте класи вище або оберіть пресет.</div>`;
      } else {
        entriesEl.innerHTML = build.map((entry, idx) => {
          const cls = DATA.classes.find(c => c.id === entry.classId);
          const ed = EDITION_LABELS[entry.edition];
          return `
            <div class="build-entry">
              <div class="build-entry-info">
                ${SVG ? SVG.getUniqueSvg("class", `${entry.classId}-${entry.edition}`, { edition: entry.edition, icon: entry.classId, size: 26 }) : ""}
                <strong>${escapeHtml(cls ? cls.name : entry.classId)}</strong>
                <span class="ed-pill ${ed.pill}">${ed.label}</span>
                <span>Рівень ${entry.level}</span>
              </div>
              <button class="remove-btn" data-idx="${idx}" type="button">Прибрати</button>
            </div>
          `;
        }).join("");
      }

      const res = analyzeBuild();
      statsEl.innerHTML = `
        <div class="stat-box"><div class="stat-val">${res.totalLevel}/30</div><div class="stat-lbl">Рівень (БМ +${res.pb})</div></div>
        <div class="stat-box"><div class="stat-val">${res.cappedEcl}</div><div class="stat-lbl">ECL заклинача</div></div>
        <div class="stat-box"><div class="stat-val">${res.maxAttacks}</div><div class="stat-lbl">Атак за дію</div></div>
        <div class="stat-box"><div class="stat-val">${res.bonusActions}</div><div class="stat-lbl">Бонусних дій${res.bonusActions === 2 ? "*" : ""}</div></div>
      `;

      const hasSlots = res.slots.some(n => n > 0);
      let slotsHtml = "";
      if (hasSlots) {
        slotsHtml += `
          <table class="slots-table">
            <thead>
              <tr><th>Слоти</th>${[1,2,3,4,5,6,7,8,9].map(l => `<th>${l}</th>`).join("")}</tr>
            </thead>
            <tbody>
              <tr><td>ДВ</td>${res.slots.map(n => `<td>${n || "—"}</td>`).join("")}</tr>
            </tbody>
          </table>
        `;
      }
      if (res.pact.slots > 0) {
        slotsHtml += `
          <div style="margin-bottom:0.85rem;font-size:0.88rem;color:var(--gold-bright);">
            <strong>Магія договору (Pact Magic, КВ):</strong> ${res.pact.slots} комірки × ${res.pact.slotLevel}-го рівня
          </div>
        `;
      }
      if (!hasSlots && res.pact.slots === 0) {
        slotsHtml = `<div style="margin-bottom:0.85rem;font-size:0.86rem;color:var(--text-muted);">Немає базових комірок заклинань.</div>`;
      }
      slotsWrap.innerHTML = slotsHtml;

      alertsEl.innerHTML = res.alerts.map(a =>
        `<div class="alert-item alert-${escapeHtml(a.type)}">${escapeHtml(a.text)}</div>`
      ).join("");
    }

    addBtn.addEventListener("click", () => addEntry(classSel.value, edSel.value, parseInt(lvlInput.value, 10) || 1));

    entriesEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".remove-btn");
      if (!btn) return;
      const idx = parseInt(btn.dataset.idx, 10);
      if (!Number.isNaN(idx)) {
        build.splice(idx, 1);
        renderBuild();
      }
    });

    document.querySelector(".preset-row")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-btn");
      if (!btn) return;
      const key = btn.dataset.preset;
      if (key && PRESETS[key]) {
        build = PRESETS[key].map(x => ({ ...x }));
        renderBuild();
      }
    });

    renderBuild();
  }

  // 7. Conflicts Registry
  function initConflictsRegistry() {
    const gridEl = document.getElementById("conflicts-grid");
    const filtersEl = document.getElementById("conflict-filters");
    const searchEl = document.getElementById("conflict-search");
    if (!gridEl || !filtersEl || !searchEl) return;

    let activeCat = "all";
    let query = "";

    const STATUS_MAP = {
      compatible: { label: "Різні сутності — сумісно", cls: "verdict-free" },
      conditional: { label: "Часткове поєднання", cls: "verdict-hybrid" },
      nonstack: { label: "Ідентичні — не стакаються", cls: "verdict-strict" }
    };

    function draw() {
      const q = query.trim().toLowerCase();
      const filtered = DATA.conflicts.filter(c => {
        if (activeCat !== "all" && c.category !== activeCat) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.verdict.toLowerCase().includes(q) ||
          c.r2014.toLowerCase().includes(q) ||
          c.r2024.toLowerCase().includes(q) ||
          c.bg3.toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        gridEl.innerHTML = `<div class="conflict-card">Записів не знайдено.</div>`;
        return;
      }

      gridEl.innerHTML = filtered.map(c => {
        const st = STATUS_MAP[c.status] || STATUS_MAP.conditional;
        const iconType = c.category === "spell" ? "magic" : c.category === "feat" ? "origin" : "martial";
        return `
          <article class="conflict-card">
            <div class="conflict-card-top">
              <div style="display:flex;align-items:center;gap:0.55rem;">
                ${SVG ? SVG.getUniqueSvg("conflict", c.id, { icon: iconType, size: 32 }) : ""}
                <h3>${escapeHtml(c.name)}</h3>
              </div>
              <span class="verdict-badge ${st.cls}">${escapeHtml(st.label)}</span>
            </div>
            <div class="conflict-mini-row"><strong>2014:</strong> ${escapeHtml(c.r2014)}</div>
            <div class="conflict-mini-row"><strong>2024:</strong> ${escapeHtml(c.r2024)}</div>
            <div class="conflict-mini-row"><strong>BG3:</strong> ${escapeHtml(c.bg3)}</div>
            <div class="verdict-box" style="margin-top:auto;">
              <strong>Вердикт:</strong> ${escapeHtml(c.verdict)}
            </div>
          </article>
        `;
      }).join("");
    }

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      filtersEl.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      draw();
    });

    searchEl.addEventListener("input", (e) => {
      query = e.target.value;
      draw();
    });

    draw();
  }

  // 8. Archive Links
  function renderArchive() {
    const grid = document.getElementById("codex-files-grid");
    if (!grid) return;
    grid.innerHTML = DATA.codexFiles.map(f => `
      <a class="codex-file-card" href="${escapeHtml(f.filename)}" target="_blank" rel="noopener">
        <div style="display:flex;align-items:center;gap:0.55rem;">
          ${SVG ? SVG.getUniqueSvg("book", f.filename, { icon: "book", size: 30 }) : ""}
          <span class="codex-file-name">${escapeHtml(f.filename)}</span>
        </div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.desc)}</p>
      </a>
    `).join("");
  }

  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle-btn");
    const nav = document.querySelector(".nav-links");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      });
    });
  }

  initThemeSwitcher();
  initMobileNav();
  initEmberCanvas();
  initDiceOracle();
  renderAxioms();
  if (window.TRINITY_BUILDER) window.TRINITY_BUILDER.initBuilderUI();
  initRulesMatrix();
  initClassesCompendium();
  initCalculator();
  initConflictsRegistry();
  renderArchive();
})();
