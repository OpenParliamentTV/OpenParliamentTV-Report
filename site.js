/* ================================================================
   Shared page behavior — site.js
   Dark mode, the responsive main menu and the visitor statistics for every page (Intro, Report, Findings, Background, Updates), the fade-in of the parts a page draws from its data, the update cards of the Updates page and of the latest updates on the Intro page, the dialog of the RSS feeds, and the How to cite tab of the Report sidebar. Loaded in <head>, before anything of the page is drawn: the saved dark mode is set on <html> before the first paint, so a page arrives dark and does not flash light when switching.
   ================================================================ */

// Scripts run: what a page shows only without them (the plain table of parliaments on the Report page) is hidden from the first paint on
document.documentElement.classList.add('js');

// What every page script shares. root is the address of the site's folder, taken from this script's own address, so a page in a subfolder finds the data without knowing how deep it is. loadJSON reads a file of the data folder db/ (built by scripts/build_report.py) and asks the server each time whether it has changed, so a new build shows at once. updateCard draws an update as a card, the same on every page, imageLink the image of an update, and updateCell the card in its cell of the list of the Updates page. parliamentPicker runs the searchable list of parliaments of the Updates and the Findings page and of the dialog of the RSS feeds, parliamentOptions and parliamentName are its entries for the parliaments that have updates. relativeDates shows the dates of update cards as the time since then ("2d ago"); cutTexts gives a card whose text is cut the button that shows all of it, and packUpdates orders the cells of the list so that a card of two columns leaves no hole in a row.
window.OPTV = (() => {
  const root = new URL('.', document.currentScript.src).href;
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const GLOBAL = 'Global';  // the parliament value of the updates that concern no single parliament
  const MAX_CODES = 6;      // parliaments shown on an update before "+N more"
  const WIDE_TEXT = 200;    // an update across parliaments with a longer text is two columns wide: a text up to this length fits in the four lines of a card (scripts/site_pages.py)

  const escapeHtml = text => String(text ?? '').replace(/[&<>"']/g, c => ESCAPES[c]);

  // The folder of the updates concerning one parliament (/updates/{CODE}/), or concerning none (/updates/global/)
  const codeFolder = code => (code === GLOBAL ? 'global' : encodeURIComponent(code));

  // The parliaments of an update as code badges, each linked to the page of the updates concerning it; a single one with its label:
  // the name, followed by the country where the name does not say it ("People's Majlis, Maldives"), as the build writes it
  function codesHtml(entry, parliaments, page, selected) {
    const chip = (code) => {
      const p = parliaments[code];
      const title = code === GLOBAL ? 'Show only the updates that concern no single parliament' : `Show only the updates concerning ${p ? p.label : code}`;
      return `<a class="type-badge update-code" href="${page}${codeFolder(code)}/" data-code="${escapeHtml(code)}" title="${escapeHtml(title)}">${escapeHtml(code)}</a>`;
    };
    if (!entry.codes.length) return chip(GLOBAL);
    if (entry.codes.length === 1) {
      const p = parliaments[entry.codes[0]];
      return chip(entry.codes[0]) + (p ? `<span class="update-parliament">${escapeHtml(p.label)}</span>` : '');
    }
    if (entry.codes.length <= MAX_CODES) return entry.codes.map(chip).join('');
    // The selected parliament is always among the ones shown
    const codes = entry.codes.includes(selected) ? [selected, ...entry.codes.filter(code => code !== selected)] : entry.codes;
    const rest = codes.slice(MAX_CODES - 1);
    return codes.slice(0, MAX_CODES - 1).map(chip).join('')
      + `<button type="button" class="type-badge update-more" aria-expanded="false">+${rest.length} more</button>`
      + `<span class="update-codes-rest" hidden>${rest.map(chip).join('')}</span>`;
  }

  // The date of an update as the time since then: "today", "2d ago", "3w ago", "2mo ago", "1y ago", in calendar days from today in the reader's time zone. Only a date to the day, and not one in the future; with all false only a date of the current month (the Updates page), with all true any date (the latest updates of the Intro). null where the date stays as it is
  function relativeDate(date, { all = false } = {}) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    if (!m) return null;
    const now = new Date();
    if (!all && (Number(m[1]) !== now.getFullYear() || Number(m[2]) !== now.getMonth() + 1)) return null;
    const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))) / 86400000);
    if (days < 0) return null;
    if (days === 0) return 'today';
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
  }

  // The dates of the update cards in box that have not been seen yet, as relative dates where relativeDate gives one; the date itself stays in datetime and shows on pointing. Done here and not in updateCard, so that the cards stay those the build writes (the build cannot know the day they are read)
  function relativeDates(box, options) {
    box.querySelectorAll('.update-meta time[datetime]:not([data-relative])').forEach((time) => {
      time.dataset.relative = '';
      const text = relativeDate(time.dateTime, options);
      if (!text) return;
      time.title = time.dateTime;
      time.textContent = text;
    });
  }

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

  // Mark the search words (terms, folded) in box, on the Updates page and in the Related Projects: in the elements units selects (a card, a row), and there in the elements parts selects. Each unit remembers the words it was marked for (data-hits), so that it is marked once and marked anew when the words change
  function markHits(box, terms, { units, parts }) {
    const key = terms.join(' ');
    if (!key && !box.querySelector('[data-hits]')) return;
    for (const unit of box.querySelectorAll(units)) {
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
      for (const part of unit.querySelectorAll(parts)) {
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

  // The text of a card of the Updates page ends after four lines (style.css). A card whose text is cut gets a button after the text, which shows all of it and cuts it again (initUpdateCards); a card of two columns shows its whole text and gets none. The cards of box that were not looked at yet, or with all every card anew, after the width of the cards has changed. All cards are measured before any is changed, so the page is laid out once
  function cutTexts(box, { all = false } = {}) {
    const cards = [...box.querySelectorAll(all ? '.update' : '.update:not([data-cut])')].map((card) => {
      const text = card.querySelector('.update-text');
      return { card, text, cut: Boolean(text) && (card.classList.contains('open') || text.scrollHeight > text.clientHeight + 1) };
    });
    for (const { card, text, cut } of cards) {
      card.dataset.cut = '';
      const button = card.querySelector('.update-expand');
      if (cut && !button) text.insertAdjacentHTML('afterend', '<button type="button" class="update-expand" aria-expanded="false"><span>Show more</span><span class="icon-down-open" aria-hidden="true"></span></button>');
      if (!cut && button) button.remove();
    }
  }

  // The cells of the list of the Updates page, ordered so that no row has a hole. A cell of the class wide is two columns wide where the list has two or more (style.css). Where it would stand in the last column of a row, the next cell of its month that is not wide is moved before it, with the heading of the month if the wide cell holds it; where the month has none left, the cell gets the class narrow and is a card like the others. The order within a month can so differ from the order of the dates by a card or two.
  // The list is packed again as cells are added: done says that no more cells follow, without it a wide cell at the end of the list waits for the cells to come. What was packed is kept per list and taken back when the number of columns changes or the list holds other cells. Every cell keeps its place in the order of the dates (updateIndex)
  const packs = new WeakMap();

  function unpackUpdates(pack) {
    for (const { cell, before, heading, home } of pack.moves.reverse()) {
      if (cell.parentNode) cell.parentNode.insertBefore(cell, before && before.parentNode === cell.parentNode ? before : null);
      if (heading) home.prepend(heading);
    }
    pack.narrowed.forEach(cell => cell.classList.remove('narrow'));
  }

  function packUpdates(list, { done = true } = {}) {
    const template = getComputedStyle(list).gridTemplateColumns;
    const columns = template && template !== 'none' ? template.split(' ').length : 1;
    let pack = packs.get(list);
    if (pack && pack.first !== list.firstElementChild) pack = null;
    if (pack && pack.columns !== columns) {
      unpackUpdates(pack);
      pack = { ...pack, columns, at: 0, column: 0, moves: [], narrowed: [] };
    }
    if (!pack) pack = { first: list.firstElementChild, columns, at: 0, column: 0, count: 0, moves: [], narrowed: [] };
    packs.set(list, pack);
    [...list.children].forEach((cell) => {
      if (cell.updateIndex === undefined) cell.updateIndex = pack.count++;
    });
    const month = cell => cell.querySelector('time').dateTime.slice(0, 7);
    let cell = list.children[pack.at];
    while (cell) {
      let width = columns >= 2 && cell.classList.contains('wide') ? 2 : 1;
      if (width === 2 && pack.column === columns - 1) {
        let next = cell.nextElementSibling;
        while (next && month(next) === month(cell) && next.classList.contains('wide')) next = next.nextElementSibling;
        if (next && month(next) === month(cell)) {
          const heading = cell.querySelector(':scope > .updates-group');
          pack.moves.push({ cell: next, before: next.nextElementSibling, heading, home: cell });
          list.insertBefore(next, cell);
          if (heading) next.prepend(heading);
          pack.column = 0;
          pack.at += 1;
          continue;
        }
        if (!next && !done) break;
        cell.classList.add('narrow');
        pack.narrowed.push(cell);
        width = 1;
      }
      pack.column = (pack.column + width) % columns;
      pack.at += 1;
      cell = cell.nextElementSibling;
    }
  }

  // Text without accents and capitals, for a search that does not depend on them
  const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // A text field that filters a list of parliaments as you type (the combobox pattern of WAI-ARIA): the arrow keys move through the list, Enter chooses, Escape closes it and gives back the chosen parliament. input, list and clear are the elements of the control (.combo in style.css); value() is the chosen value, label(value) its text in the field, choose(value) takes a new choice; placeholder stands in the empty field while it is closed. The options are { value, label, search }, set with options(list): search is the folded text the typed words are looked for in, and an option without a value (the choice of none) shows only while nothing is typed. The page sets the text of the field and shows or hides the clear button whenever its value changes
  function parliamentPicker({ input, list, clear, value, label, choose, placeholder }) {
    const picker = { options: [], shown: [], active: -1 };
    const isOpen = () => !list.hidden;

    function render() {
      list.innerHTML = picker.shown.length
        ? picker.shown.map((o, i) => `<li class="combo-option${i === picker.active ? ' active' : ''}" id="${list.id}Option${i}" role="option" data-index="${i}" aria-selected="${o.value === value()}">${escapeHtml(o.label)}</li>`).join('')
        : '<li class="combo-empty" role="presentation">No parliament matches</li>';
      if (picker.active >= 0) {
        input.setAttribute('aria-activedescendant', `${list.id}Option${picker.active}`);
        list.children[picker.active].scrollIntoView({ block: 'nearest' });
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    }

    // Show the options that contain every word typed; with nothing typed, all of them with the chosen one marked
    function open(text = '') {
      const terms = fold(text).split(/\s+/).filter(Boolean);
      picker.shown = terms.length ? picker.options.filter(o => o.value && terms.every(term => o.search.includes(term))) : picker.options;
      picker.active = terms.length ? (picker.shown.length ? 0 : -1) : Math.max(0, picker.shown.findIndex(o => o.value === value()));
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      render();
    }

    function close() {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      picker.active = -1;
      input.value = label(value());
    }

    function pick(chosen) {
      choose(chosen);
      close();
    }

    // Opening the list empties the field for a new search; the list marks the chosen parliament, and leaving the field or Escape gives its name back
    const reopen = () => {
      input.value = '';
      open();
    };
    input.addEventListener('focus', () => {
      input.placeholder = 'Search parliaments';
      reopen();
    });
    input.addEventListener('mousedown', () => {
      if (document.activeElement === input && !isOpen()) reopen();
    });
    input.addEventListener('blur', () => {
      input.placeholder = placeholder;
      close();
    });
    input.addEventListener('input', () => open(input.value));
    input.addEventListener('keydown', e => {
      const last = picker.shown.length - 1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen()) return reopen();
        if (last < 0) return;
        picker.active = e.key === 'ArrowDown' ? Math.min(picker.active + 1, last) : Math.max(picker.active - 1, 0);
        render();
      } else if (e.key === 'Enter' && isOpen()) {
        e.preventDefault();
        if (picker.active >= 0) pick(picker.shown[picker.active].value);
      } else if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        close();
      } else if (!isOpen() && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        // Typing into the closed field starts a new search, not one that ends in the chosen name
        input.value = '';
      }
    });
    // A press on the list keeps the focus in the field, so the field does not close the list before the choice
    list.addEventListener('mousedown', e => e.preventDefault());
    list.addEventListener('click', e => {
      const option = e.target.closest('.combo-option');
      if (option) pick(picker.shown[Number(option.dataset.index)].value);
    });
    clear.addEventListener('mousedown', e => e.preventDefault());
    clear.addEventListener('click', () => pick(''));

    return { options(options) { picker.options = options; } };
  }

  // A parliament in the searchable list of those that have updates (Updates page, dialog of the RSS feeds), and the options of that list by country, after the one for the updates that concern no single parliament. parliaments holds the names by code
  function parliamentName(code, parliaments) {
    if (!code) return '';
    if (code === GLOBAL) return 'Global (no single parliament)';
    const p = parliaments[code];
    return p ? `${p.country} · ${p.parliament} (${code})` : code;
  }

  function parliamentOptions(codes, parliaments) {
    const sorted = [...codes].sort((a, b) => parliaments[a].country.localeCompare(parliaments[b].country) || a.localeCompare(b));
    return [
      { value: GLOBAL, label: parliamentName(GLOBAL), search: fold('global no single parliament') },
      ...sorted.map(code => {
        const p = parliaments[code];
        return { value: code, label: parliamentName(code, parliaments), search: fold(`${p.country} ${p.parliament} ${p.native_name || ''} ${code}`) };
      }),
    ];
  }

  // The image of an update, where it has one, as a link to the source it shows. The same link stands among the sources, so this one is left out of the reading and the tab order. The build writes the same (image_link in scripts/site_pages.py)
  function imageLink(entry, { page = `${root}updates/` } = {}) {
    const image = entry.image;
    return image ? `<a class="update-image" href="${escapeHtml(image.url)}" target="_blank" rel="noopener" title="${escapeHtml(image.label)}" aria-hidden="true" tabindex="-1" draggable="false"><img src="${page}../${image.src}" width="${image.width}" height="${image.height}" alt="" loading="lazy"></a>` : '';
  }

  // The foot of an update: its sources as buttons and, at the bottom right, a folder icon for each project the update concerns, which leads to the project on the page Related Projects, and the link icon that copies the address of the update, /updates/#{ID} (copyUpdateLink). On the cards and in the opened rows of the list. The build writes the same (update_foot in scripts/site_pages.py)
  function updateFoot(entry, { page = `${root}updates/` } = {}) {
    const sources = entry.sources
      .map(s => `<a class="btn-link update-source" href="${escapeHtml(s.url)}" target="_blank" rel="noopener"><span class="icon-link-ext" aria-hidden="true"></span><span class="update-source-label">${escapeHtml(s.label)}</span></a>`)
      .join('');
    const projects = (entry.projects || [])
      .map(p => `<a class="findings-copy-link update-project-link" href="${page}../${escapeHtml(p.path)}" title="Open this project in the Related Projects: ${escapeHtml(p.name)}" aria-label="Open the project ${escapeHtml(p.name)} in the Related Projects"><span class="icon-folder" aria-hidden="true"></span></a>`)
      .join('');
    return `<div class="update-foot"><div class="update-sources" role="group" aria-label="Sources">${sources}</div>${projects}<a class="findings-copy-link update-copy-link" href="${page}#${encodeURIComponent(entry.id)}" title="Copy link to this update" aria-label="Copy link to the update ${escapeHtml(entry.title)}"><span class="icon-link" aria-hidden="true"></span><span class="findings-copy-done" role="status"></span></a></div>`;
  }

  // The topics of an update as labels, each in the colour of its group, the main topic first: on the cards and in the rows of the list. The build writes the same (topic_labels in scripts/site_pages.py)
  function topicLabels(entry) {
    return `<span class="update-topics">${entry.topics.map((topic, i) => `<span class="update-topic topic-${entry.groups[i]}">${escapeHtml(topic)}</span>`).join('')}</span>`;
  }

  // An update as a card, on the pages of the Updates and in the latest updates of the Intro. The build writes the same card into the pages of the Updates (update_card in scripts/site_pages.py; scripts/check_render_parity.py compares the two), so a change here is a change there. page is the address of the Updates page, a code badge links to the updates of its parliament there. The title is no link. selected is the parliament filter, heading the level of the title. brief leaves out the text, the sources and the image, and its title is a link to the update on the Updates page (Intro). The class of the group of its main topic gives the card its colour, that of its border
  function updateCard(entry, parliaments, { page = `${root}updates/`, selected = '', heading = 'h3', brief = false } = {}) {
    let body = '';
    if (!brief) {
      const text = escapeHtml(entry.text).replace(/`([^`]+)`/g, '<code>$1</code>');
      body = `<p class="update-text">${text}</p>
        ${updateFoot(entry, { page })}`;
    }
    const name = escapeHtml(entry.title);
    const title = brief ? `<a href="${page}#${encodeURIComponent(entry.id)}">${name}</a>` : name;
    // An update with an image: the styles take its shape (width by height) from the card, so that nothing moves when it loads
    const image = brief ? '' : imageLink(entry, { page });
    const shape = image && ` style="--image-width:${entry.image.width};--image-height:${entry.image.height}"`;
    return `<article class="update topic-${entry.groups[0]}${image && ' has-image'}" id="${escapeHtml(entry.id)}"${shape}>${image && `\n        ${image}`}
        <div class="update-meta">
          <time datetime="${entry.date}">${entry.date}</time>
          <span class="update-type update-type-${entry.type.toLowerCase()}">${entry.type}</span>
          ${topicLabels(entry)}
          <span class="update-codes">${codesHtml(entry, parliaments, page, selected)}</span>
        </div>
        <${heading} class="update-title">${title}</${heading}>
        ${body}
      </article>`;
  }

  // An update in its cell of the list of the Updates page, as the build writes it (update_cell in scripts/site_pages.py; the parity check compares the two). heading is the heading of a month that starts with this update. With wide, the cell of an update that concerns several parliaments or none and whose text is longer than four lines of a card hold has the class wide (two columns, the whole text). wide is on for the list of all parliaments, and off on the page of a parliament and where every update of the list is such a one
  function updateCell(entry, parliaments, { page = `${root}updates/`, selected = '', heading = '', wide = false } = {}) {
    const columns = wide && entry.codes.length !== 1 && entry.text.length > WIDE_TEXT ? ' wide' : '';
    return `<div class="updates-cell${columns}">${heading}${updateCard(entry, parliaments, { page, selected })}</div>`;
  }

  return {
    root,
    GLOBAL,
    codeFolder,
    escapeHtml,
    fold,
    parliamentPicker,
    parliamentName,
    parliamentOptions,
    relativeDates,
    cutTexts,
    packUpdates,
    updateCard,
    topicLabels,
    imageLink,
    updateFoot,
    updateCell,
    markHits,
    async loadJSON(name) {
      const resp = await fetch(`${root}db/${name}`, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(`${name}: HTTP ${resp.status}`);
      return resp.json();
    },
  };
})();

// Visitor statistics with the Matomo of Open Parliament TV (stats.openparliament.tv, site 3), without cookies, as the data policy of openparliament.tv describes; the footer links to its opt-out. Only on the published site, so a local copy counts no visits
if (location.hostname === 'research.openparliament.tv') {
  const _paq = window._paq = window._paq || [];
  const u = 'https://stats.openparliament.tv/';
  _paq.push(['disableCookies']);
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);
  _paq.push(['setTrackerUrl', `${u}matomo.php`]);
  _paq.push(['setSiteId', '3']);
  const script = document.createElement('script');
  script.async = true;
  script.src = `${u}matomo.js`;
  document.head.append(script);
}

// Parts that a page script draws from data it loads first, or changes as soon as it runs, carry the attribute data-await: they stay invisible while they wait, with their room kept, and fade in once drawn (style.css), so that a page does not build up in jumps. The page script calls OPTV.ready() when it has drawn them, or when its data could not be loaded, and OPTV.ready(part) for a part that is done before the others; they show at the latest HOLD_MAX (below) after the page is parsed, should the data be slow or a script fail
OPTV.ready = (...parts) => {
  (parts.length ? parts : document.querySelectorAll('[data-await]')).forEach(part => part.classList.add('ready'));
};

// A page that changes its address and title without loading (a profile opened in the Report) counts as a visit of the new address
OPTV.pageView = () => {
  if (!window._paq) return;
  window._paq.push(['setCustomUrl', location.href]);
  window._paq.push(['setDocumentTitle', document.title]);
  window._paq.push(['trackPageView']);
};

// How to cite (the tab of the Report sidebar, drawn by app.js): today's date as the retrieval date in the elements of box marked data-cite-date, and the Copy buttons of the citation and the BibTeX
OPTV.initCitation = (box) => {
  const today = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const dates = {
    long: today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    iso: `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`,
  };
  box.querySelectorAll('[data-cite-date]').forEach((el) => {
    el.textContent = dates[el.dataset.citeDate];
  });

  box.querySelectorAll('[data-copy-target]').forEach((btn) => {
    const label = btn.textContent;
    let timer;
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      try {
        await navigator.clipboard.writeText(target.innerText.trim());
        btn.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(() => { btn.textContent = label; }, 1500);
      } catch {
        // No clipboard access (file:// or denied): select the text for Ctrl+C
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
  });
};

(() => {
  const DARKMODE_KEY = 'optv-darkmode';
  // The colour of the browser's bar on phones: the background of the header (--primary-bg-color in style.css) in either mode
  const THEME_COLOR = { light: '#ffffff', dark: '#36373f' };
  // The longest a part of a page waits for its data before it shows (data-await, OPTV.ready)
  const HOLD_MAX = 2000;
  // Keep in sync with the menu breakpoint in style.css
  const MOBILE_MENU_QUERY = window.matchMedia('(max-width: 1139px)');
  const page = document.documentElement;

  function setDarkMode(dark) {
    page.classList.toggle('darkmode', dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? THEME_COLOR.dark : THEME_COLOR.light);
  }

  // Before the first paint: this script stands in <head>
  if (localStorage.getItem(DARKMODE_KEY) === 'true') setDarkMode(true);

  // The button fades the colours from one mode to the other: theme-fade on <html> turns on the fade of the colours (style.css) for as long as it takes, and at no other time do they fade
  function initDarkModeButton() {
    const btn = document.querySelector('.darkmode-btn');
    let fading;
    btn.addEventListener('click', () => {
      page.classList.add('theme-fade');
      setDarkMode(!page.classList.contains('darkmode'));
      localStorage.setItem(DARKMODE_KEY, page.classList.contains('darkmode'));
      clearTimeout(fading);
      fading = setTimeout(() => page.classList.remove('theme-fade'), 500);
    });
  }

  function initMenu() {
    const nav = document.getElementById('mainNav');
    const toggle = document.getElementById('menuToggle');

    const isOpen = () => nav.classList.contains('open');
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    // A menu item with sub pages (.nav-group, as soon as it has more than one) shows their list under the pointer and with keyboard focus, which the styles do alone (style.css). A finger has neither: its first tap on the item opens the list (open), the second follows the link. Escape closes the list under the pointer or the focus (shut) until either has left the item or the pointer comes back. In the collapsed menu the sub pages are rows of the menu and need none of this
    const groups = [...nav.querySelectorAll('.nav-group')].filter(group => group.querySelectorAll('.nav-sublink').length > 1);
    groups.forEach(group => {
      const link = group.querySelector('.nav-link');
      const unshut = () => group.classList.remove('shut');
      let touched = false;
      link.addEventListener('pointerdown', (e) => { touched = e.pointerType === 'touch'; });
      link.addEventListener('click', (e) => {
        const opens = touched && !MOBILE_MENU_QUERY.matches && !group.classList.contains('open');
        touched = false;
        if (!opens) return;
        e.preventDefault();
        group.classList.add('open');
      });
      group.addEventListener('mouseenter', unshut);
      group.addEventListener('mouseleave', unshut);
      group.addEventListener('focusout', (e) => { if (!group.contains(e.relatedTarget)) unshut(); });
    });
    const closeGroups = (shut) => groups.forEach(group => {
      group.classList.remove('open');
      group.classList.toggle('shut', shut(group));
    });

    // Close on a click outside the menu, on Escape, and when the window
    // grows past the breakpoint
    document.addEventListener('click', (e) => {
      if (isOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
      groups.forEach(group => { if (!group.contains(e.target)) group.classList.remove('open'); });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeGroups(group => group.matches(':hover, :focus-within'));
      if (isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    MOBILE_MENU_QUERY.addEventListener('change', () => {
      setOpen(false);
      closeGroups(() => false);
    });
    // Leaving the page through the open menu or the open list of sub pages: they close first, so the picture of the page that fades into the next one (the view transition, style.css) shows them closed. A page that comes back from the browser's memory has its lists free again
    window.addEventListener('pageswap', () => {
      setOpen(false);
      closeGroups(() => true);
    });
    window.addEventListener('pageshow', () => closeGroups(() => false));
  }

  // Latest updates (Intro): the newest entries of the Updates page as its cards, by title without text and sources, each linked to its place there. Their titles are h4, below the h3 of the sidebar section. The sidebar waits for them (data-await), so that its other sections do not move down when they arrive
  async function initLatestUpdates() {
    const list = document.getElementById('latestUpdates');
    if (!list) return;
    const { loadJSON, updateCard, root } = window.OPTV;
    try {
      const { entries, parliaments } = await loadJSON('news-latest.json');
      list.innerHTML = entries.map(entry => updateCard(entry, parliaments, { page: `${root}updates/`, heading: 'h4', brief: true })).join('');
      window.OPTV.relativeDates(list, { all: true });
    } catch (err) {
      console.error('Failed to load the latest updates:', err);
      list.hidden = true;
    }
    window.OPTV.ready();
  }

  // A link icon copies an address, then shows a tick and a note for a moment. The address bar stays as it is. With a modifier key, from the menu of the browser and without scripts it is a plain link
  const copyTimers = new WeakMap();

  async function copyLink(link, address) {
    const [icon, done] = link.children;
    let copied = true;
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // No clipboard access (file:// or denied)
      copied = false;
    }
    icon.className = copied ? 'icon-ok' : 'icon-link';
    done.textContent = copied ? 'Link copied' : 'Link could not be copied';
    link.classList.add('copied');
    clearTimeout(copyTimers.get(link));
    copyTimers.set(link, setTimeout(() => {
      icon.className = 'icon-link';
      done.textContent = '';
      link.classList.remove('copied');
    }, copied ? 1500 : 3000));
  }

  // The link icon in the foot of an update copies the published address of the update
  function copyUpdateLink(link) {
    const canonical = document.querySelector('link[rel="canonical"]');
    const page = canonical ? canonical.href.replace(/updates\/.*$/, 'updates/') : link.href.split('#')[0];
    copyLink(link, page + link.hash);
  }

  // The link icon of an update (copyUpdateLink). "+N more" on an update card that concerns more parliaments than it shows (Updates, Intro): show the rest. "Show more" below a text that is cut (Updates, cutTexts): show all of it, and cut it again
  function initUpdateCards() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('.update-copy-link');
      if (link) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        copyUpdateLink(link);
        return;
      }
      const more = e.target.closest('.update-more');
      if (more) {
        more.nextElementSibling.hidden = false;
        more.remove();
        return;
      }
      const expand = e.target.closest('.update-expand');
      if (!expand) return;
      const open = expand.closest('.update').classList.toggle('open');
      expand.setAttribute('aria-expanded', String(open));
      expand.firstElementChild.textContent = open ? 'Show less' : 'Show more';
    });
  }

  // The RSS feeds: a link with the attribute data-feeds (the sidebars of the Intro and the Updates page, the footer of every page) opens a dialog with all feeds the build writes: that of all updates, one per topic and one per parliament, each with its address as a link and the icon that copies its published address. The dialog is made when it is first asked for, from db/feeds.json; on the page of a parliament it opens with that parliament chosen. Without scripts, with a modifier key and when the list of the feeds cannot be loaded, the link leads to the feed of all updates
  function initFeeds() {
    const { loadJSON, escapeHtml, root, GLOBAL, codeFolder, parliamentPicker, parliamentName, parliamentOptions } = window.OPTV;
    let dialog, loading;

    function create({ site, topics, parliaments }) {
      const line = (path, name, label, classes = '') => {
        const address = `${site}feeds/${path}`;
        return `<div class="feed-line${classes}">
          <a class="feed-link" href="${root}feeds/${path}" target="_blank" type="application/rss+xml">${label || escapeHtml(address.replace('https://', '')).replace(/\//g, '/<wbr>')}</a>
          <a class="findings-copy-link feed-copy-link" href="${root}feeds/${path}" data-address="${escapeHtml(address)}" title="Copy the address of this feed" aria-label="Copy the address of the feed: ${escapeHtml(name)}"><span class="icon-link" aria-hidden="true"></span><span class="findings-copy-done" role="status"></span></a>
        </div>`;
      };
      const box = document.createElement('dialog');
      box.className = 'feeds-dialog';
      box.setAttribute('aria-labelledby', 'feedsTitle');
      box.innerHTML = `
        <div class="feeds-head">
          <h2 id="feedsTitle">RSS feeds</h2>
          <button class="profile-close-btn" type="button" aria-label="Close the RSS feeds">&times;</button>
        </div>
        <div class="feeds-body">
          <p>Copy the address of a feed into your feed reader to get new updates there.</p>
          <h3>All updates</h3>
          ${line('updates.xml', 'All updates')}
          <h3>Per topic</h3>
          <div class="feeds-topics">${topics.map(({ key, name, group }) => line(`topics/${key}.xml`, name, `<span class="update-topic">${escapeHtml(name)}</span>`, ` topic-${group}`)).join('')}</div>
          <h3 id="feedsParliament">Per parliament</h3>
          <div class="combo">
            <input class="text-input combo-input" type="text" role="combobox" aria-labelledby="feedsParliament" aria-autocomplete="list" aria-expanded="false" aria-controls="feedsList" placeholder="Choose a parliament" autocomplete="off" spellcheck="false">
            <button class="combo-clear" type="button" aria-label="Choose no parliament" hidden>&times;</button>
            <ul class="combo-list" id="feedsList" role="listbox" aria-label="Parliaments" hidden></ul>
          </div>
          <div class="feeds-chosen"></div>
        </div>`;
      document.body.append(box);

      let code = '';
      const input = box.querySelector('.combo-input'), clear = box.querySelector('.combo-clear');
      const choose = (value) => {
        code = value;
        input.value = parliamentName(code, parliaments);
        clear.hidden = !code;
        const chosen = box.querySelector('.feeds-chosen');
        chosen.innerHTML = code ? line(`parliaments/${codeFolder(code)}.xml`, parliamentName(code, parliaments)) : '';
        chosen.scrollIntoView({ block: 'nearest' });
      };
      parliamentPicker({ input, list: box.querySelector('.combo-list'), clear, value: () => code, label: value => parliamentName(value, parliaments), choose, placeholder: 'Choose a parliament' })
        .options(parliamentOptions(Object.keys(parliaments), parliaments));

      box.querySelector('.profile-close-btn').addEventListener('click', () => box.close());
      box.addEventListener('click', (e) => {
        // A click beside the dialog, on its backdrop, is a click on the dialog itself and not on anything in it
        if (e.target === box) box.close();
        const copy = e.target.closest('.feed-copy-link');
        if (!copy || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        copyLink(copy, copy.dataset.address);
      });
      // The keys belong to the dialog: Escape closes it, and not also what is open on the page behind it, such as a profile
      box.addEventListener('keydown', e => e.stopPropagation());

      return {
        open() {
          // The parliament of the page: /updates/{CODE}/, /updates/global/ or /report/{CODE}/
          const folder = /^(?:updates|report)\/([^/?#]+)\//.exec(location.href.slice(root.length))?.[1];
          const here = folder === codeFolder(GLOBAL) ? GLOBAL : folder;
          if (here === GLOBAL || parliaments[here]) choose(here);
          box.showModal();
        },
      };
    }

    document.addEventListener('click', async (e) => {
      const link = e.target.closest('a[data-feeds]');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (loading) return;
      loading = true;
      try {
        dialog = dialog || create(await loadJSON('feeds.json'));
        dialog.open();
      } catch (err) {
        console.error('Failed to load the list of the feeds:', err);
        location.href = link.href;
      }
      loading = false;
    });
  }

  // E-mail links: the address stands in the page only in two parts, data-mail and data-domain of the link, so that neither the page nor its repository holds it in one piece for address harvesters, and the script puts it together only when the link is clicked. Without scripts the link goes to its href, a page that gives the address in another way (the imprint of openparliament.tv)
  function initMailLinks() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-mail][data-domain]');
      if (!link) return;
      e.preventDefault();
      window.location.href = 'mailto:' + link.dataset.mail + '@' + link.dataset.domain;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDarkModeButton();
    initMenu();
    initLatestUpdates();
    initUpdateCards();
    initMailLinks();
    initFeeds();
    setTimeout(() => window.OPTV.ready(), HOLD_MAX);
  });
})();
