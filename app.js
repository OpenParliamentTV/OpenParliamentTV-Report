/* ================================================================
   Parliament Data Explorer — app.js
   ================================================================ */

// ─── Section 1: Constants & Configuration ───

const TYPE_ORDER = ['National', 'Regional', 'Supranational'];

function scoreColorHex(score, max) {
  return scoreColor(score, max);
}

// The Report page and, one folder below it, the page of every parliament (/report/{CODE}/), which scripts/build_report.py writes with the profile in its HTML
const REPORT_ROOT = OPTV.root + 'report/';
const REPORT_PATH = new URL(REPORT_ROOT).pathname;
const profileHref = code => `${REPORT_ROOT}${encodeURIComponent(code)}/`;
// The title of the Report page, as the build writes it (scripts/site_pages.py)
const REPORT_TITLE = 'Integration Feasibility Report · Research — Open Parliament TV';

// A click that asks the browser to open a link elsewhere (a new tab or window, a download): the link is left to the browser
const opensElsewhere = event => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0;

// OPTV Status values from least to most advanced (sort order of the Status column, and the number of filled squares the status is drawn with)
const STATUS_ORDER = ['Not started', 'Research', 'In development', 'Operational'];
// What each value says in full: the label of the squares (the same texts as STATUS_TEXT in scripts/render_profile.py)
const STATUS_TEXT = {
  'Not started': 'Integration into Open Parliament TV has not started',
  'Research': 'Integration into Open Parliament TV is being researched',
  'In development': 'Integration into Open Parliament TV is in development',
  'Operational': 'The parliament has been integrated into Open Parliament TV',
};

// Layout breakpoints (keep in sync with the media queries in style.css)
const NARROW_LAYOUT = window.matchMedia('(max-width: 1023px)'); // one column: the sidebar below the map or table
const PHONE_LAYOUT = window.matchMedia('(max-width: 767px)');   // filters folded behind the Filters button

const TABLE_COLUMNS = [
  { key: 'rank', label: '#', sortable: false, cls: 'col-rank' },
  { key: 'shortcode', label: 'Code', sortable: true, cls: 'col-code' },
  { key: 'country', label: 'Country', sortable: true, cls: 'col-country' },
  { key: 'optv_status', label: 'Implementation Status', sortable: true, cls: 'col-status', title: 'Integration into Open Parliament TV: not started, research, in development or operational' },
  { key: 'score', label: 'Score', sortable: true, cls: 'col-score' },
  { key: 'tier_data', label: 'Data', sortable: true, cls: 'col-tier', title: TIER_INFO.data.desc },
  { key: 'tier_engineering', label: 'Engineering', sortable: true, cls: 'col-tier', title: TIER_INFO.engineering.desc },
  { key: 'tier_operations', label: 'Operations', sortable: true, cls: 'col-tier col-tier-ops', title: TIER_INFO.operations.desc },
];

// ISO 3166-1 numeric to alpha-2 mapping (for TopoJSON country matching)
// The world-atlas uses numeric IDs; we need to map them to our shortcodes.
// We'll build this mapping dynamically from the data.

// ─── Section 2: State Management ───

const state = {
  data: [],
  filteredData: [],
  hexmap: null, // the hexagon maps of the data: the fine map of the world and the map of each world region
  mapRegion: '', // the world region the map shows; none is the world
  mapFocus: '',  // the country a tap on the world went to: the map of its region shows it
  mapType: '',   // the type of parliament the map last went to a region for (mapFollowsType)
  mapAuto: '',   // the world region the map went to by itself, for a type whose parliaments all lie there; none once the reader chose a map
  mapAt: null,   // the place in the middle of a region's map that is wider than its box, in the units of the drawing; null until the map is placed
  filters: { type: REPORT_TYPES[0], min: 0, values: {} }, // type: the kind of parliament the report shows, one at a time; values: filter id → the values that pass (filters.js)
  addressQuery: '', // the query string the state was last read from or written to
  activeView: 'map',
  sortColumn: 'score',
  sortDirection: 'desc',
  selectedParliament: null,
  sidebarTab: 'score', // the tab of the sidebar's overview: the score or how to cite; it stays chosen while a parliament is shown in its place
  profileOverlayOpen: false,
  profileCode: null,
  returnScrollY: 0, // scroll position to return to when the profile closes
  cameFrom: null, // the page of this site that a link to a profile was followed from (its name), or null
};

// ─── Section 3: Data Loading & Preparation ───

function prepareData(parliaments) {
  return parliaments.map(p => {
    p.derived = {
      countryCode2: p.shortcode.split('-')[0],
    };
    return p;
  });
}

async function loadData() {
  try {
    const json = await OPTV.loadJSON('parliaments.json');
    state.hexmap = HEXMAP.unpack(json.hexmap);
    setReportRegions(json.regions || []);
    state.data = prepareData(json.parliaments || []);
    state.filteredData = [...state.data];
    return true;
  } catch (err) {
    console.error('Failed to load data:', err);
    document.getElementById('loading').textContent = 'Failed to load data. Please serve this page via a web server.';
    return false;
  }
}

// ─── Section 4: Filter Engine ───
// The filters are held in state.filters; the controls show them, and the address of the page
// carries them together with the view and the sort order, so that every state can be linked
// (filters.js defines the filters and reads and writes the query string).

function reportState() {
  return { ...state.filters, view: state.activeView, sort: state.sortColumn, dir: state.sortDirection };
}

function writeAddress() {
  const query = reportQuery(reportState());
  state.addressQuery = query;
  if (query !== location.search) history.replaceState(history.state, '', location.pathname + query + location.hash);
}

function readAddress() {
  const read = parseReportQuery(location.search);
  state.filters = { type: read.type, min: read.min, values: read.values };
  state.activeView = read.view;
  state.sortColumn = read.sort;
  state.sortDirection = read.dir || defaultSortDir(read.sort);
  state.addressQuery = location.search;
}

function countActiveFilters() {
  const f = state.filters;
  return (f.min > 0 ? 1 : 0) + Object.keys(f.values).length;
}

// The type is no filter: it stays when the filters are reset
function resetFilters() {
  state.filters = { type: state.filters.type, min: 0, values: {} };
  syncFilterControls();
  onFilterChange();
}

// Shows state.filters in the controls
function syncFilterControls() {
  document.getElementById('typeSelect').value = state.filters.type;
  document.getElementById('minScoreSlider').value = state.filters.min;
  document.getElementById('minScoreValue').textContent = state.filters.min;
  document.querySelectorAll('select[data-filter]').forEach(sel => {
    sel.querySelector('option[data-several]')?.remove();
    const values = state.filters.values[sel.dataset.filter] || [];
    if (values.length > 1) {
      // Several values of one filter come only from a link; the select shows them as one extra option
      const option = new Option(reportValueLabel(REPORT_FILTER_BY_ID[sel.dataset.filter], values), values.join(','));
      option.dataset.several = '';
      sel.add(option);
    }
    sel.value = values.join(',');
  });
}

function onFilterChange() {
  state.filteredData = state.data.filter(p => matchesReportFilters(p, state.filters));
  state.selectedParliament = null;
  writeAddress();

  // Update UI
  updateFilterCount();
  updateFilterSummary();
  markActiveFilters();
  updateCriteriaTabBadges();
  renderCurrentView();
  mapFollowsType();
  renderSidebarStats();
}

function updateFilterCount() {
  const count = countActiveFilters();
  const el = document.getElementById('filterCount');
  el.textContent = count > 0 ? count : '';
  document.getElementById('resetFilters').disabled = !count;
}

function updateFilterSummary() {
  // How many of the parliaments of the chosen type the filters leave: "12 / 195 national parliaments"
  const type = state.filters.type;
  const total = state.data.filter(p => p.type === type).length;
  document.getElementById('filterSummary').innerHTML =
    `<strong>${state.filteredData.length}</strong> / ${total} ${type.toLowerCase()} ${total === 1 ? 'parliament' : 'parliaments'}`;
}

// The filters in use: for each the id of its place in the form (data-filter-box) and the way to switch it off. The marks in the form and the × there go by this list. The type is not among them: it is always one of the three
function activeFilters() {
  const f = state.filters;
  const list = [];
  if (f.min > 0) list.push({ id: 'min', reset: () => { f.min = 0; } });
  for (const id of Object.keys(f.values)) list.push({ id, reset: () => { delete f.values[id]; } });
  return list;
}

// Switches one filter off, from its × in the form
function clearFilter(id) {
  const filter = activeFilters().find(item => item.id === id);
  if (!filter) return;
  filter.reset();
  syncFilterControls();
  onFilterChange();
}

// Marks the place of every filter in use in the form (class filter-on), which shows its × there
function markActiveFilters() {
  const on = new Set(activeFilters().map(filter => filter.id));
  document.querySelectorAll('#filterContent [data-filter-box]').forEach(box => box.classList.toggle('filter-on', on.has(box.dataset.filterBox)));
}

// ─── Section 5: Table View ───

function renderTableHead() {
  const tr = document.getElementById('tableHead');
  tr.innerHTML = TABLE_COLUMNS.map(col => {
    const sortCls = col.sortable ? 'sortable' : '';
    const dirCls = state.sortColumn === col.key ? `sort-${state.sortDirection}` : '';
    const arrow = col.sortable ? `<span class="sort-arrow">${state.sortColumn === col.key ? (state.sortDirection === 'asc' ? '\u25B2' : '\u25BC') : '\u25BC'}</span>` : '';
    const titleAttr = col.title ? ` title="${col.title}"` : '';
    return `<th class="${sortCls} ${dirCls} ${col.cls}" data-key="${col.key}"${titleAttr}>${col.label}${arrow}</th>`;
  }).join('');

  tr.querySelectorAll('th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      if (state.sortColumn === key) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortColumn = key;
        state.sortDirection = defaultSortDir(key);
      }
      writeAddress();
      renderCurrentView();
    });
  });
}

