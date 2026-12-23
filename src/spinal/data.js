/* 脊髓定位：体征操作 ops = [类型, ...]
   ['motor'|'lmn'|'pt'|'deep', 区域[], 强度] · ['band', 类型, 侧, y1, y2, 强度] · ['ataxia', 侧] · ['horner', 'B'|'L'|'R']
   人形躯干高度：T2≈140 T4≈165 T6≈188 T8≈208 T10≈232 T12≈268 */
var K = { mot: 'var(--mot)', lmn: 'var(--org)', dc: 'var(--dcml)', st: 'var(--stt)', sy: 'var(--sym)', cn: 'var(--cn)', mut: 'var(--mut)', cb: 'var(--cb)', ok: 'var(--ok)' };
function PT(y1, sides, legs) { var o = []; (sides || ['R', 'L']).forEach(function (s) { o.push(['band', 'pt', s, y1, 280, 1]); if (legs !== false) o.push(['pt', ['leg' + s], 1]); }); return o; }
function DP(y1, sides, v) { var o = []; (sides || ['R', 'L']).forEach(function (s) { o.push(['band', 'deep', s, y1, 280, v || 1]); o.push(['deep', ['leg' + s], v || 1]); }); return o; }

var ITEMS = [
  { id: 'tracts', name: '三条传导束在哪里交叉', short: '三条传导束', group: '原理', cap: '深感觉延髓交叉、痛温觉脊髓交叉、运动束延髓已交叉' },
  { id: 'transverse', name: '脊髓横贯性损害（急性脊髓炎）', short: '横贯性', group: '横断面', cap: '截瘫 + 感觉平面 + 尿潴留；早期脊髓休克为软瘫' },
  { id: 'hemisection', name: '脊髓半切综合征（Brown-Séquard）', short: '半切', group: '横断面', cap: '同侧瘫 + 同侧深感觉障碍 + 对侧痛温觉障碍' },
  { id: 'anterior', name: '脊髓前动脉综合征', short: '前动脉', group: '横断面', cap: '前 2/3：截瘫 + 痛温觉消失，深感觉保留' },
  { id: 'posterior', name: '后索损害（感觉性共济失调）', short: '后索', group: '横断面', cap: '深感觉障碍 + Romberg 征阳性' },
  { id: 'scd', name: '脊髓亚急性联合变性', short: '亚急性联合变性', group: '横断面', cap: '维生素 B₁₂ 缺乏：后索 + 侧索 + 周围神经' },
  { id: 'syrinx', name: '脊髓空洞症', short: '空洞症', group: '横断面', cap: '披肩样节段性分离性感觉障碍 + 手肌萎缩' },
  { id: 'als', name: '肌萎缩侧索硬化（ALS）', short: 'ALS', group: '横断面', cap: '前角 + 侧索：上下运动神经元损害并存，无感觉障碍' },
  { id: 'levels', name: '脊髓节段定位', short: '节段定位', group: '纵向', cap: '高颈髓、颈膨大、胸髓、腰膨大、圆锥、马尾', tourMs: 30000 },
  { id: 'compress', name: '髓内 vs 髓外压迫', short: '髓内 vs 髓外', group: '纵向', cap: '髓内向下避马鞍；髓外向上根痛剧', tourMs: 20000 }
];

