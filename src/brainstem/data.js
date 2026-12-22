/* 脑干交叉综合征：数据（I = 病灶侧，C = 对侧） */
var ITEMS = [
  { id: 'rule', name: '交叉性瘫痪原理', short: '交叉瘫原理', group: '原理', cap: '病灶侧脑神经周围性瘫 + 对侧肢体中枢性瘫' },
  { id: 'nuclei', name: '脑神经核在脑干的分布', short: '核团分布', group: '原理', cap: '中三四、桥五六七八、延九十十一十二', tourMs: 11000 },
  { id: 'weber', name: 'Weber 综合征', short: 'Weber', group: '中脑', cap: '中脑大脑脚：同侧动眼神经麻痹 + 对侧偏瘫' },
  { id: 'benedikt', name: 'Benedikt 综合征', short: 'Benedikt', group: '中脑', cap: '中脑红核：同侧动眼神经麻痹 + 对侧不自主运动' },
  { id: 'millard', name: 'Millard-Gubler 综合征', short: 'Millard-Gubler', group: '脑桥', cap: '脑桥腹外侧：同侧展、面神经瘫 + 对侧偏瘫' },
  { id: 'foville', name: 'Foville 综合征', short: 'Foville', group: '脑桥', cap: '脑桥腹内侧：同侧展、面神经瘫 + 双眼向病灶对侧凝视 + 对侧偏瘫' },
  { id: 'raymond', name: '脑桥被盖下部综合征（Raymond-Cestan）', short: '被盖下部', group: '脑桥', cap: '脑桥背外侧：眩晕眼震 + 同侧展、面神经瘫 + 交叉性感觉障碍 + Horner + 共济失调，无偏瘫' },
  { id: 'onehalf', name: '一个半综合征', short: '一个半', group: '脑桥', cap: '脑桥被盖 PPRF/展神经核 + 同侧内侧纵束' },
  { id: 'lockedin', name: '闭锁综合征', short: '闭锁', group: '脑桥', cap: '双侧脑桥基底部：意识清醒，四肢瘫，只能眨眼和上下看' },
  { id: 'dejerine', name: '延髓内侧综合征（Dejerine）', short: '延髓内侧', group: '延髓', cap: '同侧舌肌瘫萎缩 + 对侧偏瘫 + 对侧深感觉障碍' },
  { id: 'wallenberg', name: 'Wallenberg 综合征', short: 'Wallenberg', group: '延髓', cap: '延髓背外侧（PICA/椎动脉）：晕、呛、歪、Horner、交叉性痛温觉障碍' }
];