function sortData(data) {
  const col = state.sortColumn;
  const dir = state.sortDirection === 'asc' ? 1 : -1;

  return [...data].sort((a, b) => {
    let va, vb;
    if (col === 'score') {
      va = a.feasibility ? a.feasibility.total : 0;
      vb = b.feasibility ? b.feasibility.total : 0;
    } else if (col === 'tier_data') {
      va = a.feasibility?.tiers?.data?.score ?? 0;
      vb = b.feasibility?.tiers?.data?.score ?? 0;
    } else if (col === 'tier_engineering') {
      va = a.feasibility?.tiers?.engineering?.score ?? 0;
      vb = b.feasibility?.tiers?.engineering?.score ?? 0;
    } else if (col === 'tier_operations') {
      va = a.feasibility?.tiers?.operations?.score ?? 0;
      vb = b.feasibility?.tiers?.operations?.score ?? 0;
    } else if (col === 'optv_status') {
      va = STATUS_ORDER.indexOf(a.optv_status);
      vb = STATUS_ORDER.indexOf(b.optv_status);
    } else {
      // Text columns in alphabetical order, accented letters beside their base letters (Türkiye before Tuvalu)
      const order = (a[col] || '').toString().localeCompare((b[col] || '').toString(), 'en', { sensitivity: 'base' });
      if (order) return order * dir;
      return a.shortcode < b.shortcode ? -1 : 1;
    }

    if (va < vb) return -1 * dir;
    if (va > vb) return 1 * dir;
    // Stable: secondary sort by shortcode
    return a.shortcode < b.shortcode ? -1 : 1;
  });
}

function renderTable() {
  const sorted = sortData(state.filteredData);
  const tbody = document.getElementById('tableBody');

  renderTableHead();

  tbody.innerHTML = sorted.map((p, i) => {
    const f = p.feasibility || { total: 0, max: 23, tiers: {} };
    const sc = scoreColor(f.total, f.max);
    const pct = f.max > 0 ? ((f.total / f.max) * 100).toFixed(0) : 0;
    const tiers = f.tiers || {};
    const selected = state.selectedParliament === p.shortcode ? ' selected' : '';

    return `<tr data-shortcode="${p.shortcode}" class="${selected}">
      <td class="col-rank">${i + 1}</td>
      <td class="col-code"><a class="type-badge" href="${profileHref(p.shortcode)}">${escapeHtml(p.shortcode)}</a><span class="code-country">${escapeHtml(p.country)}</span></td>
      <td class="col-country">${escapeHtml(p.country)}</td>
      <td class="col-status">${statusHtml(p)}</td>
      <td class="col-score">
        <div class="score-cell">
          <div class="score-bar"><div class="score-bar-fill" style="width:${pct}%;background:${sc}"></div></div>
          <span class="score-text">${f.total}/${f.max}</span>
        </div>
      </td>
      ${renderTierCell(tiers, 'data')}
      ${renderTierCell(tiers, 'engineering')}
      ${renderTierCell(tiers, 'operations')}
    </tr>`;
  }).join('');

  tbody.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', (e) => {
      // A click on the squares of the Status opens their label without selecting the row. The code is a link to the page of the parliament, which the browser opens when asked to open it elsewhere; a plain click on it selects the row like a click beside it
      if (e.target.closest('.status-marks')) return;
      const link = e.target.closest('a');
      if (link && (!link.classList.contains('type-badge') || opensElsewhere(e))) return;
      if (link) e.preventDefault();
      const code = tr.dataset.shortcode;
      document.querySelectorAll('.data-table tbody tr').forEach(r => r.classList.remove('selected'));
      tr.classList.add('selected');
      selectParliament(state.data.find(p => p.shortcode === code));
      mapToSelected();
    });
  });
}

function renderTierCell(tiers, tierKey) {
  const info = TIER_INFO[tierKey];
  const tier = tiers[tierKey] || { score: 0, max: info.max };
  const pct = tier.max > 0 ? ((tier.score / tier.max) * 100).toFixed(0) : 0;
  const sc = scoreColor(tier.score, tier.max);
  const cls = tierKey === 'operations' ? 'col-tier col-tier-ops' : 'col-tier';
  return `<td class="${cls}">
    <div class="score-cell">
      <div class="score-bar"><div class="score-bar-fill" style="width:${pct}%;background:${sc}"></div></div>
      <span class="score-text">${tier.score}/${tier.max}</span>
    </div>
  </td>`;
}

function truncate(str, len) {
  if (!str) return '';
  return str.length > len ? str.slice(0, len) + '...' : str;
}

// ─── Section 6: Map View ───
// The map is a hexagon map (hexmap.js; the maps come with the data, drawn in scripts/hexgrid*.txt): the fine map of the
// world, or, zoomed in with the buttons above it, the map of one world region, on which the countries carry their codes.
// Every map is drawn in cells a third as wide as a hexagon, so that a country shows its shape; a small country is one hexagon.
// A country has the colour of its national parliament's score if that parliament passes the filters, and a neutral
// fill if not. The report shows the parliaments of one type at a time. The regional parliaments and the European
// Parliament have no country of their own on the map: when their type is chosen they are dots at their seats, in the
// colour of their score, on the map of the world as on the map of a world region. A click or tap selects a parliament; on a touch screen a tap on
// the world goes to the world region that was tapped, since a hexagon of the world is too small to hit. There, and on
// a phone, a hexagon of a region's map keeps a least size (hexmap.js, style.css): the map then is wider than its box
// and moves sideways in it, first showing the country that was tapped, and the dots are larger.

const MAP_PIN = 4.5;       // radius of a dot in pixels, at any size of the map
const MAP_PIN_WORLD = 3;   // on the map of the world, where the dots of one country lie close together and none is hit by a finger (a tap goes to the world region)
const MAP_PIN_TOUCH = 7;   // on a touch screen and on a phone
const MAP_PIN_HIT = 10;    // and the radius there within which a finger hits the dot
const MAP_CLUSTER = 10;       // radius of a cluster of dots in pixels
const MAP_CLUSTER_TOUCH = 13; // on a touch screen and on a phone
const MAP_CLUSTER_RING = 3;   // the width of its ring of score colours
const MAP_PIN_RIM = 1.5;      // the rim of a dot or cluster in pixels (style.css): two marks overlap as soon as their rims do
const MAP_STILL = window.matchMedia('(prefers-reduced-motion: reduce)');
const MAP_COARSE = window.matchMedia('(pointer: coarse)');

const mapGrid = () => (state.mapRegion ? state.hexmap.regions[state.mapRegion] : state.hexmap.world);
const mapTouch = () => MAP_COARSE.matches || PHONE_LAYOUT.matches;

