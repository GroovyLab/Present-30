# Present-30 · Amanda's Aurora Quest

A mobile-first birthday present: a wrapped gift that unfolds into a hand-drawn style map of Sweden, where she picks one of three northern-lights weekend destinations within five hours' drive of Stockholm, a January date with an aurora outlook, locks it in, and gets a little outro under the aurora.

**Live site (after enabling Pages):** https://groovylab.github.io/Present-30/
**Printable QR card:** https://groovylab.github.io/Present-30/qr.html

## The journey

1. **Scan the QR** → a wrapped present (tap to open).
2. **Bow unties, lid pops, folded map rises and unfolds** into the map. Stockholm is marked START; Höga Kusten, Järvsö and Fryksås (Orsa) are marked.
3. **Tap a destination** → the black Volvo EX40 (two goofy heads through the panoramic roof) drives the real E4/E10 route, the camera zooms in, and a sheet opens with drive time from Stockholm, the place's focus and services (from the official sites) and visitor reviews.
4. **Back** returns the car to Stockholm, **Choose this one** continues.
5. **Calendar** for January 2027 with a northern-light forecast column on the side (moon phase, darkness, cloud statistics, Kp estimate).
6. **Overview** of all picks → **Lock it in**.
7. The map **rolls up** into a scroll and the **outro** plays: aurora sky, the car, and the message.

A small **reset** button sits in the lower-right corner at all times.

## Edit the content

Everything personal lives in [`src/content.js`](src/content.js): names, the outro message and signature, the three locations (drive times, services, reviews, links), UI strings.

### Put your real faces in the car

Drop two square photos in `public/heads/`:

- `public/heads/me.png` – you (driver side)
- `public/heads/amanda.png` – Amanda (she gets the party hat)

If the files are missing the cartoon heads are used. See `public/heads/README.md`.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ at http://localhost:4173/Present-30/
npm run geo        # regenerate src/geo.js (Sweden outline, projected points)
npm run qr -- https://groovylab.github.io/Present-30/   # regenerate public/qr.svg
```

Stack: Vite, vanilla JS, GSAP (MotionPath), self-hosted fonts (Caveat, Cormorant Garamond, Nunito). Map outline from Natural Earth via `world-atlas`, projected with d3-geo at build time. No runtime dependencies on external services.

## Deploy

The workflow in `.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions.**

If you deploy somewhere else, change `base` in `vite.config.js` and regenerate the QR code with `npm run qr -- <url>`.

## Notes on the data

- Drive times/distances are road estimates (Stockholm → Hornöberget ≈ 445 km / 4 h 50, → Järvsö ≈ 290 km / 3 h 30, → Fryksås ≈ 330 km / 4 h 10). Winter roads add time.
- Services were summarised from the destinations' official sites (hogakusten.com, jarvso.se, orsagronklitt.se, the hotels) and public reviews in November 2026.
- At 61–63° N the aurora is only visible on geomagnetically active nights (roughly Kp 4+), typically a handful of nights per winter. The January forecast is an illustrative outlook (solar rotation, moon phase, hours of darkness, local cloud statistics). Real space-weather forecasts only reach about three days ahead.
