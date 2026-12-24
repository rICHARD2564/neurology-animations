(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'normal', name: '神经肌肉接头的正常传递', short: '正常传递', group: '接头', cap: '动作电位 → Ca²⁺ 内流 → ACh 释放 → 结合突触后 AChR → 肌肉收缩', tourMs: 11000 },
    { id: 'mg', name: '重症肌无力：突触后 AChR 被抗体破坏', short: '重症肌无力', group: '接头', cap: '眼外肌首发（上睑下垂、复视，瞳孔正常）；晨轻暮重、活动后加重', tourMs: 12000 },
    { id: 'neo', name: '新斯的明试验：抑制胆碱酯酶', short: '新斯的明试验', group: '接头', cap: '肌注甲硫酸新斯的明 1～1.5 mg（+ 阿托品 0.5 mg），观察 60 min，症状明显减轻为阳性', tourMs: 16000 },
    { id: 'lems', name: 'Lambert-Eaton 综合征：突触前钙通道受累', short: 'LEMS', group: '接头', cap: '小细胞肺癌；近端下肢无力；短暂用力后肌力反而增强', tourMs: 12500 },
    { id: 'rns', name: '重复神经电刺激：递减 vs 递增', short: '重复电刺激', group: '检查', cap: 'MG 低频递减 >10%–15%；LEMS 高频递增 >100%', tourMs: 12000 },
    { id: 'crisis', name: '危象：第 9 版分两类，旧版另有反拗危象', short: '危象', group: '危象', cap: '先保气道、机械通气；新斯的明试验区分肌无力危象与胆碱能危象', tourMs: 14000 },
    { id: 'osserman', name: 'MG 分型：Osserman（旧）与 MGFA（新）', short: '分型', group: '危象', cap: '25.12 仍考旧版 Osserman：Ⅰ眼肌型、ⅡA、ⅡB、Ⅲ急性进展、Ⅳ迟发重症、Ⅴ肌萎缩', tourMs: 10000 },
    { id: 'hypok', name: '低钾型周期性瘫痪', short: '低钾周期性瘫痪', group: '急性软瘫', cap: '青壮年男性，饱餐/运动后夜间发作，双下肢软瘫，无感觉障碍；血钾 <3.5', tourMs: 11000 },
    { id: 'gbs', name: '吉兰-巴雷综合征（GBS）', short: 'GBS', group: '急性软瘫', cap: '前驱感染 → 对称上升性弛缓性瘫 → 蛋白-细胞分离；IVIg 或血浆置换', tourMs: 14000 },
    { id: 'flaccid', name: '四大急性软瘫鉴别', short: '软瘫鉴别', group: '急性软瘫', cap: 'GBS、低钾周期性瘫痪、急性脊髓炎、重症肌无力', tourMs: 10000 }
  ];
  var QUIZ = [
    { q: '重症肌无力最常见的首发表现是', o: ['四肢近端无力', '眼外肌无力（上睑下垂、复视）', '吞咽困难', '呼吸困难', '肌萎缩'], a: 1, why: '眼外肌最常首发，常不对称；瞳孔不受累（25.12 临床 A1）。', id: 'mg', src: '25.12 临床 A1' },
    { q: '重症肌无力的病变部位是', o: ['突触前膜钙通道', '突触后膜乙酰胆碱受体', '运动神经元', '肌纤维本身', '周围神经髓鞘'], a: 1, why: 'AChR 抗体破坏突触后膜受体；LEMS 才是突触前 VGCC。', id: 'mg' },
    { q: '重复神经电刺激低频刺激波幅递减 >10%–15%，见于', o: ['Lambert-Eaton 综合征', '重症肌无力', '周期性瘫痪', '多发性肌炎', 'GBS'], a: 1, why: 'MG 低频递减；LEMS 高频递增 >100%。', id: 'rns' },
    { q: '应用新斯的明后症状加重，伴瞳孔缩小、多汗、流涎、肌束颤动，提示', o: ['肌无力危象', '胆碱能危象', '反拗危象', '病情好转', '低钾'], a: 1, why: '胆碱酯酶抑制剂过量 → 胆碱能危象：立即停药、阿托品、保持通气。', id: 'crisis' },
    { q: '重症肌无力患者应避免使用', o: ['溴吡斯的明', '庆大霉素等氨基糖苷类', '泼尼松', '免疫球蛋白', '他克莫司'], a: 1, why: '氨基糖苷类、喹诺酮、β 受体阻滞剂、镇静药、肌松药、镁剂等可加重神经肌肉传递障碍。', id: 'mg' },
    { q: 'Osserman 分型中，伴明显延髓肌受累但无危象的中度全身型是', o: ['Ⅰ型', 'ⅡA 型', 'ⅡB 型', 'Ⅲ型', 'Ⅳ型'], a: 2, why: 'Ⅰ 眼肌型、ⅡA 轻度全身无延髓肌、ⅡB 中度全身伴延髓肌、Ⅲ 急性进展、Ⅳ 迟发重症、Ⅴ 肌萎缩（25.12 临床原题）。', id: 'osserman', src: '25.12 临床原题' },
    { q: '31 岁男性，剧烈运动后夜间出现双下肢对称性无力，软瘫、无感觉障碍。最可能是', o: ['GBS', '低钾型周期性瘫痪', '急性脊髓炎', '重症肌无力', '多发性肌炎'], a: 1, why: '青壮年男性 + 运动/饱餐诱发 + 发作性对称软瘫 + 无感觉障碍 → 低钾型周期性瘫痪；查血钾、心电图、甲功（25.12 仁济 A2）。', id: 'hypok', src: '25.12 仁济 A2' },
    { q: 'GBS 一线治疗，错误的是', o: ['静脉注射免疫球蛋白', '血浆置换', '单用大剂量糖皮质激素', '监测肺活量，必要时机械通气', '早期康复'], a: 2, why: '单用糖皮质激素对 GBS 无明确疗效，不常规推荐。', id: 'gbs' },
    { q: 'GBS 脑脊液最典型的改变是', o: ['白细胞显著增高', '蛋白-细胞分离', '糖显著降低', '氯化物降低', '压力极度增高'], a: 1, why: '蛋白增高而细胞数正常；多数患者发病几天内蛋白正常，2～4 周内不同程度升高（p346）。', id: 'gbs' },
    { q: '眼外肌麻痹 + 共济失调 + 腱反射消失，抗 GQ1b 抗体阳性，是', o: ['Miller-Fisher 综合征', 'Wallenberg 综合征', '重症肌无力', 'Wernicke 脑病', '脑干脑炎'], a: 0, why: 'GBS 变异型 Miller-Fisher 三联征。', id: 'gbs' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ normal: rNmj, mg: rNmj, neo: rNmj, lems: rNmj, rns: rRns, crisis: rCrisis, osserman: rOss, hypok: rHypoK, gbs: rGbs, flaccid: rFlac })[id](id); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  /* ---------- 接头 ---------- */
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { return Sh.ease(cl(x)); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  var EPP = { normal: function () { return 1; }, mg: function (n) { return [.66, .58, .5, .43, .37, .33, .3, .28, .27, .26][n]; }, lems: function (n) { return [.24, .28, .34, .42, .52, .61, .69, .76, .81, .85][n]; } }, TH = .46;
  /* ---------- 突触：末梢、肌膜皱褶、囊泡用有体积的画法 ---------- */
  function plTerminal(g, d, o) {   // 神经末梢：半透明胞质，内有线粒体和微管
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, c = o.c || mx('var(--cortex)', 72, 'var(--pan)'), q = A.solid(g, d, c, { ao: o.ao || 26, aoo: .5, rim: 4, sw: 1.8 });
    (o.mito || []).forEach(function (m) { var G = S('g', { transform: 'translate(' + m[0] + ',' + m[1] + ') rotate(' + m[2] + ')', opacity: .9 }, q.inner), p = A.solid(G, 'M-15,-8 H15 C24,-8 24,8 15,8 H-15 C-24,8 -24,-8 -15,-8 Z', mx('#c47f5e', 60, 'var(--pan)'), { ao: 6, rim: 1.4, sw: 1 }); A.line(p.inner, 'M-17,-7 V3 M-10,7 V-3 M-3,-7 V3 M4,7 V-3 M11,-7 V3 M17,7 V-3', mx('#c47f5e', 36, DK), 3, .8); A.line(p.inner, 'M-17,-7 V3 M-10,7 V-3 M-3,-7 V3 M4,7 V-3 M11,-7 V3 M17,7 V-3', mx('#e0a883', 60, 'var(--pan)'), 1.3, .9); });
    if (o.tub) A.line(q.inner, o.tub, mx(c, 58, DK), 1.3, .5); return q;
  }
  function plMuscle(g, d, y0, y1, x0, x1) {   // 肌纤维：皱褶边缘 + 纵行肌原纤维的横纹
    var A = window.Atlas, mx = A.mx, DK = A.DK, c = mx('var(--musc)', 76, 'var(--pan)'), q = A.solid(g, d, c, { ao: 18, aoo: .55, rim: 3.4, sw: 2 }), s = '', t = '', y, x; for (y = y0; y < y1; y += 9) s += 'M' + x0 + ',' + y + ' H' + x1 + ' '; for (x = x0 + 5; x < x1; x += 11) t += 'M' + x + ',' + (y0 - 4) + ' V' + y1 + ' ';
    A.line(q.inner, s, mx(c, 60, DK), 1.1, .42); A.line(q.inner, t, mx(c, 66, DK), 3.4, .16); return q;
  }
  function plVesicle(G, x, y, r, c) { var A = window.Atlas; S('circle', { cx: x, cy: y, r: r, fill: A.grad(c), stroke: A.mx(c, 50, A.DK), 'stroke-width': 1.2, class: 'flat' }, G); S('ellipse', { cx: x - r * .3, cy: y - r * .4, rx: r * .32, ry: r * .2, fill: '#fff', 'fill-opacity': .4, class: 'flat' }, G); }
  function rNmj(id) {
    var g = L.root, mg = id === 'mg', neo = id === 'neo', lems = id === 'lems', ill = mg || neo;
    T(g, 24, 34, { normal: '正常：一次冲动释放的 ACh 远远够用', mg: '重症肌无力：受体少了，连续用力就掉到阈值以下', neo: '新斯的明：不让 ACh 被剪断，剩下的受体够用了', lems: 'LEMS：钙通道被抗体堵住，放不出 ACh，越用反而越有力' }[id], { 'font-size': 18, class: 't-b' });
    S('rect', { x: 20, y: 50, width: 574, height: 354, rx: 12, class: 'pc' }, g);
    // 肌细胞与皱褶
    var dep = ill ? 30 : 64, gap = ill ? 12 : 0, y0 = 246 + gap, d = 'M30,' + (y0 + 14) + ' L92,' + (y0 + 14) + ' C102,' + (y0 + 14) + ' 100,' + y0 + ' 110,' + y0, i, cr = [];
    for (i = 0; i < 6; i++) { var x = 110 + i * 66; cr.push(x); d += ' L' + (x + 44) + ',' + y0 + (i < 5 ? ' C' + (x + 52) + ',' + y0 + ' ' + (x + 48) + ',' + (y0 + 16) + ' ' + (x + 49) + ',' + (y0 + dep - 8) + ' C' + (x + 50) + ',' + (y0 + dep + 4) + ' ' + (x + 60) + ',' + (y0 + dep + 4) + ' ' + (x + 61) + ',' + (y0 + dep - 8) + ' C' + (x + 62) + ',' + (y0 + 16) + ' ' + (x + 58) + ',' + y0 + ' ' + (x + 66) + ',' + y0 : ''); }
    d += ' C494,' + y0 + ' 492,' + (y0 + 14) + ' 502,' + (y0 + 14) + ' L584,' + (y0 + 14) + ' L584,394 L30,394 Z'; plMuscle(g, d, y0 + 24, 392, 34, 584); T(g, 44, 384, '肌细胞', { 'font-size': 13.5, class: 't-b halo' });
    var sar = S('g', null, g), dz = ''; for (i = 0; i <= 26; i++) dz += 'M' + (-156 + i * 12) + ',-13 V13 '; S('rect', { x: -162, y: -15, width: 324, height: 30, rx: 8, class: 'myo' }, sar); S('path', { d: dz, class: 'zl' }, sar);
    // 神经末梢
    plTerminal(g, 'M286,52 C286,92 126,78 126,138 C126,186 146,196 190,196 L406,196 C450,196 470,186 470,138 C470,78 324,92 324,52 Z', { mito: [[172, 128, -34], [426, 128, 32], [262, 112, 8]], tub: 'M298,54 C298,92 284,104 262,124 M305,54 V126 M312,54 C312,92 328,104 350,124' }); T(g, 140, 86, '运动神经末梢', { 'font-size': 13.5, class: 't-b', 'text-anchor': 'middle' });
    var VG = [186, 298, 410].map(function (vx) { S('rect', { x: vx - 10, y: 184, width: 7, height: 24, rx: 3, class: 'vgcc' }, g); S('rect', { x: vx + 3, y: 184, width: 7, height: 24, rx: 3, class: 'vgcc' }, g); return vx; });
    var ves = [[214, 172], [244, 180], [270, 172], [326, 172], [352, 180], [380, 172], [230, 146], [366, 146], [298, 150], [268, 138], [328, 138]].map(function (p) { var G = S('g', { transform: 'translate(' + p[0] + ',' + p[1] + ')' }, g); plVesicle(G, 0, 0, 11.5, '#4f9f77'); [[-4, -3], [4, -3], [0, 4]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: 2.2, class: 'ach' }, G); }); return G; });
    // 受体：每个嵴 3 个
    var rec = []; cr.forEach(function (cx, k) { [7, 22, 37].forEach(function (o, j) { var lost = ill && (k * 3 + j) % 3 !== 0, G = S('g', { transform: 'translate(' + (cx + o) + ',' + (y0 - 2) + ')' }, g), p = S('path', { d: 'M-5,-10 L-3.4,-2 L-3.4,9 M5,-10 L3.4,-2 L3.4,9', class: 'rec' + (lost ? ' lost' : '') }, G); if (lost && (k * 3 + j) % 3 === 1) S('path', { d: 'M0,-12 v-8 m0,0 l-6,-7 m6,7 l6,-7', class: 'ab' }, G); rec.push({ p: p, lost: lost, x: cx + o, y: y0 - 8 }); }); });
    if (lems) [186, 410].forEach(function (vx) { S('path', { d: 'M' + vx + ',212 v10 m0,0 l-7,8 m7,-8 l7,8', class: 'ab' }, g); });
    // 胆碱酯酶
    var AC = S('g', { opacity: neo ? .35 : 1 }, g); [1, 3].forEach(function (k) { window.Atlas.icon(AC, cr[k] + 55, y0 - 2, 'cut', 15); });
    if (neo) [1, 3].forEach(function (k) { S('path', { d: 'M' + (cr[k] + 46) + ',' + (y0 - 11) + ' l18,18 m0,-18 l-18,18', class: 'xx' }, g); });
    var LB = function (x1, y1, x2, y2, s, c) { S('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: 'lead' }, g); T(g, x2 + 3, y2 + 4.5, s, { 'font-size': 13, class: 't-b', fill: c || null }); };
    LB(424, 200, 486, 178, lems ? '钙通道被堵' : 'Ca²⁺ 通道', lems ? 'var(--lesion)' : 'var(--stt)'); LB(cr[5] + 42, y0 - 6, 500, y0 - 24, ill ? 'AChR 少了' : 'ACh 受体', ill ? 'var(--lesion)' : null);
    T(g, cr[3] + 55, y0 + dep + 26, neo ? '胆碱酯酶被抑制' : '胆碱酯酶', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b halo', fill: neo ? 'var(--lesion)' : 'var(--sym)' });
    if (ill) T(g, 44, 232, '间隙加宽', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' }); if (ill) T(g, 160, y0 + dep + 26, '皱褶变浅、变少', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b halo', fill: 'var(--lesion)' });
    var ap = S('circle', { r: 9, class: 'ap' }, g), aT = T(g, 334, 68, '动作电位', { 'font-size': 13, class: 't-b halo', fill: 'var(--sym)' }), ca = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function () { return S('circle', { r: 3, fill: '#5ea3ff', opacity: 0 }, g); });
    var ach = []; for (i = 0; i < 27; i++) ach.push(S('circle', { r: 3.4, class: 'ach', opacity: 0 }, g)); var cont = T(g, 562, 384, '', { 'font-size': 14.5, 'text-anchor': 'end', class: 't-b halo' });
    // 终板电位
    S('rect', { x: 20, y: 414, width: 574, height: 116, rx: 12, class: 'pc' }, g); T(g, 34, 440, '每次刺激的', { 'font-size': 13, class: 't-b' }); T(g, 34, 458, '终板电位', { 'font-size': 13, class: 't-b' }); var Y1 = 518, HH = 62, thy = Y1 - TH * HH;
    S('line', { x1: 120, y1: thy, x2: 582, y2: thy, class: 'thr' }, g); T(g, 34, thy + 9, '收缩阈值', { 'font-size': 12.5, fill: 'var(--lesion)', class: 't-b' }); S('line', { x1: 120, y1: Y1, x2: 582, y2: Y1, stroke: 'var(--mut)' }, g);
    var sp = []; for (i = 0; i < 10; i++) sp.push({ a: S('path', { class: 'epp' }, g), n: T(g, 143 + i * 46, 436, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' }), x: 143 + i * 46 });
    // 右：病人
    S('rect', { x: 606, y: 50, width: 334, height: 226, rx: 12, class: 'pc' }, g); var cid = 'nmjclip', cp = S('clipPath', { id: cid }, g); S('rect', { x: 612, y: 84, width: 322, height: 186, rx: 8 }, cp); var hold = S('g', { 'clip-path': 'url(#' + cid + ')' }, g);
    var bd = lems ? Body.create(hold, { x: 636, y: 86, s: .39 }) : Body.create(hold, { x: 581, y: 78, s: 1.6 }); [].slice.call(bd.g.querySelectorAll('text')).forEach(function (e) { if (/^[左右]$/.test(e.textContent)) e.remove(); });
    var hd = T(g, 622, 76, '', { 'font-size': 14.5, class: 't-b' });
    if (lems) { bd.set('lmn', ['legR', 'legL'], .9, 0); bullets(g, 750, 112, ['下肢近端先无力，再到上肢', '口干、便秘等自主神经症状', '腱反射减弱', '眼外肌少受累'], 180, 13, 7); }
    var rows = { normal: ['动作电位到达，钙通道开放，Ca²⁺ 流入', '囊泡释放 ACh，结合后膜受体', '终板电位远高于阈值 → 每次都收缩', '胆碱酯酶立刻水解 ACh，准备下一次'], mg: ['AChR 抗体：全身型 >85%、眼肌型约 60%；阴性者约 40% 可检出 MuSK 抗体', '受体被阻断、内化、补体破坏', '连续活动后终板电位掉到阈值以下 → 病态疲劳，晨轻暮重', '80% 以上胸腺增生，10%～20% 合并胸腺瘤'], neo: ['成人肌注甲硫酸新斯的明 1～1.5 mg，同时注射阿托品 0.5 mg', '选最明显的肌群，每 10 分钟记录一次，共 60 分钟', '症状明显减轻为阳性（p359）', '长期对症用药：口服溴吡斯的明'], lems: ['抗电压门控钙通道抗体，病在突触前膜', '短暂用力后 Ca²⁺ 累积，释放增多，肌力反而增强', '约 2/3 伴发肿瘤，其中 80% 以上是小细胞肺癌', '高频刺激波幅递增 >100%'] }[id];
    S('rect', { x: 606, y: 286, width: 334, height: 244, rx: 12, class: 'pc' }, g); var yy = 314; rows.forEach(function (s, k) { S('circle', { cx: 628, cy: yy - 5, r: 10, fill: 'var(--acc)' }, g); T(g, 628, yy - .5, String(k + 1), { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b t-w' }); yy = Sh.block(g, 646, yy, s, { size: 13.5, width: 284 }) + 14; });
    var CY = 1150, TR = 10;   // 10 次一组
    seq.tick = function (t) {
      var n = Math.floor(t / CY) % (TR + 2), ph = (t % CY) / CY, rest = n >= TR, prog = cl((t % 24000) / 15000), amp = rest ? 0 : neo ? lerp(EPP.mg(Math.min(9, n)), .72, ease(prog * 1.5)) : EPP[id](n), ok = amp > TH;
      ap.setAttribute('opacity', !rest && ph < .2 ? 1 : 0); ap.setAttribute('cx', 305); ap.setAttribute('cy', (54 + 90 * cl(ph / .2)).toFixed(1)); aT.setAttribute('opacity', !rest && ph < .25 ? 1 : .35);
      ca.forEach(function (c, k) { var w = k % 3, blocked = lems && w !== 1, f = cl((ph - .14) / .2); c.setAttribute('opacity', rest || blocked || ph < .14 || ph > .5 ? 0 : 1); c.setAttribute('cx', VG[w] + (k - 4) * 1.4 * f); c.setAttribute('cy', (220 - (40 + (k * 5) % 16) * f).toFixed(1)); });
      var rel = lems ? .3 + .7 * (rest ? 0 : amp) : 1, cnt = Math.round(27 * rel), bound = 0; ves.forEach(function (v, k) { var on = !rest && ph > .26 && ph < .42 && k < 6 && k < 6 * rel + .5; v.setAttribute('opacity', on ? .35 : 1); });
      ach.forEach(function (a, k) { var r = rec[(k * 5) % 18], x0 = [214, 244, 270, 326, 352, 380][k % 6], f = cl((ph - .3 - (k % 5) * .015) / .24), hold1 = neo ? 1 : .84, o = rest || k >= cnt || ph < .3 ? 0 : ph > hold1 ? 0 : 1; if (r.lost && f >= 1 && ph > .66 && !neo) o *= .15; a.setAttribute('cx', lerp(x0, r.x + ((k * 7) % 5 - 2), f).toFixed(1)); a.setAttribute('cy', lerp(204, r.y, f).toFixed(1)); a.setAttribute('opacity', o); });
      rec.forEach(function (r, k) { var on = !r.lost && !rest && ph > .55 && ph < (neo ? 1 : .86) && (!lems || k < 18 * rel); r.p.setAttribute('class', 'rec' + (r.lost ? ' lost' : on ? ' on' : '')); });
      var sh = !rest && ok && ph > .58 ? Math.sin(cl((ph - .58) / .4) * Math.PI) : 0; sar.setAttribute('transform', 'translate(290,368) scale(' + (1 - .24 * sh).toFixed(3) + ',' + (1 + .2 * sh).toFixed(3) + ')'); cont.textContent = rest ? '休息一下' : ph > .58 ? (ok ? '→ 收缩' : '→ 传递失败') : ''; cont.setAttribute('fill', rest ? 'var(--mut)' : ok ? 'var(--ok)' : 'var(--lesion)');
      sp.forEach(function (s, k) { var show = !rest && (k < n || (k === n && ph > .5)), v = show ? (neo ? (k === n ? amp : (s.v || amp)) : EPP[id](k)) : 0; if (k === n && ph > .5) s.v = amp; if (rest) { show = true; v = neo ? (s.v || .7) : EPP[id](k); } var h = v * HH, good = v > TH; s.a.setAttribute('d', show ? 'M' + (s.x - 17) + ',' + Y1 + ' C' + (s.x - 11) + ',' + Y1 + ' ' + (s.x - 9) + ',' + (Y1 - h) + ' ' + (s.x - 3) + ',' + (Y1 - h) + ' C' + (s.x + 6) + ',' + (Y1 - h) + ' ' + (s.x + 8) + ',' + Y1 + ' ' + (s.x + 19) + ',' + Y1 : 'M0,0'); s.a.setAttribute('style', 'stroke:' + (good ? 'var(--ok)' : 'var(--lesion)') + ';fill:' + (good ? 'var(--ok)' : 'var(--lesion)')); s.n.textContent = show ? (good ? '✓' : '✕') : ''; s.n.setAttribute('fill', good ? 'var(--ok)' : 'var(--lesion)'); });
      if (!lems) { var pt = id === 'normal' ? 0 : mg ? (rest ? .3 : .12 + .62 * cl(n / 7)) : lerp(.72, .06, ease(prog * 1.3)), bl = (t % 3300) < 130 ? 1 : 0; bd.eye('R', { ptosis: pt, close: bl }); bd.eye('L', { ptosis: mg || neo ? pt * .62 : pt, close: bl }); bd.pose({ browUp: ill ? cl(pt * 1.3) : 0 }); }
      hd.textContent = id === 'normal' ? '眼睑有力' : mg ? (rest ? '休息后好一点' : '一直向上看：眼睑越来越低') : neo ? '注射后 ' + Math.round(prog * 60) + ' 分钟' : '肌力 ' + (rest ? '回落' : ok ? '变强' : '很弱'); hd.setAttribute('fill', id === 'normal' || (neo && prog > .4) ? 'var(--ok)' : 'var(--lesion)');
    };
  }
  function bullets(g, x, y, list, w, size, gap) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13, width: w }) + (gap == null ? 5 : gap); }); return y; }
  /* ---------- RNS ---------- */
  function rRns() {
    var g = L.root;
    T(g, 30, 40, '重复神经电刺激（复合肌肉动作电位波幅）', { 'font-size': 17, class: 't-b' });
    var panels = [['重症肌无力', '低频 2～5 Hz：第 4 或 5 波较第 1 波递减 >10%～15%', [1, .88, .8, .74, .72, .73, .74, .75, .75]], ['Lambert-Eaton', '高频刺激或运动后：CMAP 递增 >100%', [.3, .38, .48, .58, .68, .76, .84, .9, .95]]];
    seq.bars = panels.map(function (p, j) {
      var x0 = 40 + j * 460, G = S('g', null, g);
      S('rect', { x: x0, y: 70, width: 420, height: 330, rx: 12, class: 'pc' }, G);
      T(G, x0 + 20, 100, p[0], { 'font-size': 17, class: 't-b', fill: j ? 'var(--stt)' : 'var(--acc)' });
      T(G, x0 + 20, 124, p[1], { 'font-size': 13.5 });
      S('line', { x1: x0 + 30, y1: 330, x2: x0 + 400, y2: 330, stroke: 'var(--line)' }, G);
      var bars = p[2].map(function (v, i) { return { el: S('path', { class: 'cmap' }, G), x: x0 + 40 + i * 42, v: v }; });
      bars.env = S('path', { fill: 'none', stroke: j ? 'var(--stt)' : 'var(--acc)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4', opacity: .8 }, G);
      bars.pct = T(G, x0 + 400, 158, '', { 'font-size': 15, 'text-anchor': 'end', class: 't-b', fill: j ? 'var(--stt)' : 'var(--acc)' });
      return bars;
    });
    T(g, 40, 440, 'MG：突触后受体少 → 连续刺激时 ACh 释放量下降，越来越多的终板达不到阈值 → 递减', { 'font-size': 14 });
    T(g, 40, 470, 'LEMS：突触前释放少 → 高频刺激使 Ca²⁺ 累积 → 释放增多 → 递增（与“越动越好”一致）', { 'font-size': 14 });
    T(g, 40, 500, '单纤维肌电图 jitter 增宽最敏感；MG 还查 AChR 抗体、胸部 CT（胸腺）', { 'font-size': 13.5, class: 't-mut' });
    seq.tick = function (t) {
      var k = Math.floor((t % 6000) / 500);
      seq.bars.forEach(function (arr, j) {
        var env = '';
        arr.forEach(function (b, i) { var h = i <= k ? 150 * b.v : 0, y = 330; b.el.setAttribute('d', 'M' + b.x + ',' + y + ' l6,' + (-h) + ' l6,' + (h * 1.2) + ' l6,' + (-h * .2)); if (i <= k) env += (i ? 'L' : 'M') + (b.x + 6) + ',' + (y - h - 6); });
        arr.env.setAttribute('d', env);
        var last = arr[Math.min(k, 4 + j * 4)], first = arr[0];
        arr.pct.textContent = k >= (j ? 8 : 4) ? (j ? '递增 +' + Math.round((arr[8].v / first.v - 1) * 100) + '%' : '递减 −' + Math.round((1 - arr[4].v / first.v) * 100) + '%') : '';
      });
    };
  }
  /* ---------- 危象 ---------- */
  function rCrisis() {
    var g = L.root;
    T(g, 30, 40, '先保气道！再判断是哪一种危象', { 'font-size': 18, class: 't-b' });
    S('rect', { x: 60, y: 90, width: 840, height: 34, rx: 17, class: 'barbg' }, g);
    S('rect', { x: 60, y: 90, width: 280, height: 34, rx: 17, fill: 'var(--lesion)', opacity: .35 }, g);
    S('rect', { x: 340, y: 90, width: 280, height: 34, fill: 'var(--ok)', opacity: .35 }, g);
    S('rect', { x: 620, y: 90, width: 280, height: 34, rx: 17, fill: 'var(--cn)', opacity: .35 }, g);
    T(g, 200, 112, 'ACh 作用不足', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }); T(g, 480, 112, '合适', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }); T(g, 760, 112, 'ACh 过多', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    seq.pin = S('path', { class: 'pin' }, g);
    var cols = [['肌无力危象（最常见）', '抗胆碱酯酶药剂量不足（感染、停药诱发）', '新斯的明试验：症状改善', '加量胆碱酯酶抑制剂 + 机械通气 + IVIg/PE', 'var(--lesion)'], ['胆碱能危象', '抗胆碱酯酶药过量：瞳孔缩小、多汗、流涎、腹痛腹泻、肌束颤动', '新斯的明试验：症状加重', '立即停药 + 静注阿托品 + 机械通气', 'var(--cn)'], ['反拗危象（旧版分类）', '对药物不敏感，无胆碱能副作用', '新斯的明试验：无改善', '停用胆碱酯酶抑制剂 + 通气 + IVIg/PE/激素', 'var(--mut)']];
    var fy = 430;
    [['危象：呼吸肌无力', 30, 160], ['① 保气道：插管 + 机械通气', 222, 236], ['② 新斯的明试验', 490, 150]].forEach(function (f, i) {
      S('rect', { x: f[1], y: fy, width: f[2], height: 48, rx: 10, class: 'pc' }, g);
      T(g, f[1] + f[2] / 2, fy + 30, f[0], { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' });
      if (i) T(g, f[1] - 16, fy + 31, '→', { 'font-size': 18, 'text-anchor': 'middle', class: 't-mut' });
    });
    seq.outs = [['改善 → 肌无力危象', 'var(--lesion)'], ['加重 → 胆碱能危象', 'var(--cn)'], ['无变化 → 反拗危象（旧版）', 'var(--mut)']].map(function (o, i) {
      var y = fy - 4 + i * 28;
      S('path', { d: 'M640,' + (fy + 24) + ' L668,' + (y + 6), stroke: 'var(--line)', 'stroke-width': 1.5, fill: 'none' }, g);
      return T(g, 676, y + 11, o[0], { 'font-size': 14.5, fill: o[1], opacity: .4, class: 't-b' });
    });
    seq.cards = cols.map(function (c, i) { var x = 40 + i * 300, G = S('g', { opacity: .35 }, g); S('rect', { x: x, y: 150, width: 280, height: 250, rx: 12, class: 'pc' }, G); T(G, x + 16, 192, c[0], { 'font-size': 16, class: 't-b', fill: c[4] }); var y = Sh.block(G, x + 16, 226, c[1], { size: 13.5, width: 250 }); y = Sh.block(G, x + 16, y + 14, c[2], { size: 14, width: 250, attrs: { class: 't-b' } }); Sh.block(G, x + 16, y + 14, '处理：' + c[3], { size: 13.5, width: 250, attrs: { class: 't-mut' } }); sFace(G, x + 236, 358, i); return G; });
    function sFace(G, fx, fy2, k) {   // 看瞳孔、汗、口水
      Sh.headBase(G, fx, fy2 - 6, 26, 34);
      [-1, 1].forEach(function (s) {
        var ex = fx + s * 11.6, ey = fy2 - 10; window.Atlas.eyeball(G, ex, ey, 7.6, s, { pupil: k === 1 ? .07 : .27 }); window.Atlas.brow(G, ex, ey - 9, 8, s);
        if (k === 0) S('path', { d: 'M' + (ex - 8.4) + ',' + (ey + .4) + ' C' + (ex - 5) + ',' + (ey - 6) + ' ' + (ex + 5) + ',' + (ey - 6) + ' ' + (ex + 8.4) + ',' + (ey + .4) + ' Q' + ex + ',' + (ey + 1.4) + ' ' + (ex - 8.4) + ',' + (ey + .4) + ' Z', fill: window.Atlas.mx('var(--skin)', 86, '#4a1c10'), stroke: '#22110c', 'stroke-width': 1, class: 'flat' }, G);
      });
      window.Atlas.lips(G, fx, fy2 + 13, 8);
      if (k === 1) { S('path', { d: 'M' + (fx + 7) + ',' + (fy2 + 15) + ' q2,9 0,13 M' + (fx - 31) + ',' + (fy2 - 16) + ' q-4,6 0,8 q4,-2 0,-8 M' + (fx + 31) + ',' + (fy2 - 18) + ' q-4,6 0,8 q4,-2 0,-8', fill: 'none', stroke: '#4aa3df', 'stroke-width': 2, 'stroke-linecap': 'round' }, G); }
      T(G, fx - 42, fy2 + 14, ['瞳孔正常', '瞳孔缩小、流涎、多汗', '瞳孔正常'][k], { 'font-size': 13, 'text-anchor': 'end', class: 't-b' });
    }
    seq.tick = function (t) { var i = Math.floor(t / 4500) % 3, pos = [150, 790, 260][i] + 20 * Math.sin(t / 300); seq.pin.setAttribute('d', 'M' + pos + ',82 l-10,-16 l20,0 Z'); seq.cards.forEach(function (c, j) { c.setAttribute('opacity', j === i ? 1 : .35); }); seq.outs.forEach(function (o, j) { o.setAttribute('opacity', j === i ? 1 : .4); }); };
  }
  function rOss() {
    var g = L.root;
    T(g, 30, 40, '成人 Osserman 分型（旧版，25.12 仍考）', { 'font-size': 18, class: 't-b' });
    var rows = [['Ⅰ', '单纯眼肌型', '只累及眼外肌，预后最好'], ['ⅡA', '轻度全身型', '四肢轻度受累，无延髓肌受累'], ['ⅡB', '中度全身型', '伴明显延髓肌受累（吞咽、构音），无危象'], ['Ⅲ', '急性进展型', '6 个月内急剧进展累及呼吸肌，易危象，常伴胸腺瘤'], ['Ⅳ', '迟发重症型', '病程 ≥2 年由 Ⅰ/Ⅱ 型进展而来'], ['Ⅴ', '肌萎缩型', '伴骨骼肌萎缩']];
    seq.rows = rows.map(function (r, i) { var y = 70 + i * 62, G = S('g', { opacity: 0 }, g); S('rect', { x: 30, y: y, width: 560, height: 54, rx: 10, class: 'pc' }, G); T(G, 60, y + 34, r[0], { 'font-size': 20, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' }); T(G, 96, y + 24, r[1], { 'font-size': 15, class: 't-b' }); T(G, 96, y + 44, r[2], { 'font-size': 13, class: 't-mut' }); return G; });
    T(g, 620, 90, 'MGFA（第 9 版新）', { 'font-size': 16, class: 't-b' });
    ['Ⅰ 单纯眼肌无力', 'Ⅱ 轻度全身（a 肢体为主 / b 口咽为主）', 'Ⅲ 中度全身', 'Ⅳ 重度全身', 'Ⅴ 需气管插管（危象）'].forEach(function (s, i) { T(g, 620, 130 + i * 34, s, { 'font-size': 14 }); });
    seq.tick = function (t) { seq.rows.forEach(function (r, i) { if (t > 200 + i * 900 && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
  }
  /* ---------- 低钾 ---------- */
  function rHypoK() {
    var g = L.root, b = Body.create(g, { x: 30, y: 60, s: .9 });
    T(g, 30, 40, '夜间睡眠中或晨起发作', { 'font-size': 16, class: 't-b' });
    S('rect', { x: 330, y: 70, width: 600, height: 180, rx: 12, class: 'ecgbg' }, g);
    T(g, 346, 94, '心电图（低钾）', { 'font-size': 13, class: 't-mut' });
    seq.ecg = S('path', { class: 'ecg' }, g);
    seq.k = T(g, 340, 300, '', { 'font-size': 26, class: 't-b' });
    var pts = ['20～40 岁男性多见；继发者可见于甲亢、肾小管酸中毒等（查甲功）', '诱因：疲劳、饱餐、寒冷、酗酒、精神刺激', '双下肢起病、对称弛缓性瘫，近端重；腱反射减弱', '神志清楚、无感觉障碍、大小便多正常', 'ECG：U 波、T 波低平、ST 压低、QT 延长', '治疗：10% 氯化钾或枸橼酸钾 40～50 mL 顿服，日总量 10 g；重者静滴'];
    var y = 340; pts.forEach(function (s) { y = Sh.block(g, 340, y, '• ' + s, { size: 14, width: 590 }) + 4; });
    seq.tick = function (t) {
      var f = Math.min(1, (t % 11000) / 6000), K = (4.2 - 1.9 * f).toFixed(1);
      seq.k.textContent = '血钾 ' + K + ' mmol/L'; seq.k.setAttribute('fill', K < 3.5 ? 'var(--lesion)' : 'var(--ok)');
      b.set('lmn', ['legR', 'legL'], f > .35 ? Math.min(1, (f - .35) * 2) : 0, 0); b.set('lmn', ['armR', 'armL'], f > .8 ? .4 : 0, 0);
      var d = '', u = f * 34, tw = 30 * (1 - f * .8);
      for (var x = 0; x <= 560; x += 2) { var p = (x % 140) / 140, v = 0; if (p > .12 && p < .16) v = -60; else if (p > .16 && p < .19) v = 20; else if (p > .3 && p < .45) v = -tw * Math.sin((p - .3) / .15 * Math.PI); else if (p > .5 && p < .62) v = -u * Math.sin((p - .5) / .12 * Math.PI); d += (x ? 'L' : 'M') + (350 + x) + ',' + (180 + v).toFixed(1); }
      seq.ecg.setAttribute('d', d);
    };
  }
  /* ---------- GBS ---------- */
  function rGbs() {
    var g = L.root, b = Body.create(g, { x: 20, y: 56, s: .9 });
    T(g, 30, 40, '发病前 4 周内常有腹泻（空肠弯曲菌）、呼吸道感染或接种疫苗', { 'font-size': 15, class: 't-b' });
    seq.day = T(g, 300, 90, '', { 'font-size': 18, class: 't-b', fill: 'var(--acc)' });
    S('path', { d: 'M290,470 L290,140 m-9,16 l9,-16 l9,16', stroke: 'var(--mut)', 'stroke-width': 2.4, fill: 'none' }, g);
    T(g, 280, 480, '上升性', { 'font-size': 12.5, class: 't-mut', 'text-anchor': 'middle' });
    seq.steps = [['双下肢无力', 0], ['躯干', .3], ['双上肢', .45], ['双侧周围性面瘫', .7], ['呼吸肌 → 插管', .86]].map(function (s, i) {
      var y = 420 - i * 66, G = S('g', { opacity: .3 }, g);
      S('rect', { x: 306, y: y, width: 210, height: 48, rx: 10, class: 'pc' }, G);
      var at = { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' }; if (i === 4) at.fill = 'var(--lesion)'; T(G, 411, y + 30, s[0], at);
      return { g: G, th: s[1] };
    });
    var G = S('g', { transform: 'translate(560,70)' }, g);
    S('rect', { x: 0, y: 0, width: 370, height: 200, rx: 12, class: 'pc' }, G);
    T(G, 16, 26, '脑脊液：蛋白-细胞分离（2～4 周蛋白升高）', { 'font-size': 13.5, class: 't-b' });
    seq.prot = S('rect', { x: 60, y: 170, width: 70, height: 0, fill: 'var(--org)' }, G); seq.cell = S('rect', { x: 220, y: 170, width: 70, height: 0, fill: 'var(--stt)' }, G);
    S('line', { x1: 40, y1: 120, x2: 330, y2: 120, class: 'thr' }, G); T(G, 330, 114, '正常上限', { 'font-size': 11, 'text-anchor': 'end', class: 't-mut' });
    T(G, 95, 190, '蛋白', { 'font-size': 13, 'text-anchor': 'middle' }); T(G, 255, 190, '白细胞', { 'font-size': 13, 'text-anchor': 'middle' });
    var pts = ['四肢对称、上升性弛缓性瘫，2 周内达峰（≤4 周）', '腱反射减弱或消失；手套-袜套样感觉异常（轻）', '脑神经：双侧周围性面瘫最常见', '最主要死因：呼吸肌麻痹 → 监测肺活量', '电生理：运动传导速度减慢、F 波异常', '治疗：IVIg（0.4 g/kg·d × 5 d）或血浆置换；单用激素无效'];
    var y = 300; pts.forEach(function (s) { y = Sh.block(g, 560, y, '• ' + s, { size: 13.5, width: 370 }) + 3; });
    seq.tick = function (t) {
      var f = Math.min(1, (t % 14000) / 10000), day = Math.round(f * 14);
      seq.day.textContent = '发病第 ' + day + ' 天';
      seq.steps.forEach(function (s) { s.g.setAttribute('opacity', f >= s.th ? 1 : .3); });
      b.set('lmn', ['legR', 'legL'], Math.min(1, f * 3), 0); b.set('lmn', ['trunkR', 'trunkL'], Math.max(0, Math.min(.8, (f - .3) * 2.5)), 0); b.set('lmn', ['armR', 'armL'], Math.max(0, Math.min(1, (f - .45) * 2.5)), 0);
      b.set('pt', ['handR', 'handL', 'footR', 'footL'], .7, 0);
      var fo = f > .7; if (fo !== seq.faceOn) { seq.faceOn = fo; b.face('R', fo ? 'peri' : null, true); b.face('L', fo ? 'peri' : null, true); }
      var w = Math.min(1, f * 1.3);
      seq.prot.setAttribute('height', 130 * w); seq.prot.setAttribute('y', 170 - 130 * w); seq.cell.setAttribute('height', 30); seq.cell.setAttribute('y', 140);
    };
  }
  function rFlac() {
    var g = L.root; T(g, 24, 34, '四种急性软瘫：先看感觉和大小便，再看反射', { 'font-size': 18, class: 't-b' });
    var C = [
      { t: 'GBS', c: 'var(--acc)', r: [['诱因', '4 周内腹泻、上感或疫苗'], ['瘫痪', '对称，由下向上，数天到 2 周'], ['感觉', '手套-袜套样，较轻'], ['反射', '减弱或消失'], ['二便', '多正常'], ['关键', '脑脊液蛋白-细胞分离'], ['治疗', 'IVIg 或血浆置换']], f: function (b) { b.set('lmn', ['armR', 'armL', 'legR', 'legL'], .95, 0); b.set('pt', ['handR', 'handL', 'footR', 'footL'], 1, 0); b.face('R', 'peri', true); b.face('L', 'peri', true); } },
      { t: '低钾型周期性瘫痪', c: 'var(--sym)', r: [['诱因', '饱餐、剧烈运动，夜间发作'], ['瘫痪', '双下肢起，近端重'], ['感觉', '正常'], ['反射', '减弱或消失'], ['二便', '正常'], ['关键', '血钾 <3.5，心电图 U 波'], ['治疗', '口服补钾；查甲状腺功能']], f: function (b) { b.set('lmn', ['legR', 'legL'], 1, 0); b.set('lmn', ['armR', 'armL'], .4, 0); } },
      { t: '急性脊髓炎', c: 'var(--stt)', r: [['诱因', '感染或疫苗后，数小时到数天'], ['瘫痪', '截瘫，先软后硬'], ['感觉', '有平面，平面下全部消失'], ['反射', '休克期消失，以后亢进'], ['二便', '尿潴留，早期就有'], ['关键', '脊髓 MRI'], ['治疗', '甲泼尼龙冲击']], f: function (b) { b.set('lmn', ['legR', 'legL'], 1, 0); ['R', 'L'].forEach(function (s) { b.band('pt', s, 208, 280); b.band('deep', s, 208, 280); }); b.set('pt', ['legR', 'legL', 'saddleR', 'saddleL'], .8, 0); } },
      { t: '重症肌无力', c: 'var(--cn)', r: [['诱因', '感染、手术、停药'], ['瘫痪', '眼外肌先，晨轻暮重'], ['感觉', '正常'], ['反射', '通常正常'], ['二便', '正常'], ['关键', '新斯的明试验、低频递减'], ['治疗', '溴吡斯的明 + 免疫治疗']], f: function (b) { b.eye('R', { ptosis: .7 }); b.eye('L', { ptosis: .35 }); b.set('lmn', ['armR', 'armL'], .35, 0); } }
    ];
    seq.cols = C.map(function (c, i) {
      var x = 20 + i * 232, G = S('g', null, g); var rc = S('rect', { x: x, y: 50, width: 224, height: 480, rx: 12, class: 'pc' }, G); T(G, x + 112, 77, c.t, { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      var b = Body.create(G, { x: x + 112 - 120 * .4, y: 86, s: .4 }); [].slice.call(b.g.querySelectorAll('text')).forEach(function (e) { if (/^[左右]$/.test(e.textContent)) e.remove(); }); c.f(b);
      if (i === 2) { S('line', { x1: x + 40, y1: 86 + 208 * .4, x2: x + 74, y2: 86 + 208 * .4, stroke: 'var(--stt)', 'stroke-width': 1.6 }, G); T(G, x + 12, 86 + 208 * .4 - 5, '感觉平面', { 'font-size': 12, class: 't-b', fill: 'var(--stt)' }); S('path', { d: 'M' + (x + 156) + ',196 q-6,-9 0,-16 q6,7 0,16 Z', fill: '#4aa3df' }, G); T(G, x + 164, 194, '尿潴留', { 'font-size': 12, class: 't-b', fill: '#4aa3df' }); }
      if (i === 0) T(G, x + 160, 266, '手足麻', { 'font-size': 12, class: 't-b', fill: 'var(--stt)' }); if (i === 3) T(G, x + 142, 114, '上睑下垂', { 'font-size': 12, class: 't-b', fill: 'var(--lesion)' });
      var hot = c.r.map(function (r, k) { var y = 304 + k * 32, H = S('g', null, G), h = S('rect', { x: x + 6, y: y - 19, width: 212, height: 29, rx: 6, class: 'hotrow', opacity: 0 }, H); T(H, x + 14, y, r[0], { 'font-size': 12.5, class: 't-mut' }); T(H, x + 46, y, r[1], { 'font-size': 13, class: k === 5 ? 't-b' : '' }); return h; }); return { hot: hot, b: b, i: i };
    });
    seq.tick = function (t) { var k = Math.floor(t / 1400) % 7, lift = Math.max(0, Math.sin(t / 900)); seq.cols.forEach(function (c) { c.hot.forEach(function (h, j) { h.setAttribute('opacity', j === k ? 1 : 0); }); if (c.i === 3) { c.b.eye('R', { ptosis: .45 + .35 * lift }); c.b.eye('L', { ptosis: .15 + .3 * lift }); } }); };
  }
  var HTML = {
    normal: '<h2>神经肌肉接头的正常传递</h2><ol><li>动作电位到达神经末梢</li><li>电压门控 Ca²⁺ 通道开放，Ca²⁺ 内流</li><li>囊泡释放乙酰胆碱（ACh）</li><li>ACh 结合突触后 AChR → 终板电位 → 肌肉收缩</li><li>胆碱酯酶水解 ACh</li></ol>',
    mg: '<h2>重症肌无力</h2><p class="en">AChR 抗体破坏突触后膜受体</p><ul><li>两个发病高峰：20～40 岁女性多见；40～60 岁男性多见，多合并胸腺瘤</li><li>眼外肌首发（上睑下垂、复视），<b>瞳孔正常</b></li><li>波动性无力：晨轻暮重、活动后加重、休息或用药后缓解；无感觉障碍，腱反射正常</li><li>检查：疲劳试验、新斯的明试验、RNS 低频递减、AChR 抗体、胸部 CT</li><li>治疗：溴吡斯的明；激素（初期可一过性加重）、免疫抑制剂；胸腺瘤 → 胸腺切除</li></ul><div class="box warn"><b class="t">禁用药</b>氨基糖苷类、喹诺酮、多黏菌素、四环素、β 受体阻滞剂、奎宁、镇静安眠药、肌松药、镁剂。</div>',
    neo: '<h2>新斯的明试验</h2><p>成人一次性肌注甲硫酸新斯的明 1～1.5 mg，同时注射阿托品 0.5 mg 防副作用；选肌无力最明显的肌群，每 10 分钟记录一次，持续 60 分钟，症状明显减轻为阳性（p359）。对症长期用药首选口服溴吡斯的明。</p>',
    lems: '<h2>Lambert-Eaton 肌无力综合征</h2><ul><li>突触前膜电压门控钙通道（VGCC）抗体</li><li>约 66.6% 伴发肿瘤，其中 80% 以上为小细胞肺癌；多见于中年，男 : 女约 5 : 1</li><li>三主征：近端肌无力（下肢首发、由下而上）、自主神经障碍（口干等）、腱反射减弱</li><li>短暂用力后肌力反而增强</li><li>RNS 高频刺激波幅递增 &gt;100%</li></ul>',
    rns: '<h2>重复神经电刺激</h2><div class="tw"><table><tr><th></th><th>重症肌无力</th><th>LEMS</th></tr><tr><td>病变</td><td>突触后 AChR</td><td>突触前 VGCC</td></tr><tr><td>RNS</td><td>低频（2～5 Hz）递减 &gt;10%～15%；高频递减 &gt;30%</td><td>低频衰减；高频刺激或运动后递增 &gt;100%</td></tr><tr><td>活动后</td><td>加重</td><td>短暂用力后增强</td></tr><tr><td>伴随</td><td>胸腺增生/胸腺瘤</td><td>小细胞肺癌</td></tr></table></div><p>依据第 9 版 p359 与表 25-5（LEMS 和重症肌无力的鉴别诊断，p413）。</p>',
    crisis: '<h2>重症肌无力危象</h2><p>第 9 版教材只列<b>肌无力危象</b>和<b>胆碱能危象</b>两类（p359）；“反拗危象”是旧版教材的分类，答“几类危象”时以两类为准。</p><div class="tw"><table><tr><th></th><th>原因</th><th>新斯的明试验</th><th>处理</th></tr><tr><td>肌无力危象</td><td>剂量不足</td><td>改善</td><td>加量 + 通气 + IVIg/PE</td></tr><tr><td>胆碱能危象</td><td>过量（M 样 + N 样）</td><td>加重</td><td>停药 + 阿托品 + 通气</td></tr><tr><td>反拗危象</td><td>不敏感</td><td>无改善</td><td>停药 + 通气 + IVIg/PE/激素</td></tr></table></div><div class="box warn"><b class="t">第一步</b>无论哪种危象，首要都是保持气道通畅、机械通气。</div>',
    osserman: '<h2>重症肌无力分型</h2><p class="en">第 9 版改用 MGFA，但 2024-01 简答和 25.12 选择仍考 Osserman</p><div class="tw"><table><tr><th>Osserman</th><th>特点</th></tr><tr><td>Ⅰ</td><td>单纯眼肌型</td></tr><tr><td>ⅡA</td><td>轻度全身型，无延髓肌受累</td></tr><tr><td>ⅡB</td><td>中度全身型，伴明显延髓肌受累，无危象</td></tr><tr><td>Ⅲ</td><td>急性进展型（6 个月内，易危象，常伴胸腺瘤）</td></tr><tr><td>Ⅳ</td><td>迟发重症型（≥2 年进展而来）</td></tr><tr><td>Ⅴ</td><td>肌萎缩型</td></tr></table></div>',
    hypok: '<h2>低钾型周期性瘫痪</h2><ul><li>20～40 岁男性多见；可继发于甲亢、肾小管酸中毒等</li><li>疲劳、饱餐、寒冷、酗酒、精神刺激诱发，夜间睡眠或清晨起床时发作</li><li>双下肢起、对称弛缓性瘫，近端重；神志清楚，无感觉障碍</li><li>血钾 &lt;3.5 mmol/L；ECG：U 波、T 波低平、ST 压低、QT 延长</li><li>发作期：10% 氯化钾或枸橼酸钾 40～50 mL 顿服，24 h 内再分次口服，日总量 10 g；重者静滴氯化钾</li><li>发作频繁者间期口服钾盐；无效用碳酸酐酶抑制剂（乙酰唑胺）（p363）</li></ul>',
    gbs: '<h2>吉兰-巴雷综合征（AIDP）</h2><ul><li>前驱：发病前 <b>4 周内</b>常有呼吸道或胃肠道感染（空肠弯曲菌）、疫苗接种史（p345）</li><li>对称上升性弛缓性瘫，2 周内达峰；腱反射减弱/消失；感觉障碍轻</li><li>双侧周围性面瘫最常见；呼吸肌麻痹是主要死因</li><li>CSF 蛋白-细胞分离（2～4 周蛋白升高）；MCV 减慢、F 波异常</li><li>IVIg 或血浆置换；<b>指南不推荐糖皮质激素</b>；呼吸衰竭时及早气管插管、机械通气</li><li>Miller-Fisher：眼外肌麻痹 + 共济失调 + 腱反射消失，抗 GQ1b</li></ul>',
    flaccid: '<h2>四大急性软瘫鉴别</h2><div class="tw"><table><tr><th></th><th>GBS</th><th>低钾</th><th>急性脊髓炎</th><th>MG</th></tr><tr><td>诱因</td><td>4 周内腹泻、上感、疫苗</td><td>饱餐、剧烈运动，夜间</td><td>感染、疫苗后</td><td>感染、手术、停药</td></tr><tr><td>瘫痪</td><td>对称、上升性</td><td>双下肢起，近端重</td><td>截瘫，先软后硬</td><td>眼外肌先，晨轻暮重</td></tr><tr><td>感觉</td><td>手套-袜套样，轻</td><td>正常</td><td><b>有平面</b></td><td>正常</td></tr><tr><td>反射</td><td>减弱或消失</td><td>减弱或消失</td><td>休克期消失 → 亢进</td><td>通常正常</td></tr><tr><td>二便</td><td>多正常</td><td>正常</td><td><b>早期尿潴留</b></td><td>正常</td></tr><tr><td>关键检查</td><td>蛋白-细胞分离</td><td>血钾 &lt;3.5、U 波</td><td>脊髓 MRI</td><td>新斯的明试验、低频递减</td></tr><tr><td>治疗</td><td>IVIg 或血浆置换</td><td>补钾，查甲功</td><td>甲泼尼龙冲击</td><td>溴吡斯的明 + 免疫治疗</td></tr></table></div><div class="box tip"><b class="t">两步分</b>有感觉平面和尿潴留 → 脊髓炎；没有感觉障碍 → 低钾或重症肌无力（看波动和眼肌）；末梢轻度感觉障碍 + 反射消失 → GBS。</div>'
  };
  Sh.mount({
    title: '神经肌肉接头病与急性软瘫',
    sub: '乙酰胆碱在接头怎样传递：重症肌无力、LEMS 卡在哪；新斯的明试验、重复电刺激、两类危象；低钾周期性瘫痪、GBS 与四大软瘫鉴别',
    items: ITEMS, defaultId: 'mg', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.crisis + HTML.rns; }, tableName: '危象与 RNS'
  });
})();
