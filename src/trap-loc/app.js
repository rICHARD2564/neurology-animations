(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, H = Trap.H;
  var OK = 'var(--ok)', RED = 'var(--acc)', BLUE = 'var(--stt)', GRN = 'var(--dcml)', PUR = 'var(--cn)', ORG = 'var(--sym)', MUT = 'var(--mut)', MOT = 'var(--mot)', LES = 'var(--lesion)', GRY = 'var(--bg2)';
  function G(g, op) { return H.grp(g, op); }
  function lbl(g, x, y, s, size, color, anchor, w) { return H.lbl(g, x, y, s, { size: size || 12.5, color: color, anchor: anchor, w: w }); }
  function note(g, x, y, s, width, size, color, anchor) { return H.txt(g, x, y, s, { width: width, size: size || 12.5, color: color, anchor: anchor }); }
  function box(g, x, y, w, h, s, o) {
    o = o || {}; var fs = o.size || 12.5, lh = Math.round(fs * 1.35);
    H.rr(g, x, y, w, h, { fill: o.fill || 'var(--pan2)', stroke: o.stroke || 'var(--line)', sw: o.stroke ? 2 : 1.2, rx: 9, dash: o.dash });
    var lines = Sh.wrap(s, (w - 14) / fs), y0 = y + h / 2 - (lines.length - 1) * lh / 2 + fs * .36;
    lines.forEach(function (ln, j) { var t = T(g, x + w / 2, y0 + j * lh, ln, { 'font-size': fs, 'text-anchor': 'middle', 'font-weight': o.w || 600 }); if (o.color) t.style.fill = o.color; });
  }
  function dot(g, x, y, c, r) { return S('circle', { cx: x, cy: y, r: r || 5.5, fill: c }, g); }
  function clipEllipse(g, cx, cy, rx, ry) { var id = 'ce' + Math.random().toString(36).slice(2, 7); var cp = S('clipPath', { id: id }, g); S('ellipse', { cx: cx, cy: cy, rx: rx, ry: ry }, cp); return 'url(#' + id + ')'; }

  var ITEMS = [
    /* ---------------- 原卷原题 ---------------- */
    {
      id: 'coma', name: '意识障碍分级', short: '意识障碍分级', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '2014 期末原题 · 2025-12-31 重考',
      q: '患者处于较深睡眠状态，较重的疼痛或言语刺激能唤醒，醒后模糊简答，旋即熟睡，此时为',
      o: ['嗜睡', '昏睡', '浅昏迷', '中昏迷', '深昏迷'], a: 1, tm: [0, 2],
      why: '强刺激才能唤醒，只能含糊、简单地答话，停止刺激很快又入睡，正是昏睡。',
      traps: [[0, '嗜睡：一般呼唤就能醒，能勉强配合检查、回答简单问题。'], [2, '浅昏迷：任何刺激都唤不醒，只对疼痛有回避和痛苦表情，脑干反射存在。'], [[3, 4], '中、深昏迷：唤不醒，反射减弱乃至消失，生命体征有改变。']],
      key: '能唤醒看答话：答得对是嗜睡，答得含糊是昏睡，怎么都唤不醒是昏迷',
      ref: ['第三章第一节 意识障碍', 60], dh: 240,
      v: { q: '患者睡眠时间过度延长，呼唤能醒，醒后能正确回答简单问题，停止刺激后又入睡，属于', o: ['嗜睡', '昏睡', '浅昏迷', '意识模糊', '谵妄'], a: 0, why: '轻刺激可唤醒、能正确作答 → 嗜睡。' },
      draw: function (g) {
        var rows = H.ladder(g, 40, 4, 380, [['嗜睡', '呼唤能醒，能勉强配合、回答简单问题，停止刺激又入睡'], ['昏睡', '高声呼唤或较强刺激才醒，只能含糊、简单答话，很快又睡'], ['浅昏迷', '唤不醒；疼痛有回避、痛苦表情；角膜、瞳孔、吞咽反射存在'], ['中昏迷', '强刺激的防御反射、角膜和瞳孔对光反射减弱，生命体征有改变'], ['深昏迷', '对任何刺激无反应，瞳孔散大，各种反射消失']], 1,
          { rh: 42, colors: ['#f5ecd4', '#f0d6ad', '#e8bb8f', '#de9a76', '#cf7b67'], ncolor: ['#1c2326', '#1c2326', '#1c2326', '#1c2326', '#1c2326'] });
        var ar = G(g);
        H.arrow(ar, 25, 10, 25, 222, { stroke: MUT, sw: 2 });
        '越往下越重'.split('').forEach(function (c, i) { T(ar, 10, 84 + i * 16, c, { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut', 'font-weight': 600 }); });
        return { els: rows.concat([ar]) };
      }
    },
    {
      id: 'sym', name: '脊髓交感神经中枢', short: '交感中枢', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '2014 期末原题 · 2025-12-31 重考',
      q: '脊髓交感神经中枢位于',
      o: ['C5–C8 侧角', 'C8–T1 侧角', 'C8–T12 侧角', 'C8–L2 侧角', 'T2–L3 侧角'], a: 3, tm: [1],
      why: '教材：C8～L2 侧角是脊髓交感神经中枢；S2～4 侧角是副交感神经中枢。',
      traps: [[1, 'C8–T1 只是其中一段：发出纤维支配瞳孔扩大肌、睑板肌，受损出现 Horner 征。'], [[0, 2, 4], 'A 起点太高（侧角从 C8 才开始），C 少了 L1–L2，E 上下都错位。']],
      key: '交感 C8–L2，副交感 S2–4；C8–T1 侧角受损 → Horner 征',
      ref: ['第二章第一节 中枢神经（脊髓）', 18], dh: 262,
      v: { q: '颈膨大病变时出现同侧瞳孔缩小、眼裂变小、面部少汗，是损害了', o: ['C5–C6 前角', 'C8–T1 侧角', 'T4 后角', 'L1–L2 侧角', 'S2–S4 侧角'], a: 1, why: 'C8～T1 侧角交感纤维受损 → Horner 征。' },
      draw: function (g) {
        var sp = H.spine(g, 92, 16, 232, { labels: ['C1', 'C5', 'C8', 'T6', 'T12', 'L2', 'S2', 'S4'] });
        [['颈段', 'C1', 'C8'], ['胸段', 'T1', 'T12'], ['腰段', 'L1', 'L5'], ['骶段', 'S1', 'S5']].forEach(function (r) { lbl(g, 30, (sp.top(r[1]) + sp.bot(r[2])) / 2 + 4, r[0], 12, MUT, 'middle', 600); });
        var els = [];
        [['A', 'C5', 'C8'], ['B', 'C8', 'T1'], ['C', 'C8', 'T12'], ['D', 'C8', 'L2'], ['E', 'T2', 'L3']].forEach(function (o, i) {
          var x = 132 + i * 28, gg = G(g), col = i === 3 ? OK : i === 1 ? RED : GRY;
          S('rect', { x: x, y: sp.top(o[1]), width: 18, height: sp.bot(o[2]) - sp.top(o[1]), rx: 6, fill: col, opacity: i === 3 ? .9 : .5 }, gg);
          lbl(gg, x + 9, 12, o[0], 12.5, col, 'middle');
          els.push(gg);
        });
        var a1 = G(g), y1 = sp.mid('C8');
        H.path(a1, 'M272,' + sp.top('C8') + ' L280,' + sp.top('C8') + ' L280,' + sp.bot('T1') + ' L272,' + sp.bot('T1'), { stroke: RED, sw: 2 });
        note(a1, 288, y1 + 2, 'C8–T1 侧角：受损 → Horner 征', 132, 12.5, RED);
        var a2 = G(g);
        H.path(a2, 'M272,' + sp.top('T4') + ' L272,' + sp.bot('L2') + ' L264,' + sp.bot('L2'), { stroke: OK, sw: 2.2 });
        note(a2, 288, sp.mid('T7'), 'C8–L2 侧角 = 交感中枢（血管、内脏、腺体）', 132, 13, OK);
        var a3 = G(g);
        S('rect', { x: sp.x + sp.w + 2, y: sp.top('S2'), width: 8, height: sp.bot('S4') - sp.top('S2'), rx: 3, fill: PUR }, a3);
        note(a3, 288, sp.mid('S2') + 2, 'S2–4 侧角 = 副交感（膀胱、直肠、性腺）', 132, 12.5, PUR);
        return { els: els.concat([a1, a2, a3]) };
      }
    },
    {
      id: 'pdtriad', name: '震颤麻痹三主征', short: '震颤麻痹三主征', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '2014 期末原题 · 2025-12-31 重考',
      q: '典型的震颤麻痹三个最主要的临床特征是',
      o: ['震颤，肌张力增高，面具脸', '震颤，肌张力增高，搓丸样动作', '肌张力增高，运动减少，慌张步态', '震颤，运动减少，写字过小症', '以上均不是'], a: 4, tm: [0, 1],
      why: '三主征是静止性震颤、肌强直、运动迟缓（运动减少）。A–D 每项都只占两个，第三项只是派生表现。',
      traps: [[0, '面具脸只是运动减少的一个表现，选项里没有“运动减少”本身。'], [1, '搓丸样动作就是震颤，等于把震颤写了两遍，缺运动减少。'], [2, '缺静止性震颤；慌张步态属姿势步态障碍。'], [3, '缺肌强直；写字过小属运动减少。']],
      key: '三主征 = 静止性震颤 + 肌强直 + 运动迟缓；面具脸、写字过小、慌张步态都是派生表现',
      ref: ['第十六章第一节 帕金森病', 285], dh: 226,
      v: { q: '帕金森病最常见的首发症状是', o: ['静止性震颤', '慌张步态', '面具脸', '写字过小', '嗅觉减退'], a: 0, why: '多从一侧上肢远端的静止性震颤开始，呈“N”字形进展。' },
      draw: function (g) {
        var els = H.grid(g, 6, 0, 88, 36, ['A', 'B', 'C', 'D'], ['静止性震颤', '肌强直', '运动迟缓', '多出的一项'], [[1, 1, 0, '面具脸'], [1, 1, 0, '搓丸样'], [0, 1, 1, '慌张步态'], [1, 0, 1, '写字过小']], { lw: 46 });
        var c = G(g);
        note(c, 8, 192, '每项都缺一个主征，多出的那项只是派生表现 → 选 E', 410, 13, OK);
        note(c, 8, 214, '第 9 版把姿势平衡障碍列为第四主征', 410, 12, MUT);
        return { els: els.concat([c]) };
      }
    },
    {
      id: 'epitx', name: '癫痫的治疗原则', short: '癫痫治疗', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '2014 期末原题 · 2025-12-31 重考', neg: true,
      q: '关于癫痫的治疗，不正确的是',
      o: ['首次发作者可以观察，暂不用药', '半年内发作两次以上者，一般诊断明确，就应用药', '39% 的癫痫患者有自发性缓解倾向，故应用药', '70%–80% 癫痫患者经单药治疗后可以得到控制', '近年来由于功能神经外科的进步，治疗癫痫首选外科治疗'], a: 4, tm: [0],
      why: '癫痫治疗以药物为主、单药起始；只有药物难治性癫痫才评估外科手术，“首选外科”错误。',
      traps: [[0, '首次无诱因发作、复发风险低的可以先观察，这句是对的（原帖回忆者误选了 A）。'], [1, '诊断明确就应开始抗癫痫发作药物治疗，对。'], [3, '约 70% 的患者规范服药能完全控制发作，对。']],
      key: '癫痫治疗首选抗癫痫发作药物，单药、小剂量起始；外科只给药物难治性癫痫',
      ref: ['第十七章第四节 癫痫的治疗及预后', 313], dh: 240,
      v: { q: '关于抗癫痫发作药物的使用，错误的是', o: ['尽量单药治疗', '从小剂量开始逐渐加量', '规律服药', '发作控制后即可立即停药', '增药可适当快，减药一定要慢'], a: 3, why: '减药、停药必须缓慢，并且要在长期无发作后才考虑；骤停可诱发癫痫持续状态。' },
      draw: function (g) {
        var b1 = G(g);
        box(b1, 4, 6, 126, 44, '诊断明确（如半年内 ≥2 次发作）', { size: 12 });
        H.arrow(b1, 132, 28, 152, 28, { stroke: MUT });
        box(b1, 156, 6, 140, 44, '单药治疗，小剂量起始', { stroke: OK, color: OK, size: 13 });
        H.pill(b1, 306, 33, '约 70% 能控制', OK, { size: 12 });
        var b2 = G(g);
        H.arrow(b2, 226, 52, 226, 72, { stroke: MUT });
        box(b2, 156, 76, 140, 36, '换药或合理联合', { size: 13 });
        var b3 = G(g);
        H.arrow(b3, 226, 114, 226, 134, { stroke: MUT });
        box(b3, 156, 138, 140, 36, '药物难治性癫痫', { stroke: ORG, color: ORG, size: 13 });
        H.arrow(b3, 298, 156, 318, 156, { stroke: MUT });
        box(b3, 322, 138, 96, 36, '评估外科手术', { size: 12.5 });
        var b4 = G(g);
        box(b4, 4, 68, 136, 72, '首次发作、复发风险低：可先观察（A 对）', { dash: '5 3', size: 12 });
        var b5 = G(g);
        box(b5, 4, 194, 186, 38, '首选外科治疗', { stroke: RED, color: RED, size: 13.5 });
        H.path(b5, 'M14,213 L180,213', { stroke: RED, sw: 2.6 });
        note(b5, 202, 208, 'E 错：外科只用于药物难治性癫痫', 216, 13, RED);
        return { els: [b1, b2, b3, b4, b5] };
      }
    },
    {
      id: 'csfp', name: '腰穿压力正常值', short: '腰穿压力', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '2014 期末原题 · 2025-12-31 重考',
      q: '卧位腰椎穿刺的脑脊液压力正常值是',
      o: ['50–180 mmH₂O', '80–180 mmH₂O', '120–180 mmH₂O', '80–220 mmH₂O', '70–170 mmH₂O'], a: 1, tm: [3, 4],
      why: '成人侧卧位正常压力 80～180 mmH₂O；>200 提示颅内压增高，<70 提示颅内压降低。',
      traps: [[3, '上限错：>200 mmH₂O 已属颅内压增高。'], [4, '70 是低颅压的界值，不是正常下限。'], [[0, 2], '下限 50 太低、120 太高。']],
      key: '80–180 mmH₂O（>200 高、<70 低）；白细胞 0–5，蛋白 0.15–0.45，糖 2.5–4.4，氯 120–130',
      ref: ['第五章第一节 腰椎穿刺和脑脊液检查', 115], dh: 250,
      more: '<div class="tw"><table><tr><th>项目</th><th>正常值</th></tr><tr><td>压力（侧卧）</td><td>80～180 mmH₂O；>200 增高，<70 降低</td></tr><tr><td>白细胞</td><td>(0～5)×10⁶/L，以单核细胞为主</td></tr><tr><td>蛋白</td><td>0.15～0.45 g/L</td></tr><tr><td>糖</td><td>2.5～4.4 mmol/L（血糖的 1/2～2/3）</td></tr><tr><td>氯化物</td><td>120～130 mmol/L</td></tr></table></div>',
      v: { q: '成人脑脊液白细胞数的正常值是', o: ['(0～5)×10⁶/L', '(0～10)×10⁶/L', '(5～20)×10⁶/L', '(0～50)×10⁶/L', '(10～100)×10⁶/L'], a: 0, why: '正常 (0～5)×10⁶/L，主要为单核细胞。' },
      draw: function (g) {
        var fx = H.axis(g, 24, 164, 380, 0, 250, [0, 50, 100, 150, 200, 250], 'mmH₂O');
        var z = G(g);
        [[0, 70, BLUE, '<70 低颅压'], [80, 180, OK, '80–180 正常'], [200, 250, RED, '>200 增高']].forEach(function (r) {
          S('rect', { x: fx(r[0]), y: 18, width: fx(r[1]) - fx(r[0]), height: 142, rx: 4, fill: r[2], opacity: .1 }, z);
          lbl(z, (fx(r[0]) + fx(r[1])) / 2, 202, r[3], 12, r[2], 'middle');
        });
        H.path(z, 'M' + fx(80) + ',20 L' + fx(80) + ',160 M' + fx(180) + ',20 L' + fx(180) + ',160', { stroke: OK, sw: 1.2, dash: '4 3' });
        var els = [z];
        [[50, 180], [80, 180], [120, 180], [80, 220], [70, 170]].forEach(function (r, i) {
          var gg = G(g), y = 26 + i * 25, col = i === 1 ? OK : (i === 3 || i === 4) ? RED : GRY;
          S('rect', { x: fx(r[0]), y: y, width: fx(r[1]) - fx(r[0]), height: 14, rx: 7, fill: col, opacity: i === 1 ? .9 : .5 }, gg);
          lbl(gg, fx(r[0]) - 6, y + 12, 'ABCDE'[i], 12.5, col, 'end');
          lbl(gg, fx(r[1]) + 6, y + 12, r[0] + '–' + r[1], 11.5, col, 'start', 600);
          els.push(gg);
        });
        var b = G(g);
        note(b, 8, 226, '其他正常值：白细胞 (0–5)×10⁶/L · 蛋白 0.15–0.45 g/L · 糖 2.5–4.4 mmol/L · 氯化物 120–130 mmol/L', 410, 12, MUT);
        els.push(b);
        return { els: els, gap: 320 };
      }
    },
    {
      id: 'kf', name: '青年震颤伴角膜褐色环', short: '青年震颤', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '2014 期末类似题 · 2025-12-31 重考',
      q: '男性，20 岁，双手抖动 3 年。查体：面部表情少，双手震颤，步行运动迟缓，双眼角膜与巩膜交界处见褐色环。最可能的诊断是',
      o: ['帕金森病', '帕金森综合征', '特发性震颤', '小舞蹈病', '肝豆状核变性'], a: 4, tm: [0],
      why: '青年 + 锥体外系症状 + 角膜 K-F 环 → 肝豆状核变性（Wilson 病，铜代谢障碍）。',
      traps: [[0, '帕金森病多在 60 岁以后起病，没有 K-F 环。'], [2, '特发性震颤是姿势性、动作性震颤，常有家族史，无运动迟缓和 K-F 环。'], [3, '小舞蹈病见于儿童，链球菌感染后，表现为舞蹈样动作而不是震颤。']],
      key: '青少年出现锥体外系症状先想 Wilson 病：查 K-F 环和血清铜蓝蛋白（降低）',
      ref: ['第十六章第三节 肝豆状核变性', 294], dh: 240,
      v: { q: '肝豆状核变性最有诊断价值的实验室检查是', o: ['血清铜蓝蛋白降低', '血氨升高', '脑脊液蛋白升高', '血钾降低', '肌酸激酶升高'], a: 0, why: '铜蓝蛋白降低、24 小时尿铜增高，配合 K-F 环可诊断。' },
      draw: function (g) {
        var e = G(g);
        var ey = H.eye(e, 100, 86, 0, { r: 36 });
        lbl(e, 100, 150, '角膜边缘的褐色环', 13, ORG, 'middle');
        var ring = G(g);
        S('circle', { cx: 100, cy: 86, r: 21.5, fill: 'none', stroke: '#b5832a', 'stroke-width': 6, opacity: .9 }, ring);
        S('circle', { cx: 100, cy: 86, r: 21.5, fill: 'none', stroke: '#7a9a3a', 'stroke-width': 2, opacity: .7 }, ring);
        note(ring, 100, 172, 'K-F 环：绿褐色或金褐色，裂隙灯下更清楚', 190, 12, MUT, 'middle');
        var f1 = G(g); box(f1, 214, 4, 204, 32, 'ATP7B 突变（常染色体隐性）', { size: 12.5 });
        var f2 = G(g); H.arrow(f2, 316, 38, 316, 52, { stroke: MUT }); box(f2, 214, 56, 204, 32, '肝排铜障碍，铜蓝蛋白↓', { size: 12.5, stroke: ORG });
        var f3 = G(g); H.arrow(f3, 316, 90, 316, 104, { stroke: MUT }); box(f3, 214, 108, 204, 54, '铜沉积：肝（肝硬化）、豆状核（震颤、强直）、角膜（K-F 环）、肾', { size: 12 });
        var f4 = G(g);
        note(f4, 214, 184, '查：铜蓝蛋白↓、24 小时尿铜↑', 206, 12.5, BLUE);
        note(f4, 214, 206, '治：低铜饮食，D-青霉胺排铜，锌剂减少吸收', 206, 12.5, OK);
        return { els: [e, ring, f1, f2, f3, f4] };
      }
    },
    {
      id: 'pdcure', name: '帕金森病的表述', short: '帕金森病表述', group: '原卷原题（2014 → 2025 复用）', kind: 'orig', src: '医考帮原题 · 2025-12-31 仁济实考', neg: true,
      q: '关于帕金森病，以下哪项表述是不正确的',
      o: ['多在中老年期发病', '主要表现静止性震颤、运动迟缓和肌强直', '通常的辅助检查无特殊发现', '早期发现、早期治疗可治愈', '抗胆碱能药物适用于震颤明显的较年轻患者'], a: 3, tm: [2],
      why: '帕金森病是慢性进行性神经变性病，目前不能治愈；药物和手术都只能改善症状。',
      traps: [[2, '常规化验和 CT、MRI 都没有特征性改变，诊断靠病史和体征，这句对。'], [4, '苯海索适合震颤明显的年轻患者；老年人尽量不用（易致认知障碍、尿潴留），对。']],
      key: '看到“可治愈”先警惕：PD 只能改善症状，复方左旋多巴最有效',
      ref: ['第十六章第一节 帕金森病', 288], dh: 240,
      v: { q: '治疗帕金森病最基本、最有效的药物是', o: ['苯海索', '金刚烷胺', '复方左旋多巴', '司来吉兰', '溴隐亭'], a: 2, why: '复方左旋多巴是最有效的对症药物；老年患者首选。' },
      draw: function (g) {
        var ax = G(g, 1);
        H.path(ax, 'M36,14 L36,160 L300,160', { stroke: MUT, sw: 1.4 });
        lbl(ax, 30, 22, '症状', 12, MUT, 'end', 600);
        lbl(ax, 300, 178, '病程（年）', 12, MUT, 'end', 600);
        var nat = H.plot(g, 38, 20, 260, 136, function (u) { return 0.12 + 0.82 * u; }, { color: RED, sw: 2.2 });
        nat.setAttribute('stroke-dasharray', '6 4');
        var trt = H.plot(g, 38, 20, 260, 136, function (u) { var b = 0.12 + 0.82 * u; if (u < 0.25) return b; var d = 0.34 * Math.min(1, (u - 0.25) / 0.05); var w = u > 0.68 ? 0.05 * Math.sin((u - 0.68) * 70) : 0; return b - d + w; }, { color: BLUE, sw: 2.6 });
        var an = G(g);
        lbl(an, 262, 26, '不治疗', 12, RED, 'end');
        lbl(an, 100, 112, '用药后症状改善', 12, BLUE, 'start');
        H.arrow(an, 250, 64, 250, 40, { stroke: MUT, sw: 1.6 });
        note(an, 46, 32, '病情仍在进展 → 不能治愈', 150, 12, MUT);
        var cd = G(g);
        box(cd, 312, 14, 108, 62, '最有效：复方左旋多巴', { stroke: OK, color: OK, size: 12.5 });
        box(cd, 312, 86, 108, 74, '苯海索：震颤明显的年轻患者；老年慎用', { stroke: PUR, size: 11.5 });
        var bt = G(g);
        note(bt, 8, 206, '手术（DBS）也只能改善症状、不能根治，术后仍要用药（教材 p290）', 410, 12.5, MUT);
        var seq = H.seq([an, cd, bt], 450);
        return { tick: function (t) { H.draw(nat, t, 0, 900); if (t > 700) H.draw(trt, t, 700, 1100); else trt.setAttribute('stroke-dasharray', '0 2000'); seq(t - 1700); } };
      }
    },
    /* ---------------- 定位诊断与症状学 ---------------- */
    {
      id: 't4', name: '脊髓最易缺血的节段', short: '最易缺血节段', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 临床回忆 · 选项按考点补全',
      q: '脊髓最容易发生缺血性病变的节段是',
      o: ['C3–C5', 'T3–T5（胸 4 附近）', 'T10–T12', 'L3–L5', 'S2–S4'], a: 1, tm: [2],
      why: '相邻两条根动脉供血的交界处血流最少，教材指出 T4 和 L1 最易供血不足。',
      traps: [[2, 'T9 附近有粗大的根动脉（根大动脉）供血，不是最薄弱处。'], [0, '颈段有椎动脉分支和 C6 粗大根动脉，供血丰富。']],
      key: '根动脉交界区最易缺血：T4、L1；粗大根动脉在 C6、T9、L2',
      ref: ['第二章第二节 脑与脊髓的血管', 25], dh: 262,
      v: { q: '脊髓前动脉闭塞的典型表现不包括', o: ['病变水平以下截瘫', '痛、温觉缺失', '深感觉缺失', '尿便障碍', '起病时根痛'], a: 2, why: '脊髓前 2/3 缺血，后索不受累，深感觉保留（分离性感觉障碍）。' },
      draw: function (g) {
        var sp = H.spine(g, 176, 12, 236, { labels: ['C1', 'C6', 'T1', 'T4', 'T9', 'T12', 'L1', 'L2', 'S1', 'S5'] });
        var opt = G(g, 1);
        [['A', 'C3', 'C5'], ['B', 'T3', 'T5'], ['C', 'T10', 'T12'], ['D', 'L3', 'L5'], ['E', 'S2', 'S4']].forEach(function (o, i) {
          var col = i === 1 ? OK : GRY;
          S('rect', { x: 126, y: sp.top(o[1]), width: 9, height: sp.bot(o[2]) - sp.top(o[1]), rx: 4, fill: col, opacity: i === 1 ? .95 : .55 }, opt);
          lbl(opt, 120, sp.mid(o[1]) + 9, o[0], 12, col, 'end');
        });
        var art = G(g);
        ['C6', 'T9', 'L2'].forEach(function (n) { H.arrow(art, 300, sp.mid(n), sp.x + sp.w + 6, sp.mid(n), { stroke: MOT, sw: 4 }); lbl(art, 306, sp.mid(n) + 4, n, 12.5, MOT); });
        note(art, 306, sp.mid('C6') + 26, '粗大根动脉', 110, 12, MOT);
        var ws = G(g); var bands = [];
        ['T4', 'L1'].forEach(function (n) {
          bands.push(S('rect', { x: sp.x - 8, y: sp.top(n) - 2, width: sp.w + 16, height: sp.sh + 4, rx: 4, fill: LES, opacity: .45 }, ws));
          H.path(ws, 'M' + (sp.x - 10) + ',' + sp.mid(n) + (n === 'T4' ? ' L140,' + sp.mid(n) + ' M106,' + sp.mid(n) : '') + ' L96,' + sp.mid(n), { stroke: LES, sw: 1.4 });
        });
        note(ws, 4, sp.mid('T4') - 10, 'T4：相邻根动脉交界区，最易缺血', 92, 12, LES);
        note(ws, 4, sp.mid('L1') + 4, 'L1：另一个薄弱区', 92, 12, LES);
        var seq = H.seq([art, ws], 500);
        return { tick: function (t) { seq(t); var p = .3 + .3 * (0.5 + 0.5 * Math.sin(t / 260)); bands.forEach(function (b) { b.setAttribute('opacity', p.toFixed(2)); }); } };
      }
    },
    {
      id: 'bs', name: '脊髓半切综合征', short: '脊髓半切', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 临床 + 仁济 · 选项按考点补全',
      q: '脊髓半切综合征（Brown-Séquard 综合征）的典型表现是',
      o: ['病变同侧痛、温觉障碍，对侧深感觉障碍和瘫痪', '病变平面以下同侧上运动神经元瘫痪和深感觉障碍，对侧痛、温觉障碍', '双侧节段性痛、温觉障碍，深感觉保留', '病变同侧下运动神经元瘫痪，对侧深感觉障碍', '病变平面以下各种感觉缺失和截瘫'], a: 1, tm: [0],
      why: '锥体束和后索在脊髓内不交叉，脊髓丘脑束在脊髓内交叉：同侧瘫 + 同侧深感觉障碍，对侧痛温觉障碍（平面低 1–2 节段）。',
      traps: [[0, '把左右颠倒了：痛温觉障碍在对侧，瘫痪和深感觉障碍在同侧。'], [2, '这是白质前连合病变（脊髓空洞症）。'], [4, '这是脊髓横贯性损害。']],
      key: '半切口诀：同侧“动、深”，对侧“痛、温”，对侧平面低 1–2 节',
      ref: ['第二章 感觉障碍的定位诊断', 56], dh: 250,
      v: { q: '右侧 T8 脊髓半切，痛、温觉障碍出现在', o: ['右侧 T8 以下', '左侧 T9–T10 以下', '双侧 T8 以下', '右侧 T6 以下', '左侧 T6 以下'], a: 1, why: '对侧、平面低 1–2 个节段。' },
      draw: function (g) {
        var cx = 104, cy = 112, s = .9;
        var P = H.cord(g, cx, cy, s);
        var les = G(g);
        S('rect', { x: cx, y: cy - 70, width: 96, height: 140, fill: LES, opacity: .2, 'clip-path': clipEllipse(les, cx, cy, 90, 66.6) }, les);
        H.path(les, 'M' + cx + ',' + (cy - 70) + ' L' + cx + ',' + (cy + 70), { stroke: LES, sw: 2, dash: '5 3' });
        lbl(les, cx, 222, '左侧半切（左 = 病灶侧）', 12.5, LES, 'middle');
        var rows = [[MOT, 66, -12, 17, 20, '皮质脊髓束：脊髓内不再交叉 → 同侧（左）上运动神经元瘫'], [GRN, 9, -36, 8.5, 33, '后索：到延髓才交叉 → 同侧（左）深感觉障碍'], [BLUE, 66, 30, 15, 17, '脊髓丘脑束：上升 1–2 节后经白质前连合交叉 → 对侧（右）痛、温觉障碍']];
        var els = [les], y = 30;
        rows.forEach(function (r) {
          var gg = G(g);
          S('ellipse', { cx: cx + r[1] * s, cy: cy + r[2] * s, rx: r[3] * s, ry: r[4] * s, fill: r[0], opacity: .85 }, gg);
          dot(gg, 238, y - 4, r[0], 6);
          y = note(gg, 250, y, r[5], 170, 12.5) + 14;
          els.push(gg);
        });
        return { els: els, gap: 600 };
      }
    },
    {
      id: 'derm', name: '体表标志与脊髓节段', short: '体表节段标志', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 临床回忆 · 题型按考点改写', neg: true,
      q: '下列体表标志与脊髓节段的对应，错误的是',
      o: ['乳头平面——T4', '剑突水平——T6', '肋弓下缘——T8', '脐水平——T12', '腹股沟——T12、L1'], a: 3, tm: [4],
      why: '脐水平对应 T10，不是 T12；T12、L1 在腹股沟。',
      traps: [[[0, 1, 2], '乳头 T4、剑突 T6、肋弓下缘 T8，都对。'], [4, '腹股沟对应 T12 和 L1，对。']],
      key: '乳头 4、剑突 6、肋弓 8、脐 10、腹股沟 12（4-6-8-10-12）',
      ref: ['第二章第四节 周围神经（脊神经）', 44], dh: 262,
      v: { q: '患者感觉障碍平面在脐水平，脊髓病变节段大约在', o: ['T4', 'T6', 'T8', 'T10', 'T12'], a: 3, why: '脐水平是 T10 皮节。' },
      draw: function (g) {
        var tor = G(g, 1);
        S('path', { d: 'M112,10 L148,10 L150,26 C178,30 204,36 212,52 L204,122 C198,152 194,172 192,198 C194,216 198,230 200,250 L60,250 C62,230 66,216 68,198 C66,172 62,152 56,122 L48,52 C56,36 82,30 110,26 Z', class: 'skinF' }, tor);
        dot(tor, 100, 72, 'var(--skin-edge)', 4); dot(tor, 160, 72, 'var(--skin-edge)', 4);
        S('path', { d: 'M124,98 L136,98 L130,110 Z', fill: 'var(--skin-edge)' }, tor);
        H.path(tor, 'M78,132 L130,108 L182,132', { stroke: 'var(--skin-edge)', sw: 1.6 });
        S('circle', { cx: 130, cy: 168, r: 4, fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, tor);
        H.path(tor, 'M72,206 L120,246 M188,206 L140,246', { stroke: 'var(--skin-edge)', sw: 1.6 });
        var els = [];
        [[46, 'T2 胸骨角', MUT], [72, 'T4 乳头', OK], [104, 'T6 剑突', OK], [132, 'T8 肋弓下缘', OK], [168, 'T10 脐', OK], [214, 'T12、L1 腹股沟', OK]].forEach(function (r) {
          var gg = G(g);
          H.path(gg, 'M40,' + r[0] + ' L226,' + r[0], { stroke: r[2], sw: 1.4, dash: '5 3' });
          lbl(gg, 234, r[0] + 4.5, r[1], 13, r[2]);
          els.push(gg);
        });
        var x = G(g);
        H.pill(x, 324, 172, 'D：脐 ≠ T12', RED, { size: 12 });
        els.push(x);
        return { els: els, gap: 300 };
      }
    },
    {
      id: 'enlarge', name: '上肢软瘫、下肢硬瘫的定位', short: '软瘫硬瘫定位', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 仁济回忆 · 题干按考点改写',
      q: '患者双上肢下运动神经元瘫痪、双下肢上运动神经元瘫痪，病变最可能位于',
      o: ['高颈段（C1–C4）', '颈膨大（C5–T2）', '胸段（T3–T12）', '腰膨大（L1–S2）', '脊髓圆锥（S3–S5）'], a: 1, tm: [0],
      why: '颈膨大前角受损 → 上肢软瘫；其下方的皮质脊髓束受损 → 下肢硬瘫。',
      traps: [[0, '高颈段：四肢都是上运动神经元瘫，可伴枕颈痛、呼吸困难。'], [2, '胸段：上肢正常，双下肢上运动神经元瘫。'], [3, '腰膨大：双下肢下运动神经元瘫，上肢正常。'], [4, '圆锥：无明显瘫痪，鞍区感觉障碍 + 尿便障碍。']],
      key: '哪里“软”，病灶就在哪里的前角：上肢软 + 下肢硬 = 颈膨大（C5–T2）',
      ref: ['第二章第一节 中枢神经（脊髓）', 20], dh: 252,
      v: { q: '双下肢弛缓性瘫痪、膝反射和踝反射消失，上肢正常，伴尿便障碍，病变位于', o: ['高颈段', '颈膨大', '胸段', '腰膨大', '大脑皮质'], a: 3, why: '腰膨大前角受损 → 双下肢下运动神经元瘫。' },
      draw: function (g) {
        var sp = H.spine(g, 48, 8, 236, { labels: ['C1', 'C5', 'T1', 'T3', 'T12', 'L1', 'S2', 'S5'] });
        var els = [];
        [['A', 'C1', 'C4'], ['B', 'C5', 'T2'], ['C', 'T3', 'T12'], ['D', 'L1', 'S2'], ['E', 'S3', 'S5']].forEach(function (o, i) {
          var gg = G(g), col = i === 1 ? OK : GRY;
          S('rect', { x: 80, y: sp.top(o[1]) + 1, width: 18, height: sp.bot(o[2]) - sp.top(o[1]) - 2, rx: 5, fill: col, opacity: i === 1 ? .9 : .5 }, gg);
          lbl(gg, 106, (sp.top(o[1]) + sp.bot(o[2])) / 2 + 4.5, o[0], 13, col);
          els.push(gg);
        });
        var bd = G(g);
        var b = Body.create(bd, { x: 150, y: 20, s: .46 });
        b.set('lmn', ['arms', 'handR', 'handL'], 1, 0); b.set('motor', ['legs', 'footR', 'footL'], 1, 0);
        var lg = G(g);
        dot(lg, 286, 60, 'var(--org)', 6); note(lg, 298, 64, '双上肢：下运动神经元瘫（软瘫、肌萎缩）', 122, 12.5);
        dot(lg, 286, 140, MOT, 6); note(lg, 298, 144, '双下肢：上运动神经元瘫（硬瘫、病理征）', 122, 12.5);
        note(lg, 286, 214, '颈膨大前角 + 下行锥体束同时受损', 136, 12, MUT);
        return { els: els.concat([bd, lg]), gap: 300 };
      }
    },
    {
      id: 'ix', name: '舌咽神经瘫与舌肌运动', short: '舌咽与伸舌', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 临床回忆 · 经典坑题',
      q: '舌咽神经（Ⅸ）中枢性瘫痪时，舌肌运动表现为',
      o: ['右侧舌肌萎缩、震颤', '左侧舌肌萎缩、震颤', '伸舌偏向右侧', '伸舌偏向左侧', '舌肌运动不受影响'], a: 4, tm: [2, 3],
      why: '舌肌全部由舌下神经（Ⅻ）支配；舌咽神经管咽部感觉、舌后 1/3 味觉和茎突咽肌，与伸舌无关。',
      traps: [[[0, 1], '舌肌萎缩、纤颤是舌下神经核下瘫（下运动神经元）的表现。'], [[2, 3], '伸舌偏斜是舌下神经瘫：核上瘫偏向病灶对侧，核下瘫偏向病灶侧。']],
      key: '先看题目问的是哪对脑神经：管伸舌的只有舌下神经（Ⅻ）',
      ref: ['第二章第三节 舌下神经', 43], dh: 240,
      v: { q: '左侧舌下神经核下瘫，伸舌时', o: ['偏向左侧，左侧舌肌萎缩、纤颤', '偏向右侧，无舌肌萎缩', '偏向右侧，右侧舌肌萎缩', '居中，双侧舌肌萎缩', '不能伸舌'], a: 0, why: '核下瘫：伸舌偏向病灶侧，伴同侧舌肌萎缩、纤颤。' },
      draw: function (g) {
        function tongue(gg, cx, cy, ang, atro) {
          S('ellipse', { cx: cx, cy: cy, rx: 46, ry: 17, fill: '#7d332b' }, gg);
          var tg = S('g', { transform: 'rotate(' + ang + ' ' + cx + ' ' + (cy - 4) + ')' }, gg);
          S('path', { d: 'M' + (cx - 28) + ',' + (cy - 6) + ' C' + (cx - 30) + ',' + (cy + 30) + ' ' + (cx - 18) + ',' + (cy + 62) + ' ' + cx + ',' + (cy + 66) + ' C' + (cx + 18) + ',' + (cy + 62) + ' ' + (cx + 30) + ',' + (cy + 30) + ' ' + (cx + 28) + ',' + (cy - 6) + ' Z', class: 'b-tongue', fill: '#e58a8a', stroke: '#a24c4c', 'stroke-width': 1.2 }, tg);
          H.path(tg, 'M' + cx + ',' + cy + ' L' + cx + ',' + (cy + 54), { stroke: '#a24c4c', sw: 1 });
          if (atro) {
            S('path', { d: 'M' + (cx + 2) + ',' + (cy - 4) + ' C' + (cx + 16) + ',' + (cy + 20) + ' ' + (cx + 14) + ',' + (cy + 50) + ' ' + cx + ',' + (cy + 64) + ' L' + (cx + 22) + ',' + (cy + 54) + ' C' + (cx + 30) + ',' + (cy + 30) + ' ' + (cx + 30) + ',' + (cy + 4) + ' ' + (cx + 28) + ',' + (cy - 6) + ' Z', fill: 'var(--pan)', opacity: .55 }, tg);
            [14, 28, 42].forEach(function (yy) { H.path(tg, 'M' + (cx + 6) + ',' + (cy + yy) + ' q3,-4 6,0 t6,0', { stroke: '#7d332b', sw: 1.1 }); });
          }
          lbl(gg, cx - 52, cy + 4, '右', 11, MUT, 'end'); lbl(gg, cx + 52, cy + 4, '左', 11, MUT);
        }
        var p1 = G(g); H.card(p1, 2, 2, 204, 176, '左侧核上瘫（皮质脑干束）', BLUE, { center: true, size: 12.5 });
        tongue(p1, 104, 60, 16, false);
        note(p1, 104, 152, '伸舌偏向病灶对侧（右），无萎缩', 190, 12, BLUE, 'middle');
        var p2 = G(g); H.card(p2, 216, 2, 204, 176, '左侧核下瘫（舌下神经）', RED, { center: true, size: 12.5 });
        tongue(p2, 318, 60, -16, true);
        note(p2, 318, 152, '伸舌偏向病灶侧（左），舌肌萎缩、纤颤', 190, 12, RED, 'middle');
        var p3 = G(g); box(p3, 2, 190, 418, 46, '舌咽神经Ⅸ：咽部感觉、舌后 1/3 味觉、咽反射 —— 不支配舌肌，伸舌不受影响', { stroke: PUR, size: 12.5 });
        return { els: [p1, p2, p3], gap: 500 };
      }
    },
    {
      id: 'decort', name: '昏迷患者的异常姿势', short: '异常姿势', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 临床回忆 · 题干按考点改写',
      q: '昏迷患者双上肢屈曲内收、腕及手指屈曲，双下肢伸直、足跖屈。这种姿势及其病变部位是',
      o: ['去皮质强直，大脑皮质和白质广泛损害', '去大脑强直，中脑红核与前庭神经核之间受损', '去大脑强直，双侧大脑皮质受损', '去皮质强直，延髓受损', '闭锁综合征，脑桥基底部受损'], a: 0, tm: [1],
      why: '上肢屈、下肢伸是去皮质强直，见于大脑皮质及白质（含内囊）广泛损害，脑干功能保留。',
      traps: [[1, '去大脑强直是四肢都伸直、上肢内旋，甚至角弓反张，病变在中脑水平，更低更重。'], [4, '闭锁综合征意识清楚，只能用睁闭眼和眼球垂直运动交流。']],
      key: '上肢“屈”在皮质，四肢“伸”在中脑；去大脑强直比去皮质强直更重',
      ref: ['第三章第一节 意识障碍', 61], dh: 242,
      v: { q: '昏迷患者四肢伸直、上肢内旋、角弓反张，提示病变位于', o: ['双侧大脑皮质', '内囊', '中脑红核与前庭神经核之间', '延髓', '脊髓'], a: 2, why: '去大脑强直：中脑水平受损，预后更差。' },
      draw: function (g) {
        function fig(gg, x, kind) {
          var c = 'var(--ink)', sw = 3.4;
          S('circle', { cx: x + (kind ? 5 : 0), cy: 66, r: 13, fill: 'none', stroke: c, 'stroke-width': 2.8 }, gg);
          if (!kind) {
            H.path(gg, 'M' + x + ',79 L' + x + ',150 M' + x + ',92 L' + (x - 26) + ',126 L' + (x - 8) + ',102 M' + x + ',92 L' + (x + 26) + ',126 L' + (x + 8) + ',102', { stroke: c, sw: sw });
            S('circle', { cx: x - 6, cy: 100, r: 4, fill: c }, gg); S('circle', { cx: x + 6, cy: 100, r: 4, fill: c }, gg);
          } else {
            H.path(gg, 'M' + (x + 4) + ',79 C' + (x - 3) + ',104 ' + (x - 3) + ',128 ' + x + ',150 M' + x + ',92 L' + (x - 20) + ',134 L' + (x - 28) + ',176 M' + x + ',92 L' + (x + 20) + ',134 L' + (x + 28) + ',176', { stroke: c, sw: sw });
            H.path(gg, 'M' + (x - 33) + ',172 L' + (x - 24) + ',182 M' + (x + 33) + ',172 L' + (x + 24) + ',182', { stroke: c, sw: 2.6 });
          }
          H.path(gg, 'M' + x + ',150 L' + (x - 10) + ',198 L' + (x - 15) + ',214 M' + x + ',150 L' + (x + 10) + ',198 L' + (x + 15) + ',214', { stroke: c, sw: sw });
        }
        var c1 = G(g); H.card(c1, 2, 2, 204, 238, '去皮质强直', OK, { center: true, hi: true });
        note(c1, 104, 40, '大脑皮质、白质广泛损害', 190, 12, MUT, 'middle');
        fig(c1, 104, 0);
        note(c1, 104, 232, '上肢屈曲内收、下肢伸直', 190, 12.5, OK, 'middle');
        var c2 = G(g); H.card(c2, 216, 2, 204, 238, '去大脑强直', RED, { center: true });
        note(c2, 318, 40, '中脑（红核与前庭核之间）', 190, 12, MUT, 'middle');
        fig(c2, 318, 1);
        note(c2, 318, 232, '四肢伸直、上肢内旋', 190, 12.5, RED, 'middle');
        return { els: [c1, c2], gap: 600 };
      }
    },
    {
      id: 'oneandhalf', name: '水平注视障碍的定位', short: '水平注视障碍', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 仁济 / 临床回忆',
      q: '一侧眼球水平注视时既不能内收也不能外展，对侧眼球水平注视时不能内收、但可以外展，最可能是',
      o: ['Wallenberg 综合征', 'Millard-Gubler 综合征', '一个半综合征', '核间性眼肌麻痹', 'Parinaud 综合征'], a: 2, tm: [3],
      why: '一侧脑桥被盖部病变同时累及脑桥侧视中枢（或展神经核）和内侧纵束：同侧眼水平方向全不能动（一个），对侧眼不能内收（半个）。',
      traps: [[3, '核间性眼肌麻痹只损内侧纵束，只有内收障碍（半个），外展正常。'], [1, 'Millard-Gubler：同侧展神经和面神经周围性瘫 + 对侧偏瘫。'], [4, 'Parinaud：中脑顶盖病变，双眼垂直凝视麻痹（尤其向上）。']],
      key: '一个半 = 同侧水平凝视麻痹（一个）+ 核间性眼肌麻痹（半个），病灶在脑桥被盖',
      ref: ['第二章第三节 眼球运动', 32], dh: 262,
      v: { q: '双眼向右侧注视时，左眼不能内收，右眼外展伴眼震，辐辏正常。病变位于', o: ['左侧内侧纵束', '右侧内侧纵束', '左侧展神经核', '右侧脑桥侧视中枢', '中脑顶盖'], a: 0, why: '内收不能的一侧（左）内侧纵束受损：核间性眼肌麻痹。' },
      draw: function (g) {
        var p = G(g, 1);
        H.rr(p, 4, 30, 140, 150, { fill: 'var(--tis)', stroke: 'var(--edge)', rx: 40 });
        lbl(p, 74, 22, '脑桥被盖（俯视）', 12, MUT, 'middle', 600);
        lbl(p, 14, 196, '右', 11, MUT); lbl(p, 134, 196, '左', 11, MUT, 'end');
        S('circle', { cx: 40, cy: 130, r: 12, fill: 'var(--cn)', opacity: .5 }, p); S('circle', { cx: 108, cy: 130, r: 12, fill: 'var(--cn)', opacity: .5 }, p);
        lbl(p, 40, 158, 'PPRF', 10.5, PUR, 'middle'); lbl(p, 108, 158, 'PPRF', 10.5, PUR, 'middle');
        H.path(p, 'M48,124 L96,64 M100,124 L52,64', { stroke: BLUE, sw: 2.4 });
        lbl(p, 74, 54, '内侧纵束', 10.5, BLUE, 'middle');
        var les = G(g);
        S('ellipse', { cx: 98, cy: 112, rx: 30, ry: 34, class: 'les' }, les);
        note(les, 74, 216, '病灶：左侧 PPRF/展神经核 + 左侧内侧纵束', 144, 12, LES, 'middle');
        var rows = [['向右看', -9, 0, '左眼不能内收 ✗'], ['向前看', 0, 0, ''], ['向左看', 0, 0, '左眼不能外展 ✗，右眼不能内收 ✗']], els = [les];
        rows.forEach(function (r, i) {
          var gg = G(g), y = 40 + i * 70;
          lbl(gg, 168, y + 5, r[0], 13, 'var(--ink)');
          H.eye(gg, 262, y, r[1], { r: 13 }); H.eye(gg, 350, y, r[2], { r: 13 });
          if (i === 0) lbl(gg, 236, y - 18, '眼震', 11, ORG, 'middle');
          if (r[3]) note(gg, 306, y + 30, r[3], 230, 11.5, RED, 'middle');
          els.push(gg);
        });
        var hd = G(g);
        lbl(hd, 262, 14, '右眼', 11, MUT, 'middle'); lbl(hd, 350, 14, '左眼', 11, MUT, 'middle');
        note(hd, 306, 250, '左眼水平全不动（一个）+ 右眼只能外展（半个）', 240, 12.5, OK, 'middle');
        els.push(hd);
        return { els: els, gap: 500 };
      }
    },
    {
      id: 'gen', name: '面瘫伴味觉、听觉异常和疱疹', short: '面瘫定位', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '患者出现听觉过敏、舌前 2/3 味觉障碍、外耳道疱疹及同侧周围性面瘫，病变位于',
      o: ['膝状神经节', '茎乳孔', '鼓索神经以下', '面神经核', '皮质脑干束'], a: 0, tm: [1],
      why: '膝状神经节受累：周围性面瘫 + 味觉障碍 + 泪液、唾液分泌障碍 + 听觉过敏 + 耳部疱疹，称 Hunt 综合征。',
      traps: [[1, '茎乳孔处病变只有面肌瘫痪，味觉、听觉正常。'], [3, '面神经核在脑桥，常伴展神经瘫、对侧偏瘫等脑干体征。'], [4, '皮质脑干束病变是中枢性面瘫，只瘫下部面肌。']],
      key: '茎乳孔只面瘫；鼓索加味觉障碍；镫骨肌支加听觉过敏；膝状神经节再加疱疹、泪液少',
      ref: ['第二章第三节 面神经', 39], dh: 262,
      v: { q: '周围性面瘫伴舌前 2/3 味觉丧失，但没有听觉过敏，病变位于', o: ['茎乳孔以外', '鼓索与镫骨肌神经之间', '膝状神经节', '内耳道', '脑桥'], a: 1, why: '累及鼓索（味觉）而未累及镫骨肌支（听觉过敏）。' },
      draw: function (g) {
        var nv = G(g, 1), X = 176;
        lbl(nv, X, 14, '脑桥（面神经核）', 12, MUT, 'middle', 600);
        var trunk = H.path(nv, 'M' + X + ',22 L' + X + ',236', { stroke: 'var(--org)', sw: 4 });
        S('circle', { cx: X, cy: 62, r: 9, fill: LES, opacity: .85 }, nv);
        lbl(nv, X - 14, 66, '膝状神经节', 12, LES, 'end');
        S('rect', { x: X - 10, y: 210, width: 20, height: 8, rx: 3, fill: 'var(--edge)' }, nv);
        lbl(nv, X - 14, 218, '茎乳孔', 12, MUT, 'end', 600);
        var br = [[62, '岩大神经 → 泪腺分泌'], [112, '镫骨肌神经 → 听觉过敏'], [164, '鼓索 → 舌前 2/3 味觉、唾液'], [236, '出茎乳孔 → 面部表情肌']], els = [];
        br.forEach(function (b) { var gg = G(g); H.path(gg, 'M' + X + ',' + b[0] + ' L' + (X + 34) + ',' + b[0], { stroke: 'var(--org)', sw: 2.4 }); note(gg, X + 40, b[0] + 4, b[1], 196, 12.5); els.push(gg); });
        var bk = G(g);
        H.path(bk, 'M150,56 L144,56 L144,240 L150,240', { stroke: LES, sw: 2 });
        note(bk, 4, 92, '膝状神经节病变：以下全部 + 耳部疱疹、耳后痛 = Hunt 综合征', 132, 12.5, LES);
        var ear = G(g);
        S('path', { d: 'M36,182 C22,182 18,166 26,156 C34,146 52,150 52,168 C52,180 44,184 44,194 C44,204 34,206 30,200', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, ear);
        [[40, 166], [33, 172], [44, 176]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 2.6, fill: LES }, ear); });
        lbl(ear, 60, 186, '外耳道疱疹', 12, LES);
        var st = G(g);
        H.path(st, 'M158,206 L162,206 L162,240 L158,240', { stroke: MUT, sw: 1.6 });
        lbl(st, 60, 232, '茎乳孔：只面瘫', 11.5, MUT);
        return { els: els.concat([bk, ear, st]), gap: 380 };
      }
    },
    {
      id: 'viii', name: '前庭蜗神经病变的表现', short: '前庭蜗神经', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全', neg: true,
      q: '诊断为前庭蜗神经病变，下列哪项不是其临床表现',
      o: ['眩晕、恶心、呕吐', '眼球震颤', '耳鸣、听力下降', '指鼻试验阳性', '站立不稳、向患侧倾倒'], a: 3, tm: [4],
      why: '指鼻不准（辨距不良、意向性震颤）是小脑性共济失调的体征；前庭性共济失调四肢共济运动正常。',
      traps: [[[0, 1, 4], '前庭神经受损：眩晕、恶心呕吐、眼震、站立不稳并倒向患侧，都对。'], [2, '蜗神经受损：耳鸣、听力下降，对。']],
      key: '四肢共济（指鼻、跟膝胫、轮替）异常找小脑；只有站立行走不稳 + 眩晕眼震找前庭',
      ref: ['第三章第十三节 共济失调', 78], dh: 250,
      v: { q: '下列眼震最提示前庭中枢性病变的是', o: ['水平眼震', '水平略带旋转眼震', '垂直性眼震', '眼震伴耳鸣、听力下降', '眼震持续时间短'], a: 2, why: '垂直性眼震多见于中枢性病变。' },
      draw: function (g) {
        var ear = G(g, 1);
        var sp = 'M70,170';
        for (var i = 1; i <= 46; i++) { var a = i * 0.36, r = 3 + i * 0.62; sp += ' L' + (70 + r * Math.cos(a)).toFixed(1) + ',' + (170 + r * Math.sin(a)).toFixed(1); }
        H.path(ear, sp, { stroke: GRN, sw: 3 });
        lbl(ear, 70, 222, '耳蜗', 12, GRN, 'middle');
        [0, 60, 120].forEach(function (rot) { S('ellipse', { cx: 108, cy: 74, rx: 30, ry: 16, fill: 'none', stroke: BLUE, 'stroke-width': 3, transform: 'rotate(' + rot + ' 108 90)' }, ear); });
        S('ellipse', { cx: 110, cy: 118, rx: 16, ry: 11, fill: 'color-mix(in srgb,var(--stt) 25%,var(--pan))', stroke: BLUE, 'stroke-width': 2 }, ear);
        lbl(ear, 108, 22, '半规管、前庭', 12, BLUE, 'middle');
        H.path(ear, 'M96,160 C140,160 150,148 176,142 M126,118 C150,124 160,136 176,142 L206,142', { stroke: 'var(--org)', sw: 3 });
        lbl(ear, 206, 160, 'Ⅷ', 14, 'var(--org)', 'end');
        var b1 = G(g); box(b1, 222, 6, 198, 70, '前庭神经：眩晕、恶心呕吐、眼震、站立不稳（倒向患侧）', { stroke: BLUE, size: 12.5 });
        H.path(b1, 'M134,104 C170,80 190,50 220,40', { stroke: BLUE, sw: 1.4, dash: '4 3' });
        var b2 = G(g); box(b2, 222, 90, 198, 50, '蜗神经：耳鸣、听力下降', { stroke: GRN, size: 12.5 });
        H.path(b2, 'M104,176 C160,170 190,130 220,116', { stroke: GRN, sw: 1.4, dash: '4 3' });
        var b3 = G(g); box(b3, 222, 160, 198, 78, '指鼻不准、意向性震颤：属于小脑（四肢共济运动），不是Ⅷ', { stroke: RED, color: RED, size: 12.5, dash: '5 3' });
        return { els: [b1, b2, b3], gap: 500 };
      }
    },
    {
      id: 'romberg', name: '小脑性共济失调的表现', short: '小脑性共济失调', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全', neg: true,
      q: '下列哪项不属于小脑性共济失调的表现',
      o: ['醉汉步态', '吟诗样语言', '意向性震颤', '闭目难立征（Romberg 征）阳性', '轮替动作笨拙'], a: 3, tm: [2],
      why: '教材：Romberg 征阳性（睁眼稳、闭眼倒）提示深感觉障碍；小脑病变睁眼闭眼都不稳，视觉代偿不了。',
      traps: [[[0, 1, 2, 4], '醉汉步态、吟诗样语言、意向性震颤、轮替笨拙都是小脑体征（还有辨距不良、眼震、肌张力低）。'], ['!', '有的诊断学书把小脑病变也算 Romberg 阳性；本题按神经病学教材 p106 作答。']],
      key: '闭眼明显加重 → 感觉性（后索）；睁眼闭眼一样晃 → 小脑性；伴眩晕眼震 → 前庭性',
      ref: ['第四章 神经系统检查 · Romberg 征', 106], dh: 250,
      v: { q: '亚急性联合变性患者走路踩棉花感，闭目难立征阳性，提示', o: ['小脑蚓部受损', '后索深感觉障碍', '前庭神经受损', '锥体束受损', '周围神经运动纤维受损'], a: 1, why: '后索受损 → 感觉性共济失调，闭眼加重。' },
      draw: function (g) {
        var cols = [['感觉性（后索）', GRN, '睁眼稳、闭眼倒 → Romberg 阳性；踩棉花感，无眩晕眼震'], ['小脑性', PUR, '睁闭眼都不稳；醉汉步态、指鼻不准、吟诗样语言'], ['前庭性', BLUE, '睁闭眼都不稳，倒向患侧；眩晕眼震，四肢共济正常']];
        var figs = [], els = [];
        cols.forEach(function (c, i) {
          var gg = G(g), x = i * 142;
          H.card(gg, x + 1, 1, 138, 246, c[0], c[1], { center: true, size: 13 });
          [0, 1].forEach(function (k) {
            var fx = x + 38 + k * 62, f = H.stick(gg, fx, 128, .95, 'var(--ink)');
            figs.push({ el: f, x: fx, i: i, k: k });
            if (k === 0) { S('ellipse', { cx: fx, cy: 40, rx: 9, ry: 5, fill: 'none', stroke: MUT, 'stroke-width': 1.5 }, gg); S('circle', { cx: fx, cy: 40, r: 2.4, fill: MUT }, gg); }
            else H.path(gg, 'M' + (fx - 9) + ',40 Q' + fx + ',46 ' + (fx + 9) + ',40', { stroke: MUT, sw: 1.5 });
            lbl(gg, fx, 148, k ? '闭眼' : '睁眼', 12, MUT, 'middle', 600);
          });
          note(gg, x + 10, 192, c[2], 122, 12);
          els.push(gg);
        });
        var pl = G(g); H.pill(pl, 100, 170, 'Romberg +', RED, { size: 11, anchor: 'middle', solid: true }); els.push(pl);
        var AMP = [[0.4, 10], [6, 8], [4, 7]], BIAS = [[0, 0], [0, 0], [3, 6]];
        var seq = H.seq(els, 380);
        return { tick: function (t) { seq(t); figs.forEach(function (f) { var a = AMP[f.i][f.k] * Math.sin(t / 240 + f.i + f.k * 1.7) + BIAS[f.i][f.k]; if (f.i === 0 && f.k === 1) a = 10 * Math.sin(t / 220) + 4; f.el.setAttribute('transform', 'rotate(' + a.toFixed(2) + ' ' + f.x + ' 128)'); }); } };
      }
    },
    {
      id: 'cortical', name: '皮质型感觉障碍', short: '皮质型感觉', group: '定位诊断与症状学', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '皮质型感觉障碍的特点是',
      o: ['对侧偏身各种感觉完全消失', '以复合感觉（实体觉、图形觉、两点辨别觉）障碍为主', '四肢远端对称的手套-袜套样感觉障碍', '同侧深感觉障碍、对侧痛温觉障碍', '双侧节段性分离性感觉障碍'], a: 1, tm: [0],
      why: '中央后回病变：病灶对侧复合感觉障碍为主，痛温觉障碍较轻；感觉区范围广，常只累及一个上肢或下肢。',
      traps: [[0, '偏身各种感觉缺失更像丘脑型（深感觉重于浅感觉）或内囊型（伴偏瘫、偏盲）。'], [2, '手套-袜套样是末梢型，见于多发性神经病。'], [3, '这是脊髓半切。'], [4, '这是白质前连合病变（脊髓空洞症）。']],
      key: '实体觉、图形觉、两点辨别觉差而浅感觉相对好 → 皮质型；常为对侧单肢',
      ref: ['第二章 感觉障碍的定位诊断', 56], dh: 236,
      v: { q: '丘脑病变引起感觉障碍的特点是', o: ['同侧偏身感觉障碍', '对侧偏身感觉障碍，深感觉重于浅感觉，可有丘脑痛', '只有复合感觉障碍', '节段性分离性感觉障碍', '手套-袜套样感觉障碍'], a: 1, why: '丘脑型：对侧偏身完全性感觉减退，深感觉和触觉重于痛温觉，远端重，常伴自发痛。' },
      draw: function (g) {
        var br = G(g, 1);
        var B = H.brain(br, 2, 6, .66);
        var cs = [[166, 12], [156, 44], [146, 80], [134, 114]], sh = cs.map(function (p) { return [p[0] + 22, p[1] + 2]; }).reverse();
        var band = G(g);
        S('path', { d: 'M' + cs.concat(sh).map(function (p) { var q = B.at(p[0], p[1]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L') + 'Z', fill: LES, opacity: .4 }, band);
        var q = B.at(178, 30);
        H.path(band, 'M' + q[0] + ',' + q[1] + ' L' + (q[0] + 26) + ',' + (q[1] - 20), { stroke: LES, sw: 1.2 });
        lbl(band, q[0] + 28, q[1] - 22, '中央后回', 12, LES);
        var icons = [
          [26, '闭眼摸钥匙认不出 → 实体觉↓', function (gg, x, y) { S('circle', { cx: x + 6, cy: y, r: 6, fill: 'none', stroke: ORG, 'stroke-width': 2 }, gg); H.path(gg, 'M' + (x + 12) + ',' + y + ' L' + (x + 30) + ',' + y + ' M' + (x + 24) + ',' + y + ' L' + (x + 24) + ',' + (y + 5) + ' M' + (x + 29) + ',' + y + ' L' + (x + 29) + ',' + (y + 4), { stroke: ORG, sw: 2 }); }],
          [86, '两点辨别觉↓：分不清一点还是两点', function (gg, x, y) { H.path(gg, 'M' + (x + 2) + ',' + (y - 10) + ' L' + (x + 14) + ',' + (y + 8) + ' M' + (x + 26) + ',' + (y - 10) + ' L' + (x + 14) + ',' + (y + 8), { stroke: ORG, sw: 2 }); }],
          [146, '皮肤上写字认不出 → 图形觉↓', function (gg, x, y) { S('circle', { cx: x + 14, cy: y, r: 12, fill: 'var(--skin)', stroke: 'var(--skin-edge)' }, gg); lbl(gg, x + 14, y + 5, '8', 13, ORG, 'middle'); }]
        ], els = [band];
        icons.forEach(function (ic) { var gg = G(g); ic[2](gg, 214, ic[0]); note(gg, 252, ic[0] + 4, ic[1], 168, 12.5); els.push(gg); });
        var nt = G(g);
        note(nt, 214, 196, '痛温觉相对轻；病灶对侧，常为单肢', 206, 12.5, OK);
        note(nt, 4, 176, '丘脑型：对侧偏身，深感觉重于浅感觉，伴丘脑痛', 196, 11.5, MUT);
        note(nt, 4, 214, '内囊型：对侧偏身感觉障碍 + 偏瘫 + 偏盲', 196, 11.5, MUT);
        els.push(nt);
        return { els: els, gap: 420 };
      }
    },
    {
      id: 'gerst', name: 'Gerstmann 综合征', short: 'Gerstmann', group: '定位诊断与症状学', kind: 'recall', src: '2024-01 临床回忆', neg: true,
      q: '格斯特曼（Gerstmann）综合征的表现不包括',
      o: ['失算', '失写', '手指失认', '左右失定向', '命名性失语'], a: 4, tm: [3],
      why: 'Gerstmann 综合征四主征：失算、失写、手指失认、左右失定向，病变在优势半球角回；命名性失语不在其中。',
      traps: [[[0, 1, 2, 3], '四个“失”都是 Gerstmann 的表现。'], ['!', '命名性失语：叫不出物品名称，病变多在优势半球颞中回后部或颞枕交界区。']],
      key: 'Gerstmann 四个“失”：算、写、手指、左右 —— 优势半球角回',
      ref: ['第二章第一节 顶叶', 6], dh: 240,
      v: { q: '偏侧忽视、病觉缺失等体象障碍多见于', o: ['优势半球额叶', '非优势半球顶叶', '优势半球颞叶', '枕叶', '小脑'], a: 1, why: '体象障碍多由非优势半球（右侧）顶叶病变引起。' },
      draw: function (g) {
        var br = G(g, 1);
        var B = H.brain(br, 0, 14, .68);
        var ag = B.at(226, 100), nm = B.at(178, 140);
        var a1 = G(g);
        S('circle', { cx: ag[0], cy: ag[1], r: 15, fill: LES, opacity: .45, stroke: LES, 'stroke-width': 2 }, a1);
        H.path(a1, 'M' + ag[0] + ',' + (ag[1] - 15) + ' L' + (ag[0] - 20) + ',' + (ag[1] - 70), { stroke: LES, sw: 1.2 });
        lbl(a1, ag[0] - 22, ag[1] - 74, '优势半球角回', 12, LES, 'middle');
        var cards = [['失算', '7 + 5 = ?'], ['失写', '写不出字'], ['手指失认', '哪根手指？'], ['左右失定向', '左？右？']], els = [a1];
        cards.forEach(function (c, i) {
          var gg = G(g), x = 214 + (i % 2) * 104, y = 6 + Math.floor(i / 2) * 66;
          H.card(gg, x, y, 98, 58, c[0], LES, { center: true, size: 13 });
          lbl(gg, x + 49, y + 44, c[1], 12, MUT, 'middle', 600);
          els.push(gg);
        });
        var nn = G(g);
        S('circle', { cx: nm[0], cy: nm[1], r: 13, fill: 'none', stroke: MUT, 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, nn);
        box(nn, 214, 146, 202, 88, '命名性失语 ✗ 不属于：叫不出物品名称，定位在颞中回后部', { stroke: RED, dash: '5 3', size: 12.5 });
        H.path(nn, 'M' + (nm[0] + 13) + ',' + nm[1] + ' L212,190', { stroke: MUT, sw: 1.2, dash: '3 3' });
        els.push(nn);
        return { els: els, gap: 360 };
      }
    },
    {
      id: 'decuss', name: '深感觉的交叉部位', short: '深感觉交叉', group: '定位诊断与症状学', kind: 'recall', src: '2024-01 临床回忆',
      q: '深感觉（位置觉）传导通路的纤维交叉部位在',
      o: ['脊髓白质前连合', '延髓（内侧丘系交叉）', '脑桥', '中脑', '丘脑'], a: 1, tm: [0],
      why: '深感觉纤维进入脊髓后在同侧后索上行，到延髓薄束核、楔束核换元，再交叉（内侧丘系交叉）。',
      traps: [[0, '白质前连合是痛、温觉（脊髓丘脑束）的交叉处。'], [4, '丘脑是第三级神经元所在，在此换元，不交叉。']],
      key: '痛温觉“进脊髓就交叉”，深感觉“到延髓才交叉” —— 所以半切是同侧深感觉、对侧痛温觉障碍',
      ref: ['第二章第七节 感觉系统', 53], dh: 262,
      v: { q: '一侧脊髓丘脑侧束损害，会出现', o: ['同侧损伤平面以下深感觉障碍', '对侧损伤平面以下 1–2 节段痛、温觉障碍', '同侧痛、温觉障碍', '双侧节段性痛、温觉障碍', '对侧深感觉障碍'], a: 1, why: '脊髓丘脑束已交叉，传导对侧痛温觉，平面低 1–2 节。' },
      draw: function (g) {
        var bg = G(g, 1);
        [['大脑皮质', 26], ['丘脑', 76], ['延髓', 144], ['脊髓', 214]].forEach(function (r) { lbl(bg, 4, r[1] + 4, r[0], 12.5, MUT, 'start', 700); H.path(bg, 'M66,' + r[1] + ' L420,' + r[1], { stroke: 'var(--line)', sw: 1 }); });
        H.path(bg, 'M262,8 L262,250', { stroke: MUT, sw: 1.2, dash: '4 4' });
        lbl(bg, 200, 14, '对侧', 11.5, MUT, 'middle', 600); lbl(bg, 340, 14, '同侧（受刺激侧）', 11.5, MUT, 'middle', 600);
        var gp = H.path(g, 'M418,252 L346,214 L346,144 C330,138 240,134 214,128 L214,76 L214,26', { stroke: GRN, sw: 3.2 });
        var bp = H.path(g, 'M418,252 L318,232 L318,214 C300,210 260,206 232,202 L232,76 L232,26', { stroke: BLUE, sw: 3.2 });
        var n1 = G(g); dot(n1, 346, 144, GRN, 5); dot(n1, 214, 76, GRN, 4.5);
        note(n1, 70, 112, '深感觉：同侧后索上行，到延髓换元后才交叉', 132, 12, GRN);
        var n2 = G(g); dot(n2, 318, 214, BLUE, 5); dot(n2, 232, 76, BLUE, 4.5);
        note(n2, 70, 184, '痛温觉：上升 1–2 节经白质前连合交叉', 130, 12, BLUE);
        var seq = H.seq([n1, n2], 900);
        return { tick: function (t) { H.draw(gp, t, 0, 1200); if (t > 900) H.draw(bp, t, 900, 1200); else bp.setAttribute('stroke-dasharray', '0 2000'); seq(t - 1200); } };
      }
    },
    {
      id: 'dissoc', name: '分离性感觉障碍', short: '分离性感觉', group: '定位诊断与症状学', kind: 'recall', src: '2024-01 临床回忆 · 选项按考点补全',
      q: '痛、温觉消失而触觉和深感觉保留的分离性感觉障碍，见于',
      o: ['脊髓后索病变', '脊髓空洞症', '多发性神经病', '丘脑病变', '脊髓横贯性损害'], a: 1, tm: [0],
      why: '空洞先破坏白质前连合，双侧交叉的痛温觉纤维中断 → 双侧节段性（披肩样）痛温觉消失，触觉和深感觉保留。',
      traps: [[0, '后索病变正好相反：深感觉障碍，痛温觉保留。'], [2, '多发性神经病是手套-袜套样，各种感觉都减退。'], [4, '横贯性损害：平面以下所有感觉都缺失。']],
      key: '分离性感觉障碍三处：后角（同侧节段性）、前连合（双侧节段性，脊髓空洞症）、脊髓前动脉综合征',
      ref: ['第二章 感觉障碍的定位诊断', 56], dh: 252,
      v: { q: '脊髓前动脉综合征的感觉障碍特点是', o: ['病变平面以下各种感觉缺失', '痛、温觉缺失而深感觉保留', '深感觉缺失而痛、温觉保留', '只有节段性感觉障碍', '没有感觉障碍'], a: 1, why: '脊髓前 2/3 缺血，后索保留 → 传导束型分离性感觉障碍。' },
      draw: function (g) {
        var cx = 100, cy = 106, s = .82;
        H.cord(g, cx, cy, s, { labels: true });
        var fib = [], fg = S('g', null, g);
        [[-1, 1], [1, -1]].forEach(function (k) {
          fib.push(H.path(fg, 'M' + (cx + k[0] * 26 * s) + ',' + (cy - 46 * s) + ' C' + (cx + k[0] * 14 * s) + ',' + (cy) + ' ' + (cx - k[0] * 4 * s) + ',' + (cy + 12 * s) + ' ' + (cx + k[1] * 60 * s) + ',' + (cy + 30 * s), { stroke: BLUE, sw: 2.2 }));
        });
        var syr = S('ellipse', { cx: cx, cy: cy + 4, rx: 3, ry: 3, fill: 'var(--csf)', stroke: 'var(--csf-edge)', 'stroke-width': 1.5 }, g);
        lbl(g, cx, 222, '空洞从中央管向外扩大', 12, BLUE, 'middle');
        var fig = G(g);
        S('circle', { cx: 316, cy: 34, r: 16, class: 'skinF' }, fig);
        S('path', { d: 'M262,66 C280,54 352,54 370,66 L384,140 L368,144 L356,92 L352,170 L280,170 L276,92 L264,144 L248,140 Z', class: 'skinF' }, fig);
        S('path', { d: 'M262,66 C280,54 352,54 370,66 L384,140 L368,144 L356,92 L354,108 L278,108 L276,92 L264,144 L248,140 Z', fill: BLUE, opacity: .4 }, fig);
        note(fig, 316, 192, '双侧“披肩样”痛温觉消失，触觉、深感觉保留', 200, 12, BLUE, 'middle');
        var bt = G(g);
        note(bt, 4, 238, '另两处：后角（同侧节段性）、脊髓前动脉综合征（平面以下）', 416, 12, MUT);
        return { tick: function (t) { var e = Sh.ease(Math.min(1, t / 1600)); syr.setAttribute('rx', (3 + 19 * e * s).toFixed(1)); syr.setAttribute('ry', (3 + 15 * e * s).toFixed(1)); fib.forEach(function (f) { f.setAttribute('opacity', (1 - .75 * e).toFixed(2)); f.setAttribute('stroke-dasharray', e > .6 ? '3 4' : null); }); if (t > 1200 && !fig.__on) { fig.__on = 1; Sh.fade(fig, 1, 400); } if (t > 1800 && !bt.__on) { bt.__on = 1; Sh.fade(bt, 1, 400); } } };
      }
    }
  ];

  function tableHTML() {
    var L = Trap.LET;
    return '<h2>本页陷阱一览</h2><div class="tw"><table><tr><th>#</th><th>考点</th><th>答案</th><th>题眼</th></tr>' +
      ITEMS.map(function (it, i) { return '<tr><td>' + (i + 1) + '</td><td>' + Sh.esc(it.name) + '</td><td>' + L[it.a] + '. ' + Sh.esc(it.o[it.a]) + '</td><td>' + Sh.esc(it.key) + '</td></tr>'; }).join('') + '</table></div>';
  }
  Trap.mount({
    key: 'loc', title: '原题陷阱速刷·上（原卷与定位症状学）',
    sub: '温医 2014 期末原卷复用题 + 2024–2025 回忆题：先作答，再看每个干扰项错在哪',
    items: ITEMS, table: tableHTML, tableName: '陷阱一览'
  });
})();
