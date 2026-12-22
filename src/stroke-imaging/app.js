(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc, g2c = SLICES.g2c;
  var L = {}, seq = null, eyes, itemCtrls = [];
  ITEMS.forEach(function (it) { if (SITE[it.id]) it.tourMs = 1200 + SITE[it.id].signs.length * 1500 + 3500; });
  function init(svg) {
    L.view = S('g', null, svg); L.badge = S('g', null, svg); L.eyesG = S('g', null, svg); L.list = S('g', null, svg); L.over = S('g', null, svg);
    S('line', { x1: 572, y1: 30, x2: 572, y2: 524, stroke: 'var(--line)' }, svg);
    eyes = makeEyes(L.eyesG, 764, 178);
    Sh.onTick(tick);
  }
  function clearCtrls() { itemCtrls.forEach(function (b) { b.remove(); }); itemCtrls = []; }
  function render(id) {
    clearCtrls();
    L.view.innerHTML = ''; L.badge.innerHTML = ''; L.list.innerHTML = ''; L.over.innerHTML = '';
    eyes.set({}); seq = null;
    if (id === 'modality') return renderModality();
    if (id === 'infarct') return renderInfarct();
    if (id === 'evolution') return renderEvolution();
    var d = SITE[id];
    var sl = SLICES.draw(L.view, d.level, { x: 286, y: 286, s: 0.95 });
    SLICES.paint(sl, d.mod);
    drawLesions(sl, d, d.mod, 'acute');
    badge(d.mod);
    Sh.fade(L.eyesG, 1, 0);
    eyes.set(d.eyes); eyes.label(d.eyes.text);
    var rows = SignList.build(L.list, { x: 584, y: 300, w: 366, head: '要点（依次出现）', signs: d.signs.map(function (s) { return { tag: s.tag, tagC: s.c, c: s.c, text: s.text }; }), size: 14, gap: 22 });
    T(L.view, 42, 520, '患者右', { 'font-size': 12, class: 't-mut' });
    T(L.view, 530, 520, '患者左', { 'font-size': 12, class: 't-mut', 'text-anchor': 'end' });
    seq = { kind: 'site', d: d, rows: rows, shown: -1, sl: sl };
    return { html: siteHtml(id), cap: Sh.item(id).cap };
  }
  function drawLesions(sl, d, mod, stage) {
    var G = SLICES.GRAY[mod], B = SLICES.BLOOD.filter(function (b) { return b.k === stage; })[0];
    var bv = B ? (mod === 'CT' ? B.CT : (B[mod] != null ? B[mod] : .4)) : (G.blood != null ? G.blood : .4);
    sl.les.innerHTML = '';
    (d.les || []).forEach(function (l) {
      if (l.t === 'blood') {
        if (l.edema) S('ellipse', { cx: l.cx, cy: l.cy, rx: l.rx + l.edema, ry: l.ry + l.edema, fill: g2c(G.edema) }, sl.les);
        var e = S('ellipse', { cx: l.cx, cy: l.cy, rx: l.rx, ry: l.ry, fill: g2c(bv) }, sl.les);
        if (B && B.rim && mod !== 'CT') S('ellipse', { cx: l.cx, cy: l.cy, rx: l.rx, ry: l.ry, fill: 'none', stroke: g2c(.04), 'stroke-width': 4 }, sl.les);
        var hl = S('ellipse', { cx: l.cx, cy: l.cy, rx: l.rx + l.edema + 8, ry: l.ry + l.edema + 8, class: 'les-ring' }, sl.les);
      } else if (l.t === 'ivh') {
        S('rect', { x: -4, y: 14, width: 8, height: 46, rx: 4, fill: g2c(bv) }, sl.les);
        S('path', { d: Sh.smooth([[16, 112], [36, 106], [46, 124], [38, 150], [24, 140]], true, .9), fill: g2c(bv) }, sl.les);
        S('path', { d: Sh.smooth([[-16, 112], [-36, 106], [-46, 124], [-38, 150], [-24, 140]], true, .9), fill: g2c(bv) }, sl.les);
      } else if (l.t === 'sah') {
        var el = sl.el;
        ['cist'].forEach(function (k) { el[k].setAttribute('fill', g2c(bv)); });
        ['sylv', 'fiss', 'amb'].forEach(function (k) { el[k].setAttribute('stroke', g2c(bv)); });
        [].forEach.call(el.sulci.querySelectorAll('path'), function (p, i) { if (i % 3 === 0) p.setAttribute('stroke', g2c(bv)); });
      } else if (l.t === 'wedge') {
        S('path', { d: Sh.smooth([[66, -96], [118, -150], [168, -60], [170, 40], [130, 110], [96, 70], [84, 0]], true, .7), fill: g2c(l.v), opacity: l.o == null ? 1 : l.o }, sl.les);
      }
    });
    if (d.shift && sl.el.vent) { sl.el.vent.setAttribute('transform', 'translate(' + (-d.shift) + ',0)'); }
    if (d.v4 && sl.el.vent) { sl.el.vent.setAttribute('transform', 'translate(-10,0) scale(.8,1)'); }
    if (d.abc) {
      var l0 = d.les[0];
      S('line', { x1: l0.cx - l0.rx, y1: l0.cy, x2: l0.cx + l0.rx, y2: l0.cy, class: 'abc' }, sl.les);
      S('line', { x1: l0.cx, y1: l0.cy - l0.ry, x2: l0.cx, y2: l0.cy + l0.ry, class: 'abc' }, sl.les);
      T(sl.les, l0.cx + l0.rx + 6, l0.cy + 5, 'A', { 'font-size': 16, class: 'abc-t' });
      T(sl.les, l0.cx + 5, l0.cy - l0.ry - 6, 'B', { 'font-size': 16, class: 'abc-t' });
    }
  }
  function badge(mod, sub) {
    L.badge.innerHTML = '';
    S('rect', { x: 584, y: 40, width: 84, height: 50, rx: 10, class: 'mod-b' }, L.badge);
    T(L.badge, 626, 74, mod, { 'font-size': mod.length > 3 ? 19 : 26, 'text-anchor': 'middle', class: 't-b mod-t' });
    (MODTXT[mod] || []).forEach(function (s, i) { T(L.badge, 682, 56 + i * 20, s, { 'font-size': 13.5 }); });
    if (sub) T(L.badge, 584, 128, sub, { 'font-size': 13, class: 't-mut' });
  }
  /* ---------- 眼征小图 ---------- */
  function makeEyes(parent, cx, cy) {
    var g = S('g', null, parent), e = {};
    T(g, cx - 180, cy - 46, '眼征', { 'font-size': 13, class: 't-mut' });
    [-1, 1].forEach(function (s) {
      var x = cx + s * 58, eg = S('g', null, g);
      S('ellipse', { cx: x, cy: cy, rx: 34, ry: 19, class: 'ey-w' }, eg);
      var cp = S('clipPath', { id: 'eyc' + s }, eg); S('ellipse', { cx: x, cy: cy, rx: 34, ry: 19 }, cp);
      var inner = S('g', { 'clip-path': 'url(#eyc' + s + ')' }, eg);
      var iris = S('circle', { cx: x, cy: cy, r: 13, class: 'ey-i' }, inner);
      var pup = S('circle', { cx: x, cy: cy, r: 5.5, class: 'ey-p' }, inner);
      var lid = S('rect', { x: x - 36, y: cy - 21, width: 72, height: 2, class: 'ey-l' }, inner);
      S('ellipse', { cx: x, cy: cy, rx: 34, ry: 19, class: 'ey-o' }, eg);
      e[s] = { x: x, iris: iris, pup: pup, lid: lid };
    });
    T(g, cx - 58, cy + 40, '右眼', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    T(g, cx + 58, cy + 40, '左眼', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    var lab = T(g, cx, cy + 66, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    var st = {};
    function draw(t) {
      [-1, 1].forEach(function (s) {
        var q = e[s], dx = (st.dx || 0) * 12 + (st.conv ? -s * 7 : 0), dy = (st.dy || 0) * 8;
        if (st.cn3 && s === 1) { dx = 13; dy = 7; }
        if (st.nyst) dx += ((t || 0) / 500 % 1 < .8 ? -4 + 6 * (((t || 0) / 500 % 1) / .8) : 2 - 6 * ((((t || 0) / 500 % 1) - .8) / .2));
        q.iris.setAttribute('cx', q.x + dx); q.iris.setAttribute('cy', 178 + dy);
        q.pup.setAttribute('cx', q.x + dx); q.pup.setAttribute('cy', 178 + dy);
        var pr = 5.5 * (st.pupil || 1); if (st.cn3 && s === 1) pr = 8.5;
        q.pup.setAttribute('r', pr.toFixed(2));
        q.lid.setAttribute('height', st.cn3 && s === 1 ? 26 : 2);
      });
    }
    return { set: function (o) { st = o || {}; draw(0); }, label: function (s) { lab.textContent = s || ''; }, tick: function (t) { if (st.nyst) draw(t); } };
  }

  /* ---------- 认序列 ---------- */
  function renderModality() {
    var sl = SLICES.draw(L.view, 'basal', { x: 286, y: 286, s: 0.95 });
    Sh.fade(L.eyesG, 0, 0);
    var ann = S('g', null, L.view);
    S('line', { x1: 286 + 120, y1: 286 - 206, x2: 470, y2: 60, class: 'lead' }, ann); var tSk = T(ann, 474, 56, '颅骨', { 'font-size': 15, class: 't-b halo' });
    S('line', { x1: 286 + 22, y1: 286 - 64, x2: 470, y2: 160, class: 'lead' }, ann); T(ann, 474, 156, '侧脑室', { 'font-size': 15, class: 't-b halo' });
    S('line', { x1: 286 + 140, y1: 286 + 60, x2: 474, y2: 420, class: 'lead' }, ann); T(ann, 478, 424, '白质', { 'font-size': 15, class: 't-b halo' });
    S('line', { x1: 286 - 168, y1: 286 + 40, x2: 60, y2: 480, class: 'lead' }, ann); T(ann, 42, 496, '皮质（灰质）', { 'font-size': 15, class: 't-b halo' });
    seq = { kind: 'mod', sl: sl, idx: -1, auto: true };
    MODS.forEach(function (m, i) { var b = Sh.addControl(m); b.addEventListener('click', function () { seq.auto = false; setMod(i); }); itemCtrls.push(b); });
    setMod(0);
    var rows = SignList.build(L.list, { x: 584, y: 300, w: 366, head: '三步认序列', show: true, signs: [
      { c: 'var(--acc)', text: '看颅骨：亮白 → CT；黑 → MRI' },
      { c: 'var(--stt)', text: '看脑脊液：亮白 → T2；黑 → CT、T1、FLAIR' },
      { c: 'var(--cn)', text: '看灰白质：T1 白质更亮；T2 灰质更亮' },
      { c: 'var(--mut)', text: '再判出血还是缺血：CT 出血白、梗死黑；DWI 急性梗死白' }
    ], size: 14, gap: 22 });
    return { html: modHtml(), cap: Sh.item('modality').cap };
  }
  function setMod(i) {
    seq.idx = i; var m = MODS[i];
    SLICES.paint(seq.sl, m); badge(m, '同一层面，换不同序列');
    itemCtrls.forEach(function (b, j) { b.classList.toggle('on', j === i); });
  }

  /* ---------- 梗死：CT vs DWI ---------- */
  function renderInfarct() {
    Sh.fade(L.eyesG, 0, 0);
    var a = SLICES.draw(L.view, 'basal', { x: 146, y: 300, s: 0.5 }), b = SLICES.draw(L.view, 'basal', { x: 424, y: 300, s: 0.5 });
    SLICES.paint(a, 'CT'); SLICES.paint(b, 'DWI');
    T(L.view, 146, 150, 'CT 平扫', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    T(L.view, 424, 150, 'MRI-DWI', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    var tl = S('g', null, L.view);
    S('line', { x1: 40, y1: 470, x2: 530, y2: 470, class: 'tl-axis' }, tl);
    [[0, '0'], [4.5, '4.5 h'], [24, '24 h'], [72, '72 h']].forEach(function (p) { var x = 40 + 490 * tx(p[0]); S('line', { x1: x, y1: 462, x2: x, y2: 478, class: 'tl-axis' }, tl); T(tl, x, 496, p[1], { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); });
    var knob = S('circle', { cy: 470, r: 7, class: 'tl-k' }, tl), tt = T(tl, 40, 446, '', { 'font-size': 15, class: 't-b' });
    badge('CT', '左：CT；右：DWI（发病后不同时间）');
    var rows = SignList.build(L.list, { x: 584, y: 300, w: 366, head: '要点', show: true, signs: [
      { c: 'var(--mut)', tag: 'CT', text: '24 h 内常无异常 → 急诊 CT 的目的是排除出血' },
      { c: 'var(--stt)', tag: 'CT', text: '24 h 后梗死区低密度，边界逐渐清楚' },
      { c: 'var(--acc)', tag: 'DWI', text: '症状出现数分钟内即显示高信号：发现超早期梗死最敏感' },
      { c: 'var(--sym)', tag: '溶栓', text: 'rt-PA ≤4.5 h：只需 CT 排除出血，不必等 MRI' }
    ], size: 14, gap: 22 });
    seq = { kind: 'inf', a: a, b: b, knob: knob, tt: tt };
    return { html: infHtml(), cap: Sh.item('infarct').cap };
  }
  function tx(h) { return Math.log(1 + h) / Math.log(73); }
  function infTick(t) {
    var h = Math.min(72, Math.pow(73, Math.min(1, (t % 16000) / 13000)) - 1);
    var x = 40 + 490 * tx(h);
    seq.knob.setAttribute('cx', x.toFixed(1)); seq.tt.setAttribute('x', Math.min(440, x).toFixed(1));
    seq.tt.textContent = '发病 ' + (h < 10 ? h.toFixed(1) : Math.round(h)) + ' 小时';
    var ct = h < 6 ? 0 : h < 24 ? (h - 6) / 18 * .6 : Math.min(1, .6 + (h - 24) / 24 * .4);
    var dwi = h < .3 ? 0 : Math.min(1, (h - .3) / 1.5);
    var G = SLICES.GRAY;
    drawLesions(seq.a, { les: [{ t: 'wedge', v: G.CT.infarct, o: ct }] }, 'CT');
    drawLesions(seq.b, { les: [{ t: 'wedge', v: G.DWI.infarct, o: dwi }] }, 'DWI');
  }

  /* ---------- 出血 MRI 演变 ---------- */
  function renderEvolution() {
    Sh.fade(L.eyesG, 0, 0);
    var a = SLICES.draw(L.view, 'basal', { x: 146, y: 300, s: 0.5 }), b = SLICES.draw(L.view, 'basal', { x: 424, y: 300, s: 0.5 });
    SLICES.paint(a, 'T1'); SLICES.paint(b, 'T2');
    T(L.view, 146, 150, 'T1WI（脑脊液黑）', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' });
    T(L.view, 424, 150, 'T2WI（脑脊液白）', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' });
    var stageT = T(L.view, 286, 470, '', { 'font-size': 18, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    var hbT = T(L.view, 286, 496, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-mut' });
    badge('T1', '左 T1，右 T2：同一个基底节血肿');
    // 分期表
    var tb = S('g', null, L.list);
    T(tb, 584, 270, '分期', { 'font-size': 13, class: 't-mut' }); T(tb, 760, 270, 'T1', { 'font-size': 13, class: 't-mut' }); T(tb, 820, 270, 'T2', { 'font-size': 13, class: 't-mut' }); T(tb, 880, 270, 'CT', { 'font-size': 13, class: 't-mut' });
    var rows = SLICES.BLOOD.map(function (bb, i) {
      var y = 300 + i * 40, g = S('g', { class: 'evo-r' }, tb);
      S('rect', { x: 578, y: y - 24, width: 376, height: 34, rx: 7, class: 'evo-bg' }, g);
      T(g, 586, y - 2, bb.name, { 'font-size': 13.5, class: 't-b' });
      [[bb.T1, 770], [bb.T2, 830], [bb.CT, 890]].forEach(function (p) { S('rect', { x: p[1] - 14, y: y - 17, width: 28, height: 20, rx: 4, fill: g2c(p[0]), stroke: 'var(--mut)' }, g); });
      return g;
    });
    T(tb, 584, 506, '方块 = 该期血肿在各序列中的亮度（白 = 高信号/高密度）', { 'font-size': 12, class: 't-mut' });
    seq = { kind: 'evo', a: a, b: b, rows: rows, stageT: stageT, hbT: hbT, idx: -1 };
    return { html: evoHtml(), cap: Sh.item('evolution').cap };
  }
  function evoTick(t) {
    var i = Math.floor((t % 17000) / 3400);
    if (i === seq.idx) return;
    seq.idx = i;
    var bb = SLICES.BLOOD[i], d = { les: [{ t: 'blood', cx: 88, cy: 0, rx: 34, ry: 30, edema: i < 3 ? 9 : 4 }] };
    drawLesions(seq.a, d, 'T1', bb.k); drawLesions(seq.b, d, 'T2', bb.k);
    seq.stageT.textContent = bb.name; seq.hbT.textContent = bb.hb;
    seq.rows.forEach(function (r, j) { r.classList.toggle('on', j === i); });
  }

  function tick(t) {
    eyes.tick(t);
    if (!seq) return;
    if (seq.kind === 'site') {
      var k = Math.floor((t - 1200) / 1500);
      while (seq.shown < Math.min(k, seq.d.signs.length - 1)) Sh.fade(seq.rows[++seq.shown], 1, 350);
      [].forEach.call(seq.sl.les.querySelectorAll('.les-ring'), function (e) { e.style.strokeDashoffset = (-t / 45).toFixed(1); });
    } else if (seq.kind === 'mod') { if (seq.auto) { var i = Math.floor(t / 3000) % MODS.length; if (i !== seq.idx) setMod(i); } }
    else if (seq.kind === 'inf') infTick(t);
    else if (seq.kind === 'evo') evoTick(t);
  }

  /* ---------- 面板 ---------- */
  function siteHtml(id) {
    var d = SITE[id], it = Sh.item(id);
    var h = '<h2>' + esc(it.name) + '</h2><p class="en">' + esc(it.cap) + '</p><ol class="signs">';
    d.signs.forEach(function (s, k) { h += '<li><span class="n" style="--c:' + s.c + '">' + (k + 1) + '</span><div><span class="tag">' + esc(s.tag) + '</span>' + esc(s.text) + '</div></li>'; });
    h += '</ol><p><b>眼征</b>：' + esc(d.eyes.text) + '</p>';
    h += '<div class="box tip"><b class="t">记忆</b>' + esc(d.tip) + '</div><div class="box warn"><b class="t">易错</b>' + esc(d.warn) + '</div>';
    return h;
  }
  function modHtml() {
    var h = '<h2>读片第一步：CT 还是 MRI</h2><p class="en">25.12 临床读片坑：把 MRI 当 CT 看，亮的就当出血、暗的就当梗死</p>';
    h += '<div class="tw"><table><tr><th></th><th>CT</th><th>T1WI</th><th>T2WI</th><th>DWI</th></tr>';
    h += '<tr><td>颅骨</td><td>亮白</td><td>黑</td><td>黑</td><td>黑</td></tr><tr><td>脑脊液</td><td>黑</td><td>黑</td><td>亮白</td><td>黑</td></tr>';
    h += '<tr><td>急性出血（1～3 天）</td><td>高密度（白）</td><td>低</td><td>低</td><td>—</td></tr><tr><td>亚急性出血</td><td>密度渐降</td><td><b>高信号</b></td><td>早低晚高</td><td>—</td></tr>';
    h += '<tr><td>急性梗死</td><td>多在 24 h 后才显示低密度</td><td>低</td><td>高</td><td><b>数分钟内即高</b></td></tr></table></div>';
    h += '<div class="box tip"><b class="t">三步</b>颅骨定 CT/MRI → 脑脊液定 T1/T2 → 再判病灶。</div>';
    return h;
  }
  function infHtml() {
    return '<h2>脑梗死：CT 与 DWI 随时间</h2><p class="en">急诊 CT 的首要目的是排除出血，决定能否溶栓</p><ul><li>CT：多数病例发病 24 h 后才逐渐显示低密度梗死灶，2～15 天最明显，2～3 周可出现“模糊效应”。</li><li>MRI-DWI：症状出现数分钟内就可显示缺血灶，是发现超早期梗死最敏感的方法。</li><li>溶栓：rt-PA ≤4.5 h、尿激酶 ≤6 h；溶栓前必须 CT 排除出血、查血糖。</li></ul><div class="box warn"><b class="t">25.12 坑</b>发病 24 h、CT 未见异常 → 仍然是脑梗死（CT 未显示而已），不能据此诊断为“无病变”，也不能误判为脑出血。</div><p><a href="stroke-care.html">→ 溶栓时间窗与卒中处理流程</a></p>';
  }
  function evoHtml() {
    var h = '<h2>脑出血 MRI 信号演变</h2><p class="en">血红蛋白依次变成：氧合 → 脱氧 → 细胞内高铁 → 细胞外高铁 → 含铁血黄素</p><div class="tw"><table><tr><th>分期</th><th>血红蛋白</th><th>T1</th><th>T2</th></tr>';
    [['超急性期 <24 h', '氧合血红蛋白', '低（长 T1）', '高（长 T2）'], ['急性期 1～3 天', '脱氧血红蛋白', '低（长 T1）', '低（短 T2）'], ['亚急性早期 3～7 天', '细胞内高铁血红蛋白', '高（短 T1）', '低（短 T2）'], ['亚急性晚期 7～14 天', '细胞外高铁血红蛋白', '高（短 T1）', '高（长 T2）'], ['慢性期 >14 天', '含铁血黄素', '低（长 T1）', '低（短 T2）']].forEach(function (r) { h += '<tr><td>' + r.map(esc).join('</td><td>') + '</td></tr>'; });
    h += '</table></div><div class="box tip"><b class="t">记</b>T1 高信号 = 高铁血红蛋白 = 亚急性期（3–14 天）。</div><div class="box warn"><b class="t">25.12 临床读片</b>MRI 图中脑池低信号（T1WI）+ 基底节高信号 → 亚急性期基底节区脑出血，不要按 CT 习惯误判。</div>';
    return h;
  }
  function tableHtml() {
    var h = '<div class="tw"><table><tr><th>部位</th><th>特征</th><th>眼征</th><th>手术阈值</th></tr>';
    [['壳核（最常见）', '对侧三偏、优势侧失语', '凝视病灶侧', '≥30 mL'], ['丘脑', '感觉重于运动，易破入脑室', '向内下凝视、瞳孔小', '≥15 mL'], ['脑桥', '深昏迷、四肢瘫、中枢性高热', '针尖样瞳孔', '>5 mL 很快昏迷'], ['小脑', '枕痛、眩晕呕吐、共济失调、无偏瘫', '眼震', '≥10 mL 或直径 ≥3 cm'], ['脑叶', '头痛、癫痫；AVM / CAA', '—', '视情况']].forEach(function (r) { h += '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; });
    h += '</table></div><p>脑出血急诊首选头颅 CT 平扫，禁止常规腰穿。</p>';
    return h;
  }
  Sh.mount({
    title: '脑出血与脑梗死读片',
    sub: '示意性头颅轴位片：先认 CT / MRI 序列，再看出血部位、眼征和手术阈值；梗死的 CT 与 DWI、出血的 MRI 信号随时间变化',
    items: ITEMS, defaultId: 'putamen', viewBox: '0 0 960 540',
    init: init, render: render, table: tableHtml, quiz: QUIZ
  });
})();
