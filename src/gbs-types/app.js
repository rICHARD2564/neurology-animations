(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)';
  var AX = '#e9d6a6', MY = '#cfd8e3';
  var ITEMS = [
    { id: 'types', name: '吉兰-巴雷综合征：六个亚型攻击不同部位', short: '六个亚型', group: '吉兰-巴雷综合征', cap: '自身免疫性多发性神经根神经病；前驱感染后急性对称性弛缓性瘫痪，2 周左右达峰，几乎都在 4 周内', tourMs: 12000 },
    { id: 'aidp', name: 'AIDP（经典型）：病程与表现', short: 'AIDP', group: '吉兰-巴雷综合征', cap: '最常见；肢体对称性弛缓性无力，常从双下肢开始；双侧面瘫最常见；感觉障碍轻', tourMs: 11000 },
    { id: 'axon', name: 'AMAN 与 AMSAN：轴索型', short: 'AMAN 与 AMSAN', group: '吉兰-巴雷综合征', cap: '脱髓鞘：潜伏期延长、传导速度减慢；轴索损害：波幅下降；AMSAN 感觉神经也受累', tourMs: 11000 },
    { id: 'mfs', name: '米勒-费希尔综合征（MFS）', short: 'MFS', group: '吉兰-巴雷综合征', cap: '眼外肌麻痹、共济失调、腱反射消失；多以复视起病，肌力正常或轻度减退；抗 GQ1b 抗体多阳性', tourMs: 11000 },
    { id: 'csf', name: '脑脊液与诊断：哪些表现不支持 GBS', short: '诊断与鉴别', group: '吉兰-巴雷综合征', cap: '蛋白-细胞分离：数天内蛋白可正常，2–4 周升高；明确感觉平面、持久括约肌障碍不支持 GBS', tourMs: 11000 },
    { id: 'tx', name: '治疗：IVIg 或血浆置换，不用激素', short: 'GBS 治疗', group: '吉兰-巴雷综合征', cap: 'IVIg 0.4 g/(kg·d) 连用 3–5 天，或血浆置换；呼吸肌麻痹是主要死因，要尽早插管', tourMs: 11000 },
    { id: 'mg', name: '重症肌无力：慎用药、血浆置换与胸腺', short: 'MG 慎用药', group: '重症肌无力', cap: '禁用或慎用氨基糖苷类、喹诺酮类、大环内酯类和硫酸镁；伴胸腺瘤须手术切除', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { types: rTypes, aidp: rAidp, axon: rAxon, mfs: rMfs, csf: rCsf, tx: rTx, mg: rMg };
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
  // 有髓纤维：轴索 + 髓鞘
  function fiber(g, x1, x2, y, o) {
    o = o || {};
    var ax = S('path', { d: 'M' + x1 + ',' + y + ' L' + x2 + ',' + y, stroke: AX, 'stroke-width': 3.2, fill: 'none', 'stroke-dasharray': o.broken ? '60 16 400' : null }, g), my = [];
    for (var x = x1 + 12; x + 26 <= x2 - 6; x += 34) {
      if (o.gaps && (Math.round((x - x1) / 34) % 3 === 1)) continue;
      my.push(S('rect', { x: x, y: y - 7, width: 26, height: 14, rx: 7, fill: MY, stroke: '#8a98aa', 'stroke-width': 1, opacity: .92 }, g));
    }
    return { ax: ax, my: my };
  }
  // 复合肌肉动作电位
  function cmap(g, x, y, lat, amp, wid, color) {
    var d = 'M' + x + ',' + y + ' L' + (x + lat) + ',' + y;
    d += ' C' + (x + lat + wid * .25) + ',' + (y - amp) + ' ' + (x + lat + wid * .45) + ',' + (y - amp) + ' ' + (x + lat + wid * .5) + ',' + y;
    d += ' C' + (x + lat + wid * .6) + ',' + (y + amp * .55) + ' ' + (x + lat + wid * .85) + ',' + (y + amp * .4) + ' ' + (x + lat + wid) + ',' + y + ' L' + (x + 200) + ',' + y;
    return S('path', { d: d, fill: 'none', stroke: color || INK, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
  }

  /* ---------- 六个亚型 ---------- */
  /* ---------- 脊髓横断面（小图）：白质、蝴蝶形灰质、前正中裂、后索。后方在上 ---------- */
  function plCordAx(g, cx, cy, rx, ry) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat', transform: 'translate(' + cx + ',' + cy + ') scale(' + (rx / 48).toFixed(3) + ',' + (ry / 35).toFixed(3) + ')' }, g), H = 'M0,-6 C6,-7 11,-12 14,-20 C16,-28 23,-30 25,-26 C27,-20 21,-12 18,-5 C17,0 23,4 27,10 C30,18 24,25 16,23 C9,21 7,13 5,6 C3,3 1,2 0,2 Z';
    var c = A.solid(G, 'M0,-33 C4,-30 10,-34 22,-33 C40,-30 48,-14 47,2 C46,20 32,34 12,35 C6,35 2,32 0,26 C-2,32 -6,35 -12,35 C-32,34 -46,20 -47,2 C-48,-14 -40,-30 -22,-33 C-10,-34 -4,-30 0,-33 Z', 'var(--wm)', { ao: 12, rim: 2.2, sw: 1.3 }); [H, H.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (q, a, b) { return (-a) + ',' + b; })].forEach(function (d) { A.solid(c.inner, d, 'var(--gm)', { ao: 6, rim: 1.2, sw: .8, edge: mx('var(--gm)', 50, DK) }); }); S('ellipse', { cx: 0, cy: -2, rx: 2, ry: 1.7, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': .7 }, c.inner); A.line(c.inner, 'M0,-33 V-10', DK, .9, .4); return G;
  }
  function rTypes() {
    var g = L.root;
    title('吉兰-巴雷综合征：六个亚型，攻击的部位不同');
    panel(20, 48, 450, 484, '周围神经的三种纤维与脑神经', MUT);
    var d = S('g', null, g);
    plCordAx(d, 84, 262, 48, 40);
    lbl(d, 84, 322, '脊髓', MUT, 'middle', 12, 600);
    // 感觉纤维
    S('path', { d: 'M100,240 C120,214 140,196 160,192', fill: 'none', stroke: AX, 'stroke-width': 3 }, d);
    S('ellipse', { cx: 168, cy: 192, rx: 14, ry: 10, fill: '#c9a5e8', stroke: '#8d6bb3' }, d); lbl(d, 168, 176, '后根神经节', MUT, 'middle', 11, 600);
    var fs = fiber(d, 182, 408, 192);
    (function () { var A = window.Atlas, G = S('g', { class: 'flat' }, d); A.solid(G, 'M408,192 H446 V212 H408 Z', 'var(--fat)', { ao: 4, rim: 0, sw: .8 }); A.line(G, 'M411,197 a3.4,3 0 1 0 6.8,0 a3.4,3 0 1 0 -6.8,0 M420,199 a3.4,3 0 1 0 6.8,0 a3.4,3 0 1 0 -6.8,0 M430,197 a3.4,3 0 1 0 6.8,0 a3.4,3 0 1 0 -6.8,0 M415,205 a3.4,3 0 1 0 6.8,0 a3.4,3 0 1 0 -6.8,0 M425,206 a3.4,3 0 1 0 6.8,0 a3.4,3 0 1 0 -6.8,0 M435,205 a3.4,3 0 1 0 6.8,0 a3.4,3 0 1 0 -6.8,0', A.mx('var(--fat)', 56, A.DK), .8, .8); A.solid(G, 'M408,178 H446 V192 Q441,196 436,192 T427,192 T418,192 T408,192 Z', A.mx('var(--skin2)', 78, 'var(--blood)'), { ao: 4, rim: 0, sw: .8 }); A.solid(G, 'M408,172 Q418,169 427,172 T446,172 V178 Q441,181 436,178 T427,178 T418,178 T408,178 Z', 'var(--skin)', { ao: 2, rim: .8, sw: .8 }); })(); lbl(d, 427, 226, '皮肤', MUT, 'middle', 11, 600);
    // 自主神经
    var aut = S('path', { d: 'M104,258 C140,258 160,262 190,262 L404,262', fill: 'none', stroke: AX, 'stroke-width': 2, 'stroke-dasharray': '5 4' }, d);
    window.Atlas.icon(d, 427, 260, 'heart', 40); lbl(d, 427, 292, '内脏', MUT, 'middle', 11, 600);
    // 运动纤维
    S('path', { d: 'M98,284 C120,306 140,328 168,332', fill: 'none', stroke: AX, 'stroke-width': 3 }, d);
    var fm = fiber(d, 168, 404, 332);
    (function () { var A = window.Atlas, M = A.solid(S('g', { class: 'flat' }, d), 'M400,331 C408,330 412,320 428,318 C444,320 448,330 456,331 L456,334 C448,335 444,345 428,347 C412,345 408,335 400,334 Z', 'var(--musc)', { ao: 7, aoo: .5, rim: 1.8, sw: 1 }); A.line(M.inner, 'M400,332 C414,326 442,326 456,332 M400,333 C414,340 442,340 456,333 M404,332.500 H452 M406,331 C416,322 440,322 450,331 M406,334 C416,344 440,344 450,334', A.mx('var(--musc)', 56, A.DK), .9, .6); A.line(M.inner, 'M398,332.500 H407 M449,332.500 H458', '#e8ddca', 4, .9); })(); lbl(d, 428, 360, '肌肉', MUT, 'middle', 11, 600);
    lbl(d, 290, 178, '感觉纤维', MUT, 'middle', 12, 600); lbl(d, 290, 250, '自主神经纤维', MUT, 'middle', 12, 600); lbl(d, 290, 318, '运动纤维', MUT, 'middle', 12, 600);
    // 脑神经与眼
    (function () { var A = window.Atlas, G = S('g', { class: 'flat' }, d), B = A.solid(G, 'M66,80 C78,76 92,78 97,88 C99,92 100,94 104,96 C116,102 118,120 108,129 C104,133 99,134 97,138 C94,146 94,154 92,164 L74,164 C73,150 70,138 65,128 C59,114 58,92 66,80 Z', 'var(--wm)', { ao: 9, aoo: .5, rim: 2, sw: 1.2 }); A.line(B.inner, 'M97,95 C90,98 84,98 78,96 M96,134 C90,131 84,131 79,133 M104,100 C98,108 98,120 104,128 M110,104 C104,112 104,118 109,125 M92,140 C90,148 89,156 88,164', A.mx('var(--wm)', 56, A.DK), 1.2, .6); })(); lbl(d, 60, 118, '脑干', MUT, 'end', 12, 600);
    var cn = S('path', { d: 'M112,112 L360,112', fill: 'none', stroke: AX, 'stroke-width': 3 }, d);
    lbl(d, 240, 104, '脑神经（Ⅲ、Ⅳ、Ⅵ 等）', MUT, 'middle', 12, 600);
    window.Atlas.eyeball(d, 394, 112, 25, 1);
    lbl(d, 392, 146, '眼外肌', MUT, 'middle', 11, 600);
    // 图例
    var lg = S('g', null, g);
    S('rect', { x: 40, y: 398, width: 26, height: 14, rx: 7, fill: MY, stroke: '#8a98aa' }, lg); lbl(lg, 74, 410, '髓鞘', MUT, 'start', 12, 600);
    S('path', { d: 'M126,405 L156,405', stroke: AX, 'stroke-width': 3.2 }, lg); lbl(lg, 164, 410, '轴索', MUT, 'start', 12, 600);
    var now = lbl(g, 40, 450, '', LES, 'start', 15);
    var nowd = lbl(g, 40, 476, '', INK, 'start', 13, 600);
    lbl(g, 40, 512, '红色：该亚型主要受累的部位', MUT, 'start', 12, 600);
    panel(486, 48, 454, 484, '六个亚型（教材 p345）', MUT);
    var cards = [
      ['AIDP', '急性炎性脱髓鞘性多发性神经根神经病', '最常见（经典型）：节段性脱髓鞘', LES],
      ['AMAN', '急性运动轴突性神经病', '运动纤维轴索；儿童多见，空肠弯曲菌', ORG],
      ['AMSAN', '急性运动感觉轴突性神经病', '运动 + 感觉纤维轴索变性', ORG],
      ['MFS', '米勒-费希尔综合征', '眼外肌麻痹、共济失调、腱反射消失', PUR],
      ['APN', '急性泛自主神经病', '自主神经', BLUE],
      ['ASN', '急性感觉神经病', '感觉神经', GRN]
    ];
    var cg = [], rects = [];
    cards.forEach(function (c, i) {
      var gg = G(g), y = 84 + i * 74;
      rects.push(card(gg, 500, y, 426, 66));
      lbl(gg, 516, y + 26, c[0], c[3], 'start', 16);
      lbl(gg, 586, y + 26, c[1], INK, 'start', 12.5);
      lbl(gg, 516, y + 50, c[2], MUT, 'start', 12.5, 600);
      cg.push(gg);
    });
    var desc = ['髓鞘（运动、感觉纤维都有）', '运动纤维的轴索', '运动和感觉纤维的轴索', '眼外肌的脑神经 + 共济失调', '自主神经纤维', '感觉纤维'];
    function hl(k) {
      fs.my.concat(fm.my).forEach(function (m) { m.setAttribute('fill', k === 0 ? LES : MY); });
      fm.ax.setAttribute('stroke', k === 1 || k === 2 ? LES : AX);
      fs.ax.setAttribute('stroke', k === 2 || k === 5 ? LES : AX);
      aut.setAttribute('stroke', k === 4 ? LES : AX);
      cn.setAttribute('stroke', k === 3 ? LES : AX);
      rects.forEach(function (r, i) { r.setAttribute('stroke', i === k ? cards[i][3] : 'var(--line)'); r.setAttribute('stroke-width', i === k ? 2.4 : 1.2); });
      now.textContent = cards[k][0] + '：' + cards[k][1]; now.style.fill = cards[k][3];
      nowd.textContent = '主要受累：' + desc[k];
    }
    seq.k = -1;
    seq.tick = function (t) {
      seqIn(cg, t, 100, 150);
      var k = t < 1100 ? 0 : Math.floor((t - 1100) / 1400) % 6;
      if (k !== seq.k) { seq.k = k; hl(k); }
    };
  }

  /* ---------- AIDP ---------- */
  function rAidp() {
    var g = L.root;
    title('AIDP（经典型 GBS）：病程与表现');
    panel(20, 48, 360, 484, '表现在哪里', MUT);
    var b = Body.create(g, { x: 80, y: 64, s: .98 });
    b.reset(true);
    var fl = G(g);
    H.path(fl, 'M262,116 L300,96', { stroke: PUR, sw: 1.3, dash: '3 3' }); lbl(fl, 304, 92, '双侧面瘫', PUR, 'start', 12.5);
    H.path(fl, 'M80,310 L52,330', { stroke: BLUE, sw: 1.3, dash: '3 3' }); lbl(fl, 34, 346, '手套', BLUE, 'start', 12);
    H.path(fl, 'M140,500 L60,500', { stroke: BLUE, sw: 1.3, dash: '3 3' }); lbl(fl, 34, 490, '袜套', BLUE, 'start', 12);
    panel(396, 48, 544, 230, '病程（教材 p345–346）', MUT);
    var cx0 = 420, cw = 500, cy0 = 252, ch = 150;
    var fx = function (d) { return cx0 + d / 56 * cw; };
    H.path(g, 'M' + cx0 + ',' + cy0 + ' L' + (cx0 + cw) + ',' + cy0, { stroke: MUT, sw: 1.4, arrow: true });
    [[-28, '前驱感染'], [0, '起病'], [14, '2 周'], [28, '4 周'], [42, '6 周']].forEach(function (m) { var x = cx0 + (m[0] + 28) / 84 * cw; S('path', { d: 'M' + x + ',' + cy0 + ' l0,5', stroke: MUT }, g); lbl(g, x, cy0 + 20, m[1], MUT, 'middle', 11.5, 600); });
    var px = function (d) { return cx0 + (d + 28) / 84 * cw; };
    S('rect', { x: px(-28), y: cy0 - 26, width: px(0) - px(-28), height: 18, rx: 9, fill: ORG, opacity: .55 }, g);
    lbl(g, (px(-28) + px(0)) / 2, cy0 - 13, '4 周内呼吸道、胃肠道感染或疫苗', '#fff', 'middle', 11);
    var cv = S('path', { d: '', fill: 'none', stroke: LES, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    lbl(g, px(14), cy0 - ch + 6, '多在 2 周左右达高峰', LES, 'middle', 12.5);
    S('rect', { x: px(0), y: cy0 - ch - 4, width: px(28) - px(0), height: ch - 30, fill: LES, opacity: .06 }, g);
    lbl(g, px(34), cy0 - ch + 4, '几乎都在 4 周内达峰', MUT, 'start', 11.5, 600);
    lbl(g, px(34), cy0 - ch + 20, '单相、自限，可有短暂波动', MUT, 'start', 11.5, 600);
    panel(396, 290, 544, 242, '查体与伴随症状', MUT);
    var notes = [
      ['肢体无力（核心）', '对称性弛缓性肌无力，常从双下肢开始，可累及躯干、脑神经；重者累及肋间肌和膈肌致呼吸麻痹；腱反射减弱或消失', LES, 'motor'],
      ['脑神经', '双侧面神经麻痹最常见，其次舌咽、迷走神经', PUR, 'face'],
      ['感觉', '相对轻，手套-袜套样分布，也可没有；腓肠肌压痛较常见', BLUE, 'pt'],
      ['自主神经', '皮肤潮红、出汗多、心动过速、心律失常、直立性低血压、尿便障碍', ORG, 'aut']
    ];
    var ns = [];
    notes.forEach(function (n, i) {
      var gg = G(g), y = 342 + i * 48;
      lbl(gg, 412, y, n[0], n[2], 'start', 13.5);
      blk(gg, 540, y, n[1], 12.5, 386);
      ns.push(gg);
    });
    seq.tick = function (t) {
      var u = Math.min(1, Math.max(0, (t - 300) / 2600)), pts = [];
      for (var i = 0; i <= 80; i++) { var v = i / 80; if (v > u) break; var dd = v * 56, y; y = dd < 14 ? cy0 - 6 - (ch - 34) * Math.sin(dd / 14 * Math.PI / 2) : dd < 24 ? cy0 - ch + 28 : cy0 - ch + 28 + (dd - 24) / 32 * (ch - 50); pts.push(px(dd).toFixed(1) + ',' + y.toFixed(1)); }
      if (pts.length > 1) cv.setAttribute('d', 'M' + pts.join(' L'));
      var f = Math.min(1, Math.max(0, (t - 300) / 2600));
      b.set('lmn', ['legR', 'legL'], Math.min(1, f * 2.5), 0); b.set('lmn', ['trunkR', 'trunkL'], Math.max(0, Math.min(.8, (f - .35) * 2.5)), 0); b.set('lmn', ['armR', 'armL'], Math.max(0, Math.min(1, (f - .5) * 2.5)), 0);
      var fo = t > 3200; if (fo !== seq.faceOn) { seq.faceOn = fo; b.face('R', fo ? 'peri' : null, true); b.face('L', fo ? 'peri' : null, true); if (fo && !seq.fl) { seq.fl = 1; Sh.fade(fl, 1, 400); } }
      if (t > 3800 && !seq.pt) { seq.pt = 1; b.set('pt', ['handR', 'handL', 'footR', 'footL'], .8); }
      seqIn(ns, t, 1200, 700);
    };
  }

  /* ---------- 轴索型与电生理 ---------- */
  function rAxon() {
    var g = L.root;
    title('电生理看病变：脱髓鞘还是轴索损害');
    panel(20, 48, 520, 484, '运动神经传导（刺激 → 肌肉记录）', MUT);
    var rows = [
      ['正常', {}, 30, 46, 40, OK, '潜伏期、波幅正常'],
      ['脱髓鞘（AIDP）', { gaps: true }, 74, 30, 70, BLUE, '潜伏期延长、传导速度减慢，波形离散；可有传导阻滞、F 波异常'],
      ['轴索损害（AMAN、AMSAN）', { broken: true }, 30, 14, 40, LES, '潜伏期基本正常，波幅明显下降']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 112 + i * 140;
      lbl(gg, 36, y - 18, r[0], r[5], 'start', 14.5);
      S('path', { d: 'M40,' + (y + 22) + ' l10,-14 l0,10 l10,-14', fill: 'none', stroke: ORG, 'stroke-width': 2 }, gg);
      fiber(gg, 64, 290, y + 18, r[1]);
      if (r[1].broken) S('path', { d: 'M138,' + (y + 8) + ' l10,20 M150,' + (y + 8) + ' l-10,20', stroke: LES, 'stroke-width': 2.4 }, gg);
      S('ellipse', { cx: 306, cy: y + 18, rx: 14, ry: 9, fill: '#c0504d' }, gg);
      S('path', { d: 'M330,' + (y + 52) + ' L520,' + (y + 52), stroke: 'var(--line)' }, gg);
      cmap(gg, 330, y + 52, r[2], r[3], r[4], r[5]);
      if (i) cmap(S('g', { opacity: .25 }, gg), 330, y + 52, 30, 46, 40, OK);
      blk(gg, 36, y + 64, r[6], 12.5, 280);
      els.push(gg);
    });
    var ax = G(g);
    lbl(ax, 426, 522, '浅绿虚影为正常波形', MUT, 'middle', 11.5, 600);
    els.push(ax);
    panel(556, 48, 384, 484, 'AMAN 与 AMSAN（p347）', ORG);
    var c1 = G(g);
    card(c1, 570, 82, 356, 238, { stroke: ORG });
    lbl(c1, 584, 106, 'AMAN 急性运动轴突性神经病', ORG, 'start', 14);
    bul(c1, 584, 132, ['儿童更常见，国内夏秋多发', '前驱腹泻、上呼吸道感染，以空肠弯曲菌多见', '急性起病，2 周内达峰，少数 24～48 小时', '对称性肢体无力，可有运动性脑神经受累，重者呼吸肌无力', '无明显感觉异常，自主神经障碍无或轻', '抗 GM1、GD1a 抗体；近乎纯运动神经轴索损害'], 12.5, 330, 3);
    var c2 = G(g);
    card(c2, 570, 332, 356, 186, { stroke: 'var(--line)' });
    lbl(c2, 584, 356, 'AMSAN 急性运动感觉轴突性神经病', ORG, 'start', 14);
    bul(c2, 584, 382, ['运动和感觉纤维轴索变性', '有感觉障碍，部分有感觉性共济失调', '常有自主神经功能障碍', '感觉神经动作电位波幅下降或引不出'], 12.5, 330, 3);
    seq.tick = function (t) { seqIn(els, t, 100, 700); seqIn([c1, c2], t, 2300, 700); };
  }

  /* ---------- MFS ---------- */
  function rMfs() {
    var g = L.root;
    title('米勒-费希尔综合征（MFS）：三大主症');
    panel(20, 48, 520, 484, '三大主症；四肢肌力正常或仅轻度减退（与 AIDP 不同）', PUR);
    var b = Body.create(g, { x: 160, y: 80, s: .9 });
    b.reset(true);
    var tags = [];
    function tag(x, y, s, d, tx, ty) { var gg = G(g); H.rr(gg, x, y, 150, 54, { fill: 'var(--pan)', stroke: PUR, sw: 1.8, rx: 9 }); lbl(gg, x + 75, y + 22, s, PUR, 'middle', 14); lbl(gg, x + 75, y + 42, d, MUT, 'middle', 11.5, 600); H.path(gg, 'M' + (x + (tx < x ? 0 : 150)) + ',' + (y + 27) + ' L' + tx + ',' + ty, { stroke: PUR, sw: 1.4, dash: '4 3' }); tags.push(gg); }
    tag(34, 100, '① 眼外肌麻痹', '多以复视起病', 252, 126);
    tag(374, 236, '② 共济失调', '躯干或肢体', 330, 290);
    tag(34, 390, '③ 腱反射消失', '减弱或消失', 238, 392);
    var hm = G(g);
    S('path', { d: 'M196,360 L226,384', stroke: '#9aa4b2', 'stroke-width': 4, 'stroke-linecap': 'round' }, hm);
    S('rect', { x: 186, y: 350, width: 24, height: 12, rx: 3, fill: '#c9ced6', transform: 'rotate(38 198 356)' }, hm);
    lbl(hm, 240, 376, '×', LES, 'start', 18);
    tags.push(hm);
    panel(556, 48, 384, 484, '要点（教材 p347–348）', PUR);
    var r1 = G(g);
    bul(r1, 572, 100, ['任何年龄、季节；前驱腹泻、呼吸道感染，空肠弯曲菌常见', '急性起病，数天至数周达峰', '对称或不对称眼外肌麻痹，重者眼球固定；部分眼睑下垂，少数瞳孔散大，但对光反射多正常', '可有吞咽、面肌无力，四肢远端和面部麻木'], 12.5, 352, 6);
    var r2 = G(g);
    card(r2, 570, 316, 356, 98, { stroke: PUR });
    lbl(r2, 584, 340, '检查', PUR, 'start', 13.5);
    blk(r2, 584, 364, '脑脊液蛋白-细胞分离；血清 GQ1b、GT1a 抗体多阳性；运动传导和肌电图一般正常', 12.5, 330);
    var r3 = G(g);
    blk(r3, 572, 438, '诊断：三大主症（有的只有两项）+ 蛋白-细胞分离 + 自限病程', 12.5, 352, INK, 700);
    blk(r3, 572, 480, '鉴别：Bickerstaff 脑干脑炎、脑干梗死或出血、NMOSD、MS、重症肌无力', 12.5, 352, MUT, 600);
    seq.tick = function (t) {
      if (t > 300 && !seq.e) { seq.e = 1; b.eye('R', { ptosis: .45, dx: 0 }); b.eye('L', { ptosis: .3, dx: 0 }); }
      if (t > 1100 && !seq.a) { seq.a = 1; b.ataxia('R', true); b.ataxia('L', true); }
      seqIn(tags, t, 300, 700);
      seqIn([r1, r2, r3], t, 1600, 700);
    };
  }

  /* ---------- 脑脊液与诊断 ---------- */
  function rCsf() {
    var g = L.root;
    title('脑脊液与诊断：哪些表现不支持 GBS');
    panel(20, 48, 450, 484, '脑脊液蛋白-细胞分离（p346）', MUT);
    var x0 = 70, y0 = 420, w = 370, h = 270;
    var fx = function (wk) { return x0 + wk / 6 * w; }, fy = function (v) { return y0 - v * h; };
    H.path(g, 'M' + x0 + ',' + y0 + ' L' + (x0 + w + 10) + ',' + y0, { stroke: MUT, sw: 1.4, arrow: true });
    H.path(g, 'M' + x0 + ',' + y0 + ' L' + x0 + ',' + (y0 - h - 16), { stroke: MUT, sw: 1.4, arrow: true });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (wk) { lbl(g, fx(wk), y0 + 20, wk ? '第 ' + wk + ' 周' : '起病', MUT, 'middle', 11, 600); });
    S('rect', { x: fx(2), y: y0 - h, width: fx(4) - fx(2), height: h, fill: OK, opacity: .07 }, g);
    lbl(g, (fx(2) + fx(4)) / 2, y0 - h + 14, '2～4 周蛋白升高', OK, 'middle', 12.5);
    var pc = S('path', { d: '', fill: 'none', stroke: LES, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g);
    var cc = S('path', { d: '', fill: 'none', stroke: BLUE, 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-dasharray': '8 5' }, g);
    var lg = G(g);
    lbl(lg, fx(4.4), fy(.8), '蛋白', LES, 'start', 13.5); lbl(lg, fx(4.4), fy(.8) + 18, '多 <1.0 g/L', MUT, 'start', 11.5, 600);
    lbl(lg, fx(4.4), fy(.12) - 6, '白细胞 <10×10⁶/L', BLUE, 'start', 12.5);
    lbl(lg, fx(.2), fy(.32), '发病数天内', MUT, 'start', 11.5, 600); lbl(lg, fx(.2), fy(.32) + 16, '蛋白多正常', MUT, 'start', 11.5, 600);
    lbl(lg, 40, 472, '糖、氯化物正常；部分可见寡克隆区带（非特征性）', MUT, 'start', 12, 600);
    lbl(lg, 40, 500, '早期腰穿蛋白正常，不能排除 GBS', LES, 'start', 13);
    panel(486, 48, 454, 484, '诊断标准与“红旗”（p346）', MUT);
    var d1 = G(g);
    lbl(d1, 502, 100, '支持 GBS', OK, 'start', 14);
    bul(d1, 502, 124, ['前驱感染，急性起病，2～4 周内达峰', '对称性肢体和脑神经支配肌无力，腱反射减弱或消失', '可伴轻度感觉异常和自主神经障碍', '脑脊液蛋白-细胞分离；电生理脱髓鞘改变；病程自限'], 12.5, 420, 3);
    var d2 = G(g);
    card(d2, 500, 262, 426, 184, { stroke: LES, fill: 'color-mix(in srgb,var(--lesion) 8%,var(--pan))' });
    lbl(d2, 514, 286, '出现这些，一般不支持 GBS', LES, 'start', 14);
    bul(d2, 514, 310, ['肢体无力持续进展超过 8 周，或不对称', '以膀胱或直肠功能障碍为首发，或持久的括约肌障碍', '脑脊液单核细胞 >50×10⁶/L，或出现分叶核白细胞', '存在明确的感觉平面'], 12.5, 400, 4);
    var d3 = G(g);
    blk(d3, 502, 470, 'A-CIDP：4 周内达峰并好转，之后再加重、8 周后仍进展或复发；对激素反应较好', 12.5, 420, MUT, 600);
    seq.tick = function (t) {
      var u = Math.min(1, Math.max(0, (t - 300) / 2400)), p1 = [], p2 = [];
      for (var i = 0; i <= 60; i++) { var v = i / 60; if (v > u) break; var wk = v * 6; var pv = wk < .6 ? .14 : wk < 4 ? .14 + .62 * Sh.ease((wk - .6) / 3.4) : .76 - .06 * (wk - 4) / 2; p1.push(fx(wk).toFixed(1) + ',' + fy(pv).toFixed(1)); p2.push(fx(wk).toFixed(1) + ',' + fy(.1).toFixed(1)); }
      if (p1.length > 1) { pc.setAttribute('d', 'M' + p1.join(' L')); cc.setAttribute('d', 'M' + p2.join(' L')); }
      if (t > 2500 && !lg.__on) { lg.__on = 1; Sh.fade(lg, 1, 400); }
      seqIn([d1, d2, d3], t, 800, 800);
    };
  }

  /* ---------- 治疗 ---------- */
  function rTx() {
    var g = L.root;
    title('GBS 的治疗：IVIg 或血浆置换，警惕呼吸肌麻痹');
    var cols = [
      ['静脉注射大剂量免疫球蛋白（IVIg）', OK, ['成人 0.4 g/(kg·d)，连用 3～5 天', '竞争性阻止抗原与淋巴细胞表面受体结合', '禁用：免疫球蛋白过敏、先天性 IgA 缺乏', '常见发热、面红，减慢滴速可减轻']],
      ['血浆置换（PE）', BLUE, ['每次交换 30～50 ml/kg', '依病情 1～2 周内做 3～5 次', '迅速清除血浆中的抗体和炎症因子', '禁忌：严重感染、心律失常、心功能不全、凝血障碍']],
      ['糖皮质激素', LES, ['国内外指南均不推荐用于 GBS', '不要把急性脊髓炎的激素冲击搬过来']]
    ];
    var els = [];
    cols.forEach(function (c, i) {
      var gg = G(g), x = 20 + i * 310;
      S('rect', { x: x, y: 48, width: 300, height: 250, rx: 12, class: 'pc' }, gg);
      S('rect', { x: x, y: 48, width: 300, height: 6, rx: 3, fill: c[1] }, gg);
      blk(gg, x + 16, 82, c[0], 14.5, 270, c[1], 700);
      bul(gg, x + 16, i === 0 ? 132 : 112, c[2], 12.5, 270, 6);
      if (i === 2) { S('circle', { cx: x + 150, cy: 236, r: 34, fill: 'none', stroke: LES, 'stroke-width': 4 }, gg); S('path', { d: 'M' + (x + 126) + ',212 L' + (x + 174) + ',260', stroke: LES, 'stroke-width': 4 }, gg); lbl(gg, x + 150, 241, '激素', MUT, 'middle', 13); }
      els.push(gg);
    });
    var rp = G(g);
    S('rect', { x: 20, y: 310, width: 610, height: 222, rx: 12, class: 'pc' }, rp);
    lbl(rp, 36, 336, '呼吸肌麻痹：本病的主要死因', LES, 'start', 15);
    var steps = [['重症患者', '进监护室，密切观察呼吸，定时血气分析'], ['出现', '明显呼吸困难、肺活量明显降低、血氧分压明显降低'], ['尽早', '气管插管或气管切开，机械辅助通气']];
    steps.forEach(function (s, i) {
      var x = 36 + i * 200;
      H.rr(rp, x, 356, 184, 118, { fill: 'var(--pan)', stroke: i === 2 ? LES : 'var(--line)', sw: i === 2 ? 2 : 1, rx: 10 });
      lbl(rp, x + 12, 380, s[0], i === 2 ? LES : ORG, 'start', 14);
      blk(rp, x + 12, 404, s[1], 12.5, 162);
      if (i < 2) H.arrow(rp, x + 186, 414, x + 198, 414, { stroke: MUT, sw: 1.6 });
    });
    blk(rp, 36, 500, '同时保持呼吸道通畅，翻身拍背排痰，预防肺不张和呼吸道感染', 12.5, 580, MUT, 600);
    var ot = G(g);
    S('rect', { x: 646, y: 310, width: 294, height: 222, rx: 12, class: 'pc' }, ot);
    lbl(ot, 662, 336, '其他与预后', OK, 'start', 15);
    bul(ot, 662, 362, ['营养支持，防坠积性肺炎、尿路感染', 'B 族维生素；病情稳定后早期康复', '多在 2 周内达峰，数周至数月恢复', '病死率约 3%：呼吸衰竭、感染、低血压、严重心律失常'], 12.5, 266, 5);
    seq.tick = function (t) { seqIn(els, t, 100, 600); seqIn([rp, ot], t, 2000, 700); };
  }

  /* ---------- 重症肌无力 ---------- */
  /* ---------- 突触：末梢、肌膜皱褶、囊泡用有体积的画法 ---------- */
  function plTerminal(g, d, o) {   // 神经末梢：半透明胞质，内有线粒体和微管
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, c = o.c || mx('var(--cortex)', 72, 'var(--pan)'), q = A.solid(g, d, c, { ao: o.ao || 26, aoo: .5, rim: 4, sw: 1.8 });
    (o.mito || []).forEach(function (m) { var G = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')', opacity: .9 }, q.inner), p = A.solid(G, 'M-15,-8 H15 C24,-8 24,8 15,8 H-15 C-24,8 -24,-8 -15,-8 Z', mx('#c47f5e', 60, 'var(--pan)'), { ao: 6, rim: 1.4, sw: 1 }); A.line(p.inner, 'M-17,-7 V3 M-10,7 V-3 M-3,-7 V3 M4,7 V-3 M11,-7 V3 M17,7 V-3', mx('#c47f5e', 36, DK), 3, .8); A.line(p.inner, 'M-17,-7 V3 M-10,7 V-3 M-3,-7 V3 M4,7 V-3 M11,-7 V3 M17,7 V-3', mx('#e0a883', 60, 'var(--pan)'), 1.3, .9); });
    if (o.tub) A.line(q.inner, o.tub, mx(c, 58, DK), 1.3, .5); return q;
  }
  function plMuscle(g, d, y0, y1, x0, x1) {   // 肌纤维：皱褶边缘 + 纵行肌原纤维的横纹
    var A = window.Atlas, mx = A.mx, DK = A.DK, c = mx('var(--musc)', 76, 'var(--pan)'), q = A.solid(g, d, c, { ao: 18, aoo: .55, rim: 3.4, sw: 2 }), s = '', t = '', y, x; for (y = y0; y < y1; y += 9) s += 'M' + x0 + ',' + y + ' H' + x1 + ' '; for (x = x0 + 5; x < x1; x += 11) t += 'M' + x + ',' + (y0 - 4) + ' V' + y1 + ' ';
    A.line(q.inner, s, mx(c, 60, DK), 1.1, .42); A.line(q.inner, t, mx(c, 66, DK), 3.4, .16); return q;
  }
  function plVesicle(G, x, y, r, c) { var A = window.Atlas; S('circle', { cx: x, cy: y, r: r, fill: A.grad(c), stroke: A.mx(c, 50, A.DK), 'stroke-width': 1.2, class: 'flat' }, G); S('ellipse', { cx: x - r * .3, cy: y - r * .4, rx: r * .32, ry: r * .2, fill: '#fff', 'fill-opacity': .4, class: 'flat' }, G); }
  function rMg() {
    var g = L.root;
    title('重症肌无力：慎用药、血浆置换、IVIg 与胸腺');
    panel(20, 48, 450, 484, '这些药会让肌无力加重（p361）', LES);
    var nj = S('g', null, g);
    plTerminal(nj, 'M178,84 C178,112 128,110 120,136 C118,150 128,154 142,154 L308,154 C322,154 332,150 330,136 C322,110 272,112 272,84 Z', { ao: 16 });
    lbl(nj, 225, 118, '神经末梢', 'var(--ink)', 'middle', 12, 600);
    [[180, 140], [205, 132], [230, 140], [255, 134], [280, 142]].forEach(function (p) { plVesicle(nj, p[0], p[1], 6.4, '#6fa9cf'); });
    plMuscle(nj, 'M80,176 C140,170 160,184 225,184 C290,184 310,170 370,176 L370,226 L80,226 Z', 194, 226, 80, 370);
    for (var x = 130; x <= 320; x += 24) S('rect', { x: x - 5, y: 170, width: 10, height: 12, rx: 3, fill: '#ffd38a' }, nj);
    lbl(nj, 225, 214, '肌膜上的 AChR', 'var(--ink)', 'middle', 12).setAttribute('class', 'halo');
    var drugs = [['氨基糖苷类', '抗生素'], ['喹诺酮类', '抗生素'], ['大环内酯类', '抗生素'], ['硫酸镁', '']];
    var pills = [];
    drugs.forEach(function (d, i) {
      var gg = G(g), x = 40 + (i % 2) * 210, y = 252 + Math.floor(i / 2) * 92;
      H.rr(gg, x, y, 196, 78, { fill: 'var(--pan)', stroke: LES, sw: 1.8, rx: 12 });
      S('rect', { x: x + 14, y: y + 26, width: 40, height: 24, rx: 12, fill: '#f0f0f0' }, gg); S('rect', { x: x + 34, y: y + 26, width: 20, height: 24, fill: LES, opacity: .8 }, gg);
      S('path', { d: 'M' + (x + 10) + ',' + (y + 20) + ' L' + (x + 58) + ',' + (y + 56), stroke: LES, 'stroke-width': 3 }, gg);
      lbl(gg, x + 68, y + 38, d[0], INK, 'start', 15);
      if (d[1]) lbl(gg, x + 68, y + 58, d[1], MUT, 'start', 12, 600);
      pills.push(gg);
    });
    var pn = G(g);
    blk(pn, 40, 452, '青霉胺：部分患者出现 MG 样表现和 AChR 抗体阳性', 13, 410, ORG, 700);
    blk(pn, 40, 492, '加用任何新药，都要观察肌无力有没有加重', 13, 410, MUT, 600);
    pills.push(pn);
    panel(486, 48, 454, 484, '快速改善与胸腺治疗（p361）', OK);
    var c1 = G(g);
    card(c1, 500, 82, 210, 196, { stroke: BLUE });
    lbl(c1, 514, 106, '血浆置换（PE）', BLUE, 'start', 14);
    bul(c1, 514, 130, ['10～14 天内做 5 次', '首次或第 2 次后改善', '疗效维持 1～2 个月', '伴感染者慎用'], 12.5, 186, 3);
    card(c1, 718, 82, 208, 196, { stroke: OK });
    lbl(c1, 732, 106, 'IVIg', OK, 'start', 14);
    bul(c1, 732, 130, ['0.4 g/(kg·d)，5 天一疗程', '1 周内起效', '疗效维持 3～6 周', 'IgA 缺乏者禁用'], 12.5, 184, 3);
    var c2 = G(g);
    lbl(c2, 502, 300, 'PE、IVIg 都用于：危象前期、危象期或手术前', INK, 'start', 13);
    var c3 = G(g);
    card(c3, 500, 316, 426, 128);
    lbl(c3, 514, 340, '胸腺', ORG, 'start', 14);
    bul(c3, 514, 364, ['伴胸腺瘤：必须手术切除', '早发（<50 岁）、AChR 抗体阳性伴胸腺增生：切除可能有效', '择期手术，病情稳定后做；MuSK、LRP4 抗体阳性者不支持切除'], 12.5, 400, 3);
    var c4 = G(g);
    card(c4, 500, 454, 426, 66, { stroke: LES });
    lbl(c4, 514, 476, '危象', LES, 'start', 13.5);
    blk(c4, 560, 476, '呼吸肌瘫痪立即插管或切开；肌无力危象加大胆碱酯酶抑制剂，胆碱能危象暂停', 12.5, 356);
    seq.tick = function (t) { seqIn(pills, t, 300, 450); seqIn([c1, c2, c3, c4], t, 2400, 600); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    types: '<h2>吉兰-巴雷综合征（GBS）</h2><p class="en">第十九章第二节 · 三、吉兰-巴雷综合征</p>' + ul(['自身免疫介导的多发性脊神经根神经病，也常累及脑神经', '典型：急性起病，大部分 <b>2 周左右</b>达高峰，几乎所有患者在 <b>4 周内</b>达峰；四肢弛缓性无力；常有脑脊液<b>蛋白-细胞分离</b>；多为单时相、自限性病程；IVIg 和血浆置换有效', '诱因：空肠弯曲菌、EB 病毒、肺炎支原体等感染或疫苗接种；<b>分子模拟</b>是最主要的机制之一', '病理：小血管周围淋巴细胞、巨噬细胞浸润，神经纤维脱髓鞘，严重者继发轴索变性']) + '<h3>亚型</h3><div class="tw"><table><tr><th>亚型</th><th>受累</th><th>特点</th></tr><tr><td>AIDP 急性炎性脱髓鞘性多发性神经根神经病</td><td>多发神经根和周围神经节段性脱髓鞘</td><td>最常见，经典型</td></tr><tr><td>AMAN 急性运动轴突性神经病</td><td>运动神经纤维轴索</td><td>儿童多见，空肠弯曲菌，抗 GM1/GD1a</td></tr><tr><td>AMSAN 急性运动感觉轴突性神经病</td><td>运动和感觉纤维轴索</td><td>有感觉障碍，可有感觉性共济失调</td></tr><tr><td>MFS 米勒-费希尔综合征</td><td>以脑神经为主</td><td>眼外肌麻痹、共济失调、腱反射消失；GQ1b 抗体</td></tr><tr><td>APN 急性泛自主神经病</td><td>自主神经</td><td>—</td></tr><tr><td>ASN 急性感觉神经病</td><td>感觉神经</td><td>—</td></tr></table></div>' + ref('第十九章第二节 脊神经疾病', 345),
    aidp: '<h2>AIDP（经典型 GBS）</h2><p class="en">GBS 中最常见的类型</p>' + ul(['任何年龄、任何季节均可发病', '前驱事件：发病前 <b>4 周内</b>常有呼吸道或胃肠道感染，或疫苗接种史', '急性起病，多在 7 天至 2 周左右达高峰，单相病程，可有短暂波动', '<b>首发：肢体对称性弛缓性肌无力（核心症状）</b>，自远端向近端或自近端向远端加重，常由双下肢开始，逐渐累及躯干肌、脑神经；严重者累及肋间肌和膈肌致呼吸麻痹；四肢腱反射常减弱', '感觉障碍相对轻，手套-袜套样，也可无；腓肠肌压痛较常见', '脑神经：<b>双侧面神经麻痹最常见</b>，其次舌咽、迷走神经；部分以脑神经损害首发', '自主神经：皮肤潮红、出汗增多、心动过速、心律失常、直立性低血压、手足肿胀、尿便障碍等']) + '<h3>检查</h3>' + ul(['脑脊液：蛋白-细胞分离（数天内可正常，2～4 周升高，较少超过 1.0 g/L），糖和氯化物正常，白细胞一般 <10×10⁶/L', '血清抗神经节苷脂抗体部分阳性；粪便可培养出空肠弯曲菌（国内不作常规）', '电生理：远端潜伏期延长、传导速度减慢、F 波异常；非嵌压部位的传导阻滞或波形离散更有诊断价值', '腓肠神经活检不作为必需检查']) + ref('第十九章第二节 脊神经疾病', 345),
    axon: '<h2>电生理与轴索型 GBS</h2><p class="en">AMAN、AMSAN</p>' + ul(['<b>脱髓鞘（AIDP）</b>：远端潜伏期延长、传导速度减慢，F 波异常，传导阻滞、异常波形离散', '<b>轴索损害</b>：以动作电位波幅下降为主']) + '<h3>AMAN</h3>' + ul(['以广泛的运动脑神经、脊神经前根及运动神经纤维轴索病变为主', '任何年龄，<b>儿童更常见</b>；国内夏秋多发', '前驱腹泻、上呼吸道感染，<b>空肠弯曲菌</b>多见', '急性起病，2 周内达峰，少数 24～48 小时', '对称性肢体无力，可有运动性脑神经受累，重者呼吸肌无力；腱反射减弱与肌力减退程度一致', '无明显感觉异常，无或仅轻微自主神经障碍', '血清和脑脊液抗 GM1、GD1a 抗体；电生理近乎纯运动神经受累，以运动轴索损害明显']) + '<h3>AMSAN</h3>' + ul(['以广泛神经根和周围神经的运动及感觉纤维轴索变性为主', '对称性肢体无力，多有运动性脑神经受累，重者呼吸衰竭；<b>同时有感觉障碍</b>，部分有感觉性共济失调；常有自主神经障碍', '电生理：感觉神经动作电位波幅下降或引不出，其余同 AMAN']) + ref('第十九章第二节 脊神经疾病', 347),
    mfs: '<h2>米勒-费希尔综合征（MFS）</h2><p class="en">Miller-Fisher syndrome</p>' + ul(['以<b>眼外肌麻痹、共济失调和腱反射消失</b>为主要特点', '任何年龄和季节；前驱腹泻、呼吸道感染，空肠弯曲菌常见；急性起病，数天至数周达峰', '<b>多以复视起病</b>，也可以肌痛、四肢麻木、眩晕和共济失调起病', '对称或不对称眼外肌麻痹，重者眼球固定；部分眼睑下垂，少数瞳孔散大，但对光反射多正常', '躯干或肢体共济失调，腱反射减弱或消失，<b>肌力正常或轻度减退</b>；部分有吞咽和面肌无力、肢体远端和面部麻木、膀胱功能障碍']) + '<h3>检查与诊断</h3>' + ul(['脑脊液蛋白-细胞分离；大多数血清 <b>GQ1b、GT1a 抗体阳性</b>', '感觉神经动作电位波幅下降；运动神经传导和肌电图一般正常；电生理不是诊断必需', '诊断：急性起病、数天至数周达峰；三大主症（有些只有两项）；蛋白-细胞分离；自限性病程', '鉴别：GQ1b 抗体相关的 Bickerstaff 脑干脑炎、急性眼外肌麻痹、脑干梗死或出血、NMOSD、MS、重症肌无力']) + ref('第十九章第二节 脊神经疾病', 347),
    csf: '<h2>诊断与鉴别</h2><p class="en">AIDP 诊断标准</p>' + ul(['① 常有前驱感染，急性起病，进行性加重，多在 2～4 周内达高峰', '② 对称性肢体和脑神经支配肌无力，重者呼吸肌无力，四肢腱反射减弱或消失', '③ 可伴轻度感觉异常和自主神经功能障碍', '④ 脑脊液蛋白-细胞分离', '⑤ 电生理：远端运动潜伏期延长、传导速度减慢、F 波异常、传导阻滞、异常波形离散', '⑥ 病程自限']) + '<h3>一般不支持 GBS</h3>' + ul(['持续进展的肢体无力超过 8 周，或不对称', '以膀胱或直肠功能障碍为首发症状，或持久的膀胱和直肠功能障碍', '脑脊液单核细胞超过 50×10⁶/L', '脑脊液出现分叶核白细胞', '存在明确的感觉平面']) + '<h3>需要鉴别</h3>' + ul(['<b>A-CIDP</b>：4 周内达峰并开始好转，之后再次加重、发病 8 周后仍进展或复发，或需持续免疫治疗；对激素反应较好', '脊髓灰质炎：发热起病，瘫痪多局限于一侧下肢，无感觉障碍', '急性横贯性脊髓炎：截瘫，传导束性感觉障碍，早期尿便障碍，脑神经不受累', '低钾型周期性瘫痪：无感觉障碍，脑脊液正常，血钾低，补钾有效', '重症肌无力：病态疲劳、晨轻暮重，新斯的明试验']) + ref('第十九章第二节 脊神经疾病', 346),
    tx: '<h2>GBS 的治疗</h2><p class="en">早期有效治疗：免疫治疗 + 对症支持</p>' + ul(['<b>IVIg</b>：成人 0.4 g/(kg·d)，连用 3～5 天；免疫球蛋白过敏或先天性 IgA 缺乏禁用；发热、面红常见，减慢滴速可减轻；偶有无菌性脑膜炎、肾衰竭、脑梗死', '<b>血浆置换</b>：每次 30～50 ml/kg，1～2 周内 3～5 次；禁忌证为严重感染、心律失常、心功能不全和凝血功能障碍', '<b>糖皮质激素：国内外指南均不推荐</b>', '<b>呼吸肌麻痹是主要死因</b>：保持呼吸道通畅，翻身拍背排痰；重症进监护室，定时血气分析；明显呼吸困难、肺活量明显降低、血氧分压明显降低时尽早气管插管或切开，机械通气', '对症支持：营养，预防坠积性肺炎和尿路感染', '神经营养与康复：B 族维生素；稳定后早期康复，防失用性萎缩和关节挛缩', '预后：自限，多在 2 周内达峰，数周至数月恢复；病死率约 3%，死于呼吸衰竭、感染、低血压、严重心律失常']) + ref('第十九章第二节 脊神经疾病', 348),
    mg: '<h2>重症肌无力：用药禁忌与快速治疗</h2><p class="en">第二十一章第一节</p>' + ul(['<b>禁用和慎用</b>：氨基糖苷类、喹诺酮类、大环内酯类抗生素，硫酸镁等，可干扰神经肌肉接头传递，使肌无力加重或复发', '青霉胺：部分患者出现 MG 样临床和电生理表现，AChR 抗体阳性', '所有 MG 患者添加新药时都要观察有无肌无力加重']) + '<h3>血浆置换与 IVIg</h3>' + ul(['都能快速改善症状，用于危象前期、危象期或手术前', '<b>PE</b>：10～14 天内 5 次，首次或第 2 次后改善，维持 1～2 个月；伴感染者慎用', '<b>IVIg</b>：0.4 g/(kg·d)，5 天一疗程，1 周内起效，维持 3～6 周；IgA 缺乏者禁用']) + '<h3>胸腺治疗</h3>' + ul(['<b>伴胸腺瘤：必须手术切除</b>', '不伴胸腺瘤：早发（<50 岁）、AChR 抗体阳性伴胸腺增生者，胸腺切除可能有效', '择期手术，须病情稳定、确定安全时进行；MuSK、LRP4 抗体阳性者不支持切除']) + '<h3>危象</h3>' + ul(['呼吸肌瘫痪立即气管插管或切开，必要时呼吸机', '肌无力危象：加大胆碱酯酶抑制剂用量；胆碱能危象：暂停胆碱酯酶抑制剂，观察后再恢复']) + ref('第二十一章第一节 重症肌无力', 361)
  };
  var TABLE = '<h2>GBS 亚型对照</h2><div class="tw"><table><tr><th></th><th>AIDP</th><th>AMAN</th><th>AMSAN</th><th>MFS</th></tr>' +
    '<tr><td>主要病变</td><td>节段性脱髓鞘</td><td>运动轴索</td><td>运动 + 感觉轴索</td><td>脑神经为主</td></tr>' +
    '<tr><td>人群与前驱</td><td>任何年龄；4 周内呼吸道、胃肠道感染</td><td>儿童更常见；腹泻，空肠弯曲菌</td><td>同 AMAN</td><td>任何年龄；腹泻、呼吸道感染</td></tr>' +
    '<tr><td>感觉</td><td>轻，手套-袜套样</td><td>无明显感觉异常</td><td>有，可有感觉性共济失调</td><td>肢体远端、面部麻木</td></tr>' +
    '<tr><td>特征</td><td>双侧面瘫最常见</td><td>腱反射减弱与肌力一致</td><td>常有自主神经障碍</td><td>眼外肌麻痹、共济失调、腱反射消失，肌力正常或轻度减退</td></tr>' +
    '<tr><td>抗体</td><td>部分抗 GM1</td><td>抗 GM1、GD1a</td><td>同 AMAN</td><td>GQ1b、GT1a</td></tr>' +
    '<tr><td>电生理</td><td>潜伏期延长、传导速度减慢、传导阻滞</td><td>运动波幅下降</td><td>运动、感觉波幅均下降</td><td>感觉波幅下降，运动一般正常</td></tr></table></div>' +
    '<h2>治疗对照</h2><div class="tw"><table><tr><th></th><th>GBS</th><th>重症肌无力</th></tr><tr><td>IVIg</td><td>0.4 g/(kg·d) × 3～5 天</td><td>0.4 g/(kg·d) × 5 天，1 周内起效</td></tr><tr><td>血浆置换</td><td>30～50 ml/kg，1～2 周内 3～5 次</td><td>10～14 天内 5 次</td></tr><tr><td>糖皮质激素</td><td>不推荐</td><td>适用于各型 MG；用药早期可能一过性加重</td></tr><tr><td>禁用</td><td>—</td><td>氨基糖苷类、喹诺酮类、大环内酯类、硫酸镁</td></tr></table></div>';
  var QUIZ = [
    { q: 'GBS 中最常见的类型是', o: ['AIDP', 'AMAN', 'AMSAN', 'MFS', 'APN'], a: 0, why: 'AIDP 是最常见的类型，也称经典型 GBS。', id: 'types' },
    { q: 'GBS 最主要的发病机制之一是', o: ['病毒直接侵犯神经', '分子模拟', '血管闭塞', '遗传突变', '代谢障碍'], a: 1, why: '病原体组分与周围神经成分结构相同，机体错误识别，即分子模拟。', id: 'types' },
    { q: 'AIDP 最常受累的脑神经是', o: ['动眼神经', '三叉神经', '面神经（双侧）', '舌下神经', '展神经'], a: 2, why: '脑神经受累以双侧面神经麻痹最常见，其次舌咽、迷走神经。', id: 'aidp' },
    { q: '关于 AIDP 的临床特点，错误的是', o: ['首发多为肢体对称性弛缓性无力', '常由双下肢开始', '感觉障碍通常重于运动障碍', '可有腓肠肌压痛', '可有自主神经功能障碍'], a: 2, why: '感觉障碍相对轻，呈手套-袜套样，也可无。', id: 'aidp' },
    { q: '腹泻后出现对称性四肢无力、无明显感觉障碍，电生理提示近乎纯运动轴索损害，最可能是', o: ['AIDP', 'AMAN', 'AMSAN', 'MFS', 'CIDP'], a: 1, why: 'AMAN：空肠弯曲菌腹泻后，纯运动轴索损害，抗 GM1、GD1a 抗体。', id: 'axon' },
    { q: '提示周围神经脱髓鞘的电生理改变是', o: ['波幅明显下降，潜伏期正常', '远端潜伏期延长、传导速度减慢、传导阻滞', '纤颤电位', '重复电刺激递减', '肌源性损害'], a: 1, why: '脱髓鞘表现为潜伏期延长、传导速度减慢、F 波异常、传导阻滞和波形离散。', id: 'axon' },
    { q: 'MFS 的三大主症是', o: ['眼外肌麻痹、共济失调、腱反射消失', '眼睑下垂、复视、吞咽困难', '截瘫、感觉平面、尿潴留', '头痛、呕吐、视乳头水肿', '眩晕、耳鸣、听力下降'], a: 0, why: 'MFS 以眼外肌麻痹、共济失调和腱反射消失为主要特点。', id: 'mfs' },
    { q: 'MFS 患者血清中多阳性的抗体是', o: ['AChR 抗体', 'AQP4 抗体', 'GQ1b 抗体', 'MuSK 抗体', 'NMDAR 抗体'], a: 2, why: '大多数 MFS 患者血清 GQ1b、GT1a 抗体阳性。', id: 'mfs' },
    { q: 'GBS 脑脊液蛋白-细胞分离一般在什么时候明显', o: ['发病当天', '发病 1～2 天', '发病 2～4 周', '发病 3 个月后', '只在恢复期'], a: 2, why: '多数患者发病数天内蛋白正常，2～4 周内升高。', id: 'csf' },
    { q: '以下哪项支持 GBS 诊断', o: ['存在明确的感觉平面', '以膀胱直肠功能障碍为首发', '脑脊液单核细胞 >50×10⁶/L', '对称性弛缓性瘫痪伴腱反射消失', '无力持续进展超过 8 周'], a: 3, why: '其余四项均为不支持 GBS 的表现。', id: 'csf' },
    { q: 'GBS 的主要死因是', o: ['肾衰竭', '呼吸肌麻痹', '脑疝', '消化道出血', '感染性休克'], a: 1, why: '呼吸肌麻痹是本病的主要死因。', id: 'tx' },
    { q: '关于 GBS 的治疗，错误的是', o: ['IVIg 0.4 g/(kg·d) 连用 3～5 天', '血浆置换有效', '首选大剂量糖皮质激素冲击', '呼吸衰竭时尽早气管插管', '先天性 IgA 缺乏者禁用 IVIg'], a: 2, why: '国内外指南均不推荐糖皮质激素用于 GBS。', id: 'tx' },
    { q: '重症肌无力患者合并感染，应避免使用', o: ['青霉素', '头孢类', '庆大霉素等氨基糖苷类', '甲硝唑', '万古霉素'], a: 2, why: '氨基糖苷类、喹诺酮类、大环内酯类抗生素和硫酸镁可加重肌无力。', id: 'mg' },
    { q: '重症肌无力伴胸腺瘤，正确的处理是', o: ['不需处理', '仅放疗', '手术切除', '仅用溴吡斯的明', '待危象时再处理'], a: 2, why: '伴胸腺瘤 MG：尽管多数胸腺瘤为良性，手术切除仍是必需的。', id: 'mg' }
  ];

  Sh.mount({
    title: '吉兰-巴雷综合征分型、治疗与重症肌无力慎用药图解',
    sub: '第十九、二十一章：GBS 六个亚型（AIDP、AMAN、AMSAN、MFS、APN、ASN）、电生理、脑脊液与诊断“红旗”、IVIg 与血浆置换，以及重症肌无力的慎用药与胸腺治疗',
    items: ITEMS, defaultId: 'types', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '亚型与治疗'
  });
})();
