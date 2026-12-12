/* ================================================================
   Parliament Data Explorer — app.js
   ================================================================ */

// ─── Section 1: Constants & Configuration ───

const PARLIAMENT_COORDS = {
  // National parliaments — capital / legislative-seat cities [lat, lng]
  AD: [42.507, 1.522],   // Andorra la Vella
  AE: [24.453, 54.377],  // Abu Dhabi
  AF: [34.528, 69.172],  // Kabul
  AG: [17.117, -61.846], // St. John's
  AL: [41.327, 19.818],  // Tirana
  AM: [40.183, 44.515],  // Yerevan
  AO: [-8.839, 13.234],  // Luanda
  AR: [-34.614, -58.381],// Buenos Aires
  AT: [48.208, 16.373],  // Vienna
  AU: [-35.282, 149.129],// Canberra
  AZ: [40.410, 49.868],  // Baku
  BA: [43.856, 18.413],  // Sarajevo
  BB: [13.097, -59.616], // Bridgetown
  BD: [23.810, 90.413],  // Dhaka
  BE: [50.846, 4.352],   // Brussels
  BF: [12.372, -1.525],  // Ouagadougou
  BG: [42.697, 23.322],  // Sofia
  BH: [26.225, 50.578],  // Manama
  BI: [-3.427, 29.930],  // Gitega
  BJ: [6.497, 2.605],    // Porto-Novo
  BN: [4.942, 114.950],  // Bandar Seri Begawan
  BO: [-16.500, -68.150],// La Paz
  BR: [-15.799, -47.864],// Brasília
  BS: [25.048, -77.355], // Nassau
  BT: [27.473, 89.639],  // Thimphu
  BW: [-24.654, 25.912], // Gaborone
  BY: [53.905, 27.555],  // Minsk
  BZ: [17.252, -88.759], // Belmopan
  CA: [45.425, -75.700], // Ottawa
  CD: [-4.322, 15.313],  // Kinshasa
  CF: [4.361, 18.555],   // Bangui
  CG: [-4.267, 15.283],  // Brazzaville
  CH: [46.947, 7.444],   // Bern
  CI: [6.821, -5.276],   // Yamoussoukro
  CL: [-33.442, -70.654],// Santiago
  CM: [3.867, 11.517],   // Yaoundé
  CN: [39.904, 116.391], // Beijing
  CO: [4.711, -74.072],  // Bogotá
  CR: [9.932, -84.079],  // San José
  CU: [23.113, -82.367], // Havana
  CV: [14.933, -23.513], // Praia
  CY: [35.186, 33.382],  // Nicosia
  CZ: [50.088, 14.420],  // Prague
  DE: [52.518, 13.376],  // Berlin
  DJ: [11.572, 43.145],  // Djibouti
  DK: [55.676, 12.568],  // Copenhagen
  DM: [15.301, -61.388], // Roseau
  DO: [18.486, -69.931], // Santo Domingo
  DZ: [36.753, 3.059],   // Algiers
  EC: [-0.180, -78.468], // Quito
  EE: [59.437, 24.753],  // Tallinn
  EG: [30.044, 31.236],  // Cairo
  ER: [15.338, 38.932],  // Asmara
  ES: [40.416, -3.703],  // Madrid
  ET: [9.025, 38.747],   // Addis Ababa
  FI: [60.173, 24.941],  // Helsinki
  FJ: [-18.142, 178.438],// Suva
  FM: [6.915, 158.160],  // Palikir
  FR: [48.861, 2.318],   // Paris
  GA: [0.391, 9.454],    // Libreville
  GB: [51.500, -0.124],  // London
  GD: [12.056, -61.749], // St. George's
  GE: [41.693, 44.802],  // Tbilisi
  GH: [5.556, -0.197],   // Accra
  GM: [13.456, -16.578], // Banjul
  GN: [9.538, -13.677],  // Conakry
  GQ: [3.750, 8.774],    // Malabo
  GR: [37.975, 23.736],  // Athens
  GT: [14.634, -90.549], // Guatemala City
  GW: [11.862, -15.598], // Bissau
  GY: [6.802, -58.155],  // Georgetown
  HN: [14.073, -87.192], // Tegucigalpa
  HR: [45.813, 15.978],  // Zagreb
  HT: [18.540, -72.336], // Port-au-Prince
  HU: [47.507, 19.046],  // Budapest
  ID: [-6.175, 106.845], // Jakarta
  IE: [53.341, -6.261],  // Dublin
  IL: [31.769, 35.216],  // Jerusalem
  IN: [28.614, 77.209],  // New Delhi
  IQ: [33.340, 44.401],  // Baghdad
  IR: [35.689, 51.389],  // Tehran
  IS: [64.146, -21.942], // Reykjavik
  IT: [41.903, 12.496],  // Rome
  JM: [18.018, -76.806], // Kingston
  JO: [31.956, 35.946],  // Amman
  JP: [35.676, 139.751], // Tokyo
  KE: [-1.292, 36.822],  // Nairobi
  KG: [42.875, 74.594],  // Bishkek
  KH: [11.555, 104.928], // Phnom Penh
  KI: [1.451, 173.018],  // Tarawa
  KM: [-11.702, 43.256], // Moroni
  KN: [17.302, -62.717], // Basseterre
  KP: [39.020, 125.738], // Pyongyang
  KR: [37.566, 126.978], // Seoul
  KW: [29.376, 47.977],  // Kuwait City
  KZ: [51.160, 71.470],  // Astana
  LA: [17.967, 102.633], // Vientiane
  LB: [33.888, 35.495],  // Beirut
  LC: [14.010, -60.987], // Castries
  LI: [47.141, 9.521],   // Vaduz
  LK: [6.932, 79.848],   // Sri Jayawardenepura Kotte
  LR: [6.301, -10.797],  // Monrovia
  LS: [-29.310, 27.478], // Maseru
  LT: [54.687, 25.280],  // Vilnius
  LU: [49.611, 6.130],   // Luxembourg
  LY: [32.902, 13.181],  // Tripoli
  MA: [33.972, -6.849],  // Rabat
  MC: [43.731, 7.420],   // Monaco
  MD: [47.010, 28.864],  // Chișinău
  ME: [42.441, 19.264],  // Podgorica
  MG: [-18.880, 47.507], // Antananarivo
  MH: [7.092, 171.381],  // Majuro
  MK: [41.997, 21.432],  // Skopje
  ML: [12.639, -8.003],  // Bamako
  MM: [19.764, 96.129],  // Naypyidaw
  MN: [47.922, 106.905], // Ulaanbaatar
  MR: [18.086, -15.979], // Nouakchott
  MT: [35.898, 14.513],  // Valletta
  MU: [-20.166, 57.502], // Port Louis
  MV: [4.175, 73.509],   // Malé
  MW: [-13.963, 33.787], // Lilongwe
  MX: [19.432, -99.133], // Mexico City
  MY: [3.139, 101.687],  // Kuala Lumpur
  MZ: [-25.966, 32.573], // Maputo
  NA: [-22.570, 17.084], // Windhoek
  NE: [13.512, 2.125],   // Niamey
  NG: [9.058, 7.491],    // Abuja
  NI: [12.136, -86.251], // Managua
  NL: [52.080, 4.309],   // The Hague
  NO: [59.913, 10.746],  // Oslo
  NP: [27.717, 85.324],  // Kathmandu
  NR: [-0.548, 166.921], // Yaren
  NZ: [-41.278, 174.787],// Wellington
  OM: [23.588, 58.382],  // Muscat
  PA: [8.983, -79.520],  // Panama City
  PE: [-12.046, -77.043],// Lima
  PG: [-6.315, 147.180], // Port Moresby
  PH: [14.600, 120.984], // Manila
  PK: [33.693, 73.064],  // Islamabad
  PL: [52.225, 21.012],  // Warsaw
  PS: [31.903, 35.204],  // Ramallah
  PT: [38.712, -9.133],  // Lisbon
  PW: [7.501, 134.624],  // Ngerulmud
  PY: [-25.282, -57.635],// Asunción
  QA: [25.286, 51.535],  // Doha
  RO: [44.427, 26.103],  // Bucharest
  RS: [44.787, 20.457],  // Belgrade
  RU: [55.755, 37.617],  // Moscow
  RW: [-1.944, 30.060],  // Kigali
  SA: [24.689, 46.722],  // Riyadh
  SB: [-9.432, 160.025], // Honiara
  SC: [-4.620, 55.455],  // Victoria
  SD: [15.601, 32.530],  // Khartoum
  SE: [59.327, 18.068],  // Stockholm
  SG: [1.290, 103.852],  // Singapore
  SI: [46.057, 14.505],  // Ljubljana
  SK: [48.149, 17.107],  // Bratislava
  SL: [8.465, -13.232],  // Freetown
  SM: [43.936, 12.447],  // San Marino
  SN: [14.716, -17.467], // Dakar
  SO: [2.047, 45.318],   // Mogadishu
  SR: [5.852, -55.204],  // Paramaribo
  SS: [4.851, 31.580],   // Juba
  ST: [0.337, 6.733],    // São Tomé
  SV: [13.699, -89.191], // San Salvador
  SY: [33.513, 36.292],  // Damascus
  SZ: [-26.466, 31.200], // Lobamba
  TD: [12.106, 15.044],  // N'Djamena
  TG: [6.138, 1.222],    // Lomé
  TH: [13.756, 100.502], // Bangkok
  TJ: [38.560, 68.774],  // Dushanbe
  TL: [-8.559, 125.560], // Dili
  TM: [37.960, 58.381],  // Ashgabat
  TN: [36.807, 10.184],  // Tunis
  TO: [-21.212, -175.200],// Nuku'alofa
  TR: [39.933, 32.866],  // Ankara
  TT: [10.654, -61.501], // Port of Spain
  TV: [-8.520, 179.198], // Funafuti
  TW: [25.034, 121.564], // Taipei
  TZ: [-6.163, 35.752],  // Dodoma
  UA: [50.450, 30.524],  // Kyiv
  UG: [0.314, 32.581],   // Kampala
  US: [38.890, -77.009], // Washington DC
  UY: [-34.901, -56.164],// Montevideo
  UZ: [41.311, 69.280],  // Tashkent
  VC: [13.156, -61.228], // Kingstown
  VE: [10.481, -66.904], // Caracas
  VN: [21.028, 105.854], // Hanoi
  VU: [-17.734, 168.322],// Port Vila
  WS: [-13.833, -171.769],// Apia
  XK: [42.663, 21.166],  // Pristina (Kosovo)
  YE: [15.355, 44.207],  // Sana'a
  ZA: [-33.925, 18.424], // Cape Town (legislative capital)
  ZM: [-15.387, 28.323], // Lusaka
  ZW: [-17.829, 31.054], // Harare
  // Supranational
  EU: [48.597, 7.767],   // Strasbourg
  // German Länder — state capitals
  'DE-BW': [48.776, 9.177],
  'DE-BY': [48.135, 11.582],
  'DE-BE': [52.520, 13.405],
  'DE-BB': [52.391, 13.064],
  'DE-HB': [53.079, 8.802],
  'DE-HH': [53.550, 9.993],
  'DE-HE': [50.110, 8.682],
  'DE-MV': [53.636, 11.401],
  'DE-NI': [52.376, 9.737],
  'DE-NW': [51.233, 6.783],
  'DE-RP': [49.995, 8.247],
  'DE-SL': [49.234, 6.997],
  'DE-SN': [51.051, 13.738],
  'DE-ST': [51.659, 11.960],
  'DE-SH': [54.323, 10.135],
  'DE-TH': [50.984, 11.030],
  // Regional — non-German
  'ES-CT': [41.387, 2.170],
  'ES-GA': [42.878, -8.544],
  'ES-CN': [28.469, -16.255],
  'ES-PV': [42.847, -2.672],
};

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
  worldTopo: null,
  filters: { type: '', min: 0, values: {} }, // values: filter id → the values that pass (filters.js)
  addressQuery: '', // the query string the state was last read from or written to
  activeView: 'map',
  sortColumn: 'score',
  sortDirection: 'desc',
  selectedParliament: null,
  mapInitialized: false,
  mapWidth: 0,
  profileOverlayOpen: false,
  profileCode: null,
  returnScrollY: 0, // scroll position to return to when the profile closes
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
    const [json, topoResp] = await Promise.all([
      OPTV.loadJSON('parliaments.json'),
      fetch(OPTV.root + 'vendor/world-atlas-2.0.2-countries-110m.json'),
    ]);
    state.worldTopo = await topoResp.json();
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

