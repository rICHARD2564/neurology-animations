/* 脑干三个水平的横断面示意（背侧在上、腹侧在下；与 CT 一致：患者右侧在画面左边）。
   结构按患者左侧（画面右侧，x>0）定义，右侧镜像。 */
var SECTIONS = (function () {
  var C = { mot: 'var(--mot)', dc: 'var(--dcml)', st: 'var(--stt)', cn: 'var(--cn)', ve: 'var(--vis)', cb: 'var(--cb)', sy: 'var(--sym)', rn: '#b0523a', sn: '#5d4a63', ol: 'var(--edge)' };
  function E(k, name, color, cx, cy, rx, ry, rot, lab) { return { k: k, name: name, color: color, el: 'ellipse', a: { cx: cx, cy: cy, rx: rx, ry: ry, transform: rot ? 'rotate(' + rot + ' ' + cx + ' ' + cy + ')' : null }, p: [cx, cy], lab: lab }; }
  function P(k, name, color, pts, closed, lab, stroke) { return { k: k, name: name, color: color, el: 'path', pts: pts, closed: closed, stroke: stroke, p: pts[Math.floor(pts.length / 2)], lab: lab }; }

  var L = {
    med: {
      title: '延髓（橄榄中部水平）', scale: 0.92,
      half: [[0, -78], [48, -86], [95, -96], [128, -84], [148, -52], [150, -15], [140, 18], [128, 38], [122, 54], [110, 80], [94, 104], [76, 116], [62, 128], [40, 139], [18, 136], [6, 126], [0, 120]],
      vent: [[-100, -97], [0, -79], [100, -97], [64, -126], [0, -142], [-64, -126]],
      ventLabel: [0, -112, '第四脑室'],
      st: [
        E('pyr', '锥体束', C.mot, 34, 116, 25, 16, 0, [150, 150]),
        E('ml', '内侧丘系', C.dc, 11, 50, 8, 38, 0, [150, 124]),
        E('mlf', '内侧纵束', C.cn, 9, -52, 6, 10, 0, null),
        E('xii', '舌下神经核', C.cn, 15, -71, 11, 7, 0, [40, -160]),
        P('xiiN', '舌下神经', C.cn, [[20, -64], [28, -24], [42, 36], [58, 92], [70, 120], [80, 148]], false, [150, 98], true),
        E('dmnx', '迷走背核', C.cn, 37, -77, 9, 6, 0, null),
        E('sol', '孤束核', C.cn, 56, -68, 8, 7, 0, null),
        E('vest', '前庭神经核', C.ve, 93, -77, 25, 10, 0, [150, -150]),
        E('icp', '绳状体', C.cb, 127, -50, 18, 24, -10, [168, -112]),
        E('sp5', '三叉脊束核', C.st, 121, -8, 14, 20, 0, [172, -62]),
        E('amb', '疑核', C.cn, 80, 8, 6.5, 8, 0, [172, -26]),
        E('symp', '交感纤维', C.sy, 95, 26, 5.5, 5.5, 0, [172, 8]),
        E('stt', '脊髓丘脑束', C.st, 110, 42, 14, 10, 0, [172, 42]),
        E('scb', '脊髓小脑束', C.cb, 141, 12, 6, 18, -8, null),
        P('ixx', 'Ⅸ/Ⅹ 神经根', C.cn, [[80, 12], [104, 30], [126, 46], [150, 58], [178, 66]], false, [178, 74], true),
        P('olive', '下橄榄核', C.ol, olive(74, 74, 25, 17), false, null, true)
      ],
      lesions: {
        dejerine: [[2, -86], [30, -88], [36, -42], [50, 36], [66, 104], [66, 132], [42, 142], [4, 132]],
        wallenberg: [[60, -93], [100, -98], [134, -86], [154, -50], [154, -10], [146, 24], [134, 50], [112, 58], [86, 44], [68, 12], [60, -40]]
      },
      dv: [-150, 140]
    },
    pons: {
      title: '脑桥下部（面神经丘水平）', scale: 0.87,
      half: [[0, -92], [10, -98], [24, -101], [38, -98], [56, -100], [82, -106], [108, -110], [138, -96], [164, -64], [176, -24], [170, 10], [158, 34], [150, 62], [130, 96], [100, 124], [60, 140], [24, 146], [0, 142]],
      vent: [[-110, -111], [0, -93], [110, -111], [70, -138], [0, -150], [-70, -138]],
      ventLabel: [0, -122, '第四脑室'],
      st: [
        { k: 'cst', name: '锥体束', color: C.mot, el: 'g', parts: [[30, 76, 13, 10], [58, 86, 13, 10], [42, 108, 12, 9], [76, 110, 11, 8], [96, 82, 10, 8]], p: [58, 92], lab: [176, 128] },
        E('ml', '内侧丘系', C.dc, 36, 14, 30, 8, 0, [184, 96]),
        E('stt', '脊髓丘脑束', C.st, 86, 8, 13, 9, 0, [196, 60]),
        E('vii', '面神经核', C.cn, 68, -10, 10, 9, 0, [196, 18]),
        P('viiG', '面神经', C.cn, [[66, -16], [46, -50], [20, -80], [16, -92], [30, -98], [36, -84], [60, -54], [104, -10], [150, 30], [186, 48]], false, [196, -18], true),
        E('vi', '展神经核', C.cn, 22, -74, 10, 10, 0, [20, -198]),
        P('viN', '展神经', C.cn, [[22, -64], [24, -24], [22, 40], [16, 110], [14, 150]], false, [24, 176], true),
        E('pprf', 'PPRF', C.cn, 14, -45, 8, 10, 0, [92, -176]),
        E('mlf', '内侧纵束', C.cn, 8, -82, 5, 8, 0, null),
        E('vest', '前庭神经核', C.ve, 88, -90, 24, 9, 0, [150, -150]),
        E('sp5', '三叉脊束核', C.st, 112, -46, 12, 16, 0, [196, -56]),
        E('symp', '交感纤维', C.sy, 100, -18, 5.5, 5.5, 0, null),
        E('mcp', '小脑中脚', C.cb, 150, -40, 13, 26, -14, [168, -112])
      ],
      lesions: {
        raymond: [[4, -96], [40, -102], [84, -108], [110, -112], [140, -98], [168, -62], [174, -26], [150, -8], [110, 20], [70, 24], [10, 24], [6, -40]],
        millard: [[18, 32], [60, 24], [110, 30], [162, 34], [152, 62], [130, 98], [98, 126], [58, 142], [20, 146], [12, 96]],
        foville: [[2, -98], [36, -102], [50, -66], [80, -30], [84, -4], [62, 12], [50, 40], [50, 66], [44, 144], [4, 146]],
        onehalf: [[-3, -96], [38, -102], [40, -60], [26, -32], [0, -32]],
        lockedin: [[-160, 30], [-100, 22], [0, 24], [100, 22], [160, 30], [134, 96], [98, 126], [42, 146], [0, 142], [-42, 146], [-98, 126], [-134, 96]]
      },
      basisLine: true,
      dv: [-160, 150]
    },
    mid: {
      title: '中脑（上丘水平）', scale: 0.94,
      half: [[0, -118], [22, -127], [44, -122], [60, -108], [86, -90], [108, -60], [120, -28], [128, 6], [138, 40], [126, 78], [98, 106], [64, 120], [38, 110], [22, 88], [10, 72], [0, 72]],
      vent: null,
      st: [
        { k: 'aq', name: '中脑导水管', color: 'var(--csf-edge)', el: 'ellipse', a: { cx: 0, cy: -70, rx: 8, ry: 11 }, p: [0, -70], lab: null, center: true },
        E('sc', '上丘', C.ol, 30, -105, 24, 13, 0, null),
        E('iii', '动眼神经核', C.cn, 11, -34, 10, 8, 0, [40, -168]),
        E('mlf', '内侧纵束', C.cn, 10, -19, 6, 5, 0, null),
        P('iiiN', '动眼神经', C.cn, [[14, -28], [24, -6], [30, 22], [24, 50], [16, 74], [10, 104]], false, [34, 150], true),
        E('rn', '红核', C.rn, 32, 4, 21, 21, 0, [172, -60]),
        P('sn', '黑质', C.sn, [[24, 58], [50, 46], [90, 30], [124, 18], [130, 30], [96, 44], [56, 62], [30, 70]], true, [176, 6]),
        P('crus', '大脑脚', C.mot, [[30, 74], [58, 66], [100, 48], [134, 36], [138, 62], [122, 92], [96, 108], [70, 116], [48, 112], [34, 98]], true, [170, 116]),
        E('ml', '内侧丘系', C.dc, 78, -10, 18, 7, -30, [172, -24]),
        E('stt', '脊髓丘脑束', C.st, 100, -38, 10, 8, -40, [168, -96])
      ],
      lesions: {
        weber: [[14, 40], [40, 54], [96, 34], [138, 30], [142, 62], [124, 96], [94, 114], [56, 124], [30, 108], [14, 84]],
        benedikt: [[8, -26], [34, -30], [70, -22], [96, -16], [100, 6], [104, 26], [78, 46], [50, 60], [26, 66], [10, 46], [6, 10]]
      },
      dv: [-150, 140]
    }
  };
  // 下橄榄核：向内侧开口的皱褶“C”形
  function olive(cx, cy, rx, ry) {
    var pts = [];
    for (var i = 0; i <= 26; i++) {
      var a = (-145 + 290 * i / 26) * Math.PI / 180;
      var w = 1 + 0.13 * Math.sin(i * 2.1);
      pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
    }
    return pts;
  }

  // 绘制：返回 {g, el:{key_side}, lab:{key_side}, lesion(side,key)}
  function draw(parent, level, o) {
    var Sh = window.Shell, S = Sh.S, sm = Sh.smooth;
    var D = L[level];
    var g = S('g', { transform: 'translate(' + o.x + ',' + o.y + ') scale(' + (D.scale || o.s) + ')', class: 'sec' }, parent);
    var full = D.half.concat(Sh.mirror(D.half, 0).reverse().slice(1, -1));
    if (D.vent) {
      S('path', { d: sm(D.vent, true, .9), class: 'csf' }, g);
    }
    S('path', { d: sm(full, true, .85), class: 'tis' }, g);
    if (D.basisLine) {
      S('path', { d: 'M-156,26 C-80,16 80,16 156,26', class: 'sec-line' }, g);
      for (var i = 0; i < 6; i++) { var yy = 44 + i * 16; S('path', { d: 'M' + (-128 + i * 4) + ',' + yy + ' C-40,' + (yy - 6) + ' 40,' + (yy - 6) + ' ' + (128 - i * 4) + ',' + yy, class: 'sec-fib' }, g); }
    }
    S('line', { x1: 0, y1: D.dv[0] + 26, x2: 0, y2: D.dv[1] - 6, class: 'sec-mid' }, g);
    var el = {}, lab = {}, pts = {};
    ['L', 'R'].forEach(function (side) {
      var sg = S('g', { transform: side === 'R' ? 'scale(-1,1)' : null }, g);
      D.st.forEach(function (st) {
        if (st.center && side === 'R') return;
        var e;
        if (st.el === 'ellipse') e = S('ellipse', st.a, sg);
        else if (st.el === 'g') { e = S('g', null, sg); st.parts.forEach(function (q) { S('ellipse', { cx: q[0], cy: q[1], rx: q[2], ry: q[3] }, e); }); }
        else e = S('path', { d: sm(st.pts, st.closed, st.closed ? .9 : 1) }, sg);
        e.setAttribute('class', 'st' + (st.stroke ? ' st-line' : '') + (st.center ? ' st-csf' : ''));
        e.style.setProperty('--c', st.color);
        el[st.k + '_' + side] = e;
        pts[st.k + '_' + side] = [side === 'R' ? -st.p[0] : st.p[0], st.p[1]];
      });
    });
    // 标签（不随镜像翻转）
    var lg = S('g', { class: 'sec-labs' }, g);
    ['L', 'R'].forEach(function (side) {
      D.st.forEach(function (st) {
        if (!st.lab) return;
        var sx = side === 'R' ? -1 : 1;
        var lx = st.lab[0] * sx, ly = st.lab[1], px = st.p[0] * sx, py = st.p[1];
        var lg2 = S('g', { opacity: 0, class: 'sec-lab' }, lg);
        S('line', { x1: px, y1: py, x2: lx - 4 * sx, y2: ly - 5, class: 'lead' }, lg2);
        var t = Sh.T(lg2, lx, ly, st.name, { 'font-size': 15, 'text-anchor': sx > 0 ? 'start' : 'end', class: 'halo' });
        lab[st.k + '_' + side] = lg2;
      });
    });
    if (D.ventLabel) Sh.T(g, D.ventLabel[0], D.ventLabel[1], D.ventLabel[2], { 'font-size': 13, 'text-anchor': 'middle', class: 't-mut' });
    var les = S('g', null, g);
    function lesion(key, side) {
      les.innerHTML = '';
      if (!key || !D.lesions[key]) return null;
      var p = D.lesions[key];
      var bil = key === 'lockedin';
      var path = S('path', { d: sm(bil || side === 'L' ? p : Sh.mirror(p, 0), true, .8), class: 'les' }, les);
      return path;
    }
    return { g: g, el: el, lab: lab, pts: pts, lesion: lesion, def: D };
  }
  return { draw: draw, defs: L };
})();
