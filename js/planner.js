/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v3 — trip planner
   A rule-based engine: it scores places for your style and month,
   picks a coherent set, finds the shortest order, then writes the days.
   Places coming from cultural threads (js/threads.js) are kept first.
   (No server and no AI model: everything runs in the browser.)
   ═══════════════════════════════════════════════════════════ */
(function () {
  const ME = window.ME;
  const D = window.ME_DATA;
  const DEST = D.DESTINATIONS;
  const byId = Object.fromEntries(DEST.map((d) => [d.id, d]));
  const NODES = Object.assign({}, byId, D.HUBS);
  const EUR = 10.7; // dirhams per euro, rough
  const STYLE_TAG = { cultural: 'culture', adventure: 'adventure', luxury: 'luxury', family: 'family' };
  const PACE = [3.2, 2.4, 1.8]; // days per place: relaxed, balanced, packed
  const STYLES = ['cultural', 'adventure', 'luxury', 'family'];
  const AIRPORT = new Set(['marrakech', 'fes', 'agadir', 'rabat', 'ouarzazate', 'essaouira', 'casablanca']);

  /* ── road network: [from, to, km, hours] hand-entered, the rest is shortest path ── */
  const EDGES = [
    ['marrakech', 'toubkal', 65, 1.75], ['marrakech', 'essaouira', 175, 2.5], ['marrakech', 'agadir', 255, 3.25],
    ['marrakech', 'ouarzazate', 200, 4], ['ouarzazate', 'merzouga', 370, 5.5], ['marrakech', 'merzouga', 560, 9],
    ['marrakech', 'fes', 530, 6.5], ['fes', 'merzouga', 460, 7], ['fes', 'chefchaouen', 200, 3.5], ['fes', 'rabat', 200, 2.5],
    ['fes', 'ouarzazate', 600, 9], ['rabat', 'chefchaouen', 250, 3.25], ['rabat', 'marrakech', 330, 3.75],
    ['essaouira', 'agadir', 175, 2.5], ['agadir', 'ouarzazate', 360, 5.25],
    ['casablanca', 'marrakech', 240, 3], ['casablanca', 'rabat', 90, 1], ['casablanca', 'fes', 300, 3.5],
    ['casablanca', 'essaouira', 380, 4.5], ['casablanca', 'agadir', 500, 5.5], ['casablanca', 'chefchaouen', 350, 4],
  ];
  const IDS = Object.keys(NODES);
  const dist = {}; const kmM = {};
  IDS.forEach((a) => { dist[a] = {}; kmM[a] = {}; IDS.forEach((b) => { dist[a][b] = a === b ? 0 : Infinity; kmM[a][b] = 0; }); });
  EDGES.forEach(([a, b, km, h]) => { dist[a][b] = dist[b][a] = h; kmM[a][b] = kmM[b][a] = km; });
  IDS.forEach((k) => IDS.forEach((i) => IDS.forEach((j) => {
    if (dist[i][k] + dist[k][j] < dist[i][j]) { dist[i][j] = dist[i][k] + dist[k][j]; kmM[i][j] = kmM[i][k] + kmM[k][j]; }
  })));
  const leg = (a, b) => ({ from: a, to: b, km: Math.round(kmM[a][b] / 5) * 5, h: dist[a][b] });

  /* ── scoring ── */
  function styleScore(c, style) {
    const tag = STYLE_TAG[style];
    const matches = c.exps.filter((e) => e.s.includes(tag)).length / c.exps.length;
    let boost = 0;
    if (style === 'adventure' && c.tags.some((t) => ['adventure', 'hiking', 'desert', 'mountains'].includes(t))) boost = 0.25;
    if (style === 'luxury' && c.tags.includes('luxury')) boost = 0.25;
    if (style === 'family' && c.tags.includes('family')) boost = 0.25;
    if (style === 'cultural' && c.tags.some((t) => ['culture', 'history'].includes(t))) boost = 0.25;
    return matches * 0.6 + boost;
  }
  function seasonFactor(c, m) {
    const k = c.months[m];
    return k <= 1 ? 0.25 : k === 2 ? 0.6 : k === 3 ? 0.9 : 1;
  }
  function score(c, o) {
    return (styleScore(c, o.style) + (c.weight / 5) * 0.25) * seasonFactor(c, o.month);
  }

  /* ── choose, order, allocate ── */
  // shortest visiting order (brute force: at most 7 stops) and its length in hours
  function tour(ids, o) {
    const start = o.arrive;
    const free = ids.filter((id) => id !== start);
    const fixedFirst = ids.includes(start);
    let best = null; let bestCost = Infinity;
    const perm = (arr, cur) => {
      if (!arr.length) {
        const path = fixedFirst ? [start, ...cur] : cur;
        if (!path.length) { best = []; bestCost = 0; return; }
        let cost = fixedFirst ? 0 : dist[start][path[0]];
        for (let i = 1; i < path.length; i++) cost += dist[path[i - 1]][path[i]];
        if (o.loop) cost += dist[path[path.length - 1]][start];
        else if (!AIRPORT.has(path[path.length - 1])) cost += 8; // open trips should end where you can fly from
        if (cost < bestCost) { bestCost = cost; best = path; }
        return;
      }
      for (let i = 0; i < arr.length; i++) perm([...arr.slice(0, i), ...arr.slice(i + 1)], [...cur, arr[i]]);
    };
    perm(free, []);
    return { path: best, cost: bestCost };
  }

  function chooseStops(o) {
    const pace = PACE[o.pace];
    const maxN = Math.min(7, o.days);
    const minN = o.days >= 4 ? 2 : 1;
    const n = Math.max(minN, Math.min(maxN, Math.round(o.days / pace)));
    const chosen = [];
    if (byId[o.arrive]) chosen.push(o.arrive);
    // places asked for (threads, "plan a trip here") keep their order, saved places come next
    const saved = [...(o.saved || [])].filter((id) => byId[id]).sort((a, b) => score(byId[b], o) - score(byId[a], o));
    const wanted = [...new Set([...(o.must || []), ...saved])].filter((id) => byId[id] && !chosen.includes(id));
    wanted.forEach((id) => { if (chosen.length < n) chosen.push(id); });
    // add the place with the best score per extra hour on the road
    while (chosen.length < n) {
      const base = tour(chosen, o).cost;
      let best = null; let bestV = -Infinity;
      DEST.forEach((c) => {
        if (chosen.includes(c.id)) return;
        const extra = tour([...chosen, c.id], o).cost - base;
        const v = score(c, o) - 0.055 * extra;
        if (v > bestV) { bestV = v; best = c.id; }
      });
      if (!best) break;
      chosen.push(best);
    }
    return chosen;
  }

  function orderStops(ids, o) { return tour(ids, o).path; }

  function allocate(order, o, legsIn) {
    const n = order.length;
    const w = order.map((id) => {
      const c = byId[id];
      let x = c.stay;
      if (o.style === 'adventure' && ['toubkal', 'merzouga'].includes(id)) x *= 1.3;
      if (o.style === 'family' && id === 'agadir') x *= 1.2;
      if (o.style === 'luxury' && id === 'marrakech') x *= 1.2;
      return x * (0.6 + 0.4 * seasonFactor(c, o.month));
    });
    const sum = w.reduce((a, b) => a + b, 0);
    const raw = w.map((x) => (o.days * x) / sum);
    const days = raw.map((r) => Math.max(1, Math.floor(r)));
    let diff = o.days - days.reduce((a, b) => a + b, 0);
    const frac = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]);
    let k = 0;
    while (diff > 0) { days[frac[k % n][1]]++; diff--; k++; }
    while (diff < 0) { const i = days.indexOf(Math.max(...days)); if (days[i] > 1) { days[i]--; diff++; } else break; }
    // a long drive deserves a second day in the place you arrive at
    for (let i = 0; i < n; i++) {
      if (days[i] === 1 && legsIn[i] && legsIn[i].h >= 4.5) {
        const j = days.indexOf(Math.max(...days));
        if (days[j] > 2) { days[j]--; days[i]++; }
      }
    }
    return days;
  }

  // what the chosen threads suggest here comes first, then what suits the travel style
  function pickExps(c, o) {
    const tag = STYLE_TAG[o.style];
    const fromThreads = o.threads.map((id) => { const t = ME.threads.byId[id]; const s = t && t.stops.find((x) => x.id === c.id); return s ? { t: s.d, thread: id } : null; }).filter(Boolean);
    return [...fromThreads, ...c.exps.filter((e) => e.s.includes(tag)), ...c.exps.filter((e) => !e.s.includes(tag))];
  }

  /* ── build the whole plan ── */
  function build(o) {
    o = Object.assign({ style: 'cultural', days: 7, month: new Date().getMonth(), arrive: 'marrakech', budget: 1, pace: 1, loop: true, saved: [], must: [], threads: [] }, o);
    o.days = Math.max(3, Math.min(14, +o.days));
    const ids = chooseStops(o);
    const order = orderStops(ids, o);
    const hub = byId[o.arrive] ? null : o.arrive;
    const legsIn = order.map((id, i) => (i === 0 ? (hub ? leg(hub, id) : null) : leg(order[i - 1], id)));
    const last = order[order.length - 1];
    const endLeg = o.loop && last !== o.arrive ? leg(last, o.arrive) : null;
    const alloc = allocate(order, o, legsIn);

    const stops = []; let dayNo = 1;
    order.forEach((id, i) => {
      const c = byId[id];
      const days = [];
      const pool = pickExps(c, o);
      let p = 0;
      for (let d = 0; d < alloc[i]; d++) {
        const isFirstTrip = dayNo === 1;
        const isLastTrip = dayNo === o.days;
        const travel = d === 0 ? legsIn[i] : null;
        const travelOut = isLastTrip ? endLeg : null;
        let slots = ['morning', 'afternoon'];
        if (travel && travel.h >= 1.5) slots = ['afternoon'];
        if (isFirstTrip && !travel) slots = ['afternoon'];
        if (isLastTrip) {
          if (travelOut && travelOut.h >= 4) slots = [];
          else if (travelOut && travelOut.h >= 1.5) slots = ['morning'];
          else slots = ['morning'];
        }
        const items = slots.map((s) => ({ slot: s, exp: pool[p] ? pool[p++] : null }));
        days.push({ n: dayNo++, dayInStop: d, travel, travelOut, items, arrival: isFirstTrip && !travel, depart: isLastTrip, dinner: !isLastTrip, dish: c.dish });
      }
      stops.push({ id, days, from: days[0].n, to: days[days.length - 1].n, leg: legsIn[i] });
    });

    // totals
    const legs = [...legsIn.filter(Boolean), ...(endLeg ? [endLeg] : [])];
    const km = legs.reduce((a, l) => a + l.km, 0);
    const hours = legs.reduce((a, l) => a + l.h, 0);
    const rate = [0.4, 0.8, 1.8][o.budget];
    const stay = stops.reduce((a, s) => a + s.days.length * byId[s.id].budget[o.budget], 0);
    const move = km * rate;
    const cost = { stay, move, total: stay + move };

    // season check
    const warnings = [];
    stops.forEach((s) => {
      const c = byId[s.id];
      if (c.months[o.month] <= 2) {
        const hi = c.highs[o.month];
        let kind = 'cold';
        if (hi >= 33) kind = 'hot';
        else if (c.id === 'toubkal') kind = 'snow';
        else if (c.id === 'chefchaouen') kind = 'rain';
        warnings.push({ kind, id: c.id });
      }
    });
    const longest = legs.reduce((a, l) => (l.h > (a ? a.h : 0) ? l : a), null);
    const avgHigh = stops.reduce((a, s) => a + byId[s.id].highs[o.month], 0) / stops.length;
    const pack = [avgHigh >= 30 ? 'hot' : avgHigh <= 18 ? 'cold' : 'mild'];
    if (stops.some((s) => s.id === 'chefchaouen') && [10, 11, 0, 1, 2].includes(o.month)) pack.push('rain');
    pack.push('shoes', 'mod');
    if (o.style === 'adventure' || stops.some((s) => ['toubkal', 'merzouga'].includes(s.id))) pack.push('trek');
    if (o.style === 'family') pack.push('kids');

    return { o, stops, hub, start: o.arrive, endLeg, legs, km, hours, cost, warnings, longest, pack };
  }

  /* ── presentation ── */
  const money = (mad) => ME.num(Math.round(mad / 50) * 50) + ' ' + ME.t('plan.unit.mad');
  const euro = (mad) => '≈ ' + ME.num(Math.round(mad / EUR / 10) * 10, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const esc = ME.esc;
  const nm = (id) => ME.loc(NODES[id].name);

  function legLine(l, key) {
    return '<div class="leg"><svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg><span><b>' + esc(ME.t(key, { city: nm(l.to) })) + '</b> ' + esc(ME.t('plan.driveInfo', { km: ME.num(l.km), time: ME.time(l.h) })) + '</span></div>';
  }

  function renderBody(plan) {
    const o = plan.o;
    const m = ME.month(o.month);
    const days = ME.plural('day', o.days);
    const places = ME.plural('place', plan.stops.length);
    // timeline
    const tl = plan.stops.map((s, i) => {
      const c = byId[s.id];
      const range = s.from === s.to ? ME.t('plan.dayOne', { a: ME.num(s.from) }) : ME.t('plan.dayRange', { a: ME.num(s.from), b: ME.num(s.to) });
      const head = '<div class="stop-head"><span class="stop-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<picture class="stop-thumb"><img src="images/cities/' + c.id + '-md.webp" alt="" loading="lazy" style="object-position:' + c.focus + '"></picture>' +
        '<div class="stop-title"><h4>' + esc(ME.loc(c.name)) + '</h4><p>' + esc(range) + '</p></div>' +
        '<button type="button" class="link-btn" data-open="' + c.id + '">' + esc(ME.t('map.open')) + '</button></div>';
      const lines = s.days.map((d) => {
        const rows = [];
        if (d.arrival) rows.push('<div class="slot slot-note"><dt>' + esc(ME.t('plan.l.arrive')) + '</dt><dd>' + esc(ME.t('plan.arrival', { city: nm(s.id) })) + '</dd></div>');
        d.items.forEach((it) => {
          const txt = it.exp ? ME.loc(it.exp.t) : ME.t('plan.free');
          const th = it.exp && it.exp.thread ? ME.threads.byId[it.exp.thread] : null;
          rows.push('<div class="slot' + (th ? ' slot-thread" style="--t:' + th.color : '') + '"><dt>' + esc(ME.t('plan.' + it.slot)) + '</dt><dd>' + esc(txt) + (th ? '<small>' + esc(ME.loc(th.name)) + '</small>' : '') + '</dd></div>');
        });
        if (d.dinner) rows.push('<div class="slot"><dt>' + esc(ME.t('plan.evening')) + '</dt><dd>' + esc(d.dayInStop === 0 ? ME.t('plan.dinner', { dish: ME.loc(d.dish) }) : ME.t('plan.ev' + ((d.dayInStop - 1) % 4))) + '</dd></div>');
        if (d.travelOut) rows.push('<div class="slot slot-leg"><dt>' + esc(ME.t('plan.l.drive')) + '</dt><dd>' + esc(ME.t('plan.driveTo', { city: nm(d.travelOut.to) })) + ' (' + esc(ME.t('plan.driveInfo', { km: ME.num(d.travelOut.km), time: ME.time(d.travelOut.h) })) + ')</dd></div>');
        if (d.depart) rows.push('<div class="slot slot-note"><dt>' + esc(ME.t('plan.l.depart')) + '</dt><dd>' + esc(ME.t('plan.depart', { city: nm(plan.o.loop ? plan.start : plan.stops[plan.stops.length - 1].id) })) + '</dd></div>');
        return '<li class="day"><b class="day-n">' + esc(ME.t('plan.day', { n: ME.num(d.n) })) + '</b><dl>' + rows.join('') + '</dl></li>';
      }).join('');
      let legHtml = '';
      if (s.leg) legHtml = (i === 0 && plan.hub ? '<div class="leg leg-hub"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg><span>' + esc(ME.t('plan.hub', { city: nm(plan.hub) })) + '</span></div>' : '') + legLine(s.leg, 'plan.driveTo');
      return '<li class="stop" id="stop-' + c.id + '" style="--c:' + c.color + '">' + legHtml + head + '<ol class="days">' + lines + '</ol></li>';
    }).join('');

    // side
    const warn = plan.warnings.map((w) => '<li class="warn">' + esc(ME.t('plan.w.' + w.kind, { city: nm(w.id), month: m })) + '</li>').join('');
    const longLi = plan.longest && plan.longest.h >= 4.5 ? '<li>' + esc(ME.t('plan.w.long', { a: nm(plan.longest.from), b: nm(plan.longest.to), time: ME.time(plan.longest.h) })) + '</li>' : '';
    const ok = !plan.warnings.length ? '<li class="good">' + esc(ME.t('plan.w.ok', { month: m })) + '</li>' : '';
    const pack = plan.pack.map((k) => '<li>' + esc(ME.t('plan.pk.' + k)) + '</li>').join('');
    const c = plan.cost;

    return '<div class="plan-boxes">' +
      '<section class="box"><h4>' + esc(ME.t('plan.budgetTitle')) + '</h4><table class="cost"><tbody>' +
      '<tr><th scope="row">' + esc(ME.t('plan.bStay')) + '</th><td>' + money(c.stay) + '</td></tr>' +
      '<tr><th scope="row">' + esc(ME.t('plan.bMove')) + '</th><td>' + money(c.move) + '</td></tr>' +
      '<tr class="total"><th scope="row">' + esc(ME.t('plan.bTotal')) + '</th><td>' + money(c.total) + '<small>' + euro(c.total) + '</small></td></tr>' +
      '</tbody></table><p class="note">' + esc(ME.t('plan.bNote')) + '</p></section>' +
      '<section class="box"><h4>' + esc(ME.t('plan.checkTitle')) + '</h4><ul class="checks">' + warn + ok + longLi + '</ul></section>' +
      '<section class="box"><h4>' + esc(ME.t('plan.packTitle')) + '</h4><ul class="checks plain">' + pack + '</ul></section>' +
      '</div><ol class="timeline">' + tl + '</ol>';
  }

  /* ── the rug: a woven summary of the trip (js/rug.js) ── */
  function rugInfo(plan) {
    return {
      title: ME.list([ME.plural('day', plan.o.days), ME.plural('place', plan.stops.length)]),
      sub: ME.month(plan.o.month) + ' : ' + ME.t('plan.statKm', { km: ME.num(plan.km) }) + ', ' + ME.t('plan.statH', { h: ME.time(plan.hours) }),
      stops: plan.stops.map((s) => ({ name: nm(s.id), color: byId[s.id].color, days: ME.plural('day', s.days.length) })),
    };
  }
  let art = null;
  function drawRug(plan, animate) {
    art = ME.rug.paint(plan, byId, plan.o.threads.map((id) => ME.threads.byId[id].color));
    const cv = document.getElementById('rugCanvas');
    ME.rug.show(cv, art, animate);
    cv.setAttribute('aria-label', ME.t('rug.aria', { list: ME.list(plan.stops.map((s) => nm(s.id) + ' ' + ME.plural('day', s.days.length))) }));
    document.getElementById('rugLabels').innerHTML = art.bands.map((b) =>
      '<li style="top:' + (b.top * 100).toFixed(2) + '%;height:' + ((b.bottom - b.top) * 100).toFixed(2) + '%;--c:' + byId[b.id].color + '"><a href="#stop-' + b.id + '"><b>' + esc(nm(b.id)) + '</b><span>' + esc(ME.plural('day', b.days)) + '</span></a></li>').join('');
  }
  function saveRug() {
    if (!art) return;
    const go = () => ME.rug.poster(art, rugInfo(P.state)).toBlob((blob) => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'morocco-explorer-tapis.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      ME.toast(ME.t('rug.saved'));
    }, 'image/png');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }

  /* ── UI ── */
  const P = (ME.plan = { build, leg, state: null, must: [], threads: [] });
  let mapApi = null; let routeGroup = null; let els = null;

  function readForm() {
    return {
      style: (document.querySelector('#styleGrid [aria-checked="true"]') || {}).dataset?.style || 'cultural',
      days: +els.days.value, month: +els.month.value, arrive: els.arrive.value,
      budget: +(document.querySelector('input[name=budget]:checked') || { value: 1 }).value,
      pace: +(document.querySelector('input[name=pace]:checked') || { value: 1 }).value,
      loop: els.loop.checked,
      saved: els.useSaved.checked ? [...ME.state.saved] : [],
      must: [...P.must], threads: [...P.threads],
    };
  }

  function renderHead(plan) {
    const head = ME.list([ME.plural('day', plan.o.days), ME.plural('place', plan.stops.length)]);
    els.title.textContent = head;
    els.woven.innerHTML = plan.o.threads.map((id) => { const t = ME.threads.byId[id]; return '<span style="--c:' + t.color + '">' + esc(ME.loc(t.name)) + '</span>'; }).join('');
    els.woven.hidden = !plan.o.threads.length;
    els.stats.innerHTML = '<span>' + esc(ME.t('plan.statKm', { km: ME.num(plan.km) })) + '</span><span>' + esc(ME.t('plan.statH', { h: ME.time(plan.hours) })) + '</span>';
  }

  function drawRoute(plan) {
    const L = window.L;
    if (!mapApi) {
      mapApi = ME.map.create(els.map, { scroll: false });
      routeGroup = L.featureGroup().addTo(mapApi.map);
    }
    routeGroup.clearLayers();
    const pts = [];
    if (plan.hub) pts.push(NODES[plan.hub].coords);
    plan.stops.forEach((s) => pts.push(byId[s.id].coords));
    if (plan.endLeg) pts.push(NODES[plan.endLeg.to].coords);
    const casing = L.polyline(pts, { color: '#14133F', weight: 7, opacity: 0.9, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(routeGroup);
    const line = L.polyline(pts, { color: '#F4B41F', weight: 3.5, opacity: 1, lineCap: 'round', lineJoin: 'round', interactive: false, className: 'route-line' }).addTo(routeGroup);
    if (plan.hub) ME.map.hubPin(D.HUBS[plan.hub]).addTo(routeGroup);
    plan.stops.forEach((s, i) => {
      const c = byId[s.id];
      ME.map.pin(c, { num: i + 1 }).on('click', () => ME.openDest(c.id)).addTo(routeGroup);
    });
    mapApi.map.invalidateSize();
    mapApi.fit(L.latLngBounds(pts), els.map.clientWidth < 520 ? [96, 44] : [56, 60]);
    mapApi.relabel();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = line.getElement();
    if (el && !reduce && el.getTotalLength) {
      const len = el.getTotalLength();
      el.style.strokeDasharray = len; el.style.strokeDashoffset = len;
      el.getBoundingClientRect();
      el.style.transition = 'stroke-dashoffset 1s ease';
      el.style.strokeDashoffset = 0;
      setTimeout(() => { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; el.style.transition = ''; }, 1150);
    }
  }

  function update(fromUser) {
    const o = readForm();
    els.daysOut.textContent = ME.plural('day', o.days);
    els.savedN.textContent = ME.num(ME.state.saved.size);
    els.savedWrap.hidden = ME.state.saved.size === 0;
    const plan = build(o);
    P.state = plan;
    renderHead(plan);
    els.body.innerHTML = renderBody(plan);
    drawRoute(plan);
    drawRug(plan, fromUser === true);
    try { localStorage.setItem('me.plan', JSON.stringify({ style: o.style, days: o.days, month: o.month, arrive: o.arrive, budget: o.budget, pace: o.pace, loop: o.loop })); } catch (e) { /* ignore */ }
    renderMust();
    if (fromUser) history.replaceState(null, '', shareUrl(o));
  }

  function shareUrl(o) {
    const slim = { s: o.style, d: o.days, m: o.month, a: o.arrive, b: o.budget, p: o.pace, l: o.loop ? 1 : 0, v: [...new Set([...o.must, ...o.saved])], f: o.threads };
    const t = btoa(unescape(encodeURIComponent(JSON.stringify(slim))));
    return location.href.split('#')[0].split('?')[0] + '?t=' + t + (location.hash || '');
  }

  function fillStatic() {
    // style tiles
    const cur = (document.querySelector('#styleGrid [aria-checked="true"]') || {}).dataset?.style || P.initial.style;
    els.styles.innerHTML = STYLES.map((s) =>
      '<button type="button" role="radio" class="style-opt" data-style="' + s + '" aria-checked="' + (s === cur) + '"><b>' + esc(ME.t('plan.s.' + s)) + '</b><span>' + esc(ME.t('plan.s.' + s + '.d')) + '</span></button>').join('');
    // months and arrival
    const mv = els.month.value !== '' ? els.month.value : P.initial.month;
    els.month.innerHTML = Array.from({ length: 12 }, (_, i) => '<option value="' + i + '">' + esc(ME.month(i)) + '</option>').join('');
    els.month.value = mv;
    const av = els.arrive.value || P.initial.arrive;
    els.arrive.innerHTML = ['marrakech', 'casablanca', 'fes', 'agadir', 'rabat'].map((id) => '<option value="' + id + '">' + esc(nm(id)) + '</option>').join('');
    els.arrive.value = av;
    // segmented
    const seg = (name, key, sel) => [0, 1, 2].map((i) => '<label class="seg-opt"><input type="radio" name="' + name + '" value="' + i + '"' + (i === sel ? ' checked' : '') + '><span>' + esc(ME.t(key + i)) + '</span></label>').join('');
    const b = document.querySelector('input[name=budget]:checked'); const p = document.querySelector('input[name=pace]:checked');
    els.segBudget.innerHTML = seg('budget', 'plan.b.', b ? +b.value : P.initial.budget);
    els.segPace.innerHTML = seg('pace', 'plan.p.', p ? +p.value : P.initial.pace);
    // actions
    els.print.textContent = ME.t('plan.print'); els.copy.textContent = ME.t('plan.copy');
    document.getElementById('rugTitle').textContent = ME.t('rug.title');
    document.getElementById('rugSave').textContent = ME.t('rug.save');
    document.getElementById('rugLegend').innerHTML = [0, 1, 2, 3].map((i) => '<li class="rl-' + i + '">' + esc(ME.t('rug.l' + i)) + '</li>').join('');
    els.map.setAttribute('aria-label', ME.t('plan.mapAria'));
  }

  const closeIco = ' <svg class="ico" aria-hidden="true"><use href="#i-close"/></svg>';
  function renderMust() {
    const wrap = document.getElementById('pMustWrap');
    wrap.hidden = !P.must.length && !P.threads.length;
    document.getElementById('pMust').innerHTML =
      P.threads.map((id) => { const t = ME.threads.byId[id]; return '<button type="button" class="chip chip-thread" style="--c:' + t.color + '" data-unthread="' + id + '" aria-label="' + esc(ME.t('saved.remove') + ': ' + ME.loc(t.name)) + '">' + esc(ME.loc(t.name)) + closeIco + '</button>'; }).join('') +
      P.must.map((id) => '<button type="button" class="chip is-on" data-unmust="' + id + '" aria-label="' + esc(ME.t('saved.remove') + ': ' + nm(id)) + '">' + esc(nm(id)) + closeIco + '</button>').join('');
  }

  P.init = function () {
    const q = new URLSearchParams(location.search).get('t');
    let fromUrl = null;
    if (q) { try { fromUrl = JSON.parse(decodeURIComponent(escape(atob(q)))); } catch (e) { fromUrl = null; } }
    let store = null;
    try { store = JSON.parse(localStorage.getItem('me.plan') || 'null'); } catch (e) { store = null; }
    P.initial = Object.assign({ style: 'cultural', days: 7, month: new Date().getMonth(), arrive: 'marrakech', budget: 1, pace: 1, loop: true }, store || {});
    if (fromUrl) {
      P.initial = { style: fromUrl.s, days: fromUrl.d, month: fromUrl.m, arrive: fromUrl.a, budget: fromUrl.b, pace: fromUrl.p, loop: !!fromUrl.l };
      P.must = (fromUrl.v || []).filter((id) => byId[id]);
      P.threads = (fromUrl.f || []).filter((id) => ME.threads.byId[id]);
      if (P.threads.length) ME.threads.active = P.threads.slice(0, 3);
    }
    els = {
      styles: document.getElementById('styleGrid'), days: document.getElementById('pDays'), daysOut: document.getElementById('pDaysOut'),
      month: document.getElementById('pMonth'), arrive: document.getElementById('pArrive'),
      segBudget: document.getElementById('segBudget'), segPace: document.getElementById('segPace'),
      loop: document.getElementById('pLoop'), useSaved: document.getElementById('pSaved'), savedN: document.getElementById('pSavedN'), savedWrap: document.getElementById('pSavedWrap'),
      out: document.getElementById('planOut'),
    };
    els.out.innerHTML =
      '<div class="plan-top"><div><h3 id="planTitle"></h3><p class="plan-woven" id="planWoven" hidden></p><p class="plan-stats" id="planStats"></p></div>' +
      '<div class="plan-actions"><button type="button" class="btn btn-line" id="planPrint"></button><button type="button" class="btn btn-line" id="planCopy"></button></div></div>' +
      '<div class="plan-grid"><aside class="rug" aria-labelledby="rugTitle"><h4 id="rugTitle"></h4>' +
      '<div class="rug-view"><canvas id="rugCanvas" role="img"></canvas><ol class="rug-labels" id="rugLabels"></ol></div>' +
      '<ul class="rug-legend" id="rugLegend"></ul><button type="button" class="btn btn-ink btn-block" id="rugSave"></button></aside>' +
      '<div class="plan-main"><div class="plan-map" id="planMap" role="application"></div><div id="planBody"></div></div></div>';
    Object.assign(els, { title: document.getElementById('planTitle'), stats: document.getElementById('planStats'), map: document.getElementById('planMap'), body: document.getElementById('planBody'), print: document.getElementById('planPrint'), copy: document.getElementById('planCopy'), woven: document.getElementById('planWoven') });

    els.days.value = P.initial.days; els.loop.checked = !!P.initial.loop;
    els.month.value = ''; els.arrive.value = '';
    fillStatic();

    els.styles.addEventListener('click', (e) => {
      const b = e.target.closest('.style-opt'); if (!b) return;
      els.styles.querySelectorAll('.style-opt').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      update(true);
    });
    ['input', 'change'].forEach((ev) => document.getElementById('planForm').addEventListener(ev, (e) => { if (e.target.closest('#styleGrid')) return; update(true); }));
    document.getElementById('pMust').addEventListener('click', (e) => {
      const m = e.target.closest('[data-unmust]'); const t = e.target.closest('[data-unthread]');
      if (m) P.must = P.must.filter((x) => x !== m.dataset.unmust);
      else if (t) {
        P.threads = P.threads.filter((x) => x !== t.dataset.unthread);
        const gone = ME.threads.byId[t.dataset.unthread].stops.map((x) => x.id); const still = ME.threads.places(P.threads).map((x) => x.id);
        P.must = P.must.filter((id) => !gone.includes(id) || still.includes(id));
      } else return;
      update(true);
    });
    document.getElementById('rugSave').addEventListener('click', saveRug);
    els.print.addEventListener('click', () => window.print());
    els.copy.addEventListener('click', () => {
      const url = shareUrl(readForm());
      const done = () => ME.toast(ME.t('plan.copied'));
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, done);
      else { ME.copyFallback(url); done(); }
    });

    ME.on(() => { fillStatic(); update(); });
    update();
  };

  /* Called from the rest of the page */
  const FLY = ['marrakech', 'fes', 'agadir', 'rabat'];
  // enough days for every place, plus the arrival city when the thread has no airport
  P.suggestDays = (places) => {
    const n = places.length + (places.some((id) => FLY.includes(id)) ? 0 : 1);
    return Math.max(4, Math.min(14, Math.ceil((n - 0.5) * PACE[els ? readForm().pace : 1])));
  };
  P.weave = (threads, places) => {
    P.threads = [...threads]; P.must = [...places];
    els.days.value = P.suggestDays(places);
    // land where the whole route is shortest
    const o = { ...readForm(), loop: false };
    const airports = FLY.filter((id) => places.includes(id));
    let best = airports[0] || 'marrakech'; let cost = Infinity;
    (airports.length ? airports : FLY).forEach((id) => { const ids = [...new Set([id, ...places])].slice(0, 7); const c = tour(ids, { ...o, arrive: id }).cost; if (c < cost) { cost = c; best = id; } });
    els.arrive.value = best; els.loop.checked = false;
    update(true); ME.go('planOut'); ME.toast(ME.t('th.woven'));
  };
  P.refresh = () => { if (els) update(); };
  P.addMust = (ids, style) => {
    ids.forEach((id) => { if (byId[id] && !P.must.includes(id)) P.must.push(id); });
    if (style) {
      const b = els.styles.querySelector('[data-style="' + style + '"]');
      if (b) els.styles.querySelectorAll('.style-opt').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    }
    update(true);
  };
})();
