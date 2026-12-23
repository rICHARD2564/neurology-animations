(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'onset', name: '定性诊断：看起病速度和病程', short: '起病与病程', group: '定性', cap: '数秒–数小时骤起 → 血管病；数天–数周 → 感染、免疫/脱髓鞘；数月–数年 → 变性、肿瘤、遗传代谢', tourMs: 14000 },
    { id: 'ad', name: '阿尔茨海默病：海马先萎缩', short: '阿尔茨海默病', group: '痴呆', cap: '近事记忆障碍最早；老年斑（Aβ）+ 神经元纤维缠结（tau）；轻中度胆碱酯酶抑制剂，中重度加美金刚', tourMs: 16000 },
    { id: 'compare', name: '四大痴呆鉴别', short: '四大痴呆', group: '痴呆', cap: 'AD 隐袭近记忆、海马萎；VaD 阶梯卒中史；DLB 波动视幻觉加帕金森、忌氟哌啶醇；FTLD 早期改性格', tourMs: 12000 },
    { id: 'nph', name: '可治性痴呆：正常压力脑积水等', short: '可治性痴呆', group: '痴呆', cap: '步态障碍 + 认知障碍 + 尿失禁（湿、摇、傻）；还要查甲功、维生素 B₁₂、梅毒、硬膜下血肿', tourMs: 14000 },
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
    { q: '目前证实可延长 ALS 生存期的药物是', o: ['左旋多巴', '利鲁唑', '溴吡斯的明', '卡马西平', '多奈哌齐'], a: 1, why: '利鲁唑（抑制谷氨酸释放）；依达拉奉也用于 ALS。', id: 'als' },
    { q: '男，66 岁，蛛网膜下腔出血后 2 个月，逐渐出现走路不稳、小步，记忆力下降，近来尿失禁。腰穿压力 130 mmH₂O，头颅 CT 示脑室明显扩大而脑沟不宽。最可能的诊断是', o: ['阿尔茨海默病', '血管性痴呆', '正常压力脑积水', '帕金森病痴呆', '再出血'], a: 2, why: '步态障碍、认知障碍、尿失禁 + 脑脊液压力正常 + 脑室扩大（p191）；放液试验后好转者可行分流手术。', id: 'nph' },
    { q: '女，70 岁，近 2 年常忘记新近发生的事，靠记便条；买菜、做饭、管账都能自己完成。神经心理测验示记忆减退，其他认知域大致正常。最恰当的判断是', o: ['正常老化', '轻度认知功能障碍', '轻度痴呆', '中度痴呆', '额颞叶变性'], a: 1, why: '客观测验有减退，但不影响基本日常生活能力，达不到痴呆的程度 → 轻度认知功能障碍（p226）。', id: 'ad' },
    { q: '阿尔茨海默病患者的脑脊液检查最可能出现', o: ['蛋白-细胞分离', 'Aβ42 降低、磷酸化 tau 增高', 'Aβ42 增高、tau 降低', '寡克隆区带阳性', '14-3-3 蛋白阳性'], a: 1, why: 'Aβ42 沉积在脑里，脑脊液中就降低；总 tau 和磷酸化 tau 增高（p227）。', id: 'ad' }
  ];
  /* ================= 小工具 ================= */
  var L = {}, seq = null, D = Math.PI / 180, W = window.Walker;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ onset: rOnset, ad: rAd, compare: rCmp, nph: rNph, als: rAls })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { return Sh.ease(cl(x)); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(g, x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, g); if (t) T(g, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size, gap) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13, width: w }) + (gap == null ? 5 : gap); }); return y; }
  // 冠状位（经海马）：f = 萎缩程度 0–1
  function coronal(g, x, y, s) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 122, ry: 110, fill: 'var(--scr)', stroke: '#dcdcdc', 'stroke-width': 7 }, G);
    var gm = S('path', { fill: '#8d8d8d' }, G), wm = S('path', { fill: '#c4c4c4' }, G), vl = S('path', { fill: 'var(--scr)' }, G), vr = S('path', { fill: 'var(--scr)' }, G), v3 = S('ellipse', { cx: 0, cy: 14, fill: 'var(--scr)' }, G);
    var th = [-1, 1].map(function (k) { return S('ellipse', { cx: k * 17, cy: 14, rx: 13, ry: 11, fill: '#989898' }, G); }), H = [-1, 1].map(function (k) { return { horn: S('ellipse', { fill: 'var(--scr)' }, G), hip: S('path', { class: 'hip' }, G), k: k }; });
    var NOTCH = [[28, 14, 1.5], [50, 13, 1.5], [70, 12, 1.4], [110, 12, 1.4], [130, 13, 1.5], [152, 14, 1.5], [-30, 11, 1.4], [-44, 10, 1.4], [210, 11, 1.4], [224, 10, 1.4]];
    function prof(f, inner) {
      var d = ''; for (var a = 0; a < 360; a += 1) {
        var w = a > 270 ? a - 360 : a, c = Math.cos(a * D), n = Math.sin(a * D), r = 1 / Math.sqrt(c * c / (108 * 108) + n * n / (98 * 98)); r *= 1 - .075 * f;
        function g1(c0, dep, wid) { var q = Math.min(Math.abs(w - c0), Math.abs(w + 360 - c0), Math.abs(w - 360 - c0)) / wid; return dep * Math.exp(-q * q); }
        r -= g1(90, 34, 1.6 + 1.4 * f) + g1(-6, 40, 2.4 + 4 * f) + g1(186, 40, 2.4 + 4 * f) + g1(-68, 30, 6) + g1(248, 30, 6) + g1(-90, 8, 9);
        NOTCH.forEach(function (q) { r -= g1(q[0], q[1] + 7 * f, q[2] + 2.3 * f); });
        if (inner) r -= 11 - 3 * f + g1(-6, 6, 5) + g1(186, 6, 5) + g1(90, 8, 4);
        d += (a ? 'L' : 'M') + (r * c).toFixed(1) + ',' + (-r * n).toFixed(1);
      } return d + 'Z';
    }
    return function (f) {
      gm.setAttribute('d', prof(f)); wm.setAttribute('d', prof(f, 1)); var v = 1 + .75 * f;
      vl.setAttribute('d', 'M-3,-14 C' + -12 * v + ',' + (-14 - 9 * v) + ' ' + -26 * v + ',' + (-14 - 8 * v) + ' ' + -28 * v + ',-10 C' + -20 * v + ',-8 ' + -10 * v + ',-2 -3,-4 Z'); vr.setAttribute('d', 'M3,-14 C' + 12 * v + ',' + (-14 - 9 * v) + ' ' + 26 * v + ',' + (-14 - 8 * v) + ' ' + 28 * v + ',-10 C' + 20 * v + ',-8 ' + 10 * v + ',-2 3,-4 Z');
      v3.setAttribute('rx', (1.8 + 2.6 * f).toFixed(1)); v3.setAttribute('ry', 11);
      H.forEach(function (h) { var X = h.k * 52, z = 1 - .5 * f; h.horn.setAttribute('cx', X + h.k * (5 + 2 * f)); h.horn.setAttribute('cy', 41 - 2 * f); h.horn.setAttribute('rx', (4 + 11 * f).toFixed(1)); h.horn.setAttribute('ry', (2.4 + 8 * f).toFixed(1)); h.hip.setAttribute('d', 'M-14,4 C-16,-7 -2,-12 7,-7 C15,-2 13,9 4,9 C-2,9 -4,3 1,1 M-14,4 C-10,12 4,14 14,11'); h.hip.setAttribute('transform', 'translate(' + X + ',' + (52 + 4 * f) + ') scale(' + (h.k * z).toFixed(3) + ',' + z.toFixed(3) + ')'); });
    };
  }
  /* ================= 起病与病程 ================= */
  function rOnset() {
    var g = L.root; title('定性先问一句：多久到最重？'); panel(g, 20, 50, 920, 306);
    var X0 = 64, X1 = 604, Y0 = 312, H = 206, U = ['秒', '分', '时', '天', '周', '月', '年'];
    function X(u) { return X0 + u * (X1 - X0) / 6; }
    var C = [
      { u0: 1.15, k: 4.2, h: .96, c: 'var(--lesion)', t: '数秒～数小时', n: '血管病、外伤、癫痫', d: '脑梗死、脑出血、蛛网膜下腔出血' },
      { u0: 3.45, k: 3.4, h: .84, c: 'var(--org)', t: '数天～数周', n: '感染、免疫、脱髓鞘', d: '脑膜炎、脊髓炎、GBS、多发性硬化' },
      { u0: 5.15, k: 2.7, h: .74, c: 'var(--cn)', t: '数月～数年', n: '变性、肿瘤、遗传代谢', d: '帕金森病、阿尔茨海默病、ALS、Wilson 病' }
    ];
    function sv(c, u) { var a = 1 / (1 + Math.exp((c.u0) * c.k)), b = 1 / (1 + Math.exp(-(u - c.u0) * c.k)); return c.h * Math.max(0, (b - a) / (1 - a)); }
    S('path', { d: 'M' + X0 + ',' + (Y0 - H - 8) + ' V' + Y0 + ' H' + (X1 + 8), class: 'ax' }, g); T(g, X0 - 26, 88, '严重程度', { 'font-size': 12.5, class: 't-mut' }); U.forEach(function (s, i) { S('line', { x1: X(i), y1: Y0, x2: X(i), y2: Y0 + 5, class: 'ax' }, g); T(g, X(i), Y0 + 23, s, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-mut' }); });
    T(g, X1 + 8, Y0 + 40, '起病后的时间（越往右越长）', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    seq.c = C.map(function (c, i) {
      var ghost = S('path', { class: 'ghost', stroke: c.c }, g), d = ''; for (var u = 0; u <= 6.001; u += .05) d += (u ? 'L' : 'M') + X(u).toFixed(1) + ',' + (Y0 - 2 - i * 3 - sv(c, u) * H).toFixed(1); ghost.setAttribute('d', d);
      var p = S('path', { class: 'cur', stroke: c.c }, g), dot = S('circle', { r: 6, fill: c.c, stroke: 'var(--pan)', 'stroke-width': 1.5 }, g), y = 64 + i * 96, r = S('rect', { x: 640, y: y, width: 288, height: 88, rx: 10, class: 'ocard' }, g);
      S('rect', { x: 650, y: y + 12, width: 5, height: 64, rx: 2.5, fill: c.c }, g); T(g, 668, y + 27, c.t + ' → ' + c.n.split('、')[0], { 'font-size': 15.5, class: 't-b', fill: c.c }); T(g, 668, y + 50, c.n, { 'font-size': 14, class: 't-b' }); T(g, 668, y + 72, c.d, { 'font-size': 12.5, class: 't-mut' }); return { p: p, dot: dot, r: r, c: c, i: i };
    });
    var cur = S('line', { y1: 92, y2: Y0, class: 'curline' }, g), lab = T(g, 0, 88, '', { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' });
    var NM = [[.35, '数秒'], [1, '1 分钟'], [1.6, '几十分钟'], [2.3, '几小时'], [3, '1 天'], [3.6, '3～5 天'], [4.2, '1～2 周'], [4.8, '1 个月'], [5.4, '几个月'], [6.1, '1 年以上']];
    var M = [['发作性', '癫痫、TIA、偏头痛、周期性瘫痪', 'var(--lesion)', function (u) { return Math.exp(-Math.pow((u - 1.2) / .16, 2)) * .92 + Math.exp(-Math.pow((u - 3.4) / .16, 2)) * .92 + Math.exp(-Math.pow((u - 5.1) / .16, 2)) * .92; }], ['复发-缓解', '多发性硬化', 'var(--org)', function (u) { return .82 * Math.exp(-Math.pow((u - 1.2) / .45, 2)) + .9 * Math.exp(-Math.pow((u - 3.9) / .5, 2)) + .12 * cl((u - 1.6) / .4) + .14 * cl((u - 4.4) / .4); }], ['阶梯式加重', '多发梗死所致的血管性痴呆', 'var(--stt)', function (u) { return [1, 2.4, 3.6, 5].reduce(function (a, q) { return a + .22 * cl((u - q) / .12); }, .04); }], ['持续加重', '变性病、肿瘤', 'var(--cn)', function (u) { return .9 * Math.pow(u / 6, 1.35); }]];
    seq.m = M.map(function (m, i) { var x = 20 + i * 232, w = 224; panel(g, x, 368, w, 162); T(g, x + 14, 393, m[0], { 'font-size': 15, class: 't-b', fill: m[2] }); T(g, x + 14, 413, m[1], { 'font-size': 12.5, class: 't-mut' }); S('path', { d: 'M' + (x + 14) + ',428 V514 H' + (x + w - 12), class: 'ax' }, g); return { p: S('path', { class: 'cur', stroke: m[2] }, g), x: x + 14, w: w - 28, f: m[3] }; });
    seq.tick = function (t) {
      var u = Math.min(6, (t % 14000) / 11500 * 6), best = -1, bv = .05;
      seq.c.forEach(function (o) { var d = ''; for (var q = 0; q <= u + .001; q += .05) d += (q ? 'L' : 'M') + X(q).toFixed(1) + ',' + (Y0 - 2 - o.i * 3 - sv(o.c, q) * H).toFixed(1); o.p.setAttribute('d', d || 'M0,0'); o.dot.setAttribute('cx', X(u).toFixed(1)); o.dot.setAttribute('cy', (Y0 - 2 - o.i * 3 - sv(o.c, u) * H).toFixed(1)); var s = (sv(o.c, u + .05) - sv(o.c, u - .05)) / .1; if (s > bv) { bv = s; best = o.i; } });
      seq.c.forEach(function (o) { o.r.setAttribute('class', 'ocard' + (o.i === best ? ' on' : '')); });
      cur.setAttribute('x1', X(u)); cur.setAttribute('x2', X(u)); lab.setAttribute('x', Math.max(100, X(u))); for (var i = 0; i < NM.length; i++) if (u <= NM[i][0]) { lab.textContent = NM[i][1]; break; }
      var v = Math.min(6, (t % 7000) / 5600 * 6); seq.m.forEach(function (o) { var d = ''; for (var q = 0; q <= v + .001; q += .05) d += (q ? 'L' : 'M') + (o.x + q / 6 * o.w).toFixed(1) + ',' + (512 - Math.min(1, o.f(q)) * 78).toFixed(1); o.p.setAttribute('d', d || 'M0,0'); });
    };
  }
  /* ================= AD ================= */
  function rAd() {
    var g = L.root; title('阿尔茨海默病：脑里先坏 15～20 年，人才开始忘事');
    panel(g, 20, 50, 300, 300, 'MRI 冠状位（示意）'); var br = coronal(g, 170, 203, 1);
    S('path', { d: 'M116,256 L64,320 M230,242 L272,320', stroke: '#ffd36b', 'stroke-width': 1.3, fill: 'none' }, g); T(g, 62, 334, '海马', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--sym)' }); T(g, 272, 334, '颞角', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--sym)' }); var mk = T(g, 170, 334, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    // 显微镜
    panel(g, 332, 50, 292, 300, '显微镜下（示意）'); S('rect', { x: 346, y: 86, width: 264, height: 206, rx: 8, class: 'micro' }, g);
    seq.neu = [[384, 136], [474, 122], [566, 140], [402, 236], [506, 214], [582, 244]].map(function (p) {
      var G = S('g', { transform: 'translate(' + p[0] + ',' + p[1] + ')' }, g); S('path', { d: 'M0,-12 C-2,-24 -8,-30 -10,-38 M0,-12 C2,-24 6,-28 12,-36 M-10,8 C-18,12 -24,12 -30,18 M10,8 C18,10 24,14 30,16 M0,10 C2,24 -2,34 2,44', fill: 'none', stroke: '#9c8fc7', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, G); S('path', { d: 'M0,-17 C6,-6 13,4 12,10 C6,14 -6,14 -12,10 C-13,4 -6,-6 0,-17 Z', fill: '#c9bfe6', stroke: '#8a7cbc', 'stroke-width': 1.2 }, G); S('circle', { cx: 0, cy: 3, r: 3.6, fill: '#8a7cbc' }, G);
      var tg = S('path', { d: 'M-6,10 C-7,0 -2,-6 0,-15 M-2,11 C-3,2 2,-4 1,-13 M3,11 C2,3 5,-2 2,-10 M7,9 C6,3 6,0 3,-6', fill: 'none', stroke: '#2c1247', 'stroke-width': 2.3, 'stroke-linecap': 'round', opacity: 0 }, G); return { g: G, tg: tg };
    });
    seq.pl = [[430, 178, 15], [540, 178, 17], [456, 262, 13], [366, 190, 12], [598, 198, 12]].map(function (p, i) { var G = S('g', { transform: 'translate(' + p[0] + ',' + p[1] + ')', opacity: 0 }, g), d = ''; for (var a = 0; a < 360; a += 24) d += 'M' + (p[2] * .45 * Math.cos(a * D)).toFixed(1) + ',' + (p[2] * .45 * Math.sin(a * D)).toFixed(1) + ' L' + (p[2] * (1 + .22 * Math.sin(a * 7 + i)) * Math.cos(a * D)).toFixed(1) + ',' + (p[2] * (1 + .22 * Math.sin(a * 7 + i)) * Math.sin(a * D)).toFixed(1); S('circle', { r: p[2] * .92, fill: '#c98f45', opacity: .45 }, G); S('path', { d: d, stroke: '#8a5a1c', 'stroke-width': 1.7, 'stroke-linecap': 'round' }, G); S('circle', { r: p[2] * .42, fill: '#8a5a1c' }, G); return G; });
    S('circle', { cx: 354, cy: 310, r: 6, fill: '#c98f45' }, g); T(g, 366, 315, '老年斑：Aβ 沉积，在细胞外', { 'font-size': 13 }); S('rect', { x: 348, y: 326, width: 12, height: 12, rx: 3, fill: '#5d3a8c' }, g); T(g, 366, 337, '神经原纤维缠结：tau，在细胞内', { 'font-size': 13 });
    // 分期卡
    panel(g, 636, 50, 304, 300); var st = T(g, 652, 80, '', { 'font-size': 18, class: 't-b' }), adl = T(g, 924, 80, '', { 'font-size': 13, 'text-anchor': 'end', class: 't-b' }), q1 = S('g', null, g), body = S('g', null, g);
    var ST = [
      [-20, -3, '没有症状', '生活正常', '“我挺好的。”', ['Aβ 异常沉积、tau 过度磷酸化已经开始', '客观的记忆测验正常，或只有极轻的主诉'], 'var(--ok)'],
      [-3, 0, '轻度认知功能障碍', '生活能自理', '“新事记不住，得写下来。”', ['记忆力轻度受损，测验有减退', '不影响基本日常生活，还够不上痴呆'], 'var(--sym)'],
      [0, 3, '轻度痴呆', '复杂的事吃力', '“我的钥匙呢？刚才放哪了？”', ['近事记忆减退最先、最突出', '出门找不到回家的路，画不好立体图'], 'var(--org)'],
      [3, 7, '中度痴呆', '需要人帮', '“你是谁呀？”', ['学过的本领明显衰退，失语、失用、失认', '家里也找不到自己的房间；行为和精神异常'], 'var(--mot)'],
      [7, 10, '重度痴呆', '完全依赖', '“……”', ['言语丧失、终日卧床、大小便失禁', '多死于肺部感染、泌尿系感染、压疮'], 'var(--lesion)']
    ];
    function show(i) { var s = ST[i]; st.textContent = s[2]; st.setAttribute('fill', s[6]); adl.textContent = s[3]; q1.innerHTML = ''; body.innerHTML = ''; S('path', { d: 'M664,100 h248 q10,0 10,10 v32 q0,10 -10,10 h-206 l-14,14 l2,-14 h-30 q-10,0 -10,-10 v-32 q0,-10 10,-10 Z', class: 'bub' }, q1); T(q1, 788, 131, s[4], { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' }); bullets(body, 652, 194, s[5], 272, 13.5, 8); T(body, 652, 294, '脑脊液：Aβ42 降低，总 tau 和磷酸化 tau 增高', { 'font-size': 12.5, class: 't-mut' }); T(body, 652, 316, '病程约 5～10 年（p229）', { 'font-size': 12.5, class: 't-mut' }); }
    // 时间轴
    panel(g, 20, 362, 920, 168); var XA = 60, XB = 900; function X(y) { return XA + (y + 20) / 30 * (XB - XA); }
    ST.forEach(function (s) { var w = X(s[1]) - X(s[0]); S('rect', { x: X(s[0]) + 1, y: 386, width: w - 2, height: 24, rx: 5, fill: s[6], 'fill-opacity': .5 }, g); T(g, (X(s[0]) + X(s[1])) / 2, 403, s[1] === 0 ? 'MCI' : s[2], { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' }); });
    [[-20, '症状前 20 年'], [-10, '前 10 年'], [0, '痴呆诊断'], [5, '5 年'], [10, '10 年']].forEach(function (r) { S('line', { x1: X(r[0]), y1: 412, x2: X(r[0]), y2: 418, class: 'ax' }, g); T(g, X(r[0]), 433, r[1], { 'font-size': 12, 'text-anchor': r[0] === -20 ? 'start' : r[0] === 10 ? 'end' : 'middle', class: 't-mut' }); }); var ptr = S('path', { d: 'M0,384 l-8,-12 h16 Z', fill: 'var(--acc)' }, g);
    T(g, 36, 464, '治疗', { 'font-size': 15, class: 't-b', fill: 'var(--acc)' }); T(g, 84, 464, '改善认知：胆碱酯酶抑制剂（多奈哌齐、卡巴拉汀、加兰他敏）；中重度用美金刚（拮抗 NMDA 受体）', { 'font-size': 13.5 }); T(g, 84, 488, '精神行为症状：抗抑郁用西酞普兰、舍曲林；抗精神病用利培酮、奥氮平、喹硫平，小剂量起、慢慢加', { 'font-size': 13.5 }); T(g, 84, 512, '诊断：隐袭起病 + 学习和近记忆下降 + 至少再有 1 个认知域受损，并排除卒中、路易体、额颞叶痴呆', { 'font-size': 13.5, class: 't-mut' });
    var cs = -1; seq.tick = function (t) {
      var p = cl((t % 16000) / 14000), yr = -20 + 30 * p, f = cl((yr + 4) / 13), i = 0; ST.forEach(function (s, k) { if (yr >= s[0]) i = k; }); if (i !== cs) { cs = i; show(i); } ptr.setAttribute('transform', 'translate(' + X(yr).toFixed(1) + ',0)'); if (Math.abs(f - (seq.f == null ? -1 : seq.f)) > .012) { seq.f = f; br(f); }
      mk.textContent = f > .12 ? '海马变小，颞角变大' : '还看不出萎缩'; seq.pl.forEach(function (o, k) { o.setAttribute('opacity', cl((yr + 19 - k * 2.4) / 4).toFixed(2)); }); seq.neu.forEach(function (n, k) { n.tg.setAttribute('opacity', cl((yr + 16 - k * 2.6) / 4).toFixed(2)); n.g.setAttribute('opacity', k % 2 === 1 ? (1 - .8 * cl((yr - 1 - k * .6) / 4)).toFixed(2) : 1); });
    };
  }
  /* ================= 四大痴呆 ================= */
  var LAT = 'M-90,10 C-94,-50 -40,-78 10,-78 C60,-78 96,-46 92,0 C90,30 70,46 40,48 C20,64 -20,64 -40,50 C-70,46 -88,34 -90,10 Z', TMP = 'M-52,26 C-30,18 0,14 28,8 C36,26 26,44 6,52 C-14,58 -34,54 -44,46 C-52,42 -58,32 -52,26 Z';
  function lateral(g, x, y, s) { var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g); S('path', { d: LAT, class: 'lat' }, G); return { g: G, top: function () { S('path', { d: 'M-54,24 C-30,14 0,10 40,-6 M12,-77 C2,-50 -4,-24 -16,6 M-2,-77 C-10,-52 -18,-28 -30,2 M28,-76 C20,-50 14,-26 2,4 M-50,-44 C-38,-34 -40,-18 -52,-6 M-70,-24 C-58,-18 -62,-4 -74,4 M48,-62 C40,-44 50,-26 68,-20 M-34,40 C-14,34 8,32 30,22 M66,-6 C74,2 72,14 64,24', class: 'sul' }, G); } }; }
  function rCmp() {
    var g = L.root; title('四大痴呆：先坏哪里、怎么变坏、家属怎么说');
    var DZ = [
      { t: '阿尔茨海默病', c: 'var(--mot)', q: ['“刚说完的事', '转头就忘。”'], a: '海马、颞顶叶萎缩', r: [['起病', '隐袭，持续加重；65 岁后多'], ['核心', '近事记忆最早受损'], ['用药', '胆碱酯酶抑制剂，中重度美金刚']] },
      { t: '血管性痴呆', c: 'var(--stt)', q: ['“每中风一次，', '就更差一截。”'], a: '多发梗死、白质病变', r: [['起病', '急或慢；多发梗死呈阶梯式'], ['核心', '执行功能差 + 卒中证据'], ['用药', '治脑血管病和危险因素']] },
      { t: '路易体痴呆', c: 'var(--cn)', q: ['“他说屋里有小狗，', '过会儿又清醒了。”'], a: '枕叶代谢下降', r: [['起病', '波动：几分钟到几天'], ['核心', '视幻觉、帕金森、RBD'], ['用药', '多奈哌齐、卡巴拉汀；禁氟哌啶醇']] },
      { t: '额颞叶变性', c: 'var(--sym)', q: ['“脾气全变了，', '做事不顾场合。”'], a: '额叶、前颞叶萎缩', r: [['起病', '45～65 岁多见，隐袭'], ['核心', '先变性格或先失语，记忆较好'], ['用药', '对症；胆碱酯酶抑制剂通常无效']] }
    ];
    seq.cols = DZ.map(function (d, i) {
      var x = 20 + i * 232, cx = x + 112; panel(g, x, 50, 224, 480); T(g, cx, 78, d.t, { 'font-size': 16.5, 'text-anchor': 'middle', class: 't-b', fill: d.c });
      S('path', { d: 'M' + (x + 24) + ',90 h176 q10,0 10,10 v30 q0,10 -10,10 h-78 l-10,11 l-10,-11 h-78 q-10,0 -10,-10 v-30 q0,-10 10,-10 Z', class: 'bub' }, g); T(g, cx, 111, d.q[0], { 'font-size': 13.5, 'text-anchor': 'middle' }); T(g, cx, 130, d.q[1], { 'font-size': 13.5, 'text-anchor': 'middle' });
      var b = lateral(g, cx, 222, .86), hot = [];
      if (i === 0) hot = [S('path', { d: TMP, class: 'atr' }, b.g), S('path', { d: 'M18,-74 C52,-74 82,-52 84,-22 C64,-14 44,-14 26,-10 C18,-30 16,-54 18,-74 Z', class: 'atr' }, b.g)];
      if (i === 1) hot = [[-56, -20, 7], [-22, -46, 6], [16, -10, 8], [52, -34, 6], [-28, 22, 6], [20, 28, 7], [66, 8, 5]].map(function (p) { return S('circle', { cx: p[0], cy: p[1], r: p[2], class: 'inf' }, b.g); });
      if (i === 2) hot = [S('path', { d: 'M58,-58 C84,-44 94,-20 92,2 C90,24 78,38 60,44 C52,20 50,-26 58,-58 Z', class: 'low' }, b.g)];
      if (i === 3) hot = [S('path', { d: 'M-90,10 C-94,-50 -40,-78 -4,-78 C-10,-52 -18,-26 -30,4 C-46,16 -56,24 -60,40 C-80,34 -88,24 -90,10 Z', class: 'atr' }, b.g), S('path', { d: 'M-52,26 C-38,20 -26,18 -16,17 C-14,32 -18,46 -26,53 C-42,52 -56,36 -52,26 Z', class: 'atr' }, b.g)];
      b.top(); T(g, cx, 296, d.a, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: d.c });
      S('path', { d: 'M' + (x + 18) + ',312 V386 H' + (x + 208), class: 'ax' }, g); T(g, x + 208, 402, '时间', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' }); T(g, x + 24, 322, '认知下降', { 'font-size': 11.5, class: 't-mut' });
      d.r.forEach(function (r, k) { var y = 424 + k * 37; T(g, x + 14, y, r[0], { 'font-size': 12.5, class: 't-mut' }); Sh.block(g, x + 44, y, r[1], { size: 13, lh: 17, width: 172, attrs: k === 1 ? { class: 't-b' } : /禁/.test(r[1]) ? { fill: 'var(--lesion)', class: 't-b' } : {} }); });
      return { p: S('path', { class: 'cur', stroke: d.c }, g), x: x + 18, i: i, hot: hot };
    });
    seq.tick = function (t) {
      var f = cl((t % 9000) / 6500);
      seq.cols.forEach(function (c) {
        var d = ''; for (var k = 0; k <= 90; k++) { var u = k / 90 * f, v = c.i === 0 ? .92 * Math.pow(u, 1.5) : c.i === 1 ? [.12, .36, .6, .84].reduce(function (a, q) { return a + .21 * cl((u - q) / .02); }, .03) : c.i === 2 ? .72 * u + .13 * Math.sin(u * 34) * cl(u * 8) + .04 : .9 * Math.pow(u, 1.15); d += (k ? 'L' : 'M') + (c.x + u * 188).toFixed(1) + ',' + (384 - Math.max(0, v) * 66).toFixed(1); } c.p.setAttribute('d', d);
        c.hot.forEach(function (h, k) { h.setAttribute('opacity', c.i === 1 ? cl((f - k * .13) * 12).toFixed(2) : c.i === 2 ? (.6 + .22 * Math.sin(t / 520)).toFixed(2) : (.25 + .6 * f).toFixed(2)); });
      });
    };
  }
  /* ================= 可治性痴呆 ================= */
  function axialCT(g, x, y, s, vent, gap) {   // vent 脑室大小，gap 脑沟宽度
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), d = '', a, i; S('ellipse', { cx: 0, cy: 0, rx: 74, ry: 90, fill: 'var(--scr)', stroke: '#efefef', 'stroke-width': 7 }, G);
    var N = [14, 38, 62, 118, 142, 166, 190, 214, 240, 300, 326, 350]; for (a = 0; a < 360; a += 1.5) { var c = Math.cos(a * D), n = Math.sin(a * D), r = 1 / Math.sqrt(c * c / 4761 + n * n / 7225) - 1.5 * gap; N.forEach(function (q) { var w = Math.min(Math.abs(a - q), 360 - Math.abs(a - q)) / (1 + 1.2 * gap); r -= (7 + 5 * gap) * Math.exp(-w * w); }); [90, 270].forEach(function (q) { var w = (a - q) / (1.4 + gap); r -= 14 * Math.exp(-w * w); }); d += (a ? 'L' : 'M') + (r * c).toFixed(1) + ',' + (-r * n).toFixed(1); }
    S('path', { d: d + 'Z', fill: '#8b8b8b' }, G);
    [-1, 1].forEach(function (k) { S('path', { d: 'M' + k * 2 + ',' + -16 * vent + ' C' + k * 8 * vent + ',' + -34 * vent + ' ' + k * 20 * vent + ',' + -36 * vent + ' ' + k * 21 * vent + ',' + -26 * vent + ' C' + k * 17 * vent + ',' + -12 * vent + ' ' + k * 13 * vent + ',' + 4 * vent + ' ' + k * 21 * vent + ',' + 26 * vent + ' C' + k * 17 * vent + ',' + 32 * vent + ' ' + k * 9 * vent + ',' + 20 * vent + ' ' + k * 5 * vent + ',' + 2 * vent + ' Z', fill: 'var(--scr)' }, G); }); return G;
  }
  function rNph() {
    var g = L.root; title('可治的痴呆别放过：脑室特别大、脑沟不宽，先想正常压力脑积水');
    panel(g, 20, 50, 420, 262, 'CT 对比（示意）'); [[92, 1, .25, '正常老人', '', ''], [230, 1.35, 1.7, '阿尔茨海默病', '脑沟宽，脑室跟着大', ''], [368, 1.9, .1, '正常压力脑积水', '脑室大得不成比例', 1]].forEach(function (r) { axialCT(g, r[0], 180, .82, r[1], r[2]); T(g, r[0], 276, r[3], { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: r[5] ? 'var(--lesion)' : null }); T(g, r[0], 295, r[4], { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' }); });
    panel(g, 452, 50, 256, 262); var hd = T(g, 468, 76, '', { 'font-size': 15, class: 't-b' }); S('line', { x1: 464, y1: 292, x2: 696, y2: 292, class: 'gnd' }, g); var dash = S('line', { x1: 464, y1: 301, x2: 696, y2: 301, class: 'gdash' }, g), man = W.side(g, 566, 292, .6, { nose: 1 }), mag = S('path', { d: 'M548,305 h42', stroke: 'var(--lesion)', 'stroke-width': 5, 'stroke-linecap': 'round' }, g), tp = T(g, 692, 112, '', { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' }), tp2 = T(g, 692, 131, '', { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' });
    panel(g, 20, 324, 688, 206); var tri = [['摇', '步态障碍', '起步难、小步、脚像被磁铁吸住；常最早出现', 'var(--org)'], ['傻', '认知障碍', '反应慢、记忆差，淡漠', 'var(--cn)'], ['湿', '尿失禁', '尿急，后来失禁', 'var(--stt)']];
    seq.tri = tri.map(function (s, i) { var y = 362 + i * 42, G = S('g', { opacity: .25 }, g); S('circle', { cx: 48, cy: y, r: 17, fill: s[3] }, G); T(G, 48, y + 6, s[0], { 'font-size': 17, 'text-anchor': 'middle', class: 't-b', fill: '#fff' }); T(G, 78, y + 5, s[1], { 'font-size': 15, class: 't-b' }); T(G, 150, y + 5, s[2], { 'font-size': 13, class: 't-mut' }); return G; });
    S('line', { x1: 448, y1: 342, x2: 448, y2: 462, stroke: 'var(--line)' }, g); bullets(g, 464, 362, ['脑脊液压力正常（p191）', '可在蛛网膜下腔出血后出现，也可找不到原因', '放液后步态好转 → 分流手术有希望'], 232, 13, 6); T(g, 36, 510, '记法：“摇、傻、湿”三联征 + 压力正常 + 脑室大 = 可以手术改善的痴呆', { 'font-size': 14, class: 't-b', fill: 'var(--acc)' });
    panel(g, 720, 50, 220, 480, '痴呆先筛可治病因', 'var(--acc)'); seq.list = [['甲状腺功能减退', '甲状腺功能'], ['维生素 B₁₂ 缺乏', '血清 B₁₂'], ['神经梅毒', '梅毒血清学'], ['慢性硬膜下血肿', '头颅 CT'], ['正常压力脑积水', '头颅 CT、MRI'], ['抑郁（假性痴呆）', '情绪量表'], ['药物', '抗胆碱能药、镇静药']].map(function (r, i) { var y = 106 + i * 59, G = S('g', { opacity: .3 }, g); S('circle', { cx: 744, cy: y - 5, r: 8, fill: 'none', stroke: 'var(--ok)', 'stroke-width': 2 }, G); S('path', { d: 'M740,' + (y - 5) + ' l3,4 l6,-7', fill: 'none', stroke: 'var(--ok)', 'stroke-width': 2 }, G); T(G, 760, y, r[0], { 'font-size': 14.5, class: 't-b' }); T(G, 760, y + 21, '查：' + r[1], { 'font-size': 13, class: 't-mut' }); return G; });
    var ph = 0, last = 0; seq.tick = function (t) {
      var after = (t % 14000) > 7000, dt = Math.max(0, t - last); last = t; ph += dt / (after ? 1150 : 1700); var F, B, amp = after ? 22 : 7; F = W.legCycle(ph, amp, after ? 52 : 10, 6, after ? -8 : 0, after ? 14 : 2); B = W.legCycle(ph + .5, amp, after ? 52 : 10, 6, after ? -8 : 0, after ? 14 : 2); if (!after) { F.h += 6; B.h += 6; F.k += 12; B.k += 12; }
      var sw = after ? 16 : 5; man({ lean: after ? 3 : 9, head: after ? 0 : 10, F: F, B: B, aF: { s: -sw * Math.cos(2 * Math.PI * ph) + 4, e: 18 }, aB: { s: sw * Math.cos(2 * Math.PI * ph) + 4, e: 18 } });
      dash.setAttribute('stroke-dashoffset', (ph * (after ? 118 : 34)).toFixed(1)); mag.setAttribute('opacity', after ? 0 : .8); hd.textContent = after ? '腰穿放液后：步子迈开了' : '放液前：磁性步态'; hd.setAttribute('fill', after ? 'var(--ok)' : 'var(--lesion)'); tp.textContent = after ? '步幅变大' : '步幅小'; tp2.textContent = after ? '转身变快' : '脚离不开地';
      seq.tri.forEach(function (o, i) { o.setAttribute('opacity', t > 500 + i * 900 ? 1 : .25); }); seq.list.forEach(function (o, i) { o.setAttribute('opacity', t > 1800 + i * 600 ? 1 : .3); });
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
    ad: '<h2>阿尔茨海默病</h2><ul><li>最常见的痴呆（占 60%～80%）；隐袭起病、持续进展，病程约 5～10 年</li><li>症状出现前 15～20 年，脑内已有 Aβ 沉积和 tau 过度磷酸化（p226）</li><li>病理：神经炎斑（老年斑，Aβ，细胞外）+ 神经原纤维缠结（tau，细胞内）</li><li>脑脊液：Aβ42 降低，总 tau 和磷酸化 tau 增高；MRI：双侧颞叶、海马萎缩</li></ul><div class="tw"><table><tr><th>阶段</th><th>抓手</th></tr><tr><td>轻度认知功能障碍</td><td>测验有减退，<b>不影响基本日常生活</b></td></tr><tr><td>轻度</td><td>近事记忆减退；迷路，不能临摹立体图</td></tr><tr><td>中度</td><td>失语、失用、失认，明显人格改变，家中找不到自己的房间</td></tr><tr><td>重度</td><td>言语丧失、卧床、括约肌障碍；死于感染、压疮</td></tr></table></div><div class="box tip"><b class="t">治疗</b>胆碱酯酶抑制剂：多奈哌齐、卡巴拉汀、加兰他敏；中重度用美金刚（NMDA 受体拮抗剂）。精神行为症状：西酞普兰、舍曲林；利培酮、奥氮平、喹硫平，低剂量起始。</div>',
    compare: TABLE + '<div class="box tip"><b class="t">口诀</b>AD 隐袭近记忆海马萎；VaD 阶梯卒中史；DLB 波动视幻觉加帕金森忌氟哌；FTLD 早期改性格。</div>',
    nph: '<h2>可治性痴呆</h2><ul><li><b>正常压力脑积水</b>：步态障碍 + 认知障碍 + 尿失禁；脑脊液压力正常；脑室扩大与脑沟不成比例；可继发于蛛网膜下腔出血（p191）；放液试验后步态好转者可行分流手术</li><li>甲减、维生素 B₁₂ 缺乏、神经梅毒、慢性硬膜下血肿、抑郁、药物</li></ul>',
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
