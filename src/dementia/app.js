(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'onset', name: '定性诊断：看起病速度和病程', short: '起病与病程', group: '定性', cap: '数秒–数小时骤起 → 血管病；数天–数周 → 感染、免疫/脱髓鞘；数月–数年 → 变性、肿瘤、遗传代谢', tourMs: 12000 },
    { id: 'ad', name: '阿尔茨海默病：海马先萎缩', short: '阿尔茨海默病', group: '痴呆', cap: '近事记忆障碍最早；老年斑（Aβ）+ 神经元纤维缠结（tau）；轻中度胆碱酯酶抑制剂，中重度加美金刚', tourMs: 13000 },
    { id: 'compare', name: '四大痴呆鉴别', short: '四大痴呆', group: '痴呆', cap: 'AD 隐袭近记忆、海马萎；VaD 阶梯卒中史；DLB 波动视幻觉加帕金森、忌氟哌啶醇；FTLD 早期改性格', tourMs: 12000 },
    { id: 'nph', name: '可治性痴呆：正常压力脑积水等', short: '可治性痴呆', group: '痴呆', cap: '步态障碍 + 认知障碍 + 尿失禁（湿、摇、傻）；还要查甲功、维生素 B₁₂、梅毒、硬膜下血肿', tourMs: 11000 },
    { id: 'als', name: '肌萎缩侧索硬化（ALS）', short: 'ALS', group: '运动神经元病', cap: '上、下运动神经元同时受损；不累及感觉、括约肌、眼外肌；EMG 广泛神经源性损害；利鲁唑', tourMs: 13000 }
  ];
  var QUIZ = [
    { q: '数分钟内达高峰的偏瘫，定性首先考虑', o: ['肿瘤', '血管病', '变性病', '脱髓鞘', '遗传代谢病'], a: 1, why: '骤起 → 血管病、外伤、癫痫；亚急性 → 感染/免疫；慢性进展 → 变性/肿瘤。', id: 'onset' },
    { q: '阿尔茨海默病最早、最突出的症状是', o: ['人格改变', '近事记忆障碍', '视幻觉', '步态障碍', '尿失禁'], a: 1, why: '随后视空间、定向障碍，再到失语失用失认、精神行为症状。', id: 'ad' },
    { q: '阿尔茨海默病的特征性病理是', o: ['Lewy 小体', '老年斑和神经元纤维缠结', 'Pick 小体', '多发腔隙梗死', '海绵状变性'], a: 1, why: '老年斑：Aβ 沉积；缠结：过度磷酸化 tau。', id: 'ad' },
    { q: '阿尔茨海默病 MRI 最具特征的是', o: ['额叶刀片样萎缩', '海马及内侧颞叶萎缩', '多发白质高信号', '小脑萎缩', '尾状核萎缩'], a: 1, id: 'ad', why: '冠状位看海马。' },
    { q: '轻中度阿尔茨海默病首选', o: ['美金刚', '多奈哌齐', '氟哌啶醇', '左旋多巴', '利鲁唑'], a: 1, why: '胆碱酯酶抑制剂（多奈哌齐、卡巴拉汀、加兰他敏）；中重度加用美金刚（NMDA 受体拮抗剂）。', id: 'ad' },
    { q: '认知波动、反复生动视幻觉、帕金森综合征，应避免', o: ['卡巴拉汀', '多奈哌齐', '氟哌啶醇', '左旋多巴小剂量', '褪黑素'], a: 2, why: '路易体痴呆对经典抗精神病药极度敏感，可致严重锥体外系反应甚至死亡。', id: 'compare' },
    { q: '阶梯式进展的痴呆，伴多次卒中史，最可能是', o: ['AD', '血管性痴呆', 'DLB', 'FTLD', 'CJD'], a: 1, why: 'Hachinski 缺血量表 ≥7 分支持 VaD。', id: 'compare' },
    { q: '50 多岁起病，早期突出人格改变、脱抑制，记忆相对保留，最可能是', o: ['AD', 'VaD', 'DLB', '额颞叶变性', 'NPH'], a: 3, why: '额叶和/或前颞叶局限性萎缩（刀片样）。', id: 'compare' },
    { q: '正常压力脑积水的三联征是', o: ['头痛、呕吐、视乳头水肿', '步态障碍、痴呆、尿失禁', '震颤、强直、运动迟缓', '眼震、共济失调、意向性震颤', '发热、头痛、颈强直'], a: 1, why: '腰穿压力正常；放液试验后步态改善支持分流术。', id: 'nph' },
    { q: 'ALS 通常不累及', o: ['舌肌', '手部小肌肉', '感觉、括约肌和眼外肌', '呼吸肌', '皮质脊髓束'], a: 2, why: '“三不累及”；出现感觉平面或尿潴留要先排除脊髓压迫。', id: 'als' },
    { q: '肌萎缩 + 肌束颤动 + 腱反射亢进 + 病理征阳性，最可能是', o: ['GBS', 'ALS', '脊髓空洞症', '重症肌无力', '多发性肌炎'], a: 1, why: '上下运动神经元损害并存。', id: 'als' },
    { q: '目前证实可延长 ALS 生存期的药物是', o: ['左旋多巴', '利鲁唑', '溴吡斯的明', '卡马西平', '多奈哌齐'], a: 1, why: '利鲁唑（抑制谷氨酸释放）；依达拉奉也用于 ALS。', id: 'als' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ onset: rOnset, ad: rAd, compare: rCmp, nph: rNph, als: rAls })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function drawOn(path) { var len = path.getTotalLength(); path.setAttribute('stroke-dasharray', len); path.setAttribute('stroke-dashoffset', len); return len; }
  /* ---------- 起病与病程 ---------- */
  function rOnset() {
    var g = L.root, X0 = 80, Y0 = 300, W = 520, H = 220;
    T(g, 24, 36, '症状严重程度随时间：起病快慢决定“定性”', { 'font-size': 18, class: 't-b' });
    S('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, stroke: 'var(--mut)' }, g); S('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, stroke: 'var(--mut)' }, g);
    var ticks = ['秒', '分', '时', '天', '周', '月', '年'];
    ticks.forEach(function (s, i) { var x = X0 + i * W / 6; S('line', { x1: x, y1: Y0, x2: x, y2: Y0 + 5, stroke: 'var(--mut)' }, g); T(g, x, Y0 + 22, s, { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); });
    T(g, X0 - 10, Y0 - H - 8, '严重程度', { 'font-size': 12, class: 't-mut' });
    var C = [['血管病（梗死、出血、SAH）、外伤、癫痫', 'var(--lesion)', [[0, 0], [.4, .3], [.9, .92], [1.2, 1], [6, 1]]], ['感染、免疫/脱髓鞘（GBS、脊髓炎、MS）', '#ef8f2f', [[0, 0], [2.6, 0], [3.2, .3], [3.8, .75], [4.3, .9], [6, .9]]], ['变性、肿瘤、遗传代谢（PD、AD、ALS）', '#8e63d6', [[0, 0], [4.4, 0], [5, .15], [5.6, .5], [6, .75]]]];
    seq.c = C.map(function (c, i) {
      var p = S('path', { d: Sh.smooth(c[2].map(function (q) { return [X0 + q[0] * W / 6, Y0 - q[1] * H]; }), false), fill: 'none', stroke: c[1], 'stroke-width': 3.4 }, g);
      var len = drawOn(p), lab = S('g', { opacity: 0 }, g);
      S('rect', { x: 640, y: 90 + i * 64, width: 16, height: 16, rx: 4, fill: c[1] }, lab);
      Sh.block(lab, 664, 103 + i * 64, c[0], { size: 14.5, width: 280 });
      return { p: p, len: len, lab: lab };
    });
    var M = [['发作性', '癫痫、TIA、偏头痛、周期性瘫痪', [[0, 0], [1, 0], [1.2, .9], [1.6, 0], [3.4, 0], [3.6, .9], [4, 0], [6, 0]], 'var(--acc)'], ['复发-缓解', '多发性硬化', [[0, 0], [1, .5], [1.8, .1], [3, .1], [3.6, .7], [4.4, .25], [6, .25]], '#ef8f2f'], ['阶梯式', '血管性痴呆（多次梗死）', [[0, 0], [1, 0], [1.2, .3], [2.6, .3], [2.8, .6], [4.4, .6], [4.6, .9], [6, .9]], 'var(--lesion)']];
    seq.m = M.map(function (m, i) {
      var x0 = 40 + i * 300, y0 = 420, G = S('g', { opacity: 0 }, g);
      S('rect', { x: x0 - 16, y: 352, width: 284, height: 170, rx: 12, class: 'pc' }, G);
      T(G, x0, 380, m[0], { 'font-size': 15, class: 't-b', fill: m[3] });
      T(G, x0, 402, m[1], { 'font-size': 12.5, class: 't-mut' });
      S('line', { x1: x0, y1: y0 + 80, x2: x0 + 250, y2: y0 + 80, stroke: 'var(--mut)' }, G);
      S('path', { d: m[2].map(function (q, k) { return (k ? 'L' : 'M') + (x0 + q[0] * 250 / 6) + ',' + (y0 + 80 - q[1] * 70); }).join(' '), fill: 'none', stroke: m[3], 'stroke-width': 2.6 }, G);
      return G;
    });
    seq.tick = function (t) {
      seq.c.forEach(function (c, i) { var f = Math.max(0, Math.min(1, (t - 300 - i * 1800) / 1600)); c.p.setAttribute('stroke-dashoffset', (c.len * (1 - f)).toFixed(1)); if (f > .3 && !c.lab.__on) { c.lab.__on = 1; Sh.fade(c.lab, 1, 300); } });
      fadeIn(seq.m, t, 6000, 900);
    };
  }
  /* ---------- AD ---------- */
  function rAd() {
    var g = L.root;
    T(g, 24, 36, '冠状位：海马、内侧颞叶萎缩', { 'font-size': 18, class: 't-b' });
    S('ellipse', { cx: 210, cy: 250, rx: 180, ry: 160, fill: '#111' }, g);
    seq.brainG = S('path', { d: 'M40,240 C40,130 120,96 205,96 C210,96 215,96 215,100 L215,96 C300,96 380,130 380,240 C380,320 350,360 300,380 C270,390 240,380 230,350 L190,350 C180,380 150,390 120,380 C70,360 40,320 40,240 Z', fill: '#8a8a8a' }, g);
    S('line', { x1: 210, y1: 96, x2: 210, y2: 230, stroke: '#111', 'stroke-width': 3 }, g);
    seq.vL = S('path', { d: 'M168,196 C150,196 140,214 150,230 C164,240 190,236 200,222 Z', fill: '#121212' }, g);
    seq.vR = S('path', { d: 'M252,196 C270,196 280,214 270,230 C256,240 230,236 220,222 Z', fill: '#121212' }, g);
    seq.hL = S('ellipse', { cx: 150, cy: 318, rx: 24, ry: 14, fill: '#c9c9c9' }, g);
    seq.hR = S('ellipse', { cx: 270, cy: 318, rx: 24, ry: 14, fill: '#c9c9c9' }, g);
    seq.tL = S('ellipse', { cx: 150, cy: 298, rx: 8, ry: 4, fill: '#121212' }, g);
    seq.tR = S('ellipse', { cx: 270, cy: 298, rx: 8, ry: 4, fill: '#121212' }, g);
    S('line', { x1: 120, y1: 330, x2: 70, y2: 396, stroke: '#ffd36b', 'stroke-width': 1.2 }, g); T(g, 30, 412, '海马', { 'font-size': 13, class: 't-b', fill: '#ffd36b' });
    S('line', { x1: 150, y1: 296, x2: 92, y2: 272, stroke: '#9fd', 'stroke-width': 1.2 }, g); T(g, 30, 270, '颞角', { 'font-size': 13, class: 't-b', fill: '#9fd' });
    seq.yr = T(g, 210, 440, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' });
    // 显微镜
    S('rect', { x: 420, y: 56, width: 250, height: 220, rx: 12, class: 'micro' }, g);
    T(g, 432, 76, '显微镜下', { 'font-size': 12.5, class: 't-mut' });
    seq.neu = [[470, 120], [560, 110], [630, 150], [500, 200], [590, 220], [460, 250]].map(function (p) {
      var G = S('g', null, g);
      S('path', { d: 'M' + p[0] + ',' + (p[1] - 14) + ' L' + (p[0] + 12) + ',' + (p[1] + 8) + ' L' + (p[0] - 12) + ',' + (p[1] + 8) + ' Z', fill: '#c9b8f0' }, G);
      S('path', { d: 'M' + p[0] + ',' + (p[1] + 8) + ' l6,30', stroke: '#c9b8f0', 'stroke-width': 2, fill: 'none' }, G);
      var tg = S('path', { d: 'M' + (p[0] - 3) + ',' + (p[1] + 4) + ' q3,-12 6,-14 q-2,8 2,12 q-4,2 -8,2 Z', fill: '#3a1d5a', opacity: 0 }, G);
      return { g: G, tg: tg };
    });
    seq.pl = [[520, 150], [610, 180], [470, 170], [545, 245], [640, 240]].map(function (p) { return S('path', { d: 'M' + p[0] + ',' + p[1] + ' m-14,0 c0,-10 10,-14 16,-12 c10,2 14,8 12,16 c-2,8 -10,12 -18,10 c-8,-2 -10,-8 -10,-14 Z', fill: '#b8823a', opacity: 0 }, g); });
    T(g, 432, 298, '■ 老年斑：Aβ 沉积（细胞外）', { 'font-size': 13, fill: '#d6a35a' });
    T(g, 432, 320, '■ 神经元纤维缠结：过度磷酸化 tau（细胞内）', { 'font-size': 13, fill: '#a88ad8' });
    // 分期
    var ST = [['轻度', '近事记忆减退、定向力差、找词困难'], ['中度', '远记忆受损、视空间障碍、失语失用失认、精神行为症状'], ['重度', '全面衰退、不能自理、卧床、二便失禁']];
    seq.st = ST.map(function (s, i) { var G = S('g', { opacity: .3 }, g); S('rect', { x: 700, y: 56 + i * 92, width: 240, height: 82, rx: 10, class: 'pc' }, G); T(G, 714, 82 + i * 92, s[0], { 'font-size': 15, class: 't-b', fill: ['var(--ok)', '#ef8f2f', 'var(--lesion)'][i] }); Sh.block(G, 714, 106 + i * 92, s[1], { size: 13, width: 214 }); return G; });
    var tr = S('g', null, g);
    S('rect', { x: 420, y: 346, width: 520, height: 160, rx: 12, class: 'pc' }, tr);
    T(tr, 436, 374, '治疗', { 'font-size': 16, class: 't-b', fill: 'var(--acc)' });
    var y = 402; ['轻中度：胆碱酯酶抑制剂——多奈哌齐、卡巴拉汀、加兰他敏', '中重度：加用美金刚（NMDA 受体拮抗剂）', '精神行为症状：非药物干预优先，必要时小剂量非典型抗精神病药'].forEach(function (s) { y = Sh.block(tr, 436, y, '• ' + s, { size: 14, width: 490 }) + 6; });
    seq.tick = function (t) {
      var f = Math.min(1, t / 9000), yrs = Math.round(f * 10);
      seq.yr.textContent = '病程第 ' + yrs + ' 年';
      var hs = 1 - .5 * f, ts = 1 + 2.2 * f, vs = 1 + .45 * f;
      [[seq.hL, 150, 318, hs, hs], [seq.hR, 270, 318, hs, hs], [seq.tL, 150, 298, ts, ts * 1.4], [seq.tR, 270, 298, ts, ts * 1.4], [seq.vL, 175, 216, vs, vs], [seq.vR, 245, 216, vs, vs]].forEach(function (a) { a[0].setAttribute('transform', 'translate(' + a[1] + ',' + a[2] + ') scale(' + a[3].toFixed(3) + ',' + a[4].toFixed(3) + ') translate(' + (-a[1]) + ',' + (-a[2]) + ')'); });
      seq.pl.forEach(function (p, i) { p.setAttribute('opacity', Math.max(0, Math.min(1, (f - i * .1) * 3)).toFixed(2)); });
      seq.neu.forEach(function (n, i) { n.tg.setAttribute('opacity', Math.max(0, Math.min(1, (f - .2 - i * .08) * 3)).toFixed(2)); n.g.setAttribute('opacity', i % 3 === 1 && f > .7 ? Math.max(.15, 1 - (f - .7) * 3).toFixed(2) : 1); });
      var k = f < .34 ? 0 : f < .7 ? 1 : 2; seq.st.forEach(function (s, i) { s.setAttribute('opacity', i <= k ? (i === k ? 1 : .6) : .3); });
    };
  }
  /* ---------- 四大痴呆 ---------- */
  function lateralBrain(g, x, y, s) { var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g); S('path', { d: 'M-90,10 C-94,-50 -40,-78 10,-78 C60,-78 96,-46 92,0 C90,30 70,46 40,48 C20,64 -20,64 -40,50 C-70,46 -88,34 -90,10 Z', fill: '#8a8a8a', stroke: 'var(--edge)' }, G); return G; }
  function rCmp() {
    var g = L.root;
    T(g, 24, 36, '四大痴呆：哪里萎缩、怎样进展', { 'font-size': 18, class: 't-b' });
    var D = [['阿尔茨海默病', 'var(--acc)', '隐袭起病、持续进展', '近事记忆最早', '多奈哌齐/美金刚'], ['血管性痴呆', 'var(--lesion)', '急性起病、阶梯式', '卒中史 + 局灶体征', '控制危险因素'], ['路易体痴呆', '#8e63d6', '认知显著波动', '视幻觉 + 帕金森 + RBD', '忌氟哌啶醇'], ['额颞叶变性', '#ef8f2f', '多在 65 岁前起病', '早期人格行为或失语', '记忆相对保留']];
    seq.cols = D.map(function (d, i) {
      var cx = 125 + i * 236, G = S('g', null, g);
      S('rect', { x: cx - 112, y: 52, width: 224, height: 470, rx: 12, class: 'pc' }, G);
      T(G, cx, 80, d[0], { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: d[1] });
      var b = lateralBrain(G, cx, 166, 1.05);
      if (i === 0) { S('ellipse', { cx: -10, cy: 30, rx: 30, ry: 14, class: 'atr' }, b); S('ellipse', { cx: 30, cy: -30, rx: 28, ry: 20, class: 'atr', opacity: .6 }, b); }
      if (i === 1) [[-50, -20], [-10, -40], [20, 0], [50, -30], [-30, 20], [10, 30]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 6, fill: '#1a1a1a', stroke: 'var(--lesion)', 'stroke-width': 1.5 }, b); });
      if (i === 2) S('ellipse', { cx: 70, cy: -4, rx: 24, ry: 30, class: 'atr' }, b);
      if (i === 3) { S('path', { d: 'M-90,10 C-94,-50 -40,-78 -10,-76 L-20,10 C-30,30 -50,46 -60,44 C-80,36 -88,30 -90,10 Z', class: 'atr' }, b); S('ellipse', { cx: -30, cy: 34, rx: 26, ry: 12, class: 'atr' }, b); }
      T(G, cx, 250, ['海马、内侧颞叶萎缩', '多发梗死、白质病变', '枕叶低代谢', '额叶、前颞叶萎缩'][i], { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
      S('line', { x1: cx - 90, y1: 380, x2: cx + 90, y2: 380, stroke: 'var(--mut)' }, G);
      var path = S('path', { fill: 'none', stroke: d[1], 'stroke-width': 3 }, G);
      T(G, cx - 90, 396, '时间 →', { 'font-size': 11, class: 't-mut' });
      var y = 422; [d[2], d[3], d[4]].forEach(function (s, k) { y = Sh.block(G, cx - 98, y, s, { size: 13.5, width: 196, attrs: k === 2 ? { class: 't-b', fill: d[1] } : {} }) + 6; });
      return { path: path, cx: cx, i: i };
    });
    seq.tick = function (t) {
      var f = Math.min(1, t / 5000);
      seq.cols.forEach(function (c) {
        var d = '';
        for (var k = 0; k <= 60; k++) {
          var u = k / 60 * f, v;
          if (c.i === 0) v = Math.pow(u, 1.6) * .9;
          else if (c.i === 1) v = Math.floor(u * 4) * .22 + Math.min(1, (u * 4 % 1) * 8) * .0;
          else if (c.i === 2) v = u * .7 + .12 * Math.sin(u * 30 + t / 300) * (u > .05 ? 1 : 0);
          else v = Math.pow(u, 1.2) * .85;
          d += (k ? 'L' : 'M') + (c.cx - 90 + u * 180).toFixed(1) + ',' + (370 - Math.max(0, v) * 90).toFixed(1);
        }
        c.path.setAttribute('d', d);
      });
    };
  }
  /* ---------- 可治性痴呆 ---------- */
  function rNph() {
    var g = L.root;
    T(g, 24, 36, '正常压力脑积水：湿、摇、傻', { 'font-size': 18, class: 't-b' });
    var ct = S('g', { transform: 'translate(170,220)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 140, ry: 160, fill: '#e9e9e9' }, ct);
    S('ellipse', { cx: 0, cy: 0, rx: 130, ry: 150, fill: '#7a7a7a' }, ct);
    seq.v = S('path', { d: 'M-12,-60 C-60,-70 -70,-20 -50,20 C-40,40 -20,30 -10,10 L10,10 C20,30 40,40 50,20 C70,-20 60,-70 12,-60 Z', fill: '#121212' }, ct);
    T(g, 170, 400, 'CT：脑室扩大，与脑沟不成比例', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var tri = [['湿', '尿失禁', '#5fb0ff'], ['摇', '步态障碍（磁性步态，最早）', '#ef8f2f'], ['傻', '认知障碍（皮质下型）', '#8e63d6']];
    seq.tri = tri.map(function (s, i) { var G = S('g', { opacity: 0 }, g); S('circle', { cx: 380, cy: 92 + i * 70, r: 26, fill: s[2], opacity: .9 }, G); T(G, 380, 101 + i * 70, s[0], { 'font-size': 24, 'text-anchor': 'middle', class: 't-b', fill: '#fff' }); T(G, 420, 98 + i * 70, s[1], { 'font-size': 15, class: 't-b' }); return G; });
    Sh.block(g, 360, 316, '腰穿压力正常；腰穿放液试验后步态改善 → 脑室-腹腔分流术可改善症状', { size: 14, width: 300 });
    var C = S('g', null, g);
    S('rect', { x: 680, y: 52, width: 260, height: 470, rx: 12, class: 'pc' }, C);
    T(C, 696, 80, '痴呆患者都要筛查的可治病因', { 'font-size': 14.5, class: 't-b', fill: 'var(--acc)' });
    seq.list = [['甲状腺功能减退', '甲功'], ['维生素 B₁₂ 缺乏', '血 B₁₂'], ['神经梅毒', '梅毒血清学'], ['慢性硬膜下血肿', '头颅 CT'], ['正常压力脑积水', 'CT/MRI'], ['抑郁（假性痴呆）', '量表评估'], ['药物（抗胆碱能、镇静药）', '核对用药']].map(function (r, i) { var G = S('g', { opacity: 0 }, C); T(G, 696, 116 + i * 56, '✓ ' + r[0], { 'font-size': 14.5, class: 't-b' }); T(G, 716, 138 + i * 56, '→ ' + r[1], { 'font-size': 13, class: 't-mut' }); return G; });
    seq.tick = function (t) {
      var f = Math.min(1, t / 3000), s = 1 + .5 * f;
      seq.v.setAttribute('transform', 'translate(0,-20) scale(' + s.toFixed(3) + ') translate(0,20)');
      fadeIn(seq.tri, t, 1500, 900); fadeIn(seq.list, t, 4200, 700);
    };
  }
  /* ---------- ALS ---------- */
  function rAls() {
    var g = L.root, b = Body.create(g, { x: 10, y: 52, s: .92 });
    seq.b = b;
    T(g, 24, 36, '上 + 下运动神经元同时受损', { 'font-size': 18, class: 't-b' });
    // 神经轴示意
    var A = S('g', null, g);
    S('rect', { x: 290, y: 60, width: 300, height: 440, rx: 12, class: 'pc' }, A);
    T(A, 306, 86, '运动通路', { 'font-size': 14, class: 't-b' });
    S('circle', { cx: 360, cy: 130, r: 16, class: 'umn' }, A); T(A, 384, 126, '皮质运动神经元', { 'font-size': 12.5 }); T(A, 384, 144, '（上运动神经元）', { 'font-size': 12, class: 't-mut' });
    S('path', { d: 'M360,146 L360,330', class: 'cst' }, A); T(A, 368, 240, '皮质脊髓束', { 'font-size': 12.5, class: 't-mut' });
    S('circle', { cx: 360, cy: 346, r: 16, class: 'lmn' }, A); T(A, 384, 342, '前角细胞、脑干运动核', { 'font-size': 12.5 }); T(A, 384, 360, '（下运动神经元）', { 'font-size': 12, class: 't-mut' });
    S('path', { d: 'M360,362 L360,430 L420,450', class: 'cst' }, A); S('ellipse', { cx: 450, cy: 456, rx: 32, ry: 14, class: 'mus' }, A); T(A, 490, 460, '肌肉', { 'font-size': 12.5, class: 't-mut' });
    seq.x = [S('path', { d: 'M348,118 l24,24 m0,-24 l-24,24', class: 'xx', opacity: 0 }, A), S('path', { d: 'M348,334 l24,24 m0,-24 l-24,24', class: 'xx', opacity: 0 }, A)];
    T(A, 306, 486, '感觉通路、括约肌、眼外肌：保留', { 'font-size': 13, class: 't-b', fill: 'var(--ok)' });
    var pts = [['下运动神经元', '肌无力、肌萎缩（常自一侧手小肌肉起，鹰爪手）、肌束颤动'], ['上运动神经元', '肌张力增高、腱反射亢进、病理征阳性'], ['延髓', '吞咽、构音困难，舌肌萎缩伴纤颤；可强哭强笑'], ['三不累及', '无客观感觉障碍、无括约肌障碍、不累及眼外肌'], ['EMG', '多节段广泛神经源性损害，感觉传导正常'], ['治疗', '利鲁唑（延长生存）、依达拉奉；无创通气、营养支持']];
    seq.pts = pts.map(function (p, i) { var G = S('g', { opacity: 0 }, g); T(G, 610, 76 + i * 76, p[0], { 'font-size': 14.5, class: 't-b', fill: i === 3 ? 'var(--ok)' : i === 5 ? 'var(--acc)' : 'var(--mot)' }); Sh.block(G, 610, 98 + i * 76, p[1], { size: 13.5, width: 330 }); return G; });
    seq.fas = []; [[44, 226], [62, 300], [196, 226], [178, 300], [96, 360], [140, 380], [90, 430], [150, 440]].forEach(function (p) { seq.fas.push(S('circle', { cx: p[0] * .92 + 10, cy: p[1] * .92 + 52, r: 3, fill: '#ffd36b', opacity: 0 }, g)); });
    seq.tick = function (t) {
      var f = Math.min(1, t / 4000);
      b.set('lmn', ['handR', 'armR'], Math.min(1, f * 1.6), 0); b.set('lmn', ['handL'], Math.max(0, f * 1.4 - .4), 0);
      b.set('motor', ['legR', 'legL'], Math.max(0, f - .35), 0);
      if (t > 3000 && !seq.tg) { seq.tg = 1; b.tongue({ atrophy: true }); }
      seq.x.forEach(function (x, i) { x.setAttribute('opacity', t > 800 + i * 900 ? 1 : 0); });
      seq.fas.forEach(function (c, i) { c.setAttribute('opacity', f > .3 && ((t / 90 + i * 7) % 11) < 1.2 ? 1 : 0); });
      fadeIn(seq.pts, t, 600, 1300);
    };
  }
  var TABLE = '<h2>四大痴呆鉴别</h2><div class="tw"><table><tr><th></th><th>AD</th><th>VaD</th><th>DLB</th><th>FTLD</th></tr>' +
    '<tr><td>起病进展</td><td>隐袭、持续进展</td><td>急性/亚急性、阶梯式</td><td>隐袭，认知显著波动</td><td>40～80 岁，多在 65 岁前；隐袭</td></tr>' +
    '<tr><td>核心特征</td><td>近事记忆障碍最早</td><td>卒中史 + 局灶体征 + 执行功能差</td><td>波动认知 + 视幻觉 + 帕金森（+ RBD）</td><td>人格行为改变或进行性失语，记忆相对保留</td></tr>' +
    '<tr><td>病理影像</td><td>老年斑 + 缠结；海马萎缩</td><td>多发梗死、白质病变；Hachinski ≥7</td><td>Lewy 小体（α-突触核蛋白）</td><td>额叶/前颞叶局限萎缩</td></tr>' +
    '<tr><td>用药</td><td>胆碱酯酶抑制剂；中重度加美金刚</td><td>控制危险因素 + 抗血小板</td><td>卡巴拉汀/多奈哌齐；<b>忌氟哌啶醇</b></td><td>对症（SSRI）</td></tr></table></div>';
  var HTML = {
    onset: '<h2>定性诊断：起病速度</h2><ul><li>数秒–数小时骤起：血管病（梗死、出血、SAH）、外伤、癫痫</li><li>数天–数周：感染（脑膜炎/脑炎）、免疫/脱髓鞘（GBS、急性脊髓炎、MS）</li><li>数月–数年：变性（PD、AD、ALS）、肿瘤、遗传代谢（肝豆、亨廷顿）</li><li>发作性：癫痫、TIA、偏头痛、周期性瘫痪；复发-缓解：MS；阶梯式：VaD</li></ul>',
    ad: '<h2>阿尔茨海默病</h2><ul><li>最常见的痴呆；隐袭起病、持续进展</li><li>近事记忆障碍最早 → 视空间、定向 → 失语失用失认 → 人格精神行为</li><li>病理：老年斑（Aβ）+ 神经元纤维缠结（tau）+ 神经元丢失</li><li>MRI：海马、内侧颞叶萎缩</li><li>轻中度：多奈哌齐、卡巴拉汀、加兰他敏；中重度加美金刚</li></ul>',
    compare: TABLE + '<div class="box tip"><b class="t">口诀</b>AD 隐袭近记忆海马萎；VaD 阶梯卒中史；DLB 波动视幻觉加帕金森忌氟哌；FTLD 早期改性格。</div>',
    nph: '<h2>可治性痴呆</h2><ul><li>正常压力脑积水：步态障碍 + 认知障碍 + 尿失禁；CSF 压力正常；分流术</li><li>甲减、维生素 B₁₂ 缺乏、神经梅毒、慢性硬膜下血肿、抑郁、药物</li></ul>',
    als: '<h2>肌萎缩侧索硬化</h2><ul><li>上下运动神经元同时受损：萎缩 + 束颤 + 腱反射亢进 + 病理征</li><li>延髓麻痹：舌肌萎缩纤颤；多死于呼吸肌麻痹或肺部感染</li><li>三不累及：感觉、括约肌、眼外肌</li><li>EMG：广泛神经源性损害</li><li>利鲁唑、依达拉奉</li></ul><div class="tw"><table><tr><th>类型</th><th>受累</th></tr><tr><td>ALS</td><td>上 + 下运动神经元</td></tr><tr><td>进行性肌萎缩</td><td>仅下运动神经元</td></tr><tr><td>原发性侧索硬化</td><td>仅上运动神经元</td></tr><tr><td>进行性延髓麻痹</td><td>脑干运动核（真性球麻痹）</td></tr></table></div>'
  };
  Sh.mount({
    title: '定性诊断、痴呆与运动神经元病',
    sub: '起病快慢怎么定性；阿尔茨海默病的海马萎缩与病理；四大痴呆鉴别与可治性痴呆；ALS 上下运动神经元同时受损',
    items: ITEMS, defaultId: 'compare', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: TABLE, tableName: '四大痴呆'
  });
})();
