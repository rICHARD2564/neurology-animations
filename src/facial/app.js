(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'facial', name: '中枢性 vs 周围性面瘫', short: '中枢 vs 周围', group: '面神经', cap: '看额纹和闭眼：中枢性只瘫对侧下半面，周围性同侧全面瘫', tourMs: 18000 },
    { id: 'segments', name: '面神经分段定位（Ramsay-Hunt）', short: '面神经分段', group: '面神经', cap: '茎单纯、鼓味觉、镫听敏、膝流泪 + 耳疱疹', tourMs: 16000 },
    { id: 'bell', name: '特发性面神经麻痹（Bell 麻痹）', short: 'Bell 麻痹', group: '面神经', cap: 'Bell 征：用力闭眼时眼球上转露出巩膜；急性期尽早口服泼尼松', tourMs: 12000 },
    { id: 'tongue', name: '舌下神经：核上瘫 vs 核下瘫', short: '舌下神经', group: '后组脑神经', cap: '舌歪向瘫侧：核上瘫偏对侧无萎缩，核下瘫偏同侧有萎缩', tourMs: 12000 },
    { id: 'bulbar', name: '真性 vs 假性延髓麻痹', short: '真/假球麻痹', group: '后组脑神经', cap: '真咽没、假哭笑：咽反射是核心判别点', tourMs: 14000 },
    { id: 'trigeminal', name: '三叉神经分布与三叉神经痛', short: '三叉神经痛', group: '三叉神经', cap: '第 2、3 支最常见；扳机点；卡马西平首选', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '患者吞咽困难、饮水呛咳，但咽反射存在，伴强哭强笑、双侧锥体束征。诊断', o: ['真性延髓麻痹', '假性延髓麻痹', '中枢性面瘫', '舌下神经核下瘫', '重症肌无力'], a: 1, why: '真咽没、假哭笑：咽反射存在 + 强哭强笑 + 双侧锥体束征 → 双侧皮质脑干束（上运动神经元）→ 假性。', id: 'bulbar', src: '错题本 0003' },
    { q: '吞咽困难、声嘶，咽反射消失，舌肌萎缩伴肌束颤动。诊断', o: ['真性延髓麻痹', '假性延髓麻痹', '小脑病变', '帕金森病', '偏头痛'], a: 0, why: '咽反射消失 + 舌肌萎缩纤颤 → 延髓疑核、舌下神经核或其纤维（下运动神经元）受损 → 真性。', id: 'bulbar', src: '错题本 0003 变式' },
    { q: '右侧额纹消失、右眼闭合不全、右侧鼻唇沟变浅，口角偏向左侧。病变在', o: ['左侧皮质脑干束', '右侧面神经（周围性）', '左侧面神经', '右侧内囊', '左侧中央前回'], a: 1, why: '额纹消失、不能闭眼 = 上下面部全瘫 = 周围性面瘫，在同侧（右）。口角歪向健侧（左）。', id: 'facial' },
    { q: '中枢性面瘫的特点是', o: ['同侧全面部瘫痪', '病灶对侧眼裂以下面肌瘫痪，额纹存在、能闭眼', '额纹消失', 'Bell 征阳性', '伴听觉过敏'], a: 1, why: '面神经核上部受双侧皮质支配，下部只受对侧支配：一侧皮质脑干束受损只瘫对侧下半面。', id: 'facial' },
    { q: '周围性面瘫伴听觉过敏、舌前 2/3 味觉减退、泪液减少和外耳道疱疹，病变位于', o: ['茎乳孔外', '鼓索以上', '镫骨肌神经以上', '膝状神经节', '面神经核上'], a: 3, why: '膝状神经节受累（VZV）= Ramsay-Hunt 综合征：面瘫 + 味觉↓ + 听觉过敏 + 泪液↓ + 耳廓/外耳道疱疹（25.12 仁济）。', id: 'segments', src: '25.12 仁济' },
    { q: '一侧舌下神经核下性损害，伸舌时', o: ['偏向健侧，无萎缩', '偏向患侧，伴舌肌萎缩和纤颤', '居中', '不能伸舌', '偏向健侧，伴萎缩'], a: 1, why: '舌歪向瘫侧：核下性 → 伸舌偏向病灶侧（患侧），伴萎缩纤颤；核上性 → 偏向病灶对侧，无萎缩。', id: 'tongue' },
    { q: '“舌咽神经（Ⅸ）中枢性瘫对舌肌运动的影响”', o: ['右侧萎缩震颤', '左侧萎缩震颤', '伸舌向右', '伸舌向左', '不受影响'], a: 4, why: '舌肌运动由舌下神经（Ⅻ）支配，舌咽神经管咽部感觉、舌后 1/3 味觉——题干偷换神经（25.12 临床 A1）。', id: 'tongue', src: '25.12 临床坑题' },
    { q: '原发性三叉神经痛的特点不包括', o: ['电击样、刀割样短暂剧痛', '有扳机点', '第 2、3 支多见', '面部感觉减退、角膜反射消失', '卡马西平首选'], a: 3, why: '原发性神经系统查体无阳性体征；出现感觉减退或角膜反射消失提示继发性（颅底肿瘤、多发性硬化、脑血管畸形等）。', id: 'trigeminal', src: '24.01 名解' },
    { q: '特发性面神经麻痹急性期首选', o: ['急性期尽早口服糖皮质激素', '立即手术减压', '卡马西平', '溴吡斯的明', '针灸为主'], a: 0, why: '无禁忌证的 16 岁以上患者急性期尽早用激素：泼尼松 30～60 mg/d 顿服，连用 5 天，之后 5 天内逐渐停用；亨特综合征可联合阿昔洛韦或伐昔洛韦；注意护眼（p336）。', id: 'bell' }
  ];
  var L = {}, seq = null, faces = [];
  function bigFace(parent, cx, cy, s, noSide) {
    var b = Body.create(parent, { x: cx - 120 * s, y: cy - 62 * s, s: s });
    var cp = S('clipPath', { id: 'fc' + Math.round(cx) }, parent); S('rect', { x: cx - 64 * s, y: cy - 58 * s, width: 128 * s, height: 136 * s }, cp);
    b.g.setAttribute('clip-path', 'url(#fc' + Math.round(cx) + ')');
    b.g.removeAttribute('clip-path');
    [].slice.call(b.g.querySelectorAll('text')).forEach(function (t) { t.remove(); });   // 只露头颈，脚边的左右标注去掉
    var wrap = S('g', { 'clip-path': 'url(#fc' + Math.round(cx) + ')' }, parent); wrap.appendChild(b.g);
    if (!noSide) [['患者右', -1], ['患者左', 1]].forEach(function (q) { T(parent, cx + q[1] * 60 * s, cy + 36 * s, q[0], { 'font-size': 12.5, 'text-anchor': q[1] < 0 ? 'end' : 'start', class: 't-mut' }); });
    return b;
  }
  function render(id) {
    L.root.innerHTML = ''; faces = []; seq = { id: id };
    var r = ({ facial: rFacial, segments: rSeg, bell: rBell, tongue: rTongue, bulbar: rBulbar, trigeminal: rTri })[id]();
    return { html: HTML[id], cap: Sh.item(id).cap };
  }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function cmd(t, period) {
    var ph = t % period, c = 0, a = 0;
    var steps = [[1500, 3500, 'browUp', '抬眉'], [4500, 6700, 'closeTry', '用力闭眼'], [7600, 9600, 'smile', '示齿']];
    for (var i = 0; i < steps.length; i++) { var s = steps[i]; if (ph >= s[0] && ph < s[1]) { a = Math.min(1, (ph - s[0]) / 400, (s[1] - ph) / 300); return { k: s[2], name: s[3], a: Math.max(0, a) }; } }
    return { k: null, name: '放松', a: 0 };
  }
  function pose(b, c) { b.pose({ browUp: c.k === 'browUp' ? c.a : 0, closeTry: c.k === 'closeTry' ? c.a : 0, smile: c.k === 'smile' ? c.a : 0 }); }

  /* ---------- 中枢 vs 周围 ---------- */
  function rFacial() {
    var g = L.root;
    var f1 = bigFace(g, 240, 166, 2), f2 = bigFace(g, 720, 166, 2);
    f1.face('R', 'cent', true); f2.face('R', 'peri', true);
    T(g, 240, 40, '中枢性面瘫（左侧皮质脑干束受损）', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    T(g, 720, 40, '周围性面瘫（右侧面神经受损）', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    seq.cmdT = T(g, 480, 168, '', { 'font-size': 20, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    T(g, 480, 196, '（患者右侧在画面左边）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    seq.notes = [
      T(g, 240, 346, '额纹对称 · 能闭眼 · 只有右侧鼻唇沟浅、口角下垂', { 'font-size': 14, 'text-anchor': 'middle' }),
      T(g, 720, 346, '右侧额纹消失 · 闭眼不能（Bell 征）· 口角歪向健侧', { 'font-size': 14, 'text-anchor': 'middle' })
    ];
    innerv(g, 240, 372, 'cent'); innerv(g, 720, 372, 'peri');
    seq.tick = function (t) { var c = cmd(t, 10000); pose(f1, c); pose(f2, c); seq.cmdT.textContent = '“' + c.name + '”'; };
  }
  // 支配示意：双侧皮质 → 面神经核上部（双侧）/ 下部（仅对侧）
  function innerv(g, cx, y, kind) {
    var G = S('g', { transform: 'translate(' + (cx - 200) + ',' + y + ')' }, g);
    S('rect', { x: 0, y: 0, width: 400, height: 150, rx: 12, class: 'pc' }, G);
    S('rect', { x: 20, y: 14, width: 110, height: 30, rx: 8, class: 'ctx' }, G); T(G, 75, 34, '右侧皮质', { 'font-size': 13, 'text-anchor': 'middle' });
    S('rect', { x: 270, y: 14, width: 110, height: 30, rx: 8, class: 'ctx' }, G); T(G, 325, 34, '左侧皮质', { 'font-size': 13, 'text-anchor': 'middle' });
    S('rect', { x: 30, y: 92, width: 90, height: 24, rx: 6, class: 'nuc' }, G); T(G, 75, 109, '核上部', { 'font-size': 12.5, 'text-anchor': 'middle' });
    S('rect', { x: 30, y: 118, width: 90, height: 24, rx: 6, class: 'nuc' }, G); T(G, 75, 135, '核下部', { 'font-size': 12.5, 'text-anchor': 'middle' });
    T(G, 68, 84, '右面神经核', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
    S('path', { d: 'M75,44 L75,92', class: 'cb' }, G);
    S('path', { d: 'M325,44 C300,80 160,86 120,104', class: 'cb' + (kind === 'cent' ? ' cut' : '') }, G);
    S('path', { d: 'M325,44 C310,100 170,120 120,130', class: 'cb' + (kind === 'cent' ? ' cut' : '') }, G);
    S('path', { d: 'M30,104 L-6,100', class: 'nv' + (kind === 'peri' ? ' cut' : '') }, G);
    S('path', { d: 'M30,130 L-6,134', class: 'nv' + (kind === 'peri' ? ' cut' : '') }, G);
    T(G, 168, 72, '双侧支配上部', { 'font-size': 12, class: 't-mut' });
    T(G, 146, 146, '仅对侧支配下部', { 'font-size': 12, class: 't-mut' });
    var lx = kind === 'cent' ? 262 : 8, ly = kind === 'cent' ? 74 : 118;
    T(G, lx, ly, '✗', { 'font-size': 22, 'text-anchor': 'middle', fill: 'var(--lesion)', class: 't-b' });
    T(G, 360, 132, kind === 'cent' ? '→ 只瘫右下半面' : '', { 'font-size': 12.5, 'text-anchor': 'end', fill: 'var(--acc)', class: 't-b' });
    if (kind === 'peri') T(G, 392, 132, '→ 右侧上下面全瘫', { 'font-size': 12.5, 'text-anchor': 'end', fill: 'var(--acc)', class: 't-b' });
  }

  /* ---------- 面神经分段 ---------- */
  var SEG = [
    { name: '茎乳孔以外', at: [4, .3], f: [1, 0, 0, 0, 0], note: '只有周围性面瘫' },
    { name: '面神经管内 · 鼓索神经以上', at: [2, .5], f: [1, 1, 0, 0, 0], note: '面瘫 + 舌前 2/3 味觉和唾液分泌障碍' },
    { name: '面神经管内 · 镫骨肌神经以上', at: [1, .5], f: [1, 1, 1, 0, 0], note: '再加听觉过敏' },
    { name: '膝状神经节', at: [0, 1], f: [1, 1, 1, 1, 1], note: '再加泪液减少、耳后剧痛、鼓膜和外耳道疱疹 = 亨特综合征' }
  ];
  /* ---------- 面神经走行的底图：脑桥断面、岩骨和面神经管 ---------- */
  function plPetrous(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), i, s = '', e = 3, B = A.solid(S('g', { opacity: .8 }, G), 'M178,150 C200,120 262,112 318,122 C372,112 442,124 486,150 C524,172 536,214 530,262 C528,300 518,336 500,352 C486,364 456,362 442,348 C430,326 424,292 404,268 C366,236 262,236 206,216 C176,204 166,174 178,150 Z', mx('var(--bone)', 88, DK), { ao: 22, aoo: .42, rim: 2.6, sw: 1.4 });
    for (i = 0; i < 150; i++) { e = e * 16807 % 2147483647; var x = 176 + e % 356; e = e * 16807 % 2147483647; s += 'M' + x + ',' + (118 + e % 240) + 'l' + (3 + e % 4) + ',' + (1 + e % 3) + ' '; } A.line(B.inner, s, mx('var(--bone)', 44, DK), 1.8, .5);
    A.line(B.inner, 'M134,176 L318,176', mx(DK, 80, 'var(--pan)'), 24, .55); A.line(B.inner, 'M318,176 C370,176 410,182 432,200 C452,216 462,236 466,262 L474,330', mx(DK, 80, 'var(--pan)'), 20, .6); A.line(B.inner, 'M318,176 L318,112 M432,200 L500,146 M466,262 C430,268 408,276 384,292', mx(DK, 80, 'var(--pan)'), 9, .45);
    var P = A.solid(G, 'M84,106 C58,104 38,122 35,150 C31,178 34,214 48,234 C60,250 108,250 120,234 C134,214 137,178 133,150 C130,122 110,104 84,106 Z', 'var(--wm)', { ao: 18, aoo: .5, rim: 2.8, sw: 1.4 }); s = ''; for (i = 0; i < 6; i++) s += 'M38,' + (196 + i * 8) + ' C62,' + (204 + i * 8) + ' 106,' + (204 + i * 8) + ' 130,' + (196 + i * 8) + ' '; A.line(P.inner, s, mx('var(--wm)', 60, DK), 1.6, .6); A.solid(P.inner, 'M56,104 C66,122 102,122 112,104 Z', 'var(--csf)', { ao: 4, rim: 0, sw: 1, edge: 'var(--csf-edge)' }); A.line(P.inner, 'M84,122 V240', DK, 1, .3); S('ellipse', { cx: 66, cy: 206, rx: 9, ry: 13, fill: mx('var(--gm)', 70, 'var(--wm)'), 'fill-opacity': .7 }, P.inner); S('ellipse', { cx: 102, cy: 206, rx: 9, ry: 13, fill: mx('var(--gm)', 70, 'var(--wm)'), 'fill-opacity': .7 }, P.inner); return G;
  }
  function rSeg() {
    var g = L.root;
    T(g, 30, 36, '面神经走行（右侧）：在哪一段断，下游的功能就丢', { 'font-size': 17, class: 't-b' });
    plPetrous(g); T(g, 84, 264, '脑桥', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 538, 262, '面神经管', { 'font-size': 12.5, class: 't-mut halo' }); S('path', { d: 'M534,258 L478,258', stroke: 'var(--mut)', 'stroke-width': 1 }, g); T(g, 222, 154, '内耳道', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut halo' });
    var face = bigFace(g, 812, 186, 1.86, true); face.face('R', 'peri', true);
    var D = ['M108,176 L318,176', 'M318,176 C370,176 410,182 432,200', 'M432,200 C452,216 462,236 466,262', 'M466,262 L474,326', 'M474,326 C500,364 600,366 668,300 C684,284 694,266 704,250'];
    var B = { tear: ['M318,176 L318,112', 0], stap: ['M432,200 L500,146', 1], taste: ['M466,262 C430,268 408,276 384,292', 2] };
    D.forEach(function (d) { S('path', { d: d, class: 'fn dead' }, g); });
    seq.seg = D.map(function (d) { var p = S('path', { d: d, class: 'fn' }, g); return { p: p, len: p.getTotalLength() }; });
    var fan = [[752, 132], [742, 164], [746, 214], [752, 250], [772, 286]].map(function (q) { return S('path', { d: 'M704,250 Q716,' + (q[1] + 30) + ' ' + q[0] + ',' + q[1], class: 'fan' }, g); });
    var br = {}; Object.keys(B).forEach(function (k) { S('path', { d: B[k][0], class: 'br off' }, g); var p = S('path', { d: B[k][0], class: 'br' }, g); br[k] = { p: p, len: p.getTotalLength(), from: B[k][1] }; });
    S('circle', { cx: 100, cy: 176, r: 15, class: 'nucc' }, g); T(g, 84, 104, '面神经核', { 'font-size': 13, 'text-anchor': 'middle' });
    S('ellipse', { cx: 318, cy: 176, rx: 17, ry: 13, class: 'gang' }, g); T(g, 318, 210, '膝状神经节', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b halo' });
    S('rect', { x: 462, y: 320, width: 26, height: 13, rx: 4, class: 'gang' }, g); T(g, 434, 346, '茎乳孔', { 'font-size': 13, 'text-anchor': 'end', class: 't-b halo' });
    var icon = {
      tear: S('path', { d: 'M318,66 C328,82 333,90 333,98 A15,15 0 1 1 303,98 C303,90 308,82 318,66 Z', class: 'tgt' }, g),
      stap: S('path', { d: 'M500,132 a14,16 0 0 1 28,0 l5,14 h-38 z M508,132 a6,8 0 0 1 12,0 v6 h-12 z', class: 'tgt', 'fill-rule': 'evenodd' }, g),
      taste: S('path', { d: 'M318,280 h64 v14 a32,30 0 0 1 -64,0 z', class: 'tgt' }, g)
    };
    T(g, 344, 92, '岩大神经 → 泪腺', { 'font-size': 13 });
    T(g, 542, 134, '镫骨肌神经', { 'font-size': 13 }); T(g, 542, 152, '→ 镫骨肌（缓冲强音）', { 'font-size': 12.5, class: 't-mut' });
    T(g, 306, 296, '鼓索神经', { 'font-size': 13, 'text-anchor': 'end' }); T(g, 306, 314, '→ 舌前 2/3 味觉、唾液', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    var ves = S('g', null, g); [[716, 186], [722, 196], [714, 204], [724, 210], [718, 178]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: 4, class: 'ves' }, ves); });
    var pal = T(g, 812, 350, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    var routes = [['tear', [0]], ['stap', [0, 1]], ['taste', [0, 1, 2]], ['face', [0, 1, 2, 3, 4]]].map(function (r, i) {
      var ps = r[1].map(function (k) { return seq.seg[k]; }); if (br[r[0]]) ps = ps.concat([br[r[0]]]);
      return { key: r[0], segs: r[1], ps: ps, total: ps.reduce(function (a, b) { return a + b.len; }, 0), dots: [0, 1, 2].map(function (n) { return { el: S('circle', { r: 4.5, class: 'sig' }, g), off: n / 3 + i * .08 }; }) };
    });
    seq.les = S('g', null, g);
    var tb = S('g', { transform: 'translate(40,412)' }, g);
    ['面瘫', '味觉、唾液↓', '听觉过敏', '泪液↓', '耳痛、疱疹'].forEach(function (c, i) { T(tb, 330 + i * 118, 0, c, { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }); });
    seq.rowsG = SEG.map(function (s, j) {
      var rg = S('g', null, tb), yy = 27 + j * 27;
      S('rect', { x: -10, y: yy - 19, width: 900, height: 26, rx: 7, class: 'segrow' }, rg);
      T(rg, 0, yy, s.name, { 'font-size': 13.5 });
      s.f.forEach(function (v, i) { T(rg, 330 + i * 118, yy, v ? '+' : '−', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: v ? 'var(--acc)' : 'var(--mut)' }); });
      return rg;
    });
    seq.noteT = T(g, 40, 386, '', { 'font-size': 15, class: 't-b', fill: 'var(--acc)' });
    seq.idx = -2;
    function pt(r, d) { for (var i = 0; i < r.ps.length; i++) { if (d <= r.ps[i].len) return r.ps[i].p.getPointAtLength(d); d -= r.ps[i].len; } return null; }
    seq.tick = function (t) {
      var u = t % 15600, i = u < 2000 ? -1 : Math.min(3, Math.floor((u - 2000) / 3400)), s = SEG[i];
      if (i !== seq.idx) {
        seq.idx = i; seq.les.innerHTML = '';
        seq.seg.forEach(function (q, k) { var v = !s || k < s.at[0] ? 1 : k > s.at[0] ? 0 : s.at[1]; q.p.setAttribute('stroke-dasharray', (q.len * v) + ' ' + (q.len + 9)); q.p.style.opacity = v ? 1 : 0; });
        var lost = function (from) { return !!s && (from > s.at[0] || (from === s.at[0] && s.at[1] <= 1)); };
        Object.keys(br).forEach(function (k) { var x = lost(br[k].from); br[k].p.style.opacity = x ? 0 : 1; icon[k].classList.toggle('lost', x); });
        fan.forEach(function (p) { p.classList.toggle('lost', !!s); });
        ves.setAttribute('opacity', i === 3 ? 1 : 0); pal.textContent = s ? '右侧周围性面瘫' : '';
        if (face.face) face.face('R', s ? 'peri' : 'none', true);
        if (s) { var p = seq.seg[s.at[0]].p.getPointAtLength(seq.seg[s.at[0]].len * s.at[1]); S('circle', { cx: p.x, cy: p.y, r: 17, class: 'les' }, seq.les); T(seq.les, p.x, p.y + 7, '✗', { 'font-size': 20, 'text-anchor': 'middle', class: 't-b', fill: '#fff' }); }
        seq.rowsG.forEach(function (r, j) { r.classList.toggle('on', j === i); });
        seq.noteT.textContent = s ? '病灶：' + s.name + ' → ' + s.note : '正常：冲动传到泪腺、镫骨肌、舌前 2/3 和面部表情肌';
      }
      routes.forEach(function (r) {
        var stop = Infinity; if (s) { var a = 0; for (var k = 0; k < r.segs.length; k++) { if (r.segs[k] === s.at[0]) { stop = a + seq.seg[k].len * s.at[1]; break; } a += seq.seg[k].len; } }
        r.dots.forEach(function (d) { var x = ((t / 2600 + d.off) % 1) * r.total, p = x < stop - 4 ? pt(r, x) : null; if (p) { d.el.setAttribute('cx', p.x.toFixed(1)); d.el.setAttribute('cy', p.y.toFixed(1)); } d.el.setAttribute('opacity', p ? 1 : 0); });
      });
      face.pose({ smile: (u % 3500) > 1500 && (u % 3500) < 3000 ? 1 : 0 });
    };
  }
  /* ---------- Bell ---------- */
  function rBell() {
    var g = L.root, f = bigFace(g, 270, 230, 3.0);
    f.face('R', 'peri', true);
    T(g, 30, 40, '右侧特发性面神经麻痹', { 'font-size': 17, class: 't-b' });
    seq.cmdT = T(g, 270, 500, '', { 'font-size': 20, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    var pts = ['额纹消失，不能皱额蹙眉', '眼裂扩大，闭眼不能；用力闭眼时眼球上转露出巩膜 = Bell 征', '鼻唇沟变浅，口角下垂、歪向健侧', '鼓气、吹口哨漏气；可有同侧耳后疼痛、乳突压痛'];
    var y = 90;
    T(g, 560, 70, '表现', { 'font-size': 15, class: 't-mut' });
    pts.forEach(function (s, i) { y = Sh.block(g, 560, y + 20, (i + 1) + '. ' + s, { size: 15, width: 370 }); });
    T(g, 560, y + 34, '治疗', { 'font-size': 15, class: 't-mut' });
    ['尽早口服泼尼松 30～60 mg/d，连用 5 天后 5 天内停完', '亨特综合征：激素 + 阿昔洛韦或伐昔洛韦', '护眼：眼罩、左氧氟沙星眼药水', '维生素 B₁、B₁₂；尽早面肌康复'].forEach(function (s, i) { T(g, 560, y + 60 + i * 26, '• ' + s, { 'font-size': 14.5 }); });
    seq.tick = function (t) { var c = cmd(t, 10000); pose(f, c); seq.cmdT.textContent = '“' + c.name + '”'; };
  }
  /* ---------- 舌下神经 ---------- */
  function rTongue() {
    var g = L.root, f1 = bigFace(g, 240, 200, 2.4), f2 = bigFace(g, 720, 200, 2.4);
    T(g, 240, 40, '左侧核上瘫（皮质脑干束）', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    T(g, 720, 40, '左侧核下瘫（舌下神经核/神经）', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    f1.tongue({ dev: 'R' }); f2.tongue({ dev: 'L', atrophy: 'L' });
    T(g, 240, 410, '伸舌偏向病灶对侧（右），无萎缩', { 'font-size': 15, 'text-anchor': 'middle' });
    T(g, 720, 410, '伸舌偏向病灶侧（左），舌肌萎缩、纤颤', { 'font-size': 15, 'text-anchor': 'middle' });
    T(g, 480, 470, '口诀：舌歪向瘫侧——患侧颏舌肌无力，健侧把舌推向患侧', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    T(g, 480, 500, '注意：舌肌运动只由舌下神经（Ⅻ）支配，与舌咽神经（Ⅸ）无关', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-mut' });
  }
  /* ---------- 真 / 假球麻痹 ---------- */
  function rBulbar() {
    var g = L.root;
    T(g, 30, 40, '病变在哪一级运动神经元？', { 'font-size': 17, class: 't-b' });
    var D = S('g', { transform: 'translate(40,70)' }, g);
    S('rect', { x: 0, y: 0, width: 140, height: 34, rx: 8, class: 'ctx' }, D); T(D, 70, 22, '右侧皮质', { 'font-size': 13, 'text-anchor': 'middle' });
    S('rect', { x: 220, y: 0, width: 140, height: 34, rx: 8, class: 'ctx' }, D); T(D, 290, 22, '左侧皮质', { 'font-size': 13, 'text-anchor': 'middle' });
    S('rect', { x: 84, y: 150, width: 192, height: 44, rx: 10, class: 'nuc' }, D); T(D, 180, 170, '延髓运动核', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' }); T(D, 180, 188, '疑核（Ⅸ Ⅹ）、舌下核（Ⅻ）', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.ul = S('path', { d: 'M70,34 C70,100 140,120 160,150', class: 'cb' }, D); seq.ur = S('path', { d: 'M290,34 C290,100 220,120 200,150', class: 'cb' }, D);
    seq.lo = S('path', { d: 'M180,194 L180,270', class: 'nv' }, D);
    T(D, 180, 290, '咽喉肌、舌肌', { 'font-size': 13, 'text-anchor': 'middle' });
    T(D, 180, 84, '双侧皮质脑干束（上运动神经元）', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    T(D, 200, 236, '下运动神经元', { 'font-size': 12.5, class: 't-mut' });
    seq.xs = S('g', null, D);
    var rows = [['咽反射', '消失', '存在'], ['舌肌萎缩', '可有', '无'], ['强哭强笑', '无', '有'], ['下颌反射', '正常', '亢进'], ['双侧锥体束征', '无', '常有'], ['病变', '舌咽、迷走神经', '双侧皮质脑干束'], ['常见病', 'ALS、延髓梗死、GBS', '双侧多发脑梗死']];
    var tb = S('g', { transform: 'translate(500,72)' }, g);
    T(tb, 0, 0, '', {}); T(tb, 170, 0, '真性', { 'font-size': 15, class: 't-b', fill: 'var(--acc)' }); T(tb, 310, 0, '假性', { 'font-size': 15, class: 't-b', fill: 'var(--stt)' });
    seq.cells = rows.map(function (r, i) { var y = 34 + i * 40, rg = S('g', null, tb); S('rect', { x: -8, y: y - 22, width: 448, height: 34, rx: 7, class: i === 0 ? 'segrow on' : 'segrow' }, rg); T(rg, 0, y, r[0], { 'font-size': 14, class: 't-b' }); T(rg, 170, y, r[1], { 'font-size': 13.5 }); T(rg, 310, y, r[2], { 'font-size': 13.5 }); return rg; });
    T(g, 500, 400, '口诀：真咽没、假哭笑', { 'font-size': 20, class: 't-b', fill: 'var(--acc)' });
    Sh.block(g, 500, 440, '两者都有吞咽困难、饮水呛咳、构音障碍——不能用这些来区分（错题本 0003 两次错在这里）。', { size: 14, width: 430, attrs: { class: 't-mut' } });
    seq.tick = function (t) {
      var real = (t % 8000) < 4000;
      seq.xs.innerHTML = '';
      seq.ul.classList.toggle('cut', !real); seq.ur.classList.toggle('cut', !real); seq.lo.classList.toggle('cut', real);
      if (real) T(seq.xs, 180, 240, '✗', { 'font-size': 24, 'text-anchor': 'middle', fill: 'var(--lesion)', class: 't-b' });
      else { T(seq.xs, 104, 112, '✗', { 'font-size': 24, fill: 'var(--lesion)', class: 't-b' }); T(seq.xs, 246, 112, '✗', { 'font-size': 24, fill: 'var(--lesion)', class: 't-b' }); }
      if (!seq.lab) seq.lab = T(L.root, 220, 390, '', { 'font-size': 17, 'text-anchor': 'middle', class: 't-b' });
      seq.lab.textContent = real ? '真性：下运动神经元（核/核下）' : '假性：双侧上运动神经元（核上）';
      seq.lab.setAttribute('fill', real ? 'var(--acc)' : 'var(--stt)');
    };
  }
  /* ---------- 三叉神经 ---------- */
  function rTri() {
    var g = L.root, f = bigFace(g, 250, 240, 3.0, true);
    T(g, 30, 40, '三叉神经三支分布（右侧）', { 'font-size': 17, class: 't-b' });
    var o = { x: 250 - 120 * 3, y: 240 - 62 * 3, s: 3 };
    var Z = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(3)' }, g);
    S('path', { d: 'M120,15 C100,15 84,26 82,44 L100,46 C104,40 110,38 120,38 Z', class: 'v1' }, Z);
    S('path', { d: 'M82,44 L100,46 C108,56 112,64 116,72 L84,78 C80,66 80,54 82,44 Z', class: 'v2' }, Z);
    S('path', { d: 'M84,78 L116,72 C116,82 118,92 120,108 C102,108 90,100 84,78 Z', class: 'v3' }, Z);
    [['V1 眼支', 74, 30], ['V2 上颌支', 68, 64], ['V3 下颌支', 70, 100]].forEach(function (a) { T(Z, a[1], a[2], a[0], { 'font-size': 4.6, 'text-anchor': 'end', class: 't-b' }); });
    seq.trig = [[108, 84], [110, 70], [96, 70]].map(function (p) { return S('circle', { cx: p[0], cy: p[1], r: 2.4, class: 'trig' }, Z); });
    var pts = ['40 岁以后起病多，女性多见；第 2、3 支多见，大多单侧', '骤然发生的闪电样、刀割样剧痛，每次数秒或数分钟', '扳机点：口角、鼻翼、颊部、舌——洗脸、刷牙、说话即诱发（24.01 名解）', '原发性：查体无阳性体征（面部感觉、角膜反射正常）', '首选卡马西平或奥卡西平；血管压迫所致者可行显微血管减压术'];
    var y = 60;
    pts.forEach(function (s, i) { y = Sh.block(g, 560, y + 26, '• ' + s, { size: 15, width: 370 }); });
    seq.bolt = window.Atlas.icon(g, 400, 186, 'bolt', 38); seq.bolt.setAttribute('opacity', 0);
    seq.tick = function (t) {
      var on = (t % 2400) < 500;
      seq.trig.forEach(function (c, i) { c.setAttribute('r', (2.2 + (on ? 1.5 : 0) * Math.abs(Math.sin(t / 60 + i))).toFixed(2)); });
      seq.bolt.setAttribute('opacity', on ? 1 : 0);
      f.pose({ closeTry: on ? .6 : 0 });
    };
  }
  var HTML = {
    facial: '<h2>中枢性 vs 周围性面瘫</h2><p class="en">一招分：额纹在不在、眼能不能闭</p><div class="tw"><table><tr><th></th><th>中枢性（核上）</th><th>周围性（核/核下）</th></tr><tr><td>病变</td><td>对侧皮质脑干束</td><td>同侧面神经核或面神经</td></tr><tr><td>范围</td><td>病灶对侧眼裂以下</td><td>病灶同侧上下面部全瘫</td></tr><tr><td>额纹、闭眼</td><td>额纹存在，能闭眼</td><td>额纹消失，闭眼不能（Bell 征+）</td></tr><tr><td>口角</td><td>歪向病灶侧（健侧拉）</td><td>歪向健侧</td></tr><tr><td>程度、恢复</td><td>轻，恢复较快；哭、笑动作保存</td><td>重，恢复缓慢</td></tr><tr><td>常见病因</td><td>脑血管病、脑部肿瘤；常伴偏瘫、中枢性舌瘫</td><td>面神经炎</td></tr></table></div><div class="box tip"><b class="t">为什么</b>面神经核上部（管额肌、眼轮匝肌）受双侧皮质支配，下部只受对侧支配。</div>',
    segments: '<h2>面神经分段定位</h2><p class="en">口诀：茎单纯、鼓味觉、镫听敏、膝流泪 + 耳疱疹</p><div class="tw"><table><tr><th>部位</th><th>面瘫</th><th>舌前 2/3 味觉、唾液↓</th><th>听觉过敏</th><th>泪液↓</th></tr><tr><td>茎乳孔以外</td><td>+</td><td>−</td><td>−</td><td>−</td></tr><tr><td>鼓索以上</td><td>+</td><td>+</td><td>−</td><td>−</td></tr><tr><td>镫骨肌神经以上</td><td>+</td><td>+</td><td>+</td><td>−</td></tr><tr><td>膝状神经节</td><td>+</td><td>+</td><td>+</td><td>+（+ 耳疱疹）</td></tr></table></div><div class="box warn"><b class="t">25.12 仁济</b>听觉过敏 + 舌前 2/3 味觉障碍 + 外耳道疱疹 + 周围性面瘫 → 膝状神经节（亨特综合征，带状疱疹病毒），常有耳后剧痛（p39）。</div>',
    bell: '<h2>特发性面神经麻痹（Bell 麻痹）</h2><p class="en">急性起病，多在 3 天左右达高峰；多见于 20～40 岁；水肿和脱髓鞘以茎乳孔和面神经管内最显著</p><ul><li>同侧额纹消失、闭眼不能、Bell 征、鼻唇沟浅、口角歪向健侧、鼓腮漏气</li><li>可伴同侧耳后疼痛或乳突压痛</li><li>激素：急性期尽早，泼尼松 30～60 mg/d 顿服，连用 5 天，之后 5 天内逐渐停用（16 岁以上、无禁忌证）</li><li>维生素 B₁、B₁₂；亨特综合征联合阿昔洛韦或伐昔洛韦；护眼；尽早面肌康复</li><li>预后好：多在 2～4 周开始恢复，3～4 个月完全恢复（p335～336）</li></ul><div class="box warn"><b class="t">鉴别</b>中枢性面瘫只瘫对侧下半面、额纹存在。</div>',
    tongue: '<h2>舌下神经：核上 vs 核下</h2><p class="en">舌歪向瘫侧</p><div class="tw"><table><tr><th></th><th>核上瘫</th><th>核下瘫</th></tr><tr><td>伸舌偏向</td><td>病灶对侧</td><td>病灶侧</td></tr><tr><td>舌肌萎缩、纤颤</td><td>无</td><td>有</td></tr></table></div><div class="box warn"><b class="t">25.12 临床坑</b>问“舌咽神经中枢性瘫对舌肌运动的影响”→ 不受影响。</div>',
    bulbar: '<h2>真性 vs 假性延髓麻痹</h2><p class="en">真咽没、假哭笑</p><div class="tw"><table><tr><th></th><th>真性</th><th>假性</th></tr><tr><td>病变</td><td>舌咽、迷走神经（一侧或两侧，核或核下）</td><td>双侧皮质脑干束（上运动神经元）</td></tr><tr><td>咽反射</td><td><b>消失</b></td><td><b>存在</b></td></tr><tr><td>舌肌萎缩</td><td>可有</td><td>无</td></tr><tr><td>强哭强笑</td><td>无</td><td>有</td></tr><tr><td>下颌反射</td><td>正常</td><td>亢进</td></tr><tr><td>双侧锥体束征</td><td>无</td><td>常有</td></tr></table></div><p>依据表 2-5（p43）。</p><div class="box warn"><b class="t">错题本 0003</b>只看“吞咽困难”就选真性——两次都错在这里。核心判别点是咽反射。</div>',
    trigeminal: '<h2>原发性三叉神经痛</h2><p class="en">24.01 名解：扳机点</p><ul><li>40 岁以后起病多，女性多见；大多单侧，第 2、3 支多见；闪电样、刀割样，每次数秒或数分钟</li><li>扳机点：口角、鼻翼、颊部、舌</li><li>查体无阳性体征——有感觉减退、角膜反射消失要警惕继发性</li><li>严重者疼痛时面肌反射性抽搐 = 痛性抽搐</li><li>首选卡马西平或奥卡西平；药物无效可神经阻滞、射频；血管压迫所致者做显微血管减压术，目前应用最广、最安全有效（p335）</li></ul>'
  };
  Sh.mount({
    title: '面瘫与延髓麻痹图解',
    sub: '会动的面孔：抬眉、闭眼、示齿时中枢性与周围性面瘫的区别；面神经分段、舌下神经、真/假性球麻痹与三叉神经痛',
    items: ITEMS, defaultId: 'facial', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.bulbar; }, tableName: '真/假球麻痹表'
  });
})();
