/* ================================================================
   The scoring scheme — criteria.js
   The 14 criteria, their levels and tiers, and the colour of a score, as the Explore page shows them (scoring rubric: 23 points in three tiers). Loaded before app.js.
   ================================================================ */

function scoreColor(score, max) {
  const pct = max > 0 ? score / max : 0;
  if (pct >= 20 / 23) return 'var(--score-high)';
  if (pct >= 14 / 23) return 'var(--score-good)';
  if (pct >= 9 / 23) return 'var(--score-medium)';
  if (pct >= 5 / 23) return 'var(--score-low)';
  return 'var(--score-verylow)';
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
      '-1': 'No video recordings available',
      0: 'Session video only, no speech timestamps',
      1: 'Speech timestamps available but session-level video only',
      2: 'Individual per-speech video files available',
    },
    // -1 is a virtual level: selecting it filters by A1=0 instead of A2=-1
    virtualLevels: { '-1': { criterion: 'A1', value: 0 } },
    // Real A2 levels (0/1/2) imply video exists; these are added as hidden filter constraints
    impliedCriteria: { '0': { A1: 1 }, '1': { A1: 1 }, '2': { A1: 1 } },
  },
  A3: {
    name: 'Programmatic video access',
    max: 2, tier: 'data', cat: 'Video Access',
    levels: {
      0: 'No machine-readable access or programmatic download',
      1: 'Either machine-readable access or programmatic download',
      2: 'Both machine-readable access and programmatic download',
    },
  },
  A4: {
    name: 'Video format directness',
    max: 1, tier: 'engineering', cat: 'Video Access',
    levels: {
      0: 'Requires HLS-to-MP4 conversion or streaming-only',
      1: 'Direct MP4/WebM download without conversion',
    },
  },
  B1: {
    name: 'Proceedings quality',
    max: 2, tier: 'engineering', cat: 'Text / Proceedings',
    levels: {
      0: 'PDF only or not available',
      1: 'Machine-readable but HTML scraping or non-standard format required',
      2: 'Structured API with XML/JSON and documented API or recognized standard',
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
      0: 'No existing adapter, scraper, or reusable library',
      1: 'Existing OPTV adapter, third-party scraper, or reusable library exists',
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
      1: 'New sessions detectable via polling (RSS, date listing, sitemap)',
      2: 'API or feed provides recent sessions with structured metadata',
    },
  },
};

const TIER_INFO = {
  data: { label: 'Data', max: 12, desc: 'Stage 2 readiness: video, per-speech text, speaker metadata, text-video integration, session metadata' },
  engineering: { label: 'Engineering', max: 8, desc: 'Adapter complexity: format directness, proceedings quality, API completeness, documentation, incremental updates' },
  operations: { label: 'Operations', max: 3, desc: 'Platform context: existing tooling, language simplicity' },
};

// Criteria IDs in display order (grouped by category)
const CRITERIA_ORDER = ['A1','A2','A3','A4','B1','B2','B3','C1','C2','C3','C4','D1','D2','D3'];
