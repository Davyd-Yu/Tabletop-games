// Повноцінний Конструктор Персонажа (1–30 рівні), Epic Legacy (21–30), 4 Унікальні Теми та 13 Класових Стилів PDF
// Підтримує D&D 2014 × D&D 2024 × Baldur's Gate 3 × Epic Legacy (без вимог мультикласу, вільна магія BG3)

(function (root) {
  "use strict";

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

  const POINT_BUY_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
  const EDITION_TAG = { r2014: "2014", r2024: "2024", bg3: "BG3", epic: "Epic" };
  const RARITY_UA = {
    common: "Звичайний (Common)",
    uncommon: "Незвичайний (Uncommon)",
    rare: "Рідкісний (Rare)",
    very_rare: "Дуже рідкісний (Very Rare)",
    legendary: "Легендарний (Legendary)",
    artifact: "Артефакт / Реліквія (Artifact / Relic)"
  };

  // 4 унікальні стилістичні теми для друкованого A4 PDF-листа (кольори + геометрія + текстури + орнаменти)
  const SHEET_THEMES = {
    obsidian_gold: {
      id: "obsidian_gold",
      name: "Обсидіан і Золото (Скошені таблички)",
      font: 'Georgia, "Times New Roman", serif',
      bg: "#fffdf8",
      text: "#1c1610",
      titleColor: "#3a2408",
      subColor: "#4d3b27",
      accent: "#7a531d",
      border: "#9d7b46",
      borderSoft: "#d6c096",
      boxBg: "#fffaf0",
      statBg: "#f9f2e2",
      pillBg: "#f6eedb",
      thBg: "#efe2c6",
      cardBg: "#fffdf7",
      summonBg: "#fdf6e7",
      summonBorder: "#7d4e24",
      barBg: "#1a1423",
      barText: "#f4d06f",
      btnBg: "#d4af37",
      btnText: "#120d08",
      radius: "0px",
      cardClip: "polygon(9px 0, calc(100% - 9px) 0, 100% 9px, 100% calc(100% - 9px), calc(100% - 9px) 100%, 9px 100%, 0 calc(100% - 9px), 0 9px)",
      borderStyle: "solid",
      bgPattern: "repeating-linear-gradient(45deg, rgba(157,123,70,0.03) 0 1px, transparent 1px 18px)"
    },
    crimson_shadow: {
      id: "crimson_shadow",
      name: "Багряна Цитадель (Готичний манускрипт)",
      font: 'Georgia, "Times New Roman", serif',
      bg: "#fffafb",
      text: "#1a0b0e",
      titleColor: "#7f1d1d",
      subColor: "#52252c",
      accent: "#991b1b",
      border: "#9f1239",
      borderSoft: "#e2b8c0",
      boxBg: "#fff5f6",
      statBg: "#fdecee",
      pillBg: "#fce7ea",
      thBg: "#f8d7dc",
      cardBg: "#fff9fa",
      summonBg: "#fdf0f2",
      summonBorder: "#881337",
      barBg: "#160b0f",
      barText: "#fda4af",
      btnBg: "#e11d48",
      btnText: "#fff5f7",
      radius: "2px",
      cardClip: "polygon(0 0, 100% 0, 98% 100%, 2% 100%)",
      borderStyle: "double",
      bgPattern: "repeating-linear-gradient(-45deg, rgba(159,18,57,0.035) 0 2px, transparent 2px 14px)"
    },
    astral_weave: {
      id: "astral_weave",
      name: "Астральне Плетіння (Октагональний арканний сувій)",
      font: '"Segoe UI", Inter, system-ui, sans-serif',
      bg: "#f8fbff",
      text: "#0f172a",
      titleColor: "#1e3a8a",
      subColor: "#334155",
      accent: "#3730a3",
      border: "#2563eb",
      borderSoft: "#bfdbfe",
      boxBg: "#f0f7ff",
      statBg: "#e8f1ff",
      pillBg: "#e0edff",
      thBg: "#dbeafe",
      cardBg: "#fafcff",
      summonBg: "#eef4ff",
      summonBorder: "#4338ca",
      barBg: "#0c1326",
      barText: "#a5f3fc",
      btnBg: "#38bdf8",
      btnText: "#04101f",
      radius: "4px",
      cardClip: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
      borderStyle: "solid",
      bgPattern: "radial-gradient(rgba(37,99,235,0.07) 1px, transparent 1px)"
    },
    emerald_feywild: {
      id: "emerald_feywild",
      name: "Смарагдовий Дикий Ліс (Пелюстковий кодекс)",
      font: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
      bg: "#f9fdf9",
      text: "#0d1f16",
      titleColor: "#14532d",
      subColor: "#2c4c3b",
      accent: "#15803d",
      border: "#16a34a",
      borderSoft: "#bbf7d0",
      boxBg: "#f2fbf4",
      statBg: "#e8f8ec",
      pillBg: "#dcf5e3",
      thBg: "#d1fae5",
      cardBg: "#fbfffb",
      summonBg: "#eefbf1",
      summonBorder: "#0f766e",
      barBg: "#0b1b15",
      barText: "#6ee7b7",
      btnBg: "#10b981",
      btnText: "#04150e",
      radius: "14px 4px 14px 4px",
      cardClip: "none",
      borderStyle: "solid",
      bgPattern: "radial-gradient(circle at 20% 20%, rgba(16,185,129,0.04) 0, transparent 35%)"
    }
  };

  function getEnv() {
    return {
      DATA: root.TRINITY_DATA,
      RACES_BG: root.TRINITY_RACES_BG,
      FEATS_SPELLS: root.TRINITY_FEATS_SPELLS,
      ITEMS: root.TRINITY_ITEMS,
      SUMMONS: root.TRINITY_SUMMONS,
      EPIC: root.TRINITY_EPIC || null,
      SVG: root.TRINITY_SVG
    };
  }

  function getAllFeats() {
    const { FEATS_SPELLS, EPIC } = getEnv();
    return [...(FEATS_SPELLS ? FEATS_SPELLS.FEATS : []), ...(EPIC ? EPIC.EPIC_FEATS : [])];
  }

  function getAllSpells(customSpells = []) {
    const { FEATS_SPELLS, EPIC } = getEnv();
    return [
      ...(FEATS_SPELLS ? FEATS_SPELLS.SPELLS : []),
      ...(EPIC ? EPIC.EPIC_SPELLS : []),
      ...(customSpells || [])
    ];
  }

  function getAllMagicItems() {
    const { ITEMS, EPIC } = getEnv();
    return [...(ITEMS ? ITEMS.MAGIC_ITEMS : []), ...(EPIC ? EPIC.EPIC_RELICS : [])];
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mod(score) {
    return Math.floor((score - 10) / 2);
  }

  function fmtMod(m) {
    return m >= 0 ? `+${m}` : `${m}`;
  }

  function getProficiencyBonus(totalLevel) {
    if (totalLevel <= 20) return Math.ceil(totalLevel / 4) + 1;
    if (totalLevel <= 22) return 6;
    if (totalLevel <= 26) return 7;
    return 8;
  }

  function isAsiLevel(classId, classLvl, edition) {
    if (edition === "epic") return [1, 3, 5, 7, 9].includes(classLvl);
    if ([4, 8, 12, 16, 19].includes(classLvl)) return true;
    if (classId === "fighter" && [6, 14].includes(classLvl)) return true;
    if (classId === "rogue" && classLvl === 10) return true;
    return false;
  }

  function isFightingStyleLevel(classId, classLvl, edition) {
    if (edition === "epic") return false;
    if (classId === "fighter" && classLvl === 1) return true;
    if ((classId === "paladin" || classId === "ranger") && classLvl === 2) return true;
    return false;
  }

  function getTierForLevel(ruleId, targetLevel) {
    const { DATA } = getEnv();
    const scheme = DATA.STARTING_TIERS[ruleId] || DATA.STARTING_TIERS.trinity_2024;
    const found = scheme.tiers.find(t => targetLevel >= t.min && targetLevel <= t.max);
    return found || scheme.tiers[scheme.tiers.length - 1];
  }

  function createDefaultState() {
    return {
      name: "Аріель Світанкова (Ariel Dawnblade)",
      epicTitle: "",
      playerName: "Гравець",
      alignment: "Нейтрально-добрий (Neutral Good)",
      notes: "Створено за Кодексом Триєдності (без вимог мультикласування, вільна магія BG3).",
      targetStartLevel: 1,
      tierRuleId: "trinity_2024",
      goldMode: "avg",
      rolledGoldBonus: 0,
      extraGoldGp: 0,
      spentGoldGp: 0,
      hpGlobalMode: "avg",
      initMode: "d20",
      sheetTheme: "obsidian_gold",
      classStyleId: "auto",
      raceId: "high_elf",
      backgroundId: "sage",
      originFeatId: "magic_initiate_wizard_2024",
      extraHumanFeatId: "",
      statMethod: "standard",
      baseStats: { str: 10, dex: 14, con: 14, int: 15, wis: 12, cha: 10 },
      originAsiMode: "2_1",
      originAsiPlus2: "int",
      originAsiPlus1A: "con",
      originAsiPlus1B: "dex",
      extraSkills: ["arcana", "perception"],
      expertiseSkills: [],
      levels: [
        {
          classId: "wizard",
          edition: "r2024",
          hpMode: "avg",
          hpRoll: 6,
          subclass: "",
          asiChoice: null,
          fightingStyle: "",
          epicFeatChoice: null,
          epicSaveProf: "",
          epicTargetSubclass: ""
        }
      ],
      inventory: [
        { uid: "init-1", itemType: "weapon", itemId: "quarterstaff", equipped: true, attuned: false, fromTier: false },
        { uid: "init-2", itemType: "gear", itemId: "arcane_focus", equipped: true, attuned: false, fromTier: false },
        { uid: "init-3", itemType: "gear", itemId: "spellbook", equipped: false, attuned: false, fromTier: false }
      ],
      spellsKnown: ["fire_bolt", "mage_hand", "shield", "magic_missile", "mage_armor"],
      customSpells: []
    };
  }

  // Ядро повного розрахунку аркуша персонажа (1–30 рівні)
  function computeCharacterSheet(state) {
    const { DATA, RACES_BG, ITEMS, SUMMONS, EPIC } = getEnv();
    const ALL_FEATS = getAllFeats();
    const ALL_MAGIC = getAllMagicItems();
    const race = RACES_BG.RACES.find(r => r.id === state.raceId) || RACES_BG.RACES[0];
    const bg = RACES_BG.BACKGROUNDS.find(b => b.id === state.backgroundId) || RACES_BG.BACKGROUNDS[0];

    const levels = Array.isArray(state.levels) && state.levels.length ? state.levels : createDefaultState().levels;
    const totalLevel = levels.length;
    const isEpic = totalLevel >= 21;
    let pb = getProficiencyBonus(totalLevel);

    // 1. Класова мапа (1–20 + Epic Legacy 21–30), Підкласи & Риси
    const classCounts = {};
    const pureClassCounts = {};
    const epicClassLvls = {};
    const levelBreakdown = [];
    const selectedFeats = [];
    const fightingStyles = [];
    const identityWarnings = [];
    const epicSaveProfs = new Set();
    let grantedFirstEpicSave = false;

    if (state.originFeatId) {
      const f = ALL_FEATS.find(x => x.id === state.originFeatId);
      if (f) selectedFeats.push({ feat: f, source: "Риса походження (Origin Feat)" });
    }
    if (race.extraOriginFeat && state.extraHumanFeatId) {
      const f = ALL_FEATS.find(x => x.id === state.extraHumanFeatId);
      if (f) selectedFeats.push({ feat: f, source: "Расова риса Людини [2024]" });
    }

    levels.forEach((lvlObj, idx) => {
      const cls = DATA.classes.find(c => c.id === lvlObj.classId) || DATA.classes[0];
      let ed = lvlObj.edition === "bg3" && cls.id === "artificer" ? "r2024" : (lvlObj.edition || "r2024");
      const isEpicStep = ed === "epic";
      const epicCls = (isEpicStep && EPIC && EPIC.EPIC_CLASSES[cls.id]) ? EPIC.EPIC_CLASSES[cls.id] : null;
      const key = `${cls.id}:${ed}`;
      classCounts[key] = (classCounts[key] || 0) + 1;
      if (!isEpicStep) {
        pureClassCounts[cls.id] = (pureClassCounts[cls.id] || 0) + 1;
      } else {
        epicClassLvls[cls.id] = (epicClassLvls[cls.id] || 0) + 1;
      }

      const classLvl = classCounts[key];
      const subUnlock = isEpicStep ? null : cls.subclassLvl[ed];
      const hasSubclassUnlock = Boolean(subUnlock && classLvl === subUnlock);
      const hasAsi = isAsiLevel(cls.id, classLvl, ed);
      const hasFs = isFightingStyleLevel(cls.id, classLvl, ed);
      const hasEpicFeat = isEpicStep && [1, 5, 9].includes(classLvl);
      const hasEpicSubclass = isEpicStep && classLvl === 6;
      let hasEpicSaveChoice = false;
      if (isEpicStep && classLvl === 1 && !grantedFirstEpicSave) {
        hasEpicSaveChoice = true;
        grantedFirstEpicSave = true;
        if (lvlObj.epicSaveProf) epicSaveProfs.add(lvlObj.epicSaveProf);
      }

      if (hasFs && lvlObj.fightingStyle) fightingStyles.push(lvlObj.fightingStyle);
      if (!isEpicStep && hasAsi && lvlObj.asiChoice && lvlObj.asiChoice.type === "feat" && lvlObj.asiChoice.featId) {
        const f = ALL_FEATS.find(x => x.id === lvlObj.asiChoice.featId);
        if (f) selectedFeats.push({ feat: f, source: `Рівень ${idx + 1} (${cls.name})` });
      }
      if (isEpicStep && hasEpicFeat && lvlObj.epicFeatChoice && lvlObj.epicFeatChoice.type === "feat" && lvlObj.epicFeatChoice.featId) {
        const f = ALL_FEATS.find(x => x.id === lvlObj.epicFeatChoice.featId);
        if (f) selectedFeats.push({ feat: f, source: `Епічний рів. ${idx + 1} (${epicCls ? epicCls.name : cls.name})` });
      }

      const hitDie = epicCls ? epicCls.hitDie : cls.hitDie;
      levelBreakdown.push({
        charLevel: idx + 1,
        cls,
        epicCls,
        isEpicStep,
        edition: ed,
        classLvl,
        hitDie,
        hasSubclassUnlock,
        subclass: lvlObj.subclass || "",
        hasAsi,
        asiChoice: lvlObj.asiChoice || null,
        hasFs,
        fightingStyle: lvlObj.fightingStyle || "",
        hasEpicFeat,
        epicFeatChoice: lvlObj.epicFeatChoice || null,
        hasEpicSaveChoice,
        epicSaveProf: lvlObj.epicSaveProf || "",
        hasEpicSubclass,
        epicTargetSubclass: lvlObj.epicTargetSubclass || "",
        hpMode: lvlObj.hpMode || state.hpGlobalMode || "avg",
        hpRoll: Number(lvlObj.hpRoll) || (Math.floor(hitDie / 2) + 1)
      });
    });

    // Застосувати pbBonus від Епічних рис (напр., Парагон +1)
    let featPbBonus = 0;
    selectedFeats.forEach(({ feat }) => {
      if (feat.pbBonus) featPbBonus += feat.pbBonus;
    });
    pb += featPbBonus;

    // 2. Характеристики (з підтримкою Епічної стелі до 30)
    const stats = {};
    const statCaps = { str: 20, dex: 20, con: 20, int: 20, wis: 20, cha: 20 };
    if (race.isEpicRace || isEpic) {
      // Для Епічних рас стеля відповідних статів автоматично 30; для звичайних 20 підіймається Епічними ІРП/рисами
      if (race.id === "vintorio_red" || race.id === "vintorio_white") statCaps.cha = 30;
      if (race.id === "spellweaver") { statCaps.int = 30; statCaps.wis = 30; statCaps.cha = 30; }
      if (race.id === "kitsune") { statCaps.int = 30; statCaps.wis = 30; statCaps.cha = 30; }
    }
    const statBreakdown = {};
    DATA.STATS_LIST.forEach(s => {
      const bVal = Number(state.baseStats[s.id]) || 10;
      stats[s.id] = bVal;
      statBreakdown[s.id] = { base: bVal, sources: [] };
    });

    const addStatDelta = (statKey, delta, reason, capOverride) => {
      if (!statKey || stats[statKey] === undefined || !delta) return;
      if (capOverride) statCaps[statKey] = Math.max(statCaps[statKey], capOverride);
      const before = stats[statKey];
      stats[statKey] = Math.min(statCaps[statKey], stats[statKey] + delta);
      const applied = stats[statKey] - before;
      if (applied !== 0) statBreakdown[statKey].sources.push(`${applied > 0 ? "+" : ""}${applied} ${reason}`);
    };

    // Бонус походження (+2/+1 або +1/+1/+1)
    if (state.originAsiMode === "1_1_1") {
      [state.originAsiPlus2, state.originAsiPlus1A, state.originAsiPlus1B].forEach(s => {
        addStatDelta(s, 1, "Походження (+1)");
      });
    } else {
      addStatDelta(state.originAsiPlus2, 2, "Походження (+2)");
      if (state.originAsiPlus1A !== state.originAsiPlus2) {
        addStatDelta(state.originAsiPlus1A, 1, "Походження (+1)");
      }
    }

    // ASI, Епічні ІРП (до 30) та Риси по рівнях
    levelBreakdown.forEach(lb => {
      if (lb.hasAsi && lb.asiChoice) {
        const cap = lb.isEpicStep ? 30 : undefined;
        if (lb.asiChoice.type === "asi") {
          addStatDelta(lb.asiChoice.stat1, 1, `${lb.isEpicStep ? "Епічне " : ""}ASI Рів.${lb.charLevel}`, cap);
          addStatDelta(lb.asiChoice.stat2, 1, `${lb.isEpicStep ? "Епічне " : ""}ASI Рів.${lb.charLevel}`, cap);
        } else if (!lb.isEpicStep && lb.asiChoice.type === "feat" && lb.asiChoice.featId) {
          const f = ALL_FEATS.find(x => x.id === lb.asiChoice.featId);
          if (f) {
            if (f.maxCap || f.statBonusAmount) {
              const target = lb.asiChoice.featStat && (!f.statChoices || f.statChoices.includes(lb.asiChoice.featStat))
                ? lb.asiChoice.featStat
                : (f.statChoices && f.statChoices[0]);
              addStatDelta(target, f.statBonusAmount || 1, f.name, f.maxCap);
            } else if (f.statBudget) {
              addStatDelta(lb.asiChoice.stat1, 1, f.name);
              addStatDelta(lb.asiChoice.stat2, 1, f.name);
            } else if (f.statChoices && f.statChoices.length) {
              const target = lb.asiChoice.featStat && f.statChoices.includes(lb.asiChoice.featStat)
                ? lb.asiChoice.featStat
                : f.statChoices[0];
              addStatDelta(target, 1, f.name);
            }
          }
        }
      }

      if (lb.hasEpicFeat && lb.epicFeatChoice) {
        if (lb.epicFeatChoice.type === "asi4") {
          addStatDelta(lb.epicFeatChoice.stat1 || "str", 2, `Епічні +2 Рів.${lb.charLevel}`, 30);
          addStatDelta(lb.epicFeatChoice.stat2 || "str", 2, `Епічні +2 Рів.${lb.charLevel}`, 30);
        } else if (lb.epicFeatChoice.type === "feat" && lb.epicFeatChoice.featId) {
          const f = ALL_FEATS.find(x => x.id === lb.epicFeatChoice.featId);
          if (f && f.statChoices && f.statChoices.length) {
            const target = lb.epicFeatChoice.featStat && f.statChoices.includes(lb.epicFeatChoice.featStat)
              ? lb.epicFeatChoice.featStat
              : f.statChoices[0];
            addStatDelta(target, f.statBonusAmount || 1, f.name, 30);
          }
        }
      }
    });

    // Класові вінці 20-го рівня
    const maxBarb = Math.max(classCounts["barbarian:r2014"] || 0, classCounts["barbarian:r2024"] || 0, classCounts["barbarian:bg3"] || 0);
    if (maxBarb >= 20) {
      addStatDelta("str", 4, "Первісний чемпіон (Варвар 20)", 24);
      addStatDelta("con", 4, "Первісний чемпіон (Варвар 20)", 24);
    }
    if ((classCounts["monk:r2024"] || 0) >= 20) {
      addStatDelta("dex", 4, "Тіло і розум (Монах 20)", 24);
      addStatDelta("wis", 4, "Тіло і розум (Монах 20)", 24);
    }

    // 3. Предмети, Реліквії та Налаштування
    const invEntries = (state.inventory || []).map(entry => {
      let data = null;
      if (entry.itemType === "weapon") data = ITEMS.WEAPONS.find(x => x.id === entry.itemId);
      else if (entry.itemType === "armor") data = ITEMS.ARMORS.find(x => x.id === entry.itemId);
      else if (entry.itemType === "gear") data = ITEMS.GEAR_AND_POTIONS.find(x => x.id === entry.itemId);
      else if (entry.itemType === "magic") data = ALL_MAGIC.find(x => x.id === entry.itemId);
      return { ...entry, data };
    }).filter(x => x.data);

    const artMaxLvl = Math.max(
      classCounts["artificer:r2014"] || 0,
      classCounts["artificer:r2024"] || 0,
      (pureClassCounts.artificer || 0) + (epicClassLvls.artificer || 0)
    );
    const featAttuneBonus = selectedFeats.reduce((s, x) => s + (x.feat.attunementBonus || 0), 0);
    const maxAttunement = (artMaxLvl >= 18 ? 6 : artMaxLvl >= 14 ? 5 : artMaxLvl >= 10 ? 4 : 3) + featAttuneBonus;
    const attunedCount = invEntries.filter(e => e.equipped && e.data.attunement && e.attuned).length;
    if (attunedCount > maxAttunement) {
      identityWarnings.push(`Перевищено ліміт Налаштування (Attunement): ${attunedCount}/${maxAttunement}.`);
    }

    const isItemActive = (e) => {
      if (!e.equipped) return false;
      if (e.data.epicOnly && totalLevel < 21) return false;
      return !e.data.attunement || e.attuned;
    };
    invEntries.forEach(e => {
      if (e.equipped && e.data.epicOnly && totalLevel < 21) {
        identityWarnings.push(`Реліквія «${e.data.name}» вимагає 21+ рівень для налаштування та дії.`);
      }
    });

    const eqArmors = invEntries.filter(e => e.equipped && e.itemType === "armor" && e.data.cat !== "Щит");
    const eqShields = invEntries.filter(e => e.equipped && e.itemType === "armor" && e.data.cat === "Щит");
    const eqMagicArmors = invEntries.filter(e => isItemActive(e) && e.itemType === "magic" && String(e.data.slot || "").includes("Обладунок"));
    const eqMagicShields = invEntries.filter(e => isItemActive(e) && e.itemType === "magic" && String(e.data.slot || "").includes("Щит"));
    const hasArmorWorn = eqArmors.length > 0 || eqMagicArmors.some(m => m.data.id !== "robe_of_the_archmagi");
    const hasShield = eqShields.length > 0 || eqMagicShields.length > 0;

    let itemAcBonus = 0;
    let itemSaveBonus = 0;
    let globalItemAtkBonus = 0;
    let globalItemDmgBonus = 0;
    let itemSpellAtkBonus = 0;
    let itemSpellDcBonus = 0;
    let itemInitBonus = 0;
    let itemSpeedBonus = 0;
    const resistances = new Set(race.resistances || []);

    invEntries.forEach(e => {
      if (e.itemType !== "magic" || !isItemActive(e)) return;
      const b = e.data.bonuses || {};
      if (b.statBonus) {
        Object.entries(b.statBonus).forEach(([k, v]) => addStatDelta(k, v, e.data.name, e.data.isRelic ? 30 : 24));
      }
      if (b.resistances) b.resistances.forEach(r => resistances.add(r));
      if (e.data.requiresUnarmored && (hasArmorWorn || hasShield)) {
        identityWarnings.push(`Предмет «${e.data.name}» не дає +2 КБ, оскільки одягнено броню або щит.`);
      } else if (b.acBonus) {
        itemAcBonus += b.acBonus;
      }
      if (b.saveBonus) itemSaveBonus += b.saveBonus;
      if (b.attackBonus) globalItemAtkBonus += b.attackBonus;
      if (b.damageBonus) globalItemDmgBonus += b.damageBonus;
      if (b.spellAtkBonus) itemSpellAtkBonus += b.spellAtkBonus;
      if (b.spellDcBonus) itemSpellDcBonus += b.spellDcBonus;
      if (b.initBonus) itemInitBonus += b.initBonus;
      if (b.speedBonus) itemSpeedBonus += b.speedBonus;
    });

    invEntries.forEach(e => {
      if (e.itemType !== "magic" || !isItemActive(e)) return;
      const b = e.data.bonuses || {};
      if (e.data.id === "fm_mechanized_battle_mail") {
        const targetStr = Math.max(26, stats.int);
        if (stats.str < targetStr) {
          stats.str = Math.min(30, targetStr);
          statBreakdown.str.sources.push(`Встановлено ${stats.str} (${e.data.name})`);
        }
      }
      if (b.setStat) {
        Object.entries(b.setStat).forEach(([k, v]) => {
          if (stats[k] < v) {
            stats[k] = Math.min(30, v);
            statBreakdown[k].sources.push(`Встановлено ${stats[k]} (${e.data.name})`);
          }
        });
      }
    });

    DATA.STATS_LIST.forEach(s => { statBreakdown[s.id].final = stats[s.id]; });

    const mods = {
      str: mod(stats.str),
      dex: mod(stats.dex),
      con: mod(stats.con),
      int: mod(stats.int),
      wis: mod(stats.wis),
      cha: mod(stats.cha)
    };

    // 4. Правило Ідентичності на Рисах і Бойових стилях
    const seenIdentity = new Set();
    let featHpPerLvl = 0;
    let featInitBonus = 0;
    let featAcBonus = 0;
    let featSpeedBonus = 0;
    let featSaveBonus = 0;
    let featAtkBonus = 0;
    let featDmgBonus = 0;
    let featSpellDcBonus = 0;
    let featSpellAtkBonus = 0;

    selectedFeats.forEach(({ feat }) => {
      if (feat.identityGroup) {
        if (seenIdentity.has(feat.identityGroup)) {
          identityWarnings.push(`Правило Ідентичності: дубль ефекту риси «${feat.name}» НЕ складається.`);
          return;
        }
        seenIdentity.add(feat.identityGroup);
      }
      if (feat.hpPerLevel) featHpPerLvl += feat.hpPerLevel;
      if (feat.initBonus) featInitBonus += feat.initBonus;
      if (feat.initPb) featInitBonus += pb;
      if (feat.acBonus) featAcBonus += feat.acBonus;
      if (feat.speedBonus) featSpeedBonus += feat.speedBonus;
      if (feat.saveBonus) featSaveBonus += feat.saveBonus;
      if (feat.attackBonus) featAtkBonus += feat.attackBonus;
      if (feat.damageBonus) featDmgBonus += feat.damageBonus;
      if (feat.spellDcBonus) featSpellDcBonus += feat.spellDcBonus;
      if (feat.spellAtkBonus) featSpellAtkBonus += feat.spellAtkBonus;
      if (feat.resistances) feat.resistances.forEach(r => resistances.add(r));
    });

    const uniqueStyles = [];
    fightingStyles.forEach(stId => {
      if (uniqueStyles.includes(stId)) {
        const stObj = DATA.FIGHTING_STYLES.find(x => x.id === stId);
        identityWarnings.push(`Правило Ідентичності: Бойовий стиль «${stObj ? stObj.name : stId}» не може діяти двічі.`);
      } else {
        uniqueStyles.push(stId);
      }
    });

    // 5. Очки здоров'я (HP) на 1–30 рівнях
    let draconicHp = 0;
    Object.entries(classCounts).forEach(([k, cnt]) => {
      const [cid, ed] = k.split(":");
      if (cid === "sorcerer") {
        const sub = levelBreakdown.find(l => l.cls.id === "sorcerer" && l.edition === ed && l.subclass)?.subclass || "";
        if (sub.includes("Draconic")) draconicHp += cnt;
      }
    });

    let maxHp = 0;
    levelBreakdown.forEach((lb, idx) => {
      const die = lb.hitDie;
      const basePerLvl = idx === 0
        ? die
        : (lb.hpMode === "roll" ? Math.max(1, Math.min(die, lb.hpRoll)) : (Math.floor(die / 2) + 1));
      maxHp += Math.max(1, basePerLvl + mods.con);
    });
    maxHp += (race.hpPerLevel || 0) * totalLevel + featHpPerLvl * totalLevel + draconicHp;

    // 6. Клас броні (AC)
    const shieldBase = hasShield ? 2 : 0;
    let acCandidates = [{ label: "Без обладунків (10 + СПР)", val: 10 + mods.dex }];
    if (race.acBase) acCandidates.push({ label: `Природний захист (${race.name})`, val: race.acBase });

    if (pureClassCounts.barbarian || epicClassLvls.barbarian) {
      acCandidates.push({ label: "Беззбройний захист Варвара (10+СПР+СТА)", val: 10 + mods.dex + mods.con });
    }
    if ((pureClassCounts.monk || epicClassLvls.monk) && !hasShield) {
      acCandidates.push({ label: "Беззбройний захист Монаха (10+СПР+МУД)", val: 10 + mods.dex + mods.wis });
    }
    if (pureClassCounts.sorcerer || epicClassLvls.sorcerer) {
      const hasDrac = levelBreakdown.some(l => l.cls.id === "sorcerer" && l.subclass && l.subclass.includes("Draconic"));
      if (hasDrac) acCandidates.push({ label: "Драконяча стійкість (13+СПР або 10+СПР+ХАР)", val: Math.max(13 + mods.dex, 10 + mods.dex + mods.cha) });
    }
    if (levelBreakdown.some(l => l.cls.id === "bard" && l.subclass && l.subclass.includes("Dance")) && !hasShield) {
      acCandidates.push({ label: "Колегія танцю (10+СПР+ХАР)", val: 10 + mods.dex + mods.cha });
    }

    const hasMediumMaster = selectedFeats.some(x => x.feat.id === "medium_armor_master_2024");
    const relicOverride = eqMagicArmors.find(m => m.data.bonuses && m.data.bonuses.acOverride);
    if (relicOverride) {
      acCandidates = [{ label: relicOverride.data.name, val: relicOverride.data.bonuses.acOverride }];
    } else if (eqArmors.length > 0) {
      const arm = eqArmors[0].data;
      const dexCap = (hasMediumMaster && arm.dexCap === 2) ? 3 : arm.dexCap;
      acCandidates = [{ label: arm.name, val: arm.acBase + Math.min(mods.dex, dexCap) }];
    } else if (eqMagicArmors.some(m => m.data.id === "helldusk_armour")) {
      acCandidates = [{ label: "Обладунок пекельного сутінку (Helldusk Armour)", val: 18 }];
    } else if (eqMagicArmors.some(m => m.data.id === "robe_of_the_archmagi")) {
      acCandidates = [{ label: "Мантія архімага (Robe of the Archmagi)", val: 15 + mods.dex }];
    } else if (eqMagicArmors.some(m => m.data.id === "bhaalist_armour")) {
      acCandidates = [{ label: "Обладунок бааліста (Bhaalist Armour)", val: 14 + mods.dex }];
    } else if (eqMagicArmors.some(m => m.data.id === "luminous_armour")) {
      acCandidates = [{ label: "Сяючий обладунок (Luminous Armour)", val: 14 + Math.min(mods.dex, hasMediumMaster ? 3 : 2) }];
    } else if (eqMagicArmors.some(m => m.data.id === "adamantine_splint")) {
      acCandidates = [{ label: "Адамантиновий панцир (Adamantine Splint Armour)", val: 17 }];
    }

    const bestBaseAc = acCandidates.sort((a, b) => b.val - a.val)[0];
    if (!hasArmorWorn && ((pureClassCounts.barbarian || 0) > 0 || (epicClassLvls.barbarian || 0) > 0) && ((pureClassCounts.monk || 0) > 0 || (epicClassLvls.monk || 0) > 0)) {
      identityWarnings.push("Правило Ідентичності: Беззбройний захист (Unarmored Defense) не стакається — взято найвищу формулу.");
    }

    const defenseStyleBonus = (uniqueStyles.includes("defense") && hasArmorWorn) ? 1 : 0;
    const ac = bestBaseAc.val + shieldBase + itemAcBonus + (race.acBonus || 0) + featAcBonus + defenseStyleBonus;

    // 7. Швидкість та Ініціатива
    let speed = race.speed || 30;
    if ((pureClassCounts.barbarian || 0) >= 5 && eqArmors.every(a => a.data.cat !== "Важкі")) speed += 10;
    const maxMonk = Math.max(classCounts["monk:r2014"] || 0, classCounts["monk:r2024"] || 0, classCounts["monk:bg3"] || 0);
    if (maxMonk >= 2 && !hasArmorWorn && !hasShield) {
      speed += maxMonk >= 18 ? 30 : maxMonk >= 14 ? 25 : maxMonk >= 10 ? 20 : maxMonk >= 6 ? 15 : 10;
    }
    if ((classCounts["ranger:r2024"] || 0) >= 6) speed += 10;
    speed += featSpeedBonus + itemSpeedBonus;

    let initiative = mods.dex + featInitBonus + itemInitBonus;
    if (levelBreakdown.some(l => l.cls.id === "ranger" && l.subclass && l.subclass.includes("Gloom Stalker"))) {
      initiative += Math.max(0, mods.wis);
    }
    if (levelBreakdown.some(l => l.cls.id === "wizard" && l.subclass && (l.subclass.includes("Chronurgy") || l.subclass.includes("Chronomancy") || l.subclass.includes("War Magic")))) {
      initiative += Math.max(0, mods.int);
    }
    if (levelBreakdown.some(l => l.cls.id === "rogue" && l.subclass && l.subclass.includes("Swashbuckler"))) {
      initiative += Math.max(0, mods.cha);
    }
    const isJackOfAllTrades = (pureClassCounts.bard || 0) >= 2;
    if (isJackOfAllTrades) initiative += Math.floor(pb / 2);

    // 8. Рятівні кидки & Навички
    const firstCls = levelBreakdown[0].cls;
    const saveProfs = new Set(firstCls.savingThrows);
    if (maxMonk >= 14) DATA.STATS_LIST.forEach(s => saveProfs.add(s.id));
    selectedFeats.forEach(({ feat }) => {
      if (feat.saveProf) saveProfs.add(feat.saveProf);
    });
    epicSaveProfs.forEach(s => saveProfs.add(s));

    const maxPaladin = Math.max(classCounts["paladin:r2014"] || 0, classCounts["paladin:r2024"] || 0, classCounts["paladin:bg3"] || 0);
    const paladinAura = maxPaladin >= 6 ? Math.max(1, mods.cha) : 0;
    const artSoulBonus = artMaxLvl >= 20 ? attunedCount : 0;

    const saves = {};
    DATA.STATS_LIST.forEach(st => {
      const prof = saveProfs.has(st.id);
      saves[st.id] = {
        prof,
        total: mods[st.id] + (prof ? pb : 0) + itemSaveBonus + featSaveBonus + paladinAura + artSoulBonus
      };
    });

    const skillProfs = new Set([...(race.fixedSkills || []), ...(bg.skills || []), ...(state.extraSkills || [])]);
    const expertSet = new Set(state.expertiseSkills || []);
    const skills = DATA.SKILLS_LIST.map(sk => {
      const prof = skillProfs.has(sk.id);
      const exp = prof && expertSet.has(sk.id);
      const joat = !prof && isJackOfAllTrades ? Math.floor(pb / 2) : 0;
      const bonus = mods[sk.stat] + (exp ? pb * 2 : prof ? pb : joat);
      return { ...sk, prof, exp, joat: joat > 0, bonus };
    });

    // 9. Магія (1–9 кола + Хрестоносець/Арканік 6–9 + Pact Magic + Епічні слоти I–III), Extra Attack & Бонусні дії
    let ecl = 0;
    let warlockTotal = 0;
    let maxAttacks = 1;
    let bonusActions = 1;
    let eaSources = 0;
    let primarySpellStat = "int";

    Object.entries(classCounts).forEach(([k, cnt]) => {
      const [cid, ed] = k.split(":");
      if (ed === "epic") return; // Епічні класи рахуються окремо нижче
      const cls = DATA.classes.find(c => c.id === cid);
      if (!cls) return;
      const cType = cls.casterType[ed];
      if (cType === "full") ecl += cnt;
      else if (cType === "half_ceil") ecl += Math.ceil(cnt / 2);
      else if (cType === "half_floor") ecl += Math.floor(cnt / 2);
      else if (cType === "pact") warlockTotal += cnt;

      if (cid === "fighter" || cid === "rogue") {
        const sub = levelBreakdown.find(l => l.cls.id === cid && l.edition === ed && l.subclass)?.subclass || "";
        if (sub.includes("Eldritch Knight") || sub.includes("Arcane Trickster")) ecl += Math.floor(cnt / 3);
      }

      if (cid === "fighter") {
        if (cnt >= 5) eaSources++;
        if (cnt >= 20) maxAttacks = Math.max(maxAttacks, 4);
        else if (cnt >= 11) maxAttacks = Math.max(maxAttacks, 3);
        else if (cnt >= 5) maxAttacks = Math.max(maxAttacks, 2);
      } else if (cls.extraAttackLvl[ed] && cnt >= cls.extraAttackLvl[ed]) {
        eaSources++;
        maxAttacks = Math.max(maxAttacks, 2);
      } else if ((cid === "bard" || cid === "wizard") && cnt >= 6) {
        const sub = levelBreakdown.find(l => l.cls.id === cid && l.edition === ed && l.subclass)?.subclass || "";
        if (sub.includes("Valor") || sub.includes("Valour") || sub.includes("Swords") || sub.includes("Bladesing")) {
          eaSources++;
          maxAttacks = Math.max(maxAttacks, 2);
        }
      }

      if (cid === "rogue" && ed === "bg3" && cnt >= 3) {
        const sub = levelBreakdown.find(l => l.cls.id === "rogue" && l.edition === "bg3" && l.subclass)?.subclass || "";
        if (!sub || sub.includes("Thief")) bonusActions = 2;
      }
    });

    if ((epicClassLvls.monk || 0) >= 2) {
      const mFlow = epicClassLvls.monk >= 8 ? 3 : epicClassLvls.monk >= 5 ? 2 : 1;
      bonusActions = Math.max(bonusActions, 1 + mFlow);
    }

    if (eaSources > 1) {
      identityWarnings.push(`Правило Ідентичності: ${eaSources} джерела Додаткової атаки (Extra Attack) не складаються — діє ${maxAttacks} атаки.`);
    }

    const hasClass = (cid) => (pureClassCounts[cid] || 0) + (epicClassLvls[cid] || 0) > 0;
    const statScoreChoice = [
      { s: "int", v: stats.int, ok: hasClass("wizard") || hasClass("artificer") },
      { s: "wis", v: stats.wis, ok: hasClass("cleric") || hasClass("druid") || hasClass("ranger") },
      { s: "cha", v: stats.cha, ok: hasClass("bard") || hasClass("paladin") || hasClass("sorcerer") || hasClass("warlock") }
    ].filter(x => x.ok).sort((a, b) => b.v - a.v);
    if (statScoreChoice.length) primarySpellStat = statScoreChoice[0].s;

    const spellSaveDc = 8 + pb + mods[primarySpellStat] + itemSpellDcBonus + featSpellDcBonus;
    const spellAttackBonus = pb + mods[primarySpellStat] + itemSpellAtkBonus + featSpellAtkBonus;

    const cappedEcl = Math.min(20, ecl);
    let spellSlots = [...(SPELL_SLOTS_TABLE[cappedEcl] || SPELL_SLOTS_TABLE[0])];
    // Хрестоносець (Paladin Epic) або Арканік (Artificer Epic) відкривають 6–9 кола
    const hcEpicLvl = Math.max(epicClassLvls.paladin || 0, epicClassLvls.artificer || 0);
    if (hcEpicLvl > 0 && EPIC && EPIC.HALF_CASTER_EPIC_SLOTS) {
      const hcSlots = EPIC.HALF_CASTER_EPIC_SLOTS[Math.min(10, hcEpicLvl)] || [];
      spellSlots = spellSlots.map((n, i) => Math.max(n, hcSlots[i] || 0));
    }

    const pactSlots = warlockTotal > 0
      ? {
          slots: warlockTotal === 1 ? 1 : warlockTotal <= 10 ? 2 : warlockTotal <= 16 ? 3 : 4,
          level: Math.min(5, Math.ceil(warlockTotal / 2))
        }
      : { slots: 0, level: 0 };

    // Епічні слоти I / II / III рангу
    const epicSpellSlots = [0, 0, 0];
    if (EPIC) {
      Object.entries(epicClassLvls).forEach(([cid, eCnt]) => {
        const ec = EPIC.EPIC_CLASSES[cid];
        if (ec && ec.epicSlots) {
          const arr = ec.epicSlots[Math.min(10, eCnt)] || [0, 0, 0];
          epicSpellSlots[0] = Math.max(epicSpellSlots[0], arr[0]);
          epicSpellSlots[1] = Math.max(epicSpellSlots[1], arr[1]);
          epicSpellSlots[2] = Math.max(epicSpellSlots[2], arr[2]);
        }
      });
    }

    // 10. Золото та бюджет магічних предметів вищого рівня (1–30)
    const tier = getTierForLevel(state.tierRuleId, totalLevel);
    const tierGold = totalLevel <= 1
      ? (firstCls.startingGold + bg.gold)
      : (firstCls.startingGold + bg.gold + tier.baseGold + (state.goldMode === "roll" && state.rolledGoldBonus ? state.rolledGoldBonus : tier.avgBonus));
    const currentGoldGp = Math.max(0, tierGold + (Number(state.extraGoldGp) || 0) - (Number(state.spentGoldGp) || 0));

    const magicBudget = { ...(tier.items || {}) };
    const usedFromTier = { common: 0, uncommon: 0, rare: 0, very_rare: 0, legendary: 0, artifact: 0 };
    invEntries.forEach(e => {
      if (e.itemType === "magic" && e.fromTier && e.data.rarity) {
        usedFromTier[e.data.rarity] = (usedFromTier[e.data.rarity] || 0) + 1;
      }
    });

    // 11. Атаки для звичайної, магічної зброї та Реліквій
    const isMonk = (pureClassCounts.monk || 0) + (epicClassLvls.monk || 0) > 0;
    const isTbBg3 = selectedFeats.some(x => x.feat.id === "tavern_brawler_bg3");
    const isGwm2024 = selectedFeats.some(x => x.feat.id === "gwm_2024");
    const hasHexbladeOrBlade = (pureClassCounts.warlock || 0) >= 1 && levelBreakdown.some(l => l.cls.id === "warlock" && (l.edition === "r2024" || (l.subclass && l.subclass.includes("Hexblade"))));

    const buildAttackRow = (wName, wSpec, extraAtk, extraDmg) => {
      const isRanged = (wSpec.cat || "").includes("дальня");
      const props = wSpec.props || [];
      const isFinesse = props.some(p => p.includes("Фехтувальна"));
      const isHeavy = props.some(p => p.includes("Важка"));
      const isThrown = props.some(p => p.includes("Метальна"));
      const useDex = isRanged || (isFinesse && mods.dex > mods.str) || (isMonk && !isHeavy && mods.dex > mods.str);
      let atkStat = useDex ? mods.dex : mods.str;
      if (!isRanged && hasHexbladeOrBlade && mods.cha > atkStat) atkStat = mods.cha;
      const archery = (isRanged && uniqueStyles.includes("archery")) ? 2 : 0;
      const dueling = (!isRanged && !props.some(p => p.includes("Дворучна")) && uniqueStyles.includes("dueling")) ? 2 : 0;
      const tbBonus = (isThrown && isTbBg3 && !useDex) ? mods.str : 0;
      const gwm2024Dmg = (!isRanged && isHeavy && isGwm2024) ? pb : 0;
      const doubleStr = wSpec.doubleStrDmg ? mods.str : 0;
      const bowStr = wSpec.addStrToBow ? mods.str : 0;
      const toHit = pb + atkStat + globalItemAtkBonus + featAtkBonus + extraAtk + archery + tbBonus;
      const dmgBonus = atkStat + globalItemDmgBonus + featDmgBonus + extraDmg + dueling + tbBonus + gwm2024Dmg + doubleStr + bowStr;
      return {
        name: wName,
        toHit: fmtMod(toHit),
        damage: `${wSpec.damage}${dmgBonus >= 0 ? `+${dmgBonus}` : dmgBonus} ${wSpec.dmgType}`,
        mastery: wSpec.mastery,
        masteryDesc: DATA.WEAPON_MASTERIES[wSpec.mastery] || "",
        weaponAction: wSpec.weaponAction
      };
    };

    const attacks = [];
    invEntries.forEach(e => {
      if (!e.equipped) return;
      if (e.itemType === "weapon") {
        attacks.push(buildAttackRow(e.data.name, e.data, 0, 0));
      } else if (e.itemType === "magic" && e.data.weaponStats && isItemActive(e)) {
        const ws = e.data.weaponStats;
        attacks.push(buildAttackRow(e.data.name, ws, ws.attackBonus || 0, ws.damageBonus || 0));
      }
    });

    const eMonk = epicClassLvls.monk || 0;
    const monkDie = eMonk >= 10 ? "2d10" : eMonk >= 7 ? "2d8" : eMonk >= 4 ? "2d6" : eMonk >= 1 ? "1d12"
      : (maxMonk >= 17 ? "1d12" : maxMonk >= 11 ? "1d10" : maxMonk >= 5 ? "1d8" : maxMonk >= 1 ? "1d6" : "1d4");
    const unarmedStat = isMonk ? Math.max(mods.str, mods.dex) : mods.str;
    const unarmedTb = isTbBg3 ? mods.str : 0;
    const unarmedDmgMod = unarmedStat + unarmedTb + globalItemDmgBonus + featDmgBonus;
    attacks.push({
      name: "Беззбройний удар (Unarmed Strike)",
      toHit: fmtMod(pb + unarmedStat + globalItemAtkBonus + featAtkBonus + unarmedTb),
      damage: `${isMonk ? monkDie : (selectedFeats.some(x => x.feat.id.includes("tavern_brawler")) ? "1d4" : "1")}${unarmedDmgMod >= 0 ? `+${unarmedDmgMod}` : unarmedDmgMod} Дробяча`,
      mastery: "push",
      masteryDesc: isMonk ? "Кі/Фокус бойових мистецтв" : "Захоплення або Поштовх [2024]",
      weaponAction: "Поштовх / Захоплення (Shove / Grapple)"
    });

    // 12. Зібрати базові + Епічні класові вміння та підкласи для друкованого опису
    const earnedClassFeatures = [];
    Object.entries(classCounts).forEach(([k, cnt]) => {
      const [cid, ed] = k.split(":");
      if (ed === "epic") return;
      const cls = DATA.classes.find(c => c.id === cid);
      const list = DATA.CLASS_FEATURES_BY_LEVEL[cid] || [];
      list.filter(f => f.lvl <= cnt).forEach(f => {
        earnedClassFeatures.push({
          className: `${cls ? cls.name : cid} [${EDITION_TAG[ed]}]`,
          classId: cid,
          edition: ed,
          lvl: f.lvl,
          name: f.name,
          desc: f.desc
        });
      });
    });

    const earnedEpicFeatures = [];
    const earnedEpicSubclasses = [];
    Object.entries(epicClassLvls).forEach(([cid, eCnt]) => {
      const epicCls = EPIC && EPIC.EPIC_CLASSES[cid];
      if (!epicCls) return;
      for (let i = 1; i <= eCnt; i++) {
        (epicCls.features[i] || []).forEach(f => {
          earnedEpicFeatures.push({
            className: `${epicCls.name} [Epic Legacy]`,
            classId: cid,
            edition: "epic",
            lvl: 20 + i,
            name: f.name,
            desc: f.desc
          });
        });
      }
      if (eCnt >= 6) {
        const subLvlEntry = levelBreakdown.find(l => l.isEpicStep && l.cls.id === cid && l.classLvl === 6);
        const preferredSub = (subLvlEntry && subLvlEntry.epicTargetSubclass)
          || (levelBreakdown.find(l => !l.isEpicStep && l.cls.id === cid && l.subclass)?.subclass)
          || "";
        const subEpic = EPIC.getEpicSubclassFeature(cid, preferredSub);
        earnedEpicSubclasses.push({
          classId: cid,
          epicClassName: epicCls.name,
          baseSubclass: preferredSub || `Базовий підклас (${cid})`,
          source: subEpic.source,
          title: subEpic.title,
          desc: subEpic.desc
        });
      }
    });

    const earnedSubclasses = levelBreakdown
      .filter(l => l.subclass)
      .map(l => ({
        className: `${l.cls.name} [${EDITION_TAG[l.edition]}]`,
        classId: l.cls.id,
        edition: l.edition,
        subclass: l.subclass,
        classInfo: l.cls.editions[l.edition] || ""
      }));

    // Домінантний клас для класового стилю PDF-листа
    const epicDominant = Object.entries(epicClassLvls).sort((a, b) => b[1] - a[1])[0];
    const baseDominant = Object.entries(pureClassCounts).sort((a, b) => b[1] - a[1])[0];
    const dominantClassId = (epicDominant && epicDominant[0]) || (baseDominant && baseDominant[0]) || firstCls.id;
    const chosenStyleId = (!state.classStyleId || state.classStyleId === "auto") ? dominantClassId : state.classStyleId;
    const classStyle = (EPIC && EPIC.CLASS_SHEET_STYLES[chosenStyleId]) || (EPIC && EPIC.CLASS_SHEET_STYLES[firstCls.id]) || null;

    const epicSummaries = Object.entries(epicClassLvls).map(([cid, eCnt]) => {
      const ec = EPIC && EPIC.EPIC_CLASSES[cid];
      if (!ec) return null;
      return {
        classId: cid,
        name: ec.name,
        level: eCnt,
        resourceName: ec.epicResourceName,
        resourceSummary: ec.getResourceSummary(eCnt, stats, pb)
      };
    }).filter(Boolean);

    const sneakAttackDice = epicClassLvls.rogue
      ? (epicClassLvls.rogue === 1 ? 10 : 10 + epicClassLvls.rogue)
      : Math.ceil(Math.max(classCounts["rogue:r2014"] || 0, classCounts["rogue:r2024"] || 0, classCounts["rogue:bg3"] || 0) / 2);

    const sheetBase = {
      race,
      bg,
      totalLevel,
      isEpic,
      epicTierLabel: totalLevel >= 30 ? "ФІНАЛЬНИЙ ЯРУС (Рів. 30)" : totalLevel >= 26 ? "ЛЕГЕНДАРНИЙ ЯРУС (Рів. 26–29)" : isEpic ? "ЕПІЧНИЙ ЯРУС (Рів. 21–25)" : "ГЕРОЇЧНИЙ ЯРУС (Рів. 1–20)",
      pb,
      featPbBonus,
      classCounts,
      pureClassCounts,
      epicClassLvls,
      dominantClassId,
      classStyle,
      epicSummaries,
      sneakAttackDice,
      levelBreakdown,
      earnedClassFeatures,
      earnedEpicFeatures,
      earnedSubclasses,
      earnedEpicSubclasses,
      selectedFeats,
      uniqueStyles,
      stats,
      statBreakdown,
      mods,
      maxHp,
      ac,
      acSource: bestBaseAc.label,
      hasShield,
      speed,
      initiative,
      saves,
      skills,
      paladinAura,
      ecl: cappedEcl,
      spellSlots,
      epicSpellSlots,
      pactSlots,
      primarySpellStat,
      spellSaveDc,
      spellAttackBonus,
      maxAttacks,
      bonusActions,
      attacks,
      invEntries,
      attunedCount,
      maxAttunement,
      tier,
      tierGold,
      currentGoldGp,
      magicBudget,
      usedFromTier,
      resistances: Array.from(resistances),
      identityWarnings
    };

    sheetBase.summons = SUMMONS ? SUMMONS.collectCharacterSummons(state, sheetBase) : [];
    return sheetBase;
  }

  // Багатосторінковий A4-лист для друку в PDF (зі звичайним 1–20 та пафосним Епічним 21+ режимом)
  function buildPrintableHtml(state, sheet) {
    const { DATA, EPIC, SVG } = getEnv();
    const firstCls = sheet.levelBreakdown[0].cls;
    const firstEd = sheet.levelBreakdown[0].edition;
    const isEpic = sheet.isEpic;
    const crest = SVG ? SVG.getCharacterCrestSvg(sheet.race.id, sheet.dominantClassId || firstCls.id, isEpic ? "epic" : firstEd, isEpic) : "";

    const classSummary = Object.entries(sheet.classCounts).map(([k, cnt]) => {
      const [cid, ed] = k.split(":");
      if (ed === "epic") {
        const ec = EPIC && EPIC.EPIC_CLASSES[cid];
        return `${ec ? ec.name : cid} [Epic ${cnt}]`;
      }
      const c = DATA.classes.find(x => x.id === cid);
      const subs = sheet.levelBreakdown.filter(l => !l.isEpicStep && l.cls.id === cid && l.edition === ed && l.subclass).map(l => l.subclass);
      return `${c ? c.name : cid} [${EDITION_TAG[ed]}] ${cnt}${subs.length ? ` — ${subs[0]}` : ""}`;
    }).join(" / ");

    const allSpells = getAllSpells(state.customSpells);
    const knownSpellObjs = (state.spellsKnown || [])
      .map(id => allSpells.find(s => s.id === id))
      .filter(Boolean)
      .sort((a, b) => a.level - b.level);

    const styleDescList = sheet.uniqueStyles.map(id => DATA.FIGHTING_STYLES.find(x => x.id === id)).filter(Boolean);
    const th = SHEET_THEMES[state.sheetTheme] || SHEET_THEMES.obsidian_gold;
    const cs = sheet.classStyle || (EPIC && EPIC.CLASS_SHEET_STYLES[sheet.dominantClassId || firstCls.id]);
    const bWidth = th.borderStyle === "double" ? "3px" : "1.4px";
    const clsAccent = cs ? cs.accent : th.accent;
    const clsSoft = cs ? cs.accentSoft : th.pillBg;
    const clsBadgeShape = cs ? cs.badgeShape : th.radius;
    const cornerSvgRaw = cs ? cs.cornerSvg(th.titleColor, clsAccent) : "";
    const dividerSvgRaw = cs ? cs.dividerSvg(th.accent, clsAccent) : "";

    const epicCornersHtml = isEpic && cornerSvgRaw ? `
      <div class="ep-corner ep-tl">${cornerSvgRaw}</div>
      <div class="ep-corner ep-tr">${cornerSvgRaw}</div>
      <div class="ep-corner ep-bl">${cornerSvgRaw}</div>
      <div class="ep-corner ep-br">${cornerSvgRaw}</div>
    ` : "";

    const dividerBlock = dividerSvgRaw ? `<div class="cls-divider">${dividerSvgRaw}</div>` : "";
    const spellTierLabel = (lvl) => lvl === 0 ? "Замовляння (Cantrip)" : lvl >= 10 ? `Епічне заклинання ${lvl - 9}-го рангу` : `${lvl}-й рівень`;

    return `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(state.name)} — ${isEpic ? "Епічний лист" : "Лист персонажа"} (Кодекс Триєдності)</title>
  <style>
    @page { size: A4; margin: ${isEpic ? "9.5mm" : "11mm"}; }
    * { box-sizing: border-box; }
    body {
      font-family: ${th.font};
      color: ${th.text};
      background-color: ${th.bg};
      background-image: ${th.bgPattern};
      margin: 0;
      padding: 0;
      font-size: 9.6pt;
      line-height: 1.34;
    }
    .sheet-page {
      max-width: 192mm;
      margin: 0 auto;
      position: relative;
      ${isEpic ? `padding: 12px 14px; border: 2px solid ${th.accent}; outline: 1px solid ${clsAccent}; outline-offset: 2px; background: ${th.bg};` : ""}
    }
    .print-bar {
      background: linear-gradient(90deg, ${th.barBg}, ${cs ? cs.accentDark : th.barBg});
      color: ${th.barText};
      padding: 10px 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: sans-serif;
      margin-bottom: 10px;
    }
    .print-bar button {
      background: ${th.btnBg};
      color: ${th.btnText};
      border: none;
      padding: 7px 14px;
      font-weight: 700;
      border-radius: 6px;
      cursor: pointer;
    }
    @media print { .print-bar { display: none !important; } body { background: ${th.bg}; } }
    .ep-corner {
      position: absolute;
      width: 24px;
      height: 24px;
      pointer-events: none;
      opacity: 0.88;
    }
    .ep-tl { top: 2px; left: 2px; }
    .ep-tr { top: 2px; right: 2px; transform: scaleX(-1); }
    .ep-bl { bottom: 2px; left: 2px; transform: scaleY(-1); }
    .ep-br { bottom: 2px; right: 2px; transform: scale(-1, -1); }

    .hdr {
      display: grid;
      grid-template-columns: ${isEpic ? "92px" : "78px"} 1fr;
      gap: 12px;
      border-bottom: 2.5px ${th.borderStyle} ${isEpic ? clsAccent : th.accent};
      padding-bottom: 8px;
      margin-bottom: 9px;
      align-items: center;
      ${isEpic ? `background: linear-gradient(135deg, ${clsSoft}, ${th.boxBg}); padding: 10px 12px; border: 1.8px solid ${clsAccent}; clip-path: ${th.cardClip};` : ""}
    }
    .hdr-crest { width: ${isEpic ? "90px" : "76px"}; height: ${isEpic ? "90px" : "76px"}; }
    .hdr h1 { margin: 0 0 3px; font-size: ${isEpic ? "17.5pt" : "16.5pt"}; color: ${th.titleColor}; }
    .hdr-sub { font-size: 8.8pt; color: ${th.subColor}; }
    .epic-ribbon {
      display: inline-block;
      padding: 2px 12px;
      margin-bottom: 4px;
      font-size: 7.8pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      background: linear-gradient(90deg, ${th.accent}, ${clsAccent});
      color: #ffffff;
      border-radius: 3px;
      clip-path: ${clsBadgeShape.startsWith("polygon") ? clsBadgeShape : "none"};
    }
    .epic-title-line {
      font-style: italic;
      font-weight: 700;
      color: ${clsAccent};
      font-size: 10pt;
      margin-bottom: 2px;
    }
    .cls-divider {
      display: flex;
      justify-content: center;
      margin: 4px 0 6px;
    }
    .cls-divider svg { width: 290px; height: 18px; }

    .epic-power-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      margin-bottom: 8px;
      padding: 6px 8px;
      border: 1.5px solid ${clsAccent};
      background: linear-gradient(135deg, ${clsSoft}, ${th.statBg});
      clip-path: ${th.cardClip};
    }
    .ep-box .k { font-size: 7pt; text-transform: uppercase; color: ${clsAccent}; font-weight: 700; }
    .ep-box .v { font-size: 8.4pt; font-weight: 700; color: ${th.titleColor}; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-bottom: 8px; }
    .box {
      border: ${bWidth} ${th.borderStyle} ${isEpic ? clsAccent : th.border};
      border-radius: ${th.radius};
      ${th.cardClip && th.cardClip !== "none" ? `clip-path: ${th.cardClip};` : ""}
      padding: 7px 9px;
      background: ${th.boxBg};
      break-inside: avoid;
      margin-bottom: 7px;
    }
    .box h2 {
      margin: 0 0 5px;
      font-size: 9.5pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: ${isEpic ? clsAccent : th.accent};
      border-bottom: 1px solid ${th.borderSoft};
      padding-bottom: 2px;
    }
    .stats-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-bottom: 8px; }
    .stat-card {
      border: ${bWidth} ${th.borderStyle} ${isEpic ? clsAccent : th.accent};
      border-radius: ${th.radius};
      ${th.cardClip && th.cardClip !== "none" ? `clip-path: ${th.cardClip};` : ""}
      text-align: center;
      padding: 5px 4px;
      background: ${th.statBg};
    }
    .stat-card .lbl { font-size: 7.8pt; font-weight: 700; color: ${isEpic ? clsAccent : th.accent}; }
    .stat-card .mod { font-size: 14.5pt; font-weight: 700; color: ${th.text}; }
    .stat-card .scr { font-size: 9pt; color: ${th.titleColor}; font-weight: 600; }
    .stat-card .brk { font-size: 6.5pt; color: ${th.subColor}; margin-top: 2px; line-height: 1.15; }
    .combat-strip { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 8px; }
    .c-pill {
      border: ${bWidth} ${th.borderStyle} ${th.border};
      border-radius: ${th.radius};
      padding: 5px;
      text-align: center;
      background: ${th.pillBg};
    }
    .c-pill .v { font-size: 12pt; font-weight: 700; color: ${th.titleColor}; }
    .c-pill .k { font-size: 7pt; text-transform: uppercase; color: ${th.subColor}; }
    table { width: 100%; border-collapse: collapse; font-size: 8.3pt; }
    th, td { border: 1px solid ${th.borderSoft}; padding: 3px 5px; text-align: left; vertical-align: top; }
    th { background: ${isEpic ? clsSoft : th.thBg}; font-weight: 700; color: ${th.titleColor}; }
    .skills-cols { column-count: 2; column-gap: 10px; font-size: 8.1pt; }
    .sk-row { display: flex; justify-content: space-between; border-bottom: 1px dotted ${th.borderSoft}; padding: 1px 0; }
    .page-break {
      page-break-before: always;
      padding-top: 4px;
      position: relative;
      ${isEpic ? `padding: 12px 14px; border: 2px solid ${th.accent}; outline: 1px solid ${clsAccent}; outline-offset: 2px; margin-top: 8px;` : ""}
    }
    .page-title {
      font-size: 12.5pt;
      color: ${th.titleColor};
      border-bottom: 2px ${th.borderStyle} ${isEpic ? clsAccent : th.accent};
      padding-bottom: 3px;
      ${isEpic ? "padding: 2px 26px 4px; text-align: center;" : ""}
      margin: 0 0 7px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .card-entry {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      border: 1px solid ${th.borderSoft};
      border-left: 3.5px solid ${isEpic ? clsAccent : th.accent};
      border-radius: ${th.radius};
      padding: 5px 8px;
      margin-bottom: 5px;
      background: ${th.cardBg};
      break-inside: avoid;
    }
    .card-entry.epic-card {
      border-color: ${clsAccent};
      background: linear-gradient(135deg, ${clsSoft}, ${th.cardBg});
    }
    .card-svg { width: 28px; height: 28px; flex-shrink: 0; }
    .card-body { flex: 1; font-size: 8.6pt; }
    .card-title { font-weight: 700; color: ${th.titleColor}; font-size: 9.2pt; }
    .card-meta { font-size: 7.7pt; color: ${th.subColor}; margin: 1px 0 2px; }
    .summon-card {
      border: ${bWidth} ${th.borderStyle} ${isEpic ? clsAccent : th.summonBorder};
      border-radius: ${th.radius};
      padding: 8px 10px;
      margin-bottom: 8px;
      background: ${th.summonBg};
      break-inside: avoid;
    }
    .summon-hdr {
      display: flex;
      align-items: center;
      gap: 10px;
      border-bottom: 1.5px solid ${th.borderSoft};
      padding-bottom: 5px;
      margin-bottom: 5px;
    }
    .summon-stats {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 4px;
      text-align: center;
      margin: 5px 0;
      font-size: 8.1pt;
      background: ${th.pillBg};
      padding: 4px;
      border-radius: ${th.radius};
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>Тема: ${escapeHtml(th.name)}${cs ? ` × Клас: ${escapeHtml(cs.name)}` : ""} • Рівень ${sheet.totalLevel}</span>
    <button onclick="window.print()">Друкувати / Зберегти як PDF</button>
  </div>
  <div class="sheet-page">
    ${epicCornersHtml}
    <!-- СТОРІНКА 1: ОСНОВНИЙ БОЙОВИЙ ЛИСТ -->
    <div class="hdr">
      <div class="hdr-crest">${crest}</div>
      <div>
        ${isEpic ? `<div class="epic-ribbon">★ ЕПІЧНА СПАДЩИНА • ${escapeHtml(sheet.epicTierLabel)} ★</div>` : ""}
        <h1>${escapeHtml(state.name)}</h1>
        ${isEpic && state.epicTitle ? `<div class="epic-title-line">«${escapeHtml(state.epicTitle)}»</div>` : ""}
        <div class="hdr-sub">
          <strong>Рівень ${sheet.totalLevel}/30</strong> • ${escapeHtml(classSummary)}<br/>
          <strong>Раса/Вид:</strong> ${escapeHtml(sheet.race.name)} • <strong>Передісторія:</strong> ${escapeHtml(sheet.bg.name)} • <strong>Світогляд:</strong> ${escapeHtml(state.alignment)}<br/>
          <strong>Триєдність:</strong> Мультиклас без вимог (BG3) • Магія без ліміту за хід • Старт: ${escapeHtml(sheet.tier.label)} • Золото: ${sheet.currentGoldGp} зм
        </div>
      </div>
    </div>

    ${isEpic ? `
      <div class="epic-power-strip">
        <div class="ep-box">
          <div class="k">Епічний клас і ресурс</div>
          <div class="v">${sheet.epicSummaries.length ? escapeHtml(sheet.epicSummaries.map(e => `${e.name} (${e.level}): ${e.resourceSummary}`).join(" | ")) : "Мультиклас 21+"}</div>
        </div>
        <div class="ep-box">
          <div class="k">Епічна магія (I / II / III)</div>
          <div class="v">${sheet.epicSpellSlots.some(Boolean) ? `I:${sheet.epicSpellSlots[0]} | II:${sheet.epicSpellSlots[1]} | III:${sheet.epicSpellSlots[2]}` : (sheet.epicClassLvls.artificer >= 2 ? "Арканний гіпер-інфузер" : "Немає Епічних слотів")}</div>
        </div>
        <div class="ep-box">
          <div class="k">Класове оформлення</div>
          <div class="v">${cs ? escapeHtml(cs.name.split("(")[0].trim()) : "Базовий"}</div>
        </div>
        <div class="ep-box">
          <div class="k">Стеля характеристик</div>
          <div class="v">До 30 • Налаштувань: ${sheet.attunedCount}/${sheet.maxAttunement}</div>
        </div>
      </div>
    ` : ""}

    <div class="stats-row">
      ${DATA.STATS_LIST.map(st => {
        const sb = sheet.statBreakdown[st.id];
        const brkText = sb.sources.length ? `База ${sb.base}: ${sb.sources.join(", ")}` : `База ${sb.base}`;
        return `
          <div class="stat-card">
            <div class="lbl">${st.short}</div>
            <div class="mod">${fmtMod(sheet.mods[st.id])}</div>
            <div class="scr">${sheet.stats[st.id]}</div>
            <div class="brk">${escapeHtml(brkText)}</div>
          </div>
        `;
      }).join("")}
    </div>

    <div class="combat-strip">
      <div class="c-pill"><div class="v">${sheet.ac}</div><div class="k">КБ (${escapeHtml(sheet.acSource)})</div></div>
      <div class="c-pill"><div class="v">${sheet.maxHp}</div><div class="k">Макс. ХП</div></div>
      <div class="c-pill"><div class="v">${fmtMod(sheet.initiative)}</div><div class="k">Ініціатива (${state.initMode})</div></div>
      <div class="c-pill"><div class="v">${sheet.speed} фт</div><div class="k">Швидкість</div></div>
      <div class="c-pill"><div class="v">+${sheet.pb}</div><div class="k">БМ • Атак: ${sheet.maxAttacks} • БД: ${sheet.bonusActions}</div></div>
    </div>

    ${dividerBlock}

    <div class="grid-2">
      <div class="box">
        <h2>Рятівні кидки (Saving Throws)${sheet.paladinAura ? ` [Аура +${sheet.paladinAura}]` : ""}</h2>
        <div class="skills-cols">
          ${DATA.STATS_LIST.map(st => `
            <div class="sk-row">
              <span>${sheet.saves[st.id].prof ? "●" : "○"} ${escapeHtml(st.name)}</span>
              <strong>${fmtMod(sheet.saves[st.id].total)}</strong>
            </div>
          `).join("")}
        </div>
        <h2 style="margin-top:7px;">Навички (Skills)</h2>
        <div class="skills-cols">
          ${sheet.skills.map(sk => `
            <div class="sk-row">
              <span>${sk.exp ? "◆" : sk.prof ? "●" : sk.joat ? "◐" : "○"} ${escapeHtml(sk.name)}</span>
              <strong>${fmtMod(sk.bonus)}</strong>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="box">
        <h2>Атаки, Майстерності [2024] та Збройові дії [BG3]</h2>
        <table>
          <thead><tr><th>Зброя</th><th>Влуч.</th><th>Шкода</th><th>Властивість</th></tr></thead>
          <tbody>
            ${sheet.attacks.map(a => `
              <tr>
                <td><strong>${escapeHtml(a.name)}</strong></td>
                <td>${escapeHtml(a.toHit)}</td>
                <td>${escapeHtml(a.damage)}</td>
                <td>${escapeHtml(a.weaponAction)}${a.masteryDesc ? `<br/><span style="font-size:7.4pt;color:${th.subColor};">${escapeHtml(a.masteryDesc)}</span>` : ""}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div style="margin-top:5px;font-size:8.2pt;">
          <strong>Опори/Імунітети:</strong> ${sheet.resistances.length ? escapeHtml(sheet.resistances.join(", ")) : "Немає"}<br/>
          <strong>Володіння:</strong> ${escapeHtml(sheet.levelBreakdown[0].cls.armorProf)}; ${escapeHtml(sheet.levelBreakdown[0].cls.weaponProf)}<br/>
          <strong>Налаштування (Attunement):</strong> ${sheet.attunedCount}/${sheet.maxAttunement}${sheet.sneakAttackDice ? ` • <strong>Прихована атака:</strong> ${sheet.sneakAttackDice}d6` : ""}
        </div>
        ${sheet.identityWarnings.length ? `<div style="margin-top:4px;font-size:7.8pt;color:#8b1e20;"><strong>Примітки Триєдності:</strong> ${sheet.identityWarnings.map(escapeHtml).join(" | ")}</div>` : ""}
      </div>
    </div>

    <div class="box">
      <h2>Прогресія рівнів (1–${sheet.totalLevel}) та Нотатки</h2>
      <div style="font-size:8pt;column-count:${sheet.totalLevel > 20 ? 3 : 2};column-gap:10px;">
        ${sheet.levelBreakdown.map(lb => `
          <div><strong>Рів.${lb.charLevel}:</strong> ${escapeHtml(lb.epicCls ? lb.epicCls.name : lb.cls.name)} [${EDITION_TAG[lb.edition]}] (${lb.classLvl})${lb.subclass ? ` — ${escapeHtml(lb.subclass)}` : ""}</div>
        `).join("")}
      </div>
      ${state.notes ? `<div style="margin-top:5px;font-size:8.2pt;border-top:1px solid ${th.borderSoft};padding-top:4px;">${escapeHtml(state.notes)}</div>` : ""}
    </div>

    <!-- СТОРІНКА 2: ПОВНІ ОПИСИ РАСИ, ПЕРЕДІСТОРІЇ, БАЗОВИХ ТА ЕПІЧНИХ ВМІНЬ, ПІДКЛАСІВ І РИС -->
    <div class="page-break">
      ${epicCornersHtml}
      <h1 class="page-title">Сторінка умінь: Раса, Класи, Епічні класи (21–30), Підкласи та Риси</h1>
      ${dividerBlock}

      <div class="card-entry">
        <div class="card-svg">${SVG ? SVG.getUniqueSvg("race", sheet.race.id, { icon: sheet.race.icon, size: 28 }) : ""}</div>
        <div class="card-body">
          <div class="card-title">Раса / Вид: ${escapeHtml(sheet.race.name)} [${escapeHtml(sheet.race.edition)}]</div>
          <div class="card-meta">Розмір: ${escapeHtml(sheet.race.size)} • Швидкість: ${sheet.race.speed} фт • Темний зір: ${sheet.race.darkvision || 0} фт</div>
          <div>${sheet.race.traits.map(t => `• ${escapeHtml(t)}`).join("<br/>")}</div>
        </div>
      </div>

      <div class="card-entry">
        <div class="card-svg">${SVG ? SVG.getUniqueSvg("bg", sheet.bg.id, { icon: sheet.bg.icon, size: 28 }) : ""}</div>
        <div class="card-body">
          <div class="card-title">Передісторія: ${escapeHtml(sheet.bg.name)} [${escapeHtml(sheet.bg.edition)}]</div>
          <div class="card-meta">Навички: ${escapeHtml(sheet.bg.skills.map(id => (DATA.SKILLS_LIST.find(s => s.id === id) || {}).name || id).join(", "))} • Інструменти: ${escapeHtml(sheet.bg.tools.join(", "))}</div>
          <div>${escapeHtml(sheet.bg.summary)}</div>
        </div>
      </div>

      ${sheet.selectedFeats.map(({ feat, source }) => `
        <div class="card-entry ${feat.category === "epic_feat" || feat.category === "epic_boon" ? "epic-card" : ""}">
          <div class="card-svg">${SVG ? SVG.getUniqueSvg("feat", feat.id, { rarity: feat.category === "epic_feat" ? "epic" : "gold", icon: feat.icon, size: 28 }) : ""}</div>
          <div class="card-body">
            <div class="card-title">${feat.category === "epic_feat" ? "Епічна риса: " : "Риса: "}${escapeHtml(feat.name)}</div>
            <div class="card-meta">Джерело: ${escapeHtml(source)} • Редакція: ${escapeHtml(feat.edition)}</div>
            <div>${escapeHtml(feat.desc)}</div>
          </div>
        </div>
      `).join("")}

      ${styleDescList.map(st => `
        <div class="card-entry">
          <div class="card-svg">${SVG ? SVG.getUniqueSvg("fs", st.id, { icon: "martial", size: 28 }) : ""}</div>
          <div class="card-body">
            <div class="card-title">Бойовий стиль: ${escapeHtml(st.name)}</div>
            <div>${escapeHtml(st.desc)}</div>
          </div>
        </div>
      `).join("")}

      ${sheet.earnedSubclasses.map(sc => `
        <div class="card-entry">
          <div class="card-svg">${SVG ? SVG.getUniqueSvg("subclass", `${sc.classId}:${sc.edition}:${sc.subclass}`, { edition: sc.edition, icon: sc.classId, size: 28 }) : ""}</div>
          <div class="card-body">
            <div class="card-title">Підклас: ${escapeHtml(sc.subclass)}</div>
            <div class="card-meta">Клас: ${escapeHtml(sc.className)}</div>
            <div>${escapeHtml(sc.classInfo)}</div>
          </div>
        </div>
      `).join("")}

      ${sheet.earnedEpicSubclasses.map(esc => `
        <div class="card-entry epic-card">
          <div class="card-svg">${SVG ? SVG.getUniqueSvg("epic_sub", `${esc.classId}:${esc.baseSubclass}`, { rarity: "epic", icon: esc.classId, size: 28 }) : ""}</div>
          <div class="card-body">
            <div class="card-title">Епічне продовження підкласу (26 р.): ${escapeHtml(esc.title)}</div>
            <div class="card-meta">${escapeHtml(esc.epicClassName)} • Для: ${escapeHtml(esc.baseSubclass)} • Джерело: ${escapeHtml(esc.source)}</div>
            <div>${escapeHtml(esc.desc)}</div>
          </div>
        </div>
      `).join("")}

      ${sheet.earnedClassFeatures.map(cf => `
        <div class="card-entry">
          <div class="card-svg">${SVG ? SVG.getUniqueSvg("class", `${cf.classId}-${cf.edition}-${cf.lvl}`, { edition: cf.edition, icon: cf.classId, size: 28 }) : ""}</div>
          <div class="card-body">
            <div class="card-title">${escapeHtml(cf.name)}</div>
            <div class="card-meta">${escapeHtml(cf.className)} • Рівень класу ${cf.lvl}</div>
            <div>${escapeHtml(cf.desc)}</div>
          </div>
        </div>
      `).join("")}

      ${sheet.earnedEpicFeatures.map(ef => `
        <div class="card-entry epic-card">
          <div class="card-svg">${SVG ? SVG.getUniqueSvg("epic_feat_cls", `${ef.classId}-${ef.lvl}-${ef.name}`, { rarity: "epic", icon: ef.classId, size: 28 }) : ""}</div>
          <div class="card-body">
            <div class="card-title">[${ef.lvl} р.] ${escapeHtml(ef.name)}</div>
            <div class="card-meta">${escapeHtml(ef.className)}</div>
            <div>${escapeHtml(ef.desc)}</div>
          </div>
        </div>
      `).join("")}
    </div>

    <!-- СТОРІНКА 3: ПОВНИЙ ГРИМУАР ЗАКЛИНАНЬ (0–9 КОЛА ТА ЕПІЧНА МАГІЯ I–III РАНГУ) -->
    ${knownSpellObjs.length ? `
      <div class="page-break">
        ${epicCornersHtml}
        <h1 class="page-title">Гримуар заклинань (${knownSpellObjs.length}) • Save DC ${sheet.spellSaveDc} • Атака ${fmtMod(sheet.spellAttackBonus)}</h1>
        ${dividerBlock}
        <div class="box">
          <strong>ECL:</strong> ${sheet.ecl} •
          <strong>Комірки (1–9):</strong> ${sheet.spellSlots.map((n, i) => n ? `[${i + 1}р: ${n}]` : "").filter(Boolean).join(" ") || "Немає"}
          ${sheet.epicSpellSlots.some(Boolean) ? ` • <strong>Епічні слоти:</strong> [I:${sheet.epicSpellSlots[0]} II:${sheet.epicSpellSlots[1]} III:${sheet.epicSpellSlots[2]}]` : ""}
          ${sheet.pactSlots.slots ? ` • <strong>Магія договору (КВ):</strong> ${sheet.pactSlots.slots} × ${sheet.pactSlots.level}-го рівня` : ""}
        </div>
        ${knownSpellObjs.map(sp => `
          <div class="card-entry ${sp.level >= 10 ? "epic-card" : ""}">
            <div class="card-svg">${SVG ? SVG.getUniqueSvg("spell", sp.id, { school: sp.school, rarity: sp.level >= 10 ? "epic" : "gold", icon: sp.school, size: 28 }) : ""}</div>
            <div class="card-body">
              <div class="card-title">${escapeHtml(sp.name)} — ${spellTierLabel(sp.level)}</div>
              <div class="card-meta">
                Школа: ${escapeHtml(sp.school)} • Час: ${escapeHtml(sp.castingTime)} • Дистанція: ${escapeHtml(sp.range)}
                ${sp.duration ? ` • Тривалість: ${escapeHtml(sp.duration)}` : ""}
                ${sp.components ? ` • Компоненти: ${escapeHtml(sp.components)}` : ""}
                ${sp.concentration ? " • [КОНЦЕНТРАЦІЯ]" : ""}${sp.ritual ? " • [РИТУАЛ]" : ""} • Редакції: ${escapeHtml(sp.editions)}
              </div>
              <div>${escapeHtml(sp.summary)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}

    <!-- СТОРІНКА 4: ПОВНИЙ ОПИС ПРЕДМЕТІВ, РЕЛІКВІЙ ТА ФАНТАСТИЧНИХ МАШИН -->
    ${sheet.invEntries.length ? `
      <div class="page-break">
        ${epicCornersHtml}
        <h1 class="page-title">Інвентар, Зброя, Обладунки, Магічні предмети та Реліквії (${sheet.invEntries.length})</h1>
        ${dividerBlock}
        <div class="box">
          <strong>Золото:</strong> ${sheet.currentGoldGp} зм • <strong>Налаштування (Attunement):</strong> ${sheet.attunedCount}/${sheet.maxAttunement}
        </div>
        ${sheet.invEntries.map(e => {
          const d = e.data;
          const metaParts = [
            e.equipped ? "Одягнено/Екіпіровано" : "У рюкзаку",
            d.attunement ? (e.attuned ? "Налаштований ✓" : "Потребує Налаштування") : "Без налаштування",
            d.rarity ? (RARITY_UA[d.rarity] || d.rarity) : "Звичайний",
            d.cat || d.slot || "",
            d.costGp ? `${d.costGp} зм` : "",
            d.weight ? `${d.weight} фнт` : ""
          ].filter(Boolean);
          const extraText = d.desc
            || (d.damage ? `Шкода: ${d.damage} ${d.dmgType}. Властивості: ${(d.props || []).join(", ") || "немає"}. Збройова майстерність [2024]: ${DATA.WEAPON_MASTERIES[d.mastery] || d.mastery}. Збройова дія [BG3]: ${d.weaponAction}.` : "")
            || (d.acBase ? `Базовий КБ: ${d.acBase}${d.dexCap === 0 ? " (без СПР)" : d.dexCap === 2 ? " + СПР (макс +2)" : " + СПР"}.${d.strReq ? ` Вимога СИЛ: ${d.strReq}.` : ""}${d.stealthDisadv ? " Перешкода на Скритність." : ""}` : "");
          return `
            <div class="card-entry ${d.isRelic || d.rarity === "artifact" ? "epic-card" : ""}">
              <div class="card-svg">${SVG ? SVG.getUniqueSvg(e.itemType, d.id, { rarity: d.rarity || "common", icon: d.icon, size: 28 }) : ""}</div>
              <div class="card-body">
                <div class="card-title">${escapeHtml(d.name)}</div>
                <div class="card-meta">${escapeHtml(metaParts.join(" • "))}</div>
                <div>${escapeHtml(extraText)}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : ""}

    <!-- СТОРІНКА 5: СТАТБЛОКИ ТА ЛИСТИ ВИКЛИКАНИХ СТВОРІНЬ, КОНСТРУКТІВ І ТИТАНІВ -->
    ${sheet.summons.length ? `
      <div class="page-break">
        ${epicCornersHtml}
        <h1 class="page-title">Викликані створіння, Конструкти, Титани та Форми (${sheet.summons.length})</h1>
        ${dividerBlock}
        ${sheet.summons.map(sm => `
          <div class="summon-card">
            <div class="summon-hdr">
              <div class="card-svg" style="width:42px;height:42px;">${SVG ? SVG.getUniqueSvg("summon", sm.id, { icon: sm.icon, size: 42 }) : ""}</div>
              <div>
                <div class="card-title" style="font-size:10.5pt;">${escapeHtml(sm.name)}</div>
                <div class="card-meta">${escapeHtml(sm.type)} • Джерело: ${escapeHtml(sm.source)}</div>
              </div>
            </div>
            <div style="font-size:8.6pt;margin-bottom:4px;">
              <strong>КБ:</strong> ${escapeHtml(sm.ac)} • <strong>ХП:</strong> ${escapeHtml(sm.hp)} • <strong>Швидкість:</strong> ${escapeHtml(sm.speed)}<br/>
              <strong>Чуття / Захисти:</strong> ${escapeHtml(sm.senses)}
            </div>
            <div class="summon-stats">
              <div><strong>СИЛ</strong><br/>${sm.stats.str} (${fmtMod(mod(sm.stats.str))})</div>
              <div><strong>СПР</strong><br/>${sm.stats.dex} (${fmtMod(mod(sm.stats.dex))})</div>
              <div><strong>СТА</strong><br/>${sm.stats.con} (${fmtMod(mod(sm.stats.con))})</div>
              <div><strong>ІНТ</strong><br/>${sm.stats.int} (${fmtMod(mod(sm.stats.int))})</div>
              <div><strong>МУД</strong><br/>${sm.stats.wis} (${fmtMod(mod(sm.stats.wis))})</div>
              <div><strong>ХАР</strong><br/>${sm.stats.cha} (${fmtMod(mod(sm.stats.cha))})</div>
            </div>
            <div style="font-size:8.4pt;">
              ${sm.traits.map(t => `<div>• ${escapeHtml(t)}</div>`).join("")}
              <div style="margin-top:3px;"><strong>Дії:</strong></div>
              ${sm.actions.map(a => `<div>⚔ ${escapeHtml(a)}</div>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}
  </div>
</body>
</html>`;
  }

  // UI-інтеграція Конструктора на сайті (1–30 рівні)
  function initBuilderUI() {
    const mount = document.getElementById("character-builder-root");
    if (!mount) return;

    const { DATA, RACES_BG, ITEMS, EPIC, SVG } = getEnv();
    const ALL_FEATS = getAllFeats();
    const ALL_MAGIC = getAllMagicItems();
    let state;
    try {
      const saved = localStorage.getItem("trinity_char_v3");
      state = saved ? Object.assign(createDefaultState(), JSON.parse(saved)) : createDefaultState();
    } catch {
      state = createDefaultState();
    }

    let activeTab = "identity";
    let equipFilter = "all";
    let equipSearch = "";
    let spellFilterLvl = "all";
    let spellSearch = "";

    function saveState() {
      try {
        localStorage.setItem("trinity_char_v3", JSON.stringify(state));
      } catch {
        // ігноруємо квоту storage
      }
    }

    function syncTargetLevels(newTarget) {
      const target = Math.max(1, Math.min(30, Number(newTarget) || 1));
      state.targetStartLevel = target;
      const countBase = {};
      state.levels.forEach(l => {
        if (l.edition !== "epic") countBase[l.classId] = (countBase[l.classId] || 0) + 1;
      });
      const dominantBase = Object.entries(countBase).sort((a, b) => b[1] - a[1])[0]?.[0] || (state.levels[0]?.classId) || "fighter";

      while (state.levels.length < target) {
        const nextNum = state.levels.length + 1;
        const last = state.levels[state.levels.length - 1] || { classId: dominantBase, edition: "r2024" };
        const useEpic = nextNum >= 21;
        state.levels.push({
          classId: useEpic ? dominantBase : last.classId,
          edition: useEpic ? "epic" : (last.edition === "epic" ? "r2024" : last.edition),
          hpMode: state.hpGlobalMode,
          hpRoll: 6,
          subclass: "",
          asiChoice: null,
          fightingStyle: "",
          epicFeatChoice: null,
          epicSaveProf: "",
          epicTargetSubclass: ""
        });
      }
      while (state.levels.length > target) {
        state.levels.pop();
      }
    }

    function render() {
      saveState();
      const sheet = computeCharacterSheet(state);
      const firstCls = sheet.levelBreakdown[0].cls;
      const firstEd = sheet.levelBreakdown[0].edition;

      const tabsHtml = [
        { id: "identity", label: "1. Походження і Стати" },
        { id: "levels", label: `2. Прокачка (${sheet.totalLevel}/30)` },
        { id: "equipment", label: `3. Спорядження й Реліквії (${sheet.invEntries.length})` },
        { id: "spells", label: `4. Книга заклинань (${state.spellsKnown.length})` },
        { id: "sheet", label: `5. ${sheet.isEpic ? "Епічний Аркуш" : "Аркуш"} PDF${sheet.summons.length ? ` (+${sheet.summons.length} створ.)` : ""}` }
      ].map(t => `<button class="tab-btn ${activeTab === t.id ? "active" : ""}" data-btab="${t.id}" type="button">${t.label}</button>`).join("");

      const summaryBar = `
        <div class="builder-summary-bar">
          <div class="builder-crest-mini">${SVG.getCharacterCrestSvg(sheet.race.id, sheet.dominantClassId || firstCls.id, sheet.isEpic ? "epic" : firstEd, sheet.isEpic)}</div>
          <div class="builder-summary-info">
            <div class="builder-summary-name">
              ${escapeHtml(state.name)}
              <span class="ed-pill ${sheet.isEpic ? "ed-epic" : "ed-bg3"}">Рівень ${sheet.totalLevel}${sheet.isEpic ? " ★ ЕПІК" : ""}</span>
            </div>
            <div class="builder-summary-meta">
              ХП: <strong>${sheet.maxHp}</strong> • КБ: <strong>${sheet.ac}</strong> • Ініціатива: <strong>${fmtMod(sheet.initiative)}</strong> • Швидкість: <strong>${sheet.speed} фт</strong> • БМ: <strong>+${sheet.pb}</strong> • Золото: <strong>${sheet.currentGoldGp} зм</strong>
            </div>
          </div>
          <div class="builder-top-actions">
            <button id="b-export-pdf" class="btn btn-primary" type="button">Експорт у PDF</button>
            <button id="b-export-json" class="btn btn-ghost" type="button">Експорт JSON</button>
            <label class="btn btn-ghost" style="cursor:pointer;">Імпорт JSON<input id="b-import-json" type="file" accept=".json,application/json" style="display:none;" /></label>
            <button id="b-reset" class="btn btn-ghost" type="button">Скинути</button>
          </div>
        </div>
      `;

      let bodyHtml = "";
      if (activeTab === "identity") bodyHtml = renderIdentityTab(sheet);
      else if (activeTab === "levels") bodyHtml = renderLevelsTab(sheet);
      else if (activeTab === "equipment") bodyHtml = renderEquipmentTab(sheet);
      else if (activeTab === "spells") bodyHtml = renderSpellsTab(sheet);
      else bodyHtml = renderSheetPreviewTab(sheet);

      mount.innerHTML = `
        <div class="builder-shell">
          ${summaryBar}
          <div class="toolbar" style="margin-bottom:1rem;">
            <div class="filter-tabs">${tabsHtml}</div>
            <div class="preset-row" style="margin:0;">
              <button class="preset-btn" data-bpreset="lv1" type="button">1 р.</button>
              <button class="preset-btn" data-bpreset="lv10" type="button">10 р. (Соркадін)</button>
              <button class="preset-btn" data-bpreset="lv20" type="button">20 р. (Трійця)</button>
              <button class="preset-btn" data-bpreset="lv30" type="button">30 р. ★ Архімаг (Epic)</button>
            </div>
          </div>
          ${sheet.identityWarnings.length ? `<div class="alert-list" style="margin-bottom:1rem;">${sheet.identityWarnings.map(w => `<div class="alert-item alert-conflict">${escapeHtml(w)}</div>`).join("")}</div>` : ""}
          ${bodyHtml}
        </div>
      `;

      bindEvents(sheet);
    }

    function renderIdentityTab(sheet) {
      const originFeats = ALL_FEATS.filter(f => f.category === "origin");
      const pointBuyLeft = 27 - DATA.STATS_LIST.reduce((sum, s) => sum + (POINT_BUY_COSTS[state.baseStats[s.id]] ?? 99), 0);

      return `
        <div class="builder-2col">
          <div class="calc-panel">
            <h3>Паспорт персонажа та Старт з вищого рівня (1–30)</h3>
            <div class="b-field-grid">
              <label>Ім'я персонажа
                <input id="b-name" class="search-input" style="min-width:0;width:100%;" value="${escapeHtml(state.name)}" />
              </label>
              <label>Епічний Титул / Легенда (для 21+ р.)
                <input id="b-epic-title" class="search-input" style="min-width:0;width:100%;" placeholder="Напр. Покоритель Світанку" value="${escapeHtml(state.epicTitle || "")}" />
              </label>
              <label>Світогляд (Alignment)
                <input id="b-alignment" class="search-input" style="min-width:0;width:100%;" value="${escapeHtml(state.alignment)}" />
              </label>
              <label>Цільовий стартовий рівень (1–30)
                <div class="b-inline-ctrl">
                  <input id="b-target-lvl" class="calc-num" type="number" min="1" max="30" value="${sheet.totalLevel}" style="width:74px;" />
                  <button id="b-apply-target-lvl" class="btn btn-ghost" type="button">Застосувати</button>
                </div>
              </label>
              <label>Таблиця стартового багатства (1–30)
                <select id="b-tier-rule" class="calc-select" style="width:100%;">
                  ${Object.values(DATA.STARTING_TIERS).map(t => `<option value="${t.id}" ${state.tierRuleId === t.id ? "selected" : ""}>${escapeHtml(t.name)}</option>`).join("")}
                </select>
              </label>
              <label>Формула ХП за рівень (2+)
                <select id="b-hp-global" class="calc-select" style="width:100%;">
                  <option value="avg" ${state.hpGlobalMode === "avg" ? "selected" : ""}>Формула середнього (HitDie/2 + 1)</option>
                  <option value="roll" ${state.hpGlobalMode === "roll" ? "selected" : ""}>Кидок кубика (індивідуально)</option>
                </select>
              </label>
              <label>Золото вищого рівня (${sheet.tier.label})
                <div class="b-inline-ctrl">
                  <select id="b-gold-mode" class="calc-select" style="flex:1;min-width:0;">
                    <option value="avg" ${state.goldMode === "avg" ? "selected" : ""}>Середнє (+${sheet.tier.avgBonus} зм)</option>
                    <option value="roll" ${state.goldMode === "roll" ? "selected" : ""}>Кидок (${sheet.tier.diceCount}d10×${sheet.tier.diceMult})</option>
                  </select>
                  <button id="b-roll-gold" class="preset-btn" type="button">Кинути</button>
                </div>
              </label>
              <label>Кубик Ініціативи
                <select id="b-init-mode" class="calc-select" style="width:100%;">
                  <option value="d20" ${state.initMode === "d20" ? "selected" : ""}>d20 + модифікатори (5e Стандарт)</option>
                  <option value="d4" ${state.initMode === "d4" ? "selected" : ""}>d4 + модифікатори (BG3 Турбо)</option>
                </select>
              </label>
              <label>Глобальна тема PDF-листа (4 стилі)
                <select id="b-sheet-theme" class="calc-select" style="width:100%;">
                  ${Object.values(SHEET_THEMES).map(t => `<option value="${t.id}" ${(state.sheetTheme || "obsidian_gold") === t.id ? "selected" : ""}>${escapeHtml(t.name)}</option>`).join("")}
                </select>
              </label>
              <label>Класовий стиль листа (змішується з темою)
                <select id="b-class-style" class="calc-select" style="width:100%;">
                  <option value="auto" ${(state.classStyleId || "auto") === "auto" ? "selected" : ""}>Авто (${sheet.classStyle ? escapeHtml(sheet.classStyle.name.split("(")[0].trim()) : "Основний клас"})</option>
                  ${EPIC ? Object.values(EPIC.CLASS_SHEET_STYLES).map(cs => `<option value="${cs.id}" ${state.classStyleId === cs.id ? "selected" : ""}>${escapeHtml(cs.name)}</option>`).join("") : ""}
                </select>
              </label>
              <label style="grid-column:span 2;">Нотатки персонажа
                <input id="b-notes" class="search-input" style="min-width:0;width:100%;" value="${escapeHtml(state.notes || "")}" />
              </label>
            </div>

            <div class="verdict-box" style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;">
              <strong style="margin-right:0.25rem;">Бюджет стартових магічних предметів (рів. ${sheet.totalLevel}):</strong>
              ${Object.entries(sheet.magicBudget).map(([r, cnt]) => `<span class="meta-pill">${RARITY_UA[r]}: <strong>${sheet.usedFromTier[r] || 0}/${cnt}</strong></span>`).join("") || "<span>Немає безкоштовних магічних предметів (1-й рівень)</span>"}
            </div>

            <h3 style="margin-top:1.15rem;">Раса / Вид та Передісторія</h3>
            <div class="b-select-preview">
              <div class="b-svg-slot">${SVG.getUniqueSvg("race", sheet.race.id, { icon: sheet.race.icon, rarity: sheet.race.isEpicRace ? "epic" : "gold", size: 52 })}</div>
              <div style="flex:1;">
                <select id="b-race" class="calc-select" style="width:100%;">
                  ${RACES_BG.RACES.map(r => `<option value="${r.id}" ${r.id === state.raceId ? "selected" : ""}>${escapeHtml(r.name)} [${escapeHtml(r.edition)}]</option>`).join("")}
                </select>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.35rem;">${sheet.race.traits.map(t => escapeHtml(t)).join(" • ")}</div>
              </div>
            </div>

            <div class="b-select-preview" style="margin-top:0.75rem;">
              <div class="b-svg-slot">${SVG.getUniqueSvg("bg", sheet.bg.id, { icon: sheet.bg.icon, size: 52 })}</div>
              <div style="flex:1;">
                <select id="b-bg" class="calc-select" style="width:100%;">
                  ${RACES_BG.BACKGROUNDS.map(b => `<option value="${b.id}" ${b.id === state.backgroundId ? "selected" : ""}>${escapeHtml(b.name)} [${escapeHtml(b.edition)}]</option>`).join("")}
                </select>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.35rem;">${escapeHtml(sheet.bg.summary)}</div>
              </div>
            </div>

            <div class="b-field-grid" style="margin-top:0.75rem;">
              <label>Риса походження (Origin Feat [2024])
                <select id="b-origin-feat" class="calc-select" style="width:100%;">
                  ${originFeats.map(f => `<option value="${f.id}" ${f.id === state.originFeatId ? "selected" : ""}>${escapeHtml(f.name)}</option>`).join("")}
                </select>
              </label>
              ${sheet.race.extraOriginFeat ? `
                <label>Бонусна риса Людини [2024]
                  <select id="b-human-feat" class="calc-select" style="width:100%;">
                    <option value="">— Оберіть рису —</option>
                    ${originFeats.map(f => `<option value="${f.id}" ${f.id === state.extraHumanFeatId ? "selected" : ""}>${escapeHtml(f.name)}</option>`).join("")}
                  </select>
                </label>
              ` : ""}
            </div>
          </div>

          <div class="calc-panel">
            <h3>Характеристики (База + ІРП/Епік до 30 + Артефакти)</h3>
            <div class="preset-row">
              <button class="preset-btn" id="b-stat-std" type="button">Стандарт (15,14,13,12,10,8)</button>
              <button class="preset-btn" id="b-stat-roll" type="button">Кинути 4d6 (відкид. мін.)</button>
              <span style="font-size:0.82rem;color:var(--gold-bright);">Point Buy залишок: ${pointBuyLeft}/27</span>
            </div>

            <div class="b-stats-table">
              ${DATA.STATS_LIST.map(st => {
                const sb = sheet.statBreakdown[st.id];
                return `
                  <div class="b-stat-card-ui">
                    <div class="b-stat-row">
                      <strong>${st.short}</strong>
                      <input class="calc-num b-base-stat" data-stat="${st.id}" type="number" min="3" max="20" value="${state.baseStats[st.id]}" />
                      <span style="font-size:0.82rem;color:var(--text-muted);">Фінал: <strong style="color:var(--gold-bright);">${sheet.stats[st.id]}</strong> (${fmtMod(sheet.mods[st.id])})</span>
                    </div>
                    <div class="b-stat-sources">${sb.sources.length ? escapeHtml(sb.sources.join(" • ")) : "Без додаткових модифікаторів"}</div>
                  </div>
                `;
              }).join("")}
            </div>

            <div class="b-field-grid" style="margin-top:0.85rem;">
              <label>Схема походження
                <select id="b-asi-mode" class="calc-select" style="width:100%;">
                  <option value="2_1" ${state.originAsiMode === "2_1" ? "selected" : ""}>+2 та +1</option>
                  <option value="1_1_1" ${state.originAsiMode === "1_1_1" ? "selected" : ""}>+1, +1 та +1</option>
                </select>
              </label>
              <label>${state.originAsiMode === "1_1_1" ? "+1 (перший)" : "+2 бонус"}
                <select id="b-asi-p2" class="calc-select" style="width:100%;">
                  ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${s.id === state.originAsiPlus2 ? "selected" : ""}>${s.short}</option>`).join("")}
                </select>
              </label>
              <label>+1 (другий)
                <select id="b-asi-p1a" class="calc-select" style="width:100%;">
                  ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${s.id === state.originAsiPlus1A ? "selected" : ""}>${s.short}</option>`).join("")}
                </select>
              </label>
              ${state.originAsiMode === "1_1_1" ? `
                <label>+1 (третій)
                  <select id="b-asi-p1b" class="calc-select" style="width:100%;">
                    ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${s.id === state.originAsiPlus1B ? "selected" : ""}>${s.short}</option>`).join("")}
                  </select>
                </label>
              ` : ""}
            </div>

            <h3 style="margin-top:1.1rem;">Володіння навичками та Експертність</h3>
            <div class="b-skills-grid">
              ${sheet.skills.map(sk => {
                const locked = (sheet.race.fixedSkills || []).includes(sk.id) || (sheet.bg.skills || []).includes(sk.id);
                return `
                  <label class="b-skill-chip ${sk.prof ? "is-prof" : ""}">
                    <input type="checkbox" class="b-skill-chk" data-sk="${sk.id}" ${sk.prof ? "checked" : ""} ${locked ? "disabled" : ""} />
                    <span>${escapeHtml(sk.name)} (${fmtMod(sk.bonus)})</span>
                    ${sk.prof ? `<button type="button" class="b-exp-btn ${sk.exp ? "active" : ""}" data-exp="${sk.id}" title="Експертність (×2 БМ)">×2</button>` : ""}
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    function renderLevelsTab(sheet) {
      const generalAndBoons = ALL_FEATS.filter(f => f.category === "general" || (f.category === "epic_boon" && sheet.totalLevel >= 19) || f.category === "origin");
      const epicFeatsList = ALL_FEATS.filter(f => f.category === "epic_feat" || f.category === "epic_boon");

      return `
        <div class="calc-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h3 style="margin:0;">Прогресія 1 → 30 рівень (2014 × 2024 × BG3 × Epic Legacy)</h3>
              <span style="font-size:0.84rem;color:var(--text-muted);">На рівнях 1–20 обирайте базові класи без вимог; на 21–30 — будь-який з 13 Епічних престиж-класів або подальше мультикласування.</span>
            </div>
            <div style="display:flex;gap:0.5rem;">
              <button id="b-add-level" class="btn btn-primary" type="button" ${sheet.totalLevel >= 30 ? "disabled" : ""}>+ Підвищити рівень</button>
              <button id="b-all-avg-hp" class="btn btn-ghost" type="button">Усі ХП = Середнє</button>
            </div>
          </div>

          <div class="b-levels-list">
            ${sheet.levelBreakdown.map((lb, idx) => {
              const subs = !lb.isEpicStep ? (lb.cls.subclasses[lb.edition] || []) : [];
              const asi = lb.asiChoice || { type: "asi", stat1: "str", stat2: "str", featId: "alert_2014", featStat: "str" };
              const ef = lb.epicFeatChoice || { type: "feat", featId: "epic_mystic_sage", featStat: "int", stat1: "str", stat2: "str" };
              const candidateBaseSubs = sheet.levelBreakdown.filter(x => !x.isEpicStep && x.cls.id === lb.cls.id && x.subclass).map(x => x.subclass);
              const epicSubsPool = [...new Set([...candidateBaseSubs, ...lb.cls.subclasses.r2014, ...lb.cls.subclasses.r2024, ...lb.cls.subclasses.bg3])];
              return `
                <div class="b-level-card ${lb.isEpicStep ? "is-epic-lvl" : ""}">
                  <div class="b-level-main">
                    <span class="b-lvl-num">Рів. ${lb.charLevel}</span>
                    <span class="b-lvl-svg">${SVG.getUniqueSvg(lb.isEpicStep ? "epic_cls" : "class", `${lb.cls.id}-${lb.edition}`, { rarity: lb.isEpicStep ? "epic" : undefined, edition: lb.edition, icon: lb.cls.id, size: 32 })}</span>
                    <select class="calc-select b-lvl-class" data-idx="${idx}">
                      ${DATA.classes.map(c => {
                        const ec = EPIC && EPIC.EPIC_CLASSES[c.id];
                        const label = lb.isEpicStep && ec ? `${ec.name} (${c.name.split("(")[0].trim()})` : c.name;
                        return `<option value="${c.id}" ${c.id === lb.cls.id ? "selected" : ""}>${escapeHtml(label)}</option>`;
                      }).join("")}
                    </select>
                    <select class="calc-select b-lvl-ed" data-idx="${idx}">
                      <option value="r2014" ${lb.edition === "r2014" ? "selected" : ""}>D&amp;D 2014</option>
                      <option value="r2024" ${lb.edition === "r2024" ? "selected" : ""}>D&amp;D 2024</option>
                      <option value="bg3" ${lb.edition === "bg3" ? "selected" : ""} ${lb.cls.id === "artificer" ? "disabled" : ""}>BG3 (Patch 8)</option>
                      <option value="epic" ${lb.edition === "epic" ? "selected" : ""}>Epic Legacy (21–30)</option>
                    </select>
                    <span class="ed-pill ed-${lb.edition === "epic" ? "epic" : lb.edition === "bg3" ? "bg3" : lb.edition === "r2024" ? "2024" : "2014"}">${lb.isEpicStep ? `Епік ${lb.classLvl}` : `Клас ${lb.classLvl}`}</span>

                    <div class="b-hp-ctrl">
                      ${idx === 0 ? `<span class="meta-pill">ХП: Макс (${lb.hitDie})</span>` : `
                        <select class="calc-select b-lvl-hpmode" data-idx="${idx}">
                          <option value="avg" ${lb.hpMode === "avg" ? "selected" : ""}>Середнє (${Math.floor(lb.hitDie / 2) + 1})</option>
                          <option value="roll" ${lb.hpMode === "roll" ? "selected" : ""}>Кидок (1d${lb.hitDie})</option>
                        </select>
                        ${lb.hpMode === "roll" ? `
                          <input class="calc-num b-lvl-hproll" data-idx="${idx}" type="number" min="1" max="${lb.hitDie}" value="${lb.hpRoll}" style="width:58px;" />
                          <button class="preset-btn b-roll-hp-btn" data-idx="${idx}" type="button">🎲</button>
                        ` : ""}
                      `}
                    </div>

                    ${sheet.totalLevel > 1 ? `<button class="remove-btn b-del-lvl" data-idx="${idx}" type="button">×</button>` : ""}
                  </div>

                  ${(lb.hasSubclassUnlock || lb.hasAsi || lb.hasFs || lb.hasEpicSaveChoice || lb.hasEpicFeat || lb.hasEpicSubclass) ? `
                    <div class="b-level-extras">
                      ${lb.hasSubclassUnlock && subs.length ? `
                        <label>Підклас (${escapeHtml(lb.cls.name)} ${EDITION_TAG[lb.edition]})
                          <select class="calc-select b-lvl-sub" data-idx="${idx}">
                            <option value="">— Оберіть підклас —</option>
                            ${subs.map(s => `<option value="${escapeHtml(s)}" ${lb.subclass === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
                          </select>
                        </label>
                      ` : ""}
                      ${lb.hasFs ? `
                        <label>Бойовий стиль (Fighting Style)
                          <select class="calc-select b-lvl-fs" data-idx="${idx}">
                            <option value="">— Оберіть стиль —</option>
                            ${DATA.FIGHTING_STYLES.map(fs => `<option value="${fs.id}" ${lb.fightingStyle === fs.id ? "selected" : ""}>${escapeHtml(fs.name)}</option>`).join("")}
                          </select>
                        </label>
                      ` : ""}
                      ${lb.hasEpicSaveChoice ? `
                        <label>Дод. Рятівний кидок (Епік 1 р.)
                          <select class="calc-select b-lvl-esave" data-idx="${idx}">
                            <option value="">— Оберіть сейв —</option>
                            ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${lb.epicSaveProf === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`).join("")}
                          </select>
                        </label>
                      ` : ""}
                      ${lb.hasEpicSubclass ? `
                        <label>Підклас для Епічного посилення (26 р.)
                          <select class="calc-select b-lvl-esub" data-idx="${idx}">
                            <option value="">Авто (${escapeHtml(candidateBaseSubs[0] || "Базовий")})</option>
                            ${epicSubsPool.map(s => `<option value="${escapeHtml(s)}" ${lb.epicTargetSubclass === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
                          </select>
                        </label>
                      ` : ""}
                      ${lb.hasAsi ? `
                        <div class="b-asi-picker">
                          <label>${lb.isEpicStep ? "Епічне ІРП (ліміт 30)" : `ASI або Риса (Рів. ${lb.classLvl})`}
                            ${lb.isEpicStep ? `
                              <span class="meta-pill">+2 Характеристики (до 30)</span>
                            ` : `
                              <select class="calc-select b-lvl-asitype" data-idx="${idx}">
                                <option value="asi" ${asi.type === "asi" ? "selected" : ""}>+2 Характеристики (ASI)</option>
                                <option value="feat" ${asi.type === "feat" ? "selected" : ""}>Риса (Feat) / Epic Boon</option>
                              </select>
                            `}
                          </label>
                          ${(lb.isEpicStep || asi.type === "asi") ? `
                            <select class="calc-select b-lvl-asistat1" data-idx="${idx}">
                              ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${asi.stat1 === s.id ? "selected" : ""}>+1 ${s.short}</option>`).join("")}
                            </select>
                            <select class="calc-select b-lvl-asistat2" data-idx="${idx}">
                              ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${asi.stat2 === s.id ? "selected" : ""}>+1 ${s.short}</option>`).join("")}
                            </select>
                          ` : `
                            <select class="calc-select b-lvl-featid" data-idx="${idx}">
                              ${generalAndBoons.map(f => `<option value="${f.id}" ${asi.featId === f.id ? "selected" : ""}>${escapeHtml(f.name)}</option>`).join("")}
                            </select>
                            ${(() => {
                              const fObj = ALL_FEATS.find(x => x.id === asi.featId);
                              if (fObj && fObj.statChoices && fObj.statChoices.length > 1) {
                                return `<select class="calc-select b-lvl-featstat" data-idx="${idx}">
                                  ${fObj.statChoices.map(st => `<option value="${st}" ${asi.featStat === st ? "selected" : ""}>+1 ${st.toUpperCase()}</option>`).join("")}
                                </select>`;
                              }
                              return "";
                            })()}
                          `}
                        </div>
                      ` : ""}
                      ${lb.hasEpicFeat ? `
                        <div class="b-asi-picker">
                          <label>Епічна Риса (Epic Feat, ліміт 30)
                            <select class="calc-select b-lvl-eftype" data-idx="${idx}">
                              <option value="feat" ${ef.type === "feat" ? "selected" : ""}>Епічна риса (Epic Feat)</option>
                              <option value="asi4" ${ef.type === "asi4" ? "selected" : ""}>Відмова -> +4 Характеристики (до 30)</option>
                            </select>
                          </label>
                          ${ef.type === "asi4" ? `
                            <select class="calc-select b-lvl-efstat1" data-idx="${idx}">
                              ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${ef.stat1 === s.id ? "selected" : ""}>+2 ${s.short}</option>`).join("")}
                            </select>
                            <select class="calc-select b-lvl-efstat2" data-idx="${idx}">
                              ${DATA.STATS_LIST.map(s => `<option value="${s.id}" ${ef.stat2 === s.id ? "selected" : ""}>+2 ${s.short}</option>`).join("")}
                            </select>
                          ` : `
                            <select class="calc-select b-lvl-efid" data-idx="${idx}">
                              ${epicFeatsList.map(f => `<option value="${f.id}" ${ef.featId === f.id ? "selected" : ""}>${escapeHtml(f.name)}</option>`).join("")}
                            </select>
                            ${(() => {
                              const fObj = ALL_FEATS.find(x => x.id === ef.featId);
                              if (fObj && fObj.statChoices && fObj.statChoices.length > 1) {
                                return `<select class="calc-select b-lvl-effeatstat" data-idx="${idx}">
                                  ${fObj.statChoices.map(st => `<option value="${st}" ${ef.featStat === st ? "selected" : ""}>+${fObj.statBonusAmount || 1} ${st.toUpperCase()}</option>`).join("")}
                                </select>`;
                              }
                              return "";
                            })()}
                          `}
                        </div>
                      ` : ""}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    function renderEquipmentTab(sheet) {
      const q = equipSearch.trim().toLowerCase();
      const catalog = [
        ...ITEMS.WEAPONS.map(x => ({ ...x, itemType: "weapon", rarity: "common" })),
        ...ITEMS.ARMORS.map(x => ({ ...x, itemType: "armor", rarity: "common" })),
        ...ITEMS.GEAR_AND_POTIONS.map(x => ({ ...x, itemType: "gear" })),
        ...ALL_MAGIC.map(x => ({ ...x, itemType: "magic", cat: RARITY_UA[x.rarity] || "Магія" }))
      ].filter(item => {
        if (equipFilter === "relic" && !item.isRelic) return false;
        else if (equipFilter !== "all" && equipFilter !== "relic" && item.itemType !== equipFilter && item.rarity !== equipFilter) return false;
        if (!q) return true;
        return item.name.toLowerCase().includes(q) || (item.desc || "").toLowerCase().includes(q) || (item.cat || "").toLowerCase().includes(q);
      });

      return `
        <div class="builder-2col">
          <div class="calc-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              <h3 style="margin:0;">Інвентар • ${sheet.currentGoldGp} зм • Налашт.: ${sheet.attunedCount}/${sheet.maxAttunement}</h3>
              <button id="b-add-starter-gear" class="preset-btn" type="button">+ Стартове спорядж. класу</button>
            </div>
            <div class="verdict-box" style="margin-bottom:0.75rem;display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;">
              <strong style="margin-right:0.25rem;">Стартовий ліміт (${sheet.tier.label}):</strong>
              ${Object.entries(sheet.magicBudget).map(([r, cnt]) => {
                const used = sheet.usedFromTier[r] || 0;
                return `<span class="meta-pill">${RARITY_UA[r]}: <strong>${used}/${cnt}</strong></span>`;
              }).join("") || "<span>Рівень 1 — лише звичайне спорядження або купівля.</span>"}
            </div>
            <div class="b-inv-list">
              ${sheet.invEntries.map(e => `
                <div class="b-inv-row">
                  <div class="b-inv-left">
                    <span class="b-lvl-svg">${SVG.getUniqueSvg(e.itemType, e.data.id, { rarity: e.data.rarity || "common", icon: e.data.icon, size: 34 })}</span>
                    <div>
                      <strong>${escapeHtml(e.data.name)}</strong>
                      <div style="font-size:0.77rem;color:var(--text-muted);">
                        ${e.fromTier ? "Стартовий слот" : (e.data.costGp ? `${e.data.costGp} зм` : "Лут / Реліквія")}
                        ${e.data.attunement ? " • Налаштування" : ""}
                      </div>
                    </div>
                  </div>
                  <div class="b-inv-actions">
                    <button class="tab-btn b-toggle-eq ${e.equipped ? "active" : ""}" data-uid="${escapeHtml(e.uid)}" type="button">${e.equipped ? "Одягнено" : "Одягти"}</button>
                    ${e.data.attunement ? `<button class="tab-btn b-toggle-att ${e.attuned ? "active" : ""}" data-uid="${escapeHtml(e.uid)}" type="button">${e.attuned ? "Налашт." : "Налашт.?"}</button>` : ""}
                    <button class="remove-btn b-remove-inv" data-uid="${escapeHtml(e.uid)}" type="button">×</button>
                  </div>
                </div>
              `).join("") || `<div style="color:var(--text-dim);">Інвентар порожній.</div>`}
            </div>
          </div>

          <div class="calc-panel">
            <h3>Арсенал, Магічні предмети та Реліквії (${catalog.length})</h3>
            <div class="toolbar" style="padding:0.6rem;">
              <div class="filter-tabs">
                <button class="tab-btn ${equipFilter === "all" ? "active" : ""}" data-ef="all" type="button">Усе</button>
                <button class="tab-btn ${equipFilter === "weapon" ? "active" : ""}" data-ef="weapon" type="button">Зброя</button>
                <button class="tab-btn ${equipFilter === "armor" ? "active" : ""}" data-ef="armor" type="button">Броня</button>
                <button class="tab-btn ${equipFilter === "gear" ? "active" : ""}" data-ef="gear" type="button">Зілля</button>
                <button class="tab-btn ${equipFilter === "magic" ? "active" : ""}" data-ef="magic" type="button">Магія</button>
                <button class="tab-btn ${equipFilter === "relic" ? "active" : ""}" data-ef="relic" type="button">Реліквії</button>
              </div>
              <input id="b-equip-search" class="search-input" type="search" value="${escapeHtml(equipSearch)}" placeholder="Пошук предмета..." style="min-width:170px;" />
            </div>
            <div class="b-catalog-scroll">
              ${catalog.slice(0, 150).map(item => {
                const canFreeTier = item.itemType === "magic" && (sheet.magicBudget[item.rarity] || 0) > (sheet.usedFromTier[item.rarity] || 0);
                return `
                  <div class="b-cat-row">
                    <span class="b-lvl-svg">${SVG.getUniqueSvg(item.itemType, item.id, { rarity: item.rarity || "common", icon: item.icon, size: 34 })}</span>
                    <div style="flex:1;min-width:0;">
                      <strong>${escapeHtml(item.name)}</strong>
                      <div style="font-size:0.76rem;color:var(--text-muted);">
                        ${escapeHtml(item.cat)}${item.damage ? ` • ${item.damage} ${item.dmgType}` : ""}${item.acBase ? ` • КБ ${item.acBase}` : ""}${item.costGp ? ` • ${item.costGp} зм` : ""}
                      </div>
                      ${item.desc ? `<div style="font-size:0.75rem;color:var(--text-dim);">${escapeHtml(item.desc)}</div>` : ""}
                    </div>
                    <div style="display:flex;flex-direction:column;gap:0.25rem;">
                      ${canFreeTier ? `<button class="preset-btn b-add-item" data-itype="${item.itemType}" data-iid="${item.id}" data-tier="1" type="button">+ За ліміт</button>` : ""}
                      <button class="tab-btn b-add-item" data-itype="${item.itemType}" data-iid="${item.id}" data-tier="0" type="button">${item.costGp ? `Купити (${item.costGp} зм)` : "+ У рюкзак"}</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    function renderSpellsTab(sheet) {
      const q = spellSearch.trim().toLowerCase();
      const allSpells = getAllSpells(state.customSpells);
      const filtered = allSpells.filter(sp => {
        if (spellFilterLvl === "epic" && sp.level < 10) return false;
        else if (spellFilterLvl !== "all" && spellFilterLvl !== "epic" && String(sp.level) !== spellFilterLvl) return false;
        if (!q) return true;
        return sp.name.toLowerCase().includes(q) || sp.summary.toLowerCase().includes(q);
      });

      return `
        <div class="builder-2col">
          <div class="calc-panel">
            <h3>Комірки (0–9 + Епічні I–III) та Обрані заклинання (${state.spellsKnown.length})</h3>
            <div class="verdict-box" style="margin-bottom:0.75rem;">
              <strong>ECL:</strong> ${sheet.ecl} • <strong>Save DC:</strong> ${sheet.spellSaveDc} • <strong>Атака закл.:</strong> ${fmtMod(sheet.spellAttackBonus)}<br/>
              <strong>Комірки (1–9):</strong> ${sheet.spellSlots.map((n, i) => n ? `${i + 1}р:${n}` : "").filter(Boolean).join(" | ") || "Немає"}
              ${sheet.epicSpellSlots.some(Boolean) ? `<br/><strong>Епічні слоти:</strong> I ранг: ${sheet.epicSpellSlots[0]} | II ранг: ${sheet.epicSpellSlots[1]} | III ранг: ${sheet.epicSpellSlots[2]}` : ""}
              ${sheet.pactSlots.slots ? `<br/><strong>Магія договору:</strong> ${sheet.pactSlots.slots} × ${sheet.pactSlots.level}-го рівня` : ""}
            </div>
            <div class="b-inv-list">
              ${state.spellsKnown.map(id => {
                const sp = allSpells.find(s => s.id === id);
                if (!sp) return "";
                const lvlBadge = sp.level === 0 ? "Зам." : sp.level >= 10 ? `Епік ${sp.level - 9}` : `${sp.level} р.`;
                return `
                  <div class="b-inv-row">
                    <div class="b-inv-left">
                      <span class="b-lvl-svg">${SVG.getUniqueSvg("spell", sp.id, { school: sp.school, rarity: sp.level >= 10 ? "epic" : "gold", icon: sp.school, size: 32 })}</span>
                      <div>
                        <strong>${escapeHtml(sp.name)}</strong> <span class="meta-pill">${lvlBadge}</span>
                        <div style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(sp.castingTime)} • ${escapeHtml(sp.range)}</div>
                      </div>
                    </div>
                    <button class="remove-btn b-toggle-spell" data-sid="${escapeHtml(sp.id)}" type="button">Прибрати</button>
                  </div>
                `;
              }).join("")}
            </div>

            ${sheet.summons.length ? `
              <h3 style="margin-top:1rem;">Викликані створіння, Конструкти й Титани (${sheet.summons.length})</h3>
              <div class="b-summon-mini-list">
                ${sheet.summons.map(sm => `
                  <div class="b-inv-row">
                    <div class="b-inv-left">
                      <span class="b-lvl-svg">${SVG.getUniqueSvg("summon", sm.id, { icon: sm.icon, size: 32 })}</span>
                      <div>
                        <strong>${escapeHtml(sm.name)}</strong>
                        <div style="font-size:0.75rem;color:var(--text-muted);">КБ ${escapeHtml(sm.ac)} • ХП ${escapeHtml(sm.hp)}</div>
                      </div>
                    </div>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <h3 style="margin-top:1rem;">Додати власне заклинання</h3>
            <div class="b-field-grid">
              <input id="b-csp-name" class="search-input" placeholder="Назва (укр/eng)" style="min-width:0;" />
              <select id="b-csp-lvl" class="calc-select">
                ${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(l => `<option value="${l}">${l === 0 ? "Замовляння (0)" : l >= 10 ? `Епічне ${l - 9}-го рангу` : `Рівень ${l}`}</option>`).join("")}
              </select>
              <input id="b-csp-desc" class="search-input" placeholder="Короткий ефект" style="min-width:0;" />
              <button id="b-csp-add" class="btn btn-primary" type="button">+ Додати своє</button>
            </div>
          </div>

          <div class="calc-panel">
            <h3>Каталог заклинань і Епічної магії (${filtered.length})</h3>
            <div class="toolbar" style="padding:0.6rem;">
              <div class="filter-tabs">
                <button class="tab-btn ${spellFilterLvl === "all" ? "active" : ""}" data-sf="all" type="button">Усі</button>
                ${[0,1,2,3,4,5,6,7,8,9].map(l => `<button class="tab-btn ${spellFilterLvl === String(l) ? "active" : ""}" data-sf="${l}" type="button">${l}</button>`).join("")}
                <button class="tab-btn ${spellFilterLvl === "epic" ? "active" : ""}" data-sf="epic" type="button">Епік I–III</button>
              </div>
              <input id="b-spell-search" class="search-input" type="search" value="${escapeHtml(spellSearch)}" placeholder="Пошук заклинання..." style="min-width:170px;" />
            </div>
            <div class="b-catalog-scroll">
              ${filtered.map(sp => {
                const has = state.spellsKnown.includes(sp.id);
                const badge = sp.level === 0 ? "Зам." : sp.level >= 10 ? `Епік ${sp.level - 9}` : `${sp.level}р`;
                return `
                  <div class="b-cat-row">
                    <span class="b-lvl-svg">${SVG.getUniqueSvg("spell", sp.id, { school: sp.school, rarity: sp.level >= 10 ? "epic" : "gold", icon: sp.school, size: 32 })}</span>
                    <div style="flex:1;min-width:0;">
                      <strong>${escapeHtml(sp.name)}</strong> <span class="meta-pill">${badge}</span>
                      <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(sp.summary)}</div>
                    </div>
                    <button class="tab-btn b-toggle-spell ${has ? "active" : ""}" data-sid="${escapeHtml(sp.id)}" type="button">${has ? "Обрано ✓" : "+ Взяти"}</button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    function renderSheetPreviewTab(sheet) {
      return `
        <div class="calc-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h3 style="margin:0;">${sheet.isEpic ? "Епічний багатосторінковий лист персонажа (21+ рівень)" : "Готовий багатосторінковий лист персонажа для друку (A4 PDF)"}</h3>
              <span style="font-size:0.84rem;color:var(--text-muted);">
                Стиль: ${sheet.classStyle ? escapeHtml(sheet.classStyle.name.split("(")[0].trim()) : "Стандарт"} × ${escapeHtml((SHEET_THEMES[state.sheetTheme] || SHEET_THEMES.obsidian_gold).name.split("(")[0].trim())} •
                Гримуар (${state.spellsKnown.length}), Інвентар (${sheet.invEntries.length})${sheet.summons.length ? `, Створіння (${sheet.summons.length})` : ""}.
              </span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
              <select id="b-sheet-theme-preview" class="calc-select" aria-label="Тема PDF-листа">
                ${Object.values(SHEET_THEMES).map(t => `<option value="${t.id}" ${(state.sheetTheme || "obsidian_gold") === t.id ? "selected" : ""}>${escapeHtml(t.name)}</option>`).join("")}
              </select>
              <select id="b-class-style-preview" class="calc-select" aria-label="Класовий стиль листа">
                <option value="auto" ${(state.classStyleId || "auto") === "auto" ? "selected" : ""}>Класовий стиль: Авто</option>
                ${EPIC ? Object.values(EPIC.CLASS_SHEET_STYLES).map(cs => `<option value="${cs.id}" ${state.classStyleId === cs.id ? "selected" : ""}>${escapeHtml(cs.name.split("(")[0].trim())}</option>`).join("") : ""}
              </select>
              <button id="b-sync-site-theme" class="preset-btn" type="button">Як тема сайту</button>
              <button id="b-open-print-win" class="btn btn-primary" type="button">Експорт у PDF для друку</button>
            </div>
          </div>
          <div class="sheet-preview-frame">
            <iframe id="b-sheet-iframe" title="Попередній перегляд листа персонажа"></iframe>
          </div>
        </div>
      `;
    }

    function bindEvents(sheet) {
      mount.querySelectorAll("[data-btab]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeTab = btn.dataset.btab;
          render();
        });
      });

      mount.querySelectorAll("[data-bpreset]").forEach(btn => {
        btn.addEventListener("click", () => {
          const p = btn.dataset.bpreset;
          if (p === "lv1") {
            state = createDefaultState();
          } else if (p === "lv10") {
            state = createDefaultState();
            state.name = "Каель Триєдиний (Kael the Triune)";
            state.raceId = "half_elf";
            state.backgroundId = "noble";
            state.originFeatId = "alert_2024";
            state.baseStats = { str: 15, dex: 10, con: 14, int: 8, wis: 10, cha: 15 };
            state.originAsiMode = "2_1";
            state.originAsiPlus2 = "cha";
            state.originAsiPlus1A = "str";
            state.targetStartLevel = 10;
            state.levels = [
              { classId: "paladin", edition: "r2024", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "paladin", edition: "r2024", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "defense" },
              { classId: "sorcerer", edition: "bg3", hpMode: "avg", subclass: "Штормове чародійство (Storm Sorcery)", asiChoice: null, fightingStyle: "" },
              { classId: "sorcerer", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "sorcerer", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "sorcerer", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: { type: "feat", featId: "war_caster_2024", featStat: "cha" }, fightingStyle: "" },
              { classId: "sorcerer", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "sorcerer", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "warlock", edition: "r2014", hpMode: "avg", subclass: "Відьомський клинок (The Hexblade) [XGE]", asiChoice: null, fightingStyle: "" },
              { classId: "warlock", edition: "r2014", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" }
            ];
            state.inventory = [
              { uid: "p1", itemType: "weapon", itemId: "longsword", equipped: true, attuned: false, fromTier: false },
              { uid: "p2", itemType: "armor", itemId: "plate", equipped: true, attuned: false, fromTier: false },
              { uid: "p3", itemType: "armor", itemId: "shield", equipped: true, attuned: false, fromTier: false },
              { uid: "p4", itemType: "magic", itemId: "cloak_of_protection", equipped: true, attuned: true, fromTier: true },
              { uid: "p5", itemType: "magic", itemId: "clockwork_amulet", equipped: true, attuned: false, fromTier: true }
            ];
            state.spellsKnown = ["eldritch_blast", "booming_blade", "shield", "divine_smite_spell", "find_steed", "misty_step", "haste", "counterspell", "fireball"];
          } else if (p === "lv20") {
            state = createDefaultState();
            state.name = "Валеріон Арканум (Valerion Arcanum)";
            state.raceId = "githyanki";
            state.backgroundId = "soldier";
            state.originFeatId = "tough_2024";
            state.baseStats = { str: 15, dex: 12, con: 14, int: 15, wis: 10, cha: 8 };
            state.originAsiMode = "2_1";
            state.originAsiPlus2 = "str";
            state.originAsiPlus1A = "int";
            state.targetStartLevel = 20;
            state.tierRuleId = "bg3_epic";
            state.levels = [
              { classId: "fighter", edition: "r2014", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "defense" },
              { classId: "fighter", edition: "r2014", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "fighter", edition: "r2024", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "great_weapon" },
              { classId: "fighter", edition: "r2024", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "fighter", edition: "r2024", hpMode: "avg", subclass: "Майстер бою (Battle Master) [PHB 2024]", asiChoice: null, fightingStyle: "" },
              { classId: "fighter", edition: "r2024", hpMode: "avg", subclass: "", asiChoice: { type: "feat", featId: "gwm_2024", featStat: "str" }, fightingStyle: "" },
              { classId: "fighter", edition: "r2024", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "rogue", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "rogue", edition: "bg3", hpMode: "avg", subclass: "", asiChoice: null, fightingStyle: "" },
              { classId: "rogue", edition: "bg3", hpMode: "avg", subclass: "Злодій (Thief)", asiChoice: null, fightingStyle: "" },
              ...Array.from({ length: 10 }, (_, k) => ({
                classId: "wizard",
                edition: "r2024",
                hpMode: "avg",
                subclass: k === 2 ? "Співець клинка (Bladesinger) [Heroes of Faerûn]" : "",
                asiChoice: k === 3 ? { type: "feat", featId: "gwm_2014" } : k === 7 ? { type: "feat", featId: "boon_combat_prowess", featStat: "str" } : null,
                fightingStyle: ""
              }))
            ];
            state.inventory = [
              { uid: "e1", itemType: "magic", itemId: "baldurans_giantslayer", equipped: true, attuned: true, fromTier: true },
              { uid: "e2", itemType: "magic", itemId: "helldusk_armour", equipped: true, attuned: true, fromTier: true },
              { uid: "e3", itemType: "magic", itemId: "amulet_planes", equipped: true, attuned: true, fromTier: true },
              { uid: "e4", itemType: "magic", itemId: "ring_of_protection", equipped: true, attuned: false, fromTier: true }
            ];
            state.spellsKnown = ["booming_blade", "shield", "misty_step", "haste", "counterspell", "fireball", "wall_of_force", "conjure_elemental", "chain_lightning"];
          } else if (p === "lv30") {
            state = createDefaultState();
            state.name = "Еларіон Зоряний Архімаг (Elarion Star-Archmage)";
            state.epicTitle = "Хранитель Лоома Ларай і Повелитель Епічної Аркани";
            state.raceId = "spellweaver";
            state.backgroundId = "sage";
            state.originFeatId = "alert_2024";
            state.sheetTheme = "astral_weave";
            state.classStyleId = "wizard";
            state.tierRuleId = "trinity_2024";
            state.targetStartLevel = 30;
            state.baseStats = { str: 8, dex: 14, con: 15, int: 15, wis: 12, cha: 10 };
            state.originAsiMode = "2_1";
            state.originAsiPlus2 = "int";
            state.originAsiPlus1A = "con";
            state.levels = [
              ...Array.from({ length: 20 }, (_, k) => ({
                classId: "wizard",
                edition: "r2024",
                hpMode: "avg",
                subclass: k === 2 ? "Школа хрономантії (School of Chronomancy) [Epic Legacy CC]" : "",
                asiChoice: [3, 7, 11, 15].includes(k)
                  ? (k === 3 ? { type: "feat", featId: "war_caster_2024", featStat: "int" } : { type: "asi", stat1: "int", stat2: k === 7 ? "con" : "dex" })
                  : k === 18 ? { type: "feat", featId: "boon_spell_recall", featStat: "int" } : null,
                fightingStyle: ""
              })),
              ...Array.from({ length: 10 }, (_, k) => ({
                classId: "wizard",
                edition: "epic",
                hpMode: "avg",
                subclass: "",
                asiChoice: [0, 2, 4, 6, 8].includes(k) ? { type: "asi", stat1: "int", stat2: k < 4 ? "int" : "con" } : null,
                fightingStyle: "",
                epicSaveProf: k === 0 ? "con" : "",
                epicFeatChoice: k === 0 ? { type: "feat", featId: "epic_paragon" }
                  : k === 4 ? { type: "feat", featId: "epic_spell_lord" }
                  : k === 8 ? { type: "feat", featId: "epic_perfect_health" } : null,
                epicTargetSubclass: k === 5 ? "Школа хрономантії (School of Chronomancy) [Epic Legacy CC]" : ""
              }))
            ];
            state.inventory = [
              { uid: "r1", itemType: "magic", itemId: "relic_spellbrush", equipped: true, attuned: true, fromTier: true },
              { uid: "r2", itemType: "magic", itemId: "robe_of_the_archmagi", equipped: true, attuned: true, fromTier: true },
              { uid: "r3", itemType: "magic", itemId: "staff_of_the_magi", equipped: true, attuned: true, fromTier: true },
              { uid: "r4", itemType: "magic", itemId: "tome_clear_thought", equipped: true, attuned: false, fromTier: true }
            ];
            state.spellsKnown = ["fire_bolt", "shield", "misty_step", "counterspell", "haste", "wall_of_force", "simulacrum", "wish", "time_stop", "epic_antimagic_ray", "epic_temporal_stasis", "epic_grand_summons", "epic_obliterate"];
          }
          render();
        });
      });

      const exportPdfHandler = () => {
        const html = buildPrintableHtml(state, sheet);
        const w = window.open("", "_blank");
        if (w) {
          w.document.open();
          w.document.write(html);
          w.document.close();
          setTimeout(() => { try { w.print(); } catch {} }, 350);
        } else {
          activeTab = "sheet";
          render();
          setTimeout(() => window.print(), 200);
        }
      };

      mount.querySelector("#b-export-pdf")?.addEventListener("click", exportPdfHandler);
      mount.querySelector("#b-open-print-win")?.addEventListener("click", exportPdfHandler);

      mount.querySelector("#b-export-json")?.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${(state.name || "character").replace(/[^a-zA-Z0-9_-]+/g, "_")}.json`;
        a.click();
      });

      mount.querySelector("#b-import-json")?.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            state = Object.assign(createDefaultState(), parsed);
            render();
          } catch {
            // ігноруємо пошкоджений json
          }
        };
        reader.readAsText(file);
      });

      mount.querySelector("#b-reset")?.addEventListener("click", () => {
        state = createDefaultState();
        render();
      });

      // Tab 1 bindings
      mount.querySelector("#b-name")?.addEventListener("change", e => { state.name = e.target.value; render(); });
      mount.querySelector("#b-epic-title")?.addEventListener("change", e => { state.epicTitle = e.target.value; render(); });
      mount.querySelector("#b-alignment")?.addEventListener("change", e => { state.alignment = e.target.value; render(); });
      mount.querySelector("#b-notes")?.addEventListener("change", e => { state.notes = e.target.value; render(); });
      mount.querySelector("#b-init-mode")?.addEventListener("change", e => { state.initMode = e.target.value; render(); });
      mount.querySelector("#b-sheet-theme")?.addEventListener("change", e => { state.sheetTheme = e.target.value; render(); });
      mount.querySelector("#b-sheet-theme-preview")?.addEventListener("change", e => { state.sheetTheme = e.target.value; render(); });
      mount.querySelector("#b-class-style")?.addEventListener("change", e => { state.classStyleId = e.target.value; render(); });
      mount.querySelector("#b-class-style-preview")?.addEventListener("change", e => { state.classStyleId = e.target.value; render(); });
      mount.querySelector("#b-sync-site-theme")?.addEventListener("click", () => {
        const currentSite = document.documentElement.dataset.theme || "obsidian_gold";
        state.sheetTheme = SHEET_THEMES[currentSite] ? currentSite : "obsidian_gold";
        render();
      });
      mount.querySelector("#b-apply-target-lvl")?.addEventListener("click", () => {
        const val = mount.querySelector("#b-target-lvl").value;
        syncTargetLevels(val);
        render();
      });
      mount.querySelector("#b-tier-rule")?.addEventListener("change", e => { state.tierRuleId = e.target.value; render(); });
      mount.querySelector("#b-hp-global")?.addEventListener("change", e => {
        state.hpGlobalMode = e.target.value;
        state.levels.forEach(l => { l.hpMode = state.hpGlobalMode; });
        render();
      });
      mount.querySelector("#b-gold-mode")?.addEventListener("change", e => { state.goldMode = e.target.value; render(); });
      mount.querySelector("#b-roll-gold")?.addEventListener("click", () => {
        const t = getTierForLevel(state.tierRuleId, sheet.totalLevel);
        let rollSum = 0;
        for (let i = 0; i < (t.diceCount || 0); i++) rollSum += Math.floor(Math.random() * 10) + 1;
        state.rolledGoldBonus = rollSum * (t.diceMult || 0);
        state.goldMode = "roll";
        render();
      });

      mount.querySelector("#b-race")?.addEventListener("change", e => { state.raceId = e.target.value; render(); });
      mount.querySelector("#b-bg")?.addEventListener("change", e => {
        state.backgroundId = e.target.value;
        const bgObj = RACES_BG.BACKGROUNDS.find(b => b.id === state.backgroundId);
        if (bgObj && bgObj.originFeatId) state.originFeatId = bgObj.originFeatId;
        render();
      });
      mount.querySelector("#b-origin-feat")?.addEventListener("change", e => { state.originFeatId = e.target.value; render(); });
      mount.querySelector("#b-human-feat")?.addEventListener("change", e => { state.extraHumanFeatId = e.target.value; render(); });

      mount.querySelector("#b-stat-std")?.addEventListener("click", () => {
        state.baseStats = { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 };
        render();
      });
      mount.querySelector("#b-stat-roll")?.addEventListener("click", () => {
        const roll4d6 = () => {
          const d = [0,0,0,0].map(() => Math.floor(Math.random() * 6) + 1).sort((a, b) => a - b);
          return d[1] + d[2] + d[3];
        };
        DATA.STATS_LIST.forEach(s => { state.baseStats[s.id] = roll4d6(); });
        render();
      });
      mount.querySelectorAll(".b-base-stat").forEach(inp => {
        inp.addEventListener("change", e => {
          state.baseStats[e.target.dataset.stat] = Math.max(3, Math.min(20, Number(e.target.value) || 10));
          render();
        });
      });
      mount.querySelector("#b-asi-mode")?.addEventListener("change", e => { state.originAsiMode = e.target.value; render(); });
      mount.querySelector("#b-asi-p2")?.addEventListener("change", e => { state.originAsiPlus2 = e.target.value; render(); });
      mount.querySelector("#b-asi-p1a")?.addEventListener("change", e => { state.originAsiPlus1A = e.target.value; render(); });
      mount.querySelector("#b-asi-p1b")?.addEventListener("change", e => { state.originAsiPlus1B = e.target.value; render(); });

      mount.querySelectorAll(".b-skill-chk").forEach(chk => {
        chk.addEventListener("change", e => {
          const sk = e.target.dataset.sk;
          const set = new Set(state.extraSkills || []);
          if (e.target.checked) set.add(sk); else set.delete(sk);
          state.extraSkills = Array.from(set);
          render();
        });
      });
      mount.querySelectorAll(".b-exp-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const sk = btn.dataset.exp;
          const set = new Set(state.expertiseSkills || []);
          if (set.has(sk)) set.delete(sk); else set.add(sk);
          state.expertiseSkills = Array.from(set);
          render();
        });
      });

      // Tab 2 bindings
      mount.querySelector("#b-add-level")?.addEventListener("click", () => {
        if (state.levels.length < 30) syncTargetLevels(state.levels.length + 1);
        render();
      });
      mount.querySelector("#b-all-avg-hp")?.addEventListener("click", () => {
        state.hpGlobalMode = "avg";
        state.levels.forEach(l => { l.hpMode = "avg"; });
        render();
      });
      mount.querySelectorAll(".b-lvl-class").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].classId = e.target.value;
          if (e.target.value === "artificer" && state.levels[idx].edition === "bg3") state.levels[idx].edition = "r2024";
          state.levels[idx].subclass = "";
          state.levels[idx].epicTargetSubclass = "";
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-ed").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].edition = e.target.value;
          state.levels[idx].subclass = "";
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-hpmode").forEach(sel => {
        sel.addEventListener("change", e => {
          state.levels[Number(e.target.dataset.idx)].hpMode = e.target.value;
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-hproll").forEach(inp => {
        inp.addEventListener("change", e => {
          state.levels[Number(e.target.dataset.idx)].hpRoll = Number(e.target.value) || 1;
          render();
        });
      });
      mount.querySelectorAll(".b-roll-hp-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.idx);
          const lb = sheet.levelBreakdown[idx];
          const die = lb ? lb.hitDie : 8;
          state.levels[idx].hpRoll = Math.floor(Math.random() * die) + 1;
          render();
        });
      });
      mount.querySelectorAll(".b-del-lvl").forEach(btn => {
        btn.addEventListener("click", () => {
          if (state.levels.length > 1) state.levels.splice(Number(btn.dataset.idx), 1);
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-sub").forEach(sel => {
        sel.addEventListener("change", e => { state.levels[Number(e.target.dataset.idx)].subclass = e.target.value; render(); });
      });
      mount.querySelectorAll(".b-lvl-fs").forEach(sel => {
        sel.addEventListener("change", e => { state.levels[Number(e.target.dataset.idx)].fightingStyle = e.target.value; render(); });
      });
      mount.querySelectorAll(".b-lvl-esave").forEach(sel => {
        sel.addEventListener("change", e => { state.levels[Number(e.target.dataset.idx)].epicSaveProf = e.target.value; render(); });
      });
      mount.querySelectorAll(".b-lvl-esub").forEach(sel => {
        sel.addEventListener("change", e => { state.levels[Number(e.target.dataset.idx)].epicTargetSubclass = e.target.value; render(); });
      });
      mount.querySelectorAll(".b-lvl-asitype").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].asiChoice = e.target.value === "feat"
            ? { type: "feat", featId: "alert_2014", featStat: "str" }
            : { type: "asi", stat1: "str", stat2: "str" };
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-asistat1").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].asiChoice = state.levels[idx].asiChoice || { type: "asi", stat1: "str", stat2: "str" };
          state.levels[idx].asiChoice.stat1 = e.target.value;
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-asistat2").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].asiChoice = state.levels[idx].asiChoice || { type: "asi", stat1: "str", stat2: "str" };
          state.levels[idx].asiChoice.stat2 = e.target.value;
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-featid").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].asiChoice = { type: "feat", featId: e.target.value, featStat: "" };
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-featstat").forEach(sel => {
        sel.addEventListener("change", e => {
          state.levels[Number(e.target.dataset.idx)].asiChoice.featStat = e.target.value;
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-eftype").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].epicFeatChoice = e.target.value === "asi4"
            ? { type: "asi4", stat1: "str", stat2: "str" }
            : { type: "feat", featId: "epic_paragon", featStat: "str" };
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-efstat1").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].epicFeatChoice = state.levels[idx].epicFeatChoice || { type: "asi4", stat1: "str", stat2: "str" };
          state.levels[idx].epicFeatChoice.stat1 = e.target.value;
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-efstat2").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].epicFeatChoice = state.levels[idx].epicFeatChoice || { type: "asi4", stat1: "str", stat2: "str" };
          state.levels[idx].epicFeatChoice.stat2 = e.target.value;
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-efid").forEach(sel => {
        sel.addEventListener("change", e => {
          const idx = Number(e.target.dataset.idx);
          state.levels[idx].epicFeatChoice = { type: "feat", featId: e.target.value, featStat: "" };
          render();
        });
      });
      mount.querySelectorAll(".b-lvl-effeatstat").forEach(sel => {
        sel.addEventListener("change", e => {
          state.levels[Number(e.target.dataset.idx)].epicFeatChoice.featStat = e.target.value;
          render();
        });
      });

      // Tab 3 bindings
      mount.querySelectorAll("[data-ef]").forEach(btn => {
        btn.addEventListener("click", () => { equipFilter = btn.dataset.ef; render(); });
      });
      mount.querySelector("#b-equip-search")?.addEventListener("input", e => { equipSearch = e.target.value; render(); });
      mount.querySelector("#b-add-starter-gear")?.addEventListener("click", () => {
        const cls = sheet.levelBreakdown[0].cls;
        const mapByName = [...ITEMS.WEAPONS.map(x => ({ type: "weapon", obj: x })), ...ITEMS.ARMORS.map(x => ({ type: "armor", obj: x })), ...ITEMS.GEAR_AND_POTIONS.map(x => ({ type: "gear", obj: x }))];
        (cls.startingEquipment || []).forEach(label => {
          const clean = label.replace(/\s*×\d+$/, "");
          const hit = mapByName.find(m => m.obj.name === clean);
          if (hit) {
            state.inventory.push({ uid: `st-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, itemType: hit.type, itemId: hit.obj.id, equipped: hit.type !== "gear", attuned: false, fromTier: false });
          }
        });
        render();
      });
      mount.querySelectorAll(".b-add-item").forEach(btn => {
        btn.addEventListener("click", () => {
          const itemType = btn.dataset.itype;
          const itemId = btn.dataset.iid;
          const fromTier = btn.dataset.tier === "1";
          if (!fromTier) {
            const list = itemType === "weapon" ? ITEMS.WEAPONS : itemType === "armor" ? ITEMS.ARMORS : itemType === "gear" ? ITEMS.GEAR_AND_POTIONS : ALL_MAGIC;
            const obj = list.find(x => x.id === itemId);
            if (obj && obj.costGp && sheet.currentGoldGp >= obj.costGp) {
              state.spentGoldGp = (state.spentGoldGp || 0) + obj.costGp;
            }
          }
          state.inventory.push({ uid: `i-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, itemType, itemId, equipped: true, attuned: false, fromTier });
          render();
        });
      });
      mount.querySelectorAll(".b-toggle-eq").forEach(btn => {
        btn.addEventListener("click", () => {
          const entry = state.inventory.find(x => x.uid === btn.dataset.uid);
          if (entry) entry.equipped = !entry.equipped;
          render();
        });
      });
      mount.querySelectorAll(".b-toggle-att").forEach(btn => {
        btn.addEventListener("click", () => {
          const entry = state.inventory.find(x => x.uid === btn.dataset.uid);
          if (entry) entry.attuned = !entry.attuned;
          render();
        });
      });
      mount.querySelectorAll(".b-remove-inv").forEach(btn => {
        btn.addEventListener("click", () => {
          state.inventory = state.inventory.filter(x => x.uid !== btn.dataset.uid);
          render();
        });
      });

      // Tab 4 bindings
      mount.querySelectorAll("[data-sf]").forEach(btn => {
        btn.addEventListener("click", () => { spellFilterLvl = btn.dataset.sf; render(); });
      });
      mount.querySelector("#b-spell-search")?.addEventListener("input", e => { spellSearch = e.target.value; render(); });
      mount.querySelectorAll(".b-toggle-spell").forEach(btn => {
        btn.addEventListener("click", () => {
          const sid = btn.dataset.sid;
          if (state.spellsKnown.includes(sid)) state.spellsKnown = state.spellsKnown.filter(x => x !== sid);
          else state.spellsKnown.push(sid);
          render();
        });
      });
      mount.querySelector("#b-csp-add")?.addEventListener("click", () => {
        const nm = mount.querySelector("#b-csp-name").value.trim();
        const lv = Number(mount.querySelector("#b-csp-lvl").value) || 0;
        const ds = mount.querySelector("#b-csp-desc").value.trim() || "Користувацьке заклинання.";
        if (!nm) return;
        const cid = `custom_${Date.now()}`;
        state.customSpells = state.customSpells || [];
        state.customSpells.push({ id: cid, name: nm, level: lv, school: "evocation", editions: "Користувацьке", castingTime: "1 Дія", range: "60 фт", concentration: false, ritual: false, classes: [], summary: ds });
        state.spellsKnown.push(cid);
        render();
      });

      // Tab 5 iframe preview
      const iframe = mount.querySelector("#b-sheet-iframe");
      if (iframe) {
        iframe.srcdoc = buildPrintableHtml(state, sheet);
      }
    }

    render();
  }

  root.TRINITY_BUILDER = {
    createDefaultState,
    computeCharacterSheet,
    buildPrintableHtml,
    initBuilderUI,
    getTierForLevel,
    getProficiencyBonus,
    SHEET_THEMES
  };
})(typeof window !== "undefined" ? window : globalThis);
