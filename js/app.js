/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v2 — page behaviour
   ═══════════════════════════════════════════════════════════ */
(function () {
  const ME = window.ME;
  const D = window.ME_DATA;
  const DEST = D.DESTINATIONS;
  const byId = Object.fromEntries(DEST.map((d) => [d.id, d]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nm = (id) => ME.loc(byId[id].name);

  /* ── state ── */
  let savedList = [];
  try { savedList = JSON.parse(localStorage.getItem('me.saved') || '[]').filter((id) => byId[id]); } catch (e) { savedList = []; }
  ME.state = { saved: new Set(savedList), filters: new Set(), month: null, door: 'merzouga' };

  ME.toast = (msg) => {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(ME.toast._t); ME.toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  };
  ME.go = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); };

  /* ═════════ SAVED ═════════ */
  function persistSaved() { try { localStorage.setItem('me.saved', JSON.stringify([...ME.state.saved])); } catch (e) { /* ignore */ } }
  function toggleSave(id) {
    const s = ME.state.saved;
    if (s.has(id)) s.delete(id); else s.add(id);
    persistSaved(); syncSaved();
  }
  function syncSaved() {
    const n = ME.state.saved.size;
    $('#savedCount').textContent = ME.num(n);
    $('#savedBtn').classList.toggle('has', n > 0);
    $$('[data-save]').forEach((b) => {
      const on = ME.state.saved.has(b.dataset.save);
      b.setAttribute('aria-pressed', String(on));
      if (b.classList.contains('tile-save')) b.setAttribute('aria-label', ME.t(on ? 'card.unsave' : 'card.save', { name: nm(b.dataset.save) }));
      const lab = $('.save-text', b); if (lab) lab.textContent = ME.t(on ? 'drawer.saved' : 'drawer.save');
    });
    if (!$('#savedDrawer').hidden) renderSaved();
    if (ME.plan) ME.plan.refresh();
  }

  /* ═════════ DRAWERS ═════════ */
  let lastFocus = null; let openDrawer = null; let drawerId = null;
  function showDrawer(el) {
    closeDrawer(true);
    lastFocus = document.activeElement;
    el.hidden = false; $('#scrim').hidden = false;
    document.body.classList.add('lock');
    requestAnimationFrame(() => { el.classList.add('open'); $('#scrim').classList.add('open'); });
    openDrawer = el;
    setTimeout(() => el.focus({ preventScroll: true }), 30);
  }
  function closeDrawer(instant) {
    const el = openDrawer; if (!el) return;
    openDrawer = null; drawerId = null;
    el.classList.remove('open'); $('#scrim').classList.remove('open');
    document.body.classList.remove('lock');
    const done = () => { if (!openDrawer) { el.hidden = true; $('#scrim').hidden = true; } };
    if (instant || reduceMotion()) done(); else setTimeout(done, 340);
    if (lastFocus && lastFocus.focus && !instant) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', (e) => {
    if (!openDrawer) return;
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (e.key === 'Tab') {
      const f = $$('a[href], button:not([disabled]), select, input, [tabindex="0"]', openDrawer).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === openDrawer)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $('#scrim').addEventListener('click', () => closeDrawer());

  function monthBars(c, label) {
    const narrow = ME.lang !== 'ar';
    return '<div class="mbars" role="img" aria-label="' + esc(label) + '">' + c.months.map((v, i) =>
      '<div class="mbar' + (ME.state.month === i ? ' is-m' : '') + '" style="--h:' + (v * 20) + '%;--a:' + (0.3 + v * 0.14).toFixed(2) + '" title="' + esc(ME.month(i)) + '">' +
      '<span class="mb-t">' + c.highs[i] + '°</span><span class="mb-track"><i></i></span><span class="mb-m">' + esc(ME.month(i, narrow ? 'narrow' : 'short')) + '</span></div>').join('') + '</div>';
  }

  function renderDrawer(id) {
    const c = byId[id]; if (!c) return;
    drawerId = id;
    const el = $('#drawer');
    const on = ME.state.saved.has(id);
    const best = c.months.map((v, i) => (v >= 4 ? ME.month(i) : null)).filter(Boolean);
    const things = c.exps.slice(0, 5).map((e) => '<li>' + esc(ME.loc(e.t)) + '</li>').join('');
    el.style.setProperty('--c', c.color);
    el.innerHTML =
      '<div class="drawer-bar"><button type="button" class="icon-btn" data-close aria-label="' + esc(ME.t('drawer.close')) + '"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button></div>' +
      '<div class="drawer-scroll">' +
      '<div class="d-hero"><div class="d-arch"><img src="images/cities/' + c.id + '-lg.webp" alt="" style="object-position:' + c.focus + '"></div>' +
      '<div class="d-title"><span class="tag" style="--c:' + c.color + '">' + esc(ME.t('type.' + c.type)) + '</span>' +
      '<h2 id="drawerTitle">' + esc(ME.loc(c.name)) + '</h2><p class="d-tagline">' + esc(ME.loc(c.tagline)) + '</p></div></div>' +
      '<p class="d-desc">' + esc(ME.loc(c.desc)) + '</p>' +
      '<div class="d-actions"><button type="button" class="btn btn-ink" data-save="' + id + '" aria-pressed="' + on + '"><svg class="ico" aria-hidden="true"><use href="#i-heart"/></svg><span class="save-text">' + esc(ME.t(on ? 'drawer.saved' : 'drawer.save')) + '</span></button>' +
      '<button type="button" class="btn btn-cobalt" data-plan="' + id + '">' + esc(ME.t('drawer.planHere')) + '</button>' +
      '<button type="button" class="btn btn-line" data-map="' + id + '"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>' + esc(ME.t('drawer.onMap')) + '</button></div>' +
      '<dl class="d-facts"><div><dt>' + esc(ME.t('drawer.stay')) + '</dt><dd>' + esc(ME.plural('day', c.stay)) + '</dd></div>' +
      '<div><dt>' + esc(ME.t('drawer.budget')) + '</dt><dd>' + ME.num(c.budget[1]) + ' ' + esc(ME.t('plan.unit.mad')) + '<small>' + esc(ME.t('drawer.perDay')) + '</small></dd></div>' +
      '<div><dt>' + esc(ME.t('drawer.access')) + '</dt><dd class="plain">' + esc(ME.loc(c.access)) + '</dd></div></dl>' +
      '<section class="d-sec"><h3>' + esc(ME.t('drawer.season')) + '</h3>' + monthBars(c, ME.t('drawer.season') + ': ' + ME.list(best)) + '<p class="note">' + esc(ME.t('drawer.tempNote')) + '</p></section>' +
      '<section class="d-sec"><h3>' + esc(ME.t('drawer.things')) + '</h3><ul class="star-list">' + things + '</ul></section>' +
      '<div class="d-two"><section class="d-sec"><h3>' + esc(ME.t('drawer.eat')) + '</h3><p><b>' + esc(ME.loc(c.dish)) + '.</b> ' + esc(ME.loc(c.dishDesc)) + '</p></section>' +
      '<section class="d-sec"><h3>' + esc(ME.t('drawer.tip')) + '</h3><p>' + esc(ME.loc(c.tip)) + '</p></section></div>' +
      '<section class="d-sec"><h3>' + esc(ME.t('drawer.near')) + '</h3><p>' + esc(ME.loc(c.near)) + '</p></section>' +
      '</div>';
  }
  ME.openDest = (id) => { if (!byId[id]) return; renderDrawer(id); showDrawer($('#drawer')); drawerId = id; $('.drawer-scroll', $('#drawer')).scrollTop = 0; };

  function renderSaved() {
    const el = $('#savedDrawer');
    const ids = [...ME.state.saved];
    const list = ids.length
      ? '<ul class="saved-list">' + ids.map((id) => { const c = byId[id]; return '<li style="--c:' + c.color + '"><button type="button" class="saved-open" data-open="' + id + '"><img src="images/cities/' + id + '-md.webp" alt="" style="object-position:' + c.focus + '"><span><b>' + esc(ME.loc(c.name)) + '</b><small>' + esc(ME.loc(c.tagline)) + '</small></span></button><button type="button" class="icon-btn" data-save="' + id + '" aria-label="' + esc(ME.t('saved.remove') + ': ' + ME.loc(c.name)) + '"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button></li>'; }).join('') + '</ul>'
      : '<p class="empty">' + esc(ME.t('saved.empty')) + '</p>';
    const cta = ids.length ? '<button type="button" class="btn btn-cobalt btn-block" data-plan-saved>' + esc(ME.t('saved.plan')) + '</button>' : '<button type="button" class="btn btn-ink btn-block" data-browse>' + esc(ME.t('saved.browse')) + '</button>';
    el.innerHTML = '<div class="drawer-bar"><h2 id="savedTitle">' + esc(ME.t('saved.title')) + '</h2><button type="button" class="icon-btn" data-close aria-label="' + esc(ME.t('drawer.close')) + '"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button></div><div class="drawer-scroll">' + list + cta + '</div>';
  }
  $('#savedBtn').addEventListener('click', () => { renderSaved(); showDrawer($('#savedDrawer')); });

  /* ═════════ GLOBAL CLICKS ═════════ */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const open = t.closest('[data-open]');
    if (open) { e.preventDefault(); ME.openDest(open.dataset.open); return; }
    const sv = t.closest('[data-save]');
    if (sv) { toggleSave(sv.dataset.save); return; }
    if (t.closest('[data-close]')) { closeDrawer(); return; }
    const pl = t.closest('[data-plan]');
    if (pl) { closeDrawer(true); ME.plan.addMust([pl.dataset.plan]); ME.go('planner'); return; }
    if (t.closest('[data-plan-saved]')) { closeDrawer(true); ME.plan.refresh(); ME.go('planner'); return; }
    if (t.closest('[data-browse]')) { closeDrawer(true); ME.go('explore'); return; }
    const mp = t.closest('[data-map]');
    if (mp) { closeDrawer(true); ME.go('map'); setTimeout(() => ME.mapFocus(mp.dataset.map), reduceMotion() ? 0 : 450); return; }
    const lang = t.closest('[data-lang]');
    if (lang) { ME.setLang(lang.dataset.lang); return; }
    if (t.closest('.nav-links a')) closeNav();
  });

  /* ═════════ NAV ═════════ */
  const nav = $('#nav'); const burger = $('#burger');
  function closeNav() { nav.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', () => { const o = nav.classList.toggle('nav-open'); burger.setAttribute('aria-expanded', String(o)); });
  const sections = ['explore', 'map', 'planner', 'quiz', 'guide', 'numbers'].map((id) => document.getElementById(id));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) $$('.nav-links a').forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => s && io.observe(s));
  }

  /* ═════════ HERO DOORS ═════════ */
  function renderDoors() {
    const wrap = $('#doors');
    wrap.innerHTML = DEST.map((c) => {
      const act = ME.state.door === c.id;
      return '<div class="door' + (act ? ' is-active' : '') + '" role="listitem" data-id="' + c.id + '" style="--c:' + c.color + '">' +
        '<img src="images/cities/' + c.id + '-lg.webp" alt="" style="object-position:' + c.focus + '" decoding="async">' +
        '<span class="door-tint"></span>' +
        '<button type="button" class="door-pick" aria-expanded="' + act + '" aria-label="' + esc(ME.loc(c.name)) + '"></button>' +
        '<span class="door-vert" aria-hidden="true">' + esc(ME.loc(c.name)) + '</span>' +
        '<div class="door-info"><h2 class="door-name">' + esc(ME.loc(c.name)) + '</h2><p>' + esc(ME.loc(c.tagline)) + '</p>' +
        '<button type="button" class="btn btn-saffron btn-sm" data-open="' + c.id + '">' + esc(ME.t('hero.open')) + '</button></div></div>';
    }).join('');
  }
  function setDoor(id) {
    if (ME.state.door === id) return;
    ME.state.door = id;
    $$('.door').forEach((d) => { const a = d.dataset.id === id; d.classList.toggle('is-active', a); $('.door-pick', d).setAttribute('aria-expanded', String(a)); });
  }
  $('#doors').addEventListener('click', (e) => { const p = e.target.closest('.door-pick'); if (p) setDoor(p.closest('.door').dataset.id); });
  let hoverT = null;
  $('#doors').addEventListener('mouseover', (e) => {
    if (!window.matchMedia('(hover: hover) and (min-width: 861px)').matches) return;
    const d = e.target.closest('.door'); if (!d) return;
    clearTimeout(hoverT); hoverT = setTimeout(() => setDoor(d.dataset.id), 90);
  });
  $('#doors').addEventListener('mouseleave', () => clearTimeout(hoverT));
  $('#doors').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const picks = $$('.door-pick'); const i = picks.indexOf(document.activeElement); if (i < 0) return;
    const rtl = document.documentElement.dir === 'rtl';
    const next = picks[(i + (((e.key === 'ArrowRight') !== rtl) ? 1 : -1) + picks.length) % picks.length];
    next.focus(); setDoor(next.closest('.door').dataset.id);
  });

  /* ═════════ EXPLORE ═════════ */
  function renderChips() {
    $('#chips').innerHTML = D.INTERESTS.map(([k, label]) =>
      '<button type="button" class="chip' + (ME.state.filters.has(k) ? ' is-on' : '') + '" data-filter="' + k + '" aria-pressed="' + ME.state.filters.has(k) + '">' + esc(ME.loc(label)) + '</button>').join('');
  }
  function renderMonthPick() {
    const any = '<button type="button" class="mchip' + (ME.state.month === null ? ' is-on' : '') + '" data-month="" aria-pressed="' + (ME.state.month === null) + '">' + esc(ME.t('explore.any')) + '</button>';
    $('#monthPick').innerHTML = any + Array.from({ length: 12 }, (_, i) =>
      '<button type="button" class="mchip' + (ME.state.month === i ? ' is-on' : '') + '" data-month="' + i + '" aria-pressed="' + (ME.state.month === i) + '" aria-label="' + esc(ME.month(i)) + '">' + esc(ME.month(i, 'short')) + '</button>').join('');
  }
  $('#chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    const k = b.dataset.filter;
    if (ME.state.filters.has(k)) ME.state.filters.delete(k); else ME.state.filters.add(k);
    renderChips(); renderTiles();
  });
  $('#monthPick').addEventListener('click', (e) => {
    const b = e.target.closest('[data-month]'); if (!b) return;
    ME.state.month = b.dataset.month === '' ? null : +b.dataset.month;
    renderMonthPick(); renderTiles();
  });
  $('#resetFilters').addEventListener('click', () => { ME.state.filters.clear(); ME.state.month = null; renderChips(); renderMonthPick(); renderTiles(); });

  function renderTiles() {
    const act = [...ME.state.filters]; const m = ME.state.month;
    let list = DEST.map((c) => ({ c, k: act.filter((f) => c.tags.includes(f)).length, s: m === null ? 0 : c.months[m] }));
    if (act.length) list = list.filter((x) => x.k > 0);
    list.sort((a, b) => b.k - a.k || b.s - a.s || b.c.rating - a.c.rating);

    const count = ME.plural('place', list.length);
    const what = ME.list(act.map((k) => ME.loc(D.INTERESTS.find((i) => i[0] === k)[1])));
    let line;
    if (!list.length) line = ME.t('explore.none');
    else if (act.length && m !== null) line = ME.t('explore.rBoth', { count, what, month: ME.month(m) });
    else if (act.length) line = ME.t('explore.rInt', { count, what });
    else if (m !== null) line = ME.t('explore.rMonth', { count, month: ME.month(m) });
    else line = ME.t('explore.rAll', { count });
    $('#resultLine').textContent = line;
    $('#resetFilters').hidden = !(act.length || m !== null);

    $('#tiles').innerHTML = list.map(({ c, k, s }) => {
      const on = ME.state.saved.has(c.id);
      const best = c.months.map((v, i) => (v >= 4 ? ME.month(i, 'short') : null)).filter(Boolean);
      const strip = c.months.map((v, i) => '<i class="' + (m === i ? 'is-m' : '') + '" style="--a:' + (0.12 + (v - 1) * 0.22).toFixed(2) + '"></i>').join('');
      const badge = m !== null ? '<span class="tile-badge c' + s + '">' + esc(ME.t('comfort.' + s, { m: ME.month(m) })) + '</span>' : '';
      const match = act.length ? '<span class="tile-match">' + esc(ME.t('explore.matchOf', { k: ME.num(k), n: ME.num(act.length) })) + '</span>' : '';
      return '<article class="tile" style="--c:' + c.color + '">' +
        '<button type="button" class="tile-save" data-save="' + c.id + '" aria-pressed="' + on + '" aria-label="' + esc(ME.t(on ? 'card.unsave' : 'card.save', { name: ME.loc(c.name) })) + '"><svg class="ico" aria-hidden="true"><use href="#i-heart"/></svg></button>' +
        '<button type="button" class="tile-open" data-open="' + c.id + '" aria-label="' + esc(ME.t('card.open', { name: ME.loc(c.name) })) + '">' +
        '<span class="tile-photo"><img src="images/cities/' + c.id + '-md.webp" alt="" loading="lazy" style="object-position:' + c.focus + '">' + badge + '</span>' +
        '<span class="tile-body"><span class="tile-row"><span class="tile-name">' + esc(ME.loc(c.name)) + '</span><span class="tile-rate"><svg class="ico" aria-hidden="true"><use href="#i-star"/></svg>' + ME.num(c.rating, { minimumFractionDigits: 1 }) + '</span></span>' +
        '<span class="tile-tag">' + esc(ME.loc(c.tagline)) + '</span>' +
        '<span class="tile-strip" role="img" aria-label="' + esc(ME.t('drawer.season') + ': ' + ME.list(best)) + '">' + strip + '</span>' +
        '<span class="tile-foot"><span class="tag" style="--c:' + c.color + '">' + esc(ME.t('type.' + c.type)) + '</span>' + match + '</span></span></button></article>';
    }).join('');
  }

  /* ═════════ MAP ═════════ */
  let mapApi = null; let pins = null; let driveLine = null; const markerById = {};
  function mapOptions() {
    return DEST.map((c) => '<option value="' + c.id + '">' + esc(ME.loc(c.name)) + '</option>').join('') + '<option value="casablanca">' + esc(ME.loc(D.HUBS.casablanca.name)) + '</option>';
  }
  function renderMapList() {
    $('#mapList').innerHTML = DEST.map((c) => '<li><button type="button" data-flyto="' + c.id + '" style="--c:' + c.color + '"><span class="dot"></span><span class="nm">' + esc(ME.loc(c.name)) + '</span><span class="ty">' + esc(ME.t('type.' + c.type)) + '</span></button></li>').join('');
    const f = $('#driveFrom'); const t = $('#driveTo');
    const fv = f.value || 'marrakech'; const tv = t.value || 'merzouga';
    f.innerHTML = mapOptions(); t.innerHTML = mapOptions(); f.value = fv; t.value = tv;
  }
  function popupHtml(c) {
    return '<div class="pop" style="--c:' + c.color + '"><img src="images/cities/' + c.id + '-md.webp" alt="" style="object-position:' + c.focus + '"><div><b>' + esc(ME.loc(c.name)) + '</b><span>' + esc(ME.loc(c.tagline)) + '</span><button type="button" class="link-btn" data-open="' + c.id + '">' + esc(ME.t('map.open')) + '</button></div></div>';
  }
  function drawPins() {
    pins.clearLayers();
    DEST.forEach((c) => {
      const m = ME.map.pin(c).bindPopup(popupHtml(c), { closeButton: false, minWidth: 220, maxWidth: 260, className: 'door-popup' });
      m.addTo(pins); markerById[c.id] = m;
    });
  }
  function updateDrive(draw) {
    const a = $('#driveFrom').value; const b = $('#driveTo').value; const out = $('#driveOut');
    if (driveLine) { mapApi.map.removeLayer(driveLine); driveLine = null; }
    if (a === b) { out.textContent = ME.t('map.driveSame'); return; }
    const l = ME.plan.leg(a, b);
    const name = (id) => ME.loc((byId[id] || D.HUBS[id]).name);
    out.textContent = ME.t('map.driveOut', { a: name(a), b: name(b), km: ME.num(l.km), time: ME.time(l.h) });
    if (draw !== true) return;
    const pa = (byId[a] || D.HUBS[a]).coords; const pb = (byId[b] || D.HUBS[b]).coords;
    driveLine = window.L.polyline([pa, pb], { color: '#F4B41F', weight: 3, dashArray: '2 8', lineCap: 'round', interactive: false }).addTo(mapApi.map);
    mapApi.map.fitBounds(window.L.latLngBounds([pa, pb]), { padding: [70, 70], maxZoom: 7.5, animate: !reduceMotion() });
  }
  function initMap() {
    mapApi = ME.map.create($('#mapCanvas'), { scroll: false });
    pins = window.L.layerGroup().addTo(mapApi.map);
    mapApi.fit([[30.0, -10.6], [35.6, -3.2]], [10, 10]);
    renderMapList(); drawPins();
    $('#mapList').addEventListener('click', (e) => { const b = e.target.closest('[data-flyto]'); if (b) ME.mapFocus(b.dataset.flyto); });
    $('#driveFrom').addEventListener('change', () => updateDrive(true)); $('#driveTo').addEventListener('change', () => updateDrive(true));
    $('#streetToggle').addEventListener('change', (e) => mapApi.setStreet(e.target.checked));
    $('#mapCanvas').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) ME.openDest(b.dataset.open); });
    updateDrive();
    ME.on(() => { renderMapList(); drawPins(); mapApi.relabel(); updateDrive(!!driveLine); });
  }
  ME.mapFocus = (id) => {
    const c = byId[id]; if (!c || !mapApi) return;
    mapApi.map.flyTo(c.coords, 7.5, { duration: reduceMotion() ? 0 : 0.9 });
    setTimeout(() => markerById[id] && markerById[id].openPopup(), reduceMotion() ? 0 : 950);
  };

  /* ═════════ QUIZ ═════════ */
  const quiz = { i: 0, pts: {}, history: [] };
  function renderQuiz() {
    const box = $('#quizBox');
    if (quiz.i >= D.QUIZ.length) return renderQuizResult(box);
    const q = D.QUIZ[quiz.i];
    const prog = D.QUIZ.map((_, k) => '<i class="' + (k < quiz.i ? 'done' : k === quiz.i ? 'now' : '') + '"></i>').join('');
    box.innerHTML = '<div class="q-prog" aria-hidden="true">' + prog + '</div>' +
      '<p class="q-count">' + esc(ME.t('quiz.qn', { n: ME.num(quiz.i + 1), total: ME.num(D.QUIZ.length) })) + '</p>' +
      '<h3 class="q-text">' + esc(ME.loc(q.q)) + '</h3>' +
      '<div class="q-opts">' + q.o.map((o, k) => '<button type="button" class="q-opt" data-ans="' + k + '">' + esc(ME.loc(o[0])) + '</button>').join('') + '</div>' +
      (quiz.i > 0 ? '<button type="button" class="link-btn q-back" data-qback>' + esc(ME.t('quiz.back')) + '</button>' : '');
  }
  function quizResults() {
    const sc = DEST.map((c) => ({ c, s: Object.entries(quiz.pts).reduce((a, [k, v]) => a + (c.tags.includes(k) ? v : 0), 0) }));
    sc.sort((a, b) => b.s - a.s || b.c.rating - a.c.rating);
    return sc.slice(0, 3);
  }
  function quizStyle() {
    const p = (k) => quiz.pts[k] || 0;
    const s = { adventure: p('adventure') + p('hiking') + p('desert') + p('mountains'), luxury: p('luxury') * 1.5, family: p('family') + p('beaches') * 0.5, cultural: p('culture') + p('history') + p('traditions') + p('food') };
    return Object.entries(s).sort((a, b) => b[1] - a[1])[0][0];
  }
  function renderQuizResult(box) {
    const top = quizResults(); const max = top[0].s || 1;
    const first = top[0].c;
    box.innerHTML = '<h3 class="q-text">' + esc(ME.t('quiz.result')) + '</h3><div class="q-result">' +
      '<div class="qr-main" style="--c:' + first.color + '"><div class="d-arch"><img src="images/cities/' + first.id + '-lg.webp" alt="" style="object-position:' + first.focus + '"></div>' +
      '<div><p class="qr-rank">' + esc(ME.t('quiz.m1')) + '</p><h4>' + esc(ME.loc(first.name)) + '</h4><p>' + esc(ME.loc(first.desc)) + '</p>' +
      '<div class="qr-btns"><button type="button" class="btn btn-saffron" data-open="' + first.id + '">' + esc(ME.t('quiz.open', { name: ME.loc(first.name) })) + '</button>' +
      '<button type="button" class="btn btn-ghost" data-qplan="' + first.id + '">' + esc(ME.t('quiz.plan')) + '</button></div></div></div>' +
      '<ul class="qr-rest">' + top.slice(1).map((x, i) => '<li style="--c:' + x.c.color + '"><img src="images/cities/' + x.c.id + '-md.webp" alt="" style="object-position:' + x.c.focus + '"><div><p class="qr-rank">' + esc(ME.t('quiz.m' + (i + 2))) + '</p><b>' + esc(ME.loc(x.c.name)) + '</b><span class="qr-bar" style="--w:' + Math.round((x.s / max) * 100) + '%"></span></div><button type="button" class="btn btn-ghost btn-sm" data-open="' + x.c.id + '">' + esc(ME.t('map.open')) + '</button></li>').join('') + '</ul></div>' +
      '<button type="button" class="link-btn q-back" data-qreset>' + esc(ME.t('quiz.retake')) + '</button>';
  }
  $('#quizBox').addEventListener('click', (e) => {
    const a = e.target.closest('[data-ans]');
    if (a) {
      const o = D.QUIZ[quiz.i].o[+a.dataset.ans];
      Object.entries(o[1]).forEach(([k, v]) => { quiz.pts[k] = (quiz.pts[k] || 0) + v; });
      quiz.history.push(o[1]); quiz.i++; renderQuiz(); return;
    }
    if (e.target.closest('[data-qback]')) {
      const last = quiz.history.pop(); if (last) Object.entries(last).forEach(([k, v]) => { quiz.pts[k] -= v; });
      quiz.i = Math.max(0, quiz.i - 1); renderQuiz(); return;
    }
    if (e.target.closest('[data-qreset]')) { quiz.i = 0; quiz.pts = {}; quiz.history = []; renderQuiz(); return; }
    const p = e.target.closest('[data-qplan]');
    if (p) { ME.plan.addMust([p.dataset.qplan], quizStyle()); ME.go('planner'); }
  });

  /* ═════════ GUIDE ═════════ */
  function renderGuide() {
    $('#dishes').innerHTML = D.DISHES.map((d) => '<article class="dish" style="--c:' + byId[d.city].color + '"><h4>' + esc(ME.loc(d.name)) + '</h4><p>' + esc(ME.loc(d.desc)) + '</p><p class="dish-where">' + esc(ME.loc(d.where)) + '</p><button type="button" class="link-btn" data-open="' + d.city + '">' + esc(ME.t('guide.see', { city: nm(d.city) })) + '</button></article>').join('');
    $('#phrases').innerHTML = D.PHRASES.map((p, i) => '<li><span class="ph-ar" lang="ar" dir="rtl">' + p.ar + '</span><span class="ph-la">' + esc(p.la) + '</span><span class="ph-m">' + esc(ME.loc(p.m)) + '</span><button type="button" class="link-btn" data-copy="' + i + '">' + esc(ME.t('guide.copy')) + '</button></li>').join('');
    $('#tips').innerHTML = D.TIPS.map((t) => '<div><dt>' + esc(ME.loc(t.h)) + '</dt><dd>' + esc(ME.loc(t.p)) + '</dd></div>').join('');
  }
  $('#phrases').addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const txt = D.PHRASES[+b.dataset.copy].ar;
    const done = () => { b.textContent = ME.t('guide.copied'); setTimeout(() => { b.textContent = ME.t('guide.copy'); }, 1400); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, done); else done();
  });

  /* ═════════ NUMBERS ═════════ */
  function renderNumbers() {
    const S = D.STATS; const last = S.arrivals[S.arrivals.length - 1];
    $('#arrHeading').textContent = ME.t('num.arrHead', { v: ME.num(last.v, { minimumFractionDigits: 1 }), y: last.y });
    const max = Math.max(...S.arrivals.map((a) => a.v));
    $('#arrivals').innerHTML = S.arrivals.map((a) => '<div class="arr' + (a === last ? ' is-last' : '') + '" role="img" aria-label="' + esc(ME.t('num.barLabel', { v: ME.num(a.v, { minimumFractionDigits: 1 }), y: a.y })) + '"><span class="arr-v">' + ME.num(a.v, { minimumFractionDigits: 1 }) + '</span><span class="arr-track"><i style="--h:' + ((a.v / max) * 100).toFixed(0) + '%"></i></span><span class="arr-y">' + a.y + '</span></div>').join('') +
      '<p class="arr-growth">' + esc(ME.t('num.arrGrowth', { p: ME.num(S.growth2025) })) + '</p>';
    const rows = DEST.map((c) => '<tr style="--c:' + c.color + '"><th scope="row">' + esc(ME.loc(c.name)) + '</th>' + c.months.map((v, i) => '<td style="--a:' + (0.12 + (v - 1) * 0.22).toFixed(2) + '" title="' + esc(ME.loc(c.name) + ', ' + ME.month(i) + ': ' + v + '/5') + '"><span class="sr">' + v + '</span></td>').join('') + '</tr>').join('');
    $('#heat').innerHTML = '<table class="heat-t"><thead><tr><td></td>' + Array.from({ length: 12 }, (_, i) => '<th scope="col" title="' + esc(ME.month(i)) + '">' + esc(ME.month(i, ME.lang === 'ar' ? 'short' : 'narrow')) + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table>';
    $('#unescoHeading').textContent = ME.t('num.unescoHead', { n: ME.num(S.unesco.length) });
    $('#unescoList').innerHTML = S.unesco.map((u) => '<li>' + esc(ME.loc(u)) + '</li>').join('');
  }

  /* ═════════ BOOT ═════════ */
  function renderAll() {
    renderDoors(); renderChips(); renderMonthPick(); renderTiles(); renderGuide(); renderNumbers(); syncSaved();
    if (openDrawer === $('#drawer') && drawerId) renderDrawer(drawerId);
    if (openDrawer === $('#savedDrawer')) renderSaved();
    renderQuiz();
  }

  ME.setLang(ME.detect(), true);
  renderAll();
  initMap();
  ME.plan.init();
  ME.on(renderAll);
  requestAnimationFrame(() => requestAnimationFrame(() => $('#doors').classList.add('is-in')));
  syncSaved();
})();
