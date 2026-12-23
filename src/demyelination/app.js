(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'conduction', name: '脱髓鞘：跳跃式传导变慢、阻滞', short: '传导与病理', group: '多发性硬化', cap: 'MS 病理：白质为主、多发斑块、小静脉周围炎性浸润、髓鞘脱失而轴突相对保留（25.12 仁济）', tourMs: 13000 },
    { id: 'mri', name: 'MS 的 MRI：道森手指与时间、空间多发', short: 'MRI 与诊断', group: '多发性硬化', cap: '空间多发：脑室旁、皮层/近皮层、幕下、脊髓 ≥2 处；时间多发：新旧病灶并存或 CSF 寡克隆区带阳性', tourMs: 13000 },
    { id: 'signs', name: 'MS 的特征性表现', short: '特征表现', group: '多发性硬化', cap: '视神经炎、核间性眼肌麻痹、Lhermitte 征、Uhthoff 现象、Charcot 三主征', tourMs: 12000 },
    { id: 'course', name: 'MS 病程分型', short: '病程分型', group: '多发性硬化', cap: '80%～85% 起病为复发-缓解型；约半数在 10 年后转为继发进展型；原发进展型约 15%', tourMs: 10000 },
    { id: 'nmosd', name: 'MS 与视神经脊髓炎谱系疾病（NMOSD）', short: 'MS vs NMOSD', group: 'NMOSD 与其他', cap: 'AQP4 抗体阳性、脊髓病灶 ≥3 个椎体节段、顽固呃逆呕吐 → NMOSD；禁用 β-干扰素、芬戈莫德', tourMs: 12000 },
    { id: 'cpm', name: '脑桥中央髓鞘溶解症与 ADEM', short: 'CPM 与 ADEM', group: 'NMOSD 与其他', cap: 'CPM：低钠纠正过快 → 脑桥基底部对称脱髓鞘、四肢瘫；ADEM：感染/疫苗后单相病程', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '关于多发性硬化的病理，不正确的是', o: ['以白质受累为主', '多发性脱髓鞘斑块', '小静脉周围炎性细胞浸润', '轴突坏死为主要改变', '髓鞘脱失'], a: 3, why: 'MS 髓鞘崩解脱失而轴突相对保留（25.12 仁济原题）。', id: 'conduction', src: '25.12 仁济' },
    { q: 'MS 最常见的临床病程类型是', o: ['原发进展型', '继发进展型', '复发-缓解型', '进展复发型', '良性型'], a: 2, why: '80%～85% 的患者最初表现为复发缓解病程（表 15-1）。', id: 'course' },
    { q: '对 MS 诊断最有意义的脑脊液检查是', o: ['白细胞明显增多', '蛋白-细胞分离', '寡克隆区带阳性', '糖降低', '14-3-3 蛋白'], a: 2, why: '寡克隆区带是 IgG 鞘内合成的定性指标，欧美阳性率可达 90%，亚洲 60%～70%（p270）；可替代时间多发。', id: 'mri' },
    { q: '“道森手指”指 MS 病灶', o: ['位于皮层', '垂直于侧脑室排列的卵圆形病灶', '沿脊髓长节段分布', '基底节对称', '小脑齿状核'], a: 1, why: 'T2/FLAIR 上垂直于侧脑室体部的卵圆形高信号。', id: 'mri' },
    { q: '低头屈颈时自颈部沿脊柱向下放射的触电样感，称', o: ['Uhthoff 现象', 'Lhermitte 征', 'Romberg 征', 'Babinski 征', 'Kernig 征'], a: 1, why: '颈髓后索病变，多见于 MS。', id: 'signs' },
    { q: '洗热水澡后 MS 患者症状一过性加重，称为', o: ['Lhermitte 征', 'Uhthoff 现象', '反跳现象', '开-关现象', '剂末现象'], a: 1, why: '体温升高使脱髓鞘段传导阻滞。', id: 'signs' },
    { q: '青年人双侧核间性眼肌麻痹，最应考虑', o: ['脑干梗死', '多发性硬化', '重症肌无力', '糖尿病动眼神经麻痹', '甲亢眼病'], a: 1, why: '老年单侧 INO 多为梗死，青年双侧 INO 高度提示 MS。', id: 'signs' },
    { q: 'NMOSD 的特异性抗体是', o: ['AChR 抗体', 'AQP4-IgG', '抗 NMDAR 抗体', 'GQ1b 抗体', 'MOG 抗体'], a: 1, why: '靶向星形胶质细胞足突的水通道蛋白 4。', id: 'nmosd' },
    { q: 'NMOSD 脊髓 MRI 的典型表现是', o: ['短节段偏心病灶', '≥3 个连续椎体节段的长节段横贯性病灶', '无病灶', '仅后索受累', '脊髓萎缩'], a: 1, why: '长节段（多 ≥3 个椎体节段）、横贯性，多在脊髓中央；MS 是短节段、偏侧的病灶（表 15-3）。', id: 'nmosd' },
    { q: 'NMOSD 预防复发应避免使用', o: ['利妥昔单抗', '硫唑嘌呤', 'β-干扰素', '吗替麦考酚酯', '小剂量激素'], a: 2, why: 'β-干扰素、芬戈莫德可加重 NMOSD。', id: 'nmosd' },
    { q: '顽固性呃逆、恶心、呕吐，伴视神经炎，提示', o: ['MS', 'NMOSD 极后区综合征', 'Wallenberg 综合征', '偏头痛', '胃肠炎'], a: 1, id: 'nmosd', why: '延髓极后区（area postrema）受累。' },
    { q: 'MS 急性复发期首选', o: ['β-干扰素', '大剂量甲泼尼龙冲击', '芬戈莫德', '血浆置换', '对症治疗即可'], a: 1, why: '500–1000 mg/d × 3–5 d 后口服渐减；激素无效可血浆置换。', id: 'course' },
    { q: '脑桥中央髓鞘溶解症最常见的诱因是', o: ['高血压', '低钠血症纠正过快', '低钾血症', '高血糖', '感染'], a: 1, why: '纠正低钠要慢：每小时血钠升高不超过 1 mmol/L，24 h 不超过 10 mmol/L（p282）；还见于慢性酒精中毒晚期和严重全身性疾病。', id: 'cpm' },
    { q: '儿童接种疫苗 2 周后急性发热、意识障碍、多灶神经缺损，单相病程，最可能是', o: ['MS', 'ADEM', 'NMOSD', '病毒性脑膜炎', 'GBS'], a: 1, id: 'cpm', why: 'ADEM：脑病 + 多灶性，大剂量激素冲击。' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ conduction: rCond, mri: rMri, signs: rSigns, course: rCourse, nmosd: rNmo, cpm: rCpm })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  /* ---------- 传导 ---------- */
  function axon(g, y, plaque) {
    S('line', { x1: 60, y1: y, x2: 900, y2: y, class: 'axon' }, g);
    var nodes = [];
    for (var i = 0; i < 8; i++) {
      var x = 70 + i * 104, inP = plaque && (i === 3 || i === 4);
      nodes.push(x);
      S('rect', { x: x + 8, y: y - 22, width: 88, height: 16, rx: 8, class: inP ? 'my lost' : 'my' }, g);
      S('rect', { x: x + 8, y: y + 6, width: 88, height: 16, rx: 8, class: inP ? 'my lost' : 'my' }, g);
    }
    nodes.push(70 + 8 * 104);
    return nodes;
  }
  function rCond() {
    var g = L.root;
    T(g, 24, 36, '有髓纤维：动作电位在郎飞结间“跳跃”', { 'font-size': 18, class: 't-b' });
    T(g, 60, 96, '正常髓鞘', { 'font-size': 15, class: 't-b', fill: 'var(--ok)' });
    var n1 = axon(g, 140, false);
    T(g, 60, 246, 'MS 斑块：髓鞘脱失，轴突仍在', { 'font-size': 15, class: 't-b', fill: 'var(--lesion)' });
    var n2 = axon(g, 290, true);
    S('rect', { x: 382, y: 256, width: 210, height: 68, rx: 14, class: 'plq' }, g);
    // 小静脉 + 炎性细胞
    S('path', { d: 'M420,350 C450,340 520,340 560,352', fill: 'none', stroke: '#6b4aa8', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
    [[430, 336], [455, 330], [500, 330], [530, 334], [548, 344], [470, 362], [515, 364]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4.5, fill: 'var(--org)' }, g); });
    T(g, 576, 360, '小静脉周围炎性细胞浸润', { 'font-size': 12.5, fill: 'var(--org)' });
    seq.p1 = S('circle', { r: 10, class: 'ap' }, g); seq.p2 = S('circle', { r: 10, class: 'ap' }, g);
    seq.t1 = T(g, 896, 146, '', { 'font-size': 13, class: 't-b', fill: 'var(--ok)' });
    seq.t2 = T(g, 896, 296, '', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' });
    seq.heat = T(g, 640, 246, '', { 'font-size': 14, class: 't-b', fill: 'var(--org)' });
    var pts = ['病理：白质为主、多发脱髓鞘斑块、小静脉周围炎性细胞浸润、髓鞘崩解而轴突相对保留', '脱髓鞘段传导减慢（VEP 潜伏期延长）甚至阻滞 → 症状；髓鞘修复后可缓解', '体温升高时脱髓鞘段更易阻滞 → Uhthoff 现象（热浴后一过性加重）'];
    var y = 410; pts.forEach(function (s, i) { y = Sh.block(g, 40, y, '• ' + s, { size: 15, width: 880, attrs: i === 0 ? { class: 't-b' } : {} }) + 6; });
    function jump(nodes, u) { var k = Math.min(nodes.length - 1, Math.floor(u)), f = u - k; var a = nodes[k], b = nodes[Math.min(nodes.length - 1, k + 1)]; return a + (b - a) * Math.min(1, f * 3); }
    seq.tick = function (t) {
      var cyc = 4300, n = Math.floor(t / cyc), ph = t % cyc, hot = n % 3 === 2;
      seq.heat.textContent = hot ? '体温升高 → 斑块处传导阻滞' : '';
      var u1 = ph / 180; seq.p1.setAttribute('cx', jump(n1, Math.min(8, u1)).toFixed(1)); seq.p1.setAttribute('cy', 140); seq.p1.setAttribute('opacity', u1 < 8.6 ? 1 : 0);
      seq.t1.textContent = u1 >= 8 ? '到达：快' : '';
      // 斑块段（结 3→5）连续缓慢传导
      var x2, op = 1;
      if (ph < 3 * 180) x2 = jump(n2, ph / 180);
      else if (ph < 3 * 180 + 1900) { var f = (ph - 540) / 1900; x2 = n2[3] + (n2[5] - n2[3]) * f; if (hot && f > .45) { x2 = n2[3] + (n2[5] - n2[3]) * .45; op = Math.max(0, 1 - (f - .45) * 4); } }
      else { if (hot) { x2 = n2[3] + (n2[5] - n2[3]) * .45; op = 0; } else x2 = jump(n2, 5 + (ph - 2440) / 180); }
      seq.p2.setAttribute('cx', Math.min(902, x2).toFixed(1)); seq.p2.setAttribute('cy', 290); seq.p2.setAttribute('opacity', op);
      seq.t2.textContent = !hot && ph > 2440 + 3 * 180 ? '到达：慢' : hot && ph > 1600 ? '阻滞' : '';
    };
  }
  /* ---------- MRI ---------- */
  function rMri() {
    var g = L.root;
    T(g, 24, 36, 'T2/FLAIR 矢状位示意', { 'font-size': 18, class: 't-b' });
    S('ellipse', { cx: 270, cy: 270, rx: 236, ry: 196, fill: '#111' }, g);
    S('path', { d: 'M60,280 C56,150 160,90 270,90 C390,90 480,150 480,250 C480,300 456,330 420,336 C380,350 330,350 300,346 C240,350 160,352 110,336 C76,324 60,306 60,280 Z', fill: '#7d7d7d' }, g);
    S('path', { d: 'M150,236 C170,180 260,160 340,180 C380,192 392,222 370,236 C320,224 250,220 190,246 C170,256 148,252 150,236 Z', fill: '#e8e8e8', opacity: .9 }, g);
    T(g, 230, 214, '侧脑室', { 'font-size': 12, fill: '#333' });
    S('ellipse', { cx: 380, cy: 392, rx: 66, ry: 40, fill: '#7d7d7d' }, g);
    S('path', { d: 'M296,340 C298,390 302,430 306,470 L334,470 C334,430 336,390 340,346 Z', fill: '#7d7d7d' }, g);
    var L1 = [
      { x: 190, y: 196, a: -60, t: 0, k: 0 }, { x: 236, y: 180, a: -80, t: 0, k: 0 }, { x: 300, y: 176, a: -100, t: 0, k: 0 }, { x: 350, y: 186, a: -120, t: 1, k: 0 },
      { x: 120, y: 160, a: -30, t: 1, k: 1 }, { x: 400, y: 110, a: 0, t: 2, k: 1 },
      { x: 360, y: 396, a: 0, t: 2, k: 2 }, { x: 318, y: 446, a: 90, t: 2, k: 3 }
    ];
    seq.les = L1.map(function (l) {
      var G = S('g', { opacity: 0, transform: 'translate(' + l.x + ',' + l.y + ') rotate(' + l.a + ')' }, g);
      S('ellipse', { cx: 0, cy: 0, rx: 16, ry: 8, fill: '#f4f4f4' }, G);
      var ring = S('ellipse', { cx: 0, cy: 0, rx: 18, ry: 10, fill: 'none', stroke: 'var(--sym)', 'stroke-width': 2.4, opacity: 0 }, G);
      return { g: G, ring: ring, t: l.t, k: l.k };
    });
    T(g, 330, 494, '颈髓', { 'font-size': 12, class: 't-mut' });
    var D = ['脑室旁（道森手指）', '皮层/近皮层', '幕下（脑干、小脑）', '脊髓'];
    T(g, 540, 70, '空间多发（DIS）：≥2 个部位', { 'font-size': 16, class: 't-b' });
    seq.dis = D.map(function (d, i) { var G = S('g', { opacity: .35 }, g); T(G, 560, 102 + i * 30, '✓ ' + d, { 'font-size': 15 }); return G; });
    T(g, 540, 248, '时间多发（DIT）', { 'font-size': 16, class: 't-b' });
    seq.dit = T(g, 560, 278, '', { 'font-size': 14.5, fill: 'var(--sym)' });
    Sh.block(g, 560, 304, '再次发作；或新发 T2 病灶；或强化（新）与不强化（旧）病灶并存；CSF 寡克隆区带阳性可替代', { size: 13.5, width: 370, attrs: { class: 't-mut' } });
    // OB 电泳
    T(g, 540, 400, 'CSF 寡克隆区带（OB）', { 'font-size': 15, class: 't-b' });
    S('rect', { x: 560, y: 414, width: 60, height: 100, rx: 6, class: 'gel' }, g); S('rect', { x: 640, y: 414, width: 60, height: 100, rx: 6, class: 'gel' }, g);
    seq.bands = [436, 450, 461, 474, 488].map(function (y) { return S('rect', { x: 566, y: y, width: 48, height: 4, rx: 2, fill: '#3cd17a', opacity: 0 }, g); });
    T(g, 590, 530, '脑脊液', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, 670, 530, '血清', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    Sh.block(g, 720, 440, 'CSF 有、血清无 → 鞘内合成 IgG（阳性率：欧美约 90%，亚洲 60%～70%）', { size: 13.5, width: 220 });
    seq.tick = function (t) {
      var stage = t < 3500 ? 0 : t < 7000 ? 1 : 2;
      seq.les.forEach(function (l) {
        var on = l.t <= stage; if (on && !l.__on) { l.__on = 1; Sh.fade(l.g, 1, 500); }
        l.ring.setAttribute('opacity', on && l.t === stage && stage > 0 ? (.6 + .4 * Math.sin(t / 200)).toFixed(2) : 0);
        if (on) seq.dis[l.k].setAttribute('opacity', 1);
      });
      seq.dit.textContent = stage === 0 ? '首次发作' : '第 ' + (stage + 1) + ' 次发作：黄圈 = 强化的新病灶';
      seq.bands.forEach(function (b, i) { b.setAttribute('opacity', t > 8500 + i * 250 ? .9 : 0); });
    };
  }
  /* ---------- 表现 ---------- */
  function eyePair(g, x, y) {
    var E = [];
    [-60, 60].forEach(function (dx) { S('ellipse', { cx: x + dx, cy: y, rx: 44, ry: 26, class: 'scl' }, g); var ir = S('circle', { cx: x + dx, cy: y, r: 17, class: 'irisw' }, g); var pu = S('circle', { cx: x + dx, cy: y, r: 6, fill: '#0b0b0b' }, g); E.push({ ir: ir, pu: pu, x: x + dx }); });
    return E;
  }
  function rSigns() {
    var g = L.root;
    var P = [['核间性眼肌麻痹（INO）', '向右看：左眼不能内收、右眼外展时眼震 → 左侧内侧纵束（MLF）病变；双侧 INO 提示 MS'], ['视神经炎', '单眼视力急性下降 + 眼球转动痛，中心暗点；常为首发'], ['Lhermitte 征', '低头屈颈时，触电样感自颈部沿脊柱向下放射（颈髓后索）'], ['Uhthoff 现象', '体温升高、洗热水澡、运动后症状一过性加重']];
    P.forEach(function (p, i) { var x = 20 + (i % 2) * 470, y = 50 + Math.floor(i / 2) * 236; S('rect', { x: x, y: y, width: 450, height: 222, rx: 12, class: 'pc' }, g); T(g, x + 16, y + 28, p[0], { 'font-size': 16, class: 't-b', fill: 'var(--acc)' }); Sh.block(g, x + 16, y + 172, p[1], { size: 13.5, width: 420 }); });
    seq.eyes = eyePair(g, 245, 130);
    T(g, 185, 172, '左眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, 305, 172, '右眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    seq.gaze = T(g, 400, 136, '', { 'font-size': 14, class: 't-b' });
    // 视神经炎
    S('ellipse', { cx: 600, cy: 140, rx: 66, ry: 48, class: 'vfb' }, g); S('ellipse', { cx: 760, cy: 140, rx: 66, ry: 48, class: 'vfb' }, g);
    seq.cs = S('circle', { cx: 760, cy: 140, r: 0, fill: '#262626', opacity: .85 }, g);
    T(g, 600, 204, '左眼视野', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, 760, 204, '右眼：中心暗点', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    // Lhermitte
    var lc = S('clipPath', { id: 'lhclip' }, g); S('rect', { x: 26, y: 316, width: 438, height: 128 }, lc); var lg = S('g', { 'clip-path': 'url(#lhclip)' }, g), lman = window.Walker.side(lg, 170, 574, .82, { nose: 1 });
    seq.lh = function (b) { lman({ lean: 2, head: 52 * b, F: { h: 0, k: 0, a: 0 }, B: { h: 0, k: 0, a: 0 }, aF: { s: 6, e: 14 }, aB: { s: -4, e: 14 } }); };
    seq.spine = S('path', { d: 'M165,356 C160,376 163,400 163,442', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .55 }, lg); seq.bolt = [0, 1, 2].map(function () { return S('path', { fill: 'none', stroke: '#f2b400', 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, lg); }); seq.lhT = T(g, 250, 372, '', { 'font-size': 14.5, class: 't-b' }); seq.lhT2 = T(g, 250, 396, '', { 'font-size': 13, class: 't-mut' });
    // Uhthoff
    S('rect', { x: 600, y: 320, width: 18, height: 110, rx: 9, class: 'pc' }, g);
    seq.therm = S('rect', { x: 604, y: 420, width: 10, height: 0, rx: 5, fill: 'var(--lesion)' }, g);
    seq.temp = T(g, 630, 380, '', { 'font-size': 16, class: 't-b' });
    seq.sym = T(g, 760, 380, '', { 'font-size': 15, class: 't-b', fill: 'var(--lesion)' });
    T(g, 480, 530, 'Charcot 三主征：眼震 + 意向性震颤 + 吟诗样语言（小脑/脑干）', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.tick = function (t) {
      var ph = (t % 4000) / 4000, look = ph > .15 && ph < .85;
      var dxL = look ? 0 : 0, dxR = look ? 20 : 0, ny = look ? 4 * Math.sin(t / 45) : 0;
      // 向右看：右眼外展 + 眼震，左眼不能内收
      seq.eyes[0].ir.setAttribute('cx', seq.eyes[0].x + dxL); seq.eyes[0].pu.setAttribute('cx', seq.eyes[0].x + dxL);
      seq.eyes[1].ir.setAttribute('cx', (seq.eyes[1].x + dxR + ny).toFixed(1)); seq.eyes[1].pu.setAttribute('cx', (seq.eyes[1].x + dxR + ny).toFixed(1));
      seq.gaze.textContent = look ? '→ 向右看' : '';
      seq.cs.setAttribute('r', (20 + 8 * Math.sin(t / 700)).toFixed(1));
      var fl = (t % 3000) / 3000, bend = fl > .2 && fl < .75 ? Math.min(1, (fl - .2) / .15) : 0;
      seq.lh(bend); seq.bolt.forEach(function (b, k) { var q = (t / 700 + k / 3) % 1, yy = 350 + 84 * q; b.setAttribute('d', 'M' + 152 + ',' + yy.toFixed(1) + ' l9,9 l-8,3 l10,12'); b.setAttribute('opacity', bend >= 1 ? (1 - q * .6).toFixed(2) : 0); }); seq.lhT.textContent = bend >= 1 ? '低头：像过电一样往下窜' : '抬头：没感觉'; seq.lhT.setAttribute('fill', bend >= 1 ? 'var(--lesion)' : 'var(--mut)'); seq.lhT2.textContent = bend >= 1 ? '脱髓鞘的颈髓后索一牵就放电' : '';
      var h = Math.min(1, (t % 6000) / 4000);
      seq.therm.setAttribute('height', (100 * h).toFixed(1)); seq.therm.setAttribute('y', (420 - 100 * h).toFixed(1));
      seq.temp.textContent = (36.5 + 2.2 * h).toFixed(1) + ' ℃';
      seq.sym.textContent = h > .6 ? '视物模糊、无力加重' : '';
    };
  }
  /* ---------- 病程 ---------- */
  function rCourse() {
    var g = L.root;
    T(g, 24, 36, '残疾程度随时间变化', { 'font-size': 18, class: 't-b' });
    var C = [['复发-缓解型（RRMS，80%～85%）', 'var(--acc)', [[0, 0], [8, 0], [10, 55], [16, 10], [30, 10], [32, 70], [40, 25], [56, 25], [58, 80], [66, 35], [80, 35]]], ['继发进展型（SPMS，约半数 RRMS 在约 10 年后转入）', 'var(--org)', [[0, 0], [8, 0], [10, 50], [16, 12], [30, 12], [32, 60], [40, 30], [50, 40], [80, 120]]], ['原发进展型（PPMS，约 15%）', 'var(--lesion)', [[0, 0], [80, 120]]]];
    seq.c = C.map(function (c, i) {
      var y0 = 80 + i * 150, G = S('g', null, g);
      T(G, 40, y0, c[0], { 'font-size': 15, class: 't-b', fill: c[1] });
      S('line', { x1: 40, y1: y0 + 120, x2: 600, y2: y0 + 120, stroke: 'var(--mut)' }, G); S('line', { x1: 40, y1: y0 + 10, x2: 40, y2: y0 + 120, stroke: 'var(--mut)' }, G);
      var d = c[2].map(function (p, k) { return (k ? 'L' : 'M') + (40 + p[0] * 7) + ',' + (y0 + 120 - p[1] * .85); }).join(' ');
      var path = S('path', { d: d, fill: 'none', stroke: c[1], 'stroke-width': 3 }, G);
      var len = path.getTotalLength(); path.setAttribute('stroke-dasharray', len); path.setAttribute('stroke-dashoffset', len);
      return { p: path, len: len };
    });
    T(g, 600, 520, '时间 →', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    var pts = ['复发：急性发作，持续 ≥24 h', '急性期首选大剂量甲泼尼龙冲击：1 g/d 静滴 3～5 天；无效或妊娠、哺乳期用 IVIg 或血浆置换', '缓解期：疾病修正治疗（DMT）——β-干扰素、特立氟胺、芬戈莫德、西尼莫德、奥法妥木单抗等', '目标：减少复发、延缓残疾进展'];
    var y = 110; pts.forEach(function (s, i) { y = Sh.block(g, 640, y, '• ' + s, { size: 14.5, width: 300, attrs: i === 1 ? { class: 't-b' } : {} }) + 10; });
    seq.tick = function (t) { seq.c.forEach(function (c, i) { var f = Math.max(0, Math.min(1, (t - 300 - i * 1500) / 3500)); c.p.setAttribute('stroke-dashoffset', (c.len * (1 - f)).toFixed(1)); }); };
  }
  /* ---------- NMOSD ---------- */
  function cord(g, x, label, from, to, color) {
    T(g, x + 30, 74, label, { 'font-size': 15, 'text-anchor': 'middle', class: 't-b', fill: color });
    for (var i = 0; i < 8; i++) { S('rect', { x: x - 30, y: 90 + i * 44, width: 26, height: 38, rx: 6, class: 'vb' }, g); T(g, x - 40, 114 + i * 44, 'C' + (i + 1), { 'font-size': 11, 'text-anchor': 'end', class: 't-mut' }); }
    S('rect', { x: x + 10, y: 86, width: 40, height: 356, rx: 18, class: 'cordp' }, g);
    var les = S('rect', { x: x + 16, y: 90 + from * 44, width: 28, height: 0, rx: 12, class: 'lesc' }, g);
    return { el: les, y0: 90 + from * 44, h: (to - from) * 44 };
  }
  function rNmo() {
    var g = L.root;
    T(g, 24, 36, '脊髓 MRI 矢状位：病灶有多长', { 'font-size': 18, class: 't-b' });
    seq.ms = cord(g, 90, 'MS', 2, 3.1, 'var(--acc)');
    seq.nm = cord(g, 270, 'NMOSD', 1.2, 6.3, 'var(--cn)');
    seq.lab1 = T(g, 140, 470, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    seq.lab2 = T(g, 300, 470, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--cn)' });
    T(g, 220, 500, '短节段、偏心  vs  ≥3 个椎体节段、中央灰质', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var rows = [['', 'MS', 'NMOSD'], ['抗体', 'AQP4 阴性', 'AQP4-IgG 阳性'], ['人群', '欧美多；中位 29 岁', '女 : 男（5～11）: 1'], ['视神经', '单侧、较轻', '双侧、重，可致盲'], ['脊髓', '短节段、偏侧', '长节段：多 ≥3 个椎体节段'], ['脑', '脑室旁、近皮层、幕下', '极后区：顽固呃逆、呕吐'], ['CSF OB', '欧美约 90%，亚洲 60%～70%', '很少检出'], ['预防复发', 'β-干扰素、芬戈莫德等', '硫唑嘌呤、吗替麦考酚酯、利妥昔单抗等']];
    seq.rows = rows.map(function (r, i) {
      var y = 70 + i * 54, G = S('g', { opacity: i ? 0 : 1 }, g);
      if (i) S('rect', { x: 430, y: y - 24, width: 510, height: 48, rx: 8, class: 'pc' }, G);
      T(G, 444, y + 4, r[0], { 'font-size': 13.5, class: 't-b' });
      Sh.block(G, 530, y + (i && r[1].length > 12 ? -4 : 4), r[1], { size: 13.5, width: 170, attrs: !i ? { class: 't-b', fill: 'var(--acc)' } : {} });
      Sh.block(G, 714, y + (i && r[2].length > 15 ? -4 : 4), r[2], { size: 13.5, width: 220, attrs: !i ? { class: 't-b', fill: 'var(--cn)' } : {} });
      return G;
    });
    T(g, 430, 500, '治 MS 的 β-干扰素、芬戈莫德可能加重 NMOSD，先查 AQP4 抗体再用药', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' });
    seq.tick = function (t) {
      var f = Math.min(1, t / 2500);
      [seq.ms, seq.nm].forEach(function (c) { c.el.setAttribute('height', (c.h * f).toFixed(1)); });
      var segs = Math.round(5.1 * f); seq.lab1.textContent = t > 2500 ? '约 1 个节段' : ''; seq.lab2.textContent = t > 600 ? '跨 ' + Math.max(1, segs) + ' 个节段' : '';
      fadeIn(seq.rows.slice(1), t, 2600, 800);
    };
  }
  /* ---------- CPM 与 ADEM ---------- */
  function rCpm() {
    var g = L.root;
    T(g, 24, 36, '低钠血症纠正太快 → 脑桥中央髓鞘溶解', { 'font-size': 18, class: 't-b' });
    var X0 = 60, Y0 = 300, W = 360, H = 200, sx = function (h) { return X0 + h / 48 * W; }, sy = function (na) { return Y0 - (na - 105) / 30 * H; };
    S('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, stroke: 'var(--mut)' }, g); S('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, stroke: 'var(--mut)' }, g);
    [0, 24, 48].forEach(function (h) { T(g, sx(h), Y0 + 18, h + ' h', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); });
    [110, 120, 130].forEach(function (n) { T(g, X0 - 8, sy(n) + 4, String(n), { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' }); });
    T(g, X0, Y0 - H - 10, '血钠 mmol/L', { 'font-size': 12, class: 't-mut' });
    seq.safe = S('path', { d: 'M' + sx(0) + ',' + sy(110) + ' L' + sx(24) + ',' + sy(118) + ' L' + sx(48) + ',' + sy(126), fill: 'none', stroke: 'var(--ok)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, g);
    seq.fast = S('path', { fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 3.4 }, g);
    T(g, sx(48) - 4, sy(114), '安全：24 h 不超过 10', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-b', fill: 'var(--ok)' });
    seq.fl = T(g, X0 + 12, sy(131), '', { 'font-size': 12.5, class: 't-b', fill: 'var(--lesion)' });
    // 脑桥
    var p = S('g', { transform: 'translate(560,190)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 110, ry: 88, fill: '#7d7d7d' }, p);
    S('ellipse', { cx: 0, cy: -60, rx: 34, ry: 14, fill: '#1a1a1a' }, p);
    seq.pl = S('path', { d: 'M-50,-6 C-40,-30 -14,-30 0,-12 C14,-30 40,-30 50,-6 C46,30 20,46 0,40 C-20,46 -46,30 -50,-6 Z', fill: '#f4f4f4', opacity: 0 }, p);
    T(g, 560, 300, 'T2：脑桥中央对称高信号（三叉戟/蝙蝠翼）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.cpmT = S('g', { opacity: 0 }, g);
    Sh.block(seq.cpmT, 690, 110, '假性延髓麻痹、中枢性四肢瘫、意识障碍，重者缄默；首位病因是慢性低钠快速纠正，其次酒精中毒。预防：缓慢纠正低钠。', { size: 14, width: 250 });
    var c2 = S('g', null, g);
    S('rect', { x: 24, y: 344, width: 916, height: 168, rx: 12, class: 'pc' }, c2);
    T(c2, 40, 372, '急性播散性脑脊髓炎（ADEM）', { 'font-size': 16, class: 't-b', fill: 'var(--acc)' });
    var y = 400; ['儿童和青壮年多见；感染（出疹性病毒）或疫苗接种后 1～2 周急性起病', '单相病程；多灶神经缺损 + 脑病（意识障碍、行为改变），常发热', 'MRI：白质与灰质（丘脑、基底节）多发大片不对称病灶', '治疗：大剂量糖皮质激素冲击；无效用 IVIg 或血浆置换'].forEach(function (s) { y = Sh.block(c2, 40, y, '• ' + s, { size: 14, width: 880 }) + 4; });
    seq.tick = function (t) {
      var f = Math.min(1, t / 3500), h = 48 * f, na = 110 + 22 * Math.min(1, h / 24) + 2 * Math.max(0, (h - 24) / 24);
      var d = 'M' + sx(0) + ',' + sy(110); for (var k = 1; k <= 20; k++) { var hh = h * k / 20, nn = 110 + 22 * Math.min(1, hh / 24) + 2 * Math.max(0, (hh - 24) / 24); d += ' L' + sx(hh).toFixed(1) + ',' + sy(nn).toFixed(1); }
      seq.fast.setAttribute('d', d);
      seq.fl.textContent = h > 12 ? '过快：24 h 升 22' : '';
      var o = Math.max(0, Math.min(1, (t - 4200) / 1500)); seq.pl.setAttribute('opacity', o.toFixed(2));
      if (t > 5000 && !seq.cpmT.__on) { seq.cpmT.__on = 1; Sh.fade(seq.cpmT, 1, 400); }
    };
  }
  var TABLE = '<h2>MS 与 NMOSD 鉴别</h2><p class="en">教材表 15-3，p275–276</p><div class="tw"><table><tr><th></th><th>MS</th><th>NMOSD</th></tr><tr><td>抗体、标志物</td><td>AQP4 阴性；脑脊液特异性寡克隆区带阳性（欧美约 90%，亚洲 60%～70%）</td><td><b>AQP4-IgG 阳性</b>；寡克隆区带很少检出</td></tr><tr><td>人群</td><td>北美、西欧、澳大利亚多发；女 : 男 = 2 : 1</td><td>东亚人群及黑种人多发；女 : 男 =（5～11）: 1</td></tr><tr><td>发病年龄</td><td>中位 29 岁；儿童和 50 岁以上少见</td><td>5～50 岁多见，中位 <b>39 岁</b></td></tr><tr><td>病程</td><td>复发缓解型或慢性进展型</td><td>复发型多见，较严重</td></tr><tr><td>症状</td><td>视神经炎、部分性脊髓炎、脑干或小脑症状、疲劳；Lhermitte 征、INO、Uhthoff 现象</td><td>视神经炎（重、可致盲）、长节段横贯性脊髓炎、<b>极后区综合征</b>（顽固呃逆、呕吐）、急性间脑综合征</td></tr><tr><td>脊髓 MRI</td><td><b>短节段</b>、偏侧、非横贯</td><td><b>长节段（多 ≥3 个椎体节段）</b>，颈段、颈胸段多，横贯，急性期肿胀、亮斑样强化</td></tr><tr><td>视神经 MRI</td><td>短节段或未见异常</td><td>病变长（超过视神经 1/2），后段或视交叉易受累</td></tr><tr><td>颅脑 MRI</td><td>脑室旁、近皮质圆形或类圆形，<b>直角脱髓鞘征</b>，急性期环形或开环强化</td><td>可无病变；极后区、第三和第四脑室、导水管、丘脑、下丘脑；弥漫、边界欠清</td></tr><tr><td>脑脊液</td><td>白细胞轻度增多（&lt;50%）；IgG 指数多<b>增高</b></td><td>白细胞增多常见（>70%）；IgG 指数多<b>正常</b></td></tr><tr><td>预防复发</td><td>β-干扰素、芬戈莫德等疾病修正治疗</td><td>硫唑嘌呤、吗替麦考酚酯、利妥昔单抗等免疫抑制剂和单抗；β-干扰素、芬戈莫德、那他珠单抗<b>可能加重，不推荐</b></td></tr></table></div>';
  var HTML = {
    conduction: '<h2>MS 病理</h2><ul><li>中枢神经系统白质为主</li><li>多发性脱髓鞘斑块</li><li>小静脉周围炎性细胞浸润</li><li>髓鞘崩解脱失，<b>轴突相对保留</b></li></ul><div class="box warn"><b class="t">25.12 仁济</b>关于 MS 病理不正确的是“轴突坏死”。</div>',
    mri: '<h2>MS 诊断</h2><ul><li>空间多发（DIS）：脑室旁、皮层/近皮层、幕下、脊髓中 ≥2 处</li><li>时间多发（DIT）：再次发作，或新发病灶，或强化与非强化病灶并存；CSF OB 阳性可替代</li><li>MRI：垂直于侧脑室的卵圆形病灶（道森手指）</li><li>VEP 潜伏期延长可发现亚临床视神经病灶</li></ul>',
    signs: '<h2>MS 特征表现</h2><ul><li>视神经炎：单眼视力下降 + 眼球转动痛</li><li>核间性眼肌麻痹：双侧 INO 高度提示 MS</li><li>Lhermitte 征：屈颈触电感（颈髓后索）</li><li>Uhthoff 现象：体温升高症状加重</li><li>Charcot 三主征：眼震、意向性震颤、吟诗样语言</li><li>痛性痉挛（强直性痉挛）</li></ul>',
    course: '<h2>病程与治疗</h2><ul><li>复发-缓解型最常见（80%～85%）；约半数在 10 年后转为继发进展型；原发进展型约 15%（表 15-1）</li><li>急性期：大剂量甲泼尼龙冲击（首选，大剂量、短疗程）；激素无效或妊娠、哺乳期用 IVIg 或血浆置换</li><li>缓解期：DMT（β-干扰素、特立氟胺、芬戈莫德等）</li></ul>',
    nmosd: TABLE,
    cpm: '<h2>CPM 与 ADEM</h2><div class="tw"><table><tr><th></th><th>CPM</th><th>ADEM</th></tr><tr><td>诱因</td><td>低钠纠正过快、酒精中毒</td><td>感染/疫苗后 1–2 周</td></tr><tr><td>人群</td><td>任何年龄，儿童也不少见</td><td>儿童和青壮年</td></tr><tr><td>表现</td><td>假性延髓麻痹、中枢性四肢瘫、意识障碍；MRI 蝙蝠翅样病灶</td><td>脑病 + 多灶缺损，单相</td></tr><tr><td>处理</td><td>预防：缓慢补钠</td><td>激素冲击 → IVIg/PE</td></tr></table></div>'
  };
  Sh.mount({
    title: '中枢神经系统脱髓鞘疾病',
    sub: '脱髓鞘为什么让传导变慢；MS 的 MRI、时空多发与特征表现；病程分型与治疗；MS 与 NMOSD 鉴别；CPM 与 ADEM',
    items: ITEMS, defaultId: 'conduction', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: TABLE, tableName: 'MS vs NMOSD'
  });
})();