// mapProjection shows the whole world (zoom 1); mapViewProjection is the same projection at the current zoom, which
// mapPath draws the countries with. The map is redrawn at every zoom step instead of scaling an SVG group: while a
// group's scale keeps changing, a browser may show it as a blurred bitmap and draw it sharp only some time after.
let mapSvg, mapG, mapProjection, mapViewProjection, mapPath, mapZoom;
const MAP_CLIP_MARGIN = 8; // countries are cut off this many pixels outside the map, so the cut edges stay unseen
const MAP_ZOOM_STEP = 2;
// The deepest zoom sets the two closest pins this many screen pixels apart (center to center), so that
// every pin can be hovered and tapped on its own, e.g. the Bundestag and the Berlin Abgeordnetenhaus
const MAP_PIN_GAP = 16;
const MAP_ZOOM_LIMITS = [12, 1000]; // the deepest zoom is never below or above these

// The deepest zoom for the current projection; it grows as the map narrows
function mapMaxZoom() {
  const pts = Object.values(PARLIAMENT_COORDS).map(([lat, lng]) => mapProjection([lng, lat]));
  let minDist = Infinity;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d > 0 && d < minDist) minDist = d;
    }
  }
  return Math.min(MAP_ZOOM_LIMITS[1], Math.max(MAP_ZOOM_LIMITS[0], MAP_PIN_GAP / minDist));
}

