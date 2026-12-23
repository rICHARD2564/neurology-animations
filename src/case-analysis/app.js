(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var COL = { l: 'var(--lesion)', n: 'var(--stt)', x: 'var(--ok)' };
  var NUM = '①②③④⑤⑥⑦⑧';
  function tw(s) { var n = 0; for (var i = 0; i < s.length; i++) n += /[\x00-\xff]/.test(s[i]) ? 0.56 : 1; return n; }

  /* ========== 病例 ========== */
  var C = [
    {
      id: 'wallenberg', name: '真题 1：右侧延髓背外侧综合征 + 溶栓', short: '真题1 Wallenberg', group: '近年真题',
      cap: '眩晕 + 疑核 + 同侧共济失调 + 同侧 Horner + 交叉性痛温觉障碍 → 右侧延髓背外侧；4.5 h 内 rt-PA，写适应证 5 条和主要禁忌',
      title: '真题 1｜右侧延髓背外侧综合征 + 静脉溶栓', src: '2025-12-31 本部主卷（2024-01 同题）',
      stem: '老年女性，有[n0:高血压、糖尿病病史，冠心病支架植入术后]。[n1:晨起刷牙时突然]出现[l0:眩晕、恶心呕吐]，[l1:饮水呛咳、吞咽困难、声音嘶哑]。查体：[n2:神志清]，[l3:右侧眼裂变小、瞳孔缩小]，[l4:右侧面部及左侧肢体痛温觉减退]，[l2:右侧指鼻试验不准，站立时向右侧倾倒]，[l5:四肢肌力正常]。',
      qs: ['① 定位、定性诊断及依据（9 分）', '② 首要治疗措施（3 分）及其适应证（8 分）'],
      loc: { h: '一、定位：', a: '右侧延髓背外侧（右小脑后下动脉或椎动脉）', b: [['眩晕、恶心呕吐', '前庭神经核'], ['饮水呛咳、吞咽困难、声嘶', '疑核（Ⅸ、Ⅹ）'], ['右侧指鼻不准、向右倾倒', '右侧绳状体（同侧共济失调）'], ['右侧眼裂小、瞳孔小', '下行交感纤维（Horner 征）'], ['右面 + 左身痛温觉减退', '三叉神经脊束核 + 脊髓丘脑束'], ['四肢肌力正常', '锥体未受累（不是延髓内侧）']] },
      nat: { h: '二、定性：', a: '急性缺血性脑卒中（脑血栓形成）', b: [['高血压、糖尿病、冠心病', '动脉粥样硬化危险因素'], ['晨起安静时突然起病', '血栓形成的起病方式'], ['神志清，无剧烈头痛', '无明显颅内压增高']] },
      tx: { h: '三、首要治疗与适应证', items: ['首要：急诊 CT 排除出血后，4.5 h 内 rt-PA 静脉溶栓（6 h 内可用尿激酶）', '适应证：①年龄 ≥18 岁 ②发病 4.5 h 内 ③有缺血性卒中导致的神经功能缺损', '④CT 已排除颅内出血 ⑤知情同意；禁忌：血压 ≥180/100、出血史等'] },
      draw: dMedulla
    },
    {
      id: 'mca', name: '真题 2：左侧大脑中动脉皮层支梗死', short: '真题2 MCA 皮层支', group: '近年真题',
      cap: '失语 + 右侧面舌瘫 + 上肢重于下肢，感觉正常 → 左侧大脑中动脉皮层支；已过 24 h，不溶栓，抗血小板 + 他汀',
      title: '真题 2｜左侧大脑中动脉皮层支急性脑梗死', src: '2025-12-31 仁济卷（印刷原题）',
      stem: '患者，男，[n0:65 岁]，入院前 24 小时[n1:看电视时出现右手无力]，1 小时后[l0:说话不流利]，自服速效救心丸后上床休息，[n2:次日晨起后症状加重]，右上肢不能活动，说不出话，送医院急诊，[n3:CT 未见异常]，收入院。查体：[n3:神志清]，[l0:不能说话]，[l1:不能按医生指令闭眼张口]等，[l5:瞳孔等大等圆，眼球运动正常]，[l2:口角向左歪斜，伸舌右偏]，[l3:右上肢肌力 0 级，右下肢 4 级]，[l4:右侧肢体肌张力增高，右侧 Babinski 征阳性]，左侧肢体肌力、肌张力正常，[l5:全身感觉正常]。',
      qs: ['① 定位诊断及其依据（5 分）', '② 定性诊断及其依据（5 分）', '③ 治疗原则（10 分）'],
      loc: { h: '一、定位：', a: '左侧大脑中动脉皮层支（上干）供血区：左额叶外侧面及中央前回', b: [['说话不流利、不能说话', '左额下回后部（Broca 区）'], ['不能按指令闭眼张口', '理解受累（优势半球语言区）'], ['口角左歪、伸舌右偏', '右侧中枢性面舌瘫'], ['右上肢 0 级、右下肢 4 级', '上肢重：中央前回外侧面'], ['肌张力高、Babinski（+）', '上运动神经元损害'], ['感觉、眼动、瞳孔正常', '不是内囊，也不是脑干']] },
      nat: { h: '二、定性：', a: '急性缺血性脑卒中（动脉粥样硬化性脑血栓形成）', b: [['65 岁男性', '动脉粥样硬化好发年龄'], ['看电视时起病', '安静状态下起病'], ['次日晨起加重', '逐渐进展，约 1 天达峰'], ['CT 未见异常、神志清', '排除出血，无颅内压增高']] },
      tx: { h: '三、治疗原则（已发病 >24 h）', items: ['已超过 4.5 h 溶栓时间窗：不做静脉溶栓', '一般治疗：监护、控糖；血压谨慎处理（24 h 内可降约 15%，≥200/110 缓慢降）', '尽早口服阿司匹林 + 他汀；大面积梗死伴脑水肿用甘露醇', '防肺部感染、深静脉血栓；早期康复与二级预防'] },
      draw: dLateral
    },
    {
      id: 'ich', name: '真题 3：高血压性脑出血（壳核-内囊）', short: '真题3 脑出血', group: '近年真题',
      cap: '高血压 + 激动时起病 + 头痛呕吐嗜睡 + 偏瘫偏身感觉障碍 + 凝视病灶 → 壳核-内囊出血；首选 CT，脱水、控压，手术阈值 30/15/10 mL',
      title: '真题 3｜高血压性脑出血（壳核-内囊）', src: '2025-12 本部分卷（按原设问改编）',
      stem: '患者男，58 岁，[n0:高血压病史 10 年，未规律服药]。今晨[n1:与人争吵时突然]出现[n2:剧烈头痛、呕吐]，随即左侧肢体无力，1 小时后[n2:嗜睡]。查体：[n0:BP 200/110 mmHg]，嗜睡，[l2:双眼向右侧凝视]，[l0:左侧鼻唇沟变浅、伸舌左偏，左侧上下肢肌力 2 级，左侧 Babinski 征阳性]，[l1:左侧偏身痛觉减退]。',
      qs: ['① 诊断及诊断依据', '② 首选辅助检查', '③ 急性期治疗原则'],
      loc: { h: '一、定位：', a: '右侧基底节区（壳核-内囊），豆纹动脉破裂', b: [['左侧中枢性面舌瘫 + 偏瘫', '右侧内囊（皮质核束、皮质脊髓束）'], ['左侧偏身痛觉减退', '右侧内囊后肢（丘脑皮质束）'], ['双眼向右侧凝视', '右侧额叶侧视纤维（凝视病灶侧）']] },
      nat: { h: '二、定性：', a: '高血压性脑出血', b: [['高血压 10 年、BP 200/110', '高血压小动脉硬化'], ['争吵时突然起病', '活动、情绪激动时起病'], ['头痛、呕吐、嗜睡', '颅内压增高']] },
      ex: { h: '三、首选检查', items: ['头颅 CT 平扫：右侧基底节区高密度影；血肿量 ≈ A×B×C/2'] },
      tx: { h: '四、急性期治疗', items: ['卧床、保持气道通畅、监护；脱水降颅压：20% 甘露醇', '收缩压 150～220：数小时内降到 130～140；>220：目标 160', '防治并发症：肺部感染、消化道出血、中枢性高热', '手术：壳核 ≥30 mL、丘脑 ≥15 mL、小脑 ≥10 mL'] },
      draw: dCTich
    },
    {
      id: 'basilar', name: '真题 4：基底动脉尖综合征', short: '真题4 基底动脉尖', group: '近年真题',
      cap: '嗜睡 + 垂直注视麻痹 + 记忆障碍 + 皮质盲 → 基底动脉尖；房颤、多个后循环区同时受累 → 心源性栓塞',
      title: '真题 4｜基底动脉尖综合征', src: '2024-12 本部分卷（按考点改编）',
      stem: '患者男，72 岁，[n0:房颤病史，未规律抗凝]。[n1:如厕时突然]出现[l0:意识模糊、嗜睡]，醒后[l2:不认识家人，记不住刚说过的话]，诉[l3:看不见东西]。查体：嗜睡，[l1:双眼上视、下视均不能]，[l3:双眼无光感，但瞳孔对光反射存在，眼底正常]，四肢肌力正常。',
      qs: ['① 定位诊断及依据', '② 定性诊断及依据', '③ 进一步检查'],
      loc: { h: '一、定位：', a: '基底动脉尖（中脑、丘脑、双侧枕叶）', b: [['意识模糊、嗜睡', '中脑-丘脑网状激活系统'], ['双眼垂直注视不能', '中脑顶盖前区（垂直凝视中枢）'], ['不认人、记不住', '丘脑、颞叶内侧（记忆）'], ['无光感但光反射存在', '双侧枕叶（皮质盲）']] },
      nat: { h: '二、定性：', a: '急性缺血性脑卒中（心源性脑栓塞）', b: [['房颤、未规律抗凝', '心源性栓子来源'], ['如厕时突然起病', '活动中起病，迅速达峰'], ['多个后循环区同时受累', '栓子堵在基底动脉分叉处']] },
      tx: { h: '三、进一步检查', items: ['急诊头颅 CT 排除出血；MRI DWI：中脑、丘脑、枕叶多发新鲜梗死', 'CTA / MRA / DSA：基底动脉尖闭塞', '心电图、动态心电图、超声心动图：查心源性栓子', '血糖、凝血功能：评估溶栓或取栓'] },
      draw: dBasilar
    },
    {
      id: 'sah', name: '预测 1：蛛网膜下腔出血（后交通动脉瘤）', short: '预测 SAH', group: '高频预测',
      cap: '用力时爆裂样头痛 + 脑膜刺激征 + 无偏瘫 → SAH；一侧动眼神经麻痹提示后交通动脉瘤；CT → 阴性做腰穿 → DSA',
      title: '预测 1｜蛛网膜下腔出血（后交通动脉瘤）', src: '高频预测（近两年选择题、读片题常考）',
      stem: '患者女，45 岁。[n0:搬重物时突然]出现[n1:剧烈爆裂样头痛，伴喷射性呕吐]，[n2:一过性意识丧失]。查体：神志清，[l0:颈项强直，Kernig 征阳性]，[l1:四肢肌力正常，病理征阴性]，[l2:左侧眼睑下垂，左侧瞳孔散大、对光反射消失]。',
      qs: ['① 诊断及诊断依据', '② 首选检查；若阴性下一步', '③ 治疗原则'],
      loc: { h: '一、部位：', a: '蛛网膜下腔；左侧后交通动脉瘤可能', b: [['颈项强直、Kernig 征（+）', '脑膜刺激征 → 蛛网膜下腔'], ['四肢肌力正常、病理征（−）', '脑实质无局灶损害'], ['左眼睑下垂、左瞳孔散大', '左动眼神经受压（后交通动脉瘤）']] },
      nat: { h: '二、诊断：', a: '自发性蛛网膜下腔出血（颅内动脉瘤破裂）', b: [['搬重物时突然起病', '用力、激动时骤然起病'], ['爆裂样头痛、喷射性呕吐', '一生中最剧烈的头痛'], ['一过性意识丧失', '颅内压骤然升高']] },
      ex: { h: '三、检查', items: ['首选头颅 CT 平扫：脑池、脑沟高密度', 'CT 阴性 → 腰穿：均匀血性脑脊液，上清黄变', '病因金标准：DSA（可先做 CTA）'] },
      tx: { h: '四、治疗', items: ['绝对卧床 4–6 周，镇痛、通便，控制血压', '防再出血：尽早介入栓塞或开颅夹闭', '防血管痉挛：尼莫地平；防脑积水：脑室引流'] },
      draw: dCTsah
    },
    {
      id: 'gbs', name: '预测 2：吉兰-巴雷综合征', short: '预测 GBS', group: '高频预测',
      cap: '前驱腹泻 + 对称上升性软瘫 + 双侧面瘫 + 蛋白-细胞分离 → GBS；IVIg 或血浆置换，单用激素无效',
      title: '预测 2｜吉兰-巴雷综合征（AIDP）', src: '高频预测（2024-01 考过论述）',
      stem: '患者男，25 岁，[n0:2 周前腹泻]。[n1:3 天前出现双足麻木、无力，逐渐向上发展至双上肢]，今日出现[l2:双侧闭眼不全、饮水呛咳]。查体：神志清，[l2:双侧周围性面瘫]，[l0:四肢肌力 2–3 级，肌张力低，腱反射消失，病理征阴性]，[l1:四肢末端手套-袜套样痛觉减退]。[n2:腰穿（病后第 2 周）：白细胞 4×10⁶/L，蛋白 1.2 g/L]。',
      qs: ['① 定位、定性诊断及依据', '② 鉴别诊断', '③ 治疗原则'],
      loc: { h: '一、定位：', a: '周围神经（脊神经根、周围神经及脑神经）', b: [['四肢软瘫、腱反射消失、病理征（−）', '下运动神经元'], ['手套-袜套样痛觉减退', '周围神经末梢'], ['双侧周围性面瘫、饮水呛咳', '脑神经（Ⅶ、Ⅸ、Ⅹ）']] },
      nat: { h: '二、定性：', a: '吉兰-巴雷综合征（AIDP）', b: [['2 周前腹泻', '前驱感染（空肠弯曲菌）'], ['3 天内由下向上进展', '急性、对称、上升性'], ['蛋白 1.2 g/L、白细胞正常', '蛋白-细胞分离']] },
      ex: { h: '三、鉴别诊断', items: ['低钾型周期性瘫痪：无感觉障碍，血钾低，补钾好转', '急性脊髓炎：有感觉平面、尿潴留', '重症肌无力：波动性，新斯的明试验阳性'] },
      tx: { h: '四、治疗原则', items: ['IVIg 0.4 g/(kg·d) × 5 d 或血浆置换（单用激素无效）', '监测肺活量，呼吸肌麻痹时及早机械通气', '对症支持，防感染、深静脉血栓，早期康复'] },
      draw: dGBS
    }
  ];

  // 时间表常数（毫秒）
  var STEP = 1000, LAB = 400, GAP = 700, ITEM = 450, START = 700;
  function dur(c) {
    var t = START + LAB + c.loc.b.length * STEP + 200 + GAP + LAB + c.nat.b.length * STEP + 200 + GAP;
    [c.ex, c.tx].forEach(function (s) { if (s) t += LAB + s.items.length * ITEM + GAP; });
    return t;
  }
  C.forEach(function (c) { c.tourMs = Math.round((dur(c) + 3800) / 100) * 100; });
  var ITEMS = C.map(function (c) { return { id: c.id, name: c.name, short: c.short, group: c.group, cap: c.cap, tourMs: c.tourMs }; });

  var L = {}, seq = null;
  function byId(id) { return C.filter(function (c) { return c.id === id; })[0]; }
  function render(id) { L.root.innerHTML = ''; seq = { id: id, ev: [], conns: [] }; build(byId(id)); return { html: HTML[id], cap: byId(id).cap }; }
  function tick(t) {
    if (!seq) return;
    seq.ev.forEach(function (e) { if (!e.done && t >= e.at) { e.done = 1; e.f(); } });
    seq.conns.forEach(function (c) {
      var u = (t - c.t0) / 550;
      if (u < 0) return;
      c.p.setAttribute('stroke-dashoffset', (c.len * (1 - Math.min(1, u))).toFixed(1));
      var o = u < 1 ? 0.95 : Math.max(0.16, 0.95 - (u - 2.2) * 0.8);
      c.p.setAttribute('opacity', o.toFixed(2));
    });
  }

  /* ---------- 题干：可高亮的富文本 ---------- */
  function parse(stem) {
    var str = '', kinds = [], re = /\[([ln]\d):([^\]]+)\]/g, last = 0, m, i;
    function add(s, k) { str += s; for (i = 0; i < s.length; i++) kinds.push(k); }
    while ((m = re.exec(stem))) { add(stem.slice(last, m.index), null); add(m[2], m[1]); last = re.lastIndex; }
    add(stem.slice(last), null);
    return { str: str, kinds: kinds };
  }
  function wrapIdx(str, cap) {
    var re = /[\x21-\x7e²³⁺⁻₀-₉–×⁶]+|[\s\S]/g, m, lines = [], s = 0, w = 0;
    while ((m = re.exec(str))) {
      var tk = m[0], k = tw(tk);
      if (w + k > cap && w > 0 && !/^[，。、；：）！？”,.;:)%]/.test(tk)) {
        lines.push([s, m.index]); s = m.index; w = 0;
        if (tk === ' ') { s = m.index + 1; continue; }
      }
      w += k;
    }
    if (s < str.length) lines.push([s, str.length]);
    return lines;
  }
  function richText(gT, gH, x, y, src, o) {
    var P = parse(src), size = o.size, lh = o.lh, lines = wrapIdx(P.str, o.width / size), pieces = {};
    lines.forEach(function (ln, li) {
      var yy = y + li * lh, t = S('text', { x: x, y: yy, 'font-size': size }, gT), off = 0, em = 0, i = ln[0];
      while (i < ln[1]) {
        var k = P.kinds[i], j = i;
        while (j < ln[1] && P.kinds[j] === k) j++;
        var s = P.str.slice(i, j), sp = S('tspan', null, t);
        sp.textContent = s;
        if (k) (pieces[k] = pieces[k] || []).push({ t: t, cs: off, n: j - i, sp: sp, y: yy, ex0: x + em * size, ex1: x + (em + tw(s)) * size });
        off += j - i; em += tw(s); i = j;
      }
    });
    Object.keys(pieces).forEach(function (k) {
      pieces[k].forEach(function (p) {
        var x0 = p.ex0, x1 = p.ex1;
        try { x0 = p.t.getStartPositionOfChar(p.cs).x; x1 = p.t.getEndPositionOfChar(p.cs + p.n - 1).x; } catch (e) { /* 用估算值 */ }
        if (!(x1 > x0)) { x0 = p.ex0; x1 = p.ex1; }
        p.x0 = x0; p.x1 = x1;
        p.r = S('rect', { x: (x0 - 2).toFixed(1), y: (p.y - size + 1).toFixed(1), width: (x1 - x0 + 4).toFixed(1), height: size + 6, class: 'hl', fill: COL[k[0]], 'fill-opacity': .2, opacity: 0 }, gH);
      });
    });
    return { pieces: pieces, end: y + (lines.length - 1) * lh };
  }

  /* ---------- 主画面 ---------- */
  function build(c) {
    var g = L.root, i;
    T(g, 24, 34, c.title, { 'font-size': 18, class: 't-b' });
    S('rect', { x: 20, y: 48, width: 444, height: 484, rx: 12, class: 'pc' }, g);
    S('rect', { x: 476, y: 48, width: 464, height: 484, rx: 12, class: 'pc' }, g);
    T(g, 36, 74, '题干', { 'font-size': 14, class: 't-b' });
    T(g, 448, 74, c.src, { 'font-size': 12, 'text-anchor': 'end', class: 't-mut' });
    var gH = S('g', null, g), gT = S('g', null, g);
    var RT = richText(gT, gH, 36, 100, c.stem, { size: 14, lh: 22, width: 410 });
    var dy = RT.end + 14;
    S('line', { x1: 32, y1: dy, x2: 452, y2: dy, class: 'sep' }, g);
    var avail = 526 - (dy + 6), s = Math.min(1, avail / 260), D = S('g', { transform: 'translate(' + (24 + (432 - 432 * s) / 2).toFixed(1) + ',' + (dy + 6 + Math.max(0, (avail - 260 * s) / 2)).toFixed(1) + ') scale(' + s.toFixed(3) + ')' }, g);
    var M = c.draw(D) || {};
    var gC = S('g', null, g);
    // 右侧答题纸
    var x = 492, W = 436, y = 74, t = START;
    T(g, x, y, '答题纸', { 'font-size': 14, class: 't-b' });
    y += 4; c.qs.forEach(function (q) { y = Sh.block(g, x, y + 16, q, { size: 12, lh: 16, width: W, attrs: { class: 't-mut' } }) - 16; }); y += 6;
    function ev(at, f) { seq.ev.push({ at: at, f: f }); }
    function show(el) { if (el) Sh.fade(el, 1, 350); }
    function mark(k) { var m = M[k]; if (!m) return; (m.length ? m : [m]).forEach(show); }
    function hl(k, color) {
      (RT.pieces[k] || []).forEach(function (p) { show(p.r); p.sp.style.fill = color; p.sp.style.fontWeight = 700; });
    }
    function conn(k, ax, ay, color) {
      var p = (RT.pieces[k] || [])[0]; if (!p) return;
      var x1 = p.x1 + 3, y1 = p.y - 5, mx = (x1 + ax) / 2;
      var path = S('path', { d: 'M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' C' + mx.toFixed(1) + ',' + y1.toFixed(1) + ' ' + mx.toFixed(1) + ',' + ay.toFixed(1) + ' ' + ax.toFixed(1) + ',' + ay.toFixed(1), class: 'conn', stroke: color, opacity: 0 }, gC);
      var len = 400; try { len = path.getTotalLength(); } catch (e) { }
      path.setAttribute('stroke-dasharray', len.toFixed(1)); path.setAttribute('stroke-dashoffset', len.toFixed(1));
      seq.conns.push({ p: path, len: len, t0: seq.now || 0 });
    }
    function section(sec, kind) {
      var color = COL[kind], GL = S('g', { opacity: 0 }, g);
      T(GL, x, y + 15, sec.h, { 'font-size': 14.5, class: 't-b', fill: color });
      var lw = tw(sec.h) * 14.5 + 2, GA = S('g', { opacity: 0 }, g);
      y = Sh.block(GA, x, y + 15, sec.a, { size: 14, lh: 19, width: W, first: (W - lw) / 14, indent: lw, attrs: { class: 't-b', fill: color } }) - 15 + 4;
      ev(t, function () { show(GL); }); t += LAB;
      sec.b.forEach(function (b, j) {
        var G = S('g', { opacity: 0 }, g), key = kind + j, yy = y + 14;
        var one = tw(NUM[j] + ' ' + b[0] + ' → ' + b[1]) * 12.5 < W - 8;
        var tx = S('text', { x: x + 4, y: yy, 'font-size': 12.5 }, G);
        var a = S('tspan', { 'font-weight': 700 }, tx); a.textContent = NUM[j] + ' '; a.style.fill = color;
        S('tspan', null, tx).textContent = b[0];
        if (one) {
          var ar = S('tspan', null, tx); ar.textContent = ' → '; ar.style.fill = 'var(--mut)';
          var st = S('tspan', { 'font-weight': 700 }, tx); st.textContent = b[1]; st.style.fill = color;
          y += 19;
        } else {
          var t2 = T(G, x + 22, yy + 18, '→ ' + b[1], { 'font-size': 12.5, 'font-weight': 700 }); t2.style.fill = color;
          y += 37;
        }
        var ay = yy - 4;
        ev(t, function () { seq.now = seq.tnow; show(G); hl(key, color); conn(key, x - 2, ay, color); mark(key); });
        t += STEP;
      });
      t += 200; ev(t, function () { show(GA); mark('A' + kind); });
      t += GAP; y += 8;
    }
    function list(sec, key) {
      if (!sec) return;
      var GL = S('g', { opacity: 0 }, g);
      T(GL, x, y + 15, sec.h, { 'font-size': 14.5, class: 't-b', fill: COL.x });
      y += 21; ev(t, function () { show(GL); mark(key); }); t += LAB;
      sec.items.forEach(function (it) {
        var G = S('g', { opacity: 0 }, g);
        y = Sh.block(G, x + 4, y + 13, '• ' + it, { size: 12.5, lh: 18, width: W - 6 }) - 13;
        ev(t, function () { show(G); }); t += ITEM;
      });
      t += GAP; y += 8;
    }
    section(c.loc, 'l'); section(c.nat, 'n'); list(c.ex, 'ex'); list(c.tx, 'tx');
  }

  /* ---------- 图：通用标注 ---------- */
  function badge(G, x, y, n, color) {
    var B = S('g', { opacity: 0 }, G);
    S('circle', { cx: x, cy: y, r: 9, fill: color, stroke: 'var(--pan)', 'stroke-width': 1.5 }, B);
    T(B, x, y + 4, NUM[n], { 'font-size': 12, 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700 });
    return B;
  }
  function add(M, k, el) { (M[k] = M[k] || []).push(el); }
  function callout(G, M, k, n, lx, ly, sx, sy, text, color, anchor) {
    var B = S('g', { opacity: 0 }, G);
    S('path', { d: 'M' + lx + ',' + (ly - 4) + ' L' + sx + ',' + sy, class: 'lead', stroke: color }, B);
    S('circle', { cx: sx, cy: sy, r: 4.5, fill: color }, B);
    var tt = T(B, anchor === 'start' ? lx + 2 : lx - 2, ly, NUM[n] + ' ' + text, { 'font-size': 12, 'text-anchor': anchor || 'end', 'font-weight': 700 });
    tt.style.fill = color;
    add(M, k, B);
  }
  function cap(G, txt) { T(G, 0, 13, txt, { 'font-size': 12, class: 't-mut' }); }

  /* 延髓横断面（Wallenberg） */
  function dMedulla(G) {
    var M = {}, R = 'var(--lesion)';
    cap(G, '延髓上部横断面（患者右侧在画面左边）');
    var Q = S('g', { transform: 'translate(120,8) scale(.82)' }, G);
    S('path', { d: 'M70,78 C66,44 118,34 156,42 C178,48 198,70 216,74 C234,70 254,48 276,42 C314,34 366,44 362,78 C372,140 342,200 292,224 C258,240 174,240 140,224 C90,200 60,140 70,78 Z', class: 'tisF' }, Q);
    S('path', { d: 'M150,44 C176,50 198,70 216,74 C234,70 256,50 282,44 C262,38 240,38 216,46 C192,38 170,38 150,44 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)' }, Q);
    [[198, 214], [234, 214]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 17, ry: 11, class: 'tis2F' }, Q); });
    [[204, 168], [228, 168]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 7, ry: 18, class: 'nucG' }, Q); });
    [158, 274].forEach(function (x) { S('path', { d: 'M' + (x - 20) + ',190 C' + (x - 22) + ',176 ' + (x - 8) + ',170 ' + x + ',172 C' + (x + 10) + ',170 ' + (x + 22) + ',178 ' + (x + 20) + ',192 C' + (x + 16) + ',204 ' + (x - 16) + ',206 ' + (x - 20) + ',190 Z', fill: 'none', stroke: 'var(--gm)', 'stroke-width': 3 }, Q); });
    var ST = [[150, 64, 20, 9], [98, 82, 17, 13], [84, 118, 11, 15], [132, 148, 6, 6], [112, 136, 5, 5], [100, 170, 13, 10]];
    ST.forEach(function (s) { S('ellipse', { cx: s[0], cy: s[1], rx: s[2], ry: s[3], class: 'nucG' }, Q); S('ellipse', { cx: 432 - s[0], cy: s[1], rx: s[2], ry: s[3], class: 'nucG' }, Q); });
    var les = S('path', { d: 'M66,80 C64,52 110,38 156,44 L170,98 L146,182 L112,186 C84,168 64,128 66,80 Z', class: 'les', opacity: 0 }, Q);
    add(M, 'Al', les);
    T(G, 176, 26, '右', { 'font-size': 12, class: 't-b' }); T(G, 410, 26, '左', { 'font-size': 12, class: 't-b' });
    function gp(x, y) { return [120 + .82 * x, 8 + .82 * y]; }
    var P = { vn: gp(150, 64), icp: gp(98, 82), sp5: gp(84, 118), na: gp(132, 148), sym: gp(112, 136), stt: gp(100, 170), pyr: gp(198, 214) };
    callout(G, M, 'l0', 0, 112, 44, P.vn[0], P.vn[1], '前庭神经核', R);
    callout(G, M, 'l2', 2, 112, 72, P.icp[0], P.icp[1], '绳状体', R);
    callout(G, M, 'l4', 4, 112, 100, P.sp5[0], P.sp5[1], '三叉脊束核', R);
    callout(G, M, 'l3', 3, 112, 126, P.sym[0], P.sym[1], '交感纤维', R);
    callout(G, M, 'l1', 1, 112, 152, P.na[0], P.na[1], '疑核', R);
    callout(G, M, 'l4', 4, 112, 178, P.stt[0], P.stt[1], '脊髓丘脑束', R);
    callout(G, M, 'l5', 5, 112, 206, P.pyr[0], P.pyr[1] + 4, '锥体（未受累）', 'var(--ok)');
    var lab = T(G, 270, 250, '病灶：右侧延髓背外侧（虚线楔形区）', { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, opacity: 0 });
    lab.style.fill = R; add(M, 'Al', lab);
    return M;
  }

  /* 左半球外侧面（MCA 皮层支） */
  function dLateral(G) {
    var M = {}, R = 'var(--lesion)';
    cap(G, '左侧大脑半球外侧面（额叶在左，枕叶在右）');
    var B = S('g', { transform: 'translate(36,14) scale(.9)' }, G);
    S('ellipse', { cx: 330, cy: 216, rx: 46, ry: 20, fill: 'var(--gm)', opacity: .6 }, B);
    S('path', { d: 'M222,206 C226,226 232,244 236,262 L258,262 C252,240 248,222 246,204 Z', class: 'tis2F' }, B);
    S('path', { d: 'M56,148 C40,92 86,30 186,24 C286,18 376,56 390,126 C398,170 368,204 312,200 C292,226 238,240 204,222 C176,236 132,232 110,206 C80,200 60,180 56,148 Z', class: 'tisF' }, B);
    var ter = S('path', { d: 'M62,146 C56,104 82,64 140,48 C172,40 200,40 222,30 L206,134 L186,140 C160,146 120,152 96,152 C80,152 68,150 62,146 Z', class: 'les', opacity: 0 }, B);
    add(M, 'Al', ter);
    S('path', { d: 'M226,28 C222,60 214,92 206,134 L186,140 C194,96 202,62 208,30 Z', fill: 'var(--tis2)', stroke: 'var(--edge)', 'stroke-width': .8 }, B);
    S('path', { d: 'M110,152 C160,142 214,132 268,116', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 2 }, B);
    S('path', { d: 'M226,28 C222,60 214,92 206,134', fill: 'none', stroke: 'var(--edge)', 'stroke-width': 2 }, B);
    [['额叶', 120, 96], ['顶叶', 296, 74], ['颞叶', 180, 196], ['枕叶', 360, 150], ['中央前回', 150, 36], ['外侧裂', 270, 104]].forEach(function (l) { T(B, l[1], l[2], l[0], { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' }); });
    function gp(x, y) { return [36 + .9 * x, 14 + .9 * y]; }
    var b1 = gp(150, 134), b2 = gp(168, 112), f = gp(196, 118), a = gp(210, 72), cs = gp(226, 166);
    add(M, 'l0', badge(G, b1[0], b1[1], 0, R)); add(M, 'l1', badge(G, b2[0], b2[1], 1, R));
    add(M, 'l2', badge(G, f[0], f[1], 2, R)); add(M, 'l3', badge(G, a[0], a[1], 3, R));
    var dn = S('g', { opacity: 0 }, G);
    S('path', { d: 'M' + (a[0] + 6) + ',' + (a[1] + 12) + ' L' + (cs[0] + 2) + ',' + (cs[1] + 30), stroke: R, 'stroke-width': 2.5, 'stroke-dasharray': '5 3', fill: 'none' }, dn);
    var dt = T(dn, cs[0] + 18, cs[1] + 46, '锥体束下行', { 'font-size': 12, 'font-weight': 700 }); dt.style.fill = R;
    add(M, 'l4', dn); add(M, 'l4', badge(G, cs[0] + 2, cs[1] + 42, 4, R));
    var leg = S('g', { opacity: 0 }, G);
    T(leg, 432, 30, '下肢区在内侧面（ACA）', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
    add(M, 'l3', leg);
    var ok = T(G, 432, 254, '⑥ 内囊、脑干未受累', { 'font-size': 12.5, 'text-anchor': 'end', 'font-weight': 700, opacity: 0 }); ok.style.fill = 'var(--ok)';
    add(M, 'l5', ok);
    var lab = T(G, 0, 254, '虚线区：大脑中动脉上干（皮层支）', { 'font-size': 12.5, 'font-weight': 700, opacity: 0 }); lab.style.fill = R;
    add(M, 'Al', lab);
    return M;
  }

  /* 头颅 CT：壳核出血 */
  function ctFrame(G, ox) {
    var I = S('g', { transform: 'translate(' + ox + ',18)' }, G);
    S('rect', { x: 0, y: 0, width: 232, height: 232, rx: 8, fill: '#0b0b0b' }, I);
    S('ellipse', { cx: 116, cy: 116, rx: 92, ry: 106, fill: '#848484', stroke: '#ececec', 'stroke-width': 7 }, I);
    T(I, 10, 18, 'R', { 'font-size': 12, fill: '#ddd' }); T(I, 214, 18, 'L', { 'font-size': 12, fill: '#ddd' });
    return I;
  }
  function dCTich(G) {
    var M = {}, R = 'var(--lesion)';
    cap(G, '头颅 CT 平扫（患者右侧在画面左边）');
    var ox = 100, I = ctFrame(G, ox);
    S('ellipse', { cx: 72, cy: 116, rx: 31, ry: 24, fill: '#5c5c5c' }, I);
    S('path', { d: 'M108,72 C100,80 98,96 104,106 C106,110 111,109 112,104 L112,76 Z', fill: '#262626' }, I);
    S('path', { d: 'M124,70 C136,76 140,96 132,108 C128,112 122,110 120,104 L120,74 Z', fill: '#262626' }, I);
    S('path', { d: 'M100,156 C96,166 100,176 108,178 L110,158 Z M134,156 C140,166 136,176 128,178 L126,158 Z', fill: '#262626' }, I);
    S('path', { d: 'M116,12 C118,64 124,112 121,160 C119,196 116,220 116,220', fill: 'none', stroke: '#b5b5b5', 'stroke-width': 1.3 }, I);
    S('ellipse', { cx: 72, cy: 116, rx: 23, ry: 16, class: 'ctw' }, I);
    var dim = S('g', { opacity: 0 }, I);
    S('path', { d: 'M48,116 L96,116 M72,99 L72,133', stroke: '#6fb8ff', 'stroke-width': 1.6, 'stroke-dasharray': '3 2' }, dim);
    T(dim, 99, 113, 'A', { 'font-size': 11, fill: '#123a86', 'font-weight': 700 }); T(dim, 75, 97, 'B', { 'font-size': 11, fill: '#123a86', 'font-weight': 700 });
    add(M, 'ex', dim);
    var vol = S('g', { opacity: 0 }, G);
    T(vol, 342, 110, '血肿量', { 'font-size': 12.5, class: 't-b' }); T(vol, 342, 128, '≈ A×B×C/2', { 'font-size': 12.5, class: 't-b' }); T(vol, 342, 146, 'C：出血层数', { 'font-size': 11.5, class: 't-mut' }); T(vol, 342, 162, '× 层厚（cm）', { 'font-size': 11.5, class: 't-mut' });
    add(M, 'ex', vol);
    callout(G, M, 'l0', 0, 92, 120, ox + 98, 18 + 120, '内囊', R);
    callout(G, M, 'l1', 1, 92, 148, ox + 100, 18 + 140, '内囊后肢', R);
    callout(G, M, 'l2', 2, 92, 76, ox + 98, 18 + 96, '侧视纤维', R);
    var lab = T(G, 216, 266, '右侧壳核高密度血肿，周围低密度水肿', { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, opacity: 0 }); lab.style.fill = R;
    add(M, 'Al', lab);
    return M;
  }

  /* 头颅 CT：蛛网膜下腔出血 + Willis 环 */
  function dCTsah(G) {
    var M = {}, R = 'var(--lesion)';
    cap(G, '头颅 CT 平扫（鞍上池层面）与 Willis 环（颅底面观）');
    var I = ctFrame(G, 6);
    S('circle', { cx: 116, cy: 168, r: 20, fill: '#7a7a7a' }, I);
    var bl = S('g', null, I);
    S('path', { d: 'M116,100 L126,114 L144,116 L132,130 L136,148 L116,140 L96,148 L100,130 L88,116 L106,114 Z', fill: '#f2f2f2' }, bl);
    S('path', { d: 'M88,116 C70,112 54,104 40,94 M144,116 C162,112 178,104 192,94 M116,100 L116,36 M96,148 C88,164 92,184 104,192 M136,148 C144,164 140,184 128,192', fill: 'none', stroke: '#eeeeee', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, bl);
    var cis = S('g', { opacity: 0 }, G); T(cis, 6 + 150, 18 + 104, '脑池积血', { 'font-size': 12, fill: '#ffffff', 'font-weight': 700 }); add(M, 'l0', cis); add(M, 'l0', badge(G, 6 + 142, 18 + 100, 0, R));
    var np = T(G, 64, 66, '实质内无血肿', { 'font-size': 11.5, fill: '#ffffff', opacity: 0 });
    add(M, 'l1', np); add(M, 'l1', badge(G, 50, 62, 1, R));
    // Willis 环（颅底面观）
    var W = S('g', { transform: 'translate(258,40)' }, G);
    T(W, 4, 10, '右', { 'font-size': 11.5, class: 't-mut' }); T(W, 160, 10, '左', { 'font-size': 11.5, class: 't-mut' });
    S('path', { d: 'M66,18 L66,46 M106,18 L106,46 M66,46 L106,46 M50,72 L66,46 M122,72 L106,46', class: 'art', 'stroke-width': 3 }, W);
    S('path', { d: 'M50,72 L62,116 M122,72 L110,116', class: 'art', 'stroke-width': 2.5 }, W);
    S('path', { d: 'M62,116 L86,120 L110,116 M62,116 L20,130 M110,116 L152,130 M86,120 L86,176', class: 'art', 'stroke-width': 3 }, W);
    S('circle', { cx: 50, cy: 72, r: 4.5, fill: '#c8463b' }, W); S('circle', { cx: 122, cy: 72, r: 4.5, fill: '#c8463b' }, W);
    T(W, 60, 26, 'ACA', { 'font-size': 10.5, 'text-anchor': 'end', class: 't-mut' });
    T(W, 42, 76, 'ICA', { 'font-size': 10.5, 'text-anchor': 'end', class: 't-mut' });
    T(W, 14, 146, 'PCA', { 'font-size': 10.5, class: 't-mut' });
    T(W, 92, 172, '基底动脉', { 'font-size': 10.5, class: 't-mut' });
    var an = S('g', { opacity: 0 }, W);
    S('circle', { cx: 116, cy: 94, r: 7, fill: R }, an);
    S('path', { d: 'M120,102 C128,118 134,132 138,150', fill: 'none', stroke: '#d9a420', 'stroke-width': 2.5 }, an);
    var at = T(an, 128, 88, '后交通', { 'font-size': 11.5, 'font-weight': 700 }); at.style.fill = R;
    var at2 = T(an, 128, 102, '动脉瘤', { 'font-size': 11.5, 'font-weight': 700 }); at2.style.fill = R;
    T(an, 106, 198, '压迫左动眼神经', { 'font-size': 11.5, 'text-anchor': 'middle', fill: '#c48a12', 'font-weight': 700 });
    add(M, 'l2', an); add(M, 'l2', badge(G, 258 + 102, 40 + 94, 2, R));
    var ex = T(G, 122, 266, 'CT：脑池、脑沟高密度 = 蛛网膜下腔积血', { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, opacity: 0 }); ex.style.fill = 'var(--ok)';
    add(M, 'ex', ex);
    return M;
  }

  /* 后循环示意：基底动脉尖 */
  function dBasilar(G) {
    var M = {}, R = 'var(--lesion)';
    cap(G, '椎-基底动脉系统（颅底面观，患者右侧在画面左边）');
    S('path', { d: 'M178,262 C182,236 196,218 214,210 M254,262 C250,236 236,218 218,210', class: 'art', 'stroke-width': 7 }, G);
    S('path', { d: 'M216,210 L216,100', class: 'art', 'stroke-width': 9 }, G);
    S('path', { d: 'M216,100 C200,90 170,84 140,78 C110,72 86,64 66,50 M216,100 C232,90 262,84 292,78 C322,72 346,64 366,50', class: 'art', 'stroke-width': 6 }, G);
    S('path', { d: 'M216,118 C200,122 180,126 156,124 M216,118 C232,122 252,126 276,124', class: 'art', 'stroke-width': 4 }, G);
    S('path', { d: 'M210,96 L196,72 M222,96 L236,72 M214,94 L210,46 M218,94 L222,46', class: 'art', 'stroke-width': 2 }, G);
    T(G, 228, 170, '基底动脉', { 'font-size': 12, class: 't-mut' }); T(G, 150, 140, '小脑上动脉', { 'font-size': 11.5, class: 't-mut' });
    T(G, 96, 96, '大脑后动脉', { 'font-size': 11.5, class: 't-mut' }); T(G, 196, 252, '椎动脉', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
    function box(x, y, w, txt) { S('rect', { x: x, y: y, width: w, height: 24, rx: 7, fill: 'var(--pan)', stroke: 'var(--line)' }, G); T(G, x + w / 2, y + 16, txt, { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' }); }
    box(166, 22, 100, '丘脑'); box(154, 52, 124, '中脑'); box(14, 30, 76, '右枕叶'); box(342, 30, 76, '左枕叶');
    add(M, 'l0', badge(G, 154, 64, 0, R)); add(M, 'l1', badge(G, 278, 64, 1, R)); add(M, 'l2', badge(G, 266, 34, 2, R));
    add(M, 'l3', badge(G, 14, 30, 3, R)); add(M, 'l3', badge(G, 418, 30, 3, R));
    var clot = S('g', { opacity: 0 }, G);
    S('circle', { cx: 216, cy: 100, r: 10, fill: R, stroke: '#7a1d17', 'stroke-width': 1.5 }, clot);
    var ct = T(clot, 240, 112, '栓子卡在分叉处', { 'font-size': 12.5, 'font-weight': 700 }); ct.style.fill = R;
    add(M, 'Al', clot);
    var em = S('g', { opacity: 0 }, G);
    S('path', { d: 'M300,240 C270,236 240,210 226,186', fill: 'none', stroke: 'var(--stt)', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, em);
    S('circle', { cx: 226, cy: 186, r: 5, fill: 'var(--stt)' }, em);
    var et = T(em, 306, 244, '房颤 → 心源性栓子', { 'font-size': 12.5, 'font-weight': 700 }); et.style.fill = 'var(--stt)';
    add(M, 'n0', em);
    return M;
  }

  /* 周围神经 + 脑脊液（GBS） */
  function dGBS(G) {
    var M = {}, R = 'var(--lesion)';
    cap(G, '有髓神经纤维：节段性脱髓鞘；脑脊液：蛋白-细胞分离');
    S('line', { x1: 10, y1: 66, x2: 422, y2: 66, stroke: 'var(--cn)', 'stroke-width': 3 }, G);
    for (var i = 0; i < 7; i++) {
      var x = 16 + i * 58, bad = i === 2 || i === 4;
      S('rect', { x: x, y: 57, width: 50, height: 18, rx: 9, fill: bad ? 'none' : '#e8c66a', stroke: bad ? '#b8962e' : '#a17f1f', 'stroke-dasharray': bad ? '4 3' : null, 'stroke-width': 1.3 }, G);
    }
    S('ellipse', { cx: 157, cy: 92, rx: 15, ry: 9, fill: '#9b7bd0', opacity: .85 }, G);
    T(G, 178, 96, '巨噬细胞剥除髓鞘', { 'font-size': 11.5, class: 't-mut' });
    T(G, 141, 36, '节段性脱髓鞘', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-b' });
    S('path', { d: 'M141,40 L141,54', stroke: 'var(--mut)', 'stroke-width': 1.5 }, G);
    T(G, 10, 50, '神经根', { 'font-size': 11.5, class: 't-mut' }); T(G, 422, 50, '末梢', { 'font-size': 11.5, 'text-anchor': 'end', class: 't-mut' });
    add(M, 'l0', badge(G, 24, 66, 0, R)); add(M, 'l1', badge(G, 410, 66, 1, R));
    var cn = S('g', { opacity: 0 }, G); var ct = T(cn, 330, 100, '脑神经同样可受累', { 'font-size': 12, 'font-weight': 700 }); ct.style.fill = R;
    add(M, 'l2', cn); add(M, 'l2', badge(G, 318, 96, 2, R));
    T(G, 10, 134, '脑脊液（病后第 2 周）', { 'font-size': 12.5, class: 't-b' });
    var X0 = 96, SC = 300;
    S('rect', { x: X0 + .15 / 1.5 * SC, y: 188, width: .3 / 1.5 * SC, height: 30, fill: 'var(--okbg)', stroke: 'var(--ok)', 'stroke-dasharray': '3 2' }, G);
    T(G, X0 + .3 / 1.5 * SC, 236, '正常 0.15–0.45 g/L', { 'font-size': 11, 'text-anchor': 'middle', fill: 'var(--ok)' });
    T(G, 86, 166, '白细胞', { 'font-size': 12.5, 'text-anchor': 'end' }); T(G, 86, 208, '蛋白', { 'font-size': 12.5, 'text-anchor': 'end' });
    var bars = S('g', { opacity: 0 }, G);
    S('rect', { x: X0, y: 152, width: 4 / 50 * SC, height: 20, rx: 4, fill: 'var(--ok)' }, bars);
    T(bars, X0 + 4 / 50 * SC + 8, 167, '4×10⁶/L（正常）', { 'font-size': 12, 'font-weight': 700, fill: 'var(--ok)' });
    S('rect', { x: X0, y: 193, width: 1.2 / 1.5 * SC, height: 20, rx: 4, fill: R, opacity: .85 }, bars);
    var pt = T(bars, X0 + 1.2 / 1.5 * SC + 8, 208, '1.2 g/L ↑', { 'font-size': 12, 'font-weight': 700 }); pt.style.fill = R;
    add(M, 'n2', bars);
    var lab = T(G, 216, 262, '蛋白-细胞分离：蛋白高、细胞数正常', { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, opacity: 0 }); lab.style.fill = 'var(--stt)';
    add(M, 'An', lab);
    return M;
  }

  /* ---------- 右侧要点（满分答案） ---------- */
  function ans(rows) { return rows.map(function (r) { return '<h3>' + r[0] + '</h3>' + (Array.isArray(r[1]) ? '<ul>' + r[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '<p>' + r[1] + '</p>'); }).join(''); }
  var HTML = {
    wallenberg: '<h2>真题 1：Wallenberg 综合征 + 静脉溶栓</h2><p class="en">2025-12-31 本部主卷；2024-01 考过同一题</p>' + ans([
      ['定位诊断', '右侧延髓背外侧（右侧小脑后下动脉或椎动脉闭塞），即延髓背外侧综合征（Wallenberg 综合征）'],
      ['定位依据', ['眩晕、恶心呕吐、眼震 → 前庭神经核', '吞咽困难、饮水呛咳、声嘶、咽反射消失 → 疑核（舌咽、迷走神经）', '同侧指鼻不准、向病灶侧倾倒 → 绳状体（同侧小脑性共济失调）', '同侧眼裂小、瞳孔小 → 下行交感纤维（同侧 Horner 征）', '同侧面部 + 对侧肢体痛温觉减退 → 三叉神经脊束核 + 脊髓丘脑束（交叉性感觉障碍）', '四肢肌力正常 → 锥体未受累，可与延髓内侧综合征区别']],
      ['定性诊断及依据', '急性缺血性脑卒中（脑血栓形成）：老年，高血压、糖尿病、冠心病等动脉粥样硬化危险因素；晨起安静时急性起病；局灶性后循环神经功能缺损；无明显颅内压增高'],
      ['首要治疗（3 分）', '急诊头颅 CT 排除出血后，发病 4.5 h 内首选 rt-PA（阿替普酶）静脉溶栓，0.9 mg/kg（最大 90 mg），10% 在 1 分钟内静推，其余 1 小时内静滴；6 h 内可考虑尿激酶'],
      ['rt-PA 溶栓适应证（8 分）：第 9 版 5 条，再补主要禁忌', ['年龄 ≥18 岁', '发病 4.5 h 以内（rt-PA）或 6 h 以内（尿激酶）', '有缺血性脑卒中导致的神经功能缺损症状', '颅脑 CT 已排除颅内出血', '患者或家属已签署知情同意书', '补写绝对禁忌：收缩压 ≥180 或舒张压 ≥100 mmHg；颅内出血史或现有出血；近 3 个月头颅外伤或卒中；可疑 SAH；活动性内出血；血小板 <100×10⁹/L、INR >1.7；血糖 <2.8 或 >22.22 mmol/L；大面积梗死（>1/3 MCA 区）']]
    ]) + '<div class="box warn"><b class="t">易错</b>原卷把感觉障碍写成“右侧感觉障碍”，按典型表现答“同侧面部 + 对侧肢体痛温觉障碍”；不要写成对侧偏瘫，Wallenberg 没有锥体束受累。</div>',
    mca: '<h2>真题 2：左侧大脑中动脉皮层支急性脑梗死</h2><p class="en">2025-12-31 仁济卷印刷原题；温医历年病例分析题库原题</p>' + ans([
      ['定位诊断', '左侧大脑半球外侧面额叶及中央前回（左侧大脑中动脉皮层支 / 上干供血区）'],
      ['定位依据', ['不能说话、说话不流利 → 运动性失语，左侧额下回后部（Broca 区），提示优势半球', '不能按指令闭眼张口 → 理解也受累，优势半球语言区', '口角向左歪、伸舌右偏 → 右侧中枢性面舌瘫（左侧皮质核束）', '右上肢 0 级、右下肢 4 级，面、上肢重于下肢 → 中央前回外侧面受损，符合大脑中动脉皮层支', '右侧肌张力增高、Babinski 征阳性 → 上运动神经元瘫', '全身感觉、眼球运动、瞳孔正常 → 不支持内囊完全受损及脑干病变']],
      ['定性诊断及依据', '急性缺血性脑卒中（动脉粥样硬化性脑血栓形成）：65 岁男性；安静状态（看电视、睡眠）起病；约 1 天内逐渐加重达峰；神志清，无头痛呕吐等颅内压增高；CT 未见出血（发病 24 h 内梗死灶 CT 可不显示）'],
      ['治疗原则（10 分）', ['已发病 >24 h，超过静脉溶栓时间窗（4.5 h），不做静脉溶栓', '一般治疗：保持呼吸道通畅、监测生命体征；血压谨慎处理（先处理焦虑、疼痛等，24 h 内可降约 15%，≥200/110 mmHg 缓慢降压）；血糖 >10 mmol/L 用胰岛素，控制在 7.8～10 mmol/L', '抗血小板：尽早口服阿司匹林（发病 24 h 内、NIHSS ≤3 的轻型卒中可阿司匹林 + 氯吡格雷 21 天）；他汀类', '改善脑循环、神经保护；大面积梗死伴脑水肿时甘露醇脱水', '防治并发症：肺部感染、深静脉血栓、应激性溃疡、压疮', '早期康复训练（肢体、语言）；二级预防：控制血压、血糖、血脂，戒烟']]
    ]) + '<div class="box warn"><b class="t">易错</b>失语 + 上肢重于下肢 + 感觉正常 → 皮层支（上干），不是内囊；不要因为“偏瘫 + 失语”就写大脑前动脉。治疗第一句先写“已超过溶栓时间窗”。</div>',
    ich: '<h2>真题 3：高血压性脑出血</h2><p class="en">2025-12 本部分卷设问：诊断、诊断依据、首选辅助检查、急性期治疗原则（题干为按设问改编）</p>' + ans([
      ['诊断', '右侧基底节区（壳核-内囊）高血压性脑出血（豆纹动脉破裂）'],
      ['诊断依据', ['中老年，长期高血压、未规律服药，血压 200/110 mmHg', '情绪激动时突然起病，迅速出现头痛、呕吐、嗜睡等颅内压增高表现', '左侧中枢性面舌瘫、左侧偏瘫、病理征阳性 → 右侧内囊皮质核束、皮质脊髓束', '左侧偏身感觉障碍 → 右侧内囊后肢丘脑皮质束；若有同向偏盲则为视辐射（三偏）', '双眼向病灶侧（右）凝视 → 右侧额叶侧视中枢的下行纤维受损']],
      ['首选辅助检查', '急诊头颅 CT 平扫：发病即刻呈边界清楚的高密度影，可明确部位、估算血肿量（A×B×C/2）、判断破入脑室和中线移位'],
      ['急性期治疗原则', ['一般处理：卧床 2–4 周，保持呼吸道通畅、吸氧、监护，避免激动和用力排便', '脱水降颅压：20% 甘露醇，可联用呋塞米、甘油果糖、白蛋白', '调控血压：以脱水降颅压为基础；收缩压 150～220 mmHg → 数小时内降到 130～140；>220 → 持续静脉降压，目标 160', '止血：有凝血障碍才针对性用药（华法林相关用维生素 K1，肝素相关用鱼精蛋白）；氨甲苯酸等对高血压脑出血作用不大', '防治并发症：肺部感染、应激性溃疡、中枢性高热、癫痫、深静脉血栓', '手术指征：壳核 ≥30 mL、丘脑 ≥15 mL、小脑 ≥10 mL 或直径 ≥3 cm；合并梗阻性脑积水或脑疝；重症脑室出血']]
    ]) + '<div class="box warn"><b class="t">记忆</b>脑出血“凝视病灶”（看向病灶侧）；脑桥出血才是“凝视偏瘫侧”。手术阈值记 30 / 15 / 10。</div>',
    basilar: '<h2>真题 4：基底动脉尖综合征</h2><p class="en">2024-12 部分分卷考过；题干为按考点改编</p>' + ans([
      ['定位诊断', '基底动脉尖端（双侧大脑后动脉起始处）供血区：中脑、丘脑、颞叶内侧和双侧枕叶'],
      ['定位依据', ['意识障碍（嗜睡、意识模糊）→ 中脑、丘脑网状激活系统', '眼球运动障碍（垂直注视麻痹）、瞳孔异常 → 中脑顶盖前区及动眼神经核', '严重记忆障碍 → 丘脑、颞叶内侧', '视物不见而瞳孔对光反射存在、眼底正常 → 双侧枕叶（皮质盲）；单侧受累为对侧偏盲']],
      ['定性诊断及依据', '急性缺血性脑卒中（心源性脑栓塞）：房颤未规律抗凝；活动中突然起病、迅速达峰；多个后循环供血区同时受累，符合栓子堵塞基底动脉分叉处'],
      ['进一步检查', ['急诊头颅 CT 排除出血；MRI DWI 显示中脑、丘脑、枕叶多发新鲜梗死', 'CTA / MRA / DSA 显示基底动脉尖闭塞', '心电图、动态心电图、超声心动图查房颤和心源性栓子', '血糖、凝血功能，评估静脉溶栓或血管内取栓']]
    ]) + '<div class="box tip"><b class="t">五个表现</b>眼球运动障碍及瞳孔异常、意识障碍、记忆障碍、对侧偏盲或皮质盲、可有行为异常；一般没有明显偏瘫。</div>',
    sah: '<h2>预测 1：蛛网膜下腔出血</h2><p class="en">近两年未出大题，但选择题和读片题反复考，是 20 分大题的高概率候选</p>' + ans([
      ['诊断', '自发性蛛网膜下腔出血（左侧后交通动脉瘤破裂可能）'],
      ['诊断依据', ['用力（搬重物）时突然起病', '突发剧烈爆裂样头痛、喷射性呕吐，一过性意识丧失', '脑膜刺激征阳性（颈项强直、Kernig 征）', '无肢体瘫痪、病理征阴性 → 无脑实质局灶损害', '左侧眼睑下垂、瞳孔散大 → 左侧动眼神经受压，提示左侧后交通动脉瘤']],
      ['检查三步', ['首选急诊头颅 CT 平扫：鞍上池、外侧裂池、纵裂池及脑沟高密度', 'CT 阴性而临床高度怀疑 → 腰椎穿刺：压力增高，均匀一致血性脑脊液，离心后上清黄变', '病因诊断金标准：全脑血管造影（DSA），可先做 CTA / MRA']],
      ['治疗原则', ['一般处理：未处理动脉瘤者绝对卧床 4～6 周，镇痛镇静、通便，避免用力和情绪激动', '降颅压（甘露醇等）；收缩压 >180 mmHg 时平稳降到 <160 mmHg', '防再出血（24 h 内风险最高）：血管内栓塞或开颅夹闭动脉瘤最有效；须延迟手术且再出血风险大者可早期短时用抗纤溶药', '防脑血管痉挛：尼莫地平，维持正常血容量', '防脑积水：急性脑积水内科无效行脑脊液外引流；慢性者乙酰唑胺等，无效行分流手术']]
    ]) + '<div class="box warn"><b class="t">易错</b>CT 阴性下一步是腰穿，不是 MRI；“三管试验”均匀血性提示 SAH，逐渐变淡提示穿刺损伤。</div>',
    gbs: '<h2>预测 2：吉兰-巴雷综合征（AIDP）</h2><p class="en">非脑血管病中最可能出大题的病种；2024-01 考过“GBS 临床表现”论述</p>' + ans([
      ['定位', '周围神经（脊神经根、周围神经和脑神经）'],
      ['定位依据', ['四肢对称性弛缓性瘫痪，肌张力低、腱反射消失、病理征阴性 → 下运动神经元', '四肢末端手套-袜套样感觉减退 → 周围神经末梢', '双侧周围性面瘫、饮水呛咳 → 脑神经（Ⅶ、Ⅸ、Ⅹ）受累']],
      ['定性及依据', '吉兰-巴雷综合征（急性炎症性脱髓鞘性多发性神经病）：发病前 4 周内有腹泻或呼吸道感染史；急性起病，对称、上升性进展，约 2 周达峰；脑脊液蛋白-细胞分离（发病 2～4 周蛋白升高）'],
      ['鉴别诊断', ['低钾型周期性瘫痪：无感觉障碍和脑神经受累，血钾 <3.5 mmol/L，补钾后迅速好转', '急性脊髓炎：有传导束型感觉平面和尿潴留，休克期后转为硬瘫', '重症肌无力：波动性、晨轻暮重，无感觉障碍，新斯的明试验阳性', '脊髓灰质炎：不对称软瘫，无感觉障碍']],
      ['进一步检查', '肌电图和神经传导：运动传导速度减慢、远端潜伏期延长、F 波异常；监测肺活量、血气；血钾、心电图'],
      ['治疗原则', ['免疫治疗：IVIg 0.4 g/(kg·d) × 5 d 或血浆置换，尽早使用；国内外指南均不推荐糖皮质激素', '呼吸肌麻痹是主要死因：监测肺活量，出现呼吸困难、肺活量明显下降时及早气管插管、机械通气', '对症支持：营养神经，监测自主神经功能（心律失常、血压波动），防肺部感染、深静脉血栓、压疮', '早期康复']]
    ]) + '<div class="box warn"><b class="t">易错</b>病后第 1 周脑脊液可以正常；“单用激素”是常见错误选项。</div>'
  };

  var TABLE = '<h2>四种脑血管病例题对照</h2><div class="tw"><table><tr><th></th><th>脑血栓形成</th><th>脑栓塞</th><th>脑出血</th><th>蛛网膜下腔出血</th></tr>' +
    '<tr><td>起病</td><td>安静、晨起，逐渐加重</td><td>活动中，数秒至数分钟达峰</td><td>活动、激动时，数分钟至数小时</td><td>用力、激动时骤然起病</td></tr>' +
    '<tr><td>头痛呕吐</td><td>少</td><td>少</td><td>常有</td><td>剧烈爆裂样</td></tr>' +
    '<tr><td>意识障碍</td><td>多无</td><td>可短暂</td><td>常有</td><td>可一过性</td></tr>' +
    '<tr><td>体征</td><td>局灶性</td><td>局灶性，可多区</td><td>局灶性（三偏）</td><td>脑膜刺激征，多无偏瘫</td></tr>' +
    '<tr><td>首选检查</td><td>CT 排除出血；MRI DWI</td><td>同左 + 心电图、心超</td><td>CT 高密度</td><td>CT 脑池高密度；阴性做腰穿</td></tr>' +
    '<tr><td>核心治疗</td><td>4.5 h 内溶栓，否则抗血小板 + 他汀</td><td>同左；房颤者抗凝</td><td>脱水降颅压、控压、手术阈值</td><td>防再出血、尼莫地平、防脑积水</td></tr></table></div>' +
    '<p>答题顺序：定位（每个阳性体征写“……提示……受损”）→ 定性（年龄、危险因素、起病方式、颅内压、影像）→ 检查 → 治疗（一般支持、特异治疗、并发症、康复与二级预防）。</p>';

  var QUIZ = [
    { q: '右侧 Horner 征、右侧共济失调、饮水呛咳、右面左身痛温觉减退，责任血管最可能是', o: ['右侧小脑后下动脉或椎动脉', '右侧小脑前下动脉', '基底动脉旁正中支', '右侧大脑后动脉', '右侧脊髓前动脉'], a: 0, why: '延髓背外侧综合征由小脑后下动脉或椎动脉闭塞引起。', id: 'wallenberg' },
    { q: '延髓背外侧综合征不会出现', o: ['眩晕、眼震', '同侧 Horner 征', '交叉性痛温觉障碍', '对侧肢体偏瘫', '吞咽困难、声嘶'], a: 3, why: '锥体在延髓腹内侧，背外侧梗死不累及，所以没有偏瘫；有偏瘫想延髓内侧综合征。', id: 'wallenberg' },
    { q: 'rt-PA 静脉溶栓的时间窗是发病后', o: ['3 h 内', '4.5 h 内', '6 h 内', '12 h 内', '24 h 内'], a: 1, why: 'rt-PA 4.5 h 内；尿激酶 6 h 内。', id: 'wallenberg' },
    { q: '真题 2 的患者已发病 24 小时，下列治疗不恰当的是', o: ['口服阿司匹林', '他汀类药物', '静脉 rt-PA 溶栓', '防治肺部感染', '早期康复训练'], a: 2, why: '已超过 4.5 h 静脉溶栓时间窗。', id: 'mca' },
    { q: '缺血性卒中急性期未溶栓者，血压持续升高到多少时应缓慢降压', o: ['≥140/90 mmHg', '≥160/100 mmHg', '≥180/100 mmHg', '≥200/110 mmHg', '≥220/120 mmHg'], a: 3, why: '收缩压 ≥200 或舒张压 ≥110 mmHg（或伴严重心功能不全、主动脉夹层、高血压脑病）时缓慢降压；未溶栓且无紧急降压需要者 24 h 内可降约 15%。准备溶栓者须 <180/100 mmHg（p179）。', id: 'mca' },
    { q: '高血压性脑出血首选的辅助检查是', o: ['头颅 MRI', '头颅 CT 平扫', '腰椎穿刺', 'DSA', '经颅多普勒'], a: 1, why: 'CT 平扫发病即刻显示高密度血肿，快速准确。', id: 'ich' },
    { q: '壳核出血可考虑手术的出血量为', o: ['≥10 mL', '≥15 mL', '≥20 mL', '≥30 mL', '≥50 mL'], a: 3, why: '壳核出血 ≥30 mL、丘脑出血 ≥15 mL、小脑出血 ≥10 mL 或直径 ≥3 cm（p188）。', id: 'ich' },
    { q: '壳核出血患者双眼向病灶侧凝视，原因是', o: ['额叶侧视中枢下行纤维受损', '脑桥侧视中枢受损', '动眼神经麻痹', '内侧纵束受损', '小脑受损'], a: 0, why: '大脑半球病变“凝视病灶”；脑桥病变“凝视偏瘫侧”。', id: 'ich' },
    { q: '基底动脉尖综合征不包括', o: ['眼球运动障碍', '瞳孔异常', '意识障碍', '对侧偏盲或皮质盲', '交叉性痛温觉障碍'], a: 4, why: '交叉性痛温觉障碍是延髓背外侧综合征的表现。', id: 'basilar' },
    { q: '怀疑 SAH 而头颅 CT 阴性，下一步应做', o: ['头颅 MRI', '腰椎穿刺', '脑电图', '1 周后复查 CT', '经颅多普勒'], a: 1, why: 'CT 阴性而临床高度怀疑时做腰穿，见均匀血性脑脊液、上清黄变。', id: 'sah' },
    { q: 'SAH 防治脑血管痉挛首选', o: ['甘露醇', '尼莫地平', '氨甲环酸', '阿司匹林', '肝素'], a: 1, why: '尼莫地平是钙通道阻滞剂，用于防治血管痉挛。', id: 'sah' },
    { q: '关于吉兰-巴雷综合征的治疗，错误的是', o: ['静脉注射免疫球蛋白', '血浆置换', '首选单用大剂量糖皮质激素', '呼吸肌麻痹时机械通气', '早期康复训练'], a: 2, why: '单用糖皮质激素对 GBS 无明确疗效，不推荐。', id: 'gbs' },
    { q: '吉兰-巴雷综合征的典型脑脊液改变是', o: ['细胞数增高、蛋白正常', '蛋白增高、细胞数正常', '糖明显降低', '均匀血性', '寡克隆带阳性'], a: 1, why: '蛋白-细胞分离，病后 2～4 周内蛋白升高（p346）。', id: 'gbs' }
  ];

  Sh.mount({
    title: '病例分析大题拆解',
    sub: '20 分大题实战：把题干里的定位、定性线索逐句标出来，连到答题纸的得分点上；近年真题 4 道 + 高频预测 2 道',
    items: ITEMS, defaultId: 'wallenberg', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(function (t) { if (seq) seq.tnow = t; tick(t); }); },
    render: render, quiz: QUIZ, table: TABLE, tableName: '四种病例对照'
  });
})();
