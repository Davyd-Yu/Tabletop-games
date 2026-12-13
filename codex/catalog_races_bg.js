// Каталог рас/видів та передісторій для «Кодексу Триєдності»
// Усі назви локалізовані єдиним стандартом: Українська назва (English Name)

(function (root) {
  "use strict";

  const RACES = [
    {
      id: "human",
      name: "Людина (Human)",
      edition: "2024 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "human",
      bonusSkills: 1,
      extraOriginFeat: true,
      traits: [
        "Винахідливість (Resourceful): Героїчне натхнення після Довгого відпочинку [2024]",
        "Майстерність: +1 будь-яка навичка + 1 додаткова Риса походження (Origin Feat) [2024]",
        "Цивільна міліція (Civil Militia) [BG3]: володіння списами, алебардами, глефами, легкими обладунками та щитами"
      ]
    },
    {
      id: "high_elf",
      name: "Вищий ельф (High Elf)",
      edition: "2014 / 2024 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "elf",
      fixedSkills: ["perception"],
      traits: [
        "Темний зір 60 фт, Фейське походження (перевага проти очарування, імунітет до сну)",
        "1 безкоштовне замовляння Чарівника (напр. Вогняна стріла (Fire Bolt))",
        "На 3-му і 5-му рівнях [2024]: Туманний крок (Misty Step) та Виявлення магії (Detect Magic) 1/ДВ"
      ]
    },
    {
      id: "wood_elf",
      name: "Лісовий ельф (Wood Elf)",
      edition: "2014 / 2024 / BG3",
      size: "Середній",
      speed: 35,
      darkvision: 60,
      icon: "elf",
      fixedSkills: ["perception", "stealth"],
      traits: [
        "Швидкість 35 фт (Fleet of Foot), Темний зір 60 фт",
        "Маскування в дикій природі (Mask of the Wild)",
        "Сприйнятливість і Скритність (BG3); у 2024 — Друїдське мистецтво, Довгий крок (Longstrider), Без сліду (Pass without Trace)"
      ]
    },
    {
      id: "drow",
      name: "Дроу (Drow)",
      edition: "2014 / 2024 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 120,
      icon: "elf",
      fixedSkills: ["perception"],
      traits: [
        "Покращений Темний зір 120 фт",
        "Магія дроу: Танцюючі вогники (Dancing Lights), Чарівний вогонь (Faerie Fire) (3-й), Темрява (Darkness) (5-й)",
        "У [2024/BG3] немає чутливості до сонячного світла!"
      ]
    },
    {
      id: "eladrin",
      name: "Еладрін (Eladrin)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "fey",
      fixedSkills: ["perception"],
      traits: [
        "Крок фей (Fey Step): телепортація на 30 фт Бонусною дією (БМ/ДВ) із сезонним ефектом",
        "Сезони: Осінь (очарування), Зима (страх), Весна (телепорт союзника), Літо (вогняна шкода)"
      ]
    },
    {
      id: "shadar_kai",
      name: "Шадар-кай (Shadar-kai)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "shadow",
      fixedSkills: ["perception"],
      resistances: ["Некротична (Necrotic)"],
      traits: [
        "Благословення Королеви Воронів (Blessing of the Raven Queen): телепорт 30 фт БД + Опір усій шкоді на 1 раунд (БМ/ДВ)",
        "Опір некротичній шкоді, Фейське походження, Транс (4 год)"
      ]
    },
    {
      id: "mountain_dwarf",
      name: "Гірський дворф (Mountain Dwarf)",
      edition: "2014 / BG3",
      size: "Середній",
      speed: 25,
      darkvision: 60,
      icon: "dwarf",
      resistances: ["Отрута (Poison)"],
      traits: [
        "Дворфійська стійкість (перевага проти отруєння, опір отруті)",
        "Володіння легкими й середніми обладунками та бойовими сокирами/молотами",
        "Знання каменю (Stonecunning)"
      ]
    },
    {
      id: "hill_dwarf",
      name: "Пагорбовий дворф (Hill Dwarf)",
      edition: "2014 / 2024 / BG3",
      size: "Середній",
      speed: 25,
      darkvision: 60,
      icon: "dwarf",
      hpPerLevel: 1,
      resistances: ["Отрута (Poison)"],
      traits: [
        "Дворфійська витривалість (Dwarven Toughness): +1 ХП за кожен рівень персонажа!",
        "У [2024] базовий Дворф поєднує +1 ХП/рівень, швидкість 30 фт та Темний зір 120 фт"
      ]
    },
    {
      id: "duergar",
      name: "Дуергар (Duergar)",
      edition: "2014 / MPMM / BG3",
      size: "Середній",
      speed: 25,
      darkvision: 120,
      icon: "dwarf",
      resistances: ["Отрута (Poison)"],
      traits: [
        "Покращений Темний зір 120 фт, стійкість до ілюзій, очарування й паралічу",
        "Дуергарська магія: Збільшення (Enlarge) на 3-му та Невидимість (Invisibility) на 5-му (у BG3 необмежено поза боєм!)"
      ]
    },
    {
      id: "lightfoot_halfling",
      name: "Легконогий напіврослик (Lightfoot Halfling)",
      edition: "2014 / 2024 / BG3",
      size: "Малий",
      speed: 25,
      darkvision: 0,
      icon: "halfling",
      traits: [
        "Везучий (Lucky): автоматично перекидає 1 на d20 (атака, перевірка, рятівний кидок)!",
        "Хоробрий (перевага проти страху), Спритність напіврослика, Природна скритність"
      ]
    },
    {
      id: "stout_halfling",
      name: "Кремезний напіврослик (Stout Halfling)",
      edition: "2014 / BG3",
      size: "Малий",
      speed: 25,
      darkvision: 0,
      icon: "halfling",
      resistances: ["Отрута (Poison)"],
      traits: [
        "Везучий (перекид 1 на d20), Хоробрий, Опір отруті та перевага проти отруєння"
      ]
    },
    {
      id: "dragonborn",
      name: "Драконороджений (Dragonborn)",
      edition: "2014 / 2024 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "dragonborn",
      traits: [
        "Драконове походження (вибір стихії: Вогонь, Холод, Електрика, Кислота, Отрута)",
        "Оружие подиху (Breath Weapon): [2024] замінює 1 атаку з атаки (1d10->4d10), Темний зір 60 фт та Політ на 5-му рівні (10 хв 1/ДВ)!"
      ]
    },
    {
      id: "forest_gnome",
      name: "Лісовий гном (Forest Gnome)",
      edition: "2014 / 2024 / BG3",
      size: "Малий",
      speed: 25,
      darkvision: 60,
      icon: "gnome",
      traits: [
        "Гном'яча кмітливість (перевага на рятівні кидки ІНТ, МУД, ХАР проти магії!)",
        "Мала ілюзія (Minor Illusion), Розмова з тваринами (Speak with Animals)"
      ]
    },
    {
      id: "rock_gnome",
      name: "Скельний гном (Rock Gnome)",
      edition: "2014 / 2024 / BG3",
      size: "Малий",
      speed: 25,
      darkvision: 60,
      icon: "gnome",
      traits: [
        "Гном'яча кмітливість (перевага на ментальні сейви проти магії)",
        "Подвійний Бонус майстерності для Історії (BG3) або Механік/Фокусник [2024]"
      ]
    },
    {
      id: "deep_gnome",
      name: "Глибинний гном (Deep Gnome)",
      edition: "2014 / MPMM / BG3",
      size: "Малий",
      speed: 25,
      darkvision: 120,
      icon: "gnome",
      traits: [
        "Темний зір 120 фт, Гном'яча кмітливість (перевага на сейви ІНТ/МУД/ХАР)",
        "Кам'яний камуфляж (Stone Camouflage): перевага на Скритність (Stealth)!"
      ]
    },
    {
      id: "asmodeus_tiefling",
      name: "Тифлінг Асмодея (Asmodeus Tiefling)",
      edition: "2014 / 2024 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "tiefling",
      resistances: ["Вогонь (Fire)"],
      traits: [
        "Пекельний опір (опір вогню), Темний зір 60 фт",
        "Тауматургія (Thaumaturgy), Пекельна відплата (Hellish Rebuke) (3-й), Темрява (Darkness) (5-й)"
      ]
    },
    {
      id: "mephistopheles_tiefling",
      name: "Тифлінг Мефістофеля (Mephistopheles Tiefling)",
      edition: "2014 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "tiefling",
      resistances: ["Вогонь (Fire)"],
      traits: [
        "Опір вогню, Рука мага (Mage Hand), Палаючі руки (Burning Hands) (3-й), Вогняний клинок (Flame Blade) (5-й)"
      ]
    },
    {
      id: "zariel_tiefling",
      name: "Тифлінг Заріель (Zariel Tiefling)",
      edition: "2014 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "tiefling",
      resistances: ["Вогонь (Fire)"],
      traits: [
        "Опір вогню, Тауматургія, Пекуча кара (Searing Smite) (3-й), Клеймуюча кара (Branding Smite) (5-й)"
      ]
    },
    {
      id: "half_orc",
      name: "Напіворк (Half-Orc)",
      edition: "2014 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "orc",
      fixedSkills: ["intimidation"],
      traits: [
        "Непохитна витривалість (Relentless Endurance): 1/ДВ лишається з 1 ХП замість падіння в 0!",
        "Дикі атаки (Savage Attacks): +1 додатковий кубик шкоди зброєю при критичному влучанні!"
      ]
    },
    {
      id: "orc",
      name: "Орк (Orc)",
      edition: "2024 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 120,
      icon: "orc",
      traits: [
        "Приплив адреналіну (Adrenaline Rush): Ривок (Dash) Бонусною дією + Тимчасові ХП = БМ (БМ/КВ!)",
        "Непохитна витривалість (1/ДВ з 1 ХП замість 0), Темний зір 120 фт"
      ]
    },
    {
      id: "half_elf",
      name: "Напівельф (Half-Elf)",
      edition: "2014 / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "elf",
      bonusSkills: 2,
      traits: [
        "Темний зір 60 фт, Фейське походження",
        "Універсальність умінь [2014]: +2 будь-які навички; у [BG3] — Цивільна міліція (щити та легкі обладунки) + підвиди (Вищий/Лісовий/Дроу)"
      ]
    },
    {
      id: "githyanki",
      name: "Гітьянки (Githyanki)",
      edition: "2014 / MPMM / BG3",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "gith",
      traits: [
        "Астральне знання (Astral Knowledge) [BG3/MPMM]: володіння всіма навичками однієї обраної характеристики до ДВ!",
        "Володіння легкими/середніми обладунками й мечами [2014/BG3], Невидима Рука мага, Посилений стрибок (3-й), Туманний крок (5-й)"
      ]
    },
    {
      id: "aasimar",
      name: "Аасімар (Aasimar)",
      edition: "2014 / 2024",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "celestial",
      resistances: ["Некротична (Necrotic)", "Промениста (Radiant)"],
      traits: [
        "Небесний опір (некротика й промениста), Цілющі руки (лікування рівне БМ d4 або рівню)",
        "Небесне одкровення (3-й): Крила (Політ 30 фт), Промениста душа або Внутрішнє сяйво Бонусною дією!"
      ]
    },
    {
      id: "goliath",
      name: "Голіаф (Goliath)",
      edition: "2014 / 2024",
      size: "Середній",
      speed: 35,
      darkvision: 0,
      icon: "orc",
      traits: [
        "Велетенське походження [2024]: вибір сили Велетня (Морозний, Кам'яний, Хмарний — телепорт БД!, Вогняний, Пагорбовий — збиття з ніг!, Грозовий)",
        "Швидкість 35 фт, Велика форма (Large Form) на 5-му рівні (+10 фт швидкості і перевага на СИЛ)"
      ]
    },
    {
      id: "fire_genasi",
      name: "Вогняний дженазі (Fire Genasi)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "elemental",
      resistances: ["Вогонь (Fire)"],
      traits: ["Темний зір 60 фт, Опір вогню, Сотворіння полум'я (Produce Flame), Палаючі руки (3-й), Вогняний клинок (5-й)"]
    },
    {
      id: "water_genasi",
      name: "Водяний дженазі (Water Genasi)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "elemental",
      resistances: ["Кислота (Acid)"],
      traits: ["Швидкість плавання 30 фт, Дихання під водою, Опір кислоті, Сотворіння/знищення води (Create or Destroy Water)"]
    },
    {
      id: "air_genasi",
      name: "Повітряний дженазі (Air Genasi)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 35,
      darkvision: 60,
      icon: "elemental",
      resistances: ["Електрика (Lightning)"],
      traits: ["Швидкість 35 фт, Нескінченне дихання, Опір електриці, Крок без сліду (3-й), Левітація (5-й)"]
    },
    {
      id: "earth_genasi",
      name: "Земляний дженазі (Earth Genasi)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "elemental",
      traits: ["Земляний крок (ігнорує важкопрохідну місцевість), Злиття з каменем: Захист від зброї (Blade Ward) Бонусною дією!"]
    },
    {
      id: "tabaxi",
      name: "Табаксі (Tabaxi)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "beast",
      fixedSkills: ["perception", "stealth"],
      traits: ["Котяча спритність (Feline Agility): подвоєння швидкості на 1 хід без ресурсів!", "Кігті 1d6, Лазіння 30 фт, Сприйнятливість і Скритність"]
    },
    {
      id: "tortle",
      name: "Тортл (Tortle)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "beast",
      fixedSkills: ["survival"],
      acBase: 17,
      traits: ["Природний панцир: базовий КБ = 17 (фіксований, можна тримати Щит!), Затримка дихання 1 год, Кігті 1d6"]
    },
    {
      id: "warforged",
      name: "Кований (Warforged)",
      edition: "2014 / ERLW",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "construct",
      acBonus: 1,
      bonusSkills: 1,
      resistances: ["Отрута (Poison)"],
      traits: ["Інтегрований захист: +1 до КБ!", "Конструктивна стійкість (імунітет до хвороб, не їсть/не спить), +1 навичка та інструмент"]
    },
    {
      id: "shifter",
      name: "Перевертень (Shifter)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "beast",
      bonusSkills: 1,
      traits: ["Перетворення Бонусною дією (БМ/ДВ): Тимчасові ХП = 2×БМ + ефект підвиду (Beasthide +1 КБ, Wildhunt блокує перевагу по вас)"]
    },
    {
      id: "changeling",
      name: "Чейнджлінг (Changeling)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "illusion",
      bonusSkills: 2,
      traits: ["Зміна зовнішності (Shapechanger) Дією необмежено", "+2 соціальні навички на вибір"]
    },
    {
      id: "firbolg",
      name: "Фірболг (Firbolg)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "fey",
      traits: ["Прихований крок (Hidden Step): невидимість на 1 хід Бонусною дією (БМ/ДВ)", "Магія фірболга: Виявлення магії, Маскування"]
    },
    {
      id: "kenku",
      name: "Кенку (Kenku)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "beast",
      bonusSkills: 2,
      traits: ["Спогад кенку (Kenku Recall): перевага на перевірку навички, якою володієш (БМ/ДВ)", "+2 навички, Ідеальна мімікрія"]
    },
    {
      id: "lizardfolk",
      name: "Ящеролюд (Lizardfolk)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "dragonborn",
      bonusSkills: 2,
      traits: ["Природна броня (13 + СПР), Укус голоду (БД атака + Тимчасові ХП = БМ), Плавання 30 фт"]
    },
    {
      id: "satyr",
      name: "Сатир (Satyr)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 35,
      darkvision: 0,
      icon: "fey",
      fixedSkills: ["performance", "persuasion"],
      traits: ["Опір магії (Magic Resistance): перевага на всі рятівні кидки проти заклинань!", "Тип: Фея, Швидкість 35 фт, Радісні стрибки (+1d8)"]
    },
    {
      id: "fairy",
      name: "Фея (Fairy)",
      edition: "2014 / MPMM",
      size: "Малий",
      speed: 30,
      darkvision: 0,
      icon: "fey",
      traits: ["Швидкість польоту рівна швидкості ходьби (у легкій броні чи без броні)!", "Друїдське мистецтво, Чарівний вогонь (3-й), Збільшення/Зменшення (5-й)"]
    },
    {
      id: "aarakocra",
      name: "Ааракокра (Aarakocra)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 0,
      icon: "celestial",
      traits: ["Політ 30 фт [MPMM] або 50 фт [2014] (без середньої/важкої броні)", "Порив вітру (Gust of Wind) (3-й), Кігті 1d6"]
    },
    {
      id: "goblin",
      name: "Гоблін (Goblin)",
      edition: "2014 / MPMM",
      size: "Малий",
      speed: 30,
      darkvision: 60,
      icon: "monstrous",
      traits: ["Спритний втеча (Nimble Escape): Відхід або Ховання Бонусною дією!", "Лють дрібного (+БМ шкоди, БМ/ДВ)"]
    },
    {
      id: "bugbear",
      name: "Багбір (Bugbear)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "monstrous",
      fixedSkills: ["stealth"],
      traits: ["Довгі руки (+5 фт досяжності в свій хід!)", "Раптова атака (+2d6 шкоди по ворогах, що ще не ходили в бою!)"]
    },
    {
      id: "hobgoblin",
      name: "Хобгоблін (Hobgoblin)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "monstrous",
      traits: ["Дар фей (Fey Gift): Допомога (Help) Бонусною дією + бонуси союзникам", "Удача багатьох (+1/+2/+3 до кидка)"]
    },
    {
      id: "kobold",
      name: "Кобольд (Kobold)",
      edition: "2014 / MPMM",
      size: "Малий",
      speed: 30,
      darkvision: 60,
      icon: "dragonborn",
      traits: ["Драконячий клич (Draconic Cry): Бонусною дією дає перевагу всім союзникам в 10 фт (БМ/ДВ)!", "Безкоштовне замовляння Чародія"]
    },
    {
      id: "yuan_ti",
      name: "Юань-ті (Yuan-ti)",
      edition: "2014 / MPMM",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "monstrous",
      resistances: ["Отрута (Poison)"],
      traits: ["Опір магії (Magic Resistance): перевага на рятівні кидки проти заклинань!", "Опір отруті, Внутрішня магія (Навіювання)"]
    },
    {
      id: "dhampir",
      name: "Дампір (Dhampir)",
      edition: "2014 / VRGR",
      size: "Середній",
      speed: 35,
      darkvision: 60,
      icon: "undead",
      bonusSkills: 2,
      traits: ["Швидкість 35 фт, Павуче лазіння (Spider Climb) постійно (на 3-му навіть без рук!)", "Вампірський укус (1d4+СТА, лікує або додає бонус до наступної перевірки)"]
    },
    {
      id: "reborn",
      name: "Відроджений (Reborn)",
      edition: "2014 / VRGR",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "undead",
      bonusSkills: 2,
      resistances: ["Отрута (Poison)"],
      traits: ["Знання минулого життя (+1d6 до перевірок навичок, БМ/ДВ)", "Безсмертна природа (перевага проти смерті й отрути, 4 год відпочинку)"]
    },
    {
      id: "vintorio_red",
      name: "Вінторіо — Червоний (Red Vintorio) [Epic Legacy]",
      edition: "Epic Legacy CC",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "fey",
      isEpicRace: true,
      fixedSkills: ["persuasion"],
      traits: [
        "Епічний гуманоїд (Epic Humanoid): вважається Епічною істотою, +2 ХАР (макс. 30 за умовами Епічної раси).",
        "Подвоєний Бонус майстерності для перевірок Переконання (Persuasion); заміна атак на емоційну дипломатію.",
        "Червоний Вінторіо: потужний резонуючий бас, опір магічному зачаруванню та формування емоційних зв'язків."
      ]
    },
    {
      id: "vintorio_white",
      name: "Вінторіо — Білий (White Vintorio) [Epic Legacy]",
      edition: "Epic Legacy CC",
      size: "Середній",
      speed: 30,
      darkvision: 60,
      icon: "celestial",
      isEpicRace: true,
      fixedSkills: ["insight"],
      traits: [
        "Епічний гуманоїд (Epic Humanoid): вважається Епічною істотою, +2 ХАР (ліміт 30).",
        "Ефірний музичний голос: відчуття емоційних профілів істот та регенерація втрачених частин тіла.",
        "Білий Вінторіо: витончена магічна гармонія та дипломатичний вплив."
      ]
    },
    {
      id: "spellweaver",
      name: "Ткач заклять (Spellweaver) [Epic Legacy]",
      edition: "Epic Legacy CC",
      size: "Середній",
      speed: 30,
      darkvision: 120,
      icon: "magic",
      isEpicRace: true,
      fixedSkills: ["arcana"],
      traits: [
        "Епічний гуманоїд (Epic Humanoid): вважається Епічною істотою.",
        "Потужний інтелект: +2 до двох із ІНТ/МУД/ХАР (максимум 30 для цих характеристик).",
        "Школа спорідненості та Збирач лору: телепатичне мовлення та природна майстерність у Кузні заклять."
      ]
    },
    {
      id: "kitsune",
      name: "Кіцуне (Kitsune) [Epic Legacy]",
      edition: "Epic Legacy CC",
      size: "Середній",
      speed: 35,
      darkvision: 60,
      icon: "fey",
      isEpicRace: true,
      fixedSkills: ["deception"],
      traits: [
        "Епічний гуманоїд (Epic Humanoid): вважається Епічною істотою; тривалість життя рівно 999 років.",
        "Фейська витонченість: +2 до ІНТ, МУД або ХАР (макс. 30).",
        "Форма фейської лисиці та Чари душ: перетворення на швидку лисицю, ілюзії й висока маневреність."
      ]
    }
  ];

  const BACKGROUNDS = [
    {
      id: "acolyte",
      name: "Послушник (Acolyte)",
      edition: "2014 / 2024 / BG3",
      icon: "holy",
      skills: ["insight", "religion"],
      tools: ["Набір каліграфа (Calligrapher's Supplies)"],
      originFeatId: "magic_initiate_cleric_2024",
      gold: 8,
      equipment: ["Святий символ (Holy Symbol)", "Молитовник", "Пергамент ×10"],
      summary: "Служитель храму. Дає Рису походження: Посвячений у магію (Жрець) [2024]."
    },
    {
      id: "artisan",
      name: "Ремісник гільдії (Artisan / Guild Artisan)",
      edition: "2014 / 2024 / BG3",
      icon: "craft",
      skills: ["investigation", "persuasion"],
      tools: ["Інструменти ремісника (Artisan's Tools)"],
      originFeatId: "crafter_2024",
      gold: 32,
      equipment: ["Інструменти ремісника (Artisan's Tools)", "Купецька вага", "Дорожній одяг"],
      summary: "Майстер цеху. Дає Рису походження: Майстер (Crafter) [2024]."
    },
    {
      id: "charlatan",
      name: "Шарлатан (Charlatan)",
      edition: "2014 / 2024 / BG3",
      icon: "shadow",
      skills: ["deception", "sleight_of_hand"],
      tools: ["Набір для фальсифікації (Forgery Kit)"],
      originFeatId: "skilled_2024",
      gold: 15,
      equipment: ["Набір для гриму", "Підроблені печатки", "Дорогий одяг"],
      summary: "Майстер афер і маскування. Дає Рису походження: Вправний (Skilled) [2024]."
    },
    {
      id: "criminal",
      name: "Злочинець (Criminal)",
      edition: "2014 / 2024 / BG3",
      icon: "shadow",
      skills: ["sleight_of_hand", "stealth"],
      tools: ["Злодійські інструменти (Thieves' Tools)"],
      originFeatId: "alert_2024",
      gold: 16,
      equipment: ["Злодійські інструменти (Thieves' Tools)", "Ломик", "Темний плащ із каптуром"],
      summary: "Підпільний оперативник. Дає Рису походження: Пильний (Alert) [2024]."
    },
    {
      id: "entertainer",
      name: "Артист (Entertainer)",
      edition: "2014 / 2024 / BG3",
      icon: "music",
      skills: ["acrobatics", "performance"],
      tools: ["Музичний інструмент (Musical Instrument)"],
      originFeatId: "musician_2024",
      gold: 11,
      equipment: ["Музичний інструмент", "Костюм артиста", "Дзеркало"],
      summary: "Співак, акробат чи скальд. Дає Рису походження: Музикант (Musician) [2024]."
    },
    {
      id: "farmer",
      name: "Селянин / Фермер (Farmer)",
      edition: "2024",
      icon: "nature",
      skills: ["animal_handling", "nature"],
      tools: ["Інструменти теслі (Carpenter's Tools)"],
      originFeatId: "tough_2024",
      gold: 30,
      equipment: ["Серп (Sickle)", "Лопата", "Залізний казанок"],
      summary: "Загартований працею землі. Дає Рису походження: Міцний (Tough) [2024]."
    },
    {
      id: "guard",
      name: "Гвардієць (Guard)",
      edition: "2024",
      icon: "blade",
      skills: ["athletics", "perception"],
      tools: ["Гральний набір (Gaming Set)"],
      originFeatId: "alert_2024",
      gold: 12,
      equipment: ["Спис (Spear)", "Легкий арбалет (Light Crossbow)", "Ліхтар із каптуром"],
      summary: "Сторожовий вартовий. Дає Рису походження: Пильний (Alert) [2024]."
    },
    {
      id: "guide",
      name: "Провідник (Guide)",
      edition: "2024",
      icon: "nature",
      skills: ["stealth", "survival"],
      tools: ["Інструменти картографа (Cartographer's Tools)"],
      originFeatId: "magic_initiate_druid_2024",
      gold: 3,
      equipment: ["Короткий лук (Shortbow)", "Спальник", "Сагайдак (20 стріл)"],
      summary: "Знавець диких стежок. Дає Рису походження: Посвячений у магію (Друїд) [2024]."
    },
    {
      id: "hermit",
      name: "Відлюдник (Hermit)",
      edition: "2014 / 2024 / BG3",
      icon: "nature",
      skills: ["medicine", "religion"],
      tools: ["Набір травника (Herbalism Kit)"],
      originFeatId: "healer_2024",
      gold: 16,
      equipment: ["Набір травника (Herbalism Kit)", "Спальник", "Книга роздумів"],
      summary: "Самотній шукач істини. Дає Рису походження: Цілитель (Healer) [2024]."
    },
    {
      id: "merchant",
      name: "Купець (Merchant)",
      edition: "2024",
      icon: "coin",
      skills: ["animal_handling", "persuasion"],
      tools: ["Інструменти навігатора (Navigator's Tools)"],
      originFeatId: "lucky_2024",
      gold: 22,
      equipment: ["Мішок монет", "Сумка-перекидайка", "Дорожній одяг"],
      summary: "Торговець караванів. Дає Рису походження: Везунчик (Lucky) [2024]."
    },
    {
      id: "noble",
      name: "Шляхтич (Noble)",
      edition: "2014 / 2024 / BG3",
      icon: "royal",
      skills: ["history", "persuasion"],
      tools: ["Гральний набір (Gaming Set)"],
      originFeatId: "skilled_2024",
      gold: 29,
      equipment: ["Розкішний одяг", "Перстень-печатка", "Парфум"],
      summary: "Аристократичний рід. Дає Рису походження: Вправний (Skilled) [2024]."
    },
    {
      id: "outlander",
      name: "Чужоземець (Outlander)",
      edition: "2014 / BG3",
      icon: "nature",
      skills: ["athletics", "survival"],
      tools: ["Музичний інструмент (Musical Instrument)"],
      originFeatId: "tough_2024",
      gold: 10,
      equipment: ["Бойовий посох (Quarterstaff)", "Мисливський капкан", "Мисливський трофей"],
      summary: "Дикий мисливець із глибинки (BG3/2014). Рекомендована риса: Міцний (Tough) [2024]."
    },
    {
      id: "sage",
      name: "Мудрець (Sage)",
      edition: "2014 / 2024 / BG3",
      icon: "book",
      skills: ["arcana", "history"],
      tools: ["Набір каліграфа (Calligrapher's Supplies)"],
      originFeatId: "magic_initiate_wizard_2024",
      gold: 8,
      equipment: ["Чорнильниця", "Перо", "Пергамент ×8", "Том знань"],
      summary: "Дослідник давніх манускриптів. Дає Рису походження: Посвячений у магію (Чарівник) [2024]."
    },
    {
      id: "sailor",
      name: "Моряк (Sailor)",
      edition: "2014 / 2024 / BG3",
      icon: "sea",
      skills: ["acrobatics", "perception"],
      tools: ["Інструменти навігатора (Navigator's Tools)"],
      originFeatId: "tavern_brawler_2024",
      gold: 20,
      equipment: ["Кинджал (Dagger)", "Мотузка 50 фт", "Амулет удачі"],
      summary: "Вовк морів. Дає Рису походження: Трактирний забіяка (Tavern Brawler) [2024]."
    },
    {
      id: "scribe",
      name: "Писар (Scribe)",
      edition: "2024",
      icon: "book",
      skills: ["investigation", "perception"],
      tools: ["Набір каліграфа (Calligrapher's Supplies)"],
      originFeatId: "skilled_2024",
      gold: 23,
      equipment: ["Набір каліграфа (Calligrapher's Supplies)", "Пергамент ×12", "Лампа"],
      summary: "Архіваріус та шифрувальник. Дає Рису походження: Вправний (Skilled) [2024]."
    },
    {
      id: "soldier",
      name: "Солдат (Soldier)",
      edition: "2014 / 2024 / BG3",
      icon: "blade",
      skills: ["athletics", "intimidation"],
      tools: ["Гральний набір (Gaming Set)"],
      originFeatId: "savage_attacker_2024",
      gold: 14,
      equipment: ["Спис (Spear)", "Короткий лук (Shortbow)", "Набір цілителя (Healer's Kit)"],
      summary: "Ветеран битв. Дає Рису походження: Жорстокий нападник (Savage Attacker) [2024]."
    },
    {
      id: "urchin",
      name: "Безпритульний (Urchin)",
      edition: "2014 / BG3",
      icon: "shadow",
      skills: ["sleight_of_hand", "stealth"],
      tools: ["Набір для гриму (Disguise Kit)", "Злодійські інструменти (Thieves' Tools)"],
      originFeatId: "lucky_2024",
      gold: 10,
      equipment: ["Малий ніж", "Карта міста", "Талісман на пам'ять"],
      summary: "Виходець із вуличних нетрів (2014/BG3). Рекомендована риса: Везунчик (Lucky) [2024]."
    },
    {
      id: "wayfarer",
      name: "Мандрівник (Wayfarer)",
      edition: "2024",
      icon: "shadow",
      skills: ["insight", "stealth"],
      tools: ["Злодійські інструменти (Thieves' Tools)"],
      originFeatId: "lucky_2024",
      gold: 16,
      equipment: ["Кинджал (Dagger) ×2", "Злодійські інструменти (Thieves' Tools)", "Фляга"],
      summary: "Волоцюга доріг [2024]. Дає Рису походження: Везунчик (Lucky) [2024]."
    },
    {
      id: "folk_hero",
      name: "Народний герой (Folk Hero)",
      edition: "2014 / BG3",
      icon: "holy",
      skills: ["animal_handling", "survival"],
      tools: ["Інструменти ремісника (Artisan's Tools)"],
      originFeatId: "tough_2024",
      gold: 10,
      equipment: ["Лопата", "Залізний казанок", "Простий одяг"],
      summary: "Захисник простих людей (2014/BG3). Рекомендована риса: Міцний (Tough) [2024]."
    },
    {
      id: "dark_urge",
      name: "Темна Спокуса (The Dark Urge)",
      edition: "BG3",
      icon: "undead",
      skills: ["medicine", "intimidation"],
      tools: ["Набір отруйника (Poisoner's Kit)"],
      originFeatId: "savage_attacker_2024",
      gold: 25,
      equipment: ["Вишуканий кинджал", "Заплямований плащ", "Таємничі спогади"],
      summary: "Ексклюзивна передісторія BG3: спадкоємець Баала. Натхнення за прояви жорстокості та таємна спадщина."
    },
    {
      id: "feylost",
      name: "Викрадений феями (Feylost)",
      edition: "2014 / WBtW",
      icon: "nature",
      skills: ["deception", "survival"],
      tools: ["Музичний інструмент (Musical Instrument)"],
      originFeatId: "magic_initiate_druid_2024",
      gold: 12,
      equipment: ["Фейська прикраса", "3 магічні дрібнички"],
      summary: "Той, хто виріс у Країні Фей."
    }
  ];

  root.TRINITY_RACES_BG = { RACES, BACKGROUNDS };
})(typeof window !== "undefined" ? window : globalThis);