// ISO 3166-1 numeric ID → alpha-2 code (partial, for countries in our dataset)
const NUMERIC_TO_ALPHA2 = {
  '004': 'AF', '008': 'AL', '012': 'DZ', '020': 'AD', '024': 'AO',
  '028': 'AG', '032': 'AR', '051': 'AM', '036': 'AU', '040': 'AT',
  '031': 'AZ', '044': 'BS', '048': 'BH', '050': 'BD', '052': 'BB',
  '056': 'BE', '084': 'BZ', '204': 'BJ', '064': 'BT', '068': 'BO',
  '070': 'BA', '072': 'BW', '076': 'BR', '096': 'BN', '100': 'BG',
  '854': 'BF', '108': 'BI', '132': 'CV', '116': 'KH', '120': 'CM',
  '124': 'CA', '140': 'CF', '148': 'TD', '152': 'CL', '156': 'CN',
  '170': 'CO', '174': 'KM', '178': 'CG', '180': 'CD', '188': 'CR',
  '384': 'CI', '191': 'HR', '192': 'CU', '196': 'CY', '203': 'CZ',
  '208': 'DK', '262': 'DJ', '212': 'DM', '214': 'DO', '218': 'EC',
  '818': 'EG', '222': 'SV', '226': 'GQ', '232': 'ER', '233': 'EE',
  '748': 'SZ', '231': 'ET', '242': 'FJ', '246': 'FI', '250': 'FR',
  '266': 'GA', '270': 'GM', '268': 'GE', '276': 'DE', '288': 'GH',
  '300': 'GR', '308': 'GD', '320': 'GT', '324': 'GN', '624': 'GW',
  '328': 'GY', '332': 'HT', '340': 'HN', '348': 'HU', '352': 'IS',
  '356': 'IN', '360': 'ID', '364': 'IR', '368': 'IQ', '372': 'IE',
  '376': 'IL', '380': 'IT', '388': 'JM', '392': 'JP', '400': 'JO',
  '398': 'KZ', '404': 'KE', '296': 'KI', '408': 'KP', '410': 'KR',
  '414': 'KW', '417': 'KG', '418': 'LA', '428': 'LV', '422': 'LB',
  '426': 'LS', '430': 'LR', '434': 'LY', '438': 'LI', '440': 'LT',
  '442': 'LU', '450': 'MG', '454': 'MW', '458': 'MY', '462': 'MV',
  '466': 'ML', '470': 'MT', '584': 'MH', '478': 'MR', '480': 'MU',
  '484': 'MX', '583': 'FM', '498': 'MD', '492': 'MC', '496': 'MN',
  '499': 'ME', '504': 'MA', '508': 'MZ', '104': 'MM', '516': 'NA',
  '520': 'NR', '524': 'NP', '528': 'NL', '554': 'NZ', '558': 'NI',
  '562': 'NE', '566': 'NG', '807': 'MK', '578': 'NO', '512': 'OM',
  '586': 'PK', '585': 'PW', '275': 'PS', '591': 'PA', '598': 'PG',
  '600': 'PY', '604': 'PE', '608': 'PH', '616': 'PL', '620': 'PT',
  '634': 'QA', '642': 'RO', '643': 'RU', '646': 'RW', '659': 'KN',
  '662': 'LC', '670': 'VC', '882': 'WS', '674': 'SM', '678': 'ST',
  '682': 'SA', '686': 'SN', '688': 'RS', '690': 'SC', '694': 'SL',
  '702': 'SG', '703': 'SK', '705': 'SI', '090': 'SB', '706': 'SO',
  '710': 'ZA', '728': 'SS', '724': 'ES', '144': 'LK', '729': 'SD',
  '740': 'SR', '752': 'SE', '756': 'CH', '760': 'SY', '158': 'TW',
  '762': 'TJ', '834': 'TZ', '764': 'TH', '626': 'TL', '768': 'TG',
  '776': 'TO', '780': 'TT', '788': 'TN', '792': 'TR', '795': 'TM',
  '798': 'TV', '800': 'UG', '804': 'UA', '784': 'AE', '826': 'GB',
  '840': 'US', '858': 'UY', '860': 'UZ', '548': 'VU', '862': 'VE',
  '704': 'VN', '887': 'YE', '894': 'ZM', '716': 'ZW',
};

