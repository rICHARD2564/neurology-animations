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
    S('path', { d: 'M108,150 C130,110 200,116 250,130 L404,128 C430,170 428,240 372,300 C340,330 300,340 262,340 L262,460 L170,460 L176,330 C168,290 140,220 108,150 Z', fill: 'var(--csf)', opacity: .5 }, B);
    el({ d: 'M408,108 C392,58 330,16 246,12 C176,9 122,28 84,64', class: 'skull' });
    el({ d: pts2d([[110, 60], [180, 36], [280, 36], [372, 74], [408, 128], [330, 140], [250, 132], [214, 104], [160, 104], [116, 96]], true), class: 'hemi' });
    lbl(B, 296, 88, '大脑（幕上）', MUT, 'middle', 12.5, 600);
    // 骨
    el({ d: 'M96,140 L126,150 C150,196 172,258 184,318 L176,334 L152,326 C140,268 118,212 90,176 Z', class: 'bone' });
    el({ d: 'M418,96 C452,160 440,250 382,310 C348,342 304,352 266,350 L264,334 C300,334 336,326 366,298 C414,248 424,168 398,112 Z', class: 'bone' });
    [[142, 352, 30, 22], [140, 382, 34, 30], [140, 420, 34, 30], [270, 366, 34, 16], [274, 396, 44, 18], [274, 430, 40, 18]].forEach(function (r) { S('rect', { x: r[0], y: r[1], width: r[2], height: r[3], rx: 6, class: 'bone' }, B); });
    el({ d: 'M236,142 C288,132 350,132 404,140', class: 'tent' });
    var stem = el({ class: 'stem' }), v4 = el({ class: 'csfv' }), cb = el({ class: 'cbl' }), fol = [0, 1, 2, 3].map(function () { return el({ class: 'fol' }); }), mass = S('circle', { class: 'mass' }, B), ton = el({ class: 'gyr' });
    S('line', { x1: 178, y1: 332, x2: 266, y2: 342, stroke: LES, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, B);
    function tg(x, y, s, tx, ty, c, an) { lead(B, x, y - 4, tx, ty, c); lbl(B, x + (an === 'end' ? -4 : 4), y, s, c || INK, an || 'start', 12.8, 700, 'halo'); }
    tg(84, 254, '斜坡', 138, 236, MUT, 'end'); tg(98, 300, '延髓', 196, 282, INK, 'end'); tg(80, 206, '脑桥', 168, 202, INK, 'end'); lbl(B, 330, 268, '小脑', INK, 'middle', 12.8, 700, 'halo'); tg(330, 372, '枕骨大孔', 268, 342, LES); tg(330, 404, '小脑扁桃体', 246, 376, INK); var ml = lbl(B, 322, 208, '占位', '#fff', 'middle', 13);
    // 呼吸监护
    S('rect', { x: 494, y: 48, width: 446, height: 128, rx: 12, class: 'mon' }, g); lbl(g, 510, 74, '呼吸', '#9fb6c0', 'start', 13.5); var rl = lbl(g, 924, 76, '', '#7ff0b0', 'end', 16);
    var resp = S('path', { class: 'ecg', transform: 'translate(510,88)' }, g);
    var CD = [['疼痛和头位', '枕、颈部疼痛，颈强直或强迫头位（硬脑膜和颈神经根受牵拉）', ORG], ['延髓受压', '后组脑神经受累；急性者可突发呼吸骤停、循环功能障碍；意识障碍可在呼吸停止后才出现', LES], ['瞳孔', '不像钩回疝那样早期单侧散大，变化出现较晚', PUR], ['诱因', '用力排便、不当的腰穿。多见于颅后窝占位；幕上病变先形成小脑幕裂孔疝，再合并枕骨大孔疝', BLUE]];
    var cards = CD.map(function (c, i) { var y = [186, 254, 340, 408][i], h = [60, 78, 60, 78][i], R = S('g', null, g); S('rect', { x: 494, y: y, width: 446, height: h, rx: 10, class: 'lvr' }, R); lbl(R, 508, y + 26, c[0], c[2], 'start', 14.5); blk(R, 600, y + 24, c[1], 13, 330); return R; });
    blk(g, 498, 508, '严禁腰穿：椎管内压力骤降，颅腔与椎管的压力差加大，会诱发或加重此疝。', 13.5, 440, LES, 700);
    seq.tick = function (t) {
      var f = Sh.ease(ramp(t % 13000, 600, 9600)), a = -7 * f;
      stem.setAttribute('d', pts2d([[202, 122], [186, 142], [176, 164], [152 + a * .4, 184], [146 + a * .4, 212], [164 + a * .4, 238], [182 + a * .5, 262], [188 + a * .6, 300], [194 + a * .5, 350], [198, 400], [200, 458], [224, 458], [223, 400], [221 + a * .8, 350], [220 + a, 304], [222 + a * .7, 268], [226, 236], [230, 200], [232, 156], [226, 124]], true, .8));
      v4.setAttribute('d', pts2d([[230, 196], [252 - 14 * f, 214], [256 - 20 * f, 230], [238 - 8 * f, 250], [224, 268], [227, 234]], true, .7)); v4.setAttribute('opacity', (1 - .55 * f).toFixed(2));
      cb.setAttribute('d', pts2d([[238, 168], [276, 150], [330, 152], [372, 180], [384, 222], [364, 268], [322, 298], [278, 306], [250, 290 + 4 * f], [246 - 6 * f, 262], [262 - 14 * f, 232], [250 - 8 * f, 206], [234, 188]], true, .85));
      [[[262, 178], [310, 172], [358, 196]], [[262, 206], [312, 200], [374, 224]], [[268, 236], [312, 240], [362, 254]], [[262, 268], [300, 276], [334, 282]]].forEach(function (p, i) { fol[i].setAttribute('d', pts2d(p)); });
      mass.setAttribute('cx', 322); mass.setAttribute('cy', 204); mass.setAttribute('r', (17 + 23 * f).toFixed(1));
      ton.setAttribute('d', pts2d([[252, 284], [276, 292], [272 - 8 * f, 312 + 44 * f], [256 - 8 * f, 322 + 70 * f], [240 - 6 * f, 316 + 66 * f], [236 - 4 * f, 300 + 18 * f]], true, .85));
      ton.classList.toggle('hot', f > .4); stem.classList.toggle('hot', f > .72);
      var d = 'M0,40', stop = ramp(f, .78, .86), amp = 25 * (1 - .35 * f) * (1 - stop), per = 62 + 46 * f;
      for (var x = 0; x <= 414; x += 4) d += ' L' + x + ',' + (40 - amp * Math.sin((x + t / 20) / per * Math.PI * 2) * (f > .6 ? 1 + .45 * Math.sin(x / 37) : 1)).toFixed(1);
      resp.setAttribute('d', d); rl.textContent = f < .3 ? '节律平稳' : f < .6 ? '呼吸变慢' : f < .82 ? '呼吸不规则' : '呼吸骤停！'; rl.style.fill = f < .3 ? '#7ff0b0' : f < .82 ? '#ffd27a' : '#ff8a7a';
      var k = f < .3 ? 0 : f < .84 ? 1 : f < .97 ? 2 : 3; cards.forEach(function (c, i) { c.classList.toggle('on', i === k); });
    };
  }

  /* ---------- 强直姿势 ---------- */
  function sag(g, x, y, s) {
    var B = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g);
    S('path', { d: pts2d([[30, 150], [40, 80], [90, 30], [170, 12], [250, 22], [310, 70], [330, 140], [310, 200], [250, 222], [200, 214], [150, 220], [90, 214], [45, 190]], true), fill: 'var(--wm)', stroke: 'var(--gm)', 'stroke-width': 13 }, B);
    S('path', { d: 'M110,120 C150,96 220,96 250,126', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .6 }, B);
    S('ellipse', { cx: 178, cy: 150, rx: 26, ry: 17, fill: 'var(--gm)', stroke: 'var(--edge)' }, B);
    S('ellipse', { cx: 246, cy: 254, rx: 46, ry: 32, class: 'cbl' }, B);
    S('path', { d: pts2d([[164, 164], [194, 164], [200, 196], [206, 222], [198, 250], [196, 306], [172, 306], [168, 254], [154, 232], [156, 200]], true, .7), class: 'stem' }, B);
    return B;
  }
  function supine(g, x, y, s) {
    var B = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g);
    S('rect', { x: -84, y: -14, width: 168, height: 362, rx: 14, fill: 'var(--pan)', stroke: 'var(--line)', 'stroke-width': 1.5 }, B);
    S('rect', { x: -46, y: -4, width: 92, height: 52, rx: 16, fill: 'var(--pan2)', stroke: 'var(--line)' }, B);
    var LM = []; for (var i = 0; i < 4; i++) LM.push([S('polyline', { class: 'limbO' }, B), S('polyline', { class: 'limbI' }, B)]);
    S('path', { d: 'M-34,62 Q0,50 34,62 L30,168 Q0,182 -30,168 Z', fill: '#6b8fb8', stroke: '#4d6d92', 'stroke-width': 1.4 }, B);
    var AT = []; for (var j = 0; j < 2; j++) AT.push([S('polyline', { class: 'limbO' }, B), S('polyline', { class: 'limbI' }, B)]);
    var H = S('g', null, B); S('rect', { x: -9, y: 40, width: 18, height: 20, class: 'skinF' }, H); S('ellipse', { cx: 0, cy: 24, rx: 22, ry: 27, class: 'skinF' }, H); S('path', { d: 'M-22,20 C-24,-8 24,-8 22,20 C14,6 -14,6 -22,20 Z', fill: '#3b2c22' }, H); S('path', { d: 'M-13,24 h9 M4,24 h9', stroke: '#2a1c12', 'stroke-width': 2, 'stroke-linecap': 'round' }, H); S('path', { d: 'M-6,40 h12', stroke: '#8d3a34', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, H);
    var hands = [-1, 1].map(function () { return S('ellipse', { rx: 8, ry: 9, class: 'skinF' }, B); }), feet = [-1, 1].map(function () { return S('ellipse', { rx: 7, ry: 13, class: 'skinF' }, B); });
    var REST = { a: [[34, 70], [54, 122], [58, 176]], l: [[15, 172], [20, 238], [26, 304]], ft: [33, 318, 24], hd: 0 };
    var KIND = { dc: { a: [[34, 70], [56, 118], [14, 92]], l: [[14, 172], [14, 240], [12, 312]], ft: [9, 332, -8], hd: 0 }, db: { a: [[34, 70], [46, 128], [50, 194]], l: [[14, 172], [14, 240], [12, 312]], ft: [9, 332, -8], hd: -7 } };
    return function (kind, a) {
      var K = KIND[kind], mix = function (p, q) { return [p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a]; };
      [-1, 1].forEach(function (sd, i) {
        var ar = REST.a.map(function (p, k) { var q = mix(p, K.a[k]); return [q[0] * sd, q[1]]; }), le = REST.l.map(function (p, k) { var q = mix(p, K.l[k]); return [q[0] * sd, q[1]]; }), f = function (z) { return z.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); };
        AT[i].forEach(function (e) { e.setAttribute('points', f(ar)); }); LM[i].forEach(function (e) { e.setAttribute('points', f(le)); });
        hands[i].setAttribute('cx', ar[2][0]); hands[i].setAttribute('cy', ar[2][1] + (kind === 'db' ? 8 * a : 6 * (1 - a))); hands[i].setAttribute('rx', kind === 'dc' ? 8 + a : 8 - 2 * a); var ft = [REST.ft[0] + (K.ft[0] - REST.ft[0]) * a, REST.ft[1] + (K.ft[1] - REST.ft[1]) * a, REST.ft[2] + (K.ft[2] - REST.ft[2]) * a];
        feet[i].setAttribute('cx', ft[0] * sd); feet[i].setAttribute('cy', ft[1]); feet[i].setAttribute('transform', 'rotate(' + (-ft[2] * sd).toFixed(1) + ' ' + (ft[0] * sd).toFixed(1) + ' ' + ft[1].toFixed(1) + ')');
      });
      LM[2][0].setAttribute('points', ''); H.setAttribute('transform', 'translate(0,' + (K.hd * a).toFixed(1) + ')');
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
      if (d.k === 'dc') [[70, 70], [170, 34], [280, 70], [310, 150], [50, 150]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 26, class: 'les' }, B); }); else S('ellipse', { cx: 180, cy: 196, rx: 40, ry: 30, class: 'les' }, B);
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
