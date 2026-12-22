/* 脑动脉闭塞的定位：病灶默认在左（优势）半球，体征在右侧 */
var C_ = { aca: '#4f8fdc', mca: '#f0a33a', pca: '#3fb37a', lsa: '#b05fd6', mot: 'var(--mot)', sen: 'var(--stt)', vis: 'var(--vis)', lang: 'var(--cb)', mut: 'var(--mut)', cn: 'var(--cn)' };
var ITEMS = [
  { id: 'willis', name: 'Willis 环与动脉瘤好发部位', short: 'Willis 环', group: '总览', cap: '组成不含大脑中动脉；动脉瘤好发于前交通、后交通' },
  { id: 'ica', name: '颈内动脉闭塞', short: '颈内动脉', group: '前循环', cap: '病灶侧单眼黑矇 + 对侧偏瘫（± 失语、Horner）' },
  { id: 'mca-main', name: '大脑中动脉主干闭塞', short: 'MCA 主干', group: '前循环', cap: '对侧三偏 + 优势半球完全性失语' },
  { id: 'mca-sup', name: '大脑中动脉上干（皮层支）闭塞', short: 'MCA 上干', group: '前循环', cap: '面臂重腿轻 + Broca 失语，感觉可正常（25.12 20 分原题）' },
  { id: 'mca-inf', name: '大脑中动脉下干闭塞', short: 'MCA 下干', group: '前循环', cap: 'Wernicke 失语 + 对侧上象限盲，常无偏瘫' },
  { id: 'lsa', name: '豆纹动脉（深穿支）', short: '豆纹动脉', group: '前循环', cap: '内囊：对侧均等性偏瘫；高血压脑出血最常破裂' },
  { id: 'aca', name: '大脑前动脉闭塞', short: '大脑前动脉', group: '前循环', cap: '对侧下肢瘫重于上肢 + 尿失禁 + 精神症状' },
  { id: 'pca', name: '大脑后动脉闭塞', short: '大脑后动脉', group: '后循环', cap: '对侧同向偏盲（黄斑回避）± 丘脑综合征' },
  { id: 'basilar-tip', name: '基底动脉尖综合征', short: '基底动脉尖', group: '后循环', cap: '眼动障碍 + 意识障碍 + 记忆障碍 + 皮质盲，常无偏瘫' }
];

