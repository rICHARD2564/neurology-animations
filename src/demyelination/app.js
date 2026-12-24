(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'conduction', name: '脱髓鞘：跳跃式传导变慢、阻滞', short: '传导与病理', group: '多发性硬化', cap: 'MS 病理：白质为主、多发斑块、小静脉周围炎性浸润、髓鞘脱失而轴突相对保留（25.12 仁济）', tourMs: 13000 },
    { id: 'mri', name: 'MS 的 MRI：道森手指与时间、空间多发', short: 'MRI 与诊断', group: '多发性硬化', cap: '空间多发：脑室旁、皮层/近皮层、幕下、脊髓 ≥2 处；时间多发：新旧病灶并存或 CSF 寡克隆区带阳性', tourMs: 13000 },
    { id: 'signs', name: 'MS 的特征性表现', short: '特征表现', group: '多发性硬化', cap: '视神经炎、核间性眼肌麻痹、Lhermitte 征、Uhthoff 现象、Charcot 三主征', tourMs: 12000 },
    { id: 'course', name: 'MS 病程分型', short: '病程分型', group: '多发性硬化', cap: '80%～85% 起病为复发-缓解型；约半数在 10 年后转为继发进展型；原发进展型约 15%', tourMs: 10000 },
    { id: 'nmosd', name: 'MS 与视神经脊髓炎谱系疾病（NMOSD）', short: 'MS vs NMOSD', group: 'NMOSD 与其他', cap: 'AQP4 抗体阳性、脊髓病灶 ≥3 个椎体节段、顽固呃逆呕吐 → NMOSD；禁用 β-干扰素、芬戈莫德', tourMs: 12000 },
    { id: 'cpm', name: '脑桥中央髓鞘溶解症与 ADEM', short: 'CPM 与 ADEM', group: 'NMOSD 与其他', cap: 'CPM：低钠纠正过快 → 脑桥基底部对称脱髓鞘、四肢瘫；ADEM：感染/疫苗后单相病程', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '关于多发性硬化的病理，不正确的是', o: ['以白质受累为主', '多发性脱髓鞘斑块', '小静脉周围炎性细胞浸润', '轴突坏死为主要改变', '髓鞘脱失'], a: 3, why: 'MS 髓鞘崩解脱失而轴突相对保留（25.12 仁济原题）。', id: 'conduction', src: '25.12 仁济' },
    { q: 'MS 最常见的临床病程类型是', o: ['原发进展型', '继发进展型', '复发-缓解型', '进展复发型', '良性型'], a: 2, why: '80%～85% 的患者最初表现为复发缓解病程（表 15-1）。', id: 'course' },
    { q: '对 MS 诊断最有意义的脑脊液检查是', o: ['白细胞明显增多', '蛋白-细胞分离', '寡克隆区带阳性', '糖降低', '14-3-3 蛋白'], a: 2, why: '寡克隆区带是 IgG 鞘内合成的定性指标，欧美阳性率可达 90%，亚洲 60%～70%（p270）；可替代时间多发。', id: 'mri' },
    { q: '“道森手指”指 MS 病灶', o: ['位于皮层', '垂直于侧脑室排列的卵圆形病灶', '沿脊髓长节段分布', '基底节对称', '小脑齿状核'], a: 1, why: 'T2/FLAIR 上垂直于侧脑室体部的卵圆形高信号。', id: 'mri' },
    { q: '低头屈颈时自颈部沿脊柱向下放射的触电样感，称', o: ['Uhthoff 现象', 'Lhermitte 征', 'Romberg 征', 'Babinski 征', 'Kernig 征'], a: 1, why: '颈髓后索病变，多见于 MS。', id: 'signs' },
    { q: '洗热水澡后 MS 患者症状一过性加重，称为', o: ['Lhermitte 征', 'Uhthoff 现象', '反跳现象', '开-关现象', '剂末现象'], a: 1, why: '体温升高使脱髓鞘段传导阻滞。', id: 'signs' },
    { q: '青年人双侧核间性眼肌麻痹，最应考虑', o: ['脑干梗死', '多发性硬化', '重症肌无力', '糖尿病动眼神经麻痹', '甲亢眼病'], a: 1, why: '老年单侧 INO 多为梗死，青年双侧 INO 高度提示 MS。', id: 'signs' },
    { q: 'NMOSD 的特异性抗体是', o: ['AChR 抗体', 'AQP4-IgG', '抗 NMDAR 抗体', 'GQ1b 抗体', 'MOG 抗体'], a: 1, why: '靶向星形胶质细胞足突的水通道蛋白 4。', id: 'nmosd' },
    { q: 'NMOSD 脊髓 MRI 的典型表现是', o: ['短节段偏心病灶', '≥3 个连续椎体节段的长节段横贯性病灶', '无病灶', '仅后索受累', '脊髓萎缩'], a: 1, why: '长节段（多 ≥3 个椎体节段）、横贯性，多在脊髓中央；MS 是短节段、偏侧的病灶（表 15-3）。', id: 'nmosd' },
    { q: 'NMOSD 预防复发应避免使用', o: ['利妥昔单抗', '硫唑嘌呤', 'β-干扰素', '吗替麦考酚酯', '小剂量激素'], a: 2, why: 'β-干扰素、芬戈莫德可加重 NMOSD。', id: 'nmosd' },
    { q: '顽固性呃逆、恶心、呕吐，伴视神经炎，提示', o: ['MS', 'NMOSD 极后区综合征', 'Wallenberg 综合征', '偏头痛', '胃肠炎'], a: 1, id: 'nmosd', why: '延髓极后区（area postrema）受累。' },
    { q: 'MS 急性复发期首选', o: ['β-干扰素', '大剂量甲泼尼龙冲击', '芬戈莫德', '血浆置换', '对症治疗即可'], a: 1, why: '500–1000 mg/d × 3–5 d 后口服渐减；激素无效可血浆置换。', id: 'course' },
    { q: '脑桥中央髓鞘溶解症最常见的诱因是', o: ['高血压', '低钠血症纠正过快', '低钾血症', '高血糖', '感染'], a: 1, why: '纠正低钠要慢：每小时血钠升高不超过 1 mmol/L，24 h 不超过 10 mmol/L（p282）；还见于慢性酒精中毒晚期和严重全身性疾病。', id: 'cpm' },
    { q: '儿童接种疫苗 2 周后急性发热、意识障碍、多灶神经缺损，单相病程，最可能是', o: ['MS', 'ADEM', 'NMOSD', '病毒性脑膜炎', 'GBS'], a: 1, id: 'cpm', why: 'ADEM：脑病 + 多灶性，大剂量激素冲击。' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ conduction: rCond, mri: rMri, signs: rSigns, course: rCourse, nmosd: rNmo, cpm: rCpm })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  /* ---------- 传导 ---------- */
  // 有髓纤维：轴突 + 一节节髓鞘（两端收口、外层纹理）；plaque 为真时中间两节脱失
  function axon(g, y, plaque) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, MY = mx('#e6c987', 80, 'var(--pan)'), G = S('g', { class: 'flat' }, g), nodes = [], i; A.tube(G, 'M44,' + y + ' H886', 13, mx('var(--nerve)', 70, 'var(--cortex)'), { ends: [1, 1] });
    for (i = 0; i < 8; i++) {
      var x = 70 + i * 104, lost = plaque && (i === 3 || i === 4), a = x + 8, b = x + 96; nodes.push(x);
      if (lost) { [[a + 6, y - 15, 5], [a + 26, y - 19, 7], [a + 50, y - 15, 5], [a + 70, y - 18, 6], [a + 14, y + 17, 6], [a + 40, y + 16, 4.6], [a + 62, y + 19, 6.4]].forEach(function (p, k) { S('path', { d: A.ell(p[0], p[1], p[2], p[2] * .72), fill: MY, 'fill-opacity': .5, stroke: mx(MY, 46, DK), 'stroke-width': .9, 'stroke-dasharray': '3 2' }, G); }); continue; }
      [-1, 1].forEach(function (k) { var q = A.solid(G, 'M' + a + ',' + (y + k * 7) + ' C' + (a + 3) + ',' + (y + k * 19) + ' ' + (a + 12) + ',' + (y + k * 23) + ' ' + (a + 22) + ',' + (y + k * 23) + ' H' + (b - 22) + ' C' + (b - 12) + ',' + (y + k * 23) + ' ' + (b - 3) + ',' + (y + k * 19) + ' ' + b + ',' + (y + k * 7) + ' Z', MY, { ao: 7, rim: 1.8, sw: 1.1 }); A.line(q.inner, [11, 14.6, 18.2].map(function (h) { return 'M' + (a + 2) + ',' + (y + k * 8) + ' C' + (a + 8) + ',' + (y + k * h) + ' ' + (a + 14) + ',' + (y + k * h) + ' ' + (a + 22) + ',' + (y + k * h) + ' H' + (b - 22) + ' C' + (b - 14) + ',' + (y + k * h) + ' ' + (b - 8) + ',' + (y + k * h) + ' ' + (b - 2) + ',' + (y + k * 8); }).join(' '), mx(MY, 52, DK), .9, .6); });
    }
    nodes.push(70 + 8 * 104); return nodes;
  }
  function rCond() {
    var g = L.root;
    T(g, 24, 36, '有髓纤维：动作电位在郎飞结间“跳跃”', { 'font-size': 18, class: 't-b' });
    T(g, 60, 96, '正常髓鞘', { 'font-size': 15, class: 't-b', fill: 'var(--ok)' });
    var n1 = axon(g, 140, false);
    T(g, 60, 246, 'MS 斑块：髓鞘脱失，轴突仍在', { 'font-size': 15, class: 't-b', fill: 'var(--lesion)' });
    var n2 = axon(g, 290, true);
    S('rect', { x: 382, y: 256, width: 210, height: 68, rx: 14, class: 'plq' }, g);
    // 小静脉 + 炎性细胞
    S('path', { d: 'M420,350 C450,340 520,340 560,352', fill: 'none', stroke: '#6b4aa8', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
    [[430, 336], [455, 330], [500, 330], [530, 334], [548, 344], [470, 362], [515, 364]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4.5, fill: 'var(--org)' }, g); });
    T(g, 576, 360, '小静脉周围炎性细胞浸润', { 'font-size': 12.5, fill: 'var(--org)' });
    seq.p1 = S('circle', { r: 10, class: 'ap' }, g); seq.p2 = S('circle', { r: 10, class: 'ap' }, g);
    seq.t1 = T(g, 896, 146, '', { 'font-size': 13, class: 't-b', fill: 'var(--ok)' });
    seq.t2 = T(g, 896, 296, '', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' });
    seq.heat = T(g, 640, 246, '', { 'font-size': 14, class: 't-b', fill: 'var(--org)' });
    var pts = ['病理：白质为主、多发脱髓鞘斑块、小静脉周围炎性细胞浸润、髓鞘崩解而轴突相对保留', '脱髓鞘段传导减慢（VEP 潜伏期延长）甚至阻滞 → 症状；髓鞘修复后可缓解', '体温升高时脱髓鞘段更易阻滞 → Uhthoff 现象（热浴后一过性加重）'];
    var y = 410; pts.forEach(function (s, i) { y = Sh.block(g, 40, y, '• ' + s, { size: 15, width: 880, attrs: i === 0 ? { class: 't-b' } : {} }) + 6; });
    function jump(nodes, u) { var k = Math.min(nodes.length - 1, Math.floor(u)), f = u - k; var a = nodes[k], b = nodes[Math.min(nodes.length - 1, k + 1)]; return a + (b - a) * Math.min(1, f * 3); }
    seq.tick = function (t) {
      var cyc = 4300, n = Math.floor(t / cyc), ph = t % cyc, hot = n % 3 === 2;
      seq.heat.textContent = hot ? '体温升高 → 斑块处传导阻滞' : '';
      var u1 = ph / 180; seq.p1.setAttribute('cx', jump(n1, Math.min(8, u1)).toFixed(1)); seq.p1.setAttribute('cy', 140); seq.p1.setAttribute('opacity', u1 < 8.6 ? 1 : 0);
      seq.t1.textContent = u1 >= 8 ? '到达：快' : '';
      // 斑块段（结 3→5）连续缓慢传导
      var x2, op = 1;
      if (ph < 3 * 180) x2 = jump(n2, ph / 180);
      else if (ph < 3 * 180 + 1900) { var f = (ph - 540) / 1900; x2 = n2[3] + (n2[5] - n2[3]) * f; if (hot && f > .45) { x2 = n2[3] + (n2[5] - n2[3]) * .45; op = Math.max(0, 1 - (f - .45) * 4); } }
      else { if (hot) { x2 = n2[3] + (n2[5] - n2[3]) * .45; op = 0; } else x2 = jump(n2, 5 + (ph - 2440) / 180); }
      seq.p2.setAttribute('cx', Math.min(902, x2).toFixed(1)); seq.p2.setAttribute('cy', 290); seq.p2.setAttribute('opacity', op);
      seq.t2.textContent = !hot && ph > 2440 + 3 * 180 ? '到达：慢' : hot && ph > 1600 ? '阻滞' : '';
    };
  }
  /* ---------- MRI ---------- */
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
  /* ---------- 矢状位 FLAIR：同一张切面，换成磁共振的灰阶（脑脊液黑、灰质略亮于白质、骨皮质黑、头皮脂肪亮） ---------- */
  function plSagMri(g, m, clip) {
    var W = S('g', { class: 'flat', style: '--bone:#161616;--wm:#6f6f6f;--cortex:#8c8c8c;--gm:#939393;--csf:#0b0b0b;--csf-edge:#303030;--dura:#2c2c2c;--vein:#202020;--blood:#6a6a6a;--hi:#fff;--lo:#000' }, g), id = 'mriC'; S('rect', { x: clip[0], y: clip[1], width: clip[2], height: clip[3], rx: 8, fill: '#050505' }, W); S('rect', { x: clip[0], y: clip[1], width: clip[2], height: clip[3], rx: 8 }, S('clipPath', { id: id }, W));
    var I = S('g', { 'clip-path': 'url(#' + id + ')' }, W), sk = Med.path(Med.SK, m); S('path', { d: sk, fill: 'none', stroke: '#8f8f8f', 'stroke-width': 15, 'stroke-linejoin': 'round', filter: window.Atlas.blur(1.2) }, I); S('path', { d: sk, fill: 'none', stroke: '#0c0c0c', 'stroke-width': 5 }, I);
    Med.head(I, m, { k: 1, csf: 1, cp: false, vc: '#0a0a0a', sss: false });
    [].forEach.call(W.querySelectorAll('[fill^="url(#ag-"]'), function (e) { var gr = document.getElementById(e.getAttribute('fill').slice(5, -1)); if (gr) e.setAttribute('fill', gr.children[1].getAttribute('style').slice(11)); });   // 渐变里的颜色不跟着局部变量走，换成纯色
    var GY = { '--bone': '#161616', '--wm': '#6f6f6f', '--cortex': '#8c8c8c', '--gm': '#939393', '--csf': '#0b0b0b', '--csf-edge': '#303030', '--dura': '#2c2c2c', '--vein': '#202020', '--blood': '#6a6a6a', '--hi': '#ffffff', '--lo': '#000000' };   // 颜色全部写死成灰阶，不受深浅主题影响
    [].forEach.call(W.querySelectorAll('*'), function (e) { ['fill', 'stroke'].forEach(function (a) { var v = e.getAttribute(a); if (v && v.indexOf('var(--') >= 0) e.setAttribute(a, v.replace(/var\((--[a-z0-9-]+)\)/g, function (q, k) { return GY[k] || q; }).replace(/#0d2036/g, '#0b0b0b')); }); });
    return I;
  }
  function rMri() {
    var g = L.root;
    T(g, 24, 36, 'T2/FLAIR 矢状位示意', { 'font-size': 18, class: 't-b' });
    var mm = function (x, y) { return [66 + (x - 24) * .98, 92 + (y - 6) * 1.14]; }; plSagMri(g, mm, [24, 52, 500, 468]);
    T(g, mm(300, 0)[0], mm(0, 118)[1], '侧脑室', { 'font-size': 12, 'text-anchor': 'middle', fill: '#e6e6e6' });
    var L1 = [[172, 100, -58, 0, 0], [214, 88, -76, 0, 0], [282, 86, -96, 0, 0], [326, 94, -112, 1, 0], [72, 74, -34, 1, 1], [392, 78, 48, 2, 1], [262, 226, 10, 2, 2], [314, 344, 86, 2, 3]].map(function (l) { var p = mm(l[0], l[1]); return { x: p[0], y: p[1], a: l[2], t: l[3], k: l[4] }; });
    seq.les = L1.map(function (l) {
      var G = S('g', { opacity: 0, transform: 'translate(' + l.x + ',' + l.y + ') rotate(' + l.a + ')' }, g);
      S('ellipse', { cx: 0, cy: 0, rx: 16, ry: 8, fill: '#f4f4f4' }, G);
      var ring = S('ellipse', { cx: 0, cy: 0, rx: 18, ry: 10, fill: 'none', stroke: 'var(--sym)', 'stroke-width': 2.4, opacity: 0 }, G);
      return { g: G, ring: ring, t: l.t, k: l.k };
    });
    T(g, mm(344, 0)[0], mm(0, 352)[1], '颈髓', { 'font-size': 12, fill: '#d8d8d8' });
    var D = ['脑室旁（道森手指）', '皮层/近皮层', '幕下（脑干、小脑）', '脊髓'];
    T(g, 540, 70, '空间多发（DIS）：≥2 个部位', { 'font-size': 16, class: 't-b' });
    seq.dis = D.map(function (d, i) { var G = S('g', { opacity: .35 }, g); T(G, 560, 102 + i * 30, '✓ ' + d, { 'font-size': 15 }); return G; });
    T(g, 540, 248, '时间多发（DIT）', { 'font-size': 16, class: 't-b' });
    seq.dit = T(g, 560, 278, '', { 'font-size': 14.5, fill: 'var(--sym)' });
    Sh.block(g, 560, 304, '再次发作；或新发 T2 病灶；或强化（新）与不强化（旧）病灶并存；CSF 寡克隆区带阳性可替代', { size: 13.5, width: 370, attrs: { class: 't-mut' } });
    // OB 电泳
    T(g, 540, 400, 'CSF 寡克隆区带（OB）', { 'font-size': 15, class: 't-b' });
    S('rect', { x: 560, y: 414, width: 60, height: 100, rx: 6, class: 'gel' }, g); S('rect', { x: 640, y: 414, width: 60, height: 100, rx: 6, class: 'gel' }, g);
    seq.bands = [436, 450, 461, 474, 488].map(function (y) { return S('rect', { x: 566, y: y, width: 48, height: 4, rx: 2, fill: '#3cd17a', opacity: 0 }, g); });
    T(g, 590, 530, '脑脊液', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, 670, 530, '血清', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    Sh.block(g, 720, 440, 'CSF 有、血清无 → 鞘内合成 IgG（阳性率：欧美约 90%，亚洲 60%～70%）', { size: 13.5, width: 220 });
    seq.tick = function (t) {
      var stage = t < 3500 ? 0 : t < 7000 ? 1 : 2;
      seq.les.forEach(function (l) {
        var on = l.t <= stage; if (on && !l.__on) { l.__on = 1; Sh.fade(l.g, 1, 500); }
        l.ring.setAttribute('opacity', on && l.t === stage && stage > 0 ? (.6 + .4 * Math.sin(t / 200)).toFixed(2) : 0);
        if (on) seq.dis[l.k].setAttribute('opacity', 1);
      });
      seq.dit.textContent = stage === 0 ? '首次发作' : '第 ' + (stage + 1) + ' 次发作：黄圈 = 强化的新病灶';
      seq.bands.forEach(function (b, i) { b.setAttribute('opacity', t > 8500 + i * 250 ? .9 : 0); });
    };
  }
  /* ---------- 表现 ---------- */
  function eyePair(g, x, y) {
    var E = [];
    [-60, 60].forEach(function (dx) { var e = window.Atlas.eyeball(g, x + dx, y, 42, dx < 0 ? -1 : 1), X = x + dx; window.Atlas.brow(g, X, y - 42, 38, dx < 0 ? -1 : 1); E.push({ ir: { setAttribute: function (k, v) { e.iris.setAttribute('transform', 'translate(' + (v - X) + ',0)'); } }, pu: { setAttribute: function () { } }, x: X }); });
    return E;
  }
  function rSigns() {
    var g = L.root;
    var P = [['核间性眼肌麻痹（INO）', '向右看：左眼不能内收、右眼外展时眼震 → 左侧内侧纵束（MLF）病变；双侧 INO 提示 MS'], ['视神经炎', '单眼视力急性下降 + 眼球转动痛，中心暗点；常为首发'], ['Lhermitte 征', '低头屈颈时，触电样感自颈部沿脊柱向下放射（颈髓后索）'], ['Uhthoff 现象', '体温升高、洗热水澡、运动后症状一过性加重']];
    P.forEach(function (p, i) { var x = 20 + (i % 2) * 470, y = 50 + Math.floor(i / 2) * 236; S('rect', { x: x, y: y, width: 450, height: 222, rx: 12, class: 'pc' }, g); T(g, x + 16, y + 28, p[0], { 'font-size': 16, class: 't-b', fill: 'var(--acc)' }); Sh.block(g, x + 16, y + 172, p[1], { size: 13.5, width: 420 }); });
    seq.eyes = eyePair(g, 245, 130);
    T(g, 185, 172, '左眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, 305, 172, '右眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    seq.gaze = T(g, 400, 136, '', { 'font-size': 14, class: 't-b' });
    // 视神经炎
    S('ellipse', { cx: 600, cy: 140, rx: 66, ry: 48, class: 'vfb' }, g); S('ellipse', { cx: 760, cy: 140, rx: 66, ry: 48, class: 'vfb' }, g);
    seq.cs = S('circle', { cx: 760, cy: 140, r: 0, fill: '#262626', opacity: .85 }, g);
    T(g, 600, 204, '左眼视野', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, 760, 204, '右眼：中心暗点', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    // Lhermitte
    var lc = S('clipPath', { id: 'lhclip' }, g); S('rect', { x: 26, y: 292, width: 438, height: 152 }, lc); var lg = S('g', { 'clip-path': 'url(#lhclip)' }, g), lman = window.Walker.side(lg, 170, 574, .82, { nose: 1 });
    seq.lh = function (b) { lman({ lean: 2, head: 52 * b, F: { h: 0, k: 0, a: 0 }, B: { h: 0, k: 0, a: 0 }, aF: { s: 6, e: 14 }, aB: { s: -4, e: 14 } }); };
    seq.spine = S('path', { d: 'M165,356 C160,376 163,400 163,442', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .55 }, lg); seq.bolt = [0, 1, 2].map(function () { return S('path', { fill: 'none', stroke: '#f2b400', 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, lg); }); seq.lhT = T(g, 250, 372, '', { 'font-size': 14.5, class: 't-b' }); seq.lhT2 = T(g, 250, 396, '', { 'font-size': 13, class: 't-mut' });
    // Uhthoff
    S('rect', { x: 600, y: 312, width: 18, height: 116, rx: 9, fill: 'color-mix(in srgb,var(--ink) 9%,transparent)', stroke: 'var(--mut)', 'stroke-width': 1.4 }, g); [0, 1, 2, 3, 4].forEach(function (i) { S('path', { d: 'M622,' + (328 + i * 21) + ' h' + (i % 2 ? 5 : 8), stroke: 'var(--mut)', 'stroke-width': 1 }, g); }); S('circle', { cx: 609, cy: 430, r: 11, fill: 'var(--lesion)', stroke: 'var(--mut)', 'stroke-width': 1.4 }, g);
    seq.therm = S('rect', { x: 604, y: 420, width: 10, height: 0, rx: 5, fill: 'var(--lesion)' }, g);
    seq.temp = T(g, 642, 380, '', { 'font-size': 16, class: 't-b' });
    seq.sym = T(g, 760, 380, '', { 'font-size': 15, class: 't-b', fill: 'var(--lesion)' });
    T(g, 480, 530, 'Charcot 三主征：眼震 + 意向性震颤 + 吟诗样语言（小脑/脑干）', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.tick = function (t) {
      var ph = (t % 4000) / 4000, look = ph > .15 && ph < .85;
      var dxL = look ? 0 : 0, dxR = look ? 20 : 0, ny = look ? 4 * Math.sin(t / 45) : 0;
      // 向右看：右眼外展 + 眼震，左眼不能内收
      seq.eyes[0].ir.setAttribute('cx', seq.eyes[0].x + dxL); seq.eyes[0].pu.setAttribute('cx', seq.eyes[0].x + dxL);
      seq.eyes[1].ir.setAttribute('cx', (seq.eyes[1].x + dxR + ny).toFixed(1)); seq.eyes[1].pu.setAttribute('cx', (seq.eyes[1].x + dxR + ny).toFixed(1));
      seq.gaze.textContent = look ? '→ 向右看' : '';
      seq.cs.setAttribute('r', (20 + 8 * Math.sin(t / 700)).toFixed(1));
      var fl = (t % 3000) / 3000, bend = fl > .2 && fl < .75 ? Math.min(1, (fl - .2) / .15) : 0;
      seq.lh(bend); seq.bolt.forEach(function (b, k) { var q = (t / 700 + k / 3) % 1, yy = 350 + 84 * q; b.setAttribute('d', 'M' + 152 + ',' + yy.toFixed(1) + ' l9,9 l-8,3 l10,12'); b.setAttribute('opacity', bend >= 1 ? (1 - q * .6).toFixed(2) : 0); }); seq.lhT.textContent = bend >= 1 ? '低头：像过电一样往下窜' : '抬头：没感觉'; seq.lhT.setAttribute('fill', bend >= 1 ? 'var(--lesion)' : 'var(--mut)'); seq.lhT2.textContent = bend >= 1 ? '脱髓鞘的颈髓后索一牵就放电' : '';
      var h = Math.min(1, (t % 6000) / 4000);
      seq.therm.setAttribute('height', (100 * h).toFixed(1)); seq.therm.setAttribute('y', (420 - 100 * h).toFixed(1));
      seq.temp.textContent = (36.5 + 2.2 * h).toFixed(1) + ' ℃';
      seq.sym.textContent = h > .6 ? '视物模糊、无力加重' : '';
    };
  }
  /* ---------- 病程 ---------- */
  function rCourse() {
    var g = L.root;
    T(g, 24, 36, '残疾程度随时间变化', { 'font-size': 18, class: 't-b' });
    var C = [['复发-缓解型（RRMS，80%～85%）', 'var(--acc)', [[0, 0], [8, 0], [10, 55], [16, 10], [30, 10], [32, 70], [40, 25], [56, 25], [58, 80], [66, 35], [80, 35]]], ['继发进展型（SPMS，约半数 RRMS 在约 10 年后转入）', 'var(--org)', [[0, 0], [8, 0], [10, 50], [16, 12], [30, 12], [32, 60], [40, 30], [50, 40], [80, 120]]], ['原发进展型（PPMS，约 15%）', 'var(--lesion)', [[0, 0], [80, 120]]]];
    seq.c = C.map(function (c, i) {
      var y0 = 80 + i * 150, G = S('g', null, g);
      T(G, 40, y0, c[0], { 'font-size': 15, class: 't-b', fill: c[1] });
      S('line', { x1: 40, y1: y0 + 120, x2: 600, y2: y0 + 120, stroke: 'var(--mut)' }, G); S('line', { x1: 40, y1: y0 + 10, x2: 40, y2: y0 + 120, stroke: 'var(--mut)' }, G);
      var d = c[2].map(function (p, k) { return (k ? 'L' : 'M') + (40 + p[0] * 7) + ',' + (y0 + 120 - p[1] * .85); }).join(' ');
      var path = S('path', { d: d, fill: 'none', stroke: c[1], 'stroke-width': 3 }, G);
      var len = path.getTotalLength(); path.setAttribute('stroke-dasharray', len); path.setAttribute('stroke-dashoffset', len);
      return { p: path, len: len };
    });
    T(g, 600, 520, '时间 →', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    var pts = ['复发：急性发作，持续 ≥24 h', '急性期首选大剂量甲泼尼龙冲击：1 g/d 静滴 3～5 天；无效或妊娠、哺乳期用 IVIg 或血浆置换', '缓解期：疾病修正治疗（DMT）——β-干扰素、特立氟胺、芬戈莫德、西尼莫德、奥法妥木单抗等', '目标：减少复发、延缓残疾进展'];
    var y = 110; pts.forEach(function (s, i) { y = Sh.block(g, 640, y, '• ' + s, { size: 14.5, width: 300, attrs: i === 1 ? { class: 't-b' } : {} }) + 10; });
    seq.tick = function (t) { seq.c.forEach(function (c, i) { var f = Math.max(0, Math.min(1, (t - 300 - i * 1500) / 3500)); c.p.setAttribute('stroke-dashoffset', (c.len * (1 - f)).toFixed(1)); }); };
  }
  /* ---------- NMOSD ---------- */
  function cord(g, x, label, from, to, color) {
    T(g, x + 30, 74, label, { 'font-size': 15, 'text-anchor': 'middle', class: 't-b', fill: color });
    for (var i = 0; i < 8; i++) { S('rect', { x: x - 30, y: 90 + i * 44, width: 26, height: 38, rx: 6, class: 'vb' }, g); T(g, x - 40, 114 + i * 44, 'C' + (i + 1), { 'font-size': 11, 'text-anchor': 'end', class: 't-mut' }); }
    S('rect', { x: x + 10, y: 86, width: 40, height: 356, rx: 18, class: 'cordp' }, g);
    var les = S('rect', { x: x + 16, y: 90 + from * 44, width: 28, height: 0, rx: 12, class: 'lesc' }, g);
    return { el: les, y0: 90 + from * 44, h: (to - from) * 44 };
  }
  function rNmo() {
    var g = L.root;
    T(g, 24, 36, '脊髓 MRI 矢状位：病灶有多长', { 'font-size': 18, class: 't-b' });
    seq.ms = cord(g, 90, 'MS', 2, 3.1, 'var(--acc)');
    seq.nm = cord(g, 270, 'NMOSD', 1.2, 6.3, 'var(--cn)');
    seq.lab1 = T(g, 140, 470, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    seq.lab2 = T(g, 300, 470, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--cn)' });
    T(g, 220, 500, '短节段、偏心  vs  ≥3 个椎体节段、中央灰质', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var rows = [['', 'MS', 'NMOSD'], ['抗体', 'AQP4 阴性', 'AQP4-IgG 阳性'], ['人群', '欧美多；中位 29 岁', '女 : 男（5～11）: 1'], ['视神经', '单侧、较轻', '双侧、重，可致盲'], ['脊髓', '短节段、偏侧', '长节段：多 ≥3 个椎体节段'], ['脑', '脑室旁、近皮层、幕下', '极后区：顽固呃逆、呕吐'], ['CSF OB', '欧美约 90%，亚洲 60%～70%', '很少检出'], ['预防复发', 'β-干扰素、芬戈莫德等', '硫唑嘌呤、吗替麦考酚酯、利妥昔单抗等']];
    seq.rows = rows.map(function (r, i) {
      var y = 70 + i * 54, G = S('g', { opacity: i ? 0 : 1 }, g);
      if (i) S('rect', { x: 430, y: y - 24, width: 510, height: 48, rx: 8, class: 'pc' }, G);
      T(G, 444, y + 4, r[0], { 'font-size': 13.5, class: 't-b' });
      Sh.block(G, 530, y + (i && r[1].length > 12 ? -4 : 4), r[1], { size: 13.5, width: 170, attrs: !i ? { class: 't-b', fill: 'var(--acc)' } : {} });
      Sh.block(G, 714, y + (i && r[2].length > 15 ? -4 : 4), r[2], { size: 13.5, width: 220, attrs: !i ? { class: 't-b', fill: 'var(--cn)' } : {} });
      return G;
    });
    T(g, 430, 500, '治 MS 的 β-干扰素、芬戈莫德可能加重 NMOSD，先查 AQP4 抗体再用药', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' });
    seq.tick = function (t) {
      var f = Math.min(1, t / 2500);
      [seq.ms, seq.nm].forEach(function (c) { c.el.setAttribute('height', (c.h * f).toFixed(1)); });
      var segs = Math.round(5.1 * f); seq.lab1.textContent = t > 2500 ? '约 1 个节段' : ''; seq.lab2.textContent = t > 600 ? '跨 ' + Math.max(1, segs) + ' 个节段' : '';
      fadeIn(seq.rows.slice(1), t, 2600, 800);
    };
  }
  /* ---------- CPM 与 ADEM ---------- */
  function rCpm() {
    var g = L.root;
    T(g, 24, 36, '低钠血症纠正太快 → 脑桥中央髓鞘溶解', { 'font-size': 18, class: 't-b' });
    var X0 = 60, Y0 = 300, W = 360, H = 200, sx = function (h) { return X0 + h / 48 * W; }, sy = function (na) { return Y0 - (na - 105) / 30 * H; };
    S('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, stroke: 'var(--mut)' }, g); S('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, stroke: 'var(--mut)' }, g);
    [0, 24, 48].forEach(function (h) { T(g, sx(h), Y0 + 18, h + ' h', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); });
    [110, 120, 130].forEach(function (n) { T(g, X0 - 8, sy(n) + 4, String(n), { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' }); });
    T(g, X0, Y0 - H - 10, '血钠 mmol/L', { 'font-size': 12, class: 't-mut' });
    seq.safe = S('path', { d: 'M' + sx(0) + ',' + sy(110) + ' L' + sx(24) + ',' + sy(118) + ' L' + sx(48) + ',' + sy(126), fill: 'none', stroke: 'var(--ok)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, g);
    seq.fast = S('path', { fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 3.4 }, g);
    T(g, sx(48) - 4, sy(114), '安全：24 h 不超过 10', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-b', fill: 'var(--ok)' });
    seq.fl = T(g, X0 + 12, sy(131), '', { 'font-size': 12.5, class: 't-b', fill: 'var(--lesion)' });
    // 脑桥
    var p = S('g', { transform: 'translate(560,190)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 110, ry: 88, fill: '#7d7d7d' }, p);
    S('ellipse', { cx: 0, cy: -60, rx: 34, ry: 14, fill: '#1a1a1a' }, p);
    seq.pl = S('path', { d: 'M-50,-6 C-40,-30 -14,-30 0,-12 C14,-30 40,-30 50,-6 C46,30 20,46 0,40 C-20,46 -46,30 -50,-6 Z', fill: '#f4f4f4', opacity: 0 }, p);
    T(g, 560, 300, 'T2：脑桥中央对称高信号（三叉戟/蝙蝠翼）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.cpmT = S('g', { opacity: 0 }, g);
    Sh.block(seq.cpmT, 690, 110, '假性延髓麻痹、中枢性四肢瘫、意识障碍，重者缄默；首位病因是慢性低钠快速纠正，其次酒精中毒。预防：缓慢纠正低钠。', { size: 14, width: 250 });
    var c2 = S('g', null, g);
    S('rect', { x: 24, y: 344, width: 916, height: 168, rx: 12, class: 'pc' }, c2);
    T(c2, 40, 372, '急性播散性脑脊髓炎（ADEM）', { 'font-size': 16, class: 't-b', fill: 'var(--acc)' });
    var y = 400; ['儿童和青壮年多见；感染（出疹性病毒）或疫苗接种后 1～2 周急性起病', '单相病程；多灶神经缺损 + 脑病（意识障碍、行为改变），常发热', 'MRI：白质与灰质（丘脑、基底节）多发大片不对称病灶', '治疗：大剂量糖皮质激素冲击；无效用 IVIg 或血浆置换'].forEach(function (s) { y = Sh.block(c2, 40, y, '• ' + s, { size: 14, width: 880 }) + 4; });
    seq.tick = function (t) {
      var f = Math.min(1, t / 3500), h = 48 * f, na = 110 + 22 * Math.min(1, h / 24) + 2 * Math.max(0, (h - 24) / 24);
      var d = 'M' + sx(0) + ',' + sy(110); for (var k = 1; k <= 20; k++) { var hh = h * k / 20, nn = 110 + 22 * Math.min(1, hh / 24) + 2 * Math.max(0, (hh - 24) / 24); d += ' L' + sx(hh).toFixed(1) + ',' + sy(nn).toFixed(1); }
      seq.fast.setAttribute('d', d);
      seq.fl.textContent = h > 12 ? '过快：24 h 升 22' : '';
      var o = Math.max(0, Math.min(1, (t - 4200) / 1500)); seq.pl.setAttribute('opacity', o.toFixed(2));
      if (t > 5000 && !seq.cpmT.__on) { seq.cpmT.__on = 1; Sh.fade(seq.cpmT, 1, 400); }
    };
  }
  var TABLE = '<h2>MS 与 NMOSD 鉴别</h2><p class="en">教材表 15-3，p275–276</p><div class="tw"><table><tr><th></th><th>MS</th><th>NMOSD</th></tr><tr><td>抗体、标志物</td><td>AQP4 阴性；脑脊液特异性寡克隆区带阳性（欧美约 90%，亚洲 60%～70%）</td><td><b>AQP4-IgG 阳性</b>；寡克隆区带很少检出</td></tr><tr><td>人群</td><td>北美、西欧、澳大利亚多发；女 : 男 = 2 : 1</td><td>东亚人群及黑种人多发；女 : 男 =（5～11）: 1</td></tr><tr><td>发病年龄</td><td>中位 29 岁；儿童和 50 岁以上少见</td><td>5～50 岁多见，中位 <b>39 岁</b></td></tr><tr><td>病程</td><td>复发缓解型或慢性进展型</td><td>复发型多见，较严重</td></tr><tr><td>症状</td><td>视神经炎、部分性脊髓炎、脑干或小脑症状、疲劳；Lhermitte 征、INO、Uhthoff 现象</td><td>视神经炎（重、可致盲）、长节段横贯性脊髓炎、<b>极后区综合征</b>（顽固呃逆、呕吐）、急性间脑综合征</td></tr><tr><td>脊髓 MRI</td><td><b>短节段</b>、偏侧、非横贯</td><td><b>长节段（多 ≥3 个椎体节段）</b>，颈段、颈胸段多，横贯，急性期肿胀、亮斑样强化</td></tr><tr><td>视神经 MRI</td><td>短节段或未见异常</td><td>病变长（超过视神经 1/2），后段或视交叉易受累</td></tr><tr><td>颅脑 MRI</td><td>脑室旁、近皮质圆形或类圆形，<b>直角脱髓鞘征</b>，急性期环形或开环强化</td><td>可无病变；极后区、第三和第四脑室、导水管、丘脑、下丘脑；弥漫、边界欠清</td></tr><tr><td>脑脊液</td><td>白细胞轻度增多（&lt;50%）；IgG 指数多<b>增高</b></td><td>白细胞增多常见（>70%）；IgG 指数多<b>正常</b></td></tr><tr><td>预防复发</td><td>β-干扰素、芬戈莫德等疾病修正治疗</td><td>硫唑嘌呤、吗替麦考酚酯、利妥昔单抗等免疫抑制剂和单抗；β-干扰素、芬戈莫德、那他珠单抗<b>可能加重，不推荐</b></td></tr></table></div>';
  var HTML = {
    conduction: '<h2>MS 病理</h2><ul><li>中枢神经系统白质为主</li><li>多发性脱髓鞘斑块</li><li>小静脉周围炎性细胞浸润</li><li>髓鞘崩解脱失，<b>轴突相对保留</b></li></ul><div class="box warn"><b class="t">25.12 仁济</b>关于 MS 病理不正确的是“轴突坏死”。</div>',
    mri: '<h2>MS 诊断</h2><ul><li>空间多发（DIS）：脑室旁、皮层/近皮层、幕下、脊髓中 ≥2 处</li><li>时间多发（DIT）：再次发作，或新发病灶，或强化与非强化病灶并存；CSF OB 阳性可替代</li><li>MRI：垂直于侧脑室的卵圆形病灶（道森手指）</li><li>VEP 潜伏期延长可发现亚临床视神经病灶</li></ul>',
    signs: '<h2>MS 特征表现</h2><ul><li>视神经炎：单眼视力下降 + 眼球转动痛</li><li>核间性眼肌麻痹：双侧 INO 高度提示 MS</li><li>Lhermitte 征：屈颈触电感（颈髓后索）</li><li>Uhthoff 现象：体温升高症状加重</li><li>Charcot 三主征：眼震、意向性震颤、吟诗样语言</li><li>痛性痉挛（强直性痉挛）</li></ul>',
    course: '<h2>病程与治疗</h2><ul><li>复发-缓解型最常见（80%～85%）；约半数在 10 年后转为继发进展型；原发进展型约 15%（表 15-1）</li><li>急性期：大剂量甲泼尼龙冲击（首选，大剂量、短疗程）；激素无效或妊娠、哺乳期用 IVIg 或血浆置换</li><li>缓解期：DMT（β-干扰素、特立氟胺、芬戈莫德等）</li></ul>',
    nmosd: TABLE,
    cpm: '<h2>CPM 与 ADEM</h2><div class="tw"><table><tr><th></th><th>CPM</th><th>ADEM</th></tr><tr><td>诱因</td><td>低钠纠正过快、酒精中毒</td><td>感染/疫苗后 1–2 周</td></tr><tr><td>人群</td><td>任何年龄，儿童也不少见</td><td>儿童和青壮年</td></tr><tr><td>表现</td><td>假性延髓麻痹、中枢性四肢瘫、意识障碍；MRI 蝙蝠翅样病灶</td><td>脑病 + 多灶缺损，单相</td></tr><tr><td>处理</td><td>预防：缓慢补钠</td><td>激素冲击 → IVIg/PE</td></tr></table></div>'
  };
  Sh.mount({
    title: '中枢神经系统脱髓鞘疾病',
    sub: '脱髓鞘为什么让传导变慢；MS 的 MRI、时空多发与特征表现；病程分型与治疗；MS 与 NMOSD 鉴别；CPM 与 ADEM',
    items: ITEMS, defaultId: 'conduction', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: TABLE, tableName: 'MS vs NMOSD'
  });
})();