var SYN = {
  weber: {
    alias: '大脑脚综合征 · Weber syndrome', level: 'mid', lesion: 'weber',
    site: '中脑腹侧：大脑脚底（锥体束）+ 穿出的动眼神经根', artery: '大脑后动脉的中脑支；教材 p15：多见于小脑幕裂孔疝（钩回疝）压迫',
    signs: [
      { side: 'I', text: '上睑下垂、瞳孔散大、眼球外下斜视', st: ['iiiN'], c: 'var(--cn)', mark: 'eyeI', fx: { eye: { s: 'I', ptosis: .78, pupil: 3.3, out: 3.2, dy: 2.4 } } },
      { side: 'C', text: '中枢性面舌瘫（下半面瘫，伸舌偏向对侧）', st: ['crus'], c: 'var(--mot)', mark: 'mouth', fx: { face: { s: 'C', k: 'cent' }, tongue: { dev: 'C' } } },
      { side: 'C', text: '上下肢中枢性瘫（偏瘫）', st: ['crus'], c: 'var(--mot)', mark: 'armC', fx: { motor: ['limbsC'] } }
    ],
    tip: '中脑管 Ⅲ、Ⅳ。“瞳孔散大的偏瘫”先想中脑：动眼神经根从大脑脚内侧穿出，正好挨着锥体束。',
    warn: '教材 p15：Weber 综合征多见于小脑幕裂孔疝。所以同侧瞳孔散大 + 对侧偏瘫，再伴剧烈头痛、呕吐、意识障碍进行性加重时，先按脑疝抢救；突发起病、无颅高压表现时才想中脑梗死。',
    exam: '错题本 0002 原题'
  },
  benedikt: {
    alias: '红核综合征 · Benedikt syndrome', level: 'mid', lesion: 'benedikt',
    site: '中脑被盖腹内侧：动眼神经、红核、黑质、内侧丘系（锥体束未受累）', artery: '大脑后动脉 / 基底动脉的中脑旁正中支',
    signs: [
      { side: 'I', text: '动眼神经麻痹（上睑下垂、瞳孔散大、外下斜视）', st: ['iiiN', 'iii'], c: 'var(--cn)', mark: 'eyeI', fx: { eye: { s: 'I', ptosis: .78, pupil: 3.3, out: 3.2, dy: 2.4 } } },
      { side: 'C', text: '震颤、强直（黑质），或舞蹈、手足徐动、共济失调（红核）', st: ['rn', 'sn'], c: '#b0523a', mark: 'handC', fx: { tremor: 'C' } },
      { side: 'C', text: '偏身深感觉和精细触觉障碍', st: ['ml'], c: 'var(--dcml)', mark: 'legC', fx: { deep: ['bodyC'] } }
    ],
    tip: 'Weber 在“脚”（腹侧大脑脚）→ 偏瘫；Benedikt 在“被盖”（红核）→ 不自主运动。',
    warn: '没有偏瘫：锥体束未受累（教材 p15）。动眼神经麻痹 + 对侧偏瘫 → Weber；动眼神经麻痹 + 对侧震颤/不自主运动 → Benedikt。'
  },
  millard: {
    alias: '脑桥腹外侧综合征 · Millard-Gubler syndrome', level: 'pons', lesion: 'millard',
    site: '脑桥下部腹外侧：展神经根、面神经根（核）、锥体束', artery: '多见于小脑下前动脉阻塞（基底动脉短旋支也可）',
    signs: [
      { side: 'I', text: '眼球不能外展（内斜视、复视）', st: ['viN'], c: 'var(--cn)', mark: 'eyeI', fx: { eye: { s: 'I', inward: 2.8 } } },
      { side: 'I', text: '周围性面瘫：额纹消失、闭眼不能、口角偏向健侧', st: ['viiG'], c: 'var(--cn)', mark: 'faceI', fx: { face: { s: 'I', k: 'peri' } } },
      { side: 'C', text: '上下肢中枢性瘫（偏瘫）', st: ['cst'], c: 'var(--mot)', mark: 'armC', fx: { motor: ['limbsC'] } },
      { side: 'C', text: '偏身感觉障碍', st: ['ml', 'stt'], c: 'var(--stt)', mark: 'trunkC', fx: { pt: ['bodyC'], ptv: .55 } }
    ],
    tip: '脑桥管 Ⅴ、Ⅵ、Ⅶ、Ⅷ。“不能外展 + 周围性面瘫 + 对侧偏瘫”直接定位脑桥。',
    warn: '面瘫是周围性的（损伤面神经核/根本身），所以额纹也消失；而对侧肢体瘫是中枢性的。',
    exam: '错题本 0001 原题'
  },
  foville: {
    alias: '脑桥腹内侧综合征（福维尔综合征）· Foville syndrome', level: 'pons', lesion: 'foville',
    site: '脑桥腹内侧：展神经、面神经、脑桥侧视中枢（PPRF）、内侧纵束、锥体束', artery: '脑桥旁正中动脉（基底动脉分支）阻塞',
    signs: [
      { side: 'I', text: '病灶侧眼球不能外展', st: ['vi', 'viN'], c: 'var(--cn)', mark: 'eyeI', fx: { eye: { s: 'I', inward: 1.2 } } },
      { side: 'I', text: '周围性面瘫：额纹消失、闭眼不能', st: ['vii', 'viiG'], c: 'var(--cn)', mark: 'faceI', fx: { face: { s: 'I', k: 'peri' } } },
      { side: 'B', text: '双眼不能看向病灶侧 → 向病灶对侧凝视', st: ['pprf', 'mlf'], c: 'var(--cn)', mark: 'eyeC', fx: { gaze: 'C' } },
      { side: 'C', text: '上下肢中枢性瘫（偏瘫）', st: ['cst'], c: 'var(--mot)', mark: 'armC', fx: { motor: ['limbsC'] } }
    ],
    tip: '脑桥侧视中枢坏了，眼睛“看不了病灶侧”，于是凝视瘫痪侧。对比：皮质/内囊的破坏性病灶双眼凝视病灶侧。',
    warn: '与 Millard-Gubler 都有同侧展神经瘫、周围性面瘫和对侧偏瘫。区别只看两点：多出“双眼向病灶对侧凝视”的是 Foville；多出对侧偏身感觉障碍的是 Millard-Gubler（教材 p13–14）。'
  },
  raymond: {
    alias: '脑桥背外侧部损害 · Raymond-Cestan syndrome', level: 'pons', lesion: 'raymond',
    site: '脑桥被盖（背外侧）：前庭神经核、展神经核、面神经核、内侧纵束、小脑中脚、脊髓丘脑侧束、内侧丘系', artery: '小脑上动脉或小脑下前动脉阻塞（又称小脑上动脉综合征）',
    signs: [
      { side: 'I', text: '眩晕、呕吐、眼球震颤', st: ['vest'], c: 'var(--vis)', mark: 'top', fx: { nyst: true } },
      { side: 'I', text: '眼球不能外展 + 面肌麻痹', st: ['vi', 'vii'], c: 'var(--cn)', mark: 'faceI', fx: { face: { s: 'I', k: 'peri' } } },
      { side: 'B', text: '双眼不能看向病灶侧', st: ['pprf', 'mlf'], c: 'var(--cn)', mark: 'eyeC', fx: { gaze: 'C' } },
      { side: 'I', text: '面部痛温觉缺失', st: ['sp5'], c: 'var(--stt)', mark: 'faceI', fx: { pt: ['faceI'] } },
      { side: 'C', text: '偏身痛温觉、触觉、位置觉障碍', st: ['stt', 'ml'], c: 'var(--stt)', mark: 'trunkC', fx: { pt: ['bodyC'], deep: ['bodyC'] } },
      { side: 'I', text: 'Horner 征', st: ['symp'], c: 'var(--sym)', mark: 'eyeI', fx: { eye: { s: 'I', ptosis: .32, pupil: 1.0 } } },
      { side: 'I', text: '偏身共济失调', st: ['mcp'], c: 'var(--cb)', mark: 'handI', fx: { ataxia: 'I' } }
    ],
    tip: '把它当成“高一层的 Wallenberg”：同样有眩晕、交叉性感觉障碍、Horner、共济失调；没有吞咽困难、声嘶，换成展、面神经瘫和侧视麻痹。',
    warn: '病灶在被盖（背侧），基底部的锥体束没坏，所以没有偏瘫。有偏瘫就回到 Millard-Gubler 或 Foville。'
  },
  onehalf: {
    alias: 'One-and-a-half syndrome', level: 'pons', lesion: 'onehalf',
    site: '一侧脑桥被盖：PPRF/展神经核 + 同侧内侧纵束（MLF）', artery: '基底动脉旁正中支（老年）；年轻人多见于多发性硬化',
    signs: [
      { side: 'I', text: '病灶侧眼：向左向右都动不了（“一个”）', st: ['vi', 'pprf'], c: 'var(--cn)', mark: 'eyeI', fx: { anim: 'onehalf' } },
      { side: 'C', text: '对侧眼：不能内收（“半个”），只能外展，外展时有眼震', st: ['mlf'], c: 'var(--cn)', mark: 'eyeC', fx: {} },
      { side: 'B', text: '垂直眼动和辐辏反射保留', st: [], c: 'var(--mut)', mark: 'top', fx: {} }
    ],
    tip: '“一个”= 同侧 PPRF/展神经核：双眼都不能看向病灶侧；“半个”= 同侧 MLF：看向对侧时病灶侧眼不能内收。',
    warn: '25.12 实考。整个水平注视只剩下一个动作：对侧眼外展。'
  },
  lockedin: {
    alias: 'Locked-in syndrome', level: 'pons', lesion: 'lockedin',
    site: '双侧脑桥基底部（锥体束、皮质脑干束）', artery: '基底动脉脑桥分支双侧闭塞',
    signs: [
      { side: 'B', text: '意识清醒，能听懂（被盖网状结构保留）', st: [], c: 'var(--ok)', mark: 'top', fx: {} },
      { side: 'B', text: '四肢瘫（双侧锥体束）', st: ['cst'], c: 'var(--mot)', mark: 'armR', fx: { motor: ['limbsR', 'limbsL'] } },
      { side: 'B', text: '不能说话、吞咽，双侧面瘫，眼球不能水平运动（双侧皮质脑干束）', st: ['cst'], c: 'var(--mot)', mark: 'mouth', fx: { face: { s: 'B', k: 'cent' } } },
      { side: 'B', text: '只能靠眨眼和垂直眼动表达', st: [], c: 'var(--cn)', mark: 'eyeL', fx: { anim: 'vertical' } }
    ],
    tip: '“醒着却被锁住”：能睁眼、上下看，可用眼球上下运动回答问题（动眼、滑车神经功能保留）；脑电图正常或仅轻度慢波，可与昏迷区别。',
    warn: '不是昏迷，也不是无动性缄默症：患者意识清楚。'
  },
  dejerine: {
    alias: 'Dejerine 综合征 · Medial medullary syndrome', level: 'med', lesion: 'dejerine',
    site: '延髓内侧：锥体、内侧丘系、舌下神经根', artery: '椎动脉及其分支，或基底动脉后部血管阻塞',
    signs: [
      { side: 'I', text: '舌肌瘫痪、萎缩，伸舌偏向病灶侧', st: ['xii', 'xiiN'], c: 'var(--cn)', mark: 'mouth', fx: { tongue: { dev: 'I', atrophy: 'I' } } },
      { side: 'C', text: '上下肢中枢性瘫（面部不受累）', st: ['pyr'], c: 'var(--mot)', mark: 'armC', fx: { motor: ['limbsC'] } },
      { side: 'C', text: '上下肢触觉、位置觉、振动觉障碍', st: ['ml'], c: 'var(--dcml)', mark: 'legC', fx: { deep: ['bodyC'] } }
    ],
    tip: '“舌歪向瘫侧”：核下性舌瘫时舌尖偏向病灶侧，并有萎缩和纤颤。',
    warn: '面部不瘫：支配面神经核的皮质脑干纤维在脑桥就已离开锥体束。'
  },
  wallenberg: {
    alias: '延髓背外侧综合征 · Lateral medullary syndrome', level: 'med', lesion: 'wallenberg',
    site: '延髓背外侧', artery: '小脑后下动脉（PICA）或椎动脉',
    signs: [
      { side: 'I', text: '眩晕、恶心呕吐、眼球震颤', st: ['vest'], c: 'var(--vis)', mark: 'top', fx: { nyst: true } },
      { side: 'I', text: '吞咽困难、饮水呛咳、声嘶；同侧软腭上提差、咽反射消失', st: ['amb', 'ixx'], c: 'var(--cn)', mark: 'throat', fx: {} },
      { side: 'I', text: '同侧肢体共济失调（指鼻不准）', st: ['icp', 'scb'], c: 'var(--cb)', mark: 'handI', fx: { ataxia: 'I' } },
      { side: 'I', text: '同侧 Horner 征（瞳孔小、眼裂小、少汗）', st: ['symp'], c: 'var(--sym)', mark: 'eyeI', fx: { eye: { s: 'I', ptosis: .32, pupil: 1.0 } } },
      { side: 'I', text: '同侧面部痛温觉减退', st: ['sp5'], c: 'var(--stt)', mark: 'faceI', fx: { pt: ['faceI'] } },
      { side: 'C', text: '对侧躯干和肢体痛温觉减退', st: ['stt'], c: 'var(--stt)', mark: 'trunkC', fx: { pt: ['bodyC'] } }
    ],
    tip: '五件套：晕（前庭核）、呛（疑核）、歪（小脑下脚）、Horner（交感纤维）、交叉性痛温觉障碍（面同侧、身对侧）。',
    warn: '一般没有偏瘫：锥体在腹内侧，PICA 只供背外侧。24.01、25.12 两次 20 分大题，常与“发病 <4.5 h 首选 rt-PA 静脉溶栓及适应证”一起考。',
    exam: '24.01 / 25.12 20 分大题'
  }
};

