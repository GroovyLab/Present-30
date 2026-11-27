// Illustrative northern-lights outlook for a month far in the future.
// Real geomagnetic forecasts only reach ~27 days ahead, so this combines the
// things that ARE known in advance: moon phase (darkness), local cloud
// climatology, hours of darkness, and the 27-day solar rotation rhythm.
// It is deterministic, so the same date always shows the same outlook.

const SYNODIC = 29.530588853;
const NEW_MOON_REF = Date.UTC(2000, 0, 6, 18, 14); // a known new moon

export function moonPhase(date) {
  // returns 0..1 (0 = new, 0.5 = full)
  const days = (date.getTime() - NEW_MOON_REF) / 86400000;
  const ph = (days / SYNODIC) % 1;
  return ph < 0 ? ph + 1 : ph;
}

export function moonIllumination(phase) {
  return (1 - Math.cos(phase * 2 * Math.PI)) / 2; // 0 new → 1 full
}

export function moonName(phase) {
  if (phase < 0.03 || phase > 0.97) return 'New moon';
  if (phase < 0.22) return 'Waxing crescent';
  if (phase < 0.28) return 'First quarter';
  if (phase < 0.47) return 'Waxing gibbous';
  if (phase < 0.53) return 'Full moon';
  if (phase < 0.72) return 'Waning gibbous';
  if (phase < 0.78) return 'Last quarter';
  return 'Waning crescent';
}

// Deterministic noise in [-1, 1]
function noise(seed) {
  let x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  x -= Math.floor(x);
  return x * 2 - 1;
}

const CLIMATE = {
  // clearSky: probability-ish of a usable clear window on a given night in January
  // darkHours: approximate hours darker than nautical twilight mid-January
  // latFactor: how often the auroral oval reaches this latitude on an active night
  hogakusten: { clearSky: 0.55, darkHours: 16, lat: 62.8, latFactor: 0.66 },
  jarvso: { clearSky: 0.56, darkHours: 15, lat: 61.7, latFactor: 0.58 },
  orsa: { clearSky: 0.58, darkHours: 15, lat: 61.2, latFactor: 0.55 },
};

export const LEVELS = [
  { key: 'low', label: 'Low', min: 0 },
  { key: 'fair', label: 'Fair', min: 20 },
  { key: 'good', label: 'Good', min: 32 },
  { key: 'great', label: 'Excellent', min: 45 },
];

export function levelFor(chance) {
  let lvl = LEVELS[0];
  for (const l of LEVELS) if (chance >= l.min) lvl = l;
  return lvl;
}

export function forecastFor(locationId, date) {
  const c = CLIMATE[locationId] || CLIMATE.hogakusten;
  const phase = moonPhase(date);
  const illum = moonIllumination(phase);
  const dayIndex = Math.floor(date.getTime() / 86400000);

  // Solar rotation: a recurring coronal-hole stream pattern roughly every 27 days.
  const rot = Math.sin(((dayIndex % 27) / 27) * Math.PI * 2 - 0.6);
  const activity = 0.5 + 0.28 * rot + 0.12 * noise(dayIndex * 1.37); // ~0.1..0.9
  const kp = Math.max(1, Math.min(7, Math.round((1.5 + activity * 5) * 10) / 10));

  const moonScore = 1 - 0.45 * illum; // bright moon washes out faint aurora
  const cloud = Math.max(0.3, Math.min(1, c.clearSky + 0.14 * noise(dayIndex * 7.91 + locationId.length)));
  // South of the Arctic Circle the oval only dips this far down on active nights,
  // so activity weighs much more than it would in Lapland.
  const raw = (0.1 + 0.9 * activity) * moonScore * cloud * (0.8 + c.darkHours / 100) * (c.latFactor ?? 1) * 1.25;
  const chance = Math.round(Math.max(5, Math.min(80, raw * 100)));

  return {
    chance,
    level: levelFor(chance),
    kp,
    moonPhase: phase,
    moonIllum: illum,
    moonName: moonName(phase),
    cloud: Math.round(cloud * 100),
    darkHours: c.darkHours,
  };
}

export function monthForecast(locationId, year, month) {
  const days = new Date(year, month + 1, 0).getDate();
  const out = [];
  for (let d = 1; d <= days; d++) out.push({ day: d, date: new Date(year, month, d, 21, 0, 0), ...forecastFor(locationId, new Date(year, month, d, 21, 0, 0)) });
  return out;
}
