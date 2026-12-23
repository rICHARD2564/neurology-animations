(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var L = {}, body, seq = null, itemCtrls = [];
  var STEP = 1700, T0 = 900;
  ITEMS.forEach(function (it) { if (CS[it.id]) it.tourMs = T0 + CS[it.id].signs.length * STEP + 3600; if (it.id === 'tracts') it.tourMs = 19000; });
  function init(svg) {
    L.view = S('g', null, svg); L.bodyG = S('g', null, svg); L.over = S('g', null, svg); L.list = S('g', null, svg);
    S('line', { x1: 476, y1: 30, x2: 476, y2: 524, stroke: 'var(--line)' }, svg);
    S('line', { x1: 692, y1: 30, x2: 692, y2: 524, stroke: 'var(--line)' }, svg);
    body = Body.create(L.bodyG, { x: 480, y: 52, s: 0.84 });
    var lg = S('g', null, svg);
    [['var(--umn)', '硬瘫', 486], ['var(--lmn)', '软瘫', 536]].forEach(function (a) { S('rect', { x: a[2], y: 500, width: 12, height: 12, rx: 3, fill: a[0], 'fill-opacity': .85 }, lg); T(lg, a[2] + 16, 510, a[1], { 'font-size': 11.5, class: 't-mut' }); });
    S('rect', { x: 586, y: 500, width: 12, height: 12, rx: 3, fill: 'url(#lgpt)' }, lg); T(lg, 602, 510, '痛温', { 'font-size': 11.5, class: 't-mut' });
    S('rect', { x: 634, y: 500, width: 12, height: 12, rx: 3, fill: 'url(#lgdp)' }, lg); T(lg, 650, 510, '深感', { 'font-size': 11.5, class: 't-mut' });
    var defs = S('defs', null, svg);
    var p1 = S('pattern', { id: 'lgpt', width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs); S('rect', { width: 2, height: 5, fill: 'var(--stt)' }, p1);
    var p2 = S('pattern', { id: 'lgdp', width: 5, height: 5, patternUnits: 'userSpaceOnUse' }, defs); S('circle', { cx: 2.5, cy: 2.5, r: 1.3, fill: 'var(--dcml)' }, p2);
    Sh.onTick(tick);
  }
  function clearCtrls() { itemCtrls.forEach(function (b) { b.remove(); }); itemCtrls = []; }
  function render(id) {
    clearCtrls();
    L.view.innerHTML = ''; L.over.innerHTML = ''; L.list.innerHTML = '';
    body.reset(true); seq = null;
    if (id === 'levels') return renderLevels();
    if (id === 'compress') return renderCompress();
    if (id === 'tracts') return renderTracts();
    var d = CS[id];
    var sec = CORD.draw(L.view, { x: 240, y: 296, s: 1.0 });
    T(L.view, 16, 34, d.level + ' 横断面', { 'font-size': 16, class: 't-b' });
    T(L.view, 16, 54, '红色虚线区 = 病灶 · 上为后（背侧），患者右侧在左', { 'font-size': 12.5, class: 't-mut' });
    var les = sec.lesion(d.lesion, d.side);
    if (d.art) { Sh.fade(sec.art.asa, 1, 600); T(L.view, 240, 520, '浅红区 = 脊髓前动脉供血（前 2/3）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' }); }
    var rows = SignList.build(L.list, { x: 700, y: 70, w: 252, head: '表现（依次出现）', signs: d.signs.map(function (s) { return { tag: s.tag, tagC: s.c, c: s.c, text: s.text }; }), size: 14, gap: 26 });
    seq = { kind: 'cs', d: d, sec: sec, les: les || [], rows: rows, shown: -1, marks: {} };
    // 受累结构：标签显示在左侧（双侧病变）或病灶侧
    var labSide = d.side || 'R';
    d.hl.forEach(function (k) {
      var keys = /_[LR]$/.test(k) || k === 'awc' ? [k] : [k + '_L', k + '_R'];
      keys.forEach(function (kk) { if (sec.el[kk]) sec.el[kk].classList.add('hl'); });
      var lk = /_[LR]$/.test(k) || k === 'awc' ? k : k + '_' + labSide;
      if (sec.labs[lk]) Sh.fade(sec.labs[lk], 1, 0);
    });
    (d.keep || []).forEach(function (k) { if (sec.el[k]) sec.el[k].classList.add('keep'); var lk = sec.labs[k]; if (lk) Sh.fade(lk, 1, 0); });
    return { html: csHtml(id), cap: Sh.item(id).cap };
  }
  function applyOps(ops) {
    ops.forEach(function (op) {
      if (op[0] === 'band') body.band(op[1], op[2], op[3], op[4], op[5]);
      else if (op[0] === 'ataxia') body.ataxia(op[1], true);
      else if (op[0] === 'horner') (op[1] === 'B' ? ['R', 'L'] : [op[1]]).forEach(function (s) { body.eye(s, { ptosis: .3, pupil: 1.0 }); });
      else body.set(op[0], op[1], op[2]);
    });
  }
  function reveal(k) {
    var sg = seq.d.signs[k];
    applyOps(sg.ops || []);
    var at = sg.mark || 'top', idx = seq.marks[at] = (seq.marks[at] || 0) + 1;
    body.mark(k + 1, at, sg.c, idx - 1);
    Sh.fade(seq.rows[k], 1, 350);
  }

  /* ---------- 三条传导束 ---------- */
  var PATHS = {
    dc: [[150, -160], [126, -146], [84, -122], [60, -109], [40, -100], [26, -88]],
    stt: [[150, -160], [126, -146], [84, -122], [60, -109], [50, -72], [40, -30], [24, 12], [0, 25], [-40, 24], [-80, 40], [-108, 54]],
    cst: [[104, -30], [90, 0], [74, 30], [62, 58], [66, 88], [88, 120], [116, 156]]
  };
  function renderTracts() {
    var sec = CORD.draw(L.view, { x: 240, y: 296, s: 1.0 });
    T(L.view, 16, 34, '脊髓横断面：三条传导束', { 'font-size': 16, class: 't-b' });
    T(L.view, 16, 54, '以左腿为例 · ⊙ 上行  ⊗ 下行', { 'font-size': 12.5, class: 't-mut' });
    ['dc_L', 'stt_R', 'lcst_L'].forEach(function (k) { sec.el[k].classList.add('hl'); Sh.fade(sec.labs[k], 1, 0); });
    Sh.fade(sec.labs.awc, 1, 0);
    var g = sec.fx, paths = {};
    Object.keys(PATHS).forEach(function (k) {
      paths[k] = S('path', { d: Sh.smooth(PATHS[k], false), class: 'tpath tp-' + k }, g);
    });
    T(g, 18, -84, '⊙', { 'font-size': 16, class: 't-b', fill: 'var(--dcml)' });
    T(g, -132, 52, '⊙', { 'font-size': 16, class: 't-b', fill: 'var(--stt)' });
    T(g, 126, -38, '⊗', { 'font-size': 16, class: 't-b', fill: 'var(--mot)' });
    var dot = S('circle', { r: 6, class: 'tdot' }, g), syn = S('circle', { r: 0, class: 'tsyn' }, g);
    var rows = SignList.build(L.list, { x: 700, y: 70, w: 252, head: '交叉位置决定左右', signs: TRACTS.map(function (s) { return { tag: s.tag, tagC: s.c, c: s.c, text: s.text }; }), size: 14, gap: 26 });
    body.mark(1, 'footL', 'var(--dcml)', 0); body.mark(2, 'footL', 'var(--stt)', 1); body.mark(3, 'legL', 'var(--mot)', 0);
    seq = { kind: 'tr', paths: paths, dot: dot, syn: syn, rows: rows, shown: -1 };
    return { html: tractsHtml(), cap: Sh.item('tracts').cap };
  }
  function tractTick(t) {
    var cyc = 9000, ph = t % cyc, k = Math.floor(ph / 3000), f = (ph % 3000) / 3000;
    var key = ['dc', 'stt', 'cst'][k], p = seq.paths[key], len = p.getTotalLength();
    var a = Math.min(1, f / 0.7);
    var q = p.getPointAtLength(len * Sh.ease(a));
    seq.dot.setAttribute('cx', q.x.toFixed(1)); seq.dot.setAttribute('cy', q.y.toFixed(1));
    seq.dot.style.fill = key === 'dc' ? 'var(--dcml)' : key === 'stt' ? 'var(--stt)' : 'var(--mot)';
    seq.dot.setAttribute('r', a >= 1 ? 6 + 3 * Math.sin(t / 90) : 6);
    for (var kk in seq.paths) seq.paths[kk].classList.toggle('on', kk === key);
    // 后角 / 前角换元闪光
    var synAt = key === 'stt' ? [50, -72, .3] : key === 'cst' ? [62, 58, .42] : null;
    if (synAt && Math.abs(a - synAt[2]) < .06) { seq.syn.setAttribute('cx', synAt[0]); seq.syn.setAttribute('cy', synAt[1]); seq.syn.setAttribute('r', 14); seq.syn.setAttribute('opacity', 1); }
    else seq.syn.setAttribute('opacity', Math.max(0, (+seq.syn.getAttribute('opacity') || 0) - 0.05));
    var show = Math.min(3, Math.floor((t - 400) / 3000));
    while (seq.shown < show) Sh.fade(seq.rows[++seq.shown], 1, 350);
  }

  /* ---------- 节段定位 ---------- */
  function renderLevels() {
    var lg = CORD.long(L.view, { x: 112, y: 0 });
    T(L.view, 16, 34, '脊髓纵向节段（示意）', { 'font-size': 16, class: 't-b' });
    var y = 92;
    [['二锁四乳六剑突', 'var(--ink)'], ['八肋十脐十二沟', 'var(--ink)'], ['颈膨大 C5–T2 · 腰膨大 L1–S2', 'var(--mut)'], ['交感中枢 C8–L2 侧角', 'var(--mut)'], ['副交感中枢 S2–S4', 'var(--mut)'], ['成人脊髓下端平 L1 下缘', 'var(--mut)'], ['→ 腰穿取 L3–4 或 L4–5 间隙', 'var(--mut)']].forEach(function (a, i) {
      T(L.view, 262, y + i * 24, a[0], { 'font-size': i > 1 ? 13.5 : 15, fill: a[1], class: i > 1 ? '' : 't-b' });
    });
    // 皮节标志线（画在人形躯干上）
    var bx = 480, by = 52, bs = 0.84;
    [['T2', 140], ['T4', 165], ['T6', 188], ['T8', 208], ['T10', 232], ['T12', 268]].forEach(function (a) {
      var yy = by + a[1] * bs;
      S('line', { x1: bx + 76 * bs, y1: yy, x2: bx + 164 * bs, y2: yy, class: 'derm' }, L.over);
      T(L.over, bx + 80 * bs, yy - 2, a[0], { 'font-size': 11, class: 'derm-t halo' });
    });
    seq = { kind: 'lv', long: lg, idx: -1, auto: true };
    // 上、下肢软瘫还是硬瘫：一表定节段
    [['节段', 270], ['上肢', 352], ['下肢', 414]].forEach(function (h) { T(L.view, h[1], 292, h[0], { 'font-size': 13, class: 't-mut' }); });
    S('line', { x1: 260, y1: 300, x2: 466, y2: 300, stroke: 'var(--line)' }, L.view);
    seq.tbl = [['高颈髓', '硬瘫', '硬瘫'], ['颈膨大', '软瘫', '硬瘫'], ['胸髓', '正常', '硬瘫'], ['腰膨大', '正常', '软瘫'], ['圆锥', '正常', '正常'], ['马尾', '正常', '不对称软瘫']].map(function (r, i) {
      var yy = 324 + i * 32, G = S('g', null, L.view), bg = S('rect', { x: 260, y: yy - 20, width: 210, height: 29, rx: 7, fill: 'transparent' }, G);
      r.forEach(function (c, k) { T(G, [270, 352, 414][k], yy, k === 2 && c.length > 3 ? '软瘫*' : c, { 'font-size': 14, class: k === 0 ? 't-b' : '', fill: /硬/.test(c) ? 'var(--mot)' : /软/.test(c) ? 'var(--sym)' : k === 0 ? 'var(--ink)' : 'var(--mut)' }); });
      return bg;
    });
    T(L.view, 270, 520, '* 马尾不对称；圆锥只累及鞍区', { 'font-size': 11.5, class: 't-mut' });
    LEVELS.forEach(function (lv, i) { var b = Sh.addControl(lv.name.replace(/（.*）/, '').replace(/ .*/, '')); b.addEventListener('click', function () { seq.auto = false; setLevel(i); }); itemCtrls.push(b); });
    setLevel(0);
    return { html: levelsHtml(), cap: Sh.item('levels').cap };
  }
  function setLevel(i) {
    seq.idx = i;
    var lv = LEVELS[i];
    if (seq.tbl) seq.tbl.forEach(function (r, j) { r.setAttribute('fill', j === i ? 'var(--acc2)' : 'transparent'); r.setAttribute('stroke', j === i ? 'var(--acc)' : 'none'); });
    itemCtrls.forEach(function (b, j) { b.classList.toggle('on', j === i); });
    var y1, y2;
    if (lv.seg[0] === 'cauda') { y1 = 486; y2 = 530; } else { y1 = seq.long.segY(lv.seg[0]); y2 = seq.long.segY(lv.seg[1], 1); }
    seq.long.mark(y1, y2, lv.name);
    body.reset(true);
    applyOps(lv.ops);
    L.list.innerHTML = '';
    SignList.build(L.list, { x: 700, y: 70, w: 252, head: lv.name, show: true, signs: lv.signs.map(function (s, j) { return { text: s, c: j === 0 ? 'var(--mot)' : 'var(--mut)' }; }), size: 14, gap: 24 });
  }

  /* ---------- 髓内 vs 髓外 ---------- */
  function renderCompress() {
    var sec = CORD.draw(L.view, { x: 240, y: 296, s: 1.0 });
    T(L.view, 16, 34, '胸髓横断面：肿瘤从哪里长', { 'font-size': 16, class: 't-b' });
    T(L.view, 16, 54, '脊髓丘脑束内骶（S）纤维在最外侧，颈（C）纤维在最内侧', { 'font-size': 12.5, class: 't-mut' });
    sec.el.stt_L.classList.add('hl'); Sh.fade(sec.labs.stt_L, 1, 0);
    ['S', 'L', 'T', 'C'].forEach(function (c, i) { T(sec.g, 121 - i * 7.5, 59, c, { 'font-size': 9.5, 'text-anchor': 'middle', class: 't-b lam' }); });
    var tum = S('ellipse', { class: 'tumor', rx: 0, ry: 0 }, sec.g);
    seq = { kind: 'cp', sec: sec, tum: tum, mode: null };
    ['intra', 'extra'].forEach(function (m) { var b = Sh.addControl(m === 'intra' ? '髓内' : '髓外'); b.addEventListener('click', function () { seq.fixed = m; seq.mode = null; }); itemCtrls.push(b); });
    return { html: compressHtml(), cap: Sh.item('compress').cap };
  }
  function compressTick(t) {
    var m = seq.fixed || ((t % 20000) < 10000 ? 'intra' : 'extra');
    var f = ((t % 10000) / 10000);
    if (m !== seq.mode) {
      seq.mode = m; body.reset(true);
      itemCtrls.forEach(function (b) { b.classList.toggle('on', b.textContent === (m === 'intra' ? '髓内' : '髓外')); });
      L.list.innerHTML = '';
      seq.rows = SignList.build(L.list, { x: 700, y: 92, w: 252, head: COMP[m].name, signs: COMP[m].signs.map(function (s, j) { return { text: s, c: m === 'intra' ? 'var(--cb)' : 'var(--sym)' }; }), size: 14, gap: 22 });
      seq.shown = -1;
      if (m === 'extra') body.mark('!', 'trunkL', 'var(--sym)', 0);
    }
    var g = Math.min(1, f / 0.75), tum = seq.tum;
    if (m === 'intra') {
      tum.setAttribute('cx', 0); tum.setAttribute('cy', 4); tum.setAttribute('rx', (12 + 80 * g).toFixed(1)); tum.setAttribute('ry', (10 + 62 * g).toFixed(1));
      var yb = 165 + (268 - 165) * g;
      ['R', 'L'].forEach(function (s) { body.band('pt', s, 165, yb, 1); });
      if (g > .85) body.set('pt', ['legR', 'legL'], .6);
    } else {
      tum.setAttribute('cx', (232 - 70 * g).toFixed(1)); tum.setAttribute('cy', -10); tum.setAttribute('rx', (40 + 30 * g).toFixed(1)); tum.setAttribute('ry', (46 + 26 * g).toFixed(1));
      body.set('pt', ['legR', 'saddleR', 'saddleL'], 1, 0);
      if (g > .3) body.set('pt', ['legL'], 1);
      var yt = 268 - (268 - 165) * Math.max(0, (g - .3) / .7);
      ['R', 'L'].forEach(function (s) { body.band('pt', s, yt, 280, 1); });
    }
    var k = Math.min(seq.rows.length - 1, Math.floor(f * 9));
    while (seq.shown < k) Sh.fade(seq.rows[++seq.shown], 1, 300);
  }

  function tick(t) {
    if (!seq) return;
    if (seq.kind === 'cs') {
      var k = Math.floor((t - T0) / STEP);
      while (seq.shown < Math.min(k, seq.d.signs.length - 1)) reveal(++seq.shown);
      seq.les.forEach(function (e) { e.style.strokeDashoffset = (-t / 45).toFixed(1); });
    } else if (seq.kind === 'tr') tractTick(t);
    else if (seq.kind === 'lv') { if (seq.auto) { var i = Math.floor(t / 5000) % LEVELS.length; if (i !== seq.idx) setLevel(i); } }
    else if (seq.kind === 'cp') compressTick(t);
  }

  /* ---------- 面板 ---------- */
  function csHtml(id) {
    var d = CS[id], it = Sh.item(id);
    var h = '<h2>' + esc(it.name) + '</h2><p class="en">' + esc(d.level) + '</p><ol class="signs">';
    d.signs.forEach(function (sg, k) { h += '<li><span class="n" style="--c:' + sg.c + '">' + (k + 1) + '</span><div><span class="tag">' + esc(sg.tag) + '</span>' + esc(sg.text) + '</div></li>'; });
    h += '</ol><div class="box tip"><b class="t">记忆</b>' + esc(d.tip) + '</div><div class="box warn"><b class="t">易错</b>' + esc(d.warn) + '</div>';
    if (d.exam) h += '<p><span class="tag exam">' + esc(d.exam) + '</span></p>';
    return h;
  }
  function tractsHtml() {
    var h = '<h2>三条传导束在哪里交叉</h2><p class="en">定位题的命门：先看Ⅱ级神经元在哪，再看它在哪交叉</p>';
    h += '<div class="tw"><table><tr><th></th><th>后索—内侧丘系</th><th>脊髓丘脑束</th><th>皮质脊髓侧束</th></tr>';
    h += '<tr><td>传导</td><td>位置觉、振动觉、精细触觉</td><td>痛觉、温度觉（粗触觉）</td><td>随意运动</td></tr>';
    h += '<tr><td>交叉部位</td><td><b>延髓</b>（内弓状纤维）</td><td><b>脊髓白质前连合</b>（入髓后 1–2 节段内）</td><td><b>延髓锥体交叉</b></td></tr>';
    h += '<tr><td>在脊髓中位于</td><td>同侧后索</td><td>对侧前外侧索</td><td>同侧侧索</td></tr>';
    h += '<tr><td>脊髓一侧受损</td><td>同侧深感觉障碍</td><td>对侧痛温觉障碍</td><td>同侧上运动神经元瘫</td></tr></table></div>';
    h += '<div class="box tip"><b class="t">24.01 临床原题</b>深感觉在延髓交叉，痛温觉在脊髓白质前连合交叉。</div>';
    h += '<div class="box warn"><b class="t">易错</b>丘脑（VPL）以上的病灶：两种感觉都已交叉完毕，所以都在对侧。</div>';
    return h;
  }
  function levelsHtml() {
    var h = '<h2>脊髓节段定位</h2><p class="en">看上肢是软瘫还是硬瘫、感觉平面在哪、括约肌何时受累</p><div class="tw"><table><tr><th>节段</th><th>运动</th><th>特色</th></tr>';
    [['高颈髓 C1–C4', '四肢硬瘫', '呼吸困难（膈神经 C3–5）、枕颈痛'], ['颈膨大 C5–T2', '上肢软瘫 + 下肢硬瘫', 'C8–T1 侧角 → Horner 征'], ['胸髓 T3–T12', '双下肢硬瘫', '胸腹部感觉平面 + 束带感；急性脊髓炎最常见的部位'], ['腰膨大 L1–S2', '双下肢软瘫', '膝、踝反射消失，尿便障碍'], ['圆锥 S3–S5', '无明显下肢瘫', '对称鞍区感觉缺失、真性尿失禁、肛门反射消失'], ['马尾', '下肢不对称软瘫', '剧烈根痛、单侧或不对称鞍区感觉障碍，括约肌障碍常不明显']].forEach(function (r) { h += '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; });
    h += '</table></div><div class="box tip"><b class="t">皮节口诀（25.12 实考）</b>二锁四乳六剑突，八肋十脐十二沟：T2 胸骨角（锁骨下方）、T4 乳头、T6 剑突、T8 肋弓下缘、T10 脐、T12～L1 腹股沟（教材 p44）。查到的感觉平面比脊髓病灶上界低 1～2 个节段（p54）。</div>';
    h += '<div class="box warn"><b class="t">圆锥 vs 马尾</b>圆锥：对称、无剧痛、无明显下肢瘫、括约肌障碍早；马尾：不对称、剧烈根痛、下肢软瘫、括约肌障碍晚。</div>';
    return h;
  }
  function compressHtml() {
    var h = '<h2>髓内 vs 髓外压迫</h2><p class="en">口诀：髓内向下避马鞍、分离早尿梗阻晚；髓外向上根痛剧、半切明显梗阻早</p>';
    h += '<div class="tw"><table><tr><th>鉴别</th><th>髓内</th><th>髓外硬膜内</th><th>硬膜外</th></tr>';
    [['早期症状', '多为双侧', '一侧起，进展为双侧', '多从一侧开始'], ['神经根痛', '少见，部位不明确', '早期剧烈，部位明确', '早期可有；棘突压痛、叩痛常见'], ['痛温觉障碍进展', '自上而下，头侧重', '自下而上，尾侧重', '双侧自下而上'], ['节段性肌无力、萎缩', '早期出现，广泛明显', '少见，局限', '少见'], ['锥体束征', '不明显', '早期出现，一侧开始', '较早出现，多为双侧'], ['鞍区感觉', '马鞍回避', '早期受累', '早期受累'], ['分离性感觉障碍', '早期出现', '无', '无'], ['半切综合征', '少见', '多见', '可有'], ['括约肌障碍', '早期出现', '晚期出现', '较晚期出现'], ['椎管梗阻、CSF 蛋白', '晚、轻度', '早、明显（Froin 征）', '较早、明显']].forEach(function (r) { h += '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; });
    h += '</table></div><div class="box tip"><b class="t">为什么</b>脊髓丘脑束里骶部纤维在最外侧、颈部纤维在最内侧。髓内肿瘤从中央向外长 → 先损内侧（上部）纤维，最后才到骶部 → 自上而下、马鞍回避；髓外肿瘤从外面压 → 先损外侧的骶、腰纤维 → 自下而上。</div>';
    h += '<p>首选检查：脊髓 MRI。腰穿放液需谨慎（梗阻平面以下压力骤降可加重截瘫）。治疗：尽快去除病因；急性压迫力争在发病或外伤后 6 小时内减压（p325）。</p>';
    return h;
  }
  function tableHtml() {
    var h = '<div class="tw"><table><tr><th>病变</th><th>受损结构</th><th>运动</th><th>感觉</th></tr>';
    [['横贯性（急性脊髓炎）', '全部', '截瘫（休克期软瘫→硬瘫）', '平面以下全部消失 + 尿潴留'], ['半切', '一侧', '同侧硬瘫', '同侧深感觉↓，对侧痛温觉↓'], ['前动脉综合征', '前 2/3', '截瘫', '痛温觉↓，深感觉保留'], ['后索', '后索', '正常', '深感觉↓、Romberg+'], ['亚急性联合变性', '后索 + 侧索 + 周围神经', '痉挛性瘫', '深感觉↓ + 手套袜套样'], ['脊髓空洞症', '白质前连合 + 前角', '手肌萎缩', '披肩样痛温觉↓，触觉保留'], ['ALS', '前角 + 侧索', '上下运动神经元并存', '无感觉障碍']].forEach(function (r) { h += '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; });
    return h + '</table></div>';
  }
  Sh.mount({
    title: '脊髓横断面与节段定位',
    sub: '横断面上哪几条传导束受损 → 患者身上的瘫痪（红=硬瘫、橙=软瘫）、痛温觉（蓝斜线）和深感觉（绿点）分布',
    items: ITEMS, defaultId: 'hemisection', viewBox: '0 0 960 540',
    init: init, render: render, table: tableHtml, quiz: QUIZ
  });
})();
