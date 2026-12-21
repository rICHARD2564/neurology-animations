(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'circuit', name: '基底节环路：直接通路与间接通路', short: '基底节环路', group: '环路', cap: '直接通路“踩油门”、间接通路“踩刹车”，黑质多巴胺两头调节', tourMs: 11000 },
    { id: 'pd', name: '帕金森病：多巴胺不足，刹车太重', short: '帕金森病', group: '环路', cap: '静止性震颤、肌强直、运动迟缓、姿势平衡障碍', tourMs: 12000 },
    { id: 'hd', name: '亨廷顿病：间接通路神经元丢失', short: '亨廷顿病', group: '环路', cap: '舞蹈样动作 + 痴呆 + 精神异常；常染色体显性，CAG 重复', tourMs: 11000 },
    { id: 'hb', name: '偏侧投掷症：丘脑底核受损', short: '偏侧投掷', group: '环路', cap: '对侧肢体大幅度投掷样不自主运动', tourMs: 9000 },
    { id: 'drugs', name: '抗帕金森药物作用点与运动并发症', short: '药物与剂末', group: '治疗', cap: '复方左旋多巴最有效；剂末现象、开-关现象、异动症', tourMs: 16000 },
    { id: 'tremor', name: '三种震颤：静止性、意向性、姿势性', short: '震颤类型', group: '鉴别', cap: '静止时抖 = 帕金森；越接近目标越抖 = 小脑；伸手平举时抖 = 特发性', tourMs: 12000 },
    { id: 'wilson', name: '肝豆状核变性（Wilson 病）', short: '肝豆状核变性', group: '鉴别', cap: '青少年 + 锥体外系症状 + 肝病 + K-F 环；铜蓝蛋白↓、尿铜↑', tourMs: 12000 },
    { id: 'plus', name: '帕金森叠加综合征与舞蹈病鉴别', short: '叠加综合征', group: '鉴别', cap: 'MSA 自主神经、PSP 垂直凝视与后跌、CBD 不对称异己手', tourMs: 9000 }
  ];
  // 活动度：0–1
  var ST = {
    circuit: { snc: 1, d1: .6, d2: .6, gpe: .6, stn: .5, gpi: .5, th: .6, ctx: .6, out: 'normal' },
    pd: { snc: .12, d1: .3, d2: .9, gpe: .25, stn: .9, gpi: .95, th: .18, ctx: .3, out: 'pd', dead: ['snc'] },
    hd: { snc: 1, d1: .6, d2: .08, gpe: .95, stn: .15, gpi: .2, th: .95, ctx: .9, out: 'hd', dead: ['d2'] },
    hb: { snc: 1, d1: .6, d2: .6, gpe: .6, stn: 0, gpi: .12, th: .95, ctx: .9, out: 'hb', dead: ['stn'] }
  };
  var N = { ctx: [300, 64, '大脑皮质'], d1: [210, 160, '纹状体 D1'], d2: [390, 160, '纹状体 D2'], snc: [300, 250, '黑质致密部'], gpe: [470, 260, '苍白球外侧'], stn: [470, 360, '丘脑底核'], gpi: [210, 350, '苍白球内侧'], th: [80, 240, '丘脑'] };
  var E = [['ctx', 'd1', '+'], ['ctx', 'd2', '+'], ['d1', 'gpi', '−'], ['d2', 'gpe', '−'], ['gpe', 'stn', '−'], ['stn', 'gpi', '+'], ['gpi', 'th', '−'], ['th', 'ctx', '+'], ['snc', 'd1', '+'], ['snc', 'd2', '−']];
  var QUIZ = [
    { q: '典型的震颤麻痹三个最主要的临床特征是', o: ['震颤，肌张力增高，面具脸', '震颤，肌张力增高，搓丸样动作', '肌张力增高，运动减少，慌张步态', '震颤，运动减少，写字过小症', '以上均不是'], a: 4, why: '三大特征是静止性震颤 + 肌强直 + 运动迟缓（减少），A–D 各缺其一（2014 原题，25.12 仁济重考）。', id: 'pd', src: '2014 / 25.12 原题' },
    { q: '静止时出现“搓丸样”震颤的患者，其肌张力增高符合', o: ['折刀样强直', '齿轮样强直', '去大脑强直', '角弓反张', '肌张力减低'], a: 1, why: '帕金森病为铅管样强直，合并震颤时呈齿轮样；折刀样是锥体束受损的痉挛（25.12 仁济）。', id: 'pd', src: '25.12 仁济' },
    { q: '帕金森病主要依靠什么诊断', o: ['CT', 'MRI', 'PET', '病史和临床体征', '脑电图'], a: 3, why: '常规 CT/MRI 无特征改变；以病史、临床主征及对左旋多巴的反应诊断（25.12 仁济）。', id: 'pd', src: '25.12 仁济' },
    { q: '帕金森病的说法，不正确的是', o: ['多在中老年发病', '主要表现静止性震颤、运动迟缓、肌强直', '常规辅助检查无特殊发现', '早期发现、早期治疗可治愈', '抗胆碱能药适用于震颤明显的较年轻患者'], a: 3, why: '帕金森病是慢性进行性神经变性病，目前不能治愈。', id: 'drugs', src: '25.12 仁济' },
    { q: '20 岁男性，双手抖动 3 年，表情少、运动迟缓，双眼角膜与巩膜交界处见褐色环。最可能是', o: ['帕金森病', '帕金森综合征', '特发性震颤', '小舞蹈病', '肝豆状核变性'], a: 4, why: '青年 + 锥体外系症状 + K-F 环 → Wilson 病。', id: 'wilson', src: '2014 / 25.12 原题' },
    { q: '肝豆状核变性的实验室改变，正确的是', o: ['血清铜蓝蛋白升高', '24 h 尿铜降低', '血清铜蓝蛋白降低、24 h 尿铜升高', '血清总铜升高', '血清铜蓝蛋白正常'], a: 2, why: '铜蓝蛋白 <200 mg/L；血清总铜降低、游离铜升高；24 h 尿铜 >100 μg。', id: 'wilson' },
    { q: '舞蹈样动作，父亲也有同样疾病，中年起病，伴痴呆和精神异常，最可能是', o: ['小舞蹈病', '亨廷顿病', '肝豆状核变性', '帕金森病', '偏侧投掷症'], a: 1, why: '亨廷顿病：常染色体显性（4 号染色体 HTT 基因 CAG 重复），舞蹈 + 痴呆 + 精神异常，尾状核萎缩（25.12 仁济）。', id: 'hd', src: '25.12 仁济' },
    { q: '长期服用左旋多巴后，症状在突然缓解与突然加重之间不可预测地波动，称为', o: ['剂末现象', '开-关现象', '异动症', '冻结步态', '蜜月期'], a: 1, why: '开-关现象（24.01 名解）；剂末现象是每次服药有效时间缩短，可预测；异动症多为剂峰期舞蹈样动作。', id: 'drugs', src: '24.01 名解' },
    { q: '抗胆碱能药苯海索不宜用于', o: ['年轻、以震颤为主的患者', '老年患者、青光眼、前列腺增生者', '早期患者', '药物性帕金森综合征', '男性患者'], a: 1, why: '老年人易致认知障碍、尿潴留；闭角型青光眼和前列腺增生禁用。', id: 'drugs' },
    { q: '早期向后跌倒 + 垂直性核上性眼肌麻痹（下视不能），MRI 中脑“蜂鸟征”，最可能是', o: ['多系统萎缩', '进行性核上性麻痹', '皮质基底节变性', '路易体痴呆', '帕金森病'], a: 1, why: 'PSP：早期后跌、垂直凝视麻痹、轴性强直，左旋多巴反应差。', id: 'plus' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; if (ST[id]) circuit(id); else ({ drugs: rDrugs, tremor: rTremor, wilson: rWilson, plus: rPlus })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  /* ---------- 环路 ---------- */
  function circuit(id) {
    var g = S('g', { transform: 'translate(10,10)' }, L.root), st = ST[id], nodes = {}, edges = [];
    T(L.root, 30, 40, id === 'circuit' ? '运动的“油门”和“刹车”' : '环路怎么失衡', { 'font-size': 17, class: 't-b' });
    E.forEach(function (e) {
      var a = N[e[0]], b = N[e[1]];
      var mx = (a[0] + b[0]) / 2 + (e[0] === 'th' ? -60 : e[0] === 'stn' ? -30 : 0), my = (a[1] + b[1]) / 2 + (e[0] === 'th' ? -40 : 0);
      var p = S('path', { d: 'M' + a[0] + ',' + a[1] + ' Q' + mx + ',' + my + ' ' + b[0] + ',' + b[1], class: 'edge ' + (e[2] === '+' ? 'ex' : 'in') }, g);
      var len = p.getTotalLength(), mid = p.getPointAtLength(len * .5);
      T(g, mid.x + 8, mid.y - 4, e[2], { 'font-size': 20, class: 't-b', fill: e[2] === '+' ? 'var(--ok)' : 'var(--lesion)' });
      edges.push({ p: p, len: len, from: e[0], to: e[1], dots: [0, 1, 2].map(function () { return S('circle', { r: 4, class: 'ed ' + (e[2] === '+' ? 'ex' : 'in') }, g); }) });
    });
    Object.keys(N).forEach(function (k) {
      var n = N[k], ng = S('g', null, g), w = k === 'ctx' ? 180 : 108;
      var r = S('rect', { x: n[0] - w / 2, y: n[1] - 19, width: w, height: 38, rx: 10, class: 'node' + (k === 'snc' ? ' snc' : '') }, ng);
      r.style.setProperty('--a', st[k]);
      T(ng, n[0], n[1] + 5, n[2], { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b' });
      if (st.dead && st.dead.indexOf(k) >= 0) { S('rect', { x: n[0] - w / 2 - 4, y: n[1] - 23, width: w + 8, height: 46, rx: 12, class: 'les' }, ng); }
      nodes[k] = r;
    });
    T(g, 120, 300, '直接通路：皮质→D1→⊣苍白球内侧', { 'font-size': 12, class: 't-mut' });
    T(g, 360, 420, '间接通路：D2→⊣GPe→⊣STN→GPi', { 'font-size': 12, class: 't-mut' });
    T(g, 60, 450, '绿 + 兴奋　红 − 抑制　框越亮 = 越活跃', { 'font-size': 12.5, class: 't-mut' });
    // 输出：手臂
    var arm = S('g', { transform: 'translate(760,250)' }, L.root);
    S('circle', { cx: 0, cy: -70, r: 26, class: 'skin' }, arm);
    S('line', { x1: 0, y1: -44, x2: 0, y2: 60, class: 'limbs' }, arm);
    var ua = S('line', { class: 'limbs' }, arm), fa = S('line', { class: 'limbs' }, arm), hand = S('circle', { r: 10, class: 'skin' }, arm);
    T(L.root, 760, 380, '丘脑 → 皮质的兴奋', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var meter = S('rect', { x: 680, y: 392, width: 0, height: 16, rx: 8, fill: 'var(--ok)' }, L.root);
    S('rect', { x: 680, y: 392, width: 160, height: 16, rx: 8, fill: 'none', stroke: 'var(--line)' }, L.root);
    var lab = { circuit: '动作正常', pd: '运动减少、迟缓，静止性震颤', hd: '过多的不自主舞蹈样动作', hb: '大幅度投掷样动作' }[id];
    T(L.root, 760, 440, lab, { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: id === 'circuit' ? 'var(--ok)' : 'var(--acc)' });
    var notes = { circuit: '黑质多巴胺：兴奋 D1（加油门）、抑制 D2（松刹车），两头都让动作更顺', pd: '黑质致密部 DA 神经元变性 + Lewy 小体 → D1 弱、D2 强 → 苍白球内侧过度抑制丘脑', hd: '纹状体（尾状核）间接通路神经元先丢失 → 刹车失灵 → 丘脑去抑制', hb: '对侧丘脑底核（多为小梗死）→ 苍白球内侧兴奋不足 → 丘脑去抑制' }[id];
    Sh.block(L.root, 620, 480, notes, { size: 13.5, width: 320, attrs: { class: 't-mut' } });
    meter.setAttribute('width', 160 * st.th);
    seq.tick = function (tt) {
      edges.forEach(function (e) {
        var a = st[e.from]; e.dots.forEach(function (d, i) {
          var ph = ((tt / (2600 - 1400 * a)) + i / 3) % 1, q = e.p.getPointAtLength(ph * e.len);
          d.setAttribute('cx', q.x.toFixed(1)); d.setAttribute('cy', q.y.toFixed(1)); d.setAttribute('opacity', (0.15 + .85 * a).toFixed(2));
        });
      });
      var ang, amp;
      if (st.out === 'normal') { ang = 30 * Math.sin(tt / 700); }
      else if (st.out === 'pd') { ang = 6 * Math.sin(tt / 1600) + 4 * Math.sin(tt / 32); }
      else if (st.out === 'hd') { ang = 40 * Math.sin(tt / 230) * Math.sin(tt / 610) + 18 * Math.sin(tt / 97); }
      else { ang = 70 * Math.sin(tt / 260); }
      var a1 = (-40 + ang) * Math.PI / 180, x1 = 60 * Math.cos(a1), y1 = -20 + 60 * Math.sin(a1);
      ua.setAttribute('x1', 0); ua.setAttribute('y1', -20); ua.setAttribute('x2', x1.toFixed(1)); ua.setAttribute('y2', y1.toFixed(1));
      var a2 = a1 + (st.out === 'hd' ? Math.sin(tt / 140) * .8 : .5), x2 = x1 + 50 * Math.cos(a2), y2 = y1 + 50 * Math.sin(a2);
      fa.setAttribute('x1', x1.toFixed(1)); fa.setAttribute('y1', y1.toFixed(1)); fa.setAttribute('x2', x2.toFixed(1)); fa.setAttribute('y2', y2.toFixed(1));
      hand.setAttribute('cx', x2.toFixed(1)); hand.setAttribute('cy', y2.toFixed(1));
    };
  }
  /* ---------- 药物 ---------- */
  function rDrugs() {
    var g = L.root;
    T(g, 30, 40, '药物作用点（示意）', { 'font-size': 17, class: 't-b' });
    S('path', { d: 'M60,90 L400,90 C430,90 440,110 440,130 L440,190 C440,210 420,220 400,220 L60,220 Z', class: 'pre' }, g);
    T(g, 70, 112, '黑质多巴胺能神经元末梢', { 'font-size': 13, class: 't-mut' });
    S('rect', { x: 60, y: 262, width: 380, height: 40, rx: 8, class: 'post' }, g); T(g, 70, 290, '纹状体神经元（多巴胺受体）', { 'font-size': 13, class: 't-mut' });
    var tags = [
      [120, 150, '左旋多巴', '补充原料 → 多巴胺（最有效）', 'var(--ok)'],
      [270, 150, 'MAO-B 抑制剂', '司来吉兰、雷沙吉兰：减少降解', '#8e63d6'],
      [330, 244, 'COMT 抑制剂', '恩他卡朋：延长左旋多巴作用', '#d39a1f'],
      [200, 282, 'DA 受体激动剂', '普拉克索：直接激动受体', '#3f86d8']
    ];
    tags.forEach(function (a) { S('circle', { cx: a[0], cy: a[1], r: 9, fill: a[4] }, g); });
    var ty = 340;
    tags.concat([[0, 0, '外周脱羧酶抑制剂', '卡比多巴、苄丝肼：减少外周转化和副作用', '#999'], [0, 0, '抗胆碱能药（苯海索）', '震颤明显的年轻患者；老年慎用，闭角型青光眼、前列腺肥大禁用', '#b13f86'], [0, 0, '金刚烷胺', '改善少动、强直，对异动症有效', '#2f9e6a']]).forEach(function (a, i) {
      var x = 40 + (i % 2) * 240, y = ty + Math.floor(i / 2) * 50;
      S('circle', { cx: x, cy: y - 5, r: 7, fill: a[4] }, g); T(g, x + 14, y, a[2], { 'font-size': 13.5, class: 't-b' }); T(g, x + 14, y + 18, a[3], { 'font-size': 11.5, class: 't-mut' });
    });
    seq.dots = [0, 1, 2, 3, 4].map(function () { return S('circle', { r: 5, class: 'da' }, g); });
    // 血药浓度曲线
    var G = S('g', { transform: 'translate(510,70)' }, g);
    S('rect', { x: 0, y: 0, width: 430, height: 300, rx: 10, class: 'pc' }, G);
    seq.ttl = T(G, 16, 26, '', { 'font-size': 15, class: 't-b' });
    seq.hiL = S('line', { x1: 40, x2: 410, class: 'thr' }, G); seq.loL = S('line', { x1: 40, x2: 410, class: 'thr' }, G);
    seq.band = S('rect', { x: 40, width: 370, class: 'win' }, G);
    seq.curve = S('path', { class: 'pk' }, G);
    T(G, 40, 290, '服药 → 时间', { 'font-size': 12, class: 't-mut' });
    seq.lbl = S('g', null, G);
    Sh.block(g, 510, 410, '用药原则：细水长流、不求全效——小剂量开始缓慢加量，延长“蜜月期”。年轻患者可先用多巴胺受体激动剂或 MAO-B 抑制剂。', { size: 13.5, width: 420 });
    seq.tick = function (t) {
      var late = (t % 16000) >= 8000, ph = (t % 8000) / 8000;
      var top = late ? 120 : 70, bot = late ? 170 : 230;
      seq.band.setAttribute('y', top); seq.band.setAttribute('height', bot - top);
      seq.hiL.setAttribute('y1', top); seq.hiL.setAttribute('y2', top); seq.loL.setAttribute('y1', bot); seq.loL.setAttribute('y2', bot);
      seq.ttl.textContent = late ? '病程晚期：治疗窗变窄' : '病程早期（蜜月期）：治疗窗宽';
      var d = 'M40,260';
      for (var x = 0; x <= 370; x += 3) { var tt = (x / 370) * 3 % 1, c = Math.pow(tt * 6, 1.4) * Math.exp(-tt * 6) * 1.1; d += ' L' + (40 + x) + ',' + (260 - c * (late ? 210 : 150)).toFixed(1); }
      seq.curve.setAttribute('d', d);
      seq.lbl.innerHTML = '';
      if (late) { T(seq.lbl, 200, 100, '↑ 剂峰异动症', { 'font-size': 12.5, fill: 'var(--lesion)', class: 't-b' }); T(seq.lbl, 270, 236, '↓ 剂末现象 / 关期', { 'font-size': 12.5, fill: 'var(--lesion)', class: 't-b' }); }
      else T(seq.lbl, 200, 60, '浓度波动都落在窗内 → 症状平稳', { 'font-size': 12.5, fill: 'var(--ok)', class: 't-b' });
      seq.dots.forEach(function (c, i) { var p = (ph + i / 5) % 1; c.setAttribute('cx', 130 + 160 * p); c.setAttribute('cy', 200 + 70 * Math.sin(p * Math.PI)); });
    };
  }
  /* ---------- 震颤 ---------- */
  function rTremor() {
    var g = L.root;
    var cols = [['静止性震颤', '帕金森病', '静止时明显、随意运动时减轻、睡眠消失；4–6 Hz 搓丸样'], ['意向性震颤', '小脑病变', '越接近目标抖得越厉害，伴辨距不良'], ['姿势性震颤', '特发性震颤', '双手平举时出现，饮酒可减轻，常有家族史']];
    seq.h = cols.map(function (c, i) {
      var x = 160 + i * 320, G = S('g', null, g);
      T(G, x, 50, c[0], { 'font-size': 18, 'text-anchor': 'middle', class: 't-b' });
      T(G, x, 76, c[1], { 'font-size': 14, 'text-anchor': 'middle', fill: 'var(--acc)', class: 't-b' });
      Sh.block(G, x - 130, 420, c[2], { size: 13.5, width: 260 });
      if (i === 1) { S('circle', { cx: x + 20, cy: 150, r: 14, class: 'target' }, G); T(G, x + 20, 128, '鼻尖', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); }
      if (i === 0) S('rect', { x: x - 80, y: 300, width: 160, height: 18, rx: 6, class: 'bedl' }, G);
      return { x: x, arm: S('polyline', { class: 'limbs' }, G), hand: S('circle', { r: 11, class: 'skin' }, G), lab: T(G, x, 380, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }) };
    });
    seq.tick = function (t) {
      seq.h.forEach(function (h, i) {
        var x = h.x, hx, hy, sx = x - 100, sy = 250;
        if (i === 0) { var move = (t % 6000) > 3500; var tr = move ? 1 : 7; hx = x + 40 + (move ? 30 * Math.sin((t % 6000 - 3500) / 400) : 0); hy = 292 + tr * Math.sin(t / 30); h.lab.textContent = move ? '伸手拿东西：震颤减轻' : '手放在腿上休息：抖'; }
        else if (i === 1) { var p = (t % 3000) / 3000, dist = 1 - p; hx = sx + 40 + (x + 20 - sx - 40) * p + 14 * p * p * Math.sin(t / 45); hy = 290 + (150 - 290) * p + 10 * p * p * Math.cos(t / 50); h.lab.textContent = '指鼻：越靠近越抖'; }
        else { hx = x + 70 + 2.5 * Math.sin(t / 22); hy = 220 + 2.5 * Math.cos(t / 25); h.lab.textContent = '双手平举时细颤'; }
        h.arm.setAttribute('points', sx + ',' + sy + ' ' + ((sx + hx) / 2) + ',' + ((sy + hy) / 2 + (i === 2 ? 0 : 10)) + ' ' + hx.toFixed(1) + ',' + hy.toFixed(1));
        h.hand.setAttribute('cx', hx.toFixed(1)); h.hand.setAttribute('cy', hy.toFixed(1));
      });
    };
  }
  /* ---------- Wilson ---------- */
  function rWilson() {
    var g = L.root;
    T(g, 30, 40, 'ATP7B 基因突变（13 号染色体，常隐）→ 铜排不出去', { 'font-size': 16, class: 't-b' });
    var organs = [[120, 150, '肝', '肝硬化，儿童常以肝病首发'], [120, 260, '脑（豆状核）', '震颤、肌张力障碍、构音障碍、精神异常'], [120, 370, '角膜', 'K-F 环：裂隙灯下角膜缘棕绿色环'], [120, 470, '肾', '氨基酸尿等']];
    organs.forEach(function (o) { S('rect', { x: 40, y: o[1] - 30, width: 430, height: 70, rx: 12, class: 'pc' }, g); T(g, 60, o[1], o[2], { 'font-size': 16, class: 't-b', fill: '#c98a3a' }); Sh.block(g, 60, o[1] + 24, o[3], { size: 13.5, width: 390, attrs: { class: 't-mut' } }); });
    var eye = S('g', { transform: 'translate(700,170)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 80, class: 'scl' }, eye);
    S('circle', { cx: 0, cy: 0, r: 66, class: 'irisw' }, eye);
    S('circle', { cx: 0, cy: 0, r: 24, class: 'ep' }, eye);
    seq.kf = S('circle', { cx: 0, cy: 0, r: 64, class: 'kf' }, eye);
    T(g, 700, 280, 'K-F 环（神经型几乎 100% 阳性）', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    var labs = [['血清铜蓝蛋白', '↓↓（<200 mg/L）'], ['血清总铜', '↓（游离铜↑）'], ['24 h 尿铜', '↑↑（>100 μg）'], ['头颅 MRI', '豆状核、丘脑、脑干对称 T2 高信号']];
    labs.forEach(function (l, i) { T(g, 530, 330 + i * 30, l[0], { 'font-size': 14 }); T(g, 680, 330 + i * 30, l[1], { 'font-size': 14, class: 't-b', fill: /↑/.test(l[1]) ? 'var(--lesion)' : /↓/.test(l[1]) ? 'var(--stt)' : null }); });
    T(g, 530, 470, '治疗：终身低铜饮食 + D-青霉胺（合用维生素 B₆）+ 锌剂', { 'font-size': 14, class: 't-b' });
    seq.tick = function (t) { var f = Math.min(1, (t % 12000) / 5000); seq.kf.setAttribute('stroke-width', (2 + 12 * f).toFixed(1)); seq.kf.setAttribute('opacity', (.2 + .8 * f).toFixed(2)); };
  }
  /* ---------- 叠加综合征 ---------- */
  function rPlus() {
    var g = L.root;
    T(g, 30, 40, '对左旋多巴反应差、进展快、早期跌倒 → 想到帕金森叠加', { 'font-size': 16, class: 't-b' });
    var rows = [['多系统萎缩（MSA）', '帕金森症状 + 突出的早期自主神经衰竭（直立性低血压、尿失禁）+ 小脑共济失调', 'MRI 脑桥脑桥“十字征”'], ['进行性核上性麻痹（PSP）', '早期向后跌倒 + 垂直性核上性眼肌麻痹（下视不能突出）+ 轴性强直', 'MRI 中脑“蜂鸟征”'], ['皮质基底节变性（CBD）', '高度不对称的肢体强直、失用 + 异己手综合征', '—'], ['小舞蹈病', '儿童少女；A 组链球菌感染后；舞蹈 + 肌张力低 + 挤奶妇征；自限', '青霉素 + 对症'], ['亨廷顿病', '中年起病；常显（CAG 重复）；舞蹈 + 痴呆 + 精神异常；尾状核萎缩', '进行性，不可治愈']];
    rows.forEach(function (r, i) { var y = 80 + i * 88; S('rect', { x: 30, y: y, width: 900, height: 78, rx: 12, class: 'pc' }, g); T(g, 50, y + 30, r[0], { 'font-size': 16, class: 't-b', fill: i < 3 ? 'var(--acc)' : 'var(--stt)' }); Sh.block(g, 50, y + 56, r[1], { size: 13.5, width: 640 }); T(g, 910, y + 30, r[2], { 'font-size': 13, 'text-anchor': 'end', class: 't-mut' }); });
  }
  var HTML = {
    circuit: '<h2>基底节环路</h2><p class="en">直接通路促进运动，间接通路抑制运动</p><ul><li>直接通路：皮质 → 纹状体（D1）⊣ 苍白球内侧/黑质网状部 ⊣ 丘脑 → 皮质：解除对丘脑的抑制 → 促进运动</li><li>间接通路：纹状体（D2）⊣ 苍白球外侧 ⊣ 丘脑底核 → 苍白球内侧 ⊣ 丘脑：加强抑制 → 减少运动</li><li>黑质致密部多巴胺：兴奋 D1、抑制 D2</li></ul>',
    pd: '<h2>帕金森病</h2><p class="en">黑质致密部多巴胺能神经元变性 + Lewy 小体（α-突触核蛋白）</p><div class="tw"><table><tr><th>四大运动症状</th><th>要点</th></tr><tr><td>静止性震颤</td><td>一侧上肢远端起病，“N”字形进展；4–6 Hz 搓丸样</td></tr><tr><td>肌强直</td><td>铅管样；伴震颤为齿轮样（不是折刀样）</td></tr><tr><td>运动迟缓（必备）</td><td>面具脸、写字过小、语音低沉</td></tr><tr><td>姿势平衡障碍</td><td>慌张步态、冻结步态、后拉试验阳性</td></tr></table></div><p>非运动症状：嗅觉减退、RBD、便秘、直立性低血压、抑郁、痴呆（24.01 简答）。</p><div class="box warn"><b class="t">三个原题陷阱</b>①“三主征”选项各缺一项 → 选“以上均不是”；② 诊断靠病史和体征，不是 PET；③ 不能治愈。</div>',
    hd: '<h2>亨廷顿病</h2><p class="en">常染色体显性，4 号染色体 HTT 基因 CAG 重复，遗传早现</p><ul><li>多见于 30～50 岁，隐匿起病，阳性家族史，遗传早现</li><li>舞蹈样动作 + 进行性痴呆 + 精神行为异常</li><li>CT、MRI 示尾状核萎缩（头部最显著）、侧脑室前角扩大；CAG 重复 ≥40 次完全外显，基因检测可确诊</li><li>对症：丁苯那嗪；进行性恶化</li></ul>',
    hb: '<h2>偏侧投掷症</h2><p class="en">对侧丘脑底核病变（多为小梗死）</p><p>近端肢体大幅度、投掷样不自主运动；机制是苍白球内侧兴奋不足 → 丘脑去抑制。</p>',
    drugs: '<h2>抗帕金森药物</h2><p class="en">复方左旋多巴最有效；细水长流、不求全效</p><div class="tw"><table><tr><th>药物</th><th>作用</th><th>要点</th></tr><tr><td>复方左旋多巴</td><td>补充多巴胺前体 + 外周脱羧酶抑制剂</td><td>最有效；长期使用易出现症状波动、异动症</td></tr><tr><td>DA 受体激动剂</td><td>普拉克索、吡贝地尔</td><td>年轻早发者首选之一</td></tr><tr><td>MAO-B 抑制剂</td><td>司来吉兰、雷沙吉兰</td><td>早期单用或辅助</td></tr><tr><td>COMT 抑制剂</td><td>恩他卡朋</td><td>改善剂末现象，须与左旋多巴合用</td></tr><tr><td>抗胆碱能药</td><td>苯海索</td><td>震颤明显的年轻患者；老年慎用，闭角型青光眼、前列腺肥大禁用</td></tr><tr><td>金刚烷胺</td><td>促 DA 释放、NMDA 拮抗</td><td>改善少动强直，对异动症有效</td></tr></table></div><p>运动并发症：剂末现象、开-关现象（24.01 名解）、异动症。</p>',
    tremor: '<h2>三种震颤</h2><div class="tw"><table><tr><th></th><th>静止性</th><th>意向性</th><th>姿势性</th></tr><tr><td>出现时</td><td>静止</td><td>接近目标</td><td>保持姿势</td></tr><tr><td>见于</td><td>帕金森病</td><td>小脑病变</td><td>特发性震颤</td></tr><tr><td>特点</td><td>4–6 Hz 搓丸样，随意运动减轻</td><td>伴辨距不良</td><td>饮酒减轻，家族史</td></tr></table></div>',
    wilson: '<h2>肝豆状核变性（Wilson 病）</h2><p class="en">常隐；13 号染色体 ATP7B；铜沉积于肝、脑、角膜、肾</p><ul><li>青少年锥体外系症状 + 肝病 + <b>K-F 环</b></li><li>铜蓝蛋白↓（&lt;200 mg/L）、血清总铜↓、24 h 尿铜↑（&gt;100 μg）</li><li>终身低铜饮食 + D-青霉胺（加维生素 B₆）+ 锌剂</li></ul><div class="box warn"><b class="t">原题</b>20 岁、双手抖 3 年、表情少、K-F 环 → 选肝豆状核变性，不选帕金森病。</div>',
    plus: '<h2>帕金森叠加综合征</h2><p class="en">左旋多巴反应差、进展快、早期跌倒</p><ul><li>MSA：早期自主神经衰竭 + 小脑共济失调，脑桥“十字征”</li><li>PSP：早期后跌 + 垂直凝视麻痹，“蜂鸟征”</li><li>CBD：高度不对称 + 异己手</li></ul><div class="tw"><table><tr><th></th><th>小舞蹈病</th><th>亨廷顿病</th></tr><tr><td>病因</td><td>链球菌感染后自身免疫</td><td>常显，CAG 重复</td></tr><tr><td>年龄</td><td>儿童少女</td><td>中年</td></tr><tr><td>特点</td><td>舞蹈 + 肌张力低 + 挤奶妇征</td><td>舞蹈 + 痴呆 + 精神异常</td></tr><tr><td>预后</td><td>自限</td><td>进行性</td></tr></table></div>'
  };
  Sh.mount({
    title: '运动障碍性疾病图解',
    sub: '基底节“油门与刹车”：帕金森、亨廷顿、偏侧投掷为什么动得少或动得多；抗帕金森药作用点、剂末与异动；震颤类型；肝豆状核变性',
    items: ITEMS, defaultId: 'pd', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.tremor + HTML.plus; }, tableName: '鉴别表'
  });
})();
