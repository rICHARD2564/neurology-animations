/* 视野小图（患者视角：左眼视野在左，右眼在右；每个圆的右半 = 患者右侧视野）。
   缺损类型：none | monoL | monoR | bitemporal | homR | homL | homRmac | homLmac | supR | supL | infR | infL | cortical | nasalL | nasalR */
(function () {
  'use strict';
  function half(cx, cy, r, side) { // side: 'R' 右半, 'L' 左半, 'U' 上半, 'D' 下半
    if (side === 'R') return 'M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 1 ' + cx + ',' + (cy + r) + ' Z';
    if (side === 'L') return 'M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 0 ' + cx + ',' + (cy + r) + ' Z';
  }
  function quad(cx, cy, r, q) { // q: 'UR','UL','DR','DL'
    var sx = q[1] === 'R' ? 1 : -1, sy = q[0] === 'U' ? -1 : 1;
    var x1 = cx, y1 = cy + sy * r, x2 = cx + sx * r, y2 = cy;
    var sweep = (sx * sy < 0) ? 1 : 0;
    return 'M' + cx + ',' + cy + ' L' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 0 ' + sweep + ' ' + x2 + ',' + y2 + ' Z';
  }
  function create(parent, o) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T;
    var g = S('g', { class: 'vf', transform: 'translate(' + o.x + ',' + o.y + ')' }, parent);
    var r = o.r || 22, gap = o.gap || 30;
    var eyes = { L: { cx: -gap - r * 0.1, cy: 0 }, R: { cx: gap + r * 0.1, cy: 0 } };
    if (o.title !== false) T(g, 0, -r - 10, o.title || '视野（患者视角）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var def = S('g', null, g), mac = S('g', null, g);
    ['L', 'R'].forEach(function (s) {
      var e = eyes[s];
      S('circle', { cx: e.cx, cy: e.cy, r: r, class: 'vf-bg' }, g);
      T(g, e.cx, r + 15, s === 'L' ? '左眼' : '右眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    });
    g.appendChild(def); g.appendChild(mac);
    ['L', 'R'].forEach(function (s) {
      var e = eyes[s];
      S('line', { x1: e.cx - r, y1: e.cy, x2: e.cx + r, y2: e.cy, class: 'vf-ax' }, g);
      S('line', { x1: e.cx, y1: e.cy - r, x2: e.cx, y2: e.cy + r, class: 'vf-ax' }, g);
      S('circle', { cx: e.cx, cy: e.cy, r: r, class: 'vf-rim' }, g);
    });
    var cur = 'none';
    function set(kind, op) {
      cur = kind; def.innerHTML = ''; mac.innerHTML = '';
      var parts = [];
      function add(eye, d) { parts.push(S('path', { d: d, class: 'vf-def' }, def)); }
      var L = eyes.L, R = eyes.R;
      switch (kind) {
        case 'monoL': add('L', circ(L)); break;
        case 'monoR': add('R', circ(R)); break;
        case 'cortical': add('L', circ(L)); add('R', circ(R)); break;
        case 'bitemporal': add('L', half(L.cx, L.cy, r, 'L')); add('R', half(R.cx, R.cy, r, 'R')); break;
        case 'nasalL': add('L', half(L.cx, L.cy, r, 'R')); break;
        case 'nasalR': add('R', half(R.cx, R.cy, r, 'L')); break;
        case 'homR': case 'homRmac': add('L', half(L.cx, L.cy, r, 'R')); add('R', half(R.cx, R.cy, r, 'R')); break;
        case 'homL': case 'homLmac': add('L', half(L.cx, L.cy, r, 'L')); add('R', half(R.cx, R.cy, r, 'L')); break;
        case 'supR': add('L', quad(L.cx, L.cy, r, 'UR')); add('R', quad(R.cx, R.cy, r, 'UR')); break;
        case 'supL': add('L', quad(L.cx, L.cy, r, 'UL')); add('R', quad(R.cx, R.cy, r, 'UL')); break;
        case 'infR': add('L', quad(L.cx, L.cy, r, 'DR')); add('R', quad(R.cx, R.cy, r, 'DR')); break;
        case 'infL': add('L', quad(L.cx, L.cy, r, 'DL')); add('R', quad(R.cx, R.cy, r, 'DL')); break;
      }
      if (/mac$/.test(kind)) {
        [L, R].forEach(function (e) { S('circle', { cx: e.cx, cy: e.cy, r: r * 0.24, class: 'vf-mac' }, mac); });
      }
      def.setAttribute('opacity', 0); mac.setAttribute('opacity', 0);
      Sh.fade(def, op == null ? 1 : op, 500); Sh.fade(mac, 1, 500);
    }
    function circ(e) { return 'M' + (e.cx - r) + ',' + e.cy + ' a' + r + ',' + r + ' 0 1 0 ' + (2 * r) + ',0 a' + r + ',' + r + ' 0 1 0 ' + (-2 * r) + ',0'; }
    return { g: g, set: set, get: function () { return cur; } };
  }
  window.VF = { create: create };
})();
