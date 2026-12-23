(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)';
  var SKIN = 'var(--skin)', SKIN2 = 'var(--skin-edge)';
  var ITEMS = [
    { id: 'ras', name: '意识靠什么维持：网状激活系统与大脑皮质', short: '意识的结构基础', group: '先懂原理', cap: '上行网状激活系统或双侧大脑皮质损害都可导致意识障碍；觉醒度下降与意识内容改变是两回事', tourMs: 10000 },
    { id: 'map', name: '病灶在哪，出现哪种状态', short: '病灶与状态', group: '先懂原理', cap: '双侧皮质 → 去皮质；中脑、上位脑桥 → 去大脑强直；脑干上部和丘脑 → 无动性缄默；脑桥基底部 → 闭锁', tourMs: 11000 },
    { id: 'akm', name: '去皮质综合征与无动性缄默症', short: '貌似清醒的两种', group: '特殊类型', cap: '都有睡眠觉醒周期而对外界无反应；去皮质者肌张力高、锥体束征阳性，无动性缄默则相反', tourMs: 11000 },
    { id: 'vs', name: '植物状态：UWS、MCS 与持续性植物状态', short: '植物状态', group: '特殊类型', cap: '大脑半球严重受损、脑干相对保留；创伤后 12 个月、非创伤后 3 个月以上称持续性植物状态', tourMs: 10000 },
    { id: 'lis', name: '容易误当成昏迷的三种情况', short: '闭锁、意志缺失、木僵', group: '鉴别', cap: '闭锁综合征意识清醒，只能瞬目和眼球垂直运动；意志缺失缺乏始动性；木僵见于精神疾病，缓解后能回忆', tourMs: 11000 },
    { id: 'bd', name: '脑死亡怎么判定', short: '脑死亡', group: '鉴别', cap: '无反应、脑干反射全部消失、无自主呼吸；脑电图平直、TCD 无脑血流、SEP 提示脑干功能丧失；持续至少 12 小时', tourMs: 11000 },
    { id: 'delir', name: '意识模糊与谵妄：意识内容改变', short: '谵妄', group: '鉴别', cap: '急性脑高级功能障碍：注意、定向、记忆受损，错觉幻觉，夜重昼轻、呈波动', tourMs: 10000 }
  ];
  var L = {}, seq = null;
  var R = { ras: rRas, map: rMap, akm: rAkm, vs: rVs, lis: rLis, bd: rBd, delir: rDel };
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
  // 正中矢状面：大脑、丘脑、脑干、小脑
  function sag(g, x, y, s) {
    var at = function (px, py) { return [x + px * s, y + py * s]; }, P = function (pts) { return 'M' + pts.map(function (p) { return at(p[0], p[1]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' L'); };
    var cx = Sh.smooth([[30, 150], [40, 80], [90, 30], [170, 12], [250, 22], [310, 70], [330, 140], [310, 200], [250, 222], [200, 214], [150, 220], [90, 214], [45, 190]].map(function (p) { return at(p[0], p[1]); }), true);
    S('path', { d: cx, fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, g);
    S('path', { d: Sh.smooth([[56, 150], [64, 96], [104, 54], [170, 38], [238, 46], [290, 86], [304, 140], [286, 186], [236, 200], [170, 196], [104, 196], [66, 180]].map(function (p) { return at(p[0], p[1]); }), true), fill: 'var(--wm)', opacity: .55 }, g);
    S('path', { d: 'M' + at(110, 120).join(',') + ' C' + at(150, 96).join(',') + ' ' + at(220, 96).join(',') + ' ' + at(250, 126).join(','), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 6 * s, 'stroke-linecap': 'round', opacity: .6 }, g);
    S('ellipse', { cx: at(178, 146)[0], cy: at(178, 146)[1], rx: 26 * s, ry: 17 * s, fill: 'var(--gm)', stroke: 'var(--edge)' }, g);
    S('path', { d: P([[166, 160], [190, 160], [196, 196], [198, 232], [196, 262], [190, 300], [172, 300], [168, 262], [164, 232], [160, 196]]) + 'Z', fill: 'var(--tis2)', stroke: 'var(--edge)', 'stroke-width': 1.4 }, g);
    S('ellipse', { cx: at(244, 252)[0], cy: at(244, 252)[1], rx: 44 * s, ry: 30 * s, fill: 'var(--gm)', opacity: .85, stroke: 'var(--edge)' }, g);
    return { at: at };
  }

  /* ---------- 网状激活系统 ---------- */
  function rRas() {
    var g = L.root;
    title('意识靠什么维持：上行网状激活系统 + 双侧大脑皮质');
    panel(20, 48, 470, 484, '觉醒的通路（教材 p58）', MUT);
    var B = sag(S('g', null, g), 70, 90, 1.12);
    var path = S('path', { d: 'M' + B.at(180, 296).join(',') + ' L' + B.at(178, 230).join(',') + ' L' + B.at(178, 150).join(','), fill: 'none', stroke: ORG, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    var rays = S('g', { opacity: 0 }, g);
    [[70, 120], [110, 60], [170, 40], [240, 50], [300, 100], [300, 160], [90, 180]].forEach(function (p) { var a = B.at(178, 146), b = B.at(p[0], p[1]); S('path', { d: 'M' + a.join(',') + ' L' + b.join(','), stroke: ORG, 'stroke-width': 2.4, 'stroke-dasharray': '6 4', fill: 'none' }, rays); });
    var dot = S('circle', { cx: 0, cy: 0, r: 7, fill: '#ffe27a' }, g);
    var lb = G(g);
    lbl(lb, B.at(150, 262)[0], B.at(150, 262)[1], '脑干网状结构', ORG, 'end', 13);
    lbl(lb, B.at(150, 280)[0], B.at(150, 280)[1], '接受各种感觉侧支', MUT, 'end', 11.5, 600);
    lbl(lb, B.at(210, 150)[0] + 14, B.at(210, 150)[1], '丘脑非特异性核团', ORG, 'start', 12.5);
    lbl(lb, B.at(170, 6)[0], B.at(170, 6)[1], '弥散投射到整个大脑皮质', ORG, 'middle', 12.5);
    lbl(lb, 40, 500, '上行网状激活系统或双侧大脑皮质受损 → 意识障碍', LES, 'start', 13.5);
    panel(506, 48, 434, 484, '意识障碍的两类', MUT);
    var c1 = G(g);
    card(c1, 520, 82, 406, 196, { stroke: ORG });
    lbl(c1, 534, 106, '觉醒度下降', ORG, 'start', 15);
    var lv = [['嗜睡', '能叫醒，醒后可简单回答，停止刺激又入睡', .25], ['昏睡', '较重刺激才能唤醒，醒后答话含糊', .5], ['昏迷', '不能唤醒，按程度分浅、中、深', .85]];
    lv.forEach(function (v, i) { var y = 130 + i * 48; S('rect', { x: 534, y: y, width: 90, height: 14, rx: 7, fill: 'var(--pan2)', stroke: 'var(--line)' }, c1); S('rect', { x: 534, y: y, width: 90 * v[2], height: 14, rx: 7, fill: ORG, opacity: .8 }, c1); lbl(c1, 636, y + 12, v[0], INK, 'start', 13.5); blk(c1, 680, y + 12, v[1], 12, 234, MUT, 600); });
    var c2 = G(g);
    card(c2, 520, 292, 406, 150, { stroke: PUR });
    lbl(c2, 534, 316, '意识内容改变', PUR, 'start', 15);
    lbl(c2, 534, 344, '意识模糊', INK, 'start', 13.5); blk(c2, 610, 344, '注意力减退、定向障碍、反应淡漠，对刺激有反应但低于正常', 12, 300, MUT, 600);
    lbl(c2, 534, 394, '谵妄', INK, 'start', 13.5); blk(c2, 610, 394, '急性脑高级功能障碍，错觉幻觉、昼轻夜重、波动', 12, 300, MUT, 600);
    var c3 = G(g);
    blk(c3, 522, 470, '分级（嗜睡→深昏迷）在“意识障碍颅高压与脑疝”一页有逐级动画；本页讲几种特殊状态。', 12.5, 404, MUT, 600);
    seq.tick = function (t) {
      var u = ((t % 2600) / 2600), a = B.at(180, 296), b = B.at(178, 150), p = u < .7 ? u / .7 : 1;
      dot.setAttribute('cx', (a[0] + (b[0] - a[0]) * p).toFixed(1)); dot.setAttribute('cy', (a[1] + (b[1] - a[1]) * p).toFixed(1)); dot.setAttribute('opacity', u < .7 ? 1 : 0);
      rays.setAttribute('opacity', u >= .65 ? (.4 + .6 * Math.sin((u - .65) / .35 * Math.PI)).toFixed(2) : (t > 2600 ? .35 : 0));
      if (t > 900 && !lb.__on) { lb.__on = 1; Sh.fade(lb, 1, 400); }
      seqIn([c1, c2, c3], t, 1400, 700);
    };
  }

  /* ---------- 病灶与状态 ---------- */
  function rMap() {
    var g = L.root;
    title('病灶在哪，出现哪种状态（教材 p61–62）');
    panel(20, 48, 470, 484, '正中矢状面', MUT);
    var B = sag(S('g', null, g), 70, 96, 1.12);
    var spots = [
      ['1', [[60, 120], [170, 30], [300, 110]], LES, 'cortex'],
      ['2', [[178, 150]], ORG, 'pt'],
      ['3', [[180, 196]], PUR, 'mid'],
      ['4', [[176, 248]], BLUE, 'pons'],
      ['5', [[70, 120]], GRN, 'front']
    ];
    var dots = [];
    spots.forEach(function (s) {
      var gg = G(g);
      if (s[3] === 'cortex') { S('path', { d: Sh.smooth([[30, 150], [40, 80], [90, 30], [170, 12], [250, 22], [310, 70], [330, 140], [310, 200], [250, 222], [200, 214], [150, 220], [90, 214], [45, 190]].map(function (p) { return B.at(p[0], p[1]); }), true), fill: 'none', stroke: LES, 'stroke-width': 7, opacity: .55 }, gg); var p = B.at(250, 22); S('circle', { cx: p[0], cy: p[1] - 2, r: 12, fill: LES }, gg); lbl(gg, p[0], p[1] + 3, '1', '#fff', 'middle', 12.5); }
      else if (s[3] === 'front') { var q = B.at(56, 120); S('ellipse', { cx: q[0] + 22, cy: q[1], rx: 30, ry: 40, fill: GRN, opacity: .35 }, gg); S('circle', { cx: q[0] - 4, cy: q[1] - 34, r: 12, fill: GRN }, gg); lbl(gg, q[0] - 4, q[1] - 29, '5', '#fff', 'middle', 12.5); }
      else { var c = B.at(s[1][0][0], s[1][0][1]); S('circle', { cx: c[0], cy: c[1], r: 15, fill: s[2], opacity: .35 }, gg); S('circle', { cx: c[0] + 40, cy: c[1], r: 12, fill: s[2] }, gg); H.path(gg, 'M' + (c[0] + 14) + ',' + c[1] + ' L' + (c[0] + 28) + ',' + c[1], { stroke: s[2], sw: 1.6 }); lbl(gg, c[0] + 40, c[1] + 4.5, s[0], '#fff', 'middle', 12.5); }
      dots.push(gg);
    });
    panel(506, 48, 434, 484, '对照表', MUT);
    var rows = [
      ['1', '双侧大脑皮质广泛损害', '去皮质综合征 / 植物状态', LES, '缺氧性脑病、脑炎、中毒、严重颅脑外伤'],
      ['2', '脑干上部和丘脑网状激活系统', '无动性缄默症', ORG, '大脑半球及其传出通路无病变'],
      ['3', '中脑或上位脑桥', '去大脑强直', PUR, '角弓反张、四肢伸直，瞳孔常散大固定'],
      ['4', '脑桥基底部（双侧）', '闭锁综合征', BLUE, '意识清醒，只能瞬目和眼球垂直运动'],
      ['5', '双侧额叶', '意志缺失', GRN, '清醒、能动但不愿动，严重淡漠']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 82 + i * 88;
      card(gg, 520, y, 406, 80);
      S('circle', { cx: 542, cy: y + 24, r: 12, fill: r[3] }, gg); lbl(gg, 542, y + 28.5, r[0], '#fff', 'middle', 12.5);
      lbl(gg, 562, y + 29, r[2], r[3], 'start', 15);
      lbl(gg, 534, y + 52, '病灶：' + r[1], INK, 'start', 12.5);
      lbl(gg, 534, y + 71, r[4], MUT, 'start', 11.5, 600);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(dots, t, 200, 700); seqIn(els, t, 300, 700); };
  }

  /* ---------- 去皮质 vs 无动性缄默 ---------- */
  function person(g, x, y, kind) {
    var f = S('g', null, g), lim = '#c9b6a6';
    S('path', { d: 'M' + (x - 150) + ',' + (y + 34) + ' L' + (x + 150) + ',' + (y + 34), stroke: 'var(--line)', 'stroke-width': 10, 'stroke-linecap': 'round' }, f);
    S('circle', { cx: x - 112, cy: y, r: 19, fill: SKIN, stroke: SKIN2 }, f);
    S('circle', { cx: x - 106, cy: y - 4, r: 3, fill: '#fff', stroke: '#333' }, f); S('circle', { cx: x - 105, cy: y - 4, r: 1.5, fill: '#222' }, f);
    S('path', { d: 'M' + (x - 92) + ',' + (y + 4) + ' L' + (x + 40) + ',' + (y + 10), stroke: lim, 'stroke-width': 18, 'stroke-linecap': 'round' }, f);
    if (kind === 'dec') {
      S('path', { d: 'M' + (x - 70) + ',' + (y + 2) + ' L' + (x - 40) + ',' + (y - 30) + ' L' + (x - 62) + ',' + (y - 48), fill: 'none', stroke: lim, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
      S('path', { d: 'M' + (x - 62) + ',' + (y - 48) + ' l-8,6', stroke: lim, 'stroke-width': 6, 'stroke-linecap': 'round' }, f);
      S('path', { d: 'M' + (x + 36) + ',' + (y + 8) + ' L' + (x + 140) + ',' + (y + 8) + ' l10,10', fill: 'none', stroke: lim, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
    } else {
      S('path', { d: 'M' + (x - 70) + ',' + (y + 6) + ' C' + (x - 50) + ',' + (y + 26) + ' ' + (x - 20) + ',' + (y + 28) + ' ' + x + ',' + (y + 26), fill: 'none', stroke: lim, 'stroke-width': 8, 'stroke-linecap': 'round' }, f);
      S('path', { d: 'M' + (x + 36) + ',' + (y + 10) + ' C' + (x + 70) + ',' + (y + 24) + ' ' + (x + 110) + ',' + (y + 22) + ' ' + (x + 140) + ',' + (y + 26), fill: 'none', stroke: lim, 'stroke-width': 9, 'stroke-linecap': 'round' }, f);
    }
    return f;
  }
  function rAkm() {
    var g = L.root;
    title('去皮质综合征与无动性缄默症：都“貌似清醒”（教材 p61）');
    var cols = [['去皮质综合征', LES, 'dec', '双侧大脑皮质广泛损害，皮质下功能保存'], ['无动性缄默症', ORG, 'akm', '脑干上部和丘脑的网状激活系统损伤，大脑半球及其传出通路无病变']];
    var els = [], men = [];
    cols.forEach(function (c, i) {
      var gg = G(g), x = 20 + i * 466;
      S('rect', { x: x, y: 48, width: 454, height: 250, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 16, 76, c[0], c[1], 'start', 16);
      blk(gg, x + 16, 100, '病变：' + c[3], 12.5, 420, MUT, 600);
      S('rect', { x: x + 60, y: 232, width: 334, height: 12, rx: 5, fill: 'var(--pan2)', stroke: 'var(--line)' }, gg); S('rect', { x: x + 84, y: 223, width: 50, height: 9, rx: 4, fill: 'var(--pan)', stroke: MUT }, gg);
      var ly = window.Walker.lying(gg, x + 236, 232, .72, { nose: 1 }), eye = ly.man.head.querySelectorAll('circle')[1], shut = S('path', { d: 'M5,-1 L13,-1', class: 'eyec', opacity: 0 }, ly.man.head), ball = i ? S('circle', { r: 9, fill: ORG }, gg) : null, gaze = i ? S('path', { fill: 'none', stroke: ORG, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, gg) : null, note = lbl(gg, x + 16, 126, '', c[1], 'start', 13);
      lbl(gg, x + 424, 148, '肌张力', MUT, 'middle', 12); S('rect', { x: x + 416, y: 156, width: 16, height: 66, rx: 8, fill: 'var(--pan2)', stroke: 'var(--line)' }, gg); S('rect', { x: x + 416, y: i ? 208 : 160, width: 16, height: i ? 14 : 62, rx: 7, fill: c[1] }, gg); lbl(gg, x + 424, 242, i ? '低' : '高', c[1], 'middle', 13);
      men.push({ ly: ly, eye: eye, shut: shut, ball: ball, gaze: gaze, note: note, x: x });
      lbl(gg, x + 227, 274, i ? '四肢肌张力减低，无锥体束征' : '上肢屈曲内收、下肢伸直：去皮质强直', c[1], 'middle', 13);
      els.push(gg);
    });
    var tb = G(g);
    S('rect', { x: 20, y: 310, width: 920, height: 222, rx: 12, class: 'pc' }, tb);
    var rows = [['相同点', '能无意识地睁眼闭眼，有睡眠觉醒周期；对外界刺激无反应；二便失禁', '同左'], ['肌张力与锥体束征', '四肢肌张力增高，双侧锥体束征阳性', '肌张力减低，无锥体束征'], ['其他', '对光、角膜、咀嚼、吞咽反射存在，可有吸吮、强握等原始反射', '能注视周围的人和物，不能活动或言语，强烈刺激也不能改变意识状态'], ['常见病因', '缺氧性脑病、脑炎、中毒、严重颅脑外伤', '脑干上部、丘脑病变']];
    lbl(tb, 220, 336, '去皮质综合征', LES, 'start', 13.5); lbl(tb, 600, 336, '无动性缄默症', ORG, 'start', 13.5);
    rows.forEach(function (r, i) { var y = 348 + i * 44; S('rect', { x: 32, y: y, width: 896, height: 40, rx: 7, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, tb); lbl(tb, 44, y + 25, r[0], MUT, 'start', 12.5); blk(tb, 220, y + 18, r[1], 12.5, 360); blk(tb, 600, y + 18, r[2], 12.5, 320); });
    els.push(tb);
    seq.tick = function (t) {
      seqIn(els, t, 100, 800); var u = t % 8000, open = u % 4000 < 2700, st = .5 + .5 * Math.sin(t / 900), L0 = { h: 0, k: 0, a: 34 }, L1 = { h: 0, k: 2, a: 34 };
      men[0].ly.pose({ lean: 0, head: -4, F: L0, B: L1, aF: { s: 30 + 3 * st, e: 122 + 4 * st }, aB: { s: 40 + 3 * st, e: 116 + 4 * st } });
      men[1].ly.pose({ lean: 0, head: 0, F: { h: 0, k: 5, a: 12 }, B: { h: -1, k: 7, a: 16 }, aF: { s: -5, e: 6 }, aB: { s: -8, e: 6 } });
      men[0].eye.setAttribute('opacity', open ? 1 : 0); men[0].shut.setAttribute('opacity', open ? 0 : 1); men[0].note.textContent = open ? '睁着眼，但叫他没反应' : '闭眼：仍有睡眠觉醒周期';
      var bx = men[1].x + 130 + 74 * Math.sin(t / 900), h = men[1].ly.at('head'); men[1].ball.setAttribute('cx', bx.toFixed(1)); men[1].ball.setAttribute('cy', 146); men[1].gaze.setAttribute('d', 'M' + (h[0] - 2).toFixed(1) + ',' + (h[1] - 14).toFixed(1) + ' L' + bx.toFixed(1) + ',157'); men[1].eye.setAttribute('cx', 11); men[1].eye.setAttribute('cy', (-1 + 3.5 * Math.sin(t / 900)).toFixed(1)); men[1].note.textContent = '眼睛能跟着看，人不动不说';
    };
  }

  /* ---------- 植物状态 ---------- */
  function rVs() {
    var g = L.root;
    title('植物状态：大脑半球严重受损，脑干功能相对保留（教材 p61–62）');
    panel(20, 48, 450, 484, '能做什么，不能做什么', MUT);
    var can = G(g), cant = G(g);
    lbl(can, 40, 102, '保留（脑干功能）', OK, 'start', 14);
    bul(can, 40, 128, ['睡眠觉醒周期', '自发或反射性睁眼，偶可视物追踪', '吸吮、咀嚼、吞咽等原始反射', '可有无意义哭笑', '心肺功能完整'], 13, 400, 4);
    lbl(cant, 40, 312, '丧失（大脑半球功能）', LES, 'start', 14);
    bul(cant, 40, 338, ['对自身和外界的认知功能', '呼之不应，不能与外界交流', '大小便失禁'], 13, 400, 4);
    var ex = G(g);
    blk(ex, 40, 452, '和脑死亡不同：植物状态的脑干功能保留，能自主呼吸', 13, 410, ORG, 700);
    panel(486, 48, 454, 484, '三个名称', MUT);
    var c1 = G(g);
    card(c1, 500, 82, 426, 98);
    lbl(c1, 514, 106, '无反应觉醒综合征（UWS）', PUR, 'start', 14);
    blk(c1, 514, 132, '有睡眠觉醒周期、完整的心肺功能和对刺激的原始反应', 12.5, 400);
    var c2 = G(g);
    card(c2, 500, 190, 426, 98);
    lbl(c2, 514, 214, '微意识状态（MCS）', BLUE, 'start', 14);
    blk(c2, 514, 240, '可有不持续的眼动追踪、视觉平滑追踪，或完成简单的指令动作', 12.5, 400);
    var c3 = G(g);
    card(c3, 500, 298, 426, 222, { stroke: LES });
    lbl(c3, 514, 322, '持续性植物状态（PVS）', LES, 'start', 14);
    var tx = 530, tw = 370;
    H.path(c3, 'M' + tx + ',420 L' + (tx + tw) + ',420', { stroke: MUT, sw: 1.4, arrow: true });
    [[0, '损伤'], [3, '3 个月'], [12, '12 个月']].forEach(function (m) { var x = tx + m[0] / 14 * tw; S('path', { d: 'M' + x + ',414 l0,12', stroke: MUT }, c3); lbl(c3, x, 442, m[1], MUT, 'middle', 12, 600); });
    S('rect', { x: tx + 3 / 14 * tw, y: 352, width: (11 / 14) * tw, height: 14, rx: 7, fill: BLUE, opacity: .7 }, c3); lbl(c3, tx + 3 / 14 * tw + 6, 344, '非创伤性脑损伤：>3 个月', BLUE, 'start', 12);
    S('rect', { x: tx + 12 / 14 * tw, y: 384, width: (2 / 14) * tw, height: 14, rx: 7, fill: LES, opacity: .8 }, c3); lbl(c3, tx + 12 / 14 * tw - 8, 396, '颅脑创伤：>12 个月', LES, 'end', 12);
    blk(c3, 514, 476, '植物状态持续超过上述时间，称持续性植物状态', 12.5, 400, MUT, 600);
    seq.tick = function (t) { seqIn([can, cant, ex], t, 100, 800); seqIn([c1, c2, c3], t, 1600, 700); };
  }

  /* ---------- 闭锁、意志缺失、木僵 ---------- */
  function rLis() {
    var g = L.root;
    title('容易被误当成昏迷的三种情况（教材 p62）');
    panel(20, 48, 450, 484, '闭锁综合征（去传出状态）', BLUE);
    var B = sag(S('g', null, g), 50, 86, .86);
    var pons = S('ellipse', { cx: B.at(176, 252)[0], cy: B.at(176, 252)[1], rx: 16, ry: 22, fill: BLUE, opacity: .6 }, g);
    var eye = S('g', null, g), ex = 380, ey = 140;
    S('ellipse', { cx: ex, cy: ey, rx: 40, ry: 24, fill: '#fff', stroke: '#8a98aa', 'stroke-width': 1.5 }, eye);
    var iris = S('circle', { cx: ex, cy: ey, r: 12, fill: 'var(--stt)' }, eye), pup = S('circle', { cx: ex, cy: ey, r: 5, fill: '#111' }, eye);
    var lid = S('rect', { x: ex - 42, y: ey - 26, width: 84, height: 0, fill: SKIN }, eye);
    lbl(g, ex, ey + 46, '只能瞬目、眼球上下动', BLUE, 'middle', 12.5);
    var tx = G(g);
    bul(tx, 36, 382, ['意识清醒；双侧皮质脊髓束和皮质脑干束受损', '四肢瘫，不能张口、不能言语，眼球不能向两侧转动', '靠瞬目和眼球垂直运动与人交流', '病因：脑血管病（基底动脉脑桥支闭塞）、感染、肿瘤、脱髓鞘'], 12.5, 420, 4);
    panel(486, 48, 454, 228, '意志缺失', GRN);
    var a1 = G(g);
    bul(a1, 502, 100, ['清醒，运动、感觉、记忆尚好', '缺乏始动性：不语少动，对刺激无反应、无欲望，严重淡漠', '可有掌颏反射、吸吮反射等额叶释放反射', '多由双侧额叶病变所致'], 12.5, 420, 5);
    panel(486, 288, 454, 244, '木僵', ORG);
    var a2 = G(g);
    bul(a2, 502, 340, ['不语不动、不吃不喝，可有大小便潴留', '多伴蜡样屈曲、违拗症', '刺激触及痛处时可流泪、心率加快', '缓解后多能清楚回忆发病过程', '见于精神分裂症紧张性木僵、严重抑郁、反应性精神障碍'], 12.5, 420, 5);
    seq.tick = function (t) {
      var ph = t % 3200, dy = ph < 1200 ? -10 * Math.sin(ph / 1200 * Math.PI) : ph < 2400 ? 10 * Math.sin((ph - 1200) / 1200 * Math.PI) : 0;
      iris.setAttribute('cy', (ey + dy).toFixed(1)); pup.setAttribute('cy', (ey + dy).toFixed(1));
      var bl = ph > 2600 && ph < 3000 ? Math.sin((ph - 2600) / 400 * Math.PI) : 0; lid.setAttribute('height', (52 * bl).toFixed(1));
      pons.setAttribute('opacity', (.45 + .2 * Math.sin(t / 300)).toFixed(2));
      seqIn([tx, a1, a2], t, 600, 800);
    };
  }

  /* ---------- 脑死亡 ---------- */
  function rBd() {
    var g = L.root;
    title('脑死亡：大脑和脑干功能全部丧失（教材 p60–61）');
    panel(20, 48, 450, 484, '临床判定', LES);
    var items = [
      ['对外界任何刺激均无反应，无任何自主运动', '脊髓反射可以存在'],
      ['脑干反射完全消失，瞳孔散大固定', '对光、角膜、头眼、前庭眼动、咳嗽反射'],
      ['自主呼吸停止', '需要呼吸机维持呼吸']
    ];
    var els = [];
    items.forEach(function (it, i) {
      var gg = G(g), y = 84 + i * 104;
      card(gg, 34, y, 422, 94, { stroke: LES });
      S('circle', { cx: 60, cy: y + 30, r: 13, fill: 'none', stroke: LES, 'stroke-width': 2 }, gg);
      var ck = S('path', { d: 'M53,' + (y + 30) + ' l5,6 l10,-12', fill: 'none', stroke: LES, 'stroke-width': 2.6 }, gg);
      blk(gg, 84, y + 34, it[0], 14, 360, INK, 700);
      blk(gg, 84, y + 70, it[1], 12.5, 360, MUT, 600);
      els.push(gg);
    });
    var nb = G(g);
    blk(nb, 36, 420, '前提：除外急性药物中毒、低温和内分泌代谢疾病', 13.5, 420, ORG, 700);
    blk(nb, 36, 466, '上述情况持续至少 12 小时，经各种抢救无效', 13.5, 420, LES, 700);
    els.push(nb);
    panel(486, 48, 454, 484, '确认试验', MUT);
    var e1 = G(g);
    lbl(e1, 502, 100, '脑电图：电活动消失，一条直线', INK, 'start', 13.5);
    H.path(e1, 'M502,126 L920,126', { stroke: LES, sw: 2.4 });
    var e2 = G(g);
    lbl(e2, 502, 172, '经颅多普勒超声：无脑血流灌注', INK, 'start', 13.5);
    S('path', { d: 'M502,224 L540,224 L548,210 L556,238 L564,224 L920,224', fill: 'none', stroke: MUT, 'stroke-width': 2 }, e2);
    
    var e3 = G(g);
    lbl(e3, 502, 292, '体感诱发电位：提示脑干功能丧失', INK, 'start', 13.5);
    S('path', { d: 'M502,330 C540,330 560,318 580,330 C600,342 620,330 640,330 L920,330', fill: 'none', stroke: MUT, 'stroke-width': 2 }, e3);
    
    var e4 = G(g);
    card(e4, 500, 386, 426, 132, { stroke: ORG });
    lbl(e4, 514, 410, '和植物状态比', ORG, 'start', 14);
    blk(e4, 514, 436, '植物状态：脑干功能保留，能自主呼吸，有睡眠觉醒周期。脑死亡：大脑和脑干全部丧失，自主呼吸停止。', 12.5, 400);
    seq.tick = function (t) { seqIn(els, t, 100, 600); seqIn([e1, e2, e3, e4], t, 2200, 600); };
  }

  /* ---------- 谵妄 ---------- */
  function rDel() {
    var g = L.root;
    title('意识模糊与谵妄：意识内容改变为主（教材 p61）');
    panel(20, 48, 450, 484, '谵妄的特点', PUR);
    var ch = G(g, 1);
    var x0 = 50, y0 = 260, w = 390, h = 140;
    H.path(ch, 'M' + x0 + ',' + y0 + ' L' + (x0 + w) + ',' + y0, { stroke: MUT, sw: 1.2 });
    [['白天', 0], ['夜间', 1], ['白天', 2], ['夜间', 3]].forEach(function (d, i) { S('rect', { x: x0 + i * w / 4, y: y0 - h, width: w / 4, height: h, fill: i % 2 ? '#0d0f14' : 'transparent', opacity: .6 }, ch); lbl(ch, x0 + (i + .5) * w / 4, y0 + 18, d[0], MUT, 'middle', 11.5, 600); });
    lbl(ch, x0, y0 - h - 8, '症状严重度', MUT, 'start', 11.5, 600);
    var cv = S('path', { d: '', fill: 'none', stroke: PUR, 'stroke-width': 3, 'stroke-linecap': 'round' }, ch);
    lbl(ch, x0 + w / 2, y0 + 44, '常持续数小时或数天，夜间加重、白天减轻，呈波动性', PUR, 'middle', 12.5);
    var fx = G(g);
    bul(fx, 36, 340, ['急性的脑高级功能障碍：注意力、定向力、记忆力受损，思维推理迟钝，语言障碍', '错觉、幻觉，睡眠觉醒周期紊乱', '紧张、恐惧、兴奋不安，甚至冲动和攻击行为'], 12.5, 420, 5);
    panel(486, 48, 454, 484, '常见病因（表 3-1）', MUT);
    var rows = [['颅内病变', '脑炎、脑外伤、蛛网膜下腔出血、癫痫等'], ['药物过量或戒断', '抗高血压药、西咪替丁、胰岛素、抗胆碱能药、抗癫痫药、抗帕金森病药、阿片类、水杨酸类、类固醇等'], ['化学品中毒', '一氧化碳、重金属及其他工业毒物'], ['其他', '肝性脑病、肺性脑病、低氧血症、尿毒症脑病、心衰、心律不齐、高血压脑病、伴发热的系统性感染等']];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 82 + i * 104; card(gg, 500, y, 426, 94); lbl(gg, 514, y + 24, r[0], ORG, 'start', 14); blk(gg, 514, y + 50, r[1], 12.5, 400); els.push(gg); });
    var nt = G(g);
    blk(nt, 502, 512, '意识模糊：注意力减退、定向障碍、淡漠，对刺激反应低于正常', 12, 420, MUT, 600);
    els.push(nt);
    seq.tick = function (t) {
      var u = Math.min(1, t / 2600), pts = [];
      for (var i = 0; i <= 120; i++) { var v = i / 120; if (v > u) break; var x = x0 + v * w, ph = v * 4, night = (Math.floor(ph) % 2) === 1; var y = y0 - (night ? 90 : 30) - 14 * Math.sin(v * 40) - (night ? 10 * Math.sin((ph % 1) * Math.PI) : 0); pts.push(x.toFixed(1) + ',' + y.toFixed(1)); }
      if (pts.length > 1) cv.setAttribute('d', 'M' + pts.join(' L'));
      seqIn([fx], t, 2400, 0); seqIn(els, t, 600, 600);
    };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    ras: '<h2>意识的结构基础</h2><p class="en">第三章第一节 意识障碍</p>' + ul(['意识：个体对周围环境及自身状态的感知能力', '意识障碍分两方面：<b>觉醒度下降</b>（嗜睡、昏睡、昏迷）和<b>意识内容变化</b>（意识模糊、谵妄）', '意识的维持依赖大脑皮质的兴奋：脑干<b>上行网状激活系统</b>接受各种感觉的侧支传入 → 丘脑非特异性核团 → 弥散投射至大脑皮质，维持觉醒', '因此<b>上行网状激活系统或双侧大脑皮质</b>损害均可导致意识障碍']) + ref('第三章第一节 意识障碍', 60),
    map: '<h2>病灶与特殊意识状态</h2><p class="en">第三章第一节</p><div class="tw"><table><tr><th>病灶</th><th>状态</th><th>要点</th></tr><tr><td>双侧大脑皮质广泛损害</td><td>去皮质综合征</td><td>意识丧失但睡眠觉醒周期存在；上肢屈曲、下肢伸直（去皮质强直）</td></tr><tr><td>大脑半球严重受损，脑干相对保留</td><td>植物状态</td><td>对自身和外界的认知丧失，有睡眠觉醒周期，原始反射存在</td></tr><tr><td>脑干上部和丘脑网状激活系统</td><td>无动性缄默症</td><td>能注视，不能活动或言语，肌张力低，无锥体束征</td></tr><tr><td>中脑或上位脑桥</td><td>去大脑强直</td><td>角弓反张、牙关紧闭、四肢伸直，瞳孔多散大固定</td></tr><tr><td>脑桥基底部（双侧皮质脊髓束、皮质脑干束）</td><td>闭锁综合征</td><td>意识清醒，仅能瞬目和眼球垂直运动</td></tr><tr><td>双侧额叶</td><td>意志缺失</td><td>清醒，缺乏始动性，严重淡漠</td></tr></table></div>' + ref('第三章第一节 意识障碍', 61),
    akm: '<h2>去皮质综合征与无动性缄默症</h2><p class="en">第三章第一节 · 特殊类型的意识障碍</p><h3>去皮质综合征</h3>' + ul(['双侧大脑皮质广泛损害，皮质功能减退或丧失，皮质下功能仍保存', '意识丧失，但<b>睡眠和觉醒周期存在</b>；能无意识地睁眼、闭眼或转动眼球，但眼球不能随光线或物体转动，貌似清醒但对外界刺激无反应', '对光反射、角膜反射甚至咀嚼、吞咽、防御反射均存在，可有吸吮、强握等原始反射，无自发动作；大小便失禁', '<b>四肢肌张力增高，双侧锥体束征阳性</b>；上肢屈曲内收、腕及手指屈曲，双下肢伸直、足屈曲（去皮质强直）', '常见于缺氧性脑病、脑炎、中毒和严重颅脑外伤']) + '<h3>无动性缄默症</h3>' + ul(['由<b>脑干上部和丘脑的网状激活系统</b>损伤引起，大脑半球及其传出通路无病变', '能注视周围环境及人物，貌似清醒，但不能活动或言语，二便失禁', '<b>肌张力减低，无锥体束征</b>；强烈刺激不能改变其意识状态；存在睡眠觉醒周期']) + '<h3>去大脑强直</h3>' + ul(['病灶位于中脑水平或上位脑桥', '角弓反张、牙关紧闭、双上肢伸直旋内、双下肢伸直跖屈，病理征阳性，多有双侧瞳孔散大固定']) + ref('第三章第一节 意识障碍', 61),
    vs: '<h2>植物状态</h2><p class="en">vegetative state, VS</p>' + ul(['大脑半球严重受损而脑干功能相对保留', '对自身和外界的认知功能丧失，呼之不应，不能与外界交流；有自发或反射性睁眼，偶可视物追踪；可有无意义哭笑；吸吮、咀嚼、吞咽等原始反射存在；有睡眠觉醒周期；大小便失禁', '<b>无反应觉醒综合征（UWS）</b>：有睡眠觉醒周期、完整的心肺功能和对刺激的原始反应', '<b>微意识状态（MCS）</b>：可有不持续的眼动追踪、视觉平滑追踪或完成简单的指令动作', '<b>持续性植物状态（PVS）</b>：颅脑创伤后植物状态持续 <b>12 个月</b>，或其他非创伤性脑损伤后持续 <b>3 个月</b>以上']) + ref('第三章第一节 意识障碍', 61),
    lis: '<h2>易误诊为意识障碍的情况</h2><p class="en">第三章第一节 · 四、意识障碍的鉴别诊断</p><h3>闭锁综合征</h3>' + ul(['又称去传出状态；病变位于<b>脑桥基底部</b>，双侧皮质脊髓束和皮质脑干束均受累', '<b>意识清醒</b>，因运动传出通路几乎完全受损而呈失运动状态：眼球不能向两侧转动，不能张口，四肢瘫痪，不能言语', '仅能以<b>瞬目和眼球垂直运动</b>示意，与周围建立联系', '可由脑血管病（基底动脉脑桥支闭塞）、感染、肿瘤、脱髓鞘病等引起']) + '<h3>意志缺失</h3>' + ul(['清醒，运动感觉功能存在，记忆功能尚好', '缺乏始动性而不语少动，对刺激无反应、无欲望，严重淡漠', '可有额叶释放反射（掌颏反射、吸吮反射）；多由<b>双侧额叶</b>病变所致']) + '<h3>木僵</h3>' + ul(['不语不动、不吃不喝，对外界刺激缺乏反应，甚至大小便潴留', '多伴蜡样屈曲、违拗症；言语刺激触及痛处时可有流泪、心率增快等情感反应', '<b>缓解后多能清楚回忆发病过程</b>', '见于精神分裂症紧张性木僵、严重抑郁症的抑郁性木僵、反应性木僵等']) + ref('第三章第一节 意识障碍', 62),
    bd: '<h2>脑死亡</h2><p class="en">大脑和脑干功能全部丧失</p>' + ul(['对外界任何刺激均无反应，无任何自主运动，但<b>脊髓反射可以存在</b>', '<b>脑干反射完全消失</b>（对光反射、角膜反射、头眼反射、前庭眼动反射、咳嗽反射），瞳孔散大固定', '<b>自主呼吸停止</b>，需要呼吸机维持', '脑电图：脑电活动消失，呈一条直线', '经颅多普勒超声：无脑血流灌注', '体感诱发电位：提示脑干功能丧失', '上述情况<b>持续至少 12 小时</b>，经各种抢救无效', '须除外急性药物中毒、低温和内分泌代谢疾病']) + ref('第三章第一节 意识障碍', 60),
    delir: '<h2>意识模糊与谵妄</h2><p class="en">以意识内容改变为主的意识障碍</p>' + ul(['<b>意识模糊</b>：注意力减退，情感反应淡漠，定向力障碍，活动减少，语言缺乏连贯性；对外界刺激可有反应，但低于正常水平', '<b>谵妄</b>：急性的脑高级功能障碍；注意力、定向力、记忆力等认知功能受损，思维推理迟钝，语言功能障碍，错觉、幻觉，睡眠觉醒周期紊乱；可紧张、恐惧、兴奋不安，甚至冲动和攻击行为', '病情常呈波动性，<b>夜间加重、白天减轻</b>，常持续数小时或数天', '常见神经系统病因：脑炎、脑血管病、脑外伤、代谢性脑病；全身原因：酸碱失衡和水电解质紊乱、营养缺乏、高热、中毒等（表 3-1）']) + ref('第三章第一节 意识障碍', 61)
  };
  var TABLE = '<h2>特殊意识状态对照</h2><div class="tw"><table><tr><th></th><th>意识</th><th>睡眠觉醒周期</th><th>运动与肌张力</th><th>病灶</th></tr>' +
    '<tr><td>去皮质综合征</td><td>丧失，貌似清醒</td><td>存在</td><td>肌张力高，锥体束征阳性，上肢屈曲下肢伸直</td><td>双侧大脑皮质</td></tr>' +
    '<tr><td>无动性缄默症</td><td>丧失，能注视</td><td>存在</td><td>不能活动或言语，肌张力低，无锥体束征</td><td>脑干上部、丘脑网状激活系统</td></tr>' +
    '<tr><td>植物状态</td><td>认知丧失</td><td>存在</td><td>原始反射存在，可有无意义哭笑</td><td>大脑半球严重受损，脑干相对保留</td></tr>' +
    '<tr><td>闭锁综合征</td><td><b>清醒</b></td><td>存在</td><td>四肢瘫，只能瞬目和眼球垂直运动</td><td>脑桥基底部</td></tr>' +
    '<tr><td>意志缺失</td><td>清醒</td><td>存在</td><td>缺乏始动性，不语少动</td><td>双侧额叶</td></tr>' +
    '<tr><td>脑死亡</td><td>丧失</td><td>—</td><td>无自主运动，脊髓反射可存在，脑干反射消失，无自主呼吸</td><td>大脑和脑干全部</td></tr></table></div>';
  var QUIZ = [
    { q: '维持觉醒依赖的结构是', o: ['小脑', '上行网状激活系统和大脑皮质', '基底节', '锥体束', '边缘系统'], a: 1, why: '上行网状激活系统或双侧大脑皮质损害均可导致意识障碍。', id: 'ras' },
    { q: '以意识内容改变为主的意识障碍是', o: ['嗜睡', '昏睡', '浅昏迷', '谵妄', '深昏迷'], a: 3, why: '意识模糊和谵妄以意识内容改变为主；嗜睡、昏睡、昏迷是觉醒度下降。', id: 'ras' },
    { q: '闭锁综合征的病变部位是', o: ['双侧大脑皮质', '丘脑', '中脑', '脑桥基底部', '延髓背外侧'], a: 3, why: '脑桥基底部双侧皮质脊髓束和皮质脑干束受累。', id: 'lis' },
    { q: '闭锁综合征患者', o: ['意识丧失', '意识清醒，能用瞬目和眼球垂直运动交流', '无睡眠觉醒周期', '肌张力低、无锥体束征', '强烈刺激不能改变意识状态'], a: 1, why: '闭锁综合征意识清醒，仅能以瞬目和眼球垂直运动与人交流。', id: 'lis' },
    { q: '无动性缄默症的病变部位是', o: ['双侧大脑皮质', '脑干上部和丘脑网状激活系统', '脑桥基底部', '双侧额叶', '小脑'], a: 1, why: '无动性缄默症由脑干上部和丘脑的网状激活系统损伤引起。', id: 'map' },
    { q: '去皮质综合征与无动性缄默症的区别是', o: ['有无睡眠觉醒周期', '能否睁眼', '肌张力与锥体束征', '是否二便失禁', '对刺激有无反应'], a: 2, why: '去皮质者肌张力增高、锥体束征阳性；无动性缄默肌张力减低、无锥体束征。', id: 'akm' },
    { q: '颅脑创伤后植物状态持续多久称为持续性植物状态', o: ['1 个月', '3 个月', '6 个月', '12 个月', '24 个月'], a: 3, why: '创伤性 12 个月，非创伤性 3 个月以上。', id: 'vs' },
    { q: '关于植物状态，错误的是', o: ['有睡眠觉醒周期', '可有自发睁眼', '吸吮、吞咽反射存在', '自主呼吸停止', '对自身和外界的认知丧失'], a: 3, why: '植物状态脑干功能相对保留，能自主呼吸；自主呼吸停止是脑死亡。', id: 'vs' },
    { q: '多由双侧额叶病变引起、清醒但缺乏始动性的是', o: ['木僵', '意志缺失', '闭锁综合征', '无动性缄默症', '谵妄'], a: 1, why: '意志缺失：清醒、缺乏始动性，可有额叶释放反射。', id: 'lis' },
    { q: '脑死亡判定中，可以存在的是', o: ['对光反射', '角膜反射', '脊髓反射', '自主呼吸', '咳嗽反射'], a: 2, why: '脑死亡：无自主运动，但脊髓反射可以存在；脑干反射全部消失。', id: 'bd' },
    { q: '脑死亡的上述表现至少应持续', o: ['1 小时', '6 小时', '12 小时', '48 小时', '7 天'], a: 2, why: '教材：上述情况持续时间至少 12 小时，经各种抢救无效。', id: 'bd' },
    { q: '关于谵妄，正确的是', o: ['属于觉醒度下降为主的意识障碍', '病情白天重、夜间轻', '常有错觉、幻觉，病情波动', '是慢性进行性认知障碍', '不会出现冲动行为'], a: 2, why: '谵妄是急性脑高级功能障碍，错觉幻觉，夜间加重、白天减轻，呈波动性。', id: 'delir' }
  ];

  Sh.mount({
    title: '特殊意识障碍与脑死亡图解',
    sub: '第三章：上行网状激活系统与意识；去皮质综合征、无动性缄默症、植物状态、闭锁综合征、意志缺失、木僵与谵妄；脑死亡判定',
    items: ITEMS, defaultId: 'ras', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '状态对照'
  });
})();
