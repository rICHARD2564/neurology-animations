(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'muscles', name: '六条眼外肌与 H 形检查', short: '眼外肌', group: '眼外肌', cap: '外直肌—展神经，上斜肌—滑车神经，其余四条和上睑提肌—动眼神经（LR6 SO4）', tourMs: 12000 },
    { id: 'cn3', name: '动眼神经麻痹：瞳孔受累还是回避', short: '动眼神经', group: '三对神经', cap: '上睑下垂、眼球外下斜、瞳孔散大；瞳孔受累先想后交通动脉瘤、钩回疝，瞳孔回避多为糖尿病', tourMs: 12000 },
    { id: 'cn4', name: '滑车神经麻痹：下楼梯复视', short: '滑车神经', group: '三对神经', cap: '患眼上斜视，向内下方看时垂直复视最重；头向健侧倾斜可代偿', tourMs: 11000 },
    { id: 'cn6', name: '展神经麻痹：内斜视、外展不能', short: '展神经', group: '三对神经', cap: '患眼内斜视、外展不能，向患侧看时水平复视加重；颅内压增高时常受累（假性定位体征）', tourMs: 11000 },
    { id: 'diplopia', name: '复视像分析：谁是麻痹眼', short: '复视像', group: '三对神经', cap: '复视像分离最大的方向 = 麻痹肌作用方向；周边的像属于麻痹眼', tourMs: 11000 },
    { id: 'ino', name: '核间性眼肌麻痹：内侧纵束', short: '核间性眼肌麻痹', group: '核上与核间', cap: '向健侧看时病灶侧眼不能内收、对侧眼外展伴眼震；辐辏保留；青年双侧想多发性硬化', tourMs: 12000 },
    { id: 'gaze', name: '共同偏视：看病灶还是看偏瘫', short: '共同偏视', group: '核上与核间', cap: '大脑半球破坏性病灶双眼看向病灶；脑桥病灶看向偏瘫侧；刺激性病灶反过来', tourMs: 9000 },
    { id: 'parinaud', name: 'Parinaud 综合征：上视不能', short: 'Parinaud', group: '核上与核间', cap: '中脑背侧（上丘、顶盖前区）：双眼上视不能、光-近反射分离、辐辏-回缩性眼震；常见松果体瘤', tourMs: 10000 },
    { id: 'horner', name: 'Horner 综合征 vs 动眼神经麻痹', short: 'Horner', group: '瞳孔与海绵窦', cap: 'Horner：轻度上睑下垂、瞳孔缩小、眼球内陷、面部少汗；动眼神经麻痹：完全下垂、瞳孔散大', tourMs: 11000 },
    { id: 'cavernous', name: '海绵窦、眶上裂与眶尖综合征', short: '海绵窦', group: '瞳孔与海绵窦', cap: '海绵窦：Ⅲ、Ⅳ、Ⅵ、V1（偏后者累及 V2、V3）+ 突眼、结膜水肿；眶上裂：Ⅲ、Ⅳ、Ⅵ、V1；眶尖：再加视神经', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '支配上斜肌的神经是', o: ['动眼神经', '滑车神经', '展神经', '三叉神经', '面神经'], a: 1, why: '外直肌—展神经（Ⅵ），上斜肌—滑车神经（Ⅳ），其余眼外肌和上睑提肌—动眼神经（Ⅲ）。', id: 'muscles' },
    { q: '眼球向外下方注视时，主要收缩的是', o: ['上直肌', '下直肌', '上斜肌', '下斜肌', '内直肌'], a: 1, why: '直肌在外展位时上下转作用最强（上直肌外上、下直肌外下）；斜肌在内收位最强（下斜肌内上、上斜肌内下）。', id: 'muscles' },
    { q: '右侧动眼神经完全麻痹，右眼位置为', o: ['内上斜', '内下斜', '外上斜', '外下斜', '正中位'], a: 3, why: '只剩外直肌（Ⅵ）和上斜肌（Ⅳ）的作用，眼球被拉向外下方。', id: 'cn3' },
    { q: '突发头痛伴一侧上睑下垂、瞳孔散大，首先应警惕', o: ['糖尿病性动眼神经麻痹', '后交通动脉瘤', '重症肌无力', 'Horner 综合征', '眼肌型偏头痛'], a: 1, why: '支配瞳孔的副交感纤维位于动眼神经表层，外部压迫（动脉瘤、钩回疝）时瞳孔最先受累。', id: 'cn3' },
    { q: '糖尿病引起的动眼神经麻痹，最常见的特点是', o: ['瞳孔散大最早出现', '瞳孔常不受累（瞳孔回避）', '伴视力下降', '伴面部少汗', '双侧对称'], a: 1, why: '微血管缺血主要累及神经中央部，表层瞳孔纤维多保留。', id: 'cn3' },
    { q: '下楼梯、看书时出现垂直复视，头常向健侧倾斜，最可能是', o: ['动眼神经麻痹', '滑车神经麻痹', '展神经麻痹', '核间性眼肌麻痹', 'Horner 综合征'], a: 1, why: '上斜肌使眼球向内下转并内旋，麻痹后向内下方看时复视最重。', id: 'cn4' },
    { q: '颅内压增高时最容易出现的脑神经麻痹（假性定位体征）是', o: ['动眼神经', '滑车神经', '展神经', '面神经', '舌下神经'], a: 2, why: '展神经颅内行程最长，跨过颞骨岩尖，脑干下移时易被牵拉。', id: 'cn6' },
    { q: '右眼内斜视，向右看时水平复视加重，周边的像来自右眼，麻痹的是', o: ['右侧内直肌', '右侧外直肌', '左侧外直肌', '右侧上斜肌', '左侧内直肌'], a: 1, why: '分离最大的方向是向右（右外直肌作用方向），周边像属于麻痹眼（右眼）→ 右展神经麻痹。', id: 'diplopia' },
    { q: '向右侧注视时左眼不能内收，右眼外展伴水平眼震，辐辏正常，病变在', o: ['左侧动眼神经核', '左侧内侧纵束', '右侧内侧纵束', '右侧展神经核', '左侧额叶眼区'], a: 1, why: '核间性眼肌麻痹：病灶侧（内收不能的一侧）内侧纵束受损；辐辏不经过内侧纵束，故保留。', id: 'ino' },
    { q: '青年人出现双侧核间性眼肌麻痹，最常见的病因是', o: ['脑干梗死', '多发性硬化', '重症肌无力', '糖尿病', '颅内压增高'], a: 1, why: '青年双侧 INO 首先考虑多发性硬化；老年单侧多为脑干梗死。', id: 'ino' },
    { q: '右侧基底节-额叶大量出血，昏迷，双眼最可能', o: ['向左侧凝视', '向右侧凝视', '向上凝视', '向下凝视', '眼球浮动'], a: 1, why: '大脑半球破坏性病灶：双眼看向病灶侧（背离偏瘫侧）。', id: 'gaze' },
    { q: '右侧脑桥病变出现左侧偏瘫，双眼凝视方向为', o: ['向右（病灶侧）', '向左（偏瘫侧）', '向上', '向下', '不受影响'], a: 1, why: '脑桥侧视中枢（PPRF）管向同侧看，受损后双眼偏向对侧，即看向偏瘫侧。', id: 'gaze' },
    { q: '双眼上视不能、瞳孔对光反射消失而调节反射存在，见于', o: ['延髓背外侧综合征', '中脑背侧（Parinaud）综合征', '海绵窦综合征', 'Horner 综合征', '一个半综合征'], a: 1, why: '上丘、顶盖前区受压（松果体瘤最常见），出现垂直凝视麻痹和光-近反射分离。', id: 'parinaud' },
    { q: 'Horner 综合征不包括', o: ['瞳孔缩小', '眼裂变小', '眼球内陷', '同侧面部少汗', '瞳孔散大'], a: 4, why: '交感神经支配瞳孔开大肌；受损后瞳孔缩小。瞳孔散大见于动眼神经麻痹。', id: 'horner' },
    { q: '眶尖综合征与眶上裂综合征的主要区别是前者有', o: ['眼球运动障碍', '上睑下垂', '视力障碍（视神经受累）', '额部感觉减退', '瞳孔散大'], a: 2, why: '眶尖：Ⅱ、Ⅲ、Ⅳ、Ⅵ、V1；眶上裂：Ⅲ、Ⅳ、Ⅵ、V1，无视神经。', id: 'cavernous' }
  ];
  var L = {}, seq = null;
  var R = { muscles: rMus, cn3: rCn3, cn4: rCn4, cn6: rCn6, diplopia: rDip, ino: rIno, gaze: rGaze, parinaud: rPar, horner: rHor, cavernous: rCav };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + 6; }); return y; }

  /* ---------- 双眼组件（面对患者：患者右眼在画面左边） ---------- */
  var eid = 0;
  function Eyes(g, cx, cy, s, face) {
    var G = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), id = 'ey' + (++eid);
    if (face) {
      S('path', { d: 'M-128,-78 C-128,-98 -110,-106 -90,-106 L90,-106 C110,-106 128,-98 128,-78 L128,40 C128,62 110,72 90,72 L-90,72 C-110,72 -128,62 -128,40 Z', class: 'face' }, G);
      S('path', { d: 'M-8,-12 C-12,16 -20,34 -14,48 C-8,54 8,54 14,48', class: 'nose' }, G);
    }
    var E = {}, st = {};
    ['R', 'L'].forEach(function (k) {
      var x = k === 'R' ? -62 : 62, d = 'M' + (x - 42) + ',0 C' + (x - 24) + ',-25 ' + (x + 24) + ',-25 ' + (x + 42) + ',0 C' + (x + 24) + ',23 ' + (x - 24) + ',23 ' + (x - 42) + ',0 Z';
      var cp = S('clipPath', { id: id + k }, G); S('path', { d: d }, cp);
      S('path', { d: d, class: 'scl' }, G);
      var ig = S('g', { 'clip-path': 'url(#' + id + k + ')' }, G), e = E[k] = { x: x, ig: ig };
      e.iris = S('circle', { cx: x, cy: 0, r: 16, class: 'iri' }, ig);
      e.pup = S('circle', { cx: x, cy: 0, r: 6, class: 'pup' }, ig);
      e.gl = S('circle', { cx: x + 5, cy: -5, r: 2.4, fill: '#fff', opacity: .85 }, ig);
      e.lid = S('rect', { x: x - 46, y: -28, width: 92, height: 6, class: 'lid' }, ig);
      e.lm = S('line', { x1: x - 44, x2: x + 44, y1: -22, y2: -22, class: 'lidm' }, ig);
      S('path', { d: d, class: 'eyeline' }, G);
      S('path', { d: 'M' + (x - 38) + ',-40 Q' + x + ',-54 ' + (x + 38) + ',-40', class: 'brow' }, G);
      st[k] = { gx: 0, gy: 0, pt: 0, pu: 1, ny: 0 };
    });
    function draw(k) {
      var e = E[k], q = st[k], ix = e.x + q.gx * 24 + (q.ny || 0), iy = q.gy * 14;
      e.iris.setAttribute('cx', ix.toFixed(2)); e.iris.setAttribute('cy', iy.toFixed(2));
      e.pup.setAttribute('cx', ix.toFixed(2)); e.pup.setAttribute('cy', iy.toFixed(2)); e.pup.setAttribute('r', (6 * q.pu).toFixed(2));
      e.gl.setAttribute('cx', (ix + 5).toFixed(2)); e.gl.setAttribute('cy', (iy - 5).toFixed(2));
      var h = Math.max(0, 6 + q.pt * 40); e.lid.setAttribute('height', h.toFixed(2)); var ly = -28 + h; e.lm.setAttribute('y1', ly.toFixed(2)); e.lm.setAttribute('y2', ly.toFixed(2));
    }
    draw('R'); draw('L');
    var api = { g: G, st: st, E: E, set: function (k, p) { for (var a in p) st[k][a] = p[a]; draw(k); }, both: function (p) { api.set('R', p); api.set('L', p); } };
    return api;
  }
  // 麻痹眼的实际眼位（输入：目标方向，画面坐标；患者右眼“向外” = 画面左 = gx 负）
  var PAL = {
    cn3R: function (x) { return [Math.min(x, -0.5), 0.35]; },
    cn4R: function (x, y) { var gy = y - 0.15; if (x > 0 && y > 0) gy = -0.15 + y * (1 - 0.85 * x); else if (x > 0) gy -= 0.12 * x; return [x, gy]; },
    cn6R: function (x, y) { return [x >= 0.22 ? x : 0.22 + (x - 0.22) * 0.12, y]; }
  };
  function grid9(g, x0, y0, w, h, pal, extra) {
    var cells = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
      var cx = x0 + w / 6 + c * w / 3, cy = y0 + h / 6 + r * h / 3, e = Eyes(g, cx, cy, .46), gx = c - 1, gy = r - 1, p = PAL[pal](gx, gy);
      e.set('L', { gx: gx, gy: gy }); e.set('R', Object.assign({ gx: p[0], gy: p[1] }, extra || {}));
      cells.push(e);
    }
    for (var i = 1; i < 3; i++) { S('line', { x1: x0 + i * w / 3, y1: y0, x2: x0 + i * w / 3, y2: y0 + h, stroke: 'var(--line)' }, g); S('line', { x1: x0, y1: y0 + i * h / 3, x2: x0 + w, y2: y0 + i * h / 3, stroke: 'var(--line)' }, g); }
    return cells;
  }
  // 目标轨迹：关键帧 [[时间, x, y], ...]
  function track(keys, t) {
    if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
    for (var i = 1; i < keys.length; i++) if (t <= keys[i][0]) { var a = keys[i - 1], b = keys[i], f = ease((t - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], f), lerp(a[2], b[2], f)]; }
    var z = keys[keys.length - 1]; return [z[1], z[2]];
  }

  /* ---------- 六条眼外肌 ---------- */
  var MN = { LR: ['外直肌', 'Ⅵ'], MR: ['内直肌', 'Ⅲ'], SR: ['上直肌', 'Ⅲ'], IR: ['下直肌', 'Ⅲ'], IO: ['下斜肌', 'Ⅲ'], SO: ['上斜肌', 'Ⅳ'] };
  var NC = { 'Ⅵ': 'var(--org)', 'Ⅳ': 'var(--cn)', 'Ⅲ': 'var(--stt)' };
  function musOf(eye, x, y) {
    var out = eye === 'R' ? -x : x; // >0 表示向外
    if (Math.abs(x) < .3 && Math.abs(y) < .3) return null;
    if (Math.abs(y) < .3) return out > 0 ? 'LR' : 'MR';
    if (out > .3) return y < 0 ? 'SR' : 'IR';
    if (out < -.3) return y < 0 ? 'IO' : 'SO';
    return y < 0 ? 'SR' : 'IR';
  }
  function rMus() {
    var g = L.root;
    title('六条眼外肌：顺着“H”形看一圈');
    var cx = 290, cy = 178;
    S('path', { d: 'M' + (cx - 230) + ',' + (cy - 96) + ' L' + (cx - 230) + ',' + (cy + 96) + ' M' + (cx - 230) + ',' + cy + ' L' + (cx + 230) + ',' + cy + ' M' + (cx + 230) + ',' + (cy - 96) + ' L' + (cx + 230) + ',' + (cy + 96), class: 'hpath' }, g);
    var ey = Eyes(g, cx, cy, 1.0, true);
    T(g, cx - 62, cy - 78, '右眼', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'halo' }); T(g, cx + 62, cy - 78, '左眼', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'halo' });
    var tgt = S('circle', { r: 9, class: 'tgt' }, g);
    var lR = T(g, cx - 72, cy + 104, '', { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' }), lL = T(g, cx + 72, cy + 104, '', { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' });
    // 右上：作用方向图
    var arrows = {};
    [['R', 650], ['L', 830]].forEach(function (a) {
      var ex = a[1], eyY = 140, k = a[0];
      S('circle', { cx: ex, cy: eyY, r: 20, class: 'scl', stroke: 'var(--edge)' }, g); S('circle', { cx: ex, cy: eyY, r: 8, class: 'iri' }, g);
      T(g, ex, 76, k === 'R' ? '右眼' : '左眼', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
      ['LR', 'MR', 'SR', 'IR', 'IO', 'SO'].forEach(function (m) {
        var outS = k === 'R' ? -1 : 1, dir = { LR: [outS, 0], MR: [-outS, 0], SR: [outS * .7, -.7], IR: [outS * .7, .7], IO: [-outS * .7, -.7], SO: [-outS * .7, .7] }[m];
        var x2 = ex + dir[0] * 62, y2 = eyY + dir[1] * 62, c = NC[MN[m][1]];
        var p = S('path', { d: 'M' + (ex + dir[0] * 24) + ',' + (eyY + dir[1] * 24) + ' L' + x2 + ',' + y2, class: 'arrM', stroke: c, opacity: .45, 'marker-end': 'url(#eA)' }, g);
        var lt = T(g, x2 + dir[0] * 14, y2 + dir[1] * 12 + 4, MN[m][0].slice(0, 2), { 'font-size': 12, 'text-anchor': 'middle', fill: c, opacity: .7 });
        arrows[k + m] = [p, lt];
      });
    });
    T(g, 740, 252, 'LR6 SO4：外直六、上斜四，其余都归动眼', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b' });
    T(g, 740, 274, '直肌在外展位、斜肌在内收位升降作用最强', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var CARDS = [['LR', '外展', '只管水平外展'], ['MR', '内收', '只管水平内收'], ['SR', '上转（外展位最强）', '兼内旋、内收'], ['IR', '下转（外展位最强）', '兼外旋、内收'], ['SO', '下转（内收位最强）', '兼内旋、外展；Ⅳ 交叉支配对侧'], ['IO', '上转（内收位最强）', '兼外旋、外展']];
    var cards = {};
    CARDS.forEach(function (c, i) {
      var x = 20 + (i % 3) * 310, y = 318 + Math.floor(i / 3) * 108, G = S('g', null, g), nm = MN[c[0]];
      var rc = S('rect', { x: x, y: y, width: 300, height: 100, rx: 10, class: 'mcard' }, G);
      T(G, x + 14, y + 28, nm[0], { 'font-size': 16, class: 't-b', fill: NC[nm[1]] });
      T(G, x + 84, y + 28, ({ 'Ⅵ': '展神经 Ⅵ', 'Ⅳ': '滑车神经 Ⅳ', 'Ⅲ': '动眼神经 Ⅲ' })[nm[1]], { 'font-size': 13, class: 't-mut' });
      T(G, x + 14, y + 56, c[1], { 'font-size': 14 });
      T(G, x + 14, y + 80, c[2], { 'font-size': 12.5, class: 't-mut' });
      cards[c[0]] = rc;
    });
    var K = [[0, 0, 0], [800, -1, 0], [1600, -1, 0], [2300, -1, -1], [3100, -1, -1], [3800, -1, 1], [4600, -1, 1], [5300, -1, 0], [5800, 0, 0], [6600, 1, 0], [7400, 1, 0], [8100, 1, -1], [8900, 1, -1], [9600, 1, 1], [10400, 1, 1], [11100, 1, 0], [11600, 0, 0]];
    var last = '';
    seq.tick = function (t) {
      var p = track(K, t % 12000);
      tgt.setAttribute('cx', (cx + p[0] * 230).toFixed(1)); tgt.setAttribute('cy', (cy + p[1] * 96).toFixed(1));
      ey.both({ gx: p[0], gy: p[1] });
      var mr = musOf('R', p[0], p[1]), ml = musOf('L', p[0], p[1]), key = mr + ml;
      if (key !== last) {
        last = key;
        lR.textContent = mr ? MN[mr][0] + '（' + MN[mr][1] + '）' : '第一眼位'; lR.setAttribute('fill', mr ? NC[MN[mr][1]] : 'var(--mut)');
        lL.textContent = ml ? MN[ml][0] + '（' + MN[ml][1] + '）' : '第一眼位'; lL.setAttribute('fill', ml ? NC[MN[ml][1]] : 'var(--mut)');
        for (var a in arrows) { var on = a === 'R' + mr || a === 'L' + ml; arrows[a][0].setAttribute('opacity', on ? 1 : .35); arrows[a][0].setAttribute('stroke-width', on ? 5 : 3); arrows[a][1].setAttribute('opacity', on ? 1 : .55); }
        for (var m in cards) cards[m].setAttribute('class', 'mcard' + (m === mr || m === ml ? ' on' : ''));
      }
    };
  }

  /* ---------- 三对神经共用：脸 + 九方位 ---------- */
  function palsyScene(pal, base, keys, opts) {
    var g = L.root, cx = 245, cy = 150;
    var ey = Eyes(g, cx, cy, 1.2, true);
    T(g, cx - 74, 40, '右眼', { 'font-size': 12.5, 'text-anchor': 'middle', fill: '#3b1f16' }); T(g, cx + 74, 40, '左眼', { 'font-size': 12.5, 'text-anchor': 'middle', fill: '#3b1f16' });
    var tgt = S('circle', { r: 9, class: 'tgt' }, g);
    var stl = T(g, cx, 262, '', { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' });
    S('rect', { x: 508, y: 50, width: 432, height: 226, rx: 12, class: 'pc' }, g);
    T(g, 524, 74, opts.gridTitle, { 'font-size': 14, class: 't-b' });
    grid9(g, 516, 84, 416, 186, pal, opts.gridExtra);
    seq.ey = ey;
    return function (t, u) {
      var p = track(keys, u), q = PAL[pal](p[0], p[1]);
      tgt.setAttribute('cx', (cx + p[0] * 200).toFixed(1)); tgt.setAttribute('cy', (cy + p[1] * 86).toFixed(1));
      ey.set('L', { gx: p[0], gy: p[1] });
      var extra = opts.state ? opts.state(u) : {};
      ey.set('R', Object.assign({ gx: q[0], gy: q[1] }, base, extra));
      var lab = opts.label(p[0], p[1], u); stl.textContent = lab[0]; stl.setAttribute('fill', lab[1] || 'var(--ink)');
    };
  }
  function rCn3() {
    var g = L.root;
    var K = [[0, 0, 0], [2600, 0, 0], [3300, -1, 0], [4300, -1, 0], [5000, 1, 0], [6000, 1, 0], [6700, 0, -1], [7600, 0, -1], [8300, 0, 1], [9200, 0, 1], [9900, 0, 0]];
    var sc = palsyScene('cn3R', { pu: 1.8 }, K, {
      gridTitle: '九个注视方向（检查者已提起右上睑）', gridExtra: { pt: .1, pu: 1.8 },
      state: function (u) { return { pt: u < 1200 ? .88 : u < 2200 ? .88 - .76 * ease((u - 1200) / 1000) : u < 10400 ? .12 : .12 + .76 * ease((u - 10400) / 900) }; },
      label: function (x, y, u) { if (u < 1300) return ['右眼：上睑几乎完全下垂', 'var(--lesion)']; if (u < 2600) return ['提起上睑：外下斜、瞳孔散大', 'var(--lesion)']; if (x < -.5) return ['向右看：右眼外展正常（Ⅵ）', 'var(--ok)']; if (x > .5) return ['向左看：右眼不能内收', 'var(--lesion)']; if (y < -.5) return ['向上看：右眼不能上转', 'var(--lesion)']; if (y > .5) return ['向下看：右眼不能下转', 'var(--lesion)']; return ['', null]; }
    });
    // 下：瞳孔受累 vs 回避
    var C = [{ x: 20, t: '外部压迫：瞳孔先受累', s: '后交通动脉瘤、钩回疝', comp: true }, { x: 260, t: '微血管缺血：瞳孔回避', s: '糖尿病、高血压', comp: false }];
    seq.nv = C.map(function (c) {
      var G = S('g', null, g), ncx = c.x + 112, ncy = 420;
      S('rect', { x: c.x, y: 290, width: 230, height: 240, rx: 12, class: 'pc' }, G);
      T(G, c.x + 14, 314, c.t, { 'font-size': 14.5, class: 't-b', fill: c.comp ? 'var(--lesion)' : 'var(--ok)' });
      T(G, c.x + 14, 334, c.s, { 'font-size': 12.5, class: 't-mut' });
      S('circle', { cx: ncx, cy: ncy, r: 52, class: 'nerveX' }, G);
      var ring = S('circle', { cx: ncx, cy: ncy, r: 48, class: 'pupf' }, G);
      var core = S('circle', { cx: ncx, cy: ncy, r: 0, class: 'lesw' }, G);
      var an = c.comp ? S('circle', { cx: ncx + 62, cy: ncy - 30, r: 0, fill: '#e05a4f', 'fill-opacity': .7, stroke: '#b8372d', 'stroke-width': 2 }, G) : null;
      T(G, c.x + 14, 512, c.comp ? '表层瞳孔纤维先被压 → 瞳孔散大' : '中央缺血，表层保留 → 瞳孔正常', { 'font-size': 12.5 });
      return { ring: ring, core: core, an: an, comp: c.comp };
    });
    T(g, 132, 486, '橙环：副交感（瞳孔）纤维在表层', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    var y = bullets(g, 510, 312, ['动眼神经支配：上睑提肌、上直肌、内直肌、下直肌、下斜肌 + 瞳孔括约肌、睫状肌（副交感）', '完全麻痹：上睑下垂、外下斜视、瞳孔散大、对光及调节反射消失、复视', '瞳孔受累 → 先排除后交通动脉瘤（急查 CTA）；昏迷 + 一侧瞳孔散大 → 钩回疝', '核性（中脑）病变常双侧、部分性；Weber 综合征：同侧Ⅲ + 对侧偏瘫'], 420, 13.5);
    seq.tick = function (t) {
      var u = t % 11400; sc(t, u);
      var f = Math.min(1, t / 3500);
      seq.nv.forEach(function (n) {
        if (n.comp) { n.an.setAttribute('r', (26 * f).toFixed(1)); n.ring.setAttribute('stroke', f > .5 ? 'var(--lesion)' : 'var(--org)'); n.ring.setAttribute('stroke-dasharray', f > .5 ? '40 260' : 'none'); }
        else n.core.setAttribute('r', (30 * f).toFixed(1));
      });
    };
  }
  function rCn4() {
    var g = L.root;
    var K = [[0, 0, 0], [1500, 0, 0], [2300, 1, 1], [4300, 1, 1], [5000, -1, 1], [6400, -1, 1], [7100, 0, 0]];
    var sc = palsyScene('cn4R', {}, K, {
      gridTitle: '九个注视方向（右侧滑车神经麻痹）',
      label: function (x, y) { if (x > .5 && y > .5) return ['向左下看：右眼不能下转，复视最重', 'var(--lesion)']; if (x < -.5 && y > .5) return ['向右下看：基本正常', 'var(--ok)']; return ['第一眼位：右眼略高（上斜视）', 'var(--lesion)']; }
    });
    // 右下：歪头
    S('rect', { x: 508, y: 290, width: 432, height: 240, rx: 12, class: 'pc' }, g);
    T(g, 524, 314, '歪头试验（Bielschowsky）', { 'font-size': 14, class: 't-b' });
    var heads = [{ x: 620, a: -16, t: '头向健侧（左）倾', s: '复视减轻 → 患者常这样代偿', c: 'var(--ok)' }, { x: 830, a: 16, t: '头向患侧（右）倾', s: '右眼更高，复视加重', c: 'var(--lesion)' }].map(function (h) {
      var G = S('g', null, g), hg = S('g', null, G);
      S('circle', { cx: h.x, cy: 400, r: 52, class: 'face' }, hg);
      S('circle', { cx: h.x - 20, cy: 390, r: 6, class: 'pup' }, hg); S('circle', { cx: h.x + 20, cy: h.a > 0 ? 386 : 390, r: 6, class: 'pup' }, hg);
      S('path', { d: 'M' + h.x + ',396 l-4,16 l8,0', class: 'nose' }, hg);
      T(G, h.x, 476, h.t, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: h.c });
      T(G, h.x, 498, h.s, { 'font-size': 12.5, 'text-anchor': 'middle' });
      return { hg: hg, h: h };
    });
    T(g, 620, 346, '（画面左 = 患者右）', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' });
    bullets(g, 24, 300, ['上斜肌：向内下方转眼并内旋 → 下楼梯、看书时垂直复视', '第一眼位患眼上斜视；向健侧下方看时分离最大', '头向健侧倾斜可减轻复视（代偿头位）', '滑车神经：最细长；唯一从脑干背侧出脑；交叉支配对侧上斜肌', '常见病因：头部外伤（最常见）、微血管病'], 460, 13.5);
    seq.tick = function (t) {
      var u = t % 7800; sc(t, u);
      var w = (t % 4000) / 4000, a = Math.sin(w * Math.PI * 2);
      heads.forEach(function (h) { h.hg.setAttribute('transform', 'rotate(' + (h.h.a * (.5 + .5 * Math.abs(a))).toFixed(1) + ' ' + h.h.x + ' 400)'); });
    };
  }
  function rCn6() {
    var g = L.root;
    var K = [[0, 0, 0], [1500, 0, 0], [2600, -1, 0], [5000, -1, 0], [5800, 1, 0], [7400, 1, 0], [8200, 0, 0]];
    var sc = palsyScene('cn6R', {}, K, {
      gridTitle: '九个注视方向（右侧展神经麻痹）',
      label: function (x) { if (x < -.5) return ['向右看：右眼不能外展，复视最重', 'var(--lesion)']; if (x > .5) return ['向左看：双眼正常，无复视', 'var(--ok)']; return ['第一眼位：右眼内斜视', 'var(--lesion)']; }
    });
    // 右下：颅内行程
    S('rect', { x: 508, y: 290, width: 432, height: 240, rx: 12, class: 'pc' }, g);
    T(g, 524, 314, '为什么颅高压时常累及展神经？', { 'font-size': 14, class: 't-b' });
    var B = S('g', null, g);
    S('path', { d: 'M560,470 L700,350 L760,350 L760,380 L640,500 Z', class: 'bone' }, B);
    T(B, 646, 470, '斜坡', { 'font-size': 12, class: 't-mut' });
    S('path', { d: 'M720,346 C740,334 770,332 790,340', class: 'bone', fill: 'none' }, B);
    T(B, 770, 330, '岩尖', { 'font-size': 12, class: 't-mut' });
    var stem = S('g', null, g);
    S('path', { d: 'M600,340 C620,330 650,334 660,350 L652,470 C640,480 616,480 606,470 Z', class: 'stem' }, stem);
    T(stem, 628, 410, '脑桥', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var nv = S('path', { d: 'M650,440 C680,420 700,380 724,350 C744,330 780,330 820,344 L880,356', class: 'nerve', stroke: 'var(--org)' }, g);
    T(g, 884, 352, '→ 眼', { 'font-size': 12.5, class: 't-mut' });
    var arr = S('path', { d: 'M560,330 L560,380', fill: 'none', stroke: 'var(--acc)', 'stroke-width': 3, 'marker-end': 'url(#eA)' }, g);
    T(g, 560, 400, '颅压↑', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--acc)' });
    Sh.block(g, 524, 500, '行程最长、跨过岩尖：脑干下移时被牵拉 → 单侧或双侧展神经麻痹，不代表病灶在此（假性定位体征）', { size: 12.5, width: 404, lh: 16 });
    bullets(g, 24, 300, ['外直肌麻痹 → 患眼内斜视、外展不能', '向患侧看时水平复视加重；常转头向患侧代偿', '病因：颅内压增高（假性定位）、海绵窦病变、岩尖炎（Gradenigo 综合征）、微血管病', '脑桥病变：Millard-Gubler（Ⅵ、Ⅶ + 对侧偏瘫）、Foville（加凝视麻痹）'], 460, 13.5);
    seq.tick = function (t) {
      var u = t % 9000; sc(t, u);
      var f = (t % 3000) / 3000, d = 18 * Math.sin(f * Math.PI);
      stem.setAttribute('transform', 'translate(0,' + d.toFixed(1) + ')');
      nv.setAttribute('d', 'M650,' + (440 + d).toFixed(1) + ' C680,' + (420 + d).toFixed(1) + ' 700,380 724,350 C744,330 780,330 820,344 L880,356');
      nv.setAttribute('stroke', d > 12 ? 'var(--lesion)' : 'var(--org)');
      arr.setAttribute('opacity', .4 + .6 * Math.sin(f * Math.PI));
    };
  }

  /* ---------- 复视像 ---------- */
  function rDip() {
    var g = L.root;
    title('复视像分析：分离最大的方向、周边的像');
    var cx = 245, cy = 176, ey = Eyes(g, cx, cy, 1.05, true);
    S('path', { d: 'M' + (cx - 65 - 46) + ',' + cy + ' C' + (cx - 65 - 28) + ',' + (cy - 28) + ' ' + (cx - 65 + 28) + ',' + (cy - 28) + ' ' + (cx - 65 + 46) + ',' + cy + ' C' + (cx - 65 + 28) + ',' + (cy + 26) + ' ' + (cx - 65 - 28) + ',' + (cy + 26) + ' ' + (cx - 65 - 46) + ',' + cy + ' Z', fill: 'var(--lesion)', 'fill-opacity': .25, stroke: 'var(--lesion)', 'stroke-width': 2 }, g);
    T(g, cx - 65, cy + 98, '右眼戴红玻璃', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--lesion)' });
    var tgt = S('circle', { r: 9, class: 'tgt' }, g);
    var stl = T(g, cx + 50, cy + 98, '', { 'font-size': 14.5, class: 't-b' });
    S('rect', { x: 508, y: 50, width: 432, height: 226, rx: 12, class: 'view' }, g);
    T(g, 524, 74, '患者自己看到的（第一人称）', { 'font-size': 13.5, class: 't-b', fill: '#e6ecee' });
    S('line', { x1: 724, y1: 90, x2: 724, y2: 266, stroke: '#2c3a3f', 'stroke-dasharray': '4 4' }, g);
    T(g, 520, 262, '左', { 'font-size': 12, fill: '#9aa9ae' }); T(g, 922, 262, '右', { 'font-size': 12, fill: '#9aa9ae' });
    var iW = S('circle', { cy: 180, r: 16, class: 'img' }, g), iR = S('circle', { cy: 180, r: 16, class: 'imgR', opacity: .85 }, g);
    var sepT = T(g, 724, 236, '', { 'font-size': 13, 'text-anchor': 'middle', fill: '#e6ecee' });
    S('circle', { cx: 540, cy: 104, r: 7, class: 'img' }, g); T(g, 552, 108, '左眼（真像）', { 'font-size': 12, fill: '#e6ecee' });
    S('circle', { cx: 660, cy: 104, r: 7, class: 'imgR' }, g); T(g, 672, 108, '右眼（红像）', { 'font-size': 12, fill: '#e6ecee' });
    var box = S('g', null, g);
    S('rect', { x: 20, y: 290, width: 920, height: 240, rx: 12, class: 'pc' }, box);
    var RL = [['① 分离最大的方向 = 麻痹肌的作用方向', '本例向右看时分开最远 → 管“向右”的肌肉：右外直肌或左内直肌'], ['② 周边（外侧）的像属于麻痹眼', '向右看时红像在更右边 → 红像属右眼 → 右外直肌（展神经）麻痹'], ['③ 内斜视 → 同侧复视；外斜视 → 交叉复视', '展神经麻痹患眼内斜，像落在同侧；动眼神经麻痹患眼外斜，像交叉'], ['④ 垂直复视看上下分离', '向内下方看分离最大 → 上斜肌（滑车神经）']];
    var rows = RL.map(function (r, i) { var G = S('g', { opacity: 0 }, box), y = 322 + i * 52; T(G, 36, y, r[0], { 'font-size': 15, class: 't-b', fill: i < 2 ? 'var(--acc)' : 'var(--ink)' }); T(G, 36, y + 22, r[1], { 'font-size': 13, class: 't-mut' }); return G; });
    var K = [[0, 0, 0], [1200, 0, 0], [2400, 1, 0], [3600, 1, 0], [4600, 0, 0], [5200, 0, 0], [7200, -1, 0], [10200, -1, 0], [10800, 0, 0]];
    seq.tick = function (t) {
      var u = t % 11000, p = track(K, u), q = PAL.cn6R(p[0], p[1]);
      tgt.setAttribute('cx', (cx + p[0] * 200).toFixed(1)); tgt.setAttribute('cy', cy);
      ey.set('L', { gx: p[0], gy: 0 }); ey.set('R', { gx: q[0], gy: 0 });
      var dev = p[0] - q[0], sep = Math.max(0, -dev) * 150;
      iW.setAttribute('cx', (724 - sep / 2).toFixed(1)); iR.setAttribute('cx', (724 + sep / 2).toFixed(1));
      sepT.textContent = sep < 6 ? '单像（不复视）' : '两像分开 ' + Math.round(sep / 15) + ' 格';
      stl.textContent = p[0] < -.5 ? '向右看：两像分开最远' : p[0] > .5 ? '向左看：两像重合' : '第一眼位：轻度分开'; stl.setAttribute('fill', p[0] > .5 ? 'var(--ok)' : 'var(--lesion)');
      fadeIn(rows, t, 600, 1400);
    };
  }

  /* ---------- 核间性眼肌麻痹 ---------- */
  function topEye(g, cx, cy) {
    var G = S('g', null, g);
    var lr = S('path', { d: 'M' + (cx - 30) + ',' + (cy + 14) + ' L' + (cx - 14) + ',' + (cy + 74), class: 'mus', 'stroke-width': 9 }, G);
    var mr = S('path', { d: 'M' + (cx + 30) + ',' + (cy + 14) + ' L' + (cx + 14) + ',' + (cy + 74), class: 'mus', 'stroke-width': 9 }, G);
    S('circle', { cx: cx, cy: cy, r: 34, class: 'globe' }, G);
    var cor = S('g', null, G); S('circle', { cx: cx, cy: cy - 34, r: 10, class: 'iri' }, cor); S('line', { x1: cx, y1: cy - 44, x2: cx, y2: cy - 70, stroke: 'var(--mut)', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }, cor);
    return { cor: cor, lr: lr, mr: mr, rot: function (a) { cor.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' ' + cx + ' ' + cy + ')'); } };
  }
  function rIno() {
    var g = L.root;
    S('rect', { x: 20, y: 18, width: 470, height: 512, rx: 12, class: 'pc' }, g);
    // 顶视眼球：右眼（画面左）外侧肌在左
    var eR = topEye(g, 150, 98), eL = topEye(g, 360, 98);
    // 左眼：内侧在画面左，交换肌肉标签
    T(g, 150, 46, '右眼', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' }); T(g, 360, 46, '左眼', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' });
    T(g, 104, 168, '外直', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); T(g, 196, 168, '内直', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 314, 168, '外直', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); T(g, 406, 168, '内直', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    // 注意：左眼的“外直”在画面右侧 → 交换两条肌肉的角色
    var lrL = eL.mr, mrL = eL.lr;
    S('path', { d: 'M176,196 C174,250 170,320 178,410 L332,410 C340,320 336,250 334,196 Z', class: 'stem' }, g);
    T(g, 168, 222, '中脑', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' }); T(g, 168, 360, '脑桥', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var N = { n3R: [225, 214], n3L: [285, 214], n6R: [218, 340], n6L: [292, 340], pR: [204, 378], pL: [306, 378] };
    S('ellipse', { cx: 225, cy: 214, rx: 16, ry: 11, class: 'nucl' }, g); S('ellipse', { cx: 285, cy: 214, rx: 16, ry: 11, class: 'nucl' }, g);
    S('ellipse', { cx: 218, cy: 340, rx: 15, ry: 11, class: 'nucl' }, g); S('ellipse', { cx: 292, cy: 340, rx: 15, ry: 11, class: 'nucl' }, g);
    S('ellipse', { cx: 204, cy: 378, rx: 15, ry: 10, class: 'pprf' }, g); S('ellipse', { cx: 306, cy: 378, rx: 15, ry: 10, class: 'pprf' }, g);
    T(g, 255, 244, 'Ⅲ 核', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); T(g, 255, 330, 'Ⅵ 核', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); T(g, 255, 398, 'PPRF', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    var P = {
      n6R: S('path', { d: 'M206,340 C150,336 110,300 112,240 C114,200 128,180 136,172', class: 'nerve', style: 'stroke:var(--org)' }, g),
      n6L: S('path', { d: 'M304,340 C360,336 400,300 398,240 C396,200 382,180 374,172', class: 'nerve', style: 'stroke:var(--org)' }, g),
      n3R: S('path', { d: 'M222,204 C206,190 180,180 164,172', class: 'nerve' }, g),
      n3L: S('path', { d: 'M288,204 C304,190 330,180 346,172', class: 'nerve' }, g),
      mlfL: S('path', { d: 'M226,334 C246,330 266,320 276,300 L284,226', class: 'mlf' }, g),
      mlfR: S('path', { d: 'M284,334 C264,330 244,320 234,300 L226,226', class: 'mlf' }, g)
    };
    S('path', { d: 'M266,252 l18,18 m0,-18 l-18,18', class: 'xx' }, g);
    T(g, 296, 266, '左侧 MLF 病变', { 'font-size': 12.5, class: 't-b', fill: 'var(--lesion)' });
    T(g, 255, 424, '内侧纵束（MLF，橙）连接对侧Ⅵ核与Ⅲ核', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var sigs = [0, 1, 2].map(function () { return S('circle', { r: 6, class: 'sig', opacity: 0 }, g); });
    var cmd = T(g, 255, 452, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    var res = Sh.block(g, 40, 482, '', { size: 1 });
    var resT = T(g, 255, 482, '', { 'font-size': 13, 'text-anchor': 'middle' }), resT2 = T(g, 255, 504, '', { 'font-size': 13, 'text-anchor': 'middle' });
    // 右：正面观
    var ey = Eyes(g, 720, 120, 1.0, true);
    var tgt = S('circle', { r: 8, class: 'tgt' }, g);
    var near = S('g', { opacity: 0 }, g); S('rect', { x: 708, y: 196, width: 24, height: 34, rx: 4, fill: 'var(--acc)' }, near); T(near, 744, 220, '近处目标', { 'font-size': 12, fill: 'var(--acc)' });
    var y = bullets(g, 510, 262, ['向右看（健侧）：左眼不能内收（病灶侧），右眼外展伴单眼水平眼震', '向左看：正常', '辐辏：双眼内收正常 → 内直肌和Ⅲ核本身没坏', '双侧 INO：青年人首先想多发性硬化；老年单侧多为脑干梗死', '再加上同侧 PPRF / Ⅵ核 → 一个半综合征'], 420, 13.5);
    function along(path, f, dot) { if (f < 0 || f > 1) { dot.setAttribute('opacity', 0); return; } var l = path.getTotalLength(), q = path.getPointAtLength(l * f); dot.setAttribute('cx', q.x.toFixed(1)); dot.setAttribute('cy', q.y.toFixed(1)); dot.setAttribute('opacity', 1); }
    function hl(list) { for (var k in P) P[k].classList.toggle('dim', list.indexOf(k) < 0); }
    seq.tick = function (t) {
      var u = t % 12000, gxR = 0, gxL = 0, ny = 0, s = 'rest';
      if (u >= 900 && u < 4500) s = 'right'; else if (u >= 5300 && u < 8300) s = 'left'; else if (u >= 8800 && u < 11200) s = 'conv';
      var w;
      if (s === 'right') {
        w = Math.min(1, (u - 900) / 900); gxR = -w; gxL = 0; ny = w > .9 ? 3 * Math.sin(u / 45) * (((u / 260) % 1) < .7 ? 1 : -1) : 0;
        hl(['n6R', 'mlfL']); cmd.textContent = '命令：向右看 → 右侧 PPRF'; cmd.setAttribute('fill', 'var(--ink)');
        resT.textContent = '右眼外展 ✓（伴眼震）'; resT.setAttribute('fill', 'var(--ok)'); resT2.textContent = '左眼内收 ✗（信号在 MLF 中断）'; resT2.setAttribute('fill', 'var(--lesion)');
        var f = ((u - 900) % 1400) / 1400; along(P.n6R, f * 1.5 - .5, sigs[0]); along(P.mlfL, Math.min(f * 1.5 - .5, .5), sigs[1]); sigs[2].setAttribute('opacity', 0);
        if (f * 1.5 - .5 > .5) sigs[1].setAttribute('opacity', 0);
        eR.lr.style.strokeWidth = 13; eR.mr.style.strokeWidth = 9; mrL.style.strokeWidth = 9; lrL.style.strokeWidth = 9;
      } else if (s === 'left') {
        w = Math.min(1, (u - 5300) / 900); gxR = w; gxL = w;
        hl(['n6L', 'mlfR', 'n3R']); cmd.textContent = '命令：向左看 → 左侧 PPRF'; cmd.setAttribute('fill', 'var(--ink)');
        resT.textContent = '左眼外展 ✓'; resT.setAttribute('fill', 'var(--ok)'); resT2.textContent = '右眼内收 ✓（右侧 MLF 完好）'; resT2.setAttribute('fill', 'var(--ok)');
        var f2 = ((u - 5300) % 1400) / 1400; along(P.n6L, f2, sigs[0]); along(P.mlfR, f2, sigs[1]); along(P.n3R, f2 * 1.6 - .6, sigs[2]);
        eR.mr.style.strokeWidth = 13; lrL.style.strokeWidth = 13; eR.lr.style.strokeWidth = 9; mrL.style.strokeWidth = 9;
      } else if (s === 'conv') {
        w = Math.min(1, (u - 8800) / 800); gxR = .55 * w; gxL = -.55 * w;
        hl(['n3R', 'n3L']); cmd.textContent = '命令：看近处（辐辏）→ 中脑直接到双侧Ⅲ核'; cmd.setAttribute('fill', 'var(--ink)');
        resT.textContent = '双眼内收 ✓'; resT.setAttribute('fill', 'var(--ok)'); resT2.textContent = '辐辏不经过 MLF，所以保留'; resT2.setAttribute('fill', 'var(--ok)');
        var f3 = ((u - 8800) % 1200) / 1200; along(P.n3R, f3, sigs[0]); along(P.n3L, f3, sigs[1]); sigs[2].setAttribute('opacity', 0);
        eR.mr.style.strokeWidth = 13; mrL.style.strokeWidth = 13; eR.lr.style.strokeWidth = 9; lrL.style.strokeWidth = 9;
      } else {
        hl(['n6R', 'n6L', 'n3R', 'n3L', 'mlfL', 'mlfR']); cmd.textContent = '第一眼位'; cmd.setAttribute('fill', 'var(--mut)'); resT.textContent = ''; resT2.textContent = '';
        sigs.forEach(function (d) { d.setAttribute('opacity', 0); });
        eR.lr.style.strokeWidth = 9; eR.mr.style.strokeWidth = 9; mrL.style.strokeWidth = 9; lrL.style.strokeWidth = 9;
      }
      eR.rot(gxR * 32); eL.rot(gxL * 32);
      ey.set('R', { gx: gxR, ny: ny }); ey.set('L', { gx: gxL });
      var tx = s === 'right' ? -1 : s === 'left' ? 1 : 0;
      tgt.setAttribute('cx', 720 + tx * 170); tgt.setAttribute('cy', 120); tgt.setAttribute('opacity', s === 'conv' ? 0 : 1);
      near.setAttribute('opacity', s === 'conv' ? 1 : 0);
    };
  }

  /* ---------- 共同偏视 ---------- */
  function rGaze() {
    var g = L.root;
    title('共同偏视：大脑看病灶，脑桥看偏瘫');
    var C = [
      { t: '额叶侧视中枢：破坏性', s: '例：右侧额叶/基底节大量出血', dir: -1, k: 'cx', rule: '双眼看向病灶（右）', rule2: '= 背离偏瘫侧（左）', c: 'var(--lesion)' },
      { t: '额叶侧视中枢：刺激性', s: '例：右侧额叶癫痫发作', dir: 1, k: 'cx', rule: '双眼看向病灶对侧（左）', rule2: '常伴头眼向左抽动', c: 'var(--mot)' },
      { t: '脑桥侧视中枢（PPRF）', s: '例：右侧脑桥出血/梗死', dir: 1, k: 'pons', rule: '双眼看向病灶对侧（左）', rule2: '= 看向偏瘫侧（左）', c: 'var(--cn)' }
    ];
    seq.c = C.map(function (c, i) {
      var x = 20 + i * 310, G = S('g', null, g);
      S('rect', { x: x, y: 50, width: 300, height: 316, rx: 12, class: 'pc' }, G);
      T(G, x + 16, 76, c.t, { 'font-size': 15.5, class: 't-b', fill: c.c });
      T(G, x + 16, 96, c.s, { 'font-size': 12.5, class: 't-mut' });
      if (c.k === 'cx') {
        S('ellipse', { cx: x + 150, cy: 148, rx: 70, ry: 40, class: 'brainS' }, G); S('line', { x1: x + 150, y1: 110, x2: x + 150, y2: 186, stroke: 'var(--edge)' }, G);
        S('circle', { cx: x + 112, cy: 138, r: 14, class: 'lesw' }, G);
        T(G, x + 64, 120, '右', { 'font-size': 11.5, class: 't-mut' }); T(G, x + 226, 120, '左', { 'font-size': 11.5, class: 't-mut' });
      } else {
        S('path', { d: 'M' + (x + 104) + ',120 C' + (x + 100) + ',150 ' + (x + 108) + ',176 ' + (x + 150) + ',182 C' + (x + 192) + ',176 ' + (x + 200) + ',150 ' + (x + 196) + ',120 Z', class: 'stem' }, G);
        S('circle', { cx: x + 128, cy: 150, r: 12, class: 'lesw' }, G);
        T(G, x + 168, 164, '脑桥', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
        T(G, x + 84, 130, '右', { 'font-size': 11.5, class: 't-mut' }); T(G, x + 206, 130, '左', { 'font-size': 11.5, class: 't-mut' });
      }
      var e = Eyes(G, x + 150, 268, .66, true);
      T(G, x + 150, 340, c.rule, { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      T(G, x + 150, 359, c.rule2, { 'font-size': 12.5, 'text-anchor': 'middle' });
      return { e: e, c: c };
    });
    var bx = S('g', null, g);
    S('rect', { x: 20, y: 380, width: 920, height: 150, rx: 12, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, bx);
    T(bx, 36, 406, '为什么？', { 'font-size': 14.5, class: 't-b', fill: 'var(--stt)' });
    bullets(bx, 36, 430, ['额叶眼区（额中回后部）发出“向对侧看”的命令，下行交叉到对侧脑桥 PPRF；PPRF 管“向同侧看”', '右额叶坏了 → 只剩左额叶推眼向右 → 双眼偏右（看病灶）；右额叶放电 → 推眼向左', '右脑桥 PPRF 坏了 → 不能向右看 → 双眼偏左；而右脑桥病变的偏瘫在左侧 → 双眼看着偏瘫侧'], 880, 13.5);
    seq.tick = function (t) {
      seq.c.forEach(function (o, i) {
        var f = ease((t - 500) / 1500), j = i === 1 && t > 2000 ? .12 * Math.sin(t / 90) : 0;
        o.e.both({ gx: o.c.dir * f + j });
        o.e.g.setAttribute('transform', 'translate(' + (20 + i * 310 + 150) + ',268) scale(.66) rotate(' + (o.c.dir * f * 6 + j * 16).toFixed(1) + ')');
      });
    };
  }

  /* ---------- Parinaud ---------- */
  function rPar() {
    var g = L.root;
    title('Parinaud 综合征：中脑背侧受压，双眼上不去');
    S('rect', { x: 20, y: 50, width: 420, height: 300, rx: 12, class: 'pc' }, g);
    var B = S('g', null, g);
    S('path', { d: 'M110,330 C100,270 110,200 150,160 C180,130 230,120 270,130 L300,150 L270,190 C250,206 240,230 238,260 L236,330 Z', class: 'stem' }, B);
    S('path', { d: 'M272,150 C292,160 310,180 312,200 C300,206 286,204 276,196 Z', fill: 'var(--gm)', opacity: .8 }, B);
    S('path', { d: 'M262,170 C252,190 246,220 244,250', fill: 'none', stroke: 'var(--csf-edge)', 'stroke-width': 4 }, B);
    T(B, 318, 186, '上丘、顶盖前区', { 'font-size': 12.5, class: 't-b' });
    T(B, 140, 300, '中脑', { 'font-size': 12.5, class: 't-mut' }); T(B, 210, 232, '导水管', { 'font-size': 11.5, class: 't-mut' });
    var tum = S('circle', { cx: 320, cy: 130, r: 0, fill: 'var(--cn)', 'fill-opacity': .5, stroke: 'var(--cn)', 'stroke-width': 2 }, g);
    var tl = T(g, 350, 100, '松果体瘤', { 'font-size': 13, class: 't-b', fill: 'var(--cn)', opacity: 0 });
    T(g, 36, 76, '矢状面（面朝左）', { 'font-size': 12.5, class: 't-mut' });
    var ey = Eyes(g, 700, 170, 1.2, true);
    var tgt = S('circle', { r: 9, class: 'tgt' }, g);
    var light = S('g', { opacity: 0 }, g); S('path', { d: 'M520,70 L560,90 L560,110 L520,130 Z', fill: '#ffd54a' }, light); S('path', { d: 'M560,100 L600,100', stroke: '#ffd54a', 'stroke-width': 3, 'stroke-dasharray': '4 4' }, light);
    var near = S('g', { opacity: 0 }, g); S('rect', { x: 688, y: 252, width: 24, height: 34, rx: 4, fill: 'var(--acc)' }, near);
    var stl = T(g, 700, 300, '', { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' });
    var y = bullets(g, 24, 384, ['双眼垂直（主要是向上）凝视麻痹', '瞳孔光-近反射分离：对光反射迟钝，调节（看近）反射存在', '向上看时出现辐辏-回缩性眼震；眼睑退缩（Collier 征）', '最常见病因：松果体区肿瘤；还可见于中脑梗死、脑积水'], 900, 14);
    seq.tick = function (t) {
      var u = t % 10000;
      tum.setAttribute('r', (34 * Math.min(1, t / 2500)).toFixed(1)); tl.setAttribute('opacity', t > 1500 ? 1 : 0);
      var ty = 0, gy = 0, gxR = 0, gxL = 0, pu = 1.3, lab = '', col = 'var(--ink)';
      if (u > 800 && u < 4600) { var f = ease((u - 800) / 700); ty = -f; gy = -.12 * f; var j = ((u / 320) % 1) < .35 ? .35 : 0; gxR = j * f; gxL = -j * f; lab = '向上看：双眼上不去，伴辐辏-回缩性眼震'; col = 'var(--lesion)'; }
      else if (u >= 5200 && u < 7300) { light.setAttribute('opacity', 1); lab = '电筒照射：瞳孔几乎不缩小'; col = 'var(--lesion)'; }
      else if (u >= 7300 && u < 9600) { var f2 = ease((u - 7300) / 700); gxR = .5 * f2; gxL = -.5 * f2; pu = 1.3 - .65 * f2; lab = '看近处：瞳孔缩小（光-近反射分离）'; col = 'var(--ok)'; }
      if (!(u >= 5200 && u < 7300)) light.setAttribute('opacity', 0);
      near.setAttribute('opacity', u >= 7300 && u < 9600 ? 1 : 0);
      tgt.setAttribute('cx', 700); tgt.setAttribute('cy', (170 + ty * 120).toFixed(1)); tgt.setAttribute('opacity', u > 800 && u < 4600 ? 1 : 0);
      ey.set('R', { gx: gxR, gy: gy, pu: pu, pt: -.1 }); ey.set('L', { gx: gxL, gy: gy, pu: pu, pt: -.1 });
      stl.textContent = lab; stl.setAttribute('fill', col);
    };
  }

  /* ---------- Horner ---------- */
  function rHor() {
    var g = L.root;
    var CARD = [{ x: 20, t: 'Horner 综合征（右）', c: 'var(--stt)', R: { pt: .32, pu: .5 }, notes: ['眼裂变小（轻度下垂）', '瞳孔缩小，对光反射存在', '眼球内陷、同侧面部少汗'] }, { x: 490, t: '动眼神经麻痹（右）', c: 'var(--lesion)', R: { pt: .72, pu: 1.8, gx: -.5, gy: .35 }, notes: ['上睑下垂重，可全垂', '瞳孔散大，对光反射消失', '眼球外下斜视'] }];
    seq.e = CARD.map(function (c) {
      var G = S('g', null, g);
      S('rect', { x: c.x, y: 18, width: 450, height: 236, rx: 12, class: 'pc' }, G);
      T(G, c.x + 16, 44, c.t, { 'font-size': 16.5, class: 't-b', fill: c.c });
      var e = Eyes(G, c.x + 150, 150, .95, true);
      e.set('R', c.R);
      c.notes.forEach(function (s, i) { T(G, c.x + 296, 112 + i * 34, s, { 'font-size': 13.5 }); });
      return e;
    });
    var drops = [[262, 172], [274, 194], [256, 206]].map(function (p) { return S('path', { d: 'M' + p[0] + ',' + p[1] + ' c-4,6 -5,9 -3,11 c2,3 7,3 7,-1 c0,-3 -2,-6 -4,-10 Z', fill: '#4aa3df', opacity: 0 }, g); });
    T(g, 262, 242, '健侧出汗', { 'font-size': 11.5, 'text-anchor': 'middle', fill: '#4aa3df' });
    T(g, 78, 242, '患侧无汗', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    // 交感通路
    S('rect', { x: 20, y: 266, width: 920, height: 264, rx: 12, class: 'pc' }, g);
    T(g, 36, 292, '眼交感通路：三级神经元，任何一级受损都会出现 Horner 征', { 'font-size': 14.5, class: 't-b' });
    var H = S('g', null, g);
    S('ellipse', { cx: 170, cy: 370, rx: 74, ry: 62, class: 'face' }, H);
    S('path', { d: 'M150,430 L160,520 L240,520 L222,424 Z', class: 'face' }, H);
    S('ellipse', { cx: 250, cy: 512, rx: 40, ry: 16, fill: '#e8b7b0', stroke: '#c48a82', opacity: .8 }, H);
    T(H, 296, 516, '肺尖', { 'font-size': 11.5, class: 't-mut' });
    S('circle', { cx: 108, cy: 362, r: 9, class: 'scl', stroke: 'var(--edge)' }, H);
    var dP = 'M172,356 C178,384 182,410 188,440 L194,472 C204,478 214,482 228,488 C240,494 246,498 248,500 C240,470 236,440 232,412 C226,396 212,384 196,376 C170,368 140,364 114,362';
    S('path', { d: dP, class: 'chain0' }, g);
    var seg = [S('path', { d: 'M172,356 C178,384 182,410 188,440 L194,472', class: 'chain', stroke: 'var(--stt)' }, g), S('path', { d: 'M194,472 C204,478 214,482 228,488 C240,494 246,498 248,500 C240,470 236,440 232,412', class: 'chain', stroke: 'var(--org)' }, g), S('path', { d: 'M232,412 C226,396 212,384 196,376 C170,368 140,364 114,362', class: 'chain', stroke: 'var(--cn)' }, g)];
    [[172, 356, '下丘脑'], [194, 472, 'C8–T1'], [232, 412, '颈上神经节']].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 5, class: 'sig' }, g); T(g, p[0] + 10, p[1] - 6, p[2], { 'font-size': 11.5, class: 't-b halo' }); });
    var dot = S('circle', { r: 6, fill: '#fff', stroke: 'var(--acc)', 'stroke-width': 2.5 }, g);
    var full = S('path', { d: dP, fill: 'none', stroke: 'none' }, g), FL = full.getTotalLength();
    var LV = [['一级（中枢）', '下丘脑 → 脑干 → 脊髓 C8–T1 侧角', '延髓背外侧综合征、脊髓空洞症、颈髓外伤', 'var(--stt)'], ['二级（节前）', 'C8–T1 → 交感干 → 颈上神经节', '肺尖肿瘤（Pancoast）、颈部手术、臂丛外伤', 'var(--org)'], ['三级（节后）', '颈上神经节 → 颈内动脉壁 → 眼', '颈内动脉夹层、海绵窦病变（面部出汗多不受累）', 'var(--cn)']];
    var lv = LV.map(function (r, i) { var G = S('g', { opacity: .35 }, g), y = 330 + i * 64; T(G, 350, y, r[0], { 'font-size': 15, class: 't-b', fill: r[3] }); T(G, 470, y, r[1], { 'font-size': 13.5 }); T(G, 470, y + 22, '常见：' + r[2], { 'font-size': 13, class: 't-mut' }); return G; });
    seq.tick = function (t) {
      var u = t % 6000, f = Math.min(1, u / 4500), q = full.getPointAtLength(FL * f);
      dot.setAttribute('cx', q.x.toFixed(1)); dot.setAttribute('cy', q.y.toFixed(1)); dot.setAttribute('opacity', u < 4700 ? 1 : 0);
      var k = f < .36 ? 0 : f < .7 ? 1 : 2; lv.forEach(function (G, i) { G.setAttribute('opacity', i === k && u < 4700 ? 1 : .55); });
      drops.forEach(function (d, i) { d.setAttribute('opacity', ((t / 400 + i) % 3) < 2 ? 1 : .2); });
    };
  }

  /* ---------- 海绵窦 ---------- */
  function rCav() {
    var g = L.root;
    title('海绵窦（冠状面）：外侧壁Ⅲ、Ⅳ、V1、V2，窦内Ⅵ贴着颈内动脉');
    var cx = 320;
    S('path', { d: 'M110,330 L110,300 C150,286 200,290 230,300 L250,330 L390,330 L410,300 C440,290 490,286 530,300 L530,330 L530,420 L110,420 Z', class: 'bone' }, g);
    T(g, cx, 392, '蝶窦 / 蝶骨', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    S('path', { d: 'M282,236 C282,210 300,200 320,200 C340,200 358,210 358,236 C358,262 344,276 320,276 C296,276 282,262 282,236 Z', class: 'pit' }, g);
    T(g, cx, 242, '垂体', { 'font-size': 12.5, 'text-anchor': 'middle' });
    var chi = S('ellipse', { cx: cx, cy: 158, rx: 44, ry: 12, fill: 'var(--vis)', 'fill-opacity': .35, stroke: 'var(--vis)', 'stroke-width': 1.5 }, g);
    T(g, cx, 140, '视交叉（Ⅱ）', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--vis)' });
    var nodes = {};
    [-1, 1].forEach(function (sd) {
      var sx = cx + sd * 112;
      S('ellipse', { cx: sx, cy: 248, rx: 62, ry: 62, class: 'sinus' }, g);
      S('circle', { cx: sx - sd * 4, cy: 252, r: 20, class: 'ica' }, g);
      var n6 = S('circle', { cx: sx + sd * 26, cy: 262, r: 7.5, class: 'cn' }, g);
      var wx = sx + sd * 58, ns = [['3', wx, 200], ['4', wx + sd * 3, 222], ['V1', wx + sd * 4, 246], ['V2', wx + sd * 2, 272]].map(function (n) { return S('circle', { cx: n[1], cy: n[2], r: 8, class: 'cn' }, g); });
      if (sd < 0) nodes = { n3: ns[0], n4: ns[1], v1: ns[2], v2: ns[3], n6: n6 };
    });
    var LB = [['动眼神经 Ⅲ', 200, 'n3'], ['滑车神经 Ⅳ', 222, 'n4'], ['眼神经 V1', 246, 'v1'], ['上颌神经 V2', 272, 'v2']];
    LB.forEach(function (l) { var p = nodes[l[2]]; S('line', { x1: +p.getAttribute('cx') - 9, y1: l[1], x2: 130, y2: l[1], class: 'lead' }, g); T(g, 126, l[1] + 4, l[0], { 'font-size': 13, 'text-anchor': 'end' }); });
    S('line', { x1: 181, y1: 270, x2: 196, y2: 320, class: 'lead' }, g); T(g, 206, 336, '展神经 Ⅵ（窦内）', { 'font-size': 13, 'text-anchor': 'middle', class: 'halo' });
    T(g, 213, 247 + 4, '颈内', { 'font-size': 11, 'text-anchor': 'middle', class: 't-white t-b' }); T(g, 213, 260 + 4, '动脉', { 'font-size': 11, 'text-anchor': 'middle', class: 't-white t-b' });
    T(g, 208, 176, '海绵窦', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--stt)' });
    var CS = [
      { t: '眶尖综合征', n: ['chi', 'n3', 'n4', 'n6', 'v1'], a: 'Ⅱ、Ⅲ、Ⅳ、Ⅵ、V1', b: '视力障碍 + 全眼肌麻痹 + 眼部感觉减退' },
      { t: '眶上裂综合征', n: ['n3', 'n4', 'n6', 'v1'], a: 'Ⅲ、Ⅳ、Ⅵ、V1', b: '全眼肌麻痹 + 额部感觉减退，视力正常' },
      { t: '海绵窦综合征', n: ['n3', 'n4', 'n6', 'v1', 'v2'], a: 'Ⅲ、Ⅳ、Ⅵ、V1（偏后者 V2、V3）', b: '+ 眼球突出、眼结膜充血水肿；海绵窦血栓性静脉炎、颈内动脉海绵窦瘘' }
    ];
    var cards = CS.map(function (c, i) {
      var y = 50 + i * 162, G = S('g', null, g);
      var rc = S('rect', { x: 572, y: y, width: 368, height: 152, rx: 12, class: 'mcard' }, G);
      T(G, 588, y + 30, c.t, { 'font-size': 16.5, class: 't-b' });
      T(G, 588, y + 58, '受累：' + c.a, { 'font-size': 14, fill: 'var(--acc)' });
      Sh.block(G, 588, y + 86, c.b, { size: 13.5, width: 336 });
      return rc;
    });
    Sh.block(g, 24, 452, '面对患者绘制（画面左 = 患者右）。海绵窦内还有交感纤维（随颈内动脉）→ 可伴 Horner 征；病因多为海绵窦血栓（面部危险三角感染）、颈内动脉海绵窦瘘（搏动性突眼、血管杂音）、肿瘤。', { size: 13, width: 520 });
    var all = { chi: chi, n3: nodes.n3, n4: nodes.n4, n6: nodes.n6, v1: nodes.v1, v2: nodes.v2 };
    var last = -1;
    seq.tick = function (t) {
      var k = Math.floor(t / 3500) % 3;
      if (k === last) return; last = k;
      cards.forEach(function (rc, i) { rc.setAttribute('class', 'mcard' + (i === k ? ' on' : '')); });
      for (var n in all) { var on = CS[k].n.indexOf(n) >= 0; if (n === 'chi') all[n].setAttribute('fill-opacity', on ? .8 : .15); else all[n].setAttribute('class', 'cn' + (on ? ' on' : '')); }
    };
  }

  var TABLE = '<h2>三对眼运动神经麻痹</h2><div class="tw"><table><tr><th></th><th>动眼神经（Ⅲ）</th><th>滑车神经（Ⅳ）</th><th>展神经（Ⅵ）</th></tr>' +
    '<tr><td>支配</td><td>上睑提肌、上直、内直、下直、下斜 + 瞳孔括约肌、睫状肌</td><td>上斜肌</td><td>外直肌</td></tr>' +
    '<tr><td>眼位</td><td>外下斜视 + 上睑下垂</td><td>患眼上斜视</td><td>内斜视</td></tr>' +
    '<tr><td>瞳孔</td><td>散大，对光反射消失</td><td>正常</td><td>正常</td></tr>' +
    '<tr><td>复视</td><td>多方向</td><td>垂直，向内下方看最重（下楼梯）</td><td>水平，向患侧看最重</td></tr>' +
    '<tr><td>常见病因</td><td>后交通动脉瘤、钩回疝（瞳孔受累）；糖尿病（瞳孔回避）</td><td>头外伤</td><td>颅内压增高（假性定位）、海绵窦病变</td></tr></table></div>';
  var HTML = {
    muscles: '<h2>眼外肌与支配神经</h2><div class="tw"><table><tr><th>肌肉</th><th>神经</th><th>主要作用</th></tr>' +
      '<tr><td>外直肌</td><td>展神经 Ⅵ</td><td>外展</td></tr><tr><td>内直肌</td><td>动眼神经 Ⅲ</td><td>内收</td></tr>' +
      '<tr><td>上直肌</td><td>Ⅲ</td><td>上转（外展位最强），内旋、内收</td></tr><tr><td>下直肌</td><td>Ⅲ</td><td>下转（外展位最强），外旋、内收</td></tr>' +
      '<tr><td>上斜肌</td><td>滑车神经 Ⅳ</td><td>下转（内收位最强），内旋、外展</td></tr><tr><td>下斜肌</td><td>Ⅲ</td><td>上转（内收位最强），外旋、外展</td></tr></table></div>' +
      '<div class="box tip"><b class="t">口诀</b>LR6 SO4，其余都是 3；上睑提肌也归动眼神经。直肌在外展位、斜肌在内收位升降作用最强。</div>',
    cn3: '<h2>动眼神经麻痹</h2><ul><li>完全麻痹：<b>上睑下垂、眼球外下斜视、瞳孔散大</b>、对光及调节反射消失、复视</li>' +
      '<li>支配瞳孔的副交感纤维走在神经<b>表层</b>：外部压迫（<b>后交通动脉瘤</b>、<b>钩回疝</b>）时瞳孔最先受累</li>' +
      '<li>糖尿病等微血管缺血累及神经中央部 → <b>瞳孔回避</b></li>' +
      '<li>中脑病变：Weber 综合征（同侧Ⅲ + 对侧偏瘫）、Benedikt 综合征</li></ul>' +
      '<div class="box warn"><b class="t">易错</b>动眼神经麻痹伴瞳孔散大 + 剧烈头痛 → 先排除后交通动脉瘤；昏迷患者一侧瞳孔先散大 → 小脑幕裂孔疝。</div>',
    cn4: '<h2>滑车神经麻痹</h2><ul><li>上斜肌：使眼球<b>向内下方</b>转动并内旋</li><li>患眼上斜视，<b>下楼梯、看书时垂直复视</b></li><li>头向健侧倾斜可减轻复视；Bielschowsky 歪头试验：头向患侧倾时患眼更高</li>' +
      '<li>滑车神经最细长，唯一从脑干背侧出脑，交叉支配对侧上斜肌；最常见病因为头外伤</li></ul>',
    cn6: '<h2>展神经麻痹</h2><ul><li>外直肌麻痹 → 患眼<b>内斜视、外展不能</b></li><li>水平复视，向患侧看时加重</li>' +
      '<li>颅内行程最长、跨过岩尖 → 颅内压增高时常受累，是<b>假性定位体征</b></li>' +
      '<li>脑桥病变：Millard-Gubler（Ⅵ、Ⅶ + 对侧偏瘫）、Foville（加向病灶侧凝视麻痹）</li><li>Gradenigo 综合征：岩尖炎 → Ⅵ麻痹 + 三叉神经痛</li></ul>',
    diplopia: '<h2>复视像分析</h2><ol><li>两像<b>分离最大的方向</b>，就是麻痹肌的作用方向</li><li><b>周边（外侧）的像</b>属于麻痹眼（红玻璃试验辨认）</li>' +
      '<li>内斜视 → 同侧复视（像不交叉）；外斜视 → 交叉复视</li><li>垂直复视：看哪个方向上下分开最大</li></ol>' +
      '<div class="box tip"><b class="t">例</b>向右看分离最大、红像（右眼）在外 → 右外直肌（展神经）麻痹。</div>',
    ino: '<h2>核间性眼肌麻痹（INO）</h2><ul><li>病灶：<b>内侧纵束（MLF）</b>，它把一侧展神经核与对侧动眼神经核（内直肌亚核）连起来</li>' +
      '<li>向健侧注视：<b>病灶侧眼不能内收</b>，对侧眼外展伴单眼水平眼震</li><li><b>辐辏反射保留</b>（不经过 MLF）</li>' +
      '<li>双侧 INO 的青年 → 多发性硬化；老年单侧 → 脑干梗死</li></ul>' +
      '<p>MLF + 同侧 PPRF/展神经核 → 一个半综合征，见 <a href="brainstem.html#onehalf">脑干页</a>。</p>',
    gaze: '<h2>共同偏视（凝视麻痹）</h2><div class="tw"><table><tr><th>病灶</th><th>双眼偏向</th></tr>' +
      '<tr><td>大脑半球（额叶眼区）破坏性</td><td>病灶侧（背离偏瘫侧）</td></tr>' +
      '<tr><td>大脑半球刺激性（癫痫）</td><td>病灶对侧</td></tr>' +
      '<tr><td>脑桥（PPRF）</td><td>病灶对侧 = 偏瘫侧</td></tr></table></div>' +
      '<div class="box tip"><b class="t">口诀</b>大脑看病灶，脑桥看偏瘫；刺激性病灶反过来。</div>' +
      '<p>额叶眼区（额中回后部）的指令交叉到对侧脑桥 PPRF；PPRF 负责“向同侧看”。</p>',
    parinaud: '<h2>Parinaud 综合征（中脑背侧综合征）</h2><ul><li>病灶：上丘、顶盖前区（中脑背侧）</li><li><b>双眼垂直凝视麻痹</b>（尤其上视不能）</li>' +
      '<li><b>光-近反射分离</b>：对光反射迟钝或消失，调节反射存在</li><li>辐辏-回缩性眼震、眼睑退缩（Collier 征）</li><li>常见病因：<b>松果体区肿瘤</b>、中脑梗死、梗阻性脑积水</li></ul>',
    horner: '<h2>Horner 综合征</h2><ul><li>同侧<b>瞳孔缩小</b>、<b>眼裂变小</b>（睑板肌麻痹，轻度上睑下垂）、眼球内陷、面部少汗</li>' +
      '<li>交感通路三级：下丘脑 → 脑干外侧 → 脊髓 C8–T1 侧角（一级）→ 交感干、颈上神经节（二级）→ 颈内动脉壁 → 眼（三级）</li>' +
      '<li>常见：延髓背外侧综合征、C8–T1 脊髓病变、肺尖肿瘤、颈内动脉夹层</li></ul>' +
      '<div class="tw"><table><tr><th></th><th>Horner 综合征</th><th>动眼神经麻痹</th></tr><tr><td>上睑</td><td>轻度下垂</td><td>明显或完全下垂</td></tr><tr><td>瞳孔</td><td>缩小</td><td>散大</td></tr><tr><td>眼位</td><td>正常</td><td>外下斜</td></tr><tr><td>出汗</td><td>同侧面部少汗</td><td>正常</td></tr></table></div>',
    cavernous: '<h2>海绵窦、眶上裂、眶尖</h2><div class="tw"><table><tr><th></th><th>受累神经</th><th>特点</th></tr>' +
      '<tr><td>眶尖综合征</td><td>Ⅱ、Ⅲ、Ⅳ、Ⅵ、V1</td><td>有视力障碍</td></tr>' +
      '<tr><td>眶上裂综合征</td><td>Ⅲ、Ⅳ、Ⅵ、V1</td><td>视力正常</td></tr>' +
      '<tr><td>海绵窦综合征</td><td>Ⅲ、Ⅳ、Ⅵ、V1；病变偏后可累及 V2、V3</td><td>静脉回流受阻：眼球突出，眼结膜充血、水肿；角膜反射消失</td></tr></table></div>' +
      '<ul><li>海绵窦外侧壁自上而下：Ⅲ、Ⅳ、V1、V2；展神经在窦内紧贴颈内动脉，最易受累</li><li>病因：海绵窦血栓（面部危险三角感染）、颈内动脉海绵窦瘘（搏动性突眼、血管杂音）、肿瘤</li></ul>'
  };
  Sh.mount({
    title: '眼球运动、复视与凝视麻痹',
    sub: '六条眼外肌与 H 形检查；动眼、滑车、展神经麻痹的眼位与复视；核间性眼肌麻痹与共同偏视；Parinaud、Horner、海绵窦综合征',
    items: ITEMS, defaultId: 'cn3', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'eA', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '三对神经麻痹'
  });
})();
