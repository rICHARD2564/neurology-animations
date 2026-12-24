(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)', MOT = 'var(--mot)';
  var UMN = 'var(--mot)', LMN = 'var(--sym)';
  var ITEMS = [
    { id: 'types', name: '四种类型：上、下运动神经元各坏在哪', short: '四种类型', group: '分型与表现', cap: 'ALS 上下都坏；进行性肌萎缩只坏前角；进行性延髓麻痹坏延髓运动核；原发性侧索硬化只坏锥体束', tourMs: 12000 },
    { id: 'als', name: '肌萎缩侧索硬化（ALS）的表现', short: 'ALS 表现', group: '分型与表现', cap: '手部小肌肉萎缩伴肌束颤动，同时腱反射亢进、病理征阳性；无客观感觉障碍，括约肌和眼外肌不受累', tourMs: 11000 },
    { id: 'emg', name: '辅助检查：肌电图是关键', short: '肌电图', group: '检查与诊断', cap: '多节段神经源性损害：纤颤电位、正锐波，运动单位时限宽、波幅高，募集减少；感觉传导多正常', tourMs: 11000 },
    { id: 'dx', name: '修订的 El Escorial 诊断标准', short: '诊断标准', group: '检查与诊断', cap: '要有下运动神经元和上运动神经元受损证据，并在部位内或部位间扩展；按四个部位分级', tourMs: 11000 },
    { id: 'ddx', name: '鉴别：颈椎病、多灶性运动神经病等', short: '鉴别诊断', group: '检查与诊断', cap: '颈椎病有感觉障碍和疼痛、萎缩局限；多灶性运动神经病有传导阻滞、抗 GM1 抗体，IVIg 有效', tourMs: 11000 },
    { id: 'others', name: '其他三型与特殊类型', short: '其他类型', group: '分型与表现', cap: '进行性肌萎缩起病早、进展慢；进行性延髓麻痹真性假性并存、进展快；原发性侧索硬化双下肢剪刀步态', tourMs: 11000 },
    { id: 'tx', name: '治疗与预后', short: '治疗', group: '治疗', cap: '利鲁唑可延缓病情、延长生存期，依达拉奉可延缓部分患者进展；吞咽困难鼻饲，呼吸衰竭气管切开', tourMs: 10000 }
  ];
  var L = {}, seq = null;
  var R = { types: rTypes, als: rAls, emg: rEmg, dx: rDx, ddx: rDdx, others: rOthers, tx: rTx };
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

  /* ---------- 四种类型 ---------- */
  /* ---------- 脊髓横断面（小图）：白质、蝴蝶形灰质、前正中裂、后索。后方在上 ---------- */
  function plCordAx(g, cx, cy, rx, ry) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat', transform: 'translate(' + cx + ',' + cy + ') scale(' + (rx / 48).toFixed(3) + ',' + (ry / 35).toFixed(3) + ')' }, g), H = 'M0,-6 C6,-7 11,-12 14,-20 C16,-28 23,-30 25,-26 C27,-20 21,-12 18,-5 C17,0 23,4 27,10 C30,18 24,25 16,23 C9,21 7,13 5,6 C3,3 1,2 0,2 Z';
    var c = A.solid(G, 'M0,-33 C4,-30 10,-34 22,-33 C40,-30 48,-14 47,2 C46,20 32,34 12,35 C6,35 2,32 0,26 C-2,32 -6,35 -12,35 C-32,34 -46,20 -47,2 C-48,-14 -40,-30 -22,-33 C-10,-34 -4,-30 0,-33 Z', 'var(--wm)', { ao: 12, rim: 2.2, sw: 1.3 }); [H, H.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (q, a, b) { return (-a) + ',' + b; })].forEach(function (d) { A.solid(c.inner, d, 'var(--gm)', { ao: 6, rim: 1.2, sw: .8, edge: mx('var(--gm)', 50, DK) }); }); S('ellipse', { cx: 0, cy: -2, rx: 2, ry: 1.7, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': .7 }, c.inner); A.line(c.inner, 'M0,-33 V-10', DK, .9, .4); return G;
  }
  /* ---------- 运动通路：神经轴（冠状切面的脑、脑干、脊髓）、颈膨大横断面、舌和手。返回要高亮的各段 ---------- */
  function plMnd(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, N = S('g', { transform: 'translate(-292,40) scale(.92)' }, g), P = {}, TG, NC = S('g', { 'clip-path': 'url(#mndc)' }, N); S('path', { d: 'M380,30 H700 V466 H590 V500 H380 Z' }, S('clipPath', { id: 'mndc' }, N)); A.neuraxis(NC);
    // 舌
    TG = A.solid(S('g', { class: 'flat' }, N), 'M372,300 C368,282 384,268 408,266 C430,264 446,272 448,284 C450,296 436,300 424,302 C410,306 398,318 386,318 C378,318 374,310 372,300 Z', '#cc6f73', { ao: 9, aoo: .5, rim: 2, sw: 1.2 }); A.line(TG.inner, 'M380,304 C392,292 418,284 442,284', DK, 1.4, .35); var i, s = ''; for (i = 0; i < 18; i++) s += 'M' + (384 + i * 3.2).toFixed(1) + ',' + (290 - Math.sin(i / 5) * 10 + i % 3 * 3).toFixed(1) + 'h1 '; A.line(TG.inner, s, '#f3b7b2', 1.5, .7);
    // 颈膨大横断面
    var CX = 760, CY = 250; S('path', { d: 'M536,304 L700,216 M536,318 L700,292', stroke: 'var(--mut)', 'stroke-width': 1, 'stroke-dasharray': '4 4', fill: 'none' }, N); plCordAx(N, CX, CY, 62, 47); A.line(N, 'M742,288 C732,306 726,318 722,332 M778,288 C788,306 794,318 798,332', mx('var(--org)', 60, DK), 5, .9); A.line(N, 'M742,288 C732,306 726,318 722,332 M778,288 C788,306 794,318 798,332', 'var(--org)', 3, .9);
    var L = { fill: 'none', stroke: 'var(--line)', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    P.cs = S('path', Object.assign({}, L, { d: 'M478,66 C490,90 505,100 508,130 C511,170 511,205 513,240 C514,258 516,266 521,274 C526,282 528,292 528,304', 'stroke-width': 5.4 }), N); P.cb = S('path', Object.assign({}, L, { d: 'M448,92 C470,104 497,112 502,138 C506,170 505,205 506,246', 'stroke-width': 5.4 }), N);
    P.bn = S('ellipse', { cx: 507, cy: 254, rx: 6.5, ry: 8.5, fill: 'color-mix(in srgb,var(--org) 45%,var(--gm))', stroke: 'var(--line)', 'stroke-width': 1.2, class: 'flat' }, N); P.bnn = S('path', Object.assign({}, L, { d: 'M500,256 C484,262 466,270 448,280', 'stroke-width': 4 }), N);
    P.ah = S('g', { fill: 'color-mix(in srgb,var(--org) 32%,transparent)', stroke: 'var(--line)', 'stroke-width': 1.2, class: 'flat' }, N); S('circle', { cx: 529, cy: 311, r: 7 }, P.ah); [-1, 1].forEach(function (k) { S('ellipse', { cx: CX + k * 28, cy: CY + 18, rx: 13, ry: 16 }, P.ah); });
    P.ahn = S('path', Object.assign({}, L, { d: 'M536,311 C560,317 582,322 606,334 C626,344 640,356 650,370', 'stroke-width': 4 }), N); A.hand(S('g', { transform: 'translate(650,424) scale(.32)' }, N)); return P;
  }
  function rTypes() {
    var g = L.root;
    title('运动神经元病的四种类型：上、下运动神经元各坏在哪（教材 p236–239）');
    panel(20, 48, 470, 484, '运动通路', MUT);
    var P = {};
    P = plMnd(g); S('path', { d: 'M206,84 L152,100 M98,228 L168,226 M296,208 L184,224 M128,258 L167,270', stroke: 'var(--mut)', 'stroke-width': 1, fill: 'none' }, g);
    lbl(g, 210, 80, '大脑皮质运动区（上运动神经元）', INK, 'start', 13.5); lbl(g, 34, 232, '皮质脑干束', MUT, 'start', 12, 600); lbl(g, 300, 212, '皮质脊髓束（锥体束）', MUT, 'start', 12, 600);
    lbl(g, 34, 262, '延髓运动神经核', INK, 'start', 13); lbl(g, 407, 366, '脊髓前角细胞', INK, 'middle', 13); lbl(g, 66, 352, '舌、咽喉肌', MUT, 'middle', 11.5, 600); lbl(g, 308, 470, '手部小肌肉', MUT, 'middle', 11.5, 600);
    lbl(g, 474, 494, '红：上运动神经元', UMN, 'end', 12); lbl(g, 474, 514, '橙：下运动神经元', LMN, 'end', 12);
    panel(506, 48, 434, 484, '', MUT);
    var cards = [
      ['ALS 肌萎缩侧索硬化', '最常见；上、下运动神经元同时受损，晚期延髓麻痹', LES, ['cb', 'cs', 'bn', 'ah', 'bnn', 'ahn']],
      ['进行性肌萎缩', '只有下运动神经元：脊髓前角（或脑干运动核）', ORG, ['ah', 'ahn']],
      ['进行性延髓麻痹', '延髓运动核受损（真性）；累及双侧皮质脑干束时真、假性并存', PUR, ['bn', 'bnn', 'cb']],
      ['原发性侧索硬化', '只有上运动神经元：锥体束；双下肢痉挛、剪刀步态', BLUE, ['cs', 'cb']]
    ];
    var cg = [], rects = [];
    cards.forEach(function (c, i) { var gg = G(g), y = 66 + i * 114; rects.push(card(gg, 520, y, 406, 104)); lbl(gg, 536, y + 30, c[0], c[2], 'start', 15.5); blk(gg, 536, y + 58, c[1], 13, 376); cg.push(gg); });
    function hl(k) {
      ['cb', 'cs'].forEach(function (n) { P[n].setAttribute('stroke', cards[k][3].indexOf(n) >= 0 ? UMN : 'var(--line)'); });
      ['bnn', 'ahn'].forEach(function (n) { P[n].setAttribute('stroke', cards[k][3].indexOf(n) >= 0 ? LMN : 'var(--line)'); });
      ['bn', 'ah'].forEach(function (n) { P[n].setAttribute('stroke', cards[k][3].indexOf(n) >= 0 ? LMN : 'var(--line)'); P[n].setAttribute('stroke-width', cards[k][3].indexOf(n) >= 0 ? 3 : 1.2); });
      rects.forEach(function (r, i) { r.setAttribute('stroke', i === k ? cards[i][2] : 'var(--line)'); r.setAttribute('stroke-width', i === k ? 2.4 : 1.2); });
    }
    seq.k = -1;
    seq.tick = function (t) { seqIn(cg, t, 100, 150); var k = t < 900 ? 0 : Math.floor((t - 900) / 1700) % 4; if (k !== seq.k) { seq.k = k; hl(k); } };
  }

  /* ---------- ALS ---------- */
  function rAls() {
    var g = L.root;
    title('ALS：上、下运动神经元同时受损（教材 p236–237）');
    panel(20, 48, 450, 484, '手：先从小肌肉开始', MUT);
    var hand = S('g', null, g), hx = 150, hy = 300;
    window.Atlas.hand(S('g', { transform: 'translate(' + (hx + 4) + ',' + (hy + 84) + ') scale(1.4)' }, hand));
    var dent = window.Atlas.mx('var(--skin)', 34, '#3a160c');   // 萎缩处的凹陷：大小鱼际和掌骨间
    var th = S('ellipse', { cx: hx - 35, cy: hy + 30, rx: 21, ry: 36, fill: dent, opacity: 0, class: 'flat', filter: window.Atlas.blur(7) }, hand);
    var hy2 = S('ellipse', { cx: hx + 49, cy: hy + 26, rx: 13, ry: 34, fill: dent, opacity: 0, class: 'flat', filter: window.Atlas.blur(6) }, hand);
    var ios = [[-28, -58], [0, -62], [28, -56]].map(function (p) { return S('path', { d: 'M' + (hx + p[0]) + ',' + (hy + p[1]) + ' l' + (p[0] < 0 ? 5 : p[0] > 0 ? -4 : 0) + ',44', stroke: dent, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0, fill: 'none', class: 'flat', filter: window.Atlas.blur(3) }, hand); });
    var fas = [[hx - 38, hy + 16], [hx - 26, hy + 46], [hx + 48, hy + 30], [hx + 8, hy - 6], [hx - 6, hy - 40]].map(function (p) { return S('circle', { cx: p[0], cy: p[1], r: 3, fill: '#fff', opacity: 0, class: 'flat' }, hand); });
    var hl = G(g);
    lbl(hl, 290, 290, '大、小鱼际肌，骨间肌，', LMN, 'start', 12.5); lbl(hl, 290, 308, '蚓状肌萎缩 → 鹰爪形', LMN, 'start', 12.5);
    lbl(hl, 290, 350, '白点：肌束颤动', MUT, 'start', 12, 600);
    lbl(hl, 290, 390, '逐渐延及前臂、上臂、', MUT, 'start', 12, 600); lbl(hl, 290, 406, '肩胛带，再到躯干、颈部，', MUT, 'start', 12, 600); lbl(hl, 290, 422, '最后面肌和咽喉肌', MUT, 'start', 12, 600);
    panel(486, 48, 454, 484, '体征组合', MUT);
    var rows = [
      ['双上肢', '肌萎缩明显、肌张力不高，但腱反射亢进，Hoffmann 征阳性', LES],
      ['双下肢', '痉挛性瘫痪：肌张力高、腱反射亢进、Babinski 征阳性；萎缩和肌束颤动较轻', UMN],
      ['延髓（晚期）', '舌肌先受累：萎缩、肌束颤动、伸舌无力；可伴假性延髓麻痹；口轮匝肌受累最明显', PUR],
      ['不受累', '无客观感觉障碍（可有主观麻木）；括约肌功能良好；意识清醒；眼外肌一般不受影响', OK]
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 82 + i * 108; card(gg, 500, y, 426, 98, { stroke: r[2] }); lbl(gg, 516, y + 28, r[0], r[2], 'start', 15); blk(gg, 516, y + 56, r[1], 13, 396); els.push(gg); });
    var nt = G(g);
    lbl(nt, 36, 512, '30～60 岁发病，多数 50 岁以上，男性多于女性', MUT, 'start', 12.5, 600);
    els.push(nt);
    seq.tick = function (t) {
      var u = Sh.ease(Math.min(1, Math.max(0, (t - 300) / 2200)));
      th.setAttribute('opacity', (u * .55).toFixed(2)); hy2.setAttribute('opacity', (u * .55).toFixed(2)); ios.forEach(function (p) { p.setAttribute('opacity', (u * .6).toFixed(2)); });
      fas.forEach(function (c, i) { var on = t > 1200 && Math.sin(t / 90 + i * 2.1) > .7; c.setAttribute('opacity', on ? 1 : 0); });
      if (t > 1400 && !hl.__on) { hl.__on = 1; Sh.fade(hl, 1, 400); }
      seqIn(els, t, 600, 600);
    };
  }

  /* ---------- 肌电图 ---------- */
  function wave(g, x, y, w, kind, color) {
    var d = 'M' + x + ',' + y;
    for (var i = 1; i <= w; i += 2) {
      var v = 0;
      if (kind === 'fib') { var ph = i % 46; v = ph < 3 ? -8 : ph < 6 ? 5 : 0; }
      if (kind === 'psw') { var q = i % 60; v = q < 3 ? 14 : q < 20 ? 14 - (q - 3) * .9 : 0; }
      if (kind === 'big') { var r = i % 110; v = r < 20 ? -60 * Math.sin(r / 20 * Math.PI) * (r % 7 < 3 ? 1 : .6) : r < 34 ? 24 * Math.sin((r - 20) / 14 * Math.PI) : 0; }
      if (kind === 'norm') { var z = i % 40; v = z < 8 ? -22 * Math.sin(z / 8 * Math.PI) : z < 14 ? 10 * Math.sin((z - 8) / 6 * Math.PI) : 0; }
      d += ' L' + (x + i) + ',' + (y + v).toFixed(1);
    }
    return S('path', { d: d, fill: 'none', stroke: color || INK, 'stroke-width': 1.6 }, g);
  }
  function rEmg() {
    var g = L.root;
    title('辅助检查：肌电图呈典型神经源性损害（教材 p237）');
    panel(20, 48, 520, 484, '针极肌电图', MUT);
    var rows = [
      ['静息时', '出现纤颤电位、正锐波（正常应为电静息）', function (gg, y) { wave(gg, 200, y, 150, 'fib', LES); wave(gg, 360, y, 150, 'psw', LES); lbl(gg, 270, y + 34, '纤颤电位', MUT, 'middle', 11.5, 600); lbl(gg, 430, y + 34, '正锐波', MUT, 'middle', 11.5, 600); }],
      ['小力收缩', '运动单位时限增宽、波幅增大、多相波增加', function (gg, y) { wave(gg, 200, y + 20, 120, 'norm', OK); wave(gg, 330, y + 20, 190, 'big', LES); lbl(gg, 260, y + 44, '正常', MUT, 'middle', 11.5, 600); lbl(gg, 430, y + 64, '神经再生后的“巨大”电位', MUT, 'middle', 11.5, 600); }],
      ['大力收缩', '募集相减少，呈单纯相', function (gg, y) { for (var k = 0; k < 6; k++) S('path', { d: 'M' + (200 + k * 52) + ',' + (y + 20) + ' l6,-30 l6,48 l6,-18', fill: 'none', stroke: LES, 'stroke-width': 1.6 }, gg); H.path(gg, 'M200,' + (y + 20) + ' L520,' + (y + 20), { stroke: 'var(--line)', sw: 1 }); }]
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 104 + i * 126; lbl(gg, 36, y, r[0], ORG, 'start', 15); blk(gg, 36, y + 26, r[1], 12.5, 150); r[2](gg, y + 6); els.push(gg); });
    var nb = G(g);
    blk(nb, 36, 486, '要在延髓、颈、胸、腰骶多个节段支配的肌肉中都找到进行性失神经和慢性再支配', 13, 490, INK, 700);
    els.push(nb);
    panel(556, 48, 384, 484, '其他检查', MUT);
    var c = G(g);
    bul(c, 572, 104, ['运动神经传导：复合肌肉动作电位波幅可减低，传导速度较少异常', '感觉神经传导：多无异常', '血清肌酸激酶：正常或轻度增高', '腰穿：压力正常或偏低，脑脊液正常或蛋白轻度增高', '颅脑和颈、腰椎 MRI：主要用于鉴别，除外结构性病变', '肌肉活检：神经源性肌萎缩', '查肿瘤标志物、自身抗体，除外其他原因的 ALS 综合征'], 13, 350, 8);
    seq.tick = function (t) { seqIn(els, t, 100, 700); if (t > 2400 && !c.__on) { c.__on = 1; Sh.fade(c, 1, 400); } };
  }

  /* ---------- 诊断标准 ---------- */
  function rDx() {
    var g = L.root;
    title('修订的 El Escorial 诊断标准（教材 p237，表 12-1）');
    panel(20, 48, 400, 484, '必须符合 3 点，排除 2 点', MUT);
    var a = G(g);
    lbl(a, 36, 104, '必须符合', OK, 'start', 14);
    bul(a, 36, 130, ['临床、电生理或病理显示下运动神经元病变', '临床检查显示上运动神经元病变', '症状或体征在一个部位内扩展，或扩展到其他部位'], 13, 364, 6);
    var b = G(g);
    lbl(b, 36, 284, '同时排除', LES, 'start', 14);
    bul(b, 36, 310, ['电生理或病理提示有其他可导致上、下运动神经元病变的疾病', '影像学提示有其他可解释这些变化的疾病'], 13, 364, 6);
    var regs = G(g);
    lbl(regs, 36, 420, '四个部位：', INK, 'start', 13.5);
    [['延髓', PUR], ['颈髓', LES], ['胸髓', ORG], ['腰骶髓', BLUE]].forEach(function (r, i) { var x = 120 + i * 72; H.rr(regs, x, 404, 64, 28, { fill: r[1], stroke: r[1], rx: 14, op: .85 }); lbl(regs, x + 32, 423, r[0], '#fff', 'middle', 12.5); });
    lbl(regs, 36, 470, '2019 年另有黄金海岸标准，仍需验证', MUT, 'start', 12, 600);
    panel(436, 48, 504, 484, '分级（表 12-1）', MUT);
    var rows = [
      ['确诊的 ALS', '至少 3 个部位有上、下运动神经元受累体征', 3, LES],
      ['很可能的 ALS', '至少 2 个部位有上、下运动神经元受累体征，且某些上运动神经元体征位于下运动神经元体征的近端（之上）', 2, ORG],
      ['实验室支持很可能的 ALS', '只有 1 个部位上、下运动神经元均受累，或 1 个部位上运动神经元受累，加肌电图显示至少 2 个部位下运动神经元受累', 1, PUR],
      ['可能的 ALS', '只有 1 个部位上、下运动神经元受累；或 2 处以上只有上运动神经元体征；或下运动神经元体征位于上运动神经元体征之上', 1, BLUE]
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 80 + i * 112; card(gg, 450, y, 476, 102); for (var k = 0; k < 4; k++) S('rect', { x: 466 + k * 18, y: y + 16, width: 14, height: 14, rx: 3, fill: k < r[2] ? r[3] : 'var(--pan2)', stroke: 'var(--line)' }, gg); lbl(gg, 548, y + 28, r[0], r[3], 'start', 14.5); blk(gg, 466, y + 54, r[1], 12.5, 446); els.push(gg); });
    seq.tick = function (t) { seqIn([a, b, regs], t, 100, 700); seqIn(els, t, 1200, 600); };
  }

  /* ---------- 鉴别 ---------- */
  function rDdx() {
    var g = L.root;
    title('鉴别诊断：哪些病也会手肌萎缩、反射亢进（教材 p237–238）');
    var cs = [
      ['颈椎病或腰椎病', '肌萎缩局限于上肢（手肌多见），常有上肢或肩部疼痛；客观检查常有感觉障碍，可有括约肌障碍；无延髓麻痹；胸锁乳突肌、胸椎椎旁肌肌电图正常；影像见骨质增生、椎间盘突出', ORG],
      ['多灶性运动神经病（MMN）', '慢性进展的局灶性下运动神经元损害，非对称；感觉受累很轻，腱反射可保留；节段性运动传导阻滞，抗 GM1 抗体升高，IVIg 有效', PUR],
      ['脊髓性肌萎缩（SMA）', '遗传性，多为隐性遗传，与 5 号染色体运动神经元存活基因相关；进行性对称性近端肌无力萎缩，只累及下运动神经元', BLUE],
      ['颈段脊髓肿瘤', '上肢肌萎缩、四肢腱反射亢进、病理征阳性，但一般无肌束颤动；常有神经根痛和传导束性感觉障碍；椎管阻塞、脑脊液蛋白高，MRI 见占位', LES],
      ['延髓和脊髓空洞症', '双手小肌肉萎缩、肌束颤动，可有锥体束征和真性延髓麻痹；但进展慢，常合并其他畸形，有节段性分离性感觉障碍，MRI 见空洞', GRN]
    ];
    var els = [];
    cs.forEach(function (c, i) { var gg = G(g), col = i % 2, row = Math.floor(i / 2), x = 20 + col * 466, y = 48 + row * 164, w = 454; if (i === 4) { x = 20; w = 920; } card(gg, x, y, w, 154, { stroke: c[2] }); lbl(gg, x + 16, y + 28, c[0], c[2], 'start', 15.5); blk(gg, x + 16, y + 56, c[1], 13, w - 32); els.push(gg); });
    seq.tick = function (t) { seqIn(els, t, 100, 600); };
  }

  /* ---------- 其他类型 ---------- */
  function rOthers() {
    var g = L.root;
    title('其他三型与特殊类型（教材 p238–239）');
    var cs = [
      ['进行性肌萎缩（PMA）', ORG, ['20～50 岁，多在 30 岁左右，略早于 ALS，男性多', '只累及脊髓前角（或脑干运动核）：下运动神经元表现', '单手或双手小肌肉萎缩起病，肌张力低、肌束颤动、腱反射减弱、病理征阴性', '无感觉和括约肌障碍；进展较慢，病程可达 10 年以上']],
      ['进行性延髓麻痹（PBP）', PUR, ['少见，多在 40 或 50 岁以后起病', '进行性发音不清、声音嘶哑、吞咽困难、饮水呛咳、咀嚼无力', '舌肌明显萎缩伴肌束颤动，咽反射消失', '可同时有强哭强笑、下颌反射亢进：真性与假性延髓麻痹并存', '进展较快，多在 1～2 年内死于呼吸肌麻痹或肺部感染']],
      ['原发性侧索硬化（PLS）', BLUE, ['罕见，中年以后隐袭起病', '首发双下肢对称性僵硬、乏力，剪刀步态，逐渐累及双上肢', '肌张力痉挛性增高、腱反射亢进、病理征阳性', '一般无肌萎缩和肌束颤动，感觉、括约肌不受累', '进展比 ALS 慢，可存活较长时间']]
    ];
    var els = [];
    cs.forEach(function (c, i) { var gg = G(g), x = 20 + i * 310; S('rect', { x: x, y: 48, width: 300, height: 340, rx: 12, class: 'pc' }, gg); S('rect', { x: x, y: 48, width: 300, height: 6, rx: 3, fill: c[1] }, gg); lbl(gg, x + 16, 82, c[0], c[1], 'start', 15.5); bul(gg, x + 16, 112, c[2], 12.5, 270, 6); els.push(gg); });
    var sp = G(g);
    S('rect', { x: 20, y: 400, width: 920, height: 132, rx: 12, class: 'pc' }, sp);
    lbl(sp, 36, 428, '特殊类型', GRN, 'start', 15);
    blk(sp, 36, 456, '连枷臂 / 连枷腿综合征：单纯上肢或下肢的下运动神经元损害，近端无力萎缩，可出现病理征，局限 12 个月以上。', 13, 890);
    blk(sp, 36, 496, 'ALS 叠加综合征：伴锥体外系症状、感觉异常、膀胱直肠障碍或眼外肌障碍；部分伴认知障碍，FTLD 与 MND 构成一个疾病谱（TDP-43、C9orf72）。', 13, 890);
    els.push(sp);
    seq.tick = function (t) { seqIn(els, t, 100, 700); };
  }

  /* ---------- 治疗 ---------- */
  function rTx() {
    var g = L.root;
    title('治疗与预后：目前无法治愈（教材 p238）');
    var c1 = G(g);
    S('rect', { x: 20, y: 48, width: 454, height: 250, rx: 12, class: 'pc' }, c1);
    lbl(c1, 36, 80, '利鲁唑', OK, 'start', 17);
    bul(c1, 36, 110, ['稳定电压门控钠通道的非激活状态', '抑制突触前谷氨酸释放', '激活突触后谷氨酸受体，促进谷氨酸摄取', '一定程度上延缓病情发展，延长延髓麻痹患者的生存期'], 13, 420, 6);
    var c2 = G(g);
    S('rect', { x: 486, y: 48, width: 454, height: 250, rx: 12, class: 'pc' }, c2);
    lbl(c2, 502, 80, '依达拉奉', BLUE, 'start', 17);
    bul(c2, 502, 110, ['自由基清除剂', '循证证据表明可延缓部分 ALS 患者的病情进展'], 13, 420, 6);
    var c3 = G(g);
    S('rect', { x: 20, y: 310, width: 454, height: 222, rx: 12, class: 'pc' }, c3);
    lbl(c3, 36, 342, '对症与支持', ORG, 'start', 16);
    bul(c3, 36, 372, ['吞咽困难：鼻饲饮食', '呼吸衰竭：气管切开、机械通气', '针对构音、痉挛、疼痛和营养障碍对症处理', '注意药物不良反应，关注心理状态'], 13, 420, 6);
    var c4 = G(g);
    S('rect', { x: 486, y: 310, width: 454, height: 222, rx: 12, class: 'pc' }, c4);
    lbl(c4, 502, 342, '预后', LES, 'start', 16);
    var bars = [['ALS', 5, '多于 5 年内死于呼吸肌麻痹或肺部感染', LES], ['进行性延髓麻痹', 1.5, '多在 1～2 年内死亡', PUR], ['进行性肌萎缩', 10, '病程可达 10 年或更长', ORG]];
    bars.forEach(function (b, i) { var y = 366 + i * 52; lbl(c4, 502, y, b[0], b[3], 'start', 13); S('rect', { x: 620, y: y - 12, width: 300 * Math.min(1, b[1] / 10), height: 14, rx: 7, fill: b[3], opacity: .8 }, c4); lbl(c4, 620, y + 20, b[2], MUT, 'start', 11.5, 600); });
    seq.tick = function (t) { seqIn([c1, c2, c3, c4], t, 100, 600); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var CH = '第十二章 运动神经元病';
  var HTML = {
    types: '<h2>运动神经元病（MND）</h2><p class="en">motor neuron disease</p>' + ul(['以上、下运动神经元损害为突出表现的慢性进行性神经系统变性疾病', '4 种临床类型：<b>肌萎缩侧索硬化（ALS，最常见）、进行性肌萎缩、进行性延髓麻痹、原发性侧索硬化</b>', '多为中老年发病，中位生存期 3～5 年，男性多于女性', '共同特点：中年以后隐袭起病、慢性进行性加重；上、下运动神经元损害所致肌无力、肌萎缩、肌束颤动、延髓麻痹及锥体束征的不同组合；<b>无感觉障碍</b>；肌电图神经源性损害；脑脊液正常；影像学无异常']) + ref(CH, 236),
    als: '<h2>肌萎缩侧索硬化（ALS）</h2><p class="en">amyotrophic lateral sclerosis</p>' + ul(['30～60 岁发病，多数 50 岁以上，男性多于女性；上、下运动神经元同时损害', '<b>下运动神经元</b>：首发多为一侧或双侧手指活动笨拙、无力，随后手部小肌肉萎缩（大、小鱼际肌，骨间肌，蚓状肌），双手可呈鹰爪形，逐渐延及前臂、上臂和肩胛带，再到躯干、颈部，最后面肌和咽喉肌；受累部位常有明显<b>肌束颤动</b>', '<b>上运动神经元</b>：双上肢肌萎缩、肌张力不高，但腱反射亢进、Hoffmann 征阳性；双下肢痉挛性瘫痪，肌张力高、腱反射亢进、Babinski 征阳性', '一般<b>无客观感觉障碍</b>（常有主观麻木），括约肌功能良好，意识始终清醒', '晚期延髓麻痹（少数为首发）：舌肌先受累，萎缩、肌束颤动、伸舌无力，继而构音不清、吞咽困难；可有假性延髓麻痹；口轮匝肌受累最明显，<b>眼外肌一般不受影响</b>']) + ref(CH, 236),
    emg: '<h2>辅助检查</h2><p class="en">肌电图有很高的诊断价值</p>' + ul(['肌电图呈典型<b>神经源性损害</b>：延髓、颈、胸与腰骶不同节段支配的肌肉出现进行性失神经支配和慢性神经再生支配', '静息时纤颤电位、正锐波；小力收缩时运动单位时限增宽、波幅增大、多相波增加；大力收缩时募集相减少，呈单纯相', '运动神经传导：CMAP 波幅可减低，传导速度较少异常；<b>感觉神经传导多无异常</b>', '血清肌酸激酶正常或轻度增高；腰穿压力正常或偏低，脑脊液正常或蛋白轻度增高', 'MRI 主要用于鉴别诊断；肌肉活检见神经源性肌萎缩']) + ref(CH, 237),
    dx: '<h2>修订的 El Escorial 诊断标准</h2><p class="en">世界神经病学联盟 1994 年提出、2000 年修订</p>' + ul(['必须符合：① 临床、电生理或病理检查显示下运动神经元病变的证据；② 临床检查显示上运动神经元病变的证据；③ 症状或体征在一个部位内扩展，或从一个部位扩展到其他部位', '同时排除：① 电生理或病理提示可能存在导致上、下运动神经元病变的其他疾病；② 神经影像提示可能存在导致上述变化的其他疾病', '四个部位：延髓、颈髓、胸髓、腰骶髓']) + '<div class="tw"><table><tr><th>分级</th><th>临床特点</th></tr><tr><td>确诊的 ALS</td><td>至少 3 个部位上、下运动神经元受累体征</td></tr><tr><td>很可能的 ALS</td><td>至少 2 个部位上、下运动神经元受累体征，且某些上运动神经元体征位于下运动神经元体征近端</td></tr><tr><td>实验室支持很可能的 ALS</td><td>只有 1 个部位上、下运动神经元受累，或 1 个部位上运动神经元受累加肌电图至少 2 个部位下运动神经元受累</td></tr><tr><td>可能的 ALS</td><td>只有 1 个部位上、下运动神经元受累；或 2 处以上上运动神经元体征；或下运动神经元体征位于上运动神经元体征近端</td></tr></table></div>' + ref(CH, 237),
    ddx: '<h2>鉴别诊断</h2>' + ul(['<b>颈椎病或腰椎病</b>：肌萎缩常局限于上肢，伴上肢或肩部疼痛，客观检查常有感觉障碍，可有括约肌障碍，无延髓麻痹；胸锁乳突肌和胸椎椎旁肌针极肌电图无异常；影像见骨质增生、椎间孔变窄、椎间盘变性或脱出', '<b>多灶性运动神经病（MMN）</b>：慢性局灶性下运动神经元损害，非对称性无力萎缩、肌束颤动，感觉受累很轻，腱反射可保留；多灶性运动传导阻滞，血清抗 GM1 抗体升高，IVIg 有效', '<b>脊髓性肌萎缩（SMA）</b>：遗传性（多为隐性），与 5 号染色体运动神经元存活基因相关；进行性对称性近端肌无力萎缩，只累及下运动神经元', '<b>颈段脊髓肿瘤</b>：一般无肌束颤动，常有神经根痛和传导束性感觉障碍，椎管阻塞、脑脊液蛋白增高，CT 或 MRI 见占位', '<b>延髓和脊髓空洞症</b>：进展缓慢，常合并其他畸形，有节段性分离性感觉障碍，MRI 见空洞']) + ref(CH, 237),
    others: '<h2>其他运动神经元病</h2>' + ul(['<b>进行性肌萎缩（PMA）</b>：20～50 岁（多在 30 岁左右）发病，男性多；主要累及脊髓前角，下运动神经元表现：手小肌肉萎缩起病，肌张力降低、肌束颤动、腱反射减弱、病理反射阴性；无感觉和括约肌障碍；病程可达 10 年或更长', '<b>进行性延髓麻痹（PBP）</b>：少见，40～50 岁以后起病；进行性发音不清、声嘶、吞咽困难、饮水呛咳、咀嚼无力；舌肌明显萎缩伴肌束颤动，咽反射消失；累及双侧皮质脑干束时有强哭强笑、下颌反射亢进，真性与假性延髓麻痹共存；多在 1～2 年内因呼吸肌麻痹或肺部感染死亡', '<b>原发性侧索硬化（PLS）</b>：罕见，中年以后隐袭起病；双下肢对称性僵硬、乏力，剪刀步态，渐累及双上肢；痉挛性肌张力增高、腱反射亢进、病理征阳性，一般无肌萎缩和肌束颤动；感觉和括约肌不受累；进展较 ALS 慢', '<b>特殊类型</b>：连枷臂/连枷腿综合征；ALS 叠加综合征；FTLD-MND 疾病谱（TDP-43、C9orf72）']) + ref(CH, 238),
    tx: '<h2>治疗与预后</h2>' + ul(['目前无有效治愈手段，旨在改善生活质量、延缓进展', '<b>利鲁唑</b>：稳定电压门控钠通道的非激活状态、抑制突触前谷氨酸释放、激活突触后谷氨酸受体促进谷氨酸摄取；可延缓病情、延长延髓麻痹患者生存期', '<b>依达拉奉</b>：自由基清除剂，可延缓部分患者进展', '对症：吞咽困难鼻饲，呼吸衰竭气管切开并机械通气；处理构音、痉挛、疼痛、营养障碍', '预后：ALS 持续进展，多于 5 年内死于呼吸肌麻痹或肺部感染，少数生存 10 余年']) + ref(CH, 238)
  };
  var TABLE = '<h2>四型对照</h2><div class="tw"><table><tr><th></th><th>ALS</th><th>进行性肌萎缩</th><th>进行性延髓麻痹</th><th>原发性侧索硬化</th></tr>' +
    '<tr><td>受累</td><td>上 + 下运动神经元</td><td>下运动神经元（前角）</td><td>延髓运动核，可伴皮质脑干束</td><td>上运动神经元（锥体束）</td></tr>' +
    '<tr><td>发病年龄</td><td>30～60 岁，多 50 岁以上</td><td>20～50 岁，多 30 岁左右</td><td>40～50 岁以后</td><td>中年以后</td></tr>' +
    '<tr><td>典型表现</td><td>手肌萎缩 + 肌束颤动 + 反射亢进、病理征</td><td>手肌萎缩、肌张力低、反射减弱、病理征阴性</td><td>构音、吞咽困难，舌肌萎缩颤动，真假性延髓麻痹并存</td><td>双下肢痉挛、剪刀步态，无萎缩</td></tr>' +
    '<tr><td>进展</td><td>多于 5 年内死亡</td><td>慢，可达 10 年以上</td><td>快，1～2 年</td><td>慢于 ALS</td></tr></table></div>';
  var QUIZ = [
    { q: '运动神经元病中最常见的类型是', o: ['肌萎缩侧索硬化', '进行性肌萎缩', '进行性延髓麻痹', '原发性侧索硬化', '连枷臂综合征'], a: 0, why: '4 种类型中以肌萎缩侧索硬化最常见。', id: 'types' },
    { q: '只累及上运动神经元的运动神经元病是', o: ['ALS', '进行性肌萎缩', '进行性延髓麻痹', '原发性侧索硬化', '脊髓性肌萎缩'], a: 3, why: 'PLS：痉挛性瘫痪，一般无肌萎缩和肌束颤动。', id: 'types' },
    { q: 'ALS 最常见的首发表现是', o: ['双下肢感觉异常', '一侧或双侧手指活动笨拙、无力，手部小肌肉萎缩', '眼睑下垂', '尿便障碍', '认知障碍'], a: 1, why: '常见首发为手指笨拙无力，随后大小鱼际肌、骨间肌、蚓状肌萎缩。', id: 'als' },
    { q: '关于 ALS，错误的是', o: ['可有肌束颤动', '上肢萎缩但腱反射亢进', '常有客观感觉障碍', '括约肌功能常保持良好', '眼外肌一般不受影响'], a: 2, why: 'ALS 一般无客观感觉障碍，可有主观麻木。', id: 'als' },
    { q: '对 ALS 诊断价值最高的检查是', o: ['头颅 CT', '肌电图', '脑脊液检查', '血清肌酸激酶', '脑电图'], a: 1, why: '肌电图有很高的诊断价值，呈典型神经源性损害。', id: 'emg' },
    { q: 'ALS 的神经传导检查特点是', o: ['感觉传导明显异常', '运动传导速度明显减慢', 'CMAP 波幅可减低，感觉传导多正常', '多灶性传导阻滞', '重复电刺激递减'], a: 2, why: 'CMAP 波幅可减低，较少出现运动传导速度异常，感觉神经传导多无异常。', id: 'emg' },
    { q: '修订的 El Escorial 标准中，确诊 ALS 需要', o: ['1 个部位上、下运动神经元受累', '至少 2 个部位', '至少 3 个部位上、下运动神经元受累体征', '只需肌电图异常', '有家族史'], a: 2, why: '确诊：至少 3 个部位（延髓、颈、胸、腰骶中）上、下运动神经元受累体征。', id: 'dx' },
    { q: '与 ALS 鉴别时，支持颈椎病的是', o: ['舌肌萎缩伴肌束颤动', '胸锁乳突肌肌电图异常', '上肢疼痛、客观感觉障碍、肌萎缩局限于上肢', '多个节段广泛失神经', '下颌反射亢进'], a: 2, why: '颈椎病萎缩局限、伴疼痛和感觉障碍，胸锁乳突肌、胸椎椎旁肌肌电图正常。', id: 'ddx' },
    { q: '非对称性肢体无力萎缩、多灶性运动传导阻滞、抗 GM1 抗体升高、IVIg 有效，最可能是', o: ['ALS', '多灶性运动神经病', '脊髓性肌萎缩', '颈椎病', '脊髓空洞症'], a: 1, why: 'MMN 的特点。', id: 'ddx' },
    { q: '真性与假性延髓麻痹可以并存的是', o: ['进行性肌萎缩', '进行性延髓麻痹', '原发性侧索硬化', '重症肌无力', '吉兰-巴雷综合征'], a: 1, why: 'PBP 同时损害双侧皮质脑干束时，真性和假性延髓麻痹共存。', id: 'others' },
    { q: '可延缓 ALS 病情进展的药物是', o: ['左旋多巴', '利鲁唑', '溴吡斯的明', '卡马西平', '甲泼尼龙'], a: 1, why: '利鲁唑可延缓病情、延长生存期；依达拉奉可延缓部分患者进展。', id: 'tx' },
    { q: 'ALS 患者最常见的死因是', o: ['脑疝', '呼吸肌麻痹或肺部感染', '心律失常', '消化道出血', '肾衰竭'], a: 1, why: '多于 5 年内死于呼吸肌麻痹或肺部感染。', id: 'tx' }
  ];

  Sh.mount({
    title: '运动神经元病图解',
    sub: '第十二章：ALS、进行性肌萎缩、进行性延髓麻痹、原发性侧索硬化各坏在哪，ALS 的体征组合、肌电图、El Escorial 诊断分级、鉴别诊断与治疗预后',
    items: ITEMS, defaultId: 'types', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '四型对照'
  });
})();
