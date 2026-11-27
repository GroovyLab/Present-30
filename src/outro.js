import gsap from 'gsap';
import { OUTRO, PEOPLE } from './content.js';
import { icon } from './icons.js';
import { fmtShort } from './calendar.js';

// ── Aurora sky on canvas ─────────────────────────────────────────────────────
function startSky(canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, raf = 0, t = 0, running = true;
  const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random() * 0.75, r: Math.random() * 1.3 + 0.3, p: Math.random() * Math.PI * 2, s: 0.5 + Math.random() }));
  const flakes = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.6, v: 0.15 + Math.random() * 0.35, d: Math.random() * Math.PI * 2 }));
  const bands = [
    { y: 0.30, amp: 0.06, f: 1.6, speed: 0.25, hue: [84, 240, 176], height: 0.22, phase: 0 },
    { y: 0.40, amp: 0.05, f: 2.3, speed: -0.18, hue: [42, 213, 255], height: 0.18, phase: 2 },
    { y: 0.22, amp: 0.04, f: 1.1, speed: 0.12, hue: [176, 124, 255], height: 0.16, phase: 4 },
  ];
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function frame(now) {
    if (!running) return;
    t = now / 1000;
    // sky gradient
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#05081a'); g.addColorStop(0.6, '#0b1430'); g.addColorStop(1, '#101a3a');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // stars
    for (const s of stars) {
      const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.s * 1.5 + s.p));
      ctx.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 7); ctx.fill();
    }
    // aurora bands
    ctx.globalCompositeOperation = 'lighter';
    const step = Math.max(4, Math.round(w / 90));
    for (const b of bands) {
      const [r, gg, bl] = b.hue;
      for (let x = 0; x <= w + step; x += step) {
        const u = x / w;
        const wave = Math.sin(u * b.f * Math.PI * 2 + t * b.speed + b.phase) * b.amp + Math.sin(u * 7.3 + t * 0.7 + b.phase) * 0.012;
        const shimmer = 0.55 + 0.45 * Math.sin(u * 23 + t * 2.2 + b.phase) * Math.sin(u * 5 - t * 0.9);
        const top = (b.y + wave) * h;
        const len = b.height * h * (0.8 + 0.3 * shimmer);
        const lg = ctx.createLinearGradient(0, top, 0, top + len);
        const alpha = (reduce ? 0.35 : 0.5) * (0.6 + 0.4 * shimmer);
        lg.addColorStop(0, `rgba(${r},${gg},${bl},0)`);
        lg.addColorStop(0.25, `rgba(${r},${gg},${bl},${alpha.toFixed(3)})`);
        lg.addColorStop(1, `rgba(${r},${gg},${bl},0)`);
        ctx.fillStyle = lg;
        ctx.fillRect(x - step, top, step * 2, len);
      }
    }
    // snow
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (const f of flakes) {
      f.y += f.v * 0.0025; f.x += Math.sin(t + f.d) * 0.0004;
      if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
      ctx.beginPath(); ctx.arc(f.x * w, f.y * h, f.r, 0, 7); ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => { running = false; cancelAnimationFrame(raf); ro.disconnect(); };
}

