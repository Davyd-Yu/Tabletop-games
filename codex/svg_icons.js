// Унікальний векторний рушій SVG-іконок «Кодексу Триєдності»
// Кожен клас, підклас, раса, передісторія, риса, заклинання та предмет отримує детерміновану унікальну SVG-емблему.

(function (root) {
  "use strict";

  const RARITY_COLORS = {
    common:    { stroke: "#c9c2b8", glow: "rgba(201,194,184,0.18)", bg: "#1c1922" },
    uncommon:  { stroke: "#3dd68c", glow: "rgba(61,214,140,0.24)",  bg: "#10211a" },
    rare:      { stroke: "#4da6ff", glow: "rgba(77,166,255,0.28)",  bg: "#101b29" },
    very_rare: { stroke: "#c77dff", glow: "rgba(199,125,255,0.32)", bg: "#20132b" },
    legendary: { stroke: "#ff9f1c", glow: "rgba(255,159,28,0.35)",  bg: "#28190b" },
    artifact:  { stroke: "#ff4d6d", glow: "rgba(255,77,109,0.38)",  bg: "#2a0e16" },
    r2014:     { stroke: "#e06d70", glow: "rgba(224,109,112,0.25)", bg: "#241115" },
    r2024:     { stroke: "#5db2ff", glow: "rgba(93,178,255,0.25)",  bg: "#101c2a" },
    bg3:       { stroke: "#2ec4b6", glow: "rgba(46,196,182,0.26)",  bg: "#0e2221" },
    epic:      { stroke: "#fbbf24", glow: "rgba(251,191,36,0.40)",  bg: "#281506" },
    gold:      { stroke: "#d4af37", glow: "rgba(212,175,55,0.26)",  bg: "#1f1910" }
  };

  const SCHOOL_COLORS = {
    abjuration:    "#5db2ff",
    conjuration:   "#f4b942",
    divination:    "#9ee6ff",
    enchantment:   "#f472b6",
    evocation:     "#ff5c4d",
    illusion:      "#b78bff",
    necromancy:    "#5eead4",
    transmutation: "#a3e635"
  };

  const MOTIFS = {
    // 13 класів
    barbarian: `<path d="M32 10v44M20 17c-6 3-9 11-6 18 4-3 10-4 18-4s14 1 18 4c3-7 0-15-6-18-4 3-7 5-12 5s-8-2-12-5z"/><path d="M26 48h12"/>`,
    bard: `<path d="M20 15c0 15 3 30 12 34 9-4 12-19 12-34M16 17h32M25 17v27M32 17v32M39 17v27"/><circle cx="32" cy="31" r="4"/>`,
    cleric: `<circle cx="32" cy="24" r="9"/><path d="M32 10v5M32 33v21M22 43h20M16 24h7M41 24h7"/>`,
    druid: `<path d="M32 52V24M32 34c-9 0-15-7-15-16 8 0 15 6 15 16zM32 28c9 0 15-7 15-16-8 0-15 6-15 16z"/><path d="M23 52h18"/>`,
    fighter: `<path d="M32 10l6 9-6 29-6-29 6-9zM22 42h20M32 48v6"/>`,
    monk: `<circle cx="32" cy="32" r="17"/><path d="M32 15a8.5 8.5 0 0 1 0 17 8.5 8.5 0 0 0 0 17"/><circle cx="32" cy="23.5" r="2.2" fill="currentColor"/><circle cx="32" cy="40.5" r="2.2"/>`,
    paladin: `<path d="M18 16l14-5 14 5v14c0 11-6 18-14 23-8-5-14-12-14-23V16z"/><path d="M32 19v22M24 28h16"/>`,
    ranger: `<path d="M20 14c12 9 12 27 0 36M16 32h31M41 26l6 6-6 6"/><path d="M20 14l5 18-5 18" opacity="0.65"/>`,
    rogue: `<path d="M45 13L25 37l-7 12 12-7 21-22-6-7z"/><path d="M21 35l8 8"/>`,
    sorcerer: `<path d="M32 11c7 8 12 14 12 22a12 12 0 1 1-24 0c0-8 5-14 12-22z"/><path d="M32 25c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11z"/>`,
    warlock: `<path d="M13 32c5-9 12-14 19-14s14 5 19 14c-5 9-12 14-19 14s-14-5-19-14z"/><circle cx="32" cy="32" r="6"/><path d="M32 26v12"/>`,
    wizard: `<path d="M15 18c5-3 12-3 17 0 5-3 12-3 17 0v28c-5-3-12-3-17 0-5-3-12-3-17 0V18zM32 18v28"/><path d="M32 9l2 3 3 1-2 2 1 3-4-1-4 1 1-3-2-2 3-1 2-3z"/>`,
    artificer: `<circle cx="32" cy="32" r="8"/><path d="M32 13v5M32 46v5M13 32h5M46 32h5M19 19l3.5 3.5M41.5 41.5L45 45M45 19l-3.5 3.5M22.5 41.5L19 45"/><circle cx="32" cy="32" r="16" stroke-dasharray="3 3"/>`,

    // 8 шкіл магії
    abjuration: `<path d="M18 16l14-5 14 5v15c0 10-6 17-14 21-8-4-14-11-14-21V16z"/><circle cx="32" cy="31" r="6"/>`,
    conjuration: `<circle cx="32" cy="32" r="15" stroke-dasharray="4 3"/><polygon points="32,14 47,41 17,41"/><circle cx="32" cy="32" r="3" fill="currentColor"/>`,
    divination: `<path d="M12 32c6-9 13-13 20-13s14 4 20 13c-6 9-13 13-20 13s-14-4-20-13z"/><circle cx="32" cy="32" r="6"/><circle cx="32" cy="32" r="2" fill="currentColor"/>`,
    enchantment: `<path d="M32 49S15 38 15 25a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 13-17 24-17 24z"/><circle cx="32" cy="27" r="3"/>`,
    evocation: `<path d="M34 11L19 34h12l-3 19 17-24H33l1-18z"/>`,
    illusion: `<path d="M18 32a14 14 0 1 1 28 0"/><path d="M14 38a18 18 0 0 1 36 0" opacity="0.65"/><circle cx="32" cy="32" r="5"/>`,
    necromancy: `<path d="M22 28a10 10 0 1 1 20 0c0 5-3 8-4 11H26c-1-3-4-6-4-11z"/><circle cx="28" cy="28" r="2" fill="currentColor"/><circle cx="36" cy="28" r="2" fill="currentColor"/><path d="M28 43v5M32 43v5M36 43v5"/>`,
    transmutation: `<circle cx="24" cy="36" r="9"/><circle cx="40" cy="26" r="9"/><path d="M29 29l6-2"/>`,

    // Раси / види
    human: `<circle cx="32" cy="23" r="7"/><path d="M19 48c0-7 6-12 13-12s13 5 13 12"/><path d="M22 14l10-4 10 4"/>`,
    elf: `<path d="M15 24c4-6 10-8 17-8s13 2 17 8c-4 1-6 4-7 7-2 8-6 14-10 17-4-3-8-9-10-17-1-3-3-6-7-7z"/><path d="M15 24l-4-6 8 3M49 24l4-6-8 3"/>`,
    dwarf: `<path d="M19 18h26l-3 16c-2 8-6 14-10 17-4-3-8-9-10-17l-3-16z"/><path d="M21 26h22M26 36l6 8 6-8"/>`,
    halfling: `<circle cx="32" cy="25" r="8"/><path d="M21 48c1-7 5-11 11-11s10 4 11 11"/><path d="M20 44c-3-4-2-9 2-11"/>`,
    dragonborn: `<path d="M17 20l7-7 8 5 8-5 7 7-5 13-10 17-10-17-5-13z"/><path d="M26 28l4 3M38 28l-4 3M28 38h8"/>`,
    gnome: `<path d="M32 11l11 16H21L32 11z"/><circle cx="32" cy="34" r="7"/><path d="M24 48c2-4 5-6 8-6s6 2 8 6"/>`,
    tiefling: `<path d="M16 14c0 9 5 14 10 15M48 14c0 9-5 14-10 15"/><path d="M22 28c0 9 4 16 10 20 6-4 10-11 10-20a10 10 0 0 0-20 0z"/><path d="M27 32l3 2M37 32l-3 2"/>`,
    orc: `<path d="M20 26a12 12 0 1 1 24 0c0 9-5 17-12 21-7-4-12-12-12-21z"/><path d="M24 38l-2-6 4 4M40 38l2-6-4 4"/>`,
    gith: `<path d="M22 24c0-7 5-12 10-12s10 5 10 12c0 9-4 18-10 23-6-5-10-14-10-23z"/><path d="M16 20l6 4M48 20l-6 4M26 30l4 2M38 30l-4 2"/>`,
    celestial: `<path d="M12 24c6-7 14-5 20 4 6-9 14-11 20-4-4 10-11 16-20 19-9-3-16-9-20-19z"/><circle cx="32" cy="18" r="4"/>`,
    elemental: `<path d="M32 11c9 9 14 16 14 24a14 14 0 1 1-28 0c0-8 5-15 14-24z"/><path d="M24 36l8-11 8 11"/>`,
    construct: `<polygon points="32,12 46,20 46,42 32,51 18,42 18,20"/><rect x="25" y="25" width="14" height="10" rx="2"/><path d="M25 41h14"/>`,
    beast: `<path d="M18 16l6 8h16l6-8v16c0 9-6 15-14 18-8-3-14-9-14-18V16z"/><circle cx="27" cy="30" r="2" fill="currentColor"/><circle cx="37" cy="30" r="2" fill="currentColor"/>`,
    fey: `<path d="M32 17c-8-7-18-3-16 8 2 7 9 9 16 7 7 2 14 0 16-7 2-11-8-15-16-8z"/><path d="M32 32c-6 3-11 9-8 15 3 4 7 1 8-3 1 4 5 7 8 3 3-6-2-12-8-15z"/>`,
    monstrous: `<path d="M16 24c5-8 11-11 16-11s11 3 16 11l-4 17-12 8-12-8-4-17z"/><path d="M25 28h5M34 28h5M26 38l3-3 3 3 3-3 3 3"/>`,
    undead: `<circle cx="32" cy="27" r="11"/><path d="M24 38v9h16v-9M29 41v6M35 41v6"/><circle cx="28" cy="27" r="2" fill="currentColor"/><circle cx="36" cy="27" r="2" fill="currentColor"/>`,

    // Предмети
    melee: `<path d="M46 14L22 38l-6 10 10-6 24-24-4-4z"/><path d="M18 34l10 10"/>`,
    ranged: `<path d="M20 14c16 8 16 28 0 36M14 32h34M42 27l6 5-6 5"/>`,
    polearm: `<path d="M16 48L44 16M40 14l9 2-3 9-6-11z"/>`,
    dagger: `<path d="M42 18L24 36l-4 8 8-4 18-18-4-4z"/><path d="M21 33l8 8"/>`,
    axe: `<path d="M24 14v36M24 18c10-3 18 2 19 11-6 2-12 2-19 0"/>`,
    hammer: `<path d="M32 24v26M19 15h26v10H19z"/>`,
    staff: `<path d="M20 49L41 19"/><circle cx="44" cy="16" r="5"/><path d="M44 11v-3M49 16h3"/>`,
    armor_light: `<path d="M20 15l7 4h10l7-4 5 11-6 4v18H21V30l-6-4 5-11z"/>`,
    armor_medium: `<path d="M18 16l8-3 6 4 6-4 8 3 4 11-6 4v18H20V31l-6-4 4-11z"/><path d="M24 27h16M24 35h16"/>`,
    armor_heavy: `<path d="M16 17l10-5 6 4 6-4 10 5 4 12-7 4v16H19V33l-7-4 4-12z"/><path d="M32 16v33M21 28h22"/>`,
    shield: `<path d="M18 15l14-4 14 4v15c0 12-6 19-14 23-8-4-14-11-14-23V15z"/><circle cx="32" cy="30" r="5"/>`,
    potion: `<path d="M28 14h8v6l8 9a12 12 0 1 1-24 0l8-9v-6z"/><path d="M23 34h18"/>`,
    elixir: `<path d="M27 13h10M29 13v7l-9 13c-2 4 1 13 12 13s14-9 12-13l-9-13v-7"/><circle cx="32" cy="36" r="4"/>`,
    ring: `<ellipse cx="32" cy="34" rx="13" ry="11"/><polygon points="32,14 37,20 32,25 27,20"/>`,
    amulet: `<path d="M21 15c0 8 5 13 11 13s11-5 11-13"/><polygon points="32,28 41,38 32,49 23,38"/><circle cx="32" cy="38" r="3"/>`,
    cloak: `<path d="M24 14h16l9 33-17-6-17 6 9-33z"/><path d="M27 14l5 6 5-6"/>`,
    helm: `<path d="M19 30a13 13 0 1 1 26 0v14H37v-9H27v9h-8V30z"/><path d="M32 12v14"/>`,
    gloves: `<path d="M22 46V26a3 3 0 0 1 6 0v8M28 24a3 3 0 0 1 6 0v10M34 25a3 3 0 0 1 6 0v11M40 29a3 3 0 0 1 5 2v15H22"/>`,
    boots: `<path d="M23 15h12v20l11 4v9H21V15h2z"/>`,
    gear: `<rect x="19" y="20" width="26" height="24" rx="4"/><path d="M19 29h26M29 29v5h6v-5"/>`,
    wand: `<path d="M16 48L42 22"/><path d="M44 13l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z"/>`,
    artifact: `<polygon points="32,10 49,24 42,48 22,48 15,24"/><circle cx="32" cy="31" r="7"/><path d="M32 10v14M15 24l10 5M49 24l-10 5"/>`,

    // Передісторії та Риси
    holy: `<circle cx="32" cy="28" r="10"/><path d="M32 12v38M22 40h20"/>`,
    craft: `<path d="M18 44l14-14M30 22l12-8 6 6-8 12M20 20l22 22"/>`,
    shadow: `<path d="M38 14a16 16 0 1 0 10 26 12 12 0 1 1-10-26z"/>`,
    music: `<path d="M24 44V18l18-4v26"/><circle cx="20" cy="44" r="4"/><circle cx="38" cy="40" r="4"/>`,
    nature: `<path d="M32 49V26M20 33c0-11 12-19 12-19s12 8 12 19c0 7-5 11-12 11s-12-4-12-11z"/>`,
    royal: `<path d="M15 41l4-18 13 9 13-9 4 18H15z"/><path d="M17 47h30"/>`,
    book: `<path d="M16 17h13c2 0 3 2 3 4v26c-3-2-10-2-16 0V17zM48 17H35c-2 0-3 2-3 4v26c3-2 10-2 16 0V17z"/>`,
    blade: `<path d="M20 46L44 14M20 14l24 32"/>`,
    sea: `<path d="M13 36c5-5 10-5 15 0s10 5 15 0 6-4 8-2M13 44c5-5 10-5 15 0s10 5 15 0 6-4 8-2M32 13v16M25 22h14"/>`,
    coin: `<circle cx="32" cy="32" r="15"/><path d="M32 21v22M27 26c0-3 10-3 10 1s-10 3-10 7 10 4 10 1"/>`,
    origin: `<circle cx="32" cy="32" r="14"/><path d="M32 14l4 14 14 4-14 4-4 14-4-14-14-4 14-4z"/>`,
    martial: `<path d="M17 46L45 18M17 18l28 28M14 40l8 8M42 40l8 8"/>`,
    magic: `<polygon points="32,12 48,38 16,38"/><polygon points="32,52 16,26 48,26"/><circle cx="32" cy="32" r="4"/>`,
    boon: `<path d="M32 10l6 14 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2 6-14z"/>`,
    utility: `<rect x="18" y="18" width="28" height="28" rx="6"/><circle cx="32" cy="32" r="6"/><path d="M32 18v6M32 40v6M18 32h6M40 32h6"/>`
  };

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  let uidSeq = 0;

  function getUniqueSvg(kind, id, opts = {}) {
    const seed = hashString(`${kind}:${id || "default"}`);
    const uid = `u${(seed % 999983).toString(36)}${(++uidSeq).toString(36)}`;

    const paletteKey = opts.rarity || opts.edition || "gold";
    const pal = RARITY_COLORS[paletteKey] || RARITY_COLORS.gold;
    const stroke = opts.school && SCHOOL_COLORS[opts.school] ? SCHOOL_COLORS[opts.school] : pal.stroke;
    const motifKey = opts.icon || kind;
    const motif = MOTIFS[motifKey] || MOTIFS.artifact;

    const frameMode = seed % 4;
    const rotDeg = ((seed >> 4) % 12) * 30;
    const dotAngle1 = ((seed >> 8) % 360) * (Math.PI / 180);
    const dotAngle2 = dotAngle1 + Math.PI;
    const tickCount = 3 + ((seed >> 18) % 5);
    const tickAngle = ((seed >> 21) % 45) * (Math.PI / 180);
    const cx1 = (32 + Math.cos(dotAngle1) * 26).toFixed(1);
    const cy1 = (32 + Math.sin(dotAngle1) * 26).toFixed(1);
    const cx2 = (32 + Math.cos(dotAngle2) * 26).toFixed(1);
    const cy2 = (32 + Math.sin(dotAngle2) * 26).toFixed(1);
    const tx = (32 + Math.cos(tickAngle + tickCount) * 23).toFixed(1);
    const ty = (32 + Math.sin(tickAngle + tickCount) * 23).toFixed(1);

    let frameSvg = "";
    if (frameMode === 0) {
      frameSvg = `<circle cx="32" cy="32" r="28" stroke="${stroke}" stroke-width="1.3" stroke-opacity="0.55" stroke-dasharray="6 3"/>`;
    } else if (frameMode === 1) {
      frameSvg = `<polygon points="32,4 56,18 56,46 32,60 8,46 8,18" stroke="${stroke}" stroke-width="1.3" stroke-opacity="0.58"/>`;
    } else if (frameMode === 2) {
      frameSvg = `<rect x="8" y="8" width="48" height="48" rx="9" stroke="${stroke}" stroke-width="1.3" stroke-opacity="0.55" transform="rotate(${rotDeg % 90 === 45 ? 45 : 0} 32 32)"/>`;
    } else {
      frameSvg = `<polygon points="32,3 61,32 32,61 3,32" stroke="${stroke}" stroke-width="1.2" stroke-opacity="0.55"/><circle cx="32" cy="32" r="23" stroke="${stroke}" stroke-width="1" stroke-opacity="0.35"/>`;
    }

    const sizeAttr = opts.size ? ` width="${opts.size}" height="${opts.size}"` : "";
    const clsAttr = opts.className ? ` class="${opts.className}"` : "";

    return `<svg viewBox="0 0 64 64" fill="none"${sizeAttr}${clsAttr} aria-hidden="true">
      <defs>
        <radialGradient id="g-${uid}" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="${stroke}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0.92"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="url(#g-${uid})"/>
      ${frameSvg}
      <circle cx="${cx1}" cy="${cy1}" r="1.9" fill="${stroke}" opacity="0.85"/>
      <circle cx="${cx2}" cy="${cy2}" r="1.9" fill="${stroke}" opacity="0.85"/>
      <circle cx="${tx}" cy="${ty}" r="1.1" fill="${stroke}" opacity="0.55"/>
      <g stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" color="${stroke}">
        ${motif}
      </g>
    </svg>`;
  }

  function getCharacterCrestSvg(raceId, classId, edition, isEpic = false) {
    const seed = hashString(`char:${raceId}:${classId}:${edition}:${isEpic ? "epic" : "std"}`);
    const pal = RARITY_COLORS[isEpic ? "epic" : edition] || RARITY_COLORS.gold;
    const clsMotif = MOTIFS[classId] || MOTIFS.fighter;
    const rot = (seed % 6) * 15;
    const epicCrown = isEpic
      ? `<polygon points="60,2 67,14 78,7 74,20 46,20 42,7 53,14" fill="#fbbf24" opacity="0.9"/><circle cx="60" cy="60" r="57" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="2 4" opacity="0.8"/>`
      : "";
    return `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      ${epicCrown}
      <circle cx="60" cy="60" r="54" stroke="${pal.stroke}" stroke-width="2" stroke-dasharray="8 4" opacity="0.72"/>
      <polygon points="60,8 105,34 105,86 60,112 15,86 15,34" stroke="#d4af37" stroke-width="1.6" opacity="0.58" transform="rotate(${rot} 60 60)"/>
      <circle cx="60" cy="60" r="40" fill="rgba(16,13,22,0.88)" stroke="${pal.stroke}" stroke-width="2.2"/>
      <g transform="translate(28,28)" stroke="${pal.stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" color="${pal.stroke}">
        ${clsMotif}
      </g>
    </svg>`;
  }

  root.TRINITY_SVG = {
    getUniqueSvg,
    getCharacterCrestSvg,
    RARITY_COLORS,
    SCHOOL_COLORS
  };
})(typeof window !== "undefined" ? window : globalThis);
