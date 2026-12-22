(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'normal', name: '神经肌肉接头的正常传递', short: '正常传递', group: '接头', cap: '动作电位 → Ca²⁺ 内流 → ACh 释放 → 结合突触后 AChR → 肌肉收缩', tourMs: 10000 },
    { id: 'mg', name: '重症肌无力：突触后 AChR 被抗体破坏', short: '重症肌无力', group: '接头', cap: '眼外肌首发（上睑下垂、复视，瞳孔正常）；晨轻暮重、活动后加重', tourMs: 12000 },
    { id: 'neo', name: '新斯的明试验：抑制胆碱酯酶', short: '新斯的明试验', group: '接头', cap: '肌注甲硫酸新斯的明 1～1.5 mg（+ 阿托品 0.5 mg），观察 60 min，症状明显减轻为阳性', tourMs: 12000 },
    { id: 'lems', name: 'Lambert-Eaton 综合征：突触前钙通道受累', short: 'LEMS', group: '接头', cap: '小细胞肺癌；近端下肢无力；短暂用力后肌力反而增强', tourMs: 11000 },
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
  function rNmj(id) {
    var g = L.root, mg = id === 'mg' || id === 'neo', lems = id === 'lems', neo = id === 'neo';
    T(g, 30, 40, { normal: '正常：一次冲动释放足量 ACh', mg: '重症肌无力：受体被抗体占据、破坏', neo: '新斯的明：抑制胆碱酯酶，ACh 留得更久', lems: 'LEMS：抗体阻断突触前钙通道' }[id], { 'font-size': 17, class: 't-b' });
    var G = S('g', { transform: 'translate(40,60)' }, g);
    S('path', { d: 'M120,0 L120,120 C120,190 420,190 420,120 L420,0', class: 'pre' }, G);
    T(G, 270, 30, '运动神经末梢', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var vgcc = [[150, 160], [390, 160]].map(function (p) { S('rect', { x: p[0] - 8, y: p[1] - 10, width: 16, height: 20, rx: 4, class: 'vgcc' }, G); return p; });
    if (lems) vgcc.forEach(function (p) { S('path', { d: 'M' + p[0] + ',' + (p[1] + 12) + ' l0,14 m-8,-10 l8,10 l8,-10', class: 'ab' }, G); });
    T(G, 150, 140, 'Ca²⁺ 通道', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    var ves = [[200, 120], [250, 140], [300, 135], [345, 118], [270, 95]].map(function (p) { return S('circle', { cx: p[0], cy: p[1], r: 13, class: 'ves' }, G); });
    S('path', { d: 'M60,250 C120,250 140,280 170,280 C200,280 210,250 240,250 C270,250 280,280 310,280 C340,280 350,250 380,250 C410,250 430,280 480,280', class: 'post' }, G);
    T(G, 270, 330, '肌细胞膜（突触后）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var recX = [130, 200, 240, 300, 340, 410, 450];
    var rec = recX.map(function (x, i) {
      var y = (i % 2 ? 252 : 258), lost = mg && (i % 3 !== 0);
      var r = S('path', { d: 'M' + x + ',' + (y + 20) + ' L' + x + ',' + y + ' M' + (x - 8) + ',' + (y - 10) + ' L' + x + ',' + y + ' L' + (x + 8) + ',' + (y - 10), class: 'rec' + (lost ? ' lost' : '') }, G);
      if (mg && !lost) S('path', { d: 'M' + (x - 14) + ',' + (y - 26) + ' l6,8 m6,-8 l-6,8 l0,10', class: 'ab' }, G);
      return { x: x, y: y, el: r, lost: lost };
    });
    var ache = S('g', { opacity: neo ? .3 : 1 }, G); [190, 360].forEach(function (x) { T(ache, x, 238, '✂', { 'font-size': 16, 'text-anchor': 'middle', fill: '#d39a1f' }); });
    T(G, 470, 236, '胆碱酯酶', { 'font-size': 11.5, fill: '#d39a1f' });
    if (neo) T(G, 470, 214, '被新斯的明抑制', { 'font-size': 11.5, fill: 'var(--lesion)', class: 't-b' });
    var ach = []; for (var i = 0; i < 18; i++) ach.push(S('circle', { r: 3.4, class: 'ach' }, G));
    var spark = S('circle', { cx: 270, cy: -10, r: 8, class: 'ap' }, G);
    // 肌力条
    S('rect', { x: 620, y: 120, width: 300, height: 26, rx: 13, class: 'barbg' }, g);
    var force = S('rect', { x: 620, y: 120, width: 0, height: 26, rx: 13, class: 'barf' }, g);
    T(g, 620, 108, '肌肉收缩力（反复刺激）', { 'font-size': 13.5, class: 't-mut' });
    var rows = { normal: ['动作电位到达 → 电压门控 Ca²⁺ 通道开放', 'Ca²⁺ 内流 → 囊泡释放 ACh', 'ACh 结合突触后 AChR → 终板电位 → 收缩', '胆碱酯酶迅速水解 ACh'], mg: ['AChR 抗体：全身型 >85%、眼肌型约 60%；阴性者约 40% 可检出 MuSK 抗体', '受体被阻断、内化、补体破坏 → 数量减少', '反复活动后传递失败越来越多 → 病态疲劳', '80% 以上胸腺增生，10%～20% 合并胸腺瘤'], neo: ['新斯的明抑制胆碱酯酶 → ACh 留在间隙更久', '剩余受体被反复激活 → 肌力改善', '成人肌注甲硫酸新斯的明 1～1.5 mg，同时阿托品 0.5 mg', '每 10 min 记录一次肌力，共 60 min，明显减轻为阳性'], lems: ['抗电压门控钙通道（VGCC）抗体', 'ACh 释放减少', '短暂用力后 Ca²⁺ 累积 → 释放增多 → 肌力反而增强', '约 2/3 伴发肿瘤，其中 80% 以上为小细胞肺癌；下肢近端无力首发'] }[id];
    var y = 200; rows.forEach(function (s, i) { y = Sh.block(g, 620, y + (i ? 14 : 0), (i + 1) + '. ' + s, { size: 14.5, width: 310 }); });
    var lg = S('g', { transform: 'translate(60,470)' }, g);
    S('path', { d: 'M8,22 L8,10 M0,2 L8,10 L16,2', class: 'rec' }, lg); T(lg, 26, 18, 'AChR 受体', { 'font-size': 13, class: 't-mut' });
    S('path', { d: 'M126,2 l6,8 m6,-8 l-6,8 l0,10', class: 'ab' }, lg); T(lg, 150, 18, '抗体', { 'font-size': 13, class: 't-mut' });
    T(lg, 216, 19, '✂', { 'font-size': 16, fill: '#d39a1f' }); T(lg, 236, 18, '胆碱酯酶', { 'font-size': 13, class: 't-mut' });
    S('circle', { cx: 324, cy: 13, r: 4, class: 'ach' }, lg); T(lg, 334, 18, 'ACh', { 'font-size': 13, class: 't-mut' });
    S('rect', { x: 386, y: 3, width: 12, height: 16, rx: 3, class: 'vgcc' }, lg); T(lg, 404, 18, '电压门控 Ca²⁺ 通道', { 'font-size': 13, class: 't-mut' });
    seq.tick = function (t) {
      var cyc = 1400, ph = (t % cyc) / cyc, n = Math.floor(t / cyc);
      spark.setAttribute('cy', ph < .2 ? -10 + ph / .2 * 150 : 140); spark.setAttribute('opacity', ph < .25 ? 1 : 0);
      var rel = lems ? (n % 6 < 3 ? .35 : .35 + .15 * (n % 6 - 2)) : 1;
      var count = Math.round(18 * rel);
      ach.forEach(function (a, i) {
        var on = i < count && ph > .2, f = Math.min(1, (ph - .2) / .5), x0 = 200 + (i * 37) % 160, tx = recX[i % recX.length];
        a.setAttribute('cx', (x0 + (tx - x0) * f).toFixed(1)); a.setAttribute('cy', (150 + (250 - 150) * f).toFixed(1));
        a.setAttribute('opacity', on ? (neo ? 1 : (ph > .85 ? Math.max(0, 1 - (ph - .85) * 6) : 1)) : 0);
      });
      var bound = 0; rec.forEach(function (r, i) { var hit = !r.lost && ph > .6 && i < count; r.el.classList.toggle('on', hit); if (hit) bound++; });
      var fatigue = mg ? Math.max(.25, 1 - (n % 8) * .1) : 1, boost = neo ? 1 : 1;
      var lvl = mg ? fatigue * .7 : lems ? rel * .9 + .05 : .95;
      if (neo) lvl = Math.min(.95, .45 + (t % 12000) / 12000 * .6);
      force.setAttribute('width', (300 * lvl).toFixed(1));
      force.setAttribute('fill', lvl > .7 ? 'var(--ok)' : lvl > .45 ? '#d39a1f' : 'var(--lesion)');
    };
  }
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
    S('rect', { x: 620, y: 90, width: 280, height: 34, rx: 17, fill: '#8e63d6', opacity: .35 }, g);
    T(g, 200, 112, 'ACh 作用不足', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }); T(g, 480, 112, '合适', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }); T(g, 760, 112, 'ACh 过多', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    seq.pin = S('path', { class: 'pin' }, g);
    var cols = [['肌无力危象（最常见）', '抗胆碱酯酶药剂量不足（感染、停药诱发）', '新斯的明试验：症状改善', '加量胆碱酯酶抑制剂 + 机械通气 + IVIg/PE', 'var(--lesion)'], ['胆碱能危象', '抗胆碱酯酶药过量：瞳孔缩小、多汗、流涎、腹痛腹泻、肌束颤动', '新斯的明试验：症状加重', '立即停药 + 静注阿托品 + 机械通气', '#8e63d6'], ['反拗危象（旧版分类）', '对药物不敏感，无胆碱能副作用', '新斯的明试验：无改善', '停用胆碱酯酶抑制剂 + 通气 + IVIg/PE/激素', 'var(--mut)']];
    var fy = 430;
    [['危象：呼吸肌无力', 30, 160], ['① 保气道：插管 + 机械通气', 222, 236], ['② 新斯的明试验', 490, 150]].forEach(function (f, i) {
      S('rect', { x: f[1], y: fy, width: f[2], height: 48, rx: 10, class: 'pc' }, g);
      T(g, f[1] + f[2] / 2, fy + 30, f[0], { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' });
      if (i) T(g, f[1] - 16, fy + 31, '→', { 'font-size': 18, 'text-anchor': 'middle', class: 't-mut' });
    });
    seq.outs = [['改善 → 肌无力危象', 'var(--lesion)'], ['加重 → 胆碱能危象', '#8e63d6'], ['无变化 → 反拗危象（旧版）', 'var(--mut)']].map(function (o, i) {
      var y = fy - 4 + i * 28;
      S('path', { d: 'M640,' + (fy + 24) + ' L668,' + (y + 6), stroke: 'var(--line)', 'stroke-width': 1.5, fill: 'none' }, g);
      return T(g, 676, y + 11, o[0], { 'font-size': 14.5, fill: o[1], opacity: .4, class: 't-b' });
    });
    seq.cards = cols.map(function (c, i) { var x = 40 + i * 300, G = S('g', { opacity: .35 }, g); S('rect', { x: x, y: 150, width: 280, height: 250, rx: 12, class: 'pc' }, G); T(G, x + 16, 192, c[0], { 'font-size': 16, class: 't-b', fill: c[4] }); var y = Sh.block(G, x + 16, 226, c[1], { size: 13.5, width: 250 }); y = Sh.block(G, x + 16, y + 14, c[2], { size: 14, width: 250, attrs: { class: 't-b' } }); Sh.block(G, x + 16, y + 14, '处理：' + c[3], { size: 13.5, width: 250, attrs: { class: 't-mut' } }); return G; });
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
    T(g, 30, 40, '病前 1–3 周腹泻（空肠弯曲菌）或上感', { 'font-size': 15, class: 't-b' });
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
    seq.prot = S('rect', { x: 60, y: 170, width: 70, height: 0, fill: '#ef8f2f' }, G); seq.cell = S('rect', { x: 220, y: 170, width: 70, height: 0, fill: '#3f86d8' }, G);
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
    var g = L.root, cols = ['GBS', '低钾周期性瘫痪', '急性脊髓炎', '重症肌无力'], rows = [['起病', '前驱感染后 1–3 周', '饱餐/运动后，夜间', '前驱感染，数天达峰', '缓慢，波动'], ['分布', '对称上升，四肢', '双下肢起，近端重', '截瘫 + 感觉平面', '眼外肌首发，晨轻暮重'], ['感觉', '手套袜套样（轻）', '无', '传导束型平面以下消失', '无'], ['反射', '减弱/消失', '减弱/消失', '休克期消失→亢进', '正常'], ['关键检查', 'CSF 蛋白-细胞分离', '血钾 <3.5、ECG U 波', 'MRI、尿潴留', '新斯的明试验、RNS 递减'], ['治疗', 'IVIg / 血浆置换', '口服补钾', '甲泼尼龙冲击', '溴吡斯的明']];
    T(g, 30, 40, '四大急性软瘫一眼分', { 'font-size': 18, class: 't-b' });
    cols.forEach(function (c, i) { T(g, 230 + i * 180, 82, c, { 'font-size': 15, 'text-anchor': 'middle', class: 't-b', fill: ['var(--acc)', '#d39a1f', 'var(--stt)', '#8e63d6'][i] }); });
    seq.rows = rows.map(function (r, j) { var y = 100 + j * 68, G = S('g', { opacity: 0 }, g); S('rect', { x: 20, y: y, width: 920, height: 60, rx: 10, class: 'pc' }, G); T(G, 36, y + 36, r[0], { 'font-size': 14, class: 't-b' }); for (var i = 1; i < 5; i++) Sh.block(G, 230 + (i - 1) * 180 - 80, y + 26, r[i], { size: 13, width: 160 }); return G; });
    seq.tick = function (t) { seq.rows.forEach(function (r, i) { if (t > 200 + i * 900 && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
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
    gbs: '<h2>吉兰-巴雷综合征（AIDP）</h2><ul><li>前驱：空肠弯曲菌腹泻或上感，1–3 周</li><li>对称上升性弛缓性瘫，2 周内达峰；腱反射减弱/消失；感觉障碍轻</li><li>双侧周围性面瘫最常见；呼吸肌麻痹是主要死因</li><li>CSF 蛋白-细胞分离（2～4 周蛋白升高）；MCV 减慢、F 波异常</li><li>IVIg 或血浆置换；<b>指南不推荐糖皮质激素</b>；呼吸衰竭时及早气管插管、机械通气</li><li>Miller-Fisher：眼外肌麻痹 + 共济失调 + 腱反射消失，抗 GQ1b</li></ul>',
    flaccid: '<h2>四大急性软瘫鉴别</h2><div class="tw"><table><tr><th></th><th>GBS</th><th>低钾</th><th>急性脊髓炎</th><th>MG</th></tr><tr><td>感觉</td><td>手套袜套样</td><td>无</td><td>感觉平面</td><td>无</td></tr><tr><td>关键</td><td>蛋白-细胞分离</td><td>血钾低</td><td>尿潴留 + 平面</td><td>晨轻暮重</td></tr></table></div>'
  };
  Sh.mount({
    title: '神经肌肉接头病与急性软瘫',
    sub: '乙酰胆碱在接头怎样传递：重症肌无力、LEMS 卡在哪；新斯的明试验、重复电刺激、两类危象；低钾周期性瘫痪、GBS 与四大软瘫鉴别',
    items: ITEMS, defaultId: 'mg', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.crisis + HTML.rns; }, tableName: '危象与 RNS'
  });
})();
