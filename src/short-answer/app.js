(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var BC = ['var(--mot)', 'var(--stt)', 'var(--dcml)', 'var(--cn)'];
  function tw(s) { var n = 0; for (var i = 0; i < s.length; i++) n += /[\x00-\xff]/.test(s[i]) ? 0.56 : 1; return n; }

  // 每题：q 题目，k 简称，tag 出处，b 分支 [名称, [叶子...]]；叶子写成 “标签｜内容”，{{ }} 为关键词（自测时遮住）
  var D = [
    { id: 'se', k: '癫痫持续状态', q: '癫痫持续状态的定义、常见病因与治疗', tag: '2025-12-31 本部主卷 · 简答 10 分', b: [
      ['定义', ['传统定义｜发作持续 {{30 分钟}}以上，或反复发作、间歇期{{意识未恢复}}', '新定义 t1｜全面惊厥性发作持续 {{5 分钟}}即应启动治疗', '新定义 t2｜全面惊厥性 {{30 分钟}}后可造成长期神经元损伤']],
      ['病因', ['最常见｜{{不恰当停用或减量抗癫痫药}}', '其他｜急性脑病、脑外伤、脑卒中、颅内感染、中毒、代谢紊乱']],
      ['治疗', ['一般措施｜保持{{呼吸道通畅}}、吸氧、建静脉通道、查血糖电解质', '一线（5 分钟启动）｜{{苯二氮䓬类}}：{{地西泮}}或劳拉西泮静注，或咪达唑仑肌注；院前可用咪达唑仑口鼻黏膜或地西泮直肠给药', '二线｜静脉{{丙戊酸}}、苯巴比妥、左乙拉西坦、苯妥英或磷苯妥英', '三线（难治性）｜{{全身麻醉药}}静脉：咪达唑仑、丙泊酚、戊巴比妥、硫喷妥', '病因与并发症｜查找病因；防治{{脑水肿}}、酸中毒、高热；控制后维持用药']]
    ] },
    { id: 'pd', k: '帕金森病', q: '帕金森病的临床表现', tag: '2025-12 本部分卷 · 简答 10 分；非运动症状 2024-01 考过', b: [
      ['运动症状', ['静止性震颤｜一侧上肢远端开始，{{搓丸样}}，静止时明显、睡眠时消失', '肌强直｜{{铅管样}}强直；合并震颤为{{齿轮样}}强直', '运动迟缓（核心）｜{{面具脸}}、{{写字过小}}、动作启动困难', '姿势平衡障碍｜{{慌张步态}}、冻结步态，后拉试验阳性']],
      ['非运动症状', ['感觉障碍｜{{嗅觉减退}}（疾病早期即可出现）；中晚期肢体麻木、疼痛', '睡眠障碍｜{{快速眼动期睡眠行为障碍}}、日间嗜睡', '自主神经｜{{便秘}}、直立性低血压、排尿障碍、多汗、皮脂溢出', '精神认知｜抑郁、焦虑、幻觉，晚期{{痴呆}}']],
      ['起病特点', ['起病｜中老年、隐匿起病，一侧开始，呈 {{N 字形}}进展', '诊断｜依靠病史和体征，{{左旋多巴}}有效；常规 CT/MRI 无特征']]
    ] },
    { id: 'myelitis', k: '急性脊髓炎', q: '急性脊髓炎的临床表现和辅助检查', tag: '2025-12-31 仁济卷 · 简答 10 分', b: [
      ['临床表现', ['起病｜青壮年，病前常有{{上呼吸道感染}}、腹泻或疫苗接种；急性起病', '部位｜{{胸髓 T3–T5}} 最常受累', '运动｜截瘫；早期{{脊髓休克}}（软瘫、反射消失），2–4 周后转为硬瘫', '感觉｜病变节段以下{{传导束型}}感觉缺失，上缘可有束带感', '自主神经｜早期{{尿潴留}}（无张力性膀胱），后期反射性膀胱；平面以下少汗']],
      ['辅助检查', ['脑脊液｜压力正常、{{压颈试验通畅}}；细胞、蛋白正常或轻度增高', '脊髓 MRI（首选）｜病变节段{{脊髓增粗}}，T2 高信号，可强化', '电生理｜诱发电位（VEP、SEP、MEP）、肌电图', '血清抗体｜{{AQP4-IgG}}、MOG-IgG，排除视神经脊髓炎谱系疾病']]
    ] },
    { id: 'tia', k: '短暂性脑缺血发作', q: 'TIA 的临床特点及两个动脉系统的表现', tag: '2024-01 实考 · 高概率复考', b: [
      ['临床特点', ['人群｜中老年，有高血压、糖尿病、动脉硬化等危险因素', '起病｜突然起病，症状一般多在{{数分钟至数小时}}内恢复', '恢复｜不遗留神经功能缺损症状和体征；{{没有急性脑梗死的影像学证据}}', '复发｜常{{反复发作}}，每次表现相似']],
      ['颈内动脉系统', ['常见｜对侧单肢无力或轻偏瘫、对侧感觉障碍', '特征性｜病灶侧{{单眼一过性黑矇}} + 对侧偏瘫；优势半球{{失语}}']],
      ['椎-基底动脉系统', ['常见｜{{眩晕}}、平衡障碍、复视、共济失调', '特征性｜{{跌倒发作}}、{{短暂性全面遗忘}}、双眼视力障碍']]
    ] },
    { id: 'risk', k: '脑血管病危险因素', q: '脑血管病的危险因素', tag: '2024-01 实考', b: [
      ['可干预', ['高血压｜{{最重要}}、独立的危险因素', '心脏病｜{{心房颤动}}（心源性栓塞）、瓣膜病、心肌梗死', '代谢｜{{糖尿病}}、血脂异常，加速动脉粥样硬化', '生活方式｜{{吸烟}}、酗酒、肥胖、缺乏运动', '既往史｜{{TIA}} 与卒中史，复发风险高', '其他｜颈动脉狭窄、高同型半胱氨酸血症、口服避孕药']],
      ['不可干预', ['年龄｜55 岁以后每 10 年风险约{{增加 1 倍}}', '其他｜性别、种族、{{遗传}}（家族史）']]
    ] },
    { id: 'osserman', k: '重症肌无力分型', q: '重症肌无力成人 Osserman 分型', tag: '2024-01 实考（新版改用 MGFA，旧分型仍考）', b: [
      ['Osserman 分型', ['Ⅰ 型｜{{眼肌型}}：只累及眼外肌', 'ⅡA 型｜{{轻度全身型}}：四肢轻度受累，无明显咽喉肌受累', 'ⅡB 型｜{{中度全身型}}：四肢明显受累，伴{{延髓肌}}无力（构音、吞咽）', 'Ⅲ 型｜{{急性重症型}}：数周内累及呼吸肌，常有危象、胸腺瘤', 'Ⅳ 型｜{{迟发重症型}}：病程 2 年以上，由Ⅰ、Ⅱ型发展而来', 'Ⅴ 型｜{{肌萎缩型}}：少数患者伴肌萎缩']],
      ['MGFA 分型（新）', ['Ⅰ 型｜单纯{{眼肌}}无力', 'Ⅱ–Ⅳ 型｜轻、中、重度全身无力；a 以肢体为主，b 以{{延髓肌}}为主', 'Ⅴ 型｜需{{气管插管}}']]
    ] },
    { id: 'migraine', k: '偏头痛', q: '偏头痛的分类与治疗原则', tag: '2024-01 实考', b: [
      ['分类', ['无先兆偏头痛｜{{最常见}}类型', '有先兆偏头痛｜典型先兆（{{视觉}}最常见）、脑干先兆、偏瘫性、视网膜性', '慢性偏头痛｜每月头痛 {{≥15 天}}，持续 3 个月以上', '偏头痛并发症｜偏头痛持续状态、不伴脑梗死的持续先兆、偏头痛性脑梗死、先兆诱发的癫痫发作', '其他｜很可能的偏头痛；可能与偏头痛相关的周期综合征（周期性呕吐、腹型偏头痛、良性发作性眩晕）']],
      ['急性期', ['轻中度｜{{NSAIDs}}、对乙酰氨基酚', '中重度或无效｜特异性药物：{{曲普坦类}}（舒马普坦等）、CGRP 受体拮抗剂；禁用含{{阿片类、巴比妥类}}的复方止痛药']],
      ['预防', ['药物｜β 受体拮抗剂{{普萘洛尔}}、托吡酯、丙戊酸盐、阿米替林、{{氟桂利嗪}}、坎地沙坦、CGRP 类药物', '非药物｜避免诱因：熬夜、饮酒、奶酪、巧克力、强光']]
    ] },
    { id: 'gbs', k: '吉兰-巴雷综合征', q: '吉兰-巴雷综合征（AIDP）的临床表现', tag: '2024-01 论述', b: [
      ['起病', ['前驱事件｜发病前 {{4 周内}}常有{{呼吸道或胃肠道感染}}（空肠弯曲菌）、疫苗接种史', '病程｜急性起病，约 {{2 周}}达高峰']],
      ['运动', ['瘫痪｜{{对称性弛缓性瘫痪}}，多从双下肢开始向上发展', '反射｜腱反射{{减弱或消失}}，病理征阴性', '呼吸｜严重者{{呼吸肌麻痹}}，是主要死因']],
      ['感觉与脑神经', ['感觉｜肢体远端感觉异常，{{手套-袜套样}}感觉减退', '脑神经｜{{双侧周围性面瘫}}最常见，其次为延髓麻痹']],
      ['自主神经与检查', ['自主神经｜多汗、心动过速、血压波动、尿潴留', '脑脊液｜{{蛋白-细胞分离}}，病后 2–4 周最明显', '电生理｜运动{{传导速度减慢}}、F 波异常']]
    ] },
    { id: 'wilson', k: '肝豆状核变性', q: '肝豆状核变性的诊断依据与治疗原则', tag: '2024-01 论述 / 2024-12 简答', b: [
      ['诊断依据', ['遗传｜青少年起病，{{常染色体隐性}}遗传（ATP7B）', '神经精神｜{{锥体外系}}症状：震颤、肌强直、构音障碍；精神症状', '肝脏｜肝损害、{{肝硬化}}', '眼｜角膜 {{K-F 环}}，裂隙灯下检查，诊断价值最大', '铜代谢｜血清{{铜蓝蛋白降低}}，24 h {{尿铜增高}}', '影像｜MRI 双侧豆状核、丘脑、脑干对称异常信号']],
      ['治疗原则', ['饮食｜{{低铜饮食}}，忌动物内脏、贝类、坚果、巧克力', '驱铜｜{{D-青霉胺}}（加服维生素 B6）、曲恩汀、二巯丙磺钠', '阻止吸收｜{{锌剂}}（硫酸锌、葡萄糖酸锌）', '其他｜对症、保肝；终末期行{{肝移植}}']]
    ] },
    { id: 'aed', k: '抗癫痫药治疗原则', q: '抗癫痫药物的治疗原则', tag: '高频未考', b: [
      ['开始与选药', ['何时开始｜{{诊断一旦明确}}即开始（良性癫痫综合征除外）；发作稀少（半年以上 1 次）可酌情', '按类型选药｜{{发作类型}}是主要依据（表 17-4）：局灶性：{{卡马西平}}、奥卡西平、左乙拉西坦；全面强直-阵挛：{{丙戊酸}}、拉莫三嗪；失神：丙戊酸、乙琥胺、氯硝西泮；选错可加重（表 17-5）']],
      ['用法', ['单药治疗｜{{单药}}是基本原则，从小剂量开始；约 70% 正规服药能完全控制', '联合用药｜第二种单药仍失败 → {{药物难治性}}，联合用药：不合用药理作用相同或副作用相同的药', '增减与换药｜增药可适当快，{{减药一定要慢}}，逐一增减；控制后坚持长期服用']],
      ['停药与监测', ['减停｜持续无发作 {{2 年以上}}可考虑减停，{{缓慢逐渐减量}}，每 3～6 个月复查长程脑电图；随意停药可诱发癫痫持续状态', '监测｜不良反应、血药浓度、血常规、肝肾功能']]
    ] },
    { id: 'ms', k: '多发性硬化', q: '多发性硬化的临床特点与诊断', tag: '高频重点', b: [
      ['人群与病程', ['人群｜{{中青年女性}}多见', '病程｜{{复发-缓解型}}最常见，体现时间多发性']],
      ['临床表现', ['眼｜急性单眼{{视神经炎}}；青年双侧{{核间性眼肌麻痹}}', 'Lhermitte 征｜{{低头}}时触电样感沿背部向下放射', 'Uhthoff 现象｜{{体温升高}}时症状加重', '其他｜肢体无力、感觉异常、共济失调、痛性痉挛']],
      ['诊断', ['空间多发｜脑室旁、近皮质、幕下、{{脊髓}}中 ≥2 个区域', 'MRI｜垂直于侧脑室的{{直角脱髓鞘征}}（Dawson 手指）', '脑脊液｜{{寡克隆区带}}阳性、IgG 指数增高', '诱发电位｜{{VEP}} 潜伏期延长']]
    ] },
    { id: 'umn', k: '瘫痪与面瘫鉴别', q: '上、下运动神经元瘫痪鉴别；中枢性与周围性面瘫鉴别', tag: '基础必会', b: [
      ['上运动神经元瘫', ['分布｜{{整个肢体}}（单瘫、偏瘫、截瘫）', '张力与反射｜肌张力增高（{{折刀样}}），腱反射{{亢进}}', '其他｜病理征{{阳性}}；无明显肌萎缩，无束颤']],
      ['下运动神经元瘫', ['分布｜{{肌群}}为主', '张力与反射｜肌张力{{降低}}，腱反射减弱或消失', '其他｜病理征阴性；{{肌萎缩}}明显，可有{{束颤}}']],
      ['中枢性面瘫', ['部位｜{{对侧}}皮质核束', '表现｜对侧{{眼裂以下}}面肌瘫，额纹存在、能闭眼']],
      ['周围性面瘫', ['部位｜{{同侧}}面神经核或面神经', '表现｜同侧上下面肌全瘫：{{额纹消失}}、闭眼不能、Bell 征']]
    ] }
  ];
  D.forEach(function (d) { d.n = d.b.reduce(function (s, b) { return s + b[1].length; }, 0); d.tourMs = Math.round((600 + d.b.length * 500 + d.n * 420 + 3600) / 100) * 100; });
  var ITEMS = D.map(function (d) { return { id: d.id, name: d.q, short: d.k, group: /实考|论述|简答/.test(d.tag) ? '近年实考' : '高频必背', cap: d.tag, tourMs: d.tourMs }; });

  var L = {}, seq = null, QM = /[?&]qm=1\b/.test(location.search);
  function byId(id) { return D.filter(function (d) { return d.id === id; })[0]; }
  function render(id) { L.root.innerHTML = ''; seq = { id: id, ev: [], covers: [] }; build(byId(id)); return { html: html(byId(id)), cap: byId(id).tag }; }
  function tick(t) { if (!seq) return; seq.ev.forEach(function (e) { if (!e.done && t >= e.at) { e.done = 1; e.f(); } }); }

  // 叶子文字：标签｜内容，{{关键词}}
  function leafParts(s) {
    var p = s.split('｜'), lab = p[0], rest = p.slice(1).join('｜'), str = lab + '：', kinds = [], i, re = /\{\{([^}]+)\}\}/g, last = 0, m;
    for (i = 0; i < str.length; i++) kinds.push('L');
    function add(x, k) { str += x; for (i = 0; i < x.length; i++) kinds.push(k); }
    while ((m = re.exec(rest))) { add(rest.slice(last, m.index), null); add(m[1], 'K'); last = re.lastIndex; }
    add(rest.slice(last), null);
    return { str: str, kinds: kinds };
  }
  function wrapIdx(str, cap) {
    var re = /[\x21-\x7e²³⁺⁻₀-₉–×≥≤]+|[\s\S]/g, m, lines = [], s = 0, w = 0;
    while ((m = re.exec(str))) {
      var tk = m[0], k = tw(tk);
      if (w + k > cap && w > 0 && !/^[，。、；：）！？”,.;:)%]/.test(tk)) { lines.push([s, m.index]); s = m.index; w = 0; if (tk === ' ') { s = m.index + 1; continue; } }
      w += k;
    }
    if (s < str.length) lines.push([s, str.length]);
    return lines;
  }
  function leafText(G, x, y, P, o, color) {
    var lines = wrapIdx(P.str, o.width / o.size), keys = [];
    lines.forEach(function (ln, li) {
      var t = S('text', { x: x, y: y + li * o.lh, 'font-size': o.size }, G), off = 0, i = ln[0];
      while (i < ln[1]) {
        var k = P.kinds[i], j = i; while (j < ln[1] && P.kinds[j] === k) j++;
        var sp = S('tspan', k ? { 'font-weight': 700 } : null, t); sp.textContent = P.str.slice(i, j);
        if (k === 'L') sp.style.fill = color;
        if (k === 'K') { sp.style.fill = 'var(--acc)'; keys.push({ t: t, cs: off, n: j - i, y: y + li * o.lh, ex: x + tw(P.str.slice(ln[0], i)) * o.size, ew: tw(P.str.slice(i, j)) * o.size }); }
        off += j - i; i = j;
      }
    });
    return { lines: lines.length, keys: keys };
  }

  function build(d) {
    var g = L.root;
    T(g, 24, 34, d.q, { 'font-size': 18, class: 't-b' });
    var X0 = 412, W = 528, SZ = 15, LH = 21, GAPB = 18, LG = 12;
    // 先量高度
    var rows = d.b.map(function (b) { return b[1].map(function (lf) { return wrapIdx(leafParts(lf).str, W / SZ).length; }); });
    var total = 0; rows.forEach(function (r, i) { r.forEach(function (n) { total += n * LH + LG; }); if (i) total += GAPB; });
    var top = 56, avail = 528 - top, sc = Math.min(1, avail / total), y = top + Math.max(0, (avail - total) / 2), lh = LH * sc;
    var mid = top + avail / 2;
    // 根节点
    var RG = S('g', null, g);
    S('rect', { x: 20, y: mid - 74, width: 200, height: 148, rx: 16, class: 'root' }, RG);
    var yk = Sh.block(RG, 120, mid - 34, d.k, { size: Math.min(23, Math.floor(170 / tw(d.k))), lh: 28, width: 180, attrs: { 'text-anchor': 'middle', class: 't-b' } });
    var yt = Sh.block(RG, 120, yk + 2, d.tag, { size: 11.5, lh: 15, width: 176, attrs: { 'text-anchor': 'middle', class: 't-mut' } });
    var cnt = T(RG, 120, Math.min(mid + 64, yt + 18), '得分点 0 / ' + d.n, { 'font-size': 13.5, 'text-anchor': 'middle', 'font-weight': 700 }); cnt.style.fill = 'var(--acc)';
    var got = 0, t = 600;
    function ev(at, f) { seq.ev.push({ at: at, f: f }); }
    function show(el) { Sh.fade(el, 1, 320); }
    d.b.forEach(function (b, bi) {
      var color = BC[bi % BC.length], y0 = y, leafs = [];
      b[1].forEach(function (lf, li) {
        var n = rows[bi][li], P = leafParts(lf), G = S('g', { opacity: 0 }, g), yy = y + 15 * sc;
        var r = leafText(G, X0, yy, P, { size: SZ * Math.max(.86, sc), lh: lh, width: W }, color);
        leafs.push({ G: G, y: yy - 5, keys: r.keys });
        y += n * lh + LG * sc;
      });
      var yb = (leafs[0].y + leafs[leafs.length - 1].y) / 2;
      var BG = S('g', { opacity: 0 }, g);
      S('path', { d: 'M220,' + mid.toFixed(1) + ' C236,' + mid.toFixed(1) + ' 232,' + yb.toFixed(1) + ' 250,' + yb.toFixed(1), class: 'link', stroke: color }, BG);
      S('rect', { x: 250, y: yb - 18, width: 146, height: 36, rx: 11, fill: color }, BG);
      Sh.block(BG, 323, yb + (tw(b[0]) * 15 > 134 ? -3 : 5.5), b[0], { size: 15, lh: 17, width: 136, attrs: { 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700 } });
      ev(t, function () { show(BG); }); t += 380;
      leafs.forEach(function (lf) {
        S('path', { d: 'M396,' + yb.toFixed(1) + ' C404,' + yb.toFixed(1) + ' 400,' + lf.y.toFixed(1) + ' ' + (X0 - 6) + ',' + lf.y.toFixed(1), class: 'link', stroke: color }, lf.G);
        S('circle', { cx: X0 - 5, cy: lf.y, r: 2.6, fill: color }, lf.G);
        ev(t, function () { show(lf.G); got++; cnt.textContent = '得分点 ' + got + ' / ' + d.n; lf.on = 1; lf.keys.forEach(function (k) { if (k.c && QM) cover(k, true); }); });
        t += 420;
      });
      y += GAPB * sc;
      // 关键词遮挡块
      leafs.forEach(function (lf) {
        lf.keys.forEach(function (k) {
          var x0 = k.ex, x1 = k.ex + k.ew;
          try { x0 = k.t.getStartPositionOfChar(k.cs).x; x1 = k.t.getEndPositionOfChar(k.cs + k.n - 1).x; } catch (e) { }
          if (!(x1 > x0)) { x0 = k.ex; x1 = k.ex + k.ew; }
          k.c = S('rect', { x: (x0 - 2).toFixed(1), y: (k.y - SZ).toFixed(1), width: (x1 - x0 + 4).toFixed(1), height: SZ + 5, rx: 4, class: 'cov', opacity: 0, style: 'pointer-events:none' }, lf.G);
          k.c.addEventListener('click', function () { cover(k, false); });
          seq.covers.push(k);
        });
      });
    });
    if (Sh.mode !== 'shot') {
      var tg = S('g', { class: 'tog' + (QM ? ' on' : '') }, g);
      S('rect', { x: 20, y: 500, width: 200, height: 30, rx: 15 }, tg);
      var tt = T(tg, 120, 520, QM ? '显示全部关键词' : '遮住关键词自测', { 'font-size': 13.5, 'text-anchor': 'middle', 'font-weight': 700 });
      tg.addEventListener('click', function () {
        QM = !QM; tg.setAttribute('class', 'tog' + (QM ? ' on' : '')); tt.textContent = QM ? '显示全部关键词' : '遮住关键词自测';
        seq.covers.forEach(function (k) { cover(k, QM); });
      });
    }
  }
  function cover(k, on) { if (!k.c) return; k.c.setAttribute('opacity', on ? 1 : 0); k.c.style.pointerEvents = on ? 'auto' : 'none'; }

  function html(d) {
    var s = '<h2>' + d.q + '</h2><p class="en">' + d.tag + '</p>';
    d.b.forEach(function (b) {
      s += '<h3>' + b[0] + '</h3><ul>' + b[1].map(function (lf) {
        var p = lf.split('｜');
        return '<li><b>' + p[0] + '</b>：' + p.slice(1).join('｜').replace(/\{\{([^}]+)\}\}/g, '<b>$1</b>') + '</li>';
      }).join('') + '</ul>';
    });
    return s + '<div class="box tip"><b class="t">答题</b>按分支分点写，每点先写标签，再写关键词；点左下角“遮住关键词自测”可以先默写再核对。</div>';
  }

  var TABLE = '<h2>近年简答题一览</h2><div class="tw"><table><tr><th>考期</th><th>简答 / 论述题</th></tr>' +
    '<tr><td>2025-12-31 本部主卷</td><td>癫痫持续状态的定义（附病因、治疗）</td></tr>' +
    '<tr><td>2025-12 本部分卷</td><td>帕金森病的临床表现</td></tr>' +
    '<tr><td>2025-12-31 仁济卷</td><td>急性脊髓炎的临床表现和辅助检查</td></tr>' +
    '<tr><td>2024-12 本部</td><td>肝豆状核变性；脑血管疾病病因</td></tr>' +
    '<tr><td>2024-01 本部</td><td>脑血管病危险因素；PD 非运动症状；偏头痛分类；MG Osserman 分型；论述：GBS 临床表现、肝豆状核变性诊断与治疗</td></tr></table></div>' +
    '<p>2025 年起卷面为选择 70 分 + 简答 10 分 + 病例分析 20 分，简答只有 1 题，写满分点比写长句更重要。</p>';

  var QUIZ = [
    { q: '按新定义，全面性惊厥发作持续多久即应按癫痫持续状态启动治疗', o: ['1 分钟', '5 分钟', '10 分钟', '30 分钟', '60 分钟'], a: 1, why: 't1 = 5 分钟（启动治疗）；t2 = 30 分钟（可致神经元损伤）。', id: 'se' },
    { q: '癫痫持续状态最常见的原因是', o: ['脑外伤', '颅内感染', '不恰当停用抗癫痫药', '低血糖', '脑肿瘤'], a: 2, why: '最常见为突然停药或减量。', id: 'se' },
    { q: '帕金森病的核心运动症状是', o: ['静止性震颤', '肌强直', '运动迟缓', '姿势平衡障碍', '冻结步态'], a: 2, why: '运动迟缓是诊断的必备条件，再加静止性震颤或肌强直之一。', id: 'pd' },
    { q: '帕金森病疾病早期即可出现的非运动症状是', o: ['嗅觉减退', '痴呆', '幻觉', '尿失禁', '吞咽困难'], a: 0, why: '非运动症状可早于或伴随运动症状发生；感觉障碍中，疾病早期即可出现嗅觉减退，中晚期常有肢体麻木、疼痛（p285）。', id: 'pd' },
    { q: '急性脊髓炎最常受累的节段是', o: ['C1–C4', 'C5–T1', 'T3–T5', 'T10–L1', '圆锥'], a: 2, why: '胸髓 T3–T5 血供薄弱，最常受累。', id: 'myelitis' },
    { q: '颈内动脉系统 TIA 的特征性表现是', o: ['跌倒发作', '短暂性全面遗忘', '病灶侧单眼一过性黑矇', '眩晕', '复视'], a: 2, why: '眼动脉交叉瘫：病灶侧单眼黑矇 + 对侧偏瘫。其余多为椎-基底动脉系统表现。', id: 'tia' },
    { q: '脑血管病最重要的可干预危险因素是', o: ['吸烟', '糖尿病', '高血压', '高脂血症', '肥胖'], a: 2, why: '高血压是最重要、独立的危险因素。', id: 'risk' },
    { q: 'Osserman 分型中，伴明显咽喉肌（延髓肌）无力的是', o: ['Ⅰ 型', 'ⅡA 型', 'ⅡB 型', 'Ⅳ 型', 'Ⅴ 型'], a: 2, why: 'ⅡB 中度全身型伴延髓肌受累，但呼吸肌受累不明显。', id: 'osserman' },
    { q: '最常见的偏头痛类型是', o: ['有先兆偏头痛', '无先兆偏头痛', '视网膜性偏头痛', '偏瘫性偏头痛', '慢性偏头痛'], a: 1, why: '无先兆偏头痛是最常见的类型。', id: 'migraine' },
    { q: '吉兰-巴雷综合征的主要死因是', o: ['心律失常', '呼吸肌麻痹', '肺栓塞', '肾衰竭', '脑疝'], a: 1, why: '呼吸肌麻痹是主要死因，需监测肺活量、及时机械通气。', id: 'gbs' },
    { q: '对肝豆状核变性诊断价值最大的体征是', o: ['震颤', '肝大', '角膜 K-F 环', '构音障碍', '精神症状'], a: 2, why: 'K-F 环需裂隙灯检查。', id: 'wilson' },
    { q: '按第 9 版教材，癫痫患者可以考虑减停抗癫痫发作药的条件是', o: ['无发作 3 个月', '无发作 6 个月', '无发作 1 年', '持续无发作 2 年以上', '终身不能停'], a: 3, why: '持续无发作 2 年以上即存在减停的可能，是否减停还要评估复发风险；减停要缓慢逐渐减量，每 3～6 个月复查长程脑电图（p316）。', id: 'aed' },
    { q: '多发性硬化最有诊断价值的脑脊液检查是', o: ['细胞数', '蛋白定量', '寡克隆区带', '糖含量', '压力'], a: 2, why: '寡克隆区带阳性提示鞘内 IgG 合成。', id: 'ms' },
    { q: '周围性面瘫与中枢性面瘫最主要的区别是', o: ['口角歪斜', '鼻唇沟变浅', '额纹是否消失、能否闭眼', '鼓腮漏气', '伸舌偏斜'], a: 2, why: '周围性面瘫上下面部都瘫：额纹消失、闭眼不能。', id: 'umn' }
  ];

  Sh.mount({
    title: '简答题思维导图',
    sub: '12 道高频简答题：逐条展开得分点，关键词标红；点“遮住关键词自测”可先默写再核对',
    items: ITEMS, defaultId: 'se', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); },
    render: render, quiz: QUIZ, table: TABLE, tableName: '近年简答题'
  });
})();