function renderMap() {
  const container = document.getElementById('hexMap');
  if (!state.hexmap || !state.hexmap.world) {
    container.innerHTML = '<p class="findings-fallback">The map cannot be drawn from this data.</p>';
    return;
  }
  const { HEX, middle, outline, shape, heart, bounds, viewBox } = HEXMAP;
  const grid = mapGrid();
  const step = HEXMAP.cell(grid);
  const shown = new Set(state.filteredData.map(p => p.shortcode));
  const byCode = Object.fromEntries(state.data.map(p => [p.shortcode, p]));
  const national = HEXMAP.plainLast(state.data.filter(p => p.type === 'National' && grid.hexes[p.shortcode]), p => grid.hexes[p.shortcode], step);
  const view = bounds([...national.flatMap(p => grid.hexes[p.shortcode]), ...grid.land], HEX * (state.mapRegion ? 0.6 : 1.4), step);
  // The maps of the regions are drawn with hexagons of one size, at which the widest region fills the width
  // (HEXMAP.share), so a narrow region does not fill it; on a narrow screen it does (style.css), and on a touch
  // screen or a phone it is at least as wide as hexagons of the least size take (--least)
  const fit = state.mapRegion ? HEXMAP.share(state.hexmap.regions, state.mapRegion) : 1;

  // With the regional parliaments or the European Parliament chosen, no country has a score to show: the countries
  // are the ground the dots stand on, fainter than a country the filters leave out, and the countries of the
  // parliaments shown keep the stronger fill, so that the map says where they belong: the country of a regional
  // parliament (DE of DE-BY), the member states of a supranational one (the data names them)
  const dotted = state.filters.type !== 'National';
  const homes = new Set(dotted ? state.filteredData.flatMap(p => p.members || [p.shortcode.split('-')[0]]) : []);

  const land = grid.land.length ? `<path class="fx-geo-land" d="${outline(grid.land, step)}"></path>` : '';
  const countries = national.map(p => {
    const hexes = grid.hexes[p.shortcode];
    // The code stands on the heart of the country (hexmap.js)
    const [x, y] = middle(heart(hexes), step);
    const on = shown.has(p.shortcode);
    const fill = on ? ` style="fill:${scoreColor(p.feasibility.total, p.feasibility.max)}"` : '';
    const code = `<text class="fx-hex-code" x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.36em">${escapeHtml(p.shortcode)}</text>`;
    // A country that passes the filters is a link to the page of its parliament: a click shows the parliament in the sidebar, and the link opens in a new tab like any other
    const attrs = on
      ? ` href="${profileHref(p.shortcode)}" data-p="${escapeHtml(p.shortcode)}" aria-label="${escapeHtml(`${p.parliament}, ${p.country}: ${p.feasibility.total} of ${p.feasibility.max} points`)}"`
      : ' aria-hidden="true"';
    const tag = on ? 'a' : 'g';
    return `<${tag} class="hex-country${on ? '' : ' hex-off'}${dotted && !homes.has(p.shortcode) ? ' hex-ground' : ''}"${attrs}><path class="fx-geo-shape"${fill} d="${shape(hexes, step)}"></path>${code}</${tag}>`;
  }).join('');

  // The dots: every parliament that is no national parliament and passes the filters, at its seat, on the world and
  // on the map of a world region (on the world they are smaller and lie close to each other: fitMap). A dot whose
  // place lies outside its country on this map (the map is drawn by hand in places) stands on the country's nearest
  // cell, and where that cell is of an island of the country, in the middle of the island
  const pins = state.filteredData.filter(p => p.type !== 'National' && grid.pins && grid.pins[p.shortcode]).map(p => {
    let [x, y] = grid.pins[p.shortcode].map(value => value * HEX);
    const cells = grid.hexes[p.shortcode.split('-')[0]] || [];
    if (cells.length) {
      const away = spot => Math.hypot(middle(spot, step)[0] - x, middle(spot, step)[1] - y);
      const nearest = cells.reduce((best, spot) => (away(spot) < away(best) ? spot : best));
      // An island: a small piece of the country apart from its largest (the Canary Islands of Spain). The dot stands in its middle
      const island = HEXMAP.pieces(cells).slice(1).find(piece => piece.length <= 7 && piece.includes(nearest));
      if (island) {
        [x, y] = [0, 1].map(axis => island.reduce((sum, spot) => sum + middle(spot, step)[axis], 0) / island.length);
      } else if (away(nearest) > step * 0.5) {
        const [hx, hy] = middle(nearest, step);
        const far = away(nearest);
        x = hx + (x - hx) / far * step * 0.3;
        y = hy + (y - hy) / far * step * 0.3;
      }
    }
    const label = escapeHtml(`${p.parliament}, ${p.country}: ${p.feasibility.total} of ${p.feasibility.max} points`);
    const colour = scoreColor(p.feasibility.total, p.feasibility.max);
    return `<a class="hex-pin${p.type === 'Supranational' ? ' hex-pin-diamond' : ''}" href="${profileHref(p.shortcode)}" data-p="${escapeHtml(p.shortcode)}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" aria-label="${label}">${
      p.type === 'Supranational' ? `<rect style="fill:${colour}"></rect>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" style="fill:${colour}"></circle>`
    }<circle class="hex-pin-hit" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}"></circle></a>`;
  }).join('');

  container.className = `fx-geo fx-hex hex-report${state.mapRegion ? '' : ' fx-hex-fine'}`;
  const least = state.mapRegion ? `;--least:${HEXMAP.least(view).toFixed(0)}px` : '';
  container.innerHTML = `<svg viewBox="${viewBox(view)}" style="--fit:${(fit * 100).toFixed(1)}%${least}" data-shows="${escapeHtml(state.mapRegion)}" focusable="false">${land}${countries}${pins}</svg>`;
  document.querySelectorAll('#mapZoom .fx-zoom-button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.zoomRegion === state.mapRegion)));
  fitMap();
  markSelectedOnMap();
}

// What depends on the size the map is drawn at: the country codes show where they can be read, the dots keep
// their size in pixels, and a map that is wider than its box stands at its place
function fitMap() {
  HEXMAP.fit();
  const svg = document.querySelector('#hexMap > svg:not(.fx-hex-ghost)');
  if (!svg || !svg.clientWidth) return;
  const unit = svg.viewBox.baseVal.width / svg.getBoundingClientRect().width; // units of the drawing per pixel
  const r = (!state.mapRegion ? MAP_PIN_WORLD : mapTouch() ? MAP_PIN_TOUCH : MAP_PIN) * unit;
  const hit = (!state.mapRegion ? MAP_PIN_WORLD : mapTouch() ? MAP_PIN_HIT : MAP_PIN) * unit;
  clusterPins(svg, r, hit, unit);
  markSelectedOnMap();
  placeMap(svg);
}

// A dot in its size (r, and hit: the circle a finger hits it in) at a place of the drawing
function placePin(pin, x, y, r, hit) {
  const set = (node, values) => Object.entries(values).forEach(([name, value]) => node.setAttribute(name, typeof value === 'number' ? value.toFixed(2) : value));
  set(pin.querySelector('.hex-pin-hit'), { cx: x, cy: y, r: hit });
  const circle = pin.querySelector('circle:not(.hex-pin-hit)');
  if (circle) set(circle, { cx: x, cy: y, r });
  const rect = pin.querySelector('rect');
  if (rect) {
    const side = r * 1.7;
    set(rect, { x: x - side / 2, y: y - side / 2, width: side, height: side, transform: `rotate(45 ${x.toFixed(2)} ${y.toFixed(2)})` });
  }
}

// The dots in their size, which depends on the size the map is drawn at, and the clusters. Dots that overlap in any
// way at that size, rims included, are joined into a cluster, a larger mark with their number that stands in their
// middle, and so on while any two marks overlap (a cluster is larger than a dot); no dot is moved. Its ring has a
// part in the score colour of each of its parliaments, the best first, so no colour stands for more than one score.
// A cluster is chosen like a dot: on the world it leads to the map of the world region, where its dots stand
// further apart, and on the map of a region it opens the list of its parliaments (openChooser). Drawn again
// whenever the size of the map changes
function clusterPins(svg, r, hit, unit) {
  closeChooser();
  svg.querySelectorAll('.hex-cluster').forEach(node => node.remove());
  const pins = [...svg.querySelectorAll('.hex-pin')];
  const place = pin => [Number(pin.dataset.x), Number(pin.dataset.y)];
  pins.forEach(pin => {
    pin.style.display = '';
    placePin(pin, ...place(pin), r, hit);
  });
  const touch = mapTouch();
  const radius = (touch ? MAP_CLUSTER_TOUCH : MAP_CLUSTER) * unit;
  const rim = MAP_PIN_RIM * unit;
  let marks = pins.map(pin => ({ x: place(pin)[0], y: place(pin)[1], r, pins: [pin] }));
  for (;;) {
    let best = null;
    for (let i = 0; i < marks.length; i++) {
      for (let j = i + 1; j < marks.length; j++) {
        const [a, b] = [marks[i], marks[j]];
        // The nearest two first, by how much of the room both need they have
        const near = Math.hypot(a.x - b.x, a.y - b.y) / (a.r + b.r + rim);
        if (near < 1 && (!best || near < best.near)) best = { i, j, near };
      }
    }
    if (!best) break;
    // The cluster stands in the middle of its dots
    const joined = [...marks[best.i].pins, ...marks[best.j].pins];
    const sum = joined.reduce(([x, y], pin) => [x + place(pin)[0], y + place(pin)[1]], [0, 0]);
    marks = marks.filter((mark, k) => k !== best.i && k !== best.j);
    marks.push({ x: sum[0] / joined.length, y: sum[1] / joined.length, r: radius, pins: joined });
  }

  const ring = MAP_CLUSTER_RING * unit;
  const reach = Math.max(radius, (touch ? MAP_PIN_HIT : 0) * unit);
  const html = marks.filter(mark => mark.pins.length > 1).map(mark => {
    mark.pins.forEach(pin => { pin.style.display = 'none'; });
    const members = mark.pins.map(pin => state.data.find(p => p.shortcode === pin.dataset.p))
      .sort((a, b) => b.feasibility.total - a.feasibility.total || a.shortcode.localeCompare(b.shortcode));
    const n = members.length;
    const [x, y] = [mark.x, mark.y];
    const middle = radius - ring / 2;
    const at = turn => [x + middle * Math.cos(turn * 2 * Math.PI - Math.PI / 2), y + middle * Math.sin(turn * 2 * Math.PI - Math.PI / 2)];
    const parts = members.map((p, i) => {
      const [from, to] = [at(i / n), at((i + 1) / n)];
      return `<path class="hex-cluster-part" d="M${from[0].toFixed(2)},${from[1].toFixed(2)}A${middle.toFixed(2)},${middle.toFixed(2)} 0 0 1 ${to[0].toFixed(2)},${to[1].toFixed(2)}" style="stroke:${scoreColor(p.feasibility.total, p.feasibility.max)};stroke-width:${ring.toFixed(2)}"></path>`;
    }).join('');
    const label = `${n} parliaments close together: ${members.map(p => p.parliament).join(', ')}. ${state.mapRegion ? 'Choose one from the list' : 'Show them on the map of their world region'}`;
    const circle = (name, size) => `<circle class="${name}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${size.toFixed(2)}"></circle>`;
    return `<g class="hex-cluster" tabindex="0" role="button" data-members="${escapeHtml(members.map(p => p.shortcode).join(' '))}" aria-label="${escapeHtml(label)}">${
      circle('hex-cluster-base', radius)}${parts}${circle('hex-cluster-core', radius - ring)
    }<text class="hex-cluster-count" x="${x.toFixed(2)}" y="${y.toFixed(2)}" dy="0.36em" style="font-size:${((touch ? 12 : 10.5) * unit).toFixed(2)}px">${n}</text>${circle('hex-pin-hit', reach)}</g>`;
  }).join('');
  if (html) svg.insertAdjacentHTML('beforeend', html);
}

// The parliaments of a cluster, the best score first (the order of its ring)
const clusterMembers = cluster => cluster.dataset.members.split(' ').map(code => state.data.find(p => p.shortcode === code));

