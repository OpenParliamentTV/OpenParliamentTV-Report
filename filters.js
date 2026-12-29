/* ================================================================
   The filters of the Report — filters.js
   One definition for both pages: the Report page builds its filter bar and its address from it, and the Findings page counts its figures and builds its links to the Report with it, so that a figure and the list behind its link cannot differ.
   A filter is one question about a parliament with a few named answers, from the least to the most. It is built from the points of the scoring scheme (criteria.js) and from the profile's fields; where several criteria and fields answer the same question (is there video, and how far can a speech be addressed in it), they are one filter. The Report shows the parliaments of one type at a time, the national ones unless the address names another (type=Regional). In the address of the Report every filter is one parameter, e.g. /report/?region=Europe&record=pdf&speech=clip&view=table; a comma list means "any of" (record=pdf,pages). Loaded after criteria.js.
   ================================================================ */

const REPORT_TYPES = ['National', 'Regional', 'Supranational'];
const REPORT_VIEWS = ['map', 'table'];
const REPORT_SORTS = ['score', 'shortcode', 'country', 'optv_status', 'tier_data', 'tier_engineering', 'tier_operations'];

// The world region stands next to the type in the filter bar, not in a tab
const REGION_FILTER = {
  id: 'region', name: 'Region',
  values: {}, // filled from the data by setReportRegions()
  of: p => p.region,
};

const points = (p, criterion) => p.feasibility?.criteria?.[criterion] ?? 0;
// A filter that is one criterion: its answers are the criterion's points, from 0 upwards
const byPoints = (criterion, ...values) => p => values[points(p, criterion)];
// A profile field with the values yes, extractable and no
const byField = (field, names) => p => names[p.data_availability[field]] || names.no;

