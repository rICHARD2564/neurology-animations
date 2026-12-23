(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)', MOT = 'var(--mot)';
  var ITEMS = [
    { id: 'frontal', name: '额叶损害：精神、运动、凝视与语言', short: '额叶', group: '脑叶损害', cap: '额极 → 精神障碍；中央前回 → Jackson 癫痫或单瘫；额中回后部 → 凝视；额下回后部 → 运动性失语', tourMs: 12000 },
    { id: 'parietal', name: '顶叶损害：皮质感觉、Gerstmann 与失用', short: '顶叶', group: '脑叶损害', cap: '中央后回 → 复合性感觉障碍；优势侧角回 → Gerstmann；优势侧缘上回 → 双侧失用', tourMs: 11000 },
    { id: 'temporal', name: '颞叶损害：听、语言、记忆与上象限盲', short: '颞叶', group: '脑叶损害', cap: '颞上回后部 → 感觉性失语；颞中回后部 → 命名性失语；海马 → 近记忆障碍；视辐射 → 上象限盲', tourMs: 11000 },
    { id: 'occipital', name: '枕叶损害：皮质盲、黄斑回避与象限盲', short: '枕叶', group: '脑叶损害', cap: '双侧 → 皮质盲，对光反射存在；一侧 → 同向偏盲伴黄斑回避；舌回上、楔回下象限盲', tourMs: 11000 },
    { id: 'apraxia', name: '五种失用：病灶各在哪', short: '失用', group: '失用与失认', cap: '观念性：双侧半球；观念运动性：优势侧顶叶；肢体运动性：运动区；结构性与穿衣失用：非优势侧顶叶', tourMs: 12000 },
    { id: 'agnosia', name: '失认：看、听、摸认不出熟悉的东西', short: '失认', group: '失用与失认', cap: '视觉失认 → 枕叶；听觉失认 → 双侧颞上回中部；触觉失认（实体觉缺失）→ 双侧顶叶角回、缘上回', tourMs: 10000 },
    { id: 'body', name: '体象障碍与左右两侧顶叶', short: '体象障碍', group: '失用与失认', cap: '体象障碍多在非优势侧顶叶：偏侧忽视、病觉缺失、自体认识不能、幻肢；优势侧角回出 Gerstmann', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { frontal: rFrontal, parietal: rParietal, temporal: rTemporal, occipital: rOcc, apraxia: rApraxia, agnosia: rAgnosia, body: rBody };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || INK }); }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || INK; return t; }
  function blk(g, x, y, s, size, width, color, weight) { return Sh.block(g, x, y, s, { size: size, width: width, lh: Math.round(size * 1.38), attrs: color || weight ? { fill: color || INK, 'font-weight': weight || 400 } : null }); }
  function bul(g, x, y, list, size, width, gap) { list.forEach(function (s) { y = blk(g, x, y, '• ' + s, size, width) + (gap == null ? 5 : gap); }); return y; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function card(g, x, y, w, h, o) { o = o || {}; return H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', sw: o.sw || (o.stroke ? 1.8 : 1.2), rx: 10 }); }
  // 大脑外侧面（额叶在左）
  function brainLat(g, x, y, s) {
    var pts = [[20, 112], [26, 70], [52, 36], [98, 16], [152, 10], [206, 18], [250, 40], [280, 76], [290, 112], [280, 142], [252, 154], [226, 168], [196, 172], [160, 170], [124, 176], [92, 170], [62, 158], [38, 142]];
    var at = function (px, py) { return [x + px * s, y + py * s]; };
    var d = Sh.smooth(pts.map(function (p) { return at(p[0], p[1]); }), true);
    var id = 'bl' + Math.random().toString(36).slice(2, 7), cp = S('clipPath', { id: id }, g); S('path', { d: d }, cp);
    S('path', { d: d, fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
    var hl = S('g', { 'clip-path': 'url(#' + id + ')' }, g);
    S('path', { d: 'M' + at(166, 12).join(',') + ' C' + at(156, 44).join(',') + ' ' + at(146, 80).join(',') + ' ' + at(134, 114).join(','), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
    S('path', { d: 'M' + at(78, 122).join(',') + ' C' + at(130, 108).join(',') + ' ' + at(180, 106).join(',') + ' ' + at(214, 96).join(','), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
    S('path', { d: 'M' + at(250, 40).join(',') + ' C' + at(244, 60).join(',') + ' ' + at(246, 90).join(',') + ' ' + at(252, 154).join(','), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, g);
    [[[60, 40], [92, 52], [126, 46], [148, 36]], [[36, 78], [70, 88], [104, 84], [130, 88]], [[150, 14], [142, 44], [130, 76], [120, 108]], [[184, 14], [176, 42], [168, 72], [156, 104]], [[180, 62], [206, 54], [232, 56], [250, 64]], [[84, 146], [120, 138], [168, 132], [214, 122], [236, 112]], [[104, 162], [150, 154], [200, 146], [236, 138]], [[262, 84], [272, 104], [270, 128]], [[52, 118], [70, 108], [90, 110]]].forEach(function (q) { S('path', { d: Sh.smooth(q.map(function (p) { return at(p[0], p[1]); }), false), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.1, opacity: .5, 'stroke-linecap': 'round' }, hl); });
    [['额叶', 58, 10], ['顶叶', 236, 6], ['枕叶', 301, 96], ['颞叶', 96, 192]].forEach(function (q) { var p = at(q[1], q[2]); var t = lbl(g, p[0], p[1], q[0], MUT, 'middle', 13, 700); t.setAttribute('opacity', .75); });
    var cbp = at(244, 183); lbl(g, cbp[0], cbp[1], '小脑', MUT, 'middle', 12, 700);
    S('ellipse', { cx: at(244, 178)[0], cy: at(244, 178)[1], rx: 40 * s, ry: 22 * s, fill: 'var(--gm)', opacity: .7, stroke: 'var(--edge)' }, g);
    return { at: at, hl: hl, poly: function (pp, attrs) { var a = attrs || {}; a.d = Sh.smooth(pp.map(function (p) { return at(p[0], p[1]); }), true, .55); return S('path', a, hl); } };
  }
  // 通用：脑叶分区 + 右侧编号说明，依次高亮
  function lobeItem(ttl, regions, rows, extra) {
    var g = L.root;
    title(ttl);
    panel(20, 48, 470, 484, '', MUT);
    var B = brainLat(S('g', null, g), 44, 150, 1.42);
    var shapes = regions.map(function (r) { return B.poly(r[0], { fill: r[1], opacity: .16, stroke: r[1], 'stroke-width': 1.5 }); });
    var nums = regions.map(function (r) { var c = r[2], p = B.at(c[0], c[1]), gg = G(g); S('circle', { cx: p[0], cy: p[1], r: 11, fill: r[1] }, gg); lbl(gg, p[0], p[1] + 4.5, r[3], '#fff', 'middle', 12.5); return gg; });
    if (extra) extra(g, B);
    panel(506, 48, 434, 484, '', MUT);
    var hs = rows.map(function (r) { return 43 + 17.5 * Sh.wrap(r[2][1], 382 / 13).length; }), sum = hs.reduce(function (a, b) { return a + b; }, 0), gp = Math.max(4, Math.min(12, (468 - sum) / (rows.length - 1))), y = 48 + (484 - sum - gp * (rows.length - 1)) / 2, cards = [];
    rows.forEach(function (r, i) {
      var gg = G(g), h = hs[i];
      card(gg, 520, y, 406, h);
      S('circle', { cx: 540, cy: y + 22, r: 11, fill: r[0] }, gg); lbl(gg, 540, y + 26.5, r[1], '#fff', 'middle', 12.5);
      lbl(gg, 560, y + 27, r[2][0], r[0], 'start', 14);
      blk(gg, 534, y + 49, r[2][1], 13, 382);
      cards.push(gg); y += h + gp;
    });
    seq.k = -1;
    seq.tick = function (t) {
      seqIn(nums, t, 200, 160); seqIn(cards, t, 300, 500);
      var k = t < 300 ? -1 : Math.floor((t - 300) / 1100) % regions.length;
      if (k !== seq.k) { seq.k = k; shapes.forEach(function (s, i) { s.setAttribute('opacity', i === k ? .62 : .2); }); }
    };
  }

  function rFrontal() {
    lobeItem('额叶损害（教材 p5–6）', [
      [[[20, 112], [26, 70], [52, 36], [70, 34], [62, 80], [56, 124], [38, 142]], GRN, [40, 92], '1'],
      [[[148, 12], [164, 12], [146, 80], [132, 114], [118, 112], [130, 78]], LES, [140, 62], '2'],
      [[[104, 18], [146, 12], [136, 40], [100, 46]], ORG, [118, 30], '3'],
      [[[96, 50], [134, 44], [126, 74], [92, 78]], PUR, [110, 62], '4'],
      [[[84, 98], [120, 88], [124, 108], [92, 116]], BLUE, [104, 104], '5']
    ], [
      [GRN, '1', ['额极：精神障碍', '记忆、注意力减退，淡漠迟钝，缺乏始动性和内省力，可欣快或易怒']],
      [LES, '2', ['中央前回', '刺激 → 对侧 Jackson 癫痫；破坏 → 单瘫；上部管下肢，下部管面、舌、上肢']],
      [ORG, '3', ['额上回后部', '对侧上肢强握反射、摸索反射']],
      [PUR, '4', ['额中回后部', '刺激 → 双眼向病灶对侧凝视；破坏 → 向病灶侧凝视；更后部 → 书写不能']],
      [BLUE, '5', ['优势侧额下回后部', '运动性失语（Broca 区）']],
      [MUT, '+', ['内侧面与底面', '旁中央小叶 → 对侧膝以下瘫，矢状窦旁脑膜瘤可致双下肢瘫伴尿便障碍；底面肿瘤 → Foster-Kennedy 综合征'], 84]
    ]);
  }
  function rParietal() {
    lobeItem('顶叶损害（教材 p6）', [
      [[[166, 12], [184, 14], [164, 80], [150, 114], [134, 114], [146, 80]], LES, [160, 50], '1'],
      [[[186, 16], [244, 38], [228, 64], [178, 58]], ORG, [210, 40], '2'],
      [[[174, 74], [212, 70], [220, 96], [184, 104]], PUR, [196, 86], '3'],
      [[[222, 66], [254, 62], [262, 96], [228, 104]], BLUE, [242, 82], '4']
    ], [
      [LES, '1', ['中央后回（破坏性）', '对侧复合性感觉障碍：实体觉、位置觉、两点辨别觉、皮肤定位觉减退；刺激性 → 感觉性癫痫']],
      [ORG, '2', ['顶上小叶', '触觉和实体觉的皮质中枢，病变同样表现为皮质感觉障碍']],
      [PUR, '3', ['优势侧缘上回：运用中枢', '纤维经同侧运动区，再经胼胝体到对侧运动区 → 病变产生双侧失用']],
      [BLUE, '4', ['优势侧角回：Gerstmann 综合征', '计算不能、手指失认、左右辨别不能、书写不能，有时伴失读；角回也是阅读中枢']],
      [MUT, '+', ['顶叶（多为非优势侧）', '体象障碍：偏侧忽视、病觉缺失等']]
    ]);
  }
  function rTemporal() {
    lobeItem('颞叶损害（教材 p6–7）', [
      [[[168, 114], [214, 98], [224, 120], [182, 136]], LES, [196, 118], '1'],
      [[[150, 142], [212, 128], [220, 150], [160, 164]], ORG, [184, 148], '2'],
      [[[74, 124], [112, 118], [116, 150], [84, 156]], PUR, [94, 138], '3'],
      [[[118, 124], [160, 118], [156, 140], [120, 146]], BLUE, [138, 132], '4']
    ], [
      [LES, '1', ['优势侧颞上回后部（Wernicke 区）', '感觉性失语：听得见声音，但不理解话的含义']],
      [ORG, '2', ['优势侧颞中回后部', '命名性失语：能说用途，说不出名称，告诉后能复述但很快忘掉']],
      [PUR, '3', ['钩回', '幻嗅、幻味，伴舔唇、咀嚼：钩回发作']],
      [BLUE, '4', ['海马（颞叶内侧）', '癫痫：错觉、幻觉、自动症、似曾相识感等；严重的近记忆障碍']],
      [MUT, '+', ['广泛病变与视辐射', '优势侧广泛或双侧颞叶 → 人格、情绪、记忆等精神症状；视辐射受损 → 双眼对侧同向上象限盲'], 84]
    ]);
  }
  function rOcc() {
    var g = L.root;
    title('枕叶损害：主要是视觉障碍（教材 p7）');
    panel(20, 48, 470, 484, '内侧面：距状裂上下', MUT);
    var cx = 250, cy = 250;
    S('path', { d: 'M90,250 C90,150 170,92 260,92 C350,92 420,160 420,250 C420,330 360,390 270,392 C200,394 120,360 100,300 Z', fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
    var cu = S('path', { d: 'M260,250 C300,220 360,200 418,214 C416,160 380,110 330,96 C300,150 280,200 260,250 Z', fill: ORG, opacity: .2, stroke: ORG }, g);
    var li = S('path', { d: 'M260,250 C300,262 360,276 416,268 C410,320 370,370 300,388 C290,330 280,290 260,250 Z', fill: BLUE, opacity: .2, stroke: BLUE }, g);
    S('path', { d: 'M180,250 C220,250 250,250 260,250 C300,240 360,236 420,240', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 3 }, g);
    lbl(g, 300, 236, '距状裂', MUT, 'start', 12, 600);
    lbl(g, 360, 150, '楔回', ORG, 'middle', 14); lbl(g, 360, 330, '舌回', BLUE, 'middle', 14);
    lbl(g, 120, 210, '（左侧为前方）', MUT, 'start', 11.5, 600);
    var vf = G(g, 1);
    lbl(vf, 40, 438, '对侧视野：', INK, 'start', 13);
    function field(x, y, hl) { var gg = S('g', null, vf); S('circle', { cx: x, cy: y, r: 26, fill: 'var(--pan2)', stroke: 'var(--line)' }, gg); var q = S('path', { d: '', fill: LES, opacity: .75 }, gg); S('path', { d: 'M' + (x - 26) + ',' + y + ' L' + (x + 26) + ',' + y + ' M' + x + ',' + (y - 26) + ' L' + x + ',' + (y + 26), stroke: 'var(--line)' }, gg); return q; }
    var qa = field(150, 470), qb = field(250, 470);
    lbl(vf, 150, 512, '楔回 → 下象限盲', ORG, 'middle', 12); lbl(vf, 250, 512, '舌回 → 上象限盲', BLUE, 'middle', 12);
    qa.setAttribute('d', 'M150,470 L124,470 A26,26 0 0 0 150,496 Z'); qb.setAttribute('d', 'M250,470 L250,444 A26,26 0 0 0 224,470 Z');
    lbl(vf, 330, 466, '（图示为右侧病灶，', MUT, 'start', 11.5, 600); lbl(vf, 330, 482, '缺损在左侧视野）', MUT, 'start', 11.5, 600);
    panel(506, 48, 434, 484, '', MUT);
    var rows = [
      [LES, '双侧视中枢', '皮质盲：全盲，视物不见，但对光反射存在'],
      [ORG, '一侧视中枢', '对侧同向性偏盲，中心视野不受影响：黄斑回避'],
      [BLUE, '距状裂以下舌回 / 以上楔回', '舌回 → 对侧同向上象限盲；楔回 → 对侧同向下象限盲'],
      [PUR, '优势侧纹状区周围', '视觉失认：不认识看到的钥匙，摸一下就认得'],
      [GRN, '顶枕颞交界区', '视物变形：变大、变小、歪斜、变色，有时是癫痫先兆'],
      [MUT, '刺激性病变', '幻视：闪光、暗影、色彩']
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 66 + i * 76; card(gg, 520, y, 406, 68); S('rect', { x: 520, y: y, width: 6, height: 68, rx: 3, fill: r[0] }, gg); lbl(gg, 538, y + 26, r[1], r[0] === MUT ? INK : r[0], 'start', 14); blk(gg, 538, y + 50, r[2], 12.5, 380); els.push(gg); });
    seq.tick = function (t) { var a = (Math.sin(t / 500) + 1) / 2; cu.setAttribute('opacity', (.15 + .35 * a).toFixed(2)); li.setAttribute('opacity', (.15 + .35 * (1 - a)).toFixed(2)); seqIn(els, t, 200, 450); };
  }

  /* ---------- 失用 ---------- */
  function rApraxia() {
    var g = L.root;
    title('五种失用：意识清楚、能理解、肢体不瘫，却做不好有目的的动作（教材 p65–66）');
    var cards = [
      ['观念性失用', '双侧大脑半球', '动作的概念乱了：顺序颠倒、目的错误；模仿一般无障碍', 'seq', LES],
      ['观念运动性失用', '优势侧顶叶', '自然状态下能做、能口述，但不能按指令做：让张口不会，给苹果会咬', 'cmd', ORG],
      ['肢体运动性失用', '双侧或对侧皮质运动区', '上肢远端精细熟练动作丧失：不能弹琴、书写、编织', 'fine', PUR],
      ['结构性失用', '非优势侧顶叶或顶枕联合区', '空间分析障碍：画图、搭模型时拼不成整体', 'cube', BLUE],
      ['穿衣失用', '非优势侧顶叶', '穿衣上下、前后、正反颠倒，扣错纽扣，两腿穿进一条裤腿', 'shirt', GRN]
    ];
    var els = [];
    cards.forEach(function (c, i) {
      var gg = G(g), col = i % 3, row = Math.floor(i / 3), x = 20 + col * 310 + (row ? 155 : 0), y = 52 + row * 244;
      S('rect', { x: x, y: y, width: 300, height: 232, rx: 12, class: 'pc' }, gg);
      S('rect', { x: x, y: y, width: 300, height: 6, rx: 3, fill: c[4] }, gg);
      lbl(gg, x + 16, y + 34, c[0], c[4], 'start', 16);
      lbl(gg, x + 16, y + 58, '病灶：' + c[1], INK, 'start', 12.5);
      icon(gg, c[3], x + 150, y + 112, c[4]);
      blk(gg, x + 16, y + 180, c[2], 12.5, 270);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 100, 600); };
  }
  function icon(g, k, x, y, c) {
    if (k === 'seq') { var steps = ['倒水', '取糖', '搅拌', '入杯']; steps.forEach(function (s, i) { H.rr(g, x - 128 + i * 64, y - 18, 56, 34, { fill: 'var(--pan2)', stroke: c, rx: 7 }); lbl(g, x - 100 + i * 64, y + 4, s, INK, 'middle', 12); }); lbl(g, x, y + 36, '正确顺序：取糖 → 入杯 → 倒水 → 搅拌', MUT, 'middle', 11.5, 600); }
    if (k === 'cmd') { H.rr(g, x - 128, y - 24, 120, 50, { fill: 'var(--pan2)', stroke: LES, rx: 8 }); lbl(g, x - 68, y - 4, '“请张口”', INK, 'middle', 12.5); lbl(g, x - 68, y + 16, '✗ 做不到', LES, 'middle', 12.5); H.rr(g, x + 8, y - 24, 120, 50, { fill: 'var(--pan2)', stroke: OK, rx: 8 }); S('circle', { cx: x + 40, cy: y, r: 12, fill: '#d24c44' }, g); lbl(g, x + 86, y - 4, '给苹果', INK, 'middle', 12.5); lbl(g, x + 86, y + 16, '✓ 张嘴就咬', OK, 'middle', 12.5); }
    if (k === 'fine') { for (var i = 0; i < 9; i++) S('rect', { x: x - 90 + i * 20, y: y - 22, width: 18, height: 48, rx: 2, fill: '#f2f2f2', stroke: '#888' }, g); [0, 1, 3, 4, 5, 7].forEach(function (i) { S('rect', { x: x - 78 + i * 20, y: y - 22, width: 12, height: 28, fill: '#222' }, g); }); lbl(g, x + 110, y + 6, '✗', LES, 'middle', 20); }
    if (k === 'cube') { S('path', { d: 'M' + (x - 70) + ',' + (y - 10) + ' l30,-20 l40,0 l-30,20 z M' + (x - 70) + ',' + (y - 10) + ' l0,40 l40,0 l0,-40 M' + (x - 30) + ',' + (y + 30) + ' l30,-20 l0,-40', fill: 'none', stroke: OK, 'stroke-width': 2 }, g); lbl(g, x - 40, y + 46, '要画的', MUT, 'middle', 11.5, 600); S('path', { d: 'M' + (x + 30) + ',' + (y - 20) + ' l40,0 l-10,30 M' + (x + 46) + ',' + (y + 4) + ' l30,6 l-6,22 l-30,-4 M' + (x + 30) + ',' + (y + 28) + ' l14,-30', fill: 'none', stroke: LES, 'stroke-width': 2 }, g); lbl(g, x + 54, y + 46, '画出来的', MUT, 'middle', 11.5, 600); }
    if (k === 'shirt') { S('path', { d: 'M' + (x - 40) + ',' + (y + 26) + ' l-26,-18 l14,-18 l16,8 l0,-26 l72,0 l0,26 l16,-8 l14,18 l-26,18 z', fill: c, opacity: .5, stroke: c, transform: 'rotate(180 ' + x + ' ' + (y + 6) + ')' }, g); lbl(g, x, y + 52, '上下颠倒', INK, 'middle', 12.5, 700); }
  }

  /* ---------- 失认 ---------- */
  function rAgnosia() {
    var g = L.root;
    title('失认：感觉正常、意识清楚，却认不出熟悉的事物（教材 p66）');
    var cs = [
      ['视觉失认', '枕叶', '看得清，却认不出；摸一下或听到铃声就知道是手机', ['物体失认', '面容失认：认不出家人朋友', '颜色失认'], 'eye', PUR],
      ['听觉失认', '双侧颞上回中部及听觉联络纤维', '听力正常，却辨认不出以前熟悉的声音：手机铃声、动物叫声、汽车声', [], 'ear', ORG],
      ['触觉失认', '双侧顶叶角回及缘上回', '即实体觉缺失：初级触觉和位置觉正常，闭眼摸不出牙刷、钥匙，睁眼一看就认得', ['患者少有主诉，需仔细检查'], 'hand', BLUE]
    ];
    var els = [];
    cs.forEach(function (c, i) {
      var gg = G(g), x = 20 + i * 310;
      S('rect', { x: x, y: 48, width: 300, height: 484, rx: 12, class: 'pc' }, gg);
      S('rect', { x: x, y: 48, width: 300, height: 6, rx: 3, fill: c[5] }, gg);
      lbl(gg, x + 16, 84, c[0], c[5], 'start', 17);
      blk(gg, x + 16, 110, '病灶：' + c[1], 13, 270, INK, 700);
      var ix = x + 150, iy = 210;
      if (c[4] === 'eye') { S('ellipse', { cx: ix - 40, cy: iy, rx: 36, ry: 20, fill: '#fff', stroke: '#8a98aa' }, gg); S('circle', { cx: ix - 40, cy: iy, r: 10, fill: 'var(--stt)' }, gg); H.arrow(gg, ix, iy, ix + 30, iy, { stroke: MUT, sw: 1.6 }); H.rr(gg, ix + 40, iy - 30, 34, 60, { fill: '#222', stroke: '#888', rx: 6 }); lbl(gg, ix + 57, iy - 38, '?', LES, 'middle', 22); }
      if (c[4] === 'ear') { S('path', { d: 'M' + (ix - 50) + ',' + (iy + 30) + ' C' + (ix - 80) + ',' + (iy + 20) + ' ' + (ix - 80) + ',' + (iy - 40) + ' ' + (ix - 40) + ',' + (iy - 40) + ' C' + (ix - 10) + ',' + (iy - 40) + ' ' + (ix - 10) + ',' + (iy) + ' ' + (ix - 30) + ',' + (iy + 10) + ' C' + (ix - 40) + ',' + (iy + 16) + ' ' + (ix - 36) + ',' + (iy + 30) + ' ' + (ix - 50) + ',' + (iy + 30), fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.5 }, gg); [12, 24, 36].forEach(function (r) { S('path', { d: 'M' + (ix + r) + ',' + (iy - r) + ' A' + (r * 1.4) + ',' + (r * 1.4) + ' 0 0 1 ' + (ix + r) + ',' + (iy + r), fill: 'none', stroke: ORG, 'stroke-width': 2 }, gg); }); lbl(gg, ix + 70, iy - 30, '?', LES, 'middle', 22); }
      if (c[4] === 'hand') { S('path', { d: 'M' + (ix - 60) + ',' + (iy + 40) + ' L' + (ix - 60) + ',' + (iy - 10) + ' C' + (ix - 60) + ',' + (iy - 30) + ' ' + (ix - 40) + ',' + (iy - 30) + ' ' + (ix - 40) + ',' + (iy - 10) + ' L' + (ix - 40) + ',' + (iy - 40) + ' C' + (ix - 40) + ',' + (iy - 56) + ' ' + (ix - 20) + ',' + (iy - 56) + ' ' + (ix - 20) + ',' + (iy - 40) + ' L' + (ix - 20) + ',' + (iy + 40) + ' Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, gg); S('path', { d: 'M' + ix + ',' + (iy + 10) + ' l40,0 m-40,0 a10,10 0 1 1 0,0.1 M' + (ix + 30) + ',' + (iy + 10) + ' l0,8 m8,-8 l0,8', fill: 'none', stroke: '#c9ced6', 'stroke-width': 3 }, gg); lbl(gg, ix + 70, iy - 20, '?', LES, 'middle', 22); }
      blk(gg, x + 16, 300, c[2], 13, 270);
      if (c[3].length) bul(gg, x + 16, 404, c[3], 12.5, 270, 4);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 100, 700); };
  }

  /* ---------- 体象障碍 ---------- */
  function rBody() {
    var g = L.root;
    title('体象障碍（非优势侧顶叶）与左右顶叶分工（教材 p6、p66）');
    panel(20, 48, 470, 484, '体象障碍的五种表现', ORG);
    var fig = S('g', null, g), fx = 120, fy = 120;
    S('circle', { cx: fx, cy: fy, r: 22, fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, fig);
    S('rect', { x: fx - 26, y: fy + 26, width: 52, height: 110, rx: 14, fill: '#c9b6a6' }, fig);
    var lt = S('rect', { x: fx + 28, y: fy + 30, width: 16, height: 100, rx: 8, fill: '#c9b6a6' }, fig); S('rect', { x: fx - 44, y: fy + 30, width: 16, height: 100, rx: 8, fill: '#c9b6a6' }, fig);
    S('rect', { x: fx - 24, y: fy + 140, width: 20, height: 120, rx: 9, fill: '#c9b6a6' }, fig); var ll = S('rect', { x: fx + 4, y: fy + 140, width: 20, height: 120, rx: 9, fill: '#c9b6a6' }, fig);
    var ghost = S('rect', { x: fx + 50, y: fy + 30, width: 16, height: 100, rx: 8, fill: 'none', stroke: PUR, 'stroke-dasharray': '4 3', opacity: 0 }, fig);
    lbl(g, fx, fy + 290, '（右侧顶叶病变，左侧身体受累）', MUT, 'middle', 11.5, 600);
    var rows = [['偏侧忽视', '对病变对侧的空间和物体不注意、不关心'], ['病觉缺失', '否认对侧肢体偏瘫，出示瘫肢仍否认'], ['手指失认', '不能辨别自己双手手指及其名称'], ['自体认识不能', '否认对侧肢体存在，或认为不是自己的'], ['幻肢现象', '认为肢体已不存在，或多出一个或数个']];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 84 + i * 86; card(gg, 220, y, 254, 78); lbl(gg, 234, y + 26, r[0], ORG, 'start', 14.5); blk(gg, 234, y + 50, r[1], 12.5, 232); els.push(gg); });
    panel(506, 48, 434, 484, '优势侧与非优势侧顶叶', MUT);
    var c1 = G(g);
    card(c1, 520, 82, 406, 196, { stroke: BLUE });
    lbl(c1, 534, 108, '优势侧（多为左侧）', BLUE, 'start', 15);
    bul(c1, 534, 136, ['角回：Gerstmann 综合征（失算、手指失认、左右失认、失写），角回也是阅读中枢', '缘上回：运用中枢，病变致双侧失用', '顶叶：观念运动性失用'], 12.5, 380, 5);
    var c2 = G(g);
    card(c2, 520, 290, 406, 168, { stroke: ORG });
    lbl(c2, 534, 316, '非优势侧（多为右侧）', ORG, 'start', 15);
    bul(c2, 534, 344, ['体象障碍：偏侧忽视、病觉缺失、自体认识不能、幻肢', '结构性失用、穿衣失用'], 12.5, 380, 5);
    var c3 = G(g);
    blk(c3, 522, 486, '记法：优势侧管“符号与指令”，非优势侧管“空间与自身”。', 13, 404, MUT, 700);
    seq.tick = function (t) {
      var a = (Math.sin(t / 400) + 1) / 2; lt.setAttribute('opacity', (.35 + .4 * a).toFixed(2)); ll.setAttribute('opacity', (.35 + .4 * a).toFixed(2)); ghost.setAttribute('opacity', t > 2400 ? (.3 + .5 * a).toFixed(2) : 0);
      seqIn(els, t, 100, 450); seqIn([c1, c2, c3], t, 2400, 600);
    };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    frontal: '<h2>额叶损害</h2><p class="en">第二章 · 大脑半球 · 额叶</p>' + ul(['<b>额极</b>：精神障碍为主，记忆力和注意力减退，表情淡漠，反应迟钝，缺乏始动性和内省力，可有欣快或易怒', '<b>中央前回</b>：刺激性病变 → 对侧上、下肢或面部抽搐（<b>Jackson 癫痫</b>）或继发全身发作；破坏性病变多引起单瘫；上部受损 → 对侧下肢瘫，下部受损 → 对侧面、舌或上肢瘫；严重广泛者对侧偏瘫', '<b>额上回后部</b>：对侧上肢强握反射和摸索反射', '<b>额中回后部</b>：刺激性 → 双眼向病灶对侧凝视；破坏性 → 双眼向病灶侧凝视；更后部 → 书写不能', '<b>优势侧额下回后部</b>：运动性失语', '<b>内侧面</b>：旁中央小叶 → 对侧膝以下瘫；矢状窦旁脑膜瘤压迫两侧下肢运动区 → 双下肢瘫伴尿便障碍（膝以下重、膝以上无瘫，可与脊髓病变鉴别）', '<b>底面</b>：额叶眶面损害 → 饮食过量、多尿、高热、出汗等；额叶底面肿瘤 → 同侧嗅觉缺失和视神经萎缩、对侧视乳头水肿（<b>Foster-Kennedy 综合征</b>）']) + ref('第二章第一节 大脑半球', 5),
    parietal: '<h2>顶叶损害</h2><p class="en">主要表现为皮质性感觉障碍、失用和失认</p>' + ul(['<b>中央后回和顶上小叶</b>：破坏性 → 病灶对侧肢体复合性感觉障碍（实体觉、位置觉、两点辨别觉、皮肤定位觉减退或缺失）；刺激性 → 对侧部分性感觉性癫痫，扩散至运动区可致部分性运动性发作或全身抽搐', '<b>体象障碍</b>：顶叶病变可产生，详见第三章', '<b>Gerstmann 综合征</b>：<b>优势侧角回</b>损害，计算不能（失算症）、手指失认、左右辨别不能（左右失认症）、书写不能（失写症），有时伴失读', '<b>失用症</b>：优势侧缘上回是运用功能的皮质代表区，纤维至同侧中央前回，再经胼胝体至对侧中央前回，所以优势侧缘上回病变可产生<b>双侧失用</b>', '功能分区：中央后回为深浅感觉中枢（倒人状）；顶上小叶为触觉和实体觉中枢；优势侧缘上回为运用中枢；角回为视觉性语言中枢（阅读中枢）']) + ref('第二章第一节 大脑半球', 6),
    temporal: '<h2>颞叶损害</h2><p class="en">主要是听觉、语言、记忆及精神活动障碍</p>' + ul(['<b>优势侧颞上回后部（Wernicke 区）</b>：感觉性失语，能听见声音但不理解含义', '<b>优势侧颞中回后部</b>：命名性失语，能说出物品用途但说不出名称，告诉后能复述但很快忘掉', '<b>钩回</b>：幻嗅和幻味，舔唇、咀嚼动作，称“钩回发作”', '<b>海马</b>：癫痫（错觉、幻觉、自动症、似曾相识感、情感异常、精神异常、内脏症状和抽搐），严重的近记忆障碍', '优势侧颞叶广泛病变或双侧颞叶病变：人格改变、情绪异常、记忆障碍、精神迟钝、表情淡漠', '颞叶深部视辐射和视束受损：<b>双眼对侧视野的同向上象限盲</b>']) + ref('第二章第一节 大脑半球', 6),
    occipital: '<h2>枕叶损害</h2><p class="en">主要引起视觉障碍</p>' + ul(['刺激性病变：闪光、暗影、色彩等幻视', '<b>双侧视觉中枢</b>病变：皮质盲，全盲，视物不见，但<b>对光反射存在</b>', '<b>一侧视中枢</b>病变：对侧视野同向性偏盲，中心视野不受影响，称<b>黄斑回避</b>', '距状裂以下<b>舌回</b> → 对侧同向性<b>上象限盲</b>；距状裂以上<b>楔回</b> → 对侧同向性<b>下象限盲</b>', '优势侧纹状区周围：<b>视觉失认</b>，对图形、面容或颜色失去辨别能力，借助触觉才能辨认', '顶枕颞交界区：视物变形（变大、变小、歪斜、颜色改变），有时是癫痫先兆']) + ref('第二章第一节 大脑半球', 7),
    apraxia: '<h2>失用</h2><p class="en">apraxia：意识清楚、语言理解及运动功能正常，却丧失完成有目的的复杂活动的能力</p>' + ul(['<b>观念性失用</b>：常由<b>双侧大脑半球</b>受累引起；对复杂精细动作失去正确概念，动作次序混乱、目的错误（如冲糖水直接向糖中倒水）；<b>模仿一般无障碍</b>；常见于中毒、脑小血管病、帕金森综合征', '<b>观念运动性失用</b>：病变多在<b>优势半球顶叶</b>；自然状态下能完成、能口述过程，但<b>不能按指令完成</b>（命其张口不能，给苹果则会张嘴去咬）', '<b>肢体运动性失用</b>：病变多在<b>双侧或对侧皮质运动区</b>；上肢远端失去执行精细熟练动作的能力，自发动作、执行口令和模仿均受影响（不能弹琴、书写、编织）', '<b>结构性失用</b>：病变多在<b>非优势半球顶叶或顶枕联合区</b>；空间分析和动作概念化障碍，绘制或制作有空间位置关系的图像或模型困难', '<b>穿衣失用</b>：病变在<b>非优势半球顶叶</b>；穿衣上下、正反、前后颠倒，扣错纽扣，双下肢穿入同一条裤腿']) + ref('第三章第二节 认知障碍', 65),
    agnosia: '<h2>失认</h2><p class="en">agnosia：无视觉、听觉和躯体感觉障碍，意识正常，却不能辨认以往熟悉的事物</p>' + ul(['<b>视觉失认</b>：病变多在<b>枕叶</b>；看得清但不能识别、描述和命名，通过其他感觉途径可认出；包括物体失认、面容失认、颜色失认', '<b>听觉失认</b>：病变多在<b>双侧颞上回中部</b>及其听觉联络纤维；听力正常但不能辨认熟悉的声音', '<b>触觉失认</b>：病变多在<b>双侧顶叶角回及缘上回</b>；即实体觉缺失，初级触觉和位置觉正常，闭眼不能触摸辨别熟悉的物品，睁眼看到或听到声音就能识别；患者少有主诉']) + ref('第三章第二节 认知障碍', 66),
    body: '<h2>体象障碍</h2><p class="en">病变多位于非优势半球顶叶</p>' + ul(['基本感知功能正常，但对自身躯体的存在、空间位置及各部位之间的关系失去辨别能力', '<b>偏侧忽视</b>：对病变对侧的空间和物体不注意、不关心', '<b>病觉缺失</b>：对对侧肢体偏瘫全然否认，出示偏瘫肢体仍否认', '<b>手指失认</b>：不能辨别自己双手手指和名称', '<b>自体认识不能</b>：否认对侧肢体存在，或认为不是自己的', '<b>幻肢现象</b>：认为肢体已不复存在，或多出一个或数个']) + '<h3>左右顶叶对照</h3>' + ul(['优势侧：角回 → Gerstmann 综合征；缘上回 → 双侧失用；顶叶 → 观念运动性失用', '非优势侧：体象障碍、结构性失用、穿衣失用']) + ref('第三章第二节 认知障碍', 66) + ref('第二章第一节 大脑半球', 6)
  };
  var TABLE = '<h2>脑叶损害速查</h2><div class="tw"><table><tr><th>部位</th><th>典型表现</th></tr>' +
    '<tr><td>额极</td><td>精神障碍、淡漠、缺乏始动性</td></tr><tr><td>中央前回</td><td>Jackson 癫痫；单瘫</td></tr><tr><td>额上回后部</td><td>对侧强握、摸索反射</td></tr><tr><td>额中回后部</td><td>凝视：刺激向对侧，破坏向病灶侧；书写不能</td></tr><tr><td>优势侧额下回后部</td><td>运动性失语</td></tr><tr><td>旁中央小叶</td><td>对侧膝以下瘫；双侧 → 双下肢瘫伴尿便障碍</td></tr><tr><td>额叶底面</td><td>Foster-Kennedy 综合征</td></tr>' +
    '<tr><td>中央后回</td><td>对侧复合性感觉障碍</td></tr><tr><td>优势侧角回</td><td>Gerstmann 综合征</td></tr><tr><td>优势侧缘上回</td><td>双侧失用</td></tr><tr><td>非优势侧顶叶</td><td>体象障碍、结构性失用、穿衣失用</td></tr>' +
    '<tr><td>优势侧颞上回后部</td><td>感觉性失语</td></tr><tr><td>优势侧颞中回后部</td><td>命名性失语</td></tr><tr><td>钩回</td><td>幻嗅幻味（钩回发作）</td></tr><tr><td>海马</td><td>癫痫、近记忆障碍</td></tr><tr><td>颞叶视辐射</td><td>对侧同向上象限盲</td></tr>' +
    '<tr><td>双侧枕叶视中枢</td><td>皮质盲，对光反射存在</td></tr><tr><td>一侧枕叶</td><td>对侧同向偏盲，黄斑回避</td></tr><tr><td>舌回 / 楔回</td><td>上象限盲 / 下象限盲</td></tr></table></div>';
  var QUIZ = [
    { q: '额中回后部破坏性病变时，双眼', o: ['向病灶对侧凝视', '向病灶侧凝视', '向上凝视麻痹', '内斜视', '无改变'], a: 1, why: '刺激性病变向对侧，破坏性病变向病灶侧凝视。', id: 'frontal' },
    { q: '额叶底面肿瘤出现同侧嗅觉缺失、视神经萎缩和对侧视乳头水肿，称为', o: ['Gerstmann 综合征', 'Foster-Kennedy 综合征', 'Horner 综合征', 'Weber 综合征', 'Parinaud 综合征'], a: 1, why: '额叶底面肿瘤：福-肯综合征。', id: 'frontal' },
    { q: '旁中央小叶病变引起', o: ['对侧上肢瘫', '对侧面舌瘫', '对侧膝以下瘫', '同侧偏瘫', '双眼凝视'], a: 2, why: '旁中央小叶病变可使对侧膝以下瘫痪。', id: 'frontal' },
    { q: 'Gerstmann 综合征的病变部位是', o: ['优势侧缘上回', '优势侧角回', '非优势侧顶叶', '优势侧额下回后部', '颞上回后部'], a: 1, why: 'Gerstmann 综合征为优势侧角回损害。', id: 'parietal' },
    { q: '以下不属于 Gerstmann 综合征的是', o: ['计算不能', '手指失认', '左右辨别不能', '书写不能', '病觉缺失'], a: 4, why: '病觉缺失属于体象障碍（非优势侧顶叶）。', id: 'parietal' },
    { q: '能说出物品用途但说不出名称，病变在', o: ['优势侧额下回后部', '优势侧颞上回后部', '优势侧颞中回后部', '优势侧角回', '弓状纤维'], a: 2, why: '命名性失语：优势半球颞中回后部。', id: 'temporal' },
    { q: '颞叶深部视辐射受损出现', o: ['对侧同向下象限盲', '对侧同向上象限盲', '双颞侧偏盲', '皮质盲', '单眼全盲'], a: 1, why: '颞叶视辐射受损 → 双眼对侧同向上象限盲。', id: 'temporal' },
    { q: '双侧枕叶视中枢病变（皮质盲）的特点是', o: ['对光反射消失', '对光反射存在', '视乳头水肿', '只有上象限盲', '视力正常'], a: 1, why: '皮质盲：全盲，但对光反射存在。', id: 'occipital' },
    { q: '一侧枕叶视中枢病变出现对侧同向偏盲，中心视野保留，称为', o: ['黄斑分裂', '黄斑回避', '管状视野', '象限盲', '偏侧忽视'], a: 1, why: '黄斑回避：一侧视中枢病变，中心视野不受影响。', id: 'occipital' },
    { q: '患者能自然地张嘴咬苹果，但让他张口却做不到，属于', o: ['观念性失用', '观念运动性失用', '肢体运动性失用', '结构性失用', '穿衣失用'], a: 1, why: '观念运动性失用：不能按指令完成动作，病变多在优势半球顶叶。', id: 'apraxia' },
    { q: '结构性失用的病变多位于', o: ['优势侧额叶', '优势侧顶叶', '非优势侧顶叶或顶枕联合区', '双侧颞叶', '小脑'], a: 2, why: '结构性失用：非优势半球顶叶或顶枕联合区。', id: 'apraxia' },
    { q: '闭眼摸不出手中的钥匙，睁眼一看就认得，初级触觉正常，病变在', o: ['枕叶', '双侧颞上回中部', '双侧顶叶角回及缘上回', '中央前回', '额极'], a: 2, why: '触觉失认（实体觉缺失）：双侧顶叶角回及缘上回。', id: 'agnosia' },
    { q: '体象障碍的病变多位于', o: ['优势侧顶叶', '非优势侧顶叶', '优势侧颞叶', '枕叶', '额极'], a: 1, why: '体象障碍病变多位于非优势半球顶叶。', id: 'body' },
    { q: '否认自己左侧肢体偏瘫，属于', o: ['偏侧忽视', '病觉缺失', '自体认识不能', '幻肢现象', '手指失认'], a: 1, why: '病觉缺失：对偏瘫全然否认。', id: 'body' }
  ];

  Sh.mount({
    title: '脑叶损害、失用与失认图解',
    sub: '第二、三章：额叶、顶叶、颞叶、枕叶各部位损害的表现，五种失用、三种失认与体象障碍，优势侧与非优势侧顶叶的分工',
    items: ITEMS, defaultId: 'frontal', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '速查表'
  });
})();