// A cluster is chosen. On the world its dots are shown where they stand further apart, on the map of their world
// region; there the list of its parliaments opens
function chooseCluster(cluster) {
  const members = clusterMembers(cluster);
  if (!state.mapRegion && members[0].region && state.hexmap.regions[members[0].region]) zoomMap(members[0].region, members[0].shortcode.split('-')[0]);
  else openChooser(cluster);
}

// The list of the parliaments of a cluster, next to it: each a link to the page of its parliament, which a plain
// click shows in the sidebar like a click on a dot. It closes on Escape, on a click elsewhere and when the map changes
function openChooser(cluster) {
  const chooser = document.getElementById('mapChooser');
  const members = clusterMembers(cluster);
  chooser.innerHTML = `<p class="map-chooser-title" id="mapChooserTitle">${members.length} parliaments at this place</p>
    <ul class="map-chooser-list" aria-labelledby="mapChooserTitle">${members.map(p => `
      <li><a class="map-chooser-item" href="${profileHref(p.shortcode)}" data-code="${escapeHtml(p.shortcode)}">
        <span class="map-chooser-dot" style="background:${scoreColor(p.feasibility.total, p.feasibility.max)}"></span>
        <span class="map-chooser-name">${escapeHtml(p.parliament)}</span>
        <span class="map-chooser-score">${p.feasibility.total}/${p.feasibility.max}</span>
      </a></li>`).join('')}</ul>`;
  chooser.hidden = false;
  chooser.dataset.members = cluster.dataset.members;
  // Next to the cluster, on the side that has room; where neither side has (a phone), below or above it. The cluster stays in view
  const box = document.getElementById('mapContainer').getBoundingClientRect();
  const mark = cluster.querySelector('.hex-cluster-base').getBoundingClientRect();
  const [width, height] = [chooser.offsetWidth, chooser.offsetHeight];
  const within = (value, size, room) => Math.max(8, Math.min(value, room - 8 - size));
  let left = mark.right - box.left + 8;
  let top = within(mark.top - box.top - 8, height, box.height);
  if (left + width > box.width - 8) left = mark.left - box.left - 8 - width;
  if (left < 8) {
    left = within(mark.left + mark.width / 2 - box.left - width / 2, width, box.width);
    top = mark.bottom - box.top + 8;
    if (top + height > box.height - 8) top = Math.max(8, mark.top - box.top - 8 - height);
  }
  chooser.style.left = `${left}px`;
  chooser.style.top = `${top}px`;
  chooser.querySelector('a').focus({ preventScroll: true });
}

function closeChooser() {
  const chooser = document.getElementById('mapChooser');
  if (!chooser || chooser.hidden) return null;
  chooser.hidden = true;
  chooser.innerHTML = '';
  return document.querySelector(`#hexMap .hex-cluster[data-members="${CSS.escape(chooser.dataset.members)}"]`);
}

// Where the map of a region stands in its box when it is wider than the box (a touch screen, a phone): where the
// reader moved it to, which holds when the map is drawn again (a filter, a profile that closes); and when the map
// has just come to the region, at the country that was tapped on the world, or else at the country of the selected
// parliament, or else in the middle
function placeMap(svg) {
  if (!state.mapRegion) return;
  if (state.mapAt === null) {
    const hexes = mapGrid().hexes;
    const country = [state.mapFocus, (state.selectedParliament || '').split('-')[0]].find(code => hexes[code]);
    const view = svg.viewBox.baseVal;
    state.mapAt = country ? HEXMAP.across(hexes[country], HEXMAP.cell(mapGrid())) : view.x + view.width / 2;
  }
  HEXMAP.centre(svg, state.mapAt);
}

// A parliament that was chosen elsewhere than on the map (a row of the table, a link to its profile): the map of a
// region goes to its country
function mapToSelected() {
  const country = (state.selectedParliament || '').split('-')[0];
  if (!state.mapRegion || !mapGrid().hexes[country]) return;
  state.mapFocus = country;
  state.mapAt = null;
  if (state.activeView === 'map') fitMap();
}

// An outline around a mark of the map, drawn above all countries: a line on the country's own shape would lie under
// the neighbours drawn after it. A wide line in the colour of the page under a narrow one in the colour of the text
function outlineOnMap(mark, name) {
  const svg = mark.closest('svg');
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('class', `fx-geo-outline ${name}`);
  const shape = mark.querySelector('path, circle:not(.hex-pin-hit), rect');
  for (const line of ['fx-line-casing', 'fx-line-core']) {
    const copy = shape.cloneNode(false);
    copy.removeAttribute('style');
    copy.setAttribute('class', line);
    group.append(copy);
  }
  svg.append(group);
  return group;
}

// The selected parliament keeps its outline on the map
function markSelectedOnMap() {
  document.querySelectorAll('#hexMap .hex-selected').forEach(node => node.remove());
  let mark = state.selectedParliament && document.querySelector(`#hexMap [data-p="${CSS.escape(state.selectedParliament)}"]`);
  // A dot that stands in a cluster: the cluster has the outline
  if (mark && mark.style.display === 'none') mark = document.querySelector(`#hexMap .hex-cluster[data-members~="${CSS.escape(state.selectedParliament)}"]`);
  if (mark) outlineOnMap(mark, 'hex-selected');
}

// The map goes to a world region, or back to the world: the new drawing is made, and between the world and a region
// the countries move from their old places into their new shapes (HEXMAP.move); from one region to another the view
// slides the way the new region lies on the world (HEXMAP.slide). focus is the country that the map of the region
// shows first, where it is wider than its box
function zoomMap(region, focus = '') {
  if (region === state.mapRegion) return;
  state.mapAuto = '';
  const from = state.mapRegion;
  const before = document.querySelector('#hexMap > svg:not(.fx-hex-ghost)');
  const old = before && !MAP_STILL.matches ? HEXMAP.snapshot(before) : null;
  state.mapRegion = region;
  state.mapFocus = focus;
  state.mapAt = null;
  renderMap();
  if (!old) return;
  const svg = document.querySelector('#hexMap > svg');
  if (from && region) {
    const regionOf = code => state.data.find(p => p.shortcode === code)?.region;
    HEXMAP.slide(svg, old, HEXMAP.heading(state.hexmap.world.hexes, regionOf, from, region), 420);
  } else {
    HEXMAP.move(svg, old, 600);
  }
}

// The world region that holds all parliaments of a type and has a map, or none (the national parliaments lie in all)
function regionOfType(type) {
  const regions = [...new Set(state.data.filter(p => p.type === type).map(p => p.region))];
  return regions.length === 1 && state.hexmap?.regions?.[regions[0]] ? regions[0] : '';
}

// When another type of parliament is chosen, the map goes to the world region that holds all parliaments of that
// type: the regional parliaments and the European Parliament all lie in Europe, and on the world their dots are
// small and close together. The World button leads back. From such a type to one that lies in all regions, the map
// returns to the world, unless the reader chose a map in between. start: the map is not drawn yet
function mapFollowsType(start = false) {
  const type = state.filters.type;
  if (type === state.mapType) return;
  state.mapType = type;
  const region = regionOfType(type);
  const target = region || (state.mapAuto && state.mapRegion === state.mapAuto ? '' : null);
  if (target === null || target === state.mapRegion) return;
  if (!start && state.activeView === 'map' && state.filteredData.length) {
    zoomMap(target);
  } else {
    // The map is not shown: it is drawn at its new place when it is
    state.mapRegion = target;
    state.mapFocus = '';
    state.mapAt = null;
  }
  state.mapAuto = region;
}

// The country of the cell of the world nearest to a click or tap, as its national parliament
function mapCountryAt(svg, event) {
  const { middle } = HEXMAP;
  const step = HEXMAP.cell(state.hexmap.world);
  const box = svg.getBoundingClientRect();
  const view = svg.viewBox.baseVal;
  const x = view.x + (event.clientX - box.left) / box.width * view.width;
  const y = view.y + (event.clientY - box.top) / box.height * view.height;
  let best = '';
  let nearest = Infinity;
  for (const [code, cells] of Object.entries(state.hexmap.world.hexes)) {
    for (const cell of cells) {
      const [cx, cy] = middle(cell, step);
      const distance = Math.hypot(cx - x, cy - y);
      if (distance < nearest) {
        nearest = distance;
        best = code;
      }
    }
  }
  return state.data.find(d => d.shortcode === best);
}

