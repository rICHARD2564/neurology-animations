(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'raynaud', name: '雷诺病 vs 红斑性肢痛症', short: '雷诺 vs 红斑肢痛', group: '自主神经（第20章）', cap: '雷诺病：寒冷诱发，手指“白 → 紫 → 红”，保暖缓解，首选硝苯地平；红斑性肢痛症：受热诱发，双足红、热、痛，冷水浸泡缓解', tourMs: 11800 },
    { id: 'nf', name: '神经纤维瘤病：咖啡斑与听神经瘤', short: '神经纤维瘤病', group: '遗传与发育（第22–23章）', cap: 'NF1：咖啡牛奶斑 ≥6 个、腋窝雀斑、神经纤维瘤、Lisch 结节（满足 2 条；父母确诊者 1 条）；NF2：双侧听神经瘤', tourMs: 9000 },
    { id: 'tsc', name: '结节性硬化症与 Sturge-Weber 综合征', short: '结节性硬化 / SWS', group: '遗传与发育（第22–23章）', cap: '结节性硬化：面部血管纤维瘤 + 癫痫 + 智力减退，室管膜下钙化结节；Sturge-Weber：三叉神经眼支区葡萄酒色痣 + 同侧脑回样钙化', tourMs: 9000 },
    { id: 'hered', name: '遗传性共济失调与腓骨肌萎缩症', short: 'SCA / Friedreich / CMT', group: '遗传与发育（第22–23章）', cap: 'SCA：常显、CAG 重复、遗传早现；Friedreich：常隐、GAA 重复、反射消失 + 病理征 + 弓形足 + 心肌病；CMT：倒置香槟酒瓶腿、弓形足', tourMs: 9000 },
    { id: 'chiari', name: 'Chiari 畸形、颅底凹陷与脊髓空洞', short: 'Chiari 畸形', group: '遗传与发育（第22–23章）', cap: 'Ⅱ 型最常见：伴脑积水、脊髓脊膜膨出；Ⅰ 型只有扁桃体下疝，可合并脊髓空洞；首选 MRI', tourMs: 9000 },
    { id: 'sleep', name: '睡眠障碍：发作性睡病、RBD、不宁腿', short: '睡眠障碍', group: '睡眠障碍（第24章）', cap: '发作性睡病四联征：日间嗜睡、猝倒、睡眠瘫痪、入睡前幻觉；RBD 提示突触核蛋白病；不宁腿查铁蛋白', tourMs: 9000 },
    { id: 'mito', name: '线粒体脑肌病（MELAS）', short: '线粒体脑肌病', group: '遗传与发育（第22–23章）', cap: '母系遗传；卒中样病灶以皮质为主、不符合血管分布；血和脑脊液乳酸增高；肌活检破碎红纤维', tourMs: 9000 },
    { id: 'systemic', name: '内科疾病的神经系统并发症', short: '内科并发症', group: '内科并发症（第25章）', cap: '副肿瘤：抗 Hu、抗 Yo、抗 Ri、VGCC 抗体；糖尿病：手套-袜套样、动眼神经麻痹瞳孔不受累；Wernicke：眼肌麻痹 + 共济失调 + 意识障碍，先补 B1', tourMs: 9000 }
  ];
  var L = {}, seq = null;
  var R = { raynaud: rRay, nf: rNF, tsc: rTSC, hered: rHered, chiari: rChiari, sleep: rSleep, mito: rMito, systemic: rSys };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w, lh: Math.round((size || 13.5) * 1.45) }) + 4; }); return y; }
  function label(g, x, y, s, color, anchor, size) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': 700 }); t.style.fill = color || 'var(--ink)'; return t; }
  function lead(g, x1, y1, x2, y2, color) { S('path', { d: 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, class: 'lead', stroke: color || 'var(--mut)' }, g); S('circle', { cx: x2, cy: y2, r: 3, fill: color || 'var(--mut)' }, g); }
  function ramp(u, a, b, c, d) { return u < a ? 0 : u < b ? (u - a) / (b - a) : u < c ? 1 : u < d ? 1 - (u - c) / (d - c) : 0; }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  /* ---------- 雷诺病 vs 红斑性肢痛症 ---------- */
  function rRay() {
    var g = L.root;
    title('雷诺病 vs 红斑性肢痛症：一个怕冷，一个怕热');
    panel(20, 48, 450, 484, '雷诺病：遇冷 → 白 → 紫 → 红', 'var(--stt)');
    panel(490, 48, 450, 484, '红斑性肢痛症：遇热 → 红、热、痛', 'var(--lesion)');
    // 诱因图标
    var sf = S('g', { transform: 'translate(64,96)' }, g);
    for (var k = 0; k < 3; k++) S('path', { d: 'M0,-14 L0,14 M-4,-10 L0,-6 L4,-10 M-4,10 L0,6 L4,10', class: 'ico', stroke: 'var(--stt)', transform: 'rotate(' + k * 60 + ')' }, sf);
    label(g, 88, 101, '寒冷、情绪激动诱发', 'var(--stt)', 'start', 13);
    label(g, 452, 101, '保暖后缓解', 'var(--ok)', 'end', 13);
    var H = S('g', { transform: 'translate(245,236)' }, g), tips = [];
    S('path', { d: 'M-48,-8 C-50,34 -42,66 -24,80 L24,80 C42,66 50,34 48,-8 Z', class: 'skinF' }, H);
    var th = S('g', { transform: 'translate(-50,18) rotate(-38)' }, H);
    S('rect', { x: -10, y: -50, width: 20, height: 58, rx: 10, class: 'skinF' }, th);
    tips.push([th, -10, -50, 20, 30]);
    [[-46, 70], [-23, 84], [0, 80], [23, 64]].forEach(function (f) {
      S('rect', { x: f[0], y: -f[1], width: 21, height: f[1] + 6, rx: 10.5, class: 'skinF' }, H);
      tips.push([H, f[0], -f[1], 21, f[1] * .56]);
    });
    var COLS = ['#f4f6f8', '#7a6fd0', '#e0524a'], ov = [[], [], []];
    tips.forEach(function (tp) { COLS.forEach(function (c, i) { ov[i].push(S('rect', { x: tp[1], y: tp[2], width: tp[3], height: tp[4], rx: 10, fill: c, opacity: 0 }, tp[0])); }); });
    var chips = ['① 苍白：小动脉痉挛', '② 青紫：缺氧淤血', '③ 潮红：再灌注'].map(function (s, i) {
      var G = S('g', null, g), y = 344 + i * 34;
      var r = S('rect', { x: 120, y: y - 20, width: 250, height: 28, rx: 14, fill: 'var(--pan)', stroke: 'var(--line)' }, G);
      S('circle', { cx: 140, cy: y - 6, r: 7, fill: COLS[i], stroke: 'var(--line)' }, G);
      T(G, 156, y - 1, s, { 'font-size': 13.5, class: 't-b' });
      return r;
    });
    bullets(g, 36, 456, ['青年女性多见，双手对称，手指末端最明显', '首选钙通道阻滞剂（硝苯地平）；需排除结缔组织病等继发性雷诺现象'], 418, 13.5);
    // 红斑性肢痛症
    var fl = S('g', { transform: 'translate(522,120)' }, g);
    S('path', { d: 'M0,12 C-10,4 -8,-6 -2,-14 C-2,-6 4,-4 4,-10 C10,-2 10,8 0,12 Z', fill: '#e8963a' }, fl);
    label(g, 540, 124, '诱因：受热、运动、', 'var(--lesion)', 'start', 13); label(g, 540, 144, '肢体下垂', 'var(--lesion)', 'start', 13);
    var dr = S('g', { transform: 'translate(522,190)' }, g);
    S('path', { d: 'M0,-10 C6,-2 8,3 8,6 C8,11 4,14 0,14 C-4,14 -8,11 -8,6 C-8,3 -6,-2 0,-10 Z', fill: 'var(--stt)' }, dr);
    label(g, 540, 194, '缓解：冷水浸泡、', 'var(--ok)', 'start', 13); label(g, 540, 214, '抬高肢体', 'var(--ok)', 'start', 13);
    var FT = 'M-24,46 C-32,6 -30,-44 -18,-74 C-10,-92 12,-92 20,-72 C30,-44 30,6 24,46 C16,62 -16,62 -24,46 Z', reds = [];
    [[772, 262], [866, 262]].forEach(function (p, i) {
      var F = S('g', { transform: 'translate(' + p[0] + ',' + p[1] + ')' + (i ? '' : ' scale(-1,1)') }, g);
      S('path', { d: FT, class: 'skinF' }, F);
      [[-16, -84, 7], [-4, -92, 6], [7, -91, 5.5], [16, -85, 5], [23, -76, 4.5]].forEach(function (c) { S('circle', { cx: c[0], cy: c[1], r: c[2], class: 'skinF' }, F); });
      reds.push(S('path', { d: FT, fill: '#e0524a', opacity: 0 }, F));
    });
    var waves = [0, 1, 2].map(function (i) { return S('path', { d: 'M' + (786 + i * 34) + ',150 c6,-8 -6,-14 0,-22 c6,-8 -6,-14 0,-22', fill: 'none', stroke: '#e8963a', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0 }, g); });
    label(g, 715, 362, '双足对称：发红、发热、烧灼样剧痛', 'var(--lesion)', 'middle', 13.5);
    bullets(g, 506, 400, ['阵发性发作，皮温升高；多见于双足，也可累及双手', '诱因和缓解方式与雷诺病正好相反', '治疗：避免诱因，发作时冷敷、抬高患肢，对症止痛'], 418, 13.5);
    seq.tick = function (t) {
      var u = t % 6400, a = [ramp(u, 1200, 1600, 2800, 3200), ramp(u, 2800, 3200, 4400, 4800), ramp(u, 4400, 4800, 6000, 6400)];
      a.forEach(function (v, i) { ov[i].forEach(function (r) { r.setAttribute('opacity', (v * .95).toFixed(2)); }); chips[i].setAttribute('stroke', v > .5 ? COLS[i] === '#f4f6f8' ? 'var(--ink)' : COLS[i] : 'var(--line)'); chips[i].setAttribute('stroke-width', v > .5 ? 2.5 : 1); });
      var p = .45 + .4 * (0.5 + 0.5 * Math.sin(t / 300));
      reds.forEach(function (r) { r.setAttribute('opacity', p.toFixed(2)); });
      waves.forEach(function (w, i) { var f = ((t / 1400) + i / 3) % 1; w.setAttribute('transform', 'translate(0,' + (-f * 26).toFixed(1) + ')'); w.setAttribute('opacity', (Math.sin(f * Math.PI) * .9).toFixed(2)); });
    };
  }

  /* ---------- 神经纤维瘤病 ---------- */
  function rNF() {
    var g = L.root;
    title('神经纤维瘤病：NF1 看皮肤，NF2 看双侧听神经瘤');
    panel(20, 48, 340, 484, 'NF1：皮肤表现', 'var(--sym)');
    var b = Body.create(g, { x: 30, y: 74, s: .88 }), BG = b.g, els = [];
    [[96, 172, 13, 8], [140, 226, 10, 7], [112, 262, 9, 6], [56, 196, 8, 11], [186, 246, 8, 10], [100, 372, 9, 13], [146, 330, 8, 11]].forEach(function (s) { els.push(S('ellipse', { cx: s[0], cy: s[1], rx: s[2], ry: s[3], fill: '#b9875a', opacity: 0 }, BG)); });
    var fr = S('g', { opacity: 0 }, BG); [[80, 142], [85, 148], [78, 151], [88, 155], [160, 142], [155, 148], [162, 151], [152, 155]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 1.8, fill: '#8a5a36' }, fr); }); els.push(fr);
    var nf = S('g', { opacity: 0 }, BG); [[124, 196], [132, 286], [66, 232], [170, 182], [110, 300], [150, 420], [90, 230]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4.4, fill: '#b08060', stroke: '#6e4a2e', 'stroke-width': 1 }, nf); }); els.push(nf);
    function gp(x, y) { return [30 + .88 * x, 74 + .88 * y]; }
    var labs = [[gp(140, 226), 250, '咖啡牛奶斑 ≥6 个', 'var(--sym)'], [gp(160, 148), 196, '腋窝雀斑', 'var(--sym)'], [gp(132, 286), 330, '神经纤维瘤', 'var(--sym)']].map(function (l) {
      var G = S('g', { opacity: 0 }, g); lead(G, 256, l[1] - 4, l[0][0], l[0][1], l[3]); label(G, 258, l[1], l[2], l[3], 'start', 12.5); return G;
    });
    panel(370, 48, 280, 242, '眼：虹膜 Lisch 结节', 'var(--sym)');
    S('ellipse', { cx: 510, cy: 170, rx: 104, ry: 56, fill: '#fbfaf7', stroke: 'var(--skin-edge)', 'stroke-width': 1.5 }, g);
    S('circle', { cx: 510, cy: 170, r: 46, fill: '#6f90ad' }, g); S('circle', { cx: 510, cy: 170, r: 17, fill: '#111' }, g);
    var li = S('g', { opacity: 0 }, g); [[480, 150], [536, 146], [492, 196], [534, 192], [474, 176], [548, 170], [512, 132]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4.4, fill: '#d9a35c', stroke: '#9b6b2c', 'stroke-width': .8 }, li); });
    els.push(li); label(g, 510, 262, '≥2 个 Lisch 结节（错构瘤）', 'var(--ink)', 'middle', 12.5);
    panel(660, 48, 280, 242, 'NF2：双侧听神经瘤', 'var(--cn)');
    S('rect', { x: 690, y: 80, width: 220, height: 184, rx: 8, class: 'mri' }, g);
    S('ellipse', { cx: 800, cy: 172, rx: 96, ry: 86, fill: '#3b3b3b' }, g);
    S('ellipse', { cx: 800, cy: 226, rx: 68, ry: 30, fill: '#5a5a5a' }, g);
    S('ellipse', { cx: 800, cy: 186, rx: 26, ry: 22, fill: '#6f6f6f' }, g);
    S('ellipse', { cx: 800, cy: 214, rx: 9, ry: 7, fill: '#1a1a1a' }, g);
    var an = S('g', { opacity: 0 }, g); [748, 852].forEach(function (x) { S('circle', { cx: x, cy: 196, r: 15, fill: '#efefef' }, an); }); els.push(an);
    T(g, 700, 96, 'R', { 'font-size': 11, fill: '#ddd' }); T(g, 896, 96, 'L', { 'font-size': 11, fill: '#ddd' });
    label(g, 800, 284 - 2, '桥小脑角双侧肿物', 'var(--cn)', 'middle', 12.5);
    panel(370, 302, 570, 230, 'NF1 诊断：满足下列 ≥2 条（父母已确诊 NF1 者 ≥1 条）', 'var(--sym)');
    var y = bullets(g, 386, 354, ['咖啡斑 ≥6 个：青春期前直径 >5 mm，青春期后 >15 mm', '腋窝或腹股沟雀斑', '≥2 个神经纤维瘤，或 1 个丛状神经纤维瘤', '视神经胶质瘤；≥2 个 Lisch 结节；特征性骨病变', '正常组织（如白细胞）中查到 NF1 基因杂合致病变异'], 540, 13);
    Sh.block(g, 386, y + 6, 'NF1：17 号染色体，常染色体显性；NF2：22 号染色体，双侧前庭神经鞘瘤', { size: 13, width: 540, attrs: { class: 't-b', fill: 'var(--cn)' } });
    seq.tick = function (t) { seqIn(els, t, 300, 260); seqIn(labs, t, 2800, 500); };
  }

  /* ---------- 结节性硬化症 / Sturge-Weber ---------- */
  function face(g, cx, cy) {
    var F = S('g', { transform: 'translate(' + cx + ',' + cy + ')' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 66, ry: 84, class: 'skinF' }, F);
    S('path', { d: 'M-66,-6 C-70,-70 -30,-92 0,-90 C34,-92 70,-70 66,-6 C56,-46 30,-62 0,-60 C-30,-62 -56,-46 -66,-6 Z', fill: '#4a3a30' }, F);
    [-24, 24].forEach(function (x) { S('ellipse', { cx: x, cy: -8, rx: 11, ry: 6, fill: '#fbfaf7', stroke: 'var(--skin-edge)' }, F); S('circle', { cx: x, cy: -8, r: 4, fill: '#3a2a20' }, F); S('path', { d: 'M' + (x - 14) + ',-22 Q' + x + ',-28 ' + (x + 14) + ',-22', fill: 'none', stroke: '#4a3a30', 'stroke-width': 3 }, F); });
    S('path', { d: 'M0,-4 L-7,24 Q0,30 7,24', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, F);
    S('path', { d: 'M-20,46 Q0,56 20,46', fill: 'none', stroke: '#a0504a', 'stroke-width': 3, 'stroke-linecap': 'round' }, F);
    return F;
  }
  function ctBox(g, x, y, w, h) {
    S('rect', { x: x, y: y, width: w, height: h, rx: 8, class: 'mri' }, g);
    S('ellipse', { cx: x + w / 2, cy: y + h / 2, rx: w * .4, ry: h * .44, fill: '#828282', stroke: '#ececec', 'stroke-width': 6 }, g);
    T(g, x + 8, y + 16, 'R', { 'font-size': 11, fill: '#ddd' }); T(g, x + w - 16, y + 16, 'L', { 'font-size': 11, fill: '#ddd' });
  }
  function rTSC() {
    var g = L.root, els = [];
    title('结节性硬化症与 Sturge-Weber 综合征：都看脸');
    panel(20, 48, 450, 484, '结节性硬化症（TSC）', 'var(--lesion)');
    var F = face(g, 128, 206), rr = rnd(7), af = S('g', { opacity: 0 }, F);
    [[-24, 30, 20, 13], [24, 30, 20, 13], [0, 14, 7, 16]].forEach(function (e) { for (var i = 0; i < 16; i++) { var a = rr() * Math.PI * 2, d = Math.sqrt(rr()); S('circle', { cx: (e[0] + Math.cos(a) * d * e[2]).toFixed(1), cy: (e[1] + Math.sin(a) * d * e[3]).toFixed(1), r: 2.2, fill: '#c9463d' }, af); } });
    els.push(af);
    ctBox(g, 252, 112, 200, 196);
    S('path', { d: 'M334,176 C326,196 328,222 340,236 M370,176 C378,196 376,222 364,236', fill: 'none', stroke: '#2a2a2a', 'stroke-width': 12, 'stroke-linecap': 'round' }, g);
    var nd = S('g', { opacity: 0 }, g); [[330, 182], [328, 206], [338, 230], [374, 182], [377, 208], [366, 232]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4.2, fill: '#fafafa' }, nd); });
    [[292, 168], [410, 252]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 14, ry: 9, fill: '#6a6a6a' }, nd); });
    els.push(nd);
    label(g, 128, 324, '面部血管纤维瘤（蝶形分布）', 'var(--lesion)', 'middle', 12.5);
    label(g, 352, 324, '室管膜下钙化结节、皮质结节', 'var(--lesion)', 'middle', 12.5);
    bullets(g, 36, 360, ['Vogt 三联征：面部血管纤维瘤 + 癫痫 + 智力减退', '癫痫最常见，婴儿期多为婴儿痉挛症', '皮肤：叶状色素脱失斑（最早）、鲨革斑、甲周纤维瘤', '常染色体显性遗传（TSC1、TSC2）'], 418, 13.5);
    panel(490, 48, 450, 484, '脑面血管瘤病（Sturge-Weber）', 'var(--cn)');
    var F2 = face(g, 598, 206);
    var pw = S('path', { d: 'M-62,-14 C-62,-50 -40,-62 -4,-62 L-2,-2 C-14,0 -30,4 -40,6 C-52,4 -60,-4 -62,-14 Z', fill: '#8e2a4a', opacity: 0 }, F2); F2.insertBefore(pw, F2.childNodes[2]);
    els.push(pw);
    ctBox(g, 722, 112, 200, 196);
    var tt = S('g', { opacity: 0 }, g);
    S('path', { d: 'M760,244 C756,224 760,204 772,190 M768,252 C762,230 766,208 780,194', fill: 'none', stroke: '#fafafa', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, tt);
    S('path', { d: 'M780,262 C790,272 806,276 820,274 M776,270 C788,282 808,286 824,282', fill: 'none', stroke: '#fafafa', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, tt);
    els.push(tt);
    label(g, 598, 324, '三叉神经眼支区葡萄酒色痣', 'var(--cn)', 'middle', 12.5);
    label(g, 822, 324, '同侧枕顶叶“双轨”状钙化', 'var(--cn)', 'middle', 12.5);
    bullets(g, 506, 360, ['面部血管痣 + 同侧软脑膜血管瘤', '对侧癫痫、偏瘫、偏盲，智力减退；同侧青光眼', 'CT：脑回样“双轨”钙化；多为散发'], 418, 13.5);
    seq.tick = function (t) { seqIn(els, t, 400, 700); };
  }

  /* ---------- 遗传性共济失调与 CMT ---------- */
  function sq(g, x, y, on) { return S('rect', { x: x - 9, y: y - 9, width: 18, height: 18, fill: on ? 'var(--lesion)' : 'var(--pan)', stroke: 'var(--ink)', 'stroke-width': 1.3 }, g); }
  function ci(g, x, y, on) { return S('circle', { cx: x, cy: y, r: 9, fill: on ? 'var(--lesion)' : 'var(--pan)', stroke: 'var(--ink)', 'stroke-width': 1.3 }, g); }
  function rHered() {
    var g = L.root, els = [];
    title('遗传性共济失调与腓骨肌萎缩症');
    panel(20, 48, 300, 484, '脊髓小脑性共济失调（SCA）', 'var(--cb)');
    var P = S('g', { opacity: 0 }, g);
    S('path', { d: 'M100,96 L140,96 M120,96 L120,118 M80,118 L160,118 M80,118 L80,136 M120,118 L120,136 M160,118 L160,136 M80,136 L80,136 M120,146 L120,166 M120,166 L120,182', stroke: 'var(--ink)', 'stroke-width': 1.3, fill: 'none' }, P);
    sq(P, 100, 96, true); ci(P, 140, 96, false); sq(P, 80, 136, false); ci(P, 120, 136, true); sq(P, 160, 136, true); sq(P, 120, 182, true);
    T(P, 186, 100, 'Ⅰ', { 'font-size': 12, class: 't-mut' }); T(P, 186, 140, 'Ⅱ', { 'font-size': 12, class: 't-mut' }); T(P, 186, 186, 'Ⅲ', { 'font-size': 12, class: 't-mut' });
    label(P, 214, 140, '代代有患者', 'var(--cb)', 'start', 12);
    els.push(P);
    T(g, 36, 226, 'CAG 重复次数', { 'font-size': 12.5, class: 't-b' });
    var cag = []; for (var i = 0; i < 12; i++) cag.push(S('rect', { x: 36 + i * 22, y: 236, width: 20, height: 18, rx: 3, fill: i < 4 ? 'var(--gm)' : 'var(--cb)', opacity: i < 4 ? 1 : 0 }, g));
    label(g, 36, 276, '越多 → 起病越早、越重（遗传早现）', 'var(--cb)', 'start', 12.5);
    bullets(g, 36, 312, ['常染色体显性，CAG 三核苷酸重复扩增', '我国最常见 SCA3（Machado-Joseph 病）', '成年起病：进行性小脑性共济失调、构音障碍、眼震'], 270, 13);
    panel(330, 48, 300, 484, 'Friedreich 共济失调', 'var(--stt)');
    var sp = S('g', { opacity: 0 }, g);
    for (i = 0; i < 9; i++) { var yy = 92 + i * 15, xx = 400 + Math.sin(i / 8 * Math.PI) * 18; S('rect', { x: xx - 12, y: yy, width: 24, height: 11, rx: 3, fill: 'var(--tis2)', stroke: 'var(--edge)' }, sp); }
    label(sp, 400, 240, '脊柱侧弯', 'var(--stt)', 'middle', 12);
    S('path', { d: 'M470,214 C470,180 478,150 494,144 C506,140 512,150 512,160 C512,176 520,196 548,206 C566,212 576,220 570,228 L478,228 C472,226 470,220 470,214 Z', class: 'skinF' }, sp);
    S('path', { d: 'M486,228 C500,206 530,204 556,224', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, sp);
    label(sp, 520, 248, '弓形足', 'var(--stt)', 'middle', 12);
    S('path', { d: 'M574,104 C566,92 548,94 548,110 C548,126 574,140 574,140 C574,140 600,126 600,110 C600,94 582,92 574,104 Z', fill: '#d9534a' }, sp);
    label(sp, 574, 160, '心肌病', 'var(--lesion)', 'middle', 12);
    els.push(sp);
    bullets(g, 346, 290, ['常染色体隐性，FXN 基因 GAA 重复', '儿童或青少年起病，进行性共济失调', '腱反射消失 + Babinski 征阳性，深感觉障碍', '弓形足、脊柱侧弯、肥厚型心肌病、糖尿病'], 270, 13);
    panel(640, 48, 300, 484, '腓骨肌萎缩症（CMT）', 'var(--sym)');
    function leg(x, thin) {
      var G = S('g', null, g);
      S('path', { d: 'M' + (x - 26) + ',86 C' + (x - 30) + ',130 ' + (x - 24) + ',170 ' + (x - 18) + ',196 C' + (x - (thin ? 10 : 24)) + ',236 ' + (x - (thin ? 7 : 18)) + ',270 ' + (x - 8) + ',300 L' + (x + 8) + ',300 C' + (x + (thin ? 7 : 16)) + ',270 ' + (x + (thin ? 10 : 22)) + ',236 ' + (x + 18) + ',196 C' + (x + 24) + ',170 ' + (x + 30) + ',130 ' + (x + 26) + ',86 Z', class: 'skinF' }, G);
      S('path', { d: 'M' + (x - 10) + ',298 C' + (x - 12) + ',312 ' + (x - 4) + ',320 ' + (x + 26) + ',322 C' + (x + 34) + ',318 ' + (x + 30) + ',308 ' + (x + 12) + ',300 Z', class: 'skinF' }, G);
      return G;
    }
    leg(712, false); var cm = leg(842, true);
    label(g, 712, 344, '正常', 'var(--mut)', 'middle', 12.5);
    label(g, 842, 344, '倒置香槟酒瓶样（鹤腿）', 'var(--sym)', 'middle', 12.5);
    var ar = S('path', { d: 'M890,236 L866,246', stroke: 'var(--sym)', 'stroke-width': 2, 'marker-end': 'url(#mA)', opacity: 0 }, g); els.push(ar);
    bullets(g, 656, 378, ['最常见的遗传性周围神经病，多为常染色体显性（CMT1A）', '下肢远端肌萎缩、弓形足、跨阈步态，腱反射减弱', 'CMT1 脱髓鞘型：传导速度明显减慢；CMT2 轴索型：波幅降低'], 270, 13);
    seq.tick = function (t) {
      seqIn(els, t, 300, 600);
      var n = 4 + Math.round(8 * ease((t % 6000 - 1200) / 2600));
      cag.forEach(function (r, i) { if (i >= 4) r.setAttribute('opacity', i < n ? 1 : 0); });
    };
  }

  /* ---------- Chiari 畸形 ---------- */
  function rChiari() {
    var g = L.root;
    title('Chiari 畸形：小脑扁桃体掉进枕骨大孔');
    panel(20, 48, 450, 484, '正中矢状面示意：哪些结构掉下来了', 'var(--cb)');
    // 一型一幅：枕骨、斜坡不动；下疝的结构随 f 下移
    function fig(x, two) {
      var G = S('g', { transform: 'translate(' + x + ',92)' }, g), o = { two: two };
      T(G, 106, 14, two ? 'Ⅱ 型（最常见）' : 'Ⅰ 型', { 'font-size': 15.5, 'text-anchor': 'middle', class: 't-b', fill: two ? 'var(--lesion)' : 'var(--ink)' });
      T(G, 106, 33, two ? '多见于婴儿' : '儿童与成人', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
      if (two) { o.vent = S('ellipse', { cx: 116, cy: 68, rx: 24, ry: 8, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': 1.5 }, G); }
      S('path', { d: 'M62,262 L66,416 M128,266 L120,416', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, G);
      o.stem = S('g', null, G);
      S('path', { d: 'M74,84 C66,98 55,112 57,134 C59,154 72,164 76,186 C80,208 82,226 82,246 L85,414 L99,414 L102,246 C103,214 104,176 100,140 C98,118 94,98 92,84 Z', class: 'tisF' }, o.stem);
      o.v4 = S('path', { d: 'M101,140 L120,160 L103,186 C105,170 104,154 101,140 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': 1.5 }, G);
      o.cb = S('g', null, G);
      S('path', { d: 'M112,126 C122,102 160,96 180,120 C196,142 192,178 172,196 C156,208 134,206 124,196 C130,184 126,172 120,160 C114,150 108,138 112,126 Z', class: 'gmF' }, o.cb);
      S('path', { d: 'M126,124 C142,114 162,116 174,130 M128,144 C146,134 168,138 182,152 M134,164 C150,156 168,162 180,174 M136,184 C148,178 160,182 168,190', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.3, opacity: .7 }, o.cb); label(o.cb, 156, 157, '小脑', 'var(--ink)', 'middle', 12.5);
      o.ton = S('path', { class: 'les' }, G);
      if (!two) { o.syr = S('ellipse', { cx: 92, cy: 344, rx: 5, ry: 44, fill: 'var(--csf)', stroke: 'var(--csf-edge)', opacity: 0 }, G); }
      else { o.sac = S('circle', { cx: 132, cy: 396, r: 0, fill: 'color-mix(in srgb,var(--csf) 70%,var(--pan))', stroke: 'var(--lesion)', 'stroke-width': 2 }, G); }
      S('path', { d: 'M96,46 C150,36 198,62 208,120 C214,170 190,226 132,254', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 8, 'stroke-linecap': 'round' }, G);
      S('path', { d: 'M34,84 C40,140 48,200 58,250', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 10, 'stroke-linecap': 'round' }, G);
      S('path', { d: 'M58,252 L132,256', stroke: 'var(--ok)', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, G); label(G, 140, 262, '枕骨大孔', 'var(--ok)', 'start', 12.5); label(G, 78, 138, '脑干', 'var(--ink)', 'middle', 11.5);
      o.lab = S('g', { opacity: 0 }, G);
      if (two) { label(o.lab, 136, 290, '延髓、第四脑室', 'var(--lesion)', 'start', 11.5); label(o.lab, 136, 307, '也一起下疝', 'var(--lesion)', 'start', 11.5); label(o.lab, 116, 72.5, '脑积水', 'var(--ink)', 'middle', 12.5); label(o.lab, 128, 370, '脊髓脊膜膨出', 'var(--lesion)', 'start', 12.5); }
      else { label(o.lab, 140, 288, '只有扁桃体、', 'var(--lesion)', 'start', 12.5); label(o.lab, 140, 305, '下蚓部下疝', 'var(--lesion)', 'start', 12.5); lead(o.lab, 128, 344, 97, 344, 'var(--stt)'); label(o.lab, 132, 340, '可合并', 'var(--stt)', 'start', 12.5); label(o.lab, 132, 357, '脊髓空洞症', 'var(--stt)', 'start', 12.5); }
      return o;
    }
    var figs = [fig(28, false), fig(248, true)]; S('path', { d: 'M36,516 l12,-7 l0,14 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': 1.5 }, g); T(g, 54, 521, '第四脑室', { 'font-size': 12, class: 't-mut' }); S('rect', { x: 118, y: 509, width: 12, height: 14, rx: 4, class: 'les' }, g); T(g, 136, 521, '小脑扁桃体', { 'font-size': 12, class: 't-mut' }); S('line', { x1: 246, y1: 92, x2: 246, y2: 496, stroke: 'var(--line)' }, g);
    panel(490, 48, 450, 484);
    var y = 76;
    [['Chiari 畸形', 'var(--cb)', ['Ⅱ 型最常见（p393）：小脑、延髓、第四脑室都疝入椎管 → 梗阻性脑积水，多伴脊髓脊膜膨出；婴儿', 'Ⅰ 型：扁桃体和下蚓部下疝，可合并脊髓空洞症；儿童与成人', 'Ⅲ 型最严重；Ⅳ 型是小脑发育不全', '颈枕部疼痛常为首发；MRI 矢状位首选；手术：枕下减压']],
     ['颅底凹陷', 'var(--sym)', ['齿突尖高于 Chamberlain 线（硬腭后缘至枕骨大孔后缘）3 mm 以上', '短颈、后发际低；后组脑神经、小脑、延髓和上颈髓受压']],
     ['正常压力脑积水', 'var(--stt)', ['Hakim 三联征：步态障碍 + 认知障碍 + 尿失禁', '腰穿压力正常；放液试验有效者行脑室-腹腔分流']]].forEach(function (s) {
      label(g, 506, y + 6, s[0], s[1], 'start', 15); y = bullets(g, 506, y + 30, s[2], 418, 13.5) + 8;
    });
    seq.tick = function (t) {
      var u = t % 9000, f = ease((u - 700) / 2200);
      figs.forEach(function (o) {
        var d = o.two ? 82 * f : 0, tip = 214 + (o.two ? 106 : 84) * f, top = 176 + (o.two ? 40 : 8) * f; o.v4.setAttribute('transform', 'translate(0,' + d.toFixed(1) + ')'); o.cb.setAttribute('transform', 'translate(0,' + (d * .34).toFixed(1) + ')');
        o.ton.setAttribute('d', 'M106,' + top.toFixed(1) + ' C104,' + (tip - 26).toFixed(1) + ' 106,' + (tip - 4).toFixed(1) + ' 113,' + tip.toFixed(1) + ' C122,' + (tip - 2).toFixed(1) + ' 126,' + (tip - 30).toFixed(1) + ' 132,' + (top + 8).toFixed(1) + ' Z');
        o.lab.setAttribute('opacity', u > 2700 ? 1 : 0); if (o.syr) o.syr.setAttribute('opacity', (.95 * ease((u - 2900) / 900)).toFixed(2));
        if (o.vent) { o.vent.setAttribute('rx', (24 + 16 * f).toFixed(1)); o.vent.setAttribute('ry', (8 + 7 * f).toFixed(1)); } if (o.sac) o.sac.setAttribute('r', (15 * ease((u - 2900) / 900)).toFixed(1));
      });
    };
  }

  /* ---------- 睡眠障碍 ---------- */
  function bed(g, x, y) { S('rect', { x: x, y: y, width: 130, height: 12, rx: 4, fill: 'var(--tis2)', stroke: 'var(--edge)' }, g); S('rect', { x: x, y: y - 22, width: 8, height: 46, fill: 'var(--edge)' }, g); S('rect', { x: x + 4, y: y - 10, width: 30, height: 10, rx: 4, fill: 'var(--pan)', stroke: 'var(--line)' }, g); }
  function lyer(g, x, y) { S('circle', { cx: x + 22, cy: y - 18, r: 11, class: 'skinF' }, g); S('rect', { x: x + 34, y: y - 26, width: 86, height: 18, rx: 9, fill: '#6b8fb8' }, g); }
  function rSleep() {
    var g = L.root, els = [];
    title('睡眠障碍：发作性睡病四联征、RBD、不宁腿综合征');
    panel(20, 48, 450, 484, '发作性睡病：四联征', 'var(--cn)');
    var tiles = [[36, 84, '① 日间过度嗜睡'], [250, 84, '② 猝倒（最具特征）'], [36, 246, '③ 睡眠瘫痪'], [250, 246, '④ 入睡前幻觉']];
    var anim = {};
    tiles.forEach(function (tl, i) {
      var G = S('g', { opacity: 0 }, g); els.push(G);
      S('rect', { x: tl[0], y: tl[1], width: 204, height: 150, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)' }, G);
      label(G, tl[0] + 12, tl[1] + 22, tl[2], 'var(--cn)', 'start', 13);
      var cx = tl[0] + 102, cy = tl[1] + 92;
      if (i === 0) { S('path', { d: 'M' + (cx - 70) + ',' + (cy + 30) + ' L' + (cx + 70) + ',' + (cy + 30), stroke: 'var(--edge)', 'stroke-width': 4 }, G); S('ellipse', { cx: cx - 10, cy: cy + 18, rx: 36, ry: 10, fill: '#6b8fb8' }, G); S('circle', { cx: cx - 18, cy: cy + 2, r: 13, class: 'skinF' }, G); anim.z = T(G, cx + 30, cy - 16, 'Z z z', { 'font-size': 18, 'font-weight': 700, fill: 'var(--cn)' }); }
      if (i === 1) { anim.fig = S('g', null, G); var F = anim.fig; S('circle', { cx: 0, cy: -46, r: 11, class: 'skinF' }, F); S('path', { d: 'M-5,-42 Q0,-36 5,-42', fill: 'none', stroke: '#a0504a', 'stroke-width': 2 }, F); S('path', { d: 'M0,-35 L0,0 M0,-26 L-16,-10 M0,-26 L16,-10', class: 'ico', stroke: '#6b8fb8' }, F); anim.legs = S('path', { class: 'ico', stroke: '#6b8fb8' }, F); anim.fx = cx; anim.fy = cy + 30; T(G, cx + 40, cy - 30, '哈哈', { 'font-size': 14, 'font-weight': 700, fill: 'var(--sym)' }); }
      if (i === 2) { bed(G, cx - 66, cy + 22); lyer(G, cx - 66, cy + 22); S('circle', { cx: cx - 41, cy: cy + 1, r: 2.2, fill: '#222' }, G); S('rect', { x: cx + 40, y: cy - 34, width: 22, height: 18, rx: 3, fill: 'var(--sym)' }, G); S('path', { d: 'M' + (cx + 44) + ',' + (cy - 34) + ' C' + (cx + 44) + ',' + (cy - 48) + ' ' + (cx + 58) + ',' + (cy - 48) + ' ' + (cx + 58) + ',' + (cy - 34), fill: 'none', stroke: 'var(--sym)', 'stroke-width': 3 }, G); T(G, cx - 66, cy - 40, '醒了却动不了', { 'font-size': 12, class: 't-mut' }); }
      if (i === 3) { bed(G, cx - 66, cy + 22); lyer(G, cx - 66, cy + 22); anim.gh = S('path', { d: 'M' + (cx + 20) + ',' + (cy - 8) + ' C' + (cx + 20) + ',' + (cy - 44) + ' ' + (cx + 60) + ',' + (cy - 44) + ' ' + (cx + 60) + ',' + (cy - 8) + ' L' + (cx + 54) + ',' + (cy - 14) + ' L' + (cx + 47) + ',' + (cy - 6) + ' L' + (cx + 40) + ',' + (cy - 14) + ' L' + (cx + 33) + ',' + (cy - 6) + ' L' + (cx + 26) + ',' + (cy - 14) + ' Z', fill: '#d6dcea', stroke: '#8a94b0' }, G); T(G, cx - 66, cy - 40, '似梦非梦的鲜明幻觉', { 'font-size': 12, class: 't-mut' }); }
    });
    bullets(g, 36, 420, ['下丘脑食欲素（orexin）神经元缺失', '猝倒：大笑、激动时突然肌张力丧失，意识清楚', '治疗：首选替洛利生；莫达非尼改善嗜睡；抗抑郁药、羟丁酸钠治猝倒'], 418, 13);
    panel(490, 48, 450, 238, '快速眼动期睡眠行为障碍（RBD）', 'var(--sym)');
    var RB = S('g', null, g); bed(RB, 510, 196); S('circle', { cx: 532, cy: 178, r: 11, class: 'skinF' }, RB); S('rect', { x: 544, y: 170, width: 60, height: 18, rx: 9, fill: '#6b8fb8' }, RB);
    var kick = S('path', { class: 'ico', stroke: '#6b8fb8', 'stroke-width': 9 }, RB), punch = S('path', { class: 'ico', stroke: '#6b8fb8', 'stroke-width': 7 }, RB);
    S('path', { d: 'M560,118 C548,118 544,104 556,100 C556,88 576,86 580,96 C592,90 604,100 598,110 C606,118 596,128 586,124 C580,132 564,130 560,118 Z', fill: 'var(--pan)', stroke: 'var(--line)' }, RB);
    T(RB, 576, 116, '梦境', { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' });
    bullets(g, 664, 96, ['睡眠中喊叫、拳打脚踢，动作与梦境一致', 'PSG：REM 期肌张力不消失', '常是 PD、DLB、MSA 的前驱表现', '治疗：氯硝西泮、褪黑素；移除危险物品'], 262, 13);
    panel(490, 296, 450, 236, '不宁腿综合征（RLS）', 'var(--stt)');
    var RL = S('g', null, g);
    S('path', { d: 'M520,356 C524,350 532,348 536,354 C534,346 540,340 546,344 C540,352 538,360 528,362 C524,362 520,360 520,356 Z', fill: '#e8c66a' }, RL);
    bed(RL, 510, 446); S('circle', { cx: 532, cy: 428, r: 11, class: 'skinF' }, RL); S('path', { d: 'M527,427 h4 M534,427 h4', stroke: '#2a1c12', 'stroke-width': 1.8 }, RL); S('rect', { x: 544, y: 420, width: 46, height: 18, rx: 9, fill: '#6b8fb8' }, RL);
    var rlA = S('path', { class: 'ico', stroke: 'var(--skin-edge)', 'stroke-width': 9 }, RL), rlB = S('path', { class: 'ico', stroke: 'var(--skin2)' }, RL); rlA.style.strokeWidth = rlB.style.strokeWidth = '9px'; kick.style.strokeWidth = '9px'; punch.style.strokeWidth = '7px';
    var crawl = [0, 1, 2, 3].map(function (i) { return S('path', { d: 'M' + (592 + i * 16) + ',398 q3,-5 6,0 q3,5 6,0', fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 2 }, RL); });
    T(RL, 596, 494, '夜间、静息时出现', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    bullets(g, 664, 344, ['双下肢深部难以描述的不适，强烈想活动', '活动后暂时缓解，影响入睡', '继发：缺铁（查铁蛋白）、尿毒症、妊娠', '治疗：补铁；普拉克索等多巴胺受体激动剂、加巴喷丁'], 262, 13);
    seq.tick = function (t) {
      seqIn(els, t, 200, 450);
      if (anim.z) anim.z.setAttribute('opacity', (0.4 + 0.6 * Math.abs(Math.sin(t / 700))).toFixed(2));
      if (anim.fig) { var c = ease(((t % 3200) - 1000) / 500) * (1 - ease(((t % 3200) - 2400) / 600)), dy = c * 22; anim.fig.setAttribute('transform', 'translate(' + anim.fx + ',' + (anim.fy - 20 + dy).toFixed(1) + ')'); anim.legs.setAttribute('d', 'M0,0 L' + (-10 - c * 8).toFixed(1) + ',' + (18 - c * 10).toFixed(1) + ' L' + (-8 + c * 6).toFixed(1) + ',' + (34 - c * 22).toFixed(1) + ' M0,0 L' + (10 + c * 8).toFixed(1) + ',' + (18 - c * 10).toFixed(1) + ' L' + (8 - c * 6).toFixed(1) + ',' + (34 - c * 22).toFixed(1)); }
      if (anim.gh) anim.gh.setAttribute('opacity', (0.25 + 0.75 * Math.abs(Math.sin(t / 900))).toFixed(2));
      var k = Math.abs(Math.sin(t / 260));
      kick.setAttribute('d', 'M600,182 L' + (622 + k * 10).toFixed(1) + ',' + (178 - k * 26).toFixed(1));
      punch.setAttribute('d', 'M560,176 L' + (566 + k * 6).toFixed(1) + ',' + (152 - k * 12).toFixed(1));
      var w1 = Math.sin(t / 420), w2 = Math.sin(t / 420 + 2.2); rlA.setAttribute('d', 'M586,430 L' + (608 + w1 * 3).toFixed(1) + ',' + (416 - w1 * 7).toFixed(1) + ' L' + (632 + w1 * 6).toFixed(1) + ',436'); rlB.setAttribute('d', 'M586,432 L' + (610 + w2 * 3).toFixed(1) + ',' + (418 - w2 * 7).toFixed(1) + ' L' + (634 + w2 * 6).toFixed(1) + ',437');
      crawl.forEach(function (p, i) { p.setAttribute('transform', 'translate(0,' + (Math.sin(t / 200 + i) * 3).toFixed(1) + ')'); });
    };
  }

  /* ---------- 线粒体脑肌病 ---------- */
  function rMito() {
    var g = L.root, els = [];
    title('线粒体脑肌病（MELAS）：母系遗传 + 乳酸高 + 卒中样发作');
    panel(20, 48, 450, 252, '卒中样病灶：不符合血管分布', 'var(--lesion)');
    var B = S('g', { transform: 'translate(52,70) scale(.92)' }, g);
    S('path', { d: 'M56,148 C40,92 86,30 186,24 C286,18 376,56 390,126 C398,170 368,204 312,200 C292,226 238,240 204,222 C176,236 132,232 110,206 C80,200 60,180 56,148 Z', fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.5 }, B);
    S('path', { d: 'M300,26 C290,90 300,150 330,198', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, B);
    T(B, 200, 120, '大脑中动脉区', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(B, 352, 120, '大脑后', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(B, 352, 136, '动脉区', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var l1 = S('path', { d: 'M262,70 C286,58 330,64 346,90 C356,110 340,130 318,128 C298,126 290,110 268,108 C252,106 246,80 262,70 Z', class: 'les', opacity: 0 }, B);
    var l2 = S('path', { d: 'M214,170 C232,160 262,166 270,184 C274,198 256,206 238,202 C222,198 206,184 214,170 Z', class: 'les', opacity: 0 }, B);
    label(g, 245, 290, '以皮质为主，跨越血管分布区，可游走', 'var(--lesion)', 'middle', 12.5);
    panel(490, 48, 450, 252, '肌活检：破碎红纤维（RRF）', 'var(--lesion)');
    var rr = rnd(3);
    for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) {
      var x = 520 + c * 46 + (r % 2) * 20 + rr() * 6, y = 96 + r * 36 + rr() * 4, bad = r === 2 && c === 3;
      S('path', { d: 'M' + (x - 20) + ',' + y + ' L' + (x - 10) + ',' + (y - 16) + ' L' + (x + 12) + ',' + (y - 16) + ' L' + (x + 21) + ',' + y + ' L' + (x + 12) + ',' + (y + 16) + ' L' + (x - 10) + ',' + (y + 16) + ' Z', fill: '#cfa0b4', stroke: '#8f5a72', 'stroke-width': 1.2 }, g);
      if (bad) { var rf = S('g', { opacity: 0 }, g); for (var k = 0; k < 22; k++) { var a = k / 22 * Math.PI * 2; S('circle', { cx: (x + Math.cos(a) * 15).toFixed(1), cy: (y + Math.sin(a) * 11).toFixed(1), r: 2.6, fill: '#d0312d' }, rf); } els.push(rf); }
    }
    label(g, 715, 290, 'Gomori 三色染色：肌膜下线粒体堆积呈红色', 'var(--lesion)', 'middle', 12.5);
    panel(20, 312, 920, 220, '母系遗传与临床要点', 'var(--cn)');
    var P = S('g', { opacity: 0 }, g);
    S('path', { d: 'M90,364 L150,364 M120,364 L120,384 M70,384 L250,384 M70,384 L70,402 M130,384 L130,402 M190,384 L190,402 M250,384 L250,402 M250,402 L250,402 M250,412 L290,412 M270,412 L270,440 M250,440 L290,440 M250,440 L250,456 M290,440 L290,456', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.3 }, P);
    sq(P, 90, 364, false); ci(P, 150, 364, true); sq(P, 70, 410, true); ci(P, 130, 410, true); sq(P, 190, 410, true); sq(P, 250, 410, true); ci(P, 290, 412, false); sq(P, 250, 464, false); ci(P, 290, 464, false);
    T(P, 70, 500, '母亲患病 → 子女都可受累；', { 'font-size': 12.5, class: 't-b' }); T(P, 70, 518, '儿子患病 → 不传给下一代', { 'font-size': 12.5, class: 't-b' });
    els.push(P);
    bullets(g, 360, 362, ['mtDNA A3243G 点突变最常见', '青少年起病：卒中样发作、癫痫、头痛呕吐、身材矮小、感音神经性耳聋', '血、脑脊液乳酸增高；肌活检见破碎红纤维', '同类：MERRF（肌阵挛癫痫伴 RRF）、KSS（眼外肌麻痹 + 视网膜色素变性 + 心脏传导阻滞）', '治疗：辅酶 Q10、艾地苯醌、L-精氨酸；避免丙戊酸'], 566, 13);
    seq.tick = function (t) {
      seqIn(els, t, 600, 900);
      var u = t % 6000;
      l1.setAttribute('opacity', ramp(u, 300, 800, 3200, 3800).toFixed(2));
      l2.setAttribute('opacity', ramp(u, 2600, 3200, 5600, 6000).toFixed(2));
    };
  }

  /* ---------- 内科疾病的神经系统并发症 ---------- */
  function rSys() {
    var g = L.root, els = [];
    title('内科疾病的神经系统并发症');
    panel(20, 48, 450, 268, '副肿瘤综合征：神经症状常先于肿瘤', 'var(--lesion)');
    var Lg = S('g', null, g);
    S('path', { d: 'M86,96 C60,100 48,150 52,196 C56,226 80,232 98,220 C108,212 108,150 104,112 C102,100 96,94 86,96 Z', fill: '#e3a7a7', stroke: '#a85a5a' }, Lg);
    S('path', { d: 'M130,96 C156,100 168,150 164,196 C160,226 136,232 118,220 C108,212 108,150 112,112 C114,100 120,94 130,96 Z', fill: '#e3a7a7', stroke: '#a85a5a' }, Lg);
    S('path', { d: 'M108,70 L108,104', stroke: '#a85a5a', 'stroke-width': 6, 'stroke-linecap': 'round' }, Lg);
    S('circle', { cx: 84, cy: 150, r: 10, fill: '#5b2b2b' }, Lg);
    label(g, 108, 252, '小细胞肺癌最常见', 'var(--lesion)', 'middle', 12.5);
    [['抗 Hu', '感觉神经元病、脑脊髓炎（小细胞肺癌）'], ['抗 Yo', '亚急性小脑变性（卵巢癌、乳腺癌）'], ['抗 Ri', '斜视性眼阵挛-肌阵挛（乳腺癌）'], ['抗 VGCC', 'Lambert-Eaton 综合征（小细胞肺癌）']].forEach(function (a, i) {
      var G = S('g', { opacity: 0 }, g), y = 98 + i * 46; els.push(G);
      S('path', { d: 'M168,150 C190,150 186,' + (y - 5) + ' 204,' + (y - 5), fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 1.6, 'marker-end': 'url(#mA)' }, G);
      S('rect', { x: 210, y: y - 22, width: 248, height: 36, rx: 8, fill: 'var(--pan)', stroke: 'var(--line)' }, G);
      label(G, 220, y - 1, a[0], 'var(--lesion)', 'start', 13);
      Sh.block(G, 286, y - 6, a[1], { size: 11.5, lh: 14, width: 166 });
    });
    label(g, 245, 300, '出现这些综合征 → 要查肿瘤', 'var(--ink)', 'middle', 12.5);
    panel(490, 48, 450, 268, '糖尿病神经病变', 'var(--sym)');
    var b = Body.create(g, { x: 500, y: 74, s: .5 });
    b.set('pt', ['handR', 'handL', 'footR', 'footL'], 1, 0);
    b.eye('R', { ptosis: .65, dx: -2.4, dy: 1.6 });
    var el = S('g', { opacity: 0 }, g); els.push(el);
    lead(el, 650, 92, 552, 100, 'var(--sym)'); label(el, 654, 96, '右动眼神经麻痹：瞳孔正常', 'var(--sym)', 'start', 12.5);
    bullets(g, 640, 130, ['最常见：远端对称性多发性神经病，手套-袜套样感觉障碍、疼痛', '动眼神经麻痹常不累及瞳孔（与动脉瘤压迫鉴别）', '自主神经：直立性低血压、胃轻瘫、神经源性膀胱', '治疗：控糖；甲钴胺、α-硫辛酸；普瑞巴林、度洛西汀止痛'], 288, 12.5);
    panel(20, 326, 920, 206, 'Wernicke 脑病（维生素 B1 缺乏）与肝性脑病', 'var(--cn)');
    var tri = [['眼肌麻痹、眼震', 'eye'], ['共济失调', 'walk'], ['意识模糊、精神障碍', 'mind']].map(function (a, i) {
      var G = S('g', { opacity: 0 }, g), cx = 96 + i * 150, cy = 404; els.push(G);
      S('circle', { cx: cx, cy: cy, r: 34, fill: 'var(--pan)', stroke: 'var(--cn)', 'stroke-width': 2 }, G);
      if (a[1] === 'eye') { S('ellipse', { cx: cx, cy: cy, rx: 20, ry: 11, fill: '#fbfaf7', stroke: 'var(--skin-edge)' }, G); S('circle', { cx: cx + 6, cy: cy, r: 6, fill: '#3a2a20' }, G); S('path', { d: 'M' + (cx - 22) + ',' + (cy + 20) + ' L' + (cx + 22) + ',' + (cy + 20), stroke: 'var(--cn)', 'stroke-width': 2, 'marker-end': 'url(#mA)', 'marker-start': 'url(#mA)' }, G); }
      if (a[1] === 'walk') { S('circle', { cx: cx, cy: cy - 18, r: 7, class: 'skinF' }, G); S('path', { d: 'M' + cx + ',' + (cy - 11) + ' L' + (cx + 3) + ',' + (cy + 8) + ' M' + (cx + 3) + ',' + (cy + 8) + ' L' + (cx - 10) + ',' + (cy + 24) + ' M' + (cx + 3) + ',' + (cy + 8) + ' L' + (cx + 16) + ',' + (cy + 22) + ' M' + (cx - 14) + ',' + (cy - 4) + ' L' + (cx + 18) + ',' + (cy - 8), class: 'ico', stroke: '#6b8fb8' }, G); }
      if (a[1] === 'mind') { S('circle', { cx: cx, cy: cy, r: 18, class: 'skinF' }, G); T(G, cx, cy + 7, '?', { 'font-size': 22, 'text-anchor': 'middle', 'font-weight': 700, fill: 'var(--cn)' }); }
      label(G, cx, cy + 54, a[0], 'var(--cn)', 'middle', 12.5);
      return G;
    });
    bullets(g, 480, 374, ['病因：长期酗酒、妊娠剧吐、长期禁食或胃肠手术后', 'MRI：乳头体、导水管周围、丘脑内侧对称异常信号', '先补维生素 B1，再给葡萄糖（否则可诱发或加重）', '肝性脑病：扑翼样震颤、血氨增高'], 448, 13);
    seq.tick = function (t) { seqIn(els, t, 300, 380); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  var HTML = {
    raynaud: '<h2>雷诺病 vs 红斑性肢痛症</h2><p class="en">第二十章 自主神经系统疾病</p><div class="tw"><table><tr><th></th><th>雷诺病</th><th>红斑性肢痛症</th></tr><tr><td>诱因</td><td>寒冷、情绪激动</td><td>受热、运动、肢体下垂</td></tr><tr><td>部位</td><td>双手手指为主</td><td>双足为主</td></tr><tr><td>表现</td><td>苍白 → 青紫 → 潮红</td><td>发红、皮温高、烧灼样痛</td></tr><tr><td>缓解</td><td>保暖</td><td>冷水浸泡、抬高患肢</td></tr><tr><td>治疗</td><td>钙通道阻滞剂（硝苯地平）</td><td>避免诱因、冷敷、对症止痛</td></tr></table></div>' + '<div class="box warn"><b class="t">易错</b>两者的诱因和缓解方式正好相反；雷诺病要和结缔组织病引起的继发性雷诺现象鉴别。</div>',
    nf: '<h2>神经纤维瘤病</h2><p class="en">第二十二章 神经皮肤综合征</p><h3>NF1（常染色体显性，17 号染色体）诊断标准：满足 ≥2 条；父母已确诊 NF1 者 ≥1 条（p384）</h3>' + ul(['咖啡牛奶斑 ≥6 个（青春期前直径 >5 mm，青春期后 >15 mm）', '腋窝或腹股沟雀斑', '≥2 个神经纤维瘤或 1 个丛状神经纤维瘤', '视神经胶质瘤', '≥2 个虹膜 Lisch 结节', '特征性骨病变（蝶骨发育不良、长骨骨皮质病变，伴或不伴假关节）', '正常组织（如白细胞）中查到 NF1 基因杂合致病变异']) + '<h3>NF2（22 号染色体）</h3><p>以<b>双侧前庭神经鞘瘤（听神经瘤）</b>为特征，可伴脑膜瘤、胶质瘤；皮肤表现较轻。</p>',
    tsc: '<h2>结节性硬化症与 Sturge-Weber 综合征</h2><p class="en">第二十二章 神经皮肤综合征</p><h3>结节性硬化症</h3>' + ul(['<b>Vogt 三联征</b>：面部血管纤维瘤（皮脂腺瘤，蝶形分布）+ 癫痫 + 智力减退', '癫痫最常见，婴儿期多为婴儿痉挛症', '皮肤：叶状色素脱失斑（最早出现）、鲨革斑、甲周纤维瘤', 'CT：侧脑室室管膜下钙化结节；MRI 见皮质结节', '常染色体显性遗传（TSC1、TSC2）']) + '<h3>脑面血管瘤病（Sturge-Weber 综合征）</h3>' + ul(['面部三叉神经眼支分布区葡萄酒色痣 + 同侧软脑膜血管瘤', '对侧癫痫、偏瘫、偏盲，智力减退；同侧青光眼', 'CT：脑回样（“双轨”状）钙化，多在枕顶叶']),
    hered: '<h2>遗传性共济失调与腓骨肌萎缩症</h2><p class="en">第二十二章 神经系统遗传性疾病</p><div class="tw"><table><tr><th></th><th>SCA</th><th>Friedreich 共济失调</th><th>CMT</th></tr><tr><td>遗传</td><td>常染色体显性，CAG 重复</td><td>常染色体隐性，GAA 重复</td><td>多为常染色体显性</td></tr><tr><td>起病</td><td>成年</td><td>儿童、青少年</td><td>儿童、青少年</td></tr><tr><td>特点</td><td>进行性小脑性共济失调、构音障碍、眼震；遗传早现</td><td>共济失调 + 腱反射消失 + Babinski 征 + 深感觉障碍；弓形足、脊柱侧弯、心肌病</td><td>下肢远端萎缩（倒立香槟酒瓶状，“鹤腿”）、弓形足、足下垂、跨阈步态</td></tr><tr><td>记忆点</td><td>我国最常见 SCA3</td><td>心肌病是常见死因</td><td>最常见遗传性周围神经病；CMT1 传导速度慢，CMT2 波幅低</td></tr></table></div>',
    chiari: '<h2>Chiari 畸形、颅底凹陷与脑积水</h2><p class="en">第二十三章 神经系统发育异常性疾病</p><h3>Chiari 畸形（小脑扁桃体下疝畸形）</h3>' + '<div class="tw"><table><tr><th>分型（p393）</th><th>下疝的结构</th><th>合并</th><th>年龄</th></tr><tr><td>Ⅰ 型</td><td>小脑扁桃体、下蚓部</td><td>可合并<b>脊髓空洞症</b>，一般没有脊髓脊膜膨出</td><td>儿童与成人</td></tr><tr><td><b>Ⅱ 型（最常见）</b></td><td>小脑、延髓、第四脑室</td><td><b>梗阻性脑积水</b>，多伴<b>脊髓脊膜膨出</b></td><td>婴儿</td></tr><tr><td>Ⅲ 型（最严重）</td><td>同 Ⅱ 型</td><td>上颈段、枕部脑膜膨出</td><td>新生儿</td></tr><tr><td>Ⅳ 型（罕见）</td><td>不向下移位</td><td>小脑发育不全</td><td>婴儿</td></tr></table></div>' + ul(['女性多于男性；<b>颈枕部疼痛</b>常为首发症状', '四组症状：延髓和上颈髓受压（锥体束征；合并空洞时有节段性分离性感觉障碍）、后组脑神经和颈神经根症状、小脑症状、慢性高颅压', '首选 <b>MRI</b>，矢状位最清楚；有梗阻性脑积水或症状进行性加重者手术，多用枕下颅后窝减压']) + '<h3>颅底凹陷</h3>' + ul(['齿突尖高于 Chamberlain 线 3 mm 以上', '短颈、后发际低、头颈偏斜；后组脑神经、小脑、延髓和上颈髓受压']) + '<h3>正常压力脑积水</h3><p>Hakim 三联征：步态障碍 + 认知障碍 + 尿失禁；腰穿压力正常，放液试验有效者行分流术。见 <a href="dementia.html">痴呆页</a>。</p>',
    sleep: '<h2>睡眠障碍</h2><p class="en">第二十四章 睡眠障碍</p><h3>发作性睡病</h3>' + ul(['下丘脑<b>食欲素（orexin）</b>神经元缺失', '四联征：日间过度嗜睡、<b>猝倒</b>（最具特征，大笑或激动时肌张力突然丧失、意识清楚）、睡眠瘫痪、入睡前幻觉', 'MSLT：平均睡眠潜伏期 ≤8 分钟，出现 ≥2 次睡眠始发 REM', '治疗（p402）：替洛利生为目前推荐的首选，对日间思睡和猝倒都有效；莫达非尼、γ-羟丁酸钠也是一线，但莫达非尼不能改善猝倒；抗抑郁药用于猝倒、睡瘫']) + '<h3>快速眼动期睡眠行为障碍（RBD）</h3>' + ul(['REM 期肌张力不消失，睡眠中梦境演绎（喊叫、拳打脚踢）', '常是帕金森病、路易体痴呆、多系统萎缩的前驱表现', '治疗：氯硝西泮、褪黑素；保证睡眠环境安全']) + '<h3>不宁腿综合征</h3>' + ul(['夜间、静息时双下肢深部不适，强烈想活动，活动后暂时缓解', '继发于缺铁、尿毒症、妊娠等，需查血清铁蛋白', '治疗（p405）：血清铁蛋白 <75 μg/L 时补铁；中重度首选普拉克索；加巴喷丁类']),
    mito: '<h2>线粒体脑肌病</h2><p class="en">第二十二章 神经系统遗传性疾病</p><h3>MELAS（线粒体脑肌病伴高乳酸血症和卒中样发作）</h3>' + ul(['mtDNA A3243G 点突变最常见；<b>母系遗传</b>', '青少年起病：卒中样发作、癫痫、偏头痛样头痛、呕吐、身材矮小、感音神经性耳聋', 'MRI：病灶以枕、顶、颞叶皮质为主，<b>不符合单一血管供血分布</b>，可游走', '血、脑脊液<b>乳酸增高</b>；肌活检 Gomori 三色染色见<b>破碎红纤维（RRF）</b>', '治疗：辅酶 Q10、艾地苯醌、L-精氨酸；避免丙戊酸等线粒体毒性药物']) + '<h3>其他线粒体病</h3>' + ul(['MERRF：肌阵挛癫痫伴破碎红纤维', 'KSS（Kearns-Sayre）：慢性进行性眼外肌麻痹 + 视网膜色素变性 + 心脏传导阻滞', 'CPEO：慢性进行性眼外肌麻痹，上睑下垂']),
    systemic: '<h2>内科疾病的神经系统并发症</h2><p class="en">第二十五章</p><h3>副肿瘤综合征</h3>' + ul(['肿瘤的远隔免疫效应，不是转移或压迫；神经症状常先于肿瘤出现', '抗 Hu：感觉神经元病、脑脊髓炎（小细胞肺癌）', '抗 Yo：亚急性小脑变性（卵巢癌、乳腺癌）', '抗 Ri：斜视性眼阵挛-肌阵挛', 'VGCC 抗体：Lambert-Eaton 肌无力综合征（小细胞肺癌）']) + '<h3>糖尿病神经病变</h3>' + ul(['最常见：远端对称性多发性神经病，手套-袜套样感觉障碍、疼痛', '单神经病：动眼神经麻痹常<b>不累及瞳孔</b>，与后交通动脉瘤（瞳孔先受累）鉴别', '自主神经病：直立性低血压、胃轻瘫、神经源性膀胱、勃起功能障碍', '治疗：控制血糖；甲钴胺、α-硫辛酸；普瑞巴林、度洛西汀止痛']) + '<h3>Wernicke 脑病</h3>' + ul(['维生素 B1 缺乏：长期酗酒、妊娠剧吐、长期禁食', '三联征：眼肌麻痹或眼震、共济失调、意识或精神障碍', '先补维生素 B1，再给葡萄糖']) + '<p>肝性脑病：扑翼样震颤、血氨增高。</p>'
  };

  var TABLE = '<h2>次重点一句话题眼</h2><div class="tw"><table><tr><th>疾病</th><th>题眼</th></tr>' +
    '<tr><td>雷诺病</td><td>遇冷手指白 → 紫 → 红，保暖缓解，硝苯地平</td></tr><tr><td>红斑性肢痛症</td><td>遇热双足红热痛，冷水缓解</td></tr>' +
    '<tr><td>NF1 / NF2</td><td>咖啡斑 ≥6 个、Lisch 结节 / 双侧听神经瘤</td></tr><tr><td>结节性硬化症</td><td>面部血管纤维瘤 + 癫痫 + 智力减退；室管膜下钙化</td></tr>' +
    '<tr><td>Sturge-Weber</td><td>眼支区葡萄酒色痣 + 双轨状钙化 + 对侧癫痫</td></tr><tr><td>SCA / Friedreich</td><td>常显 CAG、遗传早现 / 常隐 GAA、反射消失 + 病理征 + 心肌病</td></tr>' +
    '<tr><td>CMT</td><td>倒置香槟酒瓶腿、弓形足</td></tr><tr><td>Chiari Ⅰ</td><td>扁桃体下疝 + 脊髓空洞</td></tr><tr><td>Chiari Ⅱ（最常见）</td><td>延髓、第四脑室也下疝 + 脑积水、脊髓脊膜膨出</td></tr>' +
    '<tr><td>发作性睡病</td><td>猝倒最具特征；食欲素缺乏</td></tr><tr><td>RBD</td><td>梦境演绎，突触核蛋白病前驱</td></tr><tr><td>不宁腿</td><td>夜间想动腿，查铁蛋白</td></tr>' +
    '<tr><td>MELAS</td><td>母系遗传、乳酸高、RRF、病灶不符合血管分布</td></tr><tr><td>副肿瘤</td><td>抗 Hu 感觉神经元病，抗 Yo 小脑变性</td></tr>' +
    '<tr><td>糖尿病动眼神经麻痹</td><td>瞳孔不受累</td></tr><tr><td>Wernicke 脑病</td><td>眼肌麻痹 + 共济失调 + 意识障碍；先补 B1</td></tr></table></div>';

  var QUIZ = [
    { q: '青年女性遇冷后双手手指依次出现苍白、青紫、潮红，保暖后缓解，首选药物是', o: ['阿司匹林', '硝苯地平', '普萘洛尔', '泼尼松', '甲钴胺'], a: 1, why: '雷诺病首选钙通道阻滞剂。', id: 'raynaud' },
    { q: '双足阵发性发红、发热、烧灼样痛，浸冷水后缓解，最可能是', o: ['雷诺病', '红斑性肢痛症', '糖尿病周围神经病', '痛风', '血栓闭塞性脉管炎'], a: 1, why: '受热诱发、冷水缓解是红斑性肢痛症的特点。', id: 'raynaud' },
    { q: 'NF2 的特征性表现是', o: ['牛奶咖啡斑', '腋窝雀斑', '双侧听神经瘤', 'Lisch 结节', '丛状神经纤维瘤'], a: 2, why: '双侧前庭神经鞘瘤是 NF2 的标志。', id: 'nf' },
    { q: '结节性硬化症的 Vogt 三联征不包括', o: ['面部血管纤维瘤', '癫痫', '智力减退', '葡萄酒色痣', '以上都包括'], a: 3, why: '葡萄酒色痣是 Sturge-Weber 综合征的表现。', id: 'tsc' },
    { q: '头颅 CT 见脑回样“双轨”状钙化，伴同侧面部葡萄酒色痣，诊断是', o: ['结节性硬化症', '神经纤维瘤病', 'Sturge-Weber 综合征', '脑囊虫病', '甲状旁腺功能减退'], a: 2, why: '脑面血管瘤病：面部血管痣 + 同侧软脑膜血管瘤与钙化。', id: 'tsc' },
    { q: '下列关于 Friedreich 共济失调，错误的是', o: ['常染色体隐性遗传', '腱反射消失', 'Babinski 征阳性', '常伴心肌病', 'CAG 重复扩增'], a: 4, why: 'Friedreich 是 GAA 重复；CAG 重复见于 SCA。', id: 'hered' },
    { q: '“倒置香槟酒瓶样”下肢远端肌萎缩伴弓形足，最可能是', o: ['腓骨肌萎缩症', '肌萎缩侧索硬化', 'Duchenne 肌营养不良', '吉兰-巴雷综合征', '多发性肌炎'], a: 0, why: 'CMT：远端萎缩、弓形足、跨阈步态。', id: 'hered' },
    { q: 'Chiari Ⅰ 型畸形可合并', o: ['脑膜瘤', '脊髓空洞症', '脊髓脊膜膨出', '颅缝早闭', '枕部脑膜膨出'], a: 1, why: 'Ⅰ 型可合并脊髓空洞症，一般没有脊髓脊膜膨出；Ⅱ 型多伴脊髓脊膜膨出和梗阻性脑积水（p393）。', id: 'chiari' },
    { q: '小脑扁桃体下疝畸形（Chiari 畸形）最常见的类型是', o: ['Ⅰ 型', 'Ⅱ 型', 'Ⅲ 型', 'Ⅳ 型', '各型相近'], a: 1, why: '第 9 版 p393：Ⅱ 型最常见，小脑、延髓、第四脑室都疝入椎管；Ⅲ 型最严重，Ⅳ 型罕见。', id: 'chiari' },
    { q: '发作性睡病最具特征的症状是', o: ['日间嗜睡', '猝倒发作', '睡眠瘫痪', '入睡前幻觉', '夜间失眠'], a: 1, why: '猝倒：情绪激动时肌张力突然丧失而意识清楚。', id: 'sleep' },
    { q: '快速眼动期睡眠行为障碍最常提示将来发生', o: ['阿尔茨海默病', '帕金森病等突触核蛋白病', '多发性硬化', '癫痫', '脑卒中'], a: 1, why: 'RBD 常是 PD、DLB、MSA 的前驱表现。', id: 'sleep' },
    { q: 'MELAS 的遗传方式是', o: ['常染色体显性', '常染色体隐性', 'X 连锁隐性', '母系遗传', '散发'], a: 3, why: '线粒体 DNA 随卵细胞传递，为母系遗传。', id: 'mito' },
    { q: '抗 Yo 抗体相关的副肿瘤综合征是', o: ['感觉神经元病', '亚急性小脑变性', 'Lambert-Eaton 综合征', '边缘叶脑炎', '僵人综合征'], a: 1, why: '抗 Yo：小脑变性，多见于卵巢癌、乳腺癌。', id: 'systemic' },
    { q: '糖尿病所致动眼神经麻痹的特点是', o: ['瞳孔先散大', '瞳孔常不受累', '伴剧烈头痛和脑膜刺激征', '多为双侧', '不能恢复'], a: 1, why: '缺血性损害主要在神经中央，瞳孔纤维位于周边常保留；动脉瘤压迫则瞳孔先受累。', id: 'systemic' },
    { q: '长期酗酒者出现眼肌麻痹、共济失调和意识模糊，治疗首先应', o: ['静脉输注葡萄糖', '补充维生素 B1', '补充维生素 B12', '甘露醇脱水', '抗癫痫治疗'], a: 1, why: 'Wernicke 脑病：先补 B1，再给葡萄糖。', id: 'systemic' }
  ];

  Sh.mount({
    title: '次重点扫雷图解',
    sub: '第 20、22–25 章：自主神经、遗传与发育、睡眠、内科并发症；每病一个题眼，选择题会用到',
    items: ITEMS, defaultId: 'raynaud', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'mA', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '一句话题眼'
  });
})();
