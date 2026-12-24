(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)';
  var SKIN = 'var(--skin)', SKIN2 = 'var(--skin-edge)';
  var ITEMS = [
    { id: 'ras', name: '意识靠什么维持：网状激活系统与大脑皮质', short: '意识的结构基础', group: '先懂原理', cap: '上行网状激活系统或双侧大脑皮质损害都可导致意识障碍；觉醒度下降与意识内容改变是两回事', tourMs: 10000 },
    { id: 'map', name: '病灶在哪，出现哪种状态', short: '病灶与状态', group: '先懂原理', cap: '双侧皮质 → 去皮质；中脑、上位脑桥 → 去大脑强直；脑干上部和丘脑 → 无动性缄默；脑桥基底部 → 闭锁', tourMs: 11000 },
    { id: 'akm', name: '去皮质综合征与无动性缄默症', short: '貌似清醒的两种', group: '特殊类型', cap: '都有睡眠觉醒周期而对外界无反应；去皮质者肌张力高、锥体束征阳性，无动性缄默则相反', tourMs: 11000 },
    { id: 'vs', name: '植物状态：UWS、MCS 与持续性植物状态', short: '植物状态', group: '特殊类型', cap: '大脑半球严重受损、脑干相对保留；创伤后 12 个月、非创伤后 3 个月以上称持续性植物状态', tourMs: 10000 },
    { id: 'lis', name: '容易误当成昏迷的三种情况', short: '闭锁、意志缺失、木僵', group: '鉴别', cap: '闭锁综合征意识清醒，只能瞬目和眼球垂直运动；意志缺失缺乏始动性；木僵见于精神疾病，缓解后能回忆', tourMs: 11000 },
    { id: 'bd', name: '脑死亡怎么判定', short: '脑死亡', group: '鉴别', cap: '无反应、脑干反射全部消失、无自主呼吸；脑电图平直、TCD 无脑血流、SEP 提示脑干功能丧失；持续至少 12 小时', tourMs: 11000 },
    { id: 'delir', name: '意识模糊与谵妄：意识内容改变', short: '谵妄', group: '鉴别', cap: '急性脑高级功能障碍：注意、定向、记忆受损，错觉幻觉，夜重昼轻、呈波动', tourMs: 10000 }
  ];
  var L = {}, seq = null;
  var R = { ras: rRas, map: rMap, akm: rAkm, vs: rVs, lis: rLis, bd: rBd, delir: rDel };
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
  /* ---------- 单只眼（真实眼裂、虹膜、眼睑）；返回瞳孔、闭眼函数 ---------- */
  function plEye(g, x, y, r, s, o) {
    o = o || {}; var A = window.Atlas, k = r / 43, G = S('g', { class: 'flat' }, g), p = function (a, b) { return (x + s * a * k).toFixed(1) + ',' + (y + b * k).toFixed(1); };
    if (o.skin !== false) A.solid(G, 'M' + p(-60, 4) + ' C' + p(-52, -30) + ' ' + p(-20, -36) + ' ' + p(8, -36) + ' C' + p(40, -36) + ' ' + p(62, -22) + ' ' + p(64, 2) + ' C' + p(60, 24) + ' ' + p(34, 34) + ' ' + p(2, 34) + ' C' + p(-30, 34) + ' ' + p(-54, 26) + ' ' + p(-60, 4) + ' Z', 'var(--skin)', { ao: 16 * k, aoo: .34, rim: 2, sw: 1 });
    var eb = A.eyeball(G, x, y, r, s), lid = S('g', null, G), f = S('path', { fill: A.mx('var(--skin)', 95, '#7a3a28') }, lid), ln = A.line(lid, 'M0,0', '#22110c', 4.6 * k, .95); lid.style.display = 'none';
    function shut(v) {
      lid.style.display = v > .01 ? '' : 'none'; if (!(v > .01)) return; var h = r / 2, q = function (a, b) { return (x + s * r * a).toFixed(1) + ',' + (y + h * b).toFixed(1); }, m = function (a, b) { return a + (b - a) * v; }, low = 'C' + q(.45, m(-1.16, .98)) + ' ' + q(-.55, m(-1.05, 1.02)) + ' ' + q(-1.01, .24);
      f.setAttribute('d', 'M' + q(-1.01, .24) + ' C' + q(-.55, -1.3) + ' ' + q(.45, -1.42) + ' ' + q(1.02, -.08) + ' ' + low + ' Z'); ln.setAttribute('d', 'M' + q(1.06, -.06) + ' ' + low);
    }
    return { g: G, pupil: eb.pupil, iris: eb.iris, shut: shut };
  }
  // 正中矢状面：大脑、间脑、脑干、小脑（at 用标准坐标）
  function sag(g, x, y, s) {
    var q = s * .74, m = function (a, b) { return [x + (a - 12) * q, y + b * q * 1.14]; }; Med.draw(g, m, { k: s * .86 }); return { at: m, m: m };
  }

  /* ---------- 网状激活系统 ---------- */
  function rRas() {
    var g = L.root;
    title('意识靠什么维持：上行网状激活系统 + 双侧大脑皮质');
    panel(20, 48, 470, 484, '觉醒的通路（教材 p58）', MUT);
    var B = sag(S('g', null, g), 70, 90, 1.12);
    var path = S('path', { d: 'M' + B.at(308, 326).join(',') + ' C' + B.at(300, 290).join(',') + ' ' + B.at(292, 220).join(',') + ' ' + B.at(264, 150).join(','), fill: 'none', stroke: ORG, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    var rays = S('g', { opacity: 0 }, g);
    [[58, 118], [104, 62], [176, 32], [262, 28], [344, 52], [408, 100], [424, 150]].forEach(function (p) { var a = B.at(262, 148), b = B.at(p[0], p[1]); S('path', { d: 'M' + a.join(',') + ' L' + b.join(','), stroke: ORG, 'stroke-width': 2.4, 'stroke-dasharray': '6 4', fill: 'none' }, rays); });
    var dot = S('circle', { cx: 0, cy: 0, r: 7, fill: '#ffe27a' }, g);
    var lb = G(g);
    lbl(lb, B.at(222, 270)[0], B.at(222, 270)[1], '脑干网状结构', ORG, 'end', 13);
    lbl(lb, B.at(222, 290)[0], B.at(222, 290)[1], '接受各种感觉侧支', MUT, 'end', 11.5, 600);
    lbl(lb, B.at(306, 176)[0] + 14, B.at(306, 176)[1], '丘脑非特异性核团', ORG, 'start', 12.5).setAttribute('class', 'halo');
    lbl(lb, B.at(330, -8)[0], B.at(330, -8)[1], '弥散投射到整个大脑皮质', ORG, 'middle', 12.5);
    lbl(lb, 40, 500, '上行网状激活系统或双侧大脑皮质受损 → 意识障碍', LES, 'start', 13.5);
    panel(506, 48, 434, 484, '意识障碍的两类', MUT);
    var c1 = G(g);
    card(c1, 520, 82, 406, 196, { stroke: ORG });
    lbl(c1, 534, 106, '觉醒度下降', ORG, 'start', 15);
    var lv = [['嗜睡', '能叫醒，醒后可简单回答，停止刺激又入睡', .25], ['昏睡', '较重刺激才能唤醒，醒后答话含糊', .5], ['昏迷', '不能唤醒，按程度分浅、中、深', .85]];
    lv.forEach(function (v, i) { var y = 130 + i * 48; S('rect', { x: 534, y: y, width: 90, height: 14, rx: 7, fill: 'var(--pan2)', stroke: 'var(--line)' }, c1); S('rect', { x: 534, y: y, width: 90 * v[2], height: 14, rx: 7, fill: ORG, opacity: .8 }, c1); lbl(c1, 636, y + 12, v[0], INK, 'start', 13.5); blk(c1, 680, y + 12, v[1], 12, 234, MUT, 600); });
    var c2 = G(g);
    card(c2, 520, 292, 406, 150, { stroke: PUR });
    lbl(c2, 534, 316, '意识内容改变', PUR, 'start', 15);
    lbl(c2, 534, 344, '意识模糊', INK, 'start', 13.5); blk(c2, 610, 344, '注意力减退、定向障碍、反应淡漠，对刺激有反应但低于正常', 12, 300, MUT, 600);
    lbl(c2, 534, 394, '谵妄', INK, 'start', 13.5); blk(c2, 610, 394, '急性脑高级功能障碍，错觉幻觉、昼轻夜重、波动', 12, 300, MUT, 600);
    var c3 = G(g);
    blk(c3, 522, 470, '分级（嗜睡→深昏迷）在“意识障碍颅高压与脑疝”一页有逐级动画；本页讲几种特殊状态。', 12.5, 404, MUT, 600);
    seq.tick = function (t) {
      var u = ((t % 2600) / 2600), a = B.at(308, 326), b = B.at(264, 150), p = u < .7 ? u / .7 : 1;
      dot.setAttribute('cx', (a[0] + (b[0] - a[0]) * p).toFixed(1)); dot.setAttribute('cy', (a[1] + (b[1] - a[1]) * p).toFixed(1)); dot.setAttribute('opacity', u < .7 ? 1 : 0);
      rays.setAttribute('opacity', u >= .65 ? (.4 + .6 * Math.sin((u - .65) / .35 * Math.PI)).toFixed(2) : (t > 2600 ? .35 : 0));
      if (t > 900 && !lb.__on) { lb.__on = 1; Sh.fade(lb, 1, 400); }
      seqIn([c1, c2, c3], t, 1400, 700);
    };
  }

  /* ---------- 病灶与状态 ---------- */
  function rMap() {
    var g = L.root;
    title('病灶在哪，出现哪种状态（教材 p61–62）');
    panel(20, 48, 470, 484, '正中矢状面', MUT);
    var B = sag(S('g', null, g), 70, 96, 1.12);
    var spots = [
      ['1', [[60, 120], [170, 30], [300, 110]], LES, 'cortex'],
      ['2', [[262, 150]], ORG, 'pt'],
      ['3', [[298, 180]], PUR, 'mid'],
      ['4', [[260, 232]], BLUE, 'pons'],
      ['5', [[70, 120]], GRN, 'front']
    ];
    var dots = [];
    spots.forEach(function (s) {
      var gg = G(g);
      if (s[3] === 'cortex') { S('path', { d: Med.hemi(B.m), class: 'flat', fill: 'none', stroke: LES, 'stroke-width': 7, opacity: .55 }, gg); var p = B.at(318, 14); S('circle', { cx: p[0], cy: p[1] - 2, r: 12, fill: LES }, gg); lbl(gg, p[0], p[1] + 3, '1', '#fff', 'middle', 12.5); }
      else if (s[3] === 'front') { var q = B.at(46, 112); S('ellipse', { cx: q[0] + 22, cy: q[1], rx: 30, ry: 40, fill: GRN, opacity: .35 }, gg); S('circle', { cx: q[0] - 4, cy: q[1] - 34, r: 12, fill: GRN }, gg); lbl(gg, q[0] - 4, q[1] - 29, '5', '#fff', 'middle', 12.5); }
      else { var c = B.at(s[1][0][0], s[1][0][1]); S('circle', { cx: c[0], cy: c[1], r: 15, fill: s[2], opacity: .35 }, gg); S('circle', { cx: c[0] + 40, cy: c[1], r: 12, fill: s[2] }, gg); H.path(gg, 'M' + (c[0] + 14) + ',' + c[1] + ' L' + (c[0] + 28) + ',' + c[1], { stroke: s[2], sw: 1.6 }); lbl(gg, c[0] + 40, c[1] + 4.5, s[0], '#fff', 'middle', 12.5); }
      dots.push(gg);
    });
    panel(506, 48, 434, 484, '对照表', MUT);
    var rows = [
      ['1', '双侧大脑皮质广泛损害', '去皮质综合征 / 植物状态', LES, '缺氧性脑病、脑炎、中毒、严重颅脑外伤'],
      ['2', '脑干上部和丘脑网状激活系统', '无动性缄默症', ORG, '大脑半球及其传出通路无病变'],
      ['3', '中脑或上位脑桥', '去大脑强直', PUR, '角弓反张、四肢伸直，瞳孔常散大固定'],
      ['4', '脑桥基底部（双侧）', '闭锁综合征', BLUE, '意识清醒，只能瞬目和眼球垂直运动'],
      ['5', '双侧额叶', '意志缺失', GRN, '清醒、能动但不愿动，严重淡漠']
    ];
    var els = [];
    rows.forEach(function (r, i) {
      var gg = G(g), y = 82 + i * 88;
      card(gg, 520, y, 406, 80);
      S('circle', { cx: 542, cy: y + 24, r: 12, fill: r[3] }, gg); lbl(gg, 542, y + 28.5, r[0], '#fff', 'middle', 12.5);
      lbl(gg, 562, y + 29, r[2], r[3], 'start', 15);
      lbl(gg, 534, y + 52, '病灶：' + r[1], INK, 'start', 12.5);
      lbl(gg, 534, y + 71, r[4], MUT, 'start', 11.5, 600);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(dots, t, 200, 700); seqIn(els, t, 300, 700); };
  }

  /* ---------- 去皮质 vs 无动性缄默 ---------- */
  function person(g, x, y, kind) {
    var f = S('g', null, g), lim = '#c9b6a6';
    S('path', { d: 'M' + (x - 150) + ',' + (y + 34) + ' L' + (x + 150) + ',' + (y + 34), stroke: 'var(--line)', 'stroke-width': 10, 'stroke-linecap': 'round' }, f);
    S('circle', { cx: x - 112, cy: y, r: 19, fill: SKIN, stroke: SKIN2 }, f);
    S('circle', { cx: x - 106, cy: y - 4, r: 3, fill: '#fff', stroke: '#333' }, f); S('circle', { cx: x - 105, cy: y - 4, r: 1.5, fill: '#222' }, f);
    S('path', { d: 'M' + (x - 92) + ',' + (y + 4) + ' L' + (x + 40) + ',' + (y + 10), stroke: lim, 'stroke-width': 18, 'stroke-linecap': 'round' }, f);
    if (kind === 'dec') {
      S('path', { d: 'M' + (x - 70) + ',' + (y + 2) + ' L' + (x - 40) + ',' + (y - 30) + ' L' + (x - 62) + ',' + (y - 48), fill: 'none', stroke: lim, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
      S('path', { d: 'M' + (x - 62) + ',' + (y - 48) + ' l-8,6', stroke: lim, 'stroke-width': 6, 'stroke-linecap': 'round' }, f);
      S('path', { d: 'M' + (x + 36) + ',' + (y + 8) + ' L' + (x + 140) + ',' + (y + 8) + ' l10,10', fill: 'none', stroke: lim, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
    } else {
      S('path', { d: 'M' + (x - 70) + ',' + (y + 6) + ' C' + (x - 50) + ',' + (y + 26) + ' ' + (x - 20) + ',' + (y + 28) + ' ' + x + ',' + (y + 26), fill: 'none', stroke: lim, 'stroke-width': 8, 'stroke-linecap': 'round' }, f);
      S('path', { d: 'M' + (x + 36) + ',' + (y + 10) + ' C' + (x + 70) + ',' + (y + 24) + ' ' + (x + 110) + ',' + (y + 22) + ' ' + (x + 140) + ',' + (y + 26), fill: 'none', stroke: lim, 'stroke-width': 9, 'stroke-linecap': 'round' }, f);
    }
    return f;
  }
  function rAkm() {
    var g = L.root;
    title('去皮质综合征与无动性缄默症：都“貌似清醒”（教材 p61）');
    var cols = [['去皮质综合征', LES, 'dec', '双侧大脑皮质广泛损害，皮质下功能保存'], ['无动性缄默症', ORG, 'akm', '脑干上部和丘脑的网状激活系统损伤，大脑半球及其传出通路无病变']];
    var els = [], men = [];
    cols.forEach(function (c, i) {
      var gg = G(g), x = 20 + i * 466;
      S('rect', { x: x, y: 48, width: 454, height: 250, rx: 12, class: 'pc' }, gg);
      lbl(gg, x + 16, 76, c[0], c[1], 'start', 16);
      blk(gg, x + 16, 100, '病变：' + c[3], 12.5, 420, MUT, 600);
      S('rect', { x: x + 60, y: 232, width: 334, height: 12, rx: 5, fill: 'var(--pan2)', stroke: 'var(--line)' }, gg); S('rect', { x: x + 84, y: 223, width: 50, height: 9, rx: 4, fill: 'var(--pan)', stroke: MUT }, gg);
      var ly = window.Walker.lying(gg, x + 236, 232, .72, { nose: 1 }), eye = ly.man.head.querySelectorAll('circle')[1], shut = S('path', { d: 'M5,-1 L13,-1', class: 'eyec', opacity: 0 }, ly.man.head), ball = i ? S('circle', { r: 9, fill: ORG }, gg) : null, gaze = i ? S('path', { fill: 'none', stroke: ORG, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, gg) : null, note = lbl(gg, x + 16, 126, '', c[1], 'start', 13);
      lbl(gg, x + 424, 148, '肌张力', MUT, 'middle', 12); S('rect', { x: x + 416, y: 156, width: 16, height: 66, rx: 8, fill: 'var(--pan2)', stroke: 'var(--line)' }, gg); S('rect', { x: x + 416, y: i ? 208 : 160, width: 16, height: i ? 14 : 62, rx: 7, fill: c[1] }, gg); lbl(gg, x + 424, 242, i ? '低' : '高', c[1], 'middle', 13);
      men.push({ ly: ly, eye: eye, shut: shut, ball: ball, gaze: gaze, note: note, x: x });
      lbl(gg, x + 227, 274, i ? '四肢肌张力减低，无锥体束征' : '上肢屈曲内收、下肢伸直：去皮质强直', c[1], 'middle', 13);
      els.push(gg);
    });
    var tb = G(g);
    S('rect', { x: 20, y: 310, width: 920, height: 222, rx: 12, class: 'pc' }, tb);
    var rows = [['相同点', '能无意识地睁眼闭眼，有睡眠觉醒周期；对外界刺激无反应；二便失禁', '同左'], ['肌张力与锥体束征', '四肢肌张力增高，双侧锥体束征阳性', '肌张力减低，无锥体束征'], ['其他', '对光、角膜、咀嚼、吞咽反射存在，可有吸吮、强握等原始反射', '能注视周围的人和物，不能活动或言语，强烈刺激也不能改变意识状态'], ['常见病因', '缺氧性脑病、脑炎、中毒、严重颅脑外伤', '脑干上部、丘脑病变']];
    lbl(tb, 220, 336, '去皮质综合征', LES, 'start', 13.5); lbl(tb, 600, 336, '无动性缄默症', ORG, 'start', 13.5);
    rows.forEach(function (r, i) { var y = 348 + i * 44; S('rect', { x: 32, y: y, width: 896, height: 40, rx: 7, fill: i % 2 ? 'var(--pan)' : 'var(--pan2)' }, tb); lbl(tb, 44, y + 25, r[0], MUT, 'start', 12.5); blk(tb, 220, y + 18, r[1], 12.5, 360); blk(tb, 600, y + 18, r[2], 12.5, 320); });
    els.push(tb);
    seq.tick = function (t) {
      seqIn(els, t, 100, 800); var u = t % 8000, open = u % 4000 < 2700, st = .5 + .5 * Math.sin(t / 900), L0 = { h: 0, k: 0, a: 34 }, L1 = { h: 0, k: 2, a: 34 };
      men[0].ly.pose({ lean: 0, head: -4, F: L0, B: L1, aF: { s: 30 + 3 * st, e: 122 + 4 * st }, aB: { s: 40 + 3 * st, e: 116 + 4 * st } });
      men[1].ly.pose({ lean: 0, head: 0, F: { h: 0, k: 5, a: 12 }, B: { h: -1, k: 7, a: 16 }, aF: { s: -5, e: 6 }, aB: { s: -8, e: 6 } });
      men[0].eye.setAttribute('opacity', open ? 1 : 0); men[0].shut.setAttribute('opacity', open ? 0 : 1); men[0].note.textContent = open ? '睁着眼，但叫他没反应' : '闭眼：仍有睡眠觉醒周期';
      var bx = men[1].x + 130 + 74 * Math.sin(t / 900), h = men[1].ly.at('head'); men[1].ball.setAttribute('cx', bx.toFixed(1)); men[1].ball.setAttribute('cy', 146); men[1].gaze.setAttribute('d', 'M' + (h[0] - 2).toFixed(1) + ',' + (h[1] - 14).toFixed(1) + ' L' + bx.toFixed(1) + ',157'); men[1].eye.setAttribute('cx', 11); men[1].eye.setAttribute('cy', (-1 + 3.5 * Math.sin(t / 900)).toFixed(1)); men[1].note.textContent = '眼睛能跟着看，人不动不说';
    };
  }

  /* ---------- 植物状态 ---------- */
  function rVs() {
    var g = L.root;
    title('植物状态：大脑半球严重受损，脑干功能相对保留（教材 p61–62）');
    panel(20, 48, 450, 484, '能做什么，不能做什么', MUT);
    var can = G(g), cant = G(g);
    lbl(can, 40, 102, '保留（脑干功能）', OK, 'start', 14);
    bul(can, 40, 128, ['睡眠觉醒周期', '自发或反射性睁眼，偶可视物追踪', '吸吮、咀嚼、吞咽等原始反射', '可有无意义哭笑', '心肺功能完整'], 13, 400, 4);
    lbl(cant, 40, 312, '丧失（大脑半球功能）', LES, 'start', 14);
    bul(cant, 40, 338, ['对自身和外界的认知功能', '呼之不应，不能与外界交流', '大小便失禁'], 13, 400, 4);
    var ex = G(g);
    blk(ex, 40, 452, '和脑死亡不同：植物状态的脑干功能保留，能自主呼吸', 13, 410, ORG, 700);
    panel(486, 48, 454, 484, '三个名称', MUT);
    var c1 = G(g);
    card(c1, 500, 82, 426, 98);
    lbl(c1, 514, 106, '无反应觉醒综合征（UWS）', PUR, 'start', 14);
    blk(c1, 514, 132, '有睡眠觉醒周期、完整的心肺功能和对刺激的原始反应', 12.5, 400);
    var c2 = G(g);
    card(c2, 500, 190, 426, 98);
    lbl(c2, 514, 214, '微意识状态（MCS）', BLUE, 'start', 14);
    blk(c2, 514, 240, '可有不持续的眼动追踪、视觉平滑追踪，或完成简单的指令动作', 12.5, 400);
    var c3 = G(g);
    card(c3, 500, 298, 426, 222, { stroke: LES });
    lbl(c3, 514, 322, '持续性植物状态（PVS）', LES, 'start', 14);
    var tx = 530, tw = 370;
    H.path(c3, 'M' + tx + ',420 L' + (tx + tw) + ',420', { stroke: MUT, sw: 1.4, arrow: true });
    [[0, '损伤'], [3, '3 个月'], [12, '12 个月']].forEach(function (m) { var x = tx + m[0] / 14 * tw; S('path', { d: 'M' + x + ',414 l0,12', stroke: MUT }, c3); lbl(c3, x, 442, m[1], MUT, 'middle', 12, 600); });
    S('rect', { x: tx + 3 / 14 * tw, y: 352, width: (11 / 14) * tw, height: 14, rx: 7, fill: BLUE, opacity: .7 }, c3); lbl(c3, tx + 3 / 14 * tw + 6, 344, '非创伤性脑损伤：>3 个月', BLUE, 'start', 12);
    S('rect', { x: tx + 12 / 14 * tw, y: 384, width: (2 / 14) * tw, height: 14, rx: 7, fill: LES, opacity: .8 }, c3); lbl(c3, tx + 12 / 14 * tw - 8, 396, '颅脑创伤：>12 个月', LES, 'end', 12);
    blk(c3, 514, 476, '植物状态持续超过上述时间，称持续性植物状态', 12.5, 400, MUT, 600);
    seq.tick = function (t) { seqIn([can, cant, ex], t, 100, 800); seqIn([c1, c2, c3], t, 1600, 700); };
  }

  /* ---------- 闭锁、意志缺失、木僵 ---------- */
  function rLis() {
    var g = L.root;
    title('容易被误当成昏迷的三种情况（教材 p62）');
    panel(20, 48, 450, 484, '闭锁综合征（去传出状态）', BLUE);
    var B = sag(S('g', null, g), 50, 86, .86);
    var pons = S('ellipse', { cx: B.at(256, 232)[0], cy: B.at(256, 232)[1], rx: 13, ry: 19, fill: BLUE, opacity: .6 }, g);
    var eye = S('g', null, g), ex = 380, ey = 140;
    var EY = plEye(eye, ex, ey, 38, 1);
    lbl(g, ex, ey + 46, '只能瞬目、眼球上下动', BLUE, 'middle', 12.5);
    var tx = G(g);
    bul(tx, 36, 382, ['意识清醒；双侧皮质脊髓束和皮质脑干束受损', '四肢瘫，不能张口、不能言语，眼球不能向两侧转动', '靠瞬目和眼球垂直运动与人交流', '病因：脑血管病（基底动脉脑桥支闭塞）、感染、肿瘤、脱髓鞘'], 12.5, 420, 4);
    panel(486, 48, 454, 228, '意志缺失', GRN);
    var a1 = G(g);
    bul(a1, 502, 100, ['清醒，运动、感觉、记忆尚好', '缺乏始动性：不语少动，对刺激无反应、无欲望，严重淡漠', '可有掌颏反射、吸吮反射等额叶释放反射', '多由双侧额叶病变所致'], 12.5, 420, 5);
    panel(486, 288, 454, 244, '木僵', ORG);
    var a2 = G(g);
    bul(a2, 502, 340, ['不语不动、不吃不喝，可有大小便潴留', '多伴蜡样屈曲、违拗症', '刺激触及痛处时可流泪、心率加快', '缓解后多能清楚回忆发病过程', '见于精神分裂症紧张性木僵、严重抑郁、反应性精神障碍'], 12.5, 420, 5);
    seq.tick = function (t) {
      var ph = t % 3200, dy = ph < 1200 ? -10 * Math.sin(ph / 1200 * Math.PI) : ph < 2400 ? 10 * Math.sin((ph - 1200) / 1200 * Math.PI) : 0;
      EY.iris.setAttribute('transform', 'translate(0,' + (dy * .8).toFixed(1) + ')');
      var bl = ph > 2600 && ph < 3000 ? Math.sin((ph - 2600) / 400 * Math.PI) : 0; EY.shut(bl);
      pons.setAttribute('opacity', (.45 + .2 * Math.sin(t / 300)).toFixed(2));
      seqIn([tx, a1, a2], t, 600, 800);
    };
  }

  /* ---------- 脑死亡 ---------- */
  function rBd() {
    var g = L.root;
    title('脑死亡：大脑和脑干功能全部丧失（教材 p60–61）');
    panel(20, 48, 450, 484, '临床判定', LES);
    var items = [
      ['对外界任何刺激均无反应，无任何自主运动', '脊髓反射可以存在'],
      ['脑干反射完全消失，瞳孔散大固定', '对光、角膜、头眼、前庭眼动、咳嗽反射'],
      ['自主呼吸停止', '需要呼吸机维持呼吸']
    ];
    var els = [];
    items.forEach(function (it, i) {
      var gg = G(g), y = 84 + i * 104;
      card(gg, 34, y, 422, 94, { stroke: LES });
      S('circle', { cx: 60, cy: y + 30, r: 13, fill: 'none', stroke: LES, 'stroke-width': 2 }, gg);
      var ck = S('path', { d: 'M53,' + (y + 30) + ' l5,6 l10,-12', fill: 'none', stroke: LES, 'stroke-width': 2.6 }, gg);
      blk(gg, 84, y + 34, it[0], 14, 360, INK, 700);
      blk(gg, 84, y + 70, it[1], 12.5, 360, MUT, 600);
      els.push(gg);
    });
    var nb = G(g);
    blk(nb, 36, 420, '前提：除外急性药物中毒、低温和内分泌代谢疾病', 13.5, 420, ORG, 700);
    blk(nb, 36, 466, '上述情况持续至少 12 小时，经各种抢救无效', 13.5, 420, LES, 700);
    els.push(nb);
    panel(486, 48, 454, 484, '确认试验', MUT);
    var e1 = G(g);
    lbl(e1, 502, 100, '脑电图：电活动消失，一条直线', INK, 'start', 13.5);
    H.path(e1, 'M502,126 L920,126', { stroke: LES, sw: 2.4 });
    var e2 = G(g);
    lbl(e2, 502, 172, '经颅多普勒超声：无脑血流灌注', INK, 'start', 13.5);
    S('path', { d: 'M502,224 L540,224 L548,210 L556,238 L564,224 L920,224', fill: 'none', stroke: MUT, 'stroke-width': 2 }, e2);
    
    var e3 = G(g);
    lbl(e3, 502, 292, '体感诱发电位：提示脑干功能丧失', INK, 'start', 13.5);
    S('path', { d: 'M502,330 C540,330 560,318 580,330 C600,342 620,330 640,330 L920,330', fill: 'none', stroke: MUT, 'stroke-width': 2 }, e3);
    
    var e4 = G(g);
    card(e4, 500, 386, 426, 132, { stroke: ORG });
    lbl(e4, 514, 410, '和植物状态比', ORG, 'start', 14);
    blk(e4, 514, 436, '植物状态：脑干功能保留，能自主呼吸，有睡眠觉醒周期。脑死亡：大脑和脑干全部丧失，自主呼吸停止。', 12.5, 400);
    seq.tick = function (t) { seqIn(els, t, 100, 600); seqIn([e1, e2, e3, e4], t, 2200, 600); };
  }

  /* ---------- 谵妄 ---------- */
  function rDel() {
    var g = L.root;
    title('意识模糊与谵妄：意识内容改变为主（教材 p61）');
    panel(20, 48, 450, 484, '谵妄的特点', PUR);
    var ch = G(g, 1);
    var x0 = 50, y0 = 260, w = 390, h = 140;
    H.path(ch, 'M' + x0 + ',' + y0 + ' L' + (x0 + w) + ',' + y0, { stroke: MUT, sw: 1.2 });
    [['白天', 0], ['夜间', 1], ['白天', 2], ['夜间', 3]].forEach(function (d, i) { S('rect', { x: x0 + i * w / 4, y: y0 - h, width: w / 4, height: h, fill: i % 2 ? '#0d0f14' : 'transparent', opacity: .6 }, ch); lbl(ch, x0 + (i + .5) * w / 4, y0 + 18, d[0], MUT, 'middle', 11.5, 600); });
    lbl(ch, x0, y0 - h - 8, '症状严重度', MUT, 'start', 11.5, 600);
    var cv = S('path', { d: '', fill: 'none', stroke: PUR, 'stroke-width': 3, 'stroke-linecap': 'round' }, ch);
    lbl(ch, x0 + w / 2, y0 + 44, '常持续数小时或数天，夜间加重、白天减轻，呈波动性', PUR, 'middle', 12.5);
    var fx = G(g);
    bul(fx, 36, 340, ['急性的脑高级功能障碍：注意力、定向力、记忆力受损，思维推理迟钝，语言障碍', '错觉、幻觉，睡眠觉醒周期紊乱', '紧张、恐惧、兴奋不安，甚至冲动和攻击行为'], 12.5, 420, 5);
    panel(486, 48, 454, 484, '常见病因（表 3-1）', MUT);
    var rows = [['颅内病变', '脑炎、脑外伤、蛛网膜下腔出血、癫痫等'], ['药物过量或戒断', '抗高血压药、西咪替丁、胰岛素、抗胆碱能药、抗癫痫药、抗帕金森病药、阿片类、水杨酸类、类固醇等'], ['化学品中毒', '一氧化碳、重金属及其他工业毒物'], ['其他', '肝性脑病、肺性脑病、低氧血症、尿毒症脑病、心衰、心律不齐、高血压脑病、伴发热的系统性感染等']];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 82 + i * 104; card(gg, 500, y, 426, 94); lbl(gg, 514, y + 24, r[0], ORG, 'start', 14); blk(gg, 514, y + 50, r[1], 12.5, 400); els.push(gg); });
    var nt = G(g);
    blk(nt, 502, 512, '意识模糊：注意力减退、定向障碍、淡漠，对刺激反应低于正常', 12, 420, MUT, 600);
    els.push(nt);
    seq.tick = function (t) {
      var u = Math.min(1, t / 2600), pts = [];
      for (var i = 0; i <= 120; i++) { var v = i / 120; if (v > u) break; var x = x0 + v * w, ph = v * 4, night = (Math.floor(ph) % 2) === 1; var y = y0 - (night ? 90 : 30) - 14 * Math.sin(v * 40) - (night ? 10 * Math.sin((ph % 1) * Math.PI) : 0); pts.push(x.toFixed(1) + ',' + y.toFixed(1)); }
      if (pts.length > 1) cv.setAttribute('d', 'M' + pts.join(' L'));
      seqIn([fx], t, 2400, 0); seqIn(els, t, 600, 600);
    };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    ras: '<h2>意识的结构基础</h2><p class="en">第三章第一节 意识障碍</p>' + ul(['意识：个体对周围环境及自身状态的感知能力', '意识障碍分两方面：<b>觉醒度下降</b>（嗜睡、昏睡、昏迷）和<b>意识内容变化</b>（意识模糊、谵妄）', '意识的维持依赖大脑皮质的兴奋：脑干<b>上行网状激活系统</b>接受各种感觉的侧支传入 → 丘脑非特异性核团 → 弥散投射至大脑皮质，维持觉醒', '因此<b>上行网状激活系统或双侧大脑皮质</b>损害均可导致意识障碍']) + ref('第三章第一节 意识障碍', 60),
    map: '<h2>病灶与特殊意识状态</h2><p class="en">第三章第一节</p><div class="tw"><table><tr><th>病灶</th><th>状态</th><th>要点</th></tr><tr><td>双侧大脑皮质广泛损害</td><td>去皮质综合征</td><td>意识丧失但睡眠觉醒周期存在；上肢屈曲、下肢伸直（去皮质强直）</td></tr><tr><td>大脑半球严重受损，脑干相对保留</td><td>植物状态</td><td>对自身和外界的认知丧失，有睡眠觉醒周期，原始反射存在</td></tr><tr><td>脑干上部和丘脑网状激活系统</td><td>无动性缄默症</td><td>能注视，不能活动或言语，肌张力低，无锥体束征</td></tr><tr><td>中脑或上位脑桥</td><td>去大脑强直</td><td>角弓反张、牙关紧闭、四肢伸直，瞳孔多散大固定</td></tr><tr><td>脑桥基底部（双侧皮质脊髓束、皮质脑干束）</td><td>闭锁综合征</td><td>意识清醒，仅能瞬目和眼球垂直运动</td></tr><tr><td>双侧额叶</td><td>意志缺失</td><td>清醒，缺乏始动性，严重淡漠</td></tr></table></div>' + ref('第三章第一节 意识障碍', 61),
    akm: '<h2>去皮质综合征与无动性缄默症</h2><p class="en">第三章第一节 · 特殊类型的意识障碍</p><h3>去皮质综合征</h3>' + ul(['双侧大脑皮质广泛损害，皮质功能减退或丧失，皮质下功能仍保存', '意识丧失，但<b>睡眠和觉醒周期存在</b>；能无意识地睁眼、闭眼或转动眼球，但眼球不能随光线或物体转动，貌似清醒但对外界刺激无反应', '对光反射、角膜反射甚至咀嚼、吞咽、防御反射均存在，可有吸吮、强握等原始反射，无自发动作；大小便失禁', '<b>四肢肌张力增高，双侧锥体束征阳性</b>；上肢屈曲内收、腕及手指屈曲，双下肢伸直、足屈曲（去皮质强直）', '常见于缺氧性脑病、脑炎、中毒和严重颅脑外伤']) + '<h3>无动性缄默症</h3>' + ul(['由<b>脑干上部和丘脑的网状激活系统</b>损伤引起，大脑半球及其传出通路无病变', '能注视周围环境及人物，貌似清醒，但不能活动或言语，二便失禁', '<b>肌张力减低，无锥体束征</b>；强烈刺激不能改变其意识状态；存在睡眠觉醒周期']) + '<h3>去大脑强直</h3>' + ul(['病灶位于中脑水平或上位脑桥', '角弓反张、牙关紧闭、双上肢伸直旋内、双下肢伸直跖屈，病理征阳性，多有双侧瞳孔散大固定']) + ref('第三章第一节 意识障碍', 61),
    vs: '<h2>植物状态</h2><p class="en">vegetative state, VS</p>' + ul(['大脑半球严重受损而脑干功能相对保留', '对自身和外界的认知功能丧失，呼之不应，不能与外界交流；有自发或反射性睁眼，偶可视物追踪；可有无意义哭笑；吸吮、咀嚼、吞咽等原始反射存在；有睡眠觉醒周期；大小便失禁', '<b>无反应觉醒综合征（UWS）</b>：有睡眠觉醒周期、完整的心肺功能和对刺激的原始反应', '<b>微意识状态（MCS）</b>：可有不持续的眼动追踪、视觉平滑追踪或完成简单的指令动作', '<b>持续性植物状态（PVS）</b>：颅脑创伤后植物状态持续 <b>12 个月</b>，或其他非创伤性脑损伤后持续 <b>3 个月</b>以上']) + ref('第三章第一节 意识障碍', 61),
    lis: '<h2>易误诊为意识障碍的情况</h2><p class="en">第三章第一节 · 四、意识障碍的鉴别诊断</p><h3>闭锁综合征</h3>' + ul(['又称去传出状态；病变位于<b>脑桥基底部</b>，双侧皮质脊髓束和皮质脑干束均受累', '<b>意识清醒</b>，因运动传出通路几乎完全受损而呈失运动状态：眼球不能向两侧转动，不能张口，四肢瘫痪，不能言语', '仅能以<b>瞬目和眼球垂直运动</b>示意，与周围建立联系', '可由脑血管病（基底动脉脑桥支闭塞）、感染、肿瘤、脱髓鞘病等引起']) + '<h3>意志缺失</h3>' + ul(['清醒，运动感觉功能存在，记忆功能尚好', '缺乏始动性而不语少动，对刺激无反应、无欲望，严重淡漠', '可有额叶释放反射（掌颏反射、吸吮反射）；多由<b>双侧额叶</b>病变所致']) + '<h3>木僵</h3>' + ul(['不语不动、不吃不喝，对外界刺激缺乏反应，甚至大小便潴留', '多伴蜡样屈曲、违拗症；言语刺激触及痛处时可有流泪、心率增快等情感反应', '<b>缓解后多能清楚回忆发病过程</b>', '见于精神分裂症紧张性木僵、严重抑郁症的抑郁性木僵、反应性木僵等']) + ref('第三章第一节 意识障碍', 62),
    bd: '<h2>脑死亡</h2><p class="en">大脑和脑干功能全部丧失</p>' + ul(['对外界任何刺激均无反应，无任何自主运动，但<b>脊髓反射可以存在</b>', '<b>脑干反射完全消失</b>（对光反射、角膜反射、头眼反射、前庭眼动反射、咳嗽反射），瞳孔散大固定', '<b>自主呼吸停止</b>，需要呼吸机维持', '脑电图：脑电活动消失，呈一条直线', '经颅多普勒超声：无脑血流灌注', '体感诱发电位：提示脑干功能丧失', '上述情况<b>持续至少 12 小时</b>，经各种抢救无效', '须除外急性药物中毒、低温和内分泌代谢疾病']) + ref('第三章第一节 意识障碍', 60),
    delir: '<h2>意识模糊与谵妄</h2><p class="en">以意识内容改变为主的意识障碍</p>' + ul(['<b>意识模糊</b>：注意力减退，情感反应淡漠，定向力障碍，活动减少，语言缺乏连贯性；对外界刺激可有反应，但低于正常水平', '<b>谵妄</b>：急性的脑高级功能障碍；注意力、定向力、记忆力等认知功能受损，思维推理迟钝，语言功能障碍，错觉、幻觉，睡眠觉醒周期紊乱；可紧张、恐惧、兴奋不安，甚至冲动和攻击行为', '病情常呈波动性，<b>夜间加重、白天减轻</b>，常持续数小时或数天', '常见神经系统病因：脑炎、脑血管病、脑外伤、代谢性脑病；全身原因：酸碱失衡和水电解质紊乱、营养缺乏、高热、中毒等（表 3-1）']) + ref('第三章第一节 意识障碍', 61)
  };
  var TABLE = '<h2>特殊意识状态对照</h2><div class="tw"><table><tr><th></th><th>意识</th><th>睡眠觉醒周期</th><th>运动与肌张力</th><th>病灶</th></tr>' +
    '<tr><td>去皮质综合征</td><td>丧失，貌似清醒</td><td>存在</td><td>肌张力高，锥体束征阳性，上肢屈曲下肢伸直</td><td>双侧大脑皮质</td></tr>' +
    '<tr><td>无动性缄默症</td><td>丧失，能注视</td><td>存在</td><td>不能活动或言语，肌张力低，无锥体束征</td><td>脑干上部、丘脑网状激活系统</td></tr>' +
    '<tr><td>植物状态</td><td>认知丧失</td><td>存在</td><td>原始反射存在，可有无意义哭笑</td><td>大脑半球严重受损，脑干相对保留</td></tr>' +
    '<tr><td>闭锁综合征</td><td><b>清醒</b></td><td>存在</td><td>四肢瘫，只能瞬目和眼球垂直运动</td><td>脑桥基底部</td></tr>' +
    '<tr><td>意志缺失</td><td>清醒</td><td>存在</td><td>缺乏始动性，不语少动</td><td>双侧额叶</td></tr>' +
    '<tr><td>脑死亡</td><td>丧失</td><td>—</td><td>无自主运动，脊髓反射可存在，脑干反射消失，无自主呼吸</td><td>大脑和脑干全部</td></tr></table></div>';
  var QUIZ = [
    { q: '维持觉醒依赖的结构是', o: ['小脑', '上行网状激活系统和大脑皮质', '基底节', '锥体束', '边缘系统'], a: 1, why: '上行网状激活系统或双侧大脑皮质损害均可导致意识障碍。', id: 'ras' },
    { q: '以意识内容改变为主的意识障碍是', o: ['嗜睡', '昏睡', '浅昏迷', '谵妄', '深昏迷'], a: 3, why: '意识模糊和谵妄以意识内容改变为主；嗜睡、昏睡、昏迷是觉醒度下降。', id: 'ras' },
    { q: '闭锁综合征的病变部位是', o: ['双侧大脑皮质', '丘脑', '中脑', '脑桥基底部', '延髓背外侧'], a: 3, why: '脑桥基底部双侧皮质脊髓束和皮质脑干束受累。', id: 'lis' },
    { q: '闭锁综合征患者', o: ['意识丧失', '意识清醒，能用瞬目和眼球垂直运动交流', '无睡眠觉醒周期', '肌张力低、无锥体束征', '强烈刺激不能改变意识状态'], a: 1, why: '闭锁综合征意识清醒，仅能以瞬目和眼球垂直运动与人交流。', id: 'lis' },
    { q: '无动性缄默症的病变部位是', o: ['双侧大脑皮质', '脑干上部和丘脑网状激活系统', '脑桥基底部', '双侧额叶', '小脑'], a: 1, why: '无动性缄默症由脑干上部和丘脑的网状激活系统损伤引起。', id: 'map' },
    { q: '去皮质综合征与无动性缄默症的区别是', o: ['有无睡眠觉醒周期', '能否睁眼', '肌张力与锥体束征', '是否二便失禁', '对刺激有无反应'], a: 2, why: '去皮质者肌张力增高、锥体束征阳性；无动性缄默肌张力减低、无锥体束征。', id: 'akm' },
    { q: '颅脑创伤后植物状态持续多久称为持续性植物状态', o: ['1 个月', '3 个月', '6 个月', '12 个月', '24 个月'], a: 3, why: '创伤性 12 个月，非创伤性 3 个月以上。', id: 'vs' },
    { q: '关于植物状态，错误的是', o: ['有睡眠觉醒周期', '可有自发睁眼', '吸吮、吞咽反射存在', '自主呼吸停止', '对自身和外界的认知丧失'], a: 3, why: '植物状态脑干功能相对保留，能自主呼吸；自主呼吸停止是脑死亡。', id: 'vs' },
    { q: '多由双侧额叶病变引起、清醒但缺乏始动性的是', o: ['木僵', '意志缺失', '闭锁综合征', '无动性缄默症', '谵妄'], a: 1, why: '意志缺失：清醒、缺乏始动性，可有额叶释放反射。', id: 'lis' },
    { q: '脑死亡判定中，可以存在的是', o: ['对光反射', '角膜反射', '脊髓反射', '自主呼吸', '咳嗽反射'], a: 2, why: '脑死亡：无自主运动，但脊髓反射可以存在；脑干反射全部消失。', id: 'bd' },
    { q: '脑死亡的上述表现至少应持续', o: ['1 小时', '6 小时', '12 小时', '48 小时', '7 天'], a: 2, why: '教材：上述情况持续时间至少 12 小时，经各种抢救无效。', id: 'bd' },
    { q: '关于谵妄，正确的是', o: ['属于觉醒度下降为主的意识障碍', '病情白天重、夜间轻', '常有错觉、幻觉，病情波动', '是慢性进行性认知障碍', '不会出现冲动行为'], a: 2, why: '谵妄是急性脑高级功能障碍，错觉幻觉，夜间加重、白天减轻，呈波动性。', id: 'delir' }
  ];

  Sh.mount({
    title: '特殊意识障碍与脑死亡图解',
    sub: '第三章：上行网状激活系统与意识；去皮质综合征、无动性缄默症、植物状态、闭锁综合征、意志缺失、木僵与谵妄；脑死亡判定',
    items: ITEMS, defaultId: 'ras', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '状态对照'
  });
})();