function initMap() {
  const container = document.getElementById('hexMap');
  const tooltip = document.getElementById('mapTooltip');
  const regions = (state.hexmap && state.hexmap.regions) || {};
  document.getElementById('mapZoom').innerHTML = ['', ...Object.keys(regions)]
    .map(region => `<button class="fx-zoom-button" type="button" data-zoom-region="${escapeHtml(region)}" aria-pressed="${region === state.mapRegion}">${escapeHtml(region || 'World')}</button>`).join('');
  document.getElementById('mapZoom').addEventListener('click', event => {
    const button = event.target.closest('.fx-zoom-button');
    if (button) zoomMap(button.dataset.zoomRegion);
  });

  const parliamentOf = mark => state.data.find(p => p.shortcode === mark.dataset.p);
  container.addEventListener('click', event => {
    const cluster = event.target.closest('.hex-cluster');
    const mark = event.target.closest('[data-p]');
    // A mark is a link to the page of its parliament, which the browser opens when asked to open it elsewhere; a plain click stays on the map
    if (mark && opensElsewhere(event)) return;
    if (mark) event.preventDefault();
    const svg = container.querySelector('svg');
    // A touch screen: a tap on the world goes to the region that was tapped
    if (svg && !state.mapRegion && mapTouch()) {
      const country = mapCountryAt(svg, event);
      if (country && country.region) zoomMap(country.region, country.shortcode);
      return;
    }
    if (cluster) chooseCluster(cluster);
    else if (mark) selectParliament(parliamentOf(mark));
  });
  container.addEventListener('keydown', event => {
    const mark = event.target.closest('[data-p], .hex-cluster');
    if (mark && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      if (mark.matches('.hex-cluster')) chooseCluster(mark);
      else selectParliament(parliamentOf(mark));
    }
  });

  // The list of a cluster: a plain click on a parliament shows it in the sidebar; Escape and a click elsewhere close the list
  const chooser = document.getElementById('mapChooser');
  chooser.addEventListener('click', event => {
    const item = event.target.closest('.map-chooser-item');
    if (!item || opensElsewhere(event)) return;
    event.preventDefault();
    const p = state.data.find(d => d.shortcode === item.dataset.code);
    closeChooser();
    selectParliament(p);
  });
  chooser.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    closeChooser()?.focus({ preventScroll: true });
  });
  document.addEventListener('pointerdown', event => {
    if (!chooser.hidden && !event.target.closest('#mapChooser, .hex-cluster')) closeChooser();
  });

  // Hover: the tooltip and an outline, for a mouse only (on a touch screen the tooltip would stay open, and the
  // selected parliament shows in the sidebar); the keyboard focus draws the outline too
  let over = null;
  let line = null;
  const leave = () => {
    if (line) line.remove();
    line = null;
    over = null;
    hideTooltip(tooltip);
  };
  container.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const mark = container.classList.contains('fx-hex-dragging') ? null : event.target.closest('[data-p], .hex-cluster');
    if (!mark) return leave();
    if (mark !== over) {
      leave();
      over = mark;
      line = outlineOnMap(mark, 'hex-over');
      if (mark.matches('.hex-cluster')) showClusterTooltip(event, mark, tooltip);
      else showTooltip(event, parliamentOf(mark), tooltip);
    } else {
      moveTooltip(event, tooltip);
    }
  });
  container.addEventListener('pointerleave', leave);
  container.addEventListener('focusin', event => {
    const mark = event.target.closest('[data-p], .hex-cluster');
    if (line) line.remove();
    line = mark && mark.matches(':focus-visible') ? outlineOnMap(mark, 'hex-over') : null;
  });
  container.addEventListener('focusout', () => {
    if (line && !over) line.remove();
  });

  // A map that is wider than its box is moved in it (hexmap.js): the place it is moved to is kept, and what the
  // pointer was on is left
  HEXMAP.pan(container, () => {
    const svg = container.querySelector('svg:not(.fx-hex-ghost)');
    if (svg && state.mapRegion && state.mapAt !== null) state.mapAt = HEXMAP.centreOf(svg);
    leave();
    closeChooser();
  });

  new ResizeObserver(fitMap).observe(container);
}

function showTooltip(event, d, tooltip) {
  const f = d.feasibility || { total: 0, max: 23 };
  const sc = scoreColorHex(f.total, f.max);

  tooltip.innerHTML = `
    <div class="tt-name">${escapeHtml(d.parliament)}</div>
    <div class="tt-meta">${escapeHtml(d.shortcode)} &middot; ${escapeHtml(d.country)} &middot; ${escapeHtml(d.type)}</div>
    <div class="tt-score">
      <div class="score-bar" style="width:50px"><div class="score-bar-fill" style="width:${(f.total / f.max * 100).toFixed(0)}%;background:${sc}"></div></div>
      <span>${f.total}/${f.max}</span>
    </div>
  `;
  tooltip.classList.add('visible');
  moveTooltip(event, tooltip);
}

// The tooltip of a cluster: how many parliaments it holds, their codes, and what a click does
function showClusterTooltip(event, cluster, tooltip) {
  const members = clusterMembers(cluster);
  tooltip.innerHTML = `
    <div class="tt-name">${members.length} ${escapeHtml(members[0].type.toLowerCase())} parliaments</div>
    <div class="tt-meta">${escapeHtml(members.map(p => p.shortcode).join(', '))}</div>
    <div class="tt-meta">${state.mapRegion ? 'Click to choose one' : 'Click to zoom in'}</div>
  `;
  tooltip.classList.add('visible');
  moveTooltip(event, tooltip);
}

function moveTooltip(event, tooltip) {
  const container = document.getElementById('mapContainer');
  const rect = container.getBoundingClientRect();
  let x = event.clientX - rect.left + 12;
  let y = event.clientY - rect.top - 10;

  // Keep tooltip in view
  if (x + tooltip.offsetWidth > rect.width - 10) x = x - tooltip.offsetWidth - 24;
  if (y + tooltip.offsetHeight > rect.height - 10) y = y - tooltip.offsetHeight;
  if (y < 5) y = 5;

  tooltip.style.left = x + 'px';
  tooltip.style.top = y + 'px';
}

function hideTooltip(tooltip) {
  tooltip.classList.remove('visible');
}

// ─── Section 7: Sidebar Stats ───

// The tabs of the sidebar's overview, shown while no parliament is chosen
const SIDEBAR_TABS = [
  { id: 'score', label: 'Feasibility Score' },
  { id: 'cite', label: 'How to Cite' },
];

function renderSidebarStats() {
  if (state.selectedParliament) {
    const p = state.data.find(x => x.shortcode === state.selectedParliament);
    if (p) { renderSidebarDetail(p); return; }
  }

  const container = document.getElementById('sidebarContent');
  const tabs = SIDEBAR_TABS.map(tab => {
    const selected = tab.id === state.sidebarTab;
    return `<button class="sidebar-tab${selected ? ' active' : ''}" type="button" role="tab" id="sidebarTab-${tab.id}" data-tab="${tab.id}" aria-controls="sidebarPanel-${tab.id}" aria-selected="${selected}" tabindex="${selected ? 0 : -1}">${tab.label}</button>`;
  }).join('');
  const panel = (id, html) => `<div class="sidebar-tab-panel" role="tabpanel" id="sidebarPanel-${id}" aria-labelledby="sidebarTab-${id}"${id === state.sidebarTab ? '' : ' hidden'}>${html}</div>`;

  container.innerHTML = `
    <div class="sidebar-tabs" role="tablist" aria-label="About the report">${tabs}</div>
    ${panel('score', `
    <p class="sidebar-desc">Each parliament is scored 0–23 based on 14 criteria grouped into three tiers. The score describes how feasible it is to import a parliament's current debates into Open Parliament TV. It is not a ranking of parliaments (<a href="${OPTV.root}findings/national-parliaments/#method">more info</a>): </p>

    <table class="sidebar-table">
      <thead><tr><th>Tier</th><th>Max</th><th>What it measures</th></tr></thead>
      <tbody>
        <tr><td><strong>Data</strong></td><td>${TIER_INFO.data.max}</td><td>Can the required data be produced?<details class="sidebar-criteria"><summary>Criteria <span class="icon-down-open" aria-hidden="true"></span></summary>Video available, per-speech granularity, programmatic access, per-speech text, speaker metadata, text-video integration, session metadata</details></td></tr>
        <tr><td><strong>Engineering</strong></td><td>${TIER_INFO.engineering.max}</td><td>How much effort is it to build a data adapter?<details class="sidebar-criteria"><summary>Criteria <span class="icon-down-open" aria-hidden="true"></span></summary>Format directness, proceedings format, API completeness, documentation, incremental updates</details></td></tr>
        <tr><td><strong>Operations</strong></td><td>${TIER_INFO.operations.max}</td><td>External factors affecting deployment<details class="sidebar-criteria"><summary>Criteria <span class="icon-down-open" aria-hidden="true"></span></summary>Existing tooling, language simplicity</details></td></tr>
      </tbody>
    </table>

    <h3 style="margin-top:12px">Score Interpretation</h3>
    <div class="score-legend">
      <div class="score-legend-row"><span class="score-legend-badge" style="background:${scoreColorHex(21, 23)}">20–23</span> Ready to build — adapter is mostly mapping work</div>
      <div class="score-legend-row"><span class="score-legend-badge" style="background:${scoreColorHex(16, 23)}">14–19</span> Feasible with moderate effort</div>
      <div class="score-legend-row"><span class="score-legend-badge" style="background:${scoreColorHex(11, 23)}">9–13</span> Significant engineering required</div>
      <div class="score-legend-row"><span class="score-legend-badge" style="background:${scoreColorHex(6, 23)}">5–8</span> Difficult — major blockers</div>
      <div class="score-legend-row"><span class="score-legend-badge" style="background:${scoreColorHex(2, 23)}">0–4</span> Not currently viable</div>
    </div>
    `)}
    ${panel('cite', `
    <p class="sidebar-desc">The report is updated continuously. Its data and texts are licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener license">CC BY 4.0</a>. If you use it or its data, please cite it with the date you retrieved it:</p>
    <div class="cite-block">
      <div class="cite-block-head">
        <span class="cite-block-label">Citation</span>
        <button class="cite-copy" type="button" data-copy-target="citeText">Copy</button>
      </div>
      <p class="cite-text" id="citeText">Open Parliament TV. (2026). <i>Integration Feasibility Report</i>. Retrieved <span data-cite-date="long"></span>, from <a href="https://research.openparliament.tv/report/">https://research.openparliament.tv/report/</a></p>
    </div>
    <div class="cite-block">
      <div class="cite-block-head">
        <span class="cite-block-label">BibTeX</span>
        <button class="cite-copy" type="button" data-copy-target="citeBibtex">Copy</button>
      </div>
      <pre class="cite-bibtex" id="citeBibtex">@misc{optv_feasibility_report,
  author = {{Open Parliament TV}},
  title  = {Integration Feasibility Report},
  year   = {2026},
  url    = {https://research.openparliament.tv/report/},
  note   = {Accessed: <span data-cite-date="iso"></span>}
}</pre>
    </div>
    `)}
  `;

  OPTV.initCitation(container);
  initTabs(container.querySelector('[role="tablist"]'), tab => { state.sidebarTab = tab; });
}

// Tabs as the tabs pattern of WAI-ARIA (of the sidebar's overview, and of the Example Speech of a profile): a click or Enter chooses a tab, the arrow keys, Home and End move to another and choose it. onChoose gets the data-tab of the chosen tab. Returns a function that chooses a tab by its data-tab
function initTabs(tablist, onChoose) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const choose = (tab, focus) => {
    onChoose(tab.dataset.tab);
    tabs.forEach(t => {
      const selected = t === tab;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-selected', selected);
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(tab, false));
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      choose(tabs[(next + tabs.length) % tabs.length], true);
    });
  });
  return id => {
    const tab = tabs.find(t => t.dataset.tab === id);
    if (tab) choose(tab, false);
  };
}

