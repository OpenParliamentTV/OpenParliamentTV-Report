/* ================================================================
   Updates page — updates.js
   Shows the news entries of db/news.json (built by scripts/build_report.py) as cards, newest first, with a keyword search and filters by parliament, type and date range. On wide screens a sidebar says what the news scans monitor (the figures of db/news.json) and lists the types with the number of updates each would show; choosing one sets the filter. The filters are part of the address (/updates/?code=DE-BY&type=New,Changed&q=api&from=2024&to=2025), so a filtered list can be linked, and #ID points to one entry.
   ================================================================ */

(() => {
  const { loadJSON, escapeHtml, root } = OPTV;

  const BATCH = 50;              // entries added to the page at a time
  const MAX_CODES = 6;           // parliaments shown on an entry before "+N more"
  const GLOBAL = 'Global';       // value of the parliament filter for entries without a parliament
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
    types: [],
    filters: { q: '', types: new Set(), code: '', from: '', to: '', sort: 'new' },
    filtered: [],
    counts: { types: {} },
    rendered: 0,
    lastGroup: null,
  };

  const el = id => document.getElementById(id);

  // ---------- Dates ----------

  // An entry is dated to the day, the month or the year. First and last day of what its date covers, as YYYY-MM-DD
  function dateSpan(date) {
    if (date.length === 4) return [`${date}-01-01`, `${date}-12-31`];
    if (date.length === 7) return [`${date}-01`, `${date}-${lastDay(date)}`];
    return [date, date];
  }

  function lastDay(month) {
    const [y, m] = month.split('-').map(Number);
    return String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0');
  }

  // A from or to value of the address (YYYY, YYYY-MM or YYYY-MM-DD) as a full date, '' if it is none
  function fullDate(value, end) {
    if (!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(value || '')) return '';
    const span = dateSpan(value);
    return end ? span[1] : span[0];
  }

  function monthHeading(key) {
    if (key.length === 4) return key;
    const [y, m] = key.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  // ---------- Filters ----------

  const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Everything the keyword search looks at, built when an entry is searched for the first time
  function haystack(entry) {
    if (!entry.search) {
      const names = entry.codes.map(code => {
        const p = state.parliaments[code];
        return p ? `${code} ${p.name} ${p.country}` : code;
      });
      entry.search = fold([entry.title, entry.text, entry.type, entry.date, ...names, ...entry.sources.map(s => s.label)].join(' '));
    }
    return entry.search;
  }

  function readAddress() {
    const params = new URLSearchParams(location.search);
    const f = state.filters;
    f.q = (params.get('q') || '').trim();
    f.types = new Set((params.get('type') || '').split(',').filter(t => state.types.includes(t)));
    const code = params.get('code') || '';
    f.code = code === GLOBAL || state.parliaments[code] ? code : '';
    f.from = fullDate(params.get('from'), false);
    f.to = fullDate(params.get('to'), true);
    f.sort = params.get('sort') === 'old' ? 'old' : 'new';
  }

  function writeAddress() {
    const f = state.filters;
    const params = new URLSearchParams();
    if (f.code) params.set('code', f.code);
    if (f.types.size) params.set('type', state.types.filter(t => f.types.has(t)).join(','));
    if (f.q) params.set('q', f.q);
    if (f.from) params.set('from', f.from);
    if (f.to) params.set('to', f.to);
    if (f.sort === 'old') params.set('sort', 'old');
    const query = params.toString().replace(/%2C/g, ',');
    history.replaceState(null, '', location.pathname + (query ? `?${query}` : '') + location.hash);
  }

  // One pass over all entries: those that pass every filter, and for the sidebar the number of entries per type that pass all the other filters, so each number says what choosing that type would show
  function applyFilters() {
    const f = state.filters;
    const terms = fold(f.q).split(/\s+/).filter(Boolean);
    const counts = { types: {} };
    const add = (bucket, key) => { bucket[key] = (bucket[key] || 0) + 1; };
    const result = [];
    for (const entry of state.entries) {
      if (!terms.every(term => haystack(entry).includes(term))) continue;
      const type = !f.types.size || f.types.has(entry.type);
      const code = !f.code || (f.code === GLOBAL ? !entry.codes.length : entry.codes.includes(f.code));
      let date = true;
      if (f.from || f.to) {
        const [start, end] = dateSpan(entry.date);
        date = !(f.from && end < f.from) && !(f.to && start > f.to);
      }
      if (code && date) add(counts.types, entry.type);
      if (type && code && date) result.push(entry);
    }
    state.counts = counts;
    state.filtered = f.sort === 'old' ? result.reverse() : result;
  }

  function activeFilterCount() {
    const f = state.filters;
    return (f.q ? 1 : 0) + f.types.size + (f.code ? 1 : 0) + (f.from ? 1 : 0) + (f.to ? 1 : 0);
  }

  // ---------- Rendering ----------

  function parliamentLabel(code) {
    if (code === GLOBAL) return 'Global (no single parliament)';
    const p = state.parliaments[code];
    return p ? `${p.name} (${code})` : code;
  }

  // A parliament's name, with its country where the name does not say it ("People's Majlis, Maldives")
  function nameWithCountry(p) {
    return p.name.includes(p.country) ? p.name : `${p.name}, ${p.country}`;
  }

  // The parliaments of an entry as code badges; choosing one filters the list by it
  function codesHtml(entry) {
    const chip = code => {
      const p = state.parliaments[code];
      const title = code === GLOBAL ? 'Show only the updates that concern no single parliament' : `Show only the updates concerning ${p ? nameWithCountry(p) : code}`;
      return `<a class="type-badge update-code" href="?code=${encodeURIComponent(code)}" data-code="${escapeHtml(code)}" title="${escapeHtml(title)}">${escapeHtml(code)}</a>`;
    };
    if (!entry.codes.length) return chip(GLOBAL);
    if (entry.codes.length === 1) {
      const p = state.parliaments[entry.codes[0]];
      return chip(entry.codes[0]) + (p ? `<span class="update-parliament">${escapeHtml(nameWithCountry(p))}</span>` : '');
    }
    if (entry.codes.length <= MAX_CODES) return entry.codes.map(chip).join('');
    // The selected parliament is always among the ones shown
    const selected = state.filters.code;
    const codes = entry.codes.includes(selected) ? [selected, ...entry.codes.filter(code => code !== selected)] : entry.codes;
    const shown = codes.slice(0, MAX_CODES - 1).map(chip).join('');
    const rest = codes.slice(MAX_CODES - 1);
    return `${shown}<button type="button" class="type-badge update-more" aria-expanded="false">+${rest.length} more</button>`
      + `<span class="update-codes-rest" hidden>${rest.map(chip).join('')}</span>`;
  }

  function entryHtml(entry) {
    const text = escapeHtml(entry.text).replace(/`([^`]+)`/g, '<code>$1</code>');
    // One source per line below the label, each with the icon of an external page
    const sources = entry.sources
      .map(s => `<span class="update-source"><span class="icon-link-ext" aria-hidden="true"></span><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a></span>`)
      .join('');
    return `<article class="update" id="${escapeHtml(entry.id)}">
      <div class="update-meta">
        <time datetime="${entry.date}">${entry.date}</time>
        <span class="update-type update-type-${entry.type.toLowerCase()}">${entry.type}</span>
        <span class="update-codes">${codesHtml(entry)}</span>
      </div>
      <h3 class="update-title"><a href="#${escapeHtml(entry.id)}">${escapeHtml(entry.title)}</a></h3>
      <p class="update-text">${text}</p>
      <p class="update-sources"><span class="update-sources-label">${entry.sources.length > 1 ? 'Sources' : 'Source'}:</span>${sources}</p>
    </article>`;
  }

  // Add the next entries to the list, with a heading where a new month (or a year without months) starts
  function renderMore(upTo = state.rendered + BATCH) {
    const end = Math.min(upTo, state.filtered.length);
    let html = '';
    for (let i = state.rendered; i < end; i++) {
      const entry = state.filtered[i];
      const group = entry.date.slice(0, 7);
      if (group !== state.lastGroup) {
        html += `<h2 class="updates-group">${monthHeading(group)}</h2>`;
        state.lastGroup = group;
      }
      html += entryHtml(entry);
    }
    el('updatesList').insertAdjacentHTML('beforeend', html);
    state.rendered = end;
    el('listSentinel').hidden = state.rendered >= state.filtered.length;
  }

  function renderList() {
    el('updatesList').innerHTML = '';
    state.rendered = 0;
    state.lastGroup = null;
    renderMore();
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

    const chips = [];
    if (f.code) chips.push(['code', '', parliamentLabel(f.code)]);
    state.types.filter(t => f.types.has(t)).forEach(t => chips.push(['type', t, t]));
    if (f.q) chips.push(['q', '', `“${f.q}”`]);
    if (f.from) chips.push(['from', '', `from ${f.from}`]);
    if (f.to) chips.push(['to', '', `to ${f.to}`]);
    el('activeChips').innerHTML = chips.map(([key, value, label]) =>
      `<span class="active-chip">${escapeHtml(label)}<button type="button" class="chip-remove" data-key="${key}" data-value="${escapeHtml(value)}" aria-label="Remove filter ${escapeHtml(label)}">&times;</button></span>`
    ).join('');
    el('resetFilters').disabled = !activeFilterCount();

    // With a parliament selected, the page says so and links to its profile
    const context = el('updatesContext');
    const p = state.parliaments[f.code];
    context.hidden = !p;
    if (p) {
      context.innerHTML = `<span>Updates concerning <strong>${escapeHtml(p.name)}</strong> (${escapeHtml(p.country)}).</span>`
        + `<a class="btn-link" href="${root}explore/#${encodeURIComponent(f.code)}"><span class="icon-right-open-big" aria-hidden="true"></span>Open the profile</a>`;
    }
  }

  // A category of the sidebar: its name, its number of updates as a bar and a figure. Choosing it sets the filter, choosing it again removes it
  function facetRow({ facet, value, label, note, count, max, on }) {
    return `<button type="button" class="facet-row${on ? ' active' : ''}" data-facet="${facet}" data-value="${escapeHtml(value)}" aria-pressed="${on}"${count || on ? '' : ' disabled'}>
      <span class="facet-label">${label}</span>
      <span class="facet-bar"><span style="width: ${max ? count / max * 100 : 0}%"></span></span>
      <span class="facet-count">${count.toLocaleString('en-GB')}</span>
      ${note ? `<span class="facet-note">${escapeHtml(note)}</span>` : ''}
    </button>`;
  }

  function renderFacets() {
    const f = state.filters, c = state.counts;
    const maxOf = bucket => Math.max(0, ...Object.values(bucket));

    const max = maxOf(c.types);
    el('facetTypes').innerHTML = state.types.map(type => facetRow({
      facet: 'type', value: type, note: TYPE_NOTES[type], count: c.types[type] || 0, max, on: f.types.has(type),
      label: `<span class="update-type update-type-${type.toLowerCase()}">${type}</span>`,
    })).join('');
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
    about.innerHTML = `We automatically monitor ${n(m.feeds)} feeds, ${n(m.pages)} web pages and ${n(m.searches)} search queries in ${n(m.languages)} languages for news about videos, live streams, transcripts, proceedings and open data of ${n(m.parliaments)} parliaments in ${n(m.countries)} countries since <strong>${oldest}</strong>.`;
  }

  function renderControls() {
    const f = state.filters;
    el('searchInput').value = f.q;
    el('parliamentInput').value = pickerLabel(f.code);
    el('parliamentClear').hidden = !f.code;
    el('fromInput').value = f.from;
    el('toInput').value = f.to;
    el('sortSelect').value = f.sort;
    el('typeChips').querySelectorAll('button').forEach(btn => {
      const on = f.types.has(btn.dataset.type);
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
    renderList();
  }

  // ---------- Parliament picker ----------

  // A text field that filters the list of parliaments as you type (the combobox pattern of WAI-ARIA): the arrow keys move through the list, Enter chooses, Escape closes it and gives back the chosen parliament
  const picker = { options: [], shown: [], active: -1 };

  function pickerLabel(code) {
    if (!code) return '';
    if (code === GLOBAL) return 'Global (no single parliament)';
    const p = state.parliaments[code];
    return p ? `${p.country} · ${p.name} (${code})` : code;
  }

  function renderPicker() {
    const input = el('parliamentInput'), list = el('parliamentList');
    list.innerHTML = picker.shown.length
      ? picker.shown.map((o, i) => `<li class="combo-option${i === picker.active ? ' active' : ''}" id="parliamentOption${i}" role="option" data-index="${i}" aria-selected="${o.value === state.filters.code}">${escapeHtml(o.label)}</li>`).join('')
      : '<li class="combo-empty" role="presentation">No parliament matches</li>';
    if (picker.active >= 0) {
      input.setAttribute('aria-activedescendant', `parliamentOption${picker.active}`);
      list.children[picker.active].scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  // Show the options that contain every word typed; with nothing typed, all of them with the chosen one marked
  function openPicker(text = '') {
    const terms = fold(text).split(/\s+/).filter(Boolean);
    picker.shown = terms.length ? picker.options.filter(o => o.value && terms.every(term => o.search.includes(term))) : picker.options;
    picker.active = terms.length ? (picker.shown.length ? 0 : -1) : Math.max(0, picker.shown.findIndex(o => o.value === state.filters.code));
    el('parliamentList').hidden = false;
    el('parliamentInput').setAttribute('aria-expanded', 'true');
    renderPicker();
  }

  function closePicker() {
    const input = el('parliamentInput');
    el('parliamentList').hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    picker.active = -1;
    input.value = pickerLabel(state.filters.code);
  }

  function choose(value) {
    state.filters.code = value;
    closePicker();
    update();
  }

  function bindPicker() {
    const input = el('parliamentInput'), list = el('parliamentList');
    const isOpen = () => !list.hidden;
    // Opening the list empties the field for a new search; the list marks the chosen parliament, and leaving the field or Escape gives its name back
    const reopen = () => {
      input.value = '';
      openPicker();
    };
    input.addEventListener('focus', () => {
      input.placeholder = 'Search parliaments';
      reopen();
    });
    input.addEventListener('mousedown', () => {
      if (document.activeElement === input && !isOpen()) reopen();
    });
    input.addEventListener('blur', () => {
      input.placeholder = 'All parliaments';
      closePicker();
    });
    input.addEventListener('input', () => openPicker(input.value));
    input.addEventListener('keydown', e => {
      const last = picker.shown.length - 1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen()) return reopen();
        if (last < 0) return;
        picker.active = e.key === 'ArrowDown' ? Math.min(picker.active + 1, last) : Math.max(picker.active - 1, 0);
        renderPicker();
      } else if (e.key === 'Enter' && isOpen()) {
        e.preventDefault();
        if (picker.active >= 0) choose(picker.shown[picker.active].value);
      } else if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        closePicker();
      } else if (!isOpen() && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        // Typing into the closed field starts a new search, not one that ends in the chosen name
        input.value = '';
      }
    });
    // A press on the list keeps the focus in the field, so the field does not close the list before the choice
    list.addEventListener('mousedown', e => e.preventDefault());
    list.addEventListener('click', e => {
      const option = e.target.closest('.combo-option');
      if (option) choose(picker.shown[Number(option.dataset.index)].value);
    });
    el('parliamentClear').addEventListener('mousedown', e => e.preventDefault());
    el('parliamentClear').addEventListener('click', () => choose(''));
  }

  // ---------- Setup ----------

  function buildControls() {
    const counts = {};
    for (const entry of state.entries) for (const code of entry.codes) counts[code] = (counts[code] || 0) + 1;
    const codes = Object.keys(counts).sort((a, b) => {
      const pa = state.parliaments[a], pb = state.parliaments[b];
      return pa.country.localeCompare(pb.country) || a.localeCompare(b);
    });
    picker.options = [
      { value: '', label: 'All parliaments', search: '' },
      { value: GLOBAL, label: pickerLabel(GLOBAL), search: fold('global no single parliament') },
      ...codes.map(code => {
        const p = state.parliaments[code];
        return { value: code, label: pickerLabel(code), search: fold(`${p.country} ${p.name} ${code}`) };
      }),
    ];

    el('typeChips').innerHTML = state.types.map(type =>
      `<button type="button" class="type-chip update-type-${type.toLowerCase()}" data-type="${type}" aria-pressed="false">${type}</button>`
    ).join('');

    const oldest = state.entries[state.entries.length - 1].date.slice(0, 4);
    const newest = state.entries[0].date.slice(0, 4);
    for (const input of [el('fromInput'), el('toInput')]) {
      input.min = `${oldest}-01-01`;
      input.max = `${newest}-12-31`;
    }
  }

  function bindControls() {
    const f = state.filters;
    let timer;
    el('searchInput').addEventListener('input', e => {
      clearTimeout(timer);
      timer = setTimeout(() => { f.q = e.target.value.trim(); update({ controls: false }); }, 200);
    });
    bindPicker();
    el('fromInput').addEventListener('change', e => { f.from = fullDate(e.target.value, false); update({ controls: false }); });
    el('toInput').addEventListener('change', e => { f.to = fullDate(e.target.value, true); update({ controls: false }); });
    el('sortSelect').addEventListener('change', e => { f.sort = e.target.value; update(); });
    el('typeChips').addEventListener('click', e => {
      const btn = e.target.closest('button[data-type]');
      if (!btn) return;
      if (!f.types.delete(btn.dataset.type)) f.types.add(btn.dataset.type);
      update();
    });
    el('activeChips').addEventListener('click', e => {
      const btn = e.target.closest('.chip-remove');
      if (!btn) return;
      if (btn.dataset.key === 'type') f.types.delete(btn.dataset.value);
      else f[btn.dataset.key] = '';
      update();
    });
    el('resetFilters').addEventListener('click', () => {
      Object.assign(f, { q: '', types: new Set(), code: '', from: '', to: '' });
      update();
    });

    // Sidebar: choosing a type sets its filter, choosing the chosen one removes it
    el('updatesSidebar').addEventListener('click', e => {
      const row = e.target.closest('.facet-row');
      if (!row) return;
      const { facet, value } = row.dataset;
      if (!f.types.delete(value)) f.types.add(value);
      update();
      // The rows were drawn anew: give the keyboard focus back to the chosen one
      const again = [...el('updatesSidebar').querySelectorAll('.facet-row')].find(r => r.dataset.facet === facet && r.dataset.value === value);
      if (again) again.focus({ preventScroll: true });
    });

    // "+N more" on an entry that concerns many parliaments
    el('updatesList').addEventListener('click', e => {
      // A code badge filters by its parliament; with a modifier key it opens as a link
      const badge = e.target.closest('a.update-code');
      if (badge && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
        e.preventDefault();
        f.code = badge.dataset.code;
        update();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const more = e.target.closest('.update-more');
      if (!more) return;
      more.nextElementSibling.hidden = false;
      more.remove();
    });

    // Phones: the filters fold behind the Filters button
    const toggle = el('filterToggle'), content = el('filterContent');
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

    // The list grows as its end comes into view
    new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) renderMore();
    }, { rootMargin: '600px' }).observe(el('listSentinel'));

    window.addEventListener('hashchange', showTarget);
    window.addEventListener('popstate', () => { readAddress(); applyFilters(); renderControls(); renderSummary(); renderFacets(); renderList(); showTarget(); });
  }

  // The entry named after # in the address: add the entries before it to the list, scroll to it and mark it
  function showTarget() {
    document.querySelectorAll('.update-target').forEach(node => node.classList.remove('update-target'));
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const index = state.filtered.findIndex(entry => entry.id === id);
    if (index === -1) return;
    if (index >= state.rendered) renderMore(index + BATCH);
    const node = document.getElementById(id);
    node.classList.add('update-target');
    node.scrollIntoView({ block: 'start' });
  }

  async function init() {
    try {
      const data = await loadJSON('news.json');
      state.entries = data.entries;
      state.parliaments = data.parliaments;
      state.types = data.types;
      state.monitoring = data.monitoring;
    } catch (err) {
      console.error('Failed to load the updates:', err);
      el('loading').textContent = 'Failed to load the updates. Please reload the page.';
      return;
    }
    el('loading').hidden = true;
    buildControls();
    renderAbout(state.monitoring);
    bindControls();
    readAddress();
    update();
    showTarget();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
