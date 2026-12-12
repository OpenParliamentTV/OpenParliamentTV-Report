/* ================================================================
   Findings page — findings.js
   The page is one long text, written in findings/index.html. This script adds three things to it:
   1. The contents list, built from the sections: a sidebar on wide screens, a bar under the header on narrow ones that names the current section and opens the list. The current section is found from the scroll position.
   2. The figures in the text. An element with data-fig="KEY" gets the current count for that key from db/parliaments.json (built by scripts/build_report.py). The page is about the national parliaments only: the regional parliaments and the European Parliament, which the report has profiles of, are hand-picked, so no figure counts them and no chart or list shows them (the Method section, which leads the page, says so). data-in names another group (a world region, which again means its national parliaments; all; regional) and data-fmt chooses the form (n: the count, of: "165 of 195", pct: a share, dec: one decimal). A key stands for a set of filters of the Report page (FIGURES below, filters.js), so the count and the Report's list are the same by definition; the few figures the Report has no filter for (COUNTED: video per agenda item, OPTV status, corpora) are counted here and are no links. A number that counts parliaments is itself the link that opens the Report with these filters, in the text and in the charts, and a stat tile is such a link as a whole; means and other values that are not counts stay plain. An element with data-codes="KEY" gets the parliaments behind a count as codes that link to their profiles. The values written in the page are those of the day the text was written and stay when the data cannot be loaded.
   3. The graphics. An element with data-stat="KEY" gets a picture of its share next to its text: a row of squares when the whole is small (up to 60), a ring when it is larger. The charts (data-figure) are drawn as plain elements: segmented bars, squares, rings and lists of codes.
   Colours: violet for video, magenta for the written record, petrol for what joins the two, slate for the rest (--fx-* in style.css; each has a lighter step and a track). They were chosen away from the score colours, which appear here only where a score is shown.
   ================================================================ */

