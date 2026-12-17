(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  // 每例：选项第一个为正确答案（显示时按固定顺序打乱）
  var C = [
    { id: 'mca', g: '大脑与血管', n: '偏瘫 + 失语，上肢重', v: '68 岁男性，右利手，晨起发现右上肢无力、说话费力：能听懂，但只能说出单字。右侧鼻唇沟变浅、伸舌右偏，右上肢肌力 2 级，右下肢 4 级。', o: ['左侧大脑中动脉上干（皮层支）', '左侧大脑前动脉', '左侧内囊（豆纹动脉）', '左侧脑桥基底部', '右侧大脑中动脉'], why: '面、上肢重于下肢 + 运动性失语 → 优势半球额叶外侧面，大脑中动脉上干供血；内囊病变上下肢均等，一般无失语。', les: [['cortex', 'L']], link: ['stroke-territory.html#mca-sup', '大脑中动脉上干'], body: function (b) { b.face('R', 'cent', true); b.set('motor', ['faceLoR', 'armR'], 1, 0); b.set('motor', ['legR'], .35, 0); } },
    { id: 'capsule', g: '大脑与血管', n: '三偏，上下肢均等', v: '高血压 20 年，活动中突发右侧肢体无力、麻木，右侧视物不见。右侧中枢性面舌瘫，右上、下肢肌力均 2 级，右侧偏身感觉减退，右侧同向偏盲，语言正常。', o: ['左侧内囊', '左侧大脑中动脉上干', '左侧丘脑', '左侧脑桥', '右侧内囊'], why: '偏瘫、偏身感觉障碍、偏盲（三偏），上下肢程度相近 → 对侧内囊；高血压、活动中起病首先想壳核-内囊出血。', les: [['capsule', 'L']], link: ['stroke-territory.html#lsa', '豆纹动脉与内囊'], body: function (b) { b.face('R', 'cent', true); b.set('motor', ['faceLoR', 'armR', 'trunkR', 'legR'], 1, 0); b.set('pt', ['armR', 'trunkR', 'legR'], .9, 0); } },
    { id: 'aca', g: '大脑与血管', n: '下肢重 + 尿失禁', v: '72 岁女性，突发左下肢无力，左上肢仅轻度无力（以近端为主），伴尿失禁、反应迟钝，左手出现强握反射。', o: ['右侧大脑前动脉', '左侧大脑前动脉', '右侧大脑中动脉', '右侧内囊', '胸髓'], why: '下肢、足和膀胱括约肌代表区在内侧面旁中央小叶，由大脑前动脉供血；下肢重于上肢 + 尿失禁 + 额叶症状 → 对侧（右侧）大脑前动脉。', les: [['aca', 'R']], link: ['motor.html#homunculus', '倒人状排列'], body: function (b) { b.set('motor', ['legL', 'footL'], 1, 0); b.set('motor', ['armL'], .3, 0); } },
    { id: 'gaze', g: '大脑与血管', n: '双眼凝视 + 偏瘫', v: '右侧基底节-额叶大量出血，昏迷。双眼持续向右侧凝视，左侧肢体瘫痪。', o: ['右侧大脑半球（额叶侧视中枢）', '右侧脑桥', '左侧脑桥', '左侧大脑半球', '中脑背侧'], why: '大脑半球破坏性病灶：双眼看向病灶侧（背离偏瘫侧）；若双眼看向偏瘫侧，则想到对侧脑桥。', les: [['cortex', 'R']], link: ['eye.html#gaze', '共同偏视'], body: function (b) { b.eye('R', { dx: -2.6 }); b.eye('L', { dx: -2.6 }); b.set('motor', ['faceLoL', 'armL', 'trunkL', 'legL'], 1, 0); b.face('L', 'cent', true); } },
    { id: 'uncal', g: '大脑与血管', n: '一侧瞳孔散大 + 昏迷', v: '右侧颞叶大量出血，剧烈头痛、喷射性呕吐，随后由嗜睡转为昏迷；右侧瞳孔散大、对光反射消失，左侧肢体瘫痪。', o: ['右侧小脑幕裂孔疝（钩回疝）', '枕骨大孔疝', '左侧钩回疝', '脑桥出血', '右侧动眼神经炎'], why: '颞叶钩回疝入小脑幕裂孔：先压同侧动眼神经（同侧瞳孔散大）和大脑脚（对侧偏瘫），再压迫中脑网状结构 → 昏迷。', les: [['temporal', 'R'], ['midbrain', 'R']], link: ['icp.html#uncal', '钩回疝'], body: function (b) { b.eye('R', { pupil: 3, ptosis: .25 }); b.set('motor', ['faceLoL', 'armL', 'trunkL', 'legL'], 1, 0); } },
    { id: 'wallenberg', g: '脑干', n: '交叉性感觉 + 声嘶', v: '55 岁男性，突发眩晕、呕吐、声音嘶哑、饮水呛咳。左侧面部痛温觉减退，右侧躯干和肢体痛温觉减退，左侧 Horner 征，左侧指鼻不准，四肢肌力正常。', o: ['左侧延髓背外侧', '右侧延髓背外侧', '左侧延髓内侧', '左侧脑桥', '右侧丘脑'], why: '同侧面 + 对侧身痛温觉障碍 + 疑核（声嘶、呛咳）+ 交感（Horner）+ 绳状体（同侧共济失调），无肢体瘫 → 同侧延髓背外侧（Wallenberg，椎动脉或小脑后下动脉）。', les: [['medulla', 'L']], link: ['brainstem.html#wallenberg', 'Wallenberg 综合征'], body: function (b) { b.set('pt', ['faceUpL', 'faceLoL', 'armR', 'trunkR', 'legR'], 1, 0); b.eye('L', { ptosis: .3, pupil: 1.1 }); b.ataxia('L', true); b.nyst(true, 1); } },
    { id: 'weber', g: '脑干', n: '动眼神经麻痹 + 对侧偏瘫', v: '62 岁女性，突发右眼睑下垂、复视。右眼外下斜视、瞳孔散大；左侧中枢性面舌瘫，左侧上下肢肌力 3 级，左侧病理征阳性。', o: ['右侧中脑大脑脚', '左侧中脑', '右侧脑桥', '右侧内囊', '右侧后交通动脉瘤'], why: '病灶侧动眼神经麻痹 + 对侧偏瘫（含中枢性面舌瘫）→ 同侧中脑大脑脚（Weber）。后交通动脉瘤只压动眼神经，不伴偏瘫。', les: [['midbrain', 'R']], link: ['brainstem.html#weber', 'Weber 综合征'], body: function (b) { b.eye('R', { ptosis: .75, pupil: 3, dx: -2.2, dy: 1.6 }); b.face('L', 'cent', true); b.set('motor', ['faceLoL', 'armL', 'trunkL', 'legL'], 1, 0); } },
    { id: 'millard', g: '脑干', n: 'Ⅵ、Ⅶ周围性瘫 + 对侧偏瘫', v: '左眼内斜视、向左看时复视；左侧额纹消失、闭眼不全、口角右歪；右侧上下肢肌力 3 级，右侧 Babinski 征阳性。', o: ['左侧脑桥基底部（腹外侧）', '右侧脑桥', '左侧内囊', '左侧中脑', '左侧延髓'], why: '同侧展神经 + 面神经周围性瘫 + 对侧偏瘫 → 同侧脑桥腹外侧（Millard-Gubler）；再加向病灶侧凝视麻痹为 Foville。', les: [['pons', 'L']], link: ['brainstem.html#millard', 'Millard-Gubler 综合征'], body: function (b) { b.face('L', 'peri'); b.eye('L', { dx: -2.2 }); b.set('motor', ['armR', 'trunkR', 'legR'], 1, 0); } },
    { id: 'ino', g: '脑干', n: '一眼不能内收，辐辏好', v: '28 岁女性，复视。向左注视时右眼不能内收、左眼外展伴水平眼震；向右看正常；辐辏反射正常。半年前曾有一过性视力下降。', o: ['右侧内侧纵束', '左侧内侧纵束', '右侧动眼神经', '左侧展神经', '右侧额叶'], why: '内收不能的一侧就是病灶侧内侧纵束；辐辏保留排除动眼神经和内直肌病变；青年 + 视神经炎病史 → 多发性硬化。', les: [['pons', 'R']], link: ['eye.html#ino', '核间性眼肌麻痹'], body: function (b) { b.eye('R', { dx: 0 }); b.eye('L', { dx: 2.6 }); b.nyst(true, 1); } },
    { id: 'transverse', g: '脊髓', n: '截瘫 + 感觉平面 + 尿潴留', v: '25 岁男性，感冒后 1 周突发双下肢无力，2 天内完全瘫痪。双下肢肌张力低、腱反射消失、病理征阴性，脐平面以下各种感觉消失，尿潴留。', o: ['胸髓 T10 横贯性损害（脊髓休克期）', '腰膨大', '马尾', '吉兰-巴雷综合征', '双侧大脑前动脉'], why: '感觉平面（脐 = T10）+ 截瘫 + 括约肌障碍 → 脊髓横贯性损害（急性脊髓炎）；急性期软瘫、反射消失是脊髓休克。GBS 没有感觉平面。', les: [['thoracic', 'B']], link: ['spinal.html#transverse', '脊髓横贯性损害'], body: function (b) { b.set('lmn', ['legR', 'legL'], 1, 0); ['R', 'L'].forEach(function (s) { b.band('pt', s, 232, 280); b.band('deep', s, 232, 280); }); b.set('pt', ['legR', 'legL'], 1, 0); } },
    { id: 'hemisection', g: '脊髓', n: '同侧瘫 + 对侧痛温觉', v: '右胸背部刀刺伤后：右下肢肌力 2 级、腱反射亢进、Babinski 征阳性，右下肢位置觉、振动觉消失；左侧肋缘以下痛温觉消失。', o: ['右侧胸髓半切', '左侧胸髓半切', '胸髓横贯', '右侧坐骨神经', '左侧内囊'], why: '同侧上运动神经元瘫 + 同侧深感觉障碍 + 对侧痛温觉障碍（平面低 1–2 节）→ 同侧脊髓半切（Brown-Séquard）。', les: [['thoracic', 'R']], link: ['spinal.html#hemisection', '脊髓半切'], body: function (b) { b.set('motor', ['legR'], 1, 0); b.band('deep', 'R', 214, 280); b.set('deep', ['legR'], 1, 0); b.band('pt', 'L', 232, 280); b.set('pt', ['legL'], 1, 0); } },
    { id: 'scd', g: '脊髓', n: '踩棉花 + 病理征 + B12↓', v: '胃大部切除术后 5 年，双足麻木、踩棉花感，夜间走路不稳。双下肢位置觉、振动觉减退，Romberg 征阳性，双下肢腱反射亢进、Babinski 征阳性；血清维生素 B₁₂ 降低。', o: ['脊髓后索 + 侧索（亚急性联合变性）', '小脑蚓部', '双侧内囊', '单纯多发性神经病', '马尾'], why: '深感觉障碍（后索）+ 锥体束征（侧索）+ 维生素 B₁₂ 缺乏 → 亚急性联合变性；常合并周围神经损害。', les: [['post', 'B']], link: ['spinal.html#scd', '亚急性联合变性'], body: function (b) { b.set('deep', ['legR', 'legL'], 1, 0); b.band('deep', 'R', 232, 280); b.band('deep', 'L', 232, 280); b.set('motor', ['legR', 'legL'], .5, 0); } },
    { id: 'als', g: '周围神经与肌肉', n: '萎缩束颤 + 病理征', v: '58 岁男性，双手无力 1 年，渐累及下肢。双手大小鱼际、骨间肌萎缩，可见肌束颤动；四肢腱反射亢进，双侧 Babinski 征阳性；感觉正常，二便正常。', o: ['上、下运动神经元同时受累（ALS）', '颈椎病', '多发性神经病', '重症肌无力', '脊髓空洞症'], why: '萎缩 + 束颤（下运动神经元）与腱反射亢进 + 病理征（上运动神经元）并存，无感觉、括约肌障碍 → 肌萎缩侧索硬化。', les: [['cortex', 'B'], ['cervical', 'B']], link: ['dementia.html#als', '肌萎缩侧索硬化'], body: function (b) { b.set('lmn', ['handR', 'handL', 'armR', 'armL'], .9, 0); b.set('motor', ['legR', 'legL'], .8, 0); b.tongue({ atrophy: true }); } },
    { id: 'poly', g: '周围神经与肌肉', n: '手套-袜套', v: '糖尿病 10 年，双足麻木、针刺感 1 年，逐渐上升至小腿，双手指尖也麻。四肢远端痛觉减退呈手套-袜套样分布，双侧踝反射消失。', o: ['周围神经（多发性神经病）', '胸髓', '双侧丘脑', '马尾', '肌肉'], why: '四肢远端对称性感觉障碍 + 腱反射减弱 → 多发性神经病（末梢型），糖尿病最常见。', les: [['nerve', 'B']], link: ['nerve.html#poly', '多发性神经病'], body: function (b) { b.set('pt', ['handR', 'handL', 'footR', 'footL'], 1, 0); b.set('lmn', ['footR', 'footL'], .6, 0); } },
    { id: 'radial', g: '周围神经与肌肉', n: '垂腕', v: '肱骨中段骨折后，左手腕不能背伸，手指不能伸直，左手背虎口区麻木；伸肘正常。', o: ['左侧桡神经（桡神经沟处）', '左侧正中神经', '左侧尺神经', 'C7 神经根', '左侧臂丛下干'], why: '垂腕 + 虎口背侧感觉减退 → 桡神经；伸肘保留说明损伤在肱三头肌分支以下（肱骨中段）。', les: [['armnerve', 'L']], link: ['nerve.html#radial', '桡神经麻痹'], body: function (b) { b.set('lmn', ['handL'], 1, 0); b.set('pt', ['handL'], .8, 0); } },
    { id: 'mg', g: '周围神经与肌肉', n: '晨轻暮重的眼睑下垂', v: '30 岁女性，双眼睑下垂、复视 3 个月，晨轻暮重，休息后好转；瞳孔正常，四肢腱反射正常，感觉正常。新斯的明试验阳性。', o: ['神经肌肉接头（重症肌无力）', '动眼神经', '中脑', '眼咽型肌营养不良', '海绵窦'], why: '波动性、易疲劳的眼外肌无力，瞳孔不受累，新斯的明试验阳性 → 神经肌肉接头（突触后膜 AChR 抗体）。', les: [['nmj', 'B']], link: ['nmj.html#mg', '重症肌无力'], body: function (b) { b.eye('R', { ptosis: .5 }); b.eye('L', { ptosis: .35, dx: .8 }); } },
    { id: 'dmd', g: '周围神经与肌肉', n: '男孩 + Gowers 征', v: '6 岁男孩，走路摇摆、易跌倒、上楼困难；从地上站起需双手撑膝、扶大腿；双侧小腿粗大发硬；CK 为正常的 60 倍。', o: ['肌肉（Duchenne 肌营养不良）', '周围神经', '神经肌肉接头', '脊髓前角', '小脑'], why: '近端无力 + Gowers 征 + 腓肠肌假性肥大 + CK 极高 → 肌源性，X 连锁隐性的 DMD。', les: [['muscle', 'B']], link: ['muscle.html#dmd', 'Gowers 征'], body: function (b) { b.set('lmn', ['legR', 'legL'], .9, 0); b.set('lmn', ['armR', 'armL'], .45, 0); } }
  ];
  var PERM = [[0, 1, 2, 3, 4], [1, 0, 2, 3, 4], [2, 1, 0, 3, 4], [3, 1, 2, 0, 4], [4, 1, 2, 3, 0]];
  C.forEach(function (c, i) { var p = PERM[(i * 3 + 1) % 5], opts = p.map(function (k) { return c.o[k]; }); c.opts = opts; c.a = opts.indexOf(c.o[0]); });
  var ITEMS = C.map(function (c, i) { return { id: c.id, name: '病例 ' + (i + 1) + '：' + c.n, short: (i + 1) + ' ' + c.n, group: c.g, cap: '先自己判断病变部位，再点选项看答案', tourMs: 9000 }; });
  var QUIZ = C.map(function (c) { return { q: c.v + ' 病变最可能位于', o: c.opts, a: c.a, why: c.why, id: c.id }; });
  var L = {}, seq = null;
  function byId(id) { return C.filter(function (c) { return c.id === id; })[0]; }
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; draw(byId(id)); return { html: html(byId(id)), cap: '先自己判断，再点右侧选项' }; }
  function tick(t) { if (seq && seq.tick) seq.tick(t); }
  // 神经轴示意：患者右侧在画面左边
  var MKP = {
    cortex: { R: [430, 84], L: [610, 84] }, capsule: { R: [494, 122], L: [546, 122] }, aca: { R: [508, 58], L: [532, 58] }, temporal: { R: [420, 140], L: [620, 140] },
    midbrain: { R: [508, 193], L: [532, 193] }, pons: { R: [503, 223], L: [537, 223] }, medulla: { R: [510, 255], L: [530, 255] },
    cervical: { R: [513, 312], L: [527, 312], B: [520, 312] }, thoracic: { R: [513, 362], L: [527, 362], B: [520, 362] }, post: { B: [520, 350] },
    nerve: { R: [478, 456], L: [562, 459] }, armnerve: { R: [444, 324], L: [596, 324] }, nmj: { B: [606, 492] }, muscle: { B: [640, 500] }
  };
  function axisDraw(g) {
    var G = S('g', null, g);
    S('ellipse', { cx: 520, cy: 112, rx: 118, ry: 66, class: 'brainS' }, G); S('line', { x1: 520, y1: 46, x2: 520, y2: 150, stroke: 'var(--edge)', 'stroke-width': 1.4 }, G);
    S('ellipse', { cx: 494, cy: 122, rx: 9, ry: 16, fill: 'var(--gm)', opacity: .6 }, G); S('ellipse', { cx: 546, cy: 122, rx: 9, ry: 16, fill: 'var(--gm)', opacity: .6 }, G);
    S('ellipse', { cx: 520, cy: 252, rx: 56, ry: 22, class: 'cbS' }, G);
    S('path', { d: 'M498,176 L542,176 L544,206 L496,206 Z', class: 'stem' }, G);
    S('path', { d: 'M496,206 L544,206 C556,214 556,234 544,242 L496,242 C484,234 484,214 496,206 Z', class: 'stem' }, G);
    S('path', { d: 'M500,242 L540,242 L534,272 L506,272 Z', class: 'stem' }, G);
    S('path', { d: 'M508,272 L532,272 L530,444 L510,444 Z', class: 'stem' }, G);
    S('path', { d: 'M512,310 C490,316 466,320 440,326 M528,310 C550,316 574,320 600,326', class: 'nrv' }, G);
    S('path', { d: 'M514,430 C500,446 478,458 456,470 M526,430 C540,446 562,458 600,488', class: 'nrv' }, G);
    S('rect', { x: 600, y: 484, width: 8, height: 14, rx: 2, fill: 'var(--cn)' }, G);
    S('ellipse', { cx: 640, cy: 500, rx: 22, ry: 10, class: 'mus' }, G);
    [['大脑', 404, 112, 'end'], ['中脑', 490, 196, 'end'], ['脑桥', 480, 228, 'end'], ['延髓', 494, 262, 'end'], ['小脑', 584, 262, 'start'], ['颈髓', 502, 300, 'end'], ['胸髓', 502, 380, 'end'], ['腰骶髓', 502, 430, 'end'], ['周围神经', 440, 486, 'end'], ['接头', 604, 476, 'middle'], ['肌肉', 640, 528, 'middle']].forEach(function (l) { T(G, l[1], l[2], l[0], { 'font-size': 11.5, 'text-anchor': l[3], class: 't-mut' }); });
    T(G, 418, 40, '右', { 'font-size': 12, class: 't-mut' }); T(G, 614, 40, '左', { 'font-size': 12, class: 't-mut' });
    return G;
  }
  function draw(c) {
    var g = L.root, idx = C.indexOf(c);
    S('rect', { x: 20, y: 18, width: 352, height: 512, rx: 12, class: 'pc' }, g);
    T(g, 36, 46, '病例 ' + (idx + 1), { 'font-size': 18, class: 't-b', fill: 'var(--acc)' });
    var y = Sh.block(g, 36, 76, c.v, { size: 14, width: 322, lh: 21 });
    var b = Body.create(g, { x: 196 - 120 * .5, y: Math.max(y + 4, 272), s: .5 });
    c.body(b);
    axisDraw(g);
    var marks = [];
    c.les.forEach(function (l) {
      var pos = MKP[l[0]], pts = l[1] === 'B' ? (pos.B ? [pos.B] : [pos.R, pos.L]) : [pos[l[1]]];
      pts.forEach(function (p) { var G = S('g', { opacity: 0 }, g); S('circle', { cx: p[0], cy: p[1], r: l[0] === 'thoracic' && l[1] === 'B' ? 14 : 10, class: 'lmk' }, G); var ring = S('circle', { cx: p[0], cy: p[1], r: 10, class: 'ring' }, G); marks.push({ G: G, ring: ring }); });
    });
    T(g, 684, 46, '病变最可能在哪里？', { 'font-size': 16, class: 't-b' });
    var boxes = c.opts.map(function (o, i) {
      var G = S('g', { style: 'cursor:pointer' }, g), yy = 62 + i * 50;
      var r = S('rect', { x: 676, y: yy, width: 264, height: 42, rx: 9, class: 'opt' }, G);
      T(G, 690, yy + 26, String.fromCharCode(65 + i) + '.', { 'font-size': 14, class: 't-b' });
      var lines = Sh.wrap(o, 15.5, 15.5);
      lines.slice(0, 2).forEach(function (ln, k) { T(G, 712, yy + (lines.length > 1 ? 18 + k * 17 : 26), ln, { 'font-size': 13.5 }); });
      G.addEventListener('click', function () { reveal(i); });
      return r;
    });
    var ans = S('g', { opacity: 0 }, g);
    S('rect', { x: 676, y: 320, width: 264, height: 210, rx: 10, class: 'ansbox' }, ans);
    T(ans, 690, 344, '答案：' + String.fromCharCode(65 + c.a), { 'font-size': 16, class: 't-b', fill: 'var(--ok)' });
    var yb = Sh.block(ans, 690, 368, c.why, { size: 13, width: 238, lh: 18 });
    var go = S('a', { href: c.link[0], target: '_blank', class: 'golink' }, ans);
    T(go, 690, Math.min(yb + 10, 518), '看图解：' + c.link[1] + ' →', { 'font-size': 13.5, class: 't-b', fill: 'var(--acc)' });
    var hint = T(g, 808, 352, '点选一个选项查看答案', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var done = false;
    function reveal(k) {
      if (done) return; done = true;
      boxes.forEach(function (r, i) { r.setAttribute('class', 'opt' + (i === c.a ? ' ok' : i === k ? ' no' : '')); });
      Sh.fade(ans, 1, 400); hint.setAttribute('opacity', 0);
      marks.forEach(function (m) { Sh.fade(m.G, 1, 400); });
      seq.rt = seq.t || 0;
      var d = document.querySelector('.pane details'); if (d) d.open = true;
      if (Sh.ui && Sh.ui.cap) Sh.ui.cap.innerHTML = '<b>病例 ' + (idx + 1) + '：' + c.n + '</b><span>答案：' + c.o[0] + '</span>';
    }
    var auto = (Sh.tour || Sh.mode === 'shot') ? 4200 : Infinity;
    seq.tick = function (t) {
      seq.t = t;
      if (!done && t > auto) reveal(c.a);
      if (done) marks.forEach(function (m) { var w = ((t - seq.rt) % 1400) / 1400; m.ring.setAttribute('r', (10 + w * 16).toFixed(1)); m.ring.setAttribute('opacity', (1 - w).toFixed(2)); });
    };
  }
  function html(c) {
    var i = C.indexOf(c), A = function (k) { return String.fromCharCode(65 + k); };
    return '<h2>病例 ' + (i + 1) + '：' + c.n + '</h2><p>' + c.v + '</p><p><b>病变最可能位于：</b></p><ul style="list-style:none;padding-left:0">' + c.opts.map(function (o, k) { return '<li>' + A(k) + '. ' + o + '</li>'; }).join('') + '</ul>' +
      '<details><summary>答案</summary><p><b>' + A(c.a) + '. ' + c.o[0] + '</b></p><p>' + c.why + '</p><p>动画复习：<a href="' + c.link[0] + '">' + c.link[1] + '</a></p></details>';
  }
  var TABLE = '<h2>定位关键词速查</h2><div class="tw"><table><tr><th>看到</th><th>想到</th></tr>' +
    '<tr><td>面、上肢重 + 失语</td><td>优势半球大脑中动脉皮层支</td></tr><tr><td>三偏、上下肢均等</td><td>内囊</td></tr><tr><td>下肢重 + 尿失禁</td><td>大脑前动脉</td></tr>' +
    '<tr><td>同侧脑神经 + 对侧肢体</td><td>脑干（Ⅲ中脑、Ⅵ/Ⅶ脑桥、Ⅸ/Ⅹ/Ⅻ延髓）</td></tr><tr><td>同侧面 + 对侧身痛温觉</td><td>延髓背外侧</td></tr>' +
    '<tr><td>感觉平面 + 截瘫 + 括约肌</td><td>脊髓横贯</td></tr><tr><td>同侧瘫、深感觉 + 对侧痛温</td><td>脊髓半切</td></tr><tr><td>深感觉 + 锥体束征 + B₁₂↓</td><td>亚急性联合变性</td></tr>' +
    '<tr><td>萎缩束颤 + 病理征，无感觉障碍</td><td>ALS</td></tr><tr><td>手套-袜套</td><td>多发性神经病</td></tr><tr><td>波动性无力、眼睑下垂</td><td>神经肌肉接头</td></tr><tr><td>近端无力 + CK↑</td><td>肌肉</td></tr></table></div>';
  Sh.mount({
    title: '定位诊断病例训练',
    sub: '17 道考试风格病例：先自己判断，点选答案后在神经轴上标出病灶，并跳到对应的动画图解复习',
    items: ITEMS, defaultId: 'wallenberg', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); },
    render: render, quiz: QUIZ, table: TABLE, tableName: '定位关键词'
  });
})();
