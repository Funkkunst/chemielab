import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { films } from "../data/index.mjs";
import { trackForFilm } from "../data/music.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LONG = path.resolve(HERE, "..");
const ROOT = path.resolve(LONG, "..", "..");
const BUILD = path.join(LONG, "build");
const PROJECTS = path.join(LONG, "projects");
const SITE_FONTS = path.join(ROOT, "assets", "fonts");
const GSAP = path.resolve(ROOT, "..", "Deutsch Übungen", "video-build", "dass-dass", "assets", "gsap.min.js");
const DURATIONS = JSON.parse(fs.readFileSync(path.join(BUILD, "durations.json"), "utf8"));

const LEAD = 0.22;
const TAIL = 0.42;

/* =========================================================
   Artwork
   ========================================================= */

const elColors = { C: "#2f3a33", H: "#8a948c", O: "#e0562f", N: "#2b46f5", Cl: "#0e9f6e", Na: "#6d4df6", Br: "#b45309" };

function atomArt(a, big) {
  const shells = a.shells || [2, 8, 1];
  const size = 460, c = 230;
  const radii = [40, 88, 134, 178];
  let svg = `<svg class="atom-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Schalenmodell von ${a.el || ""}">`;
  svg += `<defs><radialGradient id="nucGrad" cx="36%" cy="32%"><stop offset="0" stop-color="#e2603d"/><stop offset="1" stop-color="#a92f12"/></radialGradient></defs>`;
  svg += `<circle cx="${c}" cy="${c}" r="196" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-dasharray="2 8"/>`;
  shells.forEach((n, si) => {
    const r = radii[si];
    if (!r) return;
    svg += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".34" stroke-width="1.8" stroke-dasharray="3 6"/>`;
    svg += `<text x="${c + r + 12}" y="${c + 4}" font-family="Space Grotesk" font-size="11" font-weight="600" fill="currentColor" fill-opacity=".45">${["K", "L", "M", "N"][si] || ""}</text>`;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 / n) * i - Math.PI / 2 + si * 0.35;
      const x = c + Math.cos(ang) * r, y = c + Math.sin(ang) * r;
      svg += `<circle class="pop" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${si === 0 ? 5.4 : 6}" fill="#2b46f5" stroke="#fff" stroke-width="1.5"/>`;
    }
  });
  svg += `<circle cx="${c}" cy="${c}" r="27" fill="url(#nucGrad)"/>`;
  svg += `<text x="${c}" y="${c + 6}" text-anchor="middle" font-family="Space Grotesk" font-size="17" font-weight="700" fill="#fff">${a.el || ""}</text>`;
  svg += `</svg>`;
  return `<div class="art-wrap float"><div class="atom-frame${big ? " big" : ""}">${svg}</div>${a.caption ? `<div class="art-caption anim">${a.caption}</div>` : ""}</div>`;
}

function pseArt() {
  const groups = [1, 2, "3–12", 13, 14, 15, 16, 17, 18];
  const cells = [
    { sym: "H", z: 1, g: 1, p: 1 }, { sym: "He", z: 2, g: 9, p: 1 },
    { sym: "Li", z: 3 }, { sym: "Be", z: 4 }, { sym: "B", z: 5 }, { sym: "C", z: 6 }, { sym: "N", z: 7 }, { sym: "O", z: 8 }, { sym: "F", z: 9 }, { sym: "Ne", z: 10 },
    { sym: "Na", z: 11, hot: true }, { sym: "Mg", z: 12 }, { sym: "Al", z: 13 }, { sym: "Si", z: 14 }, { sym: "P", z: 15 }, { sym: "S", z: 16 }, { sym: "Cl", z: 17, hot: true }, { sym: "Ar", z: 18 },
    { sym: "K", z: 19 }, { sym: "Ca", z: 20 }, { sym: "Fe", z: 26, tm: true }, { sym: "Cu", z: 29, tm: true }, { sym: "Zn", z: 30, tm: true }, { sym: "Br", z: 35 }, { sym: "Ag", z: 47, tm: true }, { sym: "I", z: 53 }
  ];
  // position main-group elements: H and He special, others by period
  const main = [
    { sym: "H", g: 1, p: 2 }, { sym: "He", g: 10, p: 2 },
    { sym: "Li", g: 1, p: 3 }, { sym: "Be", g: 2, p: 3 }, { sym: "B", g: 5, p: 3 }, { sym: "C", g: 6, p: 3 }, { sym: "N", g: 7, p: 3 }, { sym: "O", g: 8, p: 3 }, { sym: "F", g: 9, p: 3 }, { sym: "Ne", g: 10, p: 3 },
    { sym: "Na", g: 1, p: 4, hot: true }, { sym: "Mg", g: 2, p: 4 }, { sym: "Al", g: 5, p: 4 }, { sym: "Si", g: 6, p: 4 }, { sym: "P", g: 7, p: 4 }, { sym: "S", g: 8, p: 4 }, { sym: "Cl", g: 9, p: 4, hot: true }, { sym: "Ar", g: 10, p: 4 },
    { sym: "K", g: 1, p: 5 }, { sym: "Ca", g: 2, p: 5 }, { sym: "Br", g: 9, p: 5 }
  ];
  let html = `<div class="pse-mini">
    <div class="pse-side"><span>Periode</span></div>
    <div class="pse-main">
      <div class="pse-groups"><span>1</span><span>2</span><span class="tm-label">3–12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span></div>
      <div class="pse-cells">`;
  html += `<div class="pse-transition"><span>Nebengruppen</span><div class="tm-grid"><b>Fe</b><b>Cu</b><b>Zn</b><b>Ag</b></div></div>`;
  main.forEach((e) => {
    html += `<span class="pse-cell${e.hot ? " hot" : ""}" style="grid-column:${e.g};grid-row:${e.p}"><b>${e.sym}</b></span>`;
  });
  html += `</div></div></div>`;
  html += `<div class="pse-legend"><span><i class="dot metal"></i>Metalle</span><span><i class="dot nonmetal"></i>Nichtmetalle</span><span><i class="dot hot"></i>Na und Cl</span></div>`;
  return `<div class="art-wrap pse-wrap anim">${html}</div>`;
}

function isotopesArt() {
  const list = [
    { name: "Protium", iso: "¹H", p: 1, n: 0, note: "1 Proton · 0 Neutronen" },
    { name: "Deuterium", iso: "²H", p: 1, n: 1, note: "1 Proton · 1 Neutron" },
    { name: "Tritium", iso: "³H", p: 1, n: 2, note: "1 Proton · 2 Neutronen" }
  ];
  return `<div class="art-wrap iso-wrap anim">
    <div class="iso-row">${list.map((x) => `
      <div class="iso-card">
        <div class="iso-shell"><span class="iso-electron"></span>
          <div class="iso-nucleus">${Array.from({ length: x.p }, () => `<i class="p"></i>`).join("")}${Array.from({ length: x.n }, () => `<i class="n"></i>`).join("")}</div>
        </div>
        <span class="iso-symbol">${x.iso}</span>
        <b>${x.name}</b>
        <small>${x.note}</small>
      </div>`).join("")}
    </div>
    <div class="iso-note">Gleiche Protonenzahl – unterschiedliche Neutronenzahl</div>
  </div>`;
}

function chlorineArt() {
  return `<div class="art-wrap cl-wrap anim">
    <div class="cl-bars">
      <div class="cl-row"><span class="cl-label">³⁵Cl</span><div class="cl-track"><i class="pop" style="width:75%"></i></div><b>75 %</b></div>
      <div class="cl-row"><span class="cl-label">³⁷Cl</span><div class="cl-track"><i class="pop" style="width:25%"></i></div><b>25 %</b></div>
    </div>
    <div class="cl-average"><span>gewichtetes Mittel</span><b>35,5 u</b><small>0,75 · 35 + 0,25 · 37</small></div>
  </div>`;
}

