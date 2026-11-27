// SVG symbol library in the navy-silhouette "map builder" style.
// Everything is drawn in a 0 0 100 100 box unless noted, filled with currentColor.

export const MAP_SYMBOLS = `
<symbol id="s-pine" viewBox="0 0 40 60" fill="currentColor">
  <path d="M20 2 L31 22 L26 21 L34 36 L28 35 L38 52 L22 50 L22 60 L18 60 L18 50 L2 52 L12 35 L6 36 L14 21 L9 22 Z"/>
</symbol>
<symbol id="s-pine2" viewBox="0 0 40 60" fill="currentColor">
  <path d="M20 4 L30 20 L25 19 L33 33 L27 32 L37 48 L23 46 L23 60 L17 60 L17 46 L3 48 L13 32 L7 33 L15 19 L10 20 Z"/>
</symbol>
<symbol id="s-birch" viewBox="0 0 40 60" fill="currentColor">
  <path d="M20 3c9 0 15 8 15 17 0 6-3 10-7 13 3 2 5 5 5 9 0 7-6 12-13 12S7 49 7 42c0-4 2-7 5-9-4-3-7-7-7-13C5 11 11 3 20 3zm-2 50h4v7h-4z"/>
</symbol>
<symbol id="s-mtn" viewBox="0 0 120 60" fill="currentColor">
  <path d="M0 60 L28 18 L36 28 L58 0 L80 30 L90 20 L120 60 Z"/>
  <path d="M58 0 L50 12 L56 10 L62 18 L68 12 L80 30 L58 0Z" fill="#fff" opacity=".9"/>
  <path d="M28 18 L22 28 L30 26 L36 28 Z" fill="#fff" opacity=".9"/>
</symbol>
<symbol id="s-mtn2" viewBox="0 0 120 60" fill="currentColor">
  <path d="M0 60 L20 30 L34 42 L60 4 L72 20 L84 10 L120 60 Z"/>
  <path d="M60 4 L54 14 L60 12 L66 20 L72 20 L60 4Z" fill="#fff" opacity=".9"/>
  <path d="M84 10 L78 20 L86 18 L92 24 Z" fill="#fff" opacity=".9"/>
</symbol>
<symbol id="s-hill" viewBox="0 0 120 40" fill="currentColor">
  <path d="M0 40 Q30 0 60 22 Q90 -6 120 40 Z"/>
</symbol>
<symbol id="s-castle" viewBox="0 0 100 100" fill="currentColor">
  <path d="M10 95 V45 h8 v-8 h6 v8 h8 v-8 h6 v8 h8 V30 l4 -12 4 12 v15 h8 v-8 h6 v8 h8 v-8 h6 v8 h8 V95 Z"/>
  <path d="M30 95 V70 a8 8 0 0 1 16 0 V95 Z M54 95 V70 a8 8 0 0 1 16 0 V95 Z" fill="#fff" opacity=".95"/>
  <path d="M46 20 h12 v5 h-12z" />
</symbol>
<symbol id="s-house" viewBox="0 0 60 60" fill="currentColor">
  <path d="M30 6 L56 30 H48 V56 H12 V30 H4 Z"/>
  <path d="M26 56 V40 h8 v16z" fill="#fff" opacity=".95"/>
  <path d="M40 8 h6 v14 l-6 -5z"/>
</symbol>
<symbol id="s-church" viewBox="0 0 60 80" fill="currentColor">
  <path d="M28 2 h4 v6 h6 v4 h-6 v8 l10 12 v46 H18 V32 l10 -12 V12 h-6 V8 h6z"/>
  <path d="M26 78 V60 a4 4 0 0 1 8 0 V78z" fill="#fff" opacity=".95"/>
</symbol>
<symbol id="s-ship" viewBox="0 0 100 80" fill="currentColor">
  <path d="M8 52 Q50 70 92 52 L84 72 Q50 84 16 72 Z"/>
  <path d="M48 8 V58 h4 V8 Z"/>
  <path d="M52 14 Q80 20 76 44 Q66 36 52 40 Z"/>
  <path d="M48 14 Q20 20 24 44 Q34 36 48 40 Z" opacity=".75"/>
  <path d="M6 52 Q4 40 14 36 Q10 46 12 54 Z M94 52 Q96 40 86 36 Q90 46 88 54Z"/>
</symbol>
<symbol id="s-sail" viewBox="0 0 60 70" fill="currentColor">
  <path d="M30 4 V56 h2 V4z"/>
  <path d="M32 8 Q58 30 52 54 H32 Z"/>
  <path d="M28 20 Q10 36 14 54 H28 Z" opacity=".8"/>
  <path d="M6 58 H56 L50 68 H12 Z"/>
</symbol>
<symbol id="s-skystation" viewBox="0 0 120 110" fill="currentColor">
  <path d="M0 110 L40 40 L56 58 L78 20 L120 110 Z"/>
  <path d="M78 20 L70 34 L78 32 L86 42 L92 34 Z" fill="#fff" opacity=".9"/>
  <path d="M8 104 L84 48" stroke="currentColor" stroke-width="2.5" fill="none"/>
  <path d="M26 92 v-6 h-3 v-2 h8 v2 h-3 v6 a5 5 0 0 1 -2 0z M58 68 v-6 h-3 v-2 h8 v2 h-3 v6z" />
  <rect x="22" y="92" width="8" height="8" rx="1"/>
  <rect x="54" y="68" width="8" height="8" rx="1"/>
  <path d="M70 52 h26 v-14 l-6 -8 h-14 l-6 8z"/>
  <path d="M82 52 v-10 h6 v10z M72 46 h4 v4 h-4z" fill="#fff" opacity=".95"/>
  <path d="M60 10 q6 -6 12 0 q6 6 12 0" stroke="currentColor" stroke-width="2.5" fill="none" opacity=".7"/>
</symbol>
<symbol id="s-icehotel" viewBox="0 0 120 100" fill="currentColor">
  <path d="M6 96 V62 L18 50 L30 62 V96z M90 96 V62 L102 50 L114 62 V96z"/>
  <path d="M26 96 V46 Q60 10 94 46 V96z"/>
  <path d="M38 60 l6 -8 6 8 6 -8 6 8 6 -8 6 8 6 -8 6 8" stroke="#fff" stroke-width="2.5" fill="none" opacity=".9"/>
  <path d="M50 96 V74 a10 10 0 0 1 20 0 V96z" fill="#fff" opacity=".95"/>
  <path d="M14 70 h8 v8 h-8z M98 70 h8 v8 h-8z" fill="#fff" opacity=".95"/>
  <path d="M60 14 l3 -10 3 10 M44 22 l-2 -8 M76 22 l2 -8" stroke="currentColor" stroke-width="2.5" fill="none"/>
  <path d="M52 32 l8 -8 8 8 -8 8z" fill="#fff" opacity=".9"/>
</symbol>
<symbol id="s-treehotel" viewBox="0 0 120 110" fill="currentColor">
  <path d="M30 108 V40 l6 0 V108z M84 108 V46 h6 V108z"/>
  <path d="M33 42 L22 64 L30 62 L18 84 L30 82 L16 104 H50 L36 82 L46 84 L34 62 L42 64 Z" opacity=".95"/>
  <path d="M87 48 L76 70 L84 68 L72 90 L84 88 L70 108 H104 L90 88 L100 90 L88 68 L96 70 Z" opacity=".95"/>
  <path d="M44 20 L60 12 L76 20 V48 L60 56 L44 48 Z"/>
  <path d="M60 12 L76 20 L60 28 L44 20 Z" fill="#fff" opacity=".35"/>
  <path d="M50 30 h8 v10 h-8z" fill="#fff" opacity=".95"/>
  <path d="M60 56 V108 M52 108 h16" stroke="currentColor" stroke-width="3" fill="none"/>
</symbol>
<symbol id="s-highcoast" viewBox="0 0 120 110" fill="currentColor">
  <path d="M0 78 L26 30 L40 48 L52 36 L66 60 L70 78z"/>
  <path d="M26 30 L20 42 L28 40 L34 46 L40 48z" fill="#fff" opacity=".9"/>
  <path d="M30 108 h6 V60 h-6z M90 108 h6 V60 h-6z"/>
  <path d="M28 60 h10 v-6 h-10z M88 60 h10 v-6 h-10z"/>
  <path d="M0 86 h120 v5 H0z"/>
  <path d="M33 60 Q63 96 93 60" stroke="currentColor" stroke-width="3" fill="none"/>
  <path d="M33 60 Q63 96 93 60" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/>
  <path d="M40 66 v20 M48 73 v13 M56 77 v9 M63 78 v8 M70 77 v9 M78 73 v13 M86 66 v20" stroke="currentColor" stroke-width="1.6"/>
  <path d="M70 100 q6 -5 12 0 t12 0 t12 0 M4 102 q6 -5 12 0 t12 0" stroke="currentColor" stroke-width="2" fill="none" opacity=".7"/>
  <path d="M96 12 q6 -6 12 0 q6 6 12 0" stroke="currentColor" stroke-width="2.5" fill="none" opacity=".7"/>
</symbol>
<symbol id="s-skihill" viewBox="0 0 120 110" fill="currentColor">
  <path d="M0 108 L46 26 L62 46 L78 18 L120 108z"/>
  <path d="M78 18 L70 34 L78 32 L86 42 L94 36z M46 26 L40 38 L48 36 L54 42z" fill="#fff" opacity=".9"/>
  <path d="M96 100 L30 44" stroke="#fff" stroke-width="2.2" fill="none" opacity=".9"/>
  <path d="M60 70 v-6 h-3 v-2 h8 v2 h-3 v6 M80 86 v-6 h-3 v-2 h8 v2 h-3 v6" stroke="#fff" stroke-width="1.4" fill="#fff"/>
  <rect x="56" y="70" width="8" height="7" rx="1" fill="#fff"/><rect x="76" y="86" width="8" height="7" rx="1" fill="#fff"/>
  <path d="M40 74 v22 M50 82 v14" stroke="#fff" stroke-width="2"/>
  <path d="M40 74 h8 l-3 3 3 3 h-8z M50 82 h8 l-3 3 3 3 h-8z" fill="#f28c28"/>
  <path d="M16 108 v-10 l3 -6 3 6 v10 M104 108 v-12 l3 -6 3 6 v12" fill="#fff" opacity=".9"/>
  <path d="M60 8 q6 -6 12 0 q6 6 12 0" stroke="currentColor" stroke-width="2.5" fill="none" opacity=".7"/>
</symbol>
<symbol id="s-fabod" viewBox="0 0 120 110" fill="currentColor">
  <path d="M10 108 V66 L38 44 L66 66 V108z"/>
  <path d="M14 70 h48 M14 78 h48 M14 86 h48 M14 94 h48" stroke="#fff" stroke-width="1.4" opacity=".7"/>
  <path d="M32 108 V86 a6 6 0 0 1 12 0 V108z" fill="#fff" opacity=".95"/>
  <path d="M52 62 h6 v-14 h-6z"/>
  <path d="M86 16 L74 40 L82 38 L70 62 L80 60 L66 84 H106 L92 60 L102 62 L90 38 L98 40z"/>
  <path d="M86 84 V108 M80 108 h12" stroke="currentColor" stroke-width="3.5"/>
  <path d="M96 108 q-2 -14 8 -18 q8 -3 10 4 q2 -6 6 -3 v17z M98 92 l2 -5 3 4z M112 92 l-2 -5 -3 4z" />
  <circle cx="113" cy="98" r="1.2" fill="#fff"/>
  <path d="M30 20 q6 -6 12 0 q6 6 12 0" stroke="currentColor" stroke-width="2.5" fill="none" opacity=".7"/>
</symbol>
<symbol id="s-compass" viewBox="0 0 100 100" fill="currentColor">
  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="50" cy="50" r="33" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 3"/>
  <path d="M50 8 L56 50 L50 92 L44 50 Z"/>
  <path d="M50 8 L56 50 L50 50Z" fill="#fff" opacity=".7"/>
  <path d="M8 50 L50 44 L92 50 L50 56 Z" opacity=".55"/>
  <circle cx="50" cy="50" r="3" fill="#fff"/>
  <text x="50" y="7" text-anchor="middle" font-size="9" font-family="serif" font-weight="700">N</text>
</symbol>
<symbol id="s-reindeer" viewBox="0 0 80 60" fill="currentColor">
  <path d="M14 58 V40 l-4 -10 6 -6 h20 l8 -6 h8 l6 -8 4 2 -4 8 6 0 2 4 -8 4 v4 l2 2 v24 h-5 V40 h-6 v18 h-5 V40 H26 v18z"/>
  <path d="M52 8 l-4 -6 M56 10 l2 -8 M58 14 l6 -4" stroke="currentColor" stroke-width="2" fill="none"/>
</symbol>
<symbol id="s-tent" viewBox="0 0 60 50" fill="currentColor">
  <path d="M30 2 L58 48 H2 Z"/>
  <path d="M30 20 L40 48 H20 Z" fill="#fff" opacity=".9"/>
  <path d="M26 0 l4 6 4 -6" stroke="currentColor" stroke-width="2" fill="none"/>
</symbol>
`;

