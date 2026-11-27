import './styles.css';
import '@fontsource/caveat/600.css';
import '@fontsource/caveat/700.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import caveat700 from '@fontsource/caveat/files/caveat-latin-700-normal.woff2?url';
import caveat600 from '@fontsource/caveat/files/caveat-latin-600-normal.woff2?url';
import cormorant700 from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2?url';
import cormorantI from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2?url';
import nunito800 from '@fontsource/nunito/files/nunito-latin-800-normal.woff2?url';

import gsap from 'gsap';
import { createMap } from './map.js';
import { createGift } from './gift.js';
import { createPaper } from './paper.js';
import { createSheet } from './sheet.js';
import { createCalendar } from './calendar.js';
import { createSummary } from './summary.js';
import { createOutro } from './outro.js';
import { LOCATIONS, TITLE, UI } from './content.js';
import { icon } from './icons.js';

const $ = (s) => document.querySelector(s);
const STORE_KEY = 'present30.v1';
const STAGES = ['gift', 'map', 'detail', 'calendar', 'summary', 'outro'];

// ── State ─────────────────────────────────────────────────────────────────────
const state = load() || { stage: 'gift', locationId: null, date: null };
function load() {
  try { const s = JSON.parse(localStorage.getItem(STORE_KEY)); return s && STAGES.includes(s.stage) ? s : null; } catch { return null; }
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* private mode */ } }
function setStage(stage, patch = {}) { Object.assign(state, patch, { stage }); save(); }
const locById = (id) => LOCATIONS.find((l) => l.id === id);

// ── DOM ───────────────────────────────────────────────────────────────────────
const app = $('#app');
const sceneGift = $('#scene-gift');
const sceneMap = $('#scene-map');
const mapZoom = $('#map-zoom');
const mapViewport = $('#map-viewport');
const paperLayer = $('#paper-layer');
const sheetEl = $('#sheet');
const calEl = $('#panel-calendar');
const sumEl = $('#panel-summary');
const outroEl = $('#scene-outro');
const resetBtn = $('#reset-btn');
const hintEl = $('#map-hint');

$('#map-title').innerHTML = `<div class="ribbon-title"><span class="t1">${TITLE.line1}</span><span class="t2">${TITLE.line2}</span><span class="t3">${TITLE.sub}</span></div>`;
hintEl.innerHTML = `${icon('aurora')}<span class="hint-text">${UI.mapHint}</span>`;
resetBtn.innerHTML = icon('reset');