var CS = {
  transverse: {
    level: '胸髓 T4', lesion: 'transverse', hl: ['dc', 'lcst', 'stt', 'scb', 'vh', 'awc'],
    signs: [
      { tag: '双侧', c: K.lmn, text: '截瘫：早期脊髓休克，弛缓性瘫、反射消失（2–4 周）', mark: 'legR', ops: [['lmn', ['legR', 'legL'], 1]] },
      { tag: '双侧', c: K.st, text: 'T4（乳头）平面以下深浅感觉全部消失，平面上缘束带感', mark: 'trunkL', ops: PT(165).concat(DP(165, null, .85)) },
      { tag: '自主神经', c: K.sy, text: '早期尿潴留；平面以下少汗或无汗', mark: 'trunkR', ops: [] },
      { tag: '恢复期', c: K.mot, text: '转为痉挛性瘫：肌张力↑、腱反射↑、病理征阳性', mark: 'legL', ops: [['lmn', ['legR', 'legL'], 0], ['motor', ['legR', 'legL'], 1]] }
    ],
    tip: '病前 1～2 周常有感染或接种史，数小时至 2～3 天达高峰。以胸髓最常见（p320；题库多写 T3–T5）。压颈试验多通畅；MRI 最有诊断意义：病变节段脊髓增粗、T2 高信号；急性期甲泼尼龙 500～1000 mg/d 冲击。',
    warn: '休克期的软瘫别当成下运动神经元损害：有感觉平面 + 尿潴留 → 脊髓。',
    exam: '25.12 仁济 10 分简答'
  },
  hemisection: {
    level: '胸髓 T10（左侧半切）', lesion: 'hemisection', side: 'L', hl: ['lcst_L', 'dc_L', 'stt_L', 'dh_L', 'vh_L', 'scb_L'],
    signs: [
      { tag: '同侧', c: K.mot, text: '病灶平面以下上运动神经元瘫（皮质脊髓侧束）', mark: 'legL', st: ['lcst_L'], ops: [['motor', ['legL'], 1]] },
      { tag: '同侧', c: K.dc, text: '平面以下深感觉障碍：位置觉、振动觉（后索）', mark: 'footL', st: ['dc_L'], ops: DP(232, ['L']) },
      { tag: '对侧', c: K.st, text: '低 1–2 个节段以下痛温觉障碍（脊髓丘脑束）', mark: 'legR', st: ['stt_L'], ops: PT(250, ['R']) },
      { tag: '同侧', c: K.cn, text: '病灶节段：根性痛、节段性全部感觉缺失带', mark: 'trunkL', st: ['dh_L'], ops: [['band', 'pt', 'L', 224, 238, 1]] }
    ],
    tip: '同运动、同深感觉、对侧痛温。深感觉纤维进脊髓后在同侧后索上行、到延髓才交叉；痛温觉纤维在后角换元后 1–2 个节段内经白质前连合交叉。',
    warn: '对侧痛温觉障碍的上界比病灶低 1–2 个节段。髓外硬膜内肿瘤（神经鞘瘤、脊膜瘤）最常出现半切表现。',
    exam: '25.12 临床 + 仁济双考'
  },
  anterior: {
    level: '胸髓 T6', lesion: 'anterior', hl: ['lcst', 'stt', 'vh', 'awc', 'acst'], keep: ['dc_L', 'dc_R'], art: true,
    signs: [
      { tag: '双侧', c: K.mot, text: '截瘫（皮质脊髓束、前角；早期可为软瘫）', mark: 'legR', ops: [['motor', ['legR', 'legL'], 1]] },
      { tag: '双侧', c: K.st, text: 'T6（剑突）平面以下痛温觉消失', mark: 'trunkL', ops: PT(188) },
      { tag: '保留', c: K.ok, text: '深感觉（位置觉、振动觉）保留：后索由脊髓后动脉供血', mark: 'footL', ops: [] },
      { tag: '自主神经', c: K.sy, text: '尿便障碍', mark: 'trunkR', ops: [] }
    ],
    tip: '前动前 2/3，后动后 1/3。前动脉综合征 = 截瘫 + 分离性感觉障碍（痛温觉没了、深感觉还在）。',
    warn: '同为分离性感觉障碍：前动脉综合征急性起病、有截瘫；脊髓空洞症慢性起病、呈节段性披肩样分布。'
  },
  posterior: {
    level: '腰骶髓（双侧后索）', lesion: 'posterior', hl: ['dc'],
    signs: [
      { tag: '双侧', c: K.dc, text: '深感觉减退：位置觉、振动觉差，踩棉花感', mark: 'footL', ops: [['deep', ['legR', 'legL'], 1], ['deep', ['footR', 'footL'], 1]] },
      { tag: '双侧', c: K.cb, text: '感觉性共济失调：闭目难立征阳性，夜间加重', mark: 'handR', ops: [['ataxia', 'R'], ['ataxia', 'L']] },
      { tag: '特点', c: K.mut, text: '肌力正常；腱反射减弱（反射弧传入支受损）', mark: 'legR', ops: [] },
      { tag: '病因', c: K.mut, text: '脊髓痨（神经梅毒）、亚急性联合变性等', mark: 'top', ops: [] }
    ],
    tip: 'Romberg 阳性 = 睁眼站得稳、闭眼就倒：平时靠视觉代偿缺失的深感觉。',
    warn: '小脑性共济失调睁眼闭眼都不稳，不按 Romberg 阳性判（25.12 仁济：闭目难立征阳性不属于小脑性共济失调）。'
  },
  scd: {
    level: '颈胸髓（后索 + 侧索）', lesion: 'scd', hl: ['dc', 'lcst'],
    signs: [
      { tag: '后索', c: K.dc, text: '双下肢深感觉障碍、踩棉花感、Romberg 征阳性', mark: 'footL', ops: [['deep', ['legR', 'legL'], 1], ['deep', ['armR', 'armL'], .35]] },
      { tag: '侧索', c: K.mot, text: '双下肢痉挛性无力、病理征阳性', mark: 'legR', ops: [['motor', ['legR', 'legL'], 1]] },
      { tag: '周围神经', c: K.st, text: '手套-袜套样感觉异常', mark: 'handR', ops: [['pt', ['handR', 'handL', 'footR', 'footL'], 1]] },
      { tag: '病因', c: K.mut, text: '维生素 B₁₂ 缺乏：胃大部切除、萎缩性胃炎、长期素食、笑气滥用；常合并巨幼细胞贫血', mark: 'top', ops: [] }
    ],
    tip: '“联合” = 后索 + 侧索（+ 周围神经）。MRI 轴位可见后索“倒 V 字”征。治疗：大剂量维生素 B₁₂ 肌注。',
    warn: '只补叶酸、不补 B₁₂ 会加重神经损害。周围神经同时受累时，腱反射可减弱而病理征阳性。'
  },
  syrinx: {
    level: '颈胸髓 C4–T2（中央管旁）', lesion: 'syrinx', hl: ['awc', 'vh'], keep: ['dc_L', 'dc_R', 'stt_L', 'stt_R'],
    signs: [
      { tag: '节段性', c: K.st, text: '双上肢及上胸背“披肩样”（教材称短上衣样）痛温觉消失，常有无痛性烫伤', mark: 'armR', ops: [['pt', ['armR', 'armL'], 1], ['band', 'pt', 'R', 124, 165, 1], ['band', 'pt', 'L', 124, 165, 1]] },
      { tag: '保留', c: K.ok, text: '触觉、深感觉保留 → 分离性感觉障碍', mark: 'trunkL', ops: [] },
      { tag: '前角', c: K.lmn, text: '手部小肌肉萎缩无力（下运动神经元）', mark: 'handL', ops: [['lmn', ['handR', 'handL'], 1]] },
      { tag: '伴随', c: K.mut, text: '常合并 Arnold-Chiari 畸形；首选颈胸段 MRI', mark: 'top', ops: [] }
    ],
    tip: '空洞在中央管旁，先切断在白质前连合交叉的痛温觉纤维；后索和脊髓丘脑束本身还完好 → 分离性、节段性。',
    warn: '分离性感觉障碍还见于脊髓前动脉综合征和后角病变（24.01 临床实考）。'
  },
  als: {
    level: '颈髓（前角 + 侧索）', lesion: 'als', hl: ['vh', 'lcst', 'acst'],
    signs: [
      { tag: '下运动神经元', c: K.lmn, text: '上肢（自手部小肌肉起）无力、萎缩、肌束颤动', mark: 'handR', ops: [['lmn', ['armR', 'armL'], 1]] },
      { tag: '上运动神经元', c: K.mot, text: '下肢肌张力增高、腱反射亢进、病理征阳性', mark: 'legL', ops: [['motor', ['legR', 'legL'], 1]] },
      { tag: '延髓', c: K.cn, text: '晚期构音不清、吞咽困难、舌肌萎缩纤颤', mark: 'mouth', ops: [] },
      { tag: '三不累及', c: K.ok, text: '无感觉障碍、无括约肌障碍、不累及眼外肌', mark: 'top', ops: [] }
    ],
    tip: '上下运动神经元损害并存：同一肢体既萎缩又反射亢进。肌电图广泛神经源性损害；药物：利鲁唑、依达拉奉。',
    warn: '出现感觉平面或尿潴留时，先排除颈椎病和脊髓压迫症，不要直接诊断 ALS。'
  }
};