// Side-view EX40 with the two heads sticking out of the windows
const CAR_SVG = `
<svg viewBox="0 0 180 90" aria-hidden="true">
  <defs>
    <linearGradient id="o-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e36"/><stop offset=".55" stop-color="#0c0e12"/><stop offset="1" stop-color="#1b1e24"/></linearGradient>
    <linearGradient id="o-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa3d6"/><stop offset="1" stop-color="#2b4a78"/></linearGradient>
    <radialGradient id="o-beam" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".85"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
    <clipPath id="o-head-me"><circle r="11"/></clipPath><clipPath id="o-head-her"><circle r="11"/></clipPath>
  </defs>
  <g class="beam"><path d="M160 46 L 260 30 L 260 70 Z" fill="url(#o-beam)" opacity=".8"/></g>
  <g class="wheels">
    <circle cx="48" cy="70" r="13" fill="#0a0b0e"/><circle cx="48" cy="70" r="7" fill="#3a3f49"/><circle cx="48" cy="70" r="2.5" fill="#0a0b0e"/>
    <circle cx="134" cy="70" r="13" fill="#0a0b0e"/><circle cx="134" cy="70" r="7" fill="#3a3f49"/><circle cx="134" cy="70" r="2.5" fill="#0a0b0e"/>
  </g>
  <path d="M14 66 q-6 -2 -4 -12 l6 -14 q2 -5 8 -6 l24 -3 l18 -14 q4 -3 10 -3 h38 q7 0 12 5 l18 14 l14 3 q7 2 8 9 l2 12 q1 8 -7 9 H14z" fill="url(#o-body)" stroke="#000" stroke-width="1.2"/>
  <path d="M66 31 l16 -12 q3 -2 7 -2 h14 v16 H66z" fill="url(#o-glass)"/>
  <path d="M110 17 h22 q5 0 9 4 l12 12 H110z" fill="url(#o-glass)"/>
  <path d="M70 33 h80" stroke="#0a0b0e" stroke-width="1.5"/>
  <rect x="98" y="34" width="4" height="12" rx="1" fill="#0a0b0e"/>
  <path d="M158 46 h8 v6 h-8z" fill="#fff6d6"/><path d="M14 44 h6 v8 h-6z" fill="#ff4a3d"/>
  <path d="M34 60 h112" stroke="#2f343c" stroke-width="2"/>
  <text x="90" y="58" font-size="6" fill="#9aa3b2" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" letter-spacing="1">EX40</text>
  <g class="head head-me" transform="translate(86 18)">
    <g class="photo" style="display:none"><circle r="11.5" fill="#fff"/><image href="" x="-11" y="-11" width="22" height="22" clip-path="url(#o-head-me)" preserveAspectRatio="xMidYMid slice"/></g>
    <g class="cartoon">
      <circle r="11" fill="#f5cba7" stroke="#1d1d1d" stroke-width="1"/>
      <path d="M-11 -2 q1 -11 11 -10 q10 -1 11 10 q-3 -5 -11 -5 q-8 0 -11 5z" fill="#3a2a1a"/>
      <rect x="-9.5" y="-3.5" width="8" height="5" rx="2" fill="#1d1d1d"/><rect x="1.5" y="-3.5" width="8" height="5" rx="2" fill="#1d1d1d"/><path d="M-1.5 -1.5 h3" stroke="#1d1d1d" stroke-width="1"/>
      <path d="M-6 4 q6 8 12 0z" fill="#fff" stroke="#1d1d1d" stroke-width=".8"/><path d="M-1 7 q2 3 4 0" fill="#e2566b"/>
    </g>
    <g class="scarf"><path d="M-10 9 q10 6 20 0 l3 10 q-13 4 -26 0z" fill="#1d4b8f"/><path d="M8 12 l6 16 l-5 2 l-5 -16z" fill="#1d4b8f"/></g>
  </g>
  <g class="head head-her" transform="translate(126 16)">
    <g class="photo" style="display:none"><circle r="11.5" fill="#fff"/><image href="" x="-11" y="-11" width="22" height="22" clip-path="url(#o-head-her)" preserveAspectRatio="xMidYMid slice"/></g>
    <g class="cartoon">
      <circle r="11" fill="#ffd9b8" stroke="#1d1d1d" stroke-width="1"/>
      <path d="M-11 -1 q2 -13 11 -12 q9 -1 11 12 q-5 -7 -11 -6 q-6 -1 -11 6z" fill="#6b3f1f"/>
      <path d="M-4.5 -2 l1.6 -3.2 1.6 3.2 -1.6 -1.1z M3 -2 l1.6 -3.2 1.6 3.2 -1.6 -1.1z" fill="#1d1d1d"/>
      <path d="M-5 3 q5 7 10 0" fill="#c2412d" stroke="#1d1d1d" stroke-width=".8"/>
      <circle cx="-8" cy="3" r="2" fill="#ff9aa8" opacity=".8"/><circle cx="8" cy="3" r="2" fill="#ff9aa8" opacity=".8"/>
    </g>
    <g class="hat"><path d="M-3 -17 l3 -11 3 11z" fill="#f28c28" stroke="#1d1d1d" stroke-width=".8"/><circle cx="0" cy="-28" r="1.8" fill="#ffd34d"/><text x="0" y="-19" font-size="4.6" text-anchor="middle" font-weight="800" fill="#fff" font-family="Nunito, sans-serif">30</text></g>
    <g class="wave"><path d="M14 -2 q6 -8 4 -14" stroke="#ffd9b8" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="18" cy="-17" r="3.5" fill="#ffd9b8"/></g>
  </g>
</svg>`;