// 交叉瘫原理：病灶预设
var RULE = [
  { k: 'cap', name: '内囊', cn: '无（面舌瘫在对侧，中枢性）', limb: '对侧', sum: '纯对侧“三偏”：偏瘫 + 偏身感觉障碍 + 同向偏盲',
    fx: { motor: ['limbsC'], face: { s: 'C', k: 'cent' }, tongue: { dev: 'C' }, pt: ['bodyC'], ptv: .5 } },
  { k: 'mid', name: '中脑', cn: '同侧 Ⅲ（周围性）', limb: '对侧', sum: '同侧动眼神经麻痹 + 对侧偏瘫（Weber）',
    fx: { eye: { s: 'I', ptosis: .78, pupil: 3.3, out: 3.2, dy: 2.4 }, motor: ['limbsC'], face: { s: 'C', k: 'cent' } } },
  { k: 'pons', name: '脑桥', cn: '同侧 Ⅵ、Ⅶ（周围性）', limb: '对侧', sum: '同侧展、面神经瘫 + 对侧偏瘫（Millard-Gubler）',
    fx: { eye: { s: 'I', inward: 2.8 }, face: { s: 'I', k: 'peri' }, motor: ['limbsC'] } },
  { k: 'med', name: '延髓', cn: '同侧 Ⅻ（周围性）', limb: '对侧', sum: '同侧舌下神经瘫 + 对侧偏瘫（延髓内侧综合征）',
    fx: { tongue: { dev: 'I', atrophy: 'I' }, motor: ['limbsC'] } },
  { k: 'cord', name: '颈髓（一侧）', cn: '无', limb: '同侧', sum: '锥体交叉以下：肢体瘫在病灶同侧，没有脑神经瘫',
    fx: { motor: ['limbsI'] } }
];

