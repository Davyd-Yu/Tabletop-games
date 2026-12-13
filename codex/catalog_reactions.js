// Повний каталог Хоумбрю-системи Елементальних Реакцій та Фізичних Дебафів «Кодексу Триєдності»
// Усі відстані конвертовано у фути (фт), усі терміни узгоджено з канонічним словником 05_standardized_glossary.txt

(function (root) {
  "use strict";

  // Унікальні SVG-іконки (40 різних геометричних емблем: 4 фіз./силових + 10 стихій + 21 пара + 4 ланцюги + 1 каскад)
  function getReactionIconSvg(id, color) {
    const c = color || "#f4d06f";
    const icons = {
      // Фізичні + Силова (4)
      bludgeoning: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="7" width="18" height="10" rx="2" fill="${c}" fill-opacity="0.2"/><path d="M20 17v16M13 31c2 2 12 2 14 0M9 12h2M29 12h2"/><path d="M8 25l4-3M32 25l-4-3" opacity="0.7"/></g>`,
      piercing: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="20,4 25,18 20,35 15,18" fill="${c}" fill-opacity="0.22"/><line x1="20" y1="4" x2="20" y2="35"/><circle cx="20" cy="18" r="2.2" fill="${c}"/><path d="M11 18h4M25 18h4" opacity="0.7"/></g>`,
      slashing: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 31C14 21 21 12 31 6c-3 10-10 19-20 26z" fill="${c}" fill-opacity="0.22"/><path d="M7 13l9 7M14 7l7 6" opacity="0.75"/><circle cx="13" cy="29" r="2" fill="${c}"/></g>`,
      force: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"><polygon points="20,4 26,14 36,20 26,26 20,36 14,26 4,20 14,14" fill="${c}" fill-opacity="0.22"/><circle cx="20" cy="20" r="5"/><circle cx="20" cy="20" r="1.8" fill="${c}"/></g>`,

      // 10 Елементів
      fire: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"><path d="M20 5c4 6 10 10 10 17a10 10 0 0 1-20 0c0-5 3-9 6-12 0 4 2 6 4 6-1-4 0-8 0-11z" fill="${c}" fill-opacity="0.25"/><path d="M20 19c2 2 3.5 4 3.5 6.5a3.5 3.5 0 0 1-7 0c0-2 1.5-4.5 3.5-6.5z" fill="${c}"/></g>`,
      cold: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><line x1="20" y1="4" x2="20" y2="36"/><line x1="6" y1="12" x2="34" y2="28"/><line x1="34" y1="12" x2="6" y2="28"/><path d="M16 8l4 4 4-4M16 32l4-4 4 4M9 17l4-2-1-4M31 23l-4 2 1 4" /><circle cx="20" cy="20" r="3.5" fill="${c}" fill-opacity="0.3"/></g>`,
      acid: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"><path d="M16 6h8v7l7 14a5 5 0 0 1-4.5 7h-13A5 5 0 0 1 9 27l7-14V6z" fill="${c}" fill-opacity="0.2"/><path d="M14 6h12M12 27h16"/><circle cx="17" cy="22" r="1.4" fill="${c}"/><circle cx="23" cy="24" r="1.8" fill="${c}"/><circle cx="20" cy="17" r="1.2" fill="${c}"/></g>`,
      alkali: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"><polygon points="20,5 33,12.5 33,27.5 20,35 7,27.5 7,12.5" fill="${c}" fill-opacity="0.2"/><polygon points="20,11 28,15.5 28,24.5 20,29 12,24.5 12,15.5"/><circle cx="20" cy="20" r="2.6" fill="${c}"/></g>`,
      lightning: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="23,4 10,21 19,21 16,36 30,18 21,18" fill="${c}" fill-opacity="0.28"/></g>`,
      thunder: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round"><circle cx="20" cy="20" r="4" fill="${c}" fill-opacity="0.35"/><path d="M13 13a10 10 0 0 0 0 14M27 13a10 10 0 0 1 0 14"/><path d="M8.5 8.5a16 16 0 0 0 0 23M31.5 8.5a16 16 0 0 1 0 23"/></g>`,
      poison: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="17" r="9" fill="${c}" fill-opacity="0.2"/><rect x="15" y="25" width="10" height="5" rx="1"/><circle cx="16.5" cy="16" r="1.8" fill="${c}"/><circle cx="23.5" cy="16" r="1.8" fill="${c}"/><path d="M20 20v3M17 30v4M23 30v4"/></g>`,
      necrotic: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M25 7A12 12 0 1 0 31 28 10 10 0 1 1 25 7z" fill="${c}" fill-opacity="0.24"/><path d="M17 16l6 6M23 16l-6 6"/><circle cx="29" cy="12" r="2" fill="${c}"/></g>`,
      radiant: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round"><circle cx="20" cy="20" r="6" fill="${c}" fill-opacity="0.3"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6M9 9l4.5 4.5M26.5 26.5L31 31M31 9l-4.5 4.5M13.5 26.5L9 31"/></g>`,
      psychic: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20c3-7 9-10 13-10s10 3 13 10c-3 7-9 10-13 10S10 27 7 20z" fill="${c}" fill-opacity="0.2"/><circle cx="20" cy="20" r="4.5"/><path d="M20 5c2 3-2 4 0 7M20 28c2 3-2 4 0 7" opacity="0.8"/></g>`,

      // 21 Парна реакція
      thermal_shock: `<g stroke="${c}" stroke-width="1.8" fill="none"><polygon points="20,4 24,16 36,20 24,24 20,36 16,24 4,20 16,16" fill="${c}" fill-opacity="0.22"/><path d="M12 12l16 16M28 12L12 28"/><circle cx="20" cy="20" r="3" fill="${c}"/></g>`,
      toxic_detonation: `<g stroke="${c}" stroke-width="1.8" fill="none"><circle cx="20" cy="20" r="11" stroke-dasharray="4 3" fill="${c}" fill-opacity="0.18"/><polygon points="20,7 24,16 33,15 26,22 30,31 20,26 10,31 14,22 7,15 16,16" /><circle cx="20" cy="20" r="2.2" fill="${c}"/></g>`,
      plasma_flash: `<g stroke="${c}" stroke-width="1.8" fill="none"><circle cx="20" cy="20" r="9" fill="${c}" fill-opacity="0.25"/><path d="M20 3v8M20 29v8M3 20h8M29 20h8M15 13l10 7-8 7" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      caustic_fumes: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M11 28c-3 0-4-4-2-7 1-3 5-4 7-2 2-4 7-4 9 0 3-1 6 2 5 6-1 3-3 3-6 3H11z" fill="${c}" fill-opacity="0.22"/><path d="M14 14c0-3 2-5 0-8M20 12c0-3 2-5 0-8M26 14c0-3 2-5 0-8"/></g>`,
      solar_furnace: `<g stroke="${c}" stroke-width="1.8" fill="none"><polygon points="20,5 32,20 20,35 8,20" fill="${c}" fill-opacity="0.2"/><circle cx="20" cy="20" r="6"/><path d="M20 9v3M20 28v3M9 20h3M28 20h3"/></g>`,
      superconductivity: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><polygon points="20,6 32,20 20,34 8,20" fill="${c}" fill-opacity="0.16"/><path d="M10 20h5l3-6 4 12 3-6h5"/></g>`,
      ice_shatter: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linejoin="round"><polygon points="10,9 21,6 31,15 27,31 11,32 7,20" fill="${c}" fill-opacity="0.18"/><path d="M21 6l-3 14 9 11M7 20l11 0 13-5"/></g>`,
      crystalline_monolith: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linejoin="round"><polygon points="20,4 29,12 27,34 13,34 11,12" fill="${c}" fill-opacity="0.24"/><path d="M20 4v30M11 12l9 6 9-6"/></g>`,
      violent_neutralization: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M9 28a11 11 0 0 1 22 0z" fill="${c}" fill-opacity="0.22"/><path d="M20 17V6M13 18l-5-7M27 18l5-7M8 32h24"/></g>`,
      cavitation_rupture: `<g stroke="${c}" stroke-width="1.8" fill="none"><circle cx="20" cy="20" r="13"/><circle cx="16" cy="17" r="4" fill="${c}" fill-opacity="0.25"/><circle cx="25" cy="23" r="3" fill="${c}" fill-opacity="0.25"/><path d="M12 28L28 12" stroke-linecap="round"/></g>`,
      putrid_decay: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M12 8h16l-3 11 5 13H10l5-13z" fill="${c}" fill-opacity="0.18"/><path d="M16 14v12M24 14v12M14 23h12"/></g>`,
      neurolysis: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><circle cx="20" cy="20" r="4" fill="${c}" fill-opacity="0.3"/><path d="M20 16V7l-4-3M20 24v9l4 3M16 20H7l-3 4M24 20h9l3-4M17 17L9 9M23 23l8 8"/></g>`,
      sacred_cauterization: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M20 6v28M12 14h16" /><path d="M12 25c4-4 12-4 16 0" fill="${c}" fill-opacity="0.25"/><circle cx="20" cy="14" r="3" fill="${c}"/></g>`,
      true_storm: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 18a7 7 0 0 1 13-3 5 5 0 0 1 8 4H10z" fill="${c}" fill-opacity="0.2"/><path d="M18 20l-4 7h6l-3 8M25 22a4 4 0 0 1 3 7"/></g>`,
      synaptic_short: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><circle cx="11" cy="14" r="3.5" fill="${c}" fill-opacity="0.25"/><circle cx="29" cy="14" r="3.5" fill="${c}" fill-opacity="0.25"/><circle cx="20" cy="29" r="3.5" fill="${c}" fill-opacity="0.25"/><path d="M14 15l6 3-3 5 3 2M26 15l-4 3"/></g>`,
      resonant_trauma: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><circle cx="20" cy="20" r="13" stroke-dasharray="3 3"/><polygon points="20,10 27,20 20,30 13,20" fill="${c}" fill-opacity="0.24"/><path d="M6 20h5M29 20h5"/></g>`,
      plague_miasma: `<g stroke="${c}" stroke-width="1.8" fill="none"><circle cx="20" cy="13" r="4.5" fill="${c}" fill-opacity="0.22"/><circle cx="13" cy="25" r="4.5" fill="${c}" fill-opacity="0.22"/><circle cx="27" cy="25" r="4.5" fill="${c}" fill-opacity="0.22"/><circle cx="20" cy="21" r="2.2" fill="${c}"/></g>`,
      delirium_nightmare: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M20 20c0-3 3-4 5-2 3 3 1 8-4 9-6 1-11-4-11-10 0-7 6-12 13-11 7 1 12 7 11 15" /><circle cx="20" cy="20" r="2.2" fill="${c}"/></g>`,
      polarity_annihilation: `<g stroke="${c}" stroke-width="1.8" fill="none"><circle cx="15" cy="20" r="9" fill="${c}" fill-opacity="0.22"/><circle cx="25" cy="20" r="9"/><line x1="20" y1="6" x2="20" y2="34" stroke-dasharray="2 2"/></g>`,
      soul_devouring: `<g stroke="${c}" stroke-width="1.8" fill="none" stroke-linejoin="round"><path d="M8 20c4-8 20-8 24 0-4 8-20 8-24 0z" fill="${c}" fill-opacity="0.2"/><path d="M16 14l4 12 4-12M13 18h14"/></g>`,
      apocalyptic_revelation: `<g stroke="${c}" stroke-width="1.8" fill="none"><polygon points="20,5 34,29 6,29" fill="${c}" fill-opacity="0.2"/><circle cx="20" cy="21" r="4.2"/><circle cx="20" cy="21" r="1.4" fill="${c}"/></g>`,

      // 4 Вищі ланцюги + 1 Абсолютний каскад
      absolute_brittleness: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"><polygon points="20,4 32,12 32,28 20,36 8,28 8,12" fill="${c}" fill-opacity="0.22"/><path d="M8 12l12 8 12-8M20 20v16M14 9l6 5 6-5"/></g>`,
      aerosol_thermobar: `<g stroke="${c}" stroke-width="1.9" fill="none"><circle cx="20" cy="20" r="14" stroke-dasharray="5 3"/><circle cx="20" cy="20" r="7" fill="${c}" fill-opacity="0.3"/><path d="M20 4v5M20 31v5M4 20h5M31 20h5M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4"/></g>`,
      hyperstorm_cascade: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="20,4 35,20 20,36 5,20" fill="${c}" fill-opacity="0.2"/><path d="M21 9l-6 10h6l-3 11"/><circle cx="12" cy="14" r="1.6" fill="${c}"/><circle cx="28" cy="26" r="1.6" fill="${c}"/></g>`,
      entropic_apocalypse: `<g stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"><polygon points="20,3 25,13 36,13 28,22 31,34 20,27 9,34 12,22 4,13 15,13" fill="${c}" fill-opacity="0.24"/><circle cx="20" cy="20" r="4.5" fill="${c}" fill-opacity="0.45"/></g>`,
      elemental_continuum_collapse: `<g stroke="${c}" stroke-width="1.9" fill="none"><circle cx="20" cy="20" r="15" stroke-dasharray="3 2"/><circle cx="20" cy="20" r="10" fill="${c}" fill-opacity="0.22"/><polygon points="20,7 24,16 33,20 24,24 20,33 16,24 7,20 16,16" fill="${c}" fill-opacity="0.45"/><circle cx="20" cy="20" r="2.8" fill="#ffffff"/></g>`
    };

    const inner = icons[id] || `<circle cx="20" cy="20" r="11" stroke="${c}" stroke-width="2" fill="${c}" fill-opacity="0.2"/>`;
    return `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">${inner}</svg>`;
  }

  // 1. Фізичні типи шкоди + Силова шкода
  const PHYSICAL_AND_FORCE = [
    {
      id: "bludgeoning",
      name: "Дробяча (Bludgeoning)",
      debuffName: "Контузія (Concussion)",
      color: "#cbd5e1",
      saveInfo: "До кінця наступного ходу цілі або Сейв Статури (Сл 8 + мод. атакуючого)",
      summary: "Струшує кістки й позбавляє реакції та мобільності.",
      effect: "Важкий удар струшує органи й кістки. Ціль втрачає Реакцію, її швидкість зменшується на 10 фт, а перевірки Концентрації на заклинаннях виконуються з Перешкодою."
    },
    {
      id: "piercing",
      name: "Колюча (Piercing)",
      debuffName: "Пробиття (Puncture)",
      color: "#94a3b8",
      saveInfo: "До кінця наступного ходу цілі або Сейв Статури (Сл 8 + мод. атакуючого)",
      summary: "Знижує КБ цілі проти наступного фізичного удару.",
      effect: "Глибокий спрямований прокол обладунку та плоті. Клас броні (КБ) цілі знижується на 2 проти наступної фізичної атаки."
    },
    {
      id: "slashing",
      name: "Рубаюча (Slashing)",
      debuffName: "Глибока кровотеча (Deep Bleed)",
      color: "#f87171",
      saveInfo: "Знімається будь-яким магічним лікуванням або перевіркою Медицини (Сл 12)",
      summary: "Стекована кровотеча 1d4 за стек (макс. 3 стеки).",
      effect: "Розсічена судина або м'яз. На початку кожного свого ходу ціль отримує фіксовану шкоду (1d4 за кожен стек, макс. 3 стеки), доки не отримає магічне зцілення або не пройде перевірку Медицини (Сл 12)."
    },
    {
      id: "force",
      name: "Силова (Force) — Абсолютний виняток",
      debuffName: "Істинний розрив (True Rupture)",
      color: "#c084fc",
      saveInfo: "Не залишає маркерів і не збиває елементальні ланцюги союзників",
      summary: "Ігнорує Опори, Імунітети й бар'єри (Щит / Силова стіна).",
      effect: "Чиста істинна шкода: ігнорує будь-які Опори (Resistance) та Імунітети (Immunity), не поглинається магічними бар'єрами (Щит (Shield), Силова стіна (Wall of Force)) і завжди проходить у повному обсязі, не руйнуючи підготовлені елементальні маркери."
    }
  ];

  // 2. 10 Стихійно-магічних елементів (базові дебафи / праймери, тривалість маркера: 1 раунд)
  const ELEMENTS = [
    {
      id: "fire",
      name: "Вогонь (Fire)",
      shortName: "Вогонь",
      debuffName: "Займання (Ignited)",
      color: "#f97316",
      glow: "rgba(249,115,22,0.45)",
      effect: "Ціль охоплена полум'ям: на початку свого ходу отримує 1d6 шкоди вогнем і випромінює яскраве світло на 10 фт (неможливо сховатися в тіні)."
    },
    {
      id: "cold",
      name: "Холод (Cold)",
      shortName: "Холод",
      debuffName: "Обмороження (Frostbite)",
      color: "#38bdf8",
      glow: "rgba(56,189,248,0.45)",
      effect: "М'язи та суглоби ціпеніють: швидкість пересування зменшується вдвічі, забороняється використання Бонусної дії."
    },
    {
      id: "acid",
      name: "Кислота (Acid)",
      shortName: "Кислота",
      debuffName: "Ерозія (Erosion)",
      color: "#84cc16",
      glow: "rgba(132,204,22,0.45)",
      effect: "Їдка речовина плавить захист: знижує загальний КБ цілі на 1 (стекається до -3) та скасовує Опір до рубаючої/колючої шкоди."
    },
    {
      id: "alkali",
      name: "Лужна / Основна (Alkali / Base)",
      shortName: "Лужна",
      debuffName: "Омилення (Saponification)",
      color: "#14b8a6",
      glow: "rgba(20,184,166,0.45)",
      effect: "Агресивний луг гідролізує жири й білки мембран: будь-яке лікування по цілі блокується на 50%, а всі рятівні кидки Статури (СТА) робляться з Перешкодою."
    },
    {
      id: "lightning",
      name: "Електрика (Lightning)",
      shortName: "Електрика",
      debuffName: "Електризація (Electrified)",
      color: "#60a5fa",
      glow: "rgba(96,165,250,0.45)",
      effect: "Хаотичний струм зводить м'язи спазмами: ціль втрачає Реакцію, а металеві предмети на ній б'ють дуговим розрядом союзників у межах 5 фт (1d4 електрикою)."
    },
    {
      id: "thunder",
      name: "Грім (Thunder)",
      shortName: "Грім",
      debuffName: "Акустична контузія (Acoustic Concussion)",
      color: "#818cf8",
      glow: "rgba(129,140,248,0.45)",
      effect: "Дезорієнтуючий звуковий удар: ціль глухне, отримує Перешкоду на всі атаки, а вимова вербального компонента заклинання вимагає перевірки Концентрації (СТА, Сл 10)."
    },
    {
      id: "poison",
      name: "Отрута (Poison)",
      shortName: "Отрута",
      debuffName: "Інтоксикація (Intoxication)",
      color: "#22c55e",
      glow: "rgba(34,197,94,0.45)",
      effect: "Токсин у крові: Перешкода на всі перевірки характеристик та кидки атак, блокує пасивну регенерацію Очок здоров'я (ХП)."
    },
    {
      id: "necrotic",
      name: "Некротична (Necrotic)",
      shortName: "Некротика",
      debuffName: "В'янення (Withering)",
      color: "#a855f7",
      glow: "rgba(168,85,247,0.45)",
      effect: "Висмоктування життєвої субстанції: максимальний запас Очок здоров'я (ХП) зменшується на величину завданої шкоди, а власна шкода атак цілі ріжеться вдвічі."
    },
    {
      id: "radiant",
      name: "Промениста (Radiant)",
      shortName: "Промениста",
      debuffName: "Священне осяяння (Sacred Radiance)",
      color: "#facc15",
      glow: "rgba(250,204,21,0.45)",
      effect: "Небесний маркер: ціль яскраво світиться (усі атаки по ній мають Перевагу), а будь-яка невидимість миттєво розсіюється."
    },
    {
      id: "psychic",
      name: "Психічна (Psychic)",
      shortName: "Психіка",
      debuffName: "Ментальна тріщина (Mental Fracture)",
      color: "#ec4899",
      glow: "rgba(236,72,153,0.45)",
      effect: "Дестабілізація свідомості: рятівні кидки на Концентрацію автоматично провалюються; на початку ходу кидається 1d6 — при «1» ціль застигає в ступорі та пропускає хід."
    }
  ];

  // 3. 21 Парна реакція (Кожна має 2 базові елементи-праймери)
  const PAIR_REACTIONS = [
    {
      id: "thermal_shock",
      name: "Термошок (Thermal Shock)",
      shortName: "Термошок",
      tier: 1,
      inputs: ["fire", "cold"],
      color: "#fb923c",
      effect: "Різка зміна температури розриває структуру цілі. Обидва маркери знімаються, ціль отримує подвійну шкоду від другого удару + крижані осколки завдають 2d6 дробячої шкоди всім у радіусі 5 фт."
    },
    {
      id: "toxic_detonation",
      name: "Токсична детонація (Toxic Detonation)",
      shortName: "Токс. детонація",
      tier: 1,
      inputs: ["fire", "poison"],
      color: "#eab308",
      effect: "Токсичні пари спалахують. Маркери витрачаються, створюючи вибух у радіусі 10 фт (AoE вогонь) та токсичну димову завісу, що сліпить усіх у зоні на 1 раунд."
    },
    {
      id: "plasma_flash",
      name: "Плазмовий спалах (Plasma Flash)",
      shortName: "Плазма",
      tier: 1,
      inputs: ["fire", "lightning"],
      color: "#fbbf24",
      effect: "Концентрація тепла й заряду перетворює повітря на плазму. Знімає всі Тимчасові Очки здоров'я цілі та накладає нездоланне Засліплення (Blinded) на 1 раунд."
    },
    {
      id: "caustic_fumes",
      name: "Їдкий дим (Caustic Fumes)",
      shortName: "Їдкий дим",
      tier: 1,
      inputs: ["fire", "acid"],
      color: "#a3e635",
      effect: "Кислота миттєво скипає. Ціль починає задихатися, отримуючи додаткову кислотну шкоду, і не може говорити чи творити заклинання з вербальними компонентами 1 раунд."
    },
    {
      id: "solar_furnace",
      name: "Сонячне горнило (Solar Furnace)",
      shortName: "Соняч. горнило",
      tier: 1,
      inputs: ["fire", "radiant"],
      color: "#fde047",
      effect: "Вогонь розжарюється сакральною силою. Обладунок цілі палить її зсередини (ефект Heat Metal): шкода вогнем подвоюється, а кидки атак цілі отримують постійну Перешкоду."
    },
    {
      id: "superconductivity",
      name: "Надпровідність (Superconductivity)",
      shortName: "Надпровідність",
      tier: 1,
      inputs: ["cold", "lightning"],
      color: "#38bdf8",
      effect: "Охолоджене тіло втрачає опір струму. Шкода від електрики подвоюється та автоматично ланцюгом перескакує на 2 сусідів у радіусі 15 фт."
    },
    {
      id: "ice_shatter",
      name: "Крижаний розкол (Ice Shatter)",
      shortName: "Криж. розкол",
      tier: 1,
      inputs: ["cold", "thunder"],
      color: "#7dd3fc",
      effect: "Звукова хвиля дробить скуту морозом плоть. Знімає Обмороження, завдає 1d8 дробячої шкоди та накладає максимальні 3 стеки Глибокої кровотечі."
    },
    {
      id: "crystalline_monolith",
      name: "Кристалічний моноліт (Crystalline Monolith)",
      shortName: "Моноліт",
      tier: 1,
      inputs: ["cold", "alkali"],
      color: "#2dd4bf",
      effect: "Лужні солі миттєво кристалізуються на морозі. Ціль отримує стан Скам'яніння (Petrified — крихка лужна статуя) до кінця свого наступного ходу."
    },
    {
      id: "violent_neutralization",
      name: "Бурхлива нейтралізація (Violent Neutralization)",
      shortName: "Нейтралізація",
      tier: 1,
      inputs: ["acid", "alkali"],
      color: "#34d399",
      effect: "Екзотермічна реакція кислоти й лугу. Викликає вибух пари й солей: збиває з ніг (Prone) ціль та всіх у радіусі 7 фт, завдаючи 3d6 шкоди вогнем."
    },
    {
      id: "cavitation_rupture",
      name: "Кавітаційний розрив (Cavitation Rupture)",
      shortName: "Кавітація",
      tier: 1,
      inputs: ["acid", "thunder"],
      color: "#4ade80",
      effect: "Акустична хвиля створює мікрокавітаційні бульбашки в кислоті, пробиваючи броню. Постійне зниження КБ цілі на −3 до кінця поєдинку (не лікується магією)."
    },
    {
      id: "putrid_decay",
      name: "Гнильний розпад (Putrid Decay)",
      shortName: "Гнил. розпад",
      tier: 1,
      inputs: ["acid", "necrotic"],
      color: "#a855f7",
      effect: "Органіка розчиняється разом із життєвою ниткою. Ціль втрачає Опір (Resistance) до будь-якої фізичної шкоди, а рятівні кидки проти смерті мають 1 автоматичний провал."
    },
    {
      id: "neurolysis",
      name: "Нейроліз (Neurolysis)",
      shortName: "Нейроліз",
      tier: 1,
      inputs: ["alkali", "poison"],
      color: "#10b981",
      effect: "Луг руйнує мієлінові оболонки нервів, відкриваючи шлях токсину. Ціль отримує стан Оглушений (Stunned) на 1 раунд без можливості зняти його рятівним кидком."
    },
    {
      id: "sacred_cauterization",
      name: "Священне припікання (Sacred Cauterization)",
      shortName: "Припікання",
      tier: 1,
      inputs: ["alkali", "radiant"],
      color: "#fcd34d",
      effect: "Лужний опік запікається священним вогнем. Ціль повністю втрачає здатність відновлювати Очки здоров'я (ХП) будь-яким способом до Довгого відпочинку (ДВ)."
    },
    {
      id: "true_storm",
      name: "Істинний шторм (True Storm)",
      shortName: "Істин. шторм",
      tier: 1,
      inputs: ["lightning", "thunder"],
      color: "#60a5fa",
      effect: "Електромагнітний колапс. Ціль відкидає на 20 фт, вона падає ниць (Prone) та повністю втрачає свій наступний хід (Паралізована на 1 раунд)."
    },
    {
      id: "synaptic_short",
      name: "Синаптичне замикання (Synaptic Short)",
      shortName: "Синапт. збій",
      tier: 1,
      inputs: ["lightning", "psychic"],
      color: "#f472b6",
      effect: "Електрика пробиває відкриті нейронні канали. Ціль втрачає 1 випадковий слот заклинань найвищого доступного рівня або має Перешкоду на перевірки Інтелекту на 1 хвилину."
    },
    {
      id: "resonant_trauma",
      name: "Резонансна травма (Resonant Trauma)",
      shortName: "Резон. травма",
      tier: 1,
      inputs: ["thunder", "psychic"],
      color: "#c084fc",
      effect: "Акустичний удар розширює тріщину в розумі. Психічна шкода стає хвилею — завдає повної шкоди всім істотам у радіусі 10 фт від первинної цілі."
    },
    {
      id: "plague_miasma",
      name: "Міазми мору (Plague Miasma)",
      shortName: "Міазми мору",
      tier: 1,
      inputs: ["poison", "necrotic"],
      color: "#9333ea",
      effect: "Токсин оживає некротичною сутністю. Ціль стає «нульовим пацієнтом»: на початку кожного ходу заражає кожного поруч у 5 фт повною копією шкоди отрути й некротики."
    },
    {
      id: "delirium_nightmare",
      name: "Маячний кошмар (Delirium Nightmare)",
      shortName: "Кошмар",
      tier: 1,
      inputs: ["poison", "psychic"],
      color: "#e879f9",
      effect: "Токсин діє як галюциноген через ментальну тріщину. Ціль отримує стан Наляканий (Frightened), дезорієнтується й атакує випадкову найближчу ціль (включно із союзниками)."
    },
    {
      id: "polarity_annihilation",
      name: "Анігіляція полярностей (Polarity Annihilation)",
      shortName: "Анігіляція",
      tier: 1,
      inputs: ["necrotic", "radiant"],
      color: "#fde68a",
      effect: "Зіткнення первородної темряви та світла. Обидва маркери анігілюють, викликаючи спалах на 4d8 чистої променисто-некротичної шкоди цілі й усім у 10 фт, знімаючи всі позитивні бафи."
    },
    {
      id: "soul_devouring",
      name: "Пожирання душі (Soul Devouring)",
      shortName: "Пожирання",
      tier: 1,
      inputs: ["necrotic", "psychic"],
      color: "#d946ef",
      effect: "Некроз засмоктується в ментальний розрив. Атакуючий негайно зцілюється на 100% завданої психічної шкоди, а ціль отримує 1 рівень Виснаження (Exhaustion)."
    },
    {
      id: "apocalyptic_revelation",
      name: "Апокаліптичне одкровення (Apocalyptic Revelation)",
      shortName: "Одкровення",
      tier: 1,
      inputs: ["radiant", "psychic"],
      color: "#fbbf24",
      effect: "Божественна істина випалює смертний розум. Ціль стає Недієздатною (Incapacitated) та Засліпленою (Blinded) на 1 раунд, не витримуючи потоку знання."
    }
  ];

  // 4. Триелементні (Тріади) та Чотириелементні ланцюги (Тетра-цикл)
  const ADVANCED_CHAINS = [
    {
      id: "absolute_brittleness",
      name: "Абсолютна крихкість (Absolute Brittleness)",
      shortName: "Абс. крихкість",
      tier: 2,
      tierLabel: "Тріада (3 стихії)",
      inputs: ["cold", "alkali", "thunder"],
      viaReactions: ["crystalline_monolith", "ice_shatter"],
      catalystElement: "thunder",
      color: "#67e8f9",
      steps: [
        "1. Холод + Лужна утворюють «Кристалічний моноліт» (ціль кам'яніє в крихку лужну статую).",
        "2. Наступний удар Громом (каталізатор) запускає резонансну Імплозію по всій кристалічній решітці."
      ],
      effect: "Якщо поточні Очки здоров'я (ХП) цілі нижчі 20% — вона миттєво розсипається на уламки й гине; якщо більше — отримує потрійну критичну шкоду та втрачає 2 очки Статури (СТА) до смерті."
    },
    {
      id: "aerosol_thermobar",
      name: "Аерозольний термобар (Aerosol Thermobar)",
      shortName: "Термобар",
      tier: 2,
      tierLabel: "Тріада (3 стихії)",
      inputs: ["acid", "alkali", "fire"],
      viaReactions: ["violent_neutralization", "caustic_fumes"],
      catalystElement: "fire",
      color: "#fb923c",
      steps: [
        "1. Кислота + Лужна утворюють «Бурхливу нейтралізацію» (вибух перегрітої пари й солей у 7 фт).",
        "2. Удар Вогнем (каталізатор) миттєво детонує весь перегрітий аерозоль без кидків на порятунок."
      ],
      effect: "Радіус вибуху розширюється з 7 до 30 фт: руйнує всі немагічні споруди, здуває ворогів (Prone) і завдає максимальної шкоди вогнем БЕЗ рятівного кидка."
    },
    {
      id: "hyperstorm_cascade",
      name: "Гіперштормовий каскад (Hyperstorm Cascade)",
      shortName: "Гіпершторм",
      tier: 2,
      tierLabel: "Тріада (3 стихії)",
      inputs: ["cold", "lightning", "psychic"],
      viaReactions: ["superconductivity", "synaptic_short"],
      catalystElement: "psychic",
      color: "#818cf8",
      steps: [
        "1. Холод + Електрика активують «Надпровідність» (подвоєний струм без опору тіла).",
        "2. Додавання Психічної шкоди (каталізатор) спрямовує розряд прямо в нейромережу мозку."
      ],
      effect: "Неврологічний Коматозний шок: ціль негайно втрачає свідомість (Unconscious) на 1d4 раунди."
    },
    {
      id: "entropic_apocalypse",
      name: "Ентропійний апокаліпсис (Entropic Apocalypse)",
      shortName: "Ентропія",
      tier: 3,
      tierLabel: "Тетра-цикл (4 стихії)",
      inputs: ["poison", "necrotic", "fire", "radiant"],
      viaReactions: ["plague_miasma", "toxic_detonation", "solar_furnace", "polarity_annihilation"],
      catalystElement: "radiant",
      color: "#f43f5e",
      steps: [
        "1. Отрута + Некротична формують «Міазми мору» (токсична некро-хмара).",
        "2. Вогонь підпалює токсин у радіаційне чорне полум'я («Токсична детонація»).",
        "3. Фінальний удар Променистою шкодою стискає ентропію в локальну наднову."
      ],
      effect: "Тотальна дезінтеграція біологічної матерії цілі: її неможливо воскресити нічим, окрім заклинання Істинне воскресіння (True Resurrection) або вищої божественної сили."
    }
  ];

  // 5. Абсолютний каскад (10 стихій)
  const ABSOLUTE_CASCADE = {
    id: "elemental_continuum_collapse",
    name: "Колапс стихійного континууму (Elemental Continuum Collapse)",
    shortName: "Синтез 10 стихій",
    tier: 4,
    tierLabel: "Абсолютний каскад (Усі 10 стихій)",
    inputs: ELEMENTS.map((e) => e.id),
    viaReactions: ADVANCED_CHAINS.map((c) => c.id),
    color: "#e9d5ff",
    steps: [
      "1. Група авантюристів накладає на одну ціль усі 10 стихійних маркерів протягом 2 раундів або синхронним кастом.",
      "2. Усі 10 маркерів взаємно поглинаються в сингулярність у тілі жертви.",
      "3. Відбувається миттєва трансмутація всієї накопиченої енергії у чисту Силову шкоду (Force)."
    ],
    effect: "Завдає чистої Силової шкоди (Force) у розмірі (Сума всієї шкоди попередніх стихійних атак) / 2. Оскільки Силова шкода абсолютна, жоден бос, артефакт чи бар'єр не здатні зменшити навіть 1 ХП. Простір у радіусі 50 фт колапсує у вакуум."
  };

  // 6. Додаткові якісні хоумбрю-механіки та приклад бою
  const HOMEBREW_QOL = [
    {
      id: "hb_arrows_craft",
      title: "Крафт зачарованих стріл BG3 на Довгому відпочинку",
      desc: "Персонаж може виготовляти магічні стріли BG3, поєднуючи стандартний крафт стріл D&D із вкладенням невикористаних комірок заклинань під час Довгого відпочинку (лише ті чари, якими володіє майстер). За згодою групи можна брати комірки союзників / 2, заряджаючи стріли заклинаннями цього союзника."
    },
    {
      id: "hb_potions_ba",
      title: "Зілля лікування: Дія проти Бонусної дії",
      desc: "Випити зілля лікування Бонусною дією — стандартний кидок кубиків лікування. Випити Основною дією — гарантоване максимальне (повне) відновлення Очок здоров'я (ХП)."
    },
    {
      id: "hb_rest_luck",
      title: "Кидок удачі відпочинку (1d4 після ДВ)",
      desc: "Після кожного Довгого відпочинку гравець кидає 1d4: дві «1» поспіль дають 1 рівень Виснаження; дві «4» поспіль знімають 1 рівень Виснаження або дають Героїчне натхнення."
    },
    {
      id: "hb_high_ground",
      title: "Перевага висоти (High Ground) [+2 / -2]",
      desc: "Атака з височини дає +2 до кидка влучання, а знизу вгору — −2. Модифікатор стакається зі штрафами укриття наполовину (+2 КБ) та на три чверті (+5 КБ)."
    }
  ];

  const COMBAT_EXAMPLE = [
    "Раунд 1, Хід 1 — Плут (Rogue) б'є рапірою (Колюча) та накладає «Пробиття» (−2 до КБ).",
    "Раунд 1, Хід 2 — Алхімік жбурляє склянку лугу (Лужна / Основна): пробита броня відкриває шлях реактиву, лягає «Омилення» (лікування −50%, сейви СТА з Перешкодою).",
    "Раунд 1, Хід 3 — Друїд б'є плювком отрути (Отрута): лужне розм'якшення тканин миттєво запускає синергію «Нейроліз» — ворог автоматично стає Оглушеним (Stunned) без рятівного кидка!",
    "Раунд 2 — Чаклун (Warlock) стріляє Містичним розрядом (Eldritch Blast) [Силова]: абсолютна шкода пробиває приголомшеного ворога наскрізь на 100%, ігноруючи будь-які опори та НЕ збиваючи підготовлені елементальні маркери для союзників."
  ];

  root.TRINITY_REACTIONS = {
    PHYSICAL_AND_FORCE,
    ELEMENTS,
    PAIR_REACTIONS,
    ADVANCED_CHAINS,
    ABSOLUTE_CASCADE,
    HOMEBREW_QOL,
    COMBAT_EXAMPLE,
    getReactionIconSvg
  };
})(typeof window !== "undefined" ? window : globalThis);
