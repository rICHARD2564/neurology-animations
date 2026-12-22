(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)';
  var SKIN = '#d9b08c', SKIN2 = '#a87d5a';
  var ITEMS = [
    { id: 'def', name: '先分清三个概念：癫痫发作、癫痫、癫痫综合征', short: '三个概念', group: '先确定是不是癫痫', cap: '2 次非诱发性发作、间隔 ≥24 小时即可诊断癫痫；发作间期脑电图正常不能否定', tourMs: 11000 },
    { id: 'pnes', name: '假性癫痫发作（心因性非癫痫性发作）', short: '假性发作', group: '五类鉴别', cap: '关键：发作时无癫痫样放电、抗癫痫药无效；眼睑紧闭、能对抗被动运动', tourMs: 11000 },
    { id: 'syncope', name: '晕厥：全脑低灌注', short: '晕厥', group: '五类鉴别', cap: '多在站立时发生，先头晕、大汗、面色苍白；抽搐、尿失禁、舌咬伤少见', tourMs: 11000 },
    { id: 'migraine', name: '偏头痛：头痛重、脑电图无棘波', short: '偏头痛', group: '五类鉴别', cap: '癫痫头痛轻、在发作前后；复杂视幻觉以癫痫多见；偏头痛意识障碍缓、易唤醒', tourMs: 11000 },
    { id: 'tia', name: 'TIA：缺失症状为主', short: 'TIA', group: '五类鉴别', cap: 'TIA 多见于老年人，以瘫痪、感觉减退等缺失症状为主；癫痫多为抽搐、感觉异常', tourMs: 11000 },
    { id: 'hypo', name: '低血糖症：发作时查血糖', short: '低血糖症', group: '五类鉴别', cap: '血糖 <2 mmol/L 可有抽动、强直发作伴意识丧失；见于胰岛细胞瘤、服降糖药的 2 型糖尿病', tourMs: 10000 },
    { id: 'sa', name: '简答题：与哪五类疾病鉴别', short: '简答模板', group: '答题', cap: '假性癫痫发作、晕厥、偏头痛、TIA、低血糖症；先确认是不是癫痫发作，再逐条写鉴别点', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { def: rDef, pnes: rPnes, syncope: rSyn, migraine: rMig, tia: rTia, hypo: rHypo, sa: rSa };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || INK }); }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || INK; return t; }
  function blk(g, x, y, s, size, width, color, weight) { return Sh.block(g, x, y, s, { size: size, width: width, lh: Math.round(size * 1.38), attrs: color || weight ? { fill: color || INK, 'font-weight': weight || 400 } : null }); }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function bolt(g, x, y, s, color) { return S('path', { d: 'M' + (x + 4 * s) + ',' + (y - 16 * s) + ' L' + (x - 7 * s) + ',' + (y + 2 * s) + ' L' + (x) + ',' + (y + 2 * s) + ' L' + (x - 4 * s) + ',' + (y + 16 * s) + ' L' + (x + 8 * s) + ',' + (y - 3 * s) + ' L' + (x + 1 * s) + ',' + (y - 3 * s) + ' Z', fill: color || ORG }, g); }
  // 脑电波形
  function eeg(g, x, y, w, kind, color, amp) {
    var d = 'M' + x + ',' + y, a = amp || 1;
    for (var i = 1; i <= w; i += 2) {
      var px = x + i, v;
      if (kind === 'normal') v = 5 * Math.sin(i / 2.4) + 2 * Math.sin(i / 1.1);
      else if (kind === 'slow') v = 13 * Math.sin(i / 10) + 2 * Math.sin(i / 1.7);
      else { var ph = i % 62; v = ph < 4 ? -30 * (ph / 4) : ph < 8 ? -30 + 44 * ((ph - 4) / 4) : ph < 40 ? 14 * Math.sin((ph - 8) / 32 * Math.PI) : 2 * Math.sin(i / 1.6); }
      d += ' L' + px.toFixed(1) + ',' + (y + v * a).toFixed(1);
    }
    return S('path', { d: d, fill: 'none', stroke: color || INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g);
  }
  // 脸
  function face(g, x, y, kind) {
    var f = S('g', null, g), pale = kind === 'syncope';
    S('ellipse', { cx: x, cy: y, rx: 44, ry: 52, fill: pale ? '#eadfd2' : SKIN, stroke: SKIN2, 'stroke-width': 1.5 }, f);
    S('path', { d: 'M' + (x - 44) + ',' + (y - 8) + ' C' + (x - 46) + ',' + (y - 62) + ' ' + (x + 46) + ',' + (y - 62) + ' ' + (x + 44) + ',' + (y - 8) + ' C' + (x + 30) + ',' + (y - 40) + ' ' + (x - 30) + ',' + (y - 40) + ' ' + (x - 44) + ',' + (y - 8) + ' Z', fill: '#3a2a20' }, f);
    [-1, 1].forEach(function (k) {
      var ex = x + k * 17, ey = y - 4;
      if (kind === 'epi') { S('ellipse', { cx: ex, cy: ey, rx: 9, ry: 6, fill: '#fff', stroke: '#5a3e2b' }, f); S('circle', { cx: ex, cy: ey - 5, r: 4.2, fill: '#222' }, f); }
      else if (kind === 'pnes') { S('path', { d: 'M' + (ex - 9) + ',' + ey + ' Q' + ex + ',' + (ey + 5) + ' ' + (ex + 9) + ',' + ey, fill: 'none', stroke: '#3a2a20', 'stroke-width': 2.4 }, f); S('path', { d: 'M' + (ex - 9) + ',' + (ey - 4) + ' L' + (ex + 9) + ',' + (ey - 7), fill: 'none', stroke: '#3a2a20', 'stroke-width': 2 }, f); }
      else { S('path', { d: 'M' + (ex - 8) + ',' + ey + ' Q' + ex + ',' + (ey + 3) + ' ' + (ex + 8) + ',' + ey, fill: 'none', stroke: '#6b5444', 'stroke-width': 1.8 }, f); }
    });
    if (kind === 'epi') { S('path', { d: 'M' + (x - 12) + ',' + (y + 26) + ' Q' + x + ',' + (y + 22) + ' ' + (x + 12) + ',' + (y + 26), fill: 'none', stroke: '#6a46b8', 'stroke-width': 4, 'stroke-linecap': 'round' }, f); S('ellipse', { cx: x, cy: y + 18, rx: 30, ry: 16, fill: '#6a46b8', opacity: .18 }, f); }
    if (kind === 'pnes') { S('path', { d: 'M' + (x - 13) + ',' + (y + 22) + ' Q' + x + ',' + (y + 34) + ' ' + (x + 13) + ',' + (y + 22) + ' Z', fill: '#7a2a2a' }, f); [-1, 1].forEach(function (k) { S('ellipse', { cx: x + k * 26, cy: y + 12, rx: 9, ry: 6, fill: '#e46b6b', opacity: .55 }, f); }); }
    if (kind === 'syncope') { S('path', { d: 'M' + (x - 10) + ',' + (y + 26) + ' L' + (x + 10) + ',' + (y + 26), stroke: '#8a7060', 'stroke-width': 2 }, f); [[x + 34, y - 22], [x - 36, y - 18]].forEach(function (p) { S('path', { d: 'M' + p[0] + ',' + (p[1] - 6) + ' Q' + (p[0] + 5) + ',' + (p[1] + 2) + ' ' + p[0] + ',' + (p[1] + 5) + ' Q' + (p[0] - 5) + ',' + (p[1] + 2) + ' ' + p[0] + ',' + (p[1] - 6) + ' Z', fill: '#8fd0ff' }, f); }); }
    return f;
  }
  // 两列对照表
  function cmpRows(g, x, y, rows, o) {
    o = o || {};
    var lw = o.lw || 84, cw = o.cw || 180, rh = o.rh || 44, size = o.size || 12, els = [];
    var hd = G(g, 1);
    lbl(hd, x + lw + 10, y, o.h1 || '癫痫发作', o.c1 || LES, 'start', 13); lbl(hd, x + lw + cw + 22, y, o.h2 || '', o.c2 || BLUE, 'start', 13);
    rows.forEach(function (r, i) {
      var gg = G(g), yy = y + 12 + i * rh;
      S('rect', { x: x, y: yy, width: lw + cw * 2 + 30, height: rh - 4, rx: 7, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, gg);
      blk(gg, x + 8, yy + 17, r[0], 11.5, lw - 8, MUT, 700);
      blk(gg, x + lw + 10, yy + 17, r[1], size, cw - 12);
      blk(gg, x + lw + cw + 22, yy + 17, r[2], size, cw);
      els.push(gg);
    });
    return els;
  }

  /* ---------- 三个概念 ---------- */
  function rDef() {
    var g = L.root;
    title('先分清三个概念：癫痫发作、癫痫、癫痫综合征');
    panel(20, 48, 450, 484, '定义（教材 p305）', MUT);
    var defs = [
      ['癫痫发作', 'epileptic seizure', '神经元高度同步化异常放电所致的脑功能失调；发作性、短暂性、刻板性、重复性', 1],
      ['癫痫', 'epilepsy', '以反复癫痫发作为共同特征的慢性脑部疾病状态；不是单一疾病，病因和表现各异', 2],
      ['癫痫综合征', 'epilepsy syndrome', '由特定病因所致，具有特征性临床和脑电图表现的癫痫', 3]
    ];
    var els = [];
    defs.forEach(function (d, i) {
      var gg = G(g), y = 84 + i * 148;
      H.rr(gg, 34, y, 422, 136, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
      S('rect', { x: 34, y: y, width: 6, height: 136, rx: 3, fill: [ORG, LES, PUR][i] }, gg);
      if (d[3] === 1) bolt(gg, 74, y + 46, 1.3, ORG);
      if (d[3] === 2) { bolt(gg, 62, y + 46, 1, LES); bolt(gg, 84, y + 46, 1, LES); }
      if (d[3] === 3) eeg(gg, 52, y + 46, 44, 'spike', PUR, .55);
      lbl(gg, 112, y + 34, d[0], [ORG, LES, PUR][i], 'start', 16);
      lbl(gg, 112 + d[0].length * 16 + 10, y + 34, d[1], MUT, 'start', 12, 600);
      blk(gg, 112, y + 66, d[2], 13.5, 330);
      els.push(gg);
    });
    panel(486, 48, 454, 214, '什么时候可以诊断癫痫（p312）', MUT);
    var tl = G(g);
    H.path(tl, 'M506,176 L920,176', { stroke: MUT, sw: 1.6, arrow: true });
    bolt(tl, 556, 150, 1.2, LES); lbl(tl, 556, 204, '非诱发性发作 ①', LES, 'middle', 12.5);
    var gb = S('g', { opacity: .55 }, tl); bolt(gb, 680, 150, 1, MUT); H.path(gb, 'M664,134 L696,166 M696,134 L664,166', { stroke: MUT, sw: 2 });
    lbl(tl, 680, 204, '发热、低血糖诱发', MUT, 'middle', 12, 600); lbl(tl, 680, 220, '（不算）', MUT, 'middle', 12, 600);
    bolt(tl, 812, 150, 1.2, LES); lbl(tl, 812, 204, '非诱发性发作 ②', LES, 'middle', 12.5);
    H.path(tl, 'M556,120 L556,112 L812,112 L812,120', { stroke: OK, sw: 1.6 });
    lbl(tl, 684, 104, '间隔至少 24 小时 → 可诊断癫痫', OK, 'middle', 13);
    lbl(tl, 506, 248, '诊断标准：出现 2 次（间隔至少 24 小时）非诱发性癫痫发作', INK, 'start', 12.5, 600);
    panel(486, 274, 454, 258, '诊断三步与脑电图（p311–312）', MUT);
    var st = G(g);
    [['① 是不是癫痫发作', 500], ['② 哪种发作类型', 650], ['③ 是否特定综合征', 800]].forEach(function (b, i) {
      H.rr(st, b[1], 314, 128, 44, { fill: 'var(--pan)', stroke: i === 0 ? ORG : 'var(--line)', sw: i === 0 ? 2 : 1, rx: 9 });
      lbl(st, b[1] + 64, 341, b[0], i === 0 ? ORG : INK, 'middle', 13);
      if (i < 2) H.arrow(st, b[1] + 130, 336, b[1] + 148, 336, { stroke: MUT, sw: 1.6 });
    });
    lbl(st, 500, 382, '同时考虑病因和共患病；病史要问目击者，问清最初的症状', MUT, 'start', 12, 600);
    var bars = G(g);
    lbl(bars, 500, 414, '脑电图检出发作间期放电', INK, 'start', 13);
    [['常规头皮脑电图', .45, '40%–50%'], ['长程视频脑电图', .75, '70%–80%']].forEach(function (b, i) {
      var y = 430 + i * 38;
      lbl(bars, 500, y + 13, b[0], MUT, 'start', 12, 600);
      S('rect', { x: 610, y: y, width: 240, height: 16, rx: 8, fill: 'var(--pan)', stroke: 'var(--line)' }, bars);
      S('rect', { x: 610, y: y, width: 240 * b[1], height: 16, rx: 8, fill: i ? OK : ORG, opacity: .85 }, bars);
      lbl(bars, 860, y + 13, b[2], i ? OK : ORG, 'start', 12.5);
    });
    lbl(bars, 500, 518, '发作间期脑电图正常，不能否定癫痫', LES, 'start', 13);
    seq.tick = function (t) { seqIn(els, t, 100, 350); seqIn([tl, st, bars], t, 1200, 700); };
  }

  /* ---------- 假性发作 ---------- */
  function rPnes() {
    var g = L.root;
    title('假性癫痫发作（心因性非癫痫性发作）');
    panel(20, 48, 430, 484, '', MUT);
    var cols = [[128, '癫痫发作', LES, 'epi'], [342, '假性发作', BLUE, 'pnes']], els = [];
    cols.forEach(function (c) {
      var gg = G(g);
      lbl(gg, c[0], 84, c[1], c[2], 'middle', 15);
      face(gg, c[0], 152, c[3]);
      els.push(gg);
    });
    var t1 = G(g);
    blk(t1, 40, 228, '眼球上翻或偏向一侧，瞳孔散大，对光反射消失；口唇发绀', 12, 180);
    blk(t1, 256, 228, '眼睑紧闭，眼球乱动，瞳孔正常，对光反射存在；面色苍白或发红', 12, 180);
    els.push(t1);
    var e1 = G(g);
    lbl(e1, 40, 300, '发作期脑电图', MUT, 'start', 12, 600);
    eeg(e1, 40, 334, 176, 'spike', LES, .8); eeg(e1, 254, 334, 176, 'normal', BLUE);
    lbl(e1, 128, 372, '与发作吻合的癫痫样放电', LES, 'middle', 12); lbl(e1, 342, 372, '少有异常', BLUE, 'middle', 12);
    els.push(e1);
    var d1 = G(g);
    lbl(d1, 40, 404, '持续时间与终止', MUT, 'start', 12, 600);
    S('rect', { x: 40, y: 414, width: 50, height: 14, rx: 7, fill: LES }, d1); lbl(d1, 98, 426, '数秒到数分钟，自行停止', LES, 'start', 12);
    var lb = S('rect', { x: 40, y: 438, width: 10, height: 14, rx: 7, fill: BLUE }, d1); lbl(d1, 40, 470, '可长达数小时，需要安慰及暗示', BLUE, 'start', 12);
    els.push(d1);
    var b1 = G(g);
    lbl(b1, 40, 506, 'Babinski 征：癫痫常（+），假性发作（-）', INK, 'start', 13);
    els.push(b1);
    panel(466, 48, 474, 484, '表 17-3 其余要点', MUT);
    var key = G(g);
    H.rr(key, 480, 80, 446, 46, { fill: 'color-mix(in srgb,var(--ok) 14%,var(--pan))', stroke: OK, sw: 1.6, rx: 9 });
    blk(key, 492, 99, '鉴别关键：发作时脑电图无相应的癫痫样放电，抗癫痫发作治疗无效', 13, 424, OK, 700);
    var rows = cmpRows(g, 480, 148, [
      ['发作场合', '任何场合', '有精神诱因，有人在场'],
      ['发作特点', '突然发病，形式刻板，动作同步协调', '发病较缓，喊叫抽动，动作夸张不同步'],
      ['意识', '多意识丧失', '或保留，可对刺激有反应'],
      ['对抗被动运动', '不能', '可以'],
      ['摔伤、尿失禁', '可发生', '少有'],
      ['发作后', '意识模糊、嗜睡、头痛', '一切如常'],
      ['合并情况', '10%～20% 癫痫患者伴有假性发作', '10% 假性发作者同时有癫痫']
    ], { lw: 92, cw: 168, rh: 50, h2: '假性发作', size: 12 });
    seq.tick = function (t) { seqIn(els, t, 100, 450); if (t > 300 && !key.__on) { key.__on = 1; Sh.fade(key, 1, 400); } seqIn(rows, t, 2600, 300); var u = Sh.ease(Math.min(1, Math.max(0, (t - 1800) / 2200))); lb.setAttribute('width', (10 + 380 * u).toFixed(1)); };
  }

  /* ---------- 晕厥 ---------- */
  function rSyn() {
    var g = L.root;
    title('晕厥：全脑低灌注，伴姿势张力丧失的意识丧失');
    panel(20, 48, 430, 484, '一次典型晕厥的三期（p68）', MUT);
    var PH = [['晕厥前期', ORG, '乏力、头晕、恶心、面色苍白、大汗、视物不清、心动过速'], ['晕厥期', LES, '意识丧失；血压下降、脉弱、瞳孔散大，心动过速转为心动过缓'], ['恢复期', OK, '很快恢复；可留有头晕、乏力、面色苍白，休息后完全消失']];
    var chips = PH.map(function (p, i) { var gg = S('g', { opacity: .35 }, g); H.rr(gg, 36 + i * 134, 86, 128, 28, { fill: 'var(--pan)', stroke: p[1], rx: 8 }); lbl(gg, 100 + i * 134, 105, p[0], p[1], 'middle', 13.5); return gg; });
    S('path', { d: 'M36,311 L434,311', stroke: MUT, 'stroke-width': 2 }, g);
    var fw = S('g', null, g), man = window.Walker.side(fw, 0, 0, .55, { nose: 1 }), eyeOpen = man.head.querySelectorAll('circle')[1], eyeShut = S('path', { d: 'M5,-1 L13,-1', class: 'eyec', opacity: 0 }, man.head);
    var sweat = [0, 1, 2].map(function () { return S('path', { fill: '#5fb6ff' }, g); }), say = lbl(g, 300, 150, '', ORG, 'start', 13), ptx = S('g', null, g), pk = -1;
    // 脑灌注曲线，和人物同步
    var gr = S('g', null, g); lbl(gr, 36, 386, '脑灌注', MUT, 'start', 12, 700); H.path(gr, 'M40,494 L432,494', { stroke: 'var(--line)', sw: 1.2 }); H.path(gr, 'M40,460 L432,460', { stroke: LES, sw: 1.4, dash: '5 4' }); lbl(gr, 430, 454, '低于这条线就昏倒', LES, 'end', 11.5, 600);
    function perf(v) { return v < .1 ? 1 : v < .4 ? 1 - .62 * (v - .1) / .3 : v < .46 ? .38 - .2 * (v - .4) / .06 : v < .6 ? .18 + .72 * (v - .46) / .14 : v < .7 ? .9 + .1 * (v - .6) / .1 : 1; }
    function py(v) { return 494 - 96 * perf(v); }
    var curve = S('path', { d: '', fill: 'none', stroke: BLUE, 'stroke-width': 3, 'stroke-linecap': 'round' }, gr), dot = S('circle', { r: 6, fill: BLUE, stroke: 'var(--pan)', 'stroke-width': 2 }, gr);
    lbl(g, 235, 520, '多在站立时发生；一平卧脑血流就恢复，人很快清醒', INK, 'middle', 13);
    panel(466, 48, 474, 484, '表 3-7 癫痫发作 vs 晕厥', MUT);
    var rows = cmpRows(g, 480, 104, [
      ['先兆', '视觉、味觉、听觉、感觉异常或无', '头晕、视物模糊、大汗、恶心、心悸'],
      ['与体位', '无关', '通常在站立时'],
      ['皮肤颜色', '青紫或正常', '苍白'],
      ['抽搐、尿失禁或舌咬伤', '常见', '无或少见'],
      ['发作后头痛或意识模糊', '常见', '无或少见'],
      ['定位体征 / 心血管异常', '可有 / 无', '无 / 常有'],
      ['发作间期脑电图', '异常', '多正常']
    ], { lw: 96, cw: 166, rh: 42, h2: '晕厥', size: 12 });
    var cz = G(g);
    lbl(cz, 482, 434, '晕厥的原因（表 3-6）', MUT, 'start', 12.5);
    [['神经介导性', '血管迷走性、情境性（排尿、咳嗽）、颈动脉窦'], ['心源性', '心律失常、瓣膜病、心梗等'], ['直立性低血压', '自主神经障碍、药物']].forEach(function (c, i) {
      var x = 482 + i * 150;
      H.rr(cz, x, 444, 142, 78, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 8 });
      lbl(cz, x + 8, 464, c[0], ORG, 'start', 12.5);
      blk(cz, x + 8, 484, c[1], 11.5, 128);
    });
    seq.tick = function (t) {
      var u = (t % 11000) / 11000, k = u < .42 ? 0 : u < .6 ? 1 : 2;
      function q(a, b) { return Sh.ease(Math.max(0, Math.min(1, (u - a) / (b - a)))); }
      var sick = q(.1, .3) * (1 - q(.4, .44)), fall = q(.4, .47), sit = q(.63, .72), stand = q(.75, .86), dn = fall * (1 - stand), ly = fall * (1 - sit), sway = 4 * sick * Math.sin(t / 260);
      var lh = 90 * dn - 26 * sit * (1 - stand), lk = 70 * Math.sin(Math.PI * fall) * (fall < 1 ? 1 : 0) + 58 * sit * (1 - stand);
      man({ lean: -90 * ly + sway + 22 * Math.sin(Math.PI * stand), head: 14 * sick - 8 * ly, F: { h: lh, k: lk, a: 0 }, B: { h: lh - 4 * (1 - dn) - 3, k: lk + 3, a: 0 }, aF: { s: 6 + 34 * sick + 82 * ly + 30 * sit * (1 - stand), e: 8 + 108 * sick }, aB: { s: -6 + 92 * ly + 30 * sit * (1 - stand), e: 8 } });
      var X = 206, Y = 308 - 5 * dn; fw.setAttribute('transform', 'translate(' + X + ',' + Y.toFixed(1) + ')'); fw.style.setProperty('--skin', u > .16 && u < .7 ? '#e6dccf' : '');
      var out = u > .43 && u < .6; eyeOpen.setAttribute('opacity', out ? 0 : 1); eyeShut.setAttribute('opacity', out ? 1 : 0);
      var hd = man.loc.head, hx = X + hd[0] * .55, hy = Y + hd[1] * .55;
      sweat.forEach(function (e, i) { var f = (t / 900 + i / 3) % 1, x = hx - 15 + i * 13, y = hy - 4 + 24 * f; e.setAttribute('d', 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' q-4,7 0,8 q4,-1 0,-8 Z'); e.setAttribute('opacity', sick > .5 ? (1 - f).toFixed(2) : 0); });
      say.textContent = k === 0 && sick > .3 ? '“眼前发黑……”' : out ? '叫不醒，脉弱' : k === 2 && u > .66 ? '自己醒了，对答切题' : ''; say.setAttribute('style', 'fill:' + PH[k][1]);
      if (k !== pk) { pk = k; chips.forEach(function (c, i) { c.setAttribute('opacity', i === k ? 1 : .35); }); ptx.innerHTML = ''; blk(ptx, 40, 334, PH[k][2], 13, 392); }
      var pts = []; for (var i = 0; i <= 90; i++) { var v = Math.min(u, i / 90); pts.push((40 + v * 392).toFixed(1) + ',' + py(v).toFixed(1)); if (i / 90 >= u) break; } curve.setAttribute('d', 'M' + pts.join(' L') + (pts.length < 2 ? ' l.1,0' : '')); dot.setAttribute('cx', (40 + u * 392).toFixed(1)); dot.setAttribute('cy', py(u).toFixed(1)); curve.setAttribute('stroke', perf(u) < .36 ? LES : BLUE); dot.setAttribute('fill', perf(u) < .36 ? LES : BLUE);
      seqIn(rows, t, 2200, 300); if (t > 4400 && !cz.__on) { cz.__on = 1; Sh.fade(cz, 1, 400); }
    };
  }

  /* ---------- 偏头痛 ---------- */
  function rMig() {
    var g = L.root;
    title('偏头痛与癫痫：四个鉴别点（教材 p312）');
    var cells = [
      [20, 48, '① 头痛', '癫痫头痛较轻，多在发作前后；偏头痛以偏侧或双侧剧烈头痛为主要症状'],
      [490, 48, '② 脑电图', '癫痫为阵发性棘波或棘-慢复合波；偏头痛主要为局灶性慢波或正常'],
      [20, 292, '③ 视幻觉', '简单视幻觉二者均可出现；复杂视幻觉以癫痫常见'],
      [490, 292, '④ 意识障碍', '癫痫突然发生、很快终止、程度重；基底动脉型偏头痛发生较缓慢、易唤醒']
    ];
    var els = [];
    cells.forEach(function (c, i) {
      var gg = G(g);
      S('rect', { x: c[0], y: c[1], width: 450, height: 232, rx: 12, class: 'pc' }, gg);
      lbl(gg, c[0] + 16, c[1] + 26, c[2], ORG, 'start', 15);
      blk(gg, c[0] + 16, c[1] + 50, c[3], 13, 420);
      var x0 = c[0] + 24, y0 = c[1] + 100;
      if (i === 0) {
        lbl(gg, x0, y0 + 22, '癫痫', LES, 'start', 12.5); bolt(gg, x0 + 70, y0 + 16, .9, LES);
        S('path', { d: 'M' + (x0 + 84) + ',' + (y0 + 28) + ' C' + (x0 + 100) + ',' + (y0 + 14) + ' ' + (x0 + 130) + ',' + (y0 + 14) + ' ' + (x0 + 150) + ',' + (y0 + 28) + ' Z', fill: LES, opacity: .5 }, gg); lbl(gg, x0 + 158, y0 + 24, '发作后轻度头痛', MUT, 'start', 11.5, 600);
        lbl(gg, x0, y0 + 84, '偏头痛', BLUE, 'start', 12.5);
        S('path', { d: 'M' + (x0 + 60) + ',' + (y0 + 92) + ' C' + (x0 + 90) + ',' + (y0 + 30) + ' ' + (x0 + 300) + ',' + (y0 + 30) + ' ' + (x0 + 380) + ',' + (y0 + 92) + ' Z', fill: BLUE, opacity: .5 }, gg); lbl(gg, x0 + 220, y0 + 82, '剧烈头痛是主角，持续数小时', INK, 'middle', 11.5);
      }
      if (i === 1) {
        lbl(gg, x0, y0 + 4, '癫痫', LES, 'start', 12.5); eeg(gg, x0, y0 + 36, 390, 'spike', LES, .8);
        lbl(gg, x0, y0 + 76, '偏头痛', BLUE, 'start', 12.5); eeg(gg, x0, y0 + 104, 390, 'slow', BLUE);
      }
      if (i === 2) {
        H.rr(gg, x0, y0 - 4, 180, 110, { fill: '#0d0f14', stroke: 'var(--line)', rx: 8 });
        S('path', { d: 'M' + (x0 + 30) + ',' + (y0 + 50) + ' l14,-18 l14,18 l14,-18 l14,18 l14,-18 l14,18', fill: 'none', stroke: '#ffe27a', 'stroke-width': 2.4 }, gg);
        [[x0 + 40, y0 + 80], [x0 + 140, y0 + 24], [x0 + 150, y0 + 84]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4, fill: '#fff' }, gg); });
        lbl(gg, x0 + 90, y0 + 124, '简单视幻觉：二者均可', MUT, 'middle', 12, 600);
        H.rr(gg, x0 + 210, y0 - 4, 180, 110, { fill: '#0d0f14', stroke: LES, rx: 8 });
        S('path', { d: 'M' + (x0 + 240) + ',' + (y0 + 90) + ' L' + (x0 + 240) + ',' + (y0 + 50) + ' L' + (x0 + 270) + ',' + (y0 + 26) + ' L' + (x0 + 300) + ',' + (y0 + 50) + ' L' + (x0 + 300) + ',' + (y0 + 90) + ' Z', fill: 'none', stroke: '#9fd0ff', 'stroke-width': 2 }, gg);
        S('circle', { cx: x0 + 342, cy: y0 + 42, r: 9, fill: 'none', stroke: '#9fd0ff', 'stroke-width': 2 }, gg); S('path', { d: 'M' + (x0 + 342) + ',' + (y0 + 51) + ' L' + (x0 + 342) + ',' + (y0 + 78) + ' M' + (x0 + 330) + ',' + (y0 + 62) + ' L' + (x0 + 354) + ',' + (y0 + 62) + ' M' + (x0 + 342) + ',' + (y0 + 78) + ' L' + (x0 + 334) + ',' + (y0 + 94) + ' M' + (x0 + 342) + ',' + (y0 + 78) + ' L' + (x0 + 350) + ',' + (y0 + 94), stroke: '#9fd0ff', 'stroke-width': 2, fill: 'none' }, gg);
        lbl(gg, x0 + 300, y0 + 124, '复杂视幻觉：癫痫多见', LES, 'middle', 12);
      }
      if (i === 3) {
        H.path(gg, 'M' + x0 + ',' + (y0 + 4) + ' L' + (x0 + 396) + ',' + (y0 + 4), { stroke: 'var(--line)', sw: 1, dash: '3 3' });
        lbl(gg, x0 + 396, y0 - 2, '清醒', MUT, 'end', 11, 600);
        S('path', { d: 'M' + x0 + ',' + (y0 + 4) + ' L' + (x0 + 80) + ',' + (y0 + 4) + ' L' + (x0 + 88) + ',' + (y0 + 100) + ' L' + (x0 + 140) + ',' + (y0 + 100) + ' L' + (x0 + 150) + ',' + (y0 + 4) + ' L' + (x0 + 396) + ',' + (y0 + 4), fill: 'none', stroke: LES, 'stroke-width': 2.6 }, gg);
        S('path', { d: 'M' + x0 + ',' + (y0 + 4) + ' C' + (x0 + 150) + ',' + (y0 + 4) + ' ' + (x0 + 200) + ',' + (y0 + 54) + ' ' + (x0 + 260) + ',' + (y0 + 54) + ' C' + (x0 + 320) + ',' + (y0 + 54) + ' ' + (x0 + 350) + ',' + (y0 + 4) + ' ' + (x0 + 396) + ',' + (y0 + 4), fill: 'none', stroke: BLUE, 'stroke-width': 2.6 }, gg);
        lbl(gg, x0 + 114, y0 + 120, '癫痫：骤降、深、快恢复', LES, 'middle', 12); lbl(gg, x0 + 300, y0 + 76, '偏头痛：缓、浅、易唤醒', BLUE, 'middle', 12);
      }
      els.push(gg);
    });
    var nt = G(g);
    lbl(nt, 480, 532, '偏头痛也是癫痫常见的共患病，两者可以并存', MUT, 'middle', 12.5, 600);
    seq.tick = function (t) { seqIn(els, t, 100, 700); if (t > 3000 && !nt.__on) { nt.__on = 1; Sh.fade(nt, 1, 400); } };
  }

  /* ---------- TIA ---------- */
  function rTia() {
    var g = L.root;
    title('TIA 与癫痫：缺失症状还是刺激症状（教材 p312–313）');
    panel(20, 48, 540, 484, '', MUT);
    var els = [], W = window.Walker, F = [0, 1].map(function (i) {
      var x = 34 + i * 264, c = i ? LES : BLUE, gg = S('g', null, g); if (i) S('path', { d: 'M290,66 L290,300', stroke: 'var(--line)' }, gg);
      lbl(gg, x, 82, i ? '癫痫：刺激症状（多出来的）' : 'TIA：缺失症状（少了功能）', c, 'start', 14.5); S('path', { d: 'M' + x + ',296 L' + (x + 236) + ',296', stroke: MUT, 'stroke-width': 1.6 }, gg);
      var numb = S('g', null, gg), man = W.front(gg, x + 72, 293, .56), fx = S('g', null, gg), t1 = lbl(gg, x + 146, 150, '', c, 'start', 14), t2 = S('g', null, gg); return { x: x, man: man, fx: fx, t1: t1, t2: t2, c: c, k: '' };
    });
    var arm = S('path', { fill: 'none', stroke: BLUE, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, F[0].fx), sparks = [0, 1, 2, 3].map(function () { return S('path', { fill: 'none', stroke: '#f2b400', 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, F[1].fx); });
    function word(o, a, b) { if (o.k === a) return; o.k = a; o.t1.textContent = a; o.t2.innerHTML = ''; blk(o.t2, o.x + 146, 174, b, 12.5, 96); }
    var rows = cmpRows(g, 36, 326, [
      ['年龄与背景', '多见于老年人；动脉硬化、冠心病、高血压、糖尿病', '任何年龄，青少年多见；血管危险因素不突出'],
      ['持续时间', '数分钟到数小时', '多为数分钟，极少超过半小时'],
      ['脑电图', '无明显癫痫样放电', '可有癫痫样放电']
    ], { lw: 92, cw: 188, rh: 58, h1: 'TIA', h2: '癫痫', c1: BLUE, c2: LES, size: 12.5 });
    rows.forEach(function (r) { els.push(r); });
    panel(576, 48, 364, 484, '容易混的两种情况', ORG);
    var r1 = G(g);
    H.rr(r1, 590, 82, 336, 196, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
    lbl(r1, 604, 108, 'Todd 麻痹（p309）', ORG, 'start', 14);
    blk(r1, 604, 134, '局灶运动性发作严重时，发作后可留下短暂的肢体瘫痪。', 13, 306);
    blk(r1, 604, 192, '看点：瘫痪前有没有抽动；不要只看到"一过性偏瘫"就选 TIA。', 13, 306, LES, 700);
    var r2 = G(g);
    H.rr(r2, 590, 292, 336, 226, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
    lbl(r2, 604, 318, '短暂性全面性遗忘（TGA，p171）', ORG, 'start', 14);
    blk(r2, 604, 344, '突然的一过性记忆丧失，伴时间、空间定向障碍；无意识障碍，自知力存在，书写、计算、对话保留。', 13, 306);
    blk(r2, 604, 432, '多在 24 小时内缓解，遗留对发作期事件的遗忘；机制未明，癫痫也可能是原因之一。', 13, 306, MUT, 600);
    seq.tick = function (t) {
      var c = t % 9000, weak = c < 5600, up = Sh.ease(Math.max(0, Math.min(1, (c - 700) / 900))) * (1 - Sh.ease(Math.max(0, Math.min(1, (c - 8300) / 600)))), rec = Sh.ease(Math.max(0, Math.min(1, (c - 5600) / 900)));
      F[0].man({ R: { fx: -16, lift: 0 }, L: { fx: 16, lift: 0 }, lean: -3 * (1 - rec), aR: { abd: 6 + 118 * up * rec, elb: 4 }, aL: { abd: 6 + 118 * up, elb: 4 } });
      var q = F[0].man.pts; arm.setAttribute('d', 'M' + q.sR.map(Math.round) + ' L' + q.eR.map(Math.round) + ' L' + q.hR.map(Math.round)); arm.setAttribute('opacity', (.8 * (1 - rec)).toFixed(2));
      word(F[0], weak ? '右侧抬不起来' : '完全恢复', weak ? '肢体瘫痪、感觉减退；没有抽动' : '数分钟到数小时内恢复，不留体征');
      var on = c < 5200, j = on ? Math.pow(Math.abs(Math.sin(t / 95)), .7) : 0;
      F[1].man({ R: { fx: -17 - 3 * j, lift: .1 * j }, L: { fx: 16, lift: 0 }, lean: -2 * j, aR: { abd: on ? 34 + 30 * j : 6, elb: on ? 70 - 46 * j : 6 }, aL: { abd: 8, elb: 8 } });
      var z = F[1].man.pts; sparks.forEach(function (e, i) { var a = i % 2 ? z.hR : z.eR, x = a[0] - 22 - (i > 1 ? 9 : 0), y = a[1] - 12 + i * 5; e.setAttribute('d', 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' l5,6 l-5,2 l6,8'); e.setAttribute('opacity', on ? (.35 + .65 * Math.abs(Math.sin(t / 80 + i * 1.7))).toFixed(2) : 0); });
      word(F[1], on ? '右侧一抽一抽' : '自己停下来', on ? '抽搐、麻刺或触电样感觉异常' : '多为数分钟，极少超过半小时；严重者可留短暂瘫痪');
      seqIn(els, t, 100, 450);
      if (t > 2600 && !r1.__on) { r1.__on = 1; Sh.fade(r1, 1, 400); }
      if (t > 3400 && !r2.__on) { r2.__on = 1; Sh.fade(r2, 1, 400); }
    };
  }

  /* ---------- 低血糖 ---------- */
  function rHypo() {
    var g = L.root;
    title('低血糖症：发作当时查血糖（教材 p313）');
    panel(20, 48, 430, 484, '血糖降到多少会出现发作', MUT);
    var x0 = 70, y0 = 96, hh = 380, vmax = 8;
    var gy = function (v) { return y0 + hh - v / vmax * hh; };
    S('rect', { x: x0, y: y0, width: 40, height: hh, rx: 20, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.5 }, g);
    var lv = S('rect', { x: x0 + 6, y: gy(5.5), width: 28, height: hh - (gy(5.5) - y0) - 6, rx: 14, fill: OK }, g);
    [0, 2, 4, 6, 8].forEach(function (v) { S('path', { d: 'M' + (x0 + 44) + ',' + gy(v) + ' l8,0', stroke: MUT }, g); lbl(g, x0 + 58, gy(v) + 4, v + '', MUT, 'start', 11.5, 600); });
    lbl(g, x0 + 20, y0 + hh + 26, 'mmol/L', MUT, 'middle', 11.5, 600);
    S('path', { d: 'M' + (x0 - 10) + ',' + gy(2) + ' L' + (x0 + 360) + ',' + gy(2), stroke: LES, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, g);
    lbl(g, x0 + 360, gy(2) - 8, '低于 2 mmol/L', LES, 'end', 13);
    var vt = lbl(g, x0 + 20, y0 - 8, '5.5', OK, 'middle', 14);
    var sx = G(g);
    lbl(sx, 170, 150, '可出现', INK, 'start', 14);
    ['局部阵挛样抽动', '或四肢强直发作', '伴意识丧失', '呼吸表浅', '双侧瞳孔过大'].forEach(function (s, i) { lbl(sx, 186, 182 + i * 30, '• ' + s, i < 3 ? LES : INK, 'start', 13.5, i < 3 ? 700 : 600); });
    panel(466, 48, 474, 484, '怎么想到、怎么确认', MUT);
    var c1 = G(g);
    H.rr(c1, 480, 82, 446, 150, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
    lbl(c1, 494, 108, '常见于', ORG, 'start', 14);
    H.rr(c1, 494, 124, 200, 92, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 8 }); lbl(c1, 594, 158, '胰岛细胞瘤', INK, 'middle', 14); lbl(c1, 594, 184, '空腹、饥饿时发作', MUT, 'middle', 12, 600);
    H.rr(c1, 712, 124, 200, 92, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 8 }); lbl(c1, 812, 158, '长期服降糖药的', INK, 'middle', 14); lbl(c1, 812, 180, '2 型糖尿病', INK, 'middle', 14);
    var c2 = G(g);
    H.rr(c2, 480, 246, 446, 112, { fill: 'color-mix(in srgb,var(--ok) 12%,var(--pan))', stroke: OK, sw: 1.6, rx: 10 });
    lbl(c2, 494, 272, '确认：病史 + 发作时的血糖检测', OK, 'start', 14);
    blk(c2, 494, 300, '题干出现饥饿、出汗、心悸、用胰岛素或降糖药，先查指尖血糖，不要直接按癫痫处理。', 13, 420);
    var c3 = G(g);
    H.rr(c3, 480, 372, 446, 146, { fill: 'var(--pan)', stroke: 'var(--line)', rx: 10 });
    lbl(c3, 494, 398, '和"诱发性发作"连起来记（表 3-5）', ORG, 'start', 14);
    blk(c3, 494, 426, '血糖异常、电解质紊乱、中毒、发热、药物或撤药引起的发作属于诱发性发作，不计入诊断癫痫所需的"非诱发性发作"。', 13, 420);
    seq.tick = function (t) {
      var u = Sh.ease(Math.min(1, Math.max(0, (t - 400) / 2600))), v = 5.5 - 3.9 * u;
      lv.setAttribute('y', gy(v).toFixed(1)); lv.setAttribute('height', (y0 + hh - 6 - gy(v)).toFixed(1));
      lv.setAttribute('fill', v < 2 ? LES : v < 3.5 ? ORG : OK); vt.textContent = v.toFixed(1); vt.style.fill = v < 2 ? LES : OK;
      if (v < 2.05 && !sx.__on) { sx.__on = 1; Sh.fade(sx, 1, 400); }
      seqIn([c1, c2, c3], t, 900, 700);
    };
  }

  /* ---------- 简答模板 ---------- */
  function rSa() {
    var g = L.root;
    title('简答题：癫痫要与哪五类疾病鉴别');
    var hd = G(g);
    H.rr(hd, 20, 48, 920, 50, { fill: 'var(--pan)', stroke: ORG, sw: 1.6, rx: 10 });
    blk(hd, 36, 79, '开头一句：先确定是不是癫痫发作，再分发作类型、是否综合征；病史问目击者，发作间期脑电图正常不能排除', 13.5, 890, INK, 700);
    var rows = [
      ['1', '假性癫痫发作', '有精神诱因、有人在场；动作夸张不同步，眼睑紧闭，能对抗被动运动；发作时脑电图无癫痫样放电，抗癫痫药无效'],
      ['2', '晕厥', '全脑低灌注；多在站立时，先有头晕、大汗、面色苍白；平卧后很快恢复，抽搐、尿失禁、舌咬伤少见，发作间期脑电图多正常'],
      ['3', '偏头痛', '剧烈头痛为主；脑电图多为局灶慢波或正常；复杂视幻觉以癫痫多见；基底动脉型偏头痛意识障碍缓、易唤醒'],
      ['4', 'TIA', '老年、有血管危险因素；症状以瘫痪、感觉减退等缺失为主；持续数分钟到数小时；脑电图无癫痫样放电'],
      ['5', '低血糖症', '血糖 <2 mmol/L 可有抽动或强直发作伴意识丧失；胰岛细胞瘤或服降糖药的 2 型糖尿病；发作时测血糖']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 110 + i * 84;
      H.rr(gg, 20, y, 920, 76, { fill: 'var(--pan2)', stroke: 'var(--line)', rx: 10 });
      S('circle', { cx: 48, cy: y + 38, r: 15, fill: [BLUE, ORG, PUR, OK, LES][i] }, gg); lbl(gg, 48, y + 43, r[0], '#fff', 'middle', 14);
      lbl(gg, 76, y + 43, r[1], [BLUE, ORG, PUR, OK, LES][i], 'start', 16);
      blk(gg, 220, y + 30, r[2], 13.5, 704);
      els.push(gg);
    });
    seq.tick = function (t) { if (!hd.__on) { hd.__on = 1; Sh.fade(hd, 1, 300); } seqIn(els, t, 500, 600); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    def: '<h2>三个概念与诊断</h2><p class="en">第十七章 癫痫</p>' + ul(['<b>癫痫发作</b>：不同病因引起的脑部神经元高度同步化异常放电所致的脑功能失调，具有<b>发作性、短暂性、刻板性、重复性</b>；表现可为感觉、运动、自主神经、意识、精神、记忆、认知行为异常', '<b>癫痫</b>：不是单一疾病实体，是以反复癫痫发作为共同特征的慢性脑部疾病状态', '<b>癫痫综合征</b>：由特定病因所致，具有特征性临床和脑电图表现的癫痫']) + '<h3>诊断</h3>' + ul(['传统上，临床出现 <b>2 次（间隔至少 24 小时）非诱发性癫痫发作</b>即可诊断癫痫', '诊断原则：先明确是否为癫痫发作 → 发作类型 → 是否为特定癫痫综合征，同时考虑病因和共患病', '病史要详细询问亲属或目击者：首次发作年龄、发作前状态或诱因、最初的症状体征、演变、持续时间、发作后表现等', '<b>脑电图</b>是诊断癫痫最重要的辅助检查；常规头皮脑电图仅 40%～50% 能记录到发作间期放电，<b>发作间期脑电图正常不能否定癫痫</b>；长程视频脑电图检出率 70%～80%', '过度换气、闪光刺激可提高阳性率；MRI 可显示海马硬化等结构异常']) + ref('第十七章 癫痫（章首）', 305) + ref('第十七章第三节 癫痫的诊断', 312),
    pnes: '<h2>假性癫痫发作</h2><p class="en">又称癔症样发作、心因性非癫痫性发作（PNES）</p>' + ul(['由心理障碍而非脑电紊乱引起；可有类似癫痫的运动、感觉症状', '<b>鉴别关键：发作时脑电图上无相应的癫痫样放电，抗癫痫发作治疗无效</b>', '10% 的假性癫痫发作患者同时有真正的癫痫；10%～20% 的癫痫患者伴有假性发作']) + '<div class="tw"><table><tr><th>要点</th><th>癫痫发作</th><th>假性癫痫发作</th></tr><tr><td>场合</td><td>任何场合</td><td>有精神诱因及有人在场</td></tr><tr><td>特点</td><td>突然发病，形式刻板，动作多同步协调</td><td>发病相对缓慢，形式多样，喊叫抽动，动作夸张、不同步、不协调</td></tr><tr><td>眼部</td><td>眼球上翻或偏向一侧，瞳孔散大、对光反射消失</td><td>眼睑紧闭，眼球乱动，瞳孔正常，对光反射存在</td></tr><tr><td>面色</td><td>发绀</td><td>苍白或发红</td></tr><tr><td>意识</td><td>多意识丧失</td><td>或保留，可对外界刺激反应</td></tr><tr><td>对抗被动运动</td><td>不能</td><td>可以</td></tr><tr><td>摔伤、尿失禁</td><td>可发生</td><td>少有</td></tr><tr><td>持续与终止</td><td>数秒到数分钟，自行停止，可出现持续状态</td><td>可长达数小时，需安慰及暗示</td></tr><tr><td>锥体束征</td><td>Babinski 征常（+）</td><td>Babinski 征（-）</td></tr><tr><td>发作后</td><td>意识模糊、嗜睡、头痛等</td><td>一切如常</td></tr><tr><td>脑电图</td><td>发作期及间期癫痫样放电</td><td>少有异常</td></tr></table></div>' + ref('第十七章第三节 表 17-3', 313),
    syncope: '<h2>晕厥</h2><p class="en">第三章第四节 癫痫发作和晕厥</p>' + ul(['定义：<b>全脑血液低灌注</b>导致的伴有姿势张力丧失的发作性意识丧失', '晕厥前期：乏力、头晕、恶心、面色苍白、大汗、视物不清、恍惚、心动过速', '晕厥期：意识丧失，血压下降、脉弱、瞳孔散大，心动过速转为心动过缓，有时伴尿失禁', '恢复期：很快恢复，可留头晕、头痛、恶心、苍白、乏力，休息后消失', '原因（表 3-6）：神经介导性（血管迷走性：体位性、情境相关如排尿、排便、吞咽、咳嗽；颈动脉窦综合征）、心源性（心律失常、瓣膜病、冠心病心梗、先心病、心肌病、左房黏液瘤、心脏压塞、肺动脉高压）、直立性低血压（自主神经功能障碍、药物）']) + '<div class="tw"><table><tr><th>表 3-7</th><th>癫痫发作</th><th>晕厥</th></tr><tr><td>先兆</td><td>视觉、味觉、听觉、感觉异常或无</td><td>头晕、视物模糊、大汗、恶心、呕吐、心悸或无</td></tr><tr><td>与体位</td><td>无关</td><td>通常在站立时</td></tr><tr><td>皮肤颜色</td><td>青紫或正常</td><td>苍白</td></tr><tr><td>肢体抽搐</td><td>常见</td><td>无或少见</td></tr><tr><td>尿失禁或舌咬伤</td><td>常见</td><td>无或少见</td></tr><tr><td>发作后头痛或意识模糊</td><td>常见</td><td>无或少见</td></tr><tr><td>神经系统定位体征</td><td>可有</td><td>无</td></tr><tr><td>心血管系统异常</td><td>无</td><td>常有</td></tr><tr><td>发作间期脑电图</td><td>异常</td><td>多正常</td></tr></table></div>' + ref('第三章第四节 癫痫发作和晕厥', 68),
    migraine: '<h2>偏头痛与癫痫</h2><p class="en">第十七章第三节 鉴别诊断</p>' + ul(['两者都是发作性疾病，偏头痛也是癫痫常见的共患病', '① 癫痫头痛程度较轻，多在发作前后出现；偏头痛以偏侧或双侧剧烈头痛为主要症状', '② 癫痫脑电图为阵发性棘波或棘-慢复合波；偏头痛主要为局灶性慢波或正常', '③ 简单视幻觉二者均可出现，<b>复杂视幻觉以癫痫常见</b>', '④ 癫痫的意识障碍发生突然、很快终止、程度重；<b>基底动脉型偏头痛</b>的意识障碍发生较缓慢、易唤醒']) + ref('第十七章第三节 癫痫的诊断', 312),
    tia: '<h2>TIA 与癫痫</h2><p class="en">第十七章第三节 鉴别诊断</p>' + ul(['① TIA 多见于老年人，常有动脉硬化、冠心病、高血压、糖尿病等病史，持续数分钟到数小时；癫痫可见于任何年龄，青少年多见，危险因素不突出，发作多为数分钟，极少超过半小时', '② <b>TIA 的症状多为缺失而非刺激</b>：感觉丧失或减退比感觉异常多，肢体瘫痪比抽搐多', '③ TIA 患者脑电图无明显癫痫样放电']) + '<h3>容易混的情况</h3>' + ul(['<b>Todd 麻痹</b>：局灶运动性发作严重者，发作后可留下短暂的肢体瘫痪（p309）；看瘫痪之前有没有抽动', '<b>短暂性全面性遗忘（TGA）</b>：突然的一过性记忆丧失，伴时间、空间定向障碍，无意识障碍，自知力存在，复杂皮质功能保留；多不超过 24 小时；机制未明，癫痫也可能是原因（p171）']) + ref('第十七章第三节 癫痫的诊断', 313),
    hypo: '<h2>低血糖症</h2><p class="en">第十七章第三节 鉴别诊断</p>' + ul(['血糖 <b>低于 2 mmol/L</b> 时可产生局部阵挛样抽动或四肢强直发作，伴意识丧失', '可有呼吸表浅、双侧瞳孔过大等', '常见于<b>胰岛细胞瘤</b>或<b>长期服降糖药的 2 型糖尿病</b>患者', '病史及<b>发作时的血糖检测</b>有助于诊断']) + '<h3>和诱发性发作连起来</h3>' + ul(['表 3-5 把癫痫发作的原因分为诱发性和非诱发性；中枢神经系统疾病急性期（感染、卒中）和全身系统性疾病急性期（血糖异常、电解质紊乱、中毒、发热、药物诱发或戒断）属于诱发性发作', '诊断癫痫要求的是 2 次非诱发性发作']) + ref('第十七章第三节 癫痫的诊断', 313) + ref('第三章第四节 表 3-5', 68),
    sa: '<h2>简答模板：癫痫的鉴别诊断</h2><p class="en">第十七章第三节</p><p>先写一句：首先明确是否为癫痫发作，随后明确发作类型，最后区分是否为特定癫痫综合征；病史询问目击者，脑电图是最重要的辅助检查，发作间期正常不能否定。</p>' + ul(['<b>假性癫痫发作</b>：心理障碍引起；有精神诱因及有人在场，动作夸张不同步，眼睑紧闭、瞳孔正常，能对抗被动运动，可长达数小时；关键是发作时无癫痫样放电、抗癫痫治疗无效', '<b>晕厥</b>：全脑低灌注；多在站立时，先有头晕、大汗、面色苍白，平卧后迅速恢复；抽搐、尿失禁、舌咬伤、发作后意识模糊少见；常有心血管异常，发作间期脑电图多正常', '<b>偏头痛</b>：剧烈头痛为主；脑电图局灶慢波或正常；复杂视幻觉以癫痫多见；基底动脉型偏头痛的意识障碍缓慢、易唤醒', '<b>TIA</b>：老年、血管危险因素；缺失症状为主（瘫痪、感觉减退）；数分钟到数小时；脑电图无癫痫样放电', '<b>低血糖症</b>：血糖 <2 mmol/L；胰岛细胞瘤或服降糖药的 2 型糖尿病；发作时测血糖']) + '<div class="box tip"><b class="t">记忆</b>“假晕偏 T 低”：假性发作、晕厥、偏头痛、TIA、低血糖。</div>' + ref('第十七章第三节 癫痫的诊断', 312)
  };
  var TABLE = '<h2>五类鉴别一览</h2><div class="tw"><table><tr><th>疾病</th><th>机制或背景</th><th>与癫痫最关键的区别</th><th>检查</th></tr>' +
    '<tr><td>假性癫痫发作</td><td>心理障碍</td><td>精神诱因、有人在场；动作夸张不同步；眼睑紧闭；能对抗被动运动；可长达数小时</td><td>发作时脑电图无癫痫样放电；抗癫痫药无效</td></tr>' +
    '<tr><td>晕厥</td><td>全脑低灌注</td><td>站立时发生；先兆为头晕、大汗、苍白；抽搐、尿失禁少见；平卧后迅速恢复</td><td>心血管检查常有异常；脑电图多正常</td></tr>' +
    '<tr><td>偏头痛</td><td>常见共患病</td><td>剧烈头痛为主；复杂视幻觉少；意识障碍缓、易唤醒</td><td>脑电图局灶慢波或正常</td></tr>' +
    '<tr><td>TIA</td><td>脑局灶缺血</td><td>老年、有血管危险因素；缺失症状为主；数分钟到数小时</td><td>脑电图无癫痫样放电</td></tr>' +
    '<tr><td>低血糖症</td><td>血糖 <2 mmol/L</td><td>胰岛细胞瘤、服降糖药的 2 型糖尿病；抽动或强直伴意识丧失</td><td>发作时测血糖</td></tr></table></div>';
  var QUIZ = [
    { q: '临床诊断癫痫通常要求', o: ['1 次癫痫发作', '2 次非诱发性癫痫发作，间隔至少 24 小时', '2 次任何原因的抽搐', '脑电图有棘波即可', '1 次癫痫持续状态'], a: 1, why: '教材：2 次（间隔至少 24 小时）非诱发性癫痫发作即可诊断癫痫。', id: 'def' },
    { q: '关于脑电图在癫痫诊断中的作用，错误的是', o: ['是最重要的辅助检查', '常规头皮脑电图发作间期检出率约 40%～50%', '发作间期脑电图正常可以排除癫痫', '长程视频脑电图可提高检出率', '过度换气、闪光刺激可提高阳性率'], a: 2, why: '发作间期脑电图正常并不能否定癫痫诊断。', id: 'def' },
    { q: '由特定病因所致、具有特征性临床和脑电图表现的癫痫称为', o: ['癫痫发作', '癫痫', '癫痫综合征', '癫痫持续状态', '反射性癫痫'], a: 2, why: '这是癫痫综合征的定义。', id: 'def' },
    { q: '鉴别癫痫发作与假性癫痫发作的关键是', o: ['有无摔伤', '发作时脑电图有无相应的癫痫样放电和抗癫痫治疗是否有效', '发作持续时间', '有无尿失禁', '发作时是否有人在场'], a: 1, why: '教材原文：发作时脑电图上无相应的癫痫样放电和抗癫痫发作治疗无效是鉴别的关键。', id: 'pnes' },
    { q: '以下更支持假性癫痫发作的是', o: ['眼球上翻、瞳孔散大', 'Babinski 征阳性', '眼睑紧闭、能对抗被动运动', '发作后嗜睡、头痛', '口唇发绀'], a: 2, why: '假性发作：眼睑紧闭、眼球乱动、瞳孔正常，能对抗被动运动。', id: 'pnes' },
    { q: '晕厥的本质是', o: ['神经元异常放电', '全脑血液低灌注', '心理障碍', '局灶性脑缺血', '血糖过低'], a: 1, why: '晕厥是全脑低灌注导致的伴姿势张力丧失的发作性意识丧失。', id: 'syncope' },
    { q: '以下更支持晕厥而非癫痫发作的是', o: ['发作与体位无关', '皮肤青紫', '常伴舌咬伤', '站立时发生，先有大汗、面色苍白', '发作后长时间意识模糊'], a: 3, why: '晕厥通常在站立时发生，先兆为头晕、大汗、苍白。', id: 'syncope' },
    { q: '关于偏头痛与癫痫的鉴别，正确的是', o: ['偏头痛脑电图多为棘-慢复合波', '复杂视幻觉以偏头痛常见', '癫痫的头痛程度较重', '基底动脉型偏头痛的意识障碍发生较缓慢、易唤醒', '简单视幻觉只见于癫痫'], a: 3, why: '癫痫意识障碍突然、很快终止、程度重；基底动脉型偏头痛发生较缓、易唤醒。', id: 'migraine' },
    { q: 'TIA 与癫痫鉴别，TIA 的症状特点是', o: ['以刺激症状为主，如抽搐', '以缺失症状为主，如瘫痪、感觉减退', '多见于青少年', '脑电图有癫痫样放电', '每次不超过 1 分钟'], a: 1, why: 'TIA 的症状多为缺失而非刺激。', id: 'tia' },
    { q: '局灶运动性发作后出现短暂肢体瘫痪，称为', o: ['TIA', 'Todd 麻痹', '周期性瘫痪', '癔症性瘫痪', '脊髓休克'], a: 1, why: 'Todd 麻痹：发作严重者可留下短暂的肢体瘫痪。', id: 'tia' },
    { q: '低血糖引起抽搐发作时，血糖一般低于', o: ['5.6 mmol/L', '3.9 mmol/L', '2.8 mmol/L', '2 mmol/L', '1 mmol/L'], a: 3, why: '教材：血糖水平低于 2 mmol/L 时可产生局部阵挛样抽动或四肢强直发作。', id: 'hypo' },
    { q: '下列属于诱发性癫痫发作的是', o: ['海马硬化引起的发作', '低血糖引起的发作', '脑外伤后数年反复发作', '皮质发育畸形引起的发作', '遗传性癫痫'], a: 1, why: '表 3-5：全身系统性疾病急性期（血糖异常等）属于诱发性发作。', id: 'hypo' },
    { q: '教材列出的癫痫鉴别诊断不包括', o: ['假性癫痫发作', '晕厥', '偏头痛', '短暂性脑缺血发作', '帕金森病'], a: 4, why: '五类：假性癫痫发作、晕厥、偏头痛、TIA、低血糖症。', id: 'sa' }
  ];

  Sh.mount({
    title: '癫痫的鉴别诊断：五类发作性疾病图解',
    sub: '第十七章：癫痫发作、癫痫、癫痫综合征三个概念与诊断标准，假性癫痫发作、晕厥、偏头痛、TIA、低血糖症五类鉴别，以及简答题答题模板',
    items: ITEMS, defaultId: 'def', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '五类鉴别'
  });
})();