var NUCLEI = [
  ['Ⅲ 动眼', '中脑（上丘）', '脚间窝', '上睑提肌及内、上、下直肌、下斜肌；瞳孔括约肌', '上睑下垂、外下斜视、瞳孔散大'],
  ['Ⅳ 滑车', '中脑（下丘）', '中脑背侧（唯一从背侧出脑）', '上斜肌（眼向下外）', '下楼梯时复视'],
  ['Ⅴ 三叉', '脑桥（脊束核下延至颈髓）', '脑桥基底外侧', '面部感觉、咀嚼肌、角膜反射传入', '面部感觉减退、张口下颌偏向患侧'],
  ['Ⅵ 展', '脑桥下部（面神经丘深面）', '延髓脑桥沟内侧', '外直肌', '眼球不能外展、内斜视'],
  ['Ⅶ 面', '脑桥下部', '延髓脑桥沟外侧（脑桥小脑角）', '面部表情肌；舌前 2/3 味觉；泪腺、唾液腺', '周围性面瘫'],
  ['Ⅷ 前庭蜗', '脑桥延髓交界（第四脑室底外侧）', '脑桥小脑角', '听觉、平衡', '耳鸣耳聋、眩晕眼震'],
  ['Ⅸ 舌咽', '延髓（疑核、孤束核）', '橄榄后沟', '咽部感觉、舌后 1/3 味觉、咽反射传入', '咽反射减弱'],
  ['Ⅹ 迷走', '延髓（疑核、迷走背核）', '橄榄后沟', '软腭、咽喉肌；内脏', '吞咽困难、声嘶、悬雍垂偏向健侧'],
  ['Ⅺ 副', '延髓 + 颈髓 C1–C5 前角', '橄榄后沟 + 颈髓', '胸锁乳突肌、斜方肌', '转头无力、耸肩无力'],
  ['Ⅻ 舌下', '延髓（舌下神经三角深面）', '锥体与橄榄之间（前外侧沟）', '舌肌', '伸舌偏向患侧、舌肌萎缩纤颤']
];