function initMap() {
  if (state.mapInitialized) return;

  const container = document.getElementById('mapContainer');
  const svg = d3.select('#mapSvg');
  const width = container.clientWidth;
  state.mapWidth = width;
  const height = parseInt(getComputedStyle(document.getElementById('mapSvg')).height);

  mapProjection = d3.geoNaturalEarth1()
    .scale(width / 5.5)
    .translate([width / 2, height / 2]);
  mapViewProjection = d3.geoNaturalEarth1();
  setMapView(d3.zoomIdentity, width, height);

  mapPath = d3.geoPath().projection(mapViewProjection);

  mapZoom = d3.zoom()
    .scaleExtent([1, mapMaxZoom()])
    .on('zoom', (event) => {
      setMapView(event.transform);
      mapG.selectAll('.country-path').attr('d', mapPath);
      positionMapPins(event.transform);
      updateMapControls(event.transform);
    });

  svg.call(mapZoom);

  // Zoom buttons zoom around the map center; reset returns to the full world view
  document.getElementById('mapZoomIn').addEventListener('click', () => {
    mapSvg.transition().duration(300).call(mapZoom.scaleBy, MAP_ZOOM_STEP);
  });
  document.getElementById('mapZoomOut').addEventListener('click', () => {
    mapSvg.transition().duration(300).call(mapZoom.scaleBy, 1 / MAP_ZOOM_STEP);
  });
  document.getElementById('mapZoomReset').addEventListener('click', () => {
    mapSvg.transition().duration(300).call(mapZoom.transform, d3.zoomIdentity);
  });

  mapG = svg.append('g');
  mapSvg = svg;

  // A click or tap selects the nearest pin within reach; a finger gets more reach than the pins' few pixels
  let pointerType = 'mouse';
  svg.on('pointerdown.pin', (event) => { pointerType = event.pointerType; });
  svg.on('click.pin', (event) => {
    const d = nearestPin(event, pointerType === 'mouse' ? 8 : 24);
    if (d) selectParliament(d);
  });

  // Draw countries
  const countries = topojson.feature(state.worldTopo, state.worldTopo.objects.countries);

  mapG.append('g')
    .attr('class', 'countries')
    .selectAll('path')
    .data(countries.features)
    .enter()
    .append('path')
    .attr('d', mapPath)
    .attr('fill', 'var(--map-land)')
    .attr('stroke', 'var(--map-land-stroke)')
    .attr('stroke-width', 0.5)
    .attr('class', 'country-path');

  // Pins group
  mapG.append('g').attr('class', 'pins');

  state.mapInitialized = true;
}

