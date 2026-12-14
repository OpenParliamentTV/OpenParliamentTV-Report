/* ================================================================
   Parliament Data Explorer — app.js
   ================================================================ */

// ─── Section 1: Constants & Configuration ───

const TYPE_ORDER = ['National', 'Regional', 'Supranational'];

function scoreColorHex(score, max) {
  return scoreColor(score, max);
}

// The data folder of the site, built by scripts/build_report.py: parliaments.json and profiles/
const DATA_ROOT = OPTV.root + 'db/';

const STAGE2_FORMAT_URL = 'https://github.com/OpenParliamentTV/OpenParliamentTV-Architecture/blob/main/STAGE2-FORMAT.md';

// OPTV implementation of a parliament: its adapter in OpenParliamentTV-Tools and its Data repository
const OPTV_TOOLS_URL = 'https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/';
const OPTV_DATA_URL = 'https://github.com/OpenParliamentTV/OpenParliamentTV-Data-';

// OPTV Status values from least to most advanced (sort order of the Status column)
const STATUS_ORDER = ['Not started', 'Research', 'In development', 'Operational'];

// Layout breakpoints (keep in sync with the media queries in style.css)
const NARROW_LAYOUT = window.matchMedia('(max-width: 1023px)'); // one column: the sidebar below the map or table
const PHONE_LAYOUT = window.matchMedia('(max-width: 767px)');   // filters folded behind the Filters button

const TABLE_COLUMNS = [
  { key: 'rank', label: '#', sortable: false, cls: 'col-rank' },
  { key: 'shortcode', label: 'Code', sortable: true, cls: 'col-code' },
  { key: 'country', label: 'Country', sortable: true, cls: 'col-country' },
  { key: 'optv_status', label: 'Status', sortable: true, cls: 'col-status' },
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
  mapTarget: '', // the region the map is on its way to (from one region to another it goes by way of the world)
  mapFocus: '',  // the country a tap on the world went to: the map of its region shows it
  mapAt: null,   // the place in the middle of a region's map that is wider than its box, in the units of the drawing; null until the map is placed
  filters: { type: '', min: 0, values: {} }, // values: filter id → the values that pass (filters.js)
  addressQuery: '', // the query string the state was last read from or written to
  activeView: 'map',
  sortColumn: 'score',
  sortDirection: 'desc',
  selectedParliament: null,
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
    state.hexmap = json.hexmap || null;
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
  return (f.type ? 1 : 0) + (f.min > 0 ? 1 : 0) + Object.keys(f.values).length;
}

function resetFilters() {
  state.filters = { type: '', min: 0, values: {} };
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
  updateActiveChips();
  updateCriteriaTabBadges();
  renderCurrentView();
  renderSidebarStats();
}

function updateFilterCount() {
  const count = countActiveFilters();
  const el = document.getElementById('filterCount');
  el.textContent = count > 0 ? count : '';
}

function updateFilterSummary() {
  const filtered = state.filteredData;
  const total = state.data.length;
  const typeCounts = {};
  TYPE_ORDER.forEach(t => typeCounts[t] = 0);
  filtered.forEach(p => typeCounts[p.type] = (typeCounts[p.type] || 0) + 1);
  const parts = TYPE_ORDER.filter(t => typeCounts[t] > 0).map(t => `${typeCounts[t]} ${t}`);
  const el = document.getElementById('filterSummary');
  el.innerHTML =
    `<strong>${filtered.length}</strong> / ${total} parliaments (${parts.join(', ')})`;
}

function updateActiveChips() {
  const container = document.getElementById('activeChips');
  const f = state.filters;
  const chips = [];

  if (f.type) chips.push({ label: `Type: ${f.type}`, reset: () => { f.type = ''; } });
  for (const filter of REPORT_FILTERS) {
    const values = f.values[filter.id];
    if (values) chips.push({ label: `${filter.name}: ${reportValueLabel(filter, values)}`, reset: () => { delete f.values[filter.id]; } });
    if (filter === REGION_FILTER && f.min > 0) chips.push({ label: `Score ≥ ${f.min}`, reset: () => { f.min = 0; } });
  }

  container.innerHTML = chips.map((c, i) =>
    `<span class="active-chip">${escapeHtml(c.label)} <span class="chip-remove" data-idx="${i}">&times;</span></span>`
  ).join('');

  container.querySelectorAll('.chip-remove').forEach((el, i) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      chips[i].reset();
      syncFilterControls();
      onFilterChange();
    });
  });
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
      <td class="col-code"><span class="type-badge">${escapeHtml(p.shortcode)}</span><span class="code-country">${escapeHtml(p.country)}</span></td>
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
      // The Status link opens the implementation without selecting the row
      if (e.target.closest('a')) return;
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
// A country has the colour of its national parliament's score if that parliament passes the filters, and a neutral
// fill if not. The regional parliaments and the European Parliament have no country of their own on the map: on the
// map of their world region they are dots at their seats, in the colour of their score; the map of the world does
// not show them. A click or tap selects a parliament; on a touch screen a tap on
// the world goes to the world region that was tapped, since a hexagon of the world is too small to hit. There, and on
// a phone, a hexagon of a region's map keeps a least size (hexmap.js, style.css): the map then is wider than its box
// and moves sideways in it, first showing the country that was tapped, and the dots are larger.

