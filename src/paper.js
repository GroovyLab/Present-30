import gsap from 'gsap';

// Paper animations built from a static snapshot of the map:
//  - unfold(): a quarter-folded sheet rises out of the gift and opens up
//  - rollUp(): the map rolls into a scroll and flies away

function contentRect(svg) {
  // The visible map area inside the SVG given preserveAspectRatio="meet"
  const r = svg.getBoundingClientRect();
  const vb = svg.viewBox.baseVal;
  const s = Math.min(r.width / vb.width, r.height / vb.height);
  const w = vb.width * s, h = vb.height * s;
  return { x: r.left + (r.width - w) / 2, y: r.top + (r.height - h) / 2, w, h, scale: s };
}

export function createPaper(layer, app) {
  // DOMRect getters are not own properties, so copy them explicitly (app-relative).
  function rel(rect) {
    const a = app.getBoundingClientRect();
    const r = { x: rect.x ?? rect.left, y: rect.y ?? rect.top, width: rect.width ?? rect.w, height: rect.height ?? rect.h };
    return { x: r.x - a.left, y: r.y - a.top, w: r.width, h: r.height, left: r.x - a.left, top: r.y - a.top, width: r.width, height: r.height, scale: rect.scale };
  }

  async function unfold({ svg, imageUrl, fromRect }) {
    layer.hidden = false;
    layer.innerHTML = '';
    const target = rel(contentRect(svg));
    const from = rel(fromRect);
    const sheet = document.createElement('div');
    sheet.className = 'sheet3d';
    Object.assign(sheet.style, { left: target.x + 'px', top: target.y + 'px', width: target.w + 'px', height: target.h + 'px' });
    const face = (pos) => `
      <div class="face face-front" style="background-image:url('${imageUrl}');background-position:${pos}"><div class="shade"></div></div>
      <div class="face face-back"><div class="shade"></div></div>`;
    sheet.innerHTML = `
      <div class="half half-left">
        <div class="quarter q-top">${face('0% 0%')}</div>
        <div class="quarter q-bottom">${face('0% 100%')}</div>
      </div>
      <div class="half half-right">
        <div class="quarter q-top">${face('100% 0%')}</div>
        <div class="quarter q-bottom">${face('100% 100%')}</div>
      </div>`;
    layer.append(sheet);

    const halfR = sheet.querySelector('.half-right');
    const bottoms = sheet.querySelectorAll('.q-bottom');
    const shadesR = halfR.querySelectorAll('.face-front .shade');
    const shadesB = sheet.querySelectorAll('.q-bottom .face-front .shade');

    // Start folded, small, sitting inside the opened box
    const startScale = Math.min((from.width * 0.5) / (target.w / 2), 0.35);
    const cx = from.left + from.width / 2;
    const cy = from.top + from.height * 0.6;
    // the folded packet is the top-left quarter: offset so that quarter sits at the box centre
    const qx = target.x + target.w / 4, qy = target.y + target.h / 4;
    gsap.set(sheet, { x: cx - qx, y: cy - qy, scale: startScale, rotateX: 12, rotateZ: -6, transformOrigin: `${target.w / 4}px ${target.h / 4}px`, opacity: 0 });
    gsap.set(halfR, { rotateY: -180, z: 2 });
    gsap.set(bottoms, { rotateX: 180, z: 1 });

    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.to(sheet, { opacity: 1, duration: 0.25 }, 0)
      // rise out of the box
      .to(sheet, { y: `-=${from.height * 0.9}`, scale: startScale * 1.9, rotateX: 0, rotateZ: 0, duration: 0.9, ease: 'power3.out' }, 0)
      // open the right half
      .to(halfR, { rotateY: 0, duration: 1.0, ease: 'power2.inOut' }, 0.75)
      .to(shadesR, { opacity: 0.45, duration: 0.5, ease: 'sine.in' }, 0.75)
      .to(shadesR, { opacity: 0, duration: 0.5, ease: 'sine.out' }, 1.25)
      // open the bottom quarters
      .to(bottoms, { rotateX: 0, duration: 1.0, ease: 'power2.inOut' }, 1.45)
      .to(shadesB, { opacity: 0.4, duration: 0.5, ease: 'sine.in' }, 1.45)
      .to(shadesB, { opacity: 0, duration: 0.5, ease: 'sine.out' }, 1.95)
      // lay flat and fill the screen
      .to(sheet, { x: 0, y: 0, scale: 1, rotateX: 0, duration: 1.2, ease: 'power3.inOut' }, 1.9);
    await tl.then();
    return {
      // crossfade away once the live map is showing beneath
      dispose: async () => {
        await gsap.to(sheet, { opacity: 0, duration: 0.45, ease: 'power1.out' }).then();
        layer.innerHTML = '';
        layer.hidden = true;
      },
    };
  }

  async function rollUp({ svg, imageUrl }) {
    layer.hidden = false;
    layer.innerHTML = '';
    const target = rel(contentRect(svg));
    const wrap = document.createElement('div');
    wrap.className = 'roll-wrap';
    Object.assign(wrap.style, { left: target.x + 'px', top: target.y + 'px', width: target.w + 'px', height: target.h + 'px' });
    wrap.innerHTML = `<div class="roll-img" style="background-image:url('${imageUrl}')"></div><div class="roll-cyl"><div class="tie"></div></div>`;
    layer.append(wrap);
    const img = wrap.querySelector('.roll-img');
    const cyl = wrap.querySelector('.roll-cyl');
    const tie = wrap.querySelector('.tie');
    const state = { p: 0 };
    gsap.set(cyl, { top: target.h, scaleY: 0.6, scaleX: 0.98 });
    const tl = gsap.timeline();
    tl.to(state, {
      p: 1, duration: 2.1, ease: 'power2.inOut',
      onUpdate() {
        const y = target.h * (1 - state.p);
        img.style.clipPath = `inset(0 0 ${target.h - y}px 0)`;
        const thick = 0.6 + state.p * 1.1; // the roll gets fatter
        gsap.set(cyl, { top: y, scaleY: thick, scaleX: 0.98 + state.p * 0.02 });
      },
    })
      .to(tie, { opacity: 1, duration: 0.3 }, '>-0.1')
      .to(wrap, { rotateZ: -8, duration: 0.4, ease: 'power1.inOut' }, '<')
      .to(cyl, { scaleX: 0.3, duration: 0.6, ease: 'power3.in' }, '>+0.2')
      .to(wrap, { y: -target.h * 0.9, rotateZ: -40, opacity: 0, duration: 0.8, ease: 'power3.in' }, '<+0.1');
    await tl.then();
    layer.innerHTML = '';
    layer.hidden = true;
  }

  return { unfold, rollUp, contentRect };
}
