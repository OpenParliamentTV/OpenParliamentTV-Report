/* ================================================================
   Hexagon maps — hexmap.js
   What the hexagon maps of the Findings and the Report page share. The maps come with the data (db/parliaments.json, `hexmap`, drawn in scripts/hexgrid*.txt): rows of cells, hexagons with a corner at the top, every second row half a cell to the right, a cell being [column, row]. A cell is a third as wide as a hexagon of the drawing (`cells`, with the map), so that a country shows its shape: a cell with its six neighbours stands for one hexagon, every country has such seven cells (its heart) and a small country is no more than these. On the map of a region a hexagon holds a country code; on the map of the world, which is 110 hexagons wide, it is too small for one. The data carries the cells as runs, which unpack turns into cells. Here are the geometry of the cells (where one lies, the outline of several, the shape and the heart of a country), the size of the country codes on a map, the least size of a hexagon on the map of a world region and the sideways move of a map that is wider than its box for it, and the move from one state of a map to another (the world and a world region are two drawings): between the world and a region the countries move into their new shapes, from one region to another the view slides the way the new region lies. Each page draws its own maps with these. Loaded before findings.js and app.js.
   ================================================================ */

const HEXMAP = (() => {
  const HEX = 20;                       // the width of a hexagon, in the units of the drawing: three cells
  const HEX_CAP = HEX / Math.sqrt(3) / 2; // the height of the slanted part at its top and at its bottom; a vertical side is twice as long
  const HEX_PITCH = HEX_CAP * 3;        // from one row to the next
  const FONT = 7.6;                 // the size of a country code in the units of the drawing: it stands in one hexagon
  const CODE_MIN = 6.5;             // a country code shows where it is at least this many pixels high
  const CODE_MAX = 13;              // and on a map that is zoomed in it grows no larger than this many pixels
  const HEX_MIN = 24;               // on a touch screen and on a phone a hexagon of a region's map is at least this many pixels wide: its code shows and a finger hits it
  const DRAG_START = 4;             // a mouse that has moved this many pixels with its button down drags the map

  // The maps as a page uses them, from the maps as the data brings them: there the cells of the land and of every country are runs, [column, row, how many], here each is a cell, [column, row]
  function unpack(hexmap) {
    if (!hexmap) return null;
    const cells = runs => runs.flatMap(([column, row, many]) => Array.from({ length: many }, (_, i) => [column + i, row]));
    const grid = packed => ({ ...packed, land: cells(packed.land), hexes: Object.fromEntries(Object.entries(packed.hexes).map(([code, runs]) => [code, cells(runs)])) });
    return { ...hexmap, ...(hexmap.world && { world: grid(hexmap.world) }), regions: Object.fromEntries(Object.entries(hexmap.regions || {}).map(([region, packed]) => [region, grid(packed)])) };
  }

  // What is worked out once for the cells of a country and kept with them: a page draws its maps again with every filter, and the cells stay the same
  const once = work => {
    const known = new WeakMap();
    return (cells, step) => {
      if (!known.has(cells)) known.set(cells, work(cells, step));
      return known.get(cells);
    };
  };

  // The width of a cell of a map, in the units of the drawing: a hexagon is several cells wide (cells, with the data)
  const cell = grid => HEX / ((grid && grid.cells) || 1);

  // Where a cell lies; step is the width of a cell (cell)
  const middle = ([column, row], step = HEX) => [(column + 0.5 + (row % 2 ? 0.5 : 0)) * step, (row * 3 + 2) * step / HEX * HEX_CAP];

  // The hexagons across the six sides of one, clockwise from the upper right
  function neighbours([column, row]) {
    const shift = row % 2;
    return [[column + shift, row - 1], [column + 1, row], [column + shift, row + 1], [column - 1 + shift, row + 1], [column - 1, row], [column - 1 + shift, row - 1]];
  }

  // The outline of a set of hexagons as a path: the sides that no other hexagon of the set lies across, joined into closed lines. A corner is named by whole numbers (half widths across, the row it lies on, and whether it is the lower one of that row's two levels), so that a corner two hexagons share is the same point for both
  function outline(cells, step = HEX) {
    const scale = step / HEX;
    const inside = new Set(cells.map(cell => cell.join()));
    const next = new Map();
    for (const cell of cells) {
      const [column, row] = cell;
      const x = 2 * column + 1 + (row % 2);
      // Clockwise from the top
      const corners = [[x, row, 0], [x + 1, row, 1], [x + 1, row + 1, 0], [x, row + 1, 1], [x - 1, row + 1, 0], [x - 1, row, 1]].map(corner => corner.join(' '));
      neighbours(cell).forEach((neighbour, side) => {
        if (!inside.has(neighbour.join())) next.set(corners[side], corners[(side + 1) % 6]);
      });
    }
    const point = corner => {
      const [x, level, low] = corner.split(' ').map(Number);
      return `${(x * HEX / 2 * scale).toFixed(1)} ${((level * HEX_PITCH + low * HEX_CAP) * scale).toFixed(1)}`;
    };
    let d = '';
    while (next.size) {
      const start = next.keys().next().value;
      d += `M${point(start)}`;
      let at = next.get(start);
      next.delete(start);
      while (at !== undefined && at !== start) {
        d += `L${point(at)}`;
        const following = next.get(at);
        next.delete(at);
        at = following;
      }
      d += 'Z';
    }
    return d;
  }

  // The hexagons of a country as pieces that hang together, the largest first
  function pieces(cells) {
    const rest = new Map(cells.map(cell => [cell.join(), cell]));
    const pieces = [];
    while (rest.size) {
      const [first, start] = rest.entries().next().value;
      rest.delete(first);
      const piece = [];
      const todo = [start];
      while (todo.length) {
        const cell = todo.pop();
        piece.push(cell);
        for (const neighbour of neighbours(cell)) {
          const key = neighbour.join();
          if (rest.has(key)) {
            todo.push(rest.get(key));
            rest.delete(key);
          }
        }
      }
      pieces.push(piece);
    }
    return pieces.sort((a, b) => b.length - a.length);
  }

  // The heart of a country, the cell that holds its code: the one with the most cells of the country around it (every country has one with all six), and among these the nearest to the middle of the country, or of its largest piece if it is in several (islands)
  const heart = once(cells => {
    const piece = pieces(cells)[0];
    const inside = new Set(piece.map(spot => spot.join()));
    const middles = piece.map(spot => middle(spot));
    const centre = [0, 1].map(axis => middles.reduce((sum, spot) => sum + spot[axis], 0) / middles.length);
    let best = null;
    piece.forEach((spot, i) => {
      const around = neighbours(spot).filter(neighbour => inside.has(neighbour.join())).length;
      const away = Math.hypot(middles[i][0] - centre[0], middles[i][1] - centre[1]);
      if (!best || around > best.around || (around === best.around && away < best.away)) best = { spot, around, away };
    });
    return best.spot;
  });

  // The shape of a country as a path: the outline of its cells. A small country is its heart and no more, a cell with its six neighbours, which stands for one hexagon (plain): it is drawn as that hexagon, three cells wide, and so is such a piece of a larger country (the Canary Islands of Spain). The hexagon reaches a little over the cells around the heart, so a page draws the small countries last (plainLast) and they lie on top
  function plain(cells, step = HEX) {
    if (cells.length !== 7 || Math.abs(step * 3 - HEX) > 1e-6) return false;
    const inside = new Set(cells.map(spot => spot.join()));
    return neighbours(heart(cells)).every(neighbour => inside.has(neighbour.join()));
  }

  const shape = once((cells, step = HEX) => {
    const parts = pieces(cells);
    const single = parts.filter(piece => plain(piece, step));
    const hexagon = piece => {
      const [x, y] = middle(heart(piece), step);
      const corners = [[0, -2], [1, -1], [1, 1], [0, 2], [-1, 1], [-1, -1]].map(([across, down]) => `${(x + across * HEX / 2).toFixed(1)} ${(y + down * HEX_CAP).toFixed(1)}`);
      return `M${corners.join('L')}Z`;
    };
    return outline(parts.filter(piece => !single.includes(piece)).flat(), step) + single.map(hexagon).join('');
  });

  // A list of countries with those drawn as one hexagon at its end; cellsOf gives the cells of a country
  const plainLast = (countries, cellsOf, step = HEX) => [...countries.filter(country => !plain(cellsOf(country), step)), ...countries.filter(country => plain(cellsOf(country), step))];

  // What a drawing shows: the given cells with some room around them, as { x, y, width, height }
  function bounds(cells, room, step = HEX) {
    const middles = cells.map(spot => middle(spot, step));
    const x = Math.min(...middles.map(middle => middle[0])) - room;
    const y = Math.min(...middles.map(middle => middle[1])) - room;
    return { x, y, width: Math.max(...middles.map(middle => middle[0])) + room - x, height: Math.max(...middles.map(middle => middle[1])) + room - y };
  }

  const viewBox = view => [view.x, view.y, view.width, view.height].map(value => value.toFixed(1)).join(' ');

  // The share of the full width that the map of a world region takes: every region is drawn with hexagons of one size, at which the widest region fills the width, so a narrow region is narrower. regions are the maps of the regions as the data brings them, by name
  const whole = grid => bounds([...Object.values(grid.hexes).flat(), ...grid.land], HEX * 0.6, cell(grid)).width;
  const share = (regions, region) => whole(regions[region]) / Math.max(...Object.values(regions).map(whole));

  // The width in pixels a drawing needs for hexagons of the least size. A page gives it to the map of a region as --least; style.css makes it the least width of the map on a touch screen and on a phone, where the map then is wider than its box and the box scrolls sideways
  const least = view => view.width / HEX * HEX_MIN;

  // What the box of a map is told about a map that is wider than it: that the map can be moved (fx-hex-pan), and at which edges it goes on (fx-hex-more-left, fx-hex-more-right), where style.css fades it out. Measured on the map itself: the old drawing of a move widens what the box can scroll
  function edges(box) {
    const svg = box.querySelector(':scope > svg:not(.fx-hex-ghost)');
    const wider = svg ? svg.getBoundingClientRect().width - box.clientWidth : 0;
    box.classList.toggle('fx-hex-pan', wider > 1);
    box.classList.toggle('fx-hex-more-left', wider > 1 && box.scrollLeft > 1);
    box.classList.toggle('fx-hex-more-right', wider > 1 && box.scrollLeft < wider - 1);
  }

  // The place that stands in the middle of a map's box, across, in the units of the drawing: read, and set. In these units a place holds when the map is drawn again or at another size
  function centreOf(svg) {
    const box = svg.parentElement;
    const view = svg.viewBox.baseVal;
    return view.x + (box.scrollLeft + box.clientWidth / 2) / svg.getBoundingClientRect().width * view.width;
  }

  function centre(svg, x) {
    const box = svg.parentElement;
    const view = svg.viewBox.baseVal;
    const left = (x - view.x) / view.width * svg.getBoundingClientRect().width - box.clientWidth / 2;
    // A box that stands there already is left alone: setting its place again would stop a finger's swipe that still runs
    if (Math.abs(left - box.scrollLeft) >= 0.5) box.scrollLeft = left;
    edges(box);
  }

  // The middle of a country across, in the units of the drawing: where a map is moved to so that the country shows
  const across = (cells, step = HEX) => cells.reduce((sum, spot) => sum + middle(spot, step)[0], 0) / cells.length;

  // Moving the maps inside root that are wider than their boxes. A finger moves them by itself, since the box scrolls; a mouse drags them, and the click that ends a drag is no click on a country. onPan hears of every move, with the box
  function pan(root, onPan) {
    let drag = null;
    let dragged = false;
    root.addEventListener('pointerdown', event => {
      dragged = false;
      const box = event.pointerType === 'mouse' && event.button === 0 ? event.target.closest('.fx-hex-pan') : null;
      if (box) drag = { box, x: event.clientX, left: box.scrollLeft, moved: false };
    });
    window.addEventListener('pointermove', event => {
      if (!drag || (!drag.moved && Math.abs(event.clientX - drag.x) < DRAG_START)) return;
      drag.moved = true;
      drag.box.classList.add('fx-hex-dragging');
      drag.box.scrollLeft = drag.left - (event.clientX - drag.x);
    });
    const end = () => {
      if (!drag) return;
      drag.box.classList.remove('fx-hex-dragging');
      dragged = drag.moved;
      drag = null;
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    root.addEventListener('click', event => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    }, true);
    // A country that is a link would be dragged away as a link
    root.addEventListener('dragstart', event => {
      if (event.target.closest?.('.fx-hex')) event.preventDefault();
    });
    // A scroll event does not rise from the box, so it is caught on its way down
    root.addEventListener('scroll', event => {
      const box = event.target;
      if (!(box instanceof Element) || !box.classList.contains('fx-hex')) return;
      edges(box);
      if (onPan) onPan(box);
    }, { capture: true, passive: true });
  }

  // What a map shows now, for the move to its next state: where and how large each country is drawn, in pixels from the corner of the map's box. A country is an element with data-p (its parliament) that holds a path
  function snapshot(svg) {
    const origin = svg.parentElement.getBoundingClientRect();
    const box = svg.getBoundingClientRect();
    return {
      svg,
      left: box.left - origin.left,
      width: box.width,
      height: box.height,
      boxes: new Map([...svg.querySelectorAll('[data-p]')].filter(mark => mark.querySelector('path')).map(mark => {
        const rect = mark.querySelector('path').getBoundingClientRect();
        return [mark.dataset.p, { x: rect.left + rect.width / 2 - origin.left, y: rect.top + rect.height / 2 - origin.top, area: rect.width * rect.height }];
      })),
    };
  }

  const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

  // What every change of a map's state shares: the old drawing lies above the new one while it goes, where it stood in the window (its box may have been moved under it: a map wider than its box), and the map changes its height, cut at its edge meanwhile. Returns the old drawing, to be animated away; it is removed when its animation ends
  function handOver(svg, old, duration) {
    const wrapper = svg.parentElement;
    old.svg.setAttribute('class', 'fx-hex-ghost');
    old.svg.setAttribute('aria-hidden', 'true');
    Object.assign(old.svg.style, { left: `${old.left + wrapper.scrollLeft}px`, width: `${old.width}px`, height: `${old.height}px` });
    wrapper.append(old.svg);
    wrapper.classList.add('fx-hex-moving');
    wrapper.animate([{ height: `${old.height}px` }, { height: `${svg.clientHeight}px` }], { duration, easing: EASING }).finished.then(() => wrapper.classList.remove('fx-hex-moving'), () => {});
    return old.svg;
  }

  // The move between the world and a world region, which are two drawings: every country that is on both starts at its old place and size and moves and grows into its new shape; the others fade in, while the old drawing fades out above the new one; and the map changes its height
  function move(svg, old, duration) {
    const origin = svg.parentElement.getBoundingClientRect();
    // Pixels for one unit of the new drawing
    const unit = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
    const easing = EASING;
    const late = { duration, easing: 'ease-in' };
    const ghost = handOver(svg, old, duration);
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration * 0.5, easing: 'ease-out', fill: 'forwards' }).finished.then(() => ghost.remove(), () => ghost.remove());
    svg.querySelectorAll('[data-p]').forEach(mark => {
      const was = old.boxes.get(mark.dataset.p);
      // A country that is new on the map comes in late, as does a mark that is no country (a dot)
      if (!was || !mark.querySelector('path')) {
        mark.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], late);
        return;
      }
      const rect = mark.querySelector('path').getBoundingClientRect();
      const dx = (was.x - (rect.left + rect.width / 2 - origin.left)) / unit;
      const dy = (was.y - (rect.top + rect.height / 2 - origin.top)) / unit;
      const scale = Math.sqrt(was.area / (rect.width * rect.height || 1));
      mark.animate([{ transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${scale.toFixed(3)})` }, { transform: 'none' }], { duration, easing });
    });
    // What belongs to the new state alone comes in at the end: the land of other regions and the outline of the marked country
    svg.querySelectorAll('.fx-geo-land, .fx-geo-outline').forEach(node => node.animate([{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], late));
  }

  // The move from one world region to another, which have no country in common: the view goes the way the new region lies on the world (heading). The old drawing leaves the other way and is gone within the first third; the new one comes in a short way from that side and fades in as the old one goes, so that the two are hardly ever seen together. Both move as a whole, which the browser does without drawing the map anew in every frame
  const SLIDE = 40; // how far the drawings move, in pixels

  function slide(svg, old, [x, y], duration) {
    const shift = sign => `translate(${(sign * x * SLIDE).toFixed(1)}px, ${(sign * y * SLIDE).toFixed(1)}px)`;
    const ghost = handOver(svg, old, duration);
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration * 0.35, easing: 'linear', fill: 'forwards' });
    ghost.animate([{ transform: 'none' }, { transform: shift(-1) }], { duration: duration * 0.5, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }).finished.then(() => ghost.remove(), () => ghost.remove());
    svg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration * 0.75, delay: duration * 0.25, easing: 'linear', fill: 'backwards' });
    svg.animate([{ transform: shift(1) }, { transform: 'none' }], { duration, easing: 'cubic-bezier(0, 0, 0.2, 1)' });
  }

  // Where one world region lies from another on the map of the world, as a direction [x, y] of length 1 (y downwards), from the middle of the countries of the one to the middle of those of the other; [0, 0] where it cannot be told. Each country counts once, whatever its size, so that Russia does not draw Europe to the east and Asia lies to the right of it. hexes are those of the world (code: cells), regionOf gives the world region of a code
  function heading(hexes, regionOf, from, to) {
    const sums = { [from]: [0, 0, 0], [to]: [0, 0, 0] };
    for (const [code, cells] of Object.entries(hexes)) {
      const sum = sums[regionOf(code)];
      if (!sum || !cells.length) continue;
      const centres = cells.map(spot => middle(spot));
      sum[0] += centres.reduce((total, [x]) => total + x, 0) / cells.length;
      sum[1] += centres.reduce((total, [, y]) => total + y, 0) / cells.length;
      sum[2] += 1;
    }
    const [a, b] = [sums[from], sums[to]];
    if (!a[2] || !b[2]) return [0, 0];
    const dx = b[0] / b[2] - a[0] / a[2];
    const dy = b[1] / b[2] - a[1] / a[2];
    const length = Math.hypot(dx, dy);
    return length ? [dx / length, dy / length] : [0, 0];
  }

  // The country codes of the hexagon maps show where the map is drawn large enough to read them, and on a map that is zoomed in they stay at a size for reading; and the box of each map learns whether the map is wider than it. The old drawing of a move is left out: it would decide for the new one
  function fit() {
    document.querySelectorAll('.fx-hex > svg:not(.fx-hex-ghost)').forEach(svg => {
      const scale = svg.clientWidth / svg.viewBox.baseVal.width;
      if (!scale) return;
      svg.parentElement.classList.toggle('fx-hex-codes', FONT * scale >= CODE_MIN);
      svg.style.setProperty('--hex-code', `${Math.min(FONT, CODE_MAX / scale).toFixed(2)}px`);
      edges(svg.parentElement);
    });
  }

  return { HEX, HEX_CAP, HEX_PITCH, FONT, unpack, cell, middle, neighbours, outline, shape, plainLast, pieces, heart, bounds, viewBox, share, least, centreOf, centre, across, pan, snapshot, move, slide, heading, fit };
})();