// The filters of the tabs. `cat` is the tab, `tier` the tier of the score the filter feeds (none: it is not scored), `basis` the criteria and profile fields it is read from, `values` the answers in order. Names and answers use the terms of the scoring rubric: a criterion's name where the filter is one criterion, and its levels as answers.
const TAB_FILTERS = [
  {
    id: 'speech', name: 'Per-speech video granularity', cat: 'Video Access', tier: 'data',
    basis: 'Criteria A1 (Video available) and A2 (Per-speech video granularity), with the field Per-Speech Timestamps Available',
    values: {
      novideo: 'No session video from the last 12 months',
      none: 'Session-level video only, no per-speech timestamps',
      pages: 'Session-level video; per-speech timestamps extractable from pages or documents',
      data: 'Session-level video; per-speech timestamps in machine-readable data',
      clip: 'Per-speech video (a file, clip or server-side cut per speech)',
    },
    of: p => {
      if (!points(p, 'A1')) return 'novideo';
      if (points(p, 'A2') === 2) return 'clip';
      if (points(p, 'A2') === 1) return p.data_availability.per_speech_timestamps === 'yes' ? 'data' : 'pages';
      return 'none';
    },
  },
  {
    id: 'host', name: 'Video hosting', cat: 'Video Access',
    basis: 'Criterion A1 (Video available), with the field Video Hosting',
    values: {
      none: 'No session video from the last 12 months',
      youtube: 'YouTube',
      external: 'Another external platform or a broadcaster\'s site',
      own: 'Own platform (also one run by a video service)',
    },
    // The main host of the video decides: YouTube by its name, any other by its kind
    of: p => {
      const main = p.hosting?.[0];
      if (!points(p, 'A1') || !main) return 'none';
      if (main.name === 'YouTube') return 'youtube';
      return main.kind === 'own' || main.kind === 'service' ? 'own' : 'external';
    },
  },
  {
    id: 'source', name: 'Video format directness', cat: 'Video Access', tier: 'engineering',
    basis: 'Criteria A1 (Video available) and A4 (Video format directness)',
    values: {
      none: 'No session video from the last 12 months',
      stream: 'No direct file: video on YouTube or Facebook, or an HLS stream to convert',
      file: 'Direct MP4/WebM download without conversion',
    },
    of: p => {
      if (!points(p, 'A1')) return 'none';
      return points(p, 'A4') ? 'file' : 'stream';
    },
  },
  {
    id: 'record', name: 'Proceedings format', cat: 'Text / Proceedings', tier: 'engineering',
    basis: 'Criterion B1 (Proceedings format)',
    values: {
      none: 'No current record of the debates, or its source is unreachable',
      pdf: 'Record only as PDF or scanned documents',
      pages: 'Text in HTML pages or word-processor files (DOC, DOCX, ODT)',
      data: 'Text as machine-readable data (XML, JSON, CSV, subtitle files)',
    },
    of: byPoints('B1', 'none', 'pdf', 'pages', 'data'),
  },
  {
    id: 'standard', name: 'Proceedings standard', cat: 'Text / Proceedings',
    basis: 'Field Proceedings Standard (not scored)',
    values: {
      none: 'No schema or standard, or unknown',
      own: 'Parliament-specific XML/JSON schema',
      recognised: 'Recognised standard (e.g. Akoma Ntoso)',
    },
    of: p => {
      const standard = p.data_availability.proceedings_standard;
      if (!standard || standard === 'Unknown') return 'none';
      return standard === 'Parliament-specific' ? 'own' : 'recognised';
    },
  },
  {
    id: 'text', name: 'Per-speech text', cat: 'Text / Proceedings', tier: 'data',
    basis: 'Criterion B2 (Per-speech text)',
    values: {
      none: 'No per-speech text available',
      parsed: 'Extractable by parsing session-level documents (PDF, DOC, HTML)',
      records: 'Structurally segmented: one record per speech in XML/JSON',
    },
    of: byPoints('B2', 'none', 'parsed', 'records'),
  },
  {
    id: 'name', name: 'Speaker name', cat: 'Speaker Metadata', tier: 'data',
    basis: 'Field Speaker Name; with Speaker party / faction it gives criterion B3 (Speaker metadata quality)',
    values: {
      none: 'Not available in the proceedings or video source',
      text: 'Extractable from pages or documents (HTML, PDF, DOC)',
      data: 'Directly available in a machine-readable response',
    },
    of: byField('speaker_name', { no: 'none', extractable: 'text', yes: 'data' }),
  },
  {
    id: 'party', name: 'Speaker party / faction', cat: 'Speaker Metadata', tier: 'data',
    basis: 'Field Speaker Party / Faction; with Speaker name it gives criterion B3 (Speaker metadata quality)',
    values: {
      none: 'Not available in the proceedings or video source',
      text: 'Extractable from pages or documents (HTML, PDF, DOC)',
      data: 'Directly available in a machine-readable response',
    },
    of: byField('speaker_party_faction', { no: 'none', extractable: 'text', yes: 'data' }),
  },
  {
    id: 'ids', name: 'Speaker identifier', cat: 'Speaker Metadata',
    basis: 'Fields Speaker Identifier and Speaker Wikidata ID (not scored)',
    values: {
      none: 'None: speakers identified by name only',
      own: 'Persistent parliament-internal ID per speaker',
      wikidata: 'Wikidata QID in the source data',
    },
    of: p => {
      if (p.data_availability.speaker_wikidata_id) return 'wikidata';
      return p.data_availability.speaker_identifier ? 'own' : 'none';
    },
  },
  {
    id: 'join', name: 'Text-video integration', cat: 'Integration', tier: 'data',
    basis: 'Criterion C1 (Text-video integration)',
    values: {
      none: 'No per-speech matching of text and video; session-level only',
      matchable: 'Per-speech bridging mechanism (timestamps, agenda item links, algorithmic matching)',
      linked: 'Native per-speech cross-references between text and video',
    },
    of: byPoints('C1', 'none', 'matchable', 'linked'),
  },
  {
    id: 'docs', name: 'API completeness and documentation', cat: 'Integration', tier: 'engineering',
    basis: 'Criteria C2 (API completeness) and C4 (Infrastructure documentation)',
    values: {
      none: 'No official API; scraping required for video and text',
      partly: 'Documented official API for one domain only, or key parts undocumented',
      both: 'Documented official APIs for video and proceedings; some source path undocumented',
      all: 'All critical data sources via documented official APIs or feeds',
    },
    of: p => (points(p, 'C4') ? 'all' : ['none', 'partly', 'both'][points(p, 'C2')]),
  },
  {
    id: 'session', name: 'Structured session metadata', cat: 'Integration', tier: 'data',
    basis: 'Criterion C3 (Structured session metadata)',
    values: {
      no: 'Electoral period, session number or agenda items must be guessed or scraped',
      yes: 'Electoral period, session number and agenda items machine-readable',
    },
    of: byPoints('C3', 'no', 'yes'),
  },
  {
    id: 'tools', name: 'Existing tooling', cat: 'Ecosystem & Operations', tier: 'operations',
    basis: 'Criterion D1 (Existing tooling)',
    values: {
      no: 'No current tool that reads the sittings, proceedings or video',
      yes: 'OPTV adapter, or current third-party scraper, library or data service',
    },
    of: byPoints('D1', 'no', 'yes'),
  },
  {
    id: 'languages', name: 'Language simplicity', cat: 'Ecosystem & Operations', tier: 'operations',
    basis: 'Criterion D2 (Language simplicity), from the languages in regular use in the plenary',
    values: {
      limited: 'Multiple languages, at least one with limited NLP support',
      several: 'Multiple languages, all with well-supported NLP',
      one: 'Single language',
    },
    of: byPoints('D2', 'limited', 'several', 'one'),
  },
  {
    id: 'updates', name: 'Incremental update feasibility', cat: 'Ecosystem & Operations', tier: 'engineering',
    basis: 'Criterion D3 (Incremental update feasibility)',
    values: {
      none: 'No way to detect new sessions; full re-scrape required',
      polling: 'New sessions detectable by polling (YouTube channel feed, RSS, date listing, sitemap)',
      feed: 'API or feed provides new sessions with structured metadata',
    },
    of: byPoints('D3', 'none', 'polling', 'feed'),
  },
];

