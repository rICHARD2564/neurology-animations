(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var BLUE = 'var(--stt)', ORG = 'var(--org)';
  // 纤维：右视野（蓝，入左半球）、左视野（橙，入右半球）。坐标：患者视角，从头顶看，患者左眼在左
  var F = {
    Lt: { c: BLUE, pts: [[166, 142], [198, 172], [258, 226], [232, 270], [210, 310]] },
    Ln: { c: ORG, pts: [[212, 146], [240, 180], [280, 230], [320, 270], [350, 310]] },
    Rn: { c: BLUE, pts: [[348, 146], [320, 180], [280, 230], [240, 270], [210, 310]] },
    Rt: { c: ORG, pts: [[394, 142], [362, 172], [302, 226], [328, 270], [350, 310]] },
    LradU: { c: BLUE, pts: [[210, 310], [186, 380], [198, 478]] },
    LradL: { c: BLUE, pts: [[210, 310], [150, 300], [126, 360], [178, 476]] },
    RradU: { c: ORG, pts: [[350, 310], [374, 380], [362, 478]] },
    RradL: { c: ORG, pts: [[350, 310], [410, 300], [434, 360], [382, 476]] }
  };
  var LES = {
    'optic-nerve': { no: 1, name: '左侧视神经', at: [214, 174], cut: { Lt: 1, Ln: 1 }, vf: 'monoL', cause: '视神经本身病变（视神经炎、缺血、外伤）、受压迫、颅内压增高', pupil: '左眼直接对光反射消失、间接存在；右眼直接存在、间接消失（传入障碍）',
      why: '视神经里是同一只眼的全部纤维（鼻侧 + 颞侧），切断后整只眼看不见。', exam: '视神经炎 → 中心暗点；视网膜中央动脉闭塞 → 突然失明；视乳头水肿 → 周边视野缺损、生理盲点扩大；癔症 → 管状视野。' },
    chiasm: { no: 2, name: '视交叉正中', at: [280, 230], cut: { Ln: 1, Rn: 1 }, vf: 'bitemporal', cause: '垂体瘤（最常见）、颅咽管瘤和其他鞍内肿瘤', pupil: '一般无明显改变',
      why: '正中走的是双眼鼻侧视网膜来的交叉纤维，它们看的是颞侧视野。', exam: '“双颞侧”先想垂体瘤；整个视交叉受损可全盲，如垂体瘤卒中。' },
    'chiasm-lat': { no: 3, name: '视交叉左外侧', at: [256, 224], cut: { Lt: 1 }, vf: 'nasalL', cause: '颈内动脉严重硬化，从外侧压迫视交叉', pupil: '一般无明显改变',
      why: '外侧走的是同侧颞侧视网膜的不交叉纤维，它们看的是鼻侧视野。', exam: '只有病灶侧一只眼的鼻侧缺损；和“双颞侧”“同向”都不同。' },
    tract: { no: 4, name: '左侧视束', at: [226, 280], cut: { Lt: 1, Rn: 1 }, vf: 'homR', cause: '颞叶肿瘤向内侧压迫、鞍旁病变', pupil: '光照偏盲侧视网膜时，对光反射消失（偏盲性瞳孔强直）：瞳孔纤维还走在视束里',
      why: '过了视交叉，左侧视束 = 左眼颞侧 + 右眼鼻侧纤维，都看右侧视野。', exam: '与枕叶病变鉴别：视束病变偏盲侧对光反射消失，没有黄斑回避。' },
    meyer: { no: 5, name: '左颞叶 Meyer 襻（视辐射下部）', at: [128, 352], cut: { LradL: 1 }, vf: 'supR', cause: '颞叶后部肿瘤或血管病（大脑中动脉下干梗死）', pupil: '正常',
      why: '视辐射下部绕经颞叶，传的是视网膜下半部的信号，看的是上方视野。', exam: '口诀“颞上顶下”。内囊后肢病变累及全部视辐射 → 对侧同向偏盲。' },
    parietal: { no: 6, name: '左顶叶视辐射上部', at: [187, 392], cut: { LradU: 1 }, vf: 'infR', cause: '顶叶肿瘤或血管病', pupil: '正常',
      why: '视辐射上部经过顶叶，传的是视网膜上半部的信号，看的是下方视野。', exam: '常伴顶叶体征：优势侧 Gerstmann 综合征，非优势侧偏侧忽视。' },
    occipital: { no: 7, name: '左枕叶视皮质', at: [190, 478], cut: { LradU: .97, LradL: .97 }, vf: 'homRmac', cause: '枕叶梗死（大脑后动脉闭塞）、出血或肿瘤压迫', pupil: '偏盲侧对光反射存在（瞳孔纤维在外侧膝状体之前已离开）',
      why: '左侧视皮质接收全部右侧视野；黄斑代表区大，且由大脑中、后动脉双重供血，中心视力得以保留。', exam: '刺激性病变 → 对侧视野闪光型幻视；局限病变 → 对侧象限盲；枕叶前部 → 视觉失认。' },
    cortical: { no: 8, name: '双侧枕叶', at: [280, 478], cut: { LradU: .97, LradL: .97, RradU: .97, RradL: .97 }, vf: 'cortical', cause: '双侧大脑后动脉闭塞、基底动脉尖综合征', pupil: '对光反射正常：这是皮质盲的关键（24.12 名解）',
      why: '双侧视皮质都坏了，图像无法形成；眼球、视神经和瞳孔反射弧完好。', exam: '双眼全盲 + 瞳孔对光反射正常 + 眼底正常；患者可否认自己失明（Anton 综合征）。' }
  };
  var ITEMS = [{ id: 'normal', name: '视觉通路：谁交叉、谁不交叉', short: '通路总览', group: '原理', cap: '鼻侧纤维交叉、颞侧不交叉：右侧视野全部进入左半球', tourMs: 9000 }]
    .concat(Object.keys(LES).map(function (k) { return { id: k, name: LES[k].name + '病变', short: LES[k].name.replace(/（.*）/, '').replace('左侧', '').replace('左', ''), group: '病灶', cap: VFNAME(LES[k].vf), tourMs: 7500 }; }))
    .concat([{ id: 'pupil', name: '瞳孔对光反射与三种瞳孔异常', short: '瞳孔反射', group: '瞳孔', cap: '传入（Ⅱ）还是传出（Ⅲ）断了？Argyll Robertson 瞳孔', tourMs: 16000 }]);
  function VFNAME(v) { return { monoL: '左眼全盲', bitemporal: '双颞侧偏盲', nasalL: '左眼鼻侧偏盲', homR: '右侧同向偏盲', supR: '右侧同向上象限盲（“天上的馅饼”）', infR: '右侧同向下象限盲', homRmac: '右侧同向偏盲，黄斑回避', cortical: '双眼全盲（皮质盲），瞳孔反射正常' }[v]; }
  var QUIZ = [
    { q: '垂体瘤压迫视交叉正中最典型的视野缺损是', o: ['单眼全盲', '双颞侧偏盲', '同向偏盲', '上象限盲', '双鼻侧偏盲'], a: 1, why: '视交叉正中走的是双眼鼻侧视网膜（看颞侧视野）的交叉纤维。', id: 'chiasm' },
    { q: '右侧同向偏盲伴黄斑回避，病灶最可能在', o: ['右侧视束', '左侧视束', '左侧枕叶', '右侧枕叶', '视交叉'], a: 2, why: '右侧视野进入左半球；黄斑回避（黄斑区双重供血）提示枕叶。', id: 'occipital' },
    { q: '左侧颞叶 Meyer 襻受损出现', o: ['右侧同向上象限盲', '右侧同向下象限盲', '左侧同向上象限盲', '双颞侧偏盲', '左眼全盲'], a: 0, why: '视辐射下部纤维（Meyer 襻）绕颞角，管对侧上象限：颞叶病变 → 对侧上象限盲。', id: 'meyer' },
    { q: '皮质盲的特点是', o: ['瞳孔散大、对光反射消失', '双眼全盲但瞳孔对光反射正常', '单眼全盲', '双颞侧偏盲', '伴眼球运动障碍'], a: 1, why: '对光反射弧（视网膜 → 视束 → 顶盖前区 → 动眼神经）不经过枕叶，所以皮质盲时反射保留（24.12 名解）。', id: 'cortical', src: '24.12 名解' },
    { q: '左眼直接对光反射消失、间接对光反射存在；右眼直接存在、间接消失。病变在', o: ['左侧视神经', '左侧动眼神经', '右侧视神经', '视交叉', '枕叶'], a: 0, why: '传入（视神经）障碍：照病眼两眼都不缩，照健眼两眼都缩。若左动眼神经受损，则无论照哪只眼，左瞳都不缩。', id: 'pupil' },
    { q: 'Argyll Robertson 瞳孔的特点是', o: ['对光反射存在、调节反射消失', '对光反射消失、调节辐辏反射存在', '瞳孔散大固定', '单侧瞳孔缩小伴上睑下垂', '瞳孔大小正常'], a: 1, why: '神经梅毒：双侧瞳孔小、不规则，对光反射消失而调节反射存在。', id: 'pupil' },
    { q: '视束病变的视野改变是', o: ['同侧单眼盲', '对侧同向偏盲', '双颞侧偏盲', '同侧鼻侧偏盲', '黄斑回避的偏盲'], a: 1, why: '视束内已是同侧颞侧 + 对侧鼻侧纤维，损伤后对侧同向偏盲。', id: 'tract' },
    { q: '右侧同向偏盲，光照偏盲侧视网膜时瞳孔对光反射消失，无黄斑回避。病灶在', o: ['左侧视神经', '视交叉正中', '左侧视束', '左侧枕叶', '左侧顶叶'], a: 2, why: '同向偏盲 → 视交叉以后；瞳孔纤维在视束里、到外侧膝状体之前才离开，所以视束病变对光反射消失，枕叶病变存在（p29–30）。', id: 'tract' },
    { q: '颈内动脉严重硬化，从左侧压迫视交叉外侧部，典型的视野缺损是', o: ['双颞侧偏盲', '左眼鼻侧偏盲', '左眼颞侧偏盲', '右侧同向偏盲', '左眼全盲'], a: 1, why: '视交叉外侧是同侧颞侧视网膜的不交叉纤维，管鼻侧视野 → 左眼鼻侧偏盲（p29）。', id: 'chiasm-lat' }
  ];
  var L = {}, seq = null;
  function draw(lesKey) {
    var g = S('g', { transform: 'translate(10,6)' }, L.root);
    // 头部轮廓与脑
    S('path', { d: Sh.smooth([[280, 60], [400, 80], [470, 170], [480, 330], [440, 470], [360, 520], [200, 520], [120, 470], [80, 330], [90, 170], [160, 80]], true, .9), class: 'head flat' }, g); window.Atlas.ribbon(g, g.lastChild.getAttribute('d'), { w: 12, step: 42, len: 34, ao: 30, seed: 21, skip: function (x, y) { return y < 130 || (y > 470 && x > 130 && x < 430); } }).setAttribute('opacity', .8);
    // 视野（眼睛上方，患者所见）
    var fields = {};
    [['L', 190], ['R', 370]].forEach(function (e) {
      var fx = e[1], fy = 46, r = 30, fg = S('g', null, g);
      S('path', { d: 'M' + fx + ',' + (fy - r) + ' A' + r + ',' + r + ' 0 0 0 ' + fx + ',' + (fy + r) + 'Z', fill: ORG, opacity: .75 }, fg);
      S('path', { d: 'M' + fx + ',' + (fy - r) + ' A' + r + ',' + r + ' 0 0 1 ' + fx + ',' + (fy + r) + 'Z', fill: BLUE, opacity: .75 }, fg);
      var def = S('g', null, fg);
      S('circle', { cx: fx, cy: fy, r: r, fill: 'none', stroke: 'var(--mut)' }, fg);
      T(fg, fx + (e[0] === 'L' ? -40 : 40), fy + 5, e[0] === 'L' ? '左眼' : '右眼', { 'font-size': 13, 'text-anchor': e[0] === 'L' ? 'end' : 'start', class: 't-b' });
      fields[e[0]] = { x: fx, y: fy, r: r, def: def };
      S('circle', { cx: fx, cy: 110, r: 36, class: 'eyeb' }, g);
      S('path', { d: 'M' + (fx - 30) + ',126 A36,36 0 0 0 ' + (fx + 30) + ',126', class: 'retina' }, g);
      S('circle', { cx: fx, cy: 80, r: 9, class: 'lens' }, g);
    });
    T(g, 112, 46, '左侧视野', { 'font-size': 12, fill: ORG, 'text-anchor': 'end', class: 't-b' });
    T(g, 448, 46, '右侧视野', { 'font-size': 12, fill: BLUE, class: 't-b' });
    // 纤维
    var paths = {};
    Object.keys(F).forEach(function (k) {
      var p = S('path', { d: Sh.smooth(F[k].pts, false, .8), class: 'fib', stroke: F[k].c }, g);
      paths[k] = { p: p, len: p.getTotalLength(), dots: [0, 1, 2].map(function () { return S('circle', { r: 4, fill: F[k].c, class: 'ph' }, g); }) };
    });
    S('ellipse', { cx: 210, cy: 312, rx: 14, ry: 10, class: 'lgn' }, g); S('ellipse', { cx: 350, cy: 312, rx: 14, ry: 10, class: 'lgn' }, g);
    S('path', { d: 'M150,486 Q200,500 250,484', class: 'cortex' }, g); S('path', { d: 'M310,484 Q360,500 410,486', class: 'cortex' }, g);
    [['视神经', 150, 178, 'end'], ['视交叉', 304, 236, 'start'], ['视束', 248, 296, 'start'], ['外侧膝状体', 176, 316, 'end'], ['Meyer 襻（颞叶）', 108, 344, 'end'], ['视辐射上部（顶叶）', 228, 400, 'start'], ['枕叶视皮质（距状沟）', 280, 524, 'middle']].forEach(function (l) { T(g, l[1], l[2], l[0], { 'font-size': 12.5, 'text-anchor': l[3], class: 'halo vlab' }); });
    T(g, 280, 268, '鼻侧纤维交叉', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut halo' });
    var les = lesKey ? LES[lesKey] : null, cutAt = {};
    if (les) {
      var lg = S('g', null, g);
      (lesKey === 'cortical' ? [[196, 482], [364, 482]] : [les.at]).forEach(function (a) { S('circle', { cx: a[0], cy: a[1], r: 15, class: 'les' }, lg); });
      Object.keys(les.cut).forEach(function (k) {
        var pp = paths[k], best = 1e9, at = 0;
        if (les.cut[k] < 1) at = pp.len * les.cut[k];
        else { for (var l = 0; l <= pp.len; l += 2) { var q = pp.p.getPointAtLength(l), d = Math.pow(q.x - les.at[0], 2) + Math.pow(q.y - les.at[1], 2); if (d < best) { best = d; at = l; } } }
        cutAt[k] = at;
        var dead = S('path', { d: Sh.smooth(F[k].pts, false, .8), class: 'fib dead' }, g);
        dead.style.strokeDasharray = '0 ' + at.toFixed(0) + ' ' + (pp.len + 20).toFixed(0);
      });
      defects(fields, les.vf);
    }
    return { paths: paths, cutAt: cutAt };
  }
  function defects(fields, kind) {
    function half(f, side) { return 'M' + f.x + ',' + (f.y - f.r) + ' A' + f.r + ',' + f.r + ' 0 0 ' + (side === 'R' ? 1 : 0) + ' ' + f.x + ',' + (f.y + f.r) + 'Z'; }
    function quad(f, q) { var sx = q[1] === 'R' ? 1 : -1, sy = q[0] === 'U' ? -1 : 1; return 'M' + f.x + ',' + f.y + ' L' + f.x + ',' + (f.y + sy * f.r) + ' A' + f.r + ',' + f.r + ' 0 0 ' + (sx * sy < 0 ? 1 : 0) + ' ' + (f.x + sx * f.r) + ',' + f.y + 'Z'; }
    function all(f) { return 'M' + (f.x - f.r) + ',' + f.y + ' a' + f.r + ',' + f.r + ' 0 1 0 ' + 2 * f.r + ',0 a' + f.r + ',' + f.r + ' 0 1 0 ' + -2 * f.r + ',0'; }
    var Lf = fields.L, Rf = fields.R, add = function (f, d) { S('path', { d: d, class: 'vdef' }, f.def); };
    if (kind === 'monoL') add(Lf, all(Lf));
    if (kind === 'bitemporal') { add(Lf, half(Lf, 'L')); add(Rf, half(Rf, 'R')); }
    if (kind === 'nasalL') add(Lf, half(Lf, 'R'));
    if (/^homR/.test(kind)) { add(Lf, half(Lf, 'R')); add(Rf, half(Rf, 'R')); }
    if (kind === 'supR') { add(Lf, quad(Lf, 'UR')); add(Rf, quad(Rf, 'UR')); }
    if (kind === 'infR') { add(Lf, quad(Lf, 'DR')); add(Rf, quad(Rf, 'DR')); }
    if (kind === 'cortical') { add(Lf, all(Lf)); add(Rf, all(Rf)); }
    if (kind === 'homRmac') [Lf, Rf].forEach(function (f) { S('circle', { cx: f.x, cy: f.y, r: f.r * .26, fill: BLUE, opacity: .9 }, f.def); });
  }
  // 放大的视野图（患者所见）
  function field(g, cx, cy, r, kind, small) {
    var f = {};
    [['L', cx - (small ? 17 : 68)], ['R', cx + (small ? 17 : 68)]].forEach(function (e) {
      var x = e[1], fg = S('g', null, g);
      S('path', { d: 'M' + x + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 0 ' + x + ',' + (cy + r) + 'Z', fill: ORG, opacity: .75 }, fg);
      S('path', { d: 'M' + x + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 1 ' + x + ',' + (cy + r) + 'Z', fill: BLUE, opacity: .75 }, fg);
      var def = S('g', null, fg);
      if (!small) S('path', { d: 'M' + (x - r) + ',' + cy + ' H' + (x + r) + ' M' + x + ',' + (cy - r) + ' V' + (cy + r), stroke: 'var(--pan)', 'stroke-width': 1.4, opacity: .7, fill: 'none' }, fg);
      S('circle', { cx: x, cy: cy, r: r, fill: 'none', stroke: 'var(--mut)', 'stroke-width': small ? 1 : 1.6 }, fg);
      f[e[0]] = { x: x, y: cy, r: r, def: def };
    });
    if (kind) defects(f, kind);
  }
  function row(p, y, head, text, c) {
    var h = T(p, 590, y, head, { 'font-size': 14, class: 't-b' }); h.style.fill = c;
    return Sh.block(p, 650, y, text, { size: 14, width: 292 }) + 9;
  }
  function render(id) {
    L.root.innerHTML = '';
    if (id === 'pupil') return rPupil();
    var d = draw(LES[id] ? id : null);
    seq = { kind: 'path', d: d };
    var p = L.root, les = LES[id];
    if (les) {
      T(p, 590, 46, '病灶：' + les.name, { 'font-size': 17, class: 't-b' });
      T(p, 590, 72, VFNAME(les.vf), { 'font-size': 16, class: 't-b', fill: 'var(--acc)' });
      field(p, 760, 138, 48, les.vf);
      T(p, 692, 204, '左眼', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' }); T(p, 828, 204, '右眼', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' });
      T(p, 760, 142, '黑色', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(p, 760, 158, '看不见', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
      var y = 236;
      y = row(p, y, '为什么', les.why, 'var(--stt)');
      y = row(p, y, '病因', les.cause, 'var(--sym)');
      y = row(p, y, '瞳孔', les.pupil, 'var(--cn)');
      y = row(p, y, '考点', les.exam, 'var(--lesion)');
    } else {
      T(p, 590, 46, '视觉通路（从头顶看，患者左在左）', { 'font-size': 17, class: 't-b' });
      var yy = 76;
      ['颞侧视网膜纤维不交叉，鼻侧视网膜纤维在视交叉交叉；所以右侧视野（蓝）全部进左枕叶', '视辐射下部绕经颞叶，管对侧上象限；上部经顶叶，管对侧下象限：“颞上顶下”', '黄斑区由大脑中、后动脉双重供血 → 枕叶病变“黄斑回避”'].forEach(function (s) { yy = Sh.block(p, 590, yy, '• ' + s, { size: 13.5, width: 350 }) + 4; });
      T(p, 590, 236, '八处病灶 → 八种视野（黑色 = 看不见）', { 'font-size': 15, class: 't-b' });
      Object.keys(LES).forEach(function (k, i) {
        var e = LES[k], x = 590 + (i % 2) * 178, y0 = 248 + Math.floor(i / 2) * 62, G = S('g', null, p);
        S('rect', { x: x, y: y0, width: 172, height: 56, rx: 9, fill: 'var(--pan2)', stroke: 'var(--line)' }, G);
        S('circle', { cx: x + 14, cy: y0 + 14, r: 9, fill: 'var(--lesion)' }, G); T(G, x + 14, y0 + 18.5, String(e.no), { 'font-size': 12, 'text-anchor': 'middle', class: 't-w t-b' });
        field(G, x + 128, y0 + 28, 14, e.vf, true);
        var nm = { 'optic-nerve': ['视神经', '单眼全盲'], chiasm: ['视交叉正中', '双颞侧'], 'chiasm-lat': ['视交叉外侧', '同侧鼻侧'], tract: ['视束', '同向偏盲'], meyer: ['颞叶', '上象限盲'], parietal: ['顶叶', '下象限盲'], occipital: ['枕叶', '黄斑回避'], cortical: ['双侧枕叶', '皮质盲'] }[k];
        T(G, x + 27, y0 + 19, nm[0], { 'font-size': 13, class: 't-b' }); T(G, x + 12, y0 + 43, nm[1], { 'font-size': 12.5, class: 't-mut' });
        // 左图上标出同号病灶
        (k === 'cortical' ? [[196, 482], [364, 482]] : [e.at]).forEach(function (a) { var px = a[0] + 10 + (k === 'chiasm-lat' ? -12 : k === 'chiasm' ? 6 : 0), py = a[1] + 6 + (k === 'occipital' ? -22 : k === 'cortical' ? 16 : k === 'chiasm-lat' ? -8 : k === 'chiasm' ? 8 : 0); S('circle', { cx: px, cy: py, r: 9, fill: 'var(--lesion)', stroke: 'var(--pan)', 'stroke-width': 1.5 }, G); T(G, px, py + 4.5, String(e.no), { 'font-size': 12, 'text-anchor': 'middle', class: 't-w t-b' }); });
      });
    }
    T(p, 590, 522, '视交叉以前 → 单眼；视交叉 → 双颞侧；视交叉以后 → 对侧同向', { 'font-size': 12.8, class: 't-mut' });
    return { html: htmlFor(id), cap: Sh.item(id).cap };
  }
  function tick(t) {
    if (!seq) return;
    if (seq.kind === 'path') {
      var d = seq.d;
      Object.keys(d.paths).forEach(function (k) {
        var pp = d.paths[k], rad = /rad/.test(k), cut = d.cutAt[k];
        pp.dots.forEach(function (c, i) {
          var ph = ((t / 2200) + i / 3 + (rad ? .5 : 0)) % 1, l = ph * pp.len;
          var stop = cut != null && l > cut;
          var q = pp.p.getPointAtLength(stop ? cut : l);
          c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1)); c.setAttribute('opacity', stop ? 0 : 1);
        });
      });
    } else if (seq.kind === 'pupil') pupilTick(t);
  }
  /* ---------- 瞳孔对光反射 ---------- */
  var PS = [
    { name: '正常', light: 'L', note: '照左眼：左眼直接反射 + 右眼间接反射，两侧都缩小', cut: null },
    { name: '左视神经（传入）受损', light: 'L', note: '照左眼：两眼都不缩（光信号进不去）', cut: 'aff' },
    { name: '左视神经（传入）受损', light: 'R', note: '照右眼：两眼都缩小（传出完好）', cut: 'aff' },
    { name: '左动眼神经（传出）受损', light: 'R', note: '照右眼：右眼缩小，左眼不缩（且散大、上睑下垂）', cut: 'eff' }
  ];
  /* ---------- 单只眼（真实眼裂、虹膜、眼睑）；返回瞳孔、闭眼函数 ---------- */
  function plEye(g, x, y, r, s, o) {
    o = o || {}; var A = window.Atlas, k = r / 43, G = S('g', { class: 'flat' }, g), p = function (a, b) { return (x + s * a * k).toFixed(1) + ',' + (y + b * k).toFixed(1); };
    if (o.skin !== false) A.solid(G, 'M' + p(-60, 4) + ' C' + p(-52, -30) + ' ' + p(-20, -36) + ' ' + p(8, -36) + ' C' + p(40, -36) + ' ' + p(62, -22) + ' ' + p(64, 2) + ' C' + p(60, 24) + ' ' + p(34, 34) + ' ' + p(2, 34) + ' C' + p(-30, 34) + ' ' + p(-54, 26) + ' ' + p(-60, 4) + ' Z', 'var(--skin)', { ao: 16 * k, aoo: .34, rim: 2, sw: 1 });
    var eb = A.eyeball(G, x, y, r, s), lid = S('g', null, G), f = S('path', { fill: A.mx('var(--skin)', 95, '#7a3a28') }, lid), ln = A.line(lid, 'M0,0', '#22110c', 4.6 * k, .95); lid.style.display = 'none';
    function shut(v) {
      lid.style.display = v > .01 ? '' : 'none'; if (!(v > .01)) return; var h = r / 2, q = function (a, b) { return (x + s * r * a).toFixed(1) + ',' + (y + h * b).toFixed(1); }, m = function (a, b) { return a + (b - a) * v; }, low = 'C' + q(.45, m(-1.16, .98)) + ' ' + q(-.55, m(-1.05, 1.02)) + ' ' + q(-1.01, .24);
      f.setAttribute('d', 'M' + q(-1.01, .24) + ' C' + q(-.55, -1.3) + ' ' + q(.45, -1.42) + ' ' + q(1.02, -.08) + ' ' + low + ' Z'); ln.setAttribute('d', 'M' + q(1.06, -.06) + ' ' + low);
    }
    return { g: G, pupil: eb.pupil, iris: eb.iris, shut: shut };
  }
  function rPupil() {
    var g = S('g', null, L.root);
    T(g, 30, 40, '瞳孔对光反射通路', { 'font-size': 17, class: 't-b' });
    seq = { kind: 'pupil', g: g, idx: -1, eyes: {} };
    [['L', 160], ['R', 400]].forEach(function (e) {
      var x = e[1];
      var EY = plEye(g, x, 120, 60, e[0] === 'L' ? -1 : 1); seq.eyes[e[0]] = { pup: EY.pupil, x: x, lid: (function (E) { return { setAttribute: function (k, v) { if (k === 'height') E.shut(Math.min(1, v / 84)); } }; })(EY) };
      T(g, x, 62, e[0] === 'L' ? '左眼' : '右眼', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    });
    S('path', { d: 'M160,160 C170,220 230,250 280,300', class: 'aff', id: 'affL' }, g);
    S('path', { d: 'M400,160 C390,220 330,250 280,300', class: 'aff' }, g);
    S('ellipse', { cx: 280, cy: 310, rx: 50, ry: 16, class: 'pret' }, g); T(g, 280, 315, '顶盖前区', { 'font-size': 12.5, 'text-anchor': 'middle' });
    S('ellipse', { cx: 230, cy: 370, rx: 26, ry: 12, class: 'ew' }, g); S('ellipse', { cx: 330, cy: 370, rx: 26, ry: 12, class: 'ew' }, g);
    T(g, 280, 402, 'E-W 核（双侧）', { 'font-size': 12.5, 'text-anchor': 'middle' });
    S('path', { d: 'M260,320 L236,360 M300,320 L324,360', class: 'aff' }, g);
    seq.effL = S('path', { d: 'M230,382 C200,440 130,420 150,160', class: 'eff' }, g);
    S('path', { d: 'M330,382 C360,440 430,420 410,160', class: 'eff' }, g);
    T(g, 280, 214, '传入：视神经（Ⅱ）', { 'font-size': 13, 'text-anchor': 'middle', fill: 'var(--stt)', class: 't-b' });
    T(g, 280, 452, '传出：动眼神经（Ⅲ）副交感纤维 → 睫状神经节 → 瞳孔括约肌', { 'font-size': 13, 'text-anchor': 'middle', fill: 'var(--cn)', class: 't-b' });
    T(g, 280, 484, '反射弧不经过枕叶：皮质盲时对光反射正常', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    seq.x = S('g', null, g); seq.beam = S('path', { class: 'beam' }, g);
    seq.title = T(L.root, 590, 70, '', { 'font-size': 17, class: 't-b', fill: 'var(--acc)' });
    seq.note = S('g', null, L.root);
    [['视神经坏（传入）', '照患眼两眼都不缩，照健眼两眼都缩'], ['动眼神经坏（传出）', '不管照哪边，患眼都不缩']].forEach(function (a, i) { var by = 158 + i * 44; S('rect', { x: 586, y: by - 18, width: 356, height: 38, rx: 8, fill: 'var(--pan2)', stroke: 'var(--line)' }, L.root); T(L.root, 598, by + 6, a[0], { 'font-size': 13, class: 't-b' }); T(L.root, 930, by + 6, a[1], { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' }); });
    var y = 270;
    [['Argyll Robertson 瞳孔', '双侧瞳孔较小、大小不等、边缘不整；对光反射消失、调节反射存在（顶盖前区受损，神经梅毒）'], ['Horner 征', '瞳孔缩小 + 上睑轻度下垂 + 眼球内陷 + 面部少汗（交感通路）'], ['动眼神经麻痹', '瞳孔散大 + 上睑下垂 + 眼球外下斜；颞叶钩回疝早期先瞳孔散大']].forEach(function (a) { T(L.root, 590, y, a[0], { 'font-size': 15, class: 't-b' }); y = Sh.block(L.root, 590, y + 24, a[1], { size: 13.5, width: 350, attrs: { class: 't-mut' } }) + 18; });
  }
  function pupilTick(t) {
    var i = Math.floor(t / 4000) % PS.length, s = PS[i], ph = (t % 4000) / 4000;
    if (i !== seq.idx) {
      seq.idx = i; seq.title.textContent = s.name; seq.note.innerHTML = '';
      Sh.block(seq.note, 590, 104, s.note, { size: 15, width: 350 });
      seq.x.innerHTML = '';
      if (s.cut === 'aff') T(seq.x, 204, 236, '✗', { 'font-size': 26, fill: 'var(--lesion)', class: 't-b' });
      if (s.cut === 'eff') T(seq.x, 159, 401, '✗', { 'font-size': 26, fill: 'var(--lesion)', class: 't-b' });
      var ex = s.light === 'L' ? 160 : 400;
      seq.beam.setAttribute('d', 'M' + (ex + (s.light === 'L' ? -110 : 110)) + ',40 L' + ex + ',112');
    }
    var on = ph > .25 && ph < .85, a = on ? Math.min(1, (ph - .25) / .1) : 0;
    seq.beam.setAttribute('opacity', on ? 1 : 0);
    var react = function (eye) {
      if (s.cut === 'eff' && eye === 'L') return 0;
      if (s.cut === 'aff' && s.light === 'L') return 0;
      return 1;
    };
    ['L', 'R'].forEach(function (e) {
      var base = s.cut === 'eff' && e === 'L' ? 22 : 14;
      seq.eyes[e].pup.setAttribute('r', (base - 7 * a * react(e)).toFixed(1));
      seq.eyes[e].lid.setAttribute('height', s.cut === 'eff' && e === 'L' ? 34 : 0);
    });
  }
  function htmlFor(id) {
    if (id === 'pupil') return '<h2>瞳孔对光反射</h2><p class="en">视网膜 → 视神经 → 视交叉 → 视束 → 顶盖前区 → 双侧 E-W 核 → 动眼神经 → 睫状神经节 → 瞳孔括约肌</p><div class="tw"><table><tr><th>病变</th><th>照患眼</th><th>照健眼</th></tr><tr><td>视神经（传入）</td><td>两眼都不缩</td><td>两眼都缩</td></tr><tr><td>动眼神经（传出）</td><td>患眼不缩，健眼缩</td><td>患眼不缩，健眼缩</td></tr></table></div><div class="box tip"><b class="t">Argyll Robertson</b>对光反射消失、调节反射存在，见于神经梅毒。</div><div class="box warn"><b class="t">动眼神经麻痹 vs Horner</b>一看瞳孔：散大 = 副交感（Ⅲ）受损；缩小 = 交感受损。</div>';
    if (!LES[id]) return '<h2>视觉通路</h2><p class="en">颞侧纤维不交叉、鼻侧纤维交叉</p><div class="tw"><table><tr><th>病变部位</th><th>视野缺损</th></tr><tr><td>视神经</td><td>同侧单眼全盲</td></tr><tr><td>视交叉正中</td><td>双颞侧偏盲（垂体瘤）</td></tr><tr><td>视交叉外侧</td><td>同侧眼鼻侧偏盲（颈内动脉硬化）</td></tr><tr><td>视束</td><td>对侧同向偏盲，偏盲侧对光反射消失</td></tr><tr><td>颞叶 Meyer 襻</td><td>对侧同向上象限盲</td></tr><tr><td>顶叶视辐射</td><td>对侧同向下象限盲</td></tr><tr><td>枕叶</td><td>对侧同向偏盲，黄斑回避，对光反射存在</td></tr><tr><td>双侧枕叶</td><td>皮质盲，瞳孔反射正常</td></tr></table></div>';
    var l = LES[id];
    return '<h2>' + esc(l.name) + '病变</h2><p class="en">' + esc(VFNAME(l.vf)) + '</p><dl class="kv"><dt>为什么</dt><dd>' + esc(l.why) + '</dd><dt>常见病因</dt><dd>' + esc(l.cause) + '</dd><dt>瞳孔</dt><dd>' + esc(l.pupil) + '</dd></dl><div class="box warn"><b class="t">考点</b>' + esc(l.exam) + '</div><div class="box tip"><b class="t">定位口诀</b>视交叉以前 → 单眼；视交叉 → 双颞侧；视交叉以后 → 对侧同向。颞叶管上、顶叶管下；枕叶黄斑回避。教材 p29–30。</div>';
  }
  Sh.mount({
    title: '视觉通路与视野缺损',
    sub: '光点沿视觉纤维走：右侧视野（蓝）全部进入左半球。选一个病灶，看它挡住了哪几路，视野哪里变黑；另附瞳孔对光反射',
    items: ITEMS, defaultId: 'normal', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); S('line', { x1: 570, y1: 30, x2: 570, y2: 524, stroke: 'var(--line)' }, svg); Sh.onTick(tick); },
    render: render, quiz: QUIZ, table: function () { return htmlFor('normal'); }, tableName: '定位表'
  });
})();