function transferArt() {
  return `<div class="art-wrap transfer anim">
    <div class="tr-atom na"><span class="tr-el">Na</span><span class="tr-sub">11 p⁺ · 11 e⁻</span><i class="tr-valence"></i><em>1 Valenzelektron</em></div>
    <div class="tr-arrow"><span>e⁻</span><i></i><em>Elektronenübergang</em></div>
    <div class="tr-atom cl"><span class="tr-el">Cl</span><span class="tr-sub">17 p⁺ · 17 e⁻</span><i class="tr-hole"></i><em>7 Valenzelektronen</em></div>
    <div class="tr-result"><span class="ion na">Na⁺</span><span class="plus">+</span><span class="ion cl">Cl⁻</span><span class="eq">→</span><span class="ion salt">NaCl</span></div>
  </div>`;
}

function latticeArt() {
  let cells = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const pos = (r + c) % 2 === 0;
      const hot = r === 1 && c === 2;
      cells += `<span class="lat-ion ${pos ? "pos" : "neg"}${hot ? " hot" : ""}">${pos ? "+" : "−"}</span>`;
    }
  }
  return `<div class="art-wrap lattice-wrap anim">
    <div class="lattice">${cells}</div>
    <div class="lattice-note"><span class="ion na">Na⁺</span> von 6 <span class="ion cl">Cl⁻</span> umgeben</div>
  </div>`;
}

function moleculeArt(a) {
  const atoms = a.atoms || [{ el: "O", x: 50, y: 50, r: 16 }, { el: "H", x: 24, y: 30, r: 10 }, { el: "H", x: 76, y: 30, r: 10 }];
  const bonds = a.bonds || [[0, 1, 1], [0, 2, 1]];
  let svg = `<svg class="mol-svg" viewBox="-6 -6 112 112" role="img" aria-label="Molekül">`;
  bonds.forEach((b) => {
    const p = atoms[b[0]], q = atoms[b[1]], order = b[2] || 1;
    for (let k = 0; k < order; k++) {
      const off = order === 1 ? 0 : (k === 0 ? -2.8 : 2.8);
      svg += `<line class="draw" pathLength="1" x1="${p.x}" y1="${p.y + off}" x2="${q.x}" y2="${q.y + off}" stroke="currentColor" stroke-opacity=".65" stroke-width="3.4" stroke-linecap="round"/>`;
    }
    if (order === 1 && atoms[b[0]].el === atoms[b[1]].el) {
      svg += `<circle cx="${(p.x + q.x) / 2}" cy="${p.y - 4}" r="1.4" fill="#2b46f5"/><circle cx="${(p.x + q.x) / 2}" cy="${p.y + 1}" r="1.4" fill="#2b46f5"/>`;
    }
  });
  atoms.forEach((x) => {
    const r = x.r || 14;
    svg += `<circle class="pop" cx="${x.x}" cy="${x.y}" r="${r}" fill="${elColors[x.el] || "#5b665c"}" stroke="#fff" stroke-width="2.2"/>`;
    svg += `<text x="${x.x}" y="${x.y + r * 0.3}" text-anchor="middle" font-family="Space Grotesk" font-size="${r * 0.95}" font-weight="700" fill="#fff">${x.el}</text>`;
  });
  svg += `</svg>`;
  return `<div class="art-wrap molecule-wrap float">${svg}${a.caption ? `<div class="art-caption anim">${a.caption}</div>` : ""}</div>`;
}

function metalArt() {
  let ions = "";
  for (let i = 0; i < 20; i++) ions += `<span class="m-ion">+</span>`;
  let es = "";
  for (let i = 0; i < 12; i++) es += `<span class="m-e" style="left:${8 + (i * 37) % 80}%;top:${10 + (i * 23) % 72}%">e⁻</span>`;
  return `<div class="art-wrap metal-wrap anim"><div class="metal-grid" data-layout-ignore>${ions}${es}</div><div class="art-caption">Positive Atomrümpfe · frei bewegliche Elektronen</div></div>`;
}

function redoxArt(a) {
  const from = a.from || "Mg", to = a.to || "O";
  return `<div class="art-wrap redox-wrap anim">
    <div class="redox-half red"><b>${from}</b><span>gibt ${a.electrons || "2 e⁻"} ab</span><em>Oxidation</em></div>
    <div class="redox-arrow"><span>${a.electrons || "2 e⁻"}</span><i></i><em>Elektronen</em></div>
    <div class="redox-half blue"><b>${to}</b><span>nimmt ${a.electrons || "2 e⁻"} auf</span><em>Reduktion</em></div>
    <div class="redox-chips"><span>Reduktionsmittel</span><span>Oxidationsmittel</span></div>
  </div>`;
}

function phArt(a) {
  const markers = a.markers || [{ value: 7, label: "neutral" }];
  let html = `<div class="art-wrap ph-wrap anim" data-layout-ignore><div class="ph-bar">`;
  html += `<div class="ph-track"></div>`;
  html += `<div class="ph-ticks">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((n) => `<span>${n}</span>`).join("")}</div>`;
  markers.forEach((m, i) => {
    const x = (m.value / 14) * 100;
    html += `<div class="ph-marker ${i % 2 ? "low" : "high"}" style="left:${x}%"><i></i><b>${m.label}</b><span>pH ${String(m.value).replace(".", ",")}</span></div>`;
  });
  html += `</div><div class="ph-labels"><span>sauer</span><span>neutral</span><span>basisch</span></div></div>`;
  return html;
}

function energyArt(mode) {
  const endo = mode === "endo";
  const cat = mode === "catalyst";
  const prodY = endo ? 92 : 190;
  const peakY = cat ? 122 : 56;
  const startY = 190;
  let svg = `<svg class="energy-svg" viewBox="0 0 640 280" role="img" aria-label="Energieprofil">`;
  svg += `<line x1="58" y1="242" x2="610" y2="242" stroke="currentColor" stroke-opacity=".24"/>`;
  svg += `<line x1="58" y1="242" x2="58" y2="30" stroke="currentColor" stroke-opacity=".24"/>`;
  svg += `<text x="18" y="44" font-family="Inter" font-size="13" fill="currentColor" fill-opacity=".55" transform="rotate(-90 18 44)">Energie</text>`;
  svg += `<text x="530" y="266" font-family="Inter" font-size="13" fill="currentColor" fill-opacity=".55">Reaktionsverlauf</text>`;
  if (cat) {
    svg += `<path class="draw" pathLength="1" d="M80 205 C 180 205 200 66 300 66 C 400 66 440 205 590 205" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="4" stroke-dasharray="1 1"/>`;
    svg += `<path class="draw" pathLength="1" d="M80 205 C 170 205 215 138 300 138 C 390 138 460 205 590 205" fill="none" stroke="#0e9f6e" stroke-width="5" stroke-dasharray="1 1"/>`;
    svg += `<text x="250" y="120" font-family="Inter" font-size="15" font-weight="700" fill="#0e9f6e">mit Katalysator</text>`;
    svg += `<text x="330" y="52" font-family="Inter" font-size="15" fill="currentColor" fill-opacity=".55">ohne</text>`;
  } else {
    svg += `<path class="draw" pathLength="1" d="M80 205 C 190 205 210 56 300 56 C 390 56 420 ${prodY} 590 ${prodY}" fill="none" stroke="${endo ? "#6d4df6" : "#e0562f"}" stroke-width="5" stroke-dasharray="1 1"/>`;
    svg += `<text x="92" y="232" font-family="Inter" font-size="14" fill="currentColor" fill-opacity=".55">Edukte</text>`;
    svg += `<text x="510" y="${prodY - 14}" font-family="Inter" font-size="14" fill="currentColor" fill-opacity=".55">Produkte</text>`;
    svg += `<line x1="545" y1="${prodY}" x2="545" y2="205" stroke="${endo ? "#6d4df6" : "#e0562f"}" stroke-width="3" stroke-dasharray="5 5"/>`;
    svg += `<text x="556" y="${(prodY + 205) / 2 + 5}" font-family="Inter" font-size="13" font-weight="700" fill="${endo ? "#6d4df6" : "#e0562f"}">${endo ? "+" : "−"} ΔH</text>`;
    svg += `<text x="220" y="40" font-family="Inter" font-size="14" fill="currentColor" fill-opacity=".55">Aktivierungsenergie</text>`;
  }
  svg += `</svg>`;
  return `<div class="art-wrap energy-wrap anim">${svg}</div>`;
}

