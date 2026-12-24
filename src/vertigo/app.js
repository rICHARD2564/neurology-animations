(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'types', name: '周围性 vs 中枢性眩晕', short: '周围 vs 中枢', group: '眩晕', cap: '周围性：重、短、耳鸣耳聋、水平眼震、无脑损害体征；中枢性：轻、长、垂直或方向多变眼震、常有脑干小脑体征', tourMs: 12000 },
    { id: 'nystagmus', name: '眼震：快相、慢相与固视抑制', short: '眼震', group: '眩晕', cap: '周围性：水平旋转、方向固定、快相向健侧，固视可抑制；中枢性：垂直、纯旋转或方向改变，固视不能抑制', tourMs: 9000 },
    { id: 'bppv', name: '良性阵发性位置性眩晕：耳石掉进半规管', short: 'BPPV', group: '常见病', cap: '体位改变诱发、持续不到 1 分钟；Dix-Hallpike 试验诱发；Epley 手法让耳石回到椭圆囊', tourMs: 12000 },
    { id: 'duration', name: '看眩晕持续多久：秒、分、时、天', short: '眩晕时长', group: '常见病', cap: 'BPPV 数秒；后循环 TIA 数分钟；梅尼埃病 20 分钟至 12 小时伴耳聋；前庭神经炎持续数天；卒中持续不缓解', tourMs: 10000 },
    { id: 'hearing', name: 'Rinne 与 Weber：传导性还是感音神经性耳聋', short: '听力检查', group: '听力', cap: '传导性：Weber 偏患侧、Rinne 骨导 > 气导；感音神经性：Weber 偏健侧、Rinne 气导 > 骨导但都缩短', tourMs: 10000 }
  ];
  var QUIZ = [
    { q: '下列哪项符合周围性眩晕', o: ['眩晕轻、持续数月', '垂直性眼震', '伴耳鸣、听力下降，眼震水平旋转', '伴复视和构音障碍', '眼震方向随注视改变'], a: 2, why: '周围性：眩晕重、时间短、自主神经症状明显，常伴耳鸣耳聋，无脑损害体征。', id: 'types' },
    { q: '眩晕伴复视、构音障碍、交叉性感觉障碍，首先考虑', o: ['梅尼埃病', '前庭神经炎', '后循环缺血（中枢性眩晕）', 'BPPV', '迷路炎'], a: 2, why: '中枢性眩晕常伴脑干、小脑损害体征，要警惕椎-基底动脉系统缺血。', id: 'types' },
    { q: '单纯垂直性（下跳性）眼震提示', o: ['外周前庭病变', '中枢性病变', 'BPPV', '梅尼埃病', '正常生理'], a: 1, why: '垂直性、纯旋转性、方向改变性眼震多为中枢性（脑干、小脑）。', id: 'nystagmus' },
    { q: '固视时眼震明显减弱，去除固视后加重，提示', o: ['周围性眼震', '中枢性眼震', '先天性眼震', '凝视诱发眼震', '分离性眼震'], a: 0, why: '固视抑制是周围性眼震的特点；中枢性眼震不受固视抑制。', id: 'nystagmus' },
    { q: 'BPPV 最常受累的半规管是', o: ['前半规管', '后半规管', '水平半规管', '椭圆囊', '球囊'], a: 1, why: '后半规管 BPPV 最常见，Dix-Hallpike 试验诱发旋转向上的眼震。', id: 'bppv' },
    { q: '翻身、躺下时出现短暂旋转性眩晕，持续不到 1 分钟，无耳聋，首选的治疗是', o: ['糖皮质激素', '耳石复位（Epley 手法）', '溶栓', '手术', '长期前庭抑制剂'], a: 1, why: 'BPPV：耳石复位是首选；前庭抑制剂只短期对症。', id: 'bppv' },
    { q: '反复发作性眩晕，每次数十分钟至数小时，伴波动性听力下降、耳鸣、耳闷胀感，最可能是', o: ['BPPV', '梅尼埃病', '前庭神经炎', '前庭性偏头痛', '听神经瘤'], a: 1, why: '梅尼埃病：膜迷路积水；眩晕 + 波动性感音神经性耳聋 + 耳鸣 + 耳闷胀。', id: 'duration' },
    { q: '上呼吸道感染后突发持续性眩晕数天，伴恶心呕吐、水平眼震，无听力下降，最可能是', o: ['梅尼埃病', '前庭神经炎', 'BPPV', '突发性耳聋', '小脑梗死'], a: 1, why: '前庭神经炎：急性持续性眩晕、无耳聋；但需排除小脑、脑干卒中。', id: 'duration' },
    { q: 'Weber 试验偏向患侧，Rinne 试验骨导大于气导，提示', o: ['感音神经性耳聋', '传导性耳聋', '正常', '混合性耳聋', '中枢性耳聋'], a: 1, why: '传导性耳聋（外耳、中耳病变）：骨导好于气导，Weber 偏向患侧。', id: 'hearing' },
    { q: '右耳听力下降，Weber 试验偏向左侧，Rinne 试验气导 > 骨导但均缩短，病变在', o: ['右侧外耳道', '右侧中耳', '右侧内耳或听神经', '左侧内耳', '左侧中耳'], a: 2, why: '感音神经性耳聋：Weber 偏向健侧，Rinne 仍阳性但时间缩短；如听神经瘤、梅尼埃病。', id: 'hearing' }
  ];
  var L = {}, seq = null;
  var R = { types: rTypes, nystagmus: rNys, bppv: rBppv, duration: rDur, hearing: rHear };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + 6; }); return y; }
  function panel(g, x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, g); if (t) T(g, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }

  /* ---------- 周围 vs 中枢 ---------- */
  function ear(g, x, y, s) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g);
    S('path', { d: 'M-40,10 C-40,-14 -16,-28 4,-22 C22,-16 26,4 12,12 C2,18 -8,10 -4,2 C0,-4 8,-2 6,4', fill: 'none', stroke: '#7fb0c9', 'stroke-width': 7, 'stroke-linecap': 'round' }, G);
    S('ellipse', { cx: 30, cy: -6, rx: 14, ry: 10, class: 'utr' }, G);
    [[48, -44, 26], [70, -6, 24], [46, 26, 22]].forEach(function (c) { S('circle', { cx: c[0], cy: c[1], r: c[2], fill: 'none', stroke: '#7fb0c9', 'stroke-width': 6 }, G); });
    S('path', { d: 'M86,-20 C110,-30 130,-26 150,-16', fill: 'none', stroke: '#e8c66a', 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
    return G;
  }
  function rTypes() {
    var g = L.root;
    title('眩晕：问题出在耳朵（周围），还是脑子（中枢）？');
    panel(g, 20, 48, 450, 96); panel(g, 490, 48, 450, 96);
    ear(g, 84, 104, .62);
    T(g, 260, 86, '周围性', { 'font-size': 18, class: 't-b', fill: 'var(--stt)' }); T(g, 260, 110, '内耳前庭、前庭神经颅外段', { 'font-size': 12.5, class: 't-mut' });
    var B = S('g', null, g);
    S('path', { d: 'M560,60 C576,58 590,62 592,80 L590,132 L566,132 L562,80 C560,70 556,64 560,60 Z', fill: 'var(--tis)', stroke: 'var(--edge)' }, B);
    S('ellipse', { cx: 622, cy: 116, rx: 30, ry: 18, fill: 'var(--gm)', opacity: .7 }, B);
    S('circle', { cx: 582, cy: 98, r: 8, class: 'les' }, B);
    T(g, 680, 86, '中枢性', { 'font-size': 18, class: 't-b', fill: 'var(--lesion)' }); T(g, 680, 110, '前庭神经颅内段、前庭核、脑干、小脑', { 'font-size': 12.5, class: 't-mut' });
    var RW = [['眩晕程度', '重，旋转感明显', '较轻'], ['持续时间', '短：数秒至数天', '长：数周至数月'], ['眼震', '幅度小，水平或水平加旋转，快相向健侧', '幅度大、形式多变，可为垂直性'], ['前庭功能试验', '无反应或反应减弱', '反应正常'], ['倾倒方向', '与眼震慢相一致，与头位有关', '不定，与头位无一定关系'], ['恶心呕吐、出汗', '明显', '少或不明显'], ['耳鸣、听力下降', '常有', '少有'], ['脑损害体征', '无', '常有：复视、构音障碍、共济失调、交叉瘫'], ['常见病', '梅尼埃病、前庭神经炎、BPPV、迷路炎', '后循环缺血、小脑脑干病变、听神经瘤、MS']];
    var hl = S('rect', { x: 20, y: 0, width: 920, height: 36, rx: 8, class: 'rowhl', opacity: 0 }, g);
    var rows = RW.map(function (r, i) {
      var y = 178 + i * 39, G = S('g', { opacity: 0 }, g);
      T(G, 36, y, r[0], { 'font-size': 14, class: 't-b' });
      T(G, 180, y, r[1], { 'font-size': 14, fill: 'var(--stt)' }); T(G, 560, y, r[2], { 'font-size': 14, fill: 'var(--lesion)' });
      S('line', { x1: 24, y1: y + 14, x2: 936, y2: y + 14, class: 'gridl' }, G);
      return G;
    });
    seq.tick = function (t) { fadeIn(rows, t, 200, 900); var k = Math.min(8, Math.floor(Math.max(0, t - 200) / 900)); hl.setAttribute('y', 178 + k * 39 - 25); hl.setAttribute('opacity', t > 200 ? 1 : 0); };
  }

  /* ---------- 眼震 ---------- */
  var eid = 0;
  function eyePair(g, cx, cy, s) {
    var G = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), id = 'vy' + (++eid), E = [];
    window.Atlas.eyePatch(G, 56, 40, [-124, -70, 124, 56]);
    [-56, 56].forEach(function (x, k) {
      var d = 'M' + (x - 40) + ',0 C' + (x - 22) + ',-24 ' + (x + 22) + ',-24 ' + (x + 40) + ',0 C' + (x + 22) + ',22 ' + (x - 22) + ',22 ' + (x - 40) + ',0 Z';
      var cp = S('clipPath', { id: id + k }, G); S('path', { d: d }, cp);
      S('path', { d: d, class: 'scl' }, G);
      var ig = S('g', { 'clip-path': 'url(#' + id + k + ')' }, G);
      var ir = S('circle', { cx: x, cy: 0, r: 17.5, class: 'iri' }, ig), pu = S('circle', { cx: x, cy: 0, r: 6.5, class: 'pup' }, ig); window.Atlas.eyeShade(ig, x, 40, k ? 1 : -1); window.Atlas.line(G, 'M' + (x - 41) + ',1 C' + (x - 22) + ',-25 ' + (x + 22) + ',-25 ' + (x + 41) + ',1', '#22110c', 3.4, .92);
      var tl = S('line', { stroke: '#fff', 'stroke-width': 2.4, opacity: .8 }, ig);
      E.push({ x: x, ir: ir, pu: pu, tl: tl });
    });
    var gog = S('g', { opacity: 0 }, G); [-56, 56].forEach(function (x) { S('circle', { cx: x, cy: 0, r: 40, fill: '#fff', 'fill-opacity': .12, stroke: '#3a3a3a', 'stroke-width': 7 }, gog); });
    var f = function (dx, dy, rot) { E.forEach(function (e) { var X = e.x + dx, Y = dy; e.ir.setAttribute('cx', X.toFixed(2)); e.ir.setAttribute('cy', Y.toFixed(2)); e.pu.setAttribute('cx', X.toFixed(2)); e.pu.setAttribute('cy', Y.toFixed(2)); e.tl.setAttribute('x1', X); e.tl.setAttribute('x2', X); e.tl.setAttribute('y1', Y - 14); e.tl.setAttribute('y2', Y - 7); e.tl.setAttribute('transform', 'rotate(' + (rot || 0).toFixed(1) + ' ' + X.toFixed(2) + ' ' + Y.toFixed(2) + ')'); }); };
    f.goggles = function (on) { gog.setAttribute('opacity', on ? 1 : 0); };
    return f;
  }
  function saw(t, per) { var fr = (t % per) / per; return fr < .82 ? -.5 + fr / .82 : .5 - (fr - .82) / .18; }
  function rNys() {
    var g = L.root;
    title('眼震：慢相是“病”，快相是“纠正”；看方向、看固视');
    panel(g, 20, 48, 450, 482, '周围性：右侧前庭神经炎', 'var(--stt)');
    panel(g, 490, 48, 450, 482, '中枢性：脑干、小脑病变', 'var(--lesion)');
    var e1 = eyePair(g, 245, 160, 1.0), e2 = eyePair(g, 715, 160, 1.0);
    var s1 = T(g, 245, 238, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }), s2 = T(g, 715, 238, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    function scope(x) { S('rect', { x: x, y: 254, width: 418, height: 96, rx: 8, fill: 'var(--pan)', stroke: 'var(--line)' }, g); S('line', { x1: x + 8, y1: 302, x2: x + 410, y2: 302, class: 'gridl' }, g); return S('path', { class: 'trace' }, g); }
    var tr1 = scope(36), tr2 = scope(506);
    T(g, 44, 262, '眼位记录（横轴时间）', { 'font-size': 11.5, class: 't-mut' }); T(g, 514, 262, '眼位记录', { 'font-size': 11.5, class: 't-mut' });
    bullets(g, 36, 378, ['慢相漂向病灶侧（右），快相跳向健侧（左），水平带旋转成分', '方向固定，向快相侧注视时加重（Alexander 定律）', '固视可抑制；去除固视（Frenzel 镜）后明显', '伴剧烈眩晕、恶心呕吐，眩晕与眼震方向一致'], 410, 13.5);
    bullets(g, 506, 378, ['垂直（尤其下跳性）、纯旋转性眼震 → 中枢', '方向随注视改变（向左看左跳、向右看右跳）→ 中枢', '固视不能抑制；眩晕可很轻而眼震明显', '常伴复视、构音障碍、共济失调等体征'], 410, 13.5);
    seq.tick = function (t) {
      var u = t % 8000, gog = u >= 4000, amp = gog ? 1 : .32;
      e1.goggles(gog);
      var p = saw(t, 520);
      e1(-p * 16 * amp, 0, -p * 14 * amp);
      s1.textContent = gog ? '去除固视（Frenzel 镜）：眼震明显' : '注视目标时：眼震被抑制、较弱'; s1.setAttribute('fill', gog ? 'var(--lesion)' : 'var(--ok)');
      var cen = u < 4000, q = saw(t, 600), gz = u < 6000 ? 1 : -1;
      if (cen) { e2(0, q * 9, 0); s2.textContent = '下跳性眼震：慢相向上、快相向下（固视也不减弱）'; }
      else { e2(gz * 18 - gz * q * 10, 0, 0); s2.textContent = gz > 0 ? '向左看：眼震向左跳' : '向右看：眼震向右跳（方向改变）'; }
      s2.setAttribute('fill', 'var(--lesion)');
      var d1 = '', d2 = '';
      for (var k = 0; k <= 200; k++) { var tt = t - (200 - k) * 18, uu = tt % 8000, a1 = uu >= 4000 ? 1 : .32; d1 += (k ? 'L' : 'M') + (40 + k * 2.05).toFixed(1) + ',' + (302 + saw(tt, 520) * 70 * a1).toFixed(1); var c2 = uu < 4000, gz2 = uu < 6000 ? 1 : -1; d2 += (k ? 'L' : 'M') + (510 + k * 2.05).toFixed(1) + ',' + (302 + (c2 ? saw(tt, 600) * 40 : -(gz2 * 28 - gz2 * saw(tt, 600) * 24))).toFixed(1); }
      tr1.setAttribute('d', d1); tr1.setAttribute('stroke', 'var(--stt)'); tr2.setAttribute('d', d2); tr2.setAttribute('stroke', 'var(--lesion)');
    };
  }

  /* ---------- BPPV ---------- */
  /* ---------- 后半规管：骨壁、外淋巴、膜半规管、壶腹嵴和壶腹帽、椭圆囊斑和耳石。随头位一起转 ---------- */
  function plCanal(G0, d) { var A = window.Atlas, G = S('g', { class: 'flat' }, G0); A.tube(G, d, 48, A.mx('var(--bone)', 70, 'var(--pan)'), { flat: 1 }); S('path', { d: d, fill: 'none', stroke: A.mx('var(--bone)', 46, A.DK), 'stroke-width': 35 }, G); S('path', { d: d, fill: 'none', stroke: '#2d4553', 'stroke-width': 32 }, G); A.tube(G, d, 22, '#6fb0cf'); S('path', { d: d, fill: 'none', stroke: '#cfeaf5', 'stroke-width': 1.4, 'stroke-opacity': .6, transform: 'translate(-3,-3)' }, G); return G; }
  function plAmp(G0, x, y) {
    var A = window.Atlas, G = S('g', { class: 'flat', transform: 'rotate(45 ' + x + ' ' + y + ')' }, G0), W = S('g', { transform: 'translate(' + x + ',' + y + ')' }, G); A.solid(W, A.ell(0, 0, 34, 28), A.mx('var(--bone)', 70, 'var(--pan)'), { ao: 6, rim: 1.6, sw: 1 }); var B = A.solid(W, A.ell(0, 0, 26, 20), '#6fb0cf', { ao: 9, aoo: .5, rim: 2.4, sw: 1.2, edge: '#a9d6ea' });
    A.solid(B.inner, 'M-12,22 C-10,8 -6,3 0,3 C6,3 10,8 12,22 Z', '#cf8b93', { ao: 5, rim: 1.2, sw: .8 }); A.solid(B.inner, 'M-7,5 C-8,-6 -5,-16 0,-20 C5,-16 8,-6 7,5 Q0,1 -7,5 Z', '#ead9a2', { ao: 4, aoo: .3, rim: 1.2, sw: .7 }).setAttribute('opacity', .8); A.line(B.inner, 'M-5,4 L-3.500,-9 M-2.500,3 L-1.500,-12 M0,2.6 V-14 M2.500,3 L1.500,-12 M5,4 L3.500,-9', '#5a3a2a', .8, .8); return G;
  }
  function plUtr(G0, x, y) {
    var A = window.Atlas, W = S('g', { class: 'flat', transform: 'translate(' + x + ',' + y + ') rotate(-58)' }, G0), i, e = 9; A.solid(W, A.ell(0, 0, 56, 40), A.mx('var(--bone)', 70, 'var(--pan)'), { ao: 8, rim: 2, sw: 1 }); var B = A.solid(W, A.ell(0, 0, 47, 31), '#5f9fc0', { ao: 14, aoo: .5, rim: 2.8, sw: 1.4, edge: '#a9d6ea' });
    A.solid(B.inner, 'M40,-34 C24,-16 24,16 40,34 L60,30 V-30 Z', '#cf8b93', { ao: 5, rim: 1.2, sw: .8 }); A.solid(B.inner, 'M31,-24 C20,-10 20,10 31,24 L27,26 C14,10 14,-10 27,-26 Z', '#e6dcb8', { ao: 3, aoo: .3, rim: .8, sw: .6 }); for (i = 0; i < 26; i++) { e = e * 16807 % 2147483647; var yy = -22 + i * 1.75; S('rect', { x: (14 + Math.pow(yy / 22, 2) * 8 + e % 4).toFixed(1), y: yy.toFixed(1), width: 3.4, height: 2.6, rx: .8, fill: '#f0cf6a', stroke: '#8a6a1c', 'stroke-width': .4, transform: 'rotate(' + e % 90 + ' ' + (16 + Math.pow(yy / 22, 2) * 8).toFixed(1) + ' ' + yy.toFixed(1) + ')' }, B.inner); } return W;
  }
  function rBppv() {
    var g = L.root;
    title('BPPV：耳石掉进后半规管；复位就是让它“滚”回去');
    panel(g, 20, 48, 440, 482);
    panel(g, 480, 48, 460, 482, '右侧后半规管（随头位转动）', 'var(--stt)');
    var H = S('g', null, g), hx = 240, hy = 190;
    window.Atlas.headSide(S('g', { transform: 'scale(2.75)' }, H));
    S('ellipse', { cx: -7, cy: 4, rx: 15, ry: 21, fill: 'none', stroke: '#ff5a4d', 'stroke-width': 3.6, class: 'flat' }, H);
    T(g, 240, 290, '（侧面观，红圈 = 右耳）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var STEPS = ['坐位，头向右转 45°', '快速仰卧、头悬垂 20°：诱发眩晕 + 眼震（Dix-Hallpike）', '头向左转 90°', '身体左侧卧，头再向左转 90°（面朝下）', '缓慢坐起：耳石回到椭圆囊'];
    var hl = S('rect', { x: 28, y: 0, width: 424, height: 40, rx: 8, class: 'rowhl', opacity: 0 }, g);
    var rows = STEPS.map(function (s, i) { var G = S('g', { opacity: .45 }, g), y = 330 + i * 40; S('circle', { cx: 46, cy: y - 5, r: 11, fill: 'var(--acc)' }, G); T(G, 46, y - .5, String(i + 1), { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-w t-b' }); Sh.block(G, 66, y, s, { size: 13.5, width: 380 }); return G; });
    var C = S('g', null, g), cx = 710, cy = 300, r = 110;
    var ring = S('g', { style: 'will-change:transform' }, C);
    function pt(a) { return (cx + r * Math.cos(a * Math.PI / 180)).toFixed(1) + ',' + (cy + r * Math.sin(a * Math.PI / 180)).toFixed(1); } plCanal(ring, 'M' + pt(-40) + ' A' + r + ',' + r + ' 0 1,1 ' + pt(-75));
    plAmp(ring, cx + r * Math.cos(135 * Math.PI / 180), cy + r * Math.sin(135 * Math.PI / 180));
    var ux = cx + (r + 26) * Math.cos(-58 * Math.PI / 180), uy = cy + (r + 26) * Math.sin(-58 * Math.PI / 180);
    plUtr(ring, ux, uy);
    var labA = T(ring, cx + (r + 40) * Math.cos(135 * Math.PI / 180), cy + (r + 40) * Math.sin(135 * Math.PI / 180), '壶腹', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var labU = T(ring, ux + 38, uy - 57, '椭圆囊', { 'font-size': 12, 'text-anchor': 'middle', class: 't-b halo' });
    var oto = S('g', null, C);
    [[-5, -3], [4, -4], [0, 4], [7, 3], [-6, 5]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4, class: 'oto' }, oto); });
    var gv = S('g', null, g); S('path', { d: 'M902,96 L902,150', stroke: 'var(--mut)', 'stroke-width': 2, 'marker-end': 'url(#vA)' }, gv); T(gv, 892, 90, '重力', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var nys = T(g, 710, 500, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    var TH = [100, 40, -10, -60], RR = TH.map(function (th) { return 90 - th; });
    var last = -1;
    seq.tick = function (t) {
      var u = t % 12000, k = Math.min(4, Math.floor(u / 2200)), w = (u - k * 2200) / 2200, f = ease(w / .45);
      var Rp, th, inU = false;
      if (k < 4) { var R0 = k ? RR[k - 1] : RR[0], th0 = k ? TH[k - 1] : TH[0]; Rp = lerp(R0, RR[k], f); th = lerp(th0, TH[k], f); }
      else { Rp = lerp(RR[3], 0, f); th = lerp(TH[3], -58, f); inU = f > .6; }
      ring.setAttribute('transform', 'rotate(' + Rp.toFixed(1) + ' ' + cx + ' ' + cy + ')');
      H.setAttribute('transform', 'translate(' + hx + ',' + hy + ') rotate(' + (Rp - (90 - TH[0])).toFixed(1) + ')');
      var wa = (th + Rp) * Math.PI / 180, rr = inU ? r + 22 : r, ox = cx + rr * Math.cos(wa), oy = cy + rr * Math.sin(wa);
      oto.setAttribute('transform', 'translate(' + ox.toFixed(1) + ',' + oy.toFixed(1) + ')');
      labA.setAttribute('transform', 'rotate(' + (-Rp).toFixed(1) + ' ' + labA.getAttribute('x') + ' ' + labA.getAttribute('y') + ')'); labU.setAttribute('transform', 'rotate(' + (-Rp).toFixed(1) + ' ' + labU.getAttribute('x') + ' ' + labU.getAttribute('y') + ')');
      if (k !== last) { last = k; rows.forEach(function (rw, i) { rw.setAttribute('opacity', i === k ? 1 : i < k ? .8 : .45); }); hl.setAttribute('y', 330 + k * 40 - 24); hl.setAttribute('opacity', 1); }
      nys.textContent = k === 1 ? '眩晕 + 旋转向上眼震：潜伏数秒，持续 <1 分钟' : k === 4 && inU ? '耳石回到椭圆囊，不再刺激半规管' : ''; nys.setAttribute('fill', k === 1 ? 'var(--lesion)' : 'var(--ok)');
    };
  }

  /* ---------- 时长 ---------- */
  function rDur() {
    var g = L.root;
    title('眩晕持续多久？时间尺上一目了然');
    var X0 = 210, X1 = 920, LMAX = Math.log10(2.6e6), xs = function (sec) { return X0 + (X1 - X0) * Math.log10(sec) / LMAX; };
    panel(g, 20, 48, 920, 400);
    S('line', { x1: X0, y1: 420, x2: X1, y2: 420, class: 'ax' }, g);
    [['1 秒', 1], ['10 秒', 10], ['1 分', 60], ['10 分', 600], ['1 小时', 3600], ['', 43200], ['1 天', 86400], ['1 周', 604800], ['1 月', 2.6e6]].forEach(function (tk) { var x = xs(tk[1]); S('line', { x1: x, y1: 70, x2: x, y2: 424, class: 'gridl' }, g); T(g, x, 440, tk[0], { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); });
    var B = [
      ['BPPV', 5, 60, 'var(--stt)', '体位诱发，反复发作'],
      ['后循环 TIA', 120, 10800, 'var(--dor)', '常伴其他脑干症状'],
      ['前庭性偏头痛', 300, 259200, 'var(--cn)', '偏头痛史，畏光畏声'],
      ['梅尼埃病', 1200, 43200, 'var(--vis)', '+ 波动性耳聋、耳鸣、耳闷'],
      ['前庭神经炎', 86400, 1209600, 'var(--org)', '持续性，无耳聋'],
      ['后循环卒中', 3600, 2.6e6, 'var(--lesion)', '持续 + 中枢体征']
    ];
    var bars = B.map(function (b, i) {
      var y = 84 + i * 54, G = S('g', null, g);
      T(G, 196, y + 20, b[0], { 'font-size': 14.5, 'text-anchor': 'end', class: 't-b', fill: b[3] });
      var r = S('rect', { x: xs(b[1]), y: y + 4, width: 0, height: 22, rx: 6, fill: b[3], opacity: .8 }, G);
      var lb = T(G, 0, y + 20, b[4], { 'font-size': 12.5, opacity: 0 });
      return { r: r, w: xs(b[2]) - xs(b[1]), lb: lb, x2: xs(b[2]), x1: xs(b[1]) };
    });
    bullets(g, 36, 470, ['发作性 + 体位诱发 → BPPV；发作性 + 耳聋耳鸣 → 梅尼埃病；急性持续 + 无耳聋 → 前庭神经炎（但要排除小脑、脑干卒中）', '老年人 + 血管危险因素 + 伴复视、构音障碍、共济失调 → 按后循环缺血处理'], 900, 13.5);
    seq.tick = function (t) {
      bars.forEach(function (b, i) {
        var f = ease((t - 300 - i * 700) / 900);
        b.r.setAttribute('width', (b.w * f).toFixed(1));
        b.lb.setAttribute('opacity', f > .9 ? 1 : 0);
        var right = b.x2 + 8 + 160 < 935; b.lb.setAttribute('x', right ? b.x2 + 8 : b.x1 - 8); b.lb.setAttribute('text-anchor', right ? 'start' : 'end');
      });
    };
  }

  /* ---------- 听力 ---------- */
  function rHear() {
    var g = L.root;
    var C = [{ t: '正常', c: 'var(--ok)', web: 0, ac: 40, bc: 20, rin: 'Rinne 阳性：气导 > 骨导' }, { t: '右耳传导性耳聋', c: 'var(--stt)', web: -1, ac: 14, bc: 26, rin: 'Rinne 阴性：骨导 > 气导' }, { t: '右耳感音神经性耳聋', c: 'var(--lesion)', web: 1, ac: 18, bc: 9, rin: 'Rinne 阳性，但气导、骨导都缩短' }];
    seq.cols = C.map(function (c, i) {
      var x = 20 + i * 310, G = S('g', null, g);
      S('rect', { x: x, y: 18, width: 300, height: 512, rx: 12, class: 'pc' }, G);
      T(G, x + 150, 46, c.t, { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      T(G, x + 16, 76, 'Weber 试验：', { 'font-size': 12.5, class: 't-mut' }); T(G, x + 16, 94, '音叉放在额部正中', { 'font-size': 12.5, class: 't-mut' });
      var hx = x + 150, hy = 176;
      Sh.headBase(G, hx, hy, 46, 58); [-1, 1].forEach(function (s) { Sh.eye(G, hx + s * 20, hy - 6, 10, { side: s }); }); window.Atlas.lips(G, hx, hy + 33, 14);
      if (i) S('ellipse', { cx: hx - 49, cy: hy + 4, rx: 12, ry: 21, fill: 'none', stroke: c.c, 'stroke-width': 2.5 }, G);
      S('path', { d: 'M' + (hx - 6) + ',' + (hy - 104) + ' L' + (hx - 6) + ',' + (hy - 74) + ' M' + (hx + 6) + ',' + (hy - 104) + ' L' + (hx + 6) + ',' + (hy - 74) + ' M' + (hx - 6) + ',' + (hy - 74) + ' Q' + hx + ',' + (hy - 66) + ' ' + (hx + 6) + ',' + (hy - 74) + ' M' + hx + ',' + (hy - 70) + ' L' + hx + ',' + (hy - 56), class: 'fork' }, G);
      T(G, hx - 60, hy + 44, '右', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(G, hx + 60, hy + 44, '左', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
      var waves = [0, 1, 2].map(function () { return S('path', { class: 'wave' }, G); });
      T(G, hx, hy + 74, c.web === 0 ? '居中（两耳一样响）' : c.web < 0 ? '偏向患侧（右）' : '偏向健侧（左）', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      S('line', { x1: x + 16, y1: 290, x2: x + 284, y2: 290, stroke: 'var(--line)' }, G);
      T(G, x + 16, 314, 'Rinne 试验：比较右耳气导与骨导', { 'font-size': 12.5, class: 't-mut' });
      var bx = x + 80, MAX = 44, sc = 190 / MAX;
      T(G, x + 70, 352, '气导', { 'font-size': 13, 'text-anchor': 'end' }); T(G, x + 70, 392, '骨导', { 'font-size': 13, 'text-anchor': 'end' });
      var ra = S('rect', { x: bx, y: 338, width: 0, height: 20, rx: 5, fill: c.c, opacity: .85 }, G), rb = S('rect', { x: bx, y: 378, width: 0, height: 20, rx: 5, fill: c.c, opacity: .45 }, G);
      S('line', { x1: bx + 40 * sc, y1: 330, x2: bx + 40 * sc, y2: 406, stroke: 'var(--mut)', 'stroke-dasharray': '3 3' }, G); T(G, bx + 40 * sc, 424, '正常气导', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' });
      var tA = T(G, bx, 352, '', { 'font-size': 12, class: 't-b' }), tB = T(G, bx, 392, '', { 'font-size': 12, class: 't-b' });
      Sh.block(G, x + 16, 460, c.rin, { size: 14, width: 270, attrs: { class: 't-b', fill: c.c } });
      T(G, x + 16, 508, ['', '外耳、中耳病变（耵聍、中耳炎）', '内耳、听神经（梅尼埃、听神经瘤）'][i], { 'font-size': 12.5, class: 't-mut' });
      return { c: c, waves: waves, hx: hx, hy: hy, ra: ra, rb: rb, tA: tA, tB: tB, bx: bx, sc: sc };
    });
    seq.tick = function (t) {
      seq.cols.forEach(function (o) {
        o.waves.forEach(function (w, k) {
          var ph = ((t / 900) + k / 3) % 1, rr = 10 + ph * 46, dir = o.c.web;
          if (dir === 0) w.setAttribute('d', 'M' + (o.hx - rr) + ',' + (o.hy - 10) + ' Q' + o.hx + ',' + (o.hy - 10 - rr * .6) + ' ' + (o.hx + rr) + ',' + (o.hy - 10));
          else { var sx = o.hx + dir * -1 * 0 + dir * rr * .2; w.setAttribute('d', 'M' + (o.hx + dir * 4) + ',' + (o.hy - 60 + rr * .9) + ' q' + (dir * rr * .5) + ',' + (-rr * .2) + ' ' + (-dir * 0 + (dir > 0 ? 1 : -1) * Math.abs(dir) * (24 + rr)) + ',' + (rr * .4)); }
          w.setAttribute('opacity', (1 - ph).toFixed(2));
          w.setAttribute('stroke', o.c.c);
        });
        var f = ease((t - 400) / 2600);
        o.ra.setAttribute('width', (o.c.ac * o.sc * f).toFixed(1)); o.rb.setAttribute('width', (o.c.bc * o.sc * f).toFixed(1));
        o.tA.setAttribute('x', (o.bx + o.c.ac * o.sc * f + 6).toFixed(1)); o.tB.setAttribute('x', (o.bx + o.c.bc * o.sc * f + 6).toFixed(1));
        o.tA.textContent = f > .95 ? o.c.ac + ' 秒' : ''; o.tB.textContent = f > .95 ? o.c.bc + ' 秒' : '';
      });
    };
  }

  var TABLE = '<h2>周围性与中枢性眩晕</h2><div class="tw"><table><tr><th></th><th>周围性</th><th>中枢性</th></tr>' +
    '<tr><td>眩晕</td><td>重，持续短（数秒至数天）</td><td>较轻，持续长（数周至数月）</td></tr>' +
    '<tr><td>眼震</td><td>幅度小，水平或水平加旋转，快相向健侧；固视时减弱</td><td>幅度大、形式多变（可垂直、纯旋转），方向不一致；固视不减弱</td></tr>' +
    '<tr><td>倾倒</td><td>与眼震慢相一致，与头位有关</td><td>方向不定，与头位无一定关系</td></tr><tr><td>前庭功能试验</td><td>无反应或反应减弱</td><td>反应正常</td></tr>' +
    '<tr><td>自主神经症状</td><td>恶心呕吐、出汗明显</td><td>少或不明显</td></tr>' +
    '<tr><td>耳鸣、耳聋</td><td>常有</td><td>少有</td></tr>' +
    '<tr><td>脑损害体征</td><td>无</td><td>脑神经损害、瘫痪、抽搐等</td></tr>' +
    '<tr><td>常见病</td><td>梅尼埃病、前庭神经炎、BPPV、迷路炎</td><td>椎-基底动脉系统血管病、小脑和脑干病变、听神经瘤、第四脑室肿瘤、颞叶癫痫</td></tr></table></div><p class="en">教材表 3-8（p70）</p>';
  var HTML = {
    types: TABLE + '<div class="box warn"><b class="t">易错</b>眩晕伴复视、构音障碍、吞咽困难、共济失调或交叉性瘫痪、感觉障碍 → 中枢性，按后循环缺血处理；单纯前庭神经病变不会出现指鼻试验阳性。</div>' +
      '<p>头晕分两类：系统性眩晕（前庭系统病变，有旋转感）与非系统性眩晕（头昏、眼前发黑，见于心血管、贫血、眼部疾病等）。</p>',
    nystagmus: '<h2>眼震</h2><ul><li>眼震由<b>慢相</b>（病理性漂移）和<b>快相</b>（中枢纠正）组成，以快相方向命名</li>' +
      '<li><b>周围性</b>：水平或水平旋转、方向固定，快相向健侧；<b>固视可抑制</b></li><li><b>中枢性</b>：垂直、纯旋转、方向随注视改变；固视不能抑制</li>' +
      '<li>单眼眼震（外展眼）见于核间性眼肌麻痹，见 <a href="eye.html#ino">眼球运动页</a></li></ul>',
    bppv: '<h2>良性阵发性位置性眩晕（BPPV）</h2><ul><li>最常见的周围性眩晕；耳石从椭圆囊脱落进入半规管，<b>后半规管</b>最常见</li>' +
      '<li>翻身、躺下、抬头时诱发短暂旋转性眩晕，<b>持续不到 1 分钟</b>；无耳聋、耳鸣</li>' +
      '<li><b>Dix-Hallpike 试验</b>：头转 45° 后迅速仰卧悬头 → 潜伏数秒后出现旋转向上眼震，持续 <1 分钟，反复检查减弱（疲劳性）</li>' +
      '<li>治疗：<b>耳石复位</b>（Epley 手法）；前庭抑制剂只短期使用</li></ul>',
    duration: '<h2>按时长快速分诊</h2><div class="tw"><table><tr><th>疾病</th><th>时长</th><th>特点</th></tr>' +
      '<tr><td>BPPV</td><td>数秒至 1 分钟</td><td>体位诱发</td></tr><tr><td>后循环 TIA</td><td>数分钟至数小时</td><td>伴其他脑干症状</td></tr>' +
      '<tr><td>梅尼埃病</td><td>20 分钟至 12 小时</td><td>波动性感音神经性耳聋、耳鸣、耳闷胀</td></tr><tr><td>前庭性偏头痛</td><td>5 分钟至 72 小时</td><td>偏头痛病史</td></tr>' +
      '<tr><td>前庭神经炎</td><td>持续数天</td><td>前驱感染，无耳聋</td></tr><tr><td>后循环卒中</td><td>持续</td><td>中枢体征</td></tr></table></div>',
    hearing: '<h2>Rinne 与 Weber 试验</h2><div class="tw"><table><tr><th></th><th>传导性耳聋</th><th>感音神经性耳聋</th></tr>' +
      '<tr><td>病变</td><td>外耳、中耳</td><td>内耳、听神经</td></tr><tr><td>Rinne</td><td>骨导 > 气导（阴性）</td><td>气导 > 骨导（阳性），但都缩短</td></tr>' +
      '<tr><td>Weber</td><td>偏向患侧</td><td>偏向健侧</td></tr><tr><td>举例</td><td>耵聍栓塞、中耳炎、鼓膜穿孔</td><td>梅尼埃病、听神经瘤、噪声性、药物（氨基糖苷类）</td></tr></table></div>' +
      '<div class="box tip"><b class="t">记忆</b>传导性：骨导好、偏患侧（周围安静，听骨传的声音更清楚）；感音神经性：都差、偏健侧。</div>'
  };
  Sh.mount({
    title: '眩晕、眼震与听力',
    sub: '周围性与中枢性眩晕鉴别；眼震的方向与固视抑制；BPPV 与耳石复位；按眩晕时长分诊；Rinne、Weber 试验',
    items: ITEMS, defaultId: 'types', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'vA', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:var(--mut)' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '周围 vs 中枢'
  });
})();
