(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  // f 流利 c 理解 r 复述 n 命名：1 好 0 差
  var TYPES = {
    broca: { name: 'Broca 失语（运动性）', short: 'Broca', f: 0, c: 1, r: 0, n: 0, les: [[150, 142, 30, 20]], block: { rep: 'broca', spont: 'broca' },
      site: '优势半球额下回后部（Broca 区）', vessel: '大脑中动脉上干', say: [['医生', '今天怎么来的？'], ['患者', '我……坐……车……来。'], ['医生', '请指一下笔。'], ['患者', '（正确指出）'], ['医生', '跟我说“我把钥匙放在桌上”'], ['患者', '钥……匙……桌……']],
      key: '懂但说不出：非流利、电报式，常伴右侧偏瘫', cap: '能听懂，说不出；复述、命名也差' },
    wernicke: { name: 'Wernicke 失语（感觉性）', short: 'Wernicke', f: 1, c: 0, r: 0, n: 0, les: [[300, 160, 32, 20]], block: { comp: 'wernicke', rep: 'wernicke' }, garble: true,
      site: '优势半球颞上回后部（Wernicke 区）', vessel: '大脑中动脉下干', say: [['医生', '今天怎么来的？'], ['患者', '我今天那个吃的很好看，他们都说车子开了饭……'], ['医生', '请指一下笔。'], ['患者', '（茫然，指向钥匙）'], ['医生', '跟我说“我把钥匙放在桌上”'], ['患者', '桌子钥钥上那个放……']],
      key: '能说但听不懂：流利、错语多、答非所问，常无偏瘫（24.01 名解）', cap: '说得流利却听不懂，答非所问' },
    conduction: { name: '传导性失语', short: '传导性', f: 1, c: 1, r: 0, n: .5, les: [[300, 104, 26, 18]], block: { rep: 'arc' },
      site: '弓状束（缘上回深部）', vessel: '大脑中动脉分支', say: [['医生', '今天怎么来的？'], ['患者', '坐公交车来的，就在门口下的车。'], ['医生', '请指一下笔。'], ['患者', '（正确指出）'], ['医生', '跟我说“我把钥匙放在桌上”'], ['患者', '我把要……钥子，不对……钥匙放……']],
      key: '能听能说，就是复述极差，伴语音错语和反复自我纠正', cap: '流利、能懂，复述极差' },
    anomic: { name: '命名性失语', short: '命名性', f: 1, c: 1, r: 1, n: 0, les: [[348, 148, 20, 40]], block: { name: 'angular' },
      site: '优势半球颞中回后部、角回附近', vessel: '大脑中动脉 / 大脑后动脉分支', say: [['医生', '（指着笔）这叫什么？'], ['患者', '这个……写字用的那个……'], ['医生', '是“笔”吗？'], ['患者', '对对，笔！'], ['医生', '跟我说“我把钥匙放在桌上”'], ['患者', '我把钥匙放在桌上。']],
      key: '说不出物品名称但知道用途，提示后能说出；听、说、复述都较好', cap: '说不出东西的名字，但知道用途' },
    global: { name: '完全性失语', short: '完全性', f: 0, c: 0, r: 0, n: 0, les: [[226, 140, 108, 48]], block: { comp: 'wernicke', rep: 'wernicke', spont: 'broca' },
      site: '优势半球外侧裂周围广泛病灶', vessel: '大脑中动脉主干', say: [['医生', '今天怎么来的？'], ['患者', '……嗯……'], ['医生', '请指一下笔。'], ['患者', '（无反应）'], ['医生', '跟我说“钥匙”'], ['患者', '……']],
      key: '听、说、复述、命名全都不行，常伴三偏', cap: '听说复述命名全不行' },
    'tc-motor': { name: '经皮质运动性失语', short: '经皮质运动性', f: 0, c: 1, r: 1, n: 0, les: [[210, 54, 40, 22]], block: { spont: 'front' },
      site: 'Broca 区前上方（大脑前、中动脉分水岭区）', vessel: '前分水岭', say: [['医生', '今天怎么来的？'], ['患者', '……车。'], ['医生', '请指一下笔。'], ['患者', '（正确指出）'], ['医生', '跟我说“我把钥匙放在桌上”'], ['患者', '我把钥匙放在桌上。']],
      key: '像 Broca（非流利、理解好），但复述好', cap: '像 Broca，但复述好' },
    'tc-sensory': { name: '经皮质感觉性失语', short: '经皮质感觉性', f: 1, c: 0, r: 1, n: 0, les: [[380, 138, 36, 26]], block: { comp: 'concept', name: 'angular' },
      site: 'Wernicke 区后方（大脑中、后动脉分水岭区）', vessel: '后分水岭', say: [['医生', '今天怎么来的？'], ['患者', '来的，就是那个今天那个来了……'], ['医生', '请指一下笔。'], ['患者', '指一下笔？（不执行）'], ['医生', '跟我说“我把钥匙放在桌上”'], ['患者', '我把钥匙放在桌上。']],
      key: '像 Wernicke（流利、听不懂），但复述好，可有模仿语言（错题本 0004）', cap: '像 Wernicke，但复述好（错题本 0004）' },
    'tc-mixed': { name: '混合性经皮质失语', short: '混合性经皮质', f: 0, c: 0, r: 1, n: 0, les: [[210, 54, 40, 22], [380, 138, 36, 26]], block: { spont: 'front', comp: 'concept' },
      site: '前、后分水岭区同时受损（语言区“孤立”）', vessel: '分水岭梗死（如严重低灌注）', say: [['医生', '今天怎么来的？'], ['患者', '今天怎么来的。'], ['医生', '请指一下笔。'], ['患者', '指一下笔。（不执行）'], ['医生', '跟我说“钥匙”'], ['患者', '钥匙。']],
      key: '像完全性失语，但复述保留（模仿语言）', cap: '像完全性，但复述保留' }
  };
  var ORDER = ['broca', 'wernicke', 'conduction', 'anomic', 'global', 'tc-motor', 'tc-sensory', 'tc-mixed'];
  var ITEMS = [{ id: 'tree', name: '三问分类：流利？理解？复述？', short: '三问分类', group: '方法', cap: '先看流利度，再看听理解，最后看复述', tourMs: 16000 }]
    .concat(ORDER.map(function (k) { var d = TYPES[k]; return { id: k, name: d.name, short: d.short, group: /^tc/.test(k) ? '经皮质性（复述好）' : '外侧裂周（复述差）', cap: d.cap, tourMs: 11000 }; }))
    .concat([{ id: 'gerstmann', name: 'Gerstmann 综合征（角回）', short: 'Gerstmann', group: '相关', cap: '失算、失写、手指失认、左右失定向——没有命名性失语', tourMs: 9000 }]);
  if (ITEMS[3].group !== ITEMS[1].group) { /* 命名性失语复述好，单独分组 */ }
  ITEMS.forEach(function (it) { if (it.id === 'anomic') it.group = '复述好'; });
  var QUIZ = [
    { q: '男，65 岁，脑梗死后言语流利，但答非所问，不能正确执行口头指令，却可以准确复述医生说出的长句。最可能是', o: ['运动性失语', '感觉性失语', '传导性失语', '经皮质感觉性失语', '命名性失语'], a: 3, why: '流利 + 听理解差 → Wernicke 一类；复述保留 → 经皮质感觉性。复述也差才是感觉性（Wernicke）失语。', id: 'tc-sensory', src: '错题本 0004' },
    { q: '患者言语流利，能按指令行动，但复述长句时频繁说错音、反复自我纠正。最可能是', o: ['运动性失语', '感觉性失语', '传导性失语', '经皮质感觉性失语', '命名性失语'], a: 2, why: '流利、理解好、复述极差 = 传导性失语（弓状束）。', id: 'conduction', src: '错题本 0004 变式' },
    { q: '患者能听懂问话，但说话费力、只能说单个词，复述和命名差，伴右侧偏瘫。病灶在', o: ['左侧额下回后部', '左侧颞上回后部', '左侧角回', '右侧额下回', '左侧枕叶'], a: 0, why: 'Broca 失语：优势半球额下回后部，常伴对侧偏瘫（中央前回邻近）。', id: 'broca' },
    { q: 'Wernicke 区位于', o: ['优势半球额下回后部', '优势半球颞上回后部', '优势半球角回', '优势半球中央前回', '非优势半球颞上回'], a: 1, why: 'Wernicke（感觉性语言中枢）：颞上回后部；Broca：额下回后部。', id: 'wernicke', src: '24.01 名解' },
    { q: '说不出常用物品的名称，但能描述其用途，经提示可说出，复述好。最可能是', o: ['Broca 失语', 'Wernicke 失语', '传导性失语', '命名性失语', '完全性失语'], a: 3, why: '命名性失语：流利、理解好、复述好，突出找词困难。', id: 'anomic' },
    { q: 'Gerstmann 综合征不包括', o: ['失算', '失写', '手指失认', '左右失定向', '命名性失语'], a: 4, why: '算写指左右：优势半球角回。命名性失语不属于 Gerstmann 四联征。', id: 'gerstmann', src: '24.01 临床' },
    { q: '构音障碍与失语的区别是', o: ['构音障碍听理解差', '构音障碍语言的理解、语法、书写正常，只是发音不清', '失语只累及发音肌肉', '二者都由小脑病变引起', '构音障碍复述差'], a: 1, why: '构音障碍是发音器官或其神经支配异常；失语是语言中枢受损，理解、表达、复述、命名、读写可受累。', id: 'tree' },
    { q: '非流利、听理解差、复述好（模仿语言），见于', o: ['完全性失语', '混合性经皮质失语', '经皮质运动性失语', '传导性失语', 'Broca 失语'], a: 1, why: '像完全性失语但复述保留 → 混合性经皮质失语（前后分水岭同时受损，语言区孤立）。', id: 'tc-mixed' }
  ];
  var L = {}, seq = null, NODES = {
    ear: [300, 268], aud: [262, 150], wernicke: [300, 160], arc: [282, 98], broca: [150, 142], motor: [208, 124], mouth: [100, 252],
    concept: [370, 64], front: [214, 54], angular: [350, 116], eye: [468, 214], occ: [430, 156]
  };
  var PATHS = {
    comp: { name: '听理解', c: 'var(--stt)', pts: ['ear', 'aud', 'wernicke', 'concept'] },
    rep: { name: '复述', c: 'var(--mot)', pts: ['ear', 'aud', 'wernicke', 'arc', 'broca', 'motor', 'mouth'] },
    spont: { name: '自发言语', c: 'var(--ok)', pts: ['concept', 'front', 'broca', 'motor', 'mouth'] },
    name: { name: '命名', c: 'var(--sym)', pts: ['eye', 'occ', 'angular', 'wernicke'] }
  };
  function init(svg) { L.brain = S('g', null, svg); L.tree = S('g', null, svg); L.talk = S('g', null, svg); S('line', { x1: 500, y1: 30, x2: 500, y2: 524, stroke: 'var(--line)' }, svg); Sh.onTick(tick); }
  var OUT = [[40, 150], [26, 118], [34, 82], [60, 52], [100, 30], [150, 16], [210, 10], [270, 12], [326, 24], [374, 46], [412, 78], [438, 114], [448, 150], [440, 178], [418, 196], [392, 206], [360, 212], [318, 218], [270, 222], [222, 220], [182, 212], [150, 198], [128, 182], [118, 168], [110, 158], [90, 162], [62, 160]];
  function brain(type) {
    var g = S('g', { transform: 'translate(22,92) scale(1.0)' }, L.brain);
    S('path', { d: Sh.smooth(OUT, true, .8), class: 'tis' }, g);
    [[[112, 158], [160, 145], [220, 133], [270, 125], [296, 108]], [[262, 12], [250, 42], [236, 78], [222, 112], [214, 130]], [[156, 178], [220, 167], [288, 157], [334, 134]]].forEach(function (p) { S('path', { d: Sh.smooth(p, false), class: 'sulc' }, g); });
    // 分水岭带
    S('path', { d: Sh.smooth([[120, 40], [200, 26], [260, 30], [250, 70], [190, 78], [130, 84]], true, .8), class: 'ws' }, g);
    S('path', { d: Sh.smooth([[350, 160], [400, 110], [432, 130], [420, 190], [370, 196]], true, .8), class: 'ws' }, g);
    var area = function (k, e, name, lx, ly) { S('ellipse', { cx: e[0], cy: e[1], rx: e[2], ry: e[3], class: 'la' }, g); T(g, lx, ly, name, { 'font-size': 12.5, class: 'halo la-t', 'text-anchor': 'middle' }); };
    area('broca', [150, 142, 22, 14], 'Broca', 132, 176);
    area('wernicke', [300, 160, 24, 12], 'Wernicke', 302, 190);
    area('angular', [350, 116, 15, 12], '角回', 378, 100);
    area('aud', [262, 150, 12, 8], '听皮质', 246, 132);
    T(g, 168, 46, '前分水岭', { 'font-size': 11, class: 't-mut', 'text-anchor': 'middle' });
    T(g, 404, 210, '后分水岭', { 'font-size': 11, class: 't-mut', 'text-anchor': 'middle' });
    S('path', { d: 'M300,160 C340,110 240,66 176,108 L152,140', class: 'arcf' }, g);
    T(g, 262, 76, '弓状束', { 'font-size': 11.5, class: 't-mut', 'text-anchor': 'middle' });
    // 概念区、耳、口、眼
    S('ellipse', { cx: 370, cy: 64, rx: 28, ry: 16, class: 'cloud' }, g); T(g, 370, 69, '语义', { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' });
    T(g, 300, 290, '👂 听到', { 'font-size': 13, 'text-anchor': 'middle' }); T(g, 86, 274, '🗣 说出', { 'font-size': 13, 'text-anchor': 'middle' }); T(g, 470, 238, '👁 看到', { 'font-size': 13, 'text-anchor': 'end' });
    var les = S('g', null, g);
    if (type) TYPES[type].les.forEach(function (l) { S('ellipse', { cx: l[0], cy: l[1], rx: l[2], ry: l[3], class: 'les' }, les); });
    var pg = S('g', null, g), paths = {}, used = [];
    Object.keys(PATHS).forEach(function (k) {
      var pts = PATHS[k].pts.map(function (n) { return NODES[n]; });
      var p = S('path', { d: Sh.smooth(pts, false, .6), class: 'lp', stroke: PATHS[k].c }, pg);
      paths[k] = { p: p, len: p.getTotalLength(), dot: S('circle', { r: 5.5, fill: PATHS[k].c, class: 'ldot' }, pg), x: S('text', { 'font-size': 18, 'text-anchor': 'middle', class: 't-b halo', fill: 'var(--lesion)', opacity: 0 }, pg) };
      paths[k].x.textContent = '✗';
      var b = type && TYPES[type].block[k];
      if (b) { var tgt = NODES[b] || NODES.wernicke, best = 1e9, at = 0; for (var l = 0; l <= paths[k].len; l += 2) { var q = p.getPointAtLength(l), d = (q.x - tgt[0]) * (q.x - tgt[0]) + (q.y - tgt[1]) * (q.y - tgt[1]); if (d < best) { best = d; at = l; } } paths[k].block = at; var bp = p.getPointAtLength(at); paths[k].off = b === 'concept' ? [-32, 14] : [0, 6]; paths[k].dup = used.some(function (u) { return Math.abs(u[0] - bp.x) < 16 && Math.abs(u[1] - bp.y) < 16; }); used.push([bp.x, bp.y]); }   // 同一处断两条路只画一个叉
    });
    // 四项能力
    var ab = S('g', { transform: 'translate(22,450)' }, L.brain);
    [['流利', 'f'], ['理解', 'c'], ['复述', 'r'], ['命名', 'n']].forEach(function (a, i) {
      var v = type ? TYPES[type][a[1]] : null, x = i * 116;
      S('rect', { x: x, y: 0, width: 104, height: 54, rx: 10, class: 'abl ' + (v == null ? '' : v >= 1 ? 'ok' : v > 0 ? 'mid' : 'no') }, ab);
      T(ab, x + 52, 22, a[0], { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
      T(ab, x + 52, 44, v == null ? '—' : v >= 1 ? '✓ 好' : v > 0 ? '△ 较差' : '✗ 差', { 'font-size': 14, 'text-anchor': 'middle' });
    });
    T(L.brain, 22, 40, type ? '病灶：' + TYPES[type].site : '左侧（优势）半球外侧面', { 'font-size': 15, class: 't-b' });
    if (type) T(L.brain, 22, 62, '血管：' + TYPES[type].vessel, { 'font-size': 13, class: 't-mut' });
    else T(L.brain, 22, 62, '彩色小点 = 四条语言通路；✗ = 在此中断', { 'font-size': 13, class: 't-mut' });
    var leg = S('g', { transform: 'translate(120,424)' }, L.brain);
    Object.keys(PATHS).forEach(function (k, i) { S('rect', { x: i * 92, y: 0, width: 14, height: 5, fill: PATHS[k].c }, leg); T(leg, i * 92 + 18, 7, PATHS[k].name, { 'font-size': 12, class: 't-mut' }); });
    return paths;
  }
  // 决策树
  function tree(type) {
    var g = L.tree;
    T(g, 516, 40, '三问分类', { 'font-size': 15, class: 't-b' });
    var leaves = [['broca', 'Broca'], ['tc-motor', '经皮质运动'], ['global', '完全性'], ['tc-mixed', '混合经皮质'], ['conduction', '传导性'], ['anomic', '命名性'], ['wernicke', 'Wernicke'], ['tc-sensory', '经皮质感觉']];
    var t = type ? TYPES[type] : null, hot = {};
    if (t) { hot.f = t.f ? 'y' : 'n'; hot.c = t.c ? 'y' : 'n'; hot.r = t.r ? 'y' : 'n'; }
    function node(x, y, s, on) { var r = S('rect', { x: x - 44, y: y - 15, width: 88, height: 26, rx: 13, class: 'tn' + (on ? ' on' : '') }, g); T(g, x, y + 4, s, { 'font-size': 13, 'text-anchor': 'middle', class: on ? 't-b' : '' }); }
    function edge(x1, y1, x2, y2, s, on) { S('line', { x1: x1, y1: y1 + 11, x2: x2, y2: y2 - 15, class: 'te' + (on ? ' on' : '') }, g); T(g, (x1 + x2) / 2 + (x2 < x1 ? -6 : 6), (y1 + y2) / 2 + 2, s, { 'font-size': 11.5, 'text-anchor': x2 < x1 ? 'end' : 'start', class: 't-mut' }); }
    var fx = 718, fy = 74;
    node(fx, fy, '流利？', !!t);
    [['n', 604, '否'], ['y', 832, '是']].forEach(function (b) {
      var onF = t && hot.f === b[0];
      edge(fx, fy, b[1], 134, b[2], onF); node(b[1], 134, '理解好？', onF);
      [['y', -56, '好'], ['n', 56, '差']].forEach(function (c) {
        var onC = onF && hot.c === c[0], cx = b[1] + c[1];
        edge(b[1], 134, cx, 194, c[2], onC); node(cx, 194, '复述好？', onC);
        [['n', -26, '差'], ['y', 26, '好']].forEach(function (r) {
          var onR = onC && hot.r === r[0], rx = cx + r[1];
          var idx = (b[0] === 'n' ? 0 : 4) + (c[0] === 'y' ? 0 : 2) + (r[0] === 'n' ? 0 : 1);
          S('line', { x1: cx, y1: 205, x2: rx, y2: 240, class: 'te' + (onR ? ' on' : '') }, g);
          var lf = leaves[idx];
          T(g, rx, 258 + (r[0] === 'y' ? 18 : 0), lf[1], { 'font-size': 11.5, 'text-anchor': 'middle', class: onR ? 't-b' : 't-mut', fill: onR ? 'var(--acc)' : null });
        });
      });
    });
    T(g, 516, 316, '复述差 → 外侧裂周围病灶；复述好 → 经皮质性（分水岭）或命名性', { 'font-size': 12.5, class: 't-mut' });
  }
  function talk(type) {
    var g = L.talk, d = TYPES[type];
    T(g, 516, 350, '床旁对话', { 'font-size': 15, class: 't-b' });
    var rows = d.say.map(function (s, i) {
      var y = 376 + i * 26, rg = S('g', { opacity: 0 }, g);
      T(rg, 516, y, s[0] + '：', { 'font-size': 13.5, class: s[0] === '医生' ? 't-mut' : 't-b', fill: s[0] === '患者' ? 'var(--acc)' : null });
      T(rg, 560, y, s[1], { 'font-size': 13.5 });
      return rg;
    });
    return rows;
  }
  function render(id) {
    L.brain.innerHTML = ''; L.tree.innerHTML = ''; L.talk.innerHTML = '';
    if (id === 'gerstmann') return gerst();
    var type = TYPES[id] ? id : null;
    var paths = brain(type);
    tree(type);
    var rows = type ? talk(type) : null;
    if (!type) {
      var g = L.talk;
      T(g, 516, 350, '床旁四步检查（钥匙和笔）', { 'font-size': 15, class: 't-b' });
      [['自发言语', '“今天怎么来的？”→ 听流利度'], ['听理解', '“请指一下笔” → 能否执行'], ['命名', '指着钥匙问“这叫什么？”'], ['复述', '“我把钥匙放在桌上” → 照说']].forEach(function (s, i) { T(g, 516, 378 + i * 28, (i + 1) + '. ' + s[0], { 'font-size': 14, class: 't-b' }); T(g, 610, 378 + i * 28, s[1], { 'font-size': 13.5 }); });
      T(g, 516, 500, '先命名、后复述，避免提前说出答案', { 'font-size': 12.5, class: 't-mut' });
    }
    seq = { type: type, paths: paths, rows: rows };
    return { html: type ? typeHtml(type) : treeHtml(), cap: Sh.item(id).cap };
  }
  function tick(t) {
    if (!seq || !seq.paths) return;
    Object.keys(seq.paths).forEach(function (k, i) {
      var p = seq.paths[k], cyc = 2600, ph = ((t + i * 650) % cyc) / cyc, l = ph * p.len;
      var stop = p.block != null && l >= p.block;
      var q = p.p.getPointAtLength(stop ? p.block : l);
      p.dot.setAttribute('cx', q.x.toFixed(1)); p.dot.setAttribute('cy', q.y.toFixed(1));
      p.dot.setAttribute('opacity', stop ? Math.max(0, 1 - (l - p.block) / 60) : 1);
      if (p.block != null) { var bq = p.p.getPointAtLength(p.block); p.x.setAttribute('x', (bq.x + p.off[0]).toFixed(1)); p.x.setAttribute('y', (bq.y + p.off[1]).toFixed(1)); p.x.setAttribute('opacity', p.dup ? 0 : 1); }
      if (seq.type && TYPES[seq.type].garble && k === 'spont') p.dot.setAttribute('r', 5.5 + 2 * Math.sin(t / 60));
    });
    if (seq.rows) { var n = Math.floor((t - 500) / 1100); seq.rows.forEach(function (r, i) { if (i <= n && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); }
  }
  function gerst() {
    var paths = brain(null);
    Object.keys(paths).forEach(function (k) { paths[k].p.setAttribute('opacity', .15); paths[k].dot.setAttribute('opacity', 0); });
    seq = null;
    var g = S('g', { transform: 'translate(22,92)' }, L.brain); S('ellipse', { cx: 350, cy: 116, rx: 24, ry: 18, class: 'les' }, g);
    var items = [['失算', '算不出 7 + 5'], ['失写', '写不出字'], ['手指失认', '分不清哪根是中指'], ['左右失定向', '分不清左右']];
    T(L.tree, 516, 60, 'Gerstmann 综合征：优势半球角回', { 'font-size': 16, class: 't-b' });
    items.forEach(function (s, i) { var y = 110 + i * 58; S('rect', { x: 516, y: y - 26, width: 420, height: 46, rx: 10, class: 'tn on' }, L.tree); T(L.tree, 534, y + 3, s[0], { 'font-size': 17, class: 't-b', fill: 'var(--acc)' }); T(L.tree, 650, y + 3, s[1], { 'font-size': 14 }); });
    T(L.tree, 516, 360, '口诀：算、写、指、左右', { 'font-size': 16, class: 't-b' });
    Sh.block(L.tree, 516, 396, '不包括命名性失语（24.01 临床实考）。角回邻近命名区，但 Gerstmann 四联征中没有它。', { size: 14, width: 420, attrs: { class: 't-mut' } });
    return { html: '<h2>Gerstmann（古茨曼）综合征</h2><p class="en">优势半球顶叶角回</p><ul><li>失算</li><li>失写</li><li>手指失认</li><li>左右失定向</li></ul><div class="box warn"><b class="t">24.01 临床</b>表现不包括命名性失语。</div>', cap: Sh.item('gerstmann').cap };
  }
  function abil(v) { return v >= 1 ? '好' : v > 0 ? '较差' : '差'; }
  function typeHtml(k) {
    var d = TYPES[k];
    var h = '<h2>' + esc(d.name) + '</h2><p class="en">' + esc(d.key) + '</p>';
    h += '<dl class="kv"><dt>病灶</dt><dd>' + esc(d.site) + '</dd><dt>血管</dt><dd>' + esc(d.vessel) + '</dd></dl>';
    h += '<div class="tw"><table><tr><th>流利</th><th>理解</th><th>复述</th><th>命名</th></tr><tr><td>' + (d.f ? '流利' : '非流利') + '</td><td>' + abil(d.c) + '</td><td>' + abil(d.r) + '</td><td>' + abil(d.n) + '</td></tr></table></div>';
    h += '<h3>床旁对话</h3><ul>' + d.say.map(function (s) { return '<li><b>' + esc(s[0]) + '</b>：' + esc(s[1]) + '</li>'; }).join('') + '</ul>';
    if (k === 'tc-sensory') h += '<div class="box warn"><b class="t">错题本 0004</b>流利、答非所问、不能执行口头指令，却能准确复述长句 → 经皮质感觉性失语；复述也差才是 Wernicke 失语。</div>';
    if (k === 'broca' || k === 'wernicke') h += '<div class="box tip"><b class="t">对比</b>Broca“懂但说不出”，常伴右侧偏瘫（大脑中动脉上干）；Wernicke“能说但听不懂”，常无偏瘫（下干）。</div>';
    return h;
  }
  function treeHtml() {
    return '<h2>失语三问分类</h2><p class="en">流利？→ 理解好？→ 复述好？</p><ul><li>非流利 + 理解好 + 复述差 → Broca；复述好 → 经皮质运动性</li><li>非流利 + 理解差 + 复述差 → 完全性；复述好 → 混合性经皮质</li><li>流利 + 理解好 + 复述差 → 传导性；复述好 → 命名性</li><li>流利 + 理解差 + 复述差 → Wernicke；复述好 → 经皮质感觉性</li></ul><div class="box tip"><b class="t">教材的归类（p64–65）</b>外侧裂周围失语（Broca、Wernicke、传导性）：<b>都有复述障碍</b>；经皮质性失语 = 分水岭区失语：<b>复述相对保留</b>；此外还有完全性失语、命名性失语和皮质下失语（丘脑性：缄默后音量减小、可有模仿语言；内囊、壳核：流利性下降、语速慢，理解大致正常）。</div><div class="box warn"><b class="t">构音障碍不是失语</b>构音障碍只是发音含糊，语言的理解、语法、书写完全正常。</div>';
  }
  function tableHtml() {
    var h = '<div class="tw"><table><tr><th>类型</th><th>流利</th><th>理解</th><th>复述</th><th>命名</th><th>病灶</th></tr>';
    ORDER.forEach(function (k) { var d = TYPES[k]; h += '<tr><td><b>' + esc(d.short) + '</b></td><td>' + (d.f ? '流利' : '非流利') + '</td><td>' + abil(d.c) + '</td><td>' + abil(d.r) + '</td><td>' + abil(d.n) + '</td><td>' + esc(d.site) + '</td></tr>'; });
    return h + '</table></div>';
  }
  Sh.mount({
    title: '失语症分类图解',
    sub: '语言通路在哪里断了：听理解、复述、自发言语、命名四条路，加上“流利？理解？复述？”三问决策树',
    items: ITEMS, defaultId: 'tree', viewBox: '0 0 960 540',
    init: init, render: render, table: tableHtml, quiz: QUIZ
  });
})();
