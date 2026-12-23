(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', RED = 'var(--acc)', BLUE = 'var(--stt)', GRN = 'var(--dcml)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', MOT = 'var(--mot)', LES = 'var(--lesion)';
  var VEIN = 'var(--stt)', CLOT = 'var(--lesion)', NERVE = 'var(--org)';
  var ITEMS = [
    { id: 'sss', name: '上矢状窦血栓：高颅压为主', short: '上矢状窦血栓', group: '脑静脉血栓形成', cap: '最常见的 CVT，多为非感染性；静脉回流和脑脊液吸收受阻 → 高颅压，可伴癫痫和局灶体征', tourMs: 12000 },
    { id: 'cav', name: '海绵窦血栓：眼球突出 + 眼肌麻痹', short: '海绵窦血栓', group: '脑静脉血栓形成', cap: '多为感染性（面部危险三角区）；眶周水肿、眼球突出，窦内Ⅲ、Ⅳ、Ⅵ、Ⅴ1 受损', tourMs: 11000 },
    { id: 'lat', name: '侧窦血栓：中耳炎、乳突炎', short: '侧窦血栓', group: '脑静脉血栓形成', cap: '中耳炎、乳突炎扩散到乙状窦；高颅压、展神经麻痹、颈静脉孔综合征；压颈试验患侧不升', tourMs: 11000 },
    { id: 'cvtdx', name: 'CVT 影像与治疗：空三角征、MRV、抗凝', short: '影像与治疗', group: '脑静脉血栓形成', cap: 'CT 增强空三角征；MRV 是最好的无创检查；尽早低分子肝素抗凝，少量出血不是绝对禁忌', tourMs: 11000 },
    { id: 'asa', name: '脊髓前动脉综合征', short: '脊髓前动脉', group: '脊髓血管病', cap: '前 2/3 梗死：根痛 → 截瘫 + 痛温觉缺失、深感觉保留 + 尿便障碍；MRI 铅笔征、鹰眼征', tourMs: 11000 },
    { id: 'psa', name: '脊髓后动脉综合征与中央动脉综合征', short: '后动脉 / 中央动脉', group: '脊髓血管病', cap: '后动脉：深感觉缺失 + 感觉性共济失调；中央动脉：节段性下运动神经元瘫', tourMs: 10000 },
    { id: 'svm', name: '脊髓血管畸形与间歇性跛行', short: '血管畸形 / 跛行', group: '脊髓血管病', cap: '硬脊膜动静脉瘘最常见：中老年男性、渐进性截瘫，激素可加重；间歇性跛行分三种', tourMs: 11000 },
    { id: 'stage', name: '脊髓压迫症：髓外压迫三期', short: '压迫三期', group: '脊髓压迫症', cap: '髓外：根痛期 → 部分受压（半切）→ 完全受压（横贯），感觉障碍自下而上；髓内自上而下', tourMs: 12000 },
    { id: 'loc3', name: '髓内、髓外硬膜内、硬膜外病变鉴别', short: '横向定位', group: '脊髓压迫症', cap: '造影：髓内梭形膨大、髓外硬膜内杯口状、硬膜外锯齿状；严重梗阻见 Froin 综合征', tourMs: 11000 },
    { id: 'vs', name: '急性脊髓炎、脊髓压迫症、脊髓血管病鉴别', short: '三者鉴别', group: '脊髓压迫症', cap: '脊髓炎：病前感染、数天达峰、无梗阻；压迫症：进展慢、根痛、梗阻；血管病：卒中样起病', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { sss: rSSS, cav: rCav, lat: rLat, cvtdx: rDx, asa: rASA, psa: rPSA, svm: rSVM, stage: rStage, loc3: rLoc3, vs: rVs };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w, lh: Math.round((size || 13.5) * 1.45) }) + 4; }); return y; }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { class: 'halo', 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || 'var(--ink)'; return t; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function lead(g, x1, y1, x2, y2, color) { S('path', { d: 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, fill: 'none', stroke: color || 'var(--mut)', 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }, g); S('circle', { cx: x2, cy: y2, r: 3, fill: color || 'var(--mut)' }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function tube(g, d, w, col) { S('path', { d: d, fill: 'none', stroke: col || VEIN, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return S('path', { d: d, fill: 'none', stroke: '#cfe0f5', 'stroke-width': Math.max(1.5, w * .35), 'stroke-linecap': 'round', 'stroke-dasharray': '2 12', opacity: .9 }, g); }
  function box(g, x, y, w, h, s, o) {
    o = o || {}; var fs = o.size || 13, lh = Math.round(fs * 1.35);
    H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', sw: o.stroke ? 2 : 1.2, rx: 9, dash: o.dash });
    var lines = Sh.wrap(s, (w - 16) / fs), y0 = y + h / 2 - (lines.length - 1) * lh / 2 + fs * .36;
    lines.forEach(function (ln, j) { var t = T(g, x + w / 2, y0 + j * lh, ln, { 'font-size': fs, 'text-anchor': 'middle', 'font-weight': o.w || 600 }); if (o.color) t.style.fill = o.color; });
  }

  /* ---------- 上矢状窦血栓 ---------- */
  function rSSS() {
    var g = L.root;
    title('上矢状窦血栓：静脉回流和脑脊液吸收同时受阻');
    panel(20, 48, 560, 484, '正中矢状面：硬脑膜静脉窦', VEIN);
    var hd = S('g', null, g);
    S('path', { d: 'M86,350 C74,214 168,118 300,112 C426,106 528,186 532,306 C534,386 506,436 456,466 L448,528 L336,528 L326,476 C252,476 150,446 108,404 Z', class: 'skinF' }, hd);
    S('path', { d: 'M108,344 C102,228 184,136 300,132 C412,128 506,202 510,304 C512,370 488,410 450,436 C410,456 360,452 320,446 C250,440 170,420 132,392 C116,378 110,362 108,344 Z', fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.2 }, hd);
    S('path', { d: 'M196,300 C236,258 344,250 404,292', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 7, opacity: .35 }, hd);
    S('ellipse', { cx: 410, cy: 408, rx: 50, ry: 28, fill: 'var(--gm)', opacity: .65 }, hd);
    S('path', { d: 'M332,356 C336,400 340,440 344,476 L370,476 C368,440 362,400 356,352 Z', fill: 'var(--tis2)', stroke: 'var(--edge)' }, hd);
    lbl(hd, 70, 300, '前', MUT, 'end', 12); lbl(hd, 542, 300, '后', MUT, 'start', 12);
    var flows = [];
    var dS = 'M120,262 C140,170 210,138 300,134 C400,130 486,188 500,282 C504,322 494,356 472,384';
    flows.push(tube(g, dS, 15));
    flows.push(tube(g, 'M176,252 C226,204 304,192 362,226', 8));
    flows.push(tube(g, 'M362,226 C404,258 442,324 472,384', 10));
    flows.push(tube(g, 'M472,384 C440,400 412,404 394,422 C380,436 384,460 390,486 L392,528', 13));
    S('circle', { cx: 472, cy: 386, r: 13, fill: VEIN }, g);
    [[220, 146], [300, 133], [384, 144]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1] - 12, r: 6, fill: 'var(--csf)', stroke: 'var(--csf-edge)' }, g); });
    var lb = S('g', null, g);
    lbl(lb, 300, 102, '上矢状窦', VEIN, 'middle', 13); lbl(lb, 240, 236, '下矢状窦', VEIN, 'middle', 12); lbl(lb, 446, 300, '直窦', VEIN, 'start', 12);
    lbl(lb, 492, 404, '窦汇', VEIN, 'start', 12); lbl(lb, 372, 452, '横窦 → 乙状窦', VEIN, 'end', 12); lbl(lb, 412, 520, '颈内静脉', VEIN, 'start', 12);
    lead(lb, 196, 96, 220, 132, 'var(--csf-edge)'); lbl(lb, 60, 92, '蛛网膜颗粒：吸收脑脊液', 'var(--csf-edge)', 'start', 12);
    var clot = S('ellipse', { cx: 416, cy: 156, rx: 2, ry: 2, fill: CLOT, transform: 'rotate(32 416 156)' }, g);
    var cong = S('path', { d: 'M150,250 C170,176 228,152 300,150 C370,148 420,168 446,196 L420,232 C392,206 352,196 300,196 C244,198 206,216 186,262 Z', fill: LES, opacity: 0 }, g);
    var eff = G(g);
    lbl(eff, 300, 214, '回流受阻：脑水肿、出血性梗死', LES, 'middle', 13);
    lbl(eff, 300, 318, '脑脊液吸收↓ → 颅内压↑', LES, 'middle', 13.5);
    panel(596, 48, 344, 484, '临床表现（教材 p198）', LES);
    var rt = S('g', null, g);
    var y = bullets(rt, 612, 106, ['最常见，多为非感染性：产褥期、口服避孕药、妊娠、脱水、易栓症', '高颅压是主要表现：头痛（75%–95%，常是首发或唯一症状）、喷射性呕吐、视乳头水肿、搏动性耳鸣', '婴幼儿：颅缝分离、囟门隆起、额浅静脉怒张', '静脉性梗死或出血：癫痫、偏瘫、失语、偏盲；后部血栓意识障碍更明显', '老年人可仅有头痛、头晕'], 312, 13.5);
    var dt = S('g', null, g);
    var dx = 632, dy = Math.max(y + 8, 430);
    S('rect', { x: dx, y: dy, width: 92, height: 80, rx: 8, fill: '#111' }, dt);
    S('path', { d: 'M' + (dx + 10) + ',' + (dy + 70) + ' C' + (dx + 16) + ',' + (dy + 20) + ' ' + (dx + 76) + ',' + (dy + 20) + ' ' + (dx + 82) + ',' + (dy + 70), fill: 'none', stroke: '#ddd', 'stroke-width': 4 }, dt);
    S('path', { d: 'M' + (dx + 34) + ',' + (dy + 26) + ' L' + (dx + 58) + ',' + (dy + 26) + ' L' + (dx + 46) + ',' + (dy + 48) + ' Z', fill: '#6a6a6a', stroke: '#f4f4f4', 'stroke-width': 3.2 }, dt);
    Sh.block(dt, dx + 104, dy + 26, 'CT 增强“空三角征”：窦壁强化呈三角形，中间是等密度血栓', { size: 12.5, width: 196, lh: 17 });
    seq.tick = function (t) {
      flows.forEach(function (f, i) { var stop = t > 2000 && i === 0; f.setAttribute('stroke-dashoffset', stop ? 0 : (-(t / 40) % 14).toFixed(1)); });
      var e = Sh.ease(Math.min(1, Math.max(0, (t - 1200) / 1600)));
      clot.setAttribute('rx', (2 + 26 * e).toFixed(1)); clot.setAttribute('ry', (2 + 7 * e).toFixed(1));
      cong.setAttribute('opacity', (.26 * Sh.ease(Math.min(1, Math.max(0, (t - 2400) / 1200)))).toFixed(2));
      if (t > 3000 && !eff.__on) { eff.__on = 1; Sh.fade(eff, 1, 500); }
    };
  }

  /* ---------- 海绵窦血栓 ---------- */
  function rCav() {
    var g = L.root;
    title('海绵窦血栓：窦内走行的脑神经一起受累');
    panel(20, 48, 470, 484, '冠状面：海绵窦（垂体两侧）', VEIN);
    var cs = S('g', null, g);
    S('path', { d: 'M186,350 C186,402 304,402 304,350 L318,350 C318,440 172,440 172,350 Z', fill: 'var(--tis2)', stroke: 'var(--edge)' }, cs);
    S('rect', { x: 186, y: 410, width: 118, height: 70, rx: 8, fill: 'var(--pan)', stroke: 'var(--edge)' }, cs);
    lbl(cs, 245, 452, '蝶窦', MUT, 'middle', 12, 600);
    S('ellipse', { cx: 245, cy: 356, rx: 40, ry: 26, fill: '#e7b0b0', stroke: '#a85a5a' }, cs);
    lbl(cs, 245, 360, '垂体', 'var(--org)', 'middle', 12);
    var sin = [];
    [[150, 'R'], [340, 'L']].forEach(function (p) {
      var cx = p[0];
      sin.push(S('ellipse', { cx: cx, cy: 350, rx: 52, ry: 50, fill: 'color-mix(in srgb,' + VEIN + ' 22%,var(--pan))', stroke: VEIN, 'stroke-width': 2 }, cs));
      var ix = cx + (p[1] === 'R' ? 12 : -12);
      S('circle', { cx: ix, cy: 360, r: 15, fill: '#d24c44', stroke: '#8f2a24' }, cs);
      S('circle', { cx: ix + (p[1] === 'R' ? 10 : -10), cy: 384, r: 5.5, fill: NERVE }, cs);
      var wx = cx + (p[1] === 'R' ? -38 : 38);
      [312, 334, 356, 378].forEach(function (yy) { S('circle', { cx: wx, cy: yy, r: 6, fill: NERVE, stroke: 'var(--sym)' }, cs); });
    });
    var lb = S('g', null, g);
    [['Ⅲ 动眼神经', 312], ['Ⅳ 滑车神经', 334], ['Ⅴ1 眼神经', 356], ['Ⅴ2 上颌神经', 378]].forEach(function (a) { lead(lb, 100, a[1] - 4, 106, a[1], NERVE); lbl(lb, 96, a[1], a[0], NERVE, 'end', 12); });
    lead(lb, 100, 430, 172, 386, NERVE); lbl(lb, 96, 434, 'Ⅵ（窦内）', NERVE, 'end', 12);
    lead(lb, 150, 470, 162, 372, '#8f2a24'); lbl(lb, 150, 488, '颈内动脉（窦内）', 'var(--lesion)', 'middle', 12);
    lbl(lb, 150, 292, '右海绵窦', VEIN, 'middle', 12.5); lbl(lb, 340, 292, '左海绵窦', VEIN, 'middle', 12.5);
    var clot = S('ellipse', { cx: 340, cy: 350, rx: 0, ry: 0, fill: CLOT, opacity: .55 }, g);
    var spread = G(g);
    S('path', { d: 'M294,330 C260,316 230,316 196,330', fill: 'none', stroke: CLOT, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'marker-end': 'url(#tA)' }, spread);
    lbl(spread, 245, 314, '经海绵间窦波及对侧', CLOT, 'middle', 12);
    panel(506, 48, 434, 484, '感染从哪里来、表现是什么', LES);
    var fc = S('g', null, g);
    S('ellipse', { cx: 590, cy: 150, rx: 50, ry: 62, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.4 }, fc);
    S('path', { d: 'M590,128 L566,180 L614,180 Z', fill: LES, opacity: .3, stroke: LES, 'stroke-width': 1.6 }, fc);
    S('circle', { cx: 604, cy: 164, r: 5, fill: '#e8963a' }, fc);
    [[570, 124], [610, 124]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 9, ry: 5, fill: '#fff', stroke: 'var(--skin-edge)' }, fc); S('circle', { cx: p[0], cy: p[1], r: 3, fill: '#3b2c22' }, fc); });
    S('path', { d: 'M604,160 C628,140 630,118 616,104 C604,92 586,92 572,96', fill: 'none', stroke: CLOT, 'stroke-width': 2, 'marker-end': 'url(#tA)' }, fc);
    Sh.block(fc, 656, 104, '面部“危险三角区”疖肿、鼻窦炎 → 面静脉、眼静脉 → 海绵窦（多为感染性）', { size: 13, width: 268, lh: 18 });
    var rt = S('g', null, g);
    bullets(rt, 524, 252, ['眼静脉回流受阻：眶周、眼睑、结膜水肿，眼球突出', '窦内脑神经受损：Ⅲ、Ⅳ、Ⅵ 麻痹 → 眼肌麻痹、上睑下垂、复视、瞳孔散大；Ⅴ1 → 额部感觉减退、角膜反射减弱', '全身感染症状：发热、头痛、呕吐，甚至意识障碍', '可经海绵间窦扩散到对侧，出现双侧症状；并发脑膜炎、脑脓肿'], 400, 13.5);
    seq.tick = function (t) {
      var e = Sh.ease(Math.min(1, Math.max(0, (t - 600) / 1600)));
      clot.setAttribute('rx', (50 * e).toFixed(1)); clot.setAttribute('ry', (48 * e).toFixed(1));
      if (t > 2600 && !spread.__on) { spread.__on = 1; Sh.fade(spread, 1, 500); }
    };
  }

  /* ---------- 侧窦血栓 ---------- */
  function rLat() {
    var g = L.root;
    title('侧窦（横窦、乙状窦）血栓：常继发于中耳炎、乳突炎');
    panel(20, 48, 470, 484, '颅底侧面示意：乙状窦紧贴乳突', VEIN);
    var b = S('g', null, g);
    S('path', { d: 'M40,230 C120,170 330,150 470,190 L470,520 L40,520 Z', fill: 'var(--tis2)', opacity: .45 }, b);
    var mast = S('g', null, g);
    for (var i = 0; i < 14; i++) { var a = i * 2.4, r = 10 + (i % 4) * 9; S('circle', { cx: 150 + Math.cos(a) * r, cy: 340 + Math.sin(a) * r * .8, r: 9, fill: 'var(--pan)', stroke: 'var(--edge)' }, mast); }
    lbl(mast, 150, 406, '乳突小房', MUT, 'middle', 12);
    S('ellipse', { cx: 96, cy: 282, rx: 24, ry: 18, fill: 'var(--pan)', stroke: 'var(--edge)' }, mast);
    lbl(mast, 96, 260, '中耳', MUT, 'middle', 12);
    var inf = S('g', null, g);
    S('ellipse', { cx: 120, cy: 310, rx: 58, ry: 50, fill: '#e8963a', opacity: .22 }, inf);
    var fl = tube(g, 'M440,170 C380,176 320,188 280,214 C238,242 226,290 240,330 C252,366 262,384 266,410 L268,520', 18);
    lbl(g, 360, 168, '横窦', VEIN, 'middle', 12.5); lbl(g, 220, 252, '乙状窦', VEIN, 'end', 12.5); lbl(g, 280, 506, '颈内静脉', VEIN, 'start', 12.5);
    var clot = S('ellipse', { cx: 238, cy: 300, rx: 0, ry: 0, fill: CLOT, transform: 'rotate(80 238 300)' }, g);
    S('ellipse', { cx: 268, cy: 420, rx: 22, ry: 12, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, g);
    var cn = S('g', null, g);
    ['Ⅸ', 'Ⅹ', 'Ⅺ'].forEach(function (n, k) { S('path', { d: 'M' + (296 + k * 12) + ',398 L' + (304 + k * 12) + ',470', stroke: NERVE, 'stroke-width': 3, fill: 'none' }, cn); lbl(cn, 306 + k * 13, 488, n, NERVE, 'middle', 11.5); });
    lbl(cn, 340, 430, '颈静脉孔', MUT, 'start', 12, 600);
    var cn6 = S('g', null, g);
    S('path', { d: 'M330,250 L420,262', stroke: NERVE, 'stroke-width': 3, fill: 'none' }, cn6);
    lbl(cn6, 376, 286, 'Ⅵ 经岩尖 → 复视', NERVE, 'middle', 12);
    panel(506, 48, 434, 484, '表现与压颈试验（教材 p198）', LES);
    var rt = S('g', null, g);
    var y = bullets(rt, 524, 104, ['高颅压症状最主要：头痛、呕吐、视乳头水肿，严重者昏迷、癫痫', '展神经麻痹 → 复视', 'Ⅸ、Ⅹ、Ⅺ 受压 → 颈静脉孔综合征：吞咽困难、饮水呛咳、声音嘶哑、同侧胸锁乳突肌和斜方肌无力', '感染中毒症状：耳后乳突红肿热痛、发热寒战、白细胞增高'], 398, 13.5);
    var mg = S('g', null, g);
    var mx = 560, my = Math.max(y + 16, 400);
    lbl(mg, 524, my - 8, '腰穿压颈试验：', 'var(--ink)', 'start', 13.5);
    var bars = [];
    [['压患侧颈静脉', RED, .15], ['压健侧颈静脉', OK, .9]].forEach(function (p, k) {
      var x = mx + k * 190;
      S('rect', { x: x, y: my + 4, width: 18, height: 90, rx: 9, fill: 'var(--pan2)', stroke: 'var(--line)' }, mg);
      var bar = S('rect', { x: x + 3, y: my + 91, width: 12, height: 0, rx: 6, fill: p[1] }, mg);
      bars.push([bar, p[2], my]);
      lbl(mg, x + 28, my + 40, p[0], p[1], 'start', 12.5);
      lbl(mg, x + 28, my + 60, k ? '压力迅速升高' : '压力不升（窦已堵）', p[1], 'start', 12);
    });
    seq.tick = function (t) {
      fl.setAttribute('stroke-dashoffset', t > 1800 ? 0 : (-(t / 40) % 14).toFixed(1));
      var e = Sh.ease(Math.min(1, Math.max(0, (t - 500) / 1500)));
      clot.setAttribute('rx', (30 * e).toFixed(1)); clot.setAttribute('ry', (8 * e).toFixed(1));
      var u = Sh.ease(Math.min(1, Math.max(0, (t - 2200) / 1200)));
      bars.forEach(function (b) { var h = 84 * b[1] * u; b[0].setAttribute('height', h.toFixed(1)); b[0].setAttribute('y', (b[2] + 91 - h).toFixed(1)); });
    };
  }

  /* ---------- 影像与治疗 ---------- */
  function rDx() {
    var g = L.root;
    title('CVT 的影像诊断与治疗');
    panel(20, 48, 470, 484, '影像：先想到它，再用 MRV 证实', BLUE);
    var t1 = S('g', null, g);
    S('rect', { x: 40, y: 84, width: 200, height: 170, rx: 10, fill: '#0d0d0d' }, t1);
    S('path', { d: 'M54,240 C58,120 222,120 226,240', fill: 'none', stroke: '#e6e6e6', 'stroke-width': 6 }, t1);
    S('path', { d: 'M62,240 C66,136 214,136 218,240 Z', fill: '#6f6f6f' }, t1);
    S('path', { d: 'M122,124 L158,124 L140,156 Z', fill: '#707070', stroke: '#fafafa', 'stroke-width': 4.5 }, t1);
    lbl(t1, 140, 276, 'CT 增强：空三角征', 'var(--ink)', 'middle', 13);
    Sh.block(t1, 140, 296, '窦壁强化，中间等密度血栓；约 30% 的患者 CT 有异常', { size: 12, width: 196, lh: 16, attrs: { 'text-anchor': 'middle', fill: 'var(--mut)' } });
    var t2 = S('g', null, g);
    S('rect', { x: 268, y: 84, width: 200, height: 170, rx: 10, fill: '#0d0d0d' }, t2);
    var sss = S('path', { d: 'M290,226 C300,120 436,112 450,206', fill: 'none', stroke: '#f2f2f2', 'stroke-width': 7 }, t2);
    S('path', { d: 'M450,206 C446,224 430,232 404,236 M450,206 C452,226 446,236 440,246', fill: 'none', stroke: '#f2f2f2', 'stroke-width': 5 }, t2);
    var gap = S('path', { d: 'M318,140 C344,118 384,114 412,126', fill: 'none', stroke: '#0d0d0d', 'stroke-width': 10, opacity: 0 }, t2);
    [[330, 150], [360, 160], [396, 150]].forEach(function (p) { S('path', { d: 'M' + p[0] + ',' + p[1] + ' q8,14 2,30', fill: 'none', stroke: '#9a9a9a', 'stroke-width': 1.6 }, t2); });
    lbl(t2, 368, 276, 'MRV：最好的无创检查', 'var(--ink)', 'middle', 13);
    Sh.block(t2, 368, 296, '静脉窦内血流高信号缺失，远侧侧支形成', { size: 12, width: 196, lh: 16, attrs: { 'text-anchor': 'middle', fill: 'var(--mut)' } });
    var tb = S('g', null, g);
    var rows = [['MRI 时期', 'T1', 'T2'], ['急性期（1–5 天）', '等信号', '低信号'], ['亚急性期（1–2 周）', '高信号', '高信号'], ['恢复期（2 周后）', '重新出现流空', '']];
    rows.forEach(function (r, i) {
      var y = 362 + i * 30;
      S('rect', { x: 40, y: y - 20, width: 428, height: 28, rx: 6, fill: i ? 'var(--pan)' : 'var(--pan2)', stroke: 'var(--line)' }, tb);
      lbl(tb, 52, y, r[0], i ? 'var(--ink)' : MUT, 'start', 12.5, i ? 600 : 700);
      lbl(tb, 270, y, r[1], i === 2 ? LES : 'var(--ink)', 'middle', 12.5, 600); lbl(tb, 400, y, r[2], i === 2 ? LES : 'var(--ink)', 'middle', 12.5, 600);
    });
    lbl(tb, 40, 498, 'D-二聚体升高支持诊断，但正常也不能排除；DSA 现较少用于确诊', MUT, 'start', 12, 600);
    panel(506, 48, 434, 484, '治疗（教材 p200）', OK);
    var st = [['病因治疗', '感染性：足量敏感抗生素 + 处理原发灶；非感染性：纠正脱水、处理易栓因素', MUT], ['抗凝（核心）', '无禁忌尽早用低分子肝素；伴发的少量颅内出血不是绝对禁忌；之后口服华法林或新型抗凝药', OK], ['溶栓、介入', '抗凝后仍恶化、昏迷或静脉性梗死：可考虑，证据较弱', BLUE], ['对症', '甘露醇等降颅压，无效可去骨瓣减压；有癫痫发作者抗癫痫', PUR]];
    var els = [];
    st.forEach(function (s, i) {
      var gg = G(g), y = 92 + i * 92, hi = i === 1;
      H.rr(gg, 522, y, 402, 80, { fill: hi ? 'var(--okbg)' : 'var(--pan)', stroke: hi ? OK : 'var(--line)', sw: hi ? 2.2 : 1.2, rx: 10 });
      lbl(gg, 538, y + 26, s[0], s[2] === MUT ? 'var(--ink)' : s[2], 'start', 14);
      Sh.block(gg, 538, y + 50, s[1], { size: 12.5, width: 374, lh: 17 });
      els.push(gg);
    });
    var dp = G(g);
    Sh.block(dp, 524, 476, '直窦、深静脉血栓：丘脑、基底节受累，昏迷、去大脑强直，预后差', { size: 12.5, width: 400, lh: 17, attrs: { fill: 'var(--lesion)' } });
    els.push(dp);
    seq.tick = function (t) { seqIn(els, t, 400, 450); var e = Math.min(1, Math.max(0, (t - 1400) / 800)); gap.setAttribute('opacity', e.toFixed(2)); };
  }

  /* ---------- 脊髓前动脉综合征 ---------- */
  function rASA() {
    var g = L.root;
    title('脊髓前动脉综合征：前 2/3 梗死，后索保留');
    panel(20, 48, 470, 484, '横断面供血分区（后方在上）', MOT);
    var cx = 252, cy = 292, s = 2.05;
    var P = H.cord(g, cx, cy, s, { labels: false });
    var id = 'ac' + Math.random().toString(36).slice(2, 6), cp = S('clipPath', { id: id }, g); S('ellipse', { cx: cx, cy: cy, rx: 100 * s, ry: 74 * s }, cp);
    var ant = S('rect', { x: cx - 210, y: cy - 22 * s, width: 420, height: 200, fill: LES, opacity: .3, 'clip-path': 'url(#' + id + ')' }, g);
    var post = S('rect', { x: cx - 210, y: cy - 160, width: 420, height: 160 - 22 * s, fill: OK, opacity: .16, 'clip-path': 'url(#' + id + ')' }, g);
    S('circle', { cx: cx, cy: cy + 74 * s + 10, r: 10, fill: '#d24c44', stroke: '#8f2a24' }, g);
    S('path', { d: 'M' + cx + ',' + (cy + 74 * s) + ' L' + cx + ',' + (cy + 30), fill: 'none', stroke: '#d24c44', 'stroke-width': 3 }, g);
    [-1, 1].forEach(function (k) { S('circle', { cx: cx + k * 34 * s, cy: cy - 74 * s - 2, r: 7, fill: '#d24c44', stroke: '#8f2a24' }, g); });
    lbl(g, cx + 18, cy + 74 * s + 30, '脊髓前动脉', 'var(--lesion)', 'start', 13);
    lbl(g, cx + 34 * s + 12, cy - 74 * s - 6, '脊髓后动脉', 'var(--lesion)', 'start', 12.5);
    lbl(g, cx, cy - 92, '后 1/3：后索 → 深感觉保留', OK, 'middle', 13.5);
    lbl(g, cx, cy + 60, '前 2/3 缺血', LES, 'middle', 14);
    var tags = S('g', null, g);
    [['皮质脊髓束', -66, -12, MOT, -30], ['脊髓丘脑束', 66, 30, BLUE, 34], ['前角', -30, 24, ORG, -44]].forEach(function (a) { var p = P.at(a[1], a[2]), ox = a[4]; lead(tags, p[0] + ox, p[1] + 64, p[0], p[1], a[3]); lbl(tags, p[0] + ox, p[1] + 80, a[0], a[3], 'middle', 12.5); });
    panel(506, 48, 434, 484, '临床表现（教材 p331）', LES);
    var items = [['突发病损水平根痛', '常为首发症状'], ['截瘫：先弛缓后痉挛', '前角 + 锥体束；脊髓休克期后转为痉挛性瘫痪'], ['痛温觉缺失、深感觉保留', '传导束型分离性感觉障碍（后索不受累）'], ['尿便障碍明显', '多在 12 小时内达高峰'], ['好发中、下胸段', 'T4、L1 是供血交界区'], ['MRI T2：矢状位“铅笔征”、轴位“鹰眼征”', '']];
    var els = [];
    items.forEach(function (it, i) {
      var gg = G(g), y = 96 + i * 70;
      S('circle', { cx: 530, cy: y - 5, r: 6, fill: LES }, gg);
      lbl(gg, 544, y, it[0], 'var(--ink)', 'start', 14);
      if (it[1]) lbl(gg, 544, y + 22, it[1], MUT, 'start', 12.5, 600);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 300, 400); ant.setAttribute('opacity', (.22 + .14 * (0.5 + 0.5 * Math.sin(t / 300))).toFixed(2)); };
  }

  /* ---------- 后动脉与中央动脉 ---------- */
  function rPSA() {
    var g = L.root;
    title('脊髓后动脉综合征与中央动脉综合征');
    function sec(x, ttl, col, shade) {
      panel(x, 48, 300, 300, ttl, col);
      var cx = x + 150, cy = 210, s = 1.2;
      H.cord(g, cx, cy, s, { labels: false });
      var id = 'pc' + Math.random().toString(36).slice(2, 6), cp = S('clipPath', { id: id }, g); S('ellipse', { cx: cx, cy: cy, rx: 100 * s, ry: 74 * s }, cp);
      var sh = shade(cx, cy, s, id);
      return sh;
    }
    var a = sec(20, '脊髓后动脉综合征', GRN, function (cx, cy, s, id) { return S('rect', { x: cx - 130, y: cy - 100, width: 260, height: 100 - 6 * s, fill: LES, opacity: .32, 'clip-path': 'url(#' + id + ')' }, g); });
    var b = sec(330, '中央动脉（沟连合动脉）综合征', ORG, function (cx, cy, s, id) { return S('ellipse', { cx: cx - 26 * s, cy: cy + 14 * s, rx: 30 * s, ry: 30 * s, fill: LES, opacity: .32, 'clip-path': 'url(#' + id + ')' }, g); });
    var n1 = S('g', null, g);
    Sh.block(n1, 36, 316, '后索 + 后角受损：病变水平以下深感觉缺失、感觉性共济失调', { size: 13, width: 272, lh: 18 });
    var n2 = S('g', null, g);
    Sh.block(n2, 346, 316, '一侧前角及中央灰质：相应节段下运动神经元瘫、肌萎缩', { size: 13, width: 272, lh: 18 });
    panel(640, 48, 300, 300, '要点', MUT);
    bullets(g, 656, 104, ['后动脉侧支循环好，综合征少见，好发于动脉夹层', '后动脉：急性根痛，肌力和痛温觉保存，括约肌多不受累', '中央动脉：多无锥体束损害，也无感觉障碍'], 268, 13);
    panel(20, 360, 920, 172, '三种脊髓梗死对照', MOT);
    var rows = [['', '运动', '痛温觉', '深感觉', '括约肌'], ['脊髓前动脉', '截瘫（先软后硬）', '缺失', '保留', '明显障碍'], ['脊髓后动脉', '保存', '保存', '缺失 + 感觉性共济失调', '多不受累'], ['中央动脉', '节段性下运动神经元瘫', '无障碍', '无障碍', '—']];
    var tg = G(g);
    rows.forEach(function (r, i) {
      var y = 412 + i * 28;
      r.forEach(function (c, j) { var x = 40 + [0, 130, 360, 500, 740][j]; lbl(tg, x, y, c, i === 0 || j === 0 ? (j === 0 ? [MUT, MOT, GRN, ORG][i] : MUT) : 'var(--ink)', 'start', 13, i === 0 || j === 0 ? 700 : 600); });
      if (i) S('path', { d: 'M36,' + (y - 20) + ' L924,' + (y - 20), stroke: 'var(--line)', 'stroke-width': 1 }, tg);
    });
    seq.tick = function (t) { var p = (.22 + .16 * (0.5 + 0.5 * Math.sin(t / 300))).toFixed(2); a.setAttribute('opacity', p); b.setAttribute('opacity', p); if (t > 900 && !tg.__on) { tg.__on = 1; Sh.fade(tg, 1, 500); } };
  }

  /* ---------- 血管畸形与间歇性跛行 ---------- */
  function rSVM() {
    var g = L.root;
    title('脊髓血管畸形与三种间歇性跛行');
    panel(20, 48, 440, 484, '硬脊膜动静脉瘘（最常见的脊髓血管畸形）', VEIN);
    var cd = S('g', null, g);
    S('rect', { x: 80, y: 96, width: 300, height: 410, rx: 20, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, cd);
    lbl(cd, 92, 520, '硬脊膜', MUT, 'start', 11.5, 600);
    var cord = S('rect', { x: 170, y: 104, width: 120, height: 394, rx: 50, fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.4 }, cd);
    var ed = S('rect', { x: 170, y: 104, width: 120, height: 394, rx: 50, fill: LES, opacity: 0 }, g);
    var vv = S('g', { opacity: 0 }, g);
    var d = 'M200,120';
    for (var i = 0; i < 14; i++) d += ' q' + (i % 2 ? 18 : -18) + ',14 ' + (i % 2 ? 4 : -4) + ',27';
    S('path', { d: d, fill: 'none', stroke: VEIN, 'stroke-width': 5, 'stroke-linecap': 'round' }, vv);
    S('path', { d: d.replace('M200,120', 'M258,140'), fill: 'none', stroke: VEIN, 'stroke-width': 4, 'stroke-linecap': 'round', transform: 'translate(0,0)' }, vv);
    S('path', { d: 'M380,330 L330,330 C310,330 300,320 290,316', fill: 'none', stroke: NERVE, 'stroke-width': 4 }, cd);
    S('circle', { cx: 338, cy: 330, r: 8, fill: '#d24c44', stroke: '#8f2a24' }, g);
    lbl(g, 392, 322, '瘘口', 'var(--lesion)', 'start', 12.5);
    lbl(g, 440, 340, '（神经根袖处）', MUT, 'end', 11.5, 600);
    lbl(g, 92, 132, '髓周静脉', VEIN, 'start', 12);
    lbl(g, 92, 150, '扩张迂曲', VEIN, 'start', 12);
    var nt = G(g);
    Sh.block(nt, 230, 470, '静脉高压 → 脊髓水肿、缺血', { size: 13, width: 104, lh: 18, attrs: { 'text-anchor': 'middle', fill: 'var(--lesion)', 'font-weight': 700, class: 'halo' } });
    panel(476, 48, 464, 222, '硬脊膜动静脉瘘要点（教材 p331–332）', VEIN);
    var b1 = S('g', null, g);
    bullets(b1, 492, 104, ['50–60 岁男性多见（男:女 ≈ 5:1），出血少见', '渐进加重的双下肢无力、感觉障碍、尿便障碍，一般无疼痛', '激素、腰穿可使症状加重（激素可致不可逆损害）', 'MRI T2 背侧流空血管影，增强“虫噬样”；脊髓血管造影确诊'], 432, 13);
    panel(476, 282, 464, 250, '间歇性跛行三种来源', ORG);
    var cols = H.cols(g, 488, 318, 440, 204, [
      { t: '脊髓性', c: LES, lines: ['行走后下肢沉重、无力，休息缓解', '可伴尿便障碍', '见于脊髓 TIA'] },
      { t: '血管性', c: ORG, lines: ['下肢疼痛、苍白、皮温低', '足背动脉搏动减弱或消失'] },
      { t: '马尾性', c: BLUE, lines: ['腰椎管狭窄，腰骶痛', '感觉症状重于运动', '前屈减轻、后仰加重'] }
    ], [], { size: 12.5, lh: 16, ts: 14 });
    seq.tick = function (t) {
      var e = Sh.ease(Math.min(1, t / 1200));
      vv.setAttribute('opacity', e.toFixed(2));
      ed.setAttribute('opacity', (.2 * Sh.ease(Math.min(1, Math.max(0, (t - 1000) / 1200)))).toFixed(2));
      if (t > 1800 && !nt.__on) { nt.__on = 1; Sh.fade(nt, 1, 400); }
      seqIn(cols, t, 1200, 350);
    };
  }

  /* ---------- 髓外压迫三期 ---------- */
  function rStage() {
    var g = L.root;
    title('脊髓压迫症：髓外压迫的三个阶段');
    var ph = [['① 根痛期', '神经根痛：电击样、烧灼样，咳嗽用力时加重；相应皮节束带感', ORG, 9, ['root']], ['② 脊髓部分受压期', '一侧受压 → 脊髓半切综合征：同侧瘫痪和深感觉障碍、对侧痛温觉障碍', BLUE, 24, ['root', 'half']], ['③ 脊髓完全受压期', '横贯性损害：截瘫、平面以下各种感觉缺失、尿便障碍', LES, 40, ['root', 'half', 'all']]];
    var cards = [];
    ph.forEach(function (p, i) {
      var x = 20 + i * 310, cx = x + 140, cy = 190;
      var gg = S('g', null, g);
      var bg = S('rect', { x: x, y: 48, width: 300, height: 300, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 16, 74, p[0], p[2], 'start', 15);
      var cs = .62 * (i === 2 ? .88 : 1), sh = i === 2 ? 16 : i === 1 ? 7 : 0, ccx = cx - sh;
      S('circle', { cx: cx, cy: cy, r: 92, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }, gg);
      H.cord(gg, ccx, cy, cs, { labels: false });
      S('path', { d: 'M' + (ccx + 36 * cs * 1.6) + ',' + (cy - 44 * cs * 1.4) + ' C' + (cx + 70) + ',' + (cy - 70) + ' ' + (cx + 96) + ',' + (cy - 84) + ' ' + (cx + 128) + ',' + (cy - 84), fill: 'none', stroke: NERVE, 'stroke-width': 3 }, gg);
      S('ellipse', { cx: cx + 70 - p[3] * .3, cy: cy - 18, rx: p[3] * .45 + 8, ry: p[3] * .7 + 10, fill: '#c98f5f', stroke: '#8a5a32', 'stroke-width': 1.6 }, gg);
      if (p[4].indexOf('half') >= 0) { var id = 'hc' + i + Math.random().toString(36).slice(2, 5), cp = S('clipPath', { id: id }, gg); S('ellipse', { cx: ccx, cy: cy, rx: 100 * cs, ry: 74 * cs }, cp); S('rect', { x: i === 2 ? ccx - 80 : ccx, y: cy - 60, width: i === 2 ? 160 : 80, height: 120, fill: LES, opacity: .3, 'clip-path': 'url(#' + id + ')' }, gg); }
      Sh.block(gg, x + 16, 300, p[1], { size: 13, width: 272, lh: 18 });
      cards.push([bg, gg, p[2]]);
    });
    lbl(g, 304, 74, '肿瘤：髓外硬膜内', 'var(--org)', 'end', 12);
    panel(20, 360, 455, 172, '髓外病变：感觉障碍自下而上', ORG);
    panel(485, 360, 455, 172, '髓内病变：自上而下，马鞍回避', PUR);
    var b1 = S('g', null, g), b2 = S('g', null, g);
    bullets(b1, 36, 414, ['从下肢远端开始，逐渐上升到受压节段（尾侧重）', '根痛早而明显，对定位很有价值', '括约肌障碍出现较晚'], 420, 13);
    bullets(b2, 501, 414, ['早期出现病变节段分离性感觉障碍，根痛少见', '累及脊髓丘脑束后自病变节段向下发展，鞍区（S3–5）最后受累', '括约肌障碍出现早'], 420, 13);
    seq.tick = function (t) {
      var k = Math.min(2, Math.floor(t / 2200));
      cards.forEach(function (c, i) { c[0].setAttribute('stroke', i === k ? c[2] : 'var(--line)'); c[0].setAttribute('stroke-width', i === k ? 2.6 : 1); });
    };
  }

  /* ---------- 横向定位 ---------- */
  function rLoc3() {
    var g = L.root;
    title('压迫性病变在哪一层：髓内、髓外硬膜内、硬膜外');
    var defs = [['髓内', PUR, '胶质瘤多见', 'in', '梭形膨大'], ['髓外硬膜内', OK, '神经纤维瘤、脊膜瘤多见', 'ex', '杯口状'], ['硬膜外', ORG, '转移瘤、椎间盘突出多见', 'epi', '锯齿状']];
    var els = [];
    defs.forEach(function (d, i) {
      var x = 20 + i * 310, gg = G(g);
      S('rect', { x: x, y: 48, width: 300, height: 300, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 16, 74, d[0], d[1], 'start', 16);
      lbl(gg, x + 284, 74, d[2], MUT, 'end', 12, 600);
      var cx = x + 92, cy = 196;
      S('circle', { cx: cx, cy: cy, r: 70, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 4, opacity: .5 }, gg);
      S('circle', { cx: cx, cy: cy, r: 58, fill: 'var(--csf)', opacity: .6, stroke: 'var(--csf-edge)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, gg);
      var dx = d[3] === 'ex' ? -14 : d[3] === 'epi' ? -10 : 0;
      S('ellipse', { cx: cx + dx, cy: cy, rx: d[3] === 'in' ? 44 : 36, ry: d[3] === 'in' ? 34 : 28, fill: 'var(--wm)', stroke: 'var(--edge)', 'stroke-width': 1.4 }, gg);
      if (d[3] === 'in') S('ellipse', { cx: cx, cy: cy, rx: 18, ry: 14, fill: '#c98f5f', stroke: '#8a5a32' }, gg);
      if (d[3] === 'ex') S('ellipse', { cx: cx + 36, cy: cy - 6, rx: 15, ry: 19, fill: '#c98f5f', stroke: '#8a5a32' }, gg);
      if (d[3] === 'epi') S('path', { d: 'M' + (cx + 66) + ',' + (cy - 40) + ' C' + (cx + 104) + ',' + (cy - 26) + ' ' + (cx + 106) + ',' + (cy + 26) + ' ' + (cx + 66) + ',' + (cy + 40) + ' C' + (cx + 76) + ',' + (cy + 16) + ' ' + (cx + 76) + ',' + (cy - 16) + ' ' + (cx + 66) + ',' + (cy - 40) + ' Z', fill: '#c98f5f', stroke: '#8a5a32' }, gg);
      lbl(gg, cx, cy + 92, '横断面', MUT, 'middle', 11.5, 600);
      var mx = x + 226, top = 100, bot = 300;
      lbl(gg, mx, 96, '造影', MUT, 'middle', 11.5, 600);
      if (d[3] === 'in') S('path', { d: 'M' + (mx - 18) + ',' + (top + 8) + ' L' + (mx - 18) + ',170 C' + (mx - 34) + ',190 ' + (mx - 34) + ',220 ' + (mx - 18) + ',240 L' + (mx - 18) + ',' + bot + ' M' + (mx + 18) + ',' + (top + 8) + ' L' + (mx + 18) + ',170 C' + (mx + 34) + ',190 ' + (mx + 34) + ',220 ' + (mx + 18) + ',240 L' + (mx + 18) + ',' + bot, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.4 }, gg);
      if (d[3] === 'ex') { S('path', { d: 'M' + (mx - 24) + ',' + bot + ' L' + (mx - 24) + ',210 C' + (mx - 24) + ',180 ' + (mx + 24) + ',180 ' + (mx + 24) + ',210 L' + (mx + 24) + ',' + bot + ' Z', fill: '#9fb7c9', stroke: 'var(--ink)', 'stroke-width': 1.6 }, gg); S('ellipse', { cx: mx, cy: 182, rx: 16, ry: 22, fill: '#c98f5f', stroke: '#8a5a32' }, gg); }
      if (d[3] === 'epi') S('path', { d: 'M' + (mx - 24) + ',' + bot + ' L' + (mx - 24) + ',206 L' + (mx - 14) + ',194 L' + (mx - 6) + ',206 L' + (mx + 4) + ',192 L' + (mx + 12) + ',206 L' + (mx + 24) + ',194 L' + (mx + 24) + ',' + bot + ' Z', fill: '#9fb7c9', stroke: 'var(--ink)', 'stroke-width': 1.6 }, gg);
      lbl(gg, mx, 322, d[4], d[1], 'middle', 14);
      els.push(gg);
    });
    panel(20, 360, 920, 172, '临床鉴别要点（教材表 18-1）', MUT);
    var rows = [['', '髓内', '髓外硬膜内', '硬膜外'], ['神经根痛', '少见，部位不明确', '早期剧烈，部位明确', '早期可有'], ['感觉障碍', '早期分离性，自上向下', '传导束性，一侧开始，自下向上', '双侧，自下向上'], ['括约肌障碍', '早期出现', '晚期出现', '较晚期出现'], ['椎管梗阻、脑脊液蛋白', '晚期、不明显', '早期、明显', '较早期、较明显']];
    var tg = G(g);
    rows.forEach(function (r, i) {
      var y = 406 + i * 26;
      r.forEach(function (c, j) { lbl(tg, 40 + [0, 190, 420, 710][j], y, c, i === 0 ? [MUT, PUR, OK, ORG][j] : j === 0 ? MUT : 'var(--ink)', 'start', 13, i === 0 || j === 0 ? 700 : 600); });
    });
    els.push(tg);
    seq.tick = function (t) { seqIn(els, t, 200, 450); };
  }

  /* ---------- 三者鉴别 ---------- */
  function rVs() {
    var g = L.root;
    title('急性脊髓炎、脊髓压迫症、脊髓血管病怎么分');
    var defs = [
      ['急性脊髓炎', BLUE, function (u) { return u < .3 ? u / .3 : 1; }, ['病前 1–2 周常有上呼吸道、消化道感染或预防接种', '数小时至 2–3 天达高峰；首发多为双下肢麻木无力和尿便障碍，不以根痛起病', '脑脊液：白细胞增多（淋巴细胞为主），蛋白正常或轻度增高，无梗阻', 'MRI：病变节段脊髓肿胀、长 T2 信号', '治疗：甲泼尼龙冲击、IVIg'], '数小时至数日'],
      ['脊髓压迫症', ORG, function (u) { return u * .95; }, ['缓慢进展（急性压迫除外）', '根痛常早而明显，咳嗽用力加重', '椎管梗阻：压颈试验异常，蛋白增高，严重时 Froin 综合征', 'MRI 是最有诊断价值的首选检查', '治疗：尽快解除压迫，急性压迫力争 6 小时内减压'], '数周至数月'],
      ['脊髓血管病', LES, function (u) { return u < .05 ? u / .05 : 1; }, ['卒中样起病：数分钟至数小时达高峰', '脊髓前动脉闭塞常以根痛首发', '出血者脑脊液血性；血肿可致梗阻', 'MRI：前动脉梗死见“铅笔征”“鹰眼征”', '治疗：缺血性同缺血性卒中原则；硬膜外或硬膜下血肿紧急手术'], '数分钟至数小时']
    ];
    var els = [], lines = [];
    defs.forEach(function (d, i) {
      var x = 20 + i * 310, gg = G(g);
      S('rect', { x: x, y: 48, width: 300, height: 484, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 150, 76, d[0], d[1], 'middle', 16);
      S('path', { d: 'M' + (x + 30) + ',96 L' + (x + 30) + ',186 L' + (x + 280) + ',186', fill: 'none', stroke: MUT, 'stroke-width': 1.2 }, gg);
      lbl(gg, x + 34, 108, '严重程度', MUT, 'start', 11, 600);
      lbl(gg, x + 280, 202, d[4] + ' →', MUT, 'end', 11.5, 600);
      lines.push(H.plot(gg, x + 32, 104, 244, 78, d[2], { color: d[1], sw: 2.8 }));
      var y = 232;
      d[3].forEach(function (s) { y = Sh.block(gg, x + 16, y, '• ' + s, { size: 13, width: 272, lh: 19 }) + 6; });
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 100, 400); lines.forEach(function (l, i) { if (t > 300 + i * 400) H.draw(l, t, 300 + i * 400, 1000); else l.setAttribute('stroke-dasharray', '0 1000'); }); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    sss: '<h2>上矢状窦血栓形成</h2><p class="en">第九章第八节 脑静脉血栓形成</p>' + ul(['脑静脉血栓形成（CVT）占所有脑血管病的 0.5%～1%，多见于产褥期妇女、口服避孕药的女性和 <45 岁的年轻人', '上矢状窦血栓<b>最常见</b>，多为<b>非感染性</b>：妊娠、产褥期、口服避孕药、手术后、严重脱水、易栓症、高同型半胱氨酸血症', '机制：静脉回流受阻 → 脑淤血、水肿、点片状出血或出血性梗死；脑脊液吸收减少 → 颅内压增高', '<b>高颅压是主要表现</b>：头痛（75%～95%，有时是唯一表现）、喷射性呕吐、视乳头水肿、视力障碍、搏动性耳鸣', '婴幼儿：颅缝分离、囟门隆起、额浅静脉怒张迂曲；老年人症状轻，可仅有头痛、头晕', '局灶症状：偏瘫、失语、偏盲、癫痫；血栓靠近上矢状窦后部时高颅压更明显，可有意识障碍']) + '<div class="box warn"><b class="t">易错</b>CVT 的偏瘫、癫痫是静脉性梗死或出血所致，不符合动脉供血区分布；年轻女性、产后头痛伴视乳头水肿要想到它。</div>' + ref('第九章第八节 脑静脉血栓形成', 198),
    cav: '<h2>海绵窦血栓形成</h2><p class="en">第九章第八节 脑静脉血栓形成</p>' + ul(['多为<b>感染性</b>：常继发于鼻窦炎、鼻旁及上面部（危险三角区）皮肤化脓性感染，经面静脉、眼静脉累及海绵窦', '急性起病：发热、头痛、恶心呕吐、意识障碍等感染中毒症状', '眼静脉回流受阻：眶周、眼睑、结膜水肿和<b>眼球突出</b>', '窦内脑神经受损：<b>Ⅲ、Ⅳ、Ⅵ、Ⅴ1</b> → 眼肌麻痹、上睑下垂、复视、瞳孔散大，额部感觉减退、角膜反射减弱', '可经海绵间窦波及对侧，出现双侧症状', '并发症：脑膜炎、脑脓肿、颈内动脉病变、垂体和下丘脑功能障碍']) + '<div class="box tip"><b class="t">记忆</b>海绵窦里走的是“管眼睛的神经”（Ⅲ、Ⅳ、Ⅵ）加眼神经Ⅴ1；面神经Ⅶ不在其中。</div>' + ref('第九章第八节 脑静脉血栓形成', 198),
    lat: '<h2>侧窦血栓形成</h2><p class="en">第九章第八节 脑静脉血栓形成</p>' + ul(['包括横窦和乙状窦血栓；乙状窦紧邻乳突，<b>化脓性乳突炎或中耳炎</b>可引起', '<b>高颅压症状最主要</b>：头痛、呕吐、视乳头水肿，严重者昏迷和癫痫', '腰穿压颈试验：<b>患侧压力不升，健侧压力迅速升高</b>；脑脊液细胞数、蛋白增高', '脑神经受累：展神经麻痹 → 复视；Ⅸ、Ⅹ、Ⅺ 被扩张的颈静脉压迫 → <b>颈静脉孔综合征</b>（吞咽困难、饮水呛咳、声音嘶哑、同侧胸锁乳突肌和斜方肌无力）', '感染中毒症状：耳后乳突红肿热痛、头皮及乳突周围静脉怒张、发热寒战、白细胞增高']) + '<h3>直窦血栓形成</h3><p>多为非感染性，进展快，累及大脑大静脉和基底静脉 → 小脑、脑干、丘脑、基底节受损；无感染征象的高热、意识障碍、高颅压、癫痫，很快深昏迷、去大脑强直，存活者可遗留手足徐动、舞蹈样动作。</p>' + ref('第九章第八节 脑静脉血栓形成', 198),
    cvtdx: '<h2>CVT 的辅助检查与治疗</h2><p class="en">第九章第八节 脑静脉血栓形成</p><h3>辅助检查</h3>' + ul(['CT：仅约 30% 有异常；上矢状窦血栓早期 CT 增强可见<b>“空三角征”</b>（窦壁强化呈三角形，中间等密度血栓）；间接征象为梗死、出血性梗死、脑水肿', 'CTV：敏感性、特异性较高', 'MRI：急性期（1～5 天）流空消失，T1 等信号、T2 低信号；亚急性期（1～2 周）T1、T2 均高信号；2 周后可重新出现流空；MRI 正常不能排除', '<b>MRV：目前最好的无创性脑静脉成像方法</b>，直接征象为静脉窦内血流高信号缺失', 'DSA：静脉期病变窦不显影，现较少依赖', '脑脊液：早期主要是压力增高；D-二聚体升高可辅助诊断，正常不能排除']) + '<h3>治疗</h3>' + ul(['病因治疗：感染性尽早足量敏感抗生素并处理原发灶；非感染性纠正脱水、降低血黏度', '<b>抗凝</b>：无禁忌者尽早低分子肝素；<b>伴发的少量颅内出血不是抗凝的绝对禁忌</b>；之后口服华法林或新型抗凝药', '溶栓、介入（机械开通、支架）：昏迷、静脉性梗死或出血、抗凝后仍恶化者可用，证据较弱', '对症：甘露醇等降颅压，药物无效可去骨瓣减压；抗癫痫', '预后总体较好，死亡率不超过 10%；高龄、颅内出血、昏迷、深静脉血栓、颅后窝病灶等提示预后不良']) + ref('第九章第八节 脑静脉血栓形成', 199),
    asa: '<h2>脊髓前动脉综合征</h2><p class="en">第十八章第六节 脊髓血管病</p>' + ul(['又称脊髓前 2/3 综合征，以<b>中胸段或下胸段</b>多见', '首发症状常为突发病损水平相应部位<b>根痛</b>，随后很快出现<b>弛缓性瘫痪</b>，多在 12 小时内达峰', '后索一般不受累 → <b>传导束型分离性感觉障碍</b>：痛、温觉缺失而深感觉保留', '尿便障碍较明显；脊髓休克期后转为病变水平以下痉挛性瘫痪', 'MRI T2：矢状位脊髓腹侧<b>“铅笔征”</b>、轴位<b>“鹰眼征”</b>，可见轻度强化', '脊髓对缺血有较好耐受性，完全缺血 15 分钟以上可致不可逆损伤']) + '<div class="box tip"><b class="t">鉴别</b>急性脊髓炎：病前多有感染或疫苗接种，起病不如血管病急，无根痛首发，脑脊液细胞数增多。</div>' + ref('第十八章第六节 脊髓血管病', 331),
    psa: '<h2>脊髓后动脉综合征与中央动脉综合征</h2><p class="en">第十八章第六节 脊髓血管病</p><h3>脊髓后动脉综合征</h3>' + ul(['脊髓后动脉侧支循环良好，故少见，好发于动脉夹层', '急性根痛、病变水平以下<b>深感觉缺失和感觉性共济失调</b>', '痛、温觉和肌力保存，括约肌功能多不受累']) + '<h3>中央动脉综合征</h3>' + ul(['沟连合动脉闭塞', '病变水平相应节段的<b>下运动神经元性瘫痪</b>、肌张力减低、肌萎缩', '多无锥体束损害和感觉障碍']) + '<h3>其他缺血与出血</h3>' + ul(['脊髓 TIA：间歇性跛行和下肢远端发作性无力，休息或用血管扩张剂缓解，不超过 24 小时', '髓内出血：急性剧烈背痛，数分钟至数小时出现损害水平以下运动、感觉、括约肌障碍', '脊髓蛛网膜下腔出血：急骤颈背痛、脑膜刺激征、截瘫；脑脊液均匀血性']) + ref('第十八章第六节 脊髓血管病', 331),
    svm: '<h2>脊髓血管畸形与间歇性跛行</h2><p class="en">第十八章第六节 脊髓血管病</p><h3>硬脊膜动静脉瘘（SDAVF）</h3>' + ul(['<b>脊髓血管畸形中最常见</b>的亚型，平均发病年龄 50～60 岁，男:女约 5:1', '髓周静脉引流不畅 → 脊髓静脉高压；出血少见', '渐进加重的双下肢无力、感觉障碍和尿便障碍，<b>一般无疼痛</b>，症状可波动', '<b>激素</b>、腰椎穿刺、硬膜外注射可使症状加重，其中激素可致不可逆脊髓损害', 'MRI 矢状位 T2 脊髓周边（尤其背侧）流空血管影，增强“虫噬样”强化；<b>选择性脊髓血管造影</b>最有诊断价值']) + '<h3>脊髓动静脉畸形（AVM）</h3><p>多在青少年发病（平均约 25 岁）；突然发病多为出血，以急性剧烈根痛起病，伴截瘫、感觉和尿便障碍。</p><h3>间歇性跛行鉴别</h3><div class="tw"><table><tr><th></th><th>脊髓性</th><th>血管性</th><th>马尾性</th></tr><tr><td>原因</td><td>脊髓缺血（脊髓 TIA）</td><td>下肢动脉脉管炎或微栓塞</td><td>腰椎管狭窄</td></tr><tr><td>表现</td><td>行走后下肢沉重无力，休息缓解，可伴尿便障碍</td><td>下肢疼痛、苍白、皮温低，足背动脉搏动减弱</td><td>腰骶痛，感觉症状重于运动，前屈减轻、后仰加重</td></tr></table></div>' + ref('第十八章第六节 脊髓血管病', 331),
    stage: '<h2>脊髓压迫症的临床分期</h2><p class="en">第十八章第二节 脊髓压迫症</p>' + ul(['急性压迫：数小时至数日脊髓功能完全丧失，出现脊髓休克', '慢性髓外压迫分三期：<b>根痛期</b>（神经根痛、脊膜刺激症状）→ <b>脊髓部分受压期</b>（脊髓半切综合征）→ <b>脊髓完全受压期</b>（横贯性损害），三期常有重叠', '根痛：部位固定，电击样、烧灼样、刀割样，咳嗽、排便、用力加重，可有束带感；对定位很有价值', '髓外病变感觉障碍自下肢远端向上发展至受压节段', '髓内病变：根痛不明显，早期尿便障碍和节段性分离性感觉障碍，自病变节段向下发展，<b>鞍区（S3～5）感觉保留至最后受累（马鞍回避）</b>', '双侧锥体束受累：初期伸直样痉挛性截瘫，晚期屈曲样', 'C8～T1 侧角受损可出现 Horner 征']) + '<div class="box tip"><b class="t">诊断三步</b>先判断压迫性还是非压迫性 → 再纵向、横向定位（髓内、髓外硬膜内、硬膜外）→ 最后定性。根痛和感觉减退平面最有定位意义。</div>' + ref('第十八章第二节 脊髓压迫症', 323),
    loc3: '<h2>髓内、髓外硬膜内、硬膜外病变鉴别</h2><p class="en">第十八章第二节 脊髓压迫症 · 表 18-1</p>' + ul(['病因：髓外硬膜内以<b>神经纤维瘤、脊膜瘤</b>多见；髓内以<b>胶质瘤</b>多见；硬膜外以<b>转移瘤</b>多见，也见于椎间盘突出、硬膜外血肿或脓肿', '脊髓造影：髓内脊髓<b>梭形膨大</b>；髓外硬膜内<b>杯口状</b>充盈缺损；硬膜外<b>锯齿状</b>', 'CT 或 MRI 是最有诊断价值的首选检查', '<b>Froin 综合征</b>：椎管严重梗阻时蛋白-细胞分离，蛋白 >10 g/L，黄色脑脊液流出后自动凝固；梗阻越完全、越久、平面越低，蛋白越高', '压颈试验：上升快、下降慢，或上升慢、下降更慢提示不完全梗阻；试验正常不能排除梗阻']) + '<div class="box warn"><b class="t">易错</b>髓外硬膜内根痛早而剧烈、半切多见、括约肌障碍晚；髓内则根痛少、分离性感觉障碍早、括约肌障碍早。</div>' + ref('第十八章第二节 脊髓压迫症', 324),
    vs: '<h2>急性脊髓炎、脊髓压迫症与脊髓血管病</h2><p class="en">第十八章 脊髓疾病</p><div class="tw"><table><tr><th></th><th>急性脊髓炎</th><th>脊髓压迫症</th><th>脊髓血管病</th></tr><tr><td>起病</td><td>病前 1～2 周感染或预防接种，数小时至 2～3 天达峰</td><td>多缓慢进展（急性压迫除外）</td><td>卒中样，数分钟至数小时达峰</td></tr><tr><td>根痛</td><td>多不以根痛起病（可有束带感）</td><td>常早而明显</td><td>前动脉闭塞常以根痛首发</td></tr><tr><td>脑脊液</td><td>白细胞增多，以单核、淋巴细胞为主；无梗阻</td><td>蛋白增高，椎管梗阻，可有 Froin 综合征</td><td>出血者血性</td></tr><tr><td>治疗</td><td>甲泼尼龙冲击、IVIg</td><td>尽快手术解除压迫，急性压迫力争 6 小时内减压</td><td>缺血性同缺血性卒中；硬膜外或硬膜下血肿紧急手术</td></tr></table></div>' + ref('第十八章第二节 脊髓压迫症', 324)
  };
  var TABLE = '<h2>髓内、髓外硬膜内及硬膜外病变的鉴别（教材表 18-1）</h2><div class="tw"><table><tr><th>鉴别点</th><th>髓内病变</th><th>髓外硬膜内病变</th><th>硬膜外病变</th></tr>' +
    [['早期症状', '多为双侧', '一侧进展为双侧', '多从一侧开始'], ['神经根痛', '少见，部位不明确', '早期剧烈，部位明确', '早期可有'], ['感觉障碍', '早期分离性', '传导束性，一侧开始', '多为双侧传导束性'], ['痛、温觉障碍', '自上向下发展，头侧重', '自下向上发展，尾侧重', '双侧自下向上发展'], ['脊髓半切综合征', '少见', '多见', '可有'], ['节段性肌无力和萎缩', '早期出现，广泛、明显', '少见，局限', '少见'], ['锥体束征', '不明显', '早期出现，一侧开始', '较早出现，多为双侧'], ['括约肌功能障碍', '早期出现', '晚期出现', '较晚期出现'], ['棘突压痛、叩痛', '无', '较常见', '常见'], ['椎管梗阻', '晚期出现，不明显', '早期出现，明显', '较早期出现，明显'], ['脑脊液蛋白增高', '不明显', '明显', '较明显'], ['脊柱 X 线平片改变', '无', '可有', '明显'], ['脊髓造影充盈缺损', '脊髓梭形膨大', '杯口状', '锯齿状'], ['MRI', '脊髓梭形膨大', '髓外占位，脊髓移位', '硬膜外肿块，脊髓移位']].map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</table></div>' +
    '<h2>三种脑静脉窦血栓</h2><div class="tw"><table><tr><th></th><th>上矢状窦</th><th>海绵窦</th><th>侧窦（横窦、乙状窦）</th></tr><tr><td>病因</td><td>多为非感染性：产褥期、口服避孕药、脱水、易栓症</td><td>多为感染性：面部危险三角区、鼻窦感染</td><td>化脓性中耳炎、乳突炎</td></tr><tr><td>特征表现</td><td>高颅压为主，可有癫痫、偏瘫；婴儿囟门隆起</td><td>眶周水肿、眼球突出，Ⅲ、Ⅳ、Ⅵ、Ⅴ1 麻痹</td><td>高颅压、展神经麻痹、颈静脉孔综合征</td></tr><tr><td>检查线索</td><td>CT 增强空三角征</td><td>眼眶、海绵窦增强影像</td><td>压颈试验患侧不升</td></tr></table></div>';
  var QUIZ = [
    { q: '脑静脉血栓形成最常见的类型是', o: ['上矢状窦血栓', '海绵窦血栓', '横窦血栓', '直窦血栓', '大脑皮质静脉血栓'], a: 0, why: '上矢状窦血栓最常见，多为非感染性。', id: 'sss' },
    { q: '产后 2 周的女性出现剧烈头痛、喷射性呕吐、双侧视乳头水肿，随后出现部分性癫痫发作，最应考虑', o: ['蛛网膜下腔出血', '上矢状窦血栓形成', '偏头痛', '脑膜炎', '高血压脑病'], a: 1, why: '产褥期 + 高颅压 + 癫痫，首先想到 CVT（上矢状窦）。', id: 'sss' },
    { q: '头颅 CT 增强扫描见“空三角征”，提示', o: ['蛛网膜下腔出血', '上矢状窦血栓形成', '脑脓肿', '脑膜瘤', '急性脑梗死'], a: 1, why: '窦壁强化呈三角形，中间等密度血栓。', id: 'cvtdx' },
    { q: '面部危险三角区疖肿后出现发热、眼睑水肿、眼球突出和眼球运动受限，最可能是', o: ['眶蜂窝织炎', '海绵窦血栓形成', '上矢状窦血栓形成', '动眼神经麻痹', '重症肌无力'], a: 1, why: '感染经面静脉、眼静脉蔓延至海绵窦。', id: 'cav' },
    { q: '海绵窦血栓形成时一般不受累的脑神经是', o: ['动眼神经', '滑车神经', '展神经', '三叉神经眼支', '面神经'], a: 4, why: '窦内及外侧壁走行Ⅲ、Ⅳ、Ⅵ、Ⅴ1（Ⅴ2），面神经不经海绵窦。', id: 'cav' },
    { q: '慢性化脓性中耳炎患者出现头痛、呕吐、视乳头水肿，伴吞咽困难和声音嘶哑，最可能是', o: ['乙状窦血栓形成', '海绵窦血栓形成', '脑干梗死', '小脑脓肿', '上矢状窦血栓形成'], a: 0, why: '乳突、中耳感染累及乙状窦；Ⅸ、Ⅹ、Ⅺ 受压 → 颈静脉孔综合征。', id: 'lat' },
    { q: '目前诊断脑静脉血栓形成最好的无创性检查是', o: ['头颅 CT 平扫', '磁共振静脉成像（MRV）', '脑电图', '经颅多普勒', '腰椎穿刺'], a: 1, why: '教材：MRV 是目前最好的无创性脑静脉成像诊断方法。', id: 'cvtdx' },
    { q: '脑静脉血栓形成伴少量颅内出血，治疗原则是', o: ['禁用抗凝', '仍应抗凝，首选低分子肝素', '首选手术取栓', '只用甘露醇', '首选阿司匹林'], a: 1, why: '少量颅内出血不是抗凝的绝对禁忌。', id: 'cvtdx' },
    { q: '脊髓前动脉综合征的感觉障碍特点是', o: ['各种感觉均缺失', '痛温觉缺失而深感觉保留', '深感觉缺失而痛温觉保留', '只有根性疼痛', '对侧痛温觉缺失'], a: 1, why: '前 2/3 梗死，后索保留 → 分离性感觉障碍。', id: 'asa' },
    { q: '脊髓后动脉综合征的主要表现是', o: ['截瘫', '病变水平以下深感觉缺失和感觉性共济失调', '痛温觉缺失', '节段性下运动神经元瘫痪', '尿潴留'], a: 1, why: '后索受累；肌力、痛温觉保存，括约肌多不受累。', id: 'psa' },
    { q: '脊髓血管畸形中最常见的类型，且激素治疗可使症状加重的是', o: ['脊髓动静脉畸形', '硬脊膜动静脉瘘', '海绵状血管畸形', '脊髓动脉瘤', '毛细血管扩张症'], a: 1, why: 'SDAVF：中老年男性，渐进性脊髓功能障碍，激素可致不可逆损害。', id: 'svm' },
    { q: '腰前屈时症状减轻、后仰时加重的间歇性跛行，最可能是', o: ['脊髓性间歇性跛行', '血管性间歇性跛行', '马尾性间歇性跛行', '肌源性跛行', '癔症'], a: 2, why: '马尾性：腰椎管狭窄所致，感觉症状重于运动。', id: 'svm' },
    { q: '髓外硬膜内肿瘤所致脊髓压迫，感觉障碍的发展方向是', o: ['自上而下', '自下而上', '先鞍区后下肢', '只累及节段', '双侧同时出现'], a: 1, why: '髓外压迫：从下肢远端开始向上发展到受压节段。', id: 'stage' },
    { q: '脊髓造影见“杯口状”充盈缺损，提示', o: ['髓内病变', '髓外硬膜内病变', '硬膜外病变', '脊髓炎', '脊髓空洞症'], a: 1, why: '髓内：梭形膨大；髓外硬膜内：杯口状；硬膜外：锯齿状。', id: 'loc3' },
    { q: '脑脊液呈黄色、离体后自动凝固，蛋白 >10 g/L，称为', o: ['蛋白-细胞分离', 'Froin 综合征', '均匀血性脑脊液', '化脓性脑脊液', '乳糜样脑脊液'], a: 1, why: '见于椎管严重梗阻。', id: 'loc3' },
    { q: '急性脊髓炎与脊髓压迫症最有鉴别意义的是', o: ['有无截瘫', '有无尿便障碍', '起病缓急、有无根痛和椎管梗阻', '有无感觉平面', '是否为青年'], a: 2, why: '脊髓炎急性起病、多不以根痛首发、无梗阻；压迫症进展慢、根痛明显、可有梗阻。', id: 'vs' }
  ];

  Sh.mount({
    title: '脑静脉血栓、脊髓血管病与脊髓压迫症图解',
    sub: '第九章第八节、第十八章第二、六节：三种静脉窦血栓、空三角征与抗凝，脊髓前后动脉综合征、硬脊膜动静脉瘘，压迫三期与髓内外鉴别',
    items: ITEMS, defaultId: 'sss', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '对照表'
  });
})();
