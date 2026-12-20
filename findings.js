/* ================================================================
   Findings page and Background page — findings.js
   Each of the two pages is one long text, written in findings/national-parliaments/index.html (the first sub page of the Findings) and background/index.html. This script adds four things to it; the Background page has the first three (of the charts only the list of corpora) and no parliament to mark:
   1. The contents list, built from the sections: a sidebar on wide screens, a bar under the header on narrow ones that names the current section and opens the list. The current section is found from the scroll position. At the end of each section's heading, a link that copies the address of the section.
   2. The figures in the text. An element with data-fig="KEY" gets the current count for that key from db/parliaments.json (built by scripts/build_report.py). The page is about the national parliaments only: the regional parliaments and the European Parliament, which the report has profiles of, are hand-picked, so no figure counts them and no chart shows them (the Method section, which leads the page, says so). The one exception is the list of corpora, which stands on the Background page and names every parliament with a profile that a corpus covers, also the regional ones and the European Parliament. data-in names another group (a world region, which again means its national parliaments; all; regional) and data-fmt chooses the form (n: the count, of: "165 of 195", pct: a share, dec: one decimal). A key stands for a set of filters of the Report page (FIGURES below, filters.js), so the count and the Report's list are the same by definition; the few figures the Report has no filter for (COUNTED: video per agenda item, OPTV status, corpora) are counted here and are no links. A number that counts parliaments is itself the link that opens the Report with these filters, in the text and in the charts, and a stat tile is such a link as a whole; means and other values that are not counts stay plain. An element with data-codes="KEY" gets the parliaments behind a count as codes that link to their profiles. The values written in the page are those of the day the text was written and stay when the data cannot be loaded.
   3. The graphics. An element with data-stat="KEY" gets a picture of its share next to its text: a row of squares when the whole is small (up to 60), a ring when it is larger. The charts (data-figure) are drawn as plain elements, and one mark is one parliament wherever the chart allows it: a country of a hexagon map (maps of hexagons on which every national parliament has at least one and a larger country as many as its shape covers; they come with the data, scripts/hexgrid*.txt: the world is a fine map of many small hexagons; buttons zoom it to a world region, which has a map of its own with larger hexagons that carry the country codes, and on a touch screen a tap on the world does the same), a dot of the score histogram, a country code. Such a mark is a link to the profile and has a tooltip. Counts of several parliaments are bars in parts with their counts on them (meter); a count the Report can show is the link. Counts that are parts of each other (the steps to documented interfaces) are a funnel: bars on one scale, with a filled shape that narrows from the end of one to the end of the next.
   4. The marked parliament. The reader can pick one parliament (?mark=DE in the address): its marks are outlined in every chart, and a pointer stands under the part of a bar that counts it.
   Colours: violet for video, magenta for the proceedings, petrol for what joins the two, slate for the rest (--fx-* in style.css). A fill is solid for what is there, striped for what is there in part or with extra work, and a neutral track for what is missing. The colours were chosen away from the score colours, which appear here only where a score is shown (the line under the score histogram, the score in the tooltip).
   ================================================================ */

