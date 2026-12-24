(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'cerebellum', name: '小脑分区：病变在同侧', short: '小脑分区', group: '共济失调', cap: '小脑半球 → 同侧肢体共济失调；蚓部 → 躯干共济失调、醉汉步态；绒球小结叶 → 平衡障碍、眼震', tourMs: 13000 },
    { id: 'tests', name: '共济运动检查：指鼻、跟膝胫、轮替', short: '共济运动检查', group: '共济失调', cap: '小脑病变：辨距不良（指过头）、意向性震颤（越接近目标越抖）、快速轮替动作笨拙', tourMs: 10000 },
    { id: 'romberg', name: 'Romberg 征：三种共济失调怎么分', short: 'Romberg 征', group: '共济失调', cap: '小脑性睁眼闭眼都不稳；感觉性睁眼稳、闭眼倒（Romberg 阳性）；前庭性闭眼向患侧倾倒、伴眩晕眼震', tourMs: 10000 },
    { id: 'hemiplegic', name: '偏瘫步态（划圈步态）', short: '偏瘫步态', group: '七种步态', cap: '单侧锥体束：患侧上肢屈曲内收，下肢伸直，迈步时向外划半圈', tourMs: 9000 },
    { id: 'scissor', name: '剪刀步态（痉挛性截瘫步态）', short: '剪刀步态', group: '七种步态', cap: '双侧锥体束：双下肢内收肌痉挛，两膝相碰、交叉如剪刀', tourMs: 9000 },
    { id: 'festinating', name: '慌张步态', short: '慌张步态', group: '七种步态', cap: '帕金森病：躯干前倾、小碎步、越走越快难以止步，上肢不摆动', tourMs: 10000 },
    { id: 'cerebellar', name: '醉汉步态（小脑性共济失调步态）', short: '醉汉步态', group: '七种步态', cap: '小脑（尤其蚓部）：两脚分得很宽，左右摇晃，睁眼也不稳', tourMs: 9000 },
    { id: 'sensory', name: '感觉性共济失调步态（踵步）', short: '感觉性步态', group: '七种步态', cap: '脊髓后索：抬腿高、落地重（跺脚），眼睛盯着地面，闭眼或夜间加重', tourMs: 9000 },
    { id: 'steppage', name: '跨阈步态（垂足步态）', short: '跨阈步态', group: '七种步态', cap: '腓总神经麻痹：足下垂，迈步时高抬腿，足尖先着地，像跨门槛', tourMs: 9000 },
    { id: 'waddling', name: '摇摆步态（鸭步）', short: '鸭步', group: '七种步态', cap: '骨盆带肌无力（进行性肌营养不良）：骨盆左右下沉、躯干左右摇摆，腰椎前凸', tourMs: 9000 }
  ];
  var QUIZ = [
    { q: '右侧小脑半球病变，共济失调出现在', o: ['左侧肢体', '右侧肢体', '双侧下肢', '躯干', '面部'], a: 1, why: '小脑传出纤维经两次交叉，病变表现在同侧。', id: 'cerebellum' },
    { q: '站立不稳、行走呈醉汉样，而四肢指鼻试验基本正常，病变在', o: ['小脑半球', '小脑蚓部', '脊髓后索', '前庭神经', '基底节'], a: 1, why: '蚓部管躯干平衡：躯干共济失调；半球管同侧肢体。', id: 'cerebellum' },
    { q: '下列哪项不属于小脑性共济失调的表现（2025-12 实考）', o: ['指鼻试验不准', '意向性震颤', '轮替运动障碍', '吟诗样语言', 'Romberg 征阳性（闭眼明显加重）'], a: 4, why: 'Romberg 征阳性是感觉性共济失调的特点；小脑性睁眼时就不稳，闭眼不明显加重。', id: 'romberg' },
    { q: '指鼻试验时手指越接近鼻尖抖动越明显，称为', o: ['静止性震颤', '意向性震颤', '姿势性震颤', '扑翼样震颤', '生理性震颤'], a: 1, why: '意向性震颤见于小脑病变，常伴辨距不良。', id: 'tests' },
    { q: '睁眼时站立平稳、闭眼后摇晃欲倒，提示', o: ['小脑性共济失调', '感觉性共济失调', '额叶性共济失调', '帕金森病', '肌病'], a: 1, why: '深感觉传入障碍，睁眼时可靠视觉代偿；见于亚急性联合变性、脊髓痨、周围神经病。', id: 'romberg' },
    { q: '单纯前庭神经病变一般不会出现', o: ['眩晕', '恶心呕吐', '眼球震颤', '指鼻试验阳性', '闭眼向患侧倾倒'], a: 3, why: '指鼻不准、意向性震颤、吟诗样语言属小脑；前庭性以眩晕、眼震、倾倒为主（2025-12 实考）。', id: 'romberg' },
    { q: '患侧上肢屈曲内收、下肢伸直，行走时下肢向外划半圈，见于', o: ['帕金森病', '脑卒中偏瘫', '腓总神经麻痹', '小脑病变', '肌营养不良'], a: 1, why: '偏瘫步态（划圈步态）：单侧锥体束损害。', id: 'hemiplegic' },
    { q: '剪刀步态最常见于', o: ['帕金森病', '脑性瘫痪（双侧锥体束损害）', '小脑萎缩', '多发性神经病', '重症肌无力'], a: 1, why: '双下肢痉挛、内收肌张力高，两腿交叉。', id: 'scissor' },
    { q: '躯干前倾、小步、越走越快、不能立即止步，见于', o: ['帕金森病', '小脑病变', '脊髓痨', '腓总神经麻痹', '进行性肌营养不良'], a: 0, why: '慌张步态：黑质-纹状体病变，常伴上肢协同摆动消失。', id: 'festinating' },
    { q: '行走时有“踩棉花感”，夜间或闭眼时行走困难，病变在', o: ['小脑', '脊髓后索', '基底节', '额叶', '前庭'], a: 1, why: '感觉性共济失调步态：深感觉障碍，见于亚急性联合变性、脊髓痨。', id: 'sensory' },
    { q: '跨阈步态（垂足）最常见于', o: ['坐骨神经主干损伤', '腓总神经麻痹', '胫神经麻痹', '股神经麻痹', '闭孔神经麻痹'], a: 1, why: '胫前肌群瘫痪 → 足下垂，迈步时高抬膝。', id: 'steppage' },
    { q: '行走时骨盆左右摇摆、腰椎前凸，Gowers 征阳性，见于', o: ['重症肌无力', '进行性肌营养不良', '多发性神经病', '小脑性共济失调', '偏瘫'], a: 1, why: '摇摆步态（鸭步）：骨盆带肌无力。', id: 'waddling' },
    { q: '两脚分开很宽、左右摇晃、睁眼也站不稳，见于', o: ['感觉性共济失调', '小脑性共济失调', '帕金森病', '偏瘫', '腓总神经麻痹'], a: 1, why: '醉汉步态（宽基步态）：小脑，尤其蚓部病变；酒精中毒也可出现。', id: 'cerebellar' }
  ];
  var L = {}, seq = null;
  var R = { cerebellum: rCb, tests: rTests, romberg: rRom, hemiplegic: gaitItem, scissor: gaitItem, festinating: gaitItem, cerebellar: gaitItem, sensory: gaitItem, steppage: gaitItem, waddling: gaitItem };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](id); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t, dt) { if (seq && seq.tick) seq.tick(t, dt || 0); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + 6; }); return y; }
  var D = Math.PI / 180;
  function sn(a) { return Math.sin(a * D); } function cs(a) { return Math.cos(a * D); }
  function pl(p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L'); }
  function frac(x) { return x - Math.floor(x); }

  var SideWalker = window.Walker.side, FrontWalker = window.Walker.front, legCycle = window.Walker.legCycle;   // 见 _shared/walker.js

  /* ---------- 小定位图 ---------- */
  function axis(g, x, y, mark) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g);
    window.Atlas.coronal(G, 42, 30, 46, 29, { lite: 1 }); window.Atlas.cerebellum(G, 65, 67, 19, 11);
    S('path', { d: 'M38,54 L50,54 L48,88 L40,88 Z', class: 'stem' }, G);
    S('path', { d: 'M40,88 L48,88 L47,186 L41,186 Z', class: 'stem' }, G);
    S('path', { d: 'M47,156 C70,166 84,182 92,200', fill: 'none', stroke: 'var(--org)', 'stroke-width': 2 }, G);
    window.Atlas.belly(G, 102, 209, 19, 7);
    var MK = { cortex: [22, 10, '大脑'], basal: [46, 36, '基底节'], cb: [66, 66, '小脑'], cord: [44, 120, '脊髓侧索'], post: [44, 156, '脊髓后索'], nerve: [84, 186, '周围神经'], muscle: [100, 210, '肌肉'] };
    for (var k in MK) { var on = k === mark; S('circle', { cx: MK[k][0], cy: MK[k][1], r: on ? 8 : 4, class: 'mk' + (on ? ' on' : '') }, G); if (on) T(G, MK[k][0] - 14, MK[k][1] + 4, MK[k][2], { 'font-size': 12.5, 'text-anchor': 'end', class: 't-b halo', fill: 'var(--lesion)' }); }
    return G;
  }

  /* ---------- 小脑分区 ---------- */
  function rCb() {
    var g = L.root;
    title('小脑：三个部分，各管一摊；体征出现在病变同侧');
    var C = S('g', null, g);
    var CP = plCerebellum(C), hemR = S('path', { d: CP.hemR, class: 'hemi flat' }, C), hemL = S('path', { d: CP.hemL, class: 'hemi flat' }, C), verm = S('path', { d: CP.verm, class: 'verm flat' }, C);
    var floc = S('g', null, C); CP.floc.forEach(function (d) { S('path', { d: d, class: 'floc flat' }, floc); });
    T(C, 126, 116, '小脑半球（右）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--stt)' });
    T(C, 394, 116, '小脑半球（左）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--stt)' });
    T(C, 260, 134, '蚓部', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--org)' });
    T(C, 260, 392, '绒球小结叶', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--cn)' });
    T(C, 260, 80, '背面观（面对患者：右侧在画面左边）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var RW = [['小脑半球', '同侧肢体共济失调：指鼻、跟膝胫不准，意向性震颤，轮替笨拙；肌张力低、眼震、吟诗样语言', 'var(--stt)'], ['蚓部', '躯干共济失调：站立、坐位摇晃，醉汉步态；四肢可大致正常', 'var(--org)'], ['绒球小结叶', '平衡障碍、眼球震颤（与前庭联系密切）', 'var(--cn)']];
    var hl = S('rect', { x: 22, y: 0, width: 466, height: 44, rx: 8, class: 'rowhl', opacity: 0 }, g);
    var rows = RW.map(function (r, i) { var G = S('g', { opacity: .45 }, g), y = 426 + i * 36; T(G, 36, y, r[0], { 'font-size': 14, class: 't-b', fill: r[2] }); Sh.block(G, 120, y, r[1], { size: 12.5, width: 360, lh: 15 }); return G; });
    var BG = S('g', null, g), b = Body.create(BG, { x: 620, y: 56, s: .8 });
    var st1 = T(g, 716, 470, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' }), st2 = T(g, 716, 494, '', { 'font-size': 13.5, 'text-anchor': 'middle' }), st3 = T(g, 716, 516, '', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var cur = -1, regs = [[hemR], [verm], [floc]];
    function setP(k) {
      cur = k;
      [hemR, hemL, verm, floc].forEach(function (e) { Sh.fade(e, .25, 300); });
      regs[k].forEach(function (e) { Sh.fade(e, 1, 300); });
      rows.forEach(function (r, i) { r.setAttribute('opacity', i === k ? 1 : .45); });
      hl.setAttribute('y', 426 + k * 36 - 19); hl.setAttribute('height', k ? 24 : 38); hl.setAttribute('opacity', 1);
      b.reset(); b.ataxia('R', false); b.nyst(false);
      if (k === 0) { b.ataxia('R', true); b.nyst(true, 1); st1.textContent = '右侧小脑半球病变'; st1.setAttribute('fill', 'var(--stt)'); st2.textContent = '右侧肢体共济失调（同侧）'; st3.textContent = '小脑传出纤维两次交叉 → 体征在同侧'; }
      if (k === 1) { st1.textContent = '小脑蚓部病变'; st1.setAttribute('fill', 'var(--org)'); st2.textContent = '躯干摇晃、宽基醉汉步态'; st3.textContent = '如儿童髓母细胞瘤、酒精中毒'; }
      if (k === 2) { b.nyst(true, 1); st1.textContent = '绒球小结叶病变'; st1.setAttribute('fill', 'var(--cn)'); st2.textContent = '平衡障碍 + 眼球震颤'; st3.textContent = '站立行走不稳，肢体共济可正常'; }
    }
    seq.tick = function (t) {
      var k = Math.floor(t / 4300) % 3; if (k !== cur) setP(k);
      var sway = k === 1 ? 5 * Math.sin(t / 380) + 2 * Math.sin(t / 150) : k === 2 ? 2.5 * Math.sin(t / 420) : 0;
      BG.setAttribute('transform', 'rotate(' + sway.toFixed(2) + ' 716 430)');
    };
  }

  /* ---------- 共济运动检查 ---------- */
  /* ---------- 共济运动检查：指鼻的手臂、跟膝胫的腿、翻掌的手；小脑背面观 ---------- */
  function plRow(g, id, x, y, w, h) { S('rect', { x: x, y: y, width: w, height: h }, S('clipPath', { id: id }, g)); return S('g', { class: 'flat', 'clip-path': 'url(#' + id + ')' }, g); }
  function plReach(S0, T0, a, b, up) {   // 两节肢体：由肩（髋）和手（跟）的位置求肘（膝）；up 取上方的解
    var dx = T0[0] - S0[0], dy = T0[1] - S0[1], d = Math.min(a + b - .5, Math.max(Math.abs(a - b) + 1, Math.hypot(dx, dy))), L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, m = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - m * m)), p = [[S0[0] + ux * m - uy * h, S0[1] + uy * m + ux * h], [S0[0] + ux * m + uy * h, S0[1] + uy * m - ux * h]]; p.sort(function (q, r) { return q[1] - r[1]; }); return up ? p[0] : p[1];
  }
  // 指鼻：侧面半身像，指尖跟着 set(x, y) 走
  function plFinger(g, id, y0, top, h) {
    var A = window.Atlas, SK = 'var(--skin)', dk = A.mx(SK, 42, '#4a1c10'), LT = '#fff4e6', C = plRow(g, id, 21, top, 298, h), hx = 274, hy = y0 - 80, s = 1.7, SH = '#8398b0', Sd = [284, y0 + 2], L1 = 96, L2 = 138, OFF = Math.atan2(5.4, 138);
    function q(x, y) { return (hx + x) + ',' + (hy + y); }
    var N = A.flesh(C, 4); S('path', { d: 'M' + q(-10, 22) + ' C' + q(-6, 36) + ' ' + q(-8, 46) + ' ' + q(-16, 54) + ' L' + q(34, 56) + ' C' + q(28, 42) + ' ' + q(29, 26) + ' ' + q(30, 10) + ' Z' }, N);
    A.cloth(C, 'M' + q(-14, 45) + ' C' + q(-32, 56) + ' ' + q(-42, 82) + ' ' + q(-42, 112) + ' C' + q(-42, 140) + ' ' + q(-38, 170) + ' ' + q(-38, 200) + ' L' + q(64, 200) + ' L' + q(64, 82) + ' C' + q(56, 58) + ' ' + q(44, 47) + ' ' + q(30, 41) + ' C' + q(18, 52) + ' ' + q(0, 54) + ' ' + q(-14, 45) + ' Z', SH, ['M' + q(-30, 96) + ' C' + q(-16, 108) + ' ' + q(-6, 130) + ' ' + q(-8, 160), 'M' + q(40, 100) + ' C' + q(34, 124) + ' ' + q(36, 140) + ' ' + q(30, 160)]);
    A.headSide(S('g', { transform: 'translate(' + hx + ',' + hy + ') scale(-' + s + ',' + s + ')' }, C), {});
    var ARM = S('g', { style: 'will-change:transform' }, C), M = A.flesh(ARM, 3.6), D = S('g', null, ARM), up = S('path', null, M), F = S('g', null, M), FD = S('g', null, D);
    S('path', { d: 'M-9,-12 C6,-16 42,-13 90,-8 L92,8.4 C52,13 22,15 -5,12.4 C-13,7 -14,-7 -9,-12 Z' }, F); S('path', { d: 'M86,-8 C93,-12.6 103,-13.4 110,-10.6 C117,-7 118.6,4 114,9.6 C107,14 95,13 86,8.4 Z' }, F); S('path', { d: A.limbPath([[104, -6.4], [121, -6.6], [134.6, -5.6]], [10, 8.6, 7]) }, F);
    A.soft(FD, 'M6,-9 C36,-10 64,-8 88,-5', LT, 5, .26, 2.4); A.soft(FD, 'M8,9.4 C40,10 66,8 90,5', dk, 4, .24, 2.2); [['M111,-1.6 C105,-3.6 101,-1.6 101,1.4', 1.2], ['M113.4,3 C107,1.6 103,3.4 103,6.4', 1.2], ['M112,8.6 C107,7 104.4,8.4 104,10.8', 1.1]].forEach(function (e) { A.soft(FD, e[0], dk, e[1], .6, .3); }); A.soft(FD, 'M112,-2 C116,-2.4 122,-2.8 130,-2.6', dk, 1, .4, .3); A.soft(FD, 'M88,4 C94,-1 101,-1.6 108,2', dk, 1.2, .5, .4); S('path', { d: 'M131,-8.6 C135,-8.8 137.6,-7.4 137.6,-5.6 C135.4,-5.8 133,-6.4 131,-7 Z', fill: A.mx('#f3cdbf', 78, SK), stroke: dk, 'stroke-width': .5, 'stroke-opacity': .5 }, FD);
    var SL = S('g', null, ARM); SL.style.filter = Sh.fx('vol', 4); var sl = S('path', { fill: SH, stroke: A.mx(SH, 55, A.DK), 'stroke-width': 1 }, SL);
    return function (x, y) {
      var E = plReach(Sd, [x, y], L1, L2), an = (Math.atan2(y - E[1], x - E[0]) - OFF) * 180 / Math.PI, t = 'translate(' + E[0].toFixed(1) + ',' + E[1].toFixed(1) + ') rotate(' + an.toFixed(2) + ') scale(1,-1)';
      up.setAttribute('d', A.limbPath([Sd, E], [32, 25], [[2, 3]])); F.setAttribute('transform', t); FD.setAttribute('transform', t); sl.setAttribute('d', A.limbPath([[Sd[0] + 3, Sd[1] - 3], [Sd[0] + (E[0] - Sd[0]) * .56, Sd[1] + (E[1] - Sd[1]) * .56]], [44, 35]));
    };
  }
  // 跟膝胫：仰卧，一条腿平放，另一条腿的足跟由 set(x, y) 决定；返回足跟路线的起止点
  function plHeel(g, id, yb, top, h) {
    var A = window.Atlas, C = plRow(g, id, 331, top, 298, h), k = .45, H0 = [357, yb - 8], L1 = 104, L2 = 240 * k, OFF = Math.atan2(239, -20), CL = '#6f8298';
    A.solid(C, 'M331,' + (yb + 15) + ' H629 V' + (yb + 30) + ' H331 Z', A.mx('#cfc8ba', 74, 'var(--pan)'), { ao: 5, rim: 1.2, sw: .8 }); A.supineLeg(C, 352, yb, 236);
    A.cloth(C, 'M326,' + (yb - 20) + ' C344,' + (yb - 25) + ' 372,' + (yb - 25) + ' 396,' + (yb - 20) + ' C400,' + (yb - 8) + ' 400,' + (yb + 8) + ' 396,' + (yb + 18) + ' C372,' + (yb + 21) + ' 346,' + (yb + 20) + ' 326,' + (yb + 17) + ' Z', CL, ['M392,' + (yb - 16) + ' C380,' + (yb - 6) + ' 366,' + (yb + 2) + ' 350,' + (yb + 4)]);
    var LG = S('g', { style: 'will-change:transform' }, C), M = A.flesh(LG, 4), D = S('g', null, LG), th = S('path', null, M), F = S('g', null, M), FD = S('g', null, D); S('path', { d: A.FOOT.leg }, F); S('path', { d: A.FOOT.foot }, F); A.FOOT.detail(FD, FD);
    var SL = S('g', null, LG); SL.style.filter = Sh.fx('vol', 4); var sl = S('path', { fill: CL, stroke: A.mx(CL, 55, A.DK), 'stroke-width': 1 }, SL);
    return { a: [452, yb - 21], b: [557, yb - 13], set: function (x, y) {
      var K = plReach(H0, [x, y], L1, L2, 1), r = Math.atan2(y - K[1], x - K[0]) - OFF, c = Math.cos(r), n = Math.sin(r), ax = K[0] - (214 * k) * n, ay = K[1] + (214 * k) * c, t = 'translate(' + ax.toFixed(1) + ',' + ay.toFixed(1) + ') rotate(' + (r * 180 / Math.PI).toFixed(2) + ') scale(' + k + ')';
      th.setAttribute('d', A.limbPath([H0, K], [38, 26], [[3, 2]])); F.setAttribute('transform', t); FD.setAttribute('transform', t); sl.setAttribute('d', A.limbPath([[H0[0] - 2, H0[1] + 1], [H0[0] + (K[0] - H0[0]) * .5, H0[1] + (K[1] - H0[1]) * .5]], [46, 37]));
    } };
  }
  // 轮替：手掌面、手背面交替朝前。set(−1…1)
  function plFlip(g, id, x, y, s, top, h) {
    var A = window.Atlas, C = plRow(g, id, x - 62, top, 124, h), G = S('g', null, C), P = S('g', { transform: 'scale(' + s + ')' }, G), B = S('g', { transform: 'scale(-' + s + ',' + s + ')' }, G); A.hand(P, {}).thumb(-34); A.hand(B, { dorsal: 1 }).thumb(-34);
    return function (v) { var w = Math.max(.14, Math.abs(v)); P.style.display = v >= 0 ? '' : 'none'; B.style.display = v < 0 ? '' : 'none'; G.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + w.toFixed(3) + ',1)'); };
  }
  // 小脑背面观：叶片大致平行，向外侧缘散开；水平裂、原裂等几条深沟把它分成小叶
  function plCerebellum(C) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, C), CX = 'var(--cortex)', DK = A.DK, LT = '#fff3ea';
    var U = [[251, 166], [214, 118], [86, 122], [70, 224]], H = [[246, 246], [200, 236], [124, 226], [70, 224]], Lw = [[247, 322], [216, 360], [88, 326], [70, 224]], V = 'M251,166 C256,160 264,160 269,166 C281,210 281,274 273,322 C270,336 265,342 260,342 C255,342 250,336 247,322 C239,274 239,210 251,166 Z';
    function mp(p, m) { return (m ? 520 - p[0] : p[0]).toFixed(1) + ',' + p[1].toFixed(1); } function cv(P, m) { return 'M' + mp(P[0], m) + ' C' + P.slice(1).map(function (p) { return mp(p, m); }).join(' '); }
    function at(P, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]]; }
    // 第 t 条叶片沟：内端沿蚓部排开，外端沿外侧缘散开，中段在两条边界之间过渡
    function leaf(E, t) { var e = at(E, 1 - .46 * t), k = Math.pow(t, .9), w = Math.sin(t * 21) * 1.6; return [[H[0][0] + (E[0][0] - H[0][0]) * t, H[0][1] + (E[0][1] - H[0][1]) * t], [H[1][0] + (E[1][0] - H[1][0]) * k, H[1][1] + (E[1][1] - H[1][1]) * k * .94 + w], [e[0] + 46 - 18 * t, e[1] + (E === U ? -1 : 1) * (2 + 13 * t) + w], [e[0] - 2, e[1]]]; }
    var hemi = [0, 1].map(function (m) { return cv(U, m) + ' C' + mp(Lw[2], m) + ' ' + mp(Lw[1], m) + ' ' + mp(Lw[0], m) + ' C' + mp([239, 274], m) + ' ' + mp([239, 210], m) + ' ' + mp(U[0], m) + ' Z'; });
    // 绒球：在半球外下方露出，和小结相连
    var FL = [['M172,334 C156,328 134,332 126,344 C122,356 134,366 150,365 C166,364 178,354 180,344 C180,338 177,335 172,334 Z', 0], ['M348,334 C364,328 386,332 394,344 C398,356 386,366 370,365 C354,364 342,354 340,344 C340,338 343,335 348,334 Z', 0], ['M244,340 C250,334 270,334 276,340 C280,351 274,364 260,365 C246,364 240,351 244,340 Z', 1]];
    A.line(G, 'M176,346 C202,358 226,359 246,353 M344,346 C318,358 294,359 274,353', A.mx('var(--wm)', 70, DK), 6, 1); A.line(G, 'M176,345 C202,357 226,358 246,352 M344,345 C318,357 294,358 274,352', 'var(--wm)', 3.4, 1);
    FL.forEach(function (f) { var q = A.solid(G, f[0], CX, { ao: 8, rim: 1.6, sw: 1 }); A.line(q.inner, f[1] ? 'M240,346 Q260,352 280,346 M242,354 Q260,360 278,354' : 'M122,344 Q152,334 184,342 M124,352 Q152,342 182,350 M130,360 Q154,352 180,357 M336,342 Q368,334 398,344 M338,350 Q368,342 396,352 M340,357 Q366,352 390,360', DK, 1.2, .5); });
    hemi.forEach(function (d, m) {
      var q = A.solid(G, d, CX, { ao: 26, aoo: .5, rim: 3, sw: 1.2 }), i, a = '', f = '', g2 = '';
      for (i = 1; i < 12; i++) a += cv(leaf(U, i / 12), m) + ' '; for (i = 1; i < 10; i++) a += cv(leaf(Lw, i / 10), m) + ' ';
      f = cv(H, m) + ' ' + cv(leaf(U, 7 / 12), m) + ' ' + cv(leaf(Lw, 5 / 10), m); g2 = cv(leaf(U, 3 / 12), m) + ' ' + cv(leaf(U, 10 / 12), m) + ' ' + cv(leaf(Lw, 8 / 10), m);
      A.soft(q.inner, a, DK, 3.4, .24, 1.2); A.line(q.inner, a, DK, 1.1, .5); A.line(q.inner, a, LT, .9, .26).setAttribute('transform', 'translate(0,1.5)'); A.soft(q.inner, g2, DK, 5, .3, 1.6); A.line(q.inner, g2, DK, 1.6, .7); A.soft(q.inner, f, DK, 8, .44, 2.4); A.line(q.inner, f, DK, 2.5, .85);
    });
    A.shade(G, V, .42, 5); var v = A.solid(G, V, A.mx(CX, 92, DK), { ao: 14, aoo: .5, rim: 2, sw: 1.2 }), s = '', y; for (y = 171; y < 338; y += 7.6) s += 'M238,' + (y - 2).toFixed(1) + ' Q260,' + (y + 5).toFixed(1) + ' 282,' + (y - 2).toFixed(1) + ' '; A.soft(v.inner, s, DK, 3, .26, 1); A.line(v.inner, s, DK, 1.1, .6); A.line(v.inner, s, LT, .8, .26).setAttribute('transform', 'translate(0,1.4)');
    return { hemR: hemi[0], hemL: hemi[1], verm: V, floc: FL.map(function (f) { return f[0]; }) };
  }
  function rTests() {
    var g = L.root;
    title('共济运动检查：越接近目标越抖、指过头、轮替笨拙');
    var cols = ['指鼻试验', '跟膝胫试验', '快速轮替试验'];
    cols.forEach(function (c, i) { var x = 20 + i * 310; S('rect', { x: x, y: 50, width: 300, height: 430, rx: 12, class: 'pc' }, g); T(g, x + 16, 76, c, { 'font-size': 16, class: 't-b' }); T(g, x + 16, 112, '正常', { 'font-size': 13.5, class: 't-b', fill: 'var(--ok)' }); T(g, x + 16, 300, '小脑病变', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' }); });
    S('line', { x1: 36, y1: 282, x2: 924, y2: 282, stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, g);
    function mk(cls, col) { return S('path', { class: 'trail', stroke: col }, g); }
    // 指鼻
    var fn = [0, 1].map(function (k) {
      var y0 = k ? 404 : 212, nose = [236, y0 - 70], start = [58, y0 + 40], arm = plFinger(g, 'fn' + k, y0, k ? 283 : 51, k ? 196 : 230);
      S('circle', { cx: nose[0], cy: nose[1], r: 7, class: 'tgtc' }, g); T(g, nose[0] - 12, nose[1] - 24, '鼻尖', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
      var tr = mk('', k ? 'var(--lesion)' : 'var(--ok)'), dot = S('circle', { r: 4, fill: k ? 'var(--lesion)' : 'var(--ok)' }, g);
      return { arm: arm, nose: nose, start: start, tr: tr, dot: dot, k: k };
    });
    // 跟膝胫
    var hk = [0, 1].map(function (k) {
      var yb = k ? 448 : 250, lg = plHeel(g, 'hk' + k, yb, k ? 283 : 51, k ? 196 : 230);
      T(g, 452, yb + 12, '膝', { 'font-size': 12, 'text-anchor': 'middle', class: 'halo' }); T(g, 562, yb + 12, '踝', { 'font-size': 12, 'text-anchor': 'middle', class: 'halo' });
      var tr = mk('', k ? 'var(--lesion)' : 'var(--ok)'), dot = S('circle', { r: 4, fill: k ? 'var(--lesion)' : 'var(--ok)' }, g);
      return { lg: lg, a: lg.a, b: lg.b, tr: tr, dot: dot, k: k };
    });
    // 轮替
    var rr = [0, 1].map(function (k) {
      var y0 = k ? 400 : 212, x = 640;
      S('line', { x1: x + 136, y1: y0, x2: x + 284, y2: y0, class: 'ax' }, g);
      var tr = mk('', k ? 'var(--lesion)' : 'var(--ok)'), hand = plFlip(g, 'rr' + k, x + 66, y0 + 40, .53, k ? 283 : 51, k ? 196 : 230);
      return { y0: y0, x: x, tr: tr, hand: hand, k: k };
    });
    
    var bx = S('g', null, g);
    S('rect', { x: 20, y: 490, width: 920, height: 40, rx: 10, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, bx);
    T(bx, 36, 515, '辨距不良（指过头或够不着）+ 意向性震颤（越接近目标越抖）+ 轮替运动障碍 → 同侧小脑半球；Holmes 反跳试验也阳性', { 'font-size': 13.5 });
    seq.tick = function (t) {
      var u = t % 5000, f = Math.min(1, u / 3800);
      fn.forEach(function (o) {
        var d = '';
        for (var i = 0; i <= 60; i++) {
          var s = i / 60 * f, e = ease(s), x = lerp(o.start[0], o.nose[0], e), y = lerp(o.start[1], o.nose[1], e) - 40 * Math.sin(Math.PI * e);
          if (o.k) { var amp = 14 * Math.pow(s, 2.2); x += amp * Math.sin(s * 40); y += amp * .6 * Math.cos(s * 37); if (s > .85) x += 26 * Math.sin((s - .85) / .15 * Math.PI); }
          d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
          if (i === 60) { o.dot.setAttribute('cx', x.toFixed(1)); o.dot.setAttribute('cy', y.toFixed(1)); o.arm(x, y); }
        }
        o.tr.setAttribute('d', d);
      });
      hk.forEach(function (o) {
        var d = '';
        for (var i = 0; i <= 60; i++) { var s = i / 60 * f, x = lerp(o.a[0], o.b[0], s), y = lerp(o.a[1], o.b[1], s); if (o.k) { y -= 13 * (1 - Math.cos(s * 23)) * (0.45 + s * .55); x += 7 * Math.sin(s * 17); } d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); if (i === 60) { o.dot.setAttribute('cx', x.toFixed(1)); o.dot.setAttribute('cy', y.toFixed(1)); o.lg.set(x, y); } }
        o.tr.setAttribute('d', d);
      });
      rr.forEach(function (o) {
        var d = '', last = 0;
        for (var i = 0; i <= 120; i++) { var s = i / 120 * f, tt = s * 4.5, ang = o.k ? Math.sin(2 * Math.PI * (tt * .7 + .25 * Math.sin(tt * 3.1))) * (0.55 + .45 * Math.abs(Math.sin(tt * 1.7))) : Math.sin(2 * Math.PI * tt); d += (i ? 'L' : 'M') + (o.x + 136 + 148 * s).toFixed(1) + ',' + (o.y0 - 36 * ang).toFixed(1); last = ang; }
        o.tr.setAttribute('d', d);
        o.hand(last);
      });
    };
  }

  /* ---------- Romberg ---------- */
  function rRom() {
    var g = L.root;
    var F = [{ x: 160, t: '小脑性', c: 'var(--stt)', s1: '睁眼就不稳', s2: '闭眼不明显加重（Romberg 阴性）' }, { x: 480, t: '感觉性', c: 'var(--dcml)', s1: '睁眼能站稳，闭眼摇晃欲倒', s2: 'Romberg 征阳性（后索、周围神经）' }, { x: 800, t: '前庭性', c: 'var(--cn)', s1: '闭眼向患侧（左）倾倒', s2: '伴眩晕、眼震；指鼻试验正常' }];
    F.forEach(function (f, i) { var x = 20 + i * 310; S('rect', { x: x, y: 18, width: 300, height: 444, rx: 12, class: 'pc' }, g); T(g, x + 16, 46, f.t + '共济失调', { 'font-size': 16.5, class: 't-b', fill: f.c }); T(g, f.x, 410, f.s1, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b' }); T(g, f.x, 434, f.s2, { 'font-size': 12.5, 'text-anchor': 'middle' }); S('line', { x1: x + 40, y1: 382, x2: x + 260, y2: 382, class: 'gnd' }, g); });
    var W = F.map(function (f) { return FrontWalker(g, f.x, 382, .95); });
    var state = T(g, 480, 500, '', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    T(g, 480, 524, '双足并拢站立，先睁眼、再闭眼（闭目难立征）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var nyst = S('g', null, g);
    seq.tick = function (t) {
      var u = t % 9000, closed = u > 3000 && u < 8600, tc = closed ? u - 3000 : 0, base = { R: { fx: -9, lift: 0 }, L: { fx: 9, lift: 0 }, aR: { abd: 10, elb: 8 }, aL: { abd: 10, elb: 8 }, eyes: closed ? 'c' : 'o' };
      var r0 = 4 * Math.sin(t / 310) + 2.5 * Math.sin(t / 127);
      var r1 = closed ? Math.min(1, tc / 1500) * 11 * Math.sin(t / 460) + 2 * Math.sin(t / 150) : .7 * Math.sin(t / 400);
      var r2 = closed ? 9 * Math.min(1, tc / 1800) + 1.5 * Math.sin(t / 300) : 1.2 * Math.sin(t / 350);
      [r0, r1, r2].forEach(function (r, i) { var P = Object.assign({}, base); P.rot = r; P.aR = { abd: 10 + Math.max(0, -r) * 1.5, elb: 8 }; P.aL = { abd: 10 + Math.max(0, r) * 1.5, elb: 8 }; W[i](P); });
      state.textContent = closed ? '闭眼' : '睁眼'; state.setAttribute('fill', closed ? 'var(--lesion)' : 'var(--ok)');
    };
  }

  /* ---------- 七种步态 ---------- */
  var GA = {
    hemiplegic: { view: 'front', c: 'var(--mot)', site: '单侧锥体束（上运动神经元）', mark: 'cortex', feat: ['患侧上肢屈曲、内收、旋前，不摆动', '患侧下肢伸直、足下垂内翻', '迈步时骨盆上提，下肢向外划半圈（划圈）'], see: '脑卒中后遗症、脑外伤', dif: '只有一侧：上肢屈曲不摆、下肢伸直划圈。双下肢都僵硬、两膝相碰的是剪刀步态。', why: '下肢伸肌张力高、屈膝屈踝困难，只能提骨盆、向外甩腿避免足尖拖地。' },
    scissor: { view: 'front', c: 'var(--mot)', site: '双侧锥体束', mark: 'cord', feat: ['双下肢强直内收', '两膝相互摩擦，交叉前行如剪刀', '足尖着地，步子小'], see: '脑性瘫痪、遗传性痉挛性截瘫、脊髓压迫或损伤恢复期', dif: '双侧对称，两大腿强烈内收、足尖着地。只有一侧划圈的是偏瘫步态。', why: '双下肢内收肌痉挛，迈步时两腿向中线交叉。' },
    festinating: { view: 'side', c: 'var(--cn)', site: '基底节（黑质-纹状体）', mark: 'basal', feat: ['躯干前倾、屈膝屈髋', '起步困难，小碎步，越走越快，难以止步', '上肢协同摆动消失'], see: '帕金森病、帕金森综合征', dif: '步子小、停不下来，但两脚不分宽。两脚分宽、左右摇晃的是小脑性。', why: '重心前移 + 姿势反射障碍，只能用越来越快的小步追赶重心。' },
    cerebellar: { view: 'front', c: 'var(--stt)', site: '小脑（尤其蚓部）', mark: 'cb', feat: ['两脚分开很宽（宽基）', '左右摇晃、步幅不等、方向偏斜', '睁眼也不稳，不能走直线'], see: '小脑肿瘤、卒中、变性；酒精中毒', dif: '睁眼也不稳，步基增宽，走路向病灶侧偏斜倾倒。上蚓部病变向前倒，下蚓部病变向后倒（p78、p80）。', why: '躯干平衡协调中枢失灵，只能加宽支撑面来防跌倒。' },
    sensory: { view: 'side', c: 'var(--dcml)', site: '脊髓后索 / 深感觉通路', mark: 'post', feat: ['抬腿过高，落地沉重（跺脚、踵步）', '眼睛紧盯地面，有踩棉花感', '闭眼或在暗处明显加重，Romberg 征阳性'], see: '亚急性联合变性、脊髓痨、感觉性周围神经病', dif: '睁眼靠视觉代偿，闭眼、夜间显著加重，闭目难立征阳性。小脑性则睁眼闭眼都不稳。', why: '脚底感受不到落地，只能靠眼睛看、用力跺脚来获得反馈。' },
    steppage: { view: 'side', c: 'var(--org)', site: '腓总神经（周围神经）', mark: 'nerve', feat: ['足下垂（足背屈不能）', '迈步时高抬膝，足尖先着地', '形似跨门槛（鸡步）'], see: '腓总神经麻痹（腓骨小头受压）、L5 神经根病、腓骨肌萎缩症', dif: '单侧多为腓总神经损伤；双侧对称的想腓骨肌萎缩症、多发性神经病。足尖先着地是关键。', why: '胫前肌群瘫痪，足尖下垂，只能把膝抬高防止足尖拖地。' },
    waddling: { view: 'front', c: 'var(--dor)', site: '骨盆带肌（肌肉）', mark: 'muscle', feat: ['行走时骨盆向摆动腿一侧下沉', '躯干左右摇摆如鸭行', '腰椎前凸；蹲起困难，Gowers 征阳性'], see: '进行性肌营养不良（DMD）、多发性肌炎、髋关节脱位', dif: '没有感觉障碍，也没有病理征。骨盆摇摆 + Gowers 征 + CK 升高 → 肌肉病。', why: '臀中肌等髋外展肌无力，单腿支撑时稳不住骨盆。' }
  };
  var POSE = {
    hemiplegic: function (t) {
      var u = frac(t / 2000), R = { fx: -16, lift: 0 }, Lq = { fx: 16, lift: 0 }, ta = 0, le = 0;
      if (u < .46) { var w = u / .46, s1 = Math.sin(Math.PI * w); R.fx = -16 - 38 * s1; R.lift = .16 * s1; ta = -8 * s1; le = 7 * s1; }
      else if (u > .52 && u < .92) { var s2 = Math.sin(Math.PI * (u - .52) / .4); Lq.lift = .75 * s2; ta = 2 * s2; le = -2 * s2; }
      return { tilt: ta, lean: le, R: R, L: Lq, aR: { abd: 6, elb: 120 }, aL: { abd: 9 + 5 * Math.sin(u * 2 * Math.PI), elb: 14 } };
    },
    scissor: function (t) {
      var u = frac(t / 1500), R = { fx: -9, lift: 0, kin: 1 }, Lq = { fx: 9, lift: 0, kin: 1 }, le = 0;
      if (u < .46) { var s1 = Math.sin(Math.PI * u / .46); R.fx = -9 + 24 * s1; R.lift = .28 * s1; le = 3 * s1; }
      else if (u > .5 && u < .96) { var s2 = Math.sin(Math.PI * (u - .5) / .46); Lq.fx = 9 - 24 * s2; Lq.lift = .28 * s2; le = -3 * s2; }
      return { tilt: 0, lean: le, R: R, L: Lq, aR: { abd: 16, elb: 20 }, aL: { abd: 16, elb: 20 } };
    },
    cerebellar: function (t) {
      var n = Math.floor(t / 1600), u = frac(t / 1600), R = { fx: -42 + 12 * Math.sin(n * 2.3), lift: 0 }, Lq = { fx: 42 + 12 * Math.sin(n * 1.7 + 1), lift: 0 };
      if (u < .46) { var s1 = Math.sin(Math.PI * u / .46); R.lift = .55 * s1; R.fx += 16 * Math.sin(n * 3.1) * s1; }
      else if (u > .5 && u < .96) { var s2 = Math.sin(Math.PI * (u - .5) / .46); Lq.lift = .55 * s2; Lq.fx += 16 * Math.sin(n * 2.6) * s2; }
      return { tilt: 3 * Math.sin(t / 300), lean: 8 * Math.sin(t / 430) + 4 * Math.sin(t / 170), dx: 12 * Math.sin(t / 650), R: R, L: Lq, aR: { abd: 30 + 6 * Math.sin(t / 300), elb: 24 }, aL: { abd: 30 + 6 * Math.cos(t / 280), elb: 24 } };
    },
    waddling: function (t) {
      var u = frac(t / 1500), R = { fx: -26, lift: 0 }, Lq = { fx: 26, lift: 0 }, ta = 0, le = 0, dx = 0;
      if (u < .46) { var s1 = Math.sin(Math.PI * u / .46); R.lift = .45 * s1; ta = 10 * s1; le = 11 * s1; dx = 9 * s1; }
      else if (u > .5 && u < .96) { var s2 = Math.sin(Math.PI * (u - .5) / .46); Lq.lift = .45 * s2; ta = -10 * s2; le = -11 * s2; dx = -9 * s2; }
      return { tilt: ta, lean: le, dx: dx, R: R, L: Lq, aR: { abd: 14 + 6 * Math.max(0, -le) / 11, elb: 14 }, aL: { abd: 14 + 6 * Math.max(0, le) / 11, elb: 14 } };
    },
    festinating: function (ph) {
      var F = legCycle(ph, 9, 30, 16, -4, 6), B = legCycle(ph + .5, 9, 30, 16, -4, 6);
      F.h += 10; B.h += 10; F.k += 14; B.k += 14;
      return { lean: 24, head: 8, F: F, B: B, aF: { s: 16, e: 58 }, aB: { s: 12, e: 58 } };
    },
    sensory: function (ph) {
      var u = frac(ph), F = legCycle(u, 26, 84, 6, -14, 10), B = legCycle(u + .5, 26, 84, 6, -14, 10);
      [[F, u], [B, frac(u + .5)]].forEach(function (p) { var v = p[1]; if (v > .86) { var k = (v - .86) / .14; p[0].h = 26 * (1 - k) + 22 * k; p[0].k = 84 * Math.sin(Math.PI * (v - .6) / .4) * (1 - k * k); } });
      return { lean: 10, head: 26, F: F, B: B, aF: { s: 14 * Math.cos(2 * Math.PI * u) * -1 + 8, e: 26 }, aB: { s: 14 * Math.cos(2 * Math.PI * u) + 8, e: 26 } };
    },
    steppage: function (ph) {
      var u = frac(ph), F = legCycle(u, 26, 92, 6, 0, 0), B = legCycle(u + .5, 20, 58, 6, -6, 16);
      if (u >= .6) { F.a = 36; F.h += 10 * Math.sin(Math.PI * (u - .6) / .4); } else if (u < .07) F.a = 30 * (1 - u / .07);
      return { lean: 4, head: 4, F: F, B: B, aF: { s: -16 * Math.cos(2 * Math.PI * u), e: 18 }, aB: { s: 16 * Math.cos(2 * Math.PI * u), e: 18 } };
    }
  };
  function gaitItem(id) {
    var g = L.root, A = GA[id];
    S('rect', { x: 20, y: 18, width: 480, height: 512, rx: 12, class: 'pc' }, g);
    T(g, 36, 44, A.view === 'front' ? '正面观（患者右侧在画面左边）' : '侧面观（向右走）', { 'font-size': 12.5, class: 't-mut' });
    var gy = 462;
    S('line', { x1: 40, y1: gy, x2: 480, y2: gy, class: 'gnd' }, g);
    var dash = S('line', { x1: 40, y1: gy + 10, x2: 480, y2: gy + 10, class: 'gdash' }, g);
    var W = A.view === 'front' ? FrontWalker(g, 260, gy, 1.25) : SideWalker(g, 250, gy, 1.25);
    var stomp = S('path', { class: 'stomp', opacity: 0 }, g);
    var info = S('g', null, g);
    T(info, 520, 50, Sh.item(id).name, { 'font-size': 19, class: 't-b', fill: A.c });
    T(info, 520, 82, '病变部位', { 'font-size': 13, class: 't-mut' });
    T(info, 586, 82, A.site, { 'font-size': 14.5, class: 't-b' });
    var y = bullets(info, 520, 116, A.feat, 410, 14.5);
    T(info, 520, y + 14, '见于', { 'font-size': 13, class: 't-mut' });
    y = Sh.block(info, 560, y + 14, A.see, { size: 14, width: 370 }) + 14;
    S('rect', { x: 516, y: y, width: 270, height: Math.max(120, 520 - y), rx: 10, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, info);
    T(info, 530, y + 24, '为什么会这样走？', { 'font-size': 13.5, class: 't-b', fill: 'var(--stt)' });
    var y2 = Sh.block(info, 530, y + 48, A.why, { size: 13.5, width: 244 }) + 10;
    S('line', { x1: 530, y1: y2 - 12, x2: 772, y2: y2 - 12, stroke: 'var(--tipline)' }, info);
    T(info, 530, y2 + 10, '怎么和相似的步态区分？', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' });
    Sh.block(info, 530, y2 + 34, A.dif, { size: 13.5, width: 244 });
    axis(g, 806, Math.max(y - 4, 300), A.mark);
    seq.ph = 0;
    seq.tick = function (t, dt) {
      if (A.view === 'front') { W(POSE[id](t)); dash.setAttribute('stroke-dashoffset', 0); return; }
      var per = id === 'festinating' ? lerp(1100, 560, Math.min(1, (t % 9000) / 7000)) : id === 'sensory' ? 1700 : 1400;
      if (id === 'festinating' && t % 9000 < 60) seq.ph = 0;
      seq.ph += dt / per;
      var P = POSE[id](seq.ph);
      W(P);
      dash.setAttribute('stroke-dashoffset', (seq.ph * 150).toFixed(1));
      if (id === 'sensory' || id === 'steppage') {
        var v = frac(seq.ph), hit = v < .08, ft = W.foot.Fh;
        if (hit) { var x = ft[0] * 1.25 + 250, yy = gy; stomp.setAttribute('d', 'M' + (x - 26) + ',' + (yy - 4) + ' l-12,-8 M' + (x - 22) + ',' + (yy - 14) + ' l-6,-12 M' + (x + 40) + ',' + (yy - 4) + ' l12,-8'); stomp.setAttribute('opacity', 1 - v / .08); } else stomp.setAttribute('opacity', 0);
      }
    };
  }

  var TABLE = '<h2>三种共济失调鉴别</h2><div class="tw"><table><tr><th></th><th>小脑性</th><th>感觉性</th><th>前庭性</th></tr>' +
    '<tr><td>病变</td><td>小脑半球（同侧肢体）、蚓部（躯干）</td><td>脊髓后索、周围神经深感觉</td><td>内耳前庭、前庭神经、前庭核</td></tr>' +
    '<tr><td>睁眼/闭眼</td><td>睁眼就不稳，闭眼不明显加重</td><td>睁眼可代偿，闭眼加重（Romberg 阳性）</td><td>闭眼加重，向患侧倾倒</td></tr>' +
    '<tr><td>特征体征</td><td>辨距不良、意向性震颤、轮替障碍、吟诗样语言、眼震、肌张力低</td><td>深感觉减退，踩棉花感，跺脚步态</td><td>眩晕、恶心呕吐、眼震，可伴耳鸣耳聋</td></tr>' +
    '<tr><td>指鼻试验</td><td>阳性</td><td>睁眼正常、闭眼不准</td><td>正常</td></tr></table></div>';
  var GT = '<h2>七种步态</h2><div class="tw"><table><tr><th>步态</th><th>病变</th><th>见于</th></tr>' +
    '<tr><td>偏瘫（划圈）</td><td>单侧锥体束</td><td>脑卒中</td></tr><tr><td>剪刀</td><td>双侧锥体束</td><td>脑瘫、痉挛性截瘫</td></tr>' +
    '<tr><td>慌张</td><td>黑质-纹状体</td><td>帕金森病</td></tr><tr><td>醉汉（宽基）</td><td>小脑</td><td>小脑病变、酒精中毒</td></tr>' +
    '<tr><td>感觉性共济失调（踵步）</td><td>脊髓后索</td><td>亚急性联合变性、脊髓痨</td></tr><tr><td>跨阈（垂足）</td><td>腓总神经</td><td>腓总神经麻痹</td></tr>' +
    '<tr><td>摇摆（鸭步）</td><td>骨盆带肌</td><td>进行性肌营养不良</td></tr></table></div>';
  function nameOf(id) { return ITEMS.filter(function (i) { return i.id === id; })[0].name; }
  function gaitHtml(id) { var A = GA[id]; return '<h2>' + nameOf(id) + '</h2><p><b>病变部位：</b>' + A.site + '</p><ul>' + A.feat.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p><b>见于：</b>' + A.see + '</p><div class="box tip"><b class="t">为什么</b>' + A.why + '</div><div class="box warn"><b class="t">怎么和相似的步态区分</b>' + A.dif + '</div>'; }
  var HTML = {
    cerebellum: '<h2>小脑的分区与症状</h2><div class="tw"><table><tr><th>部位</th><th>功能</th><th>病变表现</th></tr>' +
      '<tr><td>小脑半球</td><td>同侧肢体协调</td><td>同侧肢体共济失调：辨距不良、意向性震颤、轮替障碍；肌张力低；眼震；吟诗样（爆发性）语言</td></tr>' +
      '<tr><td>蚓部</td><td>躯干平衡</td><td>躯干共济失调：站立、坐位不稳，醉汉步态</td></tr>' +
      '<tr><td>绒球小结叶</td><td>平衡、眼动（与前庭联系）</td><td>平衡障碍、眼球震颤</td></tr></table></div>' +
      '<div class="box warn"><b class="t">易错</b>小脑病变体征在<b>同侧</b>（齿状核 → 红核、丘脑的交叉 + 皮质脊髓束的再交叉）。小脑性共济失调睁眼时就不稳，Romberg 征一般阴性。</div>',
    tests: '<h2>共济运动检查</h2><ul><li><b>指鼻试验</b>：小脑病变 → 指鼻不准（辨距不良）、越接近鼻尖越抖（意向性震颤）；感觉性共济失调睁眼正常、闭眼不准</li>' +
      '<li><b>跟膝胫试验</b>：抬腿把足跟放在对侧膝盖，沿胫骨下滑；小脑病变 → 摇晃不稳、偏离</li>' +
      '<li><b>快速轮替试验</b>：手掌手背快速交替；小脑病变 → 笨拙、节律不匀（轮替运动障碍）</li>' +
      '<li><b>反跳试验（Holmes）</b>：屈肘对抗阻力，突然松开 → 小脑病变者收不住，打到自己</li></ul>',
    romberg: TABLE + '<div class="box tip"><b class="t">一招分三家</b>Romberg 征（闭目难立征）阳性 = 闭眼后明显加重 → 深感觉障碍；小脑性睁眼就不稳；前庭性闭眼向患侧倾倒、伴眩晕眼震。</div>',
    hemiplegic: gaitHtml('hemiplegic'), scissor: gaitHtml('scissor'), festinating: gaitHtml('festinating'), cerebellar: gaitHtml('cerebellar'), sensory: gaitHtml('sensory'), steppage: gaitHtml('steppage'), waddling: gaitHtml('waddling') + '<p>Gowers 征的动画见 <a href="muscle.html#dmd">肌肉疾病页</a>。</p>'
  };
  Sh.mount({
    title: '共济失调与步态异常',
    sub: '小脑分区与同侧体征；指鼻、跟膝胫、轮替检查；Romberg 征区分小脑性、感觉性、前庭性；七种典型步态的行走动画与病变定位',
    items: ITEMS, defaultId: 'romberg', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); },
    render: render, quiz: QUIZ, table: GT + TABLE, tableName: '步态与共济失调'
  });
})();
