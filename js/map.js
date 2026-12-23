/* ═══════════════════════════════════════════════════════════
   Morocco Explorer v3 — map helpers (Leaflet, works offline)
   The land is drawn from bundled GeoJSON, so no tile server is needed.
   ═══════════════════════════════════════════════════════════ */
(function () {
  const ME = window.ME;
  const L = window.L;
  const MAP = (ME.map = {});

  const STYLE = {
    sea: '#0E0F33',
    neighbours: { fillColor: '#24246A', fillOpacity: 1, color: '#3A3A8C', weight: 1 },
    land: { fillColor: '#ECEEE5', fillOpacity: 1, color: '#14133F', weight: 1.4 },
    neighboursStreet: { fillOpacity: 0, color: '#14133F', weight: 1 },
    landStreet: { fillOpacity: 0.12, color: '#14133F', weight: 2 },
  };

  const LABELS = [
    { key: 'map.atlantic', at: [30.2, -14.2], cls: 'sea' },
    { key: 'map.med', at: [36.0, -4.2], cls: 'sea' },
    { key: 'map.atlas', at: [31.55, -6.1], cls: 'land' },
    { key: 'map.sahara', at: [28.6, -5.4], cls: 'land' },
    { key: 'map.algeria', at: [32.4, -0.2], cls: 'nb' },
    { key: 'map.spain', at: [37.2, -4.6], cls: 'nb' },
    { key: 'map.mauritania', at: [21.8, -10.2], cls: 'nb' },
  ];

  MAP.create = function (el, opts) {
    opts = opts || {};
    const map = L.map(el, {
      zoomControl: false, attributionControl: false,
      minZoom: 5, maxZoom: 11, zoomSnap: 0.25, zoomDelta: 0.5,
      maxBounds: [[17.5, -22], [42, 6]], maxBoundsViscosity: 0.85,
      scrollWheelZoom: opts.scroll === true,
      dragging: opts.drag !== false, touchZoom: true, doubleClickZoom: true, keyboard: true,
    });
    el.style.background = STYLE.sea;
    const geo = window.MOROCCO_GEO;
    const others = L.geoJSON(geo.others, { style: STYLE.neighbours, interactive: false }).addTo(map);
    const land = L.geoJSON(geo.morocco, { style: STYLE.land, interactive: false }).addTo(map);
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const labels = LABELS.map((l) => {
      const m = L.marker(l.at, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'geo-label ' + l.cls, html: '<span>' + ME.t(l.key) + '</span>', iconSize: [0, 0] }) }).addTo(map);
      return { m, l };
    });

    let tiles = null; let credit = null;
    const api = {
      map, land, others,
      fit(bounds, pad) { map.fitBounds(bounds, { padding: pad || [24, 24], animate: false }); },
      setStreet(on) {
        if (on && !tiles) {
          tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' });
        }
        if (on) { if (!credit) { credit = L.control.attribution({ prefix: false }); } credit.addTo(map); tiles.addTo(map); tiles.bringToBack(); land.setStyle(STYLE.landStreet); others.setStyle(STYLE.neighboursStreet); }
        else { if (credit) credit.remove(); if (tiles) map.removeLayer(tiles); land.setStyle(STYLE.land); others.setStyle(STYLE.neighbours); }
        el.classList.toggle('is-street', !!on);
      },
      relabel() {
        labels.forEach(({ m, l }) => m.setIcon(L.divIcon({ className: 'geo-label ' + l.cls, html: '<span>' + ME.t(l.key) + '</span>', iconSize: [0, 0] })));
      },
    };
    const toggleLabels = () => el.classList.toggle('labels-on', map.getZoom() >= 7);
    map.on('zoomend', toggleLabels); toggleLabels();
    return api;
  };

  // on the west coast the label goes over the sea, so it never hides an inland pin
  const WEST = new Set(['essaouira', 'agadir', 'rabat']);

  /* A door-shaped pin in the destination's colour */
  MAP.pin = function (dest, opts) {
    opts = opts || {};
    const name = ME.loc(dest.name);
    const num = opts.num ? '<em>' + opts.num + '</em>' : '';
    const icon = L.divIcon({
      className: 'pin-wrap ' + (WEST.has(dest.id) ? 'lbl-west ' : '') + (opts.cls || ''),
      html: '<span class="pin" style="--c:' + dest.color + '">' + num + '</span><span class="pin-label">' + name + '</span>',
      iconSize: [26, 34], iconAnchor: [13, 34], popupAnchor: [0, -30], tooltipAnchor: [16, -16],
    });
    return L.marker(dest.coords, { icon, title: name, keyboard: true, riseOnHover: true });
  };

  MAP.hubPin = function (hub) {
    const icon = L.divIcon({ className: 'pin-wrap', html: '<span class="pin pin-hub"></span><span class="pin-label">' + ME.loc(hub.name) + '</span>', iconSize: [20, 20], iconAnchor: [10, 10] });
    return L.marker(hub.coords, { icon, interactive: false, keyboard: false });
  };
})();