var OCC = {
  ica: {
    vessel: '左侧颈内动脉', views: ['lat', 'med'], inf: { lat: { mcaSup: 1, mcaInf: 1, aca: .4 }, med: { aca: .4 } }, areas: ['broca', 'wernicke'],
    site: '颈内动脉供血：眼动脉 → 视网膜；大脑中动脉区（± 大脑前动脉区，取决于前交通代偿）',
    signs: [
      { tag: '同侧', c: C_.vis, text: '单眼一过性黑矇或失明（眼动脉缺血）', mark: 'eyeL', fx: { blind: 'L', vf: 'monoL' } },
      { tag: '对侧', c: C_.mot, text: '偏瘫、偏身感觉障碍', mark: 'armR', fx: { motor: [['armR', 1], ['legR', .8]], face: 'R', pt: [['bodyR', .6]] } },
      { tag: '优势半球', c: C_.lang, text: '失语', mark: 'mouth', fx: { bubble: 'global' } },
      { tag: '同侧', c: C_.cn, text: '可有 Horner 征（交感纤维沿颈内动脉走行）', mark: 'eyeL', fx: { eye: ['L', { ptosis: .3, pupil: 1.0 }] } }
    ],
    tip: '“单眼 + 对侧”是颈内动脉的独特组合：眼动脉是颈内动脉的第一个大分支，黑矇在病灶同侧，偏瘫在对侧。',
    warn: '单眼黑矇是颈内动脉系统 TIA 的特征表现；椎-基底动脉系统 TIA 则以眩晕、复视、跌倒发作、交叉瘫为主。'
  },
  'mca-main': {
    vessel: '左侧大脑中动脉主干（M1）', views: ['lat', 'cor'], inf: { lat: { mcaSup: 1, mcaInf: 1 }, cor: { mcaL: 1, lsaL: 1 } }, areas: ['broca', 'wernicke', 'motor'],
    site: '整个大脑中动脉区：额、顶、颞叶外侧面皮质 + 深部基底节、内囊（豆纹动脉）',
    signs: [
      { tag: '对侧', c: C_.mot, text: '偏瘫：面部和上肢重于下肢，中枢性面舌瘫', mark: 'armR', fx: { motor: [['armR', 1], ['legR', .7]], face: 'R', tongue: 'R' } },
      { tag: '对侧', c: C_.sen, text: '偏身感觉障碍', mark: 'trunkR', fx: { pt: [['bodyR', .8]] } },
      { tag: '对侧', c: C_.vis, text: '同向偏盲（视辐射）', mark: 'eyeR', fx: { vf: 'homR' } },
      { tag: '优势半球', c: C_.lang, text: '完全性失语（非优势半球：体象障碍）', mark: 'mouth', fx: { bubble: 'global' } },
      { tag: '双眼', c: C_.cn, text: '向病灶侧凝视；大面积梗死可有意识障碍、脑疝', mark: 'eyeL', fx: { gaze: 'L' } }
    ],
    tip: '“中三偏”：大脑中动脉主干 = 三偏 + 失语。三偏来自内囊（深穿支），失语来自皮层支。',
    warn: '主干闭塞常是大面积脑梗死，脑水肿在发病后 4–5 天达高峰（p174；脑出血是 3–5 天），警惕脑疝，必要时去骨瓣减压。'
  },
  'mca-sup': {
    vessel: '左侧大脑中动脉上干（皮层支）', views: ['lat', 'cor'], inf: { lat: { mcaSup: 1 }, cor: { mcaL: .55 } }, areas: ['broca', 'motor'],
    site: '额叶和顶叶前部的外侧面：中央前回面部、上肢区，Broca 区',
    signs: [
      { tag: '对侧', c: C_.mot, text: '面部和上肢瘫痪重、下肢轻（面臂重腿轻），中枢性面舌瘫', mark: 'armR', fx: { motor: [['armR', 1], ['legR', .28]], face: 'R', tongue: 'R' } },
      { tag: '优势半球', c: C_.lang, text: 'Broca 失语：说不出，但听得懂', mark: 'mouth', fx: { bubble: 'broca' } },
      { tag: '对侧', c: C_.sen, text: '感觉障碍轻或无（25.12 原题：全身感觉正常）', mark: 'legR', fx: {} },
      { tag: '双眼', c: C_.cn, text: '可向病灶侧凝视（额叶眼区）', mark: 'eyeL', fx: { gaze: 'L' } }
    ],
    tip: '中央前回由上到下依次是下肢（在内侧面）、上肢、面部。上干只供外侧面，所以面、手重，腿轻。',
    warn: '25.12 仁济 20 分原题：右上肢 0 级、右下肢 4 级 + 失语 + 感觉正常 + 发病 24 h。答：左侧大脑中动脉皮层支（上干）。漏写“左侧”、把失语写成大脑前动脉、硬套“内囊三偏”都会丢分；已超 4.5 h，不能答“首选静脉溶栓”。',
    exam: '25.12 仁济 20 分原题'
  },
  'mca-inf': {
    vessel: '左侧大脑中动脉下干', views: ['lat', 'cor'], inf: { lat: { mcaInf: 1 }, cor: { mcaL: .4 } }, areas: ['wernicke', 'angular'],
    site: '颞叶外侧面（Wernicke 区）、顶下小叶（角回、缘上回）',
    signs: [
      { tag: '优势半球', c: C_.lang, text: 'Wernicke 失语：说得流利，却听不懂、答非所问', mark: 'mouth', fx: { bubble: 'wernicke' } },
      { tag: '对侧', c: C_.vis, text: '同向上象限盲（颞叶 Meyer 襻）', mark: 'eyeR', fx: { vf: 'supR' } },
      { tag: '特点', c: C_.mut, text: '通常没有偏瘫：别因为没有偏瘫就排除脑梗死', mark: 'armR', fx: {} },
      { tag: '非优势', c: C_.mut, text: '右侧受累：体象障碍、偏侧忽视、结构性失用', mark: 'top', fx: {} }
    ],
    tip: '上干管“说和动”（Broca + 运动区），下干管“听和看”（Wernicke + 视辐射下部）。',
    warn: '老年人突发“胡言乱语、听不懂话”而肢体不瘫，常被误认为精神异常或谵妄，要想到优势半球 MCA 下干梗死。'
  },
  lsa: {
    vessel: '左侧豆纹动脉（大脑中动脉深穿支）', views: ['lat', 'cor'], inf: { cor: { lsaL: 1 } }, areas: [],
    site: '壳核、苍白球外侧、尾状核体、内囊前肢和后肢上部',
    signs: [
      { tag: '对侧', c: C_.mot, text: '上下肢均等性偏瘫 + 中枢性面舌瘫（内囊）', mark: 'armR', fx: { motor: [['armR', 1], ['legR', 1]], face: 'R', tongue: 'R' } },
      { tag: '对侧', c: C_.sen, text: '可有偏身感觉障碍、同向偏盲（内囊后肢）', mark: 'trunkR', fx: { pt: [['bodyR', .5]], vf: 'homR', vfo: .5 } },
      { tag: '特点', c: C_.mut, text: '一般无失语等皮层症状；腔隙性梗死好发区', mark: 'top', fx: {} },
      { tag: '出血', c: 'var(--lesion)', text: '高血压脑出血最常破裂的血管：壳核出血（25.12 实考）', mark: 'top', fx: {} }
    ],
    tip: '豆纹动脉从大脑中动脉近端垂直发出，管径细、承受压力大，长期高血压后易形成微动脉瘤 → 破裂出血，或玻璃样变 → 腔隙性梗死。',
    warn: '内囊病灶的偏瘫上下肢程度相近（纤维密集），皮层病灶则按小人倒立分布出现“面臂重腿轻”或“腿重臂轻”。'
  },
  aca: {
    vessel: '左侧大脑前动脉', views: ['lat', 'med'], inf: { lat: { aca: 1 }, med: { aca: 1 } }, areas: ['para'],
    site: '额叶、顶叶内侧面（含旁中央小叶）及外侧面上缘',
    signs: [
      { tag: '对侧', c: C_.mot, text: '下肢瘫痪重于上肢（旁中央小叶）', mark: 'legR', fx: { motor: [['legR', 1], ['armR', .3]] } },
      { tag: '对侧', c: C_.sen, text: '下肢感觉障碍', mark: 'footR', fx: { pt: [['legR', .75]], deep: [['legR', .75]] } },
      { tag: '括约肌', c: C_.cn, text: '尿失禁或尿潴留（旁中央小叶排尿中枢，双侧受累更明显）', mark: 'trunkR', fx: {} },
      { tag: '额叶', c: C_.lang, text: '淡漠、反应迟钝、强握反射；优势侧可有经皮质运动性失语', mark: 'mouth', fx: { bubble: 'apathy' } }
    ],
    tip: '“前下肢”：大脑前动脉 = 下肢重 + 尿便障碍 + 精神症状。尿便障碍是最容易漏掉的判别点。',
    warn: '双侧大脑前动脉闭塞：双下肢瘫 + 尿失禁 + 无动性缄默，易误判为脊髓病变——但有强握、精神症状等额叶表现。'
  },
  pca: {
    vessel: '左侧大脑后动脉', views: ['lat', 'med'], inf: { lat: { pca: 1 }, med: { pca: 1, thal: .8 } }, areas: ['visual', 'thal'],
    site: '枕叶（距状沟视皮质）、颞叶内侧底面、丘脑（丘脑膝状体动脉等）',
    signs: [
      { tag: '对侧', c: C_.vis, text: '同向偏盲，黄斑回避（枕叶距状沟）', mark: 'eyeR', fx: { vf: 'homRmac' } },
      { tag: '优势半球', c: C_.lang, text: '失读（可不伴失写）', mark: 'top', fx: {} },
      { tag: '对侧', c: C_.sen, text: '丘脑受累：偏身感觉障碍、自发性疼痛（丘脑痛）', mark: 'trunkR', fx: { pt: [['bodyR', .6]], deep: [['bodyR', .6]] } },
      { tag: '双侧', c: C_.mut, text: '皮质盲（瞳孔对光反射正常）、记忆障碍', mark: 'eyeL', fx: {} }
    ],
    tip: '“后偏盲”：大脑后动脉 = 对侧同向偏盲。黄斑区有大脑中、后动脉双重供血，所以常“黄斑回避”。',
    warn: '皮质盲：双眼全盲但瞳孔对光反射正常（反射弧在外侧膝状体之前，未受累），24.12 名解。'
  },
  'basilar-tip': {
    vessel: '基底动脉顶端', views: ['med', 'cor'], inf: { med: { pca: 1, thal: 1 }, cor: { pcaL: 1, pcaR: 1 } }, areas: ['visual', 'thal'],
    site: '双侧大脑后动脉、小脑上动脉起始部：中脑、丘脑、枕叶、颞叶内侧',
    signs: [
      { tag: '中脑', c: C_.cn, text: '眼球运动障碍：垂直凝视麻痹、瞳孔异常', mark: 'eyeL', fx: { anim: 'vgaze' } },
      { tag: '网状结构', c: C_.mut, text: '意识障碍：嗜睡、昏睡', mark: 'top', fx: { eye: ['B', { ptosis: .42 }] } },
      { tag: '丘脑/颞叶', c: C_.lang, text: '记忆障碍、行为异常、幻觉', mark: 'top', fx: {} },
      { tag: '枕叶', c: C_.vis, text: '偏盲或皮质盲', mark: 'eyeR', fx: { vf: 'cortical' } },
      { tag: '特点', c: C_.mut, text: '常无明显肢体瘫痪', mark: 'armR', fx: {} }
    ],
    tip: '基底动脉尖 = 中脑 + 丘脑 + 枕叶：“眼、睡、忘、盲”。',
    warn: '24.12 分卷大题。突发意识障碍 + 眼动异常而四肢不瘫，要想到基底动脉尖，而不是代谢性脑病。'
  }
};

