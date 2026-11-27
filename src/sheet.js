import gsap from 'gsap';
import { icon } from './icons.js';
import { UI } from './content.js';

const stars = (n) => `<span class="stars" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map((i) => icon('star', 'ico' + (i <= n ? '' : ' off'))).join('')}</span>`;

export function formatDrive(d) {
  const h = d.hours, m = d.minutes;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
}

export function createSheet(root, { onBack, onChoose }) {
  let open = false;

  function render(loc) {
    root.innerHTML = `
      <div class="sheet-grip" aria-hidden="true"></div>
      <div class="sheet-head">
        <p class="eyebrow">${loc.region}</p>
        <h2>${loc.name}</h2>
        <p class="tagline">${loc.tagline}</p>
      </div>
      <div class="sheet-body" id="sheet-body">
        <div class="stat-row">
          <div class="stat">${icon('car')}<div><b>${formatDrive(loc.drive)}</b><span>drive from Stockholm</span></div></div>
          <div class="stat">${icon('pin')}<div><b>${loc.drive.km.toLocaleString('en')} km</b><span>${loc.drive.via}</span></div></div>
        </div>
        <div class="route-strip"><span class="pill">Stockholm</span>${loc.stops.map((s) => `<i></i><span>${s}</span>`).join('')}<i></i><span class="pill end">${loc.name}</span></div>

        <h3>Why here</h3>
        <p class="lead quote">${loc.famousFor}</p>

        <h3>Their focus</h3>
        <p class="lead">${loc.focus}</p>

        <h3>Services &amp; experiences</h3>
        <div class="services">
          ${loc.services.map((s) => `<div class="service">${icon(s.icon)}<div><b>${s.title}</b><span>${s.text}</span></div></div>`).join('')}
        </div>
        <p class="meta-line">${icon('pin')}<span>${loc.region} · ${loc.coords}</span></p>
        <p class="meta-line">${icon('calendar')}<span>${loc.season}</span></p>
        <p class="meta-line">${icon('moon')}<span>${loc.daylight}</span></p>

        <h3>What visitors say</h3>
        <div class="reviews">
          ${loc.reviews.map((r) => `<div class="review">${stars(r.stars)}<q>${r.text}</q><small>${r.name} · ${r.source}</small></div>`).join('')}
        </div>
        <div class="links">${loc.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${icon('external')}${l.label}</a>`).join('')}</div>
        <p class="disclaimer">Prices and services summarised from the official websites and public reviews in Nov 2026. Check the official site before booking.</p>
      </div>
      <div class="sheet-foot">
        <button class="btn btn-ghost" id="sheet-back" type="button">${icon('back')}<span>Back</span></button>
        <button class="btn btn-primary" id="sheet-choose" type="button">${icon('check')}<span>${UI.choose}</span></button>
      </div>`;
    root.querySelector('#sheet-back').addEventListener('click', () => onBack?.());
    root.querySelector('#sheet-choose').addEventListener('click', () => { navigator.vibrate?.(10); onChoose?.(loc.id); });
    root.querySelector('#sheet-body').scrollTop = 0;
  }

  async function show(loc) {
    render(loc);
    root.hidden = false;
    open = true;
    gsap.set(root, { y: '105%' });
    await gsap.to(root, { y: '0%', duration: 0.7, ease: 'expo.out' }).then();
    // stagger the content in
    gsap.from(root.querySelectorAll('.stat, .route-strip, .sheet h3, .lead, .service, .review'), { y: 14, opacity: 0, duration: 0.45, stagger: 0.03, ease: 'power2.out', clearProps: 'all' });
    root.querySelector('#sheet-choose')?.focus({ preventScroll: true });
  }

  async function hide() {
    if (!open) return;
    open = false;
    await gsap.to(root, { y: '105%', duration: 0.5, ease: 'power3.in' }).then();
    root.hidden = true;
  }

  return { show, hide, get isOpen() { return open; } };
}