(() => {
  const { loadJSON, escapeHtml, root, fold, parliamentPicker } = OPTV;

  const NARROW_LAYOUT = window.matchMedia('(max-width: 1023px)'); // keep in sync with style.css
  const PHONE_LAYOUT = window.matchMedia('(max-width: 767px)');   // keep in sync with style.css
  const PUBLISHED = location.hostname === 'research.openparliament.tv';

  const el = id => document.getElementById(id);
  // The elements that match selector within any of roots (the page, or some of its figures)
  const within = (roots, selector) => roots.flatMap(root => [...root.querySelectorAll(selector)]);

  // A page of findings about another group of parliaments, in another language (a sub page on a group of regional parliaments, with a script of its own loaded before this one), describes itself in window.FINDINGS_PAGE before this script runs. All of it is optional, and without it the page is one about the national parliaments, in English:
  //   group    the group its figures are about where none is named (data-in), and groups: { name: { query, only } } what such a group is: filters of the Report, written as in its address, and a test that narrows them, since the Report has no filter for a country. A figure of such a group has no link to the Report
  //   locale   for numbers and dates, and text: the words this script itself writes (TEXT)
  //   name(p)  what a parliament is called in labels; tip(p, value) the tooltip of its marks
  //   named(text, figure)   a number in the text that counts parliaments, where the Report has no link for it: the page names them
  //   share(figure, hue, whole)   the picture of a share in a stat tile, whole being the parliaments it is a share of; codes(list) the parliaments of a figure as a list in the text; listed(list) the same in words, for the title of a part of a bar
  //   charts(kit, data)     its own charts by name (data-figure), drawn with the parts of this script that kit hands over
  const PAGE = window.FINDINGS_PAGE || {};
  const GROUP = PAGE.group || 'national';
  const LOCALE = PAGE.locale || 'en-GB';
  const TEXT = {
    of: 'of',
    none: 'none',
    copy: 'Copy link to this section',
    copySection: name => `Copy link to the section ${name}`,
    copied: 'Link copied',
    noChart: 'This chart is drawn from the report\'s data, which could not be loaded.',
    ...PAGE.text,
  };
  const number = value => value.toLocaleString(LOCALE);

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

  // A link at the end of each section's heading copies the address of the section: the page's published address (its canonical link) with the section's id, without the marked parliament. As a plain link it can also be copied from the browser's menu
  function addSectionLinks() {
    const page = document.querySelector('link[rel="canonical"]')?.href || location.href.split(/[?#]/)[0];
    sections.forEach(section => {
      const heading = section.querySelector(':scope > h2');
      if (!heading) return;
      const name = heading.lastElementChild.textContent.trim();
      const link = document.createElement('a');
      link.className = 'findings-copy-link';
      link.href = `#${section.id}`;
      link.title = TEXT.copy;
      link.setAttribute('aria-label', TEXT.copySection(name));
      link.innerHTML = '<span class="icon-link" aria-hidden="true"></span><span class="findings-copy-done" role="status"></span>';
      heading.append(link);
      const icon = link.firstElementChild;
      const done = link.lastElementChild;
      let timer;
      link.addEventListener('click', async event => {
        event.preventDefault();
        try {
          await navigator.clipboard.writeText(`${page}#${section.id}`);
        } catch {
          // No clipboard access (file:// or denied): the address bar shows the section's address to copy from there
          history.replaceState(history.state, '', `#${section.id}`);
          return;
        }
        icon.className = 'icon-ok';
        done.textContent = TEXT.copied;
        link.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(() => {
          icon.className = 'icon-link';
          done.textContent = '';
          link.classList.remove('copied');
        }, 1500);
      });
    });
  }

  function initNavigation() {
    // Phones: the technical parts start folded. They are not folded again when the window changes, so nothing closes under the reader
    if (PHONE_LAYOUT.matches) {
      document.querySelectorAll('.findings-detail').forEach(detail => { detail.open = false; });
    }
    buildToc();
    addSectionLinks();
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

  const MAX_SCORE = 23;
  // A whole of up to this many is drawn as squares, a larger one as a ring
  const SQUARES_MAX = 60;

  const isNational = p => p.type === 'National';

  let parliaments = [];
  let figureCache = {};
  // The parliament the reader follows through the charts (its shortcode, from ?mark= in the address), or ''
  let marked = '';
  // The hexagon maps as the data brings them (scripts/hexgrid-*.txt): the fine map of the world and the map of each world region, each with its columns and rows, the hexagons of its national parliaments and those of land without one
  let hexmap = null;

  const groupQuery = group => GROUPS[group] ?? PAGE.groups?.[group]?.query ?? `type=National&region=${encodeURIComponent(group)}`;
  const stateOf = (...queries) => parseReportQuery(`?${queries.filter(Boolean).join('&')}`);
  // The state of a group with the filters of a figure; the group of all types is a state without a type, unless the figure names one
  const stateIn = (group, ...queries) => {
    const state = stateOf(groupQuery(group), ...queries);
    if (group === 'all' && !queries.some(query => /(^|&)type=/.test(query || ''))) state.type = '';
    return state;
  };
  // The parliaments that pass a set of filters; in a group of the page (PAGE.groups), those of them that are of the group
  const membersOf = (state, group) => {
    const only = PAGE.groups?.[group]?.only;
    return parliaments.filter(p => matchesReportFilters(p, state) && (!only || only(p)));
  };

  // A figure: { v: its value, of: what it is a share of, list: the parliaments it counts, members: the parliaments its filters give, href: the Report page with these parliaments }; a figure of COUNTED has no members and no href
  function figureOf(name, group = GROUP) {
    const id = `${group}/${name}`;
    if (figureCache[id]) return figureCache[id];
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
      if (!PUBLISHED) console.warn(`findings: no figure "${name}"`);
      figure = { v: 0, of: whole.length };
    }
    if (figure.state) {
      figure.members = membersOf(figure.state, group);
      // A count that does not come from the filters is linked only if the filters give the same parliaments
      if (figure.counted !== undefined && figure.members.length !== figure.counted) {
        if (!PUBLISHED) console.warn(`findings: the filters of "${name}" (${group}) give ${figure.members.length} parliaments, the count is ${figure.counted}`);
        delete figure.members;
      } else if (figure.state.type && !PAGE.groups?.[group]) {
        figure.href = `${root}report/${reportQuery({ ...figure.state, view: 'table' })}`;
      }
    }
    figure.list ??= figure.members;
    if (WHOLES[name]) figure.of = figureOf(WHOLES[name], group).v;
    return (figureCache[id] = figure);
  }

  // A number that counts parliaments is a link: it opens the Report page, filtered to the parliaments it counts
  const LINK_ICON = '<span class="icon-collapse-all" aria-hidden="true"></span>';

  function linkLabel(figure) {
    const shown = figure.members.length;
    return shown === 1 ? 'Show this parliament in the Integration Feasibility Report' : `Show these ${number(shown)} parliaments in the Integration Feasibility Report`;
  }

  // text as a link to the Report if the figure has one; if not, as the page names its parliaments (PAGE.named), or as it is
  function linked(text, figure) {
    if (!figure.href) return PAGE.named && figure.list ? PAGE.named(text, figure) : text;
    const label = linkLabel(figure);
    return `<a class="fig-link" href="${escapeHtml(figure.href)}" title="${label}" aria-label="${escapeHtml(`${text}: ${label}`)}">${text}${LINK_ICON}</a>`;
  }

  // The count of a figure in a chart: bold, and a link where the Report can show its parliaments
  const count = (name, group) => {
    const figure = figureOf(name, group);
    return figure.href ? linked(number(figure.v), figure) : `<b>${number(figure.v)}</b>`;
  };

  function formatFigure(figure, format) {
    if (format === 'dec') return figure.v.toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (format === 'of') return `${number(figure.v)} ${TEXT.of} ${number(figure.of)}`;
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

  // What every mark of one parliament carries (a code, a square of the map, a dot): the link to its profile, the parliament it stands for (data-p), which the tooltip and the mark read, and what the chart says about it (data-tip). tab: false keeps a mark out of the order of the Tab key, for marks that repeat what another chart or a list offers
  const markAttrs = (p, tip = '', tab = true) => `href="${root}report/${encodeURIComponent(p.shortcode)}/"${tab ? '' : ' tabindex="-1"'} data-p="${escapeHtml(p.shortcode)}"${tip ? ` data-tip="${escapeHtml(tip)}"` : ''} aria-label="${escapeHtml(`${PAGE.name ? PAGE.name(p) : isNational(p) ? p.country : p.parliament}${tip ? `: ${tip}` : ''}`)}"`;

  // A parliament as a code that links to its profile
  function chip(code) {
    const p = parliamentsByCode[code];
    return `<a class="type-badge findings-chip" ${markAttrs(p)}>${escapeHtml(code)}</a>`;
  }

  // The codes in order, the national parliaments before the regional ones and the European Parliament, which only the list of corpora names
  const chips = codes => [...codes].sort((a, b) => isNational(parliamentsByCode[b]) - isNational(parliamentsByCode[a]) || a.localeCompare(b)).map(chip).join('');

  // A bar in parts with its counts on it. parts are { value, tone or fill (a class of its own), label, short, name, group, figure, count }: name is the figure whose count the part shows (or figure the figure itself, for a part that no name stands for), and where the Report can show its parliaments the part itself is the link; count: false leaves the count out. The counts sit in small plates, at the left in a solid part and at the right in the others, so that in a column of bars they line up at both ends. fitCounts() finds a place for a count that is wider than its part. Below the bar stand the counts as text, which shows only where a count had to be left out. A small pointer under a part says that the marked parliament is one of those it counts. flip draws the bar from right to left, for the left half of mirrored bars
  function meter(parts, hue, flip = false) {
    const shown = parts.filter(part => part.value);
    const fill = part => part.fill || `fx-tone-${part.tone}`;
    const text = part => `${number(part.value)} ${part.label}`;
    const brief = part => `${number(part.value)} ${part.short || part.label}`;
    const segments = shown.map(part => {
      const figure = part.figure || (part.name ? figureOf(part.name, part.group) : null);
      const plate = part.count === false ? '' : `<span class="fx-n">${number(part.value)}${figure?.href ? LINK_ICON : ''}</span>`;
      const holds = marked && figure?.list?.some(p => p.shortcode === marked);
      const attrs = `class="fx-seg ${fill(part)}${holds ? ' fx-holds-mark' : ''}" style="flex-grow:${part.value}"`;
      return figure?.href
        ? `<a ${attrs} href="${escapeHtml(figure.href)}" title="${escapeHtml(`${text(part)}: ${linkLabel(figure)}`)}" aria-label="${escapeHtml(`${text(part)}: ${linkLabel(figure)}`)}">${plate}</a>`
        : `<span ${attrs} title="${escapeHtml(`${text(part)}${PAGE.listed && figure?.list?.length ? `: ${PAGE.listed(figure.list)}` : ''}`)}">${plate}</span>`;
    }).join('');
    const one = shown.filter(part => part.count !== false).length === 1;
    return `<div class="fx-meter-box fx-hue-${hue}${flip ? ' fx-flip' : ''}${one ? ' fx-meter-one' : ''}">
      <div class="fx-meter" role="group" aria-label="${escapeHtml(shown.map(text).join(', '))}">${segments}</div>
      <p class="fx-meter-cap">${shown.filter(part => part.count !== false).map(part => `<span><span class="fx-key ${fill(part)}" aria-hidden="true"></span>${escapeHtml(brief(part))}</span>`).join('')}</p>
    </div>`;
  }

  // The counts on the bars, by the room they have: a count stays in its part if it fits, without its link icon if that is what it takes (fx-n-slim); if not it moves into the free room after its part (fx-n-out), which is the start of the next part and any parts without a count before it; if there is none it is left out (fx-n-off), and the bar shows its counts as text below
  function fitCounts(roots = [document]) {
    within(roots, '.fx-meter').forEach(bar => {
      const parts = [...bar.children];
      parts.forEach(part => part.classList.remove('fx-n-slim', 'fx-n-out', 'fx-n-off'));
      const sizes = parts.map(part => {
        const plate = part.querySelector('.fx-n');
        if (!plate) return { width: part.clientWidth, full: 0, slim: 0 };
        const icon = plate.querySelector('[class^="icon-"]');
        const full = plate.offsetWidth + 6;
        return { width: part.clientWidth, full, slim: full - (icon ? icon.offsetWidth + 4 : 0) };
      });
      // What a part needs for its own count, if the count fits in it
      const own = size => (size.width >= size.full ? size.full : size.width >= size.slim ? size.slim : null);
      let left = false;
      parts.forEach((part, i) => {
        const size = sizes[i];
        if (!size.full || size.width >= size.full) return;
        if (size.width >= size.slim) return part.classList.add('fx-n-slim');
        // The free room after the part: the parts that show no count, and what the first one with a count leaves of its width
        let room = -2;
        for (let j = i + 1; j < sizes.length; j++) {
          const needs = own(sizes[j]);
          if (needs === null) { if (j === i + 1) room = 0; break; }
          room += sizes[j].width - needs + (j > i + 1 ? 2 : 0);
          if (sizes[j].full) break;
        }
        if (room >= size.slim) {
          part.classList.add('fx-n-out');
          if (room < size.full) part.classList.add('fx-n-slim');
        } else {
          part.classList.add('fx-n-off');
          left = true;
        }
      });
      bar.parentElement.classList.toggle('fx-meter-short', left);
    });
  }

  const key = (hue, tone) => `<span class="fx-key fx-hue-${hue} fx-tone-${tone}" aria-hidden="true"></span>`;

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

  // The topics of the criteria, in the order of the Report's tabs: the category in criteria.js, the colour, and the name on this page
  const CRITERION_GROUPS = [
    ['Video Access', 'video', 'Video'],
    ['Text / Proceedings', 'record', 'Proceedings'],
    ['Integration', 'link', 'Joining the two'],
    ['Ecosystem & Operations', 'slate', 'Tools and operation'],
  ];

  // The hexagon maps: maps of hexagons on which every national parliament has at least one, and a larger country as many as its shape covers. There are two kinds, both in the data (scripts/hexgrid-*.txt): the fine map of the world, with many small hexagons and no room for codes, and the map of each world region, which a map of the world can be zoomed to: it is drawn in cells a third as wide as a hexagon that has room for a code, so that a country shows its shape, and a small country is one such hexagon. The cells come with the data: rows of hexagons with a corner at the top, every second row half a cell to the right. The cells of a country are drawn as one shape, which is a link to the profile; markOf gives its fill (a class) and what the tooltip says. The country code stands in the middle of each country, where the map is large enough to read it (fitMaps). A map of the world has buttons that zoom it to a world region, which has a map of its own. hue names the colour of striped fills, and tab says which countries the Tab key reaches (all, unless the map repeats another)
  // The geometry of the hexagons, the move between two states of a map and the fitting of the country codes are in hexmap.js, which the Report page shares
  const { HEX, middle: hexMiddle, outline: hexOutline, shape: hexShape, heart: hexHeart, bounds: hexBounds, viewBox, fit: fitMaps } = HEXMAP;

  // The world region each zoomable map shows, by the name of the map (zoom); none is the world. A region has a map of its own (hexmap.regions, scripts/hexgrid-{region}.txt), computed for that part of the world alone and in smaller cells, so the region shows the shapes of its countries
  const zoomed = {};
  // On a touch screen and on a phone a hexagon of a region's map keeps a least size (hexmap.js, style.css), so the map is wider than its box and moves sideways in it. Where each map stands, by its name: the place in the middle of its box, in the units of the drawing; none until the map is placed. And the country that a tap on the world went to, which the map of its region shows first
  const panned = {};
  const zoomFocus = {};

  // The buttons that zoom the maps of one name: the world and each world region that has a map
  const zoomBar = zoom => `<div class="fx-zoom" role="group" aria-label="Zoom the map to a world region" data-zoom="${escapeHtml(zoom)}">${['', ...pageData.regions.filter(region => hexmap.regions?.[region])]
    .map(region => `<button class="fx-zoom-button" type="button" data-zoom-region="${escapeHtml(region)}" aria-pressed="${(zoomed[zoom] ?? '') === region}">${escapeHtml(region || 'World')}</button>`).join('')}</div>`;

  // zoom names a map of the world that the buttons of that name can zoom to a world region (several maps can share a name and its buttons); bar: false leaves the buttons to the caller (zoomBar)
  function hexMap(markOf, { label = '', hue = 'slate', tab = () => true, zoom = '', bar = true } = {}) {
    if (!hexmap) return '<p class="findings-fallback">The map cannot be drawn from this data.</p>';
    // The map that is drawn: the fine map of the world (hexmap.world: many small hexagons, no room for codes), or the map of the world region it is zoomed to; each has its own hexagons for its parliaments
    const region = zoom ? zoomed[zoom] || '' : '';
    const grid = region ? hexmap.regions?.[region] : hexmap.world;
    const hexesOf = p => grid?.hexes[p.shortcode] || [];
    const landCells = grid?.land || [];
    const step = HEXMAP.cell(grid);
    const national = HEXMAP.plainLast(parliaments.filter(p => isNational(p) && hexesOf(p).length), hexesOf, step);
    if (!national.length) return '<p class="findings-fallback">The map cannot be drawn from this data.</p>';
    // What the drawing shows: every cell of the map without the empty columns and rows at its edges, with a little room around them
    const view = hexBounds([...national.flatMap(hexesOf), ...landCells], HEX * (region ? 0.6 : 1.4), step);
    // The maps of the regions are drawn with hexagons of one size, at which the widest region fills the width (HEXMAP.share), so a narrow region is narrower than the full width; on a narrow screen it takes the full width (style.css), and on a touch screen or a phone it is at least as wide as hexagons of the least size take (--least)
    const fit = region ? HEXMAP.share(hexmap.regions, region) : 1;
    const least = region ? `;--least:${HEXMAP.least(view).toFixed(0)}px` : '';
    const striped = fill => /fx-tone-mid|fx-step-3/.test(fill);
    const land = landCells.length ? `<path class="fx-geo-land" d="${hexOutline(landCells, step)}"></path>` : '';
    const shapes = national.map(p => {
      const { fill, tip } = markOf(p);
      const hexes = hexesOf(p);
      // The code stands on the heart of the country (hexmap.js); on stripes it has a rim in the colour of the page
      const [x, y] = hexMiddle(hexHeart(hexes), step);
      const text = `<text class="fx-hex-code${striped(fill) ? ' fx-hex-code-rim' : ''}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.36em">${escapeHtml(p.shortcode)}</text>`;
      return `<a class="${fill}" ${markAttrs(p, tip, tab(p))}><path class="fx-geo-shape ${fill}"${striped(fill) ? ` style="fill:url(#fx-stripes-${hue})"` : ''} d="${hexShape(hexes, step)}"></path>${text}</a>`;
    }).join('');
    return `${zoom && bar ? zoomBar(zoom) : ''}<div class="fx-geo fx-hex${grid && !region ? ' fx-hex-fine' : ''} fx-hue-${hue}" role="group" aria-label="${escapeHtml(region ? `${label}: ${region}` : label)}"><svg viewBox="${viewBox(view)}" style="--fit:${(fit * 100).toFixed(1)}%${least}"${zoom ? ` data-zoom="${escapeHtml(zoom)}" data-shows="${escapeHtml(region)}"` : ''} focusable="false">${land}${shapes}</svg></div>`;
  }

  // Where the maps of the regions stand in their boxes, for those that are wider than their boxes: where the reader moved them to, which holds when the charts are drawn again; and a map that has just come to its region stands at the country that was tapped on the world, or else at the marked parliament's, or else in the middle
  function placeMaps() {
    document.querySelectorAll('svg[data-zoom]:not([data-shows=""]):not(.fx-hex-ghost)').forEach(svg => {
      if (!svg.clientWidth) return;
      const zoom = svg.dataset.zoom;
      if (panned[zoom] === undefined) {
        const grid = hexmap.regions?.[svg.dataset.shows];
        const hexes = grid?.hexes || {};
        const country = [zoomFocus[zoom], marked].find(code => hexes[code]);
        const view = svg.viewBox.baseVal;
        panned[zoom] = country ? HEXMAP.across(hexes[country], HEXMAP.cell(grid)) : view.x + view.width / 2;
      }
      HEXMAP.centre(svg, panned[zoom]);
    });
  }

  // A map that is moved in its box (hexmap.js): its place is kept, also for the return to the page; the other maps of its name go with it (the two maps of the reach are read together); and the tooltip leaves the mark it was on
  function initPan() {
    HEXMAP.pan(el('findingsBody'), box => {
      const svg = box.querySelector(':scope > svg[data-zoom]:not([data-shows=""]):not(.fx-hex-ghost)');
      if (!svg || panned[svg.dataset.zoom] === undefined) return;
      const at = HEXMAP.centreOf(svg);
      panned[svg.dataset.zoom] = at;
      document.querySelectorAll(`svg[data-zoom="${CSS.escape(svg.dataset.zoom)}"]:not(.fx-hex-ghost)`).forEach(other => {
        if (other !== svg && other.dataset.shows === svg.dataset.shows && Math.abs(HEXMAP.centreOf(other) - at) > 1) HEXMAP.centre(other, at);
      });
      hideTip();
      keepSoon();
    });
  }

  // A zoom button shows its world region, or the world, on every map of its name. Between the world and a region the countries move into their new shapes; from one region to another the view slides the way the new region lies on the world, so that the reader sees where it lies
  function initZoom() {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const bars = zoom => [...document.querySelectorAll(`.fx-zoom[data-zoom="${CSS.escape(zoom)}"]`)];
    const maps = zoom => [...document.querySelectorAll(`svg[data-zoom="${CSS.escape(zoom)}"]:not(.fx-hex-ghost)`)];

    // The figures with the maps of this name are drawn again with them on the given region, the buttons keep their place in the window and the focus, and the maps move from the old state to the new one (HEXMAP.move, HEXMAP.slide). focus is the country that the map of the region shows first, where it is wider than its box
    function show(zoom, region, focus = '') {
      const from = zoomed[zoom] || '';
      // What the maps show now: where and how large each country is drawn
      const old = still.matches ? [] : maps(zoom).map(HEXMAP.snapshot);
      const figures = [...new Set([...bars(zoom), ...maps(zoom)].map(node => node.closest('[data-figure]')).filter(Boolean))];
      const before = bars(zoom)[0]?.getBoundingClientRect().top;
      const focused = document.activeElement?.closest?.('.fx-zoom')?.dataset.zoom === zoom;
      zoomed[zoom] = region;
      zoomFocus[zoom] = focus;
      delete panned[zoom];
      redraw(figures.length ? figures : undefined);
      const bar = bars(zoom)[0];
      if (bar && before !== undefined) window.scrollBy(0, bar.getBoundingClientRect().top - before);
      if (focused) [...bar.children].find(button => button.dataset.zoomRegion === region)?.focus({ preventScroll: true });
      const way = from && region ? HEXMAP.heading(hexmap.world?.hexes || {}, code => parliamentsByCode[code]?.region, from, region) : null;
      maps(zoom).forEach((svg, i) => {
        if (!old[i]) return;
        if (way) HEXMAP.slide(svg, old[i], way, 420);
        else HEXMAP.move(svg, old[i], 600);
      });
    }

    // On a phone or another touch screen a hexagon of the world is too small to hit: a tap on the world goes to the world region of the country nearest to it, where the countries can be opened
    const coarse = window.matchMedia('(pointer: coarse)');
    function countryAt(svg, event) {
      // The place of the tap in the units of the drawing, and the hexagon of the fine map of the world nearest to it
      const box = svg.getBoundingClientRect();
      const view = svg.viewBox.baseVal;
      const x = view.x + (event.clientX - box.left) / box.width * view.width;
      const y = view.y + (event.clientY - box.top) / box.height * view.height;
      let best = '';
      let nearest = Infinity;
      for (const [code, cells] of Object.entries(hexmap.world?.hexes || {})) {
        for (const cell of cells) {
          const [cx, cy] = hexMiddle(cell);
          const distance = Math.hypot(cx - x, cy - y);
          if (distance < nearest) {
            nearest = distance;
            best = code;
          }
        }
      }
      return parliamentsByCode[best];
    }

    el('findingsBody').addEventListener('click', event => {
      const world = (coarse.matches || PHONE_LAYOUT.matches) ? event.target.closest('svg[data-zoom][data-shows=""]') : null;
      const button = event.target.closest('.fx-zoom-button');
      if (!button && !world) return;
      const zoom = button ? button.parentElement.dataset.zoom : world.dataset.zoom;
      const tapped = button ? null : countryAt(world, event);
      const region = button ? button.dataset.zoomRegion : tapped?.region || '';
      const focus = tapped?.shortcode || '';
      if (world) {
        if (!region) return;
        event.preventDefault();
      }
      if ((zoomed[zoom] ?? '') === region) return;
      show(zoom, region, focus);
    });
  }

  // The striped fills of the maps, as patterns that a country shape can be filled with: one for each colour
  function addStripes() {
    document.body.insertAdjacentHTML('beforeend', `<svg class="fx-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${['video', 'record', 'link', 'slate']
      .map(hue => `<pattern id="fx-stripes-${hue}" class="fx-hue-${hue}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="fx-stripe-ground" width="5" height="5"></rect><rect class="fx-stripe-line" width="2" height="5"></rect></pattern>`).join('')}</defs></svg>`);
  }

  // The outline of a country of a map, as lines of their own that are drawn above all countries: a line on the country's shape would lie under the neighbours drawn after it. Each outline is two lines, a wide one under a narrow one in another colour, so that it shows on every fill; the outline of the marked country blinks. Returns the group of the lines, or null for a mark that is no country of a map
  const OUTLINES = {
    over: ['fx-line-casing', 'fx-line-core'],
    mark: ['fx-mark-edge', 'fx-mark-core'],
  };

  function outlineCountry(mark, kind) {
    const shape = mark.closest('svg') && mark.querySelector('path');
    if (!shape) return null;
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', `fx-geo-outline fx-geo-outline-${kind}`);
    group.innerHTML = OUTLINES[kind].map(name => `<path class="${name}" d="${shape.getAttribute('d')}"></path>`).join('');
    mark.closest('svg').append(group);
    return group;
  }

  // ----- The charts -----

  // Video and proceedings at the level of the session, the agenda item and the speech, as mirrored bars: the levels in the middle, video to the left and the proceedings to the right, both on the scale of all parliaments, so that the bars narrow towards the speech
  function renderLadder() {
    const TONE = ['strong', 'mid', 'none'];
    const side = (hue, names, labels, flip) => {
      const parts = names.map((name, i) => ({ value: name ? figureOf(name).v : 0, tone: TONE[i], label: labels[i], name })).filter(part => part.value);
      return `<div class="fx-cell">${meter(parts, hue, flip)}
        <p class="fx-cap">${parts.filter(part => part.tone !== 'none').map(part => `<span>${key(hue, part.tone)}${escapeHtml(part.label)}</span>`).join('')}</p>
      </div>`;
    };
    const missing = '<div class="fx-cell fx-cell-empty"><p class="fx-cap">The profiles record no value for this level</p></div>';
    const levels = [
      ['Session',
        side('video', ['video.yes', '', 'video.no'], ['recordings of sessions', '', 'no current recordings'], true),
        side('record', ['record.data', 'record.read', 'record.none'], ['as data', 'in pages or documents', 'no current proceedings'])],
      ['Agenda item',
        side('video', ['agenda.video', 'agenda.times', 'agenda.none'], ['a video per item', 'a position in the recording', 'neither'], true),
        missing],
      ['Speech',
        side('video', ['speech.clip', 'speech.times', 'speech.neither'], ['a video per speech', 'a position in the recording', 'neither'], true),
        side('record', ['text.records', 'text.parsed', 'text.none'], ['one record per speech', 'inside pages or documents', 'no text per speech'])],
    ];
    const tone = (name, label) => `<span>${key('video', name)}${key('record', name)}${label}</span>`;
    return `<p class="fx-legend">${tone('strong', 'Directly available')}${tone('mid', 'Partly, or with extra work')}<span>${key('slate', 'none')}Not available</span></p>
      <div class="fx-mirror">
        <div class="fx-mirror-head fx-mirror-left"><span class="icon-videocam fx-ink-video" aria-hidden="true"></span> Video</div>
        <div class="fx-mirror-head"></div>
        <div class="fx-mirror-head"><span class="icon-doc-text fx-ink-record" aria-hidden="true"></span> Proceedings</div>
        ${levels.map(([level, video, text], i) => `<div class="fx-mirror-side fx-mirror-left" style="--level:${i}" data-side="Video">${video}</div><div class="fx-mirror-level" style="--level:${i}">${level}</div><div class="fx-mirror-side fx-mirror-right" style="--level:${i}" data-side="Proceedings">${text}</div>`).join('')}
      </div>`;
  }

  // The format of the proceedings: the levels of the criterion "Proceedings format", and the fill of each: solid for data, striped for what has to be parsed, the neutral track for no proceedings
  const FORMATS = [
    ['record.data', 'Data (XML, JSON, CSV, subtitle files)', 'strong'],
    ['record.pages', 'HTML pages or Word files', 'mid'],
    ['record.pdf', 'PDF only', 'mid'],
    ['record.none', 'No current proceedings', 'none'],
  ];

  function renderFormats() {
    const n = figureOf('n').v;
    return `<div class="fx-rows fx-meters fx-formats">${FORMATS.map(([name, label, tone]) => `<div class="fx-row">
        <p class="fx-label">${escapeHtml(label)}</p>
        ${meter([
          { value: figureOf(name).v, tone, label: 'national parliaments', name },
          { value: n - figureOf(name).v, fill: 'fx-tone-rest', label: 'others', count: false },
        ], 'record')}
      </div>`).join('')}</div>`;
  }

  // The ways a parliament's video can be addressed, from the least work to the most: four steps of one colour, and the track for no video
  const PATTERNS = [
    ['speech.clip', 'A video per speech', 'The video can be used as it is'],
    ['speech.times.data', 'Speech times in structured data', 'Speeches are addressed as time ranges in the recording of the session'],
    ['speech.times.pages', 'Speech times in web pages', 'The times have to be scraped from pages or documents'],
    ['speech.none', 'Recordings without speech times', 'The speeches have to be located in the recording first'],
    ['video.no', 'No current video', 'No recordings of debates from the last twelve months'],
  ];

  // The parliaments of a group as codes, in a column per world region
  const regionChips = (members, regions) => `<div class="fx-regions">${regions.map(region => {
    const codes = members.filter(p => p.region === region).map(p => p.shortcode);
    return `<div class="fx-region${codes.length ? '' : ' fx-region-empty'}">
          <h4>${escapeHtml(region)} <span class="fx-count">${number(codes.length)}</span></h4>
          <div class="fx-chips">${chips(codes)}</div>
        </div>`;
  }).join('')}</div>`;

  function renderPatterns(data) {
    const groups = PATTERNS.map(([name, title, note], i) => ({ name, title, note, fill: `fx-step-${i + 1}`, counted: figureOf(name).members }));
    const groupOf = new Map(groups.flatMap(group => group.counted.map(p => [p.shortcode, group])));
    const summary = meter(groups.map(group => ({ value: group.counted.length, fill: group.fill, label: group.title.toLowerCase(), name: group.name, count: false })), 'video');
    const legend = `<p class="fx-legend">${groups.map(group => `<span><span class="fx-key ${group.fill}" aria-hidden="true"></span>${count(group.name)} ${escapeHtml(group.title.toLowerCase())}</span>`).join('')}</p>`;
    const markOf = p => ({ fill: groupOf.get(p.shortcode)?.fill || 'fx-step-5', tip: groupOf.get(p.shortcode)?.title });
    const label = 'The national parliaments by how single speeches can be addressed in their video';
    const map = hexMap(markOf, { label, hue: 'video', zoom: 'patterns' });
    const lists = groups.map(group => `<section class="fx-pattern">
        <h3><span class="fx-key ${group.fill}" aria-hidden="true"></span>${escapeHtml(group.title)} <span class="fx-count">${count(group.name)}</span></h3>
        <p class="fx-note">${escapeHtml(group.note)}</p>
        ${regionChips(group.counted, data.regions)}
      </section>`).join('');
    return `${legend}${summary}${map}
      <details class="fx-list">
        <summary>The parliaments of each group as a list <span class="icon-down-open" aria-hidden="true"></span></summary>
        ${lists}
      </details>`;
  }

  // Where video and proceedings as data exist: two small maps side by side
  function renderReach() {
    const video = new Set(figureOf('video.yes').members);
    const data = new Set(figureOf('record.data').members);
    const read = new Set(figureOf('record.read').members);
    const panel = (hue, icon, title, text, map) => `<div class="fx-reach-map fx-hue-${hue}">
        <h3><span class="${icon} fx-ink-${hue}" aria-hidden="true"></span> ${title}</h3>
        ${map}
        <p class="fx-cap">${text}</p>
      </div>`;
    const item = (hue, tone, name, text) => `<span>${key(hue, tone)}${count(name)} ${text}</span>`;
    return `${zoomBar('reach')}<div class="fx-reach">
      ${panel('video', 'icon-videocam', 'Video', item('video', 'strong', 'video.yes', 'recordings of sessions') + item('video', 'none', 'video.no', 'no current recordings'),
        hexMap(p => (video.has(p) ? { fill: 'fx-tone-strong', tip: 'Recordings of sessions' } : { fill: 'fx-tone-none', tip: 'No current recordings' }), { label: 'National parliaments with recordings of their sessions', hue: 'video', tab: () => false, zoom: 'reach', bar: false }))}
      ${panel('record', 'icon-doc-text', 'Proceedings', item('record', 'strong', 'record.data', 'as data') + item('record', 'mid', 'record.read', 'in pages or documents') + item('record', 'none', 'record.none', 'no current proceedings'),
        hexMap(p => (data.has(p) ? { fill: 'fx-tone-strong', tip: 'Proceedings as data' } : read.has(p) ? { fill: 'fx-tone-mid', tip: 'Proceedings in pages or documents' } : { fill: 'fx-tone-none', tip: 'No current proceedings' }), { label: 'National parliaments by the form of their proceedings', hue: 'record', tab: () => false, zoom: 'reach', bar: false }))}
    </div>`;
  }

  // What connects text and video for each speech: the levels of the criterion "Text-video integration", solid for a link, striped for speeches that can be matched, the neutral track for no connection. A bar of the three groups, and below it each group with its count: the parliaments of the two groups with a connection as codes by world region, and for the group without one the sides on which its parliaments publish speeches at all
  const JOINS = [
    ['join.linked', 'Linked for each speech', 'strong', 'The published data links each speech in the proceedings to its video'],
    ['join.matchable', 'Can be matched', 'mid', 'Times, links per agenda item or one record per speech on both sides allow the speeches to be matched'],
    ['join.none', 'No connection per speech', 'none'],
  ];
  const UNJOINED = [
    ['unjoined.text', 'only in the text'],
    ['unjoined.video', 'only in the video'],
    ['unjoined.neither', 'in neither'],
    ['unjoined.both', 'in both'],
  ];

  function renderSilos(data) {
    const summary = meter(JOINS.map(([name, title, tone]) => ({ value: figureOf(name).v, tone, label: title.toLowerCase(), name, count: false })), 'link');
    const sides = UNJOINED.filter(([name]) => figureOf(name).v).map(([name, text], i) => `${count(name)} ${i ? '' : 'publish speeches '}${text}`);
    const missing = sides.length ? `<p class="fx-note">${sides.length > 1 ? `${sides.slice(0, -1).join(', ')} and ${sides.at(-1)}` : sides[0]}</p>` : '';
    return `${summary}${JOINS.map(([name, title, tone, note]) => `<section class="fx-pattern fx-join">
        <h3>${key('link', tone)}${escapeHtml(title)} <span class="fx-count">${count(name)}</span></h3>
        ${note ? `<p class="fx-note">${escapeHtml(note)}</p>${regionChips(figureOf(name).members, data.regions)}` : missing}
      </section>`).join('')}`;
  }

  // The 14 criteria by topic: per criterion one bar of the parliaments with full points, part of the points and none
  function renderCriteria() {
    const value = name => figureOf(name).v;
    const legend = `<p class="fx-legend fx-hue-slate"><span>${key('slate', 'strong')}Full points</span><span>${key('slate', 'mid')}Part of the points</span><span>${key('slate', 'none')}No points</span></p>`;
    return legend + CRITERION_GROUPS.map(([cat, hue, title]) => {
      const rows = CRITERIA_ORDER.filter(id => CRITERIA_INFO[id].cat === cat)
        .map(id => ({ id, info: CRITERIA_INFO[id], full: value(`crit.${id}.full`), partial: value(`crit.${id}.partial`), zero: value(`crit.${id}.zero`) }))
        .sort((a, b) => b.full - a.full || b.partial - a.partial);
      return `<section class="fx-crit-group">
        <h3><span class="${TAB_ICONS[cat]} fx-ink-${hue}" aria-hidden="true"></span> ${title}</h3>
        <div class="fx-rows fx-meters">${rows.map(row => `<div class="fx-row">
          <p class="fx-label"><b>${escapeHtml(row.info.name)}</b> <span class="fx-points">${row.info.max} ${row.info.max === 1 ? 'point' : 'points'}</span><span class="fx-sub">${escapeHtml(row.info.levels[row.info.max])}</span></p>
          ${meter([
            { value: row.full, tone: 'strong', label: 'with full points', short: 'full', name: `crit.${row.id}.full` },
            { value: row.partial, tone: 'mid', label: 'with part of the points', short: 'part', name: `crit.${row.id}.partial` },
            { value: row.zero, tone: 'none', label: 'without points', short: 'none', name: `crit.${row.id}.zero` },
          ], hue)}
        </div>`).join('')}</div>
      </section>`;
    }).join('');
  }

  // From video that exists to interfaces that are documented: five steps, each a part of the one before it. A step is [its figure, its label, the figure of the parliaments that drop out at it (if the Report has a filter for exactly these), what is said of them, for one and for several]. A funnel on one scale, that of all national parliaments: the bar of a row is the parliaments that reach the step (solid), those that drop out at it (the track) and those that dropped out before (fainter), and a filled shape between two bars narrows from the end of the one solid part to the end of the next
  const STEPS = [
    ['video.yes', 'Recordings of sessions are online', 'video.no', ['has no current recordings', 'have no current recordings']],
    ['crit.A3.full', 'A program can list and download the recordings', '', ['has recordings that a program cannot list', 'have recordings that a program cannot list']],
    ['api.any', 'An official API covers the video or the proceedings', '', ['has no official API', 'have no official API']],
    ['api.video', 'Documented official APIs cover the video and the proceedings', 'crit.C2.partial', ['has an official API for a part of the data only', 'have an official API for a part of the data only']],
    ['crit.C4.full', 'All data an import needs comes through documented interfaces', 'api.both', ['has a source path that is not documented', 'have a source path that is not documented']],
  ];

  function renderSteps() {
    const all = figureOf('n');
    const steps = STEPS.map(([name, label, restName, restText]) => ({ name, label, restName, restText, figure: figureOf(name) }));
    const nested = steps.every((step, i) => !i || step.figure.list.every(p => steps[i - 1].figure.list.includes(p)));
    // Steps that are no parts of each other cannot be drawn one out of the other: plain bars on the scale of all national parliaments
    if (!nested) {
      return `<div class="fx-rows fx-meters">${steps.map(step => `<div class="fx-row">
        <p class="fx-label">${escapeHtml(step.label)}</p>
        ${meter([
          { value: step.figure.v, tone: 'strong', label: 'national parliaments', name: step.name },
          { value: all.v - step.figure.v, fill: 'fx-tone-rest', label: 'others', count: false },
        ], 'link')}
      </div>`).join('')}</div>`;
    }
    const rows = steps.map((step, i) => {
      const whole = i ? steps[i - 1].figure.list : all.list;
      const kept = new Set(step.figure.list);
      const left = whole.filter(p => !kept.has(p));
      // The parliaments that drop out are a link only if a figure of the Report counts exactly these
      const named = step.restName ? figureOf(step.restName) : null;
      const rest = named?.href && named.members.length === left.length && left.every(p => named.members.includes(p)) ? named : { v: left.length, list: left };
      const restText = step.restText[rest.v === 1 ? 0 : 1];
      const parts = [
        { value: step.figure.v, tone: 'strong', label: 'national parliaments', name: step.name },
        { value: rest.v, tone: 'none', label: restText, figure: rest, count: false },
        { value: all.v - whole.length, fill: 'fx-tone-rest', label: 'dropped out at a step above', count: false },
      ];
      // Where the solid part ends: its share of the bar without the gaps between the parts
      const end = at => `--${at}:${step.figure.v / (all.v || 1)};--${at}-gaps:${(parts.filter(part => part.value).length - 1) * 2}px`;
      return { ...step, rest, restText, parts, end };
    });
    return `<div class="fx-rows fx-meters fx-steps fx-hue-link">${rows.map((row, i) => `<div class="fx-row">
        <p class="fx-label">${key('link', 'strong')}${escapeHtml(row.label)}${row.rest.v ? `<span class="fx-sub">${key('link', 'none')}${row.rest.href ? linked(number(row.rest.v), row.rest) : `<b>${number(row.rest.v)}</b>`} ${escapeHtml(row.restText)}</span>` : ''}</p>
        ${meter(row.parts, 'link')}
        ${i < rows.length - 1 ? `<span class="fx-step-link" style="${row.end('from')};${rows[i + 1].end('to')}" aria-hidden="true"></span>` : ''}
      </div>`).join('')}</div>`;
  }

  // A mean score as the Report page shows scores: a bar in the colour of its band
  const scoreBar = mean => `<span class="score-bar" role="img" aria-label="${mean.toFixed(1)} of ${MAX_SCORE} points"><span class="score-bar-fill" style="width:${mean / MAX_SCORE * 100}%;background:${scoreColor(mean, MAX_SCORE)}"></span></span>`;

  // Where a parliament's video is hosted, as the fill of its dot: the answers of the Report's filter Video hosting, each with its fill, its name in the legend, its figure and its short name in the counts of a region
  const HOSTING = {
    own: ['fx-tone-strong', 'Video on a platform of its own', 'video.own', 'own platform'],
    external: ['fx-dot-half', 'Video on another external platform', 'video.external', 'other platform'],
    youtube: ['fx-dot-ring', 'Video on YouTube', 'video.youtube', 'YouTube'],
    none: ['fx-tone-none', 'No current video', 'video.no', 'no video'],
  };
  const hostingOf = REPORT_FILTER_BY_ID.host.of;

  // Every national parliament as a dot at its score, a row of stacks for each region. The fill of a dot is the hosting of its video; the line under the stacks carries the colours of the score, which is what it measures
  function renderRegions(data) {
    const scores = Array.from({ length: MAX_SCORE + 1 }, (_, score) => score);
    const place = score => `${(score + 0.5) / scores.length * 100}%`;
    const rows = data.regions.map(region => {
      const members = figureOf('n', region).members;
      const mean = figureOf('score.mean', region).v;
      const stacks = scores.map(score => `<div class="fx-dot-stack" style="--band:${scoreColor(score, MAX_SCORE)}">${members
        .filter(p => p.feasibility.total === score)
        .sort((a, b) => Object.keys(HOSTING).indexOf(hostingOf(a)) - Object.keys(HOSTING).indexOf(hostingOf(b)) || a.shortcode.localeCompare(b.shortcode))
        .map(p => `<a class="fx-dot ${HOSTING[hostingOf(p)][0]}" ${markAttrs(p, HOSTING[hostingOf(p)][1])}></a>`).join('')}</div>`).join('');
      return `<div class="fx-dots-row">
        <div class="fx-dots-label">
          <h3>${escapeHtml(region)}</h3>
          <p>${count('n', region)} parliaments</p>
          <p><b>${mean.toFixed(1)}</b> points on average</p>
        </div>
        <div class="fx-dots-plot fx-hue-video" role="group" aria-label="${escapeHtml(`${region}: ${members.length} parliaments by score, ${mean.toFixed(1)} points on average`)}">
          <div class="fx-dots">${stacks}</div>
          <span class="fx-dots-mean" style="left:${place(mean)}" title="${escapeHtml(`${region}: ${mean.toFixed(1)} points on average`)}"></span>
        </div>
        <p class="fx-dots-counts fx-hue-video">${Object.values(HOSTING)
          .filter(([, , name]) => figureOf(name, region).v)
          .map(([fill, , name, text]) => `<span><span class="fx-dot ${fill}" aria-hidden="true"></span>${count(name, region)} ${text}</span>`).join('')}</p>
      </div>`;
    }).join('');
    const twins = figureOf('twin.n');
    const twinScore = Math.round(figureOf('twin.score').v);
    return `<p class="fx-legend fx-hue-video">
        ${Object.values(HOSTING).map(([fill, text]) => `<span><span class="fx-dot ${fill}" aria-hidden="true"></span>${text}</span>`).join('')}
        <span><span class="fx-dots-mean fx-dots-mean-key" aria-hidden="true"></span>Average of the region</span>
      </p>
      <div class="fx-dots-chart">
        ${rows}
        <div class="fx-dots-row fx-dots-axis-row">
          <div class="fx-dots-label"><p>Points of 23</p></div>
          <div class="fx-dots-plot">
            <div class="fx-dots fx-dots-axis">${scores.map(score => `<span${score % 5 && score !== MAX_SCORE ? ' class="fx-dots-minor"' : ''}>${score}</span>`).join('')}</div>
            ${twins.v ? `<p class="fx-dots-note" style="margin-left:${twinScore / scores.length * 100}%">${count('twin.n')} of the parliaments with ${twinScore} points reach them in the same way: a channel on YouTube or another platform, or a stream, and nothing per speech</p>` : ''}
          </div>
        </div>
      </div>`;
  }

  // What each corpus is, in a few words, the page that publishes it, shown as its source below the note, and the year in which the version the profiles list was published (a span for a family of releases). A corpus that is not listed here still shows, without a note and a source
  const CORPUS_NOTES = {
    WorldSpeech: ['Recordings in segments of 3 to 30 seconds, matched with the transcripts; ETH Zurich', 'https://huggingface.co/datasets/disco-eth/WorldSpeech', '2026'],
    EuroSpeech: ['Recordings in segments of 3 to 20 seconds, each with its source recording and times; ETH Zurich', 'https://huggingface.co/datasets/disco-eth/EuroSpeech', '2025'],
    ParlaSpeech: ['Audio aligned by word or sentence with the ParlaMint transcripts; CLARIN.SI', 'https://clarinsi.github.io/parlaspeech/', '2022–2026'],
    'AfriSpeech-Parliament': ['Segments of parliamentary recordings with transcripts, for speech recognition; Intron Health', 'https://huggingface.co/datasets/intronhealth/afrispeech-parliament', '2025'],
    ParlaMint: ['Comparable corpora in one TEI schema, with linguistic annotation; CLARIN', 'https://www.clarin.eu/parlamint', '2025 (version 5.0)'],
    GerParCor: ['Plenary protocols of German-speaking parliaments, by session; Goethe University Frankfurt', 'https://github.com/texttechnologylab/GerParCor', '2022'],
    ParlaIbero: ['Plenary speeches of Ibero-American parliaments, one row per intervention; Universidad de Salamanca', 'https://dataverse.harvard.edu/dataverse/parlaibero', '2026'],
    SpeakGer: ['Speeches of the Bundestag and the German state parliaments, one row per speech, speakers linked to Wikidata; TU Dortmund', 'https://berd-platform.de/records/g3225-rba63', '2023'],
    StateParl: ['Speeches of the German state parliaments since 2000, by paragraph, with speaker IDs; FU Berlin', 'https://stateparl.de', '2024'],
    ParlSpeech: ['Full texts of plenary speeches in nine chambers, with speaker, party and partly the agenda item; WZB and University of Cologne', 'https://doi.org/10.7910/DVN/L4OAKN', '2020 (V2)'],
    ParlLawSpeech: ['Plenary speeches, bills and laws of seven national parliaments and the European Parliament, linked by legislative procedure; WZB, GESIS and poltextLAB', 'https://parllawspeech.org/', '2026'],
    ParlEE: ['Plenary speeches of 2009 to 2019 split into sentences, with speaker, party and policy area; University of Strathclyde and University of Mannheim', 'https://doi.org/10.7910/DVN/ZY3RV7', '2022–2024'],
    RegioParl: ['Plenary protocols of the German state parliaments and the Bundesrat, 2000 to 2012, linguistically annotated; Andreas Blätte and Sylvia Berenz with IDS Mannheim', 'https://zenodo.org/records/3835540', '2020'],
    'BiHCorp, CROCorp, SRBCorp': ['Debates of three parliaments of the former Yugoslavia, with member and party data; University of Luxembourg', 'https://zenodo.org/records/6521373', '2022'],
    ParlaMeter: ['Minutes of one term each, with speaker metadata and linguistic annotation; CLARIN.SI', 'http://hdl.handle.net/11356/1208', '2019'],
    'HOME Project': ['Parliamentary speeches, and in South Africa questions, with speaker, role and party; University of Copenhagen', 'https://doi.org/10.7910/DVN/HISX4G', '2024'],
    ROMPAR: ['Manually segmented and transcribed recordings of the Romanian and Moldovan parliaments, for speech recognition', 'https://huggingface.co/datasets/avramandrei/rompar', '2026'],
  };

  // The parliaments a corpus covers that the report has no profile of: historical parliaments, and parliaments of territories, regions and cities that the report does not include. They count in the number of the corpus, so that it is the corpus's own, and stand as a grey "+ N" after its codes, which names them on pointing. Kept by hand from each corpus's own documentation of its parliaments (for WorldSpeech the dataset card)
  const CORPUS_OUTSIDE = {
    RegioParl: ['Bundesrat, Germany'],
    GerParCor: [
      'Reichstag of the North German Confederation and Customs Parliament, 1867–1895',
      'Reichstag of the German Empire, 1895–1918',
      'Reichstag of the Weimar Republic, 1919–1932',
      'Reichstag, 1933–1942',
    ],
    WorldSpeech: [
      'Legislative Assembly of Puerto Rico',
      'National Assembly of Quebec, Canada',
      'Legislative Assembly of Nunavut, Canada',
      'Flemish Parliament, Belgium',
      'Parliament of Åland, Finland',
      'Assembly of Kosovo',
      'Legislative Council of Hong Kong',
      'Kerala Legislative Assembly, India',
      'Maharashtra Legislative Assembly, India',
      'Punjab Legislative Assembly, India',
    ],
  };

  function renderCorpora(data) {
    // The families of the corpora that the profiles list. Unlike the figures and charts, which are about the national parliaments, the list names every parliament with a profile: some corpora cover mostly regional parliaments (the German state parliaments), and a corpus without them would look smaller than it is
    const families = {};
    for (const p of data.parliaments) {
      for (const corpus of p.corpora || []) {
        if (!corpus.family) continue;
        const family = (families[corpus.family] ||= { name: corpus.family, codes: new Set(), kind: 'text', outside: CORPUS_OUTSIDE[corpus.family] || [] });
        family.codes.add(p.shortcode);
        // A family that aligns the proceedings anywhere counts as aligned, one of samples as samples, the rest as text
        if (alignsRecord(corpus)) family.kind = 'aligned';
        else if (corpus.alignment === 'sample' && family.kind === 'text') family.kind = 'sample';
      }
    }
    // Each corpus with what it is and the parliaments in it, as a list of country codes: the corpora stand side by side, without maps, since a corpus can reach beyond one world region (ParlaMint, ParlaIbero), which no map of a region shows
    const size = family => family.codes.size + family.outside.length;
    const [note, url, year] = [0, 1, 2].map(i => family => CORPUS_NOTES[family.name]?.[i] || '');
    // The parliaments of a corpus that the report has no profile of, as a grey "+ N" that names them
    const more = family => {
      if (!family.outside.length) return '';
      const names = `Without a profile in this report: ${family.outside.join('; ')}`;
      return `<span class="type-badge findings-chip-more" title="${escapeHtml(names)}" aria-label="${escapeHtml(`${family.outside.length} more. ${names}`)}">+ ${number(family.outside.length)}</span>`;
    };
    const group = (title, kind, hue) => {
      const members = Object.values(families).filter(family => family.kind === kind).sort((a, b) => size(b) - size(a) || a.name.localeCompare(b.name));
      if (!members.length) return '';
      return `<section class="fx-corpus-group" data-kind="${kind}">
        <h3>${key(hue, 'strong')}${title}</h3>
        <div class="fx-corpora">${members.map(family => `<div class="fx-corpus">
            <h4>${escapeHtml(family.name)} <span class="fx-count">${number(size(family))}</span></h4>
            ${note(family) ? `<p class="fx-note">${escapeHtml(note(family))}</p>` : ''}
            ${year(family) || url(family) ? `<p class="fx-note fx-corpus-source">${year(family) ? `Published ${escapeHtml(year(family))}` : ''}${year(family) && url(family) ? ' · ' : ''}${url(family) ? `Source: <a href="${escapeHtml(url(family))}" target="_blank" rel="noopener">${escapeHtml(url(family).replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a>` : ''}</p>` : ''}
            <div class="fx-chips" role="group" aria-label="${escapeHtml(`The parliaments in ${family.name}`)}">${chips(family.codes)}${more(family)}</div>
          </div>`).join('')}</div>
      </section>`;
    };
    // The legend says what the grey "+ N" is; the codes need none
    const outside = Object.values(families).some(family => family.outside.length);
    const legend = outside ? '<p class="fx-legend"><span><span class="type-badge findings-chip-more findings-chip-sample" aria-hidden="true">+ 4</span>Parliaments without a profile in this report</span></p>' : '';
    return legend + group('Aligned with the recordings', 'aligned', 'link') + group('Samples for speech recognition', 'sample', 'slate') + group('Text only', 'text', 'record');
  }

  // ----- The tooltip -----
  // One tooltip for every mark of a parliament: its name, country and score, and what the chart says about it. For a mouse and for the keyboard; on a touch screen a tap opens the profile
  let hideTip = () => {};

  function initTip() {
    const tip = document.createElement('div');
    tip.className = 'map-tooltip fx-tip';
    tip.setAttribute('aria-hidden', 'true');
    document.body.append(tip);
    let shown = null;
    // The outline of the country the tooltip belongs to
    let line = null;
    const hide = () => {
      line?.remove();
      line = null;
      shown = null;
      tip.classList.remove('visible');
    };
    hideTip = hide;
    // The tooltip stands above its mark; on the shape of a country, which can be large, above the pointer
    const place = (mark, event) => {
      const box = event && mark.closest('svg') ? { left: event.clientX, top: event.clientY - 6, bottom: event.clientY + 14, width: 0 } : mark.getBoundingClientRect();
      const left = Math.min(Math.max(box.left + box.width / 2 - tip.offsetWidth / 2, 8), document.documentElement.clientWidth - tip.offsetWidth - 8);
      const above = box.top - tip.offsetHeight - 8;
      tip.style.left = `${left}px`;
      tip.style.top = `${above > 8 ? above : box.bottom + 8}px`;
    };
    const show = (mark, event) => {
      const p = parliamentsByCode[mark.dataset.p];
      if (!p) return;
      if (mark === shown) return place(mark, event);
      line?.remove();
      line = outlineCountry(mark, 'over');
      shown = mark;
      tip.innerHTML = PAGE.tip ? PAGE.tip(p, mark.dataset.tip || '') : `<div class="tt-name">${escapeHtml(p.parliament)}</div>
        <div class="tt-meta">${escapeHtml(p.shortcode)} &middot; ${escapeHtml(p.country)}</div>
        ${mark.dataset.tip ? `<div class="tt-value">${escapeHtml(mark.dataset.tip)}</div>` : ''}
        <div class="tt-score">${scoreBar(p.feasibility.total)}<span>${p.feasibility.total}/${MAX_SCORE}</span></div>`;
      place(mark, event);
      tip.classList.add('visible');
    };
    const body = el('findingsBody');
    body.addEventListener('pointerover', event => {
      if (event.pointerType !== 'mouse') return;
      const mark = event.target.closest('[data-p]');
      if (mark) show(mark, event);
      else hide();
    });
    body.addEventListener('pointermove', event => {
      if (shown && event.pointerType === 'mouse' && shown.closest('svg')) place(shown, event);
    });
    body.addEventListener('pointerleave', hide);
    body.addEventListener('focusin', event => {
      const mark = event.target.closest('[data-p]');
      if (mark?.matches(':focus-visible')) show(mark);
      else hide();
    });
    body.addEventListener('focusout', hide);
    // Scrolling leaves a mark that the pointer was on; a mark that has the keyboard focus keeps its tooltip, which moves with it
    window.addEventListener('scroll', () => {
      if (shown && shown === document.activeElement) place(shown);
      else hide();
    }, { passive: true });
  }

  // ----- The marked parliament -----
  // The reader can pick one parliament and follow it through the page: its country, dot and code carry a blinking ring in the signal colour in every chart (--fx-mark in style.css: a bright yellow with a dark edge, which shows on every fill in both colour modes), and a pointer in that colour stands under the part of a bar that counts it. The choice is kept in the address (?mark=DE)
  let pageData = null;

  // roots: the page, or the figures that were drawn again
  function applyMark(roots = [document]) {
    within(roots, '.fx-marked').forEach(node => node.classList.remove('fx-marked'));
    within(roots, '.fx-geo-outline-mark').forEach(node => node.remove());
    if (marked) {
      within(roots, `[data-p="${CSS.escape(marked)}"]`).forEach(node => {
        node.classList.add('fx-marked');
        outlineCountry(node, 'mark');
      });
    }
    // The Background page has no field to choose a parliament in
    if (!el('findingsMark')) return;
    const p = parliamentsByCode[marked];
    el('markInput').value = p ? markName(p) : '';
    el('markClear').hidden = !p;
    el('markNote').hidden = !p;
  }

  // The text of a parliament in the field and the list, as on the Updates page
  const markName = p => `${p.country} \u00b7 ${p.parliament} (${p.shortcode})`;

  function setMark(code) {
    marked = parliamentsByCode[code] && isNational(parliamentsByCode[code]) ? code : '';
    const url = new URL(location.href);
    if (marked) url.searchParams.set('mark', marked);
    else url.searchParams.delete('mark');
    history.replaceState(history.state, '', url);
    redraw();
  }

  // Draw the charts again, with what is marked and zoomed: every chart, or only the given figures (a zoom changes only the figure of its maps; the codes in the text stay as they are)
  function redraw(figures) {
    const roots = figures || [document];
    renderCharts(pageData, figures);
    if (!figures) fillCodes();
    applyMark(roots);
    fitCounts(roots);
    fitMaps();
    placeMaps();
  }

  // The field is the searchable list of parliaments of the Updates page (OPTV.parliamentPicker), with the national parliaments as its options
  function initMark() {
    if (!el('findingsMark')) return;
    const national = parliaments.filter(isNational).sort((a, b) => a.country.localeCompare(b.country) || a.shortcode.localeCompare(b.shortcode));
    const picker = parliamentPicker({
      input: el('markInput'),
      list: el('markList'),
      clear: el('markClear'),
      value: () => marked,
      label: code => (parliamentsByCode[code] ? markName(parliamentsByCode[code]) : ''),
      choose: setMark,
      placeholder: 'No parliament',
    });
    picker.options([
      { value: '', label: 'No parliament', search: '' },
      ...national.map(p => ({ value: p.shortcode, label: markName(p), search: fold(`${p.country} ${p.parliament} ${p.native_name || ''} ${p.shortcode}`) })),
    ]);
    el('findingsMark').hidden = false;
    marked = new URLSearchParams(location.search).get('mark')?.toUpperCase() || '';
    if (!parliamentsByCode[marked] || !isNational(parliamentsByCode[marked])) marked = '';
  }

  // ----- Coming back to the page -----
  // A visitor who follows a link from here (a country to its profile, a count to the Report) and comes back finds the page as it was: the place in the text, the world regions the maps were zoomed to and where the maps were moved to in their boxes. All are kept in the entry of the browser's history, since the charts are drawn only after the data has loaded and the browser cannot restore the place by itself
  function keepState() {
    history.replaceState({ ...history.state, findings: { y: Math.round(window.scrollY), zoomed: { ...zoomed }, panned: { ...panned } } }, '');
  }

  let keepTimer = 0;
  function keepSoon() {
    clearTimeout(keepTimer);
    keepTimer = setTimeout(keepState, 200);
  }

  function initState() {
    window.addEventListener('scroll', keepSoon, { passive: true });
    window.addEventListener('pagehide', keepState);
    // Following a link: keep the state at once, before the page is left
    el('findingsBody').addEventListener('click', event => {
      if (event.target.closest('a[href]')) keepState();
    }, true);
  }

  // What the entry of the history kept, when the visitor came back to it or reloaded the page; nothing on a first visit
  function keptState() {
    const how = performance.getEntriesByType('navigation')[0]?.type;
    return (how === 'back_forward' || how === 'reload') && history.state?.findings ? history.state.findings : null;
  }

  // ----- Filling the page -----

  function fillFigures() {
    const differences = [];
    document.querySelectorAll('[data-fig]').forEach(node => {
      const { fig: name, in: group = GROUP, fmt = 'n' } = node.dataset;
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
      const { stat, in: group = GROUP, of, ofIn = GROUP, v } = node.dataset;
      const hue = [...node.classList].find(name => name.startsWith('fx-hue-')).slice('fx-hue-'.length);
      const figure = stat ? figureOf(stat, group) : null;
      const value = figure ? figure.v : Number(v);
      const whole = figure ? (of ? figureOf(of, ofIn).v : figure.of) : Number(of);
      node.querySelector('.fx-stat-mark')?.remove();
      node.querySelector('.fx-stat-link')?.remove();
      const claim = node.textContent.replace(/\s+/g, ' ').trim();
      node.insertAdjacentHTML('afterbegin', `<div class="fx-stat-mark">${figure?.list && PAGE.share ? PAGE.share(figure, hue, figureOf(of || WHOLES[stat] || 'n', of ? ofIn : group).list) : shareGraphic(value, whole, hue)}</div>`);
      if (figure?.href) {
        const label = `${claim}: ${linkLabel(figure)}`;
        node.insertAdjacentHTML('beforeend', `<a class="fx-stat-link" href="${escapeHtml(figure.href)}" title="${linkLabel(figure)}" aria-label="${escapeHtml(label)}">${LINK_ICON}</a>`);
      }
    });
  }

  function fillCodes() {
    document.querySelectorAll('[data-codes]').forEach(node => {
      const list = figureOf(node.dataset.codes).list || [];
      node.innerHTML = (PAGE.codes ? PAGE.codes(list) : chips(list.map(p => p.shortcode))) || TEXT.none;
    });
  }

  function fillDate(updated) {
    const time = el('findingsUpdated');
    time.dateTime = updated;
    time.textContent = new Date(`${updated}T00:00:00Z`).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  function renderCharts(data, figures = document.querySelectorAll('[data-figure]')) {
    const charts = {
      reach: () => renderReach(),
      ladder: () => renderLadder(),
      formats: () => renderFormats(),
      patterns: () => renderPatterns(data),
      silos: () => renderSilos(data),
      criteria: () => renderCriteria(),
      steps: () => renderSteps(),
      regions: () => renderRegions(data),
      corpora: () => renderCorpora(data),
      // The charts of a page of its own, drawn with the parts of this script
      ...PAGE.charts?.({ figureOf, meter, key, number, percent, markAttrs, escapeHtml, root, MAX_SCORE, hostingOf, parliaments: () => parliaments }, data),
    };
    figures.forEach(figure => {
      const chart = charts[figure.dataset.figure];
      if (chart) figure.querySelector('.findings-figure-body').innerHTML = chart();
    });
  }

  async function init() {
    initNavigation();
    const kept = keptState();
    if (kept) {
      Object.assign(zoomed, kept.zoomed);
      Object.assign(panned, kept.panned || {});
    }
    try {
      const data = await loadJSON('parliaments.json');
      hexmap = data.hexmap || null;
      addStripes();
      setReportRegions(data.regions);
      parliaments = data.parliaments;
      figureCache = {};
      parliamentsByCode = Object.fromEntries(data.parliaments.map(p => [p.shortcode, p]));
      pageData = data;
      initMark();
      fillFigures();
      fillStats();
      fillCodes();
      fillDate(data.updated);
      renderCharts(data);
      applyMark();
      initTip();
      initZoom();
      initPan();
      fitCounts();
      fitMaps();
      placeMaps();
      // The counts and the maps follow the width of the text, not its height, which changes in every frame while a map moves between the world and a region
      let width = 0;
      new ResizeObserver(([entry]) => {
        if (entry.contentRect.width === width) return;
        width = entry.contentRect.width;
        fitCounts();
        fitMaps();
        placeMaps();
      }).observe(el('findingsBody'));
      document.fonts?.ready.then(() => fitCounts());
    } catch (error) {
      console.error('Failed to load the data:', error);
      el('findingsDate').hidden = true;
      el('findingsError').hidden = false;
      // A chart that was not drawn says so in its place
      document.querySelectorAll('[data-figure] .findings-figure-body').forEach(body => {
        if (!body.children.length) body.innerHTML = `<p class="findings-fallback">${escapeHtml(TEXT.noChart)}</p>`;
      });
    }
    // The charts change the height of the page: go to the place the visitor left, or to the linked place, and find the current section
    if (kept) window.scrollTo(0, kept.y);
    else showHashTarget();
    track();
    initState();
    // The page waited for its figures and charts (data-await on .findings-layout), so that the text does not move as they arrive: show it, at its place
    OPTV.ready();
  }

  // The place in the page is restored here, once the charts are drawn
  history.scrollRestoration = 'manual';
  document.addEventListener('DOMContentLoaded', init);
})();