function cellArt() {
  return `<div class="art-wrap cell-wrap anim">
    <div class="cell-wire"><span>e⁻ →</span></div>
    <div class="cell-half"><div class="cell-beaker"><span class="electrode zn"></span><i class="cell-liquid"></i><b>Zn / Zn²⁺</b></div><span class="cell-name">Zink · Anode · −</span></div>
    <div class="cell-bridge">Salzbrücke</div>
    <div class="cell-half"><div class="cell-beaker"><span class="electrode cu"></span><i class="cell-liquid blue"></i><b>Cu / Cu²⁺</b></div><span class="cell-name">Kupfer · Kathode · +</span></div>
  </div>`;
}

function electrolysisArt() {
  return `<div class="art-wrap electro-wrap anim">
    <div class="electro-bath">
      <span class="electrode minus"></span><span class="electrode plus"></span>
      <div class="bubbles left">${Array.from({ length: 5 }, () => "<i></i>").join("")}</div>
      <div class="bubbles right">${Array.from({ length: 3 }, () => "<i></i>").join("")}</div>
      <span class="gas-label left">H₂</span><span class="gas-label right">O₂</span>
    </div>
    <div class="electro-ratio"><span class="pop" style="width:66%">2</span><span class="pop" style="width:33%">1</span></div>
    <div class="electro-note">Minuspol: Wasserstoff · Pluspol: Sauerstoff · 2 : 1</div>
  </div>`;
}

function carbonArt() {
  return `<div class="art-wrap carbon-wrap anim">
    <svg class="carbon-svg" viewBox="0 0 560 300" role="img" aria-label="Kohlenstoffketten">
      <g stroke="currentColor" stroke-opacity=".4" stroke-width="4" stroke-linecap="round">
        <line x1="250" y1="70" x2="250" y2="130"/><line x1="250" y1="70" x2="190" y2="40"/><line x1="250" y1="70" x2="310" y2="40"/><line x1="250" y1="70" x2="250" y2="20" stroke-opacity=".18"/>
      </g>
      <circle class="pop" cx="250" cy="70" r="30" fill="#2f3a33"/><text x="250" y="79" text-anchor="middle" font-family="Space Grotesk" font-size="27" font-weight="700" fill="#fff">C</text>
      <g font-family="Inter" font-size="15" fill="#8a948c"><text x="165" y="34">H</text><text x="315" y="34">H</text><text x="258" y="148">4 Bindungen</text></g>
      <g stroke="#c2410c" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M90 220 L160 220 L230 220 L300 220"/>
      </g>
      <g fill="#2f3a33">
        <circle class="pop" cx="90" cy="220" r="19"/><circle class="pop" cx="160" cy="220" r="19"/><circle class="pop" cx="230" cy="220" r="19"/><circle class="pop" cx="300" cy="220" r="19"/>
      </g>
      <text x="335" y="226" font-family="Inter" font-size="15" fill="currentColor" fill-opacity=".6">… Kette</text>
      <text x="90" y="266" font-family="Inter" font-size="15" fill="currentColor" fill-opacity=".55">Ketten · Ringe · Verzweigungen</text>
    </svg>
  </div>`;
}

function alkeneArt() {
  return `<div class="art-wrap alkene-wrap anim">
    <svg class="mol-svg" viewBox="0 0 220 110" role="img" aria-label="Ethen">
      <line class="draw" pathLength="1" x1="62" y1="50" x2="158" y2="50" stroke="currentColor" stroke-width="4"/>
      <line class="draw" pathLength="1" x1="62" y1="60" x2="158" y2="60" stroke="currentColor" stroke-width="4"/>
      <circle class="pop" cx="50" cy="55" r="24" fill="#2f3a33"/><text x="50" y="63" text-anchor="middle" font-family="Space Grotesk" font-size="22" font-weight="700" fill="#fff">C</text>
      <circle class="pop" cx="170" cy="55" r="24" fill="#2f3a33"/><text x="170" y="63" text-anchor="middle" font-family="Space Grotesk" font-size="22" font-weight="700" fill="#fff">C</text>
    </svg>
    <div class="alkene-test"><span class="swatch brown"></span><b>Bromwasser</b><span class="arrow">→</span><span class="swatch clear"></span><b>farblos</b></div>
  </div>`;
}

function alcoholArt() {
  return `<div class="art-wrap molecule-wrap float">
    ${moleculeArt({ atoms: [{ el: "C", x: 30, y: 56, r: 14 }, { el: "C", x: 58, y: 56, r: 14 }, { el: "O", x: 82, y: 35, r: 12 }, { el: "H", x: 14, y: 34, r: 8 }, { el: "H", x: 14, y: 78, r: 8 }, { el: "H", x: 30, y: 28, r: 8 }, { el: "H", x: 58, y: 80, r: 8 }, { el: "H", x: 95, y: 22, r: 7 }], bonds: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [2, 7, 1]] }).replace(/^<div class="art-wrap molecule-wrap float">/, "").replace(/<\/div>$/, "")}
    <div class="oh-badge">–OH ist die funktionelle Gruppe</div>
    <div class="art-caption">Ethanol · C₂H₅OH</div>
  </div>`;
}

function artHTML(art) {
  if (!art) return "";
  if (art.kind === "atom") return atomArt(art, true);
  if (art.kind === "pse") return pseArt();
  if (art.kind === "isotopes") return isotopesArt();
  if (art.kind === "chlorine") return chlorineArt();
  if (art.kind === "transfer") return transferArt();
  if (art.kind === "lattice") return latticeArt();
  if (art.kind === "molecule") return moleculeArt(art);
  if (art.kind === "metal") return metalArt();
  if (art.kind === "redox") return redoxArt(art);
  if (art.kind === "ph") return phArt(art);
  if (art.kind === "energy") return energyArt(art.mode);
  if (art.kind === "cell") return cellArt();
  if (art.kind === "electrolysis") return electrolysisArt();
  if (art.kind === "carbon") return carbonArt();
  if (art.kind === "alkene") return alkeneArt();
  if (art.kind === "alcohol") return alcoholArt();
  return "";
}

/* =========================================================
   Scene renderers
   ========================================================= */

function cardsHTML(cards) {
  return `<div class="cards cols-${Math.min(cards.length, 4)}">${cards.map((c) => `
    <div class="card anim ${c.tone ? "tone-" + c.tone : ""}">
      <span class="card-tag">${c.tag || ""}</span>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
    </div>`).join("")}</div>`;
}

function noteHTML(note) {
  if (!note) return "";
  return `<div class="note late" data-late="0.55">${note}</div>`;
}