var TRACTS = [
  { tag: '后索', c: K.dc, text: '深感觉：进入同侧后索上行，到延髓才交叉' },
  { tag: '脊髓丘脑束', c: K.st, text: '痛温觉：后角换元 → 白质前连合交叉 → 对侧上行' },
  { tag: '皮质脊髓侧束', c: K.mot, text: '运动：延髓已经交叉过，在脊髓同侧下行 → 前角 → 前根' },
  { tag: '结论', c: K.mut, text: '一侧脊髓病变：同侧运动和深感觉、对侧痛温觉障碍' }
];

var LEVELS = [
  { k: 'hc', name: '高颈髓 C1–C4', seg: ['C1', 'C4'], signs: ['四肢上运动神经元瘫（硬瘫）', '颈以下全部感觉障碍', '膈神经（C3–C5）受累 → 呼吸困难', '枕颈部放射痛'],
    ops: [['motor', ['armR', 'armL', 'legR', 'legL'], 1], ['pt', ['armR', 'armL'], 1]].concat(PT(124)).concat(DP(124, null, .8)) },
  { k: 'ce', name: '颈膨大 C5–T2', seg: ['C5', 'T2'], signs: ['双上肢软瘫（前角，下运动神经元）', '双下肢硬瘫（上运动神经元）', '病灶以下感觉障碍', 'C8–T1 侧角受损 → Horner 征（25.12 仁济）'],
    ops: [['lmn', ['armR', 'armL'], 1], ['motor', ['legR', 'legL'], 1], ['pt', ['armR', 'armL'], .7], ['horner', 'B']].concat(PT(140)).concat(DP(140, null, .8)) },
  { k: 'th', name: '胸髓（以 T4 为例）', seg: ['T4', 'T4'], signs: ['双上肢正常，双下肢硬瘫', 'T4（乳头）以下感觉障碍，束带感', '急性脊髓炎以胸髓最常见；T4、L1 最易缺血'],
    ops: [['motor', ['legR', 'legL'], 1]].concat(PT(165)).concat(DP(165, null, .8)) },
  { k: 'le', name: '腰膨大 L1–S2', seg: ['L1', 'S2'], signs: ['双下肢软瘫：膝反射（L2–4）、踝反射（S1–2）消失', '腹股沟以下感觉障碍', '尿便障碍'],
    ops: [['lmn', ['legR', 'legL'], 1]].concat(PT(268)).concat(DP(268, null, .8)) },
  { k: 'co', name: '脊髓圆锥 S3–S5 和尾节', seg: ['S3', 'S5'], signs: ['无明显下肢瘫痪', '鞍区对称性感觉缺失', '真性尿失禁、肛门反射消失（早）', '无剧烈根痛'],
    ops: [['pt', ['saddleR', 'saddleL'], 1], ['deep', ['saddleR', 'saddleL'], 1]] },
  { k: 'ca', name: '马尾（L2 以下神经根）', seg: ['cauda', 'cauda'], signs: ['双下肢不对称软瘫', '剧烈根性痛（沿腿放射）', '鞍区感觉障碍不对称', '括约肌障碍常不明显、出现晚'],
    ops: [['lmn', ['legR'], 1], ['lmn', ['legL'], .45], ['pt', ['legR'], .8], ['pt', ['legL'], .35], ['pt', ['saddleR'], .9], ['pt', ['saddleL'], .35]] }
];