function renderCriteriaCategory(cat, items) {
  return `<div class="criteria-category">
    <div class="criteria-cat-label">${cat}</div>
    ${items.map(c => `
      <div class="detail-field" title="${c.name} (${TIER_INFO[c.tier].label} tier)">
        <span class="field-label">${c.name}</span>
        <span class="field-value" style="color:${scoreTextColor(c.score, c.max)};font-weight:400">${c.score}/${c.max}</span>
      </div>
    `).join('')}
  </div>`;
}

function renderCriteriaDetail(criteria) {
  // Group criteria by category
  const cats = {};
  for (const [id, score] of Object.entries(criteria)) {
    const info = CRITERIA_INFO[id];
    if (!info) continue;
    if (!cats[info.cat]) cats[info.cat] = [];
    cats[info.cat].push({ id, score, ...info });
  }
  const entries = Object.entries(cats);
  const mid = Math.ceil(entries.length / 2);
  const left = entries.slice(0, mid);
  const right = entries.slice(mid);
  return `
    <div>${left.map(([cat, items]) => renderCriteriaCategory(cat, items)).join('')}</div>
    <div class="detail-summary-sep"></div>
    <div>${right.map(([cat, items]) => renderCriteriaCategory(cat, items)).join('')}</div>
  `;
}

function renderTierLine(tiers) {
  const items = [
    { key: 'data', label: 'Data' },
    { key: 'engineering', label: 'Engineering' },
    { key: 'operations', label: 'Operations' },
  ];
  return `<div class="tier-line">${items.map(t => {
    const tier = tiers[t.key] || { score: 0, max: 1 };
    return `<span class="tier-line-item">${t.label} <strong>${tier.score}/${tier.max}</strong></span>`;
  }).join('<span class="tier-line-sep"></span>')}</div>`;
}

