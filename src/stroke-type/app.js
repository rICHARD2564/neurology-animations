(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', RED = 'var(--acc)', BLUE = 'var(--stt)', GRN = 'var(--dcml)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', MOT = 'var(--mot)', LES = 'var(--lesion)', GRY = 'var(--bg2)';
  var ART = 'var(--blood)', ART2 = 'var(--lesion)', PLQ = '#e8b04a';
  var C = { laa: MOT, ce: PUR, sao: BLUE, other: ORG, und: GRY };
  var ITEMS = [
    { id: 'toast', name: 'TOAST 病因分型：五型与比例', short: 'TOAST 分型', group: '病因分型', cap: '小动脉闭塞约 34%、大动脉粥样硬化约 26%、心源性栓塞约 16%；另有其他明确病因型和不明原因型', tourMs: 11000 },
    { id: 'laa', name: '大动脉粥样硬化：好发部位与四种机制', short: '大动脉粥样硬化', group: '病因分型', cap: '好发于分叉处和起始段；原位血栓形成最主要，另有动脉-动脉栓塞、低灌注、堵塞穿支', tourMs: 11000 },
    { id: 'ce', name: '心源性脑栓塞：起病最快、易出血', short: '心源性栓塞', group: '病因分型', cap: '房颤最常见；数秒至数分钟达峰；多在大脑中动脉，易出血转化；预防靠抗凝', tourMs: 12000 },
    { id: 'lac', name: '小动脉闭塞：腔隙综合征', short: '腔隙综合征', group: '病因分型', cap: '纯运动性轻偏瘫约 60%，构音障碍-手笨拙约 20%，纯感觉性卒中约 10%（丘脑）', tourMs: 11000 },
    { id: 'ws', name: '分水岭梗死：血压下降时的边缘带', short: '分水岭梗死', group: '特殊类型', cap: '相邻供血区交界处缺血，多见于颈内动脉严重狭窄伴血压下降；分皮质前型、皮质后型和皮质下型', tourMs: 11000 },
    { id: 'big', name: '大面积梗死、出血转化与并发症', short: '大面积与出血转化', group: '特殊类型', cap: '水肿 4–5 天达高峰，可致脑疝；出血转化多见于心源性和大面积梗死', tourMs: 11000 },
    { id: 'sec', name: '二级预防：抗血小板、双抗、抗凝与他汀', short: '二级预防', group: '预防与治疗', cap: '非心源性抗血小板，轻型卒中或高危 TIA 双抗 21 天；房颤抗凝；高强度他汀', tourMs: 12000 }
  ];
  var L = {}, seq = null;
  var R = { toast: rToast, laa: rLAA, ce: rCE, lac: rLac, ws: rWS, big: rBig, sec: rSec };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w, lh: Math.round((size || 13.5) * 1.45) }) + 4; }); return y; }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || 'var(--ink)'; return t; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function lead(g, x1, y1, x2, y2, color) { S('path', { d: 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, fill: 'none', stroke: color || 'var(--mut)', 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }, g); S('circle', { cx: x2, cy: y2, r: 3, fill: color || 'var(--mut)' }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function vessel(g, d, w, col) { return S('path', { d: d, fill: 'none', stroke: col || ART, 'stroke-width': w || 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); }
  function box(g, x, y, w, h, s, o) {
    o = o || {}; var fs = o.size || 13, lh = Math.round(fs * 1.35);
    H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', sw: o.stroke ? 2 : 1.2, rx: 9, dash: o.dash });
    var lines = Sh.wrap(s, (w - 16) / fs), y0 = y + h / 2 - (lines.length - 1) * lh / 2 + fs * .36;
    lines.forEach(function (ln, j) { var t = T(g, x + w / 2, y0 + j * lh, ln, { 'font-size': fs, 'text-anchor': 'middle', 'font-weight': o.w || 600 }); if (o.color) t.style.fill = o.color; });
  }
  function arc(cx, cy, R, r, a0, a1) {
    var p = function (rad, a) { return (cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1); }, big = a1 - a0 > Math.PI ? 1 : 0;
    return 'M' + p(R, a0) + ' A' + R + ',' + R + ' 0 ' + big + ' 1 ' + p(R, a1) + ' L' + p(r, a1) + ' A' + r + ',' + r + ' 0 ' + big + ' 0 ' + p(r, a0) + ' Z';
  }
  // 大脑外侧面（额叶在左），返回定位函数和裁剪 id
  function brainLat(g, x, y, s) {
    var pts = [[20, 112], [26, 70], [52, 36], [98, 16], [152, 10], [206, 18], [250, 40], [280, 76], [290, 112], [280, 142], [252, 154], [226, 168], [196, 172], [160, 170], [124, 176], [92, 170], [62, 158], [38, 142]];
    var at = function (px, py) { return [x + px * s, y + py * s]; };
    var d = Sh.smooth(pts.map(function (p) { return at(p[0], p[1]); }), true);
    var id = 'bl' + Math.random().toString(36).slice(2, 7), cp = S('clipPath', { id: id }, g); S('path', { d: d }, cp);
    S('path', { d: d, fill: 'var(--cortex)', stroke: 'var(--edge)', 'stroke-width': 1.2, class: 'flat' }, g);
    var PX = [[26, 20], [112, 76], [214, 134], [262, 165], [292, 187], [334, 219], [400, 259], [448, 290]], PY = [[10, 10], [60, 52], [108, 94], [132, 111], [158, 124], [178, 145], [200, 163], [222, 176]], AT = window.Atlas;
    AT.brainLat(g, { clip: d, k: s * .66, op: .85, map: function (a, b) { return at(AT.pieces(PX, a), AT.pieces(PY, b)); } });
    var c1 = at(166, 12), c2 = at(134, 114), s1 = at(78, 122), s2 = at(214, 96);
    AT.cerebellum(g, at(244, 178)[0], at(244, 178)[1], 40 * s, 22 * s);
    return { at: at, clip: 'url(#' + id + ')', d: d };
  }
  function poly(g, B, pts, attrs) { var a = attrs || {}; a.d = 'M' + pts.map(function (p) { return B.at(p[0], p[1]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' L') + 'Z'; return S('path', a, g); }

  /* ---------- TOAST ---------- */
  function rToast() {
    var g = L.root;
    title('缺血性卒中的病因分型：TOAST');
    panel(20, 48, 430, 484, '各型所占比例（教材 p168）', MUT);
    var cx = 235, cy = 296, R0 = 128, r0 = 72;
    var segs = [[34, C.sao, '小动脉闭塞', '34%'], [26, C.laa, '大动脉粥样硬化', '26%'], [16, C.ce, '心源性栓塞', '16%'], [24, 'var(--line)', '其余两型', '约 24%']];
    var a = -Math.PI / 2, paths = [], labels = [];
    segs.forEach(function (sg) {
      var a1 = a + sg[0] / 100 * Math.PI * 2;
      var p = S('path', { d: arc(cx, cy, R0, r0, a, a + 0.001), fill: sg[1], opacity: sg[1] === 'var(--line)' ? 1 : .85, stroke: 'var(--pan2)', 'stroke-width': 2 }, g);
      paths.push([p, a, a1]);
      var m = (a + a1) / 2, lx = cx + (R0 + 20) * Math.cos(m), ly = cy + (R0 + 20) * Math.sin(m), an = lx < cx - 10 ? 'end' : lx > cx + 10 ? 'start' : 'middle', lc = sg[1] === 'var(--line)' ? MUT : sg[1];
      var lg = G(g); lbl(lg, lx, ly, sg[3], lc, an, 16); lbl(lg, lx, ly + 18, sg[2], lc, an, 12.5); labels.push(lg);
      a = a1;
    });
    lbl(g, cx, cy - 6, '缺血性卒中', 'var(--ink)', 'middle', 15); lbl(g, cx, cy + 16, '病因构成', MUT, 'middle', 12.5, 600);
    lbl(g, 36, 520, '其余两型：其他明确病因型、不明原因型', MUT, 'start', 12, 600);
    panel(466, 48, 474, 484, '五型的判断要点', MUT);
    var rows = [
      ['laa', '大动脉粥样硬化型', '相关颅内外大动脉狭窄 >50%；皮质、小脑、脑干梗死，或皮质下病灶 >1.5 cm'],
      ['ce', '心源性栓塞型', '起病更急、迅速达峰；多个皮质病灶、常超过单一血管区；易出血转化；须有心源性栓子证据'],
      ['sao', '小动脉闭塞型', '腔隙综合征、无皮质受累；皮质下或脑干病灶 <1.5 cm；有高血压、糖尿病支持'],
      ['other', '其他明确病因型', '动脉夹层、血管炎、烟雾病、高凝状态或血液病'],
      ['und', '不明原因型', '检查不充分、全面检查未找到病因，或两种以上病因并存']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 84 + i * 88, c = C[r[0]];
      H.rr(gg, 480, y, 446, 80, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
      S('rect', { x: 480, y: y, width: 6, height: 80, rx: 3, fill: c }, gg);
      icon(gg, r[0], 520, y + 40, c);
      lbl(gg, 560, y + 24, r[1], c === GRY ? 'var(--ink)' : c, 'start', 14);
      Sh.block(gg, 560, y + 46, r[2], { size: 12.5, width: 356, lh: 17 });
      els.push(gg);
    });
    seq.tick = function (t) {
      paths.forEach(function (p, i) { var u = Sh.ease(Math.min(1, Math.max(0, (t - i * 500) / 700))); if (u > 0) p[0].setAttribute('d', arc(cx, cy, R0, r0, p[1], p[1] + (p[2] - p[1]) * Math.max(.002, u))); if (u >= 1 && !labels[i].__on) { labels[i].__on = 1; Sh.fade(labels[i], 1, 300); } });
      seqIn(els, t, 400, 380);
    };
  }
  function icon(g, kind, x, y, c) {
    if (kind === 'laa') { vessel(g, 'M' + (x - 22) + ',' + y + ' L' + (x + 22) + ',' + y, 12, ART); S('path', { d: 'M' + (x - 8) + ',' + (y - 6) + ' Q' + x + ',' + (y + 4) + ' ' + (x + 8) + ',' + (y - 6) + ' Z', fill: PLQ }, g); }
    if (kind === 'ce') { S('path', { d: 'M' + x + ',' + (y + 14) + ' C' + (x - 26) + ',' + (y - 2) + ' ' + (x - 16) + ',' + (y - 22) + ' ' + x + ',' + (y - 8) + ' C' + (x + 16) + ',' + (y - 22) + ' ' + (x + 26) + ',' + (y - 2) + ' ' + x + ',' + (y + 14) + ' Z', fill: '#e58a8a', stroke: ART2 }, g); S('circle', { cx: x - 5, cy: y - 3, r: 4, fill: '#5b1d1a' }, g); }
    if (kind === 'sao') { vessel(g, 'M' + (x - 22) + ',' + (y + 8) + ' L' + (x + 22) + ',' + (y + 8), 10, ART); vessel(g, 'M' + x + ',' + (y + 4) + ' L' + x + ',' + (y - 16), 2.4, ART); S('circle', { cx: x, cy: y - 18, r: 3.5, fill: '#5b1d1a' }, g); }
    if (kind === 'other') { vessel(g, 'M' + (x - 22) + ',' + y + ' L' + (x + 22) + ',' + y, 12, ART); S('path', { d: 'M' + (x - 10) + ',' + (y - 6) + ' L' + (x - 2) + ',' + (y + 2) + ' L' + (x + 6) + ',' + (y - 4) + ' L' + (x + 12) + ',' + (y + 4), fill: 'none', stroke: '#fff', 'stroke-width': 2 }, g); }
    if (kind === 'und') { S('circle', { cx: x, cy: y, r: 16, fill: 'none', stroke: MUT, 'stroke-width': 2 }, g); lbl(g, x, y + 6, '?', MUT, 'middle', 18); }
  }

  /* ---------- 大动脉粥样硬化 ---------- */
  function rLAA() {
    var g = L.root;
    title('大动脉粥样硬化性脑梗死：斑块长在哪、怎么致病');
    panel(20, 48, 420, 484, '好发部位：分叉处和起始段', MOT);
    var tr = S('g', null, g);
    vessel(tr, 'M110,500 C140,440 300,440 330,500', 14);
    vessel(tr, 'M150,452 L140,410 L80,420', 9); vessel(tr, 'M140,410 L140,320', 9);
    vessel(tr, 'M222,442 L300,320', 9); vessel(tr, 'M300,454 L370,424', 9);
    vessel(tr, 'M100,416 C120,350 170,260 205,206', 5); vessel(tr, 'M352,428 C330,350 270,260 235,206', 5);
    vessel(tr, 'M220,206 L220,150', 7);
    vessel(tr, 'M220,150 C200,140 180,136 150,140 M220,150 C240,140 260,136 290,140', 5);
    vessel(tr, 'M140,320 L160,180 M300,320 L280,180', 7);
    vessel(tr, 'M140,320 L112,286 M300,320 L328,286', 5);
    vessel(tr, 'M160,180 C130,170 100,160 66,150 M280,180 C310,170 340,160 374,150', 6);
    vessel(tr, 'M160,180 C172,150 190,122 206,104 M280,180 C268,150 250,122 234,104', 5);
    lbl(tr, 60, 140, '大脑中', MUT, 'end', 11.5, 600); lbl(tr, 220, 96, '大脑前', MUT, 'middle', 11.5, 600); lbl(tr, 220, 132, '大脑后', MUT, 'middle', 11.5, 600);
    lbl(tr, 220, 480, '主动脉弓', MUT, 'middle', 11.5, 600); lbl(tr, 120, 360, '颈总', MUT, 'end', 11.5, 600); lbl(tr, 100, 300, '颈外', MUT, 'end', 11.5, 600); lbl(tr, 228, 250, '椎', MUT, 'start', 11.5, 600); lbl(tr, 226, 182, '基底', MUT, 'start', 11.5, 600);
    var sites = [[140, 320, '颈总动脉分叉处'], [300, 320, ''], [160, 180, '大脑中、前动脉起始段'], [280, 180, ''], [100, 416, '椎动脉起始部'], [352, 428, ''], [220, 204, '基底动脉起始段、分叉部'], [220, 152, '']];
    var dots = [];
    sites.forEach(function (s) { var d = S('circle', { cx: s[0], cy: s[1], r: 7, fill: PLQ, stroke: 'var(--sym)', 'stroke-width': 1.5, opacity: 0 }, g); dots.push(d); });
    var lb = G(g);
    lead(lb, 330, 352, 300, 322, 'var(--sym)'); lbl(lb, 334, 366, '颈总动脉分叉处', 'var(--sym)', 'start', 12.5);
    lead(lb, 372, 210, 282, 182, 'var(--sym)'); lbl(lb, 376, 214, '大脑中、前', 'var(--sym)', 'start', 12.5); lbl(lb, 376, 230, '动脉起始段', 'var(--sym)', 'start', 12.5);
    lead(lb, 400, 470, 354, 430, 'var(--sym)'); lbl(lb, 404, 486, '椎动脉起始部', 'var(--sym)', 'end', 12.5);
    lead(lb, 330, 126, 222, 152, 'var(--sym)'); lbl(lb, 334, 122, '基底动脉', 'var(--sym)', 'start', 12.5); lbl(lb, 334, 138, '起始段、分叉部', 'var(--sym)', 'start', 12.5);
    panel(456, 48, 484, 384, '四种发病机制（教材 p174）', MOT);
    var mech = [
      ['① 原位血栓形成（最主要）', '大动脉急性闭塞，数小时至数天进展，多为大面积梗死', 'thr'],
      ['② 动脉-动脉栓塞', '斑块上的血栓脱落，堵塞远端分支，梗死灶较小', 'emb'],
      ['③ 低灌注', '严重狭窄 + 血压下降 → 交界区分水岭梗死', 'low'],
      ['④ 载体动脉病变堵塞穿支', '斑块盖住穿支开口 → 穿支动脉闭塞', 'perf']
    ];
    var els = [];
    mech.forEach(function (m, i) {
      var gg = G(g), x = 470 + (i % 2) * 234, y = 80 + Math.floor(i / 2) * 172;
      H.rr(gg, x, y, 224, 162, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
      lbl(gg, x + 12, y + 22, m[0], MOT, 'start', 13);
      mini(gg, m[2], x + 112, y + 70);
      Sh.block(gg, x + 12, y + 118, m[1], { size: 12, width: 200, lh: 16 });
      els.push(gg);
    });
    panel(456, 444, 484, 88, '', MUT);
    var bt = S('g', null, g);
    Sh.block(bt, 472, 474, '颈内动脉系统梗死约 80%，椎-基底动脉系统约 20%；脑水肿发病后 4–5 天达高峰，7–14 天梗死区液化', { size: 13, width: 456, lh: 18 });
    seq.tick = function (t) { dots.forEach(function (d, i) { if (t > 200 + i * 120 && !d.__on) { d.__on = 1; Sh.fade(d, 1, 300); } }); if (t > 1300 && !lb.__on) { lb.__on = 1; Sh.fade(lb, 1, 400); } seqIn(els, t, 600, 450); };
  }
  function mini(g, kind, x, y) {
    if (kind === 'thr') { vessel(g, 'M' + (x - 80) + ',' + y + ' L' + (x + 80) + ',' + y, 22, ART); S('path', { d: 'M' + (x - 30) + ',' + (y - 11) + ' Q' + x + ',' + (y + 2) + ' ' + (x + 30) + ',' + (y - 11) + ' Z', fill: PLQ }, g); S('rect', { x: x - 14, y: y - 11, width: 34, height: 22, rx: 6, fill: '#5b1d1a' }, g); vessel(g, 'M' + (x + 26) + ',' + y + ' L' + (x + 80) + ',' + y, 20, 'var(--line)'); }
    if (kind === 'emb') { vessel(g, 'M' + (x - 80) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y - 10) + ' L' + (x + 70) + ',' + (y + 22), 18, ART); vessel(g, 'M' + (x + 10) + ',' + (y - 10) + ' L' + (x + 80) + ',' + (y - 26), 10, ART); S('path', { d: 'M' + (x - 60) + ',' + (y - 19) + ' Q' + (x - 40) + ',' + (y - 6) + ' ' + (x - 20) + ',' + (y - 19) + ' Z', fill: PLQ }, g); S('circle', { cx: x + 62, cy: y - 23, r: 6, fill: '#5b1d1a' }, g); H.arrow(g, x - 14, y - 26, x + 48, y - 32, { stroke: MUT, sw: 1.4 }); }
    if (kind === 'low') { vessel(g, 'M' + (x - 80) + ',' + (y - 4) + ' L' + (x + 80) + ',' + (y - 4), 20, ART); S('path', { d: 'M' + (x - 20) + ',' + (y - 14) + ' Q' + x + ',' + (y + 4) + ' ' + (x + 20) + ',' + (y - 14) + ' Z', fill: PLQ }, g); S('path', { d: 'M' + (x - 20) + ',' + (y + 6) + ' Q' + x + ',' + (y - 12) + ' ' + (x + 20) + ',' + (y + 6) + ' Z', fill: PLQ }, g); lbl(g, x - 60, y + 32, '血压↓', LES, 'middle', 12); H.arrow(g, x + 30, y + 26, x + 64, y + 26, { stroke: LES, sw: 1.6 }); lbl(g, x + 70, y + 30, '分水岭', LES, 'start', 11.5); }
    if (kind === 'perf') { vessel(g, 'M' + (x - 80) + ',' + y + ' L' + (x + 80) + ',' + y, 22, ART); vessel(g, 'M' + x + ',' + (y - 10) + ' L' + x + ',' + (y - 44), 4, ART); S('path', { d: 'M' + (x - 24) + ',' + (y - 11) + ' Q' + x + ',' + (y + 4) + ' ' + (x + 24) + ',' + (y - 11) + ' Z', fill: PLQ }, g); S('circle', { cx: x, cy: y - 46, r: 5, fill: '#5b1d1a' }, g); }
  }

  /* ---------- 心源性栓塞 ---------- */
  function rCE() {
    var g = L.root;
    title('心源性脑栓塞：栓子从心脏来，起病最快');
    panel(20, 48, 470, 484, '栓子的路线', PUR);
    var B = brainLat(S('g', null, g), 150, 70, .95);
    var terr = S('ellipse', { cx: B.at(150, 66)[0], cy: B.at(150, 66)[1], rx: 78, ry: 44, fill: LES, opacity: 0, 'clip-path': B.clip }, g);
    lbl(g, B.at(150, 4)[0], B.at(150, 4)[1], '大脑中动脉上干供血区', LES, 'middle', 12.5);
    var ht = S('g', null, g);
    window.Atlas.heartExt(S('g', { transform: 'translate(134,424) scale(.86)' }, ht), { vessels: false });
    var fib = S('path', { d: 'M84,392 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6', fill: 'none', stroke: '#fff3ea', 'stroke-width': 1.8, class: 'flat' }, ht);
    S('ellipse', { cx: 172, cy: 388, rx: 8, ry: 6, fill: '#3f1210', stroke: '#e9b0a2', 'stroke-width': 1 }, ht);
    lbl(ht, 60, 520, '左心房（左心耳）血栓', ART2, 'start', 12.5);
    lbl(ht, 236, 420, '房颤：最常见原因', PUR, 'start', 13.5);
    var route = 'M172,388 C192,360 220,330 244,300 C262,276 276,250 280,226 C284,200 288,176 286,150';
    vessel(g, route, 6, 'color-mix(in srgb,' + ART + ' 55%,var(--pan))');
    var emb = S('circle', { cx: 168, cy: 396, r: 6, fill: '#5b1d1a', stroke: '#fff', 'stroke-width': 1.4 }, g);
    var rp = S('path', { d: route, fill: 'none', stroke: 'none' }, g);
    var nt = G(g);
    lbl(nt, 300, 268, '颈内动脉系统约 80%', PUR, 'start', 12.5); lbl(nt, 300, 286, '（大脑中动脉上干最多，', MUT, 'start', 12, 600); lbl(nt, 300, 302, '大脑前动脉很少）', MUT, 'start', 12, 600);
    lbl(nt, 300, 334, '椎-基底系统约 20%', PUR, 'start', 12.5); lbl(nt, 300, 352, '（基底动脉尖、大脑后）', MUT, 'start', 12, 600);
    panel(506, 48, 434, 318, '临床特点（教材 p182）', PUR);
    var rt = S('g', null, g);
    bullets(rt, 522, 102, ['起病速度最快：数秒至数分钟达高峰，多无前驱和诱因', '起病时多有短暂意识障碍；癫痫发作比大动脉粥样硬化型多', '出血性梗死常见（病理 30%–50%），可突然加重', '穿支动脉近直角发出，很少栓塞', '可有肺、脾、肾、皮肤等其他脏器栓塞', '10%–20% 在 1–2 周内再发', '查心电图、24 小时动态心电图、超声心动图'], 404, 14);
    panel(506, 378, 434, 154, '治疗与预防', OK);
    var tx = S('g', null, g);
    bullets(tx, 522, 424, ['预防靠抗凝：非瓣膜性房颤用华法林或新型口服抗凝药，瓣膜性房颤用华法林', '感染性心内膜炎：用抗生素，禁用溶栓和抗凝', '发生出血性梗死：立即停用溶栓、抗凝、抗血小板药'], 400, 12.5);
    var L0 = 0;
    seq.tick = function (t) {
      if (!L0) L0 = rp.getTotalLength();
      fib.setAttribute('transform', 'translate(' + (Math.sin(t / 60) * 1.5).toFixed(1) + ',0)');
      var u = ((t % 4200) - 600) / 1800;
      if (u >= 0 && u <= 1) { var p = rp.getPointAtLength(L0 * Sh.ease(u)); emb.setAttribute('cx', p.x.toFixed(1)); emb.setAttribute('cy', p.y.toFixed(1)); emb.setAttribute('opacity', 1); }
      else if (u > 1) emb.setAttribute('opacity', 0); else { emb.setAttribute('cx', 168); emb.setAttribute('cy', 396); emb.setAttribute('opacity', 1); }
      var hit = t > 2400 ? Math.min(1, (t - 2400) / 400) : 0;
      terr.setAttribute('opacity', (hit * .45).toFixed(2));
      if (t > 2600 && !nt.__on) { nt.__on = 1; Sh.fade(nt, 1, 400); }
    };
  }

  /* ---------- 腔隙综合征 ---------- */
  function rLac() {
    var g = L.root;
    title('小动脉闭塞性脑梗死：腔隙综合征');
    panel(20, 48, 430, 484, '穿支动脉与常见病灶位置', BLUE);
    var cr = S('g', null, g);
    S('path', { d: 'M235,70 C120,70 48,130 48,210 C48,270 90,310 150,322 L320,322 C380,310 422,270 422,210 C422,130 350,70 235,70 Z', fill: 'var(--wm)', stroke: 'var(--edge)', 'stroke-width': 1.6, class: 'flat' }, cr); window.Atlas.ribbon(cr, cr.lastChild.getAttribute('d'), { w: 11, step: 34, len: 28, ao: 22, seed: 7, skip: function (x, y) { return Math.abs(x - 235) < 18 || (y > 300 && x > 150 && x < 320); } });
    S('path', { d: 'M235,70 L235,150', stroke: 'var(--edge)', 'stroke-width': 1.4, fill: 'none' }, cr);
    [-1, 1].forEach(function (k) {
      S('path', { d: 'M' + (235 + k * 6) + ',150 C' + (235 + k * 30) + ',148 ' + (235 + k * 34) + ',170 ' + (235 + k * 14) + ',182 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)' }, cr);
      S('ellipse', { cx: 235 + k * 98, cy: 230, rx: 22, ry: 40, fill: 'var(--gm)', opacity: .8 }, cr);
      S('path', { d: 'M' + (235 + k * 40) + ',178 L' + (235 + k * 62) + ',262', stroke: 'var(--wm)', 'stroke-width': 9, fill: 'none' }, cr);
      S('ellipse', { cx: 235 + k * 30, cy: 246, rx: 22, ry: 24, fill: 'var(--gm)', opacity: .9 }, cr);
    });
    lbl(cr, 333, 232, '壳核', 'var(--ink)', 'middle', 11, 600); lbl(cr, 265, 286, '丘脑', 'var(--ink)', 'middle', 11, 600); lbl(cr, 312, 196, '内囊', 'var(--ink)', 'start', 11, 600); lbl(cr, 330, 128, '放射冠', MUT, 'start', 11, 600).setAttribute('class', 'halo');
    S('path', { d: 'M195,330 C190,360 192,410 200,450 L270,450 C278,410 280,360 275,330 Z', fill: 'var(--tis2)', stroke: 'var(--edge)', 'stroke-width': 1.4 }, cr);
    S('path', { d: 'M200,410 C215,420 255,420 270,410 L268,446 L202,446 Z', fill: 'color-mix(in srgb,var(--mot) 18%,var(--tis2))' }, cr);
    lbl(cr, 286, 404, '脑桥', MUT, 'start', 11, 600); lbl(cr, 286, 438, '基底部', MUT, 'start', 11, 600);
    vessel(cr, 'M235,500 L235,456', 9); lbl(cr, 246, 494, '基底动脉', ART2, 'start', 11.5);
    vessel(cr, 'M235,458 L226,440 M235,458 L244,440', 2.4);
    vessel(cr, 'M80,330 C120,334 150,332 178,322', 7); lbl(cr, 74, 346, '大脑中动脉', ART2, 'start', 11.5);
    [112, 124, 136].forEach(function (x) { vessel(cr, 'M' + x + ',332 L' + x + ',304 C' + x + ',290 ' + (x + 6) + ',276 ' + (x + 10) + ',262', 2.2); });
    lbl(cr, 60, 286, '豆纹动脉', ART2, 'start', 11.5);
    var lacs = [[302, 222, 1], [314, 120, 1], [270, 250, 3], [222, 428, 2], [248, 432, 4]];
    var dots = lacs.map(function (p) { var d = S('g', { opacity: 0 }, g); S('circle', { cx: p[0], cy: p[1], r: 7, fill: LES, stroke: '#fff', 'stroke-width': 1.4 }, d); lbl(d, p[0], p[1] + 4, String(p[2]), '#fff', 'middle', 9.5); return d; });
    panel(466, 48, 474, 484, '四种经典腔隙综合征（教材 p183）', BLUE);
    var rows = [
      ['1', '纯运动性轻偏瘫', '约 60%，最常见', '对侧面、上肢、下肢均等瘫痪，无感觉、视野、语言障碍；内囊、放射冠或脑桥'],
      ['2', '构音障碍-手笨拙综合征', '约 20%', '构音障碍、吞咽困难、对侧面瘫、手无力和精细动作差；脑桥基底部或内囊'],
      ['3', '纯感觉性卒中', '约 10%', '偏身感觉障碍，可伴感觉异常；丘脑腹后外侧核'],
      ['4', '共济失调性轻偏瘫', '', '轻偏瘫 + 瘫痪侧共济失调，下肢重于上肢；脑桥基底部、内囊或皮质下白质']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 84 + i * 100;
      H.rr(gg, 480, y, 446, 92, { fill: 'var(--pan)', stroke: i === 0 ? BLUE : 'var(--line)', sw: i === 0 ? 2 : 1, rx: 10 });
      S('circle', { cx: 502, cy: y + 22, r: 11, fill: LES }, gg); lbl(gg, 502, y + 26.5, r[0], '#fff', 'middle', 12);
      lbl(gg, 522, y + 27, r[1], BLUE, 'start', 14);
      if (r[2]) lbl(gg, 912, y + 27, r[2], MUT, 'end', 12, 600);
      Sh.block(gg, 494, y + 52, r[3], { size: 12.5, width: 420, lh: 17 });
      els.push(gg);
    });
    var bt = G(g);
    Sh.block(bt, 482, 500, '病灶 0.2–15 mm，多发；反复发作 → 假性延髓麻痹、认知障碍、痴呆', { size: 12, width: 444, lh: 16, attrs: { fill: 'var(--mut)' } });
    els.push(bt);
    seq.tick = function (t) { seqIn(dots, t, 200, 220); seqIn(els, t, 900, 450); };
  }

  /* ---------- 分水岭 ---------- */
  function rWS() {
    var g = L.root;
    title('分水岭梗死：两条动脉供血区的交界带');
    panel(20, 48, 520, 484, '大脑外侧面的供血区与交界带', MUT);
    var bg = S('g', null, g), B = brainLat(bg, 60, 96, 1.42);
    var cg = S('g', { 'clip-path': B.clip }, bg);
    poly(cg, B, [[0, 0], [300, 0], [300, 30], [250, 44], [200, 36], [150, 32], [100, 40], [50, 60], [0, 80]], { fill: GRN, opacity: .24 });
    poly(cg, B, [[300, 30], [320, 0], [330, 220], [150, 220], [160, 172], [200, 150], [236, 118], [252, 86], [250, 44]], { fill: PUR, opacity: .22 });
    var wa = S('path', { d: 'M' + [[18, 86], [50, 64], [100, 46], [150, 38], [200, 42], [248, 52]].map(function (p) { return B.at(p[0], p[1]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' L'), fill: 'none', stroke: LES, 'stroke-width': 13, 'stroke-linecap': 'round', opacity: .2, class: 'flat' }, cg);
    var wp = S('path', { d: 'M' + [[252, 52], [256, 88], [238, 120], [202, 152], [166, 172]].map(function (p) { return B.at(p[0], p[1]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' L'), fill: 'none', stroke: LES, 'stroke-width': 13, 'stroke-linecap': 'round', opacity: .2, class: 'flat' }, cg);
    var lb = S('g', null, g);
    lbl(lb, B.at(150, 18)[0], B.at(150, 18)[1] + 4, '大脑前动脉', GRN, 'middle', 13).setAttribute('class', 'halo');
    lbl(lb, B.at(120, 100)[0], B.at(120, 100)[1], '大脑中动脉', 'var(--ink)', 'middle', 14).setAttribute('class', 'halo');
    lbl(lb, B.at(282, 130)[0] - 14, B.at(282, 130)[1], '大脑后动脉', PUR, 'middle', 13).setAttribute('class', 'halo');
    var bp = S('g', null, g);
    lbl(bp, 80, 470, '血压', 'var(--ink)', 'start', 13);
    S('rect', { x: 124, y: 458, width: 160, height: 14, rx: 7, fill: 'var(--pan)', stroke: 'var(--line)' }, bp);
    var bar = S('rect', { x: 126, y: 460, width: 156, height: 10, rx: 5, fill: OK }, bp);
    var bt = lbl(bp, 296, 470, '正常', OK, 'start', 13);
    lbl(bp, 80, 504, '颈内动脉严重狭窄时，交界区的血流全靠血压撑着', MUT, 'start', 12.5, 600);
    panel(556, 48, 384, 484, '三型表现（教材 p176–177）', LES);
    var cards = [
      ['皮质前型', '大脑前、中动脉交界：额中回沿中央前后回上部带状', '以上肢为主的偏瘫和感觉障碍；优势侧经皮质运动性失语'],
      ['皮质后型', '大脑中、后动脉交界：顶、枕、颞交界区', '偏盲、下象限盲为主，皮质性感觉障碍，偏瘫轻或无；经皮质感觉性失语、Gerstmann'],
      ['皮质下型', '皮质支与深穿支交界：深部白质、壳核、尾状核', '纯运动性轻偏瘫、感觉障碍或不自主运动']
    ];
    var els = [];
    cards.forEach(function (c, i) {
      var gg = G(g), y = 84 + i * 136;
      H.rr(gg, 570, y, 356, 126, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
      lbl(gg, 584, y + 24, c[0], LES, 'start', 14.5);
      Sh.block(gg, 584, y + 48, c[1], { size: 12, width: 330, lh: 16, attrs: { fill: 'var(--mut)', 'font-weight': 600 } });
      Sh.block(gg, 584, y + 86, c[2], { size: 12.5, width: 330, lh: 17 });
      els.push(gg);
    });
    var tx = G(g);
    Sh.block(tx, 572, 498, '治疗：纠正低血压，可考虑扩容，避免过度降压', { size: 12.5, width: 352, lh: 17, attrs: { fill: 'var(--ok)', 'font-weight': 700 } });
    els.push(tx);
    seq.tick = function (t) {
      var u = Sh.ease(Math.min(1, Math.max(0, (t - 600) / 1600)));
      bar.setAttribute('width', (156 - 110 * u).toFixed(1)); bar.setAttribute('fill', u > .5 ? LES : OK); bt.textContent = u > .5 ? '下降' : '正常'; bt.style.fill = u > .5 ? LES : OK;
      var p = u > .6 ? .55 + .25 * Math.sin(t / 220) : .2;
      wa.setAttribute('opacity', p.toFixed(2)); wp.setAttribute('opacity', p.toFixed(2));
      seqIn(els, t, 1800, 450);
    };
  }

  /* ---------- 大面积与出血转化 ---------- */
  function rBig() {
    var g = L.root;
    title('大面积脑梗死、出血转化与急性期并发症');
    panel(20, 48, 430, 484, 'CT：大面积梗死 → 水肿 → 出血转化', MUT);
    var cx = 235, cy = 262, ct = S('g', null, g);
    S('rect', { x: 84, y: 80, width: 302, height: 366, rx: 10, fill: '#0b0b0b' }, ct);
    S('ellipse', { cx: cx, cy: cy, rx: 132, ry: 166, fill: '#f2f2f2' }, ct);
    S('ellipse', { cx: cx, cy: cy, rx: 120, ry: 154, fill: '#6f6f6f' }, ct);
    var cid = 'ctc' + Math.random().toString(36).slice(2, 6), cp = S('clipPath', { id: cid }, ct); S('ellipse', { cx: cx, cy: cy, rx: 120, ry: 154 }, cp);
    var hemi = S('path', { d: 'M198,126 L60,150 L60,384 L184,400 L210,338 C214,310 216,280 216,262 C216,236 214,206 212,186 Z', fill: '#383838', opacity: 0, 'clip-path': 'url(#' + cid + ')' }, ct);
    var mid = S('path', { d: 'M' + cx + ',110 L' + cx + ',414', fill: 'none', stroke: '#2b2b2b', 'stroke-width': 2.6 }, ct);
    var vg = S('g', null, ct), vL = S('path', { d: 'M229,212 C204,206 200,240 214,256 C206,282 214,304 226,312 L231,300 C224,280 226,262 231,250 Z', fill: '#2b2b2b' }, vg), vR = S('path', { d: 'M241,212 C266,206 270,240 256,256 C264,282 256,304 244,312 L239,300 C246,280 244,262 239,250 Z', fill: '#2b2b2b' }, vg);
    var hem = S('g', { opacity: 0 }, ct);
    [[170, 230, 9], [152, 272, 6], [186, 288, 7], [160, 318, 5]].forEach(function (h) { S('circle', { cx: h[0], cy: h[1], r: h[2], fill: '#f2f2f2' }, hem); });
    lbl(ct, 98, 102, 'R', '#bbb', 'start', 12); lbl(ct, 372, 102, 'L', '#bbb', 'end', 12);
    var l1 = G(g); lbl(l1, 235, 470, '右侧大脑中动脉供血区低密度', 'var(--ink)', 'middle', 13);
    var l2 = G(g); lbl(l2, 235, 492, '水肿：中线向对侧移位（4–5 天达高峰）', LES, 'middle', 13);
    var l3 = G(g); lbl(l3, 235, 514, '梗死区内出现高密度：出血转化', 'var(--ink)', 'middle', 13);
    panel(466, 48, 474, 484, '要点（教材 p176、p181）', LES);
    var rows = [
      ['大面积脑梗死', '颈内动脉、大脑中动脉主干或皮质支闭塞；完全性偏瘫、偏身感觉障碍、凝视麻痹，进行性加重，易脑疝；恶性大脑中动脉梗死须考虑手术'],
      ['出血转化', '发生率 8.5%–30%（有症状 1.5%–5%）；心源性栓塞、大面积、早期低密度征、高龄、抗栓药物增加风险；有症状者停用抗栓药'],
      ['其他并发症', '癫痫：孤立一次不长期用药，2–3 个月后再发按癫痫治疗；深静脉血栓和肺栓塞：早活动、抬高下肢，高危者用低分子肝素'],
      ['多发性脑梗死', '两个以上不同供血系统的梗死，多由反复发作所致']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 84 + i * 112;
      H.rr(gg, 480, y, 446, 102, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
      lbl(gg, 494, y + 24, r[0], LES, 'start', 14.5);
      Sh.block(gg, 494, y + 50, r[1], { size: 13.5, width: 420, lh: 19 });
      els.push(gg);
    });
    seq.tick = function (t) {
      var a = Sh.ease(Math.min(1, Math.max(0, (t - 300) / 1000)));
      hemi.setAttribute('opacity', (a * .95).toFixed(2));
      var sh = Sh.ease(Math.min(1, Math.max(0, (t - 1500) / 1200))) * 20;
      mid.setAttribute('d', 'M' + cx + ',110 C' + (cx + sh * .3).toFixed(1) + ',180 ' + (cx + sh).toFixed(1) + ',230 ' + (cx + sh).toFixed(1) + ',262 C' + (cx + sh).toFixed(1) + ',300 ' + (cx + sh * .3).toFixed(1) + ',350 ' + cx + ',414');
      vg.setAttribute('transform', 'translate(' + sh.toFixed(1) + ',0)'); vL.setAttribute('transform', 'translate(' + (229 - 229 * (1 - sh / 60)).toFixed(1) + ',0) scale(' + (1 - sh / 60).toFixed(3) + ',1)');
      if (t > 300 && !l1.__on) { l1.__on = 1; Sh.fade(l1, 1, 300); }
      if (t > 1600 && !l2.__on) { l2.__on = 1; Sh.fade(l2, 1, 300); }
      if (t > 3000 && !hem.__on) { hem.__on = 1; Sh.fade(hem, 1, 500); Sh.fade(l3, 1, 400); }
      seqIn(els, t, 500, 500);
    };
  }

  /* ---------- 二级预防 ---------- */
  function rSec() {
    var g = L.root;
    title('缺血性卒中 / TIA 的二级预防');
    var n0 = G(g); box(n0, 300, 50, 360, 40, '缺血性卒中或 TIA：先判断是不是心源性', { size: 14, stroke: 'var(--ink)' });
    var nl = G(g);
    H.arrow(nl, 380, 92, 250, 124, { stroke: MUT, sw: 1.6 }); lbl(nl, 300, 112, '非心源性', BLUE, 'end', 12.5);
    box(nl, 20, 126, 450, 42, '抗血小板（不用抗凝）：阿司匹林 50–325 mg 或氯吡格雷 75 mg 单药', { size: 13, stroke: BLUE, color: BLUE });
    var nr = G(g);
    H.arrow(nr, 580, 92, 710, 124, { stroke: MUT, sw: 1.6 }); lbl(nr, 660, 112, '心源性（房颤等）', PUR, 'start', 12.5);
    box(nr, 490, 126, 450, 42, '抗凝：非瓣膜性房颤用华法林或新型口服抗凝药', { size: 13, stroke: PUR, color: PUR });
    var d1 = G(g);
    H.rr(d1, 20, 180, 450, 132, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 10 });
    lbl(d1, 34, 204, '什么时候用双抗（阿司匹林 + 氯吡格雷）', 'var(--ink)', 'start', 13.5);
    Sh.block(d1, 34, 230, '发病 24 小时内的轻型卒中（NIHSS ≤3）或高危 TIA（ABCD2 ≥4）：双抗 21 天后改单药', { size: 12.5, width: 424, lh: 17 });
    Sh.block(d1, 34, 270, '30 天内伴症状性颅内动脉严重狭窄：双抗 3 个月；不建议长期双抗', { size: 12.5, width: 424, lh: 17 });
    var d2 = G(g);
    H.rr(d2, 490, 180, 450, 132, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 10 });
    lbl(d2, 504, 204, '房颤抗凝的细节', 'var(--ink)', 'start', 13.5);
    Sh.block(d2, 504, 230, '阵发性、持续性、永久性房颤都要抗凝；瓣膜性房颤用华法林', { size: 12.5, width: 424, lh: 17 });
    Sh.block(d2, 504, 270, '不能接受抗凝：改用阿司匹林单药', { size: 12.5, width: 424, lh: 17 });
    var tl = G(g);
    H.rr(tl, 20, 324, 920, 96, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
    lbl(tl, 34, 348, '急性期抗栓时间线（非心源性）', 'var(--ink)', 'start', 13.5);
    var fx = function (v) { return 80 + v * 820; };
    H.path(tl, 'M' + fx(0) + ',386 L' + fx(1) + ',386', { stroke: MUT, sw: 1.6, arrow: true });
    [[0, '溶栓'], [.18, '溶栓后 24 小时'], [.45, '第 21 天'], [.75, '第 3 个月'], [.98, '长期']].forEach(function (m) { S('circle', { cx: fx(m[0]), cy: 386, r: 5, fill: 'var(--ink)' }, tl); lbl(tl, fx(m[0]), 410, m[1], MUT, 'middle', 11.5, 600); });
    S('rect', { x: fx(.18), y: 368, width: fx(.45) - fx(.18), height: 10, rx: 5, fill: OK, opacity: .8 }, tl);
    lbl(tl, (fx(.18) + fx(.45)) / 2, 364, '双抗（轻型卒中、高危 TIA）', OK, 'middle', 11.5);
    S('rect', { x: fx(.45), y: 368, width: fx(.98) - fx(.45), height: 10, rx: 5, fill: BLUE, opacity: .6 }, tl);
    lbl(tl, (fx(.45) + fx(.98)) / 2, 364, '单药抗血小板', BLUE, 'middle', 11.5);
    lbl(tl, fx(.09), 364, '不用抗栓药', LES, 'middle', 11.5);
    var st = G(g);
    H.rr(st, 20, 432, 450, 100, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 10 });
    lbl(st, 34, 456, '他汀（非心源性）', OK, 'start', 13.5);
    Sh.block(st, 34, 482, 'LDL-C ≥2.6 mmol/L：高强度他汀（阿托伐他汀 40–80 mg 或瑞舒伐他汀 20 mg），降到 <1.8 或降低 ≥50%', { size: 12.5, width: 424, lh: 17 });
    var cs = G(g);
    H.rr(cs, 490, 432, 450, 100, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 10 });
    lbl(cs, 504, 456, '狭窄怎么处理', ORG, 'start', 13.5);
    Sh.block(cs, 504, 482, '症状性颈动脉颅外段狭窄 50%–99%：CEA 或支架；无症状狭窄 70%–99%（一级预防）可考虑；颅内狭窄 <70% 不做介入', { size: 12.5, width: 424, lh: 17 });
    seq.tick = function (t) { seqIn([n0, nl, nr, d1, d2, tl, st, cs], t, 100, 420); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    toast: '<h2>TOAST 病因分型</h2><p class="en">第九章第一节 · 缺血性卒中的病因分型</p><div class="tw"><table><tr><th>分型</th><th>比例</th><th>要点</th></tr><tr><td>大动脉粥样硬化型</td><td>约 26%</td><td>相关颅内外大动脉狭窄 >50%；皮质、小脑、脑干梗死或皮质下病灶 >1.5 cm；同一血管区 TIA、颈部杂音支持</td></tr><tr><td>心源性栓塞型</td><td>约 16%</td><td>起病更急骤；多个皮质病灶、常超过单一血管区；易出血转化；须至少一项心源性栓子证据</td></tr><tr><td>小动脉闭塞型</td><td>约 34%</td><td>腔隙综合征，无皮质受累；皮质下或脑干病灶 <1.5 cm 或未见责任病灶；高血压、糖尿病支持</td></tr><tr><td>其他明确病因型</td><td>—</td><td>动脉夹层、血管炎、烟雾病、高凝状态、血液病</td></tr><tr><td>不明原因型</td><td>—</td><td>检查不充分，或全面检查未找到病因，或两种以上病因并存</td></tr></table></div><div class="box tip"><b class="t">记忆</b>比例从高到低：小动脉闭塞 > 大动脉粥样硬化 > 心源性栓塞；以 1.5 cm 区分皮质下大病灶和腔隙。</div>' + ref('第九章第一节 脑血管疾病概述', 168),
    laa: '<h2>大动脉粥样硬化性脑梗死</h2><p class="en">第九章第四节</p><h3>好发部位</h3>' + ul(['管径 500 μm 以上的动脉，以<b>分叉处</b>多见', '颈总动脉与颈内、外动脉分叉处，大脑前、中动脉起始段', '椎动脉在锁骨下动脉的起始部、椎动脉颅内段，基底动脉起始段及分叉部']) + '<h3>四种发病机制</h3>' + ul(['<b>原位血栓形成</b>：最主要；大动脉急性闭塞或严重狭窄，数小时或数天内进展，多为大面积梗死', '<b>动脉-动脉栓塞</b>：相当常见；斑块上的血栓脱落堵塞远端，梗死灶较小', '<b>低灌注</b>：严重狭窄合并低灌注 → 分水岭梗死', '<b>载体动脉病变堵塞穿支动脉</b>']) + '<h3>病理与临床</h3>' + ul(['颈内动脉系统 80%，椎-基底动脉系统 20%；闭塞好发依次为颈内、大脑中、大脑后、大脑前动脉及椎-基底动脉', '脑水肿 4～5 天达高峰；7～14 天梗死区液化成囊腔', '中老年多见，部分病例发病前有 TIA；症状取决于梗死部位和大小', '颈内动脉缺血可有单眼一过性黑矇、Horner 征；颈部血管杂音']) + ref('第九章第四节 脑梗死', 174),
    ce: '<h2>心源性脑栓塞</h2><p class="en">第九章第四节 · 二、心源性脑栓塞</p>' + ul(['病因：<b>心房颤动最常见</b>；另有心房扑动、瓣膜病、人工瓣膜、感染性心内膜炎、心肌梗死、心肌病、黏液瘤；卵圆孔未闭可致反常栓塞', '约 80% 在颈内动脉系统，<b>大脑中动脉（尤其上部分支）</b>最多，大脑前动脉很少；约 20% 在椎-基底系统，基底动脉尖和大脑后动脉较多', '穿支动脉近 90° 分出，很少发生栓塞', '<b>起病速度最快</b>：数秒或数分钟达高峰，多为完全性卒中；多无诱因和前驱症状', '多有短暂意识障碍；癫痫发作率高于大动脉粥样硬化性梗死', '出血性梗死常见（病理 30%～50%，临床约 30%），可突然加重', '可伴其他脏器（肺、脾、肾、皮肤、巩膜）栓塞', '预后较差；栓子来源不除，10%～20% 在 1～2 周内再发']) + '<h3>治疗</h3>' + ul(['基本同大动脉粥样硬化性梗死；急性期注意休息', '出血性梗死：立即停用溶栓、抗凝和抗血小板药', '<b>感染性栓塞：用抗生素，禁用溶栓和抗凝</b>', '预防：抗凝（非瓣膜性房颤用华法林或新型口服抗凝药，瓣膜性房颤用华法林）；不能耐受者考虑左心耳封堵']) + ref('第九章第四节 脑梗死', 182),
    lac: '<h2>小动脉闭塞性脑梗死（腔隙性梗死）</h2><p class="en">第九章第四节 · 三、小动脉闭塞性脑梗死</p>' + ul(['占缺血性卒中约 34%；好发于壳核、尾状核、内囊、丘脑和脑桥', '病因主要是高血压所致小动脉玻璃样变、动脉硬化、纤维素样坏死；常累及豆纹动脉和脑桥旁正中动脉（均从载体动脉垂直发出）', '病灶直径 0.2～15 mm，多发；中老年男性多见，急性起病，一般无头痛和意识障碍']) + '<div class="tw"><table><tr><th>腔隙综合征</th><th>比例</th><th>表现</th><th>病灶</th></tr><tr><td>纯运动性轻偏瘫</td><td>约 60%</td><td>面、上下肢大致均等瘫痪，无感觉、视野、语言障碍</td><td>内囊、放射冠、脑桥</td></tr><tr><td>构音障碍-手笨拙综合征</td><td>约 20%</td><td>构音障碍、吞咽困难、对侧面瘫、手轻度无力和精细动作障碍</td><td>脑桥基底部、内囊</td></tr><tr><td>纯感觉性卒中</td><td>约 10%</td><td>偏身感觉障碍，可伴感觉异常</td><td>丘脑腹后外侧核</td></tr><tr><td>共济失调性轻偏瘫</td><td>—</td><td>轻偏瘫 + 瘫痪侧共济失调，下肢重于上肢</td><td>脑桥基底部、内囊、皮质下白质</td></tr></table></div>' + ul(['TOAST 中还列有感觉运动性卒中', '预警综合征：内囊预警综合征、脑桥预警综合征（反复刻板发作）', '早期神经功能恶化发生率 17%～75%', '反复发作 → 多发性腔隙性梗死 → 假性延髓麻痹、认知损害、痴呆、帕金森综合征', 'CT 低密度小灶，脑干和小病灶选 MRI，DWI 更有帮助；预后好但易复发']) + ref('第九章第四节 脑梗死', 183),
    ws: '<h2>脑分水岭梗死</h2><p class="en">第九章第四节 · 特殊类型的脑梗死</p>' + ul(['相邻血管供血区交界处（边缘带）局部缺血，多由<b>血流动力学异常</b>所致', '典型见于<b>颈内动脉严重狭窄伴全身血压降低</b>；症状通常较轻，纠正病因后易控制', '<b>皮质前型</b>：大脑前、中动脉交界，额中回沿中央前后回上部带状；以上肢为主的偏瘫和偏身感觉障碍，情感障碍、强握反射、局灶性癫痫；优势侧经皮质运动性失语', '<b>皮质后型</b>：大脑中、后动脉交界，顶、枕、颞交界区；偏盲、下象限盲为主，皮质性感觉障碍，无偏瘫或较轻；可有 Gerstmann 综合征、经皮质感觉性失语、体象障碍', '<b>皮质下型</b>：皮质支与深穿支交界，或 Heubner 动脉与豆纹动脉交界；深部白质、壳核、尾状核；纯运动性轻偏瘫、感觉障碍、不自主运动', '治疗：低血压或低灌注所致者可考虑扩容治疗（注意脑水肿、心衰），避免过度降压']) + ref('第九章第四节 脑梗死', 176),
    big: '<h2>特殊类型与急性期并发症</h2><p class="en">第九章第四节</p>' + ul(['<b>大面积脑梗死</b>：颈内动脉、大脑中动脉主干或皮质支闭塞；对侧完全性偏瘫、偏身感觉障碍及向病灶对侧凝视麻痹，进行性加重，易脑水肿、颅高压、脑疝', '<b>出血性脑梗死</b>：梗死区血管壁已损伤，血流恢复后血液漏出；常见于大面积梗死后', '<b>多发性脑梗死</b>：两个以上不同供血系统的梗死，多由反复发作所致', '脑水肿和颅高压：床头抬高 >30°，甘露醇、高渗盐水等；恶性大脑中动脉梗死、大面积小脑梗死压迫脑干考虑手术', '<b>出血转化</b>：8.5%～30%（有症状 1.5%～5%）；心源性栓塞、大面积、占位效应、早期低密度征、高龄、抗栓药物增加风险；有症状者停抗栓药', '癫痫：孤立一次或急性期控制后不长期用药；卒中后 2～3 个月再发按癫痫长期治疗', '深静脉血栓和肺栓塞：尽早活动、抬高下肢，避免瘫痪侧下肢输液；高危者皮下低分子肝素，有禁忌用阿司匹林', '另需防压疮、评估卒中后认知和情感障碍；急性期病死率 5%～15%，存活者致残率约 50%']) + ref('第九章第四节 脑梗死', 181),
    sec: '<h2>二级预防</h2><p class="en">第九章第二节 脑血管疾病的预防</p>' + ul(['<b>非心源性</b>缺血性卒中或 TIA：口服抗血小板而非抗凝；阿司匹林 50～325 mg 或氯吡格雷 75 mg 单药为首选；阿司匹林 + 缓释双嘧达莫、西洛他唑可替代', '发病 24 小时内的非心源性轻型卒中（NIHSS ≤3）或高风险 TIA（ABCD2 ≥4）：阿司匹林 75～100 mg/d + 氯吡格雷（首剂 300 mg，之后 75 mg/d）<b>21 天</b>后改单药', '30 天内伴症状性颅内动脉严重狭窄：双抗 <b>3 个月</b>；不建议常规长期双抗', '<b>心源性</b>：抗凝；非瓣膜性房颤（阵发、持续、永久）口服华法林或新型口服抗凝药；不能抗凝用阿司匹林；瓣膜性房颤用华法林', '他汀：非心源性者强化；LDL-C ≥2.6 mmol/L 用高强度他汀（阿托伐他汀 40～80 mg 或瑞舒伐他汀 20 mg），LDL-C 降低 ≥50% 或 <1.8 mmol/L；不达标可加依折麦布或 PCSK9 抑制剂', '手术：症状性颈动脉颅外段中重度狭窄（50%～99%）可行 CEA 或 CAS；症状性颅内动脉重度狭窄（70%～99%）先强化内科治疗，仍进展再考虑介入；狭窄 <70% 不建议介入', '一级预防中，无症状颈动脉狭窄 70%～99%、预期寿命 >5 年者可考虑 CEA 或 CAS']) + '<h3>急性期抗栓</h3>' + ul(['不溶栓者尽早口服阿司匹林', '溶栓后 24 小时内禁用抗血小板和抗凝药', '一般不推荐急性期常规抗凝']) + ref('第九章第二节 脑血管疾病的预防', 170) + ref('第九章第四节 脑梗死', 180)
  };
  var TABLE = '<h2>三种主要病因型对照</h2><div class="tw"><table><tr><th></th><th>大动脉粥样硬化</th><th>心源性栓塞</th><th>小动脉闭塞（腔隙）</th></tr>' +
    '<tr><td>比例</td><td>约 26%</td><td>约 16%</td><td>约 34%</td></tr>' +
    '<tr><td>起病</td><td>安静时，数小时至数天进展</td><td>最快，数秒至数分钟达峰</td><td>急性起病，一般无头痛和意识障碍</td></tr>' +
    '<tr><td>病灶</td><td>皮质、小脑、脑干或皮质下 >1.5 cm</td><td>多个皮质病灶，跨血管区，易出血转化</td><td>皮质下或脑干 <1.5 cm</td></tr>' +
    '<tr><td>病因</td><td>动脉粥样硬化，狭窄 >50%</td><td>房颤最常见</td><td>高血压、糖尿病，穿支玻璃样变</td></tr>' +
    '<tr><td>二级预防</td><td>抗血小板 + 强化他汀，狭窄处理</td><td>抗凝</td><td>抗血小板，控制血压</td></tr></table></div>' +
    '<h2>腔隙综合征</h2><div class="tw"><table><tr><th>综合征</th><th>比例</th><th>病灶</th></tr><tr><td>纯运动性轻偏瘫</td><td>约 60%</td><td>内囊、放射冠、脑桥</td></tr><tr><td>构音障碍-手笨拙综合征</td><td>约 20%</td><td>脑桥基底部、内囊</td></tr><tr><td>纯感觉性卒中</td><td>约 10%</td><td>丘脑腹后外侧核</td></tr><tr><td>共济失调性轻偏瘫</td><td>—</td><td>脑桥基底部、内囊、皮质下白质</td></tr></table></div>';
  var QUIZ = [
    { q: 'TOAST 分型中所占比例最高的是', o: ['大动脉粥样硬化型', '心源性栓塞型', '小动脉闭塞型', '其他明确病因型', '不明原因型'], a: 2, why: '教材：小动脉闭塞约 34%，大动脉粥样硬化约 26%，心源性栓塞约 16%。', id: 'toast' },
    { q: 'TOAST 分型中，支持小动脉闭塞型的影像学表现是', o: ['皮质梗死灶', '皮质下或脑干梗死灶直径 <1.5 cm', '多个不同血管区的皮质梗死', '大面积梗死伴出血转化', '分水岭区带状梗死'], a: 1, why: '小动脉闭塞型：腔隙综合征、无皮质受累，病灶 <1.5 cm。', id: 'toast' },
    { q: '大动脉粥样硬化性脑梗死最主要的发病机制是', o: ['原位血栓形成', '动脉-动脉栓塞', '低灌注', '载体动脉病变堵塞穿支', '血管痉挛'], a: 0, why: '原位血栓形成是最主要的机制，多表现为大面积梗死。', id: 'laa' },
    { q: '脑动脉粥样硬化最好发的部位是', o: ['大脑皮质小动脉', '动脉分叉处和起始段，如颈总动脉分叉处', '毛细血管', '静脉窦', '穿支动脉远端'], a: 1, why: '粥样硬化主要发生在管径 500 μm 以上的动脉，以分叉处多见。', id: 'laa' },
    { q: '心源性脑栓塞最常见的病因是', o: ['风湿性心脏病二尖瓣狭窄', '心房颤动', '感染性心内膜炎', '心肌梗死', '卵圆孔未闭'], a: 1, why: '房颤是心源性脑栓塞最常见的原因。', id: 'ce' },
    { q: '各类脑卒中中起病最快的是', o: ['大动脉粥样硬化性脑梗死', '腔隙性脑梗死', '心源性脑栓塞', '分水岭梗死', '脑静脉血栓形成'], a: 2, why: '心源性脑栓塞症状常在数秒或数分钟内达到高峰。', id: 'ce' },
    { q: '心源性脑栓塞最常累及的血管是', o: ['大脑前动脉', '大脑中动脉', '大脑后动脉', '基底动脉', '穿支动脉'], a: 1, why: '约 80% 在颈内动脉系统，大脑中动脉尤其上部分支最多；大脑前动脉很少。', id: 'ce' },
    { q: '感染性心内膜炎引起的脑栓塞，治疗中禁用的是', o: ['抗生素', '溶栓和抗凝', '甘露醇', '营养支持', '康复治疗'], a: 1, why: '感染性栓塞禁用溶栓和抗凝，防止感染扩散和出血。', id: 'ce' },
    { q: '腔隙综合征中最常见的类型是', o: ['纯感觉性卒中', '纯运动性轻偏瘫', '构音障碍-手笨拙综合征', '共济失调性轻偏瘫', '感觉运动性卒中'], a: 1, why: '纯运动性轻偏瘫约占 60%。', id: 'lac' },
    { q: '纯感觉性卒中的病变部位是', o: ['内囊后肢', '脑桥基底部', '丘脑腹后外侧核', '放射冠', '中央后回'], a: 2, why: '纯感觉性卒中病灶位于丘脑腹后外侧核。', id: 'lac' },
    { q: '构音障碍-手笨拙综合征的病变部位常见于', o: ['丘脑', '脑桥基底部或内囊', '小脑半球', '额叶皮质', '延髓背外侧'], a: 1, why: '构音障碍-手笨拙综合征病灶常在脑桥基底部或内囊。', id: 'lac' },
    { q: '颈内动脉严重狭窄患者血压骤降后出现偏盲、下象限盲和皮质感觉障碍，无明显偏瘫，最可能是', o: ['皮质前型分水岭梗死', '皮质后型分水岭梗死', '皮质下型分水岭梗死', '腔隙性梗死', '大脑中动脉主干闭塞'], a: 1, why: '皮质后型位于顶、枕、颞交界区，以偏盲、下象限盲为主。', id: 'ws' },
    { q: '关于脑梗死出血转化，错误的是', o: ['心源性栓塞者易发生', '大面积梗死者易发生', '使用抗栓药物会增加风险', '有症状的出血转化应继续使用抗栓药物', '高龄是危险因素'], a: 3, why: '症状性出血转化须停用抗栓药物。', id: 'big' },
    { q: '非心源性轻型缺血性卒中（NIHSS ≤3）发病 24 小时内，抗血小板方案是', o: ['阿司匹林单药长期', '阿司匹林联合氯吡格雷 21 天后改单药', '华法林抗凝', '双抗长期使用', '不用抗血小板药'], a: 1, why: '轻型卒中或高危 TIA：双抗 21 天后改单药，不建议长期双抗。', id: 'sec' },
    { q: '缺血性卒中合并非瓣膜性心房颤动，二级预防首选', o: ['阿司匹林', '氯吡格雷', '口服抗凝药（华法林或新型口服抗凝药）', '双抗', '他汀'], a: 2, why: '心源性栓塞应抗凝；不能抗凝时才用阿司匹林。', id: 'sec' },
    { q: '静脉溶栓后开始使用抗血小板药物的时间是', o: ['溶栓同时', '溶栓后 2 小时', '溶栓后 24 小时', '溶栓后 7 天', '溶栓后 1 个月'], a: 2, why: '溶栓后 24 小时内禁用抗血小板和抗凝药。', id: 'sec' }
  ];

  Sh.mount({
    title: '脑梗死病因分型、腔隙综合征与二级预防图解',
    sub: '第九章：TOAST 五型、大动脉粥样硬化四种机制、心源性栓塞、腔隙综合征、分水岭梗死、出血转化，以及双抗 21 天、房颤抗凝、他汀与颈动脉狭窄处理',
    items: ITEMS, defaultId: 'toast', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '对照表'
  });
})();
