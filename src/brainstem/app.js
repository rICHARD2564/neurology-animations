(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var side = 'L', L = {}, body, seq = null, itemCtrls = [], sideBtns = {}, lesEls = [];
  function other(s) { return s === 'L' ? 'R' : 'L'; }
  function mapSide(x) { return x === 'I' ? side : x === 'C' ? other(side) : x; }
  function mapReg(r) { return r.replace(/I$/, side).replace(/C$/, other(side)); }
  function sideName(s) { return s === 'L' ? '左' : '右'; }

  ITEMS.forEach(function (it) {
    if (SYN[it.id]) it.tourMs = 900 + SYN[it.id].signs.length * 1500 + 3600;
    if (it.id === 'rule') it.tourMs = RULE.length * 4500;
  });


  function init(svg) {
    var defs = S('defs', null, svg);
    var f = S('filter', { id: 'glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    S('feGaussianBlur', { stdDeviation: 3, result: 'b' }, f);
    var m = S('feMerge', null, f); S('feMergeNode', { in: 'b' }, m); S('feMergeNode', { in: 'SourceGraphic' }, m);
    L.title = S('g', null, svg);
    L.sec = S('g', null, svg);
    L.bodyG = S('g', null, svg);
    L.over = S('g', null, svg);
    L.list = S('g', null, svg);
    S('line', { x1: 476, y1: 30, x2: 476, y2: 520, stroke: 'var(--line)' }, svg);
    S('line', { x1: 692, y1: 30, x2: 692, y2: 520, stroke: 'var(--line)' }, svg);
    body = Body.create(L.bodyG, { x: 480, y: 58, s: 0.84 });
    Sh.addCtrlLabel('病灶侧');
    ['L', 'R'].forEach(function (s) {
      var b = Sh.addControl(sideName(s) + '侧');
      b.addEventListener('click', function () { side = s; syncSide(); Sh.select(Sh.current()); });
      sideBtns[s] = b;
    });
    Sh.addSep();
    syncSide();
    Sh.onTick(tick);
  }
  function syncSide() { for (var s in sideBtns) sideBtns[s].classList.toggle('on', s === side); }
  function clearItemCtrls() { itemCtrls.forEach(function (b) { b.remove(); }); itemCtrls = []; }

  function render(id) {
    clearItemCtrls();
    L.title.innerHTML = ''; L.sec.innerHTML = ''; L.over.innerHTML = ''; L.list.innerHTML = '';
    body.reset(true);
    seq = null; lesEls = [];
    if (id === 'rule') return renderRule();
    if (id === 'nuclei') return renderNuclei();
    return renderSyn(id);
  }

  /* ---------- 综合征 ---------- */
  function renderSyn(id) {
    var d = SYN[id], it = Sh.item(id);
    var sec = SECTIONS.draw(L.sec, d.level, { x: 238, y: 292, s: 0.94 });
    (d.lesion === 'lockedin' ? [] : [other(side)]).forEach(function (sd) { for (var lk in sec.lab) if (lk.slice(-1) === sd) { sec.lab[lk].classList.add('faint'); Sh.fade(sec.lab[lk], 0.9, 0); } });
    var les = sec.lesion(d.lesion, side);
    if (les) lesEls.push(les);
    T(L.title, 16, 34, SECTIONS.defs[d.level].title + ' 横断面', { 'font-size': 16, class: 't-b' });
    T(L.title, 16, 54, '红色虚线区 = 病灶（' + (d.lesion === 'lockedin' ? '双侧' : sideName(side) + '侧') + '）· 上为背侧、下为腹侧', { 'font-size': 12.5, class: 't-mut' });
    T(L.title, 30, 528, '患者右', { 'font-size': 12, class: 't-mut' });
    T(L.title, 462, 528, '患者左', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var rows = buildList(d.signs, '表现 ← 受损结构');
    seq = { kind: 'syn', d: d, sec: sec, rows: rows, shown: -1, anim: null, marks: {} };
    return { html: synHtml(id), cap: it.cap };
  }
  function structSide(sg) { return seq.d.lesion === 'lockedin' ? ['L', 'R'] : [side]; }
  function reveal(k) {
    var sg = seq.d.signs[k];
    structSide(sg).forEach(function (sd) {
      sg.st.forEach(function (key) {
        var e = seq.sec.el[key + '_' + sd]; if (e) e.classList.add('hl');
        var lb = seq.sec.lab[key + '_' + sd]; if (lb) Sh.fade(lb, 1, 300);
      });
    });
    applyFx(sg.fx);
    var at = mapAnchor(sg.mark);
    var idx = seq.marks[at] = (seq.marks[at] || 0) + 1;
    body.mark(k + 1, at, sg.c, idx - 1);
    Sh.fade(seq.rows[k], 1, 350);
  }
  function mapAnchor(a) { return a ? a.replace(/I$/, side).replace(/C$/, other(side)) : 'top'; }
  function applyFx(fx) {
    if (!fx) return;
    if (fx.motor) body.set('motor', fx.motor.map(mapReg), 1);
    if (fx.pt) body.set('pt', fx.pt.map(mapReg), fx.ptv || 1);
    if (fx.deep) body.set('deep', fx.deep.map(mapReg), 1);
    if (fx.face) {
      if (fx.face.s === 'B') { body.face('R', fx.face.k); body.face('L', fx.face.k); } else body.face(mapSide(fx.face.s), fx.face.k);
    }
    if (fx.tongue) body.tongue({ dev: mapSide(fx.tongue.dev), atrophy: fx.tongue.atrophy ? mapSide(fx.tongue.atrophy) : null });
    if (fx.eye) {
      var e = fx.eye, s = mapSide(e.s), lat = s === 'L' ? 1 : -1, p = {};
      if (e.ptosis != null) p.ptosis = e.ptosis;
      if (e.pupil != null) p.pupil = e.pupil;
      if (e.out) p.dx = e.out * lat;
      if (e.inward) p.dx = -e.inward * lat;
      if (e.dy != null) p.dy = e.dy;
      body.eye(s, p);
    }
    if (fx.gaze) { var dir = mapSide(fx.gaze) === 'L' ? 1 : -1; body.eye('R', { dx: 3 * dir }); body.eye('L', { dx: 3 * dir }); }
    if (fx.nyst) body.nyst(true, side === 'L' ? 1 : -1);
    if (fx.ataxia) body.ataxia(mapSide(fx.ataxia), true);
    if (fx.tremor) body.tremor(mapSide(fx.tremor), true);
    if (fx.anim && seq) seq.anim = fx.anim;
  }

  // 画面右侧的表现清单
  function wrap(str, first, rest) {
    var lines = [], cur = '', w = 0, cap = first;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i], cw = /[\x00-\xff]/.test(ch) ? 0.56 : 1;
      if (w + cw > cap && !/[，。、；：）！？”,.;:)]/.test(ch)) { lines.push(cur); cur = ''; w = 0; cap = rest; }
      cur += ch; w += cw;
    }
    if (cur) lines.push(cur);
    return lines;
  }
  function buildList(signs, head) {
    T(L.list, 700, 40, head, { 'font-size': 13, class: 't-mut' });
    var y = 70, rows = [];
    signs.forEach(function (sg, k) {
      var g = S('g', { opacity: 0, class: 'sl', 'data-k': k }, L.list);
      S('circle', { cx: 712, cy: y - 5, r: 11, fill: sg.c }, g);
      T(g, 712, y - 0.5, String(k + 1), { 'font-size': 13, 'text-anchor': 'middle', class: 't-w t-b' });
      var tag = sg.side === 'I' ? '同侧' : sg.side === 'C' ? '对侧' : '双侧';
      var tc = sg.side === 'I' ? 'var(--cn)' : sg.side === 'C' ? 'var(--mot)' : 'var(--mut)';
      S('rect', { x: 730, y: y - 15, width: 36, height: 20, rx: 5, fill: 'none', stroke: tc, 'stroke-width': 1.2 }, g);
      T(g, 748, y, tag, { 'font-size': 12.5, 'text-anchor': 'middle', fill: tc, class: 't-b' });
      var lines = wrap(sg.text, 12.4, 15.4);
      lines.forEach(function (ln, i) { T(g, i === 0 ? 773 : 730, y + i * 20, ln, { 'font-size': 14.5 }); });
      var yy = y + (lines.length - 1) * 20;
      if (sg.st && sg.st.length) {
        var names = sg.st.map(function (key) { return stName(key); }).join('、');
        T(g, 730, yy + 19, '← ' + names, { 'font-size': 12.5, class: 't-mut' });
        yy += 19;
      }
      var hit = S('rect', { x: 698, y: y - 18, width: 260, height: yy - y + 30, fill: 'transparent' }, g);
      g.addEventListener('mouseenter', function () { focus(k); });
      g.addEventListener('mouseleave', function () { focus(-1); });
      rows.push(g);
      y = yy + 34;
    });
    return rows;
  }
  function stName(key) {
    var all = [];
    for (var lv in SECTIONS.defs) all = all.concat(SECTIONS.defs[lv].st);
    var lvl = seq && seq.d ? SECTIONS.defs[seq.d.level].st : null;
    var pick = (lvl || []).filter(function (s) { return s.k === key; })[0] || all.filter(function (s) { return s.k === key; })[0];
    return pick ? pick.name : key;
  }
  function focus(k) {
    if (!seq || seq.kind !== 'syn') return;
    var keep = {};
    if (k >= 0) structSide().forEach(function (sd) { seq.d.signs[k].st.forEach(function (key) { keep[key + '_' + sd] = 1; }); });
    for (var key in seq.sec.el) seq.sec.el[key].classList.toggle('dim', k >= 0 && !keep[key] && seq.sec.el[key].classList.contains('hl'));
    seq.rows.forEach(function (r, i) { r.classList.toggle('hot', i === k); });
    [].forEach.call(document.querySelectorAll('.signs li'), function (li) { li.classList.toggle('hot', +li.getAttribute('data-k') === k); });
  }
  function bindPanel(id, pane) {
    [].forEach.call(pane.querySelectorAll('.signs li'), function (li) {
      var k = +li.getAttribute('data-k');
      li.addEventListener('mouseenter', function () { focus(k); });
      li.addEventListener('mouseleave', function () { focus(-1); });
    });
    [].forEach.call(pane.querySelectorAll('[data-preset]'), function (b) {
      b.addEventListener('click', function () { if (seq && seq.kind === 'rule') { seq.auto = false; setPreset(+b.getAttribute('data-preset')); } });
    });
  }

  /* ---------- 原理：交叉瘫 ---------- */
  function renderRule() {
    var col = COLUMN.draw(L.sec, 238);
    T(L.title, 16, 34, '腹侧面观（示意）', { 'font-size': 16, class: 't-b' });
    T(L.title, 16, 54, '红点 = 运动指令沿锥体束下行', { 'font-size': 12.5, class: 't-mut' });
    seq = { kind: 'rule', col: col, idx: 0, auto: true };
    RULE.forEach(function (r, i) {
      var b = Sh.addControl(r.name);
      b.addEventListener('click', function () { seq.auto = false; setPreset(i); });
      itemCtrls.push(b);
    });
    T(L.list, 700, 40, '病灶在哪一层 → 表现', { 'font-size': 13, class: 't-mut' });
    seq.rowG = S('g', null, L.list);
    seq.sumG = S('g', null, L.list);
    setPreset(0);
    return { html: ruleHtml(), cap: Sh.item('rule').cap };
  }
  function setPreset(i) {
    seq.idx = i;
    var r = RULE[i];
    seq.col.setLesion(r.k, side);
    lesEls = [].slice.call(L.sec.querySelectorAll('.les'));
    body.reset(true);
    applyFx(r.fx);
    itemCtrls.forEach(function (b, j) { b.classList.toggle('on', j === i); });
    // 表格
    var g = seq.rowG; g.innerHTML = '';
    var y0 = 62;
    T(g, 704, y0, '病灶', { 'font-size': 12.5, class: 't-mut' });
    T(g, 766, y0, '脑神经瘫', { 'font-size': 12.5, class: 't-mut' });
    T(g, 914, y0, '肢体瘫', { 'font-size': 12.5, class: 't-mut' });
    RULE.forEach(function (rr, j) {
      var y = y0 + 30 + j * 34;
      if (j === i) S('rect', { x: 698, y: y - 21, width: 258, height: 32, rx: 7, fill: 'var(--acc2)', stroke: 'var(--acc)' }, g);
      T(g, 704, y, rr.name.replace('（一侧）', ''), { 'font-size': 14.5, class: j === i ? 't-b' : '' });
      T(g, 766, y, rr.cn.replace('（面舌瘫在对侧，中枢性）', ''), { 'font-size': 13, fill: rr.cn === '无' ? 'var(--mut)' : 'var(--cn)' });
      T(g, 914, y, rr.limb, { 'font-size': 14.5, fill: rr.limb === '同侧' ? 'var(--cn)' : 'var(--mot)', class: 't-b' });
    });
    var sg = seq.sumG; sg.innerHTML = '';
    var y = y0 + 30 + RULE.length * 34 + 16;
    wrap(r.sum, 16.8, 16.8).forEach(function (ln, j) { T(sg, 700, y + j * 22, ln, { 'font-size': 15, class: 't-b' }); });
    y += 70;
    var key = '规律：锥体束到延髓下端才交叉，脑神经在各自层面出脑。所以脑干病灶 = 病灶侧脑神经周围性瘫 + 对侧肢体中枢性瘫；内囊病灶全在对侧；交叉以下的脊髓病灶在同侧。';
    wrap(key, 18.6, 18.6).forEach(function (ln, j) { T(sg, 700, y + j * 20, ln, { 'font-size': 13.5, class: 't-mut' }); });
    var lvMap = { cap: null, mid: 'mid', pons: 'pons', med: 'med', cord: 'cord' };
    [].forEach.call(L.sec.querySelectorAll('.col-lvt'), function (t) { t.classList.toggle('hot', t.getAttribute('data-lv') === lvMap[r.k]); });
  }

  /* ---------- 原理：核团分布 ---------- */
  var NUC_STEPS = [
    { lv: 'mid', name: '中脑', list: [['Ⅲ', '动眼', 'eyeR'], ['Ⅳ', '滑车', 'eyeL']] },
    { lv: 'pons', name: '脑桥', list: [['Ⅴ', '三叉', 'faceR'], ['Ⅵ', '展', 'eyeL'], ['Ⅶ', '面', 'faceL'], ['Ⅷ', '前庭蜗', 'earR']] },
    { lv: 'med', name: '延髓', list: [['Ⅸ', '舌咽', 'throat'], ['Ⅹ', '迷走', 'throat'], ['Ⅺ', '副', 'shoulderL'], ['Ⅻ', '舌下', 'mouth']] }
  ];
  function renderNuclei() {
    var col = COLUMN.draw(L.sec, 238);
    T(L.title, 16, 34, '腹侧面观：脑神经出脑位置', { 'font-size': 16, class: 't-b' });
    T(L.title, 16, 54, '紫点 = 该层面的脑神经核', { 'font-size': 12.5, class: 't-mut' });
    seq = { kind: 'nuc', col: col, step: -1, rows: [] };
    T(L.list, 700, 40, '口诀：中三四、桥五六七八、延九十十一十二', { 'font-size': 13, class: 't-mut' });
    var y = 78;
    NUC_STEPS.forEach(function (st, i) {
      var g = S('g', { opacity: 0.25 }, L.list);
      S('rect', { x: 698, y: y - 24, width: 258, height: 30 + Math.ceil(st.list.length / 2) * 26, rx: 9, class: 'nuc-box' }, g);
      T(g, 710, y, st.name, { 'font-size': 16, class: 't-b' });
      st.list.forEach(function (n, j) {
        var x = 710 + (j % 2) * 122, yy = y + 26 + Math.floor(j / 2) * 26;
        T(g, x, yy, n[0] + ' ' + n[1], { 'font-size': 15, fill: 'var(--cn)', class: 't-b' });
      });
      seq.rows.push(g);
      y += 30 + Math.ceil(st.list.length / 2) * 26 + 24;
    });
    var notes = ['Ⅰ 嗅、Ⅱ 视神经不进脑干，连于前脑。', '只有面神经核下部和舌下神经核只受对侧皮质支配，其余运动核受双侧支配——所以中枢性面瘫只瘫下半面。'];
    var ny = y + 4;
    notes.forEach(function (s) { wrap(s, 18.6, 18.6).forEach(function (ln) { T(L.list, 700, ny, ln, { 'font-size': 13.5, class: 't-mut' }); ny += 20; }); ny += 6; });
    return { html: nucleiHtml(), cap: Sh.item('nuclei').cap };
  }
  function nucStep(k) {
    seq.step = k;
    var lvs = k >= NUC_STEPS.length ? ['mid', 'pons', 'med'] : [NUC_STEPS[k].lv];
    seq.col.nuclei(lvs);
    seq.rows.forEach(function (g, i) { Sh.fade(g, (k >= NUC_STEPS.length || i === k) ? 1 : (i < k ? 0.55 : 0.25), 300); });
    if (k < NUC_STEPS.length) {
      var cnt = {};
      NUC_STEPS[k].list.forEach(function (n) { var i2 = cnt[n[2]] = (cnt[n[2]] || 0) + 1; body.mark(n[0], n[2], 'var(--cn)', i2 - 1); });
    }
  }

  /* ---------- 动画 ---------- */
  function tick(t) {
    lesEls.forEach(function (e) { e.style.strokeDashoffset = (-t / 45).toFixed(1); });
    if (!seq) return;
    if (seq.kind === 'syn') {
      var k = Math.floor((t - 900) / 1500);
      while (seq.shown < Math.min(k, seq.d.signs.length - 1)) reveal(++seq.shown);
      if (seq.anim === 'onehalf') oneHalf(t);
      if (seq.anim === 'vertical') vertical(t);
    } else if (seq.kind === 'rule') {
      seq.col.tick(t);
      if (seq.auto) { var i = Math.floor(t / 4500) % RULE.length; if (i !== seq.idx) setPreset(i); }
    } else if (seq.kind === 'nuc') {
      seq.col.tick(t);
      var s = Math.min(NUC_STEPS.length, Math.floor((t - 300) / 2600));
      if (s > seq.step) nucStep(s);
    }
  }
  var gazeText = null;
  function say(str) {
    if (!gazeText || gazeText.str === str) return;
    gazeText.str = str;
    gazeText.innerHTML = '';
    var lines = Sh.wrap(str, 13.5, 13.5);
    lines.forEach(function (ln, i) { T(gazeText, 584, 500 + i * 19 - (lines.length - 1) * 19, ln, { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--cn)' }); });
  }
  function ensureGazeText() {
    if (gazeText && gazeText.parentNode === L.over) return;
    gazeText = S('g', null, L.over);
  }
  function oneHalf(t) {
    ensureGazeText();
    var I = side, C = other(side), latI = I === 'L' ? 1 : -1, latC = -latI;
    if (seq.startA == null) seq.startA = t;
    var ph = (t - seq.startA) % 6000;
    var a = 0, mode = 0;
    if (ph < 900) { mode = 0; }
    else if (ph < 2600) { mode = 1; a = Sh.ease((ph - 900) / 400); }
    else if (ph < 3300) { mode = 0; }
    else if (ph < 5200) { mode = 2; a = Sh.ease((ph - 3300) / 400); }
    var ny = mode === 2 ? Math.sin(t / 70) * 0.9 * a : 0;
    if (mode === 1) {
      say('让患者看向' + sideName(I) + '侧（病灶侧）→ 双眼都不动');
      body.eye(I, { dx: latI * 0.4 * a }); body.eye(C, { dx: latI * 0.4 * a });
    } else if (mode === 2) {
      say('看向' + sideName(C) + '侧 → 只有' + sideName(C) + '眼外展（伴眼震）');
      body.eye(I, { dx: 0 }); body.eye(C, { dx: latC * 3.3 * a + ny });
    } else { say('两眼向前看'); body.eye(I, { dx: 0 }); body.eye(C, { dx: 0 }); }
  }
  function vertical(t) {
    ensureGazeText();
    var dy = Math.sin(t / 650) * 2.6, blink = (t % 3200) < 180 ? 1 : 0;
    say('用眨眼和上下看回答问题');
    body.eye('R', { dy: dy, close: blink }); body.eye('L', { dy: dy, close: blink });
  }

  /* ---------- 面板 ---------- */
  function synHtml(id) {
    var d = SYN[id], it = Sh.item(id);
    var h = '<h2>' + esc(it.name) + '</h2><p class="en">' + esc(d.alias) + '</p>';
    h += '<dl class="kv"><dt>病灶</dt><dd>' + esc(d.site) + '</dd><dt>血管</dt><dd>' + esc(d.artery) + '</dd></dl>';
    h += '<h3>表现 ← 受损结构（病灶在' + (d.lesion === 'lockedin' ? '双侧' : sideName(side) + '侧') + '）</h3><ol class="signs">';
    d.signs.forEach(function (sg, k) {
      var tag = sg.side === 'I' ? '<span class="tag ipsi">同侧·' + sideName(side) + '</span>' : sg.side === 'C' ? '<span class="tag contra">对侧·' + sideName(other(side)) + '</span>' : '<span class="tag">双侧</span>';
      var names = sg.st.map(function (key) { return stNameStatic(d.level, key); }).join('、');
      h += '<li data-k="' + k + '"><span class="n" style="--c:' + sg.c + '">' + (k + 1) + '</span><div>' + tag + esc(sg.text) + (names ? '<div class="s">受损：' + esc(names) + '</div>' : '') + '</div></li>';
    });
    h += '</ol>';
    h += '<div class="box tip"><b class="t">记忆</b>' + esc(d.tip) + '</div>';
    h += '<div class="box warn"><b class="t">易错</b>' + esc(d.warn) + '</div>';
    if (d.exam) h += '<p><span class="tag exam">' + esc(d.exam) + '</span></p>';
    return h;
  }
  function stNameStatic(level, key) {
    var s = SECTIONS.defs[level].st.filter(function (x) { return x.k === key; })[0];
    return s ? s.name : key;
  }
  function ruleHtml() {
    var h = '<h2>交叉性瘫痪原理</h2><p class="en">为什么脑干病灶是“同侧脑神经 + 对侧肢体”</p>';
    h += '<p>锥体束从大脑皮质下行，经内囊、大脑脚、脑桥基底、延髓锥体，<b>到延髓下端才交叉</b>到对侧，再支配对侧肢体。脑神经则在各自层面从脑干发出，<b>不再交叉</b>。</p>';
    h += '<p>所以脑干一侧的病灶，同时切断了“还没交叉的锥体束”（→ 对侧肢体瘫）和“本层面的脑神经核或根”（→ 同侧脑神经周围性瘫）。</p>';
    h += '<div class="tw"><table><tr><th>病灶</th><th>脑神经瘫</th><th>肢体瘫</th><th>记</th></tr>';
    RULE.forEach(function (r, i) { h += '<tr><td><button class="btn" data-preset="' + i + '">' + esc(r.name) + '</button></td><td>' + esc(r.cn) + '</td><td>' + esc(r.limb) + '</td><td>' + esc(r.sum) + '</td></tr>'; });
    h += '</table></div>';
    h += '<div class="box tip"><b class="t">考场画中线</b>大脑半球、内囊病灶 → 症状全在对侧；脑干病灶 → 脑神经在同侧、肢体在对侧；小脑半球病灶 → 共济失调在同侧；脊髓半切 → 同侧瘫 + 同侧深感觉障碍 + 对侧痛温觉障碍。</div>';
    h += '<div class="box warn"><b class="t">易错</b>内囊部分受损时不一定“三偏”俱全；只要没有交叉的脑神经瘫，就别定位到脑干。</div>';
    return h;
  }
  function nucleiHtml() {
    var h = '<h2>脑神经核在脑干的分布</h2><p class="en">中三四、桥五六七八、延九十十一十二</p>';
    h += '<p>看到某对脑神经周围性瘫，先用口诀反推层面，再看对侧有没有偏瘫。</p>';
    h += '<div class="tw"><table><tr><th>脑神经</th><th>核团位置</th><th>出脑部位</th><th>主要功能</th><th>周围性损害</th></tr>';
    NUCLEI.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; });
    h += '</table></div>';
    h += '<div class="box tip"><b class="t">双侧支配</b>多数脑神经运动核接受双侧皮质脑干束支配，一侧皮质脑干束受损不出现瘫痪；例外是<b>面神经核下部</b>和<b>舌下神经核</b>只受对侧支配 → 中枢性面瘫只瘫对侧下半面，中枢性舌瘫伸舌偏向对侧。</div>';
    h += '<div class="box warn"><b class="t">错题本 0001</b>把“展神经 + 面神经”误判为中脑。展、面神经核都在脑桥下部，面神经纤维还绕过展神经核形成面神经丘。</div>';
    return h;
  }
  function tableHtml() {
    var h = '<p>脑干综合征一览（同侧 = 病灶侧）。</p><div class="tw"><table><tr><th>综合征</th><th>部位 / 血管</th><th>同侧</th><th>对侧</th></tr>';
    var rows = [
      ['Weber', '中脑大脑脚 / 小脑幕裂孔疝、大脑后动脉中脑支', '动眼神经麻痹', '偏瘫 + 中枢性面舌瘫'],
      ['Benedikt', '中脑被盖红核 / 中脑旁正中支', '动眼神经麻痹', '震颤、强直或舞蹈、手足徐动 + 深感觉障碍（无偏瘫）'],
      ['Millard-Gubler', '脑桥腹外侧 / 小脑下前动脉', '展神经瘫 + 周围性面瘫', '偏瘫 + 偏身感觉障碍'],
      ['Foville', '脑桥腹内侧 / 脑桥旁正中动脉', '展神经瘫 + 周围性面瘫；双眼不能看向病灶侧', '偏瘫；双眼凝视此侧'],
      ['被盖下部（Raymond-Cestan）', '脑桥背外侧 / 小脑上动脉、小脑下前动脉', '眩晕眼震、展和面神经瘫、面部痛温觉↓、Horner、共济失调；双眼不能看向病灶侧', '偏身痛温觉和深感觉↓（无偏瘫）'],
      ['一个半', '脑桥被盖 PPRF + MLF', '眼球水平运动全无', '眼不能内收，仅能外展伴眼震'],
      ['闭锁', '双侧脑桥基底 / 基底动脉', '—', '四肢瘫、不能言语吞咽；意识清，可眨眼、上下看'],
      ['延髓内侧（Dejerine）', '延髓内侧 / 椎动脉及其分支、基底动脉后部', '舌肌瘫萎缩，伸舌偏患侧', '偏瘫（面部不瘫）+ 深感觉障碍'],
      ['Wallenberg', '延髓背外侧 / PICA、椎动脉', '眩晕眼震、吞咽困难声嘶、共济失调、Horner、面部痛温觉↓', '躯干肢体痛温觉↓（一般无偏瘫）'],
      ['（对照）内囊', '豆纹动脉', '—', '三偏：偏瘫、偏身感觉障碍、同向偏盲']
    ];
    rows.forEach(function (r) { h += '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; });
    return h + '</table></div>';
  }
  Sh.mount({
    title: '脑干交叉综合征图解',
    sub: '看病灶在横断面上的位置，再看患者身上“病灶侧脑神经 + 对侧肢体”的表现；可切换病灶在左侧或右侧',
    items: ITEMS, defaultId: 'rule', viewBox: '0 0 960 540',
    init: init, render: render, afterRender: bindPanel, table: tableHtml, quiz: QUIZ
  });
})();
