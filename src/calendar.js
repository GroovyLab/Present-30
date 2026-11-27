import gsap from 'gsap';
import { icon } from './icons.js';
import { CALENDAR, UI } from './content.js';
import { monthForecast, LEVELS } from './forecast.js';

const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function fmtDate(d) {
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
export function fmtShort(d) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Moon icon showing the illuminated fraction
function moonSvg(phase) {
  // phase 0..1; draw terminator as ellipse
  const illum = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  const waxing = phase < 0.5;
  const r = 15, k = Math.abs(1 - 2 * illum); // 1 → half shadow edge is full circle, 0 → straight line
  const cx = 17, cy = 17;
  // right half lit when waxing (northern hemisphere)
  const litSide = waxing ? 1 : -1;
  const d = illum > 0.5
    ? `M${cx} ${cy - r} A${r} ${r} 0 0 ${litSide > 0 ? 1 : 0} ${cx} ${cy + r} A${r * k} ${r} 0 0 ${litSide > 0 ? 1 : 0} ${cx} ${cy - r}Z`
    : `M${cx} ${cy - r} A${r} ${r} 0 0 ${litSide > 0 ? 1 : 0} ${cx} ${cy + r} A${r * k} ${r} 0 0 ${litSide > 0 ? 0 : 1} ${cx} ${cy - r}Z`;
  return `<svg class="moon" viewBox="0 0 34 34" aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a3358"/><path d="${d}" fill="#f6f1d8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.25)"/></svg>`;
}

export function createCalendar(root, { onBack, onConfirm }) {
  let selected = null;
  let days = [];
  let loc = null;

  function render(location) {
    loc = location;
    const { year, month } = CALENDAR;
    days = monthForecast(loc.id, year, month);
    const first = new Date(year, month, 1);
    const lead = (first.getDay() + 6) % 7; // Monday first
    root.innerHTML = `
      <div class="panel-head">
        <button class="btn-icon" id="cal-back" type="button" aria-label="Back">${icon('back')}</button>
        <div class="titles"><p class="eyebrow">${loc.name}</p><h2>${UI.pickDate}</h2></div>
        <span></span>
      </div>
      <div class="panel-body">
        <div class="cal-layout">
          <div class="cal">
            <div class="cal-month"><b>${MONTHS[month]} ${year}</b><span>Aurora season</span></div>
            <div class="cal-grid" role="grid" aria-label="${MONTHS[month]} ${year}">
              ${DOW.map((d) => `<div class="cal-dow" role="columnheader">${d}</div>`).join('')}
              ${Array.from({ length: lead }, () => '<div class="cal-day empty" aria-hidden="true"></div>').join('')}
              ${days.map((d) => {
                const dow = (d.date.getDay() + 6) % 7;
                return `<button class="cal-day lvl-${d.level.key}${dow >= 5 ? ' is-weekend' : ''}" type="button" role="gridcell" data-day="${d.day}" aria-label="${fmtDate(d.date)}, aurora outlook ${d.level.label}, ${d.chance} percent"><span class="d">${d.day}</span><span class="f"></span></button>`;
              }).join('')}
            </div>
            <div class="cal-legend">${LEVELS.map((l) => `<span><i style="background:${{ low: '#c9d1de', fair: '#8fd9c6', good: '#3ee3a7', great: '#19d99a' }[l.key]}"></i>${l.label}</span>`).join('')}</div>
          </div>
          <aside class="fc is-empty" id="fc" aria-live="polite">
            <div class="fc-title">Northern light forecast</div>
            <div class="date" id="fc-date">Pick a night</div>
            <div class="gauge"><div class="fill" id="fc-fill"></div></div>
            <div class="pct" id="fc-pct">–</div>
            <div class="lvl" id="fc-lvl">&nbsp;</div>
            <div id="fc-moon">${moonSvg(0.5)}</div>
            <div class="kv" id="fc-moon-name">Moon</div>
            <div class="kv"><b id="fc-kp">Kp –</b>geomagnetic</div>
            <div class="kv"><b id="fc-cloud">– %</b>clear-sky odds</div>
            <div class="kv"><b id="fc-dark">${days[0]?.darkHours ?? 18} h</b>of darkness</div>
          </aside>
          <p class="fc-note">${icon('aurora')} At 61–63° N the aurora needs an active night (Kp 4 or more), so the outlook weighs solar activity heavily and adds moon phase, hours of darkness and local January cloud statistics. Real space-weather forecasts only reach ~3 days ahead: use this to pick a dark week, then check SMHI or NOAA before you go.</p>
        </div>
      </div>
      <div class="panel-foot">
        <button class="btn btn-primary" id="cal-confirm" type="button" disabled>${icon('check')}<span>${UI.confirmDate}</span></button>
      </div>`;

    root.querySelector('#cal-back').addEventListener('click', () => onBack?.());
    root.querySelector('#cal-confirm').addEventListener('click', () => { if (selected) { navigator.vibrate?.(10); onConfirm?.(selected.date); } });
    root.querySelectorAll('.cal-day[data-day]').forEach((b) => b.addEventListener('click', () => select(+b.dataset.day, b)));
  }

  function select(dayNum, btn) {
    const d = days.find((x) => x.day === dayNum);
    if (!d) return;
    selected = d;
    root.querySelectorAll('.cal-day.is-selected').forEach((b) => b.classList.remove('is-selected'));
    (btn || root.querySelector(`.cal-day[data-day="${dayNum}"]`))?.classList.add('is-selected');
    navigator.vibrate?.(6);
    const fc = root.querySelector('#fc');
    fc.classList.remove('is-empty');
    root.querySelector('#fc-date').textContent = d.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    root.querySelector('#fc-fill').style.height = d.chance + '%';
    root.querySelector('#fc-lvl').textContent = d.level.label;
    root.querySelector('#fc-moon').innerHTML = moonSvg(d.moonPhase);
    root.querySelector('#fc-moon-name').textContent = d.moonName;
    root.querySelector('#fc-kp').textContent = `Kp ${d.kp.toFixed(1)}`;
    root.querySelector('#fc-cloud').textContent = `${d.cloud} %`;
    root.querySelector('#fc-dark').textContent = `${d.darkHours} h`;
    const pct = root.querySelector('#fc-pct');
    const counter = { v: parseInt(pct.textContent) || 0 };
    gsap.to(counter, { v: d.chance, duration: 0.6, ease: 'power2.out', onUpdate: () => (pct.textContent = Math.round(counter.v) + '%') });
    gsap.fromTo(fc, { scale: 0.98 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
    root.querySelector('#cal-confirm').disabled = false;
  }

  async function show(location, preselect) {
    render(location);
    selected = null;
    root.hidden = false;
    gsap.set(root, { x: '100%' });
    await gsap.to(root, { x: '0%', duration: 0.65, ease: 'expo.out' }).then();
    gsap.from(root.querySelectorAll('.cal-day[data-day]'), { opacity: 0, scale: 0.7, duration: 0.35, stagger: { each: 0.012, from: 'start' }, ease: 'back.out(2)', clearProps: 'all' });
    if (preselect) select(new Date(preselect).getDate());
  }
  async function hide(dir = 'right') {
    await gsap.to(root, { x: dir === 'right' ? '100%' : '-30%', opacity: dir === 'right' ? 1 : 0, duration: 0.45, ease: 'power3.in' }).then();
    root.hidden = true;
    gsap.set(root, { opacity: 1 });
  }
  return { show, hide, get selected() { return selected; } };
}
