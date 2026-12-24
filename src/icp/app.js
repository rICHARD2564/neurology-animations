(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var INK = 'var(--ink)', MUT = 'var(--mut)', LES = 'var(--lesion)', BLUE = 'var(--stt)', GRN = 'var(--ok)', PUR = 'var(--cn)', ORG = 'var(--sym)', TEAL = 'var(--vis)';
  var ITEMS = [
    { id: 'coma', name: '意识障碍分级', short: '意识分级', group: '意识', cap: '能叫醒、可简单回答 = 嗜睡；强刺激才醒、答话含糊 = 昏睡；叫不醒 = 昏迷', tourMs: 16000 },
    { id: 'posture', name: '去皮质强直 vs 去大脑强直', short: '强直姿势', group: '意识', cap: '去皮质“上屈下伸”，去大脑“四肢全伸”', tourMs: 12000 },
    { id: 'icp', name: '颅内压增高三主征与 Cushing 反应', short: '颅高压', group: '颅高压', cap: '头痛 + 呕吐 + 视乳头水肿；血压↑ 脉搏↓ 呼吸慢深；侧卧位压力 >200 mmH₂O', tourMs: 12000 },
    { id: 'edema', name: '急性与慢性颅内压增高、脑水肿', short: '急慢性与脑水肿', group: '颅高压', cap: '急性：头痛极剧烈、意识和生命体征改变早；慢性：视乳头水肿典型；血管源性脑水肿最常见', tourMs: 13000 },
    { id: 'hernia', name: '四种脑疝一图看懂', short: '四种脑疝', group: '脑疝', cap: '扣带回疝过大脑镰下缘；钩回疝、中心疝过小脑幕裂孔；小脑扁桃体疝过枕骨大孔', tourMs: 15000 },
    { id: 'uncal', name: '小脑幕切迹疝（颞叶钩回疝）', short: '钩回疝', group: '脑疝', cap: '同侧瞳孔先散大 + 对侧偏瘫 + 进行性意识障碍', tourMs: 14000 },
    { id: 'tonsil', name: '枕骨大孔疝（小脑扁桃体疝）', short: '枕骨大孔疝', group: '脑疝', cap: '枕颈部疼痛、颈强直或强迫头位；急性者可突发呼吸骤停', tourMs: 13000 }
  ];
  var QUIZ = [
    { q: '患者处于较深睡眠状态，较重的疼痛或言语刺激能唤醒，醒后模糊简答，旋即熟睡。此时为', o: ['嗜睡', '昏睡', '浅昏迷', '中昏迷', '深昏迷'], a: 1, why: '嗜睡：能被叫醒，可回答简单问题；昏睡：强刺激才醒、答话含糊，很快又睡；昏迷：不能唤醒（2014 原题 → 25.12 重考）。', id: 'coma', src: '2014 / 25.12 原题' },
    { q: '不能唤醒，压眶时有痛苦表情和回避动作，角膜反射、瞳孔对光反射存在，生命体征无明显改变。属于', o: ['昏睡', '浅昏迷', '中昏迷', '深昏迷', '谵妄'], a: 1, why: '叫不醒 → 昏迷；疼痛有回避、反射都在、生命体征平稳 → 浅昏迷。中昏迷反射减弱、生命体征已有改变；深昏迷反射全部消失。', id: 'coma' },
    { q: '关于谵妄，正确的是', o: ['属于觉醒度下降的分级之一，介于嗜睡与昏睡之间', '是以意识内容改变为主的意识障碍，常昼轻夜重', '一定伴昏迷', '不会出现幻觉', '是去皮质状态'], a: 1, why: '意识模糊和谵妄属于意识内容改变，不在“嗜睡—昏睡—昏迷”的分级里；谵妄有错觉、幻觉、睡眠觉醒周期紊乱，夜间加重（p61）。', id: 'coma' },
    { q: '双上肢屈曲内收、腕指屈曲，双下肢伸直，提示', o: ['去大脑强直', '去皮质强直', '角弓反张', '脊髓休克', '癫痫强直期'], a: 1, why: '去皮质强直：双侧大脑皮质广泛损害；去大脑强直是四肢全伸、角弓反张，病灶在中脑水平或上位脑桥（25.12 临床 A1）。', id: 'posture', src: '25.12 临床 A1' },
    { q: '颅内压增高的“客观金体征”是', o: ['头痛', '呕吐', '视乳头水肿', '血压升高', '意识障碍'], a: 2, why: '三主征：头痛、呕吐、视乳头水肿；其中只有视乳头水肿是客观体征。', id: 'icp' },
    { q: 'Cushing 反应表现为', o: ['血压下降、心率加快', '血压升高、脉搏减慢、呼吸慢而深', '体温骤降', '瞳孔缩小', '呼吸急促'], a: 1, why: '颅内压增高时脑灌注不足 → 代偿性血压升高，继发脉搏慢、呼吸慢深（“两慢一高”）。', id: 'icp' },
    { q: '临床上最常见的脑水肿类型及其机制是', o: ['细胞毒性，细胞内水分增加', '血管源性，血脑屏障破坏、组织间隙水分增加', '间质性，脑脊液渗入', '渗透性，血浆渗透压降低', '充血性，血管床扩张'], a: 1, why: '血管源性脑水肿最常见，血脑屏障破坏，水在组织间隙；细胞毒性由缺氧、中毒引起，水在细胞内（p84）。', id: 'edema' },
    { q: '与急性颅内压增高相比，慢性颅内压增高的特点是', o: ['头痛极剧烈', '意识障碍出现早而明显', '视乳头水肿典型，具有诊断价值', '脑疝可在数小时内出现', '常见于蛛网膜下腔出血'], a: 2, why: '表 3-14：慢性者为持续钝痛、视乳头水肿典型、展神经麻痹较常见、脑疝缓慢甚至不发生；其余四项都是急性的特点。', id: 'edema' },
    { q: '小脑幕切迹疝早期最有定位意义的表现是', o: ['双侧瞳孔缩小', '病灶侧瞳孔先缩小后散大', '突发呼吸骤停', '颈强直', '双侧病理征'], a: 1, why: '钩回压迫同侧动眼神经：先短暂缩小（刺激）后散大，对光反射消失；同时意识障碍进行性加重。', id: 'uncal' },
    { q: '枕骨大孔疝的特点是', o: ['同侧瞳孔早期散大', '最常继发于大脑半球脑卒中', '剧烈枕颈部疼痛、颈强直，可突发呼吸骤停', '对侧下肢轻偏瘫', '必须立即腰穿减压'], a: 2, why: '小脑扁桃体压迫延髓 → 急性者可突发呼吸、循环衰竭；多见于颅后窝占位。严禁腰穿。', id: 'tonsil' },
    { q: '丘脑深部占位患者，意识障碍进行性加重，呼吸改变明显，瞳孔到中晚期才出现改变，并出现去皮质强直。最可能是', o: ['钩回疝', '中心疝', '大脑镰下疝', '枕骨大孔疝', '基底动脉尖综合征'], a: 1, why: '中线结构向下移位、脑干逐层受累 → 中心疝：意识和呼吸先变，瞳孔后变。钩回疝则以动眼神经麻痹为早期表现（p85）。', id: 'hernia' },
    { q: '大脑镰下疝时疝出的脑组织和典型表现是', o: ['海马回；同侧瞳孔散大', '扣带回；对侧下肢轻偏瘫和排便功能障碍', '小脑扁桃体；呼吸骤停', '丘脑；去大脑强直', '枕叶；同向偏盲'], a: 1, why: '扣带回及邻近额回经大脑镰下缘疝向对侧，可压迫大脑半球内侧面；一般无严重意识障碍，靠 CT、MRI 诊断（p85）。', id: 'hernia' }
  ];
  var LV = [
    { k: '嗜睡', wake: '能被叫醒（轻呼、轻推）', resp: '可勉强配合检查、回答简单问题，停止刺激又入睡', refl: '各种反射存在', st: '轻声呼唤', say: '“嗯，我在医院……有点困。”', r: [2, 2, 2, 2] },
    { k: '昏睡', wake: '高声呼唤或较强刺激才能唤醒', resp: '答话含糊、简单而不完全，停止刺激很快又睡', refl: '各种反射存在', st: '高声呼唤 + 压眶', say: '“嗯……疼……”（随即又睡着）', r: [2, 2, 2, 2] },
    { k: '浅昏迷', wake: '不能唤醒', resp: '强痛刺激可有回避动作和痛苦表情，有少量自发动作', refl: '吞咽、咳嗽、角膜、瞳孔对光反射存在', st: '强痛刺激（压眶）', say: '皱眉、缩手，但不睁眼', r: [2, 2, 2, 2] },
    { k: '中昏迷', wake: '不能唤醒', resp: '正常刺激全无反应，自发动作很少；强刺激的防御反射减弱', refl: '角膜、瞳孔对光反射减弱；大小便潴留或失禁', st: '强痛刺激（压眶）', say: '只有微弱的防御动作', r: [1, 1, 1, 1] },
    { k: '深昏迷', wake: '不能唤醒', resp: '任何刺激均无反应，全身肌肉松弛，眼球固定', refl: '各种反射消失，瞳孔散大；呼吸不规则、血压可下降', st: '强痛刺激（压眶）', say: '毫无反应', r: [0, 0, 0, 0] }
  ];
  var RF = [['疼痛反应', ['消失', '减弱', '有']], ['角膜反射', ['消失', '减弱', '存在']], ['瞳孔对光反射', ['消失、散大', '减弱', '存在']], ['生命体征', ['明显改变', '已有改变', '平稳']]];
  var RC = [LES, ORG, GRN];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ coma: rComa, icp: rIcp, edema: rEdema, hernia: rHernia, uncal: rUncal, tonsil: rTonsil, posture: rPosture })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(x, y, w, h, t, c) { var r = S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, L.root); if (t) T(L.root, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || INK }); return r; }
  function lbl(g, x, y, s, color, anchor, size, w, cls) { var t = T(g, x, y, s, { 'font-size': size || 12.5, 'text-anchor': anchor || 'start', 'font-weight': w || 700, class: cls || '' }); t.style.fill = color || INK; return t; }
  function blk(g, x, y, s, size, width, color, weight) { return Sh.block(g, x, y, s, { size: size, width: width, lh: Math.round(size * 1.4), attrs: { fill: color || INK, 'font-weight': weight || 400 } }); }
  function bul(g, x, y, list, size, width, gap) { list.forEach(function (s) { y = blk(g, x, y, '• ' + s, size, width) + (gap == null ? 5 : gap); }); return y; }
  function G(g, op) { return S('g', { opacity: op == null ? 0 : op }, g); }
  function seqIn(list, t, t0, gap) { list.forEach(function (el, i) { if (t > t0 + i * gap && !el.__on) { el.__on = 1; Sh.fade(el, 1, 400); } }); }
  function lead(g, x1, y1, x2, y2, c) { return S('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: 'lead', stroke: c || MUT }, g); }
  function ramp(v, a, b) { return Math.max(0, Math.min(1, (v - a) / (b - a))); }
  function pts2d(p, closed, k) { return Sh.smooth(p, closed, k == null ? .9 : k); }

  /* ---------- 意识分级 ---------- */
  function rComa() {
    var g = L.root;
    title('给什么刺激才醒？醒了能答话吗？');
    panel(20, 48, 450, 484);
    // 对话气泡
    var bub = S('path', { d: 'M44,66 H446 Q454,66 454,74 V108 Q454,116 446,116 H150 L128,140 L126,116 H44 Q36,116 36,108 V74 Q36,66 44,66 Z', class: 'bub' }, g);
    var say = lbl(g, 245, 97, '', INK, 'middle', 15.5);
    // 病床与患者
    S('rect', { x: 40, y: 168, width: 10, height: 104, rx: 4, fill: 'var(--edge)' }, g);
    S('rect', { x: 46, y: 238, width: 404, height: 18, rx: 7, fill: 'var(--tis2)', stroke: 'var(--edge)' }, g);
    S('rect', { x: 60, y: 256, width: 8, height: 22, fill: 'var(--edge)' }, g); S('rect', { x: 426, y: 256, width: 8, height: 22, fill: 'var(--edge)' }, g);
    S('rect', { x: 54, y: 212, width: 104, height: 28, rx: 13, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.5 }, g);
    S('path', { d: 'M138,239 L138,214 C190,192 270,196 338,202 C374,204 396,188 414,188 C432,188 442,208 442,239 Z', fill: '#6b8fb8', stroke: '#4d6d92', 'stroke-width': 1.4 }, g);
    S('rect', { x: 128, y: 202, width: 26, height: 22, class: 'skinF' }, g);
    S('ellipse', { cx: 106, cy: 196, rx: 33, ry: 31, class: 'skinF' }, g);
    S('path', { d: 'M74,190 C72,160 104,152 124,164 C136,170 140,182 139,190 C128,178 104,174 92,180 C84,184 78,188 74,190 Z', fill: '#3b2c22' }, g);
    var eyeL = S('path', { class: 'eyel' }, g), eyeR = S('path', { class: 'eyel' }, g), pupL = S('circle', { cx: 95, cy: 196, r: 2.6, fill: '#1b120c' }, g), pupR = S('circle', { cx: 118, cy: 196, r: 2.6, fill: '#1b120c' }, g);
    var brL = S('path', { class: 'brow' }, g), brR = S('path', { class: 'brow' }, g), mouth = S('path', { class: 'mou' }, g);
    var armO = S('polyline', { class: 'limbO' }, g), armI = S('polyline', { class: 'limbI' }, g), hand = S('circle', { r: 9, class: 'skinF' }, g);
    var zz = lbl(g, 166, 178, 'z z z', MUT, 'start', 18);
    var bolt = S('path', { d: 'M88,134 L78,152 L88,152 L80,170 L100,146 L90,146 L98,134 Z', fill: '#ffd23f', stroke: '#a8740a', 'stroke-width': 1, opacity: 0 }, g);
    var waves = [0, 1, 2].map(function (i) { return S('path', { d: 'M' + (62 - i * 9) + ',' + (184 - i * 6) + ' Q' + (52 - i * 11) + ',196 ' + (62 - i * 9) + ',' + (208 + i * 6), fill: 'none', stroke: ORG, 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: 0 }, g); });
    var stim = lbl(g, 245, 302, '', LES, 'middle', 15);
    // 反射面板
    var chips = RF.map(function (f, i) {
      var x = 36 + (i % 2) * 212, y = 322 + Math.floor(i / 2) * 62, c = G(g, 1);
      var r = S('rect', { x: x, y: y, width: 204, height: 52, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.6 }, c);
      var d = S('circle', { cx: x + 20, cy: y + 26, r: 8 }, c);
      lbl(c, x + 38, y + 22, f[0], INK, 'start', 13.5); var v = lbl(c, x + 38, y + 42, '', MUT, 'start', 13);
      return { r: r, d: d, v: v };
    });
    blk(g, 36, 468, '觉醒度看“叫不叫得醒”；意识内容看“对不对、乱不乱”。意识模糊、谵妄属于意识内容改变，不排进这个分级。', 13, 420, MUT, 600);
    var rows = LV.map(function (v, i) {
      var y = 48 + i * 98, rg = S('g', null, g);
      S('rect', { x: 486, y: y, width: 454, height: 92, rx: 11, class: 'lvr' }, rg);
      lbl(rg, 500, y + 30, v.k, INK, 'start', 17);
      lbl(rg, 572, y + 24, '唤醒：' + v.wake, INK, 'start', 13, 600);
      var yy = blk(rg, 572, y + 44, '反应：' + v.resp, 13, 356);
      blk(rg, 572, yy, v.refl, 12.5, 356, MUT, 600);
      return rg;
    });
    var idx = -1;
    seq.tick = function (t) {
      var i = Math.floor(t / 3200) % LV.length, ph = (t % 3200) / 3200, v = LV[i];
      if (i !== idx) { idx = i; rows.forEach(function (r, j) { r.classList.toggle('on', j === i); }); chips.forEach(function (c, k) { var s = v.r[k]; c.d.setAttribute('fill', RC[s]); c.r.setAttribute('stroke', s === 2 ? 'var(--line)' : RC[s]); c.v.textContent = RF[k][1][s]; c.v.style.fill = RC[s]; }); stim.textContent = '刺激：' + v.st; }
      var on = ph > .18, act = ramp(ph, .22, .34) * (1 - ramp(ph, .86, .97)), awake = i <= 1 ? act : 0;
      var h = 1 + (i === 0 ? 6 : 4) * awake;
      [[95, eyeL], [118, eyeR]].forEach(function (e) { e[1].setAttribute('d', 'M' + (e[0] - 8) + ',196 Q' + e[0] + ',' + (196 - h) + ' ' + (e[0] + 8) + ',196 Q' + e[0] + ',' + (196 + h) + ' ' + (e[0] - 8) + ',196 Z'); });
      pupL.setAttribute('opacity', awake > .5 ? 1 : 0); pupR.setAttribute('opacity', awake > .5 ? 1 : 0);
      var pain = i === 2 ? act : i === 1 ? act * .5 : i === 3 ? act * .2 : 0;
      brL.setAttribute('d', 'M86,' + (186 - 1 * pain).toFixed(1) + ' L102,' + (186 + 4 * pain).toFixed(1)); brR.setAttribute('d', 'M111,' + (186 + 4 * pain).toFixed(1) + ' L127,' + (186 - 1 * pain).toFixed(1));
      var mo = i <= 1 ? act * Math.abs(Math.sin(t / 130)) * 4 : 0;
      mouth.setAttribute('d', 'M97,212 Q107,' + (212 - 5 * pain).toFixed(1) + ' 117,212 Q107,' + (213 + mo).toFixed(1) + ' 97,212 Z');
      var wd = i === 2 ? act : i === 3 ? act * .28 : i === 1 ? act * .45 : i === 0 ? act * .3 : 0;
      var arm = [[176, 208], [222 - 14 * wd, 216 - 34 * wd], [268 - 34 * wd, 212 - 54 * wd]], ps = arm.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      armO.setAttribute('points', ps); armI.setAttribute('points', ps); hand.setAttribute('cx', arm[2][0]); hand.setAttribute('cy', arm[2][1]);
      zz.setAttribute('opacity', i > 1 || awake > .3 ? 0 : 1);
      waves.forEach(function (w, k) { w.setAttribute('opacity', on && i <= 1 ? (.35 + .65 * Math.max(0, Math.sin(t / 130 - k))).toFixed(2) : 0); });
      bolt.setAttribute('opacity', on && i >= 1 ? (Math.sin(t / 90) > -.2 ? 1 : .3) : 0);
      say.textContent = ph > .3 ? v.say : '……'; bub.setAttribute('opacity', 1);
    };
  }

  /* ---------- 颅高压 ---------- */
  function rIcp() {
    var g = L.root;
    title('颅内压增高：头痛、呕吐、视乳头水肿');
    panel(20, 48, 296, 262, '三主征', LES);
    [['头痛', '常为全头胀痛，咳嗽、用力、弯腰时加重'], ['呕吐', '常呈喷射性，可不伴恶心'], ['视乳头水肿', '唯一的客观体征；急性增高时不一定出现']].forEach(function (s, i) {
      var y = 104 + i * 70; S('circle', { cx: 48, cy: y - 4, r: 14, fill: LES }, g); lbl(g, 48, y + 1, String(i + 1), '#fff', 'middle', 14);
      lbl(g, 72, y, s[0], INK, 'start', 15.5); blk(g, 72, y + 21, s[1], 12.5, 232, MUT, 600);
    });
    panel(326, 48, 330, 262, '眼底：看视乳头边界', ORG);
    function fundus(cx, sw) {
      var F = S('g', null, g), id = 'fd' + cx, cp = S('clipPath', { id: id }, F); S('circle', { cx: cx, cy: 170, r: 68 }, cp);
      S('circle', { cx: cx, cy: 170, r: 68, fill: '#b4502f' }, F); var IN = S('g', { 'clip-path': 'url(#' + id + ')' }, F);
      S('circle', { cx: cx - 36, cy: 172, r: 9, fill: '#8a3420', opacity: .7 }, IN);
      var vs = [[-1.9, 1], [-1.25, 0], [1.25, 1], [1.95, 0], [-2.6, 0], [2.5, 1]].map(function (a) { return S('path', { fill: 'none', stroke: a[1] ? '#6e1712' : '#a02a1f', 'stroke-width': a[1] ? 4 : 2.6, 'stroke-linecap': 'round' }, IN); });
      var halo = S('circle', { cx: cx + 12, cy: 170, r: 20, class: 'dischalo' }, IN), disc = S('circle', { cx: cx + 12, cy: 170, r: 15, fill: '#f6d594', stroke: '#d99a4c', 'stroke-width': 1.4 }, IN), cup = S('circle', { cx: cx + 12, cy: 170, r: 6, fill: '#fff3d6' }, IN);
      var hem = S('g', { opacity: 0 }, IN); [[34, -16, 20], [38, 14, -24], [-10, -22, 60], [-8, 24, -50]].forEach(function (h) { S('ellipse', { cx: cx + 12 + h[0] * .8, cy: 170 + h[1], rx: 8, ry: 2.6, fill: '#7d0f0f', transform: 'rotate(' + h[2] + ' ' + (cx + 12 + h[0] * .8) + ' ' + (170 + h[1]) + ')' }, hem); });
      S('circle', { cx: cx, cy: 170, r: 68, fill: 'none', stroke: 'var(--edge)', 'stroke-width': 2 }, F);
      return function (f) {
        disc.setAttribute('r', (15 + 5 * f).toFixed(1)); disc.setAttribute('stroke-opacity', (1 - f).toFixed(2)); disc.setAttribute('opacity', (1 - .25 * f).toFixed(2)); cup.setAttribute('opacity', (1 - f).toFixed(2)); halo.setAttribute('r', (16 + 15 * f).toFixed(1)); halo.setAttribute('opacity', (.05 + .9 * f).toFixed(2)); hem.setAttribute('opacity', ramp(f, .55, .9).toFixed(2));
        [-1.9, -1.25, 1.25, 1.95, -2.6, 2.5].forEach(function (a, i) { var x0 = cx + 12, y0 = 170, q = [[x0, y0]]; for (var k = 1; k <= 28; k++) { var r = k * 3.2, w = f * 4.6 * Math.sin(k * .85 + i) * Math.min(1, k / 5); q.push([x0 + r * Math.cos(a) - w * Math.sin(a), y0 + r * Math.sin(a) + w * Math.cos(a)]); } vs[i].setAttribute('d', Sh.smooth(q, false, 1)); if (i % 2 === 0 || i === 5) vs[i].setAttribute('stroke-width', (4 + 1.8 * f).toFixed(1)); });
      };
    }
    fundus(408, 0)(0); var fd = fundus(574, 1);
    lbl(g, 408, 260, '正常：边界清楚', GRN, 'middle', 13); lbl(g, 408, 278, '可见生理凹陷', MUT, 'middle', 12, 600);
    lbl(g, 574, 260, '水肿：充血、边界模糊', LES, 'middle', 13); lbl(g, 574, 278, '凹陷消失，静脉淤血、出血', MUT, 'middle', 12, 600);
    lbl(g, 491, 299, '静脉和淋巴回流受阻所致', MUT, 'middle', 12, 600);
    panel(666, 48, 274, 262, 'Cushing 反应（“两慢一高”）', PUR);
    var V = [['血压', 'mmHg'], ['脉搏', '次/分'], ['呼吸', '次/分']].map(function (a, i) {
      var y = 88 + i * 56; S('rect', { x: 680, y: y, width: 246, height: 48, rx: 9, class: 'mon' }, g);
      lbl(g, 692, y + 30, a[0], '#9fb6c0', 'start', 13.5); var v = lbl(g, 868, y + 34, '', '#7ff0b0', 'end', 25); lbl(g, 918, y + 32, a[1], '#9fb6c0', 'end', 11.5, 600);
      return v;
    });
    blk(g, 680, 272, '脑灌注不足 → 血压代偿升高，继发脉慢、呼吸慢深。提示脑干受压，需紧急降颅压。', 12.5, 248, MUT, 600);
    // 压力标尺
    panel(20, 320, 920, 212, '侧卧位腰穿压力标尺（mmH₂O）', BLUE);
    var X = function (p) { return 60 + p * 840 / 350; };
    [[0, 60, BLUE, '低颅压'], [60, 80, MUT, ''], [80, 180, GRN, '正常 80–180'], [180, 200, MUT, ''], [200, 350, LES, '颅内压增高 >200']].forEach(function (z) {
      S('rect', { x: X(z[0]), y: 392, width: X(z[1]) - X(z[0]), height: 26, fill: z[2], opacity: z[3] ? .75 : .3 }, g);
      if (z[3]) lbl(g, (X(z[0]) + X(z[1])) / 2, 410, z[3], '#fff', 'middle', 13.5);
    });
    [60, 80, 180, 200, 250].forEach(function (p) { S('line', { x1: X(p), y1: 418, x2: X(p), y2: 426, stroke: INK, 'stroke-width': 1.5 }, g); lbl(g, X(p), 442, String(p), INK, 'middle', 13); });
    lbl(g, X(250), 460, '≥250：特发性颅内压增高的诊断界值', LES, 'middle', 12.5);
    lbl(g, X(60) - 4, 460, '<60：低颅压综合征（p85）', BLUE, 'middle', 12.5);
    var ptr = S('path', { d: 'M0,0 L-9,-16 L9,-16 Z', fill: INK }, g), pv = lbl(g, 0, 370, '', INK, 'middle', 15);
    blk(g, 40, 492, '禁忌：有明显视乳头水肿或脑疝征象、怀疑颅后窝占位时，禁止腰穿——放液后压力差骤增，可诱发枕骨大孔疝。儿童正常值较低，为 40–100 mmH₂O。', 13.5, 880, INK, 600);
    seq.tick = function (t) {
      var u = t % 12000, f = Sh.ease(ramp(u, 1200, 8500)), p = 120 + 190 * f;
      ptr.setAttribute('transform', 'translate(' + X(p).toFixed(1) + ',391)'); pv.setAttribute('x', X(p).toFixed(1)); pv.textContent = Math.round(p); pv.style.fill = p > 200 ? LES : p > 180 ? MUT : GRN;
      fd(ramp(p, 190, 300));
      var c = ramp(p, 200, 310); V[0].textContent = Math.round(128 + 62 * c) + '/' + Math.round(78 + 27 * c); V[1].textContent = Math.round(78 - 28 * c); V[2].textContent = Math.round(18 - 8 * c);
      V.forEach(function (v) { v.style.fill = c > .4 ? '#ff8a7a' : '#7ff0b0'; });
    };
  }

  /* ---------- 急慢性、脑水肿 ---------- */
  function rEdema() {
    var g = L.root;
    title('颅内压增高：先分急性还是慢性，再问水积在哪里');
    panel(20, 48, 450, 254, '脑水肿 = 颅内压增高最常见的原因', BLUE);
    function cell(x, y) { var c = S('g', null, g); var b = S('path', { d: pts2d([[x - 24, y - 8], [x - 8, y - 22], [x + 14, y - 18], [x + 26, y - 2], [x + 16, y + 16], [x - 6, y + 20], [x - 24, y + 10]], true), fill: 'var(--gm)', stroke: 'var(--edge)', 'stroke-width': 1.4 }, c); S('circle', { cx: x, cy: y, r: 7, fill: 'var(--edge)' }, c); return { g: c, x: x, y: y, b: b }; }
    function vessel(x, leak) {
      S('rect', { x: x, y: 108, width: 196, height: 30, fill: '#c0433a', opacity: .35 }, g);
      [104, 136].forEach(function (y) { for (var i = 0; i < 4; i++) S('rect', { x: x + 2 + i * 49 + (leak ? 4 : 0), y: y, width: leak ? 37 : 48, height: 8, rx: 4, fill: '#d98a74', stroke: '#8d4a38', 'stroke-width': 1 }, g); });
      for (var k = 0; k < 4; k++) S('ellipse', { cx: x + 24 + k * 49, cy: 124, rx: 8, ry: 5, fill: '#c0433a' }, g);
    }
    vessel(36, true); vessel(258, false);
    lbl(g, 134, 98, '血管源性（最常见）', ORG, 'middle', 13.5); lbl(g, 356, 98, '细胞毒性', PUR, 'middle', 13.5);
    var cA = [cell(74, 184), cell(136, 210), cell(198, 182)], cB = [cell(296, 186), cell(358, 210), cell(420, 184)];
    var dA = [], dB = []; for (var i = 0; i < 12; i++) { dA.push(S('circle', { r: 3.4, fill: '#5ab0e0' }, g)); dB.push(S('circle', { r: 3.4, fill: '#5ab0e0' }, g)); }
    blk(g, 36, 262, '血脑屏障破坏，水分漏到组织间隙。外伤、炎症、脑卒中、脑肿瘤', 12.5, 206, INK, 600);
    blk(g, 258, 262, '细胞膜受损，水分积在细胞内。缺氧、CO 中毒、尿毒症、肝性脑病', 12.5, 200, INK, 600);
    panel(20, 312, 450, 220, '颅内压为什么会高（p84）', TEAL);
    var y = bul(g, 36, 362, ['脑组织体积增加：脑水肿（最常见）', '颅内占位：肿瘤、血肿、脓肿、肉芽肿', '颅内血容量增加：CO₂ 蓄积、静脉窦血栓', '脑脊液增加：分泌多、吸收障碍、循环受阻', '颅腔狭小：狭颅症'], 13, 420, 2);
    blk(g, 36, y + 6, '弥漫性增高没有压力差，脑组织不移位；局限性增高有压力差 → 易发生脑疝。', 13, 420, LES, 700);
    panel(486, 48, 454, 484, '急性与慢性（表 3-14）', INK);
    lbl(g, 612, 100, '急性', LES, 'start', 15); lbl(g, 780, 100, '慢性', BLUE, 'start', 15);
    var RW = [['头痛', '极剧烈', '持续钝痛，阵发加剧，夜间痛醒'], ['视乳头水肿', '不一定出现', '典型，有诊断价值'], ['展神经麻痹', '多无', '较常见（单或双侧）'], ['意识、生命体征', '改变早而明显，甚至去大脑强直', '不一定出现，出现也缓慢'], ['癫痫', '多有，可为强直-阵挛发作', '可有，多为部分性'], ['脑疝', '发生快，有时数小时', '缓慢，甚至不发生'], ['常见病因', 'SAH、脑出血、脑膜炎、脑炎', '肿瘤、炎症及出血后粘连']];
    var hl = S('rect', { x: 494, y: 108, width: 438, height: 46, rx: 8, class: 'rowhl' }, g);
    var rows = RW.map(function (r, i) {
      var yy = 126 + i * 48, R = G(g);
      blk(R, 502, yy, r[0], 13, 104, INK, 700); blk(R, 612, yy, r[1], 13, 158); blk(R, 780, yy, r[2], 13, 152);
      S('line', { x1: 496, y1: yy + 30, x2: 930, y2: yy + 30, class: 'gridl' }, R); return R;
    });
    S('rect', { x: 498, y: 456, width: 430, height: 66, rx: 9, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, g);
    lbl(g, 510, 476, '特发性颅内压增高（假性脑瘤）', BLUE, 'start', 13); blk(g, 510, 496, '腰穿 ≥250 mmH₂O，影像无占位、脑室不扩大；除视乳头水肿、展神经麻痹外无定位体征。', 12.5, 410, INK, 600);
    var SA = [[62, 134], [112, 134], [160, 134], [210, 134]], EA = [[50, 214], [104, 184], [106, 234], [168, 196], [170, 232], [224, 214], [100, 160], [160, 160], [226, 162], [48, 160], [90, 220], [212, 232]];
    seq.tick = function (t) {
      seqIn(rows, t, 200, 500); hl.setAttribute('y', 126 + (Math.max(0, Math.floor((t - 200) / 1700)) % 7) * 48 - 19); hl.setAttribute('opacity', t > 3800 ? 1 : 0);
      var f = Sh.ease(ramp(t % 6500, 600, 4600));
      dA.forEach(function (d, i) { var a = SA[i % 4], b = EA[i], q = ramp(f, i * .04, .5 + i * .04); d.setAttribute('cx', (a[0] + (b[0] - a[0]) * q).toFixed(1)); d.setAttribute('cy', (124 + (b[1] - 124) * q).toFixed(1)); });
      cA.forEach(function (c, i) { c.g.setAttribute('transform', 'translate(' + ((i - 1) * 6 * f).toFixed(1) + ',' + (4 * f).toFixed(1) + ')'); });
      dB.forEach(function (d, i) { var c = cB[i % 3], an = i * 2.1, r0 = 44, r1 = 14 + (i % 3) * 4, r = r0 + (r1 - r0) * f; d.setAttribute('cx', (c.x + r * Math.cos(an)).toFixed(1)); d.setAttribute('cy', (Math.max(152, c.y + r * .8 * Math.sin(an))).toFixed(1)); });
      cB.forEach(function (c) { var s = 1 + .34 * f; c.g.setAttribute('transform', 'translate(' + (c.x * (1 - s)).toFixed(2) + ',' + (c.y * (1 - s)).toFixed(2) + ') scale(' + s.toFixed(3) + ')'); });
    };
  }

  /* ---------- 冠状面（四种脑疝共用） ---------- */
  function coronal(g, x, y, s) {
    var B = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), o = {};
    var MR = function (p) { return p.map(function (q) { return [440 - q[0], q[1]]; }); };
    var HR = [[226, 32], [290, 38], [350, 70], [390, 124], [401, 180], [388, 236], [362, 284], [330, 316], [298, 310], [274, 300], [262, 284], [266, 266], [250, 254], [233, 248], [228, 220], [227, 180], [229, 148], [226, 120], [225, 76]];
    var VR = [[229, 134], [252, 126], [276, 130], [284, 142], [266, 146], [246, 152], [232, 150]];
    var SU = [[[300, 42], [296, 70]], [[346, 70], [328, 92]], [[384, 116], [356, 126]], [[399, 172], [340, 186], [318, 196]], [[388, 232], [356, 228]], [[362, 280], [344, 262]], [[258, 36], [258, 62]]];
    function warp(p) {
      var dx = -27 * (o.mid || 0) * Math.exp(-Math.pow((p[1] - 158) / 66, 2)) * Math.max(0, 1 - Math.abs(p[0] - 220) / 190);
      var dy = 24 * (o.cen || 0) * Math.exp(-Math.pow((p[0] - 220) / 62, 2)) * ramp(p[1], 120, 230);
      return [p[0] + dx, p[1] + dy];
    }
    var P = function (pts, closed, k) { return pts2d(pts.map(warp), closed, k); };
    function el(a) { return S('path', a, B); }
    // 颅腔与颅骨
    S('path', { d: 'M196,432 C150,430 104,420 92,384 C84,360 92,346 104,338 C60,300 22,250 22,180 C22,80 110,14 220,14 C330,14 418,80 418,180 C418,250 380,300 336,338 C348,346 356,360 348,384 C336,420 290,430 244,432 Z', fill: 'var(--csf)', opacity: .55 }, B);
    var hl = el({ class: 'hemi' }), hr = el({ class: 'hemi' });
    var suL = SU.map(function () { return el({ class: 'sulc' }); }), suR = SU.map(function () { return el({ class: 'sulc' }); });
    var cc = el({ fill: 'none', stroke: 'var(--wm)', 'stroke-width': 9, 'stroke-linecap': 'round' }), ccE = el({ fill: 'none', stroke: 'var(--edge)', 'stroke-width': 1, opacity: .7 });
    var thL = S('ellipse', { rx: 17, ry: 23, class: 'nuc' }, B), thR = S('ellipse', { rx: 17, ry: 23, class: 'nuc' }, B);
    var vl = el({ class: 'csfv' }), vr = el({ class: 'csfv' }), v3 = S('ellipse', { class: 'csfv' }, B);
    var mass = el({ class: 'mass' });
    var cing = S('ellipse', { rx: 11, ry: 15, class: 'gyr' }, B);
    S('path', { d: 'M220,20 L220,104', class: 'falx' }, B);
    // 小脑幕、脑干、小脑
    [HRc(), MR(HRc())].forEach(function (p) { el({ d: pts2d(p, true), class: 'cbl' }); });
    [[[262, 352], [300, 348], [332, 364]], [[254, 368], [300, 364], [336, 382]], [[252, 386], [292, 384], [324, 398]]].forEach(function (p) { el({ d: pts2d(p), class: 'fol' }); el({ d: pts2d(MR(p)), class: 'fol' }); });
    function HRc() { return [[258, 340], [300, 334], [334, 352], [338, 380], [316, 406], [282, 416], [254, 404], [247, 384], [252, 362]]; }
    var toR = el({ class: 'gyr' }), toL = el({ class: 'gyr' });
    var stem = el({ class: 'stem' }), midb = el({ class: 'midb' });
    var unc = el({ class: 'gyr' });
    var cn3 = el({ class: 'cn3' });
    el({ d: 'M356,332 C322,318 288,310 264,310', class: 'tent' }); el({ d: 'M84,332 C118,318 152,310 176,310', class: 'tent' });
    S('path', { d: 'M196,432 C150,430 104,420 92,384 C84,360 92,346 104,338 C60,300 22,250 22,180 C22,80 110,14 220,14 C330,14 418,80 418,180 C418,250 380,300 336,338 C348,346 356,360 348,384 C336,420 290,430 244,432', class: 'skull' }, B);
    function set(a) {
      o = a; var u = a.unc || 0, m = a.mass || 0, c = a.cen || 0, t = a.ton || 0, d = a.mid || 0;
      hr.setAttribute('d', P(HR, true, .85)); hl.setAttribute('d', P(MR(HR), true, .85));
      SU.forEach(function (p, i) { suR[i].setAttribute('d', P(p)); suL[i].setAttribute('d', P(MR(p))); suR[i].setAttribute('opacity', (1 - .75 * m).toFixed(2)); });
      var cp = P([[176, 126], [198, 114], [220, 111], [242, 114], [264, 126]]); cc.setAttribute('d', cp); ccE.setAttribute('d', cp);
      var a1 = warp([194, 198]), a2 = warp([246, 198]); thL.setAttribute('cx', a1[0]); thL.setAttribute('cy', a1[1]); thR.setAttribute('cx', a2[0]); thR.setAttribute('cy', a2[1]);
      var k = 1 - .62 * m; vr.setAttribute('d', P(VR.map(function (q) { return [231 + (q[0] - 231) * k, 138 + (q[1] - 138) * k]; }), true)); vl.setAttribute('d', P(MR(VR).map(function (q) { return [q[0] - (209 - q[0]) * .18 * m, q[1] + (q[1] - 138) * .3 * m]; }), true));
      var w = warp([220, 200]); v3.setAttribute('cx', w[0]); v3.setAttribute('cy', w[1]); v3.setAttribute('rx', 4 - 1.5 * m); v3.setAttribute('ry', 20);
      if (m > .02) { var rx = 14 + 42 * m, ry = 12 + 36 * m; mass.setAttribute('d', pts2d([[330 - rx, 156], [330 - rx * .6, 156 - ry * .85], [330 + rx * .1, 156 - ry], [330 + rx * .8, 156 - ry * .7], [330 + rx, 156 + ry * .1], [330 + rx * .6, 156 + ry * .85], [330 - rx * .2, 156 + ry], [330 - rx * .8, 156 + ry * .6]], true)); mass.setAttribute('opacity', 1); } else mass.setAttribute('opacity', 0);
      cing.setAttribute('cx', 238 - 27 * d); cing.setAttribute('cy', 94 + 20 * d); cing.setAttribute('transform', 'rotate(' + (-34 * d).toFixed(1) + ' ' + (238 - 27 * d) + ' ' + (94 + 20 * d) + ')');
      unc.setAttribute('d', pts2d([[298, 284], [272 - 6 * u, 276 + 8 * u], [260 - 20 * u, 288 + 26 * u], [264 - 18 * u, 302 + 30 * u], [284 - 8 * u, 306 + 8 * u], [302, 304]], true));
      var mx = -12 * u, dy = 14 * c;
      midb.setAttribute('d', pts2d([[194 + mx, 304 + dy], [208 + mx, 297 + dy], [232 + mx, 297 + dy], [246 + mx - 5 * u, 304 + dy], [250 + mx - 9 * u, 322 + dy], [238 + mx, 344 + dy], [202 + mx, 344 + dy], [190 + mx, 322 + dy]], true));
      stem.setAttribute('d', pts2d([[200 + mx * .8, 334 + dy], [240 + mx * .8, 334 + dy], [256, 362 + dy * .6], [250, 388 + dy * .4], [236, 402], [232, 454], [208, 454], [204, 402], [190, 388 + dy * .4], [184, 362 + dy * .6]], true, .7));
      cn3.setAttribute('d', 'M' + (244 + mx) + ',320 C' + (258 - 4 * u) + ',' + (328 + 10 * u) + ' 280,' + (330 + 8 * u) + ' 306,324');
      var ty = 34 * t; toR.setAttribute('d', pts2d([[240, 398], [254, 398], [257 - 5 * t, 412 + ty * .8], [246 - 4 * t, 424 + ty], [238 - 2 * t, 416 + ty]], true)); toL.setAttribute('d', pts2d([[200, 398], [186, 398], [183 + 5 * t, 412 + ty * .8], [194 + 4 * t, 424 + ty], [202 + 2 * t, 416 + ty]], true));
    }
    set({});
    return { g: B, set: set, cing: cing, unc: unc, cn3: cn3, midb: midb, stem: stem, ton: [toR, toL], th: [thL, thR], at: function (px, py) { return [x + px * s, y + py * s]; } };
  }

  /* ---------- 四种脑疝 ---------- */
  function rHernia() {
    var g = L.root;
    title('脑疝：脑组织从压力高处挤向压力低处，四个出口');
    panel(20, 48, 460, 484);
    var C = coronal(g, 30, 62, 1.0), A = C.at;
    lbl(g, 40, 74, '冠状面（患者右侧在左）', MUT, 'start', 12, 600);
    var N = [[A(186, 62), A(236, 88)], [A(322, 268), A(280, 290)], [A(150, 246), A(204, 220)], [A(140, 432), A(192, 412)]].map(function (p, i) {
      var q = G(g, 1); lead(q, p[0][0], p[0][1], p[1][0], p[1][1], LES); var c = S('circle', { cx: p[0][0], cy: p[0][1], r: 13, fill: LES }, q); lbl(q, p[0][0], p[0][1] + 5, String(i + 1), '#fff', 'middle', 14.5); return c;
    });
    var ar = S('path', { class: 'arr', opacity: 0 }, g);
    var AR = [[A(262, 116), A(196, 126)], [A(262, 268), A(238, 322)], [A(220, 176), A(220, 262)], [A(248, 392), A(244, 452)]];
    lbl(g, A(232, 40)[0], A(232, 40)[1], '大脑镰', MUT, 'start', 12.5, 700, 'halo'); lead(g, A(368, 336)[0], A(368, 336)[1], A(346, 326)[0], A(346, 326)[1], MUT); lbl(g, A(372, 341)[0], A(372, 341)[1], '小脑幕', MUT, 'start', 12.5, 700, 'halo'); lbl(g, A(262, 448)[0], A(262, 448)[1], '枕骨大孔', MUT, 'start', 12.5, 700, 'halo');
    var CD = [
      ['大脑镰下疝（扣带回疝）', '扣带回及邻近额回 → 经大脑镰下缘到对侧', '对侧下肢轻偏瘫、排便功能障碍，一般无严重意识障碍；临床难诊断，靠 CT、MRI'],
      ['钩回疝（小脑幕裂孔疝 · 外侧型）', '颞叶海马回、钩回 → 小脑幕裂孔', '动眼神经麻痹早（先看瞳孔），意识障碍进行性恶化，双侧锥体束征；最常继发于大脑半球脑卒中'],
      ['中心疝（小脑幕裂孔疝 · 中央型）', '丘脑、第三脑室、基底核下移，脑干逐层受累', '意识障碍明显、呼吸改变明显，瞳孔中晚期才变，易出现去皮质或去大脑强直；见于中线、深部占位'],
      ['枕骨大孔疝（小脑扁桃体疝）', '小脑扁桃体 → 颈椎管上端', '枕颈痛、颈强直或强迫头位、后组脑神经受累；急性可突发呼吸循环衰竭；多见于颅后窝占位']
    ];
    var cards = CD.map(function (c, i) {
      var y = 48 + i * 122, R = S('g', null, g), r = S('rect', { x: 494, y: y, width: 446, height: 114, rx: 11, class: 'lvr' }, R);
      S('circle', { cx: 516, cy: y + 23, r: 12, fill: LES }, R); lbl(R, 516, y + 28, String(i + 1), '#fff', 'middle', 13.5);
      lbl(R, 536, y + 28, c[0], INK, 'start', 15); lbl(R, 508, y + 52, c[1], BLUE, 'start', 13); blk(R, 508, y + 72, c[2], 12.8, 422);
      return R;
    });
    var cur = -1;
    seq.tick = function (t) {
      var k = Math.floor(t / 3700) % 4, ph = (t % 3700) / 3700, f = Sh.ease(ramp(ph, .12, .6)) * (1 - ramp(ph, .92, 1));
      if (k !== cur) { cur = k; cards.forEach(function (c, i) { c.classList.toggle('on', i === k); }); N.forEach(function (n, i) { n.setAttribute('r', i === k ? 16 : 12); n.setAttribute('opacity', i === k ? 1 : .45); }); var a = AR[k]; ar.setAttribute('d', arrow(a[0], a[1])); C.cing.classList.toggle('hot', k === 0); C.unc.classList.toggle('hot', k === 1); C.th.forEach(function (e) { e.classList.toggle('hot', k === 2); }); C.ton.forEach(function (e) { e.classList.toggle('hot', k === 3); }); }
      C.set(k === 0 ? { mid: f, mass: f * .8 } : k === 1 ? { unc: f, mass: f * .55, mid: f * .5 } : k === 2 ? { cen: f } : { ton: f });
      ar.setAttribute('opacity', (f * (.65 + .35 * Math.sin(t / 160))).toFixed(2));
    };
  }
  function arrow(a, b) { var an = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 13; return 'M' + a.join(',') + ' L' + b.join(',') + ' M' + b.join(',') + ' L' + (b[0] - h * Math.cos(an - .5)).toFixed(1) + ',' + (b[1] - h * Math.sin(an - .5)).toFixed(1) + ' M' + b.join(',') + ' L' + (b[0] - h * Math.cos(an + .5)).toFixed(1) + ',' + (b[1] - h * Math.sin(an + .5)).toFixed(1); }

  /* ---------- 钩回疝 ---------- */
  function rUncal() {
    var g = L.root;
    title('左侧半球血肿增大：颞叶钩回被挤进小脑幕裂孔');
    panel(20, 48, 460, 484);
    var C = coronal(g, 30, 62, 1.0), A = C.at;
    lbl(g, 40, 74, '冠状面（患者右侧在左）', MUT, 'start', 12, 600);
    function tag(x, y, s, tx, ty, c, an) { var p = A(x, y), q = A(tx, ty); lead(g, p[0], p[1], q[0], q[1], c); lbl(g, p[0] + (an === 'end' ? -4 : an === 'middle' ? 0 : 4), p[1] + (an === 'middle' ? -5 : 4), s, c || INK, an || 'start', 12.8, 700, 'halo'); }
    lbl(g, A(330, 160)[0], A(330, 160)[1], '血肿', '#fdfdfd', 'middle', 13.5);
    tag(330, 262, '颞叶钩回', 276, 294, INK); tag(364, 356, '动眼神经', 300, 330, PUR); tag(120, 292, '中脑', 194, 316, INK, 'end'); tag(72, 346, '小脑幕', 100, 328, MUT, 'end'); tag(150, 60, '中线向健侧移位', 204, 112, MUT, 'middle');
    // 右侧
    panel(494, 48, 446, 196, '患者的眼睛和意识', PUR);
    var E = {};
    [['R', 580, '右眼'], ['L', 700, '左眼（病灶侧）']].forEach(function (e) {
      var x = e[1], cp = S('clipPath', { id: 'ec' + e[0] }, g); S('path', { d: 'M' + (x - 46) + ',126 Q' + x + ',88 ' + (x + 46) + ',126 Q' + x + ',160 ' + (x - 46) + ',126 Z' }, cp);
      S('path', { d: 'M' + (x - 46) + ',126 Q' + x + ',88 ' + (x + 46) + ',126 Q' + x + ',160 ' + (x - 46) + ',126 Z', fill: '#f4f1ea' }, g);
      var I = S('g', { 'clip-path': 'url(#ec' + e[0] + ')' }, g), ir = S('g', null, I); S('circle', { cx: x, cy: 124, r: 19, fill: '#6a4a2c' }, ir); var p = S('circle', { cx: x, cy: 124, r: 7, fill: '#0b0b0b' }, ir), lid = S('rect', { x: x - 50, y: 74, width: 100, height: 0, fill: 'var(--skin2)' }, I);
      S('path', { d: 'M' + (x - 46) + ',126 Q' + x + ',88 ' + (x + 46) + ',126 Q' + x + ',160 ' + (x - 46) + ',126 Z', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 2.5 }, g);
      lbl(g, x, 180, e[2], MUT, 'middle', 12.5, 600); E[e[0]] = { p: p, ir: ir, lid: lid };
    });
    var pt = lbl(g, 640, 206, '', PUR, 'middle', 14.5);
    S('rect', { x: 782, y: 86, width: 142, height: 112, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)' }, g); lbl(g, 853, 112, '意识', MUT, 'middle', 13); var cs = lbl(g, 853, 148, '', INK, 'middle', 22); var ct = lbl(g, 853, 180, '', MUT, 'middle', 12.5, 600);
    blk(g, 510, 232, '支配瞳孔的副交感纤维在动眼神经表面，所以外压时瞳孔最先变。', 12.5, 420, MUT, 600);
    var ST = [
      ['早期', '颅内压增高症状明显加重；同侧瞳孔先短暂缩小，随后散大、对光反射迟钝', PUR],
      ['进展期', '动眼神经完全麻痹：上睑下垂、眼球外斜；大脑脚受压 → 对侧偏瘫、病理征，随后双侧锥体束征；意识障碍进行性加重', ORG],
      ['晚期', '双侧瞳孔散大固定、去大脑强直，呼吸和循环衰竭', LES]
    ];
    var cards = ST.map(function (c, i) { var y = [254, 330, 428][i], h = [68, 90, 60][i], R = S('g', null, g); S('rect', { x: 494, y: y, width: 446, height: h, rx: 10, class: 'lvr' }, R); lbl(R, 508, y + 28, c[0], c[2], 'start', 15.5); blk(R, 574, y + 25, c[1], 13.2, 356); return R; });
    blk(g, 498, 508, '处理：立即静脉滴注 20% 甘露醇等降颅压，保持气道通畅，急查头颅 CT，请神经外科评估手术。', 13, 440, INK, 700);
    seq.tick = function (t) {
      var f = Sh.ease(ramp(t % 14000, 600, 11200)), k = f < .4 ? 0 : f < .82 ? 1 : 2;
      C.set({ mass: f, mid: f, unc: Math.max(0, (f - .12) / .88) });
      C.unc.classList.toggle('hot', f > .3); C.cn3.classList.toggle('hot', f > .32); C.midb.classList.toggle('hot', f > .55);
      var pl = f < .2 ? 7 : f < .32 ? 7 - 3.4 * ramp(f, .2, .28) : 3.6 + 11 * ramp(f, .32, .55), pr = 7 + 7.6 * ramp(f, .84, .95);
      E.L.p.setAttribute('r', pl.toFixed(1)); E.R.p.setAttribute('r', pr.toFixed(1)); var c3 = ramp(f, .45, .66); E.L.ir.setAttribute('transform', 'translate(' + (15 * c3).toFixed(1) + ',' + (4 * c3).toFixed(1) + ')'); E.L.lid.setAttribute('height', (52 * c3).toFixed(1)); E.R.lid.setAttribute('height', (30 * ramp(f, .5, .9)).toFixed(1));
      pt.textContent = f < .2 ? '双侧瞳孔等大' : f < .32 ? '左侧瞳孔短暂缩小（刺激期）' : f < .55 ? '左侧瞳孔散大，对光反射消失' : f < .84 ? '左侧动眼神经完全麻痹' : '双侧瞳孔散大固定';
      cs.textContent = f < .25 ? '清醒' : f < .45 ? '嗜睡' : f < .65 ? '昏睡' : '昏迷'; cs.style.fill = f < .25 ? GRN : f < .65 ? ORG : LES; ct.textContent = f < .25 ? '' : '进行性加重';
      cards.forEach(function (c, i) { c.classList.toggle('on', i === k); });
    };
  }

  /* ---------- 枕骨大孔疝 ---------- */
  function rTonsil() {
    var g = L.root;
    title('颅后窝占位：小脑扁桃体被挤进枕骨大孔，压迫延髓');
    panel(20, 48, 460, 484);
    lbl(g, 36, 74, '正中矢状面（面朝左）', MUT, 'start', 12, 600);
    var B = S('g', { transform: 'translate(24,62)' }, g);
    function el(a) { return S('path', a, B); }
    var PT = plTonsil(B); lbl(B, 236, 62, '大脑（幕上）', 'var(--ink)', 'middle', 12.5, 600, 'halo');
    S('line', { x1: 170, y1: 334, x2: 268, y2: 338, stroke: LES, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, B);
    function tg(x, y, s, tx, ty, c, an) { lead(B, x, y - 4, tx, ty, c); lbl(B, x + (an === 'end' ? -4 : 4), y, s, c || INK, an || 'start', 12.8, 700, 'halo'); }
    tg(64, 330, '斜坡', 148, 296, MUT, 'end'); tg(64, 366, '延髓', 200, 312, INK, 'end'); tg(64, 294, '脑桥', 136, 208, INK, 'end'); lbl(B, 356, 262, '小脑', INK, 'middle', 12.8, 700, 'halo'); tg(318, 372, '枕骨大孔', 262, 340, LES); tg(318, 404, '小脑扁桃体', 244, 370, INK); var ml = lbl(B, 330, 209, '占位', '#fff', 'middle', 13);
    // 呼吸监护
    S('rect', { x: 494, y: 48, width: 446, height: 128, rx: 12, class: 'mon' }, g); lbl(g, 510, 74, '呼吸', '#9fb6c0', 'start', 13.5); var rl = lbl(g, 924, 76, '', '#7ff0b0', 'end', 16);
    var resp = S('path', { class: 'ecg', transform: 'translate(510,88)' }, g);
    var CD = [['疼痛和头位', '枕、颈部疼痛，颈强直或强迫头位（硬脑膜和颈神经根受牵拉）', ORG], ['延髓受压', '后组脑神经受累；急性者可突发呼吸骤停、循环功能障碍；意识障碍可在呼吸停止后才出现', LES], ['瞳孔', '不像钩回疝那样早期单侧散大，变化出现较晚', PUR], ['诱因', '用力排便、不当的腰穿。多见于颅后窝占位；幕上病变先形成小脑幕裂孔疝，再合并枕骨大孔疝', BLUE]];
    var cards = CD.map(function (c, i) { var y = [186, 254, 340, 408][i], h = [60, 78, 60, 78][i], R = S('g', null, g); S('rect', { x: 494, y: y, width: 446, height: h, rx: 10, class: 'lvr' }, R); lbl(R, 508, y + 26, c[0], c[2], 'start', 14.5); blk(R, 600, y + 24, c[1], 13, 330); return R; });
    blk(g, 498, 508, '严禁腰穿：椎管内压力骤降，颅腔与椎管的压力差加大，会诱发或加重此疝。', 13.5, 440, LES, 700);
    seq.tick = function (t) {
      var f = Sh.ease(ramp(t % 13000, 600, 9600)), a = -7 * f;
      PT.set(f);
      var d = 'M0,40', stop = ramp(f, .78, .86), amp = 25 * (1 - .35 * f) * (1 - stop), per = 62 + 46 * f;
      for (var x = 0; x <= 414; x += 4) d += ' L' + x + ',' + (40 - amp * Math.sin((x + t / 20) / per * Math.PI * 2) * (f > .6 ? 1 + .45 * Math.sin(x / 37) : 1)).toFixed(1);
      resp.setAttribute('d', d); rl.textContent = f < .3 ? '节律平稳' : f < .6 ? '呼吸变慢' : f < .82 ? '呼吸不规则' : '呼吸骤停！'; rl.style.fill = f < .3 ? '#7ff0b0' : f < .82 ? '#ffd27a' : '#ff8a7a';
      var k = f < .3 ? 0 : f < .84 ? 1 : f < .97 ? 2 : 3; cards.forEach(function (c, i) { c.classList.toggle('on', i === k); });
    };
  }

  /* ---------- 强直姿势 ---------- */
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
  function sag(g, x, y, s) {
    var B = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), m = function (a, b) { return [30 + (a - 24) * .71, 12 + (b - 6) * .83]; }; Med.draw(B, m, { k: .6 }); return B;
  }
  /* ---------- 颅后窝：占位把扁桃体挤进枕骨大孔 ---------- */
  function plTonsil(B) {
    var A = window.Atlas, m = function (x, y) { return [-190 + x * 1.3, -138 + y * 1.5]; }, H = Med.head(B, m, { k: 1.45, csf: 1, cp: false, ton: 1, move: 1, clip: [-3, 22, 458, 446], ext: 420 }), h = H.br, last = -1;
    var ms = A.solid(H.g, A.ell(330, 204, 17, 17), '#b23b34', { ao: 12, rim: 3, sw: 1.4 }), hot = S('path', { d: '', fill: 'var(--lesion)', 'fill-opacity': 0, class: 'flat' }, H.g);
    function bump(v, c, w) { var u = (v - c) / w; return u * u >= 1 ? 0 : Math.pow(1 - u * u, 2); }
    return { H: H, set: function (f) {
      if (Math.abs(f - last) < .012 && f !== 0 && f !== 1) return; last = f;
      h.push(function (x, y) { var dx = -9 * f * bump(y, 236, 86) - 4 * f * bump(y, 312, 60), dy = 4 * f * Math.max(0, Math.min(1, (y - 210) / 60)); if (x > 330 && y > 196 && y < 300) dx -= 12 * f * bump(y, 236, 60); return [x + dx, y + dy]; }, f);
      h.cb.setAttribute('transform', 'translate(0,' + (5 * f).toFixed(1) + ')'); var r = 17 + 23 * f; ms.set(A.ell(330, 204, r, r)); hot.setAttribute('d', h.ton.body.getAttribute('d')); hot.setAttribute('fill-opacity', (.42 * Math.max(0, Math.min(1, (f - .4) / .2))).toFixed(2));
    } };
  }
  // 俯视仰卧的人：头、衬衫、短裤、四肢按关节连成有粗细的肢体；返回 set(姿势, 程度)
  function supine(g, x, y, s) {
    var A = window.Atlas, B = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')', class: 'flat' }, g), SH = '#7d93ae', PT = '#5f7186', DK = A.DK, mx = A.mx, SK = 'var(--skin)', dk = mx(SK, 42, '#4a1c10');
    A.solid(B, 'M-70,-14 H70 C78,-14 84,-8 84,0 V334 C84,342 78,348 70,348 H-70 C-78,348 -84,342 -84,334 V0 C-84,-8 -78,-14 -70,-14 Z', mx('#cfc8ba', 40, 'var(--pan)'), { ao: 12, aoo: .4, rim: 2, sw: 1 }); A.solid(B, 'M-46,2 C-50,-8 46,-8 48,2 C52,14 52,32 47,42 C30,49 -30,49 -46,42 C-52,30 -51,12 -46,2 Z', mx('#e4dfd4', 62, 'var(--pan)'), { ao: 12, aoo: .4, rim: 2, sw: 1 });
    var LM = A.flesh(B, 3.4), leg = [0, 1].map(function () { return S('path', null, LM); }), foot = [0, 1].map(function () { return S('path', { d: 'M-7,-12 C-9,-2 -9,8 -6,15 C-3,20 5,20 7,14 C9,6 8,-4 6,-12 Z' }, LM); });
    var pt = S('g', null, B); pt.style.filter = Sh.fx('vol', 4); var pan = [0, 1].map(function () { return S('path', { fill: PT, stroke: mx(PT, 55, DK), 'stroke-width': .9 }, pt); });
    var N = A.flesh(B, 3); S('path', { d: 'M-9,40 L9,40 C10,54 14,58 22,62 L-22,62 C-14,58 -10,54 -9,40 Z' }, N);
    A.cloth(B, 'M-10,57 C-6,63 6,63 10,57 C20,58 30,60 37,66 C41,78 36,92 34,106 C32,128 33,150 35,176 C18,184 -18,184 -35,176 C-33,150 -32,128 -34,106 C-36,92 -41,78 -37,66 C-30,60 -20,58 -10,57 Z', SH, ['M-20,84 C-14,100 -14,130 -20,158', 'M20,84 C14,100 14,130 20,158', 'M-8,150 C-2,156 6,156 12,150'], 'M-34,172 C-18,180 18,180 34,172', .9);
    var AM = A.flesh(B, 3.4), arm = [0, 1].map(function () { return S('path', null, AM); }), hand = [0, 1].map(function () { return S('path', null, AM); }), sg = S('g', null, B); sg.style.filter = Sh.fx('vol', 3); var slv = [0, 1].map(function () { return S('path', { fill: SH, stroke: mx(SH, 55, DK), 'stroke-width': .9 }, sg); });
    var OPEN = 'M-6.4,-4 C-7.6,4 -8,10 -6.6,16 C-6,22 -4,25 -2,25 C1,26 4,24 5,20 C6.6,14 7,4 6.2,-4 Z', FIST = 'M-6.6,-4 C-8.6,3 -8.4,10 -4,12.6 C1,14.6 7,12 8,6 C8.6,1 7.4,-2 6.2,-4 Z';
    var H = S('g', null, B); Sh.headBase(H, 0, 24, 20, 26); [-1, 1].forEach(function (k) { A.soft(H, 'M' + k * 4 + ',22.6 Q' + k * 8.6 + ',25.4 ' + k * 13 + ',22.4', '#2a1712', 1.5, .9, .2); }); A.lips(H, 0, 38, 6);
    var REST = { a: [[34, 72], [52, 122], [57, 172]], l: [[15, 174], [20, 238], [25, 300]], ft: [30, 314, 24], hd: 0 };
    var KIND = { dc: { a: [[34, 72], [55, 118], [18, 96]], l: [[14, 174], [14, 240], [12, 306]], ft: [10, 322, -8], hd: 0 }, db: { a: [[34, 72], [45, 128], [49, 186]], l: [[14, 174], [14, 240], [12, 306]], ft: [10, 322, -8], hd: -6 } };
    function n(v) { return v.toFixed(1); }
    return function (kind, a) {
      var K = KIND[kind], mix = function (p, q) { return p.map(function (v, i) { return v + (q[i] - v) * a; }); };
      [-1, 1].forEach(function (sd, i) {
        var ar = REST.a.map(function (p, k) { var q = mix(p, K.a[k]); return [q[0] * sd, q[1]]; }), le = REST.l.map(function (p, k) { var q = mix(p, K.l[k]); return [q[0] * sd, q[1]]; }), ft = mix(REST.ft, K.ft), an = Math.atan2(ar[2][1] - ar[1][1], ar[2][0] - ar[1][0]) * 180 / Math.PI - 90;
        arm[i].setAttribute('d', A.limbPath(ar, [18, 14.5, 10.5], [[1.6, 1], [1.4, 1]])); slv[i].setAttribute('d', A.limbPath([ar[0], [ar[0][0] + (ar[1][0] - ar[0][0]) * .52, ar[0][1] + (ar[1][1] - ar[0][1]) * .52]], [23, 20])); hand[i].setAttribute('d', kind === 'dc' && a > .5 ? FIST : OPEN);
        hand[i].setAttribute('transform', 'translate(' + n(ar[2][0]) + ',' + n(ar[2][1]) + ') rotate(' + n(an + (kind === 'dc' ? 46 * a * sd : 0)) + ') scale(' + (kind === 'db' ? n(sd * (1 - .35 * a)) : sd) + ',1)');
        leg[i].setAttribute('d', A.limbPath(le, [27, 20, 13.5], [[2, 1], [2.4, 1]])); pan[i].setAttribute('d', A.limbPath([le[0], [le[0][0] + (le[1][0] - le[0][0]) * .56, le[0][1] + (le[1][1] - le[0][1]) * .56]], [33, 28])); foot[i].setAttribute('transform', 'translate(' + n(ft[0] * sd) + ',' + n(ft[1]) + ') rotate(' + n(-ft[2] * sd) + ') scale(' + sd + ',1)');
      });
      H.setAttribute('transform', 'translate(0,' + n(K.hd * a) + ')');
    };
  }
  function rPosture() {
    var g = L.root;
    title('强痛刺激后的姿势：上肢屈，还是四肢全伸？');
    var D = [
      { x: 20, k: 'dc', n: '去皮质强直：上屈下伸', c: BLUE, li: ['双上肢屈曲内收，腕及手指屈曲', '双下肢伸直，足屈曲', '对光、角膜反射存在；能无意识睁眼闭眼，有睡眠觉醒周期', '见于缺氧性脑病、脑炎、中毒、严重颅脑外伤'], w: '病灶：双侧大脑皮质广泛损害，皮质下功能保存' },
      { x: 490, k: 'db', n: '去大脑强直：四肢全伸', c: LES, li: ['双上肢伸直旋内，双下肢伸直跖屈', '角弓反张、牙关紧闭', '病理征阳性，多有双侧瞳孔散大固定，呼吸节律改变', '脑干已受累，比去皮质强直更重'], w: '病灶：中脑水平或上位脑桥' }
    ];
    var F = D.map(function (d) {
      panel(d.x, 48, 450, 484, d.n, d.c);
      var fg = supine(g, d.x + 104, 102, 1.14);
      var B = sag(g, d.x + 226, 84, .56);
      if (d.k === 'dc') [[64, 62], [160, 26], [262, 46], [318, 106], [42, 112]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 24, class: 'les flat' }, B); }); else S('ellipse', { cx: 220, cy: 160, rx: 34, ry: 27, class: 'les flat' }, B);
      var y = blk(g, d.x + 214, 282, d.w, 14, 222, d.c, 700); bul(g, d.x + 214, y + 6, d.li, 13, 224, 6);
      return fg;
    });
    lbl(g, 124, 518, '俯视：患者仰卧', MUT, 'middle', 12, 600); lbl(g, 594, 518, '俯视：患者仰卧', MUT, 'middle', 12, 600);
    seq.tick = function (t) { var ph = (t % 6000) / 6000, a = Sh.ease(ramp(ph, .15, .32)) * (1 - Sh.ease(ramp(ph, .86, .98))), sh = a > .95 ? Math.sin(t / 60) * .012 : 0; F[0]('dc', a + sh); F[1]('db', a + sh); };
  }

  function ul(a) { return '<ul>' + a.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }
  function tb(h, r) { return '<div class="tw"><table><tr>' + h.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>' + r.map(function (x) { return '<tr>' + x.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  var HTML = {
    coma: '<h2>意识障碍分级</h2><p class="en">第三章第一节 意识障碍（p60）· 2014 原题，25.12 重考</p>' + tb(['级别', '唤醒', '醒后 / 刺激反应', '反射与生命体征'], LV.map(function (v) { return ['<b>' + v.k + '</b>', v.wake, v.resp, v.refl]; })) + '<div class="box tip"><b class="t">三级昏迷怎么分</b>浅昏迷：疼痛有回避，反射都在，生命体征无明显改变；中昏迷：反射<b>减弱</b>，生命体征<b>已有改变</b>；深昏迷：反射<b>消失</b>，瞳孔散大，生命体征<b>明显改变</b>。</div><div class="box warn"><b class="t">易错</b>意识模糊、谵妄是<b>意识内容</b>改变（注意、定向、错觉幻觉，昼轻夜重），不在嗜睡—昏迷的觉醒度分级里。</div>',
    icp: '<h2>颅内压增高</h2><p class="en">第三章第十七节 颅内压异常和脑疝（p83–84）</p>' + ul(['三主征：<b>头痛、呕吐、视乳头水肿</b>（客观体征）', 'Cushing 反应：血压升高、脉搏减慢、呼吸慢而深', '侧卧位腰穿压力：正常 <b>80～180 mmH₂O</b>（儿童 40～100）；<b>>200</b> 为颅内压增高；<b><60</b> 为低颅压；特发性颅内压增高的界值为 <b>≥250</b>']) + '<div class="box warn"><b class="t">腰穿禁忌</b>明显视乳头水肿或脑疝先兆、怀疑颅后窝占位时禁止腰穿。正常值勿选外科学的 70～200。</div>',
    edema: '<h2>急性与慢性颅内压增高</h2><p class="en">表 3-14（p84）</p>' + tb(['临床表现', '急性', '慢性'], [['头痛', '极剧烈', '持续钝痛，阵发性加剧，夜间痛醒'], ['视乳头水肿', '不一定出现', '典型而具有诊断价值'], ['展神经麻痹', '多无', '较常见'], ['意识障碍、生命体征', '出现早而明显，甚至去大脑强直', '不一定出现，出现则缓慢进展'], ['癫痫', '多有，可为强直-阵挛发作', '可有，多为部分性发作'], ['脑疝', '发生快，有时数小时', '缓慢发生甚至不发生'], ['常见病因', '蛛网膜下腔出血、脑出血、脑膜炎、脑炎', '颅内肿瘤、炎症及出血后粘连']]) + '<h3>脑水肿：最常见的原因</h3>' + ul(['<b>血管源性</b>（最常见）：血脑屏障破坏，水分积在<b>组织间隙</b>；颅脑损伤、炎症、脑卒中、脑肿瘤', '<b>细胞毒性</b>：缺氧、缺血、中毒使细胞膜受损，水分积在<b>细胞内</b>；窒息、CO 中毒、尿毒症、肝性脑病']) + '<div class="box tip"><b class="t">弥漫性与局限性</b>弥漫性增高压力均匀，脑组织无明显移位；局限性增高与邻近脑组织有压力差，易发生脑疝。</div><h3>特发性颅内压增高（假性脑瘤）</h3><p>头痛、呕吐、视力障碍；除视乳头水肿、展神经麻痹外无定位体征；腰穿 ≥250 mmH₂O；CT/MRI 无占位、无脑室扩大。多与肥胖、妊娠、维生素 A 和四环素等有关，多数可自行缓解。</p>',
    hernia: '<h2>四种脑疝</h2><p class="en">第三章第十七节（p85）</p>' + tb(['脑疝', '疝出组织与通道', '关键表现', '多见于'], [['<b>大脑镰下疝</b>（扣带回疝）', '扣带回及邻近额回 → 大脑镰下缘 → 对侧', '对侧下肢轻偏瘫、排便功能障碍；一般无严重意识障碍，靠 CT/MRI 诊断', '幕上一侧占位、水肿'], ['<b>钩回疝</b>（外侧型）', '颞叶海马回、钩回 → 小脑幕裂孔', '<b>动眼神经麻痹早</b>（瞳孔先变），意识障碍进行性恶化，双侧锥体束征', '大脑半球脑卒中'], ['<b>中心疝</b>（中央型）', '丘脑、第三脑室、基底核下移，脑干逐层受累', '意识障碍和<b>呼吸改变</b>明显，<b>瞳孔中晚期才变</b>，易去皮质/去大脑强直', '中线、深部占位；弥漫性颅高压'], ['<b>枕骨大孔疝</b>', '小脑扁桃体 → 颈椎管上端', '枕颈痛、颈强直或强迫头位、后组脑神经受累；急性可突发<b>呼吸循环衰竭</b>', '颅后窝占位；严重脑水肿']]) + '<div class="box tip"><b class="t">记忆</b>“镰下看腿、钩回看瞳、中心看气、枕大看颈”——下肢瘫、瞳孔、呼吸和意识、颈强直与呼吸骤停。</div>',
    uncal: '<h2>小脑幕切迹疝（颞叶钩回疝）</h2><p class="en">教材称小脑幕裂孔疝 · 外侧型（p85）</p>' + ul(['<b>同侧瞳孔</b>：先短暂缩小后散大、对光反射消失（动眼神经受压，副交感纤维在表面）', '<b>对侧偏瘫</b>：大脑脚受压；随后出现双侧锥体束征', '<b>意识障碍</b>进行性恶化；晚期双侧瞳孔散大、去大脑强直、生命体征衰竭', '最常继发于大脑半球的脑卒中']) + '<div class="box tip"><b class="t">与 Weber 综合征的关系</b>都是“同侧动眼神经麻痹 + 对侧偏瘫”，教材指出 Weber 综合征多见于小脑幕裂孔疝。伴颅高压和进行性意识障碍时，先按脑疝抢救。</div><div class="box warn"><b class="t">与中心疝区别</b>钩回疝瞳孔先变；中心疝意识和呼吸先变，瞳孔到中晚期才变。</div>',
    tonsil: '<h2>枕骨大孔疝（小脑扁桃体疝）</h2><p class="en">小脑扁桃体及邻近小脑组织经枕骨大孔疝入颈椎管上端（p85）</p>' + ul(['枕、颈部疼痛，颈强直或强迫头位', '后组脑神经受累、意识障碍', '急性者可突发呼吸衰竭、循环功能障碍；慢性者症状相对轻', '诱因：用力排便、不当的腰穿']) + '<div class="box warn"><b class="t">严禁腰穿</b>放液后压力骤降可诱发呼吸骤停。</div>' + tb(['', '钩回疝', '枕骨大孔疝'], [['早期最特征', '同侧瞳孔散大', '枕颈痛、颈强直'], ['意识障碍', '早、进行性加重', '较晚（可先呼吸骤停）'], ['呼吸骤停', '晚', '早、可突发'], ['受压结构', '动眼神经、中脑', '延髓、后组脑神经'], ['常见病因', '大脑半球脑卒中', '颅后窝占位']]),
    posture: '<h2>去皮质强直 vs 去大脑强直</h2><p class="en">第三章第一节（p61）· 25.12 临床 A1</p>' + tb(['', '去皮质强直', '去大脑强直'], [['上肢', '屈曲内收，腕及手指屈曲', '伸直旋内'], ['下肢', '伸直，足屈曲', '伸直跖屈'], ['躯干', '—', '角弓反张、牙关紧闭'], ['病灶', '双侧大脑皮质广泛损害', '中脑水平或上位脑桥'], ['瞳孔、反射', '对光、角膜反射存在', '多有双侧瞳孔散大固定，病理征阳性'], ['常见病因', '缺氧性脑病、脑炎、中毒、严重颅脑外伤', '脑干受压或出血、中心疝晚期']]) + '<div class="box tip"><b class="t">口诀</b>去皮质“上屈下伸”，去大脑“四肢全伸”。去大脑强直提示脑干受累，更重。</div>'
  };
  Sh.mount({
    title: '意识障碍、颅高压与脑疝',
    sub: '意识分级怎么判断，颅内压增高的三主征、急慢性区别和脑水肿，四种脑疝各压到谁，去皮质与去大脑强直',
    items: ITEMS, defaultId: 'uncal', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.hernia; }, tableName: '四种脑疝'
  });
})();
