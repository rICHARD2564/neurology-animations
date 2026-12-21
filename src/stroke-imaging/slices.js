/* 示意性头颅轴位片：按“组织 → 灰度”在 CT / T1 / T2 / DWI / FLAIR 下着色。前方在上，患者右侧在画面左边。 */
var SLICES = (function () {
  // 各序列下的灰度（0 黑 – 1 白）
  var GRAY = {
    CT: { bg: 0, scalp: .12, bone: 1, gm: .56, wm: .46, csf: .07, blood: .93, oldblood: .5, chronic: .16, edema: .34, infarct: .3, early: .5, air: 0, nuc: .56 },
    T1: { bg: 0, scalp: .88, bone: .05, gm: .42, wm: .62, csf: .07, edema: .3, infarct: .3, early: .45, air: 0, nuc: .44 },
    T2: { bg: 0, scalp: .7, bone: .05, gm: .62, wm: .42, csf: .96, edema: .85, infarct: .85, early: .55, air: 0, nuc: .58 },
    DWI: { bg: 0, scalp: .1, bone: .06, gm: .36, wm: .32, csf: .08, edema: .3, infarct: .96, early: .96, air: 0, nuc: .36 },
    FLAIR: { bg: 0, scalp: .6, bone: .05, gm: .55, wm: .44, csf: .06, edema: .82, infarct: .86, early: .5, air: 0, nuc: .52 }
  };
  // 出血在 MRI 上随时间的信号（教材经典分期）
  var BLOOD = [
    { k: 'hyper', name: '超急性期 <24 h', hb: '氧合血红蛋白（长 T1、长 T2）', CT: .9, T1: .3, T2: .78 },
    { k: 'acute', name: '急性期 1～3 天', hb: '脱氧血红蛋白（长 T1、短 T2）', CT: .93, T1: .3, T2: .18 },
    { k: 'esub', name: '亚急性早期 3～7 天', hb: '细胞内高铁血红蛋白（短 T1、短 T2）', CT: .74, T1: .9, T2: .2 },
    { k: 'lsub', name: '亚急性晚期 7～14 天', hb: '细胞外高铁血红蛋白（短 T1、长 T2）', CT: .55, T1: .92, T2: .92 },
    { k: 'chronic', name: '慢性期 >14 天', hb: '含铁血黄素（长 T1、短 T2）', CT: .2, T1: .2, T2: .2, rim: true }
  ];
  function g2c(v) { var x = Math.round(Math.max(0, Math.min(1, v)) * 255); return 'rgb(' + x + ',' + x + ',' + x + ')'; }

  // 解剖：基底节层面
  function basal(S, sm, g) {
    var el = {};
    el.scalp = S('ellipse', { cx: 0, cy: 0, rx: 198, ry: 240 }, g);
    el.bone = S('ellipse', { cx: 0, cy: 0, rx: 190, ry: 232 }, g);
    el.csfOut = S('ellipse', { cx: 0, cy: 0, rx: 177, ry: 219 }, g);
    el.gm = S('ellipse', { cx: 0, cy: 0, rx: 174, ry: 216 }, g);
    el.wm = S('path', { d: sm(wmShape(), true, .8) }, g);
    // 脑沟（脑脊液）
    el.sulci = S('g', null, g);
    sulci().forEach(function (d) { S('path', { d: d, 'stroke-width': 3, fill: 'none' }, el.sulci); });
    el.fiss = S('path', { d: 'M0,-216 L0,-72 M0,118 L0,216', 'stroke-width': 4, fill: 'none' }, g);
    el.sylv = S('path', { d: 'M-172,-22 C-150,-20 -132,-14 -118,-6 M172,-22 C150,-20 132,-14 118,-6', 'stroke-width': 5, fill: 'none' }, g);
    // 深部核团
    el.nuc = S('g', null, g);
    [-1, 1].forEach(function (s) {
      S('path', { d: sm([[46 * s, -76], [60 * s, -60], [56 * s, -36], [42 * s, -40], [36 * s, -62]], true, .9) }, el.nuc); // 尾状核头
      S('path', { d: sm([[70 * s, -50], [100 * s, -32], [110 * s, 6], [100 * s, 44], [76 * s, 38], [66 * s, 0], [62 * s, -30]], true, .9) }, el.nuc); // 豆状核
      S('ellipse', { cx: 34 * s, cy: 42, rx: 22, ry: 28 }, el.nuc); // 丘脑
    });
    el.insula = S('path', { d: 'M-126,-40 C-122,-10 -122,20 -128,46 M126,-40 C122,-10 122,20 128,46', 'stroke-width': 7, fill: 'none' }, g);
    el.vent = S('g', null, g);
    [-1, 1].forEach(function (s) {
      S('path', { d: sm([[4 * s, -96], [24 * s, -92], [34 * s, -70], [26 * s, -40], [10 * s, -28], [4 * s, -40]], true, .9) }, el.vent);
      S('path', { d: sm([[16 * s, 96], [36 * s, 92], [46 * s, 120], [38 * s, 150], [24 * s, 140]], true, .9) }, el.vent);
    });
    S('rect', { x: -4, y: 14, width: 8, height: 46, rx: 4 }, el.vent);
    return el;
  }
  function wmShape() { var p = []; for (var i = 0; i < 40; i++) { var a = i / 40 * Math.PI * 2; var r = 1 + 0.06 * Math.sin(a * 9); p.push([Math.cos(a) * 140 * r, Math.sin(a) * 182 * r]); } return p; }
  function sulci() {
    var out = [];
    for (var i = 0; i < 18; i++) {
      var a = (i / 18) * Math.PI * 2 + 0.17, c = Math.cos(a), s = Math.sin(a);
      var x1 = c * 172, y1 = s * 214, x2 = c * 146, y2 = s * 184;
      out.push('M' + x1.toFixed(0) + ',' + y1.toFixed(0) + ' L' + x2.toFixed(0) + ',' + y2.toFixed(0));
    }
    return out;
  }
  // 后颅窝（脑桥）层面
  function fossa(S, sm, g) {
    var el = {};
    el.scalp = S('ellipse', { cx: 0, cy: 10, rx: 190, ry: 228 }, g);
    el.bone = S('path', { d: sm([[0, -200], [120, -186], [176, -120], [184, -20], [170, 90], [120, 190], [0, 228], [-120, 190], [-170, 90], [-184, -20], [-176, -120], [-120, -186]], true, .8) }, g);
    el.gm = S('g', null, g);
    S('ellipse', { cx: -100, cy: -60, rx: 62, ry: 92 }, el.gm);
    S('ellipse', { cx: 100, cy: -60, rx: 62, ry: 92 }, el.gm);
    S('ellipse', { cx: -72, cy: 112, rx: 88, ry: 76 }, el.gm);
    S('ellipse', { cx: 72, cy: 112, rx: 88, ry: 76 }, el.gm);
    el.wm = S('ellipse', { cx: 0, cy: 6, rx: 48, ry: 40 }, g); // 脑桥
    el.vent = S('g', null, g);
    S('path', { d: 'M-18,60 L18,60 L8,84 L-8,84 Z' }, el.vent); // 第四脑室
    S('path', { d: 'M-40,-50 C-20,-58 20,-58 40,-50 L36,-36 C20,-42 -20,-42 -36,-36 Z' }, el.vent); // 桥前池
    el.air = S('g', null, g);
    S('ellipse', { cx: -150, cy: 40, rx: 16, ry: 22 }, el.air); S('ellipse', { cx: 150, cy: 40, rx: 16, ry: 22 }, el.air);
    el.bone2 = S('path', { d: 'M-60,-110 L-20,-130 L20,-130 L60,-110 L48,-90 L-48,-90 Z' }, g);
    return el;
  }
  // 鞍上池层面（SAH 好看）
  function cistern(S, sm, g) {
    var el = {};
    el.scalp = S('ellipse', { cx: 0, cy: 0, rx: 198, ry: 238 }, g);
    el.bone = S('ellipse', { cx: 0, cy: 0, rx: 190, ry: 230 }, g);
    el.gm = S('ellipse', { cx: 0, cy: 0, rx: 176, ry: 216 }, g);
    el.wm = S('path', { d: sm(wmShape().map(function (p) { return [p[0] * .96, p[1] * .96]; }), true, .8) }, g);
    el.sulci = S('g', null, g); sulci().forEach(function (d) { S('path', { d: d, 'stroke-width': 3, fill: 'none' }, el.sulci); });
    el.mid = S('path', { d: sm([[-44, 34], [-30, 20], [0, 30], [30, 20], [44, 34], [40, 70], [20, 92], [0, 96], [-20, 92], [-40, 70]], true, .9) }, g); // 中脑
    el.cist = S('path', { d: 'M0,-34 L22,-20 L44,-18 L30,4 L46,24 L22,22 L0,30 L-22,22 L-46,24 L-30,4 L-44,-18 L-22,-20 Z' }, g); // 五角星鞍上池
    el.sylv = S('path', { d: 'M-44,-12 C-80,-20 -120,-26 -168,-30 M44,-12 C80,-20 120,-26 168,-30', 'stroke-width': 7, fill: 'none' }, g);
    el.fiss = S('path', { d: 'M0,-34 L0,-214 M0,96 L0,214', 'stroke-width': 5, fill: 'none' }, g);
    el.amb = S('path', { d: 'M-46,26 C-50,60 -36,92 0,104 C36,92 50,60 46,26', 'stroke-width': 5, fill: 'none' }, g); // 环池
    el.vent = S('g', null, g);
    [-1, 1].forEach(function (s) { S('ellipse', { cx: 70 * s, cy: 10, rx: 8, ry: 14 }, el.vent); });
    return el;
  }
  var BUILD = { basal: basal, fossa: fossa, cistern: cistern };

  function draw(parent, level, o) {
    var Sh = window.Shell, S = Sh.S, sm = Sh.smooth;
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(' + o.s + ')' }, parent);
    S('rect', { x: -260, y: -260, width: 520, height: 520, rx: 18, class: 'film' }, g);
    var el = BUILD[level](S, sm, g);
    var les = S('g', null, g);
    return { g: g, el: el, les: les, level: level };
  }
  // 按序列给结构着色
  function paint(sl, mod) {
    var G = GRAY[mod], el = sl.el;
    function fill(e, v) { if (!e) return; e.setAttribute('fill', g2c(v)); [].forEach.call(e.querySelectorAll ? e.querySelectorAll('*') : [], function (c) { if (c.getAttribute('fill') !== 'none') c.setAttribute('fill', g2c(v)); }); }
    function stroke(e, v) { if (!e) return; e.setAttribute('stroke', g2c(v)); [].forEach.call(e.querySelectorAll('*'), function (c) { c.setAttribute('stroke', g2c(v)); }); }
    fill(el.scalp, G.scalp); fill(el.bone, G.bone); fill(el.csfOut, G.csf); fill(el.gm, G.gm); fill(el.wm, G.wm);
    fill(el.nuc, G.nuc); fill(el.vent, G.csf); fill(el.cist, G.csf); fill(el.mid, G.wm); fill(el.air, G.air); fill(el.bone2, G.bone);
    stroke(el.sulci || { setAttribute: function () { }, querySelectorAll: function () { return []; } }, G.csf);
    ['fiss', 'sylv', 'amb'].forEach(function (k) { if (el[k]) el[k].setAttribute('stroke', g2c(G.csf)); });
    if (el.insula) el.insula.setAttribute('stroke', g2c(G.gm));
  }
  return { draw: draw, paint: paint, GRAY: GRAY, BLOOD: BLOOD, g2c: g2c };
})();
