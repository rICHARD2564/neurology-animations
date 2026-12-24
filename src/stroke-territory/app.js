(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var L = {}, body, vf, seq = null, bubble;
  var STEP = 1500, T0 = 1100;
  ITEMS.forEach(function (it) {
    if (OCC[it.id]) it.tourMs = T0 + OCC[it.id].signs.length * STEP + 3800;
    if (it.id === 'willis') it.tourMs = 1000 + WILLIS.length * 1800 + 4000;
  });

  function init(svg) {
    var defs = S('defs', null, svg);
    var p = S('pattern', { id: 'infh', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    S('rect', { x: 0, y: 0, width: 2.4, height: 6, fill: 'var(--lesion)' }, p);
    var f = S('filter', { id: 'glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    S('feGaussianBlur', { stdDeviation: 3, result: 'b' }, f);
    var m = S('feMerge', null, f); S('feMergeNode', { in: 'b' }, m); S('feMergeNode', { in: 'SourceGraphic' }, m);
    L.view = S('g', null, svg);
    L.bodyG = S('g', null, svg);
    L.vfG = S('g', null, svg);
    L.bub = S('g', null, svg);
    L.list = S('g', null, svg);
    L.div1 = S('line', { x1: 524, y1: 30, x2: 524, y2: 524, stroke: 'var(--line)' }, svg);
    S('line', { x1: 718, y1: 30, x2: 718, y2: 524, stroke: 'var(--line)' }, svg);
    body = Body.create(L.bodyG, { x: 530, y: 48, s: 0.76 });
    vf = VF.create(L.vfG, { x: 621, y: 468, r: 21, gap: 28 });
    Sh.onTick(tick);
  }

  function render(id) {
    L.view.innerHTML = ''; L.list.innerHTML = ''; L.bub.innerHTML = '';
    body.reset(true); vf.set('none', 0);
    seq = null;
    if (id === 'willis') return renderWillis();
    Sh.fade(L.bodyG, 1, 0); Sh.fade(L.vfG, 1, 0); L.div1.setAttribute('opacity', 1);
    var d = OCC[id], views = {};
    var pos = [{ x: 44, y: 78, s: 0.92 }, { x: 44, y: 334, s: 0.86 }];
    d.views.forEach(function (v, i) {
      var o = pos[i];
      if (v === 'lat') views.lat = BRAINS.surface(L.view, BRAINS.LAT, { x: o.x, y: o.y, s: o.s * 1.0 }, 'lat');
      if (v === 'med') views.med = BRAINS.surface(L.view, BRAINS.MED, { x: o.x + 4, y: o.y + 8, s: o.s * 0.96 }, 'med');
      if (v === 'cor') views.cor = BRAINS.coronal(L.view, { x: o.x + 14, y: o.y + 6, s: o.s * 0.92 }, 'cor');
    });
    T(L.view, 30, 26, '闭塞：' + d.vessel, { 'font-size': 15, class: 't-b', fill: 'var(--lesion)' });
    var signs = d.signs.map(function (s) { return { tag: s.tag, tagC: s.c, c: s.c, text: s.text }; });
    var rows = SignList.build(L.list, { x: 726, y: 66, w: 226, head: '表现（依次出现）', signs: signs, size: 14, gap: 26, onHover: focus });
    seq = { kind: 'occ', id: id, d: d, views: views, rows: rows, shown: -1, marks: {} };
    // 供血区先全部淡显
    return { html: occHtml(id), cap: Sh.item(id).cap };
  }
  function ischemia(on) {
    var d = seq.d;
    for (var v in seq.views) {
      var view = seq.views[v], inf = (d.inf && d.inf[v]) || {};
      for (var k in view.terr) {
        var lvl = inf[k];
        Sh.fade(view.terr[k], on ? (lvl ? .55 : .14) : .42, 600);
        if (view.inf[k]) Sh.fade(view.inf[k], on && lvl ? lvl : 0, 700);
      }
      for (var a in view.areas || {}) view.areas[a].classList.toggle('on', on && d.areas.indexOf(a) >= 0);
    }
  }
  function reveal(k) {
    var sg = seq.d.signs[k];
    applyFx(sg.fx || {});
    var at = sg.mark || 'top';
    var idx = seq.marks[at] = (seq.marks[at] || 0) + 1;
    body.mark(k + 1, at, sg.c, idx - 1);
    Sh.fade(seq.rows[k], 1, 350);
  }
  function applyFx(fx) {
    (fx.motor || []).forEach(function (r) { body.set('motor', [r[0]], r[1]); });
    (fx.pt || []).forEach(function (r) { body.set('pt', [r[0]], r[1]); });
    (fx.deep || []).forEach(function (r) { body.set('deep', [r[0]], r[1]); });
    if (fx.face) body.face(fx.face, 'cent');
    if (fx.tongue) body.tongue({ dev: fx.tongue });
    if (fx.blind) body.blind(fx.blind, true);
    if (fx.vf) vf.set(fx.vf, fx.vfo || 1);
    if (fx.gaze) { var dir = fx.gaze === 'L' ? 1 : -1; body.eye('R', { dx: 3 * dir }); body.eye('L', { dx: 3 * dir }); }
    if (fx.eye) { (fx.eye[0] === 'B' ? ['R', 'L'] : [fx.eye[0]]).forEach(function (s) { body.eye(s, fx.eye[1]); }); }
    if (fx.bubble) say(fx.bubble);
    if (fx.anim) seq.anim = fx.anim;
  }
  var BUB = {
    broca: ['我…想…', '喝…水'], wernicke: ['今天饭开车', '去了很好的'], global: ['……', '（听说都不能）'], apathy: ['……嗯', '（淡漠少语）']
  };
  function say(kind) {
    L.bub.innerHTML = '';
    var lines = BUB[kind]; if (!lines) return;
    var g = S('g', { class: 'bubble', opacity: 0 }, L.bub);
    var w = 104, h = 46, x = 474, y = 30;
    S('rect', { x: x, y: y, width: w, height: h, rx: 10 }, g);
    S('path', { d: 'M' + (x + w - 14) + ',' + (y + h - 1) + ' L' + (x + w + 13) + ',' + (y + h + 13) + ' L' + (x + w - 30) + ',' + (y + h - 1) + ' Z' }, g);
    lines.forEach(function (ln, i) { T(g, x + w / 2, y + 19 + i * 18, ln, { 'font-size': i ? 12 : 14, 'text-anchor': 'middle', class: i ? 't-mut' : 't-b' }); });
    Sh.fade(g, 1, 400);
  }
  function focus(k) {
    if (!seq || !seq.rows) return;
    seq.rows.forEach(function (r, i) { r.classList.toggle('hot', i === k); });
    [].forEach.call(document.querySelectorAll('.signs li'), function (li) { li.classList.toggle('hot', +li.getAttribute('data-k') === k); });
  }
  function bindPanel(id, pane) {
    [].forEach.call(pane.querySelectorAll('.signs li'), function (li) {
      var k = +li.getAttribute('data-k');
      li.addEventListener('mouseenter', function () { focus(k); });
      li.addEventListener('mouseleave', function () { focus(-1); });
    });
  }

  /* ---------- Willis 环 ---------- */
  function renderWillis() {
    Sh.fade(L.bodyG, 0, 0); Sh.fade(L.vfG, 0, 0); L.div1.setAttribute('opacity', 0);
    var w = BRAINS.willis(L.view, { x: 46, y: 52, s: 1.14 });
    var signs = WILLIS.map(function (s) { return { tag: s.tag, tagC: s.c, c: s.c, text: s.text }; });
    var rows = SignList.build(L.list, { x: 726, y: 80, w: 226, head: 'Willis 环（脑底动脉环）', signs: signs, size: 14, gap: 30 });
    seq = { kind: 'willis', w: w, rows: rows, shown: -1 };
    return { html: willisHtml(), cap: Sh.item('willis').cap };
  }
  function willisStep(k) {
    var s = WILLIS[k], w = seq.w;
    for (var key in w.ves) w.ves[key].p.classList.remove('hot', 'no');
    s.step.forEach(function (key) { if (w.ves[key]) w.ves[key].p.classList.add(s.no ? 'no' : 'hot'); });
    if (k === 2) ['a1R', 'a1L', 'acom', 'icaR', 'icaL', 'pcomR', 'pcomL', 'p1R', 'p1L'].forEach(function (key) { w.ves[key].p.classList.add('hot'); });
    if (s.spots) w.spots.forEach(function (h) { Sh.fade(h.g, 1, 400); });
    Sh.fade(seq.rows[k], 1, 350);
  }

  function tick(t) {
    if (!seq) return;
    if (seq.kind === 'occ') {
      if (!seq.isch && t > 500) { seq.isch = true; ischemia(true); }
      var k = Math.floor((t - T0) / STEP);
      while (seq.shown < Math.min(k, seq.d.signs.length - 1)) reveal(++seq.shown);
      for (var v in seq.views) for (var key in seq.views[v].inf) { var e = seq.views[v].inf[key]; if (+e.getAttribute('opacity') > 0) e.style.strokeDashoffset = (-t / 50).toFixed(1); }
      if (seq.anim === 'vgaze') vgaze(t);
    } else if (seq.kind === 'willis') {
      seq.w.tick(t);
      var k2 = Math.floor((t - 1000) / 1800);
      while (seq.shown < Math.min(k2, WILLIS.length - 1)) willisStep(++seq.shown);
    }
  }
  function vgaze(t) {
    var ph = (t % 4000) / 4000;
    var up = ph > 0.35 && ph < 0.75;
    var a = up ? Math.min(1, (ph - 0.35) * 8) : 0;
    body.eye('R', { dy: -0.6 * a }); body.eye('L', { dy: -0.6 * a });
    if (!seq.vtxt) seq.vtxt = T(L.bub, 621, 40, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b halo', fill: 'var(--cn)' });
    seq.vtxt.textContent = up ? '“向上看” → 眼球上抬不能' : '';
  }

  /* ---------- 面板 ---------- */
  function occHtml(id) {
    var d = OCC[id], it = Sh.item(id);
    var h = '<h2>' + esc(it.name) + '</h2><p class="en">' + esc(it.cap) + '</p>';
    h += '<dl class="kv"><dt>闭塞</dt><dd>' + esc(d.vessel) + '</dd><dt>供血区</dt><dd>' + esc(d.site) + '</dd></dl>';
    h += '<h3>表现（病灶在左侧优势半球）</h3><ol class="signs">';
    d.signs.forEach(function (sg, k) {
      h += '<li data-k="' + k + '"><span class="n" style="--c:' + sg.c + '">' + (k + 1) + '</span><div><span class="tag">' + esc(sg.tag) + '</span>' + esc(sg.text) + '</div></li>';
    });
    h += '</ol><div class="box tip"><b class="t">记忆</b>' + esc(d.tip) + '</div><div class="box warn"><b class="t">易错</b>' + esc(d.warn) + '</div>';
    if (d.exam) h += '<p><span class="tag exam">' + esc(d.exam) + '</span></p>';
    return h;
  }
  function willisHtml() {
    var h = '<h2>Willis 环（脑底动脉环）</h2><p class="en">Circle of Willis · 颅内最重要的侧支循环</p>';
    h += '<p><b>组成</b>：双侧大脑前动脉（A1）、前交通动脉、双侧颈内动脉末端、双侧后交通动脉、双侧大脑后动脉（P1）。把颈内动脉系统（前循环）和椎-基底动脉系统（后循环）、左右两侧连成一个环。</p>';
    h += '<p><b>意义</b>：一侧颈内动脉缓慢闭塞时，可经前、后交通动脉代偿，临床可无症状；环的分叉处承受血流冲击，是<b>先天性动脉瘤</b>的好发部位。</p>';
    h += '<div class="tw"><table><tr><th>动脉瘤部位</th><th>约占</th><th>破裂后的定位线索</th></tr>';
    h += '<tr><td>后交通动脉与颈内动脉连接处</td><td><b>约 40%</b></td><td><b>同侧动眼神经麻痹</b>（瞳孔散大）</td></tr>';
    h += '<tr><td>前交通动脉与大脑前动脉分叉</td><td>约 30%</td><td>额叶底面血肿、精神症状</td></tr>';
    h += '<tr><td>大脑中动脉在外侧裂的第一个主要分支处</td><td>约 20%</td><td>外侧裂血肿、偏瘫、失语</td></tr>';
    h += '<tr><td>基底动脉尖、椎动脉与小脑后下动脉连接处</td><td>也可发生</td><td>意识障碍、眼动障碍</td></tr></table></div>';
    h += '<div class="box warn"><b class="t">易错</b>大脑中动脉不属于 Willis 环（24.01 名解、选择题干扰项常客）。</div>';
    h += '<div class="box tip"><b class="t">联系 SAH</b>突发爆裂样头痛 + 脑膜刺激征 + 一侧动眼神经麻痹 → 同侧后交通动脉瘤破裂。</div>';
    return h;
  }
  function tableHtml() {
    var rows = [
      ['颈内动脉', '眼动脉 + 大脑中（± 前）动脉区', '病灶侧单眼黑矇 + 对侧偏瘫、失语', '单眼 + 对侧'],
      ['大脑中动脉主干', '大脑半球外侧面 + 基底节内囊', '对侧三偏 + 失语（优势侧）', '中三偏'],
      ['大脑中动脉上干', '额叶、顶叶前部外侧面', '面臂重腿轻 + Broca 失语，感觉可正常', '上干：说和动'],
      ['大脑中动脉下干', '颞叶外侧面、顶下小叶', 'Wernicke 失语 + 上象限盲，常无偏瘫', '下干：听和看'],
      ['豆纹动脉', '壳核、内囊', '对侧均等性偏瘫；高血压脑出血、腔梗', '出血动脉'],
      ['大脑前动脉', '额顶叶内侧面（旁中央小叶）', '对侧下肢瘫重 + 尿失禁 + 精神症状', '前下肢'],
      ['大脑后动脉', '枕叶、颞叶底、丘脑', '对侧同向偏盲（黄斑回避）、丘脑综合征', '后偏盲'],
      ['基底动脉尖', '中脑、丘脑、双侧枕叶', '眼动障碍、意识障碍、记忆障碍、皮质盲', '眼睡忘盲'],
      ['小脑后下动脉', '延髓背外侧', 'Wallenberg 综合征', '见脑干图解']
    ];
    var h = '<p>口诀：<b>中三偏、前下肢、后偏盲</b>。</p><div class="tw"><table><tr><th>血管</th><th>供血区</th><th>闭塞表现</th><th>记</th></tr>';
    rows.forEach(function (r) { h += '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; });
    return h + '</table></div><p><a href="brainstem.html#wallenberg">→ Wallenberg 综合征在脑干图解里</a></p>';
  }
  Sh.mount({
    title: '脑动脉供血区与卒中定位',
    sub: '选一条血管：看它的供血区如何缺血变红，再看患者身上的偏瘫、感觉、视野和语言改变（病灶默认在左侧优势半球）',
    items: ITEMS, defaultId: 'mca-sup', viewBox: '0 0 960 540',
    init: init, render: render, afterRender: bindPanel, table: tableHtml, quiz: QUIZ
  });
})();
