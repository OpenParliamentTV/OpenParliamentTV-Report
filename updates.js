/* ================================================================
   Updates page — updates.js
   Shows the news entries of db/news.json (built by scripts/build_report.py) as cards, newest first, with a keyword search, whose words are marked where they are found in the title, the text, the sources and the name of the parliament of an update (markHits), and filters by world region, parliament, topic, type and years: a slider with two handles over a row of bars, twelve per year, each as high as the number of updates the other filters leave in that month, in the colours of their topics. The handles step by years. A sidebar says what the news scans monitor (the figures of db/news.json), above the filters on narrower screens and folded behind an About button on phones, and on wide screens lists the topics and the types with the number of updates each would show; choosing one sets the filter, and the question mark after its name opens what it means. An update has a main topic, whose colour the card and the bars have, and in some cases a second one; the filter finds it under both. Every topic belongs to a group, whose colour it has everywhere (.topic-{group} in style.css); the types have icons.
   Three views, chosen with the toggle of the filters: News, the grid of cards, a list, the table of the Report with one row per update, which opens to its text and sources, and a timeline, all updates the filters leave as stacks of cards with their whole text along a time axis, on a band that is scrolled sideways (timeline.js; it opens at the newest update, or at the oldest with the order Oldest first, and the Time period filter shows the part in view). In the grid the text of a card ends after four lines, with a button that shows the rest, and the months of the row at the top stay in view (initMonths). On the list of all parliaments, the card of an update that concerns several parliaments or none and whose text is longer than four lines is two columns wide and shows all of it, the text in two columns below the title (updateCell, cutTexts and packUpdates of site.js; the styles in style.css).
   The page arrives with its updates in its HTML, written by the build (scripts/site_pages.py), so that they can be read and found without scripts: /updates/ holds the newest, /updates/{CODE}/ those concerning a parliament and /updates/global/ those concerning none. These cards stay in place; this script adds the filters and the cards that follow. The filters are part of the address, so a filtered list can be linked: a parliament is the folder, the others are the query (/updates/?region=Europe, /updates/DE-BY/?type=New,Changed&q=api&from=2024&to=2025, the first and the last year shown; ?view=list for the list, ?view=timeline for the timeline), and #ID points to one entry, whose own link is /updates/#{ID}.
   ================================================================ */

