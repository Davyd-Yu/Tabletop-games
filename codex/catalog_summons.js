// Повний каталог статблоків викликаних створінь, фамільярів, скакунів, компаньйонів та форм
// Усі назви локалізовані єдиним стандартом: Українська назва (English Name)

(function (root) {
  "use strict";

  function fmtMod(m) {
    return m >= 0 ? `+${m}` : `${m}`;
  }

  function makeStats(str, dex, con, int, wis, cha) {
    return { str, dex, con, int, wis, cha };
  }

  // Базові шаблони створінь + фабрики динамічного масштабування
  const SUMMON_TEMPLATES = {
    familiar_owl: (ctx) => ({
      id: "familiar_owl",
      name: "Фамільяр: Сова (Familiar: Owl)",
      source: "Заклинання Пошук фамільяра (Find Familiar)",
      type: "Крихітний звір (або фея/небожитель/біс)",
      icon: "beast",
      ac: 11,
      hp: "1 (1d4 − 1)",
      speed: "5 фт, Політ 60 фт",
      stats: makeStats(3, 13, 8, 2, 12, 7),
      senses: "Темний зір 120 фт, пасивна Сприйнятливість 13",
      traits: [
        "Проліт (Flyby): не провокує атак при вильоті з досяжності ворога.",
        "Гострий слух і зір: Перевага на Сприйнятливість (Perception).",
        "Передача заклинань: може передавати ваші заклинання з дистанцією Дотик."
      ],
      actions: [
        "Допомога (Help): дає Перевагу наступній атаці союзника в 5 фт.",
        "Кігті (у BG3 або для Ланцюгового чаклуна): +3 влучання, 1 рубаючої шкоди."
      ]
    }),

    steed_celestial: (ctx) => ({
      id: "steed_celestial",
      name: "Потойбічний скакун (Otherworldly Steed)",
      source: "Заклинання Пошук скакуна (Find Steed) [2024]",
      type: "Великий небожитель/фея/ісчаддя",
      icon: "celestial",
      ac: `12 + рівень комірки (${12 + ctx.maxSpellLvl})`,
      hp: `${5 + 10 * Math.max(2, ctx.maxSpellLvl)} (5 + 10×рівень слоту)`,
      speed: "60 фт (Політ 60 фт з 4-го слоту)",
      stats: makeStats(18, 12, 14, 6, 12, 8),
      senses: "Пасивна Сприйнятливість 11",
      traits: [
        "Зв'язок зі скакуном: будь-яке заклинання, яке ви накладаєте лише на себе, діє і на скакуна.",
        "Телепатія: спілкування з вами в межах 1 милі."
      ],
      actions: [
        `Потойбічний удар (Otherworldly Slam): ${fmtMod(ctx.spellAtk)} влучання, 1d8 + ${ctx.maxSpellLvl} променистої/психічної/некротичної шкоди.`,
        "Бонусна дія скакуна [2024]: Феєвий крок (телепорт 60 фт), Вогняний порив або Зцілення (2d8 + рівень)."
      ]
    }),

    greater_steed_pegasus: () => ({
      id: "greater_steed_pegasus",
      name: "Великий скакун: Пегас або Грифон (Greater Steed: Pegasus)",
      source: "Заклинання Пошук великого скакуна (Find Greater Steed)",
      type: "Великий небожитель (або фея/ісчаддя)",
      icon: "celestial",
      ac: 12,
      hp: "59 (7d10 + 21)",
      speed: "60 фт, Політ 90 фт",
      stats: makeStats(18, 15, 16, 10, 15, 13),
      senses: "Пасивна Сприйнятливість 16",
      traits: [
        "Рятівні кидки: СПР +4, МУД +4, ХАР +3.",
        "Поділ заклинань: ваші заклинання з ціллю «На себе» дублюються на Пегаса!"
      ],
      actions: [
        "Копита (Hooves): +6 влучання, 2d6 + 4 дробячої шкоди."
      ]
    }),

    animate_dead_skeleton: (ctx) => {
      const necro = ctx.necroWizardLvl >= 6;
      const hpBonus = necro ? ctx.necroWizardLvl : 0;
      const dmgBonus = necro ? ctx.pb : 0;
      return {
        id: "animate_dead_skeleton",
        name: `Піднятий скелет (Skeleton)${necro ? " [Посилений Некромантією]" : ""}`,
        source: "Заклинання Оживлення мертвих (Animate Dead)",
        type: "Середня нежить",
        icon: "undead",
        ac: 13,
        hp: `${13 + hpBonus} (2d8 + 4${hpBonus ? ` + ${hpBonus}` : ""})`,
        speed: "30 фт",
        stats: makeStats(10, 14, 15, 6, 8, 5),
        senses: "Темний зір 60 фт, пасивна Сприйнятливість 9",
        traits: [
          "Вразливість до дробячої шкоди; Імунітет до отрути та станів Отруєний і Виснаження.",
          necro ? `Слуги некроманта: +${hpBonus} до макс. ХП і +${dmgBonus} до шкоди зброєю!` : "Підкоряється вашим командам Бонусною дією."
        ],
        actions: [
          `Короткий меч (Shortsword): +4 влучання, 1d6 + ${2 + dmgBonus} колючої шкоди.`,
          `Короткий лук (Shortbow): +4 влучання, 80/320 фт, 1d6 + ${2 + dmgBonus} колючої шкоди.`
        ]
      };
    },

    animate_dead_zombie: (ctx) => {
      const necro = ctx.necroWizardLvl >= 6;
      const hpBonus = necro ? ctx.necroWizardLvl : 0;
      const dmgBonus = necro ? ctx.pb : 0;
      return {
        id: "animate_dead_zombie",
        name: `Піднятий зомбі (Zombie)${necro ? " [Посилений Некромантією]" : ""}`,
        source: "Заклинання Оживлення мертвих (Animate Dead)",
        type: "Середня нежить",
        icon: "undead",
        ac: 8,
        hp: `${22 + hpBonus} (3d8 + 9${hpBonus ? ` + ${hpBonus}` : ""})`,
        speed: "20 фт",
        stats: makeStats(13, 6, 16, 3, 6, 5),
        senses: "Темний зір 60 фт, пасивна Сприйнятливість 8",
        traits: [
          "Стійкість нежиті (Undead Fortitude): при падінні в 0 ХП кидає СТА-сейв (DC 5 + шкода), щоб лишитися з 1 ХП!",
          necro ? `Слуги некроманта: +${hpBonus} ХП і +${dmgBonus} шкоди!` : "Імунітет до отрути."
        ],
        actions: [
          `Удар (Slam): +3 влучання, 1d6 + ${1 + dmgBonus} дробячої шкоди.`
        ]
      };
    },

    conjure_animals_spirit: (ctx) => ({
      id: "conjure_animals_spirit",
      name: "Зграя духів природи / Вовків (Conjure Animals)",
      source: "Заклинання Виклик тварин (Conjure Animals)",
      type: "Зграя великих духів / 8 Лютих вовків [2014]",
      icon: "beast",
      ac: "14 (Вовк) / Нематеріальна зграя [2024]",
      hp: "11 (Вовк) / 37 (Лютий вовк) / Без ХП у [2024]",
      speed: "40–50 фт",
      stats: makeStats(17, 15, 15, 3, 12, 7),
      senses: "Пасивна Сприйнятливість 13",
      traits: [
        "[2024]: Незнищенна зграя в кубі 10 фт (рухається на 30 фт за вашим ходом); дає Перевагу на СИЛ-сейви союзникам поруч.",
        "[2014]: Тактика зграї (Pack Tactics) — Перевага на атаку, якщо союзник поруч із ціллю!"
      ],
      actions: [
        `[2024]: Кожен ворог в 10 фт кидає СПР-сейв (DC ${ctx.spellDc}) або отримує 3d10 рубаючої шкоди (1/хід).`,
        "[2014]: Укус (Лютий вовк): +5 влучання, 2d6 + 3 колючої + СИЛ-сейв DC 13 або падіння ниць."
      ]
    }),

    minor_elementals_azer: () => ({
      id: "minor_elementals_azer",
      name: "Малий елементаль: Азер / Крижаний мефіт (Azer / Ice Mephit)",
      source: "Заклинання Виклик малих елементалів (Conjure Minor Elementals)",
      type: "Середній елементаль [BG3 / 2014]",
      icon: "elemental",
      ac: 17,
      hp: "39 (6d8 + 12)",
      speed: "30 фт",
      stats: makeStats(17, 12, 15, 12, 13, 10),
      senses: "Пасивна Сприйнятливість 11",
      traits: [
        "Вогняне тіло: Імунітет до вогню та отрути; атакувальники впритул отримують 1d10 вогнем.",
        "У [2024] заклинання створює ауру +2d8 стихійної шкоди на кожну вашу атаку в межах 15 фт."
      ],
      actions: [
        "Бойовий молот (Warhammer): +5 влучання, 1d8 + 3 дробячої + 1d6 вогняної шкоди."
      ]
    }),

    elemental_myrmidon: () => ({
      id: "elemental_myrmidon",
      name: "Стихійний елементаль / Мірмідон (Elemental / Myrmidon)",
      source: "Заклинання Виклик елементаля (Conjure Elemental)",
      type: "Великий елементаль (Вогняний/Водяний/Повітряний/Земляний)",
      icon: "elemental",
      ac: "17 (Земляний) / 15 (Повітряний) / 14 (Водяний)",
      hp: "90–126 (або 114 для Мірмідона 6-го рівня [BG3])",
      speed: "30–50 фт (Політ для Повітряного / Мірмідона)",
      stats: makeStats(18, 14, 18, 8, 12, 8),
      senses: "Темний зір 60 фт, пасивна Сприйнятливість 11",
      traits: [
        "Опори: немагічні дробяча, колюча, рубаюча шкода + стихійні імунітети.",
        "У [BG3]: Водяний мірмідон лікує союзників і накладає стан Мокрий (Wet)!"
      ],
      actions: [
        "Мультиатака (2 удари): +8 влучання, 2d6 + 4 дробячої/рубаючої + 1d10 стихійної шкоди.",
        "Стихійний вибух / Приглушення (Водяний/Повітряний мірмідон): контроль або сліпота."
      ]
    }),

    summon_fey: (ctx) => {
      const lv = Math.max(3, ctx.maxSpellLvl);
      return {
        id: "summon_fey",
        name: "Дух феї (Fey Spirit)",
        source: "Заклинання Виклик феї (Summon Fey)",
        type: "Мала фея",
        icon: "fey",
        ac: 12 + lv,
        hp: 30 + 10 * (lv - 3),
        speed: "40 фт",
        stats: makeStats(13, 16, 14, 14, 11, 16),
        senses: "Темний зір 60 фт, пасивна Сприйнятливість 10",
        traits: [
          "Фейський крок (Бонусна дія): телепорт на 30 фт + ефект настрою (Озлоблений = перевага, Хитрий = магічна темрява, Радісний = очарування)."
        ],
        actions: [
          `Мультиатака (${Math.floor(lv / 2)} атаки): ${fmtMod(ctx.spellAtk)} влучання, 2d6 + 3 + ${lv} силової шкоди.`
        ]
      };
    },

    summon_undead: (ctx) => {
      const lv = Math.max(3, ctx.maxSpellLvl);
      return {
        id: "summon_undead",
        name: "Дух нежиті (Undead Spirit — Привид / Гнилець / Скелет)",
        source: "Заклинання Виклик нежиті (Summon Undead)",
        type: "Середня нежить",
        icon: "undead",
        ac: 11 + lv,
        hp: 30 + 10 * (lv - 3),
        speed: "30 фт (Політ 40 фт для Привида)",
        stats: makeStats(12, 16, 15, 4, 10, 9),
        senses: "Темний зір 60 фт, пасивна Сприйнятливість 10",
        traits: [
          "Імунітет до некротичної шкоди, отрути та станів Страх/Отруєний.",
          "Гнилець (Putrid) накладає Параліч при влучанні по отруєному ворогу!"
        ],
        actions: [
          `Мультиатака (${Math.floor(lv / 2)} атаки): ${fmtMod(ctx.spellAtk)} влучання, 1d8..2d4 + 3 + ${lv} некротичної шкоди.`
        ]
      };
    },

    conjure_celestial_couatl: (ctx) => ({
      id: "conjure_celestial_couatl",
      name: "Небожитель: Коатль / Стовп світла (Conjure Celestial)",
      source: "Заклинання Виклик небожителя (Conjure Celestial)",
      type: "Середній небожитель [2014] / Небесний стовп [2024]",
      icon: "celestial",
      ac: 19,
      hp: "97 (13d8 + 39)",
      speed: "30 фт, Політ 90 фт",
      stats: makeStats(16, 20, 17, 18, 20, 18),
      senses: "Справжній зір 120 фт",
      traits: [
        "[2014]: Імунітет до прорицання, телепатія, Щит розуму, безкоштовне Мале відновлення і Благословення.",
        `[2024]: Небесний стовп 10×40 фт лікує союзників на 4d12 + ${ctx.spellMod} або б'є ворогів на 6d12 променистої шкоди (DC ${ctx.spellDc})!`
      ],
      actions: [
        "Укус (Коатль): +8 влучання, 1d6 + 5 колючої + СИЛ/СТА-сейв від отруєння/свідомості."
      ]
    }),

    animate_objects_construct: (ctx) => ({
      id: "animate_objects_construct",
      name: "Оживлені об'єкти (Animated Objects — 10 Крихітних [2014] / ПБ [2024])",
      source: "Заклинання Оживлення предметів (Animate Objects)",
      type: "Конструкт",
      icon: "construct",
      ac: "18 (Крихітний 2014) / 15 (2024)",
      hp: "20 (Крихітний 2014) / 10–40 (2024)",
      speed: "30 фт, Політ 30 фт",
      stats: makeStats(4, 18, 10, 3, 3, 1),
      senses: "Сліпий зір 30 фт",
      traits: [
        "[2014]: До 10 Крихітних предметів (10 ударів за Бонусну дію по +8, 1d4+4)!",
        `[2024]: До ${Math.max(1, ctx.spellMod)} об'єктів з атакою ${fmtMod(ctx.spellAtk)} і чистою силовою шкодою 1d4+3 / 1d8+3 / 2d6+5.`
      ],
      actions: [
        `Удар (Slam): +8 [2014] або ${fmtMod(ctx.spellAtk)} [2024], 1d4+4 або силова шкода.`
      ]
    }),

    steel_defender: (ctx) => {
      const artLvl = ctx.artificerLvl || 3;
      const hp = 2 + ctx.intMod + 5 * artLvl;
      return {
        id: "steel_defender",
        name: "Сталевий захисник (Steel Defender)",
        source: `Класовий компаньйон: Винахідник (Бойовий коваль) [рів. ${artLvl}]`,
        type: "Середній конструкт",
        icon: "construct",
        ac: 15 + (artLvl >= 15 ? 2 : 0),
        hp: `${hp} (2 + ІНТ + 5×рівень Винахідника)`,
        speed: "40 фт",
        stats: makeStats(14, 12, 14, 4, 10, 6),
        senses: "Темний зір 60 фт, пасивна Сприйнятливість 10 + 2×БМ",
        traits: [
          "Пильний (Vigilant): не може бути заскочений зненацька!",
          "Магія відновлення: Дією ремонтує себе на 2d8 + БМ (3/ДВ); Лагодження (Mending) лікує повністю на 2d6!"
        ],
        actions: [
          `Силовий удар (Force-Empowered Rend): ${fmtMod(ctx.spellAtk)} влучання, 1d8 + ${ctx.pb} силової шкоди.`,
          "Реакція Відхилення атаки (Deflect Attack): накладає Перешкоду на атаку по союзнику в 5 фт!"
        ]
      };
    },

    eldritch_cannon: (ctx) => {
      const artLvl = ctx.artificerLvl || 3;
      return {
        id: "eldritch_cannon",
        name: "Потайна гармата (Eldritch Cannon)",
        source: `Класова турель: Винахідник (Артилерист) [рів. ${artLvl}]`,
        type: "Малий або Крихітний магічний об'єкт",
        icon: "artificer",
        ac: 18,
        hp: `${5 * artLvl} (5×рівень Винахідника)`,
        speed: "15 фт (якщо на ніжках)",
        stats: makeStats(10, 10, 10, 10, 10, 10),
        senses: "Імунітет до отрути й психічної шкоди",
        traits: [
          "Активується вашою Бонусною дією щоходу (15 фт пересування + постріл)."
        ],
        actions: [
          `Вогнемет: конус 15 фт, DC ${ctx.spellDc} СПР, ${artLvl >= 9 ? "3d8" : "2d8"} вогнем.`,
          `Силова баліста: 120 фт, ${fmtMod(ctx.spellAtk)} влучання, ${artLvl >= 9 ? "3d8" : "2d8"} силової + поштовх 5 фт.`,
          `Захисник: роздає 1d8 + ${ctx.intMod} Тимчасових ХП усім союзникам у 10 фт щоходу!`
        ]
      };
    },

    ranger_companion: (ctx) => {
      const rLvl = ctx.rangerLvl || 3;
      return {
        id: "ranger_companion",
        name: "Первісний звір: Звір землі / Ворон BG3 (Beast of the Land)",
        source: `Класовий компаньйон: Повелитель звірів [рів. ${rLvl}]`,
        type: "Середній звір",
        icon: "beast",
        ac: 13 + ctx.pb,
        hp: `${5 + 5 * rLvl} (5 + 5×рівень Слідопита)`,
        speed: "40 фт, Лазіння 40 фт (або Політ 60 фт для Звіра неба / Ворона)",
        stats: makeStats(14, 14, 15, 8, 14, 11),
        senses: "Темний зір 60 фт",
        traits: [
          "Первісний зв'язок: додає ваш Бонус майстерності (+БМ) до всіх перевірок характеристик та рятівних кидків.",
          "У [BG3]: Гігантський павук (Павутина), Ворон (Сліпота і Темрява на 11-му!), Ведмідь (провокація)."
        ],
        actions: [
          `Розрив (Maul): ${fmtMod(ctx.spellAtk)} влучання, 1d8 + 2 + ${ctx.pb} рубаючої (+1d6 при розбігу 20 фт і збиття з ніг!).`
        ]
      };
    },

    drake_companion: (ctx) => {
      const rLvl = ctx.rangerLvl || 3;
      return {
        id: "drake_companion",
        name: "Драконячий супутник (Drake Companion)",
        source: `Класовий компаньйон: Драконій страж [рів. ${rLvl}]`,
        type: "Малий (на 7-му Середній, на 15-му Великий) дракон",
        icon: "dragonborn",
        ac: 14 + ctx.pb,
        hp: `${5 + 5 * rLvl}`,
        speed: "40 фт (Політ 40 фт на 7-му)",
        stats: makeStats(16, 12, 15, 8, 14, 8),
        senses: "Темний зір 60 фт, Імунітет до обраної стихії",
        traits: [
          "Впорскнуті удари (Infused Strikes): Реакцією додає 1d6 (2d6 на 15-му) стихійної шкоди до атаки союзника в 30 фт!"
        ],
        actions: [
          `Укус: +${3 + ctx.pb} влучання, 1d6 + ${ctx.pb} колючої + ${rLvl >= 7 ? "1d6" : "0"} стихійної шкоди.`
        ]
      };
    },

    druid_wild_shape: (ctx) => {
      const dLvl = ctx.druidLvl || 2;
      const isMoon = ctx.isMoonDruid;
      return {
        id: "druid_wild_shape",
        name: isMoon ? "Бойовий Дикий образ: Сововедмідь / Місячний звір (Owlbear / Moon Form)" : "Дикий образ Друїда (Wild Shape Form)",
        source: `Друїд [рів. ${dLvl}]`,
        type: "Звір / Монстр [BG3]",
        icon: "druid",
        ac: isMoon ? `${Math.max(15, 13 + ctx.wisMod)} (або форма звіра)` : "За формою звіра",
        hp: `[2024]: Тимчасові ХП = ${isMoon ? 3 * dLvl : dLvl} поверх ваших ${ctx.maxHp} ХП | [BG3/2014]: Окреме ХП форми (Сововедмідь ~65 ХП!)`,
        speed: "40 фт",
        stats: makeStats(20, 12, 17, 3, 12, 7),
        senses: "Темний зір 60 фт",
        traits: [
          "[2024]: Ви зберігаєте свій розум, можете говорити і кастувати заклинання Кола місяця у формі!",
          "[BG3]: Сововедмідь стрибає Бонусною дією (Crushing Flight) та збиває з ніг!"
        ],
        actions: [
          "Мультиатака (2 удари): 2d8 + 5 рубаючої (з Трактирним забіякою [BG3] +5 до влучання!)."
        ]
      };
    },

    wildfire_spirit: (ctx) => {
      const dLvl = ctx.druidLvl || 2;
      return {
        id: "wildfire_spirit",
        name: "Дух лісової пожежі (Wildfire Spirit)",
        source: `Друїд (Коло лісової пожежі) [рів. ${dLvl}]`,
        type: "Малий елементаль",
        icon: "elemental",
        ac: 13,
        hp: `${5 + 5 * dLvl}`,
        speed: "30 фт, Політ 30 фт",
        stats: makeStats(10, 14, 14, 13, 15, 11),
        senses: "Темний зір 60 фт, Імунітет до вогню",
        traits: [
          "Ідеальний командний телепорт Бонусною дією щоходу!"
        ],
        actions: [
          `Вогняне зерно (Flame Seed): ${fmtMod(ctx.spellAtk)} влучання, 60 фт, 1d6 + ${ctx.pb} вогню.`,
          `Вогняний телепорт (Fiery Teleportation): телепортує вас і союзників на 15 фт, завдаючи 1d6 + ${ctx.pb} вогню ворогам!`
        ]
      };
    },

    echo_knight_manifest: (ctx) => ({
      id: "echo_knight_manifest",
      name: "Прояв Відлуння (Manifest Echo)",
      source: "Підклас Воїн: Лицар відлуння (Echo Knight)",
      type: "Магічна напівпрозора копія (Об'єкт)",
      icon: "fighter",
      ac: 14 + ctx.pb,
      hp: "1 ХП (імунітет до всіх станів!)",
      speed: "30 фт (в усіх напрямках, включно з повітрям)",
      stats: makeStats(10, 10, 10, 10, 10, 10),
      senses: "Можна бачити й чути через Відлуння до 1000 фт (7-й рів.)",
      traits: [
        "Бонусна дія: створити Відлуння в 15 фт або помінятися з ним місцями за 15 фт руху!",
        "Ваші атаки ближнього бою можуть виходити з позиції Відлуння."
      ],
      actions: [
        "Вивільнення інкарнації (Unleash Incarnation): +1 додаткова атака з позиції Відлуння (мод. СТА разів на ДВ)!"
      ]
    }),

    shadow_hound: (ctx) => ({
      id: "shadow_hound",
      name: "Гончак лихого знамення (Hound of Ill Omen)",
      source: "Підклас Чародій: Тіньова магія (Shadow Magic)",
      type: "Середній монстр (Вовк тіні)",
      icon: "shadow",
      ac: 14,
      hp: `37 (Лютий вовк) + ${Math.floor(ctx.totalLevel / 2)} Тимчасових ХП`,
      speed: "50 фт",
      stats: makeStats(17, 15, 15, 3, 12, 7),
      senses: "Темний зір 60 фт",
      traits: [
        "Проходить крізь стіни й істот як крізь важку місцевість.",
        "Поки Гончак у 5 фт від обраної цілі — ціль має ПЕРЕШКОДУ на рятівні кидки проти ваших заклинань!"
      ],
      actions: [
        "Укус: +5 влучання, 2d6 + 3 колючої + СИЛ-сейв DC 13 або падіння ниць."
      ]
    }),

    hexblade_specter: (ctx) => ({
      id: "hexblade_specter",
      name: "Проклятий привид (Accursed Specter)",
      source: "Підклас Чаклун: Відьомський клинок (The Hexblade)",
      type: "Середня нежить",
      icon: "undead",
      ac: 12,
      hp: `22 + ${Math.floor((ctx.warlockLvl || 6) / 2)} Тимчасових ХП`,
      speed: "Політ 50 фт",
      stats: makeStats(1, 14, 11, 10, 10, 11),
      senses: "Темний зір 60 фт",
      traits: [
        "Імунітет до некротичної та отрутної шкоди, Безтілесний рух."
      ],
      actions: [
        `Висмоктування життя: +${4 + Math.max(0, ctx.chaMod)} влучання (бонус ХАР майстра!), 3d6 некротичної шкоди.`
      ]
    }),

    horn_berserkers: () => ({
      id: "horn_berserkers",
      name: "Воїни Валгалли: Духи берсерків (2d4+2 Берсерки)",
      source: "Магічний предмет: Ріг Валгалли (Horn of Valhalla — Brass)",
      type: "Середні духи (Людина-берсерк)",
      icon: "barbarian",
      ac: 13,
      hp: "67 (9d8 + 27) кожен!",
      speed: "30 фт",
      stats: makeStats(16, 12, 17, 9, 11, 9),
      senses: "Пасивна Сприйнятливість 10",
      traits: [
        "Безрозсудна атака (Reckless): автоматична Перевага на всі атаки!"
      ],
      actions: [
        "Велика сокира (Greataxe): +5 влучання, 1d12 + 3 рубаючої шкоди."
      ]
    }),

    simulacrum_clone: (ctx) => ({
      id: "simulacrum_clone",
      name: `Симулякр: Снігова копія ${ctx.charName} (Simulacrum)`,
      source: "Заклинання Симулякр (Simulacrum)",
      type: "Конструкт (точна копія персонажа на момент створення)",
      icon: "illusion",
      ac: ctx.ac,
      hp: `${Math.floor(ctx.maxHp / 2)} (50% від макс. ${ctx.maxHp} ХП, не лікується звичайно)`,
      speed: `${ctx.speed} фт`,
      stats: { ...ctx.stats },
      senses: "Усі чуття та володіння оригіналу, Save DC " + ctx.spellDc + ", Атака закл. " + fmtMod(ctx.spellAtk),
      traits: [
        "Має всі ваші класові вміння, риси та підготовлені заклинання, але комірки заклинань НЕ відновлюються на відпочинку.",
        "[2024]: Не може творити заклинання 8–9 рівня та не може створити іншого Симулякра (і копія не-Епічна)."
      ],
      actions: [
        `Власні дії в ваш хід: повний хід копії (може кастити заклинання рівнів 1–7, Save DC ${ctx.spellDc})!`
      ]
    }),

    arbor_titan: (ctx) => ({
      id: "arbor_titan",
      name: "Деревний титан (Arbor Titan) [Epic Form]",
      source: `Первородний (Primordial) — Жива магія [рів. ${ctx.totalLevel}]`,
      type: "Величезна Епічна рослина (Huge Epic Plant)",
      icon: "druid",
      ac: 22,
      hp: "527 (34d12 + 306)",
      speed: "50 фт",
      stats: makeStats(27, 10, 28, 14, 18, 6),
      senses: "Арборзір 60 фт (ігнорує невидимість не-рослин), Рятівні кидки: СИЛ +15, СТА +16, МУД +11",
      traits: [
        "Магічний захист: половина шкоди від заклять ≤5 кола та авто-успіх сейвів проти них.",
        "Імунітет до дробячої та колючої шкоди; Вразливість до вогню.",
        "Природний захисник: подвійна шкода спорудам; 50 дробячої шкоди об'єктам за півруху."
      ],
      actions: [
        "Мультиатака: 3 атаки по цілях.",
        "Удар (Slam): +15 влучання, досяжність 15 фт, 52 (8d10 + 8) дробячої шкоди.",
        "Лоза (Vine): +15 влучання, досяжність 25 фт, 22 (4d6 + 8) дробячої + захоплення."
      ]
    }),

    epic_familiar: (ctx) => ({
      id: "epic_familiar",
      name: "Епічний фамільяр (Epic Familiar)",
      source: `Володар (Overlord) — Епічний дар договору [рів. ${ctx.totalLevel}]`,
      type: "Крихітний небожитель / фея / ісчаддя",
      icon: "warlock",
      ac: 14 + Math.max(2, ctx.chaMod),
      hp: `${6 * ctx.totalLevel} (6 × рівень персонажа ${ctx.totalLevel})`,
      speed: "20 фт, Політ 60 фт",
      stats: makeStats(6, 18, 10, ctx.stats.int, ctx.stats.wis, ctx.stats.cha),
      senses: "Темний зір 120 фт, Опір кислоті, холоду, вогню, блискавці та немагічній зброї",
      traits: [
        "Магічний опір: і ви, і фамільяр маєте Епічну перевагу на сейви проти не-Епічних чарів!",
        "Спільні сейви: додає ваш модифікатор чаклування (" + fmtMod(ctx.chaMod) + ") до всіх своїх рятівних кидків."
      ],
      actions: [
        `Потайний розряд / Допомога: передає ваші закляття дотику та підсилює атаки (Save DC ${ctx.spellDc}).`
      ]
    }),

    elemental_titan: (ctx) => ({
      id: "elemental_titan",
      name: "Стихійний титан (Elemental Titan)",
      source: "Друїд: Коло симбіозу (Circle of Symbiosis) [Epic Legacy HH2]",
      type: "Великий / Величезний стихійний союзник",
      icon: "elemental",
      ac: 16 + Math.floor(ctx.pb / 2),
      hp: `${ctx.totalLevel * 12} (масштабується до Епічного рангу)`,
      speed: "40 фт (Політ / Плавання / Копання за стихією)",
      stats: makeStats(24, 14, 24, 10, 16, 10),
      senses: "Темний зір 120 фт, Імунітет до своєї стихії",
      traits: [
        "Спільний біль (Shared Pain): перехоплює частину шкоди Друїда і ділить чуття на нескінченній відстані."
      ],
      actions: [
        `Титанічний стихійний удар: ${fmtMod(ctx.spellAtk)} влучання, 4d10 + ${ctx.pb} стихійної шкоди.`
      ]
    }),

    divine_companion_entity: (ctx) => ({
      id: "divine_companion_entity",
      name: "Божественний супутник (Divine Companion)",
      source: "Епічне заклинання I рангу: Божественний супутник (Вознесений)",
      type: "Мала божественна сутність",
      icon: "celestial",
      ac: "Невразливий (чиста божественна сутність)",
      hp: "Не може бути пораненим або примусово переміщеним",
      speed: "Політ 60 фт (супроводжує кастера)",
      stats: makeStats(20, 20, 20, 20, 24, 24),
      senses: "Істинний зір 120 фт, телепатія 1 миля",
      traits: [
        "Маніфестація Вознесеного: підсилює обрану характеристику божественною аурою та підтримує союзників без ризику загибелі."
      ],
      actions: [
        `Святий імпульс: підсилення Божественної іскри або зняття ефекту в радіусі 30 фт (Save DC ${ctx.spellDc}).`
      ]
    }),

    transmobile_siege_machine: (ctx) => {
      const archLvl = Math.max(1, ctx.epicClassLvls?.artificer || (ctx.totalLevel > 20 ? ctx.totalLevel - 20 : 1));
      return {
        id: "transmobile_siege_machine",
        name: "Трансмобільна облогова машина (Transmobile Siege Machine)",
        source: `Фантастична машина Арканіка [Арканік рів. ${archLvl}]`,
        type: "Великий об'єкт-артефакт (складається в ранець 40 фнт)",
        icon: "artificer",
        ac: ctx.spellDc,
        hp: `${20 * ctx.totalLevel} (20 × рівень персонажа)`,
        speed: "Стаціонарна / Розкладається Дією",
        stats: makeStats(26, 8, 22, 10, 10, 6),
        senses: "Імунітет до отрути, психічної та немагічної фізичної шкоди; нечутлива до Antimagic Field",
        traits: [
          "Spellstrike (Магічний залп): союзник може зарядити в машину закляття з дистанцією ≠ На себе, щоб вистрілити ним на 2000 фт!",
          "З Артилеристом (Майстер облоги 26 р.): ваша 1 Дія рахується як 4 дії екіпажу (завантаження + наведення + постріл за 1 хід!)."
        ],
        actions: [
          `Облоговий залп (Launch): ${fmtMod(ctx.spellAtk)} влучання, дальність 1000/2000 фт, зона 10×10 фт, ${3 * archLvl}d12 дробячої шкоди!`,
          `Spellstrike: випускає заряджене закляття на 2000 фт (Save DC ${ctx.spellDc}).`
        ]
      };
    },

    kraken_leviathan: (ctx) => ({
      id: "kraken_leviathan",
      name: "Древній Кракен Безодні (Elder Kraken Sovereign)",
      source: "Епічне заклинання III рангу: Випустити Кракена (Release the Kraken)",
      type: "Колосальний монстр (Гаргантюа — Титан)",
      icon: "elemental",
      ac: 20,
      hp: "472 (27d20 + 189)",
      speed: "20 фт, Плавання 60 фт",
      stats: makeStats(30, 11, 25, 22, 18, 20),
      senses: "Справжній зір 120 фт, Імунітет до електрики та немагічної зброї",
      traits: [
        "Легендарний спротив (3/день) та Облоговий монстр (подвійна шкода спорудам).",
        "Підкорений волі Первородного протягом 1 години."
      ],
      actions: [
        "Мультиатака: 3 удари щупальцями (досяжність 30 фт, +17, 3d6+10 + захоплення).",
        "Буря блискавок: 3 удари блискавкою по 4d10 електрики (Сл 23 СПР)."
      ]
    }),

    grand_summons_avatar: (ctx) => ({
      id: "grand_summons_avatar",
      name: "Планарний Аватар Великого Виклику (Grand Summons Avatar)",
      source: "Секретне закляття Архімага III рангу †: Великий виклик (Grand Summons)",
      type: "Величезний Епічний небожитель / конструкт / елементаль",
      icon: "magic",
      ac: Math.max(22, ctx.spellDc - 3),
      hp: `${ctx.totalLevel * 16} (Епічне масштабування)`,
      speed: "50 фт, Політ 90 фт (зависання)",
      stats: makeStats(28, 20, 26, 20, 22, 22),
      senses: "Істинний зір 120 фт, Опір усій не-Арканній шкоді",
      traits: [
        "Незламна магічна форма: Епічна перевага на рятівні кидки проти всіх заклять."
      ],
      actions: [
        `Арканне знищення (2 удари): ${fmtMod(ctx.spellAtk)} влучання, 6d10 + ${ctx.pb} Арканної (істинної) шкоди.`
      ]
    }),

    army_of_darkness_legion: (ctx) => ({
      id: "army_of_darkness_legion",
      name: "Легіон Армії Темряви (Army of Darkness Legion)",
      source: "Епічне заклинання II рангу: Армія темряви (Army of Darkness)",
      type: "Гаргантюа орда Епічної нежиті (сотні скелетів, примар і рицарів)",
      icon: "undead",
      ac: 19,
      hp: "650 (Колективний пул орди)",
      speed: "40 фт",
      stats: makeStats(22, 16, 22, 12, 14, 16),
      senses: "Темний зір 120 фт, Імунітет до отрути, некротики та страху",
      traits: [
        "Нескінченний натиск: займає величезну зону поля бою, накриваючи ворожі ряди градом стріл і клинків."
      ],
      actions: [
        `Знищувальний залп орди: кожен ворог у зоні 30 фт проходить сейв (DC ${ctx.spellDc}) або отримує 12d10 рубаючої/некротичної шкоди.`
      ]
    })
  };

  function collectCharacterSummons(state, sheet) {
    const summons = [];
    const seen = new Set();
    const add = (key, ctx) => {
      if (seen.has(key) || !SUMMON_TEMPLATES[key]) return;
      seen.add(key);
      summons.push(SUMMON_TEMPLATES[key](ctx));
    };

    const classCounts = sheet.classCounts || {};
    const pureCounts = sheet.pureClassCounts || {};
    const epicClassLvls = sheet.epicClassLvls || {};
    const wizNecroLvl = sheet.levelBreakdown
      .filter(l => l.cls.id === "wizard" && l.subclass && (l.subclass.includes("Necromancy") || l.subclass.includes("некроман")))
      .reduce((acc, l) => Math.max(acc, classCounts[`wizard:${l.edition}`] || 0), 0);
    const artLvl = Math.max(classCounts["artificer:r2014"] || 0, classCounts["artificer:r2024"] || 0, pureCounts.artificer || 0);
    const rangerLvl = pureCounts.ranger || 0;
    const druidLvl = pureCounts.druid || 0;
    const warlockLvl = pureCounts.warlock || 0;

    let maxSpellLvl = 1;
    for (let i = 8; i >= 0; i--) {
      if (sheet.spellSlots[i] > 0) {
        maxSpellLvl = i + 1;
        break;
      }
    }
    if (sheet.pactSlots && sheet.pactSlots.level > maxSpellLvl) {
      maxSpellLvl = sheet.pactSlots.level;
    }

    const isMoonDruid = sheet.levelBreakdown.some(l => l.cls.id === "druid" && l.subclass && l.subclass.includes("Moon"));

    const ctx = {
      charName: state.name || "Персонаж",
      totalLevel: sheet.totalLevel,
      pb: sheet.pb,
      ac: sheet.ac,
      maxHp: sheet.maxHp,
      speed: sheet.speed,
      stats: sheet.stats,
      intMod: sheet.mods.int,
      wisMod: sheet.mods.wis,
      chaMod: sheet.mods.cha,
      spellMod: sheet.mods[sheet.primarySpellStat],
      spellDc: sheet.spellSaveDc,
      spellAtk: sheet.spellAttackBonus,
      maxSpellLvl,
      necroWizardLvl: wizNecroLvl,
      artificerLvl: artLvl,
      rangerLvl,
      druidLvl,
      warlockLvl,
      epicClassLvls,
      isMoonDruid
    };

    const spells = new Set(state.spellsKnown || []);
    if (spells.has("find_familiar")) {
      add("familiar_owl", ctx);
    }
    if (spells.has("find_steed") || (pureCounts.paladin || 0) >= 5) {
      add("steed_celestial", ctx);
    }
    if (spells.has("find_greater_steed")) add("greater_steed_pegasus", ctx);
    if (spells.has("animate_dead") || wizNecroLvl >= 6) {
      add("animate_dead_skeleton", ctx);
      add("animate_dead_zombie", ctx);
    }
    if (spells.has("conjure_animals")) add("conjure_animals_spirit", ctx);
    if (spells.has("conjure_minor_elementals")) add("minor_elementals_azer", ctx);
    if (spells.has("conjure_elemental")) add("elemental_myrmidon", ctx);
    if (spells.has("summon_fey")) add("summon_fey", ctx);
    if (spells.has("summon_undead")) add("summon_undead", ctx);
    if (spells.has("conjure_celestial")) add("conjure_celestial_couatl", ctx);
    if (spells.has("animate_objects")) add("animate_objects_construct", ctx);
    if (spells.has("simulacrum")) add("simulacrum_clone", ctx);

    // Підкласи / класи
    if (druidLvl >= 2) {
      add("druid_wild_shape", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Wildfire"))) {
      add("wildfire_spirit", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Battle Smith"))) {
      add("steel_defender", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Artillerist"))) {
      add("eldritch_cannon", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Beast Master"))) {
      add("ranger_companion", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Drakewarden"))) {
      add("drake_companion", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Echo Knight"))) {
      add("echo_knight_manifest", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Shadow Magic")) && (pureCounts.sorcerer || 0) >= 6) {
      add("shadow_hound", ctx);
    }
    if (sheet.levelBreakdown.some(l => l.subclass && l.subclass.includes("Hexblade")) && warlockLvl >= 6) {
      add("hexblade_specter", ctx);
    }

    // Предмети
    if (sheet.invEntries.some(e => e.data && e.data.id === "horn_of_valhalla")) {
      add("horn_berserkers", ctx);
    }
    if (sheet.invEntries.some(e => e.data && e.data.id === "fm_transmobile_siege")) {
      add("transmobile_siege_machine", ctx);
    }

    // Епічні класи, підкласи та Епічні заклинання (21–30 р.)
    if ((epicClassLvls.druid || 0) >= 1) add("arbor_titan", ctx);
    if ((epicClassLvls.warlock || 0) >= 1) add("epic_familiar", ctx);
    if (sheet.levelBreakdown.some(l => l.subclass && (l.subclass.includes("Symbiosis") || l.subclass.includes("симбіозу")))) {
      add("elemental_titan", ctx);
    }
    if (spells.has("epic_divine_companion")) add("divine_companion_entity", ctx);
    if (spells.has("epic_release_the_kraken")) add("kraken_leviathan", ctx);
    if (spells.has("epic_grand_summons")) add("grand_summons_avatar", ctx);
    if (spells.has("epic_army_of_darkness")) add("army_of_darkness_legion", ctx);

    return summons;
  }

  root.TRINITY_SUMMONS = {
    SUMMON_TEMPLATES,
    collectCharacterSummons
  };
})(typeof window !== "undefined" ? window : globalThis);