// Set mapViewProjection to the zoom t; given the map's width and height, also cut the countries off outside it
function setMapView(t, width, height) {
  const [tx, ty] = mapProjection.translate();
  mapViewProjection
    .scale(mapProjection.scale() * t.k)
    .translate([tx * t.k + t.x, ty * t.k + t.y]);
  if (width !== undefined) {
    mapViewProjection.clipExtent([
      [-MAP_CLIP_MARGIN, -MAP_CLIP_MARGIN],
      [width + MAP_CLIP_MARGIN, height + MAP_CLIP_MARGIN],
    ]);
  }
}

// A pin's position on screen at the zoom t
function pinPoint(d, t) {
  const [lat, lng] = PARLIAMENT_COORDS[d.shortcode];
  return t.apply(mapProjection([lng, lat]));
}

// Move the pins to their places at the zoom t; they keep their size at every zoom
function positionMapPins(t) {
  mapG.selectAll('.map-pin')
    .attr('cx', d => pinPoint(d, t)[0])
    .attr('cy', d => pinPoint(d, t)[1]);
  mapG.selectAll('.map-pin-diamond')
    .attr('transform', d => {
      const [x, y] = pinPoint(d, t);
      return `translate(${x},${y}) rotate(45)`;
    });
}

// Disable the buttons that would do nothing at the current zoom
function updateMapControls(t) {
  const atIdentity = Math.abs(t.k - 1) < 1e-3 && Math.abs(t.x) < 0.5 && Math.abs(t.y) < 0.5;
  const [minK, maxK] = mapZoom.scaleExtent();
  document.getElementById('mapZoomIn').disabled = t.k >= maxK * (1 - 1e-6);
  document.getElementById('mapZoomOut').disabled = t.k <= minK + 1e-3;
  document.getElementById('mapZoomReset').disabled = atIdentity;
}

