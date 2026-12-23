/* 共用“患者”示意人形：面对患者绘制（患者右侧在画面左边）。
   区域：faceUpR/faceLoR/faceUpL/faceLoL、armR/armL、legR/legL、trunkR/trunkL
   叠加层：motor（红，瘫痪）、pt（蓝斜线，痛温觉障碍）、deep（绿点，深感觉障碍） */
(function () {
  'use strict';
  var uid = 0;
  var REG = ['faceUpR', 'faceLoR', 'faceUpL', 'faceLoL', 'armR', 'armL', 'legR', 'legL', 'trunkR', 'trunkL'];
  var MACRO = {
    faceR: ['faceUpR', 'faceLoR'], faceL: ['faceUpL', 'faceLoL'],
    bodyR: ['armR', 'trunkR', 'legR'], bodyL: ['armL', 'trunkL', 'legL'],
    limbsR: ['armR', 'legR'], limbsL: ['armL', 'legL'],
    halfR: ['faceUpR', 'faceLoR', 'armR', 'trunkR', 'legR'], halfL: ['faceUpL', 'faceLoL', 'armL', 'trunkL', 'legL'],
    legs: ['legR', 'legL'], arms: ['armR', 'armL'], all: REG.slice()
  };
  // 轮廓以中线 x=120 对称，下面只写画面右侧（患者左侧）的半边，坐标是到中线的距离；左半由镜像得到
  var FULL = [[11, 98], [11, 110, 11.5, 114, 15, 117], [24, 122, 35, 122.5, 43, 125.5], [55, 129, 62, 140, 64.5, 153], [69, 175, 73, 200, 75.5, 222], [78.5, 246, 80.5, 270, 82, 291],
    [86, 297, 87.5, 308, 84, 317], [82, 323, 77, 326, 73.5, 324], [69, 322, 66.5, 316, 65.5, 310], [63, 312, 60, 311, 59.5, 307], [59.5, 301, 62.5, 296, 65.5, 291],
    [63.5, 270, 60.5, 248, 57, 224], [53.5, 200, 49.5, 181, 45.5, 163], [46, 185, 44, 203, 41, 217], [39, 230, 39.5, 243, 41.2, 254], [43, 268, 42, 290, 39, 318],
    [37.5, 335, 36.5, 343, 37, 352], [38, 373, 36.5, 396, 33.5, 420], [32.8, 430, 33.5, 436, 35, 441], [40, 446, 47, 450, 46.5, 456], [46, 461, 37, 461.5, 28, 461],
    [19, 460.5, 13.5, 459, 13.8, 452], [14, 447, 15.5, 443, 15.5, 438], [15.8, 434, 15.7, 432, 15.5, 430], [13.5, 410, 11, 390, 11.5, 362], [10.5, 340, 6, 312, 1.5, 284]];
  var TRK = [[11, 98], [11, 110, 11.5, 114, 15, 117], [24, 122, 35, 122.5, 43, 125.5], [42, 138, 44, 150, 45.5, 163], [46, 185, 44, 203, 41, 217], [39, 230, 39.5, 243, 41.2, 254], [30, 266, 14, 276, 1.5, 283]];
  var ARMP = [[43, 125.5], [55, 129, 62, 140, 64.5, 153], [69, 175, 73, 200, 75.5, 222], [78.5, 246, 80.5, 270, 82, 291], [86, 297, 87.5, 308, 84, 317], [82, 323, 77, 326, 73.5, 324], [69, 322, 66.5, 316, 65.5, 310], [63, 312, 60, 311, 59.5, 307], [59.5, 301, 62.5, 296, 65.5, 291], [63.5, 270, 60.5, 248, 57, 224], [53.5, 200, 49.5, 181, 45.5, 163], [44, 150, 42, 138, 43, 125.5]];
  var HANDP = [[65.5, 290], [70, 291, 77, 291, 82, 290], [86, 297, 87.5, 308, 84, 317], [82, 323, 77, 326, 73.5, 324], [69, 322, 66.5, 316, 65.5, 310], [63, 312, 60, 311, 59.5, 307], [59.5, 301, 62.5, 296, 65.5, 290]];
  var LEGP = [[1.5, 283], [14, 276, 30, 266, 41.2, 254], [43, 268, 42, 290, 39, 318], [37.5, 335, 36.5, 343, 37, 352], [38, 373, 36.5, 396, 33.5, 420], [32.8, 430, 33.5, 436, 35, 441], [40, 446, 47, 450, 46.5, 456], [46, 461, 37, 461.5, 28, 461], [19, 460.5, 13.5, 459, 13.8, 452], [14, 447, 15.5, 443, 15.5, 438], [15.8, 434, 15.7, 432, 15.5, 430], [13.5, 410, 11, 390, 11.5, 362], [10.5, 340, 6, 312, 1.5, 283]];
  function part(P, k) { return 'M' + (120 + k * P[0][0]) + ',' + P[0][1] + P.slice(1).map(function (c) { return ' C' + (120 + k * c[0]) + ',' + c[1] + ' ' + (120 + k * c[2]) + ',' + c[3] + ' ' + (120 + k * c[4]) + ',' + c[5]; }).join('') + ' Z'; }
  function both(P) {   // 右半 + 镜像回来的左半，拼成一条闭合轮廓
    var d = 'M' + (120 + P[0][0]) + ',' + P[0][1], p = P[0], seg = [], i;
    for (i = 1; i < P.length; i++) { var c = P[i]; d += ' C' + (120 + c[0]) + ',' + c[1] + ' ' + (120 + c[2]) + ',' + c[3] + ' ' + (120 + c[4]) + ',' + c[5]; seg.push([p, c]); p = [c[4], c[5]]; }
    d += ' L' + (120 - p[0]) + ',' + p[1];
    for (i = seg.length - 1; i >= 0; i--) { var a = seg[i][0], q = seg[i][1]; d += ' C' + (120 - q[2]) + ',' + q[3] + ' ' + (120 - q[0]) + ',' + q[1] + ' ' + (120 - a[0]) + ',' + a[1]; }
    return d + ' Z';
  }
  var SIL = both(FULL), TRUNK = both(TRK);
  var FACE = 'M120,14 C144,14 158,30 158,54 C158,72 153,87 142,98 C135,105 128,109.5 120,109.5 C112,109.5 105,105 98,98 C87,87 82,72 82,54 C82,30 96,14 120,14 Z';
  var ANCH = {
    top: [120, 4], foreheadR: [104, 31], foreheadL: [136, 31], eyeR: [104, 51], eyeL: [136, 51],
    faceR: [97, 72], faceL: [143, 72], earR: [80, 64], earL: [160, 64], mouth: [120, 88], throat: [120, 116],
    shoulderR: [74, 132], shoulderL: [166, 132], armR: [56, 215], armL: [184, 215], handR: [46, 309], handL: [194, 309],
    trunkR: [100, 200], trunkL: [140, 200], legR: [98, 365], legL: [142, 365], footR: [90, 452], footL: [150, 452]
  };
  function expand(list) {
    var out = [];
    (list || []).forEach(function (r) { (MACRO[r] || [r]).forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); });
    return out;
  }

  function create(parent, o) {
    var Sh = window.Shell, S = Sh.S;
    var id = 'bd' + (++uid);
    var g = S('g', { class: 'bodyfig' + ((o.s || 1) > 1.2 ? '' : ' muted'), transform: 'translate(' + (o.x || 0) + ',' + (o.y || 0) + ') scale(' + (o.s || 1) + ')' }, parent);
    var defs = S('defs', null, g);
    var pt = S('pattern', { id: id + 'pt', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    S('rect', { x: 0, y: 0, width: 2.6, height: 7, class: 'b-ptl' }, pt);
    var dp = S('pattern', { id: id + 'dp', width: 7, height: 7, patternUnits: 'userSpaceOnUse' }, defs);
    S('circle', { cx: 3.5, cy: 3.5, r: 1.7, class: 'b-dpd' }, dp);
    var ch = S('clipPath', { id: id + 'head' }, defs); S('path', { d: FACE }, ch);
    var ct = S('clipPath', { id: id + 'trunk' }, defs); S('path', { d: TRUNK }, ct);
    var cf = S('clipPath', { id: id + 'full' }, defs); S('path', { d: SIL }, cf);
    // 整个人共用一套受光，部位之间不会有接缝
    [['sk', 82, 96, 390], ['fc', 104, 38, 92]].forEach(function (q) {
      var gr = S('radialGradient', { id: id + q[0], gradientUnits: 'userSpaceOnUse', cx: q[1], cy: q[2], r: q[3] }, defs);
      [[0, 'color-mix(in srgb,var(--hi) var(--hi-p),var(--skin))'], [.5, 'var(--skin)'], [1, 'color-mix(in srgb,var(--lo) var(--lo-p),var(--skin))']].forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] }, gr); });
    });
    var eyeClip = {};
    ['R', 'L'].forEach(function (s) { var c = S('clipPath', { id: id + 'eye' + s }, defs); S('ellipse', { cx: s === 'R' ? 104 : 136, cy: 51, rx: 8.6, ry: 5.3 }, c); eyeClip[s] = 'url(#' + id + 'eye' + s + ')'; });

    // 底层：皮肤
    var base = S('g', null, g), SK = 'url(#' + id + 'sk)', FC = 'url(#' + id + 'fc)';
    function soft(d, w, op) { S('path', { d: d, class: 'b-line', 'stroke-width': w || 1.2, opacity: op }, base); }
    S('path', { d: SIL, fill: SK, class: 'b-skin' }, base);
    S('path', { d: 'M108.5,100 C113,113 127,113 131.5,100 L132,112 C126,121 114,121 108,112 Z', class: 'b-shade' }, base);
    soft('M114,127 C104,123.5 92,125 82,129.5', 1.3, .34); soft('M126,127 C136,123.5 148,125 158,129.5', 1.3, .34);
    soft('M83,176 C90,184 106,184 115,177', 1.2, .24); soft('M157,176 C150,184 134,184 125,177', 1.2, .24);
    soft('M120,190 L120,226', 1.1, .16); S('ellipse', { cx: 120, cy: 238, rx: 1.8, ry: 2.7, class: 'b-shade' }, base);
    soft('M89,352 C93,356 99,356 103,352', 1.2, .28); soft('M151,352 C147,356 141,356 137,352', 1.2, .28);
    var hands = {};
    hands.R = S('path', { d: part(HANDP, -1), class: 'b-hand' }, base);
    hands.L = S('path', { d: part(HANDP, 1), class: 'b-hand' }, base);
    S('path', { d: 'M84,50 C74,45 70,60 74,71 C76.5,78 83,79 85,74 Z', fill: FC, class: 'b-skin' }, base);
    S('path', { d: 'M156,50 C166,45 170,60 166,71 C163.5,78 157,79 155,74 Z', fill: FC, class: 'b-skin' }, base);
    S('path', { d: FACE, fill: FC, class: 'b-skin' }, base);
    [97, 143].forEach(function (x) { S('ellipse', { cx: x, cy: 72, rx: 8, ry: 5, class: 'b-blush' }, base); });
    S('path', { d: 'M81.5,56 C75,22 97,4 121,4.5 C147,5 165,24 158.5,56 C156,42 151,32 143.5,25 C130,29 111,28.5 98,23.5 C89.5,31 84,42 81.5,56 Z', class: 'b-hair' }, base);

    // 叠加层
    var ov = { motor: {}, lmn: {}, pt: {}, deep: {} };
    var band = {};
    var lay = {};
    ['motor', 'lmn', 'pt', 'deep'].forEach(function (k) {
      var L = lay[k] = S('g', { class: 'b-ov b-' + k }, g);
      var paint = (k === 'motor' || k === 'lmn') ? null : 'url(#' + id + (k === 'pt' ? 'pt' : 'dp') + ')';
      function shp(name, el) { el.setAttribute('opacity', 0); ov[k][name] = el; return el; }
      ['R', 'L'].forEach(function (s) {
        var x0 = s === 'R' ? 76 : 120;
        var fu = S('rect', { x: x0, y: 10, width: 44, height: 56, 'clip-path': 'url(#' + id + 'head)' }, L);
        var fl = S('rect', { x: x0, y: 66, width: 44, height: 46, 'clip-path': 'url(#' + id + 'head)' }, L);
        var tr = S('rect', { x: s === 'R' ? 60 : 120, y: 118, width: 60, height: 162, 'clip-path': 'url(#' + id + 'trunk)' }, L);
        var ap = S('path', { d: part(ARMP, s === 'R' ? -1 : 1) }, L);
        var lp = S('path', { d: part(LEGP, s === 'R' ? -1 : 1) }, L);
        [fu, fl, tr, ap, lp].forEach(function (e) { if (paint) e.setAttribute('fill', paint); });
        shp('faceUp' + s, fu); shp('faceLo' + s, fl); shp('trunk' + s, tr); shp('arm' + s, ap); shp('leg' + s, lp);
        // 躯干横带（感觉平面）与鞍区
        var bd = S('rect', { x: s === 'R' ? 60 : 120, y: 200, width: 60, height: 80, 'clip-path': 'url(#' + id + 'trunk)', opacity: 0 }, L);
        if (paint) bd.setAttribute('fill', paint);
        band[k + s] = bd;
        var sd = S('path', { d: s === 'R' ? 'M120,270 L104,270 L101,292 L110,304 L120,308 Z' : 'M120,270 L136,270 L139,292 L130,304 L120,308 Z', 'clip-path': 'url(#' + id + 'full)', opacity: 0 }, L);
        if (paint) sd.setAttribute('fill', paint); else { sd.setAttribute('fill', k === 'motor' ? 'var(--mot)' : 'var(--org)'); sd.setAttribute('fill-opacity', .55); sd.setAttribute('style', 'stroke:none'); }
        ov[k]['saddle' + s] = sd;
        // 手、足单独区域（手套袜套样、手部小肌萎缩）
        var hd = S('path', { d: part(HANDP, s === 'R' ? -1 : 1), opacity: 0 }, L);
        var ft = S('rect', { x: s === 'R' ? 66 : 120, y: 410, width: 54, height: 54, 'clip-path': 'url(#' + id + 'full)', opacity: 0 }, L);
        if (paint) { hd.setAttribute('fill', paint); ft.setAttribute('fill', paint); } else { ft.setAttribute('style', 'stroke:none'); ft.setAttribute('fill', k === 'motor' ? 'var(--mot)' : 'var(--org)'); ft.setAttribute('fill-opacity', .55); }
        ov[k]['hand' + s] = hd; ov[k]['foot' + s] = ft;
      });
    });

    // 面瘫半脸淡紫色（周围性=整半脸，中枢性=下半脸）
    var cnf = {};
    var CL = S('g', { class: 'b-ov b-cnf' }, g);
    ['R', 'L'].forEach(function (s) {
      var x0 = s === 'R' ? 76 : 120;
      cnf['up' + s] = S('rect', { x: x0, y: 10, width: 44, height: 56, 'clip-path': 'url(#' + id + 'head)', opacity: 0 }, CL);
      cnf['lo' + s] = S('rect', { x: x0, y: 66, width: 44, height: 46, 'clip-path': 'url(#' + id + 'head)', opacity: 0 }, CL);
    });
    // 面部特征
    var F = S('g', { class: 'b-face' }, g);
    var fh = { R: [], L: [] };
    [0, 1, 2].forEach(function (i) {
      fh.R.push(S('path', { d: 'M96,' + (29 + 4 * i) + ' Q104,' + (27 + 4 * i) + ' 112,' + (29 + 4 * i), class: 'b-line' }, F));
      fh.L.push(S('path', { d: 'M128,' + (29 + 4 * i) + ' Q136,' + (27 + 4 * i) + ' 144,' + (29 + 4 * i), class: 'b-line' }, F));
    });
    var brow = { R: S('path', { class: 'b-brow' }, F), L: S('path', { class: 'b-brow' }, F) };
    var eyes = {};
    ['R', 'L'].forEach(function (s) {
      var cx = s === 'R' ? 104 : 136, cy = 51;
      var eg = S('g', null, F);
      S('ellipse', { cx: cx, cy: cy, rx: 8.6, ry: 5.3, class: 'b-sclera' }, eg);
      var inner = S('g', { 'clip-path': eyeClip[s] }, eg);
      var iris = S('circle', { cx: cx, cy: cy, r: 4.1, class: 'b-iris' }, inner);
      var pupil = S('circle', { cx: cx, cy: cy, r: 1.7, class: 'b-pupil' }, inner);
      var lid = S('rect', { x: cx - 10, y: cy - 7, width: 20, height: 1, class: 'b-lid' }, inner);
      S('path', { d: 'M' + (cx - 9.2) + ',' + (cy + .8) + ' C' + (cx - 5.6) + ',' + (cy - 7) + ' ' + (cx + 5.6) + ',' + (cy - 7) + ' ' + (cx + 9.2) + ',' + (cy + .8), class: 'b-crease' }, eg);
      var lash = S('path', { class: 'b-lash' }, eg);
      var blind = S('g', { opacity: 0 }, eg);
      S('ellipse', { cx: cx, cy: cy, rx: 10, ry: 7, class: 'b-blind' }, blind);
      S('path', { d: 'M' + (cx - 6) + ',' + (cy - 5) + ' L' + (cx + 6) + ',' + (cy + 5) + ' M' + (cx + 6) + ',' + (cy - 5) + ' L' + (cx - 6) + ',' + (cy + 5), class: 'b-blindx' }, blind);
      eyes[s] = { cx: cx, cy: cy, iris: iris, pupil: pupil, lid: lid, lash: lash, blind: blind, st: { dx: 0, dy: 0, pupil: 1.7, ptosis: 0, close: 0 } };
    });
    S('path', { d: 'M121.5,57 C122,62 125.6,66.5 125.4,69.6 C125.2,72.8 120.5,73.6 116.8,71.8', class: 'b-line' }, F);
    var nlf = { R: S('path', { d: 'M113,70 Q107,77 106,85', class: 'b-line' }, F), L: S('path', { d: 'M127,70 Q133,77 134,85', class: 'b-line' }, F) };
    var mouth = S('path', { class: 'b-mouth' }, F);
    var tongue = S('path', { class: 'b-tongue', opacity: 0 }, F);
    var tongueAt = S('path', { class: 'b-line', opacity: 0 }, F);

    // 共济失调 / 震颤图标
    var icons = {};
    ['R', 'L'].forEach(function (s) {
      var x = s === 'R' ? 20 : 220;
      var ig = S('g', { opacity: 0, class: 'b-icon' }, g);
      S('circle', { cx: x, cy: 282, r: 5, class: 'b-target' }, ig);
      var zz = S('path', { class: 'b-zig' }, ig);
      icons['atx' + s] = { g: ig, zz: zz, x: x };
      var tg = S('g', { opacity: 0, class: 'b-icon' }, g);
      var hx = s === 'R' ? 46 : 194;
      S('path', { d: 'M' + (hx - 16) + ',300 q-3,4 0,8 q3,4 0,8 M' + (hx + 16) + ',300 q3,4 0,8 q-3,4 0,8', class: 'b-zig' }, tg);
      icons['trm' + s] = { g: tg };
    });
    var marks = S('g', { class: 'b-marks' }, g);
    if ((o.s || 1) >= .4) {   // 缩得很小的人形不写左右，字小到看不清，还会压住下面的说明
      S('text', { x: 20, y: 476, class: 't-mut', 'font-size': 13, 'text-anchor': 'middle' }, g).textContent = '右';
      S('text', { x: 220, y: 476, class: 't-mut', 'font-size': 13, 'text-anchor': 'middle' }, g).textContent = '左';
    }

    var st = { face: {}, tongue: null, nyst: false, tremor: {}, ataxia: {}, smile: 0, browUp: 0, closeTry: 0 };

    function drawFace() {
      ['R', 'L'].forEach(function (s) {
        var f = st.face[s];
        var peri = f === 'peri', cent = f === 'cent';
        var raise = peri ? 0 : st.browUp;
        fh[s].forEach(function (p, i) { p.setAttribute('opacity', peri ? 0.06 : (0.55 + 0.45 * raise)); });
        var y = 40 - 3 * raise + (peri ? 2.5 : 0);
        brow[s].setAttribute('d', s === 'R' ? 'M95,' + (y + 1) + ' Q104,' + (y - 3) + ' 113,' + y : 'M127,' + y + ' Q136,' + (y - 3) + ' 145,' + (y + 1));
        nlf[s].setAttribute('opacity', (peri || cent) ? 0.12 : 1);
      });
      // 口角：瘫痪侧下垂，口被拉向健侧
      var dR = (st.face.R ? 1 : 0), dL = (st.face.L ? 1 : 0);
      var shift = (dR - dL) * 2.5 * (0.6 + st.smile);
      var yR = 87 + dR * 3.5 - (1 - dR) * 3 * st.smile, yL = 87 + dL * 3.5 - (1 - dL) * 3 * st.smile;
      var xR = 107 + shift - (1 - dR) * 2 * st.smile, xL = 133 + shift + (1 - dL) * 2 * st.smile;
      var cx = 120 + shift;
      mouth.setAttribute('d', 'M' + xR.toFixed(1) + ',' + yR.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + (84 + 0.5 * (yR + yL - 174)).toFixed(1) + ' ' + xL.toFixed(1) + ',' + yL.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + (93 + st.smile * 2).toFixed(1) + ' ' + xR.toFixed(1) + ',' + yR.toFixed(1) + 'Z');
      // 伸舌
      var tg = st.tongue;
      if (tg) {
        // 舌体向一侧弯，中线沟跟着弯：偏向哪边一眼可见；萎缩侧画窄并加皱褶（患者右侧 = 画面左侧）
        var k = tg.dev === 'R' ? -1 : tg.dev === 'L' ? 1 : 0, tx = 120 + shift, bx = tx + k * 8.5, sx = tg.atrophy ? (tg.atrophy === 'R' ? -1 : 1) : 0, wl = sx === -1 ? 4.4 : 6.6, wr = sx === 1 ? 4.4 : 6.6;
        function n(v) { return v.toFixed(1); }
        tongue.setAttribute('d', 'M' + n(tx - 6.4) + ',88 C' + n(tx - wl - .6 + k) + ',95 ' + n(bx - wl) + ',97 ' + n(bx - wl + .8) + ',101 Q' + n(bx + k) + ',108 ' + n(bx + wr - .8) + ',101 C' + n(bx + wr) + ',97 ' + n(tx + wr + .6 + k) + ',95 ' + n(tx + 6.4) + ',88 Z');
        tongue.removeAttribute('transform'); tongue.setAttribute('opacity', 1);
        var fold = 'M' + n(tx) + ',90 C' + n(tx + k * .6) + ',95 ' + n(bx - k * 1.4) + ',98 ' + n(bx) + ',102.5';
        if (sx) [[2.2, 93.4], [4.6, 96.6], [7, 99.8]].forEach(function (q) { fold += ' M' + n(tx + k * q[0] + sx * 1.6) + ',' + q[1] + ' l' + n(sx * 2.4) + ',1.2'; });
        tongueAt.setAttribute('d', fold); tongueAt.removeAttribute('transform'); tongueAt.setAttribute('opacity', 1);
      } else { tongue.setAttribute('opacity', 0); tongueAt.setAttribute('opacity', 0); }
    }
    function drawEye(s, t) {
      var e = eyes[s], q = e.st;
      var nx = 0;
      if (st.nyst) { var ph = ((t || 0) / 520) % 1; nx = ph < 0.8 ? -1.6 + 2.0 * (ph / 0.8) : 0.4 - 2.0 * ((ph - 0.8) / 0.2); nx *= st.nystDir || 1; }
      var close = Math.max(q.close, st.face[s] === 'peri' ? 0 : st.closeTry);
      var bellUp = st.face[s] === 'peri' ? st.closeTry * 3.2 : 0;
      var ix = e.cx + q.dx + nx, iy = e.cy + q.dy - bellUp;
      e.iris.setAttribute('cx', ix.toFixed(2)); e.iris.setAttribute('cy', iy.toFixed(2));
      e.pupil.setAttribute('cx', ix.toFixed(2)); e.pupil.setAttribute('cy', iy.toFixed(2));
      e.pupil.setAttribute('r', q.pupil);
      var cover = Math.max(q.ptosis, close);
      var h = 1 + 11 * cover;
      e.lid.setAttribute('height', h.toFixed(2));
      var ly = e.cy - 7 + h;
      e.lash.setAttribute('d', 'M' + (e.cx - 8.6) + ',' + (e.cy) + ' Q' + e.cx + ',' + (Math.min(ly, e.cy + 5) - (cover > 0.9 ? -1 : 0)).toFixed(2) + ' ' + (e.cx + 8.6) + ',' + e.cy);
      e.lash.setAttribute('opacity', cover > 0.05 ? 1 : 0);
    }
    function drawIcons(t) {
      ['R', 'L'].forEach(function (s) {
        var a = icons['atx' + s];
        if (st.ataxia[s]) {
          var x = a.x, d = 'M' + x + ',318', n = 7;
          for (var i = 1; i <= n; i++) { var yy = 318 - i * 4.6, amp = (i / n) * 6 * Math.sin((t || 0) / 140 + i * 1.7); d += ' L' + (x + amp).toFixed(1) + ',' + yy.toFixed(1); }
          a.zz.setAttribute('d', d);
        }
        if (st.tremor[s]) {
          var hx = s === 'R' ? 46 : 194, j = Math.sin((t || 0) / 38) * 2.2;
          hands[s].setAttribute('transform', 'translate(' + j.toFixed(2) + ',0)');
        } else hands[s].removeAttribute('transform');
      });
    }

    var api = {
      g: g, anchors: ANCH,
      reset: function (instant) {
        REG.concat(['saddleR', 'saddleL', 'handR', 'handL', 'footR', 'footL']).forEach(function (r) { ['motor', 'lmn', 'pt', 'deep'].forEach(function (k) { Sh.fade(ov[k][r], 0, instant ? 0 : 250); }); });
        for (var bk in band) Sh.fade(band[bk], 0, 0);
        for (var ck in cnf) Sh.fade(cnf[ck], 0, 0);
        st.face = {}; st.tongue = null; st.nyst = false; st.tremor = {}; st.ataxia = {}; st.smile = 0; st.browUp = 0; st.closeTry = 0;
        ['R', 'L'].forEach(function (s) { eyes[s].st = { dx: 0, dy: 0, pupil: 1.7, ptosis: 0, close: 0 }; Sh.fade(icons['atx' + s].g, 0, 0); Sh.fade(icons['trm' + s].g, 0, 0); Sh.fade(eyes[s].blind, 0, 0); });
        marks.innerHTML = '';
        drawFace(); drawEye('R'); drawEye('L'); drawIcons(0);
      },
      set: function (k, regions, v, ms) { expand(regions).forEach(function (r) { Sh.fade(ov[k][r], v == null ? 1 : v, ms == null ? 350 : ms); }); },
      // 躯干横带：y1–y2（局部坐标，T2≈140 T4≈165 T6≈188 T8≈208 T10≈232 T12≈268）
      band: function (k, s, y1, y2, v) { var r = band[k + s]; r.setAttribute('y', y1); r.setAttribute('height', Math.max(0, y2 - y1)); Sh.fade(r, v == null ? 1 : v, 350); },
      face: function (s, kind, noTint) {
        st.face[s] = kind || null; drawFace();
        Sh.fade(cnf['up' + s], kind === 'peri' && !noTint ? 1 : 0, 350);
        Sh.fade(cnf['lo' + s], kind && !noTint ? 1 : 0, 350);
      },
      pose: function (p) { if ('smile' in p) st.smile = p.smile; if ('browUp' in p) st.browUp = p.browUp; if ('closeTry' in p) st.closeTry = p.closeTry; drawFace(); drawEye('R'); drawEye('L'); },
      eye: function (s, p) { var q = eyes[s].st; for (var k in p) q[k] = p[k]; drawEye(s); },
      eyeState: function (s) { return eyes[s].st; },
      blind: function (s, on) { Sh.fade(eyes[s].blind, on ? 1 : 0, 400); },
      tongue: function (tg) { st.tongue = tg; drawFace(); },
      nyst: function (on, dir) { st.nyst = !!on; st.nystDir = dir || 1; },
      tremor: function (s, on) { st.tremor[s] = !!on; Sh.fade(icons['trm' + s].g, on ? 1 : 0, 300); },
      ataxia: function (s, on) { st.ataxia[s] = !!on; Sh.fade(icons['atx' + s].g, on ? 1 : 0, 300); },
      clearMarks: function () { marks.innerHTML = ''; },
      mark: function (n, at, color, idx) {
        var a = ANCH[at] || ANCH.top, side = /R$/.test(at) ? -1 : /L$/.test(at) ? 1 : 0;
        var off = idx || 0, x, y = a[1];
        if (at === 'top') { x = a[0] + 18 * off; y = a[1] - 4; }
        else if (a[1] < 112) { x = 120 + (side || 1) * (54 + 18 * off); }   // 头面部：标在头外侧
        else if (side === 0) { x = a[0] + 46 + 17 * off; }
        else { x = a[0] + side * (16 + 15 * off); }
        var mg = S('g', { class: 'b-mark', opacity: 0 }, marks);
        S('line', { x1: a[0], y1: a[1], x2: x, y2: y, class: 'b-markline' }, mg);
        S('circle', { cx: x, cy: y, r: 8.5, fill: color || 'var(--acc)' }, mg);
        var tt = S('text', { x: x, y: y + 4, 'text-anchor': 'middle', 'font-size': 11, class: 't-w t-b' }, mg); tt.textContent = n;
        Sh.fade(mg, 1, 300);
        return mg;
      },
      tick: function (t) { drawEye('R', t); drawEye('L', t); drawIcons(t); }
    };
    Sh.onTick(function (t) { if (st.nyst || st.tremor.R || st.tremor.L || st.ataxia.R || st.ataxia.L) api.tick(t); });
    api.reset(true);
    return api;
  }
  window.Body = { create: create, expand: expand, REG: REG };
})();
