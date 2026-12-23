(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var ITEMS = [
    { id: 'timeline', name: '急性缺血性卒中：时间窗', short: '时间窗', group: '脑梗死', cap: 'rt-PA ≤4.5 h · 尿激酶 ≤6 h · 取栓 ≤6 h（影像筛选可到 24 h）', tourMs: 18000 },
    { id: 'tpa', name: 'rt-PA 静脉溶栓：适应证、禁忌与用法', short: '溶栓 5 条', group: '脑梗死', cap: '适应证 5 条；≥180/100 mmHg 等是禁忌；0.9 mg/kg，10% 静推、其余 1 h 静滴', tourMs: 16000 },
    { id: 'case', name: '20 分案例答题模板（25.12 原题）', short: '案例模板', group: '脑梗死', cap: '定位 → 定性 → 检查 → 治疗，先画中线写“左侧”', tourMs: 20000 },
    { id: 'tia', name: 'TIA：定义、两系统与 ABCD2', short: 'TIA', group: '脑梗死', cap: '数分钟至数小时恢复、无急性梗死影像证据；ABCD2 ≥4 分的 24 h 内双抗 21 天', tourMs: 15000 },
    { id: 'ich', name: '高血压脑出血：治疗 6 步与手术阈值', short: '脑出血治疗', group: '脑出血', cap: '甘露醇降颅压 · 收缩压 150～220 降到 130～140、>220 目标 160 · 30/15/10 mL', tourMs: 16000 },
    { id: 'sah', name: '蛛网膜下腔出血：诊断三步与三大并发症', short: 'SAH 处理', group: 'SAH', cap: 'CT → 腰穿 → DSA；再出血、血管痉挛（尼莫地平）、脑积水', tourMs: 18000 }
  ];
  var QUIZ = [
    { q: 'rt-PA 静脉溶栓的时间窗是发病后', o: ['3 h 内', '4.5 h 内', '6 h 内', '12 h 内', '24 h 内'], a: 1, why: 'rt-PA ≤4.5 h；尿激酶 ≤6 h；大血管闭塞的血管内治疗 ≤6 h，6～24 h 须影像评估核心梗死和半暗带后再定。', id: 'timeline' },
    { q: '关于 rt-PA 静脉溶栓，错误的是', o: ['剂量 0.9 mg/kg，最大 90 mg', '10% 在 1 min 内静推，其余 1 h 静滴', '溶栓前须急诊 CT 排除出血', '溶栓后立即加用阿司匹林以防再梗', '溶栓前要查血糖'], a: 3, why: '溶栓后 24 h 内不用抗血小板和抗凝药，24 h 复查 CT 无出血后再启用。', id: 'tpa' },
    { q: '急性脑梗死发病 10 小时，未溶栓，血压 170/100 mmHg，无严重合并症。正确处理是', o: ['立即静脉降压到 120/80 mmHg', '谨慎处理：先处理焦虑、疼痛等，24 h 内可将血压降低约 15%', '立即用甘露醇', '立即用止血药', '立即溶栓'], a: 1, why: '卒中后 24 h 内血压升高应谨慎处理，先处理紧张焦虑、疼痛、恶心呕吐和颅高压；未溶栓且无紧急降压需要者，24 h 内可降低 15%；≥200/110 mmHg 才缓慢降压。准备溶栓者须 <180/100 mmHg。', id: 'timeline' },
    { q: '下列属于 rt-PA 静脉溶栓绝对禁忌证的是', o: ['年龄 75 岁', '发病 3 小时', '血压 185/105 mmHg', '血糖 8.5 mmol/L', '1 年前曾发生 TIA'], a: 2, why: '收缩压 ≥180 或舒张压 ≥100 mmHg 是绝对禁忌（须先降到以下）；其他绝对禁忌还有颅内出血史、近 3 个月重大头颅外伤或卒中、可疑 SAH、活动性内出血、血小板 <100×10⁹/L、INR >1.7、血糖 <2.8 或 >22.22 mmol/L、大面积梗死（>1/3 MCA 区）等。', id: 'tpa' },
    { q: '高血压脑出血急性期降颅压首选', o: ['20% 甘露醇', '大剂量糖皮质激素', '止血芳酸', '尼莫地平', '腰穿放液'], a: 0, why: '20% 甘露醇是最重要的降颅压药，其他有呋塞米、白蛋白、甘油果糖、高渗盐水；糖皮质激素不建议用于降颅压。脑出血一般不做腰穿，以免诱发脑疝。', id: 'ich' },
    { q: '脑出血急性期收缩压 200 mmHg，无急性降压禁忌。降压目标是', o: ['90 mmHg', '110 mmHg', '数小时内降到 130～140 mmHg', '180 mmHg 以下即可，不必再降', '不需处理'], a: 2, why: '收缩压 150～220 mmHg、无急性降压禁忌者，数小时内降到 130～140 mmHg 是安全的；>220 mmHg 时持续静脉降压，目标 160 mmHg。降压以脱水降颅压为基础，避免波动。', id: 'ich' },
    { q: '蛛网膜下腔出血后预防脑血管痉挛首选', o: ['甘露醇', '尼莫地平', '氨甲环酸', '阿司匹林', '肝素'], a: 1, why: '尼莫地平口服 60 mg、每 4 小时 1 次、疗程 21 天，或静脉泵注；血管痉挛常在动脉瘤破裂后 3～4 天出现，7～10 天达高峰，14～21 天缓解。', id: 'sah' },
    { q: 'SAH 再出血风险最高的时间是', o: ['发病 24 h 内', '发病第 7～10 天', '发病 1 个月后', '发病 3 个月后', '只在发病 6 h 内'], a: 0, why: '发病 24 小时内再出血风险最高，4 周内仍较高，20% 的动脉瘤破裂后 10～14 天内再出血；预防最有效的是血管内栓塞或开颅夹闭动脉瘤。7～10 天是血管痉挛高峰。', id: 'sah' },
    { q: '关于 TIA，错误的是', o: ['脑或视网膜局灶性缺血所致的短暂性神经功能缺损', '症状一般多在数分钟至数小时内恢复', '不遗留神经功能缺损症状和体征', '影像学可见急性责任梗死灶', '是急性脑梗死的前驱危险信号'], a: 3, why: 'TIA 是未发生急性梗死的短暂性神经功能缺损发作，没有急性脑梗死的影像学证据；DWI 发现新发梗死灶就不是 TIA。', id: 'tia' },
    { q: '患者 65 岁，发作时血压 150/95 mmHg，一侧肢体无力，持续 30 min，有糖尿病。ABCD2 评分', o: ['3 分', '4 分', '5 分', '6 分', '7 分'], a: 3, why: '年龄 >60 岁（1）+ 收缩压 ≥140 或舒张压 ≥90（1）+ 单侧无力（2）+ 10～59 分钟（1）+ 糖尿病（1）= 6 分；0～3 低危、4～5 中危、6～7 高危。', id: 'tia' },
    { q: '25.12 仁济原题：左侧 MCA 上干梗死，发病 24 h。下列答案会丢分的是', o: ['定位写“左侧大脑中动脉皮层支（上干）”', '依据中写“优势半球语言区受损 → 失语”', '首要治疗写“立即 rt-PA 静脉溶栓”', '治疗写阿司匹林 + 他汀', '检查写 MRI-DWI、CTA'], a: 2, why: '发病 24 h 已超溶栓时间窗；应写抗血小板、他汀、控制危险因素、防治并发症、康复与二级预防。', id: 'case', src: '25.12 仁济 20 分' }
  ];
  var L = {}, seq = null;

  function render(id) {
    L.root.innerHTML = ''; seq = { id: id };
    ({ timeline: rTimeline, tpa: rTpa, ich: rIch, sah: rSah, tia: rTia, 'case': rCase })[id]();
    return { html: HTML[id], cap: Sh.item(id).cap };
  }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function title(s, sub) { T(L.root, 30, 40, s, { 'font-size': 19, class: 't-b' }); if (sub) T(L.root, 30, 62, sub, { 'font-size': 13, class: 't-mut' }); }
  function card(x, y, w, h, cls) { return S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc ' + (cls || '') }, L.root); }
  function reveal(list, t, t0, step) { var k = Math.floor((t - t0) / step); list.forEach(function (e, i) { if (i <= k && !e.__on) { e.__on = 1; Sh.fade(e, 1, 400); } }); return k; }

  /* ---------- 时间窗 ---------- */
  function hx(h) { return h <= 6 ? 70 + h / 6 * 520 : 590 + (h - 6) / 18 * 320; }
  function rTimeline() {
    title('发病时间轴：此刻还能做什么？', '时间从“最后看起来正常”的时刻算起');
    var g = L.root;
    S('line', { x1: 70, y1: 110, x2: 910, y2: 110, class: 'axis' }, g);
    [0, 1, 2, 3, 4.5, 6, 12, 24].forEach(function (h) { S('line', { x1: hx(h), y1: 104, x2: hx(h), y2: 116, class: 'axis' }, g); T(g, hx(h), 96, h + ' h', { 'font-size': 12.5, 'text-anchor': 'middle', class: h === 4.5 || h === 6 || h === 24 ? 't-b' : 't-mut' }); });
    var bars = [
      { name: 'rt-PA（阿替普酶）静脉溶栓', a: 0, b: 4.5, c: 'var(--mot)' },
      { name: '尿激酶静脉溶栓', a: 0, b: 6, c: 'var(--org)' },
      { name: '血管内治疗（大血管闭塞）', a: 0, b: 6, c: 'var(--stt)', ext: 24 },
      { name: '不溶栓者尽早口服阿司匹林', a: 0, b: 24, c: 'var(--ok)', open: true }
    ];
    seq.bars = bars.map(function (b, i) {
      var y = 146 + i * 50, bg = S('g', null, g);
      var r = S('rect', { x: hx(b.a), y: y, width: hx(b.b) - hx(b.a), height: 24, rx: 6, fill: b.c, class: 'bar' }, bg);
      if (b.ext) S('rect', { x: hx(b.b), y: y, width: hx(b.ext) - hx(b.b), height: 24, rx: 6, fill: b.c, class: 'bar ext' }, bg);
      T(bg, hx(b.a) + 8, y + 17, b.name, { 'font-size': 13.5, class: 't-w t-b' });
      if (b.ext) T(bg, hx(b.b) + 8, y + 17, '6～24 h：影像评估核心梗死和半暗带', { 'font-size': 12 });
      return { g: bg, b: b };
    });
    seq.now = S('line', { x1: 70, y1: 86, x2: 70, y2: 350, class: 'now' }, g);
    seq.nowT = T(g, 70, 370, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b', fill: 'var(--acc)' });
    card(30, 390, 900, 130);
    T(g, 50, 418, '此刻可选：', { 'font-size': 15, class: 't-b' });
    seq.opts = S('g', null, g);
    T(g, 50, 500, '无论何时先做：急诊头颅 CT 平扫排除出血 + 指尖血糖（排除低血糖“假卒中”）+ 评估 NIHSS', { 'font-size': 13.5, class: 't-mut' });
    seq.last = '';
    seq.tick = function (t) {
      var f = Math.min(1, (t % 18000) / 15000), h = f < .55 ? f / .55 * 6 : 6 + (f - .55) / .45 * 18;
      var x = hx(h);
      seq.now.setAttribute('x1', x); seq.now.setAttribute('x2', x);
      seq.nowT.setAttribute('x', Math.max(110, Math.min(860, x))); seq.nowT.textContent = '发病 ' + (h < 10 ? h.toFixed(1) : h.toFixed(0)) + ' h';
      var ok = [];
      seq.bars.forEach(function (o) { var on = h <= (o.b.ext || o.b.b); o.g.classList.toggle('off', !on); if (on) ok.push(o.b.name + (o.b.ext && h > o.b.b ? '（需影像筛选）' : '')); });
      var key = ok.join('|');
      if (key !== seq.last) {
        seq.last = key; seq.opts.innerHTML = '';
        ok.forEach(function (s, i) { T(seq.opts, 70 + (i % 2) * 440, 446 + Math.floor(i / 2) * 24, '✓ ' + s, { 'font-size': 14 }); });
      }
    };
  }

  /* ---------- 溶栓 ---------- */
  function rTpa() {
    title('rt-PA 静脉溶栓', '先默写适应证 5 条，再写绝对禁忌、剂量和溶栓后注意');
    var g = L.root, items = [
      '年龄 ≥ 18 岁', '发病 4.5 h 内（rt-PA）或 6 h 内（尿激酶）', '有缺血性脑卒中导致的神经功能缺损症状', '颅脑 CT 已排除颅内出血', '患者或家属已签署知情同意书'];
    card(24, 80, 470, 440);
    T(g, 44, 110, '适应证 5 条', { 'font-size': 16, class: 't-b' });
    seq.rows = items.map(function (s, i) {
      var rg = S('g', { opacity: 0 }, g), y = 146 + i * 44;
      S('circle', { cx: 58, cy: y - 5, r: 13, class: 'chk' }, rg); T(rg, 58, y, '✓', { 'font-size': 15, 'text-anchor': 'middle', class: 't-w t-b' });
      Sh.block(rg, 82, y, (i + 1) + '. ' + s, { size: 14, width: 395 });
      return rg;
    });
    var cg = S('g', { opacity: 0 }, g); seq.rows.push(cg);
    S('line', { x1: 44, y1: 362, x2: 474, y2: 362, class: 'axis' }, cg);
    T(cg, 44, 388, '绝对禁忌（3 h 内溶栓，择要）', { 'font-size': 15, class: 't-b', fill: 'var(--mot)' });
    ['颅内出血史或现有颅内出血', '近 3 个月头颅外伤或卒中史', '可疑蛛网膜下腔出血', '颅内肿瘤、动静脉畸形、动脉瘤', '血压 ≥180/100 mmHg', '活动性内出血', '血小板 <100×10⁹/L、INR >1.7', '血糖 <2.8 或 >22.22 mmol/L', '大面积梗死（>1/3 MCA 区）'].forEach(function (x, i) {
      T(cg, 44 + (i % 2) * 222, 414 + Math.floor(i / 2) * 22, '× ' + x, { 'font-size': 12.5 });
    });
    card(512, 80, 424, 250);
    T(g, 532, 110, '剂量（以 60 kg 为例）', { 'font-size': 16, class: 't-b' });
    T(g, 532, 138, '0.9 mg/kg，最大 90 mg → 54 mg', { 'font-size': 14 });
    S('rect', { x: 532, y: 160, width: 384, height: 30, rx: 8, class: 'tube' }, g);
    seq.bolus = S('rect', { x: 532, y: 160, width: 0, height: 30, rx: 8, fill: 'var(--mot)' }, g);
    seq.drip = S('rect', { x: 570.4, y: 160, width: 0, height: 30, fill: 'var(--org)' }, g);
    T(g, 532, 212, '10%（5.4 mg）1 min 静推', { 'font-size': 13, fill: 'var(--mot)', class: 't-b' });
    T(g, 916, 212, '90%（48.6 mg）1 h 静滴', { 'font-size': 13, fill: 'var(--org)', 'text-anchor': 'end', class: 't-b' });
    seq.clock = T(g, 532, 250, '', { 'font-size': 15, class: 't-b' });
    T(g, 532, 284, '溶栓中及溶栓后 24 h 内严密监测血压、神经功能', { 'font-size': 13, class: 't-mut' });
    T(g, 532, 306, '出现剧烈头痛、呕吐、病情加重 → 停药、急查 CT', { 'font-size': 13, class: 't-mut' });
    card(512, 346, 424, 174, 'warnc');
    T(g, 532, 376, '溶栓后', { 'font-size': 16, class: 't-b' });
    Sh.block(g, 532, 404, '阿司匹林等抗血小板药在溶栓 24 h 后开始使用；用药期间及用药后 24 h 严密监护。', { size: 14, width: 384 });
    Sh.block(g, 532, 464, '不溶栓者：血压谨慎处理，24 h 内可降约 15%，≥200/110 才缓慢降压；尽早口服阿司匹林。', { size: 14, width: 384, attrs: { class: 't-mut' } });
    seq.tick = function (t) {
      reveal(seq.rows, t, 300, 1100);
      var f = (t % 16000) / 16000, a = Math.min(1, f / .55);
      var bolus = Math.min(1, a / .1), drip = Math.max(0, (a - .1) / .9);
      seq.bolus.setAttribute('width', (38.4 * bolus).toFixed(1));
      seq.drip.setAttribute('width', (345.6 * drip).toFixed(1));
      seq.clock.textContent = a < .1 ? '静推中…' : a < 1 ? '静滴第 ' + Math.round(drip * 60) + ' 分钟' : '输注完毕 → 观察 24 h';
    };
  }

  /* ---------- 脑出血 ---------- */
  function rIch() {
    title('高血压脑出血：急性期治疗 6 步', '“卧、脱、压、凝、并、术”');
    var g = L.root, steps = [
      ['卧', '一般处理：卧床休息 2～4 周，避免情绪激动和血压升高；保持呼吸道通畅，监测意识、瞳孔和生命体征'],
      ['脱', '脱水降颅压（核心）：20% 甘露醇最重要，另有呋塞米、白蛋白、甘油果糖、高渗盐水；不用激素降颅压'],
      ['压', '调控血压：以脱水降颅压为基础；收缩压 150～220 → 数小时内降到 130～140；>220 → 静脉降压，目标 160'],
      ['凝', '止血：有凝血障碍才针对性用药（华法林 → 维生素 K1，肝素 → 鱼精蛋白）；氨甲苯酸等对高血压脑出血作用不大'],
      ['并', '防治并发症：肺部感染、上消化道出血、低钠血症、中枢性高热、深静脉血栓；有癫痫发作才用抗癫痫药'],
      ['术', '手术：壳核 ≥30 mL、丘脑 ≥15 mL、小脑 ≥10 mL 或直径 ≥3 cm；梗阻性脑积水或脑疝；重症脑室出血']
    ];
    seq.rows = steps.map(function (s, i) {
      var y = 84 + i * 72, rg = S('g', { opacity: 0 }, g);
      S('rect', { x: 24, y: y, width: 540, height: 62, rx: 12, class: 'pc' }, rg);
      S('circle', { cx: 56, cy: y + 31, r: 21, fill: i === 1 ? 'var(--mot)' : i === 5 ? 'var(--org)' : 'var(--stt)' }, rg);
      T(rg, 56, y + 38, s[0], { 'font-size': 19, 'text-anchor': 'middle', class: 't-w t-b' });
      Sh.block(rg, 88, y + 25, s[1], { size: 14, width: 462 });
      return rg;
    });
    card(584, 84, 352, 236);
    T(g, 604, 114, '手术血肿量阈值', { 'font-size': 16, class: 't-b' });
    [['壳核', 30, '≥30 mL'], ['丘脑', 15, '≥15 mL'], ['小脑', 10, '≥10 mL 或直径 ≥3 cm']].forEach(function (r, i) {
      var y = 144 + i * 52;
      T(g, 604, y, r[0], { 'font-size': 14 });
      S('rect', { x: 604, y: y + 8, width: 300, height: 14, rx: 7, class: 'tube' }, g);
      var b = S('rect', { x: 604, y: y + 8, width: 0, height: 14, rx: 7, fill: 'var(--org)', class: 'thr' }, g);
      b.__w = r[1] * 9; T(g, 916, y, r[2], { 'font-size': 14, 'text-anchor': 'end', class: 't-b', fill: 'var(--org)' });
    });
    T(g, 604, 302, '手术宜在发病后 6～24 h 内进行', { 'font-size': 12.5, class: 't-mut' });
    card(584, 336, 352, 184);
    T(g, 604, 364, '血压（以脱水降颅压为基础）', { 'font-size': 15, class: 't-b' });
    seq.bp = T(g, 690, 428, '', { 'font-size': 40, 'text-anchor': 'middle', class: 't-b' });
    T(g, 690, 452, 'mmHg（收缩压）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    seq.bpT = T(g, 790, 420, '', { 'font-size': 13.5, class: 't-b' });
    T(g, 604, 482, '150～220：数小时内降到 130～140', { 'font-size': 13 });
    T(g, 604, 504, '>220：持续静脉降压，目标 160；每 5～15 min 测一次', { 'font-size': 13, class: 't-mut' });
    seq.tick = function (t) {
      reveal(seq.rows, t, 300, 1300);
      [].forEach.call(L.root.querySelectorAll('.thr'), function (b) { b.setAttribute('width', (b.__w * Math.min(1, t / 3000)).toFixed(1)); });
      var f = Math.min(1, Math.max(0, (t % 16000 - 2600) / 5000)), v = Math.round(200 - 65 * Sh.ease(f));
      seq.bp.textContent = v; seq.bp.setAttribute('fill', v > 150 ? 'var(--org)' : 'var(--ok)');
      seq.bpT.textContent = v > 140 ? '→ 目标 130～140' : '✓ 已达目标'; seq.bpT.setAttribute('fill', v > 140 ? 'var(--org)' : 'var(--ok)');
    };
  }

  /* ---------- SAH ---------- */
  function dx(d) { return 70 + d / 21 * 840; }
  function rSah() {
    title('蛛网膜下腔出血：诊断三步与三大并发症', '');
    var g = L.root, box = [['① 急诊 CT 平扫（首选）', '脑沟、脑池高密度；6 h 内敏感性可达 100%，6 h 后约 86%'], ['② 影像阴性仍怀疑 → 腰穿', '压力增高、均匀一致血性（穿刺损伤则逐管变淡）'], ['③ DSA：病因“金标准”', '尽早全脑 DSA 找动脉瘤、AVM；CTA 敏感性约 98%']];
    seq.box = box.map(function (b, i) {
      var x = 30 + i * 306, bg = S('g', { opacity: 0 }, g);
      S('rect', { x: x, y: 74, width: 280, height: 86, rx: 12, class: 'pc' }, bg);
      T(bg, x + 16, 104, b[0], { 'font-size': 15.5, class: 't-b' }); Sh.block(bg, x + 16, 132, b[1], { size: 13.5, width: 250, attrs: { class: 't-mut' } });
      if (i < 2) T(bg, x + 293, 124, '→', { 'font-size': 20, 'text-anchor': 'middle', class: 't-b' });
      return bg;
    });
    S('line', { x1: 70, y1: 420, x2: 910, y2: 420, class: 'axis' }, g);
    [0, 1, 3, 7, 10, 14, 21].forEach(function (d) { S('line', { x1: dx(d), y1: 414, x2: dx(d), y2: 426, class: 'axis' }, g); T(g, dx(d), 444, d === 21 ? '第 21 天' : d === 0 ? '发病' : String(d), { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' }); });
    function curve(fn, c) { var d = ''; for (var x = 0; x <= 21; x += .25) { var y = 420 - 190 * fn(x); d += (x ? 'L' : 'M') + dx(x).toFixed(1) + ',' + y.toFixed(1); } return S('path', { d: d, fill: 'none', stroke: c, 'stroke-width': 3.4, class: 'crv' }, g); }
    curve(function (x) { return .78 * Math.exp(-x / 1.1) + .2 * Math.exp(-x / 14); }, 'var(--mot)');
    curve(function (x) { return .05 + .85 * Math.exp(-Math.pow((x - 8.5) / 3.6, 2)); }, 'var(--stt)');
    curve(function (x) { return .45 * Math.exp(-x / 2.2) + (x > 10 ? .25 * (1 - Math.exp(-(x - 10) / 4)) : 0); }, 'var(--ok)');
    var leg = [['再出血：发病 24 h 内风险最高，4 周内仍较高 → 栓塞或夹闭动脉瘤最有效', 'var(--mot)'], ['脑血管痉挛：3～4 天出现、7～10 天高峰、14～21 天缓解 → 尼莫地平 60 mg q4h × 21 天', 'var(--stt)'], ['脑积水：急性 → 脑脊液外引流；慢性 → 乙酰唑胺等，无效再做分流手术', 'var(--ok)']];
    seq.leg = leg.map(function (l, i) { var lg = S('g', { opacity: 0 }, g); S('rect', { x: 30, y: 466 + i * 24, width: 16, height: 6, rx: 3, fill: l[1] }, lg); T(lg, 54, 474 + i * 24, l[0], { 'font-size': 13.5 }); return lg; });
    T(g, 930, 196, '风险', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    seq.day = S('line', { x1: 70, y1: 220, x2: 70, y2: 420, class: 'now' }, g);
    T(g, 930, 214, '未处理动脉瘤者绝对卧床 4～6 周；收缩压 >180 → 平稳降到 <160', { 'font-size': 13, class: 't-mut', 'text-anchor': 'end' });
    seq.tick = function (t) {
      reveal(seq.box, t, 200, 900); reveal(seq.leg, t, 2600, 1200);
      var d = Math.min(21, Math.max(0, ((t % 18000) - 2000) / 13000 * 21));
      seq.day.setAttribute('x1', dx(d)); seq.day.setAttribute('x2', dx(d));
    };
  }

  /* ---------- TIA ---------- */
  function rTia() {
    title('短暂性脑缺血发作（TIA）', '数分钟至数小时内恢复，不遗留体征，没有急性脑梗死的影像学证据');
    var g = L.root;
    card(24, 80, 430, 440);
    T(g, 44, 110, 'ABCD2 评分（示例患者）', { 'font-size': 16, class: 't-b' });
    var rows = [['A 年龄', '>60 岁', 1], ['B 血压', '收缩压 ≥140 或舒张压 ≥90 mmHg', 1], ['C 临床症状', '单侧无力 2 / 不伴无力的言语障碍 1', 2], ['D 持续时间', '≥60 min 2 / 10～59 min 1', 1], ['D 糖尿病', '有', 1]];
    var ex = ['65 岁', '150/95', '右侧肢体无力', '30 分钟', '有'];
    seq.rows = rows.map(function (r, i) {
      var y = 150 + i * 56, rg = S('g', null, g);
      T(rg, 44, y, r[0], { 'font-size': 14.5, class: 't-b' }); T(rg, 44, y + 20, r[1], { 'font-size': 12.5, class: 't-mut' });
      var v = S('g', { opacity: 0 }, rg); T(v, 330, y + 8, ex[i], { 'font-size': 13.5, 'text-anchor': 'end' }); S('circle', { cx: 410, cy: y + 3, r: 15, fill: 'var(--stt)' }, v); T(v, 410, y + 8, '+' + r[2], { 'font-size': 14, 'text-anchor': 'middle', class: 't-w t-b' });
      rg.__v = v; rg.__p = r[2]; return rg;
    });
    seq.total = T(g, 44, 460, '', { 'font-size': 20, class: 't-b' });
    seq.risk = T(g, 44, 492, '', { 'font-size': 14 });
    card(472, 80, 464, 250);
    T(g, 492, 110, '两大系统', { 'font-size': 16, class: 't-b' });
    Sh.block(g, 492, 140, '颈内动脉系统：病灶侧单眼一过性黑矇 + 对侧偏瘫或感觉障碍；优势半球失语', { size: 14, width: 424 });
    Sh.block(g, 492, 210, '椎-基底动脉系统：眩晕、复视、共济失调、交叉瘫；跌倒发作（意识清楚）、短暂性全面遗忘', { size: 14, width: 424 });
    card(472, 346, 464, 174, 'warnc');
    T(g, 492, 376, '治疗', { 'font-size': 16, class: 't-b' });
    Sh.block(g, 492, 404, '非心源性：抗血小板（阿司匹林或氯吡格雷）；发病 24 h 内、ABCD2 ≥4 分：阿司匹林 + 氯吡格雷 21 天，之后单药', { size: 14, width: 424 });
    Sh.block(g, 492, 470, '心源性（房颤等）：口服抗凝，华法林 INR 2.0～3.0；颈动脉狭窄 70%～99%：可行 CEA / CAS', { size: 14, width: 424 });
    seq.tick = function (t) {
      var k = Math.floor((t - 600) / 1000), sum = 0;
      seq.rows.forEach(function (r, i) { if (i <= k) { if (!r.__on) { r.__on = 1; Sh.fade(r.__v, 1, 300); } sum += r.__p; } });
      seq.total.textContent = k >= 0 ? '合计 ' + sum + ' 分' : '';
      seq.risk.textContent = k >= 4 ? '0～3 低危 · 4～5 中危 · 6～7 高危；24 h 内 ≥4 分 → 双抗 21 天' : '';
      seq.risk.setAttribute('fill', 'var(--mot)');
    };
  }

  /* ---------- 案例模板 ---------- */
  function rCase() {
    title('20 分案例：先画中线，再按四步作答', '25.12 仁济原题改编');
    var g = L.root;
    card(24, 80, 330, 440);
    T(g, 44, 110, '病例', { 'font-size': 16, class: 't-b' });
    Sh.block(g, 44, 140, '男，65 岁，高血压病史。晨起发现右侧肢体无力、不能说话，发病已 24 h。', { size: 14, width: 290 });
    Sh.block(g, 44, 220, '查体：神清，右侧中枢性面舌瘫；右上肢肌力 0 级、右下肢 4 级；右侧 Babinski 征（+）；听指令差；全身感觉正常。', { size: 14, width: 290 });
    Sh.block(g, 44, 340, '急诊头颅 CT：未见异常。', { size: 14, width: 290 });
    var hint = S('g', null, g);
    S('line', { x1: 189, y1: 380, x2: 189, y2: 500, class: 'midl' }, hint);
    T(hint, 120, 470, '患者右：瘫', { 'font-size': 13, 'text-anchor': 'middle', fill: 'var(--mot)', class: 't-b' });
    T(hint, 258, 470, '病灶：左', { 'font-size': 13, 'text-anchor': 'middle', fill: 'var(--acc)', class: 't-b' });
    T(hint, 189, 396, '画中线', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var steps = [
      ['定位', '左侧大脑中动脉皮层支（上干）供血区', '右侧面臂重腿轻的中枢性瘫 → 左侧中央前回中下部；失语 → 左侧优势半球语言区；感觉正常 → 未累及内囊后肢和中央后回'],
      ['定性', '急性缺血性脑卒中（动脉粥样硬化性脑血栓形成）', '老年 + 高血压；安静（晨起）起病；局灶体征；CT 24 h 内未见出血'],
      ['检查', 'MRI-DWI、CTA/MRA/颈动脉超声、心电图/心超、血糖血脂凝血', '鉴别：脑出血、TIA、颅内占位、低血糖'],
      ['治疗', '已超 4.5 h：不溶栓 → 阿司匹林 + 他汀、控制危险因素、防治并发症、早期康复、二级预防', '时间窗内才写“首选 rt-PA 静脉溶栓 + 5 条适应证”']
    ];
    seq.rows = steps.map(function (s, i) {
      var y = 80 + i * 112, rg = S('g', { opacity: 0 }, g);
      S('rect', { x: 372, y: y, width: 564, height: 102, rx: 12, class: 'pc' }, rg);
      S('rect', { x: 372, y: y, width: 64, height: 102, rx: 12, fill: ['var(--mot)', 'var(--stt)', 'var(--cn)', 'var(--ok)'][i] }, rg);
      T(rg, 404, y + 58, s[0], { 'font-size': 18, 'text-anchor': 'middle', class: 't-w t-b' });
      var yy = Sh.block(rg, 452, y + 28, s[1], { size: 15, width: 466, attrs: { class: 't-b' } });
      Sh.block(rg, 452, yy + 2, s[2], { size: 13, width: 466, attrs: { class: 't-mut' } });
      return rg;
    });
    seq.tick = function (t) { reveal(seq.rows, t, 600, 2600); };
  }

  var HTML = {
    timeline: '<h2>急性缺血性卒中：时间窗</h2><p class="en">从“最后看起来正常”的时刻算起（第九章第四节，p175、p180；第十章，p211）</p><div class="tw"><table><tr><th>治疗</th><th>时间窗</th><th>要点</th></tr><tr><td>rt-PA 静脉溶栓</td><td><b>≤4.5 h</b></td><td>0.9 mg/kg，最大 90 mg；10% 1 min 静推，其余 1 h 静滴</td></tr><tr><td>尿激酶静脉溶栓</td><td>≤6 h</td><td>100 万～150 万 IU，30 min 静滴</td></tr><tr><td>血管内治疗（机械取栓等）</td><td>≤6 h；6～24 h 须影像评估</td><td>颈内动脉、MCA M1 等大血管闭塞，NIHSS ≥6、ASPECTS ≥6</td></tr><tr><td>抗血小板</td><td>不溶栓者尽早</td><td>口服阿司匹林；溶栓者 24 h 后再用</td></tr></table></div><div class="box tip"><b class="t">急诊顺序</b>先 CT 平扫排除出血 + 指尖血糖，再决定溶栓；准备溶栓或桥接取栓者血压须 <180/100 mmHg。</div><div class="box warn"><b class="t">易错</b>不溶栓的脑梗死：24 h 内可降约 15%，持续 ≥200/110 mmHg 才缓慢降压；脑出血则收缩压 150～220 就要在数小时内降到 130～140。</div>',
    tpa: '<h2>rt-PA 静脉溶栓</h2><p class="en">第 9 版教材 p180：适应证 5 条</p><ol><li>年龄 ≥18 岁</li><li>发病 4.5 h 以内（rt-PA）或 6 h 以内（尿激酶）</li><li>有缺血性脑卒中导致的神经功能缺损症状</li><li>颅脑 CT 已排除颅内出血</li><li>患者或家属已签署知情同意书</li></ol><div class="box warn"><b class="t">3 h 内溶栓的绝对禁忌（择要）</b>既往颅内出血史或现有颅内出血；近 3 个月重大头颅外伤或卒中史；可疑蛛网膜下腔出血；颅内肿瘤、动静脉畸形、动脉瘤；近 1 周不易压迫止血部位的动脉穿刺，或近 3 个月颅内、椎管内手术；收缩压 ≥180 或舒张压 ≥100 mmHg；活动性内出血；急性出血倾向（血小板 <100×10⁹/L、24 h 内用过肝素且 APTT 异常、INR >1.7 或 PT >15 s 等）；血糖 <2.8 或 >22.22 mmol/L；CT 或 MRI 示大面积梗死（>1/3 MCA 供血区）。</div><p><b>用法</b>：0.9 mg/kg（最大 90 mg），其中 10% 在最初 1 min 内静脉推注，其余持续滴注 1 h；用药期间及用药后 24 h 严密监护。</p><div class="box tip"><b class="t">溶栓后</b>阿司匹林等抗血小板药在溶栓 24 h 后开始使用。</div>',
    'case': '<h2>20 分案例答题模板</h2><p class="en">定位 → 定性 → 检查/鉴别 → 治疗</p><ol><li><b>定位</b>：写清【左/右侧】+【解剖部位或责任血管】，并把每个体征翻译成受损结构。</li><li><b>定性</b>：病名 + 危险因素 + 起病方式和速度 + 高颅压与意识 + 影像。</li><li><b>检查</b>：首选 CT 平扫（排出血），再 MRI-DWI、血管评估、心源评估、血糖凝血。</li><li><b>治疗</b>：时间窗内首选溶栓并写 5 条适应证；超窗写抗血小板、他汀、控制危险因素、并发症、康复与二级预防。</li></ol><div class="box warn"><b class="t">25.12 三大坑</b>漏写“左侧”；见失语写成大脑前动脉；感觉正常却硬套“内囊三偏”；已超 4.5 h 仍写“首选溶栓”。</div><p><a href="stroke-territory.html#mca-sup">→ 看 MCA 上干闭塞的动画</a></p>',
    tia: '<h2>短暂性脑缺血发作（TIA）</h2><p class="en">第九章第三节，p170～173</p><p><b>定义</b>：脑或视网膜局灶性缺血所致的、未发生急性梗死的短暂性神经功能缺损发作；症状一般多在数分钟至数小时内恢复，不遗留神经功能缺损症状和体征，且没有急性脑梗死的影像学证据（DWI 是关键检查）。</p><div class="tw"><table><tr><th>ABCD2（表 9-1）</th><th>得分</th></tr><tr><td>年龄 &gt;60 岁</td><td>1</td></tr><tr><td>收缩压 ≥140 或舒张压 ≥90 mmHg</td><td>1</td></tr><tr><td>单侧无力 / 不伴无力的言语障碍</td><td>2 / 1</td></tr><tr><td>持续 ≥60 min / 10～59 min</td><td>2 / 1</td></tr><tr><td>糖尿病</td><td>1</td></tr></table></div><p>0～3 分低危、4～5 分中危、6～7 分高危。TIA 后第 2、7、30、90 天内的脑梗死风险分别约为 3.5%、5.2%、8.0%、9.2%（p173）。</p><div class="box tip"><b class="t">治疗</b>非心源性：抗血小板（阿司匹林或氯吡格雷单药）；发病 24 h 内、ABCD2 ≥4 分：阿司匹林 75～100 mg + 氯吡格雷（首剂 300 mg，之后 75 mg）21 天，之后单药。心源性（房颤等）：口服抗凝，华法林 INR 2.0～3.0。颈动脉狭窄 70%～99%：可行 CEA 或 CAS。</div>',
    ich: '<h2>高血压脑出血：急性期 6 步</h2><p class="en">卧、脱、压、凝、并、术（第九章第五节，p188～189）</p><ol><li>卧床休息 2～4 周，避免情绪激动和血压升高；保持呼吸道通畅，严密观察意识、瞳孔和生命体征</li><li>脱水降颅压：20% 甘露醇最重要，另有呋塞米、白蛋白、甘油果糖、高渗盐水；糖皮质激素不建议用于降颅压；脑水肿 3～5 天达高峰</li><li>调控血压：以脱水降颅压为基础；收缩压 150～220 mmHg、无急性降压禁忌 → 数小时内降到 130～140 mmHg；&gt;220 mmHg → 持续静脉降压，目标 160 mmHg</li><li>止血：有凝血障碍才针对性用药（溶栓相关补纤维蛋白原、血小板、冷沉淀；肝素相关用鱼精蛋白；华法林相关用维生素 K1）；6-氨基己酸、氨甲苯酸对高血压脑出血作用不大</li><li>并发症：肺部感染、上消化道出血、稀释性低钠或脑耗盐、中枢性高热、深静脉血栓；有癫痫发作才用抗癫痫药，不预防性使用</li><li>手术（宜在发病后 6～24 h 内）：壳核 ≥30 mL、丘脑 ≥15 mL、小脑 ≥10 mL 或直径 ≥3 cm；合并梗阻性脑积水或脑疝；重症脑室出血；合并血管畸形、动脉瘤</li></ol><div class="box warn"><b class="t">易错</b>脑出血一般不做腰穿，以免诱发脑疝；止血药不是常规治疗。</div>',
    sah: '<h2>蛛网膜下腔出血</h2><p class="en">诊断三步 + 三大并发症（第九章第六节，p190～193）</p><ol><li>首选 CT 平扫：发病 6 h 内敏感性可达 100%，6 h 后为 86%</li><li>CT 阴性而仍疑诊 → 尽早腰穿：压力增高、均匀一致血性</li><li>DSA 是明确血管病因的“金标准”；CTA 诊断动脉瘤敏感性约 98%</li></ol><div class="tw"><table><tr><th>并发症</th><th>时间</th><th>处理</th></tr><tr><td>再出血</td><td>24 h 内风险最高，4 周内仍较高；20% 在 10～14 天内</td><td>血管内栓塞或开颅夹闭动脉瘤（最有效）；未处理者绝对卧床 4～6 周</td></tr><tr><td>脑血管痉挛（约 2/3）</td><td>3～4 天出现，7～10 天高峰，14～21 天缓解</td><td>尼莫地平口服 60 mg q4h × 21 天或静脉泵注；维持正常血容量</td></tr><tr><td>脑积水</td><td>急性（早期梗阻）/ 慢性（正常颅压脑积水）</td><td>急性：脑脊液外引流；慢性：乙酰唑胺等，无效行分流手术</td></tr></table></div><p>血压：收缩压 &gt;180 mmHg 时静脉输注短效降压药，平稳降到 &lt;160 mmHg。</p>'
  };
  function tableHtml() {
    return '<div class="tw"><table><tr><th></th><th>脑梗死</th><th>脑出血</th><th>SAH</th></tr><tr><td>起病</td><td>安静、晨起</td><td>活动、激动</td><td>用力、激动时骤起</td></tr><tr><td>首选检查</td><td>CT 排出血（早期常阴性）、DWI</td><td>CT 即刻高密度</td><td>CT 脑池高密度（6 h 内近 100%）→ 阴性做腰穿</td></tr><tr><td>血压</td><td>不溶栓：24 h 内可降约 15%，≥200/110 缓慢降；溶栓前 &lt;180/100</td><td>150～220 → 130～140；&gt;220 → 160</td><td>&gt;180 → 平稳降到 &lt;160</td></tr><tr><td>核心治疗</td><td>≤4.5 h rt-PA；抗血小板 + 他汀</td><td>甘露醇、控压、手术阈值</td><td>处理动脉瘤 + 尼莫地平</td></tr><tr><td>腰穿</td><td>一般不需</td><td>一般不做（防脑疝）</td><td>CT 阴性而仍疑诊时尽早做</td></tr></table></div>';
  }

  Sh.mount({
    title: '急性卒中处理流程',
    sub: '时间窗、溶栓 5 条适应证与绝对禁忌、脑出血 6 步、SAH 三步与并发症、TIA 评分，以及 20 分案例的答题模板（按第 9 版教材核对）',
    items: ITEMS, defaultId: 'timeline', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); },
    render: render, table: tableHtml, quiz: QUIZ
  });})();
