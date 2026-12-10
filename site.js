/* ================================================================
   Shared page behavior — site.js
   Dark mode, the responsive main menu and the visitor statistics for every page, and the How to cite box of the Intro page. Loaded at the start of <body>, so the saved dark mode applies before the first paint and pages do not flash white when switching.
   ================================================================ */

// What every page script shares. root is the address of the site's folder, taken from this script's own address, so a page in a subfolder finds the data without knowing how deep it is. loadJSON reads a file of the data folder db/ (built by scripts/build_report.py) and asks the server each time whether it has changed, so a new build shows at once.
window.OPTV = (() => {
  const root = new URL('.', document.currentScript.src).href;
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  return {
    root,
    async loadJSON(name) {
      const resp = await fetch(`${root}db/${name}`, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(`${name}: HTTP ${resp.status}`);
      return resp.json();
    },
    escapeHtml(text) {
      return String(text ?? '').replace(/[&<>"']/g, c => ESCAPES[c]);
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

  // Latest updates (Intro): the newest entries of the Updates page by title, each linked to its place there
  async function initLatestUpdates() {
    const list = document.getElementById('latestUpdates');
    if (!list) return;
    const { loadJSON, escapeHtml, root } = window.OPTV;
    const MAX_CODES = 4; // parliaments named on an entry before "+N more"
    try {
      const { entries, parliaments } = await loadJSON('news-latest.json');
      list.innerHTML = entries.map((entry) => {
        // The parliaments as code badges linked to their updates; a single one with its name, and its country where the name does not say it
        const nameWithCountry = (p) => (!p ? '' : p.name.includes(p.country) ? p.name : `${p.name}, ${p.country}`);
        const badge = (code) => {
          const p = parliaments[code];
          const title = code === 'Global' ? 'Updates that concern no single parliament' : `Updates concerning ${p ? nameWithCountry(p) : code}`;
          return `<a class="type-badge update-code" href="${root}updates/?code=${encodeURIComponent(code)}" title="${escapeHtml(title)}">${escapeHtml(code)}</a>`;
        };
        const shown = entry.codes.slice(0, MAX_CODES).map(badge).join('');
        const about = !entry.codes.length ? badge('Global')
          : entry.codes.length === 1 ? `${shown}<span class="update-parliament">${escapeHtml(nameWithCountry(parliaments[entry.codes[0]]))}</span>`
          : shown + (entry.codes.length > MAX_CODES ? `<span>+${entry.codes.length - MAX_CODES} more</span>` : '');
        const href = `${root}updates/#${encodeURIComponent(entry.id)}`;
        return `<li>
          <div class="update-meta">
            <time datetime="${entry.date}">${entry.date}</time>
            <span class="update-type update-type-${entry.type.toLowerCase()}">${entry.type}</span>
            <span class="update-codes">${about}</span>
          </div>
          <a class="latest-title" href="${href}">${escapeHtml(entry.title)}</a>
        </li>`;
      }).join('');
    } catch (err) {
      console.error('Failed to load the latest updates:', err);
      list.hidden = true;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDarkModeButton();
    initMenu();
    initCitation();
    initLatestUpdates();
  });
})();
