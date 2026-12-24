(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, W = window.Walker;
  var ITEMS = [
    { id: 'circuit', name: '基底节环路：直接通路与间接通路', short: '基底节环路', group: '环路', cap: '直接通路“踩油门”、间接通路“踩刹车”，黑质多巴胺两头调节', tourMs: 15000 },
    { id: 'pd', name: '帕金森病：多巴胺不足，刹车太重', short: '帕金森病', group: '环路', cap: '静止性震颤、肌强直、运动迟缓、姿势平衡障碍', tourMs: 14000 },
    { id: 'hd', name: '亨廷顿病：间接通路神经元丢失', short: '亨廷顿病', group: '环路', cap: '舞蹈样动作 + 痴呆 + 精神异常；常染色体显性，CAG 重复', tourMs: 14000 },
    { id: 'hb', name: '偏侧投掷症：丘脑底核受损', short: '偏侧投掷', group: '环路', cap: '对侧肢体大幅度投掷样不自主运动，近端为重', tourMs: 13000 },
    { id: 'drugs', name: '抗帕金森药物作用点与运动并发症', short: '药物与剂末', group: '治疗', cap: '复方左旋多巴最有效；剂末现象、开-关现象、异动症', tourMs: 24000 },
    { id: 'tremor', name: '三种震颤：静止性、意向性、姿势性', short: '震颤类型', group: '鉴别', cap: '静止时抖 = 帕金森；越接近目标越抖 = 小脑；伸手平举时抖 = 特发性', tourMs: 12000 },
    { id: 'wilson', name: '肝豆状核变性（Wilson 病）', short: '肝豆状核变性', group: '鉴别', cap: '青少年 + 锥体外系症状 + 肝病 + K-F 环；铜蓝蛋白↓、尿铜↑', tourMs: 12000 },
    { id: 'plus', name: '帕金森叠加综合征与舞蹈病鉴别', short: '叠加综合征', group: '鉴别', cap: 'MSA 自主神经、PSP 垂直凝视与后跌、CBD 不对称异己手', tourMs: 10000 }
  ];
  var L = {}, seq = null;
  var D = Math.PI / 180;
  function lerp(a, b, f) { return a + (b - a) * f; }
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { return Sh.ease(cl(x)); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(g, x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, g); if (t) T(g, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size, gap) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13, width: w }) + (gap == null ? 5 : gap); }); return y; }

  /* ================= 环路 ================= */
  // 活动度 0–1；BASE 为正常
  var BASE = { ctx: .6, d1: .55, d2: .55, snc: .7, gpe: .55, stn: .5, gpi: .5, th: .55 };
  var ST = {
    pd: { v: { snc: .08, d1: .22, d2: .9, gpe: .2, stn: .92, gpi: .95, th: .14, ctx: .22 }, dead: 'snc', out: '动作太少：慢、僵、静止时抖', c: 'var(--stt)',
      steps: [[['snc'], '黑质多巴胺神经元丢失（≥50%）'], [['d1', 'd2'], 'D1 油门没人踩，D2 刹车没人松'], [['gpe', 'stn'], '苍白球外侧被压住，丘脑底核过度兴奋'], [['gpi'], '苍白球内侧过度活跃，猛踩刹车'], [['th', 'ctx'], '丘脑被压住，皮质收不到“开动”信号']],
      note: '脑深部电刺激的靶点就是过度活跃的两个核：丘脑底核、苍白球内侧（p290）' },
    hd: { v: { snc: .7, d1: .55, d2: .06, gpe: .95, stn: .12, gpi: .18, th: .95, ctx: .92 }, dead: 'd2', out: '动作太多：舞蹈样、停不下来', c: 'var(--acc)',
      steps: [[['d2'], '投射到苍白球外侧的纹状体神经元先受累'], [['gpe'], '苍白球外侧没人管，过度活跃'], [['stn'], '丘脑底核被压住'], [['gpi'], '苍白球内侧踩不动刹车'], [['th', 'ctx'], '丘脑过度兴奋 → 不自主舞蹈样动作']],
      note: '刹车断了的早期动作过多；病程晚期反而转为肌强直、运动迟缓（p299）' },
    hb: { v: { snc: .7, d1: .55, d2: .55, gpe: .55, stn: .02, gpi: .14, th: .95, ctx: .92 }, dead: 'stn', out: '右侧肢体突然甩出去', c: 'var(--acc)',
      steps: [[['stn'], '左侧丘脑底核损害'], [['gpi'], '左侧苍白球内侧失去兴奋，刹车变轻'], [['th'], '左侧丘脑放开'], [['ctx'], '左侧皮质过度兴奋 → 右侧肢体投掷']],
      note: '病灶在对侧丘脑底核；纹状体到丘脑底核的通路受损也可引起（p81）' }
  };
  // [x, y, 宽, 名称]
  var N = { ctx: [300, 88, 372, '大脑皮质（运动区）'], d1: [212, 178, 118, '纹状体 D1'], d2: [388, 178, 118, '纹状体 D2'], snc: [300, 266, 128, '黑质致密部'], gpe: [502, 266, 122, '苍白球外侧'], stn: [502, 370, 122, '丘脑底核'], gpi: [276, 446, 206, '苍白球内侧（出口）'], th: [84, 330, 92, '丘脑'] };
  // 起点, 终点, 性质, 路径
  var E = [
    ['ctx', 'd1', 'ex', 'M212,106 L212,150'], ['ctx', 'd2', 'ex', 'M388,106 L388,150'],
    ['d1', 'gpi', 'in', 'M192,198 C182,280 196,360 226,420'],
    ['d2', 'gpe', 'in', 'M438,198 C462,208 484,220 494,240'], ['gpe', 'stn', 'in', 'M502,286 L502,344'], ['stn', 'gpi', 'ex', 'M452,390 C436,420 414,440 388,445'],
    ['gpi', 'th', 'in', 'M173,446 C110,444 84,410 84,358'], ['th', 'ctx', 'ex', 'M84,308 C82,210 90,140 128,110'],
    ['snc', 'd1', 'ex', 'M266,246 L240,206'], ['snc', 'd2', 'in', 'M334,246 L358,206']
  ];
  var DIRECT = [2], INDIRECT = [3, 4, 5], DOPA = [8, 9];
  function circuitMap(g) {
    var bandD = S('path', { d: E[2][3], class: 'band', stroke: 'var(--ok)', opacity: .1 }, g);
    var bandI = S('path', { d: 'M438,198 C520,226 502,270 502,344 C500,400 440,436 388,445', class: 'band', stroke: 'var(--lesion)', opacity: .1 }, g);
    T(g, 138, 262, '直接通路', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--ok)' }); T(g, 138, 281, '= 油门', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--ok)' });
    T(g, 402, 326, '间接通路', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' }); T(g, 402, 345, '= 刹车', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    var edges = E.map(function (e) {
      var p = S('path', { d: e[3], class: 'edge ' + e[2] }, g), len = p.getTotalLength();
      var q = p.getPointAtLength(len), r = p.getPointAtLength(len - 6), an = Math.atan2(q.y - r.y, q.x - r.x) / D;
      var head = e[2] === 'ex' ? S('path', { d: 'M0,-8 L12,0 L0,8 Z', fill: 'var(--ok)', transform: 'translate(' + q.x + ',' + q.y + ') rotate(' + an + ')' }, g)
        : S('path', { d: 'M3,-10 L3,10', stroke: 'var(--lesion)', 'stroke-width': 5, 'stroke-linecap': 'round', transform: 'translate(' + q.x + ',' + q.y + ') rotate(' + an + ')' }, g);
      var dots = [0, 1, 2].map(function () { return S('circle', { r: 4.2, class: 'ed ' + e[2] }, g); });
      return { from: e[0], to: e[1], p: p, len: len, head: head, dots: dots };
    });
    T(g, 236, 230, '兴奋', { 'font-size': 12, 'text-anchor': 'end', fill: 'var(--ok)', class: 't-b halo' }); T(g, 364, 230, '抑制', { 'font-size': 12, fill: 'var(--lesion)', class: 't-b halo' });
    var nodes = {};
    Object.keys(N).forEach(function (k) {
      var n = N[k], G = S('g', null, g), h = k === 'ctx' ? 36 : 40;
      var r = S('rect', { x: n[0] - n[2] / 2, y: n[1] - h / 2, width: n[2], height: h, rx: 10, class: 'node' }, G);
      T(G, n[0], n[1] + 5, n[3], { 'font-size': 14, 'text-anchor': 'middle', class: 't-b nodeT' });
      var ring = S('rect', { x: n[0] - n[2] / 2 - 4, y: n[1] - h / 2 - 4, width: n[2] + 8, height: h + 8, rx: 13, class: 'nring', opacity: 0 }, G);
      var bx = n[0] + n[2] / 2 - 4, by = n[1] - h / 2, bd = S('g', { opacity: 0 }, G);
      var bc = S('circle', { cx: bx, cy: by, r: 11, class: 'badge' }, bd), bt = T(bd, bx, by + 5.5, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b t-w' });
      nodes[k] = { r: r, ring: ring, bd: bd, bc: bc, bt: bt, v: BASE[k] };
    });
    T(g, 36, 500, '绿箭头 = 兴奋　红横杠 = 抑制　线越粗、框越亮 = 越活跃', { 'font-size': 12.5, class: 't-mut' });
    return {
      nodes: nodes, edges: edges, bandD: bandD, bandI: bandI,
      set: function (vals) { Object.keys(nodes).forEach(function (k) { nodes[k].v = vals[k]; nodes[k].r.parentNode.style.setProperty('--a', vals[k].toFixed(3)); }); },
      flow: function (t, focus) {
        edges.forEach(function (e, i) {
          var a = nodes[e.from].v, w = 1.2 + 6 * a, o = focus ? (focus.indexOf(i) >= 0 ? 1 : .22) : .35 + .65 * a;
          e.p.setAttribute('stroke-width', w.toFixed(1)); e.p.setAttribute('opacity', (o * .62).toFixed(2)); e.head.setAttribute('opacity', o.toFixed(2));
          e.dots.forEach(function (d, j) { var ph = (t / (3000 - 1900 * a) + j / 3) % 1, q = e.p.getPointAtLength(ph * e.len); d.setAttribute('cx', q.x.toFixed(1)); d.setAttribute('cy', q.y.toFixed(1)); d.setAttribute('opacity', (o * (a < .15 ? .15 : 1)).toFixed(2)); });
        });
      }
    };
  }
  var LEG0 = { fx: -17, lift: 0 }, LEG1 = { fx: 17, lift: 0 };
  var MOVE = {
    normal: function (t, go) {
      var u = (t / 1300) % 1, s = Math.sin(u * 2 * Math.PI) * go;
      return { lean: 1.5 * s, R: { fx: -17, lift: .42 * Math.max(0, s) }, L: { fx: 17, lift: .42 * Math.max(0, -s) }, aR: { abd: 10 + 9 * Math.max(0, -s), elb: 12 + 22 * Math.max(0, -s) }, aL: { abd: 10 + 9 * Math.max(0, s), elb: 12 + 22 * Math.max(0, s) } };
    },
    hd: function (t, k) {
      function r(a, b, c) { return Math.sin(t / a) * Math.sin(t / b + c); }
      return { lean: k * (7 * r(300, 710, 0) + 3 * Math.sin(t / 170)), dx: k * 7 * r(430, 260, 1), tilt: k * 5 * r(270, 530, 2),
        R: { fx: -20 + k * 7 * r(340, 610, 1), lift: k * .3 * Math.max(0, r(240, 520, 0)) }, L: { fx: 20 + k * 7 * r(310, 570, 2), lift: k * .3 * Math.max(0, -r(260, 480, 1)) },
        aR: { abd: 12 + k * (26 + 34 * r(230, 640, 0)), elb: 14 + k * (44 + 52 * r(170, 450, 1)) }, aL: { abd: 12 + k * (26 + 34 * r(210, 590, 2)), elb: 14 + k * (44 + 52 * r(190, 410, 0)) } };
    },
    hb: function (t, k) {
      var s = Math.sin(t / 210), c = Math.cos(t / 210), p = .75 + .25 * Math.sin(t / 900);
      return { lean: k * 4 * s, R: { fx: -20 - k * 20 * Math.max(0, s) * p, lift: k * .5 * Math.max(0, s) }, L: LEG1, aR: { abd: 12 + k * p * (62 + 66 * s), elb: 12 + k * (26 + 26 * c) }, aL: { abd: 9, elb: 12 } };
    },
    pd: function (t, k) {
      var ph = t / 1150, F = W.legCycle(ph, 9, 30, 16, -4, 6), B = W.legCycle(ph + .5, 9, 30, 16, -4, 6), j = 5 * Math.sin(t / 32) * k;
      F.h += 10 * k; B.h += 10 * k; F.k += 14 * k; B.k += 14 * k;
      return { lean: 3 + 20 * k, head: 8 * k, F: F, B: B, aF: { s: 6 + 6 * k, e: 12 + 48 * k + j }, aB: { s: 2 + 6 * k, e: 12 + 46 * k - j } };
    }
  };
  function rCircuit(id) {
    var g = L.root, P = ST[id], base = id === 'circuit';
    title(base ? '基底节环路：两条路，一脚油门、一脚刹车' : id === 'pd' ? '帕金森病：黑质一坏，油门松了、刹车踩死' : id === 'hd' ? '亨廷顿病：间接通路先坏，刹车失灵' : '偏侧投掷症：丘脑底核坏了，一侧刹车突然没了');
    panel(g, 20, 50, 566, 480); var M = circuitMap(g); M.set(BASE);
    panel(g, 600, 50, 340, 480);
    var gy = id === 'pd' ? 322 : 326;
    S('line', { x1: 620, y1: gy, x2: 920, y2: gy, class: 'gnd' }, g);
    var man = id === 'pd' ? W.side(g, 736, gy, .69, { nose: 1 }) : W.front(g, 770, gy, .74), fl = null;
    if (id === 'hb') { fl = S('path', { d: 'M690,150 C676,176 670,206 676,236 M676,142 C660,172 653,208 660,244', class: 'fling', opacity: 0 }, g); }
    var lab = T(g, 770, 78, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b', fill: base ? 'var(--ok)' : P.c });
    var tags = S('g', { opacity: 0 }, g);
    ({
      pd: [['面具脸', 832, 112, 796, 118], ['躯干前倾屈曲', 616, 158, 0, 0], ['搓丸样震颤', 832, 190, 812, 188], ['静止时 4–6 Hz', 832, 207, 0, 0], ['小步、越走越快', 806, 306, 782, 314]],
      hd: [['挤眉弄眼', 846, 112, 0, 0], ['噘嘴伸舌', 846, 129, 0, 0], ['耸肩转颈', 616, 126, 0, 0], ['手指像弹琴', 616, 268, 0, 0]],
      hb: [['左侧不受影响', 838, 216, 812, 206], ['近端重、幅度大', 612, 272, 0, 0]]
    }[id] || []).forEach(function (r) { T(tags, r[1], r[2], r[0], { 'font-size': 12.5, class: 't-b' }); if (r[3]) S('line', { x1: r[3], y1: r[4], x2: r[1] - 4, y2: r[2] - 4, class: 'lead' }, tags); });
    // 丘脑 → 皮质 兴奋量表
    T(g, 616, 352, '丘脑 → 皮质', { 'font-size': 12.5, class: 't-mut' });
    var mt = S('rect', { x: 696, y: 341, width: 90, height: 14, rx: 7, fill: 'var(--ok)' }, g); S('rect', { x: 696, y: 341, width: 226, height: 14, rx: 7, class: 'bar' }, g);
    S('line', { x1: 696 + 226 * BASE.th, y1: 337, x2: 696 + 226 * BASE.th, y2: 359, stroke: 'var(--ink)', 'stroke-width': 1.5 }, g); T(g, 696 + 226 * BASE.th, 372, '正常', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' });
    var list = base ? [['ok', '直接通路：两道抑制相抵，丘脑放开 → 动'], ['lesion', '间接通路：丘脑底核加压，丘脑被按住 → 停'], ['', '多巴胺：兴奋 D1、抑制 D2，两头都助动']] : P.steps;
    var rows = list.map(function (r, i) {
      var y = 396 + i * 25, G = S('g', { opacity: .35 }, g), c = S('circle', { cx: 626, cy: y - 4.5, r: 9.5, class: 'stepc' }, G), n = T(G, 626, y, String(i + 1), { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' });
      T(G, 642, y, r[1], { 'font-size': 13 }); return { G: G, c: c, n: n };
    });
    if (base) {
      T(g, 616, 476, '坏在哪，动成什么样（p8）', { 'font-size': 13, class: 't-b', fill: 'var(--acc)' });
      T(g, 616, 496, '新纹状体 → 张力低、动作多（舞蹈、投掷）', { 'font-size': 12.5 }); T(g, 616, 515, '旧纹状体、黑质 → 张力高、动作少（帕金森）', { 'font-size': 12.5 });
    } else Sh.block(g, 36, 520, P.note, { size: 12.5, width: 540, attrs: { fill: 'var(--acc)', class: 't-b' } });
    function mark(i) { rows.forEach(function (r, k) { r.G.setAttribute('opacity', k <= i ? 1 : .35); r.c.setAttribute('style', k === i ? 'fill:var(--acc);stroke:var(--acc)' : ''); r.n.setAttribute('class', 't-b' + (k === i ? ' t-w' : '')); }); }
    if (base) {
      var PH = [[DIRECT.concat([0, 6, 7]), '走！'], [INDIRECT.concat([1, 6]), '停'], [DOPA, '走得更顺']];
      seq.tick = function (t) {
        var c = t % 15000, p = c < 5000 ? 0 : c < 10000 ? 1 : 2, u = c % 5000, k = ease(u / 900), v = {}, tgt = [{ d1: .95, gpi: .15, th: .95, ctx: .8 }, { d2: .95, gpe: .15, stn: .95, gpi: .95, th: .12, ctx: .3 }, { snc: .95, d1: .8, d2: .25, gpe: .75, stn: .3, gpi: .25, th: .85, ctx: .8 }][p];
        Object.keys(BASE).forEach(function (n) { v[n] = lerp(BASE[n], tgt[n] == null ? BASE[n] : tgt[n], k); });
        M.set(v); M.flow(t, PH[p][0]); M.bandD.setAttribute('opacity', p === 0 ? .2 : .06); M.bandI.setAttribute('opacity', p === 1 ? .2 : .06);
        lab.textContent = PH[p][1]; lab.setAttribute('fill', p === 1 ? 'var(--lesion)' : 'var(--ok)'); mt.setAttribute('width', (226 * v.th).toFixed(1));
        rows.forEach(function (r, i) { r.G.setAttribute('opacity', i === p ? 1 : .45); r.c.setAttribute('style', i === p ? 'fill:var(--acc);stroke:var(--acc)' : ''); r.n.setAttribute('class', 't-b' + (i === p ? ' t-w' : '')); });
        man(MOVE.normal(t, p === 1 ? 1 - k : p === 0 ? k : 1));
      };
      return;
    }
    var GAP = 1300, T0 = 700, END = T0 + GAP * P.steps.length;
    seq.tick = function (t) {
      var c = t % 18000, v = {}, cur = -1;
      Object.keys(BASE).forEach(function (n) { v[n] = BASE[n]; });
      P.steps.forEach(function (s, i) {
        var f = ease((c - T0 - i * GAP) / 700); if (f > 0) cur = i;
        s[0].forEach(function (n) {
          v[n] = lerp(BASE[n], P.v[n], f); var o = M.nodes[n], up = P.v[n] > BASE[n];
          o.bd.setAttribute('opacity', f); o.bc.setAttribute('fill', up || n === P.dead ? 'var(--lesion)' : '#3f7fd0'); o.bt.textContent = n === P.dead ? '✕' : up ? '↑' : '↓';
          if (n === P.dead) o.r.setAttribute('class', 'node' + (f > .3 ? ' dead' : ''));
        });
      });
      Object.keys(M.nodes).forEach(function (n) { var on = cur >= 0 && c < END + 400 && P.steps[cur][0].indexOf(n) >= 0; M.nodes[n].ring.setAttribute('opacity', on ? .5 + .5 * Math.sin(t / 130) : 0); });
      M.set(v); M.flow(t); mark(cur);
      var k = ease((c - END + 700) / 900); lab.textContent = k < .3 ? '正常' : P.out; lab.setAttribute('fill', k < .3 ? 'var(--ok)' : P.c); tags.setAttribute('opacity', k); mt.setAttribute('width', (226 * v.th).toFixed(1)); mt.setAttribute('fill', k > .3 ? P.c : 'var(--ok)');
      man(MOVE[id](t, k)); if (fl) fl.setAttribute('opacity', k * (.4 + .4 * Math.sin(t / 210)));
    };
  }

  /* ================= 药物 ================= */
  function num(g, x, y, n, c) { S('circle', { cx: x, cy: y, r: 10, fill: c || 'var(--acc)', class: 'badge' }, g); T(g, x, y + 4.5, String(n), { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b t-w' }); }
  function cross(g, x, y) { S('path', { d: 'M' + (x - 7) + ',' + (y - 7) + ' l14,14 M' + (x + 7) + ',' + (y - 7) + ' l-14,14', class: 'block' }, g); }
  function arrow(g, d, c) { var p = S('path', { d: d, class: 'path' }, g); if (c) p.setAttribute('style', 'stroke:' + c); var len = p.getTotalLength(), q = p.getPointAtLength(len), r = p.getPointAtLength(len - 4); S('path', { d: 'M-2,-5 L7,0 L-2,5 Z', fill: c || 'var(--mut)', transform: 'translate(' + q.x + ',' + q.y + ') rotate(' + Math.atan2(q.y - r.y, q.x - r.x) / D + ')' }, g); return p; }
  var DR = [
    ['复方左旋多巴', '补原料，最基本、最有效', 'var(--ok)'], ['DR 激动剂', '普拉克索、罗匹尼罗；早发者首选，异动症少', 'var(--stt)'], ['MAO-B 抑制剂', '司来吉兰、雷沙吉兰；司来吉兰不在晚上吃', 'var(--cn)'],
    ['COMT 抑制剂', '恩他卡朋须与左旋多巴同服，单用无效', 'var(--sym)'], ['苯海索', '年轻、震颤明显者；青光眼、前列腺肥大禁用', 'var(--cb)'], ['金刚烷胺', '改善少动、强直、震颤，对异动症有效', 'var(--ok)']
  ];
  var CV = [
    ['蜜月期', '浓度波动都在治疗窗里 → 平稳', '尽量小剂量起步、剂量滴定'],
    ['剂末现象', '药效缩短，下次服药前就加重（可预测）', '加次数或剂量、缓释剂，加 MAO-B / COMT 抑制剂'],
    ['剂峰异动症', '服药后 1～2 小时舞蹈样动作', '减少左旋多巴单次量，加金刚烷胺'],
    ['开-关现象', '突然缓解与突然加重交替，难预测', 'DR 激动剂、持续给药泵、脑深部电刺激']
  ];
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
  function rDrugs() {
    var g = L.root; title('抗帕金森药：每一种卡在多巴胺的哪一步');
    panel(g, 20, 50, 470, 480);
    // 血液
    S('rect', { x: 34, y: 62, width: 442, height: 92, rx: 10, class: 'blood' }, g); T(g, 46, 82, '血液（外周）', { 'font-size': 13, class: 't-b' });
    S('rect', { x: 46, y: 98, width: 92, height: 34, rx: 17, class: 'ldopa' }, g); T(g, 92, 120, '左旋多巴', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b t-w' });
    arrow(g, 'M140,106 L288,94'); arrow(g, 'M140,124 L288,134'); T(g, 300, 98, '外周多巴胺：恶心、低血压', { 'font-size': 12.5 }); T(g, 300, 139, '被 COMT 代谢掉', { 'font-size': 12.5 });
    cross(g, 214, 100); cross(g, 214, 129); T(g, 176, 84, '苄丝肼、卡比多巴', { 'font-size': 12, fill: 'var(--lesion)', class: 't-b' }); T(g, 208, 149, '恩他卡朋', { 'font-size': 12, fill: 'var(--lesion)', class: 't-b' }); num(g, 194, 145, 4, DR[3][2]); num(g, 56, 138, 1, DR[0][2]);
    S('line', { x1: 34, y1: 168, x2: 476, y2: 168, class: 'bbb' }, g); T(g, 470, 184, '血脑屏障', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    // 末梢（有体积的胞质）
    plTerminal(g, 'M52,190 L330,190 C356,190 364,214 362,250 C360,300 340,322 300,322 L82,322 C46,322 36,300 36,262 C36,224 36,190 52,190 Z', { ao: 30, mito: [[330, 212, 30]] });
    T(g, 214, 210, '黑质多巴胺能末梢', { 'font-size': 13, class: 't-b' });
    arrow(g, 'M92,134 L92,206', 'var(--ok)'); S('rect', { x: 56, y: 216, width: 74, height: 28, rx: 14, class: 'ldopa' }, g); T(g, 93, 235, '左旋多巴', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b t-w' });
    arrow(g, 'M132,230 L168,240'); S('circle', { cx: 196, cy: 248, r: 21, class: 'da' }, g); T(g, 196, 253, 'DA', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: '#3a2600' });
    arrow(g, 'M218,246 L286,238'); T(g, 296, 243, '降解', { 'font-size': 12.5 }); cross(g, 250, 242); num(g, 250, 266, 3, DR[2][2]);
    var ves = [[92, 290], [130, 300], [168, 296], [206, 302], [244, 296]].map(function (p) { var G = S('g', null, g); plVesicle(G, p[0], p[1], 12, 'color-mix(in srgb,var(--cortex) 60%,var(--pan))'); [[-4, -3], [4, -3], [0, 4]].forEach(function (q) { S('circle', { cx: p[0] + q[0], cy: p[1] + q[1], r: 3, class: 'da' }, G); }); return G; });
    num(g, 300, 302, 6, DR[5][2]); T(g, 314, 292, '促释放', { 'font-size': 12, class: 't-b' });
    seq.da = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function () { return S('circle', { r: 4.2, class: 'da' }, g); });
    // 突触后
    plTerminal(g, 'M40,404 C40,392 60,388 90,388 L330,388 C356,388 366,398 366,414 L366,498 C366,510 356,518 340,518 L66,518 C48,518 40,510 40,498 Z', { c: 'color-mix(in srgb,var(--gm) 66%,var(--pan))', ao: 28, mito: [[324, 494, -18]] }); T(g, 52, 508, '纹状体神经元', { 'font-size': 13, class: 't-b' });
    [100, 170, 240].forEach(function (x) { S('path', { d: 'M' + (x - 13) + ',378 L' + (x - 13) + ',396 Q' + x + ',406 ' + (x + 13) + ',396 L' + (x + 13) + ',378', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g); });
    T(g, 170, 428, '多巴胺受体（DR）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' }); num(g, 100, 428, 2, DR[1][2]); T(g, 52, 456, 'DR 激动剂直接激动受体，不靠残存的神经元', { 'font-size': 12.5 });
    // 胆碱能
    S('path', { d: 'M386,330 L466,330 L466,384 L426,396 L386,384 Z', class: 'ach' }, g); T(g, 426, 352, '胆碱能', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' }); T(g, 426, 369, '神经元', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' });
    arrow(g, 'M424,398 C420,428 404,440 374,444', 'var(--cb)'); cross(g, 412, 424); num(g, 442, 424, 5, DR[4][2]); Sh.block(g, 376, 474, '多巴胺少了，乙酰胆碱相对过强 → 震颤', { size: 12.5, width: 104 });
    // 右：六类药
    panel(g, 504, 50, 436, 252, '六类药，各记一句', 'var(--ink)');
    DR.forEach(function (r, i) { var y = 100 + i * 34; num(g, 526, y - 4, i + 1, r[2]); T(g, 544, y, r[0], { 'font-size': 13.5, class: 't-b' }); T(g, 652, y, r[1], { 'font-size': 12.5, class: 't-mut' }); });
    // 右下：浓度曲线
    panel(g, 504, 312, 436, 218); var tabs = CV.map(function (c, i) { var x = 516 + i * 105, G = S('g', { style: 'cursor:pointer' }, g), r = S('rect', { x: x, y: 322, width: 99, height: 24, rx: 12, class: 'phase' }, G), t = T(G, x + 49.5, 339, c[0], { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' }); G.addEventListener('click', function () { seq.pin = i; }); return { r: r, t: t }; });
    var X0 = 520, XW = 404, YB = 470, win = S('rect', { x: X0, width: XW, class: 'win' }, g), hi = S('line', { x1: X0, x2: X0 + XW, class: 'thr' }, g), lo = S('line', { x1: X0, x2: X0 + XW, class: 'thr' }, g);
    S('line', { x1: X0, y1: YB, x2: X0 + XW, y2: YB, class: 'ax' }, g); var cv = S('path', { class: 'pk' }, g), dot = S('circle', { r: 5, fill: 'var(--stt)' }, g), hot = S('path', { fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    var hiT = T(g, X0 + XW, 0, '过高：异动', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' }), loT = T(g, X0 + XW, 0, '过低：关期', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
    var l1 = T(g, 520, 494, '', { 'font-size': 13, class: 't-b' }), l2 = T(g, 520, 515, '', { 'font-size': 12.5, class: 't-mut' });
    function conc(k, x) {   // x: 0–3 次服药
      if (k === 3) { var s = Math.sin(x * 7.3) + Math.sin(x * 11.9 + 1) * .7; return s > .1 ? .82 : s < -.25 ? .14 : .14 + (.68) * (s + .25) / .35; }
      var u = x % 1, c = Math.pow(u * 6, 1.15) * Math.exp(-u * (k === 0 ? 3.6 : 6.2)) * (k === 0 ? 1.12 : 2.0) + (k === 0 ? .2 : 0); return Math.min(1, c * (k === 1 ? .78 : k === 2 ? 1.08 : .8));
    }
    var state = -1, geo = [[.92, .16], [.86, .34], [.62, .24], [.7, .34]];
    function yy(v) { return YB - v * 104; }
    function drawState(k) {
      state = k; var d = '', h = '', pen = false;
      for (var i = 0; i <= XW; i += 2) { var c = conc(k, i / XW * 3); d += (i ? ' L' : 'M') + (X0 + i) + ',' + yy(c).toFixed(1); var bad = k === 1 ? c < geo[1][1] && i > 30 : k === 2 ? c > geo[2][0] : k === 3 ? (c < geo[3][1] || c > geo[3][0]) : false; if (bad) { h += (pen ? ' L' : ' M') + (X0 + i) + ',' + yy(c).toFixed(1); pen = true; } else pen = false; }
      cv.setAttribute('d', d); hot.setAttribute('d', h || 'M0,0'); hot.setAttribute('opacity', h ? 1 : 0);
      win.setAttribute('y', yy(geo[k][0])); win.setAttribute('height', yy(geo[k][1]) - yy(geo[k][0])); hi.setAttribute('y1', yy(geo[k][0])); hi.setAttribute('y2', yy(geo[k][0])); lo.setAttribute('y1', yy(geo[k][1])); lo.setAttribute('y2', yy(geo[k][1]));
      hiT.setAttribute('y', yy(geo[k][0]) - 4); loT.setAttribute('y', yy(geo[k][1]) + 13);
      l1.textContent = CV[k][1]; l1.setAttribute('fill', k ? 'var(--lesion)' : 'var(--ok)'); l2.textContent = (k ? '处理：' : '原则：') + CV[k][2];
      tabs.forEach(function (o, i) { o.r.setAttribute('class', 'phase' + (i === k ? ' on' : '')); o.t.setAttribute('class', 't-b' + (i === k ? ' t-w' : '')); });
    }
    seq.tick = function (t) {
      var k = seq.pin != null ? seq.pin : Math.floor((t % 24000) / 6000); if (k !== state) drawState(k);
      var x = (t % 6000) / 6000; dot.setAttribute('cx', (X0 + x * XW).toFixed(1)); dot.setAttribute('cy', yy(conc(k, x * 3)).toFixed(1));
      seq.da.forEach(function (c, i) { var p = (t / 2600 + i / 9) % 1, x0 = [100, 170, 240][i % 3] + 14 * Math.sin(i * 2.1); c.setAttribute('cx', (x0 + (1 - p) * 10 * Math.sin(i + t / 300)).toFixed(1)); c.setAttribute('cy', (326 + 62 * p).toFixed(1)); c.setAttribute('opacity', p > .9 ? (1 - p) * 10 : 1); });
      ves.forEach(function (v, i) { v.setAttribute('transform', 'translate(0,' + (2 * Math.sin(t / 500 + i)).toFixed(1) + ')'); });
    };
  }

  /* ================= 震颤 ================= */
  var TR = [
    { t: '静止性震颤', s: '帕金森病', c: 'var(--stt)', a: function (p) { return p.k === 0 ? 5 : .5; }, w: 32, kp: ['肢体静止时出现，4–6 Hz 搓丸样', '一动就减轻，紧张时加剧，入睡后消失'] },
    { t: '姿势性震颤', s: '特发性震颤', c: 'var(--sym)', a: function (p) { return p.k === 0 ? 0 : p.k === 1 ? 4.5 : 3.6; }, w: 20, kp: ['保持姿势时出现，动作时也抖；4–12 Hz', '约半数有家族史，饮酒后减轻；普萘洛尔'] },
    { t: '意向性震颤', s: '小脑病变', c: 'var(--cb)', a: function (p) { return p.k === 0 ? 0 : p.k === 1 ? .6 : 1 + 13 * p.near * p.near; }, w: 55, kp: ['越接近目标越抖，伴辨距不良', '丘脑、红核病变也可出现'] }
  ];
  function rTremor() {
    var g = L.root; title('同一套动作让三个人做：看他在哪一步抖');
    var PH = ['① 手放腿上休息', '② 双手平举', '③ 指鼻'], ph = PH.map(function (s, i) { var x = 446 + i * 128, G = S('g', null, g), r = S('rect', { x: x, y: 16, width: 122, height: 26, rx: 13, class: 'phase' }, G); return { r: r, t: T(G, x + 61, 34, s, { 'font-size': 13, 'text-anchor': 'middle', class: 't-b' }) }; });
    var CYC = 12000, LU = 54, LA = 50;
    function phase(t) {
      var c = t % CYC; if (c < 3600) return { k: 0, near: 0, f: 0 };
      if (c < 4400) return { k: 1, near: 0, f: 0, up: ease((c - 3600) / 800) };
      if (c < 7600) return { k: 1, near: 0, f: 0, up: 1 };
      if (c < 11200) return { k: 2, near: ease((c - 7600) / 2600), up: 1 };
      return { k: 2, near: 1, up: 1, back: ease((c - 11200) / 800) };
    }
    function hand(p) {  // 相对肩部
      var rest = [40, 88], pos = [100, 2], nose = [33, -21], q;
      if (p.k === 0) q = rest; else if (p.k === 1) q = [lerp(rest[0], pos[0], p.up), lerp(rest[1], pos[1], p.up)];
      else q = [lerp(pos[0], nose[0], p.near), lerp(pos[1], nose[1], p.near) + 18 * Math.sin(Math.PI * p.near)];
      if (p.back) q = [lerp(nose[0], rest[0], p.back) + 40 * Math.sin(Math.PI * p.back), lerp(nose[1], rest[1], p.back)];
      return q;
    }
    function ik(q) { var d = Math.max(6, Math.min(LU + LA - .5, Math.hypot(q[0], q[1]))), e = Math.acos(Math.max(-1, Math.min(1, (d * d - LU * LU - LA * LA) / (2 * LU * LA)))), phi = Math.atan2(q[0], q[1]); return { s: (phi - Math.atan2(LA * Math.sin(e), LU + LA * Math.cos(e))) / D, e: e / D }; }
    var cols = TR.map(function (r, i) {
      var x = 20 + i * 310, G = S('g', null, g); panel(G, x, 54, 300, 476);
      T(G, x + 16, 80, r.t, { 'font-size': 17, class: 't-b', fill: r.c }); T(G, x + 284, 80, r.s, { 'font-size': 14, 'text-anchor': 'end', class: 't-b' });
      var gx = x + 112, gy = 350, s = .98;
      S('path', { d: 'M' + (gx - 34) + ',' + (gy - 178) + ' L' + (gx - 32) + ',' + (gy - 73) + ' L' + (gx + 40) + ',' + (gy - 73) + ' M' + (gx - 32) + ',' + (gy - 73) + ' L' + (gx - 32) + ',' + (gy - 3) + ' M' + (gx + 38) + ',' + (gy - 73) + ' L' + (gx + 38) + ',' + (gy - 3), class: 'chair' }, G);
      S('line', { x1: x + 14, y1: gy, x2: x + 286, y2: gy, class: 'gnd' }, G);
      var man = W.side(G, gx, gy, s, { nose: 1 });
      var hit = S('g', { opacity: 0 }, G), hx = [0, 0], w1 = S('path', { class: 'fling' }, hit), w2 = S('path', { class: 'fling' }, hit);
      // 波形
      var tx = x + 16, tw = 268, my = 396, d = 'M' + tx + ',' + my;
      [[0, 3600, '休息'], [3600, 7600, '平举'], [7600, 12000, '指鼻']].forEach(function (z, k) { S('rect', { x: tx + z[0] / CYC * tw, y: 366, width: (z[1] - z[0]) / CYC * tw, height: 60, fill: r.c, 'fill-opacity': k % 2 ? .05 : .11 }, G); T(G, tx + (z[0] + z[1]) / 2 / CYC * tw, 440, z[2], { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); });
      for (var k = 0; k <= tw * 2; k++) { var tt = Math.min(CYC - 1, k / (tw * 2) * CYC), p = phase(tt), A = r.a(p) * (p.back ? 1 - p.back : 1); d += ' L' + (tx + k / 2).toFixed(1) + ',' + (my + Math.min(26, A * 4.4) * Math.sin(tt / (r.w * 1.15))).toFixed(1); }
      S('path', { d: d, class: 'trace', stroke: r.c }, G); var cur = S('line', { y1: 364, y2: 428, class: 'cursor' }, G);
      bullets(G, x + 16, 466, r.kp, 274, 13, 4);
      return { man: man, r: r, cur: cur, tx: tx, tw: tw, hit: hit, w1: w1, w2: w2, gx: gx, gy: gy, s: s, hx: hx };
    });
    seq.tick = function (t) {
      var p = phase(t), q = hand(p), LG = { h: 86, k: 86, a: 0 }, LB = { h: 82, k: 84, a: 0 }, lean = 2, u = (t % CYC) / CYC;
      ph.forEach(function (o, i) { o.r.setAttribute('class', 'phase' + (i === p.k ? ' on' : '')); o.t.setAttribute('class', 't-b' + (i === p.k ? ' t-w' : '')); });
      cols.forEach(function (o) {
        var A = o.r.a(p) * (p.back ? 1 - p.back : 1), ph1 = Math.sin(t / o.r.w), ph2 = Math.cos(t / o.r.w * 1.07);
        var h = [q[0] + (p.k === 0 ? A * .8 * ph1 : p.k === 2 ? A * .7 * ph2 : 0), q[1] + A * (p.k === 0 ? .35 : 1) * ph1], a = ik([h[0] - 0, h[1]]), b = p.k === 1 ? ik([h[0] - 4, h[1] + 9]) : ik([34, 86]);
        a.s -= 0; o.man({ lean: lean, head: 2, F: LG, B: LB, aF: a, aB: b });
        o.cur.setAttribute('x1', (o.tx + u * o.tw).toFixed(1)); o.cur.setAttribute('x2', (o.tx + u * o.tw).toFixed(1));
        // 抖动标记：手旁弧线
        var sh = [108 * Math.sin(lean * D), -(108 * Math.cos(lean * D)) - 94], X = o.gx + (sh[0] + h[0]) * o.s, Y = o.gy + (sh[1] + h[1]) * o.s, m = A > 2 ? 1 : 0;
        o.hit.setAttribute('opacity', m); if (m) { o.w1.setAttribute('d', 'M' + (X + 14).toFixed(1) + ',' + (Y - 14).toFixed(1) + ' q8,14 0,28'); o.w2.setAttribute('d', 'M' + (X + 21).toFixed(1) + ',' + (Y - 18).toFixed(1) + ' q10,18 0,36'); }
      });
    };
  }

  /* ================= Wilson ================= */
  function rWilson() {
    var g = L.root; title('肝豆状核变性：ATP7B 坏了，铜排不出去，沉到四处');
    panel(g, 20, 50, 292, 480);
    var bx = 48, by = 88, bs = .92, b = window.Body.create(g, { x: bx, y: by, s: bs });
    [].slice.call(b.g.querySelectorAll('text')).forEach(function (e) { if (/^[左右]$/.test(e.textContent)) e.remove(); });
    function P(x, y) { return [bx + x * bs, by + y * bs]; }
    var O = S('g', { transform: 'translate(' + bx + ',' + by + ') scale(' + bs + ')' }, g);
    S('path', { d: 'M84,196 C100,186 138,186 152,196 C150,206 134,210 118,216 C104,224 90,226 84,216 Z', class: 'organ' }, O);
    S('path', { d: 'M94,232 C86,232 84,246 88,256 C92,264 101,262 101,254 C96,250 98,242 101,240 C101,234 98,232 94,232 Z M146,232 C154,232 156,246 152,256 C148,264 139,262 139,254 C144,250 142,242 139,240 C139,234 142,232 146,232 Z', class: 'kid' }, O);
    S('path', { d: 'M120,8 C100,6 86,18 88,32 C92,41 106,42 120,42 C134,42 148,41 152,32 C154,18 140,6 120,8 Z', fill: 'var(--gm)', stroke: 'var(--edge)', 'stroke-width': 1.2 }, O); S('path', { d: 'M120,9 L120,41 M97,20 q6,4 2,10 M143,20 q-6,4 -2,10', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1 }, O);
    S('path', { d: 'M107,20 q9,2 7,14 q-9,0 -10,-7 Z M133,20 q-9,2 -7,14 q9,0 10,-7 Z', class: 'len' }, O);
    ['104', '136'].forEach(function (x) { S('circle', { cx: x, cy: 51, r: 5.4, fill: 'none', stroke: '#c9812f', 'stroke-width': 2.2 }, O); });
    [['脑（豆状核）', 166, 18, 14, 136, 26], ['角膜', 176, 60, 0, 142, 52], ['肝', 26, 190, 0, 84, 204], ['肾', 222, 236, 0, 153, 248]].forEach(function (r) { var a = P(r[4], r[5]), c = P(r[1], r[2]); S('line', { x1: a[0], y1: a[1], x2: c[0], y2: c[1], class: 'lead' }, g); T(g, c[0] + (r[1] < 100 ? -4 : 4), c[1] + 5, r[0], { 'font-size': 14.5, class: 't-b', 'text-anchor': r[1] < 100 ? 'end' : 'start', fill: '#c9812f' }); });
    var LP = P(116, 206), RT = [[P(109, 28), 0], [P(131, 28), 0], [P(104, 51), 0], [P(136, 51), 0], [P(94, 246), 0], [P(147, 246), 0]];
    seq.cu = []; for (var i = 0; i < 24; i++) seq.cu.push({ e: S('circle', { r: 3.4, class: 'cu', opacity: 0 }, g), to: RT[i % 6][0], d: i / 24, j: (i * 37 % 11 - 5) });
    T(g, 36, 78, '橙色小点 = 从肝溢出的铜', { 'font-size': 12.5, class: 't-mut' });
    // 中：四处表现
    var C = [['肝（多见 10–13 岁起病）', '急性或暴发性肝衰竭、慢性肝病、肝硬化、脾大'], ['脑（多见 10–30 岁起病）', '肌张力障碍、构音障碍；震颤多为姿势性或动作性，静止性少见；精神行为异常。MRI 壳核、尾状核头、丘脑、脑干对称 T2 高信号'], ['角膜', 'K-F 环：边缘绿褐色或金褐色；7 岁以下一般查不到'], ['肾等', '肾损害、骨关节病；女性月经失调、反复流产']], y = 50, H = [80, 134, 80, 80];
    C.forEach(function (c, i) { S('rect', { x: 326, y: y, width: 288, height: H[i], rx: 12, class: 'pc' }, g); T(g, 342, y + 26, c[0], { 'font-size': 14.5, class: 't-b', fill: '#c9812f' }); Sh.block(g, 342, y + 48, c[1], { size: 13, width: 262 }); y += H[i] + 10; });
    S('rect', { x: 326, y: y, width: 288, height: 66, rx: 12, class: 'pc' }, g); Sh.block(g, 342, y + 24, '13 号染色体 ATP7B，常染色体隐性；青少年锥体外系症状都要查铜', { size: 13, width: 262, attrs: { class: 't-b', fill: 'var(--acc)' } });
    // 右：角膜 + 化验
    panel(g, 628, 50, 312, 480, 'K-F 环', '#c9812f');
    S('ellipse', { cx: 784, cy: 142, rx: 126, ry: 62, class: 'scl' }, g); var cp = S('clipPath', { id: 'wclip' }, g); S('ellipse', { cx: 784, cy: 142, rx: 126, ry: 62 }, cp);
    var eg = S('g', { 'clip-path': 'url(#wclip)' }, g); S('circle', { cx: 784, cy: 142, r: 56, fill: '#5b6e86' }, eg); for (var k = 0; k < 36; k++) { var an = k * 10 * D; S('line', { x1: 784 + 22 * Math.cos(an), y1: 142 + 22 * Math.sin(an), x2: 784 + 50 * Math.cos(an), y2: 142 + 50 * Math.sin(an), stroke: '#7f93ab', 'stroke-width': 1, opacity: .6 }, eg); }
    S('circle', { cx: 784, cy: 142, r: 20, fill: '#0b0b0b' }, eg); S('circle', { cx: 777, cy: 134, r: 5, fill: '#fff', opacity: .8 }, eg); var kf = S('circle', { cx: 784, cy: 142, r: 52, class: 'kfr' }, eg);
    T(g, 924, 218, '角膜边缘一圈，裂隙灯可见', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    function lab(y, name, max, cut, unit, lowBad, marks) {
      T(g, 644, y, name, { 'font-size': 14, class: 't-b' }); var x0 = 644, w = 280, xc = x0 + w * cut / max;
      S('rect', { x: x0, y: y + 10, width: xc - x0, height: 14, fill: lowBad ? 'var(--lesion)' : 'var(--ok)', 'fill-opacity': .35 }, g); S('rect', { x: xc, y: y + 10, width: x0 + w - xc, height: 14, fill: lowBad ? 'var(--ok)' : 'var(--lesion)', 'fill-opacity': .35 }, g);
      T(g, lowBad ? x0 + 4 : x0 + w - 4, y + 21.5, '患者', { 'font-size': 12, 'text-anchor': lowBad ? 'start' : 'end', class: 't-b' }); T(g, lowBad ? x0 + w - 4 : x0 + 4, y + 21.5, '正常', { 'font-size': 12, 'text-anchor': lowBad ? 'end' : 'start', class: 't-b' });
      marks.forEach(function (m) { var x = x0 + w * m[0] / max; S('line', { x1: x, y1: y + 8, x2: x, y2: y + 28, stroke: 'var(--ink)', 'stroke-width': 1.4 }, g); T(g, x, y + 41, m[1], { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); });
    }
    lab(246, '血清铜蓝蛋白（mg/L）', 500, 200, '', true, [[80, '80'], [200, '200'], [496, '500']]);
    T(g, 924, 246, '<80 是强烈证据', { 'font-size': 12.5, 'text-anchor': 'end', fill: 'var(--lesion)', class: 't-b' });
    lab(312, '24 小时尿铜（μg）', 200, 100, '', false, [[100, '100']]); T(g, 924, 312, '≥100', { 'font-size': 12.5, 'text-anchor': 'end', fill: 'var(--lesion)', class: 't-b' });
    T(g, 644, 382, '治疗：越早越好，终身治疗', { 'font-size': 14, class: 't-b', fill: 'var(--acc)' });
    bullets(g, 644, 404, ['低铜饮食；锌剂阻止吸收（症状前、维持期）', 'D-青霉胺最常用：先做青霉素皮试，补维生素 B₆；神经症状加重立即停用', '二巯丙磺酸钠、二巯丁二酸、曲恩汀', '暴发性肝衰竭、络合剂无效 → 肝移植'], 288, 12.5, 2);
    seq.tick = function (t) {
      var f = ease((t % 12000) / 6000); kf.setAttribute('stroke-width', (1 + 9 * f).toFixed(1)); kf.setAttribute('opacity', (.15 + .85 * f).toFixed(2));
      seq.cu.forEach(function (o) { var p = (t / 4200 + o.d) % 1, x = lerp(LP[0], o.to[0], p) + o.j * Math.sin(Math.PI * p) * 1.6, yv = lerp(LP[1], o.to[1], p); o.e.setAttribute('cx', x.toFixed(1)); o.e.setAttribute('cy', yv.toFixed(1)); o.e.setAttribute('opacity', p < .08 ? p * 12 : p > .92 ? (1 - p) * 12 : 1); });
    };
  }

  /* ================= 叠加综合征与舞蹈病 ================= */
  function mriBox(g, x, y, w, h) { S('rect', { x: x, y: y, width: w, height: h, rx: 8, class: 'mri' }, g); return S('g', { transform: 'translate(' + (x + w / 2) + ',' + (y + h / 2) + ')' }, g); }
  function pons(G, x, bad) {   // 轴位脑桥 + 小脑
    var A = S('g', { transform: 'translate(' + x + ',0)' }, G);
    S('path', { d: 'M-46,14 C-54,34 -30,46 0,42 C30,46 54,34 46,14 C36,4 20,8 0,10 C-20,8 -36,4 -46,14 Z', fill: '#6c7072' }, A); [-30, -15, 15, 30].forEach(function (q) { S('path', { d: 'M' + q + ',14 q' + (q < 0 ? -4 : 4) + ',14 ' + (q < 0 ? 2 : -2) + ',26', fill: 'none', stroke: '#33383a', 'stroke-width': 1.6 }, A); });
    S('ellipse', { cx: 0, cy: -14, rx: 30, ry: 24, fill: '#85898b' }, A); S('path', { d: 'M-9,8 L9,8 L0,16 Z', fill: '#f4f4f4' }, A);
    if (bad) S('path', { d: 'M0,-34 L0,6 M-24,-15 L24,-15', stroke: '#fff', 'stroke-width': 4.4, 'stroke-linecap': 'round' }, A);
  }
  function mid(G, x, bad) {   // 正中矢状位中脑—脑桥
    var A = S('g', { transform: 'translate(' + x + ',0)' }, G);
    S('path', { d: bad ? 'M-44,-26 C-30,-24 -20,-22 -8,-17 C4,-20 14,-26 22,-24 C24,-14 20,-6 18,2 C18,20 16,34 10,46 L-4,46 C-6,38 -10,32 -18,28 C-34,20 -34,-2 -18,-10 C-26,-16 -36,-20 -44,-26 Z' : 'M-34,-22 C-24,-36 4,-42 20,-32 C26,-22 22,-8 18,2 C18,20 16,34 10,46 L-4,46 C-6,38 -10,32 -18,28 C-34,20 -34,-2 -18,-10 C-26,-12 -32,-16 -34,-22 Z', fill: '#8b8f91' }, A);
    S('path', { d: 'M26,-4 C40,-8 52,6 48,22 C44,36 28,36 22,26 C24,16 24,6 26,-4 Z', fill: '#6c7072' }, A);
    if (bad) { S('circle', { cx: -22, cy: -18, r: 2, fill: 'var(--scr)' }, A); }
  }
  function cor(G, x, bad) {   // 冠状位：尾状核头与侧脑室前角
    var A = S('g', { transform: 'translate(' + x + ',0)' }, G);
    S('ellipse', { cx: 0, cy: 0, rx: 46, ry: 42, fill: '#7b7f81' }, A); S('line', { x1: 0, y1: -42, x2: 0, y2: -20, stroke: '#1b1f20', 'stroke-width': 2 }, A);
    [-1, 1].forEach(function (s) {
      S('path', { d: bad ? 'M' + 2 * s + ',-18 C' + 12 * s + ',-24 ' + 24 * s + ',-22 ' + 27 * s + ',-12 C' + 27 * s + ',-2 ' + 20 * s + ',8 ' + 6 * s + ',8 C' + 3 * s + ',0 ' + 2 * s + ',-10 ' + 2 * s + ',-18 Z' : 'M' + 2 * s + ',-16 C' + 10 * s + ',-20 ' + 18 * s + ',-20 ' + 22 * s + ',-15 C' + 14 * s + ',-12 ' + 8 * s + ',-4 ' + 6 * s + ',6 C' + 3 * s + ',2 ' + 2 * s + ',-8 ' + 2 * s + ',-16 Z', fill: 'var(--scr)' }, A);
      S('path', { d: bad ? 'M' + 28 * s + ',-13 C' + 31 * s + ',-6 ' + 28 * s + ',2 ' + 22 * s + ',7 C' + 26 * s + ',0 ' + 28 * s + ',-6 ' + 28 * s + ',-13 Z' : 'M' + 23 * s + ',-14 C' + 30 * s + ',-6 ' + 26 * s + ',8 ' + 14 * s + ',10 C' + 6 * s + ',4 ' + 12 * s + ',-10 ' + 23 * s + ',-14 Z', fill: '#d5d8da' }, A);
    });
  }
  function ax(G, x) {   // 轴位：一侧顶叶皮质萎缩
    var A = S('g', { transform: 'translate(' + x + ',0)' }, G);
    S('ellipse', { cx: 0, cy: 0, rx: 42, ry: 46, fill: '#7b7f81' }, A); S('line', { x1: 0, y1: -46, x2: 0, y2: 46, stroke: '#1b1f20', 'stroke-width': 2 }, A);
    [[-42, -8, -22, -4], [-41, 8, -20, 6], [-37, 22, -19, 16], [-29, 34, -15, 24], [-39, -20, -22, -14]].forEach(function (q) { S('path', { d: 'M' + q[0] + ',' + (q[1] - 4) + ' L' + q[2] + ',' + q[3] + ' L' + q[0] + ',' + (q[1] + 4) + ' Z', fill: 'var(--scr)' }, A); });
    [[42, -6, 30, -4], [41, 10, 29, 8], [35, 25, 25, 18]].forEach(function (q) { S('path', { d: 'M' + q[0] + ',' + q[1] + ' L' + q[2] + ',' + q[3], stroke: '#2a2f31', 'stroke-width': 1.8 }, A); });
  }
  function rPlus() {
    var g = L.root; title('左旋多巴效果差、早期摔倒或早期自主神经衰竭 → 想到叠加综合征');
    var C = [
      { t: '多系统萎缩（MSA）', c: 'var(--sym)', d: function (G) { pons(G, -66, 0); pons(G, 66, 1); }, l: ['正常脑桥', '十字征（T2）'], b: ['早期严重自主神经衰竭：站起来收缩压下降 20 mmHg 以上，残余尿超过 100 ml', '帕金森为主 = MSA-P，小脑为主 = MSA-C'] },
      { t: '进行性核上性麻痹（PSP）', c: 'var(--stt)', d: function (G) { mid(G, -62, 0); mid(G, 66, 1); }, l: ['正常中脑', '蜂鸟征（中脑萎缩）'], b: ['颈和躯干向后挺，早期向后摔倒，后拉试验阳性', '垂直性核上性眼肌麻痹，尤其下视不能'] },
      { t: '皮质基底节变性（CBD）', c: 'var(--cn)', d: function (G) { ax(G, 0); }, l: ['', '一侧顶叶萎缩更重'], b: ['皮质复合感觉缺失 + 失用，左右明显不对称', '可有异己手（教材未写，了解即可）'] }
    ];
    C.forEach(function (c, i) {
      var x = 20 + i * 310; panel(g, x, 50, 300, 270, c.t, c.c); var G = mriBox(g, x + 14, 86, 272, 106); c.d(G);
      T(g, x + 84, 208, c.l[0], { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, i === 2 ? x + 150 : x + 216, 208, c.l[1], { 'font-size': 12, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
      bullets(g, x + 14, 234, c.b, 278, 13, 4);
    });
    var K = [
      { x: 20, t: '小舞蹈症（Sydenham）', c: 'var(--ok)', cap: '挤奶妇手法：握力时紧时松', b: ['儿童和青少年，A 组乙型溶血性链球菌感染后', '舞蹈样动作 + 肌张力低 + 无力；旋前肌征', '自限；仍要用青霉素 10～14 天，防复发和心脏损害'] },
      { x: 485, t: '亨廷顿病', c: 'var(--acc)', cap: '尾状核头萎缩，前角变大', b: ['30～50 岁，常显；4 号染色体 CAG 重复', '舞蹈样动作 + 精神障碍 + 进行性痴呆', '遗传早现（父系更明显）；对症可用丁苯那嗪'] }
    ];
    K.forEach(function (k, i) { panel(g, k.x, 330, 455, 200, k.t, k.c); T(g, k.x + 92, 516, k.cap, { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' }); bullets(g, k.x + 186, 374, k.b, 256, 13, 6); });
    var G2 = mriBox(g, 499, 366, 156, 132); var a = S('g', { transform: 'scale(.74) translate(0,8)' }, G2); cor(a, -51, 0); cor(a, 51, 1); T(g, 539, 384, '正常', { 'font-size': 11.5, 'text-anchor': 'middle', fill: '#cfd6d8' }); T(g, 615, 384, '患者', { 'font-size': 11.5, 'text-anchor': 'middle', fill: '#ff8a7f' });
    S('rect', { x: 34, y: 366, width: 156, height: 132, rx: 8, fill: 'var(--pan)', stroke: 'var(--line)' }, g); S('line', { x1: 46, y1: 484, x2: 180, y2: 484, class: 'ax' }, g); T(g, 46, 384, '握力', { 'font-size': 12, class: 't-mut' });
    T(g, 178, 408, '正常', { 'font-size': 12, 'text-anchor': 'end', fill: 'var(--ok)' }); T(g, 178, 478, '患儿', { 'font-size': 12, 'text-anchor': 'end', fill: 'var(--lesion)' });
    var n1 = S('path', { class: 'trace', stroke: 'var(--ok)' }, g), n2 = S('path', { class: 'trace', stroke: 'var(--lesion)', 'stroke-width': 2.2 }, g);
    seq.tick = function (t) {
      var a = '', b = ''; for (var i = 0; i <= 132; i += 2) { var tt = t / 14 + i; a += (i ? ' L' : 'M') + (46 + i) + ',' + (416 + .8 * Math.sin(tt / 3)).toFixed(1); b += (i ? ' L' : 'M') + (46 + i) + ',' + (440 + 14 * Math.sin(tt / 9) * Math.sin(tt / 23 + 1) + 7 * Math.sin(tt / 5.3)).toFixed(1); } n1.setAttribute('d', a); n2.setAttribute('d', b);
    };
  }
  var R = { circuit: rCircuit, pd: rCircuit, hd: rCircuit, hb: rCircuit, drugs: rDrugs, tremor: rTremor, wilson: rWilson, plus: rPlus };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](id); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t, dt) { if (seq && seq.tick) seq.tick(t, dt || 0); }
  var QUIZ = [
    { q: '典型的震颤麻痹三个最主要的临床特征是', o: ['震颤，肌张力增高，面具脸', '震颤，肌张力增高，搓丸样动作', '肌张力增高，运动减少，慌张步态', '震颤，运动减少，写字过小症', '以上均不是'], a: 4, why: '三大特征是静止性震颤 + 肌强直 + 运动迟缓（减少），A–D 各缺其一（2014 原题，25.12 仁济重考）。', id: 'pd', src: '2014 / 25.12 原题' },
    { q: '静止时出现“搓丸样”震颤的患者，其肌张力增高符合', o: ['折刀样强直', '齿轮样强直', '去大脑强直', '角弓反张', '肌张力减低'], a: 1, why: '帕金森病为铅管样强直，合并震颤时呈齿轮样；折刀样是锥体束受损的痉挛（25.12 仁济）。', id: 'pd', src: '25.12 仁济' },
    { q: '帕金森病主要依靠什么诊断', o: ['CT', 'MRI', 'PET', '病史和临床体征', '脑电图'], a: 3, why: '常规 CT/MRI 无特征改变；以病史、临床主征及对左旋多巴的反应诊断（25.12 仁济）。', id: 'pd', src: '25.12 仁济' },
    { q: '帕金森病的说法，不正确的是', o: ['多在中老年发病', '主要表现静止性震颤、运动迟缓、肌强直', '常规辅助检查无特殊发现', '早期发现、早期治疗可治愈', '抗胆碱能药适用于震颤明显的较年轻患者'], a: 3, why: '帕金森病是慢性进行性神经变性病，目前不能治愈。', id: 'drugs', src: '25.12 仁济' },
    { q: '20 岁男性，双手抖动 3 年，表情少、运动迟缓，双眼角膜与巩膜交界处见褐色环。最可能是', o: ['帕金森病', '帕金森综合征', '特发性震颤', '小舞蹈病', '肝豆状核变性'], a: 4, why: '青年 + 锥体外系症状 + K-F 环 → Wilson 病。', id: 'wilson', src: '2014 / 25.12 原题' },
    { q: '肝豆状核变性的实验室改变，正确的是', o: ['血清铜蓝蛋白升高', '24 h 尿铜降低', '血清铜蓝蛋白降低、24 h 尿铜升高', '血清总铜升高', '血清铜蓝蛋白正常'], a: 2, why: '铜蓝蛋白 <200 mg/L；血清总铜降低、游离铜升高；24 h 尿铜 ≥100 μg。', id: 'wilson' },
    { q: '舞蹈样动作，父亲也有同样疾病，中年起病，伴痴呆和精神异常，最可能是', o: ['小舞蹈病', '亨廷顿病', '肝豆状核变性', '帕金森病', '偏侧投掷症'], a: 1, why: '亨廷顿病：常染色体显性（4 号染色体 HTT 基因 CAG 重复），舞蹈 + 痴呆 + 精神异常，尾状核萎缩（25.12 仁济）。', id: 'hd', src: '25.12 仁济' },
    { q: '长期服用左旋多巴后，症状在突然缓解与突然加重之间不可预测地波动，称为', o: ['剂末现象', '开-关现象', '异动症', '冻结步态', '蜜月期'], a: 1, why: '开-关现象（24.01 名解）；剂末现象是每次服药有效时间缩短，可预测；异动症多为剂峰期舞蹈样动作。', id: 'drugs', src: '24.01 名解' },
    { q: '抗胆碱能药苯海索不宜用于', o: ['年轻、以震颤为主的患者', '老年患者、青光眼、前列腺增生者', '早期患者', '药物性帕金森综合征', '男性患者'], a: 1, why: '老年人易致认知障碍、尿潴留；闭角型青光眼和前列腺增生禁用。', id: 'drugs' },
    { q: '早期向后跌倒 + 垂直性核上性眼肌麻痹（下视不能），MRI 中脑“蜂鸟征”，最可能是', o: ['多系统萎缩', '进行性核上性麻痹', '皮质基底节变性', '路易体痴呆', '帕金森病'], a: 1, why: 'PSP：早期后跌、垂直凝视麻痹、轴性强直，左旋多巴反应差。', id: 'plus' },
    { q: '一侧上下肢突然出现猛烈的、大幅度的投掷样不自主运动，近端为重，病变位于', o: ['同侧丘脑底核', '对侧丘脑底核', '对侧苍白球', '同侧小脑半球', '对侧黑质'], a: 1, why: '偏侧投掷症为对侧丘脑底核损害所致，也可见于纹状体至丘脑底核传导通路的病变（p81）。', id: 'hb' },
    { q: '新纹状体（尾状核、壳核）病变的典型表现是', o: ['肌张力增高—运动减少综合征', '肌张力减低—运动过多综合征', '折刀样肌张力增高', '意向性震颤', '肌张力正常的偏瘫'], a: 1, why: '新纹状体病变：张力低、动作多（舞蹈、手足徐动、偏侧投掷）；旧纹状体和黑质病变：张力高、动作少（帕金森）（p8）。', id: 'circuit' },
    { q: '男，68 岁，帕金森病 6 年，服多巴丝肼 3 年。近期每次服药后只能维持 2～3 小时，下次服药前就出现动作变慢、手抖加重，再次服药后好转。该现象称为', o: ['开-关现象', '剂末现象', '剂峰异动症', '双相异动症', '冻结现象'], a: 1, why: '每次用药的有效时间缩短、症状随血药浓度规律性波动 = 剂末现象（疗效减退），可以预测；开-关现象是突然缓解与加重交替，难以预测（p289）。', id: 'drugs' },
    { q: '女，56 岁，动作变慢、行走不稳 2 年，伴尿失禁和反复起立时晕倒，左旋多巴效果差。卧位血压 150/90 mmHg，立位 3 分钟 110/70 mmHg；头颅 MRI T2 像脑桥见“十字征”。最可能的诊断是', o: ['帕金森病', '进行性核上性麻痹', '多系统萎缩', '路易体痴呆', '皮质基底节变性'], a: 2, why: '早期严重自主神经衰竭（直立性低血压、排尿障碍）+ 帕金森或小脑症状 + 十字征 → 多系统萎缩（p291）。', id: 'plus' },
    { q: '女，52 岁，双手平举和持杯时抖动 10 年，放松时消失，饮酒后减轻，母亲有类似表现；无肌强直和运动迟缓。首选治疗药物是', o: ['复方左旋多巴', '苯海索', '普萘洛尔', '氟哌啶醇', '丁苯那嗪'], a: 2, why: '特发性（原发性）震颤：姿势性 + 动作性震颤，约半数有家族史，饮酒后可暂时减轻；一线用药为普萘洛尔、阿罗洛尔，扑米酮也可作首选初始药物（p302–303）。', id: 'tremor' }
  ];
  var HTML = {
    circuit: '<h2>基底节环路</h2><p class="en">直接通路促进运动，间接通路抑制运动</p><ul><li><b>直接通路（油门）</b>：皮质 → 纹状体（D1）⊣ 苍白球内侧 ⊣ 丘脑 → 皮质。两道抑制相抵，丘脑放开 → 促进运动</li><li><b>间接通路（刹车）</b>：纹状体（D2）⊣ 苍白球外侧 ⊣ 丘脑底核 → 苍白球内侧 ⊣ 丘脑。最后把丘脑按得更紧 → 减少运动</li><li><b>黑质致密部的多巴胺</b>：兴奋 D1、抑制 D2，两头都助动</li></ul><h3>病在哪，动成什么样（教材 p8、p81）</h3><div class="tw"><table><tr><th>部位</th><th>综合征</th><th>表现</th></tr><tr><td>新纹状体：壳核</td><td rowspan="3">肌张力减低—运动过多</td><td>舞蹈样动作</td></tr><tr><td>新纹状体：尾状核</td><td>手足徐动（手指足趾缓慢蠕动）</td></tr><tr><td>丘脑底核</td><td>偏侧投掷</td></tr><tr><td>旧纹状体（苍白球）、黑质</td><td>肌张力增高—运动减少</td><td>强直、少动、静止性震颤 → 帕金森病</td></tr></table></div><div class="box tip"><b class="t">记法</b>锥体系坏了是“没力气”（瘫痪）；锥体外系坏了是“有力气但动得不对”，动得太多或太少，没有瘫痪和病理征。</div>',
    pd: '<h2>帕金森病</h2><p class="en">黑质致密部多巴胺能神经元变性 + 路易小体（α-突触核蛋白）</p><ul><li>黑质神经元丢失 ≥50%、纹状体多巴胺减少 70% 以上时出现症状（p284）</li><li>平均 55 岁发病，隐匿起病；常从一侧上肢开始 → 同侧下肢 → 对侧上肢及下肢（“N”字形）</li></ul><div class="tw"><table><tr><th>四大运动症状</th><th>要点</th></tr><tr><td>静止性震颤</td><td>常为首发；4–6 Hz 搓丸样，随意运动时减轻，紧张时加剧，入睡后消失</td></tr><tr><td>肌强直</td><td>铅管样；伴震颤为齿轮样（不是折刀样）</td></tr><tr><td><b>运动迟缓（诊断必备）</b></td><td>面具脸、小字征、语音低沉、扣纽扣慢</td></tr><tr><td>姿势步态与平衡障碍</td><td>摆臂减少、冻结现象、慌张步态</td></tr></table></div><p><b>诊断</b>：运动迟缓 +（肌强直或静止性震颤之一）；左旋多巴疗效显著是重要支持点（p286–287）。</p><p><b>非运动症状</b>（24.01 简答）：嗅觉减退、快动眼睡眠行为障碍（RBD）、不宁腿、便秘、多汗、排尿障碍、直立性低血压、抑郁（约半数）、焦虑、认知障碍、视幻觉。</p><div class="box warn"><b class="t">三个原题陷阱</b>①“三主征”选项各缺一项 → 选“以上均不是”；② 诊断靠病史和体征，不是 PET；③ 不能治愈。</div><div class="box tip"><b class="t">环路和手术对上了</b>脑深部电刺激的靶点是过度活跃的丘脑底核和苍白球内侧（p290）；对步态障碍等中轴症状效果不明显。</div>',
    hd: '<h2>亨廷顿病</h2><p class="en">常染色体显性，4 号染色体（4p16.3）CAG 重复，遗传早现</p><ul><li>多见于 30～50 岁，隐匿起病，绝大多数有家族史；遗传早现，父系遗传更明显</li><li><b>舞蹈样动作 + 精神障碍 + 进行性痴呆</b>；典型为手指弹钢琴样动作、面部怪异表情</li><li>病程晚期舞蹈减轻，转为肌张力障碍、运动迟缓、肌强直</li><li>CT、MRI：大脑皮质和尾状核萎缩（头部最显著）、侧脑室前角扩大；基因检测可确诊</li><li>对症：丁苯那嗪（无精神症状者），伴精神症状用喹硫平、奥氮平等；目前不能阻止进展</li></ul><div class="box tip"><b class="t">为什么早期动作多</b>投射到苍白球外侧的纹状体神经元较早受累（p299）→ 间接通路断了 → 丘脑没人按住。</div>',
    hb: '<h2>偏侧投掷症</h2><p class="en">对侧丘脑底核损害，也可见于纹状体至丘脑底核通路的病变（p81）</p><ul><li>一侧肢体猛烈的投掷样不自主运动，幅度大、力量强，<b>近端为重</b></li><li>机制：苍白球内侧失去丘脑底核的兴奋 → 对丘脑的抑制减弱 → 动作过多</li></ul><div class="tw"><table><tr><th></th><th>舞蹈样运动</th><th>手足徐动</th><th>偏侧投掷</th></tr><tr><td>部位</td><td>尾状核、壳核</td><td>尾状核（p8）</td><td>对侧丘脑底核</td></tr><tr><td>动作</td><td>快、不规则、无目的</td><td>慢、蚯蚓样蠕动</td><td>猛、幅度大</td></tr><tr><td>重点肌群</td><td>上肢、远端重</td><td>手指、足趾</td><td>一侧、近端重</td></tr></table></div>',
    drugs: '<h2>抗帕金森药物</h2><p class="en">早诊断、早治疗；个体化；剂量滴定，尽可能以小剂量达到满意效果（p288）</p><div class="tw"><table><tr><th>药物</th><th>作用</th><th>要点</th></tr><tr><td>复方左旋多巴</td><td>多巴胺前体 + 外周脱羧酶抑制剂</td><td>最基本、最有效；餐前 1 小时或餐后 1.5 小时服；闭角型青光眼、精神病患者禁用</td></tr><tr><td>DR 激动剂</td><td>普拉克索、罗匹尼罗、吡贝地尔、罗替高汀</td><td>非麦角类首选，尤其早发型；异动症少，直立性低血压和精神症状多</td></tr><tr><td>MAO-B 抑制剂</td><td>司来吉兰、雷沙吉兰</td><td>司来吉兰早、中午服，避免失眠；原则上不与 SSRI 合用</td></tr><tr><td>COMT 抑制剂</td><td>恩他卡朋、托卡朋</td><td>恩他卡朋单用无效，须与左旋多巴同服；托卡朋查肝功能</td></tr><tr><td>抗胆碱能药</td><td>苯海索</td><td>震颤明显的年轻患者；老年慎用，闭角型青光眼、前列腺肥大禁用</td></tr><tr><td>金刚烷胺</td><td>促多巴胺释放等</td><td>改善少动、强直、震颤和异动症；下肢网状青斑、踝部水肿</td></tr></table></div><h3>先用谁（p288）</h3><ul><li><b>&lt;65 岁且无智能减退</b>：DR 激动剂、MAO-B 抑制剂、复方左旋多巴、金刚烷胺等都可选</li><li><b>≥65 岁或伴智能减退</b>：首选<b>复方左旋多巴</b>；苯海索尽量不用</li></ul><h3>运动并发症（p289）</h3><div class="tw"><table><tr><th></th><th>表现</th><th>处理</th></tr><tr><td>剂末现象</td><td>每次有效时间缩短，可预测</td><td>加次数或剂量、缓释剂、加 MAO-B 或 COMT 抑制剂</td></tr><tr><td>开-关现象（24.01 名解）</td><td>突然缓解与加重之间波动，开期常伴异动症</td><td>DR 激动剂、阿扑吗啡或左旋多巴肠凝胶持续给药、脑深部电刺激</td></tr><tr><td>剂峰异动症</td><td>用药后 1～2 小时舞蹈样动作</td><td>减少左旋多巴单次剂量，加金刚烷胺</td></tr><tr><td>双相异动症</td><td>剂初和剂末</td><td>控释剂换成水溶剂；加长半衰期 DR 激动剂或 COMT 抑制剂</td></tr><tr><td>肌张力障碍</td><td>清晨服药前足或小腿痛性痉挛</td><td>睡前服缓释剂，或起床前服水溶剂</td></tr></table></div>',
    tremor: '<h2>三种震颤</h2><p class="en">先问“什么时候抖”，再想病变部位（p80–81、p302）</p><div class="tw"><table><tr><th></th><th>静止性</th><th>姿势性</th><th>意向性</th></tr><tr><td>出现时</td><td>完全静止</td><td>保持姿势（平举）</td><td>接近目标</td></tr><tr><td>见于</td><td>帕金森病</td><td>特发性震颤、慢性酒精中毒、肝性脑病、肝豆状核变性</td><td>小脑病变；丘脑、红核病变也可</td></tr><tr><td>特点</td><td>4–6 Hz 搓丸样，随意运动减轻，入睡消失</td><td>4–12 Hz，上肢为主；饮酒减轻，约半数有家族史</td><td>越近越抖，伴辨距不良</td></tr><tr><td>首选药</td><td>按帕金森病治疗</td><td>普萘洛尔、阿罗洛尔、扑米酮</td><td>治原发病</td></tr></table></div><div class="box warn"><b class="t">别混</b>特发性震颤没有肌强直和运动迟缓；帕金森病的震颤一动就减轻，特发性震颤一动或一举就出现。</div>',
    wilson: '<h2>肝豆状核变性（Wilson 病）</h2><p class="en">常染色体隐性；13 号染色体 ATP7B；铜沉积于肝、脑、角膜、肾</p><ul><li>多见于 5～35 岁；青少年锥体外系症状 + 肝病 + <b>K-F 环</b></li><li>神经症状：肌张力障碍、构音障碍、震颤（多为姿势性或动作性，静止性少见；严重者呈扑翼样）</li><li><b>铜蓝蛋白 &lt;200 mg/L</b>（&lt;80 是强烈证据，&lt;120 须高度重视）；<b>24 h 尿铜 ≥100 μg</b>；血清总铜降低、游离铜升高</li><li>K-F 环：角膜边缘绿褐色或金褐色环；7 岁以下一般查不到</li><li>MRI：壳核、尾状核头、丘脑、中脑、脑桥、小脑对称性 T1 低、T2 高信号</li></ul><h3>治疗（p296–297）</h3><ul><li>早期、个体化、<b>终身</b>治疗；低铜饮食</li><li>D-青霉胺：最常用的排铜药；青霉素皮试阴性才可服，从小剂量开始，补维生素 B₆；神经症状加重立即停用</li><li>二巯丙磺酸钠、二巯丁二酸、曲恩汀：用于神经精神症状和轻中度肝损害，或不能耐受青霉胺者</li><li>锌剂：阻止吸收，起效慢；用于症状前个体和维持治疗</li><li>肝移植：暴发性肝衰竭、络合剂无效的严重肝病</li></ul><div class="box warn"><b class="t">原题</b>20 岁、双手抖 3 年、表情少、K-F 环 → 选肝豆状核变性，不选帕金森病。</div>',
    plus: '<h2>帕金森叠加综合征</h2><p class="en">左旋多巴反应差、进展快、震颤少见</p><div class="tw"><table><tr><th></th><th>抓手</th><th>影像</th></tr><tr><td>多系统萎缩 MSA</td><td>早期严重自主神经衰竭（直立性低血压、排尿障碍）+ 帕金森（MSA-P）或小脑症状（MSA-C）</td><td>脑桥“十字征”（T2）</td></tr><tr><td>进行性核上性麻痹 PSP</td><td>垂直性核上性眼肌麻痹，尤其下视；颈和躯干过伸，早期向后摔倒</td><td>中脑萎缩“蜂鸟征”</td></tr><tr><td>皮质基底节变性 CBD</td><td>皮质复合感觉缺失 + 失用，不对称；可有异己手</td><td>不对称皮质萎缩</td></tr><tr><td>路易体痴呆 DLB</td><td>早期严重痴呆 + 视幻觉 + 波动</td><td>—</td></tr></table></div><h3>两种舞蹈病</h3><div class="tw"><table><tr><th></th><th>小舞蹈症</th><th>亨廷顿病</th></tr><tr><td>病因</td><td>A 组乙型溶血性链球菌感染后自身免疫</td><td>常显，CAG 重复</td></tr><tr><td>年龄</td><td>儿童和青少年</td><td>30～50 岁</td></tr><tr><td>特点</td><td>舞蹈 + 肌张力低 + 无力；挤奶妇手法、旋前肌征</td><td>舞蹈 + 精神障碍 + 痴呆</td></tr><tr><td>预后</td><td>自限，约 20% 复发</td><td>进行性</td></tr><tr><td>治疗</td><td>青霉素 10～14 天 + 对症</td><td>丁苯那嗪等对症</td></tr></table></div>'
  };
  Sh.mount({
    title: '运动障碍性疾病图解',
    sub: '基底节“油门与刹车”：帕金森、亨廷顿、偏侧投掷为什么动得少或动得多；抗帕金森药作用点、剂末与异动；震颤类型；肝豆状核变性',
    items: ITEMS, defaultId: 'pd', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.tremor + HTML.plus; }, tableName: '鉴别表'
  });
})();
