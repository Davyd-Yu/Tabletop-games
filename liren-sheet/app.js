(function () {
  const D = window.LIREN_DATA;
  const ICONS = window.LIREN_ICONS;
  const STORAGE_KEY = "liren_skyglass_state_v2";

  const DEFAULT_SLOTS = {
    1: { max: 4, used: 0 },
    2: { max: 3, used: 0 },
    3: { max: 3, used: 0 },
    4: { max: 3, used: 0 },
    5: { max: 2, used: 0 },
    6: { max: 2, used: 0 },
    7: { max: 2, used: 0 },
    8: { max: 1, used: 0 },
    9: { max: 1, used: 0 }
  };

  function buildInitialEntityHp() {
    const map = {};
    D.entities.forEach(e => { map[e.id] = e.maxHp; });
    return map;
  }

  function buildInitialCharges() {
    const map = {};
    D.activatableAbilities.forEach(a => { map[`ab:${a.id}`] = a.max; });
    D.feats.filter(f => f.charges > 0).forEach(f => { map[`feat:${f.id}`] = f.charges; });
    D.artifacts.forEach(a => { map[`art:${a.id}`] = a.maxCharges; });
    D.machines.forEach((m, idx) => { map[`mach:${idx}`] = m.maxCharges; });
    return map;
  }

  function loadState() {
    const defEntities = buildInitialEntityHp();
    const defCharges = buildInitialCharges();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          hp: parsed.hp ?? D.meta.maxHpBase,
          tempHp: parsed.tempHp ?? 0,
          entityHp: { ...defEntities, ...(parsed.entityHp || {}) },
          charges: { ...defCharges, ...(parsed.charges || {}) },
          slots: parsed.slots ?? JSON.parse(JSON.stringify(DEFAULT_SLOTS)),
          collectedRaces: parsed.collectedRaces ?? D.races.filter(r => r.defaultCollected).map(r => r.id),
          homunculusHasAmulet: Boolean(parsed.homunculusHasAmulet),
          craftedBelt: parsed.craftedBelt ?? [
            { id: "init_elix", kind: "elixir", name: "Еліксир Стрімкості", desc: "+10 фт швидкості; +1 додаткова атака в дії Атака (26 рів.)." },
            { id: "init_bomb", kind: "bomb", name: "Плутгномієвий заряд", desc: "20d6 (+8d6 Таланту) арканної шкоди в радіусі 20 фт, Сл 26.", rollExpr: "20d6" }
          ],
          craftLog: parsed.craftLog ?? [
            { time: "Старт", title: "Скляна Пушка відкалібрована", detail: "+8d6 Таланту підключено до кристалічної камери." }
          ]
        };
      }
    } catch (_) {}
    return {
      hp: D.meta.maxHpBase,
      tempHp: 0,
      entityHp: defEntities,
      charges: defCharges,
      slots: JSON.parse(JSON.stringify(DEFAULT_SLOTS)),
      collectedRaces: D.races.filter(r => r.defaultCollected).map(r => r.id),
      homunculusHasAmulet: false,
      craftedBelt: [
        { id: "init_elix", kind: "elixir", name: "Еліксир Стрімкості", desc: "+10 фт швидкості; +1 додаткова атака в дії Атака (26 рів.)." },
        { id: "init_bomb", kind: "bomb", name: "Плутгномієвий заряд", desc: "20d6 (+8d6 Таланту) арканної шкоди в радіусі 20 фт, Сл 26.", rollExpr: "20d6" }
      ],
      craftLog: [
        { time: "Старт", title: "Скляна Пушка відкалібрована", detail: "+8d6 Таланту підключено до кристалічної камери." }
      ]
    };
  }

  let state = loadState();
  const diceHistory = [];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function fmtMod(n) {
    return n >= 0 ? `+${n}` : `${n}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeJsStr(str) {
    return String(str)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/"/g, "&quot;");
  }

  // ---------- TOASTS ----------
  function showToast(title, body) {
    const stack = document.getElementById("toastStack");
    const el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML = `<div style="font-weight:700; color:var(--brass-bright); margin-bottom:2px;">${escapeHtml(title)}</div><div>${escapeHtml(body)}</div>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  // ---------- NAVIGATION ----------
  function switchTab(tabId) {
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-section").forEach(sec => {
      sec.classList.toggle("active", sec.id === `tab-${tabId}`);
    });
  }

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // ---------- REST BUTTONS ----------
  function performRest(type) {
    D.activatableAbilities.forEach(a => {
      if (type === "long" || a.rest === "short") state.charges[`ab:${a.id}`] = a.max;
    });
    D.feats.filter(f => f.charges > 0).forEach(f => {
      if (type === "long" || f.rest === "short") state.charges[`feat:${f.id}`] = f.charges;
    });
    D.artifacts.forEach(a => {
      if (type === "long" || a.rest === "short") state.charges[`art:${a.id}`] = a.maxCharges;
    });
    D.machines.forEach((m, idx) => {
      if (type === "long" || m.rest === "short") state.charges[`mach:${idx}`] = m.maxCharges;
    });

    if (type === "long") {
      state.hp = D.meta.maxHpBase;
      state.tempHp = 0;
      state.slots = JSON.parse(JSON.stringify(DEFAULT_SLOTS));
      state.entityHp = buildInitialEntityHp();
      showToast("🌙 Довгий відпочинок", "Усі ХП, комірки заклять, конструкти й заряди відновлено!");
      addCraftLog("🌙 Довгий відпочинок", "Відновлено 92 ХП, усі комірки 1–9 кола, конструктів і заряди.");
    } else {
      showToast("☕ Короткий відпочинок", "Відновлено заряди короткого відпочинку (Скляна пушка, Колос, Ступа тощо).");
      addCraftLog("☕ Короткий відпочинок", "Відновлено здібності та артефакти короткого відпочинку.");
    }

    saveState();
    renderAll();
  }

  document.getElementById("shortRestBtn").addEventListener("click", () => performRest("short"));
  document.getElementById("longRestBtn").addEventListener("click", () => performRest("long"));

  // ---------- DICE ROLLER WITH ANIMATION & HISTORY ----------
  const diceDrawer = document.getElementById("diceDrawer");
  const diceResultBox = document.getElementById("diceResultBox");
  const diceHistoryList = document.getElementById("diceHistoryList");
  const talentToggle = document.getElementById("talentToggle");

  document.getElementById("toggleDiceBtn").addEventListener("click", () => {
    diceDrawer.classList.toggle("open");
  });
  document.getElementById("closeDiceBtn").addEventListener("click", () => {
    diceDrawer.classList.remove("open");
  });

  function rollFormulaParts(expr) {
    const cleaned = String(expr).replace(/\s+/g, "").toLowerCase();
    const tokens = cleaned.match(/[+-]?[^+-]+/g) || [];
    let total = 0;
    let hasCrit20 = false;
    const details = [];
    for (const tok of tokens) {
      const m = tok.match(/^([+-]?)(\d*)d(\d+)$/);
      if (m) {
        const sign = m[1] === "-" ? -1 : 1;
        const count = m[2] ? parseInt(m[2], 10) : 1;
        const sides = parseInt(m[3], 10);
        const rolls = [];
        for (let i = 0; i < Math.min(count, 100); i++) {
          let r = Math.floor(Math.random() * sides) + 1;
          if (sides === 20 && r === 20) hasCrit20 = true;
          rolls.push(r);
          total += sign * r;
        }
        details.push(`${sign < 0 ? "-" : ""}${count}d${sides}[${rolls.join(",")}]`);
      } else {
        const num = parseInt(tok, 10);
        if (!Number.isNaN(num)) {
          total += num;
          details.push(num >= 0 ? `+${num}` : `${num}`);
        }
      }
    }
    return { total, details: details.join(" "), hasCrit20 };
  }

  function showDiceOutput(label, valueText, details, isDamage, isCrit) {
    diceDrawer.classList.add("open");
    diceResultBox.classList.remove("rolling", "crit");
    void diceResultBox.offsetWidth;
    diceResultBox.classList.add(isCrit ? "crit" : "rolling");

    const color = isCrit ? "#ffe169" : isDamage ? "var(--crimson)" : "var(--arcane)";
    diceResultBox.innerHTML = `
      <div class="small" style="color:var(--brass-bright); font-weight:700;">${escapeHtml(label)} ${isCrit ? "🔥 КРИТ 20!" : ""}</div>
      <div style="font-size:1.45rem; font-family:'Cinzel',serif; color:${color}; font-weight:700;">${escapeHtml(valueText)}</div>
      <div class="small muted">${escapeHtml(details)}</div>
    `;

    diceHistory.unshift(`${label}: ${valueText}`);
    if (diceHistory.length > 10) diceHistory.pop();
    diceHistoryList.innerHTML = diceHistory.map(h => `<div class="muted">• ${escapeHtml(h)}</div>`).join("");
  }

  window.rollCustomFormula = function (expr, label) {
    const res = rollFormulaParts(expr);
    showDiceOutput(label, `Результат: ${res.total}`, res.details, false, res.hasCrit20);
  };

  window.rollAttackDamage = function (baseExpr, label) {
    const useTalent = talentToggle.checked;
    const fullExpr = useTalent ? `${baseExpr}+8d6` : baseExpr;
    const res = rollFormulaParts(fullExpr);
    showDiceOutput(`${label}${useTalent ? " (+8d6 Талант)" : ""}`, `Шкода: ${res.total}`, res.details, true, false);
  };

  document.getElementById("rollCustomBtn").addEventListener("click", () => {
    const val = document.getElementById("customDiceInput").value.trim() || "1d20";
    window.rollCustomFormula(val, "Вільний кидок");
  });

  // ---------- CHARGE HELPER ----------
  function renderChargePips(key, max) {
    const rem = Math.max(0, state.charges[key] ?? max);
    if (max > 12) {
      return `<span class="badge arcane" style="font-size:0.74rem;">Зарядів: ${rem} / ${max}</span>`;
    }
    const pips = Array.from({ length: max }, (_, i) => `<span class="charge-pip ${i >= rem ? "spent" : ""}"></span>`).join("");
    return `<div class="charge-pips" title="Залишилось ${rem} із ${max}">${pips} <span class="small muted" style="margin-left:4px;">(${rem}/${max})</span></div>`;
  }

  window.useChargeItem = function (key, title, opts = {}) {
    const cur = state.charges[key] ?? 0;
    if (cur <= 0) {
      showToast("⚠️ Немає зарядів", `${title}: потрібний відпочинок для відновлення.`);
      return;
    }
    state.charges[key] = cur - 1;
    if (opts.healOnUse) {
      state.hp = Math.max(state.hp, opts.healOnUse);
    }
    if (opts.rollExpr) {
      if (opts.isDamage) {
        window.rollAttackDamage(opts.rollExpr, title);
      } else {
        window.rollCustomFormula(opts.rollExpr, title);
      }
    }
    const msg = opts.effectText || `Активовано: ${title} (залишилось ${state.charges[key]}).`;
    showToast("⚡ Активація", msg);
    addCraftLog(`⚡ ${title}`, msg);
    saveState();
    renderAll();
  };

  // ---------- OVERVIEW RENDER ----------
  function renderOverview() {
    const heroBadge = document.getElementById("heroAmuletHolderBadge");
    if (state.homunculusHasAmulet) {
      heroBadge.textContent = "Амулет Душ: у Гомункула 🤖";
      heroBadge.className = "badge arcane";
    } else {
      heroBadge.textContent = `Амулет Душ: на Лірені (${state.collectedRaces.length}/${D.races.length})`;
      heroBadge.className = "badge violet";
    }

    document.getElementById("abilitiesGrid").innerHTML = D.abilities.map(a => `
      <div class="ability-box" onclick="rollCustomFormula('1d20${fmtMod(a.mod)}', 'Перевірка: ${escapeJsStr(a.name)}')" title="${escapeHtml(a.note)}">
        <div class="ability-name">${a.name}</div>
        <div class="ability-mod">${fmtMod(a.mod)}</div>
        <div class="ability-score">${a.score}</div>
      </div>
    `).join("");

    document.getElementById("savesList").innerHTML = D.saves.map(s => `
      <div class="stat-row" onclick="rollCustomFormula('1d20${fmtMod(s.mod)}', 'Рятунок: ${escapeJsStr(s.name)}')" title="${escapeHtml(s.note)}">
        <span class="stat-row-left">
          <span class="prof-dot ${s.prof ? "filled" : ""}"></span>
          <span>${s.name}</span>
        </span>
        <span class="stat-val">${fmtMod(s.mod)}</span>
      </div>
    `).join("");

    document.getElementById("skillsList").innerHTML = D.skills.map(sk => `
      <div class="stat-row" onclick="rollCustomFormula('1d20${fmtMod(sk.mod)}', 'Навичка: ${escapeJsStr(sk.name)}')">
        <span class="stat-row-left">
          <span class="prof-dot ${sk.level === "expert" ? "expert" : sk.level === "prof" ? "filled" : ""}"></span>
          <span>${sk.name}</span>
        </span>
        <span class="stat-val">${fmtMod(sk.mod)}</span>
      </div>
    `).join("");

    renderHpTracker();

    // Activatable abilities
    document.getElementById("activatableAbilitiesList").innerHTML = D.activatableAbilities.map(ab => {
      const key = `ab:${ab.id}`;
      const rem = state.charges[key] ?? ab.max;
      return `
        <div class="attack-card">
          <div class="attack-header">
            <span class="attack-name">${ab.name}</span>
            <span class="badge">${ab.cost}</span>
          </div>
          <div class="small muted">${ab.desc}</div>
          <div class="charge-row">
            ${renderChargePips(key, ab.max)}
            <button class="btn arcane" ${rem <= 0 ? "disabled style='opacity:0.45;'" : ""} onclick="useActivatableAbility('${ab.id}')">⚡ Використати</button>
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("attacksList").innerHTML = D.attacks.map(at => `
      <div class="attack-card">
        <div class="attack-header">
          <span class="attack-name">${at.name}</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="attack-roll-btn" onclick="rollCustomFormula('1d20${at.atk}', 'Влучання: ${escapeJsStr(at.name)}')">Атака ${at.atk}</button>
            <button class="attack-roll-btn" style="border-color:var(--crimson); color:#ff9cb0; background:var(--crimson-dim);" onclick="rollAttackDamage('${at.baseDmg}', '${escapeJsStr(at.name)}')">${at.baseDmg} (+8d6)</button>
          </div>
        </div>
        <div class="small muted mb-1">Тип: <strong>${at.dmgType}</strong> • Дальність: <strong>${at.range}</strong></div>
        <div class="small">${at.desc}</div>
      </div>
    `).join("");

    document.getElementById("coreTraitsList").innerHTML = D.coreTraits.map(t => `
      <div class="attack-card">
        <div class="attack-header">
          <span class="attack-name" style="font-size:0.88rem;">${t.title}</span>
          <span class="badge" style="font-size:0.7rem;">${t.tag}</span>
        </div>
        <div class="small muted">${t.text}</div>
      </div>
    `).join("");

    document.getElementById("progressionSummary").innerHTML = D.progression.map(p => `
      <div class="tier-block">
        <div class="small" style="color:var(--brass-bright); font-weight:700;">Рівні ${p.lvl}: ${p.title}</div>
        <div class="small muted">${p.desc}</div>
      </div>
    `).join("");
  }

  window.useActivatableAbility = function (id) {
    const ab = D.activatableAbilities.find(x => x.id === id);
    if (!ab) return;
    window.useChargeItem(`ab:${ab.id}`, ab.name, ab);
  };

  function renderHpTracker() {
    const pct = Math.max(0, Math.min(100, (state.hp / D.meta.maxHpBase) * 100));
    const el = document.getElementById("hpTracker");
    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div>
          <strong style="color:var(--brass-bright); font-family:'Cinzel',serif;">Хіти Лірена: ${state.hp} / ${D.meta.maxHpBase}</strong>
          <span class="badge emerald" style="margin-left:6px;">Тимч. ХП: ${state.tempHp}</span>
        </div>
        <div class="small muted">Слуга Лейк-о: <strong style="color:var(--arcane);">${state.entityHp.mighty_servant_ent ?? 310} / 310</strong></div>
      </div>
      <div class="hp-bar-wrap"><div class="hp-bar-fill" style="width:${pct}%"></div></div>
      <div class="hp-controls">
        <input type="number" id="hpDeltaInput" class="input-sm" value="10" style="width:78px;" />
        <button class="btn crimson" onclick="adjustHp(-1)">− Шкода</button>
        <button class="btn emerald" onclick="adjustHp(1)">+ Лікування</button>
        <button class="btn arcane" onclick="setTempHp()">+ Тимч. ХП</button>
        <button class="btn" onclick="resetHp()">Повні ХП</button>
      </div>
    `;
  }

  window.adjustHp = function (dir) {
    const val = parseInt(document.getElementById("hpDeltaInput").value, 10) || 0;
    if (dir < 0) {
      let rem = val;
      if (state.tempHp > 0) {
        const absorb = Math.min(state.tempHp, rem);
        state.tempHp -= absorb;
        rem -= absorb;
      }
      state.hp = Math.max(0, state.hp - rem);
    } else {
      state.hp = Math.min(D.meta.maxHpBase, state.hp + val);
    }
    saveState();
    renderHpTracker();
  };

  window.setTempHp = function () {
    const val = parseInt(document.getElementById("hpDeltaInput").value, 10) || 0;
    state.tempHp = Math.max(state.tempHp, val);
    saveState();
    renderHpTracker();
  };

  window.resetHp = function () {
    state.hp = D.meta.maxHpBase;
    state.tempHp = 0;
    saveState();
    renderHpTracker();
  };

  // ---------- ENTITIES & STATBLOCKS ----------
  function renderEntities() {
    const q = (document.getElementById("entitySearch").value || "").toLowerCase();
    const list = D.entities.filter(e => `${e.name} ${e.type} ${e.traits.join(" ")}`.toLowerCase().includes(q));

    const collectedRacesList = D.races.filter(r => state.collectedRaces.includes(r.id));

    document.getElementById("entitiesGrid").innerHTML = list.map(ent => {
      const curHp = state.entityHp[ent.id] ?? ent.maxHp;
      const pct = Math.max(0, Math.min(100, (curHp / ent.maxHp) * 100));
      const isHom = ent.id === "homunculus";

      const thumbHtml = ent.useIcon
        ? `<div class="item-svg-wrap" style="width:74px; height:74px;">${ICONS.getEntitySvg(ent.id)}</div>`
        : `<img class="entity-thumb" src="${ent.image}" alt="${ent.name}" />`;

      const homBox = isHom ? `
        <div class="homunculus-core-box ${state.homunculusHasAmulet ? "active" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong style="color:${state.homunculusHasAmulet ? "var(--emerald)" : "#d6b4ff"}; font-size:0.86rem;">
              💎 Ядро: ${state.homunculusHasAmulet ? "Амулет Душ УСЕРЕДИНІ Гомункула" : "Звичайний кристал (100 зм)"}
            </strong>
            <button class="btn ${state.homunculusHasAmulet ? "crimson" : "emerald"}" onclick="toggleHomunculusCore()">
              ${state.homunculusHasAmulet ? "Повернути Лірену" : "Вставити Амулет у Гомункула"}
            </button>
          </div>
          <div class="small mt-1">
            ${state.homunculusHasAmulet
              ? `<strong>АКТИВНО:</strong> Гомункул отримав усі ${collectedRacesList.length} расових здібностей замість Лірена: <em>${collectedRacesList.map(r => r.name.split(" (")[0]).join(", ")}</em>.`
              : "Якщо вставити Амулет Душ як ядро Гомункула, він отримає всі зібрані расові здібності замість Лірена, доки амулет всередині."}
          </div>
        </div>
      ` : "";

      return `
        <article class="card">
          <div class="entity-header">
            ${thumbHtml}
            <div>
              <h3 style="margin:0 0 4px; font-size:1.02rem;">${ent.name}</h3>
              <div class="small muted">${ent.type}</div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <span class="badge">КД ${ent.ac}</span>
                <span class="badge arcane">${ent.speed}</span>
              </div>
            </div>
          </div>

          ${homBox}

          <div class="hp-tracker" style="padding:10px; margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong class="small" style="color:var(--brass-bright);">ХП: ${curHp} / ${ent.maxHp}</strong>
              <div style="display:flex; gap:4px;">
                <button class="btn crimson" style="padding:3px 8px;" onclick="adjustEntityHp('${ent.id}', -20)">−20</button>
                <button class="btn crimson" style="padding:3px 8px;" onclick="adjustEntityHp('${ent.id}', -5)">−5</button>
                <button class="btn emerald" style="padding:3px 8px;" onclick="adjustEntityHp('${ent.id}', 20)">+20</button>
                <button class="btn" style="padding:3px 8px;" onclick="resetEntityHp('${ent.id}')">Макс</button>
              </div>
            </div>
            <div class="hp-bar-wrap" style="height:8px; margin:6px 0 0;"><div class="hp-bar-fill" style="width:${pct}%"></div></div>
          </div>

          <div class="entity-abilities-6">
            ${Object.entries(ent.stats).map(([k, v]) => {
              const mod = Math.floor((v - 10) / 2);
              return `<div class="entity-ab-cell"><span class="muted">${k.toUpperCase()}</span><strong>${v} (${fmtMod(mod)})</strong></div>`;
            }).join("")}
          </div>

          <div class="small muted mb-1"><strong>Імунітети / Стійкість:</strong> ${ent.immunities}</div>
          <ul class="small" style="padding-left:18px; margin:0 0 10px;">
            ${ent.traits.map(tr => `<li>${tr}</li>`).join("")}
          </ul>

          <div>
            ${ent.actions.map(act => `
              <div class="attack-card" style="padding:8px 10px; margin-bottom:6px;">
                <div class="attack-header">
                  <span class="small" style="font-weight:700; color:var(--brass-bright);">${act.name}</span>
                  <div style="display:flex; gap:4px;">
                    ${act.atk.startsWith("+") ? `<button class="attack-roll-btn" onclick="rollCustomFormula('1d20${act.atk}', '${escapeJsStr(ent.name)}: ${escapeJsStr(act.name)}')">${act.atk}</button>` : `<span class="badge" style="font-size:0.7rem;">${act.atk}</span>`}
                    <button class="attack-roll-btn" style="border-color:var(--crimson); color:#ff9cb0; background:var(--crimson-dim);" onclick="rollAttackDamage('${act.dmg}', '${escapeJsStr(ent.name)}: ${escapeJsStr(act.name)}')">${act.dmg}</button>
                  </div>
                </div>
                <div class="small muted">${act.desc}</div>
              </div>
            `).join("")}
          </div>
        </article>
      `;
    }).join("");
  }

  document.getElementById("entitySearch").addEventListener("input", renderEntities);

  window.adjustEntityHp = function (id, delta) {
    const ent = D.entities.find(e => e.id === id);
    if (!ent) return;
    const cur = state.entityHp[id] ?? ent.maxHp;
    state.entityHp[id] = Math.max(0, Math.min(ent.maxHp, cur + delta));
    saveState();
    renderEntities();
  };

  window.resetEntityHp = function (id) {
    const ent = D.entities.find(e => e.id === id);
    if (!ent) return;
    state.entityHp[id] = ent.maxHp;
    saveState();
    renderEntities();
  };

  window.toggleHomunculusCore = function () {
    state.homunculusHasAmulet = !state.homunculusHasAmulet;
    const msg = state.homunculusHasAmulet
      ? `Амулет Душ вставлено як Ядро в Гомункула! Усі ${state.collectedRaces.length} расові здібності передано Гомункулу замість Лірена.`
      : "Амулет Душ повернуто Лірену Скайгласу!";
    showToast("💎 Ядро Гомункула", msg);
    addCraftLog("💎 Перемикання Ядра", msg);
    saveState();
    renderAll();
  };

  // ---------- FEATS & EPIC BOONS ----------
  function renderFeats() {
    document.getElementById("featsGrid").innerHTML = D.feats.map(f => {
      const key = `feat:${f.id}`;
      const isAct = f.charges > 0;
      const rem = state.charges[key] ?? f.charges;
      return `
        <div class="card">
          <div class="card-title">
            <span style="font-size:0.98rem;">${f.name}</span>
            <span class="badge ${f.level >= 19 ? "arcane" : ""}">Рівень ${f.level}</span>
          </div>
          <div class="small muted mb-1">${f.source}</div>
          <p class="small">${f.desc}</p>
          ${isAct ? `
            <div class="charge-row">
              ${renderChargePips(key, f.charges)}
              <button class="btn arcane" ${rem <= 0 ? "disabled style='opacity:0.45;'" : ""} onclick="useFeat('${f.id}')">⚡ Активувати Рису</button>
            </div>
          ` : `<div class="small" style="color:var(--emerald);">✔ Постійний пасивний ефект</div>`}
        </div>
      `;
    }).join("");
  }

  window.useFeat = function (id) {
    const f = D.feats.find(x => x.id === id);
    if (!f) return;
    window.useChargeItem(`feat:${f.id}`, f.name, f);
  };

  // ---------- 7 SUBCLASSES ----------
  let activeSubclassId = "all";
  let activeSubLevel = "all";

  function renderSubclasses() {
    const switcher = document.getElementById("subclassSwitcher");
    switcher.innerHTML = `
      <button class="subclass-btn ${activeSubclassId === "all" ? "active" : ""}" data-sub="all">Усі 7 Спеціалізацій</button>
      ${D.subclasses.map(sc => `
        <button class="subclass-btn ${activeSubclassId === sc.id ? "active" : ""}" data-sub="${sc.id}">${sc.name}</button>
      `).join("")}
    `;
    switcher.querySelectorAll(".subclass-btn").forEach(b => {
      b.addEventListener("click", () => {
        activeSubclassId = b.dataset.sub;
        renderSubclasses();
      });
    });

    const query = (document.getElementById("subclassSearch").value || "").toLowerCase();
    const list = D.subclasses.filter(sc => activeSubclassId === "all" || sc.id === activeSubclassId);

    const html = list.map(sc => {
      const tiers = sc.tiers.filter(t => {
        const levelOk = activeSubLevel === "all" || t.lvl === activeSubLevel;
        const textOk = !query || sc.name.toLowerCase().includes(query) || t.title.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query);
        return levelOk && textOk;
      });
      if (!tiers.length) return "";
      return `
        <div class="card mb-2">
          <h2 class="card-title">
            <span>${sc.name}</span>
            <span class="badge">${sc.source}</span>
          </h2>
          <p class="small muted mb-2">${sc.tagline}</p>
          ${tiers.map(t => `
            <div class="tier-block ${t.epic ? "epic" : ""}">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <span class="badge ${t.epic ? "arcane" : ""}">Рівень ${t.lvl}</span>
                <strong style="color:var(--brass-bright);">${t.title}</strong>
              </div>
              <div class="small">${t.desc}</div>
            </div>
          `).join("")}
        </div>
      `;
    }).join("");

    document.getElementById("subclassDetail").innerHTML = html || `<div class="card"><p class="muted">Нічого не знайдено за вашим фільтром.</p></div>`;
  }

  document.getElementById("subclassSearch").addEventListener("input", renderSubclasses);
  document.getElementById("subclassLevelFilter").querySelectorAll(".pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.getElementById("subclassLevelFilter").querySelectorAll(".pill-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeSubLevel = b.dataset.level;
      renderSubclasses();
    });
  });

  // ---------- ARTIFACTS ----------
  let activeArtifactType = "all";
  function renderArtifacts() {
    const q = (document.getElementById("artifactSearch").value || "").toLowerCase();
    const items = D.artifacts.filter(a => {
      const typeOk = activeArtifactType === "all" || a.type === activeArtifactType;
      const text = `${a.name} ${a.subclass} ${a.rarity} ${a.abilities.join(" ")} ${a.lirenUpgrade}`.toLowerCase();
      return typeOk && (!q || text.includes(q));
    });

    document.getElementById("artifactsGrid").innerHTML = items.map(a => {
      const key = `art:${a.id}`;
      const rem = state.charges[key] ?? a.maxCharges;
      return `
        <article class="card artifact-card">
          <div class="artifact-media">
            <img src="${a.image}" alt="${a.name}" loading="lazy" />
            <span class="artifact-tag-float">${a.subclass}</span>
          </div>
          <div class="artifact-body">
            <div>
              <h3 style="margin:0 0 4px; font-size:1.05rem;">${a.name}</h3>
              <span class="badge arcane">${a.rarity}</span>
            </div>
            <div class="statblock-grid">
              <div><span class="muted">КД / Захист</span><strong>${a.stats.ac}</strong></div>
              <div><span class="muted">ХП / Ресурс</span><strong>${a.stats.hp}</strong></div>
              <div><span class="muted">Рух / Радіус</span><strong>${a.stats.speed}</strong></div>
            </div>
            <ul class="small" style="padding-left:18px; margin:0; display:flex; flex-direction:column; gap:5px;">
              ${a.abilities.map(ab => `<li>${ab}</li>`).join("")}
            </ul>
            <div class="small" style="margin-top:auto; padding:8px 10px; border-radius:6px; background:rgba(56,232,255,0.08); border:1px solid rgba(56,232,255,0.28);">
              <strong style="color:var(--arcane);">Посилення Лірена (30 рів.):</strong> ${a.lirenUpgrade}
            </div>
            <div class="charge-row">
              ${renderChargePips(key, a.maxCharges)}
              <button class="btn arcane" ${rem <= 0 ? "disabled style='opacity:0.45;'" : ""} onclick="useArtifact('${a.id}')">${a.actionLabel}</button>
            </div>
          </div>
        </article>
      `;
    }).join("") || `<div class="card"><p class="muted">Артефактів за запитом не знайдено.</p></div>`;
  }

  window.useArtifact = function (id) {
    const a = D.artifacts.find(x => x.id === id);
    if (!a) return;
    window.useChargeItem(`art:${a.id}`, a.name, a);
  };

  document.getElementById("artifactSearch").addEventListener("input", renderArtifacts);
  document.getElementById("artifactTypeFilter").querySelectorAll(".pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.getElementById("artifactTypeFilter").querySelectorAll(".pill-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeArtifactType = b.dataset.type;
      renderArtifacts();
    });
  });

  // ---------- FANTASTIC MACHINES (WITH SVG + USE) ----------
  let activeMachineCat = "all";
  function renderMachines() {
    const q = (document.getElementById("machineSearch").value || "").toLowerCase();
    const items = D.machines.map((m, idx) => ({ ...m, idx })).filter(m => {
      const catOk = activeMachineCat === "all" || m.category === activeMachineCat;
      const text = `${m.name} ${m.desc} ${m.charges}`.toLowerCase();
      return catOk && (!q || text.includes(q));
    });

    document.getElementById("machinesGrid").innerHTML = items.map(m => {
      const key = `mach:${m.idx}`;
      const rem = state.charges[key] ?? m.maxCharges;
      return `
        <div class="card">
          <div class="card-with-svg">
            <div class="item-svg-wrap">${ICONS.getMachineSvg(m.name)}</div>
            <div style="flex:1;">
              <div class="card-title" style="margin-bottom:6px;">
                <span style="font-size:0.96rem;">${m.name}</span>
                <span class="badge">${m.category}</span>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
                <span class="badge arcane">${m.charges}</span>
                <span class="badge">Вага: ${m.weight}</span>
              </div>
              <p class="small" style="margin:0;">${m.desc}</p>
            </div>
          </div>
          <div class="charge-row">
            ${renderChargePips(key, m.maxCharges)}
            <button class="btn arcane" ${rem <= 0 ? "disabled style='opacity:0.45;'" : ""} onclick="useMachine(${m.idx})">${m.actionLabel}</button>
          </div>
        </div>
      `;
    }).join("");
  }

  window.useMachine = function (idx) {
    const m = D.machines[idx];
    if (!m) return;
    window.useChargeItem(`mach:${idx}`, m.name, m);
  };

  document.getElementById("machineSearch").addEventListener("input", renderMachines);
  document.getElementById("machineCategoryFilter").querySelectorAll(".pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.getElementById("machineCategoryFilter").querySelectorAll(".pill-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeMachineCat = b.dataset.cat;
      renderMachines();
    });
  });

  // ---------- CRAFTING WORKSHOP & INFUSIONS ----------
  let activeCraftMode = "elixir";
  const ELIXIR_EFFECTS = [
    { name: "Зцілення (Healing)", desc: "2d4+10 ХП + 2d6+10 тимч. ХП; на 26+ рів. відрощує втрачені кінцівки!", rollExpr: "2d4+10" },
    { name: "Стрімкість (Swiftness)", desc: "+10 фт швидкості; на 26+ рів. дає +1 додаткову атаку в дії Атака!" },
    { name: "Стійкість (Resilience)", desc: "+1 КД; на 26+ рів. дає опір обраному типу шкоди на 10 хвилин." },
    { name: "Зухвалість (Boldness)", desc: "+1d4 до атак і рятунків; на 26+ рів. повний імунітет до стану Переляк." },
    { name: "Політ (Flight)", desc: "Швидкість польоту збільшується на +50 фт на 10 хвилин (26+ рів.)." },
    { name: "Перетворення (Transformation)", desc: "Зміна вигляду + на 26+ рів. володіння будь-яким рятунком на вибір!" }
  ];

  function addCraftLog(title, detail) {
    const now = new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    state.craftLog.unshift({ time: now, title, detail });
    if (state.craftLog.length > 35) state.craftLog.pop();
    saveState();
    renderCraftLog();
  }

  function renderCraftLog() {
    document.getElementById("craftLog").innerHTML = state.craftLog.map(e => `
      <div class="craft-entry">
        <div style="display:flex; justify-content:space-between;">
          <strong style="color:var(--brass-bright);">${escapeHtml(e.title)}</strong>
          <span class="small muted">${escapeHtml(e.time)}</span>
        </div>
        <div class="small muted">${escapeHtml(e.detail)}</div>
      </div>
    `).join("") || `<div class="small muted">Журнал порожній. Змайструйте щось у майстерні!</div>`;
  }

  function renderCraftedBelt() {
    const el = document.getElementById("craftedBeltList");
    if (!state.craftedBelt.length) {
      el.innerHTML = `<div class="small muted">Пояс порожній — зваріть еліксир або зберіть бомбу вище!</div>`;
      return;
    }
    el.innerHTML = state.craftedBelt.map(item => `
      <div class="attack-card" style="padding:8px 10px; margin-bottom:6px;">
        <div class="card-with-svg" style="align-items:center;">
          <div class="item-svg-wrap" style="width:46px; height:46px;">
            ${item.kind === "elixir" ? ICONS.getElixirSvg(item.name) : ICONS.getMachineSvg("бомба")}
          </div>
          <div style="flex:1;">
            <strong class="small" style="color:var(--brass-bright);">${item.name}</strong>
            <div class="small muted">${item.desc}</div>
          </div>
          <button class="btn ${item.kind === "elixir" ? "emerald" : "crimson"}" onclick="consumeBeltItem('${item.id}')">
            ${item.kind === "elixir" ? "🧪 Випити" : "💥 Підірвати"}
          </button>
        </div>
      </div>
    `).join("");
  }

  window.consumeBeltItem = function (id) {
    const idx = state.craftedBelt.findIndex(x => x.id === id);
    if (idx === -1) return;
    const item = state.craftedBelt[idx];
    state.craftedBelt.splice(idx, 1);

    if (item.rollExpr) {
      if (item.kind === "bomb") {
        window.rollAttackDamage(item.rollExpr, item.name);
      } else {
        window.rollCustomFormula(item.rollExpr, item.name);
      }
    }
    const actionTxt = item.kind === "elixir"
      ? `Випито ${item.name}! (Каталітичний синтез: можете додатково кинути закляття без контрчару!)`
      : `Детоновано ${item.name}!`;
    showToast(item.kind === "elixir" ? "🧪 Еліксир" : "💥 Вибух", actionTxt);
    addCraftLog(item.name, actionTxt);
    saveState();
    renderCraftedBelt();
  };

  document.getElementById("clearCraftLogBtn").addEventListener("click", () => {
    state.craftLog = [];
    saveState();
    renderCraftLog();
  });

  function renderCraftPanel() {
    const panel = document.getElementById("craftPanel");
    if (activeCraftMode === "elixir") {
      panel.innerHTML = `
        <p class="small">Експериментальні еліксири Алхіміка (посилені «Каталітичним Синтезом» 26-го рівня):</p>
        <div class="grid-2" style="gap:8px; margin-bottom:10px;">
          ${ELIXIR_EFFECTS.map((e, i) => `
            <div class="attack-card" style="padding:8px; margin:0;">
              <div class="card-with-svg" style="gap:10px; align-items:center;">
                <div class="item-svg-wrap" style="width:46px; height:46px;">${ICONS.getElixirSvg(e.name)}</div>
                <div style="flex:1;">
                  <div class="small" style="font-weight:700; color:var(--brass-bright);">${i + 1}. ${e.name}</div>
                  <div class="small muted" style="font-size:0.75rem;">${e.desc}</div>
                </div>
              </div>
              <button class="btn emerald mt-1" style="width:100%;" onclick="brewElixirIdx(${i})">🧪 Зварити в пояс</button>
            </div>
          `).join("")}
        </div>
        <button class="btn arcane" onclick="brewElixirIdx(-1)">🎲 Зварити випадковий (1d6)</button>
      `;
    } else if (activeCraftMode === "bomb") {
      panel.innerHTML = `
        <p class="small">Демоліційні заряди Фрагтолога (додаються в пояс для бою):</p>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <select id="bombTypeSelect" class="select-sm">
            <option value="6d6|Стандартний заряд (6d6 + 8d6, радіус 20 фт)">Стандартний демоліційний заряд (0 зм)</option>
            <option value="10d6|Ліпка бомба + Каталізатор (10d6 + 8d6, 30 фт)">Ліпка бомба + Арканний Каталізатор (1 комірка)</option>
            <option value="20d6|Плутгномієвий заряд (20d6 + 8d6, Сл 36, 5 000 зм)">Плутгномієвий заряд (26 рів., 5 000 зм)</option>
            <option value="40d10|Трифузійна Гіга-Бомба (40d10 + 8d6, 100+ фт)">Трифузійна Гіга-Бомба (10 фнт, таймер до 1 год)</option>
          </select>
          <button class="btn crimson" id="craftBombBtn">💣 Зібрати Заряд у пояс</button>
        </div>
      `;
      document.getElementById("craftBombBtn").onclick = () => {
        const [rollExpr, label] = document.getElementById("bombTypeSelect").value.split("|");
        state.craftedBelt.push({ id: `b_${Date.now()}`, kind: "bomb", name: label.split(" (")[0], desc: label, rollExpr });
        saveState();
        addCraftLog(`💣 Виготовлено Заряд`, label);
        showToast("💣 Крафт", `${label} додано в пояс.`);
        renderCraftedBelt();
      };
    } else if (activeCraftMode === "machine") {
      panel.innerHTML = `
        <p class="small">Збірка Фантастичної Машини (Сл 30, Епічна перевага, бонус +26):</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <select id="machineSelect" class="select-sm" style="flex:1;">
            ${D.machines.map(m => `<option value="${escapeHtml(m.name)}">${m.name}</option>`).join("")}
          </select>
          <button class="btn arcane" id="craftMachineBtn">⚙️ Зібрати (Кидок +26)</button>
        </div>
      `;
      document.getElementById("craftMachineBtn").onclick = () => {
        const name = document.getElementById("machineSelect").value;
        const r1 = Math.floor(Math.random() * 20) + 1;
        const r2 = Math.floor(Math.random() * 20) + 1;
        const total = Math.max(r1, r2) + 26;
        const msg = `Кидок [${r1}, ${r2}] + 26 = ${total} проти Сл 30 → ${total >= 30 ? "УСПІХ!" : "Провал"}`;
        addCraftLog(`⚙️ Збірка Машини: ${name}`, msg);
        showToast("⚙️ Фантастична Машина", msg);
      };
    } else {
      panel.innerHTML = `
        <p class="small">Здібність 28-го рівня «Прискорений Ремісник»: скорочує крафт до 1 години (Сл = 30 + 2 за кожні 8 год).</p>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <label class="small">Годин зекономлено:</label>
          <input type="number" id="hoursSavedInput" class="input-sm" value="16" min="2" style="width:90px;" />
          <button class="btn emerald" id="rollExpedientBtn">⏱️ Перевірка Інтелекту (+26)</button>
        </div>
      `;
      document.getElementById("rollExpedientBtn").onclick = () => {
        const hrs = Math.max(2, parseInt(document.getElementById("hoursSavedInput").value, 10) || 8);
        const dc = 30 + Math.floor(hrs / 8) * 2;
        const r1 = Math.floor(Math.random() * 20) + 1;
        const r2 = Math.floor(Math.random() * 20) + 1;
        const total = Math.max(r1, r2) + 26;
        const msg = `Кидок [${r1}, ${r2}] + 26 = ${total} проти Сл ${dc} → ${total >= dc ? "УСПІШНО ЗА 1 ГОДИНУ!" : "Провал"}`;
        addCraftLog(`⏱️ Прискорений Крафт (-${hrs} год)`, msg);
        showToast("⏱️ Прискорений Крафт", msg);
      };
    }
  }

  window.brewElixirIdx = function (idx) {
    const chosen = idx < 0 ? Math.floor(Math.random() * 6) : idx;
    const ef = ELIXIR_EFFECTS[chosen];
    state.craftedBelt.push({ id: `el_${Date.now()}_${chosen}`, kind: "elixir", name: ef.name, desc: ef.desc, rollExpr: ef.rollExpr });
    saveState();
    addCraftLog(`🧪 Зварено: ${ef.name}`, ef.desc);
    showToast("🧪 Еліксир готовий", `${ef.name} додано в пояс.`);
    renderCraftedBelt();
  };

  document.getElementById("craftModePills").querySelectorAll(".pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.getElementById("craftModePills").querySelectorAll(".pill-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeCraftMode = b.dataset.craft;
      renderCraftPanel();
    });
  });

  function renderInfusions() {
    const q = (document.getElementById("infusionSearch").value || "").toLowerCase();
    const items = D.infusions.filter(inf => `${inf.name} ${inf.slot} ${inf.desc}`.toLowerCase().includes(q));
    document.getElementById("infusionsGrid").innerHTML = items.map(inf => `
      <div class="card">
        <div class="card-with-svg">
          <div class="item-svg-wrap">${ICONS.getInfusionSvg(inf.name)}</div>
          <div style="flex:1;">
            <div class="card-title" style="margin-bottom:6px;">
              <span style="font-size:0.94rem;">${inf.name}</span>
              <span class="badge">${inf.req}</span>
            </div>
            <div class="small muted mb-1">Предмет: <strong>${inf.slot}</strong></div>
            <p class="small" style="margin:0;">${inf.desc}</p>
          </div>
        </div>
      </div>
    `).join("");
  }
  document.getElementById("infusionSearch").addEventListener("input", renderInfusions);

  // ---------- SPELLS & SLOTS (WITH CAST + SVG) ----------
  let activeSpellLevel = "all";

  function renderSpellSlots() {
    const grid = document.getElementById("spellSlotsGrid");
    grid.innerHTML = Object.keys(state.slots).map(lvl => {
      const s = state.slots[lvl];
      const pips = Array.from({ length: s.max }, (_, idx) => {
        const isUsed = idx < s.used;
        return `<span class="slot-pip ${isUsed ? "used" : ""}" onclick="toggleSpellSlot(${lvl}, ${idx})" title="Клік — витратити / відновити"></span>`;
      }).join("");
      return `
        <div class="slot-box">
          <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
            <strong style="color:var(--brass-bright);">${lvl} коло</strong>
            <span class="muted">${s.max - s.used}/${s.max}</span>
          </div>
          <div class="slot-pips">${pips}</div>
        </div>
      `;
    }).join("");
  }

  window.toggleSpellSlot = function (lvl, idx) {
    const s = state.slots[lvl];
    s.used = idx < s.used ? idx : idx + 1;
    saveState();
    renderSpellSlots();
  };

  document.getElementById("restoreAllSlotsBtn").addEventListener("click", () => {
    state.slots = JSON.parse(JSON.stringify(DEFAULT_SLOTS));
    saveState();
    renderSpellSlots();
    showToast("✨ Комірки відновлено", "Усі комірки 1–9 кола знову доступні.");
  });

  function renderSpells() {
    const q = (document.getElementById("spellSearch").value || "").toLowerCase();
    const list = D.spells.map((sp, idx) => ({ ...sp, idx })).filter(sp => {
      const lvlOk = activeSpellLevel === "all" || String(sp.level) === activeSpellLevel;
      const text = `${sp.name} ${sp.school} ${sp.desc}`.toLowerCase();
      return lvlOk && (!q || text.includes(q));
    });

    document.getElementById("spellsGrid").innerHTML = list.map(sp => `
      <div class="card">
        <div class="card-with-svg">
          <div class="item-svg-wrap">${ICONS.getSpellSvg(sp)}</div>
          <div style="flex:1;">
            <div class="card-title" style="margin-bottom:6px;">
              <span style="font-size:0.95rem;">${sp.name}</span>
              <span class="badge arcane">${sp.level === 0 ? "Замовляння" : `${sp.level} коло`}</span>
            </div>
            <div class="small muted mb-1">${sp.school} • Час: ${sp.time}</div>
            <p class="small" style="margin:0;">${sp.desc}</p>
          </div>
        </div>
        <div class="charge-row">
          <span class="small muted">${sp.level === 0 ? "Безкоштовно" : `Спише комірку ${sp.level} кола`}</span>
          <button class="btn arcane" onclick="castSpell(${sp.idx})">✨ Створити Закляття</button>
        </div>
      </div>
    `).join("") || `<div class="card"><p class="muted">Заклять за вашим запитом не знайдено.</p></div>`;
  }

  window.castSpell = function (idx) {
    const sp = D.spells[idx];
    if (!sp) return;
    if (sp.level > 0) {
      const s = state.slots[sp.level];
      if (!s || s.used >= s.max) {
        showToast("⚠️ Немає комірок", `Закінчилися комірки ${sp.level} кола! Виконайте Довгий відпочинок або використайте Парагон Винахідництва.`);
        return;
      }
      s.used += 1;
      saveState();
      renderSpellSlots();
    }
    if (sp.rollExpr) {
      if (sp.isDamage) {
        window.rollAttackDamage(sp.rollExpr, sp.name);
      } else {
        window.rollCustomFormula(sp.rollExpr, sp.name);
      }
    }
    const msg = sp.effectText || `Накладено закляття ${sp.name} (Сл 26, Атака +18).`;
    showToast("✨ Закляття", msg);
    addCraftLog(`✨ ${sp.name}`, msg);
  };

  document.getElementById("spellSearch").addEventListener("input", renderSpells);
  document.getElementById("spellLevelFilter").querySelectorAll(".pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.getElementById("spellLevelFilter").querySelectorAll(".pill-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeSpellLevel = b.dataset.slevel;
      renderSpells();
    });
  });

  // ---------- SOUL AMULET & RACES ----------
  let activeRaceFilter = "all";

  function renderRaces() {
    const total = D.races.length;
    const count = state.collectedRaces.length;
    const pct = Math.round((count / total) * 100);

    document.getElementById("amuletCounterBadge").textContent = `${count} / ${total} душ (${pct}%)`;
    document.getElementById("amuletProgressBar").style.width = `${pct}%`;

    const homBtn = document.getElementById("toggleHomunculusCoreBtn");
    homBtn.textContent = state.homunculusHasAmulet
      ? "↩️ Забрати Амулет у Гомункула (повернути Лірену)"
      : "🤖 Вставити Амулет як Ядро в Гомункула";

    const holderNote = state.homunculusHasAmulet
      ? "🤖 УВАГА: Амулет зараз слугує Ядром Гомункула — усі расові сили активні на Гомункулі замість Лірена!"
      : "Амулет перебуває на шиї Лірена.";

    const statusEl = document.getElementById("amuletRewardStatus");
    if (count === total) {
      statusEl.innerHTML = `<strong style="color:var(--emerald);">✨ УСІ КАМЕНІ ЗАПОВНЕНІ!</strong> Повний синтез усіх ${total} рас активовано! <br/><span style="color:var(--arcane);">${holderNote}</span>`;
    } else {
      statusEl.innerHTML = `Зібрано ${count} з ${total} частинок душ. <span style="color:var(--arcane);">${holderNote}</span>`;
    }

    const q = (document.getElementById("raceSearch").value || "").toLowerCase();
    const list = D.races.filter(r => {
      const isCol = state.collectedRaces.includes(r.id);
      const statusOk = activeRaceFilter === "all" || (activeRaceFilter === "collected" ? isCol : !isCol);
      const text = `${r.name} ${r.trait}`.toLowerCase();
      return statusOk && (!q || text.includes(q));
    });

    document.getElementById("racesGrid").innerHTML = list.map(r => {
      const isCol = state.collectedRaces.includes(r.id);
      return `
        <div class="race-gem-card ${isCol ? "collected" : ""}" onclick="toggleRaceSoul('${r.id}')">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
            <span style="display:flex; align-items:center; gap:8px; font-weight:700; color:var(--brass-bright);">
              <span class="gem-dot" style="background:${r.color}; color:${r.color}; opacity:${isCol ? 1 : 0.28};"></span>
              ${r.name}
            </span>
            <span class="badge ${isCol ? "emerald" : ""}" style="font-size:0.7rem;">${isCol ? (state.homunculusHasAmulet ? "На Гомункулі" : "На Лірені") : "Порожній"}</span>
          </div>
          <div class="small muted">${r.trait}</div>
        </div>
      `;
    }).join("");
  }

  window.toggleRaceSoul = function (id) {
    if (state.collectedRaces.includes(id)) {
      state.collectedRaces = state.collectedRaces.filter(x => x !== id);
    } else {
      state.collectedRaces.push(id);
    }
    saveState();
    renderAll();
  };

  document.getElementById("collectAllRacesBtn").addEventListener("click", () => {
    state.collectedRaces = D.races.map(r => r.id);
    saveState();
    renderAll();
  });

  document.getElementById("resetRacesBtn").addEventListener("click", () => {
    state.collectedRaces = D.races.filter(r => r.defaultCollected).map(r => r.id);
    saveState();
    renderAll();
  });

  document.getElementById("toggleHomunculusCoreBtn").addEventListener("click", window.toggleHomunculusCore);

  document.getElementById("raceSearch").addEventListener("input", renderRaces);
  document.getElementById("raceStatusFilter").querySelectorAll(".pill-btn").forEach(b => {
    b.addEventListener("click", () => {
      document.getElementById("raceStatusFilter").querySelectorAll(".pill-btn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      activeRaceFilter = b.dataset.rfilter;
      renderRaces();
    });
  });

  // ---------- LORE ----------
  function renderLore() {
    document.getElementById("loreTraitsContainer").innerHTML = `
      <div class="attack-card" style="border-color:rgba(255,75,110,0.4);">
        <div class="attack-name">🔥 Втрачений Конструкт-Обладунок</div>
        <div class="small mt-1">Десь у світі досі блукає той самий автономний конструкт-обладунок, що спричинив вибух у Сталеварії. Лірен приховує цю одержимість від усіх супутників.</div>
      </div>
      <div class="attack-card" style="border-color:rgba(182,124,255,0.4);">
        <div class="attack-name">👁️ Кошмари Загиблих і Повільне Божевілля</div>
        <div class="small mt-1">Щоночі під час сну душі жителів Сталеварії та жертви його вибухів нашіптують Лірену про помсту й провину. Це живить його безжальність у бою (Азарт) та безкомпромісну обережність.</div>
      </div>
      <div class="attack-card">
        <div class="attack-name">🎆 Арканний Естет</div>
        <div class="small mt-1">Навіть найстрашніший залп Скляної пушки мусить бути витвором мистецтва: сліпучі кольори, іскри та акустична гармонія вибуху.</div>
      </div>
    `;
  }

  // ---------- GLOBAL SEARCH MODAL ----------
  const searchModal = document.getElementById("searchModal");
  const globalSearchInput = document.getElementById("globalSearchInput");
  const globalSearchResults = document.getElementById("globalSearchResults");

  function openSearch() {
    searchModal.classList.add("open");
    globalSearchInput.value = "";
    renderGlobalSearch("");
    setTimeout(() => globalSearchInput.focus(), 40);
  }
  function closeSearch() {
    searchModal.classList.remove("open");
  }

  document.getElementById("openSearchModalBtn").addEventListener("click", openSearch);
  document.getElementById("closeSearchModalBtn").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", e => {
    if (e.target === searchModal) closeSearch();
  });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
    }
  });

  function buildSearchIndex() {
    const idx = [];
    D.entities.forEach(e => idx.push({ cat: "Сутність / Конструкт", title: e.name, desc: `КД ${e.ac}, ХП ${e.maxHp}. ${e.traits[0]}`, tab: "entities" }));
    D.feats.forEach(f => idx.push({ cat: `Риса (Рів. ${f.level})`, title: f.name, desc: f.desc, tab: "feats" }));
    D.subclasses.forEach(s => {
      s.tiers.forEach(t => {
        idx.push({ cat: `Підклас: ${s.name}`, title: `Рів. ${t.lvl}: ${t.title}`, desc: t.desc, tab: "subclasses" });
      });
    });
    D.artifacts.forEach(a => idx.push({ cat: "Ультимативний Артефакт", title: a.name, desc: a.abilities[0], tab: "artifacts" }));
    D.machines.forEach(m => idx.push({ cat: "Фантастична Машина", title: m.name, desc: m.desc, tab: "machines" }));
    D.infusions.forEach(i => idx.push({ cat: "Інфузія", title: i.name, desc: i.desc, tab: "crafting" }));
    D.spells.forEach(sp => idx.push({ cat: `Закляття (${sp.level} к.)`, title: sp.name, desc: sp.desc, tab: "spells" }));
    D.races.forEach(r => idx.push({ cat: "Раса (Амулет Душ)", title: r.name, desc: r.trait, tab: "amulet" }));
    return idx;
  }

  const SEARCH_INDEX = buildSearchIndex();

  function renderGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const hits = (q ? SEARCH_INDEX.filter(x => `${x.cat} ${x.title} ${x.desc}`.toLowerCase().includes(q)) : SEARCH_INDEX.slice(0, 14)).slice(0, 28);
    globalSearchResults.innerHTML = hits.map(h => `
      <div class="search-hit" data-tab="${h.tab}">
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <strong style="color:var(--brass-bright);">${escapeHtml(h.title)}</strong>
          <span class="badge arcane" style="font-size:0.7rem;">${escapeHtml(h.cat)}</span>
        </div>
        <div class="small muted">${escapeHtml(h.desc.slice(0, 150))}${h.desc.length > 150 ? "…" : ""}</div>
      </div>
    `).join("") || `<div class="small muted">Нічого не знайдено.</div>`;

    globalSearchResults.querySelectorAll(".search-hit").forEach(el => {
      el.addEventListener("click", () => {
        switchTab(el.dataset.tab);
        closeSearch();
      });
    });
  }

  globalSearchInput.addEventListener("input", e => renderGlobalSearch(e.target.value));

  function renderAll() {
    renderOverview();
    renderEntities();
    renderFeats();
    renderSubclasses();
    renderArtifacts();
    renderMachines();
    renderCraftPanel();
    renderCraftedBelt();
    renderCraftLog();
    renderInfusions();
    renderSpellSlots();
    renderSpells();
    renderRaces();
    renderLore();
  }

  renderAll();
})();
