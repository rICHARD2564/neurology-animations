(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'coma', name: '意识障碍分级', short: '意识分级', group: '意识', cap: '能唤醒且答得对 = 嗜睡；强刺激唤醒、模糊简答 = 昏睡；不能唤醒 = 昏迷', tourMs: 16000 },
    { id: 'icp', name: '颅内压增高三主征与 Cushing 反应', short: '颅高压', group: '颅高压', cap: '头痛 + 喷射性呕吐 + 视乳头水肿；血压↑ 脉搏↓ 呼吸慢深', tourMs: 12000 },
    { id: 'uncal', name: '小脑幕切迹疝（颞叶钩回疝）', short: '钩回疝', group: '脑疝', cap: '同侧瞳孔先散大 + 对侧偏瘫 + 进行性意识障碍', tourMs: 14000 },
    { id: 'tonsil', name: '枕骨大孔疝（小脑扁桃体疝）', short: '枕骨大孔疝', group: '脑疝', cap: '枕项痛、颈强直，突发呼吸骤停；瞳孔变化和意识障碍出现晚', tourMs: 13000 },
    { id: 'posture', name: '去皮质强直 vs 去大脑强直', short: '强直姿势', group: '意识', cap: '去皮质“上屈下伸”，去大脑“四肢全伸”', tourMs: 12000 }
  ];
  var QUIZ = [
    { q: '患者处于较深睡眠状态，较重的疼痛或言语刺激能唤醒，醒后模糊简答，旋即熟睡。此时为', o: ['嗜睡', '昏睡', '浅昏迷', '中昏迷', '深昏迷'], a: 1, why: '嗜睡：轻唤即醒、能正确回答；昏睡：强刺激才醒、模糊简答后又睡；昏迷：不能唤醒（2014 原题 → 25.12 重考）。', id: 'coma', src: '2014 / 25.12 原题' },
    { q: '小脑幕切迹疝早期最有定位意义的表现是', o: ['双侧瞳孔缩小', '病灶侧瞳孔先缩小后散大', '突发呼吸骤停', '颈强直', '双侧病理征'], a: 1, why: '钩回压迫同侧动眼神经：先短暂缩小（刺激）后散大，对光反射消失；同时对侧偏瘫、意识障碍加重。', id: 'uncal' },
    { q: '枕骨大孔疝的特点是', o: ['同侧瞳孔早期散大', '意识障碍出现早', '剧烈枕项痛、颈强直，可突发呼吸骤停', '对侧偏瘫', '必须立即腰穿减压'], a: 2, why: '小脑扁桃体压迫延髓呼吸中枢 → 突发呼吸骤停；瞳孔与意识改变晚。严禁腰穿。', id: 'tonsil' },
    { q: '颅内压增高的“客观金体征”是', o: ['头痛', '呕吐', '视乳头水肿', '血压升高', '意识障碍'], a: 2, why: '三主征：头痛、喷射性呕吐、视乳头水肿；视乳头水肿是客观体征。', id: 'icp' },
    { q: 'Cushing 反应表现为', o: ['血压下降、心率加快', '血压升高、脉搏减慢、呼吸慢而深', '体温骤降', '瞳孔缩小', '呼吸急促'], a: 1, why: '颅内压增高时脑灌注不足 → 代偿性血压升高，继发脉搏慢、呼吸慢深（“两慢一高”）。', id: 'icp' },
    { q: '双上肢屈曲内收、双下肢伸直内旋，提示', o: ['去大脑强直', '去皮质强直', '角弓反张', '脊髓休克', '癫痫强直期'], a: 1, why: '去皮质强直：病灶在中脑红核以上（皮质、白质、内囊、丘脑）；去大脑强直四肢全伸，病灶在红核与前庭核之间（25.12 临床 A1）。', id: 'posture', src: '25.12 临床 A1' },
    { q: '关于谵妄，正确的是', o: ['属于觉醒度下降的分级之一，介于嗜睡与昏睡之间', '是意识内容障碍：觉醒度改变 + 定向障碍 + 幻觉、躁动', '一定伴昏迷', '不会出现幻觉', '是去皮质状态'], a: 1, why: '谵妄是以意识内容改变为主的急性脑功能障碍，不是嗜睡—昏迷的水平分级。', id: 'coma' }
  ];
  var LV = [
    { k: '嗜睡', wake: '轻唤、轻拍即醒', resp: '能正确回答、配合检查，停止刺激又入睡', refl: '反射正常', stim: 0 },
    { k: '昏睡', wake: '大声呼唤或较重疼痛刺激才醒', resp: '模糊、简短回答，旋即熟睡', refl: '反射基本存在', stim: 1 },
    { k: '浅昏迷', wake: '不能唤醒', resp: '强痛刺激有痛苦表情、躲避', refl: '角膜、瞳孔、吞咽反射存在', stim: 2 },
    { k: '中昏迷', wake: '不能唤醒', resp: '强痛刺激仅有防御反应', refl: '角膜、瞳孔反射迟钝', stim: 2 },
    { k: '深昏迷', wake: '不能唤醒', resp: '对任何刺激无反应，肌肉松弛', refl: '深浅反射、脑干反射全部消失，生命体征不稳', stim: 2 }
  ];
  var L = {}, seq = null;
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; ({ coma: rComa, icp: rIcp, uncal: rUncal, tonsil: rTonsil, posture: rPosture })[id](); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function eyes(g, cx, cy) {
    var e = {};
    [-1, 1].forEach(function (s) {
      var x = cx + s * 46;
      S('ellipse', { cx: x, cy: cy, rx: 30, ry: 17, class: 'ew' }, g);
      S('circle', { cx: x, cy: cy, r: 12, class: 'ei' }, g);
      e[s] = S('circle', { cx: x, cy: cy, r: 5, class: 'ep' }, g);
    });
    T(g, cx - 46, cy + 34, '右眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); T(g, cx + 46, cy + 34, '左眼', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    return { set: function (r, l) { e[-1].setAttribute('r', r); e[1].setAttribute('r', l); } };
  }
  /* ---------- 意识分级 ---------- */
  function rComa() {
    var g = L.root;
    T(g, 30, 40, '给什么刺激才醒？醒了能答对吗？', { 'font-size': 18, class: 't-b' });
    // 患者侧卧示意
    S('rect', { x: 60, y: 300, width: 400, height: 20, rx: 8, class: 'bed' }, g);
    S('ellipse', { cx: 130, cy: 276, rx: 34, ry: 26, class: 'skin' }, g);
    S('rect', { x: 160, y: 262, width: 260, height: 38, rx: 18, class: 'skin' }, g);
    seq.eye = S('path', { d: 'M110,272 Q120,268 130,272', class: 'eyel' }, g);
    seq.zz = T(g, 160, 230, 'z z z', { 'font-size': 22, class: 't-mut t-b' });
    seq.stim = T(g, 260, 380, '', { 'font-size': 17, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    seq.resp = T(g, 260, 410, '', { 'font-size': 15, 'text-anchor': 'middle' });
    seq.bolt = T(g, 330, 250, '⚡', { 'font-size': 30, opacity: 0 });
    var tb = S('g', { transform: 'translate(500,70)' }, g);
    seq.rows = LV.map(function (v, i) {
      var y = i * 88, rg = S('g', null, tb);
      S('rect', { x: 0, y: y, width: 440, height: 80, rx: 10, class: 'lvr' }, rg);
      T(rg, 16, y + 28, v.k, { 'font-size': 18, class: 't-b' });
      T(rg, 100, y + 24, '唤醒：' + v.wake, { 'font-size': 13.5 });
      T(rg, 100, y + 46, '反应：' + v.resp, { 'font-size': 13.5 });
      T(rg, 100, y + 68, v.refl, { 'font-size': 12.5, class: 't-mut' });
      return rg;
    });
    seq.idx = -1;
    seq.tick = function (t) {
      var i = Math.floor(t / 3200) % LV.length, ph = (t % 3200) / 3200, v = LV[i];
      if (i !== seq.idx) { seq.idx = i; seq.rows.forEach(function (r, j) { r.classList.toggle('on', j === i); }); }
      var stimOn = ph > .2;
      seq.stim.textContent = stimOn ? ['“醒醒！”（轻唤）', '大声呼唤 + 压眶', '强痛刺激（压眶、掐皮肤）'][v.stim] : '';
      seq.bolt.setAttribute('opacity', stimOn && v.stim > 0 ? (Math.sin(t / 80) > 0 ? 1 : .3) : 0);
      var awake = stimOn && i <= 1 && ph < .8;
      seq.eye.setAttribute('d', awake ? 'M110,270 Q120,262 130,270 Q120,276 110,270' : 'M110,272 Q120,268 130,272');
      seq.zz.setAttribute('opacity', awake ? 0 : 1);
      seq.resp.textContent = stimOn ? (i === 0 ? '睁眼：“我在医院，今天星期三。”' : i === 1 ? '睁眼：“嗯……啊……”（随即又睡）' : i === 2 ? '皱眉、躲避，不睁眼' : i === 3 ? '只有防御性肢体动作' : '毫无反应') : '';
    };
  }
  /* ---------- 颅高压 ---------- */
  function rIcp() {
    var g = L.root;
    T(g, 30, 40, '颅内压增高', { 'font-size': 18, class: 't-b' });
    ['头痛（晨起、咳嗽用力时加重）', '喷射性呕吐', '视乳头水肿（客观金体征）'].forEach(function (s, i) { S('circle', { cx: 46, cy: 84 + i * 36, r: 12, fill: 'var(--acc)' }, g); T(g, 46, 89 + i * 36, String(i + 1), { 'font-size': 13, 'text-anchor': 'middle', class: 't-w t-b' }); T(g, 68, 89 + i * 36, s, { 'font-size': 15 }); });
    // 眼底
    S('circle', { cx: 170, cy: 330, r: 110, class: 'fundus' }, g);
    seq.disc = S('circle', { cx: 170, cy: 330, r: 26, class: 'disc' }, g);
    seq.halo = S('circle', { cx: 170, cy: 330, r: 30, class: 'dischalo' }, g);
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + .3; S('path', { d: 'M' + (170 + 26 * Math.cos(a)) + ',' + (330 + 26 * Math.sin(a)) + ' Q' + (170 + 70 * Math.cos(a + .3)) + ',' + (330 + 70 * Math.sin(a + .3)) + ' ' + (170 + 105 * Math.cos(a + .1)) + ',' + (330 + 105 * Math.sin(a + .1)), class: 'vessel' }, g); }
    T(g, 170, 466, '眼底：视乳头水肿（边界模糊、隆起）', { 'font-size': 13.5, 'text-anchor': 'middle' });
    // 生命体征
    T(g, 420, 90, 'Cushing 反应（“两慢一高”）', { 'font-size': 16, class: 't-b' });
    seq.v = [['血压', 'mmHg'], ['脉搏', '次/分'], ['呼吸', '次/分']].map(function (a, i) {
      var y = 140 + i * 90; S('rect', { x: 420, y: y - 34, width: 220, height: 70, rx: 10, class: 'mon' }, g);
      T(g, 436, y - 10, a[0], { 'font-size': 13, class: 't-mut' }); var v = T(g, 436, y + 24, '', { 'font-size': 28, class: 't-b' }); T(g, 628, y + 24, a[1], { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
      return v;
    });
    seq.ecg = S('path', { class: 'ecg' }, g);
    Sh.block(g, 680, 120, '颅内压持续增高 → 脑灌注压下降 → 代偿性血压升高，继发迷走兴奋使脉搏减慢、呼吸变慢变深。', { size: 14, width: 250 });
    Sh.block(g, 680, 260, '正常侧卧位腰穿压力 80–180 mmH₂O；>200 mmH₂O 为颅内压增高。', { size: 14, width: 250 });
    Sh.block(g, 680, 360, '有明显颅高压、脑疝征象（尤其后颅窝占位）时禁止腰穿。', { size: 14, width: 250, attrs: { fill: 'var(--acc)', class: 't-b' } });
    seq.tick = function (t) {
      var f = Math.min(1, (t % 12000) / 8000);
      seq.halo.setAttribute('r', (30 + 16 * f).toFixed(1)); seq.halo.setAttribute('opacity', (.2 + .7 * f).toFixed(2));
      seq.v[0].textContent = Math.round(130 + 60 * f) + '/' + Math.round(80 + 25 * f);
      seq.v[1].textContent = Math.round(78 - 26 * f); seq.v[2].textContent = Math.round(18 - 8 * f);
      seq.v[1].setAttribute('fill', f > .5 ? 'var(--acc)' : null);
    };
  }
  /* ---------- 钩回疝 ---------- */
  function rUncal() {
    var g = L.root;
    T(g, 30, 40, '冠状面（患者右侧在左）：左侧半球血肿逐渐增大', { 'font-size': 16, class: 't-b' });
    var B = S('g', { transform: 'translate(40,60)' }, g);
    S('path', { d: Sh.smooth([[220, 10], [330, 20], [410, 90], [420, 190], [380, 260], [320, 300], [260, 300], [220, 330], [180, 300], [120, 300], [60, 260], [20, 190], [30, 90], [110, 20]], true, .8), class: 'tis' }, B);
    S('path', { d: 'M30,300 C100,280 160,290 200,320 M240,320 C280,290 340,280 410,300', class: 'tent' }, B);
    T(B, 420, 318, '小脑幕', { 'font-size': 12, class: 't-mut' });
    S('ellipse', { cx: 120, cy: 372, rx: 90, ry: 52, class: 'cbl' }, B); S('ellipse', { cx: 320, cy: 372, rx: 90, ry: 52, class: 'cbl' }, B);
    S('rect', { x: 200, y: 350, width: 40, height: 110, rx: 14, class: 'stem' }, B);
    T(B, 120, 380, '小脑', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.falx = S('path', { class: 'falx' }, B);
    seq.vent = S('g', null, B);
    seq.mass = S('ellipse', { class: 'mass' }, B);
    seq.uncus = S('path', { class: 'uncus' }, B);
    seq.mid = S('ellipse', { class: 'midb' }, B);
    seq.cn3 = S('path', { class: 'cn3' }, B);
    T(B, 160, 336, '中脑', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' }); T(B, 330, 312, '动眼神经', { 'font-size': 12, class: 't-mut' });
    seq.lab = S('g', null, B);
    var E = eyes(g, 720, 120);
    seq.cons = T(g, 720, 220, '', { 'font-size': 18, 'text-anchor': 'middle', class: 't-b' });
    seq.list = SignList.build(g, { x: 560, y: 290, w: 380, head: '', signs: [
      { c: 'var(--cn)', tag: '同侧', tagC: 'var(--cn)', text: '动眼神经受压：瞳孔先短暂缩小，随后散大、对光反射消失' },
      { c: 'var(--mot)', tag: '对侧', tagC: 'var(--mot)', text: '大脑脚受压：对侧偏瘫、病理征阳性' },
      { c: 'var(--acc)', tag: '意识', tagC: 'var(--acc)', text: '进行性意识障碍；最终双侧瞳孔散大、呼吸循环衰竭' }
    ], size: 14, gap: 22 });
    seq.tick = function (t) {
      var f = Math.min(1, (t % 14000) / 10000), sh = 26 * f;
      seq.falx.setAttribute('d', 'M220,10 L' + (220 - sh * .9) + ',150');
      seq.mass.setAttribute('cx', 320); seq.mass.setAttribute('cy', 130); seq.mass.setAttribute('rx', 18 + 52 * f); seq.mass.setAttribute('ry', 14 + 44 * f);
      seq.vent.innerHTML = ''; S('ellipse', { cx: 200 - sh, cy: 150, rx: 12, ry: 22 }, seq.vent).setAttribute('class', 'csfv'); S('ellipse', { cx: 244 - sh, cy: 150, rx: 12 * (1 - .6 * f), ry: 22 * (1 - .5 * f) }, seq.vent).setAttribute('class', 'csfv');
      var ux = 268 - 30 * f, uy = 290 + 30 * f;
      seq.uncus.setAttribute('d', 'M300,250 C290,270 ' + (ux + 10) + ',' + (uy - 10) + ' ' + ux + ',' + uy + ' C' + (ux + 20) + ',' + (uy + 10) + ' 320,290 330,270 Z');
      seq.mid.setAttribute('cx', 220 - 12 * f); seq.mid.setAttribute('cy', 336); seq.mid.setAttribute('rx', 30 * (1 - .18 * f)); seq.mid.setAttribute('ry', 26);
      seq.cn3.setAttribute('d', 'M' + (240 - 12 * f) + ',330 C260,322 280,318 316,322');
      seq.cn3.classList.toggle('hot', f > .45);
      seq.mid.classList.toggle('hot', f > .7);
      var pr = f < .35 ? 5 : f < .45 ? 3.5 : 5 + 7 * Math.min(1, (f - .45) / .3);
      E.set(f > .92 ? 10 : 5, pr);
      seq.cons.textContent = f < .3 ? '清醒' : f < .55 ? '嗜睡' : f < .75 ? '昏睡' : '昏迷';
      var n = f < .4 ? -1 : f < .7 ? 0 : f < .85 ? 1 : 2;
      seq.list.forEach(function (r, i) { if (i <= n && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } if (t % 14000 < 300) { r.__on = 0; r.setAttribute('opacity', 0); } });
    };
  }
  /* ---------- 枕骨大孔疝 ---------- */
  function rTonsil() {
    var g = L.root;
    T(g, 30, 40, '矢状面：小脑扁桃体经枕骨大孔下疝', { 'font-size': 16, class: 't-b' });
    var B = S('g', { transform: 'translate(40,50)' }, g);
    S('path', { d: 'M40,40 C120,0 300,0 380,60 L400,300 C380,330 330,340 300,330', class: 'skull' }, B);
    S('path', { d: 'M40,40 C20,120 30,250 110,320 L170,330', class: 'skull' }, B);
    T(B, 238, 362, '枕骨大孔', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    S('path', { d: Sh.smooth([[150, 40], [260, 60], [300, 150], [250, 220], [190, 230], [150, 180], [130, 110]], true, .8), class: 'tis' }, B);
    seq.cb = S('path', { class: 'cbl' }, B);
    S('path', { d: 'M150,180 C160,230 170,280 180,330 L186,460 L214,460 L208,330 C204,290 200,250 196,220 Z', class: 'stem' }, B);
    T(B, 170, 300, '延髓', { 'font-size': 12.5, 'text-anchor': 'end', class: 't-mut' });
    seq.ton = S('path', { class: 'tonsil' }, B);
    var mon = S('g', { transform: 'translate(560,70)' }, g);
    S('rect', { x: 0, y: 0, width: 380, height: 130, rx: 12, class: 'mon' }, mon);
    T(mon, 16, 26, '呼吸', { 'font-size': 13, class: 't-mut' });
    seq.resp = S('path', { class: 'ecg', transform: 'translate(16,40)' }, mon);
    seq.rlab = T(mon, 364, 26, '', { 'font-size': 15, 'text-anchor': 'end', class: 't-b' });
    seq.list = SignList.build(g, { x: 560, y: 250, w: 380, signs: [
      { c: 'var(--acc)', text: '剧烈枕项部疼痛、颈项强直（强迫头位）' },
      { c: 'var(--acc)', text: '延髓呼吸中枢受压：可突发呼吸骤停，意识障碍出现较晚' },
      { c: 'var(--mut)', text: '瞳孔变化较晚' },
      { c: 'var(--lesion)', text: '严禁盲目腰穿：放液后压力骤降可诱发或加重脑疝' }
    ], size: 14, gap: 20 });
    seq.tick = function (t) {
      var f = Math.min(1, (t % 13000) / 9000);
      seq.cb.setAttribute('d', 'M140,120 C150,60 290,70 300,150 C300,200 260,230 230,240 C200,236 160,210 140,170 Z');
      var ty = 250 + 70 * f;
      seq.ton.setAttribute('d', 'M206,226 C230,226 236,' + (ty - 20) + ' 226,' + ty + ' C220,' + (ty + 12) + ' 206,' + (ty + 8) + ' 204,' + (ty - 10) + ' Z');
      seq.ton.classList.toggle('hot', f > .5);
      var d = 'M0,40', amp = f < .7 ? 26 * (1 - .4 * f) : Math.max(0, 26 * (1 - (f - .7) / .12)), per = 60 + 40 * f;
      for (var x = 0; x <= 348; x += 4) d += ' L' + x + ',' + (40 - amp * Math.sin((x + t / 20) / per * Math.PI * 2)).toFixed(1);
      seq.resp.setAttribute('d', d);
      seq.rlab.textContent = f < .7 ? '呼吸变慢' : f < .82 ? '呼吸不规则' : '呼吸骤停！';
      seq.rlab.setAttribute('fill', f < .7 ? 'var(--ink)' : 'var(--lesion)');
      var n = Math.floor(f * 5) - 1;
      seq.list.forEach(function (r, i) { if (i <= n && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } if (t % 13000 < 300) { r.__on = 0; r.setAttribute('opacity', 0); } });
    };
  }
  /* ---------- 强直姿势 ---------- */
  function figure(g, x, y, kind) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g), parts = {};
    S('line', { x1: -10, y1: 60, x2: 330, y2: 60, class: 'bedl' }, G);
    parts.head = S('circle', { r: 20, class: 'skin' }, G);
    parts.body = S('line', { class: 'limb' }, G);
    parts.ua = S('polyline', { class: 'limb' }, G); parts.leg = S('polyline', { class: 'limb' }, G);
    return function (a) {
      var hx = 20 - (kind === 'db' ? 6 * a : 0), hy = 36 - (kind === 'db' ? 6 * a : 0);
      parts.head.setAttribute('cx', hx); parts.head.setAttribute('cy', hy);
      parts.body.setAttribute('x1', 40); parts.body.setAttribute('y1', 40); parts.body.setAttribute('x2', 180); parts.body.setAttribute('y2', 40 + (kind === 'db' ? -6 * a : 0));
      var arm;
      if (kind === 'dc') arm = [[60, 40], [60 + 50 * (1 - a) + 30 * a, 40 - 24 * a], [60 + 100 * (1 - a) + 70 * a, 40 - 6 * a], [60 + 116 * (1 - a) + 56 * a, 40 + 6 * a]];
      else arm = [[60, 40], [110, 40 - 4 * a], [160, 40 - 2 * a], [176, 40 + 10 * a]];
      parts.ua.setAttribute('points', arm.map(function (p) { return p.join(','); }).join(' '));
      parts.leg.setAttribute('points', '180,' + (40 + (kind === 'db' ? -6 * a : 0)) + ' 250,40 320,' + (40 - 4 * a) + ' ' + (320 + 8 * a) + ',' + (24 - 6 * a));
    };
  }
  function rPosture() {
    var g = L.root;
    T(g, 30, 40, '强痛刺激后的姿势（侧面观）', { 'font-size': 18, class: 't-b' });
    T(g, 60, 110, '去皮质强直', { 'font-size': 17, class: 't-b', fill: 'var(--stt)' });
    T(g, 60, 136, '双上肢屈曲内收、腕指屈曲；双下肢伸直内旋', { 'font-size': 14 });
    T(g, 60, 158, '病灶：大脑皮质、白质、内囊、丘脑（中脑红核以上）', { 'font-size': 13, class: 't-mut' });
    var f1 = figure(g, 80, 180, 'dc');
    T(g, 60, 330, '去大脑强直', { 'font-size': 17, class: 't-b', fill: 'var(--acc)' });
    T(g, 60, 356, '四肢均强直伸展、上肢内旋，头后仰、角弓反张', { 'font-size': 14 });
    T(g, 60, 378, '病灶：中脑红核与前庭神经核之间——脑干严重受损，预后差', { 'font-size': 13, class: 't-mut' });
    var f2 = figure(g, 80, 400, 'db');
    T(g, 640, 120, '口诀', { 'font-size': 15, class: 't-mut' });
    T(g, 640, 160, '去皮质：上屈下伸', { 'font-size': 22, class: 't-b', fill: 'var(--stt)' });
    T(g, 640, 210, '去大脑：四肢全伸', { 'font-size': 22, class: 't-b', fill: 'var(--acc)' });
    Sh.block(g, 640, 270, '红核以上受损 → 红核脊髓束保留（屈上肢）；红核以下受损 → 前庭脊髓束失去抑制（全身伸肌占优）', { size: 14, width: 290, attrs: { class: 't-mut' } });
    seq.tick = function (t) { var ph = (t % 6000) / 6000, a = ph < .2 ? 0 : ph < .35 ? (ph - .2) / .15 : ph < .85 ? 1 : 1 - (ph - .85) / .15; f1(a); f2(a); };
  }
  var HTML = {
    coma: '<h2>意识障碍分级</h2><p class="en">2014 原题，25.12 原题重考</p><div class="tw"><table><tr><th>级别</th><th>唤醒</th><th>醒后 / 刺激反应</th><th>反射</th></tr>' + LV.map(function (v) { return '<tr><td><b>' + v.k + '</b></td><td>' + v.wake + '</td><td>' + v.resp + '</td><td>' + v.refl + '</td></tr>'; }).join('') + '</table></div><div class="box warn"><b class="t">易错</b>谵妄是意识内容障碍（定向障碍、幻觉、躁动），不是嗜睡—昏迷的水平分级。</div>',
    icp: '<h2>颅内压增高</h2><p class="en">三主征 + Cushing 反应</p><ul><li>头痛、喷射性呕吐、视乳头水肿（客观体征）</li><li>Cushing 反应：血压升高、脉搏减慢、呼吸慢而深</li><li>腰穿压力 &gt;200 mmH₂O；正常 80–180 mmH₂O（勿选外科 70–200）</li></ul><div class="box warn"><b class="t">禁忌</b>有脑疝征象时禁止腰穿。</div>',
    uncal: '<h2>小脑幕切迹疝（颞叶钩回疝）</h2><p class="en">幕上占位 → 颞叶钩回、海马回疝入小脑幕切迹</p><ul><li><b>同侧瞳孔</b>：先短暂缩小后散大、对光反射消失（动眼神经受压，副交感纤维在表面）</li><li><b>对侧偏瘫</b>：大脑脚受压</li><li><b>意识障碍</b>进行性加重，最终双侧瞳孔散大、生命体征衰竭</li></ul><div class="box tip"><b class="t">与 Weber 综合征区别</b>都是“同侧瞳孔散大 + 对侧偏瘫”，但钩回疝有颅高压和进行性意识障碍。</div>',
    tonsil: '<h2>枕骨大孔疝（小脑扁桃体疝）</h2><p class="en">后颅窝占位或颅高压 → 小脑扁桃体经枕骨大孔下疝压迫延髓</p><ul><li>剧烈枕项痛、颈项强直、强迫头位</li><li>可突发呼吸骤停（延髓呼吸中枢）</li><li>瞳孔改变、意识障碍出现较晚</li></ul><div class="box warn"><b class="t">严禁腰穿</b>放液后压力骤降可诱发呼吸骤停。</div><div class="tw"><table><tr><th></th><th>钩回疝</th><th>枕骨大孔疝</th></tr><tr><td>早期最特征</td><td>同侧瞳孔散大 + 意识障碍</td><td>枕项痛、颈强直</td></tr><tr><td>致命风险</td><td>意识障碍早，后呼吸衰竭</td><td>突发呼吸骤停，意识障碍晚</td></tr></table></div>',
    posture: '<h2>去皮质强直 vs 去大脑强直</h2><p class="en">25.12 临床 A1</p><div class="tw"><table><tr><th></th><th>去皮质强直</th><th>去大脑强直</th></tr><tr><td>上肢</td><td>屈曲内收（腕指屈曲贴胸）</td><td>伸直内旋</td></tr><tr><td>下肢</td><td>伸直内旋</td><td>伸直</td></tr><tr><td>病灶</td><td>皮质、白质、内囊、丘脑（红核以上）</td><td>中脑红核与前庭核之间</td></tr><tr><td>预后</td><td>较差</td><td>更差</td></tr></table></div>'
  };
  Sh.mount({
    title: '意识障碍、颅高压与脑疝',
    sub: '意识分级怎么判断，颅内压增高三主征和 Cushing 反应，钩回疝与枕骨大孔疝如何发展，去皮质与去大脑强直',
    items: ITEMS, defaultId: 'uncal', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML.tonsil; }, tableName: '两种脑疝'
  });
})();