(() => {
  const { loadJSON, escapeHtml, root } = OPTV;

  const NARROW_LAYOUT = window.matchMedia('(max-width: 1023px)'); // keep in sync with style.css
  const PHONE_LAYOUT = window.matchMedia('(max-width: 767px)');   // keep in sync with style.css
  const PUBLISHED = location.hostname === 'research.openparliament.tv';

  const el = id => document.getElementById(id);
  const number = value => value.toLocaleString('en-GB');

  // ----- Contents list and current section -----

  const toc = el('findingsToc');
  const tocList = el('tocList');
  const tocToggle = el('tocToggle');
  const sections = [...document.querySelectorAll('.findings-section')];
  let links = [];
  let current = -1;

  function buildToc() {
    let html = '';
    let part = null;
    sections.forEach((section, i) => {
      if (section.dataset.part !== part) {
        if (part !== null) html += '</ol>';
        part = section.dataset.part;
        html += `<p class="findings-toc-part">${escapeHtml(part)}</p><ol start="${i + 1}">`;
      }
      html += `<li><a class="findings-toc-link" href="#${section.id}"><span class="findings-toc-num">${i + 1}</span>${escapeHtml(section.dataset.toc)}</a></li>`;
    });
    tocList.innerHTML = html + '</ol>';
    links = [...tocList.querySelectorAll('.findings-toc-link')];
    toc.hidden = false;
  }

  function setTocOpen(open) {
    toc.classList.toggle('open', open);
    tocToggle.setAttribute('aria-expanded', String(open));
  }

  // The current section is the last one whose top has passed the line below the header (and, on narrow screens, the bar): the first one at the top of the page, and at its end the last one, however short it is
  function track() {
    const line = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 8;
    const page = document.documentElement;
    const scrollable = page.scrollHeight - window.innerHeight;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) index = i;
    });
    if (scrollable > 0 && window.scrollY >= scrollable - 2) index = sections.length - 1;
    el('tocProgress').style.width = `${scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) * 100 : 0}%`;
    if (index === current) return;
    current = index;
    links.forEach((link, i) => {
      link.classList.toggle('active', i === index);
      if (i === index) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    el('tocCurrent').textContent = `${index + 1}/${sections.length} · ${sections[index].dataset.toc}`;
    // Wide screens: keep the current entry in view when the list is longer than the window
    const link = links[index];
    if (!NARROW_LAYOUT.matches && (link.offsetTop < tocList.scrollTop || link.offsetTop + link.offsetHeight > tocList.scrollTop + tocList.clientHeight)) {
      tocList.scrollTop = link.offsetTop - tocList.clientHeight / 2;
    }
  }

  let trackQueued = false;
  function queueTrack() {
    if (trackQueued) return;
    trackQueued = true;
    requestAnimationFrame(() => {
      trackQueued = false;
      track();
    });
  }

  // A link to a place inside a folded technical part opens the part first
  function showHashTarget() {
    let target = null;
    try {
      target = location.hash.length > 1 ? el(decodeURIComponent(location.hash.slice(1))) : null;
    } catch {
      return;
    }
    if (!target) return;
    for (let node = target.parentElement; node; node = node.parentElement) {
      if (node.tagName === 'DETAILS') node.open = true;
    }
    target.scrollIntoView({ block: 'start' });
  }

  function initNavigation() {
    // Phones: the technical parts start folded. They are not folded again when the window changes, so nothing closes under the reader
    if (PHONE_LAYOUT.matches) {
      document.querySelectorAll('.findings-detail').forEach(detail => { detail.open = false; });
    }
    buildToc();
    tocToggle.addEventListener('click', () => setTocOpen(!toc.classList.contains('open')));
    tocList.addEventListener('click', event => {
      if (event.target.closest('a')) setTocOpen(false);
    });
    document.addEventListener('click', event => {
      if (!toc.contains(event.target)) setTocOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toc.classList.contains('open')) {
        setTocOpen(false);
        tocToggle.focus();
      }
    });
    NARROW_LAYOUT.addEventListener('change', () => setTocOpen(false));
    window.addEventListener('scroll', queueTrack, { passive: true });
    window.addEventListener('resize', queueTrack);
    // toggle does not bubble: listen while it travels down. A part that opens or closes moves every section below it
    document.addEventListener('toggle', queueTrack, true);
    window.addEventListener('hashchange', showHashTarget);
    showHashTarget();
    track();
  }

  // ----- Counts -----
  // A figure is the number of parliaments of a group that pass a set of filters of the Report page (filters.js), so every figure has a link that shows exactly these parliaments there. The name of a figure stands for its filters, written as in the address of the Report.

  const FIGURES = {
    n: '',
    'type.Regional': 'type=Regional',
    // Video
    'video.yes': 'source=youtube,stream,file',
    'video.no': 'source=none',
    'video.youtube': 'source=youtube',
    'video.own': 'source=stream,file',
    'speech.clip': 'speech=clip',
    'speech.times': 'speech=pages,data',
    'speech.times.data': 'speech=data',
    'speech.times.pages': 'speech=pages',
    'speech.addressable': 'speech=pages,data,clip',
    'speech.none': 'speech=none',            // recordings without speech times
    'speech.neither': 'speech=novideo,none', // the same, with the parliaments without video
    // The written record and its speakers
    'record.data': 'record=data',
    'record.pages': 'record=pages',
    'record.pdf': 'record=pdf',
    'record.read': 'record=pdf,pages',
    'record.none': 'record=none',
    'standard.own': 'record=data&standard=own',
    'standard.recognised': 'record=data&standard=recognised',
    'text.records': 'text=records',
    'text.parsed': 'text=parsed',
    'text.none': 'text=none',
    'speaker.name': 'name=data',
    'speaker.id': 'ids=own,wikidata',
    'speaker.wikidata': 'ids=wikidata',
    // Joining the two, and the interfaces
    'join.linked': 'join=linked',
    'join.matchable': 'join=matchable',
    'join.none': 'join=none',
    'api.video': 'docs=both,all',
    // The rest
    'band.high': 'min=20',
    multilingual: 'languages=limited,several',
  };
  // The points of a criterion as filters, for crit.B1.full, crit.B1.partial and crit.B1.zero: full points, part of them, none. A criterion or a part that no filter expresses has no entry and so no link
  const CRITERION_QUERIES = {
    A1: { full: 'source=youtube,stream,file', zero: 'source=none' },
    A2: { full: 'speech=clip', partial: 'speech=pages,data', zero: 'speech=novideo,none' },
    A4: { full: 'source=file', zero: 'source=none,youtube,stream' },
    B1: { full: 'record=data', partial: 'record=pdf,pages', zero: 'record=none' },
    B2: { full: 'text=records', partial: 'text=parsed', zero: 'text=none' },
    B3: { full: 'name=data&party=data', zero: 'name=none&party=none' },
    C1: { full: 'join=linked', partial: 'join=matchable', zero: 'join=none' },
    C2: { full: 'docs=both,all', partial: 'docs=partly', zero: 'docs=none' },
    C3: { full: 'session=yes', zero: 'session=no' },
    C4: { full: 'docs=all', zero: 'docs=none,partly,both' },
    D1: { full: 'tools=yes', zero: 'tools=no' },
    D2: { full: 'languages=one', partial: 'languages=several', zero: 'languages=limited' },
    D3: { full: 'updates=feed', partial: 'updates=polling', zero: 'updates=none' },
  };
  // Figures on what the Report has no filter for: counted here, without a link to the Report
  const agendaVideo = value => p => p.data_availability.per_agenda_item_video === value;
  const COUNTED = {
    'agenda.video': agendaVideo('yes'),
    'agenda.times': agendaVideo('extractable'),
    'agenda.none': agendaVideo('no'),
    'status.operational': p => p.optv_status === 'Operational',
    'status.development': p => p.optv_status === 'In development',
    'corpus.any': p => (p.corpora || []).length > 0,
    'corpus.aligned': p => (p.corpora || []).some(corpus => corpus.alignment !== 'text'),
  };
  // A figure that is a share of another figure instead of its whole group
  const WHOLES = { 'video.youtube': 'video.yes' };
  // The groups a figure can be about. The default is the national parliaments; any other name is a world region, which means its national parliaments
  const GROUPS = { national: 'type=National', all: '', regional: 'type=Regional' };

  const MAX_SCORE = 23;
  // A whole of up to this many is drawn as squares, a larger one as a ring
  const SQUARES_MAX = 60;

  const isNational = p => p.type === 'National';

  let parliaments = [];
  let figureCache = {};

  const groupQuery = group => GROUPS[group] ?? `type=National&region=${encodeURIComponent(group)}`;
  const stateOf = (...queries) => parseReportQuery(`?${queries.filter(Boolean).join('&')}`);
  const membersOf = state => parliaments.filter(p => matchesReportFilters(p, state));

  // A figure: { v: its value, of: what it is a share of, members: the parliaments behind it, href: the Report page with these parliaments }; a figure of COUNTED has no members and no href
  function figureOf(name, group = 'national') {
    const id = `${group}/${name}`;
    if (figureCache[id]) return figureCache[id];
    const whole = membersOf(stateOf(groupQuery(group)));
    let figure;
    if (name === 'score.mean') {
      // Not a count, so it has no link
      figure = { v: whole.reduce((sum, p) => sum + p.feasibility.total, 0) / (whole.length || 1) };
    } else if (name === 'twin.n' || name === 'twin.score') {
      // The largest set of parliaments with the same points on every criterion, and as filters the answers its members give on everything that is scored
      const vectors = {};
      for (const p of whole) (vectors[CRITERIA_ORDER.map(criterion => p.feasibility.criteria[criterion]).join(',')] ||= []).push(p);
      const twins = Object.values(vectors).sort((a, b) => b.length - a.length)[0] || [];
      const answers = TAB_FILTERS.filter(filter => filter.tier && twins.length)
        .map(filter => `${filter.id}=${[...new Set(twins.map(filter.of))].join(',')}`).join('&');
      figure = name === 'twin.n'
        ? { v: twins.length, of: whole.length, counted: twins.length, state: stateOf(groupQuery(group), answers) }
        : { v: twins[0]?.feasibility.total ?? 0 };
    } else if (/^crit\.[A-D]\d\.(full|partial|zero)$/.test(name)) {
      const [, id, part] = name.split('.');
      const max = CRITERIA_INFO[id].max;
      const reached = p => {
        const value = p.feasibility.criteria[id];
        return part === 'full' ? value === max : part === 'zero' ? value === 0 : value > 0 && value < max;
      };
      figure = { v: whole.filter(reached).length, of: whole.length };
      figure.counted = figure.v;
      const query = CRITERION_QUERIES[id]?.[part];
      if (query) figure.state = stateOf(groupQuery(group), query);
    } else if (COUNTED[name]) {
      figure = { v: whole.filter(COUNTED[name]).length, of: whole.length };
    } else if (name in FIGURES) {
      const state = stateOf(groupQuery(group), FIGURES[name]);
      figure = { v: membersOf(state).length, of: whole.length, state };
    } else {
      if (!PUBLISHED) console.warn(`findings: no figure "${name}"`);
      figure = { v: 0, of: whole.length };
    }
    if (figure.state) {
      figure.members = membersOf(figure.state);
      // A count that does not come from the filters is linked only if the filters give the same parliaments
      if (figure.counted !== undefined && figure.members.length !== figure.counted) {
        if (!PUBLISHED) console.warn(`findings: the filters of "${name}" (${group}) give ${figure.members.length} parliaments, the count is ${figure.counted}`);
        delete figure.members;
      } else {
        figure.href = `${root}report/${reportQuery({ ...figure.state, view: 'table' })}`;
      }
    }
    if (WHOLES[name]) figure.of = figureOf(WHOLES[name], group).v;
    return (figureCache[id] = figure);
  }

  // A number that counts parliaments is a link: it opens the Report page, filtered to the parliaments it counts
  const LINK_ICON = '<span class="icon-collapse-all" aria-hidden="true"></span>';

  function linkLabel(figure) {
    const shown = figure.members.length;
    return shown === 1 ? 'Show this parliament in the Report' : `Show these ${number(shown)} parliaments in the Report`;
  }

  // text as a link to the Report if the figure has one, as it is if not
  function linked(text, figure) {
    if (!figure.href) return text;
    const label = linkLabel(figure);
    return `<a class="fig-link" href="${escapeHtml(figure.href)}" title="${label}" aria-label="${escapeHtml(`${text}: ${label}`)}">${text}${LINK_ICON}</a>`;
  }

  // The count of a figure in a chart: bold, and a link where the Report can show its parliaments
  const count = (name, group) => {
    const figure = figureOf(name, group);
    return figure.href ? linked(number(figure.v), figure) : `<b>${number(figure.v)}</b>`;
  };

  function formatFigure(figure, format) {
    if (format === 'dec') return figure.v.toFixed(1);
    if (format === 'of') return `${number(figure.v)} of ${number(figure.of)}`;
    if (format === 'pct') return percent(figure.v, figure.of);
    return number(figure.v);
  }

  // A share in whole per cent; a share that is not nothing does not round down to nothing
  function percent(value, of) {
    if (!of) return '0 %';
    const share = value / of * 100;
    return `${value > 0 && share < 0.5 ? '<1' : Math.round(share)} %`;
  }

  // ----- Parts of the graphics -----

  let parliamentsByCode = {};

  // A parliament as a code that links to its profile
  function chip(code) {
    const p = parliamentsByCode[code];
    return `<a class="type-badge findings-chip" href="${root}report/#${encodeURIComponent(code)}" title="${escapeHtml(`${p.parliament} (${p.country})`)}">${escapeHtml(code)}</a>`;
  }

  const chips = codes => [...codes].sort().map(chip).join('');

  const TONES = ['strong', 'mid', 'none'];

  // A thin bar in up to three tones of one colour: the full tone, its lighter step, and the track for what is missing. parts are [count, label]; a tone without a count is left out
  function stack(parts, hue) {
    const label = parts.filter(([count]) => count).map(([count, text]) => `${number(count)} ${text}`).join(', ');
    const segments = parts
      .map(([count, text], i) => (count ? `<span class="fx-seg fx-tone-${TONES[i]}" style="flex-grow:${count}" title="${escapeHtml(`${number(count)} ${text}`)}"></span>` : ''))
      .join('');
    return `<div class="fx-stack fx-hue-${hue}" role="img" aria-label="${escapeHtml(label)}">${segments}</div>`;
  }

  const key = (hue, tone) => `<span class="fx-key fx-hue-${hue} fx-tone-${tone}" aria-hidden="true"></span>`;

  // parts are [count, label, name of the figure]; the count of a part with a figure is its link
  const caption = (parts, hue) => `<p class="fx-cap">${parts
    .map(([value, text, name], i) => (value ? `<span>${key(hue, TONES[i])}${name ? count(name) : `<b>${number(value)}</b>`} ${escapeHtml(text)}</span>` : ''))
    .join('')}</p>`;

  // Squares, one for each member of a small whole. parts are [count, tone, label]
  function squares(parts, hue) {
    const label = parts.filter(([count]) => count).map(([count, , text]) => `${number(count)} ${text}`).join(', ');
    const cells = parts
      .map(([count, tone, text]) => `<span class="fx-square fx-tone-${tone}" title="${escapeHtml(text)}"></span>`.repeat(count))
      .join('');
    return `<div class="fx-squares fx-hue-${hue}" role="img" aria-label="${escapeHtml(label)}">${cells}</div>`;
  }

  // A ring for one share of a large whole, with the share in per cent in its middle
  function ring(value, of, hue) {
    const radius = 26;
    const length = 2 * Math.PI * radius;
    // A share that is not nothing stays visible
    const arc = of ? Math.max(value / of * length, value > 0 ? 3 : 0) : 0;
    return `<svg class="fx-ring fx-hue-${hue}" viewBox="0 0 64 64" role="img" aria-label="${escapeHtml(`${number(value)} of ${number(of)}, ${percent(value, of)}`)}">
      <circle class="fx-ring-track" cx="32" cy="32" r="${radius}"></circle>
      <circle class="fx-ring-arc" cx="32" cy="32" r="${radius}" stroke-dasharray="${arc.toFixed(2)} ${length.toFixed(2)}" transform="rotate(-90 32 32)"></circle>
      <text x="32" y="36.5" text-anchor="middle">${percent(value, of)}</text>
    </svg>`;
  }

  const shareGraphic = (value, of, hue) => (of <= SQUARES_MAX
    ? squares([[value, 'strong', 'included'], [of - value, 'none', 'not included']], hue)
    : ring(value, of, hue));

  // The colour a criterion's bar takes, by what the criterion is about
  const CRITERION_HUES = { 'Video Access': 'video', 'Text / Proceedings': 'record', Integration: 'link', 'Ecosystem & Operations': 'slate' };
  const CRITERION_GROUPS = [['video', 'Video'], ['record', 'Written record'], ['link', 'Joining the two'], ['slate', 'Tools and operation']];

  // ----- The charts -----

  // The national parliaments by world region: a square for each, and the count as a link to the Report
  function renderComposition(data) {
    const national = data.parliaments.filter(isNational);
    return `<div class="fx-groups">${data.regions.map(region => `<div class="fx-group">
      ${squares([[national.filter(p => p.region === region).length, 'strong', region]], 'slate')}
      <p>${count('n', region)} ${escapeHtml(region)}</p>
    </div>`).join('')}</div>`;
  }

  function renderLadder() {
    const cell = (side, hue, names, labels) => {
      const parts = names.map((name, i) => [name ? figureOf(name).v : 0, labels[i], name]);
      return `<div class="fx-cell" data-side="${side}">${stack(parts, hue)}${caption(parts, hue)}</div>`;
    };
    const missing = side => `<div class="fx-cell fx-cell-empty" data-side="${side}"><p class="fx-cap">The profiles record no value for this level</p></div>`;
    const levels = [
      ['Sitting',
        cell('Video', 'video', ['video.yes', '', 'video.no'], ['recordings of sittings', '', 'no current recordings']),
        cell('Written record', 'record', ['record.data', 'record.read', 'record.none'], ['as data', 'in pages or documents', 'no current record'])],
      ['Agenda item',
        cell('Video', 'video', ['agenda.video', 'agenda.times', 'agenda.none'], ['a video per item', 'a position in the recording', 'neither']),
        missing('Written record')],
      ['Speech',
        cell('Video', 'video', ['speech.clip', 'speech.times', 'speech.neither'], ['a video per speech', 'a position in the recording', 'neither']),
        cell('Written record', 'record', ['text.records', 'text.parsed', 'text.none'], ['one record per speech', 'inside pages or documents', 'no text per speech'])],
    ];
    const tone = (name, label) => `<span>${key('video', name)}${key('record', name)}${label}</span>`;
    return `<p class="fx-legend">${tone('strong', 'Directly available')}${tone('mid', 'Partly, or with extra work')}${tone('none', 'Not available')}</p>
      <div class="fx-ladder">
        <div class="fx-ladder-head"></div>
        <div class="fx-ladder-head"><span class="icon-videocam fx-ink-video" aria-hidden="true"></span> Video</div>
        <div class="fx-ladder-head"><span class="icon-doc-text fx-ink-record" aria-hidden="true"></span> Written record</div>
        ${levels.map(([level, video, text]) => `<div class="fx-ladder-level">${level}</div>${video}${text}`).join('')}
      </div>`;
  }

  // The format of the record of the debates: the levels of the criterion "Proceedings format"
  const FORMATS = [
    ['record.data', 'Data (XML, JSON, CSV)'],
    ['record.pages', 'HTML pages or Word files'],
    ['record.pdf', 'PDF only'],
    ['record.none', 'No current record'],
  ];

  function renderFormats() {
    const n = figureOf('n').v;
    return `<div class="fx-rows fx-formats">${FORMATS.map(([name, label]) => {
      const value = figureOf(name).v;
      return `<div class="fx-row">
        <span class="fx-label">${escapeHtml(label)}</span>
        <div class="fx-bar fx-hue-record" role="img" aria-label="${number(value)} of ${number(n)}" title="${number(value)} of ${number(n)}, ${percent(value, n)}"><span style="width:${value / n * 100}%"></span></div>
        <span class="fx-value">${count(name)}</span>
      </div>`;
    }).join('')}</div>`;
  }

  // The ways a parliament's video can be addressed, from the least work to the most: four steps of one colour, and the track for no video
  const PATTERNS = [
    ['speech.clip', 'A video per speech', 'The video can be used as it is'],
    ['speech.times.data', 'Speech times in structured data', 'Speeches are addressed as time ranges in the recording of the sitting'],
    ['speech.times.pages', 'Speech times in web pages', 'The times have to be scraped from pages or documents'],
    ['speech.none', 'Recordings without speech times', 'The speeches have to be located in the recording first'],
    ['video.no', 'No current video', 'No recordings of debates from the last twelve months'],
  ];

  function renderPatterns(data) {
    const total = figureOf('n').v;
    const groups = PATTERNS.map(([name, title, note], i) => ({ name, title, note, step: i + 1, counted: figureOf(name).members }));
    const summary = `<div class="fx-stack fx-stack-tall" role="img" aria-label="${escapeHtml(groups.map(group => `${group.counted.length} ${group.title}`).join(', '))}">
      ${groups.map(group => (group.counted.length ? `<span class="fx-seg fx-step-${group.step}" style="flex-grow:${group.counted.length}" title="${escapeHtml(`${group.title}: ${group.counted.length} of ${total}`)}"></span>` : '')).join('')}
    </div>
    <p class="fx-legend">${groups.map(group => `<span><span class="fx-key fx-step-${group.step}" aria-hidden="true"></span><b>${number(group.counted.length)}</b> ${escapeHtml(group.title.toLowerCase())}</span>`).join('')}</p>`;
    return summary + groups.map(group => {
      const regions = data.regions.map(region => {
        const codes = group.counted.filter(p => p.region === region).map(p => p.shortcode);
        return `<div class="fx-region${codes.length ? '' : ' fx-region-empty'}">
          <h4>${escapeHtml(region)} <span class="fx-count">${number(codes.length)}</span></h4>
          <div class="fx-chips">${chips(codes)}</div>
        </div>`;
      }).join('');
      return `<section class="fx-pattern">
        <h3><span class="fx-key fx-step-${group.step}" aria-hidden="true"></span>${escapeHtml(group.title)} <span class="fx-count">${count(group.name)}</span></h3>
        <p class="fx-note">${escapeHtml(group.note)}</p>
        <div class="fx-regions">${regions}</div>
      </section>`;
    }).join('');
  }

  function renderSilos() {
    const parts = [['join.linked', 'strong', 'linked speech by speech'], ['join.matchable', 'mid', 'speeches can be matched'], ['join.none', 'none', 'nothing per speech']]
      .map(([name, tone, label]) => [figureOf(name).v, tone, label, name]);
    return `${squares(parts, 'link')}
      <p class="fx-legend fx-legend-below">${parts.map(([value, tone, label, name]) => `<span>${key('link', tone)}${count(name)} ${escapeHtml(label)}</span>`).join('')}</p>`;
  }

  function renderCriteria() {
    const value = name => figureOf(name).v;
    const rows = CRITERIA_ORDER.map(id => ({ id, info: CRITERIA_INFO[id], full: value(`crit.${id}.full`), partial: CRITERIA_INFO[id].max > 1 ? value(`crit.${id}.partial`) : 0, zero: value(`crit.${id}.zero`) }))
      .sort((a, b) => b.full - a.full || b.partial - a.partial);
    return `<p class="fx-legend">${CRITERION_GROUPS.map(([hue, label]) => `<span>${key(hue, 'strong')}${key(hue, 'mid')}${label}</span>`).join('')}<span class="fx-legend-note">Dark: full points. Light: part of the points.</span></p>
      <div class="fx-rows fx-criteria">${rows.map(row => {
        const hue = CRITERION_HUES[row.info.cat];
        return `<div class="fx-row" title="${escapeHtml(`Full points: ${row.info.levels[row.info.max]}`)}">
          <span class="fx-label">${key(hue, 'strong')}${escapeHtml(row.info.name)}</span>
          ${stack([[row.full, 'full points'], [row.partial, 'part of the points'], [row.zero, 'no points']], hue)}
          <span class="fx-value">${count(`crit.${row.id}.full`)}${row.partial ? ` <small>+ ${count(`crit.${row.id}.partial`)} partly</small>` : ''}</span>
        </div>`;
      }).join('')}
      </div>`;
  }

  // A mean score as the Report page shows scores: a bar in the colour of its band
  const scoreBar = mean => `<span class="score-bar" role="img" aria-label="${mean.toFixed(1)} of ${MAX_SCORE} points"><span class="score-bar-fill" style="width:${mean / MAX_SCORE * 100}%;background:${scoreColor(mean, MAX_SCORE)}"></span></span>`;

  function renderRegions(data) {
    return `<p class="fx-legend">
        <span>${key('video', 'strong')}Video on YouTube</span><span>${key('video', 'mid')}Video on a platform of its own</span><span>${key('video', 'none')}No current video</span>
      </p>
      <div class="fx-cards">${data.regions.map(region => {
        const value = name => figureOf(name, region).v;
        const mean = value('score.mean');
        return `<div class="fx-card">
          <h3>${escapeHtml(region)} <span class="fx-count">${count('n', region)}</span></h3>
          <p class="fx-card-score">${scoreBar(mean)}<span><b>${mean.toFixed(1)}</b> of ${MAX_SCORE} points on average</span></p>
          ${squares([[value('video.youtube'), 'strong', 'video on YouTube'], [value('video.own'), 'mid', 'video on a platform of its own'], [value('video.no'), 'none', 'no current video']], 'video')}
          <ul class="fx-card-list">${[
            ['video.youtube', 'with video on YouTube'],
            ['video.own', 'with video on their own platform'],
            ['video.no', 'without current video'],
            ['speech.addressable', 'where single speeches can be addressed'],
          ].map(([name, text]) => `<li>${count(name, region)} ${text}</li>`).join('')}</ul>
        </div>`;
      }).join('')}</div>`;
  }

  // What each corpus is, in a few words. A corpus that is not listed here still shows, without a note
  const CORPUS_NOTES = {
    WorldSpeech: 'Recordings in segments of 3 to 30 seconds, matched with the transcripts; ETH Zurich',
    EuroSpeech: 'Recordings in segments of 3 to 20 seconds, each with its source recording and times; ETH Zurich',
    ParlaSpeech: 'Audio aligned by word or sentence with the ParlaMint transcripts; CLARIN.SI',
    'AfriSpeech-Parliament': 'Segments of parliamentary recordings with transcripts, for speech recognition; Intron Health',
    ParlaMint: 'Comparable corpora in one TEI schema, with linguistic annotation; CLARIN',
    GerParCor: 'Plenary protocols of German-speaking parliaments, by sitting; Goethe University Frankfurt',
    ParlaIbero: 'Plenary speeches of Ibero-American parliaments, one row per intervention; Universidad de Salamanca',
  };

  function renderCorpora(data) {
    // The families of the corpora that the profiles of the national parliaments list
    const families = {};
    for (const p of data.parliaments.filter(isNational)) {
      for (const corpus of p.corpora || []) {
        if (!corpus.family) continue;
        const family = (families[corpus.family] ||= { name: corpus.family, codes: new Set(), aligned: false });
        family.codes.add(p.shortcode);
        if (corpus.alignment !== 'text') family.aligned = true;
      }
    }
    const group = (title, aligned, hue) => {
      const members = Object.values(families).filter(family => family.aligned === aligned).sort((a, b) => b.codes.size - a.codes.size || a.name.localeCompare(b.name));
      if (!members.length) return '';
      return `<section class="fx-corpus-group">
        <h3>${key(hue, 'strong')}${title}</h3>
        ${members.map(family => `<div class="fx-corpus">
            <h4>${escapeHtml(family.name)} <span class="fx-count">${number(family.codes.size)}</span></h4>
            ${CORPUS_NOTES[family.name] ? `<p class="fx-note">${escapeHtml(CORPUS_NOTES[family.name])}</p>` : ''}
            <div class="fx-chips">${chips(family.codes)}</div>
          </div>`).join('')}
      </section>`;
    };
    return group('Aligned with audio', true, 'link') + group('Text only', false, 'record');
  }

  // ----- Filling the page -----

  function fillFigures() {
    const differences = [];
    document.querySelectorAll('[data-fig]').forEach(node => {
      const { fig: name, in: group = 'national', fmt = 'n' } = node.dataset;
      const figure = figureOf(name, group);
      const text = formatFigure(figure, fmt);
      if (node.textContent !== text) differences.push({ key: name, group, written: node.textContent, current: text });
      if (isLinkedInText(node, name)) node.innerHTML = linked(text, figure);
      else node.textContent = text;
    });
    // While writing: which of the values written in the page are no longer the current ones
    if (differences.length && !PUBLISHED) console.table(differences);
  }

  // Whether a number in the text is a link. Not in the page title, not inside another link or a stat tile, which is a link as a whole; and the total of the group is no link where it follows a count it is the whole of ("165 of the 195")
  function isLinkedInText(node, name) {
    if (node.closest('h1, a, .fx-stat')) return false;
    if (name !== 'n') return true;
    const before = node.previousSibling;
    return !(before?.nodeType === Node.TEXT_NODE && /^\s*of( the)?\s*$/.test(before.nodeValue) && before.previousSibling?.nodeType === Node.ELEMENT_NODE && before.previousSibling.hasAttribute('data-fig'));
  }

  // The picture of a share, in front of its text: data-stat names the figure and data-of, if given, the figure it is a share of (data-in and data-of-in name their groups); data-v and data-of as numbers draw a share that is not in the data. A tile whose figure the Report can show is a link as a whole
  function fillStats() {
    document.querySelectorAll('.fx-stat').forEach(node => {
      const { stat, in: group = 'national', of, ofIn = 'national', v } = node.dataset;
      const hue = [...node.classList].find(name => name.startsWith('fx-hue-')).slice('fx-hue-'.length);
      const figure = stat ? figureOf(stat, group) : null;
      const value = figure ? figure.v : Number(v);
      const whole = figure ? (of ? figureOf(of, ofIn).v : figure.of) : Number(of);
      node.querySelector('.fx-stat-mark')?.remove();
      node.querySelector('.fx-stat-link')?.remove();
      const claim = node.textContent.replace(/\s+/g, ' ').trim();
      node.insertAdjacentHTML('afterbegin', `<div class="fx-stat-mark">${shareGraphic(value, whole, hue)}</div>`);
      if (figure?.href) {
        const label = `${claim}: ${linkLabel(figure)}`;
        node.insertAdjacentHTML('beforeend', `<a class="fx-stat-link" href="${escapeHtml(figure.href)}" title="${linkLabel(figure)}" aria-label="${escapeHtml(label)}">${LINK_ICON}</a>`);
      }
    });
  }

  function fillCodes() {
    document.querySelectorAll('[data-codes]').forEach(node => {
      node.innerHTML = chips((figureOf(node.dataset.codes).members || []).map(p => p.shortcode)) || 'none';
    });
  }

  function fillDate(updated) {
    const time = el('findingsUpdated');
    time.dateTime = updated;
    time.textContent = new Date(`${updated}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  function renderCharts(data) {
    const charts = {
      composition: () => renderComposition(data),
      ladder: () => renderLadder(),
      formats: () => renderFormats(),
      patterns: () => renderPatterns(data),
      silos: () => renderSilos(),
      criteria: () => renderCriteria(),
      regions: () => renderRegions(data),
      corpora: () => renderCorpora(data),
    };
    document.querySelectorAll('[data-figure]').forEach(figure => {
      const chart = charts[figure.dataset.figure];
      if (chart) figure.querySelector('.findings-figure-body').innerHTML = chart();
    });
  }

  async function init() {
    initNavigation();
    try {
      const data = await loadJSON('parliaments.json');
      setReportRegions(data.regions);
      parliaments = data.parliaments;
      figureCache = {};
      parliamentsByCode = Object.fromEntries(data.parliaments.map(p => [p.shortcode, p]));
      fillFigures();
      fillStats();
      fillCodes();
      fillDate(data.updated);
      renderCharts(data);
    } catch (error) {
      console.error('Failed to load the data:', error);
      el('findingsDate').hidden = true;
      el('findingsError').hidden = false;
    }
    // The charts change the height of the page: go to the linked place again and find the current section
    showHashTarget();
    track();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