function renderMap() {
  if (!state.mapInitialized) initMap();
  else resizeMap(); // the window may have changed size while the table was shown
  updateMapPins();
  updateCountryHighlights();
}

function updateMapPins() {
  const pinsG = mapG.select('.pins');
  const tooltip = document.getElementById('mapTooltip');

  // Separate EU (diamond) from others (circles)
  const circles = state.filteredData.filter(p => p.type !== 'Supranational' && PARLIAMENT_COORDS[p.shortcode]);
  const diamonds = state.filteredData.filter(p => p.type === 'Supranational' && PARLIAMENT_COORDS[p.shortcode]);

  // Circles
  const circSel = pinsG.selectAll('.map-pin').data(circles, d => d.shortcode);

  circSel.exit().remove();

  circSel.enter()
    .append('circle')
    .attr('class', 'map-pin')
    .merge(circSel)
    .attr('r', d => (d.type === 'Regional' ? 4 : 5))
    .attr('fill', d => scoreColorHex(d.feasibility.total, d.feasibility.max))
    .attr('stroke', '#fff')
    .attr('stroke-width', 1.5)
    .style('cursor', 'pointer')
    .call(bindPinTooltip, tooltip);

  // Diamonds (supranational)
  const diamSel = pinsG.selectAll('.map-pin-diamond').data(diamonds, d => d.shortcode);

  diamSel.exit().remove();

  diamSel.enter()
    .append('rect')
    .attr('class', 'map-pin-diamond')
    .attr('width', 8.5)
    .attr('height', 8.5)
    .merge(diamSel)
    .attr('fill', d => scoreColorHex(d.feasibility.total, d.feasibility.max))
    .attr('stroke', '#fff')
    .attr('stroke-width', 1.5)
    .style('cursor', 'pointer')
    .call(bindPinTooltip, tooltip);

  positionMapPins(d3.zoomTransform(mapSvg.node()));
}

// Hover tooltip for a mouse only: on a touch screen it would stay open, and the selected parliament shows in the sidebar
function bindPinTooltip(selection, tooltip) {
  selection
    .on('pointerenter', (event, d) => { if (event.pointerType === 'mouse') showTooltip(event, d, tooltip); })
    .on('pointermove', (event) => { if (event.pointerType === 'mouse') moveTooltip(event, tooltip); })
    .on('pointerleave', () => hideTooltip(tooltip));
}

// The pin nearest to a click or tap, if its center is within reach (screen pixels)
function nearestPin(event, reach) {
  const t = d3.zoomTransform(mapSvg.node());
  const [mx, my] = d3.pointer(event, mapSvg.node());
  let best = null;
  let bestDist = reach;
  mapG.selectAll('.map-pin, .map-pin-diamond').each(d => {
    const [x, y] = pinPoint(d, t);
    const dist = Math.hypot(x - mx, y - my);
    if (dist <= bestDist) {
      best = d;
      bestDist = dist;
    }
  });
  return best;
}