// Show a parliament in the sidebar; in the one-column layout the sidebar is below the map or table, so scroll to it
function selectParliament(p) {
  if (!p) return;
  state.selectedParliament = p.shortcode;
  renderSidebarDetail(p);
  markSelectedOnMap();
  if (NARROW_LAYOUT.matches) {
    document.getElementById('sidebar').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderSidebarDetail(p) {
  if (!p) return;
  const container = document.getElementById('sidebarContent');
  const f = p.feasibility || { total: 0, max: 23, tiers: {}, criteria: {} };
  const sc = scoreColor(f.total, f.max);

  const tiers = f.tiers || {};
  const criteria = f.criteria || {};

  container.innerHTML = `
    <div class="detail-header-row">
      <button class="detail-back" id="backToOverview">&larr; Overview</button>
      <span class="detail-header-actions">
        ${updatesLink(p, 'profile-btn', 'Updates')}
        <a class="profile-btn" id="openProfileBtn" href="${profileHref(p.shortcode)}">Full profile &rarr;</a>
      </span>
    </div>
    <h3>${escapeHtml(p.parliament)}</h3>
    ${nativeNameHtml(p)}
    <div class="detail-summary">
      <div class="detail-summary-col">
        <div class="detail-field"><span class="field-label">Implementation Status</span>${statusHtml(p)}</div>
        <div class="detail-field"><span class="field-label">Code</span><span class="field-value"><span class="type-badge">${escapeHtml(p.shortcode)}</span></span></div>
        <div class="detail-field"><span class="field-label">Country</span><span class="field-value">${escapeHtml(p.country)}</span></div>
        <div class="detail-field"><span class="field-label">Type</span><span class="field-value"><span class="type-badge">${escapeHtml(p.type)}</span></span></div>
      </div>
      <div class="detail-summary-sep"></div>
      <div class="detail-summary-col">
        <div class="detail-field"><span class="field-label">Languages</span><span class="field-value">${escapeHtml((p.languages || []).join(', ') || '—')}</span></div>
        <div class="detail-field"><span class="field-label">Chambers</span><span class="field-value">${escapeHtml(chambersText(p))}</span></div>
        <div class="detail-field"><span class="field-label">Verified</span><span class="field-value">${verifiedTick(p)}${escapeHtml(p.verified || '—')}</span></div>
      </div>
    </div>

    <hr class="detail-divider">

    <h4>Feasibility Score</h4>
    <div class="score-cell" style="margin-bottom:8px">
      <div class="score-bar" style="flex:1"><div class="score-bar-fill" style="width:${(f.total / f.max * 100).toFixed(0)}%;background:${sc}"></div></div>
      <span class="score-text" style="font-size:15px;font-weight:500">${f.total} / ${f.max}</span>
    </div>

    ${renderTierLine(tiers)}

    <hr class="detail-divider">

    <div>
      <h4>Criteria</h4>
      <div class="criteria-detail-2col">
        ${renderCriteriaDetail(criteria)}
      </div>
    </div>

  `;

  document.getElementById('backToOverview').addEventListener('click', () => {
    state.selectedParliament = null;
    document.querySelectorAll('.data-table tbody tr').forEach(r => r.classList.remove('selected'));
    markSelectedOnMap();
    renderSidebarStats();
    // In the one-column layout, return to the row or the map the parliament was chosen from
    if (NARROW_LAYOUT.matches) {
      const origin = state.activeView === 'table'
        ? document.querySelector(`.data-table tbody tr[data-shortcode="${p.shortcode}"]`)
        : document.getElementById('mapContainer');
      if (origin) origin.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // The link leads to the page of the parliament; a plain click opens the profile here, without loading that page
  document.getElementById('openProfileBtn').addEventListener('click', event => {
    if (opensElsewhere(event)) return;
    event.preventDefault();
    openProfile(p);
  });
}

// ─── Section 7b: Profile Overlay ───

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// OPTV Status, named Implementation Status on the site, as three squares, of which as many are filled as the status has advanced: none for Not started, one for Research, two for In development, three for Operational. The label, a sentence that says the status in full (STATUS_TEXT), is in the HTML and shows as a popover on pointing, on keyboard focus and on a click or tap (style.css, initStatusMarks). status_html in scripts/render_profile.py draws the same for the page of a profile: the two must stay alike
function statusHtml(p) {
  const level = STATUS_ORDER.indexOf(p.optv_status);
  if (level < 0) return '<span class="field-value">—</span>';
  const squares = [1, 2, 3].map(n => (n <= level ? '<i class="on"></i>' : '<i></i>')).join('');
  return `<span class="field-value status-marks" tabindex="0"><span class="status-squares" aria-hidden="true">${squares}</span><span class="status-label">${escapeHtml(STATUS_TEXT[p.optv_status])}</span></span>`;
}

// The label of a status opens on a click or tap on its squares and closes on the next one, on a click elsewhere, on Escape and on scrolling. One set of handlers for all of them: in the table, the sidebar and the profile
function initStatusMarks() {
  const close = except => document.querySelectorAll('.status-marks.open').forEach(marks => {
    if (marks !== except) marks.classList.remove('open');
  });
  // In the table the label is centred above its squares, which stand near the left edge on a phone: move it as far as it takes to stay inside the box of the table, which cuts off what leaves it. In a summary the styles alone keep it in place
  const place = marks => {
    const frame = marks.closest('.table-container');
    if (!frame) return;
    const label = marks.querySelector('.status-label');
    label.style.removeProperty('--shift');
    const box = label.getBoundingClientRect();
    const bounds = frame.getBoundingClientRect();
    const left = Math.max(bounds.left, 0) + 8;
    const right = Math.min(bounds.right, document.documentElement.clientWidth) - 8;
    const shift = box.left < left ? left - box.left : Math.min(right - box.right, 0);
    if (shift) label.style.setProperty('--shift', `${shift}px`);
  };
  document.addEventListener('click', event => {
    const marks = event.target.closest('.status-marks');
    if (!marks) return;
    close(marks);
    place(marks);
    marks.classList.toggle('open');
  });
  // Before the label shows on pointing or on keyboard focus
  ['pointerover', 'focusin'].forEach(type => document.addEventListener(type, event => {
    const marks = event.target.closest?.('.status-marks');
    if (marks) place(marks);
  }));
  // Elsewhere: the press itself, which a touch screen reports for every place of the page (a click only for what can be clicked)
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.status-marks')) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !document.querySelector('.status-marks.open')) return;
    close();
    // The squares that were clicked have the focus, which a key turns into a keyboard focus that shows the label again
    document.activeElement?.closest('.status-marks')?.blur();
    // Escape closes the label only, not the profile it stands in as well
    event.stopImmediatePropagation();
  });
  // Scrolling of the page or of a box in it (the profile, the table on a phone)
  window.addEventListener('scroll', () => close(), { passive: true, capture: true });
}

// The Summary's Chambers value as the profile writes it: "Unicameral" or "Bicameral: {chamber}, {chamber}"
function chambersText(p) {
  const chambers = p.chambers;
  if (!chambers?.structure) return '—';
  return chambers.names?.length ? `${chambers.structure}: ${chambers.names.join(', ')}` : chambers.structure;
}

// Native name below the parliament's English name (Summary row Native Name); each " / " version
// is isolated so right-to-left names keep their own direction in the left-aligned line
function nativeNameHtml(p) {
  if (!p || !p.native_name) return '';
  const versions = p.native_name.split(' / ').map(v => `<bdi>${escapeHtml(v)}</bdi>`);
  return `<p class="name-native">${versions.join(' / ')}</p>`;
}

// Link to the updates concerning this parliament, with their number; nothing if it has none
function updatesLink(p, cls, label) {
  if (!p || !p.updates) return '';
  const href = `${OPTV.root}updates/${encodeURIComponent(p.shortcode)}/`;
  return `<a class="${cls}" href="${href}"><span class="icon-clock-3" aria-hidden="true"></span>${label} (${p.updates})</a>`;
}

// Tick in a circle in front of the Verified date of a profile
function verifiedTick(p) {
  if (!p || !p.verified) return '';
  const label = `Verified ${escapeHtml(p.verified)}`;
  return `<span class="verified-tick icon-ok-circled" title="${label}" role="img" aria-label="${label}"></span>`;
}

// A profile has a page of its own, /report/{CODE}/, which scripts/build_report.py writes with the profile in its HTML
// (scripts/render_profile.py): it can be linked, found by search engines and read without scripts. That page is this
// page with the profile open. Opening a profile here changes the address to the page of the parliament without
// loading it and takes the profile from it; the browser's back button (or back gesture) closes it, and closing returns
// to the place the profile was opened from. The filters stay in the query string behind it: /report/DE/?region=Europe.
// A profile that was opened by a link on another page of this site (a country on a map of the Findings page, a
// parliament of an update) leads back there: the button on its left names that page and goes back in the browser's
// history. The close button always shows the Report.

// The page of this site that a link to a profile was followed from, as the name on the back
// button, or null: the visitor came from elsewhere, opened the link in a new tab or window
// (there is no page to go back to), or came from the Report itself
function pageBefore() {
  let from;
  try {
    from = new URL(document.referrer);
  } catch (err) {
    return null;
  }
  if (from.origin !== location.origin || !from.href.startsWith(OPTV.root) || history.length < 2) return null;
  const page = from.href.slice(OPTV.root.length).split(/[?#]/)[0].replace(/index\.html$/, '');
  if (page.startsWith('updates/')) return 'Updates';
  if (page.startsWith('findings/')) return 'Findings';
  if (page.startsWith('background/')) return 'Background';
  return page === '' ? 'Introduction' : null;
}

// Whether the open profile is the one a link from another page of this site led to
function ledHere() {
  return Boolean(history.state && history.state.linked && state.cameFrom);
}

function backFromProfile() {
  if (ledHere()) history.back();
  else closeProfile();
}

// The parliament whose page the address names (/report/{CODE}/), or null on the Report itself
function profileFromPath() {
  if (!location.pathname.startsWith(REPORT_PATH)) return null;
  let code;
  try {
    code = decodeURIComponent(location.pathname.slice(REPORT_PATH.length).split('/')[0]);
  } catch (err) {
    return null; // not a valid encoding
  }
  return state.data.find(p => p.shortcode === code) || null;
}

function openProfile(p) {
  history.pushState({ profile: p.shortcode }, '', `${REPORT_PATH}${encodeURIComponent(p.shortcode)}/${location.search}`);
  showProfileOverlay(p, true);
}

function closeProfile() {
  const entry = history.state;
  if (entry && entry.profile && !entry.linked) {
    history.back(); // the popstate handler hides the profile
  } else {
    // The page of the parliament itself: there is no entry to go back to within the report
    history.replaceState(null, '', REPORT_PATH + location.search);
    hideProfileOverlay();
  }
}

function onHistoryChange() {
  // Another entry of the history can hold other filters
  if (location.search !== state.addressQuery) {
    readAddress();
    syncFilterControls();
    syncViewButtons();
    onFilterChange();
  }
  const p = profileFromPath();
  if (p) showProfileOverlay(p, true);
  else if (state.profileOverlayOpen) hideProfileOverlay();
}

// Title and address of the page, for the browser's tab and history and for search engines, follow what the page shows:
// the Report, or the profile of a parliament, whose title and address are those of its own page
const reportHead = { title: REPORT_TITLE, canonical: '' };
const profileHeads = {};

function setHead(head) {
  if (!head) return;
  document.title = head.title;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && head.canonical) canonical.href = head.canonical;
}

// The page as it arrived: the Report, or the page of a parliament with its profile in place
function readHead() {
  const canonical = document.querySelector('link[rel="canonical"]');
  const address = canonical ? canonical.href : '';
  const arrived = document.querySelector('#profileOverlayBody article[data-profile]');
  if (arrived) profileHeads[arrived.dataset.profile] = { title: document.title, canonical: address };
  reportHead.canonical = arrived ? address.replace(/[^/]+\/$/, '') : address;
}

// moved: the profile was opened on this page (not by loading the page of the parliament), so the page starts anew for the reader
async function showProfileOverlay(p, moved = false) {
  if (!state.profileOverlayOpen) state.returnScrollY = window.scrollY;
  state.profileOverlayOpen = true;
  state.profileCode = p.shortcode;
  // The sidebar shows the same parliament when the profile closes
  if (state.selectedParliament !== p.shortcode) {
    state.selectedParliament = p.shortcode;
    renderSidebarDetail(p);
    markSelectedOnMap();
    mapToSelected();
  }

  // The profile in place of the filters, the map and the table (style.css)
  document.querySelector('main').classList.add('profile-open');
  document.getElementById('reportTitle').hidden = true;
  // The back button names where it leads: the page the visitor came from, or the Report's overview
  document.getElementById('profileBackBtn').textContent = `← ${ledHere() ? state.cameFrom : 'Overview'}`;

  // The page arrived with this profile, or it is still there from the last time
  const body = document.getElementById('profileOverlayBody');
  const there = body.querySelector('article[data-profile]');
  if (there && there.dataset.profile === p.shortcode) {
    profileShown(p, moved);
    return;
  }

  body.innerHTML = '<div class="loading">Loading profile…</div>';
  window.scrollTo(0, 0);

  try {
    const resp = await fetch(profileHref(p.shortcode), { cache: 'no-cache' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const page = new DOMParser().parseFromString(await resp.text(), 'text/html');
    const article = page.querySelector('#profileOverlayBody article[data-profile]');
    if (!article) throw new Error('the page holds no profile');
    if (state.profileCode !== p.shortcode) return; // another profile was opened meanwhile
    const canonical = page.querySelector('link[rel="canonical"]');
    profileHeads[p.shortcode] = { title: page.title, canonical: canonical ? canonical.getAttribute('href') : '' };
    body.replaceChildren(document.adoptNode(article));
    profileShown(p, moved);
  } catch (err) {
    console.error('Failed to load the profile:', err);
    if (state.profileCode !== p.shortcode) return;
    body.innerHTML = '<p>Failed to load the profile. Please reload the page.</p>';
  }
}

function profileShown(p, moved) {
  const body = document.getElementById('profileOverlayBody');
  // The links of the profile are written for the address of its page, which is the address now: fix what they lead to
  body.querySelectorAll('a[href]').forEach(a => { a.href = a.href; });
  setHead(profileHeads[p.shortcode]);
  if (!moved) return;
  window.scrollTo(0, 0);
  // A reader of the keyboard or a screen reader starts at the name of the parliament
  const heading = body.querySelector('h1');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  OPTV.pageView();
}

// The two buttons beside the close button of a profile, PDF and then Copy link. Copy link: the published address of the profile (the canonical address of its page), without the filters of the Report behind it, then a tick and a note for a moment. PDF: the print dialog of the browser, in which the reader saves the profile as a PDF; the print styles of style.css lay the profile out for paper, with the print-only parts that scripts/render_profile.py writes into it
function initProfileActions() {
  const copyBtn = document.getElementById('profileCopyBtn');
  const icon = copyBtn.firstElementChild;
  const done = copyBtn.lastElementChild;
  let timer;
  copyBtn.addEventListener('click', async () => {
    const code = state.profileCode;
    if (!code) return;
    const head = profileHeads[code];
    const address = head && head.canonical ? head.canonical : `${reportHead.canonical}${encodeURIComponent(code)}/`;
    let copied = true;
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // No clipboard access (file:// or denied): the address bar shows the address of the profile
      copied = false;
    }
    icon.className = copied ? 'icon-ok' : 'icon-link';
    done.textContent = copied ? 'Link copied' : 'Copy the address from the address bar';
    copyBtn.classList.add('copied');
    clearTimeout(timer);
    timer = setTimeout(() => {
      icon.className = 'icon-link';
      done.textContent = '';
      copyBtn.classList.remove('copied');
    }, copied ? 1500 : 3000);
  });

  document.getElementById('profilePdfBtn').addEventListener('click', () => {
    // Only a profile that is in place, not one that is still loading
    if (document.querySelector('#profileOverlayBody article[data-profile]')) window.print();
  });
}

function hideProfileOverlay() {
  state.profileOverlayOpen = false;
  state.profileCode = null;

  document.querySelector('main').classList.remove('profile-open');
  document.getElementById('reportTitle').hidden = false;
  setHead(reportHead);
  // The window may have changed size while the map was hidden
  if (state.activeView === 'map') fitMap();
  window.scrollTo(0, state.returnScrollY);
}

// ─── Section 8: Filter Bar UI ───


function renderCriteriaFilters() {
  const container = document.getElementById('criteriaFilters');

  // One tab per category, with one card per filter: its name, a × that shows while the filter is in use, the tier of the score it feeds, and a select with its answers
  const cats = [...new Set(TAB_FILTERS.map(filter => filter.cat))].map(cat => ({ cat, filters: TAB_FILTERS.filter(filter => filter.cat === cat) }));

  // Build tab bar + panels
  container.innerHTML = `
    <div class="criteria-tabs">
      ${cats.map(({ cat }, i) => `
        <button class="criteria-tab${i === 0 ? ' active' : ''}" data-tab="${i}">
          ${TAB_ICONS[cat] ? `<span class="${TAB_ICONS[cat]}" aria-hidden="true"></span>` : ''}<span>${escapeHtml(cat)}</span><span class="criteria-tab-badge" data-tab-badge="${i}"></span>
        </button>
      `).join('')}
    </div>
    ${cats.map(({ filters }, i) => `
      <div class="criteria-tab-panel${i === 0 ? ' active' : ''}" data-panel="${i}">
        <div class="criteria-columns">
          ${filters.map(filter => `
            <div class="criteria-card" data-filter-box="${filter.id}">
              <div class="criteria-card-header" title="${escapeHtml(filter.basis)}">
                <span class="criteria-filter-name">${escapeHtml(filter.name)}</span>
                <button type="button" class="filter-clear" data-clear="${filter.id}" title="Remove this filter" aria-label="Remove filter ${escapeHtml(filter.name)}">&times;</button>
                ${filter.tier ? `<span class="criteria-tier-tag" title="Counts for the ${TIER_INFO[filter.tier].label} part of the score">${TIER_INFO[filter.tier].label}</span>` : ''}
              </div>
              <select class="criteria-select" data-filter="${filter.id}" aria-label="${escapeHtml(filter.name)}">
                ${filterOptions(filter)}
              </select>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}
  `;

  // Tab switching
  container.querySelectorAll('.criteria-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      container.querySelectorAll('.criteria-tab').forEach(t => t.classList.remove('active'));
      container.querySelectorAll('.criteria-tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      container.querySelector(`.criteria-tab-panel[data-panel="${tab.dataset.tab}"]`).classList.add('active');
    });
  });

  container.querySelectorAll('.criteria-select').forEach(bindFilterSelect);
}

// The options of a filter's select: "Any", then its answers
function filterOptions(filter) {
  return `<option value="">Any</option>${Object.entries(filter.values).map(([value, label]) => `
    <option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('')}`;
}

// A select with data-filter sets the values of that filter
function bindFilterSelect(sel) {
  sel.addEventListener('change', () => {
    const values = sel.value ? sel.value.split(',') : [];
    if (values.length) state.filters.values[sel.dataset.filter] = values;
    else delete state.filters.values[sel.dataset.filter];
    sel.querySelector('option[data-several]:not(:checked)')?.remove();
    onFilterChange();
  });
}

function updateCriteriaTabBadges() {
  const container = document.getElementById('criteriaFilters');
  container.querySelectorAll('.criteria-tab-panel').forEach(panel => {
    const idx = panel.dataset.panel;
    const selects = panel.querySelectorAll('.criteria-select');
    let activeCount = 0;
    selects.forEach(sel => { if (sel.value !== '') activeCount++; });
    const badge = container.querySelector(`.criteria-tab-badge[data-tab-badge="${idx}"]`);
    if (badge) {
      badge.textContent = activeCount > 0 ? activeCount : '';
      badge.classList.toggle('visible', activeCount > 0);
    }
  });
}

function renderFilterBar() {
  // Criteria filters — grouped by category with select dropdowns
  renderCriteriaFilters();

  // Type dropdown: the three types, each with the number of its parliaments
  const typeSelect = document.getElementById('typeSelect');
  typeSelect.innerHTML = TYPE_ORDER.map(type =>
    `<option value="${type}">${type} (${state.data.filter(p => p.type === type).length})</option>`).join('');
  typeSelect.addEventListener('change', () => {
    state.filters.type = typeSelect.value;
    onFilterChange();
  });

  // Region dropdown, next to the type: its values are the world regions of the data
  const regionSelect = document.getElementById('regionSelect');
  regionSelect.innerHTML = filterOptions(REGION_FILTER);
  bindFilterSelect(regionSelect);

  // Score slider
  const minScoreSlider = document.getElementById('minScoreSlider');
  minScoreSlider.addEventListener('input', () => {
    state.filters.min = parseInt(minScoreSlider.value, 10) || 0;
    document.getElementById('minScoreValue').textContent = state.filters.min;
    onFilterChange();
  });

  // The × of a filter in the form switches that filter off. The × is gone then: the keyboard focus goes to the filter's control
  document.getElementById('filterContent').addEventListener('click', e => {
    const btn = e.target.closest('[data-clear]');
    if (!btn) return;
    clearFilter(btn.dataset.clear);
    btn.closest('[data-filter-box]').querySelector('select, input')?.focus();
  });

  // Reset buttons
  document.getElementById('resetFilters').addEventListener('click', resetFilters);
  document.getElementById('resetFiltersEmpty').addEventListener('click', resetFilters);

  // Mobile filter toggle
  const toggle = document.getElementById('filterToggle');
  const content = document.getElementById('filterContent');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    content.classList.toggle('open');
  });

  placeViewToggle();
  PHONE_LAYOUT.addEventListener('change', placeViewToggle);
}

// On phones the filters fold away, but the Table/Map switch stays visible next to the Filters button
function placeViewToggle() {
  const viewToggle = document.getElementById('viewToggle');
  if (PHONE_LAYOUT.matches) document.getElementById('filterBarTop').appendChild(viewToggle);
  else document.querySelector('.filter-score-row').prepend(viewToggle);
}

// ─── Section 9: View Switching & Rendering ───

function renderCurrentView() {
  const tableContainer = document.getElementById('tableContainer');
  const mapContainer = document.getElementById('mapContainer');
  const loading = document.getElementById('loading');
  const emptyState = document.getElementById('emptyState');

  loading.style.display = 'none';

  if (state.filteredData.length === 0) {
    tableContainer.style.display = 'none';
    mapContainer.style.display = 'none';
    emptyState.style.display = 'flex';
    return;
  }

  emptyState.style.display = 'none';

  if (state.activeView === 'table') {
    tableContainer.style.display = 'block';
    mapContainer.style.display = 'none';
    renderTable();
  } else {
    tableContainer.style.display = 'none';
    mapContainer.style.display = 'block';
    renderMap();
  }
}

function syncViewButtons() {
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === state.activeView);
  });
}

function switchView(view) {
  state.activeView = view;
  syncViewButtons();
  writeAddress();

  renderCurrentView();
  renderSidebarStats();
}

// ─── Section 11: Initialization ───

document.addEventListener('DOMContentLoaded', async () => {
  // The links written into the page are relative to its address, which changes when a profile opens or closes (/report/ and /report/{CODE}/): fix what they lead to
  document.querySelectorAll('a[href]').forEach(a => { a.href = a.href; });
  // The same for the mark in the head of the printed profile
  document.querySelectorAll('.print-masthead img').forEach(img => { img.src = img.src; });
  readHead();
  // Before the handlers below: Escape closes an open status label first, and the profile only when none is open
  initStatusMarks();

  // The filters, the map and the sidebar wait for the data (data-await) and show once drawn, or with the message that it could not be loaded
  const ok = await loadData();
  if (!ok) {
    OPTV.ready();
    return;
  }
  // The heading of the Report, for search engines and screen readers; the page of a parliament arrives without it, its heading being the name of the parliament
  if (!document.getElementById('reportTitle')) {
    document.querySelector('main').insertAdjacentHTML('afterbegin', `<h1 class="visually-hidden" id="reportTitle" hidden>Integration Feasibility Report of ${state.data.length} parliaments</h1>`);
  }
  initMap();

  // The filter bar needs the world regions of the data; the address says which filters, view and sort order to start with
  renderFilterBar();
  readAddress();
  // The page of a parliament starts with the report of that parliament's type, unless the address names one, so that the report behind the profile lists it
  const entry = profileFromPath();
  if (entry && !new URLSearchParams(location.search).has('type')) state.filters.type = entry.type;
  mapFollowsType(true);
  syncFilterControls();
  syncViewButtons();

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Profile overlay close buttons
  document.getElementById('profileBackBtn').addEventListener('click', backFromProfile);
  document.getElementById('profileCloseBtn').addEventListener('click', closeProfile);
  initProfileActions();
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.profileOverlayOpen) {
      closeProfile();
    }
  });

  // The report restores the scroll position itself when a profile closes
  history.scrollRestoration = 'manual';
  window.addEventListener('popstate', onHistoryChange);

  // Initial render
  onFilterChange();
  OPTV.ready();

  // The page of a parliament (/report/{CODE}/) shows its profile; closing it leads to the Report, and the back button to the page of this site that the link was on
  const linked = profileFromPath();
  if (linked) {
    state.cameFrom = pageBefore();
    history.replaceState({ profile: linked.shortcode, linked: true }, '', location.href);
    showProfileOverlay(linked);
  }

  // Responsive resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (state.activeView === 'map' && !state.profileOverlayOpen) {
        fitMap();
      }
    }, 250);
  });
});
