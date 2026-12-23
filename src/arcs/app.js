(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var AUTO = Sh.mode === 'shot' || Sh.tour;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)', MOT = 'var(--mot)';
  var AFF = 'var(--stt)', EFF = 'var(--mot)';
  var ITEMS = [
    { id: 'concept', name: '反射弧：中断则消失，失去抑制则亢进', short: '反射弧', group: '原理', cap: '反射弧任何一处中断 → 反射减弱或消失；高级中枢病变 → 深反射亢进、浅反射减弱、出现病理反射', tourMs: 12000 },
    { id: 'pupil', name: '瞳孔对光反射：视神经传入，动眼神经传出', short: '瞳孔对光反射', group: '脑神经反射', cap: '视神经受损：照患眼双眼都不缩，照健眼双眼都缩；动眼神经受损：患眼直接、间接都消失', tourMs: 12000 },
    { id: 'cornea', name: '角膜反射：三叉神经眼支传入，面神经传出', short: '角膜反射', group: '脑神经反射', cap: '左 Ⅴ₁ 受损：碰左角膜双眼都不闭；左 Ⅶ 受损：碰哪侧都只有右眼闭', tourMs: 12000 },
    { id: 'jaw', name: '下颌反射与咽反射：真性还是假性延髓麻痹', short: '下颌与咽反射', group: '脑神经反射', cap: '真性：咽反射消失、下颌反射正常；假性：咽反射存在、下颌反射亢进、强哭强笑、双侧锥体束征', tourMs: 10000 },
    { id: 'deep', name: '深反射的节段与神经', short: '深反射节段', group: '脊髓反射', cap: '肱二头肌 C5–6，肱三头肌 C6–8，桡反射 C5–8，膝反射 L2–4，跟腱反射 S1–2；Hoffmann C7–T1', tourMs: 11000 },
    { id: 'sup', name: '浅反射的节段：上、下运动神经元损害都会减弱', short: '浅反射节段', group: '脊髓反射', cap: '腹壁反射 T7–8、T9–10、T11–12，提睾反射 L1–2，跖反射 S1–2，肛门反射 S4–5', tourMs: 10000 },
    { id: 'path', name: '病理反射：Babinski 征及等位征', short: '病理反射', group: '脊髓反射', cap: 'Chaddock 划外踝下方，Oppenheim 推胫骨前缘，Gordon 挤腓肠肌，Schaeffer 挤跟腱；阳性都是踇趾背屈', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { concept: rConcept, pupil: rPupil, cornea: rCornea, jaw: rJaw, deep: rDeep, sup: rSup, path: rPath };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || INK }); }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || INK; return t; }
  function blk(g, x, y, s, size, width, color, weight) { return Sh.block(g, x, y, s, { size: size, width: width, lh: Math.round(size * 1.38), attrs: color || weight ? { fill: color || INK, 'font-weight': weight || 400 } : null }); }
  function bul(g, x, y, list, size, width, gap) { list.forEach(function (s) { y = blk(g, x, y, '• ' + s, size, width) + (gap == null ? 5 : gap); }); return y; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function card(g, x, y, w, h, o) { o = o || {}; return H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', sw: o.sw || (o.stroke ? 1.8 : 1.2), rx: 10 }); }
  function line(g, d, c, w, dash) { return S('path', { d: d, fill: 'none', stroke: c, 'stroke-width': w || 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': dash || null }, g); }
  // SVG 按钮
  function btn(g, x, y, w, s, on, fn) {
    var b = S('g', { class: 'opt live', style: 'cursor:pointer' }, g);
    var r = S('rect', { x: x, y: y, width: w, height: 30, rx: 15, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.4 }, b);
    var t = lbl(b, x + w / 2, y + 20, s, INK, 'middle', 13);
    b.addEventListener('click', function () { seq.manual = true; fn(); });
    return { set: function (v) { r.setAttribute('fill', v ? on : 'var(--pan)'); r.setAttribute('stroke', v ? on : 'var(--line)'); t.style.fill = v ? '#fff' : INK; } };
  }

  /* ---------- 原理：膝反射 ---------- */
  function rConcept() {
    var g = L.root;
    title('反射弧：感受器 → 传入 → 中枢 → 传出 → 效应器（教材 p57）');
    panel(20, 48, 520, 484, '', MUT);
    var d = S('g', null, g);
    lbl(d, 524, 76, '以膝反射为例：L2–4，股神经', MUT, 'end', 13);
    S('ellipse', { cx: 160, cy: 150, rx: 44, ry: 36, fill: 'var(--wm)', stroke: 'var(--edge)' }, d);
    S('path', { d: 'M140,130 C150,146 156,150 160,152 C164,150 170,146 180,130 M160,152 L160,160 M138,178 C148,164 156,162 160,160 C164,162 172,164 182,178', fill: 'none', stroke: 'var(--gm)', 'stroke-width': 8, 'stroke-linecap': 'round' }, d);
    lbl(d, 160, 104, '脊髓 L2–4', MUT, 'middle', 12, 600);
    var umn = line(d, 'M160,64 L160,112', OK, 4); lbl(d, 172, 80, '锥体束：抑制', OK, 'start', 12);
    S('path', { d: 'M330,360 C360,330 420,320 470,330 L470,350 C420,342 370,350 340,380 Z', fill: '#c0504d', opacity: .85 }, d); lbl(d, 420, 316, '股四头肌（效应器）', MUT, 'middle', 12, 600);
    S('ellipse', { cx: 400, cy: 340, rx: 10, ry: 5, fill: '#ffe27a' }, d); lbl(d, 400, 376, '肌梭（感受器）', MUT, 'middle', 11.5, 600);
    var aff = line(d, 'M400,340 C340,280 260,220 196,156 L176,148', AFF, 3.4); lbl(d, 300, 228, '传入：感觉神经元', AFF, 'start', 12.5);
    var eff = line(d, 'M170,170 C220,240 290,320 340,356', EFF, 3.4, '7 4'); lbl(d, 214, 290, '传出：前角细胞 → 运动纤维', EFF, 'end', 12.5);
    S('path', { d: 'M300,450 L360,450 L420,470', fill: 'none', stroke: '#c9b6a6', 'stroke-width': 16, 'stroke-linecap': 'round' }, d);
    var leg = line(d, 'M420,470 L470,520', '#c9b6a6', 14);
    var ham = S('g', null, d); S('path', { d: 'M360,404 L392,432', stroke: '#9aa4b2', 'stroke-width': 4, 'stroke-linecap': 'round' }, ham); S('rect', { x: 384, y: 424, width: 26, height: 12, rx: 3, fill: '#c9ced6', transform: 'rotate(40 397 430)' }, ham);
    var cut = S('g', { opacity: 0 }, d); S('path', { d: 'M232,216 l22,22 M254,216 l-22,22', stroke: LES, 'stroke-width': 4 }, cut);
    var ucut = S('g', { opacity: 0 }, d); S('path', { d: 'M148,80 l24,20 M172,80 l-24,20', stroke: LES, 'stroke-width': 4 }, ucut);
    var st = lbl(g, 280, 506, '', INK, 'middle', 15);
    panel(556, 48, 384, 484, '规律', MUT);
    var c1 = G(g); card(c1, 570, 82, 356, 128, { stroke: BLUE }); lbl(c1, 584, 106, '反射弧中断 → 减弱或消失', BLUE, 'start', 14); blk(c1, 584, 132, '周围神经、后根、后根节、前角、前根、后索病变；肌肉或接头病（重症肌无力、周期性瘫痪）也可影响；深反射减弱是下运动神经元瘫的重要体征', 12.5, 330);
    var c2 = G(g); card(c2, 570, 222, 356, 128, { stroke: LES }); lbl(c2, 584, 246, '锥体束损害 → 深反射亢进', LES, 'start', 14); blk(c2, 584, 272, '反射弧完整、失去下行抑制：腱反射增强或扩散，浅反射减弱，出现病理反射；深反射亢进是上运动神经元损害的重要体征', 12.5, 330);
    var c3 = G(g); card(c3, 570, 362, 356, 156); lbl(c3, 584, 386, '不能直接判为病变的情况', ORG, 'start', 14); blk(c3, 584, 412, '断联休克期（脊髓休克）深反射可消失；镇静药、深睡、麻醉、昏迷可减弱；甲亢、破伤风等腱反射增强但无反射区扩大；两侧对比、单侧改变更有意义', 12.5, 330);
    var states = [['正常：叩击后伸膝', 1, 0, 0], ['反射弧中断：不伸膝（反射消失）', 0, 1, 0], ['锥体束受损：伸膝幅度大（亢进）', 2, 0, 1]];
    seq.tick = function (t) {
      var k = Math.floor(t / 2600) % 3, ph = (t % 2600) / 2600, s = states[k];
      st.textContent = s[0]; st.style.fill = k === 1 ? BLUE : k === 2 ? LES : OK;
      cut.setAttribute('opacity', s[2]); ucut.setAttribute('opacity', s[3]); umn.setAttribute('stroke', s[3] ? 'var(--line)' : OK);
      var hit = ph > .25 && ph < .35; ham.setAttribute('transform', hit ? 'rotate(-14 360 404)' : '');
      var kick = ph > .35 && ph < .8 ? Math.sin((ph - .35) / .45 * Math.PI) * (s[1] === 2 ? 40 : s[1] === 1 ? 18 : 0) : 0;
      leg.setAttribute('transform', 'rotate(' + (-kick).toFixed(1) + ' 420 470)');
      aff.setAttribute('stroke-dashoffset', -(t / 20) % 22); aff.setAttribute('stroke-dasharray', '10 6');
      seqIn([c1, c2, c3], t, 600, 700);
    };
  }

  /* ---------- 通用：两侧反射模拟 ---------- */
  function sim(o) {
    var g = L.root;
    title(o.title);
    panel(20, 48, 540, 484, '', MUT);
    var d = S('g', null, g);
    o.draw(d);
    var lesions = o.lesions, lz = 0, side = 'L';
    var bl = [], bs = [];
    lbl(g, 36, 456, '病变：', MUT, 'start', 13);
    lesions.forEach(function (l, i) { bl.push(btn(g, 84 + i * 118, 438, 110, l[0], LES, function () { lz = i; upd(); })); });
    lbl(g, 36, 504, '刺激：', MUT, 'start', 13);
    [['右侧', 'R'], ['左侧', 'L']].forEach(function (s, i) { bs.push(btn(g, 84 + i * 118, 486, 110, o.stim + s[0], ORG, function () { side = s[1]; upd(); })); });
    panel(576, 48, 364, 484, '', MUT);
    var tb = S('g', null, g);
    lbl(tb, 590, 76, o.tblTitle, INK, 'start', 14);
    lbl(tb, 744, 104, o.stim + '右侧', ORG, 'middle', 12.5); lbl(tb, 864, 104, o.stim + '左侧', ORG, 'middle', 12.5);
    var cells = [];
    lesions.forEach(function (l, i) {
      var y = 116 + i * 58; S('rect', { x: 590, y: y, width: 336, height: 50, rx: 8, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, tb);
      lbl(tb, 600, y + 30, l[0], i ? LES : OK, 'start', 13);
      cells.push(['R', 'L'].map(function (sd, j) { var cx = 744 + j * 120; var bx = S('rect', { x: cx - 56, y: y + 6, width: 112, height: 38, rx: 7, fill: 'none', stroke: 'transparent', 'stroke-width': 2 }, tb); lbl(tb, cx, y + 31, o.txt(o.res(i, sd)), INK, 'middle', 12.5, 600); return bx; }));
    });
    var rule = G(g); bul(rule, 590, 312, o.rules, 12.5, 336, 6);
    function upd() {
      bl.forEach(function (b, i) { b.set(i === lz); }); bs[0].set(side === 'R'); bs[1].set(side === 'L');
      cells.forEach(function (row, i) { row.forEach(function (c, j) { var on = i === lz && (j === 0 ? 'R' : 'L') === side; c.setAttribute('stroke', on ? ORG : 'transparent'); }); });
      o.show(lz, side, o.res(lz, side));
    }
    seq.state = upd; upd();
    var combos = []; lesions.forEach(function (l, i) { combos.push([i, 'L'], [i, 'R']); });
    seq.k = -1;
    seq.tick = function (t) {
      if (!seq.manual) { var k = Math.floor(t / 1500) % combos.length; if (k !== seq.k) { seq.k = k; lz = combos[k][0]; side = combos[k][1]; upd(); } }
      if (o.tick) o.tick(t, side);
      if (t > 600 && !rule.__on) { rule.__on = 1; Sh.fade(rule, 1, 400); }
    };
  }
  // 两只眼（面对患者：患者右眼在画面左边）
  function eyes(d, y) {
    var E = {};
    [['R', 170], ['L', 390]].forEach(function (e) {
      var x = e[1], gg = S('g', null, d);
      S('ellipse', { cx: x, cy: y, rx: 46, ry: 26, fill: '#fff', stroke: '#8a98aa', 'stroke-width': 1.6 }, gg);
      S('circle', { cx: x, cy: y, r: 17, fill: 'var(--stt)' }, gg);
      var pu = S('circle', { cx: x, cy: y, r: 9, fill: '#111' }, gg);
      var lid = S('path', { d: '', fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, gg);
      lbl(d, x, y - 36, e[0] === 'R' ? '右眼' : '左眼', MUT, 'middle', 12.5);
      E[e[0]] = { x: x, y: y, pu: pu, lid: lid };
    });
    return E;
  }
  function setLid(E, k, v) { var e = E[k], h = 26 * 2 * v; e.lid.setAttribute('d', v > 0 ? 'M' + (e.x - 48) + ',' + (e.y - 28) + ' L' + (e.x + 48) + ',' + (e.y - 28) + ' L' + (e.x + 48) + ',' + (e.y - 28 + h) + ' Q' + e.x + ',' + (e.y - 28 + h + 8) + ' ' + (e.x - 48) + ',' + (e.y - 28 + h) + ' Z' : ''); }

  function rPupil() {
    var E, P = {}, beam;
    sim({
      title: '瞳孔对光反射：视神经（Ⅱ）传入 → 顶盖前区 → 双侧 E-W 核 → 动眼神经（Ⅲ）传出（教材 p35）',
      stim: '光照', tblTitle: '左侧单处病变时（✓ 缩小 · ✗ 不缩）',
      lesions: [['无病变'], ['左视神经'], ['左动眼神经']],
      res: function (lz, side) { var r = !(lz === 1 && side === 'L'), l = !(lz === 2) && !(lz === 1 && side === 'L'); return [r, l]; },
      txt: function (r) { return '右' + (r[0] ? '✓' : '✗') + '　左' + (r[1] ? '✓' : '✗'); },
      rules: ['传入（Ⅱ）受损：照患眼双眼都不缩，照健眼双眼都缩', '传出（Ⅲ）受损：患眼直接、间接对光反射都消失，健眼都存在', '对光反射纤维不进外侧膝状体：视辐射、枕叶病变的中枢性失明，对光反射仍存在'],
      draw: function (d) {
        E = eyes(d, 100);
        P.onR = line(d, 'M170,126 L262,206', AFF, 4); P.onL = line(d, 'M390,126 L298,206', AFF, 4);
        S('rect', { x: 256, y: 200, width: 48, height: 20, rx: 6, fill: 'var(--pan2)', stroke: 'var(--line)' }, d); lbl(d, 280, 236, '视交叉', MUT, 'middle', 11.5, 600);
        line(d, 'M270,220 L224,286', AFF, 3); line(d, 'M290,220 L336,286', AFF, 3);
        S('circle', { cx: 224, cy: 292, r: 10, fill: AFF }, d); S('circle', { cx: 336, cy: 292, r: 10, fill: AFF }, d); lbl(d, 280, 296, '顶盖前区', MUT, 'middle', 11.5, 600);
        line(d, 'M224,302 L224,350 M224,302 L330,350 M336,302 L336,350 M336,302 L230,350', 'var(--edge)', 1.6);
        S('rect', { x: 204, y: 350, width: 40, height: 20, rx: 5, fill: EFF }, d); S('rect', { x: 316, y: 350, width: 40, height: 20, rx: 5, fill: EFF }, d); lbl(d, 280, 386, 'E-W 核（动眼神经副核）', MUT, 'middle', 11.5, 600);
        P.n3R = line(d, 'M204,360 L96,360 L96,100 L124,100', EFF, 4, '8 5'); P.n3L = line(d, 'M356,360 L464,360 L464,100 L436,100', EFF, 4, '8 5');
        lbl(d, 90, 230, 'Ⅲ', EFF, 'end', 13); lbl(d, 470, 230, 'Ⅲ', EFF, 'start', 13); lbl(d, 214, 160, 'Ⅱ', AFF, 'end', 13); lbl(d, 346, 160, 'Ⅱ', AFF, 'start', 13);
        P.xII = S('g', { opacity: 0 }, d); S('path', { d: 'M332,150 l18,18 M350,150 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xII);
        P.xIII = S('g', { opacity: 0 }, d); S('path', { d: 'M455,250 l18,18 M473,250 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xIII);
        beam = S('path', { d: '', fill: '#ffe27a', opacity: .55 }, d);
      },
      show: function (lz, side, r) {
        P.xII.setAttribute('opacity', lz === 1 ? 1 : 0); P.xIII.setAttribute('opacity', lz === 2 ? 1 : 0);
        E.R.pu.setAttribute('r', r[0] ? 5 : 12); E.L.pu.setAttribute('r', r[1] ? 5 : 12);
        var x = side === 'R' ? 170 : 390; beam.setAttribute('d', 'M' + (x - 70) + ',30 L' + (x - 10) + ',96 L' + (x + 10) + ',96 L' + (x - 40) + ',30 Z');
      }
    });
  }

  function rCornea() {
    var E, P = {}, wisp;
    sim({
      title: '角膜反射：三叉神经眼支（Ⅴ₁）传入 → 双侧面神经核 → 面神经（Ⅶ）传出（教材 p36–37）',
      stim: '碰', tblTitle: '左侧单处病变时（✓ 闭眼 · ✗ 不闭）',
      lesions: [['无病变'], ['左 Ⅴ₁'], ['左 Ⅶ']],
      res: function (lz, side) { var r = !(lz === 1 && side === 'L'), l = !(lz === 2) && !(lz === 1 && side === 'L'); return [r, l]; },
      txt: function (r) { return '右' + (r[0] ? '✓' : '✗') + '　左' + (r[1] ? '✓' : '✗'); },
      rules: ['传入（Ⅴ₁）受损：碰患侧角膜双眼都不闭，碰健侧双眼都闭', '传出（Ⅶ）受损：无论碰哪侧，患侧眼都闭不上', '中枢在脑桥；三叉神经第 1 支或面神经损害都可使角膜反射消失'],
      draw: function (d) {
        E = eyes(d, 100);
        P.v1R = line(d, 'M150,124 L200,230 L244,262', AFF, 4); P.v1L = line(d, 'M410,124 L360,230 L316,262', AFF, 4);
        S('rect', { x: 236, y: 252, width: 88, height: 26, rx: 7, fill: AFF, opacity: .85 }, d); lbl(d, 280, 270, '三叉神经核', '#fff', 'middle', 12);
        line(d, 'M250,278 L236,330 M310,278 L324,330 M250,278 L318,330 M310,278 L242,330', 'var(--edge)', 1.6);
        S('rect', { x: 206, y: 330, width: 56, height: 24, rx: 6, fill: EFF }, d); S('rect', { x: 298, y: 330, width: 56, height: 24, rx: 6, fill: EFF }, d); lbl(d, 280, 376, '双侧面神经核（脑桥）', MUT, 'middle', 11.5, 600);
        P.n7R = line(d, 'M206,342 L110,342 L110,80 L124,80', EFF, 4, '8 5'); P.n7L = line(d, 'M354,342 L450,342 L450,80 L436,80', EFF, 4, '8 5');
        lbl(d, 104, 230, 'Ⅶ', EFF, 'end', 13); lbl(d, 456, 230, 'Ⅶ', EFF, 'start', 13); lbl(d, 186, 200, 'Ⅴ₁', AFF, 'end', 13); lbl(d, 374, 200, 'Ⅴ₁', AFF, 'start', 13);
        P.xV = S('g', { opacity: 0 }, d); S('path', { d: 'M366,170 l18,18 M384,170 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xV);
        P.xVII = S('g', { opacity: 0 }, d); S('path', { d: 'M441,230 l18,18 M459,230 l-18,18', stroke: LES, 'stroke-width': 4 }, P.xVII);
        wisp = S('path', { d: '', fill: 'none', stroke: '#f2f2f2', 'stroke-width': 3, 'stroke-linecap': 'round' }, d);
      },
      show: function (lz, side, r) {
        P.xV.setAttribute('opacity', lz === 1 ? 1 : 0); P.xVII.setAttribute('opacity', lz === 2 ? 1 : 0);
        var x = side === 'R' ? 170 : 390, dir = side === 'R' ? -1 : 1; wisp.setAttribute('d', 'M' + (x + dir * 90) + ',60 Q' + (x + dir * 50) + ',70 ' + (x + dir * 20) + ',96');
        seq.r = r; seq.rAt = null;
      },
      tick: function (t) { if (!seq.r) return; if (seq.rAt == null) seq.rAt = t; var u = (t - seq.rAt) % 1500, v = u > 300 && u < 900 ? Math.sin((u - 300) / 600 * Math.PI) : 0; setLid(E, 'R', seq.r[0] ? v * .95 : 0); setLid(E, 'L', seq.r[1] ? v * .95 : 0); }
    });
  }

  /* ---------- 下颌与咽反射 ---------- */
  function rJaw() {
    var g = L.root;
    title('下颌反射与咽反射：分清真性和假性延髓麻痹（教材 p42–43、p58–59）');
    var c1 = G(g); S('rect', { x: 20, y: 48, width: 454, height: 196, rx: 12, class: 'pc' }, c1);
    lbl(c1, 36, 78, '下颌反射（深反射）', ORG, 'start', 15);
    blk(c1, 36, 106, '轻叩微张的下颌中部 → 下颌上举；咀嚼肌，三叉神经下颌支（传入、传出），中枢在脑桥', 13, 420);
    blk(c1, 36, 170, '双侧皮质脑干束受损（假性延髓麻痹、ALS）时亢进', 13, 420, LES, 700);
    var c2 = G(g); S('rect', { x: 486, y: 48, width: 454, height: 196, rx: 12, class: 'pc' }, c2);
    lbl(c2, 502, 78, '咽反射（浅反射）', BLUE, 'start', 15);
    blk(c2, 502, 106, '轻触咽后壁 → 软腭上举和呕吐；舌咽神经传入、迷走神经传出，中枢在延髓', 13, 420);
    blk(c2, 502, 170, '舌咽、迷走神经或其核受损（真性延髓麻痹）时消失', 13, 420, LES, 700);
    var tb = G(g); S('rect', { x: 20, y: 256, width: 920, height: 276, rx: 12, class: 'pc' }, tb);
    lbl(tb, 36, 284, '表 2-5 真性与假性延髓麻痹', INK, 'start', 14.5);
    lbl(tb, 400, 312, '真性延髓麻痹', ORG, 'middle', 13.5); lbl(tb, 720, 312, '假性延髓麻痹', PUR, 'middle', 13.5);
    var rows = [['病变部位', '舌咽、迷走神经（一侧或两侧）', '双侧皮质脑干束'], ['下颌反射', '正常', '亢进'], ['咽反射', '消失', '存在'], ['强哭强笑', '无', '有'], ['舌肌萎缩', '可有', '无'], ['双侧锥体束征', '无', '常有']];
    rows.forEach(function (r, i) { var y = 322 + i * 34; S('rect', { x: 32, y: y, width: 896, height: 30, rx: 6, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, tb); lbl(tb, 46, y + 20, r[0], MUT, 'start', 12.5); lbl(tb, 400, y + 20, r[1], INK, 'middle', 13, 600); lbl(tb, 720, y + 20, r[2], INK, 'middle', 13, 600); });
    seq.tick = function (t) { seqIn([c1, c2, tb], t, 100, 700); };
  }

  /* ---------- 节段尺 ---------- */
  var SEG = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5'];
  function ruler(g, x, y0, y1) {
    var n = SEG.length, h = (y1 - y0) / n, at = function (s) { return y0 + SEG.indexOf(s) * h; };
    SEG.forEach(function (s, i) { var y = y0 + i * h; S('rect', { x: x, y: y, width: 34, height: h - 1, rx: 3, fill: s[0] === 'C' ? 'color-mix(in srgb,var(--stt) 30%,var(--pan))' : s[0] === 'T' ? 'color-mix(in srgb,var(--sym) 26%,var(--pan))' : s[0] === 'L' ? 'color-mix(in srgb,var(--ok) 26%,var(--pan))' : 'color-mix(in srgb,var(--cn) 30%,var(--pan))' }, g); if (i % 2 === 0 || s === 'T1' || s === 'L1' || s === 'S1') lbl(g, x + 17, y + h * .72, s, INK, 'middle', 9.5, 600); });
    return { at: at, h: h };
  }
  function segItem(ttl, list, right) {
    var g = L.root;
    title(ttl);
    panel(20, 48, 520, 484, '', MUT);
    var rr = ruler(S('g', null, g), 44, 64, 520);
    var els = [];
    list.forEach(function (r, i) {
      var gg = G(g), y0 = rr.at(r[1]), y1 = rr.at(r[2]) + rr.h, x = 92 + (r[5] || 0) * 18;
      S('rect', { x: x, y: y0, width: 8, height: y1 - y0, rx: 4, fill: r[4] }, gg);
      var ym = (y0 + y1) / 2, ly = r[6] == null ? ym : r[6]; H.path(gg, 'M' + (x + 8) + ',' + ym + ' L' + (x + 24) + ',' + ym + ' L' + (x + 40) + ',' + ly, { stroke: r[4], sw: 1.4 });
      lbl(gg, x + 46, ly + 4, r[0], r[4], 'start', 13.5); lbl(gg, x + 46 + r[0].length * 13.5 + 10, ly + 4, r[3], MUT, 'start', 12, 600);
      els.push(gg);
    });
    panel(556, 48, 384, 484, '', MUT);
    var rg = G(g); right(rg); els.push(rg);
    seq.tick = function (t) { seqIn(els, t, 100, 450); };
  }
  function rDeep() {
    segItem('深反射：叩肌腱或骨膜，单突触牵张反射（教材 p57–58，表 2-6）', [
      ['肱二头肌反射', 'C5', 'C6', 'C5–6 · 肌皮神经', LES, 0, 100],
      ['桡反射', 'C5', 'C8', 'C5–8 · 正中、桡、肌皮', ORG, 1, 130],
      ['肱三头肌反射', 'C6', 'C8', 'C6–8 · 桡神经', PUR, 2, 160],
      ['Hoffmann 征', 'C7', 'T1', 'C7–T1 · 正中神经', BLUE, 3, 206],
      ['膝反射', 'L2', 'L4', 'L2–4 · 股神经', OK, 0],
      ['Rossolimo 征', 'L5', 'S1', 'L5–S1 · 胫神经', BLUE, 1, 428],
      ['跟腱反射', 'S1', 'S2', 'S1–2 · 坐骨神经', GRN, 2, 480]
    ], function (rg) {
      lbl(rg, 572, 80, '还有', INK, 'start', 14);
      bul(rg, 572, 106, ['下颌反射：咀嚼肌，三叉神经下颌支，脑桥', '肩胛反射：C5–6，肩胛下神经'], 12.5, 352, 5);
      lbl(rg, 572, 196, '怎么读', INK, 'start', 14);
      bul(rg, 572, 222, ['减弱或消失：反射弧受损（下运动神经元瘫），也见于脊髓休克期、肌肉和接头病、昏迷和麻醉', '亢进：锥体束损害，可伴反射区扩大、阵挛', 'Hoffmann 征、Rossolimo 征本质是牵张反射，反应强烈或两侧明显不对称时提示一侧锥体束损害', '左右、上下对比，单侧改变意义更大'], 12.5, 352, 6);
    });
  }
  function rSup() {
    segItem('浅反射：刺激皮肤、黏膜或角膜（教材 p58–59，表 2-7）', [
      ['上腹壁反射', 'T7', 'T8', 'T7–8 · 肋间神经', ORG, 0],
      ['中腹壁反射', 'T9', 'T10', 'T9–10', ORG, 0],
      ['下腹壁反射', 'T11', 'T12', 'T11–12', ORG, 0],
      ['提睾反射', 'L1', 'L2', 'L1–2 · 生殖股神经', BLUE, 0],
      ['跖反射', 'S1', 'S2', 'S1–2 · 坐骨神经', OK, 1],
      ['肛门反射', 'S4', 'S5', 'S4–5 · 肛尾神经', PUR, 0]
    ], function (rg) {
      lbl(rg, 572, 80, '脑干的浅反射', INK, 'start', 14);
      bul(rg, 572, 106, ['角膜反射：三叉、面神经，脑桥', '咽反射：舌咽、迷走神经，延髓'], 12.5, 352, 5);
      lbl(rg, 572, 196, '怎么读', INK, 'start', 14);
      bul(rg, 572, 222, ['反射弧除脊髓节段外，还经大脑皮质再随锥体束下行', '所以上、下运动神经元损害都可使浅反射减弱或消失', '昏迷、麻醉、深睡和 1 岁内婴儿可消失；经产妇、肥胖、老人腹壁反射不易引出', '有一定的节段定位作用：如腹壁反射消失的平面'], 12.5, 352, 6);
    });
  }

  /* ---------- 病理反射 ---------- */
  function rPath() {
    var g = L.root;
    title('病理反射：锥体束损害的指征（教材 p59、p111）');
    panel(20, 48, 470, 484, 'Babinski 征', LES);
    var fg = S('g', null, g);
    S('path', { d: 'M150,120 L200,120 L206,236 C214,262 250,280 320,286 C338,288 340,304 326,310 L160,312 C140,310 132,290 136,268 Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, fg);
    var toe = S('rect', { x: 318, y: 290, width: 44, height: 18, rx: 9, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, g);
    var fan = S('g', { opacity: 0 }, g); [[300, 300, 318, 326], [284, 302, 294, 330], [268, 304, 270, 332]].forEach(function (p) { S('path', { d: 'M' + p[0] + ',' + p[1] + ' L' + p[2] + ',' + p[3], stroke: 'var(--skin-edge)', 'stroke-width': 7, 'stroke-linecap': 'round' }, fan); });
    var strokeP = S('path', { d: 'M150,318 L300,318 C316,318 320,308 316,298', fill: 'none', stroke: ORG, 'stroke-width': 3, 'stroke-dasharray': '6 5', opacity: 0 }, g);
    lbl(g, 230, 112, '小腿', MUT, 'middle', 11.5, 600); lbl(g, 150, 340, '足跟', MUT, 'middle', 11.5, 600); lbl(g, 376, 304, '踇趾', MUT, 'start', 11.5, 600);
    lbl(g, 255, 368, '沿足底外侧缘由后向前划，转向内侧', MUT, 'middle', 12, 600);
    var res = lbl(g, 255, 396, '', LES, 'middle', 14);
    var nb = G(g);
    blk(nb, 36, 432, '最重要的病理征；常与腱反射亢进、浅反射消失同时出现', 13, 440, INK, 700);
    blk(nb, 36, 476, '脊髓完全横贯性损害：刺激下肢任何部位都引出双侧 Babinski 征和双下肢回缩（脊髓自动反射），更强烈时伴二便排空、出汗等（总体反射）', 12.5, 440, MUT, 600);
    panel(506, 48, 434, 484, '等位征：阳性都是踇趾背屈（p111）', MUT);
    var rows = [['Chaddock 征', '由外踝下方向前划至足背外侧', ORG], ['Oppenheim 征', '拇指和示指沿胫骨前缘自上向下用力下滑', BLUE], ['Gordon 征', '用手挤压腓肠肌', OK], ['Schaeffer 征', '用手挤压跟腱', PUR], ['Gonda 征', '用力下压第 4、5 足趾，数分钟后突然放松', GRN], ['Pussep 征', '轻划足背外侧缘', MUT]];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 84 + i * 72; card(gg, 520, y, 406, 64); S('rect', { x: 520, y: y, width: 6, height: 64, rx: 3, fill: r[2] }, gg); lbl(gg, 538, y + 26, r[0], r[2] === MUT ? INK : r[2], 'start', 14.5); blk(gg, 538, y + 50, r[1], 12.5, 380); els.push(gg); });
    seq.tick = function (t) {
      var ph = (t % 3000) / 3000; strokeP.setAttribute('opacity', ph < .5 ? 1 : 0); strokeP.setAttribute('stroke-dashoffset', -t / 15 % 22);
      var up = ph > .45 ? Math.min(1, (ph - .45) / .2) : 0; toe.setAttribute('transform', 'rotate(' + (-40 * up).toFixed(1) + ' 322 299)'); fan.setAttribute('opacity', up > .8 ? .9 : 0);
      res.textContent = up > .8 ? '阳性：踇趾背屈，其余各趾扇形展开' : ''; if (t > 800 && !nb.__on) { nb.__on = 1; Sh.fade(nb, 1, 400); }
      seqIn(els, t, 400, 400);
    };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var CH = '第二章 · 反射';
  var HTML = {
    concept: '<h2>反射弧</h2><p class="en">reflex arc</p>' + ul(['组成：感受器 → 传入神经元 → 中间神经元 → 传出神经元（前角细胞或脑干运动神经元）→ 周围神经运动纤维 → 效应器', '<b>反射弧中任何一处中断，均可引起反射减弱或消失</b>', '反射弧还受高级中枢的抑制和易化：高级中枢病变时，原本受抑制的<b>深反射增强</b>，受易化的<b>浅反射减弱</b>', '每个反射弧有固定的脊髓节段及周围神经，可用来定位；检查时左右、上下对比，单侧改变意义更大', '深反射减弱或消失：周围神经、前后根、后根节、前后角、后索病变；断联休克期；肌肉或接头病（重症肌无力、周期性瘫痪）；精神紧张、镇静药、深睡、麻醉、昏迷', '深反射增强：皮质运动区或锥体束损害而反射弧完整，失去下行抑制，腱反射增强或扩散；神经症、甲亢、手足搐搦、破伤风等也可增强，但无反射区扩大']) + ref(CH, 57),
    pupil: '<h2>瞳孔对光反射</h2><p class="en">pupillary light reflex</p>' + ul(['通路：光线 → 视网膜 → 视神经 → 视交叉 → 视束 → 上丘臂 → 上丘 → 中脑顶盖前区 → <b>两侧 E-W 核</b> → 动眼神经 → 睫状神经节 → 节后纤维 → 瞳孔括约肌', '分直接对光反射和间接对光反射；因为顶盖前区连到两侧 E-W 核，照一只眼两侧瞳孔都缩小', '传导路径上任何一处损害均可引起对光反射消失和瞳孔散大', '对光反射纤维<b>不进入外侧膝状体</b>，所以外侧膝状体、视辐射及枕叶视觉中枢损害引起的中枢性失明，<b>不出现瞳孔散大及对光反射消失</b>']) + '<h3>左侧单处病变</h3><div class="tw"><table><tr><th></th><th>光照右眼</th><th>光照左眼</th></tr><tr><td>左视神经（传入）</td><td>双眼缩小</td><td>双眼都不缩</td></tr><tr><td>左动眼神经（传出）</td><td>右眼缩小，左眼不缩</td><td>右眼缩小，左眼不缩</td></tr></table></div>' + ref('第二章第三节 脑神经', 35),
    cornea: '<h2>角膜反射</h2><p class="en">corneal reflex</p>' + ul(['由三叉神经的<b>眼神经（Ⅴ₁）传入</b>与<b>面神经传出</b>共同完成，中枢在脑桥', '轻触角膜 → 双侧眼轮匝肌收缩闭眼（直接和间接角膜反射）', '三叉神经第 1 支或面神经损害时，均可出现角膜反射消失']) + '<h3>左侧单处病变</h3><div class="tw"><table><tr><th></th><th>碰右侧角膜</th><th>碰左侧角膜</th></tr><tr><td>左 Ⅴ₁（传入）</td><td>双眼都闭</td><td>双眼都不闭</td></tr><tr><td>左 Ⅶ（传出）</td><td>只有右眼闭</td><td>只有右眼闭</td></tr></table></div>' + ref('第二章第三节 脑神经', 37),
    jaw: '<h2>下颌反射与咽反射</h2>' + ul(['<b>下颌反射</b>（深反射）：轻叩微张的下颌中部，下颌上举；咀嚼肌，三叉神经下颌支，脑桥', '<b>咽反射</b>（浅反射）：轻触咽后壁，软腭上举和呕吐；诸咽喉肌，舌咽、迷走神经，延髓']) + '<div class="tw"><table><tr><th>表 2-5</th><th>真性延髓麻痹</th><th>假性延髓麻痹</th></tr><tr><td>病变部位</td><td>舌咽、迷走神经（一侧或两侧）</td><td>双侧皮质脑干束</td></tr><tr><td>下颌反射</td><td>正常</td><td>亢进</td></tr><tr><td>咽反射</td><td>消失</td><td>存在</td></tr><tr><td>强哭强笑</td><td>无</td><td>有</td></tr><tr><td>舌肌萎缩</td><td>可有</td><td>无</td></tr><tr><td>双锥体束征</td><td>无</td><td>常有</td></tr></table></div>' + ref('第二章第三节 脑神经', 43) + ref(CH, 58),
    deep: '<h2>深反射</h2><p class="en">腱反射、肌肉牵张反射：单突触反射弧</p><div class="tw"><table><tr><th>反射</th><th>肌肉</th><th>神经</th><th>节段</th></tr><tr><td>下颌反射</td><td>咀嚼肌</td><td>三叉神经下颌支</td><td>脑桥</td></tr><tr><td>肩胛反射</td><td>大圆肌、肩胛下肌</td><td>肩胛下神经</td><td>C5～6</td></tr><tr><td>肱二头肌反射</td><td>肱二头肌</td><td>肌皮神经</td><td>C5～6</td></tr><tr><td>肱三头肌反射</td><td>肱三头肌</td><td>桡神经</td><td>C6～8</td></tr><tr><td>桡反射</td><td>桡肌、肱三头肌、旋前肌、肱二头肌</td><td>正中、桡、肌皮神经</td><td>C5～8</td></tr><tr><td>膝反射</td><td>股四头肌</td><td>股神经</td><td>L2～4</td></tr><tr><td>跟腱反射</td><td>腓肠肌</td><td>坐骨神经</td><td>S1～2</td></tr><tr><td>Hoffmann 征</td><td>指深屈肌</td><td>正中神经</td><td>C7～T1</td></tr><tr><td>Rossolimo 征</td><td>足底肌</td><td>胫神经</td><td>L5～S1</td></tr></table></div>' + ul(['Hoffmann 征和 Rossolimo 征本质属牵张反射，通常仅在反应强烈或双侧明显不对称时有意义，提示一侧锥体束损害']) + ref(CH, 58),
    sup: '<h2>浅反射</h2><p class="en">刺激皮肤、黏膜及角膜引起的肌肉快速收缩</p>' + ul(['反射弧除脊髓节段外，还有冲动到达大脑皮质（中央前、后回），再随锥体束下降至前角', '<b>上运动神经元性和下运动神经元性瘫痪均可出现浅反射减弱或消失</b>', '昏迷、麻醉、深睡及 1 岁内婴儿浅反射可消失；经产妇、肥胖者及老人腹壁反射往往不易引出']) + '<div class="tw"><table><tr><th>反射</th><th>神经</th><th>节段</th></tr><tr><td>角膜反射</td><td>三叉、面神经</td><td>脑桥</td></tr><tr><td>咽反射</td><td>舌咽、迷走神经</td><td>延髓</td></tr><tr><td>上 / 中 / 下腹壁反射</td><td>肋间神经</td><td>T7～8 / T9～10 / T11～12</td></tr><tr><td>提睾反射</td><td>生殖股神经</td><td>L1～2</td></tr><tr><td>跖反射</td><td>坐骨神经</td><td>S1～2</td></tr><tr><td>肛门反射</td><td>肛尾神经</td><td>S4～5</td></tr></table></div>' + ref(CH, 58),
    path: '<h2>病理反射</h2><p class="en">锥体束损害的指征</p>' + ul(['常与肢体腱反射亢进、浅反射消失同时存在', '<b>Babinski 征</b>是最重要的病理征；阴性时可查等位征', '等位征（阳性反应均为踇趾背屈，病理意义同 Babinski 征）：<b>Chaddock</b> 由外踝下方向前划至足背外侧；<b>Oppenheim</b> 用拇指和示指沿胫骨前缘自上向下用力下滑；<b>Schaeffer</b> 用手挤压跟腱；<b>Gordon</b> 用手挤压腓肠肌；<b>Gonda</b> 用力下压第 4、5 足趾，数分钟后突然放松；<b>Pussep</b> 轻划足背外侧缘', '脊髓完全横贯性损害时可出现<b>脊髓自动反射</b>（Babinski 征的增强反应，防御或回缩反应）：刺激下肢任何部位均出现双侧 Babinski 征和双下肢回缩；更强烈时合并大小便排空、举阳、射精、下肢出汗、竖毛、皮肤发红，称<b>总体反射</b>']) + ref(CH, 59) + ref('第四章 · 神经系统检查', 111)
  };
  var TABLE = '<h2>反射一览</h2><div class="tw"><table><tr><th>反射</th><th>传入</th><th>传出</th><th>中枢 / 节段</th></tr>' +
    '<tr><td>瞳孔对光反射</td><td>视神经</td><td>动眼神经（副交感）</td><td>中脑顶盖前区、E-W 核</td></tr>' +
    '<tr><td>角膜反射</td><td>三叉神经眼支</td><td>面神经</td><td>脑桥</td></tr>' +
    '<tr><td>下颌反射</td><td>三叉神经下颌支</td><td>三叉神经下颌支</td><td>脑桥</td></tr>' +
    '<tr><td>咽反射</td><td>舌咽神经</td><td>迷走神经</td><td>延髓</td></tr>' +
    '<tr><td>肱二头肌反射</td><td colspan="2">肌皮神经</td><td>C5～6</td></tr><tr><td>肱三头肌反射</td><td colspan="2">桡神经</td><td>C6～8</td></tr><tr><td>膝反射</td><td colspan="2">股神经</td><td>L2～4</td></tr><tr><td>跟腱反射</td><td colspan="2">坐骨神经</td><td>S1～2</td></tr>' +
    '<tr><td>腹壁反射</td><td colspan="2">肋间神经</td><td>T7～12</td></tr><tr><td>提睾反射</td><td colspan="2">生殖股神经</td><td>L1～2</td></tr><tr><td>肛门反射</td><td colspan="2">肛尾神经</td><td>S4～5</td></tr></table></div>';
  var QUIZ = [
    { q: '反射弧中任何一处中断，会引起', o: ['反射亢进', '反射减弱或消失', '病理反射', '阵挛', '反射区扩大'], a: 1, why: '反射弧中任何一处中断，均可引起反射的减弱或消失。', id: 'concept' },
    { q: '锥体束损害时', o: ['深反射减弱、浅反射亢进', '深反射亢进、浅反射减弱', '深浅反射都亢进', '深浅反射都正常', '只出现肌萎缩'], a: 1, why: '高级中枢病变：受抑制的深反射增强，受易化的浅反射减弱。', id: 'concept' },
    { q: '左侧视神经损害时，光照左眼', o: ['双眼瞳孔都缩小', '只有右眼缩小', '只有左眼缩小', '双眼瞳孔都不缩小', '左眼缩小更明显'], a: 3, why: '传入中断：照患眼双眼都不缩，照健眼双眼都缩。', id: 'pupil' },
    { q: '左侧动眼神经损害时，光照右眼', o: ['双眼都缩小', '右眼缩小，左眼不缩', '左眼缩小，右眼不缩', '双眼都不缩', '双眼都散大'], a: 1, why: '传出中断：患眼直接和间接对光反射都消失。', id: 'pupil' },
    { q: '双侧枕叶视中枢病变致皮质盲，瞳孔对光反射', o: ['消失', '存在', '只有直接反射消失', '只有间接反射消失', '瞳孔散大固定'], a: 1, why: '对光反射纤维不进入外侧膝状体，视辐射和枕叶病变不影响对光反射。', id: 'pupil' },
    { q: '角膜反射的传入神经是', o: ['视神经', '动眼神经', '三叉神经眼支', '面神经', '展神经'], a: 2, why: '角膜反射由三叉神经眼神经传入、面神经传出。', id: 'cornea' },
    { q: '左侧面神经损害，轻触左侧角膜时', o: ['双眼都闭', '只有右眼闭', '只有左眼闭', '双眼都不闭', '左眼闭得更紧'], a: 1, why: '传出（Ⅶ）中断：无论刺激哪侧，患侧都闭不上，对侧可闭。', id: 'cornea' },
    { q: '下颌反射亢进、咽反射存在，伴强哭强笑，病变在', o: ['舌咽、迷走神经', '延髓疑核', '双侧皮质脑干束', '一侧皮质脑干束', '面神经'], a: 2, why: '假性延髓麻痹：双侧皮质脑干束受损。', id: 'jaw' },
    { q: '膝反射的节段是', o: ['L1～2', 'L2～4', 'L5～S1', 'S1～2', 'T11～12'], a: 1, why: '膝反射 L2～4，股神经。', id: 'deep' },
    { q: '肱三头肌反射的节段是', o: ['C5～6', 'C6～8', 'C7～T1', 'C5～8', 'C3～5'], a: 1, why: '表 2-6：肱三头肌反射 C6～8，桡神经。', id: 'deep' },
    { q: '提睾反射的节段是', o: ['T7～8', 'T11～12', 'L1～2', 'S1～2', 'S4～5'], a: 2, why: '提睾反射 L1～2，生殖股神经。', id: 'sup' },
    { q: '关于浅反射，正确的是', o: ['只在上运动神经元损害时减弱', '只在下运动神经元损害时减弱', '上、下运动神经元损害均可减弱或消失', '锥体束损害时亢进', '昏迷时增强'], a: 2, why: '浅反射弧还经皮质随锥体束下行，所以上、下运动神经元损害都可减弱或消失。', id: 'sup' },
    { q: '用手挤压腓肠肌引出踇趾背屈，称为', o: ['Chaddock 征', 'Oppenheim 征', 'Gordon 征', 'Schaeffer 征', 'Gonda 征'], a: 2, why: 'Gordon 征：用手挤压腓肠肌。', id: 'path' },
    { q: '沿胫骨前缘自上向下用力下滑引出踇趾背屈，称为', o: ['Babinski 征', 'Oppenheim 征', 'Gordon 征', 'Chaddock 征', 'Hoffmann 征'], a: 1, why: 'Oppenheim 征：拇指和示指沿胫骨前缘自上向下用力下滑。', id: 'path' }
  ];

  Sh.mount({
    title: '反射弧：传入、中枢与传出图解',
    sub: '第二章：反射弧中断与锥体束损害的规律，瞳孔对光反射与角膜反射的病变模拟（可点击选病变和刺激侧），下颌反射与咽反射，深、浅反射的节段与神经，Babinski 征及等位征',
    items: ITEMS, defaultId: 'concept', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '反射一览'
  });
})();
