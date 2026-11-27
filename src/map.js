import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { VIEW, SWEDEN_PATH, NEIGHBOURS_PATH, P, EDGES } from './geo.js';
import { MAP_SYMBOLS } from './icons.js';
import { START, LOCATIONS, TITLE } from './content.js';

gsap.registerPlugin(MotionPathPlugin);

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, children = []) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) n.setAttribute(k, v);
  for (const c of children) n.append(c);
  return n;
};
const txt = (s) => document.createTextNode(s);

// Deterministic pseudo random
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Catmull-Rom → cubic bezier path string through points
function smoothPath(pts, tension = 0.5) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2, p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2, p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function westEdge(y) {
  const ks = Object.keys(EDGES).map(Number);
  let best = ks[0];
  for (const k of ks) if (Math.abs(k - y) < Math.abs(best - y)) best = k;
  return EDGES[best];
}

export function createMap(root, { onSelect } = {}) {
  const svg = el('svg', {
    class: 'map-svg',
    viewBox: `0 0 ${VIEW.w} ${VIEW.h}`,
    preserveAspectRatio: 'xMidYMid meet',
    'aria-label': 'Map of Sweden with northern lights destinations',
    role: 'img',
  });

  // ── defs ──────────────────────────────────────────────────────────────────
  const defs = el('defs');
  defs.innerHTML = MAP_SYMBOLS + `
    <pattern id="p-grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#1d4b8f" stroke-width=".5" opacity=".12"/>
    </pattern>
    <filter id="f-paper" x="0" y="0" width="1" height="1">
      <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 .2 0 0 0 0 .25 0 0 0 0 .3 0 0 0 .06 0"/>
    </filter>
    <radialGradient id="g-glow"><stop offset="0" stop-color="#54f0b0" stop-opacity=".9"/><stop offset="1" stop-color="#54f0b0" stop-opacity="0"/></radialGradient>
    <linearGradient id="g-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b7ea8"/><stop offset="1" stop-color="#2a4a74"/></linearGradient>
    <linearGradient id="g-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f36"/><stop offset=".5" stop-color="#0d0f12"/><stop offset="1" stop-color="#23262c"/></linearGradient>
    <clipPath id="c-head-me"><circle cx="0" cy="0" r="9"/></clipPath>
    <clipPath id="c-head-her"><circle cx="0" cy="0" r="9"/></clipPath>
  `;
  svg.append(defs);

  // ── layers ────────────────────────────────────────────────────────────────
  const gSea = el('g', { class: 'l-sea' });
  const gLand = el('g', { class: 'l-land' });
  const gDeco = el('g', { class: 'l-deco' });
  const gRoutes = el('g', { class: 'l-routes' });
  const gLabels = el('g', { class: 'l-labels' });
  const gMarkers = el('g', { class: 'l-markers' });
  const gCar = el('g', { class: 'l-car' });
  svg.append(gSea, gLand, gDeco, gRoutes, gLabels, gMarkers, gCar);

  // sea + waves
  gSea.append(el('rect', { width: VIEW.w, height: VIEW.h, fill: 'var(--sea)' }));
  gSea.append(el('rect', { width: VIEW.w, height: VIEW.h, fill: 'url(#p-grid)' }));
  const waveR = rng(11);
  const waves = el('g', { class: 'waves', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '1.1', 'stroke-linecap': 'round', opacity: '.35' });
  const wavePlaces = [[470, 560], [500, 640], [455, 720], [520, 800], [470, 900], [540, 990], [420, 1100], [500, 1180], [330, 1230], [60, 1080], [40, 1000], [560, 300], [540, 200], [60, 300], [520, 460]];
  for (const [x, y] of wavePlaces) {
    const n = 2 + Math.floor(waveR() * 2);
    for (let i = 0; i < n; i++) {
      const w = 18 + waveR() * 14, yy = y + i * 7, xx = x + (i % 2) * 8;
      waves.append(el('path', { d: `M${xx} ${yy} q${w / 4} -5 ${w / 2} 0 t${w / 2} 0` }));
    }
  }
  gSea.append(waves);

  // land
  gLand.append(el('path', { d: NEIGHBOURS_PATH, fill: 'var(--land2)', stroke: 'var(--ink)', 'stroke-width': '.6', 'stroke-opacity': '.35' }));
  gLand.append(el('path', { d: SWEDEN_PATH, fill: 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': '1.4', 'stroke-linejoin': 'round' }));
  gLand.append(el('path', { d: SWEDEN_PATH, fill: 'none', stroke: 'var(--ink)', 'stroke-width': '5', 'stroke-opacity': '.08' }));
  // lakes
  const lakes = [
    { c: P.vanern, rx: 50, ry: 27, rot: -10 }, { c: P.vattern, rx: 10, ry: 45, rot: 8 },
    { c: [P.malaren[0] - 8, P.malaren[1]], rx: 36, ry: 8, rot: -3 }, { c: P.siljan, rx: 11, ry: 7, rot: -20 },
    { c: P.storsjon, rx: 14, ry: 8, rot: 20 }, { c: [P.tornetrask[0] + 18, P.tornetrask[1] - 6], rx: 26, ry: 4.5, rot: -22 },
  ];
  for (const l of lakes) gLand.append(el('ellipse', { cx: l.c[0], cy: l.c[1], rx: l.rx, ry: l.ry, transform: `rotate(${l.rot} ${l.c[0]} ${l.c[1]})`, fill: 'var(--sea)', stroke: 'var(--ink)', 'stroke-width': '.8' }));

  // Arctic circle
  const yArc = 354;
  gLand.append(el('path', { d: `M60 ${yArc + 6} Q300 ${yArc - 10} 560 ${yArc + 4}`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': '1', 'stroke-dasharray': '6 5', opacity: '.5' }));

  // ── decorations ───────────────────────────────────────────────────────────
  const use = (id, x, y, w, h, extra = {}) => el('use', { href: `#${id}`, x: x - w / 2, y: y - h, width: w, height: h, ...extra });
  const R = rng(2027);
  // mountains along the Scandes (inland of west edge)
  for (let y = 270; y <= 740; y += 44) {
    const [wx] = westEdge(y);
    const n = y < 480 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const w = 34 + R() * 22;
      const x = wx + 18 + i * (w * 0.9) + R() * 14;
      gDeco.append(use(R() > 0.5 ? 's-mtn' : 's-mtn2', x, y + R() * 12, w, w / 2));
    }
  }
  // Kebnekaise massif between Abisko and Kiruna
  gDeco.append(use('s-mtn', P.kebnekaise[0] - 22, P.kebnekaise[1] + 30, 58, 29));
  gDeco.append(use('s-mtn2', P.sarek[0] - 6, P.sarek[1] + 26, 52, 26));
  // hills in the south
  for (const [x, y, w] of [[185, 1050, 70], [240, 880, 60], [150, 860, 70], [230, 1120, 60], [300, 1030, 56], [190, 990, 50]]) gDeco.append(use('s-hill', x, y, w, w / 3));
  // forests (Norrland + Dalarna)
  const forestZones = [
    { y0: 240, y1: 560, inset: 60, density: 1.4 }, { y0: 560, y1: 840, inset: 40, density: 1.0 }, { y0: 840, y1: 1000, inset: 30, density: .55 },
  ];
  const avoid = [P.stockholm, P.hornoberget, P.jarvso, P.fryksas, P.kiruna, P.lulea, P.umea, P.ostersund, P.sundsvall, P.gothenburg, P.malmo, P.gavle, P.lapland, P.harnosand, P.mora, P.abisko, P.jukkasjarvi, P.harads];
  for (const z of forestZones) {
    for (let y = z.y0; y < z.y1; y += 26) {
      const [wx, ex] = westEdge(y);
      const span = ex - wx - 2 * z.inset;
      const count = Math.max(0, Math.round((span / 60) * z.density));
      for (let i = 0; i < count; i++) {
        const x = wx + z.inset + R() * span, yy = y + R() * 20;
        if (avoid.some(([ax, ay]) => Math.hypot(ax - x, ay - yy) < 44)) continue;
        const h = 14 + R() * 10;
        gDeco.append(use(y > 820 ? (R() > 0.4 ? 's-birch' : 's-pine2') : R() > 0.5 ? 's-pine' : 's-pine2', x, yy, h * 0.62, h));
      }
    }
  }
  // towns
  const towns = [
    ['Göteborg', P.gothenburg, 's-house', 22], ['Malmö', P.malmo, 's-church', 24], ['Umeå', P.umea, 's-house', 20], ['Luleå', P.lulea, 's-church', 24],
    ['Kiruna', P.kiruna, 's-church', 24], ['Östersund', P.ostersund, 's-house', 20], ['Sundsvall', P.sundsvall, 's-house', 20], ['Gävle', P.gavle, 's-house', 18],
    ['Visby', P.visby, 's-castle', 20], ['Kalmar', P.kalmar, 's-castle', 20], ['Gällivare', P.gallivare, 's-house', 18],
    ['Abisko', P.abisko, 's-tent', 16], ['Jukkasjärvi', P.jukkasjarvi, 's-house', 16], ['Borlänge', P.borlange, 's-house', 16],
  ];
  for (const [name, [x, y], sym, s] of towns) {
    gDeco.append(use(sym, x, y + s * 0.5, s, s));
    gLabels.append(el('text', { x: x + s * 0.65, y: y + 5, class: 'lbl-town' }, [txt(name)]));
  }
  // critters & camps
  gDeco.append(use('s-reindeer', P.lapland[0] - 30, P.lapland[1] - 20, 40, 30));
  gDeco.append(use('s-reindeer', P.lapland[0] + 20, P.lapland[1] - 2, 30, 22, { transform: `scale(-1 1) translate(${-2 * (P.lapland[0] + 20)} 0)` }));
  gDeco.append(use('s-tent', P.sarek[0] + 40, P.sarek[1] + 46, 22, 18));
  gDeco.append(use('s-tent', P.are[0] + 36, P.are[1] + 8, 20, 16));
  // ships
  gDeco.append(use('s-ship', P.bothnia[0] + 10, P.bothnia[1] + 20, 56, 44));
  gDeco.append(use('s-sail', P.gotlandSea[0] + 30, P.gotlandSea[1] + 10, 30, 34));
  gDeco.append(use('s-sail', P.sundsvallSea[0] + 40, P.sundsvallSea[1] + 6, 26, 30));
  gDeco.append(use('s-ship', 60, 960, 44, 34));
  gDeco.append(use('s-compass', 520, 1250, 86, 86));

  // region labels
  const regionLabel = (t, x, y, cls = 'lbl-region', rot = 0) => gLabels.append(el('text', { x, y, class: cls, transform: rot ? `rotate(${rot} ${x} ${y})` : null }, [txt(t)]));
  regionLabel('NORWAY', 70, 700, 'lbl-region', -72);
  regionLabel('FINLAND', 560, 560, 'lbl-region', -80);
  regionLabel('Gulf of Bothnia', 520, 700, 'lbl-sea', -72);
  regionLabel('Baltic Sea', 420, 1140, 'lbl-sea', -40);
  regionLabel('LAPLAND', P.lapland[0] - 50, P.lapland[1] - 46, 'lbl-region');
  regionLabel('Arctic Circle', 90, yArc - 4, 'lbl-small');
  regionLabel('Kattegat', 40, 1100, 'lbl-sea', -70);

  // ── routes ────────────────────────────────────────────────────────────────
  const routeData = {};
  const trail = el('g', { class: 'trails', fill: 'none', stroke: 'var(--ink)', 'stroke-width': '2.4', 'stroke-dasharray': '7 7', 'stroke-linecap': 'round', opacity: '.45' });
  const inkLayer = el('g', { class: 'inked', fill: 'none', stroke: 'var(--ink-dark)', 'stroke-width': '3.2', 'stroke-linecap': 'round' });
  gRoutes.append(trail, inkLayer);
  const drawn = new Set();
  for (const loc of LOCATIONS) {
    const pts = loc.route.map((k) => P[k]);
    const d = smoothPath(pts);
    const motion = el('path', { d, fill: 'none', stroke: 'none', class: 'motion' });
    gRoutes.append(motion);
    // visible dashed trail: avoid drawing identical shared segments twice
    const segs = [];
    for (let i = 0; i < loc.route.length - 1; i++) {
      const key = loc.route[i] + '>' + loc.route[i + 1];
      if (!drawn.has(key)) { drawn.add(key); segs.push(i); }
    }
    // group consecutive new segments
    let runStart = null;
    const runs = [];
    for (let i = 0; i < loc.route.length - 1; i++) {
      if (segs.includes(i)) { if (runStart === null) runStart = i; } else if (runStart !== null) { runs.push([runStart, i]); runStart = null; }
    }
    if (runStart !== null) runs.push([runStart, loc.route.length - 1]);
    for (const [a, b] of runs) trail.append(el('path', { d: smoothPath(pts.slice(a, b + 1)) }));
    const ink = el('path', { d, class: 'ink', 'data-loc': loc.id });
    inkLayer.append(ink);
    const len = ink.getTotalLength ? ink.getTotalLength() : 1200;
    ink.style.strokeDasharray = `${len}`;
    ink.style.strokeDashoffset = `${len}`;
    routeData[loc.id] = { motion, ink, len, end: pts[pts.length - 1] };
  }

  // ── markers ───────────────────────────────────────────────────────────────
  const [sx, sy] = P.stockholm;
  const startG = el('g', { class: 'marker marker-start', transform: `translate(${sx} ${sy})` });
  startG.append(
    el('circle', { r: 26, class: 'halo' }),
    el('circle', { r: 7, class: 'dot' }),
    el('circle', { r: 3, fill: '#fff' }),
    use('s-castle', 0, -8, 44, 44),
  );
  const startLbl = el('g', { transform: 'translate(14 20)' });
  startLbl.append(el('rect', { x: 0, y: -12, width: 56, height: 22, rx: 11, class: 'badge' }), el('text', { x: 28, y: 4, class: 'lbl-badge' }, [txt(START.label)]));
  startG.append(startLbl);
  gLabels.append(el('text', { x: sx + 14, y: sy + 44, class: 'lbl-town lbl-strong' }, [txt(START.name)]));
  gMarkers.append(startG);

  const markerEls = {};
  for (const loc of LOCATIONS) {
    const [x, y] = routeData[loc.id].end;
    const g = el('g', { class: 'marker marker-dest', transform: `translate(${x} ${y})`, 'data-loc': loc.id, tabindex: '0', role: 'button', 'aria-label': `Check in on ${loc.name}` });
    g.append(
      el('circle', { r: 26, class: 'halo' }),
      el('circle', { r: 23, class: 'disc' }),
      el('circle', { r: 17, class: 'ring' }),
      use(`s-${loc.icon}`, 0, 7, 48, 44),
      el('circle', { r: 5.5, class: 'dot', cy: 9 }),
      el('circle', { r: 2.2, fill: '#fff', cy: 9 }),
      el('circle', { r: 40, class: 'hit' }),
    );
    const [lx, ly] = loc.labelOffset;
    const lbl = el('text', { x: lx, y: ly + 26, class: 'lbl-dest' }, [txt(loc.name)]);
    g.append(lbl);
    const [pxo, pyo] = loc.pinOffset || [0, -50];
    const pin = el('g', { class: 'checkin', transform: `translate(${pxo} ${pyo})` });
    pin.append(el('rect', { x: -34, y: -11, width: 68, height: 22, rx: 11 }), el('text', { x: 0, y: 4 }, [txt('Check in')]));
    g.append(pin);
    g.addEventListener('click', () => onSelect?.(loc.id));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(loc.id); } });
    gMarkers.append(g);
    markerEls[loc.id] = g;
  }

  // ── the car ───────────────────────────────────────────────────────────────
  const car = el('g', { class: 'car' });
  const carBody = el('g', { class: 'car-body' });
  // top-down Volvo EX40, pointing +x (length 44, width 22)
  carBody.innerHTML = `
    <g class="shadow"><rect x="-22" y="-10" width="44" height="22" rx="9" fill="#000" opacity=".22" transform="translate(2 3)"/></g>
    <rect x="-20" y="-13" width="9" height="4" rx="1.5" fill="#15171b"/><rect x="11" y="-13" width="9" height="4" rx="1.5" fill="#15171b"/>
    <rect x="-20" y="9" width="9" height="4" rx="1.5" fill="#15171b"/><rect x="11" y="9" width="9" height="4" rx="1.5" fill="#15171b"/>
    <path d="M-22 -8 q0 -3 3 -3 h38 q3 0 3 3 v16 q0 3 -3 3 h-38 q-3 0 -3 -3z" fill="url(#g-body)" stroke="#000" stroke-width=".8"/>
    <path d="M-16 -8 h32 l2 3 h-36z" fill="#34373d"/>
    <path d="M9 -9 l5 1.5 v15 l-5 1.5z" fill="url(#g-glass)"/>
    <path d="M-15 -9 l-4 1.5 v15 l4 1.5z" fill="url(#g-glass)"/>
    <path d="M-14 -7.5 h22 v15 h-22z" fill="#1b2a44"/>
    <path d="M-14 -7.5 h22 v15 h-22z" fill="url(#g-glass)" opacity=".5"/>
    <line x1="-14" y1="0" x2="8" y2="0" stroke="#0d1424" stroke-width=".8"/>
    <path d="M21.5 -6.5 l1.8 0 v4 h-1.8z M21.5 2.5 l1.8 0 v4 h-1.8z" fill="#fff6d6"/>
    <path d="M-23.5 -7 l1.5 0 v4.5 h-1.5z M-23.5 2.5 l1.5 0 v4.5 h-1.5z" fill="#ff4a3d"/>
    <rect x="19.5" y="-2" width="3" height="4" rx="1" fill="#2a2d33"/>
  `;
  const heads = el('g', { class: 'heads' });
  const makeHead = (who, cx, cy) => {
    const g = el('g', { class: `head head-${who}`, transform: `translate(${cx} ${cy})` });
    const photo = el('g', { class: 'photo', style: 'display:none' });
    photo.append(
      el('circle', { r: 9.6, fill: '#fff' }),
      el('image', { href: '', x: -9, y: -9, width: 18, height: 18, 'clip-path': `url(#c-head-${who})`, preserveAspectRatio: 'xMidYMid slice' }),
    );
    const cartoon = el('g', { class: 'cartoon' });
    if (who === 'her') {
      cartoon.innerHTML = `
        <circle r="9" fill="#ffd9b8" stroke="#1d1d1d" stroke-width=".8"/>
        <path d="M-9 -1 q2 -11 9 -10 q7 -1 9 10 q-4 -6 -9 -5 q-5 -1 -9 5z" fill="#6b3f1f"/>
        <path d="M-3.8 -1.5 l1.3 -2.6 1.3 2.6 -1.3 -.9z M2.5 -1.5 l1.3 -2.6 1.3 2.6 -1.3 -.9z" fill="#1d1d1d"/>
        <path d="M-4 2.5 q4 5 8 0" fill="#c2412d" stroke="#1d1d1d" stroke-width=".7"/>
        <path d="M-2.5 -14 l2.5 -8 2.5 8z" fill="#f28c28" stroke="#1d1d1d" stroke-width=".6"/>
        <circle cx="0" cy="-22" r="1.4" fill="#ffd34d"/>
        <text x="0" y="-15.5" font-size="4" text-anchor="middle" font-weight="800" fill="#fff" font-family="Nunito, sans-serif">30</text>
        <circle cx="-7" cy="3" r="1.6" fill="#ff9aa8" opacity=".8"/><circle cx="7" cy="3" r="1.6" fill="#ff9aa8" opacity=".8"/>`;
    } else {
      cartoon.innerHTML = `
        <circle r="9" fill="#f5cba7" stroke="#1d1d1d" stroke-width=".8"/>
        <path d="M-9 -2 q1 -9 9 -8 q8 -1 9 8 q-2 -4 -9 -4 q-7 0 -9 4z" fill="#3a2a1a"/>
        <rect x="-8" y="-3" width="6.5" height="4.2" rx="1.5" fill="#1d1d1d"/><rect x="1.5" y="-3" width="6.5" height="4.2" rx="1.5" fill="#1d1d1d"/>
        <path d="M-1.5 -1.2 h3" stroke="#1d1d1d" stroke-width=".9"/>
        <path d="M-5 3 q5 7 10 0 z" fill="#fff" stroke="#1d1d1d" stroke-width=".7"/>
        <path d="M-1 5.6 q1.5 3 3 0" fill="#e2566b"/>`;
    }
    g.append(photo, cartoon);
    return g;
  };
  const headMe = makeHead('me', -3, -5.5);
  const headHer = makeHead('her', -3, 5.5);
  heads.append(headMe, headHer);
  car.append(carBody, heads);
  gsap.set(car, { x: sx, y: sy, rotation: -90, transformOrigin: '0 0', scale: 0.9 });
  gCar.append(car);

  // goofy idle bob
  gsap.to(headMe, { y: '-=1.2', rotation: -8, transformOrigin: '50% 50%', duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to(headHer, { y: '+=1.2', rotation: 9, transformOrigin: '50% 50%', duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.3 });

  root.append(svg);

  // ── optional photo heads ──────────────────────────────────────────────────
  const base = import.meta.env.BASE_URL;
  const tryPhoto = (who, file) => {
    const img = new Image();
    img.onload = () => {
      const head = who === 'me' ? headMe : headHer;
      head.querySelector('image').setAttribute('href', img.src);
      head.querySelector('.photo').style.display = '';
      head.querySelector('.cartoon').style.display = 'none';
      if (who === 'her') {
        // keep the party hat on top of the photo
        const hat = el('g');
        hat.innerHTML = `<path d="M-2.5 -9.5 l2.5 -9 2.5 9z" fill="#f28c28" stroke="#1d1d1d" stroke-width=".6"/><circle cx="0" cy="-18.5" r="1.4" fill="#ffd34d"/><text x="0" y="-11.5" font-size="3.6" text-anchor="middle" font-weight="800" fill="#fff" font-family="Nunito, sans-serif">30</text>`;
        head.append(hat);
      }
    };
    img.src = `${base}heads/${file}`;
  };
  tryPhoto('me', 'me.png');
  tryPhoto('her', 'amanda.png');

  // ── API ───────────────────────────────────────────────────────────────────
  let currentLoc = null;
  let travelTl = null;

  function setMarkersState(state, id) {
    for (const [lid, g] of Object.entries(markerEls)) {
      g.classList.toggle('is-dim', state === 'focus' && lid !== id);
      g.classList.toggle('is-active', state === 'focus' && lid === id);
      g.classList.toggle('is-chosen', state === 'chosen' && lid === id);
    }
    svg.classList.toggle('is-travelling', state === 'focus');
  }

  function travelTo(id, { duration } = {}) {
    const r = routeData[id];
    travelTl?.kill();
    currentLoc = id;
    setMarkersState('focus', id);
    const dur = duration ?? gsap.utils.clamp(2.2, 4.2, r.len / 260);
    travelTl = gsap.timeline();
    travelTl
      .to(car, { scale: 1.15, duration: 0.35, ease: 'back.out(2)' }, 0)
      .to(car, {
        duration: dur, ease: 'power1.inOut',
        motionPath: { path: r.motion, align: r.motion, alignOrigin: [0.5, 0.5], autoRotate: true },
      }, 0.1)
      .to(r.ink, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, 0.1)
      .to(car, { scale: 1, duration: 0.4, ease: 'back.out(1.5)' }, '>-0.2');
    return travelTl.then();
  }

  function returnHome({ duration = 1.1 } = {}) {
    if (!currentLoc) return Promise.resolve();
    const r = routeData[currentLoc];
    travelTl?.kill();
    const tl = gsap.timeline();
    tl.to(car, {
      duration, ease: 'power2.inOut',
      motionPath: { path: r.motion, align: r.motion, alignOrigin: [0.5, 0.5], autoRotate: true, start: 1, end: 0 },
    }, 0)
      .to(r.ink, { strokeDashoffset: r.len, duration, ease: 'power2.inOut' }, 0)
      .to(car, { rotation: -90, duration: 0.3 }, '>-0.05');
    currentLoc = null;
    setMarkersState('idle');
    return tl.then();
  }

  function markChosen(id) { setMarkersState('chosen', id); }

  function pointOf(id) { return id === 'stockholm' ? P.stockholm : routeData[id].end; }

  // Returns a blob URL of a static render (no car/interactive bits) for the paper animations
  async function snapshot(fontCss = '') {
    const clone = svg.cloneNode(true);
    clone.querySelector('.l-car')?.remove();
    clone.querySelectorAll('.checkin, .halo, .hit').forEach((n) => n.remove());
    clone.querySelectorAll('.inked path').forEach((n) => n.remove());
    const cs = getComputedStyle(document.documentElement);
    const vars = ['--sea', '--paper', '--land2', '--ink', '--ink-dark', '--accent'];
    const style = document.createElementNS(NS, 'style');
    style.textContent = fontCss + `
      svg{${vars.map((v) => `${v}:${cs.getPropertyValue(v).trim()}`).join(';')}}
      .lbl-town{font:600 11px Caveat, cursive;fill:var(--ink)} .lbl-strong{font-size:13px;font-weight:700}
      .lbl-region{font:700 15px 'Cormorant Garamond', serif;letter-spacing:4px;fill:var(--ink);opacity:.55}
      .lbl-sea{font:italic 600 13px 'Cormorant Garamond', serif;letter-spacing:3px;fill:var(--ink);opacity:.55}
      .lbl-small{font:600 10px Caveat, cursive;fill:var(--ink);opacity:.7}
      .lbl-dest{font:700 17px Caveat, cursive;fill:var(--ink-dark)} .lbl-badge{font:800 11px Nunito, sans-serif;fill:#fff;text-anchor:middle;letter-spacing:1px}
      .badge{fill:var(--accent)} .marker .disc{fill:var(--paper);fill-opacity:.92} .marker .dot{fill:var(--accent);stroke:#fff;stroke-width:1.5} .marker .ring{fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:3 3}
      .l-deco use{color:var(--ink)} .marker use{color:var(--ink)} text{font-family:Caveat,cursive}
    `;
    clone.insertBefore(style, clone.firstChild);
    clone.setAttribute('xmlns', NS);
    clone.setAttribute('width', VIEW.w);
    clone.setAttribute('height', VIEW.h);
    const str = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([str], { type: 'image/svg+xml;charset=utf-8' });
    return URL.createObjectURL(blob);
  }

  return { svg, travelTo, returnHome, markChosen, pointOf, snapshot, markers: markerEls, car, get currentLoc() { return currentLoc; } };
}

export { TITLE };
