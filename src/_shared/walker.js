/* 共用“会动的人”：侧面 / 正面关节小人（步态页、运动障碍页共用）。样式在 walker.css */
(function () {
  'use strict';
  var S = window.Shell.S;
  var D = Math.PI / 180;
  function sn(a) { return Math.sin(a * D); } function cs(a) { return Math.cos(a * D); }
  function pl(p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L'); }
  function frac(x) { return x - Math.floor(x); }

  /* ---------- 公用：锥形肢体、鞋、手 ---------- */
  function T2(o, u, v) { return function (a, b) { return (o[0] + u[0] * a + v[0] * b).toFixed(1) + ',' + (o[1] + u[1] * a + v[1] * b).toFixed(1); }; }
  function limb(p, q, r0, r1) {   // 从 p 到 q 的锥形圆头肢体
    var a = Math.atan2(q[1] - p[1], q[0] - p[0]), c = Math.cos(a), s = Math.sin(a), P = T2(p, [c, s], [-s, c]), L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = (r0 + r1) / 2 * 1.04;
    return 'M' + P(0, -r0) + ' C' + P(L * .35, -m * 1.03) + ' ' + P(L * .7, -r1 * 1.06) + ' ' + P(L, -r1) + ' C' + P(L + r1 * 1.3, -r1) + ' ' + P(L + r1 * 1.3, r1) + ' ' + P(L, r1) + ' C' + P(L * .7, r1 * 1.12) + ' ' + P(L * .35, m * 1.05) + ' ' + P(0, r0) + ' C' + P(-r0 * 1.3, r0) + ' ' + P(-r0 * 1.3, -r0) + ' ' + P(0, -r0) + ' Z';
  }
  function handAt(e, h, k, up) {   // 沿前臂方向的手：掌、并拢的指、拇指
    var a = Math.atan2(h[1] - e[1], h[0] - e[0]), c = Math.cos(a), s = Math.sin(a), P = T2(h, [c * k, s * k], [-s * k * up, c * k * up]);
    return 'M' + P(-4, -3.6) + ' C' + P(2, -4.8) + ' ' + P(8, -4.6) + ' ' + P(13, -3) + ' C' + P(16.5, -2) + ' ' + P(17, 1.6) + ' ' + P(13.5, 2.6) + ' C' + P(9, 4.4) + ' ' + P(2, 4.4) + ' ' + P(-4, 3.6) + ' Z M' + P(0, -3) + ' C' + P(2.5, -7.6) + ' ' + P(8, -8.4) + ' ' + P(9.6, -6.6) + ' C' + P(9.6, -4.6) + ' ' + P(6, -4) + ' ' + P(3.5, -1.6) + ' Z';
  }
  var FILL = { skin: 'url(#g-skin)' };
  function fig(G, cls, r) { var g = S('g', { class: 'flat ' + cls }, G); g.style.filter = window.Shell.fx('vol', r || 3); return g; }

  /* ---------- 侧面行走小人（面向右，地面 y=0） ---------- */
  function SideWalker(g, x0, ground, s, o) {
    var G = S('g', { transform: 'translate(' + x0 + ',' + ground + ') scale(' + s + ')' }, g), AT = window.Atlas;
    var Lt = 84, Ls = 82, Lf = 30, Ltr = 108, Lu = 54, La = 50, Hr = 19;
    function armSet(cls) { var a = fig(G, cls); return { sk: S('path', { class: 'wk-skin' }, a), sl: S('path', { class: 'wk-shirt' }, a), hem: S('path', { class: 'wk-hem' }, a) }; }
    function legSet(cls) { var a = fig(G, cls); return { sock: S('path', { class: 'wk-sock' }, a), pant: S('path', { class: 'wk-pant' }, a), up: S('path', { class: 'wk-shoe' }, a), sole: S('path', { class: 'wk-sole' }, a) }; }
    var aB = armSet('wk-back'), lB = legSet('wk-back'), nk = S('path', { class: 'wk-skin flat' }, G), lF, hd;
    nk.style.filter = window.Shell.fx('vol', 3); lF = legSet('wk-front');
    var tg = fig(G, 'wk-front', 5), tr = S('path', { class: 'wk-shirt' }, tg), crease = S('path', { class: 'wk-crease' }, tg), col = S('path', { class: 'wk-hem' }, tg);
    hd = S('g', { class: 'flat' }, G);
    // 头（侧脸）。circle[1] 是睁开的眼，页面会用它做闭眼动画
    AT.headSide(hd);
    function leg(p) {
      var kn = [Lt * sn(p.h), Lt * cs(p.h)], ph = p.h - p.k, an = [kn[0] + Ls * sn(ph), kn[1] + Ls * cs(ph)], b = -ph + (p.a || 0);
      var dn = [7 * sn(ph), 7 * cs(ph)], fd = [cs(b), sn(b)];
      var heel = [an[0] + dn[0] - 9 * fd[0], an[1] + dn[1] - 9 * fd[1]], toe = [heel[0] + (Lf + 9) * fd[0], heel[1] + (Lf + 9) * fd[1]];
      return { kn: kn, an: an, heel: heel, toe: toe, fd: fd };
    }
    function drawLeg(q, L, hy, hip) {
      function m(p) { return [p[0], p[1] + hy]; }
      var kn = m(L.kn), an = m(L.an), cuff = [kn[0] + (an[0] - kn[0]) * .93, kn[1] + (an[1] - kn[1]) * .93], P = T2(m(L.heel), L.fd, [L.fd[1], -L.fd[0]]);
      q.pant.setAttribute('d', limb([hip[0], hip[1] - 3], kn, 14, 9.6) + limb(kn, cuff, 9.4, 7.2)); q.sock.setAttribute('d', limb(cuff, an, 4.8, 4.6));
      q.up.setAttribute('d', 'M' + P(-1.5, 2) + ' C' + P(-3, 7) + ' ' + P(-1.5, 13) + ' ' + P(2.5, 15.5) + ' L' + P(13.5, 15.5) + ' C' + P(19, 13.5) + ' ' + P(23, 10) + ' ' + P(30, 8.6) + ' C' + P(36.5, 7.6) + ' ' + P(40.5, 5.5) + ' ' + P(39.8, 2) + ' Z');
      q.sole.setAttribute('d', 'M' + P(-2, 2.8) + ' L' + P(40.2, 2.8) + ' C' + P(40.4, .6) + ' ' + P(38.5, 0) + ' ' + P(36, 0) + ' L' + P(1, 0) + ' C' + P(-1.6, 0) + ' ' + P(-2.4, 1) + ' ' + P(-2, 2.8) + ' Z');
    }
    var api = function (P) {
      var F = leg(P.F), B = leg(P.B), low = Math.max(F.heel[1], F.toe[1], B.heel[1], B.toe[1]), hy = -low;
      function m(q) { return [q[0], q[1] + hy]; }
      var hip = [0, hy]; drawLeg(lB, B, hy, hip); drawLeg(lF, F, hy, hip);
      var lean = P.lean || 0, sh = [hip[0] + Ltr * sn(lean), hip[1] - Ltr * cs(lean)], Q = T2(hip, [cs(lean), sn(lean)], [sn(lean), -cs(lean)]);
      tr.setAttribute('d', 'M' + Q(-15.5, -5) + ' C' + Q(-18, 10) + ' ' + Q(-13, 28) + ' ' + Q(-14.5, 46) + ' C' + Q(-16, 64) + ' ' + Q(-20, 82) + ' ' + Q(-16, 98) + ' C' + Q(-13, 109) + ' ' + Q(-7, 114) + ' ' + Q(1, 113.5) + ' C' + Q(10, 112) + ' ' + Q(16, 103) + ' ' + Q(18, 88) + ' C' + Q(20, 72) + ' ' + Q(16, 56) + ' ' + Q(15, 42) + ' C' + Q(14, 26) + ' ' + Q(18, 10) + ' ' + Q(15.5, -5) + ' C' + Q(6, -9) + ' ' + Q(-6, -9) + ' ' + Q(-15.5, -5) + ' Z');
      crease.setAttribute('d', 'M' + Q(-10, 8) + ' C' + Q(-4, 16) + ' ' + Q(4, 18) + ' ' + Q(12, 14) + ' M' + Q(-11, 30) + ' C' + Q(-5, 26) + ' ' + Q(0, 27) + ' ' + Q(5, 31) + ' M' + Q(14, 80) + ' C' + Q(10, 74) + ' ' + Q(6, 72) + ' ' + Q(2, 73)); col.setAttribute('d', 'M' + Q(-10, 111) + ' C' + Q(-5, 106) + ' ' + Q(5, 106) + ' ' + Q(10, 109.5));
      var na = lean + (P.head || 0) * .5; nk.setAttribute('d', limb([sh[0] - 2 * sn(lean), sh[1] + 3], [sh[0] + 21 * sn(na) - 3 * cs(na), sh[1] - 21 * cs(na) - 3 * sn(na)], 8.6, 7.4));
      var ht = lean + (P.head || 0), hc = [sh[0] + (Hr + 10) * sn(ht), sh[1] - (Hr + 10) * cs(ht)];
      hd.setAttribute('transform', 'translate(' + hc[0].toFixed(1) + ',' + hc[1].toFixed(1) + ') rotate(' + ht.toFixed(1) + ')');
      function arm(q, a) {
        var S0 = [sh[0], sh[1] + 5], el = [sh[0] + Lu * sn(a.s), sh[1] + Lu * cs(a.s)], ha = [el[0] + La * sn(a.s + a.e), el[1] + La * cs(a.s + a.e)], wr = [el[0] + (ha[0] - el[0]) * .86, el[1] + (ha[1] - el[1]) * .86], sl = [S0[0] + (el[0] - S0[0]) * .72, S0[1] + (el[1] - S0[1]) * .72], an = Math.atan2(el[1] - S0[1], el[0] - S0[0]), H = T2(sl, [Math.cos(an), Math.sin(an)], [-Math.sin(an), Math.cos(an)]);
        q.sk.setAttribute('d', limb(sl, el, 5.9, 5.4) + limb(el, wr, 5.4, 3.7) + handAt(el, wr, .92, a.e < 0 ? 1 : -1));
        q.sl.setAttribute('d', limb(S0, [S0[0] + (sl[0] - S0[0]) * .96, S0[1] + (sl[1] - S0[1]) * .96], 9.4, 8)); q.hem.setAttribute('d', 'M' + H(5, -6.6) + ' Q' + H(8, 0) + ' ' + H(5, 6.6));
      }
      arm(aB, P.aB); arm(aF, P.aF);
      api.foot = { F: m(F.toe), Fh: m(F.heel), B: m(B.toe) };
      api.loc = { hip: hip, sh: sh, head: hc, kF: m(F.kn), aF: m(F.an), kB: m(B.kn), aB: m(B.an) };   // 关节位置（人体自身坐标，未缩放）
    };
    var aF = armSet('wk-front');
    api.g = G; api.head = hd;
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
    var G = S('g', null, g), AT = window.Atlas;
    var Lg = 162, hw = 17, Ltr = 106, sw = 30, Lu = 56, La = 50, Hr = 20, H = 36;
    function legSet() { var a = fig(G, 'wk-front'); return { sock: S('path', { class: 'wk-sock' }, a), pant: S('path', { class: 'wk-pant' }, a), up: S('path', { class: 'wk-shoe' }, a), sole: S('path', { class: 'wk-sole' }, a) }; }
    function armSet() { var a = fig(G, 'wk-front'); return { sk: S('path', { class: 'wk-skin' }, a), sl: S('path', { class: 'wk-shirt' }, a), hem: S('path', { class: 'wk-hem' }, a) }; }
    var lR = legSet(), lL = legSet(), nk = S('path', { class: 'wk-skin flat' }, G), aR = armSet(), aL = armSet(), tg = fig(G, 'wk-front', 5), pel = S('path', { class: 'wk-pant' }, tg), tr = S('path', { class: 'wk-shirt' }, tg), crease = S('path', { class: 'wk-crease' }, tg), col = S('path', { class: 'wk-hem' }, tg), hd = S('g', { class: 'flat' }, G);
    nk.style.filter = window.Shell.fx('vol', 3);
    var PF = { cx: 0, top: -20.5, chin: 21, hw: 17, eyeY: -1, eyeX: 7.3, noseY: 7.2, mouthY: 12.4, mouthW: 5.4 };
    AT.faceBase(hd, PF, {}); AT.lips(hd, 0, 12.4, 5.2); AT.line(hd, 'M-5,12.6 Q0,13.6 5,12.600'.replace('12.600', '12.6'), '#6d2a26', .8, .9);
    var eo = [-1, 1].map(function (k) { return AT.eyeball(hd, k * 7.3, -1, 3.6, k); }), ec = [-1, 1].map(function (k) { return S('path', { d: 'M' + k * 3.8 + ',-.4 Q' + k * 7.3 + ',1.6 ' + k * 11 + ',-.6', class: 'eyec', opacity: 0 }, hd); });
    [-1, 1].forEach(function (k) { AT.brow(hd, k * 7.5, -5.8, 4.1, k); }); AT.faceHair(hd, PF);
    var api = function (P) {
      var ta = P.tilt || 0, px = P.dx || 0;
      var offR = [-hw * cs(ta), hw * sn(ta)], offL = [hw * cs(ta), -hw * sn(ta)];
      var py = -Lg * .98, legs = { R: [P.R, offR], L: [P.L, offL] };
      ['R', 'L'].forEach(function (k) { var q = legs[k][0], o = legs[k][1]; if ((q.lift || 0) < .03) { var dx = q.fx - (px + o[0]), need = -Math.sqrt(Math.max(0, Lg * Lg - dx * dx)) - o[1]; py = Math.max(py, need); } });
      var hip = { R: [px + offR[0], py + offR[1]], L: [px + offL[0], py + offL[1]] };
      function drawLeg(k, e) {
        var q = legs[k][0], hp = hip[k], ft = [q.fx, -(q.lift || 0) * H], mx = (hp[0] + ft[0]) / 2, my = (hp[1] + ft[1]) / 2, sd = k === 'R' ? -1 : 1;
        var d = Math.hypot(ft[0] - hp[0], ft[1] - hp[1]), bend = Math.sqrt(Math.max(0, Lg * Lg / 4 - d * d / 4)) * .45, out = sd * (q.kin ? -1 : 1), kn = [mx + out * bend, my], an = [ft[0], ft[1] - 9], cuff = [kn[0] + (an[0] - kn[0]) * .92, kn[1] + (an[1] - kn[1]) * .92], Z = T2(ft, [sd, 0], [0, -1]);
        e.pant.setAttribute('d', limb([hp[0], hp[1] - 2], kn, 14.5, 10.4) + limb(kn, cuff, 10.2, 8.2)); e.sock.setAttribute('d', limb(cuff, an, 5.4, 5.2));
        e.up.setAttribute('d', 'M' + Z(-7, 2) + ' C' + Z(-8, 8) + ' ' + Z(-6, 14) + ' ' + Z(-1.5, 15) + ' C' + Z(4, 15.5) + ' ' + Z(8, 12) + ' ' + Z(11, 8) + ' C' + Z(13.5, 5) + ' ' + Z(14, 3) + ' ' + Z(13.5, 2) + ' Z');
        e.sole.setAttribute('d', 'M' + Z(-7.6, 2.8) + ' L' + Z(14.2, 2.8) + ' C' + Z(14.6, .4) + ' ' + Z(13, 0) + ' ' + Z(11, 0) + ' L' + Z(-5.4, 0) + ' C' + Z(-7.6, 0) + ' ' + Z(-8, 1) + ' ' + Z(-7.6, 2.8) + ' Z');
      }
      drawLeg('R', lR); drawLeg('L', lL);
      pel.setAttribute('d', limb(hip.R, hip.L, 14, 14));
      var lean = P.lean || 0, sc = [px + Ltr * sn(lean), py - Ltr * cs(lean)];
      var ux = sn(lean), uy = -cs(lean), rx = cs(lean), ry = sn(lean), Q = T2([px, py], [rx, ry], [ux, uy]);
      tr.setAttribute('d', 'M' + Q(-9.5, Ltr + 11) + ' C' + Q(-20, Ltr + 9) + ' ' + Q(-34, Ltr + 7) + ' ' + Q(-36, Ltr - 8) + ' C' + Q(-34, 74) + ' ' + Q(-27, 48) + ' ' + Q(-27, 30) + ' C' + Q(-27.5, 16) + ' ' + Q(-31, 4) + ' ' + Q(-31, -8) + ' C' + Q(-12, -12) + ' ' + Q(12, -12) + ' ' + Q(31, -8) + ' C' + Q(31, 4) + ' ' + Q(27.5, 16) + ' ' + Q(27, 30) + ' C' + Q(27, 48) + ' ' + Q(34, 74) + ' ' + Q(36, Ltr - 8) + ' C' + Q(34, Ltr + 7) + ' ' + Q(20, Ltr + 9) + ' ' + Q(9.5, Ltr + 11) + ' C' + Q(4, Ltr + 5) + ' ' + Q(-4, Ltr + 5) + ' ' + Q(-9.5, Ltr + 11) + ' Z');
      crease.setAttribute('d', 'M' + Q(-24, 14) + ' C' + Q(-14, 20) + ' ' + Q(-6, 20) + ' ' + Q(0, 14) + ' M' + Q(25, 28) + ' C' + Q(16, 24) + ' ' + Q(10, 26) + ' ' + Q(5, 32) + ' M' + Q(-28, 84) + ' C' + Q(-22, 76) + ' ' + Q(-18, 74) + ' ' + Q(-12, 74) + ' M' + Q(28, 84) + ' C' + Q(22, 76) + ' ' + Q(18, 74) + ' ' + Q(12, 74)); col.setAttribute('d', 'M' + Q(-9.5, Ltr + 11) + ' C' + Q(-4, Ltr + 4) + ' ' + Q(4, Ltr + 4) + ' ' + Q(9.5, Ltr + 11));
      nk.setAttribute('d', limb([px + ux * (Ltr + 2), py + uy * (Ltr + 2)], [px + ux * (Ltr + 21), py + uy * (Ltr + 21)], 9.2, 7.6));
      var sR = [sc[0] - sw * cs(lean), sc[1] - sw * sn(lean)], sL = [sc[0] + sw * cs(lean), sc[1] + sw * sn(lean)];
      function arm(q, sh, a, side) {
        var e = [sh[0] + side * Lu * sn(a.abd), sh[1] + Lu * cs(a.abd)], an = a.abd - a.elb, h = [e[0] + side * La * sn(an), e[1] + La * cs(an)], S0 = [sh[0], sh[1] + 4], wr = [e[0] + (h[0] - e[0]) * .86, e[1] + (h[1] - e[1]) * .86], sl = [S0[0] + (e[0] - S0[0]) * .7, S0[1] + (e[1] - S0[1]) * .7], t = Math.atan2(e[1] - S0[1], e[0] - S0[0]), Z = T2(sl, [Math.cos(t), Math.sin(t)], [-Math.sin(t), Math.cos(t)]);
        q.sk.setAttribute('d', limb(sl, e, 6, 5.5) + limb(e, wr, 5.5, 3.8) + handAt(e, wr, .92, side)); q.sl.setAttribute('d', limb(S0, [S0[0] + (sl[0] - S0[0]) * .96, S0[1] + (sl[1] - S0[1]) * .96], 9.6, 8.2)); q.hem.setAttribute('d', 'M' + Z(5, -6.8) + ' Q' + Z(8, 0) + ' ' + Z(5, 6.8));
        return [e, h];
      }
      var pR = arm(aR, sR, P.aR || { abd: 8, elb: 10 }, -1), pL = arm(aL, sL, P.aL || { abd: 8, elb: 10 }, 1);
      var hc = [sc[0] + (Hr + 12) * sn(lean), sc[1] - (Hr + 12) * cs(lean)];
      hd.setAttribute('transform', 'translate(' + hc[0].toFixed(1) + ',' + hc[1].toFixed(1) + ') rotate(' + lean.toFixed(1) + ')');
      var closed = P.eyes === 'c'; eo.forEach(function (e) { e.setAttribute('opacity', closed ? 0 : 1); }); ec.forEach(function (e) { e.setAttribute('opacity', closed ? 1 : 0); });
      G.setAttribute('transform', 'translate(' + x0 + ',' + ground + ') scale(' + s + ') rotate(' + (P.rot || 0).toFixed(2) + ')');
      function w(q) { return [x0 + q[0] * s, ground + q[1] * s]; }
      api.pts = { sR: w(sR), eR: w(pR[0]), hR: w(pR[1]), sL: w(sL), eL: w(pL[0]), hL: w(pL[1]), head: w(hc) };
    };
    api.g = G; api.head = hd;
    return api;
  }

  // 仰卧的人（头在左、脸朝上）：hipX 固定髋的位置，floor 是床面；pose(P, lift) 摆姿势，at(关节名) 取页面坐标
  function Lying(g, hipX, floor, s, o) {
    var w = S('g', null, g), man = SideWalker(w, 0, 0, s, o || { nose: 1 }), tx = 0, ty = 0;
    return { man: man, g: w,
      pose: function (P, lift) { man(P); tx = hipX - man.loc.hip[1] * s; ty = floor - (17 + (lift || 0)) * s; w.setAttribute('transform', 'translate(' + tx.toFixed(1) + ',' + ty.toFixed(1) + ') rotate(-90)'); },
      at: function (k) { var q = man.loc[k]; return [tx + q[1] * s, ty - q[0] * s]; } };
  }
  window.Walker = { lying: Lying, side: SideWalker, front: FrontWalker, legCycle: legCycle };
})();
