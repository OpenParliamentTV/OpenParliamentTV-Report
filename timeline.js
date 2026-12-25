/* ================================================================
   Updates page, Timeline view — timeline.js
   The updates that the filters of the page leave, as stacks of cards along a time axis: time runs from left to right, the updates of a month fill one column after the other, and the name of the month stands on the axis above its first column. The band is scrolled sideways (swipe, trackpad, a drag with the mouse, the arrow keys, Home and End) and comes to rest with a column in the middle. It runs across the whole window: at full strength in the column of the page that holds the cards, fading towards the edges of that column and faint outside it, where the sidebar lies above it. The column in the middle has its full size; the columns beside it are drawn smaller and closer together the further away they are (fx), like a fisheye. At the two ends of the timeline the middle of this effect moves to the edge of the column, so that the band is filled there too.
   The part of the timeline in view shows as a window on the bars of the Time period filter, which is the mini map of the timeline: dragging the window moves the band. The period chosen there, like every other filter, shortens the timeline.
   The cards are those of the News view with the whole text of their update. A card away from the middle comes to the middle when it is chosen, and a click on the title of an update makes it the one the address points to (#ID): it is marked and comes to the middle.
   The band is a scroll container whose content (.timeline-view) is sticky: it stays in place while the container scrolls, and this script places every column in it from the scroll position, so nothing moves against anything else between two frames. Only the columns in view are in the page. Readers who asked for reduced motion get the band without the effect.
   updates.js draws the view with OPTVTimeline.show(), hides it with .hide() and brings an update to the middle with .goTo(id).
   ================================================================ */

