(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T;
  var ITEMS = [
    { id: 'cerebellum', name: '小脑分区：病变在同侧', short: '小脑分区', group: '共济失调', cap: '小脑半球 → 同侧肢体共济失调；蚓部 → 躯干共济失调、醉汉步态；绒球小结叶 → 平衡障碍、眼震', tourMs: 13000 },
    { id: 'tests', name: '共济运动检查：指鼻、跟膝胫、轮替', short: '共济运动检查', group: '共济失调', cap: '小脑病变：辨距不良（指过头）、意向性震颤（越接近目标越抖）、快速轮替动作笨拙', tourMs: 10000 },
    { id: 'romberg', name: 'Romberg 征：三种共济失调怎么分', short: 'Romberg 征', group: '共济失调', cap: '小脑性睁眼闭眼都不稳；感觉性睁眼稳、闭眼倒（Romberg 阳性）；前庭性闭眼向患侧倾倒、伴眩晕眼震', tourMs: 10000 },
    { id: 'hemiplegic', name: '偏瘫步态（划圈步态）', short: '偏瘫步态', group: '七种步态', cap: '单侧锥体束：患侧上肢屈曲内收，下肢伸直，迈步时向外划半圈', tourMs: 9000 },
    { id: 'scissor', name: '剪刀步态（痉挛性截瘫步态）', short: '剪刀步态', group: '七种步态', cap: '双侧锥体束：双下肢内收肌痉挛，两膝相碰、交叉如剪刀', tourMs: 9000 },
    { id: 'festinating', name: '慌张步态', short: '慌张步态', group: '七种步态', cap: '帕金森病：躯干前倾、小碎步、越走越快难以止步，上肢不摆动', tourMs: 10000 },
    { id: 'cerebellar', name: '醉汉步态（小脑性共济失调步态）', short: '醉汉步态', group: '七种步态', cap: '小脑（尤其蚓部）：两脚分得很宽，左右摇晃，睁眼也不稳', tourMs: 9000 },
    { id: 'sensory', name: '感觉性共济失调步态（踵步）', short: '感觉性步态', group: '七种步态', cap: '脊髓后索：抬腿高、落地重（跺脚），眼睛盯着地面，闭眼或夜间加重', tourMs: 9000 },
    { id: 'steppage', name: '跨阈步态（垂足步态）', short: '跨阈步态', group: '七种步态', cap: '腓总神经麻痹：足下垂，迈步时高抬腿，足尖先着地，像跨门槛', tourMs: 9000 },
    { id: 'waddling', name: '摇摆步态（鸭步）', short: '鸭步', group: '七种步态', cap: '骨盆带肌无力（进行性肌营养不良）：骨盆左右下沉、躯干左右摇摆，腰椎前凸', tourMs: 9000 }
  ];
  var QUIZ = [
    { q: '右侧小脑半球病变，共济失调出现在', o: ['左侧肢体', '右侧肢体', '双侧下肢', '躯干', '面部'], a: 1, why: '小脑传出纤维经两次交叉，病变表现在同侧。', id: 'cerebellum' },
    { q: '站立不稳、行走呈醉汉样，而四肢指鼻试验基本正常，病变在', o: ['小脑半球', '小脑蚓部', '脊髓后索', '前庭神经', '基底节'], a: 1, why: '蚓部管躯干平衡：躯干共济失调；半球管同侧肢体。', id: 'cerebellum' },
    { q: '下列哪项不属于小脑性共济失调的表现（2025-12 实考）', o: ['指鼻试验不准', '意向性震颤', '轮替运动障碍', '吟诗样语言', 'Romberg 征阳性（闭眼明显加重）'], a: 4, why: 'Romberg 征阳性是感觉性共济失调的特点；小脑性睁眼时就不稳，闭眼不明显加重。', id: 'romberg' },
    { q: '指鼻试验时手指越接近鼻尖抖动越明显，称为', o: ['静止性震颤', '意向性震颤', '姿势性震颤', '扑翼样震颤', '生理性震颤'], a: 1, why: '意向性震颤见于小脑病变，常伴辨距不良。', id: 'tests' },
    { q: '睁眼时站立平稳、闭眼后摇晃欲倒，提示', o: ['小脑性共济失调', '感觉性共济失调', '额叶性共济失调', '帕金森病', '肌病'], a: 1, why: '深感觉传入障碍，睁眼时可靠视觉代偿；见于亚急性联合变性、脊髓痨、周围神经病。', id: 'romberg' },
    { q: '单纯前庭神经病变一般不会出现', o: ['眩晕', '恶心呕吐', '眼球震颤', '指鼻试验阳性', '闭眼向患侧倾倒'], a: 3, why: '指鼻不准、意向性震颤、吟诗样语言属小脑；前庭性以眩晕、眼震、倾倒为主（2025-12 实考）。', id: 'romberg' },
    { q: '患侧上肢屈曲内收、下肢伸直，行走时下肢向外划半圈，见于', o: ['帕金森病', '脑卒中偏瘫', '腓总神经麻痹', '小脑病变', '肌营养不良'], a: 1, why: '偏瘫步态（划圈步态）：单侧锥体束损害。', id: 'hemiplegic' },
    { q: '剪刀步态最常见于', o: ['帕金森病', '脑性瘫痪（双侧锥体束损害）', '小脑萎缩', '多发性神经病', '重症肌无力'], a: 1, why: '双下肢痉挛、内收肌张力高，两腿交叉。', id: 'scissor' },
    { q: '躯干前倾、小步、越走越快、不能立即止步，见于', o: ['帕金森病', '小脑病变', '脊髓痨', '腓总神经麻痹', '进行性肌营养不良'], a: 0, why: '慌张步态：黑质-纹状体病变，常伴上肢协同摆动消失。', id: 'festinating' },
    { q: '行走时有“踩棉花感”，夜间或闭眼时行走困难，病变在', o: ['小脑', '脊髓后索', '基底节', '额叶', '前庭'], a: 1, why: '感觉性共济失调步态：深感觉障碍，见于亚急性联合变性、脊髓痨。', id: 'sensory' },
    { q: '跨阈步态（垂足）最常见于', o: ['坐骨神经主干损伤', '腓总神经麻痹', '胫神经麻痹', '股神经麻痹', '闭孔神经麻痹'], a: 1, why: '胫前肌群瘫痪 → 足下垂，迈步时高抬膝。', id: 'steppage' },
    { q: '行走时骨盆左右摇摆、腰椎前凸，Gowers 征阳性，见于', o: ['重症肌无力', '进行性肌营养不良', '多发性神经病', '小脑性共济失调', '偏瘫'], a: 1, why: '摇摆步态（鸭步）：骨盆带肌无力。', id: 'waddling' },
    { q: '两脚分开很宽、左右摇晃、睁眼也站不稳，见于', o: ['感觉性共济失调', '小脑性共济失调', '帕金森病', '偏瘫', '腓总神经麻痹'], a: 1, why: '醉汉步态（宽基步态）：小脑，尤其蚓部病变；酒精中毒也可出现。', id: 'cerebellar' }
  ];
  var L = {}, seq = null;
  var R = { cerebellum: rCb, tests: rTests, romberg: rRom, hemiplegic: gaitItem, scissor: gaitItem, festinating: gaitItem, cerebellar: gaitItem, sensory: gaitItem, steppage: gaitItem, waddling: gaitItem };
  function render(id) { L.root.innerHTML = ''; seq = { id: id }; R[id](id); return { html: HTML[id], cap: Sh.item(id).cap }; }
  function tick(t, dt) { if (seq && seq.tick) seq.tick(t, dt || 0); }
  function fadeIn(list, t, t0, gap) { list.forEach(function (r, i) { if (t > t0 + i * gap && !r.__on) { r.__on = 1; Sh.fade(r, 1, 350); } }); }
  function ease(x) { return Sh.ease(Math.max(0, Math.min(1, x))); }
  function lerp(a, b, f) { return a + (b - a) * f; }
  function title(s) { T(L.root, 24, 36, s, { 'font-size': 18, class: 't-b' }); }
  function bullets(g, x, y, list, w, size) { list.forEach(function (s) { y = Sh.block(g, x, y, '• ' + s, { size: size || 13.5, width: w }) + 6; }); return y; }
  var D = Math.PI / 180;
  function sn(a) { return Math.sin(a * D); } function cs(a) { return Math.cos(a * D); }
  function pl(p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L'); }
  function frac(x) { return x - Math.floor(x); }

  /* ---------- 侧面行走小人（面向右，地面 y=0） ---------- */
  function SideWalker(g, x0, ground, s) {
    var G = S('g', { transform: 'translate(' + x0 + ',' + ground + ') scale(' + s + ')' }, g);
    var Lt = 84, Ls = 82, Lf = 30, Ltr = 108, Lu = 54, La = 50, Hr = 19;
    function pth(cls, w) { return S('path', { class: 'wl ' + cls, 'stroke-width': w }, G); }
    var aB = pth('shirtB', 13), hB = S('circle', { r: 7.5, class: 'headc' }, G), lB = pth('pantB', 18), fB = S('path', { class: 'shoe' }, G);
    var tr = pth('shirt', 34), hd = S('g', null, G);
    S('circle', { cx: 0, cy: 0, r: Hr, class: 'headc' }, hd); S('path', { d: 'M-18,6 C-22,-14 -4,-24 12,-17 C4,-12 -6,-6 -18,6 Z', class: 'hair' }, hd); S('circle', { cx: 9, cy: -2, r: 2.4, fill: '#222' }, hd);
    var lF = pth('pantF', 18), fF = S('path', { class: 'shoe' }, G), aF = pth('shirt', 13), hF = S('circle', { r: 7.5, class: 'headc' }, G);
    function leg(p) {
      var kn = [Lt * sn(p.h), Lt * cs(p.h)], ph = p.h - p.k, an = [kn[0] + Ls * sn(ph), kn[1] + Ls * cs(ph)], b = -ph + (p.a || 0);
      var dn = [7 * sn(ph), 7 * cs(ph)], fd = [cs(b), sn(b)];
      var heel = [an[0] + dn[0] - 9 * fd[0], an[1] + dn[1] - 9 * fd[1]], toe = [heel[0] + (Lf + 9) * fd[0], heel[1] + (Lf + 9) * fd[1]];
      return { kn: kn, an: an, heel: heel, toe: toe, fd: fd };
    }
    function shoe(el, Lg, hy) {
      var h = [Lg.heel[0], Lg.heel[1] + hy], t = [Lg.toe[0], Lg.toe[1] + hy], up = [Lg.fd[1], -Lg.fd[0]];
      var p = [h, t, [t[0] + up[0] * 7 - Lg.fd[0] * 4, t[1] + up[1] * 7 - Lg.fd[1] * 4], [h[0] + up[0] * 12 + Lg.fd[0] * 12, h[1] + up[1] * 12 + Lg.fd[1] * 12], [h[0] + up[0] * 10, h[1] + up[1] * 10]];
      el.setAttribute('d', pl(p) + 'Z');
    }
    var api = function (P) {
      var F = leg(P.F), B = leg(P.B), low = Math.max(F.heel[1], F.toe[1], B.heel[1], B.toe[1]), hy = -low;
      function m(q) { return [q[0], q[1] + hy]; }
      var hip = [0, hy];
      lB.setAttribute('d', pl([hip, m(B.kn), m(B.an)])); lF.setAttribute('d', pl([hip, m(F.kn), m(F.an)]));
      shoe(fB, B, hy); shoe(fF, F, hy);
      var lean = P.lean || 0, sh = [hip[0] + Ltr * sn(lean), hip[1] - Ltr * cs(lean)];
      tr.setAttribute('d', pl([[hip[0] + 4 * sn(lean), hip[1] - 4], sh]));
      var ht = lean + (P.head || 0), hc = [sh[0] + (Hr + 10) * sn(ht), sh[1] - (Hr + 10) * cs(ht)];
      hd.setAttribute('transform', 'translate(' + hc[0].toFixed(1) + ',' + hc[1].toFixed(1) + ') rotate(' + ht.toFixed(1) + ')');
      function arm(path, hand, a) { var el = [sh[0] + Lu * sn(a.s), sh[1] + Lu * cs(a.s)], ha = [el[0] + La * sn(a.s + a.e), el[1] + La * cs(a.s + a.e)]; path.setAttribute('d', pl([sh, el, ha])); hand.setAttribute('cx', ha[0].toFixed(1)); hand.setAttribute('cy', ha[1].toFixed(1)); }
      arm(aB, hB, P.aB); arm(aF, hF, P.aF);
      api.foot = { F: m(F.toe), Fh: m(F.heel), B: m(B.toe) };
    };
    api.g = G;
    return api;
  }
  function legCycle(u, amp, kSw, kSt, aSw, aPush) {
    u = frac(u);
    var h = amp * Math.cos(2 * Math.PI * u);
    var k = u < .6 ? kSt * Math.sin(Math.PI * u / .6) : kSw * Math.sin(Math.PI * (u - .6) / .4);
    var a = u < .5 ? 0 : u < .64 ? aPush * Math.sin(Math.PI * (u - .5) / .14) : aSw;
    return { h: h, k: k, a: a };
  }

  /* ---------- 正面行走小人（地面 y=0；患者右侧在画面左边） ---------- */
  function FrontWalker(g, x0, ground, s) {
    var G = S('g', null, g);
    var Lg = 162, hw = 17, Ltr = 106, sw = 30, Lu = 56, La = 50, Hr = 20, H = 36;
    function pth(cls, w) { return S('path', { class: 'wl ' + cls, 'stroke-width': w }, G); }
    var legR = pth('pantF', 20), legL = pth('pantF', 20), shR = S('ellipse', { rx: 14, ry: 7, class: 'shoe' }, G), shL = S('ellipse', { rx: 14, ry: 7, class: 'shoe' }, G);
    var pel = pth('pantF', 26), tr = pth('shirt', 40), aR = pth('shirt', 13), aL = pth('shirt', 13), hR = S('circle', { r: 8, class: 'headc' }, G), hL = S('circle', { r: 8, class: 'headc' }, G);
    var hd = S('g', null, G);
    S('circle', { cx: 0, cy: 0, r: Hr, class: 'headc' }, hd); S('path', { d: 'M-19,-4 C-20,-20 -8,-24 0,-24 C8,-24 20,-20 19,-4 C14,-14 6,-16 0,-16 C-6,-16 -14,-14 -19,-4 Z', class: 'hair' }, hd);
    var eo = [S('circle', { cx: -7, cy: -1, r: 2.6, class: 'eyeo' }, hd), S('circle', { cx: 7, cy: -1, r: 2.6, class: 'eyeo' }, hd)];
    var ec = [S('path', { d: 'M-11,0 L-3,0', class: 'eyec', opacity: 0 }, hd), S('path', { d: 'M3,0 L11,0', class: 'eyec', opacity: 0 }, hd)];
    var api = function (P) {
      var ta = P.tilt || 0, px = P.dx || 0;
      var offR = [-hw * cs(ta), hw * sn(ta)], offL = [hw * cs(ta), -hw * sn(ta)];
      var py = -Lg * .98, legs = { R: [P.R, offR], L: [P.L, offL] };
      ['R', 'L'].forEach(function (k) { var q = legs[k][0], o = legs[k][1]; if ((q.lift || 0) < .03) { var dx = q.fx - (px + o[0]), need = -Math.sqrt(Math.max(0, Lg * Lg - dx * dx)) - o[1]; py = Math.max(py, need); } });
      var hip = { R: [px + offR[0], py + offR[1]], L: [px + offL[0], py + offL[1]] };
      function drawLeg(k, path, shoe) {
        var q = legs[k][0], hp = hip[k], ft = [q.fx, -(q.lift || 0) * H], mx = (hp[0] + ft[0]) / 2, my = (hp[1] + ft[1]) / 2;
        var d = Math.hypot(ft[0] - hp[0], ft[1] - hp[1]), bend = Math.sqrt(Math.max(0, Lg * Lg / 4 - d * d / 4)) * .45, out = (k === 'R' ? -1 : 1) * (q.kin ? -1 : 1);
        var kn = [mx + out * bend, my];
        path.setAttribute('d', pl([hp, kn, [ft[0], ft[1] - 4]])); shoe.setAttribute('cx', (ft[0] + (k === 'R' ? -3 : 3)).toFixed(1)); shoe.setAttribute('cy', (ft[1] - 3).toFixed(1));
      }
      drawLeg('R', legR, shR); drawLeg('L', legL, shL);
      pel.setAttribute('d', pl([hip.R, hip.L]));
      var lean = P.lean || 0, sc = [px + Ltr * sn(lean), py - Ltr * cs(lean)];
      tr.setAttribute('d', pl([[px, py - 8], sc]));
      var sR = [sc[0] - sw * cs(lean), sc[1] - sw * sn(lean)], sL = [sc[0] + sw * cs(lean), sc[1] + sw * sn(lean)];
      function arm(path, hand, sh, a, side) { var e = [sh[0] + side * Lu * sn(a.abd), sh[1] + Lu * cs(a.abd)], an = a.abd - a.elb, h = [e[0] + side * La * sn(an), e[1] + La * cs(an)]; path.setAttribute('d', pl([sh, e, h])); hand.setAttribute('cx', h[0].toFixed(1)); hand.setAttribute('cy', h[1].toFixed(1)); }
      arm(aR, hR, sR, P.aR || { abd: 8, elb: 10 }, -1); arm(aL, hL, sL, P.aL || { abd: 8, elb: 10 }, 1);
      var hc = [sc[0] + (Hr + 12) * sn(lean), sc[1] - (Hr + 12) * cs(lean)];
      hd.setAttribute('transform', 'translate(' + hc[0].toFixed(1) + ',' + hc[1].toFixed(1) + ') rotate(' + lean.toFixed(1) + ')');
      var closed = P.eyes === 'c'; eo.forEach(function (e) { e.setAttribute('opacity', closed ? 0 : 1); }); ec.forEach(function (e) { e.setAttribute('opacity', closed ? 1 : 0); });
      G.setAttribute('transform', 'translate(' + x0 + ',' + ground + ') scale(' + s + ') rotate(' + (P.rot || 0).toFixed(2) + ')');
    };
    api.g = G;
    return api;
  }

  /* ---------- 小定位图 ---------- */
  function axis(g, x, y, mark) {
    var G = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g);
    S('ellipse', { cx: 40, cy: 30, rx: 44, ry: 28, class: 'brainS' }, G);
    S('ellipse', { cx: 46, cy: 36, rx: 9, ry: 7, fill: 'var(--gm)', opacity: .8 }, G);
    S('ellipse', { cx: 66, cy: 66, rx: 18, ry: 10, class: 'cbS' }, G);
    S('path', { d: 'M38,54 L50,54 L48,88 L40,88 Z', class: 'stem' }, G);
    S('path', { d: 'M40,88 L48,88 L47,186 L41,186 Z', class: 'stem' }, G);
    S('path', { d: 'M47,156 C70,166 84,182 92,200', fill: 'none', stroke: '#e8962e', 'stroke-width': 2 }, G);
    S('ellipse', { cx: 100, cy: 210, rx: 13, ry: 7, class: 'mus' }, G);
    var MK = { cortex: [22, 10, '大脑'], basal: [46, 36, '基底节'], cb: [66, 66, '小脑'], cord: [44, 120, '脊髓侧索'], post: [44, 156, '脊髓后索'], nerve: [84, 186, '周围神经'], muscle: [100, 210, '肌肉'] };
    for (var k in MK) { var on = k === mark; S('circle', { cx: MK[k][0], cy: MK[k][1], r: on ? 8 : 4, class: 'mk' + (on ? ' on' : '') }, G); if (on) T(G, MK[k][0] - 14, MK[k][1] + 4, MK[k][2], { 'font-size': 12.5, 'text-anchor': 'end', class: 't-b', fill: 'var(--lesion)' }); }
    return G;
  }

  /* ---------- 小脑分区 ---------- */
  function rCb() {
    var g = L.root;
    title('小脑：三个部分，各管一摊；体征出现在病变同侧');
    var C = S('g', null, g);
    var hemR = S('path', { d: 'M248,128 C176,118 92,150 80,232 C72,300 128,352 204,352 C226,352 240,342 246,330 Z', class: 'hemi' }, C);
    var hemL = S('path', { d: 'M272,128 C344,118 428,150 440,232 C448,300 392,352 316,352 C294,352 280,342 274,330 Z', class: 'hemi' }, C);
    var verm = S('path', { d: 'M244,128 C234,180 234,290 246,336 L274,336 C286,290 286,180 276,128 Z', class: 'verm' }, C);
    var floc = S('g', null, C); S('ellipse', { cx: 260, cy: 356, rx: 18, ry: 11, class: 'floc' }, floc); S('ellipse', { cx: 150, cy: 360, rx: 22, ry: 10, class: 'floc' }, floc); S('ellipse', { cx: 370, cy: 360, rx: 22, ry: 10, class: 'floc' }, floc);
    for (var i = 0; i < 6; i++) { var yy = 160 + i * 30; S('path', { d: 'M' + (96 + i * 4) + ',' + (yy + 20) + ' C160,' + (yy - 6) + ' 220,' + (yy - 8) + ' 244,' + yy, class: 'fold' }, C); S('path', { d: 'M' + (424 - i * 4) + ',' + (yy + 20) + ' C360,' + (yy - 6) + ' 300,' + (yy - 8) + ' 276,' + yy, class: 'fold' }, C); }
    T(C, 140, 160, '小脑半球（右）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b halo', fill: '#2b6fc4' });
    T(C, 380, 160, '小脑半球（左）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b halo', fill: '#2b6fc4' });
    T(C, 260, 116, '蚓部', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: '#ef8f2f' });
    T(C, 260, 392, '绒球小结叶', { 'font-size': 13, 'text-anchor': 'middle', class: 't-b', fill: '#8e63d6' });
    T(C, 260, 80, '背面观（面对患者：右侧在画面左边）', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
    var RW = [['小脑半球', '同侧肢体共济失调：指鼻、跟膝胫不准，意向性震颤，轮替笨拙；肌张力低、眼震、吟诗样语言', '#2b6fc4'], ['蚓部', '躯干共济失调：站立、坐位摇晃，醉汉步态；四肢可大致正常', '#ef8f2f'], ['绒球小结叶', '平衡障碍、眼球震颤（与前庭联系密切）', '#8e63d6']];
    var hl = S('rect', { x: 22, y: 0, width: 466, height: 44, rx: 8, class: 'rowhl', opacity: 0 }, g);
    var rows = RW.map(function (r, i) { var G = S('g', { opacity: .45 }, g), y = 426 + i * 36; T(G, 36, y, r[0], { 'font-size': 14, class: 't-b', fill: r[2] }); Sh.block(G, 120, y, r[1], { size: 12.5, width: 360, lh: 15 }); return G; });
    var BG = S('g', null, g), b = Body.create(BG, { x: 620, y: 56, s: .8 });
    var st1 = T(g, 716, 470, '', { 'font-size': 15, 'text-anchor': 'middle', class: 't-b' }), st2 = T(g, 716, 494, '', { 'font-size': 13.5, 'text-anchor': 'middle' }), st3 = T(g, 716, 516, '', { 'font-size': 12.5, 'text-anchor': 'middle', class: 't-mut' });
    var cur = -1, regs = [[hemR], [verm], [floc]];
    function setP(k) {
      cur = k;
      [hemR, hemL, verm, floc].forEach(function (e) { Sh.fade(e, .25, 300); });
      regs[k].forEach(function (e) { Sh.fade(e, 1, 300); });
      rows.forEach(function (r, i) { r.setAttribute('opacity', i === k ? 1 : .45); });
      hl.setAttribute('y', 426 + k * 36 - 20); hl.setAttribute('opacity', 1);
      b.reset(); b.ataxia('R', false); b.nyst(false);
      if (k === 0) { b.ataxia('R', true); b.nyst(true, 1); st1.textContent = '右侧小脑半球病变'; st1.setAttribute('fill', '#2b6fc4'); st2.textContent = '右侧肢体共济失调（同侧）'; st3.textContent = '小脑传出纤维两次交叉 → 体征在同侧'; }
      if (k === 1) { st1.textContent = '小脑蚓部病变'; st1.setAttribute('fill', '#ef8f2f'); st2.textContent = '躯干摇晃、宽基醉汉步态'; st3.textContent = '如儿童髓母细胞瘤、酒精中毒'; }
      if (k === 2) { b.nyst(true, 1); st1.textContent = '绒球小结叶病变'; st1.setAttribute('fill', '#8e63d6'); st2.textContent = '平衡障碍 + 眼球震颤'; st3.textContent = '站立行走不稳，肢体共济可正常'; }
    }
    seq.tick = function (t) {
      var k = Math.floor(t / 4300) % 3; if (k !== cur) setP(k);
      var sway = k === 1 ? 5 * Math.sin(t / 380) + 2 * Math.sin(t / 150) : k === 2 ? 2.5 * Math.sin(t / 420) : 0;
      BG.setAttribute('transform', 'rotate(' + sway.toFixed(2) + ' 716 430)');
    };
  }

  /* ---------- 共济运动检查 ---------- */
  function rTests() {
    var g = L.root;
    title('共济运动检查：越接近目标越抖、指过头、轮替笨拙');
    var cols = ['指鼻试验', '跟膝胫试验', '快速轮替试验'];
    cols.forEach(function (c, i) { var x = 20 + i * 310; S('rect', { x: x, y: 50, width: 300, height: 430, rx: 12, class: 'pc' }, g); T(g, x + 16, 76, c, { 'font-size': 16, class: 't-b' }); T(g, x + 16, 112, '正常', { 'font-size': 13.5, class: 't-b', fill: 'var(--ok)' }); T(g, x + 16, 300, '小脑病变', { 'font-size': 13.5, class: 't-b', fill: 'var(--lesion)' }); });
    S('line', { x1: 36, y1: 282, x2: 924, y2: 282, stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, g);
    function mk(cls, col) { return S('path', { class: 'trail', stroke: col }, g); }
    // 指鼻
    var fn = [0, 1].map(function (k) {
      var y0 = k ? 400 : 212, nose = [270, y0 - 70], start = [60, y0 + 40];
      S('circle', { cx: nose[0], cy: nose[1], r: 9, class: 'tgtc' }, g); T(g, nose[0], nose[1] - 16, '鼻尖', { 'font-size': 12, 'text-anchor': 'middle', class: 't-mut' });
      var tr = mk('', k ? 'var(--lesion)' : 'var(--ok)'), dot = S('circle', { r: 6, fill: k ? 'var(--lesion)' : 'var(--ok)' }, g);
      return { nose: nose, start: start, tr: tr, dot: dot, k: k };
    });
    // 跟膝胫
    var hk = [0, 1].map(function (k) {
      var y0 = k ? 390 : 202, x = 330;
      S('line', { x1: x + 50, y1: y0 - 40, x2: x + 270, y2: y0 + 6, stroke: 'var(--skin)', 'stroke-width': 22, 'stroke-linecap': 'round' }, g);
      T(g, x + 40, y0 - 52, '膝', { 'font-size': 12, class: 't-mut' }); T(g, x + 266, y0 + 34, '踝', { 'font-size': 12, class: 't-mut' });
      var tr = mk('', k ? 'var(--lesion)' : 'var(--ok)'), dot = S('circle', { r: 7, fill: k ? 'var(--lesion)' : 'var(--ok)' }, g);
      return { a: [x + 50, y0 - 54], b: [x + 270, y0 - 8], tr: tr, dot: dot, k: k };
    });
    // 轮替
    var rr = [0, 1].map(function (k) {
      var y0 = k ? 400 : 212, x = 640;
      S('line', { x1: x + 40, y1: y0, x2: x + 280, y2: y0, class: 'ax' }, g);
      var tr = mk('', k ? 'var(--lesion)' : 'var(--ok)'), hand = S('g', null, g);
      S('rect', { x: -16, y: -22, width: 32, height: 44, rx: 12, class: 'headc' }, hand); S('rect', { x: -12, y: -22, width: 24, height: 10, rx: 4, fill: 'var(--skin2)' }, hand);
      return { y0: y0, x: x, tr: tr, hand: hand, k: k };
    });
    
    var bx = S('g', null, g);
    S('rect', { x: 20, y: 490, width: 920, height: 40, rx: 10, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, bx);
    T(bx, 36, 515, '辨距不良（指过头或够不着）+ 意向性震颤（越接近目标越抖）+ 轮替运动障碍 → 同侧小脑半球；Holmes 反跳试验也阳性', { 'font-size': 13.5 });
    seq.tick = function (t) {
      var u = t % 5000, f = Math.min(1, u / 3800);
      fn.forEach(function (o) {
        var d = '';
        for (var i = 0; i <= 60; i++) {
          var s = i / 60 * f, e = ease(s), x = lerp(o.start[0], o.nose[0], e), y = lerp(o.start[1], o.nose[1], e) - 40 * Math.sin(Math.PI * e);
          if (o.k) { var amp = 14 * Math.pow(s, 2.2); x += amp * Math.sin(s * 40); y += amp * .6 * Math.cos(s * 37); if (s > .85) x += 26 * Math.sin((s - .85) / .15 * Math.PI); }
          d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
          if (i === 60) { o.dot.setAttribute('cx', x.toFixed(1)); o.dot.setAttribute('cy', y.toFixed(1)); }
        }
        o.tr.setAttribute('d', d);
      });
      hk.forEach(function (o) {
        var d = '';
        for (var i = 0; i <= 60; i++) { var s = i / 60 * f, x = lerp(o.a[0], o.b[0], s), y = lerp(o.a[1], o.b[1], s); if (o.k) { y += 16 * Math.sin(s * 23) * (0.5 + s); x += 6 * Math.sin(s * 17); } d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); if (i === 60) { o.dot.setAttribute('cx', x.toFixed(1)); o.dot.setAttribute('cy', y.toFixed(1)); } }
        o.tr.setAttribute('d', d);
      });
      rr.forEach(function (o) {
        var d = '', last = 0;
        for (var i = 0; i <= 120; i++) { var s = i / 120 * f, tt = s * 4.5, ang = o.k ? Math.sin(2 * Math.PI * (tt * .7 + .25 * Math.sin(tt * 3.1))) * (0.55 + .45 * Math.abs(Math.sin(tt * 1.7))) : Math.sin(2 * Math.PI * tt); d += (i ? 'L' : 'M') + (o.x + 40 + 240 * s).toFixed(1) + ',' + (o.y0 - 36 * ang).toFixed(1); last = ang; }
        o.tr.setAttribute('d', d);
        o.hand.setAttribute('transform', 'translate(' + (o.x + 160) + ',' + (o.y0 - 86) + ') scale(' + Math.max(.12, Math.abs(last)).toFixed(2) + ',1)');
      });
    };
  }

  /* ---------- Romberg ---------- */
  function rRom() {
    var g = L.root;
    var F = [{ x: 160, t: '小脑性', c: '#2b6fc4', s1: '睁眼就不稳', s2: '闭眼不明显加重（Romberg 阴性）' }, { x: 480, t: '感觉性', c: 'var(--dcml)', s1: '睁眼能站稳，闭眼摇晃欲倒', s2: 'Romberg 征阳性（后索、周围神经）' }, { x: 800, t: '前庭性', c: '#8e63d6', s1: '闭眼向患侧（左）倾倒', s2: '伴眩晕、眼震；指鼻试验正常' }];
    F.forEach(function (f, i) { var x = 20 + i * 310; S('rect', { x: x, y: 18, width: 300, height: 444, rx: 12, class: 'pc' }, g); T(g, x + 16, 46, f.t + '共济失调', { 'font-size': 16.5, class: 't-b', fill: f.c }); T(g, f.x, 410, f.s1, { 'font-size': 13.5, 'text-anchor': 'middle', class: 't-b' }); T(g, f.x, 434, f.s2, { 'font-size': 12.5, 'text-anchor': 'middle' }); S('line', { x1: x + 40, y1: 382, x2: x + 260, y2: 382, class: 'gnd' }, g); });
    var W = F.map(function (f) { return FrontWalker(g, f.x, 382, .95); });
    var state = T(g, 480, 500, '', { 'font-size': 16, 'text-anchor': 'middle', class: 't-b' });
    T(g, 480, 524, '双足并拢站立，先睁眼、再闭眼（闭目难立征）', { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var nyst = S('g', null, g);
    seq.tick = function (t) {
      var u = t % 9000, closed = u > 3000 && u < 8600, tc = closed ? u - 3000 : 0, base = { R: { fx: -9, lift: 0 }, L: { fx: 9, lift: 0 }, aR: { abd: 10, elb: 8 }, aL: { abd: 10, elb: 8 }, eyes: closed ? 'c' : 'o' };
      var r0 = 4 * Math.sin(t / 310) + 2.5 * Math.sin(t / 127);
      var r1 = closed ? Math.min(1, tc / 1500) * 11 * Math.sin(t / 460) + 2 * Math.sin(t / 150) : .7 * Math.sin(t / 400);
      var r2 = closed ? 9 * Math.min(1, tc / 1800) + 1.5 * Math.sin(t / 300) : 1.2 * Math.sin(t / 350);
      [r0, r1, r2].forEach(function (r, i) { var P = Object.assign({}, base); P.rot = r; P.aR = { abd: 10 + Math.max(0, -r) * 1.5, elb: 8 }; P.aL = { abd: 10 + Math.max(0, r) * 1.5, elb: 8 }; W[i](P); });
      state.textContent = closed ? '闭眼' : '睁眼'; state.setAttribute('fill', closed ? 'var(--lesion)' : 'var(--ok)');
    };
  }

  /* ---------- 七种步态 ---------- */
  var GA = {
    hemiplegic: { view: 'front', c: 'var(--mot)', site: '单侧锥体束（上运动神经元）', mark: 'cortex', feat: ['患侧上肢屈曲、内收、旋前，不摆动', '患侧下肢伸直、足下垂内翻', '迈步时骨盆上提，下肢向外划半圈（划圈）'], see: '脑卒中后遗症、脑外伤', why: '下肢伸肌张力高、屈膝屈踝困难，只能提骨盆、向外甩腿避免足尖拖地。' },
    scissor: { view: 'front', c: 'var(--mot)', site: '双侧锥体束', mark: 'cord', feat: ['双下肢强直内收', '两膝相互摩擦，交叉前行如剪刀', '足尖着地，步子小'], see: '脑性瘫痪、遗传性痉挛性截瘫、脊髓压迫或损伤恢复期', why: '双下肢内收肌痉挛，迈步时两腿向中线交叉。' },
    festinating: { view: 'side', c: '#8e63d6', site: '基底节（黑质-纹状体）', mark: 'basal', feat: ['躯干前倾、屈膝屈髋', '起步困难，小碎步，越走越快，难以止步', '上肢协同摆动消失'], see: '帕金森病、帕金森综合征', why: '重心前移 + 姿势反射障碍，只能用越来越快的小步追赶重心。' },
    cerebellar: { view: 'front', c: '#2b6fc4', site: '小脑（尤其蚓部）', mark: 'cb', feat: ['两脚分开很宽（宽基）', '左右摇晃、步幅不等、方向偏斜', '睁眼也不稳，不能走直线'], see: '小脑肿瘤、卒中、变性；酒精中毒', why: '躯干平衡协调中枢失灵，只能加宽支撑面来防跌倒。' },
    sensory: { view: 'side', c: 'var(--dcml)', site: '脊髓后索 / 深感觉通路', mark: 'post', feat: ['抬腿过高，落地沉重（跺脚、踵步）', '眼睛紧盯地面，有踩棉花感', '闭眼或在暗处明显加重，Romberg 征阳性'], see: '亚急性联合变性、脊髓痨、感觉性周围神经病', why: '脚底感受不到落地，只能靠眼睛看、用力跺脚来获得反馈。' },
    steppage: { view: 'side', c: '#e8962e', site: '腓总神经（周围神经）', mark: 'nerve', feat: ['足下垂（足背屈不能）', '迈步时高抬膝，足尖先着地', '形似跨门槛（鸡步）'], see: '腓总神经麻痹（腓骨小头受压）、L5 神经根病、腓骨肌萎缩症', why: '胫前肌群瘫痪，足尖下垂，只能把膝抬高防止足尖拖地。' },
    waddling: { view: 'front', c: '#c2410c', site: '骨盆带肌（肌肉）', mark: 'muscle', feat: ['行走时骨盆向摆动腿一侧下沉', '躯干左右摇摆如鸭行', '腰椎前凸；蹲起困难，Gowers 征阳性'], see: '进行性肌营养不良（DMD）、多发性肌炎、髋关节脱位', why: '臀中肌等髋外展肌无力，单腿支撑时稳不住骨盆。' }
  };
  var POSE = {
    hemiplegic: function (t) {
      var u = frac(t / 2000), R = { fx: -16, lift: 0 }, Lq = { fx: 16, lift: 0 }, ta = 0, le = 0;
      if (u < .46) { var w = u / .46, s1 = Math.sin(Math.PI * w); R.fx = -16 - 38 * s1; R.lift = .16 * s1; ta = -8 * s1; le = 7 * s1; }
      else if (u > .52 && u < .92) { var s2 = Math.sin(Math.PI * (u - .52) / .4); Lq.lift = .75 * s2; ta = 2 * s2; le = -2 * s2; }
      return { tilt: ta, lean: le, R: R, L: Lq, aR: { abd: 6, elb: 120 }, aL: { abd: 9 + 5 * Math.sin(u * 2 * Math.PI), elb: 14 } };
    },
    scissor: function (t) {
      var u = frac(t / 1500), R = { fx: -9, lift: 0, kin: 1 }, Lq = { fx: 9, lift: 0, kin: 1 }, le = 0;
      if (u < .46) { var s1 = Math.sin(Math.PI * u / .46); R.fx = -9 + 24 * s1; R.lift = .28 * s1; le = 3 * s1; }
      else if (u > .5 && u < .96) { var s2 = Math.sin(Math.PI * (u - .5) / .46); Lq.fx = 9 - 24 * s2; Lq.lift = .28 * s2; le = -3 * s2; }
      return { tilt: 0, lean: le, R: R, L: Lq, aR: { abd: 16, elb: 20 }, aL: { abd: 16, elb: 20 } };
    },
    cerebellar: function (t) {
      var n = Math.floor(t / 1600), u = frac(t / 1600), R = { fx: -42 + 12 * Math.sin(n * 2.3), lift: 0 }, Lq = { fx: 42 + 12 * Math.sin(n * 1.7 + 1), lift: 0 };
      if (u < .46) { var s1 = Math.sin(Math.PI * u / .46); R.lift = .55 * s1; R.fx += 16 * Math.sin(n * 3.1) * s1; }
      else if (u > .5 && u < .96) { var s2 = Math.sin(Math.PI * (u - .5) / .46); Lq.lift = .55 * s2; Lq.fx += 16 * Math.sin(n * 2.6) * s2; }
      return { tilt: 3 * Math.sin(t / 300), lean: 8 * Math.sin(t / 430) + 4 * Math.sin(t / 170), dx: 12 * Math.sin(t / 650), R: R, L: Lq, aR: { abd: 30 + 6 * Math.sin(t / 300), elb: 24 }, aL: { abd: 30 + 6 * Math.cos(t / 280), elb: 24 } };
    },
    waddling: function (t) {
      var u = frac(t / 1500), R = { fx: -26, lift: 0 }, Lq = { fx: 26, lift: 0 }, ta = 0, le = 0, dx = 0;
      if (u < .46) { var s1 = Math.sin(Math.PI * u / .46); R.lift = .45 * s1; ta = 10 * s1; le = 11 * s1; dx = 9 * s1; }
      else if (u > .5 && u < .96) { var s2 = Math.sin(Math.PI * (u - .5) / .46); Lq.lift = .45 * s2; ta = -10 * s2; le = -11 * s2; dx = -9 * s2; }
      return { tilt: ta, lean: le, dx: dx, R: R, L: Lq, aR: { abd: 14 + 6 * Math.max(0, -le) / 11, elb: 14 }, aL: { abd: 14 + 6 * Math.max(0, le) / 11, elb: 14 } };
    },
    festinating: function (ph) {
      var F = legCycle(ph, 9, 30, 16, -4, 6), B = legCycle(ph + .5, 9, 30, 16, -4, 6);
      F.h += 10; B.h += 10; F.k += 14; B.k += 14;
      return { lean: 24, head: 8, F: F, B: B, aF: { s: 16, e: 58 }, aB: { s: 12, e: 58 } };
    },
    sensory: function (ph) {
      var u = frac(ph), F = legCycle(u, 26, 84, 6, -14, 10), B = legCycle(u + .5, 26, 84, 6, -14, 10);
      [[F, u], [B, frac(u + .5)]].forEach(function (p) { var v = p[1]; if (v > .86) { var k = (v - .86) / .14; p[0].h = 26 * (1 - k) + 22 * k; p[0].k = 84 * Math.sin(Math.PI * (v - .6) / .4) * (1 - k * k); } });
      return { lean: 10, head: 26, F: F, B: B, aF: { s: 14 * Math.cos(2 * Math.PI * u) * -1 + 8, e: 26 }, aB: { s: 14 * Math.cos(2 * Math.PI * u) + 8, e: 26 } };
    },
    steppage: function (ph) {
      var u = frac(ph), F = legCycle(u, 26, 92, 6, 0, 0), B = legCycle(u + .5, 20, 58, 6, -6, 16);
      if (u >= .6) { F.a = 36; F.h += 10 * Math.sin(Math.PI * (u - .6) / .4); } else if (u < .07) F.a = 30 * (1 - u / .07);
      return { lean: 4, head: 4, F: F, B: B, aF: { s: -16 * Math.cos(2 * Math.PI * u), e: 18 }, aB: { s: 16 * Math.cos(2 * Math.PI * u), e: 18 } };
    }
  };
  function gaitItem(id) {
    var g = L.root, A = GA[id];
    S('rect', { x: 20, y: 18, width: 480, height: 512, rx: 12, class: 'pc' }, g);
    T(g, 36, 44, A.view === 'front' ? '正面观（患者右侧在画面左边）' : '侧面观（向右走）', { 'font-size': 12.5, class: 't-mut' });
    var gy = 462;
    S('line', { x1: 40, y1: gy, x2: 480, y2: gy, class: 'gnd' }, g);
    var dash = S('line', { x1: 40, y1: gy + 10, x2: 480, y2: gy + 10, class: 'gdash' }, g);
    var W = A.view === 'front' ? FrontWalker(g, 260, gy, 1.25) : SideWalker(g, 250, gy, 1.25);
    var stomp = S('path', { class: 'stomp', opacity: 0 }, g);
    var info = S('g', null, g);
    T(info, 520, 50, Sh.item(id).name, { 'font-size': 19, class: 't-b', fill: A.c });
    T(info, 520, 82, '病变部位', { 'font-size': 13, class: 't-mut' });
    T(info, 586, 82, A.site, { 'font-size': 14.5, class: 't-b' });
    var y = bullets(info, 520, 116, A.feat, 410, 14.5);
    T(info, 520, y + 14, '见于', { 'font-size': 13, class: 't-mut' });
    y = Sh.block(info, 560, y + 14, A.see, { size: 14, width: 370 }) + 14;
    S('rect', { x: 516, y: y, width: 270, height: Math.max(120, 520 - y), rx: 10, fill: 'var(--tipbg)', stroke: 'var(--tipline)' }, info);
    T(info, 530, y + 24, '为什么会这样走？', { 'font-size': 13.5, class: 't-b', fill: 'var(--stt)' });
    Sh.block(info, 530, y + 48, A.why, { size: 13.5, width: 244 });
    axis(g, 806, Math.max(y - 4, 300), A.mark);
    seq.ph = 0;
    seq.tick = function (t, dt) {
      if (A.view === 'front') { W(POSE[id](t)); dash.setAttribute('stroke-dashoffset', 0); return; }
      var per = id === 'festinating' ? lerp(1100, 560, Math.min(1, (t % 9000) / 7000)) : id === 'sensory' ? 1700 : 1400;
      if (id === 'festinating' && t % 9000 < 60) seq.ph = 0;
      seq.ph += dt / per;
      var P = POSE[id](seq.ph);
      W(P);
      dash.setAttribute('stroke-dashoffset', (seq.ph * 150).toFixed(1));
      if (id === 'sensory' || id === 'steppage') {
        var v = frac(seq.ph), hit = v < .08, ft = W.foot.Fh;
        if (hit) { var x = ft[0] * 1.25 + 250, yy = gy; stomp.setAttribute('d', 'M' + (x - 26) + ',' + (yy - 4) + ' l-12,-8 M' + (x - 22) + ',' + (yy - 14) + ' l-6,-12 M' + (x + 40) + ',' + (yy - 4) + ' l12,-8'); stomp.setAttribute('opacity', 1 - v / .08); } else stomp.setAttribute('opacity', 0);
      }
    };
  }

  var TABLE = '<h2>三种共济失调鉴别</h2><div class="tw"><table><tr><th></th><th>小脑性</th><th>感觉性</th><th>前庭性</th></tr>' +
    '<tr><td>病变</td><td>小脑半球（同侧肢体）、蚓部（躯干）</td><td>脊髓后索、周围神经深感觉</td><td>内耳前庭、前庭神经、前庭核</td></tr>' +
    '<tr><td>睁眼/闭眼</td><td>睁眼就不稳，闭眼不明显加重</td><td>睁眼可代偿，闭眼加重（Romberg 阳性）</td><td>闭眼加重，向患侧倾倒</td></tr>' +
    '<tr><td>特征体征</td><td>辨距不良、意向性震颤、轮替障碍、吟诗样语言、眼震、肌张力低</td><td>深感觉减退，踩棉花感，跺脚步态</td><td>眩晕、恶心呕吐、眼震，可伴耳鸣耳聋</td></tr>' +
    '<tr><td>指鼻试验</td><td>阳性</td><td>睁眼正常、闭眼不准</td><td>正常</td></tr></table></div>';
  var GT = '<h2>七种步态</h2><div class="tw"><table><tr><th>步态</th><th>病变</th><th>见于</th></tr>' +
    '<tr><td>偏瘫（划圈）</td><td>单侧锥体束</td><td>脑卒中</td></tr><tr><td>剪刀</td><td>双侧锥体束</td><td>脑瘫、痉挛性截瘫</td></tr>' +
    '<tr><td>慌张</td><td>黑质-纹状体</td><td>帕金森病</td></tr><tr><td>醉汉（宽基）</td><td>小脑</td><td>小脑病变、酒精中毒</td></tr>' +
    '<tr><td>感觉性共济失调（踵步）</td><td>脊髓后索</td><td>亚急性联合变性、脊髓痨</td></tr><tr><td>跨阈（垂足）</td><td>腓总神经</td><td>腓总神经麻痹</td></tr>' +
    '<tr><td>摇摆（鸭步）</td><td>骨盆带肌</td><td>进行性肌营养不良</td></tr></table></div>';
  function nameOf(id) { return ITEMS.filter(function (i) { return i.id === id; })[0].name; }
  function gaitHtml(id) { var A = GA[id]; return '<h2>' + nameOf(id) + '</h2><p><b>病变部位：</b>' + A.site + '</p><ul>' + A.feat.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p><b>见于：</b>' + A.see + '</p><div class="box tip"><b class="t">为什么</b>' + A.why + '</div>'; }
  var HTML = {
    cerebellum: '<h2>小脑的分区与症状</h2><div class="tw"><table><tr><th>部位</th><th>功能</th><th>病变表现</th></tr>' +
      '<tr><td>小脑半球</td><td>同侧肢体协调</td><td>同侧肢体共济失调：辨距不良、意向性震颤、轮替障碍；肌张力低；眼震；吟诗样（爆发性）语言</td></tr>' +
      '<tr><td>蚓部</td><td>躯干平衡</td><td>躯干共济失调：站立、坐位不稳，醉汉步态</td></tr>' +
      '<tr><td>绒球小结叶</td><td>平衡、眼动（与前庭联系）</td><td>平衡障碍、眼球震颤</td></tr></table></div>' +
      '<div class="box warn"><b class="t">易错</b>小脑病变体征在<b>同侧</b>（齿状核 → 红核、丘脑的交叉 + 皮质脊髓束的再交叉）。小脑性共济失调睁眼时就不稳，Romberg 征一般阴性。</div>',
    tests: '<h2>共济运动检查</h2><ul><li><b>指鼻试验</b>：小脑病变 → 指鼻不准（辨距不良）、越接近鼻尖越抖（意向性震颤）；感觉性共济失调睁眼正常、闭眼不准</li>' +
      '<li><b>跟膝胫试验</b>：抬腿把足跟放在对侧膝盖，沿胫骨下滑；小脑病变 → 摇晃不稳、偏离</li>' +
      '<li><b>快速轮替试验</b>：手掌手背快速交替；小脑病变 → 笨拙、节律不匀（轮替运动障碍）</li>' +
      '<li><b>反跳试验（Holmes）</b>：屈肘对抗阻力，突然松开 → 小脑病变者收不住，打到自己</li></ul>',
    romberg: TABLE + '<div class="box tip"><b class="t">一招分三家</b>Romberg 征（闭目难立征）阳性 = 闭眼后明显加重 → 深感觉障碍；小脑性睁眼就不稳；前庭性闭眼向患侧倾倒、伴眩晕眼震。</div>',
    hemiplegic: gaitHtml('hemiplegic'), scissor: gaitHtml('scissor'), festinating: gaitHtml('festinating'), cerebellar: gaitHtml('cerebellar'), sensory: gaitHtml('sensory'), steppage: gaitHtml('steppage'), waddling: gaitHtml('waddling') + '<p>Gowers 征的动画见 <a href="muscle.html#dmd">肌肉疾病页</a>。</p>'
  };
  Sh.mount({
    title: '共济失调与步态异常',
    sub: '小脑分区与同侧体征；指鼻、跟膝胫、轮替检查；Romberg 征区分小脑性、感觉性、前庭性；七种典型步态的行走动画与病变定位',
    items: ITEMS, defaultId: 'romberg', viewBox: '0 0 960 540',
    init: function (svg) { L.root = S('g', null, svg); Sh.onTick(tick); },
    render: render, quiz: QUIZ, table: GT + TABLE, tableName: '步态与共济失调'
  });
})();
