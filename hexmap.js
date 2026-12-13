/* ================================================================
   Hexagon maps — hexmap.js
   What the hexagon maps of the Findings and the Report page share. The maps come with the data (db/parliaments.json, `hexmap`, drawn in scripts/hexgrid*.txt): rows of hexagons with a corner at the top, every second row half a hexagon to the right, a hexagon being [column, row]. Here are the geometry of the hexagons (where one lies, the outline of several), the size of the country codes on a map, and the move from one state of a map to another (the world and a world region are two drawings). Each page draws its own maps with these. Loaded before findings.js and app.js.
   ================================================================ */

const HEXMAP = (() => {
  const HEX = 20;                       // the width of a hexagon, in the units of the drawing
  const HEX_CAP = HEX / Math.sqrt(3) / 2; // the height of the slanted part at its top and at its bottom; a vertical side is twice as long
  const HEX_PITCH = HEX_CAP * 3;        // from one row to the next
  const FONT = 7.6;                 // the size of a country code in the units of the drawing: it stands in one hexagon
  const CODE_MIN = 6.5;             // a country code shows where it is at least this many pixels high
  const CODE_MAX = 13;              // and on a map that is zoomed in it grows no larger than this many pixels

  const middle = ([column, row]) => [(column + 0.5 + (row % 2 ? 0.5 : 0)) * HEX, row * HEX_PITCH + HEX_CAP * 2];

  // The hexagons across the six sides of one, clockwise from the upper right
  function neighbours([column, row]) {
    const shift = row % 2;
    return [[column + shift, row - 1], [column + 1, row], [column + shift, row + 1], [column - 1 + shift, row + 1], [column - 1, row], [column - 1 + shift, row - 1]];
  }

  // The outline of a set of hexagons as a path: the sides that no other hexagon of the set lies across, joined into closed lines. A corner is named by whole numbers (half widths across, the row it lies on, and whether it is the lower one of that row's two levels), so that a corner two hexagons share is the same point for both
  function outline(cells) {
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
      return `${(x * HEX / 2).toFixed(1)} ${(level * HEX_PITCH + low * HEX_CAP).toFixed(1)}`;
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

  // What a drawing shows: the given hexagons with some room around them, as { x, y, width, height }
  function bounds(cells, room) {
    const middles = cells.map(middle);
    const x = Math.min(...middles.map(middle => middle[0])) - room;
    const y = Math.min(...middles.map(middle => middle[1])) - room;
    return { x, y, width: Math.max(...middles.map(middle => middle[0])) + room - x, height: Math.max(...middles.map(middle => middle[1])) + room - y };
  }

  const viewBox = view => [view.x, view.y, view.width, view.height].map(value => value.toFixed(1)).join(' ');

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

  // The move from one state of a map to another, the world and a world region, which are two drawings: every country that is on both starts at its old place and size and moves and grows into its new shape; the others fade in, while the old drawing fades out above the new one; and the map changes its height
  function move(svg, old, duration) {
    const wrapper = svg.parentElement;
    const origin = wrapper.getBoundingClientRect();
    // Pixels for one unit of the new drawing
    const unit = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
    const easing = 'cubic-bezier(0.4, 0, 0.2, 1)';
    const late = { duration, easing: 'ease-in' };
    old.svg.setAttribute('class', 'fx-hex-ghost');
    old.svg.setAttribute('aria-hidden', 'true');
    Object.assign(old.svg.style, { left: `${old.left}px`, width: `${old.width}px`, height: `${old.height}px` });
    wrapper.append(old.svg);
    old.svg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration * 0.5, easing: 'ease-out', fill: 'forwards' }).finished.then(() => old.svg.remove(), () => old.svg.remove());
    wrapper.classList.add('fx-hex-moving');
    wrapper.animate([{ height: `${old.height}px` }, { height: `${svg.clientHeight}px` }], { duration, easing }).finished.then(() => wrapper.classList.remove('fx-hex-moving'), () => {});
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

  // The country codes of the hexagon maps show where the map is drawn large enough to read them, and on a map that is zoomed in they stay at a size for reading
  function fit() {
    document.querySelectorAll('.fx-hex > svg').forEach(svg => {
      const scale = svg.clientWidth / svg.viewBox.baseVal.width;
      svg.parentElement.classList.toggle('fx-hex-codes', FONT * scale >= CODE_MIN);
      svg.style.setProperty('--hex-code', `${Math.min(FONT, CODE_MAX / scale).toFixed(2)}px`);
    });
  }

  return { HEX, HEX_CAP, HEX_PITCH, FONT, middle, neighbours, outline, pieces, bounds, viewBox, snapshot, move, fit };
})();
