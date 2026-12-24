(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', LES = 'var(--lesion)', INK = 'var(--ink)', GRN = 'var(--dcml)', MOT = 'var(--mot)';
  var ITEMS = [
    { id: 'frontal', name: '额叶损害：精神、运动、凝视与语言', short: '额叶', group: '脑叶损害', cap: '额极 → 精神障碍；中央前回 → Jackson 癫痫或单瘫；额中回后部 → 凝视；额下回后部 → 运动性失语', tourMs: 12000 },
    { id: 'parietal', name: '顶叶损害：皮质感觉、Gerstmann 与失用', short: '顶叶', group: '脑叶损害', cap: '中央后回 → 复合性感觉障碍；优势侧角回 → Gerstmann；优势侧缘上回 → 双侧失用', tourMs: 11000 },
    { id: 'temporal', name: '颞叶损害：听、语言、记忆与上象限盲', short: '颞叶', group: '脑叶损害', cap: '颞上回后部 → 感觉性失语；颞中回后部 → 命名性失语；海马 → 近记忆障碍；视辐射 → 上象限盲', tourMs: 11000 },
    { id: 'occipital', name: '枕叶损害：皮质盲、黄斑回避与象限盲', short: '枕叶', group: '脑叶损害', cap: '双侧 → 皮质盲，对光反射存在；一侧 → 同向偏盲伴黄斑回避；舌回上、楔回下象限盲', tourMs: 11000 },
    { id: 'apraxia', name: '五种失用：病灶各在哪', short: '失用', group: '失用与失认', cap: '观念性：双侧半球；观念运动性：优势侧顶叶；肢体运动性：运动区；结构性与穿衣失用：非优势侧顶叶', tourMs: 12000 },
    { id: 'agnosia', name: '失认：看、听、摸认不出熟悉的东西', short: '失认', group: '失用与失认', cap: '视觉失认 → 枕叶；听觉失认 → 双侧颞上回中部；触觉失认（实体觉缺失）→ 双侧顶叶角回、缘上回', tourMs: 10000 },
    { id: 'body', name: '体象障碍与左右两侧顶叶', short: '体象障碍', group: '失用与失认', cap: '体象障碍多在非优势侧顶叶：偏侧忽视、病觉缺失、自体认识不能、幻肢；优势侧角回出 Gerstmann', tourMs: 11000 }
  ];
  var L = {}, seq = null;
  var R = { frontal: rFrontal, parietal: rParietal, temporal: rTemporal, occipital: rOcc, apraxia: rApraxia, agnosia: rAgnosia, body: rBody };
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
  // 大脑外侧面（额叶在左）
  function brainLat(g, x, y, s) {
    var pts = [[20, 112], [26, 70], [52, 36], [98, 16], [152, 10], [206, 18], [250, 40], [280, 76], [290, 112], [280, 142], [252, 154], [226, 168], [196, 172], [160, 170], [124, 176], [92, 170], [62, 158], [38, 142]];
    var at = function (px, py) { return [x + px * s, y + py * s]; };
    var d = Sh.smooth(pts.map(function (p) { return at(p[0], p[1]); }), true);
    var id = 'bl' + Math.random().toString(36).slice(2, 7), cp = S('clipPath', { id: id }, g); S('path', { d: d }, cp);
    S('path', { d: d, fill: 'var(--cortex)', stroke: 'var(--edge)', 'stroke-width': 1.2, class: 'flat' }, g);
    var PX = [[26, 20], [112, 76], [214, 134], [262, 165], [292, 187], [334, 219], [400, 259], [448, 290]], PY = [[10, 10], [60, 52], [108, 94], [132, 111], [158, 124], [178, 145], [200, 163], [222, 176]], AT = window.Atlas;
    AT.brainLat(g, { clip: d, k: s * .66, op: .85, map: function (a, b) { return at(AT.pieces(PX, a), AT.pieces(PY, b)); } });
    var hl = S('g', { 'clip-path': 'url(#' + id + ')' }, g);
    S('path', { d: 'M' + at(250, 40).join(',') + ' C' + at(244, 60).join(',') + ' ' + at(246, 90).join(',') + ' ' + at(252, 154).join(','), fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, g);
    [['额叶', 58, 10], ['顶叶', 236, 6], ['枕叶', 301, 96], ['颞叶', 96, 192]].forEach(function (q) { var p = at(q[1], q[2]); var t = lbl(g, p[0], p[1], q[0], MUT, 'middle', 13, 700); t.setAttribute('opacity', .75); });
    AT.cerebellum(g, at(244, 178)[0], at(244, 178)[1], 40 * s, 22 * s); var cbp = at(244, 183); lbl(g, cbp[0], cbp[1], '小脑', 'var(--ink)', 'middle', 12, 700).setAttribute('class', 'onfig');
    return { at: at, hl: hl, poly: function (pp, attrs) { var a = attrs || {}; a.d = Sh.smooth(pp.map(function (p) { return at(p[0], p[1]); }), true, .55); return S('path', a, hl); } };
  }
  // 通用：脑叶分区 + 右侧编号说明，依次高亮
  function lobeItem(ttl, regions, rows, extra) {
    var g = L.root;
    title(ttl);
    panel(20, 48, 470, 484, '', MUT);
    var B = brainLat(S('g', null, g), 44, 150, 1.42);
    var shapes = regions.map(function (r) { return B.poly(r[0], { fill: r[1], opacity: .16, stroke: r[1], 'stroke-width': 1.5 }); });
    var nums = regions.map(function (r) { var c = r[2], p = B.at(c[0], c[1]), gg = G(g); S('circle', { cx: p[0], cy: p[1], r: 11, fill: r[1] }, gg); lbl(gg, p[0], p[1] + 4.5, r[3], '#fff', 'middle', 12.5); return gg; });
    if (extra) extra(g, B);
    panel(506, 48, 434, 484, '', MUT);
    var hs = rows.map(function (r) { return 43 + 17.5 * Sh.wrap(r[2][1], 382 / 13).length; }), sum = hs.reduce(function (a, b) { return a + b; }, 0), gp = Math.max(4, Math.min(12, (468 - sum) / (rows.length - 1))), y = 48 + (484 - sum - gp * (rows.length - 1)) / 2, cards = [];
    rows.forEach(function (r, i) {
      var gg = G(g), h = hs[i];
      card(gg, 520, y, 406, h);
      S('circle', { cx: 540, cy: y + 22, r: 11, fill: r[0] }, gg); lbl(gg, 540, y + 26.5, r[1], '#fff', 'middle', 12.5);
      lbl(gg, 560, y + 27, r[2][0], r[0], 'start', 14);
      blk(gg, 534, y + 49, r[2][1], 13, 382);
      cards.push(gg); y += h + gp;
    });
    seq.k = -1;
    seq.tick = function (t) {
      seqIn(nums, t, 200, 160); seqIn(cards, t, 300, 500);
      var k = t < 300 ? -1 : Math.floor((t - 300) / 1100) % regions.length;
      if (k !== seq.k) { seq.k = k; shapes.forEach(function (s, i) { s.setAttribute('opacity', i === k ? .62 : .2); }); }
    };
  }

  function rFrontal() {
    lobeItem('额叶损害（教材 p5–6）', [
      [[[20, 112], [26, 70], [52, 36], [70, 34], [62, 80], [56, 124], [38, 142]], GRN, [40, 92], '1'],
      [[[148, 12], [164, 12], [146, 80], [132, 114], [118, 112], [130, 78]], LES, [140, 62], '2'],
      [[[104, 18], [146, 12], [136, 40], [100, 46]], ORG, [118, 30], '3'],
      [[[96, 50], [134, 44], [126, 74], [92, 78]], PUR, [110, 62], '4'],
      [[[84, 98], [120, 88], [124, 108], [92, 116]], BLUE, [104, 104], '5']
    ], [
      [GRN, '1', ['额极：精神障碍', '记忆、注意力减退，淡漠迟钝，缺乏始动性和内省力，可欣快或易怒']],
      [LES, '2', ['中央前回', '刺激 → 对侧 Jackson 癫痫；破坏 → 单瘫；上部管下肢，下部管面、舌、上肢']],
      [ORG, '3', ['额上回后部', '对侧上肢强握反射、摸索反射']],
      [PUR, '4', ['额中回后部', '刺激 → 双眼向病灶对侧凝视；破坏 → 向病灶侧凝视；更后部 → 书写不能']],
      [BLUE, '5', ['优势侧额下回后部', '运动性失语（Broca 区）']],
      [MUT, '+', ['内侧面与底面', '旁中央小叶 → 对侧膝以下瘫，矢状窦旁脑膜瘤可致双下肢瘫伴尿便障碍；底面肿瘤 → Foster-Kennedy 综合征'], 84]
    ]);
  }
  function rParietal() {
    lobeItem('顶叶损害（教材 p6）', [
      [[[166, 12], [184, 14], [164, 80], [150, 114], [134, 114], [146, 80]], LES, [160, 50], '1'],
      [[[186, 16], [244, 38], [228, 64], [178, 58]], ORG, [210, 40], '2'],
      [[[174, 74], [212, 70], [220, 96], [184, 104]], PUR, [196, 86], '3'],
      [[[222, 66], [254, 62], [262, 96], [228, 104]], BLUE, [242, 82], '4']
    ], [
      [LES, '1', ['中央后回（破坏性）', '对侧复合性感觉障碍：实体觉、位置觉、两点辨别觉、皮肤定位觉减退；刺激性 → 感觉性癫痫']],
      [ORG, '2', ['顶上小叶', '触觉和实体觉的皮质中枢，病变同样表现为皮质感觉障碍']],
      [PUR, '3', ['优势侧缘上回：运用中枢', '纤维经同侧运动区，再经胼胝体到对侧运动区 → 病变产生双侧失用']],
      [BLUE, '4', ['优势侧角回：Gerstmann 综合征', '计算不能、手指失认、左右辨别不能、书写不能，有时伴失读；角回也是阅读中枢']],
      [MUT, '+', ['顶叶（多为非优势侧）', '体象障碍：偏侧忽视、病觉缺失等']]
    ]);
  }
  function rTemporal() {
    lobeItem('颞叶损害（教材 p6–7）', [
      [[[168, 114], [214, 98], [224, 120], [182, 136]], LES, [196, 118], '1'],
      [[[150, 142], [212, 128], [220, 150], [160, 164]], ORG, [184, 148], '2'],
      [[[74, 124], [112, 118], [116, 150], [84, 156]], PUR, [94, 138], '3'],
      [[[118, 124], [160, 118], [156, 140], [120, 146]], BLUE, [138, 132], '4']
    ], [
      [LES, '1', ['优势侧颞上回后部（Wernicke 区）', '感觉性失语：听得见声音，但不理解话的含义']],
      [ORG, '2', ['优势侧颞中回后部', '命名性失语：能说用途，说不出名称，告诉后能复述但很快忘掉']],
      [PUR, '3', ['钩回', '幻嗅、幻味，伴舔唇、咀嚼：钩回发作']],
      [BLUE, '4', ['海马（颞叶内侧）', '癫痫：错觉、幻觉、自动症、似曾相识感等；严重的近记忆障碍']],
      [MUT, '+', ['广泛病变与视辐射', '优势侧广泛或双侧颞叶 → 人格、情绪、记忆等精神症状；视辐射受损 → 双眼对侧同向上象限盲'], 84]
    ]);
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
  function rOcc() {
    var g = L.root;
    title('枕叶损害：主要是视觉障碍（教材 p7）');
    panel(20, 48, 470, 484, '内侧面：距状裂上下', MUT);
    var cx = 250, cy = 250;
    var ME = Sh.smooth([[40, 150], [26, 118], [34, 82], [60, 52], [100, 30], [150, 16], [210, 10], [270, 12], [326, 24], [374, 46], [412, 78], [438, 114], [448, 150], [440, 178], [418, 196], [392, 206], [360, 212], [318, 218], [270, 222], [222, 220], [182, 212], [150, 198], [128, 182], [118, 168], [110, 158], [90, 162], [62, 160]], true, .8);
    var MG = S('g', { transform: 'translate(16,96) scale(.97,1.18)' }, g);   // 标准内侧面坐标，前方在左
    S('path', { d: ME, class: 'tis cortex' }, MG);
    S('path', { d: ME }, S('clipPath', { id: 'occM' }, MG)); var MC = S('g', { 'clip-path': 'url(#occM)' }, MG);
    var cu = S('path', { d: 'M371,127 C374,122 376,118 378,112 C384,92 388,74 397,50 L470,60 L470,142 C440,146 424,142 410,136 C396,131 384,128 371,130 Z', fill: ORG, opacity: .2 }, MC);
    var li = S('path', { d: 'M350,141 C372,128 392,130 410,136 C424,142 434,144 470,141 L470,214 L404,206 C392,184 372,176 352,170 C344,160 344,150 350,141 Z', fill: BLUE, opacity: .2 }, MC);
    window.Atlas.brainMed(MG, { clip: ME }); var idm = function (x, y) { return [x, y]; }, mh = {}; Med.core(MG, idm, {}, mh); Med.dienc(MG, idm, 1, mh, 1);
    S('path', { d: 'M350,141 C372,128 392,130 410,136 C424,142 434,144 447,141', fill: 'none', stroke: LES, 'stroke-width': 2.6, class: 'flat' }, MG);
    S('path', { d: 'M364,258 L344,330 L332,330', fill: 'none', stroke: MUT, 'stroke-width': 1.2 }, g); lbl(g, 328, 334, '距状裂', LES, 'end', 12.5, 700).setAttribute('class', 'halo');
    lbl(g, 418, 214, '楔回', ORG, 'middle', 14).setAttribute('class', 'halo'); lbl(g, 414, 296, '舌回', BLUE, 'middle', 14).setAttribute('class', 'halo');
    lbl(g, 40, 100, '（左侧为前方）', MUT, 'start', 11.5, 600);
    var vf = G(g, 1);
    lbl(vf, 40, 438, '对侧视野：', INK, 'start', 13);
    function field(x, y, hl) { var gg = S('g', null, vf); S('circle', { cx: x, cy: y, r: 26, fill: 'var(--pan2)', stroke: 'var(--line)' }, gg); var q = S('path', { d: '', fill: LES, opacity: .75 }, gg); S('path', { d: 'M' + (x - 26) + ',' + y + ' L' + (x + 26) + ',' + y + ' M' + x + ',' + (y - 26) + ' L' + x + ',' + (y + 26), stroke: 'var(--line)' }, gg); return q; }
    var qa = field(150, 470), qb = field(250, 470);
    lbl(vf, 150, 512, '楔回 → 下象限盲', ORG, 'middle', 12); lbl(vf, 250, 512, '舌回 → 上象限盲', BLUE, 'middle', 12);
    qa.setAttribute('d', 'M150,470 L124,470 A26,26 0 0 0 150,496 Z'); qb.setAttribute('d', 'M250,470 L250,444 A26,26 0 0 0 224,470 Z');
    lbl(vf, 330, 466, '（图示为右侧病灶，', MUT, 'start', 11.5, 600); lbl(vf, 330, 482, '缺损在左侧视野）', MUT, 'start', 11.5, 600);
    panel(506, 48, 434, 484, '', MUT);
    var rows = [
      [LES, '双侧视中枢', '皮质盲：全盲，视物不见，但对光反射存在'],
      [ORG, '一侧视中枢', '对侧同向性偏盲，中心视野不受影响：黄斑回避'],
      [BLUE, '距状裂以下舌回 / 以上楔回', '舌回 → 对侧同向上象限盲；楔回 → 对侧同向下象限盲'],
      [PUR, '优势侧纹状区周围', '视觉失认：不认识看到的钥匙，摸一下就认得'],
      [GRN, '顶枕颞交界区', '视物变形：变大、变小、歪斜、变色，有时是癫痫先兆'],
      [MUT, '刺激性病变', '幻视：闪光、暗影、色彩']
    ];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 66 + i * 76; card(gg, 520, y, 406, 68); S('rect', { x: 520, y: y, width: 6, height: 68, rx: 3, fill: r[0] }, gg); lbl(gg, 538, y + 26, r[1], r[0] === MUT ? INK : r[0], 'start', 14); blk(gg, 538, y + 50, r[2], 12.5, 380); els.push(gg); });
    seq.tick = function (t) { var a = (Math.sin(t / 500) + 1) / 2; cu.setAttribute('opacity', (.15 + .35 * a).toFixed(2)); li.setAttribute('opacity', (.15 + .35 * (1 - a)).toFixed(2)); seqIn(els, t, 200, 450); };
  }

  /* ---------- 失用 ---------- */
  function rApraxia() {
    var g = L.root;
    title('五种失用：意识清楚、能理解、肢体不瘫，却做不好有目的的动作（教材 p65–66）');
    var cards = [
      ['观念性失用', '双侧大脑半球', '动作的概念乱了：顺序颠倒、目的错误；模仿一般无障碍', 'seq', LES],
      ['观念运动性失用', '优势侧顶叶', '自然状态下能做、能口述，但不能按指令做：让张口不会，给苹果会咬', 'cmd', ORG],
      ['肢体运动性失用', '双侧或对侧皮质运动区', '上肢远端精细熟练动作丧失：不能弹琴、书写、编织', 'fine', PUR],
      ['结构性失用', '非优势侧顶叶或顶枕联合区', '空间分析障碍：画图、搭模型时拼不成整体', 'cube', BLUE],
      ['穿衣失用', '非优势侧顶叶', '穿衣上下、前后、正反颠倒，扣错纽扣，两腿穿进一条裤腿', 'shirt', GRN]
    ];
    var els = [];
    cards.forEach(function (c, i) {
      var gg = G(g), col = i % 3, row = Math.floor(i / 3), x = 20 + col * 310 + (row ? 155 : 0), y = 52 + row * 244;
      S('rect', { x: x, y: y, width: 300, height: 232, rx: 12, class: 'pc' }, gg);
      S('rect', { x: x, y: y, width: 300, height: 6, rx: 3, fill: c[4] }, gg);
      lbl(gg, x + 16, y + 34, c[0], c[4], 'start', 16);
      lbl(gg, x + 16, y + 58, '病灶：' + c[1], INK, 'start', 12.5);
      icon(gg, c[3], x + 150, y + 112, c[4]);
      blk(gg, x + 16, y + 180, c[2], 12.5, 270);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 100, 600); };
  }
  function icon(g, k, x, y, c) {
    if (k === 'seq') { var steps = ['倒水', '取糖', '搅拌', '入杯']; steps.forEach(function (s, i) { H.rr(g, x - 128 + i * 64, y - 18, 56, 34, { fill: 'var(--pan2)', stroke: c, rx: 7 }); lbl(g, x - 100 + i * 64, y + 4, s, INK, 'middle', 12); }); lbl(g, x, y + 36, '正确顺序：取糖 → 入杯 → 倒水 → 搅拌', MUT, 'middle', 11.5, 600); }
    if (k === 'cmd') { H.rr(g, x - 128, y - 24, 120, 50, { fill: 'var(--pan2)', stroke: LES, rx: 8 }); lbl(g, x - 68, y - 4, '“请张口”', INK, 'middle', 12.5); lbl(g, x - 68, y + 16, '✗ 做不到', LES, 'middle', 12.5); H.rr(g, x + 8, y - 24, 120, 50, { fill: 'var(--pan2)', stroke: OK, rx: 8 }); S('circle', { cx: x + 40, cy: y, r: 12, fill: '#d24c44' }, g); lbl(g, x + 86, y - 4, '给苹果', INK, 'middle', 12.5); lbl(g, x + 86, y + 16, '✓ 张嘴就咬', OK, 'middle', 12.5); }
    if (k === 'fine') { for (var i = 0; i < 9; i++) S('rect', { x: x - 90 + i * 20, y: y - 22, width: 18, height: 48, rx: 2, fill: '#f2f2f2', stroke: '#888' }, g); [0, 1, 3, 4, 5, 7].forEach(function (i) { S('rect', { x: x - 78 + i * 20, y: y - 22, width: 12, height: 28, fill: '#222' }, g); }); lbl(g, x + 110, y + 6, '✗', LES, 'middle', 20); }
    if (k === 'cube') { S('path', { d: 'M' + (x - 70) + ',' + (y - 10) + ' l30,-20 l40,0 l-30,20 z M' + (x - 70) + ',' + (y - 10) + ' l0,40 l40,0 l0,-40 M' + (x - 30) + ',' + (y + 30) + ' l30,-20 l0,-40', fill: 'none', stroke: OK, 'stroke-width': 2 }, g); lbl(g, x - 40, y + 46, '要画的', MUT, 'middle', 11.5, 600); S('path', { d: 'M' + (x + 30) + ',' + (y - 20) + ' l40,0 l-10,30 M' + (x + 46) + ',' + (y + 4) + ' l30,6 l-6,22 l-30,-4 M' + (x + 30) + ',' + (y + 28) + ' l14,-30', fill: 'none', stroke: LES, 'stroke-width': 2 }, g); lbl(g, x + 54, y + 46, '画出来的', MUT, 'middle', 11.5, 600); }
    if (k === 'shirt') { S('path', { d: 'M' + (x - 40) + ',' + (y + 26) + ' l-26,-18 l14,-18 l16,8 l0,-26 l72,0 l0,26 l16,-8 l14,18 l-26,18 z', fill: c, opacity: .5, stroke: c, transform: 'rotate(180 ' + x + ' ' + (y + 6) + ')' }, g); lbl(g, x, y + 52, '上下颠倒', INK, 'middle', 12.5, 700); }
  }

  /* ---------- 失认 ---------- */
  function rAgnosia() {
    var g = L.root;
    title('失认：感觉正常、意识清楚，却认不出熟悉的事物（教材 p66）');
    var cs = [
      ['视觉失认', '枕叶', '看得清，却认不出；摸一下或听到铃声就知道是手机', ['物体失认', '面容失认：认不出家人朋友', '颜色失认'], 'eye', PUR],
      ['听觉失认', '双侧颞上回中部及听觉联络纤维', '听力正常，却辨认不出以前熟悉的声音：手机铃声、动物叫声、汽车声', [], 'ear', ORG],
      ['触觉失认', '双侧顶叶角回及缘上回', '即实体觉缺失：初级触觉和位置觉正常，闭眼摸不出牙刷、钥匙，睁眼一看就认得', ['患者少有主诉，需仔细检查'], 'hand', BLUE]
    ];
    var els = [];
    cs.forEach(function (c, i) {
      var gg = G(g), x = 20 + i * 310;
      S('rect', { x: x, y: 48, width: 300, height: 484, rx: 12, class: 'pc' }, gg);
      S('rect', { x: x, y: 48, width: 300, height: 6, rx: 3, fill: c[5] }, gg);
      lbl(gg, x + 16, 84, c[0], c[5], 'start', 17);
      blk(gg, x + 16, 110, '病灶：' + c[1], 13, 270, INK, 700);
      var ix = x + 150, iy = 210;
      if (c[4] === 'eye') { window.Atlas.eyeball(gg, ix - 48, iy, 38, 1); window.Atlas.brow(gg, ix - 48, iy - 38, 34, 1); H.arrow(gg, ix, iy, ix + 30, iy, { stroke: MUT, sw: 1.6 }); H.rr(gg, ix + 40, iy - 30, 34, 60, { fill: '#222', stroke: '#888', rx: 6 }); lbl(gg, ix + 57, iy - 38, '?', LES, 'middle', 22); }
      if (c[4] === 'ear') { window.Atlas.ear(gg, ix - 46, iy, 1.25); [12, 24, 36].forEach(function (r) { S('path', { d: 'M' + (ix + r) + ',' + (iy - r) + ' A' + (r * 1.4) + ',' + (r * 1.4) + ' 0 0 1 ' + (ix + r) + ',' + (iy + r), fill: 'none', stroke: ORG, 'stroke-width': 2 }, gg); }); lbl(gg, ix + 70, iy - 30, '?', LES, 'middle', 22); }
      if (c[4] === 'hand') { var AH = window.Atlas.hand(S('g', { transform: 'translate(' + (ix - 52) + ',' + (iy + 28) + ') scale(-.5,.5)' }, gg)); AH.fingers.forEach(function (f, q) { if (q) f.set(1); }); S('path', { d: 'M' + ix + ',' + (iy + 10) + ' l40,0 m-40,0 a10,10 0 1 1 0,0.1 M' + (ix + 30) + ',' + (iy + 10) + ' l0,8 m8,-8 l0,8', fill: 'none', stroke: '#c9ced6', 'stroke-width': 3 }, gg); lbl(gg, ix + 70, iy - 20, '?', LES, 'middle', 22); }
      blk(gg, x + 16, 300, c[2], 13, 270);
      if (c[3].length) bul(gg, x + 16, 404, c[3], 12.5, 270, 4);
      els.push(gg);
    });
    seq.tick = function (t) { seqIn(els, t, 100, 700); };
  }

  /* ---------- 体象障碍 ---------- */
  function rBody() {
    var g = L.root;
    title('体象障碍（非优势侧顶叶）与左右顶叶分工（教材 p6、p66）');
    panel(20, 48, 470, 484, '体象障碍的五种表现', ORG);
    var fig = S('g', null, g), fx = 120, fy = 120;
    var PG = S('g', { transform: 'translate(' + fx + ',84) scale(.9)' }, fig), AF = window.Atlas.fig;   // 患者的左侧在画面右边
    window.Atlas.person(PG, { shirt: '#8fa2ba' });
    var lt = S('path', { d: AF.arm, fill: PUR, 'fill-opacity': .8, class: 'flat' }, PG), ll = S('path', { d: AF.leg, fill: PUR, 'fill-opacity': .8, class: 'flat' }, PG);
    var ghost = S('path', { d: AF.arm, transform: 'translate(25,-2)', fill: 'none', stroke: PUR, 'stroke-width': 1.6, 'stroke-dasharray': '4 3', opacity: 0, class: 'flat' }, PG);
    lbl(g, fx, fy + 290, '（右侧顶叶病变，左侧身体受累）', MUT, 'middle', 11.5, 600);
    var rows = [['偏侧忽视', '对病变对侧的空间和物体不注意、不关心'], ['病觉缺失', '否认对侧肢体偏瘫，出示瘫肢仍否认'], ['手指失认', '不能辨别自己双手手指及其名称'], ['自体认识不能', '否认对侧肢体存在，或认为不是自己的'], ['幻肢现象', '认为肢体已不存在，或多出一个或数个']];
    var els = [];
    rows.forEach(function (r, i) { var gg = G(g), y = 84 + i * 86; card(gg, 220, y, 254, 78); lbl(gg, 234, y + 26, r[0], ORG, 'start', 14.5); blk(gg, 234, y + 50, r[1], 12.5, 232); els.push(gg); });
    panel(506, 48, 434, 484, '优势侧与非优势侧顶叶', MUT);
    var c1 = G(g);
    card(c1, 520, 82, 406, 196, { stroke: BLUE });
    lbl(c1, 534, 108, '优势侧（多为左侧）', BLUE, 'start', 15);
    bul(c1, 534, 136, ['角回：Gerstmann 综合征（失算、手指失认、左右失认、失写），角回也是阅读中枢', '缘上回：运用中枢，病变致双侧失用', '顶叶：观念运动性失用'], 12.5, 380, 5);
    var c2 = G(g);
    card(c2, 520, 290, 406, 168, { stroke: ORG });
    lbl(c2, 534, 316, '非优势侧（多为右侧）', ORG, 'start', 15);
    bul(c2, 534, 344, ['体象障碍：偏侧忽视、病觉缺失、自体认识不能、幻肢', '结构性失用、穿衣失用'], 12.5, 380, 5);
    var c3 = G(g);
    blk(c3, 522, 486, '记法：优势侧管“符号与指令”，非优势侧管“空间与自身”。', 13, 404, MUT, 700);
    seq.tick = function (t) {
      var a = (Math.sin(t / 400) + 1) / 2; lt.setAttribute('opacity', (.35 + .4 * a).toFixed(2)); ll.setAttribute('opacity', (.35 + .4 * a).toFixed(2)); ghost.setAttribute('opacity', t > 2400 ? (.3 + .5 * a).toFixed(2) : 0);
      seqIn(els, t, 100, 450); seqIn([c1, c2, c3], t, 2400, 600);
    };
  }

  /* ---------- 右侧要点 ---------- */
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ref(ch, p) { return '<p>教材：《神经病学》第 9 版 ' + ch + '，p' + p + '（PDF p' + (p + 25) + '）</p>'; }
  var HTML = {
    frontal: '<h2>额叶损害</h2><p class="en">第二章 · 大脑半球 · 额叶</p>' + ul(['<b>额极</b>：精神障碍为主，记忆力和注意力减退，表情淡漠，反应迟钝，缺乏始动性和内省力，可有欣快或易怒', '<b>中央前回</b>：刺激性病变 → 对侧上、下肢或面部抽搐（<b>Jackson 癫痫</b>）或继发全身发作；破坏性病变多引起单瘫；上部受损 → 对侧下肢瘫，下部受损 → 对侧面、舌或上肢瘫；严重广泛者对侧偏瘫', '<b>额上回后部</b>：对侧上肢强握反射和摸索反射', '<b>额中回后部</b>：刺激性 → 双眼向病灶对侧凝视；破坏性 → 双眼向病灶侧凝视；更后部 → 书写不能', '<b>优势侧额下回后部</b>：运动性失语', '<b>内侧面</b>：旁中央小叶 → 对侧膝以下瘫；矢状窦旁脑膜瘤压迫两侧下肢运动区 → 双下肢瘫伴尿便障碍（膝以下重、膝以上无瘫，可与脊髓病变鉴别）', '<b>底面</b>：额叶眶面损害 → 饮食过量、多尿、高热、出汗等；额叶底面肿瘤 → 同侧嗅觉缺失和视神经萎缩、对侧视乳头水肿（<b>Foster-Kennedy 综合征</b>）']) + ref('第二章第一节 大脑半球', 5),
    parietal: '<h2>顶叶损害</h2><p class="en">主要表现为皮质性感觉障碍、失用和失认</p>' + ul(['<b>中央后回和顶上小叶</b>：破坏性 → 病灶对侧肢体复合性感觉障碍（实体觉、位置觉、两点辨别觉、皮肤定位觉减退或缺失）；刺激性 → 对侧部分性感觉性癫痫，扩散至运动区可致部分性运动性发作或全身抽搐', '<b>体象障碍</b>：顶叶病变可产生，详见第三章', '<b>Gerstmann 综合征</b>：<b>优势侧角回</b>损害，计算不能（失算症）、手指失认、左右辨别不能（左右失认症）、书写不能（失写症），有时伴失读', '<b>失用症</b>：优势侧缘上回是运用功能的皮质代表区，纤维至同侧中央前回，再经胼胝体至对侧中央前回，所以优势侧缘上回病变可产生<b>双侧失用</b>', '功能分区：中央后回为深浅感觉中枢（倒人状）；顶上小叶为触觉和实体觉中枢；优势侧缘上回为运用中枢；角回为视觉性语言中枢（阅读中枢）']) + ref('第二章第一节 大脑半球', 6),
    temporal: '<h2>颞叶损害</h2><p class="en">主要是听觉、语言、记忆及精神活动障碍</p>' + ul(['<b>优势侧颞上回后部（Wernicke 区）</b>：感觉性失语，能听见声音但不理解含义', '<b>优势侧颞中回后部</b>：命名性失语，能说出物品用途但说不出名称，告诉后能复述但很快忘掉', '<b>钩回</b>：幻嗅和幻味，舔唇、咀嚼动作，称“钩回发作”', '<b>海马</b>：癫痫（错觉、幻觉、自动症、似曾相识感、情感异常、精神异常、内脏症状和抽搐），严重的近记忆障碍', '优势侧颞叶广泛病变或双侧颞叶病变：人格改变、情绪异常、记忆障碍、精神迟钝、表情淡漠', '颞叶深部视辐射和视束受损：<b>双眼对侧视野的同向上象限盲</b>']) + ref('第二章第一节 大脑半球', 6),
    occipital: '<h2>枕叶损害</h2><p class="en">主要引起视觉障碍</p>' + ul(['刺激性病变：闪光、暗影、色彩等幻视', '<b>双侧视觉中枢</b>病变：皮质盲，全盲，视物不见，但<b>对光反射存在</b>', '<b>一侧视中枢</b>病变：对侧视野同向性偏盲，中心视野不受影响，称<b>黄斑回避</b>', '距状裂以下<b>舌回</b> → 对侧同向性<b>上象限盲</b>；距状裂以上<b>楔回</b> → 对侧同向性<b>下象限盲</b>', '优势侧纹状区周围：<b>视觉失认</b>，对图形、面容或颜色失去辨别能力，借助触觉才能辨认', '顶枕颞交界区：视物变形（变大、变小、歪斜、颜色改变），有时是癫痫先兆']) + ref('第二章第一节 大脑半球', 7),
    apraxia: '<h2>失用</h2><p class="en">apraxia：意识清楚、语言理解及运动功能正常，却丧失完成有目的的复杂活动的能力</p>' + ul(['<b>观念性失用</b>：常由<b>双侧大脑半球</b>受累引起；对复杂精细动作失去正确概念，动作次序混乱、目的错误（如冲糖水直接向糖中倒水）；<b>模仿一般无障碍</b>；常见于中毒、脑小血管病、帕金森综合征', '<b>观念运动性失用</b>：病变多在<b>优势半球顶叶</b>；自然状态下能完成、能口述过程，但<b>不能按指令完成</b>（命其张口不能，给苹果则会张嘴去咬）', '<b>肢体运动性失用</b>：病变多在<b>双侧或对侧皮质运动区</b>；上肢远端失去执行精细熟练动作的能力，自发动作、执行口令和模仿均受影响（不能弹琴、书写、编织）', '<b>结构性失用</b>：病变多在<b>非优势半球顶叶或顶枕联合区</b>；空间分析和动作概念化障碍，绘制或制作有空间位置关系的图像或模型困难', '<b>穿衣失用</b>：病变在<b>非优势半球顶叶</b>；穿衣上下、正反、前后颠倒，扣错纽扣，双下肢穿入同一条裤腿']) + ref('第三章第二节 认知障碍', 65),
    agnosia: '<h2>失认</h2><p class="en">agnosia：无视觉、听觉和躯体感觉障碍，意识正常，却不能辨认以往熟悉的事物</p>' + ul(['<b>视觉失认</b>：病变多在<b>枕叶</b>；看得清但不能识别、描述和命名，通过其他感觉途径可认出；包括物体失认、面容失认、颜色失认', '<b>听觉失认</b>：病变多在<b>双侧颞上回中部</b>及其听觉联络纤维；听力正常但不能辨认熟悉的声音', '<b>触觉失认</b>：病变多在<b>双侧顶叶角回及缘上回</b>；即实体觉缺失，初级触觉和位置觉正常，闭眼不能触摸辨别熟悉的物品，睁眼看到或听到声音就能识别；患者少有主诉']) + ref('第三章第二节 认知障碍', 66),
    body: '<h2>体象障碍</h2><p class="en">病变多位于非优势半球顶叶</p>' + ul(['基本感知功能正常，但对自身躯体的存在、空间位置及各部位之间的关系失去辨别能力', '<b>偏侧忽视</b>：对病变对侧的空间和物体不注意、不关心', '<b>病觉缺失</b>：对对侧肢体偏瘫全然否认，出示偏瘫肢体仍否认', '<b>手指失认</b>：不能辨别自己双手手指和名称', '<b>自体认识不能</b>：否认对侧肢体存在，或认为不是自己的', '<b>幻肢现象</b>：认为肢体已不复存在，或多出一个或数个']) + '<h3>左右顶叶对照</h3>' + ul(['优势侧：角回 → Gerstmann 综合征；缘上回 → 双侧失用；顶叶 → 观念运动性失用', '非优势侧：体象障碍、结构性失用、穿衣失用']) + ref('第三章第二节 认知障碍', 66) + ref('第二章第一节 大脑半球', 6)
  };
  var TABLE = '<h2>脑叶损害速查</h2><div class="tw"><table><tr><th>部位</th><th>典型表现</th></tr>' +
    '<tr><td>额极</td><td>精神障碍、淡漠、缺乏始动性</td></tr><tr><td>中央前回</td><td>Jackson 癫痫；单瘫</td></tr><tr><td>额上回后部</td><td>对侧强握、摸索反射</td></tr><tr><td>额中回后部</td><td>凝视：刺激向对侧，破坏向病灶侧；书写不能</td></tr><tr><td>优势侧额下回后部</td><td>运动性失语</td></tr><tr><td>旁中央小叶</td><td>对侧膝以下瘫；双侧 → 双下肢瘫伴尿便障碍</td></tr><tr><td>额叶底面</td><td>Foster-Kennedy 综合征</td></tr>' +
    '<tr><td>中央后回</td><td>对侧复合性感觉障碍</td></tr><tr><td>优势侧角回</td><td>Gerstmann 综合征</td></tr><tr><td>优势侧缘上回</td><td>双侧失用</td></tr><tr><td>非优势侧顶叶</td><td>体象障碍、结构性失用、穿衣失用</td></tr>' +
    '<tr><td>优势侧颞上回后部</td><td>感觉性失语</td></tr><tr><td>优势侧颞中回后部</td><td>命名性失语</td></tr><tr><td>钩回</td><td>幻嗅幻味（钩回发作）</td></tr><tr><td>海马</td><td>癫痫、近记忆障碍</td></tr><tr><td>颞叶视辐射</td><td>对侧同向上象限盲</td></tr>' +
    '<tr><td>双侧枕叶视中枢</td><td>皮质盲，对光反射存在</td></tr><tr><td>一侧枕叶</td><td>对侧同向偏盲，黄斑回避</td></tr><tr><td>舌回 / 楔回</td><td>上象限盲 / 下象限盲</td></tr></table></div>';
  var QUIZ = [
    { q: '额中回后部破坏性病变时，双眼', o: ['向病灶对侧凝视', '向病灶侧凝视', '向上凝视麻痹', '内斜视', '无改变'], a: 1, why: '刺激性病变向对侧，破坏性病变向病灶侧凝视。', id: 'frontal' },
    { q: '额叶底面肿瘤出现同侧嗅觉缺失、视神经萎缩和对侧视乳头水肿，称为', o: ['Gerstmann 综合征', 'Foster-Kennedy 综合征', 'Horner 综合征', 'Weber 综合征', 'Parinaud 综合征'], a: 1, why: '额叶底面肿瘤：福-肯综合征。', id: 'frontal' },
    { q: '旁中央小叶病变引起', o: ['对侧上肢瘫', '对侧面舌瘫', '对侧膝以下瘫', '同侧偏瘫', '双眼凝视'], a: 2, why: '旁中央小叶病变可使对侧膝以下瘫痪。', id: 'frontal' },
    { q: 'Gerstmann 综合征的病变部位是', o: ['优势侧缘上回', '优势侧角回', '非优势侧顶叶', '优势侧额下回后部', '颞上回后部'], a: 1, why: 'Gerstmann 综合征为优势侧角回损害。', id: 'parietal' },
    { q: '以下不属于 Gerstmann 综合征的是', o: ['计算不能', '手指失认', '左右辨别不能', '书写不能', '病觉缺失'], a: 4, why: '病觉缺失属于体象障碍（非优势侧顶叶）。', id: 'parietal' },
    { q: '能说出物品用途但说不出名称，病变在', o: ['优势侧额下回后部', '优势侧颞上回后部', '优势侧颞中回后部', '优势侧角回', '弓状纤维'], a: 2, why: '命名性失语：优势半球颞中回后部。', id: 'temporal' },
    { q: '颞叶深部视辐射受损出现', o: ['对侧同向下象限盲', '对侧同向上象限盲', '双颞侧偏盲', '皮质盲', '单眼全盲'], a: 1, why: '颞叶视辐射受损 → 双眼对侧同向上象限盲。', id: 'temporal' },
    { q: '双侧枕叶视中枢病变（皮质盲）的特点是', o: ['对光反射消失', '对光反射存在', '视乳头水肿', '只有上象限盲', '视力正常'], a: 1, why: '皮质盲：全盲，但对光反射存在。', id: 'occipital' },
    { q: '一侧枕叶视中枢病变出现对侧同向偏盲，中心视野保留，称为', o: ['黄斑分裂', '黄斑回避', '管状视野', '象限盲', '偏侧忽视'], a: 1, why: '黄斑回避：一侧视中枢病变，中心视野不受影响。', id: 'occipital' },
    { q: '患者能自然地张嘴咬苹果，但让他张口却做不到，属于', o: ['观念性失用', '观念运动性失用', '肢体运动性失用', '结构性失用', '穿衣失用'], a: 1, why: '观念运动性失用：不能按指令完成动作，病变多在优势半球顶叶。', id: 'apraxia' },
    { q: '结构性失用的病变多位于', o: ['优势侧额叶', '优势侧顶叶', '非优势侧顶叶或顶枕联合区', '双侧颞叶', '小脑'], a: 2, why: '结构性失用：非优势半球顶叶或顶枕联合区。', id: 'apraxia' },
    { q: '闭眼摸不出手中的钥匙，睁眼一看就认得，初级触觉正常，病变在', o: ['枕叶', '双侧颞上回中部', '双侧顶叶角回及缘上回', '中央前回', '额极'], a: 2, why: '触觉失认（实体觉缺失）：双侧顶叶角回及缘上回。', id: 'agnosia' },
    { q: '体象障碍的病变多位于', o: ['优势侧顶叶', '非优势侧顶叶', '优势侧颞叶', '枕叶', '额极'], a: 1, why: '体象障碍病变多位于非优势半球顶叶。', id: 'body' },
    { q: '否认自己左侧肢体偏瘫，属于', o: ['偏侧忽视', '病觉缺失', '自体认识不能', '幻肢现象', '手指失认'], a: 1, why: '病觉缺失：对偏瘫全然否认。', id: 'body' }
  ];

  Sh.mount({
    title: '脑叶损害、失用与失认图解',
    sub: '第二、三章：额叶、顶叶、颞叶、枕叶各部位损害的表现，五种失用、三种失认与体象障碍，优势侧与非优势侧顶叶的分工',
    items: ITEMS, defaultId: 'frontal', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var mk = S('marker', { id: 'tA', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:context-stroke' }, mk);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '速查表'
  });
})();
