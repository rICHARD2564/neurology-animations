(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'path', name: '锥体束：随意运动的命令线', short: '锥体束全程', group: '通路', cap: '中央前回 → 内囊后肢 → 大脑脚 → 脑桥基底 → 延髓锥体交叉 → 皮质脊髓侧束 → 前角 → 周围神经 → 肌肉', tourMs: 11000 },
    { id: 'homunculus', name: '中央前回倒人状排列：MCA 与 ACA', short: '倒人状排列', group: '通路', cap: '外侧面（大脑中动脉）管面、手、上肢；内侧面旁中央小叶（大脑前动脉）管下肢、足和膀胱括约肌', tourMs: 12000 },
    { id: 'umn', name: '上运动神经元瘫 vs 下运动神经元瘫', short: '上瘫 vs 下瘫', group: '上下运动神经元', cap: '上损失控：刹车断了，硬、亢、病理征阳性；下损失联：电线断了，软、弱、萎缩', tourMs: 12824 },
    { id: 'levels', name: '病灶在哪一层：瘫痪的分布', short: '瘫痪类型定位', group: '上下运动神经元', cap: '单瘫 → 皮质；偏瘫 → 内囊；交叉瘫 → 脑干；四肢瘫、截瘫 → 脊髓；四肢远端软瘫 → 周围神经', tourMs: 15000 },
    { id: 'shock', name: '脊髓休克：急性期的软瘫陷阱', short: '脊髓休克', group: '上下运动神经元', cap: '急性严重上运动神经元损害：先软瘫、反射消失（2–4 周），再转为硬瘫、反射亢进', tourMs: 10000 },
    { id: 'power', name: '肌力分级：0–5 级', short: '肌力分级', group: '查体', cap: '0 不动、1 收缩、2 平移、3 抗重力、4 抗部分阻力、5 正常', tourMs: 13760 },
    { id: 'tone', name: '肌张力增高：折刀样、铅管样、齿轮样', short: '肌张力', group: '查体', cap: '痉挛（锥体束）：速度依赖、先紧后松；强直（锥体外系）：屈伸肌均匀增高，叠加震颤成齿轮样', tourMs: 11000 },
    { id: 'reflex', name: '反射与节段定位', short: '反射节段', group: '查体', cap: '肱二头肌 C5–6、肱三头肌 C6–7、膝 L2–4、踝 S1–2；腹壁 T7–12、提睾 L1–2', tourMs: 12000 },
    { id: 'babinski', name: '病理征：Babinski 征及等位征', short: '病理征', group: '查体', cap: '划足底外侧 → 拇趾背伸、余趾扇形展开；Chaddock、Oppenheim、Gordon；上肢 Hoffmann 征', tourMs: 13500 }
  ];
  var QUIZ = [
    { q: '上运动神经元瘫痪的特点不包括', o: ['肌张力增高', '腱反射亢进', '病理征阳性', '早期即出现明显肌萎缩', '瘫痪以整个肢体为主'], a: 3, why: '早期明显肌萎缩、肌束颤动属下运动神经元瘫；上运动神经元瘫晚期只有轻度废用性萎缩。', id: 'umn' },
    { q: '皮质脊髓束的大部分纤维在何处交叉', o: ['中脑大脑脚', '脑桥基底部', '延髓下端（锥体交叉）', '脊髓白质前连合', '内囊膝部'], a: 2, why: '锥体交叉位于延髓下端，交叉后成为对侧皮质脊髓侧束；少部分不交叉，为皮质脊髓前束。', id: 'path' },
    { q: '内囊病变最典型的表现是', o: ['交叉性瘫痪', '对侧偏瘫、偏身感觉障碍、同向偏盲', '对侧单瘫伴 Jackson 癫痫', '四肢瘫', '双下肢截瘫'], a: 1, why: '内囊纤维密集，皮质脊髓束、丘脑皮质束和视辐射同时受累，出现“三偏”。', id: 'levels' },
    { q: '左侧周围性面瘫 + 右侧上下肢中枢性瘫，病灶最可能在', o: ['左侧内囊', '右侧内囊', '左侧脑桥', '右侧脑桥', '左侧大脑皮质'], a: 2, why: '交叉性瘫痪定位脑干，病灶在脑神经瘫痪的一侧（左侧脑桥，Millard-Gubler 综合征）。', id: 'levels' },
    { q: '双上肢弛缓性瘫痪、双下肢痉挛性瘫痪，病变部位在', o: ['高颈髓', '颈膨大', '胸髓', '腰膨大', '马尾'], a: 1, why: '颈膨大内有支配上肢的前角细胞（下运动神经元），又有下行到下肢的皮质脊髓束（上运动神经元）。', id: 'levels' },
    { q: '急性脊髓炎第 3 天，双下肢软瘫、腱反射消失、病理征阴性，正确的理解是', o: ['合并周围神经病', '脊髓休克期', '病变在腰膨大', '病变在马尾', '肌源性损害'], a: 1, why: '急性严重脊髓损害早期出现脊髓休克，一般持续 2–4 周，之后转为痉挛性瘫痪。', id: 'shock' },
    { q: '肢体能在床面上水平移动，但不能抬离床面，肌力为', o: ['0 级', '1 级', '2 级', '3 级', '4 级'], a: 2, why: '0 不动、1 收缩、2 平移、3 抗重力、4 抗部分阻力、5 正常。', id: 'power' },
    { q: '能抬离床面但不能对抗阻力，肌力为', o: ['1 级', '2 级', '3 级', '4 级', '5 级'], a: 2, why: '3 级能抗重力、不能抗阻力；4 级能抗部分阻力。', id: 'power' },
    { q: '被动伸肘时开始阻力大、随后突然减小，称为', o: ['铅管样强直', '齿轮样强直', '折刀样肌张力增高', '肌张力减低', '去皮质强直'], a: 2, why: '折刀样（痉挛性）肌张力增高见于锥体束损害，有速度依赖性。', id: 'tone' },
    { q: '帕金森病患者的肌张力增高特点是', o: ['折刀样', '铅管样或齿轮样强直', '只有伸肌增高', '速度越快阻力越大', '肌张力减低'], a: 1, why: '锥体外系病变：屈肌和伸肌张力均匀增高（铅管样）；合并静止性震颤为齿轮样。', id: 'tone' },
    { q: '膝反射的反射中枢位于', o: ['C5–6', 'C6–7', 'T11–12', 'L2–4', 'S1–2'], a: 3, why: '膝反射经股神经，L2–4；踝反射经胫神经，S1–2。', id: 'reflex' },
    { q: '上运动神经元损害时，腹壁反射通常', o: ['亢进', '减弱或消失', '正常', '出现阵挛', '变为病理征'], a: 1, why: '锥体束损害：腱反射亢进，而腹壁、提睾等浅反射减弱或消失。', id: 'reflex' },
    { q: '大脑前动脉闭塞最典型的瘫痪特点是', o: ['对侧面、上肢瘫重于下肢', '对侧下肢瘫重于上肢，可伴尿失禁', '交叉性瘫痪', '双下肢截瘫', '同侧偏瘫'], a: 1, why: '下肢、足和膀胱括约肌的代表区在内侧面旁中央小叶，由大脑前动脉供血。', id: 'homunculus' },
    { q: 'Babinski 征阳性的表现是', o: ['足趾跖屈', '拇趾背伸，其余四趾扇形展开', '踝阵挛', '髌阵挛', '足内翻'], a: 1, why: '用钝针沿足底外侧缘由后向前划至小趾根部再转向内侧。', id: 'babinski' },
    { q: '下列哪项属于上肢的病理反射', o: ['Kernig 征', 'Hoffmann 征', 'Brudzinski 征', 'Lasègue 征', 'Romberg 征'], a: 1, why: 'Hoffmann 征提示锥体束损害；Kernig、Brudzinski 为脑膜刺激征，Lasègue 为神经根刺激征。', id: 'babinski' }
  ];
  var L = {}, seq = null;
  var R = { path: rPath, homunculus: rHom, umn: rUmn, levels: rLevels, shock: rShock, power: rPower, tone: rTone, reflex: rReflex, babinski: rBab };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function drawOn(p) { var len = p.getTotalLength(); p.setAttribute('stroke-dasharray', len + ' ' + len); p.setAttribute('stroke-dashoffset', len); return len; }
  function nearLen(p, x, y) { var len = p.getTotalLength(), best = 0, bd = 1e9; for (var l = 0; l <= len; l += 2) { var q = p.getPointAtLength(l), d = (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y); if (d < bd) { bd = d; best = l; } } return best; }
  function num(g, x, y, n, c, r) { var G = S('g', null, g); S('circle', { cx: x, cy: y, r: r || 11, fill: c || 'var(--acc)' }, G); T(G, x, y + 4.5, String(n), { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-w t-b' }); return G; }
  function tw(s, size) { var n = 0; for (var i = 0; i < s.length; i++) n += /[\x00-\xff]/.test(s[i]) ? 0.56 : 1; return n * size; }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }

  /* ---------- 锥体束全程 ---------- */
  function rPath() {
    var g = L.root;
    title('锥体束：一条随意运动的命令从皮质传到肌肉');
    var B = S('g', null, g);
    S('path', { d: 'M330,62 C268,54 202,68 188,126 C178,170 198,212 248,226 C278,234 300,228 314,238 L346,238 C360,228 382,234 412,226 C462,212 482,170 472,126 C458,68 392,54 330,62 Z', class: 'brain' }, B);
    S('path', { d: 'M330,64 L330,128', class: 'fis' }, B);
    S('path', { d: 'M318,128 C304,132 298,148 304,158 C312,154 318,146 322,136 Z', class: 'vent' }, B);
    S('path', { d: 'M342,128 C356,132 362,148 356,158 C348,154 342,146 338,136 Z', class: 'vent' }, B);
    S('ellipse', { cx: 312, cy: 192, rx: 15, ry: 22, class: 'nuc' }, B);
    S('ellipse', { cx: 348, cy: 192, rx: 15, ry: 22, class: 'nuc' }, B);
    S('path', { d: 'M262,152 C244,170 246,202 266,212 C276,194 278,170 262,152 Z', class: 'nuc' }, B);
    S('path', { d: 'M398,152 C416,170 414,202 394,212 C384,194 382,170 398,152 Z', class: 'nuc' }, B);
    S('path', { d: 'M384,134 L398,140 L374,232 L360,228 Z', class: 'capb' }, B);
    T(B, 312, 196, '丘脑', { 'font-size': 11, 'text-anchor': 'middle', class: 'halo' });
    T(B, 440, 186, '豆状核', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' });
    T(B, 420, 132, '内囊', { 'font-size': 11.5, class: 't-b halo', fill: 'var(--mot)' });
    T(B, 206, 84, '右', { 'font-size': 12, class: 't-mut' }); T(B, 446, 84, '左', { 'font-size': 12, class: 't-mut' });
    S('path', { d: 'M304,238 L356,238 C360,256 362,268 358,280 L302,280 C298,268 300,256 304,238 Z', class: 'stem' }, B);
    S('path', { d: 'M302,280 L358,280 C382,292 386,322 362,338 L298,338 C274,322 278,292 302,280 Z', class: 'stem' }, B);
    S('path', { d: 'M298,338 L362,338 C360,360 354,380 346,398 L314,398 C306,380 300,360 298,338 Z', class: 'stem' }, B);
    S('path', { d: 'M314,398 L346,398 L346,532 L314,532 Z', class: 'stem' }, B);
    S('ellipse', { cx: 326, cy: 492, rx: 7, ry: 11, class: 'gmf' }, B);
    [['中脑', 296, 263], ['脑桥', 272, 313], ['延髓', 294, 370], ['颈髓', 308, 452]].forEach(function (r) { T(B, r[1], r[2], r[0], { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' }); });
    // 上肢
    var E = { x: 140, y: 470 }, A = S('g', null, g);
    S('line', { x1: 240, y1: 430, x2: E.x, y2: E.y, class: 'limbE', 'stroke-width': 28 }, A);
    S('line', { x1: 240, y1: 430, x2: E.x, y2: E.y, class: 'limb', 'stroke-width': 25 }, A);
    var fore = S('g', null, A);
    S('line', { x1: E.x, y1: E.y, x2: E.x + 84, y2: E.y, class: 'limbE', 'stroke-width': 24 }, fore);
    S('line', { x1: E.x, y1: E.y, x2: E.x + 84, y2: E.y, class: 'limb', 'stroke-width': 21 }, fore);
    S('circle', { cx: E.x + 92, cy: E.y, r: 12, class: 'skin' }, fore);
    var bic = S('ellipse', { cx: 190, cy: 441, rx: 34, ry: 9, class: 'mus', transform: 'rotate(-21.8 190 441)' }, A);
    S('circle', { cx: 240, cy: 430, r: 17, class: 'skin' }, A);
    // 通路
    var dU = 'M440,88 C428,108 404,126 390,144 C382,170 374,198 366,226 C360,240 352,250 350,262 L348,330 C347,352 345,370 342,388 C338,400 326,404 320,414 L320,486';
    var dL = 'M326,492 C312,500 292,504 270,500 C240,494 216,478 198,460';
    S('path', { d: 'M342,392 C341,410 340,440 338,476', class: 'tr-a' }, g);
    T(g, 350, 446, '少部分不交叉：', { 'font-size': 11.5, class: 't-mut' });
    T(g, 352, 462, '皮质脊髓前束', { 'font-size': 11.5, class: 't-mut' });
    var pU = S('path', { d: dU, class: 'tr-u0' }, g), pU1 = S('path', { d: dU, class: 'tr-u' }, g);
    var pL = S('path', { d: dL, class: 'tr-l0' }, g), pL1 = S('path', { d: dL, class: 'tr-l' }, g);
    var lu = drawOn(pU1), ll = drawOn(pL1);
    S('circle', { cx: 326, cy: 492, r: 5.5, fill: 'var(--org)', stroke: 'var(--pan)', 'stroke-width': 1.5 }, g);
    var STP = [[440, 88], [371, 205], [350, 262], [348, 312], [331, 403], [326, 492], [198, 460]];
    var MKP = [[440, 88], [371, 205], [350, 262], [348, 312], [331, 403], [362, 500], [206, 424]];
    var stl = STP.map(function (p, i) { return i < 5 ? nearLen(pU, p[0], p[1]) : lu + nearLen(pL, p[0], p[1]); });
    MKP.forEach(function (p, i) {
      if (i >= 5) S('line', { x1: STP[i][0], y1: STP[i][1], x2: p[0], y2: p[1], class: 'lead' }, g);
      num(g, p[0], p[1], i + 1, i < 5 ? 'var(--mot)' : 'var(--org)', 10);
    });
    var dot = S('g', null, g);
    S('circle', { r: 13, fill: 'var(--mot)', opacity: .28 }, dot);
    var dc = S('circle', { r: 6.5, fill: '#fff', stroke: 'var(--mot)', 'stroke-width': 2.5 }, dot);
    // 右侧站点说明
    var RW = [['中央前回', '上运动神经元胞体（Betz 细胞），倒人状排列'], ['放射冠 → 内囊后肢', '后肢前部走皮质脊髓束；膝部走皮质脑干束'], ['中脑大脑脚', '位于大脑脚中间 3/5'], ['脑桥基底部', '被横行纤维分隔成许多小束'], ['延髓锥体 → 锥体交叉', '大部分交叉到对侧，下行为皮质脊髓侧束；少部分不交叉，为皮质脊髓前束'], ['脊髓前角 α 运动神经元', '下运动神经元：反射弧的传出端，“最后公路”'], ['前根 → 周围神经 → 运动终板', '肌肉收缩，完成随意运动']];
    var hl = S('rect', { x: 498, y: 0, width: 446, height: 56, rx: 9, class: 'rowhl', opacity: 0 }, g);
    var rows = RW.map(function (r, i) {
      var y = 72 + i * 62, G = S('g', { opacity: .45 }, g);
      num(G, 516, y - 5, i + 1, i < 5 ? 'var(--mot)' : 'var(--org)');
      T(G, 536, y, r[0], { 'font-size': 15, class: 't-b' });
      Sh.block(G, 536, y + 20, r[1], { size: 13, width: 396, attrs: { class: 't-mut' } });
      return G;
    });
    T(g, 516, 494, '红 ①–⑤ 上运动神经元　橙 ⑥–⑦ 下运动神经元', { 'font-size': 13, class: 't-b' });
    Sh.block(g, 516, 513, '皮质脑干束：多数脑神经运动核受双侧支配，面神经核下部和舌下神经核只受对侧支配', { size: 12, width: 430, lh: 16, attrs: { class: 't-mut' } });
    var last = -2;
    seq.tick = function (t) {
      var P = 9000, u = t % P, tot = lu + ll, s;
      if (u < 4600) s = lu * (u / 4600); else if (u < 5400) s = lu + ll * ((u - 4600) / 800); else s = tot;
      var op = u > 7800 ? Math.max(0, 1 - (u - 7800) / 600) : 1;
      pU1.setAttribute('stroke-dashoffset', Math.max(0, lu - s).toFixed(1));
      pL1.setAttribute('stroke-dashoffset', Math.max(0, ll - Math.max(0, s - lu)).toFixed(1));
      pU1.setAttribute('opacity', op); pL1.setAttribute('opacity', op);
      var q = s <= lu ? pU.getPointAtLength(s) : pL.getPointAtLength(Math.min(ll, s - lu));
      dot.setAttribute('transform', 'translate(' + q.x.toFixed(1) + ',' + q.y.toFixed(1) + ')');
      dot.setAttribute('opacity', u < 5600 ? 1 : 0);
      dc.setAttribute('stroke', s <= lu ? 'var(--mot)' : 'var(--org)');
      var fl = u < 5400 ? 0 : u < 6200 ? ease((u - 5400) / 800) : u < 7800 ? 1 : u < 8600 ? 1 - ease((u - 7800) / 800) : 0;
      fore.setAttribute('transform', 'rotate(' + (160 + 90 * fl).toFixed(1) + ' ' + E.x + ' ' + E.y + ')');
      bic.setAttribute('ry', (9 + 6 * fl).toFixed(1));
      var act = -1; stl.forEach(function (l0, i) { if (s >= l0 - 3) act = i; });
      if (u > 8600) act = -1;
      if (act !== last) {
        last = act;
        rows.forEach(function (r, i) { r.setAttribute('opacity', i === act ? 1 : i < act ? .85 : .45); });
        if (act >= 0) { hl.setAttribute('y', 72 + act * 62 - 22); hl.setAttribute('opacity', 1); } else hl.setAttribute('opacity', 0);
      }
    };
  }

  /* ---------- 倒人状排列 ---------- */
  function rHom() {
    var g = L.root;
    title('中央前回：身体“倒立”排列，内侧面和外侧面分属两条动脉');
    var H = S('g', { transform: 'translate(0,44)' }, g);
    S('path', { d: 'M146,300 L146,200 C146,120 180,56 270,52 C360,50 440,110 448,200 C452,260 444,300 430,312 C450,330 456,380 430,410 C400,440 330,436 300,410 C290,400 270,390 250,384 L180,370 C160,360 146,340 146,300 Z', class: 'hemi' }, H);
    S('path', { d: 'M430,312 C404,318 372,322 340,332', class: 'fis' }, H);
    S('path', { d: 'M150,236 C186,216 234,214 266,228', fill: 'none', stroke: 'var(--gm)', 'stroke-width': 9, 'stroke-linecap': 'round' }, H);
    S('path', { d: 'M174,250 C204,240 236,240 256,250 C236,262 198,262 174,250 Z', class: 'vent' }, H);
    T(H, 136, 404, '内侧面', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    T(H, 462, 336, '外侧裂', { 'font-size': 12, class: 't-mut' });
    T(H, 210, 232, '胼胝体', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' });
    var A = [[156, 262], [154, 210], [156, 160], [166, 114], [194, 80], [244, 62], [300, 62], [350, 78], [392, 108], [420, 148], [436, 196], [440, 246], [432, 292]];
    var arc = S('path', { d: Sh.smooth(A, false), fill: 'none', stroke: 'none' }, H), len = arc.getTotalLength();
    var PARTS = [[0, .06, '会阴、膀胱', 'a'], [.06, .15, '足、趾', 'a'], [.15, .24, '小腿', 'a'], [.24, .32, '膝、大腿', 'a'], [.32, .44, '躯干、髋', 'a'], [.44, .57, '肩、上肢', 'm'], [.57, .65, '腕、手', 'm'], [.65, .74, '手指、拇指', 'm'], [.74, .79, '颈、眼', 'm'], [.79, .87, '面', 'm'], [.87, .93, '唇', 'm'], [.93, 1, '舌、咽', 'm']];
    var segs = PARTS.map(function (p, pi) {
      var d = '', l;
      for (l = p[0] * len; l <= p[1] * len + .5; l += 3) { var q = arc.getPointAtLength(Math.min(l, len)); d += (d ? 'L' : 'M') + q.x.toFixed(1) + ',' + q.y.toFixed(1); }
      var el = S('path', { d: d, class: 'seg', stroke: p[3] === 'a' ? 'var(--cn)' : 'var(--org)' }, H);
      var lm = (p[0] + p[1]) / 2 * len, a = arc.getPointAtLength(Math.max(0, lm - 3)), b = arc.getPointAtLength(Math.min(len, lm + 3)), m = arc.getPointAtLength(lm);
      var tx = b.x - a.x, ty = b.y - a.y, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl;
      if ((m.x - 300) * nx + (m.y - 230) * ny < 0) { nx = -nx; ny = -ny; }
      var off = Math.abs(nx) < .8 && pi % 2 ? 42 : 22, lx = m.x + nx * off, ly = m.y + ny * off + 4;
      var lab = T(H, lx, ly, p[2], { 'font-size': 12.5, 'text-anchor': nx < -.35 ? 'end' : nx > .35 ? 'start' : 'middle' });
      return { el: el, lab: lab, terr: p[3] };
    });
    // 分隔线
    PARTS.forEach(function (p) { if (!p[0]) return; var l = p[0] * len, a = arc.getPointAtLength(Math.max(0, l - 2)), b = arc.getPointAtLength(l + 2), m = arc.getPointAtLength(l); var tx = b.x - a.x, ty = b.y - a.y, tl = Math.hypot(tx, ty) || 1; S('line', { x1: m.x - ty / tl * 9, y1: m.y + tx / tl * 9, x2: m.x + ty / tl * 9, y2: m.y - tx / tl * 9, stroke: 'var(--pan)', 'stroke-width': 2 }, H); });
    // 图例
    S('rect', { x: 24, y: 488, width: 16, height: 12, rx: 3, fill: 'var(--cn)' }, g);
    T(g, 48, 499, '大脑前动脉（ACA）：内侧面 + 上缘 → 下肢、足、膀胱', { 'font-size': 13 });
    S('rect', { x: 24, y: 512, width: 16, height: 12, rx: 3, fill: 'var(--org)' }, g);
    T(g, 48, 523, '大脑中动脉（MCA）：外侧面 → 面、舌、手、上肢', { 'font-size': 13 });
    // 患者
    var b = Body.create(g, { x: 664, y: 56, s: .84 });
    var ttl = T(g, 766, 470, '', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    var l2 = T(g, 766, 494, '', { 'font-size': 13.5, 'text-anchor': 'middle' });
    var l3 = T(g, 766, 516, '', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-mut' });
    var inc = S('g', { opacity: 0 }, g);
    S('path', { d: 'M766,296 C760,306 758,312 762,316 C766,320 772,318 772,312 C772,308 770,304 766,296 Z', fill: '#4aa3df' }, inc);
    S('line', { x1: 774, y1: 308, x2: 880, y2: 300, class: 'lead' }, inc);
    T(inc, 884, 304, '尿失禁', { 'font-size': 13, class: 't-b', fill: '#4aa3df' });
    T(g, 766, 46, '左侧半球病变 → 右侧肢体', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.mode = -1;
    function apply(m) {
      segs.forEach(function (s) { var on = s.terr === (m ? 'a' : 'm'); Sh.fade(s.el, on ? 1 : .2, 400); Sh.fade(s.lab, on ? 1 : .35, 400); });
      b.reset();
      if (m === 0) {
        b.set('motor', ['faceLoR', 'armR'], .95); b.set('motor', ['legR'], .32); b.face('R', 'cent', true);
        ttl.textContent = '大脑中动脉（皮层支）闭塞'; ttl.setAttribute('fill', 'var(--org)');
        l2.textContent = '对侧面部、上肢瘫重，下肢轻'; l3.textContent = '优势半球受累 → 失语；偏身感觉障碍';
        Sh.fade(inc, 0, 300);
      } else {
        b.set('motor', ['legR', 'footR'], .95); b.set('motor', ['armR'], .28);
        ttl.textContent = '大脑前动脉闭塞'; ttl.setAttribute('fill', 'var(--cn)');
        l2.textContent = '对侧下肢瘫重，上肢轻（近端为主）'; l3.textContent = '尿失禁、精神症状、强握反射';
        Sh.fade(inc, 1, 400);
      }
    }
    seq.tick = function (t) { var m = Math.floor(t / 5500) % 2; if (m !== seq.mode) { seq.mode = m; apply(m); } };
  }

  /* ---------- 上瘫 vs 下瘫 ---------- */
  function butterfly(cx, cy) {
    return 'M' + (cx - 4) + ',' + (cy - 3) + ' C' + (cx - 8) + ',' + (cy - 12) + ' ' + (cx - 16) + ',' + (cy - 22) + ' ' + (cx - 12) + ',' + (cy - 24) + ' C' + (cx - 6) + ',' + (cy - 20) + ' ' + (cx - 2) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 6) +
      ' C' + (cx + 2) + ',' + (cy - 10) + ' ' + (cx + 6) + ',' + (cy - 20) + ' ' + (cx + 12) + ',' + (cy - 24) + ' C' + (cx + 16) + ',' + (cy - 22) + ' ' + (cx + 8) + ',' + (cy - 12) + ' ' + (cx + 4) + ',' + (cy - 3) +
      ' C' + (cx + 10) + ',' + (cy + 4) + ' ' + (cx + 20) + ',' + (cy + 10) + ' ' + (cx + 16) + ',' + (cy + 20) + ' C' + (cx + 8) + ',' + (cy + 22) + ' ' + (cx + 4) + ',' + (cy + 10) + ' ' + cx + ',' + (cy + 6) +
      ' C' + (cx - 4) + ',' + (cy + 10) + ' ' + (cx - 8) + ',' + (cy + 22) + ' ' + (cx - 16) + ',' + (cy + 20) + ' C' + (cx - 20) + ',' + (cy + 10) + ' ' + (cx - 10) + ',' + (cy + 4) + ' ' + (cx - 4) + ',' + (cy - 3) + ' Z';
  }
  function hammer(G, K) {
    var gp = { x: K.x + 72, y: K.y + 64 }, h = S('g', null, G);
    S('line', { x1: gp.x, y1: gp.y, x2: K.x + 30, y2: K.y + 24, stroke: '#7d8a90', 'stroke-width': 4, 'stroke-linecap': 'round' }, h);
    S('path', { d: 'M' + (K.x + 20.3) + ',' + (K.y + 34) + ' L' + (K.x + 39.7) + ',' + (K.y + 13.9) + ' L' + (K.x + 33.9) + ',' + (K.y + 8.4) + ' L' + (K.x + 14.5) + ',' + (K.y + 28.5) + ' Z', class: 'ham' }, h);
    S('ellipse', { cx: gp.x + 5, cy: gp.y + 5, rx: 11, ry: 9, class: 'hand' }, h);
    return { el: h, p: gp };
  }
  function hamAng(w) { return w < 250 ? 30 * (1 - w / 250) : w < 450 ? 0 : w < 900 ? 30 * ((w - 450) / 450) : 30; }
  function rUmn() {
    var g = L.root;
    var K = [
      { t: '正常', c: 'var(--ok)', s: '下行抑制像“刹车”，牵张反射适度', amp: 26, rows: [['肌张力', '正常'], ['腱反射', '正常'], ['病理征', '阴性'], ['肌萎缩', '无']] },
      { t: '上运动神经元损伤', c: 'var(--mot)', s: '刹车断了：脊髓反射被释放', amp: 50, rows: [['肌张力', '增高（折刀样）'], ['腱反射', '亢进，可有阵挛'], ['病理征', '阳性'], ['肌萎缩', '无（晚期废用性）']] },
      { t: '下运动神经元损伤', c: 'var(--org)', s: '反射弧的传出端断了：反射消失', amp: 0, rows: [['肌张力', '降低'], ['腱反射', '减弱或消失'], ['病理征', '阴性'], ['肌萎缩', '早期明显，有肌束颤动']] }
    ];
    seq.p = K.map(function (k, i) { return kneePanel(g, 20 + i * 310, 50, k, i); });
    seq.tick = function (t) { seq.p.forEach(function (f) { f(t); }); };
  }
  function kneePanel(g, x0, y0, k, kind) {
    var G = S('g', null, g);
    S('rect', { x: x0, y: y0, width: 300, height: 480, rx: 12, class: 'pc' }, G);
    T(G, x0 + 16, y0 + 28, k.t, { 'font-size': 16.5, class: 't-b', fill: k.c });
    T(G, x0 + 16, y0 + 50, k.s, { 'font-size': 12.5, class: 't-mut' });
    var C = { x: x0 + 214, y: y0 + 132 };
    S('circle', { cx: C.x, cy: C.y, r: 30, class: 'cordx' }, G);
    S('path', { d: butterfly(C.x, C.y), class: 'gmf' }, G);
    T(G, C.x, C.y + 48, '脊髓 L2–4', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var D = { x: C.x - 11, y: C.y - 17 }, V = { x: C.x - 13, y: C.y + 13 };
    var dsc = S('path', { d: 'M' + (C.x - 78) + ',' + (y0 + 68) + ' C' + (C.x - 56) + ',' + (y0 + 84) + ' ' + (C.x - 30) + ',' + (C.y - 6) + ' ' + (C.x - 17) + ',' + (C.y + 5), class: 'dsc' }, G);
    S('path', { d: 'M' + (C.x - 25) + ',' + (C.y + 12) + ' L' + (C.x - 11) + ',' + (C.y - 1), fill: 'none', stroke: 'var(--mot)', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: kind === 1 ? .25 : 1 }, G);
    T(G, x0 + 16, y0 + 80, '锥体束（下行抑制）', { 'font-size': 12, fill: 'var(--mot)' });
    var hip = { x: x0 + 52, y: y0 + 262 }, K = { x: x0 + 186, y: y0 + 262 };
    S('path', { d: 'M' + (x0 + 34) + ',' + (y0 + 196) + ' L' + (x0 + 34) + ',' + (y0 + 372) + ' M' + (x0 + 34) + ',' + (y0 + 280) + ' L' + (x0 + 174) + ',' + (y0 + 280) + ' M' + (x0 + 166) + ',' + (y0 + 280) + ' L' + (x0 + 166) + ',' + (y0 + 372), class: 'chair' }, G);
    S('line', { x1: hip.x, y1: hip.y, x2: K.x, y2: K.y, class: 'limbE', 'stroke-width': 30 }, G);
    S('line', { x1: hip.x, y1: hip.y, x2: K.x, y2: K.y, class: 'limb', 'stroke-width': 27 }, G);
    var quad = S('ellipse', { cx: x0 + 122, cy: y0 + 251, rx: 50, ry: kind === 2 ? 5 : 10, class: 'quad' }, G);
    var shank = S('g', null, G);
    S('line', { x1: K.x, y1: K.y, x2: K.x, y2: K.y + 104, class: 'limbE', 'stroke-width': 24 }, shank);
    S('line', { x1: K.x, y1: K.y, x2: K.x, y2: K.y + 104, class: 'limb', 'stroke-width': 21 }, shank);
    S('path', { d: 'M' + (K.x - 8) + ',' + (K.y + 104) + ' L' + (K.x + 30) + ',' + (K.y + 108), class: 'limbE', 'stroke-width': 15 }, shank);
    S('path', { d: 'M' + (K.x - 8) + ',' + (K.y + 104) + ' L' + (K.x + 30) + ',' + (K.y + 108), class: 'limb', 'stroke-width': 12 }, shank);
    S('circle', { cx: K.x + 4, cy: K.y - 2, r: 11, class: 'pat' }, G);
    // 叩诊锤
    var hm = hammer(G, K), ham = hm.el, pv = hm.p;
    // 传入、传出
    var pa = S('path', { d: 'M' + (x0 + 104) + ',' + (y0 + 246) + ' C' + (x0 + 100) + ',' + (y0 + 176) + ' ' + (C.x - 86) + ',' + (C.y - 40) + ' ' + D.x + ',' + D.y, class: 'aff' }, G);
    var pe = S('path', { d: 'M' + V.x + ',' + V.y + ' C' + (C.x - 26) + ',' + (C.y + 70) + ' ' + (x0 + 152) + ',' + (y0 + 196) + ' ' + (x0 + 142) + ',' + (y0 + 244), class: 'eff' }, G);
    T(G, x0 + 58, y0 + 176, '传入', { 'font-size': 12, fill: 'var(--stt)' });
    T(G, x0 + 210, y0 + 228, '传出', { 'font-size': 12, fill: 'var(--org)' });
    var la = pa.getTotalLength(), le = pe.getTotalLength();
    var dA = S('circle', { r: 5, fill: 'var(--stt)', opacity: 0 }, G), dE = S('circle', { r: 5, fill: 'var(--org)', opacity: 0 }, G);
    if (kind === 1) { var q = dsc.getPointAtLength(dsc.getTotalLength() * .45); S('path', { d: 'M' + (q.x - 9) + ',' + (q.y - 9) + ' l18,18 m0,-18 l-18,18', class: 'xx' }, G); T(G, q.x + 14, q.y + 2, '刹车失灵', { 'font-size': 12.5, class: 't-b', fill: 'var(--lesion)' }); }
    var fas = [];
    if (kind === 2) {
      var q2 = pe.getPointAtLength(le * .45); S('path', { d: 'M' + (q2.x - 9) + ',' + (q2.y - 9) + ' l18,18 m0,-18 l-18,18', class: 'xx' }, G);
      T(G, q2.x - 14, q2.y - 10, '断', { 'font-size': 13, 'text-anchor': 'end', class: 't-b halo', fill: 'var(--lesion)' });
      [[96, 250], [112, 247], [130, 252], [148, 249]].forEach(function (p) { fas.push(S('circle', { cx: x0 + p[0], cy: y0 + p[1], r: 2.6, fill: '#ffd36b', opacity: 0 }, G)); });
      T(G, x0 + 70, y0 + 236, '萎缩 + 束颤', { 'font-size': 12, fill: 'var(--org)' });
    }
    k.rows.forEach(function (r, j) {
      var y = y0 + 404 + j * 22;
      T(G, x0 + 16, y, r[0], { 'font-size': 13, class: 't-mut' });
      T(G, x0 + 72, y, r[1], { 'font-size': 13.5, class: kind ? 't-b' : '', fill: kind ? k.c : null });
    });
    function at(dot, p, l, f) { if (f < 0 || f > 1) { dot.setAttribute('opacity', 0); return; } var q = p.getPointAtLength(l * f); dot.setAttribute('cx', q.x.toFixed(1)); dot.setAttribute('cy', q.y.toFixed(1)); dot.setAttribute('opacity', 1); }
    return function (t) {
      var u = t % 3200;
      var hr = hamAng(u);
      ham.setAttribute('transform', 'rotate(' + hr.toFixed(1) + ' ' + pv.x + ' ' + pv.y + ')');
      at(dA, pa, la, (u - 250) / 400);
      var fe = (u - 650) / 350;
      if (kind === 2) { if (fe > .45) { dE.setAttribute('opacity', Math.max(0, 1 - (fe - .45) * 3).toFixed(2)); } else at(dE, pe, le, fe); } else at(dE, pe, le, fe);
      var w = u - 1000, ang = 0;
      if (w > 0 && kind === 0) ang = k.amp * Math.sin(Math.PI * Math.min(1, w / 700));
      if (w > 0 && kind === 1) ang = w < 600 ? k.amp * Math.sin(Math.PI * w / 600) : w < 2000 ? 14 * Math.exp(-(w - 600) / 600) * Math.abs(Math.sin(Math.PI * (w - 600) / 220)) : 0;
      shank.setAttribute('transform', 'rotate(' + (-ang).toFixed(2) + ' ' + K.x + ' ' + K.y + ')');
      if (kind !== 2) quad.setAttribute('ry', (10 + ang / 9).toFixed(2));
      fas.forEach(function (c, i) { c.setAttribute('opacity', ((t / 90 + i * 7) % 11) < 1.1 ? 1 : 0); });
    };
  }

  /* ---------- 瘫痪类型定位 ---------- */
  function rLevels() {
    var g = L.root;
    title('同样是“瘫”：看分布，定层级');
    var N = S('g', null, g);
    S('ellipse', { cx: 104, cy: 100, rx: 76, ry: 42, class: 'brainS' }, N);
    S('ellipse', { cx: 150, cy: 156, rx: 24, ry: 13, class: 'cbS' }, N);
    S('path', { d: 'M106,136 L126,136 L124,196 L110,196 Z', class: 'stem' }, N);
    S('path', { d: 'M110,196 L124,196 C125,212 127,226 128,238 C129,252 128,264 125,274 L125,366 C127,378 128,390 127,400 C126,412 122,428 117,440 C112,428 108,412 107,400 C106,390 107,378 109,366 L109,274 C106,264 105,252 106,238 C107,226 109,212 110,196 Z', class: 'stem' }, N);
    S('path', { d: 'M113,432 L108,472 M117,440 L117,476 M121,432 L126,472', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1.4 }, N);
    S('path', { d: 'M128,258 C150,266 166,284 178,318', fill: 'none', stroke: 'var(--org)', 'stroke-width': 2.4 }, N);
    T(N, 146, 342, '周围神经', { 'font-size': 12, class: 't-mut' });
    [['皮质', 34, 66], ['内囊', 34, 108], ['脑干', 96, 170], ['C1–4', 96, 220], ['C5–T2', 96, 260], ['T3–12', 96, 324], ['L1–S2', 96, 394]].forEach(function (r) { T(N, r[1], r[2], r[0], { 'font-size': 12, 'text-anchor': r[1] < 50 ? 'start' : 'end', class: 't-mut' }); });
    var MK = [[112, 62], [112, 104], [117, 166], [117, 216], [117, 256], [117, 320], [117, 390], [170, 300]];
    var mks = MK.map(function (p, i) { var G = S('g', null, N); var c = S('circle', { cx: p[0], cy: p[1], r: 10, class: 'mk' }, G); var tt = T(G, p[0], p[1] + 4.3, String(i + 1), { 'font-size': 12, 'text-anchor': 'middle', class: 't-b' }); return { c: c, t: tt }; });
    // 图例
    S('rect', { x: 20, y: 488, width: 14, height: 11, rx: 2, fill: 'var(--umn)', opacity: .85 }, g); T(g, 40, 498, '硬瘫（上运动神经元）', { 'font-size': 12 });
    S('rect', { x: 20, y: 506, width: 14, height: 11, rx: 2, fill: 'var(--lmn)', opacity: .85 }, g); T(g, 40, 516, '软瘫（下运动神经元）', { 'font-size': 12 });
    S('rect', { x: 20, y: 524, width: 14, height: 11, rx: 2, fill: 'url(#mHatch)', stroke: 'var(--stt)', 'stroke-width': .6 }, g); T(g, 40, 534, '感觉障碍', { 'font-size': 12 });
    var C = [
      ['单瘫', '大脑皮质', '对侧单肢瘫；刺激性病灶 → Jackson 癫痫', function (b) { b.set('motor', ['armR'], 1, 0); }],
      ['偏瘫', '内囊', '对侧均等性偏瘫 + 偏身感觉障碍 + 偏盲（三偏）', function (b) { b.face('R', 'cent', true); b.set('motor', ['faceLoR', 'armR', 'trunkR', 'legR'], 1, 0); b.set('pt', ['armR', 'trunkR', 'legR'], .9, 0); }],
      ['交叉瘫', '脑干', '同侧脑神经周围性瘫 + 对侧肢体中枢性瘫', function (b) { b.face('L', 'peri'); b.set('motor', ['armR', 'legR'], 1, 0); }],
      ['四肢瘫', '高颈髓 C1–4', '四肢硬瘫 + 感觉平面；膈肌瘫 → 呼吸困难', function (b) { b.set('motor', ['armR', 'armL', 'trunkR', 'trunkL', 'legR', 'legL'], 1, 0); }],
      ['上软下硬', '颈膨大 C5–T2', '双上肢软瘫 + 双下肢硬瘫；C8–T1 → Horner 征', function (b) { b.set('lmn', ['armR', 'armL'], 1, 0); b.set('motor', ['legR', 'legL'], 1, 0); }],
      ['截瘫', '胸髓 T3–12', '双下肢硬瘫 + 胸腹部感觉平面 + 尿便障碍', function (b) { b.set('motor', ['legR', 'legL'], 1, 0); b.band('pt', 'R', 214, 280); b.band('pt', 'L', 214, 280); b.set('pt', ['legR', 'legL'], .9, 0); }],
      ['双下肢软瘫', '腰膨大 L1–S2', '双下肢弛缓性瘫，膝、踝反射消失', function (b) { b.set('lmn', ['legR', 'legL'], 1, 0); }],
      ['远端软瘫', '周围神经', '四肢远端对称软瘫 + 手套-袜套样感觉障碍', function (b) { b.set('lmn', ['handR', 'handL', 'footR', 'footL'], 1, 0); b.set('pt', ['handR', 'handL', 'footR', 'footL'], 1, 0); }]
    ];
    seq.cells = C.map(function (c, i) {
      var x = 214 + (i % 4) * 184, y = 50 + Math.floor(i / 4) * 244, G = S('g', { style: 'cursor:pointer' }, g);
      var rc = S('rect', { x: x, y: y, width: 176, height: 236, rx: 10, class: 'cell' }, G);
      num(G, x + 17, y + 20, i + 1, 'var(--mut)', 10);
      T(G, x + 96, y + 25, c[0], { 'font-size': 15.5, 'text-anchor': 'middle', class: 't-b' });
      T(G, x + 96, y + 44, c[1], { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--acc)' });
      var b = Body.create(G, { x: x + 88 - 120 * .32, y: y + 52, s: .32 });
      c[3](b);
      Sh.wrap(c[2], 13.5, 13.5).forEach(function (ln, k) { T(G, x + 88, y + 212 + k * 16, ln, { 'font-size': 12, 'text-anchor': 'middle' }); });
      G.addEventListener('click', function () { seq.pin = true; setCur(i); });
      return rc;
    });
    seq.cur = -1;
    function setCur(i) {
      if (i === seq.cur) return; seq.cur = i;
      seq.cells.forEach(function (rc, k) { rc.setAttribute('class', 'cell' + (k === i ? ' on' : '')); });
      mks.forEach(function (m, k) { m.c.setAttribute('class', 'mk' + (k === i ? ' on' : '')); m.t.setAttribute('class', 't-b' + (k === i ? ' t-w' : '')); });
    }
    seq.tick = function (t) { if (!seq.pin) setCur(Math.floor(t / 1700) % 8); };
  }

  /* ---------- 脊髓休克 ---------- */
  function rShock() {
    var g = L.root;
    title('急性严重损害：先“休克”软瘫，再转为痉挛性硬瘫');
    var X0 = 84, X1 = 560, Y = { hi: 124, no: 210, lo: 306 }, xw = function (w) { return 124 + w * 52; };
    S('rect', { x: xw(0), y: 78, width: xw(3) - xw(0), height: 262, class: 'shockbg' }, g);
    S('rect', { x: xw(3), y: 78, width: X1 - xw(3), height: 262, class: 'recbg' }, g);
    S('line', { x1: X0, y1: 340, x2: X1, y2: 340, class: 'ax' }, g); S('line', { x1: X0, y1: 70, x2: X0, y2: 340, class: 'ax' }, g);
    [['亢进', Y.hi], ['正常', Y.no], ['消失', Y.lo]].forEach(function (r) { T(g, X0 - 8, r[1] + 4, r[0], { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' }); S('line', { x1: X0, y1: r[1], x2: X1, y2: r[1], class: 'gridl' }, g); });
    T(g, X0 + 6, 66, '肌张力 / 腱反射', { 'font-size': 12.5, class: 't-mut' });
    [['损伤', 0], ['1 周', 1], ['2 周', 2], ['3 周', 3], ['4 周', 4], ['6 周', 6], ['8 周', 8]].forEach(function (r) { var x = xw(r[1]); S('line', { x1: x, y1: 340, x2: x, y2: 346, class: 'ax' }, g); T(g, x, 362, r[0], { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut', fill: r[1] ? null : 'var(--lesion)' }); });
    S('path', { d: 'M' + xw(0) + ',78 L' + xw(0) + ',340', stroke: 'var(--lesion)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, g);
    T(g, xw(0) + 8, 98, '脊髓休克期', { 'font-size': 14, class: 't-b', fill: 'var(--stt)' });
    T(g, xw(0) + 8, 116, '（多为 2–4 周）', { 'font-size': 12, fill: 'var(--stt)' });
    Sh.block(g, xw(0) + 8, 140, '软瘫、腱反射消失、病理征阴性、尿潴留', { size: 12.5, width: 140 });
    T(g, xw(4.3), 268, '恢复期', { 'font-size': 14, class: 't-b', fill: 'var(--mot)' });
    Sh.block(g, xw(4.3), 290, '硬瘫、腱反射亢进、病理征阳性、反射性排尿', { size: 12.5, width: 200 });
    var pts = [[xw(0) + 4, Y.lo - 2], [xw(1), Y.lo], [xw(2), Y.lo], [xw(2.8), Y.lo - 10], [xw(3.6), Y.no], [xw(4.6), Y.hi + 16], [xw(6), Y.hi + 3], [xw(8.4), Y.hi]];
    var d = 'M' + X0 + ',' + Y.no + ' L' + xw(0) + ',' + Y.no + ' L' + pts[0][0] + ',' + pts[0][1] + Sh.smooth(pts, false).replace(/^M[^C]*/, '');
    var clip = S('clipPath', { id: 'shk' }, g), cr = S('rect', { x: 0, y: 0, width: 0, height: 540 }, clip);
    S('path', { d: d, class: 'curve', stroke: 'var(--line)' }, g);
    var cv = S('path', { d: d, class: 'curve', stroke: 'var(--acc)', 'clip-path': 'url(#shk)' }, g);
    var cl = cv.getTotalLength(), samp = []; for (var l = 0; l <= cl; l += 2) { var q = cv.getPointAtLength(l); samp.push([q.x, q.y]); }
    function yAt(x) { var y = Y.no; for (var i = 0; i < samp.length; i++) if (samp[i][0] <= x) y = samp[i][1]; return y; }
    var cur = S('line', { x1: X0, y1: 78, x2: X0, y2: 340, stroke: 'var(--ink)', 'stroke-width': 1.2, opacity: .6 }, g);
    var cdot = S('circle', { r: 6, fill: 'var(--acc)', stroke: 'var(--pan)', 'stroke-width': 2 }, g);
    // 右侧：膝反射小人
    var x0 = 620, y0 = 60;
    S('rect', { x: x0, y: y0, width: 320, height: 232, rx: 12, class: 'pc' }, g);
    T(g, x0 + 16, y0 + 26, '此时叩膝反射：', { 'font-size': 14, class: 't-b' });
    var st = T(g, x0 + 130, y0 + 26, '', { 'font-size': 14, class: 't-b' });
    var hip = { x: x0 + 70, y: y0 + 120 }, K = { x: x0 + 190, y: y0 + 120 };
    S('path', { d: 'M' + (x0 + 52) + ',' + (y0 + 60) + ' L' + (x0 + 52) + ',' + (y0 + 214) + ' M' + (x0 + 52) + ',' + (y0 + 138) + ' L' + (x0 + 180) + ',' + (y0 + 138) + ' M' + (x0 + 172) + ',' + (y0 + 138) + ' L' + (x0 + 172) + ',' + (y0 + 214), class: 'chair' }, g);
    S('line', { x1: hip.x, y1: hip.y, x2: K.x, y2: K.y, class: 'limbE', 'stroke-width': 26 }, g);
    S('line', { x1: hip.x, y1: hip.y, x2: K.x, y2: K.y, class: 'limb', 'stroke-width': 23 }, g);
    var sh = S('g', null, g);
    S('line', { x1: K.x, y1: K.y, x2: K.x, y2: K.y + 90, class: 'limbE', 'stroke-width': 21 }, sh);
    S('line', { x1: K.x, y1: K.y, x2: K.x, y2: K.y + 90, class: 'limb', 'stroke-width': 18 }, sh);
    S('path', { d: 'M' + (K.x - 6) + ',' + (K.y + 90) + ' L' + (K.x + 26) + ',' + (K.y + 94), class: 'limb', 'stroke-width': 11 }, sh);
    S('circle', { cx: K.x + 3, cy: K.y - 2, r: 10, class: 'pat' }, g);
    var hm = hammer(g, K), ham = hm.el, pv = hm.p;
    var tx = [['为什么会“休克”？', 'b'], ['脊髓突然失去高位中枢的易化作用，损伤平面以下的神经元暂时“罢工”。', ''], ['见于急性横贯性脊髓炎、脊髓外伤；急性大面积脑卒中也可先出现软瘫（脑休克）。', ''], ['休克期越长，提示损害越重、预后越差。', 'w']];
    var y = 326; tx.forEach(function (r) { y = Sh.block(g, 620, y, r[0], { size: r[1] === 'b' ? 14.5 : 13.5, width: 320, attrs: { class: r[1] === 'b' ? 't-b' : '', fill: r[1] === 'w' ? 'var(--acc)' : null } }) + 8; });
    var wb = S('g', null, g);
    S('rect', { x: 84, y: 392, width: 476, height: 86, rx: 10, fill: 'var(--warnbg)', stroke: 'var(--warn)', 'stroke-opacity': .5 }, wb);
    T(wb, 100, 416, '易错陷阱', { 'font-size': 13, class: 't-b', fill: 'var(--warn)' });
    Sh.block(wb, 100, 438, '急性期软瘫、反射消失 ≠ 下运动神经元损害。急起 + 感觉平面 + 括约肌障碍提示脊髓病变，2–4 周后会转为痉挛性瘫痪。', { size: 13.5, width: 446 });
    seq.tick = function (t) {
      var u = t % 9500, f = Math.min(1, u / 7200), x = X0 + (xw(8.4) - X0) * f, yy = yAt(x);
      cr.setAttribute('width', x.toFixed(1));
      cur.setAttribute('x1', x.toFixed(1)); cur.setAttribute('x2', x.toFixed(1));
      cdot.setAttribute('cx', x.toFixed(1)); cdot.setAttribute('cy', yy.toFixed(1));
      var lev = (Y.lo - yy) / (Y.lo - Y.hi), amp = lev < .08 ? 0 : 6 + 46 * lev;
      st.textContent = lev < .08 ? '消失' : lev < .62 ? '正常' : '亢进';
      st.setAttribute('fill', lev < .08 ? 'var(--stt)' : lev < .62 ? 'var(--ok)' : 'var(--mot)');
      var w = u % 1600, hr = hamAng(w);
      ham.setAttribute('transform', 'rotate(' + hr.toFixed(1) + ' ' + pv.x + ' ' + pv.y + ')');
      var k = w - 350, ang = k > 0 && k < 600 ? amp * Math.sin(Math.PI * k / 600) : 0;
      if (lev > .85 && k >= 600 && k < 1200) ang = 10 * Math.abs(Math.sin(Math.PI * (k - 600) / 200)) * Math.exp(-(k - 600) / 500);
      sh.setAttribute('transform', 'rotate(' + (-ang).toFixed(1) + ' ' + K.x + ' ' + K.y + ')');
    };
  }

  /* ---------- 肌力分级 ---------- */
  function rPower() {
    var g = L.root;
    var G = [['0 级', '完全瘫痪，看不到肌肉收缩', 'var(--lesion)'], ['1 级', '可见肌肉收缩，但无肢体运动', '#e8622e'], ['2 级', '能在床面上平移，不能抬离床面', 'var(--org)'], ['3 级', '能抗重力抬离床面，不能抗阻力', 'var(--sym)'], ['4 级', '能抗部分阻力，但比正常弱', '#6fa83c'], ['5 级', '正常肌力', 'var(--ok)']];
    seq.p = G.map(function (d, i) { return powerPanel(g, 20 + (i % 3) * 310, 50 + Math.floor(i / 3) * 244, d, i); });
    seq.tick = function (t) { seq.p.forEach(function (f) { f(t); }); };
  }
  function powerPanel(g, x0, y0, d, grade) {
    var G = S('g', null, g);
    S('rect', { x: x0, y: y0, width: 300, height: 236, rx: 12, class: 'pc' }, G);
    T(G, x0 + 16, y0 + 32, d[0], { 'font-size': 21, class: 't-b', fill: d[2] });
    Sh.block(G, x0 + 76, y0 + 30, d[1], { size: 14, width: 210 });
    S('rect', { x: x0 + 14, y: y0 + 192, width: 272, height: 12, rx: 4, class: 'bed' }, G);
    S('rect', { x: x0 + 10, y: y0 + 160, width: 66, height: 32, rx: 14, class: 'skin' }, G);
    var H = { x: x0 + 68, y: y0 + 178 };
    var leg = S('g', null, G);
    S('line', { x1: H.x, y1: H.y, x2: H.x + 100, y2: H.y + 1, class: 'limbE', 'stroke-width': 24 }, leg);
    S('line', { x1: H.x, y1: H.y, x2: H.x + 100, y2: H.y + 1, class: 'limb', 'stroke-width': 21 }, leg);
    S('line', { x1: H.x + 100, y1: H.y + 1, x2: H.x + 184, y2: H.y + 3, class: 'limbE', 'stroke-width': 19 }, leg);
    S('line', { x1: H.x + 100, y1: H.y + 1, x2: H.x + 184, y2: H.y + 3, class: 'limb', 'stroke-width': 16 }, leg);
    S('path', { d: 'M' + (H.x + 186) + ',' + (H.y + 6) + ' L' + (H.x + 194) + ',' + (H.y - 18), class: 'limbE', 'stroke-width': 13 }, leg);
    S('path', { d: 'M' + (H.x + 186) + ',' + (H.y + 6) + ' L' + (H.x + 194) + ',' + (H.y - 18), class: 'limb', 'stroke-width': 10 }, leg);
    var quad = S('ellipse', { cx: H.x + 52, cy: H.y - 8, rx: 36, ry: 6.5, class: 'quad' }, leg);
    var flick = S('path', { d: 'M' + (H.x + 34) + ',' + (H.y - 22) + ' l-4,-7 M' + (H.x + 52) + ',' + (H.y - 24) + ' l0,-8 M' + (H.x + 70) + ',' + (H.y - 22) + ' l4,-7', fill: 'none', stroke: d[2], 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0 }, leg);
    var hand = S('g', { opacity: 0 }, G);
    S('rect', { x: -18, y: -12, width: 36, height: 16, rx: 7, class: 'hand' }, hand);
    var arr = S('path', { d: 'M0,-44 L0,-18', class: 'arr', 'marker-end': 'url(#mA)' }, hand);
    var alab = T(hand, 8, -36, '阻力', { 'font-size': 12, class: 't-b', fill: 'var(--acc)' });
    if (grade === 0) T(G, H.x + 92, y0 + 146, '（毫无动静）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var slide = null;
    if (grade === 2) { slide = S('path', { d: 'M' + (H.x + 60) + ',' + (y0 + 222) + ' L' + (H.x + 150) + ',' + (y0 + 222), class: 'arr', 'marker-end': 'url(#mA)', 'marker-start': 'url(#mA)' }, G); T(G, H.x + 105, y0 + 140, '床面上平移', { 'font-size': 12.5, 'text-anchor': 'middle', fill: d[2] }); }
    if (grade === 5) { arr.setAttribute('stroke-width', 4); alab.textContent = '最大阻力'; }
    return function (t) {
      var u = t % 4400, ph = 0, dx = 0, hy = null;
      if (grade === 1) flick.setAttribute('opacity', (u % 700) < 260 ? 1 : 0);
      if (grade === 1) quad.setAttribute('ry', (u % 700) < 260 ? 8.5 : 6.5);
      if (grade === 2) dx = 16 * Math.sin(2 * Math.PI * u / 2200);
      if (grade >= 3) {
        var lift = u < 900 ? ease(u / 900) * 32 : 32;
        ph = lift;
        if (u > 1800 && u < 3300) {
          var hd = u < 2200 ? 1 - (u - 1800) / 400 : 0;
          if (grade === 3 && u >= 2200) ph = 32 * (1 - ease((u - 2200) / 500));
          if (grade === 4 && u >= 2200) ph = 32 - 9 * ease((u - 2200) / 400);
          if (grade === 5 && u >= 2200) ph = 32 - .6 * Math.sin(u / 40);
          hy = hd;
        }
        if (u >= 3300) { ph = (grade === 3 ? 0 : grade === 4 ? 23 : 32) * (1 - ease((u - 3300) / 800)); }
        if (grade === 3 && u >= 2700) ph = 0;
      }
      leg.setAttribute('transform', 'translate(' + dx.toFixed(1) + ',0) rotate(' + (-ph).toFixed(2) + ' ' + H.x + ' ' + H.y + ')');
      if (hy != null) {
        var r = ph * Math.PI / 180, px = H.x + 150 * Math.cos(r), py = H.y - 150 * Math.sin(r) - 14 - hy * 40;
        hand.setAttribute('transform', 'translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ')'); hand.setAttribute('opacity', 1);
      } else hand.setAttribute('opacity', 0);
    };
  }

  /* ---------- 肌张力 ---------- */
  function rTone() {
    var g = L.root;
    var C = [
      { t: '折刀样（痉挛）', c: 'var(--mot)', s: '锥体束损害（上运动神经元）', n: ['开始阻力大，随后突然减小', '速度依赖：拉得越快阻力越大', '上肢屈肌、下肢伸肌明显'] },
      { t: '铅管样（强直）', c: 'var(--cn)', s: '锥体外系损害（帕金森病）', n: ['全程阻力均匀一致', '与速度无关，屈肌伸肌都增高', '像弯曲一根铅管'] },
      { t: '齿轮样（强直）', c: 'var(--stt)', s: '铅管样强直 + 静止性震颤', n: ['均匀阻力中断续停顿', '像转动一个齿轮', '帕金森病典型体征'] }
    ];
    seq.p = C.map(function (c, i) { return tonePanel(g, 20 + i * 310, 50, c, i); });
    seq.tick = function (t) { seq.p.forEach(function (f) { f(t); }); };
  }
  function tonePanel(g, x0, y0, c, kind) {
    var G = S('g', null, g);
    S('rect', { x: x0, y: y0, width: 300, height: 480, rx: 12, class: 'pc' }, G);
    T(G, x0 + 16, y0 + 28, c.t, { 'font-size': 17, class: 't-b', fill: c.c });
    T(G, x0 + 16, y0 + 50, c.s, { 'font-size': 12.5, class: 't-mut' });
    var Sd = { x: x0 + 58, y: y0 + 160 }, E = { x: x0 + 150, y: y0 + 160 };
    S('circle', { cx: Sd.x, cy: Sd.y, r: 15, class: 'skin' }, G);
    S('line', { x1: Sd.x, y1: Sd.y, x2: E.x, y2: E.y, class: 'limbE', 'stroke-width': 23 }, G);
    S('line', { x1: Sd.x, y1: Sd.y, x2: E.x, y2: E.y, class: 'limb', 'stroke-width': 20 }, G);
    var fore = S('g', null, G);
    S('line', { x1: E.x, y1: E.y, x2: E.x + 86, y2: E.y, class: 'limbE', 'stroke-width': 20 }, fore);
    S('line', { x1: E.x, y1: E.y, x2: E.x + 86, y2: E.y, class: 'limb', 'stroke-width': 17 }, fore);
    S('circle', { cx: E.x + 94, cy: E.y, r: 11, class: 'skin' }, fore);
    S('rect', { x: E.x + 80, y: E.y - 14, width: 28, height: 28, rx: 9, class: 'hand', opacity: .9 }, fore);
    T(G, E.x, E.y + 40, '检查者被动伸肘', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var gx = x0 + 40, gy = y0 + 400, GW = 240, GH = 150;
    S('line', { x1: gx, y1: gy, x2: gx + GW, y2: gy, class: 'ax' }, G); S('line', { x1: gx, y1: gy, x2: gx, y2: gy - GH - 10, class: 'ax' }, G);
    T(G, gx + GW, gy + 18, '伸肘幅度 →', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    T(G, gx + 4, gy - GH - 14, '阻力', { 'font-size': 12, class: 't-mut' });
    function rFast(x) { return x < .22 ? .18 + .76 * (x / .22) : x < .3 ? .94 - .74 * ((x - .22) / .08) : .2; }
    function rSlow(x) { return x < .26 ? .14 + .38 * (x / .26) : x < .36 ? .52 - .38 * ((x - .26) / .1) : .14; }
    function rLead(x) { return x < .05 ? .62 * x / .05 : .62; }
    function rCog(x) { var f = (x * 9) % 1; return x < .05 ? .6 * x / .05 : .5 + .26 * Math.pow(f, 1.6); }
    var fn = kind === 0 ? rFast : kind === 1 ? rLead : rCog;
    function pathOf(f) { var d = ''; for (var i = 0; i <= 200; i++) { var x = i / 200; d += (i ? 'L' : 'M') + (gx + GW * x).toFixed(1) + ',' + (gy - GH * f(x)).toFixed(1); } return d; }
    if (kind === 0) { S('path', { d: pathOf(rSlow), class: 'curve', stroke: c.c, 'stroke-dasharray': '6 5', opacity: .6, 'stroke-width': 2.2 }, G); T(G, gx + GW * .4, gy - GH * .3, '慢拉', { 'font-size': 12, class: 't-mut' }); T(G, gx + GW * .25, gy - GH * .98, '快拉', { 'font-size': 12, class: 't-b', fill: c.c }); T(G, gx + GW * .36, gy - GH * .62, '← 突然松开', { 'font-size': 12, fill: c.c }); }
    S('path', { d: pathOf(fn), class: 'curve', stroke: c.c }, G);
    var cd = S('circle', { r: 6, fill: c.c, stroke: 'var(--pan)', 'stroke-width': 2 }, G);
    c.n.forEach(function (s, j) { T(G, x0 + 16, y0 + 432 + j * 21, '• ' + s, { 'font-size': 13.5 }); });
    function prog(b) {
      if (kind === 0) return b < .3 ? b * .78 : b < .46 ? .234 + (b - .3) * .12 : Math.min(1, .253 + (b - .46) / .54 * .747);
      if (kind === 2) { var k = b * 11, f = Math.floor(k), r = k - f; return Math.min(1, (f + ease(Math.min(1, r * 2.2))) / 11); }
      return b;
    }
    return function (t) {
      var u = t % 4200, x;
      if (u < 2800) x = prog(u / 2800); else if (u < 3300) x = 1; else x = 1 - ease((u - 3300) / 800);
      fore.setAttribute('transform', 'rotate(' + (-(108 - 104 * x)).toFixed(1) + ' ' + E.x + ' ' + E.y + ')');
      var on = u < 3300;
      cd.setAttribute('opacity', on ? 1 : 0);
      cd.setAttribute('cx', (gx + GW * x).toFixed(1)); cd.setAttribute('cy', (gy - GH * fn(x)).toFixed(1));
    };
  }

  /* ---------- 反射节段 ---------- */
  function rReflex() {
    var g = L.root;
    title('反射弧在哪一节：叩哪里、查哪一节');
    var bx = 360, by = 50;
    Body.create(g, { x: bx, y: by, s: 1 });
    var box = function (x, w, head, body, col) { S('rect', { x: x, y: 56, width: w, height: 104, rx: 10, class: 'pc' }, g); T(g, x + 14, 80, head, { 'font-size': 14.5, class: 't-b', fill: col }); Sh.block(g, x + 14, 102, body, { size: 13, width: w - 28 }); };
    box(20, 314, '深反射（腱反射）', '叩击肌腱引起的牵张反射。上运动神经元损害 → 亢进（可有阵挛）；下运动神经元损害 → 减弱或消失。', 'var(--acc)');
    box(626, 314, '浅反射', '刺激皮肤或黏膜引起。锥体束损害时腱反射亢进，而腹壁、提睾反射反而减弱或消失。', 'var(--dcml)');
    var LT = [['肱三头肌反射', 'C6–7', 52, 198, 214], ['肱二头肌反射', 'C5–6', 58, 226, 250], ['桡骨膜反射', 'C5–8', 49, 290, 318], ['膝反射', 'L2–4', 98, 360, 410], ['踝反射', 'S1–2', 94, 438, 488]];
    var RT = [['腹壁反射（上）', 'T7–8', 144, 196, 214], ['腹壁反射（中）', 'T9–10', 144, 224, 246], ['腹壁反射（下）', 'T11–12', 144, 252, 278], ['提睾反射', 'L1–2', 132, 290, 330], ['跖反射', 'S1–2', 152, 456, 488]];
    var all = [];
    LT.forEach(function (r) {
      var px = bx + r[2], py = by + r[3], ly = r[4], G = S('g', { opacity: 0 }, g);
      S('path', { d: 'M' + px + ',' + py + ' L' + (px - 22) + ',' + (ly - 5) + ' L' + 342 + ',' + (ly - 5), class: 'lead' }, G);
      var sw = tw(r[1], 15);
      T(G, 336, ly, r[1], { 'font-size': 15, 'text-anchor': 'end', class: 't-b', fill: 'var(--acc)' });
      T(G, 336 - sw - 8, ly, r[0], { 'font-size': 14.5, 'text-anchor': 'end' });
      S('circle', { cx: px, cy: py, r: 5, fill: 'var(--acc)' }, G);
      var ring = S('circle', { cx: px, cy: py, r: 5, fill: 'none', stroke: 'var(--acc)', 'stroke-width': 2, opacity: 0 }, G);
      all.push({ g: G, ring: ring });
    });
    RT.forEach(function (r) {
      var px = bx + r[2], py = by + r[3], ly = r[4], G = S('g', { opacity: 0 }, g);
      S('path', { d: 'M' + px + ',' + py + ' L' + (px + 22) + ',' + (ly - 5) + ' L' + 624 + ',' + (ly - 5), class: 'lead' }, G);
      T(G, 630, ly, r[0], { 'font-size': 14.5 });
      T(G, 630 + tw(r[0], 14.5) + 8, ly, r[1], { 'font-size': 15, class: 't-b', fill: 'var(--dcml)' });
      S('circle', { cx: px, cy: py, r: 5, fill: 'var(--dcml)' }, G);
      var ring = S('circle', { cx: px, cy: py, r: 5, fill: 'none', stroke: 'var(--dcml)', 'stroke-width': 2, opacity: 0 }, G);
      all.push({ g: G, ring: ring });
    });
    T(g, 630, 520, '肛门反射 S4–5（图中未示）', { 'font-size': 13, class: 't-mut' });
    T(g, 20, 520, '阵挛（髌阵挛、踝阵挛）＝ 腱反射极度亢进', { 'font-size': 13, class: 't-mut' });
    seq.tick = function (t) {
      all.forEach(function (a, i) {
        var t0 = 300 + i * 850;
        if (t > t0 && !a.g.__on) { a.g.__on = 1; Sh.fade(a.g, 1, 350); }
        var w = (t - t0) % 8500;
        if (t > t0 && w < 700) { a.ring.setAttribute('r', (5 + w / 700 * 16).toFixed(1)); a.ring.setAttribute('opacity', (1 - w / 700).toFixed(2)); } else a.ring.setAttribute('opacity', 0);
      });
    };
  }

  /* ---------- 病理征 ---------- */
  function foot(g, x, y, s) {
    var F = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g);
    var sm = [0, 1, 2, 3].map(function (i) { var G = S('g', null, F); S('rect', { x: -2, y: -7, width: 24 - i * 2.5, height: 13, rx: 6.5, class: 'toe2' }, G); return G; });
    S('path', { d: 'M30,-150 L14,-60 C4,-50 -2,-36 2,-20 C6,-6 14,0 26,2 L120,6 C150,8 180,6 204,-2 L206,-34 C170,-40 130,-52 96,-66 L70,-150 Z', class: 'skin' }, F);
    var big = S('g', null, F);
    S('rect', { x: -4, y: -12, width: 44, height: 23, rx: 10, class: 'skin' }, big);
    S('rect', { x: 27, y: -12, width: 11, height: 6, rx: 2, class: 'nail' }, big);
    return function (b, a) {
      big.setAttribute('transform', 'translate(202,-17) rotate(' + b.toFixed(1) + ')');
      sm.forEach(function (e, i) { e.setAttribute('transform', 'translate(' + (194 - i * 6) + ',' + (-20 + i * 2) + ') rotate(' + a[i].toFixed(1) + ')'); });
    };
  }
  function dorsal(g, cx, y) {
    var G = S('g', null, g);
    S('path', { d: 'M' + (cx - 34) + ',' + (y + 40) + ' C' + (cx - 40) + ',' + (y + 90) + ' ' + (cx - 26) + ',' + (y + 140) + ' ' + (cx - 4) + ',' + (y + 150) + ' C' + (cx + 20) + ',' + (y + 152) + ' ' + (cx + 30) + ',' + (y + 120) + ' ' + (cx + 34) + ',' + (y + 90) + ' C' + (cx + 40) + ',' + (y + 66) + ' ' + (cx + 50) + ',' + (y + 50) + ' ' + (cx + 46) + ',' + (y + 36) + ' C' + (cx + 30) + ',' + (y + 24) + ' ' + (cx - 20) + ',' + (y + 20) + ' ' + (cx - 34) + ',' + (y + 40) + ' Z', class: 'skin' }, G);
    var TO = [[-22, 30, 11, 17], [-1, 26, 7.5, 12], [14, 29, 7, 11], [28, 35, 6.5, 10], [40, 44, 6, 9]];
    var toes = TO.map(function (o) { var tg = S('g', null, G); S('ellipse', { cx: 0, cy: -o[3], rx: o[2], ry: o[3], class: 'skin' }, tg); return { g: tg, x: cx + o[0], y: y + o[1] }; });
    T(G, cx + 4, y + 176, '足背观', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    return function (fan, curl) {
      toes.forEach(function (t, i) {
        var a = i ? fan * (i * 7 - 4) : -fan * 4, sc = 1 - (i ? .45 : .3) * curl;
        t.g.setAttribute('transform', 'translate(' + t.x + ',' + t.y + ') rotate(' + a.toFixed(1) + ') scale(1,' + sc.toFixed(2) + ')');
      });
    };
  }
  function rBab() {
    var g = L.root;
    title('病理征：锥体束损害后重新出现的原始反射');
    var P = [{ x: 20, t: '正常：跖反射', s: '足趾跖屈（向下弯）', c: 'var(--ok)', b: 18, a: [14, 13, 12, 11], fan: 0, curl: 1 }, { x: 490, t: 'Babinski 征阳性', s: '拇趾背伸，其余四趾扇形展开', c: 'var(--lesion)', b: -44, a: [-20, -8, 6, 18], fan: 1, curl: 0 }];
    seq.f = P.map(function (p) {
      S('rect', { x: p.x, y: 50, width: 450, height: 236, rx: 12, class: 'pc' }, g);
      T(g, p.x + 16, 78, p.t, { 'font-size': 17, class: 't-b', fill: p.c });
      T(g, p.x + 16, 100, p.s, { 'font-size': 13.5 });
      var set = foot(g, p.x + 56, 252, .95), dset = dorsal(g, p.x + 378, 92);
      var tr = S('path', { d: 'M' + (p.x + 82) + ',' + 264 + ' L' + (p.x + 236) + ',' + 262, fill: 'none', stroke: 'var(--acc)', 'stroke-width': 2, 'stroke-dasharray': '5 4', 'marker-end': 'url(#mA)' }, g);
      var pin = S('g', null, g);
      S('line', { x1: 0, y1: 0, x2: 14, y2: 26, stroke: 'var(--mut)', 'stroke-width': 3, 'stroke-linecap': 'round' }, pin);
      S('circle', { cx: 0, cy: 0, r: 3, fill: 'var(--mut)' }, pin);
      T(g, p.x + 160, 282, '沿足底外侧由后向前划', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
      return { set: set, dset: dset, pin: pin, p: p };
    });
    var M = [
      ['Chaddock 征', '外踝下方由后向前划'],
      ['Oppenheim 征', '拇指、示指沿胫骨前缘自上而下推'],
      ['Gordon 征', '用手挤压腓肠肌'],
      ['Hoffmann 征', '弹刮中指指甲 → 拇指屈曲内收（上肢）']
    ];
    var mini = M.map(function (m, i) {
      var x0 = 20 + i * 232, G = S('g', null, g);
      S('rect', { x: x0, y: 298, width: 222, height: 232, rx: 12, class: 'pc' }, G);
      T(G, x0 + 14, 324, m[0], { 'font-size': 15, class: 't-b' });
      Sh.block(G, x0 + 14, 344, m[1], { size: 12.5, width: 196, attrs: { class: 't-mut' } });
      return { G: G, x0: x0 };
    });
    // Chaddock：小足 + 外踝下箭头
    var c0 = mini[0], setC = foot(c0.G, c0.x0 + 30, 500, .55);
    var aC = S('path', { d: 'M' + (c0.x0 + 40) + ',470 C' + (c0.x0 + 60) + ',476 ' + (c0.x0 + 90) + ',478 ' + (c0.x0 + 118) + ',476', class: 'arr', 'marker-end': 'url(#mA)' }, c0.G);
    // Oppenheim：小腿前面观
    var c1 = mini[1], X1 = c1.x0 + 110;
    S('path', { d: 'M' + (X1 - 22) + ',380 C' + (X1 - 26) + ',420 ' + (X1 - 16) + ',470 ' + (X1 - 12) + ',492 L' + (X1 + 12) + ',492 C' + (X1 + 16) + ',470 ' + (X1 + 24) + ',420 ' + (X1 + 22) + ',380 Z', class: 'skin' }, c1.G);
    S('path', { d: 'M' + (X1 - 14) + ',492 L' + (X1 + 14) + ',492 L' + (X1 + 18) + ',516 L' + (X1 - 18) + ',516 Z', class: 'skin' }, c1.G);
    S('line', { x1: X1, y1: 384, x2: X1, y2: 488, stroke: 'var(--skin-edge)', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, c1.G);
    var fg = S('g', null, c1.G); S('ellipse', { cx: -8, cy: 0, rx: 7, ry: 9, class: 'hand' }, fg); S('ellipse', { cx: 8, cy: 0, rx: 7, ry: 9, class: 'hand' }, fg);
    S('path', { d: 'M' + (X1 + 40) + ',392 L' + (X1 + 40) + ',470', class: 'arr', 'marker-end': 'url(#mA)' }, c1.G);
    // Gordon：小腿侧面 + 挤压
    var c2 = mini[2], X2 = c2.x0 + 104;
    S('path', { d: 'M' + (X2 - 18) + ',376 C' + (X2 - 46) + ',404 ' + (X2 - 46) + ',446 ' + (X2 - 16) + ',490 L' + (X2 + 10) + ',490 C' + (X2 + 12) + ',450 ' + (X2 + 18) + ',410 ' + (X2 + 22) + ',376 Z', class: 'skin' }, c2.G);
    S('path', { d: 'M' + (X2 - 14) + ',492 L' + (X2 + 10) + ',492 L' + (X2 + 44) + ',510 L' + (X2 - 18) + ',512 Z', class: 'skin' }, c2.G);
    var sq = S('g', null, c2.G);
    S('path', { d: 'M' + (X2 - 58) + ',414 L' + (X2 - 38) + ',420 M' + (X2 + 44) + ',414 L' + (X2 + 24) + ',420', class: 'arr', 'marker-end': 'url(#mA)' }, sq);
    S('rect', { x: X2 - 74, y: 404, width: 18, height: 30, rx: 8, class: 'hand' }, sq); S('rect', { x: X2 + 46, y: 404, width: 18, height: 30, rx: 8, class: 'hand' }, sq);
    // Hoffmann：手
    var c3 = mini[3], X3 = c3.x0 + 92, Y3 = 450;
    S('rect', { x: X3 - 34, y: Y3 - 10, width: 66, height: 56, rx: 16, class: 'skin' }, c3.G);
    [[-26, 44], [-10, 52], [6, 50], [20, 42]].forEach(function (f, k) { S('rect', { x: X3 + f[0], y: Y3 - 10 - f[1], width: 13, height: f[1] + 6, rx: 6.5, class: 'skin' }, c3.G); if (k === 1) S('rect', { x: X3 + f[0] + 1, y: Y3 - 10 - f[1], width: 11, height: 6, rx: 2, class: 'nail' }, c3.G); });
    var th = S('g', null, c3.G); S('rect', { x: 0, y: -6, width: 38, height: 13, rx: 6.5, class: 'skin' }, th);
    var fl = S('path', { d: 'M' + (X3 - 34) + ',' + (Y3 - 74) + ' l18,6', class: 'arr', 'marker-end': 'url(#mA)' }, c3.G);
    T(c3.G, X3 + 70, Y3 + 30, '拇指', { 'font-size': 12, class: 't-mut' });
    seq.tick = function (t) {
      var u = t % 4600, sweep = u < 1400 ? u / 1400 : -1, r = u < 1400 ? 0 : u < 1900 ? ease((u - 1400) / 500) : u < 3400 ? 1 : u < 3900 ? 1 - ease((u - 3400) / 500) : 0;
      seq.f.forEach(function (f) {
        f.set(f.p.b * r, f.p.a.map(function (a) { return a * r; }));
        f.dset(f.p.fan * r, f.p.curl * r);
        if (sweep >= 0) { f.pin.setAttribute('opacity', 1); f.pin.setAttribute('transform', 'translate(' + (f.p.x + 82 + 150 * sweep).toFixed(1) + ',' + (264 - 30).toFixed(1) + ')'); } else f.pin.setAttribute('opacity', 0);
      });
      setC(-40 * r, [-16 * r, -6 * r, 4 * r, 14 * r]);
      aC.setAttribute('opacity', u < 1400 ? 1 : .3);
      var oy = u < 1400 ? 392 + 90 * (u / 1400) : 392;
      fg.setAttribute('transform', 'translate(' + X1 + ',' + oy.toFixed(1) + ')'); fg.setAttribute('opacity', u < 1500 ? 1 : .25);
      sq.setAttribute('opacity', u < 1500 ? 1 : .3);
      fl.setAttribute('opacity', u < 900 ? 1 : .25);
      th.setAttribute('transform', 'translate(' + (X3 + 30) + ',' + (Y3 + 22) + ') rotate(' + (-12 + 46 * (u < 900 ? 0 : r)).toFixed(1) + ')');
    };
  }

  var TABLE = '<h2>上、下运动神经元瘫痪鉴别</h2><div class="tw"><table><tr><th></th><th>上运动神经元瘫</th><th>下运动神经元瘫</th></tr>' +
    '<tr><td>瘫痪分布</td><td>整个肢体为主（单瘫、偏瘫、截瘫）</td><td>肌群为主（节段或周围神经分布）</td></tr>' +
    '<tr><td>肌张力</td><td>增高（痉挛性瘫，折刀样）</td><td>降低（弛缓性瘫）</td></tr>' +
    '<tr><td>腱反射</td><td>亢进</td><td>减弱或消失</td></tr>' +
    '<tr><td>浅反射</td><td>减弱或消失</td><td>减弱或消失</td></tr>' +
    '<tr><td>病理征</td><td>阳性</td><td>阴性</td></tr>' +
    '<tr><td>肌萎缩</td><td>无，或晚期轻度废用性萎缩</td><td>早期明显</td></tr>' +
    '<tr><td>肌束颤动</td><td>无</td><td>可有（前角病变）</td></tr>' +
    '<tr><td>皮肤营养障碍</td><td>多无</td><td>常有</td></tr>' +
    '<tr><td>肌电图</td><td>神经传导正常，无失神经电位</td><td>神经传导异常，有失神经电位</td></tr></table></div>';
  var HTML = {
    path: '<h2>锥体束（皮质脊髓束）</h2><p class="en">Pyramidal tract · corticospinal tract</p><ol>' +
      '<li><b>中央前回</b>的锥体细胞（Betz 细胞）＝ 上运动神经元胞体</li>' +
      '<li><b>内囊</b>：皮质脑干束走<b>膝部</b>；皮质脊髓束走<b>后肢前部</b>（自前向后：上肢、躯干、下肢）</li>' +
      '<li><b>中脑大脑脚</b>中 3/5 → <b>脑桥基底部</b> → <b>延髓锥体</b></li>' +
      '<li><b>锥体交叉</b>（延髓下端）：大部分纤维交叉 → 对侧<b>皮质脊髓侧束</b>；小部分不交叉 → <b>皮质脊髓前束</b>，主要支配躯干肌</li>' +
      '<li>脊髓<b>前角 α 运动神经元</b>（下运动神经元）→ 前根 → 周围神经 → 运动终板 → 肌肉</li></ol>' +
      '<div class="box tip"><b class="t">记忆</b>上运动神经元：皮质到前角之前的整条“命令线”；下运动神经元：前角细胞或脑神经运动核及其轴突，是唯一直达肌肉的“最后公路”。</div>' +
      '<div class="box warn"><b class="t">易错</b>交叉在延髓，所以延髓以上病变 → 对侧肢体瘫，脊髓病变 → 同侧肢体瘫。躯干肌受双侧支配，偏瘫时躯干多不受累。皮质脑干束大多双侧支配，只有面神经核下部和舌下神经核只受对侧支配。</div>',
    homunculus: '<h2>中央前回的“倒人”</h2><ul>' +
      '<li>中央前回自下而上：咽、舌、唇、面 → 手（拇指最大）→ 上肢 → 躯干</li>' +
      '<li>下肢、足和膀胱、肛门括约肌转到<b>内侧面旁中央小叶</b></li>' +
      '<li>代表区大小与动作精细程度成正比：手、面口部面积最大</li>' +
      '<li>整体倒置，但头面部本身是正的</li></ul>' +
      '<div class="tw"><table><tr><th></th><th>大脑中动脉（皮层支）</th><th>大脑前动脉</th></tr>' +
      '<tr><td>供血</td><td>半球外侧面</td><td>内侧面 + 上缘</td></tr>' +
      '<tr><td>瘫痪</td><td>对侧面、上肢重，下肢轻</td><td>对侧下肢重，上肢轻</td></tr>' +
      '<tr><td>其他</td><td>优势半球失语；偏身感觉障碍</td><td>尿失禁、精神症状、强握反射</td></tr></table></div>' +
      '<div class="box tip"><b class="t">记忆</b>中动脉“面臂重”，前动脉“腿重 + 尿失禁”；内囊病变则上下肢瘫痪程度相近。</div>',
    umn: '<h2>为什么一个硬、一个软</h2><ul>' +
      '<li><b>上运动神经元损害</b>：牵张反射弧（肌梭 → 后根 → 前角 → 肌肉）仍完整，只是失去了高位的下行抑制 → 肌张力增高、腱反射亢进、病理征出现</li>' +
      '<li><b>下运动神经元损害</b>：反射弧的传出端断了，肌肉既收不到命令也失去营养 → 软瘫、反射消失、早期萎缩；前角受刺激还可见肌束颤动</li></ul>' +
      TABLE + '<div class="box tip"><b class="t">口诀</b>上损失控：刹车断了，硬、亢、病理征阳性；下损失联：电线断了，软、弱、萎缩。</div>',
    levels: '<h2>瘫痪形式 → 病灶层级</h2><div class="tw"><table><tr><th>形式</th><th>病灶</th><th>要点</th></tr>' +
      '<tr><td>单瘫</td><td>大脑皮质</td><td>对侧单肢；刺激性病灶引起 Jackson 癫痫</td></tr>' +
      '<tr><td>偏瘫</td><td>内囊</td><td>对侧均等性偏瘫 + 偏身感觉障碍 + 同向偏盲（三偏）</td></tr>' +
      '<tr><td>交叉瘫</td><td>脑干</td><td>病灶侧脑神经周围性瘫 + 对侧肢体中枢性瘫</td></tr>' +
      '<tr><td>四肢瘫</td><td>高颈髓 C1–4</td><td>四肢痉挛性瘫；膈神经（C3–5）受累 → 呼吸困难</td></tr>' +
      '<tr><td>上软下硬</td><td>颈膨大 C5–T2</td><td>双上肢弛缓性瘫 + 双下肢痉挛性瘫；C8–T1 受损 → Horner 征</td></tr>' +
      '<tr><td>截瘫</td><td>胸髓</td><td>双下肢痉挛性瘫 + 胸腹部感觉平面 + 括约肌障碍</td></tr>' +
      '<tr><td>双下肢软瘫</td><td>腰膨大 L1–S2</td><td>膝、踝反射消失</td></tr>' +
      '<tr><td>四肢远端软瘫</td><td>周围神经</td><td>多发性神经病：对称、远端重，手套-袜套样感觉障碍</td></tr></table></div>' +
      '<div class="box tip"><b class="t">三步定位</b>① 上瘫还是下瘫？② 分布：单肢、偏身、交叉、截瘫、四肢、远端？③ 伴随：脑神经、感觉平面、括约肌、失语、偏盲。</div>' +
      '<div class="box warn"><b class="t">易错</b>脊髓半切（Brown-Séquard）的瘫痪在病灶同侧，与脑部病变“对侧瘫”相反，详见 <a href="spinal.html#hemisection">脊髓页</a>。</div>',
    shock: '<h2>脊髓休克</h2><ul>' +
      '<li>脊髓急性严重损害（急性横贯性脊髓炎、外伤）后，损伤平面以下暂时：<b>弛缓性瘫痪、腱反射消失、病理征阴性、尿潴留</b></li>' +
      '<li>一般持续 <b>2–4 周</b>，之后逐渐出现肌张力增高、腱反射亢进、病理征阳性、反射性排尿</li>' +
      '<li>机制：突然失去高位中枢的易化作用</li>' +
      '<li>休克期越长，提示脊髓损害越重、预后越差；急性大面积脑卒中早期也可先表现为软瘫</li></ul>' +
      '<div class="box warn"><b class="t">易错</b>不能凭急性期软瘫判断为下运动神经元损害；急性起病 + 感觉平面 + 括约肌障碍更支持脊髓病变。</div>',
    power: '<h2>肌力 6 级（0–5 级）</h2><div class="tw"><table><tr><th>分级</th><th>表现</th></tr>' +
      '<tr><td>0</td><td>完全瘫痪，无肌肉收缩</td></tr><tr><td>1</td><td>可见肌肉收缩，但无肢体运动</td></tr>' +
      '<tr><td>2</td><td>肢体能在床面上水平移动，不能抵抗自身重力抬离床面</td></tr>' +
      '<tr><td>3</td><td>能抗重力抬离床面，不能抗阻力</td></tr><tr><td>4</td><td>能做抗阻力动作，但较正常差</td></tr><tr><td>5</td><td>正常肌力</td></tr></table></div>' +
      '<div class="box tip"><b class="t">口诀</b>0 不动、1 收缩、2 平移、3 抗重、4 抗阻、5 正常。</div>' +
      '<p>轻瘫检查：上肢平伸试验（瘫侧上肢旋前、下垂）、Barré 分指试验；下肢 Mingazzini 试验（瘫侧下肢逐渐下落）。</p>',
    tone: '<h2>肌张力增高的两种类型</h2><div class="tw"><table><tr><th></th><th>痉挛（折刀样）</th><th>强直（铅管样 / 齿轮样）</th></tr>' +
      '<tr><td>病变</td><td>锥体束（上运动神经元）</td><td>锥体外系（如帕金森病）</td></tr>' +
      '<tr><td>分布</td><td>上肢屈肌、下肢伸肌明显</td><td>屈肌和伸肌均增高</td></tr>' +
      '<tr><td>特点</td><td>开始阻力大、随后突然减小；速度依赖</td><td>全程均匀一致，与速度无关；伴震颤成齿轮样</td></tr>' +
      '<tr><td>伴随</td><td>腱反射亢进、病理征阳性</td><td>腱反射正常、病理征阴性</td></tr></table></div>' +
      '<div class="box warn"><b class="t">易错</b>“强直”专指锥体外系的铅管样、齿轮样；锥体束损害的肌张力增高叫“痉挛”。去皮质强直、去大脑强直是姿势，见 <a href="icp.html#posture">意识障碍页</a>。</div>',
    reflex: '<h2>常用反射的节段</h2><div class="tw"><table><tr><th>反射</th><th>节段</th><th>神经</th></tr>' +
      '<tr><td>肱二头肌反射</td><td>C5–6</td><td>肌皮神经</td></tr><tr><td>肱三头肌反射</td><td>C6–7</td><td>桡神经</td></tr>' +
      '<tr><td>桡骨膜反射（桡反射）</td><td>C5–8</td><td>桡神经</td></tr><tr><td>膝反射</td><td>L2–4</td><td>股神经</td></tr><tr><td>踝反射</td><td>S1–2</td><td>胫神经</td></tr>' +
      '<tr><td>腹壁反射</td><td>上 T7–8、中 T9–10、下 T11–12</td><td>肋间神经</td></tr><tr><td>提睾反射</td><td>L1–2</td><td>生殖股神经</td></tr>' +
      '<tr><td>跖反射</td><td>S1–2</td><td>胫神经</td></tr><tr><td>肛门反射</td><td>S4–5</td><td>肛尾神经</td></tr></table></div>' +
      '<div class="box tip"><b class="t">记忆</b>“56 二头、67 三头、234 膝、12 踝”。腱反射亢进 + 浅反射消失 → 锥体束损害。</div>',
    babinski: '<h2>病理征（锥体束征）</h2><ul>' +
      '<li><b>Babinski 征</b>：钝针沿足底外侧缘由后向前划至小趾根部再转向内侧 → 拇趾背伸，其余四趾扇形展开（最经典）</li>' +
      '<li>等位征（阳性表现同 Babinski）：<b>Chaddock</b>（外踝下方由后向前划）、<b>Oppenheim</b>（沿胫骨前缘自上而下推）、<b>Gordon</b>（挤压腓肠肌）</li>' +
      '<li>上肢：<b>Hoffmann 征</b>，弹刮中指指甲 → 拇指屈曲内收、其余各指屈曲</li></ul>' +
      '<div class="box warn"><b class="t">易错</b>1 岁半以内婴幼儿锥体束髓鞘未发育完善，Babinski 征阳性可为生理现象。Kernig、Brudzinski 是脑膜刺激征，不是病理征。</div>'
  };
  Sh.mount({
    title: '运动系统与瘫痪定位',
    sub: '锥体束全程与倒人状排列；上、下运动神经元瘫痪的机制与鉴别；按瘫痪分布定层级；脊髓休克；肌力、肌张力、反射节段与病理征',
    items: ITEMS, defaultId: 'umn', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      [['mA', 'var(--acc)'], ['mB', 'var(--stt)'], ['mO', 'var(--org)'], ['mM', 'var(--mut)']].forEach(function (m) {
        var mk = S('marker', { id: m[0], viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
        S('path', { d: 'M0,0 L10,5 L0,10 Z', style: 'fill:' + m[1] }, mk);
      });
      var hp = S('pattern', { id: 'mHatch', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d);
      S('rect', { x: 0, y: 0, width: 2.6, height: 7, style: 'fill:var(--stt)' }, hp);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '上下运动神经元瘫'
  });
})();
