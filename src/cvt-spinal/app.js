(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', RED = 'var(--acc)', BLUE = 'var(--stt)', GRN = 'var(--dcml)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', MOT = 'var(--mot)', LES = 'var(--lesion)';
  var VEIN = 'var(--stt)', CLOT = 'var(--lesion)', NERVE = 'var(--org)';
  var ITEMS = [
    { id: 'sss', name: '上矢状窦血栓：高颅压为主', short: '上矢状窦血栓', group: '脑静脉血栓形成', cap: '最常见的 CVT，多为非感染性；静脉回流和脑脊液吸收受阻 → 高颅压，可伴癫痫和局灶体征', tourMs: 12000 },
    { id: 'cav', name: '海绵窦血栓：眼球突出 + 眼肌麻痹', short: '海绵窦血栓', group: '脑静脉血栓形成', cap: '多为感染性（面部危险三角区）；眶周水肿、眼球突出，窦内Ⅲ、Ⅳ、Ⅵ、Ⅴ1 受损', tourMs: 11000 },
    { id: 'lat', name: '侧窦血栓：中耳炎、乳突炎', short: '侧窦血栓', group: '脑静脉血栓形成', cap: '中耳炎、乳突炎扩散到乙状窦；高颅压、展神经麻痹、颈静脉孔综合征；压颈试验患侧不升', tourMs: 11000 },
    { id: 'cvtdx', name: 'CVT 影像与治疗：空三角征、MRV、抗凝', short: '影像与治疗', group: '脑静脉血栓形成', cap: 'CT 增强空三角征；MRV 是最好的无创检查；尽早低分子肝素抗凝，少量出血不是绝对禁忌', tourMs: 11000 },
    { id: 'asa', name: '脊髓前动脉综合征', short: '脊髓前动脉', group: '脊髓血管病', cap: '前 2/3 梗死：根痛 → 截瘫 + 痛温觉缺失、深感觉保留 + 尿便障碍；MRI 铅笔征、鹰眼征', tourMs: 11000 },
    { id: 'psa', name: '脊髓后动脉综合征与中央动脉综合征', short: '后动脉 / 中央动脉', group: '脊髓血管病', cap: '后动脉：深感觉缺失 + 感觉性共济失调；中央动脉：节段性下运动神经元瘫', tourMs: 10000 },
    { id: 'svm', name: '脊髓血管畸形与间歇性跛行', short: '血管畸形 / 跛行', group: '脊髓血管病', cap: '硬脊膜动静脉瘘最常见：中老年男性、渐进性截瘫，激素可加重；间歇性跛行分三种', tourMs: 11000 },
    { id: 'stage', name: '脊髓压迫症：髓外压迫三期', short: '压迫三期', group: '脊髓压迫症', cap: '髓外：根痛期 → 部分受压（半切）→ 完全受压（横贯），感觉障碍自下而上；髓内自上而下', tourMs: 12000 },
    { id: 'loc3', name: '髓内、髓外硬膜内、硬膜外病变鉴别', short: '横向定位', group: '脊髓压迫症', cap: '造影：髓内梭形膨大、髓外硬膜内杯口状、硬膜外锯齿状；严重梗阻见 Froin 综合征', tourMs: 11000 },
    { id: 'vs', name: '急性脊髓炎、脊髓压迫症、脊髓血管病鉴别', short: '三者鉴别', group: '脊髓压迫症', cap: '脊髓炎：病前感染、数天达峰、无梗阻；压迫症：进展慢、根痛、梗阻；血管病：卒中样起病', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { sss: rSSS, cav: rCav, lat: rLat, cvtdx: rDx, asa: rASA, psa: rPSA, svm: rSVM, stage: rStage, loc3: rLoc3, vs: rVs };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w, lh: Math.round((size || 13.5) * 1.45) }) + 4; }); return y; }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { class: 'halo', 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || 'var(--ink)'; return t; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function lead(g, x1, y1, x2, y2, color) { S('path', { d: 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, fill: 'none', stroke: color || 'var(--mut)', 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }, g); S('circle', { cx: x2, cy: y2, r: 3, fill: color || 'var(--mut)' }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function tube(g, d, w, col) { window.Atlas.tube(g, d, w, col || VEIN, { cap: 'round' }); return S('path', { d: d, fill: 'none', stroke: '#cfe0f5', 'stroke-width': Math.max(1.5, w * .35), 'stroke-linecap': 'round', 'stroke-dasharray': '2 12', opacity: .9 }, g); }
  function box(g, x, y, w, h, s, o) {
    o = o || {}; var fs = o.size || 13, lh = Math.round(fs * 1.35);
    H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan)', stroke: o.stroke || 'var(--line)', sw: o.stroke ? 2 : 1.2, rx: 9, dash: o.dash });
    var lines = Sh.wrap(s, (w - 16) / fs), y0 = y + h / 2 - (lines.length - 1) * lh / 2 + fs * .36;
    lines.forEach(function (ln, j) { var t = T(g, x + w / 2, y0 + j * lh, ln, { 'font-size': fs, 'text-anchor': 'middle', 'font-weight': o.w || 600 }); if (o.color) t.style.fill = o.color; });
  }

  /* ---------- 上矢状窦血栓 ---------- */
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
  function rSSS() {
    var g = L.root;
    title('上矢状窦血栓：静脉回流和脑脊液吸收同时受阻');
    panel(20, 48, 560, 484, '正中矢状面：硬脑膜静脉窦', VEIN);
    var hd = S('g', null, g);
    var hm = function (x, y) { return [84 + (x - 24), 128 + (y - 6) * 1.12]; }, HD = Med.head(hd, hm, { gran: 1, clip: [21, 80, 558, 451] }), hq = HD.Q;
    lbl(hd, 24, 300, '前', MUT, 'start', 12); lbl(hd, 562, 300, '后', MUT, 'start', 12);
    var flows = [];
    var dS = hq(Med.SSL);
    flows.push(tube(g, dS, 13));
    flows.push(tube(g, hq('M126,112 C146,82 210,69 262,70 C316,72 354,84 366,108'), 6));
    flows.push(tube(g, hq('M366,108 C376,134 384,160 404,180 C424,196 446,204 463,208'), 9));
    flows.push(tube(g, hq('M463,208 C446,236 410,240 378,252 C354,262 346,284 345,304 C344,326 346,350 347,364'), 12));
    S('circle', { cx: hm(463, 208)[0], cy: hm(463, 208)[1], r: 11, fill: VEIN }, g);
    var lb = S('g', null, g);
    lbl(lb, 340, 74, '上矢状窦', VEIN, 'middle', 13); lead(lb, 340, 79, 340, 104, VEIN); lbl(lb, 300, 190, '下矢状窦', VEIN, 'middle', 12); lbl(lb, 470, 306, '直窦', VEIN, 'start', 12);
    lbl(lb, 540, 382, '窦汇', VEIN, 'start', 12); lead(lb, 484, 446, 452, 400, VEIN); lbl(lb, 482, 460, '横窦 → 乙状窦', VEIN, 'start', 12); lbl(lb, 420, 520, '颈内静脉', VEIN, 'start', 12);
    lead(lb, 176, 98, hm(Med.GR[0][0], 0)[0] - 8, hm(0, Med.GR[0][1])[1], 'var(--csf-edge)'); lbl(lb, 36, 96, '蛛网膜颗粒：吸收脑脊液', 'var(--csf-edge)', 'start', 12);
    var clot = S('ellipse', { cx: 437, cy: 139, rx: 2, ry: 2, fill: CLOT, transform: 'rotate(35 437 139)' }, g);
    var cong = S('path', { d: hq('M128,58 C176,24 300,16 378,54 C398,66 408,80 404,94 C346,66 216,58 146,84 C134,80 126,70 128,58 Z'), class: 'flat', fill: LES, opacity: 0 }, g);
    var eff = G(g);
    lbl(eff, 316, 164, '回流受阻：脑水肿、出血性梗死', LES, 'middle', 13);
    lbl(eff, 300, 318, '脑脊液吸收↓ → 颅内压↑', LES, 'middle', 13.5);
    panel(596, 48, 344, 484, '临床表现（教材 p198）', LES);
    var rt = S('g', null, g);
    var y = bullets(rt, 612, 106, ['最常见，多为非感染性：产褥期、口服避孕药、妊娠、脱水、易栓症', '高颅压是主要表现：头痛（75%–95%，常是首发或唯一症状）、喷射性呕吐、视乳头水肿、搏动性耳鸣', '婴幼儿：颅缝分离、囟门隆起、额浅静脉怒张', '静脉性梗死或出血：癫痫、偏瘫、失语、偏盲；后部血栓意识障碍更明显', '老年人可仅有头痛、头晕'], 312, 13.5);
    var dt = S('g', null, g);
    var dx = 632, dy = Math.max(y + 8, 430);
    S('rect', { x: dx, y: dy, width: 92, height: 80, rx: 8, fill: '#111' }, dt);
    S('path', { d: 'M' + (dx + 10) + ',' + (dy + 70) + ' C' + (dx + 16) + ',' + (dy + 20) + ' ' + (dx + 76) + ',' + (dy + 20) + ' ' + (dx + 82) + ',' + (dy + 70), fill: 'none', stroke: '#ddd', 'stroke-width': 4 }, dt);
    S('path', { d: 'M' + (dx + 34) + ',' + (dy + 26) + ' L' + (dx + 58) + ',' + (dy + 26) + ' L' + (dx + 46) + ',' + (dy + 48) + ' Z', fill: '#6a6a6a', stroke: '#f4f4f4', 'stroke-width': 3.2 }, dt);
    Sh.block(dt, dx + 104, dy + 26, 'CT 增强“空三角征”：窦壁强化呈三角形，中间是等密度血栓', { size: 12.5, width: 196, lh: 17 });
    seq.tick = function (t) {
      flows.forEach(function (f, i) { var stop = t > 2000 && i === 0; f.setAttribute('stroke-dashoffset', stop ? 0 : (-(t / 40) % 14).toFixed(1)); });
      var e = Sh.ease(Math.min(1, Math.max(0, (t - 1200) / 1600)));
      clot.setAttribute('rx', (2 + 26 * e).toFixed(1)); clot.setAttribute('ry', (2 + 7 * e).toFixed(1));
      cong.setAttribute('opacity', (.26 * Sh.ease(Math.min(1, Math.max(0, (t - 2400) / 1200)))).toFixed(2));
      if (t > 3000 && !eff.__on) { eff.__on = 1; Sh.fade(eff, 1, 500); }
    };
  }

  /* ---------- 海绵窦血栓 ---------- */
  /* ---------- 海绵窦冠状切面：颞叶、第三脑室、视交叉、垂体、蝶鞍和蝶窦、两侧海绵窦 ---------- */
  function plCav(g, o) {
    o = o || {};
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), WM = 'var(--wm)', BO = 'var(--bone)', DU = 'var(--dura)', DF = S('defs', null, G);
    var gr = S('linearGradient', { id: 'cavG', x1: 0, y1: 0, x2: 0, y2: 1 }, DF); [[0, 0], [.34, 1], [1, 1]].forEach(function (s) { S('stop', { offset: s[0], 'stop-color': '#fff', 'stop-opacity': s[1] }, gr); }); S('rect', { x: 18, y: 126, width: 386, height: 190, fill: 'url(#cavG)' }, S('mask', { id: 'cavM', maskUnits: 'userSpaceOnUse', x: 18, y: 126, width: 386, height: 190 }, DF));
    // 上方的脑：两侧颞叶内侧、下丘脑，中间是第三脑室
    var BR = 'M18,120 V236 C22,274 66,286 96,266 C112,255 122,240 148,236 C176,232 200,244 216,254 L274,254 C290,244 314,232 342,236 C368,240 378,255 394,266 C400,270 404,272 408,272 V120 Z', T0 = S('g', { mask: 'url(#cavM)' }, G); S('path', { d: BR, fill: WM }, T0); A.ribbon(T0, BR, { w: 8, step: 25, len: 22, seed: 13, ao: 16, skip: function (x, y) { return y < 140 || Math.abs(x - 245) < 34 || x < 20 || x > 404; } }); S('path', { d: BR, fill: 'none', stroke: mx('var(--gm)', 50, DK), 'stroke-width': 1.4 }, T0);
    [-1, 1].forEach(function (k) { A.solid(T0, 'M' + (245 + k * 8) + ',160 C' + (245 + k * 44) + ',158 ' + (245 + k * 46) + ',206 ' + (245 + k * 30) + ',236 C' + (245 + k * 20) + ',246 ' + (245 + k * 9) + ',244 ' + (245 + k * 8) + ',236 Z', mx('var(--gm)', 84, WM), { ao: 8, rim: 1.4, sw: .8 }); });
    A.solid(T0, 'M239,130 C238,170 240,214 243,242 L247,242 C250,214 252,170 251,130 Z', 'var(--csf)', { ao: 3, rim: 0, sw: 1, edge: 'var(--csf-edge)' });
    // 视交叉、垂体柄
    A.solid(G, 'M208,268 C220,262 270,262 282,268 C288,273 282,280 272,279 C256,277 234,277 218,279 C208,280 202,273 208,268 Z', mx(WM, 90, 'var(--nerve)'), { ao: 5, rim: 1.4, sw: 1 }); A.tube(G, 'M245,277 C246,296 244,314 245,336', 6, mx('var(--cortex)', 88, DK));
    // 蝶骨体和蝶窦
    var b = A.solid(G, 'M126,404 C150,408 172,398 184,376 C196,398 220,404 245,404 C270,404 294,398 306,376 C318,398 340,408 364,404 C372,420 372,470 360,500 L130,500 C118,470 118,420 126,404 Z', BO, { ao: 13, aoo: .42, rim: 2.2, sw: 1.2 }), s = '', sd = 7, i; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    for (i = 0; i < 210; i++) s += 'M' + (124 + R() * 242).toFixed(1) + ',' + (398 + R() * 100).toFixed(1) + 'l' + (R() * 1.8).toFixed(1) + ',' + (R() * 1.4).toFixed(1); A.line(b.inner, s, mx(BO, 44, DK), 1.8, .5);
    [['M184,420 C200,414 226,416 238,422 C242,436 241,456 238,472 C220,482 196,480 186,470 C178,454 178,434 184,420 Z'], ['M306,420 C290,414 262,416 250,422 C246,436 247,456 250,472 C268,482 294,480 304,470 C312,454 312,434 306,420 Z']].forEach(function (d) { var q = A.solid(G, d[0], '#241917', { ao: 12, aoo: .8, rim: 0, sw: 2.6, edge: mx('var(--gut)', 58, DK) }); A.soft(q.inner, 'M190,474 C206,480 226,478 236,470 M300,474 C284,480 264,478 254,470', '#c98a7a', 3, .3, 1.6); });
    // 垂体：前叶、后叶
    var p = A.solid(G, 'M206,350 C208,336 226,332 245,334 C264,332 282,336 284,350 C286,368 270,383 245,383 C220,383 204,368 206,350 Z', mx('#d99a8c', 84, 'var(--pan)'), { ao: 14, rim: 2.4, sw: 1.2 }); A.soft(p.inner, 'M232,336 C228,352 234,372 245,374 C256,372 262,352 258,336', mx('#d99a8c', 46, DK), 2, .5, .8);
    // 两侧海绵窦：静脉腔里有小梁，外侧壁夹着脑神经
    var out = [[150, 1], [340, -1]].map(function (c) {
      var x = c[0], k = c[1], q = function (a, y) { return (x + k * a) + ',' + y; }, d = 'M' + q(48, 318) + ' C' + q(30, 304) + ' ' + q(-24, 298) + ' ' + q(-46, 306) + ' C' + q(-60, 326) + ' ' + q(-58, 372) + ' ' + q(-44, 394) + ' C' + q(-20, 404) + ' ' + q(14, 402) + ' ' + q(34, 388) + ' C' + q(50, 372) + ' ' + q(54, 342) + ' ' + q(48, 318) + ' Z', v = A.solid(G, d, mx('var(--vein)', 58, DK), { ao: 18, aoo: .6, rim: 2, sw: 3.4, edge: DU }), t = '';
      [[-30, 320, 12, 334], [-24, 346, -6, 372], [10, 318, 34, 340], [-28, 376, 2, 388], [22, 384, 40, 356], [-8, 312, -20, 340], [-34, 352, -8, 346], [30, 330, 24, 352]].forEach(function (l) { t += 'M' + q(l[0], l[1]) + ' Q' + q((l[0] + l[2]) / 2 + 5, (l[1] + l[3]) / 2 - 5) + ' ' + q(l[2], l[3]) + ' '; }); A.line(v.inner, t, mx(DU, 60, DK), 2.8, .75); A.line(v.inner, t, DU, 1.3, .8); return { d: d, x: x, k: k };
    });
    A.line(G, 'M198,318 C212,326 226,330 240,331 M250,331 C264,330 278,326 292,318', DU, 3, .95);   // 鞍膈
    var NV = o.nerves !== false; out.forEach(function (u) {   // 颈内动脉、外展神经和外侧壁里的四根神经
      var ix = u.x + u.k * 12, G2 = S('g', null, G); A.shade(G2, A.ell(ix + 2, 363, 18, 18), .4, 3); A.solid(G2, A.ell(ix, 360, 16.5, 16.5), 'var(--blood)', { ao: 7, rim: 2, sw: 1.2 }); A.solid(G2, A.ell(ix, 360, 10.5, 10.5), mx('var(--blood)', 46, DK), { ao: 6, aoo: .7, rim: 0, sw: 1, edge: mx('var(--blood)', 40, DK) });
      if (NV) [[u.x - u.k * 40, 312, 6.4], [u.x - u.k * 45, 334, 5], [u.x - u.k * 45, 356, 6.4], [u.x - u.k * 40, 378, 7], [ix - u.k * 14, 382, 5.6]].forEach(function (n) { A.solid(G2, A.ell(n[0], n[1], n[2], n[2]), 'var(--nerve)', { ao: 3.4, rim: 1, sw: 1.2 }); A.line(G2, 'M' + (n[0] - 2) + ',' + (n[1] + .6) + 'h.1M' + (n[0] + 1.8) + ',' + (n[1] - 1.6) + 'h.1M' + (n[0] + 1.2) + ',' + (n[1] + 2.2) + 'h.1', mx('var(--nerve)', 50, DK), 1.8, .7); });
    });
    return out;
  }
  function rCav() {
    var g = L.root;
    title('海绵窦血栓：窦内走行的脑神经一起受累');
    panel(20, 48, 470, 484, '冠状面：海绵窦（垂体两侧）', VEIN);
    var g0 = g; g = S('g', { transform: 'translate(3,-66) scale(1.2)' }, g0); var CV = plCav(g), clot = S('path', { d: CV[1].d, fill: CLOT, opacity: 0, class: 'flat' }, g);
    lbl(g, 245, 452, '蝶窦', MUT, 'middle', 12, 600); lbl(g, 245, 362, '垂体', 'var(--org)', 'middle', 12);
    var lb = S('g', null, g);
    [['Ⅲ 动眼神经', 312], ['Ⅳ 滑车神经', 334], ['Ⅴ1 眼神经', 356], ['Ⅴ2 上颌神经', 378]].forEach(function (a) { lead(lb, 100, a[1] - 4, 106, a[1], NERVE); lbl(lb, 96, a[1], a[0], NERVE, 'end', 12); });
    lead(lb, 100, 430, 145, 388, NERVE); lbl(lb, 96, 434, 'Ⅵ（窦内）', NERVE, 'end', 12);
    lead(lb, 104, 470, 156, 376, 'var(--lesion)'); lbl(lb, 78, 488, '颈内动脉（窦内）', 'var(--lesion)', 'middle', 12);
    lbl(lb, 150, 292, '右海绵窦', VEIN, 'middle', 12.5); lbl(lb, 340, 292, '左海绵窦', VEIN, 'middle', 12.5);
    var spread = G(g);
    S('path', { d: 'M294,330 C260,316 230,316 196,330', fill: 'none', stroke: CLOT, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'marker-end': 'url(#tA)' }, spread);
    lbl(spread, 245, 306, '经海绵间窦波及对侧', CLOT, 'middle', 12); g = g0;
    panel(506, 48, 434, 484, '感染从哪里来、表现是什么', LES);
    var fc = S('g', null, g);
    Sh.headBase(fc, 584, 152, 47, 62); [-1, 1].forEach(function (s) { Sh.eye(fc, 584 + s * 20, 145, 10.5, { side: s }); }); window.Atlas.lips(fc, 584, 186, 13);
    S('path', { d: 'M584,142 L564,190 L604,190 Z', fill: LES, 'fill-opacity': .34, stroke: LES, 'stroke-width': 1.8, class: 'flat' }, fc);
    S('circle', { cx: 594, cy: 178, r: 4.4, fill: '#e8963a', stroke: '#fff3d8', 'stroke-width': 1 }, fc);
    S('path', { d: 'M597,174 C612,164 612,150 597,144 C592,141 588,136 586,128', fill: 'none', stroke: CLOT, 'stroke-width': 2, 'marker-end': 'url(#tA)' }, fc);
    Sh.block(fc, 656, 104, '面部“危险三角区”疖肿、鼻窦炎 → 面静脉、眼静脉 → 海绵窦（多为感染性）', { size: 13, width: 268, lh: 18 });
    var rt = S('g', null, g);
    bullets(rt, 524, 252, ['眼静脉回流受阻：眶周、眼睑、结膜水肿，眼球突出', '窦内脑神经受损：Ⅲ、Ⅳ、Ⅵ 麻痹 → 眼肌麻痹、上睑下垂、复视、瞳孔散大；Ⅴ1 → 额部感觉减退、角膜反射减弱', '全身感染症状：发热、头痛、呕吐，甚至意识障碍', '可经海绵间窦扩散到对侧，出现双侧症状；并发脑膜炎、脑脓肿'], 400, 13.5);
    seq.tick = function (t) {
      var e = Sh.ease(Math.min(1, Math.max(0, (t - 600) / 1600)));
      clot.setAttribute('opacity', (.62 * e).toFixed(2)); clot.setAttribute('transform', 'translate(340,350) scale(' + (.05 + .95 * e).toFixed(3) + ') translate(-340,-350)');
      if (t > 2600 && !spread.__on) { spread.__on = 1; Sh.fade(spread, 1, 500); }
    };
  }

  /* ---------- 侧窦血栓 ---------- */
  /* ---------- 侧窦：颞骨乳突的气房、中耳、小脑和乙状窦沟 ---------- */
  function plTemporal(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), BO = 'var(--bone)', sd = 19, i, s = ''; function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); S('rect', { x: 21, y: 84, width: 468, height: 447, rx: 10 }, S('clipPath', { id: 'latC' }, G)); var I = S('g', { 'clip-path': 'url(#latC)' }, G);
    A.cerebellum(I, 396, 300, 92, 84); A.line(I, 'M470,196 C400,196 340,204 300,226', 'var(--dura)', 5, .9);
    var b = A.solid(I, 'M10,206 C70,176 150,168 220,182 C262,190 286,206 284,232 C276,262 250,280 246,310 C246,346 270,370 280,402 C286,440 286,480 286,540 L10,540 Z', BO, { ao: 26, aoo: .42, rim: 3, sw: 1.4 }); for (i = 0; i < 420; i++) s += 'M' + (14 + R() * 268).toFixed(1) + ',' + (180 + R() * 350).toFixed(1) + 'l' + (R() * 1.8).toFixed(1) + ',' + (R() * 1.4).toFixed(1); A.line(b.inner, s, mx(BO, 44, DK), 1.8, .42);
    A.shade(b.inner, 'M282,214 C246,238 226,290 240,330 C252,366 262,384 266,410 L268,520 L300,520 L300,200 Z', .42, 8);
    // 乳突：外形向下突出，内有蜂窝状气房
    A.soft(b.inner, 'M74,300 C78,372 100,432 146,452 C190,448 214,412 220,360', mx(BO, 40, DK), 7, .3, 4);
    var C = []; for (i = 0; i < 44; i++) { var a = i * 2.39996, r = 8.9 * Math.sqrt(i + .4); C.push([146 + r * Math.cos(a) * 1.02, 352 + r * Math.sin(a) * 1.18, 6.6 + R() * 2.6 + (i < 6 ? 1 : 0)]); }
    C.forEach(function (c, k) { var P = [], n = 7, j; for (j = 0; j < n; j++) { var t = j / n * 6.283, q = c[2] * (.84 + R() * .3); P.push([c[0] + Math.cos(t) * q, c[1] + Math.sin(t) * q]); } A.solid(b.inner, Sh.smooth(P, true, .8), mx('#6b4a40', 74, 'var(--cavity)'), { ao: 6, aoo: .8, rim: 0, sw: 1.7, edge: k % 3 ? mx('#c98a7a', 62, BO) : mx(BO, 80, '#fff') }); });
    // 中耳鼓室和听小骨
    A.solid(b.inner, 'M66,276 C72,262 100,258 116,268 C126,276 122,294 108,300 C92,306 68,300 66,276 Z', '#2b1c19', { ao: 9, aoo: .8, rim: 0, sw: 2.4, edge: mx('#c98a7a', 70, BO) }); A.line(b.inner, 'M82,272 C84,278 86,284 90,288 M84,274 C92,272 98,276 98,286 M98,286 C102,288 106,288 109,286', mx(BO, 60, DK), 4.4); A.line(b.inner, 'M82,272 C84,278 86,284 90,288 M84,274 C92,272 98,276 98,286 M98,286 C102,288 106,288 109,286', BO, 2.8);
    return I;
  }
  function rLat() {
    var g = L.root;
    title('侧窦（横窦、乙状窦）血栓：常继发于中耳炎、乳突炎');
    panel(20, 48, 470, 484, '颅底侧面示意：乙状窦紧贴乳突', VEIN);
    var b = S('g', null, g);
    plTemporal(b); var mast = S('g', null, g); lbl(mast, 146, 466, '乳突小房', null, 'middle', 12); lbl(mast, 92, 250, '中耳', null, 'middle', 12);
    var inf = S('g', null, g);
    S('ellipse', { cx: 120, cy: 310, rx: 58, ry: 50, fill: '#e8963a', opacity: .22 }, inf);
    var fl = tube(g, 'M440,170 C380,176 320,188 280,214 C238,242 226,290 240,330 C252,366 262,384 266,410 L268,520', 18);
    lbl(g, 360, 168, '横窦', VEIN, 'middle', 12.5); lbl(g, 220, 252, '乙状窦', VEIN, 'end', 12.5); lbl(g, 280, 506, '颈内静脉', VEIN, 'start', 12.5);
    var clot = S('ellipse', { cx: 238, cy: 300, rx: 0, ry: 0, fill: CLOT, transform: 'rotate(80 238 300)' }, g);
    S('ellipse', { cx: 268, cy: 420, rx: 22, ry: 12, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, g);
    var cn = S('g', null, g);
    ['Ⅸ', 'Ⅹ', 'Ⅺ'].forEach(function (n, k) { S('path', { d: 'M' + (296 + k * 12) + ',398 L' + (304 + k * 12) + ',470', stroke: NERVE, 'stroke-width': 3, fill: 'none' }, cn); lbl(cn, 306 + k * 13, 488, n, NERVE, 'middle', 11.5); });
    lbl(cn, 340, 430, '颈静脉孔', MUT, 'start', 12, 600);
    var cn6 = S('g', null, g);
    S('path', { d: 'M330,250 L420,262', stroke: NERVE, 'stroke-width': 3, fill: 'none' }, cn6);
    lbl(cn6, 376, 286, 'Ⅵ 经岩尖 → 复视', NERVE, 'middle', 12);
    panel(506, 48, 434, 484, '表现与压颈试验（教材 p198）', LES);
    var rt = S('g', null, g);
    var y = bullets(rt, 524, 104, ['高颅压症状最主要：头痛、呕吐、视乳头水肿，严重者昏迷、癫痫', '展神经麻痹 → 复视', 'Ⅸ、Ⅹ、Ⅺ 受压 → 颈静脉孔综合征：吞咽困难、饮水呛咳、声音嘶哑、同侧胸锁乳突肌和斜方肌无力', '感染中毒症状：耳后乳突红肿热痛、发热寒战、白细胞增高'], 398, 13.5);
    var mg = S('g', null, g);
    var mx = 560, my = Math.max(y + 16, 400);
    lbl(mg, 524, my - 8, '腰穿压颈试验：', 'var(--ink)', 'start', 13.5);
    var bars = [];
    [['压患侧颈静脉', RED, .15], ['压健侧颈静脉', OK, .9]].forEach(function (p, k) {
      var x = mx + k * 190;
      S('rect', { x: x, y: my + 4, width: 18, height: 90, rx: 9, fill: 'var(--pan2)', stroke: 'var(--line)' }, mg);
      var bar = S('rect', { x: x + 3, y: my + 91, width: 12, height: 0, rx: 6, fill: p[1] }, mg);
      bars.push([bar, p[2], my]);
      lbl(mg, x + 28, my + 40, p[0], p[1], 'start', 12.5);
      lbl(mg, x + 28, my + 60, k ? '压力迅速升高' : '压力不升（窦已堵）', p[1], 'start', 12);
    });
    seq.tick = function (t) {
      fl.setAttribute('stroke-dashoffset', t > 1800 ? 0 : (-(t / 40) % 14).toFixed(1));
      var e = Sh.ease(Math.min(1, Math.max(0, (t - 500) / 1500)));
      clot.setAttribute('rx', (30 * e).toFixed(1)); clot.setAttribute('ry', (8 * e).toFixed(1));
      var u = Sh.ease(Math.min(1, Math.max(0, (t - 2200) / 1200)));
      bars.forEach(function (b) { var h = 84 * b[1] * u; b[0].setAttribute('height', h.toFixed(1)); b[0].setAttribute('y', (b[2] + 91 - h).toFixed(1)); });
    };
  }

  /* ---------- 影像与治疗 ---------- */
  function rDx() {
    var g = L.root;
    title('CVT 的影像诊断与治疗');
    panel(20, 48, 470, 484, '影像：先想到它，再用 MRV 证实', BLUE);
    var t1 = S('g', null, g);
    S('rect', { x: 40, y: 84, width: 200, height: 170, rx: 10, fill: '#0d0d0d' }, t1);
    S('path', { d: 'M54,240 C58,120 222,120 226,240', fill: 'none', stroke: '#e6e6e6', 'stroke-width': 6 }, t1);
    S('path', { d: 'M62,240 C66,136 214,136 218,240 Z', fill: '#6f6f6f' }, t1);
    S('path', { d: 'M122,124 L158,124 L140,156 Z', fill: '#707070', stroke: '#fafafa', 'stroke-width': 4.5 }, t1);
    lbl(t1, 140, 276, 'CT 增强：空三角征', 'var(--ink)', 'middle', 13);
    Sh.block(t1, 140, 296, '窦壁强化，中间等密度血栓；约 30% 的患者 CT 有异常', { size: 12, width: 196, lh: 16, attrs: { 'text-anchor': 'middle', fill: 'var(--mut)' } });
    var t2 = S('g', null, g);
    S('rect', { x: 268, y: 84, width: 200, height: 170, rx: 10, fill: '#0d0d0d' }, t2);
    var sss = S('path', { d: 'M290,226 C300,120 436,112 450,206', fill: 'none', stroke: '#f2f2f2', 'stroke-width': 7 }, t2);
    S('path', { d: 'M450,206 C446,224 430,232 404,236 M450,206 C452,226 446,236 440,246', fill: 'none', stroke: '#f2f2f2', 'stroke-width': 5 }, t2);
    var gap = S('path', { d: 'M318,140 C344,118 384,114 412,126', fill: 'none', stroke: '#0d0d0d', 'stroke-width': 10, opacity: 0 }, t2);
    [[330, 150], [360, 160], [396, 150]].forEach(function (p) { S('path', { d: 'M' + p[0] + ',' + p[1] + ' q8,14 2,30', fill: 'none', stroke: '#9a9a9a', 'stroke-width': 1.6 }, t2); });
    lbl(t2, 368, 276, 'MRV：最好的无创检查', 'var(--ink)', 'middle', 13);
    Sh.block(t2, 368, 296, '静脉窦内血流高信号缺失，远侧侧支形成', { size: 12, width: 196, lh: 16, attrs: { 'text-anchor': 'middle', fill: 'var(--mut)' } });
    var tb = S('g', null, g);
    var rows = [['MRI 时期', 'T1', 'T2'], ['急性期（1–5 天）', '等信号', '低信号'], ['亚急性期（1–2 周）', '高信号', '高信号'], ['恢复期（2 周后）', '重新出现流空', '']];
    rows.forEach(function (r, i) {
      var y = 362 + i * 30;
      S('rect', { x: 40, y: y - 20, width: 428, height: 28, rx: 6, fill: i ? 'var(--pan)' : 'var(--pan2)', stroke: 'var(--line)' }, tb);
      lbl(tb, 52, y, r[0], i ? 'var(--ink)' : MUT, 'start', 12.5, i ? 600 : 700);
      lbl(tb, 270, y, r[1], i === 2 ? LES : 'var(--ink)', 'middle', 12.5, 600); lbl(tb, 400, y, r[2], i === 2 ? LES : 'var(--ink)', 'middle', 12.5, 600);
    });
    lbl(tb, 40, 498, 'D-二聚体升高支持诊断，但正常也不能排除；DSA 现较少用于确诊', MUT, 'start', 12, 600);
    panel(506, 48, 434, 484, '治疗（教材 p200）', OK);
    var st = [['病因治疗', '感染性：足量敏感抗生素 + 处理原发灶；非感染性：纠正脱水、处理易栓因素', MUT], ['抗凝（核心）', '无禁忌尽早用低分子肝素；伴发的少量颅内出血不是绝对禁忌；之后口服华法林或新型抗凝药', OK], ['溶栓、介入', '抗凝后仍恶化、昏迷或静脉性梗死：可考虑，证据较弱', BLUE], ['对症', '甘露醇等降颅压，无效可去骨瓣减压；有癫痫发作者抗癫痫', PUR]];
    var els = [];
    st.forEach(function (s, i) {
      var gg = G(g), y = 92 + i * 92, hi = i === 1;
      H.rr(gg, 522, y, 402, 80, { fill: hi ? 'var(--okbg)' : 'var(--pan)', stroke: hi ? OK : 'var(--line)', sw: hi ? 2.2 : 1.2, rx: 10 });
      lbl(gg, 538, y + 26, s[0], s[2] === MUT ? 'var(--ink)' : s[2], 'start', 14);
      Sh.block(gg, 538, y + 50, s[1], { size: 12.5, width: 374, lh: 17 });
      els.push(gg);
    });
    var dp = G(g);
    Sh.block(dp, 524, 476, '直窦、深静脉血栓：丘脑、基底节受累，昏迷、去大脑强直，预后差', { size: 12.5, width: 400, lh: 17, attrs: { fill: 'var(--lesion)' } });
    els.push(dp);
    seq.tick = function (t) { seqIn(els, t, 400, 450); var e = Math.min(1, Math.max(0, (t - 1400) / 800)); gap.setAttribute('opacity', e.toFixed(2)); };
  }

  /* ---------- 脊髓前动脉综合征 ---------- */
  function rASA() {
    var g = L.root;
    title('脊髓前动脉综合征：前 2/3 梗死，后索保留');
    panel(20, 48, 470, 484, '横断面供血分区（后方在上）', MOT);
    var cx = 252, cy = 292, s = 2.05;
    var P = H.cord(g, cx, cy, s, { labels: false });
    var id = 'ac' + Math.random().toString(36).slice(2, 6), cp = S('clipPath', { id: id }, g); S('ellipse', { cx: cx, cy: cy, rx: 100 * s, ry: 74 * s }, cp);
    var ant = S('rect', { x: cx - 210, y: cy - 22 * s, width: 420, height: 200, fill: LES, opacity: .3, 'clip-path': 'url(#' + id + ')' }, g);
    var post = S('rect', { x: cx - 210, y: cy - 160, width: 420, height: 160 - 22 * s, fill: OK, opacity: .16, 'clip-path': 'url(#' + id + ')' }, g);
    S('circle', { cx: cx, cy: cy + 74 * s + 10, r: 10, fill: '#d24c44', stroke: '#8f2a24' }, g);
    S('path', { d: 'M' + cx + ',' + (cy + 74 * s) + ' L' + cx + ',' + (cy + 30), fill: 'none', stroke: '#d24c44', 'stroke-width': 3 }, g);
    [-1, 1].forEach(function (k) { S('circle', { cx: cx + k * 34 * s, cy: cy - 74 * s - 2, r: 7, fill: '#d24c44', stroke: '#8f2a24' }, g); });
    lbl(g, cx + 18, cy + 74 * s + 30, '脊髓前动脉', 'var(--lesion)', 'start', 13);
    lbl(g, cx + 34 * s + 12, cy - 74 * s - 6, '脊髓后动脉', 'var(--lesion)', 'start', 12.5);
    lbl(g, cx, cy - 92, '后 1/3：后索 → 深感觉保留', OK, 'middle', 13.5);
    lbl(g, cx, cy + 60, '前 2/3 缺血', LES, 'middle', 14);
    var tags = S('g', null, g);
    [['皮质脊髓束', -66, -12, MOT, -30], ['脊髓丘脑束', 66, 30, BLUE, 34], ['前角', -30, 24, ORG, -44]].forEach(function (a) { var p = P.at(a[1], a[2]), ox = a[4]; lead(tags, p[0] + ox, p[1] + 64, p[0], p[1], a[3]); lbl(tags, p[0] + ox, p[1] + 80, a[0], a[3], 'middle', 12.5); });
    panel(506, 48, 434, 484, '临床表现（教材 p331）', LES);
    var items = [['突发病损水平根痛', '常为首发症状'], ['截瘫：先弛缓后痉挛', '前角 + 锥体束；脊髓休克期后转为痉挛性瘫痪'], ['痛温觉缺失、深感觉保留', '传导束型分离性感觉障碍（后索不受累）'], ['尿便障碍明显', '多在 12 小时内达高峰'], ['好发中、下胸段', 'T4、L1 是供血交界区'], ['MRI T2：矢状位“铅笔征”、轴位“鹰眼征”', '']];
    var els = [];
    items.forEach(function (it, i) {
      var gg = G(g), y = 96 + i * 70;
      S('circle', { cx: 530, cy: y - 5, r: 6, fill: LES }, gg);
      lbl(gg, 544, y, it[0], 'var(--ink)', 'start', 14);
      if (it[1]) lbl(gg, 544, y + 22, it[1], MUT, 'start', 12.5, 600);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 300, 400); ant.setAttribute('opacity', (.22 + .14 * (0.5 + 0.5 * Math.sin(t / 300))).toFixed(2)); };
  }

  /* ---------- 后动脉与中央动脉 ---------- */
  function rPSA() {
    var g = L.root;
    title('脊髓后动脉综合征与中央动脉综合征');
    function sec(x, ttl, col, shade) {
      panel(x, 48, 300, 300, ttl, col);
      var cx = x + 150, cy = 210, s = 1.2;
      H.cord(g, cx, cy, s, { labels: false });
      var id = 'pc' + Math.random().toString(36).slice(2, 6), cp = S('clipPath', { id: id }, g); S('ellipse', { cx: cx, cy: cy, rx: 100 * s, ry: 74 * s }, cp);
      var sh = shade(cx, cy, s, id);
      return sh;
    }
    var a = sec(20, '脊髓后动脉综合征', GRN, function (cx, cy, s, id) { return S('rect', { x: cx - 130, y: cy - 100, width: 260, height: 100 - 6 * s, fill: LES, opacity: .32, 'clip-path': 'url(#' + id + ')' }, g); });
    var b = sec(330, '中央动脉（沟连合动脉）综合征', ORG, function (cx, cy, s, id) { return S('ellipse', { cx: cx - 26 * s, cy: cy + 14 * s, rx: 30 * s, ry: 30 * s, fill: LES, opacity: .32, 'clip-path': 'url(#' + id + ')' }, g); });
    var n1 = S('g', null, g);
    Sh.block(n1, 36, 316, '后索 + 后角受损：病变水平以下深感觉缺失、感觉性共济失调', { size: 13, width: 272, lh: 18 });
    var n2 = S('g', null, g);
    Sh.block(n2, 346, 316, '一侧前角及中央灰质：相应节段下运动神经元瘫、肌萎缩', { size: 13, width: 272, lh: 18 });
    panel(640, 48, 300, 300, '要点', MUT);
    bullets(g, 656, 104, ['后动脉侧支循环好，综合征少见，好发于动脉夹层', '后动脉：急性根痛，肌力和痛温觉保存，括约肌多不受累', '中央动脉：多无锥体束损害，也无感觉障碍'], 268, 13);
    panel(20, 360, 920, 172, '三种脊髓梗死对照', MOT);
    var rows = [['', '运动', '痛温觉', '深感觉', '括约肌'], ['脊髓前动脉', '截瘫（先软后硬）', '缺失', '保留', '明显障碍'], ['脊髓后动脉', '保存', '保存', '缺失 + 感觉性共济失调', '多不受累'], ['中央动脉', '节段性下运动神经元瘫', '无障碍', '无障碍', '—']];
    var tg = G(g);
    rows.forEach(function (r, i) {
      var y = 412 + i * 28;
      r.forEach(function (c, j) { var x = 40 + [0, 130, 360, 500, 740][j]; lbl(tg, x, y, c, i === 0 || j === 0 ? (j === 0 ? [MUT, MOT, GRN, ORG][i] : MUT) : 'var(--ink)', 'start', 13, i === 0 || j === 0 ? 700 : 600); });
      if (i) S('path', { d: 'M36,' + (y - 20) + ' L924,' + (y - 20), stroke: 'var(--line)', 'stroke-width': 1 }, tg);
    });
    seq.tick = function (t) { var p = (.22 + .16 * (0.5 + 0.5 * Math.sin(t / 300))).toFixed(2); a.setAttribute('opacity', p); b.setAttribute('opacity', p); if (t > 900 && !tg.__on) { tg.__on = 1; Sh.fade(tg, 1, 500); } };
  }

  /* ---------- 血管畸形与间歇性跛行 ---------- */
  /* ---------- 脊髓横断面（小图）：白质、蝴蝶形灰质、前正中裂、后索。后方在上 ---------- */
  function plCordAx(g, cx, cy, rx, ry) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat', transform: 'translate(' + cx + ',' + cy + ') scale(' + (rx / 48).toFixed(3) + ',' + (ry / 35).toFixed(3) + ')' }, g), H = 'M0,-6 C6,-7 11,-12 14,-20 C16,-28 23,-30 25,-26 C27,-20 21,-12 18,-5 C17,0 23,4 27,10 C30,18 24,25 16,23 C9,21 7,13 5,6 C3,3 1,2 0,2 Z';
    var c = A.solid(G, 'M0,-33 C4,-30 10,-34 22,-33 C40,-30 48,-14 47,2 C46,20 32,34 12,35 C6,35 2,32 0,26 C-2,32 -6,35 -12,35 C-32,34 -46,20 -47,2 C-48,-14 -40,-30 -22,-33 C-10,-34 -4,-30 0,-33 Z', 'var(--wm)', { ao: 12, rim: 2.2, sw: 1.3 }); [H, H.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (q, a, b) { return (-a) + ',' + b; })].forEach(function (d) { A.solid(c.inner, d, 'var(--gm)', { ao: 6, rim: 1.2, sw: .8, edge: mx('var(--gm)', 50, DK) }); }); S('ellipse', { cx: 0, cy: -2, rx: 2, ry: 1.7, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': .7 }, c.inner); A.line(c.inner, 'M0,-33 V-10', DK, .9, .4); return G;
  }
  /* ---------- 胸髓背面观：硬膜、蛛网膜下腔、后正中沟、后根丝、齿状韧带 ---------- */
  function plCordPost(g) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G0 = S('g', { class: 'flat' }, g), id = 'cp1', G, i, NV = mx('var(--nerve)', 74, 'var(--wm)'); S('rect', { x: 66, y: 96, width: 330, height: 410 }, S('clipPath', { id: id }, G0)); G = S('g', { 'clip-path': 'url(#' + id + ')' }, G0);
    A.solid(G, 'M84,80 H376 V520 H84 Z', mx('var(--csf)', 72, 'var(--pan)'), { ao: 34, aoo: .4, rim: 0, sw: .1 }); A.shade(G, 'M166,80 H300 V520 H166 Z', .4, 7);
    [118, 198, 278, 358, 438].forEach(function (y, k) { [-1, 1].forEach(function (s) { if (s < 0 && k === 0) return; var d = '', j, ex = 230 + s * 98, ey = y + 44; for (j = 0; j < 6; j++) d += 'M' + (230 + s * 40) + ',' + (y - 22 + j * 9) + ' Q' + (230 + s * 70) + ',' + (y + 2 + j * 7) + ' ' + ex + ',' + (ey - 3 + j) + ' '; A.line(G, d, mx(NV, 50, DK), 3.4, .9); A.line(G, d, NV, 2, 1); A.tube(G, 'M' + (ex - s * 4) + ',' + (ey - 2) + ' L' + (230 + s * 152) + ',' + (ey + 22), 9, NV); }); });
    var C = A.solid(G, 'M172,80 H288 C290,200 290,400 288,520 H172 C170,400 170,200 172,80 Z', 'var(--wm)', { ao: 34, aoo: .55, rim: 4, sw: 1.4 }); A.soft(C.inner, 'M230,80 V520', DK, 7, .4, 2.4); A.line(C.inner, 'M230,80 V520', DK, 1.4, .7); A.line(C.inner, 'M193,80 C195,220 191,380 193,520 M267,80 C265,220 269,380 267,520', DK, 1.2, .45); A.line(C.inner, 'M214,80 C216,240 213,400 214,520 M246,80 C244,240 247,400 246,520', '#fff', 1, .14);
    for (i = 0; i < 9; i++) A.line(C.inner, 'M' + (178 + i % 3 * 5) + ',' + (110 + i * 45) + ' q18,' + (8 - i % 4 * 5) + ' 40,4 M' + (282 - i % 3 * 6) + ',' + (126 + i * 43) + ' q-16,' + (6 - i % 3 * 6) + ' -36,3', 'var(--blood)', 1, .4);
    [-1, 1].forEach(function (s) { A.tube(G, 'M' + (230 + s * 149) + ',84 V518', 7, 'var(--dura)'); [160, 240, 320, 400, 480].forEach(function (y) { A.solid(G, 'M' + (230 + s * 58) + ',' + (y - 9) + ' L' + (230 + s * 146) + ',' + y + ' L' + (230 + s * 58) + ',' + (y + 9) + ' Q' + (230 + s * 74) + ',' + y + ' ' + (230 + s * 58) + ',' + (y - 9) + ' Z', '#d9cfc6', { ao: 2, aoo: .2, rim: .6, sw: .5 }).setAttribute('opacity', .32); }); });
    return G0;
  }
  // 神经根袖处的动静脉瘘：根动脉供血，经根静脉逆行灌进髓周静脉
  function plFistula(g, VN) {
    var A = window.Atlas, G = S('g', { class: 'flat' }, g); A.tube(G, 'M400,306 C378,312 362,318 344,328', 7, 'var(--blood)', { ends: [1, 0] }); A.tube(G, 'M334,332 C316,332 304,322 286,312 C274,306 266,300 258,298', 8, VN, { cap: 'round' });
    A.line(G, 'M330,324 q8,-8 14,0 q6,8 -2,12 q-10,4 -12,-4 q-2,-8 8,-6 q8,2 4,8', '#7a1a20', 5.4, 1); A.line(G, 'M330,324 q8,-8 14,0 q6,8 -2,12 q-10,4 -12,-4 q-2,-8 8,-6 q8,2 4,8', '#e2594d', 3.6, 1); A.line(G, 'M331,323 q7,-6 12,0', '#ffd0c4', 1, .7); return G;
  }
  /* ---------- 椎管横断面：骨、硬膜外脂肪、硬膜、脑脊液、脊髓和肿瘤。kind：in 髓内 / ex 髓外硬膜内 / epi 硬膜外 ---------- */
  function plSpineAx(g, cx, cy, kind) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, TU = '#c98f5f', G = S('g', { class: 'flat' }, g), dx = kind === 'ex' ? -15 : kind === 'epi' ? -14 : 0, i, s = '', e = 5, B = A.solid(G, A.ell(cx, cy, 82, 80), 'var(--bone)', { ao: 12, aoo: .5, rim: 2.6, sw: 1.4 }); for (i = 0; i < 90; i++) { e = e * 16807 % 2147483647; var a = e % 628 / 100, r = 71 + e % 9; s += 'M' + (cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r * .97).toFixed(1) + 'l2.4,1.6 '; } A.line(B.inner, s, mx('var(--bone)', 50, DK), 1.5, .6);
    var F = A.solid(G, A.ell(cx, cy, 68, 66), mx('var(--fat)', 70, DK), { ao: 10, aoo: .5, rim: 0, sw: 1.2 }); s = ''; for (i = 0; i < 70; i++) { e = e * 16807 % 2147483647; a = e % 628 / 100; s += 'M' + (cx + Math.cos(a) * 62 - 3).toFixed(1) + ',' + (cy + Math.sin(a) * 60).toFixed(1) + 'a3,2.6 0 1 0 6,0a3,2.6 0 1 0 -6,0'; } S('path', { d: s, fill: 'var(--fat)', stroke: mx('var(--fat)', 54, DK), 'stroke-width': .6 }, F.inner);
    if (kind === 'epi') { var ep = 'M' + (cx + 40) + ',' + (cy - 46) + ' C' + (cx + 60) + ',' + (cy - 54) + ' ' + (cx + 88) + ',' + (cy - 44) + ' ' + (cx + 92) + ',' + (cy - 22) + ' C' + (cx + 104) + ',' + (cy - 8) + ' ' + (cx + 102) + ',' + (cy + 14) + ' ' + (cx + 90) + ',' + (cy + 24) + ' C' + (cx + 86) + ',' + (cy + 44) + ' ' + (cx + 60) + ',' + (cy + 54) + ' ' + (cx + 40) + ',' + (cy + 46) + ' C' + (cx + 34) + ',' + (cy + 16) + ' ' + (cx + 34) + ',' + (cy - 16) + ' ' + (cx + 40) + ',' + (cy - 46) + ' Z'; }
    var rx = kind === 'epi' ? 49 : 57, D = A.solid(G, A.ell(cx + (kind === 'epi' ? -7 : 0), cy, rx, 55), 'var(--csf)', { ao: 12, aoo: .4, rim: 0, sw: 3.4, edge: 'var(--dura)' });
    if (ep) { var E = A.solid(G, ep, TU, { ao: 14, aoo: .55, rim: 2.4, sw: 1.4 }); A.line(E.inner, 'M' + (cx + 46) + ',' + (cy - 26) + ' q14,-12 26,0 q12,-8 18,6 M' + (cx + 44) + ',' + (cy + 4) + ' q16,-10 26,2 q14,-6 22,8 M' + (cx + 48) + ',' + (cy + 30) + ' q12,-10 24,-2', mx(TU, 54, DK), 1.6, .6); }
    plCordAx(G, cx + dx, cy, kind === 'in' ? 45 : 35, kind === 'in' ? 36 : 28);
    if (kind === 'in') { var M = A.solid(G, 'M' + (cx - 19) + ',' + (cy - 2) + ' C' + (cx - 20) + ',' + (cy - 13) + ' ' + (cx - 8) + ',' + (cy - 17) + ' ' + (cx + 2) + ',' + (cy - 14) + ' C' + (cx + 14) + ',' + (cy - 17) + ' ' + (cx + 21) + ',' + (cy - 6) + ' ' + (cx + 18) + ',' + (cy + 3) + ' C' + (cx + 19) + ',' + (cy + 13) + ' ' + (cx + 6) + ',' + (cy + 17) + ' ' + (cx - 3) + ',' + (cy + 14) + ' C' + (cx - 13) + ',' + (cy + 16) + ' ' + (cx - 19) + ',' + (cy + 8) + ' ' + (cx - 19) + ',' + (cy - 2) + ' Z', TU, { ao: 8, aoo: .5, rim: 1.4, sw: 1 }); A.line(M.inner, 'M' + (cx - 12) + ',' + (cy - 4) + ' q6,-6 12,0 q6,-4 10,3 M' + (cx - 10) + ',' + (cy + 6) + ' q8,-5 16,1', mx(TU, 54, DK), 1.3, .6); }
    if (kind === 'ex') { var X = A.solid(G, 'M' + (cx + 22) + ',' + (cy - 8) + ' C' + (cx + 22) + ',' + (cy - 24) + ' ' + (cx + 34) + ',' + (cy - 30) + ' ' + (cx + 43) + ',' + (cy - 25) + ' C' + (cx + 53) + ',' + (cy - 18) + ' ' + (cx + 54) + ',' + (cy + 2) + ' ' + (cx + 46) + ',' + (cy + 11) + ' C' + (cx + 36) + ',' + (cy + 19) + ' ' + (cx + 22) + ',' + (cy + 10) + ' ' + (cx + 22) + ',' + (cy - 8) + ' Z', TU, { ao: 9, aoo: .5, rim: 2.4, sw: 1.8, edge: mx(TU, 60, '#fff') }); A.line(X.inner, 'M' + (cx + 28) + ',' + (cy - 14) + ' q8,-6 16,0 M' + (cx + 27) + ',' + (cy - 3) + ' q10,-6 20,1', mx(TU, 54, DK), 1.3, .5); }
    return G;
  }
  /* ---------- 椎管造影（正位片）：椎体影、造影剂柱、肿瘤造成的缺损 ---------- */
  function plMyelo(g, x, kind) {
    var A = window.Atlas, mx = A.mx, G = S('g', { class: 'flat' }, g), id = 'my' + kind, i, CO = '#e6edf1', TU = '#c98f5f'; S('rect', { x: x - 44, y: 106, width: 88, height: 200, rx: 3 }, S('clipPath', { id: id }, G)); S('rect', { x: x - 44, y: 106, width: 88, height: 200, rx: 3, fill: '#0b0e11' }, G); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    for (i = 0; i < 4; i++) { var y = 98 + i * 54; S('path', { d: 'M' + (x - 38) + ',' + y + ' Q' + x + ',' + (y + 5) + ' ' + (x + 38) + ',' + y + ' Q' + (x + 33) + ',' + (y + 22) + ' ' + (x + 38) + ',' + (y + 45) + ' Q' + x + ',' + (y + 40) + ' ' + (x - 38) + ',' + (y + 45) + ' Q' + (x - 33) + ',' + (y + 22) + ' ' + (x - 38) + ',' + y + ' Z', fill: '#69737b', 'fill-opacity': .55, stroke: '#9aa4ab', 'stroke-width': 1.4, 'stroke-opacity': .6, filter: A.blur(.8) }, I); S('ellipse', { cx: x, cy: y + 26, rx: 4, ry: 7, fill: '#aab3b9', 'fill-opacity': .4, filter: A.blur(1.2) }, I); }
    function col(d) { S('path', { d: d, fill: CO, 'fill-opacity': .32, filter: A.blur(3.4) }, I); S('path', { d: d, fill: CO, 'fill-opacity': .94, filter: A.blur(.7) }, I); }
    if (kind === 'in') { col('M' + (x - 24) + ',100 H' + (x - 12) + ' V164 C' + (x - 25) + ',184 ' + (x - 25) + ',226 ' + (x - 12) + ',246 V312 H' + (x - 24) + ' V246 C' + (x - 31) + ',226 ' + (x - 31) + ',184 ' + (x - 24) + ',164 Z'); col('M' + (x + 24) + ',100 H' + (x + 12) + ' V164 C' + (x + 25) + ',184 ' + (x + 25) + ',226 ' + (x + 12) + ',246 V312 H' + (x + 24) + ' V246 C' + (x + 31) + ',226 ' + (x + 31) + ',184 ' + (x + 24) + ',164 Z'); S('ellipse', { cx: x, cy: 205, rx: 13, ry: 30, fill: TU, 'fill-opacity': .8, filter: A.blur(1.6) }, I); }
    if (kind === 'ex') { col('M' + (x - 24) + ',312 V214 C' + (x - 24) + ',196 ' + (x - 20) + ',190 ' + (x - 16) + ',188 C' + (x - 15) + ',212 ' + (x + 15) + ',212 ' + (x + 16) + ',188 C' + (x + 20) + ',190 ' + (x + 24) + ',196 ' + (x + 24) + ',214 V312 Z'); A.solid(I, A.ell(x, 181, 15.500, 22), TU, { ao: 9, aoo: .5, rim: 2, sw: 1.2 }); }
    if (kind === 'epi') { col('M' + (x - 24) + ',312 V208 L' + (x - 19) + ',196 L' + (x - 14) + ',209 L' + (x - 9) + ',193 L' + (x - 4) + ',208 L' + (x + 1) + ',195 L' + (x + 6) + ',210 L' + (x + 12) + ',194 L' + (x + 17) + ',207 L' + (x + 24) + ',197 V312 Z'); S('path', { d: 'M' + (x - 34) + ',128 C' + (x - 10) + ',120 ' + (x + 14) + ',126 ' + (x + 36) + ',134 C' + (x + 40) + ',160 ' + (x + 30) + ',186 ' + (x + 14) + ',188 C' + (x - 6) + ',192 ' + (x - 28) + ',186 ' + (x - 34) + ',170 Z', fill: TU, 'fill-opacity': .62, filter: A.blur(3) }, I); }
    S('rect', { x: x - 44, y: 106, width: 88, height: 200, rx: 3, fill: 'none', stroke: 'var(--line)' }, G); return G;
  }
  function rSVM() {
    var g = L.root;
    title('脊髓血管畸形与三种间歇性跛行');
    panel(20, 48, 440, 484, '硬脊膜动静脉瘘（最常见的脊髓血管畸形）', VEIN);
    var cd = S('g', null, g);
    plCordPost(cd);
    lbl(cd, 92, 520, '硬脊膜', MUT, 'start', 11.5, 600);
        var ed = S('rect', { x: 184, y: 120, width: 92, height: 372, rx: 40, fill: LES, opacity: 0, filter: window.Atlas.blur(11) }, g);
    var vv = S('g', { opacity: 0 }, g);
    var d = 'M200,120';
    for (var i = 0; i < 14; i++) d += ' q' + (i % 2 ? 18 : -18) + ',14 ' + (i % 2 ? 4 : -4) + ',27';
    var AV = window.Atlas; AV.tube(vv, d.replace('M200,120', 'M254,96').replace(/ q-?18,14 -?4,27/g, function (q) { return q.replace('18', '13'); }), 6, VEIN, { cap: 'round' }); AV.tube(vv, 'M216,176 C228,184 240,176 252,190 M212,262 C226,254 240,268 254,258 M214,372 C228,380 240,366 252,376', 4, VEIN, { cap: 'round' }); AV.tube(vv, d.replace('M200,120', 'M208,98'), 10, VEIN, { cap: 'round' });
    plFistula(g, VEIN);
    lbl(g, 404, 326, '瘘口', 'var(--lesion)', 'start', 12.5);
    lbl(g, 456, 343, '（神经根袖处）', MUT, 'end', 11.5, 600).setAttribute('class', 'halo');
    lbl(g, 94, 132, '髓周静脉', VEIN, 'start', 12).setAttribute('class', 'halo');
    lbl(g, 94, 150, '扩张迂曲', VEIN, 'start', 12).setAttribute('class', 'halo');
    var nt = G(g);
    Sh.block(nt, 230, 470, '静脉高压 → 脊髓水肿、缺血', { size: 13, width: 104, lh: 18, attrs: { 'text-anchor': 'middle', fill: 'var(--lesion)', 'font-weight': 700, class: 'halo' } });
    panel(476, 48, 464, 222, '硬脊膜动静脉瘘要点（教材 p331–332）', VEIN);
    var b1 = S('g', null, g);
    bullets(b1, 492, 104, ['50–60 岁男性多见（男:女 ≈ 5:1），出血少见', '渐进加重的双下肢无力、感觉障碍、尿便障碍，一般无疼痛', '激素、腰穿可使症状加重（激素可致不可逆损害）', 'MRI T2 背侧流空血管影，增强“虫噬样”；脊髓血管造影确诊'], 432, 13);
    panel(476, 282, 464, 250, '间歇性跛行三种来源', ORG);
    var cols = H.cols(g, 488, 318, 440, 204, [
      { t: '脊髓性', c: LES, lines: ['行走后下肢沉重、无力，休息缓解', '可伴尿便障碍', '见于脊髓 TIA'] },
      { t: '血管性', c: ORG, lines: ['下肢疼痛、苍白、皮温低', '足背动脉搏动减弱或消失'] },
      { t: '马尾性', c: BLUE, lines: ['腰椎管狭窄，腰骶痛', '感觉症状重于运动', '前屈减轻、后仰加重'] }
    ], [], { size: 12.5, lh: 16, ts: 14 });
    seq.tick = function (t) {
      var e = Sh.ease(Math.min(1, t / 1200));
      vv.setAttribute('opacity', e.toFixed(2));
      ed.setAttribute('opacity', (.62 * Sh.ease(Math.min(1, Math.max(0, (t - 1000) / 1200)))).toFixed(2));
      if (t > 1800 && !nt.__on) { nt.__on = 1; Sh.fade(nt, 1, 400); }
      seqIn(cols, t, 1200, 350);
    };
  }

  /* ---------- 髓外压迫三期 ---------- */
  function rStage() {
    var g = L.root;
    title('脊髓压迫症：髓外压迫的三个阶段');
    var ph = [['① 根痛期', '神经根痛：电击样、烧灼样，咳嗽用力时加重；相应皮节束带感', ORG, 9, ['root']], ['② 脊髓部分受压期', '一侧受压 → 脊髓半切综合征：同侧瘫痪和深感觉障碍、对侧痛温觉障碍', BLUE, 24, ['root', 'half']], ['③ 脊髓完全受压期', '横贯性损害：截瘫、平面以下各种感觉缺失、尿便障碍', LES, 40, ['root', 'half', 'all']]];
    var cards = [];
    ph.forEach(function (p, i) {
      var x = 20 + i * 310, cx = x + 140, cy = 190;
      var gg = S('g', null, g);
      var bg = S('rect', { x: x, y: 48, width: 300, height: 300, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 16, 74, p[0], p[2], 'start', 15);
      var cs = .62 * (i === 2 ? .88 : 1), sh = i === 2 ? 16 : i === 1 ? 7 : 0, ccx = cx - sh;
      S('circle', { cx: cx, cy: cy, r: 92, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }, gg);
      H.cord(gg, ccx, cy, cs, { labels: false });
      S('path', { d: 'M' + (ccx + 36 * cs * 1.6) + ',' + (cy - 44 * cs * 1.4) + ' C' + (cx + 70) + ',' + (cy - 70) + ' ' + (cx + 96) + ',' + (cy - 84) + ' ' + (cx + 128) + ',' + (cy - 84), fill: 'none', stroke: NERVE, 'stroke-width': 3 }, gg);
      S('ellipse', { cx: cx + 70 - p[3] * .3, cy: cy - 18, rx: p[3] * .45 + 8, ry: p[3] * .7 + 10, fill: '#c98f5f', stroke: '#8a5a32', 'stroke-width': 1.6 }, gg);
      if (p[4].indexOf('half') >= 0) { var id = 'hc' + i + Math.random().toString(36).slice(2, 5), cp = S('clipPath', { id: id }, gg); S('ellipse', { cx: ccx, cy: cy, rx: 100 * cs, ry: 74 * cs }, cp); S('rect', { x: i === 2 ? ccx - 80 : ccx, y: cy - 60, width: i === 2 ? 160 : 80, height: 120, fill: LES, opacity: .3, 'clip-path': 'url(#' + id + ')' }, gg); }
      Sh.block(gg, x + 16, 300, p[1], { size: 13, width: 272, lh: 18 });
      cards.push([bg, gg, p[2]]);
    });
    lbl(g, 304, 74, '肿瘤：髓外硬膜内', 'var(--org)', 'end', 12);
    panel(20, 360, 455, 172, '髓外病变：感觉障碍自下而上', ORG);
    panel(485, 360, 455, 172, '髓内病变：自上而下，马鞍回避', PUR);
    var b1 = S('g', null, g), b2 = S('g', null, g);
    bullets(b1, 36, 414, ['从下肢远端开始，逐渐上升到受压节段（尾侧重）', '根痛早而明显，对定位很有价值', '括约肌障碍出现较晚'], 420, 13);
    bullets(b2, 501, 414, ['早期出现病变节段分离性感觉障碍，根痛少见', '累及脊髓丘脑束后自病变节段向下发展，鞍区（S3–5）最后受累', '括约肌障碍出现早'], 420, 13);
    seq.tick = function (t) {
      var k = Math.min(2, Math.floor(t / 2200));
      cards.forEach(function (c, i) { c[0].setAttribute('stroke', i === k ? c[2] : 'var(--line)'); c[0].setAttribute('stroke-width', i === k ? 2.6 : 1); });
    };
  }

  /* ---------- 横向定位 ---------- */
  function rLoc3() {
    var g = L.root;
    title('压迫性病变在哪一层：髓内、髓外硬膜内、硬膜外');
    var defs = [['髓内', PUR, '胶质瘤多见', 'in', '梭形膨大'], ['髓外硬膜内', OK, '神经纤维瘤、脊膜瘤多见', 'ex', '杯口状'], ['硬膜外', ORG, '转移瘤、椎间盘突出多见', 'epi', '锯齿状']];
    var els = [];
    defs.forEach(function (d, i) {
      var x = 20 + i * 310, gg = G(g);
      S('rect', { x: x, y: 48, width: 300, height: 300, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 16, 74, d[0], d[1], 'start', 16);
      lbl(gg, x + 284, 74, d[2], MUT, 'end', 12, 600);
      var cx = x + 92, cy = 196;
      plSpineAx(gg, cx, cy, d[3]);
      lbl(gg, cx, cy + 92, '横断面', MUT, 'middle', 11.5, 600);
      var mx = x + 226, top = 100, bot = 300;
      lbl(gg, mx, 96, '造影', MUT, 'middle', 11.5, 600);
      plMyelo(gg, mx, d[3]);
      lbl(gg, mx, 322, d[4], d[1], 'middle', 14);
      els.push(gg);
    });
    panel(20, 360, 920, 172, '临床鉴别要点（教材表 18-1）', MUT);
    var rows = [['', '髓内', '髓外硬膜内', '硬膜外'], ['神经根痛', '少见，部位不明确', '早期剧烈，部位明确', '早期可有'], ['感觉障碍', '早期分离性，自上向下', '传导束性，一侧开始，自下向上', '双侧，自下向上'], ['括约肌障碍', '早期出现', '晚期出现', '较晚期出现'], ['椎管梗阻、脑脊液蛋白', '晚期、不明显', '早期、明显', '较早期、较明显']];
    var tg = G(g);
    rows.forEach(function (r, i) {
      var y = 406 + i * 26;
      r.forEach(function (c, j) { lbl(tg, 40 + [0, 190, 420, 710][j], y, c, i === 0 ? [MUT, PUR, OK, ORG][j] : j === 0 ? MUT : 'var(--ink)', 'start', 13, i === 0 || j === 0 ? 700 : 600); });
    });
    els.push(tg);
    seq.tick = function (t) { seqIn(els, t, 200, 450); };
  }

  /* ---------- 三者鉴别 ---------- */
  function rVs() {
    var g = L.root;
    title('急性脊髓炎、脊髓压迫症、脊髓血管病怎么分');
    var defs = [
      ['急性脊髓炎', BLUE, function (u) { return u < .3 ? u / .3 : 1; }, ['病前 1–2 周常有上呼吸道、消化道感染或预防接种', '数小时至 2–3 天达高峰；首发多为双下肢麻木无力和尿便障碍，不以根痛起病', '脑脊液：白细胞增多（淋巴细胞为主），蛋白正常或轻度增高，无梗阻', 'MRI：病变节段脊髓肿胀、长 T2 信号', '治疗：甲泼尼龙冲击、IVIg'], '数小时至数日'],
      ['脊髓压迫症', ORG, function (u) { return u * .95; }, ['缓慢进展（急性压迫除外）', '根痛常早而明显，咳嗽用力加重', '椎管梗阻：压颈试验异常，蛋白增高，严重时 Froin 综合征', 'MRI 是最有诊断价值的首选检查', '治疗：尽快解除压迫，急性压迫力争 6 小时内减压'], '数周至数月'],
      ['脊髓血管病', LES, function (u) { return u < .05 ? u / .05 : 1; }, ['卒中样起病：数分钟至数小时达高峰', '脊髓前动脉闭塞常以根痛首发', '出血者脑脊液血性；血肿可致梗阻', 'MRI：前动脉梗死见“铅笔征”“鹰眼征”', '治疗：缺血性同缺血性卒中原则；硬膜外或硬膜下血肿紧急手术'], '数分钟至数小时']
    ];
    var els = [], lines = [];
    defs.forEach(function (d, i) {
      var x = 20 + i * 310, gg = G(g);
      S('rect', { x: x, y: 48, width: 300, height: 484, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 150, 76, d[0], d[1], 'middle', 16);
      S('path', { d: 'M' + (x + 30) + ',96 L' + (x + 30) + ',186 L' + (x + 280) + ',186', fill: 'none', stroke: MUT, 'stroke-width': 1.2 }, gg);
      lbl(gg, x + 34, 108, '严重程度', MUT, 'start', 11, 600);
      lbl(gg, x + 280, 202, d[4] + ' →', MUT, 'end', 11.5, 600);
      lines.push(H.plot(gg, x + 32, 104, 244, 78, d[2], { color: d[1], sw: 2.8 }));
      var y = 232;
      d[3].forEach(function (s) { y = Sh.block(gg, x + 16, y, '• ' + s, { size: 13, width: 272, lh: 19 }) + 6; });
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 100, 400); lines.forEach(function (l, i) { if (t > 300 + i * 400) H.draw(l, t, 300 + i * 400, 1000); else l.setAttribute('stroke-dasharray', '0 1000'); }); };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    sss: '<h2>上矢状窦血栓形成</h2><p class="en">第九章第八节 脑静脉血栓形成</p>' + ul(['脑静脉血栓形成（CVT）占所有脑血管病的 0.5%～1%，多见于产褥期妇女、口服避孕药的女性和 <45 岁的年轻人', '上矢状窦血栓<b>最常见</b>，多为<b>非感染性</b>：妊娠、产褥期、口服避孕药、手术后、严重脱水、易栓症、高同型半胱氨酸血症', '机制：静脉回流受阻 → 脑淤血、水肿、点片状出血或出血性梗死；脑脊液吸收减少 → 颅内压增高', '<b>高颅压是主要表现</b>：头痛（75%～95%，有时是唯一表现）、喷射性呕吐、视乳头水肿、视力障碍、搏动性耳鸣', '婴幼儿：颅缝分离、囟门隆起、额浅静脉怒张迂曲；老年人症状轻，可仅有头痛、头晕', '局灶症状：偏瘫、失语、偏盲、癫痫；血栓靠近上矢状窦后部时高颅压更明显，可有意识障碍']) + '<div class="box warn"><b class="t">易错</b>CVT 的偏瘫、癫痫是静脉性梗死或出血所致，不符合动脉供血区分布；年轻女性、产后头痛伴视乳头水肿要想到它。</div>' + ref('第九章第八节 脑静脉血栓形成', 198),
    cav: '<h2>海绵窦血栓形成</h2><p class="en">第九章第八节 脑静脉血栓形成</p>' + ul(['多为<b>感染性</b>：常继发于鼻窦炎、鼻旁及上面部（危险三角区）皮肤化脓性感染，经面静脉、眼静脉累及海绵窦', '急性起病：发热、头痛、恶心呕吐、意识障碍等感染中毒症状', '眼静脉回流受阻：眶周、眼睑、结膜水肿和<b>眼球突出</b>', '窦内脑神经受损：<b>Ⅲ、Ⅳ、Ⅵ、Ⅴ1</b> → 眼肌麻痹、上睑下垂、复视、瞳孔散大，额部感觉减退、角膜反射减弱', '可经海绵间窦波及对侧，出现双侧症状', '并发症：脑膜炎、脑脓肿、颈内动脉病变、垂体和下丘脑功能障碍']) + '<div class="box tip"><b class="t">记忆</b>海绵窦里走的是“管眼睛的神经”（Ⅲ、Ⅳ、Ⅵ）加眼神经Ⅴ1；面神经Ⅶ不在其中。</div>' + ref('第九章第八节 脑静脉血栓形成', 198),
    lat: '<h2>侧窦血栓形成</h2><p class="en">第九章第八节 脑静脉血栓形成</p>' + ul(['包括横窦和乙状窦血栓；乙状窦紧邻乳突，<b>化脓性乳突炎或中耳炎</b>可引起', '<b>高颅压症状最主要</b>：头痛、呕吐、视乳头水肿，严重者昏迷和癫痫', '腰穿压颈试验：<b>患侧压力不升，健侧压力迅速升高</b>；脑脊液细胞数、蛋白增高', '脑神经受累：展神经麻痹 → 复视；Ⅸ、Ⅹ、Ⅺ 被扩张的颈静脉压迫 → <b>颈静脉孔综合征</b>（吞咽困难、饮水呛咳、声音嘶哑、同侧胸锁乳突肌和斜方肌无力）', '感染中毒症状：耳后乳突红肿热痛、头皮及乳突周围静脉怒张、发热寒战、白细胞增高']) + '<h3>直窦血栓形成</h3><p>多为非感染性，进展快，累及大脑大静脉和基底静脉 → 小脑、脑干、丘脑、基底节受损；无感染征象的高热、意识障碍、高颅压、癫痫，很快深昏迷、去大脑强直，存活者可遗留手足徐动、舞蹈样动作。</p>' + ref('第九章第八节 脑静脉血栓形成', 198),
    cvtdx: '<h2>CVT 的辅助检查与治疗</h2><p class="en">第九章第八节 脑静脉血栓形成</p><h3>辅助检查</h3>' + ul(['CT：仅约 30% 有异常；上矢状窦血栓早期 CT 增强可见<b>“空三角征”</b>（窦壁强化呈三角形，中间等密度血栓）；间接征象为梗死、出血性梗死、脑水肿', 'CTV：敏感性、特异性较高', 'MRI：急性期（1～5 天）流空消失，T1 等信号、T2 低信号；亚急性期（1～2 周）T1、T2 均高信号；2 周后可重新出现流空；MRI 正常不能排除', '<b>MRV：目前最好的无创性脑静脉成像方法</b>，直接征象为静脉窦内血流高信号缺失', 'DSA：静脉期病变窦不显影，现较少依赖', '脑脊液：早期主要是压力增高；D-二聚体升高可辅助诊断，正常不能排除']) + '<h3>治疗</h3>' + ul(['病因治疗：感染性尽早足量敏感抗生素并处理原发灶；非感染性纠正脱水、降低血黏度', '<b>抗凝</b>：无禁忌者尽早低分子肝素；<b>伴发的少量颅内出血不是抗凝的绝对禁忌</b>；之后口服华法林或新型抗凝药', '溶栓、介入（机械开通、支架）：昏迷、静脉性梗死或出血、抗凝后仍恶化者可用，证据较弱', '对症：甘露醇等降颅压，药物无效可去骨瓣减压；抗癫痫', '预后总体较好，死亡率不超过 10%；高龄、颅内出血、昏迷、深静脉血栓、颅后窝病灶等提示预后不良']) + ref('第九章第八节 脑静脉血栓形成', 199),
    asa: '<h2>脊髓前动脉综合征</h2><p class="en">第十八章第六节 脊髓血管病</p>' + ul(['又称脊髓前 2/3 综合征，以<b>中胸段或下胸段</b>多见', '首发症状常为突发病损水平相应部位<b>根痛</b>，随后很快出现<b>弛缓性瘫痪</b>，多在 12 小时内达峰', '后索一般不受累 → <b>传导束型分离性感觉障碍</b>：痛、温觉缺失而深感觉保留', '尿便障碍较明显；脊髓休克期后转为病变水平以下痉挛性瘫痪', 'MRI T2：矢状位脊髓腹侧<b>“铅笔征”</b>、轴位<b>“鹰眼征”</b>，可见轻度强化', '脊髓对缺血有较好耐受性，完全缺血 15 分钟以上可致不可逆损伤']) + '<div class="box tip"><b class="t">鉴别</b>急性脊髓炎：病前多有感染或疫苗接种，起病不如血管病急，无根痛首发，脑脊液细胞数增多。</div>' + ref('第十八章第六节 脊髓血管病', 331),
    psa: '<h2>脊髓后动脉综合征与中央动脉综合征</h2><p class="en">第十八章第六节 脊髓血管病</p><h3>脊髓后动脉综合征</h3>' + ul(['脊髓后动脉侧支循环良好，故少见，好发于动脉夹层', '急性根痛、病变水平以下<b>深感觉缺失和感觉性共济失调</b>', '痛、温觉和肌力保存，括约肌功能多不受累']) + '<h3>中央动脉综合征</h3>' + ul(['沟连合动脉闭塞', '病变水平相应节段的<b>下运动神经元性瘫痪</b>、肌张力减低、肌萎缩', '多无锥体束损害和感觉障碍']) + '<h3>其他缺血与出血</h3>' + ul(['脊髓 TIA：间歇性跛行和下肢远端发作性无力，休息或用血管扩张剂缓解，不超过 24 小时', '髓内出血：急性剧烈背痛，数分钟至数小时出现损害水平以下运动、感觉、括约肌障碍', '脊髓蛛网膜下腔出血：急骤颈背痛、脑膜刺激征、截瘫；脑脊液均匀血性']) + ref('第十八章第六节 脊髓血管病', 331),
    svm: '<h2>脊髓血管畸形与间歇性跛行</h2><p class="en">第十八章第六节 脊髓血管病</p><h3>硬脊膜动静脉瘘（SDAVF）</h3>' + ul(['<b>脊髓血管畸形中最常见</b>的亚型，平均发病年龄 50～60 岁，男:女约 5:1', '髓周静脉引流不畅 → 脊髓静脉高压；出血少见', '渐进加重的双下肢无力、感觉障碍和尿便障碍，<b>一般无疼痛</b>，症状可波动', '<b>激素</b>、腰椎穿刺、硬膜外注射可使症状加重，其中激素可致不可逆脊髓损害', 'MRI 矢状位 T2 脊髓周边（尤其背侧）流空血管影，增强“虫噬样”强化；<b>选择性脊髓血管造影</b>最有诊断价值']) + '<h3>脊髓动静脉畸形（AVM）</h3><p>多在青少年发病（平均约 25 岁）；突然发病多为出血，以急性剧烈根痛起病，伴截瘫、感觉和尿便障碍。</p><h3>间歇性跛行鉴别</h3><div class="tw"><table><tr><th></th><th>脊髓性</th><th>血管性</th><th>马尾性</th></tr><tr><td>原因</td><td>脊髓缺血（脊髓 TIA）</td><td>下肢动脉脉管炎或微栓塞</td><td>腰椎管狭窄</td></tr><tr><td>表现</td><td>行走后下肢沉重无力，休息缓解，可伴尿便障碍</td><td>下肢疼痛、苍白、皮温低，足背动脉搏动减弱</td><td>腰骶痛，感觉症状重于运动，前屈减轻、后仰加重</td></tr></table></div>' + ref('第十八章第六节 脊髓血管病', 331),
    stage: '<h2>脊髓压迫症的临床分期</h2><p class="en">第十八章第二节 脊髓压迫症</p>' + ul(['急性压迫：数小时至数日脊髓功能完全丧失，出现脊髓休克', '慢性髓外压迫分三期：<b>根痛期</b>（神经根痛、脊膜刺激症状）→ <b>脊髓部分受压期</b>（脊髓半切综合征）→ <b>脊髓完全受压期</b>（横贯性损害），三期常有重叠', '根痛：部位固定，电击样、烧灼样、刀割样，咳嗽、排便、用力加重，可有束带感；对定位很有价值', '髓外病变感觉障碍自下肢远端向上发展至受压节段', '髓内病变：根痛不明显，早期尿便障碍和节段性分离性感觉障碍，自病变节段向下发展，<b>鞍区（S3～5）感觉保留至最后受累（马鞍回避）</b>', '双侧锥体束受累：初期伸直样痉挛性截瘫，晚期屈曲样', 'C8～T1 侧角受损可出现 Horner 征']) + '<div class="box tip"><b class="t">诊断三步</b>先判断压迫性还是非压迫性 → 再纵向、横向定位（髓内、髓外硬膜内、硬膜外）→ 最后定性。根痛和感觉减退平面最有定位意义。</div>' + ref('第十八章第二节 脊髓压迫症', 323),
    loc3: '<h2>髓内、髓外硬膜内、硬膜外病变鉴别</h2><p class="en">第十八章第二节 脊髓压迫症 · 表 18-1</p>' + ul(['病因：髓外硬膜内以<b>神经纤维瘤、脊膜瘤</b>多见；髓内以<b>胶质瘤</b>多见；硬膜外以<b>转移瘤</b>多见，也见于椎间盘突出、硬膜外血肿或脓肿', '脊髓造影：髓内脊髓<b>梭形膨大</b>；髓外硬膜内<b>杯口状</b>充盈缺损；硬膜外<b>锯齿状</b>', 'CT 或 MRI 是最有诊断价值的首选检查', '<b>Froin 综合征</b>：椎管严重梗阻时蛋白-细胞分离，蛋白 >10 g/L，黄色脑脊液流出后自动凝固；梗阻越完全、越久、平面越低，蛋白越高', '压颈试验：上升快、下降慢，或上升慢、下降更慢提示不完全梗阻；试验正常不能排除梗阻']) + '<div class="box warn"><b class="t">易错</b>髓外硬膜内根痛早而剧烈、半切多见、括约肌障碍晚；髓内则根痛少、分离性感觉障碍早、括约肌障碍早。</div>' + ref('第十八章第二节 脊髓压迫症', 324),
    vs: '<h2>急性脊髓炎、脊髓压迫症与脊髓血管病</h2><p class="en">第十八章 脊髓疾病</p><div class="tw"><table><tr><th></th><th>急性脊髓炎</th><th>脊髓压迫症</th><th>脊髓血管病</th></tr><tr><td>起病</td><td>病前 1～2 周感染或预防接种，数小时至 2～3 天达峰</td><td>多缓慢进展（急性压迫除外）</td><td>卒中样，数分钟至数小时达峰</td></tr><tr><td>根痛</td><td>多不以根痛起病（可有束带感）</td><td>常早而明显</td><td>前动脉闭塞常以根痛首发</td></tr><tr><td>脑脊液</td><td>白细胞增多，以单核、淋巴细胞为主；无梗阻</td><td>蛋白增高，椎管梗阻，可有 Froin 综合征</td><td>出血者血性</td></tr><tr><td>治疗</td><td>甲泼尼龙冲击、IVIg</td><td>尽快手术解除压迫，急性压迫力争 6 小时内减压</td><td>缺血性同缺血性卒中；硬膜外或硬膜下血肿紧急手术</td></tr></table></div>' + ref('第十八章第二节 脊髓压迫症', 324)
  };
  var TABLE = '<h2>髓内、髓外硬膜内及硬膜外病变的鉴别（教材表 18-1）</h2><div class="tw"><table><tr><th>鉴别点</th><th>髓内病变</th><th>髓外硬膜内病变</th><th>硬膜外病变</th></tr>' +
    [['早期症状', '多为双侧', '一侧进展为双侧', '多从一侧开始'], ['神经根痛', '少见，部位不明确', '早期剧烈，部位明确', '早期可有'], ['感觉障碍', '早期分离性', '传导束性，一侧开始', '多为双侧传导束性'], ['痛、温觉障碍', '自上向下发展，头侧重', '自下向上发展，尾侧重', '双侧自下向上发展'], ['脊髓半切综合征', '少见', '多见', '可有'], ['节段性肌无力和萎缩', '早期出现，广泛、明显', '少见，局限', '少见'], ['锥体束征', '不明显', '早期出现，一侧开始', '较早出现，多为双侧'], ['括约肌功能障碍', '早期出现', '晚期出现', '较晚期出现'], ['棘突压痛、叩痛', '无', '较常见', '常见'], ['椎管梗阻', '晚期出现，不明显', '早期出现，明显', '较早期出现，明显'], ['脑脊液蛋白增高', '不明显', '明显', '较明显'], ['脊柱 X 线平片改变', '无', '可有', '明显'], ['脊髓造影充盈缺损', '脊髓梭形膨大', '杯口状', '锯齿状'], ['MRI', '脊髓梭形膨大', '髓外占位，脊髓移位', '硬膜外肿块，脊髓移位']].map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</table></div>' +
    '<h2>三种脑静脉窦血栓</h2><div class="tw"><table><tr><th></th><th>上矢状窦</th><th>海绵窦</th><th>侧窦（横窦、乙状窦）</th></tr><tr><td>病因</td><td>多为非感染性：产褥期、口服避孕药、脱水、易栓症</td><td>多为感染性：面部危险三角区、鼻窦感染</td><td>化脓性中耳炎、乳突炎</td></tr><tr><td>特征表现</td><td>高颅压为主，可有癫痫、偏瘫；婴儿囟门隆起</td><td>眶周水肿、眼球突出，Ⅲ、Ⅳ、Ⅵ、Ⅴ1 麻痹</td><td>高颅压、展神经麻痹、颈静脉孔综合征</td></tr><tr><td>检查线索</td><td>CT 增强空三角征</td><td>眼眶、海绵窦增强影像</td><td>压颈试验患侧不升</td></tr></table></div>';
  var QUIZ = [
    { q: '脑静脉血栓形成最常见的类型是', o: ['上矢状窦血栓', '海绵窦血栓', '横窦血栓', '直窦血栓', '大脑皮质静脉血栓'], a: 0, why: '上矢状窦血栓最常见，多为非感染性。', id: 'sss' },
    { q: '产后 2 周的女性出现剧烈头痛、喷射性呕吐、双侧视乳头水肿，随后出现部分性癫痫发作，最应考虑', o: ['蛛网膜下腔出血', '上矢状窦血栓形成', '偏头痛', '脑膜炎', '高血压脑病'], a: 1, why: '产褥期 + 高颅压 + 癫痫，首先想到 CVT（上矢状窦）。', id: 'sss' },
    { q: '头颅 CT 增强扫描见“空三角征”，提示', o: ['蛛网膜下腔出血', '上矢状窦血栓形成', '脑脓肿', '脑膜瘤', '急性脑梗死'], a: 1, why: '窦壁强化呈三角形，中间等密度血栓。', id: 'cvtdx' },
    { q: '面部危险三角区疖肿后出现发热、眼睑水肿、眼球突出和眼球运动受限，最可能是', o: ['眶蜂窝织炎', '海绵窦血栓形成', '上矢状窦血栓形成', '动眼神经麻痹', '重症肌无力'], a: 1, why: '感染经面静脉、眼静脉蔓延至海绵窦。', id: 'cav' },
    { q: '海绵窦血栓形成时一般不受累的脑神经是', o: ['动眼神经', '滑车神经', '展神经', '三叉神经眼支', '面神经'], a: 4, why: '窦内及外侧壁走行Ⅲ、Ⅳ、Ⅵ、Ⅴ1（Ⅴ2），面神经不经海绵窦。', id: 'cav' },
    { q: '慢性化脓性中耳炎患者出现头痛、呕吐、视乳头水肿，伴吞咽困难和声音嘶哑，最可能是', o: ['乙状窦血栓形成', '海绵窦血栓形成', '脑干梗死', '小脑脓肿', '上矢状窦血栓形成'], a: 0, why: '乳突、中耳感染累及乙状窦；Ⅸ、Ⅹ、Ⅺ 受压 → 颈静脉孔综合征。', id: 'lat' },
    { q: '目前诊断脑静脉血栓形成最好的无创性检查是', o: ['头颅 CT 平扫', '磁共振静脉成像（MRV）', '脑电图', '经颅多普勒', '腰椎穿刺'], a: 1, why: '教材：MRV 是目前最好的无创性脑静脉成像诊断方法。', id: 'cvtdx' },
    { q: '脑静脉血栓形成伴少量颅内出血，治疗原则是', o: ['禁用抗凝', '仍应抗凝，首选低分子肝素', '首选手术取栓', '只用甘露醇', '首选阿司匹林'], a: 1, why: '少量颅内出血不是抗凝的绝对禁忌。', id: 'cvtdx' },
    { q: '脊髓前动脉综合征的感觉障碍特点是', o: ['各种感觉均缺失', '痛温觉缺失而深感觉保留', '深感觉缺失而痛温觉保留', '只有根性疼痛', '对侧痛温觉缺失'], a: 1, why: '前 2/3 梗死，后索保留 → 分离性感觉障碍。', id: 'asa' },
    { q: '脊髓后动脉综合征的主要表现是', o: ['截瘫', '病变水平以下深感觉缺失和感觉性共济失调', '痛温觉缺失', '节段性下运动神经元瘫痪', '尿潴留'], a: 1, why: '后索受累；肌力、痛温觉保存，括约肌多不受累。', id: 'psa' },
    { q: '脊髓血管畸形中最常见的类型，且激素治疗可使症状加重的是', o: ['脊髓动静脉畸形', '硬脊膜动静脉瘘', '海绵状血管畸形', '脊髓动脉瘤', '毛细血管扩张症'], a: 1, why: 'SDAVF：中老年男性，渐进性脊髓功能障碍，激素可致不可逆损害。', id: 'svm' },
    { q: '腰前屈时症状减轻、后仰时加重的间歇性跛行，最可能是', o: ['脊髓性间歇性跛行', '血管性间歇性跛行', '马尾性间歇性跛行', '肌源性跛行', '癔症'], a: 2, why: '马尾性：腰椎管狭窄所致，感觉症状重于运动。', id: 'svm' },
    { q: '髓外硬膜内肿瘤所致脊髓压迫，感觉障碍的发展方向是', o: ['自上而下', '自下而上', '先鞍区后下肢', '只累及节段', '双侧同时出现'], a: 1, why: '髓外压迫：从下肢远端开始向上发展到受压节段。', id: 'stage' },
    { q: '脊髓造影见“杯口状”充盈缺损，提示', o: ['髓内病变', '髓外硬膜内病变', '硬膜外病变', '脊髓炎', '脊髓空洞症'], a: 1, why: '髓内：梭形膨大；髓外硬膜内：杯口状；硬膜外：锯齿状。', id: 'loc3' },
    { q: '脑脊液呈黄色、离体后自动凝固，蛋白 >10 g/L，称为', o: ['蛋白-细胞分离', 'Froin 综合征', '均匀血性脑脊液', '化脓性脑脊液', '乳糜样脑脊液'], a: 1, why: '见于椎管严重梗阻。', id: 'loc3' },
    { q: '急性脊髓炎与脊髓压迫症最有鉴别意义的是', o: ['有无截瘫', '有无尿便障碍', '起病缓急、有无根痛和椎管梗阻', '有无感觉平面', '是否为青年'], a: 2, why: '脊髓炎急性起病、多不以根痛首发、无梗阻；压迫症进展慢、根痛明显、可有梗阻。', id: 'vs' }
  ];

  Sh.mount({
    title: '脑静脉血栓、脊髓血管病与脊髓压迫症图解',
    sub: '第九章第八节、第十八章第二、六节：三种静脉窦血栓、空三角征与抗凝，脊髓前后动脉综合征、硬脊膜动静脉瘘，压迫三期与髓内外鉴别',
    items: ITEMS, defaultId: 'sss', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '对照表'
  });
})();
