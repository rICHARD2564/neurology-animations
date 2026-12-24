(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)', MOT = 'var(--mot)';
  var SKIN = 'var(--skin)', SKIN2 = 'var(--skin-edge)';
  var ITEMS = [
    { id: 'vision', name: '嗅神经与视神经：嗅觉、视力、视野、眼底', short: '嗅觉与视觉', group: '脑神经检查', cap: '嗅觉不用醋酸、乙醇等刺激物；正常视野鼻侧约 60°、颞侧约 90°、上方约 55°、下方约 70°，外下方最大', tourMs: 11000 },
    { id: 'eom', name: '动眼、滑车、展神经：眼球运动与瞳孔', short: '眼球运动与瞳孔', group: '脑神经检查', cap: '8 个方向看手指；瞳孔 3～4 mm 正常，<2 mm 缩小、>5 mm 扩大；看近物瞳孔缩小、两眼会聚', tourMs: 11000 },
    { id: 'trig', name: '三叉神经：面部感觉、咀嚼肌与张口偏斜', short: '三叉神经', group: '脑神经检查', cap: '张口时下颌偏向患侧（健侧翼状肌把下颌推过去）；角膜反射 Ⅴ₁ 传入、Ⅶ 传出；下颌反射传入传出都是 Ⅴ', tourMs: 11000 },
    { id: 'facial', name: '面神经：五个分支、舌前 2/3 味觉与反射', short: '面神经', group: '脑神经检查', cap: '颞支皱眉蹙额，颧支闭目，颊支露齿鼓腮，下颌缘支噘嘴吹哨，颈支口角外下；面神经管舌前 2/3 味觉', tourMs: 11000 },
    { id: 'ear', name: '前庭蜗神经：音叉试验与冷热水试验', short: '听力与前庭', group: '脑神经检查', cap: '传导性聋：Rinne 阴性、Weber 偏患侧；感音性聋：Rinne 阳性但时间缩短、Weber 偏健侧', tourMs: 12000 },
    { id: 'lower', name: '舌咽、迷走、副、舌下神经', short: '后组脑神经', group: '脑神经检查', cap: '一侧舌咽迷走麻痹：腭垂偏向健侧；舌下神经核或核下病变：伸舌偏向患侧；副神经：向对侧转颈、同侧耸肩无力', tourMs: 11000 },
    { id: 'sens', name: '感觉检查：浅感觉、深感觉、复合感觉', short: '感觉检查', group: '感觉检查', cap: '缺失区查向正常区、远端查向近端；两点辨别觉指尖 2～4 mm、手背 2～3 cm、躯干 6～7 cm', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { vision: rVision, eom: rEom, trig: rTrig, facial: rFacial, ear: rEar, lower: rLower, sens: rSens };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || INK }); }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || INK; return t; }
  function blk(g, x, y, s, size, width, color, weight) { return Sh.block(g, x, y, s, { size: size, width: width, lh: Math.round(size * 1.38), attrs: color || weight ? { fill: color || INK, 'font-weight': weight || 400 } : null }); }
  function bul(g, x, y, list, size, width, gap) { list.forEach(function (s) { y = blk(g, x, y, '• ' + s, size, width) + (gap == null ? 5 : gap); }); return y; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function card(g, x, y, w, h, o) { o = o || {}; return H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', sw: o.sw || (o.stroke ? 1.8 : 1.2), rx: 10 }); }
  function head(g, x, y, s) {
    return Sh.headBase(g, x, y, 66 * s, 86 * s);
  }

  /* ---------- 视觉 ---------- */
  function rVision() {
    var g = L.root;
    title('嗅神经与视神经检查（教材 p99）');
    panel(20, 48, 470, 484, '右眼视野（周边视野计，白色 3 mm 视标）', MUT);
    var cx = 255, cy = 290, k = 2.0;
    [30, 60, 90].forEach(function (r) { S('circle', { cx: cx, cy: cy, r: r * k, fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '3 4' }, g); lbl(g, cx - r * k + 3, cy + 14, r + '°', MUT, 'start', 10.5, 600); });
    S('path', { d: 'M' + (cx - 95 * k) + ',' + cy + ' L' + (cx + 95 * k) + ',' + cy + ' M' + cx + ',' + (cy - 95 * k) + ' L' + cx + ',' + (cy + 95 * k), stroke: 'var(--line)' }, g);
    var pts = [], lim = function (a) { var c = Math.cos(a), s = Math.sin(a); var hx = c >= 0 ? 90 : 60, vy = s <= 0 ? 55 : 70; return 1 / Math.sqrt(Math.pow(c / hx, 2) + Math.pow(s / vy, 2)); };
    for (var i = 0; i <= 72; i++) { var a = i / 72 * Math.PI * 2, r = lim(a); pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k]); }
    var fld = S('path', { d: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L') + 'Z', fill: OK, opacity: .18, stroke: OK, 'stroke-width': 2 }, g);
    S('ellipse', { cx: cx + 15 * k, cy: cy + 2, rx: 6, ry: 9, fill: '#111', stroke: MUT }, g); lbl(g, cx + 15 * k + 12, cy + 22, '生理盲点（固视点外侧）', MUT, 'start', 11, 600);
    lbl(g, cx + 90 * k - 4, cy - 8, '颞侧 90°', OK, 'end', 12.5); lbl(g, cx - 60 * k + 4, cy - 8, '鼻侧 60°', OK, 'start', 12.5);
    lbl(g, cx, cy - 55 * k - 8, '上方 55°', OK, 'middle', 12.5); lbl(g, cx, cy + 70 * k + 16, '下方 70°', OK, 'middle', 12.5);
    lbl(g, 36, 512, '外下方视野最大；对向法：相距约 1 m，从四个方位由周围向中央移动手指', MUT, 'start', 11.5, 600);
    panel(506, 48, 434, 484, '', MUT);
    var rows = [
      ['嗅觉', '闭目、先后堵塞一侧鼻孔，用香皂、牙膏等非刺激性气味；醋酸、乙醇、甲醛会刺激三叉神经末梢，不宜用；鼻腔炎症或阻塞时不宜做', ORG],
      ['视力', '远视力：距国际标准视力表 5 m，两眼分别查，正常 1.0；1 m 处仍看不清最大视标时改查指数、手动、光感', BLUE],
      ['视野', '对向法粗测，视野计精测；中心视野为 30° 以内，内有椭圆形生理盲点', OK],
      ['眼底', '查右眼时站在右侧、右手持镜、用右眼看；视乳头圆形、边界清、淡红，动静脉比例 2∶3', PUR]
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 66 + i * 114; card(gg, 520, y, 406, 104, { stroke: r[2] }); lbl(gg, 536, y + 28, r[0], r[2], 'start', 15); blk(gg, 536, y + 54, r[1], 12.5, 376); els.push(gg); });
    seq.tick = function (t) { fld.setAttribute('opacity', (.12 + .1 * (Math.sin(t / 500) + 1) / 2).toFixed(2)); seqIn(els, t, 200, 500); };
  }

  /* ---------- 眼球运动与瞳孔 ---------- */
  function rEom() {
    var g = L.root;
    title('动眼、滑车、展神经：可同时检查（教材 p100）');
    panel(20, 48, 470, 484, '眼前 30 cm，向 8 个方向移动手指', MUT);
    var ex = [175, 335], ey = 170, irises = [];
    // 脸部底子：只取眼周一块，眼珠在睑裂里转
    window.Atlas.eyePatch(S('g', { transform: 'translate(255,173)' }, g), 80, 55, [-199, -89, 199, 89]);
    ex.forEach(function (x, i) {
      var y = ey + 3, al = 'M' + (x - 55) + ',' + y + ' Q' + x + ',' + (y - 58) + ' ' + (x + 55) + ',' + y + ' Q' + x + ',' + (y + 48) + ' ' + (x - 55) + ',' + y + ' Z';
      S('path', { d: al }, S('clipPath', { id: 'eomc' + i }, g));
      S('path', { d: al, fill: '#fff', stroke: '#5a3430', 'stroke-width': 1 }, g);
      var gg = S('g', null, S('g', { 'clip-path': 'url(#eomc' + i + ')' }, g));
      S('circle', { cx: x, cy: ey, r: 26, fill: 'url(#g-iris)' }, gg); S('circle', { cx: x, cy: ey, r: 9, fill: '#0d0d12' }, gg); S('circle', { cx: x + 7, cy: ey - 8, r: 3.6, fill: '#fff' }, gg);
      S('path', { d: 'M' + (x - 57) + ',' + (y + 2) + ' Q' + x + ',' + (y - 61) + ' ' + (x + 57) + ',' + (y + 2), fill: 'none', stroke: '#33211f', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
      irises.push(gg);
    });
    var dirs = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]];
    var tx = 255, ty = 340;
    S('rect', { x: tx - 90, y: ty - 60, width: 180, height: 120, rx: 4, fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '3 5' }, g);
    dirs.forEach(function (d) { S('circle', { cx: tx + d[0] * 90, cy: ty + d[1] * 60, r: 4, fill: 'var(--line)' }, g); });
    var fin = S('g', null, g);
    S('rect', { x: -9, y: -30, width: 18, height: 42, rx: 9, fill: SKIN, stroke: SKIN2, 'stroke-width': 1.5 }, fin);
    S('rect', { x: -5, y: -27, width: 10, height: 9, rx: 3, fill: '#f1d9c4' }, fin);
    lbl(g, tx, ty + 96, '观察：运动是否受限、有无复视、有无眼震', MUT, 'middle', 12.5, 600);
    var pu = G(g);
    lbl(pu, 40, 474, '瞳孔', INK, 'start', 13.5);
    [[2, '<2 mm 缩小', LES], [3.5, '正常 3～4 mm', OK], [5.5, '>5 mm 扩大', ORG]].forEach(function (p, i) { var x = 130 + i * 120; S('circle', { cx: x, cy: 468, r: 17, fill: '#a06a45', stroke: '#fff', 'stroke-width': 1.6 }, pu); S('circle', { cx: x, cy: 468, r: p[0] * 2.4, fill: '#111' }, pu); lbl(pu, x, 506, p[1], p[2], 'middle', 12); });
    panel(506, 48, 434, 484, '', MUT);
    var rows = [
      ['外观', '睑裂是否对称、有无上睑下垂；眼球前突或内陷、斜视、同向偏斜、眼震', ORG],
      ['眼球运动', '头不动，眼随检查者手指向左、右、上、下及四个斜方向转动', BLUE],
      ['对光反射', '注视远处，电筒从侧方分别照射：光照侧缩小为直接，对侧同时缩小为间接；Ⅱ、Ⅲ 损害的表现见“反射弧”一页', OK],
      ['调节与辐辏', '先看远方，再突然注视面前 20 cm 处近物：瞳孔缩小（调节）和两眼会聚（辐辏）', PUR]
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 66 + i * 114; card(gg, 520, y, 406, 104, { stroke: r[2] }); lbl(gg, 536, y + 28, r[0], r[2], 'start', 15); blk(gg, 536, y + 54, r[1], 12.5, 376); els.push(gg); });
    seq.tick = function (t) {
      var k = Math.floor(t / 900) % 8, u = Sh.ease(Math.min(1, (t % 900) / 500)), pk = (k + 7) % 8, d0 = dirs[pk], d1 = dirs[k];
      var dx = d0[0] + (d1[0] - d0[0]) * u, dy = d0[1] + (d1[1] - d0[1]) * u;
      fin.setAttribute('transform', 'translate(' + (tx + dx * 90).toFixed(1) + ',' + (ty + dy * 60).toFixed(1) + ')');
      irises.forEach(function (ir) { ir.setAttribute('transform', 'translate(' + (dx * 22).toFixed(1) + ',' + (dy * 10).toFixed(1) + ')'); });
      seqIn([pu], t, 300, 0); seqIn(els, t, 300, 500);
    };
  }

  /* ---------- 三叉神经 ---------- */
  function rTrig() {
    var g = L.root;
    title('三叉神经：面部感觉 + 咀嚼肌（教材 p100）');
    panel(20, 48, 470, 484, '张口时下颌偏向患侧（右侧三叉神经损害）', MUT);
    var fx = 255, fy = 250;
    head(g, fx, fy, 1.6);
    [[-42, -14], [42, -14]].forEach(function (e) { Sh.eye(g, fx + e[0], fy + e[1], 19); });
    S('path', { d: 'M' + (fx + 3) + ',' + (fy - 2) + ' c2,14 10,24 9,33 c-1,7 -11,8 -20,4', fill: 'none', stroke: '#8a4b40', 'stroke-opacity': .7, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
    var jaw = S('g', null, g);
    S('ellipse', { cx: fx, cy: fy + 82, rx: 34, ry: 15, fill: '#5e1720', stroke: '#cf6a70', 'stroke-width': 5 }, jaw); S('path', { d: 'M' + (fx - 20) + ',' + (fy + 89) + ' q20,7 40,0 l-3,-5 q-17,5 -34,0 Z', fill: '#f6f1ea' }, jaw);
    S('path', { d: 'M' + (fx - 70) + ',' + (fy + 70) + ' C' + (fx - 60) + ',' + (fy + 130) + ' ' + (fx + 60) + ',' + (fy + 130) + ' ' + (fx + 70) + ',' + (fy + 70), fill: 'none', stroke: SKIN2, 'stroke-width': 2 }, jaw);
    var mid = S('path', { d: 'M' + fx + ',' + (fy - 120) + ' L' + fx + ',' + (fy + 160), stroke: 'var(--ink)', 'stroke-width': 1, 'stroke-dasharray': '4 4', opacity: .5 }, g);
    lbl(g, fx - 120, fy + 170, '右', MUT, 'middle', 13); lbl(g, fx + 120, fy + 170, '左', MUT, 'middle', 13);
    var arrow = G(g); H.arrow(arrow, fx + 60, fy + 150, fx - 10, fy + 150, { stroke: LES, sw: 2 }); lbl(arrow, fx + 66, fy + 154, '左侧翼状肌把下颌推向右', LES, 'start', 12);
    lbl(g, 36, 512, '（面对患者：患者右侧在画面左边）', MUT, 'start', 11.5, 600);
    panel(506, 48, 434, 484, '', MUT);
    var rows = [
      ['面部感觉', '用圆头针、棉签细毛、冷热水试管分别测痛觉、触觉、温度觉，音叉测振动觉；两侧及内外对比', BLUE],
      ['咀嚼肌', '看颞肌、咬肌有无萎缩；张闭口时触诊；按压颞肌、咬肌让患者咀嚼，比较两侧肌力', ORG],
      ['翼状肌', '张口时以上下门齿中缝为准：下颌偏向哪侧，哪侧翼状肌瘫痪', LES],
      ['反射', '角膜反射：棉絮轻触角膜外缘，Ⅴ₁ 传入、脑桥、Ⅶ 传出。下颌反射：叩击置于下颌中央的拇指，传入传出都是三叉神经，双侧皮质脑干束病变时亢进', PUR]
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 66 + i * 114; card(gg, 520, y, 406, 104, { stroke: r[2] }); lbl(gg, 536, y + 28, r[0], r[2], 'start', 15); blk(gg, 536, y + 54, r[1], 12.5, 376); els.push(gg); });
    seq.tick = function (t) {
      var ph = (t % 3000) / 3000, open = ph < .5 ? Math.sin(ph / .5 * Math.PI) : 0;
      jaw.setAttribute('transform', 'translate(' + (-14 * open).toFixed(1) + ',' + (16 * open).toFixed(1) + ') rotate(' + (6 * open).toFixed(1) + ' ' + fx + ' ' + (fy + 60) + ')');
      if (t > 1200 && !arrow.__on) { arrow.__on = 1; Sh.fade(arrow, 1, 400); }
      seqIn(els, t, 300, 500);
    };
  }

  /* ---------- 面神经 ---------- */
  function rFacial() {
    var g = L.root;
    title('面神经：五个周围分支、味觉与反射（教材 p101）');
    panel(20, 48, 470, 484, '', MUT);
    var fx = 220, fy = 250;
    head(g, fx, fy, 1.6);
    [[-42, -14], [42, -14]].forEach(function (e) { Sh.eye(g, fx + e[0], fy + e[1], 19); });  
    S('path', { d: 'M' + (fx - 26) + ',' + (fy + 70) + ' Q' + fx + ',' + (fy + 84) + ' ' + (fx + 26) + ',' + (fy + 70), fill: 'none', stroke: '#b4525a', 'stroke-width': 4, 'stroke-linecap': 'round' }, g); S('path', { d: 'M' + (fx + 3) + ',' + (fy - 2) + ' c2,14 10,24 9,33 c-1,7 -11,8 -20,4', fill: 'none', stroke: '#8a4b40', 'stroke-opacity': .7, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
    var br = [['颞支', '皱眉、蹙额', fx + 30, fy - 64, ORG], ['颧支', '用力闭目', fx + 68, fy + 10, BLUE], ['颊支', '笑、露齿、鼓腮', fx + 56, fy + 40, OK], ['下颌缘支', '噘嘴、吹哨', fx + 30, fy + 96, PUR], ['颈支', '口角伸向外下、冷笑', fx + 10, fy + 136, GRN]];
    var bs = [];
    br.forEach(function (b, i) { var gg = G(g); S('circle', { cx: b[2], cy: b[3], r: 6, fill: b[4] }, gg); H.path(gg, 'M' + (b[2] + 6) + ',' + b[3] + ' L' + 340 + ',' + (96 + i * 70), { stroke: b[4], sw: 1.4 }); lbl(gg, 346, 92 + i * 70, b[0], b[4], 'start', 14); lbl(gg, 346, 110 + i * 70, b[1], MUT, 'start', 12, 600); bs.push(gg); });
    panel(506, 48, 434, 484, '', MUT);
    var rows = [
      ['先看', '额纹、眼裂、鼻唇沟和口角是否对称，有无肌痉挛', MUT],
      ['味觉（舌前 2/3）', '伸舌后用棉签蘸糖、盐、醋或奎宁涂于一侧舌前 2/3，患者不讲话、不缩舌，用手指字作答；先试可疑侧，每次漱口。舌后 1/3 归舌咽神经', ORG],
      ['眼轮匝肌反射', '周围性面瘫时减弱；中枢性面瘫、面肌痉挛时增强', BLUE],
      ['掌颏反射', '划手掌引起同侧颏肌收缩，提示皮质脑干束受损；正常老年人可双侧阳性', PUR],
      ['泪液', '膝状神经节或其附近病变：同侧泪液减少；膝状神经节远端病变：泪液增多', OK]
    ];
    var els = [], y = 62;
    rows.forEach(function (r, i) { var gg = G(g), h = [64, 100, 64, 80, 80][i]; card(gg, 520, y, 406, h, { stroke: r[2] === MUT ? null : r[2] }); lbl(gg, 536, y + 26, r[0], r[2] === MUT ? INK : r[2], 'start', 14); blk(gg, 536, y + 50, r[1], 12.5, 376); els.push(gg); y += h + 8; });
    seq.tick = function (t) { seqIn(bs, t, 200, 400); seqIn(els, t, 600, 450); };
  }

  /* ---------- 前庭蜗神经 ---------- */
  function rEar() {
    var g = L.root;
    title('前庭蜗神经：音叉试验与冷热水试验（教材 p101）');
    panel(20, 48, 450, 296, '音叉（128 Hz）', MUT);
    var c1 = G(g);
    card(c1, 34, 82, 206, 250);
    lbl(c1, 46, 104, 'Rinne 试验', BLUE, 'start', 14);
    blk(c1, 46, 128, '音叉先放乳突（骨导），听不到后移到耳旁（气导）', 12, 182);
    bul(c1, 46, 196, ['正常：气导 > 骨导（阳性）', '传导性聋：骨导 > 气导（阴性）', '感音性聋：气导 > 骨导，但两者都缩短'], 12, 186, 4);
    var c2 = G(g);
    card(c2, 250, 82, 206, 250);
    lbl(c2, 262, 104, 'Weber 试验', ORG, 'start', 14);
    blk(c2, 262, 128, '音叉放额顶正中，比较两侧骨导', 12, 182);
    bul(c2, 262, 176, ['正常：两侧相同', '传导性聋：偏向患侧（阳性）', '感音性聋：偏向健侧（阴性）'], 12, 186, 4);
    panel(20, 356, 450, 176, '一个记法', MUT);
    var c3 = G(g);
    blk(c3, 36, 402, '传导性聋“骨导占上风”：Rinne 骨 > 气，Weber 也往骨导更好的患侧偏。感音性聋两种传导都差，声音偏向健侧。', 13, 418, INK, 600);
    panel(486, 48, 454, 484, '前庭功能', MUT);
    var cal = G(g);
    Sh.headBase(cal, 712, 172, 40, 50); [-1, 1].forEach(function (s) { Sh.eye(cal, 712 + s * 17.5, 167, 9, { side: s }); S('path', { d: 'M' + (712 + s * 82) + ',176 L' + (712 + s * 48) + ',176', stroke: s < 0 ? LES : BLUE, 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none' }, cal); }); window.Atlas.lips(cal, 712, 201, 12);
    lbl(cal, 712, 110, '仰卧，头抬起 30°', MUT, 'middle', 12, 600);
    lbl(cal, 600, 236, '热水灌一侧', LES, 'middle', 13); lbl(cal, 600, 254, '快相向同侧', LES, 'middle', 13);
    lbl(cal, 826, 236, '冷水灌一侧', BLUE, 'middle', 13); lbl(cal, 826, 254, '快相向对侧', BLUE, 'middle', 13);
    blk(cal, 502, 292, '前庭神经受损时反应减弱或消失', 12.5, 420, MUT, 600);
    var rot = G(g);
    card(rot, 500, 330, 426, 188);
    lbl(rot, 514, 356, '转椅试验', PUR, 'start', 14);
    bul(rot, 514, 382, ['闭目坐转椅，头前屈 80°，向一侧快速旋转后突然停止', '睁眼注视远处：正常出现快相与旋转方向相反的眼震，持续约 30 秒', '<15 秒提示前庭功能障碍'], 12.5, 400, 5);
    seq.tick = function (t) { seqIn([c1, c2, c3, cal, rot], t, 100, 600); };
  }

  /* ---------- 后组脑神经 ---------- */
  /* ---------- 伸出的舌面。white：白苔里透出红乳头（草莓舌）；否则苔脱、通红（杨梅舌） ---------- */
  function plTongue(g, cx, y, white) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { transform: 'translate(' + cx + ',' + y + ')', class: 'flat' }, g), RED = white ? '#d4707a' : '#cf3346', sd = 7, i, j, a = '', D = 'M-31,2 C-34,24 -29,54 0,66 C29,54 34,24 31,2 C21,-6 -21,-6 -31,2 Z';
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } A.soft(G, D, DK, 5, .3, 3); var T0 = A.solid(G, D, RED, { ao: 11, aoo: .5, rim: 1.6, sw: 1.1 }), I = T0.inner;
    if (white) { S('path', { d: 'M-22,-4 C-25,20 -21,44 0,53 C21,44 25,20 22,-4 Z', fill: '#efe7db', 'fill-opacity': .92, filter: A.blur(2.4) }, I); for (i = 0; i < 90; i++) { var x = (R() - .5) * 48, yy = R() * 52; a += 'M' + x.toFixed(1) + ',' + yy.toFixed(1) + 'l.5,1.8 '; } A.line(I, a, '#c9b9a6', .8, .7); }
    A.soft(I, 'M0,2 C-1.5,20 -1,40 0,54', DK, 2.4, .34, 1); A.line(I, 'M1.4,4 C0,22 .5,40 1.2,52', '#fff', .7, .3);
    for (j = 0; j < 7; j++) for (i = 0; i < 7; i++) { var px = -24 + i * 8 + (j % 2) * 4 + (R() - .5) * 3, py = 5 + j * 8 + (R() - .5) * 3; if (Math.abs(px) < 2.6 || Math.pow(px / 27, 2) + Math.pow((py - 22) / 38, 2) > 1) continue; S('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 2.3, fill: A.grad(white ? '#c4263c' : '#a5122a', { hi: 52, lo: 40 }), stroke: mx('#8c1023', 80, DK), 'stroke-width': .5 }, I); S('circle', { cx: (px - .7).toFixed(1), cy: (py - .8).toFixed(1), r: .7, fill: '#fff', 'fill-opacity': .7 }, I); }
    return G;
  }
  /* ---------- 张口看咽部：唇、上牙、软腭、悬雍垂、扁桃体、咽后壁、舌。半宽 128、半高 96。返回 { inner } ---------- */
  function plThroat(g, cx, cy, k, pal) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + (k || 1) + ')', class: 'flat' }, g), id = 'th' + (plThroat.n = (plThroat.n || 0) + 1), i, O = 'M-108,0 C-92,-46 -50,-71 0,-71 C50,-71 92,-46 108,0 C92,50 48,75 0,75 C-48,75 -92,50 -108,0 Z';
    A.solid(G, 'M-128,0 C-112,-62 -58,-97 -22,-92 C-10,-90 -5,-85 0,-85 C5,-85 10,-90 22,-92 C58,-97 112,-62 128,0 C108,64 54,98 0,98 C-54,98 -108,64 -128,0 Z', '#b8605f', { ao: 20, aoo: .5, rim: 3, sw: 1.4 });
    for (i = 0; i < 15; i++) { var x = -98 + i * 14; A.line(G, 'M' + x + ',' + (70 * Math.sqrt(Math.max(0, 1 - Math.pow(x / 112, 2))) + 8).toFixed(1) + ' l' + (x * .03).toFixed(1) + ',12', '#8a3d40', 1, .45); }
    S('path', { d: O }, S('clipPath', { id: id }, G)); S('path', { d: O, fill: '#2b080d' }, G); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    S('ellipse', { cx: 0, cy: 12, rx: 58, ry: 58, fill: A.grad('#a8484d', { cx: .5, cy: .4, hi: 22, lo: 74 }) }, I); A.line(I, 'M-22,-4 C-16,10 -24,20 -18,36 M10,-8 C18,8 8,18 16,38 M-4,20 C-8,28 2,34 -2,46', '#7a1c28', 1, .55);
    [-1, 1].forEach(function (s) { var Q = S('g', { transform: 'scale(' + s + ',1)' }, I); A.solid(Q, 'M34,80 C40,44 40,8 14,-20 C40,-20 58,8 58,80 Z', '#b9565a', { ao: 8, rim: 1, sw: .8 }); var t = A.solid(Q, 'M52,-4 C66,-10 78,2 79,20 C80,40 70,52 60,50 C48,46 44,12 52,-4 Z', '#c4646a', { ao: 10, aoo: .5, rim: 1.8, sw: 1 }); A.line(t.inner, 'M58,6 l2,3 M66,14 l-2,4 M58,22 l3,3 M68,30 l-3,3 M60,38 l2,3', '#6e1a26', 2, .7); });
    if (pal) pal(S('g', { transform: 'scale(' + (1 / k).toFixed(4) + ') translate(' + -cx + ',' + -cy + ')' }, I)); else { var P = A.solid(I, 'M-120,-90 H120 V0 C100,-2 86,4 78,40 C76,8 62,-20 36,-28 C22,-32 13,-29 9,-20 C8,-4 6,14 0,16 C-6,14 -8,-4 -9,-20 C-13,-29 -22,-32 -36,-28 C-62,-20 -76,8 -78,40 C-86,4 -100,-2 -120,0 Z', '#d07c78', { ao: 13, aoo: .5, rim: 2.4, sw: 1.1 }); A.line(P.inner, 'M-60,-40 C-46,-52 -30,-46 -20,-56 M58,-40 C46,-50 34,-46 22,-58 M-78,-22 C-70,-30 -64,-30 -58,-38 M76,-22 C70,-30 62,-30 56,-40', '#b03a48', 1, .5); A.line(P.inner, 'M0,-70 V-26', DK, 1.4, .25); }
    var TG = A.solid(I, 'M-100,84 C-96,50 -56,40 0,42 C56,40 96,50 100,84 Z', '#cc6f73', { ao: 14, aoo: .5, rim: 2.6, sw: 1.1 }); A.soft(TG.inner, 'M0,42 V80', DK, 3, .35, 1.4); var d = ''; for (i = 0; i < 60; i++) d += 'M' + (-84 + (i * 37) % 168) + ',' + (50 + (i * 13) % 26) + 'h1.6 '; A.line(TG.inner, d, '#f3b7b2', 1.6, .6);
    for (i = -4; i < 4; i++) { var w = [23, 21, 18, 16][Math.min(3, i < 0 ? -i - 1 : i)], X = i < 0 ? -[23, 44, 62, 78][-i - 1] : [0, 23, 44, 62][i], yy = -72 + Math.pow((X + w / 2) / 104, 2) * 44; A.solid(I, 'M' + (X + .6) + ',' + yy.toFixed(1) + ' h' + (w - 1.2) + ' v14 q-1,6 -' + (w / 2 - .6) + ',6 q-' + (w / 2 - 1.6) + ',0 -' + (w / 2 - .6) + ',-6 Z', '#efe8d8', { ao: 5, aoo: .35, rim: 1, sw: .7, edge: '#a8987f' }); }
    S('path', { d: O, fill: 'none', stroke: DK, 'stroke-width': 16, 'stroke-opacity': .45, filter: A.blur(6) }, I); S('path', { d: O, fill: 'none', stroke: '#7a3236', 'stroke-width': 1.6 }, G); G.inner = I; return G;
  }
  // 让 Atlas 画出来的块也能像普通路径那样用 setAttribute('d', …) 改形状
  function plDyn(G) { var raw = G.setAttribute.bind(G); G.setAttribute = function (a, v) { if (a === 'd') G.set(v); else raw(a, v); }; return G; }
  function rLower() {
    var g = L.root;
    title('舌咽、迷走、副神经与舌下神经（教材 p101–102）');
    panel(20, 48, 450, 484, '发“啊”时看软腭和腭垂（右侧舌咽、迷走神经麻痹）', MUT);
    var mx = 245, my = 214, RX = 150, RY = 108;
    var pal; plThroat(g, mx, my, 1.24, function (I) { pal = plDyn(window.Atlas.solid(I, 'M0,0h1v1Z', '#d07c78', { ao: 16, aoo: .5, rim: 2.8, sw: 1.3 })); });
    lbl(g, mx - 110, my - RY - 14, '右（患侧）', LES, 'middle', 12.5); lbl(g, mx + 110, my - RY - 14, '左（健侧）', OK, 'middle', 12.5);
    var say = G(g); lbl(say, mx, my + RY + 28, '发“啊”：健侧软腭上提，腭垂被拉向健侧', LES, 'middle', 12.5);
    var nt = G(g);
    bul(nt, 36, 384, ['一侧麻痹：患侧腭弓低垂、软腭上提差，腭垂偏向健侧', '双侧麻痹：腭垂居中，但两侧软腭抬举受限甚至不能', '咽反射：压舌板轻触两侧咽后壁，患侧减弱或消失', '眼心反射：压双眼球 20～30 秒，脉搏减慢 10～12 次/分（Ⅴ₁ 传入、迷走传出）'], 12.5, 420, 5);
    panel(486, 48, 454, 236, '舌下神经：伸舌', MUT);
    var tx = 588, ty = 166;
    S('path', { d: 'M' + (tx - 78) + ',' + (ty - 78) + ' L' + (tx + 78) + ',' + (ty - 78) + ' C' + (tx + 80) + ',' + (ty + 10) + ' ' + (tx + 50) + ',' + (ty + 80) + ' ' + tx + ',' + (ty + 84) + ' C' + (tx - 50) + ',' + (ty + 80) + ' ' + (tx - 80) + ',' + (ty + 10) + ' ' + (tx - 78) + ',' + (ty - 78) + ' Z', fill: SKIN, stroke: SKIN2, 'stroke-width': 1.5 }, g);
    S('path', { d: 'M' + (tx - 12) + ',' + (ty - 62) + ' Q' + tx + ',' + (ty - 54) + ' ' + (tx + 12) + ',' + (ty - 62), fill: 'none', stroke: SKIN2, 'stroke-width': 2 }, g);
    window.Atlas.solid(g, 'M' + (tx - 42) + ',' + (ty - 27) + ' c10,-11 28,-19 36,-16 c3,1 9,1 12,0 c8,-3 26,5 36,16 c-12,15 -26,21 -42,21 c-16,0 -30,-6 -42,-21 Z', '#b8605f', { ao: 7, aoo: .45, rim: 1.8, sw: 1 }); S('path', { d: 'M' + (tx - 31) + ',' + (ty - 27) + ' c10,-8 52,-8 62,0 c-10,14 -52,14 -62,0 Z', fill: '#33090c', class: 'flat' }, g);
    var tongue = plDyn(window.Atlas.solid(g, 'M0,0h1v1Z', '#cc6f73', { ao: 9, aoo: .45, rim: 2.2, sw: 1.1 }));
    var groove = S('path', { d: '', fill: 'none', stroke: '#b65a5a', 'stroke-width': 1.4 }, g);
    lbl(g, tx - 94, ty + 4, '右', MUT, 'middle', 12); lbl(g, tx + 94, ty + 4, '左', MUT, 'middle', 12);
    lbl(g, tx, ty + 106, '右侧舌下神经核下病变：伸舌偏右', LES, 'middle', 12);
    var tn = G(g);
    bul(tn, 700, 104, ['核或核下病变：伸舌偏向患侧，可有舌肌萎缩、肌束颤动', '单侧核上病变：伸舌偏向病灶对侧', '还要查舌的侧方运动：用舌尖隔着面颊顶检查者手指'], 12.5, 226, 5);
    panel(486, 296, 454, 236, '副神经', MUT);
    var ac = G(g);
    bul(ac, 502, 346, ['让患者对抗阻力向两侧转颈、耸肩，比较胸锁乳突肌和斜方肌上部的肌力', '受损时：向对侧转颈和同侧耸肩无力或不能', '同侧胸锁乳突肌、斜方肌萎缩，垂肩、斜颈'], 12.5, 250, 6);
    var fig = G(g), hx = 850, hy = 360;
    S('path', { d: 'M' + (hx - 90) + ',414 L' + (hx + 90) + ',414', stroke: MUT, 'stroke-dasharray': '4 4' }, fig);
    S('path', { d: 'M' + (hx - 80) + ',500 L' + (hx - 78) + ',452 Q' + (hx - 74) + ',436 ' + (hx - 58) + ',432 L' + (hx - 12) + ',400 L' + (hx + 12) + ',400 L' + (hx + 56) + ',414 Q' + (hx + 74) + ',418 ' + (hx + 78) + ',432 L' + (hx + 80) + ',500 Z', fill: 'none' }, fig); window.Atlas.headBack(fig, hx, hy - 6, 27); (function () { var A = window.Atlas, M = A.solid(S('g', { class: 'flat' }, fig), fig.querySelectorAll('path')[1].getAttribute('d'), '#7d9abc', { ao: 13, aoo: .45, rim: 2.4, sw: 1.2 }); A.line(M.inner, 'M' + hx + ',412 V500 M' + (hx - 66) + ',446 C' + (hx - 40) + ',452 ' + (hx - 20) + ',470 ' + (hx - 6) + ',500 M' + (hx + 66) + ',430 C' + (hx + 40) + ',440 ' + (hx + 20) + ',464 ' + (hx + 6) + ',500', A.mx('#7d9abc', 58, A.DK), 1.6, .5); A.line(M.inner, 'M' + (hx - 14) + ',404 Q' + hx + ',412 ' + (hx + 14) + ',404', '#dfe8f2', 3, .7); })();
    lbl(fig, hx, 522, '右侧副神经损害：右肩下垂', LES, 'middle', 12);
    seq.tick = function (t) {
      var ph = (t % 3200) / 3200, up = ph < .6 ? Math.sin(ph / .6 * Math.PI) : 0;
      var aL = my - 34 + 4 * up, aR = my - 34 - 30 * up, ux = mx + 16 * up, tipX = ux + 10 * up, tipY = (aL + aR) / 2 + 40 - 6 * up;
      pal.setAttribute('d', 'M' + (mx - RX) + ',' + (my - RY) + ' L' + (mx + RX) + ',' + (my - RY) + ' L' + (mx + RX) + ',' + (my + 60) + ' L' + (mx + 112) + ',' + (my + 60) + ' C' + (mx + 108) + ',' + (aR + 10) + ' ' + (ux + 50) + ',' + aR + ' ' + (ux + 12) + ',' + aR + ' Q' + (ux + 12) + ',' + tipY + ' ' + tipX + ',' + tipY + ' Q' + (ux - 12) + ',' + tipY + ' ' + (ux - 12) + ',' + aL + ' C' + (ux - 50) + ',' + aL + ' ' + (mx - 108) + ',' + (aL + 10) + ' ' + (mx - 112) + ',' + (my + 60) + ' L' + (mx - RX) + ',' + (my + 60) + ' Z');
      var out = ph > .2 && ph < .8 ? Math.sin((ph - .2) / .6 * Math.PI) : 0;
      var bx = tx, by = ty - 26, tX = tx - 22 * out, tY = by + 6 + 50 * out;
      tongue.setAttribute('d', 'M' + (bx - 22) + ',' + by + ' C' + (bx - 24) + ',' + (by + 30 * out) + ' ' + (tX - 16) + ',' + tY + ' ' + tX + ',' + tY + ' C' + (tX + 18) + ',' + tY + ' ' + (bx + 24) + ',' + (by + 30 * out) + ' ' + (bx + 22) + ',' + by + ' Z');
      groove.setAttribute('d', out > .05 ? 'M' + bx + ',' + (by + 2) + ' Q' + ((bx + tX) / 2) + ',' + ((by + tY) / 2 + 4) + ' ' + (tX + 1) + ',' + (tY - 8) : '');
      seqIn([say, nt, tn, ac, fig], t, 600, 500);
    };
  }

  /* ---------- 感觉检查 ---------- */
  function rSens() {
    var g = L.root;
    title('感觉检查：主观性强，耐心、对比、忌暗示（教材 p107）');
    var c0 = G(g);
    S('rect', { x: 20, y: 48, width: 920, height: 60, rx: 12, class: 'pc' }, c0);
    blk(c0, 36, 74, '原则：环境安静、患者配合；从感觉缺失部位查向正常部位，从肢体远端查向近端；左右、远近对比；必要时重复，切忌暗示性提问', 13.5, 890, INK, 600);
    var cols = [
      ['浅感觉', BLUE, ['痛觉：大头针尖端和钝端交替轻刺', '触觉：闭目，用棉花捻成的细条轻触', '温度觉：冷水 0～10 ℃、热水 40～50 ℃ 的试管接触皮肤；痛、触觉无改变时一般可不查温度觉']],
      ['深感觉', ORG, ['运动觉：闭目，夹住手指或足趾末节两侧，上下移动约 5°，辨别向上向下', '位置觉：把肢体摆成某种姿势，让患者描述或用对侧模仿', '振动觉：振动的音叉柄放在骨隆起处（手指、桡尺骨茎突、鹰嘴、内外踝、胫骨、髂前上棘等），两侧对比']],
      ['复合感觉', PUR, ['定位觉：轻触后让患者指出部位', '两点辨别觉：钝双脚规同时、等力刺激，逐渐缩小间距', '图形觉：在皮肤上画三角形、圆形或数字', '实体觉：单手触摸钥匙、纽扣、硬币等，说出名称']]
    ];
    var els = [c0];
    cols.forEach(function (c, i) { var gg = G(g), x = 20 + i * 310; S('rect', { x: x, y: 120, width: 300, height: 272, rx: 12, class: 'pc' }, gg); S('rect', { x: x, y: 120, width: 300, height: 6, rx: 3, fill: c[1] }, gg); lbl(gg, x + 16, 152, c[0], c[1], 'start', 16); bul(gg, x + 16, 180, c[2], 12.5, 270, 6); els.push(gg); });
    var tp = G(g);
    S('rect', { x: 20, y: 404, width: 920, height: 128, rx: 12, class: 'pc' }, tp);
    lbl(tp, 36, 432, '两点辨别觉的正常值', INK, 'start', 14.5);
    var bars = [['指尖', .03, '2～4 mm', OK], ['手背', .25, '2～3 cm', ORG], ['躯干', .65, '6～7 cm', LES]];
    bars.forEach(function (b, i) { var x = 60 + i * 300, y = 470; lbl(tp, x, y, b[0], INK, 'start', 13.5); var w = 210; S('rect', { x: x + 50, y: y - 12, width: w, height: 14, rx: 7, fill: 'var(--pan2)', stroke: 'var(--line)' }, tp); S('circle', { cx: x + 50 + 10, cy: y - 5, r: 6, fill: b[3] }, tp); S('circle', { cx: x + 50 + 10 + Math.max(10, w * b[1]), cy: y - 5, r: 6, fill: b[3] }, tp); lbl(tp, x + 50, y + 26, b[2], b[3], 'start', 13); });
    els.push(tp);
    seq.tick = function (t) { seqIn(els, t, 100, 600); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(p) { return '<p>教材：《神经病学》第 9 版 第四章 · 神经系统检查，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    vision: '<h2>嗅神经与视神经</h2><p class="en">两者都属于中枢神经</p><h3>嗅觉</h3>' + ul(['先问有无嗅幻觉等主观嗅觉障碍', '闭目，先后堵塞两侧鼻孔，用香皂、牙膏等非挥发性、非刺激性气味的物质测试', '<b>醋酸、乙醇、甲醛溶液等刺激性物质可刺激三叉神经末梢，不宜使用</b>；鼻腔有炎症或阻塞时不宜检查']) + '<h3>视力、视野、眼底</h3>' + ul(['远视力：被检者距国际标准视力表 5 m，两眼分别检查；正常远视力 1.0；1 m 处仍不能识别最大视标时，逐渐移近查指数、手动，暗室中查光感', '视野：对向法粗测（相距约 1 m，从颞上、颞下、鼻上、鼻下由周围向中央移动）；视野计精测，3 mm 白色视标、半径 330 mm', '<b>正常周边视野：鼻侧约 60°、颞侧约 90°、上方约 55°、下方约 70°，外下方最大</b>；中心视野为 30° 以内，有椭圆形生理盲点，中心在固视点外侧', '眼底：患者背光而坐；查右眼时医生站右侧、右手持检眼镜、用右眼观察；一般无须散瞳；正常视乳头圆形或椭圆形、边缘清楚、淡红，生理凹陷清晰，动静脉比例 2∶3']) + ref(99),
    eom: '<h2>动眼、滑车、展神经</h2><p class="en">三对脑神经共同支配眼球运动，可同时检查</p>' + ul(['外观：睑裂是否对称、有无上睑下垂；眼球前突或内陷、斜视、同向偏斜、眼震', '眼球运动：头部不动，示指置于眼前 30 cm 处，向左、右、上、下、右上、右下、左上、左下 8 个方向移动；观察受限方向和程度、复视和眼震', '<b>瞳孔：正常规则圆形、双侧等大、居中，直径 3～4 mm；小于 2 mm 为缩小，大于 5 mm 为扩大</b>；儿童稍大、老人稍小', '对光反射：注视远处，电筒从侧方分别照射；一侧视神经损害：光照患侧双侧瞳孔均无反应，光照健侧双侧都缩小；一侧动眼神经损害：无论照哪侧，患侧瞳孔都无反应', '调节和辐辏反射：先注视远方，再突然注视面前 20 cm 处近物，出现瞳孔缩小（调节）和两眼会聚（辐辏）']) + ref(100),
    trig: '<h2>三叉神经</h2><p class="en">混合神经：面部感觉 + 咀嚼肌运动</p>' + ul(['面部感觉：圆头针测痛觉、棉签细毛测触觉、冷热水试管测温度觉，音叉测振动觉，两侧及内外对比', '咀嚼肌：观察颞肌、咬肌有无萎缩；张闭口时触诊；按压双侧颞肌或咬肌让患者咀嚼，比较两侧', '<b>翼状肌：张口时下颌偏斜提示该侧翼状肌瘫痪，健侧翼状肌收缩把下颌推向患侧</b>（右侧三叉神经损害 → 张口下颌偏右）', '角膜反射：细棉絮轻触角膜外缘（勿触睫毛、巩膜和瞳孔前面），双眼瞬目；三叉神经眼支传入，中枢在脑桥，面神经传出', '下颌反射：微张口，拇指置于下颌中央后轻叩，下颌快速上提；传入传出均为三叉神经，中枢在脑桥；正常不明显，双侧皮质脑干束病变时亢进']) + ref(100),
    facial: '<h2>面神经</h2><p class="en">混合神经：面部表情肌 + 舌前 2/3 味觉</p>' + ul(['先看额纹、眼裂、鼻唇沟、口角是否对称，有无肌痉挛', '五个周围分支：<b>颞支</b>皱眉、蹙额；<b>颧支</b>用力闭目；<b>颊支</b>笑、露齿、鼓腮；<b>下颌缘支</b>噘嘴、吹哨；<b>颈支</b>口角伸向外下、冷笑', '<b>味觉（舌前 2/3）</b>：伸舌，用棉签蘸糖、盐、醋或奎宁溶液涂一侧舌前 2/3，患者不讲话、不缩舌、不吞咽，用手指指出甜、咸、酸、苦；测试前禁食禁烟数小时，屏气，先试可疑侧，每次温水漱口', '还要查外耳道和耳后皮肤感觉、有无疱疹，问有无听觉过敏', '眼轮匝肌反射：周围性面瘫时减弱，中枢性面瘫、面肌痉挛时增强', '掌颏反射：提示皮质脑干束受损；正常老年人也可双侧阳性', '泪液：膝状神经节或其附近病变同侧泪液减少，膝状神经节远端病变泪液增多']) + ref(101),
    ear: '<h2>前庭蜗神经</h2>' + '<div class="tw"><table><tr><th></th><th>Rinne 试验</th><th>Weber 试验</th></tr><tr><td>方法</td><td>128 Hz 音叉先放乳突（骨导），听不到后移至耳旁（气导）</td><td>音叉放额顶正中，比较两侧骨导</td></tr><tr><td>正常</td><td>气导 > 骨导（Rinne 阳性）</td><td>两侧相同</td></tr><tr><td>传导性聋</td><td>骨导 > 气导（Rinne 阴性）</td><td>偏向患侧（Weber 阳性）</td></tr><tr><td>感音性聋</td><td>气导 > 骨导，但两者时间都缩短</td><td>偏向健侧（Weber 阴性）</td></tr></table></div>' + ul(['蜗神经还可用耳语、手表测听距，电测听更准确', '<b>冷热水试验</b>：仰卧，头抬起 30°；灌热水眼震快相向同侧，灌冷水快相向对侧；前庭神经受损时反应减弱或消失', '<b>转椅试验</b>：闭目坐转椅，头前屈 80°，向一侧快速旋转后突然停止，睁眼注视远处；正常出现快相与旋转方向相反的眼震，持续约 30 秒，<15 秒提示前庭功能障碍']) + ref(101),
    lower: '<h2>舌咽、迷走、副神经与舌下神经</h2>' + ul(['运动：注意声音嘶哑、鼻音、失音；发“啊”音看双侧软腭抬举和腭垂；<b>一侧麻痹：患侧腭弓低垂、软腭上提差，腭垂偏向健侧</b>；双侧麻痹：腭垂居中，但双侧软腭抬举受限甚至不能；问有无饮水呛咳', '感觉：棉签或压舌板轻触两侧软腭及咽后壁；舌咽神经支配舌后 1/3 味觉', '咽反射：压舌板轻触两侧咽后壁，正常咽肌收缩、舌后缩；舌咽、迷走神经损害时患侧减弱或消失', '眼心反射：示指、中指对双侧眼球逐渐加压 20～30 秒，正常脉搏减少 10～12 次/分；三叉神经眼支传入、迷走神经心支传出；迷走功能亢进时减少超过 12 次/分，迷走麻痹时减退或消失', '颈动脉窦反射：压一侧颈总动脉分叉处使心率减慢；舌咽神经传入、迷走神经传出；颈动脉窦过敏者可致心率过缓、血压下降、晕厥，须谨慎', '<b>副神经</b>：对抗阻力向两侧转颈、耸肩；受损时向对侧转颈和同侧耸肩无力，同侧胸锁乳突肌和斜方肌萎缩、垂肩、斜颈', '<b>舌下神经</b>：观察舌的位置、形态，伸舌偏斜、舌肌萎缩和肌束颤动；常与舌咽、迷走神经一起引起真性延髓麻痹；核或核下病变伸舌偏向患侧，单侧核上病变偏向病灶对侧']) + ref(101),
    sens: '<h2>感觉系统检查</h2><p class="en">主观性强，宜在安静环境、患者情绪稳定时进行</p>' + ul(['<b>从感觉缺失部位查向正常部位，从肢体远端查向近端</b>，左右、远近对比，必要时重复，切忌暗示性提问']) + '<h3>浅感觉</h3>' + ul(['痛觉：大头针尖端和钝端交替轻刺', '触觉：闭目，棉花捻成细条轻触，或让患者随触碰数“1、2、3”', '温度觉：冷水（0～10 ℃）和热水（40～50 ℃）玻璃试管接触皮肤；痛、触觉无改变时一般可不查温度觉']) + '<h3>深感觉</h3>' + ul(['运动觉：闭目，拇指和示指夹住手指或足趾末节两侧，上下移动 5° 左右', '位置觉：将肢体摆成某姿势，请患者描述或用对侧肢体模仿', '振动觉：振动的音叉柄置于骨隆起处，问有无振动感和持续时间，两侧对比']) + '<h3>复合感觉</h3>' + ul(['定位觉：轻触后指出部位', '两点辨别觉：钝双脚规同时、等力刺激，缩小间距直至感觉为一点；<b>正常值指尖 2～4 mm，手背 2～3 cm，躯干 6～7 cm</b>', '图形觉：皮肤上画三角形、圆形或数字', '实体觉：单手触摸钥匙、纽扣、钢笔、硬币等，说出形状和名称，两手对比']) + ref(107)
  };
  var TABLE = '<h2>脑神经检查速查</h2><div class="tw"><table><tr><th>神经</th><th>检查</th><th>异常的读法</th></tr>' +
    '<tr><td>Ⅰ 嗅神经</td><td>堵一侧鼻孔，用香皂、牙膏</td><td>不用醋酸、乙醇、甲醛（刺激三叉神经）</td></tr>' +
    '<tr><td>Ⅱ 视神经</td><td>视力、视野、眼底</td><td>正常视野鼻侧 60°、颞侧 90°、上 55°、下 70°</td></tr>' +
    '<tr><td>Ⅲ Ⅳ Ⅵ</td><td>8 个方向眼球运动、瞳孔、对光与调节反射</td><td>瞳孔 <2 mm 缩小，>5 mm 扩大</td></tr>' +
    '<tr><td>Ⅴ 三叉神经</td><td>面部感觉、咀嚼肌、角膜反射、下颌反射</td><td>张口下颌偏向患侧</td></tr>' +
    '<tr><td>Ⅶ 面神经</td><td>皱额、闭目、露齿、鼓腮、吹哨，舌前 2/3 味觉</td><td>周围性面瘫：额纹也消失</td></tr>' +
    '<tr><td>Ⅷ 前庭蜗神经</td><td>Rinne、Weber、冷热水、转椅</td><td>传导性：Rinne 阴性、Weber 偏患侧</td></tr>' +
    '<tr><td>Ⅸ Ⅹ</td><td>发“啊”、咽反射、舌后 1/3 味觉</td><td>一侧麻痹：腭垂偏向健侧</td></tr>' +
    '<tr><td>Ⅺ 副神经</td><td>对抗阻力转颈、耸肩</td><td>向对侧转颈、同侧耸肩无力</td></tr>' +
    '<tr><td>Ⅻ 舌下神经</td><td>伸舌、舌肌萎缩、肌束颤动</td><td>核或核下病变偏向患侧，核上病变偏向对侧</td></tr></table></div>';
  var QUIZ = [
    { q: '检查嗅觉时不宜使用的是', o: ['香皂', '牙膏', '醋酸', '花香物质', '咖啡'], a: 2, why: '醋酸、乙醇、甲醛等刺激性物质可刺激三叉神经末梢，不宜用于嗅觉检查。', id: 'vision' },
    { q: '正常周边视野范围最大的方向是', o: ['鼻侧', '上方', '颞侧', '下方', '内上方'], a: 2, why: '颞侧约 90°、鼻侧约 60°、上方约 55°、下方约 70°，外下方视野最大。', id: 'vision' },
    { q: '瞳孔缩小的标准是直径小于', o: ['1 mm', '2 mm', '3 mm', '4 mm', '5 mm'], a: 1, why: '正常 3～4 mm，<2 mm 为缩小，>5 mm 为扩大。', id: 'eom' },
    { q: '注视近物时出现瞳孔缩小和两眼会聚，称为', o: ['对光反射', '调节和辐辏反射', '角膜反射', '睫脊反射', '眼心反射'], a: 1, why: '注视面前 20 cm 处近物：瞳孔缩小（调节）和两眼会聚（辐辏）。', id: 'eom' },
    { q: '右侧三叉神经运动支损害时，张口下颌', o: ['偏向右侧', '偏向左侧', '居中', '不能张口', '向前突出'], a: 0, why: '健侧（左）翼状肌收缩把下颌推向患侧（右）。', id: 'trig' },
    { q: '下颌反射的传入和传出神经是', o: ['传入三叉、传出面神经', '传入面神经、传出三叉', '传入传出都是三叉神经', '传入舌咽、传出迷走', '传入传出都是面神经'], a: 2, why: '下颌反射传入和传出均经三叉神经，中枢在脑桥。', id: 'trig' },
    { q: '让患者用力闭目，主要检查面神经的', o: ['颞支', '颧支', '颊支', '下颌缘支', '颈支'], a: 1, why: '颧支：用力闭目，使眼睑不被检查者扒开。', id: 'facial' },
    { q: '舌前 2/3 味觉由哪支神经支配', o: ['三叉神经', '面神经', '舌咽神经', '迷走神经', '舌下神经'], a: 1, why: '面神经支配舌前 2/3 味觉，舌咽神经支配舌后 1/3。', id: 'facial' },
    { q: '传导性耳聋时', o: ['Rinne 试验阳性，Weber 偏健侧', 'Rinne 试验阴性，Weber 偏患侧', 'Rinne 试验阳性，Weber 居中', 'Rinne 试验阴性，Weber 偏健侧', '两项都正常'], a: 1, why: '传导性聋：骨导 > 气导（Rinne 阴性），Weber 偏向患侧（阳性）。', id: 'ear' },
    { q: '冷热水试验中，向一侧外耳道灌冷水时眼震快相', o: ['向同侧', '向对侧', '向上', '向下', '不出现'], a: 1, why: '灌热水快相向同侧，灌冷水快相向对侧。', id: 'ear' },
    { q: '右侧舌咽、迷走神经麻痹时，腭垂', o: ['偏向右侧', '偏向左侧', '居中但不能上抬', '下垂不动', '无变化'], a: 1, why: '一侧麻痹时患侧软腭上提差，腭垂偏向健侧。', id: 'lower' },
    { q: '左侧舌下神经核下病变时，伸舌', o: ['偏向左侧', '偏向右侧', '居中', '不能伸出', '向上卷'], a: 0, why: '核或核下病变：伸舌偏向患侧；单侧核上病变偏向病灶对侧。', id: 'lower' },
    { q: '感觉检查的顺序应当是', o: ['从正常部位查向缺失部位', '从感觉缺失部位查向正常部位', '先查躯干再查肢体', '先查近端再查远端', '只查一侧'], a: 1, why: '自感觉缺失部位查向正常部位，自肢体远端查向近端，左右对比。', id: 'sens' },
    { q: '指尖两点辨别觉的正常值是', o: ['2～4 mm', '2～3 cm', '6～7 cm', '1 cm', '5 cm'], a: 0, why: '指尖 2～4 mm，手背 2～3 cm，躯干 6～7 cm。', id: 'sens' }
  ];

  Sh.mount({
    title: '神经系统检查：脑神经与感觉图解',
    sub: '第四章：嗅觉、视力视野眼底、眼球运动与瞳孔、三叉神经与张口偏斜、面神经五支与味觉、Rinne 与 Weber 及冷热水试验、后组脑神经，以及浅感觉、深感觉、复合感觉的检查方法',
    items: ITEMS, defaultId: 'vision', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '脑神经速查'
  });
})();