// The icon of each tab (FrameTrail icon font), the same as the Findings page uses for the topic
const TAB_ICONS = {
  'Video Access': 'icon-videocam',
  'Text / Proceedings': 'icon-doc-text',
  'Speaker Metadata': 'icon-torso',
  Integration: 'icon-link',
  'Ecosystem & Operations': 'icon-cogs',
};

// All filters in the order of the filter bar and of the address: the region, then the tabs
const REPORT_FILTERS = [REGION_FILTER, ...TAB_FILTERS];

const REPORT_FILTER_BY_ID = Object.fromEntries(REPORT_FILTERS.map(filter => [filter.id, filter]));

// The world regions come with the data (parliaments.json, `regions`)
function setReportRegions(regions) {
  REGION_FILTER.values = Object.fromEntries(regions.map(region => [region, region]));
}

// A state without any filter: { type, min, values: { filter id: [value, …] }, view, sort, dir }. The type is the kind of parliament the Report shows, the first of REPORT_TYPES unless another is chosen; it is no filter and has no value for "any"
function emptyReportState() {
  return { type: REPORT_TYPES[0], min: 0, values: {}, view: 'map', sort: 'score', dir: '' };
}

// The direction a table column sorts in first
function defaultSortDir(sort) {
  return sort === 'score' || sort === 'optv_status' || sort.startsWith('tier_') ? 'desc' : 'asc';
}

// Reads a query string; parameters and values that are not known are left out
function parseReportQuery(search) {
  const params = new URLSearchParams(search);
  const state = emptyReportState();
  if (REPORT_TYPES.includes(params.get('type'))) state.type = params.get('type');
  const min = parseInt(params.get('min'), 10);
  if (min > 0 && min <= 23) state.min = min;
  for (const filter of REPORT_FILTERS) {
    const wanted = (params.get(filter.id) || '').split(',');
    const values = Object.keys(filter.values).filter(value => wanted.includes(value));
    // All answers of a filter are no filter
    if (values.length && values.length < Object.keys(filter.values).length) state.values[filter.id] = values;
  }
  if (REPORT_VIEWS.includes(params.get('view'))) state.view = params.get('view');
  if (REPORT_SORTS.includes(params.get('sort'))) state.sort = params.get('sort');
  if (['asc', 'desc'].includes(params.get('dir')) && params.get('dir') !== defaultSortDir(state.sort)) state.dir = params.get('dir');
  return state;
}

// Writes a state as a query string ('' or '?…'): only what differs from the empty state, in a fixed order
function reportQuery(state) {
  const params = new URLSearchParams();
  if (state.type && state.type !== REPORT_TYPES[0]) params.set('type', state.type);
  for (const filter of REPORT_FILTERS) {
    const values = state.values?.[filter.id];
    if (values?.length) params.set(filter.id, values.join(','));
    // The minimum score stands after type and region, before the filters of the tabs
    if (filter === REGION_FILTER && state.min > 0) params.set('min', state.min);
  }
  if (state.view && state.view !== 'map') params.set('view', state.view);
  if (state.sort && state.sort !== 'score') params.set('sort', state.sort);
  if (state.dir && state.dir !== defaultSortDir(state.sort || 'score')) params.set('dir', state.dir);
  const query = params.toString().replace(/%2C/g, ',');
  return query ? `?${query}` : '';
}

// Whether a parliament passes every filter of a state. A state without a type (which no address gives) takes the parliaments of all types
function matchesReportFilters(p, state) {
  if (state.type && p.type !== state.type) return false;
  if (state.min > 0 && (p.feasibility?.total ?? 0) < state.min) return false;
  for (const [id, values] of Object.entries(state.values || {})) {
    if (!values.includes(REPORT_FILTER_BY_ID[id].of(p))) return false;
  }
  return true;
}

// The answer or answers of one filter as text: one answer as it is, several joined by "or", or, when fewer are left out than chosen, "any but" what is left out
function reportValueLabel(filter, values) {
  const rest = Object.keys(filter.values).filter(value => !values.includes(value));
  const names = list => list.map(value => filter.values[value]).join(' or ');
  return values.length > 1 && rest.length < values.length ? `any but “${names(rest)}”` : names(values);
}