var COMP = {
  intra: { name: '髓内病变（室管膜瘤、胶质瘤）', signs: ['感觉障碍自上而下发展', '马鞍回避：骶部感觉保留', '早期出现分离性感觉障碍', '括约肌障碍出现早', '根痛少见；椎管梗阻、CSF 蛋白升高出现晚'] },
  extra: { name: '髓外硬膜内病变（神经鞘瘤、脊膜瘤）', signs: ['早期剧烈根性痛（沿神经根放射）', '感觉障碍自下而上发展', '脊髓半切表现常见', '括约肌障碍常不明显、出现晚', '椎管梗阻早、CSF 蛋白明显增高'] }
};

var QUIZ = [
  { q: '脊髓半切综合征（Brown-Séquard）的典型表现是', o: ['病变平面以下对侧瘫 + 同侧痛温觉障碍', '病变平面以下同侧瘫 + 同侧深感觉障碍 + 对侧痛温觉障碍', '双侧瘫 + 双侧感觉障碍', '同侧痛温觉障碍 + 对侧深感觉障碍', '仅有同侧瘫'], a: 1, why: '同运动、同深感觉、对侧痛温：皮质脊髓侧束和后索都在同侧，脊髓丘脑束已交叉到对侧。', id: 'hemisection', src: '25.12 双考' },
  { q: '深感觉（位置觉）传导通路的纤维交叉部位在', o: ['脊髓白质前连合', '延髓', '脑桥', '中脑', '内囊'], a: 1, why: '后索—内侧丘系在延髓经内弓状纤维交叉；痛温觉在脊髓白质前连合交叉。', id: 'tracts', src: '24.01 临床' },
  { q: '分离性感觉障碍（痛温觉消失而触觉、深感觉保留）不见于', o: ['脊髓空洞症', '脊髓前动脉综合征', '脊髓后角病变', '脊髓横贯性损害', '白质前连合病变'], a: 3, why: '横贯性损害平面以下深浅感觉全部消失，不是分离性。', id: 'syrinx', src: '24.01 临床' },
  { q: '脊髓最容易发生缺血、急性脊髓炎最好发的节段是', o: ['C1–C4', 'C5–T2', 'T3–T5', 'L1–S2', 'S3–S5'], a: 2, why: '相邻根动脉交界处的 T4、L1 最易供血不足（p25），所以选含 T4 的 T3–T5；急性脊髓炎也以胸髓最常见（p320）。', id: 'transverse', src: '25.12 临床 A1' },
  { q: '体表标志与脊髓节段对应错误的是', o: ['乳头 T4', '剑突 T6', '肋弓 T8', '脐 T12', '腹股沟 T12'], a: 3, why: '二锁四乳六剑突，八肋十脐十二沟：脐对应 T10。', id: 'levels', src: '25.12 临床 A1' },
  { q: '双上肢弛缓性瘫痪伴肌萎缩，双下肢痉挛性瘫痪，伴双侧 Horner 征。病变最可能在', o: ['高颈髓', '颈膨大', '胸髓', '腰膨大', '圆锥'], a: 1, why: '颈膨大（C5–T2）：前角受损 → 上肢软瘫；下行锥体束受损 → 下肢硬瘫；C8–T1 侧角 → Horner。', id: 'levels', src: '25.12 仁济' },
  { q: '鞍区对称性感觉缺失、真性尿失禁、肛门反射消失，双下肢无明显瘫痪。病变在', o: ['马尾', '脊髓圆锥', '腰膨大', '胸髓', '颈膨大'], a: 1, why: '圆锥（S3–S5）：对称鞍区感觉缺失 + 早期括约肌障碍，无下肢瘫、无剧烈根痛；马尾则不对称、根痛剧烈、有下肢软瘫。', id: 'levels' },
  { q: '脊髓交感神经中枢位于', o: ['C5–C8 侧角', 'C8–T1 侧角', 'C8–T12 侧角', 'C8–L2 侧角', 'T2–L3 侧角'], a: 3, why: '交感中枢 C8–L2 侧角，副交感中枢 S2–S4（2014 & 25.12 原题）。', id: 'levels', src: '2014 / 25.12 原题' },
  { q: '关于髓内与髓外压迫的鉴别，属于髓外硬膜内病变特点的是', o: ['感觉障碍自上而下发展', '马鞍回避', '早期出现分离性感觉障碍', '早期剧烈根性痛、感觉障碍自下而上', '括约肌障碍出现早'], a: 3, why: '髓外向上根痛剧、半切明显梗阻早；其余四项都是髓内病变的特点。', id: 'compress' },
  { q: '急性截瘫起病 3 天，双下肢弛缓性瘫痪、腱反射消失，T6 以下感觉消失，尿潴留。最可能是', o: ['吉兰-巴雷综合征', '急性脊髓炎（脊髓休克期）', '周期性瘫痪', '重症肌无力', '腰椎间盘突出'], a: 1, why: '软瘫 + 明确感觉平面 + 尿潴留 = 脊髓休克期的急性横贯性脊髓炎；GBS 是手套袜套样感觉障碍、无感觉平面。', id: 'transverse' },
  { q: '维生素 B₁₂ 缺乏引起的亚急性联合变性，主要累及', o: ['前角 + 侧索', '后索 + 侧索 + 周围神经', '白质前连合', '后角', '脊髓丘脑束'], a: 1, id: 'scd', why: '“联合”= 后索 + 侧索，常伴周围神经损害；表现为深感觉障碍、痉挛性瘫和手套袜套样感觉异常。' },
  { q: '肌萎缩侧索硬化不会出现的是', o: ['肌萎缩、肌束颤动', '腱反射亢进、病理征阳性', '吞咽困难、舌肌萎缩', '明确的感觉平面', '构音障碍'], a: 3, why: 'ALS“三不累及”：无感觉障碍、无括约肌障碍、不累及眼外肌。', id: 'als' }
];
