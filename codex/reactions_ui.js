// Інтерактивне Колесо комбінацій елементальних реакцій (у стилі Skillwheel з Heroes of Might and Magic V)
// Для Кодексу Триєдності

(function () {
  "use strict";

  const rootEl = document.getElementById("reactions-wheel-root");
  const data = window.TRINITY_REACTIONS;
  if (!rootEl || !data) return;

  const {
    PHYSICAL_AND_FORCE,
    ELEMENTS,
    PAIR_REACTIONS,
    ADVANCED_CHAINS,
    ABSOLUTE_CASCADE,
    HOMEBREW_QOL,
    COMBAT_EXAMPLE,
    getReactionIconSvg
  } = data;

  const CX = 440;
  const CY = 440;
  const R_OUTER = 322;
  const R_MID = 216;
  const R_INNER = 112;

  function degToRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function extractInnerSvg(svgHtml) {
    return svgHtml.replace(/^<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
  }

  // Побудова графу вузлів та їхніх координат на концентричних кільцях
  const elemAngleMap = new Map();
  const nodes = [];
  const nodeMap = new Map();

  ELEMENTS.forEach((el, idx) => {
    const angle = -90 + idx * (360 / ELEMENTS.length);
    elemAngleMap.set(el.id, angle);
    const rad = degToRad(angle);
    const node = {
      id: el.id,
      kind: "element",
      tier: 0,
      tierLabel: "Первинний елемент (Праймер)",
      name: el.name,
      shortName: el.shortName,
      debuffName: el.debuffName,
      color: el.color,
      effect: el.effect,
      x: CX + R_OUTER * Math.cos(rad),
      y: CY + R_OUTER * Math.sin(rad),
      angle,
      radius: 29,
      parents: [],
      children: []
    };
    nodes.push(node);
    nodeMap.set(node.id, node);
  });

  // Сортування 21 парної реакції за кутом середини їхніх батьківських елементів для мінімізації перетинів ліній
  const pairsWithIdeal = PAIR_REACTIONS.map((p, idx) => {
    const a1 = degToRad(elemAngleMap.get(p.inputs[0]));
    const a2 = degToRad(elemAngleMap.get(p.inputs[1]));
    const sx = Math.cos(a1) + Math.cos(a2);
    const sy = Math.sin(a1) + Math.sin(a2);
    let ideal = (Math.atan2(sy, sx) * 180) / Math.PI;
    if (Math.hypot(sx, sy) < 0.01) {
      // Діаметрально протилежні елементи: зсуваємо до першого батька
      ideal = elemAngleMap.get(p.inputs[0]) + 45;
    }
    // Нормалізація відносно -90
    const norm = ((ideal + 90 + 360) % 360);
    return { pair: p, sortKey: norm + idx * 0.0001 };
  }).sort((a, b) => a.sortKey - b.sortKey);

  pairsWithIdeal.forEach(({ pair }, idx) => {
    const angle = -90 + idx * (360 / pairsWithIdeal.length);
    const rad = degToRad(angle);
    const node = {
      id: pair.id,
      kind: "pair",
      tier: 1,
      tierLabel: "Парна синергія (2 елементи)",
      name: pair.name,
      shortName: pair.shortName,
      color: pair.color,
      effect: pair.effect,
      inputs: pair.inputs.slice(),
      x: CX + R_MID * Math.cos(rad),
      y: CY + R_MID * Math.sin(rad),
      angle,
      radius: 21,
      parents: pair.inputs.slice(),
      children: []
    };
    nodes.push(node);
    nodeMap.set(node.id, node);
  });

  // 4 вищі ланцюги (внутрішнє кільце)
  const chainAngles = [-90, 0, 90, 180];
  ADVANCED_CHAINS.forEach((ch, idx) => {
    const angle = chainAngles[idx] ?? (-90 + idx * 90);
    const rad = degToRad(angle);
    const node = {
      id: ch.id,
      kind: "chain",
      tier: ch.tier,
      tierLabel: ch.tierLabel,
      name: ch.name,
      shortName: ch.shortName,
      color: ch.color,
      effect: ch.effect,
      inputs: ch.inputs.slice(),
      viaReactions: ch.viaReactions.slice(),
      catalystElement: ch.catalystElement,
      steps: ch.steps.slice(),
      x: CX + R_INNER * Math.cos(rad),
      y: CY + R_INNER * Math.sin(rad),
      angle,
      radius: 24,
      parents: [...ch.viaReactions, ...ch.inputs],
      children: [ABSOLUTE_CASCADE.id]
    };
    nodes.push(node);
    nodeMap.set(node.id, node);
  });

  // Центр колеса: Абсолютний каскад
  const coreNode = {
    id: ABSOLUTE_CASCADE.id,
    kind: "cascade",
    tier: 4,
    tierLabel: ABSOLUTE_CASCADE.tierLabel,
    name: ABSOLUTE_CASCADE.name,
    shortName: ABSOLUTE_CASCADE.shortName,
    color: ABSOLUTE_CASCADE.color,
    effect: ABSOLUTE_CASCADE.effect,
    inputs: ABSOLUTE_CASCADE.inputs.slice(),
    viaReactions: ABSOLUTE_CASCADE.viaReactions.slice(),
    steps: ABSOLUTE_CASCADE.steps.slice(),
    x: CX,
    y: CY,
    angle: 0,
    radius: 36,
    parents: [...ABSOLUTE_CASCADE.viaReactions],
    children: []
  };
  nodes.push(coreNode);
  nodeMap.set(coreNode.id, coreNode);

  // Зворотні зв'язки (children):
  // Елементи -> Парні реакції + Тріади/Тетра + Каскад
  nodes.forEach((n) => {
    if (n.kind === "pair") {
      n.inputs.forEach((elId) => {
        const pNode = nodeMap.get(elId);
        if (pNode && !pNode.children.includes(n.id)) pNode.children.push(n.id);
      });
    } else if (n.kind === "chain") {
      n.viaReactions.forEach((pairId) => {
        const pairNode = nodeMap.get(pairId);
        if (pairNode && !pairNode.children.includes(n.id)) pairNode.children.push(n.id);
      });
      n.inputs.forEach((elId) => {
        const elNode = nodeMap.get(elId);
        if (elNode && !elNode.children.includes(n.id)) elNode.children.push(n.id);
      });
    }
  });

  // Ребра для малювання дуг на SVG
  const arcs = [];
  PAIR_REACTIONS.forEach((p) => {
    p.inputs.forEach((elId) => {
      arcs.push({ id: `${elId}->${p.id}`, from: elId, to: p.id, color: nodeMap.get(elId).color });
    });
  });
  ADVANCED_CHAINS.forEach((ch) => {
    ch.viaReactions.forEach((pairId) => {
      arcs.push({ id: `${pairId}->${ch.id}`, from: pairId, to: ch.id, color: ch.color });
    });
    arcs.push({ id: `${ch.id}->${ABSOLUTE_CASCADE.id}`, from: ch.id, to: ABSOLUTE_CASCADE.id, color: ch.color });
  });

  // Стан інтерфейсу
  let selectedId = "crystalline_monolith";
  let filterTier = "all";
  let comboQueue = []; // [elemA, elemB, ...]

  function getDirectRelations(id) {
    const node = nodeMap.get(id);
    if (!node) return { parents: new Set(), children: new Set(), all: new Set() };
    const parents = new Set();
    const children = new Set();

    if (node.kind === "element") {
      node.children.forEach((cid) => children.add(cid));
      children.add(ABSOLUTE_CASCADE.id);
    } else if (node.kind === "pair") {
      node.inputs.forEach((pid) => parents.add(pid));
      node.children.forEach((cid) => children.add(cid));
      // Якщо веде в ланцюг, також підсвічуємо елементи-каталізатори наступного ланцюга
      node.children.forEach((cid) => {
        const cn = nodeMap.get(cid);
        if (cn && cn.catalystElement && !parents.has(cn.catalystElement)) {
          children.add(cn.catalystElement);
        }
      });
    } else if (node.kind === "chain") {
      node.viaReactions.forEach((pid) => parents.add(pid));
      node.inputs.forEach((pid) => parents.add(pid));
      children.add(ABSOLUTE_CASCADE.id);
    } else if (node.kind === "cascade") {
      node.viaReactions.forEach((pid) => parents.add(pid));
      ELEMENTS.forEach((el) => parents.add(el.id));
    }

    const all = new Set([id, ...parents, ...children]);
    return { parents, children, all };
  }

  function renderWheelLayout() {
    rootEl.innerHTML = `
      <div class="wheel-topbar">
        <div class="combo-sim-box">
          <div class="combo-sim-head">
            <strong>Симулятор комбінації (Праймер → Тригер → Каталізатор):</strong>
            <div class="combo-sim-controls">
              <button type="button" class="btn btn-sm btn-ghost" id="wheel-show-all-btn">Показати всі зв'язки</button>
              <button type="button" class="btn btn-sm btn-ghost" id="wheel-reset-btn">Скинути вибір</button>
            </div>
          </div>
          <div class="combo-elem-pills" id="combo-elem-pills">
            ${ELEMENTS.map(
              (el) => `
              <button type="button" class="combo-pill" data-combo-el="${el.id}" style="--el-color:${el.color};" title="${el.name}">
                <span class="combo-pill-ico">${getReactionIconSvg(el.id, el.color)}</span>
                <span>${el.shortName}</span>
              </button>
            `
            ).join("")}
          </div>
          <div id="combo-sim-result" class="combo-sim-result"></div>
        </div>
      </div>

      <div class="wheel-layout">
        <div class="wheel-stage">
          <div class="wheel-legend">
            <span class="leg-item"><i class="leg-dot leg-sel"></i> Обрана реакція / елемент</span>
            <span class="leg-item"><i class="leg-dot leg-par"></i> Як утворюється (батьківські компоненти)</span>
            <span class="leg-item"><i class="leg-dot leg-nxt"></i> Подальші комбінації (еволюція)</span>
          </div>
          <div class="wheel-svg-wrap" id="wheel-svg-wrap"></div>
        </div>

        <aside class="wheel-inspector" id="wheel-inspector"></aside>
      </div>

      <div class="wheel-subblock">
        <div class="subblock-head">
          <h3>Швидкий довідник: Фізичні типи шкоди та Силова (Force)</h3>
          <p>Фізичні дебафи тривають до кінця наступного ходу цілі або до успішного сейву Статури (Сл 8 + мод. атакуючого). Силова шкода — абсолютний виняток.</p>
        </div>
        <div class="phys-grid">
          ${PHYSICAL_AND_FORCE.map(
            (p) => `
            <article class="phys-card" style="--phys-color:${p.color};">
              <div class="phys-card-head">
                <div class="phys-ico">${getReactionIconSvg(p.id, p.color)}</div>
                <div>
                  <div class="phys-title">${p.name}</div>
                  <div class="phys-debuff">Ефект: ${p.debuffName}</div>
                </div>
              </div>
              <p class="phys-desc">${p.effect}</p>
              <div class="phys-save">${p.saveInfo}</div>
            </article>
          `
          ).join("")}
        </div>
      </div>

      <div class="wheel-subblock wheel-hb-grid">
        <div class="calc-panel">
          <h3>Додаткові хоумбрю-механіки столу</h3>
          <div class="hb-list">
            ${HOMEBREW_QOL.map(
              (h) => `
              <div class="hb-item">
                <div class="hb-title">${h.title}</div>
                <p class="hb-desc">${h.desc}</p>
              </div>
            `
            ).join("")}
          </div>
        </div>

        <div class="calc-panel">
          <h3>Приклад розіграшу комбо в бою (2 раунди)</h3>
          <ol class="combat-ex-list">
            ${COMBAT_EXAMPLE.map((step) => `<li>${step}</li>`).join("")}
          </ol>
        </div>
      </div>
    `;

    renderWheelSvg();
    renderInspector();
    renderComboSimResult();
    attachEvents();
  }

  function renderWheelSvg() {
    const wrap = document.getElementById("wheel-svg-wrap");
    if (!wrap) return;

    const rel = selectedId ? getDirectRelations(selectedId) : null;

    const arcsSvg = arcs
      .map((a) => {
        const n1 = nodeMap.get(a.from);
        const n2 = nodeMap.get(a.to);
        if (!n1 || !n2) return "";
        // Крива Безьє трохи вигнута до центру для витонченого вигляду астролябії
        const mx = (n1.x + n2.x) / 2;
        const my = (n1.y + n2.y) / 2;
        const ctrlX = CX + (mx - CX) * 0.72;
        const ctrlY = CY + (my - CY) * 0.72;

        let cls = "wheel-arc";
        let stroke = a.color;
        if (selectedId) {
          const isToSel = a.to === selectedId && rel.parents.has(a.from);
          const isFromSel = a.from === selectedId && rel.children.has(a.to);
          const isChainNext =
            rel.children.has(a.to) && (a.from === selectedId || rel.children.has(a.from));
          if (isToSel) {
            cls += " is-parent-arc";
            stroke = "#2ec4b6";
          } else if (isFromSel || isChainNext) {
            cls += " is-next-arc";
            stroke = "#f4d06f";
          } else {
            cls += " is-dimmed-arc";
          }
        }
        return `<path class="${cls}" d="M ${n1.x.toFixed(1)} ${n1.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${n2.x.toFixed(1)} ${n2.y.toFixed(1)}" stroke="${stroke}" />`;
      })
      .join("");

    const nodesSvg = nodes
      .map((n) => {
        let cls = `wheel-node wheel-kind-${n.kind}`;
        if (selectedId) {
          if (n.id === selectedId) cls += " is-selected";
          else if (rel.parents.has(n.id)) cls += " is-parent";
          else if (rel.children.has(n.id)) cls += " is-next";
          else cls += " is-dimmed";
        }
        if (filterTier !== "all" && String(n.tier) !== filterTier && n.id !== selectedId) {
          cls += " is-filtered-out";
        }

        // Розрахунок позиції підпису щоб уникнути накладання
        let lx = n.x;
        let ly = n.y + n.radius + 13;
        let anchor = "middle";
        if (n.kind === "element") {
          const rad = degToRad(n.angle);
          lx = CX + (R_OUTER + 42) * Math.cos(rad);
          ly = CY + (R_OUTER + 42) * Math.sin(rad) + 4;
          if (Math.cos(rad) > 0.35) anchor = "start";
          else if (Math.cos(rad) < -0.35) anchor = "end";
        } else if (n.kind === "cascade") {
          ly = CY + n.radius + 15;
        }

        const iconInner = extractInnerSvg(getReactionIconSvg(n.id, n.color));
        const iconScale = n.kind === "cascade" ? 0.96 : n.kind === "element" ? 0.8 : 0.66;
        const icoShift = 20 * iconScale;

        const shapeMarkup =
          n.kind === "chain"
            ? `<polygon class="node-bg" points="${n.x},${n.y - n.radius} ${n.x + n.radius},${n.y} ${n.x},${n.y + n.radius} ${n.x - n.radius},${n.y}" fill="#12101a" stroke="${n.color}" />`
            : `<circle class="node-bg" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.radius}" fill="#12101a" stroke="${n.color}" />`;

        return `
          <g class="${cls}" data-node-id="${n.id}" tabindex="0" role="button" aria-label="${n.name}">
            ${shapeMarkup}
            <circle class="node-glow" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.radius + 4}" stroke="${n.color}" />
            <g transform="translate(${(n.x - icoShift).toFixed(1)}, ${(n.y - icoShift).toFixed(1)}) scale(${iconScale})">
              ${iconInner}
            </g>
            <text class="node-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}">${n.shortName}</text>
          </g>
        `;
      })
      .join("");

    wrap.innerHTML = `
      <svg class="wheel-svg" viewBox="0 0 880 880" role="img" aria-label="Колесо елементальних реакцій">
        <defs>
          <radialGradient id="wheelBackdrop" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(212, 175, 55, 0.14)" />
            <stop offset="45%" stop-color="rgba(22, 18, 32, 0.45)" />
            <stop offset="100%" stop-color="rgba(8, 7, 12, 0.85)" />
          </radialGradient>
        </defs>
        <circle cx="${CX}" cy="${CY}" r="432" fill="url(#wheelBackdrop)" stroke="rgba(212,175,55,0.22)" stroke-width="1.5" />
        <circle cx="${CX}" cy="${CY}" r="${R_OUTER}" fill="none" stroke="rgba(212,175,55,0.28)" stroke-width="1.2" stroke-dasharray="6 6" />
        <circle cx="${CX}" cy="${CY}" r="${R_MID}" fill="none" stroke="rgba(46,196,182,0.25)" stroke-width="1.2" stroke-dasharray="4 5" />
        <circle cx="${CX}" cy="${CY}" r="${R_INNER}" fill="none" stroke="rgba(244,208,111,0.32)" stroke-width="1.4" />
        <g class="wheel-arcs-layer">${arcsSvg}</g>
        <g class="wheel-nodes-layer">${nodesSvg}</g>
      </svg>
    `;
  }

  function renderInspector() {
    const insp = document.getElementById("wheel-inspector");
    if (!insp) return;

    if (!selectedId || !nodeMap.has(selectedId)) {
      insp.innerHTML = `
        <div class="insp-empty">
          <h3>Оглядач Колеса комбінацій</h3>
          <p>Натисніть на будь-який <strong>елемент</strong> (зовнішнє кільце), <strong>парну синергію</strong> (середнє кільце), <strong>тріаду/тетра-цикл</strong> (внутрішнє кільце) або <strong>Абсолютний каскад</strong> у центрі, щоб побачити рецепт утворення та подальші комбінації.</p>
          <div class="insp-tier-pills">
            <button type="button" class="tab-btn ${filterTier === "all" ? "active" : ""}" data-tier="all">Усі рівні</button>
            <button type="button" class="tab-btn ${filterTier === "0" ? "active" : ""}" data-tier="0">10 Стихій</button>
            <button type="button" class="tab-btn ${filterTier === "1" ? "active" : ""}" data-tier="1">21 Парна</button>
            <button type="button" class="tab-btn ${filterTier === "2" ? "active" : ""}" data-tier="2">3 Тріади</button>
          </div>
        </div>
      `;
      return;
    }

    const n = nodeMap.get(selectedId);
    const rel = getDirectRelations(n.id);

    // Як утворюється
    let parentsHtml = "";
    if (n.kind === "element") {
      parentsHtml = `<div class="insp-note">Первинний елемент (Праймер): накладається будь-якою атакою, заклинанням чи стрілою типу <strong>${n.name}</strong>. Тривалість маркера: 1 раунд.</div>`;
    } else if (n.kind === "pair") {
      parentsHtml = `
        <div class="insp-chips">
          ${n.inputs
            .map((elId) => {
              const e = nodeMap.get(elId);
              return `<button type="button" class="insp-chip is-par-chip" data-jump-node="${e.id}" style="--chip-c:${e.color};">
                ${getReactionIconSvg(e.id, e.color)}<span>${e.name}</span>
              </button>`;
            })
            .join(`<span class="insp-plus">+</span>`)}
        </div>
      `;
    } else if (n.kind === "chain") {
      parentsHtml = `
        <div class="insp-steps">${n.steps.map((s) => `<p>${s}</p>`).join("")}</div>
        <div class="insp-chips">
          ${n.viaReactions
            .map((pid) => {
              const p = nodeMap.get(pid);
              return `<button type="button" class="insp-chip is-par-chip" data-jump-node="${p.id}" style="--chip-c:${p.color};">
                ${getReactionIconSvg(p.id, p.color)}<span>${p.name}</span>
              </button>`;
            })
            .join("")}
        </div>
      `;
    } else if (n.kind === "cascade") {
      parentsHtml = `
        <div class="insp-steps">${n.steps.map((s) => `<p>${s}</p>`).join("")}</div>
        <div class="insp-note">Необхідно накласти на одну ціль усі 10 стихійних маркерів за 2 раунди (або синхронним кастом групи).</div>
      `;
    }

    // Що можна зробити далі
    let nextHtml = "";
    if (n.kind === "element") {
      const pairChildren = PAIR_REACTIONS.filter((p) => p.inputs.includes(n.id));
      const chainChildren = ADVANCED_CHAINS.filter((c) => c.inputs.includes(n.id));
      nextHtml = `
        <div class="insp-sublbl">Парні реакції (${pairChildren.length}) — додайте другий елемент:</div>
        <div class="insp-next-list">
          ${pairChildren
            .map((p) => {
              const otherId = p.inputs.find((i) => i !== n.id);
              const otherEl = nodeMap.get(otherId);
              return `
              <button type="button" class="insp-next-btn" data-jump-node="${p.id}">
                <span class="nxt-ico">${getReactionIconSvg(p.id, p.color)}</span>
                <span class="nxt-txt">
                  <strong>${p.name}</strong>
                  <small>+ ${otherEl.name}</small>
                </span>
              </button>`;
            })
            .join("")}
        </div>
        ${
          chainChildren.length
            ? `<div class="insp-sublbl">Вищі ланцюги за участі цієї стихії (${chainChildren.length}):</div>
               <div class="insp-next-list">
                 ${chainChildren
                   .map(
                     (c) => `
                   <button type="button" class="insp-next-btn" data-jump-node="${c.id}">
                     <span class="nxt-ico">${getReactionIconSvg(c.id, c.color)}</span>
                     <span class="nxt-txt"><strong>${c.name}</strong><small>${c.tierLabel}</small></span>
                   </button>`
                   )
                   .join("")}
               </div>`
            : ""
        }
      `;
    } else if (n.kind === "pair") {
      const chainTargets = ADVANCED_CHAINS.filter((c) => c.viaReactions.includes(n.id));
      if (chainTargets.length) {
        nextHtml = `
          <div class="insp-next-list">
            ${chainTargets
              .map((c) => {
                const cat = nodeMap.get(c.catalystElement);
                return `
                <button type="button" class="insp-next-btn" data-jump-node="${c.id}">
                  <span class="nxt-ico">${getReactionIconSvg(c.id, c.color)}</span>
                  <span class="nxt-txt">
                    <strong>${c.name} (${c.tierLabel})</strong>
                    <small>Каталізатор: + ${cat ? cat.name : c.inputs.join(" + ")}</small>
                  </span>
                </button>`;
              })
              .join("")}
          </div>
        `;
      } else {
        nextHtml = `
          <div class="insp-note">Ця парна реакція є завершеним ефектом, але її елементи можна додати в ланцюг до фінального каскаду:</div>
          <div class="insp-next-list">
            <button type="button" class="insp-next-btn" data-jump-node="${ABSOLUTE_CASCADE.id}">
              <span class="nxt-ico">${getReactionIconSvg(ABSOLUTE_CASCADE.id, ABSOLUTE_CASCADE.color)}</span>
              <span class="nxt-txt"><strong>${ABSOLUTE_CASCADE.name}</strong><small>Зібрати всі 10 стихій на цілі</small></span>
            </button>
          </div>
        `;
      }
    } else if (n.kind === "chain") {
      nextHtml = `
        <div class="insp-next-list">
          <button type="button" class="insp-next-btn" data-jump-node="${ABSOLUTE_CASCADE.id}">
            <span class="nxt-ico">${getReactionIconSvg(ABSOLUTE_CASCADE.id, ABSOLUTE_CASCADE.color)}</span>
            <span class="nxt-txt"><strong>${ABSOLUTE_CASCADE.name}</strong><small>Фінальний синтез усіх 10 стихій у чисту Силову шкоду (Force)</small></span>
          </button>
        </div>
      `;
    } else {
      nextHtml = `<div class="insp-note">Вершина ланцюгів: простір у 50 фт колапсує у вакуум, конвертуючи накопичену енергію в чисту невідворотну Силову (Force) шкоду!</div>`;
    }

    insp.innerHTML = `
      <div class="insp-header" style="--insp-c:${n.color};">
        <div class="insp-icon">${getReactionIconSvg(n.id, n.color)}</div>
        <div>
          <span class="insp-tier">${n.tierLabel}</span>
          <h3>${n.name}</h3>
          ${n.debuffName ? `<div class="insp-debuff">Дебаф: ${n.debuffName}</div>` : ""}
        </div>
      </div>

      <div class="insp-block">
        <h4>Механічний ефект</h4>
        <p>${n.effect}</p>
      </div>

      <div class="insp-block">
        <h4>Як утворюється</h4>
        ${parentsHtml}
      </div>

      <div class="insp-block">
        <h4>Що можна зробити з комбінації далі (${rel.children.size ? "доступні еволюції" : "фінал"})</h4>
        ${nextHtml}
      </div>
    `;
  }

  function renderComboSimResult() {
    const box = document.getElementById("combo-sim-result");
    if (!box) return;

    document.querySelectorAll("[data-combo-el]").forEach((btn) => {
      btn.classList.toggle("active", comboQueue.includes(btn.dataset.comboEl));
    });

    if (comboQueue.length === 0) {
      box.innerHTML = `<span class="muted">Оберіть 2–4 елементи вище, щоб перевірити активну комбінацію та підсвітити її на колесі.</span>`;
      return;
    }

    if (comboQueue.length === 1) {
      const el = nodeMap.get(comboQueue[0]);
      const pairCount = PAIR_REACTIONS.filter((p) => p.inputs.includes(el.id)).length;
      box.innerHTML = `<strong>Праймер:</strong> ${el.name} («${el.debuffName}»). Має <strong>${pairCount}</strong> парних комбінацій — додайте другий елемент!`;
      return;
    }

    const set = new Set(comboQueue);
    // Перевірка Каскаду 10 стихій
    if (set.size === 10) {
      selectedId = ABSOLUTE_CASCADE.id;
      box.innerHTML = `<strong class="res-hit">АБСОЛЮТНИЙ КАСКАД:</strong> ${ABSOLUTE_CASCADE.name}! Усі 10 стихій синтезуються в чисту Силову шкоду (50 фт вакуум).`;
      return;
    }

    // Перевірка Тетра / Тріад
    const matchedChain = [...ADVANCED_CHAINS]
      .sort((a, b) => b.inputs.length - a.inputs.length)
      .find((c) => c.inputs.every((i) => set.has(i)));

    // Перевірка усіх парних реакцій у вибраному наборі
    const matchedPairs = PAIR_REACTIONS.filter((p) => p.inputs.every((i) => set.has(i)));

    if (matchedChain) {
      selectedId = matchedChain.id;
      box.innerHTML = `<strong class="res-hit">ВИЩИЙ ЛАНЦЮГ (${matchedChain.tierLabel}):</strong> ${matchedChain.name} — ${matchedChain.effect}`;
    } else if (matchedPairs.length > 0) {
      const lastEl = comboQueue[comboQueue.length - 1];
      const latestPair =
        matchedPairs.find((p) => p.inputs.includes(lastEl)) || matchedPairs[matchedPairs.length - 1];
      selectedId = latestPair.id;
      const chainsNext = ADVANCED_CHAINS.filter((c) => c.viaReactions.includes(latestPair.id));
      const hint = chainsNext.length
        ? ` | Можна розвинути у: <strong>${chainsNext.map((c) => c.name).join(", ")}</strong>`
        : "";
      box.innerHTML = `<strong class="res-hit">СИНЕРГІЯ (${matchedPairs.length}):</strong> ${matchedPairs.map((p) => p.name).join(" • ")}${hint}`;
    } else {
      selectedId = comboQueue[comboQueue.length - 1];
      box.innerHTML = `Обрані елементи (${comboQueue.map((id) => nodeMap.get(id).shortName).join(" + ")}) не утворюють прямої пари — на цілі висять базові елементальні маркери (або продовжуйте до 10 стихій для Абсолютного каскаду!).`;
    }
  }

  function attachEvents() {
    rootEl.addEventListener("click", (ev) => {
      const nodeEl = ev.target.closest("[data-node-id]");
      if (nodeEl) {
        selectedId = nodeEl.dataset.nodeId;
        renderWheelSvg();
        renderInspector();
        return;
      }

      const jumpEl = ev.target.closest("[data-jump-node]");
      if (jumpEl) {
        selectedId = jumpEl.dataset.jumpNode;
        renderWheelSvg();
        renderInspector();
        return;
      }

      const comboBtn = ev.target.closest("[data-combo-el]");
      if (comboBtn) {
        const elId = comboBtn.dataset.comboEl;
        if (comboQueue.includes(elId)) {
          comboQueue = comboQueue.filter((x) => x !== elId);
        } else {
          comboQueue.push(elId);
        }
        renderComboSimResult();
        renderWheelSvg();
        renderInspector();
        return;
      }

      if (ev.target.closest("#wheel-reset-btn")) {
        comboQueue = [];
        selectedId = "crystalline_monolith";
        filterTier = "all";
        renderComboSimResult();
        renderWheelSvg();
        renderInspector();
        return;
      }

      if (ev.target.closest("#wheel-show-all-btn")) {
        comboQueue = [];
        selectedId = null;
        renderComboSimResult();
        renderWheelSvg();
        renderInspector();
        return;
      }

      const tierBtn = ev.target.closest("[data-tier]");
      if (tierBtn) {
        filterTier = tierBtn.dataset.tier;
        renderWheelSvg();
        renderInspector();
      }
    });

    rootEl.addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches("[data-node-id]")) {
        ev.preventDefault();
        selectedId = ev.target.dataset.nodeId;
        renderWheelSvg();
        renderInspector();
      }
    });
  }

  renderWheelLayout();
})();