export function createOutro(root, { onReplay }) {
  const canvas = root.querySelector('#sky');
  const carHost = root.querySelector('#outro-car');
  const textHost = root.querySelector('#outro-text');
  let stopSky = null;

  function applyPhotos() {
    const base = import.meta.env.BASE_URL;
    for (const [who, file] of [['me', 'me.png'], ['her', 'amanda.png']]) {
      const img = new Image();
      img.onload = () => {
        const head = carHost.querySelector(`.head-${who}`);
        if (!head) return;
        head.querySelector('image').setAttribute('href', img.src);
        head.querySelector('.photo').style.display = '';
        head.querySelector('.cartoon').style.display = 'none';
      };
      img.src = `${base}heads/${file}`;
    }
  }

  async function play({ loc, date }) {
    root.hidden = false;
    carHost.innerHTML = CAR_SVG;
    applyPhotos();
    textHost.innerHTML = `
      <div class="chip">${icon('pin')}<span>${loc.name}</span><span>·</span>${icon('calendar')}<span>${fmtShort(date)}</span></div>
      <h1>${OUTRO.heading}</h1>
      ${OUTRO.lines.map((l) => `<p>${l}</p>`).join('')}
      <p class="closing">${OUTRO.closing}</p>
      <p class="sig">${PEOPLE.signature}</p>`;
    let replay = root.querySelector('#outro-replay');
    if (!replay) {
      replay = document.createElement('button');
      replay.id = 'outro-replay'; replay.type = 'button'; replay.className = 'btn btn-ghost outro-replay';
      replay.innerHTML = `${icon('reset')}<span>See the map again</span>`;
      replay.addEventListener('click', () => onReplay?.());
      root.append(replay);
    }
    gsap.set(replay, { opacity: 0 });
    stopSky?.();
    stopSky = startSky(canvas);

    const car = carHost.querySelector('svg');
    const heads = carHost.querySelectorAll('.head');
    const wave = carHost.querySelector('.wave');
    gsap.set(carHost, { xPercent: -50, x: -window.innerWidth * 0.8, scale: 0.9 });
    gsap.set(root, { opacity: 0 });
    const tl = gsap.timeline();
    tl.to(root, { opacity: 1, duration: 1.0, ease: 'power1.inOut' })
      // car drives in, bouncing on the snow
      .to(carHost, { x: 0, scale: 1, duration: 2.4, ease: 'power3.out' }, 0.4)
      .to(car, { y: -2, duration: 0.18, yoyo: true, repeat: 13, ease: 'sine.inOut' }, 0.4)
      .to(carHost.querySelectorAll('.wheels circle'), { rotation: 720, transformOrigin: '50% 50%', duration: 2.6, ease: 'power3.out' }, 0.4)
      .fromTo(heads, { y: 4 }, { y: 0, duration: 0.4, ease: 'back.out(3)' }, 2.5)
      .fromTo(wave, { rotation: 0 }, { rotation: -25, transformOrigin: '0% 100%', duration: 0.35, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 2.7)
      // words
      .to(textHost.querySelector('.chip'), { opacity: 1, duration: 0.6 }, 2.4)
      .to(textHost.querySelector('h1'), { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out', startAt: { y: 16 } }, 2.9)
      .to(textHost.querySelectorAll('p:not(.closing):not(.sig)'), { opacity: 1, y: 0, duration: 0.8, stagger: 1.1, ease: 'power2.out', startAt: { y: 10 } }, 3.7)
      .to(textHost.querySelector('.closing'), { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(2)', startAt: { scale: 0.9 } }, '>-0.2')
      .to(textHost.querySelector('.sig'), { opacity: 1, duration: 0.8 }, '>-0.3')
      .to(replay, { opacity: 1, duration: 0.6 }, '>+0.4');
    // idle head bob forever
    gsap.to(heads[0], { rotation: -6, transformOrigin: '50% 80%', duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(heads[1], { rotation: 7, y: -2, transformOrigin: '50% 80%', duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.4 });
    await tl.then();
  }

  async function hide() {
    await gsap.to(root, { opacity: 0, duration: 0.6 }).then();
    root.hidden = true;
    stopSky?.();
    stopSky = null;
    carHost.innerHTML = '';
    textHost.innerHTML = '';
  }

  return { play, hide };
}
