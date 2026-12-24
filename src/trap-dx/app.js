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
  function num(g, x, y, n, c) { S('circle', { cx: x, cy: y, r: 8.5, fill: c }, g); T(g, x, y + 4, String(n), { 'font-size': 11, 'text-anchor': 'middle', 'font-weight': 700, fill: '#fff' }); }

  var ITEMS = [
    /* ---------------- 脑血管病 ---------------- */
    {
      id: 'sah', name: 'SAH 的检查顺序', short: 'SAH 检查', group: '脑血管病', kind: 'recall', src: '2025-12 仁济 A3 串题回忆',
      q: '患者突发剧烈爆裂样头痛伴呕吐，颈抵抗阳性，无偏瘫。首选头颅 CT 平扫未见异常，但临床仍高度怀疑蛛网膜下腔出血，下一步首选',
      o: ['腰椎穿刺脑脊液检查', '头颅 MRI 平扫', '脑电图', '经颅多普勒超声', '继续观察，次日复查 CT'], a: 0, tm: [1],
      why: '教材：CT 未见异常而仍疑诊 SAH，应尽早腰穿，脑脊液压力增高、呈均匀血性即可诊断。',
      traps: [[1, '急性期 MRI 的敏感性和 CT 相近（p191），再做 MRI 帮助不大；疑诊仍在就尽早腰穿。'], [4, '等待会延误诊断，再出血风险高。'], ['!', '找病因（动脉瘤）做 CTA 或 DSA，DSA 是金标准。']],
      key: 'SAH 检查链：CT 平扫（首选）→ CT 阴性做腰穿（均匀血性）→ CTA / DSA 找动脉瘤',
      ref: ['第九章第六节 蛛网膜下腔出血', 192], dh: 250,
      v: { q: '导致蛛网膜下腔出血的颅内动脉瘤好发于', o: ['大脑中动脉皮质支末端', 'Willis 环前部（前交通动脉、后交通动脉与颈内动脉交界处）', '基底动脉尖', '椎动脉颅外段', '小脑后下动脉远端'], a: 1, why: '动脉瘤多位于 Willis 环及其主要分支的分叉处，以前部最多。' },
      draw: function (g) {
        var ct = G(g, 1);
        var sl = H.slice(ct, 84, 116, 66, 'ct');
        var st = G(g), c = sl.at(0, .12), pts = [];
        for (var i = 0; i < 10; i++) { var r = i % 2 ? 9 : 30, a = -Math.PI / 2 + i * Math.PI / 5; pts.push((c[0] + r * Math.cos(a)).toFixed(1) + ',' + (c[1] + r * Math.sin(a)).toFixed(1)); }
        S('polygon', { points: pts.join(' '), fill: '#f2f2f2' }, st);
        H.path(st, 'M' + (c[0] - 26) + ',' + (c[1] - 2) + ' C' + (c[0] - 40) + ',' + (c[1] - 18) + ' ' + (c[0] - 46) + ',' + (c[1] - 26) + ' ' + (c[0] - 52) + ',' + (c[1] - 36) + ' M' + (c[0] + 26) + ',' + (c[1] - 2) + ' C' + (c[0] + 40) + ',' + (c[1] - 18) + ' ' + (c[0] + 46) + ',' + (c[1] - 26) + ' ' + (c[0] + 52) + ',' + (c[1] - 36), { stroke: '#f2f2f2', sw: 4 });
        note(st, 84, 216, '鞍上池“五角星”高密度', 160, 12, MUT, 'middle');
        var f1 = G(g); box(f1, 172, 4, 248, 34, '① 头颅 CT 平扫（首选）', { size: 13 });
        var f2 = G(g);
        H.arrow(f2, 230, 40, 230, 52, { stroke: MUT }); H.arrow(f2, 360, 40, 360, 52, { stroke: MUT });
        box(f2, 172, 54, 116, 44, '有高密度 → 确诊', { size: 12 });
        box(f2, 296, 54, 124, 44, 'CT 阴性仍怀疑 → ② 腰穿', { size: 12, stroke: OK, color: OK });
        var f3 = G(g); H.arrow(f3, 358, 100, 358, 112, { stroke: MUT }); box(f3, 296, 114, 124, 42, '均匀血性脑脊液、压力↑', { size: 12 });
        var f4 = G(g); box(f4, 172, 168, 248, 40, '③ CTA / DSA 找动脉瘤（DSA 为金标准）', { size: 12.5 });
        note(f4, 172, 228, '动脉瘤好发：前交通动脉、后交通动脉与颈内动脉交界处', 248, 12, MUT);
        return { els: [st, f1, f2, f3, f4], gap: 420 };
      }
    },
    {
      id: 'cbh', name: '头痛呕吐眩晕、无偏瘫的出血部位', short: '出血部位', group: '脑血管病', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '患者突发剧烈头痛、频繁呕吐、枕部疼痛和眩晕，颈部有抵抗，无明显偏瘫，查体有眼震和肢体共济失调。最可能的出血部位是',
      o: ['壳核', '丘脑', '小脑', '脑桥', '脑叶'], a: 2, tm: [0],
      why: '小脑出血：眩晕、频繁呕吐、枕部痛 + 眼震、共济失调，多无偏瘫；量大时压迫脑干，可形成枕骨大孔疝。',
      traps: [[0, '壳核出血最常见，表现为对侧偏瘫、偏身感觉障碍、偏盲（三偏）。'], [1, '丘脑出血：对侧偏身感觉障碍为主，可有双眼向下凝视。'], [3, '脑桥出血：迅速昏迷、针尖样瞳孔、四肢瘫、中枢性高热。']],
      key: '头痛呕吐眩晕 + 共济失调 + 没有偏瘫 = 小脑出血；≥10 ml 或直径 ≥3 cm 考虑手术',
      ref: ['第九章第五节 脑出血', 186], dh: 250,
      v: { q: '患者突然昏迷，双侧瞳孔针尖样缩小，四肢瘫痪，高热。出血部位最可能是', o: ['壳核', '丘脑', '小脑', '脑桥', '脑叶'], a: 3, why: '脑桥出血典型：针尖样瞳孔 + 四肢瘫 + 中枢性高热 + 迅速昏迷。' },
      draw: function (g) {
        var br = G(g, 1);
        var B = H.brain(br, 0, 16, .7);
        var sites = [['壳核', 150, 104, ORG, '对侧三偏（偏瘫、感觉、偏盲）'], ['丘脑', 176, 118, BLUE, '偏身感觉障碍，双眼向下凝视'], ['脑叶', 96, 52, GRY, '头痛、癫痫、皮质症状'], ['脑桥', 210, 204, PUR, '迅速昏迷、针尖样瞳孔、四肢瘫'], ['小脑', 244, 178, LES, '眩晕呕吐、共济失调、无偏瘫']], els = [];
        sites.forEach(function (s, i) {
          var gg = G(g), p = B.at(s[1], s[2]), y = 16 + i * 48, hi = i === 4;
          dot(gg, p[0], p[1], s[3], hi ? 9 : 6.5);
          if (hi) S('circle', { cx: p[0], cy: p[1], r: 13, fill: 'none', stroke: LES, 'stroke-width': 2 }, gg);
          H.rr(gg, 214, y - 14, 206, 42, { fill: hi ? 'color-mix(in srgb,var(--lesion) 10%,var(--pan))' : 'var(--pan2)', stroke: hi ? LES : 'var(--line)', sw: hi ? 2 : 1, rx: 8 });
          dot(gg, 226, y + 6, s[3], 5.5);
          lbl(gg, 238, y + 2, s[0], 12.5, s[3] === GRY ? 'var(--ink)' : s[3]);
          note(gg, 238, y + 19, s[4], 182, 11.5, MUT);
          els.push(gg);
        });
        var nt = G(g); note(nt, 4, 214, '小脑出血 ≥10 ml 或直径 ≥3 cm 考虑手术', 200, 12, LES); els.push(nt);
        return { els: els, gap: 320 };
      }
    },
    {
      id: 'lsa', name: '高血压脑出血的破裂血管', short: '破裂血管', group: '脑血管病', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '高血压性脑出血最常破裂的血管是',
      o: ['大脑前动脉皮质支', '大脑中动脉的豆纹动脉', '大脑后动脉', '基底动脉旁正中支', '小脑上动脉'], a: 1, tm: [3],
      why: '豆纹动脉从大脑中动脉近端近乎直角分出，管腔细、承受压力高，长期高血压形成微动脉瘤，破裂导致壳核（基底节区）出血。',
      traps: [[3, '基底动脉旁正中支破裂导致脑桥出血，比壳核出血少得多。'], [[0, 2], '皮质支破裂多见于脑叶出血（淀粉样血管病、血管畸形），不是高血压出血最常见的血管。']],
      key: '豆纹动脉 → 壳核出血（高血压脑出血最常见部位）；常累及内囊 → 三偏',
      ref: ['第九章第五节 脑出血', 185], dh: 244,
      v: { q: '高血压性脑出血最常见的部位是', o: ['壳核（基底节区）', '丘脑', '脑叶', '脑桥', '小脑'], a: 0, why: '壳核出血最常见，常向内侧累及内囊。' },
      draw: function (g) {
        var cor = G(g, 1);
        S('path', { d: 'M110,14 C46,14 8,60 8,112 C8,160 40,196 82,204 L110,206 L138,204 C180,196 212,160 212,112 C212,60 174,14 110,14 Z', fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, cor);
        H.path(cor, 'M110,14 L110,96', { stroke: 'var(--edge)', sw: 1.6 });
        [-1, 1].forEach(function (k) {
          S('path', { d: 'M' + (110 + k * 6) + ',78 C' + (110 + k * 26) + ',76 ' + (110 + k * 30) + ',96 ' + (110 + k * 12) + ',108 Z', fill: 'var(--csf)', stroke: 'var(--csf-edge)' }, cor);
          S('ellipse', { cx: 110 + k * 52, cy: 128, rx: 17, ry: 30, fill: 'var(--gm)', opacity: .8 }, cor);
          H.path(cor, 'M' + (110 + k * 22) + ',104 L' + (110 + k * 34) + ',160', { stroke: 'var(--wm)', sw: 6 });
        });
        lbl(cor, 162, 128, '壳核', 11, 'var(--ink)', 'middle', 600);
        lbl(cor, 136, 186, '内囊', 11, MUT, 'start', 600);
        var art = G(g, 1);
        H.path(art, 'M110,222 L110,204 C96,200 80,198 30,196', { stroke: MOT, sw: 4 });
        lbl(art, 26, 214, '大脑中动脉', 12, MOT);
        var lsa = [];
        [52, 62, 72].forEach(function (x) { lsa.push(H.path(art, 'M' + x + ',197 L' + x + ',176 C' + x + ',160 ' + (x + 4) + ',148 ' + (x + 6) + ',140', { stroke: MOT, sw: 2 })); });
        var bl = S('ellipse', { cx: 58, cy: 132, rx: 2, ry: 2, fill: LES, opacity: .85 }, g);
        var lb = G(g);
        H.path(lb, 'M66,170 L118,236', { stroke: MOT, sw: 1 }); lbl(lb, 120, 240, '豆纹动脉：近直角分出、承受高压', 12, MOT);
        var rt = G(g);
        note(rt, 228, 30, '壳核出血（最常见，约占 60%）', 192, 13, LES);
        note(rt, 228, 70, '向内侧破坏内囊 → 对侧偏瘫、偏身感觉障碍、偏盲', 192, 12.5);
        note(rt, 228, 132, '其他部位：丘脑、脑叶、脑桥、小脑', 192, 12, MUT);
        return { tick: function (t) { var e = Sh.ease(Math.min(1, t / 1400)); bl.setAttribute('rx', (2 + 15 * e).toFixed(1)); bl.setAttribute('ry', (2 + 22 * e).toFixed(1)); if (t > 900 && !lb.__on) { lb.__on = 1; Sh.fade(lb, 1, 400); } if (t > 1400 && !rt.__on) { rt.__on = 1; Sh.fade(rt, 1, 400); } } };
      }
    },
    {
      id: 't1mri', name: 'MRI 读片：基底节高信号', short: 'MRI 读片', group: '脑血管病', kind: 'recall', src: '2025-12 临床读片题回忆 · 选项按考点补全',
      q: '一张头颅 MRI：脑室和脑池内的脑脊液呈低信号，右侧基底节区见类圆形高信号灶。最可能是',
      o: ['急性期脑梗死', '亚急性期脑出血', '陈旧性梗死软化灶', '脑水肿', '正常基底节'], a: 1, tm: [0],
      why: '脑脊液呈低信号说明是 T1 加权像；T1 上的高信号灶首先想到亚急性期出血（正铁血红蛋白）。',
      traps: [[0, '急性梗死在 T1 呈低或等信号，DWI 高信号。'], [2, '软化灶 T1 低、T2 高，与脑脊液信号相近。']],
      key: '先认序列：脑脊液黑 = T1，白 = T2；T1 上发亮的病灶先想亚急性出血',
      ref: ['第五章 神经影像学检查', 124], dh: 236,
      v: { q: '急性期脑出血在头颅 CT 上表现为', o: ['高密度影', '低密度影', '等密度影', '混杂密度影', 'CT 上不能显示'], a: 0, why: '急性出血在 CT 上呈高密度，CT 是首选检查。' },
      draw: function (g) {
        var a = G(g, 1), b = G(g, 1);
        var s1 = H.slice(a, 96, 96, 62, 't1'), s2 = H.slice(b, 312, 96, 62, 't2');
        var p1 = s1.at(-.36, .08), p2 = s2.at(-.36, .08);
        var l1 = G(g); S('ellipse', { cx: p1[0], cy: p1[1], rx: 12, ry: 15, fill: '#f6f6f6' }, l1);
        var l2 = G(g); S('ellipse', { cx: p2[0], cy: p2[1], rx: 12, ry: 15, fill: '#d9d9d9' }, l2); S('ellipse', { cx: p2[0], cy: p2[1], rx: 12, ry: 15, fill: 'none', stroke: '#2a2a2a', 'stroke-width': 3 }, l2);
        lbl(a, 96, 190, 'T1：脑脊液黑', 13, BLUE, 'middle'); lbl(b, 312, 190, 'T2：脑脊液白', 13, PUR, 'middle');
        var nt = G(g);
        note(nt, 4, 214, '出血：急性期 T1 等、T2 低；亚急性期 T1 高；慢性期含铁血黄素 T2 低。梗死：T1 低、T2 高、DWI 高', 416, 12, MUT);
        var lb = G(g); lbl(lb, p1[0], p1[1] - 22, '亚急性出血', 12, '#ff8b98', 'middle').setAttribute('style', 'fill:#ff8b98;paint-order:stroke;stroke:#0a0e1c;stroke-width:4px');
        return { els: [l1, lb, l2, nt], gap: 450 };
      }
    },
    {
      id: 'wall', name: 'Wallenberg 综合征的表现', short: 'Wallenberg', group: '脑血管病', kind: 'adapt', src: '2025-12 高频必考 · 按考点改写', neg: true,
      q: '延髓背外侧综合征（Wallenberg 综合征）不会出现的表现是',
      o: ['眩晕、恶心、眼球震颤', '病灶侧 Horner 征', '同侧面部、对侧躯体痛温觉减退', '病灶侧小脑性共济失调', '病灶对侧中枢性偏瘫'], a: 4, tm: [2],
      why: '锥体束走在延髓腹侧（锥体），背外侧病灶不累及 → 没有偏瘫，这是和延髓内侧综合征的关键区别。',
      traps: [[[0, 1, 2, 3], '前庭核、下行交感纤维、三叉神经脊束核和脊髓丘脑束、绳状体受损，都会出现。'], ['!', '对侧偏瘫 + 病灶侧舌肌瘫痪 → 延髓内侧综合征（Dejerine）。']],
      key: '背外侧五大件：眩晕眼震、吞咽困难声嘶、Horner、交叉性感觉障碍、同侧共济失调 —— 没有偏瘫',
      ref: ['第二章第一节 中枢神经（脑干）', 13], dh: 256,
      v: { q: '延髓背外侧综合征最常见的闭塞血管是', o: ['椎动脉或小脑后下动脉', '基底动脉', '小脑上动脉', '大脑后动脉', '脊髓前动脉'], a: 0, why: '多为椎动脉或小脑后下动脉闭塞。' },
      draw: function (g) {
        var md = G(g, 1);
        S('path', { d: 'M110,30 C150,30 186,44 196,82 C206,120 196,164 168,186 C150,200 128,204 110,204 C92,204 70,200 52,186 C24,164 14,120 24,82 C34,44 70,30 110,30 Z', fill: 'var(--tis)', stroke: 'var(--edge)', 'stroke-width': 1.6 }, md);
        S('path', { d: 'M78,32 Q110,58 142,32', fill: 'var(--csf)', stroke: 'var(--csf-edge)' }, md);
        [-1, 1].forEach(function (k) { S('ellipse', { cx: 110 + k * 24, cy: 184, rx: 20, ry: 14, fill: 'color-mix(in srgb,var(--mot) 28%,var(--tis))', stroke: 'var(--edge)' }, md); S('ellipse', { cx: 110 + k * 52, cy: 150, rx: 14, ry: 18, fill: 'var(--gm)', opacity: .6 }, md); });
        lbl(md, 110, 222, '锥体（皮质脊髓束）', 11.5, OK, 'middle');
        lbl(md, 10, 26, '右', 11, MUT); lbl(md, 210, 26, '左', 11, MUT, 'end');
        var les = G(g);
        S('path', { d: 'M24,82 C34,50 56,40 70,44 L84,96 L72,150 L44,170 C26,152 16,118 24,82 Z', class: 'les' }, les);
        var items = [[56, 62, '前庭神经核', '眩晕、恶心呕吐、眼震'], [40, 92, '三叉神经脊束核', '同侧面部痛温觉↓'], [44, 130, '脊髓丘脑束', '对侧躯体痛温觉↓'], [70, 112, '疑核', '吞咽困难、声嘶、咽反射↓'], [62, 150, '下行交感纤维', '同侧 Horner 征'], [72, 74, '绳状体', '同侧小脑性共济失调']], els = [les];
        items.forEach(function (it, i) {
          var gg = G(g), y = 10 + i * 38, c = 'var(--lesion)';
          num(gg, it[0], it[1], i + 1, c);
          num(gg, 232, y + 8, i + 1, c);
          lbl(gg, 246, y + 6, it[2], 12, 'var(--ink)');
          lbl(gg, 246, y + 22, it[3], 11.5, MUT, 'start', 600);
          els.push(gg);
        });
        var ok = G(g); note(ok, 232, 246, '锥体在腹侧，不受累 → 无偏瘫', 190, 12.5, OK); els.push(ok);
        return { els: els, gap: 300 };
      }
    },
    /* ---------------- 头痛 ---------------- */
    {
      id: 'migdrug', name: '轻度偏头痛急性期用药', short: '偏头痛用药', group: '头痛', kind: 'recall', src: '2025-12 临床回忆 · 商品名坑题',
      q: '轻度偏头痛急性发作，首选的药物是',
      o: ['散利痛（复方对乙酰氨基酚）', '舒马普坦', '麦角胺咖啡因', '氟桂利嗪', '普萘洛尔'], a: 0, tm: [1],
      why: '轻中度发作首选对乙酰氨基酚或 NSAID（如布洛芬）；散利痛是对乙酰氨基酚复方。',
      traps: [[1, '舒马普坦是曲普坦类，属特异性药物，用于中重度发作或 NSAID 无效者。'], [[3, 4], '氟桂利嗪、普萘洛尔是预防性用药，不用于急性发作。'], [2, '麦角胺类也是特异性药物，副作用多，不作为轻度发作首选。']],
      key: '轻中度用 NSAID / 对乙酰氨基酚，中重度用曲普坦；普萘洛尔、氟桂利嗪是预防药',
      ref: ['第八章第一节 偏头痛', 159], dh: 236,
      v: { q: '偏头痛急性发作的特异性治疗药物是', o: ['曲普坦类（舒马普坦）', '阿昔洛韦', '普萘洛尔', '氟桂利嗪', '甲钴胺'], a: 0, why: '曲普坦类是 5-HT1B/1D 受体激动剂，属特异性药物。' },
      draw: function (g) {
        var rows = H.ladder(g, 4, 4, 414, [['轻–中度', '首选对乙酰氨基酚或 NSAID（布洛芬、散利痛）'], ['中–重度', 'NSAID 无效或发作重：曲普坦（舒马普坦）、CGRP 受体拮抗剂'], ['急性期少用', '麦角胺类：特异性药物，副作用多']], 0, { rh: 46, nw: 92, colors: ['#cfe9d8', '#f1d9b0', '#e7d3d3'], ncolor: ['#1c2326', '#1c2326', '#1c2326'] });
        var pv = G(g);
        H.rr(pv, 4, 160, 414, 70, { fill: 'color-mix(in srgb,var(--cn) 8%,var(--pan))', stroke: PUR, sw: 1.6, rx: 10, dash: '5 3' });
        lbl(pv, 16, 182, '预防（发作频繁时才用，不止痛）', 13, PUR);
        note(pv, 16, 206, '普萘洛尔、氟桂利嗪、托吡酯、丙戊酸、阿米替林', 396, 12.5);
        return { els: rows.concat([pv]) };
      }
    },
    {
      id: 'retinal', name: '单眼视觉先兆的偏头痛', short: '偏头痛分型', group: '头痛', kind: 'recall', src: '2025-12 仁济回忆 · 题干按考点改写',
      q: '青年女性反复出现单眼闪光、暗点、视物模糊，持续约 20 分钟后出现偏侧搏动性头痛。最可能的偏头痛类型是',
      o: ['典型先兆偏头痛', '视网膜性偏头痛', '脑干先兆偏头痛', '偏瘫型偏头痛', '无先兆偏头痛'], a: 1, tm: [0],
      why: '视网膜性偏头痛：反复发作、完全可逆的单眼视觉障碍（闪光、暗点或黑矇），伴偏头痛。',
      traps: [[0, '典型先兆是双眼同向视野的闪光暗点、锯齿线，遮住一只眼仍然存在。'], [2, '脑干先兆：构音障碍、眩晕、耳鸣、复视、共济失调。'], [3, '偏瘫型：先兆中有可逆的肢体无力。']],
      key: '单眼 → 视网膜性；双眼同侧视野 → 典型先兆（皮质来源）',
      ref: ['第八章第一节 偏头痛', 158], dh: 230,
      v: { q: '有先兆偏头痛最常见的先兆是', o: ['视觉先兆', '感觉先兆', '言语先兆', '运动先兆', '脑干先兆'], a: 0, why: '视觉先兆最常见，如闪光、暗点、锯齿形线条。' },
      draw: function (g) {
        function field(gg, cx, cy, kind) {
          S('circle', { cx: cx, cy: cy, r: 34, fill: '#eef3f5', stroke: MUT, 'stroke-width': 1.2 }, gg);
          H.path(gg, 'M' + (cx - 34) + ',' + cy + ' L' + (cx + 34) + ',' + cy + ' M' + cx + ',' + (cy - 34) + ' L' + cx + ',' + (cy + 34), { stroke: '#9aa7ad', sw: .6 });
          if (kind === 'blot') S('circle', { cx: cx + 4, cy: cy - 2, r: 17, fill: '#1c1c1c', opacity: .85 }, gg);
          if (kind === 'zig') { var d = 'M' + (cx + 8) + ',' + (cy - 26); for (var i = 0; i < 8; i++) d += ' L' + (cx + 8 + (i % 2 ? 12 : 4)) + ',' + (cy - 20 + i * 6); H.path(gg, d, { stroke: '#d4442e', sw: 2.2 }); S('path', { d: 'M' + (cx + 12) + ',' + (cy - 20) + ' A20,20 0 0 1 ' + (cx + 12) + ',' + (cy + 20) + ' Z', fill: '#1c1c1c', opacity: .55 }, gg); }
        }
        var c1 = G(g); H.card(c1, 2, 2, 204, 224, '视网膜性：只有一只眼', OK, { center: true, hi: true, size: 13 });
        field(c1, 62, 84, 'blot'); field(c1, 146, 84, '');
        lbl(c1, 62, 136, '左眼', 11.5, MUT, 'middle', 600); lbl(c1, 146, 136, '右眼', 11.5, MUT, 'middle', 600);
        note(c1, 104, 166, '单眼闪光、暗点或黑矇，完全可逆', 186, 12.5, OK, 'middle');
        var c2 = G(g); H.card(c2, 216, 2, 204, 224, '典型先兆：双眼同侧视野', BLUE, { center: true, size: 13 });
        field(c2, 276, 84, 'zig'); field(c2, 360, 84, 'zig');
        lbl(c2, 276, 136, '左眼', 11.5, MUT, 'middle', 600); lbl(c2, 360, 136, '右眼', 11.5, MUT, 'middle', 600);
        note(c2, 318, 166, '锯齿形闪光暗点，遮住一只眼仍在（皮质来源）', 186, 12.5, BLUE, 'middle');
        return { els: [c1, c2], gap: 600 };
      }
    },
    /* ---------------- 运动障碍 ---------------- */
    {
      id: 'cog', name: '搓丸样动作者的肌张力', short: '肌张力类型', group: '运动障碍性疾病', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '帕金森病患者静止时有“搓丸样”动作，被动活动其肘关节时，肌张力增高最符合',
      o: ['折刀样强直', '齿轮样强直', '铅管样强直', '肌张力减低', '去皮质强直'], a: 1, tm: [2],
      why: '锥体外系强直伴震颤时，均匀的阻力中出现断续停顿，如转动齿轮，即齿轮样强直。',
      traps: [[2, '铅管样同为锥体外系强直，但不伴震颤，阻力始终均匀。'], [0, '折刀样见于锥体束损害：开始阻力大，到一定程度突然消失。'], [3, '肌张力减低见于小脑病变、下运动神经元病变。']],
      key: '锥体外系强直：不伴震颤 = 铅管样，伴震颤 = 齿轮样；锥体束痉挛 = 折刀样',
      ref: ['第十六章第一节 帕金森病', 285], dh: 236,
      v: { q: '折刀样肌张力增高见于', o: ['锥体束（上运动神经元）损害', '黑质病变', '小脑病变', '周围神经病变', '肌肉病变'], a: 0, why: '上运动神经元瘫痪：上肢屈肌、下肢伸肌张力增高，呈折刀现象。' },
      draw: function (g) {
        var defs = [['折刀样', '锥体束', MOT, function (u) { return u < .5 ? .25 + 1.3 * u : .14; }], ['铅管样', '锥体外系，无震颤', BLUE, function () { return .68; }], ['齿轮样', '锥体外系 + 震颤', OK, function (u) { return .66 + .14 * (((u * 7) % 1) < .45 ? 1 : -1) * (u > .04 && u < .97 ? 1 : 0); }]];
        var lines = [], els = [];
        defs.forEach(function (d, i) {
          var gg = G(g), x = i * 142, hi = i === 2;
          H.card(gg, x + 1, 1, 136, 226, d[0], d[2], { center: true, hi: hi, size: 14 });
          lbl(gg, x + 69, 42, d[1], 11.5, MUT, 'middle', 600);
          H.path(gg, 'M' + (x + 16) + ',62 L' + (x + 16) + ',170 L' + (x + 128) + ',170', { stroke: MUT, sw: 1.2 });
          lbl(gg, x + 20, 74, '阻力', 10.5, MUT, 'start', 600);
          lbl(gg, x + 126, 186, '被动活动 →', 10.5, MUT, 'end', 600);
          lines.push(H.plot(gg, x + 18, 70, 106, 96, d[3], { color: d[2], sw: 2.6 }));
          note(gg, x + 69, 208, ['开始阻力大，突然消失', '阻力均匀一致', '均匀阻力中断续停顿'][i], 124, 11.5, d[2], 'middle');
          els.push(gg);
        });
        var seq = H.seq(els, 500);
        return { tick: function (t) { seq(t); lines.forEach(function (l, i) { if (t > i * 500) H.draw(l, t, i * 500, 900); else l.setAttribute('stroke-dasharray', '0 1000'); }); } };
      }
    },
    {
      id: 'pddx', name: '帕金森病的诊断依据', short: 'PD 诊断', group: '运动障碍性疾病', kind: 'recall', src: '2025-12 仁济回忆',
      q: '帕金森病的诊断主要依靠',
      o: ['头颅 CT', '头颅 MRI', 'PET', '病史和临床体征', '脑脊液检查'], a: 3, tm: [2],
      why: '诊断以病史和体征为主：必备运动迟缓，加静止性震颤或肌强直至少一项；对多巴胺能药物反应好支持诊断。常规 CT、MRI 无特征性改变。',
      traps: [[2, 'PET 或 DAT 显像可辅助诊断，但不是“主要依靠”（原帖回忆者误选了 PET）。'], [[0, 1], 'CT、MRI 主要用于排除继发性帕金森综合征。']],
      key: 'PD 是临床诊断：运动迟缓（必备）+ 静止性震颤或肌强直；左旋多巴显效支持诊断',
      ref: ['第十六章第一节 帕金森病', 286], dh: 236,
      v: { q: '诊断帕金森综合征的必备条件是', o: ['静止性震颤', '运动迟缓', '肌强直', '姿势平衡障碍', '嗅觉减退'], a: 1, why: '必备运动迟缓，再加静止性震颤或肌强直至少一项。' },
      draw: function (g) {
        var b1 = G(g); box(b1, 4, 4, 196, 42, '必备：运动迟缓', { stroke: OK, color: OK, size: 14 });
        var b2 = G(g); lbl(b2, 102, 64, '＋ 至少一项', 12.5, MUT, 'middle'); box(b2, 4, 72, 94, 38, '静止性震颤', { size: 12.5 }); box(b2, 106, 72, 94, 38, '肌强直', { size: 12.5 });
        var b3 = G(g); H.arrow(b3, 102, 112, 102, 126, { stroke: MUT }); box(b3, 4, 130, 196, 36, '= 帕金森综合征', { size: 13 });
        var b4 = G(g); H.arrow(b4, 102, 168, 102, 182, { stroke: MUT }); box(b4, 4, 186, 196, 44, '符合支持标准、无排除标准 → 帕金森病', { size: 12, stroke: BLUE });
        var r1 = G(g); box(r1, 214, 4, 206, 70, '支持：多巴胺能药物显著有效、左旋多巴诱导的异动症、单个肢体静止性震颤等', { size: 12 });
        var r2 = G(g); box(r2, 214, 84, 206, 70, '绝对排除：明确的小脑性共济失调、向下垂直性核上性凝视麻痹等', { size: 12 });
        var r3 = G(g); box(r3, 214, 164, 206, 66, 'CT、MRI 多正常，用于排除继发性；PET 仅辅助', { size: 12, stroke: RED, dash: '5 3' });
        return { els: [b1, b2, b3, b4, r1, r2, r3], gap: 320 };
      }
    },
    {
      id: 'chorea', name: '舞蹈样动作伴家族史', short: '舞蹈病', group: '运动障碍性疾病', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '患者 40 岁，出现舞蹈样不自主运动和进行性智能减退，其父亲也患有同样的疾病。最可能的诊断是',
      o: ['小舞蹈病', '亨廷顿病', '肝豆状核变性', '帕金森病', '迟发性运动障碍'], a: 1, tm: [0],
      why: '中年起病 + 舞蹈样动作 + 进行性痴呆 + 常染色体显性家族史 → 亨廷顿病（CAG 重复扩增）。',
      traps: [[0, '小舞蹈病见于儿童少年，与 A 组 β 溶血性链球菌感染（风湿热）有关，无家族遗传。'], [2, 'Wilson 病是常染色体隐性，青少年起病，伴肝损害和 K-F 环。'], [4, '迟发性运动障碍：长期服抗精神病药后出现，口面部不自主运动多见。']],
      key: '舞蹈病看年龄和家族史：儿童 + 链球菌 → 小舞蹈病；中年 + 父母患病 + 痴呆 → 亨廷顿病',
      ref: ['第十六章第五节 亨廷顿病', 298], dh: 252,
      v: { q: '小舞蹈病的病因是', o: ['A 组 β 溶血性链球菌感染', '铜代谢障碍', 'CAG 重复扩增', '黑质多巴胺能神经元变性', '长期服用抗精神病药'], a: 0, why: '小舞蹈病是风湿热在神经系统的表现。' },
      draw: function (g) {
        var pd = G(g, 1);
        S('rect', { x: 30, y: 14, width: 22, height: 22, fill: 'var(--ink)' }, pd); S('circle', { cx: 112, cy: 25, r: 11, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, pd);
        H.path(pd, 'M52,25 L101,25 M76,25 L76,48 M36,48 L136,48 M36,48 L36,62 M76,48 L76,62 M116,48 L116,62', { stroke: 'var(--ink)', sw: 2 });
        S('rect', { x: 25, y: 62, width: 22, height: 22, fill: LES }, pd); S('circle', { cx: 76, cy: 73, r: 11, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, pd); S('rect', { x: 105, y: 62, width: 22, height: 22, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, pd);
        H.arrow(pd, 14, 98, 26, 86, { stroke: LES, sw: 2 });
        lbl(pd, 12, 110, '患者', 11, LES, 'start');
        lbl(pd, 41, 50, '父', 10.5, MUT, 'middle', 600);
        var tx = G(g);
        note(tx, 160, 22, '常染色体显性：父亲患病，子女各有 50% 风险；4 号染色体 CAG 重复扩增，代代起病提前（遗传早现）', 258, 12.5);
        var cols = H.cols(g, 0, 126, 422, 124, [
          { t: '小舞蹈病', c: BLUE, lines: ['儿童少年', 'A 组 β 溶血性链球菌（风湿热）', '舞蹈 + 肌张力低'] },
          { t: '亨廷顿病', c: LES, lines: ['中年', '常染色体显性', '舞蹈 + 进行性痴呆 + 精神症状'] },
          { t: '肝豆状核变性', c: ORG, lines: ['青少年', '常染色体隐性', '震颤、强直 + 肝损害 + K-F 环'] }
        ], 1, { size: 11.5, lh: 14 });
        return { els: [tx].concat(cols), gap: 380 };
      }
    },
    /* ---------------- 癫痫 ---------------- */
    {
      id: 'absence', name: '儿童失神发作的用药', short: '失神发作', group: '癫痫', kind: 'recall', src: '2025-12 仁济多道回忆 · 选项按考点补全',
      q: '8 岁儿童上课时频繁出现突然动作中断、两眼凝视，持续数秒即恢复，事后不能回忆，脑电图见 3 Hz 棘-慢复合波。首选药物是',
      o: ['卡马西平', '苯妥英钠', '丙戊酸钠（或乙琥胺）', '苯巴比妥', '加巴喷丁'], a: 2, tm: [0],
      why: '典型失神发作首选丙戊酸、乙琥胺；教材表 17-5：卡马西平、苯巴比妥、苯妥英钠、加巴喷丁可加重失神发作。',
      traps: [[0, '卡马西平是部分性（局灶性）发作首选，但会加重失神和肌阵挛发作。'], [[1, 3, 4], '苯妥英钠、苯巴比妥、加巴喷丁同样可能加重失神发作。']],
      key: '失神：3 Hz 棘-慢复合波 → 丙戊酸、乙琥胺；不要选卡马西平',
      ref: ['第十七章第四节 癫痫的治疗', 314], dh: 236,
      v: { q: '部分性（局灶性）发作的首选药物之一是', o: ['卡马西平', '乙琥胺', '苯妥英钠静推', '地西泮', '氯硝西泮'], a: 0, why: '局灶性发作首选卡马西平或奥卡西平、左乙拉西坦等。' },
      draw: function (g) {
        var eg = G(g, 1);
        H.rr(eg, 2, 2, 418, 96, { fill: 'var(--pan2)', rx: 10 });
        var d = 'M12,50', x = 12;
        for (; x < 104; x += 6) d += ' L' + (x + 3) + ',' + (50 + Math.sin(x * 1.7) * 4).toFixed(1) + ' L' + (x + 6) + ',' + (50 - Math.cos(x * 1.3) * 3).toFixed(1);
        for (var k = 0; k < 8; k++) { var x0 = 108 + k * 34; d += ' L' + (x0 + 4) + ',14 L' + (x0 + 8) + ',62 C' + (x0 + 14) + ',90 ' + (x0 + 28) + ',90 ' + (x0 + 32) + ',52'; }
        for (x = 380; x < 412; x += 6) d += ' L' + (x + 3) + ',' + (50 + Math.sin(x) * 4).toFixed(1) + ' L' + (x + 6) + ',50';
        var tr = H.path(eg, d, { stroke: BLUE, sw: 2 });
        lbl(eg, 244, 108, '3 Hz 棘-慢复合波（每秒约 3 个）', 12.5, BLUE, 'middle');
        var tb = G(g);
        var rows = [['典型失神', '丙戊酸、乙琥胺', OK], ['局灶性发作', '卡马西平、奥卡西平、左乙拉西坦', BLUE], ['全面强直-阵挛', '丙戊酸', BLUE]];
        rows.forEach(function (r, i) { var y = 130 + i * 30; H.rr(tb, 2, y - 18, 418, 26, { fill: i === 0 ? 'var(--okbg)' : 'var(--pan2)', stroke: i === 0 ? OK : 'var(--line)', rx: 7 }); lbl(tb, 14, y, r[0], 12.5, r[2]); lbl(tb, 130, y, r[1], 12.5, 'var(--ink)', 'start', 600); });
        var wr = G(g); note(wr, 4, 228, '卡马西平、苯巴比妥、苯妥英钠、加巴喷丁可加重失神发作', 416, 12.5, RED);
        return { tick: function (t) { H.draw(tr, t, 0, 1400); if (t > 1200 && !tb.__on) { tb.__on = 1; Sh.fade(tb, 1, 400); } if (t > 1700 && !wr.__on) { wr.__on = 1; Sh.fade(wr, 1, 400); } } };
      }
    },
    {
      id: 'cps', name: '意识障碍伴自动症的病灶', short: '自动症', group: '癫痫', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '患者发作时意识模糊、两眼发直，伴咂嘴、吞咽、摸索衣物等动作，持续 1～2 分钟，事后不能回忆。病灶最常见于',
      o: ['额叶', '颞叶', '顶叶', '枕叶', '小脑'], a: 1, tm: [0],
      why: '伴意识障碍的局灶性发作（复杂部分性发作）+ 自动症，最常起源于颞叶，尤其海马、杏仁核。',
      traps: [[0, '额叶发作多在夜间、短暂，动作幅度大，发作后很快恢复。'], [2, '顶叶发作以感觉症状为主（麻木、针刺感）。'], [3, '枕叶发作以视觉症状为主（闪光、暗点）。']],
      key: '意识障碍 + 自动症（咂嘴、摸索）→ 颞叶；首选卡马西平、奥卡西平、左乙拉西坦',
      ref: ['第十七章第二节 癫痫的临床表现', 307], dh: 240,
      v: { q: '单纯部分性运动性发作沿大脑皮质运动区逐渐扩展（如从手指→腕→肘→肩），称为', o: ['Jackson 发作', '失神发作', '自动症', 'Todd 麻痹', '肌阵挛发作'], a: 0, why: 'Jackson 发作：异常放电沿运动皮质扩散。' },
      draw: function (g) {
        var br = G(g, 1);
        var B = H.brain(br, 0, 22, .74, { hl: { temporal: LES } });
        var hp = B.at(168, 156);
        var lb = [['额叶', 70, 70, '夜间、短暂、动作大'], ['顶叶', 205, 50, '麻木、针刺感'], ['枕叶', 268, 106, '闪光、暗点'], ['颞叶', 150, 158, '意识障碍 + 自动症']], els = [];
        lb.forEach(function (l, i) {
          var gg = G(g), p = B.at(l[1], l[2]), hi = i === 3;
          lbl(gg, p[0], p[1], l[0], 13, hi ? LES : 'var(--ink)', 'middle');
          lbl(gg, p[0], p[1] + 15, l[3], 11, hi ? LES : MUT, 'middle', 600);
          els.push(gg);
        });
        var rt = G(g);
        S('ellipse', { cx: hp[0] + 6, cy: hp[1] - 22, rx: 16, ry: 7, fill: 'none', stroke: LES, 'stroke-width': 2, 'stroke-dasharray': '3 2' }, rt);
        note(rt, 254, 182, '海马、杏仁核起源最常见', 168, 12, LES);
        note(rt, 254, 212, '首选：卡马西平、奥卡西平、左乙拉西坦', 168, 12, OK);
        els.push(rt);
        return { els: els, gap: 360 };
      }
    },
    {
      id: 'se', name: '癫痫持续状态的首选药', short: '持续状态', group: '癫痫', kind: 'recall', src: '2025-12 仁济回忆 · 选项按考点补全',
      q: '癫痫持续状态急诊处理，首选的药物是',
      o: ['地西泮静脉注射', '苯巴比妥肌内注射', '卡马西平口服', '丙戊酸钠口服', '甘露醇静滴'], a: 0, tm: [1],
      why: '初始治疗首选静脉苯二氮䓬类（地西泮或劳拉西泮）；强直-阵挛发作持续 5 分钟就应启动。',
      traps: [[1, '肌内注射苯巴比妥起效慢；苯巴比妥静脉给药属第二阶段药物。'], [[2, 3], '口服药不能迅速终止发作。'], [4, '甘露醇用于脑水肿，不能终止抽搐。']],
      key: '三阶段：苯二氮䓬类静推 → 丙戊酸、左乙拉西坦、苯巴比妥静脉 → 麻醉药（咪达唑仑、丙泊酚）',
      ref: ['第十七章第五节 癫痫持续状态', 318], dh: 248,
      v: { q: '按 2015 年国际抗癫痫联盟定义，强直-阵挛发作持续多久就应启动持续状态的治疗', o: ['1 分钟', '5 分钟', '15 分钟', '30 分钟', '60 分钟'], a: 1, why: '强直-阵挛性 SE：t1 = 5 分钟（开始治疗），t2 = 30 分钟（可致长期损害）。' },
      draw: function (g) {
        var st = [['发作 ≥5 分钟', '保持呼吸道通畅、吸氧、监护，同时查病因', MUT], ['① 初始治疗', '苯二氮䓬类：地西泮或劳拉西泮静脉注射（院外可用咪达唑仑鼻腔或口腔黏膜给药）', OK], ['② 第二阶段', '仍未终止：丙戊酸、左乙拉西坦、苯巴比妥、（磷）苯妥英静脉', BLUE], ['③ 难治性', '再无效：全身麻醉药静脉（咪达唑仑、丙泊酚）', PUR]], els = [];
        st.forEach(function (s, i) {
          var gg = G(g), y = 4 + i * 62, hi = i === 1;
          H.rr(gg, 4, y, 414, 52, { fill: hi ? 'var(--okbg)' : 'var(--pan2)', stroke: hi ? OK : 'var(--line)', sw: hi ? 2.2 : 1.2, rx: 9 });
          lbl(gg, 16, y + 22, s[0], 13.5, s[2]);
          note(gg, 120, y + 20, s[1], 290, 12);
          if (i < 3) H.arrow(gg, 60, y + 52, 60, y + 62, { stroke: MUT });
          els.push(gg);
        });
        return { els: els, gap: 420 };
      }
    },
    /* ---------------- 脱髓鞘与神经肌肉 ---------------- */
    {
      id: 'mspath', name: '多发性硬化的病理', short: 'MS 病理', group: '脱髓鞘与神经肌肉', kind: 'recall', src: '2025-12 仁济回忆', neg: true,
      q: '关于多发性硬化的病理特点，不正确的是',
      o: ['病变以白质为主', '存在多发性脱髓鞘斑块', '小静脉周围炎性细胞浸润', '髓鞘崩解脱失', '以轴突坏死为主'], a: 4, tm: [3],
      why: '教材：急性期髓鞘崩解和脱失，轴突相对完好；轴突损伤是慢性期、进展期才明显的改变。',
      traps: [[[0, 1, 2, 3], '白质多发脱髓鞘斑块、静脉周围炎性细胞浸润（袖套）、髓鞘崩解，都是 MS 的病理特点。']],
      key: '髓鞘没了、轴突还在 → 传导减慢、可缓解复发；斑块多在侧脑室旁白质、视神经、脊髓',
      ref: ['第十五章第一节 多发性硬化', 268], dh: 236,
      v: { q: '多发性硬化最常见的临床类型是', o: ['复发缓解型', '继发进展型', '原发进展型', '进展复发型', '良性型'], a: 0, why: '80%～85% 的患者最初为复发缓解型（p269）。' },
      draw: function (g) {
        var rows = [['正常', '髓鞘节段完整', BLUE], ['MS', '髓鞘脱失，轴突相对保留', OK], ['轴突变性', '轴突断裂（不是 MS 的主要病理）', RED]];
        var my = [], els = [];
        rows.forEach(function (r, i) {
          var gg = G(g), y = 30 + i * 74;
          lbl(gg, 4, y - 14, r[0] + '：' + r[1], 13, r[2]);
          if (i === 2) { H.path(gg, 'M10,' + y + ' L190,' + y + ' M214,' + y + ' L410,' + y, { stroke: 'var(--org)', sw: 3 }); H.path(gg, 'M196,' + (y - 8) + ' L208,' + (y + 8), { stroke: RED, sw: 2.2 }); }
          else H.path(gg, 'M10,' + y + ' L410,' + y, { stroke: 'var(--org)', sw: 3 });
          for (var k = 0; k < 7; k++) {
            var x = 18 + k * 56, m = S('rect', { x: x, y: y - 9, width: 46, height: 18, rx: 9, fill: 'color-mix(in srgb,var(--stt) 35%,var(--pan))', stroke: BLUE, 'stroke-width': 1.2, opacity: i === 2 && k > 3 ? .35 : 1 }, gg);
            if (i === 1 && k >= 2 && k <= 5) my.push(m);
          }
          if (i === 1) { [140, 220, 300].forEach(function (x) { S('circle', { cx: x, cy: y + 18, r: 4, fill: PUR, opacity: .8 }, gg); }); lbl(gg, 410, y + 28, '炎性细胞', 11, PUR, 'end', 600); }
          els.push(gg);
        });
        var seq = H.seq(els, 500);
        return { tick: function (t) { seq(t); var e = Sh.ease(Math.min(1, Math.max(0, (t - 900) / 1200))); my.forEach(function (m) { m.setAttribute('opacity', (1 - .85 * e).toFixed(2)); }); } };
      }
    },
    {
      id: 'mg', name: '重症肌无力的首发症状', short: 'MG 首发', group: '脱髓鞘与神经肌肉', kind: 'recall', src: '2025-12 临床 A1 回忆 · 选项按考点补全',
      q: '重症肌无力最常见的首发症状是',
      o: ['四肢近端无力', '眼外肌无力（上睑下垂、复视）', '吞咽困难、饮水呛咳', '呼吸困难', '咀嚼无力'], a: 1, tm: [0],
      why: '教材：首发症状常为一侧或双侧眼外肌麻痹，出现上睑下垂、复视；症状晨轻暮重，疲劳后加重。',
      traps: [[0, '四肢受累以近端为重，见于全身型，但不是最常见的首发表现。'], [3, '呼吸肌受累是肌无力危象，最危险，是主要死因。'], [[2, 4], '口咽肌受累：咀嚼无力、吞咽困难，口咽肌无力易诱发危象。']],
      key: 'MG 首发看眼：上睑下垂、复视，晨轻暮重；新斯的明试验阳性；病变在突触后膜 AChR',
      ref: ['第二十一章第一节 重症肌无力', 358], dh: 236,
      v: { q: '重症肌无力的病变部位是', o: ['神经-肌肉接头突触后膜乙酰胆碱受体', '突触前膜钙通道', '脊髓前角', '周围神经髓鞘', '肌纤维膜'], a: 0, why: '自身抗体攻击突触后膜 AChR。突触前膜钙通道受累是 Lambert-Eaton 综合征。' },
      draw: function (g) {
        var fc = G(g, 1);
        var cp = 'mgc' + Math.random().toString(36).slice(2, 7), cl = S('clipPath', { id: cp }, fc); S('rect', { x: 4, y: 6, width: 176, height: 150, rx: 12 }, cl);
        var hold = S('g', { 'clip-path': 'url(#' + cp + ')' }, fc);
        H.rr(fc, 4, 6, 176, 150, { fill: 'var(--pan2)', rx: 12 });
        fc.appendChild(hold);
        var b = Body.create(hold, { x: -148, y: -40, s: 2.0 });
        b.eye('R', { ptosis: .25 }); b.eye('L', { ptosis: .25 });
        var lb = G(g); note(lb, 92, 176, '上睑下垂、复视（眼外肌）', 176, 12.5, ORG, 'middle');
        var pl = G(g);
        H.path(pl, 'M206,22 L206,128 L414,128', { stroke: MUT, sw: 1.2 });
        lbl(pl, 210, 34, '肌力', 11, MUT, 'start', 600);
        var cur = H.plot(pl, 208, 30, 200, 92, function (u) { return .92 - .62 * u; }, { color: OK, sw: 2.6 });
        lbl(pl, 216, 146, '早晨', 11.5, MUT, 'start', 600); lbl(pl, 412, 146, '傍晚', 11.5, MUT, 'end', 600);
        lbl(pl, 310, 60, '晨轻暮重', 13, OK, 'middle');
        var bt = G(g);
        note(bt, 206, 176, '新斯的明试验阳性；可进展为全身型，呼吸肌受累 = 危象', 214, 12, MUT);
        var seq = H.seq([lb, pl, bt], 500);
        return { tick: function (t) { seq(t); var u = (Math.sin(t / 700) + 1) / 2, p = .2 + .5 * u; b.eye('R', { ptosis: p }); b.eye('L', { ptosis: p * .8 }); } };
      }
    },
    {
      id: 'osser', name: '重症肌无力 Osserman 分型', short: 'Osserman', group: '脱髓鞘与神经肌肉', kind: 'recall', src: '2025-12 临床原题回忆 · 新版教材已删仍考',
      q: '成人重症肌无力 Osserman 分型中，“中度全身型，伴明显咽喉肌（延髓肌）无力，但无危象”属于',
      o: ['Ⅰ型', 'ⅡA 型', 'ⅡB 型', 'Ⅲ型', 'Ⅳ型'], a: 2, tm: [1],
      why: 'ⅡB 型：中度全身型，四肢肌无力较重，伴咀嚼、吞咽、构音障碍等延髓肌症状，但没有危象。',
      traps: [[1, 'ⅡA 型：轻度全身型，四肢肌群轻度受累，无明显咽喉肌症状，无危象。'], [3, 'Ⅲ 型：急性重症型，数周至数月内累及延髓肌和呼吸肌，常有危象。'], [4, 'Ⅳ 型：迟发重症型，由Ⅰ、ⅡA、ⅡB 型发展而来，2 年以上。']],
      key: 'Ⅰ 眼肌、ⅡA 轻全身、ⅡB 中度全身伴延髓肌、Ⅲ 急性重症、Ⅳ 迟发重症、Ⅴ 肌萎缩',
      ref: null, dh: 256,
      more: '<p>注：第 9 版教材已不再列出 Osserman 分型，但近年原题仍考，按旧版分型作答。</p>',
      v: { q: 'Osserman Ⅰ 型重症肌无力的特点是', o: ['只累及眼外肌', '轻度全身型', '伴延髓肌受累', '急性起病伴危象', '伴肌萎缩'], a: 0, why: 'Ⅰ 型为眼肌型：上睑下垂、复视，不累及其他肌群。' },
      draw: function (g) {
        var rows = H.ladder(g, 4, 2, 414, [['Ⅰ', '眼肌型：上睑下垂、复视'], ['ⅡA', '轻度全身型：四肢轻度无力，无延髓肌症状，无危象'], ['ⅡB', '中度全身型：四肢较重 + 咀嚼、吞咽、构音障碍，无危象'], ['Ⅲ', '急性重症型：数周至数月累及延髓肌和呼吸肌，常有危象'], ['Ⅳ', '迟发重症型：由Ⅰ、Ⅱ型 2 年以上发展而来'], ['Ⅴ', '肌萎缩型：起病半年内出现肌萎缩']], 2,
          { rh: 37, nw: 56, ns: 14, colors: ['#e3eef8', '#e3f3e9', '#cfe9d8', '#f6dcd6', '#f1d9b0', '#e7e1f3'], ncolor: ['#1c2326', '#1c2326', '#1c2326', '#1c2326', '#1c2326', '#1c2326'] });
        return { els: rows, gap: 300 };
      }
    },
    {
      id: 'hypok', name: '运动后双下肢软瘫', short: '发作性软瘫', group: '脱髓鞘与神经肌肉', kind: 'recall', src: '2025-12 仁济 A2 回忆 · 选项按考点补全',
      q: '31 岁男性，剧烈运动后休息时出现双下肢对称性无力，近端为主，无感觉障碍，腱反射减低，意识清楚。最可能的诊断是',
      o: ['吉兰-巴雷综合征', '低钾型周期性瘫痪', '重症肌无力', '急性脊髓炎', '多发性肌炎'], a: 1, tm: [0],
      why: '青年男性、饱餐或剧烈运动后发作的对称性弛缓性瘫痪，近端为主，无感觉障碍，发作期血钾 <3.5 mmol/L。',
      traps: [[0, 'GBS：多有前驱感染，四肢对称软瘫伴末梢型感觉障碍，脑脊液蛋白-细胞分离。'], [3, '急性脊髓炎：截瘫 + 感觉平面 + 尿便障碍。'], [2, 'MG：晨轻暮重、眼外肌受累为主。']],
      key: '发作性软瘫 + 无感觉障碍 + 血钾低 → 低钾型周期性瘫痪；心电图 U 波，补钾有效',
      ref: ['第二十一章第二节 周期性瘫痪', 362], dh: 240,
      v: { q: '低钾型周期性瘫痪发作期的心电图特点是', o: ['出现 U 波、T 波低平', 'T 波高尖', 'ST 段抬高', 'QRS 波增宽呈正弦波', '心电图正常'], a: 0, why: '低钾性改变：U 波出现，T 波低平或倒置，P-R、Q-T 间期延长。' },
      draw: function (g) {
        var kg = G(g, 1);
        var fx = H.axis(kg, 20, 50, 380, 1.5, 6, [2, 3, 3.5, 4, 5, 5.5, 6], 'mmol/L');
        S('rect', { x: fx(3.5), y: 26, width: fx(5.5) - fx(3.5), height: 16, rx: 5, fill: OK, opacity: .3 }, kg);
        lbl(kg, (fx(3.5) + fx(5.5)) / 2, 38, '正常 3.5–5.5', 12, OK, 'middle');
        lbl(kg, 20, 16, '血钾', 12.5, 'var(--ink)');
        var mk = G(g);
        S('path', { d: 'M' + fx(2.4) + ',44 l-7,-14 l14,0 Z', fill: LES }, mk);
        lbl(mk, fx(2.4), 24, '发作期 <3.5', 12, LES, 'middle');
        var ecg = G(g, 1);
        H.rr(ecg, 2, 86, 418, 84, { fill: 'var(--pan2)', rx: 10 });
        var d = '';
        for (var k = 0; k < 2; k++) { var x = 20 + k * 200; d += (k ? ' M' : 'M') + x + ',140 L' + (x + 16) + ',140 q6,-8 12,0 L' + (x + 40) + ',140 L' + (x + 44) + ',146 L' + (x + 50) + ',104 L' + (x + 56) + ',150 L' + (x + 60) + ',140 L' + (x + 80) + ',140 q14,-6 28,0 L' + (x + 116) + ',140 q10,-12 20,0 L' + (x + 196) + ',140'; }
        var tr = H.path(ecg, d, { stroke: BLUE, sw: 2 });
        var ul = G(g); lbl(ul, 146, 120, 'U 波', 12, LES, 'middle'); lbl(ul, 104, 124, 'T 波低平', 11, MUT, 'middle', 600);
        var nt = G(g);
        note(nt, 4, 194, '诱因：饱餐、剧烈运动后休息、寒冷、饮酒；常在夜间或晨起发作', 416, 12);
        note(nt, 4, 220, '治疗：口服或静脉补钾；甲亢相关者控制甲亢后发作减少', 416, 12, OK);
        return { tick: function (t) { if (t > 0 && !mk.__on) { mk.__on = 1; Sh.fade(mk, 1, 400); } H.draw(tr, t, 400, 1400); if (t > 1500 && !ul.__on) { ul.__on = 1; Sh.fade(ul, 1, 400); } if (t > 1900 && !nt.__on) { nt.__on = 1; Sh.fade(nt, 1, 400); } } };
      }
    },
    /* ---------------- 我的错题本 ---------------- */
    {
      id: 'err1', name: '错题 0001：交叉性瘫痪定位', short: '错题 0001', group: '我的错题本复刷', kind: 'err', src: '错题本 0001 · 上次误选 A（中脑）',
      q: '男，58 岁，左侧眼球不能外展、左侧周围性面瘫，右侧肢体中枢性偏瘫。病变位于',
      o: ['中脑', '脑桥', '延髓', '内囊'], a: 1, tm: [0],
      why: '展神经核（Ⅵ）和面神经核（Ⅶ）都在脑桥：左侧脑桥腹外侧病变（Millard-Gubler 综合征）。',
      traps: [[0, '中脑管动眼（Ⅲ）、滑车（Ⅳ）神经；中脑病变是动眼神经瘫 + 对侧偏瘫（Weber）。'], [2, '延髓管Ⅸ、Ⅹ、Ⅺ、Ⅻ。'], [3, '内囊病变是对侧三偏，没有交叉性瘫痪。']],
      key: '口诀“中三四、桥五六七八、延九十十一十二”：先看哪对脑神经瘫，就知道是哪一段',
      ref: ['第二章第一节 中枢神经（脑干）', 13], dh: 252,
      v: { q: '男，60 岁，病灶侧瞳孔散大、上睑下垂、眼球向外下斜视，对侧肢体中枢性偏瘫。病变位于', o: ['中脑', '脑桥', '延髓', '内囊'], a: 0, why: '动眼神经瘫 + 对侧偏瘫 = 中脑（Weber 综合征）。' },
      draw: function (g) {
        var bs = G(g, 1), X = 140, W = 104;
        [['中脑', 'Ⅲ Ⅳ', 8, 52], ['脑桥', 'Ⅴ Ⅵ Ⅶ Ⅷ', 66, 80], ['延髓', 'Ⅸ Ⅹ Ⅺ Ⅻ', 152, 66]].forEach(function (r, i) {
          H.rr(bs, X, r[2], W, r[3], { fill: i === 1 ? 'color-mix(in srgb,var(--cn) 12%,var(--tis))' : 'var(--tis)', stroke: 'var(--edge)', rx: 12 });
          lbl(bs, X - 8, r[2] + r[3] / 2 + 5, r[0], 13, 'var(--ink)', 'end');
          lbl(bs, X + 40, r[2] + r[3] / 2 + 5, r[1], 13, PUR, 'middle');
        });
        var cst = H.path(g, 'M' + (X + 88) + ',2 L' + (X + 88) + ',214 L' + (X + 30) + ',236 L' + (X + 30) + ',250', { stroke: MOT, sw: 2.6 });
        lbl(g, X - 8, 240, '锥体交叉', 11, MOT, 'end', 600);
        var les = G(g);
        S('ellipse', { cx: X + 86, cy: 106, rx: 18, ry: 24, class: 'les' }, les);
        lbl(les, X + 86, 144, '左', 11, LES, 'middle');
        var rt = G(g);
        note(rt, 262, 24, '左侧脑桥病变：', 158, 13, LES);
        note(rt, 262, 50, '左眼不能外展（Ⅵ）+ 左侧周围性面瘫（Ⅶ）', 158, 12.5);
        note(rt, 262, 112, '右侧偏瘫：皮质脊髓束在延髓下端才交叉', 158, 12.5, MOT);
        note(rt, 262, 176, '= Millard-Gubler 综合征（交叉性瘫痪）', 158, 12.5, OK);
        var lt = G(g); note(lt, 262, 226, '同侧脑神经（核下性）+ 对侧肢体中枢性瘫 → 病灶在脑干', 158, 12, MUT);
        return { tick: function (t) { H.draw(cst, t, 0, 1000); [les, lt, rt].forEach(function (e, i) { if (t > 600 + i * 400 && !e.__on) { e.__on = 1; Sh.fade(e, 1, 400); } }); } };
      }
    },
    {
      id: 'err2', name: '错题 0002：脑干综合征', short: '错题 0002', group: '我的错题本复刷', kind: 'err', src: '错题本 0002 · 上次误选 D（Foville）',
      q: '男，62 岁，病灶侧瞳孔散大、动眼神经麻痹，对侧中枢性偏瘫。这是',
      o: ['Wallenberg 综合征', 'Weber 综合征', 'Millard-Gubler 综合征', 'Foville 综合征'], a: 1, tm: [3],
      why: '动眼神经（Ⅲ）在中脑：大脑脚底病变累及动眼神经和锥体束 → Weber 综合征。',
      traps: [[3, 'Foville 在脑桥腹内侧：病灶侧展神经瘫、周围性面瘫 + 双眼向病灶对侧凝视 + 对侧偏瘫。'], [2, 'Millard-Gubler 在脑桥腹外侧：展神经、面神经瘫 + 对侧偏瘫。'], [0, 'Wallenberg 在延髓背外侧，没有偏瘫。']],
      key: 'Ⅲ + 对侧偏瘫 = Weber（中脑）；Ⅵ Ⅶ + 对侧偏瘫 = Millard-Gubler；再加凝视麻痹 = Foville',
      ref: ['第二章第一节 中枢神经（脑干）', 13], dh: 250,
      v: { q: '眩晕、病灶侧 Horner 征、吞咽困难，对侧躯体痛温觉减退，是哪个综合征', o: ['Wallenberg 综合征', 'Weber 综合征', 'Millard-Gubler 综合征', 'Foville 综合征'], a: 0, why: '延髓背外侧综合征。' },
      draw: function (g) {
        var cards = [['Weber', '中脑大脑脚', '病灶侧动眼神经瘫 + 对侧偏瘫', OK], ['Millard-Gubler', '脑桥腹外侧', '病灶侧展神经、面神经瘫 + 对侧偏瘫', BLUE], ['Foville', '脑桥腹内侧', '展、面神经瘫 + 双眼向病灶对侧凝视 + 对侧偏瘫', ORG], ['Wallenberg', '延髓背外侧', '眩晕、Horner、吞咽困难、交叉性感觉障碍，无偏瘫', PUR]], els = [];
        cards.forEach(function (c, i) {
          var gg = G(g), x = (i % 2) * 212, y = Math.floor(i / 2) * 124, hi = i === 0;
          H.card(gg, x + 2, y + 2, 206, 116, c[0], c[3], { hi: hi, size: 14 });
          H.pill(gg, x + 200, y + 21, c[1], c[3], { size: 11, anchor: 'end' });
          note(gg, x + 12, y + 52, c[2], 186, 12.5);
          els.push(gg);
        });
        return { els: els, gap: 380 };
      }
    },
    {
      id: 'err3', name: '错题 0003：延髓麻痹真假', short: '错题 0003', group: '我的错题本复刷', kind: 'err', src: '错题本 0003 · 两次误选 A（真性）',
      q: '患者吞咽困难、饮水呛咳，但咽反射存在，伴强哭强笑、双侧锥体束征。这是',
      o: ['真性延髓麻痹', '假性延髓麻痹', '中枢性面瘫', '舌下神经核下瘫'], a: 1, tm: [0],
      why: '双侧皮质脑干（延髓）束受损：构音障碍、吞咽困难，但咽反射存在，伴强哭强笑、双侧锥体束征。',
      traps: [[0, '真性延髓麻痹病在延髓的舌咽、迷走、舌下神经核或神经：咽反射消失，舌肌萎缩、纤颤。'], [3, '舌下神经核下瘫：伸舌偏向病灶侧，舌肌萎缩，不解释吞咽困难和强哭强笑。']],
      key: '真咽没、假哭笑：判别核心是咽反射，存在 = 假性（双侧皮质延髓束）',
      ref: ['第二章第三节 舌咽、迷走神经', 42], dh: 238,
      v: { q: '患者吞咽困难、饮水呛咳、声音嘶哑，咽反射消失，舌肌萎缩、纤颤。这是', o: ['真性延髓麻痹', '假性延髓麻痹', '中枢性面瘫', '肌无力危象'], a: 0, why: '咽反射消失 + 舌肌萎缩 → 真性。' },
      draw: function (g) {
        var cols = H.cols(g, 0, 2, 422, 232, [
          { t: '真性延髓麻痹', c: BLUE, lines: ['病变：延髓的Ⅸ、Ⅹ、Ⅻ神经核或神经（下运动神经元）', '咽反射：消失', '舌肌：萎缩、纤颤', '强哭强笑：无', '锥体束征：无'] },
          { t: '假性延髓麻痹', c: OK, lines: ['病变：双侧皮质脑干束（上运动神经元）', '咽反射：存在', '舌肌：无萎缩', '强哭强笑：有', '锥体束征：双侧阳性'] }
        ], 1, { size: 12.5, lh: 17 });
        var mn = G(g); H.pill(mn, 211, 228, '真咽没、假哭笑', RED, { size: 13, anchor: 'middle', solid: true });
        return { els: cols.concat([mn]), gap: 500 };
      }
    },
    {
      id: 'err4', name: '错题 0004：失语类型', short: '错题 0004', group: '我的错题本复刷', kind: 'err', src: '错题本 0004 · 上次误选 A（运动性）',
      q: '患者，男，65 岁，脑梗死后言语流利，但答非所问，不能正确执行医生的口头指令，却可以准确复述医生说出的长句。最可能的失语类型是',
      o: ['运动性失语', '感觉性失语', '传导性失语', '经皮质感觉性失语', '命名性失语'], a: 3, tm: [1],
      why: '流利 + 听理解差 + 复述保留 → 经皮质感觉性失语（病灶在颞顶分水岭区）。',
      traps: [[0, '运动性失语：自发言语不流利，听理解相对保留，和题干正相反。'], [1, '感觉性失语：流利、理解差，但复述也差。'], [2, '传导性失语：理解较好，复述不成比例地差。']],
      key: '三步判失语：流利吗 → 听懂吗 → 能复述吗；复述保留的就是“经皮质”型',
      ref: ['第三章第二节 失语症', 64], dh: 256,
      v: { q: '患者言语流利，能按指令行动，但复述长句时频繁说错音、反复自我纠正。最可能是', o: ['运动性失语', '感觉性失语', '传导性失语', '经皮质感觉性失语', '命名性失语'], a: 2, why: '理解好、复述差 → 传导性失语。' },
      draw: function (g) {
        function q(gg, x, y, w, s, c) { box(gg, x, y, w, 34, s, { size: 12.5, stroke: c, color: c }); }
        var n1 = G(g); q(n1, 140, 2, 142, '① 言语流利吗？');
        var n2 = G(g); H.arrow(n2, 160, 38, 76, 60, { stroke: MUT }); lbl(n2, 100, 46, '不流利', 11.5, MUT, 'end', 600); q(n2, 2, 62, 150, '运动性（Broca）等', GRY);
        var n3 = G(g); H.arrow(n3, 262, 38, 300, 60, { stroke: OK, sw: 2 }); lbl(n3, 296, 46, '流利', 11.5, OK, 'start', 600); q(n3, 236, 62, 150, '② 听理解好吗？');
        var n4 = G(g); H.arrow(n4, 260, 98, 214, 122, { stroke: OK, sw: 2 }); lbl(n4, 222, 108, '差', 11.5, OK, 'end', 600); q(n4, 130, 124, 150, '③ 能复述吗？');
        H.arrow(n4, 360, 98, 380, 122, { stroke: MUT }); lbl(n4, 378, 108, '好', 11.5, MUT, 'start', 600);
        box(n4, 296, 124, 124, 58, '复述差 = 传导性；都好 = 命名性', { size: 11.5 });
        var n5 = G(g); H.arrow(n5, 240, 160, 300, 196, { stroke: OK, sw: 2 }); lbl(n5, 284, 178, '能', 11.5, OK, 'start', 600); box(n5, 216, 198, 204, 50, '经皮质感觉性失语 ✓', { size: 13.5, stroke: OK, color: OK });
        H.arrow(n5, 160, 160, 110, 196, { stroke: MUT }); lbl(n5, 124, 178, '不能', 11.5, MUT, 'end', 600); box(n5, 2, 198, 200, 50, '感觉性失语（Wernicke）', { size: 12.5 });
        return { els: [n1, n2, n3, n4, n5], gap: 380 };
      }
    }
  ];

  function tableHTML() {
    var L = Trap.LET;
    return '<h2>本页陷阱一览</h2><div class="tw"><table><tr><th>#</th><th>考点</th><th>答案</th><th>题眼</th></tr>' +
      ITEMS.map(function (it, i) { return '<tr><td>' + (i + 1) + '</td><td>' + Sh.esc(it.name) + '</td><td>' + L[it.a] + '. ' + Sh.esc(it.o[it.a]) + '</td><td>' + Sh.esc(it.key) + '</td></tr>'; }).join('') + '</table></div>';
  }
  Trap.mount({
    key: 'dx', title: '原题陷阱速刷·下（疾病诊治与错题本）',
    sub: '脑血管病、头痛、运动障碍、癫痫、脱髓鞘与神经肌肉的回忆题，加上错题本 4 题复刷：先作答，再看陷阱拆解',
    items: ITEMS, table: tableHTML, tableName: '陷阱一览'
  });
})();