// Small line icons used in the location sheets (24×24 viewBox, stroke based).
const S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  lift: `<svg viewBox="0 0 24 24" ${S}><path d="M3 5l18 6"/><path d="M12 8.3V12"/><rect x="8.5" y="12" width="7" height="7" rx="1.5"/><path d="M10 19v2m4-2v2"/></svg>`,
  dinner: `<svg viewBox="0 0 24 24" ${S}><path d="M4 3v7a2 2 0 0 0 4 0V3M6 3v18"/><path d="M15 3c-2 2-2 6 0 8v10"/><path d="M15 11h3V3c-2 0-3 1-3 3"/></svg>`,
  bed: `<svg viewBox="0 0 24 24" ${S}><path d="M3 18V7"/><path d="M3 11h18v7"/><path d="M3 15h18"/><circle cx="7.5" cy="9" r="1.5"/><path d="M10 11V9.5a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2V11"/></svg>`,
  husky: `<svg viewBox="0 0 24 24" ${S}><path d="M4 16l2-6 4-2h4l3 3 3-1-1 4-2 1v5"/><path d="M8 21v-4m4 4v-4m-6 4v-3"/><circle cx="14.5" cy="10.5" r=".6" fill="currentColor"/></svg>`,
  lavvu: `<svg viewBox="0 0 24 24" ${S}><path d="M12 3L3 21h18z"/><path d="M12 11l-3.5 10h7z"/><path d="M10 2l2 2 2-2"/></svg>`,
  ice: `<svg viewBox="0 0 24 24" ${S}><path d="M12 2v20M4 7l16 10M4 17L20 7"/><path d="M12 2l-2 2m2-2l2 2M12 22l-2-2m2 2l2-2"/></svg>`,
  snowmobile: `<svg viewBox="0 0 24 24" ${S}><path d="M3 17h18l-2-4h-6l-3-5H7"/><path d="M12 13l-1-5"/><circle cx="18" cy="19.5" r="1.5"/><path d="M3 20h12"/></svg>`,
  bar: `<svg viewBox="0 0 24 24" ${S}><path d="M5 3h14l-7 9z"/><path d="M12 12v8m-4 0h8"/><path d="M7.5 6h9"/></svg>`,
  carve: `<svg viewBox="0 0 24 24" ${S}><path d="M14 4l6 6-9 9H5v-6z"/><path d="M12 6l6 6"/></svg>`,
  tree: `<svg viewBox="0 0 24 24" ${S}><path d="M12 2l5 7h-3l4 5h-3l3 5H6l3-5H6l4-5H7z"/><path d="M12 19v3"/></svg>`,
  sauna: `<svg viewBox="0 0 24 24" ${S}><path d="M4 20h16"/><path d="M6 20V9l6-5 6 5v11"/><path d="M9 14c1-1 1-2 0-3m3 3c1-1 1-2 0-3m3 3c1-1 1-2 0-3"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" ${S}><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>`,
  car: `<svg viewBox="0 0 24 24" ${S}><path d="M3 14l2-5h11l4 5v4H3z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M6 14h13"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" ${S}><path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" ${S}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`,
  back: `<svg viewBox="0 0 24 24" ${S}><path d="M15 5l-7 7 7 7"/></svg>`,
  check: `<svg viewBox="0 0 24 24" ${S} stroke-width="2.4"><path d="M4 12.5l5 5L20 7"/></svg>`,
  reset: `<svg viewBox="0 0 24 24" ${S}><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4.5h4.5"/></svg>`,
  external: `<svg viewBox="0 0 24 24" ${S}><path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" ${S}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/></svg>`,
  aurora: `<svg viewBox="0 0 24 24" ${S}><path d="M3 15c3-6 5 2 8-4s5 2 10-4"/><path d="M3 20c3-6 5 2 8-4s5 2 10-4" opacity=".55"/><circle cx="18" cy="5" r="1" fill="currentColor"/><circle cx="6" cy="6" r=".8" fill="currentColor"/></svg>`,
};

export function icon(name, cls = 'ico') {
  return `<span class="${cls}" aria-hidden="true">${ICONS[name] || ''}</span>`;
}
