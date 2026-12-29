/* ================================================================
   The scoring scheme — criteria.js
   The 14 criteria, their levels and tiers, and the colour of a score, as the Report page shows them (scoring rubric: 23 points in three tiers). A level is the number of points. Loaded before filters.js and app.js.
   ================================================================ */

function scoreColor(score, max) {
  const pct = max > 0 ? score / max : 0;
  if (pct >= 20 / 23) return 'var(--score-high)';
  if (pct >= 14 / 23) return 'var(--score-good)';
  if (pct >= 9 / 23) return 'var(--score-medium)';
  if (pct >= 5 / 23) return 'var(--score-low)';
  return 'var(--score-verylow)';
}

// The same colour for text: the score colours are fills, too light to read as text on the page, so text takes the shade of its band that reads there (--score-*-text in style.css)
function scoreTextColor(score, max) {
  return scoreColor(score, max).replace(')', '-text)');
}

const CRITERIA_INFO = {
  A1: {
    name: 'Video available',
    max: 1, tier: 'data', cat: 'Video Access',
    levels: {
      0: 'No session-level video available',
      1: 'Session video available',
    },
  },
  A2: {
    name: 'Per-speech video granularity',
    max: 2, tier: 'data', cat: 'Video Access',
    levels: {
      0: 'No speech times: session video at most',
      1: 'Speech times available, but only session-level video',
      2: 'A video per speech',
    },
  },
  A3: {
    name: 'Programmatic video access',
    max: 1, tier: 'data', cat: 'Video Access',
    levels: {
      0: 'Video cannot be listed or cannot be downloaded programmatically',
      1: 'Video can be listed and downloaded programmatically',
    },
  },
  A4: {
    name: 'Video format directness',
    max: 1, tier: 'engineering', cat: 'Video Access',
    levels: {
      0: 'No direct file: video on YouTube or Facebook, HLS stream to convert, or no video',
      1: 'Direct MP4/WebM download without conversion',
    },
  },
  B1: {
    name: 'Proceedings format',
    max: 3, tier: 'engineering', cat: 'Text / Proceedings',
    levels: {
      0: 'No current record of the debates, or its source is unreachable',
      1: 'Record only as PDF',
      2: 'Text in HTML pages or Word files',
      3: 'Text as data (XML, JSON, CSV, subtitle files)',
    },
  },
  B2: {
    name: 'Per-speech text',
    max: 2, tier: 'data', cat: 'Text / Proceedings',
    levels: {
      0: 'No per-speech text available',
      1: 'Extractable from session documents with parsing',
      2: 'Structurally segmented as discrete records in XML/JSON',
    },
  },
  B3: {
    name: 'Speaker metadata quality',
    max: 2, tier: 'data', cat: 'Text / Proceedings',
    levels: {
      0: 'Neither speaker name nor party available',
      1: 'Name or party available, or both only extractable',
      2: 'Speaker name and party/faction directly available',
    },
  },
  C1: {
    name: 'Text-video integration',
    max: 2, tier: 'data', cat: 'Integration',
    levels: {
      0: 'No per-speech text\u2194video matching; session-level only',
      1: 'Viable per-speech bridging mechanism (timestamps, algorithmic matching)',
      2: 'Native per-speech cross-references: text links to timestamped video',
    },
  },
  C2: {
    name: 'API completeness',
    max: 2, tier: 'engineering', cat: 'Integration',
    levels: {
      0: 'No official API; scraping required for both video and text',
      1: 'API covers one domain only, or key parts undocumented',
      2: 'Documented official APIs cover both video and proceedings',
    },
  },
  C3: {
    name: 'Session metadata',
    max: 1, tier: 'data', cat: 'Integration',
    levels: {
      0: 'Electoral period, session number, or agenda items must be guessed/scraped',
      1: 'Electoral period, session number, and agenda structure machine-readable',
    },
  },
  C4: {
    name: 'Infrastructure documentation',
    max: 1, tier: 'engineering', cat: 'Integration',
    levels: {
      0: 'Critical data sources rely on undocumented or reverse-engineered infrastructure',
      1: 'All critical data sources accessible via documented, official APIs or feeds',
    },
  },
  D1: {
    name: 'Existing tooling',
    max: 1, tier: 'operations', cat: 'Ecosystem & Operations',
    levels: {
      0: 'No current tool that reads the sittings, proceedings or video',
      1: 'OPTV adapter, or a current third-party scraper, library or data service for sittings, proceedings or video',
    },
  },
  D2: {
    name: 'Language simplicity',
    max: 2, tier: 'operations', cat: 'Ecosystem & Operations',
    levels: {
      0: 'Multiple languages, at least one with limited NLP support',
      1: 'Multiple languages, all with well-supported NLP',
      2: 'Single language',
    },
  },
  D3: {
    name: 'Incremental updates',
    max: 2, tier: 'engineering', cat: 'Ecosystem & Operations',
    levels: {
      0: 'No way to detect new sessions; full re-scrape required',
      1: 'New sessions detectable by polling (YouTube channel feed, RSS, date listing, sitemap)',
      2: 'API or feed provides recent sessions with structured metadata',
    },
  },
};

const TIER_INFO = {
  data: { label: 'Data', max: 11, desc: 'Stage 2 readiness: video, per-speech text, speaker metadata, text-video integration, session metadata' },
  engineering: { label: 'Engineering', max: 9, desc: 'Adapter complexity: format directness, proceedings format, API completeness, documentation, incremental updates' },
  operations: { label: 'Operations', max: 3, desc: 'Platform context: existing tooling, language simplicity' },
};

// Criteria IDs in display order (grouped by category)
const CRITERIA_ORDER = ['A1','A2','A3','A4','B1','B2','B3','C1','C2','C3','C4','D1','D2','D3'];
