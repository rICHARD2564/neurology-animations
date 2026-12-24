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
    var RH = window.Atlas.hand(S('g', { transform: 'translate(0,30) scale(.74)' }, H));
    var COLS = ['#f4f6f8', '#7a6fd0', '#e0524a'], ov = [[], [], []];
    COLS.forEach(function (c, i) { RH.fingers.forEach(function (f) { ov[i].push(f.over(.62, c)); }); ov[i].push(RH.thumbOver(.5, c)); });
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
      reds.push(window.Atlas.footTop(S('g', { transform: 'translate(0,-10) scale(.94)' }, F)).tint('#e0524a'));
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
    Sh.headBase(F, 0, 0, 63, 84, { blush: false });
    [-24, 24].forEach(function (x) { Sh.eye(F, x, -8, 12); });
    S('path', { d: 'M2,-2 c1,10 7,18 6,25 c-1,6 -8,6 -14,3', fill: 'none', stroke: '#8a4b40', 'stroke-opacity': .7, 'stroke-width': 2, 'stroke-linecap': 'round' }, F);
    S('path', { d: 'M-19,47 Q0,57 19,47', fill: 'none', stroke: '#b4525a', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, F);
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
    window.Atlas.footCavus(sp);
    S('path', { d: 'M486,228 C500,206 530,204 556,224', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, sp);
    label(sp, 520, 248, '弓形足', 'var(--stt)', 'middle', 12);
    window.Atlas.icon(sp, 574, 116, 'heart', 46);
    label(sp, 574, 160, '心肌病', 'var(--lesion)', 'middle', 12);
    els.push(sp);
    bullets(g, 346, 290, ['常染色体隐性，FXN 基因 GAA 重复', '儿童或青少年起病，进行性共济失调', '腱反射消失 + Babinski 征阳性，深感觉障碍', '弓形足、脊柱侧弯、肥厚型心肌病、糖尿病'], 270, 13);
    panel(640, 48, 300, 484, '腓骨肌萎缩症（CMT）', 'var(--sym)');
    function leg(x, thin) { return window.Atlas.legSide(S('g', { transform: 'translate(' + x + ',86)' }, g), thin); }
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
  /* ---------- Chiari 畸形：Ⅰ 型只有扁桃体下疝，Ⅱ 型延髓、第四脑室也下移并有脑积水 ---------- */
  function plChiari(G, two) {
    var A = window.Atlas, m = function (x, y) { return [2 + (x - 232) * .8, 250 + (y - 315) * .92]; }, H = Med.head(G, m, { k: .92, csf: 1, cp: false, ton: 1, move: 1, clip: [0, 44, 210, 374], ext: 500 }), h = H.br, last = -1, ln = two ? 1.5 : 1.12;
    var hot = S('path', { d: '', fill: 'var(--lesion)', 'fill-opacity': .5, stroke: 'var(--lesion)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', class: 'flat' }, H.g), syr = two ? null : A.solid(H.g, A.ell(68, 346, 5.4, 44), 'color-mix(in srgb,var(--csf) 45%,#6fb4d8)', { ao: 4, rim: 1, sw: 1, edge: 'var(--csf-edge)' }); if (syr) syr.setAttribute('opacity', 0);
    return { H: H, syr: syr, set: function (f) {
      if (Math.abs(f - last) < .012 && f !== 0 && f !== 1) return; last = f;
      h.push(function (x, y) { var u = Math.max(0, Math.min(1, (y - 206) / 90)); return [x, y + (two ? 44 * f * u * (y < 345 ? 1 : Math.max(0, (372 - y) / 27)) : 0)]; }, f * ln); h.cb.setAttribute('transform', 'translate(0,' + (two ? 12 * f : 0).toFixed(1) + ')'); if (two) h.set(f, 0);
      hot.setAttribute('d', h.ton.body.getAttribute('d'));
    } };
  }
  /* ---------- 解剖肺（和内科图解同一套画法）与出血斑 ---------- */
  var PLM = (function () { var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = {}, uid = 700; M.rnd = function (seed) { var s = seed || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  // 肺：默认是解剖图；o.fill 为 #2b3438 画成胸片，为 #4b7fa6 画成核素显像。锚点、叶区、病灶接口不变
  var DR = 'M-44,-91 C-34,-92 -25,-85 -21,-73 C-17,-60 -15,-48 -14,-34 C-13,-20 -11,-8 -12,6 C-13,22 -18,34 -18,50 C-18,57 -19,61 -23,62 C-37,59 -52,64 -66,74 C-76,82 -85,91 -89,86 C-95,78 -96,52 -94,24 C-92,-8 -84,-42 -70,-68 C-63,-82 -54,-90 -44,-91 Z';
  var DL = 'M46,-91 C36,-92 27,-85 23,-73 C19,-61 17,-49 15,-36 C13,-24 13,-14 17,-6 C27,2 37,14 39,28 C40,38 33,45 28,53 C26,58 28,62 33,62 C47,59 60,66 72,76 C80,84 88,92 91,87 C96,79 96,50 94,22 C92,-10 85,-44 72,-69 C65,-83 56,-90 46,-91 Z';
  function bronchTree(seeds, dep, sd, spread) {   // 逐级分支：返回每一级的路径
    var R = M.rnd(sd), lv = [];
    (function go(L, d) { L.forEach(function (b) { var a = b[2], n = b[3], x = b[0], y = b[1], x2 = x + Math.cos(a) * n, y2 = y + Math.sin(a) * n, c = (R() - .5) * n * .3; lv[d] = (lv[d] || '') + 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' Q' + (x + Math.cos(a) * n * .5 - Math.sin(a) * c).toFixed(1) + ',' + (y + Math.sin(a) * n * .5 + Math.cos(a) * c).toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1); if (d < dep - 1) go([[x2, y2, a - spread * (.6 + R() * .7), n * (.66 + R() * .2)], [x2, y2, a + spread * (.6 + R() * .7), n * (.66 + R() * .2)]], d + 1); }); })(seeds, 0);
    return lv;
  }
  M.lungs = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', null, W), id = 'lg' + (++uid), film = o.fill === '#2b3438', scan = !!o.fill && !film, FL = S('g', { class: 'flat' }, B);
    [['R', DR], ['L', DL]].forEach(function (a) { var c = S('clipPath', { id: id + a[0] }, W); S('path', { d: a[1] }, c); });
    var both = S('clipPath', { id: id + 'B' }, W); S('path', { d: DR + DL }, both);
    var LB = { RUL: ['R', 'M-100,-100H0V-1L-100,-9Z'], RML: ['R', 'M-100,-9L0,-1V80L-38,72L-74,34Z'], RLL: ['R', 'M-100,-9L-74,34L-38,72L-20,100H-100Z'], LUL: ['L', 'M0,-100H100V-6L60,40L30,90H0Z'], LLL: ['L', 'M100,-6L60,40L30,90L30,110H100Z'], R: ['R', 'M-100,-100H0V110H-100Z'], L: ['L', 'M0,-100H100V110H0Z'], RT: ['R', 'M-100,-100H0V-46H-100Z'], LT: ['L', 'M0,-100H100V-46H0Z'], RB: ['R', 'M-100,28H0V110H-100Z'], LB: ['L', 'M0,28H100V110H0Z'] };
    var shade = {}, solid = {}, mid, line, SEG = [[-34, -47, -2.1, 13], [-36, -46, 3.35, 14], [-44, 9, 2.75, 15], [-45, 10, 1.7, 13], [-37, 28, 2.45, 16], [-36, 30, 1.65, 13], [42, -43, -1.05, 13], [43, -42, -.2, 14], [51, 6, .3, 13], [47, 34, .95, 15], [46, 34, .35, 14]];
    if (film) {   // 胸片：越密实越白
      var cp = S('clipPath', { id: id + 'F' }, W); S('rect', { x: -103, y: -108, width: 206, height: 207, rx: 2 }, cp);
      var X = S('g', { 'clip-path': 'url(#' + id + 'F)' }, FL), bg = S('linearGradient', { id: id + 'g', x1: 0, y1: 0, x2: 1, y2: 0 }, X); [[0, '#3c454a'], [.3, '#7d898e'], [.5, '#c3cccf'], [.62, '#a5b0b4'], [1, '#3c454a']].forEach(function (p) { S('stop', { offset: p[0], 'stop-color': p[1] }, bg); });
      S('rect', { x: -103, y: -108, width: 206, height: 207, fill: '#07090b' }, X);
      S('path', { d: 'M-110,-62 C-84,-80 -52,-90 -25,-97 L-19,-112 H19 L25,-97 C52,-90 84,-80 110,-62 V104 H-110 Z', fill: 'url(#' + id + 'g)', filter: AT.blur(3) }, X);
      S('path', { d: DR + DL, fill: '#12171a', filter: AT.blur(1.6) }, X); S('path', { d: DR + DL, fill: '#0b0f12', 'fill-opacity': .55, filter: AT.blur(6), transform: 'translate(0,-6)' }, X);
      var VT = S('g', { 'clip-path': 'url(#' + id + 'B)', fill: 'none', stroke: '#aebabf', 'stroke-linecap': 'round' }, X);
      bronchTree([[-15, -20, -2.2, 21], [-16, -14, 3.1, 20], [-16, -6, 2.4, 22], [-15, 0, 1.9, 24], [17, -24, -1, 21], [18, -18, -.2, 20], [24, -6, .5, 22], [30, 8, 1, 20]], 5, 21, .5).forEach(function (d, i) { S('path', { d: d, 'stroke-width': [3, 2, 1.3, .9, .6][i], 'stroke-opacity': [.34, .3, .26, .22, .18][i] }, VT); });
      shade.R = shade.L = S('g', null, X); mid = S('g', null, X);
      S('path', { d: 'M-12,-104 L-14,-44 C-17,-24 -27,-8 -31,18 C-33,42 -28,60 -16,70 L48,74 C60,68 62,50 53,32 C43,14 29,4 25,-10 C22,-24 28,-34 27,-46 C26,-57 17,-61 13,-68 L12,-104 Z', fill: '#d3dbde', 'fill-opacity': .74, filter: AT.blur(2.6) }, X);
      S('path', { d: 'M0,-108 V-48 M0,-48 L-13,-30 M0,-48 L15,-28', fill: 'none', stroke: '#15191c', 'stroke-width': 7, 'stroke-opacity': .34, filter: AT.blur(1.6) }, X);
      for (var v = 0; v < 13; v++) S('path', { d: 'M-8,' + (-98 + v * 15.5) + ' H8', stroke: '#fff', 'stroke-width': 1.1, 'stroke-opacity': .16, fill: 'none' }, X);
      var RB = S('g', { fill: 'none', 'stroke-linecap': 'round' }, X), rib = '', fr = '';
      for (var r = 0; r < 9; r++) { var ry = -80 + r * 17.5, rx = [62, 80, 92, 99, 102, 104, 105, 105, 104][r]; [-1, 1].forEach(function (k) { rib += 'M' + k * 9 + ',' + (ry + 6) + ' C' + k * rx * .34 + ',' + (ry - 9) + ' ' + k * rx * .82 + ',' + (ry - 6) + ' ' + k * rx + ',' + (ry + 24); if (r > 0 && r < 7) fr += 'M' + k * rx + ',' + (ry + 14) + ' C' + k * rx * .86 + ',' + (ry + 40) + ' ' + k * rx * .55 + ',' + (ry + 52) + ' ' + k * 34 + ',' + (ry + 58); }); }
      S('path', { d: rib, stroke: '#dfe7ea', 'stroke-width': 7.6, 'stroke-opacity': .17 }, RB); S('path', { d: rib, stroke: '#dfe7ea', 'stroke-width': 1, 'stroke-opacity': .25, transform: 'translate(0,3.6)' }, RB); S('path', { d: fr, stroke: '#dfe7ea', 'stroke-width': 7, 'stroke-opacity': .065 }, RB);
      S('path', { d: 'M-104,-74 C-78,-82 -46,-64 -10,-70 M104,-74 C78,-82 46,-64 10,-70', stroke: '#e6edef', 'stroke-width': 7.5, 'stroke-opacity': .24 }, RB);
    } else {
      var LC = scan ? o.fill : (o.fill || 'var(--lungf)');
      [['R', DR], ['L', DL]].forEach(function (a) { var q = solid[a[0]] = AT.solid(FL, a[1], LC, { ao: scan ? 14 : 24, aoo: .55, rim: scan ? 1.6 : 3, sw: 1.1, edge: scan ? o.edge : null }); shade[a[0]] = S('g', null); q.insertBefore(shade[a[0]], q.body.nextSibling); });
      mid = S('g', null, W);
      var TX = S('g', { 'clip-path': 'url(#' + id + 'B)' }, FL), Rn = M.rnd(17), i;
      if (scan) for (i = 0; i < 260; i++) S('circle', { cx: ((Rn() - .5) * 196).toFixed(1), cy: (-92 + Rn() * 184).toFixed(1), r: (1 + Rn() * 1.8).toFixed(1), fill: '#d9f0ff', 'fill-opacity': (.05 + Rn() * .16).toFixed(2) }, TX);
      else {
        // 小叶纹理：很淡的多边形网
        var hx = ''; for (var yy = -96, k = 0; yy < 98; yy += 10.4, k++) for (var xx = -100 + (k % 2) * 6; xx < 100; xx += 12) { var jx = (Rn() - .5) * 3.4, jy = (Rn() - .5) * 3; hx += 'M' + (xx + jx).toFixed(1) + ',' + (yy + jy).toFixed(1) + ' l6,3.4 l0,7 M' + (xx + 6 + jx).toFixed(1) + ',' + (yy + 3.4 + jy).toFixed(1) + ' l6,-3.4'; }
        S('path', { d: hx, fill: 'none', stroke: mx('var(--lungf)', 40, DK), 'stroke-width': .7, 'stroke-opacity': .2, 'stroke-linejoin': 'round' }, TX);
        if (o.fissure !== false) {   // 叶间裂：一道暗沟，下缘一线亮
          line = S('g', { 'clip-path': 'url(#' + id + 'B)' }, FL); var fd = 'M-98,-8 C-72,-10 -40,1 -10,-1 M-98,-6 C-90,12 -79,31 -64,48 C-54,60 -45,67 -36,74 M98,-4 C86,14 73,28 62,41 C51,54 41,61 30,66';
          AT.line(line, fd, mx('var(--lungf)', 24, DK), 4, .28).setAttribute('filter', AT.blur(1.6)); AT.line(line, fd, mx('var(--lungf)', 34, DK), 1.3, .85); AT.line(line, fd, mx('var(--lungf)', 40, '#fff'), .9, .5).setAttribute('transform', 'translate(.6,1.4)');
        }
        // 肺血管与支气管树
        var VG = S('g', { 'clip-path': 'url(#' + id + 'B)', fill: 'none', 'stroke-linecap': 'round' }, FL);
        [[3, 'var(--vein)', 3], [8, 'var(--blood)', -3]].forEach(function (c) { bronchTree([[-15, -26 + c[2], -2.25, 20], [-16, -18 + c[2], 3.05, 19], [-15, -8 + c[2], 2.35, 21], [-14, 0 + c[2], 1.85, 22], [17, -28 + c[2], -.95, 20], [18, -20 + c[2], -.1, 19], [24, -8 + c[2], .55, 21], [32, 6 + c[2], 1.05, 18]], 4, c[0], .55).forEach(function (d, i) { S('path', { d: d, stroke: c[1], 'stroke-width': [2.4, 1.6, 1, .65][i], 'stroke-opacity': [.42, .36, .3, .24][i] }, VG); }); });
        var CT = 'var(--cart)', TW = S('g', { class: 'flat' }, W), lv = bronchTree(SEG, 4, 5, .52);
        [3, 2, 1, 0].forEach(function (i) { var w = [2.7, 1.9, 1.3, .9][i], C2 = S('g', { 'clip-path': 'url(#' + id + 'B)' }, TW); AT.line(C2, lv[i], mx(CT, 42, DK), w + 1, [.75, .65, .55, .45][i]); AT.line(C2, lv[i], CT, w, [.95, .85, .75, .65][i]); });
        AT.tube(TW, 'M-15,-31 C-22,-38 -28,-43 -35,-47', 4.6, CT); AT.tube(TW, 'M-25,-16 C-32,-8 -38,0 -44,9', 4.4, CT); AT.tube(TW, 'M-25,-16 C-29,-2 -33,14 -37,29', 4.4, CT); AT.tube(TW, 'M21,-21 C28,-29 35,-37 42,-43', 4.6, CT); AT.tube(TW, 'M28,-10 C36,-6 44,0 51,6', 4, CT); AT.tube(TW, 'M29,-9 C36,4 42,19 47,34', 4.4, CT);
        AT.tube(TW, 'M0,-50 C-5,-38 -15,-28 -26,-15', 8, CT); AT.tube(TW, 'M0,-50 C6,-36 17,-22 30,-8', 7.2, CT); AT.tube(TW, 'M0,-113 V-46', 11.5, CT, { ends: [1, 0] });
        var rg = ''; for (i = 0; i < 10; i++) rg += 'M-5.2,' + (-107 + i * 6) + ' Q0,' + (-103.6 + i * 6) + ' 5.2,' + (-107 + i * 6);
        AT.line(TW, rg, mx(CT, 40, DK), 1.2, .5).setAttribute('transform', 'translate(0,1.9)'); AT.line(TW, rg, mx(CT, 45, '#fff'), 2.2, .6);
        AT.line(TW, 'M-8.6,-33 l5,3.4 M-13,-28.600 l5,3.6 M-17.600,-23.400 l5,3.6 M9,-33.400 l-4.600,3.8 M14,-28 l-4.600,3.8 M19,-22 l-4.600,3.8'.replace(/(\.\d)00/g, '$1'), mx(CT, 45, '#fff'), 1.5, .5);
      }
    }
    var over = S('g', film ? { 'clip-path': 'url(#' + id + 'F)' } : null, W);
    var PT = { trachea: [0, -84], carina: [0, -44], RUL: [-46, -48], RML: [-36, 30], RLL: [-66, 46], LUL: [46, -40], LLL: [66, 46], RT: [-42, -70], LT: [42, -70], Rhil: [-24, -18], Lhil: [28, -10], Rcpa: [-80, 70], Lcpa: [80, 72], Rbase: [-52, 58], Lbase: [58, 62], heart: [14, 38], Rlat: [-82, 12], Llat: [82, 12] };
    var api = { g: W, body: B, over: over, clipR: 'url(#' + id + 'R)', clipL: 'url(#' + id + 'L)' };
    api.at = function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; };
    api.lobe = function (n, c, op) { return S('path', { d: LB[n][1], fill: c || C.red, 'fill-opacity': op == null ? .55 : op, 'clip-path': 'url(#' + id + LB[n][0] + ')', filter: film ? AT.blur(1) : null }, shade[LB[n][0]]); };
    // 结节、空洞、斑片：在局部坐标画
    api.spot = function (n, kind, p) {
      p = p || {}; var a = PT[n] || n, x = a[0] + (p.dx || 0), y = a[1] + (p.dy || 0), r = p.r || 9, G2 = S('g', { class: 'flat' }, over), c = p.color || C.red, R = M.rnd(p.seed || 9), i;
      function blob(k, sd) { var q = M.rnd(sd), pts = []; for (var j = 0; j < 11; j++) { var an = j / 11 * 6.283, rr = r * k * (.9 + q() * .22); pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); } return Sh.smooth(pts, true, .9); }
      if (kind === 'node') S('path', { d: blob(1, 4 + Math.round(x + 200)), fill: AT.grad(c), 'fill-opacity': Math.max(.86, p.op || 0), stroke: mx(c, 50, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(5) }, G2);
      else if (kind === 'cav') { S('path', { d: blob(1.04, 3), fill: AT.grad(c), 'fill-opacity': .9, stroke: mx(c, 50, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(5) }, G2); S('path', { d: blob(.6, 6), fill: film ? '#0a0d0f' : mx(c, 26, DK), stroke: mx(c, 60, DK), 'stroke-width': .8 }, G2); if (p.fluid) S('path', { d: 'M' + (x - r * .56) + ',' + (y + 1) + 'H' + (x + r * .56) + 'A' + r * .57 + ',' + r * .57 + ' 0 0 1 ' + (x - r * .56) + ',' + (y + 1) + 'Z', fill: C.amber, 'fill-opacity': .95 }, G2); }
      else if (kind === 'patch') for (i = 0; i < (p.n || 9); i++) S('circle', { cx: x + (R() - .5) * r * 2.4, cy: y + (R() - .5) * r * 2.4, r: 2.4 + R() * 3.8, fill: c, 'fill-opacity': .5, filter: AT.blur(.8) }, G2);
      else if (kind === 'miliary') { ['R', 'L'].forEach(function (sd) { var MG = S('g', { 'clip-path': 'url(#' + id + sd + ')' }, G2), sg = sd === 'R' ? -1 : 1; for (i = 0; i < 90; i++) S('circle', { cx: sg * (10 + R() * 80), cy: -84 + R() * 162, r: 1.35, fill: c, 'fill-opacity': .88 }, MG); }); }
      return G2;
    };
    // 胸腔积液：side 'R'|'L'，lv 液面高度（局部 y）；外高内低的弧形液面
    api.fluid = function (side, lv, c) {
      var sg = side === 'R' ? -1 : 1, d = 'M' + sg * 100 + ',' + (lv - 34) + 'Q' + sg * 70 + ',' + (lv + 8) + ' ' + sg * 8 + ',' + (lv + 10) + 'V110H' + sg * 100 + 'Z';
      return S('path', { d: d, fill: c || C.blue, 'fill-opacity': film ? .8 : .62, 'clip-path': 'url(#' + id + side + ')', filter: film ? AT.blur(1.4) : null }, film ? mid : over);
    };
    // 气胸：肺向肺门压缩 k=0..1，返回可更新的对象
    api.ptx = function (side) {
      var sg = side === 'R' ? -1 : 1, hx = sg * 22, hy = -10, D = side === 'R' ? DR : DL, G2 = S('g', { class: 'flat' }, mid);
      var air = S('path', { d: D, fill: film ? '#050708' : 'var(--cavity)', stroke: film ? 'none' : mx('var(--lungf)', 55, DK), 'stroke-width': 1.4 }, G2), lung = S('path', { d: D, fill: film ? '#59666c' : AT.grad(mx('var(--lungf)', 86, DK)), stroke: film ? '#eef3f5' : mx('var(--lungf)', 45, DK), 'stroke-width': film ? 1.8 : 1.4, style: 'filter:' + AT.inner(9) }, G2);
      return { g: G2, air: air, lung: lung, set: function (k) { var z = 1 - .62 * k; lung.setAttribute('transform', 'translate(' + hx * (1 - z) + ',' + hy * (1 - z) + ') scale(' + z + ')'); } };
    };
    api.breathe = function (t, p) { var k = 1 + .028 * Math.sin(t / (p || 3400) * 6.283); B.setAttribute('transform', 'scale(' + (1 + (k - 1) * .7).toFixed(4) + ',' + k.toFixed(4) + ')'); };
    return api;
  };

    return M; })();
  function rChiari() {
    var g = L.root;
    title('Chiari 畸形：小脑扁桃体掉进枕骨大孔');
    panel(20, 48, 450, 484, '正中矢状面示意：哪些结构掉下来了', 'var(--cb)');
    // 一型一幅：枕骨、斜坡不动；下疝的结构随 f 下移
    function fig(x, two) {
      var G = S('g', { transform: 'translate(' + x + ',92)' }, g), o = { two: two };
      T(G, 106, 14, two ? 'Ⅱ 型（最常见）' : 'Ⅰ 型', { 'font-size': 15.5, 'text-anchor': 'middle', class: 't-b', fill: two ? 'var(--lesion)' : 'var(--ink)' });
      T(G, 106, 33, two ? '多见于婴儿' : '儿童与成人', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
      o.pl = plChiari(G, two); if (two) o.sac = S('circle', { cx: 98, cy: 398, r: 0, fill: 'color-mix(in srgb,var(--csf) 45%,#6fb4d8)', stroke: 'var(--lesion)', 'stroke-width': 2 }, G);
      S('path', { d: 'M38,250 L98,252', stroke: 'var(--ok)', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, G); label(G, 112, 282, '枕骨大孔', 'var(--ok)', 'start', 12.5); label(G, 34, 166, '脑干', 'var(--ink)', 'middle', 11.5); label(G, 142, 180, '小脑', 'var(--ink)', 'middle', 12.5);
      o.lab = S('g', { opacity: 0 }, G);
      if (two) { label(o.lab, 112, 302, '延髓、第四脑室', 'var(--lesion)', 'start', 11.5); label(o.lab, 112, 318, '也一起下疝', 'var(--lesion)', 'start', 11.5); label(o.lab, 84, 88, '脑积水', 'var(--ink)', 'middle', 12.5); label(o.lab, 104, 376, '脊髓脊膜膨出', 'var(--lesion)', 'start', 12.5); }
      else { label(o.lab, 112, 302, '只有扁桃体、', 'var(--lesion)', 'start', 12.5); label(o.lab, 112, 319, '下蚓部下疝', 'var(--lesion)', 'start', 12.5); lead(o.lab, 104, 350, 72, 350, 'var(--stt)'); label(o.lab, 108, 347, '可合并', 'var(--stt)', 'start', 12.5); label(o.lab, 108, 364, '脊髓空洞症', 'var(--stt)', 'start', 12.5); }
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
        o.pl.set(f); o.lab.setAttribute('opacity', u > 2700 ? 1 : 0); if (o.pl.syr) o.pl.syr.setAttribute('opacity', (.95 * ease((u - 2900) / 900)).toFixed(2));
        if (o.sac) o.sac.setAttribute('r', (15 * ease((u - 2900) / 900)).toFixed(1));
      });
    };
  }

  /* ---------- 睡眠障碍 ---------- */
  /* ---------- 床和睡着的人（侧面，头在左）。y 是床面；返回可以摆姿势的人 ---------- */
  function plBed(g, x, y) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, g), W = '#80603f'; [[x + 3, 0], [x + 119, 0]].forEach(function (l) { A.solid(G, 'M' + l[0] + ',' + (y + 14) + ' h7 v17 h-7 Z', W, { ao: 3, rim: .8, sw: .7 }); });
    A.solid(G, 'M' + (x - 6) + ',' + (y + 22) + ' V' + (y - 26) + ' q0,-5 5,-5 q5,0 5,5 V' + (y + 22) + ' Z', W, { ao: 4, rim: 1, sw: .8 }); A.solid(G, 'M' + (x - 2) + ',' + (y + 12) + ' h134 v8 h-134 Z', W, { ao: 4, rim: 1, sw: .8 });
    A.solid(G, 'M' + (x + 2) + ',' + (y + 3) + ' q0,-5 5,-5 H' + (x + 126) + ' q5,0 5,5 V' + (y + 13) + ' H' + (x + 2) + ' Z', '#c6ced6', { ao: 5, aoo: .4, rim: 1.2, sw: .8 }); A.solid(G, 'M' + (x + 5) + ',' + y + ' C' + (x + 2) + ',' + (y - 10) + ' ' + (x + 9) + ',' + (y - 13) + ' ' + (x + 21) + ',' + (y - 11) + ' C' + (x + 34) + ',' + (y - 13) + ' ' + (x + 40) + ',' + (y - 8) + ' ' + (x + 36) + ',' + y + ' Z', '#e9edf1', { ao: 4, aoo: .35, rim: 1, sw: .7 }); return G;
  }
  function plShut(head) { var c = head.querySelectorAll('circle')[1]; if (c) c.setAttribute('opacity', 0); S('path', { d: 'M5,-1 q4,2.6 8,.4', fill: 'none', stroke: '#2a1a12', 'stroke-width': 1.7, 'stroke-linecap': 'round' }, head); }
  function plLie(g, x, y, shut) { var L = window.Walker.lying(S('g', null, g), x + 70, y - 1, .35, { nose: 1 }); if (shut) plShut(L.man.head); L.pose({ lean: 3, head: 7, F: { h: 3, k: 5, a: 0 }, B: { h: -1, k: 3, a: 0 }, aF: { s: 6, e: 12 }, aB: { s: -6, e: 6 } }); return L; }
  function plCover(g, x, y) { var A = window.Atlas, q = A.solid(S('g', { class: 'flat' }, g), 'M' + (x + 52) + ',' + (y + 4) + ' C' + (x + 50) + ',' + (y - 12) + ' ' + (x + 60) + ',' + (y - 17) + ' ' + (x + 74) + ',' + (y - 16) + ' C' + (x + 94) + ',' + (y - 14) + ' ' + (x + 108) + ',' + (y - 11) + ' ' + (x + 120) + ',' + (y - 15) + ' C' + (x + 130) + ',' + (y - 16) + ' ' + (x + 133) + ',' + (y - 6) + ' ' + (x + 131) + ',' + (y + 6) + ' Z', '#7f9cba', { ao: 6, aoo: .45, rim: 1.4, sw: .9 }); A.line(q.inner, 'M' + (x + 64) + ',' + (y - 15) + ' q-3,10 1,19 M' + (x + 84) + ',' + (y - 14) + ' q-4,9 0,18 M' + (x + 104) + ',' + (y - 12) + ' q-3,8 1,16', A.mx('#7f9cba', 58, A.DK), 1, .6); return q; }
  function bed(g, x, y) { plBed(g, x, y); }
  function lyer(g, x, y, open) { var L = plLie(g, x, y, !open); plCover(g, x, y); return L; }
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
      if (i === 0) { var by = tl[1] + 143, bx = cx - 16, sc = .41, ch = S('g', { class: 'flat' }, G), A0 = window.Atlas, m0 = window.Walker.side(S('g', null, G), bx, by, sc, { nose: 1 }); m0({ lean: 13, head: 44, F: { h: 88, k: 92, a: 0 }, B: { h: 80, k: 80, a: 0 }, aF: { s: 28, e: 46 }, aB: { s: 20, e: 58 } }); plShut(m0.head); var hx = bx + m0.loc.hip[0] * sc, sy = by + m0.loc.hip[1] * sc + 7; A0.tube(ch, 'M' + (hx - 13) + ',' + (sy + 2) + ' L' + (hx - 21) + ',' + (sy - 50), 5, '#80603f', { cap: 'round' }); A0.tube(ch, 'M' + (hx - 11) + ',' + sy + ' L' + (hx - 14) + ',' + by, 4.4, '#80603f', { cap: 'round' }); A0.tube(ch, 'M' + (hx + 22) + ',' + sy + ' L' + (hx + 24) + ',' + by, 4.4, '#80603f', { cap: 'round' }); A0.tube(ch, 'M' + (hx - 14) + ',' + sy + ' H' + (hx + 26), 6, '#8d6b47', { cap: 'round' }); anim.z = T(G, cx + 30, cy - 16, 'Z z z', { 'font-size': 18, 'font-weight': 700, fill: 'var(--cn)' }); }
      if (i === 1) { anim.m1 = window.Walker.side(S('g', null, G), cx - 12, tl[1] + 144, .32, { nose: 1 }); T(G, cx + 40, cy - 30, '哈哈', { 'font-size': 14, 'font-weight': 700, fill: 'var(--sym)' }); }
      if (i === 2) { bed(G, cx - 66, cy + 22); lyer(G, cx - 66, cy + 22, 1); window.Atlas.solid(G, 'M' + (cx + 40) + ',' + (cy - 31) + ' q0,-3 3,-3 h16 q3,0 3,3 v13 q0,3 -3,3 h-16 q-3,0 -3,-3 Z', '#d9a93c', { ao: 5, aoo: .45, rim: 1.4, sw: .9 }); S('path', { d: 'M' + (cx + 51) + ',' + (cy - 28) + ' v5', stroke: '#4a3410', 'stroke-width': 3, 'stroke-linecap': 'round' }, G); S('path', { d: 'M' + (cx + 44) + ',' + (cy - 34) + ' C' + (cx + 44) + ',' + (cy - 48) + ' ' + (cx + 58) + ',' + (cy - 48) + ' ' + (cx + 58) + ',' + (cy - 34), fill: 'none', stroke: 'var(--sym)', 'stroke-width': 3 }, G); T(G, cx - 66, cy - 40, '醒了却动不了', { 'font-size': 12, class: 't-mut' }); }
      if (i === 3) { bed(G, cx - 66, cy + 22); lyer(G, cx - 66, cy + 22); anim.gh = S('path', { d: 'M' + (cx + 20) + ',' + (cy - 8) + ' C' + (cx + 20) + ',' + (cy - 44) + ' ' + (cx + 60) + ',' + (cy - 44) + ' ' + (cx + 60) + ',' + (cy - 8) + ' L' + (cx + 54) + ',' + (cy - 14) + ' L' + (cx + 47) + ',' + (cy - 6) + ' L' + (cx + 40) + ',' + (cy - 14) + ' L' + (cx + 33) + ',' + (cy - 6) + ' L' + (cx + 26) + ',' + (cy - 14) + ' Z', fill: '#d6dcea', stroke: '#8a94b0' }, G); T(G, cx - 66, cy - 40, '似梦非梦的鲜明幻觉', { 'font-size': 12, class: 't-mut' }); }
    });
    bullets(g, 36, 420, ['下丘脑食欲素（orexin）神经元缺失', '猝倒：大笑、激动时突然肌张力丧失，意识清楚', '治疗：首选替洛利生；莫达非尼改善嗜睡；抗抑郁药、羟丁酸钠治猝倒'], 418, 13);
    panel(490, 48, 450, 238, '快速眼动期睡眠行为障碍（RBD）', 'var(--sym)');
    var RB = S('g', null, g); bed(RB, 510, 196); var RM = plLie(RB, 510, 196, 1);
    var kick = S('path', { class: 'ico', stroke: '#6b8fb8', 'stroke-width': 9 }, RB), punch = S('path', { class: 'ico', stroke: '#6b8fb8', 'stroke-width': 7 }, RB);
    S('path', { d: 'M560,118 C548,118 544,104 556,100 C556,88 576,86 580,96 C592,90 604,100 598,110 C606,118 596,128 586,124 C580,132 564,130 560,118 Z', fill: 'var(--pan)', stroke: 'var(--line)' }, RB);
    T(RB, 576, 116, '梦境', { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' });
    bullets(g, 664, 96, ['睡眠中喊叫、拳打脚踢，动作与梦境一致', 'PSG：REM 期肌张力不消失', '常是 PD、DLB、MSA 的前驱表现', '治疗：氯硝西泮、褪黑素；移除危险物品'], 262, 13);
    panel(490, 296, 450, 236, '不宁腿综合征（RLS）', 'var(--stt)');
    var RL = S('g', null, g);
    S('path', { d: 'M520,356 C524,350 532,348 536,354 C534,346 540,340 546,344 C540,352 538,360 528,362 C524,362 520,360 520,356 Z', fill: '#e8c66a' }, RL);
    bed(RL, 510, 446); var LM = plLie(RL, 510, 446, 0);
    var rlA = S('path', { class: 'ico', stroke: 'var(--skin-edge)', 'stroke-width': 9 }, RL), rlB = S('path', { class: 'ico', stroke: 'var(--skin2)' }, RL); rlA.style.strokeWidth = rlB.style.strokeWidth = '9px'; kick.style.strokeWidth = '9px'; punch.style.strokeWidth = '7px';
    var crawl = [0, 1, 2, 3].map(function (i) { return S('path', { d: 'M' + (592 + i * 16) + ',398 q3,-5 6,0 q3,5 6,0', fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 2 }, RL); });
    T(RL, 596, 494, '夜间、静息时出现', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    bullets(g, 664, 344, ['双下肢深部难以描述的不适，强烈想活动', '活动后暂时缓解，影响入睡', '继发：缺铁（查铁蛋白）、尿毒症、妊娠', '治疗：补铁；普拉克索等多巴胺受体激动剂、加巴喷丁'], 262, 13);
    seq.tick = function (t) {
      seqIn(els, t, 200, 450);
      if (anim.z) anim.z.setAttribute('opacity', (0.4 + 0.6 * Math.abs(Math.sin(t / 700))).toFixed(2));
      if (anim.m1) { var c = ease(((t % 3200) - 1000) / 500) * (1 - ease(((t % 3200) - 2400) / 600)), d1 = 1 - c; anim.m1({ lean: 27 * c - 4 * d1, head: 42 * c - 9 * d1, F: { h: 70 * c + 3 * d1, k: 126 * c + 4 * d1, a: 0 }, B: { h: 36 * c - 3 * d1, k: 106 * c + 2 * d1, a: 0 }, aF: { s: 12 * c + 34 * d1, e: 6 * c + 78 * d1 }, aB: { s: 4 * c + 16 * d1, e: 4 * c + 66 * d1 } }); }
      if (anim.gh) anim.gh.setAttribute('opacity', (0.25 + 0.75 * Math.abs(Math.sin(t / 900))).toFixed(2));
      var k = Math.abs(Math.sin(t / 260));
      RM.pose({ lean: 5, head: 8 + 4 * k, F: { h: 16 + 46 * k, k: 18 + 34 * k, a: 0 }, B: { h: 8 + 22 * (1 - k), k: 14 + 30 * (1 - k), a: 0 }, aF: { s: 58 + 44 * k, e: 26 - 14 * k }, aB: { s: 40 + 40 * (1 - k), e: 60 - 30 * (1 - k) } });
      var w1 = Math.sin(t / 420), w2 = Math.sin(t / 420 + 2.2); LM.pose({ lean: 3, head: 9, F: { h: 40 + 9 * w1, k: 74 + 14 * w1, a: 0 }, B: { h: 47 + 9 * w2, k: 84 + 14 * w2, a: 0 }, aF: { s: 8, e: 14 }, aB: { s: -6, e: 8 } });
      crawl.forEach(function (p, i) { p.setAttribute('transform', 'translate(0,' + (Math.sin(t / 200 + i) * 3).toFixed(1) + ')'); });
    };
  }

  /* ---------- 线粒体脑肌病 ---------- */
  function rMito() {
    var g = L.root, els = [];
    title('线粒体脑肌病（MELAS）：母系遗传 + 乳酸高 + 卒中样发作');
    panel(20, 48, 450, 252, '卒中样病灶：不符合血管分布', 'var(--lesion)');
    var B = S('g', { transform: 'translate(52,70) scale(.92)' }, g);
    S('path', { d: 'M56,148 C40,92 86,30 186,24 C286,18 376,56 390,126 C398,170 368,204 312,200 C292,226 238,240 204,222 C176,236 132,232 110,206 C80,200 60,180 56,148 Z', fill: 'var(--cortex)', stroke: 'none', class: 'flat' }, B); window.Atlas.brainLat(B, { clip: B.lastChild.getAttribute('d'), k: .84, map: window.Atlas.latBox([42, 392, 20, 236]) });
    S('path', { d: 'M300,26 C290,90 300,150 330,198', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, B);
    T(B, 180, 120, '大脑中动脉区', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'halo' }); T(B, 352, 120, '大脑后', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'halo' }); T(B, 352, 136, '动脉区', { 'font-size': 12.5, 'text-anchor': 'middle', class: 'halo' });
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
    PLM.lungs(Lg, 108, 160, .62, {}); window.Atlas.solid(Lg, 'M76,146 C78,138 90,136 95,143 C100,150 96,162 87,163 C78,164 72,155 76,146 Z', '#7a2f33', { ao: 6, rim: 1.6, sw: 1.2 });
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
