// Кодекс Триєдності: D&D 2014 × D&D 2024 × Baldur's Gate 3
// Єдина стандартизована локалізація: Українська назва (English Name)
// Без вимог характеристик для мультикласування (правило Baldur's Gate 3)

(function (root) {
  "use strict";

  const STATS_LIST = [
    { id: "str", short: "СИЛ", name: "Сила (Strength)" },
    { id: "dex", short: "СПР", name: "Спритність (Dexterity)" },
    { id: "con", short: "СТА", name: "Статура (Constitution)" },
    { id: "int", short: "ІНТ", name: "Інтелект (Intelligence)" },
    { id: "wis", short: "МУД", name: "Мудрість (Wisdom)" },
    { id: "cha", short: "ХАР", name: "Харизма (Charisma)" }
  ];

  const SKILLS_LIST = [
    { id: "athletics", stat: "str", name: "Атлетика (Athletics)" },
    { id: "acrobatics", stat: "dex", name: "Акробатика (Acrobatics)" },
    { id: "sleight_of_hand", stat: "dex", name: "Спритність рук (Sleight of Hand)" },
    { id: "stealth", stat: "dex", name: "Скритність (Stealth)" },
    { id: "arcana", stat: "int", name: "Магія (Arcana)" },
    { id: "history", stat: "int", name: "Історія (History)" },
    { id: "investigation", stat: "int", name: "Розслідування (Investigation)" },
    { id: "nature", stat: "int", name: "Природа (Nature)" },
    { id: "religion", stat: "int", name: "Релігія (Religion)" },
    { id: "animal_handling", stat: "wis", name: "Догляд за тваринами (Animal Handling)" },
    { id: "insight", stat: "wis", name: "Проникливість (Insight)" },
    { id: "medicine", stat: "wis", name: "Медицина (Medicine)" },
    { id: "perception", stat: "wis", name: "Сприйнятливість (Perception)" },
    { id: "survival", stat: "wis", name: "Виживання (Survival)" },
    { id: "deception", stat: "cha", name: "Обман (Deception)" },
    { id: "intimidation", stat: "cha", name: "Залякування (Intimidation)" },
    { id: "performance", stat: "cha", name: "Виступ (Performance)" },
    { id: "persuasion", stat: "cha", name: "Переконання (Persuasion)" }
  ];

  const FIGHTING_STYLES = [
    { id: "archery", name: "Стрільба (Archery)", desc: "+2 до кидків атаки далекобійною зброєю." },
    { id: "defense", name: "Оборона (Defense)", desc: "+1 до Класу броні (Armor Class) при носінні обладунків." },
    { id: "dueling", name: "Дуелянт (Dueling)", desc: "+2 до шкоди одноручною зброєю без іншої зброї в руці." },
    { id: "great_weapon", name: "Бій великою зброєю (Great Weapon Fighting)", desc: "Перекид 1 та 2 на кубиках шкоди (2024: мінімум 3) дворучною зброєю." },
    { id: "protection", name: "Захист (Protection)", desc: "Реакцією щитом накладає перешкоду на атаку по союзнику поруч." },
    { id: "two_weapon", name: "Бій двома зброями (Two-Weapon Fighting)", desc: "Додає модифікатор характеристики до шкоди додаткової атаки легкою зброєю." },
    { id: "blind_fighting", name: "Сліпий бій (Blind Fighting)", desc: "Сліпий зір 10 фт." },
    { id: "interception", name: "Перехоплення (Interception)", desc: "Реакцією зменшує шкоду по союзнику на 1d10 + Бонус майстерності (Proficiency Bonus)." },
    { id: "thrown_weapon", name: "Метальна зброя (Thrown Weapon Fighting)", desc: "+2 до шкоди метальною зброєю та вільне вихоплення при атаці." },
    { id: "unarmed_fighting", name: "Беззбройний бій (Unarmed Fighting)", desc: "Беззбройний удар (Unarmed Strike) завдає 1d6 (або 1d8 двома вільними руками) + 1d4 схопленій цілі." }
  ];

  const WEAPON_MASTERIES = {
    cleave: "Розсікання (Cleave): 1/хід удар по сусідній цілі в 5 фт (лише кубик зброї).",
    graze: "Дотик (Graze): при промаху завдає шкоду рівну модифікатору характеристики атаки.",
    nick: "Легкий дотик (Nick): переносить додаткову атаку легкої зброї в основну дію (1/хід).",
    push: "Поштовх (Push): відштовхує ціль розміру до Великого на 10 фт.",
    sap: "Ослаблення (Sap): ціль отримує перешкоду на свій наступний кидок атаки.",
    slow: "Сповільнення (Slow): зменшує швидкість цілі на 10 фт до початку вашого ходу.",
    topple: "Збиття з ніг (Topple): рятівний кидок Статури або стан Лежачий (Prone).",
    vex: "Дратівливість (Vex): дає перевагу на ваш наступний кидок атаки по цій цілі."
  };

  // Таблиці старту з вищого рівня (1–30: D&D 2024 DMG / D&D 2014 DMG / BG3 Епік / Epic Legacy 21–30)
  const STARTING_TIERS = {
    trinity_2024: {
      id: "trinity_2024",
      name: "D&D 2024 / Кодекс Триєдності (1–30 Стандарт)",
      tiers: [
        { min: 1, max: 1, label: "Рівень 1 (Початковий)", baseGold: 0, diceCount: 0, diceMult: 0, avgBonus: 0, items: {} },
        { min: 2, max: 4, label: "Рівні 2–4 (Місцеві герої)", baseGold: 0, diceCount: 0, diceMult: 0, avgBonus: 0, items: { common: 1 } },
        { min: 5, max: 10, label: "Рівні 5–10 (Герої королівства)", baseGold: 500, diceCount: 1, diceMult: 25, avgBonus: 138, items: { common: 1, uncommon: 1 } },
        { min: 11, max: 16, label: "Рівні 11–16 (Майстри королівства)", baseGold: 5000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { common: 2, uncommon: 3, rare: 1 } },
        { min: 17, max: 20, label: "Рівні 17–20 (Майстри світу)", baseGold: 20000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { common: 2, uncommon: 4, rare: 3, very_rare: 1 } },
        { min: 21, max: 24, label: "Рівні 21–24 (Епічний ярус)", baseGold: 50000, diceCount: 2, diceMult: 500, avgBonus: 5500, items: { uncommon: 4, rare: 4, very_rare: 3, legendary: 1 } },
        { min: 25, max: 28, label: "Рівні 25–28 (Легендарний ярус)", baseGold: 120000, diceCount: 4, diceMult: 1000, avgBonus: 22000, items: { rare: 4, very_rare: 4, legendary: 2, artifact: 1 } },
        { min: 29, max: 30, label: "Рівні 29–30 (Фінальний ярус)", baseGold: 250000, diceCount: 5, diceMult: 2000, avgBonus: 55000, items: { very_rare: 4, legendary: 3, artifact: 2 } }
      ]
    },
    dmg2014_high: {
      id: "dmg2014_high",
      name: "DMG 2014 — Висока магія + Епік (1–30)",
      tiers: [
        { min: 1, max: 4, label: "Рівні 1–4", baseGold: 0, diceCount: 0, diceMult: 0, avgBonus: 0, items: {} },
        { min: 5, max: 10, label: "Рівні 5–10", baseGold: 500, diceCount: 1, diceMult: 25, avgBonus: 138, items: { uncommon: 1 } },
        { min: 11, max: 16, label: "Рівні 11–16", baseGold: 5000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { uncommon: 3, rare: 1 } },
        { min: 17, max: 20, label: "Рівні 17–20", baseGold: 20000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { uncommon: 3, rare: 2, very_rare: 1 } },
        { min: 21, max: 24, label: "Рівні 21–24 (Епічний)", baseGold: 50000, diceCount: 2, diceMult: 500, avgBonus: 5500, items: { uncommon: 4, rare: 3, very_rare: 2, legendary: 1 } },
        { min: 25, max: 28, label: "Рівні 25–28 (Легендарний)", baseGold: 120000, diceCount: 4, diceMult: 1000, avgBonus: 22000, items: { rare: 4, very_rare: 3, legendary: 2, artifact: 1 } },
        { min: 29, max: 30, label: "Рівні 29–30 (Фінальний)", baseGold: 250000, diceCount: 5, diceMult: 2000, avgBonus: 55000, items: { very_rare: 4, legendary: 3, artifact: 2 } }
      ]
    },
    dmg2014_std: {
      id: "dmg2014_std",
      name: "DMG 2014 — Стандартна магія + Епік (1–30)",
      tiers: [
        { min: 1, max: 10, label: "Рівні 1–10", baseGold: 500, diceCount: 1, diceMult: 25, avgBonus: 138, items: {} },
        { min: 11, max: 16, label: "Рівні 11–16", baseGold: 5000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { uncommon: 2 } },
        { min: 17, max: 20, label: "Рівні 17–20", baseGold: 20000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { uncommon: 2, rare: 1 } },
        { min: 21, max: 24, label: "Рівні 21–24 (Епічний)", baseGold: 40000, diceCount: 2, diceMult: 500, avgBonus: 5500, items: { uncommon: 3, rare: 2, very_rare: 1 } },
        { min: 25, max: 28, label: "Рівні 25–28 (Легендарний)", baseGold: 100000, diceCount: 3, diceMult: 1000, avgBonus: 16500, items: { rare: 3, very_rare: 2, legendary: 1, artifact: 1 } },
        { min: 29, max: 30, label: "Рівні 29–30 (Фінальний)", baseGold: 200000, diceCount: 4, diceMult: 2000, avgBonus: 44000, items: { very_rare: 3, legendary: 2, artifact: 1 } }
      ]
    },
    bg3_epic: {
      id: "bg3_epic",
      name: "Епічний режим BG3 × Epic Legacy (1–30 Високий лут)",
      tiers: [
        { min: 1, max: 1, label: "Рівень 1", baseGold: 0, diceCount: 0, diceMult: 0, avgBonus: 0, items: {} },
        { min: 2, max: 4, label: "Рівні 2–4 (Акт 1)", baseGold: 300, diceCount: 1, diceMult: 20, avgBonus: 110, items: { common: 1, uncommon: 1 } },
        { min: 5, max: 10, label: "Рівні 5–10 (Акт 2)", baseGold: 1200, diceCount: 1, diceMult: 50, avgBonus: 275, items: { common: 1, uncommon: 2, rare: 1 } },
        { min: 11, max: 16, label: "Рівні 11–16 (Акт 3)", baseGold: 6000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { common: 2, uncommon: 3, rare: 2, very_rare: 1 } },
        { min: 17, max: 20, label: "Рівні 17–20 (Фінал BG3)", baseGold: 25000, diceCount: 1, diceMult: 250, avgBonus: 1375, items: { common: 2, uncommon: 4, rare: 3, very_rare: 2, legendary: 1 } },
        { min: 21, max: 24, label: "Рівні 21–24 (Епік Нексус)", baseGold: 65000, diceCount: 2, diceMult: 1000, avgBonus: 11000, items: { uncommon: 4, rare: 4, very_rare: 3, legendary: 2 } },
        { min: 25, max: 28, label: "Рівні 25–28 (Легендарний Нексус)", baseGold: 150000, diceCount: 4, diceMult: 1000, avgBonus: 22000, items: { rare: 4, very_rare: 4, legendary: 3, artifact: 2 } },
        { min: 29, max: 30, label: "Рівні 29–30 (Апофеоз 30 р.)", baseGold: 300000, diceCount: 5, diceMult: 2000, avgBonus: 55000, items: { very_rare: 4, legendary: 4, artifact: 3 } }
      ]
    }
  };

  const axioms = [
    {
      id: "axiom-1",
      num: "I",
      title: "Редакційні класи — окремі класи (без вимог BG3)",
      tag: "Мультикласування",
      color: "gold",
      summary: "Воїн (Fighter) [2014], Воїн (Fighter) [2024] та Воїн (Fighter) [BG3] — три незалежні класи. Усі вимоги 13 у характеристиках для мультикласу скасовано, як у Baldur's Gate 3.",
      details: "Перший клас на 1-му рівні дає повні володіння та рятівні кидки. Кожен наступний (навіть інша редакція того ж класу) дає стандартні мультикласові володіння та класові вміння 1-го рівня без обмежень за характеристиками."
    },
    {
      id: "axiom-2",
      num: "II",
      title: "Незалежність рис + Правило Ідентичності",
      tag: "Синхронізація умінь",
      color: "crimson",
      summary: "Риси, вміння та заклинання різних редакцій вважаються різними сутностями. Якщо два вміння абсолютно ідентичні за базовою механікою — вони НЕ діють одночасно.",
      details: "Приклади ідентичності, що не складаються: Додаткова атака (Extra Attack), Беззбройний захист (Unarmored Defense), Ухилення (Evasion), однаковий Бойовий стиль (Fighting Style), Аура захисту (Aura of Protection), Міцний (Tough) та дубльовані ефекти заклинань."
    },
    {
      id: "axiom-3",
      num: "III",
      title: "Вільна магія BG3 (Без ліміту за хід)",
      tag: "Магічна економіка",
      color: "emerald",
      summary: "Повністю знято обмеження 2014 (бонусне заклинання + замовляння) та 2024 (1 комірка за хід). Можна творити скільки завгодно заклинань 1+ рівня за хід, поки є Дії та комірки.",
      details: "Єдиний виняток — буквальний текст Пориву дій (Action Surge) [2024], який прямо забороняє Магічну дію (Magic Action). Версії Пориву дій (Action Surge) [2014] і [BG3] дозволяють творити заклинання."
    },
    {
      id: "axiom-4",
      num: "IV",
      title: "Гібридна економіка дій",
      tag: "Тактика бою",
      color: "azure",
      summary: "Зілля на себе, Стрибок (+10 фт), Поштовх (Shove 1/хід) та Занурення зброї (Dip +1d4) доступні Бонусною дією (Bonus Action). Злодій (Thief) [BG3] 3-го рівня дає 2-гу Бонусну дію.",
      details: "Друга Бонусна дія від Швидких рук (Fast Hands) [BG3] не дублюється іншими джерелами додаткової Бонусної дії. Кидок сплеш-зілля на 5 фт виконується Дією або заміною однієї атаки."
    },
    {
      id: "axiom-5",
      num: "V",
      title: "Зведення комірок та спільних пулів",
      tag: "Баланс ресурсів",
      color: "gold",
      summary: "Звичайні комірки сумуються через єдину таблицю: [2024] напів-заклиначі та Винахідник (Artificer) дають ceil(рівень/2), а [2014]/[BG3] напів-заклиначі — floor(рівень/2). Усі Чаклуни (Warlock) сумують рівні для Магії договору (Pact Magic).",
      details: "Це запобігає експлойту з 6 комірок короткого відпочинку від 3×Чаклун 2. Пули Люті, Божественного каналу, Дикого образу й Натхнення барда беруть максимум, а Ци/Фокус та Очки чародійства сумуються лінійно."
    },
    {
      id: "axiom-6",
      num: "VI",
      title: "Старт з вищого рівня, формули середнього та стани",
      tag: "Прогресія і світ",
      color: "emerald",
      summary: "При створенні з 2–30 рівня додаються стартові магічні предмети, реліквії та золото за таблицями DMG/Epic Legacy. Для ХП і золота доступні формули середнього або кидки кубиків.",
      details: "Виснаження (Exhaustion) працює за шкалою 2024 (−2 до кидків d20 і −5 фт швидкості за рівень). Поверхні та стан Мокрий (Wet) діють за правилами BG3 (вразливість до Електрики/Холоду та опір до Вогню)."
    },
    {
      id: "axiom-7",
      num: "VII",
      title: "Епічні престиж-класи (21–30) та ліміт характеристик 30",
      tag: "Epic Legacy (21–30)",
      color: "gold",
      summary: "На рівнях 21–30 відкрито 13 Епічних престиж-класів (без вимоги 20 рівнів в одному класі!). Бонус майстерності росте до +8 (+9 з Парагоном), а характеристики — до 30.",
      details: "Кожен Епічний клас дає +1 додатковий рятівний кидок на 21-му рівні, Епічні ІРП (21/23/25/27/29 р.), Епічні риси (21/25/29 р.) та Епічне вміння підкласу на 26-му рівні (офіційне з Epic Legacy або адаптація Кодексу Триєдності)."
    },
    {
      id: "axiom-8",
      num: "VIII",
      title: "Епічна магія I–III рангу, Реліквії та Вільний каст",
      tag: "Епічна магія",
      color: "crimson",
      summary: "Епічні заклинання I–III рангу мають окремі слоти (або ентропію/іскри) і НЕ блокують вільну магію BG3. Хрестоносець та Арканік відкривають 6–9 кола до 30 рівня.",
      details: "Реліквії доступні лише Епічним персонажам (21+) і незламні не-Божественною силою. Симулякр обмежений не-Епічною копією (до 20 рівня), щоб зберегти баланс Епічної кампанії."
    }
  ];

  const rulesMatrix = [
    {
      id: "spell-cap",
      category: "magic",
      title: "Заклинання за один хід",
      r2014: "Заклинання Бонусною дією блокує Дію: лише замовляння (cantrip). Порив дій (Action Surge) дозволяє два рівневі заклинання.",
      r2024: "Максимум 1 заклинання з витратою комірки за весь хід (включно з Поривом дій та Реакцією у свій хід).",
      bg3: "Немає ліміту! Дія + Бонусна дія + Прискорення (Haste) + Порив дій (Action Surge) можуть бути заклинаннями зі слотами.",
      verdict: "Вільна магія (BG3): Жодних обмежень на кількість заклинань зі слотами за хід. Єдиний виняток — Порив дій (Action Surge) [2024] (забороняє Магічну дію).",
      verdictType: "free"
    },
    {
      id: "multiclass-reqs",
      category: "character",
      title: "Вимоги характеристик для мультикласу",
      r2014: "Потрібно 13 у ключових характеристиках старого і нового класів.",
      r2024: "Збережено вимогу 13 у характеристиках.",
      bg3: "Вимоги характеристик повністю ВІДСУТНІ — можна вільно мультикласувати з будь-якими статами.",
      verdict: "Правило BG3: Вимоги характеристик для мультикласування повністю скасовано для всіх 13 класів усіх редакцій.",
      verdictType: "free"
    },
    {
      id: "higher-level-start",
      category: "character",
      title: "Старт з вищого рівня (2–20) та формула середнього",
      r2014: "DMG с. 38: стартове золото (500 / 5000 / 20000 + кубики) + магічні предмети за рівнем магії світу.",
      r2024: "PHB/DMG 2024: 2–4 (1 Звичайний), 5–10 (638 зм + 1 Звичайний, 1 Незвичайний), 11–16 (6375 зм + 2 Зв., 3 Незв., 1 Рідкісний), 17–20 (21375 зм + 2 Зв., 4 Незв., 3 Рідк., 1 Дуже рідкісний).",
      bg3: "Прогресія Актів 1–3 із високою кількістю магічних предметів і можливістю перевдягання.",
      verdict: "Конструктор підтримує всі 4 режими старту (2024 Стандарт, DMG 2014 Висока/Стандартна магія, Епік BG3) з вибором середньої формули або кидка кубиків для ХП та золота.",
      verdictType: "hybrid"
    },
    {
      id: "initiative",
      category: "combat",
      title: "Ініціатива (Initiative) та Пильний (Alert)",
      r2014: "d20 + СПР. Пильний (Alert) дає +5 до Ініціативи та імунітет до зненацька.",
      r2024: "d20 + СПР. Пильний (Alert) [Origin] дає +БМ та обмін ініціативою із союзником.",
      bg3: "d4 + СПР. Пильний (Alert) дає +5 до d4 та імунітет до зненацька.",
      verdict: "Стандарт столу: d20 + СПР (Пильний [2014/BG3] не стакаються між собою, але стакаються з Пильний [2024] +БМ). Опція: «Турбо BG3» на d4 + СПР.",
      verdictType: "hybrid"
    },
    {
      id: "weapon-tech",
      category: "combat",
      title: "Збройова майстерність [2024] vs Збройові дії [BG3]",
      r2014: "Зброя не має вбудованих прийомів чи властивостей майстерності.",
      r2024: "Збройова майстерність (Weapon Mastery) працює пасивно при кожній атаці (від класу).",
      bg3: "Збройові дії (Weapon Actions) — активні прийоми 1/КВ за наявності володіння зброєю.",
      verdict: "Сумісні як два шари: володіння дає Збройову дію (Weapon Action) [BG3] 1/КВ, а класова майстерність [2024] — пасивний ефект. При однаковому стані в 1 ударі — один рятівний кидок.",
      verdictType: "free"
    },
    {
      id: "bonus-actions",
      category: "combat",
      title: "Зілля, Стрибок, Поштовх, Занурення",
      r2014: "Зілля — Дія. Поштовх — заміна атаки (змагальна Атлетика). Занурення відсутнє.",
      r2024: "Зілля на себе — Бонусна дія. Поштовх — через Беззбройний удар (рятівний кидок СИЛ/СПР).",
      bg3: "Зілля, Стрибок (+дистанція), Поштовх та Занурення зброї (+1d4) — Бонусна дія. Кидок зілля — Дія.",
      verdict: "Гібрид BG3 + 2024: Зілля на себе, Стрибок, Занурення та Поштовх (1/хід) доступні Бонусною дією. Кидок сплеш-зілля (5 фт) — Дія або заміна атаки.",
      verdictType: "hybrid"
    },
    {
      id: "grappling",
      category: "combat",
      title: "Захоплення (Grappling)",
      r2014: "Атлетика атакуючого проти Атлетики або Акробатики цілі (заміна 1 атаки).",
      r2024: "Рятівний кидок СИЛ або СПР проти 8 + СИЛ + БМ (через Беззбройний удар). Схоплений має перешкоду по інших.",
      bg3: "Класичне захоплення відсутнє — замінене активним Поштовхом та поверхнями контролю.",
      verdict: "Механіка залежить від джерела: Беззбройний удар (Unarmed Strike) [2024] викликає рятівний кидок, вміння [2014] — змагальну перевірку.",
      verdictType: "hybrid"
    },
    {
      id: "rests",
      category: "rests",
      title: "Короткий та Довгий відпочинок",
      r2014: "КВ = 1 год (Кістки здоров'я). ДВ = 8 год (відновлює половину Кісток здоров'я).",
      r2024: "КВ = 1 год; Молитва зцілення (Prayer of Healing) дає ефект КВ за 10 хв. ДВ відновлює ВСІ Кістки здоров'я.",
      bg3: "КВ = миттєво (2/ДВ, лікує 50% ХП). Пісня відпочинку (Song of Rest) Барда дає 3-й КВ.",
      verdict: "Базово КВ = 1 год, ДВ відновлює всі Кістки здоров'я [2024]. Перші 2 КВ за день можна брати в прискореному режимі (10 хв). Ліміт: 3 КВ/ДВ.",
      verdictType: "hybrid"
    },
    {
      id: "divine-smite",
      category: "magic",
      title: "Божественна кара (Divine Smite)",
      r2014: "Без витрати дії! Можна накладати на кожну рукопашну атаку зброєю за хід.",
      r2024: "Заклинання 1-го рівня (Бонусна дія після влучання, 1/хід, 1/ДВ безкоштовно, працює беззбройно).",
      bg3: "Реакція при влучанні без витрати Бонусної дії (можна на кожну атаку в ході).",
      verdict: "Залежить від класу: Паладин [2014/BG3] карає без БД на кожну атаку; Паладин [2024] — через БД-заклинання. На один удар не можна накласти два однакових ефекти.",
      verdictType: "strict"
    },
    {
      id: "haste",
      category: "magic",
      title: "Прискорення (Haste)",
      r2014: "+2 КБ, перевага СПР, ×2 рух, +1 обмежена Дія (1 атака, Ривок, Відхід, Ховання, Предмет). Без заклинань.",
      r2024: "Ідентично 2014 (1 збройова атака, без Магічної дії).",
      bg3: "+2 КБ, перевага СПР, ×2 рух, +1 ПОВНА Дія — дозволяє творити БУДЬ-ЯКІ заклинання!",
      verdict: "Кастується за обраною редакцією: Прискорення (Haste) [BG3] дозволяє повний каст заклинань у додаткову дію, але обмежується 1 збройовою атакою (Honour-баланс).",
      verdictType: "free"
    },
    {
      id: "counterspell",
      category: "magic",
      title: "Контрзаклинання (Counterspell)",
      r2014: "Автозрив ≤3 рівня; 4+ через перевірку характеристики. Комірка цілі ЗГОРАЄ.",
      r2024: "Ціль кидає рятівний кидок Статури (CON). При провалі заклинання зірвано, але КОМІРКА ЦІЛІ НЕ ЗГОРАЄ.",
      bg3: "Працює за правилом 2014 (перевірка характеристики, комірка цілі витрачається).",
      verdict: "Обидві версії співіснують як різні заклинання: можна підготувати [2014/BG3] або [2024].",
      verdictType: "hybrid"
    },
    {
      id: "exhaustion",
      category: "combat",
      title: "Виснаження (Exhaustion)",
      r2014: "6 асиметричних рівнів (перешкода перевірок -> /2 швидкість -> перешкода атак/сейвів -> /2 ХП -> 0 швидкість -> смерть).",
      r2024: "6 лінійних рівнів: кожен дає −2 до всіх d20 та −5 фт швидкості; 6 = смерть.",
      bg3: "Майже відсутнє як таблиця.",
      verdict: "Єдина шкала D&D 2024 для всіх! Включно з виснаженням від Шаленства у Берсерка [2014].",
      verdictType: "strict"
    },
    {
      id: "surfaces-wet",
      category: "combat",
      title: "Поверхні та стан Мокрий (Wet)",
      r2014: "Немає системних поверхонь і стихійних вразливостей від води.",
      r2024: "Немає системних поверхонь; ефекти середовища визначає Майстер.",
      bg3: "Вода + Електрика = Електризована вода; Вода + Холод = Лід; Мокрий (Wet) = ×2 шкоди від Холоду й Електрики, /2 від Вогню.",
      verdict: "Поверхні та стан Мокрий (Wet) із BG3 активні! Обмеження: Мокрий не знімає Вроджений Імунітет і не стакається з іншою вразливістю.",
      verdictType: "free"
    },
    {
      id: "warlock-pact",
      category: "character",
      title: "Магія договору (Pact Magic) при мультикласі Чаклунів",
      r2014: "Окремі комірки короткого відпочинку (1–5 рівень).",
      r2024: "Ідентична шкала слотів + Магічна хитрість (Magical Cunning) (половина слотів за 1 хв 1/ДВ).",
      bg3: "Окремі слоти короткого відпочинку; на 5-му рівні Поглиблений договір (Deepened Pact) дає Додаткову атаку.",
      verdict: "Сума рівнів: рівні Чаклун (Warlock) [2014]+[2024]+[BG3] складаються в ОДНУ таблицю Магії договору, але Покровителі й Інвокації — окремі.",
      verdictType: "strict"
    },
    {
      id: "wizard-scrolls",
      category: "character",
      title: "Вивчення сувоїв Чарівником (Wizard)",
      r2014: "Сувої копіюються лише до рівня заклинань, який дозволяє рівень самого Чарівника.",
      r2024: "Аналогічно 2014 + Саванти шкіл дають безкоштовні заклинання до книги.",
      bg3: "Особливість BG3: Чарівник 1 може вчити з сувоїв заклинання будь-якого рівня при наявності спільних слотів.",
      verdict: "Правило безпеки: Копіювати й готувати заклинання Чарівник [BG3] може лише до рівня, дозволеного його власним рівнем класу Чарівник.",
      verdictType: "strict"
    },
    {
      id: "origins-asi",
      category: "character",
      title: "Раси, Передісторії та Характеристики",
      r2014: "Раса дає +2/+1 (або гнучко за Ташею), Передісторія — рольову рису.",
      r2024: "Передісторія дає +2/+1 (або +1/+1/+1) + обов'язкову Рису походження (Origin Feat).",
      bg3: "Усі раси отримують вільні +2/+1 незалежно від раси.",
      verdict: "Уніфіковане створення: 1 Раса/Вид + 1 вільний набір (+2/+1 або +1/+1/+1) + 1 Передісторія + 1 Риса походження (Origin Feat) [2024].",
      verdictType: "hybrid"
    },
    {
      id: "epic-prestige-entry",
      category: "character",
      title: "Вхід у Епічні престиж-класи (21–30 рівні)",
      r2014: "Epic Legacy (HH2/CC): вимагає 20-го рівня одного класу + статові пререквізити.",
      r2024: "Прогресія зупиняється на 20 рівні (Епічний дар на 19-му).",
      bg3: "Немає вимог характеристик для мультикласування (рівні 1–12 без DLC).",
      verdict: "Адаптація Триєдності (E1): на рівнях 21–30 можна взяти будь-який Епічний клас за наявності ≥1 рівня відповідного базового класу БЕЗ вимог характеристик або продовжувати базові класи.",
      verdictType: "free"
    },
    {
      id: "epic-magic-cap",
      category: "magic",
      title: "Епічна магія I–III рангу та Слоти 6–9 кола Хрестоносця/Арканіка",
      r2014: "Epic Legacy: окремі слоти I–III рангу + Арканік/Хрестоносець відкривають 6–9 кола на 21–30 р.",
      r2024: "Лише звичайні комірки 1–9 кола.",
      bg3: "Вільна магія без ліміту кількості заклинань за хід.",
      verdict: "Адаптація (E4): Епічні комірки I–III рангу існують паралельно зі звичайними 1–9 колами й не обмежують вільний каст BG3. Симулякр створює копію не вище 20 рівня.",
      verdictType: "hybrid"
    },
    {
      id: "epic-cap-30",
      category: "character",
      title: "Шкала БМ (+6..+9), Ліміт характеристик 30 та Епічні дари",
      r2014: "Epic Legacy: БМ +6 (21–22), +7 (23–26), +8 (27–30); макс. характеристики 30.",
      r2024: "БМ +6 (17–20); Епічні дари на 19-му рівні підіймають межу характеристик до 30.",
      bg3: "Макс. характеристики через дзеркало/зілля до 24–27.",
      verdict: "Уніфіковано (E2–E3): загальна шкала БМ +2..+8 (+9 із рисою Парагон), Епічні ІРП/Дари/Риси підіймають ліміт до 30.",
      verdictType: "strict"
    }
  ];

  const classes = [
    {
      id: "barbarian",
      name: "Варвар (Barbarian)",
      hitDie: 12,
      hitDieText: "d12",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "none", r2024: "none", bg3: "none" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 3 },
      extraAttackLvl: { r2014: 5, r2024: 5, bg3: 5 },
      savingThrows: ["str", "con"],
      armorProf: "Легкі, середні обладунки, щити",
      weaponProf: "Проста та військова зброя",
      skillChoices: 2,
      skillPool: ["animal_handling", "athletics", "intimidation", "nature", "perception", "survival"],
      startingEquipment: ["Велика сокира (Greataxe)", "Ручна сокира (Handaxe) ×2", "Набір дослідника (Explorer's Pack)", "Дротик (Javelin) ×4"],
      startingGold: 15,
      editions: {
        r2014: "Лють працює лише з СИЛ-атаками ближнього бою і спадає без атаки/шкоди. На 9/13/17 — Жорстокий критичний удар (Brutal Critical).",
        r2024: "Збройова майстерність (Weapon Mastery) (2). Лють тримається до 10 хв за Бонусну дію. Первісне знання (Primal Knowledge). Жорстокий удар (Brutal Strike) (+1d10/+2d10 + контроль).",
        bg3: "Посилений Кидок (Throw) ворогів та предметів; синергія з Трактирним забіякою (Tavern Brawler) [BG3]."
      },
      multiclassRule: "Кількість входжень у Лють береться як МАКСИМУМ із прогресій (не сумується), +1 повертається на КВ [2024]. Ефекти різних підкласів у Люті сумісні. Беззбройний захист (Unarmored Defense) не стакається.",
      subclasses: {
        r2014: [
          "Шлях берсерка (Path of the Berserker) [PHB]",
          "Шлях тотемного воїна (Path of the Totem Warrior) [PHB]",
          "Шлях лютої броні (Path of the Battlerager) [SCAG]",
          "Шлях предкового охоронця (Path of the Ancestral Guardian) [XGE]",
          "Шлях вісника бурі (Path of the Storm Herald) [XGE]",
          "Шлях фанатика (Path of the Zealot) [XGE]",
          "Шлях звіра (Path of the Beast) [TCE]",
          "Шлях дикої магії (Path of Wild Magic) [TCE]",
          "Шлях голосу (Path of the Voice) [Epic Legacy HH2]"
        ],
        r2024: [
          "Шлях берсерка (Path of the Berserker) [PHB 2024]",
          "Шлях дикого серця (Path of the Wild Heart) [PHB 2024]",
          "Шлях світового дерева (Path of the World Tree) [PHB 2024]",
          "Шлях фанатика (Path of the Zealot) [PHB 2024]"
        ],
        bg3: [
          "Берсерк (Berserker)",
          "Дике серце (Wildheart)",
          "Дика магія (Wild Magic)",
          "Шлях велетня (Path of the Giant) [Patch 8]"
        ]
      }
    },
    {
      id: "bard",
      name: "Бард (Bard)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "full", r2024: "full", bg3: "full" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 3 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["dex", "cha"],
      armorProf: "Легкі обладунки",
      weaponProf: "Проста зброя, ручні арбалети, довгі мечі, рапіри, короткі мечі",
      skillChoices: 3,
      skillPool: SKILLS_LIST.map(s => s.id),
      startingEquipment: ["Рапіра (Rapier)", "Кинджал (Dagger)", "Шкіряний обладунок (Leather Armor)", "Набір дипломата (Diplomat's Pack)", "Лютня (Lute)"],
      startingGold: 19,
      editions: {
        r2014: "Натхнення барда (10 хв, Бонусна дія). Контрчари (Countercharm) — Дія. Магічні таємниці (Magical Secrets) на 10/14/18.",
        r2024: "Натхнення барда тримається 1 ГОДИНУ і додається ПІСЛЯ провалу кидка! Контрчари — Реакція. Магічні таємниці відкривають списки Жреця, Друїда та Чарівника.",
        bg3: "Натхнення працює як Реакція. Пісня відпочинку (Song of Rest) на 2-му рівні дає всій групі +1 додатковий Короткий відпочинок."
      },
      multiclassRule: "Пул Натхнення спільний (мод. Харизми, мін. 1), кубик — за найвищим рівнем Барда. Усі три версії — Повні заклиначі (1×рівень).",
      subclasses: {
        r2014: [
          "Колегія знань (College of Lore) [PHB]",
          "Колегія доблесті (College of Valor) [PHB]",
          "Колегія гламуру (College of Glamour) [XGE]",
          "Колегія мечів (College of Swords) [XGE]",
          "Колегія шепоту (College of Whispers) [XGE]",
          "Колегія красномовства (College of Eloquence) [TCE]",
          "Колегія творення (College of Creation) [TCE]",
          "Колегія духів (College of Spirits) [VRGR]",
          "Колегія кулінарії (College of Cuisine) [Epic Legacy CC]"
        ],
        r2024: [
          "Колегія танцю (College of Dance) [PHB 2024]",
          "Колегія гламуру (College of Glamour) [PHB 2024]",
          "Колегія знань (College of Lore) [PHB 2024]",
          "Колегія доблесті (College of Valor) [PHB 2024]",
          "Колегія місяця (College of the Moon) [Heroes of Faerûn]"
        ],
        bg3: [
          "Колегія знань (College of Lore)",
          "Колегія доблесті (College of Valour)",
          "Колегія мечів (College of Swords)",
          "Колегія гламуру (College of Glamour) [Patch 8]"
        ]
      }
    },
    {
      id: "cleric",
      name: "Жрець (Cleric)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "full", r2024: "full", bg3: "full" },
      subclassLvl: { r2014: 1, r2024: 3, bg3: 1 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["wis", "cha"],
      armorProf: "Легкі, середні обладунки, щити",
      weaponProf: "Проста зброя",
      skillChoices: 2,
      skillPool: ["history", "insight", "medicine", "persuasion", "religion"],
      startingEquipment: ["Булава (Mace)", "Лускатий обладунок (Scale Mail)", "Щит (Shield)", "Легкий арбалет (Light Crossbow)", "Набір жерця (Priest's Pack)", "Святий символ (Holy Symbol)"],
      startingGold: 7,
      editions: {
        r2014: "Домен на 1-му рівні! Божественний канал (Channel Divinity) 1/2/3 заряди.",
        r2024: "Домен на 3-му рівні. На 1-му — Божественний орден (Divine Order). Божественне втручання (Divine Intervention) на 10-му: каст будь-якого заклинання ≤5 рівня без слота!",
        bg3: "Домен на 1-му рівні. Домен Бурі + стан Мокрий (Wet) дає максимальну подвоєну блискавку! Божественне втручання — 1 раз за гру."
      },
      multiclassRule: "Божественний канал (Channel Divinity) бере максимум зарядів (2/3/4 як у 2024) і 1 заряд на КВ; витрачати можна на різні ефекти доменів. Усі версії — Повні заклиначі.",
      subclasses: {
        r2014: [
          "Домен знань (Knowledge Domain) [PHB]",
          "Домен життя (Life Domain) [PHB]",
          "Домен світла (Light Domain) [PHB]",
          "Домен природи (Nature Domain) [PHB]",
          "Домен бурі (Tempest Domain) [PHB]",
          "Домен обману (Trickery Domain) [PHB]",
          "Домен війни (War Domain) [PHB]",
          "Домен смерті (Death Domain) [DMG]",
          "Домен аркани (Arcana Domain) [SCAG]",
          "Домен кузні (Forge Domain) [XGE]",
          "Домен могили (Grave Domain) [XGE]",
          "Домен порядку (Order Domain) [TCE]",
          "Домен миру (Peace Domain) [TCE]",
          "Домен сутінків (Twilight Domain) [TCE]",
          "Домен богохульства (Blasphemy Domain) [Epic Legacy HH2]"
        ],
        r2024: [
          "Домен життя (Life Domain) [PHB 2024]",
          "Домен світла (Light Domain) [PHB 2024]",
          "Домен обману (Trickery Domain) [PHB 2024]",
          "Домен війни (War Domain) [PHB 2024]",
          "Домен знань (Knowledge Domain) [Heroes of Faerûn]"
        ],
        bg3: [
          "Домен життя (Life Domain)",
          "Домен світла (Light Domain)",
          "Домен обману (Trickery Domain)",
          "Домен знань (Knowledge Domain)",
          "Домен природи (Nature Domain)",
          "Домен бурі (Tempest Domain)",
          "Домен війни (War Domain)",
          "Домен смерті (Death Domain) [Patch 8]"
        ]
      }
    },
    {
      id: "druid",
      name: "Друїд (Druid)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "full", r2024: "full", bg3: "full" },
      subclassLvl: { r2014: 2, r2024: 3, bg3: 2 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["int", "wis"],
      armorProf: "Легкі, середні обладунки, щити",
      weaponProf: "Дубини, кинджали, дротики, металі, булави, бойові посохи, скімітари, серпи, пращі, списи",
      skillChoices: 2,
      skillPool: ["arcana", "animal_handling", "insight", "medicine", "nature", "perception", "religion", "survival"],
      startingEquipment: ["Шкіряний обладунок (Leather Armor)", "Щит (Shield)", "Скімітар (Scimitar)", "Друїдський фокус (Druidic Focus)", "Набір дослідника (Explorer's Pack)"],
      startingGold: 9,
      editions: {
        r2014: "Коло на 2-му. Дикий образ (Wild Shape) (2/КВ) дає окремий пул ХП звіра.",
        r2024: "Коло на 3-му; Первісний орден (Primal Order) на 1-му. Дикий образ (Wild Shape) зберігає власні ХП і дає Тимчасові ХП (3×рівень для Місяця), можна говорити! Метал дозволено.",
        bg3: "Коло на 2-му. ХП звіра як у 2014, Сововедмідь/Мірмідони та синергія з Трактирним забіякою (Tavern Brawler) [BG3]."
      },
      multiclassRule: "Заряди Дикого образу не подвоюються (максимум з узятих Друїдів). Гравець обирає механіку [2014/BG3] (ХП звіра) або [2024] (Temp HP + розмова).",
      subclasses: {
        r2014: [
          "Коло землі (Circle of the Land) [PHB]",
          "Коло місяця (Circle of the Moon) [PHB]",
          "Коло снів (Circle of Dreams) [XGE]",
          "Коло пастиря (Circle of the Shepherd) [XGE]",
          "Коло спор (Circle of Spores) [TCE]",
          "Коло зірок (Circle of Stars) [TCE]",
          "Коло лісової пожежі (Circle of Wildfire) [TCE]",
          "Коло симбіозу (Circle of Symbiosis) [Epic Legacy HH2]"
        ],
        r2024: [
          "Коло землі (Circle of the Land) [PHB 2024]",
          "Коло місяця (Circle of the Moon) [PHB 2024]",
          "Коло моря (Circle of the Sea) [PHB 2024]",
          "Коло зірок (Circle of the Stars) [PHB 2024]"
        ],
        bg3: [
          "Коло землі (Circle of the Land)",
          "Коло місяця (Circle of the Moon)",
          "Коло спор (Circle of the Spores)",
          "Коло зірок (Circle of Stars) [Patch 8]"
        ]
      }
    },
    {
      id: "fighter",
      name: "Воїн (Fighter)",
      hitDie: 10,
      hitDieText: "d10",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "none", r2024: "none", bg3: "none" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 3 },
      extraAttackLvl: { r2014: 5, r2024: 5, bg3: 5 },
      savingThrows: ["str", "con"],
      armorProf: "Усі обладунки та щити",
      weaponProf: "Проста та військова зброя",
      skillChoices: 2,
      skillPool: ["acrobatics", "animal_handling", "athletics", "history", "insight", "intimidation", "perception", "survival"],
      startingEquipment: ["Кольчуга (Chain Mail)", "Довгий меч (Longsword)", "Щит (Shield)", "Довгий лук (Longbow)", "Набір підземельника (Dungeoneer's Pack)"],
      startingGold: 11,
      editions: {
        r2014: "Порив дій (Action Surge) дозволяє творити заклинання! Друге дихання (Second Wind) 1/КВ. На 11-му — 3 атаки.",
        r2024: "Збройова майстерність (Weapon Mastery) (3–6). Тактичний розум (Tactical Mind). Порив дій (Action Surge) ЗАБОРОНЯЄ Магічну дію (Magic Action)! Незламний (Indomitable) додає рівень Воїна.",
        bg3: "Порив дій (Action Surge) дає повну Дію для заклинань. Містичний лицар (Eldritch Knight) прив'язує метальну зброю (повертається в руку)."
      },
      multiclassRule: "Порив дій (Action Surge): спільний пул 1/КВ (або 2/КВ на 17-му рівні одного Воїна), 1 раз за хід. [2014/BG3] дозволяє магію; [2024] — забороняє Магічну дію. Додаткова атака (Extra Attack) не стакається!",
      subclasses: {
        r2014: [
          "Майстер бою (Battle Master) [PHB]",
          "Чемпіон (Champion) [PHB]",
          "Містичний лицар (Eldritch Knight) [PHB]",
          "Лицар пурпурного дракона (Purple Dragon Knight) [SCAG]",
          "Містичний стрілець (Arcane Archer) [XGE]",
          "Кавалерист (Cavalier) [XGE]",
          "Самурай (Samurai) [XGE]",
          "Лицар відлуння (Echo Knight) [EGtW]",
          "Псі-воїн (Psi Warrior) [TCE]",
          "Лицар рун (Rune Knight) [TCE]",
          "Розум війни (Warmind) [Epic Legacy HH2]"
        ],
        r2024: [
          "Майстер бою (Battle Master) [PHB 2024]",
          "Чемпіон (Champion) [PHB 2024]",
          "Містичний лицар (Eldritch Knight) [PHB 2024]",
          "Псі-воїн (Psi Warrior) [PHB 2024]",
          "Лицар пурпурного дракона (Purple Dragon Knight) [Heroes of Faerûn]"
        ],
        bg3: [
          "Майстер бою (Battle Master)",
          "Чемпіон (Champion)",
          "Містичний лицар (Eldritch Knight)",
          "Містичний стрілець (Arcane Archer) [Patch 8]"
        ]
      }
    },
    {
      id: "monk",
      name: "Монах (Monk)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "none", r2024: "none", bg3: "none" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 3 },
      extraAttackLvl: { r2014: 5, r2024: 5, bg3: 5 },
      savingThrows: ["str", "dex"],
      armorProf: "Немає (Беззбройний захист: 10 + СПР + МУД)",
      weaponProf: "Проста зброя, короткі мечі",
      skillChoices: 2,
      skillPool: ["acrobatics", "athletics", "history", "insight", "religion", "stealth"],
      startingEquipment: ["Короткий меч (Shortsword)", "Дротик (Dart) ×10", "Набір дослідника (Explorer's Pack)"],
      startingGold: 11,
      editions: {
        r2014: "Бойові мистецтва (Martial Arts) d4->d10. Очки Ци (Ki). Оборона пацієнта та Крок вітру коштують 1 Ци.",
        r2024: "Бойові мистецтва d6->d12! Очки Фокусу (Focus). Безкоштовні Відхід/Ривок/Ухилення за БД. Відбиття атак працює й у ближньому бою! Незбагненний метаболізм 1/ДВ.",
        bg3: "Крок вітру дає безкоштовні стрибки весь хід. Відкрита долоня (Open Hand) додає 1d4+МУД променистої/психічної шкоди + Трактирний забіяка [BG3]!"
      },
      multiclassRule: "Очки Ци [2014/BG3] і Фокус [2024] складаються в єдиний пул = СУМА рівнів усіх Монахів (макс. 20), проте кубик Бойових мистецтв та Додаткова атака беруться за найвищим окремим класом Монаха. Беззбройний захист не стакається.",
      subclasses: {
        r2014: [
          "Шлях відкритої долоні (Way of the Open Hand) [PHB]",
          "Шлях тіні (Way of Shadow) [PHB]",
          "Шлях чотирьох стихій (Way of the Four Elements) [PHB]",
          "Шлях довгої смерті (Way of the Long Death) [SCAG]",
          "Шлях сонячної душі (Way of the Sun Soul) [XGE]",
          "Шлях п'яного майстра (Way of the Drunken Master) [XGE]",
          "Шлях кенсея (Way of the Kensei) [XGE]",
          "Шлях астрального я (Way of the Astral Self) [TCE]",
          "Шлях милосердя (Way of Mercy) [TCE]",
          "Шлях висхідного дракона (Way of the Ascendant Dragon) [FTD]",
          "Шлях приреченого війні (Way of the Warbound) [Epic Legacy HH2]"
        ],
        r2024: [
          "Воїн милосердя (Warrior of Mercy) [PHB 2024]",
          "Воїн тіні (Warrior of Shadow) [PHB 2024]",
          "Воїн стихій (Warrior of the Elements) [PHB 2024]",
          "Воїн відкритої долоні (Warrior of the Open Hand) [PHB 2024]"
        ],
        bg3: [
          "Шлях відкритої долоні (Way of the Open Hand)",
          "Шлях тіні (Way of Shadow)",
          "Шлях чотирьох стихій (Way of the Four Elements)",
          "Шлях п'яного майстра (Way of the Drunken Master) [Patch 8]"
        ]
      }
    },
    {
      id: "paladin",
      name: "Паладин (Paladin)",
      hitDie: 10,
      hitDieText: "d10",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "half_floor", r2024: "half_ceil", bg3: "half_floor" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 1 },
      extraAttackLvl: { r2014: 5, r2024: 5, bg3: 5 },
      savingThrows: ["wis", "cha"],
      armorProf: "Усі обладунки та щити",
      weaponProf: "Проста та військова зброя",
      skillChoices: 2,
      skillPool: ["athletics", "insight", "intimidation", "medicine", "persuasion", "religion"],
      startingEquipment: ["Кольчуга (Chain Mail)", "Довгий меч (Longsword)", "Щит (Shield)", "Дротик (Javelin) ×5", "Набір жерця (Priest's Pack)", "Святий символ (Holy Symbol)"],
      startingGold: 9,
      editions: {
        r2014: "Підклас на 3-му. Напів-заклинач (floor). Божественна кара (Divine Smite) без Бонусної дії на кожну атаку.",
        r2024: "Підклас на 3-му. Напів-заклинач (ceil — слоти з 1-го рівня!) + Збройова майстерність. Накладання рук (Lay on Hands) — БД. Божественна кара (Divine Smite) — заклинання (БД, 1/хід).",
        bg3: "Підклас уже на 1-му рівні! Божественна кара (Divine Smite) — реакція при влучанні (без БД, на кожну атаку). Порушення клятви відкриває Клятвопорушника (Oathbreaker)."
      },
      multiclassRule: "Паладин [2024] рахується як ceil(рівень/2) до спільних комірок, а [2014]/[BG3] — як floor(рівень/2). Аура захисту (Aura of Protection) не стакається. Не можна накласти дві Божественні кари (Divine Smite) на одну атаку.",
      subclasses: {
        r2014: [
          "Клятва відданості (Oath of Devotion) [PHB]",
          "Клятва древніх (Oath of the Ancients) [PHB]",
          "Клятва помсти (Oath of Vengeance) [PHB]",
          "Клятвопорушник (Oathbreaker) [DMG]",
          "Клятва корони (Oath of the Crown) [SCAG]",
          "Клятва завоювання (Oath of Conquest) [XGE]",
          "Клятва спокути (Oath of Redemption) [XGE]",
          "Клятва слави (Oath of Glory) [TCE]",
          "Клятва вартових (Oath of the Watchers) [TCE]",
          "Клятва наглядача (Oath of the Warden) [Epic Legacy CC]"
        ],
        r2024: [
          "Клятва відданості (Oath of Devotion) [PHB 2024]",
          "Клятва слави (Oath of Glory) [PHB 2024]",
          "Клятва древніх (Oath of the Ancients) [PHB 2024]",
          "Клятва помсти (Oath of Vengeance) [PHB 2024]",
          "Клятва шляхетних джинів (Oath of the Noble Genies) [Heroes of Faerûn]"
        ],
        bg3: [
          "Клятва древніх (Oath of the Ancients)",
          "Клятва відданості (Oath of Devotion)",
          "Клятва помсти (Oath of Vengeance)",
          "Клятвопорушник (Oathbreaker)",
          "Клятва корони (Oath of the Crown) [Patch 8]"
        ]
      }
    },
    {
      id: "ranger",
      name: "Слідопит (Ranger)",
      hitDie: 10,
      hitDieText: "d10",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "half_floor", r2024: "half_ceil", bg3: "half_floor" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 3 },
      extraAttackLvl: { r2014: 5, r2024: 5, bg3: 5 },
      savingThrows: ["str", "dex"],
      armorProf: "Легкі, середні обладунки, щити",
      weaponProf: "Проста та військова зброя",
      skillChoices: 3,
      skillPool: ["animal_handling", "athletics", "insight", "investigation", "nature", "perception", "stealth", "survival"],
      startingEquipment: ["Лускатий обладунок (Scale Mail)", "Короткий меч (Shortsword) ×2", "Довгий лук (Longbow)", "Набір дослідника (Explorer's Pack)"],
      startingGold: 7,
      editions: {
        r2014: "Напів-заклинач (floor). Обраний ворог / Дослідник природи (покращені в Tasha's).",
        r2024: "Напів-заклинач (ceil — слоти з 1-го рівня!) + Збройова майстерність. Безкоштовні Мітка мисливця (Hunter's Mark) (2–6/ДВ), Експертність, Бродіння (+10 фт швидкості).",
        bg3: "Природний дослідник дає опір стихії або важку броню/фамільяра. Сталкер сутінків (Gloom Stalker) 3 — легендарний стартовий діп."
      },
      multiclassRule: "Слідопит [2024] вкладає ceil(рівень/2) у слоти, [2014] і [BG3] — floor(рівень/2). Експертність не подвоюється на одній навичці.",
      subclasses: {
        r2014: [
          "Повелитель звірів (Beast Master) [PHB]",
          "Мисливець (Hunter) [PHB]",
          "Сталкер сутінків (Gloom Stalker) [XGE]",
          "Мандрівник обріїв (Horizon Walker) [XGE]",
          "Убивця чудовиськ (Monster Slayer) [XGE]",
          "Мандрівник фей (Fey Wanderer) [TCE]",
          "Хранитель рою (Swarmkeeper) [TCE]",
          "Драконій страж (Drakewarden) [FTD]"
        ],
        r2024: [
          "Повелитель звірів (Beast Master) [PHB 2024]",
          "Мандрівник фей (Fey Wanderer) [PHB 2024]",
          "Сталкер сутінків (Gloom Stalker) [PHB 2024]",
          "Мисливець (Hunter) [PHB 2024]",
          "Зимовий блукач (Winter Walker) [Heroes of Faerûn]"
        ],
        bg3: [
          "Мисливець (Hunter)",
          "Повелитель звірів (Beast Master)",
          "Сталкер сутінків (Gloom Stalker)",
          "Хранитель рою (Swarmkeeper) [Patch 8]"
        ]
      }
    },
    {
      id: "rogue",
      name: "Плут (Rogue)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "none", r2024: "none", bg3: "none" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: 3 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["dex", "int"],
      armorProf: "Легкі обладунки",
      weaponProf: "Проста зброя, ручні арбалети, довгі мечі, рапіри, короткі мечі",
      skillChoices: 4,
      skillPool: ["acrobatics", "athletics", "deception", "insight", "intimidation", "investigation", "perception", "performance", "persuasion", "sleight_of_hand", "stealth"],
      startingEquipment: ["Рапіра (Rapier)", "Короткий лук (Shortbow)", "Шкіряний обладунок (Leather Armor)", "Кинджал (Dagger) ×2", "Злодійські інструменти (Thieves' Tools)", "Набір грабіжника (Burglar's Pack)"],
      startingGold: 8,
      editions: {
        r2014: "Прихована атака (Sneak Attack) 1/хід (працює в чужий хід Реакцією!). Хитра дія на 2-му. Ухилення на 7-му.",
        r2024: "Збройова майстерність (2). Підступний удар (Cunning Strike) (5-й): обмін кубиків Прихованої атаки на отруєння, збиття чи відступ!",
        bg3: "Злодій (Thief) 3 (Швидкі руки) дає ДРУГУ Бонусну дію! Убивця (Assassin) 3 оновлює Дію та Бонусну дію при старті бою з засідки."
      },
      multiclassRule: "Злодій (Thief) [BG3] 3-го рівня додає +1 Бонусну дію (разом 2 БД за хід, не стакається). Прихована атака (Sneak Attack) діє 1 раз за хід за найвищим пулом кубиків; Ухилення (Evasion) не стакається. Містичний трикстер — 1/3 caster.",
      subclasses: {
        r2014: [
          "Містичний трикстер (Arcane Trickster) [PHB]",
          "Убивця (Assassin) [PHB]",
          "Злодій (Thief) [PHB]",
          "Натхненник (Mastermind) [SCAG / XGE]",
          "Шибайголова (Swashbuckler) [SCAG / XGE]",
          "Інквізитор (Inquisitive) [XGE]",
          "Розвідник (Scout) [XGE]",
          "Фантом (Phantom) [TCE]",
          "Клинок душі (Soulknife) [TCE]",
          "Картяр (Cardsharp) [Epic Legacy CC]"
        ],
        r2024: [
          "Містичний трикстер (Arcane Trickster) [PHB 2024]",
          "Убивця (Assassin) [PHB 2024]",
          "Клинок душі (Soulknife) [PHB 2024]",
          "Злодій (Thief) [PHB 2024]",
          "Нащадок трійці (Scion of the Three) [Heroes of Faerûn]"
        ],
        bg3: [
          "Злодій (Thief)",
          "Убивця (Assassin)",
          "Містичний трикстер (Arcane Trickster)",
          "Шибайголова (Swashbuckler) [Patch 8]"
        ]
      }
    },
    {
      id: "sorcerer",
      name: "Чародій (Sorcerer)",
      hitDie: 6,
      hitDieText: "d6",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "full", r2024: "full", bg3: "full" },
      subclassLvl: { r2014: 1, r2024: 3, bg3: 1 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["con", "cha"],
      armorProf: "Немає",
      weaponProf: "Кинджали, дротики, пращі, бойові посохи, легкі арбалети",
      skillChoices: 2,
      skillPool: ["arcana", "deception", "insight", "intimidation", "persuasion", "religion"],
      startingEquipment: ["Легкий арбалет (Light Crossbow)", "Кинджал (Dagger) ×2", "Магічний фокус (Arcane Focus)", "Набір підземельника (Dungeoneer's Pack)"],
      startingGold: 28,
      editions: {
        r2014: "Підклас на 1-му! Прискорене заклинання = 2 SP. Потужне Подвоєне заклинання (Twinned Spell).",
        r2024: "Підклас на 3-му. Вроджене чародійство (Innate Sorcery) (1-й рівень, БД: +1 до DC і перевага на атаки заклинаннями!). Метамагія на 2-му.",
        bg3: "Підклас на 1-му. Прискорене заклинання коштує 3 SP (бо немає ліміту касту за хід!). Буревісник дає політ за БД після будь-якого заклинання."
      },
      multiclassRule: "Очки чародійства (Sorcery Points) складаються лінійно (сума рівнів, макс. 20). Прискорене заклинання уніфіковано до 3 SP. Драконячий КБ не стакається.",
      subclasses: {
        r2014: [
          "Драконяча кров (Draconic Bloodline) [PHB]",
          "Дика магія (Wild Magic) [PHB]",
          "Штормове чародійство (Storm Sorcery) [SCAG / XGE]",
          "Божественна душа (Divine Soul) [XGE]",
          "Тіньова магія (Shadow Magic) [XGE]",
          "Аберантний розум (Aberrant Mind) [TCE]",
          "Механічна душа (Clockwork Soul) [TCE]",
          "Місячне чародійство (Lunar Sorcery) [Dragonlance]",
          "Розмальований (Painted One) [Epic Legacy CC]"
        ],
        r2024: [
          "Аберантне чародійство (Aberrant Sorcery) [PHB 2024]",
          "Механічне чародійство (Clockwork Sorcery) [PHB 2024]",
          "Драконяче чародійство (Draconic Sorcery) [PHB 2024]",
          "Дика магія (Wild Magic) [PHB 2024]",
          "Чародійство чаровогню (Spellfire Sorcery) [Heroes of Faerûn]"
        ],
        bg3: [
          "Драконяча кров (Draconic Bloodline)",
          "Дика магія (Wild Magic)",
          "Штормове чародійство (Storm Sorcery)",
          "Тіньова магія (Shadow Magic) [Patch 8]"
        ]
      }
    },
    {
      id: "warlock",
      name: "Чаклун (Warlock)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "pact", r2024: "pact", bg3: "pact" },
      subclassLvl: { r2014: 1, r2024: 3, bg3: 1 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["wis", "cha"],
      armorProf: "Легкі обладунки",
      weaponProf: "Проста зброя",
      skillChoices: 2,
      skillPool: ["arcana", "deception", "history", "intimidation", "investigation", "nature", "religion"],
      startingEquipment: ["Шкіряний обладунок (Leather Armor)", "Легкий арбалет (Light Crossbow)", "Кинджал (Dagger) ×2", "Магічний фокус (Arcane Focus)", "Набір вченого (Scholar's Pack)"],
      startingGold: 15,
      editions: {
        r2014: "Покровитель на 1-му! Відьомський клинок (Hexblade) одразу дає ХАР на удари зброєю та щити/середню броню.",
        r2024: "Покровитель на 3-му, але Договір клинка (Pact of the Blade) доступний на 1-му (ХАР на удари зброєю)! Магічна хитрість (Magical Cunning) повертає половину слотів за 1 хв 1/ДВ.",
        bg3: "Покровитель на 1-му (Відьомський клинок у Patch 8). Договір клинка на 5-му дає Додаткову атаку (Deepened Pact)."
      },
      multiclassRule: "Усі рівні Чаклуна ([2014]+[2024]+[BG3]) СУМУЮТЬСЯ для таблиці Магії договору (Pact Magic). Покровителі й Інвокації окремі. Додаткова атака (Deepened Pact / Thirsting Blade) НЕ стакається.",
      subclasses: {
        r2014: [
          "Архіфея (The Archfey) [PHB]",
          "Ісчаддя пекла (The Fiend) [PHB]",
          "Великий Древній (The Great Old One) [PHB]",
          "Безсмертний (The Undying) [SCAG]",
          "Небожитель (The Celestial) [XGE]",
          "Відьомський клинок (The Hexblade) [XGE]",
          "Породження глибин (The Fathomless) [TCE]",
          "Джин (The Genie) [TCE]",
          "Нежить (The Undead) [VRGR]",
          "Приреченість (The Doom) [Epic Legacy CC]",
          "Голод (The Hunger) [Epic Legacy HH2]"
        ],
        r2024: [
          "Покровитель Архіфея (Archfey Patron) [PHB 2024]",
          "Покровитель Небожитель (Celestial Patron) [PHB 2024]",
          "Покровитель Ісчаддя (Fiend Patron) [PHB 2024]",
          "Покровитель Великий Древній (Great Old One Patron) [PHB 2024]"
        ],
        bg3: [
          "Ісчаддя пекла (The Fiend)",
          "Великий Древній (The Great Old One)",
          "Архіфея (The Archfey)",
          "Відьомський клинок (The Hexblade) [Patch 8]"
        ]
      }
    },
    {
      id: "wizard",
      name: "Чарівник (Wizard)",
      hitDie: 6,
      hitDieText: "d6",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "full", r2024: "full", bg3: "full" },
      subclassLvl: { r2014: 2, r2024: 3, bg3: 2 },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["int", "wis"],
      armorProf: "Немає",
      weaponProf: "Кинджали, дротики, пращі, бойові посохи, легкі арбалети",
      skillChoices: 2,
      skillPool: ["arcana", "history", "insight", "investigation", "medicine", "religion"],
      startingEquipment: ["Бойовий посох (Quarterstaff)", "Книга заклинань (Spellbook)", "Магічний фокус (Arcane Focus)", "Набір вченого (Scholar's Pack)"],
      startingGold: 5,
      editions: {
        r2014: "Школа на 2-му. Найширший вибір підкласів (Хронургія, Орден писарів, Спів клинка тощо).",
        r2024: "Школа на 3-му. На 2-му Вчений (Scholar) (Експертність). На 5-му Запам'ятовування заклинання (Memorize Spell) (заміна на КВ!). Потужне замовляння (Potent Cantrip) б'є навіть при промаху.",
        bg3: "Школа на 2-му. Школа огородження (Abjuration School) дає заряди 2×рівень (супер-танк!). Провидіння відновлює Знамення через Пророцтво."
      },
      multiclassRule: "Анти-експлойт: Чарівник [BG3] може вчити заклинання зі сувоїв лише до рівня, який дозволяє його ВЛАСНИЙ рівень класу Чарівник. Магічне відновлення (Arcane Recovery) — за найвищим окремим класом Чарівника.",
      subclasses: {
        r2014: [
          "Школа огородження (School of Abjuration) [PHB]",
          "Школа виклику (School of Conjuration) [PHB]",
          "Школа віщування (School of Divination) [PHB]",
          "Школа причарування (School of Enchantment) [PHB]",
          "Школа втілення (School of Evocation) [PHB]",
          "Школа ілюзії (School of Illusion) [PHB]",
          "Школа некромантії (School of Necromancy) [PHB]",
          "Школа перетворення (School of Transmutation) [PHB]",
          "Спів клинка (Bladesinging) [SCAG / TCE]",
          "Військова магія (War Magic) [XGE]",
          "Магія хронургії (Chronurgy Magic) [EGtW]",
          "Магія гравітургії (Graviturgy Magic) [EGtW]",
          "Орден писарів (Order of Scribes) [TCE]",
          "Школа хрономантії (School of Chronomancy) [Epic Legacy CC]",
          "Школа церебромантії (School of Cerebromancy) [Epic Legacy HH2]"
        ],
        r2024: [
          "Огороджувач (Abjurer) [PHB 2024]",
          "Віщун (Diviner) [PHB 2024]",
          "Втілювач (Evoker) [PHB 2024]",
          "Ілюзіоніст (Illusionist) [PHB 2024]",
          "Співець клинка (Bladesinger) [Heroes of Faerûn]"
        ],
        bg3: [
          "Школа огородження (Abjuration School)",
          "Школа виклику (Conjuration School)",
          "Школа віщування (Divination School)",
          "Школа причарування (Enchantment School)",
          "Школа втілення (Evocation School)",
          "Школа ілюзії (Illusion School)",
          "Школа некромантії (Necromancy School)",
          "Школа перетворення (Transmutation School)",
          "Спів клинка (Bladesinging) [Patch 8]"
        ]
      }
    },
    {
      id: "artificer",
      name: "Винахідник (Artificer)",
      hitDie: 8,
      hitDieText: "d8",
      multiclassReq: "Без вимог (BG3)",
      casterType: { r2014: "half_ceil", r2024: "half_ceil", bg3: "none" },
      subclassLvl: { r2014: 3, r2024: 3, bg3: null },
      extraAttackLvl: { r2014: null, r2024: null, bg3: null },
      savingThrows: ["con", "int"],
      armorProf: "Легкі, середні обладунки, щити",
      weaponProf: "Проста зброя (плюс вогнепальна за правилами кампанії)",
      skillChoices: 2,
      skillPool: ["arcana", "history", "investigation", "medicine", "nature", "perception", "sleight_of_hand"],
      startingEquipment: ["Лускатий обладунок (Scale Mail)", "Легкий арбалет (Light Crossbow)", "Кинджал (Dagger) ×2", "Злодійські інструменти (Thieves' Tools)", "Інструменти ремісника (Artisan's Tools)", "Набір підземельника (Dungeoneer's Pack)"],
      startingGold: 16,
      editions: {
        r2014: "Офіційний у ERW / TCE. Округлення ВГОРУ (ceil(рівень/2)) для комірок уже в 2014! Інфузії предметів, старт із сейвами Статури й Інтелекту.",
        r2024: "Офіційно вийшов у 'Eberron: Forge of the Artificer'. Оновлені плани/інфузії, крафтинг і новий підклас Картограф (Cartographer).",
        bg3: "Відсутній в офіційній грі Baldur's Gate 3 (доступний лише за модами)."
      },
      multiclassRule: "І [2014], і [2024] Винахідник рахуються як ceil(рівень/2) до спільних комірок. Ліміт активних інфузій береться за найвищим рівнем ОДНОГО класу Винахідника.",
      subclasses: {
        r2014: [
          "Алхімік (Alchemist) [ERW / TCE]",
          "Броник (Armorer) [TCE]",
          "Артилерист (Artillerist) [ERW / TCE]",
          "Бойовий коваль (Battle Smith) [ERW / TCE]",
          "Фрагтолог (Fragtologist) [Epic Legacy CC]"
        ],
        r2024: [
          "Алхімік (Alchemist) [Forge of the Artificer]",
          "Броник (Armorer) [Forge of the Artificer]",
          "Артилерист (Artillerist) [Forge of the Artificer]",
          "Бойовий коваль (Battle Smith) [Forge of the Artificer]",
          "Картограф (Cartographer) [Forge of the Artificer]",
          "Реаніматор (Reanimator) [D&D 2024 UA]"
        ],
        bg3: []
      }
    }
  ];

  const conflicts = [
    {
      id: "c-haste",
      name: "Прискорення (Haste)",
      category: "spell",
      status: "compatible",
      r2014: "+2 КБ, перевага СПР, ×2 рух, 1 атака / Ривок / Відхід / Ховання. Без заклинань.",
      r2024: "Аналогічно 2014: жодних Магічних дій у додаткову дію.",
      bg3: "+1 ПОВНА Дія — дозволяє кастити заклинання! (1 атака зброєю в Honour-режимі).",
      verdict: "Сумісні як різні версії заклинання. Прискорення (Haste) [BG3] дозволяє повний каст у додаткову дію, але не більше 1 збройової атаки. Два Прискорення не стакаються."
    },
    {
      id: "c-counterspell",
      name: "Контрзаклинання (Counterspell)",
      category: "spell",
      status: "compatible",
      r2014: "Автозрив ≤3 рівня; 4+ через перевірку кастерської характеристики. Слоти цілі згорають.",
      r2024: "Рятівний кидок Статури (CON) цілі; при провалі слот цілі повертається.",
      bg3: "Аналогічно 2014 (перевірка характеристики, комірка ворога витрачається).",
      verdict: "Обидві версії є різними заклинаннями. Можна підготувати [2014/BG3] для спалення ресурсів або [2024] проти заклиначів із низькою Статурою."
    },
    {
      id: "c-cme",
      name: "Виклик малих елементалів (Conjure Minor Elementals)",
      category: "spell",
      status: "conditional",
      r2014: "Викликає 1–8 елементалів на поле бою (Концентрація).",
      r2024: "Аура 15 фт: +2d8 шкоди на кожну вашу атаку (+1d8 за рівень вище 4-го за ерратою).",
      bg3: "Викликає 1–2 азерів/мефітів до Довгого відпочинку БЕЗ Концентрації.",
      verdict: "Три окремі заклинання! Для [2024] обов'язково діє баланс-еррата (+1d8 за рівень слоту вище 4-го, а не +2d8)."
    },
    {
      id: "c-spirit-guardians",
      name: "Духовні вартові (Spirit Guardians)",
      category: "spell",
      status: "conditional",
      r2014: "3d8 шкоди, коли ворог заходить у зону або починає там хід.",
      r2024: "Спрацьовує також, коли сам жрець наближає еманацію до ворога (1 раз за хід/раунд).",
      bg3: "3d8 одразу при касті + при вході, 1 раз за раунд на ціль.",
      verdict: "Версія [2024] завдає шкоди при русі кастера, але обмежена: не більше 1 разу за раунд на одну ціль."
    },
    {
      id: "c-polymorph",
      name: "Перетворення (Polymorph)",
      category: "spell",
      status: "compatible",
      r2014: "Перетворює на звіра з новим пулом ХП звіра.",
      r2024: "Дає Тимчасові ХП рівні ХП звіра (замість окремого здоров'я).",
      bg3: "Перетворює ворога на беззахисну вівцю (3 ХП) — чистий контроль.",
      verdict: "Вважаються різними версіями заклинання: можна тримати у книзі бойову форму вівці [BG3] та тактичного звіра [2014/2024]."
    },
    {
      id: "c-shield",
      name: "Щит (Shield)",
      category: "spell",
      status: "nonstack",
      r2014: "+5 КБ Реакцією до наступного ходу + імунітет до Чарівних стріл (Magic Missile).",
      r2024: "Ідентично 2014.",
      bg3: "Ідентично 2014 (Реакція при влучанні).",
      verdict: "Ідентичний ефект у всіх редакціях — не стакається (+5 КБ максимум)."
    },
    {
      id: "c-guidance",
      name: "Наставляння (Guidance)",
      category: "spell",
      status: "nonstack",
      r2014: "+1d4 до перевірки навички (Концентрація).",
      r2024: "+1d4 до обраної навички 1 раз за хвилину.",
      bg3: "+1d4 до перевірки навички в діалогах/перевірках.",
      verdict: "Ідентичний ефект: неможливо отримати +2d4 від двох однакових Наставлянь (Guidance) на одну перевірку."
    },
    {
      id: "c-tavern-brawler",
      name: "Трактирний забіяка (Tavern Brawler)",
      category: "feat",
      status: "conditional",
      r2014: "+1 СИЛ/СТА, 1d4 беззбройно, захват за Бонусну дію.",
      r2024: "Риса походження (Origin Feat): перекид 1 на кубиках шкоди, 1d4+СИЛ, поштовх на 5 фт 1/хід.",
      bg3: "Подвоює модифікатор СИЛ на влучання і шкоду беззбройно, імпровізацією та МЕТАЛЬНОЮ зброєю!",
      verdict: "Версія походження [2024] та BG3-версія (4+ рівень) поєднуються: шкода +2×СИЛ, перекид 1 на кубиках беззбройної шкоди."
    },
    {
      id: "c-gwm",
      name: "Майстер великої зброї (Great Weapon Master)",
      category: "feat",
      status: "conditional",
      r2014: "−5 до влучання / +10 до шкоди важкою зброєю + БД атака при криті/вбивстві.",
      r2024: "+1 СИЛ, +БМ до шкоди без штрафу −5 + БД атака при криті/вбивстві.",
      bg3: "−5 / +10 (для будь-якої дворучної зброї) + БД атака.",
      verdict: "Версії [2014/BG3] і [2024] можна взяти разом для комбо (−5 / +10 + БМ), але бонусна атака при криті/вбивстві — ідентична й спрацьовує лише 1 раз."
    },
    {
      id: "c-sharpshooter",
      name: "Влучний стрілець (Sharpshooter)",
      category: "feat",
      status: "compatible",
      r2014: "−5 влучання / +10 шкоди + ігнорує укриття 1/2 і 3/4.",
      r2024: "+1 СПР, ігнор укриття, знімає перешкоду впритул і на межі дальності.",
      bg3: "−5 / +10, ігнорує штраф за низьку висоту.",
      verdict: "Ідеально поєднуються [2014/BG3] + [2024]: дає −5/+10 та стрільбу впритул без перешкод."
    },
    {
      id: "c-alert",
      name: "Пильний (Alert)",
      category: "feat",
      status: "conditional",
      r2014: "+5 Ініціатива, імунітет до зненацька, невидимі не мають переваги.",
      r2024: "Риса походження (Origin Feat): +БМ до Ініціативи + обмін ініціативою із союзником.",
      bg3: "+5 Ініціатива, імунітет до зненацька.",
      verdict: "Пильний (Alert) [2014] і [BG3] ідентичні (не можна взяти обидва). Пильний [2024] має іншу механіку й сумісний з одним із них (+5 + БМ на d20)."
    },
    {
      id: "c-pam-sentinel",
      name: "Майстер держакової зброї (Polearm Master) + Вартовий (Sentinel)",
      category: "feat",
      status: "conditional",
      r2014: "Удар при вході вважається Провокованою атакою (Opportunity Attack) — Вартовий зупиняє ворога на 10 фт!",
      r2024: "Обидві риси дають +1 СИЛ/СПР, але удар при вході більше НЕ є Провокованою атакою.",
      bg3: "Класична комбінація працює при вході в зону досяжності.",
      verdict: "Для комбо зупинки ворога гравець бере версії [2014]. Версію [2024] беруть заради +1 до характеристики."
    },
    {
      id: "c-warcaster",
      name: "Бойовий заклинатель (War Caster)",
      category: "feat",
      status: "nonstack",
      r2014: "Перевага на концентрацію, соматика зі зброєю, заклинання замість Провокованої атаки.",
      r2024: "+1 ІНТ/МУД/ХАР + можливість кастити баф на союзника замість Провокованої атаки!",
      bg3: "Перевага на концентрацію + Шокуючий дотик (Shocking Grasp) як Провокована атака.",
      verdict: "Перевага на концентрацію не подвоюється; Бойовий заклинатель (War Caster) [2024] повністю перевершує інші версії завдяки +1 характеристики."
    },
    {
      id: "c-lucky",
      name: "Везунчик (Lucky)",
      category: "feat",
      status: "conditional",
      r2014: "3 очки на ДВ: додатковий d20 (навіть проти перешкоди).",
      r2024: "Риса походження (Origin Feat): БМ очок на ДВ: дає Перевагу або Перешкоду.",
      bg3: "3 очки: перекидання / перевага.",
      verdict: "Везунчик (Lucky) [2014] та [2024] — різні риси з окремими пулами, але на ОДИН кидок d20 заборонено витрачати обидва пули."
    },
    {
      id: "c-tough",
      name: "Міцний (Tough)",
      category: "feat",
      status: "nonstack",
      r2014: "+2 макс. ХП за рівень.",
      r2024: "Риса походження (Origin Feat): +2 макс. ХП за рівень.",
      bg3: "+2 макс. ХП за рівень.",
      verdict: "Повністю ідентична риса — не можна взяти вдруге чи втретє."
    },
    {
      id: "c-extra-attack",
      name: "Додаткова атака (Extra Attack)",
      category: "mechanic",
      status: "nonstack",
      r2014: "2 атаки на 5-му (Воїн 3/4 на 11/20). Не стакається.",
      r2024: "2 атаки на 5-му (Воїн 3/4 на 11/20). Не стакається.",
      bg3: "До Patch 8 Поглиблений договір стакався на низькій складності; в Honour Mode — НІ.",
      verdict: "Суворе Правило Ідентичності: Додаткова атака (Extra Attack) із різних класів і редакцій НІКОЛИ не складається. Діє максимум з одного класу."
    },
    {
      id: "c-unarmored",
      name: "Беззбройний захист (Unarmored Defense)",
      category: "mechanic",
      status: "nonstack",
      r2014: "Варвар (10+СПР+СТА), Монах (10+СПР+МУД), Драконяча кров (13+СПР).",
      r2024: "Також Колегія танцю Бард (10+СПР+ХАР) та Драконяче чародійство (10+СПР+ХАР).",
      bg3: "10+СПР+СТА / 10+СПР+МУД / 13+СПР.",
      verdict: "Діє єдина формула КБ на вибір гравця (найвигідніша). Модифікатори різних Беззбройних захистів не сумуються."
    },
    {
      id: "c-nick",
      name: "Легкий дотик (Nick) + Швидкі руки (Fast Hands)",
      category: "mechanic",
      status: "compatible",
      r2014: "Немає майстерності Легкий дотик (Nick).",
      r2024: "Легкий дотик (Nick) переносить бонусну атаку легкої зброї всередину основної дії Атака (1/хід).",
      bg3: "Злодій (Thief) [BG3] 3 дає 2 Бонусні дії.",
      verdict: "Повністю сумісно: атака Легким дотиком (Nick) виконується в Основній дії (1/хід), залишаючи обидві Бонусні дії Злодія (Thief) [BG3] вільними!"
    }
  ];

  const codexFiles = [
    { filename: "01_core_rules_matrix.txt", title: "01. Матриця базових правил", desc: "Шість аксіом Триєдності, відсутність вимог для мультикласу, старт з вищого рівня та розбір 16 базових механік." },
    { filename: "02_classes_subclasses_catalog.txt", title: "02. Каталог 13 класів і ~229 підкласів", desc: "Усі офіційні підкласи D&D 2014, D&D 2024 (вкл. Eberron та Heroes of Faerûn) і BG3 Patch 8." },
    { filename: "03_multiclass_stacking_rules.txt", title: "03. Правила мультикласування та стакінгу", desc: "Формули комірок заклинань, об'єднання Магії договору, матриця сумісних/несумісних ресурсів." },
    { filename: "04_spells_feats_conflicts.txt", title: "04. Реєстр конфліктів заклинань і рис", desc: "22 вердикти для спірних заклинань і рис усіх трьох систем." },
    { filename: "05_standardized_glossary.txt", title: "05. Канонічний словник локалізації", desc: "Єдиний стандартизований переклад усіх термінів, класів, рас, навичок і властивостей у форматі Українська (English)." },
    { filename: "06_epic_legacy_campaign_codex.txt", title: "06. База: Epic Legacy Campaign Codex", desc: "Нексус, Арканік (21–30), Фантастичні машини, Легендарні підкласи, Епічні раси, Spellforge, Алхімія та Реліквії." },
    { filename: "07_epic_legacy_heros_handbook_2.txt", title: "07. База: Epic Legacy Hero's Handbook 2", desc: "Усі 12 Епічних престиж-класів (21–30), 38+ Епічних рис, 70+ Епічних заклинань I–III рангу, 20 Реліквій та Міфічні вороги." },
    { filename: "08_epic_21_30_compatibility_and_subclasses.txt", title: "08. Правила 21–30 р. та Епічні підкласи", desc: "Адаптації правил Epic Legacy під Кодекс Триєдності (E1–E8), стартові яруси 21–30 і 26-рівневі продовження для всіх підкласів." },
    { filename: "09_elemental_reactions_and_bg3_arsenal.txt", title: "09. Елементальні реакції та Арсенал BG3", desc: "Колесо 10 стихій, 21 парна синергія, тріади й каскад, фізичні дебафи, 32 стріли, сувої та 21 спецприйом зброї BG3 (у футах)." }
  ];

  // Ключові класові вміння по рівнях (для повних описів на друкованому аркуші)
  const CLASS_FEATURES_BY_LEVEL = {
    barbarian: [
      { lvl: 1, name: "Лють (Rage) та Беззбройний захист (Unarmored Defense)", desc: "Бонусною дією вхід у Лють (+2..+4 шкоди, опір дробячій/колючій/рубаючій шкоді, перевага СИЛ). КБ без броні = 10 + СПР + СТА." },
      { lvl: 2, name: "Безрозсудна атака (Reckless Attack) та Відчуття небезпеки (Danger Sense)", desc: "Перевага на атаки СИЛ у свій хід (але вороги мають перевагу по вас); перевага на СПР-сейви проти видимих пасток і заклинань." },
      { lvl: 5, name: "Додаткова атака (Extra Attack) та Швидкий рух (Fast Movement)", desc: "2 атаки за дію Атака та +10 фт швидкості без важкої броні." },
      { lvl: 7, name: "Дикий інстинкт (Feral Instinct)", desc: "Перевага на Ініціативу; можна вступити в Лють, навіть якщо заскочений зненацька." },
      { lvl: 9, name: "Жорстокий удар (Brutal Strike) [2024] / Жорстокий критичний удар [2014]", desc: "[2024]: зняття переваги з Безрозсудної атаки додає +1d10 (+2d10 на 17-му) шкоди і відштовхує/сповільнює ціль." },
      { lvl: 11, name: "Невпинна лють (Relentless Rage)", desc: "При падінні в 0 ХП у Люті проходження СТА-сейву (DC 10+) лишає з 1 ХП (або 2×рівень у [2024]!)." },
      { lvl: 15, name: "Невмируща лють (Persistent Rage)", desc: "Лють спадає лише при втраті свідомості або добровільно; [2024]: 1/ДВ відновлює всі заряди Люті на Ініціативі." },
      { lvl: 20, name: "Первісний чемпіон (Primal Champion)", desc: "+4 Сила та +4 Статура (максимум цих характеристик зростає до 24)!" }
    ],
    bard: [
      { lvl: 1, name: "Натхнення барда (Bardic Inspiration)", desc: "Дає союзнику кубик d6–d12 (ХАР разів); у [2024] діє 1 годину та використовується ПІСЛЯ провалу." },
      { lvl: 2, name: "Майстер на всі руки (Jack of All Trades) та Пісня відпочинку (Song of Rest)", desc: "Додає половину БМ (+floor(БМ/2)) до ВСІХ перевірок без володіння (включно з Ініціативою!). У [BG3] дає додатковий Короткий відпочинок." },
      { lvl: 3, name: "Експертність (Expertise)", desc: "Подвоює БМ у 2 обраних навичках (ще у 2 на 9/10 рівні)." },
      { lvl: 5, name: "Джерело натхнення (Font of Inspiration)", desc: "Усі заряди Натхнення барда повертаються на Короткому відпочинку!" },
      { lvl: 7, name: "Контрчари (Countercharm)", desc: "Реакцією [2024] або Дією дає перекид/перевагу проти Страху й Очарування." },
      { lvl: 10, name: "Магічні таємниці (Magical Secrets)", desc: "Дозволяє обирати заклинання зі списків Барда, Жреця, Друїда та Чарівника!" },
      { lvl: 20, name: "Слова творення (Words of Creation)", desc: "[2024]: Завжди підготовлені Слово сили: Зцілення та Слово сили: Смерть (можна вразити 2 цілі поруч!)." }
    ],
    cleric: [
      { lvl: 1, name: "Божественний орден (Divine Order) [2024] / Домен [2014/BG3]", desc: "Захисник (важка броня й бойова зброя) або Тауматург (+1 замовляння і +МУД до Магії/Релігії)." },
      { lvl: 2, name: "Божественний канал (Channel Divinity) та Вигнання нежиті (Turn Undead)", desc: "Магічний ефект домену або вигнання/знищення нежиті на 30 фт." },
      { lvl: 5, name: "Знищення нежиті / Обпалення нежиті (Sear Undead) [2024]", desc: "[2024]: Вигнання нежиті додатково завдає (МУД)d8 променистої шкоди всій нежиті в зоні!" },
      { lvl: 10, name: "Божественне втручання (Divine Intervention)", desc: "[2024]: Дією кастує будь-яке заклинання Жреця ≤5 рівня без комірки та матеріальних компонентів (1/ДВ)!" }
    ],
    druid: [
      { lvl: 1, name: "Первісний орден (Primal Order) [2024] та Мова друїдів (Druidic)", desc: "Вартовий (середня броня й бойова зброя) або Маг (+1 замовляння і +МУД до Природи)." },
      { lvl: 2, name: "Дикий образ (Wild Shape)", desc: "Перетворення на звіра (у [2024]: зберігає власні ХП + Тимчасові ХП; у [2014/BG3]: окремий пул ХП звіра)." },
      { lvl: 18, name: "Звірині чари (Beast Spells)", desc: "Повноцінний каст заклинань у формі звіра без матеріальних компонентів." }
    ],
    fighter: [
      { lvl: 1, name: "Бойовий стиль (Fighting Style), Друге дихання (Second Wind) та Збройова майстерність [2024]", desc: "Лікування 1d10+рівень БД (2–4 заряди на ДВ у [2024], +1 на КВ) та Тактичний розум." },
      { lvl: 2, name: "Порив дій (Action Surge)", desc: "+1 Дія 1/КВ (2/КВ на 17-му). Увага: [2014/BG3] дозволяє заклинання; [2024] забороняє Магічну дію." },
      { lvl: 5, name: "Додаткова атака (Extra Attack)", desc: "2 атаки за дію Атака (3 атаки на 11-му рівні, 4 атаки на 20-му рівні одного Воїна!)." },
      { lvl: 9, name: "Незламний (Indomitable)", desc: "Перекид проваленого рятівного кидка ([2024]: додає весь рівень Воїна до перекиду!)." },
      { lvl: 11, name: "Дві додаткові атаки (Two Extra Attacks)", desc: "3 атаки зброєю в одній дії Атака." },
      { lvl: 20, name: "Три додаткові атаки (Three Extra Attacks)", desc: "4 атаки зброєю в одній дії Атака!" }
    ],
    monk: [
      { lvl: 1, name: "Бойові мистецтва (Martial Arts) та Беззбройний захист", desc: "Кубик ударів d6–d12 [2024] або d4–d10 [2014/BG3], атака й шкода за СПР, бонусний беззбройний удар; КБ = 10+СПР+МУД." },
      { lvl: 2, name: "Ци / Фокус (Ki / Focus) та Неприборканий рух (Unarmored Movement)", desc: "Шквал ударів (2 беззбройні атаки БД), Захист пацієнта та Крок вітру ([2024]: базово без витрати Фокусу!), +10..+30 фт швидкості." },
      { lvl: 3, name: "Відбиття атак (Deflect Attacks)", desc: "Реакцією зменшує вхідну шкоду на 1d10 + СПР + рівень Монаха (у [2024] працює проти ВСІХ рукопашних та дальніх атак!)." },
      { lvl: 5, name: "Додаткова атака та Приголомшливий удар (Stunning Strike)", desc: "2 атаки + за 1 Ци/Фокус накладає стан Оглушений (Stunned) за сейвом СТА." },
      { lvl: 7, name: "Ухилення (Evasion) та Спокій розуму", desc: "0 шкоди при успішному СПР-сейві (половина при провалі); знімання Очарування/Страху." },
      { lvl: 14, name: "Дисциплінований вцілілий / Алмазна душа (Diamond Soul)", desc: "Володіння ВСІМА 6 рятівними кидками (включно з Death Saves!) + перекид за 1 Ци/Фокус!" },
      { lvl: 20, name: "Тіло і розум (Body and Mind) [2024]", desc: "[2024]: +4 Спритність та +4 Мудрість (максимум зростає до 24)!" }
    ],
    paladin: [
      { lvl: 1, name: "Накладання рук (Lay on Hands) та Збройова майстерність [2024]", desc: "Пул лікування 5×рівень ХП (БД у [2024]) та Чуття божественного." },
      { lvl: 2, name: "Божественна кара (Divine Smite) та Бойовий стиль", desc: "Додає +2d8 (+1d8/рівень слота, +1d8 по нежиті/ісчаддям) променистої шкоди при влучанні." },
      { lvl: 5, name: "Додаткова атака (Extra Attack) та Вірний скакун [2024]", desc: "2 атаки за дію; у [2024] завжди підготовлений Пошук скакуна (1/ДВ безкоштовно!)." },
      { lvl: 6, name: "Аура захисту (Aura of Protection)", desc: "Додає модифікатор Харизми (+ХАР, мін. +1) до ВСІХ рятівних кидків вам і союзникам у 10 фт (30 фт на 18-му)!" },
      { lvl: 11, name: "Променисті удари (Radiant Strikes)", desc: "+1d8 променистої шкоди до КОЖНОЇ рукопашної атаки зброєю чи беззбройно!" }
    ],
    ranger: [
      { lvl: 1, name: "Обраний ворог (Favored Enemy) та Збройова майстерність [2024]", desc: "[2024]: Мітка мисливця (Hunter's Mark) підготовлена завжди (2–6 безкоштовних кастів/ДВ) + 2 майстерності." },
      { lvl: 2, name: "Слідопитський дослідник (Deft Explorer) та Бойовий стиль", desc: "Експертність у навичці + 2 мови; вибір Бойового стилю." },
      { lvl: 5, name: "Додаткова атака (Extra Attack)", desc: "2 атаки за дію Атака." },
      { lvl: 6, name: "Бродіння (Roving) [2024]", desc: "+10 фт швидкості та швидкість лазіння й плавання рівна швидкості ходьби (без важкої броні)." }
    ],
    rogue: [
      { lvl: 1, name: "Експертність (Expertise), Прихована атака (Sneak Attack) та Злодійський жаргон", desc: "+1d6..+10d6 шкоди 1/хід при Перевазі або союзнику в 5 фт від цілі." },
      { lvl: 2, name: "Хитра дія (Cunning Action)", desc: "Ривок (Dash), Відхід (Disengage) або Ховання (Hide) Бонусною дією щоходу!" },
      { lvl: 5, name: "Неймовірне ухилення (Uncanny Dodge) та Підступний удар (Cunning Strike) [2024]", desc: "Реакцією зменшує шкоду атаки вдвічі; [2024] обмінює d6 Прихованої атаки на Отруєння, Збиття або Відступ." },
      { lvl: 7, name: "Ухилення (Evasion)", desc: "0 шкоди при успіху СПР-сейву, половина при провалі." },
      { lvl: 11, name: "Надійний талант (Reliable Talent)", desc: "[2024 на 7-му!, 2014 на 11-му]: Будь-який кидок d20 < 10 на навичці з володінням стає 10!" }
    ],
    sorcerer: [
      { lvl: 1, name: "Вроджене чародійство (Innate Sorcery) [2024]", desc: "Бонусною дією на 1 хв: +1 до Save DC заклинань Чародія та Перевага на атаки заклинаннями (2/ДВ)!" },
      { lvl: 2, name: "Джерело магії (Font of Magic)", desc: "Пул Очок чародійства (Sorcery Points) та перетворення їх у комірки й назад." },
      { lvl: 3, name: "Метамагія (Metamagic)", desc: "Прискорене (3 SP в Триєдності), Подвоєне, Тонке, Посилене заклинання тощо." },
      { lvl: 20, name: "Таємничий апофеоз (Arcane Apotheosis) [2024]", desc: "Поки активне Вроджене чародійство — 1 опція Метамагії щоходу БЕЗКОШТОВНО!" }
    ],
    warlock: [
      { lvl: 1, name: "Магія договору (Pact Magic) та Потайні інвокації (Eldritch Invocations)", desc: "Комірки 1–5 рівня відновлюються на Короткому відпочинку; на 1-му рівні [2024] доступний Договір клинка (ХАР на атаки зброєю!)." },
      { lvl: 2, name: "Магічна хитрість (Magical Cunning) [2024]", desc: "1/ДВ за 1 хвилину відновлює половину витрачених комірок Магії договору!" },
      { lvl: 11, name: "Містичний арканум (Mystic Arcanum)", desc: "Заклинання 6/7/8/9 рівня 1/ДВ без слоту (на 11/13/15/17 рівнях)." }
    ],
    wizard: [
      { lvl: 1, name: "Магічне відновлення (Arcane Recovery) та Ритуальний адепт", desc: "1/ДВ на КВ відновлює комірки сумарним рівнем до ceil(рівень Чарівника / 2)." },
      { lvl: 2, name: "Вчений (Scholar) [2024]", desc: "Експертність в одній з академічних навичок (Магія, Історія, Розслідування, Природа або Релігія)." },
      { lvl: 5, name: "Запам'ятовування заклинання (Memorize Spell) [2024]", desc: "Дозволяє замінити 1 підготовлене заклинання на Короткому відпочинку!" },
      { lvl: 18, name: "Майстерність заклинань (Spell Mastery)", desc: "Одне заклинання 1-го рівня (напр. Щит) та одне 2-го рівня (напр. Туманний крок) творяться НЕОБМЕЖЕНО без комірок!" }
    ],
    artificer: [
      { lvl: 1, name: "Магічний майстер (Magical Tinkering)", desc: "Створення дрібних магічних предметів і фокус-інструментів." },
      { lvl: 2, name: "Інфузії предметів / Плани (Infuse Item / Replicate Magic Item)", desc: "Наповнення звичайної зброї/броні магією (+1/+2) та створення магічних предметів." },
      { lvl: 6, name: "Експертність у всіх інструментах (Tool Expertise)", desc: "Подвійний БМ при роботі будь-яким інструментом із володінням." },
      { lvl: 7, name: "Спалах геніальності (Flash of Genius)", desc: "Реакцією додає +ІНТ до перевірки чи рятівного кидка собі чи союзнику в 30 фт (ІНТ разів/ДВ)!" },
      { lvl: 10, name: "Адепт магічних предметів (Magic Item Adept)", desc: "Максимум Налаштувань зростає до 4 (до 5 на 14-му, до 6 на 18-му!) + 1/4 ціни і часу крафту." },
      { lvl: 20, name: "Душа винахідництва (Soul of Artifice)", desc: "+1 до ВСІХ рятівних кидків за кожен налаштований магічний предмет (до +6!) + рятунок від смерті!" }
    ]
  };

  root.TRINITY_DATA = {
    STATS_LIST,
    SKILLS_LIST,
    FIGHTING_STYLES,
    WEAPON_MASTERIES,
    STARTING_TIERS,
    CLASS_FEATURES_BY_LEVEL,
    axioms,
    rulesMatrix,
    classes,
    conflicts,
    codexFiles
  };
})(typeof window !== "undefined" ? window : globalThis);
