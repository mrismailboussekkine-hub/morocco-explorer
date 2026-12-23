/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v3 — "Follow a thread" (signature feature)
   Pick up to three cultural threads. Each one is drawn on the map.
   Where they cross is a knot: a place that answers several wishes.
   "Weave this trip" sends the places to the planner, knots first.
   This file also owns the main map and its tools.
   ═══════════════════════════════════════════════════════════ */
(function () {
  const ME = window.ME; const D = window.ME_DATA; const L = window.L;
  const THREADS = D.THREADS; const MAX = 3;
  const byId = Object.fromEntries(D.DESTINATIONS.map((d) => [d.id, d]));
  const thById = Object.fromEntries(THREADS.map((t) => [t.id, t]));
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = ME.esc; const nm = (id) => ME.loc((byId[id] || D.HUBS[id]).name);
  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BULGE = { blue: -0.16, hands: 0.14, caravan: 0.1, rhythm: 0.24, knowledge: -0.08, ocean: -0.26, silence: 0.2 };

  let api = null; let lines = null; let pins = null; let driveLine = null; const markers = {};
  const TH = (ME.threads = { active: ['blue'], byId: thById });

  /* places touched by the active threads: knots first, then in road order */
  TH.places = (ids) => {
    const count = {}; const order = [];
    ids.forEach((t) => thById[t].stops.forEach((s) => { if (!count[s.id]) { count[s.id] = []; order.push(s.id); } count[s.id].push(t); }));
    order.sort((a, b) => count[b].length - count[a].length);
    return order.map((id) => ({ id, threads: count[id] }));
  };

  /* ── map drawing ── */
  function curve(a, b, k) {
    const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2; const dx = b[0] - a[0]; const dy = b[1] - a[1];
    const cx = mx + dy * k; const cy = my - dx * k; const pts = [];
    for (let i = 0; i <= 26; i++) { const t = i / 26; const u = 1 - t; pts.push([u * u * a[0] + 2 * u * t * cx + t * t * b[0], u * u * a[1] + 2 * u * t * cy + t * t * b[1]]); }
    return pts;
  }
  function drawThread(t, animate) {
    const pts = []; for (let i = 1; i < t.stops.length; i++) pts.push(...curve(byId[t.stops[i - 1].id].coords, byId[t.stops[i].id].coords, BULGE[t.id]));
    const base = { interactive: false, smoothFactor: 0, lineCap: 'round', lineJoin: 'round' };
    const g = L.layerGroup([
      L.polyline(pts, { ...base, color: '#F7F8F2', weight: 11, opacity: 1 }),
      L.polyline(pts, { ...base, color: t.color, weight: 7, className: 'thread-line' }),
      L.polyline(pts, { ...base, color: '#fff', weight: 2, opacity: 0.8, dashArray: '1 9' }),
    ]).addTo(lines);
    if (!animate || still()) return;
    const len = pts.length;
    g.eachLayer((l) => {
      const el = l.getElement(); if (!el) return;
      const dash = el.getAttribute('stroke-dasharray'); const n = el.getTotalLength();
      el.style.strokeDasharray = dash ? '' : n; el.style.strokeDashoffset = dash ? '' : n; if (dash) el.style.opacity = 0;
      el.getBoundingClientRect(); el.style.transition = 'stroke-dashoffset ' + (0.5 + len / 130) + 's ease, opacity .4s .8s';
      el.style.strokeDashoffset = 0; el.style.opacity = '';
      setTimeout(() => { el.style.cssText = ''; }, 1900);
    });
  }
  function drawMap(newest) {
    if (!api) return;
    lines.clearLayers(); pins.clearLayers();
    TH.active.forEach((id) => drawThread(thById[id], id === newest));
    const on = Object.fromEntries(TH.places(TH.active).map((p) => [p.id, p.threads]));
    D.DESTINATIONS.forEach((c) => {
      const t = on[c.id]; const knot = t && t.length > 1;
      const m = ME.map.pin(c, { num: knot ? t.length : '', cls: (TH.active.length && !t ? 'pin-off ' : '') + (knot ? 'pin-knot' : '') });
      m.bindPopup('<div class="pop"><img src="images/cities/' + c.id + '-md.webp" alt="" style="object-position:' + c.focus + '"><div><b>' + esc(ME.loc(c.name)) + '</b><span>' + esc(ME.loc(c.tagline)) + '</span><button type="button" class="link-btn" data-open="' + c.id + '">' + esc(ME.t('map.open')) + '</button></div></div>', { closeButton: false, minWidth: 220, maxWidth: 260, className: 'door-popup' });
      m.addTo(pins); markers[c.id] = m;
    });
  }

  /* ── spools (the list of threads) ── */
  const spoolSvg = '<svg class="spool-ico" viewBox="0 0 40 44" aria-hidden="true"><path class="wood" d="M8 3h24v5H8zM8 36h24v5H8z"/><path class="yarn" d="M11 8h18v28H11z"/><path class="twist" d="M11 13l18-3M11 18l18-3M11 23l18-3M11 28l18-3M11 33l18-3"/><path class="tail" d="M29 31c7 1 9-4 10 3"/></svg>';
  function renderSpools() {
    $('#spools').innerHTML = THREADS.map((t) => {
      const on = TH.active.includes(t.id);
      return '<button type="button" class="spool" data-thread="' + t.id + '" aria-pressed="' + on + '" style="--c:' + t.color + '">' + spoolSvg +
        '<span class="spool-txt"><b>' + esc(ME.loc(t.name)) + '</b><span>' + esc(ME.loc(t.hook)) + '</span></span><span class="spool-n">' + esc(ME.plural('place', t.stops.length)) + '</span></button>';
    }).join('');
  }

  /* ── the story under the map ── */
  function renderStory() {
    const box = $('#story'); const ids = TH.active;
    if (!ids.length) { box.innerHTML = '<p class="story-empty">' + esc(ME.t('th.empty')) + '</p>'; return; }
    const pl = TH.places(ids); const knots = pl.filter((p) => p.threads.length > 1);
    let title; let text;
    if (ids.length === 1) { title = ME.loc(thById[ids[0]].name); text = ME.loc(thById[ids[0]].hook) + ' ' + ME.t('th.addMore'); }
    else if (knots.length) { title = ME.t('th.cross', { places: ME.list(knots.map((k) => nm(k.id))) }); text = ME.t('th.crossNote'); }
    else { title = ME.t('th.noCross'); text = ME.t('th.noCrossNote'); }
    const days = ME.plan.suggestDays(pl.map((p) => p.id));
    const chapters = pl.map((p, i) => {
      const c = byId[p.id];
      const parts = p.threads.map((t) => { const s = thById[t].stops.find((x) => x.id === p.id); return '<div class="ch-part" style="--c:' + thById[t].color + '">' + (ids.length > 1 ? '<b class="ch-th">' + esc(ME.loc(thById[t].name)) + '</b>' : '') + '<p>' + esc(ME.loc(s.s)) + '</p><p class="ch-do">' + esc(ME.loc(s.d)) + '</p></div>'; }).join('');
      return '<li class="chapter' + (p.threads.length > 1 ? ' is-knot' : '') + '"><button type="button" class="ch-arch" data-open="' + c.id + '" aria-label="' + esc(ME.t('card.open', { name: ME.loc(c.name) })) + '"><img src="images/cities/' + c.id + '-md.webp" alt="" loading="lazy" style="object-position:' + c.focus + '"></button>' +
        '<div class="ch-body"><h4>' + esc(ME.loc(c.name)) + (p.threads.length > 1 ? '<span class="knot"><svg aria-hidden="true"><use href="#i-star"/></svg>' + esc(ME.t('th.knot', { n: ME.num(p.threads.length) })) + '</span>' : '') + '</h4>' + parts + '</div></li>';
    }).join('');
    box.innerHTML = '<div class="story-head"><div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div>' +
      '<div class="story-cta"><button type="button" class="btn btn-saffron btn-lg" id="weaveBtn">' + esc(ME.t('th.weave')) + '</button><small>' + esc(ME.t('th.weaveNote', { places: ME.plural('place', pl.length), days: ME.plural('day', days) })) + '</small></div></div>' +
      '<ol class="chapters' + (pl.length > 5 ? ' is-wide' : '') + '" style="--n:' + (pl.length > 5 ? 3 : Math.max(3, pl.length)) + '">' + chapters + '</ol>';
  }

  function render(newest) { renderSpools(); renderStory(); drawMap(newest); }
  TH.toggle = (id) => {
    const i = TH.active.indexOf(id);
    if (i >= 0) TH.active.splice(i, 1);
    else if (TH.active.length >= MAX) { ME.toast(ME.t('th.max', { n: ME.num(MAX) })); return; }
    else TH.active.push(id);
    const focus = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.thread : null;
    render(i >= 0 ? null : id);
    if (focus) { const b = $('[data-thread="' + focus + '"]'); if (b) b.focus({ preventScroll: true }); }
  };
  TH.only = (id) => { TH.active = [id]; render(id); };
  TH.of = (place) => THREADS.filter((t) => t.stops.some((s) => s.id === place));

  /* ── distance tool ── */
  function options() { return [...D.DESTINATIONS.map((c) => c.id), 'casablanca'].map((id) => '<option value="' + id + '">' + esc(nm(id)) + '</option>').join(''); }
  function fillDrive() {
    const f = $('#driveFrom'); const t = $('#driveTo'); const fv = f.value || 'marrakech'; const tv = t.value || 'merzouga';
    f.innerHTML = options(); t.innerHTML = options(); f.value = fv; t.value = tv;
  }
  function updateDrive(draw) {
    const a = $('#driveFrom').value; const b = $('#driveTo').value; const out = $('#driveOut');
    if (driveLine) { api.map.removeLayer(driveLine); driveLine = null; }
    if (a === b) { out.textContent = ME.t('map.driveSame'); return; }
    const l = ME.plan.leg(a, b);
    out.textContent = ME.t('map.driveOut', { a: nm(a), b: nm(b), km: ME.num(l.km), time: ME.time(l.h) });
    if (draw !== true) return;
    const pts = [a, b].map((id) => (byId[id] || D.HUBS[id]).coords);
    driveLine = L.polyline(pts, { color: '#14133F', weight: 3, dashArray: '2 8', lineCap: 'round', interactive: false }).addTo(api.map);
  }

  TH.init = () => {
    api = ME.map.create($('#mapCanvas'), { scroll: false });
    lines = L.layerGroup().addTo(api.map); pins = L.layerGroup().addTo(api.map);
    api.fit($('#mapCanvas').clientWidth < 520 ? [[28.6, -10.6], [36.6, -2.6]] : [[29.6, -11.6], [37.0, -1.9]], [0, 0]);
    fillDrive(); updateDrive(); render();
    $('#spools').addEventListener('click', (e) => { const b = e.target.closest('[data-thread]'); if (b) TH.toggle(b.dataset.thread); });
    $('#story').addEventListener('click', (e) => { if (e.target.closest('#weaveBtn')) ME.plan.weave(TH.active, TH.places(TH.active).map((p) => p.id)); });
    $('#driveFrom').addEventListener('change', () => updateDrive(true)); $('#driveTo').addEventListener('change', () => updateDrive(true));
    $('#streetToggle').addEventListener('change', (e) => api.setStreet(e.target.checked));
    ME.on(() => { fillDrive(); updateDrive(!!driveLine); api.relabel(); render(); });
  };
  ME.mapFocus = (id) => {
    if (!byId[id] || !api) return;
    api.map.flyTo(byId[id].coords, 7.5, { duration: still() ? 0 : 0.9 });
    setTimeout(() => markers[id] && markers[id].openPopup(), still() ? 0 : 950);
  };
})();
