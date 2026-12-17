/* 腹侧面观：大脑—脑干—脊髓“纵柱”示意，演示锥体束交叉与脑神经出脑位置。
   坐标以中线 cx 为原点，患者右侧在画面左边。 */
var COLUMN = (function () {
  var NERVES = [ // [名称, 起点, 终点, 所在]
    ['Ⅲ', [14, 236], [60, 250], 'mid'], ['Ⅳ', [44, 222], [96, 232], 'mid'],
    ['Ⅴ', [64, 262], [120, 254], 'pons'], ['Ⅵ', [10, 312], [54, 332], 'pons'],
    ['Ⅶ', [60, 300], [116, 306], 'pons'], ['Ⅷ', [62, 306], [118, 322], 'pons'],
    ['Ⅸ', [42, 328], [100, 342], 'med'], ['Ⅹ', [42, 340], [102, 360], 'med'],
    ['Ⅺ', [34, 372], [94, 392], 'med'], ['Ⅻ', [20, 356], [62, 380], 'med']
  ];
  var NUC = { 'Ⅲ': [7, 210], 'Ⅳ': [18, 224], 'Ⅴ': [36, 262], 'Ⅵ': [12, 288], 'Ⅶ': [36, 296], 'Ⅷ': [56, 286], 'Ⅸ': [30, 328], 'Ⅹ': [20, 338], 'Ⅺ': [28, 372], 'Ⅻ': [8, 352] };
  var CST = [[96, 52], [74, 100], [54, 150], [30, 206], [26, 272], [13, 340], [9, 390], [-8, 404], [-20, 418], [-21, 470], [-21, 528]];
  var LES = {
    cap: { c: [54, 150], rx: 15, ry: 15, cut: [] },
    mid: { c: [22, 224], rx: 18, ry: 16, cut: ['Ⅲ'] },
    pons: { c: [30, 300], rx: 28, ry: 16, cut: ['Ⅵ', 'Ⅶ'] },
    med: { c: [13, 354], rx: 14, ry: 19, cut: ['Ⅻ'] },
    cord: { c: [19, 455], rx: 13, ry: 14, cut: [] }
  };
  function draw(parent, cx) {
    var Sh = window.Shell, S = Sh.S, sm = Sh.smooth, T = Sh.T;
    var g = S('g', { transform: 'translate(' + cx + ',14) scale(0.95)', class: 'col' }, parent);
    // 小脑（从腹侧看在脑干两旁后方）
    [-1, 1].forEach(function (s) { S('ellipse', { cx: 104 * s, cy: 322, rx: 54, ry: 40, class: 'col-cb' }, g); });
    // 大脑半球
    var hemi = [[6, 52], [40, 40], [96, 47], [142, 76], [162, 118], [158, 158], [132, 188], [92, 200], [54, 196], [30, 184], [8, 168]];
    [-1, 1].forEach(function (s) {
      var pts = hemi.map(function (p) { return [p[0] * s, p[1]]; });
      S('path', { d: sm(pts, true, .9), class: 'tis' }, g);
      S('ellipse', { cx: 80 * s, cy: 142, rx: 19, ry: 26, class: 'col-gm' }, g);
      S('ellipse', { cx: 30 * s, cy: 152, rx: 17, ry: 19, class: 'col-gm' }, g);
    });
    T(g, 80, 146, '豆状核', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 30, 156, '丘脑', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 112, 40, '中央前回', { 'font-size': 12, class: 't-mut' });
    // 脑干与脊髓
    var mid = [[0, 196], [28, 194], [44, 204], [46, 222], [40, 238], [0, 240]];
    var med = [[0, 306], [46, 308], [49, 328], [43, 360], [33, 392], [26, 404], [0, 406]];
    S('path', { d: sm(mid.concat(Sh.mirror(mid, 0).reverse().slice(1, -1)), true, .8), class: 'tis' }, g);
    S('path', { d: sm(med.concat(Sh.mirror(med, 0).reverse().slice(1, -1)), true, .8), class: 'tis' }, g);
    S('ellipse', { cx: 0, cy: 272, rx: 72, ry: 41, class: 'tis' }, g);
    S('path', { d: 'M-24,404 L-24,432 C-29,446 -29,474 -24,488 L-23,528 L23,528 L24,488 C29,474 29,446 24,432 L24,404 Z', class: 'tis' }, g);
    [-1, 1].forEach(function (s) {
      S('ellipse', { cx: 13 * s, cy: 352, rx: 9, ry: 36, class: 'col-pyr' }, g);
      S('ellipse', { cx: 33 * s, cy: 338, rx: 9, ry: 19, class: 'col-ol' }, g);
    });
    S('line', { x1: 0, y1: 200, x2: 0, y2: 528, class: 'sec-mid' }, g);
    // 层面名
    var lv = S('g', { class: 'col-lv' }, g);
    [['中脑', 218, 'mid'], ['脑桥', 272, 'pons'], ['延髓', 350, 'med'], ['颈髓', 466, 'cord']].forEach(function (a) {
      T(lv, -160, a[1] + 5, a[0], { 'font-size': 14, 'text-anchor': 'end', class: 't-mut col-lvt', 'data-lv': a[2] });
    });
    T(g, -160, 128, '大脑', { 'font-size': 14, 'text-anchor': 'end', class: 't-mut' });
    T(g, 0, 425, '锥体交叉', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut halo' });
    // 脑神经
    var nerves = {}, nuc = {};
    NERVES.forEach(function (n) {
      [-1, 1].forEach(function (s) {
        var side = s > 0 ? 'L' : 'R';
        var p = S('path', { d: 'M' + n[1][0] * s + ',' + n[1][1] + ' Q' + ((n[1][0] + n[2][0]) / 2 * s) + ',' + ((n[1][1] + n[2][1]) / 2 + 5) + ' ' + n[2][0] * s + ',' + n[2][1], class: 'col-n' + (n[0] === 'Ⅴ' ? ' col-n5' : '') }, g);
        var t = T(g, (n[2][0] + 6) * s, n[2][1] + 5, n[0], { 'font-size': 13, 'text-anchor': s > 0 ? 'start' : 'end', class: 'col-nt' });
        nerves[n[0] + side] = { p: p, t: t, lv: n[3] };
        var q = NUC[n[0]];
        var c = S('circle', { cx: q[0] * s, cy: q[1], r: 4.2, class: 'col-nuc', opacity: 0 }, g);
        nuc[n[0] + side] = c;
      });
    });
    // 锥体束（两侧）
    var tracts = {};
    [-1, 1].forEach(function (s) {
      var side = s > 0 ? 'L' : 'R';
      var pts = CST.map(function (p) { return [p[0] * s, p[1]]; });
      var d = sm(pts, false, 1);
      var base = S('path', { d: d, class: 'col-cst' }, g);
      var dead = S('path', { d: d, class: 'col-cst-dead', opacity: 0 }, g);
      var dots = S('g', null, g);
      tracts[side] = { base: base, dead: dead, dots: dots, len: base.getTotalLength(), list: [] };
      for (var i = 0; i < 7; i++) tracts[side].list.push(S('circle', { r: 4, class: 'col-dot' }, dots));
    });
    T(g, -21, 541, '→ 右侧肢体', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    T(g, 21, 541, '左侧肢体 ←', { 'font-size': 12, 'text-anchor': 'start', class: 't-mut' });
    var lesG = S('g', null, g);
    var state = { block: { L: null, R: null } };
    function setLesion(key, side) {
      lesG.innerHTML = '';
      state.block = { L: null, R: null };
      for (var k in nerves) { nerves[k].p.classList.remove('cut'); }
      Object.keys(tracts).forEach(function (sd) { var tr = tracts[sd]; tr.dead.setAttribute('opacity', 0); tr.dead.style.strokeDasharray = ''; });
      if (!key) return;
      var L = LES[key], s = side === 'L' ? 1 : -1;
      var c = [L.c[0] * s, L.c[1]];
      S('ellipse', { cx: c[0], cy: c[1], rx: L.rx, ry: L.ry, class: 'les' }, lesG);
      L.cut.forEach(function (n) { nerves[n + side].p.classList.add('cut'); });
      // 找出被病灶截断的锥体束及截断位置
      Object.keys(tracts).forEach(function (sd) {
        var tr = tracts[sd], best = 1e9, at = 0;
        for (var l = 0; l <= tr.len; l += 2) {
          var p = tr.base.getPointAtLength(l), dx = (p.x - c[0]) / L.rx, dy = (p.y - c[1]) / L.ry, d = dx * dx + dy * dy;
          if (d < best) { best = d; at = l; }
        }
        if (best <= 1.05) {
          state.block[sd] = at;
          tr.dead.setAttribute('opacity', 1);
          tr.dead.style.strokeDasharray = '0 ' + at.toFixed(0) + ' ' + (tr.len - at + 10).toFixed(0);
        }
      });
    }
    function nucleiShow(lvList) {
      for (var k in nuc) {
        var on = lvList && lvList.indexOf(nerves[k].lv) >= 0;
        Sh.fade(nuc[k], on ? 1 : 0, 250);
        nerves[k].p.classList.toggle('hot', !!on);
        nerves[k].t.classList.toggle('hot', !!on);
      }
      [].forEach.call(lv.querySelectorAll('.col-lvt'), function (t) { t.classList.toggle('hot', !!(lvList && lvList.indexOf(t.getAttribute('data-lv')) >= 0)); });
    }
    function tick(t) {
      Object.keys(tracts).forEach(function (sd) {
        var tr = tracts[sd], n = tr.list.length;
        tr.list.forEach(function (c, i) {
          var l = ((t / 1000 * 120) + i * tr.len / n) % tr.len;
          var blk = state.block[sd];
          var hide = blk != null && l > blk;
          var p = tr.base.getPointAtLength(hide ? blk : l);
          c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
          c.setAttribute('opacity', hide ? 0 : (blk != null && l > blk - 30 ? ((blk - l) / 30).toFixed(2) : 1));
        });
      });
    }
    return { g: g, setLesion: setLesion, nuclei: nucleiShow, tick: tick, nerves: nerves };
  }
  return { draw: draw, LES: LES };
})();
