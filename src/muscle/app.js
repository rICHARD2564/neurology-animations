(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'dmd', name: 'Duchenne 肌营养不良：Gowers 征', short: 'DMD 与 Gowers 征', group: '肌营养不良', cap: 'X 连锁隐性，男孩 3–5 岁起病；从地上站起要双手“爬”大腿（Gowers 征）；腓肠肌假性肥大，CK 极高', tourMs: 14000 },
    { id: 'types', name: '四种肌营养不良对比', short: '肌营养不良分型', group: '肌营养不良', cap: 'DMD 重而快；Becker 轻而慢；面肩肱型：面肌 + 翼状肩胛；肢带型：骨盆带、肩胛带', tourMs: 9000 },
    { id: 'pm', name: '多发性肌炎与皮肌炎', short: '炎性肌病', group: '其他肌病', cap: '四肢近端对称无力、肌痛、CK 升高；皮肌炎有向阳疹、Gottron 征；糖皮质激素首选，中老年皮肌炎查肿瘤', tourMs: 9000 },
    { id: 'myotonia', name: '强直性肌营养不良：握拳松不开', short: '强直性肌营养不良', group: '其他肌病', cap: '常染色体显性（CTG 重复）：握拳后松手困难、叩击性肌强直；斧头脸、前额秃、白内障、心脏传导阻滞', tourMs: 10000 },
    { id: 'emg', name: '肌电图：神经源性 vs 肌源性', short: '肌电图', group: '定位', cap: '神经源性：纤颤、正锐波，运动单位电位大而宽、募集减少；肌源性：电位小而短、多相，早期募集', tourMs: 9000 },
    { id: 'approach', name: '肢体无力：肌肉、接头还是神经？', short: '无力定位', group: '定位', cap: '有感觉障碍 → 周围神经；无力波动 → 神经肌肉接头；近端 + CK 高 → 肌病；远端萎缩 + 束颤 → 前角', tourMs: 11000 }
  ];
  var QUIZ = [
    { q: '患儿从仰卧位站起时，需先翻身俯卧、双手撑地，再用双手依次撑扶膝部和大腿才能站直，称为', o: ['Romberg 征', 'Gowers 征', 'Babinski 征', 'Froment 征', 'Lasègue 征'], a: 1, why: 'Gowers 征提示骨盆带和大腿近端肌无力，典型见于 Duchenne 肌营养不良。', id: 'dmd' },
    { q: 'Duchenne 肌营养不良的遗传方式是', o: ['常染色体显性', '常染色体隐性', 'X 连锁隐性', 'X 连锁显性', '线粒体遗传'], a: 2, why: '男孩发病，母亲多为携带者；携带者母亲所生儿子 50% 患病。', id: 'dmd' },
    { q: 'Duchenne 肌营养不良缺乏的蛋白是', o: ['乙酰胆碱受体', '抗肌萎缩蛋白（dystrophin）', '肌钙蛋白', '髓鞘碱性蛋白', '水通道蛋白 4'], a: 1, why: 'DMD 基因突变致 dystrophin 缺失；Becker 型为减少或结构异常，症状较轻。', id: 'dmd' },
    { q: '男孩，5 岁，走路摇摆、易跌倒，双侧小腿粗大但发硬，血清 CK 为正常的 50 倍，最可能是', o: ['多发性肌炎', 'Duchenne 肌营养不良', '重症肌无力', '脊髓性肌萎缩', '强直性肌营养不良'], a: 1, why: '鸭步 + Gowers 征 + 腓肠肌假性肥大 + CK 极高。', id: 'dmd' },
    { q: '闭眼无力、不能吹口哨，伴翼状肩胛，最可能是', o: ['DMD', 'Becker 型', '面肩肱型肌营养不良', '肢带型肌营养不良', '眼咽型肌营养不良'], a: 2, why: '面肩肱型：常染色体显性，面肌和肩胛带肌受累，进展较慢。', id: 'types' },
    { q: '皮肌炎最具特征的皮肤表现是', o: ['蝶形红斑', '向阳疹和 Gottron 征', '环形红斑', '网状青斑', '雷诺现象'], a: 1, why: '向阳疹：上眼睑紫红色水肿性斑；Gottron 征：掌指、指间关节伸侧紫红色丘疹。', id: 'pm' },
    { q: '多发性肌炎首选的治疗是', o: ['溴吡斯的明', '糖皮质激素', '利鲁唑', '左旋多巴', '血浆交换'], a: 1, why: '激素无效或不能耐受时加用免疫抑制剂（甲氨蝶呤、硫唑嘌呤），重症可用 IVIG。', id: 'pm' },
    { q: '中老年皮肌炎患者尤其需要筛查', o: ['甲状腺功能亢进', '恶性肿瘤', '糖尿病', '结核', '梅毒'], a: 1, why: '皮肌炎与恶性肿瘤相关，应常规筛查。', id: 'pm' },
    { q: '握拳后不能立即松开，叩击大鱼际出现肌球，伴前额秃、白内障，最可能是', o: ['DMD', '强直性肌营养不良', '多发性肌炎', '周期性瘫痪', '重症肌无力'], a: 1, why: '肌强直 + 多系统受累（白内障、心脏传导阻滞、内分泌），常染色体显性，DMPK 基因 CTG 重复。', id: 'myotonia' },
    { q: '肌电图示静息时纤颤电位、正锐波，运动单位电位时限增宽、波幅增高，大力收缩时募集减少，提示', o: ['肌源性损害', '神经源性损害', '神经肌肉接头病', '正常', '癔症'], a: 1, why: '失神经支配 → 纤颤、正锐波；残存轴突侧芽支配更多肌纤维 → 巨大电位。', id: 'emg' },
    { q: '运动单位电位短小、多相，轻用力即出现密集的干扰相（早期募集），提示', o: ['神经源性损害', '肌源性损害', '神经肌肉接头病', '脱髓鞘性周围神经病', '上运动神经元损害'], a: 1, why: '肌纤维丢失 → 每个运动单位电位变小，需动员更多单位。', id: 'emg' },
    { q: '四肢近端对称性无力，无感觉障碍，腱反射存在，CK 明显升高，病变最可能在', o: ['周围神经', '神经肌肉接头', '肌肉', '前角细胞', '脊髓'], a: 2, why: '肌病：近端对称、无感觉障碍、CK 升高、肌源性 EMG。', id: 'approach' }
  ];
  var L = {}, seq = null;
  var R = { dmd: rDmd, types: rTypes, pm: rPm, myotonia: rMyo, emg: rEmg, approach: rApp };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + 6; }); return y; }
  function panel(g, x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, g); if (t) T(g, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function pl(p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L'); }
  function rnd(i) { var x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); }

  /* ---------- DMD：Gowers 征 ---------- */
  var GK = [
    { A: [-76, -4], K: [0, -6], H: [2, -80], Sh: [94, -98], Hd: [124, -104], E: [96, -49], W: [98, -2] },
    { A: [-40, -4], K: [-26, -79], H: [-6, -150], Sh: [74, -104], Hd: [100, -88], E: [82, -54], W: [88, -2] },
    { A: [-40, -4], K: [-26, -79], H: [-6, -150], Sh: [60, -88], Hd: [84, -70], E: [40, -46], W: [30, -2] },
    { A: [-40, -4], K: [-26, -79], H: [-6, -150], Sh: [78, -128], Hd: [104, -132], E: [31, -118], W: [-16, -78] },
    { A: [-36, -4], K: [-22, -79], H: [-8, -152], Sh: [64, -209], Hd: [80, -238], E: [22, -176], W: [-4, -120] },
    { A: [-20, -4], K: [-14, -80], H: [-10, -154], Sh: [-6, -246], Hd: [-4, -278], E: [-4, -198], W: [-2, -150] }
  ];
  var GT = [0, 700, 1500, 1900, 2600, 2900, 3600, 3900, 4600, 4900, 5700];
  var GL = ['① 先翻身俯卧，手膝着地', '② 双手撑地，伸直双腿，臀部高抬', '③ 双手交替向足部移动', '④ 一手扶膝', '⑤ 双手沿大腿向上“爬”', '⑥ 最后才能站直'];
  function gPose(u) {
    var seg = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [4, 5]], i;
    for (i = 0; i < GT.length - 1; i++) if (u < GT[i + 1]) break;
    if (i >= seg.length) return { p: GK[5], k: 5 };
    var a = GK[seg[i][0]], b = GK[seg[i][1]], f = ease((u - GT[i]) / (GT[i + 1] - GT[i])), p = {};
    for (var key in a) p[key] = [lerp(a[key][0], b[key][0], f), lerp(a[key][1], b[key][1], f)];
    return { p: p, k: f > .5 ? seg[i][1] : seg[i][0] };
  }
  function rDmd() {
    var g = L.root;
    title('Gowers 征：骨盆带无力，只能用手“爬”上自己的腿');
    panel(g, 20, 50, 520, 480);
    var x0 = 250, gy = 452, s = 1.3;
    S('line', { x1: 40, y1: gy, x2: 520, y2: gy, class: 'gnd' }, g);
    var F = S('g', { transform: 'translate(' + x0 + ',' + gy + ') scale(' + s + ')' }, g);
    var leg = S('path', { class: 'wl pant', 'stroke-width': 19 }, F), calf = S('ellipse', { rx: 22, ry: 11, class: 'calf' }, F), shoe = S('ellipse', { rx: 13, ry: 6, fill: '#2d2d2d' }, F);
    var tr = S('path', { class: 'wl shirt', 'stroke-width': 32 }, F), arm = S('path', { class: 'wl armS', 'stroke-width': 12 }, F), hand = S('circle', { r: 7, class: 'headc' }, F);
    var hd = S('g', null, F); S('circle', { cx: 0, cy: 0, r: 23, class: 'headc' }, hd); S('path', { d: 'M-22,4 C-26,-18 -4,-28 14,-20 C4,-14 -8,-8 -22,4 Z', class: 'hair' }, hd); S('circle', { cx: 10, cy: -2, r: 2.6, fill: '#222' }, hd);
    var lab = T(g, 40, 84, '', { 'font-size': 16, 'text-anchor': 'start', class: 't-b' });
    T(g, 140, 500, '腓肠肌假性肥大（脂肪、结缔组织增生）', { 'font-size': 12.5, class: 't-mut' });
    S('line', { x1: 210, y1: 492, x2: 214, y2: 470, class: 'lead' }, g);
    // 系谱
    panel(g, 556, 50, 384, 218, 'X 连锁隐性遗传', 'var(--acc)');
    var P = S('g', null, g);
    S('line', { x1: 690, y1: 106, x2: 780, y2: 106, class: 'pedl' }, P); S('line', { x1: 735, y1: 106, x2: 735, y2: 142, class: 'pedl' }, P); S('line', { x1: 615, y1: 142, x2: 855, y2: 142, class: 'pedl' }, P);
    S('rect', { x: 662, y: 92, width: 28, height: 28, class: 'ped' }, P); S('circle', { cx: 794, cy: 106, r: 14, class: 'ped' }, P); S('circle', { cx: 794, cy: 106, r: 4.5, fill: 'var(--ink)' }, P);
    T(P, 654, 112, '父', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' }); T(P, 818, 100, '母（携带者）', { 'font-size': 12, class: 't-mut' });
    var KIDS = [[615, 'm', 1, '儿子患病'], [695, 'm', 0, '儿子正常'], [775, 'f', .5, '女儿携带'], [855, 'f', 0, '女儿正常']];
    var kids = KIDS.map(function (k) {
      var G = S('g', { opacity: 0 }, P); S('line', { x1: k[0], y1: 142, x2: k[0], y2: 160, class: 'pedl' }, G);
      if (k[1] === 'm') { var r = S('rect', { x: k[0] - 14, y: 160, width: 28, height: 28, class: 'ped' }, G); if (k[2] === 1) r.setAttribute('class', 'ped pedf'); }
      else { S('circle', { cx: k[0], cy: 174, r: 14, class: 'ped' }, G); if (k[2] === .5) S('circle', { cx: k[0], cy: 174, r: 4.5, fill: 'var(--ink)' }, G); }
      T(G, k[0], 210, k[3], { 'font-size': 12, 'text-anchor': 'middle', fill: k[2] === 1 ? 'var(--lesion)' : null });
      return G;
    });
    T(g, 748, 248, '携带者母亲：儿子 50% 患病，女儿 50% 携带', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' });
    panel(g, 556, 280, 384, 250, '要点', 'var(--ink)');
    var facts = ['男孩 3–5 岁起病：走路慢、易跌倒、上楼困难', '鸭步 + Gowers 征 + 腓肠肌假性肥大', '血清 CK 极高（正常的数十至上百倍）', '肌电图肌源性损害；肌活检 dystrophin 缺失', '约 12 岁不能行走，多在 20～30 岁因呼吸道感染、心力衰竭死亡'];
    var fr = facts.map(function (s, i) { var G = S('g', { opacity: 0 }, g); Sh.block(G, 572, 334 + i * 38, '• ' + s, { size: 13.5, width: 352 }); return G; });
    seq.tick = function (t) {
      var u = t % 7600, r = gPose(Math.min(u, 6800)), p = r.p;
      leg.setAttribute('d', pl([p.A, p.K, p.H])); tr.setAttribute('d', pl([p.H, p.Sh])); arm.setAttribute('d', pl([p.Sh, p.E, p.W]));
      hand.setAttribute('cx', p.W[0].toFixed(1)); hand.setAttribute('cy', p.W[1].toFixed(1));
      shoe.setAttribute('cx', (p.A[0] + 6).toFixed(1)); shoe.setAttribute('cy', (p.A[1] + 1).toFixed(1));
      var mx = (p.A[0] + p.K[0]) / 2, my = (p.A[1] + p.K[1]) / 2, ang = Math.atan2(p.K[1] - p.A[1], p.K[0] - p.A[0]) * 180 / Math.PI;
      calf.setAttribute('transform', 'translate(' + (mx - 4).toFixed(1) + ',' + my.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
      hd.setAttribute('transform', 'translate(' + p.Hd[0].toFixed(1) + ',' + p.Hd[1].toFixed(1) + ')');
      lab.textContent = GL[r.k]; lab.setAttribute('fill', r.k === 5 ? 'var(--ok)' : 'var(--acc)');
      fadeIn(kids, t, 600, 500); fadeIn(fr, t, 1800, 700);
    };
  }

  /* ---------- 分型 ---------- */
  function rTypes() {
    var g = L.root;
    title('四种肌营养不良：遗传、起病和受累肌群');
    var C = [
      { t: 'Duchenne（DMD）', c: 'var(--lesion)', f: function (b) { b.set('lmn', ['legR', 'legL'], 1, 0); b.set('lmn', ['armR', 'armL', 'trunkR', 'trunkL'], .55, 0); }, calf: true, n: ['X 连锁隐性，男孩', '3–5 岁起病，进展快', '约 12 岁不能行走', 'CK 极高；假性肥大'] },
      { t: 'Becker（BMD）', c: 'var(--org)', f: function (b) { b.set('lmn', ['legR', 'legL'], .6, 0); b.set('lmn', ['armR', 'armL'], .3, 0); }, calf: true, n: ['X 连锁隐性', '5–15 岁起病，进展慢', '12 岁以后仍能行走', 'dystrophin 减少'] },
      { t: '面肩肱型（FSHD）', c: 'var(--cn)', f: function (b) { b.set('lmn', ['faceUpR', 'faceLoR', 'faceUpL', 'faceLoL'], .8, 0); b.set('lmn', ['armR', 'armL'], .85, 0); b.face('R', 'peri', true); b.face('L', 'peri', true); }, n: ['常染色体显性', '面肌：闭眼、吹口哨无力', '肩胛带：翼状肩胛', '进展缓慢'] },
      { t: '肢带型（LGMD）', c: 'var(--stt)', f: function (b) { b.set('lmn', ['armR', 'armL', 'legR', 'legL'], .75, 0); }, n: ['多为常染色体隐性', '骨盆带、肩胛带无力', '男女均可患病', '面肌不受累'] }
    ];
    seq.c = C.map(function (c, i) {
      var x = 20 + i * 232, G = S('g', { opacity: 0 }, g);
      S('rect', { x: x, y: 50, width: 222, height: 456, rx: 12, class: 'pc' }, G);
      T(G, x + 111, 78, c.t, { 'font-size': 15.5, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      var b = Body.create(G, { x: x + 111 - 120 * .58, y: 92, s: .58 }); c.f(b);
      if (c.calf) [[97, 392], [143, 392]].forEach(function (p) { S('ellipse', { cx: x + 111 - 120 * .58 + p[0] * .58, cy: 92 + p[1] * .58, rx: 9, ry: 16, class: 'calf' }, G); });
      c.n.forEach(function (s, k) { T(G, x + 16, 392 + k * 30, '• ' + s, { 'font-size': 13.5 }); });
      return G;
    });
    T(g, 480, 526, '橙色：无力肌群；DMD、BMD 小腿上的橙色椭圆为腓肠肌假性肥大', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    seq.tick = function (t) { fadeIn(seq.c, t, 200, 700); };
  }

  /* ---------- 炎性肌病 ---------- */
  function rPm() {
    var g = L.root;
    title('多发性肌炎 / 皮肌炎：近端对称无力 + 皮疹');
    panel(g, 20, 50, 290, 330, '近端对称无力、肌痛', 'var(--lesion)');
    var b = Body.create(g, { x: 92, y: 80, s: .56 });
    T(g, 165, 364, '蹲起、上楼、梳头困难', { 'font-size': 13, 'text-anchor': 'middle' });
    panel(g, 320, 50, 300, 330, '向阳疹（皮肌炎）', 'var(--cn)');
    var F = S('g', null, g), fx = 470, fy = 200;
    S('ellipse', { cx: fx, cy: fy, rx: 78, ry: 96, class: 'skinF' }, F);
    S('path', { d: 'M' + (fx - 78) + ',' + (fy - 20) + ' C' + (fx - 80) + ',' + (fy - 110) + ' ' + (fx + 80) + ',' + (fy - 110) + ' ' + (fx + 78) + ',' + (fy - 20) + ' C' + (fx + 60) + ',' + (fy - 70) + ' ' + (fx - 60) + ',' + (fy - 70) + ' ' + (fx - 78) + ',' + (fy - 20) + ' Z', class: 'hair' }, F);
    var rash = [-30, 30].map(function (dx) { return S('ellipse', { cx: fx + dx, cy: fy - 8, rx: 26, ry: 16, class: 'rash', opacity: 0 }, F); });
    [-30, 30].forEach(function (dx) { S('ellipse', { cx: fx + dx, cy: fy, rx: 15, ry: 7, fill: '#fbfaf7', stroke: 'var(--skin-edge)' }, F); S('circle', { cx: fx + dx, cy: fy, r: 5, fill: '#5a3d24' }, F); });
    S('path', { d: 'M' + fx + ',' + (fy + 10) + ' l-8,26 l14,0', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, F);
    S('path', { d: 'M' + (fx - 22) + ',' + (fy + 56) + ' Q' + fx + ',' + (fy + 66) + ' ' + (fx + 22) + ',' + (fy + 56), fill: 'none', stroke: '#9c4b42', 'stroke-width': 3, 'stroke-linecap': 'round' }, F);
    T(g, 470, 330, '上眼睑紫红色水肿性斑', { 'font-size': 13, 'text-anchor': 'middle' });
    T(g, 470, 350, '另有 V 字征、披肩征（颈胸部红斑）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    panel(g, 630, 50, 310, 330, 'Gottron 征（皮肌炎）', 'var(--lesion)');
    var Hd = S('g', null, g), hx = 785, hy = 300;
    S('rect', { x: hx - 54, y: hy - 110, width: 108, height: 110, rx: 22, class: 'skinF' }, Hd);
    [[-42, 76], [-16, 86], [10, 82], [34, 66]].forEach(function (f) { S('rect', { x: hx + f[0], y: hy - 110 - f[1], width: 22, height: f[1] + 14, rx: 11, class: 'skinF' }, Hd); });
    S('rect', { x: hx + 40, y: hy - 70, width: 62, height: 22, rx: 11, class: 'skinF', transform: 'rotate(-30 ' + (hx + 46) + ' ' + (hy - 60) + ')' }, Hd);
    var paps = [];
    [[-31, 0], [-5, 0], [21, 0], [45, 0]].forEach(function (f, i) { [[0, -104], [0, -136], [0, -160]].forEach(function (d, j) { if (i === 3 && j === 2) return; var c = S('circle', { cx: hx + f[0], cy: hy + d[1] + (i === 1 ? -8 : 0), r: j ? 4.5 : 6, class: 'pap', opacity: 0 }, Hd); paps.push(c); }); });
    T(g, 785, 350, '掌指、指间关节伸侧紫红色丘疹', { 'font-size': 13, 'text-anchor': 'middle' });
    bullets(g, 36, 412, ['血清 CK 明显升高；肌电图肌源性损害；肌活检见炎性细胞浸润（皮肌炎：束周萎缩）；抗 Jo-1 抗体阳性常伴间质性肺病', '治疗：糖皮质激素首选；无效时加甲氨蝶呤、硫唑嘌呤等；重症可用 IVIG', '中老年皮肌炎要筛查恶性肿瘤；与重症肌无力（波动、无痛、CK 正常）、周期性瘫痪（发作性、低钾）鉴别'], 900, 13.5);
    seq.tick = function (t) {
      var f = ease((t - 300) / 1500);
      if (!seq.bs && t > 300) { seq.bs = 1; b.set('lmn', ['armR', 'armL', 'legR', 'legL'], .85, 800); b.set('lmn', ['trunkR', 'trunkL'], .4, 800); }
      rash.forEach(function (r) { r.setAttribute('opacity', (f * .9).toFixed(2)); });
      paps.forEach(function (p, i) { p.setAttribute('opacity', t > 900 + i * 120 ? 1 : 0); });
    };
  }

  /* ---------- 强直性肌营养不良 ---------- */
  function fist(g, x, y) {
    var G = S('g', null, g);
    S('rect', { x: x - 70, y: y - 22, width: 80, height: 44, rx: 18, class: 'skinF' }, G);
    var fg = S('path', { class: 'wl', stroke: 'var(--skin)', 'stroke-width': 18 }, G), fe = S('path', { fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 1, opacity: .6 }, G);
    S('path', { d: 'M' + (x - 34) + ',' + (y - 20) + ' C' + (x - 22) + ',' + (y - 40) + ' ' + (x - 6) + ',' + (y - 40) + ' ' + (x + 4) + ',' + (y - 32), class: 'wl', stroke: 'var(--skin)', 'stroke-width': 15 }, G);
    return function (c) {
      var a1 = 95 * c, a2 = a1 + 100 * c, a3 = a2 + 70 * c, D = Math.PI / 180, p0 = [x + 8, y], p1 = [p0[0] + 34 * Math.cos(-0 + a1 * D), p0[1] + 34 * Math.sin(a1 * D)], p2 = [p1[0] + 24 * Math.cos(a2 * D), p1[1] + 24 * Math.sin(a2 * D)], p3 = [p2[0] + 18 * Math.cos(a3 * D), p2[1] + 18 * Math.sin(a3 * D)];
      fg.setAttribute('d', pl([p0, p1, p2, p3]));
    };
  }
  function rMyo() {
    var g = L.root;
    title('强直性肌营养不良：肌肉收缩后放松不下来');
    panel(g, 20, 50, 450, 240, '握拳后松手：“松不开”', 'var(--lesion)');
    var f1 = fist(g, 150, 170), f2 = fist(g, 360, 170);
    T(g, 120, 240, '正常：立刻张开', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--ok)' });
    T(g, 330, 240, '患者：数秒才慢慢张开', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    var cmd = T(g, 245, 274, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    panel(g, 490, 50, 450, 240, '叩击性肌强直：叩大鱼际', 'var(--dor)');
    var th = S('g', null, g);
    S('rect', { x: 600, y: 120, width: 140, height: 120, rx: 30, class: 'skinF' }, th);
    S('ellipse', { cx: 640, cy: 190, rx: 30, ry: 38, fill: 'var(--skin2)', stroke: 'var(--skin-edge)' }, th);
    var dent = S('ellipse', { cx: 640, cy: 188, rx: 14, ry: 10, class: 'dent', opacity: 0 }, th);
    var ham = S('g', null, g); S('line', { x1: 760, y1: 110, x2: 664, y2: 178, stroke: '#7d8a90', 'stroke-width': 5, 'stroke-linecap': 'round' }, ham); S('rect', { x: 650, y: 166, width: 26, height: 16, rx: 4, class: 'ham', transform: 'rotate(-35 663 174)' }, ham);
    T(g, 830, 170, '叩击后局部', { 'font-size': 13, class: 't-b' }); T(g, 830, 190, '肌球、凹陷', { 'font-size': 13, class: 't-b' }); T(g, 830, 210, '持续数秒', { 'font-size': 13, class: 't-mut' });
    panel(g, 20, 300, 300, 230, '面容：斧头脸', 'var(--cn)');
    var Fc = S('g', null, g), cx = 170, cy = 420;
    S('path', { d: 'M' + (cx - 52) + ',' + (cy - 60) + ' C' + (cx - 54) + ',' + (cy + 10) + ' ' + (cx - 40) + ',' + (cy + 80) + ' ' + cx + ',' + (cy + 92) + ' C' + (cx + 40) + ',' + (cy + 80) + ' ' + (cx + 54) + ',' + (cy + 10) + ' ' + (cx + 52) + ',' + (cy - 60) + ' C' + (cx + 40) + ',' + (cy - 98) + ' ' + (cx - 40) + ',' + (cy - 98) + ' ' + (cx - 52) + ',' + (cy - 60) + ' Z', class: 'skinF' }, Fc);
    S('path', { d: 'M' + (cx - 52) + ',' + (cy - 62) + ' C' + (cx - 46) + ',' + (cy - 96) + ' ' + (cx + 46) + ',' + (cy - 96) + ' ' + (cx + 52) + ',' + (cy - 62) + ' C' + (cx + 40) + ',' + (cy - 80) + ' ' + (cx + 20) + ',' + (cy - 84) + ' ' + (cx + 4) + ',' + (cy - 86) + ' C' + (cx - 20) + ',' + (cy - 84) + ' ' + (cx - 40) + ',' + (cy - 80) + ' ' + (cx - 52) + ',' + (cy - 62) + ' Z', class: 'hair' }, Fc);
    [-1, 1].forEach(function (sd) { S('ellipse', { cx: cx + sd * 46, cy: cy - 18, rx: 8, ry: 20, fill: '#8a5a3c', opacity: .35 }, Fc); S('ellipse', { cx: cx + sd * 40, cy: cy + 34, rx: 9, ry: 22, fill: '#8a5a3c', opacity: .3 }, Fc); S('ellipse', { cx: cx + sd * 20, cy: cy - 14, rx: 11, ry: 5, fill: '#fbfaf7', stroke: 'var(--skin-edge)' }, Fc); S('circle', { cx: cx + sd * 20, cy: cy - 13, r: 3.6, fill: '#9aa7ad' }, Fc); S('path', { d: 'M' + (cx + sd * 20 - 12) + ',' + (cy - 18) + ' Q' + (cx + sd * 20) + ',' + (cy - 14) + ' ' + (cx + sd * 20 + 12) + ',' + (cy - 18), fill: 'none', stroke: '#3b2c22', 'stroke-width': 2 }, Fc); });
    S('path', { d: 'M' + (cx - 14) + ',' + (cy + 52) + ' Q' + cx + ',' + (cy + 56) + ' ' + (cx + 14) + ',' + (cy + 52), fill: 'none', stroke: '#9c4b42', 'stroke-width': 3 }, Fc);
    T(g, 250, 340, '前额秃', { 'font-size': 12, class: 't-mut' }); T(g, 236, 404, '颞肌萎缩', { 'font-size': 12, class: 't-mut' }); T(g, 230, 460, '咬肌萎缩', { 'font-size': 12, class: 't-mut' }); T(g, 36, 402, '白内障', { 'font-size': 12, class: 't-mut' });
    panel(g, 330, 300, 610, 230, '肌电图：肌强直放电', 'var(--stt)');
    S('rect', { x: 346, y: 340, width: 578, height: 110, rx: 8, class: 'scope' }, g);
    var tr = S('path', { class: 'trace', stroke: '#5ee39a' }, g);
    bullets(g, 346, 472, ['频率、波幅时增时减（扩音器里像“轰炸机俯冲”声）', '常染色体显性，DMPK 基因 CTG 重复扩增，有遗传早现；还可有心脏传导阻滞、糖尿病、睾丸萎缩'], 580, 13);
    seq.tick = function (t) {
      var u = t % 6000, rel = u > 1200, w = u - 1200;
      f1(rel ? Math.max(0, 1 - w / 300) : Math.min(1, u / 500)); f2(rel ? Math.max(0, 1 - Math.pow(Math.max(0, w) / 3600, 1.4)) : Math.min(1, u / 500));
      cmd.textContent = rel ? '松手！' : '用力握拳…';
      var tp = (t % 4000), hit = tp < 300; ham.setAttribute('transform', 'rotate(' + (hit ? 0 : -18) + ' 760 110)');
      dent.setAttribute('opacity', tp < 300 ? 0 : Math.max(0, 1 - (tp - 300) / 3200).toFixed(2));
      var d = '';
      for (var i = 0; i <= 290; i++) { var x = 348 + i * 2, ph = (i + t / 8), env = .45 + .55 * Math.abs(Math.sin(ph / 70)), fr = 3 + 2 * Math.sin(ph / 90), y = 395 - 40 * env * Math.sin(ph * fr / 6) * Math.exp(-((ph * fr / 6) % (2 * Math.PI)) / 2); d += (i ? 'L' : 'M') + x + ',' + y.toFixed(1); }
      tr.setAttribute('d', d);
    };
  }

  /* ---------- 肌电图 ---------- */
  function mup(x, A, w, poly) { var s = 0; for (var k = 0; k < (poly || 3); k++) { var c = k * w / 2.2; s += (k % 2 ? -1 : 1) * A * (k === 1 ? 1 : .55) * Math.exp(-Math.pow((x - c) / (w / 4), 2)); } return s; }
  function rEmg() {
    var g = L.root;
    title('肌电图：神经源性与肌源性损害');
    var COLS = [['正常', 'var(--ok)'], ['神经源性损害', 'var(--org)'], ['肌源性损害', 'var(--cn)']], ROWS = ['静息', '轻收缩：运动单位电位', '大力收缩：募集'];
    COLS.forEach(function (c, i) { T(g, 270 + i * 230, 70, c[0], { 'font-size': 15.5, 'text-anchor': 'middle', class: 't-b', fill: c[1] }); });
    ROWS.forEach(function (r, j) { Sh.block(g, 24, 132 + j * 140, r, { size: 13.5, width: 120, attrs: { class: 't-b' } }); });
    var cells = [];
    for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) {
      var x = 160 + i * 230, y = 84 + j * 140;
      S('rect', { x: x, y: y, width: 220, height: 128, rx: 8, class: 'scope' }, g);
      for (var k = 1; k < 4; k++) S('line', { x1: x + k * 55, y1: y + 4, x2: x + k * 55, y2: y + 124, class: 'gridl' }, g);
      cells.push({ x: x, y: y, i: i, j: j, p: S('path', { class: 'trace', stroke: COLS[i][1] }, g) });
    }
    var NOTE = [['电静息', '纤颤电位、正锐波（失神经）', '多为电静息（炎性肌病可有纤颤）'], ['三相，波幅、时限正常', '时限宽、波幅高（巨大电位）', '时限短、波幅低、多相'], ['干扰相', '募集减少：单纯相或混合相', '早期募集：低波幅干扰相']];
    for (var jj = 0; jj < 3; jj++) for (var ii = 0; ii < 3; ii++) T(g, 270 + ii * 230, 84 + jj * 140 + 124 - 8, NOTE[jj][ii], { 'font-size': 11.5, 'text-anchor': 'middle', fill: '#9fb4ba' });
    T(g, 480, 524, '为什么：失神经后残存轴突侧芽再支配 → 一个运动单位管更多肌纤维 → 电位变大；肌病时每个单位的肌纤维减少 → 电位变小', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    function val(c, X) {
      var i = c.i, j = c.j, n = .6 * Math.sin(X * 1.7) * rnd(Math.floor(X));
      if (j === 0) {
        if (i === 1) { var m = X % 46, v = m < 4 ? -14 * Math.sin(m / 4 * Math.PI) : 0; var m2 = (X + 23) % 92; if (m2 < 3) v = 18 * m2 / 3; else if (m2 < 18) v = 18 * (1 - (m2 - 3) / 15) * .9; return v + n; }
        return n;
      }
      if (j === 1) { var P = [60, 110, 34][i], A = [26, 46, 12][i], W = [12, 22, 6][i], poly = [3, 5, 6][i], mm = X % P; return mup(mm - 8, A, W, poly) + n; }
      var dens = [1, .18, 1][i], amp = [26, 46, 11][i], sum = 0;
      for (var q = 0; q < 4; q++) { var period = [9, 7, 11, 13][q], mm2 = (X + q * 17) % (period / dens); if (mm2 < 6) sum += (rnd(Math.floor((X + q * 17) / (period / dens)) + q * 31) - .3) * amp * Math.sin(mm2 / 6 * Math.PI * 2); }
      return sum * (i === 1 ? 1 : .55) + n;
    }
    seq.tick = function (t) {
      var sh = t / 18;
      cells.forEach(function (c) { var d = ''; for (var k = 0; k <= 110; k++) { var X = k * 2 + sh, y = c.y + 52 - val(c, X); d += (k ? 'L' : 'M') + (c.x + k * 2).toFixed(1) + ',' + Math.max(c.y + 4, Math.min(c.y + 104, y)).toFixed(1); } c.p.setAttribute('d', d); });
    };
  }

  /* ---------- 无力定位 ---------- */
  function rApp() {
    var g = L.root;
    title('肢体无力：一步一步问出病变层面');
    var Q = [['有感觉障碍吗？', '周围神经病 / 神经根病', '远端为主、腱反射减弱、感觉障碍（手套-袜套样或节段性）', 'var(--stt)'], ['无力有波动吗？（晨轻暮重、疲劳试验）', '神经肌肉接头：重症肌无力', '眼外肌常先受累；新斯的明试验阳性；低频 RNS 递减', 'var(--cn)'], ['近端为主、CK 升高？', '肌病', '近端对称、无感觉障碍、腱反射存在；肌源性 EMG', 'var(--lesion)'], ['远端萎缩 + 肌束颤动？', '前角细胞：运动神经元病', '感觉正常；可合并上运动神经元体征；广泛神经源性 EMG', 'var(--org)']];
    var steps = [];
    Q.forEach(function (q, i) {
      var y = 52 + i * 72, G = S('g', { opacity: .35 }, g);
      var qn = S('rect', { x: 24, y: y, width: 300, height: 56, rx: 10, class: 'node' }, G);
      Sh.block(G, 40, y + 23, q[0], { size: 14, width: 270, attrs: { class: 't-b' } });
      S('path', { d: 'M324,' + (y + 28) + ' L372,' + (y + 28), class: 'edge', 'marker-end': 'url(#mA)' }, G); T(G, 348, y + 22, '是', { 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--ok)' });
      var an = S('rect', { x: 376, y: y, width: 560, height: 56, rx: 10, class: 'node' }, G);
      T(G, 392, y + 23, q[1], { 'font-size': 15, class: 't-b', fill: q[3] }); T(G, 392, y + 44, q[2], { 'font-size': 12.5, class: 't-mut' });
      if (i < 3) { S('path', { d: 'M174,' + (y + 56) + ' L174,' + (y + 70), class: 'edge', 'marker-end': 'url(#mA)' }, G); T(G, 186, y + 68, '否', { 'font-size': 12, fill: 'var(--lesion)' }); }
      steps.push({ G: G, qn: qn, an: an });
    });
    var H = ['', '周围神经', '前角细胞', '神经肌肉接头', '肌肉'], RW = [['分布', '远端为主', '不对称、远端', '眼外肌、延髓、近端，波动', '近端对称'], ['萎缩', '有', '明显 + 束颤', '一般无', '轻或晚期'], ['腱反射', '减弱或消失', '减弱（合并上运动神经元时亢进）', '正常', '正常或减弱'], ['感觉', '有障碍', '正常', '正常', '正常'], ['CK', '正常', '正常或轻度升高', '正常', '升高'], ['电生理', '传导速度或波幅下降', '广泛神经源性损害', 'RNS 递减（MG）', '肌源性损害']];
    var tb = S('g', { opacity: 0 }, g);
    S('rect', { x: 24, y: 344, width: 912, height: 186, rx: 10, class: 'pc' }, tb);
    var cx = [40, 130, 330, 560, 760];
    H.forEach(function (h, i) { T(tb, cx[i], 368, h, { 'font-size': 13.5, class: 't-b' }); });
    RW.forEach(function (r, j) { r.forEach(function (c, i) { T(tb, cx[i], 394 + j * 22, c, { 'font-size': 12.5, class: i ? '' : 't-mut' }); }); });
    seq.tick = function (t) {
      var k = Math.min(3, Math.floor(t / 1800));
      steps.forEach(function (s, i) { var on = i <= k; s.G.setAttribute('opacity', on ? 1 : .35); s.qn.setAttribute('class', 'node' + (i === k ? ' on' : '')); s.an.setAttribute('class', 'node' + (i === k ? ' on' : '')); });
      if (t > 7400 && !tb.__on) { tb.__on = 1; Sh.fade(tb, 1, 500); }
    };
  }

  var TABLE = '<h2>四种肌营养不良</h2><div class="tw"><table><tr><th></th><th>遗传</th><th>起病</th><th>受累</th><th>特点</th></tr>' +
    '<tr><td>DMD</td><td>X 连锁隐性</td><td>3–5 岁男孩</td><td>骨盆带 → 肩胛带</td><td>Gowers 征、假性肥大、CK 极高、进展快</td></tr>' +
    '<tr><td>Becker</td><td>X 连锁隐性</td><td>5–15 岁</td><td>同 DMD</td><td>进展慢，12 岁后仍能行走</td></tr>' +
    '<tr><td>面肩肱型</td><td>常染色体显性</td><td>青少年</td><td>面肌、肩胛带</td><td>闭眼、吹哨无力，翼状肩胛</td></tr>' +
    '<tr><td>肢带型</td><td>多为常染色体隐性</td><td>儿童至成人</td><td>骨盆带、肩胛带</td><td>男女均可，面肌不受累</td></tr></table></div>';
  var HTML = {
    dmd: '<h2>Duchenne 肌营养不良（DMD）</h2><ul><li><b>X 连锁隐性</b>，DMD 基因突变 → 抗肌萎缩蛋白（dystrophin）缺失</li><li>男孩 3–5 岁起病：走路慢、易跌倒、上楼困难；<b>鸭步</b>、腰椎前凸</li>' +
      '<li><b>Gowers 征</b>：从仰卧站起需先翻身俯卧，双手撑地，再依次扶膝、扶大腿才能站直</li><li><b>腓肠肌假性肥大</b>（脂肪和结缔组织增生，触之坚韧）</li>' +
      '<li>血清 <b>CK 极度升高</b>（正常的数十至百倍）；肌电图肌源性损害；肌活检、基因检测确诊</li><li>约 12 岁不能行走，多在 20～30 岁因呼吸道感染、心力衰竭等死亡（p369）；糖皮质激素可延缓进展</li></ul>' +
      '<div class="box tip"><b class="t">记忆</b>男孩 + 鸭步 + Gowers + 小腿粗 + CK 爆表 = DMD。</div>',
    types: TABLE,
    pm: '<h2>多发性肌炎与皮肌炎</h2><ul><li>亚急性起病，<b>四肢近端对称性无力</b>（蹲起、上楼、梳头困难），可伴肌痛、吞咽困难</li>' +
      '<li>皮肌炎：<b>向阳疹</b>（上眼睑紫红色水肿性斑）、<b>Gottron 征</b>（掌指、指间关节伸侧紫红色丘疹）、V 字征、披肩征</li>' +
      '<li>检查：CK 升高、肌电图肌源性损害、肌活检炎性细胞浸润（皮肌炎束周萎缩）；抗 Jo-1 抗体（抗合成酶综合征，常伴间质性肺病）</li>' +
      '<li>治疗：<b>糖皮质激素首选</b>；免疫抑制剂、IVIG</li></ul><div class="box warn"><b class="t">易错</b>中老年皮肌炎要筛查恶性肿瘤。</div>',
    myotonia: '<h2>强直性肌营养不良（DM1）</h2><ul><li>常染色体显性，<b>DMPK 基因 CTG 重复扩增</b>，有遗传早现</li>' +
      '<li><b>肌强直</b>：握拳后不能立即松开；叩击大鱼际、舌出现肌球（叩击性肌强直）；寒冷加重，反复活动后减轻</li>' +
      '<li>肌萎缩无力：面肌、咀嚼肌、胸锁乳突肌、前臂和小腿远端 → <b>斧头脸</b>、鹅颈</li>' +
      '<li>多系统：<b>白内障</b>、前额秃、心脏传导阻滞（猝死）、糖尿病、睾丸萎缩、智能减退</li><li>肌电图：<b>肌强直放电</b></li></ul>',
    emg: '<h2>肌电图判读</h2><div class="tw"><table><tr><th></th><th>神经源性</th><th>肌源性</th></tr>' +
      '<tr><td>静息</td><td>纤颤电位、正锐波、束颤电位</td><td>多无（炎性肌病可有）</td></tr>' +
      '<tr><td>运动单位电位</td><td>时限增宽、波幅增高（巨大电位）</td><td>时限缩短、波幅降低、多相</td></tr>' +
      '<tr><td>募集</td><td>减少：单纯相、混合相</td><td>早期募集：低波幅干扰相</td></tr>' +
      '<tr><td>见于</td><td>前角细胞病、神经根、周围神经病</td><td>肌营养不良、肌炎</td></tr></table></div>' +
      '<p>神经肌肉接头病用重复神经电刺激：MG 低频递减、LEMS 高频递增，见 <a href="nmj.html#rns">神经肌肉接头页</a>。</p>',
    approach: '<h2>无力定位的四问</h2><ol><li>有感觉障碍 → 周围神经或神经根</li><li>无力波动（晨轻暮重、疲劳试验）→ 神经肌肉接头</li><li>近端对称 + CK 高 → 肌病</li><li>远端萎缩 + 肌束颤动、感觉正常 → 前角细胞（运动神经元病）</li></ol>' +
      '<div class="box tip"><b class="t">再加一条</b>有锥体束征、感觉平面、括约肌障碍 → 不是周围性，回到脊髓或脑去找病灶。</div>'
  };
  Sh.mount({
    title: '肌肉疾病与肌电图',
    sub: 'Gowers 征与 Duchenne 肌营养不良；四种肌营养不良；多发性肌炎与皮肌炎；强直性肌营养不良；肌电图神经源性与肌源性；无力定位四问',
    items: ITEMS, defaultId: 'dmd', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'mA', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:var(--mut)' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '肌营养不良'
  });
})();
