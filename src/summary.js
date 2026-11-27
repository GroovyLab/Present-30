import gsap from 'gsap';
import { icon, MAP_SYMBOLS } from './icons.js';
import { UI } from './content.js';
import { forecastFor } from './forecast.js';
import { fmtDate } from './calendar.js';
import { formatDrive } from './sheet.js';

export function createSummary(root, { onBack, onChangeDate, onChangeLocation, onLock }) {
  async function show(loc, date) {
    const f = forecastFor(loc.id, new Date(date.getFullYear(), date.getMonth(), date.getDate(), 21));
    root.innerHTML = `
      <div class="panel-head">
        <button class="btn-icon" id="sum-back" type="button" aria-label="Back">${icon('back')}</button>
        <div class="titles"><p class="eyebrow">Overview</p><h2>Your plan</h2></div>
        <span></span>
      </div>
      <div class="panel-body">
        <div class="sum-card">
          <div class="sum-hero">
            <p class="eyebrow">Destination</p>
            <h3>${loc.name}</h3>
            <p>${loc.tagline}</p>
            <svg class="sum-icon" viewBox="0 0 120 110" aria-hidden="true"><defs>${MAP_SYMBOLS}</defs><use href="#s-${loc.icon}" width="120" height="110" fill="currentColor"/></svg>
            <div class="stamp" id="stamp">Locked<br>in ✦</div>
          </div>
          <div class="sum-rows">
            <div class="sum-row">${icon('calendar')}<div><b>${fmtDate(date)}</b><span>Departure day · ${f.moonName.toLowerCase()}</span></div></div>
            <div class="sum-row">${icon('aurora')}<div><b>${f.chance}% <span class="lvl-chip">${f.level.label}</span></b><span>Northern light outlook that night</span></div></div>
            <div class="sum-row">${icon('car')}<div><b>${formatDrive(loc.drive)} · ${loc.drive.km.toLocaleString('en')} km</b><span>Stockholm → ${loc.stops.join(' → ')} → ${loc.name}</span></div></div>
            <div class="sum-row">${icon('bed')}<div><b>${loc.services[0].title}</b><span>${loc.services[0].text}</span></div></div>
          </div>
        </div>
        <div class="sum-edit">
          <button class="btn btn-text" id="sum-date" type="button">${icon('calendar')}Change date</button>
          <button class="btn btn-text" id="sum-loc" type="button">${icon('pin')}Change destination</button>
        </div>
      </div>
      <div class="panel-foot">
        <button class="btn btn-aurora" id="sum-lock" type="button">${icon('check')}<span>${UI.lockIn}</span></button>
      </div>`;
    root.querySelector('#sum-back').addEventListener('click', () => onBack?.());
    root.querySelector('#sum-date').addEventListener('click', () => onChangeDate?.());
    root.querySelector('#sum-loc').addEventListener('click', () => onChangeLocation?.());
    root.querySelector('#sum-lock').addEventListener('click', async (e) => {
      e.currentTarget.disabled = true;
      navigator.vibrate?.([10, 40, 20]);
      root.querySelector('#stamp').classList.add('is-on');
      await new Promise((r) => setTimeout(r, 750));
      onLock?.();
    });
    root.hidden = false;
    gsap.set(root, { x: '100%', opacity: 1 });
    await gsap.to(root, { x: '0%', duration: 0.65, ease: 'expo.out' }).then();
    gsap.from(root.querySelectorAll('.sum-row, .sum-edit'), { y: 16, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'all' });
  }
  async function hide(dir = 'right') {
    await gsap.to(root, { x: dir === 'right' ? '100%' : '0%', opacity: dir === 'right' ? 1 : 0, duration: 0.5, ease: 'power3.in' }).then();
    root.hidden = true;
  }
  return { show, hide };
}
