// Повний каталог Арсеналу BG3 & Кодексу Триєдності:
// 1) 32 Зачаровані стріли (формула Slaying 2×/4×, каскадний рикошет)
// 2) Магічні сувої (правила BG3 vs D&D 2024, таблиця 0–9 кола + Епічні I–III, 24 ключові сувої)
// 3) 21 Спецприйом зброї BG3 + реєстр усіх 34 архетипів зброї (математика Weapon Action DC та Hybrid DC)
// Усі відстані конвертовано у фути (фт), назви уніфіковано за 05_standardized_glossary.txt

(function (root) {
  "use strict";

  // Детермінований генератор унікальних SVG-емблем для кожної стріли, сувою та спецприйому
  const ARROW_GLYPHS = {
    arrow_aberration_slaying: `<circle cx="13" cy="27" r="4"/><circle cx="13" cy="27" r="1.4" fill="currentColor"/><path d="M9 22c-2-2-2-6 0-8M17 31c2 2 6 2 8 0"/>`,
    arrow_acid: `<path d="M10 24c0 3 2 5 5 5s4-3 2-6l-2-4z"/><circle cx="10" cy="31" r="1.3" fill="currentColor"/>`,
    arrow_arcane_interference: `<polygon points="12,18 17,23 12,28 7,23"/><path d="M7 16l12 12"/>`,
    arrow_beast_slaying: `<path d="M9 29c1-4 4-6 8-5M8 24l3 2M13 21l2 3"/>`,
    arrow_construct_slaying: `<polygon points="12,19 18,22 18,29 12,32 6,29 6,22"/><circle cx="12" cy="25.5" r="1.8"/>`,
    arrow_darkness: `<path d="M15 20a6 6 0 1 0 3 10 4.5 4.5 0 1 1-3-10z" fill="currentColor" fill-opacity="0.35"/>`,
    arrow_dragon_slaying: `<path d="M6 26l6-6 3 4 5-2-4 7-7 2z"/><polygon points="29,7 35,7 33,13"/>`,
    arrow_elemental_slaying: `<polygon points="12,18 16,25 12,32 8,25"/><circle cx="12" cy="25" r="5" stroke-dasharray="2 2"/>`,
    arrow_fiend_slaying: `<path d="M8 23c1-4 4-5 5-1M16 25c3-2 4 1 2 4M9 29h7"/>`,
    arrow_fire: `<path d="M12 19c2 3 5 5 5 8a5 5 0 0 1-10 0c0-3 2-5 5-8z" fill="currentColor" fill-opacity="0.35"/>`,
    arrow_humanoid_slaying: `<circle cx="12" cy="22" r="2.6"/><path d="M7 31c0-3 10-3 10 0"/>`,
    arrow_ice: `<path d="M12 18v12M7 21l10 6M17 21l-10 6"/>`,
    arrow_ilmater: `<path d="M8 25h8M12 21v8"/><circle cx="12" cy="25" r="5.5" stroke-dasharray="3 2"/>`,
    arrow_lightning: `<polygon points="14,17 9,25 13,25 11,33 17,24 13,24"/>`,
    arrow_many_targets: `<path d="M8 32L29 11M14 34L35 13M4 26L25 5"/>`,
    arrow_monstrosity_slaying: `<path d="M7 22l3 4 3-4 3 4 3-4"/><circle cx="10" cy="29" r="1.2" fill="currentColor"/><circle cx="16" cy="29" r="1.2" fill="currentColor"/>`,
    arrow_roaring_thunder: `<circle cx="12" cy="26" r="2.2" fill="currentColor"/><path d="M7 21a7 7 0 0 0 0 10M17 21a7 7 0 0 1 0 10"/>`,
    arrow_salving: `<rect x="10" y="20" width="4" height="10" rx="1"/><rect x="7" y="23" width="10" height="4" rx="1"/>`,
    arrow_transposition: `<polygon points="10,20 17,20 13.5,25 17,30 10,30 13.5,25"/>`,
    arrow_undead_slaying: `<circle cx="12" cy="24" r="4"/><path d="M10 28v3M14 28v3"/><circle cx="10.8" cy="23.5" r="0.9" fill="currentColor"/><circle cx="13.2" cy="23.5" r="0.9" fill="currentColor"/>`,
    arrow_smokepowder: `<circle cx="12" cy="26" r="4.8" fill="currentColor" fill-opacity="0.3"/><path d="M12 19v-2M17 21l2-2M17 31l2 2M7 21l-2-2"/>`,
    arrow_piercing: `<line x1="5" y1="35" x2="35" y2="5" stroke-width="2.4"/><line x1="16" y1="12" x2="28" y2="24" stroke-dasharray="2 2"/>`,
    arrow_barbed: `<path d="M22 12l-3 5M28 18l-5 3M17 17l-3 5M23 23l-5 3"/>`,
    arrow_world_harpoon: `<path d="M6 34l9-9M15 25l3-7M15 25l7-3"/><circle cx="9" cy="21" r="2.2"/>`,
    arrow_world_sparrow: `<path d="M7 28c2-5 6-6 9-3l3-1-2 4c-2 2-6 3-10 0z"/>`,
    arrow_world_plain: `<rect x="7" y="23" width="9" height="6" rx="1"/><line x1="6" y1="20" x2="18" y2="32"/>`,
    arrow_world_ballista: `<line x1="6" y1="34" x2="34" y2="6" stroke-width="2.6"/><rect x="8" y="24" width="8" height="8"/>`,
    arrow_cut_celestial: `<circle cx="12" cy="26" r="3.2"/><path d="M5 23c3-4 11-4 14 0"/>`,
    arrow_cut_fey: `<path d="M12 20c3-3 7 0 4 5s-4 5-4 5-1 0-4-5 1-8 4-5z"/>`,
    arrow_cut_giant: `<polygon points="8,30 12,18 16,30"/><line x1="6" y1="30" x2="18" y2="30"/>`,
    arrow_cut_ooze: `<path d="M7 29c0-5 2-8 5-8s5 3 5 8c-3 2-7 2-10 0z"/><circle cx="14" cy="19" r="1.4"/>`,
    arrow_cut_plant: `<path d="M12 31V19M12 25c-4 0-5-4-2-6M12 23c4 0 5-4 2-6"/>`
  };

  const SCROLL_GLYPHS = {
    magic_missile: `<path d="M14 17l12-2-4 6 4 6-12-2z"/>`,
    shield: `<path d="M14 14h12v7c0 5-6 8-6 8s-6-3-6-8v-7z"/>`,
    mage_armor: `<polygon points="20,13 27,18 25,28 15,28 13,18"/>`,
    grease: `<path d="M14 25c0-4 6-9 6-9s6 5 6 9a6 6 0 0 1-12 0z"/>`,
    bless: `<path d="M20 13v16M14 19h12"/><circle cx="20" cy="19" r="3"/>`,
    guiding_bolt: `<circle cx="20" cy="21" r="4"/><path d="M12 21h4M24 21h4M20 13v4M20 25v4"/>`,
    misty_step: `<path d="M13 23c2-4 5-4 7 0s5 4 7 0"/><circle cx="15" cy="17" r="1.4" fill="currentColor"/><circle cx="25" cy="17" r="1.4" fill="currentColor"/>`,
    hold_person: `<rect x="14" y="15" width="12" height="12" rx="2"/><line x1="17" y1="15" x2="17" y2="27"/><line x1="23" y1="15" x2="23" y2="27"/>`,
    fireball: `<circle cx="20" cy="22" r="6" fill="currentColor" fill-opacity="0.3"/><path d="M20 13l2 4 4-2-2 4 4 2-4 2"/>`,
    lightning_bolt: `<polygon points="22,13 15,21 20,21 17,29 25,20 20,20"/>`,
    counterspell: `<circle cx="20" cy="21" r="6"/><line x1="15" y1="26" x2="25" y2="16"/>`,
    haste: `<path d="M13 16l6 5-6 5M21 16l6 5-6 5"/>`,
    revivify: `<path d="M20 14c-4 0-6 4-2 8l2 5 2-5c4-4 2-8-2-8z"/>`,
    hypnotic_pattern: `<circle cx="20" cy="21" r="7"/><circle cx="20" cy="21" r="3.5"/><circle cx="20" cy="21" r="1" fill="currentColor"/>`,
    wall_of_fire: `<path d="M13 27v-7l3 3 4-7 4 7 3-3v7z"/>`,
    dimension_door: `<rect x="14" y="14" width="12" height="14" rx="1"/><circle cx="23" cy="21" r="1.3" fill="currentColor"/>`,
    polymorph: `<polygon points="14,15 26,15 20,21 26,27 14,27"/>`,
    cone_of_cold: `<polygon points="13,27 20,14 27,27"/>`,
    hold_monster: `<polygon points="20,13 28,21 20,29 12,21"/><rect x="17" y="18" width="6" height="6"/>`,
    chain_lightning: `<polyline points="12,26 17,17 21,23 27,15"/>`,
    disintegrate: `<line x1="12" y1="21" x2="24" y2="21"/><circle cx="26" cy="17" r="1.2" fill="currentColor"/><circle cx="28" cy="21" r="1.2" fill="currentColor"/><circle cx="26" cy="25" r="1.2" fill="currentColor"/>`,
    globe_of_invulnerability: `<circle cx="20" cy="21" r="7" stroke-dasharray="3 2"/><polygon points="20,16 24,21 20,26 16,21"/>`,
    wish: `<polygon points="20,13 22,18 27,18 23,22 25,27 20,24 15,27 17,22 13,18 18,18"/>`,
    ep_sp_obliterate: `<circle cx="20" cy="21" r="6"/><path d="M12 13l16 16M28 13L12 29"/>`
  };

  const ACTION_GLYPHS = {
    backbreaker: `<path d="M9 14c7 4 15 4 22 0M14 20h12M12 27l8-5 8 5"/>`,
    brace_melee: `<path d="M10 30L28 12M12 12v18M12 30h16"/>`,
    cleave: `<path d="M7 25c8-10 18-10 26 0"/><path d="M12 13l16 16"/>`,
    concussive_smash: `<rect x="12" y="8" width="16" height="9" rx="2"/><path d="M20 17v15M10 23c-2-2-2-5 0-7M30 23c2-2 2-5 0-7"/>`,
    disarming_strike: `<path d="M9 28l18-18M23 26c3-3 6-2 7 1"/><path d="M11 11l7 7"/>`,
    flourish: `<path d="M8 29C14 14 26 26 32 10"/><circle cx="32" cy="10" r="2.5" fill="currentColor"/>`,
    heartstopper: `<path d="M20 31s-9-6-9-13a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13z"/><path d="M14 20h12"/>`,
    lacerate: `<path d="M9 12l22 16M13 8l20 15M6 17l20 15"/>`,
    maiming_strike: `<path d="M11 9v16l10 6M29 14L15 26"/><circle cx="21" cy="31" r="2"/>`,
    piercing_strike: `<polygon points="20,5 25,20 20,35 15,20"/><line x1="10" y1="20" x2="30" y2="20"/>`,
    pommel_strike: `<path d="M20 7v17M13 24h14"/><circle cx="20" cy="30" r="4" fill="currentColor" fill-opacity="0.3"/>`,
    prepare: `<polygon points="20,6 31,14 27,32 13,32 9,14"/><path d="M20 13v13M15 19l5 7 5-7"/>`,
    rush_attack: `<path d="M7 20h23M22 12l8 8-8 8M7 14h8M7 26h8"/>`,
    tenacity: `<circle cx="20" cy="20" r="11"/><polygon points="20,12 24,20 20,28 16,20" fill="currentColor" fill-opacity="0.35"/>`,
    topple: `<path d="M11 29L27 11M8 21c4 5 12 7 21 5"/>`,
    weakening_strike: `<path d="M12 10h16v8c0 6-8 11-8 11s-8-5-8-11v-8z"/><path d="M15 13l10 12"/>`,
    brace_ranged: `<path d="M14 8c8 6 8 18 0 24M14 8v24M14 20h16"/>`,
    hamstring_shot: `<path d="M8 28c4-9 10-15 18-18M19 29l11-11"/><path d="M12 31l7-3"/>`,
    mobile_shot: `<path d="M7 17h19M20 11l6 6-6 6M9 26h21M24 21l6 5-6 5"/>`,
    piercing_shot: `<line x1="6" y1="20" x2="34" y2="20"/><polygon points="29,16 35,20 29,24"/><line x1="20" y1="9" x2="20" y2="31" stroke-dasharray="3 2"/>`,
    pin_down: `<path d="M20 6v24M14 14l6 6 6-6"/><rect x="11" y="29" width="18" height="4" rx="1"/>`
  };

  function getArsenalIconSvg(kind, id, color) {
    const c = color || "#f4d06f";
    if (kind === "arrow") {
      const glyph = ARROW_GLYPHS[id] || `<circle cx="13" cy="27" r="3.5"/>`;
      return `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="32" x2="33" y2="7"/><polygon points="27,7 34,6 33,13" fill="${c}" fill-opacity="0.35"/><path d="M8 32l-3-3M8 32l3 3"/>${glyph}</g></svg>`;
    }
    if (kind === "scroll") {
      const glyph = SCROLL_GLYPHS[id] || `<circle cx="20" cy="21" r="5"/>`;
      return `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><g stroke="${c}" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M11 9h19a3 3 0 0 1 0 6H12v17a3 3 0 0 1-3-3V12a3 3 0 0 1 2-3z" fill="${c}" fill-opacity="0.12"/><path d="M12 32h16a3 3 0 0 0 3-3V15"/>${glyph}</g></svg>`;
    }
    const glyph = ACTION_GLYPHS[id] || `<circle cx="20" cy="20" r="10"/>`;
    return `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><g stroke="${c}" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round">${glyph}</g></svg>`;
  }

  // ============================================================================
  // 1. ЗАЧАРОВАНІ СТРІЛИ BG3 + ХОУМБРЮ-КРАФТ
  // ============================================================================
  const ARROWS_META = {
    craftingRule:
      "Хоумбрю-крафт (ХОУМБРЮ МЕХАНІКИ): зачаровані стріли з BG3 виготовляються за стандартною механікою виготовлення стріл D&D + вкладанням залишку комірок заклинань під час Довгого відпочинку (ДВ). Можна закладати ефекти лише тих заклинань, якими володіє майстер (опціонально — комірки союзників / 2, якщо інший гравець передає заряд своїх чар під час ДВ).",
    slayingFormula:
      "DamageSlaying = 2 × (Кубики зброї + мод. СПР + Зачарування + Влучний стрілець (+10) + STRTitanstring + ∑ Weapon Riders). За наявності вразливості до колючої шкоди (аура Bhaalist Armour в радіусі 10 фт або кинджал Bloodthirst) підсумкова шкода досягає 4×!",
    manyTargetsRule:
      "Стріла багатьох цілей (Arrow of Many Targets) завдає 100% шкоди першій цілі та рикошетить у до 3 додаткових ворогів на 50% базової шкоди зброї, але переносить на всі 4 цілі 100% отрут, дебафів і он-хіт ефектів (Bane, Reverberation, Radiating Orb). Здібність Містичного лучника Curving Shot працює з усіма стрілами, КРІМ: Стріли багатьох цілей (Arrow of Many Targets), Цілющої стріли (Arrow of Salving) та Стріли транспозиції (Arrow of Transposition)."
  };

  const ARROWS = [
    {
      id: "arrow_aberration_slaying",
      name: "Стріла вбивства аберацій (Arrow of Aberration Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Дуже рідкісний (Very Rare)",
      damage: "2 × Шкода зброї (проти Аберацій)",
      saveAoe: "Без рятівного кидка",
      color: "#c084fc",
      effect: "Подвоює всю збройову шкоду проти Аберацій (ілітидів, спостерігачів, Нетерийського Мозку)."
    },
    {
      id: "arrow_acid",
      name: "Кислотна стріла (Arrow of Acid)",
      category: "regular",
      subtag: "elemental",
      rarity: "Звичайний (Common)",
      damage: "Шкода зброї + 2d4 Кислотна",
      saveAoe: "Сейв СПР нівелює 2d4 Кислотна; радіус 7 фт",
      color: "#84cc16",
      effect: "Завдає кислотної шкоди по площі 7 фт та створює постійну калюжу кислоти (−2 КБ усім істотам на ній)."
    },
    {
      id: "arrow_arcane_interference",
      name: "Стріла магічної перешкоди (Arrow of Arcane Interference)",
      category: "regular",
      subtag: "tactical",
      rarity: "Рідкісний (Rare)",
      damage: "Шкода зброї",
      saveAoe: "Без рятівного кидка на ефекти при влучанні",
      color: "#38bdf8",
      effect: "Миттєво та гарантовано розриває Концентрацію цілі й накладає стан Німота (Silenced) на 1 хід."
    },
    {
      id: "arrow_beast_slaying",
      name: "Стріла вбивства звірів (Arrow of Beast Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Незвичайний (Uncommon)",
      damage: "2 × Шкода зброї (проти Звірів)",
      saveAoe: "Без рятівного кидка",
      color: "#f59e0b",
      effect: "Подвоює збройову шкоду проти всіх істот типу Звір (Beasts)."
    },
    {
      id: "arrow_construct_slaying",
      name: "Стріла вбивства конструктів (Arrow of Construct Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Незвичайний (Uncommon)",
      damage: "2 × Шкода зброї (проти Конструктів)",
      saveAoe: "Без рятівного кидка",
      color: "#94a3b8",
      effect: "Подвоює збройову шкоду проти конструктів (Сталевої Варти, големів, автоматонів)."
    },
    {
      id: "arrow_darkness",
      name: "Стріла темряви (Arrow of Darkness)",
      category: "regular",
      subtag: "tactical",
      rarity: "Незвичайний (Uncommon)",
      damage: "Шкода зброї (при влучанні)",
      saveAoe: "Радіус 10 фт, тривалість 3 ходи",
      color: "#a855f7",
      effect: "Створює хмару магічної темряви (Darkness) без витрати Концентрації: засліплює істот усередині та блокує простріл."
    },
    {
      id: "arrow_dragon_slaying",
      name: "Стріла вбивства драконів (Arrow of Dragon Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Дуже рідкісний (Very Rare)",
      damage: "2 × Шкода зброї (проти Драконів)",
      saveAoe: "Без рятівного кидка",
      color: "#ef4444",
      effect: "Подвоює збройову шкоду проти драконів (Ансур, Червоний дракон тощо)."
    },
    {
      id: "arrow_elemental_slaying",
      name: "Стріла вбивства елементалів (Arrow of Elemental Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Незвичайний (Uncommon)",
      damage: "2 × Шкода зброї (проти Елементалів)",
      saveAoe: "Без рятівного кидка",
      color: "#22d3ee",
      effect: "Подвоює збройову шкоду проти елементалів та мірмідонів."
    },
    {
      id: "arrow_fiend_slaying",
      name: "Стріла вбивства ісчадь (Arrow of Fiend Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Незвичайний (Uncommon)",
      damage: "2 × Шкода зброї (проти Ісчадь)",
      saveAoe: "Без рятівного кидка",
      color: "#fb7185",
      effect: "Подвоює збройову шкоду проти дияволів, демонів та камбіонів."
    },
    {
      id: "arrow_fire",
      name: "Вогняна стріла (Arrow of Fire)",
      category: "regular",
      subtag: "elemental",
      rarity: "Звичайний (Common)",
      damage: "Шкода зброї + 2d4 Вогонь",
      saveAoe: "Сейв СПР нівелює 2d4 Вогонь; радіус 7 фт",
      color: "#f97316",
      effect: "Створює поверхню вогню на 2 ходи в радіусі 7 фт, підпалює мастило та детонує вибухівку."
    },
    {
      id: "arrow_humanoid_slaying",
      name: "Стріла вбивства гуманоїдів (Arrow of Humanoid Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Дуже рідкісний (Very Rare)",
      damage: "2 × Шкода зброї (проти Гуманоїдів)",
      saveAoe: "Без рятівного кидка",
      color: "#f43f5e",
      effect: "Найуніверсальніша бурст-стріла: подвоює шкоду проти всіх гуманоїдних ворогів та босів."
    },
    {
      id: "arrow_ice",
      name: "Крижана стріла (Arrow of Ice)",
      category: "regular",
      subtag: "elemental",
      rarity: "Звичайний (Common)",
      damage: "Шкода зброї + 2d4 Холод",
      saveAoe: "Сейв СПР нівелює 2d4 Холод; радіус 7 фт",
      color: "#38bdf8",
      effect: "Створює слизьку поверхню льоду на 2 ходи в радіусі 7 фт, змушуючи ворогів падати ниць (Prone) при спробі руху."
    },
    {
      id: "arrow_ilmater",
      name: "Стріла Ільматера (Arrow of Ilmater)",
      category: "regular",
      subtag: "tactical",
      rarity: "Незвичайний (Uncommon)",
      damage: "Шкода зброї + 1d4 Некротична",
      saveAoe: "Без рятівного кидка",
      color: "#a855f7",
      effect: "Накладає дебаф, що повністю забороняє цілі відновлювати Очки здоров'я (ХП) протягом 1 ходу."
    },
    {
      id: "arrow_lightning",
      name: "Стріла блискавки (Arrow of Lightning)",
      category: "regular",
      subtag: "elemental",
      rarity: "Звичайний (Common)",
      damage: "Шкода зброї + 2d4 Електрика",
      saveAoe: "Сейв СПР нівелює 2d4 Електрика; радіус 7 фт",
      color: "#60a5fa",
      effect: "Уражає площу 7 фт, електризує воду, подвоює шкоду по стану Мокрий (Wet) і максимізується через Руйнівний гнів (Destructive Wrath)."
    },
    {
      id: "arrow_many_targets",
      name: "Стріла багатьох цілей (Arrow of Many Targets)",
      category: "regular",
      subtag: "tactical",
      rarity: "Рідкісний (Rare)",
      damage: "100% зброї (1-ша) + 50% зброї (до 3 цілей)",
      saveAoe: "Окремі кидки атаки по кожній із 4 цілей",
      color: "#f4d06f",
      effect: "Рикошетить у до 3 додаткових цілей, переносячи на всіх 4 ворогів 100% отрут та он-хіт ефектів (Bane, Reverberation, Radiating Orb)."
    },
    {
      id: "arrow_monstrosity_slaying",
      name: "Стріла вбивства монстрів (Arrow of Monstrosity Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Незвичайний (Uncommon)",
      damage: "2 × Шкода зброї (проти Монстрів)",
      saveAoe: "Без рятівного кидка",
      color: "#fb923c",
      effect: "Подвоює збройову шкоду проти монструозних істот (ведмедесовів, булетів, фазових павуків, карг)."
    },
    {
      id: "arrow_roaring_thunder",
      name: "Стріла ревучого грому (Arrow of Roaring Thunder)",
      category: "regular",
      subtag: "elemental",
      rarity: "Незвичайний (Uncommon)",
      damage: "Шкода зброї (при влучанні)",
      saveAoe: "Сейв СИЛ нівелює відштовхування; радіус 7 фт",
      color: "#818cf8",
      effect: "Створює ударну хвилю в радіусі 7 фт, яка відкидає всі цілі на 17 фт (можна стріляти в підлогу поруч із ворогами)."
    },
    {
      id: "arrow_salving",
      name: "Цілюща стріла (Arrow of Salving)",
      category: "regular",
      subtag: "utility",
      rarity: "Рідкісний (Rare)",
      damage: "Без шкоди (Утилітарна)",
      saveAoe: "Без рятівного кидка (витрачає повну Дію)",
      color: "#2ec4b6",
      effect: "Миттєво знімає зі союзника стани Отруєний, Паралізований та Засліплений; не сумісна з Extra Attack чи Curving Shot."
    },
    {
      id: "arrow_transposition",
      name: "Стріла транспозиції (Arrow of Transposition)",
      category: "regular",
      subtag: "utility",
      rarity: "Рідкісний (Rare)",
      damage: "Без шкоди (Утилітарна)",
      saveAoe: "Без рятівного кидка (витрачає повну Дію)",
      color: "#22d3ee",
      effect: "Телепортує стрільця в точку приземлення стріли (аналог Туманного кроку без витрати слота заклинань)."
    },
    {
      id: "arrow_undead_slaying",
      name: "Стріла вбивства нежиті (Arrow of Undead Slaying)",
      category: "regular",
      subtag: "slaying",
      rarity: "Незвичайний (Uncommon)",
      damage: "2 × Шкода зброї (проти Нежиті)",
      saveAoe: "Без рятівного кидка",
      color: "#9333ea",
      effect: "Подвоює збройову шкоду проти нежиті (личів, вампірів, лицарів смерті)."
    },
    {
      id: "arrow_smokepowder",
      name: "Стріла димного пороху (Smokepowder Arrow)",
      category: "regular",
      subtag: "elemental",
      rarity: "Рідкісний (Rare)",
      damage: "4d6 Вогонь + 4d6 Силова",
      saveAoe: "Сейв СПР ділить шкоду навпіл; радіус 17 фт",
      color: "#f97316",
      effect: "Надпотужний вибух у радіусі 17 фт на 8d6 комбінованої шкоди, що гарантовано відкидає цілі на 10 фт."
    },
    {
      id: "arrow_piercing",
      name: "Прошивна стріла (Arrow of Piercing)",
      category: "special",
      subtag: "tactical",
      rarity: "Спеціальний / Звичайний",
      damage: "100% зброї (1-ша) + 50% (лінія позаду)",
      saveAoe: "Лінійне пробиття позаду основної цілі",
      color: "#cbd5e1",
      effect: "Спеціальна стріла обмеженого дропу: пробиває основну ціль і завдає половини шкоди ворогам на прямій лінії за нею."
    },
    {
      id: "arrow_barbed",
      name: "Зазубрена стріла (Barbed Arrow)",
      category: "special",
      subtag: "tactical",
      rarity: "Спеціальний / Звичайний",
      damage: "Шкода зброї + стан Розірвані судини (Ruptured)",
      saveAoe: "Сейв СТА проти стану Ruptured",
      color: "#f87171",
      effect: "Спеціальна стріла: накладає Ruptured — ціль отримує 1d4 Колючої шкоди за кожні 5 фт переміщення (масштабовано до d4/5 фт)."
    },
    // 4 предмети світу
    {
      id: "arrow_world_harpoon",
      name: "Арканна гарпунна стріла (Arcane Harpoon Arrow)",
      category: "unusable",
      subtag: "world",
      rarity: "Предмет світу (Unusable)",
      damage: "Не використовується в бою",
      saveAoe: "—",
      color: "#64748b",
      effect: "Декоративний предмет світу (разом із Полювання на горобців, Звичайна стріла, Стріла балісти), який неможливо зарядити в лук чи арбалет."
    },
    {
      id: "arrow_world_sparrow",
      name: "Стріла вбивства горобців (Arrow of Sparrow Slaying)",
      category: "unusable",
      subtag: "world",
      rarity: "Предмет світу (Unusable)",
      damage: "Не використовується в бою",
      saveAoe: "—",
      color: "#64748b",
      effect: "Сюжетний/гумористичний об'єкт інвентарю в файлах BG3 без бойового застосування."
    },
    {
      id: "arrow_world_plain",
      name: "Звичайна декоративна стріла (Mundane Arrow Prop)",
      category: "unusable",
      subtag: "world",
      rarity: "Предмет світу (Unusable)",
      damage: "Не використовується в бою",
      saveAoe: "—",
      color: "#64748b",
      effect: "Фізичний проп-боєприпас без магічного заряду (базові постріли у BG3 нескінченні)."
    },
    {
      id: "arrow_world_ballista",
      name: "Стріла балісти (Ballista Arrow)",
      category: "unusable",
      subtag: "world",
      rarity: "Предмет світу (Unusable)",
      damage: "Не використовується ручною зброєю",
      saveAoe: "—",
      color: "#64748b",
      effect: "Облоговий болт для стаціонарних баліст, недоступний для ручних луків і арбалетів."
    },
    // 5 вирізаних Slaying стріл
    {
      id: "arrow_cut_celestial",
      name: "Стріла вбивства небожителів (Arrow of Celestial Slaying)",
      category: "unavailable",
      subtag: "cut",
      rarity: "Вирізана з релізу (Unavailable)",
      damage: "2 × Шкода зброї (проти Небожителів)",
      saveAoe: "Без рятівного кидка",
      color: "#fde047",
      effect: "Наявна в таблицях даних BG3 (для хоумбрю-столів може крафтитися на 2× проти Небожителів)."
    },
    {
      id: "arrow_cut_fey",
      name: "Стріла вбивства фей (Arrow of Fey Slaying)",
      category: "unavailable",
      subtag: "cut",
      rarity: "Вирізана з релізу (Unavailable)",
      damage: "2 × Шкода зброї (проти Фей)",
      saveAoe: "Без рятівного кидка",
      color: "#34d399",
      effect: "Присутня в таблицях гри; в кампаніях Кодексу Триєдності може додаватися як трофей чи крафт."
    },
    {
      id: "arrow_cut_giant",
      name: "Стріла вбивства велетнів (Arrow of Giant Slaying)",
      category: "unavailable",
      subtag: "cut",
      rarity: "Вирізана з релізу (Unavailable)",
      damage: "2 × Шкода зброї (проти Велетнів)",
      saveAoe: "Без рятівного кидка",
      color: "#fb923c",
      effect: "Вирізана з релізного луту BG3, але повністю валідна для настільної редакції проти Велетнів."
    },
    {
      id: "arrow_cut_ooze",
      name: "Стріла вбивства слизів (Arrow of Ooze Slaying)",
      category: "unavailable",
      subtag: "cut",
      rarity: "Вирізана з релізу (Unavailable)",
      damage: "2 × Шкода зброї (проти Слизів)",
      saveAoe: "Без рятівного кидка",
      color: "#84cc16",
      effect: "Присутня в таблицях BG3 проти істот типу Слиз (Oozes)."
    },
    {
      id: "arrow_cut_plant",
      name: "Стріла вбивства рослин (Arrow of Plant Slaying)",
      category: "unavailable",
      subtag: "cut",
      rarity: "Вирізана з релізу (Unavailable)",
      damage: "2 × Шкода зброї (проти Рослин)",
      saveAoe: "Без рятівного кидка",
      color: "#22c55e",
      effect: "Присутня в таблицях BG3 проти рослинних монстрів (Plants)."
    }
  ];

  // ============================================================================
  // 2. МАГІЧНІ СУВОЇ (SPELL SCROLLS) — BG3 × 2024 × EPIC LEGACY
  // ============================================================================
  const SCROLLS_META = {
    bg3Rule:
      "У BG3 та Кодексі Триєдності: читання сувоїв доступне АБСОЛЮТНО ВСІМ класам (навіть Варварам) без перевірки Магії (Arcana)! Чарівник (Wizard) може переписати будь-який сувій заклинання зі списку Чарівника до своєї книги за умови наявності відповідного рівня комірок.",
    d2024Rule:
      "У стандартній D&D 5e [2024]: сувій може прочитати лише персонаж, у чиєму класовому списку є це заклинання (якщо рівень сувою вищий за доступний персонажу — перевірка заклинальної характеристики зі Сл 10 + рівень заклинання).",
    castingRule:
      "Час застосування сувою дорівнює базовому часу заклинання (1 Дія, 1 Бонусна дія або 1 Реакція). Епічні сувої I–III рангу є артефактами найвищої рідкості."
  };

  const SCROLL_TIERS = [
    { tier: "Замовляння (Cantrip)", rarity: "Звичайний", saveDc: "13", attack: "+5", cost: "25 зм", craft: "1 день" },
    { tier: "1-й рівень", rarity: "Звичайний", saveDc: "13", attack: "+5", cost: "50 зм", craft: "1 день" },
    { tier: "2-й рівень", rarity: "Незвичайний", saveDc: "13", attack: "+5", cost: "150 зм", craft: "3 дні" },
    { tier: "3-й рівень", rarity: "Незвичайний", saveDc: "15", attack: "+7", cost: "300 зм", craft: "5 днів" },
    { tier: "4-й рівень", rarity: "Рідкісний", saveDc: "15", attack: "+7", cost: "500 зм", craft: "10 днів" },
    { tier: "5-й рівень", rarity: "Рідкісний", saveDc: "17", attack: "+9", cost: "1 000 зм", craft: "15 днів" },
    { tier: "6-й рівень", rarity: "Дуже рідкісний", saveDc: "17", attack: "+9", cost: "2 500 зм", craft: "25 днів" },
    { tier: "7-й рівень", rarity: "Дуже рідкісний", saveDc: "18", attack: "+10", cost: "5 000 зм", craft: "35 днів" },
    { tier: "8-й рівень", rarity: "Дуже рідкісний", saveDc: "18", attack: "+10", cost: "10 000 зм", craft: "50 днів" },
    { tier: "9-й рівень", rarity: "Легендарний", saveDc: "19", attack: "+11", cost: "25 000 зм", craft: "90 днів" },
    { tier: "Епічний I ранг", rarity: "Артефакт / Реліквія", saveDc: "22", attack: "+14", cost: "75 000 зм", craft: "30 днів (Епік)" },
    { tier: "Епічний II ранг", rarity: "Артефакт / Реліквія", saveDc: "25", attack: "+17", cost: "150 000 зм", craft: "60 днів (Епік)" },
    { tier: "Епічний III ранг", rarity: "Артефакт / Реліквія", saveDc: "28", attack: "+20", cost: "300 000 зм", craft: "120 днів (Епік)" }
  ];

  const SCROLLS_CATALOG = [
    { id: "magic_missile", name: "Сувій: Чарівні стріли (Magic Missile)", level: 1, school: "evocation", rarity: "Звичайний", costGp: 50, castingTime: "1 Дія", range: "120 фт", color: "#38bdf8", effect: "3 гарантовані влучання по 1d4+1 Силової шкоди — ідеально для збиття Концентрації." },
    { id: "shield", name: "Сувій: Щит (Shield)", level: 1, school: "abjuration", rarity: "Звичайний", costGp: 50, castingTime: "1 Реакція", range: "На себе", color: "#60a5fa", effect: "+5 КБ до початку вашого наступного ходу + імунітет до Чарівних стріл." },
    { id: "mage_armor", name: "Сувій: Обладунки мага (Mage Armor)", level: 1, school: "abjuration", rarity: "Звичайний", costGp: 50, castingTime: "1 Дія", range: "Дотик", color: "#93c5fd", effect: "Базовий КБ = 13 + СПР на 8 годин до ДВ для неброньованих союзників чи фамільярів." },
    { id: "grease", name: "Сувій: Масло (Grease)", level: 1, school: "conjuration", rarity: "Звичайний", costGp: 50, castingTime: "1 Дія", range: "60 фт", color: "#eab308", effect: "Слизька поверхня (сейв СПР або Prone); легко підпалюється Вогнем для ланцюга реакцій." },
    { id: "bless", name: "Сувій: Благословення (Bless)", level: 1, school: "enchantment", rarity: "Звичайний", costGp: 50, castingTime: "1 Дія", range: "30 фт", color: "#fde047", effect: "+1d4 до кидків атак і всіх рятівних кидків для 3 союзників (Концентрація, 1 хв)." },
    { id: "guiding_bolt", name: "Сувій: Напрямний промінь (Guiding Bolt)", level: 1, school: "evocation", rarity: "Звичайний", costGp: 50, castingTime: "1 Дія", range: "120 фт", color: "#facc15", effect: "4d6 Променистої шкоди (накладає «Священне осяяння»!) + Перевага наступній атаці." },
    { id: "misty_step", name: "Сувій: Туманний крок (Misty Step)", level: 2, school: "conjuration", rarity: "Незвичайний", costGp: 150, castingTime: "1 Бонусна дія", range: "На себе (30 фт)", color: "#22d3ee", effect: "Телепортація на 30 фт Бонусною дією будь-яким класом, навіть Варваром у триєдиній економіці!" },
    { id: "hold_person", name: "Сувій: Утримання особи (Hold Person)", level: 2, school: "enchantment", rarity: "Незвичайний", costGp: 150, castingTime: "1 Дія", range: "60 фт", color: "#f472b6", effect: "Паралізує гуманоїда (сейв МУД) — усі атаки в межах 5 фт стають автоматичними критами." },
    { id: "fireball", name: "Сувій: Вогняна куля (Fireball)", level: 3, school: "evocation", rarity: "Незвичайний", costGp: 300, castingTime: "1 Дія", range: "150 фт", color: "#f97316", effect: "8d6 Вогнем у радіусі 20 фт (сейв СПР на половину); масовий праймер/тригер «Займання»." },
    { id: "lightning_bolt", name: "Сувій: Блискавка (Lightning Bolt)", level: 3, school: "evocation", rarity: "Незвичайний", costGp: 300, castingTime: "1 Дія", range: "100 фт лінія", color: "#3b82f6", effect: "8d6 Електрикою по лінії 100 фт (×2 по Мокрому (Wet)! або по Обмороженню для «Надпровідності»)." },
    { id: "counterspell", name: "Сувій: Контрзаклинання (Counterspell)", level: 3, school: "abjuration", rarity: "Незвичайний", costGp: 300, castingTime: "1 Реакція", range: "60 фт", color: "#a78bfa", effect: "Зриває вороже заклинання Реакцією (у Триєдності працює без витрати власних комірок)." },
    { id: "haste", name: "Сувій: Прискорення (Haste)", level: 3, school: "transmutation", rarity: "Незвичайний", costGp: 300, castingTime: "1 Дія", range: "30 фт", color: "#f4d06f", effect: "[BG3]: +2 КБ, ×2 швидкість та +1 повна Дія щоходу без обмежень на каст." },
    { id: "revivify", name: "Сувій: Відродження (Revivify)", level: 3, school: "necromancy", rarity: "Незвичайний", costGp: 300, castingTime: "1 Дія", range: "Дотик", color: "#2ec4b6", effect: "Воскрешає загиблого союзника протягом 1 хвилини (у BG3 версії — без потреби діаманта!)." },
    { id: "hypnotic_pattern", name: "Сувій: Гіпнотичний візерунок (Hypnotic Pattern)", level: 3, school: "illusion", rarity: "Незвичайний", costGp: 300, castingTime: "1 Дія", range: "120 фт", color: "#e879f9", effect: "Куб 30 фт: зачаровує й позбавляє дій групу ворогів за один провалений сейв МУД." },
    { id: "wall_of_fire", name: "Сувій: Стіна вогню (Wall of Fire)", level: 4, school: "evocation", rarity: "Рідкісний", costGp: 500, castingTime: "1 Дія", range: "120 фт", color: "#fb923c", effect: "5d8 Вогнем у лінії 60 фт або кільці діаметром 20 фт — тривалий контроль зони." },
    { id: "dimension_door", name: "Сувій: Двері вимірів (Dimension Door)", level: 4, school: "conjuration", rarity: "Рідкісний", costGp: 500, castingTime: "1 Дія", range: "500 фт", color: "#38bdf8", effect: "Миттєва телепортація на 500 фт (200 фт у BG3) разом з одним згідним союзником." },
    { id: "polymorph", name: "Сувій: Перетворення (Polymorph)", level: 4, school: "transmutation", rarity: "Рідкісний", costGp: 500, castingTime: "1 Дія", range: "60 фт", color: "#34d399", effect: "Перетворює союзника на тиранозавра [2014] / Тимчасові ХП [2024] або ворога на вівцю [BG3]." },
    { id: "cone_of_cold", name: "Сувій: Конус холоду (Cone of Cold)", level: 5, school: "evocation", rarity: "Рідкісний", costGp: 1000, castingTime: "1 Дія", range: "На себе (60 фт)", color: "#67e8f9", effect: "8d8 Холодом у конусі 60 фт — масове «Обмороження» для подальшої «Надпровідності» чи «Крижаного розколу»." },
    { id: "hold_monster", name: "Сувій: Утримання чудовиська (Hold Monster)", level: 5, school: "enchantment", rarity: "Рідкісний", costGp: 1000, castingTime: "1 Дія", range: "90 фт", color: "#ec4899", effect: "Паралізує драконів, бісів, аберацій чи гігантів на 1 хв — гарантовані крити впритул." },
    { id: "chain_lightning", name: "Сувій: Ланцюгова блискавка (Chain Lightning)", level: 6, school: "evocation", rarity: "Дуже рідкісний", costGp: 2500, castingTime: "1 Дія", range: "150 фт", color: "#60a5fa", effect: "10d8 Електрикою в 4 цілі — у BG3 сувій 6-го кола доступний для покупки навіть без 11 рівнів мага!" },
    { id: "disintegrate", name: "Сувій: Дезінтеграція (Disintegrate)", level: 6, school: "transmutation", rarity: "Дуже рідкісний", costGp: 2500, castingTime: "1 Дія", range: "60 фт", color: "#10b981", effect: "10d6+40 Силової шкоди (пробиває Силову стіну та миттєво спопеляє ворога при 0 ХП)." },
    { id: "globe_of_invulnerability", name: "Сувій: Сфера невразливості (Globe of Invulnerability)", level: 6, school: "abjuration", rarity: "Дуже рідкісний", costGp: 2500, castingTime: "1 Дія", range: "На себе (10 фт)", color: "#818cf8", effect: "Імунітет до всіх не-Епічних заклинань ≤5 рівня всередині сфери 10 фт." },
    { id: "wish", name: "Сувій: Бажання (Wish)", level: 9, school: "conjuration", rarity: "Легендарний", costGp: 25000, castingTime: "1 Дія", range: "На себе", color: "#f4d06f", effect: "Легендарний сувій: дублює будь-яке заклинання ≤8 рівня за 1 Дію без компонентів!" },
    { id: "ep_sp_obliterate", name: "Епічний сувій: Анігіляція (Obliterate)", level: 12, school: "evocation", rarity: "Артефакт / Реліквія", costGp: 300000, castingTime: "1 Дія", range: "300 фт", color: "#e879f9", effect: "Епічний сувій III рангу: концентрований промінь 50d12 Арканної шкоди (ігнорує всі опори й імунітети)." }
  ];

  // ============================================================================
  // 3. СПЕЦПРИЙОМИ ЗБРОЇ BG3 (21 ПРИЙОМ) ТА РЕЄСТР 34 ВИДІВ ЗБРОЇ
  // ============================================================================
  const WEAPON_ACTIONS_META = {
    attackFormula:
      "Attack Roll = 1d20 + Mod_характеристики + БМ (за наявності володіння) + Зачарування зброї + Бонуси предметів/заклинань. (Для Finesse = max(СИЛ, СПР); для Melee Caster = заклинальна характеристика).",
    dcFormula:
      "Weapon Action DC = 8 + БМ + max(СИЛ, СПР) + DC_вбудований + DC_спорядження. Переважна більшість прийомів мають DC_вбудований = +2 (тобто базова константа = 10), тоді як Знезброюючий удар (Backbreaker) і Прорив уперед (Rush Attack) мають DC_вбудований = 0.",
    hybridDcFormula:
      "Hybrid DC (для Оглушливого удару (Concussive Smash)) = max(Spell Save DC, Weapon Action DC + 2).",
    economyRule:
      "Усі базові збройові прийоми активуються лише з основної або обох рук (ліва рука Off-hand прийомів не дає) і перезаряджаються 1 раз на бій / Короткий відпочинок (КВ) на персонажа, КРІМ реакції Наполегливість (Tenacity), яка не має перезарядки. Спеціалізовані прийоми жорсткого контролю знижують шкоду до 1d4 + max(СИЛ, СПР)."
  };

  const WEAPON_ACTIONS = [
    {
      id: "backbreaker",
      name: "Знезброюючий удар (Backbreaker)",
      weapons: "Бойові молоти (Mauls), Військові молоти (Warhammers)",
      cost: "1 Дія (Атака)",
      damageFormula: "1d4 + max(СИЛ, СПР) (тип зброї)",
      dcInherent: 0,
      saveDc: "Сейв СИЛ проти Weapon Action DC (+0)",
      color: "#94a3b8",
      effect: "Накладає стан Лежачий (Prone) на 2 ходи — ціль падає ниць, втрачає Реакції та Концентрацію."
    },
    {
      id: "brace_melee",
      name: "Підготовка: Ближня (Brace: Melee)",
      weapons: "Глефи (Glaives), Піки (Pikes)",
      cost: "20 фт руху",
      damageFormula: "Без прямої шкоди (баф на себе)",
      dcInherent: "none",
      saveDc: "Без рятівного кидка",
      color: "#38bdf8",
      effect: "На 1 хід усі кидки кубиків шкоди в ближньому бою кидаються двічі й обирається вище значення (ефект Savage Attacker)."
    },
    {
      id: "cleave",
      name: "Розсікаючий удар (Cleave)",
      weapons: "Бойові сокири, Великі сокири, Алебарди, Дворучні мечі",
      cost: "1 Дія (Атака)",
      damageFormula: "0.5 × Шкода зброї (бонусні райдери не діляться!)",
      dcInherent: "none",
      saveDc: "Кидок атаки по кожній цілі",
      color: "#ef4444",
      effect: "Удар по конусу 7 фт до 3 цілей одночасно. Додаткова шкода (Божественна кара, +10 GWM) наноситься в повному обсязі кожній цілі."
    },
    {
      id: "concussive_smash",
      name: "Оглушливий удар (Concussive Smash)",
      weapons: "Дубини, Легкі молоти, Булави, Великі дубини, Ціпи, Моргенштерни, Військові/Бойові молоти",
      cost: "1 Дія (Атака)",
      damageFormula: "Повна Шкода зброї",
      dcInherent: "hybrid",
      saveDc: "Сейв СТА проти Hybrid DC = max(Spell DC, Weapon DC + 2)",
      color: "#f59e0b",
      effect: "Накладає Оглушення / Приголомшення (Dazed) на 2 ходи: ціль втрачає Реакції, бонус СПР до КБ та має Перешкоду на сейви Мудрості."
    },
    {
      id: "disarming_strike",
      name: "Обеззброюючий удар (Disarming Strike)",
      weapons: "Тризуби (Tridents)",
      cost: "1 Дія (Атака)",
      damageFormula: "1d4 + max(СИЛ, СПР) (тип зброї)",
      dcInherent: 2,
      saveDc: "Сейв СИЛ проти Weapon Action DC (+2)",
      color: "#2ec4b6",
      effect: "Змушує ціль випустити екіпіровану зброю з рук на землю (істоти з прив'язаною зброєю імунні)."
    },
    {
      id: "flourish",
      name: "Кровопролитний удар (Flourish)",
      weapons: "Скімітари (Scimitars), Короткі мечі (Shortswords), Рапіри (Rapiers)",
      cost: "1 Бонусна дія",
      damageFormula: "1d4 Дробяча (Несмертельна)",
      dcInherent: 2,
      saveDc: "Сейв СПР проти Weapon Action DC (+2)",
      color: "#fb7185",
      effect: "Накладає Втрату рівноваги (Off Balance) на 2 ходи: Перевага на наступний кидок атаки по цій цілі + Перешкода цілі на перевірки СИЛ і СПР."
    },
    {
      id: "heartstopper",
      name: "Серцебій (Heartstopper)",
      weapons: "Моргенштерни (Morningstars)",
      cost: "1 Дія (Атака)",
      damageFormula: "1d4 + max(СИЛ, СПР) (тип зброї)",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#e11d48",
      effect: "Накладає Травму грудної клітки (Chest Trauma) на 2 ходи: −1 Дія за хід та Перешкода на сейви СТА (знімається лікуванням)."
    },
    {
      id: "lacerate",
      name: "Розсічення рани (Lacerate)",
      weapons: "Ручні сокири, Серпи, Скімітари, Бойові/Великі сокири, Довгі/Дворучні мечі, Глефи, Алебарди",
      cost: "1 Дія (Атака)",
      damageFormula: "Повна Шкода зброї",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#f87171",
      effect: "Накладає Кровотечу (Bleeding) на 2 ходи: 2 Рубаючої шкоди на початку ходу цілі + Перешкода на сейви СТА (нежить і конструкти імунні)."
    },
    {
      id: "maiming_strike",
      name: "Калічницький удар (Maiming Strike)",
      weapons: "Бойові кирки (War Picks), Бойові сокири (Battleaxes)",
      cost: "1 Дія (Атака)",
      damageFormula: "1d4 + max(СИЛ, СПР) (тип зброї)",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#fb923c",
      effect: "Накладає Каліцтво (Maimed) на 2 ходи: швидкість падає до 0 фт, Перешкода на сейви СПР (літаючі істоти імунні)."
    },
    {
      id: "piercing_strike",
      name: "Пронизливий удар (Piercing Strike)",
      weapons: "Кинджали, Рапіри, Короткі мечі, Тризуби, Піки, Дротики, Бойові кирки",
      cost: "1 Дія (Атака)",
      damageFormula: "Повна Шкода зброї",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#cbd5e1",
      effect: "Накладає Відкриту рану (Gaping Wounds) на 2 ходи: усі атаки по цілі завдають додатково +2 Колючої шкоди (знімається лікуванням)."
    },
    {
      id: "pommel_strike",
      name: "Удар навершям (Pommel Strike)",
      weapons: "Довгі мечі (Longswords), Дворучні мечі (Greatswords)",
      cost: "1 Бонусна дія",
      damageFormula: "1d4 Дробяча (Несмертельна)",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#d4af37",
      effect: "Швидкий удар ефесом Бонусною дією: накладає Dazed на 2 ходи (втрата Реакцій, бонусу СПР до КБ і Перешкода на сейви МУД)."
    },
    {
      id: "prepare",
      name: "Бойова готовність (Prepare)",
      weapons: "Великі сокири (Greataxes)",
      cost: "20 фт руху",
      damageFormula: "Додає +СИЛ Рубаючої до кожної атаки",
      dcInherent: "none",
      saveDc: "Без рятівного кидка",
      color: "#f43f5e",
      effect: "Накладає стан Prepared на 1 хід: додає модифікатор СИЛ як окремий бонус-райдер до всіх ударів Великою сокирою."
    },
    {
      id: "rush_attack",
      name: "Прорив уперед (Rush Attack)",
      weapons: "Довгі мечі, Списи, Тризуби, Глефи, Алебарди, Піки",
      cost: "1 Дія + Швидкість руху",
      damageFormula: "1d4 + max(СИЛ, СПР) (тип зброї)",
      dcInherent: 0,
      saveDc: "Сейв СИЛ проти Weapon Action DC (+0)",
      color: "#22d3ee",
      effect: "Ривок по прямій лінії до 30 фт без провокування Провокованих атак; накладає Втрату рівноваги (Off Balance) на 2 ходи."
    },
    {
      id: "tenacity",
      name: "Наполегливість (Tenacity)",
      weapons: "Моргенштерни, Великі дубини, Бойові молоти (Mauls), Ціпи",
      cost: "1 Реакція (при промаху; без КД!)",
      damageFormula: "max(1, мод. СИЛ) Дробяча",
      dcInherent: "none",
      saveDc: "Автоматичне влучання (без кидка й сейву)",
      color: "#facc15",
      effect: "Не має перезарядки на бій: при промаху атакою ближнього бою витрачає Реакцію та гарантовано завдає шкоду."
    },
    {
      id: "topple",
      name: "Збиваючий удар (Topple)",
      weapons: "Бойові посохи (Quarterstaves)",
      cost: "1 Дія (Атака)",
      damageFormula: "1d4 Дробяча (Несмертельна)",
      dcInherent: 2,
      saveDc: "Сейв СПР проти Weapon Action DC (+2)",
      color: "#a78bfa",
      effect: "Підсічка посохом: збиває ворога з ніг, накладаючи стан Лежачий (Prone) на 1 хід."
    },
    {
      id: "weakening_strike",
      name: "Пробиття щита (Weakening Strike)",
      weapons: "Рапіри, Бойові кирки, Військові молоти, Ціпи",
      cost: "1 Дія (Атака)",
      damageFormula: "1d4 + max(СИЛ, СПР) (Несмертельна)",
      dcInherent: 2,
      saveDc: "Сейв СИЛ проти Weapon Action DC (+2)",
      color: "#60a5fa",
      effect: "Накладає Слабкий хват (Weak Grip) на 2 ходи: ціль має Перешкоду на всі кидки атаки зброєю та сейви СИЛ (беззбройні імунні)."
    },
    {
      id: "brace_ranged",
      name: "Підготовка: Стрілецька (Brace: Ranged)",
      weapons: "Важкі арбалети (Heavy Crossbows), Довгі луки (Longbows)",
      cost: "20 фт руху",
      damageFormula: "Без прямої шкоди (баф на себе)",
      dcInherent: "none",
      saveDc: "Без рятівного кидка",
      color: "#2dd4bf",
      effect: "На 1 хід усі кубики далекобійної шкоди кидаються двічі з вибором вищого результату."
    },
    {
      id: "hamstring_shot",
      name: "Підрізаючий постріл (Hamstring Shot)",
      weapons: "Короткі луки (Shortbows), Довгі луки (Longbows)",
      cost: "1 Дія (Атака)",
      damageFormula: "Повна Шкода зброї",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#34d399",
      effect: "Накладає Підрізані сухожилля (Hamstrung) на 2 ходи — зменшує швидкість пересування цілі на 50%."
    },
    {
      id: "mobile_shot",
      name: "Мобільний постріл (Mobile Shot)",
      weapons: "Ручні арбалети (Hand Crossbows)",
      cost: "1 Бонусна дія",
      damageFormula: "Повна Шкода зброї",
      dcInherent: "none",
      saveDc: "Звичайний кидок атаки",
      color: "#38bdf8",
      effect: "Дозволяє виконати постріл із основної руки Бонусною дією, якщо в цей хід було використано Ривок (Dash) або Відхід (Disengage)."
    },
    {
      id: "piercing_shot",
      name: "Пробивний постріл (Piercing Shot)",
      weapons: "Ручні арбалети, Легкі арбалети, Важкі арбалети",
      cost: "1 Дія (Атака)",
      damageFormula: "Повна Шкода зброї",
      dcInherent: 2,
      saveDc: "Сейв СТА проти Weapon Action DC (+2)",
      color: "#a3e635",
      effect: "Накладає Відкриту рану (Gaping Wounds) на 2 ходи (+2 Колючої шкоди від кожної наступної атаки по цілі)."
    },
    {
      id: "pin_down",
      name: "Пришпилення (Pin Down) [NPC/EA]",
      weapons: "Короткі та Довгі луки (у NPC 1-го акту / Early Access)",
      cost: "1 Дія (Атака)",
      damageFormula: "Повна Шкода зброї",
      dcInherent: "none",
      saveDc: "Без рятівного кидка",
      color: "#64748b",
      effect: "Історичний базовий прийом луків з Early Access (у релізі гравців замінений на Підрізаючий постріл): знижує швидкість цілі на 10 фт."
    }
  ];

  // Повний реєстр 34 видів зброї BG3 (усі відстані в фт, узгоджені назви з catalog_items.js)
  const BG3_WEAPONS = [
    { name: "Дубина (Club)", cat: "Проста ближня", damage: "1d4 Дробяча", props: "Легка", actionIds: ["concussive_smash"] },
    { name: "Кинджал (Dagger)", cat: "Проста ближня", damage: "1d4 Колюча", props: "Фехтувальна, Легка, Метальна (20/60 фт)", actionIds: ["piercing_strike"] },
    { name: "Велика дубина (Greatclub)", cat: "Проста ближня", damage: "1d8 Дробяча", props: "Дворучна", actionIds: ["concussive_smash", "tenacity"] },
    { name: "Ручна сокира (Handaxe)", cat: "Проста ближня", damage: "1d6 Рубаюча", props: "Легка, Метальна (20/60 фт)", actionIds: ["lacerate"] },
    { name: "Дротик (Javelin)", cat: "Проста ближня", damage: "1d6 Колюча", props: "Одноручна, Метальна (30/120 фт)", actionIds: ["piercing_strike"] },
    { name: "Легкий молот (Light Hammer)", cat: "Проста ближня", damage: "1d4 Дробяча", props: "Легка, Метальна (20/60 фт)", actionIds: ["concussive_smash"] },
    { name: "Булава (Mace)", cat: "Проста ближня", damage: "1d6 Дробяча", props: "Одноручна", actionIds: ["concussive_smash"] },
    { name: "Бойовий посох (Quarterstaff)", cat: "Проста ближня", damage: "1d6 / 1d8 Дробяча", props: "Універсальна", actionIds: ["topple"] },
    { name: "Серп (Sickle)", cat: "Проста ближня", damage: "1d4 Рубаюча", props: "Легка", actionIds: ["lacerate"] },
    { name: "Спис (Spear)", cat: "Проста ближня", damage: "1d6 / 1d8 Колюча", props: "Універсальна, Метальна (20/60 фт)", actionIds: ["rush_attack"] },
    { name: "Смолоскип / Ліхтар (Torch)", cat: "Проста (Дубина)", damage: "1d4 Дробяча + 1d4 Вогонь", props: "Легка, Джерело світла", actionIds: [] },
    { name: "Легкий арбалет (Light Crossbow)", cat: "Проста дальня", damage: "1d8 Колюча", props: "Дворучна, Перезарядка (60 фт)", actionIds: ["piercing_shot"] },
    { name: "Короткий лук (Shortbow)", cat: "Проста дальня", damage: "1d6 Колюча", props: "Дворучна (60 фт)", actionIds: ["hamstring_shot"] },
    { name: "Бойова сокира (Battleaxe)", cat: "Військова ближня", damage: "1d8 / 1d10 Рубаюча", props: "Універсальна", actionIds: ["cleave", "lacerate", "maiming_strike"] },
    { name: "Ціп (Flail)", cat: "Військова ближня", damage: "1d8 Дробяча", props: "Одноручна", actionIds: ["concussive_smash", "tenacity", "weakening_strike"] },
    { name: "Глефа (Glaive)", cat: "Військова ближня", damage: "1d10 Рубаюча", props: "Важка, Досяжність (10 фт), Дворучна", actionIds: ["brace_melee", "lacerate", "rush_attack"] },
    { name: "Велика сокира (Greataxe)", cat: "Військова ближня", damage: "1d12 Рубаюча", props: "Важка, Дворучна", actionIds: ["cleave", "lacerate", "prepare"] },
    { name: "Дворучний меч (Greatsword)", cat: "Військова ближня", damage: "2d6 Рубаюча", props: "Важка, Дворучна", actionIds: ["cleave", "lacerate", "pommel_strike"] },
    { name: "Алебарда (Halberd)", cat: "Військова ближня", damage: "1d10 Рубаюча", props: "Важка, Досяжність (10 фт), Дворучна", actionIds: ["cleave", "lacerate", "rush_attack"] },
    { name: "Довгий меч (Longsword)", cat: "Військова ближня", damage: "1d8 / 1d10 Рубаюча", props: "Універсальна", actionIds: ["lacerate", "pommel_strike", "rush_attack"] },
    { name: "Бойовий молот (Maul)", cat: "Військова ближня", damage: "2d6 Дробяча", props: "Важка, Дворучна", actionIds: ["backbreaker", "concussive_smash", "tenacity"] },
    { name: "Моргенштерн (Morningstar)", cat: "Військова ближня", damage: "1d8 Колюча", props: "Одноручна", actionIds: ["concussive_smash", "heartstopper", "tenacity"] },
    { name: "Піка (Pike)", cat: "Військова ближня", damage: "1d10 Колюча", props: "Важка, Досяжність (10 фт), Дворучна", actionIds: ["brace_melee", "piercing_strike", "rush_attack"] },
    { name: "Рапіра (Rapier)", cat: "Військова ближня", damage: "1d8 Колюча", props: "Фехтувальна, Одноручна", actionIds: ["flourish", "piercing_strike", "weakening_strike"] },
    { name: "Скімітар (Scimitar)", cat: "Військова ближня", damage: "1d6 Рубаюча", props: "Фехтувальна, Легка", actionIds: ["flourish", "lacerate"] },
    { name: "Короткий меч (Shortsword)", cat: "Військова ближня", damage: "1d6 Колюча", props: "Фехтувальна, Легка", actionIds: ["flourish", "piercing_strike"] },
    { name: "Тризуб (Trident)", cat: "Військова ближня", damage: "1d6 / 1d8 Колюча", props: "Універсальна, Метальна (20/60 фт)", actionIds: ["disarming_strike", "piercing_strike", "rush_attack"] },
    { name: "Бойова кирка (War Pick)", cat: "Військова ближня", damage: "1d8 Колюча", props: "Одноручна", actionIds: ["maiming_strike", "piercing_strike", "weakening_strike"] },
    { name: "Військовий молот (Warhammer)", cat: "Військова ближня", damage: "1d8 / 1d10 Дробяча", props: "Універсальна", actionIds: ["backbreaker", "concussive_smash", "weakening_strike"] },
    { name: "Ручний арбалет (Hand Crossbow)", cat: "Військова дальня", damage: "1d6 Колюча", props: "Легка, Одноручна, Перезарядка (50 фт)", actionIds: ["mobile_shot", "piercing_shot"] },
    { name: "Важкий арбалет (Heavy Crossbow)", cat: "Військова дальня", damage: "1d10 Колюча", props: "Важка, Дворучна, Перезарядка (60 фт)", actionIds: ["brace_ranged", "piercing_shot"] },
    { name: "Довгий лук (Longbow)", cat: "Військова дальня", damage: "1d8 Колюча", props: "Важка, Дворучна (60 фт)", actionIds: ["brace_ranged", "hamstring_shot"] },
    { name: "Дротик-стріла (Dart)", cat: "Невикористана дальня (вирізана в BG3)", damage: "1d4 Колюча", props: "Фехтувальна (60 фт)", actionIds: [] },
    { name: "Праща (Sling)", cat: "Невикористана дальня (вирізана в BG3)", damage: "1d4 Дробяча", props: "Одноручна (60 фт)", actionIds: [] }
  ];

  root.TRINITY_BG3_ARSENAL = {
    ARROWS_META,
    ARROWS,
    SCROLLS_META,
    SCROLL_TIERS,
    SCROLLS_CATALOG,
    WEAPON_ACTIONS_META,
    WEAPON_ACTIONS,
    BG3_WEAPONS,
    getArsenalIconSvg
  };
})(typeof window !== "undefined" ? window : globalThis);
