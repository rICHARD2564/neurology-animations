(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'compare', name: '四种脑膜炎脑脊液鉴别', short: '脑脊液鉴别', group: '脑脊液', cap: '化脑浑浊中性多、糖大降；结脑薄膜淋巴多、氯大降；病脑清亮糖氯正常；隐球像结脑、墨汁染色定', tourMs: 16000 },
    { id: 'flow', name: '脑脊液循环与脑积水', short: '循环与脑积水', group: '脑脊液', cap: '侧脑室 → 室间孔 → 第三脑室 → 中脑导水管 → 第四脑室 → 正中孔/外侧孔 → 蛛网膜下腔 → 蛛网膜颗粒 → 上矢状窦', tourMs: 21000 },
    { id: 'lp', name: '腰椎穿刺：部位、正常值、禁忌证', short: '腰穿', group: '脑脊液', cap: '成人 L3–4 或 L4–5 间隙（圆锥止于 L1 下缘）；侧卧位压力 80–180 mmH₂O', tourMs: 12000 },
    { id: 'tubes', name: '三管试验：SAH 与穿刺损伤', short: '三管试验', group: '脑脊液', cap: 'SAH：三管均匀血性、离心后上清黄变；穿刺损伤：逐管变淡、上清无色', tourMs: 11000 },
    { id: 'signs', name: '脑膜刺激征：颈强直、Kernig、Brudzinski', short: '脑膜刺激征', group: '感染', cap: '见于脑膜炎、SAH、颅内压增高；深昏迷时可消失', tourMs: 15500 },
    { id: 'hse', name: '单纯疱疹病毒性脑炎（HSE）', short: 'HSE', group: '感染', cap: '发热 + 精神行为异常/癫痫 + 颞叶内侧、额叶眶面 FLAIR 高信号 → 立即阿昔洛韦', tourMs: 11000 },
    { id: 'nmdar', name: '自身免疫性脑炎：抗 NMDAR 与抗 LGI1', short: '自免脑炎', group: '感染', cap: '青年女性 + 精神症状 + 口面部不自主运动 + 低通气 → 查 CSF 抗体与卵巢畸胎瘤', tourMs: 13000 },
    { id: 'clues', name: '题眼速认：神经梅毒、CJD、脑囊虫', short: '题眼速认', group: '感染', cap: '阿-罗瞳孔；快速痴呆 + 肌阵挛 + 三相波；多发囊性灶 + 头节', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '成人侧卧位腰椎穿刺脑脊液压力正常值是', o: ['50–100 mmH₂O', '70–200 mmH₂O', '80–180 mmH₂O', '100–250 mmH₂O', '200–300 mmH₂O'], a: 2, why: '神经病学教材为 80–180 mmH₂O；外科常写 70–200，勿混。', id: 'lp', src: '2014 期末 → 25.12 重考' },
    { q: '脑脊液氯化物显著降低最具特征性的是', o: ['化脓性脑膜炎', '结核性脑膜炎', '病毒性脑膜炎', '隐球菌性脑膜炎', 'GBS'], a: 1, why: '结脑：毛玻璃样、薄膜形成、淋巴为主、氯化物显著降低。', id: 'compare' },
    { q: '脑脊液浑浊、白细胞 2000×10⁶/L 以中性粒为主、糖 0.8 mmol/L，最可能是', o: ['病毒性脑膜炎', '结核性脑膜炎', '化脓性脑膜炎', '隐球菌性脑膜炎', '自身免疫性脑炎'], a: 2, why: '化脑：浑浊米汤样，白细胞 >1000 中性粒为主，糖明显降低。', id: 'compare' },
    { q: '脑脊液清亮、淋巴细胞轻度增多、糖和氯化物正常，最符合', o: ['化脓性脑膜炎', '结核性脑膜炎', '病毒性脑膜炎', '隐球菌性脑膜炎', '脑脓肿'], a: 2, why: '病毒性：糖、氯化物都正常是关键。', id: 'compare' },
    { q: 'HIV 感染者剧烈头痛，腰穿压力 >300 mmH₂O，确诊首选', o: ['抗酸染色', '墨汁染色', '革兰染色', '病毒 PCR', '14-3-3 蛋白'], a: 1, why: '隐球菌性脑膜炎：颅压常增高，墨汁染色见带荚膜酵母菌，荚膜抗原阳性。', id: 'compare' },
    { q: '单纯疱疹病毒性脑炎最常受累的部位是', o: ['枕叶', '颞叶内侧和额叶眶面', '基底节', '小脑', '脑干'], a: 1, why: 'HSV-1 出血坏死性脑炎，好发颞叶内侧、额叶眶面、岛叶。', id: 'hse' },
    { q: '疑似单纯疱疹病毒性脑炎，应立即', o: ['等待 PCR 结果再治疗', '静脉阿昔洛韦', '大剂量激素', '两性霉素 B', '青霉素 G'], a: 1, why: '怀疑即用：15～30 mg/(kg·d)，分 3 次静脉滴注，连用 14～21 天；早期治疗是降低病死率的关键（p242）。', id: 'hse' },
    { q: '年轻女性，精神行为异常、癫痫、口面部不自主运动、低通气，应首先筛查', o: ['卵巢畸胎瘤', '小细胞肺癌', '胸腺瘤', '甲状腺癌', '乳腺癌'], a: 0, why: '抗 NMDAR 脑炎常合并卵巢畸胎瘤；CSF 抗体比血清敏感。', id: 'nmdar' },
    { q: '快速进展性痴呆 + 肌阵挛，EEG 周期性三相波，MRI DWI 皮质“飘带征”，最可能是', o: ['阿尔茨海默病', '克-雅病', '路易体痴呆', '额颞叶痴呆', '血管性痴呆'], a: 1, why: 'CJD：CSF 14-3-3 蛋白阳性。', id: 'clues' },
    { q: '阿-罗瞳孔的特点是', o: ['对光反射存在、调节反射消失', '对光反射消失、调节反射存在', '两者均消失', '瞳孔散大固定', '单侧瞳孔缩小伴上睑下垂'], a: 1, why: '神经梅毒的典型体征；首选大剂量青霉素 G。', id: 'clues' },
    { q: '怀疑 SAH 首选头颅 CT，若 CT 阴性下一步应', o: ['腰椎穿刺', '头颅 MRI', 'DSA', '脑电图', '观察'], a: 0, why: '腰穿见均匀血性、离心上清黄变可确诊；病因找动脉瘤用 DSA。', id: 'tubes', src: '25.12 仁济 A3' },
    { q: '下列哪项不是腰椎穿刺的禁忌证', o: ['颅内压明显增高伴视乳头水肿', '后颅窝占位', '穿刺部位皮肤感染', '凝血功能障碍', '怀疑脑膜炎'], a: 4, why: '怀疑中枢感染正是腰穿的适应证。严重高颅压、颅后窝占位、穿刺部位感染、出血倾向、脊髓压迫症脊髓功能即将丧失，都是相对禁忌证（p114）。', id: 'lp' },
    { q: '被动屈颈时双侧髋、膝关节不自主屈曲，称为', o: ['Kernig 征', 'Brudzinski 征', 'Lasègue 征', 'Babinski 征', 'Hoffmann 征'], a: 1, why: 'Kernig：屈髋屈膝 90° 后伸膝受限；Lasègue 是直腿抬高（神经根）。', id: 'signs' },
    { q: '正常压力脑积水的三联征是', o: ['头痛、呕吐、视乳头水肿', '步态障碍、痴呆、尿失禁', '眼震、共济失调、意向性震颤', '发热、头痛、颈强直', '静止性震颤、强直、运动迟缓'], a: 1, why: 'Hakim 三联征；CSF 压力正常，脑室扩大，分流术可改善（可治性痴呆）。', id: 'flow' }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ compare: rCompare, flow: rFlow, lp: rLp, tubes: rTubes, signs: rSigns, hse: rHse, nmdar: rNmdar, clues: rClues })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t, dt) { if (seq && seq.tick) seq.tick(t, dt); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function tube(g, x, y, w, h, fill, op) {
    var G = S('g', null, g);
    var d = 'M' + x + ',' + y + ' L' + x + ',' + (y + h - w / 2) + ' A' + (w / 2) + ',' + (w / 2) + ' 0 0 0 ' + (x + w) + ',' + (y + h - w / 2) + ' L' + (x + w) + ',' + y;
    var liq = S('path', { d: 'M' + x + ',' + (y + 18) + ' L' + x + ',' + (y + h - w / 2) + ' A' + (w / 2) + ',' + (w / 2) + ' 0 0 0 ' + (x + w) + ',' + (y + h - w / 2) + ' L' + (x + w) + ',' + (y + 18) + ' Z', fill: fill, opacity: op }, G);
    S('path', { d: d, class: 'tube' }, G);
    return { g: G, liq: liq };
  }
  /* ---------- 脑脊液鉴别 ---------- */
  var COLS = [
    { n: '正常', c: 'var(--ok)', tube: ['#cfe6ff', .12], app: '无色透明' },
    { n: '化脓性', c: 'var(--org)', tube: ['#e8d9a8', .95], app: '浑浊、米汤样' },
    { n: '结核性', c: 'var(--lesion)', tube: ['#d9d4c3', .45], app: '毛玻璃、薄膜', film: 1 },
    { n: '病毒性', c: 'var(--stt)', tube: ['#cfe6ff', .14], app: '无色清亮' },
    { n: '隐球菌', c: 'var(--cn)', tube: ['#ddd6c6', .28], app: '透明或微混' }
  ];
  var ROWS = [
    ['压力', ['80–180 mmH₂O', 'n'], ['↑↑', 'u'], ['↑↑ 200～400', 'u'], ['正常/轻↑', 'n'], ['↑ 常增高', 'u']],
    ['白细胞', ['(0–5)×10⁶/L', 'n'], ['↑↑↑ >1000', 'u'], ['↑↑ 100–500', 'u'], ['↑ 10–500', 'u'], ['↑ 5–200', 'u']],
    ['细胞分类', ['单核', 'n'], ['中性粒为主', 'k'], ['淋巴为主', 'k'], ['淋巴为主', 'k'], ['淋巴为主', 'k']],
    ['蛋白', ['0.15–0.45 g/L', 'n'], ['↑↑', 'u'], ['↑↑ 1–2 g/L', 'u'], ['正常/轻↑', 'n'], ['↑', 'u']],
    ['葡萄糖', ['2.5–4.4 mmol/L', 'n'], ['↓↓', 'd'], ['↓', 'd'], ['正常', 'ok'], ['↓↓', 'd']],
    ['氯化物', ['120–130 mmol/L', 'n'], ['↓', 'd'], ['↓↓ 最显著', 'd'], ['正常', 'ok'], ['↓', 'd']],
    ['确诊', ['—', 'n'], ['革兰染色、培养', 'k'], ['X-pert、抗酸染色、培养', 'k'], ['病毒 PCR', 'k'], ['墨汁染色、荚膜抗原', 'k']]
  ];
  var RHYME = ['化脑：浑浊、中性多、糖大降', '结脑：薄膜、淋巴多、氯大降', '病脑：清亮、糖氯都正常', '隐球：像结脑，墨汁染色定'];
  function rCompare() {
    var g = L.root, X0 = 150, CW = 162;
    T(g, 24, 36, '四种脑膜炎脑脊液一眼分', { 'font-size': 18, class: 't-b' });
    seq.hl = S('rect', { x: 0, y: 46, width: CW - 8, height: 452, rx: 12, class: 'colhl', opacity: 0 }, g);
    seq.cols = COLS.map(function (c, i) {
      var cx = X0 + CW * i + CW / 2, G = S('g', { opacity: 0 }, g);
      var tb = tube(G, cx - 16, 58, 32, 84, c.tube[0], c.tube[1]);
      if (c.film) S('path', { d: 'M' + (cx - 14) + ',80 q8,10 14,2 q6,-8 14,4', fill: 'none', stroke: '#b8ad8e', 'stroke-width': 1.6 }, G);
      T(G, cx, 166, c.n, { 'font-size': 16, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      T(G, cx, 186, c.app, { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
      ROWS.forEach(function (r, j) {
        var v = r[i + 1], y = 226 + j * 38, a = { 'font-size': j === 6 ? 12.5 : 14, 'text-anchor': 'middle' };
        if (v[1] === 'u') a.fill = 'var(--lesion)'; else if (v[1] === 'd') a.fill = 'var(--stt)'; else if (v[1] === 'ok') a.fill = 'var(--ok)'; else if (v[1] === 'k') a.class = 't-b'; else a.class = 't-mut';
        T(G, cx, y, v[0], a);
      });
      return G;
    });
    ROWS.forEach(function (r, j) { var y = 226 + j * 38; T(g, 24, y, r[0], { 'font-size': 14, class: 't-b' }); S('line', { x1: 20, y1: y + 14, x2: 940, y2: y + 14, stroke: 'var(--line)', 'stroke-width': .8 }, g); });
    seq.rhyme = T(g, 480, 522, '', { 'font-size': 17, 'text-anchor': 'middle', class: 't-b' });
    seq.tick = function (t) {
      fadeIn(seq.cols, t, 200, 650);
      if (t > 3600) {
        var k = Math.floor((t - 3600) / 3000) % 4;
        seq.hl.setAttribute('x', X0 + CW * (k + 1) + 4); seq.hl.setAttribute('opacity', 1);
        seq.rhyme.textContent = RHYME[k]; seq.rhyme.setAttribute('fill', COLS[k + 1].c);
      }
    };
  }
  /* ---------- 脑脊液循环 ---------- */
  /* ---------- 图版小工具：引线、骨松质的细点 ---------- */
  function plLead(g, d) { window.Atlas.line(g, d, 'var(--bg)', 3.4, .55); return window.Atlas.line(g, d, 'var(--ink)', 1, .8); }
  function plSpeck(g, d, w, n, seed, c, r) {   // 沿一条中线两侧撒点
    var p = S('path', { d: d, fill: 'none' }, g), L = p.getTotalLength(), s = '', i, q; function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } R();
    for (i = 0; i < n; i++) { q = p.getPointAtLength(L * (i + R() * .9) / n); s += 'M' + (q.x + (R() - .5) * w).toFixed(1) + ',' + (q.y + (R() - .5) * w).toFixed(1) + 'l' + (R() * 1.6).toFixed(1) + ',' + (R() * 1.2).toFixed(1); }
    p.setAttribute('d', s); p.setAttribute('stroke', c); p.setAttribute('stroke-width', r || 2); p.setAttribute('stroke-linecap', 'round'); return p;
  }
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
  /* ---------- 脑脊液循环：颅骨、硬脑膜、上矢状窦和正中矢状切面的脑 ---------- */
  function plateFlow(g) {
    var m = function (x, y) { return [92 + (x - 24) * 1.02, 107 + (y - 6) * 1.17]; }, H = Med.head(g, m, { csf: 1, gran: 1, clip: [20, 50, 562, 481] });
    // 流动路线：侧脑室 → 室间孔 → 第三脑室 → 导水管 → 第四脑室 → 小脑延髓池 → 蛛网膜下腔 → 蛛网膜颗粒
    var P = [[286, 116], [240, 113], [206, 124], [198, 140], [212, 154], [242, 166], [284, 156], [314, 152], [327, 168], [336, 200], [341, 226], [330, 258], [321, 284], [332, 297], [372, 294], [420, 288], [452, 262]].map(function (p) { return m(p[0], p[1]); }).concat([[533, 366], [536, 318], [533, 268], [505, 196], [452, 141], [392, 109], [340, 97], [322, 91]]);
    return { br: H.br, P: P, aq: m(326, 172), gran: [322, 91], m: m };
  }

  /* ---------- 腰椎矢状切面：前方在左、皮肤在右，略带腰曲 ---------- */
  function plateSpine(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), BO = 'var(--bone)', LG = mx(BO, 62, '#a9744f'), N = 8, Y0 = 56, Y1 = 526, id = 'lpc', i;
    function c(y) { var u = Math.max(0, Math.min(1, (y - 60) / 420)); return 8 - 12 * Math.sin(Math.PI * u) + (y > 430 ? Math.pow((y - 430) / 90, 2) * 20 : 0); }
    function X(x, y) { return (x + c(y)).toFixed(1) + ',' + y.toFixed(1); }
    function col(x, a, b) { var s = 'M' + X(x, a), y; for (y = a + 12; y < b; y += 12) s += ' L' + X(x, y); return s + ' L' + X(x, b); }
    function strip(x0, x1, a, b) { var s = col(x0, a, b), y; s += ' L' + X(x1, b); for (y = b - 12; y > a; y -= 12) s += ' L' + X(x1, y); return s + ' L' + X(x1, a) + ' Z'; }
    S('path', { d: strip(24, 272, Y0, Y1) }, S('clipPath', { id: id }, G)); var B = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    S('path', { d: strip(18, 180, Y0, Y1), fill: mx('var(--fat)', 46, 'var(--pan)') }, B); S('path', { d: strip(170, 250, Y0, Y1), fill: mx('var(--musc)', 58, DK) }, B);
    // 皮肤、皮下脂肪
    S('path', { d: strip(247, 266, Y0, Y1), fill: 'var(--fat)' }, B); var lob = '', R = 5; function rnd() { R = (R * 16807) % 2147483647; return R / 2147483647; } rnd();
    for (i = 0; i < 70; i++) { var ly = Y0 + (Y1 - Y0) * i / 70, lx = 249 + rnd() * 12; lob += 'M' + X(lx, ly) + ' q' + (2 + rnd() * 4).toFixed(1) + ',' + (-3 + rnd() * 6).toFixed(1) + ' ' + (4 + rnd() * 3).toFixed(1) + ',' + (2 + rnd() * 4).toFixed(1) + ' '; } A.line(B, lob, mx('var(--fat)', 60, '#7a4a12'), 1.1, .6);
    S('path', { d: strip(264, 273, Y0, Y1), fill: 'var(--skin)' }, B); A.line(B, col(264.5, Y0, Y1), mx('var(--skin)', 50, DK), 1, .7);
    // 硬膜外脂肪、硬膜囊（止于骶 2）、脊髓和马尾
    S('path', { d: strip(112, 178, Y0, Y1), fill: mx('var(--fat)', 78, '#8a5a20') }, B);
    var SAC = strip(118, 162, Y0 - 6, 500).replace(' Z', '') , sacD = col(118, Y0 - 6, 484) + ' C' + X(119, 498) + ' ' + X(130, 512) + ' ' + X(141, 520) + ' C' + X(151, 512) + ' ' + X(161, 498) + ' ' + X(162, 484) + col(162, Y0 - 6, 484).split(' ').reverse().map(function (s) { return ' L' + s.replace(/^[ML]/, ''); }).join('') + ' Z';
    A.solid(B, sacD, 'var(--csf)', { ao: 9, aoo: .34, rim: 0, sw: 3.2, edge: 'var(--dura)' });
    var cau = [], k; for (k = 0; k < 11; k++) { var x0 = 130 + k * 2, x1 = 123 + k * 3.5, a = 108 + Math.abs(5 - k) * -4 + 44, y, s = 'M' + X(x0, a); for (y = a + 14; y < 500 - Math.abs(5 - k) * 5; y += 14) { var t = Math.min(1, (y - a) / 120), wob = 1.6 * Math.sin(y / 34 + k * 1.7), nar = y > 440 ? (y - 440) / 90 : 0; s += ' L' + X((x0 + (x1 - x0) * t + wob) * (1 - nar) + 141 * nar, y); } cau.push(s); }
    A.line(B, cau.join(' '), mx('var(--nerve)', 46, DK), 2.8, .9); A.line(B, cau.join(' '), 'var(--nerve)', 1.7);
    var CORD = col(129, Y0 - 6, 134) + ' C' + X(130, 152) + ' ' + X(137, 168) + ' ' + X(140.5, 179) + ' C' + X(144, 168) + ' ' + X(151, 152) + ' ' + X(152, 134) + col(152, Y0 - 6, 134).split(' ').reverse().map(function (s) { return ' L' + s.replace(/^[ML]/, ''); }).join('') + ' Z';
    A.solid(B, CORD, mx('var(--wm)', 92, 'var(--gm)'), { ao: 8, rim: 1.8, sw: 1 });
    // 后纵韧带、前纵韧带
    A.line(B, col(114.5, Y0, Y1), LG, 3.4); A.line(B, col(33.5, Y0, Y1), mx(LG, 60, DK), 5.4, .8); A.line(B, col(33.5, Y0, Y1), LG, 3.4);
    for (i = -1; i < N; i++) {
      var yT = 70 + i * 62, yB = yT + 46, w = i > 6 ? .84 : 1, xl = 37 + (i > 6 ? 14 : 0), q;
      // 椎间盘：纤维环 + 髓核
      if (i > -1 && i < 7) { q = A.solid(B, 'M' + X(37, yB - 1) + ' C' + X(33.4, yB + 5) + ' ' + X(33.4, yB + 12) + ' ' + X(37 + (i === 6 ? 13 : 0), yB + 17) + ' L' + X(112, yB + 17) + ' C' + X(115.6, yB + 12) + ' ' + X(115.6, yB + 5) + ' ' + X(112, yB - 1) + ' Z', mx('var(--cart)', 82, '#6b5a48'), { ao: 5, rim: 1, sw: .9 }); A.line(q.inner, [0, 1, 2, 3].map(function (j) { return 'M' + X(38 + j * 6, yB) + ' C' + X(35 + j * 7, yB + 6) + ' ' + X(35 + j * 7, yB + 11) + ' ' + X(38 + j * 6, yB + 17) + ' M' + X(111 - j * 6, yB) + ' C' + X(114 - j * 7, yB + 6) + ' ' + X(114 - j * 7, yB + 11) + ' ' + X(111 - j * 6, yB + 17); }).join(' '), DK, .8, .3); S('path', { d: A.ell(+X(76, yB + 8).split(',')[0], yB + 8, 18, 5.6), fill: mx('var(--cart)', 62, '#dff0ff'), 'fill-opacity': .8, filter: A.blur(1.2) }, q.inner); }
      // 椎体
      q = A.solid(B, 'M' + X(xl + 2, yT) + ' L' + X(110, yT) + ' C' + X(113, yT) + ' ' + X(113, yT + 3) + ' ' + X(112, yT + 6) + ' C' + X(108, yT + 16) + ' ' + X(108, yT + 30) + ' ' + X(112, yB - 6) + ' C' + X(113, yB - 3) + ' ' + X(113, yB) + ' ' + X(110, yB) + ' L' + X(xl + 2, yB) + ' C' + X(xl - 1.4, yB) + ' ' + X(xl - 1.4, yB - 3) + ' ' + X(xl, yB - 6) + ' C' + X(xl + 5, yB - 16) + ' ' + X(xl + 5, yT + 16) + ' ' + X(xl, yT + 6) + ' C' + X(xl - 1.4, yT + 3) + ' ' + X(xl - 1.4, yT) + ' ' + X(xl + 2, yT) + ' Z', BO, { ao: 9, aoo: .42, rim: 2, sw: 1.1 });
      plSpeck(q.inner, 'M' + X(xl + 10, yT + 23) + ' L' + X(103, yT + 23), 34, 64, 11 + i, mx(BO, 54, DK), 1.6).setAttribute('stroke-opacity', .55); A.line(q.inner, 'M' + X(xl + 3, yT + 3) + ' L' + X(109, yT + 3) + ' M' + X(xl + 3, yB - 3) + ' L' + X(109, yB - 3), mx(BO, 50, '#fff'), 2, .5);
      // 黄韧带、棘间韧带、棘突
      if (i < 7) { var yl = yT + 47, yn = yT + 85; A.solid(B, 'M' + X(171, yl - 3) + ' L' + X(179, yl) + ' L' + X(178, yn + 2) + ' L' + X(170, yn - 1) + ' Z', '#d8b257', { ao: 3, rim: .8, sw: .8 }); q = A.solid(B, 'M' + X(178, yl) + ' L' + X(236, yl + 14) + ' L' + X(238, yn + 12) + ' L' + X(178, yn) + ' Z', mx(LG, 70, 'var(--musc)'), { ao: 6, rim: 0, sw: .6 }); A.line(q.inner, [0, 1, 2, 3, 4, 5].map(function (j) { return 'M' + X(180 + j * 10, yl - 4) + ' L' + X(172 + j * 13, yn + 16); }).join(' '), DK, .8, .28); }
      q = A.solid(B, 'M' + X(168, yT + 21) + ' C' + X(176, yT + 18) + ' ' + X(184, yT + 24) + ' ' + X(194, yT + 27) + ' C' + X(210, yT + 30) + ' ' + X(224, yT + 31) + ' ' + X(235, yT + 34) + ' C' + X(243, yT + 38) + ' ' + X(243, yT + 56) + ' ' + X(236, yT + 61) + ' C' + X(226, yT + 63) + ' ' + X(212, yT + 57) + ' ' + X(198, yT + 52) + ' C' + X(186, yT + 49) + ' ' + X(176, yT + 51) + ' ' + X(169, yT + 48) + ' C' + X(165, yT + 40) + ' ' + X(165, yT + 28) + ' ' + X(168, yT + 21) + ' Z', BO, { ao: 9, aoo: .42, rim: 2, sw: 1.1 });
      plSpeck(q.inner, 'M' + X(176, yT + 35) + ' L' + X(234, yT + 47), 14, 34, 31 + i, mx(BO, 54, DK), 1.5).setAttribute('stroke-opacity', .5);
    }
    // 棘上韧带
    S('path', { d: strip(240, 247.5, Y0, Y1), fill: LG }, B); A.line(B, col(242.6, Y0, Y1) + ' ' + col(245, Y0, Y1), DK, .7, .3); A.line(B, col(240, Y0, Y1) + ' ' + col(247.5, Y0, Y1), mx(LG, 50, DK), 1, .7);
    var ed = S('g', null, G); A.line(ed, col(272, Y0, Y1), mx('var(--skin)', 46, DK), 1.2, .9);
    return { X: function (x, y) { return x + c(y); } };
  }
  // 穿刺针：针尖在原点，针身沿 +x，长 len，针座在末端
  function plateNeedle(G, len) {
    var A = window.Atlas; A.line(G, 'M0,0 L' + len + ',0', '#4b555c', 3.6).setAttribute('stroke-linecap', 'butt'); A.line(G, 'M3,-.5 L' + len + ',-.5', '#e8eef1', 1.9).setAttribute('stroke-linecap', 'butt'); S('path', { d: 'M-1,1.8 L9,-1.8 L9,1.8 Z', fill: '#f6fafb', stroke: '#4b555c', 'stroke-width': .6 }, G);
    A.solid(G, 'M' + (len - 2) + ',-2.6 L' + (len + 6) + ',-6.4 L' + (len + 20) + ',-6.4 C' + (len + 23) + ',-6.4 ' + (len + 23) + ',6.4 ' + (len + 20) + ',6.4 L' + (len + 6) + ',6.4 L' + (len - 2) + ',2.6 Z', '#5f9fb5', { ao: 4, rim: 1.4, sw: 1 }); A.line(G, 'M' + (len + 9) + ',-5.6 V5.6 M' + (len + 13) + ',-5.6 V5.6 M' + (len + 17) + ',-5.6 V5.6', '#1c3d49', .9, .5);
  }
  function rFlow() {
    var g = L.root;
    var title = T(g, 24, 36, '脑脊液循环', { 'font-size': 18, class: 't-b' });
    var FL = plateFlow(g);
    plLead(g, 'M' + FL.m(256, 158) + ' L132,372'); plLead(g, 'M' + FL.aq + ' L446,300'); plLead(g, 'M' + FL.m(338, 236) + ' L492,498'); plLead(g, 'M400,88 L416,62');
    [['上矢状窦', 420, 60, 'start', 't-mut'], ['侧脑室', 330, 226, 'middle', 'halo'], ['第三脑室', 128, 384, 'end', 'halo'], ['导水管', 450, 304, 'start', 'halo'], ['第四脑室', 496, 508, 'start', 'halo'], ['小脑', 486, 392, 'middle', 'halo']].forEach(function (l) { T(g, l[1], l[2], l[0], { 'font-size': 12.5, 'text-anchor': l[3], class: l[4] }); });
    var path = S('path', { d: Sh.smooth(FL.P, false), fill: 'none', stroke: 'none' }, g);
    var len = path.getTotalLength(), near = function (x, y) { var b = 0, bd = 1e9; for (var i = 0; i <= 400; i++) { var q = path.getPointAtLength(len * i / 400), d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; b = i / 400; } } return b; };
    seq.br = FL.br; seq.uA = near(FL.aq[0], FL.aq[1]); seq.uG = near(FL.gran[0] + 14, FL.gran[1] + 4);
    seq.dots = []; for (var i = 0; i < 26; i++) seq.dots.push(S('circle', { r: 3.4, class: 'csfp flat' }, g));
    seq.block = S('g', { opacity: 0 }, g);
    seq.x1 = T(seq.block, FL.aq[0], FL.aq[1] + 9, '✕', { 'font-size': 26, 'text-anchor': 'middle', fill: 'var(--lesion)', class: 't-b' });
    seq.x2 = T(g, FL.gran[0], 88, '✕', { 'font-size': 26, 'text-anchor': 'middle', fill: 'var(--lesion)', class: 't-b', opacity: 0 });
    var steps = ['① 侧脑室脉络丛产生', '② 室间孔 → 第三脑室', '③ 中脑导水管（最窄处）', '④ 第四脑室 → 正中孔、外侧孔', '⑤ 蛛网膜下腔（小脑延髓池等）', '⑥ 蛛网膜颗粒 → 上矢状窦'];
    var y = 96; seq.steps = steps.map(function (s) { var e = T(g, 600, y, s, { 'font-size': 14.5 }); y += 28; return e; });
    seq.card = S('g', null, g);
    var phases = [
      ['正常循环', '成人总量平均约 130 mL，每日生成约 500 mL'],
      ['梗阻性（非交通性）脑积水', '导水管狭窄、肿瘤等阻塞脑室系统 → 梗阻以上脑室扩大（导水管梗阻：侧脑室 + 第三脑室大，第四脑室正常）'],
      ['交通性脑积水', '脑室系统通畅，蛛网膜下腔或蛛网膜颗粒吸收障碍（SAH、脑膜炎后）→ 全部脑室扩大；正常压力脑积水：步态障碍 + 痴呆 + 尿失禁，分流术可改善']
    ];
    seq.tick = function (t) {
      var ph = t < 8000 ? 0 : t < 14500 ? 1 : 2, pt = ph === 0 ? t : ph === 1 ? t - 8000 : t - 14500;
      if (seq.ph !== ph) {
        seq.ph = ph; seq.card.innerHTML = '';
        S('rect', { x: 590, y: 284, width: 350, height: 190, rx: 12, class: 'pc' + (ph ? ' warnc' : '') }, seq.card);
        T(seq.card, 606, 312, phases[ph][0], { 'font-size': 16, class: 't-b', fill: ph ? 'var(--warn)' : 'var(--ok)' });
        Sh.block(seq.card, 606, 340, phases[ph][1], { size: 14, width: 320 });
        title.textContent = ph ? phases[ph][0] : '脑脊液循环';
      }
      var grow = Math.min(1, pt / 3000);
      seq.br.set(ph ? grow : 0, ph === 2 ? grow : 0);
      seq.block.setAttribute('opacity', ph === 1 ? 1 : 0); seq.x2.setAttribute('opacity', ph === 2 ? 1 : 0);
      var stopAt = ph === 1 ? seq.uA : ph === 2 ? seq.uG : 1.01;
      seq.dots.forEach(function (d, i) {
        var u = ((t / 9000) + i / seq.dots.length) % 1;
        if (u > stopAt) u = stopAt - (i % 5) * .012;
        var q = path.getPointAtLength(len * u);
        d.setAttribute('cx', q.x.toFixed(1)); d.setAttribute('cy', q.y.toFixed(1));
      });
      var k = Math.floor(((t / 9000) % 1) * 6);
      seq.steps.forEach(function (e, i) { e.setAttribute('class', ph === 0 && i === k ? 't-b' : ''); e.setAttribute('fill', ph === 0 && i === k ? 'var(--acc)' : (ph === 1 && i === 2) || (ph === 2 && i === 5) ? 'var(--lesion)' : 'var(--ink)'); });
    };
  }
  /* ---------- 腰穿 ---------- */
  function rLp() {
    var g = L.root;
    T(g, 24, 36, '腰椎穿刺', { 'font-size': 18, class: 't-b' });
    var names = ['T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1'], SP = plateSpine(g);
    names.forEach(function (n, i) { var y = 70 + i * 62; T(g, SP.X(i > 5 ? 82 : 75, y + 23), y + 28, n, { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b halo' }); });
    plLead(g, 'M' + SP.X(142, 177) + ',177 L284,184'); plLead(g, 'M' + SP.X(152, 236) + ',236 L284,246');
    T(g, 288, 189, '圆锥止于 L1 下缘', { 'font-size': 12.5, fill: 'var(--mot)' });
    T(g, 288, 251, '马尾（可避开）', { 'font-size': 12.5, class: 't-mut' });
    seq.tip = [SP.X(141, 312), 312]; seq.tube = S('path', { d: 'M' + (seq.tip[0] + 189) + ',' + (seq.tip[1] + 44) + ' C356,368 362,449 396,449 C420,449 431,448 431,438', fill: 'none', stroke: '#5fb0ff', 'stroke-width': 4.5, 'stroke-opacity': .55, 'stroke-linecap': 'round', opacity: 0 }, g);
    seq.needle = S('g', null, g); plateNeedle(seq.needle, 170);
    T(g, 288, 316, 'L3–4 间隙进针', { 'font-size': 14, class: 't-b', fill: 'var(--acc)' });
    // 测压管
    var mx = 420; S('rect', { x: mx, y: 80, width: 22, height: 360, rx: 11, class: 'mano' }, g);
    seq.fluid = S('rect', { x: mx + 4, y: 436, width: 14, height: 0, rx: 7, fill: '#5fb0ff' }, g);
    [0, 80, 180, 200, 300].forEach(function (v) { var y = 436 - v * 1.15; S('line', { x1: mx + 26, y1: y, x2: mx + 36, y2: y, stroke: 'var(--mut)' }, g); T(g, mx + 40, y + 4, v + (v === 300 ? ' mmH₂O' : ''), { 'font-size': 11.5, class: 't-mut' }); });
    S('rect', { x: mx - 6, y: 436 - 180 * 1.15, width: 4, height: 100 * 1.15, fill: 'var(--ok)' }, g);
    seq.pr = T(g, mx - 10, 470, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    var vals = [['压力（侧卧）', '80–180 mmH₂O', '>200 增高，<70 降低'], ['外观', '无色透明', ''], ['白细胞', '(0–5)×10⁶/L', '单核细胞为主'], ['蛋白', '0.15–0.45 g/L', ''], ['葡萄糖', '2.5–4.4 mmol/L', '约为血糖 1/2–2/3'], ['氯化物', '120–130 mmol/L', '']];
    seq.rows = vals.map(function (v, i) { var y = 80 + i * 40, G = S('g', { opacity: 0 }, g); T(G, 540, y, v[0], { 'font-size': 14, class: 't-mut' }); T(G, 648, y, v[1], { 'font-size': 15, class: 't-b' }); if (v[2]) T(G, 790, y, v[2], { 'font-size': 12, class: 't-mut' }); return G; });
    var box = S('g', { opacity: 0 }, g); seq.box = box;
    S('rect', { x: 530, y: 330, width: 410, height: 170, rx: 12, class: 'pc warnc' }, box);
    T(box, 546, 356, '相对禁忌证（p114）', { 'font-size': 15, class: 't-b', fill: 'var(--warn)' });
    var y = 382; ['严重高颅压、明显视乳头水肿、颅后窝占位：可引起脑疝', '穿刺部位有感染灶、脊柱结核或开放性损伤', '明显出血倾向，或病情危重不宜搬动', '脊髓压迫症，脊髓功能即将丧失', '术后去枕平卧 4–6 h，防低颅压头痛'].forEach(function (s) { y = Sh.block(box, 546, y, '• ' + s, { size: 13.5, width: 380 }) + 2; });
    seq.tick = function (t) {
      var f = Math.min(1, t / 1800), back = 176 * (1 - Sh.ease(f)), nx = seq.tip[0] + back, ny = seq.tip[1] + back * .235; seq.tube.setAttribute('opacity', Math.max(0, Math.min(1, (t - 1700) / 400)));
      seq.needle.setAttribute('transform', 'translate(' + nx + ',' + ny + ') rotate(13.2)');
      var p = Math.min(150, Math.max(0, (t - 1800) / 2500 * 150));
      seq.fluid.setAttribute('y', 436 - p * 1.15); seq.fluid.setAttribute('height', p * 1.15);
      seq.pr.textContent = t > 1800 ? Math.round(p) + ' mmH₂O' : '';
      fadeIn(seq.rows, t, 2400, 600);
      if (t > 6400 && !seq.box.__on) { seq.box.__on = 1; Sh.fade(seq.box, 1, 400); }
    };
  }
  /* ---------- 三管试验 ---------- */
  function rTubes() {
    var g = L.root;
    T(g, 24, 36, 'CT 阴性而疑 SAH → 腰穿：三管试验', { 'font-size': 18, class: 't-b' });
    var sets = [['SAH', [.9, .9, .9], '#f2c94c', '三管均匀血性；离心后上清黄色提示陈旧性出血（新鲜出血可无色）'], ['穿刺损伤', [.9, .45, .12], null, '逐管变淡，离心后上清无色']];
    seq.sets = sets.map(function (s, j) {
      var x0 = 60 + j * 460, G = S('g', null, g);
      S('rect', { x: x0 - 20, y: 60, width: 420, height: 420, rx: 12, class: 'pc' }, G);
      T(G, x0, 92, s[0], { 'font-size': 18, class: 't-b', fill: j ? 'var(--mut)' : 'var(--lesion)' });
      var tbs = s[1].map(function (v, i) { var tb = tube(G, x0 + 20 + i * 70, 120, 40, 150, '#c0262d', 0); T(G, x0 + 40 + i * 70, 300, (i + 1) + ' 管', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); return { tb: tb, v: v }; });
      var spin = tube(G, x0 + 260, 120, 40, 150, '#c0262d', 0);
      var sup = S('rect', { x: x0 + 262, y: 140, width: 36, height: 70, fill: s[2] || '#cfe6ff', opacity: 0 }, G);
      T(G, x0 + 280, 300, '离心后', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
      var txt = S('g', { opacity: 0 }, G); Sh.block(txt, x0, 350, s[3], { size: 15, width: 380, attrs: { class: 't-b' } });
      return { tbs: tbs, spin: spin, sup: sup, txt: txt, yellow: !!s[2] };
    });
    T(g, 40, 512, 'CT 平扫：发病 6 h 内敏感性可达 100%，6 h 后约 86%；阴性仍高度怀疑 → 腰穿；找动脉瘤的金标准是 DSA', { 'font-size': 13.5, class: 't-mut' });
    seq.tick = function (t) {
      seq.sets.forEach(function (s) {
        s.tbs.forEach(function (o, i) { var f = Math.max(0, Math.min(1, (t - 300 - i * 1100) / 900)); o.tb.liq.setAttribute('opacity', (o.v * f).toFixed(2)); });
        var f2 = Math.max(0, Math.min(1, (t - 4200) / 1200));
        s.spin.liq.setAttribute('opacity', (.9 * f2).toFixed(2));
        s.sup.setAttribute('opacity', t > 5800 ? (s.yellow ? .95 : .25) : 0);
        if (t > 5800) s.spin.liq.setAttribute('d', s.spin.liq.getAttribute('d'));
        if (t > 6400 && !s.txt.__on) { s.txt.__on = 1; Sh.fade(s.txt, 1, 400); }
      });
    };
  }
  /* ---------- 脑膜刺激征 ---------- */
  function rSigns() {
    var g = L.root, W = window.Walker; T(g, 24, 34, '脑膜刺激征：三个动作，正常和阳性对着看', { 'font-size': 18, class: 't-b' });
    function cl(x) { return Math.max(0, Math.min(1, x)); } function e(t, a, b) { return Sh.ease(cl((t - a) / (b - a))); }
    var P = [
      { t: '颈强直', how: ['托起枕部，让头前屈'], ok: '下颏能碰到胸骨柄', bad: '脖子硬，头和上身一起被抬起' },
      { t: 'Kernig 征', how: ['髋、膝都屈成直角，再伸直小腿'], ok: '小腿能伸到 135° 以上', bad: '伸不到 135°，并且疼' },
      { t: 'Brudzinski 征', how: ['托起枕部屈颈，看腿动不动'], ok: '腿不动', bad: '两侧髋、膝自己弯起来' }
    ];
    var cols = P.map(function (p, k) {
      var x = 20 + k * 310, G = S('g', null, g), bed = 306, hip = x + 152, s = .72; S('rect', { x: x, y: 50, width: 300, height: 336, rx: 12, class: 'pc' }, G);
      T(G, x + 16, 78, p.t, { 'font-size': 17, class: 't-b', fill: 'var(--acc)' }); T(G, x + 16, 101, p.how[0], { 'font-size': 13.5, class: 't-mut' }); var st = T(G, x + 284, 78, '', { 'font-size': 15, 'text-anchor': 'end', class: 't-b' });
      S('rect', { x: x + 14, y: bed, width: 272, height: 12, rx: 5, class: 'bed' }, G); var pil = S('rect', { x: x + 22, y: bed - 9, width: 44, height: 9, rx: 4, class: 'pil' }, G); if (k !== 1) pil.setAttribute('opacity', 0);
      var man = W.lying(G, hip, bed, s, { nose: 1 }), arm = S('path', { class: 'sleeve' }, G), hand = S('circle', { r: 7.5, class: 'headc' }, G), z = S('path', { class: 'zapp', opacity: 0 }, G), arc = S('path', { class: 'arcp' }, G), deg = T(G, 0, 0, '', { 'font-size': 14.5, class: 't-b halo' });
      var res = T(G, x + 150, 346, '', { 'font-size': 14.5, 'text-anchor': 'middle', class: 't-b' }), mk = T(G, x + 150, 369, '', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); return { x: x, man: man, arm: arm, hand: hand, z: z, arc: arc, deg: deg, st: st, res: res, mk: mk, bed: bed, hip: hip, s: s };
    });
    S('rect', { x: 20, y: 396, width: 920, height: 134, rx: 12, class: 'pc' }, g);
    [['见于', '脑膜炎、蛛网膜下腔出血、脑水肿和颅内压增高（p111）'], ['为什么', '颈上节段脊神经根受刺激 → 颈强直；腰骶节段受刺激 → Kernig 征、Brudzinski 征'], ['会漏掉', '深昏迷时可消失；老年人、肥胖者下颏本来就碰不到胸骨柄；先排除颈椎病'], ['分离', '颈强直阳性而 Kernig 征阴性 → 想到颅后窝占位、小脑扁桃体疝']].forEach(function (r, k) { T(g, 36, 424 + k * 29, r[0], { 'font-size': 14, class: 't-b', fill: k > 1 ? 'var(--lesion)' : 'var(--stt)' }); T(g, 100, 424 + k * 29, r[1], { 'font-size': 14 }); });
    seq.tick = function (t) {
      var c = t % 9000, bad = c >= 4000, u = bad ? c - 4000 : c, back = bad ? 1 - e(u, 4300, 4900) : 1 - e(u, 3300, 3900);
      cols.forEach(function (o, k) {
        var a = e(u, 400, 1500) * back, b = e(u, 1500, 2600) * back, L0 = { h: 0, k: 0, a: 0 }, L1 = { h: 0, k: 0, a: 0 }, P = { lean: 0, head: 0, F: L0, B: L1, aF: { s: -6, e: 0 }, aB: { s: -8, e: 0 } }, H, from, ang = null;
        if (k === 0) { P.head = bad ? 9 * a : 50 * a; P.lean = bad ? 17 * a : 3 * a; }
        if (k === 1) { var kn = 90 * a - (bad ? 26 : 74) * b; if (a < 1 && b <= 0) kn = 90 * a; P.F = { h: 90 * a, k: Math.max(0, kn), a: 0 }; ang = 180 - Math.max(0, kn); }
        if (k === 2) { P.head = (bad ? 44 : 50) * a; P.lean = 5 * a; if (bad) { var q = e(u, 700, 2000) * back; P.F = { h: 46 * q, k: 86 * q, a: 0 }; P.B = { h: 40 * q, k: 76 * q, a: 0 }; } }
        o.man.pose(P); var hd = o.man.at('head'), an = o.man.at('aF'), kf = o.man.at('kF');
        if (k === 1) { H = [an[0] - 2, an[1] - 4]; from = [o.x + 262, 126]; } else { H = [hd[0] - 6, hd[1] + 14]; from = [o.x + 14, o.bed + 26]; }
        o.hand.setAttribute('cx', H[0].toFixed(1)); o.hand.setAttribute('cy', H[1].toFixed(1)); o.arm.setAttribute('d', 'M' + from[0] + ',' + from[1] + ' Q' + (k === 1 ? (H[0] + from[0]) / 2 + 22 : o.x + 18) + ',' + ((H[1] + from[1]) / 2).toFixed(1) + ' ' + H[0].toFixed(1) + ',' + H[1].toFixed(1)); var vis = u > 250 && back > .02 ? 1 : .25; o.arm.setAttribute('opacity', vis); o.hand.setAttribute('opacity', vis);
        var hold = bad ? u > 1500 && u < 4300 : u > 1500 && u < 3300; o.st.textContent = bad ? '阳性' : '正常'; o.st.setAttribute('fill', bad ? 'var(--lesion)' : 'var(--ok)');
        o.res.textContent = hold || (k === 1 && u > 2400 && back > .5) ? cols && [['下颏能碰到胸骨柄', '脖子硬，头和上身一起抬起'], ['小腿能伸到 135° 以上', '伸不到 135° 就疼'], ['腿不动', '两侧髋、膝自己弯起来']][k][bad ? 1 : 0] : ''; o.res.setAttribute('fill', bad ? 'var(--lesion)' : 'var(--ok)');
        var pn = bad && ((k === 0 && u > 1400) || (k === 1 && u > 2400)) && back > .6; o.z.setAttribute('opacity', pn ? (.55 + .45 * Math.sin(t / 70)).toFixed(2) : 0); if (pn) { var zx = k ? kf[0] - 34 : hd[0] + 26, zy = k ? kf[1] + 34 : hd[1] - 32; o.z.setAttribute('d', 'M' + zx.toFixed(1) + ',' + zy.toFixed(1) + ' l8,9 l-7,3 l10,12'); }
        if (k === 1 && u > 1500 && back > .5) { var hp = o.man.at('hip'), r = 24, a1 = Math.atan2(hp[1] - kf[1], hp[0] - kf[0]), a2 = Math.atan2(an[1] - kf[1], an[0] - kf[0]); o.arc.setAttribute('d', 'M' + (kf[0] + r * Math.cos(a1)).toFixed(1) + ',' + (kf[1] + r * Math.sin(a1)).toFixed(1) + ' A' + r + ',' + r + ' 0 0 0 ' + (kf[0] + r * Math.cos(a2)).toFixed(1) + ',' + (kf[1] + r * Math.sin(a2)).toFixed(1)); o.deg.textContent = Math.round(ang) + '°'; o.deg.setAttribute('x', kf[0] + 34); o.deg.setAttribute('y', kf[1] + 26); o.deg.setAttribute('fill', bad ? 'var(--lesion)' : 'var(--ok)'); } else if (k === 1) { o.arc.setAttribute('d', 'M0,0'); o.deg.textContent = ''; }
      });
    };
  }
  /* ---------- HSE ---------- */
  /* ---------- FLAIR 轴位（颞叶、中脑层面）：头皮、颅骨、脑脊液黑、灰质比白质亮。中心 (230,290) ---------- */
  function plFlair(g) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, g), WM = '#747474', GM = '#a6a6a6', DKK = '#050505', i, s = '';
    [[176, 220, '#c4c4c4'], [169, 212, '#1a1a1a'], [166, 209, '#4c4c4c'], [161, 204, DKK]].forEach(function (e) { S('ellipse', { cx: 230, cy: 290, rx: e[0], ry: e[1], fill: e[2] }, G); }); S('ellipse', { cx: 230, cy: 290, rx: 172, ry: 216, fill: 'none', stroke: '#000', 'stroke-width': 7, 'stroke-opacity': .35, filter: A.blur(3) }, G);
    function lobe(d, o) { S('path', { d: d, fill: WM }, G); A.ribbon(G, d, Object.assign({ c: GM, w: 7.500, step: 25, len: 21, ao: 12, line: '#111' }, o)); S('path', { d: d, fill: 'none', stroke: '#2b2b2b', 'stroke-width': 1.4 }, G); }
    [0, 1].forEach(function (k) {
      function X(d) { return k ? d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (q, a, b) { return (460 - a) + ',' + b; }) : d; }
      lobe(X('M226,100 C172,96 114,142 104,232 C112,248 142,240 170,250 C190,262 210,266 224,252 C228,200 228,150 226,100 Z'), { seed: 5 + k * 6, skip: function (x, y) { return Math.abs(x - 230) < 12 && y > 150 && y % 60 < 30; } });
      lobe(X('M88,266 C108,258 142,262 166,276 C190,292 200,330 194,362 C188,398 158,420 126,404 C94,384 78,318 88,266 Z'), { seed: 9 + k * 4 }); S('path', { d: X('M162,330 C168,336 170,350 166,362 C160,356 158,342 162,330 Z'), fill: DKK }, G);
      S('path', { d: X('M128,250 C150,252 176,260 200,276 C206,282 200,290 192,286 C172,274 150,266 126,262 Z'), fill: GM }, G); S('path', { d: X('M100,252 C120,254 150,258 178,272'), fill: 'none', stroke: DKK, 'stroke-width': 4 }, G);
    });
    var MB = 'M230,300 C250,294 268,304 271,326 C273,346 258,364 242,366 C236,366 233,362 230,362 C227,362 224,366 218,366 C202,364 187,346 189,326 C192,304 210,294 230,300 Z'; S('path', { d: MB, fill: '#8a8a8a', stroke: '#2b2b2b', 'stroke-width': 1.4 }, G); A.soft(G, 'M204,318 C212,326 214,336 210,346 M256,318 C248,326 246,336 250,346', '#5e5e5e', 5, .7, 2); S('ellipse', { cx: 230, cy: 352, rx: 3, ry: 4.500, fill: DKK }, G); S('path', { d: 'M214,280 L226,284 L230,281 L234,284 L246,280 L238,289 L246,297 L230,292 L214,297 L222,289 Z', fill: '#7e7e7e' }, G); [[206, 286], [254, 286], [230, 298]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 3.4, fill: '#000' }, G); });
    var CB = 'M132,424 C152,392 200,384 230,390 C260,384 308,392 328,424 C318,462 272,484 230,484 C188,484 142,462 132,424 Z'; S('path', { d: CB, fill: '#878787' }, G); for (i = 0; i < 9; i++) s += 'M' + (146 + i * 2) + ',' + (416 + i * 7.4).toFixed(1) + ' C' + 180 + ',' + (398 + i * 9.4).toFixed(1) + ' 214,' + (396 + i * 10).toFixed(1) + ' 230,' + (398 + i * 9.8).toFixed(1) + ' C246,' + (396 + i * 10).toFixed(1) + ' 280,' + (398 + i * 9.4).toFixed(1) + ' ' + (314 - i * 2) + ',' + (416 + i * 7.4).toFixed(1); A.line(G, s, '#3a3a3a', 1.3, .75); A.line(G, 'M230,390 V484', '#2b2b2b', 1.6, .7); S('path', { d: CB, fill: 'none', stroke: '#2b2b2b', 'stroke-width': 1.4 }, G);
    S('ellipse', { cx: 230, cy: 290, rx: 161, ry: 204, fill: 'none', stroke: '#000', 'stroke-width': 26, 'stroke-opacity': .35, filter: A.blur(9) }, G); return G;
  }
  function rHse() {
    var g = L.root, df = S('defs', null, g), rg = S('radialGradient', { id: 'lesg' }, df);
    S('stop', { offset: '0', 'stop-color': '#ffffff', 'stop-opacity': 1 }, rg); S('stop', { offset: '.6', 'stop-color': '#f0f0f0', 'stop-opacity': .85 }, rg); S('stop', { offset: '1', 'stop-color': '#e0e0e0', 'stop-opacity': 0 }, rg);
    T(g, 24, 36, 'HSV-1 出血坏死性脑炎', { 'font-size': 18, class: 't-b' });
    var c = [230, 290];
    plFlair(g);
    seq.les = [
      S('ellipse', { cx: 172, cy: 330, rx: 30, ry: 56, class: 'hsel' }, g),
      S('ellipse', { cx: 178, cy: 268, rx: 26, ry: 18, class: 'hsel' }, g),
      S('ellipse', { cx: 200, cy: 222, rx: 30, ry: 18, class: 'hsel' }, g),
      S('ellipse', { cx: 292, cy: 334, rx: 18, ry: 34, class: 'hsel' }, g)
    ];
    T(g, 60, 112, '右', { 'font-size': 14, class: 't-b' }); T(g, 390, 112, '左', { 'font-size': 14, class: 't-b' });
    [['额叶眶面', 200, 222, 40, 150], ['岛叶', 178, 268, 40, 196], ['颞叶内侧', 172, 330, 30, 500]].forEach(function (l) { S('line', { x1: l[1], y1: l[2], x2: l[3] + 52, y2: l[4] - 6, stroke: 'var(--sym)', 'stroke-width': 1.2 }, g); T(g, l[3], l[4], l[0], { 'font-size': 13, fill: 'var(--sym)', class: 't-b' }); });
    T(g, 230, 530, 'FLAIR 轴位示意：不对称分布', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    // EEG
    S('rect', { x: 450, y: 56, width: 490, height: 150, rx: 10, class: 'eegbg' }, g);
    T(g, 462, 80, 'EEG：高波幅慢波，颞、额区明显，可有尖波、棘波', { 'font-size': 12.5, fill: '#9fd' });
    T(g, 462, 130, '右颞', { 'font-size': 11.5, fill: '#9fd' }); T(g, 462, 180, '左颞', { 'font-size': 11.5, fill: '#9fd' });
    seq.e1 = S('path', { class: 'eeg' }, g); seq.e2 = S('path', { class: 'eeg' }, g);
    var pts = ['急性起病：发热、头痛 + 突出的精神行为异常、人格改变、记忆减退', '癫痫发作、意识障碍；部分口唇疱疹', 'CSF：压力正常或↑，白细胞多为（50～100）×10⁶/L，淋巴为主，可有红细胞；糖、氯化物正常', '确诊：CSF HSV-PCR 阳性', '治疗：怀疑即用阿昔洛韦 15～30 mg/(kg·d)，分 3 次静滴，14～21 天'];
    var y = 236; pts.forEach(function (s, i) { y = Sh.block(g, 456, y, '• ' + s, { size: 14, width: 480, attrs: i >= 3 ? { class: 't-b' } : {} }) + 6; });
    seq.tick = function (t) {
      var f = Math.min(1, t / 4000);
      seq.les.forEach(function (e, i) { e.setAttribute('opacity', (Math.min(1, f * (i === 3 ? .6 : 1.1)) * (.75 + .25 * Math.sin(t / 400))).toFixed(2)); });
      var d1 = '', d2 = '';
      for (var x = 0; x <= 430; x += 2) {
        var tt = (x * 6 + t) / 1000, p = tt % 1.1, v1 = 4 * Math.sin(x * .5 + t / 60) + 3 * Math.sin(x * .13);
        if (p < .08) v1 += -34 * Math.sin(p / .08 * Math.PI); else if (p < .2) v1 += 12 * Math.sin((p - .08) / .12 * Math.PI);
        var v2 = 5 * Math.sin(x * .37 + t / 90) + 3 * Math.sin(x * .11 + 1);
        d1 += (x ? 'L' : 'M') + (500 + x) + ',' + (130 + v1).toFixed(1); d2 += (x ? 'L' : 'M') + (500 + x) + ',' + (180 + v2).toFixed(1);
      }
      seq.e1.setAttribute('d', d1); seq.e2.setAttribute('d', d2);
    };
  }
  /* ---------- 自免脑炎 ---------- */
  function rNmdar() {
    var g = L.root;
    T(g, 24, 36, '抗 NMDAR 脑炎：典型病程', { 'font-size': 18, class: 't-b' });
    var st = [['前驱期', '发热、头痛、类“感冒”'], ['精神症状期', '焦虑、幻觉、妄想、激越（常先到精神科）'], ['无反应期', '缄默、紧张症、意识下降'], ['运动过多期', '口-面部不自主运动、癫痫、自主神经不稳、中枢性低通气'], ['恢复期', '数月，逐渐好转']];
    seq.st = st.map(function (s, i) {
      var x = 24 + i * 186, G = S('g', { opacity: .3 }, g);
      S('rect', { x: x, y: 60, width: 172, height: 150, rx: 12, class: 'pc' }, G);
      T(G, x + 14, 88, (i + 1) + '. ' + s[0], { 'font-size': 15.5, class: 't-b', fill: i === 3 ? 'var(--lesion)' : 'var(--acc)' });
      Sh.block(G, x + 14, 116, s[1], { size: 13.5, width: 150 });
      if (i < 4) T(g, x + 180, 140, '›', { 'font-size': 22, class: 't-mut', 'text-anchor': 'middle' });
      return G;
    });
    var c1 = S('g', null, g);
    S('rect', { x: 24, y: 232, width: 440, height: 270, rx: 12, class: 'pc' }, c1);
    T(c1, 40, 260, '抗 NMDAR 脑炎（最常见）', { 'font-size': 16, class: 't-b' });
    var y = 288; ['青年女性多见，常合并卵巢畸胎瘤 → 盆腔超声/MRI', '确诊：CSF 抗 NMDAR 抗体阳性（比血清敏感）', '一线：大剂量激素 + IVIg 或血浆置换；有肿瘤尽早切除', '二线：利妥昔单抗、环磷酰胺', 'MRI 常正常或轻微异常；EEG 可见 δ 刷'].forEach(function (s) { y = Sh.block(c1, 40, y, '• ' + s, { size: 14, width: 410 }) + 6; });
    var c2 = S('g', null, g);
    S('rect', { x: 490, y: 232, width: 450, height: 270, rx: 12, class: 'pc' }, c2);
    T(c2, 506, 260, '抗 LGI1 脑炎', { 'font-size': 16, class: 't-b' });
    y = 288; ['中老年男性多见', '面-臂肌张力障碍发作（FBDS）：同侧面部与上肢短暂抽动，每日数十次', '顽固性低钠血症（SIADH）', '近事记忆障碍为主的边缘性脑炎'].forEach(function (s) { y = Sh.block(c2, 506, y, '• ' + s, { size: 14, width: 420 }) + 6; });
    seq.face = S('g', { transform: 'translate(800,416)' }, g);   // 半身像：发作时同侧口角和上肢一起抽
    seq.arm = window.Atlas.limbOf(seq.face, [18, 14, 10], { r: 2.6, d: 'M38,56 L72,72 L98,48' });
    S('rect', { x: -9, y: 20, width: 18, height: 26, rx: 6, fill: 'var(--skin2)' }, seq.face);
    S('path', { d: 'M-50,84 C-50,52 -30,43 -11,38 Q0,48 11,38 C30,43 50,52 50,84 Z', fill: 'url(#g-shirt)', stroke: '#46566a', 'stroke-width': 1 }, seq.face);
    Sh.headBase(seq.face, 0, 0, 23, 29);
    Sh.eye(seq.face, -9, -3, 6); Sh.eye(seq.face, 9, -3, 6);
    seq.mouth = S('path', { d: 'M-8,15 Q0,19 8,15', fill: 'none', stroke: '#c2474f', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, seq.face);
    seq.tick = function (t) {
      var k = Math.min(4, Math.floor(t / 2000));
      seq.st.forEach(function (e, i) { e.setAttribute('opacity', i <= k ? (i === k ? 1 : .7) : .3); });
      var jerk = (t % 1800) < 260;
      seq.arm.setAttribute('d', jerk ? 'M38,56 L74,44 L84,12' : 'M38,56 L72,72 L98,48');
      seq.mouth.setAttribute('d', jerk ? 'M-7,15 Q4,15 12,8' : 'M-8,15 Q0,19 8,15');
    };
  }
  /* ---------- 题眼速认 ---------- */
  function rClues() {
    var g = L.root;
    T(g, 24, 36, '看到这些，直接认出来', { 'font-size': 18, class: 't-b' });
    var cards = [['神经梅毒：阿-罗瞳孔', '对光反射消失、调节反射存在；瞳孔小、不等大 → 大剂量青霉素 G'], ['克-雅病（CJD）', '快速进展痴呆 + 肌阵挛；EEG 周期性三相波；DWI 皮质“飘带征”；CSF 14-3-3'], ['脑囊虫病', '吃米猪肉史；最常见症状为癫痫；CT/MRI 多发囊性灶 + 点状头节、钙化 → 阿苯达唑 + 激素']];
    cards.forEach(function (c, i) { var x = 24 + i * 310; S('rect', { x: x, y: 56, width: 292, height: 456, rx: 12, class: 'pc' }, g); T(g, x + 16, 86, c[0], { 'font-size': 16, class: 't-b' }); Sh.block(g, x + 16, 404, c[1], { size: 14, width: 262 }); });
    // 1 瞳孔
    var e = S('g', { transform: 'translate(170,220)' }, g);
    var EB = window.Atlas.eyeball(e, 0, 0, 92, 1); seq.pupil = EB.pupil;
    seq.sun = T(g, 64, 150, '☀ 光照', { 'font-size': 15, fill: 'var(--sym)', class: 't-b', opacity: 0 });
    seq.pen = S('g', { opacity: 0 }, g); S('line', { x1: 0, y1: 0, x2: 0, y2: -60, stroke: 'var(--ink)', 'stroke-width': 4 }, seq.pen); T(seq.pen, 10, -30, '看近处', { 'font-size': 14, class: 't-b' });
    seq.res = T(g, 170, 318, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' });
    // 2 EEG
    S('rect', { x: 352, y: 110, width: 264, height: 110, rx: 8, class: 'eegbg' }, g);
    seq.eeg = S('path', { class: 'eeg' }, g);
    var dwi = S('g', { transform: 'translate(484,290)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 74, ry: 52, fill: '#1a1a1a' }, dwi);
    S('ellipse', { cx: 0, cy: 0, rx: 66, ry: 46, fill: '#6a6a6a' }, dwi);
    S('ellipse', { cx: 0, cy: 0, rx: 52, ry: 34, fill: '#4a4a4a' }, dwi);
    S('path', { d: 'M-64,-8 C-62,-30 -40,-44 -8,-46 M20,-45 C40,-42 58,-30 64,-10 M-60,16 C-54,32 -38,42 -18,45', fill: 'none', stroke: '#fafafa', 'stroke-width': 5, class: 'ribbon' }, dwi);
    T(g, 484, 364, 'DWI：皮质飘带征', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    // 3 囊虫
    var ct = S('g', { transform: 'translate(790,222)' }, g);
    S('ellipse', { cx: 0, cy: 0, rx: 100, ry: 116, fill: '#e9e9e9' }, ct);
    S('ellipse', { cx: 0, cy: 0, rx: 92, ry: 108, fill: '#6d6d6d' }, ct);
    [[-50, -60], [30, -40], [-20, 20], [50, 40], [-60, 50], [10, 80], [60, -80]].forEach(function (p, i) { S('circle', { cx: p[0], cy: p[1], r: 12, fill: '#2a2a2a', stroke: '#444' }, ct); S('circle', { cx: p[0] + 4, cy: p[1] - 3, r: 3, fill: '#f4f4f4' }, ct); });
    [[-80, -10], [80, 0], [-30, -90]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 4, fill: '#fff' }, ct); });
    T(g, 790, 364, 'CT：多发囊性灶 + 头节、钙化点', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.tick = function (t) {
      var ph = (t % 6000) / 6000, light = ph < .45, near = ph >= .5 && ph < .95;
      seq.sun.setAttribute('opacity', light ? (.6 + .4 * Math.sin(t / 120)) : 0);
      seq.pen.setAttribute('opacity', near ? 1 : 0);
      var np = near ? Math.min(1, (ph - .5) / .2) : 0;
      seq.pen.setAttribute('transform', 'translate(' + (290 - 70 * np) + ',' + (176 - 10 * np) + ')');
      var r = near ? 13 - 7 * np : 13; seq.pupil.setAttribute('r', r.toFixed(1));
      seq.res.textContent = light ? '光照：瞳孔不缩' : near ? '看近：瞳孔缩小' : '';
      seq.res.setAttribute('fill', light ? 'var(--lesion)' : 'var(--ok)');
      var d = '';
      for (var x = 0; x <= 244; x += 2) { var tt = (x * 5 + t) / 1000, p = tt % 1, v = 3 * Math.sin(x * .7 + t / 70); if (p < .06) v -= 30 * Math.sin(p / .06 * Math.PI); else if (p < .14) v += 22 * Math.sin((p - .06) / .08 * Math.PI); else if (p < .2) v -= 8 * Math.sin((p - .14) / .06 * Math.PI); d += (x ? 'L' : 'M') + (362 + x) + ',' + (165 + v).toFixed(1); }
      seq.eeg.setAttribute('d', d);
    };
  }
  var TABLE = '<h2>四种脑膜炎脑脊液鉴别</h2><div class="tw"><table><tr><th></th><th>化脓性</th><th>结核性</th><th>病毒性</th><th>隐球菌</th></tr>' +
    '<tr><td>压力</td><td>↑↑</td><td>↑↑（200～400 mmH₂O）</td><td>正常/轻↑</td><td>常增高</td></tr>' +
    '<tr><td>外观</td><td>浑浊、米汤样</td><td>毛玻璃、薄膜</td><td>清亮</td><td>透明/微混</td></tr>' +
    '<tr><td>白细胞（×10⁶/L）</td><td>&gt;1000，中性粒</td><td>100–500，淋巴</td><td>10–500（一般 &lt;1000），淋巴</td><td>5–200，淋巴</td></tr>' +
    '<tr><td>蛋白</td><td>↑↑</td><td>↑↑（1–2 g/L）</td><td>正常/轻↑</td><td>↑</td></tr>' +
    '<tr><td>糖</td><td>↓↓</td><td>↓</td><td>正常</td><td>↓↓</td></tr>' +
    '<tr><td>氯化物</td><td>↓</td><td><b>↓↓</b></td><td>正常</td><td>↓</td></tr>' +
    '<tr><td>确诊</td><td>革兰染色、培养</td><td>X-pert MTB/RIF（优选）、抗酸染色、培养</td><td>病毒 PCR/抗体</td><td>墨汁染色、荚膜抗原</td></tr>' +
    '<tr><td>治疗</td><td>病原未明先用三代头孢（头孢曲松/头孢噻肟）；耐药肺炎球菌加万古霉素</td><td>HRZE + 激素</td><td>对症（HSV 用阿昔洛韦）</td><td>两性霉素 B + 氟胞嘧啶 → 氟康唑</td></tr></table></div>' +
    '<p>正常值：压力 80–180 mmH₂O；白细胞 (0–5)×10⁶/L；蛋白 0.15–0.45 g/L；糖 2.5–4.4 mmol/L；氯化物 120–130 mmol/L。</p>';
  var HTML = {
    compare: TABLE + '<div class="box tip"><b class="t">口诀</b>化脑浑浊中性多糖大降；结脑薄膜淋巴多氯大降；病脑清亮糖氯都正常；隐球像结脑、墨汁染色定。</div>',
    flow: '<h2>脑脊液循环</h2><p>侧脑室脉络丛 → 室间孔 → 第三脑室 → 中脑导水管 → 第四脑室 → 正中孔、外侧孔 → 蛛网膜下腔 → 蛛网膜颗粒 → 上矢状窦。</p><div class="tw"><table><tr><th>类型</th><th>机制</th><th>脑室</th></tr><tr><td>梗阻性（非交通性）</td><td>脑室系统内梗阻（导水管狭窄、肿瘤）</td><td>梗阻以上扩大</td></tr><tr><td>交通性</td><td>蛛网膜下腔/颗粒吸收障碍（SAH、脑膜炎后）</td><td>全部扩大</td></tr></table></div><div class="box tip"><b class="t">正常压力脑积水</b>步态障碍（磁性步态）+ 认知障碍 + 尿失禁；CSF 压力正常；分流术可改善，属“可治性痴呆”。</div>',
    lp: '<h2>腰椎穿刺</h2><ul><li>部位：成人 L3–4 或 L4–5 间隙（脊髓圆锥止于 L1 下缘）</li><li>体位：侧卧，屈颈抱膝</li><li>侧卧位压力 80–180 mmH₂O；&gt;200 提示颅内压增高，&lt;70 提示颅内压降低（p115）</li></ul><div class="box warn"><b class="t">相对禁忌证（p114）</b>① 严重高颅压、明显视乳头水肿、颅后窝占位（可引起脑疝；必须做时尽量少放液，并先用脱水剂）；② 穿刺部位有感染灶、脊柱结核或开放性损伤；③ 有明显出血倾向，或病情危重不宜搬动；④ 脊髓压迫症，脊髓功能处于即将丧失的临界状态。</div><h3>并发症</h3><ul><li><b>腰穿后头痛</b>（约 25%）：低颅压所致，24 小时内出现，坐起加重、平卧减轻，持续 2～8 天多自行缓解；用细的无创针，术后去枕平卧 4～6 h，多饮水、卧床</li><li><b>脑疝</b>：高颅压时放液过多过快；疑颅后窝占位先做影像</li><li>神经根痛、感染、出血少见</li></ul>',
    tubes: '<h2>三管试验</h2><div class="tw"><table><tr><th></th><th>SAH</th><th>穿刺损伤</th></tr><tr><td>三管颜色</td><td>均匀一致血性</td><td>逐管变淡</td></tr><tr><td>离心上清</td><td>黄色提示陈旧性出血（新鲜出血可无色）</td><td>无色</td></tr><tr><td>凝固</td><td>不凝</td><td>可凝</td></tr></table></div><p>SAH 首选头颅 CT 平扫；CT 阴性仍高度怀疑 → 腰穿；病因（动脉瘤）首选 DSA。</p>',
    signs: '<h2>脑膜刺激征</h2><ul><li><b>颈强直</b>：被动屈颈有抵抗</li><li><b>Kernig 征</b>：屈髋屈膝 90° 后被动伸膝受限（&lt;135°）伴疼痛</li><li><b>Brudzinski 征</b>：被动屈颈时双髋、膝不自主屈曲</li></ul><div class="box warn"><b class="t">易混</b>Lasègue 征（直腿抬高试验）是神经根刺激征，见于腰椎间盘突出、坐骨神经痛，不属于脑膜刺激征。</div>',
    hse: '<h2>单纯疱疹病毒性脑炎</h2><ul><li>约 90% 由 HSV-1 引起</li><li>额叶眶面、颞叶内侧、岛叶出血坏死</li><li>精神行为异常、癫痫、意识障碍</li><li>MRI：颞叶内侧/额叶眶面 T2/FLAIR 高信号；EEG：弥漫性高波幅慢波，颞、额区更明显，可有颞区尖波、棘波</li><li>CSF：可有红细胞，糖氯正常；HSV-PCR 金标准</li><li><b>阿昔洛韦</b> 15～30 mg/(kg·d)，分 3 次静滴，14～21 天（p242）</li></ul>',
    nmdar: '<h2>自身免疫性脑炎</h2><div class="tw"><table><tr><th></th><th>抗 NMDAR</th><th>抗 LGI1</th></tr><tr><td>人群</td><td>青年女性</td><td>中老年男性</td></tr><tr><td>题眼</td><td>精神症状 + 口面部不自主运动 + 低通气</td><td>FBDS + 低钠血症</td></tr><tr><td>肿瘤</td><td>卵巢畸胎瘤</td><td>少见</td></tr><tr><td>治疗</td><td colspan="2">激素 + IVIg/PE；二线利妥昔单抗、环磷酰胺</td></tr></table></div>',
    clues: '<h2>题眼速认</h2><ul><li><b>阿-罗瞳孔</b>：对光反射消失、调节反射存在 → 神经梅毒，青霉素 G</li><li><b>CJD</b>：快速进展痴呆 + 肌阵挛 + 周期性三相波 + DWI 飘带征 + 14-3-3</li><li><b>脑囊虫</b>：癫痫 + 多发囊性灶（头节）→ 阿苯达唑/吡喹酮 + 激素</li></ul>'
  };
  Sh.mount({
    title: '脑脊液与中枢神经系统感染',
    sub: '四种脑膜炎脑脊液怎么分；脑脊液循环与脑积水；腰穿正常值与禁忌；SAH 三管试验；脑膜刺激征；HSE、自身免疫性脑炎与题眼速认',
    items: ITEMS, defaultId: 'compare', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: TABLE, tableName: '脑脊液总表'
  });
})();
