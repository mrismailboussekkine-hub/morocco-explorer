/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v3 — the trip rug
   Turns a plan into a woven rug you can read:
     one band per stop, in the colour and motif of the place
     one row of motifs per day spent there
     one striped line per hour of driving between two stops
     the border carries the colours of the chosen threads
   Everything is drawn knot by knot on a canvas, no images.
   ═══════════════════════════════════════════════════════════ */
(function () {
  const ME = window.ME;
  const NIGHT = '#14133F'; const PLASTER = '#ECEEE5'; const SAFFRON = '#F4B41F';
  const COLS = 61; const EDGE = 6; const FIELD = COLS - EDGE * 2;
  const CW = 10; const CH = 8; const FRINGE = 34;

  /* Motifs: (tx, ty) is the position inside a square tile, from -r to r.
     They return b (city colour), l (light), d (dark) or s (saffron). */
  const mod = (a, n) => ((a % n) + n) % n;
  const tri = (x, p) => Math.abs(mod(x, p) - p / 2);
  const MOTIFS = {
    marrakech: (x, y, r) => 'sbldbb'[Math.min(5, Math.floor((Math.abs(x) + Math.abs(y)) / Math.max(1, r / 3)))],
    merzouga: (x, y, r) => 'llbdbb'[mod(Math.abs(x) + y + r, 6)],
    chefchaouen: (x, y, r) => 'lbldbb'[Math.min(5, Math.floor((Math.floor(Math.abs(x) / 2) + Math.floor(Math.abs(y) / 2)) * 2 / Math.max(1, r / 2.6)))],
    essaouira: (x, y, r) => 'llbbsbbd'[mod(Math.round(tri(x + 40, 10) / 1.3) + y + r, 8)],
    fes: (x, y, r) => {
      const a = Math.abs(x); const b = Math.abs(y); const star = (k) => Math.max(a, b) <= r * 0.58 * k || a + b <= r * 0.86 * k;
      return star(0.34) ? 's' : star(0.66) ? 'b' : star(1) ? 'l' : a + b >= 2 * r - 1 ? 'd' : 'b';
    },
    toubkal: (x, y, r) => {
      const v = y + r; const w = (v + 1) * (r / (2 * r + 1)) + 0.4;
      if (Math.abs(x) > w) return 'b';
      return v < r * 0.85 + (mod(x, 2) ? 0 : 1) ? 'l' : 'd';
    },
    agadir: (x, y, r) => 'sbsllbb'[Math.min(6, Math.floor(Math.hypot(x, r - y) / Math.max(1, r / 3.1)))],
    ouarzazate: (x, y, r) => {
      const v = y + r; const step = Math.max(1, Math.round((2 * r + 1) / 5)); const lvl = Math.floor(v / step);
      const w = Math.round(((lvl + 0.6) * r) / 4.6);
      if (lvl === 0) return Math.abs(x) <= 1 ? 'l' : 'b';
      if (Math.abs(x) > w) return 'b';
      if (Math.abs(x) === w) return 'l';
      return lvl >= 2 && mod(x, 4) === 0 && mod(v, step) === Math.floor(step / 2) ? 's' : 'd';
    },
    rabat: (x, y, r) => {
      const a = Math.abs(x); const arch = (k) => { const R = r * k; return y >= -r * 0.1 + (1 - k) * r * 0.2 ? a <= R : Math.hypot(x, y + r * 0.1 - (1 - k) * r * 0.2) <= R; };
      return arch(0.3) ? 's' : arch(0.55) ? 'b' : arch(0.8) ? 'l' : a >= r ? 'd' : 'b';
    },
  };

  function rng(seed) { let h = 2166136261; for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; }; }
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

  /* The pattern as rows of colours, plus where each stop sits */
  function pattern(plan, byId, threadColors) {
    const total = plan.o.days;
    let tile = Math.max(9, Math.min(27, Math.round(112 / total))); if (tile % 2 === 0) tile += 1;
    const r = (tile - 1) / 2;
    const rows = []; const bands = [];
    const edges = threadColors.length ? threadColors : [SAFFRON];
    const push = (mid) => {
      const y = rows.length; const c = edges[Math.floor(y / 8) % edges.length]; const k = y % 8;
      const edge = [NIGHT, NIGHT, Math.abs(k - 3.5) < 1 ? PLASTER : c, Math.abs(k - 3.5) < 2 ? PLASTER : c, Math.abs(k - 3.5) < 1 ? PLASTER : c, NIGHT];
      rows.push([...edge, ...mid, ...edge.slice().reverse()]);
    };
    const flat = (c) => Array(FIELD).fill(c);
    const teeth = (up) => { for (let j = 0; j < 4; j++) push(Array.from({ length: FIELD }, (_, x) => (tri(x + 4, 8) >= (up ? j : 3 - j) + 0.5 ? NIGHT : SAFFRON))); };
    push(flat(NIGHT)); push(flat(NIGHT)); teeth(true);
    plan.stops.forEach((s, i) => {
      const c = byId[s.id]; const pal = { b: c.color, l: PLASTER, d: NIGHT, s: SAFFRON };
      if (i > 0 && s.leg) {
        push(flat(PLASTER));
        for (let h = 0; h < Math.max(1, Math.round(s.leg.h)); h++) { push(flat(NIGHT)); push(flat(SAFFRON)); }
        push(flat(NIGHT)); push(flat(PLASTER));
      }
      const y0 = rows.length; const fn = MOTIFS[s.id];
      for (let d = 0; d < s.days.length; d++) {
        for (let v = 0; v < tile; v++) {
          push(Array.from({ length: FIELD }, (_, x) => { const xc = x - (FIELD - 1) / 2; return pal[fn(mod(xc + r, tile) - r, v - r, r)]; }));
        }
      }
      bands.push({ id: s.id, days: s.days.length, y0, y1: rows.length });
    });
    teeth(false); push(flat(NIGHT)); push(flat(NIGHT));
    return { rows, bands };
  }

  function paint(plan, byId, threadColors) {
    const { rows, bands } = pattern(plan, byId, threadColors);
    const W = COLS * CW; const H = rows.length * CH + FRINGE * 2;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'); const rnd = rng(JSON.stringify(plan.stops.map((s) => [s.id, s.days.length])));
    g.lineCap = 'round';
    for (let x = 5; x < W; x += 9) {
      [[FRINGE, -1], [H - FRINGE, 1]].forEach(([y, dir]) => {
        g.strokeStyle = rnd() > 0.5 ? '#D9DBCD' : '#C9CCBB'; g.lineWidth = 3.4;
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (rnd() - 0.5) * 10, y + dir * 16, x + (rnd() - 0.5) * 8, y + dir * (24 + rnd() * 8)); g.stroke();
      });
    }
    rows.forEach((row, y) => {
      const shade = (rnd() - 0.5) * 13; // slight dye variation from row to row, as in a real rug
      row.forEach((c, x) => {
        const v = shade + (rnd() - 0.5) * 16; const [R, G, B] = hex(c).map((n) => Math.max(0, Math.min(255, n + v)));
        const px = x * CW; const py = FRINGE + y * CH;
        g.fillStyle = `rgb(${R | 0},${G | 0},${B | 0})`; g.fillRect(px, py, CW, CH);
        g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(px, py + CH - 1.5, CW, 1.5); g.fillRect(px + CW - 1, py, 1, CH);
        g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(px + 2, py + 1, CW - 5, 1.6);
      });
    });
    const at = (row) => (FRINGE + row * CH) / H;
    return { canvas: cv, bands: bands.map((b) => ({ ...b, top: at(b.y0), bottom: at(b.y1) })) };
  }

  /* Copy the finished rug to the page, row after row when it was just changed */
  let raf = 0;
  function show(target, art, animate) {
    cancelAnimationFrame(raf);
    target.width = art.canvas.width; target.height = art.canvas.height;
    const g = target.getContext('2d'); const H = target.height; const W = target.width;
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { g.drawImage(art.canvas, 0, 0); return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1100); const h = Math.max(1, Math.round(H * (1 - (1 - p) ** 2)));
      g.clearRect(0, 0, W, H); g.drawImage(art.canvas, 0, 0, W, h, 0, 0, W, h);
      if (p < 1) { g.fillStyle = SAFFRON; g.fillRect(0, h - 5, W, 5); raf = requestAnimationFrame(step); }
    };
    raf = requestAnimationFrame(step);
  }

  /* A poster to keep or share: 1080 × 1620 */
  function poster(art, info) {
    const W = 1080; const H = 1620; const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'); const rtl = ME.lang === 'ar'; const pad = 72;
    const css = getComputedStyle(document.documentElement); const disp = css.getPropertyValue('--f-display'); const body = css.getPropertyValue('--f-body');
    g.fillStyle = PLASTER; g.fillRect(0, 0, W, H);
    g.direction = rtl ? 'rtl' : 'ltr'; g.textAlign = 'start'; g.fillStyle = NIGHT;
    const X = rtl ? W - pad : pad;
    let size = 84; do { g.font = `800 ${size}px ${disp}`; size -= 4; } while (g.measureText(info.title).width > W - pad * 2 && size > 40);
    g.fillText(info.title, X, 146);
    g.font = `500 32px ${body}`; g.fillStyle = '#55547A'; g.fillText(info.sub, X, 202, W - pad * 2);
    const rh = 1230; const rw = Math.min(600, (art.canvas.width / art.canvas.height) * rh); const h = (rw * art.canvas.height) / art.canvas.width;
    const rx = rtl ? W - pad - rw : pad; const ry = 250;
    g.drawImage(art.canvas, rx, ry, rw, h);
    const lx = rtl ? rx - 44 : rx + rw + 44;
    let last = -Infinity;
    art.bands.forEach((b, i) => {
      const y = Math.max(ry + ((b.top + b.bottom) / 2) * h, last + 92); last = y;
      g.fillStyle = info.stops[i].color; g.fillRect(rtl ? lx - 0 : lx - 0, y - 40, rtl ? -8 : 8, 66);
      const tx = rtl ? lx - 26 : lx + 26;
      g.fillStyle = NIGHT; g.font = `700 38px ${disp}`; g.fillText(info.stops[i].name, tx, y - 6, 330);
      g.fillStyle = '#55547A'; g.font = `500 26px ${body}`; g.fillText(info.stops[i].days, tx, y + 26, 330);
    });
    g.save(); g.translate(rtl ? W - pad - 18 : pad + 18, H - 70); g.fillStyle = SAFFRON;
    g.fillRect(-13, -13, 26, 26); g.rotate(Math.PI / 4); g.fillRect(-13, -13, 26, 26); g.restore();
    g.fillStyle = NIGHT; g.font = `700 30px ${disp}`; g.fillText('Morocco Explorer', rtl ? W - pad - 50 : pad + 50, H - 60);
    return cv;
  }

  ME.rug = { paint, show, poster, MOTIFS };
})();
