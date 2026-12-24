(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'radial', name: '桡神经麻痹：垂腕', short: '桡神经', group: '单神经病', cap: '肱骨中段骨折、腋杖压迫：伸腕、伸指、伸拇不能（垂腕）；虎口背侧感觉减退', tourMs: 10000 },
    { id: 'ulnar', name: '尺神经麻痹：爪形手', short: '尺神经', group: '单神经病', cap: '肘部尺神经沟受压：环指、小指呈爪形，骨间肌、小鱼际萎缩；Froment 征阳性；小指和环指尺侧半麻木', tourMs: 11000 },
    { id: 'median', name: '正中神经麻痹：猿手与腕管综合征', short: '正中神经', group: '单神经病', cap: '大鱼际萎缩、拇指不能对掌（猿手）；腕管综合征：桡侧 3 个半手指夜间麻痛，Tinel 征、Phalen 试验阳性', tourMs: 12000 },
    { id: 'foot', name: '腓总神经与胫神经：足下垂 vs 不能踮脚', short: '腓总/胫神经', group: '单神经病', cap: '腓总神经（腓骨小头）：足下垂内翻、跨阈步态、小腿外侧和足背麻；胫神经：不能跖屈、足底麻', tourMs: 11000 },
    { id: 'roots', name: '神经根定位：C5–C8 与 L4–S1', short: '神经根定位', group: '神经根', cap: 'C6 拇指、C7 中指、C8 小指；L4 小腿内侧 + 膝反射、L5 足背和拇趾 + 拇背伸、S1 足外侧 + 踝反射', tourMs: 15000 },
    { id: 'sciatica', name: '坐骨神经痛与直腿抬高试验', short: '坐骨神经痛', group: '神经根', cap: '根性多因腰椎间盘突出：沿臀、大腿后、小腿后外侧放射；直腿抬高不到 70° 即出现放射痛为阳性', tourMs: 11000 },
    { id: 'poly', name: '多发性神经病：手套-袜套与神经传导', short: '多发性神经病', group: '多发性', cap: '四肢远端对称性感觉、运动、自主神经障碍；轴索损害看波幅下降，脱髓鞘看传导速度减慢', tourMs: 11000 },
    { id: 'cidp', name: 'GBS vs CIDP：4 周还是 8 周', short: 'GBS vs CIDP', group: '多发性', cap: 'GBS 急性、4 周内达高峰、单相，激素无效；CIDP 进展超过 8 周或复发，激素有效', tourMs: 10000 }
  ];
  var QUIZ = [
    { q: '肱骨中段骨折后出现垂腕，损伤的是', o: ['正中神经', '尺神经', '桡神经', '腋神经', '肌皮神经'], a: 2, why: '桡神经绕肱骨桡神经沟走行，损伤后伸腕、伸指、伸拇不能，虎口背侧感觉减退。', id: 'radial' },
    { q: '爪形手（环指、小指掌指关节过伸、指间关节屈曲）见于', o: ['桡神经损伤', '尺神经损伤', '正中神经损伤', '腋神经损伤', '臂丛上干损伤'], a: 1, why: '骨间肌和第 3、4 蚓状肌瘫痪；Froment 征阳性。', id: 'ulnar' },
    { q: 'Froment 征阳性提示', o: ['桡神经麻痹', '尺神经麻痹（拇收肌无力）', '正中神经麻痹', '腕管综合征', 'C5 神经根病'], a: 1, why: '用拇指、示指夹纸时拇指指间关节屈曲（用拇长屈肌代偿拇收肌）。', id: 'ulnar' },
    { q: '大鱼际萎缩、拇指不能对掌，称为', o: ['爪形手', '猿手', '垂腕', '鹰爪手', '餐叉样畸形'], a: 1, why: '正中神经支配拇短展肌、拇对掌肌等大鱼际肌；见于腕管综合征晚期。', id: 'median' },
    { q: '中年女性，夜间手麻醒来，桡侧 3 个半手指麻木，甩手后缓解，最可能是', o: ['颈椎病', '腕管综合征', '尺神经炎', '多发性神经病', '雷诺病'], a: 1, why: '腕管内正中神经受压；Tinel 征、Phalen 试验阳性，神经传导示腕部正中神经潜伏期延长。', id: 'median' },
    { q: '腓骨小头处受压后足不能背屈、跨阈步态，损伤的是', o: ['胫神经', '腓总神经', '股神经', '闭孔神经', '坐骨神经主干'], a: 1, why: '腓总神经绕腓骨颈表浅走行，易受压（盘腿、石膏）；足下垂内翻，小腿外侧和足背感觉减退。', id: 'foot' },
    { q: '不能用足尖站立、足底感觉减退，损伤的是', o: ['腓总神经', '胫神经', '股神经', '腓浅神经', '隐神经'], a: 1, why: '胫神经支配小腿后群（跖屈）和足底感觉；踝反射减弱。', id: 'foot' },
    { q: 'L5 神经根受压最典型的表现是', o: ['膝反射消失', '踝反射消失', '拇趾背伸无力、足背感觉减退', '小指麻木', '大腿前侧麻木'], a: 2, why: 'L4/5 椎间盘突出压迫 L5 根：小腿外侧、足背、拇趾麻木，拇长伸肌无力，反射多正常。', id: 'roots' },
    { q: '踝反射消失、足外侧和足底麻木，受累神经根是', o: ['L3', 'L4', 'L5', 'S1', 'S3'], a: 3, why: 'L5/S1 椎间盘突出压迫 S1 根：足跖屈无力，踝反射减弱或消失。', id: 'roots' },
    { q: '中指麻木、伸肘无力、肱三头肌反射减弱，受累的是', o: ['C5', 'C6', 'C7', 'C8', 'T1'], a: 2, why: 'C6/7 椎间盘突出压迫 C7 根。C6：拇指、桡骨膜反射；C8：小指、手内在肌。', id: 'roots' },
    { q: '直腿抬高试验（Lasègue 征）阳性最常见于', o: ['蛛网膜下腔出血', '腰椎间盘突出症', '脑膜炎', '股神经痛', '髋关节炎'], a: 1, why: '牵拉坐骨神经根引起放射痛；抬高不到 70° 即出现沿下肢后侧的放射痛为阳性。', id: 'sciatica' },
    { q: '多发性神经病最典型的感觉障碍是', o: ['偏身型', '节段型', '手套-袜套样', '交叉型', '鞍区'], a: 2, why: '四肢远端对称，常伴远端无力、腱反射减弱和自主神经障碍；糖尿病最常见。', id: 'poly' },
    { q: '神经传导检查以传导速度明显减慢、远端潜伏期延长为主，提示', o: ['轴索损害', '脱髓鞘病变', '肌源性损害', '神经肌肉接头病', '前角细胞病'], a: 1, why: '脱髓鞘：速度慢、潜伏期长、传导阻滞、波形离散；轴索损害：波幅下降而速度基本正常。', id: 'poly' },
    { q: '四肢无力进行性加重已 3 个月，脑脊液蛋白-细胞分离，糖皮质激素治疗有效，最可能是', o: ['GBS', 'CIDP', '重症肌无力', '多发性肌炎', '运动神经元病'], a: 1, why: 'CIDP：进展超过 8 周或反复发作，激素有效；GBS 在 4 周内达高峰，激素无效。', id: 'cidp' }
  ];
  var L = {}, seq = null;
  var R = { radial: rRadial, ulnar: rUlnar, median: rMedian, foot: rFoot, roots: rRoots, sciatica: rSci, poly: rPoly, cidp: rCidp };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + 6; }); return y; }
  function panel(g, x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, g); if (t) T(g, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function zap(g, x, y, s) { return S('path', { d: 'M' + x + ',' + y + ' l' + 6 * s + ',' + 7 * s + ' l' + -5 * s + ',' + 2 * s + ' l' + 7 * s + ',' + 9 * s, class: 'zap' }, g); }

  /* ---------- 手掌（右手掌面，拇指在画面左） ---------- */
  function Palm(g, x, y, s, mirror) { return window.Atlas.hand(S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (mirror ? -s : s) + ',' + s + ')' }, g), { dorsal: !!mirror }); }

  /* ---------- 桡神经 ---------- */
  function sideArm(g, x, y, s) { return window.Atlas.sideArm(S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g)); }
  function rRadial() {
    var g = L.root;
    title('桡神经：伸肌全军覆没 → 抬不起手腕');
    panel(g, 20, 50, 560, 316, '让患者平举前臂、用力伸腕伸指');
    var A = [{ y: 146, t: '正常：手腕、手指能抬起', c: 'var(--ok)', w: -32, f: -6 }, { y: 246, t: '桡神经麻痹：垂腕、垂指', c: 'var(--lesion)', w: 62, f: 22 }];
    seq.arms = A.map(function (a) { var o = sideArm(g, 300, a.y, 1); T(g, 36, a.y - 34, a.t, { 'font-size': 14, class: 't-b', fill: a.c }); return { o: o, a: a }; });
    panel(g, 600, 50, 340, 316, '感觉障碍：手背虎口区', 'var(--stt)');
    var p = Palm(g, 770, 296, .95, true);
    p.shade(['thumb', '0:L'], .85); p.shade(['pR'], .5);
    T(g, 616, 100, '右手手背观（拇指在右）', { 'font-size': 12, class: 't-mut' });
    var y = bullets(g, 36, 400, ['好发：肱骨中段骨折（桡神经沟）、腋杖压迫、醉酒后上臂压在椅背上（“星期六晚上麻痹”）', '高位损伤（腋部）：连伸肘也不能；肱骨中段：伸肘保留，伸腕、伸指、伸拇不能', '感觉：手背桡侧、虎口区（第 1、2 掌骨间背侧）最明显'], 880, 14);
    seq.tick = function (t) {
      var u = t % 5000, f = u < 600 ? 0 : u < 1600 ? ease((u - 600) / 1000) : u < 4000 ? 1 : 1 - ease((u - 4000) / 800);
      seq.arms.forEach(function (o, i) { var a = o.a; o.o.set(i ? lerp(40, a.w, f) : lerp(0, a.w, f), i ? lerp(10, a.f, f) : lerp(0, a.f, f)); });
    };
  }

  /* ---------- 尺神经 ---------- */
  function rUlnar() {
    var g = L.root;
    title('尺神经：手内在肌瘫痪 → 爪形手');
    panel(g, 20, 50, 300, 330, '爪形手（右手掌面）', 'var(--lesion)');
    var p = Palm(g, 170, 300, 1);
    panel(g, 330, 50, 300, 330, 'Froment 征：夹纸试验', 'var(--cn)');
    var FR = [{ y: 190, t: '正常：拇指伸直，用指腹夹紧', c: 'var(--ok)', bend: 0 }, { y: 316, t: '尺神经麻痹：拇指末节屈曲', c: 'var(--lesion)', bend: 1 }].map(function (o) {
      var x0 = 350, y = o.y;
      S('rect', { x: x0 + 120, y: y - 8, width: 140, height: 8, class: 'paper' }, g);
      var th = window.Atlas.pinch(g, x0, y);
      T(g, 346, y - 50, o.t, { 'font-size': 13.5, class: 't-b', fill: o.c });
      return { th: th, o: o, x0: x0 };
    });
    panel(g, 640, 50, 300, 330, '感觉障碍', 'var(--stt)');
    var ps = Palm(g, 790, 300, .95);
    ps.shade(['3', '2:U', 'pU'], .9);
    T(g, 656, 102, '小指、环指尺侧半及手掌尺侧', { 'font-size': 13, class: 't-mut' });
    bullets(g, 36, 410, ['好发：肘部尺神经沟（肘管综合征、肘外伤）、腕部尺管', '环指、小指掌指关节过伸、指间关节屈曲（骨间肌和第 3、4 蚓状肌瘫）；手指不能并拢、分开', '骨间肌、小鱼际萎缩（手背掌骨间凹陷）；拇收肌无力 → Froment 征阳性'], 880, 14);
    seq.tick = function (t) {
      var f = ease((t - 400) / 1600);
      p.fingers[2].set(.62 * f); p.fingers[3].set(.8 * f); p.fingers[1].set(.15 * f); p.atrophy('hypo', f);
      FR.forEach(function (o) {
        var y = o.o.y, x0 = o.x0, b = o.o.bend * f;
        o.th(b);
      });
    };
  }

  /* ---------- 正中神经 ---------- */
  function rMedian() {
    var g = L.root;
    title('正中神经：拇指不能对掌（猿手）；腕管是最常见的卡压点');
    panel(g, 20, 50, 300, 330, '对掌试验：拇指去碰小指', 'var(--ok)');
    var n = Palm(g, 104, 300, .82), a = Palm(g, 244, 300, .82);
    T(g, 104, 116, '正常', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--ok)' });
    T(g, 244, 116, '猿手', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
    panel(g, 330, 50, 300, 330, '腕管综合征：两个诱发试验', 'var(--dor)');
    // Tinel
    var tp = Palm(g, 420, 272, .62); tp.shade(['thumb', '0', '1', '2:L'], .0);
    var ham = S('g', null, g); S('line', { x1: 470, y1: 236, x2: 438, y2: 300, stroke: '#7d8a90', 'stroke-width': 4, 'stroke-linecap': 'round' }, ham); S('rect', { x: 424, y: 296, width: 24, height: 12, rx: 3, class: 'ham', transform: 'rotate(-30 436 302)' }, ham);
    var zz = [[392, 166], [402, 152], [416, 146]].map(function (p) { return zap(g, p[0], p[1], .9); });
    T(g, 410, 344, 'Tinel 征', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' });
    T(g, 410, 362, '叩击腕部 → 手指麻痛', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    // Phalen
    var ph = S('g', null, g);
    S('rect', { x: 486, y: 150, width: 140, height: 170 }, S('clipPath', { id: 'nPh' }, g)); ph.setAttribute('clip-path', 'url(#nPh)');
    [-1, 1].forEach(function (sd) { window.Atlas.sideArm(S('g', { transform: 'translate(' + (558 + sd * 6.5) + ',218) scale(' + (-sd * .56) + ',.56)' }, ph)).set(88, 2); });
    T(g, 562, 344, 'Phalen 试验', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' });
    T(g, 562, 362, '手背相贴屈腕 1 分钟', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    panel(g, 640, 50, 300, 330, '感觉障碍', 'var(--stt)');
    var ps = Palm(g, 790, 300, .95); ps.shade(['thumb', '0', '1', '2:L', 'pR'], .9);
    T(g, 656, 102, '拇、示、中指及环指桡侧半（掌面）', { 'font-size': 13, class: 't-mut' });
    bullets(g, 36, 410, ['腕管综合征：最常见的卡压性神经病，中年女性、妊娠、甲减、类风湿；夜间麻醒、甩手后缓解', '晚期大鱼际（拇短展肌、拇对掌肌）萎缩 → 猿手；肌电图：腕部正中神经远端潜伏期延长', '高位（肘以上）损伤还会出现前臂旋前、屈腕、屈指无力（握拳时示指、中指不能屈曲）'], 880, 14);
    seq.tick = function (t) {
      var u = t % 4600, f = u < 500 ? 0 : u < 1700 ? ease((u - 500) / 1200) : u < 3600 ? 1 : 1 - ease((u - 3600) / 800);
      n.thumb(lerp(-42, 46, f), lerp(-40, -26, f), lerp(-26, -44, f), lerp(1, .86, f)); n.fingers[3].set(.35 * f);
      a.thumb(lerp(-14, -6, f), -44, -30, 1); a.atrophy('thenar', 1); a.fingers[3].set(.35 * f);
      var tap = (t % 1400) < 300;
      ham.setAttribute('transform', 'rotate(' + (tap ? 0 : -14) + ' 470 236)');
      zz.forEach(function (z, i) { z.setAttribute('opacity', tap || (t % 1400) < 700 ? 1 : 0); });
      tp.shade(['thumb', '0', '1', '2:L'], (t % 1400) < 800 ? .85 : .15);
    };
  }

  /* ---------- 腓总 vs 胫 ---------- */
  function SideFoot(g, x, y, s) { return window.Atlas.sideFoot(S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g)); }
  function rFoot() {
    var g = L.root;
    title('腓总神经管“勾脚”，胫神经管“踮脚”');
    var C = [{ x: 20, t: '腓总神经麻痹', s: '腓骨小头处受压（盘腿、石膏、外伤）', c: 'var(--lesion)' }, { x: 490, t: '胫神经麻痹', s: '腘窝、内踝后（踝管）损伤', c: 'var(--cn)' }];
    C.forEach(function (c) { panel(g, c.x, 50, 450, 330, c.t, c.c); T(g, c.x + 16, 98, c.s, { 'font-size': 12.5, class: 't-mut' }); });
    var p1 = SideFoot(g, 140, 330, .95), p1n = SideFoot(g, 330, 330, .95); p1.shade('lat', .85); p1.shade('dor', .85);
    var p2 = SideFoot(g, 610, 330, .95), p2n = SideFoot(g, 800, 330, .95); p2.shade('sole', .9);
    T(g, 204, 200, '患侧', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' }); T(g, 394, 200, '健侧', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--ok)' });
    T(g, 674, 200, '患侧', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' }); T(g, 864, 200, '健侧', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: 'var(--ok)' });
    var l1 = T(g, 456, 76, '', { 'font-size': 14, 'text-anchor': 'end', class: 't-b' }), l2 = T(g, 926, 76, '', { 'font-size': 14, 'text-anchor': 'end', class: 't-b' });
    var tb = S('g', null, g);
    S('rect', { x: 20, y: 392, width: 920, height: 138, rx: 12, class: 'pc' }, tb);
    var rows = [['', '腓总神经', '胫神经'], ['运动', '足背屈、伸趾、足外翻不能 → 足下垂内翻（马蹄内翻足）', '足跖屈、屈趾、足内翻不能 → 不能用足尖站立（仰趾足）'], ['步态', '跨阈步态（高抬腿、足尖先着地）', '足跟着地行走，推进无力'], ['感觉', '小腿前外侧、足背', '足底'], ['反射', '一般正常', '踝反射减弱或消失']];
    rows.forEach(function (r, i) { var y = 414 + i * 25; T(tb, 36, y, r[0], { 'font-size': 13, class: i ? 't-mut' : 't-b' }); T(tb, 96, y, r[1], { 'font-size': 13.5, class: i ? '' : 't-b', fill: i ? null : 'var(--lesion)' }); T(tb, 540, y, r[2], { 'font-size': 13.5, class: i ? '' : 't-b', fill: i ? null : 'var(--cn)' }); });
    seq.tick = function (t) {
      var u = t % 6000, up = u < 3000, f = up ? (u < 400 ? 0 : u < 1300 ? ease((u - 400) / 900) : u < 2600 ? 1 : 1 - ease((u - 2600) / 400)) : (u < 3400 ? 0 : u < 4300 ? ease((u - 3400) / 900) : u < 5600 ? 1 : 1 - ease((u - 5600) / 400));
      if (up) { p1.set(lerp(28, 30, f)); p1n.set(lerp(0, -24, f)); p2.set(lerp(0, -22, f)); p2n.set(lerp(0, -24, f)); l1.textContent = '用力勾脚（背屈）：患侧抬不起来'; l1.setAttribute('fill', 'var(--lesion)'); l2.textContent = '用力勾脚：两侧都能'; l2.setAttribute('fill', 'var(--ok)'); }
      else { p1.set(lerp(28, 40, f)); p1n.set(lerp(0, 34, f)); p2.set(lerp(0, 4, f)); p2n.set(lerp(0, 34, f)); l1.textContent = '用力踩（跖屈）：能'; l1.setAttribute('fill', 'var(--ok)'); l2.textContent = '用力踩（跖屈）：患侧踩不下去'; l2.setAttribute('fill', 'var(--lesion)'); }
    };
  }

  /* ---------- 神经根 ---------- */
  /* ---------- 神经根定位：右上肢外展（掌心向前、拇指朝上）和右下肢正面，皮节色带裁在肢体轮廓里 ---------- */
  function plateRoots(g, AG) {
    var A = window.Atlas, SK = 'var(--skin)', dk = A.mx(SK, 42, '#4a1c10'), LT = '#fff4e6';
    var DF = S('defs', null, g); [['rtA', 0, 1, 0, 0], ['rtL', 0, 0, 0, 1]].forEach(function (m) { var gr = S('linearGradient', { id: m[0] + 'g', x1: 0, y1: 0, x2: m[1] ? 1 : 0, y2: m[1] ? 0 : 1 }, DF); (m[1] ? [[0, 1], [.92, 1], [1, 0]] : [[0, 0], [.06, 1], [1, 1]]).forEach(function (s) { S('stop', { offset: s[0], 'stop-color': '#fff', 'stop-opacity': s[1] }, gr); }); });
    S('rect', { x: -10, y: 40, width: 388, height: 200, fill: 'url(#rtAg)' }, S('mask', { id: 'rtA', maskUnits: 'userSpaceOnUse', x: -10, y: 40, width: 388, height: 200 }, DF)); S('rect', { x: 600, y: 82, width: 190, height: 450, fill: 'url(#rtLg)' }, S('mask', { id: 'rtL', maskUnits: 'userSpaceOnUse', x: 600, y: 82, width: 190, height: 450 }, DF));
    function limb(P, mask, id, r) {   // 一条肢体：皮肤层、细节层、裁切轮廓
      var W = S('g', { class: 'flat', mask: 'url(#' + mask + ')' }, P), M = A.flesh(W, r), cp = S('clipPath', { id: id }, W);
      return { W: W, M: M, add: function (d, t) { S('path', t ? { d: d, transform: t } : { d: d }, M); S('path', t ? { d: d, transform: t } : { d: d }, cp); }, clip: function (d, t) { S('path', { d: d, transform: t }, cp); } };
    }
    // 上肢
    var a = limb(AG, 'rtA', 'armC', 3), HT = 'translate(112,153.5) rotate(-90) scale(-.43,.43)';
    a.add('M378,70 C369,73 364,82 361,93 C353,105 338,108 322,112 C304,114 288,118 270,124 C252,130 236,131 220,133 C204,127 180,128 160,134.5 C142,140 128,141 108,141.6 L108,165.4 C130,166 158,172 184,174 C200,173 208,170 216,170 C236,170 252,178 276,180 C294,181 306,181 316,183 C323,192 327,206 329,226 L378,226 Z');
    var tmp = S('g', null, a.W), H = A.hand(tmp, {}), W = H.g, HM = W.childNodes[0]; H.thumb(-64);
    [].slice.call(HM.childNodes).forEach(function (p) { a.add(p.getAttribute('d'), HT + ' ' + (p.getAttribute('transform') || '')); }); W.removeChild(HM); var tp = W.querySelectorAll('g'), th = null; [].forEach.call(W.childNodes, function (n) { if (n.tagName === 'g' && n.style.filter && n.getAttribute('transform')) th = n; });
    if (th) a.clip(th.querySelector('path').getAttribute('d'), HT + ' ' + th.getAttribute('transform'));
    var D = S('g', null, a.W); a.W.insertBefore(D, tmp); tmp.setAttribute('transform', HT);
    A.soft(D, 'M326,120 C304,122 284,128 262,134 C240,139 226,140 212,140', LT, 7, .3, 3.2); A.soft(D, 'M196,137 C176,137 156,142 126,147', LT, 6, .28, 2.8); A.soft(D, 'M312,176 C286,174 258,172 222,165 C196,168 160,166 122,161', dk, 6, .26, 3); A.soft(D, 'M222,140 C216,148 215,156 219,165', dk, 2, .3, 1.2); A.soft(D, 'M226,142 C221,149 221,157 224,163', dk, 1.2, .3, .6);
    A.soft(D, 'M300,122 C290,134 286,146 288,158', dk, 3, .16, 2); A.soft(D, 'M316,183 C322,176 330,170 338,166', dk, 2.4, .5, 1.2); A.soft(D, 'M362,96 C356,106 346,112 332,116', LT, 4, .24, 2.4); A.soft(D, 'M340,128 C352,122 364,118 378,116', dk, 2.4, .22, 1.4);
    // 下肢
    var l = limb(g, 'rtL', 'legC', 4.4), FT = 'translate(690.5,457) rotate(180) scale(.68,.57)';
    l.add('M647,78 C642,130 649,190 660,234 C663,250 660,262 661,276 C653,298 652,326 659,356 C665,386 672,410 673,430 C670,442 670,452 675,462 L708,460 C713,447 712,438 707.5,427 C708,406 714,382 720,352 C727,322 725,294 718,272 C722,256 726,244 724,230 C732,190 739,130 738,78 Z');
    var ft = A.footTop(S('g', null, l.W)), FW = ft.g, FM = FW.childNodes[0], FD = FW.childNodes[1];
    [].slice.call(FM.childNodes).forEach(function (p) { if (p.tagName === 'path') l.add(p.getAttribute('d'), FT); else l.add(p.firstChild.getAttribute('d'), FT + ' ' + p.getAttribute('transform')); });
    FW.removeChild(FM); FW.setAttribute('transform', FT); var LD = S('g', null, l.W);
    A.soft(LD, 'M668,96 C664,140 670,190 680,226', LT, 13, .22, 6); A.soft(LD, 'M728,110 C726,160 720,200 714,228', dk, 9, .22, 5); A.soft(LD, 'M690,120 C690,160 692,200 694,228', dk, 5, .12, 3.4);
    S('ellipse', { cx: 689, cy: 252, rx: 14, ry: 16, fill: LT, 'fill-opacity': .28, filter: A.blur(5) }, LD); A.soft(LD, 'M672,240 C668,252 670,264 678,272 M708,238 C712,250 710,264 702,272', dk, 2.4, .32, 1.4); A.soft(LD, 'M676,276 C684,282 696,282 704,276', dk, 2.2, .3, 1.4);
    A.soft(LD, 'M688,284 C689,330 690,380 691,424', LT, 7, .3, 3.2); A.soft(LD, 'M700,286 C706,330 702,376 698,418', dk, 6, .2, 3.4); A.soft(LD, 'M664,300 C661,330 666,370 676,410', dk, 5, .18, 3); [[677, 447, .3], [705, 441, .34]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 4, ry: 5, fill: LT, 'fill-opacity': p[2], filter: A.blur(1.6) }, LD); });
    return function (k, d, col, arm) { var o = S('g', null, arm ? AG : g), c = S('g', { mask: 'url(#' + (arm ? 'rtA' : 'rtL') + ')' }, o), q = S('g', { 'clip-path': 'url(#' + (arm ? 'armC' : 'legC') + ')' }, c), e = S('path', { d: d, class: 'band flat', fill: col, 'fill-opacity': .5 }, q); e.glow = o; return e; };
  }
  function rRoots() {
    var g = L.root;
    title('神经根定位：一根神经根 = 一条皮节 + 一组肌肉 + 一个反射');
    var B = {};
    var AG = S('g', { transform: 'translate(-6,-50) scale(1.5)' }, g);
    var mk = plateRoots(g, AG); function band(k, d, col, P) { B[k] = B[k] || []; var e = mk(k, d, col, !!P); B[k].push(e); return e; }
    var C = { C5: 'var(--mot)', C6: 'var(--sym)', C7: 'var(--ok)', C8: 'var(--stt)', T1: 'var(--cn)', L4: 'var(--mot)', L5: 'var(--ok)', S1: 'var(--stt)', L23: 'var(--bg2)' };
    // 上肢（外展、掌心向前，拇指朝上）
    band('C5', 'M334,90 C322,112 320,134 325,151 L214,151 L214,90 Z', C.C5, AG); band('T1', 'M325,151 L214,151 L214,200 L300,200 L316,185 C319,174 321,162 325,151 Z', C.T1, AG);
    band('C6', 'M214,100 L60,90 L69,143.5 L112,148 L214,151 Z', C.C6, AG); band('C8', 'M214,151 L112,157 L66,153.5 L10,153.5 L10,210 L214,210 Z', C.C8, AG);
    band('C7', 'M112,148 L69,143.5 L62,118 L10,118 L10,153.5 L66,153.5 L112,157 Z', C.C7, AG);
    T(g, 280, 66, '上肢（外展，掌心向前，拇指朝上）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    T(AG, 82, 101, '拇指', { 'font-size': 9, class: 't-mut' }); T(AG, 10, 151.5, '中指', { 'font-size': 9, class: 't-mut' }); T(AG, 24, 184, '小指', { 'font-size': 9, class: 't-mut' });
    // 下肢（右下肢前面观：外侧在画面左）
    band('L23', 'M630,70 L760,70 L760,264 L630,270 Z', C.L23);
    band('L4', 'M692,268 L760,264 L760,468 L710,468 C700,452 693,438 692,420 Z', C.L4);
    band('L5', 'M630,270 L692,268 L692,420 C693,438 700,452 710,468 L760,468 L760,530 L676,530 C680,502 676,482 664,464 L630,438 Z', C.L5);
    band('S1', 'M630,438 L664,464 C676,482 680,502 676,530 L630,530 Z', C.S1);
    T(g, 690, 74, '右下肢前面观（外侧在画面左）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    T(g, 722, 506, '拇趾', { 'font-size': 11.5, class: 't-mut' }); T(g, 616, 498, '小趾侧', { 'font-size': 11.5, class: 't-mut' });
    T(g, 692, 180, 'L2–3', { 'font-size': 12, 'text-anchor': 'middle', class: 't-b halo' });
    var LB = { C5: [272, 144], T1: [272, 168], C6: [160, 146], C8: [160, 164], C7: [88, 152], L4: [705, 360], L5: [676, 360], S1: [650, 474] };
    for (var k in LB) T(/^C|^T/.test(k) ? AG : g, LB[k][0], LB[k][1], k, { 'font-size': /^C|^T/.test(k) ? 9.5 : 12, 'text-anchor': 'middle', class: 't-b halo', style: 'stroke-width:' + (/^C|^T/.test(k) ? 2 : 3) });
    var INFO = [
      ['C5', '上臂外侧', '三角肌（肩外展）、肱二头肌', '肱二头肌反射', 'C4/5 椎间盘'],
      ['C6', '前臂外侧、拇指', '肱二头肌、桡侧伸腕肌', '桡骨膜反射', 'C5/6 椎间盘（最常见之一）'],
      ['C7', '中指', '肱三头肌（伸肘）、屈腕', '肱三头肌反射', 'C6/7 椎间盘（最常见之一）'],
      ['C8', '前臂内侧、小指', '屈指肌、手内在肌', '—', 'C7/T1 椎间盘'],
      ['L4', '小腿内侧、内踝', '股四头肌（伸膝）、胫前肌', '膝反射', 'L3/4 椎间盘'],
      ['L5', '小腿外侧、足背、拇趾', '拇长伸肌（拇趾背伸）、足背屈', '无可靠反射', 'L4/5 椎间盘（最常见）'],
      ['S1', '足外侧、足底、小趾', '腓肠肌（足跖屈）', '踝反射', 'L5/S1 椎间盘（最常见）']
    ];
    var card = S('g', null, g);
    S('rect', { x: 20, y: 300, width: 560, height: 230, rx: 12, class: 'pc' }, card);
    var cR = T(card, 40, 340, '', { 'font-size': 30, class: 't-b' });
    var lines = [0, 1, 2, 3].map(function (i) { var y = 386 + i * 34; T(card, 40, y, ['感觉', '运动', '反射', '常见病因'][i], { 'font-size': 13, class: 't-mut' }); return T(card, 120, y, '', { 'font-size': 15 }); });
    var tbl = S('g', null, g);
    S('rect', { x: 796, y: 84, width: 144, height: 446, rx: 12, class: 'pc' }, tbl);
    T(tbl, 868, 108, '快速记忆', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' });
    var MEM = [['C6', '拇指'], ['C7', '中指'], ['C8', '小指'], ['L4', '膝反射'], ['L5', '拇背伸'], ['S1', '踝反射']];
    var mrows = MEM.map(function (m, i) { var y = 150 + i * 60, G2 = S('g', null, tbl); T(G2, 868, y, m[0], { 'font-size': 20, 'text-anchor': 'middle', class: 't-b', fill: C[m[0]] }); T(G2, 868, y + 22, m[1], { 'font-size': 13, 'text-anchor': 'middle' }); return { g: G2, k: m[0] }; });
    var cur = -1;
    function setK(i) {
      cur = i; var r = INFO[i];
      for (var b in B) B[b].forEach(function (e) { e.setAttribute('class', 'band' + (b === r[0] ? ' on' : '')); e.setAttribute('fill-opacity', b === r[0] ? .76 : .36); e.glow.style.filter = b === r[0] ? 'drop-shadow(0 0 .9px var(--ink)) drop-shadow(0 0 .9px var(--ink))' : ''; });
      cR.textContent = r[0] + ' 神经根'; cR.setAttribute('fill', C[r[0]]);
      lines.forEach(function (l, j) { l.textContent = r[j + 1]; });
      mrows.forEach(function (m) { m.g.setAttribute('opacity', m.k === r[0] ? 1 : .45); });
    }
    seq.tick = function (t) { var k = Math.floor(t / 2000) % INFO.length; if (k !== cur) setK(k); };
  }

  /* ---------- 坐骨神经痛 ---------- */
  function rSci() {
    var g = L.root;
    title('直腿抬高试验（Lasègue 征）：牵拉坐骨神经根');
    panel(g, 20, 50, 600, 330);
    S('rect', { x: 40, y: 300, width: 560, height: 14, rx: 4, class: 'bed' }, g);
    var H = { x: 200, y: 288 };
    window.Atlas.supineLeg(S('g', { opacity: .7 }, g), H.x, H.y, 250, { t: .8 });
    var leg = S('g', null, g); window.Atlas.supineLeg(leg, H.x, H.y, 250, { t: .8 }); window.Atlas.supineBody(g, H.x, H.y, 107);
    var nv = S('path', { d: 'M' + (H.x - 20) + ',' + (H.y + 8) + ' L' + (H.x + 240) + ',' + (H.y + 9), class: 'sci', opacity: 0 }, leg);
    window.Atlas.cup(leg, H.x + 240, H.y + 11, .9);
    var arc = S('path', { fill: 'none', stroke: 'var(--mut)', 'stroke-width': 1.5 }, g);
    var deg = T(g, H.x + 130, H.y - 30, '', { 'font-size': 18, class: 't-b' });
    S('path', { d: 'M' + H.x + ',' + H.y + ' L' + (H.x + 214 * Math.cos(70 * Math.PI / 180)) + ',' + (H.y - 214 * Math.sin(70 * Math.PI / 180)), stroke: 'var(--ok)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, g);
    T(g, H.x + 66, H.y - 200, '正常可抬高 70° 以上', { 'font-size': 13, 'text-anchor': 'end', fill: 'var(--ok)', class: 't-b' });
    var pain = S('g', { opacity: 0 }, g); zap(pain, 160, 244, 1.3); zap(pain, 180, 236, 1.1);
    var plab = T(g, 40, 150, '', { 'font-size': 15, class: 't-b' });
    panel(g, 640, 50, 300, 330, '根性 vs 干性坐骨神经痛', 'var(--acc)');
    var y = 100;
    [['根性（最常见）', '腰椎间盘突出（L4/5、L5/S1）；腰痛 + 沿臀、大腿后、小腿后外侧放射；咳嗽、喷嚏、用力时加重；直腿抬高试验阳性'], ['干性', '梨状肌综合征、臀部外伤、注射；臀部以下痛，坐骨神经干压痛点明显，腰部症状轻']].forEach(function (r) { T(g, 656, y, r[0], { 'font-size': 14.5, class: 't-b' }); y = Sh.block(g, 656, y + 22, r[1], { size: 13, width: 268 }) + 16; });
    bullets(g, 36, 410, ['操作：仰卧、膝伸直，检查者托起足跟缓慢抬高；抬高不到 70° 即出现沿下肢后侧的放射痛为阳性', '加强试验（Bragard）：抬到疼痛角度稍放低，再背屈踝关节 → 疼痛再现', '与 Kernig 征区别：Kernig 是屈髋屈膝 90° 后伸膝，提示脑膜刺激；双侧阳性 + 颈强直 → 想脑膜炎、SAH'], 880, 14);
    seq.tick = function (t) {
      var u = t % 7000, a = u < 2200 ? 46 * ease(u / 2200) : u < 5800 ? 46 : 46 * (1 - ease((u - 5800) / 1000));
      leg.setAttribute('transform', 'rotate(' + (-a).toFixed(1) + ' ' + H.x + ' ' + H.y + ')');
      var r = 90, ex = H.x + r * Math.cos(a * Math.PI / 180), ey = H.y - r * Math.sin(a * Math.PI / 180);
      arc.setAttribute('d', 'M' + (H.x + r) + ',' + H.y + ' A' + r + ',' + r + ' 0 0,0 ' + ex.toFixed(1) + ',' + ey.toFixed(1));
      deg.textContent = Math.round(a) + '°';
      var hurt = a > 38; deg.setAttribute('fill', hurt ? 'var(--lesion)' : 'var(--ink)');
      nv.setAttribute('opacity', hurt ? 1 : 0); nv.setAttribute('stroke-dashoffset', (-t / 20).toFixed(1)); pain.setAttribute('opacity', hurt ? 1 : 0);
      plab.textContent = hurt ? '约 40° 即沿腿后侧放射痛 → 阳性' : '缓慢抬高伸直的下肢…'; plab.setAttribute('fill', hurt ? 'var(--lesion)' : 'var(--mut)');
    };
  }

  /* ---------- 多发性神经病 ---------- */
  function cmap(t, lat, amp, w) { var x = t - lat; return amp * Math.exp(-Math.pow((x - w) / w, 2)) - .55 * amp * Math.exp(-Math.pow((x - 2.6 * w) / (1.4 * w), 2)); }
  function rPoly() {
    var g = L.root;
    title('多发性神经病：远端对称；神经传导分清轴索还是髓鞘');
    panel(g, 20, 50, 250, 480, '手套-袜套样分布', 'var(--stt)');
    var b = Body.create(g, { x: 49, y: 82, s: .8 });
    b.set('pt', ['handR', 'handL', 'footR', 'footL'], 1, 0); b.set('lmn', ['handR', 'handL', 'footR', 'footL'], .8, 0);
    T(g, 145, 506, '远端麻木 + 无力 + 腱反射减弱', { 'font-size': 12.5, 'text-anchor': 'middle' });
    T(g, 145, 524, '常伴自主神经障碍（皮肤、出汗）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    panel(g, 280, 50, 660, 480, '神经传导：刺激腕部和肘部，记录手部肌肉', 'var(--ink)');
    // 神经示意
    var NV = S('g', null, g);
    S('line', { x1: 320, y1: 132, x2: 860, y2: 132, class: 'nrv' }, NV);
    for (var i = 0; i < 12; i++) S('rect', { x: 326 + i * 44, y: 125, width: 38, height: 14, rx: 7, class: 'myel' }, NV);
    S('ellipse', { cx: 890, cy: 132, rx: 26, ry: 14, class: 'mus' }, NV); T(NV, 890, 162, '记录', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    [['肘部刺激', 360], ['腕部刺激', 760]].forEach(function (s) { S('path', { d: 'M' + s[1] + ',112 l-6,-10 l12,0 Z', fill: 'var(--acc)' }, NV); T(NV, s[1], 98, s[0], { 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--acc)' }); });
    var pulse = S('circle', { r: 6, fill: '#ffd54a', stroke: 'var(--pan)' }, g);
    var CASES = [{ t: '正常', c: 'var(--ok)', w: [3.5, 8], e: [7.5, 7.6], ew: .9, note: '波幅高、速度快' }, { t: '轴索损害', c: 'var(--org)', w: [3.7, 2.2], e: [7.8, 2.1], ew: .9, note: '波幅↓，速度基本正常' }, { t: '脱髓鞘', c: 'var(--lesion)', w: [6.5, 6], e: [16, 2.6], ew: 2.1, note: '速度↓、潜伏期↑、离散、传导阻滞' }];
    var traces = CASES.map(function (c, i) {
      var x0 = 300 + i * 214, y0 = 190, W = 196, H = 300;
      S('rect', { x: x0, y: y0, width: W, height: H - 30, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)' }, g);
      T(g, x0 + 12, y0 + 24, c.t, { 'font-size': 15, class: 't-b', fill: c.c });
      Sh.block(g, x0 + 12, y0 + 44, c.note, { size: 12, width: W - 20, attrs: { class: 't-mut' } });
      var bw = S('line', { x1: x0 + 10, y1: y0 + 130, x2: x0 + W - 10, y2: y0 + 130, class: 'gridl' }, g), be = S('line', { x1: x0 + 10, y1: y0 + 220, x2: x0 + W - 10, y2: y0 + 220, class: 'gridl' }, g);
      T(g, x0 + W - 12, y0 + 146, '腕', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' }); T(g, x0 + W - 12, y0 + 236, '肘', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
      var pw = S('path', { class: 'curve', stroke: c.c }, g), pe = S('path', { class: 'curve', stroke: c.c }, g);
      return { c: c, x0: x0, y0: y0, W: W, pw: pw, pe: pe };
    });
    T(g, 610, 512, '横轴 0–20 ms；腕、肘两次刺激的潜伏期差 → 计算传导速度', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.tick = function (t) {
      var u = t % 6000, f = Math.min(1, u / 2800);
      var pf = (t % 1600) / 1600; pulse.setAttribute('cx', (760 + 130 * pf).toFixed(1)); pulse.setAttribute('cy', 132); pulse.setAttribute('opacity', pf < .95 ? 1 : 0);
      traces.forEach(function (o) {
        var dw = '', de = '';
        for (var k = 0; k <= 100; k++) { var ms = k / 100 * 20 * f, x = o.x0 + 10 + (o.W - 20) * ms / 20; dw += (k ? 'L' : 'M') + x.toFixed(1) + ',' + (o.y0 + 130 - 8 * cmap(ms, o.c.w[0], o.c.w[1], .9)).toFixed(1); de += (k ? 'L' : 'M') + x.toFixed(1) + ',' + (o.y0 + 220 - 8 * cmap(ms, o.c.e[0], o.c.e[1], o.c.ew)).toFixed(1); }
        o.pw.setAttribute('d', dw); o.pe.setAttribute('d', de);
      });
    };
  }

  /* ---------- GBS vs CIDP ---------- */
  function rCidp() {
    var g = L.root;
    title('GBS 与 CIDP：看病程走多久');
    panel(g, 20, 50, 560, 300);
    var X0 = 70, X1 = 560, Y0 = 300, Y1 = 90, wk = function (w) { return X0 + w / 30 * (X1 - X0); };
    S('line', { x1: X0, y1: Y0, x2: X1, y2: Y0, class: 'ax' }, g); S('line', { x1: X0, y1: Y0, x2: X0, y2: Y1, class: 'ax' }, g);
    T(g, X0 + 6, Y1 - 6, '无力程度', { 'font-size': 12.5, class: 't-mut' });
    [0, 4, 8, 12, 16, 20, 24, 28].forEach(function (w) { S('line', { x1: wk(w), y1: Y0, x2: wk(w), y2: Y0 + 5, class: 'ax' }, g); T(g, wk(w), Y0 + 20, w + ' 周', { 'font-size': 11.5, 'text-anchor': 'middle', class: 't-mut' }); });
    S('rect', { x: wk(0), y: Y1, width: wk(4) - wk(0), height: Y0 - Y1, fill: 'var(--lesion)', opacity: .08 }, g);
    S('rect', { x: wk(8), y: Y1, width: wk(30) - wk(8), height: Y0 - Y1, fill: 'var(--cn)', opacity: .07 }, g);
    T(g, wk(2), Y1 + 18, '≤4 周', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--lesion)', class: 't-b' });
    T(g, wk(19), Y1 + 18, '>8 周', { 'font-size': 12.5, 'text-anchor': 'middle', fill: 'var(--cn)', class: 't-b' });
    function curve(f) { var d = ''; for (var i = 0; i <= 150; i++) { var w = i / 150 * 30; d += (i ? 'L' : 'M') + wk(w).toFixed(1) + ',' + (Y0 - (Y0 - Y1 - 30) * f(w)).toFixed(1); } return d; }
    function gbs(w) { return w < .5 ? 0 : w < 3 ? Math.pow((w - .5) / 2.5, .7) * .9 : w < 6 ? .9 : Math.max(.08, .9 - (w - 6) * .045); }
    function cidp(w) { return w < 1 ? 0 : w < 10 ? (w - 1) / 9 * .55 : w < 14 ? .55 - (w - 10) * .06 : w < 20 ? .31 + (w - 14) / 6 * .45 : .76 - (w - 20) * .03; }
    var cp = S('clipPath', { id: 'cidpc' }, g), cr = S('rect', { x: X0, y: 0, width: 0, height: 540 }, cp);
    S('path', { d: curve(gbs), class: 'curve', stroke: 'var(--lesion)', 'clip-path': 'url(#cidpc)' }, g);
    S('path', { d: curve(cidp), class: 'curve', stroke: 'var(--cn)', 'clip-path': 'url(#cidpc)' }, g);
    T(g, wk(4.5), Y0 - (Y0 - Y1 - 30) * .95, 'GBS：单相，4 周内到最重', { 'font-size': 13, class: 't-b', fill: 'var(--lesion)' });
    T(g, wk(17), Y0 - (Y0 - Y1 - 30) * .86, 'CIDP：进展 >8 周或反复', { 'font-size': 13, class: 't-b', fill: 'var(--cn)' });
    var rows = [['', 'GBS（AIDP）', 'CIDP'], ['起病', '急性，常有前驱感染', '隐袭或亚急性'], ['高峰', '≤4 周（多在 2 周内）', '进展 >8 周，或复发-缓解'], ['脑神经、呼吸肌', '常受累，可呼吸衰竭', '较少'], ['脑脊液', '蛋白-细胞分离（第 2–4 周最明显）', '蛋白-细胞分离'], ['治疗', 'IVIG 或血浆交换；激素无效', '激素有效；IVIG、血浆交换也有效']];
    var TB = S('g', null, g);
    S('rect', { x: 600, y: 50, width: 340, height: 480, rx: 12, class: 'pc' }, TB);
    T(TB, 616, 78, '对比', { 'font-size': 15, class: 't-b' });
    rows.slice(1).forEach(function (r, i) { var y = 112 + i * 82; T(TB, 616, y, r[0], { 'font-size': 13, class: 't-b' }); Sh.block(TB, 616, y + 21, 'GBS：' + r[1], { size: 13, width: 312, lh: 17, attrs: { fill: 'var(--lesion)' } }); Sh.block(TB, 616, y + 42, 'CIDP：' + r[2], { size: 13, width: 312, lh: 17, attrs: { fill: 'var(--cn)' } }); });
    bullets(g, 36, 384, ['两者都是免疫介导的脱髓鞘性多发性神经根神经病：对称性弛缓性瘫痪、腱反射减弱或消失、脑脊液蛋白-细胞分离', 'GBS 起病 4–8 周之间仍在进展者，叫亚急性炎性脱髓鞘性多发性神经病；GBS 治疗后又反复者要想到 CIDP', 'GBS 的完整动画（上升性瘫痪、蛋白-细胞分离）见神经肌肉接头页'], 540, 13.5);
    seq.tick = function (t) { var f = Math.min(1, t / 6000); cr.setAttribute('width', ((X1 - X0) * f).toFixed(1)); };
  }

  var TABLE = '<h2>常见单神经病</h2><div class="tw"><table><tr><th>神经</th><th>典型畸形</th><th>运动</th><th>感觉</th><th>好发部位</th></tr>' +
    '<tr><td>桡神经</td><td>垂腕</td><td>伸腕、伸指、伸拇不能</td><td>手背虎口区</td><td>肱骨中段（桡神经沟）</td></tr>' +
    '<tr><td>尺神经</td><td>爪形手</td><td>骨间肌、小鱼际、拇收肌；Froment 征</td><td>小指、环指尺侧半</td><td>肘部尺神经沟</td></tr>' +
    '<tr><td>正中神经</td><td>猿手</td><td>拇指不能对掌、外展；大鱼际萎缩</td><td>桡侧 3 个半手指掌面</td><td>腕管</td></tr>' +
    '<tr><td>腓总神经</td><td>足下垂内翻</td><td>足背屈、外翻不能；跨阈步态</td><td>小腿外侧、足背</td><td>腓骨小头</td></tr>' +
    '<tr><td>胫神经</td><td>仰趾足</td><td>足跖屈、内翻不能</td><td>足底</td><td>腘窝、踝管</td></tr></table></div>';
  var RT = '<h2>神经根定位</h2><div class="tw"><table><tr><th>根</th><th>感觉</th><th>运动</th><th>反射</th></tr>' +
    '<tr><td>C5</td><td>上臂外侧</td><td>肩外展（三角肌）</td><td>肱二头肌</td></tr><tr><td>C6</td><td>前臂外侧、拇指</td><td>屈肘、伸腕</td><td>桡骨膜</td></tr>' +
    '<tr><td>C7</td><td>中指</td><td>伸肘（肱三头肌）</td><td>肱三头肌</td></tr><tr><td>C8</td><td>前臂内侧、小指</td><td>屈指、手内在肌</td><td>—</td></tr>' +
    '<tr><td>L4</td><td>小腿内侧</td><td>伸膝（股四头肌）</td><td>膝反射</td></tr><tr><td>L5</td><td>小腿外侧、足背、拇趾</td><td>拇趾背伸</td><td>—</td></tr>' +
    '<tr><td>S1</td><td>足外侧、足底、小趾</td><td>足跖屈</td><td>踝反射</td></tr></table></div>';
  var HTML = {
    radial: '<h2>桡神经麻痹</h2><ul><li>支配上肢伸肌群：肱三头肌、肱桡肌、伸腕、伸指、拇长展肌、拇伸肌</li><li><b>垂腕</b>：伸腕、伸指、伸拇不能；前臂旋后无力</li><li>感觉：手背桡侧、<b>虎口区（第 1、2 掌骨背侧）</b></li>' +
      '<li>好发：肱骨中段骨折（桡神经沟）、睡眠时上臂受压、腋杖压迫；腋部高位损伤还会伸肘不能</li><li><b>桡神经沟损伤最常见</b>：晨起发现垂腕、垂指，伸肘保留（“星期六夜麻痹”，p341）</li><li><b>后骨间神经</b>（前臂纯运动支）损伤：<b>垂指而不垂腕</b>，腕背伸时偏向桡侧，没有感觉障碍</li></ul>',
    ulnar: '<h2>尺神经麻痹</h2><ul><li>支配：尺侧腕屈肌、指深屈肌尺侧半、小鱼际肌、骨间肌、第 3、4 蚓状肌、拇收肌</li>' +
      '<li><b>爪形手</b>：环指、小指掌指关节过伸、指间关节屈曲；手指不能内收外展；骨间肌、小鱼际萎缩</li>' +
      '<li><b>Froment 征</b>：拇、示指夹纸时拇指指间关节屈曲（拇收肌无力）</li><li>感觉：小指、环指尺侧半及手掌、手背尺侧</li><li>好发：肘部尺神经沟（肘管综合征）</li></ul>',
    median: '<h2>正中神经麻痹与腕管综合征</h2><ul><li><b>猿手</b>：大鱼际萎缩，拇指不能对掌、外展，与其他手指同在一个平面</li>' +
      '<li>感觉：拇、示、中指及环指桡侧半掌面</li><li><b>腕管综合征</b>：最常见的卡压性神经病；中年女性、妊娠、甲减、类风湿、腕部劳损；夜间手麻醒来，甩手后减轻</li>' +
      '<li>Tinel 征（叩击腕横韧带处放射麻痛）、Phalen 试验（屈腕 60 秒出现麻木）阳性；神经传导示腕部远端潜伏期延长</li></ul>' +
      '<div class="box tip"><b class="t">三神经三畸形</b>桡 → 垂腕；尺 → 爪形手；正中 → 猿手。</div>',
    foot: '<h2>腓总神经与胫神经</h2>' + TABLE + '<div class="box tip"><b class="t">记忆</b>腓总神经管“勾脚、外翻”，坏了足下垂、跨阈步态；胫神经管“踮脚、内翻”，坏了不能用足尖站立。</div>',
    roots: RT + '<div class="box warn"><b class="t">易错</b>腰椎间盘突出压迫的是<b>下一位</b>神经根：L4/5 → L5 根，L5/S1 → S1 根；颈椎 C5/6 → C6 根，C6/7 → C7 根。</div>',
    sciatica: '<h2>坐骨神经痛</h2><ul><li><b>根性</b>：最常见，腰椎间盘突出（L4/5、L5/S1）；腰痛 + 沿臀部、大腿后侧、小腿后外侧、足部放射；咳嗽、喷嚏、用力排便时加重</li>' +
      '<li><b>干性</b>：梨状肌综合征、臀部外伤、注射不当；臀以下痛，坐骨神经干压痛点明显</li>' +
      '<li><b>直腿抬高试验（Lasègue 征）</b>：仰卧伸膝抬高下肢，不到 70° 即出现放射痛为阳性；加强试验（Bragard）再背屈踝关节加重</li>' +
      '<li>体征：L5 根 → 拇趾背伸无力；S1 根 → 踝反射减弱、跖屈无力</li></ul>',
    poly: '<h2>多发性神经病（末梢型）</h2><ul><li>四肢远端对称性：<b>感觉障碍</b>（手套-袜套样，早期麻木、刺痛）、<b>下运动神经元瘫</b>（远端无力、萎缩、腱反射减弱，踝反射最早消失）、<b>自主神经障碍</b>（皮肤菲薄、多汗或无汗）</li>' +
      '<li>病因：<b>糖尿病</b>（最常见）、酒精、药物（异烟肼 → 维生素 B₆ 缺乏、呋喃类、化疗药）、尿毒症、重金属中毒、营养缺乏、遗传（腓骨肌萎缩症）、GBS/CIDP</li></ul>' +
      '<div class="tw"><table><tr><th></th><th>轴索损害</th><th>脱髓鞘</th></tr><tr><td>波幅</td><td>明显降低</td><td>正常或因传导阻滞降低</td></tr><tr><td>传导速度</td><td>正常或轻度减慢</td><td>明显减慢</td></tr><tr><td>远端潜伏期</td><td>正常</td><td>延长</td></tr><tr><td>其他</td><td>失神经电位</td><td>传导阻滞、波形离散、F 波异常</td></tr></table></div>',
    cidp: '<h2>GBS 与 CIDP</h2><div class="tw"><table><tr><th></th><th>GBS（AIDP）</th><th>CIDP</th></tr>' +
      '<tr><td>起病</td><td>急性，前驱感染（空肠弯曲菌）</td><td>隐袭或亚急性</td></tr><tr><td>病程</td><td>≤4 周达高峰，单相</td><td>进展 >8 周，或复发-缓解</td></tr>' +
      '<tr><td>脑神经、呼吸肌</td><td>常受累</td><td>较少</td></tr><tr><td>脑脊液</td><td>蛋白-细胞分离</td><td>蛋白-细胞分离</td></tr><tr><td>激素</td><td><b>无效</b></td><td><b>有效</b></td></tr><tr><td>治疗</td><td>IVIG、血浆交换</td><td>激素、IVIG、血浆交换</td></tr></table></div>' +
      '<p>GBS 动画见 <a href="nmj.html#gbs">神经肌肉接头页</a>。</p>'
  };
  Sh.mount({
    title: '周围神经病',
    sub: '桡神经、尺神经、正中神经、腓总与胫神经；神经根的皮节、肌力与反射；坐骨神经痛与直腿抬高试验；多发性神经病的神经传导；GBS 与 CIDP',
    items: ITEMS, defaultId: 'median', viewBox: '0 0 960 540',
    init: function (svg) {
      var d = S('defs', null, svg);
      var hp = S('pattern', { id: 'nHatch', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d);
      S('rect', { x: 0, y: 0, width: 2.8, height: 7, style: 'fill:var(--stt)' }, hp);
      L.root = S('g', null, svg); Sh.onTick(tick);
    },
    render: render, quiz: QUIZ, table: TABLE + RT, tableName: '单神经病与神经根'
  });
})();
