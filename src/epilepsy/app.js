(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc;
  var TYPES = {
    gtcs: { name: '全面性强直-阵挛发作（大发作）', old: '大发作', eeg: 'gtcs', drug: '丙戊酸钠（广谱首选）、左乙拉西坦、拉莫三嗪', avoid: '卡马西平可用于继发 GTCS，但会加重失神和肌阵挛',
      feat: ['突然意识丧失', '强直期：全身肌肉强直、尖叫、发绀', '阵挛期：四肢节律性抽动、口吐白沫、舌咬伤、尿失禁', '发作后期：昏睡、头痛、肌痛'] },
    absence: { name: '典型失神发作（小发作）', old: '小发作', eeg: 'absence', drug: '丙戊酸、乙琥胺、氯硝西泮（新药：拉莫三嗪）', avoid: '卡马西平、苯巴比妥、苯妥英钠、氨己烯酸、加巴喷丁可能加重失神（表 17-5）',
      feat: ['儿童多见', '突然动作中断、发呆、呼之不应，手中物落下，持续 5～20 s', '无先兆，无发作后意识模糊', '过度换气易诱发；EEG 双侧对称同步 3 Hz 棘-慢波'] },
    focal: { name: '局灶性发作（部分性发作）', old: '单纯 / 复杂部分性发作', eeg: 'focal', drug: '卡马西平、奥卡西平、左乙拉西坦、拉莫三嗪', avoid: '—',
      feat: ['知觉保留（单纯部分性）：意识清楚，可有 Jackson 发作、Todd 麻痹', '知觉受损（复杂部分性）：意识障碍 + 自动症（咀嚼、摸索、解衣扣）', '复杂部分性最常见病灶：颞叶（25.12 仁济）', 'EEG：局灶性棘波、尖波'] },
    myoclonic: { name: '肌阵挛发作', old: '肌阵挛发作', eeg: 'myoclonic', drug: '丙戊酸、氯硝西泮、左乙拉西坦', avoid: '卡马西平、苯妥英钠、氨己烯酸、加巴喷丁、拉莫三嗪可能加重肌阵挛（表 17-5）',
      feat: ['突发短暂触电样肌肉抽动', '青少年肌阵挛癫痫（JME）：晨起明显', 'EEG：多棘-慢波'] },
    west: { name: '癫痫性痉挛（West 综合征）', old: '婴儿痉挛症', eeg: 'hyps', drug: 'ACTH、泼尼松（p314）', avoid: '—',
      feat: ['婴儿期起病', '点头拥抱样痉挛，成串发作', '智力发育倒退', 'EEG：高度失律'] }
  };
  var ITEMS = [{ id: 'types', name: '发作类型与新旧名称', short: '分类总览', group: '分类', cap: '新分类（ILAE 2017）与旧名称都要会：考题仍用旧名', tourMs: 12000 }]
    .concat(Object.keys(TYPES).map(function (k) { return { id: k, name: TYPES[k].name, short: TYPES[k].old, group: '发作类型', cap: '首选：' + TYPES[k].drug, tourMs: 10000 }; }))
    .concat([
      { id: 'drugs', name: '按发作类型选药', short: '选药总表', group: '治疗', cap: '局灶卡奥左，全面丙戊酸，失神乙琥丙，肌阵丙左氯；失神肌阵忌卡马', tourMs: 12000 },
      { id: 'principles', name: '抗癫痫药治疗 6 原则', short: '用药 6 原则', group: '治疗', cap: '首选药物而非外科（原题陷阱）；单药为主；缓慢减停', tourMs: 13000 },
      { id: 'se', name: '癫痫持续状态：新旧定义与抢救阶梯', short: '持续状态', group: '治疗', cap: 't₁ = 5 min 开始抢救，t₂ = 30 min 神经元损伤；首选苯二氮䓬类', tourMs: 16000 },
      { id: 'syncope', name: '癫痫发作 vs 晕厥', short: '癫痫 vs 晕厥', group: '鉴别', cap: '任何体位、抽搐、舌咬伤、尿失禁、发作后昏睡、EEG 异常 → 癫痫', tourMs: 9000 }
    ]);
  var QUIZ = [
    { q: '关于癫痫的治疗，不正确的是', o: ['首次发作者可以观察，暂不用药', '半年内发作两次以上者应用药', '39% 的患者有自发缓解倾向，故应用药', '70%–80% 患者经单药治疗可得到控制', '由于功能神经外科的进步，治疗癫痫首选外科治疗'], a: 4, why: '癫痫首选抗癫痫药物，药物难治性才考虑外科（2014 原题 → 25.12 重考）。', id: 'principles', src: '2014 / 25.12 原题' },
    { q: '儿童突然动作中断、凝视数秒，EEG 双侧对称 3 Hz 棘-慢波，首选', o: ['卡马西平', '苯妥英钠', '乙琥胺或丙戊酸钠', '苯巴比妥', '奥卡西平'], a: 2, why: '典型失神发作首选乙琥胺或丙戊酸钠；卡马西平、苯妥英钠可加重失神（25.12 仁济多道）。', id: 'absence', src: '25.12 仁济' },
    { q: '伴意识障碍和自动症（咀嚼、摸索）的发作，最常见病灶部位是', o: ['额叶', '颞叶', '顶叶', '枕叶', '小脑'], a: 1, id: 'focal', why: '复杂部分性发作（局灶性知觉受损发作）最常见于颞叶（25.12 仁济）。', src: '25.12 仁济' },
    { q: '癫痫持续状态急诊一线首选', o: ['静脉推注地西泮', '口服卡马西平', '静脉滴注甘露醇', '肌注苯巴比妥后观察', '立即全麻'], a: 0, why: '发作开始 5 分钟后启动治疗，初始首选苯二氮䓬类：地西泮或劳拉西泮静脉注射，或咪达唑仑肌内注射；无效再用静脉二线药，仍无效用全身麻醉药（p318）。', id: 'se', src: '25.12 仁济' },
    { q: '全面惊厥性癫痫持续状态的新操作定义中，t₁ 和 t₂ 分别是', o: ['1 min，5 min', '5 min，30 min', '10 min，60 min', '30 min，60 min', '15 min，45 min'], a: 1, why: 't₁ = 5 min（应立即启动治疗），t₂ = 30 min（可能造成长期神经元损伤）；传统定义 ≥30 min（25.12 简答）。', id: 'se', src: '25.12 简答' },
    { q: '癫痫持续状态最常见的诱因是', o: ['睡眠不足', '饮酒', '不恰当地停用或减量抗癫痫药', '发热', '闪光刺激'], a: 2, why: '突然停药或漏服是最常见原因。', id: 'se' },
    { q: '婴儿点头拥抱样痉挛、智力倒退、EEG 高度失律，首选', o: ['卡马西平', 'ACTH 或泼尼松', '苯妥英钠', '乙琥胺', '外科手术'], a: 1, why: 'West 综合征（婴儿痉挛症）：痉挛发作、智力发育倒退、高度失律；教材：可选用 ACTH、泼尼松（p314）。', id: 'west' },
    { q: '育龄期女性癫痫患者应尽量避免', o: ['左乙拉西坦', '拉莫三嗪', '丙戊酸钠', '奥卡西平', '叶酸'], a: 2, why: '丙戊酸钠致畸（神经管畸形）风险高。', id: 'drugs' }
  ];
  var L = {}, seq = null;
  // 脑电波形
  function eeg(kind, x, ph) {
    var y = 0, s = ph;
    if (kind === 'normal') y = 10 * Math.sin(x / 6 + s) + 5 * Math.sin(x / 2.3 + 2 * s);
    else if (kind === 'absence') { var p = (x / 33.3) % 1; y = p < .12 ? -70 * Math.sin(p / .12 * Math.PI) : 40 * Math.sin((p - .12) / .88 * Math.PI); }
    else if (kind === 'gtcs') { y = (x % 7 < 3.5 ? 1 : -1) * (30 + 20 * Math.sin(x / 40)) + 15 * Math.sin(x * 1.7); }
    else if (kind === 'focal') { y = 9 * Math.sin(x / 6 + s); if ((x % 120) < 6) y -= 60 * Math.sin((x % 120) / 6 * Math.PI); }
    else if (kind === 'myoclonic') { var q = (x % 140); y = 8 * Math.sin(x / 5); if (q < 26) y += -50 * Math.abs(Math.sin(q / 26 * Math.PI * 3)) + 30 * Math.sin(q / 26 * Math.PI); }
    else if (kind === 'hyps') { y = 55 * Math.sin(x / 9 + Math.sin(x / 17) * 2) + 25 * Math.sin(x / 3.1) + ((x % 37) < 3 ? -60 : 0); }
    return y;
  }
  function trace(g, kind, x0, y0, w, amp, label) {
    var p = S('path', { class: 'eeg' }, g);
    if (label) T(g, x0, y0 - 52, label, { 'font-size': 13, class: 't-mut' });
    return function (t) { var d = ''; for (var x = 0; x <= w; x += 2) { var v = eeg(kind, x + t / 6, t / 300) * (amp || 1); d += (x ? 'L' : 'M') + (x0 + x) + ',' + (y0 + v).toFixed(1); } p.setAttribute('d', d); };
  }
  function render(id) {
    L.root.innerHTML = ''; seq = { id: id };
    if (TYPES[id]) rType(id); else ({ types: rTypes, drugs: rDrugs, principles: rPrin, se: rSE, syncope: rSync })[id]();
    return { html: HTML(id), cap: Sh.item(id).cap };
  }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  function rType(id) {
    var d = TYPES[id], g = L.root;
    T(g, 30, 40, d.name, { 'font-size': 18, class: 't-b' }); T(g, 30, 64, '旧称：' + d.old, { 'font-size': 13.5, class: 't-mut' });
    S('rect', { x: 30, y: 84, width: 900, height: 150, rx: 10, class: 'eegbg' }, g);
    T(g, 46, 106, 'EEG', { 'font-size': 13, class: 't-mut' });
    var tr = trace(g, d.eeg, 90, 170, 820, id === 'gtcs' ? .9 : 1);
    var y = 270;
    T(g, 30, y, '表现', { 'font-size': 15, class: 't-mut' });
    var rows = d.feat.map(function (f, i) { var r = S('g', { opacity: 0 }, g); S('circle', { cx: 40, cy: y + 26 + i * 34 - 5, r: 6, fill: 'var(--acc)' }, r); T(r, 54, y + 26 + i * 34, f, { 'font-size': 15 }); return r; });
    S('rect', { x: 30, y: 430, width: 900, height: 90, rx: 10, class: 'pc' }, g);
    T(g, 50, 462, '首选：' + d.drug, { 'font-size': 16, class: 't-b', fill: 'var(--ok)' });
    T(g, 50, 496, '注意：' + d.avoid, { 'font-size': 14.5, fill: /禁用|加重/.test(d.avoid) ? 'var(--lesion)' : null });
    seq.tick = function (t) { tr(t); rows.forEach(function (r, i) { if (t > 600 + i * 1300 && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
  }
  function rTypes() {
    var g = L.root;
    T(g, 30, 40, '新分类（ILAE 2017 / 第 9 版）↔ 旧分类', { 'font-size': 18, class: 't-b' });
    var rows = [['局灶性知觉保留发作', '单纯部分性发作', '意识清楚；Jackson 发作、Todd 麻痹'], ['局灶性知觉受损发作', '复杂部分性发作', '意识障碍 + 自动症；颞叶最常见'], ['全面性强直-阵挛发作', '大发作', '强直期 → 阵挛期 → 发作后昏睡'], ['典型失神发作', '小发作', '儿童，5–10 s，3 Hz 棘-慢波'], ['肌阵挛发作', '肌阵挛发作', '触电样抽动，JME 晨起明显'], ['癫痫性痉挛', '婴儿痉挛症（West）', '点头拥抱 + 智力倒退 + 高度失律']];
    seq.rows = rows.map(function (r, i) { var y = 80 + i * 70, rg = S('g', { opacity: 0 }, g); S('rect', { x: 30, y: y, width: 900, height: 60, rx: 10, class: 'pc' }, rg); T(rg, 50, y + 26, r[0], { 'font-size': 15.5, class: 't-b' }); T(rg, 50, y + 48, '旧称：' + r[1], { 'font-size': 13, fill: 'var(--acc)' }); T(rg, 400, y + 36, r[2], { 'font-size': 14.5 }); return rg; });
    T(g, 30, 520, '辅助检查首选脑电图（EEG）：诊断和分型最重要；头颅 MRI 查病因', { 'font-size': 14, class: 't-mut' });
    seq.tick = function (t) { seq.rows.forEach(function (r, i) { if (t > 300 + i * 800 && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
  }
  function rDrugs() {
    var g = L.root, cols = ['卡马西平', '奥卡西平', '丙戊酸钠', '左乙拉西坦', '拉莫三嗪', '乙琥胺'];
    var rows = [['局灶性', [1, 1, 1, 1, 1, 0]], ['全面强直-阵挛', [.5, .5, 1, 1, 1, 0]], ['失神', [-1, 0, 1, 0, .5, 1]], ['肌阵挛', [-1, 0, 1, 1, -1, 0]]];
    T(g, 30, 40, '选药矩阵（表 17-4、17-5：绿 = 首选 / 可用；红 = 可能加重）', { 'font-size': 18, class: 't-b' });
    cols.forEach(function (c, i) { T(g, 290 + i * 110, 92, c, { 'font-size': 14, 'text-anchor': 'middle', class: 't-b' }); });
    seq.cells = [];
    rows.forEach(function (r, j) {
      var y = 120 + j * 70; T(g, 40, y + 38, r[0], { 'font-size': 15.5, class: 't-b' });
      r[1].forEach(function (v, i) { var c = S('rect', { x: 240 + i * 110, y: y, width: 100, height: 58, rx: 10, class: 'cell ' + (v === 1 ? 'ok' : v > 0 ? 'mid' : v < 0 ? 'no' : '') , opacity: 0 }, g); T(g, 290 + i * 110, y + 36, v === 1 ? '首选' : v > 0 ? '可用' : v < 0 ? '加重！' : '—', { 'font-size': 14, 'text-anchor': 'middle' }); seq.cells.push(c); });
    });
    T(g, 40, 430, '口诀：局灶卡奥左，全面丙戊酸，失神乙琥丙，肌阵丙左氯', { 'font-size': 18, class: 't-b', fill: 'var(--acc)' });
    T(g, 40, 466, '表 17-5：失神忌卡马西平、苯巴比妥、苯妥英钠等；肌阵挛忌卡马西平、苯妥英钠、拉莫三嗪等', { 'font-size': 14 });
    T(g, 40, 496, '育龄女性尽量避免丙戊酸钠（致畸风险高）；“—”表示表中未列为首选，不等于禁用', { 'font-size': 13.5, class: 't-mut' });
    seq.tick = function (t) { seq.cells.forEach(function (c, i) { if (t > 300 + i * 120 && !c.__on) { c.__on = 1; Sh.fade(c, 1, 300); } }); };
  }
  function rPrin() {
    var g = L.root, P = [
      ['何时用药', '诊断一旦明确即开始治疗（良性癫痫综合征除外）；发作稀少（半年以上 1 次）可酌情'],
      ['首选药物，而非外科', '药物难治性癫痫才考虑手术（“首选外科”是原题错误项）'],
      ['按发作类型选药', '局灶性：卡马西平、奥卡西平、左乙拉西坦；全面强直-阵挛：丙戊酸；失神：丙戊酸、乙琥胺'],
      ['单药为主', '小剂量起始逐渐加量；第二种单药仍失败 → 药物难治性 → 联合用药'],
      ['长期规律、缓慢减停', '持续无发作 2 年以上可考虑减停，缓慢逐渐减量，3～6 个月复查长程脑电图；严禁突然停药'],
      ['监测不良反应和血药浓度', '用药前查肝肾功能、血尿常规；用药后每月查血尿常规、每季度查肝肾功能']
    ];
    T(g, 30, 40, '抗癫痫药治疗 6 原则（简答高频）', { 'font-size': 18, class: 't-b' });
    seq.rows = P.map(function (p, i) { var y = 70 + i * 74, rg = S('g', { opacity: 0 }, g); S('rect', { x: 30, y: y, width: 900, height: 66, rx: 10, class: i === 1 ? 'pc warnc' : 'pc' }, rg); S('circle', { cx: 62, cy: y + 33, r: 18, fill: i === 1 ? 'var(--lesion)' : 'var(--stt)' }, rg); T(rg, 62, y + 39, String(i + 1), { 'font-size': 17, 'text-anchor': 'middle', class: 't-w t-b' }); T(rg, 94, y + 28, p[0], { 'font-size': 16, class: 't-b' }); T(rg, 94, y + 52, p[1], { 'font-size': 13.5, class: 't-mut' }); return rg; });
    seq.tick = function (t) { seq.rows.forEach(function (r, i) { if (t > 300 + i * 1500 && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
  }
  function rSE() {
    var g = L.root;
    T(g, 30, 40, '癫痫持续状态（全面惊厥性）', { 'font-size': 18, class: 't-b' });
    function x(m) { return 60 + Math.min(m, 60) / 60 * 840; }
    S('line', { x1: 60, y1: 120, x2: 900, y2: 120, class: 'axis' }, g);
    [0, 5, 10, 20, 30, 45, 60].forEach(function (m) { S('line', { x1: x(m), y1: 114, x2: x(m), y2: 126, class: 'axis' }, g); T(g, x(m), 106, m + ' min', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' }); });
    S('line', { x1: x(5), y1: 80, x2: x(5), y2: 440, class: 'mark t1' }, g); T(g, x(5) + 6, 92, 't₁ = 5 min：立即抢救', { 'font-size': 13.5, class: 't-b', fill: '#ef8f2f' });
    S('line', { x1: x(30), y1: 80, x2: x(30), y2: 440, class: 'mark t2' }, g); T(g, x(30) + 6, 92, 't₂ = 30 min：神经元损伤（传统定义 ≥30 min）', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' });
    var steps = [
      [0, 10, '#2f9e6a', '一般处理', '保持气道、吸氧、防误吸、建静脉通道、查血糖电解质（低血糖推 50% 葡萄糖）'],
      [5, 10, '#3f86d8', '一线：苯二氮䓬', '发作 5 min 即启动：地西泮或劳拉西泮静注，或咪达唑仑肌注（注意呼吸抑制）'],
      [10, 30, '#8e63d6', '二线', '静脉丙戊酸、左乙拉西坦、苯巴比妥、苯妥英或磷苯妥英'],
      [30, 60, '#e0533d', '三线：难治性', 'ICU 气管插管，全身麻醉药：咪达唑仑、丙泊酚、戊巴比妥、硫喷妥']
    ];
    seq.rows = steps.map(function (s, i) { var y = 150 + i * 72, rg = S('g', { opacity: 0 }, g); S('rect', { x: x(s[0]), y: y, width: x(s[1]) - x(s[0]), height: 26, rx: 6, fill: s[2] }, rg); T(rg, x(s[0]) + 8, y + 18, s[3], { 'font-size': 13.5, class: 't-w t-b' }); T(rg, Math.min(x(s[0]), 520), y + 50, s[4], { 'font-size': 13.5 }); return rg; });
    seq.now = S('line', { x1: 60, y1: 130, x2: 60, y2: 440, class: 'now' }, g);
    T(g, 30, 480, '最常见诱因：不恰当停用或减量抗癫痫药；其次卒中、外伤、中枢感染、代谢紊乱', { 'font-size': 14 });
    T(g, 30, 508, '局灶性伴意识障碍 SE：t₁ = 10 min，t₂ > 60 min；失神 SE：t₁ = 10–15 min', { 'font-size': 13.5, class: 't-mut' });
    seq.tick = function (t) { var m = Math.min(60, (t % 16000) / 13000 * 60), xx = x(m); seq.now.setAttribute('x1', xx); seq.now.setAttribute('x2', xx); seq.rows.forEach(function (r, i) { if (m >= steps[i][0] && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
  }
  function rSync() {
    var g = L.root, rows = [['体位', '任何体位、睡眠中也可', '多为立位、久站、情绪刺激'], ['前驱', '先兆（局灶起源）', '黑矇、出汗、恶心、面色苍白'], ['抽搐', '强直-阵挛', '一般无，或短暂几下'], ['舌咬伤、尿失禁', '常有', '少见'], ['恢复', '发作后昏睡、头痛、意识模糊', '平卧后数秒–数分钟迅速清醒'], ['EEG', '异常（痫样放电）', '正常']];
    T(g, 30, 40, '癫痫发作 vs 晕厥', { 'font-size': 18, class: 't-b' }); T(g, 330, 86, '癫痫', { 'font-size': 16, class: 't-b', fill: 'var(--acc)' }); T(g, 650, 86, '晕厥', { 'font-size': 16, class: 't-b', fill: 'var(--stt)' });
    seq.rows = rows.map(function (r, i) { var y = 104 + i * 66, rg = S('g', { opacity: 0 }, g); S('rect', { x: 30, y: y, width: 900, height: 56, rx: 10, class: 'pc' }, rg); T(rg, 50, y + 34, r[0], { 'font-size': 15, class: 't-b' }); T(rg, 330, y + 34, r[1], { 'font-size': 14.5 }); T(rg, 650, y + 34, r[2], { 'font-size': 14.5 }); return rg; });
    seq.tick = function (t) { seq.rows.forEach(function (r, i) { if (t > 300 + i * 900 && !r.__on) { r.__on = 1; Sh.fade(r, 1, 300); } }); };
  }
  function HTML(id) {
    if (TYPES[id]) { var d = TYPES[id]; return '<h2>' + esc(d.name) + '</h2><p class="en">旧称：' + esc(d.old) + '</p><ul>' + d.feat.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><div class="box tip"><b class="t">首选</b>' + esc(d.drug) + '</div><div class="box warn"><b class="t">注意</b>' + esc(d.avoid) + '</div>'; }
    return {
      types: '<h2>发作类型：新旧名称</h2><div class="tw"><table><tr><th>新分类</th><th>旧分类</th><th>题眼</th></tr><tr><td>局灶性知觉保留</td><td>单纯部分性</td><td>意识清楚</td></tr><tr><td>局灶性知觉受损</td><td>复杂部分性</td><td>意识障碍 + 自动症，颞叶</td></tr><tr><td>全面强直-阵挛</td><td>大发作</td><td>强直 → 阵挛 → 昏睡</td></tr><tr><td>典型失神</td><td>小发作</td><td>3 Hz 棘-慢波</td></tr><tr><td>肌阵挛</td><td>肌阵挛</td><td>JME 晨起</td></tr><tr><td>癫痫性痉挛</td><td>婴儿痉挛症</td><td>高度失律</td></tr></table></div>',
      drugs: '<h2>按发作类型选药</h2><p class="en">局灶卡奥左，全面丙戊酸，失神乙琥丙，肌阵丙左氯</p><div class="tw"><table><tr><th>类型</th><th>首选</th><th>避免</th></tr><tr><td>局灶性</td><td>卡马西平、奥卡西平、左乙拉西坦、拉莫三嗪</td><td>—</td></tr><tr><td>全面强直-阵挛</td><td>丙戊酸钠、左乙拉西坦、拉莫三嗪</td><td>—</td></tr><tr><td>失神</td><td>丙戊酸、乙琥胺、氯硝西泮；拉莫三嗪</td><td>卡马西平、苯巴比妥、苯妥英钠、氨己烯酸、加巴喷丁</td></tr><tr><td>肌阵挛</td><td>丙戊酸、氯硝西泮；左乙拉西坦</td><td>卡马西平、苯妥英钠、氨己烯酸、加巴喷丁、拉莫三嗪</td></tr><tr><td>育龄女性</td><td>左乙拉西坦、拉莫三嗪</td><td>丙戊酸钠（致畸）</td></tr></table></div><p>依据表 17-4（按发作类型选药）和表 17-5（可能加重发作的药物），p314。</p>',
      principles: '<h2>抗癫痫药治疗 6 原则</h2><ol><li>诊断一旦明确即开始治疗（良性癫痫综合征除外）；发作稀少者可酌情</li><li>首选药物，不首选外科（原题错误项）</li><li>按发作类型选药（表 17-4），选错可加重（表 17-5）</li><li>单药为主；第二种单药失败 → 药物难治性 → 联合用药</li><li>增药可适当快，减药一定要慢；持续无发作 2 年以上可考虑减停，3～6 个月复查长程脑电图</li><li>监测不良反应与血药浓度</li></ol><p>第 9 版教材 p313～316。</p>',
      se: '<h2>癫痫持续状态</h2><p class="en">25.12 简答 10 分：新旧定义一起写</p><ul><li>传统：发作间意识未恢复又频繁再发，或单次发作 ≥30 min</li><li>新：全面惊厥性 t₁ = 5 min、t₂ = 30 min；局灶伴意识受损 t₁ = 10 min、t₂ &gt; 60 min</li><li>一线（发作 5 min 启动）：苯二氮䓬类——地西泮或劳拉西泮静注，或咪达唑仑肌注；二线（均静脉）：丙戊酸、左乙拉西坦、苯巴比妥、苯妥英或磷苯妥英；三线（难治性）：全身麻醉药咪达唑仑、丙泊酚、戊巴比妥、硫喷妥</li><li>最常见诱因：突然停药或减量</li></ul>',
      syncope: '<h2>癫痫发作 vs 晕厥</h2><div class="tw"><table><tr><th></th><th>癫痫</th><th>晕厥</th></tr><tr><td>体位</td><td>任何体位</td><td>立位</td></tr><tr><td>抽搐、舌咬伤、尿失禁</td><td>常有</td><td>少见</td></tr><tr><td>恢复</td><td>发作后昏睡</td><td>平卧后迅速清醒</td></tr><tr><td>EEG</td><td>异常</td><td>正常</td></tr></table></div>'
    }[id];
  }
  Sh.mount({
    title: '癫痫图解',
    sub: '各型发作的脑电图和表现，新旧分类对照，按类型选药，6 条用药原则，癫痫持续状态的时间点与抢救阶梯',
    items: ITEMS, defaultId: 'absence', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); }, render: render, quiz: QUIZ,
    table: function () { return HTML('drugs'); }, tableName: '选药表'
  });
})();
