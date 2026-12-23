(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, esc = Sh.esc, W = window.Walker;
  var TYPES = {
    gtcs: { name: '全面性强直-阵挛发作（大发作）', old: '大发作', eeg: 'gtcs', drug: '丙戊酸钠（广谱首选）、左乙拉西坦、拉莫三嗪', avoid: '卡马西平可用于继发 GTCS，但会加重失神和肌阵挛',
      feat: ['意识丧失 + 双侧强直后紧跟阵挛，是它的主要特征（p308）', '强直期、阵挛期都可咬伤舌头，伴呼吸停止、血压升高、心率加快、瞳孔散大', '发作后期括约肌松弛可尿失禁；别强行约束，容易误伤'] },
    absence: { name: '典型失神发作（小发作）', old: '小发作', eeg: 'absence', drug: '丙戊酸、乙琥胺、氯硝西泮（新药：拉莫三嗪）', avoid: '卡马西平、苯巴比妥、苯妥英钠、氨己烯酸、加巴喷丁可能加重失神（表 17-5）',
      feat: ['儿童期起病；突然发生、迅速终止的意识丧失，每日数次至数百次', '没有先兆，也没有发作后意识模糊；过度换气易诱发', '不典型失神：起止较慢，2.0～2.5 Hz 不规则棘-慢波，预后较差'] },
    focal: { name: '局灶性发作（部分性发作）', old: '单纯 / 复杂部分性发作', eeg: 'focal', drug: '卡马西平、奥卡西平、左乙拉西坦、拉莫三嗪', avoid: '—', extra: '丙戊酸、苯妥英钠、苯巴比妥、托吡酯也可用（表 17-4）',
      feat: ['意识清楚 = 单纯部分性；意识受损 = 复杂部分性，最常见病灶是颞叶（25.12 仁济）', 'Todd 麻痹：发作严重时留下的短暂性肢体瘫痪', '病灶在对侧：右侧肢体抽动，放电在左半球'] },
    myoclonic: { name: '肌阵挛发作', old: '肌阵挛发作', eeg: 'myoclonic', drug: '丙戊酸、氯硝西泮、左乙拉西坦', avoid: '卡马西平、苯妥英钠、氨己烯酸、加巴喷丁、拉莫三嗪可能加重肌阵挛（表 17-5）',
      feat: ['快速、短暂、触电样肌肉收缩，常成簇，声、光刺激可诱发', '青少年肌阵挛癫痫：12～18 岁起病，多合并强直-阵挛和失神', '脑电图：多棘-慢波'] },
    west: { name: '癫痫性痉挛（West 综合征）', old: '婴儿痉挛症', eeg: 'hyps', drug: 'ACTH、泼尼松（p314）', avoid: '—', extra: '普通抗癫痫药效果差，所以选激素类',
      feat: ['出生后 1 年内起病，男孩多见（p311）', '三联征：癫痫性痉挛发作、高度失律、精神运动发育落后', '预后不良，部分演变为 Lennox-Gastaut 综合征'] }
  };
  var ITEMS = [{ id: 'types', name: '发作类型与新旧名称', short: '分类总览', group: '分类', cap: '新分类（ILAE 2017）与旧名称都要会：考题仍用旧名', tourMs: 12000 }]
    .concat(Object.keys(TYPES).map(function (k) { return { id: k, name: TYPES[k].name, short: TYPES[k].old, group: '发作类型', cap: '首选：' + TYPES[k].drug, tourMs: { gtcs: 17000, absence: 12000, focal: 18000, myoclonic: 10000, west: 10000 }[k] }; }))
    .concat([
      { id: 'drugs', name: '按发作类型选药', short: '选药总表', group: '治疗', cap: '局灶卡奥左，全面丙戊酸，失神乙琥丙，肌阵丙左氯；失神肌阵忌卡马', tourMs: 12000 },
      { id: 'principles', name: '抗癫痫药治疗 6 原则', short: '用药 6 原则', group: '治疗', cap: '首选药物而非外科（原题陷阱）；单药为主；缓慢减停', tourMs: 13000 },
      { id: 'se', name: '癫痫持续状态：新旧定义与抢救阶梯', short: '持续状态', group: '治疗', cap: 't₁ = 5 min 开始抢救，t₂ = 30 min 神经元损伤；首选苯二氮䓬类', tourMs: 18000 },
      { id: 'syncope', name: '癫痫发作 vs 晕厥', short: '癫痫 vs 晕厥', group: '鉴别', cap: '任何体位、抽搐、舌咬伤、尿失禁、发作后昏睡、EEG 异常 → 癫痫', tourMs: 13000 }
    ]);
  var QUIZ = [
    { q: '关于癫痫的治疗，不正确的是', o: ['首次发作者可以观察，暂不用药', '半年内发作两次以上者应用药', '39% 的患者有自发缓解倾向，故应用药', '70%–80% 患者经单药治疗可得到控制', '由于功能神经外科的进步，治疗癫痫首选外科治疗'], a: 4, why: '癫痫首选抗癫痫药物，药物难治性才考虑外科（2014 原题 → 25.12 重考）。', id: 'principles', src: '2014 / 25.12 原题' },
    { q: '儿童突然动作中断、凝视数秒，EEG 双侧对称 3 Hz 棘-慢波，首选', o: ['卡马西平', '苯妥英钠', '乙琥胺或丙戊酸钠', '苯巴比妥', '奥卡西平'], a: 2, why: '典型失神发作首选乙琥胺或丙戊酸钠；卡马西平、苯妥英钠可加重失神（25.12 仁济多道）。', id: 'absence', src: '25.12 仁济' },
    { q: '伴意识障碍和自动症（咀嚼、摸索）的发作，最常见病灶部位是', o: ['额叶', '颞叶', '顶叶', '枕叶', '小脑'], a: 1, id: 'focal', why: '复杂部分性发作（局灶性知觉受损发作）最常见于颞叶（25.12 仁济）。', src: '25.12 仁济' },
    { q: '癫痫持续状态急诊一线首选', o: ['静脉推注地西泮', '口服卡马西平', '静脉滴注甘露醇', '肌注苯巴比妥后观察', '立即全麻'], a: 0, why: '发作开始 5 分钟后启动治疗，初始首选苯二氮䓬类：地西泮或劳拉西泮静脉注射，或咪达唑仑肌内注射；无效再用静脉二线药，仍无效用全身麻醉药（p318）。', id: 'se', src: '25.12 仁济' },
    { q: '全面惊厥性癫痫持续状态的新操作定义中，t₁ 和 t₂ 分别是', o: ['1 min，5 min', '5 min，30 min', '10 min，60 min', '30 min，60 min', '15 min，45 min'], a: 1, why: 't₁ = 5 min（应立即启动治疗），t₂ = 30 min（可能造成长期神经元损伤）；传统定义 ≥30 min（25.12 简答）。', id: 'se', src: '25.12 简答' },
    { q: '癫痫持续状态最常见的诱因是', o: ['睡眠不足', '饮酒', '不恰当地停用或减量抗癫痫药', '发热', '闪光刺激'], a: 2, why: '突然停药或漏服是最常见原因。', id: 'se' },
    { q: '婴儿点头拥抱样痉挛、智力倒退、EEG 高度失律，首选', o: ['卡马西平', 'ACTH 或泼尼松', '苯妥英钠', '乙琥胺', '外科手术'], a: 1, why: 'West 综合征（婴儿痉挛症）：痉挛发作、智力发育倒退、高度失律；教材：可选用 ACTH、泼尼松（p314）。', id: 'west' },
    { q: '育龄期女性癫痫患者应尽量避免', o: ['左乙拉西坦', '拉莫三嗪', '丙戊酸钠', '奥卡西平', '叶酸'], a: 2, why: '丙戊酸钠致畸（神经管畸形）风险高。', id: 'drugs' },
    { q: '异常运动从手指开始，沿腕部、前臂、肘、肩、口角、面部逐渐发展，意识清楚，称为', o: ['自动症', 'Jackson 发作', '旋转性发作', 'Todd 麻痹', '过度运动性发作'], a: 1, why: '异常放电沿皮质功能区传播 = Jackson 发作；发作后留下的短暂性肢体瘫痪才叫 Todd 麻痹（p309）。', id: 'focal' },
    { q: '女，19 岁，军训站立 1 小时后头晕、眼前发黑、大汗，随即倒地，面色苍白，约 10 秒后自行清醒，对答切题，无舌咬伤和尿失禁。最可能是', o: ['典型失神发作', '全面性强直-阵挛发作', '血管迷走性晕厥', '假性癫痫发作', '发作性睡病'], a: 2, why: '久站时发生、有晕厥前期症状、面色苍白、很快清醒且不糊涂 → 晕厥（表 3-7，p69）。', id: 'syncope' },
    { q: '惊厥性癫痫持续状态静脉用地西泮后仍未终止，下一步应给予', o: ['继续观察到 30 分钟', '静脉丙戊酸、左乙拉西坦或苯妥英等第二阶段药物', '口服卡马西平', '静脉滴注甘露醇', '等脑电图结果后再处理'], a: 1, why: '苯二氮䓬类无效 → 第二阶段药物，均为静脉给药；再无效为难治性，用全身麻醉药（p318）。', id: 'se' }
  ];
  /* ================= 小工具 ================= */
  var L = {}, seq = null, TAU = Math.PI * 2, D = Math.PI / 180;
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { return Sh.ease(cl(x)); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 34, s, { 'font-size': 18, class: 't-b' }); }
  function panel(g, x, y, w, h, t, c) { S('rect', { x: x, y: y, width: w, height: h, rx: 12, class: 'pc' }, g); if (t) T(g, x + 16, y + 26, t, { 'font-size': 15, class: 't-b', fill: c || 'var(--ink)' }); }
  function bullets(g, x, y, list, w, size, gap) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + (gap == null ? 5 : gap); }); return y; }
  function pulse(x) { return x < 0 ? 0 : x < 60 ? x / 60 : Math.max(0, 1 - (x - 60) / 200); }   // 一次抽动：60 ms 冲到顶，200 ms 回落
  function rnd(n) { var v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); }

  /* ================= 每型的时间表、脑电、体征 ================= */
  var CLON = (function () { var j = [], t = 5400, d = 300; while (t < 10800) { j.push(t); t += d; d *= 1.15; } return j; })();   // 阵挛越来越慢
  var MYO = [2000, 2620, 5200, 5760, 6320], WEST = [1000, 2300, 3600, 4900, 6200];
  function hit(list, c) { var m = 0; list.forEach(function (t) { m = Math.max(m, pulse(c - t)); }); return m; }
  var ACT = {
    gtcs: { cyc: 17000, tip: '强直 → 阵挛 → 昏睡，三期依次来', eeg: ['', '约 10 Hz 棘波样节律，越来越高', '慢波 + 间歇棘波，越来越疏', '脑电抑制（几乎拉平）'],
      st: [[0, 1200, '起始', '突然意识丧失、跌倒'], [1200, 5200, '强直期　10～20 秒', '全身持续收缩：尖叫、咬舌、眼上翻、颈背反张'], [5200, 11000, '阵挛期', '一张一弛地抽，频率渐慢；口吐白沫、发绀'], [11000, 17000, '发作后期', '松弛、尿失禁、昏睡；1～5 分钟恢复，头痛酸痛']] },
    absence: { cyc: 12000, tip: '说停就停，说好就好', eeg: ['', '双侧对称同步 3 Hz 棘-慢综合波', ''],
      st: [[0, 3000, '发作前', '正在写作业'], [3000, 9000, '发作　5～20 秒', '动作突然停止、发呆、呼之不应；笔掉落，一般不跌倒'], [9000, 12000, '发作后', '立即清醒，接着做原来的事；醒后不能回忆']] },
    focal: { cyc: 18000, tip: '从一点开始，看它往哪儿扩', eeg: ['只有左侧放电', '只有左侧（颞区）放电', '左右都放电了'],
      st: [[0, 7600, '意识清楚：Jackson 发作', '抽动从手指沿手臂爬到口角、面部'], [7600, 12800, '意识受损：自动症', '咂嘴、搓手、解衣扣，呼之不应；多起自颞叶'], [12800, 18000, '进展为双侧强直-阵挛', '放电扩散到双侧，旧称“部分性发作继发全面性发作”']] },
    myoclonic: { cyc: 10000, tip: '像被电了一下，杯子飞了', eeg: ['多棘-慢波，和每次抽动同步', '多棘-慢波，和每次抽动同步'],
      st: [[0, 4600, '突然一抽', '快速、短暂、触电样肌肉收缩'], [4600, 10000, '成簇再来', '常成簇发生，可遍及全身或只限某个肢体']] },
    west: { cyc: 10000, tip: '1 岁内的“点头、拥抱”', eeg: ['高度失律：高波幅、杂乱、左右不同步', '高度失律：高波幅、杂乱、左右不同步'],
      st: [[0, 7400, '成串痉挛', '点头、弯腰、上肢像拥抱一样收拢'], [7400, 10000, '间歇', '哭闹或疲倦，过一会儿又来一串']] }
  };
  function bg(ms, ch, k) { var s = ms / 1000; return (k || 1) * (5.5 * Math.sin(TAU * 9.3 * s + ch) * (.7 + .3 * Math.sin(TAU * .7 * s + ch)) + 2.4 * Math.sin(TAU * 15 * s + 2 * ch)); }
  function wave(id, ch, ms) {
    var A = ACT[id], c = ((ms % A.cyc) + A.cyc) % A.cyc, s = c / 1000, i, p;
    if (id === 'gtcs') {
      if (c < 1200) return bg(ms, ch);
      if (c < 5200) { var q = s - 1.2, v = Math.sin(TAU * (10 * q - .35 * q * q)); return (7 + 5.2 * q) * (v > 0 ? 1 : -1) * Math.pow(Math.abs(v), .6); }
      if (c < 11000) { for (i = CLON.length - 1; i >= 0; i--) if (c >= CLON[i]) { p = c - CLON[i]; return p < 130 ? -27 * Math.abs(Math.sin(p / 130 * Math.PI * 2)) : p < 420 ? 17 * Math.sin((p - 130) / 290 * Math.PI) : 2 * Math.sin(p / 60); } return 3 * Math.sin(TAU * 4 * s); }
      return (1.4 + 5 * cl((c - 13500) / 3500)) * Math.sin(TAU * 1.6 * s + ch * .4) + .8 * Math.sin(TAU * 7 * s);
    }
    if (id === 'absence') { if (c < 3000 || c > 9000) return bg(ms, ch); p = ((c - 3000) / 333.3) % 1; return p < .17 ? -28 * Math.sin(p / .17 * Math.PI) : 17 * Math.sin((p - .17) / .83 * Math.PI); }
    if (id === 'focal') {
      if (c > 12800 && c < 16800) { p = ((c - 12800) / (180 + (c - 12800) / 14)) % 1; return p < .3 ? -26 * Math.sin(p / .3 * Math.PI) : 14 * Math.sin((p - .3) / .7 * Math.PI); }
      if (c >= 16800) return bg(ms, ch, .4); if (ch) return bg(ms, ch);
      if (c > 700 && c < 7600) { p = ((c - 700) / 260) % 1; var a = 10 + 15 * cl((c - 700) / 4000); return p < .25 ? -a * Math.sin(p / .25 * Math.PI) : a * .35 * Math.sin((p - .25) / .75 * Math.PI); }
      if (c >= 7600) return 17 * Math.sin(TAU * 5 * s) + 6 * Math.sin(TAU * 10 * s + .6); return bg(ms, ch);
    }
    if (id === 'myoclonic') { for (i = MYO.length - 1; i >= 0; i--) { p = c - MYO[i] + 40; if (p >= 0 && p < 520) return p < 170 ? -26 * Math.abs(Math.sin(p / 170 * Math.PI * 4)) : 20 * Math.sin((p - 170) / 350 * Math.PI); } return bg(ms, ch, .8); }
    var u = ms / 1000 + ch * 3.7, k = Math.floor(u * 5.3), f = u * 5.3 - k, sp = rnd(k + ch * 91) > .56 ? -(14 + 14 * rnd(k + 7)) * Math.max(0, 1 - Math.abs(f - .5) * 5) : 0;
    return Math.max(-29, Math.min(29, 15 * Math.sin(TAU * 1.5 * u + 1.6 * Math.sin(TAU * .55 * u)) + 9 * Math.sin(TAU * 2.7 * u + ch * 2) + sp));
  }
  function eegPanel(g, id) {
    S('rect', { x: 504, y: 50, width: 436, height: 158, rx: 12, class: 'eegbg' }, g); T(g, 520, 74, '脑电图', { 'font-size': 13.5, fill: '#cfe0da', class: 't-b' });
    var cap = T(g, 926, 74, '', { 'font-size': 13.5, 'text-anchor': 'end', fill: '#ffd36b', class: 't-b' }), X0 = 566, WW = 360, KK = 12, P = [0, 1].map(function (ch) { T(g, 516, 118 + ch * 58, ch ? '右半球' : '左半球', { 'font-size': 12.5, fill: '#9fb3ad' }); return S('path', { class: 'eeg' }, g); });
    S('path', { d: 'M843,202 L926,202', stroke: '#9fb3ad', 'stroke-width': 1.5 }, g); T(g, 838, 205, '1 秒', { 'font-size': 11.5, 'text-anchor': 'end', fill: '#9fb3ad' });
    return function (t, si) {
      cap.textContent = ACT[id].eeg[si] || '';
      P.forEach(function (p, ch) { var d = ''; for (var x = 0; x <= WW; x += 1.5) d += (x ? ' ' : 'M') + (X0 + x) + ',' + (114 + ch * 58 + wave(id, ch, t - (WW - x) * KK)).toFixed(1); p.setAttribute('d', d); });
    };
  }
  /* ================= 发作类型页的共同框架 ================= */
  function rType(id) {
    var d = TYPES[id], A = ACT[id], g = L.root; title(d.name + '：' + A.tip);
    panel(g, 20, 50, 470, 330); var head = T(g, 36, 77, '', { 'font-size': 16.5, class: 't-b', fill: 'var(--acc)' });
    var scene = SCENE[id](g), eg = eegPanel(g, id);
    panel(g, 504, 218, 436, 162);
    var n = A.st.length, rh = n === 4 ? 37 : n === 3 ? 48 : 66, rows = A.st.map(function (s, i) {
      var y = 226 + i * rh, G = S('g', null, g), r = S('rect', { x: 510, y: y, width: 424, height: rh - 2, rx: 8, class: 'row' }, G), cy = y + rh / 2 - 1;
      var c = S('circle', { cx: 528, cy: cy, r: 10, class: 'stepc' }, G), nn = T(G, 528, cy + 4.5, String(i + 1), { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' });
      T(G, 546, n === 4 ? y + 15 : cy - 4, s[2], { 'font-size': 13.5, class: 't-b' }); T(G, 546, n === 4 ? y + 31 : cy + 15, s[3], { 'font-size': 12.5, class: 't-mut' });
      return { r: r, c: c, n: nn };
    });
    // 进度条
    var bars = A.st.map(function (s) { var x0 = 36 + s[0] / A.cyc * 438, w = (s[1] - s[0]) / A.cyc * 438; return S('rect', { x: x0 + 1, y: 360, width: w - 2, height: 8, rx: 4, class: 'pbar' }, g); }), mk = S('circle', { cy: 364, r: 6, class: 'pdot' }, g);
    // 抓手与用药
    panel(g, 20, 392, 520, 138, '抓手', 'var(--ink)'); bullets(g, 36, 442, d.feat, 492, 13.5, 3);
    panel(g, 552, 392, 388, 138, '用药', 'var(--ink)'); var y = Sh.block(g, 568, 442, '首选：' + d.drug, { size: 13.5, width: 360, attrs: { class: 't-b', fill: 'var(--ok)' } }) + 6;
    Sh.block(g, 568, y, (d.avoid === '—' ? d.extra || '' : (/加重/.test(d.avoid) ? '✕ ' : '') + d.avoid), { size: 13, width: 360, attrs: d.avoid === '—' ? { class: 't-mut' } : { fill: 'var(--lesion)' } });
    seq.tick = function (t) {
      var c = t % A.cyc, si = 0; A.st.forEach(function (s, i) { if (c >= s[0]) si = i; });
      if (si !== seq.si) { seq.si = si; head.textContent = A.st[si][2]; rows.forEach(function (r, i) { r.r.setAttribute('class', 'row' + (i === si ? ' on' : '')); r.c.setAttribute('style', i === si ? 'fill:var(--acc);stroke:var(--acc)' : ''); r.n.setAttribute('class', 't-b' + (i === si ? ' t-w' : '')); }); bars.forEach(function (b, i) { b.setAttribute('class', 'pbar' + (i === si ? ' on' : '')); }); }
      mk.setAttribute('cx', (36 + c / A.cyc * 438).toFixed(1)); eg(t, si); scene(c, si, t);
    };
  }
  function bubble(g, x, y, w, txt, flip) { var G = S('g', { opacity: 0 }, g); S('path', { d: 'M' + (x + 8) + ',' + y + ' h' + (w - 16) + ' q8,0 8,8 v14 q0,8 -8,8 h' + (flip ? -(w - 40) : -14) + ' l' + (flip ? 4 : -4) + ',12 l' + (flip ? -16 : -8) + ',-12 h' + (flip ? -8 : -(w - 42)) + ' q-8,0 -8,-8 v-14 q0,-8 8,-8 Z', class: 'bub' }, G); G.t = T(G, x + w / 2, y + 20, txt, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b' }); return G; }
  function tags(g, list) { var G = S('g', { opacity: 0 }, g); list.forEach(function (r) { if (r[3] != null) S('line', { x1: r[3], y1: r[4], x2: r[1] + (r[5] || 0), y2: r[2] + 5, class: 'lead' }, G); T(G, r[1], r[2], r[0], { 'font-size': 13, class: 't-b', 'text-anchor': 'middle' }); }); return G; }
  function face(man) {   // 发绀、白沫、闭眼
    var h = man.head, eye = h.querySelectorAll('circle')[1], cy = S('circle', { r: 18, fill: '#4664b8', opacity: 0 }, h), shut = S('path', { d: 'M4,-2 L13,-2', class: 'eyec', opacity: 0 }, h), up = S('circle', { cx: 9.5, cy: -4.4, r: 1.5, fill: '#222', opacity: 0 }, h), white = S('ellipse', { cx: 9, cy: -2, rx: 4.4, ry: 3.4, fill: '#fff', stroke: '#8a6a55', 'stroke-width': .6, opacity: 0 }, h);
    h.appendChild(up); var foam = S('g', { opacity: 0 }, h); [[16, 10, 3], [20, 12, 3.6], [18, 15, 3], [23, 15, 2.6], [14, 14, 2.4]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: q[2], fill: '#fff', stroke: '#b9c4c8', 'stroke-width': .6 }, foam); });
    var mouth = S('ellipse', { cx: 15, cy: 9, rx: 3, ry: 0, fill: '#5a1f1b' }, h); h.insertBefore(cy, h.childNodes[1]);
    return function (o) { cy.setAttribute('opacity', (o.cy || 0).toFixed(2)); foam.setAttribute('opacity', (o.foam || 0).toFixed(2)); var up1 = o.eye === 'up', sh = o.eye === 'shut'; eye.setAttribute('opacity', up1 || sh ? 0 : 1); shut.setAttribute('opacity', sh ? 1 : 0); up.setAttribute('opacity', up1 ? 1 : 0); white.setAttribute('opacity', up1 ? 1 : 0); mouth.setAttribute('ry', (o.mouth || 0).toFixed(1)); };
  }
  // 会倒下的人：f = 0 站立，1 平躺（头在左、面朝上）；返回 pose(f, P, arch)
  function faller(g, X, floor, s) {
    var w = S('g', null, g), man = W.side(w, 0, 0, s, { nose: 1 }), fc = face(man);
    return { man: man, face: fc, pose: function (f, P, arch) { w.setAttribute('transform', 'translate(' + X + ',' + (floor - (17 + (arch || 0)) * s * f).toFixed(1) + ') rotate(' + (-90 * f).toFixed(1) + ')'); man(P); } };
  }
  function lyingPose(c, cl0) {   // 全面强直-阵挛的姿势，c 为周期内毫秒
    var j = hit(cl0, c), st = { h: 0, k: 0, a: 0 };
    if (c < 1200) { var u = ease((c - 500) / 600); return { f: u, P: { lean: 2 + 4 * u, head: 0, F: { h: 3, k: 4, a: 0 }, B: { h: -3, k: 2, a: 0 }, aF: { s: 6 + 30 * u, e: 14 }, aB: { s: -4 + 20 * u, e: 14 } }, arch: 0 }; }
    if (c < 5200) { var k = ease((c - 1200) / 500), tr = .8 * Math.sin(c / 16), up = c < 2300 ? Math.sin(cl((c - 1200) / 1100) * Math.PI) : 0; return { f: 1, arch: 29 * k, P: { lean: -8 * k + tr * .4, head: -20 * k, F: { h: -13 * k + tr * .5, k: 0, a: 24 * k }, B: { h: -12 * k, k: 0, a: 24 * k }, aF: { s: 12 + 70 * up + tr, e: 6 + 30 * up }, aB: { s: 8 + 60 * up, e: 6 + 24 * up } } }; }
    if (c < 11000) return { f: 1, arch: 29 * (1 - ease((c - 5200) / 400)), P: { lean: 5 * j, head: 12 * j - 6, F: { h: 6 + 17 * j, k: 10 + 32 * j, a: 10 }, B: { h: 3 + 12 * j, k: 6 + 24 * j, a: 10 }, aF: { s: 22 + 26 * j, e: 26 + 62 * j }, aB: { s: 16 + 22 * j, e: 22 + 52 * j } }, j: j };
    var b = 1.4 * Math.sin(c / 420), q = ease((c - 11000) / 900); return { f: 1, arch: 0, P: { lean: b, head: -4, F: { h: 4, k: 6, a: 10 }, B: { h: 1, k: 3, a: 10 }, aF: { s: lerp(22, -7, q), e: lerp(26, 0, q) }, aB: { s: -8, e: 0 } } };
  }
  var SCENE = {
    gtcs: function (g) {
      S('line', { x1: 32, y1: 330, x2: 478, y2: 330, class: 'gnd' }, g); var wet = S('ellipse', { cx: 292, cy: 332, rx: 42, ry: 5, fill: '#d9c25a', opacity: 0 }, g);
      var F = faller(g, 408, 328, .76), cry = bubble(g, 92, 196, 96, '“啊——！”');
      var tg = [tags(g, [['突然意识丧失', 300, 160]]), tags(g, [['眼球上翻、咬舌、发绀', 126, 170, 152, 280, 0], ['颈背反张', 236, 214, 232, 292, 0], ['下肢猛烈伸直', 356, 214, 356, 296, 0]]), tags(g, [['口吐白沫', 112, 196, 146, 286, 0], ['一张一弛，间歇越来越长', 300, 170, 300, 262, 0]]), tags(g, [['昏睡，呼吸先恢复', 134, 214, 150, 286, 0], ['括约肌松弛 → 尿失禁', 312, 214, 296, 322, 0]])];
      return function (c, si) {
        var p = lyingPose(c, CLON); F.pose(p.f, p.P, p.arch); cry.setAttribute('opacity', c > 1250 && c < 2500 ? 1 : 0);
        F.face({ cy: c < 1600 ? 0 : c < 5200 ? .55 * cl((c - 1600) / 2200) : c < 11000 ? .5 : .5 * (1 - cl((c - 11000) / 2500)), foam: c < 5600 ? 0 : c < 12500 ? cl((c - 5600) / 1200) : 1 - cl((c - 12500) / 1500), eye: c < 700 ? '' : c < 11000 ? 'up' : 'shut', mouth: c > 1200 && c < 2400 ? 5 : p.j ? 2 * p.j : 0 });
        wet.setAttribute('opacity', (.75 * cl((c - 11600) / 900)).toFixed(2)); tg.forEach(function (o, i) { o.setAttribute('opacity', i === si && !(si === 1 && c < 2600) ? 1 : 0); });
      };
    },
    absence: function (g) {
      var gx = 128, gy = 340; S('line', { x1: 32, y1: gy, x2: 478, y2: gy, class: 'gnd' }, g);
      S('path', { d: 'M100,190 L102,270 L160,270 M102,270 L102,337 M158,270 L158,337', class: 'chair' }, g);
      var man = W.side(g, gx, gy, .76, { nose: 1 }); S('path', { d: 'M172,248 L300,248 M182,248 L182,337 M290,248 L290,337', class: 'desk' }, g);
      var pen = S('path', { d: 'M0,0 L10,-20', class: 'pen' }, g), ask = bubble(g, 176, 116, 110, '老师：小明？', true), ans = bubble(g, 176, 116, 110, '“……”', true);
      // 作业本
      S('rect', { x: 322, y: 100, width: 148, height: 176, rx: 6, class: 'note' }, g); T(g, 396, 296, '他的作业本', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
      var LN = [130, 156, 182, 208, 234, 260].map(function (y) { S('line', { x1: 334, y1: y + 6, x2: 458, y2: y + 6, stroke: '#cdd6da', 'stroke-width': 1 }, g); var d = 'M334,' + y; for (var x = 0; x <= 124; x += 4) d += ' L' + (334 + x) + ',' + (y - 5 * Math.abs(Math.sin(x * .9 + y)) + 3 * Math.sin(x * .37)).toFixed(1); var p = S('path', { d: d, class: 'ink' }, g), n = p.getTotalLength(); p.setAttribute('stroke-dasharray', n); return { p: p, n: n }; });
      var gap = T(g, 396, 200, '', { 'font-size': 14, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
      var sh = [108 * Math.sin(2 * D), 0];
      function ik(x, y) { var a = 54, b = 50, d = Math.min(a + b - .5, Math.hypot(x, y)), e = Math.acos((d * d - a * a - b * b) / (2 * a * b)); return { s: (Math.atan2(x, y) - Math.atan2(b * Math.sin(e), a + b * Math.cos(e))) / D, e: e / D }; }
      return function (c, si, t) {
        var on = si === 1, w = on ? 0 : 1, hx = 68 + w * 4 * Math.sin(t / 90), hy = 68 + w * 2 * Math.sin(t / 47);
        man({ lean: 6, head: on ? 2 : 16, F: { h: 86, k: 86, a: 0 }, B: { h: 82, k: 84, a: 0 }, aF: ik(hx, hy), aB: ik(52, 70) });
        var X = gx + (108 * Math.sin(6 * D) + hx) * .76, Y = gy - (94 + 108 * Math.cos(6 * D) - hy) * .76, q = cl((c - 3300) / 700);
        if (!on) pen.setAttribute('transform', 'translate(' + X.toFixed(1) + ',' + Y.toFixed(1) + ')'); else pen.setAttribute('transform', 'translate(' + (X + 104 * q).toFixed(1) + ',' + (Y + (336 - Y) * q * q).toFixed(1) + ') rotate(' + (62 * q).toFixed(0) + ')');
        ask.setAttribute('opacity', on && c > 4300 && c < 6000 ? 1 : 0); ans.setAttribute('opacity', on && c >= 6000 && c < 8800 ? 1 : 0);
        var wr = c < 3000 ? 3 * c / 3000 : c < 9000 ? 3 : 3 + 3 * (c - 9000) / 3000; LN.forEach(function (o, i) { o.p.setAttribute('stroke-dashoffset', (o.n * (1 - cl(wr - i))).toFixed(1)); });
        gap.textContent = on ? '停笔 ' + (5 + Math.floor((c - 3000) / 6000 * 10)) + ' 秒' : ''; gap.setAttribute('y', 222);
      };
    },
    focal: function (g) {
      S('line', { x1: 32, y1: 340, x2: 246, y2: 340, class: 'gnd' }, g); var man = W.front(g, 140, 340, .72);
      var mouth = S('ellipse', { cx: 0, cy: 10, rx: 5, ry: 1.2, fill: '#6b2a24' }, man.head), rings = [0, 1, 2, 3, 4, 5, 6].map(function () { return S('circle', { r: 9, class: 'ring', opacity: 0 }, g); });
      T(g, 60, 356, '右', { 'font-size': 12, class: 't-mut', 'text-anchor': 'middle' }); T(g, 220, 356, '左', { 'font-size': 12, class: 't-mut', 'text-anchor': 'middle' });
      var NM = ['手指', '腕', '前臂', '肘', '肩', '口角', '面'], nm = NM.map(function (s, i) { return T(g, [270, 312, 346, 386, 416, 448, 0][i], 104, s, { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', opacity: 0 }); }); nm[6].setAttribute('x', 474);
      var br = S('g', { transform: 'translate(366,204) scale(1.12)' }, g); S('path', { d: 'M-90,10 C-94,-50 -40,-78 10,-78 C60,-78 96,-46 92,0 C90,30 70,46 40,48 C20,64 -20,64 -40,50 C-70,46 -88,34 -90,10 Z', class: 'brain' }, br);
      S('path', { d: 'M-62,22 C-30,14 0,10 40,-6 M12,-77 C2,-50 -4,-24 -16,6 M-50,-40 C-38,-30 -40,-14 -52,-2 M44,-62 C38,-44 48,-26 66,-18 M30,14 C44,10 60,12 74,6', class: 'sul' }, br);
      var flash = S('path', { d: 'M-90,10 C-94,-50 -40,-78 10,-78 C60,-78 96,-46 92,0 C90,30 70,46 40,48 C20,64 -20,64 -40,50 C-70,46 -88,34 -90,10 Z', class: 'fire', opacity: 0 }, br), strip = S('path', { d: 'M2,-76 C-8,-50 -14,-26 -26,3', class: 'strip' }, br), burn = S('path', { d: 'M2,-76 C-8,-50 -14,-26 -26,3', class: 'burn' }, br), sl = burn.getTotalLength(), temp = S('path', { d: 'M-52,26 C-30,18 0,14 28,8 C36,26 26,44 6,52 C-14,58 -34,54 -44,46 C-52,42 -58,32 -52,26 Z', class: 'fire', opacity: 0 }, br);
      T(g, 366, 296, '左半球外侧面（前方在左）', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' }); var bl = T(g, 366, 318, '', { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
      var say = bubble(g, 176, 86, 82, '“……”');
      return function (c, si, t) {
        var P = { lean: 0, R: { fx: -17, lift: 0 }, L: { fx: 17, lift: 0 }, aR: { abd: 10, elb: 12 }, aL: { abd: 9, elb: 12 } }, k = -1, jj = pulse(t % 330);
        if (si === 0) { k = Math.min(6, Math.floor((c - 500) / 850)); if (k >= 0) { P.aR = { abd: 12 + (k > 2 ? 16 * jj : 0) + (k > 3 ? 8 : 0), elb: 14 + (k > 0 ? 34 : 14) * jj + (k > 1 ? 14 : 0) }; } }
        if (si === 1) { var r = Math.sin(t / 170); P.aR = { abd: 26, elb: 112 + 7 * r }; P.aL = { abd: 26, elb: 112 - 7 * r }; P.lean = 1.5 * Math.sin(t / 700); }
        if (si === 2 && c < 16800) { P.aR = { abd: 24 + 22 * jj, elb: 46 + 46 * jj }; P.aL = { abd: 24 + 22 * jj, elb: 46 + 46 * jj }; P.lean = 3 * jj; P.R = { fx: -20, lift: .16 * jj }; P.L = { fx: 20, lift: .1 * jj }; }
        man(P); mouth.setAttribute('ry', (si === 1 ? 1.4 + 2.6 * Math.abs(Math.sin(t / 150)) : si === 0 && k >= 5 ? 1.2 + 2.4 * jj : 1.2).toFixed(1)); mouth.setAttribute('cx', si === 0 && k >= 5 ? (-3 * jj).toFixed(1) : 0);
        var p = man.pts, q = [p.hR, [lerp(p.hR[0], p.eR[0], .28), lerp(p.hR[1], p.eR[1], .28)], [lerp(p.hR[0], p.eR[0], .6), lerp(p.hR[1], p.eR[1], .6)], p.eR, p.sR, [p.head[0] - 5, p.head[1] + 7], [p.head[0] - 7, p.head[1] - 2]];
        rings.forEach(function (o, i) { var on = si === 0 && i <= k; o.setAttribute('opacity', on ? (i === k ? 1 : .35) : 0); if (on) { o.setAttribute('cx', q[i][0].toFixed(1)); o.setAttribute('cy', q[i][1].toFixed(1)); o.setAttribute('r', (i === k ? 8 + 5 * jj : 7).toFixed(1)); } });
        nm.forEach(function (o, i) { o.setAttribute('opacity', si === 0 ? (i <= k ? 1 : .3) : 0); o.setAttribute('fill', i === k ? 'var(--lesion)' : 'var(--ink)'); });
        // 皮质运动区：手区在中段，向上到肩、向下到面
        var a = .5, b = .56; if (si === 0 && k >= 0) { a = lerp(.5, .3, cl(k / 4)); b = k >= 5 ? .97 : .58; } burn.setAttribute('stroke-dasharray', '0 ' + (sl * a).toFixed(1) + ' ' + (sl * (b - a)).toFixed(1) + ' ' + sl); burn.setAttribute('opacity', si === 0 && k >= 0 ? .55 + .45 * jj : 0);
        temp.setAttribute('opacity', si === 1 ? (.45 + .35 * Math.sin(t / 110)).toFixed(2) : 0); flash.setAttribute('opacity', si === 2 && c < 16800 ? (.2 + .5 * jj).toFixed(2) : 0); strip.setAttribute('opacity', si === 1 ? .35 : 1);
        bl.textContent = ['放电沿中央前回扩散', '颞叶放电最常见', '扩散到双侧大脑'][si]; say.setAttribute('opacity', si === 1 ? 1 : 0);
      };
    },
    myoclonic: function (g) {
      S('line', { x1: 32, y1: 340, x2: 478, y2: 340, class: 'gnd' }, g);
      S('rect', { x: 330, y: 92, width: 132, height: 96, rx: 6, class: 'win0' }, g); S('path', { d: 'M396,92 V188 M330,140 H462', stroke: 'var(--line)', 'stroke-width': 3 }, g); S('circle', { cx: 432, cy: 118, r: 15, fill: '#ffc94a' }, g); T(g, 396, 206, '青少年肌阵挛癫痫：晨起明显', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
      var man = W.front(g, 170, 340, .74), cup = S('g', null, g); S('path', { d: 'M-9,-12 L9,-12 L7,10 L-7,10 Z M9,-8 q9,2 0,11', class: 'cup' }, cup);
      var bits = S('g', { opacity: 0 }, g); [[330, 336, 20], [346, 334, -30], [360, 337, 70], [374, 335, 10]].forEach(function (q) { S('path', { d: 'M-6,0 L2,-8 L7,1 Z', class: 'cup', transform: 'translate(' + q[0] + ',' + q[1] + ') rotate(' + q[2] + ')' }, bits); });
      var z = [S('path', { class: 'zap' }, g), S('path', { class: 'zap' }, g)], t1 = tags(g, [['快、短、像触电', 62 + 34, 118]]), t2 = tags(g, [['声、光刺激可诱发', 396, 236], ['可以没有意识障碍', 396, 258]]); t2.setAttribute('opacity', 1);
      return function (c) {
        var j = hit(MYO, c); man({ lean: -4 * j, R: { fx: -17, lift: 0 }, L: { fx: 17, lift: .12 * j }, aR: { abd: 12 + 52 * j, elb: 16 + 46 * j }, aL: { abd: 16 + 44 * j, elb: -62 - 52 * j } });
        var p = man.pts, hx = p.hL[0], hy = p.hL[1]; if (c < 2040 || c > 9600) cup.setAttribute('transform', 'translate(' + (hx + 6).toFixed(1) + ',' + (hy - 10).toFixed(1) + ')'); else { var u = Math.min(1.02, (c - 2040) / 1000), x = 262 + 100 * u, y = Math.min(332, 200 - 210 * u + 340 * u * u); cup.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + (u * 400).toFixed(0) + ')'); }
        cup.setAttribute('opacity', c > 3060 && c < 9600 ? 0 : 1); bits.setAttribute('opacity', c > 3060 && c < 9600 ? 1 : 0);
        [[p.eR[0] - 22, p.eR[1] - 26, -1], [p.eL[0] + 14, p.eL[1] - 34, 1]].forEach(function (q, i) { z[i].setAttribute('d', 'M' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + ' l7,8 l-6,3 l9,11'); z[i].setAttribute('opacity', j > .25 ? 1 : 0); }); t1.setAttribute('opacity', 1);
      };
    },
    west: function (g) {
      S('rect', { x: 46, y: 104, width: 232, height: 240, rx: 26, class: 'mat' }, g); var B = S('g', { transform: 'translate(162,226) scale(1.16)' }, g);
      function limb(w) { return [S('path', { class: 'wl limbE', 'stroke-width': w + 2 }, B), S('path', { class: 'wl limbS', 'stroke-width': w }, B)]; }
      var lg = [limb(15), limb(15)], body = S('path', { class: 'suit' }, B), am = [limb(12), limb(12)], hd = S('g', null, B);
      S('ellipse', { cx: -31, cy: 2, rx: 5, ry: 7, class: 'headc' }, hd); S('ellipse', { cx: 31, cy: 2, rx: 5, ry: 7, class: 'headc' }, hd); S('ellipse', { cx: 0, cy: 0, rx: 31, ry: 29, class: 'headc' }, hd); S('path', { d: 'M-10,-28 q8,-9 14,-1 q-4,6 -14,1 M-24,-17 C-12,-27 12,-27 24,-17', fill: 'none', stroke: '#4a3238', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, hd);
      var ey = [S('circle', { cx: -11, cy: 3, r: 3, class: 'eyeo' }, hd), S('circle', { cx: 11, cy: 3, r: 3, class: 'eyeo' }, hd)], ec = [S('path', { d: 'M-15,1 L-7,4', class: 'eyec' }, hd), S('path', { d: 'M15,1 L7,4', class: 'eyec' }, hd)], mo = S('ellipse', { cx: 0, cy: 15, rx: 5, ry: 2, fill: '#8a3a32' }, hd);
      function dir(a) { return [Math.sin(a * D), Math.cos(a * D)]; }
      function put(l, d) { l[0].setAttribute('d', d); l[1].setAttribute('d', d); }
      var tg = tags(g, [['点头', 84, 132], ['弯腰、抱拢', 98, 330]]); [].slice.call(tg.querySelectorAll('text')).forEach(function (e) { e.setAttribute('fill', 'var(--lesion)'); });
      // 发育曲线
      S('rect', { x: 296, y: 96, width: 180, height: 176, rx: 8, class: 'note2' }, g); T(g, 308, 118, '精神运动发育', { 'font-size': 13, class: 't-b' }); S('path', { d: 'M316,132 V244 H466', class: 'ax0' }, g); T(g, 466, 260, '月龄', { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' }); T(g, 380, 260, '1 岁内起病', { 'font-size': 12, 'text-anchor': 'middle', class: 't-b', fill: 'var(--lesion)' });
      S('path', { d: 'M316,240 C350,214 400,170 462,140', class: 'dv ok' }, g); T(g, 452, 134, '正常', { 'font-size': 12, 'text-anchor': 'end', fill: 'var(--ok)', class: 't-b' }); S('path', { d: 'M316,240 C334,226 346,214 360,206 C376,206 410,220 462,226', class: 'dv no' }, g); T(g, 468, 203, '停滞、倒退', { 'font-size': 12, 'text-anchor': 'end', fill: 'var(--lesion)', class: 't-b' }); S('circle', { cx: 360, cy: 206, r: 4, fill: 'var(--lesion)' }, g);
      Sh.block(g, 296, 298, '三联征：痉挛发作 + 高度失律 + 发育落后', { size: 13.5, width: 180, attrs: { class: 't-b', fill: 'var(--acc)' } });
      return function (c, si, t) {
        var j = 0; WEST.forEach(function (w) { var x = c - w; if (x > 0) j = Math.max(j, x < 220 ? ease(x / 220) : x < 620 ? 1 : 1 - ease((x - 620) / 420)); }); if (c > 7400) j = 0;
        var op = j * (1 - j) * 4 * (c % 1300 < 1220 ? 1 : 0), nd = 16 * j, rest = 2 * Math.sin(t / 420) * (1 - j);
        hd.setAttribute('transform', 'translate(0,' + (-66 + nd).toFixed(1) + ') scale(1,' + (1 - .1 * j).toFixed(2) + ')'); body.setAttribute('d', 'M-20,' + (-36 + 7 * j) + ' C-28,' + (-8 + 4 * j) + ' -26,18 -17,30 L17,30 C26,18 28,' + (-8 + 4 * j) + ' 20,' + (-36 + 7 * j) + ' C10,' + (-41 + 7 * j) + ' -10,' + (-41 + 7 * j) + ' -20,' + (-36 + 7 * j) + ' Z');
        [-1, 1].forEach(function (s, i) {
          var sx = s * 20, sy = -28 + 7 * j, a = dir(lerp(82, 40, j) + rest), b = dir(lerp(150, -72, j) + rest * 2), e = [sx + s * a[0] * 24, sy + a[1] * 24], h = [e[0] + s * b[0] * 22, e[1] + b[1] * 22]; put(am[i], 'M' + sx + ',' + sy.toFixed(1) + ' L' + e[0].toFixed(1) + ',' + e[1].toFixed(1) + ' L' + h[0].toFixed(1) + ',' + h[1].toFixed(1));
          var c1 = dir(lerp(34, 74, j) - rest), d1 = dir(lerp(8, -22, j)), kx = s * 11 + s * c1[0] * 27, ky = 26 + c1[1] * 27, fx = kx + s * d1[0] * 27, fy = ky + d1[1] * 27; put(lg[i], 'M' + s * 11 + ',26 L' + kx.toFixed(1) + ',' + ky.toFixed(1) + ' L' + fx.toFixed(1) + ',' + fy.toFixed(1));
        });
        var cry = c > 7400 || j > .3; ey.forEach(function (o) { o.setAttribute('opacity', cry ? 0 : 1); }); ec.forEach(function (o) { o.setAttribute('opacity', cry ? 1 : 0); }); mo.setAttribute('ry', (c > 7400 ? 4 + 2 * Math.sin(t / 130) : 2 + 2 * j).toFixed(1)); tg.setAttribute('opacity', j > .4 ? 1 : 0);
      };
    }
  };
  function render(id) {
    L.root.innerHTML = ''; seq = { id: id };
    if (TYPES[id]) rType(id); else ({ types: rTypes, drugs: rDrugs, principles: rPrin, se: rSE, syncope: rSync })[id]();
    return { html: HTML(id), cap: Sh.item(id).cap };
  }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }

  /* ================= 分类总览 ================= */
  function topBrain(g, x, y, s) {   // 俯视大脑（前方在上）
    var G = S('g', { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, g), d = 'M0,-58 C-34,-64 -50,-30 -50,4 C-50,38 -30,60 0,56 C30,60 50,38 50,4 C50,-30 34,-64 0,-58 Z';
    S('path', { d: d, class: 'brain' }, G); S('path', { d: 'M0,-56 V54 M-44,-16 C-32,-22 -24,-10 -12,-16 M-46,14 C-34,8 -26,20 -10,14 M-36,40 C-28,30 -20,38 -10,34 M44,-16 C32,-22 24,-10 12,-16 M46,14 C34,8 26,20 10,14 M36,40 C28,30 20,38 10,34', class: 'sul' }, G);
    return { g: G, all: S('path', { d: d, class: 'fire', opacity: 0 }, G), spot: S('circle', { cx: -24, cy: -4, r: 0, class: 'fire' }, G) };
  }
  function rTypes() {
    var g = L.root; title('先问两件事：从哪儿开始放电？意识还清楚吗？');
    var C = [
      { t: '局灶性起源', s: '一侧半球的一点开始', c: 'var(--stt)', r: [['意识清楚', '单纯部分性发作', 'Jackson 发作、感觉异常、上腹不适等'], ['意识受损', '复杂部分性发作', '自动症；最常见起自颞叶'], ['进展为双侧强直-阵挛', '部分性发作继发全面性发作', '从局部扩展到双侧']] },
      { t: '全面性起源', s: '双侧半球同时放电', c: 'var(--acc)', r: [['强直-阵挛（运动性）', '大发作', '强直期 → 阵挛期 → 发作后期'], ['典型失神（非运动性）', '小发作', '5～20 秒，3 Hz 棘-慢波'], ['肌阵挛、失张力、强直、阵挛', '名称不变', '肌阵挛：多棘-慢波'], ['癫痫性痉挛', '婴儿痉挛症（West）', '点头拥抱 + 高度失律']] },
      { t: '起源不明', s: '没看到开头，暂时归这类', c: '#8a6fd1', r: [['运动性', '不能分类', '强直-阵挛、癫痫性痉挛'], ['非运动性', '不能分类', '行为中止']] }
    ];
    var br = C.map(function (c, i) {
      var x = 20 + i * 310; panel(g, x, 50, 300, 480); T(g, x + 132, 86, c.t, { 'font-size': 18, class: 't-b', fill: c.c }); T(g, x + 132, 110, c.s, { 'font-size': 13, class: 't-mut' });
      var b = topBrain(g, x + 66, 116, .92); if (i === 2) T(g, x + 66, 126, '?', { 'font-size': 30, 'text-anchor': 'middle', class: 't-b', fill: c.c });
      c.r.forEach(function (r, k) { var y = 190 + k * 84; S('rect', { x: x + 12, y: y, width: 276, height: 76, rx: 9, class: 'row on0' }, g); T(g, x + 24, y + 23, r[0], { 'font-size': 14.5, class: 't-b' }); T(g, x + 24, y + 44, '旧称：' + r[1], { 'font-size': 13, fill: 'var(--acc)' }); T(g, x + 24, y + 64, r[2], { 'font-size': 12.5, class: 't-mut' }); });
      return b;
    });
    Sh.block(g, 656, 384, '脑电图是诊断和分型最重要的检查；头颅 CT、MRI 用来找病因，不用来判断是不是癫痫。', { size: 13.5, width: 262 }); Sh.block(g, 656, 462, '考题仍常用旧名：大发作、小发作、单纯与复杂部分性发作都要对得上新名。', { size: 13.5, width: 262, attrs: { fill: 'var(--acc)', class: 't-b' } });
    seq.tick = function (t) { var c = t % 5200, j = pulse(t % 330); br[0].spot.setAttribute('r', (6 + 20 * cl((c - 400) / 2600) + 3 * j).toFixed(1)); br[0].spot.setAttribute('opacity', (.45 + .4 * j).toFixed(2)); br[0].all.setAttribute('opacity', c > 3800 ? (.2 + .45 * j).toFixed(2) : 0); br[1].all.setAttribute('opacity', c > 700 && c < 4600 ? (.2 + .5 * j).toFixed(2) : 0); };
  }

  /* ================= 持续状态 ================= */
  function rSE() {
    var g = L.root; title('癫痫持续状态：5 分钟就动手，不要等 30 分钟');
    var X0 = 196, PX = 12.1; function x(m) { return X0 + m * PX; }
    panel(g, 20, 50, 920, 346);
    S('rect', { x: x(5), y: 78, width: x(30) - x(5), height: 14, fill: 'var(--org)', 'fill-opacity': .3 }, g); S('rect', { x: x(30), y: 78, width: x(60) - x(30), height: 14, fill: 'var(--lesion)', 'fill-opacity': .35 }, g); S('rect', { x: x(0), y: 78, width: x(5) - x(0), height: 14, fill: 'var(--ok)', 'fill-opacity': .3 }, g);
    S('line', { x1: x(0), y1: 92, x2: x(60), y2: 92, class: 'axis' }, g); [0, 5, 10, 20, 30, 40, 60].forEach(function (m) { S('line', { x1: x(m), y1: 88, x2: x(m), y2: 97, class: 'axis' }, g); T(g, x(m), 113, m + (m === 60 ? ' 分钟' : ''), { 'font-size': 12.5, 'text-anchor': m === 60 ? 'end' : 'middle', class: 't-mut' }); });
    T(g, x(5) + 4, 72, 't₁ = 5 分钟：开始治疗', { 'font-size': 13.5, class: 't-b', fill: 'var(--org)' }); T(g, x(30) + 4, 72, 't₂ = 30 分钟：可能留下长期损伤', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' });
    S('path', { d: 'M' + x(5) + ',62 V97 M' + x(30) + ',62 V97', stroke: 'var(--ink)', 'stroke-width': 1.6 }, g); T(g, 36, 92, '发作持续时间', { 'font-size': 13, class: 't-b' });
    var S4 = [
      [0, 10, 'var(--ok)', '一般处理', '一开始就做', '保持气道、吸氧、监护；开放静脉；查血糖、电解质、血药浓度，找病因'],
      [5, 20, 'var(--stt)', '第一阶段', '苯二氮䓬类', '地西泮或劳拉西泮静脉注射，或咪达唑仑肌内注射；注意呼吸抑制'],
      [20, 40, 'var(--cn)', '第二阶段', '静脉二线药', '丙戊酸、左乙拉西坦、苯巴比妥、苯妥英、磷苯妥英，选一种静脉给'],
      [40, 60, 'var(--mot)', '第三阶段', '难治性：全身麻醉', '咪达唑仑、丙泊酚、戊巴比妥、硫喷妥；气管插管，进重症监护']
    ];
    var rows = S4.map(function (s, i) {
      var y = 124 + i * 66, G = S('g', { opacity: .3 }, g); S('rect', { x: 30, y: y, width: 900, height: 60, rx: 9, class: 'row on0' }, G); T(G, 44, y + 25, s[3], { 'font-size': 15, class: 't-b', fill: s[2] }); T(G, 44, y + 46, s[4], { 'font-size': 13, class: 't-b' });
      S('rect', { x: x(s[0]), y: y + 9, width: x(s[1]) - x(s[0]), height: 14, rx: 7, fill: s[2] }, G); T(G, Math.min(x(s[0]), 420), y + 46, s[5], { 'font-size': 13.5 }); return G;
    });
    var now = S('line', { y1: 58, y2: 388, class: 'now' }, g), nl = T(g, 0, 392, '', { 'font-size': 12.5, class: 't-b halo', fill: 'var(--acc)' });
    panel(g, 20, 406, 452, 124, '定义要写两个', 'var(--acc)'); bullets(g, 36, 456, ['传统：单次发作超过 30 分钟，或频繁发作、间期意识不清', '2015 年：t₁ 该开始治疗，t₂ 可能造成长期不良后果'], 426, 13, 4); T(g, 36, 520, '院前：咪达唑仑鼻腔或口腔黏膜给药，地西泮直肠给药', { 'font-size': 13, class: 't-mut' });
    panel(g, 484, 406, 456, 124); [['类型', 't₁', 't₂'], ['强直-阵挛', '5 分钟', '30 分钟'], ['局灶性，伴意识受损', '10 分钟', '超过 60 分钟'], ['失神', '10～15 分钟', '尚不明确']].forEach(function (r, i) { var y = 429 + i * 24; T(g, 500, y, r[0], { 'font-size': 13.5, class: i ? '' : 't-b' }); T(g, 690, y, r[1], { 'font-size': 13.5, class: 't-b', fill: i ? 'var(--org)' : null }); T(g, 812, y, r[2], { 'font-size': 13.5, class: 't-b', fill: i ? 'var(--lesion)' : null }); }); T(g, 500, 522, '分段时间按常用指南，教材只写先后次序（p318）', { 'font-size': 12, class: 't-mut' });
    seq.tick = function (t) { var m = Math.min(60, (t % 18000) / 15000 * 60), xx = x(m); now.setAttribute('x1', xx); now.setAttribute('x2', xx); nl.textContent = Math.floor(m) + ' 分'; nl.setAttribute('x', Math.min(xx + 4, 900)); rows.forEach(function (r, i) { r.setAttribute('opacity', m >= S4[i][0] ? 1 : .3); }); };
  }

  /* ================= 癫痫发作 vs 晕厥 ================= */
  function rSync() {
    var g = L.root; title('都会突然倒地：看脸色、看多久醒、看醒后糊不糊涂');
    panel(g, 20, 50, 455, 206); panel(g, 485, 50, 455, 206); T(g, 36, 76, '癫痫发作（强直-阵挛）', { 'font-size': 15.5, class: 't-b', fill: 'var(--acc)' }); T(g, 501, 76, '晕厥（全脑血流不足）', { 'font-size': 15.5, class: 't-b', fill: 'var(--stt)' });
    S('line', { x1: 32, y1: 244, x2: 464, y2: 244, class: 'gnd' }, g); S('line', { x1: 497, y1: 244, x2: 928, y2: 244, class: 'gnd' }, g);
    var A = faller(g, 390, 242, .5), B = faller(g, 830, 242, .5), pale = S('circle', { r: 18.6, fill: '#eef3f5', opacity: 0 }, B.man.head); B.man.head.insertBefore(pale, B.man.head.childNodes[1]);
    var sweat = S('path', { d: 'M22,-14 q3,6 0,9 M27,-4 q3,6 0,9', fill: 'none', stroke: '#4aa3df', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0 }, B.man.head);
    var la = T(g, 462, 76, '', { 'font-size': 13.5, 'text-anchor': 'end', class: 't-b' }), lb = T(g, 926, 76, '', { 'font-size': 13.5, 'text-anchor': 'end', class: 't-b' }), na = T(g, 36, 102, '', { 'font-size': 13, class: 't-mut' }), nb = T(g, 501, 102, '', { 'font-size': 13, class: 't-mut' });
    var R = [['先兆', '视、味、听、感觉异常，或没有', '头晕、视物模糊、大汗、恶心、心悸，或没有'], ['和体位', '无关，睡着也会发', '多在站立时'], ['面色', '青紫或正常', '苍白'], ['肢体抽搐', '常见', '无或少见'], ['尿失禁、舌咬伤', '常见', '无或少见'], ['发作后头痛、意识模糊', '常见', '无或少见'], ['神经定位体征 / 心血管异常', '可有 / 无', '无 / 常有'], ['间歇期脑电图', '异常', '多正常']];
    S('rect', { x: 20, y: 264, width: 920, height: 268, rx: 12, class: 'pc' }, g); R.forEach(function (r, i) { var y = 286 + i * 31.5; if (i % 2) S('rect', { x: 24, y: y - 20, width: 912, height: 31, rx: 6, class: 'zebra' }, g); T(g, 36, y, r[0], { 'font-size': 13.5, class: 't-b' }); T(g, 250, y, r[1], { 'font-size': 13.5, fill: 'var(--acc)' }); T(g, 540, y, r[2], { 'font-size': 13.5, fill: 'var(--stt)' }); });
    seq.tick = function (t) {
      var c = t % 13000, m = c < 1200 ? c : c < 3400 ? 1200 + (c - 1200) * 1.6 : c < 8000 ? 5200 + (c - 3400) * 1.26 : 11000 + (c - 8000) * 1.1, p = lyingPose(m, CLON); A.pose(p.f, p.P, p.arch); A.face({ cy: m < 1600 ? 0 : m < 11000 ? .5 : .5 * (1 - cl((m - 11000) / 2500)), foam: m < 5600 ? 0 : m < 12500 ? 1 : 0, eye: m < 700 ? '' : m < 11000 ? 'up' : 'shut' });
      la.textContent = m < 1200 ? '' : m < 5200 ? '强直' : m < 11000 ? '阵挛' : '昏睡、糊涂'; na.textContent = m < 1200 ? '突然倒下' : m < 11000 ? '面色青紫，咬舌、尿失禁' : '几分钟后才慢慢清醒，头痛、酸痛';
      var f, P, z = 0; if (c < 3000) { var sw = Math.sin(c / 260) * cl(c / 1500); P = { lean: 2 + 3 * sw, head: 6 * cl(c / 2000), F: { h: 3, k: 5, a: 0 }, B: { h: -3, k: 3, a: 0 }, aF: { s: 6 + 34 * cl((c - 800) / 900), e: 10 + 96 * cl((c - 800) / 900) }, aB: { s: -4, e: 8 } }; f = 0; z = cl(c / 2200); }
      else if (c < 4000) { var u = ease((c - 3000) / 1000), kn = Math.sin(u * Math.PI); P = { lean: 6 * (1 - u), head: 14 * (1 - u), F: { h: 6 + 34 * kn, k: 8 + 66 * kn, a: 8 * u }, B: { h: 2 + 24 * kn, k: 4 + 52 * kn, a: 8 * u }, aF: { s: lerp(30, -7, u), e: lerp(60, 0, u) }, aB: { s: -8 * u, e: 0 } }; f = u * u; z = 1; }
      else if (c < 7000) { P = { lean: 0, head: -4, F: { h: 4, k: 6, a: 8 }, B: { h: 1, k: 3, a: 8 }, aF: { s: -7, e: 0 }, aB: { s: -8, e: 0 } }; f = 1; z = 1 - .3 * cl((c - 5200) / 1800); }
      else { var q = ease((c - 7000) / 1500), k2 = Math.sin(q * Math.PI); P = { lean: 14 * k2, head: 0, F: { h: 4 + 26 * k2, k: 6 + 50 * k2, a: 8 * (1 - q) }, B: { h: 1 + 16 * k2, k: 3 + 36 * k2, a: 8 * (1 - q) }, aF: { s: lerp(-7, 4, q) + 30 * k2, e: 20 * k2 + 6 }, aB: { s: lerp(-8, -4, q), e: 6 } }; f = 1 - q; z = .7 * (1 - cl((c - 8000) / 2500)); }
      B.pose(f, P, 0); B.face({ eye: c > 3300 && c < 6400 ? 'shut' : '' }); pale.setAttribute('opacity', (.72 * z).toFixed(2)); sweat.setAttribute('opacity', c > 700 && c < 3000 ? 1 : 0);
      lb.textContent = c < 3000 ? '晕厥前期' : c < 6400 ? '晕厥期' : '恢复期'; nb.textContent = c < 3000 ? '站着时头晕、眼前发黑、出汗、面色苍白' : c < 6400 ? '意识丧失、血压下降，很少抽搐' : '平躺后很快清醒，不糊涂';
    };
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
  function HTML(id) {
    if (TYPES[id]) { var d = TYPES[id], A = ACT[id]; return '<h2>' + esc(d.name) + '</h2><p class="en">旧称：' + esc(d.old) + '</p><div class="tw"><table><tr><th>阶段</th><th>表现</th><th>脑电图</th></tr>' + A.st.map(function (s, i) { return '<tr><td><b>' + esc(s[2]) + '</b></td><td>' + esc(s[3]) + '</td><td>' + esc(A.eeg[i] || '—') + '</td></tr>'; }).join('') + '</table></div><ul>' + d.feat.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><div class="box tip"><b class="t">首选</b>' + esc(d.drug) + (d.extra ? '<br>' + esc(d.extra) : '') + '</div>' + (d.avoid !== '—' ? '<div class="box warn"><b class="t">注意</b>' + esc(d.avoid) + '</div>' : ''); }
    return {
      types: '<h2>发作类型：新旧名称</h2><div class="tw"><table><tr><th>新分类</th><th>旧分类</th><th>题眼</th></tr><tr><td>局灶性知觉保留</td><td>单纯部分性</td><td>意识清楚</td></tr><tr><td>局灶性知觉受损</td><td>复杂部分性</td><td>意识障碍 + 自动症，颞叶</td></tr><tr><td>全面强直-阵挛</td><td>大发作</td><td>强直 → 阵挛 → 昏睡</td></tr><tr><td>典型失神</td><td>小发作</td><td>3 Hz 棘-慢波</td></tr><tr><td>肌阵挛</td><td>肌阵挛</td><td>JME 晨起</td></tr><tr><td>癫痫性痉挛</td><td>婴儿痉挛症</td><td>高度失律</td></tr></table></div>',
      drugs: '<h2>按发作类型选药</h2><p class="en">局灶卡奥左，全面丙戊酸，失神乙琥丙，肌阵丙左氯</p><div class="tw"><table><tr><th>类型</th><th>首选</th><th>避免</th></tr><tr><td>局灶性</td><td>卡马西平、奥卡西平、左乙拉西坦、拉莫三嗪</td><td>—</td></tr><tr><td>全面强直-阵挛</td><td>丙戊酸钠、左乙拉西坦、拉莫三嗪</td><td>—</td></tr><tr><td>失神</td><td>丙戊酸、乙琥胺、氯硝西泮；拉莫三嗪</td><td>卡马西平、苯巴比妥、苯妥英钠、氨己烯酸、加巴喷丁</td></tr><tr><td>肌阵挛</td><td>丙戊酸、氯硝西泮；左乙拉西坦</td><td>卡马西平、苯妥英钠、氨己烯酸、加巴喷丁、拉莫三嗪</td></tr><tr><td>育龄女性</td><td>左乙拉西坦、拉莫三嗪</td><td>丙戊酸钠（致畸）</td></tr></table></div><p>依据表 17-4（按发作类型选药）和表 17-5（可能加重发作的药物），p314。</p>',
      principles: '<h2>抗癫痫药治疗 6 原则</h2><ol><li>诊断一旦明确即开始治疗（良性癫痫综合征除外）；发作稀少者可酌情</li><li>首选药物，不首选外科（原题错误项）</li><li>按发作类型选药（表 17-4），选错可加重（表 17-5）</li><li>单药为主；第二种单药失败 → 药物难治性 → 联合用药</li><li>增药可适当快，减药一定要慢；持续无发作 2 年以上可考虑减停，3～6 个月复查长程脑电图</li><li>监测不良反应与血药浓度</li></ol><p>第 9 版教材 p313～316。</p>',
      se: '<h2>癫痫持续状态</h2><p class="en">25.12 简答 10 分：新旧定义一起写</p><ul><li><b>传统定义</b>：单次发作超过 30 分钟，或短时间内频繁发作且发作间期意识不清</li><li><b>2015 年新定义</b>：t₁ 是应启动治疗的时间点，t₂ 是可能造成长期不良后果的时间点。强直-阵挛 5 分钟、30 分钟；局灶伴意识受损 10 分钟、超过 60 分钟；失神 10～15 分钟、尚不明确</li><li>总原则：尽快终止临床发作和电发作；找病因；维持呼吸循环和水电解质</li><li>一线（发作 5 min 启动）：苯二氮䓬类——地西泮或劳拉西泮静注，或咪达唑仑肌注；二线（均静脉）：丙戊酸、左乙拉西坦、苯巴比妥、苯妥英或磷苯妥英；三线（难治性）：全身麻醉药咪达唑仑、丙泊酚、戊巴比妥、硫喷妥</li><li>最常见诱因：突然停药或减量</li></ul>',
      syncope: '<h2>癫痫发作 vs 晕厥</h2><div class="tw"><table><tr><th>表 3-7（p69–70）</th><th>癫痫发作</th><th>晕厥</th></tr><tr><td>先兆</td><td>视觉、味觉、听觉、感觉异常，或无</td><td>头晕、视物模糊、大汗、恶心呕吐、心悸，或无</td></tr><tr><td>与体位的关系</td><td>无关</td><td>通常在站立时</td></tr><tr><td>皮肤颜色</td><td>青紫或正常</td><td>苍白</td></tr><tr><td>肢体抽搐</td><td>常见</td><td>无或少见</td></tr><tr><td>尿失禁或舌咬伤</td><td>常见</td><td>无或少见</td></tr><tr><td>发作后头痛或意识模糊</td><td>常见</td><td>无或少见</td></tr><tr><td>神经系统定位体征</td><td>可有</td><td>无</td></tr><tr><td>心血管系统异常</td><td>无</td><td>常有</td></tr><tr><td>发作间期脑电图</td><td>异常</td><td>多正常</td></tr></table></div><p>晕厥三期（p68–69）：晕厥前期（乏力、头晕、面色苍白、大汗、视物不清）→ 晕厥期（意识丧失、血压下降）→ 恢复期（很快恢复，可留头晕、乏力）。</p>'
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
