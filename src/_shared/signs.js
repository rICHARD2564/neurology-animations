/* 画面内的编号体征清单：逐条显示，悬停高亮 */
(function () {
  'use strict';
  function build(parent, o) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T;
    var x = o.x, w = o.w || 250, size = o.size || 14.5, lh = Math.round(size * 1.38);
    if (o.head) T(parent, x, o.y - 30, o.head, { 'font-size': 13, class: 't-mut' });
    var y = o.y, rows = [];
    o.signs.forEach(function (sg, k) {
      var g = S('g', { opacity: o.show ? 1 : 0, class: 'sl' }, parent);
      var cx = x + 12;
      S('circle', { cx: cx, cy: y - 5, r: 11, fill: sg.c || 'var(--acc)' }, g);
      T(g, cx, y - 0.5, sg.n != null ? String(sg.n) : String(k + 1), { 'font-size': 13, 'text-anchor': 'middle', class: 't-w t-b' });
      var tx = x + 30, first = (w - 30) / size;
      if (sg.tag) {
        var tw = sg.tag.length * 12.5 + 10;
        S('rect', { x: tx, y: y - 15, width: tw, height: 20, rx: 5, fill: 'none', stroke: sg.tagC || 'var(--mut)', 'stroke-width': 1.2 }, g);
        T(g, tx + tw / 2, y, sg.tag, { 'font-size': 12.5, 'text-anchor': 'middle', fill: sg.tagC || 'var(--mut)', class: 't-b' });
        first = (w - 30 - tw - 6) / size - .8;   // 给行末标点留位置
      }
      var lines = Sh.wrap(sg.text, first, (w - 30) / size);
      lines.forEach(function (ln, i) { T(g, i === 0 && sg.tag ? tx + (sg.tag.length * 12.5 + 16) : tx, y + i * lh, ln, { 'font-size': size }); });
      var yy = y + (lines.length - 1) * lh;
      if (sg.sub) {
        Sh.wrap(sg.sub, (w - 30) / 12.5).forEach(function (ln) { yy += 18; T(g, tx, yy, ln, { 'font-size': 12.5, class: 't-mut' }); });
      }
      S('rect', { x: x - 4, y: y - 18, width: w + 6, height: yy - y + 28, fill: 'transparent' }, g);
      if (o.onHover) {
        g.addEventListener('mouseenter', function () { o.onHover(k); });
        g.addEventListener('mouseleave', function () { o.onHover(-1); });
      }
      rows.push(g);
      y = yy + (o.gap || 32);
    });
    rows.bottom = y;
    return rows;
  }
  window.SignList = { build: build };
})();
