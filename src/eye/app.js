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
      window.Atlas.eyePatch(G, 62, 42, [-128, -106, 128, 72]);
    }
    var E = {}, st = {};
    ['R', 'L'].forEach(function (k) {
      var x = k === 'R' ? -62 : 62, d = 'M' + (x - 42) + ',0 C' + (x - 24) + ',-25 ' + (x + 24) + ',-25 ' + (x + 42) + ',0 C' + (x + 24) + ',23 ' + (x - 24) + ',23 ' + (x - 42) + ',0 Z';
      var cp = S('clipPath', { id: id + k }, G); S('path', { d: d }, cp);
      S('path', { d: d, class: 'scl' }, G);
      var ig = S('g', { 'clip-path': 'url(#' + id + k + ')' }, G), e = E[k] = { x: x, ig: ig };
      e.iris = S('circle', { cx: x, cy: 0, r: 18.5, class: 'iri' }, ig);
      e.pup = S('circle', { cx: x, cy: 0, r: 6, class: 'pup' }, ig);
      e.gl = S('circle', { cx: x + 5, cy: -5, r: 2.4, fill: '#fff', opacity: .85 }, ig);
      window.Atlas.eyeShade(ig, x, 42, k === 'R' ? -1 : 1);
      e.lid = S('rect', { x: x - 46, y: -28, width: 92, height: 6, class: 'lid' }, ig);
      e.lm = S('line', { x1: x - 44, x2: x + 44, y1: -22, y2: -22, class: 'lidm' }, ig);
      S('path', { d: d, class: 'eyeline' }, G); e.lash = window.Atlas.line(G, 'M' + (x - 43) + ',1 C' + (x - 24) + ',-26 ' + (x + 24) + ',-26 ' + (x + 43) + ',1', '#22110c', 3.6, .92);
      if (!face) window.Atlas.brow(G, x, -44, 38, k === 'R' ? -1 : 1);
      st[k] = { gx: 0, gy: 0, pt: 0, pu: 1, ny: 0 };
    });
    function draw(k) {
      var e = E[k], q = st[k], ix = e.x + q.gx * 24 + (q.ny || 0), iy = q.gy * 14;
      e.iris.setAttribute('cx', ix.toFixed(2)); e.iris.setAttribute('cy', iy.toFixed(2));
      e.pup.setAttribute('cx', ix.toFixed(2)); e.pup.setAttribute('cy', iy.toFixed(2)); e.pup.setAttribute('r', (6 * q.pu).toFixed(2));
      e.gl.setAttribute('cx', (ix + 5).toFixed(2)); e.gl.setAttribute('cy', (iy - 5).toFixed(2));
      var h = Math.max(0, 6 + q.pt * 40); e.lid.setAttribute('height', h.toFixed(2)); var ly = -28 + h; e.lm.setAttribute('y1', ly.toFixed(2)); e.lm.setAttribute('y2', ly.toFixed(2)); e.lash.setAttribute('opacity', Math.max(0, 1 - q.pt * 6).toFixed(2));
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
  /* ---------- 动眼神经横断面：神经外膜、束膜分隔、有髓轴索 ---------- */
  function plNerveX(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, NV = '#e2d0b2', G = S('g', { class: 'flat' }, g), i, s = '', d = '', e = 11, B = A.solid(G, A.ell(cx, cy, 55, 55), mx(NV, 78, '#a86a5a'), { ao: 10, aoo: .5, rim: 2.2, sw: 1.4 }), I = A.solid(B.inner, A.ell(cx, cy, 43, 43), NV, { ao: 8, aoo: .35, rim: 0, sw: 1, edge: mx(NV, 50, '#8a5a3a') });
    for (i = 0; i < 230; i++) { e = e * 16807 % 2147483647; var a = e % 6283 / 1000; e = e * 16807 % 2147483647; var r = Math.sqrt(e % 1000 / 1000) * 41, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; s += 'M' + (x - 2.3).toFixed(1) + ',' + y.toFixed(1) + 'a2.3,2.3 0 1 0 4.6,0a2.3,2.3 0 1 0 -4.6,0'; d += 'M' + x.toFixed(1) + ',' + y.toFixed(1) + 'h.1 '; } S('path', { d: s, fill: '#f4ead4', stroke: '#9c7f56', 'stroke-width': .8 }, I.inner); A.line(I.inner, d, '#6b5030', 1.5, .8);
    A.line(I.inner, 'M' + (cx - 44) + ',' + (cy - 8) + ' Q' + (cx - 10) + ',' + (cy + 4) + ' ' + (cx + 6) + ',' + (cy - 44) + ' M' + (cx - 6) + ',' + (cy - 6) + ' Q' + (cx + 14) + ',' + (cy + 12) + ' ' + (cx + 44) + ',' + (cy + 6) + ' M' + (cx - 10) + ',' + (cy - 4) + ' Q' + (cx - 14) + ',' + (cy + 24) + ' ' + (cx - 4) + ',' + (cy + 44), mx(NV, 60, '#8a5a3a'), 2.4, .8); [[-4, -3], [16, -18]].forEach(function (p) { S('circle', { cx: cx + p[0], cy: cy + p[1], r: 3.4, fill: 'var(--blood)', stroke: '#7a1f1c', 'stroke-width': .8 }, I.inner); }); return G;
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
      plNerveX(G, ncx, ncy);
      var ring = S('circle', { cx: ncx, cy: ncy, r: 48, class: 'pupf' }, G);
      var core = S('circle', { cx: ncx, cy: ncy, r: 0, class: 'lesw' }, G);
      var an = c.comp ? S('circle', { cx: ncx + 62, cy: ncy - 30, r: 0, fill: window.Atlas.grad('#c93f35', { hi: 48, lo: 50 }), stroke: '#7d1f1a', 'stroke-width': 1.4, class: 'flat' }, G) : null;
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
      Sh.headBase(hg, h.x, 400, 40, 51); [-1, 1].forEach(function (s) { Sh.eye(hg, h.x + s * 17.5, 394, 9.5, { side: s, dy: h.a > 0 && s < 0 ? -2.6 : 0 }); }); window.Atlas.lips(hg, h.x, 429, 12);
      T(G, h.x, 476, h.t, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: h.c });
      T(G, h.x, 498, h.s, { 'font-size': 12.5, 'text-anchor': 'middle' });
      return { hg: hg, h: h };
    });
    T(g, 924, 314, '（画面左 = 患者右）', { 'font-size': 11, 'text-anchor': 'end', class: 't-mut' });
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
    S('rect', { x: 510, y: 322, width: 428, height: 163 }, S('clipPath', { id: 'cn6c' }, B)); var BN = window.Atlas.solid(B, 'M676,485 C690,452 712,412 732,378 C738,364 750,353 768,351 C788,350 802,358 808,374 C813,390 804,404 792,414 C776,428 764,454 757,485 Z', 'var(--bone)', { ao: 13, rim: 2, sw: 1.1 });
    [[712, 462, 3], [722, 440, 2.6], [738, 452, 3.4], [734, 424, 2.4], [752, 430, 3], [748, 404, 2.6], [764, 408, 2.8], [762, 386, 2.4], [780, 392, 3], [776, 370, 2.4], [792, 378, 2.4], [702, 478, 2.4], [728, 474, 2.8], [744, 470, 2.4]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: p[2], fill: '#8a7350', 'fill-opacity': .42 }, BN.inner); });
    T(B, 731, 466, '斜坡', { 'font-size': 12, 'text-anchor': 'middle', class: 'onfig' }); T(B, 752, 334, '岩尖', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var stem = S('g', null, S('g', { 'clip-path': 'url(#cn6c)' }, g)), PN = window.Atlas.solid(stem, 'M598,300 C606,296 626,296 634,302 C637,322 636,340 642,352 C664,364 672,402 656,428 C648,438 647,446 649,458 C650,472 648,488 645,510 H606 C604,484 606,462 604,444 C597,420 597,384 602,362 C601,340 598,322 598,300 Z', 'var(--tis2)', { ao: 13, rim: 2, sw: 1.1 }); window.Atlas.line(PN.inner, 'M640,366 C652,372 658,380 660,392 M636,376 C650,384 656,392 658,406 M634,390 C646,396 652,406 653,418 M612,452 C616,470 616,490 614,508', '#170b08', 1, .32);
    T(stem, 628, 404, '脑桥', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'onfig' }); window.Atlas.eyeball(g, 908, 372, 13, 1);
    var nv = S('path', { d: 'M650,440 C680,420 700,380 724,350 C744,330 780,330 820,344 L880,362', class: 'nerve', stroke: 'var(--org)' }, g);
    T(g, 892, 350, '→ 眼', { 'font-size': 12.5, class: 't-mut' });
    var arr = S('path', { d: 'M560,330 L560,380', fill: 'none', stroke: 'var(--acc)', 'stroke-width': 3, 'marker-end': 'url(#eA)' }, g);
    T(g, 560, 400, '颅压↑', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--acc)' });
    Sh.block(g, 524, 500, '行程最长、跨过岩尖：脑干下移时被牵拉 → 单侧或双侧展神经麻痹，不代表病灶在此（假性定位体征）', { size: 12.5, width: 404, lh: 16 });
    bullets(g, 24, 300, ['外直肌麻痹 → 患眼内斜视、外展不能', '向患侧看时水平复视加重；常转头向患侧代偿', '病因：颅内压增高（假性定位）、海绵窦病变、岩尖炎（Gradenigo 综合征）、微血管病', '脑桥病变：Millard-Gubler（Ⅵ、Ⅶ + 对侧偏瘫）、Foville（加凝视麻痹）'], 460, 13.5);
    seq.tick = function (t) {
      var u = t % 9000; sc(t, u);
      var f = (t % 3000) / 3000, d = 18 * Math.sin(f * Math.PI);
      stem.setAttribute('transform', 'translate(0,' + d.toFixed(1) + ')');
      nv.setAttribute('d', 'M650,' + (440 + d).toFixed(1) + ' C680,' + (420 + d).toFixed(1) + ' 704,384 728,362 C744,344 780,338 820,348 L882,364');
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
  /* ---------- 海绵窦冠状切面：颞叶、第三脑室、视交叉、垂体、蝶鞍和蝶窦、两侧海绵窦 ---------- */
  function plCav(g, o) {
    o = o || {};
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), WM = 'var(--wm)', BO = 'var(--bone)', DU = 'var(--dura)', DF = S('defs', null, G);
    var gr = S('linearGradient', { id: 'cavG', x1: 0, y1: 0, x2: 0, y2: 1 }, DF); [[0, 0], [.34, 1], [1, 1]].forEach(function (s) { S('stop', { offset: s[0], 'stop-color': '#fff', 'stop-opacity': s[1] }, gr); }); S('rect', { x: 18, y: 126, width: 386, height: 190, fill: 'url(#cavG)' }, S('mask', { id: 'cavM', maskUnits: 'userSpaceOnUse', x: 18, y: 126, width: 386, height: 190 }, DF));
    // 上方的脑：两侧颞叶内侧、下丘脑，中间是第三脑室
    var BR = 'M18,120 V236 C22,274 66,286 96,266 C112,255 122,240 148,236 C176,232 200,244 216,254 L274,254 C290,244 314,232 342,236 C368,240 378,255 394,266 C400,270 404,272 408,272 V120 Z', T0 = S('g', { mask: 'url(#cavM)' }, G); S('path', { d: BR, fill: WM }, T0); A.ribbon(T0, BR, { w: 8, step: 25, len: 22, seed: 13, ao: 16, skip: function (x, y) { return y < 140 || Math.abs(x - 245) < 34 || x < 20 || x > 404; } }); S('path', { d: BR, fill: 'none', stroke: mx('var(--gm)', 50, DK), 'stroke-width': 1.4 }, T0);
    [-1, 1].forEach(function (k) { A.solid(T0, 'M' + (245 + k * 8) + ',160 C' + (245 + k * 44) + ',158 ' + (245 + k * 46) + ',206 ' + (245 + k * 30) + ',236 C' + (245 + k * 20) + ',246 ' + (245 + k * 9) + ',244 ' + (245 + k * 8) + ',236 Z', mx('var(--gm)', 84, WM), { ao: 8, rim: 1.4, sw: .8 }); });
    A.solid(T0, 'M239,130 C238,170 240,214 243,242 L247,242 C250,214 252,170 251,130 Z', 'var(--csf)', { ao: 3, rim: 0, sw: 1, edge: 'var(--csf-edge)' });
    // 视交叉、垂体柄
    A.solid(G, 'M208,268 C220,262 270,262 282,268 C288,273 282,280 272,279 C256,277 234,277 218,279 C208,280 202,273 208,268 Z', mx(WM, 90, 'var(--nerve)'), { ao: 5, rim: 1.4, sw: 1 }); A.tube(G, 'M245,277 C246,296 244,314 245,336', 6, mx('var(--cortex)', 88, DK));
    // 蝶骨体和蝶窦
    var b = A.solid(G, 'M126,404 C150,408 172,398 184,376 C196,398 220,404 245,404 C270,404 294,398 306,376 C318,398 340,408 364,404 C372,420 372,470 360,500 L130,500 C118,470 118,420 126,404 Z', BO, { ao: 13, aoo: .42, rim: 2.2, sw: 1.2 }), s = '', sd = 7, i; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    for (i = 0; i < 210; i++) s += 'M' + (124 + R() * 242).toFixed(1) + ',' + (398 + R() * 100).toFixed(1) + 'l' + (R() * 1.8).toFixed(1) + ',' + (R() * 1.4).toFixed(1); A.line(b.inner, s, mx(BO, 44, DK), 1.8, .5);
    [['M184,420 C200,414 226,416 238,422 C242,436 241,456 238,472 C220,482 196,480 186,470 C178,454 178,434 184,420 Z'], ['M306,420 C290,414 262,416 250,422 C246,436 247,456 250,472 C268,482 294,480 304,470 C312,454 312,434 306,420 Z']].forEach(function (d) { var q = A.solid(G, d[0], '#241917', { ao: 12, aoo: .8, rim: 0, sw: 2.6, edge: mx('var(--gut)', 58, DK) }); A.soft(q.inner, 'M190,474 C206,480 226,478 236,470 M300,474 C284,480 264,478 254,470', '#c98a7a', 3, .3, 1.6); });
    // 垂体：前叶、后叶
    var p = A.solid(G, 'M206,350 C208,336 226,332 245,334 C264,332 282,336 284,350 C286,368 270,383 245,383 C220,383 204,368 206,350 Z', mx('#d99a8c', 84, 'var(--pan)'), { ao: 14, rim: 2.4, sw: 1.2 }); A.soft(p.inner, 'M232,336 C228,352 234,372 245,374 C256,372 262,352 258,336', mx('#d99a8c', 46, DK), 2, .5, .8);
    // 两侧海绵窦：静脉腔里有小梁，外侧壁夹着脑神经
    var out = [[150, 1], [340, -1]].map(function (c) {
      var x = c[0], k = c[1], q = function (a, y) { return (x + k * a) + ',' + y; }, d = 'M' + q(48, 318) + ' C' + q(30, 304) + ' ' + q(-24, 298) + ' ' + q(-46, 306) + ' C' + q(-60, 326) + ' ' + q(-58, 372) + ' ' + q(-44, 394) + ' C' + q(-20, 404) + ' ' + q(14, 402) + ' ' + q(34, 388) + ' C' + q(50, 372) + ' ' + q(54, 342) + ' ' + q(48, 318) + ' Z', v = A.solid(G, d, mx('var(--vein)', 58, DK), { ao: 18, aoo: .6, rim: 2, sw: 3.4, edge: DU }), t = '';
      [[-30, 320, 12, 334], [-24, 346, -6, 372], [10, 318, 34, 340], [-28, 376, 2, 388], [22, 384, 40, 356], [-8, 312, -20, 340], [-34, 352, -8, 346], [30, 330, 24, 352]].forEach(function (l) { t += 'M' + q(l[0], l[1]) + ' Q' + q((l[0] + l[2]) / 2 + 5, (l[1] + l[3]) / 2 - 5) + ' ' + q(l[2], l[3]) + ' '; }); A.line(v.inner, t, mx(DU, 60, DK), 2.8, .75); A.line(v.inner, t, DU, 1.3, .8); return { d: d, x: x, k: k };
    });
    A.line(G, 'M198,318 C212,326 226,330 240,331 M250,331 C264,330 278,326 292,318', DU, 3, .95);   // 鞍膈
    var NV = o.nerves !== false; out.forEach(function (u) {   // 颈内动脉、外展神经和外侧壁里的四根神经
      var ix = u.x + u.k * 12, G2 = S('g', null, G); A.shade(G2, A.ell(ix + 2, 363, 18, 18), .4, 3); A.solid(G2, A.ell(ix, 360, 16.5, 16.5), 'var(--blood)', { ao: 7, rim: 2, sw: 1.2 }); A.solid(G2, A.ell(ix, 360, 10.5, 10.5), mx('var(--blood)', 46, DK), { ao: 6, aoo: .7, rim: 0, sw: 1, edge: mx('var(--blood)', 40, DK) });
      if (NV) [[u.x - u.k * 40, 312, 6.4], [u.x - u.k * 45, 334, 5], [u.x - u.k * 45, 356, 6.4], [u.x - u.k * 40, 378, 7], [ix - u.k * 14, 382, 5.6]].forEach(function (n) { A.solid(G2, A.ell(n[0], n[1], n[2], n[2]), 'var(--nerve)', { ao: 3.4, rim: 1, sw: 1.2 }); A.line(G2, 'M' + (n[0] - 2) + ',' + (n[1] + .6) + 'h.1M' + (n[0] + 1.8) + ',' + (n[1] - 1.6) + 'h.1M' + (n[0] + 1.2) + ',' + (n[1] + 2.2) + 'h.1', mx('var(--nerve)', 50, DK), 1.8, .7); });
    });
    return out;
  }
  // 俯视剖面的眼球：巩膜、脉络膜视网膜、玻璃体、晶状体、角膜；两条直肌带肌纹。rot 只转眼球
  function topEye(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), MU = 'var(--musc)'; A.tube(G, 'M' + cx + ',' + (cy + 26) + ' V' + (cy + 78), 9, 'var(--nerve)');
    function rect(k) { var W = S('g', null, G), c = mx(MU, 40, DK), d = 'M' + (cx + k * 31) + ',' + (cy + 6) + ' C' + (cx + k * 34) + ',' + (cy + 30) + ' ' + (cx + k * 24) + ',' + (cy + 54) + ' ' + (cx + k * 13) + ',' + (cy + 76), a = A.line(W, d, c, 11), b = A.line(W, d, MU, 9); A.line(W, 'M' + (cx + k * 33) + ',' + (cy + 12) + ' C' + (cx + k * 34) + ',' + (cy + 32) + ' ' + (cx + k * 24) + ',' + (cy + 54) + ' ' + (cx + k * 15) + ',' + (cy + 74) + ' M' + (cx + k * 29) + ',' + (cy + 14) + ' C' + (cx + k * 30) + ',' + (cy + 32) + ' ' + (cx + k * 21) + ',' + (cy + 54) + ' ' + (cx + k * 11) + ',' + (cy + 73), mx(MU, 56, DK), 1, .6); return b; }
    var lr = rect(-1), mr = rect(1), E = S('g', null, G);
    A.solid(E, 'M' + (cx - 13) + ',' + (cy - 31) + ' C' + (cx - 9) + ',' + (cy - 45) + ' ' + (cx + 9) + ',' + (cy - 45) + ' ' + (cx + 13) + ',' + (cy - 31) + ' Z', mx('#bfe0ee', 74, 'var(--pan)'), { ao: 4, rim: 1.4, sw: 1.1 });
    A.solid(E, A.ell(cx, cy, 34, 34), '#efe8df', { ao: 9, rim: 2, sw: 1.2 }); A.solid(E, A.ell(cx, cy, 29.6, 29.6), '#a8413a', { ao: 0, rim: 0, sw: .6 }); A.solid(E, A.ell(cx, cy, 27.4, 27.4), mx('#d7e6ea', 82, 'var(--pan)'), { ao: 14, aoo: .35, rim: 0, sw: .6 });
    A.solid(E, 'M' + (cx - 25) + ',' + (cy - 22) + ' C' + (cx - 16) + ',' + (cy - 26) + ' ' + (cx - 10) + ',' + (cy - 26) + ' ' + (cx - 6) + ',' + (cy - 25) + ' L' + (cx - 7) + ',' + (cy - 21) + ' C' + (cx - 14) + ',' + (cy - 21) + ' ' + (cx - 20) + ',' + (cy - 18) + ' ' + (cx - 25) + ',' + (cy - 22) + ' Z M' + (cx + 25) + ',' + (cy - 22) + ' C' + (cx + 16) + ',' + (cy - 26) + ' ' + (cx + 10) + ',' + (cy - 26) + ' ' + (cx + 6) + ',' + (cy - 25) + ' L' + (cx + 7) + ',' + (cy - 21) + ' C' + (cx + 14) + ',' + (cy - 21) + ' ' + (cx + 20) + ',' + (cy - 18) + ' ' + (cx + 25) + ',' + (cy - 22) + ' Z', '#6b452c', { ao: 2, rim: .6, sw: .8 });
    A.solid(E, A.ell(cx, cy - 16, 11, 6), mx('#f3efe2', 80, 'var(--csf)'), { ao: 4, rim: 1.2, sw: .9 }); S('line', { x1: cx, y1: cy - 46, x2: cx, y2: cy - 70, stroke: 'var(--mut)', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }, E);
    return { cor: E, lr: lr, mr: mr, rot: function (a) { E.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' ' + cx + ' ' + cy + ')'); } };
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
    var STM = window.Atlas.solid(g, 'M196,196 C186,204 184,226 188,246 C176,262 166,292 168,328 C170,362 184,388 196,410 L314,410 C326,388 340,362 342,328 C344,292 334,262 322,246 C326,226 324,204 314,196 C296,188 214,188 196,196 Z', 'color-mix(in srgb,var(--wm) 88%,var(--gm))', { ao: 30, aoo: .42, rim: 3, sw: 1.4 }); window.Atlas.soft(STM.inner, 'M255,196 V410', '#170b08', 5, .3, 2.4); window.Atlas.soft(STM.inner, 'M190,248 C230,260 280,260 320,248', '#170b08', 5, .26, 2.4);
    T(g, 168, 222, '中脑', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' }); T(g, 168, 360, '脑桥', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var N = { n3R: [225, 214], n3L: [285, 214], n6R: [218, 340], n6L: [292, 340], pR: [204, 378], pL: [306, 378] };
    S('ellipse', { cx: 225, cy: 214, rx: 16, ry: 11, class: 'nucl' }, g); S('ellipse', { cx: 285, cy: 214, rx: 16, ry: 11, class: 'nucl' }, g);
    S('ellipse', { cx: 218, cy: 340, rx: 15, ry: 11, class: 'nucl' }, g); S('ellipse', { cx: 292, cy: 340, rx: 15, ry: 11, class: 'nucl' }, g);
    S('ellipse', { cx: 204, cy: 378, rx: 15, ry: 10, class: 'pprf' }, g); S('ellipse', { cx: 306, cy: 378, rx: 15, ry: 10, class: 'pprf' }, g);
    T(g, 255, 244, 'Ⅲ 核', { 'font-size': 11.5, 'text-anchor': 'middle', class: 'halo' }); T(g, 255, 330, 'Ⅵ 核', { 'font-size': 11.5, 'text-anchor': 'middle', class: 'halo' }); T(g, 255, 398, 'PPRF', { 'font-size': 11.5, 'text-anchor': 'middle', class: 'halo' });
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
      { t: '额叶侧视中枢：刺激性', s: '例：右侧额叶癫痫发作', dir: 1, k: 'cx', rule: '双眼看向病灶对侧（左）', rule2: '常伴头眼向左抽动', c: 'var(--dor)' },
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
  /* ---------- 正中矢状切面的头：脑、脑室、颅骨、静脉窦。标准坐标前方在左（大脑 x 24–448、y 6–206，枕骨大孔约 x 279–349、y 316）；m 把标准坐标映射到画面 ---------- */
  var Med = (function () {
    var A = window.Atlas, Sh = window.Shell, S = Sh.S, mx = A.mx, DK = A.DK, uid = 0, WM = 'var(--wm)', CX = 'var(--cortex)', GM = 'var(--gm)', LT = '#fff3ea', BO = 'var(--bone)', DU = 'var(--dura)', VC = mx('var(--csf)', 52, '#6fb4d8');
    var OUT = [[30, 140], [24, 104], [40, 64], [80, 34], [140, 14], [210, 6], [280, 10], [340, 26], [392, 54], [428, 92], [446, 132], [440, 166], [416, 186], [380, 196], [330, 200], [290, 204], [272, 206], [246, 206], [226, 198], [180, 190], [150, 172], [120, 160], [84, 166], [52, 160]];
    var D = {   // 每项 [正常, 脑积水]，两条路径命令结构相同，可以逐点过渡
      cc: ['M172,152 C156,153 139,147 131,133 C124,118 134,104 152,97 C186,84 226,81 262,82 C306,83 340,91 354,109 C362,120 360,134 349,137 C340,139 334,132 331,124 C321,108 294,99 262,98 C226,97 190,101 165,111 C151,117 145,126 149,134 C153,142 162,147 172,152 Z',
        'M166,168 C146,168 127,158 120,142 C113,118 130,96 156,85 C190,71 226,66 262,66 C312,67 352,80 368,105 C376,118 373,132 363,135 C354,137 348,130 345,122 C334,98 300,79 262,78 C226,77 190,83 164,94 C145,103 133,118 136,135 C139,150 151,161 166,168 Z'],
      lv: ['M152,132 C158,114 200,103 256,103 C300,103 332,111 346,132 C360,146 380,151 404,152 C388,161 360,163 342,156 C332,152 322,142 306,133 C286,123 246,122 214,131 C196,137 186,147 172,149 C160,149 150,142 152,132 Z',
        'M136,140 C138,104 196,82 256,82 C308,82 350,97 366,128 C382,142 402,147 422,148 C406,170 366,178 340,170 C324,164 312,152 296,146 C276,138 248,138 222,148 C206,156 190,166 170,164 C148,162 136,154 136,140 Z'],
      fx: ['M338,129 C312,119 276,117 246,125 C224,132 210,143 204,159', 'M348,138 C322,134 284,131 250,139 C226,146 211,155 204,168'],
      v3: ['M208,152 C226,139 276,132 316,144 C322,147 322,152 314,155 C300,158 282,166 262,176 C250,182 240,184 232,185 C226,188 222,194 218,201 C215,195 210,188 203,185 C202,175 204,163 208,152 Z',
        'M200,152 C220,136 280,128 322,138 C331,143 329,154 318,159 C306,166 292,177 272,189 C258,198 246,199 237,198 C230,200 225,206 219,213 C213,205 204,198 194,193 C192,180 194,165 200,152 Z'],
      v4: ['M335,199 C331,222 321,250 317,286 C327,280 339,265 351,248 C359,240 364,233 362,228 C354,222 344,211 339,200 Z', 'M333,196 C325,220 312,250 309,292 C326,288 348,272 366,252 C377,242 382,233 377,226 C366,220 350,208 344,196 Z']
    };
    var BS = 'M248,186 C254,194 259,198 260,203 C242,207 235,222 238,236 C241,250 253,259 268,258 C268,272 281,294 291,312 C298,328 301,344 302,372 L327,372 C327,344 325,326 321,312 C316,298 314,286 317,272 C320,250 324,232 334,208 C338,204 347,203 349,196 C351,189 346,185 345,181 C349,175 347,166 339,163 C332,156 324,152 316,152 C296,159 270,170 248,186 Z';
    var DI = 'M206,152 C222,137 276,129 318,143 C326,149 322,156 314,156 C296,162 270,176 253,192 C247,195 241,193 236,189 C230,191 224,195 220,203 L213,203 C213,195 208,191 200,188 C197,178 201,166 206,152 Z';
    var CB = 'M347,205 C354,196 372,191 394,194 C420,198 439,211 445,231 C449,251 440,271 420,280 C400,288 376,285 362,273 C353,265 351,255 357,247 C365,239 369,232 365,226 C358,218 349,213 347,205 Z';
    // 小脑扁桃体：原位、下疝到椎管上段
    var TN = ['M350,262 C343,266 339,272 340,280 C342,287 346,291 352,291 C358,291 364,289 369,285 C375,281 377,274 372,268 C366,263 357,259 350,262 Z', 'M350,262 C339,271 331,288 328,308 C326,324 326,342 330,352 C334,357 338,350 338,338 C339,320 346,306 360,294 C372,285 377,275 371,267 C365,261 356,259 350,262 Z'];
    function MP(d, m) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (q, a, b) { var p = m(+a, +b); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }); }
    function IV(x, y) { return [(x - 92) / 1.02 + 24, (y - 107) / 1.17 + 6]; }   // 颅骨这几条是按“脑脊液循环”那幅的画面坐标描的
    var SK = MP('M424,470 L438,486 C486,454 528,416 549,380 C568,346 575,306 570,262 C559,138 444,58 298,60 C150,62 52,142 42,228 C37,262 40,292 50,314 C54,324 60,330 70,332 C92,334 120,328 148,327 C172,325 200,324 224,336 C234,344 234,368 232,392 C232,410 246,416 264,418 C288,422 310,436 326,456 C334,468 340,478 345,483 C351,486 357,478 352,468 C344,452 332,437 318,417 C304,396 294,372 293,348 C292,341 287,341 286,348 C286,362 282,372 272,373 C261,373 260,358 257,344 C254,334 244,328 230,324 C204,316 176,314 150,314 C144,302 136,300 134,312 C112,312 92,306 82,292 C66,272 61,252 64,232 C74,152 164,82 298,80 C430,78 534,150 547,262 C552,302 546,338 530,364 C508,402 466,438 424,470 Z', IV), CAV = MP('M424,470 C466,438 508,402 530,364 C546,338 552,302 547,262 C534,150 430,78 298,80 C164,82 74,152 64,232 C61,252 66,272 82,292 C92,306 112,312 134,312 L150,314 C176,314 204,316 230,324 C244,328 254,334 257,344 C260,358 261,373 272,373 C282,372 286,362 286,348 C287,341 292,341 293,348 C294,372 304,396 318,417 C332,437 344,452 352,468 C360,488 363,508 363,531 L412,531 C412,508 416,488 424,470 Z', IV), DIP = MP('M53,268 C48,156 156,72 298,70 C440,68 548,146 559,262 C562,304 554,344 536,370 C518,398 478,434 440,464', IV), DIP2 = MP('M246,392 C270,404 300,416 334,462', IV), SSS = MP('M66,224 C78,150 166,81 298,80 C430,78 534,150 547,262 C550,292 548,318 541,344 C538,349 531,347 532,340 C538,314 538,290 534,266 C520,164 420,93 298,93 C172,92 84,156 71,226 C70,229 66,228 66,224 Z', IV), SSL = MP('M69,228 C79,152 167,87 298,86.5 C426,86 528,158 540,262 C543,290 541,318 536,343', IV), TEN = MP('M541,343 C516,340 482,334 446,322', IV);
    var AIR = [MP('M62,298 C70,296 78,304 82,316 C80,326 68,326 60,318 C56,310 57,300 62,298 Z', IV), MP('M242,376 C252,382 268,384 280,386 C288,392 288,404 278,406 C262,408 246,404 241,396 C239,388 238,378 242,376 Z', IV)], GR = [[250, 92], [286, 90], [322, 90], [358, 93]].map(function (p) { return IV(p[0], p[1]); });
    function mix(a, b, k) { var B = b.match(/-?[\d.]+/g), i = 0; return a.replace(/-?[\d.]+/g, function (v) { var w = B[i++]; return (+v + (w - v) * k).toFixed(2); }); }
    function speck(g, d, w, n, seed, c, r) { var p = S('path', { d: d, fill: 'none' }, g), L = p.getTotalLength(), s = '', i, q; function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } R(); for (i = 0; i < n; i++) { q = p.getPointAtLength(L * (i + R() * .9) / n); s += 'M' + (q.x + (R() - .5) * w).toFixed(1) + ',' + (q.y + (R() - .5) * w).toFixed(1) + 'l' + (R() * 1.6).toFixed(1) + ',' + (R() * 1.2).toFixed(1); } p.setAttribute('d', s); p.setAttribute('stroke', c); p.setAttribute('stroke-width', r); p.setAttribute('stroke-linecap', 'round'); return p; }
    // 半球内侧面中央：透明隔、穹窿、胼胝体（o.csf 时透出侧脑室）
    function core(G, m, o, h) {
      var k = o.k || 1, Q = function (d) { return MP(d, m); };
      A.shade(G, Q('M150,136 C146,120 166,106 262,96 C310,98 336,112 340,138 C330,160 300,180 262,196 C240,200 214,200 198,188 C186,170 158,156 150,136 Z'), .34, (5 * k).toFixed(1));
      S('path', { d: Q('M150,134 C150,118 176,106 262,98 C306,99 330,112 336,132 C326,156 296,176 258,192 C236,198 214,196 200,186 C196,164 160,152 150,134 Z'), fill: mx(CX, 80, DK), class: 'flat' }, G);
      if (o.csf) h.lv = A.solid(G, Q(D.lv[0]), o.vc || VC, { ao: 7 * k, aoo: .35, rim: 1.6 * k, sw: 1.1, edge: 'var(--csf-edge)' });
      h.fx = A.tube(G, Q(D.fx[0]), 6.4 * k, WM); h.cc = A.solid(G, Q(D.cc[0]), WM, { ao: 7 * k, aoo: .4, rim: 1.8 * k, sw: 1 });
    }
    // 间脑（丘脑、下丘脑）、垂体、松果体
    function dienc(G, m, k, h, lite) {
      var Q = function (d) { return MP(d, m); }; h.di = A.solid(G, Q(DI), mx(CX, 90, WM), { ao: 9 * k, aoo: .42, rim: 1.6 * k, sw: 1 });
      A.soft(h.di.inner, Q('M206,166 C232,168 270,164 300,154'), DK, 2.4 * k, .3, 1.1 * k);   // 下丘脑沟
      if (!lite) { A.solid(G, Q(A.ell(210, 217, 11.5, 7.6)), mx('var(--cortex)', 82, 'var(--blood)'), { ao: 5 * k, rim: 1.2 * k, sw: .9 }); A.tube(G, Q('M216,200 C215,206 213,210 212,213'), 4 * k, mx(CX, 86, DK)); }
      A.solid(G, Q(A.ell(325, 147, 6.4, 4)), mx(CX, 78, DK), { ao: 3 * k, rim: 1 * k, sw: .8 });
    }
    // o: {csf 画脑室, k 线条粗细, ton 单独画小脑扁桃体, vc 脑室颜色, cp 脉络丛, hemi:false 不画半球}
    function draw(g, m, o) {
      o = o || {}; var k = o.k || 1, Q = function (d) { return MP(d, m); }, G = S('g', { class: 'flat' }, g), hemi = Sh.smooth(OUT.map(function (p) { return m(p[0], p[1]); }), true, .8), h = { g: G, m: m }, s = '', i;
      S('path', { d: hemi, fill: CX }, G); A.brainMed(G, { clip: hemi, map: m, k: 1.02 * k, ao: 26 }); core(G, m, o, h);
      A.shade(G, Q(BS), .3, 4).setAttribute('transform', 'translate(3,3)'); var b = h.stem = A.solid(G, Q(BS), mx(WM, 88, GM), { ao: 13 * k, aoo: .42, rim: 2 * k, sw: 1.1 }), I = b.inner;
      A.soft(I, Q('M246,212 C262,212 280,222 288,238 C290,250 282,258 270,258'), DK, 5 * k, .22, 2.4 * k); for (i = 0; i < 6; i++) s += 'M' + (240 + i * 1.5) + ',' + (213 + i * 7) + ' C' + (254 + i) + ',' + (209 + i * 7) + ' ' + (270 + i) + ',' + (213 + i * 7) + ' ' + (284 + i * .6) + ',' + (221 + i * 6) + ' '; A.line(I, Q(s), mx(GM, 60, DK), 1.1 * k, .42);
      A.line(I, Q('M300,170 C296,196 298,226 302,252 C305,276 310,296 314,320'), mx(GM, 60, DK), 1.2 * k, .34); A.soft(I, Q('M272,262 C276,284 290,304 298,330'), LT, 4 * k, .28, 1.8 * k); A.line(I, Q('M345,181 C340,180 336,181 333,183'), DK, 1.2 * k, .5);
      var C = h.cb = S('g', null, G); A.shade(C, Q(CB), .3, 4).setAttribute('transform', 'translate(3,3)'); S('path', { d: Q(CB), fill: WM }, C); A.ribbon(C, Q(CB), { w: 4.6 * k, step: 9.5 * k, len: 17 * k, ao: 15 * k, seed: 3, skip: function (x, y) { var p = m(368, 232); return Math.hypot(x - p[0], (y - p[1]) * .9) < 24 * k; } }); S('path', { d: Q(CB), fill: 'none', stroke: mx(GM, 52, DK), 'stroke-width': 1.2 }, C);
      A.line(C, Q('M366,231 C376,232 386,234 396,238 M372,231 C376,222 378,214 380,206 M380,233 C388,222 398,214 406,207 M390,236 C404,228 416,224 428,222 M394,238 C408,240 422,243 434,246 M388,238 C400,248 410,256 418,268 M380,236 C386,250 392,260 394,274 M372,236 C372,248 372,258 374,268'), mx(WM, 90, '#fff'), 2.6 * k, .8);
      if (o.ton) { h.ton = A.solid(G, Q(TN[0]), mx(GM, 80, WM), { ao: 6 * k, rim: 1.4 * k, sw: 1.2 }); A.line(h.ton.inner, Q('M338,276 C350,280 362,278 374,272 M336,288 C348,292 358,290 368,284 M332,302 C340,304 348,302 354,296 M328,316 C334,318 340,316 344,312 M326,330 C332,332 336,330 340,328'), DK, 1.1 * k, .45); }
      dienc(G, m, k, h);
      if (o.csf) {
        h.v3 = A.solid(G, Q(D.v3[0]), o.vc || VC, { ao: 6 * k, aoo: .35, rim: 1.4 * k, sw: 1.1, edge: 'var(--csf-edge)' }); A.solid(G, Q(A.ell(258, 154, 8, 5.4)), mx(CX, 88, WM), { ao: 3 * k, rim: 1 * k, sw: .8 });
        h.aq0 = A.line(G, Q('M315,152 C324,160 332,176 337,202'), 'var(--csf-edge)', 6.2 * k); h.aq = A.line(G, Q('M315,152 C324,160 332,176 337,202'), o.vc || VC, 4 * k);
        h.v4 = A.solid(G, Q(D.v4[0]), o.vc || VC, { ao: 6 * k, aoo: .35, rim: 1.4 * k, sw: 1.1, edge: 'var(--csf-edge)' });
        if (o.cp !== false) {   // 脉络丛
          var frill = function (x0, y0, x1, y1, bow, n) { var s = '', i; for (i = 0; i <= n; i++) { var u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - bow * Math.sin(Math.PI * u); s += (i ? 'Q' + (x - (x1 - x0) / n * .5).toFixed(1) + ',' + (y - 4.6).toFixed(1) + ' ' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } return s; };
          h.cp = S('g', null, G); [frill(222, 128, 334, 150, 9, 15), frill(346, 236, 324, 268, 0, 5)].forEach(function (c) { A.line(h.cp, Q(c), '#7c1f22', 4 * k, .9); A.line(h.cp, Q(c), '#d8645c', 2.2 * k, 1); });
        }
      }
      var last = '';
      // up：幕上脑室扩大程度；low：第四脑室和导水管
      h.set = function (up, low) {
        var key = up.toFixed(2) + low.toFixed(2); if (key === last) return; last = key; h.cc.set(Q(mix(D.cc[0], D.cc[1], up))); h.fx.set(Q(mix(D.fx[0], D.fx[1], up))); if (!o.csf) return; h.lv.set(Q(mix(D.lv[0], D.lv[1], up))); h.v3.set(Q(mix(D.v3[0], D.v3[1], up))); if (!h.wv) h.v4.set(Q(mix(D.v4[0], D.v4[1], low)));
        h.aq0.setAttribute('stroke-width', (6.2 + 2.4 * low) * k); h.aq.setAttribute('stroke-width', (4 + 2.4 * low) * k); if (h.cp) [0, 1].forEach(function (i) { h.cp.childNodes[i].setAttribute('transform', 'translate(0,' + (14 * up).toFixed(1) + ')'); });
      };
      // 推挤：w(x, y) 返回位移后的标准坐标；t 为扁桃体下疝程度
      h.push = function (w, t) { h.wv = 1; h.stem.set(Q(MP(BS, w))); if (h.v4) h.v4.set(Q(MP(D.v4[0], w))); if (h.ton) h.ton.set(Q(mix(TN[0], TN[1], t))); };
      return h;
    }
    // 整个头：颅腔、脑、小脑幕、颅骨、上矢状窦。o.clip [x, y, 宽, 高]；o.gran 蛛网膜颗粒；o.ext 椎管向下延长到的标准 y
    function head(g, m, o) {
      o = o || {}; var k = o.k || 1, Q = function (d) { return MP(d, m); }, c = o.clip, id = 'hd' + (++uid), W = S('g', { class: 'flat', style: o.move ? null : 'will-change:transform' }, g), G = W; if (c) { S('rect', { x: c[0], y: c[1], width: c[2], height: c[3], rx: o.rx || 0 }, S('clipPath', { id: id }, W)); G = S('g', { 'clip-path': 'url(#' + id + ')' }, W); }
      S('path', { d: Q(CAV), fill: mx('var(--csf)', 74, '#0d2036') }, G); A.line(G, Q(CAV.replace(' Z', '').replace(/ L([\d.]+,[\d.]+) C/, ' M$1 C')), DU, 3.4 * k, .9);
      if (o.ext) { S('path', { d: Q('M289.7,366 L289.7,' + o.ext + ' L337.7,' + o.ext + ' L337.7,366 Z'), fill: mx('var(--csf)', 74, '#0d2036') }, G); A.line(G, Q('M289.7,364 L289.7,' + o.ext + ' M337.7,364 L337.7,' + o.ext), DU, 3.4 * k, .9); A.solid(G, Q('M302,366 L302,' + o.ext + ' L327,' + o.ext + ' L327,366 Z'), mx(WM, 88, GM), { ao: 13 * k, aoo: .42, rim: 2 * k, sw: 1.1 }); }
      var br = draw(G, m, o); A.line(G, Q(TEN), DU, 6.4 * k, .95); A.line(G, Q(TEN), mx('var(--vein)', 72, DK), 3.2 * k);
      var sk = A.solid(G, Q(SK), BO, { ao: 9 * k, aoo: .4, rim: 2 * k, sw: 1.2 }), a = m(0, 0), b = m(100, 0), f = (b[0] - a[0]) / 102; A.line(sk.inner, Q(DIP), mx(BO, 66, '#7a3f2c'), 8.5 * f, .55); speck(sk.inner, Q(DIP), 8.5 * f, 230, 7, mx(BO, 42, DK), 1.7 * Math.max(.6, f)); speck(sk.inner, Q(DIP2), 15 * f, 70, 5, mx(BO, 42, DK), 1.7 * Math.max(.6, f));
      AIR.forEach(function (d) { S('path', { d: Q(d), fill: '#1b0f0d', 'fill-opacity': .82, stroke: mx(BO, 48, DK), 'stroke-width': 1 }, sk.inner); });
      if (o.sss !== false) A.solid(G, Q(SSS), mx('var(--vein)', 78, DK), { ao: 5 * k, rim: 1.2 * k, sw: 1, edge: mx('var(--vein)', 42, DK) });
      if (o.gran) GR.forEach(function (p) { var q = m(p[0], p[1]), x = q[0], y = q[1]; A.solid(G, 'M' + (x - 5) + ',' + (y + 7) + ' C' + (x - 10) + ',' + (y + 5) + ' ' + (x - 10) + ',' + (y - 1) + ' ' + (x - 6) + ',' + (y - 1.6) + ' C' + (x - 7) + ',' + (y - 6) + ' ' + (x - 1.6) + ',' + (y - 8) + ' ' + x + ',' + (y - 4.4) + ' C' + (x + 2) + ',' + (y - 8) + ' ' + (x + 7) + ',' + (y - 5.6) + ' ' + (x + 6) + ',' + (y - 1.4) + ' C' + (x + 10.4) + ',' + (y - .6) + ' ' + (x + 10) + ',' + (y + 5.4) + ' ' + (x + 5) + ',' + (y + 7) + ' Z', VC, { ao: 4, aoo: .3, rim: 1.2, sw: .9, edge: 'var(--csf-edge)' }); });
      return { br: br, g: G, W: W, m: m, Q: Q };
    }
    return { draw: draw, head: head, core: core, dienc: dienc, path: MP, mix: mix, OUT: OUT, D: D, SSL: SSL, SK: SK, GR: GR, hemi: function (m) { return Sh.smooth(OUT.map(function (p) { return m(p[0], p[1]); }), true, .8); } };
  })();
  /* ---------- 中脑背侧特写：松果体、上丘、顶盖前区、导水管 ---------- */
  function plTectum(g) {
    var A = window.Atlas, m = function (x, y) { return [268 + (x - 326) * 2.7, 134 + (y - 147) * 3]; }, H = Med.head(g, m, { k: 2.3, csf: 1, cp: false, sss: false, clip: [21, 51, 418, 298], rx: 12 }), q = A.solid(H.g, 'M0,0 L1,1 L0,1 Z', 'var(--cn)', { ao: 16, rim: 3, sw: 1.4 });
    return { setAttribute: function (k, r) { if (k === 'r') { q.style.display = +r > .5 ? '' : 'none'; q.set(A.ell(270, 128, +r, +r * .94)); } } };
  }
  function rPar() {
    var g = L.root;
    title('Parinaud 综合征：中脑背侧受压，双眼上不去');
    S('rect', { x: 20, y: 50, width: 420, height: 300, rx: 12, class: 'pc' }, g);
    var B = S('g', null, g);
    var tum = plTectum(B);
    window.Atlas.line(B, 'M316,204 L336,204', 'var(--ink)', 1.2, .8); window.Atlas.line(B, 'M232,214 L262,212', 'var(--ink)', 1.2, .8); T(B, 340, 208, '上丘、顶盖前区', { 'font-size': 12.5, class: 't-b halo' });
    T(B, 150, 262, '中脑', { 'font-size': 12.5, class: 'halo' }); T(B, 228, 218, '导水管', { 'font-size': 11.5, 'text-anchor': 'end', class: 'halo' });
    var tl = T(g, 312, 104, '松果体瘤', { 'font-size': 13, class: 't-b halo', fill: 'var(--cn)', opacity: 0 });
    T(g, 36, 76, '矢状面（面朝左）', { 'font-size': 12.5, class: 'halo' });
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
    S('path', { d: 'M138,436 C150,452 154,470 150,488 C146,504 130,518 112,529 L330,529 C322,514 290,502 266,490 C250,480 243,456 242,404 L190,400 Z' }, window.Atlas.flesh(H, 6)); window.Atlas.headSide(S('g', { transform: 'translate(167,381) scale(-3.3,3.3)' }, H));
    S('ellipse', { cx: 250, cy: 512, rx: 40, ry: 16, fill: '#e8b7b0', stroke: '#c48a82', opacity: .8 }, H);
    T(H, 294, 517, '肺尖', { 'font-size': 11.5, class: 't-b halo' });
    var dP = 'M172,356 C178,384 182,410 188,440 L194,472 C204,478 214,482 228,488 C240,494 246,498 248,500 C240,470 236,440 232,412 C226,396 212,384 196,376 C176,370 150,372 130,375';
    S('path', { d: dP, class: 'chain0' }, g);
    var seg = [S('path', { d: 'M172,356 C178,384 182,410 188,440 L194,472', class: 'chain', stroke: 'var(--stt)' }, g), S('path', { d: 'M194,472 C204,478 214,482 228,488 C240,494 246,498 248,500 C240,470 236,440 232,412', class: 'chain', stroke: 'var(--org)' }, g), S('path', { d: 'M232,412 C226,396 212,384 196,376 C176,370 150,372 130,375', class: 'chain', stroke: 'var(--cn)' }, g)];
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
    S('rect', { x: 21, y: 50, width: 598, height: 390 }, S('clipPath', { id: 'cavP' }, g)); plCav(S('g', { transform: 'translate(30.9,-165) scale(1.18)' }, S('g', { 'clip-path': 'url(#cavP)' }, g)), { nerves: false });
    T(g, cx, 383, '蝶窦 / 蝶骨', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'onfig', style: 'fill:#f4efe4;stroke:#2a1f1a' });
    T(g, cx, 264, '垂体', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'halo' });
    var chi = S('ellipse', { cx: cx, cy: 158, rx: 47, ry: 11, fill: 'var(--vis)', 'fill-opacity': .35, stroke: 'var(--vis)', 'stroke-width': 1.5 }, g);
    T(g, cx, 138, '视交叉（Ⅱ）', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--vis)', class: 'halo' });
    var nodes = {};
    [-1, 1].forEach(function (sd) {
      var sx = cx + sd * 112;
      var n6 = S('circle', { cx: sx + sd * 26, cy: 262, r: 7.5, class: 'cn' }, g);
      var wx = sx + sd * 58, ns = [['3', wx, 200], ['4', wx + sd * 3, 222], ['V1', wx + sd * 4, 246], ['V2', wx + sd * 2, 272]].map(function (n) { return S('circle', { cx: n[1], cy: n[2], r: 8, class: 'cn' }, g); });
      if (sd < 0) nodes = { n3: ns[0], n4: ns[1], v1: ns[2], v2: ns[3], n6: n6 };
    });
    var LB = [['动眼神经 Ⅲ', 200, 'n3'], ['滑车神经 Ⅳ', 222, 'n4'], ['眼神经 V1', 246, 'v1'], ['上颌神经 V2', 272, 'v2']];
    LB.forEach(function (l) { var p = nodes[l[2]]; S('line', { x1: +p.getAttribute('cx') - 9, y1: l[1], x2: 130, y2: l[1], class: 'lead' }, g); T(g, 126, l[1] + 4, l[0], { 'font-size': 13, 'text-anchor': 'end' }); });
    S('line', { x1: 181, y1: 270, x2: 196, y2: 320, class: 'lead' }, g); T(g, 206, 336, '展神经 Ⅵ（窦内）', { 'font-size': 13, 'text-anchor': 'middle', class: 'halo' });
    T(g, 213, 247 + 4, '颈内', { 'font-size': 11, 'text-anchor': 'middle', class: 't-white t-b' }); T(g, 213, 260 + 4, '动脉', { 'font-size': 11, 'text-anchor': 'middle', class: 't-white t-b' });
    T(g, 208, 184, '海绵窦', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--stt)', class: 'halo' });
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