(() => {
  const { loadJSON, escapeHtml, updateCell, topicLabels, imageLink, updateFoot, root, GLOBAL, codeFolder, fold, parliamentPicker, parliamentName, parliamentOptions, relativeDates, cutTexts, packUpdates } = OPTV;

  // The Updates page and the folder its pages are in
  const UPDATES_ROOT = `${root}updates/`;
  const UPDATES_PATH = new URL(UPDATES_ROOT).pathname;

  const BATCH = 50;              // entries added to the page at a time
  const MID_YEAR_MONTH = 5;      // the bar (June, counted from 0) that takes the updates dated to the year only
  const LIST_CODES = 3;          // parliaments named in a row of the list before "+N"
  const TYPE_NOTES = {
    New: 'A service, tool, corpus or archive became available',
    Changed: 'A relaunch, a move, or a change of format, access, licence or vendor',
    Planned: 'An announcement, tender, contract, strategy or funding',
    Discontinued: 'A shutdown, or its announcement',
    Event: 'A hackathon, conference or workshop',
  };
  const PHONE_LAYOUT = window.matchMedia('(max-width: 767px)'); // keep in sync with style.css

  const state = {
    entries: [],
    parliaments: {},
    regions: [],       // the world regions, as in the Report
    codes: new Set(),  // the parliaments that have updates
    types: [],
    topics: [],        // key, name, group and meaning of each topic, in their order
    years: [],         // every year from the oldest update to the newest
    view: 'grid',      // grid (the cards), list (one row per update) or timeline (the cards along a time axis)
    wide: false,       // long updates across parliaments are two columns wide (applyFilters)
    filters: { q: '', topics: new Set(), types: new Set(), region: '', code: '', from: '', to: '', sort: 'new' }, // from, to: a year, '' at the end of the slider
    filtered: [],
    counts: { topics: {}, types: {}, years: {}, months: {}, yearOnly: {}, groups: {} },
    rendered: 0,
    lastGroup: null,
    arrived: true,     // the list still holds the cards the page arrived with
    canonical: '',     // the address of /updates/ for search engines, from the page
  };

  const el = id => document.getElementById(id);

  // ---------- Dates ----------

  // An entry is dated to the day, the month or the year, so it lies in one year
  const yearOf = entry => Number(entry.date.slice(0, 4));

  // A from or to value of the address as a year: YYYY, or a date that starts with it, as older links have; 0 if it is none
  function addressYear(value) {
    return /^\d{4}(-\d{2}(-\d{2})?)?$/.test(value || '') ? Number(value.slice(0, 4)) : 0;
  }

  // Set the years shown, each limited to the years of the updates. A handle at its end of the slider filters nothing, so its year is ''
  function setPeriod(from, to) {
    const f = state.filters;
    const oldest = state.years[0], newest = state.years[state.years.length - 1];
    from = Math.min(Math.max(from || oldest, oldest), newest);
    to = Math.max(Math.min(to || newest, newest), from);
    f.from = from > oldest ? from : '';
    f.to = to < newest ? to : '';
  }

  // The first and the last year shown
  function period() {
    const f = state.filters;
    return [f.from || state.years[0], f.to || state.years[state.years.length - 1]];
  }

  // A month (counted from 0) as the entries write it: 2026-06
  const monthKey = (year, month) => `${year}-${String(month + 1).padStart(2, '0')}`;

  function monthHeading(key) {
    if (key.length === 4) return key;
    const [y, m] = key.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  // ---------- Filters ----------

  // An update belongs to every world region that one of its parliaments lies in; one that concerns no single parliament belongs to none
  const inRegion = (code, region) => state.parliaments[code]?.region === region;

  // The region and the parliament go together: the list of the parliaments offers those of the chosen region, a region removes a chosen parliament that lies elsewhere, and a parliament (chosen from its badge on a card, or named in the address) removes a region it does not lie in
  function setRegion(region) {
    const f = state.filters;
    f.region = region;
    if (region && f.code && !inRegion(f.code, region)) f.code = '';
  }

  function setParliament(code) {
    const f = state.filters;
    f.code = code;
    if (code && f.region && !inRegion(code, f.region)) f.region = '';
  }

  // Everything the keyword search looks at, built when an entry is searched for the first time
  function haystack(entry) {
    if (!entry.search) {
      const names = entry.codes.map(code => {
        const p = state.parliaments[code];
        return p ? `${code} ${p.parliament} ${p.native_name || ''} ${p.country}` : code;
      });
      entry.search = fold([entry.title, entry.text, entry.type, ...entry.topics, entry.date, ...names, ...entry.sources.map(s => s.label)].join(' '));
    }
    return entry.search;
  }

  // The folder of the address below /updates/: a parliament or "global"; '' on /updates/ itself
  function addressFolder() {
    if (!location.pathname.startsWith(UPDATES_PATH)) return '';
    try {
      return decodeURIComponent(location.pathname.slice(UPDATES_PATH.length).split('/')[0]);
    } catch (err) {
      return '';
    }
  }

  function readAddress() {
    const params = new URLSearchParams(location.search);
    const f = state.filters;
    f.q = (params.get('q') || '').trim();
    const keys = (params.get('topic') || '').split(',');
    f.topics = new Set(state.topics.filter(t => keys.includes(t.key)).map(t => t.name));
    f.types = new Set((params.get('type') || '').split(',').filter(t => state.types.includes(t)));
    f.region = state.regions.includes(params.get('region')) ? params.get('region') : '';
    f.code = '';
    setPeriod(addressYear(params.get('from')), addressYear(params.get('to')));
    const folder = addressFolder();
    if (folder === codeFolder(GLOBAL)) setParliament(GLOBAL);
    else if (state.parliaments[folder]) setParliament(folder);
    f.sort = params.get('sort') === 'old' ? 'old' : 'new';
    state.view = ['list', 'timeline'].includes(params.get('view')) ? params.get('view') : 'grid';
  }

  function writeAddress() {
    const f = state.filters;
    const folder = f.code ? `${codeFolder(f.code)}/` : '';
    const params = new URLSearchParams();
    if (state.view !== 'grid') params.set('view', state.view);
    if (f.region) params.set('region', f.region);
    if (f.topics.size) params.set('topic', state.topics.filter(t => f.topics.has(t.name)).map(t => t.key).join(','));
    if (f.types.size) params.set('type', state.types.filter(t => f.types.has(t)).join(','));
    if (f.q) params.set('q', f.q);
    if (f.from) params.set('from', f.from);
    if (f.to) params.set('to', f.to);
    if (f.sort === 'old') params.set('sort', 'old');
    const query = params.toString().replace(/%2C/g, ',');
    history.replaceState(null, '', UPDATES_PATH + folder + (query ? `?${query}` : '') + location.hash);
    renderHead(folder);
  }

  // Title, heading and address of the page for search engines, as the build writes them for the page of the folder (scripts/site_pages.py)
  function renderHead(folder) {
    const f = state.filters;
    let title = 'Updates', heading = 'Updates on video, transcripts and open data of parliaments';
    if (f.code === GLOBAL) {
      title = 'Global updates';
      heading = 'Updates that concern no single parliament';
    } else if (f.code) {
      title = `Updates: ${state.parliaments[f.code].label}`;
      heading = `Updates concerning the ${state.parliaments[f.code].label}`;
    }
    document.title = `${title} · Research — Open Parliament TV`;
    el('updatesTitle').textContent = heading;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && state.canonical) canonical.href = state.canonical + folder;
  }

  // One pass over all entries: those that pass every filter, and the number of entries per topic and per type (sidebar) and per year and month (slider) that pass all the other filters, so each number says what choosing that topic, type or year would show. An entry dated to a year only is in no month: it is counted for its year apart (yearOnly), and the bars add it to the middle of the year (MID_YEAR_MONTH). An entry with two topics counts for both. groups counts the entries of each bar by the group of their main topic, for its colours
  function applyFilters() {
    const f = state.filters;
    const terms = searchTerms();
    const counts = { topics: {}, types: {}, years: {}, months: {}, yearOnly: {}, groups: {} };
    const add = (bucket, key) => { bucket[key] = (bucket[key] || 0) + 1; };
    const result = [];
    for (const entry of state.entries) {
      if (!terms.every(term => haystack(entry).includes(term))) continue;
      const topic = !f.topics.size || entry.topics.some(name => f.topics.has(name));
      const type = !f.types.size || f.types.has(entry.type);
      if (f.region && !entry.codes.some(code => inRegion(code, f.region))) continue;
      const code = !f.code || (f.code === GLOBAL ? !entry.codes.length : entry.codes.includes(f.code));
      const year = yearOf(entry);
      const date = !(f.from && year < f.from) && !(f.to && year > f.to);
      if (type && code && date) entry.topics.forEach(name => add(counts.topics, name));
      if (topic && code && date) add(counts.types, entry.type);
      if (topic && type && code) {
        const yearOnly = entry.date.length === 4;
        const bar = yearOnly ? monthKey(year, MID_YEAR_MONTH) : entry.date.slice(0, 7);
        add(counts.years, year);
        if (yearOnly) add(counts.yearOnly, year);
        else add(counts.months, bar);
        add(counts.groups[bar] = counts.groups[bar] || {}, entry.groups[0]);
      }
      if (topic && type && code && date) result.push(entry);
    }
    state.counts = counts;
    state.filtered = f.sort === 'old' ? result.reverse() : result;
    // Long updates across parliaments are two columns wide on the list of all parliaments, where they stand among the updates of single ones: not on the page of a parliament, whose updates all concern it, and not where every update shown is such a one
    state.wide = !f.code && result.some(entry => entry.codes.length === 1);
  }

  // The search words, as the search compares them: without case and accents
  const searchTerms = () => fold(state.filters.q).split(/\s+/).filter(Boolean);

  // The parts of text in which the search words are found, as pairs of start and end. The search looks at the folded text (fold), in which a character can be gone or be several, so every character of the folded text knows its place in the text
  function hitRanges(text, terms) {
    let folded = '';
    const at = [];
    for (let i = 0; i < text.length; i++) {
      for (const ch of fold(text[i])) {
        folded += ch;
        at.push(i);
      }
    }
    const ranges = [];
    for (const term of terms) {
      for (let i = folded.indexOf(term); i !== -1; i = folded.indexOf(term, i + term.length)) {
        let end = at[i + term.length - 1] + 1;
        while (end < text.length && !fold(text[end])) end++; // an accent that stands alone after its letter
        ranges.push([at[i], end]);
      }
    }
    ranges.sort((a, b) => a[0] - b[0]);
    return ranges.reduce((merged, range) => {
      const last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else merged.push(range);
      return merged;
    }, []);
  }

  // Mark the search words in the updates of box (cards, rows of the list), where they show: in the title, the text, the names of the sources and the name of the parliament. Each update remembers the words it was marked for (data-hits), so that an update is marked once and marked anew when the words change
  const HIT_PARTS = '.update-title, .update-text, .update-parliament, .update-source-label, .col-title';

  function markHits(box) {
    const terms = searchTerms();
    const key = terms.join(' ');
    if (!key && !box.querySelector('[data-hits]')) return;
    for (const unit of box.querySelectorAll('.update, .update-row, .update-row-detail')) {
      if ((unit.dataset.hits || '') === key) continue;
      if (unit.dataset.hits) {
        unit.querySelectorAll('mark.hit').forEach(mark => mark.replaceWith(mark.textContent));
        unit.normalize();
      }
      if (!key) {
        delete unit.dataset.hits;
        continue;
      }
      unit.dataset.hits = key;
      for (const part of unit.querySelectorAll(HIT_PARTS)) {
        const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        for (const node of nodes) {
          const text = node.data;
          const ranges = hitRanges(text, terms);
          if (!ranges.length) continue;
          const pieces = document.createDocumentFragment();
          let done = 0;
          for (const [start, end] of ranges) {
            pieces.append(text.slice(done, start));
            const mark = document.createElement('mark');
            mark.className = 'hit';
            mark.textContent = text.slice(start, end);
            pieces.append(mark);
            done = end;
          }
          pieces.append(text.slice(done));
          node.replaceWith(pieces);
        }
      }
    }
  }

  function activeFilterCount() {
    const f = state.filters;
    return (f.q ? 1 : 0) + f.topics.size + f.types.size + (f.region ? 1 : 0) + (f.code ? 1 : 0) + (f.from || f.to ? 1 : 0);
  }

  // ---------- Rendering ----------

  // The parliaments of a row of the list: one with its name, several as their codes, of which the first show
  function rowCodes(entry) {
    const chip = (code) => {
      const p = state.parliaments[code];
      const title = code === GLOBAL ? 'Show only the updates that concern no single parliament' : `Show only the updates concerning ${p ? p.label : code}`;
      return `<a class="type-badge update-code" href="${UPDATES_ROOT}${codeFolder(code)}/" data-code="${escapeHtml(code)}" title="${escapeHtml(title)}">${escapeHtml(code)}</a>`;
    };
    if (!entry.codes.length) return chip(GLOBAL);
    if (entry.codes.length === 1) {
      const p = state.parliaments[entry.codes[0]];
      return chip(entry.codes[0]) + (p ? `<span class="update-parliament">${escapeHtml(p.label)}</span>` : '');
    }
    // The selected parliament is always among the ones shown
    const selected = state.filters.code;
    const codes = entry.codes.includes(selected) ? [selected, ...entry.codes.filter(code => code !== selected)] : entry.codes;
    const rest = codes.slice(LIST_CODES);
    return codes.slice(0, LIST_CODES).map(chip).join('')
      + (rest.length ? `<span class="update-codes-count" title="${escapeHtml(rest.join(', '))}">+${rest.length}</span>` : '');
  }

  // An update as a row of the list and, below it, the row that a click on it shows, over the whole width of the table: the text at the left, and the image and the foot (the sources and the link icon) in the column of the title
  function updateRows(entry) {
    const body = escapeHtml(entry.text).replace(/`([^`]+)`/g, '<code>$1</code>');
    return `<tr class="update-row" id="${escapeHtml(entry.id)}" tabindex="0" aria-expanded="false">
        <td class="col-date"><time datetime="${entry.date}">${entry.date}</time></td>
        <td class="col-type"><span class="update-type update-type-${entry.type.toLowerCase()}">${entry.type}</span></td>
        <td class="col-topic">${topicLabels(entry)}</td>
        <td class="col-parliament"><span class="update-codes">${rowCodes(entry)}</span></td>
        <td class="col-title">${escapeHtml(entry.title)}</td>
      </tr>
      <tr class="update-row-detail" hidden>
        <td colspan="4"><p class="update-text">${body}</p></td>
        <td>${imageLink(entry)}${updateFoot(entry)}</td>
      </tr>`;
  }

  // Show or hide the text and the sources of a row of the list
  function openRow(row, open = row.nextElementSibling.hidden) {
    row.nextElementSibling.hidden = !open;
    row.classList.toggle('selected', open);
    row.setAttribute('aria-expanded', String(open));
  }

  // The cells of the grid are as they stay: the search words marked, the dates of the current month as the time since then, no hole in a row beside a card of two columns, and the button that shows the rest of a text that is cut
  function settleCells() {
    const list = el('updatesList');
    markHits(list);
    relativeDates(list);
    packUpdates(list, { done: state.rendered >= state.filtered.length });
    cutTexts(list);
  }

  // Add the next entries to the page. Grid: each card in a cell of the grid; where a new month (or a year without months) starts, its heading stands in the cell above the card, so the cards run on without a break. List: each as a row of the table
  function renderMore(upTo = state.rendered + BATCH) {
    const end = Math.min(upTo, state.filtered.length);
    let html = '';
    for (let i = state.rendered; i < end; i++) {
      const entry = state.filtered[i];
      if (state.view === 'list') {
        html += updateRows(entry);
        continue;
      }
      const group = entry.date.slice(0, 7);
      let heading = '';
      if (group !== state.lastGroup) {
        heading = `<h2 class="updates-group">${monthHeading(group)}</h2>`;
        state.lastGroup = group;
      }
      html += updateCell(entry, state.parliaments, { selected: state.filters.code, heading, wide: state.wide });
    }
    state.rendered = end;
    if (state.view === 'list') {
      el('updatesRows').insertAdjacentHTML('beforeend', html);
      markHits(el('updatesRows'));
    } else {
      el('updatesList').insertAdjacentHTML('beforeend', html);
      settleCells();
    }
    el('listSentinel').hidden = state.rendered >= state.filtered.length;
  }

  // The months stay in view while the grid is scrolled: a line under the header of the page repeats the headings of the row it lies over, each month above the column it starts in, and the month that runs on above the first. It takes over where the headings of a row reach its place, so nothing jumps. A copy for the eye only, drawn anew when the page is scrolled or the list changes its size
  function initMonths() {
    const list = el('updatesList');
    const bar = document.createElement('div');
    bar.className = 'updates-months-bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<div></div>';
    list.before(bar);
    const line = bar.firstElementChild;
    const card = cell => cell.querySelector(':scope > .update').getBoundingClientRect();
    let drawn = '', frame = 0;

    function draw() {
      frame = 0;
      const cells = list.children;
      const box = list.getBoundingClientRect();
      const edge = parseFloat(getComputedStyle(bar).top) + line.offsetHeight;
      // The last cell whose heading row (12px above its card, style.css) has reached the line, found by halving: the cells follow each other from top to bottom
      let low = 0, high = box.height && box.bottom > edge ? cells.length : 0;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (card(cells[middle]).top - 12 <= edge + 1) low = middle + 1; else high = middle;
      }
      line.classList.toggle('shown', low > 0);
      if (!low) return;
      const row = [];
      const { top } = card(cells[low - 1]);
      for (let i = low - 1; i >= 0 && Math.abs(card(cells[i]).top - top) < 1; i--) row.unshift(cells[i]);
      const end = card(row[row.length - 1]).right - box.left;
      const labels = row
        .filter((cell, i) => i === 0 || cell.querySelector(':scope > .updates-group'))
        .map(cell => ({ text: monthHeading(cell.querySelector('time').dateTime.slice(0, 7)), left: card(cell).left - box.left }));
      const html = labels.map(({ text, left }, i) => `<span style="left:${left}px;width:${(i + 1 < labels.length ? labels[i + 1].left - 12 : end) - left}px">${text}</span>`).join('');
      if (html !== drawn) line.innerHTML = drawn = html;
    }

    const request = () => { frame = frame || requestAnimationFrame(draw); };
    window.addEventListener('scroll', request, { passive: true });
    new ResizeObserver(request).observe(list);
  }

  function renderList() {
    const list = el('updatesList');
    const grid = state.view === 'grid';
    // The timeline holds all updates the filters leave, and timeline.js draws those in view. The Time period filter is its mini map, so on a phone it shows while the other filters are folded (class timeline-view, style.css)
    const timeline = state.view === 'timeline';
    el('filterBar').classList.toggle('timeline-view', timeline);
    if (timeline) {
      state.arrived = false;
      list.hidden = true;
      list.innerHTML = '';
      el('updatesTable').hidden = true;
      el('updatesRows').innerHTML = '';
      el('listSentinel').hidden = true;
      state.rendered = state.filtered.length;
      el('emptyState').hidden = state.filtered.length > 0;
      OPTVTimeline.show({ root: el('updatesTimeline'), window: el('yearsWindow'), entries: state.filtered, sort: state.filters.sort, parliaments: state.parliaments, page: UPDATES_ROOT, selected: state.filters.code, period: period(), years: state.years, query: state.filters.q, decorate: markHits });
      return;
    }
    OPTVTimeline.hide();
    // The page arrived with its updates in place (scripts/site_pages.py): in the grid they stay if they are the first of what the filters show, and the list goes on after them. Their cells may stand in another order than that of the dates (packUpdates): each knows its place in it
    const cells = state.arrived && grid ? [...list.children].map((cell, i) => [cell.updateIndex ?? i, cell]).sort((a, b) => a[0] - b[0]) : [];
    const there = cells.map(([, cell]) => cell.querySelector('article.update').id);
    state.arrived = false;
    list.hidden = !grid;
    el('updatesTable').hidden = grid || !state.filtered.length;
    el('updatesRows').innerHTML = '';
    if (there.length && there.length <= state.filtered.length && there.every((id, i) => state.filtered[i].id === id)) {
      state.rendered = there.length;
      state.lastGroup = state.filtered[there.length - 1].date.slice(0, 7);
      settleCells();
      el('listSentinel').hidden = state.rendered >= state.filtered.length;
    } else {
      list.innerHTML = '';
      state.rendered = 0;
      state.lastGroup = null;
      renderMore();
    }
    el('emptyState').hidden = state.filtered.length > 0;
  }

  function renderSummary() {
    const f = state.filters;
    const total = state.entries.length.toLocaleString('en-GB');
    const shown = state.filtered.length.toLocaleString('en-GB');
    el('filterSummary').innerHTML = activeFilterCount()
      ? `<strong>${shown}</strong> / ${total} updates`
      : `<strong>${total}</strong> updates`;
    el('updatesCount').innerHTML = el('filterSummary').innerHTML;
    el('filterCount').textContent = activeFilterCount() || '';

    el('resetFilters').disabled = !activeFilterCount();

    // The place of every filter in use in the form is marked (class filter-on), which shows its × there
    const on = { q: f.q, region: f.region, code: f.code, years: f.from || f.to };
    el('filterContent').querySelectorAll('[data-filter-box]').forEach(box => box.classList.toggle('filter-on', Boolean(on[box.dataset.filterBox])));

    // With a parliament selected, the page says so, links to its profile and has a × that removes the filter (bindControls), a link to the page of all updates. The build writes the same (updates_page in scripts/site_pages.py)
    const context = el('updatesContext');
    const p = state.parliaments[f.code];
    context.hidden = !p;
    if (p) {
      context.innerHTML = `<span>Updates concerning <strong>${escapeHtml(p.label)}</strong>.</span>`
        + `<a class="btn-link" href="${root}report/${encodeURIComponent(f.code)}/"><span class="icon-right-open-big" aria-hidden="true"></span>Open the Research Profile</a>`
        + `<a class="filter-clear" href="${root}updates/" title="Remove this filter" aria-label="Show the updates of all parliaments">&times;</a>`;
    }
  }

  // A category of the sidebar: its name, its number of updates as a bar and a figure. Choosing it sets the filter, choosing it again removes it. What the category means is behind a question mark after its name, which opens it as a popover on a click or tap (bindControls). The row is a button and can hold no other, so the question mark lies over the row: in a line with the padding of the row, after a copy of the name that takes its room and does not show
  function facetRow({ facet, value, label, note, count, max, on, classes = '' }) {
    return `<div class="facet-item${classes}">
      <button type="button" class="facet-row${on ? ' active' : ''}" data-facet="${facet}" data-value="${escapeHtml(value)}" aria-pressed="${on}"${count || on ? '' : ' disabled'}>
        <span class="facet-label">${label}</span>
        <span class="facet-bar"><span style="width: ${max ? count / max * 100 : 0}%"></span></span>
        <span class="facet-count">${count.toLocaleString('en-GB')}</span>
      </button>
      <span class="facet-help-line${on ? ' active' : ''}">
        <span class="facet-label" aria-hidden="true">${label}</span>
        <button type="button" class="facet-help" aria-label="What ${escapeHtml(value)} means" aria-expanded="false"><span class="icon-help-circled" aria-hidden="true"></span></button>
      </span>
      <span class="facet-pop" role="tooltip">${escapeHtml(note)}</span>
    </div>`;
  }

  function renderFacets() {
    const f = state.filters, c = state.counts;
    const maxOf = bucket => Math.max(0, ...Object.values(bucket));

    // The topics with a small gap between their groups
    const maxTopic = maxOf(c.topics);
    el('facetTopics').innerHTML = state.topics.map(({ name, group, note }, i) => facetRow({
      facet: 'topic', value: name, note, count: c.topics[name] || 0, max: maxTopic, on: f.topics.has(name),
      label: `<span class="update-topic">${escapeHtml(name)}</span>`,
      classes: ` topic-${group}${i && state.topics[i - 1].group !== group ? ' facet-group' : ''}`,
    })).join('');

    const max = maxOf(c.types);
    el('facetTypes').innerHTML = state.types.map(type => facetRow({
      facet: 'type', value: type, note: TYPE_NOTES[type], count: c.types[type] || 0, max, on: f.types.has(type),
      label: `<span class="update-type update-type-${type.toLowerCase()}">${type}</span>`,
    })).join('');
  }

  // The slider of the years: a column per year with a bar per month, lighter outside the years shown, the part of the track between the two handles, and the handles. A bar is as high as the number of updates of its month; the updates dated to the year only are added to the bar of June, the middle of the year, so that every update of a year shows in its column as a bar (spread over the twelve months, they made a thin broken line). A bar has the colours of the main topics of its updates, one part per group of topics, as high as its share, in the order of the topics from the baseline up. A column's own year is chosen with a click (bindControls), and pointing at it gives the number of updates of the year
  function renderYears() {
    const [from, to] = period();
    const n = state.years.length;
    const c = state.counts;
    const bars = state.years.map(year => {
      const yearOnly = c.yearOnly[year] || 0;
      return Array.from({ length: 12 }, (_, m) => (c.months[monthKey(year, m)] || 0) + (m === MID_YEAR_MONTH ? yearOnly : 0));
    });
    const max = Math.max(0, ...bars.flat());
    const groups = [...new Set(state.topics.map(topic => topic.group))];
    const parts = key => groups.filter(group => c.groups[key]?.[group]).map(group => `<i class="topic-${group}" style="flex-grow: ${c.groups[key][group]}"></i>`).join('');
    el('yearsCols').innerHTML = state.years.map((year, i) => {
      const count = c.years[year] || 0;
      const months = bars[i].map((value, m) => `<span class="years-month">${value ? `<span class="years-bar" style="height: ${value / max * 100}%">${parts(monthKey(year, m))}</span>` : ''}</span>`).join('');
      return `<div class="years-col${year < from || year > to ? ' out' : ''}" data-year="${year}" title="${year}: ${count.toLocaleString('en-GB')} ${count === 1 ? 'update' : 'updates'}">
        <span class="years-bar-box">${months}</span>
        <span class="years-label">${year}</span>
      </div>`;
    }).join('');
    const fill = el('yearsFill');
    fill.style.left = `${(from - state.years[0]) / n * 100}%`;
    fill.style.width = `${(to - from + 1) / n * 100}%`;
    el('fromInput').value = from;
    el('toInput').value = to;
    el('yearsValue').textContent = from === to ? from : `${from} – ${to}`;
  }

  // What the updates come from: the figures of the news scan registry (built by scripts/build_report.py) and the year of the oldest update
  function renderAbout(m) {
    const about = el('updatesAbout');
    if (!m) {
      about.hidden = true;
      return;
    }
    const n = value => `<strong>${value.toLocaleString('en-GB')}</strong>`;
    const oldest = state.entries[state.entries.length - 1].date.slice(0, 4);
    about.innerHTML = `We automatically monitor ${n(m.feeds)} feeds, ${n(m.pages)} web pages and ${n(m.searches)} search queries in ${n(m.languages)} languages for news about video technology, transcripts and open data of ${n(m.parliaments)} parliaments in ${n(m.countries)} countries. The archive dates back to <strong>${oldest}</strong>.`;
  }

  function renderControls() {
    const f = state.filters;
    el('searchInput').value = f.q;
    el('regionSelect').value = f.region;
    picker.options(pickerOptions());
    el('parliamentInput').value = pickerLabel(f.code);
    el('parliamentClear').hidden = !f.code;
    el('sortSelect').value = f.sort;
    for (const [chips, chosen] of [['topicChips', f.topics], ['typeChips', f.types]]) {
      el(chips).querySelectorAll('button').forEach(btn => {
        const on = chosen.has(btn.dataset.value);
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
    }
    el('viewToggle').querySelectorAll('.view-btn').forEach(btn => {
      const on = btn.dataset.view === state.view;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function update({ controls = true } = {}) {
    applyFilters();
    writeAddress();
    if (controls) renderControls();
    renderSummary();
    renderFacets();
    renderYears();
    renderList();
  }

  // ---------- Parliament picker ----------

  // The searchable list of the parliaments is the picker of site.js (OPTV.parliamentPicker), as in the dialog of the RSS feeds
  let picker;

  const pickerLabel = code => parliamentName(code, state.parliaments);

  // All parliaments that have updates, or those of the chosen region, among which the updates that concern no single parliament are not
  function pickerOptions() {
    const { region } = state.filters;
    const codes = [...state.codes].filter(code => !region || inRegion(code, region));
    const options = parliamentOptions(codes, state.parliaments).filter(option => !region || option.value !== GLOBAL);
    return [{ value: '', label: 'All parliaments', search: '' }, ...options];
  }

  function bindPicker() {
    picker = parliamentPicker({
      input: el('parliamentInput'),
      list: el('parliamentList'),
      clear: el('parliamentClear'),
      value: () => state.filters.code,
      label: pickerLabel,
      choose: value => {
        setParliament(value);
        update();
      },
      placeholder: 'All parliaments',
    });
  }

  // ---------- Setup ----------

  function buildControls() {
    bindPicker();
    state.regions.forEach(region => el('regionSelect').add(new Option(region, region)));

    el('topicChips').innerHTML = state.topics.map(({ name, group }) =>
      `<button type="button" class="type-chip topic-${group}" data-value="${escapeHtml(name)}" aria-pressed="false">${escapeHtml(name)}</button>`
    ).join('');
    el('typeChips').innerHTML = state.types.map(type =>
      `<button type="button" class="type-chip update-type-${type.toLowerCase()}" data-value="${type}" aria-pressed="false">${type}</button>`
    ).join('');

    // The slider: both handles step through the years. The first stands on the left edge of its year's column and the second on the right edge, so the two are a column apart when they choose the same year; the styles place them by the number of years
    for (const input of [el('fromInput'), el('toInput')]) {
      input.min = state.years[0];
      input.max = state.years[state.years.length - 1];
    }
    el('years').style.setProperty('--years', state.years.length);
  }

  function bindControls() {
    const f = state.filters;
    let timer;
    el('searchInput').addEventListener('input', e => {
      clearTimeout(timer);
      timer = setTimeout(() => { f.q = e.target.value.trim(); update({ controls: false }); }, 200);
    });
    // A handle of the years: it stops at the other one. The slider follows at once, the list a moment later, and at once when the handle is let go
    let yearsTimer;
    [el('fromInput'), el('toInput')].forEach((input, isTo) => {
      input.addEventListener('input', () => {
        const [from, to] = period();
        const year = Number(input.value);
        if (isTo) setPeriod(from, Math.max(year, from));
        else setPeriod(Math.min(year, to), to);
        renderYears();
        clearTimeout(yearsTimer);
        yearsTimer = setTimeout(() => update({ controls: false }), 150);
      });
      input.addEventListener('change', () => { clearTimeout(yearsTimer); update({ controls: false }); });
    });
    // A click on a year's column shows that year alone, a click on the only year shown all years again
    el('yearsCols').addEventListener('click', e => {
      const col = e.target.closest('.years-col');
      if (!col) return;
      const year = Number(col.dataset.year);
      const [from, to] = period();
      if (from === year && to === year) setPeriod(0, 0);
      else setPeriod(year, year);
      update({ controls: false });
    });
    el('regionSelect').addEventListener('change', e => { setRegion(e.target.value); update(); });
    el('sortSelect').addEventListener('change', e => { f.sort = e.target.value; update(); });
    el('viewToggle').addEventListener('click', e => {
      const btn = e.target.closest('.view-btn');
      if (!btn || btn.dataset.view === state.view) return;
      state.view = btn.dataset.view;
      update();
    });
    // Choosing a topic or a type sets its filter, choosing the chosen one removes it
    const toggle = (chosen, value) => { if (!chosen.delete(value)) chosen.add(value); };
    for (const [chips, facet] of [['topicChips', 'topics'], ['typeChips', 'types']]) {
      el(chips).addEventListener('click', e => {
        const btn = e.target.closest('button[data-value]');
        if (!btn) return;
        toggle(f[facet], btn.dataset.value);
        update();
      });
    }
    // The × of a filter in the form switches that filter off (the region, the search words or the period; the parliament picker has its own). The × is gone then: the keyboard focus goes to the filter's field
    el('filterContent').addEventListener('click', e => {
      const btn = e.target.closest('[data-clear]');
      if (!btn) return;
      clearTimeout(timer);
      if (btn.dataset.clear === 'years') setPeriod(0, 0);
      else if (btn.dataset.clear === 'region') setRegion('');
      else f.q = '';
      update();
      btn.closest('[data-filter-box]').querySelector('input, select')?.focus();
    });
    // The × of the line that names the chosen parliament removes that filter and keeps the others; with a modifier key it opens as a link. The line is gone then: the keyboard focus goes to the view toggle, since the field of the parliaments would open its list
    el('updatesContext').addEventListener('click', e => {
      if (!e.target.closest('.filter-clear') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      f.code = '';
      update();
      el('viewToggle').querySelector(`[data-view="${state.view}"]`)?.focus({ preventScroll: true });
    });
    el('resetFilters').addEventListener('click', () => {
      Object.assign(f, { q: '', topics: new Set(), types: new Set(), region: '', code: '', from: '', to: '' });
      update();
    });

    // Sidebar: the question mark of a topic or type opens what it means, and the next click or tap on it, one elsewhere and Escape close it
    const closeHelp = except => document.querySelectorAll('.facet-item.help-open').forEach(item => {
      if (item === except) return;
      item.classList.remove('help-open');
      item.querySelector('.facet-help').setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', e => { if (!e.target.closest('.facet-help')) closeHelp(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeHelp(); });
    el('updatesSidebar').addEventListener('click', e => {
      const help = e.target.closest('.facet-help');
      if (help) {
        const item = help.closest('.facet-item');
        closeHelp(item);
        help.setAttribute('aria-expanded', String(item.classList.toggle('help-open')));
        return;
      }
      const row = e.target.closest('.facet-row');
      if (!row) return;
      const { facet, value } = row.dataset;
      toggle(facet === 'topic' ? f.topics : f.types, value);
      update();
      // The rows were drawn anew: give the keyboard focus back to the chosen one
      const again = [...el('updatesSidebar').querySelectorAll('.facet-row')].find(r => r.dataset.facet === facet && r.dataset.value === value);
      if (again) again.focus({ preventScroll: true });
    });

    // A code badge on a card or in a row filters by its parliament; with a modifier key it opens as a link. site.js unfolds "+N more" and the text of a card. A row of the list opens to its text and sources, also with Enter or the space bar. The cards of the timeline, and the card it opens, have the same badges
    for (const box of [el('updatesList'), el('updatesRows'), el('updatesTimeline')]) {
      box.addEventListener('click', e => {
        const badge = e.target.closest('a.update-code');
        if (badge) {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          setParliament(badge.dataset.code);
          update();
          if (state.view !== 'timeline') window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const row = e.target.closest('.update-row');
        if (row && !e.target.closest('a')) openRow(row);
      });
    }
    el('updatesRows').addEventListener('keydown', e => {
      if ((e.key !== 'Enter' && e.key !== ' ') || !e.target.classList.contains('update-row')) return;
      e.preventDefault();
      openRow(e.target);
    });

    // Phones: the filters fold behind the Filters button, the text on what the updates come from behind the About button
    [['filterToggle', 'filterContent'], ['aboutToggle', 'aboutContent']].forEach(([toggleId, contentId]) => {
      const toggle = el(toggleId), content = el(contentId);
      toggle.addEventListener('click', () => {
        const open = content.classList.toggle('open');
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
      });
      PHONE_LAYOUT.addEventListener('change', () => {
        content.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // The list grows as its end comes into view
    new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) renderMore();
    }, { rootMargin: '600px' }).observe(el('listSentinel'));

    // The cards follow the width of the list: a card of two columns where the list has two or more, and the place where a text is cut. Once the size of the window has settled, the cells are ordered and the cut texts are found again
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.view !== 'grid') return;
        packUpdates(el('updatesList'), { done: state.rendered >= state.filtered.length });
        cutTexts(el('updatesList'), { all: true });
      }, 150);
    });

    window.addEventListener('hashchange', showTarget);
    window.addEventListener('popstate', () => { readAddress(); applyFilters(); renderControls(); renderSummary(); renderFacets(); renderYears(); renderList(); showTarget(); });
  }

  // The entry named after # in the address: add the entries before it to the list, scroll to it and mark it; the timeline brings it to its middle
  function showTarget() {
    document.querySelectorAll('.update-target').forEach(node => node.classList.remove('update-target'));
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const index = state.filtered.findIndex(entry => entry.id === id);
    if (index === -1) return;
    if (state.view === 'timeline') {
      OPTVTimeline.goTo(id);
      return;
    }
    if (index >= state.rendered) renderMore(index + BATCH);
    const node = document.getElementById(id);
    node.classList.add('update-target');
    if (state.view === 'list') {
      openRow(node, true);
      node.scrollIntoView({ block: 'start' });
      return;
    }
    // The entry was asked for: all of its text shows
    const expand = node.querySelector('.update-expand');
    if (expand && !node.classList.contains('open')) expand.click();
    // Its month is in view above it (initMonths)
    node.scrollIntoView({ block: 'start' });
  }

  async function init() {
    // The updates the page arrived with already show how long ago they were: the page does it as soon as their list is read, before it shows the list (scripts/pages/updates.html)
    // The links written into the page are relative to its address, whose folder changes with the parliament chosen: fix what they lead to
    document.querySelectorAll('a[href]').forEach(a => { a.href = a.href; });
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) state.canonical = canonical.href.replace(/updates\/.*$/, 'updates/');
    try {
      const data = await loadJSON('news.json');
      state.entries = data.entries;
      state.parliaments = data.parliaments;
      state.regions = data.regions;
      state.codes = new Set(data.entries.flatMap(entry => entry.codes));
      state.types = data.types;
      state.topics = data.topics;
      const years = data.entries.map(yearOf);
      const oldest = Math.min(...years), newest = Math.max(...years);
      state.years = Array.from({ length: newest - oldest + 1 }, (_, i) => oldest + i);
      state.monitoring = data.monitoring;
    } catch (err) {
      // The updates of the page are in place; what is missing is the data for the filters and for the updates that follow
      console.error('Failed to load the updates:', err);
      el('loading').textContent = 'The filters and further updates could not be loaded. Please reload the page.';
      el('loading').hidden = false;
      OPTV.ready();
      return;
    }
    buildControls();
    initMonths();
    renderAbout(state.monitoring);
    bindControls();
    readAddress();
    update();
    showTarget();
    // The filters and the counts waited for the data (data-await), with their room kept; the updates of the page showed at once
    OPTV.ready();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