function sceneBody(s) {
  const head = `<div class="kicker anim">${s.kicker || ""}</div>`;
  switch (s.type) {
    case "hero":
      return `<div class="stage hero-stage">
        <div class="hero-copy">
          ${head}
          <h1 class="display hero-title">${s.titleLines.map((l) => `<span class="line anim">${l}</span>`).join("")}</h1>
          <p class="sub anim">${s.sub || ""}</p>
          <div class="tagrow anim">${(s.tags || []).map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        </div>
        <div class="hero-art anim">${artHTML(s.art)}</div>
      </div>`;
    case "statement":
      return `<div class="stage center-stage">
        ${head}
        <div class="big-value anim">${s.value}</div>
        <div class="big-note anim">${s.valueNote || ""}</div>
        <p class="sub center anim">${s.sub || ""}</p>
      </div>`;
    case "diagram":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="diagram">${artHTML(s.art)}</div>
        ${noteHTML(s.note)}
      </div>`;
    case "cards":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        ${cardsHTML(s.cards)}
        ${noteHTML(s.note)}
      </div>`;
    case "split":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="split">${s.panels.map((p) => `
          <div class="panel anim tone-${p.tone || "white"}">
            <span class="panel-label">${p.label}</span>
            <b class="panel-big">${p.big}</b>
            <span class="panel-text">${p.text}</span>
          </div>`).join("")}</div>
        ${noteHTML(s.note)}
      </div>`;
    case "formula":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="formula-board anim">${s.lines.map((l) => `<code>${l}</code>`).join("")}</div>
        ${noteHTML(s.note)}
      </div>`;
    case "table":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="table-wrap anim"><table class="data-table"><thead><tr>${s.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${s.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
        ${noteHTML(s.note)}
      </div>`;
    case "example":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="example anim">
          <ol>${s.steps.map((x) => `<li>${x}</li>`).join("")}</ol>
          <div class="example-result"><span>Ergebnis</span><b>${s.result}</b></div>
        </div>
      </div>`;
    case "steps":
      return `<div class="stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="steps cols-${Math.min(s.steps.length, 4)}">${s.steps.map((x) => `
          <div class="step anim"><span class="step-n">${x.n}</span><b>${x.title}</b><p>${x.text}</p></div>`).join("")}</div>
        ${noteHTML(s.note)}
      </div>`;
    case "recap":
      return `<div class="stage recap-stage">
        ${head}
        <h2 class="display title anim">${s.title}</h2>
        <div class="recap">${s.items.map((x) => `
          <div class="recap-row anim"><span class="recap-k">${x.k}</span><div><b>${x.title}</b><p>${x.text}</p></div></div>`).join("")}</div>
      </div>`;
    case "outro":
      return `<div class="stage outro-stage">
        <div class="outro-deco" aria-hidden="true">
          <span class="o-ring r1"></span><span class="o-ring r2"></span><span class="o-ring r3"></span>
          <span class="o-electron e1"></span><span class="o-electron e2"></span><span class="o-electron e3"></span>
          <span class="o-core"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v5l4 8.5A2 2 0 0 1 17.2 20H6.8A2 2 0 0 1 5 16.5L9 8V3z"/><path d="M7.5 14.5h9"/><path d="M10 3h4"/></svg></span>
        </div>
        ${head}
        <h2 class="display outro-title">${s.titleLines.map((l) => `<span class="line anim">${l}</span>`).join("")}</h2>
        <p class="sub anim">${s.sub || ""}</p>
        <div class="chiprow anim">${(s.chips || []).map((c) => `<span>${c}</span>`).join("")}</div>
        <div class="cta anim"><span>${s.cta || "ChemieLab"}</span><b>→</b></div>
      </div>`;
    default:
      return `<div class="stage">${head}<h2 class="display title">${s.title || ""}</h2></div>`;
  }
}

/* =========================================================
   CSS
   ========================================================= */

const CSS = `
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-600.woff2") format("woff2");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-600.woff2") format("woff2");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-800.woff2") format("woff2");font-weight:800;font-style:normal;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("assets/fonts/instrument-serif-400-italic.woff2") format("woff2");font-weight:400;font-style:italic;font-display:swap}
:root{
  --cream:#f2f1e8;--ink:#0d211a;--green:#0e7a57;--green-deep:#0a3a2a;--lime:#d9f45c;
  --violet:#6d4df6;--coral:#e0562f;--blue:#2b46f5;--teal:#0d7d8c;--amber:#e8a50c;
  --line:rgba(16,22,15,.14);--muted:#5f675f;
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1280px;height:720px;overflow:hidden;background:var(--cream);color:var(--ink);font-family:"Inter",sans-serif;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
#root{position:relative;width:100%;height:100%;overflow:hidden}
.display{font-family:"Space Grotesk",sans-serif;font-weight:700;letter-spacing:-.045em;line-height:.96}
em{font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;letter-spacing:-.01em}
.scene{position:absolute;inset:0;overflow:hidden;z-index:1}
.scene::before{content:"";position:absolute;inset:0;background-image:radial-gradient(currentColor 1px,transparent 1px);background-size:26px 26px;opacity:.09;pointer-events:none}
.scene::after{content:"";position:absolute;width:520px;height:520px;border-radius:50%;right:-210px;top:-230px;border:1px solid currentColor;opacity:.12;pointer-events:none}
.theme-cream{background:var(--cream);color:var(--ink)}
.theme-ink,.theme-green{background:var(--ink);color:#eaf5ec}
.theme-lime{background:var(--lime);color:var(--ink)}
.theme-violet{background:var(--violet);color:#fff}
.theme-coral{background:var(--coral);color:#fff}
.theme-blue{background:var(--blue);color:#fff}
.theme-ink em,.theme-green em,.theme-violet em,.theme-coral em,.theme-blue em{color:var(--lime)}
.theme-ink .title,.theme-green .title,.theme-violet .title,.theme-coral .title,.theme-blue .title{color:#fff}

.stage{position:absolute;left:76px;right:76px;top:92px;bottom:78px;display:flex;flex-direction:column;justify-content:center;z-index:2}
.kicker{display:inline-flex;align-items:center;gap:8px;width:max-content;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.72);border:1px solid var(--line);font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:14px}
.kicker::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--green);flex:none}
.theme-ink .kicker,.theme-green .kicker,.theme-violet .kicker,.theme-coral .kicker,.theme-blue .kicker{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.24);color:#fff}
.theme-ink .kicker::before,.theme-green .kicker::before,.theme-violet .kicker::before,.theme-coral .kicker::before,.theme-blue .kicker::before{background:var(--lime)}
.theme-lime .kicker{background:#fff;border-color:rgba(16,22,15,.12);color:var(--ink)}

.title{font-size:52px;margin-bottom:20px;max-width:980px}
.title em{font-size:1.04em}
.hero-stage{flex-direction:row;align-items:center;justify-content:space-between;gap:34px}
.hero-copy{width:57%}
.hero-title{font-size:80px;margin:10px 0 18px}
.hero-title .line{display:block}
.hero-title em{font-size:1.02em;color:var(--lime)}
.theme-cream .hero-title em,.theme-lime .hero-title em{color:var(--green)}
.hero-art .transfer{zoom:.62}
.hero-art .redox-wrap{zoom:.62}
.hero-art .cell-wrap{zoom:.8}
.hero-art .alkene-wrap{zoom:.9}
.hero-art .energy-wrap{zoom:.58}
.hero-art .electro-wrap{zoom:.75}
.sub{font-size:22px;line-height:1.45;color:var(--muted);max-width:680px}
.theme-ink .sub,.theme-green .sub,.theme-violet .sub,.theme-coral .sub,.theme-blue .sub{color:rgba(234,245,236,.72)}
.theme-lime .sub{color:#4c5128}
.center{max-width:860px;margin:0 auto;text-align:center}
.tagrow{display:flex;gap:7px;margin-top:24px;flex-wrap:wrap}
.tag{padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.5);font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.theme-ink .tag,.theme-green .tag,.theme-violet .tag,.theme-coral .tag,.theme-blue .tag{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22);color:rgba(255,255,255,.8)}
.hero-art{width:42%;height:440px;display:flex;align-items:center;justify-content:center}

.center-stage{align-items:center;text-align:center;justify-content:center}
.big-value{font-family:"Space Grotesk",sans-serif;font-size:150px;font-weight:700;letter-spacing:-.06em;line-height:.9;color:var(--green)}
.theme-ink .big-value,.theme-green .big-value{color:var(--lime)}
.theme-violet .big-value,.theme-coral .big-value,.theme-blue .big-value{color:var(--lime)}
.big-note{font-family:"Space Grotesk",sans-serif;font-size:25px;font-weight:600;margin:8px 0 20px;color:var(--ink)}
.theme-ink .big-note,.theme-green .big-note{color:#eaf5ec}
.theme-violet .big-note,.theme-coral .big-note,.theme-blue .big-note{color:#fff}
.center-stage .sub{max-width:760px}

.cards{display:grid;gap:14px}
.cards.cols-1{grid-template-columns:1fr}
.cards.cols-2{grid-template-columns:1fr 1fr}
.cards.cols-3{grid-template-columns:repeat(3,1fr)}
.cards.cols-4{grid-template-columns:repeat(4,1fr)}
.card{display:flex;flex-direction:column;gap:8px;min-height:178px;padding:20px;border-radius:18px;border:1px solid var(--line);background:rgba(255,255,255,.96);box-shadow:0 18px 40px -30px rgba(16,22,15,.4)}
.card-tag{font-size:9px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--green)}
.card h3{font-family:"Space Grotesk",sans-serif;font-size:24px;font-weight:700;letter-spacing:-.03em;line-height:1.1}
.card p{font-size:15px;line-height:1.42;color:var(--muted)}
.card.tone-lime{background:var(--lime);border-color:transparent}
.card.tone-lime .card-tag{color:#4c5128}.card.tone-lime p{color:#4c5128}
.card.tone-coral{background:var(--coral);border-color:transparent;color:#fff}
.card.tone-coral .card-tag{color:#ffe0d8}.card.tone-coral p{color:#ffe0d8}
.card.tone-violet{background:var(--violet);border-color:transparent;color:#fff}
.card.tone-violet .card-tag{color:#dcd4ff}.card.tone-violet p{color:#dcd4ff}
.card.tone-ink{background:var(--ink);border-color:transparent;color:#fff}
.card.tone-ink .card-tag{color:var(--lime)}.card.tone-ink p{color:rgba(255,255,255,.65)}
.card.tone-blue{background:var(--blue);border-color:transparent;color:#fff}
.card.tone-blue .card-tag{color:#ccd4ff}.card.tone-blue p{color:#ccd4ff}
.cards.cols-4 .card{min-height:200px;padding:17px}
.cards.cols-4 .card h3{font-size:21px}
.cards.cols-4 .card p{font-size:13.5px}

.note{width:max-content;max-width:100%;margin-top:16px;padding:9px 14px;border-radius:11px;background:var(--lime);color:var(--ink);font-size:14px;font-weight:600;line-height:1.4}
.theme-ink .note,.theme-green .note,.theme-violet .note,.theme-coral .note,.theme-blue .note{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.18)}
.theme-lime .note{background:#fff}

.split{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.panel{display:flex;flex-direction:column;gap:8px;min-height:230px;padding:24px;border-radius:20px;border:1px solid var(--line);background:rgba(255,255,255,.96);justify-content:center}
.panel-label{font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.panel-big{font-family:"Space Grotesk",sans-serif;font-size:46px;font-weight:700;letter-spacing:-.045em;line-height:1}
.panel-text{font-size:16px;line-height:1.45;color:var(--muted)}
.panel.tone-coral{background:var(--coral);border-color:transparent;color:#fff}.panel.tone-coral .panel-label,.panel.tone-coral .panel-text{color:#ffe0d8}
.panel.tone-blue{background:var(--blue);border-color:transparent;color:#fff}.panel.tone-blue .panel-label,.panel.tone-blue .panel-text{color:#ccd4ff}
.panel.tone-violet{background:var(--violet);border-color:transparent;color:#fff}.panel.tone-violet .panel-label,.panel.tone-violet .panel-text{color:#dcd4ff}
.panel.tone-lime{background:var(--lime);border-color:transparent;color:var(--ink)}.panel.tone-lime .panel-label,.panel.tone-lime .panel-text{color:#4c5128}
.panel.tone-ink{background:var(--ink);border-color:transparent;color:#fff}.panel.tone-ink .panel-label,.panel.tone-ink .panel-text{color:rgba(255,255,255,.6)}
.panel.tone-white{background:rgba(255,255,255,.96)}

.formula-board{display:flex;flex-direction:column;gap:9px;padding:24px 28px;border-radius:18px;background:var(--ink);color:#eaf5ec;width:max-content;max-width:100%;margin-inline:auto}
.formula-board code{font-family:"Space Grotesk",sans-serif;font-size:35px;font-weight:600;letter-spacing:-.02em;color:var(--lime);line-height:1.25;white-space:nowrap}
.theme-ink .formula-board,.theme-green .formula-board{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16)}

.table-wrap{border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.96);overflow:hidden}
.data-table{width:100%;border-collapse:collapse;font-size:21px}
.data-table th{text-align:left;padding:12px 18px;background:rgba(16,22,15,.05);font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#5f675f;border-bottom:1px solid var(--line)}
.data-table td{padding:13px 18px;border-bottom:1px solid rgba(16,22,15,.08);color:#2c3830}
.data-table tr:last-child td{border-bottom:0}
.data-table td:first-child{font-weight:600;color:var(--ink)}

.example{background:rgba(255,255,255,.96);border:1px solid var(--line);border-radius:18px;overflow:hidden;max-width:850px}
.example ol{padding:20px 24px 18px 44px;display:flex;flex-direction:column;gap:8px;font-size:20px;line-height:1.4;color:#2c3830}
.example li::marker{font-weight:800;color:var(--green)}
.example-result{display:flex;align-items:center;gap:14px;padding:14px 24px;background:var(--lime);color:var(--ink)}
.example-result span{font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#4c5128}
.example-result b{font-family:"Space Grotesk",sans-serif;font-size:22px;letter-spacing:-.02em}

.steps{display:grid;gap:12px}
.steps.cols-2{grid-template-columns:1fr 1fr}
.steps.cols-3{grid-template-columns:repeat(3,1fr)}
.steps.cols-4{grid-template-columns:repeat(4,1fr)}
.step{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:16px;border:1px solid var(--line);background:rgba(255,255,255,.96);min-height:160px}
.step-n{font-family:"Space Grotesk",sans-serif;font-size:11px;font-weight:700;color:var(--green);letter-spacing:.08em}
.step b{font-size:18px;line-height:1.2}
.step p{font-size:13px;line-height:1.45;color:var(--muted)}

.recap{display:flex;flex-direction:column;gap:12px;max-width:940px}
.recap-row{display:flex;gap:20px;align-items:flex-start;padding:17px 20px;border-radius:16px;background:rgba(255,255,255,.55);border:1px solid rgba(16,22,15,.12)}
.recap-k{font-family:"Space Grotesk",sans-serif;font-size:13px;font-weight:700;color:var(--green);padding-top:3px}
.recap-row b{font-family:"Space Grotesk",sans-serif;font-size:22px;letter-spacing:-.025em}
.recap-row p{font-size:15px;color:#4c5128;margin-top:2px}
.theme-lime .recap-row{background:rgba(255,255,255,.55)}

.diagram{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:4px 0}
.art-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%}
.art-caption{font-size:12px;color:var(--muted);margin-top:8px;letter-spacing:.02em;text-align:center}
.theme-ink .art-caption,.theme-green .art-caption{color:rgba(234,245,236,.6)}

.atom-frame{width:420px;height:420px;display:grid;place-items:center}
.atom-frame svg{width:100%;height:100%}
.atom-svg{color:var(--ink);overflow:visible}
.theme-ink .atom-svg,.theme-green .atom-svg{color:#eaf5ec}
.hero-art .atom-frame{width:450px;height:450px}
.hero-art .atom-svg{filter:drop-shadow(0 30px 50px rgba(0,0,0,.28))}
.pop{transform-box:fill-box;transform-origin:center}

.pse-wrap{gap:10px}
.hero-art .pse-main{width:430px;gap:3px}
.hero-art .pse-groups{font-size:7px;gap:2px}
.hero-art .pse-groups .tm-label{font-size:6px}
.hero-art .pse-cells{grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(4,31px);gap:2px}
.hero-art .pse-cell{font-size:10px;border-radius:5px}
.hero-art .pse-transition{gap:4px;border-radius:6px}
.hero-art .pse-transition span{font-size:5.5px}
.hero-art .tm-grid{gap:3px}
.hero-art .tm-grid b{width:21px;height:16px;font-size:6.5px;border-radius:4px}
.hero-art .pse-legend{font-size:6.5px;gap:8px}
.hero-art .pse-side{font-size:6px}
.pse-mini{display:flex;gap:8px;align-items:stretch}
.pse-side{display:flex;align-items:center;justify-content:center;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);writing-mode:vertical-rl;transform:rotate(180deg);padding:4px 0}
.pse-main{display:flex;flex-direction:column;gap:7px;width:900px}
.pse-groups{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;font-family:"Space Grotesk",sans-serif;font-size:12px;font-weight:600;color:var(--muted);text-align:center}
.pse-groups .tm-label{grid-column:3 / 5;font-size:11px;letter-spacing:.06em;color:#7a827a}
.pse-cells{position:relative;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(4,64px);gap:5px}
.pse-transition{grid-column:3 / 5;grid-row:2 / 6;border:1px dashed rgba(16,22,15,.22);border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(16,22,15,.03);position:relative;z-index:0}
.pse-transition span{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#7a827a;text-align:center}
.tm-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.tm-grid b{display:grid;place-items:center;width:46px;height:36px;border-radius:6px;background:#e8eef0;border:1px solid rgba(16,22,15,.1);font-family:"Space Grotesk",sans-serif;font-size:13px;color:#4b656b}
.pse-cell{display:grid;place-items:center;border-radius:8px;background:rgba(255,255,255,.9);border:1px solid rgba(16,22,15,.1);font-family:"Space Grotesk",sans-serif;font-size:21px;font-weight:700;z-index:1;color:#10160f}
.pse-cell.hot{background:var(--lime);border-color:#c3e63c;box-shadow:0 0 0 3px rgba(217,244,92,.4)}
.pse-legend{display:flex;gap:18px;font-size:10px;color:var(--muted)}
.pse-legend span{display:inline-flex;align-items:center;gap:5px}
.pse-legend .dot{width:8px;height:8px;border-radius:2px;background:#c9d3c7}
.pse-legend .dot.nonmetal{background:#d7deff}
.pse-legend .dot.hot{background:var(--lime)}

.iso-row{display:flex;gap:18px}
.iso-card{display:flex;flex-direction:column;align-items:center;gap:5px;padding:16px 18px 14px;border-radius:16px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);min-width:180px}
.theme-cream .iso-card{background:rgba(255,255,255,.9);border-color:var(--line)}
.iso-shell{position:relative;width:96px;height:96px;border-radius:50%;border:1.5px dashed currentColor;opacity:.9;display:grid;place-items:center;margin-bottom:2px}
.iso-electron{position:absolute;top:5px;left:50%;width:9px;height:9px;border-radius:50%;background:var(--blue);border:1.5px solid #fff;transform:translateX(-50%)}
.iso-nucleus{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;width:44px}
.iso-nucleus i{width:13px;height:13px;border-radius:50%}
.iso-nucleus .p{background:#ff7b58;border:1px solid #c53a1c}
.iso-nucleus .n{background:#9aa79c;border:1px solid #6c746b}
.iso-symbol{font-family:"Space Grotesk",sans-serif;font-size:22px;font-weight:700}
.iso-card b{font-size:13px}
.iso-card small{font-size:10px;color:var(--muted);text-align:center}
.theme-ink .iso-card small,.theme-green .iso-card small{color:rgba(234,245,236,.55)}
.iso-note{font-size:12px;letter-spacing:.04em;color:var(--muted);margin-top:10px}
.theme-ink .iso-note,.theme-green .iso-note{color:rgba(234,245,236,.6)}

.cl-wrap{gap:14px;max-width:760px}
.cl-bars{width:100%;display:flex;flex-direction:column;gap:10px}
.cl-row{display:flex;align-items:center;gap:12px}
.cl-label{font-family:"Space Grotesk",sans-serif;font-size:15px;font-weight:700;width:48px}
.cl-track{flex:1;height:26px;border-radius:8px;background:rgba(16,22,15,.08);overflow:hidden}
.cl-track i{display:block;height:100%;background:linear-gradient(90deg,#0e9f6e,#12b981);border-radius:8px}
.cl-row b{font-family:"Space Grotesk",sans-serif;font-size:14px;width:46px;text-align:right}
.cl-average{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 24px;border-radius:14px;background:var(--ink);color:#eaf5ec}
.cl-average span{font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:rgba(234,245,236,.55)}
.cl-average b{font-family:"Space Grotesk",sans-serif;font-size:34px;color:var(--lime);line-height:1}
.cl-average small{font-size:10px;color:rgba(234,245,236,.5)}

.transfer{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:22px;position:relative}
.tr-atom{position:relative;width:170px;height:170px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:2px solid rgba(16,22,15,.18);background:rgba(255,255,255,.8);color:#10160f}
.tr-atom.na{box-shadow:inset 0 0 0 16px rgba(224,86,47,.1)}
.tr-atom.cl{box-shadow:inset 0 0 0 16px rgba(43,70,245,.1)}
.tr-el{font-family:"Space Grotesk",sans-serif;font-size:40px;font-weight:700;line-height:1}
.tr-sub{font-size:10px;color:var(--muted)}
.tr-atom em{position:absolute;bottom:-24px;font-size:10px;font-style:normal;color:var(--muted);white-space:nowrap}
.tr-valence,.tr-hole{position:absolute;top:10px;right:20px;width:14px;height:14px;border-radius:50%;background:var(--blue);border:2px solid #fff}
.tr-arrow{display:flex;flex-direction:column;align-items:center;gap:4px;color:var(--green);width:170px}
.tr-arrow span{font-family:"Space Grotesk",sans-serif;font-size:13px;font-weight:700;background:var(--lime);color:var(--ink);padding:3px 8px;border-radius:999px}
.tr-arrow i{width:100%;height:2px;background:currentColor;position:relative}
.tr-arrow i::after{content:"";position:absolute;right:0;top:-4px;width:0;height:0;border-left:8px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent}
.tr-arrow em{font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-style:normal}
.tr-result{position:absolute;bottom:-58px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px}
.ion{font-family:"Space Grotesk",sans-serif;font-size:18px;font-weight:700;padding:5px 11px;border-radius:9px}
.ion.na{background:#ffe3d8;color:#a53216;border:1px solid #f0a98f}
.ion.cl{background:#e0e8ff;color:#1e33cc;border:1px solid #a9b9ff}
.ion.salt{background:var(--lime);color:var(--ink);border:1px solid #c3e63c}
.plus,.eq{color:var(--muted);font-weight:700}
.transfer .tr-result{position:static;width:100%;justify-content:center;margin-top:26px;transform:none}

.lattice-wrap{gap:12px}
.lattice{display:grid;grid-template-columns:repeat(5,42px);gap:8px;padding:16px;border-radius:16px;background:rgba(255,255,255,.55);border:1px solid var(--line)}
.lat-ion{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-family:"Space Grotesk",sans-serif;font-size:20px;font-weight:700}
.lat-ion.pos{background:#ffe3d8;color:#a53216;border:1px solid #f0a98f}
.lat-ion.neg{background:#e0e8ff;color:#1e33cc;border:1px solid #a9b9ff}
.lat-ion.hot{box-shadow:0 0 0 4px rgba(217,244,92,.65);z-index:2}
.lattice-note{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:7px}
.lattice-note .ion{font-size:12px;padding:2px 6px}

.molecule-wrap{gap:6px;position:relative}
.mol-svg{width:380px;height:380px;color:var(--ink)}
.theme-ink .mol-svg,.theme-green .mol-svg{color:#eaf5ec}
.hero-art .mol-svg{width:420px;height:420px}
.oh-badge{position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:var(--violet);color:#fff;font-family:"Space Grotesk",sans-serif;font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;white-space:nowrap}

.metal-wrap{gap:6px}
.metal-grid{position:relative;display:grid;grid-template-columns:repeat(5,46px);gap:9px;padding:18px;border-radius:18px;background:rgba(255,255,255,.55);border:1px solid var(--line)}
.m-ion{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:rgba(16,22,15,.07);border:1px solid rgba(16,22,15,.18);font-family:"Space Grotesk",sans-serif;font-weight:700;color:#4b5a4d;font-size:15px}
.m-e{position:absolute;width:19px;height:19px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;font-size:6.5px;font-weight:700;border:1px solid #fff;animation:none}

.redox-wrap{flex-direction:row;gap:26px;position:relative;padding-bottom:20px}
.redox-half{width:180px;height:180px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:2px solid #f0a98f;background:#ffe3d8;color:#10160f}
.redox-half.blue{border-color:#a9b9ff;background:#e0e8ff}
.redox-half b{font-family:"Space Grotesk",sans-serif;font-size:46px;line-height:1}
.redox-half span{font-size:11px;color:#7a3a22}
.redox-half.blue span{color:#263a9e}
.redox-half em{font-style:normal;font-size:9px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#a53216}
.redox-half.blue em{color:#1e33cc}
.redox-arrow{display:flex;flex-direction:column;align-items:center;gap:4px;width:160px;color:var(--green)}
.redox-arrow span{font-family:"Space Grotesk",sans-serif;font-size:13px;font-weight:700;background:var(--lime);color:var(--ink);padding:3px 8px;border-radius:999px}
.redox-arrow i{width:100%;height:2px;background:currentColor;position:relative}
.redox-arrow i::after{content:"";position:absolute;right:0;top:-4px;border-left:8px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent}
.redox-arrow em{font-size:9px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-style:normal}
.redox-chips{position:absolute;bottom:-6px;left:0;right:0;display:flex;justify-content:space-between;font-size:9px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.theme-ink .redox-chips,.theme-green .redox-chips{color:rgba(234,245,236,.62)}
.theme-ink .redox-arrow em,.theme-green .redox-arrow em{color:rgba(234,245,236,.62)}

.ph-wrap{width:100%;max-width:900px;gap:6px}
.ph-bar{position:relative;width:100%;height:150px;padding-top:54px}
.ph-track{height:22px;border-radius:11px;background:linear-gradient(90deg,#d9441f,#f59e0b 26%,#7bc96f 50%,#3b82f6 74%,#6d4df6)}
.ph-ticks{display:flex;justify-content:space-between;margin-top:5px;font-size:10px;color:var(--muted)}
.ph-marker{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translateX(-50%);width:96px}
.ph-marker i{width:2px;height:16px;background:var(--ink);opacity:.7}
.ph-marker b{font-size:11px;font-weight:700;margin-top:2px;white-space:nowrap}
.ph-marker span{font-size:9px;color:var(--muted)}
.ph-marker.low{top:92px}
.ph-marker.low i{height:14px}
.ph-labels{display:flex;justify-content:space-between;width:100%;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);padding:0 2px}

.energy-wrap{width:100%;display:grid;place-items:center}
.energy-svg{width:720px;height:315px;color:var(--ink)}
.theme-ink .energy-svg,.theme-green .energy-svg{color:#eaf5ec}

.cell-wrap{flex-direction:row;align-items:flex-end;gap:34px;position:relative;padding-top:30px}
.cell-wire{position:absolute;top:0;left:50%;transform:translateX(-50%);font-size:11px;font-weight:700;color:var(--green)}
.cell-wire::before{content:"";position:absolute;left:50%;top:18px;width:250px;height:24px;border:2px solid rgba(16,22,15,.35);border-bottom:0;border-radius:18px 18px 0 0;transform:translateX(-50%)}
.cell-half{display:flex;flex-direction:column;align-items:center;gap:6px}
.cell-beaker{position:relative;width:150px;height:150px;border:3px solid rgba(16,22,15,.4);border-top:0;border-radius:0 0 18px 18px;background:rgba(255,255,255,.55);display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px}
.cell-liquid{position:absolute;inset:auto 0 0;height:58%;background:#e6f2e4;border-radius:0 0 14px 14px}
.cell-liquid.blue{background:#cfe1ff}
.cell-beaker b{position:relative;z-index:2;font-size:11px;color:#39423a}
.electrode{position:absolute;top:-30px;left:50%;transform:translateX(-50%);width:18px;height:122px;border-radius:3px;background:#9aa79c;z-index:1}
.electrode.zn{background:linear-gradient(180deg,#c9d3c7,#92a291)}
.electrode.cu{background:linear-gradient(180deg,#e0a184,#b26342)}
.cell-name{font-size:9px;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}
.cell-bridge{align-self:center;margin-bottom:44px;padding:5px 8px;border:1px dashed rgba(16,22,15,.3);border-radius:8px;font-size:8.5px;color:var(--muted);text-align:center;max-width:78px}

.electro-wrap{gap:10px}
.electro-bath{position:relative;width:300px;height:190px;border:3px solid rgba(16,22,15,.4);border-top:0;border-radius:0 0 24px 24px;background:rgba(255,255,255,.55);overflow:hidden}
.electro-bath::before{content:"";position:absolute;inset:24% 0 0;background:linear-gradient(180deg,rgba(170,215,255,.65),rgba(130,190,250,.5))}
.electrode.minus,.electrode.plus{top:-28px;width:16px;height:160px}
.electrode.minus{left:31%}
.electrode.plus{left:69%}
.bubbles{position:absolute;bottom:18%;display:flex;gap:9px}
.bubbles.left{left:23%}
.bubbles.right{left:63%}
.bubbles i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.92);border:1px solid rgba(80,140,200,.4);animation:none}
.gas-label{position:absolute;bottom:24%;font-family:"Space Grotesk",sans-serif;font-size:15px;font-weight:700;color:#2b5c8a}
.gas-label.left{left:22%}
.gas-label.right{right:25%}
.electro-ratio{display:flex;gap:8px;width:300px;font-size:10px;font-weight:700;color:#2b5c8a}
.electro-ratio span{display:block;height:16px;border-radius:4px;background:#b9d7f5;text-align:center;line-height:16px}
.electro-ratio span:first-child{background:#7fb4e8}
.electro-note{font-size:11px;color:var(--muted)}

.carbon-wrap{width:100%}
.carbon-svg{width:100%;height:330px;color:var(--ink)}
.theme-ink .carbon-svg,.theme-green .carbon-svg{color:#eaf5ec}

.alkene-wrap{gap:8px}
.alkene-test{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted)}
.alkene-test b{font-size:11px;color:var(--ink);font-weight:600}
.swatch{width:26px;height:26px;border-radius:7px;border:1px solid rgba(16,22,15,.15)}
.swatch.brown{background:linear-gradient(135deg,#b45309,#d97706)}
.swatch.clear{background:#f7f8f2}
.alkene-test .arrow{font-size:14px}

.outro-stage{justify-content:center}
.outro-deco{position:absolute;right:-10px;top:96px;width:360px;height:360px;border-radius:50%;pointer-events:none}
.o-ring{position:absolute;border:1px solid rgba(217,244,92,.22);border-radius:50%}
.o-ring.r1{inset:0}
.o-ring.r2{inset:52px}
.o-ring.r3{inset:104px}
.o-core{position:absolute;left:50%;top:50%;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:var(--lime);color:var(--ink);display:grid;place-items:center}
.o-core svg{width:52px;height:52px}
.o-electron{position:absolute;width:12px;height:12px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 5px rgba(217,244,92,.12)}
.o-electron.e1{left:52px;top:88px}
.o-electron.e2{right:28px;top:150px}
.o-electron.e3{left:150px;bottom:18px}
.outro-title{font-size:104px;line-height:.9;margin:10px 0 16px;color:#fff}
.outro-title em{color:var(--lime)}
.outro-stage .sub{max-width:700px}
.chiprow{display:flex;gap:8px;margin-top:20px;flex-wrap:wrap}
.chiprow span{padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.24);font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.8)}
.cta{display:inline-flex;align-items:center;gap:10px;width:max-content;margin-top:24px;padding:12px 18px;border-radius:14px;background:var(--lime);color:var(--ink);font-family:"Space Grotesk",sans-serif;font-size:21px;font-weight:700}
.cta b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--ink);color:var(--lime);font-size:13px}

.hud{position:absolute;inset:0;z-index:40;pointer-events:none}
.hud-brand{position:absolute;left:30px;top:22px;display:flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;border-radius:999px;background:rgba(255,255,255,.94);color:var(--ink);font-family:"Space Grotesk",sans-serif;font-size:13px;font-weight:700;box-shadow:0 10px 22px -18px rgba(16,22,15,.4)}
.hud-brand .mark{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:var(--green-deep);color:var(--lime)}
.hud-brand .mark svg{width:17px;height:17px}
.hud-label{position:absolute;right:30px;top:22px;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.94);color:#4f574e;font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.scene-tag{position:absolute;left:32px;bottom:22px;font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;opacity:.45}
.scene-index{position:absolute;right:32px;bottom:22px;font-family:"Space Grotesk",sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;opacity:.4}
.progress{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(255,255,255,.35)}
.progress i{display:block;height:100%;width:100%;background:var(--green);transform-origin:left center}
.theme-ink .progress i,.theme-green .progress i,.theme-violet .progress i,.theme-coral .progress i,.theme-blue .progress i{background:var(--lime)}
`;

/* =========================================================
   Build
   ========================================================= */

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name), d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

function makeMusic(film, total, out) {
  const track = trackForFilm(film.id);
  const source = path.join(LONG, "assets", track.file);
  const filter = `afade=t=in:st=0:d=1.5,afade=t=out:st=${(total - 2.2).toFixed(2)}:d=2.2`;
  execFileSync("ffmpeg", ["-y", "-stream_loop", "-1", "-i", source, "-t", total.toFixed(3), "-af", filter, "-b:a", "128k", out], { stdio: "ignore" });
}

function buildFilm(film) {
  const dir = path.join(PROJECTS, film.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(path.join(dir, "assets", "audio"), { recursive: true });
  fs.mkdirSync(path.join(dir, "assets", "fonts"), { recursive: true });
  copyDir(SITE_FONTS, path.join(dir, "assets", "fonts"));
  fs.copyFileSync(GSAP, path.join(dir, "assets", "gsap.min.js"));

  const durs = DURATIONS[film.id] || {};
  let cursor = 0;
  const timings = [];
  for (const scene of film.scenes) {
    const audio = durs[scene.id] || Math.max(6, scene.narr.split(/\s+/).length * 0.36);
    const dur = Math.round((audio + LEAD + TAIL) * 1000) / 1000;
    timings.push({ id: scene.id, start: Math.round(cursor * 1000) / 1000, duration: dur, audioStart: Math.round((cursor + LEAD) * 1000) / 1000, audio });
    cursor += dur;
  }
  const total = Math.round(cursor * 1000) / 1000;

  // audio files
  for (const t of timings) {
    fs.copyFileSync(path.join(BUILD, "audio", film.id, t.id + ".mp3"), path.join(dir, "assets", "audio", t.id + ".mp3"));
  }
  fs.copyFileSync(path.join(BUILD, "whoosh.mp3"), path.join(dir, "assets", "audio", "whoosh.mp3"));
  makeMusic(film, total, path.join(dir, "assets", "audio", "music.mp3"));

  const hudLabel = film.series === "deep"
    ? (film.episodeLabel
        ? "Prüfungstraining · " + film.episodeLabel + " · 16:9"
        : "Prüfungstraining · " + String(film.episode).padStart(2, "0") + " / 08 · 16:9")
    : "Lernvideo · Folge " + String(film.episode).padStart(2, "0") + " / 05 · 16:9";

  const sections = film.scenes.map((scene, i) => {
    const t = timings[i];
    return `<section class="scene clip theme-${scene.theme}" id="${scene.id}" data-start="${t.start.toFixed(2)}" data-duration="${t.duration.toFixed(2)}" data-track-index="0">
      <div class="scene-tag">${scene.section ? "ChemieLab · " + scene.section : "ChemieLab"}</div>
      <div class="scene-index">${String(i + 1).padStart(2, "0")} / ${String(film.scenes.length).padStart(2, "0")}</div>
      ${sceneBody(scene)}
    </section>`;
  }).join("\n");

  const audio = timings.map((t, i) => `<audio id="vo-${t.id}" src="assets/audio/${t.id}.mp3" data-start="${t.audioStart.toFixed(2)}" data-duration="${t.audio.toFixed(3)}" data-volume="0.9" data-track-index="20"></audio>`).join("\n") +
    `\n<audio id="music" src="assets/audio/music.mp3" data-start="0" data-duration="${total.toFixed(3)}" data-volume="${trackForFilm(film.id).mix}" data-track-index="30"></audio>` +
    timings.slice(1).map((t) => `\n<audio id="sw-${t.id}" src="assets/audio/whoosh.mp3" data-start="${Math.max(0, t.start - 0.06).toFixed(2)}" data-duration="0.7" data-volume="0.16" data-track-index="40"></audio>`).join("");

  const sceneData = timings.map((t) => ({ id: t.id, start: t.start, dur: t.duration }));
  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1280, height=720">
<title>ChemieLab – ${film.title}</title>
<script src="assets/gsap.min.js"></script>
<style>${CSS}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-width="1280" data-height="720" data-duration="${total.toFixed(3)}">
${sections}
${audio}
  <div class="hud">
    <div class="hud-brand"><span class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v5l4 8.5A2 2 0 0 1 17.2 20H6.8A2 2 0 0 1 5 16.5L9 8V3z"/><path d="M7.5 14.5h9"/><path d="M10 3h4"/></svg></span><span>ChemieLab</span></div>
    <div class="hud-label">${hudLabel}</div>
    <div class="progress"><i id="progressFill"></i></div>
  </div>
</div>
<script>
(function(){
  var TOTAL = ${total.toFixed(3)};
  var SCENES = ${JSON.stringify(sceneData)};
  var tl = gsap.timeline({ paused: true });
  tl.fromTo("#progressFill", { scaleX: 0 }, { scaleX: 1, duration: TOTAL, ease: "none" }, 0);
  SCENES.forEach(function (s) {
    var root = "#" + s.id;
    tl.fromTo(root + " .anim", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" }, s.start + 0.18);
    if (document.querySelector(root + " .pop")) tl.fromTo(root + " .pop", { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, stagger: 0.045, ease: "back.out(1.8)" }, s.start + 0.35);
    if (document.querySelector(root + " .draw")) tl.fromTo(root + " .draw", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, s.start + 0.4);
    if (document.querySelector(root + " .float")) tl.fromTo(root + " .float", { y: 0 }, { y: -9, duration: s.dur / 2, ease: "sine.inOut", yoyo: true, repeat: 1 }, s.start);
    var lates = document.querySelectorAll(root + " .late");
    lates.forEach(function (el) {
      var f = parseFloat(el.getAttribute("data-late") || "0.55");
      tl.fromTo(el, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" }, s.start + s.dur * f);
    });
  });
  window.__timelines["main"] = tl;
  tl.seek(0);
})();
</script>
</body>
</html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html);

  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({
    name: "chemielab-" + film.id,
    private: true,
    type: "module",
    scripts: {
      dev: "npx --yes hyperframes@0.10.25 preview",
      check: "npx --yes hyperframes@0.10.25 check",
      render: "npx --yes hyperframes@0.10.25 render"
    }
  }, null, 2));
  fs.writeFileSync(path.join(dir, "hyperframes.json"), JSON.stringify({
    $schema: "https://hyperframes.heygen.com/schema/hyperframes.json",
    registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
    paths: { blocks: "compositions", components: "compositions/components", assets: "assets" },
    media: { autoProxy: true },
    authoringSkill: "hyperframes"
  }, null, 2));
  fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify({ id: film.id, name: film.title, createdAt: new Date().toISOString() }, null, 2));
  fs.writeFileSync(path.join(dir, "timings.json"), JSON.stringify({ film: film.id, total, timings }, null, 2));

  console.log(film.id.padEnd(10), (total / 60).toFixed(2) + " min", "·", film.scenes.length, "scenes");
  return { film, dir, total, timings };
}

fs.mkdirSync(PROJECTS, { recursive: true });
const results = films.map(buildFilm);
console.log("total", (results.reduce((a, r) => a + r.total, 0) / 60).toFixed(2), "min");

