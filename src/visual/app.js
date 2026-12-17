(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var BLUE = '#3f86d8', ORG = '#ef8f2f';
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
    'optic-nerve': { name: '左侧视神经', at: [214, 174], cut: { Lt: 1, Ln: 1 }, vf: 'monoL', cause: '视神经炎、外伤、缺血', pupil: '左眼直接对光反射消失、间接存在（传入障碍）' },
    chiasm: { name: '视交叉正中', at: [280, 230], cut: { Ln: 1, Rn: 1 }, vf: 'bitemporal', cause: '垂体瘤（最常见）、颅咽管瘤', pupil: '一般无明显改变' },
    'chiasm-lat': { name: '视交叉左外侧', at: [256, 224], cut: { Lt: 1 }, vf: 'nasalL', cause: '颈内动脉硬化、动脉瘤压迫', pupil: '—' },
    tract: { name: '左侧视束', at: [226, 280], cut: { Lt: 1, Rn: 1 }, vf: 'homR', cause: '鞍区肿瘤、颞叶病变', pupil: '可有偏盲性瞳孔强直（视束含瞳孔纤维）' },
    meyer: { name: '左颞叶 Meyer 襻（视辐射下部）', at: [128, 352], cut: { LradL: 1 }, vf: 'supR', cause: '颞叶肿瘤、大脑中动脉下干梗死', pupil: '正常' },
    parietal: { name: '左顶叶视辐射上部', at: [187, 392], cut: { LradU: 1 }, vf: 'infR', cause: '顶叶病变', pupil: '正常' },
    occipital: { name: '左枕叶视皮质', at: [190, 478], cut: { LradU: .97, LradL: .97 }, vf: 'homRmac', cause: '大脑后动脉闭塞', pupil: '正常（反射弧在外侧膝状体之前）' },
    cortical: { name: '双侧枕叶', at: [280, 478], cut: { LradU: .97, LradL: .97, RradU: .97, RradL: .97 }, vf: 'cortical', cause: '基底动脉尖、双侧大脑后动脉闭塞', pupil: '对光反射正常——皮质盲的关键（24.12 名解）' }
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
    { q: '视束病变的视野改变是', o: ['同侧单眼盲', '对侧同向偏盲', '双颞侧偏盲', '同侧鼻侧偏盲', '黄斑回避的偏盲'], a: 1, why: '视束内已是同侧颞侧 + 对侧鼻侧纤维，损伤后对侧同向偏盲。', id: 'tract' }
  ];
  var L = {}, seq = null;
  function draw(lesKey) {
    var g = S('g', { transform: 'translate(10,6)' }, L.root);
    // 头部轮廓与脑
    S('path', { d: Sh.smooth([[280, 60], [400, 80], [470, 170], [480, 330], [440, 470], [360, 520], [200, 520], [120, 470], [80, 330], [90, 170], [160, 80]], true, .9), class: 'head' }, g);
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
  function render(id) {
    L.root.innerHTML = '';
    if (id === 'pupil') return rPupil();
    var d = draw(LES[id] ? id : null);
    seq = { kind: 'path', d: d };
    var p = L.root, les = LES[id];
    T(p, 590, 50, les ? '病灶：' + les.name : '视觉通路（从头顶看，患者左在左）', { 'font-size': 17, class: 't-b' });
    var y = 92;
    if (les) {
      T(p, 590, y, '视野：' + VFNAME(les.vf), { 'font-size': 16, class: 't-b', fill: 'var(--acc)' });
      y = Sh.block(p, 590, y + 34, '常见病因：' + les.cause, { size: 14.5, width: 350 });
      y = Sh.block(p, 590, y + 12, '瞳孔：' + les.pupil, { size: 14.5, width: 350 });
    } else {
      ['颞侧视网膜纤维不交叉，鼻侧视网膜纤维在视交叉交叉', '所以：右侧视野（蓝）→ 左眼颞侧 + 右眼鼻侧视网膜 → 左视束 → 左枕叶', '视辐射下部（Meyer 襻）绕经颞叶，管对侧上象限；上部经顶叶，管对侧下象限', '黄斑区由大脑中、后动脉双重供血 → 枕叶梗死常“黄斑回避”'].forEach(function (s) { y = Sh.block(p, 590, y, '• ' + s, { size: 14.5, width: 350 }) + 10; });
    }
    T(p, 590, 466, '先问：单眼还是双眼？颞侧还是同向？', { 'font-size': 15, class: 't-b' });
    Sh.block(p, 590, 496, '视交叉以前 → 单眼；视交叉 → 双颞侧；视交叉以后 → 对侧同向', { size: 13, width: 350, attrs: { class: 't-mut' } });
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
  function rPupil() {
    var g = S('g', null, L.root);
    T(g, 30, 40, '瞳孔对光反射通路', { 'font-size': 17, class: 't-b' });
    seq = { kind: 'pupil', g: g, idx: -1, eyes: {} };
    [['L', 160], ['R', 400]].forEach(function (e) {
      var x = e[1];
      S('ellipse', { cx: x, cy: 120, rx: 70, ry: 40, class: 'eyew' }, g);
      S('circle', { cx: x, cy: 120, r: 30, class: 'iris2' }, g);
      seq.eyes[e[0]] = { pup: S('circle', { cx: x, cy: 120, r: 14, class: 'pup2' }, g), lid: S('rect', { x: x - 72, y: 78, width: 144, height: 0, class: 'lid2' }, g), x: x };
      T(g, x, 182, e[0] === 'L' ? '左眼' : '右眼', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    });
    S('path', { d: 'M160,160 C170,220 230,250 280,300', class: 'aff', id: 'affL' }, g);
    S('path', { d: 'M400,160 C390,220 330,250 280,300', class: 'aff' }, g);
    S('ellipse', { cx: 280, cy: 310, rx: 50, ry: 16, class: 'pret' }, g); T(g, 280, 315, '顶盖前区', { 'font-size': 12.5, 'text-anchor': 'middle' });
    S('ellipse', { cx: 230, cy: 370, rx: 26, ry: 12, class: 'ew' }, g); S('ellipse', { cx: 330, cy: 370, rx: 26, ry: 12, class: 'ew' }, g);
    T(g, 280, 402, 'E-W 核（双侧）', { 'font-size': 12.5, 'text-anchor': 'middle' });
    S('path', { d: 'M260,320 L236,360 M300,320 L324,360', class: 'aff' }, g);
    seq.effL = S('path', { d: 'M230,382 C200,440 130,420 150,160', class: 'eff' }, g);
    S('path', { d: 'M330,382 C360,440 430,420 410,160', class: 'eff' }, g);
    T(g, 60, 300, '传入：视神经（Ⅱ）', { 'font-size': 13, fill: 'var(--stt)', class: 't-b' });
    T(g, 40, 450, '传出：动眼神经（Ⅲ）副交感', { 'font-size': 13, fill: 'var(--cn)', class: 't-b' });
    seq.x = S('g', null, g); seq.beam = S('path', { class: 'beam' }, g);
    seq.title = T(L.root, 590, 70, '', { 'font-size': 17, class: 't-b', fill: 'var(--acc)' });
    seq.note = S('g', null, L.root);
    var y = 250;
    [['Argyll Robertson 瞳孔', '双侧瞳孔小、不规则；对光反射消失、调节反射存在（神经梅毒）'], ['Horner 征', '瞳孔缩小 + 上睑轻度下垂 + 眼球内陷 + 面部少汗（交感通路）'], ['动眼神经麻痹', '瞳孔散大 + 上睑下垂 + 眼球外下斜；颞叶钩回疝早期先瞳孔散大']].forEach(function (a) { T(L.root, 590, y, a[0], { 'font-size': 15, class: 't-b' }); y = Sh.block(L.root, 590, y + 24, a[1], { size: 13.5, width: 350, attrs: { class: 't-mut' } }) + 18; });
  }
  function pupilTick(t) {
    var i = Math.floor(t / 4000) % PS.length, s = PS[i], ph = (t % 4000) / 4000;
    if (i !== seq.idx) {
      seq.idx = i; seq.title.textContent = s.name; seq.note.innerHTML = '';
      Sh.block(seq.note, 590, 104, s.note, { size: 15, width: 350 });
      seq.x.innerHTML = '';
      if (s.cut === 'aff') T(seq.x, 204, 236, '✗', { 'font-size': 26, fill: 'var(--lesion)', class: 't-b' });
      if (s.cut === 'eff') T(seq.x, 124, 396, '✗', { 'font-size': 26, fill: 'var(--lesion)', class: 't-b' });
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
    if (!LES[id]) return '<h2>视觉通路</h2><p class="en">颞侧纤维不交叉、鼻侧纤维交叉</p><div class="tw"><table><tr><th>病变部位</th><th>视野缺损</th></tr><tr><td>视神经</td><td>同侧单眼全盲</td></tr><tr><td>视交叉正中</td><td>双颞侧偏盲（垂体瘤）</td></tr><tr><td>视束</td><td>对侧同向偏盲</td></tr><tr><td>颞叶 Meyer 襻</td><td>对侧同向上象限盲</td></tr><tr><td>顶叶视辐射</td><td>对侧同向下象限盲</td></tr><tr><td>枕叶</td><td>对侧同向偏盲，黄斑回避</td></tr><tr><td>双侧枕叶</td><td>皮质盲，瞳孔反射正常</td></tr></table></div>';
    var l = LES[id];
    return '<h2>' + esc(l.name) + '病变</h2><p class="en">' + esc(VFNAME(l.vf)) + '</p><dl class="kv"><dt>常见病因</dt><dd>' + esc(l.cause) + '</dd><dt>瞳孔</dt><dd>' + esc(l.pupil) + '</dd></dl><div class="box tip"><b class="t">定位口诀</b>视交叉以前 → 单眼；视交叉 → 双颞侧；视交叉以后 → 对侧同向。颞叶管上、顶叶管下；枕叶黄斑回避。</div>';
  }
  Sh.mount({
    title: '视觉通路与视野缺损',
    sub: '光点沿视觉纤维走：右侧视野（蓝）全部进入左半球。选一个病灶，看它挡住了哪几路，视野哪里变黑；另附瞳孔对光反射',
    items: ITEMS, defaultId: 'normal', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); S('line', { x1: 570, y1: 30, x2: 570, y2: 524, stroke: 'var(--line)' }, svg); Sh.onTick(tick); },
    render: render, quiz: QUIZ, table: function () { return htmlFor('normal'); }, tableName: '定位表'
  });
})();