const MAP_PIN = 4.5;       // radius of a dot in pixels, at any size of the map
const MAP_PIN_TOUCH = 7;   // on a touch screen and on a phone
const MAP_PIN_HIT = 10;    // and the radius there within which a finger hits the dot
const MAP_STILL = window.matchMedia('(prefers-reduced-motion: reduce)');
const MAP_COARSE = window.matchMedia('(pointer: coarse)');
let mapRun = 0;

const mapGrid = () => (state.mapRegion ? state.hexmap.regions[state.mapRegion] : state.hexmap.world);
const mapTouch = () => MAP_COARSE.matches || PHONE_LAYOUT.matches;

function renderMap() {
  const container = document.getElementById('hexMap');
  if (!state.hexmap || !state.hexmap.world) {
    container.innerHTML = '<p class="findings-fallback">The map cannot be drawn from this data.</p>';
    return;
  }
  const { HEX, middle, outline, pieces, bounds, viewBox } = HEXMAP;
  const grid = mapGrid();
  const shown = new Set(state.filteredData.map(p => p.shortcode));
  const byCode = Object.fromEntries(state.data.map(p => [p.shortcode, p]));
  const national = state.data.filter(p => p.type === 'National' && grid.hexes[p.shortcode]);
  const view = bounds([...national.flatMap(p => grid.hexes[p.shortcode]), ...grid.land], HEX * (state.mapRegion ? 0.6 : 1.4));
  // The maps of the regions are drawn with hexagons of one size, at which the widest region fills the width
  // (HEXMAP.share), so a narrow region does not fill it; on a narrow screen it does (style.css), and on a touch
  // screen or a phone it is at least as wide as hexagons of the least size take (--least)
  const fit = state.mapRegion ? HEXMAP.share(state.hexmap.regions, state.mapRegion) : 1;

  const land = grid.land.length ? `<path class="fx-geo-land" d="${outline(grid.land)}"></path>` : '';
  const countries = national.map(p => {
    const hexes = grid.hexes[p.shortcode];
    const middles = pieces(hexes)[0].map(middle);
    const centre = [0, 1].map(axis => middles.reduce((sum, spot) => sum + spot[axis], 0) / middles.length);
    const [x, y] = middles.reduce((best, spot) => (Math.hypot(spot[0] - centre[0], spot[1] - centre[1]) < Math.hypot(best[0] - centre[0], best[1] - centre[1]) ? spot : best));
    const on = shown.has(p.shortcode);
    const fill = on ? ` style="fill:${scoreColor(p.feasibility.total, p.feasibility.max)}"` : '';
    const code = `<text class="fx-hex-code" x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.36em">${escapeHtml(p.shortcode)}</text>`;
    const attrs = on
      ? ` data-p="${escapeHtml(p.shortcode)}" role="button" tabindex="0" aria-label="${escapeHtml(`${p.parliament}, ${p.country}: ${p.feasibility.total} of ${p.feasibility.max} points`)}"`
      : ' aria-hidden="true"';
    return `<g class="hex-country${on ? '' : ' hex-off'}"${attrs}><path class="fx-geo-shape"${fill} d="${outline(hexes)}"></path>${code}</g>`;
  }).join('');

  // The dots, on the map of a world region only (on the world they would lie on top of each other): every parliament
  // that is no national parliament and passes the filters, at its seat. A dot whose place lies outside its country
  // on this map (the map is drawn by hand in places) stands on the country's nearest hexagon
  const pins = state.filteredData.filter(p => state.mapRegion && p.type !== 'National' && grid.pins && grid.pins[p.shortcode]).map(p => {
    let [x, y] = grid.pins[p.shortcode].map(value => value * HEX);
    const home = (grid.hexes[p.shortcode.split('-')[0]] || []).map(middle);
    if (home.length) {
      const [hx, hy] = home.reduce((best, spot) => (Math.hypot(spot[0] - x, spot[1] - y) < Math.hypot(best[0] - x, best[1] - y) ? spot : best));
      const away = Math.hypot(hx - x, hy - y);
      if (away > HEX * 0.5) {
        x = hx + (x - hx) / away * HEX * 0.3;
        y = hy + (y - hy) / away * HEX * 0.3;
      }
    }
    const label = escapeHtml(`${p.parliament}, ${p.country}: ${p.feasibility.total} of ${p.feasibility.max} points`);
    const colour = scoreColor(p.feasibility.total, p.feasibility.max);
    return `<g class="hex-pin${p.type === 'Supranational' ? ' hex-pin-diamond' : ''}" data-p="${escapeHtml(p.shortcode)}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" role="button" tabindex="0" aria-label="${label}">${
      p.type === 'Supranational' ? `<rect style="fill:${colour}"></rect>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" style="fill:${colour}"></circle>`
    }<circle class="hex-pin-hit" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}"></circle></g>`;
  }).join('');

  container.className = `fx-geo fx-hex hex-report${state.mapRegion ? '' : ' fx-hex-fine'}`;
  const least = state.mapRegion ? `;--least:${HEXMAP.least(view).toFixed(0)}px` : '';
  container.innerHTML = `<svg viewBox="${viewBox(view)}" style="--fit:${(fit * 100).toFixed(1)}%${least}" data-shows="${escapeHtml(state.mapRegion)}" focusable="false">${land}${countries}${pins}</svg>`;
  document.querySelectorAll('#mapZoom .fx-zoom-button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.zoomRegion === state.mapTarget)));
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
  const r = (mapTouch() ? MAP_PIN_TOUCH : MAP_PIN) * unit;
  const hit = (mapTouch() ? MAP_PIN_HIT : MAP_PIN) * unit;
  svg.querySelectorAll('.hex-pin').forEach(pin => {
    const [x, y] = [Number(pin.dataset.x), Number(pin.dataset.y)];
    pin.querySelector('.hex-pin-hit').setAttribute('r', hit.toFixed(2));
    const circle = pin.querySelector('circle:not(.hex-pin-hit)');
    if (circle) circle.setAttribute('r', r.toFixed(2));
    const rect = pin.querySelector('rect');
    if (rect) {
      const side = r * 1.7;
      rect.setAttribute('x', (x - side / 2).toFixed(2));
      rect.setAttribute('y', (y - side / 2).toFixed(2));
      rect.setAttribute('width', side.toFixed(2));
      rect.setAttribute('height', side.toFixed(2));
      rect.setAttribute('transform', `rotate(45 ${x} ${y})`);
    }
  });
  placeMap(svg);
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
    state.mapAt = country ? HEXMAP.across(hexes[country]) : view.x + view.width / 2;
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
  const mark = state.selectedParliament && document.querySelector(`#hexMap [data-p="${CSS.escape(state.selectedParliament)}"]`);
  if (mark) outlineOnMap(mark, 'hex-selected');
}

