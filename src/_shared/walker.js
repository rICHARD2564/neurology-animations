/* 共用“会动的人”：侧面 / 正面关节小人（步态页、运动障碍页共用）。样式在 walker.css */
(function () {
  'use strict';
  var S = window.Shell.S;
  var D = Math.PI / 180;
  function sn(a) { return Math.sin(a * D); } function cs(a) { return Math.cos(a * D); }
  function pl(p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L'); }
  function frac(x) { return x - Math.floor(x); }

  /* ---------- 侧面行走小人（面向右，地面 y=0） ---------- */
  function SideWalker(g, x0, ground, s, o) {
    var G = S('g', { transform: 'translate(' + x0 + ',' + ground + ') scale(' + s + ')' }, g);
    var Lt = 84, Ls = 82, Lf = 30, Ltr = 108, Lu = 54, La = 50, Hr = 19;
    function pth(cls, w) { return S('path', { class: 'wl ' + cls, 'stroke-width': w }, G); }
    var aB = pth('shirtB', 13), hB = S('circle', { r: 7.5, class: 'headc' }, G), lB = pth('pantB', 18), fB = S('path', { class: 'shoe' }, G);
    var nk = pth('neck', 12), tr = pth('shirt', 34), hd = S('g', null, G);
    S('circle', { cx: 0, cy: 0, r: Hr, class: 'headc' }, hd); S('path', { d: 'M-18,6 C-22,-14 -4,-24 12,-17 C4,-12 -6,-6 -18,6 Z', class: 'hair' }, hd); S('circle', { cx: 9, cy: -2, r: 2.4, fill: '#222' }, hd);
    if (o && o.nose) S('path', { d: 'M17.5,-3 L25,6 L16.5,8.5', class: 'headc', 'stroke-linejoin': 'round' }, hd);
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
      nk.setAttribute('d', pl([sh, [sh[0] + 22 * sn(lean + (P.head || 0) * .5), sh[1] - 22 * cs(lean + (P.head || 0) * .5)]]));
      var ht = lean + (P.head || 0), hc = [sh[0] + (Hr + 10) * sn(ht), sh[1] - (Hr + 10) * cs(ht)];
      hd.setAttribute('transform', 'translate(' + hc[0].toFixed(1) + ',' + hc[1].toFixed(1) + ') rotate(' + ht.toFixed(1) + ')');
      function arm(path, hand, a) { var el = [sh[0] + Lu * sn(a.s), sh[1] + Lu * cs(a.s)], ha = [el[0] + La * sn(a.s + a.e), el[1] + La * cs(a.s + a.e)]; path.setAttribute('d', pl([sh, el, ha])); hand.setAttribute('cx', ha[0].toFixed(1)); hand.setAttribute('cy', ha[1].toFixed(1)); }
      arm(aB, hB, P.aB); arm(aF, hF, P.aF);
      api.foot = { F: m(F.toe), Fh: m(F.heel), B: m(B.toe) };
      api.loc = { hip: hip, sh: sh, head: hc, kF: m(F.kn), aF: m(F.an), kB: m(B.kn), aB: m(B.an) };   // 关节位置（人体自身坐标，未缩放）
    };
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
    var G = S('g', null, g);
    var Lg = 162, hw = 17, Ltr = 106, sw = 30, Lu = 56, La = 50, Hr = 20, H = 36;
    function pth(cls, w) { return S('path', { class: 'wl ' + cls, 'stroke-width': w }, G); }
    var legR = pth('pantF', 20), legL = pth('pantF', 20), shR = S('ellipse', { rx: 14, ry: 7, class: 'shoe' }, G), shL = S('ellipse', { rx: 14, ry: 7, class: 'shoe' }, G);
    var nk = S('path', { class: 'wl neck', 'stroke-width': 13 }, G), pel = pth('pantF', 24), tr = S('path', { class: 'torso' }, G), aR = pth('shirt', 13), aL = pth('shirt', 13), hR = S('circle', { r: 8, class: 'headc' }, G), hL = S('circle', { r: 8, class: 'headc' }, G);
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
      var ux = sn(lean), uy = -cs(lean), rx = cs(lean), ry = sn(lean), Q = function (a, b) { return (px + rx * a + ux * b).toFixed(1) + ',' + (py + ry * a + uy * b).toFixed(1); };
      tr.setAttribute('d', 'M' + Q(-9, Ltr + 11) + ' C' + Q(-20, Ltr + 9) + ' ' + Q(-35, Ltr + 7) + ' ' + Q(-37, Ltr - 8) + ' C' + Q(-33, 72) + ' ' + Q(-23, 48) + ' ' + Q(-24, 30) + ' C' + Q(-25, 16) + ' ' + Q(-29, 4) + ' ' + Q(-28, -7) + ' L' + Q(28, -7) + ' C' + Q(29, 4) + ' ' + Q(25, 16) + ' ' + Q(24, 30) + ' C' + Q(23, 48) + ' ' + Q(33, 72) + ' ' + Q(37, Ltr - 8) + ' C' + Q(35, Ltr + 7) + ' ' + Q(20, Ltr + 9) + ' ' + Q(9, Ltr + 11) + ' Z');
      nk.setAttribute('d', pl([[px + ux * (Ltr + 4), py + uy * (Ltr + 4)], [px + ux * (Ltr + 20), py + uy * (Ltr + 20)]]));
      var sR = [sc[0] - sw * cs(lean), sc[1] - sw * sn(lean)], sL = [sc[0] + sw * cs(lean), sc[1] + sw * sn(lean)];
      function arm(path, hand, sh, a, side) { var e = [sh[0] + side * Lu * sn(a.abd), sh[1] + Lu * cs(a.abd)], an = a.abd - a.elb, h = [e[0] + side * La * sn(an), e[1] + La * cs(an)]; path.setAttribute('d', pl([sh, e, h])); hand.setAttribute('cx', h[0].toFixed(1)); hand.setAttribute('cy', h[1].toFixed(1)); return [e, h]; }
      var pR = arm(aR, hR, sR, P.aR || { abd: 8, elb: 10 }, -1), pL = arm(aL, hL, sL, P.aL || { abd: 8, elb: 10 }, 1);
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