window.OPTVTimeline = (() => {
  const { escapeHtml, updateCard } = OPTV;

  const GAP = 12;            // between the cards of a column and between the columns of a month
  const GROUP_GAP = 32;      // between two months
  const AXIS = 28;           // the height of the axis: the name of a month above the rule (keep in sync with style.css)
  const AXIS_GAP = 12;       // between the rule and the first card
  const FOOT = 10;           // below the highest stack
  const CARD = 320;          // the width of a column, the least width of a card of the News view; less where the column of the page is narrow
  const CARD_MIN = 220;
  const PEEK = 104;          // what the column of the page keeps free beside a card, for the columns before and after it
  const PHONE = window.matchMedia('(max-width: 767px)'); // the layout of a phone (keep in sync with style.css): a card takes nearly the width of the screen, and little shows of the columns beside it
  const PHONE_CARD = 400;
  const PHONE_PEEK = 32;
  const PLATEAU = 24;        // how far from the middle a column keeps its full size
  const EDGE_SCALE = 0.78;   // the size of a column at the edge of the column of the page
  const MIN_SCALE = 0.22;    // and the least size, far outside
  const STEP = 4;            // the step of the table of the effect, in pixels
  const REACH = 9000;        // how far from the middle the table goes
  const CALM = window.matchMedia('(prefers-reduced-motion: reduce)');

  let rootEl, stage, scroller, world, view, axisEl, colsEl, snapsEl, measureEl, windowEl;
  let data = null;           // what show() was given, with the updates from the oldest to the newest
  let L = null;              // the layout: columns, months, the length of the timeline, the time table
  let M = null;              // the measures of the band
  let cardW = CARD;
  let effect = null;         // the table of the effect
  let raf = 0;
  let time = null;           // the time in the middle, in months since the year 0: kept when the timeline is laid out again
  const colEls = new Map();
  const labelEls = new Map();
  const heights = new Map();

  // ---------- The effect ----------

  // The size of a column at the distance u past the part of the middle that has its full size
  const scaleAt = u => Math.max(MIN_SCALE, Math.exp(-u / (effect.span / (1 - EDGE_SCALE))));

  // The table of the effect: where a column at the distance u stands, which is the sum of the sizes before it
  function buildEffect() {
    effect = { flat: CALM.matches, span: Math.max(60, M.half - PLATEAU), places: null };
    if (effect.flat) return;
    const n = REACH / STEP;
    const places = new Float32Array(n + 1);
    for (let i = 1; i <= n; i++) places[i] = places[i - 1] + scaleAt((i - 0.5) * STEP) * STEP;
    effect.places = places;
  }

  // A place of the timeline at the distance d from the middle: where it stands on the screen (off, from the middle) and the size of a column there
  function fx(d) {
    const a = Math.abs(d);
    if (effect.flat || a <= PLATEAU) return { off: d, scale: 1 };
    const u = Math.min(a - PLATEAU, REACH - STEP);
    const i = Math.floor(u / STEP), rest = u / STEP - i;
    const off = PLATEAU + effect.places[i] + (effect.places[i + 1] - effect.places[i]) * rest;
    return { off: d < 0 ? -off : off, scale: scaleAt(u) };
  }

  // The distance on the timeline that is drawn at the distance o on the screen
  function reach(o) {
    if (effect.flat || o <= PLATEAU) return o;
    const places = effect.places, want = o - PLATEAU;
    let lo = 0, hi = places.length - 1;
    if (places[hi] <= want) return PLATEAU + REACH;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (places[mid] < want) lo = mid; else hi = mid;
    }
    return PLATEAU + (lo + (want - places[lo]) / (places[hi] - places[lo] || 1)) * STEP;
  }

  // ---------- Layout ----------

  const cardHtml = entry => updateCard(entry, data.parliaments, { page: data.page, selected: data.selected });

  function monthHeading(key) {
    if (key.length === 4) return key;
    const [y, m] = key.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  // The band reaches from the left to the right edge of the window, and knows where the column of the page lies in it
  function measures() {
    const full = document.documentElement.clientWidth;
    const box = rootEl.getBoundingClientRect();
    cardW = PHONE.matches
      ? Math.round(Math.max(CARD_MIN, Math.min(PHONE_CARD, box.width - PHONE_PEEK)))
      : Math.round(Math.max(CARD_MIN, Math.min(CARD, box.width - PEEK)));
    // The band fades towards the edges of the column of the page, but not over the card in the middle
    const fade = Math.round(Math.min(110, box.width * 0.16, (box.width - cardW) / 2));
    stage.style.height = '';
    stage.style.marginLeft = `${-box.left}px`;
    stage.style.width = `${full}px`;
    stage.style.setProperty('--timeline-left', `${box.left}px`);
    stage.style.setProperty('--timeline-right', `${box.left + box.width}px`);
    stage.style.setProperty('--timeline-fade', `${fade}px`);
    view.style.width = `${full}px`;
    rootEl.style.setProperty('--timeline-card', `${cardW}px`);
    const mid = box.left + box.width / 2;
    M = {
      W: full, winH: window.innerHeight, left: box.left, width: box.width, mid, half: box.width / 2, fade, max: stage.clientHeight,
      // Where the middle of the effect may stand: the middle of the column, and at the two ends of the timeline as far as a card fits before the fade
      first: Math.min(mid, box.left + fade * 0.5 + cardW / 2), last: Math.max(mid, box.left + box.width - fade * 0.5 - cardW / 2),
    };
  }

  // The height of every card at the width of a column: the cards are drawn once, out of sight, as they show, so with the search words marked (data.decorate), which can move the end of a line
  function measure(entries) {
    const key = `${cardW}:${data.selected}:${data.query}`;
    let known = heights.get(key);
    if (!known) heights.set(key, known = new Map());
    const missing = entries.filter(entry => !known.has(entry.id));
    if (missing.length) {
      measureEl.innerHTML = missing.map(cardHtml).join('');
      data.decorate(measureEl);
      const cards = measureEl.children;
      missing.forEach((entry, i) => known.set(entry.id, cards[i].offsetHeight));
      measureEl.innerHTML = '';
    }
    return known;
  }

  function layout() {
    measures();
    buildEffect();
    const room = M.max - AXIS - AXIS_GAP - FOOT;
    const height = measure(data.entries);
    const [from, to] = data.period;
    const pitch = cardW + GAP;

    // The updates of a month are a group, like those dated to a year only; its cards fill one column after the other, each as high as the band allows
    const groups = [];
    let group = null;
    for (const entry of data.entries) {
      const key = entry.date.slice(0, 7);
      if (!group || group.key !== key) groups.push(group = { key, cols: [] });
      let col = group.cols[group.cols.length - 1];
      const h = height.get(entry.id);
      if (!col || col.h + h > room) group.cols.push(col = { items: [], h: 0 });
      col.items.push(entry);
      col.h += h + GAP;
    }

    // The places of the columns, and the time table: points of the timeline with their time, in months since the start of the period. A month takes the room of its columns; the months without updates lie in the gaps
    const cols = [];
    const points = [[-1, 0]];
    let x = 0;
    for (const g of groups) {
      const year = Number(g.key.slice(0, 4)), month = g.key.length === 4 ? 0 : Number(g.key.slice(5, 7));
      const start = (year - from) * 12 + Math.max(0, month - 1);
      g.x0 = x;
      g.cols.forEach((col, i) => {
        col.x = x + i * pitch;
        col.cx = col.x + cardW / 2;
        col.index = cols.length;
        cols.push(col);
      });
      g.x1 = x + g.cols.length * pitch - GAP;
      points.push([g.x0, start], [g.x1, start + (month ? 1 : 0)]);
      x = g.x1 + GROUP_GAP;
    }
    const months = (to - from + 1) * 12;
    points.push([x - GROUP_GAP + 1, months]);

    // The scroll position is the place of the timeline that stands in the middle of the effect, counted from the first column
    const first = cols[0].cx, last = cols[cols.length - 1].cx;
    L = { cols, groups, points, months, from, first, last, length: last - first };
    world.style.width = `${L.length + M.W}px`;
    snapsEl.innerHTML = cols.map(col => `<i style="left:${col.cx - first}px"></i>`).join('');
    // The band is as high as its highest stack
    stage.style.height = `${AXIS + AXIS_GAP + Math.max(...cols.map(col => col.h)) - GAP + FOOT}px`;
    colEls.forEach(el => el.remove());
    colEls.clear();
    labelEls.forEach(el => el.remove());
    labelEls.clear();
  }

  // The value at a place between the points of the time table: the time at a place of the timeline (from 0, to 1) or the place of a time (from 1, to 0)
  function between(value, from, to) {
    const points = L.points;
    let lo = 0, hi = points.length - 1;
    if (value <= points[0][from]) return points[0][to];
    if (value >= points[hi][from]) return points[hi][to];
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (points[mid][from] <= value) lo = mid; else hi = mid;
    }
    const span = points[hi][from] - points[lo][from];
    return points[lo][to] + (span ? (value - points[lo][from]) / span : 0) * (points[hi][to] - points[lo][to]);
  }

  const timeAt = x => between(x, 0, 1);
  const placeOf = t => between(Math.max(0, Math.min(L.months, t)), 1, 0);

  // The first item of a sorted list whose value is not below x
  function lowerBound(list, value, x) {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (value(list[mid]) < x) lo = mid + 1; else hi = mid;
    }
    return lo;
  }

  // The place of the timeline in the middle of the effect
  const centre = () => L.first + scroller.scrollLeft;

  // Where the middle of the effect stands on the screen when the place c is in it
  function focusAt(c) {
    const zone = 2.5 * Math.max(1, M.mid - M.first);
    const ease = r => (r < 1 ? (1 - r) * (1 - r) : 0);
    return M.mid - (M.mid - M.first) * ease((c - L.first) / zone) + (M.last - M.mid) * ease((L.last - c) / zone);
  }

  function nearestCol(x = centre()) {
    const i = lowerBound(L.cols, col => col.cx, x);
    if (i === 0) return L.cols[0];
    if (i === L.cols.length) return L.cols[i - 1];
    return x - L.cols[i - 1].cx < L.cols[i].cx - x ? L.cols[i - 1] : L.cols[i];
  }

  // ---------- Drawing ----------

  // A column of cards. The columns stand in the page in their order, whatever the order in which they came into view, so that the Tab key goes through them from left to right
  function makeCol(col) {
    const el = document.createElement('div');
    el.className = 'timeline-col';
    el.dataset.col = col.index;
    el.innerHTML = col.items.map(cardHtml).join('');
    data.decorate(el);
    if (data.target) el.querySelector(`[id="${CSS.escape(data.target)}"]`)?.classList.add('update-target');
    const next = [...colsEl.children].find(other => Number(other.dataset.col) > col.index);
    colsEl.insertBefore(el, next || null);
    return el;
  }

  function makeLabel(group) {
    const el = document.createElement('div');
    el.className = 'timeline-label';
    el.innerHTML = `<i class="timeline-tick"></i><span>${escapeHtml(monthHeading(group.key))}</span>`;
    axisEl.appendChild(el);
    el.labelWidth = el.lastChild.offsetWidth;
    return el;
  }

  function frame() {
    raf = 0;
    if (!L || rootEl.hidden) return;
    const c = centre();
    const F = focusAt(c);
    const before = reach(F + cardW), after = reach(M.W - F + cardW);
    time = timeAt(c) + L.from * 12;

    // The columns in view
    const seen = new Set();
    for (let i = lowerBound(L.cols, col => col.cx, c - before); i < L.cols.length && L.cols[i].cx <= c + after; i++) {
      const col = L.cols[i];
      const f = fx(col.cx - c);
      let el = colEls.get(i);
      if (!el) colEls.set(i, el = makeCol(col));
      seen.add(i);
      el.style.transform = `translate3d(${(F + f.off - cardW / 2).toFixed(1)}px,0,0) scale(${f.scale.toFixed(4)})`;
    }
    colEls.forEach((el, i) => {
      if (seen.has(i)) return;
      el.remove();
      colEls.delete(i);
    });

    // The names of the months: each at the start of its month, with a tick on the rule. The name of a month that begins further left stays in view as long as its month does, and a name that would lie on the one before it is left out
    const stick = M.left + M.fade * 0.6;
    const shown = new Set();
    let free = -Infinity;
    for (let i = lowerBound(L.groups, group => group.x1, c - before); i < L.groups.length && L.groups[i].x0 <= c + after; i++) {
      const group = L.groups[i];
      const x0 = F + fx(group.x0 - c).off, x1 = F + fx(group.x1 - c).off;
      let el = labelEls.get(i);
      if (!el) labelEls.set(i, el = makeLabel(group));
      shown.add(i);
      const x = Math.max(x0, Math.min(stick, x1 - el.labelWidth));
      const hide = x < free;
      el.classList.toggle('hidden', hide);
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      el.firstChild.style.transform = `translateX(${(x0 - x).toFixed(1)}px)`;
      el.firstChild.hidden = x0 < x - 1;
      if (!hide) free = x + el.labelWidth + 14;
    }
    labelEls.forEach((el, i) => {
      if (shown.has(i)) return;
      el.remove();
      labelEls.delete(i);
    });

    // The window on the bars of the Time period filter: what the column of the page shows, among all years
    const t0 = timeAt(c - reach(F - M.left)), t1 = timeAt(c + reach(M.left + M.width - F));
    const offset = (L.from - data.years[0]) * 12, total = data.years.length * 12;
    windowEl.style.left = `${(offset + t0) / total * 100}%`;
    windowEl.style.width = `${(t1 - t0) / total * 100}%`;
  }

  const redraw = () => { if (!raf) raf = requestAnimationFrame(frame); };

  // ---------- Moving ----------

  function scrollTo(left, smooth = true) {
    scroller.scrollTo({ left, behavior: smooth && !CALM.matches ? 'smooth' : 'instant' });
  }

  const toCol = (col, smooth) => scrollTo(col.cx - L.first, smooth);

  function bind() {
    scroller.addEventListener('scroll', redraw, { passive: true });

    // A mouse drags the band, which runs on when it is let go and then comes to rest on a column. The band does not snap while it is dragged (class dragging). A drag that starts on a link or on text moves the band too: the browser neither drags the link away nor selects the text (style.css)
    let drag = null, coast = 0;
    scroller.addEventListener('dragstart', e => e.preventDefault());
    scroller.addEventListener('pointerdown', e => {
      cancelAnimationFrame(coast);
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: scroller.scrollLeft, moved: false, speed: 0, last: e.clientX, time: e.timeStamp };
    });
    window.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        rootEl.classList.add('dragging');
      }
      scroller.scrollLeft = drag.left - dx;
      drag.speed = 0.7 * drag.speed + 0.3 * (e.clientX - drag.last) / Math.max(1, e.timeStamp - drag.time) * 16;
      drag.last = e.clientX;
      drag.time = e.timeStamp;
    });
    const drop = e => {
      if (!drag) return;
      const { moved } = drag;
      let speed = e.timeStamp - drag.time > 80 || CALM.matches ? 0 : drag.speed;
      drag = null;
      if (!moved) return;
      // The click that ends a drag chooses nothing
      const swallow = ev => { ev.stopPropagation(); ev.preventDefault(); };
      window.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => window.removeEventListener('click', swallow, true), 0);
      const run = () => {
        if (Math.abs(speed) < 0.4) {
          toCol(nearestCol());
          rootEl.classList.remove('dragging');
          return;
        }
        scroller.scrollLeft -= speed;
        speed *= 0.94;
        coast = requestAnimationFrame(run);
      };
      run();
    };
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', drop);

    // A card that is chosen comes to the middle. The code badges, "+N more" and the links of the sources do what they do on a card of the News view (updates.js, site.js). The title is the link of the update: with a modifier key it opens as one, and a plain click makes the update the one the address of the timeline points to (#ID)
    scroller.addEventListener('click', e => {
      const card = e.target.closest('.update');
      if (!card || e.target.closest('a.update-code, .update-more, .update-sources a')) return;
      const title = e.target.closest('.update-title a');
      if (title && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return;
      e.preventDefault();
      if (title) {
        history.replaceState(null, '', `${location.pathname}${location.search}#${encodeURIComponent(card.id)}`);
        goTo(card.id);
      } else {
        toCol(L.cols[Number(card.closest('.timeline-col').dataset.col)]);
      }
    });

    // The arrow keys go from column to column, Home and End to the two ends; the Tab key brings the column of the link it reaches to the middle
    scroller.addEventListener('keydown', e => {
      if (!L || e.target.closest('a, button')) return;
      const col = nearestCol();
      const go = { ArrowLeft: col.index - 1, ArrowRight: col.index + 1, Home: 0, End: L.cols.length - 1 }[e.key];
      if (go === undefined) return;
      e.preventDefault();
      toCol(L.cols[Math.max(0, Math.min(L.cols.length - 1, go))]);
    });
    scroller.addEventListener('focusin', e => {
      const el = e.target.closest('.timeline-col');
      if (el && e.target.matches(':focus-visible')) toCol(L.cols[Number(el.dataset.col)]);
    });

    // The window on the bars of the Time period filter moves the band while it is dragged; a click on it that does not move is a click on the year below it
    let move = null;
    windowEl.addEventListener('pointerdown', e => {
      e.preventDefault();
      move = { x: e.clientX, t: timeAt(centre()), perPx: data.years.length * 12 / windowEl.parentNode.getBoundingClientRect().width, moved: false };
      rootEl.classList.add('dragging');
      windowEl.setPointerCapture(e.pointerId);
    });
    windowEl.addEventListener('pointermove', e => {
      if (!move || (!move.moved && Math.abs(e.clientX - move.x) < 3)) return;
      move.moved = true;
      scrollTo(placeOf(move.t + (e.clientX - move.x) * move.perPx) - L.first, false);
    });
    const release = e => {
      if (!move) return;
      const { moved } = move;
      move = null;
      if (moved) toCol(nearestCol());
      rootEl.classList.remove('dragging');
      if (moved || e.type !== 'pointerup') return;
      windowEl.style.pointerEvents = 'none';
      document.elementFromPoint(e.clientX, e.clientY)?.closest('.years-col')?.click();
      windowEl.style.pointerEvents = '';
    };
    windowEl.addEventListener('pointerup', release);
    windowEl.addEventListener('pointercancel', release);

    // The band follows the size of the window: its width, and its height where it changes by more than the bars of a phone's browser do
    let timer;
    window.addEventListener('resize', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (data && !rootEl.hidden && (document.documentElement.clientWidth !== M.W || Math.abs(window.innerHeight - M.winH) > 120)) draw();
      }, 150);
    });
    CALM.addEventListener('change', () => { if (data && !rootEl.hidden) draw(); });
    // Cards measured before the fonts were there have other heights
    if (document.fonts.status !== 'loaded') {
      document.fonts.ready.then(() => {
        heights.clear();
        if (data && !rootEl.hidden) draw();
      });
    }
  }

  function mount(el, windowNode) {
    rootEl = el;
    windowEl = windowNode;
    rootEl.innerHTML = `
      <div class="timeline-stage">
        <div class="timeline-scroll" tabindex="0" role="region" aria-label="Timeline of the updates, from the oldest on the left to the newest on the right">
          <div class="timeline-world">
            <div class="timeline-view"><div class="timeline-axis" aria-hidden="true"></div><div class="timeline-cols"></div></div>
            <div class="timeline-snaps" aria-hidden="true"></div>
          </div>
        </div>
      </div>
      <div class="timeline-measure" aria-hidden="true"></div>`;
    [stage, scroller, world, view, axisEl, colsEl, snapsEl, measureEl] =
      ['stage', 'scroll', 'world', 'view', 'axis', 'cols', 'snaps', 'measure'].map(name => rootEl.querySelector(`.timeline-${name}`));
    bind();
  }

  // Lay the timeline out and draw it, with the time t in the middle or, without one, at the end at which the order of the page starts
  function draw(t = time) {
    layout();
    scroller.scrollLeft = t === null ? (data.sort === 'new' ? L.length : 0) : placeOf(t - L.from * 12) - L.first;
    frame();
  }

  // Draw the updates of d.entries (in the order of the page, d.sort) in the element d.root. The time in the middle stays where it was, unless the order has changed. d.period is the first and the last year shown, d.years all years of the updates, d.window the window on the bars of the Time period filter; d.parliaments, d.page and d.selected are what a card needs (OPTV.updateCard); d.decorate marks the search words d.query in the cards of an element
  function show(d) {
    if (!rootEl) mount(d.root, d.window);
    // The heights of the cards of other search words are of no use
    if (data && data.query !== d.query) heights.clear();
    const keep = data && data.sort === d.sort;
    data = Object.assign({}, d, { entries: d.sort === 'new' ? d.entries.slice().reverse() : d.entries.slice(), target: data ? data.target : '' });
    rootEl.hidden = !data.entries.length;
    windowEl.hidden = rootEl.hidden;
    if (rootEl.hidden) return;
    draw(keep ? time : null);
  }

  function hide() {
    if (!rootEl) return;
    rootEl.hidden = true;
    windowEl.hidden = true;
  }

  // Bring the update with this ID to the middle and mark it. The band moves there where the update is in view, and is there at once where it is not
  function goTo(id) {
    const col = L && !rootEl.hidden && L.cols.find(c => c.items.some(entry => entry.id === id));
    if (!col) return;
    data.target = id;
    colsEl.querySelectorAll('.update-target').forEach(card => card.classList.remove('update-target'));
    colsEl.querySelector(`[id="${CSS.escape(id)}"]`)?.classList.add('update-target');
    toCol(col, colEls.has(col.index));
    frame();
  }

  return { show, hide, goTo };
})();
