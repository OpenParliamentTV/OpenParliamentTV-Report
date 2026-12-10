/* ================================================================
   Shared page behavior — site.js
   Dark mode, the responsive main menu and the visitor statistics for every page, the update cards of the Updates page and of the latest updates on the Intro page, and the How to cite box of the Intro page. Loaded at the start of <body>, so the saved dark mode applies before the first paint and pages do not flash white when switching.
   ================================================================ */

// What every page script shares. root is the address of the site's folder, taken from this script's own address, so a page in a subfolder finds the data without knowing how deep it is. loadJSON reads a file of the data folder db/ (built by scripts/build_report.py) and asks the server each time whether it has changed, so a new build shows at once. updateCard draws an update as a card, the same on every page.
window.OPTV = (() => {
  const root = new URL('.', document.currentScript.src).href;
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const GLOBAL = 'Global';  // the parliament value of the updates that concern no single parliament
  const MAX_CODES = 6;      // parliaments shown on an update before "+N more"

  const escapeHtml = text => String(text ?? '').replace(/[&<>"']/g, c => ESCAPES[c]);

  // A parliament's name, with its country where the name does not say it ("People's Majlis, Maldives")
  const nameWithCountry = p => (p.name.includes(p.country) ? p.name : `${p.name}, ${p.country}`);

  // The parliaments of an update as code badges, each linked to the updates concerning it; a single one with its name
  function codesHtml(entry, parliaments, page, selected) {
    const chip = (code) => {
      const p = parliaments[code];
      const title = code === GLOBAL ? 'Show only the updates that concern no single parliament' : `Show only the updates concerning ${p ? nameWithCountry(p) : code}`;
      return `<a class="type-badge update-code" href="${page}?code=${encodeURIComponent(code)}" data-code="${escapeHtml(code)}" title="${escapeHtml(title)}">${escapeHtml(code)}</a>`;
    };
    if (!entry.codes.length) return chip(GLOBAL);
    if (entry.codes.length === 1) {
      const p = parliaments[entry.codes[0]];
      return chip(entry.codes[0]) + (p ? `<span class="update-parliament">${escapeHtml(nameWithCountry(p))}</span>` : '');
    }
    if (entry.codes.length <= MAX_CODES) return entry.codes.map(chip).join('');
    // The selected parliament is always among the ones shown
    const codes = entry.codes.includes(selected) ? [selected, ...entry.codes.filter(code => code !== selected)] : entry.codes;
    const rest = codes.slice(MAX_CODES - 1);
    return codes.slice(0, MAX_CODES - 1).map(chip).join('')
      + `<button type="button" class="type-badge update-more" aria-expanded="false">+${rest.length} more</button>`
      + `<span class="update-codes-rest" hidden>${rest.map(chip).join('')}</span>`;
  }

  return {
    root,
    GLOBAL,
    escapeHtml,
    async loadJSON(name) {
      const resp = await fetch(`${root}db/${name}`, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(`${name}: HTTP ${resp.status}`);
      return resp.json();
    },
    // An update as a card, on the Updates page and in the latest updates of the Intro. page is the address of the Updates page from the page that shows the card ('' on the Updates page itself): the title links to the update there, a code badge to the updates of its parliament. selected is the parliament filter, heading the level of the title. brief leaves out the text and the sources (Intro)
    updateCard(entry, parliaments, { page = '', selected = '', heading = 'h3', brief = false } = {}) {
      let body = '';
      if (!brief) {
        const text = escapeHtml(entry.text).replace(/`([^`]+)`/g, '<code>$1</code>');
        // One source per line below the label, each with the icon of an external page
        const sources = entry.sources
          .map(s => `<span class="update-source"><span class="icon-link-ext" aria-hidden="true"></span><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a></span>`)
          .join('');
        body = `<p class="update-text">${text}</p>
        <p class="update-sources"><span class="update-sources-label">${entry.sources.length > 1 ? 'Sources' : 'Source'}:</span>${sources}</p>`;
      }
      return `<article class="update" id="${escapeHtml(entry.id)}">
        <div class="update-meta">
          <time datetime="${entry.date}">${entry.date}</time>
          <span class="update-type update-type-${entry.type.toLowerCase()}">${entry.type}</span>
          <span class="update-codes">${codesHtml(entry, parliaments, page, selected)}</span>
        </div>
        <${heading} class="update-title"><a href="${page}#${encodeURIComponent(entry.id)}">${escapeHtml(entry.title)}</a></${heading}>
        ${body}
      </article>`;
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

(() => {
  const DARKMODE_KEY = 'optv-darkmode';
  // Keep in sync with the menu breakpoint in style.css
  const MOBILE_MENU_QUERY = window.matchMedia('(max-width: 899px)');

  if (localStorage.getItem(DARKMODE_KEY) === 'true') {
    document.body.classList.add('darkmode');
  }

  function initDarkModeButton() {
    const btn = document.querySelector('.darkmode-btn');
    btn.addEventListener('click', () => {
      document.body.classList.toggle('darkmode');
      localStorage.setItem(DARKMODE_KEY, document.body.classList.contains('darkmode'));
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

    // Close on a click outside the menu, on Escape, and when the window
    // grows past the breakpoint
    document.addEventListener('click', (e) => {
      if (isOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    MOBILE_MENU_QUERY.addEventListener('change', () => setOpen(false));
  }

  // How to cite (Intro): fill in today's date as the retrieval date, and copy a citation with its Copy button
  function initCitation() {
    const today = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dates = {
      long: today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      iso: `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`,
    };
    document.querySelectorAll('[data-cite-date]').forEach((el) => {
      el.textContent = dates[el.dataset.citeDate];
    });

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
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
  }

  // Latest updates (Intro): the newest entries of the Updates page as its cards, by title without text and sources, each linked to its place there. Their titles are h4, below the h3 of the sidebar section
  async function initLatestUpdates() {
    const list = document.getElementById('latestUpdates');
    if (!list) return;
    const { loadJSON, updateCard, root } = window.OPTV;
    try {
      const { entries, parliaments } = await loadJSON('news-latest.json');
      list.innerHTML = entries.map(entry => updateCard(entry, parliaments, { page: `${root}updates/`, heading: 'h4', brief: true })).join('');
    } catch (err) {
      console.error('Failed to load the latest updates:', err);
      list.hidden = true;
    }
  }

  // "+N more" on an update card that concerns more parliaments than it shows (Updates, Intro): show the rest
  function initUpdateCards() {
    document.addEventListener('click', (e) => {
      const more = e.target.closest('.update-more');
      if (!more) return;
      more.nextElementSibling.hidden = false;
      more.remove();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDarkModeButton();
    initMenu();
    initCitation();
    initLatestUpdates();
    initUpdateCards();
  });
})();
