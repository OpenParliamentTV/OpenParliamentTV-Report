/* ================================================================
   The figures of the Findings pages — figures.js
   A figure is a number that counts parliaments: how many of a group give a certain answer. It is named by a key (video.yes, record.data) that stands for a set of filters of the Report (filters.js), so that the count and the list the Report shows under these filters are the same by definition; the few figures the Report has no filter for (COUNTED) are counted here.
   Two readers use this file, which is why it touches no page: findings.js, which fills the figures into the text and the charts of a Findings page, and the build (scripts/build_report.py runs it in Node.js through scripts/figure_values.js), which writes the values into the pages it builds, so that they read correctly without scripts.
   FINDINGS_FIGURES.create({ parliaments, group, groups, root, warn }) gives figureOf(name, group): { v: its value, of: what it is a share of, list: the parliaments it counts, members: the parliaments its filters give, href: the Report with these parliaments }. A group is national, all, regional, a world region (its national parliaments) or a group a page defines itself (groups). FINDINGS_FIGURES.format(figure, form, { locale, of }) writes a figure as text: its count, "34 of 35" (of), a share (pct) or one decimal (dec).
   ================================================================ */

const FINDINGS_FIGURES = (() => {
  // The name of a figure stands for its filters, written as in the address of the Report
  const FIGURES = {
    n: '',
    'type.Regional': 'type=Regional',
    // Video
    'video.yes': 'host=youtube,external,own',
    'video.no': 'host=none',
    'video.youtube': 'host=youtube',
    'video.external': 'host=external',
    'video.own': 'host=own',
    'speech.clip': 'speech=clip',
    'speech.times': 'speech=pages,data',
    'speech.times.data': 'speech=data',
    'speech.times.pages': 'speech=pages',
    'speech.addressable': 'speech=pages,data,clip',
    'speech.none': 'speech=none',            // recordings without speech times
    'speech.neither': 'speech=novideo,none', // the same, with the parliaments without video
    // The proceedings and their speakers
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
    'text.any': 'text=records,parsed',
    'speaker.name': 'name=data',
    'speaker.id': 'ids=own,wikidata',
    'speaker.wikidata': 'ids=wikidata',
    // Joining the two, and the interfaces
    'join.linked': 'join=linked',
    'join.matchable': 'join=matchable',
    'join.none': 'join=none',
    // The parliaments without a connection per speech, by the sides on which they publish speeches: the text only, the video only, neither, both
    'unjoined.text': 'join=none&text=records,parsed&speech=novideo,none',
    'unjoined.video': 'join=none&text=none&speech=pages,data,clip',
    'unjoined.neither': 'join=none&text=none&speech=novideo,none',
    'unjoined.both': 'join=none&text=records,parsed&speech=pages,data,clip',
    'api.any': 'docs=partly,both,all',
    'api.video': 'docs=both,all',
    'api.both': 'docs=both',
    // The rest
    'band.high': 'min=20',
    multilingual: 'languages=limited,several',
  };
  // The points of a criterion as filters, for crit.B1.full, crit.B1.partial and crit.B1.zero: full points, part of them, none. A criterion or a part that no filter expresses has no entry and so no link
  const CRITERION_QUERIES = {
    A1: { full: 'host=youtube,external,own', zero: 'host=none' },
    A2: { full: 'speech=clip', partial: 'speech=pages,data', zero: 'speech=novideo,none' },
    A4: { full: 'source=file', zero: 'source=none,stream' },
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
  const alignsRecord = corpus => corpus.alignment !== 'text' && corpus.alignment !== 'sample';
  const COUNTED = {
    'agenda.video': agendaVideo('yes'),
    'agenda.times': agendaVideo('extractable'),
    'agenda.none': agendaVideo('no'),
    'status.operational': p => p.optv_status === 'Operational',
    'status.development': p => p.optv_status === 'In development',
    'corpus.any': p => (p.corpora || []).length > 0,
    // A corpus that aligns the proceedings; a speech-recognition dataset of selected segments (alignment 'sample') does not count, as in the profiles' field Existing Aligned Corpus
    'corpus.aligned': p => (p.corpora || []).some(alignsRecord),
    'corpus.sample': p => !(p.corpora || []).some(alignsRecord) && (p.corpora || []).some(corpus => corpus.alignment === 'sample'),
  };
  // A figure that is a share of another figure instead of its whole group
  const WHOLES = { 'video.youtube': 'video.yes', 'video.external': 'video.yes', 'video.own': 'video.yes' };
  // The groups a figure can be about. The default is the national parliaments; any other name is a world region, which means its national parliaments. The Report shows the parliaments of one type at a time, so a figure about those of all types (all) is counted here and has no link to it
  const GROUPS = { national: 'type=National', all: '', regional: 'type=Regional' };

  // The figures of one set of parliaments. group is the group a figure is about where none is named; groups are the groups a page defines itself: { name: { query, only } }, filters of the Report written as in its address and a test that narrows them, since the Report has no filter for a country. A figure of such a group has no link to the Report. root is the path to the site's root, for the links; warn writes to the console what cannot be counted
  function create({ parliaments, group: defaultGroup = 'national', groups = {}, root = '', warn = false }) {
    groups = groups || {};
    const cache = {};
    const groupQuery = group => GROUPS[group] ?? groups[group]?.query ?? `type=National&region=${encodeURIComponent(group)}`;
    const stateOf = (...queries) => parseReportQuery(`?${queries.filter(Boolean).join('&')}`);
    // The state of a group with the filters of a figure; the group of all types is a state without a type, unless the figure names one
    const stateIn = (group, ...queries) => {
      const state = stateOf(groupQuery(group), ...queries);
      if (group === 'all' && !queries.some(query => /(^|&)type=/.test(query || ''))) state.type = '';
      return state;
    };
    // The parliaments that pass a set of filters; in a group of the page (groups), those of them that are of the group
    const membersOf = (state, group) => {
      const only = groups[group]?.only;
      return parliaments.filter(p => matchesReportFilters(p, state) && (!only || only(p)));
    };

    // A figure: { v: its value, of: what it is a share of, list: the parliaments it counts, members: the parliaments its filters give, href: the Report page with these parliaments }; a figure of COUNTED has no members and no href
    function figureOf(name, group = defaultGroup) {
      const id = `${group}/${name}`;
      if (cache[id]) return cache[id];
      const whole = membersOf(stateIn(group), group);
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
          ? { v: twins.length, of: whole.length, counted: twins.length, list: twins, state: stateIn(group, answers) }
          : { v: twins[0]?.feasibility.total ?? 0 };
      } else if (/^crit\.[A-D]\d\.(full|partial|zero)$/.test(name)) {
        const [, id, part] = name.split('.');
        const max = CRITERIA_INFO[id].max;
        const reached = p => {
          const value = p.feasibility.criteria[id];
          return part === 'full' ? value === max : part === 'zero' ? value === 0 : value > 0 && value < max;
        };
        figure = { v: whole.filter(reached).length, of: whole.length, list: whole.filter(reached) };
        figure.counted = figure.v;
        const query = CRITERION_QUERIES[id]?.[part];
        if (query) figure.state = stateIn(group, query);
      } else if (COUNTED[name]) {
        figure = { v: whole.filter(COUNTED[name]).length, of: whole.length, list: whole.filter(COUNTED[name]) };
      } else if (name in FIGURES) {
        const state = stateIn(group, FIGURES[name]);
        figure = { v: membersOf(state, group).length, of: whole.length, state };
      } else {
        if (warn) console.warn(`findings: no figure "${name}"`);
        figure = { v: 0, of: whole.length };
      }
      if (figure.state) {
        figure.members = membersOf(figure.state, group);
        // A count that does not come from the filters is linked only if the filters give the same parliaments
        if (figure.counted !== undefined && figure.members.length !== figure.counted) {
          if (warn) console.warn(`findings: the filters of "${name}" (${group}) give ${figure.members.length} parliaments, the count is ${figure.counted}`);
          delete figure.members;
        } else if (figure.state.type && !groups[group]) {
          figure.href = `${root}report/${reportQuery({ ...figure.state, view: 'table' })}`;
        }
      }
      figure.list ??= figure.members;
      if (WHOLES[name]) figure.of = figureOf(WHOLES[name], group).v;
      return (cache[id] = figure);
    }

    return { figureOf };
  }

  // A share in whole per cent; a share that is not nothing does not round down to nothing
  function percent(value, of) {
    if (!of) return '0 %';
    const share = value / of * 100;
    return `${value > 0 && share < 0.5 ? '<1' : Math.round(share)} %`;
  }

  // A figure as text, in one of the forms a page can ask for: its count, "34 of 35" (of), its share (pct), one decimal (dec)
  function format(figure, form, { locale = 'en-GB', of = 'of' } = {}) {
    const number = value => value.toLocaleString(locale);
    if (form === 'dec') return figure.v.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (form === 'of') return `${number(figure.v)} ${of} ${number(figure.of)}`;
    if (form === 'pct') return percent(figure.v, figure.of);
    return number(figure.v);
  }

  return { FIGURES, COUNTED, WHOLES, alignsRecord, create, format, percent };
})();
