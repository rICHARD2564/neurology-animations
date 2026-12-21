/* 名词解释速记：先回忆两句（定义 + 特点 / 定位），再看答案，自评“记住了 / 没记住” */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var AUTO = Sh.mode === 'shot' || Sh.tour;
  var KEY = 'neuro-terms', REVEAL = 3600, TOUR_MS = 9000, OFF = 25;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', ORG = 'var(--sym)', MUT = 'var(--mut)', INK = 'var(--ink)', LES = 'var(--lesion)';
  var GC = { '脑血管病': 'var(--mot)', '定位与症状': 'var(--stt)', '运动障碍': 'var(--cn)', '癫痫': 'var(--sym)', '脱髓鞘': 'var(--dcml)', '周围神经与肌肉': 'var(--ok)' };
  // t 名词；en 英文；g 分组；c 章节；p 印刷页码；d 定义；f 特点或定位；x 易混（可无）；s 一句话（选择题选项用）
  var TERMS = [
    { id: 'tia', t: '短暂性脑缺血发作（TIA）', en: 'transient ischemic attack', g: '脑血管病', c: '第九章第三节 短暂性脑缺血发作', p: 170, d: '脑或视网膜局灶性缺血所致的、未发生急性梗死的短暂性神经功能缺损发作。', f: '症状多在数分钟至数小时内恢复，不遗留神经功能缺损体征，且没有急性脑梗死的影像学证据；分颈内动脉系统和椎-基底动脉系统。', x: 'ABCD2 评分 ≥4 分为高风险 TIA，发病 24 小时内可用双抗 21 天。', s: '局灶缺血所致、没有急性梗死的短暂神经功能缺损' },
    { id: 'fall', t: '跌倒发作', en: 'drop attack', g: '脑血管病', c: '第九章第三节 短暂性脑缺血发作', p: 171, d: '下肢突然失去张力而跌倒，无意识丧失，常可很快自行站起。', f: '椎-基底动脉系统 TIA 的特殊表现，由脑干下部网状结构缺血所致；有时见于转头或仰头时。', s: '下肢突然失张力跌倒，无意识丧失' },
    { id: 'tga', t: '短暂性全面性遗忘（TGA）', en: 'transient global amnesia', g: '脑血管病', c: '第九章第三节 短暂性脑缺血发作', p: 171, d: '突然起病的一过性记忆丧失，伴时间、空间定向力障碍。', f: '无意识障碍，自知力存在，书写、计算、对话等复杂皮质功能保留；持续数分钟或数小时，多不超过 24 小时，遗留对发作期事件的遗忘；列为椎-基底动脉系统 TIA 的特殊表现。', s: '一过性记忆丧失，意识和自知力保留' },
    { id: 'lis', t: '闭锁综合征', en: 'locked-in syndrome', g: '脑血管病', c: '第三章第一节 意识障碍', p: 62, d: '脑桥基底部病变使双侧皮质脊髓束和皮质脑干束受累的去传出状态。', f: '意识清醒；四肢瘫，不能张口和言语，眼球不能向两侧转动，仅能以瞬目和眼球垂直运动与人交流；多见于基底动脉脑桥支闭塞。', x: '和昏迷、植物状态不同：患者是清醒的。', s: '脑桥基底部病变，意识清醒但只能瞬目和垂直眼动' },
    { id: 'tob', t: '基底动脉尖综合征', en: 'top of the basilar syndrome', g: '脑血管病', c: '第九章第四节 脑梗死', p: 176, d: '基底动脉尖端（分出小脑上动脉和大脑后动脉处）闭塞引起的综合征。', f: '眼球运动障碍及瞳孔异常、觉醒和行为障碍，可伴记忆丧失、对侧偏盲或皮质盲，多无明显运动和感觉障碍；CT、MRI 见双侧丘脑、枕叶、颞叶、中脑和小脑多发病灶可确诊。', s: '基底动脉尖闭塞：眼动和瞳孔异常、意识行为障碍、皮质盲' },
    { id: 'wal', t: '延髓背外侧综合征（Wallenberg 综合征）', en: 'Wallenberg syndrome', g: '脑血管病', c: '第二章第一节 中枢神经（脑干）', p: 13, d: '小脑后下动脉、椎动脉或外侧延髓动脉缺血引起的延髓背外侧损害。', f: '①眩晕、呕吐、眼震（前庭神经核）；②同侧软腭咽喉肌瘫：吞咽困难、构音障碍、咽反射消失（疑核）；③同侧共济失调（绳状体）；④同侧 Horner 征（交感下行纤维）；⑤交叉性感觉障碍：同侧面部、对侧偏身痛温觉减退（三叉神经脊束核、脊髓丘脑侧束）。', x: '五组表现里没有偏瘫；对侧偏瘫加同侧舌瘫是延髓内侧综合征。', s: '小脑后下动脉缺血：眩晕、吞咽困难、共济失调、Horner、交叉性痛温觉障碍' },
    { id: 'horner', t: 'Horner 综合征', en: 'Horner syndrome', g: '定位与症状', c: '第二章第一节 中枢神经（脊髓）', p: 20, d: '交感神经通路受损引起的同侧眼裂缩小、眼球轻微内陷、瞳孔缩小，可伴同侧面部少汗或无汗。', f: '脊髓 C8～T1 侧角（交感神经中枢）病变可产生；延髓背外侧综合征因交感神经下行纤维受损也会出现；颈内动脉夹层可致一侧瞳孔缩小。', s: '同侧瞳孔缩小、眼裂变小、眼球内陷、面部少汗' },
    { id: 'shock', t: '脊髓休克', en: 'spinal shock', g: '定位与症状', c: '第二章第一节 中枢神经（脊髓）', p: 20, d: '急性脊髓横贯性损害早期，损害平面以下出现弛缓性瘫痪、肌张力减低、腱反射减弱、病理反射阴性及尿潴留。', f: '一般持续 2～4 周后反射活动逐渐恢复，转为中枢性瘫痪：肌张力增高、反射亢进、病理征阳性和反射性排尿；多见于急性脊髓炎和脊髓压迫症。', x: '急性期是软瘫，不能据此判为下运动神经元损害。', s: '急性横贯性损害早期，平面以下软瘫、反射消失、尿潴留' },
    { id: 'gerst', t: 'Gerstmann 综合征', en: 'Gerstmann syndrome', g: '定位与症状', c: '第二章第一节 中枢神经（大脑半球）', p: 6, d: '优势侧角回损害引起的一组症状。', f: '计算不能（失算）、手指失认、左右辨别不能、书写不能（失写），有时伴失读。', s: '优势侧角回：失算、手指失认、左右失认、失写' },
    { id: 'body', t: '体象障碍', en: 'body image disturbance', g: '定位与症状', c: '第三章第二节 认知障碍', p: 66, d: '基本感知功能正常，但对自身躯体的存在、空间位置及各部位之间的关系失去辨别能力。', f: '病变多位于非优势半球顶叶；表现为偏侧忽视、病觉缺失、手指失认、自体认识不能、幻肢现象。', s: '非优势侧顶叶：偏侧忽视、病觉缺失、自体认识不能' },
    { id: 'apr', t: '失用', en: 'apraxia', g: '定位与症状', c: '第三章第二节 认知障碍', p: 65, d: '意识清楚、语言理解及运动功能正常的情况下，丧失完成有目的的复杂活动的能力。', f: '观念性失用（双侧大脑半球）、观念运动性失用（优势半球顶叶）、肢体运动性失用（双侧或对侧运动区）、结构性失用和穿衣失用（非优势半球顶叶）。', s: '意识、理解和运动都正常，却做不了有目的的复杂动作' },
    { id: 'broca', t: 'Broca 失语', en: 'Broca aphasia', g: '定位与症状', c: '第三章第二节 认知障碍', p: 64, d: '又称表达性失语或运动性失语，由优势半球额下回后部（Broca 区）病变引起。', f: '口语表达障碍最突出：非流利、电报式语言，讲话费力、找词困难；口语理解相对保留；复述、命名、阅读和书写均有不同程度损害。', s: '优势侧额下回后部：非流利、电报式，理解相对保留' },
    { id: 'wern', t: 'Wernicke 失语', en: 'Wernicke aphasia', g: '定位与症状', c: '第三章第二节 认知障碍', p: 64, d: '又称听觉性失语或感觉性失语，由优势半球颞上回后部（Wernicke 区）病变引起。', f: '严重的听理解障碍；口语流利、语量增多，但言语混乱、缺乏实质词，答非所问；复述障碍与听理解障碍一致。', s: '优势侧颞上回后部：流利但答非所问，听理解严重障碍' },
    { id: 'decort', t: '去皮质综合征', en: 'decorticate syndrome', g: '定位与症状', c: '第三章第一节 意识障碍', p: 61, d: '双侧大脑皮质广泛损害、皮质下功能仍保存时出现的特殊意识障碍。', f: '意识丧失而睡眠觉醒周期存在，能无意识地睁眼闭眼，对外界无反应；四肢肌张力增高，双侧锥体束征阳性，上肢屈曲、下肢伸直（去皮质强直）；见于缺氧性脑病、脑炎、中毒、严重颅脑外伤。', s: '双侧皮质损害：有睡眠觉醒周期，上肢屈曲、下肢伸直' },
    { id: 'veg', t: '植物状态', en: 'vegetative state', g: '定位与症状', c: '第三章第一节 意识障碍', p: 61, d: '大脑半球严重受损而脑干功能相对保留的一种状态。', f: '对自身和外界的认知功能丧失，有睡眠觉醒周期，可自发或反射性睁眼，原始反射存在；颅脑创伤后持续 12 个月、非创伤性损伤后持续 3 个月以上称持续性植物状态。', s: '大脑半球严重受损、脑干保留，认知丧失但有睡眠觉醒周期' },
    { id: 'bdeath', t: '脑死亡', en: 'brain death', g: '定位与症状', c: '第三章第一节 意识障碍', p: 60, d: '大脑和脑干功能全部丧失。', f: '对刺激无反应、无自主运动（脊髓反射可存在），脑干反射全部消失，自主呼吸停止；脑电图平直、TCD 无脑血流、SEP 提示脑干功能丧失；持续至少 12 小时，须除外药物中毒、低温和内分泌代谢疾病。', s: '大脑和脑干功能全部丧失，自主呼吸停止' },
    { id: 'rest', t: '静止性震颤', en: 'static tremor', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 285, d: '肢体处于完全静止状态时出现的 4～6 Hz 震颤，运动起始后被抑制。', f: '常为首发症状；静止时出现或增强，随意运动时减轻或停止，紧张激动时加剧，入睡后消失；典型为拇指与屈曲的示指间的“搓丸样”动作。', s: '静止时 4～6 Hz 震颤，随意运动时减轻，典型为搓丸样' },
    { id: 'lead', t: '铅管样强直', en: 'lead-pipe rigidity', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 285, d: '屈肌与伸肌张力同时增高，关节被动运动时始终保持阻力增高，似弯曲软铅管。', f: '见于帕金森病的肌强直，属锥体外系损害；和锥体束损害的折刀样肌张力增高不同。', s: '屈伸肌张力都增高，被动运动全程阻力均匀' },
    { id: 'cog', t: '齿轮样强直', en: 'cogwheel rigidity', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 285, d: '肌强直伴有震颤时，检查者在均匀的阻力中感到断续的停顿，如同转动齿轮。', f: '帕金森病肌强直的表现之一，可看作铅管样强直叠加了震颤。', s: '强直伴震颤，均匀阻力中出现断续停顿' },
    { id: 'freeze', t: '冻结现象', en: 'freezing', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 285, d: '行走中步伐突然变小或停止，好似双脚突然粘在地上，不能动弹。', f: '属帕金森病的姿势步态障碍，启动、转弯时尤为明显；另有慌张步态：迈步后以极小步伐越走越快，不能及时止步。', s: '走路时双脚像突然粘在地上，迈不开步' },
    { id: 'eod', t: '剂末现象', en: 'end of dose deterioration', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 289, d: '每次用药的有效作用时间缩短，症状随血药浓度波动而发生波动。', f: '属左旋多巴长期治疗后的症状波动；可增加每日服药次数或每次剂量、改用缓释剂，或加用 MAO-B 抑制剂、COMT 抑制剂、多巴胺受体激动剂。', s: '每次药效维持时间缩短，症状随血药浓度波动' },
    { id: 'onoff', t: '“开-关”现象', en: 'on-off phenomenon', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 289, d: '症状在突然缓解（“开期”）与加重（“关期”）之间波动。', f: '“开期”常伴异动症；属左旋多巴长期治疗后的症状波动；可用多巴胺受体激动剂、持续皮下注射阿扑吗啡、左旋多巴肠凝胶灌注或脑深部电刺激。', x: '剂末现象是药效时间缩短，症状随血药浓度规律波动；“开-关”现象是在“开”“关”之间突然转换。', s: '症状在突然缓解与加重之间来回切换' },
    { id: 'dysk', t: '异动症', en: 'dyskinesia', g: '运动障碍', c: '第十六章第一节 帕金森病', p: 289, d: '左旋多巴治疗中出现的不自主舞蹈样、肌张力障碍样动作，可累及头面部、四肢和躯干。', f: '分三种：剂峰异动症（血药浓度高峰，用药后 1～2 小时）、双相异动症（剂初和剂末）、肌张力障碍（多在清晨服药前，足或小腿痛性肌痉挛）。', s: '左旋多巴相关的舞蹈样、肌张力障碍样不自主动作' },
    { id: 'kf', t: 'K-F 环（角膜色素环）', en: 'Kayser-Fleischer ring', g: '运动障碍', c: '第十六章第三节 肝豆状核变性', p: 295, d: '角膜边缘的绿褐色或金褐色色素环。', f: '肝豆状核变性（铜代谢障碍）的重要体征；手电筒侧光照射或裂隙灯检查可见，7 岁以下患者一般无法检出。', s: '角膜边缘的绿褐色或金褐色色素环，见于肝豆状核变性' },
    { id: 'seiz', t: '癫痫发作（痫性发作）', en: 'epileptic seizure', g: '癫痫', c: '第十七章 癫痫（章首）', p: 305, d: '不同病因引起的脑部神经元高度同步化异常放电所导致的脑功能失调。', f: '具有发作性、短暂性、刻板性、重复性；表现可为感觉、运动、自主神经、意识、精神、记忆、认知行为异常。', x: '一次发作不等于癫痫；癫痫要求反复发作，通常 2 次非诱发性发作间隔 ≥24 小时。', s: '神经元高度同步化异常放电所致的脑功能失调' },
    { id: 'epi', t: '癫痫', en: 'epilepsy', g: '癫痫', c: '第十七章 癫痫（章首）', p: 305, d: '以反复癫痫发作为共同特征的慢性脑部疾病状态，不是单一的疾病实体。', f: '病因和表现各异；临床出现 2 次（间隔至少 24 小时）非诱发性癫痫发作即可诊断（p312）。', s: '以反复癫痫发作为特征的慢性脑部疾病状态' },
    { id: 'auto', t: '自动症', en: 'automatism', g: '癫痫', c: '第十七章第二节 癫痫发作和癫痫综合征的临床表现', p: 309, d: '意识受损时出现的、看起来有目的但实际上无目的的发作性行为异常。', f: '如咂嘴、咀嚼、舔唇、吞咽（口消化道自动症），搓手、摸索衣裳（手足自动症），游走、奔跑，自言自语、叫喊（语言自动症）；9 版列为局灶性运动性发作的特殊表现，海马损害也可出现（p6）。', s: '意识受损时看似有目的、实则无目的的发作性动作' },
    { id: 'jack', t: 'Jackson 发作', en: 'Jacksonian seizure', g: '癫痫', c: '第十七章第二节 癫痫发作和癫痫综合征的临床表现', p: 309, d: '异常运动从局部起始，沿皮质功能区移动传播的发作。', f: '如从手指 → 腕部 → 前臂 → 肘 → 肩 → 口角 → 面部逐渐发展；对侧中央前回的刺激性病变可引起（p5）。', s: '抽搐从局部开始，沿皮质运动区依次扩展' },
    { id: 'todd', t: 'Todd 瘫痪', en: 'Todd paralysis', g: '癫痫', c: '第十七章第二节 癫痫发作和癫痫综合征的临床表现', p: 309, d: '发作严重者在发作后留下的短暂性肢体瘫痪，也称 Todd 麻痹。', f: '属局灶性运动性发作的特殊表现；与 TIA 或卒中鉴别时，要问瘫痪之前有没有抽搐。', s: '发作后留下的短暂性肢体瘫痪' },
    { id: 'se', t: '癫痫持续状态', en: 'status epilepticus', g: '癫痫', c: '第十七章第五节 癫痫持续状态', p: 317, d: '传统定义：癫痫单次发作持续超过 30 分钟，或短时间内频繁发作且发作间期意识不清。', f: '2015 年新定义用两个时间点：t1 应启动治疗，t2 可能造成长期损害；强直-阵挛性 SE 的 t1 为 5 分钟、t2 为 30 分钟。', s: '发作异常延长或频繁发作、间期意识不清；强直-阵挛 t1 为 5 分钟' },
    { id: 'cis', t: '临床孤立综合征（CIS）', en: 'clinically isolated syndrome', g: '脱髓鞘', c: '第十五章第一节 多发性硬化', p: 269, d: '首次发生的、具有 MS 特征的中枢神经系统炎性脱髓鞘事件组成的临床综合征。', f: '可表现为孤立的视神经炎、脑干脑炎、脊髓炎，或多部位同时受累；病灶在时间上孤立，症状持续 24 小时以上。', s: '首次发生的、有 MS 特征的中枢炎性脱髓鞘事件' },
    { id: 'lher', t: 'Lhermitte 征', en: 'Lhermitte sign', g: '脱髓鞘', c: '第十五章第一节 多发性硬化', p: 269, d: '被动屈颈时诱发刺痛感或闪电样感觉，自颈部沿脊柱放射至大腿或足部。', f: '屈颈时脊髓局部牵拉和压力升高，使脱髓鞘的颈髓后索受激惹所致；是 MS 的发作性症状之一，NMOSD 也较常见。', s: '屈颈诱发自颈部沿脊柱放射的闪电样感觉' },
    { id: 'pcd', t: '蛋白-细胞分离', en: 'albuminocytologic dissociation', g: '周围神经与肌肉', c: '第十九章第二节 脊神经疾病（吉兰-巴雷综合征）', p: 346, d: '脑脊液蛋白含量升高而白细胞数正常的现象。', f: 'GBS 的特征之一：发病数天内蛋白多正常，2～4 周内升高，较少超过 1.0 g/L；白细胞一般 <10×10⁶/L，糖和氯化物正常。', s: '脑脊液蛋白升高而白细胞正常，GBS 的特征' },
    { id: 'fatigue', t: '病态疲劳', en: 'pathological fatigability', g: '周围神经与肌肉', c: '第二十一章第一节 重症肌无力', p: 358, d: '受累骨骼肌连续收缩后出现无力，休息后缓解。', f: '重症肌无力的核心特征，常伴晨轻暮重的症状波动；病变在神经肌肉接头突触后膜的乙酰胆碱受体。', s: '肌肉连续收缩后无力、休息后缓解' },
    { id: 'crisis', t: '肌无力危象', en: 'myasthenic crisis', g: '周围神经与肌肉', c: '第二十一章第一节 重症肌无力', p: 359, d: '重症肌无力进展严重导致的呼吸肌麻痹性呼吸困难。', f: '注射新斯的明后显著好转；胆碱能危象由胆碱酯酶抑制剂过量引起，伴瞳孔缩小、多汗、唾液增多，注射新斯的明后无效甚至加重。', s: '病情加重致呼吸肌麻痹，注射新斯的明后好转' },
  ];
  var byId = {}; TERMS.forEach(function (x) { byId[x.id] = x; });
  var store = {}, L = {}, st = null;
  function load() { try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lbl(g, x, y, s, color, anchor, size, w) { var t = T(g, x, y, s, { 'font-size': size || 13, 'text-anchor': anchor || 'start', 'font-weight': w || 700 }); t.style.fill = color || INK; return t; }
  function lines(s, w, size) { return Sh.wrap(s, w / size).length; }

  function render(id) {
    var it = byId[id], g = L.root, idx = TERMS.indexOf(it), col = GC[it.g] || BLUE;
    g.innerHTML = '';
    st = { it: it, revealed: false, intro: [], rows: [] };
    S('rect', { x: 20, y: 48, width: 920, height: 484, rx: 14, class: 'pc' }, g);
    var top = S('g', { opacity: 0 }, g); st.intro.push(top);
    S('rect', { x: 40, y: 64, width: it.g.length * 14 + 28, height: 26, rx: 13, fill: col, opacity: .9 }, top); lbl(top, 54, 82, it.g, '#fff', 'start', 13);
    lbl(top, 920, 82, '第 ' + (idx + 1) + ' / ' + TERMS.length + ' 个', MUT, 'end', 13, 600);
    var head = S('g', { opacity: 0 }, g); st.intro.push(head);
    var fs = it.t.length > 14 ? 30 : 36;
    lbl(head, 480, 140, it.t, INK, 'middle', fs);
    lbl(head, 480, 170, it.en, MUT, 'middle', 15, 600);
    st.ph = S('g', { opacity: 0 }, g); st.intro.push(st.ph);
    lbl(st.ph, 480, 250, '先在心里说出两句：', MUT, 'middle', 16, 600);
    lbl(st.ph, 480, 282, '① 它是什么　　② 有什么特点 / 病变在哪', INK, 'middle', 18);
    if (AUTO) {
      S('circle', { cx: 480, cy: 380, r: 46, fill: 'none', stroke: 'var(--line)', 'stroke-width': 6 }, st.ph);
      st.ring = S('circle', { cx: 480, cy: 380, r: 46, fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-dasharray': '289', 'stroke-dashoffset': '0', transform: 'rotate(-90 480 380)' }, st.ph);
      st.cd = lbl(st.ph, 480, 392, '3', INK, 'middle', 32);
    } else {
      lbl(st.ph, 480, 360, '按空格键或点“显示答案”，看完用数字键 1 / 2 自评', MUT, 'middle', 14, 600);
      var r = store[id]; if (r) lbl(st.ph, 480, 392, r === 'ok' ? '上次：记住了' : '上次：没记住', r === 'ok' ? OK : LES, 'middle', 14);
    }
    // 答案（揭晓后显示）
    var y = 200, W = 820;
    [['① 定义', it.d, OK, 17], ['② 特点 / 定位', it.f, BLUE, 15.5]].concat(it.x ? [['易混', it.x, ORG, 14.5]] : []).forEach(function (b) {
      var n = lines(b[1], W - 24, b[3]), h = 40 + n * Math.round(b[3] * 1.45) + 8, gg = S('g', { opacity: 0 }, g);
      Sh.S('rect', { x: 50, y: y, width: 860, height: h, rx: 10, fill: 'var(--pan)', stroke: b[2], 'stroke-width': 1.6 }, gg);
      lbl(gg, 66, y + 26, b[0], b[2], 'start', 14);
      Sh.block(gg, 66, y + 52, b[1], { size: b[3], width: W - 24, lh: Math.round(b[3] * 1.45) });
      st.rows.push(gg); y += h + 10;
    });
    var ft = S('g', { opacity: 0 }, g); st.rows.push(ft);
    lbl(ft, 50, Math.min(522, y + 18), '教材：' + it.c + '，p' + it.p + '（PDF p' + (it.p + OFF) + '）', MUT, 'start', 12.5, 600);
    if (L.bShow) { L.bShow.disabled = false; L.bOk.disabled = true; L.bNo.disabled = true; }
    return { html: pane(it), cap: AUTO ? '倒数 3 秒后显示答案' : '先回忆定义和特点，再显示答案' };
  }
  function reveal() {
    if (!st || st.revealed) return;
    st.revealed = true; st.rAt = Sh.clock.t || 0;
    Sh.fade(st.ph, 0, 250);
    if (Sh.ui && Sh.ui.cap) Sh.ui.cap.innerHTML = '<b>' + esc(st.it.t) + '</b><span>' + esc(st.it.s) + '</span>';
    if (L.bShow) { L.bShow.disabled = true; L.bOk.disabled = false; L.bNo.disabled = false; }
    if (!AUTO) { var d = document.querySelector('.pane details'); if (d) d.open = true; }
    if (!Sh.clock.playing) st.rows.forEach(function (r) { r.setAttribute('opacity', 1); r.__on = 1; });
  }
  function grade(v) { if (!st || !st.revealed) return; store[st.it.id] = v; save(); marks(); setTimeout(function () { step(1); }, 350); }
  function step(d) {
    var i = TERMS.indexOf(st.it), n = TERMS.length;
    for (var k = 1; k <= n; k++) { var j = (i + d * k + n * 2) % n; if (!L.only || store[TERMS[j].id] !== 'ok') { Sh.go(TERMS[j].id); return; } }
    Sh.go(TERMS[(i + d + n) % n].id);
  }
  function marks() {
    var ok = 0, no = 0;
    [].forEach.call(document.querySelectorAll('.chip'), function (b) { var r = store[b.getAttribute('data-id')]; b.classList.toggle('ok', r === 'ok'); b.classList.toggle('no', r === 'no'); });
    for (var k in store) { if (!byId[k]) continue; if (store[k] === 'ok') ok++; else if (store[k] === 'no') no++; }
    if (L.score) L.score.textContent = '记住 ' + ok + ' / ' + TERMS.length + (no ? '，没记住 ' + no + '（红色标记）' : '');
  }
  function tick(t) {
    if (!st) return;
    st.intro.forEach(function (el, i) { if (!el.__on && t > 60 + i * 140) { el.__on = 1; Sh.fade(el, 1, 330); } });
    if (AUTO && !st.revealed) {
      var left = REVEAL - t;
      if (left <= 3000 && left > 0) { st.ring.setAttribute('stroke-dashoffset', (289 * (1 - left / 3000)).toFixed(1)); st.cd.textContent = Math.ceil(left / 1000); }
      if (t >= REVEAL) reveal();
    }
    if (st.revealed) { var u = t - st.rAt; st.rows.forEach(function (el, i) { if (!el.__on && u > 100 + i * 450) { el.__on = 1; Sh.fade(el, 1, 330); } }); }
  }
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || !st) return;
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || tg === 'BUTTON') return;
    if (e.key === ' ' || e.key === 'Enter') { if (!st.revealed) { reveal(); e.preventDefault(); } }
    else if (e.key === '1') { grade('ok'); }
    else if (e.key === '2') { grade('no'); }
    else if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
  }
  function pane(it) {
    return '<h2>' + esc(it.t) + '</h2><p class="en">' + esc(it.en) + ' · ' + esc(it.g) + '</p><p>先自己说出定义和特点，再展开核对。</p>' +
      '<details><summary>答案与要点</summary><p><b>定义：</b>' + esc(it.d) + '</p><p><b>特点 / 定位：</b>' + esc(it.f) + '</p>' +
      (it.x ? '<div class="box tip"><b class="t">易混</b>' + esc(it.x) + '</div>' : '') +
      '<p>教材：《神经病学》第 9 版 ' + esc(it.c) + '，p' + it.p + '（PDF p' + (it.p + OFF) + '）</p></details>';
  }
  // 自测：从同组的一句话里出干扰项
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; }
  var QUIZ = TERMS.map(function (it) {
    var pool = TERMS.filter(function (o) { return o !== it && o.g === it.g; });
    if (pool.length < 3) pool = pool.concat(TERMS.filter(function (o) { return o !== it && o.g !== it.g; }));
    var h = hash(it.id), picks = pool.slice().sort(function (x, y) { return hash(it.id + x.id) - hash(it.id + y.id); }).slice(0, 3);
    var opts = picks.map(function (o) { return o.s; }), a = h % 4;
    opts.splice(a, 0, it.s);
    return { q: '“' + it.t + '”指的是', o: opts, a: a, why: it.d, id: it.id, card: ['名词解释：' + it.t, it.d + ' ' + it.f] };
  });
  var TABLE = '<h2>名词一览</h2><div class="tw"><table><tr><th>名词</th><th>一句话</th><th>页码</th></tr>' + TERMS.map(function (it) { return '<tr><td>' + esc(it.t) + '</td><td>' + esc(it.s) + '</td><td>p' + it.p + '</td></tr>'; }).join('') + '</table></div>';

  load();
  Sh.mount({
    title: '名词解释速记（课堂点名的 35 个）',
    sub: '先说两句：定义 + 特点或定位，再看答案自评；脑血管病、定位与症状、运动障碍、癫痫、脱髓鞘、周围神经与肌肉，全部按第 9 版教材核对并标页码',
    viewBox: '0 0 960 540', defaultId: TERMS[0].id,
    items: TERMS.map(function (it) { return { id: it.id, name: it.t, short: it.t.replace(/（.*?）/g, ''), group: it.g, cap: '', tourMs: TOUR_MS }; }),
    init: function (svg) {
      L.root = S('g', null, svg); Sh.onTick(tick);
      if (!AUTO) {
        L.bShow = Sh.addControl('显示答案', { title: '空格键' }); L.bShow.addEventListener('click', reveal);
        L.bOk = Sh.addControl('记住了 ✓', { title: '数字键 1' }); L.bOk.addEventListener('click', function () { grade('ok'); });
        L.bNo = Sh.addControl('没记住 ✗', { title: '数字键 2' }); L.bNo.addEventListener('click', function () { grade('no'); });
        if (Sh.mode !== 'embed') { var bp = Sh.addControl('← 上一个'); bp.addEventListener('click', function () { step(-1); }); }
        var bn = Sh.addControl('下一个 →'); bn.addEventListener('click', function () { step(1); });
        if (Sh.mode !== 'embed') {
          Sh.addSep();
          L.score = Sh.addCtrlLabel('');
          var bo = Sh.addControl('只刷没记住的', { title: '跳过已标“记住了”的名词' });
          bo.addEventListener('click', function () { L.only = !L.only; bo.classList.toggle('on', L.only); bo.textContent = L.only ? '刷全部' : '只刷没记住的'; });
          var bc = Sh.addControl('清空记录'); bc.addEventListener('click', function () { store = {}; save(); marks(); });
        }
        document.addEventListener('keydown', onKey);
      }
      marks();
    },
    render: render, quiz: QUIZ, table: TABLE, tableName: '名词一览'
  });
})();