// The map goes to a world region, or back to the world: the new drawing is made, and the countries move from their
// old places into their new shapes (HEXMAP.move). From one region to another it goes by way of the world. focus is
// the country that the map of the region shows first, where it is wider than its box
function zoomMap(region, focus = '') {
  if (region === state.mapTarget) return;
  state.mapTarget = region;
  const run = (mapRun += 1);
  const step = (to, duration) => {
    const before = document.querySelector('#hexMap > svg:not(.fx-hex-ghost)');
    const old = before && !MAP_STILL.matches ? HEXMAP.snapshot(before) : null;
    state.mapRegion = to;
    state.mapFocus = focus;
    state.mapAt = null;
    renderMap();
    if (old) HEXMAP.move(document.querySelector('#hexMap > svg'), old, duration);
  };
  if (state.mapRegion && region && state.mapRegion !== region && !MAP_STILL.matches) {
    step('', 450);
    setTimeout(() => {
      if (mapRun === run) step(region, 600);
    }, 520);
  } else {
    step(region, 600);
  }
}

// The country of the hexagon of the world nearest to a click or tap, as its national parliament
function mapCountryAt(svg, event) {
  const { middle } = HEXMAP;
  const box = svg.getBoundingClientRect();
  const view = svg.viewBox.baseVal;
  const x = view.x + (event.clientX - box.left) / box.width * view.width;
  const y = view.y + (event.clientY - box.top) / box.height * view.height;
  let best = '';
  let nearest = Infinity;
  for (const [code, cells] of Object.entries(state.hexmap.world.hexes)) {
    for (const cell of cells) {
      const [cx, cy] = middle(cell);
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
    .map(region => `<button class="fx-zoom-button" type="button" data-zoom-region="${escapeHtml(region)}" aria-pressed="${region === state.mapTarget}">${escapeHtml(region || 'World')}</button>`).join('');
  document.getElementById('mapZoom').addEventListener('click', event => {
    const button = event.target.closest('.fx-zoom-button');
    if (button) zoomMap(button.dataset.zoomRegion);
  });

  const parliamentOf = mark => state.data.find(p => p.shortcode === mark.dataset.p);
  container.addEventListener('click', event => {
    const svg = container.querySelector('svg');
    // A touch screen: a tap on the world goes to the region that was tapped
    if (svg && !state.mapRegion && mapTouch()) {
      const country = mapCountryAt(svg, event);
      if (country && country.region) zoomMap(country.region, country.shortcode);
      return;
    }
    const mark = event.target.closest('[data-p]');
    if (mark) selectParliament(parliamentOf(mark));
  });
  container.addEventListener('keydown', event => {
    const mark = event.target.closest('[data-p]');
    if (mark && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      selectParliament(parliamentOf(mark));
    }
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
    const mark = container.classList.contains('fx-hex-dragging') ? null : event.target.closest('[data-p]');
    if (!mark) return leave();
    if (mark !== over) {
      leave();
      over = mark;
      line = outlineOnMap(mark, 'hex-over');
      showTooltip(event, parliamentOf(mark), tooltip);
    } else {
      moveTooltip(event, tooltip);
    }
  });
  container.addEventListener('pointerleave', leave);
  container.addEventListener('focusin', event => {
    const mark = event.target.closest('[data-p]');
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

function renderSidebarStats() {
  if (state.selectedParliament) {
    const p = state.data.find(x => x.shortcode === state.selectedParliament);
    if (p) { renderSidebarDetail(p); return; }
  }

  const container = document.getElementById('sidebarContent');

  container.innerHTML = `
    <h3>Integration Feasibility Score</h3>
    <p class="sidebar-desc">Each parliament is scored 0–23 based on 14 criteria grouped into three tiers. The score describes how feasible it is to import a parliament's current debates into Open Parliament TV (<a href="../findings/#method">more info</a>): </p>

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
  `;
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
        <button class="profile-btn" id="openProfileBtn">Full profile &rarr;</button>
      </span>
    </div>
    <h3>${escapeHtml(p.parliament)}</h3>
    ${nativeNameHtml(p)}
    <div class="detail-summary">
      <div class="detail-summary-col">
        <div class="detail-field"><span class="field-label">Status</span>${statusHtml(p)}</div>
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

  document.getElementById('openProfileBtn').addEventListener('click', () => {
    openProfile(p);
  });
}

// ─── Section 7b: Profile Overlay ───

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Links to the OPTV implementation, for a parliament with an adapter (In development or Operational)
function optvLinks(p) {
  if (!p || (p.optv_status !== 'In development' && p.optv_status !== 'Operational')) return null;
  return { implementation: OPTV_TOOLS_URL + p.shortcode, data: OPTV_DATA_URL + p.shortcode };
}

function optvStatusCls(p) {
  const status = (p.optv_status || '').toLowerCase();
  if (status === 'operational') return 'yes';
  if (status === 'in development') return 'extractable';
  if (status === 'not started' || status === 'research') return 'unknown';
  return '';
}

// OPTV Status value, linked to the adapter when there is one
function statusHtml(p) {
  if (!p.optv_status) return '<span class="field-value">—</span>';
  const text = escapeHtml(p.optv_status);
  const links = optvLinks(p);
  const inner = links
    ? `<a class="status-link" href="${links.implementation}" target="_blank" rel="noopener" title="OPTV implementation">${text}</a>`
    : text;
  return `<span class="field-value ${optvStatusCls(p)}">${inner}</span>`;
}

// Links to the adapter and the Data repository at the end of the profile's "### OPTV implementation" note
function addOptvLinks(md, p) {
  const links = optvLinks(p);
  if (!links) return md;
  const lines = md.split('\n');
  const start = lines.findIndex(l => /^###\s+OPTV implementation\s*$/.test(l));
  if (start === -1) return md;
  let end = start + 1;
  while (end < lines.length && !/^#{2,3}\s/.test(lines[end])) end++;
  while (end > start + 1 && lines[end - 1].trim() === '') end--;
  lines.splice(end, 0,
    '',
    `- Implementation: [OpenParliamentTV-Tools/optv/parliaments/${p.shortcode}](${links.implementation})`,
    `- Data repository: [OpenParliamentTV-Data-${p.shortcode}](${links.data})`);
  return lines.join('\n');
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

// Link to the Updates page with this parliament selected, with the number of its updates; nothing if it has none
function updatesLink(p, cls, label) {
  if (!p || !p.updates) return '';
  const href = `${OPTV.root}updates/?code=${encodeURIComponent(p.shortcode)}`;
  return `<a class="${cls}" href="${href}"><span class="icon-clock-3" aria-hidden="true"></span>${label} (${p.updates})</a>`;
}

// Tick in a circle in front of the Verified date of a profile
function verifiedTick(p) {
  if (!p || !p.verified) return '';
  const label = `Verified ${escapeHtml(p.verified)}`;
  return `<span class="verified-tick icon-ok-circled" title="${label}" role="img" aria-label="${label}"></span>`;
}

// Stand-ins for the characters < > & of the profile text while it is formatted, so that the tags added here
// stay tags and a literal tag in the text (e.g. `<rede id="…">` in a code span) is shown, not interpreted
const LITERAL_CHARS = { '<': '\uE000', '>': '\uE001', '&': '\uE002' };
const LITERAL_ENTITIES = { '\uE000': '&lt;', '\uE001': '&gt;', '\uE002': '&amp;' };

function inlineFormat(text) {
  text = text.replace(/[<>&]/g, c => LITERAL_CHARS[c]);
  text = formatInline(text);
  return text.replace(/[\uE000-\uE002]/g, c => LITERAL_ENTITIES[c]);
}

function formatInline(text) {
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Backtick-wrapped URLs: render as link (not code), unless they contain {…} template placeholders
  text = text.replace(/`(https?:\/\/[^`]+)`/g, (m, url) => {
    if (/\{[^}]+\}/.test(url)) return `<code>${url}</code>`;
    return `<a href="${url}" target="_blank" rel="noopener">${url}</a>`;
  });
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // Auto-link bare URLs not already inside an <a> or <code> tag, skipping template patterns with {…}
  text = text.replace(/(^|[^"'>])(https?:\/\/[^\s<)\]"\uE000\uE001]+)/g, (match, pre, url) => {
    if (/\{[^}]+\}/.test(url)) return match; // skip template URLs
    // Strip trailing punctuation that's likely not part of the URL
    const trailingMatch = url.match(/([.,;:!?)]+)$/);
    const trailing = trailingMatch ? trailingMatch[1] : '';
    const cleanUrl = trailing ? url.slice(0, -trailing.length) : url;
    return `${pre}<a href="${cleanUrl}" target="_blank" rel="noopener">${cleanUrl}</a>${trailing}`;
  });
  // Link plain mentions of STAGE2-FORMAT.md, not those already in a link, URL or code span
  text = text.replace(/(^|[^\w\/>.-])STAGE2-FORMAT\.md(?![\w-])/g,
    `$1<a href="${STAGE2_FORMAT_URL}" target="_blank" rel="noopener">STAGE2-FORMAT.md</a>`);
  return text;
}

function colorCodeValue(text) {
  // Mark data availability values with their class (style.css mutes No and Unknown)
  const stripped = text.replace(/<[^>]+>/g, '').trim();
  const lower = stripped.toLowerCase();
  if (lower === 'yes') return `<span class="field-value yes">${text}</span>`;
  if (lower === 'no') return `<span class="field-value no">${text}</span>`;
  if (lower === 'extractable') return `<span class="field-value extractable">${text}</span>`;
  if (lower === 'partial') return `<span class="field-value partial">${text}</span>`;
  if (lower === 'unknown') return `<span class="field-value unknown">${text}</span>`;
  return text;
}

function colorCodeScore(text, max) {
  // Color-code a score cell value using the score color scale
  const stripped = text.replace(/<[^>]+>/g, '').trim();
  const num = parseInt(stripped, 10);
  if (isNaN(num)) return text;
  const color = scoreTextColor(num, max);
  return `<span style="color:${color};font-weight:500">${text}</span>`;
}

function renderMarkdownTable(tableLines) {
  const dataRows = tableLines.filter(line => !line.match(/^\|[\s\-:|]+\|$/));
  if (dataRows.length === 0) return '';

  const parseRow = (line) => line.split('|').slice(1, -1).map(cell => cell.trim());

  // A table wider than the screen scrolls in its own box, not the page
  let html = '<div class="table-scroll"><table>';
  const headerCells = parseRow(dataRows[0]);
  html += '<thead><tr>' + headerCells.map(c => `<th>${inlineFormat(c)}</th>`).join('') + '</tr></thead>';

  // Detect if this is a Feasibility Score Breakdown table (has # and Score columns)
  const lcHeaders = headerCells.map(h => h.replace(/<[^>]+>/g, '').trim().toLowerCase());
  const scoreColIdx = lcHeaders.indexOf('score');
  const hasHashCol = lcHeaders.indexOf('#') >= 0;
  const isFSB = scoreColIdx >= 0 && hasHashCol;

  // Detect if this is a Data Availability table (has Field, Value, Notes columns)
  const valueColIdx = lcHeaders.indexOf('value');
  const isDA = valueColIdx >= 0 && lcHeaders.includes('field') && lcHeaders.includes('notes');

  // Detect Summary table (Field + Value, exactly 2 columns)
  const isSummary = valueColIdx >= 0 && lcHeaders.includes('field') && headerCells.length === 2;

  // For FSB: find max score per criterion from CRITERIA_INFO
  html += '<tbody>';
  for (let r = 1; r < dataRows.length; r++) {
    const cells = parseRow(dataRows[r]);
    html += '<tr>' + cells.map((c, ci) => {
      let formatted = inlineFormat(c);
      if (isSummary && ci === valueColIdx) {
        // Format Parliament Shortcode and Type as type-badge
        const fieldCol = inlineFormat(cells[lcHeaders.indexOf('field')]);
        const fieldName = fieldCol.replace(/<[^>]+>/g, '').trim().toLowerCase();
        if (fieldName === 'type' || fieldName === 'parliament shortcode') {
          // Strip any inline formatting (e.g. <code>) so the badge wraps plain text
          const plain = formatted.replace(/<[^>]+>/g, '');
          formatted = `<span class="type-badge">${plain}</span>`;
        }
      } else if (isDA && ci === valueColIdx) {
        formatted = `<strong>${colorCodeValue(formatted)}</strong>`;
      } else if (isFSB && ci === scoreColIdx) {
        // Determine max for this criterion from the # column
        const idCol = cells[lcHeaders.indexOf('#')]?.replace(/<[^>]+>/g, '').trim();
        const info = idCol && CRITERIA_INFO[idCol];
        if (info) {
          // Individual criterion row: show score/max (e.g. "1/2")
          const scoreNum = formatted.replace(/<[^>]+>/g, '').trim();
          formatted = colorCodeScore(`${scoreNum}/${info.max}`, info.max);
        } else {
          // Section header or Total row: leave as-is, just color-code
          const scoreNum = parseInt(formatted.replace(/<[^>]+>/g, '').trim(), 10);
          if (!isNaN(scoreNum)) {
            formatted = colorCodeScore(formatted, 23);
          }
        }
      }
      return `<td>${formatted}</td>`;
    }).join('') + '</tr>';
  }
  html += '</tbody></table></div>';
  return html;
}

function renderMarkdownBlock(lines) {
  let html = '';
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === '') { i++; continue; }

    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      html += `<h3>${inlineFormat(h3Match[1])}</h3>`;
      i++;
      continue;
    }

    if (line.trim().startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      html += renderMarkdownTable(tableLines);
      continue;
    }

    if (line.match(/^-\s/)) {
      const listItems = [];
      while (i < lines.length && lines[i].match(/^-\s/)) {
        listItems.push(lines[i].replace(/^-\s/, ''));
        i++;
      }
      html += '<ul>' + listItems.map(item => `<li>${inlineFormat(item)}</li>`).join('') + '</ul>';
      continue;
    }

    const paraLines = [];
    while (i < lines.length && lines[i].trim() !== '' &&
           !lines[i].match(/^#{2,3}\s/) && !lines[i].trim().startsWith('|') &&
           !lines[i].match(/^-\s/)) {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      html += `<p>${inlineFormat(paraLines.join(' '))}</p>`;
    }
  }

  return html;
}

function splitByH2(md) {
  const lines = md.split('\n');
  const sections = [];
  let current = null;

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      if (current) sections.push(current);
      current = { heading: h2Match[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) sections.push(current);
  return sections;
}

function renderSection(section) {
  let html = `<h2>${escapeHtml(section.heading)}</h2>`;
  html += renderMarkdownBlock(section.lines);
  return html;
}

function splitSectionAtH3(section, h3Heading) {
  // Split a section's lines at a given ### heading, returning [beforeLines, afterSection]
  const idx = section.lines.findIndex(l => l.match(new RegExp('^###\\s+' + h3Heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$')));
  if (idx === -1) return [section.lines, null];
  const beforeLines = section.lines.slice(0, idx);
  // Skip the ### heading line itself (we render it as h2 separately)
  const afterLines = section.lines.slice(idx + 1);
  return [beforeLines, { heading: h3Heading, lines: afterLines }];
}

function renderProfileSummary(p) {
  if (!p) return '';
  const f = p.feasibility || { total: 0, max: 23, tiers: {}, criteria: {} };
  const sc = scoreColor(f.total, f.max);
  const tiers = f.tiers || {};

  return `<h2>Summary</h2>
    <div class="profile-summary-card">
      <div class="detail-summary">
        <div class="detail-summary-col">
          <div class="detail-field"><span class="field-label">Status</span>${statusHtml(p)}</div>
          <div class="detail-field"><span class="field-label">Code</span><span class="field-value"><span class="type-badge">${escapeHtml(p.shortcode)}</span></span></div>
          <div class="detail-field"><span class="field-label">Country</span><span class="field-value">${escapeHtml(p.country)}</span></div>
          <div class="detail-field"><span class="field-label">Type</span><span class="field-value"><span class="type-badge">${escapeHtml(p.type)}</span></span></div>
          <div class="detail-field"><span class="field-label">Chambers</span><span class="field-value">${escapeHtml(chambersText(p))}</span></div>
        </div>
        <div class="detail-summary-sep"></div>
        <div class="detail-summary-col">
          <div class="detail-field"><span class="field-label">Languages</span><span class="field-value">${(p.languages || []).map(l => escapeHtml(l)).join(', ') || '—'}</span></div>
          <div class="detail-field"><span class="field-label">Chamber Type</span><span class="field-value">${escapeHtml(p.chamber_type || '—')}</span></div>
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
    </div>`;
}

function renderProfileMarkdown(md, p) {
  md = addOptvLinks(md, p);

  // The same name as in the sidebar: the Summary's Parliament value, which the H1 repeats before " (CODE)"
  const titleMatch = md.match(/^#\s+(.+?)(?:\s+\([A-Z]{2}(?:-[A-Z0-9]+)?\))?\s*$/m);
  const title = (p && p.parliament) || (titleMatch ? titleMatch[1] : 'Parliament Profile');

  const sections = splitByH2(md);
  const get = name => sections.find(s => s.heading === name);

  let html = `<h1>${escapeHtml(title)}</h1>`;
  html += nativeNameHtml(p);
  if (p && p.verified) {
    html += `<p class="profile-verified">${verifiedTick(p)}Verified ${escapeHtml(p.verified)}. The profile describes the sources as of this date.</p>`;
  }
  if (p && p.updates) {
    html += `<p class="profile-updates">${updatesLink(p, 'btn-link', 'Updates from this parliament')}</p>`;
  }
  html += '<div class="profile-grid">';

  // Left main column
  html += '<div class="profile-main">';

  // Row 1: Data Availability Overview
  const daSection = get('Data Availability Overview');
  if (daSection) html += `<div class="profile-main-row">${renderSection(daSection)}</div>`;

  // Row 3: Video Sources | Proceedings Sources
  const videoSection = get('Video Sources');
  const procSection = get('Proceedings Sources');
  if (videoSection || procSection) {
    html += '<div class="profile-main-row profile-main-row-2col">';
    html += `<div class="profile-main-col">${videoSection ? renderSection(videoSection) : ''}</div>`;
    html += `<div class="profile-main-col">${procSection ? renderSection(procSection) : ''}</div>`;
    html += '</div>';
  }

  // Remaining sections, one per row
  const handled = new Set(['Summary', 'Example Speech', 'Data Availability Overview', 'Video Sources', 'Proceedings Sources']);
  for (const section of sections) {
    if (handled.has(section.heading)) continue;
    html += `<div class="profile-main-row">${renderSection(section)}</div>`;
  }

  html += '</div>'; // .profile-main

  // Right sticky column: Summary + Example Speech (in the one-column layout, Summary first and Example Speech last)
  html += '<div class="profile-sidebar">';
  const summarySection = get('Summary');
  if (summarySection) html += `<div class="profile-summary-block">${p ? renderProfileSummary(p) : renderSection(summarySection)}</div>`;
  const exampleSection = get('Example Speech');
  if (exampleSection) html += `<div class="profile-example-block">${renderSection(exampleSection)}</div>`;
  html += '</div>';

  html += '</div>'; // .profile-grid
  return html;
}

// A profile has its own address, /report/#CODE: it can be linked, the browser's back button
// (or back gesture) closes it, and closing returns to the place the profile was opened from.
// The filters stay in the query string before it: /report/?type=National&B1=1#DE.
// A profile that was opened by a link on another page of this site (a country on a map of the
// Findings page, a parliament of an update) leads back there: the button on its left names that
// page and goes back in the browser's history. The close button always shows the Report.

// The page of this site that a link to a profile was followed from, as the name on the back
// button, or null: the visitor came from elsewhere, opened the link in a new tab or window
// (there is no page to go back to), or reloaded the Report itself
function pageBefore() {
  let from;
  try {
    from = new URL(document.referrer);
  } catch (err) {
    return null;
  }
  if (from.origin !== location.origin || !from.href.startsWith(OPTV.root) || history.length < 2) return null;
  const page = from.href.slice(OPTV.root.length).split(/[?#]/)[0].replace(/index\.html$/, '');
  return { '': 'Intro', 'findings/': 'Findings', 'updates/': 'Updates' }[page] || null;
}

// Whether the open profile is the one a link from another page of this site led to
function ledHere() {
  return Boolean(history.state && history.state.linked && state.cameFrom);
}

function backFromProfile() {
  if (ledHere()) history.back();
  else closeProfile();
}

function profileFromHash() {
  let code;
  try {
    code = decodeURIComponent(location.hash.slice(1));
  } catch (err) {
    return null; // a hash that is not a valid encoding
  }
  return state.data.find(p => p.shortcode === code) || null;
}

function openProfile(p) {
  history.pushState({ profile: p.shortcode }, '', '#' + encodeURIComponent(p.shortcode));
  showProfileOverlay(p);
}

function closeProfile() {
  const entry = history.state;
  if (entry && entry.profile && !entry.linked) {
    history.back(); // the popstate handler hides the profile
  } else {
    // Opened from a link: there is no entry to go back to within the report
    history.replaceState(null, '', location.pathname + location.search);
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
  const p = profileFromHash();
  // A hash typed into the address bar: the report's entry is before it, so closing can go back to it
  if (p && !history.state) history.replaceState({ profile: p.shortcode }, '', location.href);
  if (p) showProfileOverlay(p);
  else if (state.profileOverlayOpen) hideProfileOverlay();
}

async function showProfileOverlay(p) {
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

  const overlay = document.getElementById('profileOverlay');
  const body = document.getElementById('profileOverlayBody');
  const contentArea = document.getElementById('contentArea');
  const filterBar = document.getElementById('filterBar');

  contentArea.style.display = 'none';
  filterBar.style.display = 'none';
  overlay.style.display = 'block';
  // The back button names where it leads: the page the visitor came from, or the Report's overview
  document.getElementById('profileBackBtn').textContent = `\u2190 ${ledHere() ? state.cameFrom : 'Overview'}`;

  body.innerHTML = '<div class="loading">Loading profile\u2026</div>';
  window.scrollTo(0, 0);

  try {
    const resp = await fetch(DATA_ROOT + p.profile_path, { cache: 'no-cache' });
    if (!resp.ok) throw new Error('Failed to fetch profile');
    const md = await resp.text();
    if (state.profileCode !== p.shortcode) return; // another profile was opened meanwhile
    body.innerHTML = renderProfileMarkdown(md, p);
  } catch (err) {
    if (state.profileCode !== p.shortcode) return;
    body.innerHTML = '<p>Failed to load the profile. Please reload the page.</p>';
  }
}

function hideProfileOverlay() {
  state.profileOverlayOpen = false;
  state.profileCode = null;

  const overlay = document.getElementById('profileOverlay');
  const contentArea = document.getElementById('contentArea');
  const filterBar = document.getElementById('filterBar');

  overlay.style.display = 'none';
  contentArea.style.display = '';
  filterBar.style.display = '';
  // The window may have changed size while the map was hidden
  if (state.activeView === 'map') fitMap();
  window.scrollTo(0, state.returnScrollY);
}

// ─── Section 8: Filter Bar UI ───


function renderCriteriaFilters() {
  const container = document.getElementById('criteriaFilters');

  // One tab per category, with one card per filter: its name, the tier of the score it feeds, and a select with its answers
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
            <div class="criteria-card">
              <div class="criteria-card-header" title="${escapeHtml(filter.basis)}">
                <span class="criteria-filter-name">${escapeHtml(filter.name)}</span>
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

  // Type dropdown
  const typeSelect = document.getElementById('typeSelect');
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
  const ok = await loadData();
  if (!ok) return;
  initMap();

  // The filter bar needs the world regions of the data; the address says which filters, view and sort order to start with
  renderFilterBar();
  readAddress();
  syncFilterControls();
  syncViewButtons();

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Profile overlay close buttons
  document.getElementById('profileBackBtn').addEventListener('click', backFromProfile);
  document.getElementById('profileCloseBtn').addEventListener('click', closeProfile);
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

  // A link to a profile (/report/#CODE) opens it; closing it stays on the Report page, and the back button leads to the page of this site that the link was on
  const linked = profileFromHash();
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
