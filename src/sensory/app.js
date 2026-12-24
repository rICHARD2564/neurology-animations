(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'pathways', name: '两条感觉通路：在哪里交叉', short: '两条通路', group: '通路', cap: '痛温觉：后角换元，上升 1–2 节后经白质前连合交叉；深感觉：同侧后索直上，到延髓才交叉', tourMs: 12000 },
    { id: 'types', name: '感觉障碍的分布类型', short: '分布类型', group: '定位', cap: '手套-袜套 → 末梢；带状 + 根痛 → 后根；感觉平面 → 脊髓；同侧脸对侧身 → 脑干；偏身 → 丘脑、内囊；复合感觉 → 皮质', tourMs: 15000 },
    { id: 'cord', name: '脊髓内 7 种感觉障碍', short: '脊髓内类型', group: '定位', cap: '后角型、前连合型、后索型、侧索型、半切型、横贯型、马尾圆锥型', tourMs: 12000 },
    { id: 'dissoc', name: '分离性 vs 交叉性感觉障碍', short: '分离性 vs 交叉性', group: '定位', cap: '分离性看“种类”（痛温没了、触觉还在）；交叉性看“左右”（同侧面部 + 对侧躯体）', tourMs: 12000 },
    { id: 'thalamic', name: '丘脑型：偏身感觉障碍与丘脑痛', short: '丘脑型', group: '定位', cap: '对侧偏身感觉障碍，深感觉和触觉重于痛温觉；自发性丘脑痛、感觉过度', tourMs: 11000 },
    { id: 'cortical', name: '皮质型：复合感觉障碍', short: '皮质型', group: '定位', cap: '中央后回：对侧单肢为主；实体觉、两点辨别觉、图形觉、定位觉障碍突出', tourMs: 12000 },
    { id: 'quality', name: '感觉障碍的性质', short: '性质', group: '症状', cap: '抑制性：缺失、减退；刺激性：过敏、过度、倒错、异常、疼痛（放射痛、牵涉痛）', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '痛觉、温度觉传导纤维的交叉部位是', o: ['延髓内侧丘系交叉', '脊髓白质前连合', '脑桥', '丘脑', '内囊'], a: 1, why: '后根入脊髓后在后角换元，上升 1–2 个节段后经白质前连合交叉到对侧脊髓丘脑束。', id: 'pathways' },
    { q: '位置觉、振动觉传导纤维在何处交叉', o: ['脊髓后角', '脊髓白质前连合', '延髓（内弓状纤维，丘系交叉）', '中脑', '丘脑'], a: 2, why: '深感觉在同侧后索上行，至延髓薄束核、楔束核换元后交叉，形成对侧内侧丘系。', id: 'pathways' },
    { q: '四肢远端对称性手套-袜套样感觉障碍，提示', o: ['脊髓横贯性损害', '多发性周围神经病', '脊神经后根病变', '丘脑病变', '皮质病变'], a: 1, why: '末梢型：深浅感觉均受累，远端重，见于糖尿病等多发性神经病。', id: 'types' },
    { q: '双上肢及上胸部对称性痛温觉消失、触觉保留，最可能是', o: ['脊髓半切', '脊髓空洞症', '亚急性联合变性', '多发性神经病', '马尾损害'], a: 1, why: '前连合型：双侧对称节段性分离性感觉障碍（披肩样），典型见于颈胸段脊髓空洞症。', id: 'cord' },
    { q: '右侧 T10 脊髓半切，感觉障碍为', o: ['右侧 T10 以下痛温觉障碍', '左侧 T10 以下深感觉障碍', '右侧深感觉障碍 + 左侧低 1–2 节以下痛温觉障碍', '双侧 T10 以下全部感觉丧失', '鞍区感觉障碍'], a: 2, why: '深感觉在同侧后索上行；痛温觉纤维上升 1–2 节后才交叉，故对侧平面略低。', id: 'cord' },
    { q: '同侧面部 + 对侧躯体痛温觉障碍，病变最可能位于', o: ['内囊', '丘脑', '延髓背外侧', '脊髓颈段', '中央后回'], a: 2, why: '三叉神经脊束核（同侧面部，未交叉）与已交叉的脊髓丘脑束（对侧躯体）同时受损：Wallenberg 综合征。', id: 'dissoc' },
    { q: '后索病变最突出的表现是', o: ['分离性感觉障碍', '感觉性共济失调，闭目难立征阳性', '剧烈根痛', '偏身感觉障碍', '鞍区麻木'], a: 1, why: '深感觉传入中断，睁眼可靠视觉代偿，闭眼即不稳；见于亚急性联合变性、脊髓痨。', id: 'cord' },
    { q: '对侧偏身感觉障碍，深感觉重于浅感觉，伴自发性剧痛，病变在', o: ['内囊', '丘脑', '中央后回', '脑桥', '脊髓'], a: 1, why: '丘脑型：深感觉和触觉障碍重于痛温觉，常伴丘脑痛和感觉过度。', id: 'thalamic' },
    { q: '闭目时不能辨认手中物体的形状，痛温觉基本正常，病变在', o: ['对侧丘脑', '对侧中央后回（顶叶）', '同侧脊髓后索', '同侧周围神经', '对侧内囊'], a: 1, why: '实体觉属复合感觉，由顶叶皮质综合分析；皮质型感觉障碍以复合感觉障碍突出。', id: 'cortical' },
    { q: '轻微的刺激即引起强烈的疼痛，称为', o: ['感觉减退', '感觉过敏', '感觉倒错', '感觉异常', '感觉分离'], a: 1, why: '感觉过敏：刺激阈下降。感觉过度则是阈值升高、潜伏期延长后爆发性剧痛。', id: 'quality' },
    { q: '关于感觉过度，错误的是', o: ['感觉阈值升高', '潜伏期延长', '感受强烈、难以定位', '刺激停止后仍持续一段时间', '潜伏期缩短、反应轻微'], a: 4, why: '感觉过度：阈值高、潜伏期长、爆发性、弥散、后作用持续；见于丘脑和周围神经病变。', id: 'quality' },
    { q: '心绞痛时左肩、左上臂内侧疼痛，属于', o: ['局部痛', '放射痛', '扩散痛', '牵涉痛', '幻肢痛'], a: 3, why: '内脏病变的疼痛投射到同一节段支配的体表区域，称牵涉痛（如胆囊 → 右肩）。', id: 'quality' },
    { q: '不对称的鞍区感觉障碍伴剧烈根痛，括约肌障碍出现较晚，病变在', o: ['脊髓圆锥', '马尾', '腰膨大', '胸髓', '后根神经节'], a: 1, why: '马尾为神经根：不对称、根痛剧烈、下肢软瘫；圆锥则对称、根痛不明显、括约肌障碍早。', id: 'cord' }
  ];
  var L = {}, seq = null;
  var R = { pathways: rPath, types: rTypes, cord: rCord, dissoc: rDissoc, thalamic: rThal, cortical: rCort, quality: rQual };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function drawOn(p) { var len = p.getTotalLength(); p.setAttribute('stroke-dasharray', len + ' ' + len); p.setAttribute('stroke-dashoffset', len); return len; }
  function nearLen(p, x, y) { var len = p.getTotalLength(), best = 0, bd = 1e9; for (var l = 0; l <= len; l += 2) { var q = p.getPointAtLength(l), d = (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y); if (d < bd) { bd = d; best = l; } } return best; }
  function num(g, x, y, n, c, r) { var G = S('g', null, g); S('circle', { cx: x, cy: y, r: r || 11, fill: c || 'var(--acc)' }, G); T(G, x, y + 4.5, String(n), { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-w t-b' }); return G; }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function zap(g, x, y, s) { return S('path', { d: 'M' + x + ',' + y + ' l' + 6 * s + ',' + 7 * s + ' l' + -5 * s + ',' + 2 * s + ' l' + 7 * s + ',' + 9 * s, class: 'zap' }, g); }
  function legend(g, x, y) {
    S('rect', { x: x, y: y, width: 14, height: 11, rx: 2, fill: 'url(#sHatch)', stroke: 'var(--stt)', 'stroke-width': .6 }, g); T(g, x + 20, y + 10, '痛温觉障碍', { 'font-size': 12 });
    S('rect', { x: x, y: y + 18, width: 14, height: 11, rx: 2, fill: 'url(#sDots)', stroke: 'var(--dcml)', 'stroke-width': .6 }, g); T(g, x + 20, y + 28, '深感觉障碍', { 'font-size': 12 });
  }
  function cord(g, x, y, s) { var c = CORD.draw(g, { x: x, y: y, s: s }); [].slice.call(c.g.children).forEach(function (e) { if (e.tagName === 'text') e.remove(); }); return c; }
  function cloneLes(c, key) { var e = c.el[key], k = e.cloneNode(); k.setAttribute('class', 'les'); k.removeAttribute('style'); e.parentNode.appendChild(k); return k; }

  /* ---------- 两条通路 ---------- */
  function sectCord(g, cx, cy, rx, ry, lab) {
    S('ellipse', { cx: cx, cy: cy, rx: rx, ry: ry, class: 'sect' }, g);
    S('path', { d: 'M' + (cx - 4) + ',' + cy + ' L' + (cx - 16) + ',' + (cy - 10) + ' L' + (cx - 10) + ',' + (cy - 12) + ' L' + cx + ',' + (cy - 3) + ' L' + (cx + 10) + ',' + (cy - 12) + ' L' + (cx + 16) + ',' + (cy - 10) + ' L' + (cx + 4) + ',' + cy + ' L' + (cx + 20) + ',' + (cy + 8) + ' L' + (cx + 12) + ',' + (cy + 12) + ' L' + cx + ',' + (cy + 4) + ' L' + (cx - 12) + ',' + (cy + 12) + ' L' + (cx - 20) + ',' + (cy + 8) + ' Z', class: 'gmf' }, g);
    if (lab) T(g, cx + rx + 14, cy + 5, lab, { 'font-size': 13, class: 't-mut' });
  }
  function rPath() {
    var g = L.root;
    title('感觉两条路：交叉的楼层不同');
    var B = S('g', { transform: 'translate(300,120) scale(.7) translate(-330,-145)' }, g);
    S('path', { d: 'M330,62 C268,54 202,68 188,126 C178,170 198,212 248,226 C278,234 300,228 314,238 L346,238 C360,228 382,234 412,226 C462,212 482,170 472,126 C458,68 392,54 330,62 Z', class: 'brain' }, B); window.Atlas.ribbon(B, B.lastChild.getAttribute('d'), { w: 8.5, step: 28, len: 24, seed: 7, skip: function (x, y) { return Math.abs(x - 330) < 16 || y > 222; } });
    S('path', { d: 'M330,64 L330,128', class: 'fis' }, B);
    S('ellipse', { cx: 312, cy: 192, rx: 15, ry: 22, class: 'nuc' }, B);
    S('ellipse', { cx: 348, cy: 192, rx: 15, ry: 22, class: 'nuc' }, B);
    S('path', { d: 'M318,128 C304,132 298,148 304,158 C312,154 318,146 322,136 Z', class: 'vent' }, B);
    S('path', { d: 'M342,128 C356,132 362,148 356,158 C348,154 342,146 338,136 Z', class: 'vent' }, B);
    T(g, 205, 74, '右', { 'font-size': 12, class: 't-mut' }); T(g, 388, 74, '左', { 'font-size': 12, class: 't-mut' });
    S('rect', { x: 284, y: 176, width: 32, height: 40, class: 'stem' }, g);
    S('rect', { x: 248, y: 228, width: 104, height: 196, fill: 'var(--tis)', opacity: .35 }, g);
    sectCord(g, 300, 228, 62, 20, '延髓');
    sectCord(g, 300, 326, 56, 18, '胸髓');
    sectCord(g, 300, 424, 56, 18, '腰髓');
    window.Atlas.sideFoot(S('g', { transform: 'translate(152,490) scale(-.72,.72)' }, S('g', { 'clip-path': 'url(#snFt)' }, g))).set(0); S('rect', { x: 60, y: 440, width: 130, height: 76 }, S('clipPath', { id: 'snFt' }, g));
    T(g, 122, 528, '右足', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    S('ellipse', { cx: 222, cy: 418, rx: 10, ry: 6, fill: 'var(--tis2)', stroke: 'var(--edge)' }, g);
    T(g, 214, 404, '后根神经节', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
    T(g, 322, 157, '丘脑', { 'font-size': 11, class: 'onfig' });
    T(g, 386, 96, '中央后回', { 'font-size': 11.5, class: 't-mut halo' });
    var dP = 'M150,490 C188,484 206,450 224,422 L286,415 C292,424 298,429 304,429 C318,430 330,431 338,430 L338,332 L346,230 C350,200 322,176 313,153 C334,136 360,100 379,84';
    var dD = 'M150,482 C184,476 202,442 220,414 L294,410 L294,312 L292,216 C296,224 301,231 304,236 C306,200 310,176 313,153 C330,132 356,96 375,78';
    var p0 = S('path', { d: dP, class: 'pp0' }, g), p1 = S('path', { d: dP, class: 'pp1' }, g);
    var d0 = S('path', { d: dD, class: 'pd0' }, g), d1 = S('path', { d: dD, class: 'pd1' }, g);
    var lp = drawOn(p1), ld = drawOn(d1);
    [[286, 415], [292, 216], [313, 153]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 5, class: 'syn' }, g); });
    T(g, 352, 456, '白质前连合交叉', { 'font-size': 12, fill: 'var(--stt)', class: 'halo' });
    T(g, 310, 262, '丘系交叉', { 'font-size': 12, fill: 'var(--dcml)', class: 'halo' });
    var dot = S('circle', { r: 6.5, fill: '#fff', 'stroke-width': 3 }, g);
    var RP = ['后根进入后角换元（Ⅱ级神经元）', '上升 1–2 节，经白质前连合交叉', '对侧脊髓丘脑束上行', '丘脑 VPL → 内囊后肢 → 中央后回'];
    var RD = ['后根进入同侧后索（薄束、楔束），直接上行', '延髓薄束核、楔束核换元（Ⅱ级）', '内弓状纤维交叉 → 对侧内侧丘系', '丘脑 VPL → 内囊后肢 → 中央后回'];
    T(g, 566, 72, '痛觉、温度觉：脊髓丘脑束', { 'font-size': 15, class: 't-b', fill: 'var(--stt)' });
    T(g, 566, 242, '深感觉、精细触觉：后索－内侧丘系', { 'font-size': 15, class: 't-b', fill: 'var(--dcml)' });
    var hlP = S('rect', { x: 560, y: 0, width: 380, height: 28, rx: 7, class: 'rowhl', opacity: 0 }, g), hlD = S('rect', { x: 560, y: 0, width: 380, height: 28, rx: 7, class: 'rowhl', opacity: 0 }, g);
    function rowsOf(list, y0, c) { return list.map(function (s, i) { var G = S('g', { opacity: .45 }, g), y = y0 + i * 32; num(G, 578, y - 5, i + 1, c, 10); T(G, 596, y, s, { 'font-size': 13.5 }); return G; }); }
    var rP = rowsOf(RP, 102, 'var(--stt)'), rD = rowsOf(RD, 272, 'var(--dcml)');
    var bx = S('g', null, g);
    S('rect', { x: 556, y: 404, width: 388, height: 118, rx: 10, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, bx);
    T(bx, 574, 422, '推论', { 'font-size': 13.5, class: 't-b', fill: 'var(--stt)' });
    var yy = 442;
    ['脊髓半切：同侧深感觉↓ + 对侧痛温觉↓（平面低 1–2 节）', '延髓外侧：躯体痛温觉纤维已交叉 → 对侧躯体痛温觉↓', '丘脑以上：两路已在同侧会合 → 对侧偏身全部感觉↓'].forEach(function (s) { yy = Sh.block(bx, 570, yy, '• ' + s, { size: 12.5, width: 368, lh: 17 }) + 8; });
    var sP = [[286, 415], [304, 429], [338, 380], [313, 153]].map(function (p) { return nearLen(p0, p[0], p[1]); });
    var sD = [[294, 370], [292, 216], [304, 236], [313, 153]].map(function (p) { return nearLen(d0, p[0], p[1]); });
    function act(rows, hl, y0, k) { rows.forEach(function (r, i) { r.setAttribute('opacity', i === k ? 1 : i < k ? .85 : .45); }); if (k >= 0) { hl.setAttribute('y', y0 + k * 32 - 21); hl.setAttribute('opacity', 1); } else hl.setAttribute('opacity', 0); }
    var lk = '';
    seq.tick = function (t) {
      var u = t % 11500, fP = Math.min(1, u / 4200), fD = Math.max(0, Math.min(1, (u - 4800) / 4200));
      var sp = lp * fP, sd = ld * fD;
      p1.setAttribute('stroke-dashoffset', (lp - sp).toFixed(1)); d1.setAttribute('stroke-dashoffset', (ld - sd).toFixed(1));
      var q, on = true;
      if (u < 4200) { q = p0.getPointAtLength(sp); dot.setAttribute('stroke', 'var(--stt)'); }
      else if (u > 4800 && u < 9000) { q = d0.getPointAtLength(sd); dot.setAttribute('stroke', 'var(--dcml)'); }
      else on = false;
      if (on) { dot.setAttribute('cx', q.x.toFixed(1)); dot.setAttribute('cy', q.y.toFixed(1)); }
      dot.setAttribute('opacity', on ? 1 : 0);
      var kp = -1, kd = -1;
      if (u < 4600) sP.forEach(function (l0, i) { if (sp >= l0 - 3) kp = i; });
      if (u > 4800 && u < 9400) sD.forEach(function (l0, i) { if (sd >= l0 - 3) kd = i; });
      var key = kp + ',' + kd;
      if (key !== lk) { lk = key; act(rP, hlP, 102, kp); act(rD, hlD, 272, kd); if (kp < 0) rP.forEach(function (r) { r.setAttribute('opacity', u > 4600 ? .85 : .45); }); if (kd < 0 && u > 9400) rD.forEach(function (r) { r.setAttribute('opacity', .85); }); }
    };
  }

  /* ---------- 分布类型 ---------- */
  function rTypes() {
    var g = L.root;
    title('感觉障碍的分布：越往上，范围越大');
    var N = S('g', null, g);
    window.Atlas.coronal(N, 104, 100, 76, 42, { lite: 1 });
    window.Atlas.cerebellum(N, 148, 157, 25, 15);
    S('path', { d: 'M106,136 L126,136 L124,196 L110,196 Z', class: 'stem' }, N);
    S('path', { d: 'M110,196 L124,196 C125,212 127,226 128,238 C129,252 128,264 125,274 L125,366 C127,378 128,390 127,400 C126,412 122,428 117,440 C112,428 108,412 107,400 C106,390 107,378 109,366 L109,274 C106,264 105,252 106,238 C107,226 109,212 110,196 Z', class: 'stem' }, N);
    S('path', { d: 'M113,432 L108,472 M117,440 L117,476 M121,432 L126,472', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.4 }, N);
    S('path', { d: 'M128,262 C150,270 168,290 186,336', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 2.4 }, N);
    S('ellipse', { cx: 138, cy: 265, rx: 6, ry: 4, fill: 'var(--tis2)', stroke: 'var(--edge)' }, N);
    [['皮质', 22, 60], ['丘脑', 40, 112], ['脑干', 96, 170], ['脊髓', 96, 330]].forEach(function (r) { T(N, r[1], r[2], r[0], { 'font-size': 12, 'text-anchor': r[1] < 50 ? 'start' : 'end', class: r[1] === 40 ? 'onfig' : 't-mut' }); });
    T(N, 150, 362, '后根', { 'font-size': 11.5, class: 't-mut' }); T(N, 160, 382, '→ 神经干 → 末梢', { 'font-size': 11.5, class: 't-mut' });
    var MK = [[190, 346], [166, 300], [140, 250], [117, 314], [117, 350], [117, 166], [112, 104], [112, 62]];
    var mks = MK.map(function (p, i) { var G = S('g', null, N); var c = S('circle', { cx: p[0], cy: p[1], r: 10, class: 'mk' }, G); var tt = T(G, p[0], p[1] + 4.3, String(i + 1), { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' }); return { c: c, t: tt }; });
    legend(g, 20, 494);
    var C = [
      ['末梢型', '多发性周围神经病', '四肢远端对称，手套-袜套样，深浅感觉均受累', function (b) { b.set('pt', ['handR', 'handL', 'footR', 'footL'], 1, 0); b.set('deep', ['handR', 'handL', 'footR', 'footL'], 1, 0); }],
      ['神经干型', '单一周围神经', '该神经皮肤支配区各种感觉减退（如腓总神经）', function (b) { b.set('pt', ['footR'], 1, 0); b.set('deep', ['footR'], 1, 0); }],
      ['后根型', '脊神经后根', '单侧节段性带状分布，伴剧烈放射性根痛', function (b) { b.band('pt', 'R', 182, 200); b.band('deep', 'R', 182, 200); b.mark('痛', 'trunkR', '#ffb400'); }],
      ['横贯型', '脊髓', '平面以下双侧深浅感觉全部丧失', function (b) { ['R', 'L'].forEach(function (s) { b.band('pt', s, 232, 280); b.band('deep', s, 232, 280); }); b.set('pt', ['legR', 'legL', 'saddleR', 'saddleL'], 1, 0); b.set('deep', ['legR', 'legL'], 1, 0); }],
      ['半切型', '脊髓（右半）', '同侧深感觉障碍 + 对侧痛温觉障碍', function (b) { b.band('deep', 'R', 232, 280); b.set('deep', ['legR'], 1, 0); b.band('pt', 'L', 250, 280); b.set('pt', ['legL'], 1, 0); }],
      ['交叉型', '延髓背外侧', '同侧面部 + 对侧躯体痛温觉障碍', function (b) { b.set('pt', ['faceUpL', 'faceLoL', 'armR', 'trunkR', 'legR'], 1, 0); }],
      ['偏身型', '丘脑、内囊', '对侧偏身（含面部）各种感觉障碍', function (b) { b.set('pt', ['faceUpR', 'faceLoR', 'armR', 'trunkR', 'legR'], 1, 0); b.set('deep', ['faceUpR', 'faceLoR', 'armR', 'trunkR', 'legR'], 1, 0); }],
      ['皮质型', '中央后回', '对侧单肢为主，复合感觉障碍突出', function (b) { b.set('deep', ['armR'], 1, 0); }]
    ];
    seq.cells = C.map(function (c, i) {
      var x = 214 + (i % 4) * 184, y = 50 + Math.floor(i / 4) * 244, G = S('g', { style: 'cursor:pointer' }, g);
      var rc = S('rect', { x: x, y: y, width: 176, height: 236, rx: 10, class: 'cell' }, G);
      num(G, x + 17, y + 20, i + 1, 'var(--mut)', 10);
      T(G, x + 96, y + 25, c[0], { 'font-size': 15.5, 'text-anchor': 'middle', class: 't-b' });
      T(G, x + 96, y + 44, c[1], { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--acc)' });
      var b = Body.create(G, { x: x + 88 - 120 * .32, y: y + 50, s: .32 });
      [].slice.call(b.g.querySelectorAll('text')).forEach(function (e) { if (/^[左右]$/.test(e.textContent)) e.remove(); });
      c[3](b);
      Sh.wrap(c[2], 13.5, 13.5).forEach(function (ln, k) { T(G, x + 88, y + 213 + k * 16, ln, { 'font-size': 12, 'text-anchor': 'middle' }); });
      G.addEventListener('click', function () { seq.pin = true; setCur(i); });
      return rc;
    });
    seq.cur = -1;
    function setCur(i) {
      if (i === seq.cur) return; seq.cur = i;
      seq.cells.forEach(function (rc, k) { rc.setAttribute('class', 'cell' + (k === i ? ' on' : '')); });
      mks.forEach(function (m, k) { m.c.setAttribute('class', 'mk' + (k === i ? ' on' : '')); m.t.setAttribute('class', 't-b' + (k === i ? ' t-w' : '')); });
    }
    seq.tick = function (t) { if (!seq.pin) setCur(Math.floor(t / 1700) % 8); };
  }

  /* ---------- 脊髓内 7 型 ---------- */
  function rCord() {
    var g = L.root;
    title('脊髓内：病灶落在横断面哪一块？');
    var C = [
      ['后角型', '例：脊髓空洞症早期（单侧）', '同侧节段性分离性感觉障碍：痛温觉↓，触觉、深感觉保留', function (c) { cloneLes(c, 'dh_R'); }, function (b) { b.band('pt', 'R', 182, 206); }],
      ['前连合型', '例：脊髓空洞症', '双侧对称节段性分离性感觉障碍（披肩样）', function (c) { c.lesion('syrinx'); c.el.awc.setAttribute('class', 'awc hl'); }, function (b) { b.set('pt', ['armR', 'armL'], 1, 0); b.band('pt', 'R', 128, 200); b.band('pt', 'L', 128, 200); }],
      ['后索型', '例：亚急性联合变性、脊髓痨', '平面以下深感觉、精细触觉↓ → 感觉性共济失调', function (c) { c.lesion('posterior'); }, function (b) { b.band('deep', 'R', 232, 280); b.band('deep', 'L', 232, 280); b.set('deep', ['legR', 'legL'], 1, 0); }],
      ['侧索型', '右侧脊髓丘脑束受损', '对侧平面以下痛温觉↓（低 1–2 节），触觉保留', function (c) { cloneLes(c, 'stt_R'); }, function (b) { b.band('pt', 'L', 250, 280); b.set('pt', ['legL'], 1, 0); }],
      ['半切型', 'Brown-Séquard 综合征', '同侧深感觉↓ + 上运动神经元瘫；对侧痛温觉↓', function (c) { c.lesion('hemisection', 'R'); }, function (b) { b.band('deep', 'R', 232, 280); b.set('deep', ['legR'], 1, 0); b.set('motor', ['legR'], .8, 0); b.band('pt', 'L', 250, 280); b.set('pt', ['legL'], 1, 0); }],
      ['横贯型', '例：急性脊髓炎', '平面以下深浅感觉全部丧失 + 截瘫 + 括约肌障碍', function (c) { c.lesion('transverse'); }, function (b) { ['R', 'L'].forEach(function (s) { b.band('pt', s, 232, 280); b.band('deep', s, 232, 280); }); b.set('pt', ['legR', 'legL'], 1, 0); b.set('deep', ['legR', 'legL'], 1, 0); b.set('motor', ['legR', 'legL'], .7, 0); }],
      ['马尾圆锥型', '圆锥：对称；马尾：不对称', '鞍区感觉障碍；马尾伴剧烈根痛，圆锥括约肌障碍早', null, function (b) { b.set('pt', ['saddleR', 'saddleL'], 1, 0); b.set('deep', ['saddleR', 'saddleL'], 1, 0); }]
    ];
    var cards = C.map(function (c, i) {
      var x = 20 + (i % 4) * 232, y = 50 + Math.floor(i / 4) * 244, G = S('g', { opacity: 0 }, g);
      S('rect', { x: x, y: y, width: 222, height: 236, rx: 12, class: 'pc' }, G);
      T(G, x + 14, y + 25, c[0], { 'font-size': 16, class: 't-b' });
      T(G, x + 14, y + 44, c[1], { 'font-size': 12, class: 't-mut' });
      if (c[3]) { var cs = cord(G, x + 64, y + 118, .29); c[3](cs); }
      else {
        var cx = x + 64, Cg = S('g', null, G);
        for (var k = 0; k < 9; k++) S('path', { d: 'M' + (cx - 8 + k * 2) + ',' + (y + 100) + ' C' + (cx - 14 + k * 3.5) + ',' + (y + 140) + ' ' + (cx - 20 + k * 5) + ',' + (y + 160) + ' ' + (cx - 22 + k * 5.5) + ',' + (y + 180), class: 'cauda' }, Cg);
        S('path', { d: 'M' + (cx - 12) + ',' + (y + 62) + ' L' + (cx + 12) + ',' + (y + 62) + ' L' + (cx + 12) + ',' + (y + 92) + ' C' + (cx + 10) + ',' + (y + 104) + ' ' + (cx + 4) + ',' + (y + 112) + ' ' + cx + ',' + (y + 118) + ' C' + (cx - 4) + ',' + (y + 112) + ' ' + (cx - 10) + ',' + (y + 104) + ' ' + (cx - 12) + ',' + (y + 92) + ' Z', class: 'sect' }, Cg);
        S('ellipse', { cx: cx, cy: y + 112, rx: 14, ry: 10, class: 'les' }, Cg);
        S('rect', { x: cx - 26, y: y + 134, width: 52, height: 30, rx: 8, class: 'les' }, Cg);
        T(G, cx + 20, y + 112, '圆锥', { 'font-size': 11.5, class: 't-mut' }); T(G, cx + 30, y + 152, '马尾', { 'font-size': 11.5, class: 't-mut' });
      }
      var b = Body.create(G, { x: x + 130, y: y + 54, s: .27 });
      c[4](b);
      Sh.wrap(c[2], 16.5, 16.5).forEach(function (ln, k) { T(G, x + 14, y + 200 + k * 17, ln, { 'font-size': 12.5 }); });
      return G;
    });
    var LG = S('g', null, g), lx = 20 + 3 * 232, ly = 294;
    S('rect', { x: lx, y: ly, width: 222, height: 236, rx: 12, class: 'pc' }, LG);
    T(LG, lx + 14, ly + 26, '图例', { 'font-size': 15, class: 't-b' });
    S('rect', { x: lx + 14, y: ly + 42, width: 14, height: 11, rx: 2, class: 'les' }, LG); T(LG, lx + 34, ly + 52, '病灶', { 'font-size': 12.5 });
    legend(LG, lx + 14, ly + 62);
    S('rect', { x: lx + 14, y: ly + 98, width: 14, height: 11, rx: 2, fill: 'var(--mot)', opacity: .6 }, LG); T(LG, lx + 34, ly + 108, '上运动神经元瘫', { 'font-size': 12 });
    var yy = ly + 136;
    ['横断面：后方在上，患者右侧在左', '痛温觉纤维上升 1–2 节才交叉，所以对侧平面略低'].forEach(function (s) { yy = Sh.block(LG, lx + 14, yy, s, { size: 12.5, width: 196, attrs: { class: 't-mut' } }) + 8; });
    seq.tick = function (t) { fadeIn(cards, t, 200, 900); };
  }

  /* ---------- 分离性 vs 交叉性 ---------- */
  function rDissoc() {
    var g = L.root;
    S('rect', { x: 20, y: 18, width: 452, height: 446, rx: 12, class: 'pc' }, g);
    S('rect', { x: 488, y: 18, width: 452, height: 446, rx: 12, class: 'pc' }, g);
    T(g, 36, 46, '分离性：脊髓空洞症', { 'font-size': 17, class: 't-b', fill: 'var(--stt)' });
    T(g, 36, 68, '同一部位：痛温觉没了，触觉、深感觉还在', { 'font-size': 13 });
    var c = cord(g, 160, 236, .6);
    c.el.dc_L.setAttribute('class', 'st keep'); c.el.dc_R.setAttribute('class', 'st keep');
    var fib = S('g', null, c.g);
    var F = [S('path', { d: 'M-52,-66 C-40,-20 -16,22 0,24 C30,30 80,44 110,54', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 4 }, fib), S('path', { d: 'M52,-66 C40,-20 16,22 0,24 C-30,30 -80,44 -110,54', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 4 }, fib)];
    var syr = S('ellipse', { cx: 0, cy: 8, rx: 6, ry: 5, class: 'les syr' }, c.g);
    var cut = S('path', { d: 'M-12,14 l24,20 m0,-20 l-24,20', class: 'xx', fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 4, opacity: 0 }, c.g);
    T(g, 160, 346, '空洞扩大 → 切断白质前连合的交叉纤维', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--stt)', class: 'halo' });
    T(g, 160, 118, '后索（深感觉）保留', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--ok)' });
    var b1 = Body.create(g, { x: 318, y: 92, s: .5 });
    b1.set('pt', ['armR', 'armL'], 0, 0);
    T(g, 378, 346, '“披肩样”', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--stt)' });
    var y = 376; ['白质前连合受累 → 双侧对称、节段性痛温觉缺失，触觉保留', '常见于颈胸段脊髓空洞症；也见于脊髓后角（单侧）、脊髓前动脉综合征'].forEach(function (s) { y = Sh.block(g, 36, y, '• ' + s, { size: 13, width: 420 }) + 6; });
    // 右：延髓
    T(g, 504, 46, '交叉性：延髓背外侧（Wallenberg）', { 'font-size': 17, class: 't-b', fill: 'var(--cn)' });
    T(g, 504, 68, '左右分家：同侧面部 + 对侧躯体', { 'font-size': 13 });
    var M = S('g', null, g);
    var MS = window.Atlas.solid(S('g', { class: 'flat' }, M), 'M520,236 C520,186 560,164 600,162 L612,182 L628,182 L640,162 C680,164 720,186 720,236 C720,288 680,316 624,316 L620,306 L616,316 C560,316 520,288 520,236 Z', 'var(--wm)', { ao: 22, aoo: .5, rim: 3, sw: 1.5 }); window.Atlas.line(MS.inner, 'M566,272 q5,-6 10,0 q5,6 10,0 M654,272 q5,-6 10,0 q5,6 10,0 M620,186 V304', window.Atlas.mx('var(--wm)', 52, '#170b08'), 1.4, .6);
    S('ellipse', { cx: 690, cy: 210, rx: 14, ry: 20, class: 'medv' }, M); S('ellipse', { cx: 550, cy: 210, rx: 14, ry: 20, class: 'medv' }, M);
    S('ellipse', { cx: 700, cy: 258, rx: 12, ry: 16, class: 'medst' }, M); S('ellipse', { cx: 540, cy: 258, rx: 12, ry: 16, class: 'medst' }, M);
    S('circle', { cx: 672, cy: 246, r: 6, class: 'medo' }, M); S('circle', { cx: 568, cy: 246, r: 6, class: 'medo' }, M);
    S('ellipse', { cx: 610, cy: 266, rx: 7, ry: 18, class: 'medml' }, M); S('ellipse', { cx: 630, cy: 266, rx: 7, ry: 18, class: 'medml' }, M);
    S('ellipse', { cx: 604, cy: 300, rx: 14, ry: 10, class: 'medpy' }, M); S('ellipse', { cx: 636, cy: 300, rx: 14, ry: 10, class: 'medpy' }, M);
    S('ellipse', { cx: 578, cy: 282, rx: 11, ry: 14, class: 'medo' }, M); S('ellipse', { cx: 662, cy: 282, rx: 11, ry: 14, class: 'medo' }, M);
    T(M, 620, 152, '后（第四脑室底）', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    T(M, 530, 150, '右', { 'font-size': 12, class: 't-mut' }); T(M, 704, 150, '左', { 'font-size': 12, class: 't-mut' });
    var wedge = S('path', { d: 'M664,176 C692,174 718,194 723,232 C725,262 714,290 700,298 L666,262 Z', class: 'lesw', opacity: 0 }, M);
    var lab2 = S('g', { opacity: 0 }, g);
    S('rect', { x: 504, y: 334, width: 12, height: 12, rx: 2, class: 'medv' }, lab2); T(lab2, 522, 345, '三叉神经脊束核（未交叉）→ 同侧面部痛温觉↓', { 'font-size': 13 });
    S('rect', { x: 504, y: 358, width: 12, height: 12, rx: 2, class: 'medst' }, lab2); T(lab2, 522, 369, '脊髓丘脑束（已交叉）→ 对侧躯体痛温觉↓', { 'font-size': 13 });
    Sh.block(lab2, 504, 400, '同时还有：疑核 → 吞咽困难、声嘶；前庭核 → 眩晕、眼震；绳状体 → 同侧共济失调；交感下行纤维 → 同侧 Horner 征', { size: 12.5, width: 420, attrs: { class: 't-mut' } });
    var b2 = Body.create(g, { x: 800, y: 92, s: .5 });
    T(g, 860, 84, '病灶在左', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var sum = S('g', null, g);
    S('rect', { x: 20, y: 476, width: 920, height: 54, rx: 10, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, sum);
    T(sum, 36, 498, '交叉性看“左右”：同侧脸 + 对侧身 → 脑干（延髓外侧、脑桥下部）', { 'font-size': 13.5 });
    T(sum, 36, 520, '分离性看“种类”：痛温觉缺失而触觉保留 → 脊髓后角、白质前连合、脊髓前动脉；Wallenberg 两者兼有', { 'font-size': 13.5 });
    var st = 0;
    seq.tick = function (t) {
      var f = Math.min(1, t / 4500);
      syr.setAttribute('rx', (6 + 26 * f).toFixed(1)); syr.setAttribute('ry', (5 + 21 * f).toFixed(1));
      F.forEach(function (p) { p.setAttribute('opacity', f > .55 ? .25 : 1); p.setAttribute('stroke-dasharray', f > .55 ? '4 5' : 'none'); });
      cut.setAttribute('opacity', f > .55 ? 1 : 0);
      if (f > .55 && st < 1) { st = 1; b1.set('pt', ['armR', 'armL'], 1, 500); b1.band('pt', 'R', 128, 200); b1.band('pt', 'L', 128, 200); }
      if (t > 4800 && st < 2) { st = 2; Sh.fade(wedge, 1, 500); }
      if (t > 5800 && st < 3) { st = 3; Sh.fade(lab2, 1, 500); b2.set('pt', ['faceUpL', 'faceLoL'], 1, 500); }
      if (t > 6800 && st < 4) { st = 4; b2.set('pt', ['armR', 'trunkR', 'legR'], 1, 500); }
    };
  }

  /* ---------- 丘脑型 ---------- */
  function rThal() {
    var g = L.root;
    title('丘脑：所有感觉的中转站，坏了就“偏身”');
    var B = S('g', { transform: 'translate(-158,24) scale(.95)' }, g);
    S('path', { d: 'M330,62 C268,54 202,68 188,126 C178,170 198,212 248,226 C278,234 300,228 314,238 L346,238 C360,228 382,234 412,226 C462,212 482,170 472,126 C458,68 392,54 330,62 Z', class: 'brain' }, B); window.Atlas.ribbon(B, B.lastChild.getAttribute('d'), { w: 8.5, step: 28, len: 24, seed: 7, skip: function (x, y) { return Math.abs(x - 330) < 16 || y > 222; } });
    S('path', { d: 'M330,64 L330,128', class: 'fis' }, B);
    S('path', { d: 'M318,128 C304,132 298,148 304,158 C312,154 318,146 322,136 Z', class: 'vent' }, B);
    S('path', { d: 'M342,128 C356,132 362,148 356,158 C348,154 342,146 338,136 Z', class: 'vent' }, B);
    S('ellipse', { cx: 312, cy: 192, rx: 15, ry: 22, class: 'nuc' }, B);
    S('ellipse', { cx: 348, cy: 192, rx: 15, ry: 22, class: 'nuc' }, B);
    var les = S('ellipse', { cx: 352, cy: 196, rx: 14, ry: 18, class: 'lesw', opacity: 0 }, B);
    T(B, 206, 84, '右', { 'font-size': 13, class: 't-mut' }); T(B, 446, 84, '左', { 'font-size': 13, class: 't-mut' });
    T(g, 190, 268, '左侧丘脑（腹后外侧核）病变', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    var LS = ['对侧偏身（含面部）感觉障碍', '深感觉、触觉重于痛温觉；远端重于近端', '自发性疼痛（丘脑痛），情绪、冷热可诱发', '感觉过度、感觉倒错', '可伴对侧轻偏瘫、不自主运动、同向偏盲'];
    var rows = LS.map(function (s, i) { var G = S('g', { opacity: 0 }, g); num(G, 36, 306 + i * 44 - 5, i + 1, 'var(--acc)', 10); Sh.block(G, 54, 306 + i * 44, s, { size: 13.5, width: 250 }); return G; });
    var b = Body.create(g, { x: 336, y: 56, s: .8 });
    var zaps = [[350, 220], [344, 320], [360, 400], [372, 100]].map(function (p) { return zap(g, p[0], p[1], 1.3); });
    zaps.forEach(function (z) { z.setAttribute('opacity', 0); });
    T(g, 432, 452, '深感觉（绿点）> 痛温觉（蓝线）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 440, 474, '丘脑痛', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: '#e0a000' }); window.Atlas.icon(g, 411, 469, 'bolt', 14);
    // 感觉过度曲线
    var gx = 580, gy = 254, GW = 340, GH = 158;
    S('rect', { x: 560, y: 52, width: 380, height: 300, rx: 12, class: 'pc' }, g);
    T(g, 576, 78, '感觉过度：同一针刺，丘脑病人怎么感受？', { 'font-size': 14, class: 't-b' });
    S('line', { x1: gx, y1: gy, x2: gx + GW, y2: gy, class: 'ax' }, g); S('line', { x1: gx, y1: gy, x2: gx, y2: gy - GH, class: 'ax' }, g);
    T(g, gx + GW, gy + 18, '时间 →', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    T(g, gx + 6, gy - GH + 4, '感受强度', { 'font-size': 12, class: 't-mut' });
    S('rect', { x: gx + 34, y: gy - 30, width: 16, height: 30, fill: 'var(--mut)', opacity: .5 }, g); T(g, gx + 42, gy + 18, '针刺', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    function fN(x) { return x < .1 ? 0 : x < .16 ? (x - .1) / .06 * .42 : x < .3 ? .42 - (x - .16) / .14 * .42 : 0; }
    function fH(x) { return x < .32 ? 0 : x < .4 ? (x - .32) / .08 * .95 : x < .7 ? .95 - (x - .4) * .5 : x < .95 ? .8 * (1 - (x - .7) / .25) : 0; }
    function pd(f) { var d = ''; for (var i = 0; i <= 160; i++) { var x = i / 160; d += (i ? 'L' : 'M') + (gx + GW * x).toFixed(1) + ',' + (gy - GH * f(x)).toFixed(1); } return d; }
    var cp = S('clipPath', { id: 'thc' }, g), cr = S('rect', { x: gx, y: 0, width: 0, height: 540 }, cp);
    S('path', { d: pd(fN), class: 'curve', stroke: 'var(--ok)', 'clip-path': 'url(#thc)' }, g);
    S('path', { d: pd(fH), class: 'curve', stroke: 'var(--lesion)', 'clip-path': 'url(#thc)' }, g);
    T(g, gx + GW * .17, gy - GH * .48, '正常', { 'font-size': 12.5, class: 't-b', fill: 'var(--ok)' });
    T(g, gx + GW * .42, gy - GH * 1.0 + 4, '丘脑病变', { 'font-size': 12.5, class: 't-b', fill: 'var(--lesion)' });
    var y2 = 298; ['阈值升高：轻刺激感觉不到', '潜伏期延长 → 突然爆发剧痛，难以定位', '刺激停止后仍持续（后作用）'].forEach(function (s) { T(g, 576, y2, '• ' + s, { 'font-size': 13 }); y2 += 20; });
    var box = S('g', null, g);
    S('rect', { x: 560, y: 366, width: 380, height: 120, rx: 12, fill: 'var(--warnbg)', stroke: 'var(--warn)', 'stroke-opacity': .5 }, box);
    T(box, 576, 390, '丘脑型 vs 内囊型', { 'font-size': 13.5, class: 't-b', fill: 'var(--warn)' });
    Sh.block(box, 576, 412, '两者都是对侧偏身感觉障碍。丘脑型深感觉重于浅感觉、有丘脑痛和感觉过度；内囊型常伴明显偏瘫和偏盲（三偏），一般无自发痛。', { size: 13, width: 350 });
    var st = 0;
    seq.tick = function (t) {
      if (t > 400 && st < 1) { st = 1; Sh.fade(les, 1, 500); }
      if (t > 1200 && st < 2) { st = 2; b.set('deep', ['faceUpR', 'faceLoR', 'armR', 'trunkR', 'legR'], 1, 600); b.set('pt', ['faceUpR', 'faceLoR', 'armR', 'trunkR', 'legR'], .45, 600); }
      fadeIn(rows, t, 1600, 700);
      zaps.forEach(function (z, i) { z.setAttribute('opacity', t > 3000 && ((t / 160 + i * 3) % 7) < 3.5 ? 1 : .15); });
      var f = Math.min(1, Math.max(0, (t - 800) / 5000)); cr.setAttribute('width', (GW * f).toFixed(1));
    };
  }

  /* ---------- 皮质型 ---------- */
  function hand(g, x, y, s) { var G = S('g', { transform: 'translate(' + x + ',' + (y + 8 * s) + ') scale(' + (-.63 * s) + ',' + .63 * s + ')' }, g); window.Atlas.hand(G); return G; }
  function rCort() {
    var g = L.root;
    title('皮质型：基本感觉还在，“综合分析”坏了');
    var P = [
      { t: '实体觉', s: '闭眼摸物，说出是什么' },
      { t: '两点辨别觉', s: '分辨皮肤上的两个点' },
      { t: '图形觉', s: '闭眼认出写在皮肤上的字' }
    ];
    var cards = P.map(function (p, i) {
      var x = 20 + i * 310, G = S('g', null, g);
      S('rect', { x: x, y: 50, width: 300, height: 286, rx: 12, class: 'pc' }, G);
      T(G, x + 16, 78, p.t, { 'font-size': 17, class: 't-b', fill: 'var(--dcml)' });
      T(G, x + 16, 100, p.s, { 'font-size': 13, class: 't-mut' });
      return { G: G, x: x };
    });
    // 1 实体觉
    var c0 = cards[0]; hand(c0.G, c0.x + 110, 230, 1);
    var key = S('g', null, c0.G);
    S('circle', { cx: 0, cy: 0, r: 13, fill: '#d8b24a', stroke: '#9b7b22', 'stroke-width': 2 }, key); S('circle', { cx: 0, cy: 0, r: 4, fill: 'var(--pan2)' }, key);
    S('path', { d: 'M12,0 L44,0 L44,8 M36,0 L36,7', fill: 'none', stroke: '#9b7b22', 'stroke-width': 5, 'stroke-linecap': 'round' }, key);
    var q0 = T(c0.G, c0.x + 226, 170, '?', { 'font-size': 40, class: 't-b', fill: 'var(--lesion)', 'text-anchor': 'middle' });
    var a0 = Sh.block(c0.G, c0.x + 16, 312, '患侧：知道摸到了东西，却说不出是钥匙', { size: 13, width: 270, attrs: { fill: 'var(--lesion)' } });
    // 2 两点
    var c1 = cards[1]; hand(c1.G, c1.x + 110, 240, 1);
    var cal = S('g', null, c1.G), legA = S('line', { stroke: 'var(--mut)', 'stroke-width': 3, 'stroke-linecap': 'round' }, cal), legB = S('line', { stroke: 'var(--mut)', 'stroke-width': 3, 'stroke-linecap': 'round' }, cal);
    var mmT = T(c1.G, c1.x + 210, 150, '', { 'font-size': 14, class: 't-b' });
    var ansN = T(c1.G, c1.x + 210, 176, '', { 'font-size': 13, fill: 'var(--ok)' }), ansL = T(c1.G, c1.x + 210, 198, '', { 'font-size': 13, fill: 'var(--lesion)' });
    Sh.block(c1.G, c1.x + 16, 312, '指尖正常约 2–4 mm 能分开；患侧要拉得很开才觉得是两点', { size: 13, width: 270 });
    // 3 图形觉
    var c2 = cards[2]; hand(c2.G, c2.x + 120, 228, 1.1);
    var three = S('path', { transform: 'translate(1,-54)', d: 'M' + (c2.x + 108) + ',232 C' + (c2.x + 120) + ',222 ' + (c2.x + 138) + ',226 ' + (c2.x + 134) + ',240 C' + (c2.x + 130) + ',250 ' + (c2.x + 120) + ',250 ' + (c2.x + 118) + ',250 C' + (c2.x + 136) + ',252 ' + (c2.x + 140) + ',266 ' + (c2.x + 128) + ',272 C' + (c2.x + 118) + ',278 ' + (c2.x + 108) + ',272 ' + (c2.x + 106) + ',268', fill: 'none', stroke: 'var(--acc)', 'stroke-width': 3, 'stroke-linecap': 'round' }, c2.G);
    var l3 = drawOn(three);
    var q2 = T(c2.G, c2.x + 244, 170, '', { 'font-size': 34, class: 't-b', 'text-anchor': 'middle' });
    Sh.block(c2.G, c2.x + 16, 312, '正常人能认出“3”；顶叶病变者说不出', { size: 13, width: 270 });
    // 下：脑侧面 + 要点
    var Bg = S('g', null, g);
    S('path', { d: 'M60,452 C44,404 66,362 120,350 C176,336 250,338 294,366 C324,386 330,426 304,456 C290,470 268,478 246,474 C230,494 190,500 162,488 C124,486 90,480 74,470 Z', class: 'brainS cortex' }, Bg); window.Atlas.brainLat(Bg, { clip: Bg.lastChild.getAttribute('d'), k: .6, op: .7, map: window.Atlas.latBox([50, 324, 338, 494]) });
    S('path', { d: 'M188,342 C184,368 176,396 168,428', class: 'sulc' }, Bg);
    S('path', { d: 'M190,342 C210,342 214,344 212,350 C206,378 198,404 188,432 C182,436 176,434 170,430 C178,400 186,372 190,342 Z', class: 'gyr' }, Bg);
    S('path', { d: 'M86,446 C130,436 180,430 226,436', class: 'sulc', opacity: .6 }, Bg);
    T(Bg, 222, 400, '中央后回', { 'font-size': 13, class: 't-b halo', fill: 'var(--dcml)' });
    T(Bg, 130, 380, '中央沟', { 'font-size': 12, class: 'onfig' });
    var pts = ['病灶：对侧中央后回及顶叶', '对侧单肢为主（也是倒人状排列）', '复合感觉（实体觉、图形觉、两点辨别觉、定位觉）障碍突出；痛温觉等浅感觉相对较轻', '刺激性病灶 → 感觉性 Jackson 发作（对侧局部麻刺感并扩散）'];
    var yy = 370, prow = pts.map(function (s, i) { var G = S('g', { opacity: 0 }, g); yy = Sh.block(G, 350, yy, '• ' + s, { size: 14, width: 580 }) + 8; return G; });
    seq.tick = function (t) {
      var u = t % 7700, k = Math.min(1, u / 1500);
      key.setAttribute('transform', 'translate(' + (c0.x + 130 - 20 * k).toFixed(1) + ',' + (150 + 50 * k).toFixed(1) + ') rotate(' + (-20 * k).toFixed(1) + ')');
      q0.setAttribute('opacity', u > 1800 ? 1 : 0);
      var d = Math.min(12, 1 + Math.floor(u / 400)), sep = d * 2.6, fx = c1.x + 105, fy = 134;
      legA.setAttribute('x1', fx - 30); legA.setAttribute('y1', 108); legA.setAttribute('x2', fx - sep / 2); legA.setAttribute('y2', fy);
      legB.setAttribute('x1', fx + 30); legB.setAttribute('y1', 108); legB.setAttribute('x2', fx + sep / 2); legB.setAttribute('y2', fy);
      mmT.textContent = '间距 ' + d + ' mm';
      ansN.textContent = '正常：' + (d >= 3 ? '两点' : '一点'); ansL.textContent = '患侧：' + (d >= 11 ? '两点' : '一点');
      var w = Math.min(1, u / 2400); three.setAttribute('stroke-dashoffset', (l3 * (1 - w)).toFixed(1));
      q2.textContent = u > 2420 ? '?' : ''; q2.setAttribute('fill', 'var(--lesion)');
      fadeIn(prow, t, 600, 900);
    };
  }

  /* ---------- 性质 ---------- */
  function feather(g, x, y) { var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g); S('path', { d: 'M-22,14 C-10,-4 8,-16 24,-18 C14,-6 2,6 -22,14 Z', fill: 'var(--pan)', stroke: 'var(--mut)', 'stroke-width': 1.5 }, G); S('path', { d: 'M-24,16 L18,-14', stroke: 'var(--mut)', 'stroke-width': 1.2 }, G); return G; }
  function pin(g, x, y) { var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g); S('line', { x1: -6, y1: -22, x2: 6, y2: 14, stroke: 'var(--mut)', 'stroke-width': 3, 'stroke-linecap': 'round' }, G); S('circle', { cx: -7, cy: -24, r: 5, fill: 'var(--acc)' }, G); return G; }
  function ice(g, x, y) { var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g); S('rect', { x: -16, y: -16, width: 32, height: 32, rx: 6, fill: '#bfe6ff', stroke: '#4aa3df', 'stroke-width': 2 }, G); S('path', { d: 'M-8,-8 L2,-8', stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round' }, G); return G; }
  function flame(g, x, y) { var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g); S('path', { d: 'M0,-22 C10,-8 16,0 12,10 C8,18 -8,18 -12,10 C-16,0 -6,-6 0,-22 Z', fill: '#ff8a3d', stroke: '#d4541a', 'stroke-width': 1.5 }, G); return G; }
  function rQual() {
    var g = L.root;
    title('感觉障碍的性质：同样的刺激，感受走样了');
    var C = [
      { t: '感觉缺失 / 减退', s: '抑制性：完全性或分离性', c: 'var(--stt)' },
      { t: '感觉过敏', s: '轻微刺激 → 强烈感受（阈值降低）', c: 'var(--lesion)' },
      { t: '感觉过度', s: '阈值高、潜伏期长、爆发、弥散、持续', c: 'var(--dor)' },
      { t: '感觉倒错', s: '冷当成热、触摸当成疼痛', c: 'var(--cn)' },
      { t: '感觉异常', s: '没有刺激也有麻木、蚁走、针刺、电击感', c: 'var(--sym)' },
      { t: '放射痛 vs 牵涉痛', s: '神经根痛沿分布放射；内脏痛投射到体表', c: 'var(--acc)' }
    ];
    var cards = C.map(function (c, i) {
      var x = 20 + (i % 3) * 310, y = 50 + Math.floor(i / 3) * 244, G = S('g', null, g);
      S('rect', { x: x, y: y, width: 300, height: 236, rx: 12, class: 'pc' }, G);
      T(G, x + 16, y + 28, c.t, { 'font-size': 16.5, class: 't-b', fill: c.c });
      Sh.block(G, x + 16, y + 50, c.s, { size: 12.5, width: 270, attrs: { class: 't-mut' } });
      return { G: G, x: x, y: y, c: c.c };
    });
    function bars(cd, label0, label1) {
      var x = cd.x, y = cd.y;
      T(cd.G, x + 100, y + 112, label0, { 'font-size': 12, class: 't-mut' });
      S('rect', { x: x + 100, y: y + 120, width: 150, height: 14, rx: 4, class: 'bar0' }, cd.G);
      T(cd.G, x + 100, y + 160, label1, { 'font-size': 12, class: 't-b', fill: cd.c });
      var b = S('rect', { x: x + 100, y: y + 168, width: 0, height: 16, rx: 4, fill: cd.c }, cd.G);
      S('path', { d: 'M' + (x + 68) + ',' + (y + 150) + ' L' + (x + 92) + ',' + (y + 150), class: 'arr', 'marker-end': 'url(#sA)' }, cd.G);
      return b;
    }
    var k0 = cards[0]; pin(k0.G, k0.x + 40, k0.y + 152); var b0 = bars(k0, '正常感受', '患者感受');
    T(k0.G, k0.x + 16, k0.y + 214, '分离性：痛温觉没了、触觉还在', { 'font-size': 12.5 });
    var k1 = cards[1]; feather(k1.G, k1.x + 40, k1.y + 152); var b1 = bars(k1, '正常：轻触', '患者：剧痛');
    var k2 = cards[2]; pin(k2.G, k2.x + 40, k2.y + 152); var b2 = bars(k2, '正常：立即、适度', '患者：先无感 → 爆发 → 持续');
    var k3 = cards[3]; var icG = ice(k3.G, k3.x + 40, k3.y + 152); var b3 = bars(k3, '正常：冷', '患者：烫'); var fl = flame(k3.G, k3.x + 270, k3.y + 176); fl.setAttribute('opacity', 0);
    var k4 = cards[4]; T(k4.G, k4.x + 40, k4.y + 158, '无刺激', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' }); var b4 = bars(k4, '正常：无感觉', '患者：麻、刺、蚁走感');
    var k5 = cards[5], bb = Body.create(k5.G, { x: k5.x + 18, y: k5.y + 62, s: .36 });
    S('path', { d: 'M' + (k5.x + 64) + ',' + (k5.y + 132) + ' C' + (k5.x + 62) + ',' + (k5.y + 124) + ' ' + (k5.x + 56) + ',' + (k5.y + 124) + ' ' + (k5.x + 56) + ',' + (k5.y + 130) + ' C' + (k5.x + 56) + ',' + (k5.y + 136) + ' ' + (k5.x + 64) + ',' + (k5.y + 142) + ' ' + (k5.x + 64) + ',' + (k5.y + 142) + ' C' + (k5.x + 64) + ',' + (k5.y + 142) + ' ' + (k5.x + 72) + ',' + (k5.y + 136) + ' ' + (k5.x + 72) + ',' + (k5.y + 130) + ' C' + (k5.x + 72) + ',' + (k5.y + 124) + ' ' + (k5.x + 66) + ',' + (k5.y + 124) + ' ' + (k5.x + 64) + ',' + (k5.y + 132) + ' Z', fill: 'var(--lesion)' }, k5.G);
    var ref = S('path', { d: 'M' + (k5.x + 74) + ',' + (k5.y + 112) + ' C' + (k5.x + 84) + ',' + (k5.y + 130) + ' ' + (k5.x + 86) + ',' + (k5.y + 150) + ' ' + (k5.x + 88) + ',' + (k5.y + 168), fill: 'none', stroke: '#ffb400', 'stroke-width': 4, 'stroke-linecap': 'round' }, k5.G);
    var rad = S('path', { d: 'M' + (k5.x + 50) + ',' + (k5.y + 162) + ' C' + (k5.x + 50) + ',' + (k5.y + 180) + ' ' + (k5.x + 50) + ',' + (k5.y + 200) + ' ' + (k5.x + 48) + ',' + (k5.y + 222), fill: 'none', stroke: 'var(--acc)', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '6 4' }, k5.G);
    var y5 = k5.y + 96;
    [['牵涉痛', '心绞痛 → 左肩、左臂内侧；胆囊 → 右肩', '#e0a000'], ['放射痛', '腰椎间盘突出 → 臀、腿后外侧放射', 'var(--acc)']].forEach(function (r) { T(k5.G, k5.x + 116, y5, r[0], { 'font-size': 13.5, class: 't-b', fill: r[2] }); y5 = Sh.block(k5.G, k5.x + 116, y5 + 20, r[1], { size: 12.5, width: 170 }) + 12; });
    seq.tick = function (t) {
      var u = t % 4000, f = Math.min(1, u / 600);
      b0.setAttribute('width', (40 * f).toFixed(1));
      b1.setAttribute('width', (150 * f).toFixed(1));
      var h = u < 900 ? 0 : u < 1300 ? 150 * (u - 900) / 400 : u < 3000 ? 150 - 20 * (u - 1300) / 1700 : 130 * (1 - (u - 3000) / 1000);
      b2.setAttribute('width', Math.max(0, h).toFixed(1));
      b3.setAttribute('width', (110 * f).toFixed(1)); fl.setAttribute('opacity', u > 500 ? 1 : 0);
      b4.setAttribute('width', ((u % 500) < 250 ? 60 + 30 * Math.sin(u / 70) : 30).toFixed(1));
      ref.setAttribute('opacity', (u % 1400) < 900 ? 1 : .2); rad.setAttribute('stroke-dashoffset', (-u / 30).toFixed(1));
    };
  }

  var TABLE = '<h2>感觉障碍定位一览</h2><div class="tw"><table><tr><th>类型</th><th>分布特点</th><th>病灶 / 举例</th></tr>' +
    '<tr><td>末梢型</td><td>四肢远端对称，手套-袜套样</td><td>多发性周围神经病</td></tr>' +
    '<tr><td>神经干型</td><td>某一神经皮肤支配区，各种感觉减退</td><td>桡神经、尺神经、腓总神经损伤</td></tr>' +
    '<tr><td>后根型</td><td>单侧节段性带状，伴放射性根痛</td><td>椎间盘突出、髓外肿瘤</td></tr>' +
    '<tr><td>髓内型</td><td>后角、前连合、后索、侧索、半切、横贯、马尾圆锥</td><td>空洞症、亚急性联合变性、脊髓炎</td></tr>' +
    '<tr><td>脑干型</td><td>交叉性：同侧面部 + 对侧躯体</td><td>延髓背外侧综合征</td></tr>' +
    '<tr><td>丘脑型</td><td>对侧偏身，深感觉重于浅感觉，丘脑痛</td><td>丘脑出血、梗死</td></tr>' +
    '<tr><td>内囊型</td><td>对侧偏身，常伴偏瘫、偏盲</td><td>内囊出血、梗死</td></tr>' +
    '<tr><td>皮质型</td><td>对侧单肢为主，复合感觉障碍突出</td><td>顶叶病变</td></tr></table></div>';
  var HTML = {
    pathways: '<h2>两条感觉传导通路</h2><div class="tw"><table><tr><th></th><th>脊髓丘脑束</th><th>后索－内侧丘系</th></tr>' +
      '<tr><td>传导</td><td>痛觉、温度觉（侧束）；粗触觉（前束）</td><td>位置觉、运动觉、振动觉、精细触觉</td></tr>' +
      '<tr><td>Ⅰ级</td><td>脊神经节</td><td>脊神经节</td></tr>' +
      '<tr><td>Ⅱ级</td><td><b>脊髓后角</b></td><td><b>延髓薄束核、楔束核</b></td></tr>' +
      '<tr><td>交叉</td><td>上升 1–2 节后经<b>白质前连合</b></td><td>延髓<b>内弓状纤维（丘系交叉）</b></td></tr>' +
      '<tr><td>Ⅲ级</td><td>丘脑腹后外侧核</td><td>丘脑腹后外侧核</td></tr>' +
      '<tr><td>终点</td><td>经内囊后肢 → 中央后回</td><td>经内囊后肢 → 中央后回</td></tr></table></div>' +
      '<ul><li>后索内：薄束在内侧（下肢），楔束在外侧（上肢，T4 以上才有）</li><li>脊髓丘脑束内：来自骶、腰的纤维在外侧，颈、胸在内侧 → 髓外压迫先出现下肢（远端）感觉障碍，髓内病变自上而下发展</li></ul>' +
      '<div class="box warn"><b class="t">易错</b>痛温觉在脊髓就交叉，深感觉到延髓才交叉；所以脊髓半切出现“同侧深感觉 + 对侧痛温觉”障碍，且对侧痛温觉平面比病灶低 1–2 节。</div>',
    types: TABLE + '<div class="box tip"><b class="t">看图定位</b>手套袜套 → 末梢；带状根痛 → 后根；有感觉平面 → 脊髓；同侧脸对侧身 → 脑干；偏身 → 丘脑或内囊；单肢 + 复合觉 → 皮质。</div>',
    cord: '<h2>脊髓内感觉障碍</h2><div class="tw"><table><tr><th>类型</th><th>表现</th><th>举例</th></tr>' +
      '<tr><td>后角型</td><td>同侧节段性分离性（痛温↓，触觉、深感觉保留）</td><td>空洞症早期</td></tr>' +
      '<tr><td>前连合型</td><td>双侧对称节段性分离性（披肩样）</td><td>脊髓空洞症</td></tr>' +
      '<tr><td>后索型</td><td>平面以下深感觉、精细触觉↓，感觉性共济失调</td><td>亚急性联合变性、脊髓痨</td></tr>' +
      '<tr><td>侧索型</td><td>对侧平面以下痛温觉↓</td><td>—</td></tr>' +
      '<tr><td>半切型</td><td>同侧深感觉↓ + 上运动神经元瘫；对侧痛温觉↓</td><td>Brown-Séquard</td></tr>' +
      '<tr><td>横贯型</td><td>平面以下全部感觉丧失 + 截瘫 + 括约肌障碍</td><td>急性脊髓炎</td></tr>' +
      '<tr><td>马尾圆锥型</td><td>鞍区感觉障碍；马尾不对称、根痛剧烈</td><td>圆锥、马尾病变</td></tr></table></div>' +
      '<p>更多脊髓综合征的动画（横贯、半切、前动脉、联合变性、空洞症）见 <a href="spinal.html#transverse">脊髓页</a>。</p>',
    dissoc: '<h2>两个必分的概念</h2><ul><li><b>分离性感觉障碍</b>：同一部位<b>痛温觉缺失而触觉（深感觉）保留</b>。见于脊髓后角（同侧节段）、白质前连合（双侧对称，脊髓空洞症）、脊髓前动脉综合征（后索保留）、延髓外侧</li>' +
      '<li><b>交叉性感觉障碍</b>：<b>同侧面部 + 对侧躯体</b>痛温觉障碍。见于延髓背外侧（三叉神经脊束核 + 脊髓丘脑束）、脑桥下部</li></ul>' +
      '<div class="box tip"><b class="t">记忆</b>分离性看“种类”，交叉性看“左右”。Wallenberg 综合征两者兼有。</div>' +
      '<p>延髓背外侧综合征的完整体征见 <a href="brainstem.html#wallenberg">脑干页</a>。</p>',
    thalamic: '<h2>丘脑型感觉障碍</h2><ul><li>对侧偏身（包括面部）感觉减退或缺失</li><li><b>深感觉和触觉障碍重于痛温觉</b>，远端重于近端</li><li><b>丘脑痛</b>：对侧偏身自发性剧痛，情绪、冷热等可诱发</li><li><b>感觉过度</b>、感觉倒错</li><li>可伴对侧轻偏瘫、不自主运动（手足徐动、舞蹈样）、同向偏盲</li></ul>' +
      '<div class="box warn"><b class="t">易错</b>丘脑型与内囊型都是对侧偏身。前者深感觉重、有丘脑痛；后者常伴偏瘫、偏盲（三偏），无自发痛。</div>',
    cortical: '<h2>皮质型感觉障碍</h2><ul><li>病灶：对侧中央后回及顶叶</li><li>中央后回也是倒人状排列，病灶常较局限 → <b>对侧单肢</b>为主</li><li><b>复合感觉障碍突出</b>：实体觉、图形觉、两点辨别觉、定位觉；痛温觉等浅感觉相对较轻</li><li>刺激性病灶 → 感觉性 Jackson 发作</li></ul>' +
      '<div class="box tip"><b class="t">记忆</b>“知道碰到了，说不出是什么” → 想到顶叶。复合感觉要在浅感觉、深感觉基本正常时检查才有意义。</div>',
    quality: '<h2>感觉障碍的性质</h2><div class="tw"><table><tr><th></th><th>类型</th><th>特点</th></tr>' +
      '<tr><td rowspan="2">抑制性</td><td>感觉缺失</td><td>完全性（各种感觉都没了）或分离性</td></tr><tr><td>感觉减退</td><td>感受程度减低</td></tr>' +
      '<tr><td rowspan="5">刺激性</td><td>感觉过敏</td><td>轻微刺激引起强烈感觉</td></tr><tr><td>感觉过度</td><td>阈值高、潜伏期长，爆发性、弥散、持续</td></tr>' +
      '<tr><td>感觉倒错</td><td>冷觉当热觉、触觉当痛觉</td></tr><tr><td>感觉异常</td><td>无刺激时出现麻木、蚁走感、针刺感</td></tr>' +
      '<tr><td>疼痛</td><td>局部痛、放射痛、扩散痛、牵涉痛</td></tr></table></div>' +
      '<ul><li><b>放射痛</b>：神经干、神经根受刺激，疼痛沿其分布放射（坐骨神经痛）</li><li><b>牵涉痛</b>：内脏病变疼痛投射到同一节段支配的体表（心绞痛 → 左肩臂内侧；胆囊 → 右肩）</li></ul>'
  };
  Sh.mount({
    title: '感觉系统与感觉障碍定位',
    sub: '两条感觉通路的交叉部位；末梢、神经干、后根、脊髓、脑干、丘脑、内囊、皮质八种分布；分离性与交叉性；丘脑痛与复合感觉；感觉障碍的性质',
    items: ITEMS, defaultId: 'pathways', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'sA', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:var(--acc)' }, mk);
      var hp = S('pattern', { id: 'sHatch', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d);
      S('rect', { x: 0, y: 0, width: 2.6, height: 7, style: 'fill:var(--stt)' }, hp);
      var dp = S('pattern', { id: 'sDots', width: 7, height: 7, patternUnits: 'userSpaceOnUse' }, d);
      S('circle', { cx: 3.5, cy: 3.5, r: 1.7, style: 'fill:var(--dcml)' }, dp);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '感觉障碍定位'
  });
})();