function updateCountryHighlights() {
  const countryCodes = new Set(
    state.filteredData.map(p => p.derived.countryCode2)
  );

  mapG.selectAll('.country-path')
    .attr('fill', function (d) {
      const numId = d.id ? String(d.id).padStart(3, '0') : '';
      const alpha2 = NUMERIC_TO_ALPHA2[numId];
      return alpha2 && countryCodes.has(alpha2) ? 'var(--map-land-highlight)' : 'var(--map-land)';
    });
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

// Redraw the map for a new width. Only a real width change counts: a hidden map has width 0, and on
// phones the address bar folding away while scrolling resizes the window, which must not reset the zoom.
function resizeMap() {
  if (!state.mapInitialized) return;
  const container = document.getElementById('mapContainer');
  const width = container.clientWidth;
  if (width === 0 || width === state.mapWidth) return;
  state.mapWidth = width;
  const height = parseInt(getComputedStyle(document.getElementById('mapSvg')).height);

  mapProjection
    .scale(width / 5.5)
    .translate([width / 2, height / 2]);
  setMapView(d3.zoomIdentity, width, height);
  mapZoom.scaleExtent([1, mapMaxZoom()]);

  // Reset zoom; this redraws the countries and pins
  mapSvg.call(mapZoom.transform, d3.zoomIdentity);
  updateMapPins();
  updateCountryHighlights();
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
    <p class="sidebar-desc">Each parliament is scored 0–23 based on 14 criteria grouped into three tiers by Stage 2 importance. The score measures how feasible it is to programmatically generate <a href="${STAGE2_FORMAT_URL}" target="_blank" rel="noopener">Stage 2 format</a> data for live/recent debates.</p>

    <table class="sidebar-table">
      <thead><tr><th>Tier</th><th>Max</th><th>What it measures</th></tr></thead>
      <tbody>
        <tr><td><strong>Data</strong></td><td>${TIER_INFO.data.max}</td><td>Stage 2 readiness: can you produce the required + core-value fields?<details class="sidebar-criteria"><summary>Criteria <span class="icon-down-open" aria-hidden="true"></span></summary>Video available (A1), per-speech granularity (A2), programmatic access (A3), per-speech text (B2), speaker metadata (B3), text-video integration (C1), session metadata (C3)</details></td></tr>
        <tr><td><strong>Engineering</strong></td><td>${TIER_INFO.engineering.max}</td><td>Adapter complexity: how much engineering to build it?<details class="sidebar-criteria"><summary>Criteria <span class="icon-down-open" aria-hidden="true"></span></summary>Format directness (A4), proceedings format (B1), API completeness (C2), documentation (C4), incremental updates (D3)</details></td></tr>
        <tr><td><strong>Operations</strong></td><td>${TIER_INFO.operations.max}</td><td>Platform context: external factors affecting deployment<details class="sidebar-criteria"><summary>Criteria <span class="icon-down-open" aria-hidden="true"></span></summary>Existing tooling (D1), language simplicity (D2)</details></td></tr>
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
      <div class="detail-field" title="${c.id}: ${c.name} (${TIER_INFO[c.tier].label} tier)">
        <span class="field-label">${c.name}</span>
        <span class="field-value" style="color:${scoreColorHex(c.score, c.max)};font-weight:400">${c.score}/${c.max}</span>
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
  const color = scoreColor(num, max);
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
  }

  const overlay = document.getElementById('profileOverlay');
  const body = document.getElementById('profileOverlayBody');
  const contentArea = document.getElementById('contentArea');
  const filterBar = document.getElementById('filterBar');

  contentArea.style.display = 'none';
  filterBar.style.display = 'none';
  overlay.style.display = 'block';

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
  if (state.activeView === 'map') resizeMap();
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

// ─── Section 10: Dark Mode ───

// site.js toggles the darkmode class (its click listener runs first);
// the map follows the changed CSS variables.
function initDarkMode() {
  const btn = document.querySelector('.darkmode-btn');
  btn.addEventListener('click', () => {
    if (state.activeView === 'map' && state.mapInitialized) {
      updateCountryHighlights();
    }
  });
}

// ─── Section 11: Initialization ───

document.addEventListener('DOMContentLoaded', async () => {
  initDarkMode();

  const ok = await loadData();
  if (!ok) return;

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
  document.getElementById('profileBackBtn').addEventListener('click', closeProfile);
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

  // A link to a profile (/report/#CODE) opens it; closing it stays on the Report page
  const linked = profileFromHash();
  if (linked) {
    history.replaceState({ profile: linked.shortcode, linked: true }, '', location.href);
    showProfileOverlay(linked);
  }

  // Responsive resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (state.activeView === 'map' && !state.profileOverlayOpen) {
        resizeMap();
      }
    }, 250);
  });
});
