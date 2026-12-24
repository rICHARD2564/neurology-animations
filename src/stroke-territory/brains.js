/* 大脑外侧面、内侧面、冠状面的动脉供血区示意，以及 Willis 环。前方在左。 */
var BRAINS = (function () {
  var COL = { aca: '#4f8fdc', mca: '#f0a33a', pca: '#3fb37a', lsa: '#b05fd6', vb: '#3fb37a' };
  var LAT = {
    name: '外侧面（左半球，前方在左）',
    outline: [[40, 150], [26, 118], [34, 82], [60, 52], [100, 30], [150, 16], [210, 10], [270, 12], [326, 24], [374, 46], [412, 78], [438, 114], [448, 150], [440, 178], [418, 196], [392, 206], [360, 212], [318, 218], [270, 222], [222, 220], [182, 212], [150, 198], [128, 182], [118, 168], [110, 158], [90, 162], [62, 160]],
    sulci: [
      [[112, 158], [160, 145], [220, 133], [270, 125], [296, 108]],
      [[262, 12], [250, 42], [236, 78], [222, 112], [214, 130]],
      [[230, 14], [216, 58], [200, 104], [192, 126]],
      [[292, 18], [280, 58], [266, 96], [256, 118]],
      [[156, 178], [220, 167], [288, 157], [334, 134]],
      [[90, 60], [150, 50], [200, 54]],
      [[70, 112], [130, 104], [190, 100]]
    ],
    dashed: [[[382, 48], [404, 120], [406, 204]]],
    terr: {
      aca: [[16, 104], [30, 64], [66, 36], [120, 14], [190, 0], [260, 0], [320, 10], [372, 30], [396, 52], [384, 62], [340, 46], [290, 36], [230, 32], [170, 36], [110, 52], [66, 78], [40, 114]],
      pca: [[390, 50], [476, 90], [476, 236], [180, 236], [190, 216], [250, 214], [320, 206], [372, 196], [404, 160], [402, 100]],
      mcaSup: [[0, 0], [318, 0], [318, 28], [302, 98], [270, 124], [220, 132], [160, 144], [110, 157], [0, 175]],
      mcaInf: [[318, 0], [480, 0], [480, 240], [0, 240], [0, 175], [110, 157], [160, 144], [220, 132], [270, 124], [302, 98], [318, 28]]
    },
    mcaParts: ['mcaSup', 'mcaInf'], cut: ['aca', 'pca'],
    areas: [
      { k: 'broca', name: 'Broca 区', e: [150, 142, 21, 13], lab: [104, 236] },
      { k: 'wernicke', name: 'Wernicke 区', e: [298, 160, 25, 12], lab: [300, 238] },
      { k: 'angular', name: '角回', e: [350, 112, 15, 12], lab: [352, 88] },
      { k: 'motor', name: '中央前回', e: null, lab: [190, -8] }
    ],
    homun: [['面', 213, 123], ['上肢', 228, 88], ['下肢→', 246, 26]],
    lobes: [['额叶', 110, 92], ['顶叶', 330, 70], ['颞叶', 230, 196], ['枕叶', 420, 158]]
  };
  var MED = {
    name: '内侧面（前方在左）',
    outline: [[30, 140], [24, 104], [40, 64], [80, 34], [140, 14], [210, 6], [280, 10], [340, 26], [392, 54], [428, 92], [446, 132], [440, 166], [416, 186], [380, 196], [330, 200], [290, 204], [272, 206], [246, 206], [226, 198], [180, 190], [150, 172], [120, 160], [84, 166], [52, 160]],
    sulci: [
      [[96, 112], [150, 86], [220, 72], [300, 74], [350, 92]],
      [[360, 36], [372, 118]],
      [[372, 118], [408, 134], [444, 144]],
      [[262, 8], [256, 30]]
    ],
    dashed: [],
    terr: {
      aca: [[16, 150], [16, 60], [80, 16], [200, -4], [300, 0], [358, 24], [368, 60], [366, 104], [344, 118], [300, 100], [240, 96], [180, 102], [138, 124], [118, 158], [64, 170]],
      pca: [[358, 24], [480, 70], [480, 230], [150, 230], [160, 190], [210, 178], [250, 166], [300, 150], [344, 126], [366, 104], [368, 60]]
    },
    cut: [],
    cc: true, thal: [252, 146, 36, 19], stem: [[238, 184], [268, 184], [276, 236], [244, 236]],
    areas: [
      { k: 'para', name: '旁中央小叶（下肢、排尿）', e: [256, 24, 36, 14], lab: [206, -10] },
      { k: 'visual', name: '视皮质（距状沟）', e: [410, 134, 32, 9], lab: [344, 222] },
      { k: 'thal', name: '丘脑', e: null, lab: [214, 172] }
    ],
    lobes: [['额叶', 96, 80], ['顶叶', 330, 54], ['枕叶', 420, 112], ['扣带回', 190, 82]]
  };
  var COR = {
    name: '冠状面（经内囊，患者右侧在左）',
    hemi: [[234, 20], [290, 10], [352, 22], [404, 58], [436, 108], [442, 150], [426, 184], [394, 208], [354, 218], [318, 210], [300, 192], [294, 170], [276, 164], [252, 172], [236, 178]],
    vent: [[240, 58], [262, 60], [270, 84], [256, 98], [240, 94]],
    caud: [272, 84, 12, 17], put: [334, 120, 20, 33], gp: [308, 126, 10, 22], thal: [256, 140, 18, 20],
    ic: [[282, 64], [298, 70], [288, 110], [272, 150], [260, 146], [272, 106]],
    sylv: [[442, 146], [404, 140], [374, 128]],
    terr: {
      aca: [[232, 14], [300, 4], [322, 14], [292, 40], [262, 56], [244, 92], [232, 112]],
      mca: [[300, 4], [370, 14], [430, 60], [458, 124], [452, 176], [424, 206], [376, 228], [328, 226], [350, 196], [372, 158], [368, 112], [334, 64], [300, 40], [322, 14]],
      lsa: [[266, 66], [298, 58], [352, 84], [360, 152], [318, 166], [290, 156], [268, 122], [260, 92]],
      pca: [[236, 120], [268, 118], [278, 140], [268, 162], [240, 162]]
    }
  };

  function clipPath(defs, id, pts, Sh) { var c = Sh.S('clipPath', { id: id }, defs); Sh.S('path', { d: Sh.smooth(pts, true, .8) }, c); return 'url(#' + id + ')'; }

  // 通用：外侧面 / 内侧面
  function surface(parent, def, o, uid) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T, sm = Sh.smooth;
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(' + o.s + ')' }, parent);
    var defs = S('defs', null, g);
    var clip = clipPath(defs, uid + 'c', def.outline, Sh);
    var mask = null;
    if (def.cut && def.cut.length) {
      var m = S('mask', { id: uid + 'm', maskUnits: 'userSpaceOnUse', x: -20, y: -30, width: 520, height: 300 }, defs);
      S('rect', { x: -20, y: -30, width: 520, height: 300, fill: '#fff' }, m);
      def.cut.forEach(function (k) { S('path', { d: sm(def.terr[k], true, .7), fill: '#000' }, m); });
      mask = 'url(#' + uid + 'm)';
    }
    S('path', { d: sm(def.outline, true, .8), class: 'tis cortex' }, g);
    var terr = {}, inf = {};
    var tg = S('g', { 'clip-path': clip }, g);
    Object.keys(def.terr).forEach(function (k) {
      var art = /^mca/.test(k) ? 'mca' : k;
      var p = S('path', { d: sm(def.terr[k], true, .7), class: 'terr', fill: COL[art], mask: /^mca/.test(k) ? mask : null }, tg);
      terr[k] = p;
      var q = S('path', { d: sm(def.terr[k], true, .7), class: 'inf', mask: /^mca/.test(k) ? mask : null, opacity: 0 }, tg);
      inf[k] = q;
    });
    var thal = null;
    if (def.thal) {
      thal = S('ellipse', { cx: def.thal[0], cy: def.thal[1], rx: def.thal[2], ry: def.thal[3], class: 'terr', fill: COL.pca }, g);
      terr.thal = thal;
      inf.thal = S('ellipse', { cx: def.thal[0], cy: def.thal[1], rx: def.thal[2], ry: def.thal[3], class: 'inf', opacity: 0 }, g);
    }
    if (def.cc) {
      S('path', { d: 'M126,126 C150,96 210,84 262,86 C312,88 346,102 352,124 C342,112 312,102 262,102 C212,102 166,112 140,132 Z', class: 'cc' }, g);
    }
    if (def.stem) S('path', { d: sm(def.stem, true, .5), class: 'tis' }, g);
    window.Atlas[def.thal ? 'brainMed' : 'brainLat'](g, { clip: sm(def.outline, true, .8) }); if (def.thal) { var AX = window.Atlas, cw = S('g', { class: 'flat' }, g); AX.shade(cw, 'M150,136 C146,120 166,106 262,96 C310,98 336,112 340,138 C330,160 300,180 262,196 C240,200 214,200 198,188 C186,170 158,156 150,136 Z', .26, 5); AX.tube(cw, 'M338,129 C312,119 276,117 246,125 C224,132 210,143 204,159', 6, 'var(--wm)'); AX.solid(cw, 'M172,152 C156,153 139,147 131,133 C124,118 134,104 152,97 C186,84 226,81 262,82 C306,83 340,91 354,109 C362,120 360,134 349,137 C340,139 334,132 331,124 C321,108 294,99 262,98 C226,97 190,101 165,111 C151,117 145,126 149,134 C153,142 162,147 172,152 Z', 'var(--wm)', { ao: 7, aoo: .4, rim: 1.8, sw: 1 }).setAttribute('opacity', .72); }
    (def.dashed || []).forEach(function (p) { S('path', { d: sm(p, false), class: 'sulc dash' }, g); });
    S('path', { d: sm(def.outline, true, .8), class: 'outl' }, g);
    var areas = {};
    def.areas.forEach(function (a) {
      var ag = S('g', { class: 'area', opacity: .9 }, g);
      if (a.e) S('ellipse', { cx: a.e[0], cy: a.e[1], rx: a.e[2], ry: a.e[3], class: 'area-e' }, ag);
      T(ag, a.lab[0], a.lab[1], a.name, { 'font-size': 13, class: 'halo area-t' });
      if (a.e) S('line', { x1: a.e[0], y1: a.e[1] + (a.lab[1] > a.e[1] ? a.e[3] : -a.e[3]), x2: a.lab[0] + 16, y2: a.lab[1] + (a.lab[1] > a.e[1] ? -12 : 4), class: 'lead' }, ag);
      areas[a.k] = ag;
    });
    (def.homun || []).forEach(function (h) { T(g, h[1], h[2], h[0], { 'font-size': 11.5, class: 'homun halo', 'text-anchor': 'middle' }); });
    (def.lobes || []).forEach(function (l) { T(g, l[1], l[2], l[0], { 'font-size': 13, class: 't-mut halo', 'text-anchor': 'middle' }); });
    T(g, 0, -14, def.name, { 'font-size': 14, class: 't-b' });
    return { g: g, terr: terr, inf: inf, areas: areas };
  }

  function coronal(parent, o, uid) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T, sm = Sh.smooth, D = COR;
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(' + o.s + ')' }, parent);
    var defs = S('defs', null, g);
    var terr = {}, inf = {};
    ['R', 'L'].forEach(function (side) {
      var sg = S('g', { transform: side === 'R' ? 'translate(460,0) scale(-1,1)' : null }, g);
      var clip = clipPath(defs, uid + side, D.hemi, Sh);
      S('path', { d: sm(D.hemi, true, .8), class: 'tis wmx' }, sg);
      window.Atlas.ribbon(sg, sm(D.hemi, true, .8), { w: 6.5, step: 25, len: 19, seed: side === 'R' ? 11 : 29, skip: function (x, y) { return x < 262 && y > 36; } });
      var tg = S('g', { 'clip-path': clip }, sg);
      ['aca', 'mca', 'lsa', 'pca'].forEach(function (k) {
        terr[k + side] = S('path', { d: sm(D.terr[k], true, .7), class: 'terr', fill: COL[k] }, tg);
        inf[k + side] = S('path', { d: sm(D.terr[k], true, .7), class: 'inf', opacity: 0 }, tg);
      });
      S('path', { d: sm(D.vent, true, .8), class: 'csf' }, sg);
      S('ellipse', { cx: D.caud[0], cy: D.caud[1], rx: D.caud[2], ry: D.caud[3], class: 'gmx' }, sg);
      S('ellipse', { cx: D.put[0], cy: D.put[1], rx: D.put[2], ry: D.put[3], class: 'gmx' }, sg);
      S('ellipse', { cx: D.gp[0], cy: D.gp[1], rx: D.gp[2], ry: D.gp[3], class: 'gmx gp' }, sg);
      S('ellipse', { cx: D.thal[0], cy: D.thal[1], rx: D.thal[2], ry: D.thal[3], class: 'gmx' }, sg);
      S('path', { d: sm(D.ic, true, .6), class: 'icap' }, sg);
      S('path', { d: sm(D.sylv, false), class: 'sulc' }, sg);
      S('path', { d: sm(D.hemi, true, .8), class: 'outl' }, sg);
    });
    S('path', { d: 'M196,50 C214,40 246,40 264,50', class: 'ccx' }, g);
    var labs = [['尾状核', 272, 62, 'm'], ['内囊', 300, 96, 'm'], ['壳核', 334, 124, 'm'], ['丘脑', 256, 144, 'm'], ['岛叶', 392, 112, 'm']];
    labs.forEach(function (l) { T(g, l[1], l[2], l[0], { 'font-size': 11.5, 'text-anchor': 'middle', class: 'halo cor-lab' }); });
    T(g, 30, 236, '患者右', { 'font-size': 12, class: 't-mut' });
    T(g, 430, 236, '患者左', { 'font-size': 12, class: 't-mut', 'text-anchor': 'end' });
    T(g, 0, -14, COR.name, { 'font-size': 14, class: 't-b' });
    return { g: g, terr: terr, inf: inf };
  }

  // Willis 环（腹侧面观，前方在上）
  var V = [
    { k: 'ica', d: [[40, 182], [40, 142]], circ: 1, name: '颈内动脉' },
    { k: 'oph', d: [[40, 150], [58, 126], [70, 108]], name: '眼动脉' },
    { k: 'a1', d: [[40, 142], [24, 114], [8, 98]], circ: 1, name: '大脑前动脉 A1' },
    { k: 'a2', d: [[8, 98], [10, 62], [16, 20]], name: '大脑前动脉 A2' },
    { k: 'mca', d: [[40, 142], [96, 138], [150, 130]], name: '大脑中动脉 M1' },
    { k: 'mcaSup', d: [[150, 130], [194, 106], [232, 96]], name: '上干' },
    { k: 'mcaInf', d: [[150, 130], [196, 152], [232, 168]], name: '下干' },
    { k: 'lsa1', d: [[70, 140], [72, 118]], name: '' }, { k: 'lsa2', d: [[90, 139], [94, 116]], name: '' }, { k: 'lsa3', d: [[112, 136], [116, 114]], name: '' },
    { k: 'pcom', d: [[40, 142], [44, 176], [46, 206]], circ: 1, name: '后交通动脉' },
    { k: 'p1', d: [[0, 214], [24, 210], [46, 206]], circ: 1, name: '大脑后动脉 P1' },
    { k: 'p2', d: [[46, 206], [100, 230], [160, 246], [212, 250]], name: '大脑后动脉' },
    { k: 'sca', d: [[0, 226], [40, 230], [86, 238]], name: '小脑上动脉' },
    { k: 'aica', d: [[0, 272], [44, 276], [86, 286]], name: '小脑前下动脉' },
    { k: 'va', d: [[34, 372], [16, 330], [0, 300]], name: '椎动脉' },
    { k: 'pica', d: [[22, 344], [60, 350], [98, 358]], name: '小脑后下动脉' }
  ];
  var MID = [{ k: 'acom', d: [[-8, 98], [8, 98]], circ: 1, name: '前交通动脉' }, { k: 'ba', d: [[0, 300], [0, 214]], name: '基底动脉' }, { k: 'asa', d: [[0, 336], [0, 396]], name: '脊髓前动脉' }];
  function willis(parent, o) {
    var Sh = window.Shell, S = Sh.S, T = Sh.T, sm = Sh.smooth;
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(' + o.s + ')' }, parent);
    var ves = {}, list = [];
    function add(v, side) {
      var sx = side === 'R' ? -1 : 1;
      var pts = v.d.map(function (p) { return [250 + p[0] * sx, p[1]]; });
      var w = /^lsa/.test(v.k) ? 2 : (v.k === 'ica' || v.k === 'ba' || v.k === 'va') ? 7 : (v.k === 'acom' || v.k === 'oph') ? 3.2 : 4.6;
      var p = S('path', { d: sm(pts, false), class: 'ves' + (v.circ ? ' circ' : ''), 'stroke-width': w }, g);
      var key = v.k + (side || '');
      ves[key] = { p: p, v: v, len: 0 };
      list.push(ves[key]);
    }
    V.forEach(function (v) { add(v, 'R'); add(v, 'L'); });
    MID.forEach(function (v) { add(v, ''); });
    S('path', { d: 'M234,336 C240,342 246,344 250,346 C254,344 260,342 266,336', class: 'ves', 'stroke-width': 3 }, g);
    // 眼
    [-1, 1].forEach(function (s) { var ex = 250 + 76 * s; S('ellipse', { cx: ex, cy: 100, rx: 10, ry: 6, class: 'w-eye' }, g); S('circle', { cx: ex, cy: 100, r: 3, class: 'w-iris' }, g); });
    list.forEach(function (x) { x.len = x.p.getTotalLength(); });
    var dots = S('g', null, g), parts = [];
    list.forEach(function (x) { var n = Math.max(1, Math.round(x.len / 26)); for (var i = 0; i < n; i++) parts.push({ x: x, off: i / n, c: S('circle', { r: 2.3, class: 'flow' }, dots) }); });
    var labs = [
      ['前交通动脉', 250, 82, 'middle'], ['大脑前动脉', 274, 34, 'start'], ['大脑中动脉', 432, 84, 'start'], ['颈内动脉', 300, 186, 'start'], ['后交通动脉', 306, 168, 'start'],
      ['大脑后动脉', 414, 236, 'start'], ['基底动脉', 260, 262, 'start'], ['小脑上动脉', 328, 256, 'start'], ['小脑前下动脉', 340, 292, 'start'], ['椎动脉', 292, 372, 'start'], ['小脑后下动脉', 352, 364, 'start'], ['眼动脉', 340, 108, 'start'], ['豆纹动脉', 330, 108, 'none']
    ];
    var labG = S('g', null, g);
    labs.forEach(function (l) { if (l[3] === 'none') return; T(labG, l[1], l[2], l[0], { 'font-size': 13, 'text-anchor': l[3], class: 'halo' }); });
    T(labG, 340, 100, '', {});
    T(g, 140, 112, '豆纹动脉', { 'font-size': 12, 'text-anchor': 'middle', class: 'halo t-mut' });
    var hot = S('g', null, g);
    var spots = [[250, 98, '②'], [250 + 40, 146, '①'], [250 - 40, 146, '①'], [250 + 150, 130, '③'], [250 - 150, 130, ''], [250, 214, '④']];
    var hs = spots.map(function (s) {
      var hg = S('g', { opacity: 0 }, hot);
      var c = S('circle', { cx: s[0], cy: s[1], r: 9, class: 'aneu' }, hg);
      if (s[2]) T(hg, s[0] - 13, s[1] + 5, s[2], { 'font-size': 15, 'text-anchor': 'end', class: 'halo aneu-t' });
      return { g: hg, c: c };
    });
    T(g, 250, -8, '腹侧面观（前方在上）', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    function tick(t) {
      parts.forEach(function (p) {
        if (p.x.stop) { p.c.setAttribute('opacity', 0); return; }
        var f = ((t / 1000) * 60 / p.x.len + p.off) % 1, q = p.x.p.getPointAtLength(f * p.x.len);
        p.c.setAttribute('cx', q.x.toFixed(1)); p.c.setAttribute('cy', q.y.toFixed(1)); p.c.setAttribute('opacity', 1);
      });
      hs.forEach(function (h, i) { h.c.setAttribute('r', (8 + 3 * Math.sin(t / 260 + i)).toFixed(1)); });
    }
    return { g: g, ves: ves, spots: hs, tick: tick };
  }
  return { surface: surface, coronal: coronal, willis: willis, LAT: LAT, MED: MED, COR: COR, COL: COL };
})();
