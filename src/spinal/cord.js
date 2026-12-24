/* 脊髓横断面（后方在上，患者右侧在左）与纵向节段示意 */
var CORD = (function () {
  var C = { mot: 'var(--mot)', dc: 'var(--dcml)', st: 'var(--stt)', cb: 'var(--cb)', gm: 'var(--gm)', cn: 'var(--cn)', sy: 'var(--sym)' };
  var GRAY = [[0, -12], [14, -20], [30, -44], [44, -80], [52, -104], [64, -108], [68, -96], [58, -64], [50, -30], [64, -14], [80, -6], [82, 6], [70, 14], [80, 34], [86, 60], [80, 82], [64, 92], [46, 82], [32, 56], [18, 24], [0, 16]];
  var ST = [
    { k: 'dc', name: '后索（薄束、楔束）', c: C.dc, el: 'path', pts: [[3, -115], [30, -113], [50, -108], [44, -84], [30, -54], [16, -28], [6, -18], [3, -40]], lab: [46, -184] },
    { k: 'lcst', name: '皮质脊髓侧束', c: C.mot, el: 'ellipse', a: [104, -30, 26, 30], lab: [156, -80] },
    { k: 'scb', name: '脊髓小脑束', c: C.cb, el: 'ellipse', a: [140, 8, 8, 44], lab: [158, 12] },
    { k: 'stt', name: '脊髓丘脑束', c: C.st, el: 'ellipse', a: [110, 54, 16, 24], lab: [154, 84] },
    { k: 'acst', name: '皮质脊髓前束', c: C.mot, el: 'ellipse', a: [14, 98, 9, 13], lab: [100, 147] },
    { k: 'vh', name: '前角', c: 'var(--org)', el: 'ellipse', a: [62, 58, 20, 27], lab: [128, 128] },
    { k: 'dh', name: '后角', c: C.st, el: 'ellipse', a: [52, -70, 10, 30, 12], lab: null },
    { k: 'lh', name: '侧角', c: C.sy, el: 'ellipse', a: [78, 0, 6, 8], lab: null }
  ];
  var ASA = [[-160, -34], [-62, -34], [-46, -12], [0, -6], [46, -12], [62, -34], [160, -34], [160, 130], [-160, 130]];
  var LES = {
    transverse: { bi: true, shape: 'all' },
    hemisection: { shape: [[0, -125], [160, -125], [160, 125], [0, 125]] },
    anterior: { bi: true, shape: ASA },
    posterior: { bi: true, shape: [[-56, -122], [56, -122], [48, -96], [30, -54], [14, -24], [0, -18], [-14, -24], [-30, -54], [-48, -96]] },
    scd: { bi: true, keys: ['dc', 'lcst'] },
    syrinx: { bi: true, shape: 'syrinx' },
    als: { bi: true, keys: ['vh', 'lcst', 'acst'] }
  };
  function draw(parent, o) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T, sm = Sh.smooth;
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(' + o.s + ')' }, parent);
    var defs = S('defs', null, g);
    var cid = 'cc' + Math.floor(Math.random() * 1e6);
    var cp = S('clipPath', { id: cid }, defs); S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 116 }, cp);
    // 神经根
    var roots = {};
    ['L', 'R'].forEach(function (sd) {
      var sx = sd === 'L' ? 1 : -1;
      roots['dr' + sd] = S('path', { d: sm([[176 * sx, -172], [126 * sx, -146], [84 * sx, -122], [60 * sx, -109]], false), class: 'root' }, g);
      roots['drg' + sd] = S('ellipse', { cx: 150 * sx, cy: -160, rx: 17, ry: 10, class: 'drg', transform: 'rotate(' + (28 * sx) + ' ' + 150 * sx + ' -160)' }, g);
      roots['vr' + sd] = S('path', { d: sm([[66 * sx, 88], [88 * sx, 120], [116 * sx, 156]], false), class: 'root' }, g);
    });
    S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 116, class: 'tis' }, g);
    var art = { asa: S('path', { d: sm(ASA, true, .3), class: 'artz', 'clip-path': 'url(#' + cid + ')', opacity: 0 }, g) };
    var gray = GRAY.concat(Sh.mirror(GRAY, 0).reverse().slice(1, -1));
    S('path', { d: sm(gray, true, .8), class: 'cgray' }, g);
    S('path', { d: 'M0,-116 L0,-22', class: 'sec-mid' }, g);
    S('path', { d: 'M-5,116 L0,98 L5,116', class: 'fiss' }, g);
    var el = {};
    ['L', 'R'].forEach(function (sd) {
      var sg = S('g', { transform: sd === 'R' ? 'scale(-1,1)' : null }, g);
      ST.forEach(function (st) {
        var e;
        if (st.el === 'ellipse') e = S('ellipse', { cx: st.a[0], cy: st.a[1], rx: st.a[2], ry: st.a[3], transform: st.a[4] ? 'rotate(' + st.a[4] + ' ' + st.a[0] + ' ' + st.a[1] + ')' : null }, sg);
        else e = S('path', { d: sm(st.pts, true, .9) }, sg);
        e.setAttribute('class', 'st');
        e.style.setProperty('--c', st.c);
        el[st.k + '_' + sd] = e;
      });
    });
    el.awc = S('path', { d: 'M-44,22 C-20,30 20,30 44,22', class: 'awc' }, g);
    S('circle', { cx: 0, cy: 2, r: 5, class: 'canal' }, g);
    var labs = {};
    ['L', 'R'].forEach(function (sd) {
      var sx = sd === 'L' ? 1 : -1;
      ST.forEach(function (st) {
        if (!st.lab) return;
        var lg = S('g', { class: 'sec-lab', opacity: 0 }, g);
        var px = (st.a ? st.a[0] : 30) * sx, py = st.a ? st.a[1] : -90;
        S('line', { x1: px, y1: py, x2: (st.lab[0] - 4) * sx, y2: st.lab[1] - 5, class: 'lead' }, lg);
        T(lg, st.lab[0] * sx, st.lab[1], st.name, { 'font-size': 13.5, 'text-anchor': sx > 0 ? 'start' : 'end', class: 'halo' });
        labs[st.k + '_' + sd] = lg;
      });
    });
    var awcLab = S('g', { class: 'sec-lab', opacity: 0 }, g);
    S('line', { x1: 0, y1: 28, x2: -30, y2: 150, class: 'lead' }, awcLab);
    T(awcLab, -34, 162, '白质前连合', { 'font-size': 14, 'text-anchor': 'end', class: 'halo' });
    labs.awc = awcLab;
    T(g, 0, -128, '后（背侧）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 0, 136, '前（腹侧）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var lesG = S('g', { 'clip-path': 'url(#' + cid + ')' }, g);
    var fx = S('g', null, g);
    function lesion(key, side) {
      lesG.innerHTML = '';
      var L = LES[key]; if (!L) return null;
      var sx = side === 'R' ? -1 : 1, out = [];
      if (L.shape === 'all') out.push(S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 116, class: 'les' }, lesG));
      else if (L.shape === 'syrinx') out.push(S('ellipse', { cx: 0, cy: 6, rx: 30, ry: 24, class: 'les syr' }, lesG));
      else if (L.shape) out.push(S('path', { d: sm(L.shape.map(function (p) { return [p[0] * sx, p[1]]; }), true, .4), class: 'les' }, lesG));
      if (L.keys) L.keys.forEach(function (k) { ['L', 'R'].forEach(function (sd) { var e = el[k + '_' + sd]; var c = e.cloneNode(); c.setAttribute('class', 'les'); c.removeAttribute('style'); lesG.appendChild(c); out.push(c); }); });
      return out;
    }
    return { g: g, el: el, labs: labs, roots: roots, art: art, lesion: lesion, fx: fx };
  }

  // 纵向节段示意
  var SEG = (function () {
    var a = [], y = 60;
    for (var i = 1; i <= 8; i++) { a.push(['C' + i, y, y + 13.5]); y += 13.5; }
    for (i = 1; i <= 12; i++) { a.push(['T' + i, y, y + 17]); y += 17; }
    for (i = 1; i <= 5; i++) { a.push(['L' + i, y, y + 12]); y += 12; }
    for (i = 1; i <= 5; i++) { a.push(['S' + i, y, y + 7]); y += 7; }
    return a;
  })();
  function segY(name, end) { var s = SEG.filter(function (x) { return x[0] === name; })[0]; return s ? (end ? s[2] : s[1]) : 0; }
  function long(parent, o) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T;
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ')' }, parent);
    var cx = 0;
    function wAt(y) {
      var w = 15;
      var ce1 = segY('C5'), ce2 = segY('T2', 1), le1 = segY('L1'), le2 = segY('S2', 1), con = segY('S3');
      if (y > ce1 && y < ce2) w += 6 * Math.sin(Math.PI * (y - ce1) / (ce2 - ce1));
      if (y > le1 && y < le2) w += 6 * Math.sin(Math.PI * (y - le1) / (le2 - le1));
      if (y > con) w = Math.max(2, 15 * (1 - (y - con) / 46));
      return w;
    }
    var pts = [], y;
    for (y = 52; y <= 500; y += 4) pts.push([cx + wAt(y), y]);
    var back = []; for (y = 500; y >= 52; y -= 4) back.push([cx - wAt(y), y]);
    // 马尾
    for (var i = 0; i < 9; i++) S('path', { d: 'M' + (cx - 10 + i * 2.5) + ',' + (segY('L2') + 10 * (i % 3)) + ' C' + (cx - 16 + i * 4) + ',490 ' + (cx - 22 + i * 5.5) + ',510 ' + (cx - 24 + i * 6) + ',532', class: 'cauda' }, g);
    S('path', { d: 'M' + pts.concat(back).map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L') + 'Z', class: 'tis' }, g);
    SEG.forEach(function (s, i) {
      S('line', { x1: cx - wAt(s[1]), y1: s[1], x2: cx + wAt(s[1]), y2: s[1], class: 'segl' }, g);
      if (/^(C1|C4|C5|C8|T1|T2|T4|T6|T8|T10|T12|L1|L3|L5|S1|S3|S5)$/.test(s[0])) T(g, cx + 30, (s[1] + s[2]) / 2 + 4, s[0], { 'font-size': 11.5, class: 't-mut' });
    });
    [['颈髓', segY('C1'), segY('C8', 1)], ['胸髓', segY('T1'), segY('T12', 1)], ['腰髓', segY('L1'), segY('L5', 1)], ['骶髓', segY('S1'), segY('S5', 1)]].forEach(function (b) {
      S('path', { d: 'M' + (cx - 34) + ',' + (b[1] + 1) + ' l-6,0 l0,' + (b[2] - b[1] - 2) + ' l6,0', class: 'brk' }, g);
      T(g, cx - 46, (b[1] + b[2]) / 2 + 5, b[0], { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' });
    });
    T(g, cx + 30, 524, '马尾', { 'font-size': 12, class: 't-mut' });
    var hl = S('g', null, g);
    function mark(y1, y2, label) {
      hl.innerHTML = '';
      var r = S('rect', { x: cx - 26, y: y1, width: 52, height: Math.max(4, y2 - y1), rx: 6, class: 'seg-hl', opacity: 0 }, hl);
      Sh.fade(r, 1, 400);
    }
    return { g: g, mark: mark, segY: segY };
  }
  return { draw: draw, long: long, LES: LES, segY: segY };
})();