var WILLIS = [
  { tag: '组成', c: C_.aca, text: '双侧大脑前动脉 A1 段 + 前交通动脉', step: ['a1R', 'a1L', 'acom'] },
  { tag: '组成', c: '#d1503e', text: '双侧颈内动脉末端', step: ['icaR', 'icaL'] },
  { tag: '组成', c: C_.pca, text: '双侧后交通动脉 + 大脑后动脉 P1 段', step: ['pcomR', 'pcomL', 'p1R', 'p1L'] },
  { tag: '不属于', c: C_.mca, text: '大脑中动脉：选择题最常见的干扰项', step: ['mcaR', 'mcaL'], no: true },
  { tag: '动脉瘤', c: 'var(--lesion)', text: '好发（p189）：①后交通与颈内动脉连接处约 40%、②前交通与大脑前动脉分叉约 30%、③大脑中动脉第一分支处约 20%；④基底动脉尖等也可发生', step: [], spots: true }
];

var QUIZ = [
  { q: '65 岁男，发病 24 h，右上肢肌力 0 级、右下肢 4 级，右侧中枢性面舌瘫，不能说话、听指令差，全身感觉正常，CT 未见异常。定位于', o: ['左侧大脑前动脉', '左侧大脑中动脉皮层支（上干）', '左侧内囊（豆纹动脉）', '右侧大脑中动脉', '左侧大脑后动脉'], a: 1, why: '面臂重腿轻 + 失语 + 感觉正常 → 左侧（优势半球）大脑中动脉皮层支上干。内囊病灶应是均等性偏瘫、常有三偏；大脑前动脉是下肢重。', id: 'mca-sup', src: '25.12 仁济 20 分' },
  { q: '上题患者首要治疗的说法，正确的是', o: ['立即 rt-PA 静脉溶栓', '已超过 4.5 h 时间窗，不再静脉溶栓，予抗血小板、他汀等', '立即 20% 甘露醇 + 止血', '立即急诊开颅手术', '尿激酶动脉溶栓'], a: 1, why: '静脉溶栓时间窗 rt-PA ≤4.5 h、尿激酶 ≤6 h；发病 24 h 已超窗，答“首选溶栓”会扣分。', id: 'mca-sup', src: '25.12 坑' },
  { q: '对侧下肢瘫痪重于上肢，伴尿失禁和精神症状，最可能闭塞的血管是', o: ['大脑中动脉', '大脑前动脉', '大脑后动脉', '基底动脉', '小脑后下动脉'], a: 1, why: '中三偏、前下肢、后偏盲。旁中央小叶（下肢 + 排尿中枢）由大脑前动脉供血。', id: 'aca' },
  { q: '病灶侧单眼一过性黑矇伴对侧偏瘫，提示', o: ['椎-基底动脉系统 TIA', '颈内动脉系统病变', '大脑后动脉闭塞', '基底动脉尖综合征', '视网膜中央静脉阻塞'], a: 1, why: '眼动脉是颈内动脉的分支：单眼（同侧）+ 对侧偏瘫是颈内动脉的特征组合。', id: 'ica' },
  { q: 'Willis 环的组成不包括', o: ['前交通动脉', '后交通动脉', '大脑中动脉', '大脑前动脉', '颈内动脉末端'], a: 2, why: 'Willis 环 = 双侧 ACA（A1）+ 前交通 + 双侧颈内动脉末端 + 双侧后交通 + 双侧 PCA（P1）。大脑中动脉不在环上。', id: 'willis', src: '24.01 名解' },
  { q: '引起蛛网膜下腔出血的颅内动脉瘤最好发于', o: ['大脑中动脉皮层支', 'Willis 环及其主要分支（前交通、后交通分叉处）', '椎动脉颅外段', '豆纹动脉', '脑表面静脉'], a: 1, why: '约 85% 的 SAH 由动脉瘤破裂引起，好发于 Willis 环前部的分叉处。', id: 'willis', src: '25.12 仁济' },
  { q: '高血压脑出血最常破裂的血管是', o: ['大脑前动脉', '大脑中动脉的豆纹动脉', '大脑后动脉', '基底动脉', '前交通动脉'], a: 1, why: '豆纹动脉自大脑中动脉近端以直角发出，受压力冲击大，是壳核出血的责任血管。', id: 'lsa', src: '25.12 仁济' },
  { q: '对侧同向偏盲伴黄斑回避，病灶最可能在', o: ['视神经', '视交叉', '枕叶（大脑后动脉区）', '颞叶 Meyer 襻', '额叶'], a: 2, why: '枕叶视皮质由大脑后动脉供血，黄斑区还有大脑中动脉分支双重供血，故黄斑回避。', id: 'pca' },
  { q: '老年人突发言语流利但答非所问、不能执行口头指令，四肢活动正常。最可能的闭塞血管是', o: ['左侧大脑中动脉上干', '左侧大脑中动脉下干', '右侧大脑前动脉', '基底动脉', '左侧豆纹动脉'], a: 1, why: 'Wernicke 区在颞上回后部，由优势半球大脑中动脉下干供血；下干闭塞常无偏瘫。', id: 'mca-inf' },
  { q: '右侧上下肢瘫痪程度相同，伴右侧中枢性面舌瘫，无失语、无感觉障碍。病灶最可能在', o: ['左侧大脑中动脉皮层支', '左侧内囊（豆纹动脉区）', '左侧大脑前动脉', '右侧内囊', '左侧大脑后动脉'], a: 1, why: '内囊纤维密集，病灶引起的偏瘫上下肢程度相近；没有皮层症状（失语）提示深部小病灶。', id: 'lsa' },
  { q: '基底动脉尖综合征一般不出现', o: ['垂直凝视麻痹', '意识障碍', '皮质盲', '记忆障碍', '明显的偏瘫'], a: 4, why: '基底动脉尖供应中脑、丘脑、枕叶，典型表现为眼动、意识、记忆、视觉障碍，常无明显肢体瘫痪。', id: 'basilar-tip', src: '24.12 分卷' },
  { q: '大脑中动脉主干闭塞的典型表现是', o: ['对侧下肢瘫 + 尿失禁', '对侧三偏 + 优势半球失语', '同侧单眼黑矇', '交叉性瘫痪', '四肢瘫 + 意识清楚'], a: 1, why: '中三偏：主干闭塞累及皮层支和深穿支 → 对侧偏瘫、偏身感觉障碍、同向偏盲，优势半球有失语。', id: 'mca-main' }
];
