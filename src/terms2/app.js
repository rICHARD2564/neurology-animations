/* 名词解释速记·扩展（老师清单以外）：先回忆两句（定义 + 特点 / 定位），再看答案，自评“记住了 / 没记住” */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var AUTO = Sh.mode === 'shot' || Sh.tour;
  var KEY = 'neuro-terms2', REVEAL = 3600, TOUR_MS = 9000, OFF = 25;
  var OK = 'var(--ok)', BLUE = 'var(--stt)', ORG = 'var(--sym)', MUT = 'var(--mut)', INK = 'var(--ink)', LES = 'var(--lesion)';
  var GC = { '脑血管病': 'var(--mot)', '定位与症状': 'var(--stt)', '意识与认知': 'var(--cn)', '运动障碍与癫痫': 'var(--sym)', '脱髓鞘与感染免疫': 'var(--dcml)', '周围神经与肌肉': 'var(--ok)' };
  // t 名词；en 英文；g 分组；c 章节；p 印刷页码；d 定义；f 特点或定位；x 易混（可无）；s 一句话（选择题选项用）
  var TERMS = [
    { id: 'warn', t: '脑卒中预警综合征', en: 'stroke warning syndrome', g: '脑血管病', c: '第九章第四节 脑梗死', p: 183, d: '小动脉闭塞性脑梗死的一种临床表现形式，典型代表为内囊预警综合征和脑桥预警综合征。', f: '内囊预警综合征：反复发作的刻板样感觉和/或运动障碍，累及偏侧面部、上肢、下肢中的 2 个及以上部位；脑桥预警综合征：反复发作的刻板样感觉和/或运动障碍，伴眼肌麻痹及构音障碍等。', s: '反复发作的刻板样偏侧感觉或运动障碍' },
    { id: 'lac', t: '小动脉闭塞性脑梗死', en: 'small artery occlusive cerebral infarction', g: '脑血管病', c: '第九章第四节 脑梗死', p: 183, d: '大脑半球或脑干深部的小穿支动脉，在高血压等疾病基础上发生血管壁病变、管腔闭塞，形成的小梗死灶。', f: '临床常称腔隙性脑梗死，占缺血性卒中病因的 34%；好发于壳核、尾状核、内囊、丘脑及脑桥，病灶直径 0.2～15 mm；一般无头痛和意识障碍；纯运动性轻偏瘫最常见（约 60%），另有构音障碍-手笨拙综合征、纯感觉性卒中、共济失调性轻偏瘫。', s: '深部小穿支动脉闭塞形成的小梗死灶' },
    { id: 'ht', t: '出血转化', en: 'hemorrhagic transformation', g: '脑血管病', c: '第九章第四节 脑梗死', p: 181, d: '脑梗死后梗死区内继发出血（出血性脑梗死），是脑梗死急性期的并发症之一。', f: '发生率 8.5%～30%，其中有症状的 1.5%～5%；心源性脑栓塞、大面积脑梗死、占位效应明显、早期低密度征、高龄、使用抗栓药物会增加风险；症状性出血转化须停用抗栓药物，何时再启动须权衡利弊。', s: '梗死区内继发出血，栓塞和抗栓药增加风险' },
    { id: 'steal', t: '锁骨下动脉盗血综合征', en: 'subclavian steal syndrome', g: '脑血管病', c: '第五章 神经系统疾病的辅助检查', p: 130, d: '锁骨下动脉或无名动脉起始部狭窄或闭塞，导致病变远端肢体血液供应障碍及椎-基底动脉系统缺血。', f: '血管超声可见病变血管狭窄，同侧椎动脉血流方向部分或完全逆转；在脑血管病分类中与颈动脉盗血、椎-基底动脉盗血综合征同属“盗血综合征”（p167）。', s: '锁骨下动脉起始部狭窄，同侧椎动脉血流逆转' },
    { id: 'vsp', t: '脑血管痉挛（SAH 后）', en: 'cerebral vasospasm', g: '脑血管病', c: '第九章第六节 蛛网膜下腔出血', p: 191, d: '蛛网膜下腔出血后，血液中的血管活性物质刺激脑血管引起的血管痉挛，是迟发性脑缺血的主要原因。', f: '约 2/3 的 SAH 患者发生；常在动脉瘤破裂后 3～4 天出现，7～10 天达高峰，14～21 天逐渐缓解；TCD 可无创监测；早期使用尼莫地平防治，并维持正常循环血容量（p193）。', s: 'SAH 后 3～4 天出现、7～10 天达峰的血管痉挛' },
    { id: 'cross', t: '交叉性瘫痪', en: 'crossed paralysis', g: '定位与症状', c: '第二章第六节 运动系统', p: 51, d: '病变侧脑神经麻痹和对侧肢体中枢性瘫痪，是脑干病变的特征性表现。', f: '按受损脑神经定位：Ⅲ、Ⅳ 对在中脑，Ⅴ、Ⅵ、Ⅶ、Ⅷ 对在脑桥，Ⅸ～Ⅻ 对在延髓（p11）；多见于脑干肿瘤或脑干血管闭塞，如 Weber 综合征、Millard-Gubler 综合征。', s: '同侧脑神经周围性瘫 + 对侧肢体中枢性瘫' },
    { id: 'ino', t: '核间性眼肌麻痹', en: 'internuclear ophthalmoplegia', g: '定位与症状', c: '第二章第三节 脑神经', p: 32, d: '病变损害脑干的内侧纵束引起的眼球水平同向运动障碍，又称内侧纵束综合征。', f: '前核间性：双眼向病灶对侧注视时，病灶侧眼球不能内收，对侧眼球外展伴单眼眼震，辐辏反射正常；后核间性：向病灶侧注视时病灶侧眼球不能外展；多见于脑干腔隙性梗死或多发性硬化。', s: '内侧纵束受损：注视时一眼不能内收，辐辏正常' },
    { id: 'oah', t: '一个半综合征', en: 'one and a half syndrome', g: '定位与症状', c: '第二章第三节 脑神经', p: 32, d: '一侧脑桥被盖部病变，同时累及脑桥侧视中枢和对侧已交叉过来的内侧纵束。', f: '病灶侧眼球水平注视时既不能内收又不能外展；对侧眼球水平注视时不能内收，可以外展，但有水平眼震。', s: '一眼水平方向不能动，另一眼只能外展' },
    { id: 'arp', t: 'Argyll Robertson 瞳孔', en: 'Argyll Robertson pupil', g: '定位与症状', c: '第二章第三节 脑神经', p: 35, d: '两侧瞳孔较小、大小不等、边缘不整，对光反射消失而调节反射存在。', f: '由顶盖前区的对光反射径路受损所致：支配对光反射和调节反射的纤维不同，所以调节反射保留；常见于神经梅毒，偶见于多发性硬化及带状疱疹。', x: 'Adie 瞳孔（强直性瞳孔）是一侧瞳孔散大，对光反射和调节反射都缓慢，多见于中年女性。', s: '瞳孔小而不等，光反射消失、调节反射存在' },
    { id: 'adie', t: 'Adie 瞳孔', en: 'Adie pupil (tonic pupil)', g: '定位与症状', c: '第二章第三节 脑神经', p: 35, d: '又称强直性瞳孔：一侧瞳孔散大，直接、间接对光反射及调节反射异常。', f: '多见于中年女性；普通光线下病变侧对光反射消失，但在暗处用强光持续照射，瞳孔可缓慢收缩，光照停止后又缓慢散大；调节反射也同样缓慢。', s: '一侧瞳孔散大，光反射和调节反射都缓慢' },
    { id: 'pbp', t: '假性延髓麻痹', en: 'pseudobulbar palsy', g: '定位与症状', c: '第二章第三节 脑神经', p: 42, d: '双侧皮质延髓束（皮质脑干束）损伤引起的构音障碍和吞咽困难，咽反射存在。', f: '一侧损害不出现症状；常见于两侧大脑半球的血管病变。与真性延髓麻痹（舌咽、迷走神经本身受损）相比：下颌反射亢进、咽反射存在、有强哭强笑、无舌肌萎缩、常有双侧锥体束征（表 2-5）。', s: '双侧皮质延髓束损伤：吞咽构音差而咽反射在' },
    { id: 'dissoc', t: '分离性感觉障碍', en: 'dissociated sensory loss', g: '定位与症状', c: '第三章第十二节 躯体感觉障碍', p: 77, d: '意识清楚的情况下，某部位某种感觉障碍而其他感觉保存。', f: '典型为痛、温觉缺失而触觉和深感觉保存：脊髓前连合病变（脊髓空洞症、髓内肿瘤早期）出现双侧节段性对称性分离性感觉障碍；脊髓丘脑侧束受损出现对侧平面以下痛温觉缺失（p56）。', s: '某种感觉障碍而其他感觉保存（如痛温觉缺失）' },
    { id: 'sat', t: '感觉性共济失调', en: 'sensory ataxia', g: '定位与症状', c: '第三章第十三节 共济失调', p: 78, d: '深感觉障碍使患者不能辨别肢体的位置及运动方向而出现的共济失调。', f: '脊神经后根、脊髓后索、丘脑至顶叶皮质任何部位损害都可出现；站立不稳、迈步远近无法控制、踩棉花感，睁眼时较轻，黑暗中或闭目时加重；无眩晕、眼震和言语障碍；多见于脊髓后索和周围神经病变。', s: '深感觉障碍所致：闭目加重，无眼震和言语障碍' },
    { id: 'cat', t: '小脑性共济失调', en: 'cerebellar ataxia', g: '定位与症状', c: '第三章第十三节 共济失调', p: 77, d: '小脑本身、小脑脚的传入或传出纤维、红核、脑桥或脊髓病变引起的共济失调。', f: '随意运动的力量、速度、幅度和节律不规则（协调运动障碍），可伴肌张力减低、眼球运动障碍及言语障碍；蚓部病变以躯干平衡障碍为主，一侧半球病变引起同侧肢体共济失调、行走时向病灶侧倾倒（p78）。', s: '协调运动障碍，伴肌张力低、眼球运动和言语障碍' },
    { id: 'menin', t: '脑膜刺激征', en: 'meningeal irritation sign', g: '定位与症状', c: '第四章第二节 体格检查', p: 111, d: '脑膜受刺激时出现的一组体征，包括颈强直、Kernig 征和 Brudzinski 征等。', f: '颈上节段脊神经根受刺激引起颈强直，腰骶节段脊神经根受刺激出现 Kernig 征和 Brudzinski 征；见于脑膜炎、蛛网膜下腔出血、脑水肿及颅内压增高，深昏迷时可消失。', s: '颈强直 + Kernig 征 + Brudzinski 征' },
    { id: 'decere', t: '去大脑强直', en: 'decerebrate rigidity', g: '意识与认知', c: '第三章第一节 意识障碍', p: 61, d: '病灶位于中脑水平或上位脑桥时出现的一种伴有特殊姿势的意识障碍。', f: '角弓反张、牙关紧闭、双上肢伸直旋内、双下肢伸直跖屈，病理征阳性，多有双侧瞳孔散大固定；其特殊姿势、呼吸节律及瞳孔改变可与去皮质综合征鉴别。', x: '去皮质综合征：双侧大脑皮质广泛损害，上肢屈曲、下肢伸直。', s: '中脑或上位脑桥病变：四肢伸直、角弓反张' },
    { id: 'akm', t: '无动性缄默症', en: 'akinetic mutism', g: '意识与认知', c: '第三章第一节 意识障碍', p: 61, d: '脑干上部和丘脑的网状激活系统损伤引起的特殊意识障碍，大脑半球及其传出通路无病变。', f: '能注视周围环境及人物，貌似清醒，但不能活动或言语，二便失禁，肌张力减低，无锥体束征，强烈刺激不能改变其意识状态，存在睡眠觉醒周期。', s: '貌似清醒却不动不语，网状激活系统受损' },
    { id: 'delir', t: '谵妄', en: 'delirium', g: '意识与认知', c: '第三章第一节 意识障碍', p: 61, d: '一种急性的脑高级功能障碍，患者对周围环境的认识及反应能力均下降。', f: '注意力、定向力、记忆力等认知功能受损，思维推理迟钝，错觉、幻觉，睡眠觉醒周期紊乱，可紧张恐惧、兴奋不安甚至冲动攻击；病情常呈波动性，夜间加重、白天减轻，常持续数小时或数天。', s: '急性脑功能障碍：注意定向差、幻觉，夜间加重' },
    { id: 'uncal', t: '钩回疝', en: 'uncal herniation', g: '意识与认知', c: '第三章第十七节 颅内压异常和脑疝', p: 85, d: '颞叶内侧海马回及钩回等结构疝入小脑幕裂孔形成的脑疝，属小脑幕裂孔疝的外侧型。', f: '颅内压增高症状明显加重，意识障碍进行性恶化，动眼神经麻痹（尤其瞳孔改变）可为早期症状，出现双侧锥体束征，继而去大脑强直及生命体征改变；最常继发于大脑半球的脑卒中。', s: '颞叶钩回疝入小脑幕裂孔，早期瞳孔散大' },
    { id: 'tonsil', t: '枕骨大孔疝', en: 'cerebellar tonsillar herniation', g: '意识与认知', c: '第三章第十七节 颅内压异常和脑疝', p: 85, d: '小脑扁桃体及邻近小脑组织向下移位，经枕骨大孔疝入颈椎管上端。', f: '枕、颈部疼痛，颈强直或强迫头位，意识障碍，后组脑神经受累；急性者可突发呼吸衰竭、循环功能障碍；用力排便、不当的腰穿可诱发；主要见于颅后窝占位性病变。', s: '小脑扁桃体疝入枕骨大孔，可突发呼吸衰竭' },
    { id: 'mci', t: '轻度认知障碍（MCI）', en: 'mild cognitive impairment', g: '意识与认知', c: '第三章第二节 认知障碍', p: 66, d: '介于正常衰老和痴呆之间的一种中间状态，是一种认知障碍综合征。', f: '与年龄和教育程度匹配的正常老人相比有轻度认知功能减退，但日常生活能力没有受到明显影响；痴呆则须有两项或两项以上认知域受损，并导致日常生活或社会能力明显减退（p67）。', s: '认知轻度减退，但日常生活能力未受明显影响' },
    { id: 'dem', t: '痴呆', en: 'dementia', g: '意识与认知', c: '第三章第二节 认知障碍', p: 67, d: '由于脑功能障碍而产生的获得性、持续性智能损害综合征。', f: '可由脑退行性变（如阿尔茨海默病、额颞叶变性）或其他原因（脑血管病、外伤、中毒等）引起；须有两项或两项以上认知域受损，并导致日常生活能力或社会能力明显减退。', s: '获得性、持续性智能损害，生活能力明显下降' },
    { id: 'chorea', t: '舞蹈样运动', en: 'choreic movement', g: '运动障碍与癫痫', c: '第三章第十五节 不自主运动', p: 81, d: '肢体不规则、无节律和无目的的不自主运动，多由尾状核和壳核病变引起。', f: '表现为耸肩转颈、伸臂、抬臂、摆手和手指伸屈等，上肢比下肢重，远端比近端重；随意运动或情绪激动时加重，安静时减轻，入睡后消失；见于小舞蹈症、亨廷顿病等。', s: '不规则、无节律、无目的的不自主运动' },
    { id: 'ballism', t: '偏身投掷症', en: 'hemiballismus', g: '运动障碍与癫痫', c: '第二章第一节 中枢神经（底丘脑）', p: 11, d: '丘脑底核损害时出现的对侧以上肢为重的舞蹈运动，表现为连续的、不能控制的投掷运动。', f: '丘脑底核属锥体外系；对照记忆：壳核病变出现舞蹈样动作，尾状核病变可出现手足徐动症，丘脑底核病变出现偏侧投掷症（p8）。', s: '丘脑底核损害：对侧肢体连续的投掷样运动' },
    { id: 'dyst', t: '肌张力障碍', en: 'dystonia', g: '运动障碍与癫痫', c: '第十六章第六节 肌张力障碍', p: 300, d: '持续性或间歇性肌肉收缩引起的异常运动和/或姿势的运动障碍疾病，常重复出现。', f: '按症状分布分为局灶型、节段型、多灶型、偏身型、全身型，如痉挛性斜颈、眼睑痉挛、口-下颌肌张力障碍、书写痉挛；A 型肉毒毒素局部注射是局灶型或节段型的首选（p302）。', s: '肌肉持续或间歇收缩导致异常运动或姿势' },
    { id: 'td', t: '迟发性运动障碍', en: 'tardive dyskinesia', g: '运动障碍与癫痫', c: '第十六章第七节 其他运动障碍性疾病', p: 303, d: '抗精神病药物诱发的持久的、刻板重复的不自主运动，又称迟发性多动症。', f: '常见于长期（数月以上）服用多巴胺受体拮抗剂者，减量或停服后最易发生；多见于老年女性，老年人口-颊-舌运动障碍有特征性；重在预防，治疗时减量或逐渐停用致病药物，须继续治疗精神病者换用氯氮平、奥氮平等（p304）。', s: '长期用抗精神病药后刻板的口-颊-舌不自主运动' },
    { id: 'ts', t: '抽动秽语综合征', en: 'multiple tics-coprolalia syndrome', g: '运动障碍与癫痫', c: '第十六章第七节 其他运动障碍性疾病', p: 303, d: '多在 2～15 岁起病，以多组肌肉迅速、反复、不规则抽动和不自主发声为特征，又称吉勒德拉图雷特综合征。', f: '男女之比（3～4）∶1；由挤眼、噘嘴、皱眉、摇头、提肩起病，可发出犬吠声、喉鸣声，半数有秽亵言语；85% 有行为异常，约半数伴注意缺陷多动障碍；紧张时加重、入睡后消失，智力不受影响。', s: '儿童多组肌肉抽动 + 不自主发声、秽语' },
    { id: 'absz', t: '典型失神发作', en: 'typical absence seizure', g: '运动障碍与癫痫', c: '第十七章第二节 癫痫发作和癫痫综合征的临床表现', p: 308, d: '儿童期起病的全面性发作：活动突然停止、发呆、呼之不应，持续 5～20 秒。', f: '一般不跌倒，手中物体可落地，可机械重复原有简单动作；发作时脑电图呈双侧对称 3 Hz 棘-慢综合波；每日可发作数次至数百次，发作后立即清醒，事后不能回忆；用丙戊酸、乙琥胺等，卡马西平可能加重（表 17-4、17-5）。', s: '儿童突然发呆 5～20 秒，脑电图 3 Hz 棘-慢波' },
    { id: 'esyn', t: '癫痫综合征', en: 'epilepsy syndrome', g: '运动障碍与癫痫', c: '第十七章 癫痫（章首）', p: 305, d: '由特定病因所致，具有特征性临床和脑电图表现的癫痫。', f: '与起病年龄密切相关：如婴儿痉挛症在 1 岁内起病，儿童失神癫痫发病高峰在 6～7 岁，肌阵挛癫痫在青春期前后起病（p306）。', s: '特定病因 + 特征性临床和脑电图表现的癫痫' },
    { id: 'nmosd', t: '视神经脊髓炎谱系疾病', en: 'neuromyelitis optica spectrum disorders, NMOSD', g: '脱髓鞘与感染免疫', c: '第十五章第二节 视神经脊髓炎谱系疾病', p: 273, d: '免疫介导的、主要累及视神经和脊髓的原发性中枢神经系统炎性脱髓鞘疾病。', f: 'AQP4-IgG 是重要的诊断标志；脊髓病灶常 ≥3 个椎体节段；脑脊液寡克隆区带阳性率低；六组核心症状：视神经炎、急性脊髓炎、极后区综合征、急性脑干综合征、急性间脑综合征、大脑综合征。', s: '主要累及视神经和脊髓，AQP4 抗体阳性' },
    { id: 'apsyn', t: '极后区综合征', en: 'area postrema syndrome', g: '脱髓鞘与感染免疫', c: '第十五章第二节 视神经脊髓炎谱系疾病', p: 273, d: '不能用其他原因解释的顽固性呃逆、恶心、呕吐，与影像上延髓极后区受累相对应。', f: 'NMOSD 的六组核心症状之一，可为单一首发症状；部分病灶与脊髓病变相连续。', s: '顽固性呃逆、呕吐，延髓极后区受累' },
    { id: 'adem', t: '急性播散性脑脊髓炎', en: 'acute disseminated encephalomyelitis, ADEM', g: '脱髓鞘与感染免疫', c: '第十五章第三节 急性播散性脑脊髓炎', p: 277, d: '广泛累及脑和脊髓的急性炎性脱髓鞘疾病，通常发生在感染、出疹或疫苗接种后。', f: '病理为多灶性、弥散性小静脉周围髓鞘脱失；好发于儿童和青壮年，多在感染或疫苗接种后 1～2 周急性起病；以精神异常、意识障碍等大脑弥漫性损害为主的多灶性神经功能障碍，可累及脊髓、小脑、锥体外系和脑膜。', s: '感染或疫苗接种后急性多灶性脑脊髓脱髓鞘' },
    { id: 'cpm', t: '脑桥中央髓鞘溶解症', en: 'central pontine myelinolysis, CPM', g: '脱髓鞘与感染免疫', c: '第十五章第六节 脑桥中央髓鞘溶解症', p: 281, d: '以脑桥基底部对称性脱髓鞘为病理特征的少见致死性中枢神经系统脱髓鞘疾病。', f: '首位病因是水、电解质紊乱，特别是慢性低钠血症（通常 <120 mmol/L）的快速纠正，其次是慢性酒精中毒；表现为假性延髓麻痹、中枢性四肢瘫和意识障碍，首发常为声音嘶哑、发音困难；MRI 示脑桥基底部对称的“蝙蝠翅样”病灶（p282）。', s: '快速纠正低钠后脑桥基底部对称性脱髓鞘' },
    { id: 'ae', t: '自身免疫性脑炎', en: 'autoimmune encephalitis, AE', g: '脱髓鞘与感染免疫', c: '第十四章 自身免疫性脑炎（章首）', p: 262, d: '泛指一类由自身免疫机制介导的脑炎；合并相关肿瘤者称为副肿瘤性 AE。', f: '主要表现为精神行为异常、认知障碍、癫痫发作和不同程度的意识障碍；抗 NMDAR 脑炎是最主要的类型；依靠脑脊液和血清配对的抗体检测确诊；首次发病均应接受一线免疫治疗（激素、IVIg 和/或血浆置换），合并肿瘤者切除肿瘤（p263）。', s: '自身免疫介导的脑炎，抗 NMDAR 脑炎最主要' },
    { id: 'cjd', t: '克-雅病', en: 'Creutzfeldt-Jakob disease, CJD', g: '脱髓鞘与感染免疫', c: '第十三章第四节 朊蛋白病', p: 250, d: '最常见的人类朊蛋白病，以快速进展性痴呆、肌阵挛、锥体束或锥体外系损伤、视觉障碍或小脑症状、无动性缄默为主要表现。', f: '中期约 2/3 出现肌阵挛，最具特征性；脑电图周期性 1～2 Hz 三相尖慢复合波，脑脊液 14-3-3 蛋白可阳性，MRI DWI 皮层或基底节高信号；尚无有效治疗，90% 于病后 1 年内死亡（p251）。', s: '朊蛋白病：快速进展性痴呆 + 肌阵挛' },
    { id: 'gbs', t: '吉兰-巴雷综合征', en: 'Guillain-Barré syndrome, GBS', g: '周围神经与肌肉', c: '第十九章第二节 脊神经疾病', p: 345, d: '一种自身免疫介导的多发性脊神经根神经病，也常累及脑神经。', f: '急性起病，大部分 2 周左右达高峰、几乎都在 4 周内达高峰；四肢弛缓性无力，常有脑脊液蛋白-细胞分离，多呈单时相、自限性；呼吸肌麻痹是主要死因；IVIg 或血浆置换治疗，指南不推荐糖皮质激素（p348）。', s: '急性四肢弛缓性瘫 + 蛋白-细胞分离，自限性' },
    { id: 'bell', t: '特发性面神经麻痹', en: 'idiopathic facial palsy (Bell palsy)', g: '周围神经与肌肉', c: '第十九章第一节 脑神经疾病', p: 335, d: '又称贝尔麻痹、面神经炎：茎乳孔内面神经非特异性炎症导致的周围性面瘫，是面瘫最常见的原因。', f: '常在受凉或上呼吸道感染后急性起病，约 3 天达高峰；单侧闭目、皱眉、鼓腮、示齿无力，鼻唇沟变浅，口角歪向健侧；闭眼时眼球向外上方转动露出白色巩膜，称贝尔征；膝状神经节前受损可有舌前 2/3 味觉障碍和听觉过敏。', s: '茎乳孔内面神经炎症所致的周围性面瘫' },
    { id: 'tn', t: '三叉神经痛', en: 'trigeminal neuralgia', g: '周围神经与肌肉', c: '第十九章第一节 脑神经疾病', p: 334, d: '原发性三叉神经痛的简称，表现为三叉神经分布区内短暂的反复发作性剧痛。', f: '常于 40 岁以后起病，女性多见；骤然发生的闪电样、刀割样剧痛，多单侧，以第二、三支多见；口角、鼻翼、颊部或舌部轻触即可诱发（扳机点）；每次数秒至数分钟，间歇期如常人；药物首选卡马西平或奥卡西平（p335）。', s: '三叉神经分布区数秒的闪电样剧痛，有扳机点' },
    { id: 'chol', t: '胆碱能危象', en: 'cholinergic crisis', g: '周围神经与肌肉', c: '第二十一章第一节 重症肌无力', p: 359, d: '重症肌无力患者因应用胆碱酯酶抑制剂过量引起的呼吸困难。', f: '常伴瞳孔缩小、汗多、唾液分泌增多等药物副作用；注射新斯的明后无效，症状反而加重；先保持呼吸道通畅（气管插管或切开，必要时呼吸机），并暂停胆碱酯酶抑制剂，观察一段时间后再恢复使用（p361）。', x: '肌无力危象：疾病进展所致，注射新斯的明后显著好转，应加大胆碱酯酶抑制剂用量。', s: '胆碱酯酶抑制剂过量：瞳孔小、多汗，新斯的明加重' },
    { id: 'pp', t: '周期性瘫痪', en: 'periodic paralysis', g: '周围神经与肌肉', c: '第二十一章第二节 周期性瘫痪', p: 362, d: '以反复发作的骨骼肌弛缓性瘫痪为特征的一组肌病；发作时肌无力持续数小时或数天，发作间歇期肌力完全正常。', f: '分低钾型、高钾型、正常钾型和 Andersen-Tawil 综合征，以低钾型最常见：发作性肌无力、血清钾降低、补钾后肌无力迅速缓解；继发性者见于甲状腺功能亢进、肾小管酸中毒等。', s: '反复发作的弛缓性瘫，间歇期肌力正常' },
    { id: 'gower', t: '高尔征（Gower 征）', en: 'Gowers sign', g: '周围神经与肌肉', c: '第二十一章第四节 进行性肌营养不良', p: 368, d: '患者从仰卧位起立时，先翻身成俯跪位，以双手和双腿支撑躯干，再用手按压膝部辅助股四头肌，身体呈深鞠躬位，最后双手攀附下肢缓慢站立。', f: '为肌病的特征性表现，反映骨盆带肌和股四头肌无力；是 Duchenne 型肌营养不良的典型体征，常伴鸭步和腓肠肌假性肥大，血清肌酸激酶显著升高。', s: '起立时双手攀附下肢才能站起（近端肌无力）' },
    { id: 'mnd', t: '运动神经元病', en: 'motor neuron disease, MND', g: '周围神经与肌肉', c: '第十二章 运动神经元病（章首）', p: 236, d: '一系列以上、下运动神经元损害为突出表现的慢性进行性神经系统变性疾病。', f: '4 种类型：肌萎缩侧索硬化（最常见）、进行性肌萎缩、进行性延髓麻痹、原发性侧索硬化；肌无力、肌萎缩、肌束震颤、延髓麻痹和锥体束征的不同组合，无感觉障碍，肌电图呈神经源性损害（p238）；中位生存期 3～5 年。', s: '上、下运动神经元同时受损，无感觉障碍' },
    { id: 'scd', t: '脊髓亚急性联合变性', en: 'subacute combined degeneration, SCD', g: '周围神经与肌肉', c: '第十八章第三节 脊髓亚急性联合变性', p: 325, d: '由维生素 B12 缺乏引起的神经系统变性疾病，病变主要累及脊髓后索、侧索及周围神经。', f: '中年以后亚急性或慢性起病；后索损害：踩棉花感、感觉性共济失调、振动觉和位置觉障碍、Romberg 征阳性；侧索损害：双下肢痉挛性瘫痪、病理征阳性；周围神经损害：手足末端感觉异常；补充维生素 B12 治疗。', s: '维生素 B12 缺乏：后索 + 侧索 + 周围神经受损' },
    { id: 'raynaud', t: '雷诺病', en: 'Raynaud disease', g: '周围神经与肌肉', c: '第二十章第一节 雷诺病', p: 350, d: '又称肢端动脉痉挛病：阵发性肢端小动脉痉挛引起局部缺血导致的疾病。', f: '表现为四肢末端（以手指为主）对称性皮肤苍白、发绀，继之痉挛的血管扩张充血而皮肤发红，伴指（趾）疼痛等感觉异常；多见于青年女性，寒冷或情绪激动可诱发。', s: '肢端小动脉阵发性痉挛：手指苍白→发绀→发红' }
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
    title: '名词解释速记·扩展（清单外 44 个）',
    sub: '老师清单以外的高频名词：脑血管病、定位与症状、意识与认知、运动障碍与癫痫、脱髓鞘与感染免疫、周围神经与肌肉；先说两句（定义 + 特点或定位），再看答案自评，全部按第 9 版教材核对并标页码',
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
