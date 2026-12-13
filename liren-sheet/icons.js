window.LIREN_ICONS = (function () {
  function svgWrap(inner, accent = "#38e8ff", bg = "#12101a") {
    return `<svg class="item-svg-art" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="g_${accent.replace('#','')}" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="12" fill="url(#g_${accent.replace('#','')})" stroke="#d4a259" stroke-width="2"/>
      <circle cx="40" cy="40" r="31" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 3"/>
      ${inner}
    </svg>`;
  }

  const SHAPES = {
    focus: (c) => `<line x1="20" y1="60" x2="54" y2="26" stroke="#d4a259" stroke-width="5" stroke-linecap="round"/><polygon points="56,16 64,24 56,32 48,24" fill="${c}"/><circle cx="56" cy="24" r="3" fill="#fff"/>`,
    armor: (c) => `<path d="M22 20 L40 14 L58 20 L54 48 L40 64 L26 48 Z" fill="#231f2e" stroke="#d4a259" stroke-width="3"/><circle cx="40" cy="36" r="9" fill="${c}"/>`,
    weapon: (c) => `<path d="M20 58 L54 24 L60 20 L56 26 L22 60 Z" fill="${c}" stroke="#d4a259" stroke-width="2"/><line x1="26" y1="44" x2="36" y2="54" stroke="#d4a259" stroke-width="4" stroke-linecap="round"/>`,
    bag: (c) => `<path d="M26 32 C22 50, 24 62, 40 62 C56 62, 58 50, 54 32 Z" fill="#3a281c" stroke="#d4a259" stroke-width="3"/><path d="M32 22 L48 22 L45 32 L35 32 Z" fill="#523826" stroke="#d4a259" stroke-width="2"/><circle cx="40" cy="46" r="7" fill="${c}"/>`,
    boots: (c) => `<path d="M24 24 L38 24 L38 46 L56 48 L56 58 L24 58 Z" fill="#3a281c" stroke="#d4a259" stroke-width="3"/><path d="M16 28 Q24 20 30 30 Q22 34 16 28 Z" fill="${c}"/>`,
    homunculus: (c) => `<circle cx="40" cy="40" r="14" fill="#231f2e" stroke="#d4a259" stroke-width="3"/><path d="M12 34 Q24 24 28 38 M68 34 Q56 24 52 38" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="40" r="6" fill="${c}"/>`,
    elixir: (c) => `<path d="M33 18 L47 18 L45 28 L57 48 C59 56, 53 62, 40 62 C27 62, 21 56, 23 48 L35 28 Z" fill="#181520" stroke="#d4a259" stroke-width="3"/><path d="M26 48 L54 48 C54 55, 49 58, 40 58 C31 58, 26 55, 26 48 Z" fill="${c}"/><circle cx="38" cy="40" r="2.5" fill="${c}"/><circle cx="44" cy="34" r="2" fill="#fff"/>`,
    machine: (c) => `<circle cx="40" cy="40" r="18" fill="none" stroke="#d4a259" stroke-width="6" stroke-dasharray="7 4"/><circle cx="40" cy="40" r="10" fill="#1b1824" stroke="${c}" stroke-width="3"/><circle cx="40" cy="40" r="4" fill="#fff"/>`,
    rifle: (c) => `<rect x="14" y="34" width="46" height="10" rx="3" fill="#2a2433" stroke="#d4a259" stroke-width="2.5"/><rect x="30" y="25" width="20" height="6" rx="2" fill="${c}"/><path d="M14 44 L22 56 L28 56 L22 44 Z" fill="#523826"/>`,
    polyscope: (c) => `<circle cx="40" cy="40" r="18" fill="#121822" stroke="#d4a259" stroke-width="4"/><circle cx="40" cy="40" r="11" fill="${c}" fill-opacity="0.6"/><polygon points="40,29 49,40 40,51 31,40" fill="#fff" fill-opacity="0.7"/>`,
    bomb: (c) => `<circle cx="40" cy="44" r="17" fill="#1f1a28" stroke="#d4a259" stroke-width="3"/><circle cx="40" cy="44" r="8" fill="${c}"/><path d="M40 27 Q45 16 54 18" fill="none" stroke="#ffe169" stroke-width="3"/><circle cx="55" cy="18" r="3" fill="#ff4b6e"/>`,
    spellFire: (c) => `<path d="M40 16 C52 28, 56 42, 48 54 C44 60, 34 60, 30 52 C24 40, 32 28, 40 16 Z" fill="${c}"/><path d="M40 30 C46 38, 46 48, 40 53 C34 48, 34 38, 40 30 Z" fill="#fff3b0"/>`,
    spellArcane: (c) => `<polygon points="40,14 62,54 18,54" fill="none" stroke="${c}" stroke-width="3"/><circle cx="40" cy="40" r="10" fill="${c}" fill-opacity="0.5" stroke="#d4a259" stroke-width="2"/>`,
    spellShield: (c) => `<path d="M22 20 L40 14 L58 20 L55 46 L40 62 L25 46 Z" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="3"/><polyline points="32,38 38,45 50,30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    spellTime: (c) => `<path d="M26 18 L54 18 L40 40 L54 62 L26 62 L40 40 Z" fill="${c}" fill-opacity="0.32" stroke="#d4a259" stroke-width="3"/>`,
    spellBolt: (c) => `<polyline points="45,14 28,40 41,40 33,64 53,36 40,36" fill="${c}" stroke="#fff" stroke-width="1.5"/>`
  };

  function getInfusionSvg(name) {
    const n = name.toLowerCase();
    if (n.includes("фокус") || n.includes("інтелекту")) return svgWrap(SHAPES.focus("#38e8ff"), "#38e8ff");
    if (n.includes("захист") || n.includes("щит")) return svgWrap(SHAPES.armor("#d4a259"), "#d4a259");
    if (n.includes("сумка")) return svgWrap(SHAPES.bag("#b67cff"), "#b67cff");
    if (n.includes("черевик") || n.includes("чоботи")) return svgWrap(SHAPES.boots("#70f3ff"), "#70f3ff");
    if (n.includes("гомункул")) return svgWrap(SHAPES.homunculus("#44e59b"), "#44e59b");
    return svgWrap(SHAPES.weapon("#ff9e3d"), "#ff9e3d");
  }

  function getElixirSvg(name) {
    const n = name.toLowerCase();
    if (n.includes("зціл")) return svgWrap(SHAPES.elixir("#ff4b6e"), "#ff4b6e");
    if (n.includes("стрімк")) return svgWrap(SHAPES.elixir("#38e8ff"), "#38e8ff");
    if (n.includes("стійк")) return svgWrap(SHAPES.elixir("#d4a259"), "#d4a259");
    if (n.includes("зухвал")) return svgWrap(SHAPES.elixir("#ff9e3d"), "#ff9e3d");
    if (n.includes("політ")) return svgWrap(SHAPES.elixir("#70f3ff"), "#70f3ff");
    return svgWrap(SHAPES.elixir("#b67cff"), "#b67cff");
  }

  function getMachineSvg(name) {
    const n = name.toLowerCase();
    if (n.includes("блендмайстер")) return svgWrap(SHAPES.elixir("#44e59b"), "#44e59b");
    if (n.includes("гвинтівк")) return svgWrap(SHAPES.rifle("#ff4b6e"), "#ff4b6e");
    if (n.includes("поліскоп")) return svgWrap(SHAPES.polyscope("#38e8ff"), "#38e8ff");
    if (n.includes("бомба")) return svgWrap(SHAPES.bomb("#ff4b6e"), "#ff4b6e");
    if (n.includes("кільч") || n.includes("брон") || n.includes("матриц")) return svgWrap(SHAPES.armor("#d4a259"), "#d4a259");
    if (n.includes("гіпер") || n.includes("рекомбо")) return svgWrap(SHAPES.spellArcane("#b67cff"), "#b67cff");
    return svgWrap(SHAPES.machine("#38e8ff"), "#38e8ff");
  }

  function getSpellSvg(spell) {
    const s = (spell.school || "").toLowerCase();
    const n = (spell.name || "").toLowerCase();
    if (n.includes("блискав") || n.includes("шок")) return svgWrap(SHAPES.spellBolt("#38e8ff"), "#38e8ff");
    if (n.includes("вогн") || n.includes("метеор")) return svgWrap(SHAPES.spellFire("#ff6b3d"), "#ff6b3d");
    if (n.includes("час") || n.includes("телепорт") || n.includes("брама")) return svgWrap(SHAPES.spellTime("#b67cff"), "#b67cff");
    if (s.includes("огород")) return svgWrap(SHAPES.spellShield("#38e8ff"), "#38e8ff");
    if (s.includes("некром")) return svgWrap(SHAPES.elixir("#44e59b"), "#44e59b");
    return svgWrap(SHAPES.spellArcane("#d4a259"), "#d4a259");
  }

  function getEntitySvg(id) {
    if (id === "homunculus") return svgWrap(SHAPES.homunculus("#44e59b"), "#44e59b");
    if (id === "eldritch_ballista" || id === "eldritch_flamer") return svgWrap(SHAPES.rifle("#ff6b3d"), "#ff6b3d");
    if (id === "steel_defender") return svgWrap(SHAPES.armor("#38e8ff"), "#38e8ff");
    if (id === "reanimated_comp") return svgWrap(SHAPES.spellBolt("#44e59b"), "#44e59b");
    return svgWrap(SHAPES.machine("#d4a259"), "#d4a259");
  }

  return { getInfusionSvg, getElixirSvg, getMachineSvg, getSpellSvg, getEntitySvg };
})();
