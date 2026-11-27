import gsap from 'gsap';
import { PEOPLE, UI } from './content.js';

// Builds the wrapped-present scene. Resolves `onOpen` when the box has been
// opened and the folded map is ready to rise out of it.
export function createGift(root, { onOpen }) {
  root.innerHTML = `
    <div class="gift-aurora"></div>
    <div class="gift-stars" aria-hidden="true"></div>
    <div class="gift-wrap">
      <p class="gift-kicker">A present for</p>
      <h1 class="gift-name">${PEOPLE.her}</h1>
      <button class="gift" id="gift" type="button" aria-label="Open your present">
        <div class="gift-glow"></div>
        <div class="gift-box">
          <div class="gift-body"></div>
          <div class="ribbon-v"></div>
          <div class="ribbon-h"></div>
          <div class="gift-lid"><div class="ribbon-lid"></div></div>
          <svg class="gift-bow" viewBox="0 0 200 120" aria-hidden="true">
            <defs>
              <linearGradient id="g-rib" x1="0" x2="1"><stop offset="0" stop-color="#d8761a"/><stop offset=".5" stop-color="#ffb15c"/><stop offset="1" stop-color="#d8761a"/></linearGradient>
            </defs>
            <g class="bow-loop bow-l"><path d="M100 90 C 30 20, 10 60, 40 88 C 60 104, 90 100, 100 90Z" fill="url(#g-rib)" stroke="#9c4f0b" stroke-width="2"/></g>
            <g class="bow-loop bow-r"><path d="M100 90 C 170 20, 190 60, 160 88 C 140 104, 110 100, 100 90Z" fill="url(#g-rib)" stroke="#9c4f0b" stroke-width="2"/></g>
            <g class="bow-tail bow-tl"><path d="M100 92 L 70 120 L 84 120 L 102 100Z" fill="#d8761a" stroke="#9c4f0b" stroke-width="2"/></g>
            <g class="bow-tail bow-tr"><path d="M100 92 L 130 120 L 116 120 L 98 100Z" fill="#d8761a" stroke="#9c4f0b" stroke-width="2"/></g>
            <g class="bow-knot"><ellipse cx="100" cy="90" rx="14" ry="11" fill="#ffb15c" stroke="#9c4f0b" stroke-width="2"/></g>
          </svg>
          <div class="gift-tag">30 ✦</div>
        </div>
      </button>
      <p class="gift-hint">${UI.giftHint}</p>
    </div>`;

  // stars
  const stars = root.querySelector('.gift-stars');
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
    s.style.animationDuration = (2 + Math.random() * 3).toFixed(2) + 's';
    s.style.width = s.style.height = (1 + Math.random() * 2).toFixed(1) + 'px';
    frag.append(s);
  }
  stars.append(frag);

  const gift = root.querySelector('#gift');
  let opened = false;

  gift.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    gift.classList.add('is-opening');
    navigator.vibrate?.(12);
    const q = (s) => root.querySelector(s);
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    // 1. the knot loosens, loops pull through, tails slide away
    tl.to(gift, { scale: 1.04, duration: 0.25, ease: 'back.out(3)' }, 0)
      .to('.bow-knot', { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.35 }, 0.1)
      .to('.bow-l', { scaleX: 0.05, x: 20, transformOrigin: '100% 80%', duration: 0.55, ease: 'power3.in' }, 0.12)
      .to('.bow-r', { scaleX: 0.05, x: -20, transformOrigin: '0% 80%', duration: 0.55, ease: 'power3.in' }, 0.12)
      .to('.bow-tl', { y: 30, x: -12, rotation: -20, opacity: 0, transformOrigin: '50% 0%', duration: 0.5 }, 0.3)
      .to('.bow-tr', { y: 30, x: 12, rotation: 20, opacity: 0, transformOrigin: '50% 0%', duration: 0.5 }, 0.3)
      // 2. ribbons slide off the box
      .to(q('.ribbon-lid'), { yPercent: -140, opacity: 0, duration: 0.45 }, 0.5)
      .to(q('.ribbon-v'), { yPercent: 110, opacity: 0, duration: 0.6, ease: 'power3.in' }, 0.55)
      .to(q('.ribbon-h'), { xPercent: 120, opacity: 0, duration: 0.6, ease: 'power3.in' }, 0.6)
      // 3. the lid pops and tumbles away
      .to(q('.gift-lid'), { rotateX: -70, y: -14, duration: 0.45, ease: 'power3.out' }, 1.0)
      .to(q('.gift-lid'), { rotateX: -140, y: -120, x: 90, rotateZ: 24, opacity: 0, duration: 0.8, ease: 'power2.in' }, 1.35)
      .to(q('.gift-body'), { scaleY: 0.94, transformOrigin: '50% 100%', duration: 0.15, yoyo: true, repeat: 1 }, 1.0)
      .to(q('.gift-glow'), { scale: 1.6, opacity: 0.2, duration: 0.8 }, 1.1)
      .to([q('.gift-hint'), q('.gift-kicker'), q('.gift-name'), q('.gift-tag')], { opacity: 0, y: -10, duration: 0.5, stagger: 0.05 }, 1.2)
      .add(() => onOpen?.(gift.getBoundingClientRect()), 1.45);
  });

  function fadeOut() {
    return gsap.to(root, { opacity: 0, duration: 0.6, ease: 'power2.inOut' }).then();
  }

  return { fadeOut };
}