var QUIZ = [
  { q: '男，58 岁，左侧眼球不能外展、左侧周围性面瘫，右侧肢体中枢性偏瘫。病变位于', o: ['中脑', '脑桥', '延髓', '内囊'], a: 1, why: '展神经（Ⅵ）和面神经（Ⅶ）的核都在脑桥：同侧脑神经周围性瘫 + 对侧偏瘫 = 脑桥交叉瘫（Millard-Gubler）。', id: 'millard', src: '错题本 0001' },
  { q: '男，60 岁，病灶侧瞳孔散大、上睑下垂、眼球向外下斜视，对侧肢体中枢性偏瘫。病变位于', o: ['中脑', '脑桥', '延髓', '内囊'], a: 0, why: '动眼神经（Ⅲ）在中脑。动眼神经麻痹 + 对侧偏瘫 = Weber 综合征（大脑脚）。', id: 'weber', src: '错题本 0001 变式' },
  { q: '男，62 岁，病灶侧瞳孔散大、动眼神经麻痹，对侧中枢性偏瘫。这是', o: ['Wallenberg 综合征', 'Weber 综合征', 'Millard-Gubler 综合征', 'Foville 综合征'], a: 1, why: 'Weber = 中脑大脑脚：同侧动眼神经麻痹 + 对侧偏瘫。Foville、Millard-Gubler 在脑桥，Wallenberg 在延髓。', id: 'weber', src: '错题本 0002' },
  { q: '患者眩晕、恶心，病灶侧 Horner 征、病灶侧吞咽困难，对侧躯干肢体痛温觉缺失。最可能是', o: ['Weber 综合征', 'Millard-Gubler 综合征', '延髓内侧综合征', 'Wallenberg 综合征', '闭锁综合征'], a: 3, why: '延髓背外侧综合征：前庭核（眩晕）、疑核（吞咽困难）、交感纤维（Horner）、脊髓丘脑束（对侧痛温觉）。', id: 'wallenberg', src: '错题本 0002 变式' },
  { q: 'Wallenberg 综合征最常见的责任血管是', o: ['基底动脉', '小脑后下动脉或椎动脉', '大脑后动脉', '小脑上动脉', '脊髓前动脉'], a: 1, why: '延髓背外侧由小脑后下动脉（PICA）供血，椎动脉闭塞也可引起。', id: 'wallenberg' },
  { q: '下列哪项不是 Wallenberg 综合征的表现', o: ['眩晕、眼球震颤', '同侧 Horner 征', '对侧肢体中枢性偏瘫', '吞咽困难、声音嘶哑', '交叉性痛温觉障碍'], a: 2, why: '锥体位于延髓腹内侧，不在 PICA 供血区，所以一般没有偏瘫。', id: 'wallenberg' },
  { q: '一侧眼球水平注视时既不能内收也不能外展，另一眼不能内收、但可以外展并伴眼震。诊断是', o: ['核间性眼肌麻痹', 'Foville 综合征', '一个半综合征', 'Millard-Gubler 综合征', 'Parinaud 综合征'], a: 2, why: '一侧 PPRF/展神经核（双眼不能看向病灶侧）+ 同侧 MLF（病灶侧眼不能内收）= 一个半综合征（25.12 实考）。', id: 'onehalf', src: '25.12 实考' },
  { q: '患者意识清楚，四肢瘫，不能讲话和吞咽，只能用眨眼和眼球上下运动示意。病变部位是', o: ['中脑被盖', '双侧脑桥基底部', '延髓背外侧', '双侧内囊', '丘脑'], a: 1, why: '闭锁综合征：双侧脑桥基底部（基底动脉闭塞），锥体束和皮质脑干束全断，网状结构保留所以意识清醒。', id: 'lockedin' },
  { q: '伸舌偏左、左侧舌肌萎缩，右侧上下肢中枢性瘫痪，右侧位置觉和振动觉减退，面部正常。病灶位于', o: ['左侧延髓内侧', '右侧延髓内侧', '左侧延髓背外侧', '左侧脑桥', '右侧内囊'], a: 0, why: '舌下神经（核下性）瘫在病灶侧 → 左；对侧偏瘫 + 对侧深感觉障碍 → 锥体 + 内侧丘系受损：左侧延髓内侧综合征。', id: 'dejerine' },
  { q: '脑干病变最具定位意义的瘫痪形式是', o: ['三偏', '交叉性瘫痪：病灶侧脑神经周围性瘫 + 对侧肢体中枢性瘫', '截瘫', '单瘫', '四肢弛缓性瘫'], a: 1, why: '脑神经核在脑干、锥体束要到延髓下端才交叉，所以脑干病变出现“同侧脑神经 + 对侧肢体”。内囊病变则是纯对侧的三偏。', id: 'rule' },
  { q: '下列哪对脑神经的核位于延髓', o: ['三叉神经', '展神经', '面神经', '舌下神经', '动眼神经'], a: 3, why: '中三四、桥五六七八、延九十十一十二。', id: 'nuclei' },
  { q: '右侧偏瘫 + 右侧中枢性面舌瘫 + 右侧偏身感觉障碍 + 右侧同向偏盲，病灶最可能在', o: ['左侧内囊', '右侧内囊', '左侧脑桥', '右侧中脑', '左侧延髓'], a: 0, why: '三偏且全部在同一侧、没有交叉的脑神经瘫 → 对侧（左侧）内囊。', id: 'rule' },
  { q: '左眼不能外展，左侧周围性面瘫，双眼向右凝视、不能向左看，右侧肢体偏瘫。最可能是', o: ['左侧 Weber 综合征', '左侧 Foville 综合征', '右侧 Foville 综合征', '左侧 Wallenberg 综合征', '右侧内囊出血'], a: 1, why: '左侧脑桥腹内侧受损：左展、面神经瘫 + 左侧 PPRF 受损（不能向左看，双眼凝视右侧）+ 右侧偏瘫（p14）。没有侧视麻痹的是 Millard-Gubler。', id: 'foville' },
  { q: '眩晕、眼震，左眼不能外展、左侧面肌麻痹，左侧面部和右侧偏身痛温觉减退，左侧 Horner 征和共济失调，肢体肌力正常、无吞咽困难。最可能是', o: ['左侧 Wallenberg 综合征', '左侧 Millard-Gubler 综合征', '左侧脑桥被盖下部综合征', '左侧 Foville 综合征', '左侧延髓内侧综合征'], a: 2, why: '有展、面神经瘫 → 在脑桥；没有偏瘫 → 在被盖（背外侧）而不在基底部：脑桥被盖下部综合征（Raymond-Cestan，p14）。Wallenberg 在延髓，会有吞咽困难、声嘶而没有展、面神经瘫。', id: 'raymond' },
  { q: '病灶侧动眼神经麻痹，对侧肢体震颤和不自主运动，对侧深感觉减退。病变在', o: ['中脑大脑脚', '中脑被盖红核', '脑桥基底', '延髓背外侧', '丘脑'], a: 1, why: 'Benedikt（红核）综合征：动眼神经根穿过红核；红核受损 → 对侧不自主运动；内侧丘系 → 对侧深感觉障碍。', id: 'benedikt' }
];
