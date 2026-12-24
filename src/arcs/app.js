(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var AUTO = Sh.mode === 'shot' || Sh.tour;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)', MOT = 'var(--mot)';
  var AFF = 'var(--stt)', EFF = 'var(--mot)';
  var ITEMS = [
    { id: 'concept', name: '反射弧：中断则消失，失去抑制则亢进', short: '反射弧', group: '原理', cap: '反射弧任何一处中断 → 反射减弱或消失；高级中枢病变 → 深反射亢进、浅反射减弱、出现病理反射', tourMs: 12000 },
    { id: 'pupil', name: '瞳孔对光反射：视神经传入，动眼神经传出', short: '瞳孔对光反射', group: '脑神经反射', cap: '视神经受损：照患眼双眼都不缩，照健眼双眼都缩；动眼神经受损：患眼直接、间接都消失', tourMs: 12000 },
    { id: 'cornea', name: '角膜反射：三叉神经眼支传入，面神经传出', short: '角膜反射', group: '脑神经反射', cap: '左 Ⅴ₁ 受损：碰左角膜双眼都不闭；左 Ⅶ 受损：碰哪侧都只有右眼闭', tourMs: 12000 },
    { id: 'jaw', name: '下颌反射与咽反射：真性还是假性延髓麻痹', short: '下颌与咽反射', group: '脑神经反射', cap: '真性：咽反射消失、下颌反射正常；假性：咽反射存在、下颌反射亢进、强哭强笑、双侧锥体束征', tourMs: 10000 },
    { id: 'deep', name: '深反射的节段与神经', short: '深反射节段', group: '脊髓反射', cap: '肱二头肌 C5–6，肱三头肌 C6–8，桡反射 C5–8，膝反射 L2–4，跟腱反射 S1–2；Hoffmann C7–T1', tourMs: 11000 },
    { id: 'sup', name: '浅反射的节段：上、下运动神经元损害都会减弱', short: '浅反射节段', group: '脊髓反射', cap: '腹壁反射 T7–8、T9–10、T11–12，提睾反射 L1–2，跖反射 S1–2，肛门反射 S4–5', tourMs: 10000 },
    { id: 'path', name: '病理反射：Babinski 征及等位征', short: '病理反射', group: '脊髓反射', cap: 'Chaddock 划外踝下方，Oppenheim 推胫骨前缘，Gordon 挤腓肠肌，Schaeffer 挤跟腱；阳性都是踇趾背屈', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { concept: rConcept, pupil: rPupil, cornea: rCornea, jaw: rJaw, deep: rDeep, sup: rSup, path: rPath };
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
  function line(g, d, c, w, dash) { return S('path', { d: d, fill: 'none', stroke: c, 'stroke-width': w || 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': dash || null }, g); }
  // SVG 按钮
  function btn(g, x, y, w, s, on, fn) {
    var b = S('g', { class: 'opt live', style: 'cursor:pointer' }, g);
    var r = S('rect', { x: x, y: y, width: w, height: 30, rx: 15, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.4 }, b);
    var t = lbl(b, x + w / 2, y + 20, s, INK, 'middle', 13);
    b.addEventListener('click', function () { seq.manual = true; fn(); });
    return { set: function (v) { r.setAttribute('fill', v ? on : 'var(--pan)'); r.setAttribute('stroke', v ? on : 'var(--line)'); t.style.fill = v ? '#fff' : INK; } };
  }

  /* ---------- 原理：膝反射 ---------- */
  /* ---------- 膝反射：脊髓横断面与脊神经节、坐位的腿、股四头肌和肌梭、叩诊锤 ---------- */
  function plCord(g, x, y, s) {   // 后方在上；右侧带前后根和脊神经节
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat', transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), WM = 'var(--wm)', NV = 'var(--nerve)';
    A.tube(G, 'M20,-24 C44,-40 62,-42 78,-38 C98,-30 112,-14 124,2', 6.4, mx(NV, 78, WM)); A.tube(G, 'M20,24 C46,34 74,30 96,20 C108,14 116,8 124,2', 6.4, mx(NV, 78, WM)); A.tube(G, 'M122,1 C130,8 136,18 140,30', 9.4, mx(NV, 78, WM)); A.solid(G, 'M60,-46 C74,-54 92,-46 96,-34 C98,-26 88,-22 78,-26 C66,-30 54,-38 60,-46 Z', mx(NV, 66, 'var(--cortex)'), { ao: 7, rim: 1.6, sw: 1 });
    A.shade(G, A.ell(2, 3, 48, 36), .4, 4); var c = A.solid(G, 'M0,-33 C4,-30 10,-34 22,-33 C40,-30 48,-14 47,2 C46,20 32,34 12,35 C6,35 2,32 0,26 C-2,32 -6,35 -12,35 C-32,34 -46,20 -47,2 C-48,-14 -40,-30 -22,-33 C-10,-34 -4,-30 0,-33 Z', WM, { ao: 13, rim: 2.2, sw: 1.2 });
    var H = 'M0,-6 C6,-7 11,-12 14,-20 C16,-28 23,-30 25,-26 C27,-20 21,-12 18,-5 C17,0 23,4 27,10 C30,18 24,25 16,23 C9,21 7,13 5,6 C3,3 1,2 0,2 Z', M = Med2(H); [H, M].forEach(function (d) { A.solid(c.inner, d, 'var(--gm)', { ao: 6, rim: 1.2, sw: .8, edge: mx('var(--gm)', 50, DK) }); }); S('ellipse', { cx: 0, cy: -2, rx: 1.9, ry: 1.6, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': .7 }, c.inner); A.line(c.inner, 'M0,-33 V-10', DK, .9, .4);
    function Med2(d) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (q, a, b) { return (-a) + ',' + b; }); }
    return G;
  }
  function plKnee(d) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, d), MU = 'var(--musc)';
    A.solid(G, 'M40,440 H322 V452 H40 Z', '#8a7560', { ao: 5, rim: 1.6, sw: 1 }); var L = A.seatedLeg(G, { x: 92, y: 398 }, { x: 372, y: 398 }, 110, 62);
    var q = A.solid(G, 'M158,353 C200,340 284,342 338,366 C348,374 342,383 330,382 C282,370 204,372 160,381 C146,374 146,361 158,353 Z', mx(MU, 92, DK), { ao: 10, rim: 2, sw: 1.2 }); A.line(q.inner, [0, 1, 2, 3, 4].map(function (i) { return 'M150,' + (357 + i * 5.4) + ' C200,' + (345 + i * 7) + ' 280,' + (347 + i * 6.6) + ' 344,' + (368 + i * 2.6); }).join(' '), '#4a1612', 1, .5);
    A.line(G, 'M336,374 C350,374 360,376 368,382 C378,390 382,402 382,416', mx('var(--bone)', 60, DK), 7.4); A.line(G, 'M336,374 C350,374 360,376 368,382 C378,390 382,402 382,416', 'var(--bone)', 5); A.solid(G, A.ell(369, 383, 8, 10), 'var(--bone)', { ao: 5, rim: 1.4, sw: 1 });
    A.solid(G, 'M270,361 C278,354 296,354 304,362 C297,368 278,368 270,361 Z', '#ffe08a', { ao: 4, rim: 1.2, sw: 1.1 }); A.line(G, 'M276,361 C284,358 292,364 299,361', '#9a6b10', 1, .8);
    return L.shank;
  }
  function plHammer(d) { var A = window.Atlas, W = S('g', { class: 'flat' }, d); A.line(W, 'M408,390 L486,330', '#4a535c', 6); A.line(W, 'M409,389 L485,330', '#aeb8c2', 3.4); A.solid(W, 'M400,372 L418,396 L404,407 L386,383 Z', '#c4564b', { ao: 6, rim: 1.6, sw: 1.2 }); A.solid(W, 'M470,336 L484,325 C490,322 497,330 492,335 L478,346 Z', '#59646e', { ao: 4, rim: 1.2, sw: 1 }); return W; }
  function rConcept() {
    var g = L.root;
    title('反射弧：感受器 → 传入 → 中枢 → 传出 → 效应器（教材 p57）');
    panel(20, 48, 520, 484, '', MUT);
    var d = S('g', null, g);
    lbl(d, 524, 76, '以膝反射为例：L2–4，股神经', MUT, 'end', 13);
    plCord(d, 160, 150, 1.06); lbl(d, 104, 156, '脊髓 L2–4', MUT, 'end', 12, 600);
    var umn = line(d, 'M160,64 L160,112', OK, 4); lbl(d, 172, 80, '锥体束：抑制', OK, 'start', 12);
    var leg = plKnee(d); lbl(d, 200, 332, '股四头肌（效应器）', MUT, 'middle', 12, 600); lbl(d, 287, 392, '肌梭（感受器）', null, 'middle', 11.5, 700).setAttribute('class', 'halo');
    var aff = line(d, 'M292,356 C330,316 340,238 306,180 C294,160 276,146 262,130 C250,116 236,108 222,108 C206,110 194,118 184,126', AFF, 3.4); lbl(d, 338, 236, '传入：感觉神经元', AFF, 'start', 12.5);
    var eff = line(d, 'M180,168 C208,186 244,182 272,170 C300,176 312,246 296,302 C290,324 270,340 246,354', EFF, 3.4, '7 4'); lbl(d, 282, 262, '传出：前角细胞 → 运动纤维', EFF, 'end', 12.5);
    var ham = plHammer(d);
    var cut = S('g', { opacity: 0 }, d); S('path', { d: 'M308,222 l24,24 m0,-24 l-24,24', stroke: LES, 'stroke-width': 4 }, cut);
    var ucut = S('g', { opacity: 0 }, d); S('path', { d: 'M148,80 l24,20 M172,80 l-24,20', stroke: LES, 'stroke-width': 4 }, ucut);
    var st = lbl(g, 180, 498, '', INK, 'middle', 15);
    panel(556, 48, 384, 484, '规律', MUT);
    var c1 = G(g); card(c1, 570, 82, 356, 128, { stroke: BLUE }); lbl(c1, 584, 106, '反射弧中断 → 减弱或消失', BLUE, 'start', 14); blk(c1, 584, 132, '周围神经、后根、后根节、前角、前根、后索病变；肌肉或接头病（重症肌无力、周期性瘫痪）也可影响；深反射减弱是下运动神经元瘫的重要体征', 12.5, 330);
    var c2 = G(g); card(c2, 570, 222, 356, 128, { stroke: LES }); lbl(c2, 584, 246, '锥体束损害 → 深反射亢进', LES, 'start', 14); blk(c2, 584, 272, '反射弧完整、失去下行抑制：腱反射增强或扩散，浅反射减弱，出现病理反射；深反射亢进是上运动神经元损害的重要体征', 12.5, 330);
    var c3 = G(g); card(c3, 570, 362, 356, 156); lbl(c3, 584, 386, '不能直接判为病变的情况', ORG, 'start', 14); blk(c3, 584, 412, '断联休克期（脊髓休克）深反射可消失；镇静药、深睡、麻醉、昏迷可减弱；甲亢、破伤风等腱反射增强但无反射区扩大；两侧对比、单侧改变更有意义', 12.5, 330);
    var states = [['正常：叩击后伸膝', 1, 0, 0], ['反射弧中断：不伸膝（反射消失）', 0, 1, 0], ['锥体束受损：伸膝幅度大（亢进）', 2, 0, 1]];
    seq.tick = function (t) {
      var k = Math.floor(t / 2600) % 3, ph = (t % 2600) / 2600, s = states[k];
      st.textContent = s[0]; st.style.fill = k === 1 ? BLUE : k === 2 ? LES : OK;
      cut.setAttribute('opacity', s[2]); ucut.setAttribute('opacity', s[3]); umn.setAttribute('stroke', s[3] ? 'var(--line)' : OK);
      var hit = ph > .25 && ph < .35; ham.setAttribute('transform', hit ? 'rotate(0 488 328)' : 'rotate(-18 488 328)');
      var kick = ph > .35 && ph < .8 ? Math.sin((ph - .35) / .45 * Math.PI) * (s[1] === 2 ? 40 : s[1] === 1 ? 18 : 0) : 0;
      leg.setAttribute('transform', 'rotate(' + (-kick).toFixed(1) + ' 372 398)');
      aff.setAttribute('stroke-dashoffset', -(t / 20) % 22); aff.setAttribute('stroke-dasharray', '10 6');
      seqIn([c1, c2, c3], t, 600, 700);
    };
  }

  /* ---------- 通用：两侧反射模拟 ---------- */
  function sim(o) {
    var g = L.root;
    title(o.title);
    panel(20, 48, 540, 484, '', MUT);
    var d = S('g', null, g);
    o.draw(d);
    var lesions = o.lesions, lz = 0, side = 'L';
    var bl = [], bs = [];
    lbl(g, 36, 456, '病变：', MUT, 'start', 13);
    lesions.forEach(function (l, i) { bl.push(btn(g, 84 + i * 118, 438, 110, l[0], LES, function () { lz = i; upd(); })); });
    lbl(g, 36, 504, '刺激：', MUT, 'start', 13);
    [['右侧', 'R'], ['左侧', 'L']].forEach(function (s, i) { bs.push(btn(g, 84 + i * 118, 486, 110, o.stim + s[0], ORG, function () { side = s[1]; upd(); })); });
    panel(576, 48, 364, 484, '', MUT);
    var tb = S('g', null, g);
    lbl(tb, 590, 76, o.tblTitle, INK, 'start', 14);
    lbl(tb, 744, 104, o.stim + '右侧', ORG, 'middle', 12.5); lbl(tb, 864, 104, o.stim + '左侧', ORG, 'middle', 12.5);
    var cells = [];
    lesions.forEach(function (l, i) {
      var y = 116 + i * 58; S('rect', { x: 590, y: y, width: 336, height: 50, rx: 8, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, tb);
      lbl(tb, 600, y + 30, l[0], i ? LES : OK, 'start', 13);
      cells.push(['R', 'L'].map(function (sd, j) { var cx = 744 + j * 120; var bx = S('rect', { x: cx - 56, y: y + 6, width: 112, height: 38, rx: 7, fill: 'none', stroke: 'transparent', 'stroke-width': 2 }, tb); lbl(tb, cx, y + 31, o.txt(o.res(i, sd)), INK, 'middle', 12.5, 600); return bx; }));
    });
    var rule = G(g); bul(rule, 590, 312, o.rules, 12.5, 336, 6);
    function upd() {
      bl.forEach(function (b, i) { b.set(i === lz); }); bs[0].set(side === 'R'); bs[1].set(side === 'L');
      cells.forEach(function (row, i) { row.forEach(function (c, j) { var on = i === lz && (j === 0 ? 'R' : 'L') === side; c.setAttribute('stroke', on ? ORG : 'transparent'); }); });
      o.show(lz, side, o.res(lz, side));
    }
    seq.state = upd; upd();
    var combos = []; lesions.forEach(function (l, i) { combos.push([i, 'L'], [i, 'R']); });
    seq.k = -1;
    seq.tick = function (t) {
      if (!seq.manual) { var k = Math.floor(t / 1500) % combos.length; if (k !== seq.k) { seq.k = k; lz = combos[k][0]; side = combos[k][1]; upd(); } }
      if (o.tick) o.tick(t, side);
      if (t > 600 && !rule.__on) { rule.__on = 1; Sh.fade(rule, 1, 400); }
    };
  }
  // 两只眼（面对患者：患者右眼在画面左边）
  /* ---------- 反射弧用的一对眼睛：真实眼裂、虹膜，眼睑按比例闭合；手电从两眼之间照过去 ---------- */
  function eyes(d, y) {
    var A = window.Atlas, E = {};
    [['R', 170, -1], ['L', 390, 1]].forEach(function (e) {
      var x = e[1], s = e[2], gg = S('g', { class: 'flat' }, d), p = function (a, b) { return (x + s * a) + ',' + (y + b); };
      A.solid(gg, 'M' + p(-60, 4) + ' C' + p(-52, -30) + ' ' + p(-20, -36) + ' ' + p(8, -36) + ' C' + p(40, -36) + ' ' + p(62, -22) + ' ' + p(64, 2) + ' C' + p(60, 24) + ' ' + p(34, 34) + ' ' + p(2, 34) + ' C' + p(-30, 34) + ' ' + p(-54, 26) + ' ' + p(-60, 4) + ' Z', 'var(--skin)', { ao: 16, aoo: .34, rim: 2, sw: 1 });
      var eb = A.eyeball(gg, x, y, 43, s), lid = S('g', null, gg), f = S('path', { fill: A.mx('var(--skin)', 95, '#7a3a28') }, lid), ln = A.line(lid, 'M0,0', '#22110c', 4.6, .95); lid.style.display = 'none';
      lbl(d, x, y - 42, e[0] === 'R' ? '右眼' : '左眼', MUT, 'middle', 12.5);
      E[e[0]] = { x: x, y: y, s: s, pu: eb.pupil, lid: lid, f: f, ln: ln };
    });
    return E;
  }
  function setLid(E, k, v) {
    var e = E[k], s = e.s, r = 43, h = 21.5, x = e.x, y = e.y; e.lid.style.display = v > .01 ? '' : 'none'; if (!(v > .01)) return;
    var p = function (a, b) { return (x + s * r * a).toFixed(1) + ',' + (y + h * b).toFixed(1); }, m = function (a, b) { return a + (b - a) * v; }, low = 'C' + p(.45, m(-1.16, .98)) + ' ' + p(-.55, m(-1.05, 1.02)) + ' ' + p(-1.01, .24);
    e.f.setAttribute('d', 'M' + p(-1.01, .24) + ' C' + p(-.55, -1.3) + ' ' + p(.45, -1.42) + ' ' + p(1.02, -.08) + ' ' + low + ' Z'); e.ln.setAttribute('d', 'M' + p(1.06, -.06) + ' ' + low);
  }
  function torch(d) {
    var A = window.Atlas, W = S('g', { class: 'flat' }, d), id = 'bmG', gr = S('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: 246, y1: 86, x2: 172, y2: 100 }, W); [[0, .85], [1, .34]].forEach(function (s) { S('stop', { offset: s[0], 'stop-color': '#ffe27a', 'stop-opacity': s[1] }, gr); });
    S('ellipse', { cx: 172, cy: 100, rx: 25, ry: 17, fill: '#ffe9a0', 'fill-opacity': .42, filter: A.blur(5) }, W); S('path', { d: 'M245,78 L170,86 L170,114 L248,94 Z', fill: 'url(#' + id + ')' }, W);
    var G = S('g', { transform: 'translate(246,86) rotate(-17)' }, W); A.solid(G, 'M14,-5.4 H66 C69,-5.4 69,5.4 66,5.4 H14 Z', '#7d8993', { ao: 5, rim: 1.6, sw: 1 }); A.solid(G, 'M0,-8.4 L10,-8.4 L17,-5.6 L17,5.6 L10,8.4 L0,8.4 Z', '#9aa6b0', { ao: 5, rim: 1.4, sw: 1 }); S('ellipse', { cx: 0, cy: 0, rx: 2.4, ry: 8, fill: '#fff6d6', stroke: '#5d6870', 'stroke-width': .9 }, G); A.line(G, 'M24,-5 V5 M28,-5 V5 M32,-5 V5', '#3d464d', 1.1, .7); S('rect', { x: 42, y: -3, width: 9, height: 4, rx: 2, fill: '#c94f47' }, G); return W;
  }

  function rPupil() {
    var E, P = {}, beam;
    sim({
      title: '瞳孔对光反射：视神经（Ⅱ）传入 → 顶盖前区 → 双侧 E-W 核 → 动眼神经（Ⅲ）传出（教材 p35）',
      stim: '光照', tblTitle: '左侧单处病变时（✓ 缩小 · ✗ 不缩）',
      lesions: [['无病变'], ['左视神经'], ['左动眼神经']],
      res: function (lz, side) { var r = !(lz === 1 && side === 'L'), l = !(lz === 2) && !(lz === 1 && side === 'L'); return [r, l]; },
      txt: function (r) { return '右' + (r[0] ? '✓' : '✗') + '　左' + (r[1] ? '✓' : '✗'); },
      rules: ['传入（Ⅱ）受损：照患眼双眼都不缩，照健眼双眼都缩', '传出（Ⅲ）受损：患眼直接、间接对光反射都消失，健眼都存在', '对光反射纤维不进外侧膝状体：视辐射、枕叶病变的中枢性失明，对光反射仍存在'],
      draw: function (d) {
        E = eyes(d, 100);
        P.onR = line(d, 'M170,126 L262,206', AFF, 4); P.onL = line(d, 'M390,126 L298,206', AFF, 4);
        S('rect', { x: 256, y: 200, width: 48, height: 20, rx: 6, fill: 'var(--pan2)', stroke: 'var(--line)' }, d); lbl(d, 280, 236, '视交叉', MUT, 'middle', 11.5, 600);
        line(d, 'M270,220 L224,286', AFF, 3); line(d, 'M290,220 L336,286', AFF, 3);
        S('circle', { cx: 224, cy: 292, r: 10, fill: AFF }, d); S('circle', { cx: 336, cy: 292, r: 10, fill: AFF }, d); lbl(d, 280, 296, '顶盖前区', MUT, 'middle', 11.5, 600);
        line(d, 'M224,302 L224,350 M224,302 L330,350 M336,302 L336,350 M336,302 L230,350', 'var(--edge)', 1.6);
        S('rect', { x: 204, y: 350, width: 40, height: 20, rx: 5, fill: EFF }, d); S('rect', { x: 316, y: 350, width: 40, height: 20, rx: 5, fill: EFF }, d); lbl(d, 280, 386, 'E-W 核（动眼神经副核）', MUT, 'middle', 11.5, 600);
        P.n3R = line(d, 'M204,360 L96,360 L96,100 L124,100', EFF, 4, '8 5'); P.n3L = line(d, 'M356,360 L464,360 L464,100 L436,100', EFF, 4, '8 5');
        lbl(d, 90, 230, 'Ⅲ', EFF, 'end', 13); lbl(d, 470, 230, 'Ⅲ', EFF, 'start', 13); lbl(d, 200, 174, 'Ⅱ', AFF, 'end', 13); lbl(d, 360, 174, 'Ⅱ', AFF, 'start', 13);
        P.xII = S('g', { opacity: 0 }, d); S('path', { d: 'M332,150 l18,18 M350,150 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xII);
        P.xIII = S('g', { opacity: 0 }, d); S('path', { d: 'M455,250 l18,18 M473,250 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xIII);
        beam = torch(d);
      },
      show: function (lz, side, r) {
        P.xII.setAttribute('opacity', lz === 1 ? 1 : 0); P.xIII.setAttribute('opacity', lz === 2 ? 1 : 0);
        E.R.pu.setAttribute('r', r[0] ? 5 : 12); E.L.pu.setAttribute('r', r[1] ? 5 : 12);
        var x = side === 'R' ? 170 : 390; beam.setAttribute('transform', side === 'R' ? 'translate(0,0)' : 'translate(560,0) scale(-1,1)');
      }
    });
  }

  function rCornea() {
    var E, P = {}, wisp;
    sim({
      title: '角膜反射：三叉神经眼支（Ⅴ₁）传入 → 双侧面神经核 → 面神经（Ⅶ）传出（教材 p36–37）',
      stim: '碰', tblTitle: '左侧单处病变时（✓ 闭眼 · ✗ 不闭）',
      lesions: [['无病变'], ['左 Ⅴ₁'], ['左 Ⅶ']],
      res: function (lz, side) { var r = !(lz === 1 && side === 'L'), l = !(lz === 2) && !(lz === 1 && side === 'L'); return [r, l]; },
      txt: function (r) { return '右' + (r[0] ? '✓' : '✗') + '　左' + (r[1] ? '✓' : '✗'); },
      rules: ['传入（Ⅴ₁）受损：碰患侧角膜双眼都不闭，碰健侧双眼都闭', '传出（Ⅶ）受损：无论碰哪侧，患侧眼都闭不上', '中枢在脑桥；三叉神经第 1 支或面神经损害都可使角膜反射消失'],
      draw: function (d) {
        E = eyes(d, 100);
        P.v1R = line(d, 'M150,124 L200,230 L244,262', AFF, 4); P.v1L = line(d, 'M410,124 L360,230 L316,262', AFF, 4);
        S('rect', { x: 236, y: 252, width: 88, height: 26, rx: 7, fill: AFF, opacity: .85 }, d); lbl(d, 280, 270, '三叉神经核', '#fff', 'middle', 12);
        line(d, 'M250,278 L236,330 M310,278 L324,330 M250,278 L318,330 M310,278 L242,330', 'var(--edge)', 1.6);
        S('rect', { x: 206, y: 330, width: 56, height: 24, rx: 6, fill: EFF }, d); S('rect', { x: 298, y: 330, width: 56, height: 24, rx: 6, fill: EFF }, d); lbl(d, 280, 376, '双侧面神经核（脑桥）', MUT, 'middle', 11.5, 600);
        P.n7R = line(d, 'M206,342 L110,342 L110,80 L124,80', EFF, 4, '8 5'); P.n7L = line(d, 'M354,342 L450,342 L450,80 L436,80', EFF, 4, '8 5');
        lbl(d, 104, 230, 'Ⅶ', EFF, 'end', 13); lbl(d, 456, 230, 'Ⅶ', EFF, 'start', 13); lbl(d, 170, 200, 'Ⅴ₁', AFF, 'end', 13); lbl(d, 390, 200, 'Ⅴ₁', AFF, 'start', 13);
        P.xV = S('g', { opacity: 0 }, d); S('path', { d: 'M366,170 l18,18 M384,170 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xV);
        P.xVII = S('g', { opacity: 0 }, d); S('path', { d: 'M441,230 l18,18 M459,230 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xVII);
        wisp = S('path', { d: '', fill: 'none', stroke: '#f2f2f2', 'stroke-width': 3, 'stroke-linecap': 'round' }, d);
      },
      show: function (lz, side, r) {
        P.xV.setAttribute('opacity', lz === 1 ? 1 : 0); P.xVII.setAttribute('opacity', lz === 2 ? 1 : 0);
        var x = side === 'R' ? 170 : 390, dir = side === 'R' ? -1 : 1; wisp.setAttribute('d', 'M' + (x + dir * 90) + ',60 Q' + (x + dir * 50) + ',70 ' + (x + dir * 20) + ',96');
        seq.r = r; seq.rAt = null;
      },
      tick: function (t) { if (!seq.r) return; if (seq.rAt == null) seq.rAt = t; var u = (t - seq.rAt) % 1500, v = u > 300 && u < 900 ? Math.sin((u - 300) / 600 * Math.PI) : 0; setLid(E, 'R', seq.r[0] ? v * .95 : 0); setLid(E, 'L', seq.r[1] ? v * .95 : 0); }
    });
  }

  /* ---------- 下颌与咽反射 ---------- */
  function rJaw() {
    var g = L.root;
    title('下颌反射与咽反射：分清真性和假性延髓麻痹（教材 p42–43、p58–59）');
    var c1 = G(g); S('rect', { x: 20, y: 48, width: 454, height: 196, rx: 12, class: 'pc' }, c1);
    lbl(c1, 36, 78, '下颌反射（深反射）', ORG, 'start', 15);
    blk(c1, 36, 106, '轻叩微张的下颌中部 → 下颌上举；咀嚼肌，三叉神经下颌支（传入、传出），中枢在脑桥', 13, 420);
    blk(c1, 36, 170, '双侧皮质脑干束受损（假性延髓麻痹、ALS）时亢进', 13, 420, LES, 700);
    var c2 = G(g); S('rect', { x: 486, y: 48, width: 454, height: 196, rx: 12, class: 'pc' }, c2);
    lbl(c2, 502, 78, '咽反射（浅反射）', BLUE, 'start', 15);
    blk(c2, 502, 106, '轻触咽后壁 → 软腭上举和呕吐；舌咽神经传入、迷走神经传出，中枢在延髓', 13, 420);
    blk(c2, 502, 170, '舌咽、迷走神经或其核受损（真性延髓麻痹）时消失', 13, 420, LES, 700);
    var tb = G(g); S('rect', { x: 20, y: 256, width: 920, height: 276, rx: 12, class: 'pc' }, tb);
    lbl(tb, 36, 284, '表 2-5 真性与假性延髓麻痹', INK, 'start', 14.5);
    lbl(tb, 400, 312, '真性延髓麻痹', ORG, 'middle', 13.5); lbl(tb, 720, 312, '假性延髓麻痹', PUR, 'middle', 13.5);
    var rows = [['病变部位', '舌咽、迷走神经（一侧或两侧）', '双侧皮质脑干束'], ['下颌反射', '正常', '亢进'], ['咽反射', '消失', '存在'], ['强哭强笑', '无', '有'], ['舌肌萎缩', '可有', '无'], ['双侧锥体束征', '无', '常有']];
    rows.forEach(function (r, i) { var y = 322 + i * 34; S('rect', { x: 32, y: y, width: 896, height: 30, rx: 6, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, tb); lbl(tb, 46, y + 20, r[0], MUT, 'start', 12.5); lbl(tb, 400, y + 20, r[1], INK, 'middle', 13, 600); lbl(tb, 720, y + 20, r[2], INK, 'middle', 13, 600); });
    seq.tick = function (t) { seqIn([c1, c2, tb], t, 100, 700); };
  }

  /* ---------- 节段尺 ---------- */
  var SEG = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5'];
  function ruler(g, x, y0, y1) {
    var n = SEG.length, h = (y1 - y0) / n, at = function (s) { return y0 + SEG.indexOf(s) * h; };
    SEG.forEach(function (s, i) { var y = y0 + i * h; S('rect', { x: x, y: y, width: 34, height: h - 1, rx: 3, fill: s[0] === 'C' ? 'color-mix(in srgb,var(--stt) 30%,var(--pan))' : s[0] === 'T' ? 'color-mix(in srgb,var(--sym) 26%,var(--pan))' : s[0] === 'L' ? 'color-mix(in srgb,var(--ok) 26%,var(--pan))' : 'color-mix(in srgb,var(--cn) 30%,var(--pan))' }, g); if (i % 2 === 0 || s === 'T1' || s === 'L1' || s === 'S1') lbl(g, x + 17, y + h * .72, s, INK, 'middle', 9.5, 600); });
    return { at: at, h: h };
  }
  function segItem(ttl, list, right) {
    var g = L.root;
    title(ttl);
    panel(20, 48, 520, 484, '', MUT);
    var rr = ruler(S('g', null, g), 44, 64, 520);
    var els = [];
    list.forEach(function (r, i) {
      var gg = G(g), y0 = rr.at(r[1]), y1 = rr.at(r[2]) + rr.h, x = 92 + (r[5] || 0) * 18;
      S('rect', { x: x, y: y0, width: 8, height: y1 - y0, rx: 4, fill: r[4] }, gg);
      var ym = (y0 + y1) / 2, ly = r[6] == null ? ym : r[6]; H.path(gg, 'M' + (x + 8) + ',' + ym + ' L' + (x + 24) + ',' + ym + ' L' + (x + 40) + ',' + ly, { stroke: r[4], sw: 1.4 });
      lbl(gg, x + 46, ly + 4, r[0], r[4], 'start', 13.5); lbl(gg, x + 46 + r[0].length * 13.5 + 10, ly + 4, r[3], MUT, 'start', 12, 600);
      els.push(gg);
    });
    panel(556, 48, 384, 484, '', MUT);
    var rg = G(g); right(rg); els.push(rg);
    seq.tick = function (t) { seqIn(els, t, 100, 450); };
  }
  function rDeep() {
    segItem('深反射：叩肌腱或骨膜，单突触牵张反射（教材 p57–58，表 2-6）', [
      ['肱二头肌反射', 'C5', 'C6', 'C5–6 · 肌皮神经', LES, 0, 100],
      ['桡反射', 'C5', 'C8', 'C5–8 · 正中、桡、肌皮', ORG, 1, 130],
      ['肱三头肌反射', 'C6', 'C8', 'C6–8 · 桡神经', PUR, 2, 160],
      ['Hoffmann 征', 'C7', 'T1', 'C7–T1 · 正中神经', BLUE, 3, 206],
      ['膝反射', 'L2', 'L4', 'L2–4 · 股神经', OK, 0],
      ['Rossolimo 征', 'L5', 'S1', 'L5–S1 · 胫神经', BLUE, 1, 428],
      ['跟腱反射', 'S1', 'S2', 'S1–2 · 坐骨神经', GRN, 2, 480]
    ], function (rg) {
      lbl(rg, 572, 80, '还有', INK, 'start', 14);
      bul(rg, 572, 106, ['下颌反射：咀嚼肌，三叉神经下颌支，脑桥', '肩胛反射：C5–6，肩胛下神经'], 12.5, 352, 5);
      lbl(rg, 572, 196, '怎么读', INK, 'start', 14);
      bul(rg, 572, 222, ['减弱或消失：反射弧受损（下运动神经元瘫），也见于脊髓休克期、肌肉和接头病、昏迷和麻醉', '亢进：锥体束损害，可伴反射区扩大、阵挛', 'Hoffmann 征、Rossolimo 征本质是牵张反射，反应强烈或两侧明显不对称时提示一侧锥体束损害', '左右、上下对比，单侧改变意义更大'], 12.5, 352, 6);
    });
  }
  function rSup() {
    segItem('浅反射：刺激皮肤、黏膜或角膜（教材 p58–59，表 2-7）', [
      ['上腹壁反射', 'T7', 'T8', 'T7–8 · 肋间神经', ORG, 0],
      ['中腹壁反射', 'T9', 'T10', 'T9–10', ORG, 0],
      ['下腹壁反射', 'T11', 'T12', 'T11–12', ORG, 0],
      ['提睾反射', 'L1', 'L2', 'L1–2 · 生殖股神经', BLUE, 0],
      ['跖反射', 'S1', 'S2', 'S1–2 · 坐骨神经', OK, 1],
      ['肛门反射', 'S4', 'S5', 'S4–5 · 肛尾神经', PUR, 0]
    ], function (rg) {
      lbl(rg, 572, 80, '脑干的浅反射', INK, 'start', 14);
      bul(rg, 572, 106, ['角膜反射：三叉、面神经，脑桥', '咽反射：舌咽、迷走神经，延髓'], 12.5, 352, 5);
      lbl(rg, 572, 196, '怎么读', INK, 'start', 14);
      bul(rg, 572, 222, ['反射弧除脊髓节段外，还经大脑皮质再随锥体束下行', '所以上、下运动神经元损害都可使浅反射减弱或消失', '昏迷、麻醉、深睡和 1 岁内婴儿可消失；经产妇、肥胖、老人腹壁反射不易引出', '有一定的节段定位作用：如腹壁反射消失的平面'], 12.5, 352, 6);
    });
  }

  /* ---------- 病理反射 ---------- */
  function rPath() {
    var g = L.root;
    title('病理反射：锥体束损害的指征（教材 p59、p111）');
    panel(20, 48, 470, 484, 'Babinski 征', LES);
    var fg = S('g', null, g);
    var foot = window.Atlas.footMed(S('g', { transform: 'translate(116,300) scale(1.12)' }, fg)); foot(0, [0, 0, 0, 0]);
    var strokeP = S('path', { d: 'M108,320 C146,328 200,318 250,316 C290,316 318,326 340,318', fill: 'none', stroke: ORG, 'stroke-width': 3, 'stroke-dasharray': '6 5', opacity: 0 }, g);
    lbl(g, 176, 120, '小腿', MUT, 'middle', 11.5, 600); lbl(g, 124, 344, '足跟', MUT, 'middle', 11.5, 600); lbl(g, 402, 278, '踇趾', MUT, 'start', 11.5, 600);
    lbl(g, 255, 368, '沿足底外侧缘由后向前划，转向内侧', MUT, 'middle', 12, 600);
    var res = lbl(g, 255, 396, '', LES, 'middle', 14);
    var nb = G(g);
    blk(nb, 36, 432, '最重要的病理征；常与腱反射亢进、浅反射消失同时出现', 13, 440, INK, 700);
    blk(nb, 36, 476, '脊髓完全横贯性损害：刺激下肢任何部位都引出双侧 Babinski 征和双下肢回缩（脊髓自动反射），更强烈时伴二便排空、出汗等（总体反射）', 12.5, 440, MUT, 600);
    panel(506, 48, 434, 484, '等位征：阳性都是踇趾背屈（p111）', MUT);
    var rows = [['Chaddock 征', '由外踝下方向前划至足背外侧', ORG], ['Oppenheim 征', '拇指和示指沿胫骨前缘自上向下用力下滑', BLUE], ['Gordon 征', '用手挤压腓肠肌', OK], ['Schaeffer 征', '用手挤压跟腱', PUR], ['Gonda 征', '用力下压第 4、5 足趾，数分钟后突然放松', GRN], ['Pussep 征', '轻划足背外侧缘', MUT]];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 84 + i * 72; card(gg, 520, y, 406, 64); S('rect', { x: 520, y: y, width: 6, height: 64, rx: 3, fill: r[2] }, gg); lbl(gg, 538, y + 26, r[0], r[2] === MUT ? INK : r[2], 'start', 14.5); blk(gg, 538, y + 50, r[1], 12.5, 380); els.push(gg); });
    seq.tick = function (t) {
      var ph = (t % 3000) / 3000; strokeP.setAttribute('opacity', ph < .5 ? 1 : 0); strokeP.setAttribute('stroke-dashoffset', -t / 15 % 22);
      var up = ph > .45 ? Math.min(1, (ph - .45) / .2) : 0; foot(-46 * up, [-10, 4, 15, 26].map(function (v) { return v * up; }));
      res.textContent = up > .8 ? '阳性：踇趾背屈，其余各趾扇形展开' : ''; if (t > 800 && !nb.__on) { nb.__on = 1; Sh.fade(nb, 1, 400); }
      seqIn(els, t, 400, 400);
    };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var CH = '第二章 · 反射';
  var HTML = {
    concept: '<h2>反射弧</h2><p class="en">reflex arc</p>' + ul(['组成：感受器 → 传入神经元 → 中间神经元 → 传出神经元（前角细胞或脑干运动神经元）→ 周围神经运动纤维 → 效应器', '<b>反射弧中任何一处中断，均可引起反射减弱或消失</b>', '反射弧还受高级中枢的抑制和易化：高级中枢病变时，原本受抑制的<b>深反射增强</b>，受易化的<b>浅反射减弱</b>', '每个反射弧有固定的脊髓节段及周围神经，可用来定位；检查时左右、上下对比，单侧改变意义更大', '深反射减弱或消失：周围神经、前后根、后根节、前后角、后索病变；断联休克期；肌肉或接头病（重症肌无力、周期性瘫痪）；精神紧张、镇静药、深睡、麻醉、昏迷', '深反射增强：皮质运动区或锥体束损害而反射弧完整，失去下行抑制，腱反射增强或扩散；神经症、甲亢、手足搐搦、破伤风等也可增强，但无反射区扩大']) + ref(CH, 57),
    pupil: '<h2>瞳孔对光反射</h2><p class="en">pupillary light reflex</p>' + ul(['通路：光线 → 视网膜 → 视神经 → 视交叉 → 视束 → 上丘臂 → 上丘 → 中脑顶盖前区 → <b>两侧 E-W 核</b> → 动眼神经 → 睫状神经节 → 节后纤维 → 瞳孔括约肌', '分直接对光反射和间接对光反射；因为顶盖前区连到两侧 E-W 核，照一只眼两侧瞳孔都缩小', '传导路径上任何一处损害均可引起对光反射消失和瞳孔散大', '对光反射纤维<b>不进入外侧膝状体</b>，所以外侧膝状体、视辐射及枕叶视觉中枢损害引起的中枢性失明，<b>不出现瞳孔散大及对光反射消失</b>']) + '<h3>左侧单处病变</h3><div class="tw"><table><tr><th></th><th>光照右眼</th><th>光照左眼</th></tr><tr><td>左视神经（传入）</td><td>双眼缩小</td><td>双眼都不缩</td></tr><tr><td>左动眼神经（传出）</td><td>右眼缩小，左眼不缩</td><td>右眼缩小，左眼不缩</td></tr></table></div>' + ref('第二章第三节 脑神经', 35),
    cornea: '<h2>角膜反射</h2><p class="en">corneal reflex</p>' + ul(['由三叉神经的<b>眼神经（Ⅴ₁）传入</b>与<b>面神经传出</b>共同完成，中枢在脑桥', '轻触角膜 → 双侧眼轮匝肌收缩闭眼（直接和间接角膜反射）', '三叉神经第 1 支或面神经损害时，均可出现角膜反射消失']) + '<h3>左侧单处病变</h3><div class="tw"><table><tr><th></th><th>碰右侧角膜</th><th>碰左侧角膜</th></tr><tr><td>左 Ⅴ₁（传入）</td><td>双眼都闭</td><td>双眼都不闭</td></tr><tr><td>左 Ⅶ（传出）</td><td>只有右眼闭</td><td>只有右眼闭</td></tr></table></div>' + ref('第二章第三节 脑神经', 37),
    jaw: '<h2>下颌反射与咽反射</h2>' + ul(['<b>下颌反射</b>（深反射）：轻叩微张的下颌中部，下颌上举；咀嚼肌，三叉神经下颌支，脑桥', '<b>咽反射</b>（浅反射）：轻触咽后壁，软腭上举和呕吐；诸咽喉肌，舌咽、迷走神经，延髓']) + '<div class="tw"><table><tr><th>表 2-5</th><th>真性延髓麻痹</th><th>假性延髓麻痹</th></tr><tr><td>病变部位</td><td>舌咽、迷走神经（一侧或两侧）</td><td>双侧皮质脑干束</td></tr><tr><td>下颌反射</td><td>正常</td><td>亢进</td></tr><tr><td>咽反射</td><td>消失</td><td>存在</td></tr><tr><td>强哭强笑</td><td>无</td><td>有</td></tr><tr><td>舌肌萎缩</td><td>可有</td><td>无</td></tr><tr><td>双锥体束征</td><td>无</td><td>常有</td></tr></table></div>' + ref('第二章第三节 脑神经', 43) + ref(CH, 58),
    deep: '<h2>深反射</h2><p class="en">腱反射、肌肉牵张反射：单突触反射弧</p><div class="tw"><table><tr><th>反射</th><th>肌肉</th><th>神经</th><th>节段</th></tr><tr><td>下颌反射</td><td>咀嚼肌</td><td>三叉神经下颌支</td><td>脑桥</td></tr><tr><td>肩胛反射</td><td>大圆肌、肩胛下肌</td><td>肩胛下神经</td><td>C5～6</td></tr><tr><td>肱二头肌反射</td><td>肱二头肌</td><td>肌皮神经</td><td>C5～6</td></tr><tr><td>肱三头肌反射</td><td>肱三头肌</td><td>桡神经</td><td>C6～8</td></tr><tr><td>桡反射</td><td>桡肌、肱三头肌、旋前肌、肱二头肌</td><td>正中、桡、肌皮神经</td><td>C5～8</td></tr><tr><td>膝反射</td><td>股四头肌</td><td>股神经</td><td>L2～4</td></tr><tr><td>跟腱反射</td><td>腓肠肌</td><td>坐骨神经</td><td>S1～2</td></tr><tr><td>Hoffmann 征</td><td>指深屈肌</td><td>正中神经</td><td>C7～T1</td></tr><tr><td>Rossolimo 征</td><td>足底肌</td><td>胫神经</td><td>L5～S1</td></tr></table></div>' + ul(['Hoffmann 征和 Rossolimo 征本质属牵张反射，通常仅在反应强烈或双侧明显不对称时有意义，提示一侧锥体束损害']) + ref(CH, 58),
    sup: '<h2>浅反射</h2><p class="en">刺激皮肤、黏膜及角膜引起的肌肉快速收缩</p>' + ul(['反射弧除脊髓节段外，还有冲动到达大脑皮质（中央前、后回），再随锥体束下降至前角', '<b>上运动神经元性和下运动神经元性瘫痪均可出现浅反射减弱或消失</b>', '昏迷、麻醉、深睡及 1 岁内婴儿浅反射可消失；经产妇、肥胖者及老人腹壁反射往往不易引出']) + '<div class="tw"><table><tr><th>反射</th><th>神经</th><th>节段</th></tr><tr><td>角膜反射</td><td>三叉、面神经</td><td>脑桥</td></tr><tr><td>咽反射</td><td>舌咽、迷走神经</td><td>延髓</td></tr><tr><td>上 / 中 / 下腹壁反射</td><td>肋间神经</td><td>T7～8 / T9～10 / T11～12</td></tr><tr><td>提睾反射</td><td>生殖股神经</td><td>L1～2</td></tr><tr><td>跖反射</td><td>坐骨神经</td><td>S1～2</td></tr><tr><td>肛门反射</td><td>肛尾神经</td><td>S4～5</td></tr></table></div>' + ref(CH, 58),
    path: '<h2>病理反射</h2><p class="en">锥体束损害的指征</p>' + ul(['常与肢体腱反射亢进、浅反射消失同时存在', '<b>Babinski 征</b>是最重要的病理征；阴性时可查等位征', '等位征（阳性反应均为踇趾背屈，病理意义同 Babinski 征）：<b>Chaddock</b> 由外踝下方向前划至足背外侧；<b>Oppenheim</b> 用拇指和示指沿胫骨前缘自上向下用力下滑；<b>Schaeffer</b> 用手挤压跟腱；<b>Gordon</b> 用手挤压腓肠肌；<b>Gonda</b> 用力下压第 4、5 足趾，数分钟后突然放松；<b>Pussep</b> 轻划足背外侧缘', '脊髓完全横贯性损害时可出现<b>脊髓自动反射</b>（Babinski 征的增强反应，防御或回缩反应）：刺激下肢任何部位均出现双侧 Babinski 征和双下肢回缩；更强烈时合并大小便排空、举阳、射精、下肢出汗、竖毛、皮肤发红，称<b>总体反射</b>']) + ref(CH, 59) + ref('第四章 · 神经系统检查', 111)
  };
  var TABLE = '<h2>反射一览</h2><div class="tw"><table><tr><th>反射</th><th>传入</th><th>传出</th><th>中枢 / 节段</th></tr>' +
    '<tr><td>瞳孔对光反射</td><td>视神经</td><td>动眼神经（副交感）</td><td>中脑顶盖前区、E-W 核</td></tr>' +
    '<tr><td>角膜反射</td><td>三叉神经眼支</td><td>面神经</td><td>脑桥</td></tr>' +
    '<tr><td>下颌反射</td><td>三叉神经下颌支</td><td>三叉神经下颌支</td><td>脑桥</td></tr>' +
    '<tr><td>咽反射</td><td>舌咽神经</td><td>迷走神经</td><td>延髓</td></tr>' +
    '<tr><td>肱二头肌反射</td><td colspan="2">肌皮神经</td><td>C5～6</td></tr><tr><td>肱三头肌反射</td><td colspan="2">桡神经</td><td>C6～8</td></tr><tr><td>膝反射</td><td colspan="2">股神经</td><td>L2～4</td></tr><tr><td>跟腱反射</td><td colspan="2">坐骨神经</td><td>S1～2</td></tr>' +
    '<tr><td>腹壁反射</td><td colspan="2">肋间神经</td><td>T7～12</td></tr><tr><td>提睾反射</td><td colspan="2">生殖股神经</td><td>L1～2</td></tr><tr><td>肛门反射</td><td colspan="2">肛尾神经</td><td>S4～5</td></tr></table></div>';
  var QUIZ = [
    { q: '反射弧中任何一处中断，会引起', o: ['反射亢进', '反射减弱或消失', '病理反射', '阵挛', '反射区扩大'], a: 1, why: '反射弧中任何一处中断，均可引起反射的减弱或消失。', id: 'concept' },
    { q: '锥体束损害时', o: ['深反射减弱、浅反射亢进', '深反射亢进、浅反射减弱', '深浅反射都亢进', '深浅反射都正常', '只出现肌萎缩'], a: 1, why: '高级中枢病变：受抑制的深反射增强，受易化的浅反射减弱。', id: 'concept' },
    { q: '左侧视神经损害时，光照左眼', o: ['双眼瞳孔都缩小', '只有右眼缩小', '只有左眼缩小', '双眼瞳孔都不缩小', '左眼缩小更明显'], a: 3, why: '传入中断：照患眼双眼都不缩，照健眼双眼都缩。', id: 'pupil' },
    { q: '左侧动眼神经损害时，光照右眼', o: ['双眼都缩小', '右眼缩小，左眼不缩', '左眼缩小，右眼不缩', '双眼都不缩', '双眼都散大'], a: 1, why: '传出中断：患眼直接和间接对光反射都消失。', id: 'pupil' },
    { q: '双侧枕叶视中枢病变致皮质盲，瞳孔对光反射', o: ['消失', '存在', '只有直接反射消失', '只有间接反射消失', '瞳孔散大固定'], a: 1, why: '对光反射纤维不进入外侧膝状体，视辐射和枕叶病变不影响对光反射。', id: 'pupil' },
    { q: '角膜反射的传入神经是', o: ['视神经', '动眼神经', '三叉神经眼支', '面神经', '展神经'], a: 2, why: '角膜反射由三叉神经眼神经传入、面神经传出。', id: 'cornea' },
    { q: '左侧面神经损害，轻触左侧角膜时', o: ['双眼都闭', '只有右眼闭', '只有左眼闭', '双眼都不闭', '左眼闭得更紧'], a: 1, why: '传出（Ⅶ）中断：无论刺激哪侧，患侧都闭不上，对侧可闭。', id: 'cornea' },
    { q: '下颌反射亢进、咽反射存在，伴强哭强笑，病变在', o: ['舌咽、迷走神经', '延髓疑核', '双侧皮质脑干束', '一侧皮质脑干束', '面神经'], a: 2, why: '假性延髓麻痹：双侧皮质脑干束受损。', id: 'jaw' },
    { q: '膝反射的节段是', o: ['L1～2', 'L2～4', 'L5～S1', 'S1～2', 'T11～12'], a: 1, why: '膝反射 L2～4，股神经。', id: 'deep' },
    { q: '肱三头肌反射的节段是', o: ['C5～6', 'C6～8', 'C7～T1', 'C5～8', 'C3～5'], a: 1, why: '表 2-6：肱三头肌反射 C6～8，桡神经。', id: 'deep' },
    { q: '提睾反射的节段是', o: ['T7～8', 'T11～12', 'L1～2', 'S1～2', 'S4～5'], a: 2, why: '提睾反射 L1～2，生殖股神经。', id: 'sup' },
    { q: '关于浅反射，正确的是', o: ['只在上运动神经元损害时减弱', '只在下运动神经元损害时减弱', '上、下运动神经元损害均可减弱或消失', '锥体束损害时亢进', '昏迷时增强'], a: 2, why: '浅反射弧还经皮质随锥体束下行，所以上、下运动神经元损害都可减弱或消失。', id: 'sup' },
    { q: '用手挤压腓肠肌引出踇趾背屈，称为', o: ['Chaddock 征', 'Oppenheim 征', 'Gordon 征', 'Schaeffer 征', 'Gonda 征'], a: 2, why: 'Gordon 征：用手挤压腓肠肌。', id: 'path' },
    { q: '沿胫骨前缘自上向下用力下滑引出踇趾背屈，称为', o: ['Babinski 征', 'Oppenheim 征', 'Gordon 征', 'Chaddock 征', 'Hoffmann 征'], a: 1, why: 'Oppenheim 征：拇指和示指沿胫骨前缘自上向下用力下滑。', id: 'path' }
  ];

  Sh.mount({
    title: '反射弧：传入、中枢与传出图解',
    sub: '第二章：反射弧中断与锥体束损害的规律，瞳孔对光反射与角膜反射的病变模拟（可点击选病变和刺激侧），下颌反射与咽反射，深、浅反射的节段与神经，Babinski 征及等位征',
    items: ITEMS, defaultId: 'concept', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '反射一览'
  });
})();
