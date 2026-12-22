(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'migraine', name: '偏头痛发作四期：先兆从哪来', short: '偏头痛发作', group: '偏头痛', cap: '前驱期 → 先兆期（5–60 min）→ 头痛期（4–72 h，搏动性，伴恶心、畏光畏声）→ 恢复期', tourMs: 17000 },
    { id: 'aura', name: '典型视觉先兆 vs 视网膜性偏头痛', short: '视觉先兆', group: '偏头痛', cap: '典型先兆：双眼同向闪光暗点（枕叶皮层）；视网膜性：单眼可逆视觉障碍（25.12 仁济）', tourMs: 12000 },
    { id: 'treat', name: '偏头痛用药：急性期分层与预防', short: '偏头痛用药', group: '偏头痛', cap: '轻中度先用 NSAIDs/对乙酰氨基酚（散利痛）；中重度或无效用曲普坦；预防“普氟托丙阿”', tourMs: 15000 },
    { id: 'compare', name: '三大原发性头痛鉴别', short: '三大头痛鉴别', group: '原发性头痛', cap: '女 + 搏动 + 恶心畏光 = 偏头痛；双侧紧箍不恶心 = 紧张型；男 + 单侧眼眶剧痛 + 流泪充血 = 丛集性', tourMs: 12000 },
    { id: 'cluster', name: '丛集性头痛：定时成串发作', short: '丛集性头痛', group: '原发性头痛', cap: '每天同一时刻、持续 15–180 min；急性期吸 100% 纯氧；预防首选维拉帕米', tourMs: 12000 },
    { id: 'redflag', name: '继发性头痛的危险信号', short: '红旗征', group: '继发性头痛', cap: '雷击样、发热颈强、50 岁后新发、视乳头水肿、局灶体征、体位性 → 先找病因', tourMs: 13000 },
    { id: 'lowicp', name: '低颅压性头痛：体位性', short: '低颅压头痛', group: '继发性头痛', cap: '坐立位即刻头痛、平躺迅速缓解；CSF 压力 <60 mmH₂O；MRI 硬脑膜均一弥漫强化', tourMs: 11000 }
  ];
  var QUIZ = [
    { q: '偏头痛最常见的类型是', o: ['有先兆偏头痛', '无先兆偏头痛', '慢性偏头痛', '视网膜性偏头痛', '偏瘫性偏头痛'], a: 1, why: '无先兆偏头痛是最常见的偏头痛类型（p157）。', id: 'migraine' },
    { q: '典型偏头痛视觉先兆通常持续', o: ['数秒', '5–60 分钟', '4–72 小时', '数天', '15–180 分钟'], a: 1, why: '先兆 5–60 min，随后 60 min 内出现头痛；头痛期 4–72 h。', id: 'migraine' },
    { q: '轻、中度偏头痛急性发作，首选', o: ['舒马普坦', '散利痛（复方对乙酰氨基酚）', '麦角胺', '吗啡', '氟桂利嗪'], a: 1, why: '分层治疗：轻中度先用 NSAIDs/对乙酰氨基酚；中重度或无效才用曲普坦（25.12 商品名坑）。', id: 'treat', src: '25.12 临床' },
    { q: '曲普坦类药物禁用于', o: ['青年女性', '冠心病患者', '有先兆偏头痛', '丛集性头痛', '月经期偏头痛'], a: 1, why: '5-HT₁B/1D 激动剂可收缩血管：冠心病、未控制的高血压、缺血性卒中禁用。', id: 'treat' },
    { q: '以下不属于偏头痛预防用药的是', o: ['普萘洛尔', '氟桂利嗪', '托吡酯', '舒马普坦', '阿米替林'], a: 3, why: '舒马普坦是急性期药；预防“普氟托丙阿”。', id: 'treat' },
    { q: '反复发作单眼可逆性视觉障碍伴偏头痛，诊断为', o: ['典型先兆偏头痛', '视网膜性偏头痛', '一过性黑矇（TIA）', '视神经炎', '枕叶癫痫'], a: 1, why: '视网膜性偏头痛：单眼；典型视觉先兆是双眼同向（皮层源）。', id: 'aura', src: '25.12 仁济' },
    { q: '最常见的原发性头痛是', o: ['偏头痛', '紧张型头痛', '丛集性头痛', '三叉神经痛', '药物过度使用性头痛'], a: 1, why: '紧张型头痛：双侧紧箍感，不伴恶心，日常活动不加重。', id: 'compare' },
    { q: '中年男性，每天凌晨固定时间右眼眶剧痛 1 h，伴右眼流泪、结膜充血、鼻塞，急性期首选', o: ['吸入 100% 纯氧', '布洛芬', '普萘洛尔', '卡马西平', '泼尼松长期口服'], a: 0, why: '丛集性头痛：发作时首选吸入纯氧 6～15 L/min（约 15 分钟缓解，约 80% 有效），也可舒马普坦皮下注射或喷鼻；预防一线药是维拉帕米（p162）。', id: 'cluster' },
    { q: '丛集性头痛预防首选', o: ['普萘洛尔', '维拉帕米', '托吡酯', '阿米替林', '卡马西平'], a: 1, id: 'cluster', why: '维拉帕米一线；泼尼松短期过渡。' },
    { q: '腰穿后站立时头痛加重、平卧后缓解，最可能是', o: ['偏头痛', '低颅压性头痛', '紧张型头痛', '颅内压增高', 'SAH'], a: 1, why: '直立性头痛是特征：坐立位时即刻出现，平躺后迅速消失；脑脊液压力 <60 mmH₂O。保守治疗为卧床休息、口服补液 2.0～2.5 L/d；硬膜外自体血贴片适用于穿刺后头痛和自发性低颅压（p164～165）。', id: 'lowicp' },
    { q: '药物过度使用性头痛治疗的关键是', o: ['加量止痛药', '换用阿片类', '撤除过度使用的急性止痛药并启动预防', '手术', '长期激素'], a: 2, id: 'treat', why: '复方镇痛/曲普坦 ≥10 天/月或单纯 NSAIDs ≥15 天/月，>3 个月。' },
    { q: '突发“一生中最剧烈”的雷击样头痛，首选检查', o: ['头颅 MRI', '头颅 CT 平扫', '脑电图', '腰穿', 'DSA'], a: 1, why: '首先排除 SAH：CT 平扫；阴性仍怀疑 → 腰穿。', id: 'redflag' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ migraine: rMig, aura: rAura, treat: rTreat, compare: rCmp, cluster: rCluster, redflag: rRed, lowicp: rLow })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  // 闪光锯齿暗点：以 (cx,cy) 为注视点，向 side 侧展开
  function zig(cx, cy, r, side, t) {
    var d = '', n = 0;
    for (var a = -70; a <= 70; a += 6, n++) {
      var rr = r + (n % 2 ? 9 : -9), ang = a * Math.PI / 180;
      d += (n ? 'L' : 'M') + (cx + side * rr * Math.cos(ang)).toFixed(1) + ',' + (cy + rr * Math.sin(ang)).toFixed(1);
    }
    return d;
  }
  function headFront(g, x, y, s) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (s || 1) + ')' }, g), id = 'hf' + Math.round(x) + '_' + Math.round(y);
    [-1, 1].forEach(function (k) { S('ellipse', { cx: k * 58, cy: 8, rx: 8, ry: 14, class: 'hd' }, G); });
    S('ellipse', { cx: 0, cy: 0, rx: 58, ry: 72, class: 'hd' }, G);
    S('path', { d: 'M-59,-6 C-66,-98 66,-98 59,-6 C54,-34 34,-46 0,-46 C-34,-46 -54,-34 -59,-6 Z', class: 'hair' }, G);
    var brow = [-1, 1].map(function (k) { return S('path', { fill: 'none', stroke: '#3a2a22', 'stroke-width': 3.6, 'stroke-linecap': 'round' }, G); });
    var cp = S('clipPath', { id: id }, G); [-22, 22].forEach(function (ex) { S('ellipse', { cx: ex, cy: 4, rx: 11.6, ry: 6.8 }, cp); });
    var eyes = [-22, 22].map(function (ex) { S('ellipse', { cx: ex, cy: 4, rx: 11, ry: 6, fill: '#f4efe8' }, G); return S('circle', { cx: ex, cy: 4, r: 4, fill: '#222' }, G); });
    var lid = S('g', { 'clip-path': 'url(#' + id + ')' }, G), lids = [-22, 22].map(function (ex) { return S('rect', { x: ex - 13, y: -4, width: 26, height: 0, class: 'hd' }, lid); });
    S('path', { d: 'M-3,10 L-6,30 L4,30', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G);
    var mouth = S('path', { d: 'M-16,46 Q0,52 16,46', fill: 'none', stroke: '#a44', 'stroke-width': 2.4 }, G);
    // mood(闭眼 0–1, 皱眉 0–1)
    function mood(c, f) { lids.forEach(function (l) { l.setAttribute('height', (15 * c).toFixed(1)); }); brow.forEach(function (b, i) { var k = i ? 1 : -1; b.setAttribute('d', 'M' + k * 32 + ',' + (-9 - 2 * f) + ' Q' + k * 22 + ',' + (-16 + 3 * f) + ' ' + k * 12 + ',' + (-11 + 7 * f)); }); }
    mood(0, 0); return { g: G, eyes: eyes, mouth: mouth, mood: mood };
  }
  /* ---------- 偏头痛发作 ---------- */
  function rMig() {
    var g = L.root; T(g, 24, 36, '偏头痛发作四期：看到的、脑里的、脸上的一起变', { 'font-size': 18, class: 't-b' });
    [[20, 250, '患者看到的（双眼同向）'], [282, 372, '脑里发生的'], [666, 274, '人的样子']].forEach(function (b) { S('rect', { x: b[0], y: 50, width: b[1], height: 254, rx: 12, class: 'pc' }, g); T(g, b[0] + 14, 74, b[2], { 'font-size': 13.5, class: 't-b' }); });
    // 看到的：一幅小风景
    var cp = S('clipPath', { id: 'mgv' }, g); S('rect', { x: 32, y: 86, width: 226, height: 206, rx: 10 }, cp); var v = S('g', { 'clip-path': 'url(#mgv)' }, g);
    S('rect', { x: 32, y: 86, width: 226, height: 206, fill: '#cfe3f3' }, v); S('path', { d: 'M32,226 C80,204 130,232 180,214 C214,202 240,214 258,208 L258,292 L32,292 Z', fill: '#9dbf8c' }, v); S('circle', { cx: 222, cy: 118, r: 15, fill: '#ffd257' }, v); S('path', { d: 'M70,236 L70,196', stroke: '#7a5a3e', 'stroke-width': 7 }, v); S('circle', { cx: 70, cy: 178, r: 24, fill: '#6d9c62' }, v); S('path', { d: 'M168,240 L168,212 L188,194 L208,212 L208,240 Z', fill: '#d9a27a', stroke: '#8d6a4d', 'stroke-width': 1.5 }, v); S('circle', { cx: 145, cy: 189, r: 3.5, fill: '#333' }, v);
    var scot = S('path', { class: 'scot', opacity: 0 }, v), zg = S('path', { class: 'zig', opacity: 0 }, v), glare = S('rect', { x: 32, y: 86, width: 226, height: 206, fill: '#fff', opacity: 0 }, v), vt = T(v, 145, 284, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: '#4a2c2c' });
    // 大脑外侧面：额叶在左，枕叶在右
    var ox = 312, oy = 84, k0 = 1.04, at = function (q) { return [ox + q[0] * k0, oy + q[1] * k0]; }, pts = [[20, 112], [26, 70], [52, 36], [98, 16], [152, 10], [206, 18], [250, 40], [280, 76], [290, 112], [280, 142], [252, 154], [226, 168], [196, 172], [160, 170], [124, 176], [92, 170], [62, 158], [38, 142]], bd = Sh.smooth(pts.map(at), true), cb = S('clipPath', { id: 'mgb' }, g); S('path', { d: bd }, cb);
    S('path', { d: bd, class: 'brainp' }, g); var inb = S('g', { 'clip-path': 'url(#mgb)' }, g);
    var occ = S('path', { d: 'M' + at([250, 40]) + ' C' + at([242, 70]) + ' ' + at([244, 110]) + ' ' + at([252, 154]) + ' L' + at([300, 170]) + ' L' + at([310, 40]) + ' Z', fill: '#6ab7ff', opacity: 0 }, inb), csd = S('path', { class: 'csd', opacity: 0 }, inb);
    [[[166, 12], [156, 44], [146, 80], [134, 114]], [[78, 122], [130, 108], [180, 106], [214, 96]], [[60, 40], [92, 52], [126, 46], [148, 36]], [[36, 78], [70, 88], [104, 84], [130, 88]], [[184, 14], [176, 42], [168, 72], [156, 104]], [[180, 62], [206, 54], [232, 56], [250, 64]], [[84, 146], [120, 138], [168, 132], [214, 122]], [[262, 84], [272, 104], [270, 128]]].forEach(function (q) { S('path', { d: Sh.smooth(q.map(at), false), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.3, opacity: .6 }, inb); });
    T(g, 634, 208, '枕叶', { 'font-size': 12.5, class: 't-mut', 'text-anchor': 'middle' }); T(g, 322, 208, '额叶', { 'font-size': 12.5, class: 't-mut', 'text-anchor': 'end' });
    var stem = S('g', { opacity: 0 }, g), core = at([150, 168]); S('circle', { cx: core[0], cy: core[1], r: 22, fill: 'color-mix(in srgb,#ffb341 45%,transparent)' }, stem);
    var vas = S('g', { opacity: 0 }, g), vv = S('path', { d: Sh.smooth([[60, 27], [100, 12], [152, 5], [206, 13], [244, 32]].map(at), false), fill: 'none', stroke: 'var(--lesion)', 'stroke-linecap': 'round' }, vas), tg = at([110, 196]); S('path', { d: 'M' + tg + ' C' + at([10, 190]) + ' ' + at([-6, 70]) + ' ' + at([58, 30]), fill: 'none', stroke: '#ffb341', 'stroke-width': 2.6, 'stroke-dasharray': '6 5' }, vas); S('circle', { cx: tg[0], cy: tg[1], r: 7, fill: '#ffb341' }, vas); T(vas, tg[0] + 12, tg[1] + 5, '三叉神经节', { 'font-size': 12.5, class: 't-b' });
    var cg = [0, 1, 2, 3, 4, 5].map(function () { return S('circle', { r: 3.2, fill: '#ffb341' }, vas); }), bt = T(g, 640, 74, '', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-b', fill: '#4a90d9' });
    // 脸
    seq.head = headFront(g, 803, 182, 1.08); var throb = S('g', { opacity: 0 }, g); [0, 1, 2].forEach(function (k) { S('path', { d: 'M' + (730 - k * 11) + ',' + (124 - k * 7) + ' q-14,' + (22 + k * 5) + ' 0,' + (44 + k * 10), fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, throb); });
    var it = T(g, 803, 292, '', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b' });
    var PH = [['前驱期', '数小时～2 天', '疲乏、打哈欠、颈部发紧、情绪改变', '和下丘脑、脑干核团的活动改变有关（p157）', 0, '诱因：红酒、奶酪、巧克力、腌制品、睡眠不足、月经期'], ['先兆期', '5～60 分钟', '视觉先兆约占 90%：闪光、暗点、锯齿状折线；也可有感觉、言语先兆', '皮质扩散性抑制从枕叶慢慢向前推；头痛在先兆同时或结束后 60 分钟内出现（p158）', 3200, '不是人人都有先兆：无先兆偏头痛才是最常见的类型'], ['头痛期', '4～72 小时', '单侧或双侧、搏动性、中重度，活动加重；恶心、呕吐、畏光、畏声', '三叉神经血管激活，释放 CGRP，脑膜血管扩张。一开始痛就服药：先用对乙酰氨基酚或布洛芬，无效再用曲普坦（p159）', 9000, '急性期禁用含阿片类、巴比妥类成分的复方止痛药（p159）'], ['恢复期', '1～2 天', '头不痛了，仍疲乏、注意力差', '每月发作 2 次以上、急性期治疗无效或严重影响生活 → 预防性治疗（p160）', 14500, '预防药：普萘洛尔等 β 受体拮抗剂，托吡酯、丙戊酸，氟桂利嗪']];
    var bars = PH.map(function (p, i) { var x = 20 + i * 232, G = S('g', { opacity: .4 }, g); S('rect', { x: x, y: 314, width: 224, height: 40, rx: 10, class: 'pc' }, G); T(G, x + 14, 340, p[0], { 'font-size': 15.5, class: 't-b' }); T(G, x + 210, 340, p[1], { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' }); return G; });
    S('rect', { x: 20, y: 364, width: 920, height: 122, rx: 12, class: 'pc' }, g); var desc = S('g', null, g), cur = -1;
    T(g, 24, 514, '约 42% 的患者有家族史；成年女性患病率约为男性的 3 倍，月经期更容易发作（p157）', { 'font-size': 13, class: 't-mut' });
    seq.tick = function (t) {
      var k = 0; PH.forEach(function (p, i) { if (t >= p[4]) k = i; });
      if (k !== cur) { cur = k; bars.forEach(function (b, i) { b.setAttribute('opacity', i === k ? 1 : .4); }); desc.innerHTML = ''; var y = Sh.block(desc, 36, 394, PH[k][2], { size: 16, width: 888, attrs: { class: 't-b' } }); y = Sh.block(desc, 36, y + 6, PH[k][3], { size: 14.5, width: 888 }); Sh.block(desc, 36, y + 6, '考点：' + PH[k][5], { size: 14.5, width: 888, attrs: { class: 't-b', fill: 'var(--acc)' } }); it.textContent = ['打哈欠、没精神', '眼前有闪光', '一跳一跳地痛', '痛完了，很累'][k]; it.setAttribute('fill', k === 2 ? 'var(--lesion)' : 'var(--ink)'); bt.textContent = ['下丘脑、脑干活动改变', '皮质扩散性抑制 →向前推', 'CGRP 释放，血管扩张', ''][k]; bt.setAttribute('fill', k === 1 ? '#4a90d9' : '#c98a1b'); vt.textContent = ['', '', '光太刺眼（畏光）', ''][k]; }
      var au = k === 1 ? (t - 3200) / 5800 : 0, r = 10 + 96 * au; zg.setAttribute('opacity', k === 1 ? 1 : 0); scot.setAttribute('opacity', k === 1 ? .92 : 0); glare.setAttribute('opacity', k === 2 ? (.5 + .14 * Math.sin(t / 240)).toFixed(2) : 0);
      if (k === 1) { zg.setAttribute('d', zig(145, 189, r, 1, t)); zg.setAttribute('stroke', 'hsl(' + ((t / 8) % 360).toFixed(0) + ',90%,55%)'); scot.setAttribute('d', 'M145,189 ' + zig(145, 189, Math.max(4, r - 13), 1, t).replace(/^M/, 'L') + ' Z'); }
      csd.setAttribute('opacity', k === 1 ? .85 : 0); occ.setAttribute('opacity', k === 1 ? (.5 * (1 - au)).toFixed(2) : 0); if (k === 1) { var x = at([292 - 190 * au, 0])[0]; csd.setAttribute('d', 'M' + x.toFixed(1) + ',84 C' + (x - 26).toFixed(1) + ',140 ' + (x - 26).toFixed(1) + ',220 ' + x.toFixed(1) + ',284'); }
      stem.setAttribute('opacity', k === 0 ? (.45 + .45 * Math.sin(t / 260)).toFixed(2) : 0); vas.setAttribute('opacity', k === 2 ? 1 : 0); var pu = Math.max(0, Math.sin(t / 150)); vv.setAttribute('stroke-width', (4 + 5 * pu).toFixed(1));
      cg.forEach(function (e, i) { var f = (t / 1300 + i / 6) % 1, a = at([84 + i * 28, 8 + (i % 2 ? 3 : 0)]); e.setAttribute('cx', a[0].toFixed(1)); e.setAttribute('cy', (a[1] + 4 + 20 * f).toFixed(1)); e.setAttribute('opacity', (1 - f).toFixed(2)); });
      throb.setAttribute('opacity', k === 2 ? (.35 + .65 * pu).toFixed(2) : 0); var ya = k === 0 ? Math.max(0, Math.sin(t / 700)) : 0; seq.head.mood(k === 0 ? .35 + .5 * ya : k === 2 ? .72 : k === 3 ? .4 : 0, k === 2 ? 1 : 0);
      seq.head.mouth.setAttribute('d', ya > .12 ? 'M-' + (12 - 2 * ya).toFixed(1) + ',48 Q0,' + (48 - 11 * ya).toFixed(1) + ' ' + (12 - 2 * ya).toFixed(1) + ',48 Q0,' + (48 + 17 * ya).toFixed(1) + ' -' + (12 - 2 * ya).toFixed(1) + ',48 Z' : k === 2 ? 'M-16,50 Q0,42 16,50' : 'M-16,47 Q0,' + (k === 3 ? 48 : 52) + ' 16,47'); seq.head.mouth.setAttribute('fill', ya > .12 ? '#6d2626' : 'none');
    };
  }
  /* ---------- 视觉先兆 ---------- */
  function rAura() {
    var g = L.root;
    T(g, 24, 36, '遮住一只眼还看得到吗？', { 'font-size': 18, class: 't-b' });
    var rows = [['典型视觉先兆（有先兆偏头痛）', '双眼同向、同侧视野：闪光暗点、锯齿状折线，逐渐扩大，5–60 min → 来自对侧枕叶皮层', 'both'], ['视网膜性偏头痛', '只有一只眼：反复发作、完全可逆的单眼视觉障碍（闪光、暗点或黑矇）+ 偏头痛 → 来自视网膜/视神经', 'one']];
    seq.f = [];
    rows.forEach(function (r, j) {
      var y0 = 52 + j * 226;
      S('rect', { x: 20, y: y0, width: 920, height: 212, rx: 14, class: 'pc' }, g);
      T(g, 40, y0 + 30, r[0], { 'font-size': 17, class: 't-b', fill: j ? '#8e63d6' : 'var(--acc)' });
      Sh.block(g, 520, y0 + 70, r[1], { size: 15, width: 400 });
      ['左眼', '右眼'].forEach(function (eN, i) {
        var cx = 130 + i * 220, cy = y0 + 120;
        S('ellipse', { cx: cx, cy: cy, rx: 92, ry: 70, class: 'vfb' }, g);
        S('circle', { cx: cx, cy: cy, r: 3, fill: '#333' }, g);
        T(g, cx, y0 + 204, eN, { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
        var show = r[2] === 'both' || i === 1;
        var z = S('path', { class: j ? 'scotd' : 'zig', opacity: 0 }, g);
        seq.f.push({ el: z, cx: cx, cy: cy, show: show, kind: j });
      });
    });
    T(g, 40, 520, '注意与一过性黑矇鉴别：老年、有动脉硬化危险因素的单眼黑矇 → 颈内动脉系统 TIA', { 'font-size': 13, class: 't-mut' });
    seq.tick = function (t) {
      var au = (t % 6000) / 6000, r = 8 + 62 * au;
      seq.f.forEach(function (o) {
        o.el.setAttribute('opacity', o.show ? 1 : 0);
        if (!o.show) return;
        if (o.kind === 0) { o.el.setAttribute('d', zig(o.cx, o.cy, r, 1, t)); o.el.setAttribute('stroke', 'hsl(' + ((t / 8) % 360).toFixed(0) + ',90%,60%)'); }
        else { o.el.setAttribute('d', 'M' + (o.cx - 90) + ',' + o.cy + ' a90,68 0 1,0 180,0 a90,68 0 1,0 -180,0'); o.el.setAttribute('opacity', (.25 + .7 * Math.sin(au * Math.PI)).toFixed(2)); }
      });
    };
  }
  /* ---------- 用药 ---------- */
  function rTreat() {
    var g = L.root;
    T(g, 24, 36, '急性期按严重程度分层', { 'font-size': 18, class: 't-b' });
    var steps = [['轻–中度', 'NSAIDs 或对乙酰氨基酚：布洛芬、萘普生、阿司匹林、散利痛（复方对乙酰氨基酚）', 'var(--ok)'], ['中–重度 / NSAIDs 无效', '曲普坦类（5-HT₁B/1D 激动剂）：舒马普坦、佐米曲普坦；CGRP 受体拮抗剂', '#ef8f2f'], ['禁忌', '曲普坦缩血管：冠心病、未控制的高血压、缺血性卒中禁用', 'var(--lesion)']];
    seq.st = steps.map(function (s, i) {
      var y = 60 + i * 88, G = S('g', { opacity: 0 }, g);
      S('rect', { x: 24, y: y, width: 440, height: 76, rx: 12, class: 'pc' }, G);
      S('rect', { x: 24, y: y, width: 8, height: 76, rx: 4, fill: s[2] }, G);
      T(G, 46, y + 26, s[0], { 'font-size': 16, class: 't-b', fill: s[2] });
      Sh.block(G, 46, y + 50, s[1], { size: 13.5, width: 404 });
      return G;
    });
    var pv = S('g', { opacity: 0 }, g); seq.pv = pv;
    S('rect', { x: 24, y: 330, width: 440, height: 186, rx: 12, class: 'pc' }, pv);
    T(pv, 40, 358, '预防：普氟托丙阿', { 'font-size': 16, class: 't-b', fill: 'var(--acc)' });
    var y = 386; ['普萘洛尔（β 受体阻滞剂）', '氟桂利嗪（钙通道阻滞剂）', '托吡酯、丙戊酸钠（抗癫痫药）', '阿米替林（抗抑郁药）', '指征：每月 ≥2 次、严重影响生活、急性药无效或过度使用'].forEach(function (s, i) { T(pv, 40, y + i * 25, '• ' + s, { 'font-size': 14, class: i === 4 ? 't-mut' : '' }); });
    // 药物过度使用：日历
    T(g, 500, 74, '药物过度使用性头痛（MOH）', { 'font-size': 16, class: 't-b' });
    T(g, 500, 98, '一个月里吃止痛药的天数', { 'font-size': 13, class: 't-mut' });
    seq.days = [];
    for (var d = 0; d < 30; d++) {
      var cx = 500 + (d % 7) * 62, cy = 116 + Math.floor(d / 7) * 56;
      S('rect', { x: cx, y: cy, width: 54, height: 48, rx: 8, class: 'day' }, g);
      T(g, cx + 6, cy + 16, String(d + 1), { 'font-size': 11, class: 't-mut' });
      seq.days.push(S('text', { x: cx + 27, y: cy + 38, 'font-size': 18, 'text-anchor': 'middle', opacity: 0 }, g));
      seq.days[d].textContent = '💊';
    }
    seq.cnt = T(g, 500, 424, '', { 'font-size': 18, class: 't-b' });
    seq.moh = S('g', { opacity: 0 }, g);
    Sh.block(seq.moh, 500, 452, '复方镇痛药/曲普坦 ≥10 天/月，或单纯 NSAIDs ≥15 天/月，持续 >3 个月 → 头痛反而慢性化。治疗：撤药 + 启动预防。', { size: 14, width: 440, attrs: { fill: 'var(--warn)' } });
    var order = [2, 5, 9, 12, 13, 16, 19, 20, 22, 23, 25, 26, 27, 28, 29, 1, 4, 7];
    seq.tick = function (t) {
      fadeIn(seq.st, t, 200, 900);
      if (t > 3000 && !seq.pv.__on) { seq.pv.__on = 1; Sh.fade(seq.pv, 1, 400); }
      var n = Math.max(0, Math.min(order.length, Math.floor((t - 4000) / 450)));
      seq.days.forEach(function (e, i) { e.setAttribute('opacity', order.indexOf(i) > -1 && order.indexOf(i) < n ? 1 : 0); });
      seq.cnt.textContent = n ? '本月 ' + n + ' 天' : '';
      seq.cnt.setAttribute('fill', n >= 15 ? 'var(--lesion)' : n >= 10 ? '#ef8f2f' : 'var(--ink)');
      if (n >= 15 && !seq.moh.__on) { seq.moh.__on = 1; Sh.fade(seq.moh, 1, 400); }
    };
  }
  /* ---------- 三大头痛鉴别 ---------- */
  function rCmp() {
    var g = L.root, cols = [['偏头痛', 'var(--acc)'], ['紧张型头痛', 'var(--ok)'], ['丛集性头痛', 'var(--lesion)']];
    T(g, 24, 36, '三大原发性头痛', { 'font-size': 18, class: 't-b' });
    seq.h = cols.map(function (c, i) {
      var x = 170 + i * 310;
      T(g, x, 70, c[0], { 'font-size': 17, 'text-anchor': 'middle', class: 't-b', fill: c[1] });
      var h = headFront(g, x, 150, .82);
      return h;
    });
    var mg = S('g', null, g); [0, 1, 2].forEach(function (k) { S('path', { d: 'M' + (116 - k * 10) + ',' + (106 - k * 6) + ' q-12,18 0,36', fill: 'none', stroke: 'var(--acc)', 'stroke-width': 3 }, mg); }); seq.mg = mg;
    seq.band = S('rect', { x: 422, y: 104, width: 116, height: 22, rx: 11, fill: 'none', stroke: 'var(--ok)', 'stroke-width': 6 }, g);
    seq.cl = S('g', null, g);
    S('circle', { cx: 772, cy: 153, r: 16, fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 4 }, seq.cl);
    seq.tear = S('path', { d: 'M774,166 q-4,8 0,12 q4,-4 0,-12', fill: '#5fb0ff' }, g);
    T(g, 700, 230, '流泪 · 结膜充血 · 鼻塞 · Horner', { 'font-size': 12, class: 't-mut' });
    // 时长（对数轴）
    var X0 = 130, W = 780, lg = function (m) { return X0 + W * (Math.log(m) - Math.log(10)) / (Math.log(10080) - Math.log(10)); };
    S('line', { x1: X0, y1: 300, x2: X0 + W, y2: 300, stroke: 'var(--mut)' }, g);
    [[15, '15 min'], [60, '1 h'], [240, '4 h'], [1440, '1 d'], [4320, '3 d'], [10080, '7 d']].forEach(function (a) { var x = lg(a[0]); S('line', { x1: x, y1: 296, x2: x, y2: 304, stroke: 'var(--mut)' }, g); T(g, x, 320, a[1], { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); });
    T(g, 24, 304, '每次持续', { 'font-size': 13, class: 't-b' });
    seq.dur = [[240, 4320, 0], [30, 10080, 1], [15, 180, 2]].map(function (d, i) { var y = 336 + i * 22; T(g, 24, y + 12, cols[d[2]][0], { 'font-size': 12.5, fill: cols[d[2]][1] }); return { el: S('rect', { x: lg(d[0]), y: y, width: 0, height: 14, rx: 7, fill: cols[d[2]][1] }, g), w: lg(d[1]) - lg(d[0]) }; });
    var rows = [['人群', '中青年女性', '各年龄，最常见', '中青年男性'], ['部位/性质', '单侧多见，搏动性', '双侧，紧箍、压迫感', '单侧眼眶，钻痛、极剧烈'], ['伴随', '恶心呕吐、畏光畏声', '无恶心，活动不加重', '同侧流泪、充血、鼻塞、Horner，躁动']];
    rows.forEach(function (r, j) { var y = 420 + j * 34; T(g, 24, y, r[0], { 'font-size': 13.5, class: 't-b' }); for (var i = 1; i < 4; i++) T(g, 170 + (i - 1) * 310, y, r[i], { 'font-size': 13.5, 'text-anchor': 'middle' }); });
    seq.tick = function (t) {
      seq.mg.setAttribute('opacity', (.4 + .6 * Math.max(0, Math.sin(t / 130))).toFixed(2));
      var b = 1 + .08 * Math.sin(t / 600); seq.band.setAttribute('transform', 'translate(480,115) scale(' + b + ',1) translate(-480,-115)');
      seq.cl.setAttribute('opacity', (.5 + .5 * Math.abs(Math.sin(t / 220))).toFixed(2));
      var ty = (t % 1200) / 1200 * 40; seq.tear.setAttribute('transform', 'translate(0,' + ty.toFixed(1) + ')'); seq.tear.setAttribute('opacity', (1 - ty / 40).toFixed(2));
      seq.dur.forEach(function (d, i) { var f = Math.max(0, Math.min(1, (t - 600 - i * 700) / 900)); d.el.setAttribute('width', (d.w * f).toFixed(1)); });
    };
  }
  /* ---------- 丛集性 ---------- */
  function rCluster() {
    var g = L.root;
    T(g, 24, 36, '“闹钟样”定时发作', { 'font-size': 18, class: 't-b' });
    var c = [170, 220], R = 120;
    S('circle', { cx: c[0], cy: c[1], r: R, class: 'pc' }, g);
    for (var h = 0; h < 24; h++) { var a = (h / 24) * 2 * Math.PI - Math.PI / 2; S('line', { x1: c[0] + (R - 8) * Math.cos(a), y1: c[1] + (R - 8) * Math.sin(a), x2: c[0] + R * Math.cos(a), y2: c[1] + R * Math.sin(a), stroke: 'var(--mut)' }, g); if (h % 6 === 0) T(g, c[0] + (R - 24) * Math.cos(a), c[1] + (R - 24) * Math.sin(a) + 5, String(h), { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); }
    var a1 = (1.5 / 24) * 2 * Math.PI - Math.PI / 2, a2 = (3 / 24) * 2 * Math.PI - Math.PI / 2;
    S('path', { d: 'M' + c[0] + ',' + c[1] + ' L' + (c[0] + (R - 10) * Math.cos(a1)) + ',' + (c[1] + (R - 10) * Math.sin(a1)) + ' A' + (R - 10) + ',' + (R - 10) + ' 0 0 1 ' + (c[0] + (R - 10) * Math.cos(a2)) + ',' + (c[1] + (R - 10) * Math.sin(a2)) + ' Z', fill: 'var(--lesion)', opacity: .45 }, g);
    seq.hand = S('line', { x1: c[0], y1: c[1], stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    T(g, 170, 370, '24 小时钟：每天凌晨同一时刻', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    seq.pain = T(g, 170, 400, '', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    // 丛集期日历
    T(g, 330, 90, '丛集期（数周–数月）每天发作，随后长时间缓解', { 'font-size': 14, class: 't-b' });
    seq.cells = [];
    for (var d = 0; d < 56; d++) { var x = 330 + (d % 28) * 21, y = 104 + Math.floor(d / 28) * 26; seq.cells.push(S('rect', { x: x, y: y, width: 17, height: 20, rx: 3, class: 'day' }, g)); }
    seq.head = headFront(g, 420, 300, .9);
    S('circle', { cx: 400, cy: 304, r: 15, fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 4, class: 'clorb' }, g);
    var pts = ['单侧眼眶、眶上、颞部极剧烈疼痛，15–180 min', '同侧流泪、结膜充血、鼻塞流涕、眼睑水肿、Horner 征', '发作时坐立不安、来回踱步（偏头痛患者喜静卧暗室）', '急性期首选：吸入纯氧 6～15 L/min；皮下或鼻喷舒马普坦', '预防：维拉帕米首选；泼尼松短期过渡', '饮酒可诱发；男性约为女性的 3 倍'];
    var y = 230; pts.forEach(function (s, i) { y = Sh.block(g, 520, y, '• ' + s, { size: 14, width: 420, attrs: i === 3 || i === 4 ? { class: 't-b' } : {} }) + 4; });
    seq.tick = function (t) {
      var hr = (t / 500) % 24, a = (hr / 24) * 2 * Math.PI - Math.PI / 2;
      seq.hand.setAttribute('x2', (c[0] + (R - 30) * Math.cos(a)).toFixed(1)); seq.hand.setAttribute('y2', (c[1] + (R - 30) * Math.sin(a)).toFixed(1));
      var on = hr >= 1.5 && hr <= 3; seq.pain.textContent = on ? '发作！' : '';
      var day = Math.floor(t / 12000 * 56);
      seq.cells.forEach(function (e, i) { var on = i <= day && i < 34; e.style.fill = on ? 'var(--lesion)' : ''; e.style.fillOpacity = on ? .75 : ''; });
    };
  }
  /* ---------- 红旗征 ---------- */
  function rRed() {
    var g = L.root;
    T(g, 24, 36, '头痛伴这些表现 → 先查继发性病因', { 'font-size': 18, class: 't-b' });
    var F = [['雷击样，“一生最剧烈”', 'SAH', '头颅 CT 平扫 → 阴性做腰穿'], ['发热 + 颈强直', '脑膜炎/脑炎', '腰穿脑脊液'], ['50 岁后新发、颞部痛、咀嚼痛、视力下降', '巨细胞（颞）动脉炎', '血沉/CRP，尽早激素'], ['晨起重、喷射性呕吐、视乳头水肿', '颅内压增高（占位）', '头颅 CT/MRI，禁贸然腰穿'], ['局灶体征、意识改变、癫痫', '卒中、肿瘤、脓肿', 'CT/MRI'], ['直立加重、平卧缓解', '低颅压', '腰穿压力 <60 mmH₂O'], ['咳嗽/用力诱发、进行性加重', '后颅窝病变、Chiari 畸形', 'MRI'], ['妊娠/产后、口服避孕药 + 头痛抽搐', '静脉窦血栓', 'MRV/CTV']];
    seq.rows = F.map(function (f, i) {
      var y = 56 + i * 58, G = S('g', { opacity: 0 }, g);
      S('rect', { x: 20, y: y, width: 920, height: 50, rx: 10, class: 'pc' }, G);
      T(G, 36, y + 31, '⚑', { 'font-size': 18, fill: 'var(--lesion)' });
      T(G, 64, y + 31, f[0], { 'font-size': 15, class: 't-b' });
      T(G, 520, y + 31, '→ ' + f[1], { 'font-size': 15, class: 't-b', fill: 'var(--acc)' });
      T(G, 730, y + 31, f[2], { 'font-size': 13, class: 't-mut' });
      return G;
    });
    seq.tick = function (t) { fadeIn(seq.rows, t, 200, 1100); };
  }
  /* ---------- 低颅压 ---------- */
  function rLow() {
    var g = L.root, W = window.Walker; T(g, 24, 34, '低颅压性头痛：一站就痛，一躺就好', { 'font-size': 18, class: 't-b' });
    function cl(x) { return Math.max(0, Math.min(1, x)); }
    S('rect', { x: 20, y: 50, width: 380, height: 480, rx: 12, class: 'pc' }, g); var st = T(g, 36, 80, '', { 'font-size': 17, class: 't-b' }); S('line', { x1: 34, y1: 420, x2: 386, y2: 420, stroke: 'var(--mut)', 'stroke-width': 2 }, g); S('rect', { x: 44, y: 408, width: 330, height: 12, rx: 5, class: 'day' }, g);
    var w = S('g', null, g), man = W.side(w, 0, 0, .82, { nose: 1 }), pain = S('g', null, g); [0, 1, 2].forEach(function (k) { S('path', { d: 'M' + (-24 - k * 9) + ',' + (-14 - k * 5) + ' q-8,' + (14 + k * 5) + ' 0,' + (28 + k * 10), fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 3, 'stroke-linecap': 'round' }, pain); });
    T(g, 36, 458, '头痛程度', { 'font-size': 13.5, class: 't-b' }); S('rect', { x: 36, y: 470, width: 348, height: 16, rx: 8, class: 'day' }, g); var mt = S('rect', { x: 36, y: 470, width: 0, height: 16, rx: 8 }, g); T(g, 36, 512, '坐起或站立即刻加重；平躺后迅速减轻', { 'font-size': 13, class: 't-mut' });
    // 头颅剖面
    S('rect', { x: 412, y: 50, width: 226, height: 480, rx: 12, class: 'pc' }, g); var cap = T(g, 428, 78, '', { 'font-size': 15, class: 't-b' });
    var H = S('g', { transform: 'translate(525,190)' }, g); S('path', { d: 'M-84,20 C-92,-48 -46,-88 6,-88 C62,-88 92,-44 88,8 C86,34 72,50 50,56 L34,62 L34,300 L-6,300 L-6,72 C-40,70 -78,54 -84,20 Z', class: 'csfz' }, H);
    var brain = S('g', null, H); S('path', { d: 'M-70,12 C-78,-42 -40,-74 4,-74 C52,-74 78,-40 74,4 C70,26 52,34 30,36 C10,42 -20,44 -44,38 C-60,34 -68,26 -70,12 Z', class: 'brn' }, brain); S('path', { d: 'M-52,-20 C-40,-30 -26,-22 -14,-32 M-30,8 C-16,-2 0,8 14,-4 M18,-40 C28,-28 42,-34 54,-22 M24,12 C36,4 48,12 60,4', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6 }, brain); S('path', { d: 'M22,34 C44,28 62,36 58,50 C50,58 34,56 26,48 Z', class: 'brn2' }, brain); S('path', { d: 'M6,38 L22,38 L20,74 L10,74 Z', class: 'brn2' }, brain);
    S('path', { d: 'M8,74 L20,74 L18,300 L10,300 Z', class: 'brn2' }, H); S('path', { d: 'M-84,20 C-92,-48 -46,-88 6,-88 C62,-88 92,-44 88,8 C86,34 72,50 50,56 L34,62 L34,300 M-6,300 L-6,72 C-40,70 -78,54 -84,20', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 5, 'stroke-linejoin': 'round', opacity: .75 }, H);
    var air = S('path', { class: 'gapz', opacity: 0 }, H), leak = T(g, 574, 432, '硬膜漏口', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' }); S('circle', { cx: 559, cy: 428, r: 5, fill: 'var(--lesion)' }, g); var drops = [0, 1, 2, 3].map(function () { return S('circle', { r: 3.6, fill: '#4aa3df' }, g); }); var pull = S('path', { class: 'pull', opacity: 0 }, g), pl = T(g, 428, 292, '脑往下坠', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)', opacity: 0 }), pl2 = S('g', { opacity: 0 }, g);
    T(pl2, 428, 311, '牵拉脑膜', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' }); T(pl2, 428, 329, '和血管', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' });
    // 要点
    S('rect', { x: 650, y: 50, width: 290, height: 480, rx: 12, class: 'pc' }, g); var y = 80;
    [['诊断', '直立性头痛 + 脑脊液压力 <60 mmH₂O；MRI 可见均一弥漫的硬脑膜强化、脑下垂'], ['病因', '最常见：硬膜或腰椎穿刺后；自发性多为脊膜脑脊液漏，好发颈胸段交界和胸段'], ['治疗', '先卧床、口服补液 2.0～2.5 L/d；不好转用硬膜外自体血贴；手术或外伤的漏口要修补'], ['预防', '腰穿用笔尖式穿刺针，或更细的针'], ['别漏掉', '也要排除蛛网膜下腔出血、颅内感染、静脉窦血栓；没有直立性头痛也不能排除本病']].forEach(function (r) { T(g, 666, y, r[0], { 'font-size': 14.5, class: 't-b', fill: 'var(--acc)' }); y = Sh.block(g, 666, y + 21, r[1], { size: 13.5, width: 262 }) + 14; });
    seq.tick = function (t) {
      var c = t % 9000, up = c < 4500, f = up ? 1 - Sh.ease(cl(c / 900)) : Sh.ease(cl((c - 4500) / 900)), p = up ? cl((c - 700) / 900) : 1 - cl((c - 4700) / 1300), B = { h: 2, k: 3, a: 0 };
      man({ lean: up ? 7 * p : 0, head: up ? 16 * p : -2, F: { h: 3, k: 4, a: 0 }, B: { h: -2, k: 2, a: 0 }, aF: { s: lerp2(8, 38, up ? p : 0), e: lerp2(10, 112, up ? p : 0) }, aB: { s: up ? 4 : -7, e: 6 * (1 - f) } }); function lerp2(a, b, q) { return a + (b - a) * q; }
      var X = lerp2(200, 340, f), Y = 408 - 17 * .82 * f; w.setAttribute('transform', 'translate(' + X.toFixed(1) + ',' + Y.toFixed(1) + ') rotate(' + (-90 * f).toFixed(1) + ')');
      var a = -90 * f * Math.PI / 180, h = man.loc.head, hx = X + .82 * (h[0] * Math.cos(a) - h[1] * Math.sin(a)), hy = Y + .82 * (h[0] * Math.sin(a) + h[1] * Math.cos(a)); pain.setAttribute('transform', 'translate(' + hx.toFixed(1) + ',' + hy.toFixed(1) + ') rotate(' + (90 * f).toFixed(0) + ')'); pain.setAttribute('opacity', (p * (.5 + .5 * Math.abs(Math.sin(t / 150)))).toFixed(2));
      mt.setAttribute('width', (348 * (.06 + .86 * p)).toFixed(1)); mt.setAttribute('fill', p > .5 ? 'var(--lesion)' : 'var(--ok)'); st.textContent = p > .5 ? '站起来：痛' : f > .5 ? '躺下：不痛' : '刚站起来'; st.setAttribute('fill', p > .5 ? 'var(--lesion)' : 'var(--ok)');
      cap.textContent = p > .5 ? '脑脊液少，脑下垂' : '平躺：脑被托住'; cap.setAttribute('fill', p > .5 ? 'var(--lesion)' : 'var(--ok)'); brain.setAttribute('transform', 'translate(0,' + (13 * p).toFixed(1) + ')'); air.setAttribute('d', 'M-74,-20 C-66,-66 -34,-84 6,-84 C52,-84 80,-54 82,-16 C64,' + (-52 + 6 * p) + ' 36,' + (-74 + 26 * p) + ' 4,' + (-76 + 28 * p) + ' C-34,' + (-74 + 26 * p) + ' -60,' + (-52 + 6 * p) + ' -74,-20 Z'); air.setAttribute('opacity', (.8 * p).toFixed(2)); pl.setAttribute('opacity', p > .6 ? 1 : 0); pl2.setAttribute('opacity', p > .6 ? 1 : 0);
      drops.forEach(function (o, k) { var q = (t / (up ? 1100 : 2600) + k / 4) % 1; o.setAttribute('cx', (562 + 26 * q).toFixed(1)); o.setAttribute('cy', (430 + 70 * q * q + 6 * q).toFixed(1)); o.setAttribute('opacity', (up ? 1 : .45) * (1 - q)); });
    };
  }
  var TABLE = '<h2>三大原发性头痛鉴别</h2><div class="tw"><table><tr><th></th><th>偏头痛</th><th>紧张型</th><th>丛集性</th></tr>' +
    '<tr><td>人群</td><td>中青年女性</td><td>各年龄（最常见）</td><td>中青年男性</td></tr>' +
    '<tr><td>部位</td><td>单侧多见，可双侧</td><td>双侧</td><td>严格单侧眼眶/颞部</td></tr>' +
    '<tr><td>性质</td><td>搏动性，中重度</td><td>紧箍、压迫，轻中度</td><td>钻痛，极剧烈</td></tr>' +
    '<tr><td>持续</td><td>4–72 h</td><td>30 min–7 d</td><td>15–180 min，定时成串</td></tr>' +
    '<tr><td>伴随</td><td>恶心呕吐、畏光畏声</td><td>无恶心</td><td>同侧自主神经症状、躁动</td></tr>' +
    '<tr><td>急性期</td><td>轻中度 NSAIDs；中重度曲普坦</td><td>NSAIDs/对乙酰氨基酚</td><td>100% 纯氧、舒马普坦</td></tr>' +
    '<tr><td>预防</td><td>普萘洛尔、氟桂利嗪、托吡酯、丙戊酸、阿米替林</td><td>阿米替林</td><td>维拉帕米</td></tr></table></div>';
  var HTML = {
    migraine: '<h2>偏头痛</h2><ul><li>中青年女性多见；反复发作的搏动性中重度头痛，4–72 h，活动加重</li><li>伴恶心、呕吐、畏光、畏声</li><li>先兆：视觉最常见，5–60 min，随后 60 min 内头痛</li><li>机制：皮层扩散性抑制 + 三叉神经血管系统激活（CGRP）</li></ul><div class="box tip"><b class="t">五类（24.01 简答）</b>无先兆（最常见）、有先兆（含脑干先兆、偏瘫型、视网膜性）、慢性偏头痛（≥15 天/月，>3 个月）、并发症（持续状态 >72 h、偏头痛性脑梗死）、相关周期性综合征（儿童）。</div>',
    aura: '<h2>视觉先兆</h2><div class="tw"><table><tr><th></th><th>典型视觉先兆</th><th>视网膜性偏头痛</th></tr><tr><td>眼</td><td>双眼同向</td><td>单眼</td></tr><tr><td>表现</td><td>闪光暗点、锯齿状折线，逐渐扩展</td><td>闪光、暗点或黑矇，完全可逆</td></tr><tr><td>起源</td><td>枕叶皮层</td><td>视网膜/视神经</td></tr></table></div><div class="box warn"><b class="t">25.12 仁济</b>反复发作单眼可逆视觉障碍 + 偏头痛 → 视网膜性偏头痛。</div>',
    treat: '<h2>偏头痛治疗</h2><ul><li>轻–中度：NSAIDs/对乙酰氨基酚（布洛芬、萘普生、阿司匹林、散利痛）</li><li>中–重度或无效：曲普坦（舒马普坦、佐米曲普坦）</li><li>曲普坦禁忌：冠心病、未控制高血压、缺血性卒中</li><li>预防：普萘洛尔、氟桂利嗪、托吡酯/丙戊酸钠、阿米替林</li></ul><div class="box warn"><b class="t">25.12 商品名坑</b>轻中度急性期同时给“散利痛”和“舒马普坦”，选散利痛。</div>',
    compare: TABLE,
    cluster: '<h2>丛集性头痛</h2><ul><li>中青年男性；单侧眼眶剧痛 15–180 min，每天定时，丛集期数周–数月</li><li>同侧流泪、结膜充血、鼻塞、Horner 征；坐立不安</li><li>急性期首选：吸入纯氧 6～15 L/min（约 15 min 缓解，约 80% 有效）；舒马普坦皮下/鼻喷；利多卡因滴鼻</li><li>预防：维拉帕米是一线；过渡期可短期用糖皮质激素</li></ul>',
    redflag: '<h2>继发性头痛红旗征</h2><p>雷击样（SAH）、发热颈强（脑膜炎）、50 岁后新发（颞动脉炎）、视乳头水肿（颅高压）、局灶体征、体位性（低颅压）、用力诱发、妊娠产后（静脉窦血栓）。</p>',
    lowicp: '<h2>低颅压性头痛</h2><ul><li>直立性头痛：坐立位时即刻出现，平躺后迅速消失</li><li>CSF 压力 &lt;60 mmH₂O</li><li>MRI：均一弥漫的硬脑膜强化</li><li>卧床、口服补液 2.0～2.5 L/d；硬膜外自体血贴片；脑脊液漏须手术修补（第八章第五节，p164～165）</li></ul>'
  };
  Sh.mount({
    title: '头痛',
    sub: '偏头痛发作四期与视觉先兆的来源；视网膜性偏头痛；急性期分层用药、预防与药物过度使用；三大原发性头痛与丛集性头痛；继发性头痛红旗征与低颅压头痛',
    items: ITEMS, defaultId: 'migraine', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: TABLE, tableName: '三大头痛'
  });
})();