// ── Fonts for the static map snapshot (so unfold/roll match the live map) ────
let fontCssPromise = null;
function snapshotFontCss() {
  if (fontCssPromise) return fontCssPromise;
  const faces = [
    ['Caveat', 700, 'normal', caveat700], ['Caveat', 600, 'normal', caveat600],
    ['Cormorant Garamond', 700, 'normal', cormorant700], ['Cormorant Garamond', 600, 'italic', cormorantI], ['Nunito', 800, 'normal', nunito800],
  ];
  fontCssPromise = Promise.all(faces.map(async ([fam, w, st, url]) => {
    try {
      const buf = await (await fetch(url)).arrayBuffer();
      let bin = ''; const bytes = new Uint8Array(buf);
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};src:url(data:font/woff2;base64,${btoa(bin)}) format('woff2')}`;
    } catch { return ''; }
  })).then((a) => a.join('\n'));
  return fontCssPromise;
}

// ── Modules ───────────────────────────────────────────────────────────────────
let busy = false; // guards against double taps during transitions
const lock = async (fn) => { if (busy) return; busy = true; try { await fn(); } catch (err) { console.error(err); } finally { busy = false; } };

const map = createMap(mapZoom, { onSelect: (id) => lock(() => openLocation(id)) });
const paper = createPaper(paperLayer, app);
const sheet = createSheet(sheetEl, {
  onBack: () => lock(backToMap),
  onChoose: (id) => lock(() => chooseLocation(id)),
});
const calendar = createCalendar(calEl, {
  onBack: () => lock(async () => { const z = zoomTo(state.locationId); await calendar.hide('right'); await z; setStage('detail'); await sheet.show(locById(state.locationId)); }),
  onConfirm: (date) => lock(() => confirmDate(date)),
});
const summary = createSummary(sumEl, {
  onBack: () => lock(async () => { await summary.hide('right'); await calendar.show(locById(state.locationId), state.date); setStage('calendar'); }),
  onChangeDate: () => lock(async () => { await summary.hide('right'); await calendar.show(locById(state.locationId), state.date); setStage('calendar'); }),
  onChangeLocation: () => lock(async () => { await summary.hide('right'); await backToMap(); }),
  onLock: () => lock(lockIn),
});
const outro = createOutro(outroEl, { onReplay: () => lock(replayMap) });

// ── Camera ────────────────────────────────────────────────────────────────────
// Where the map content sits inside the viewport at identity transform (meet).
function baseRect() {
  const r = mapViewport.getBoundingClientRect();
  const vb = map.svg.viewBox.baseVal;
  const s = Math.min(r.width / vb.width, r.height / vb.height);
  const w = vb.width * s, h = vb.height * s;
  return { x: (r.width - w) / 2, y: (r.height - h) / 2, w, h, s, vw: r.width, vh: r.height };
}
// Transform that puts map point (px,py) at viewport fraction (fx,fy) with the given zoom.
function cameraFor([px, py], scale, fx, fy, dy = 0) {
  const c = baseRect();
  const sx = c.x + px * c.s, sy = c.y + py * c.s;
  return { x: c.vw * fx - scale * sx, y: c.vh * fy + dy - scale * sy, scale };
}
// Default framing: Stockholm and the three destinations, with the rest of Sweden around them.
const HOME = { center: [292, 768], scale: 1.5 };
function zoomTo(id, { scale = 2.6, focusY = 0.12 } = {}) {
  return gsap.to(mapZoom, { ...cameraFor(map.pointOf(id), scale, 0.5, focusY), duration: 1.3, ease: 'power3.inOut' }).then();
}
function zoomHome({ duration = 1.2, immediate = false } = {}) {
  const t = cameraFor(HOME.center, HOME.scale, 0.5, 0.5, 14);
  if (immediate) { gsap.set(mapZoom, t); return Promise.resolve(); }
  return gsap.to(mapZoom, { ...t, duration, ease: 'power3.inOut' }).then();
}
function zoomOut() { return gsap.to(mapZoom, { x: 0, y: 0, scale: 1, duration: 1.1, ease: 'power3.inOut' }).then(); }

function setHint(text, show = true) {
  if (text) hintEl.querySelector('.hint-text').textContent = text;
  gsap.to(hintEl, { autoAlpha: show ? 1 : 0, y: show ? 0 : 10, duration: 0.4 });
}

// ── Flow ──────────────────────────────────────────────────────────────────────
let gift = null;
async function showGift() {
  sceneGift.hidden = false;
  sceneMap.hidden = true;
  resetBtn.classList.remove('on-light');
  gift = createGift(sceneGift, { onOpen: (rect) => lock(() => unfoldMap(rect)) });
}

async function unfoldMap(fromRect) {
  // the map scene is rendered underneath but kept invisible until the paper has unfolded
  sceneMap.hidden = false;
  gsap.set(sceneMap, { opacity: 0 });
  gsap.set(mapZoom, { x: 0, y: 0, scale: 1 });
  gsap.set([$('#map-title'), hintEl], { autoAlpha: 0 });
  await new Promise((r) => requestAnimationFrame(r));
  const url = await map.snapshot(await snapshotFontCss());
  const sheet3d = await paper.unfold({ svg: map.svg, imageUrl: url, fromRect });
  gsap.set(sceneMap, { opacity: 1 });
  await gift.fadeOut();
  sceneGift.hidden = true;
  await sheet3d.dispose();
  URL.revokeObjectURL(url);
  resetBtn.classList.add('on-light');
  gsap.fromTo($('#map-title'), { autoAlpha: 0, y: -20, rotate: -6 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.8, ease: 'back.out(2)' });
  gsap.fromTo(map.car, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2.5)', transformOrigin: '50% 50%' });
  await zoomHome({ duration: 1.8 });
  setHint(UI.mapHint, true);
  setStage('map');
}

async function openLocation(id) {
  const loc = locById(id);
  setHint(`Driving to ${loc.name}…`, true);
  // car drives up the country, camera follows the last stretch, sheet opens
  const trip = map.travelTo(id);
  await new Promise((r) => setTimeout(r, 900));
  const cam = zoomTo(id);
  gsap.to($('#map-title'), { autoAlpha: 0, y: -20, duration: 0.5 });
  await Promise.all([trip, cam]);
  setHint('', false);
  setStage('detail', { locationId: id });
  await sheet.show(loc);
}

async function backToMap() {
  await sheet.hide();
  const home = map.returnHome();
  gsap.to($('#map-title'), { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.4 });
  await zoomHome();
  await home;
  setHint(UI.mapHint, true);
  setStage('map', { locationId: null, date: null });
}

async function chooseLocation(id) {
  map.markChosen(id);
  await sheet.hide();
  zoomHome();
  setStage('calendar', { locationId: id });
  await calendar.show(locById(id), state.date);
}

async function confirmDate(date) {
  setStage('summary', { date: date.toISOString() });
  await calendar.hide('left');
  await summary.show(locById(state.locationId), new Date(state.date));
}

async function lockIn() {
  const loc = locById(state.locationId);
  setStage('outro');
  // reveal the full map again, then roll it up
  const zoom = zoomOut();
  await summary.hide('left');
  await zoom;
  gsap.to([$('#map-title'), hintEl], { autoAlpha: 0, duration: 0.3 });
  gsap.to(map.car, { scale: 0, duration: 0.3 });
  const url = await map.snapshot(await snapshotFontCss());
  // hide the live svg under the paper copy
  gsap.set(map.svg, { opacity: 0 });
  gsap.to(sceneMap, { backgroundColor: '#070b1a', duration: 1.8, ease: 'power2.inOut' });
  await paper.rollUp({ svg: map.svg, imageUrl: url });
  URL.revokeObjectURL(url);
  sceneMap.hidden = true;
  resetBtn.classList.remove('on-light');
  await outro.play({ loc, date: new Date(state.date) });
}

async function replayMap() {
  // From the outro: show the map with the chosen destination highlighted (read-only)
  await outro.hide();
  sceneMap.hidden = false;
  gsap.set(sceneMap, { opacity: 1, backgroundColor: '' });
  gsap.set(map.svg, { opacity: 1 });
  zoomHome({ immediate: true });
  map.markChosen(state.locationId);
  map.svg.classList.add('map-is-locked');
  gsap.set(map.car, { scale: 1 });
  gsap.to($('#map-title'), { autoAlpha: 1, duration: 0.5 });
  resetBtn.classList.add('on-light');
  setHint(`${locById(state.locationId).name} is locked in ✦`, true);
}

// ── Resume after a refresh ────────────────────────────────────────────────────
async function resume() {
  if (state.stage === 'gift' || !STAGES.includes(state.stage)) return showGift();
  sceneGift.hidden = true;
  sceneMap.hidden = false;
  resetBtn.classList.add('on-light');
  gsap.set(sceneMap, { opacity: 1 });
  zoomHome({ immediate: true });
  const loc = locById(state.locationId);
  if (!loc) { setStage('map', { locationId: null, date: null }); setHint(UI.mapHint, true); return; }
  if (state.stage === 'detail') {
    gsap.set($('#map-title'), { autoAlpha: 0 });
    await map.travelTo(state.locationId, { duration: 0.01 });
    await zoomTo(state.locationId);
    setHint('', false);
    await sheet.show(loc);
    return;
  }
  map.markChosen(state.locationId);
  setHint('', false);
  if (state.stage === 'calendar') return calendar.show(loc, state.date);
  if (state.stage === 'summary' && state.date) return summary.show(loc, new Date(state.date));
  if (state.stage === 'outro' && state.date) {
    sceneMap.hidden = true;
    resetBtn.classList.remove('on-light');
    return outro.play({ loc, date: new Date(state.date) });
  }
  setStage('map', { locationId: null, date: null });
  setHint(UI.mapHint, true);
}

// ── Reset ─────────────────────────────────────────────────────────────────────
const confirm = $('#confirm');
$('#confirm-title').textContent = UI.resetTitle;
$('#confirm-text').textContent = UI.resetText;
$('#confirm-no').textContent = UI.resetNo;
$('#confirm-yes').textContent = UI.resetYes;
resetBtn.addEventListener('click', () => { confirm.hidden = false; $('#confirm-no').focus(); });
$('#confirm-no').addEventListener('click', () => (confirm.hidden = true));
confirm.addEventListener('click', (e) => { if (e.target === confirm) confirm.hidden = true; });
$('#confirm-yes').addEventListener('click', () => {
  try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
  gsap.to(app, { opacity: 0, duration: 0.35, onComplete: () => location.reload() });
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !confirm.hidden) confirm.hidden = true; });

// Keep the zoom math correct if the phone rotates while zoomed in
let resizeT = 0;
window.addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    if (busy) return;
    if (state.stage === 'detail' && state.locationId) zoomTo(state.locationId);
    else if (state.stage === 'map' || state.stage === 'calendar' || state.stage === 'summary') zoomHome({ immediate: true });
  }, 150);
});

resume();
