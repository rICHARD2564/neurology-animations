/* 神经病学限时模拟卷：A1 20 + A2 40 + A3 10，倒计时、题号导航、标记、交卷评分、错题解析 */
(function () {
  'use strict';
  var B = window.BANK, Q = new URLSearchParams(location.search);
  var MODE = Q.has('shot') ? 'shot' : (Q.has('embed') ? 'embed' : 'full'), TOUR = Q.has('tour'), DEMO = MODE === 'shot' || TOUR;
  var KEY = 'neuro-mock-v1', LET = 'ABCDE', TITLE = '神经病学限时模拟卷';
  var SUB = '按机考题型组卷：A1 20 题、A2 40 题、A3 10 题，共 70 题；倒计时、题号导航、标记待查，交卷后按题型和专题统计，错题逐题解析并可跳回对应图解。题目来自本系列 ' + Object.keys(B.pages).length + ' 个页面的 ' + B.qs.length + ' 道自测题和病例题，均按第 9 版教材核对';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mmss(ms) { ms = Math.max(0, Math.round(ms / 1000)); var h = Math.floor(ms / 3600), m = Math.floor(ms % 3600 / 60), s = ms % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function pct(r, n) { return n ? Math.round(r / n * 100) : 0; }

  // ---------- 题库 ----------
  var QS = {}, POOL = { A1: [], A2: [] }, CASES = {}, CKEYS = [];
  B.qs.forEach(function (r) {
    var q = { id: r[0], t: r[1], p: r[2], code: r[3], src: r[4], q: r[5], o: r[6], a: r[7], why: r[8], ck: r[9] };
    QS[q.id] = q;
    if (q.t === 'A3') { if (!CASES[q.ck]) { CASES[q.ck] = []; CKEYS.push(q.ck); } CASES[q.ck].push(q.id); }
    else POOL[q.t].push(q.id);
  });
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // 抽 n 题：同一页面最多 cap 题；avoid 里的题排在最后（让三套固定卷尽量不重复）
  function pick(list, n, r, cap, avoid) {
    var fresh = shuffle(list.filter(function (id) { return !(avoid && avoid[id]); }), r);
    var old = shuffle(list.filter(function (id) { return avoid && avoid[id]; }), r);
    var order = fresh.concat(old), out = [], per = {};
    order.forEach(function (id) { if (out.length >= n) return; var p = QS[id].p; if ((per[p] || 0) >= cap) return; per[p] = (per[p] || 0) + 1; out.push(id); });
    order.forEach(function (id) { if (out.length < n && out.indexOf(id) < 0) out.push(id); });
    return out;
  }
  // A3：4 个病例，按 3 + 3 + 2 + 2 凑满 10 题
  function a3of(keys) { var plan = [3, 3, 2, 2], out = []; keys.forEach(function (k, i) { out = out.concat(CASES[k].slice(0, plan[i])); }); return out; }
  function sortByType(ids) { var o = { A1: 0, A2: 1, A3: 2 }; return ids.slice().sort(function (x, y) { return o[QS[x].t] - o[QS[y].t]; }); }
  var FIXED = (function () {
    var r = rng(20261226), u1 = {}, u2 = {}, ck = shuffle(CKEYS.slice(), r), out = [];
    for (var k = 0; k < 3; k++) {
      var a1 = pick(POOL.A1, 20, r, 2, u1), a2 = pick(POOL.A2, 40, r, 14, u2);
      a1.forEach(function (id) { u1[id] = 1; }); a2.forEach(function (id) { u2[id] = 1; });
      out.push(a1.concat(a2, a3of([0, 1, 2, 3].map(function (i) { return ck[(k * 4 + i) % ck.length]; }))));
    }
    return out;
  })();
  var PAPERS = [
    { id: 'p1', name: '模拟卷一', tag: '固定卷', desc: 'A1 20 + A2 40 + A3 10，共 70 题' },
    { id: 'p2', name: '模拟卷二', tag: '固定卷', desc: 'A1 20 + A2 40 + A3 10，共 70 题' },
    { id: 'p3', name: '模拟卷三', tag: '固定卷', desc: 'A1 20 + A2 40 + A3 10，共 70 题' },
    { id: 'rand', name: '随机组卷', tag: '每次不同', desc: '按考试题型随机抽 70 题，同一页面的题不扎堆' },
    { id: 'wrong', name: '错题重练', tag: '错题本', desc: '只做以前做错或没做的题；做对一次就移出错题本' },
    { id: 'a2', name: 'A2 病例题专练', tag: '专练', desc: '随机 40 道 A2 病例型题，练读题干、抓题眼' },
    { id: 'a3', name: 'A3 病例组题专练', tag: '专练', desc: '全部 ' + CKEYS.length + ' 个病例、' + CKEYS.reduce(function (s, k) { return s + CASES[k].length; }, 0) + ' 问，一个病例连问三题' }
  ];
  var PBYID = {}; PAPERS.forEach(function (p) { PBYID[p.id] = p; });
  function build(pid, seed) {
    var r = rng(seed);
    if (pid === 'p1' || pid === 'p2' || pid === 'p3') return FIXED[+pid[1] - 1].slice();
    if (pid === 'rand') return pick(POOL.A1, 20, r, 2).concat(pick(POOL.A2, 40, r, 14), a3of(shuffle(CKEYS.slice(), r).slice(0, 4)));
    if (pid === 'a2') return pick(POOL.A2, 40, r, 14);
    if (pid === 'a3') { var keys = shuffle(CKEYS.slice(), r), out = []; keys.forEach(function (k) { out = out.concat(CASES[k]); }); return out; }
    if (pid === 'wrong') {
      var ids = Object.keys(st.wrong).filter(function (id) { return QS[id]; });
      ids.sort(function (x, y) { return st.wrong[y] - st.wrong[x]; });
      ids = ids.slice(0, 70);
      // A3 同一病例的题放在一起
      var a3 = ids.filter(function (id) { return QS[id].t === 'A3'; }).sort(function (x, y) { return CKEYS.indexOf(QS[x].ck) - CKEYS.indexOf(QS[y].ck) || CASES[QS[x].ck].indexOf(x) - CASES[QS[y].ck].indexOf(y); });
      return sortByType(ids.filter(function (id) { return QS[id].t !== 'A3'; })).concat(a3);
    }
    return [];
  }

  // ---------- 存储与计时 ----------
  var st = load();
  function blank() { return { cur: null, hist: [], wrong: {}, pace: 60 }; }
  function load() { if (DEMO) return blank(); try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.hist && s.wrong) return s; } catch (e) { } return blank(); }
  function save() { if (DEMO) return; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  var manual = false, vt = 0;
  function now() { return manual ? vt : Date.now(); }
  function used(c) { return c.used + (c.run != null ? now() - c.run : 0); }
  function left(c) { return c.limit ? c.limit - used(c) : null; }

  // ---------- 界面 ----------
  var root = document.getElementById('app'), view = 'home', sel = 'p1', res = null, revTab = 'wrong', dlg = null;
  var PACES = [[0, '不限时'], [45, '每题 45 秒'], [60, '每题 1 分钟'], [90, '每题 1.5 分钟']];
  function paperCount(pid) { return pid === 'wrong' ? Math.min(70, Object.keys(st.wrong).length) : pid === 'a2' ? 40 : pid === 'a3' ? CKEYS.reduce(function (s, k) { return s + CASES[k].length; }, 0) : 70; }
  function best(pid) { var b = null; st.hist.forEach(function (h) { if (h.pid === pid && (b == null || h.right / h.n > b)) b = h.right / h.n; }); return b; }

  function header() {
    return '<header class="top"><h1>' + TITLE + '<small>' + esc(SUB) + '</small></h1><a class="home" href="./">← 全部图解</a></header>';
  }
  function fullLink() { return '<a id="full" href="' + location.href.split('?')[0].split('#')[0] + '#' + sel + '" target="_blank" rel="noopener">完整版 ↗</a>'; }

  function homeHTML() {
    var h = '';
    var c = st.cur;
    if (c && !c.done) {
      var na = Object.keys(c.ans).length;
      h += '<div class="mk-card mk-resume"><div class="mk-row" style="justify-content:space-between"><div><b>有一份未交卷的《' + esc(c.name) + '》</b><div class="mk-mut">已答 ' + na + ' / ' + c.ids.length + ' 题，用时 ' + mmss(used(c)) + (c.limit ? '，剩余 ' + mmss(left(c)) : '') + '</div></div><div class="mk-row"><button class="mk-btn pri" data-act="resume">继续作答</button><button class="mk-btn" data-act="drop">放弃这份</button></div></div></div>';
    }
    var nb = st.hist.length, bestAll = null; st.hist.forEach(function (x) { var v = x.right / x.n; if (bestAll == null || v > bestAll) bestAll = v; });
    h += '<div class="mk-card"><h2>选一套卷子</h2><div class="mk-hero"><div class="mk-stat"><b>' + nb + '</b><span>已交卷次数</span></div><div class="mk-stat"><b>' + (bestAll == null ? '—' : Math.round(bestAll * 100) + '%') + '</b><span>最好正确率</span></div><div class="mk-stat"><b>' + Object.keys(st.wrong).length + '</b><span>错题本里的题</span></div></div>';
    h += '<div class="mk-papers" style="margin-top:12px">' + PAPERS.map(function (p) {
      var n = paperCount(p.id), b = best(p.id), dis = p.id === 'wrong' && !n;
      return '<button class="mk-paper' + (p.id === sel ? ' on' : '') + '" data-act="sel" data-id="' + p.id + '"' + (dis ? ' disabled' : '') + '><span class="tag">' + p.tag + ' · #' + p.id + '</span><b>' + p.name + '</b><span class="mk-mut">' + esc(p.desc) + '</span><span class="best">' + (dis ? '暂无错题' : (b == null ? n + ' 题' : n + ' 题 · 最好 ' + Math.round(b * 100) + '%')) + '</span></button>';
    }).join('') + '</div>';
    var P = PBYID[sel], n = paperCount(sel);
    h += '<div class="mk-detail" id="mk-detail"><div class="mk-row" style="justify-content:space-between;align-items:flex-start"><div><b style="font-size:17px">' + P.name + '</b> <span class="mk-mut">' + n + ' 题</span><div class="mk-mut" style="margin-top:4px">' + esc(P.desc) + '。交卷前不显示答案，可随时标记、跳题；中途关闭页面，下次打开可继续。</div></div></div>';
    h += '<div class="mk-row" style="margin-top:10px"><span class="mk-mut">限时：</span><span class="mk-seg">' + PACES.map(function (x) { return '<button data-act="pace" data-v="' + x[0] + '" class="' + (st.pace === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</span><span class="mk-mut">' + (st.pace ? '共 ' + Math.round(n * st.pace / 60) + ' 分钟' : '只计时，不限时') + '</span></div>';
    h += '<div class="mk-row" style="margin-top:12px"><button class="mk-btn pri" data-act="start"' + (n ? '' : ' disabled') + '>开始答题</button>' + (c && !c.done ? '<span class="mk-mut">开始新卷会放弃未交卷的那份</span>' : '') + '</div></div></div>';
    // 历史
    if (st.hist.length) {
      h += '<div class="mk-card"><h2>交卷记录</h2><div class="mk-tw"><table class="mk-t"><tr><th>时间</th><th>试卷</th><th>得分</th><th>A1</th><th>A2</th><th>A3</th><th>用时</th><th></th></tr>' +
        st.hist.slice().reverse().slice(0, 10).map(function (x, i) {
          var d = new Date(x.ts), t = (d.getMonth() + 1) + '-' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2);
          function ty(k) { var v = x.byType[k]; return v && v[1] ? v[0] + '/' + v[1] : '—'; }
          return '<tr><td>' + t + '</td><td>' + esc(x.name) + '</td><td><b>' + x.right + '</b>/' + x.n + '（' + pct(x.right, x.n) + '%）</td><td>' + ty('A1') + '</td><td>' + ty('A2') + '</td><td>' + ty('A3') + '</td><td>' + mmss(x.used) + '</td><td>' + (x.ids ? '<button class="mk-btn" data-act="hist" data-i="' + (st.hist.length - 1 - i) + '">看解析</button>' : '') + '</td></tr>';
        }).join('') + '</table></div></div>';
    }
    h += '<div class="mk-card"><h2>说明</h2><ul style="margin:0;padding-left:20px">' +
      '<li>题型比例按本校机考：A1 型（单句型）20 题、A2 型（病例摘要型）40 题、A3 型（病例组型，一个病例连问 2～3 题）10 题，每题 1 分，选择题共 70 分。</li>' +
      '<li>题库共 ' + B.qs.length + ' 题：A1 ' + POOL.A1.length + '、A2 ' + POOL.A2.length + '、A3 ' + CKEYS.reduce(function (s, k) { return s + CASES[k].length; }, 0) + '（' + CKEYS.length + ' 个病例），来自本系列各页面的自测题、A2/A3 病例题和回忆原题；部分 A1 题为 4 个选项。</li>' +
      '<li>三套固定卷互不重复的 A1 题各 20 道，A2 题尽量错开；随机组卷每次重新抽题。</li>' +
      '<li>交卷后：分题型、分专题统计正确率；错题逐题显示答案、解析和题源，点“看图解 ↗”回到对应页面复习。做错的题自动进入错题本。</li>' +
      '<li>快捷键：数字 1～5 或字母 A～E 选答案，← → 翻题，F 标记，Enter 下一题。</li></ul>' +
      '<div class="mk-row" style="margin-top:10px"><button class="mk-btn" data-act="clear">清空全部记录</button><span class="mk-mut">记录只保存在本机浏览器里</span></div></div>';
    return h;
  }

  function secOf(c) { var s = {}; c.ids.forEach(function (id, i) { var t = QS[id].t; if (!s[t]) s[t] = [i, i]; s[t][1] = i; }); return s; }
  function qBody(c, i, review) {
    var q = QS[c.ids[i]], h = '';
    if (q.t === 'A3') {
      // 共用题干覆盖的题号
      var a = i, b = i; while (a > 0 && QS[c.ids[a - 1]].ck === q.ck) a--; while (b < c.ids.length - 1 && QS[c.ids[b + 1]].ck === q.ck) b++;
      h += '<div class="mk-case"><b>（' + (a + 1) + '～' + (b + 1) + ' 题共用题干）</b>' + esc(B.cases[q.ck]) + '</div>';
    }
    h += '<p class="mk-stem">' + (review ? '' : '<b>' + (i + 1) + '.</b> ') + esc(q.q) + '（　）</p><div class="mk-opts">';
    var my = c.ans[q.id];
    q.o.forEach(function (o, k) {
      var cls = '';
      if (review) { if (k === q.a) cls = ' right'; else if (k === my) cls = ' wrong'; }
      else if (k === my) cls = ' sel';
      h += review ? '<div class="mk-opt' + cls + '"><span class="L">' + LET[k] + '</span><span>' + esc(o) + '</span></div>'
        : '<button class="mk-opt' + cls + '" data-act="ans" data-k="' + k + '" aria-pressed="' + (k === my) + '"><span class="L">' + LET[k] + '</span><span>' + esc(o) + '</span></button>';
    });
    return h + '</div>';
  }
  function navHTML(c, mode) {
    var s = secOf(c), h = '', names = { A1: 'A1 型题', A2: 'A2 型题', A3: 'A3 型题' };
    ['A1', 'A2', 'A3'].forEach(function (t) {
      if (!s[t]) return;
      h += '<h4>' + names[t] + '（' + (s[t][0] + 1) + '～' + (s[t][1] + 1) + '）</h4><div class="mk-cells">';
      for (var i = s[t][0]; i <= s[t][1]; i++) {
        var id = c.ids[i], cls = 'mk-cell';
        if (mode === 'result') cls += c.ans[id] == null ? '' : (c.ans[id] === QS[id].a ? ' right' : ' wrong');
        else { if (c.ans[id] != null) cls += ' ans'; if (i === c.i) cls += ' cur'; }
        if (c.flag[id]) cls += ' flag';
        h += '<button class="' + cls + '" data-act="' + (mode === 'result' ? 'rj' : 'go') + '" data-i="' + i + '" title="第 ' + (i + 1) + ' 题">' + (i + 1) + '</button>';
      }
      h += '</div>';
    });
    h += mode === 'result' ? '<div class="mk-legend"><span><i style="background:var(--ok)"></i>对</span><span><i style="background:var(--lesion)"></i>错</span><span><i></i>未答</span><span><i style="background:var(--warn);border-radius:50%"></i>标记过</span></div>'
      : '<div class="mk-legend"><span><i style="background:var(--stt)"></i>已答</span><span><i></i>未答</span><span><i style="background:var(--warn);border-radius:50%"></i>标记</span><span><i style="outline:2px solid var(--acc)"></i>当前</span></div><div class="mk-keys">快捷键：1～5 / A～E 选答案，← → 翻题，F 标记，Enter 下一题</div>';
    return h;
  }
  function examHTML() {
    var c = st.cur, n = c.ids.length, na = Object.keys(c.ans).length, q = QS[c.ids[c.i]], paused = c.run == null;
    var h = '<div class="mk-bar"><span class="nm">' + esc(c.name) + '</span><span class="mk-timer' + (paused ? ' paused' : '') + '" id="mk-timer">' + timerText(c) + '</span><span class="mk-prog" title="已答 ' + na + ' / ' + n + '"><i style="width:' + pct(na, n) + '%"></i></span><span class="mk-mut">已答 ' + na + ' / ' + n + '</span>' +
      '<button class="mk-btn" data-act="pause">' + (paused ? '继续' : '暂停') + '</button><button class="mk-btn ok" data-act="submit">交卷</button></div>';
    if (paused) return h + '<div class="mk-card mk-pause"><h2>已暂停</h2><p class="mk-mut">计时已停止；题目暂时隐藏。</p><button class="mk-btn pri" data-act="pause">继续作答</button></div>';
    h += '<div class="mk-grid"><div class="mk-q"><div class="mk-qh"><b>第 ' + (c.i + 1) + ' / ' + n + ' 题</b><span class="mk-type ' + q.t + '">' + q.t + ' 型题</span>' + (c.flag[q.id] ? '<span class="mk-badge u" style="color:var(--warn)">已标记</span>' : '') + '</div>' + qBody(c, c.i, false) +
      '<div class="mk-qf"><button class="mk-btn" data-act="prev"' + (c.i ? '' : ' disabled') + '>← 上一题</button><button class="mk-btn mk-flag' + (c.flag[q.id] ? ' on' : '') + '" data-act="flag">' + (c.flag[q.id] ? '★ 已标记' : '☆ 标记') + '</button>' +
      (c.i < n - 1 ? '<button class="mk-btn pri" data-act="next">下一题 →</button>' : '<button class="mk-btn ok" data-act="submit">交卷</button>') + '</div></div>' +
      '<div class="mk-nav">' + navHTML(c, 'exam') + '</div></div>';
    return h;
  }
  function timerText(c) { return c.limit ? '⏱ ' + mmss(left(c)) : '⏱ ' + mmss(used(c)); }

  function ring(v) {
    var r = 54, L = 2 * Math.PI * r, col = v >= 0.8 ? 'var(--ok)' : v >= 0.6 ? 'var(--sym)' : 'var(--lesion)';
    return '<svg class="mk-ring" viewBox="0 0 132 132"><circle cx="66" cy="66" r="' + r + '" fill="none" stroke="var(--pan2)" stroke-width="14"/><circle cx="66" cy="66" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (L * v).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 66 66)"/><text x="66" y="74" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ink)">' + Math.round(v * 100) + '%</text></svg>';
  }
  function resultHTML() {
    var x = res, c = { ids: x.ids, ans: x.ans, flag: x.flag || {} }, n = x.n, v = x.right / n;
    var h = '<div class="mk-card"><div class="mk-score">' + ring(v) + '<div><div class="mk-mut">' + esc(x.name) + ' · 用时 ' + mmss(x.used) + (x.limit ? '（限时 ' + Math.round(x.limit / 60000) + ' 分钟）' : '') + '</div><div class="mk-big">' + x.right + ' <span style="font-size:20px;color:var(--mut)">/ ' + n + ' 分</span></div>' +
      '<div class="mk-bars">' + ['A1', 'A2', 'A3'].filter(function (t) { return x.byType[t] && x.byType[t][1]; }).map(function (t) { var r = x.byType[t][0], m = x.byType[t][1], w = r / m; return '<div class="mk-barrow"><b>' + t + ' 型</b><span class="tr"><i style="width:' + (w * 100).toFixed(0) + '%;background:' + (w >= .8 ? 'var(--ok)' : w >= .6 ? 'var(--sym)' : 'var(--lesion)') + '"></i></span><span>' + r + ' / ' + m + '（' + pct(r, m) + '%）</span></div>'; }).join('') + '</div></div></div>' +
      '<div class="mk-row" style="margin-top:12px"><button class="mk-btn pri" data-act="redo"' + (x.right < n ? '' : ' disabled') + '>重做本卷错题</button><button class="mk-btn" data-act="again">再来一套随机卷</button><button class="mk-btn" data-act="home">返回选卷</button></div></div>';
    // 专题
    var rows = Object.keys(x.byPage).map(function (p) { return [p, x.byPage[p][0], x.byPage[p][1]]; }).sort(function (a, b) { return a[1] / a[2] - b[1] / b[2] || b[2] - a[2]; });
    h += '<div class="mk-card" id="mk-topic"><h2>分专题正确率（从低到高）</h2><p class="mk-mut" style="margin:-4px 0 8px">点专题名打开对应图解；正确率低的先复习。</p><div class="mk-tw"><table class="mk-t"><tr><th>专题（题源页面）</th><th>题数</th><th>答对</th><th>正确率</th></tr>' +
      rows.map(function (r) { var w = r[1] / r[2]; return '<tr><td><a href="' + r[0] + '.html" target="_blank" rel="noopener">' + esc(B.pages[r[0]] || r[0]) + '</a></td><td>' + r[2] + '</td><td>' + r[1] + '</td><td class="mk-acc" style="color:' + (w >= .8 ? 'var(--ok)' : w >= .6 ? 'var(--sym)' : 'var(--lesion)') + '">' + pct(r[1], r[2]) + '%</td></tr>'; }).join('') + '</table></div></div>';
    // 答题卡 + 解析
    var wrong = [], all = [], flg = [], un = [];
    x.ids.forEach(function (id, i) { all.push(i); var a = x.ans[id]; if (a == null) un.push(i); if (a !== QS[id].a) wrong.push(i); if (c.flag[id]) flg.push(i); });
    var lists = { wrong: wrong, all: all, flag: flg, un: un }, tabs = [['wrong', '错题和未答', wrong.length], ['all', '全部', all.length], ['flag', '标记过', flg.length], ['un', '未答', un.length]];
    var L = lists[revTab] || wrong;
    h += '<div class="mk-card" id="mk-review"><h2>逐题解析</h2><div class="mk-nav" style="margin-bottom:12px">' + navHTML(c, 'result') + '</div><div class="mk-row" style="margin-bottom:6px"><span class="mk-seg">' + tabs.map(function (t) { return '<button data-act="tab" data-v="' + t[0] + '" class="' + (revTab === t[0] ? 'on' : '') + '">' + t[1] + ' ' + t[2] + '</button>'; }).join('') + '</span></div>';
    h += L.length ? L.map(function (i) {
      var id = x.ids[i], q = QS[id], a = x.ans[id], ok = a === q.a;
      var link = q.p + '.html' + (q.code ? '#' + q.code : '');
      return '<div class="mk-rev" id="rv' + i + '"><div class="mk-qh"><b>第 ' + (i + 1) + ' 题</b><span class="mk-type ' + q.t + '">' + q.t + '</span>' + (a == null ? '<span class="mk-badge u">未答</span>' : ok ? '<span class="mk-badge r">答对</span>' : '<span class="mk-badge w">答错：选了 ' + LET[a] + '</span>') + (c.flag[id] ? '<span class="mk-badge u" style="color:var(--warn)">标记过</span>' : '') + '</div>' +
        qBody(c, i, true) + '<div class="why"><b>答案 ' + LET[q.a] + '。</b>' + esc(q.why) + '</div><div class="src">题源：' + esc(B.pages[q.p] || q.p) + (q.src ? '（' + esc(q.src) + '）' : '') + ' · <a href="' + link + '" target="_blank" rel="noopener">看图解 ↗</a></div></div>';
    }).join('') : '<p class="mk-mut">这一栏没有题。</p>';
    return h + '</div>';
  }

  function render() {
    var body = view === 'exam' && st.cur ? examHTML() : view === 'result' && res ? resultHTML() : homeHTML();
    if (view === 'exam' && !st.cur) view = 'home';
    root.innerHTML = header() + '<div class="mk-wrap">' + body + '</div>' + fullLink() + (dlg ? dlgHTML() : '');
  }
  function dlgHTML() {
    var c = st.cur, n = c.ids.length, un = n - Object.keys(c.ans).length, fl = Object.keys(c.flag).filter(function (k) { return c.flag[k]; }).length;
    return '<div class="mk-dlg" data-act="dlgx"><div><h3>确认交卷？</h3><p>' + (un ? '还有 <b style="color:var(--lesion)">' + un + '</b> 题没答，' : '全部题目已作答，') + (fl ? '有 <b style="color:var(--warn)">' + fl + '</b> 题标记待查。' : '没有标记的题。') + '交卷后显示成绩和解析。</p><div class="mk-row"><button class="mk-btn ok" data-act="confirm">交卷</button><button class="mk-btn" data-act="dlgx">再检查一下</button></div></div></div>';
  }

  // ---------- 动作 ----------
  function goPaper(id) { if (!PBYID[id]) return; sel = id; if (view !== 'exam') { view = 'home'; res = null; } render(); var d = document.getElementById('mk-detail'); if (d && MODE === 'full' && !DEMO) d.scrollIntoView({ block: 'nearest' }); }
  function start(pid, ids) {
    var seed = Math.floor(Math.random() * 1e9) >>> 0; if (DEMO) seed = 7;
    ids = ids || build(pid, seed);
    if (!ids.length) return;
    var P = PBYID[pid] || { name: '错题重做' };
    st.cur = { pid: pid, name: P.name, ids: ids, ans: {}, flag: {}, i: 0, limit: st.pace ? ids.length * st.pace * 1000 : 0, used: 0, run: now(), done: false };
    view = 'exam'; res = null; dlg = null; save(); render(); window.scrollTo(0, 0);
  }
  function answer(k) { var c = st.cur, id = c.ids[c.i]; if (k >= QS[id].o.length) return; c.ans[id] = k; save(); render(); }
  function move(d) { var c = st.cur, j = c.i + d; if (j < 0 || j >= c.ids.length) return; c.i = j; save(); render(); }
  function jump(i) { st.cur.i = i; save(); render(); }
  function toggleFlag() { var c = st.cur, id = c.ids[c.i]; c.flag[id] = !c.flag[id]; if (!c.flag[id]) delete c.flag[id]; save(); render(); }
  function pause() { var c = st.cur; if (c.run == null) c.run = now(); else { c.used = used(c); c.run = null; } save(); render(); }
  function submit() {
    var c = st.cur; if (!c) return;
    c.used = used(c); c.run = null; c.done = true;
    var x = { pid: c.pid, name: c.name, ts: Date.now(), n: c.ids.length, right: 0, byType: {}, byPage: {}, used: c.used, limit: c.limit, ids: c.ids, ans: c.ans, flag: c.flag };
    c.ids.forEach(function (id) {
      var q = QS[id], ok = c.ans[id] === q.a;
      if (ok) x.right++;
      var t = x.byType[q.t] = x.byType[q.t] || [0, 0]; t[1]++; if (ok) t[0]++;
      var p = x.byPage[q.p] = x.byPage[q.p] || [0, 0]; p[1]++; if (ok) p[0]++;
      if (!ok) st.wrong[id] = (st.wrong[id] || 0) + 1; else if (c.pid === 'wrong' || c.pid === 'redo') delete st.wrong[id];
    });
    st.hist.push(x);
    // 只保留最近 12 次的逐题记录，更早的只留分数
    st.hist.forEach(function (h, i) { if (i < st.hist.length - 12) { delete h.ids; delete h.ans; delete h.flag; } });
    st.cur = null; res = x; revTab = x.right < x.n ? 'wrong' : 'all'; view = 'result'; dlg = null; save(); render(); window.scrollTo(0, 0);
  }
  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    var a = el.getAttribute('data-act');
    if (a === 'dlgx') { if (e.target !== el && el.classList.contains('mk-dlg')) return; dlg = null; render(); return; }
    if (a === 'sel') { goPaper(el.getAttribute('data-id')); if (MODE === 'full') history.replaceState(null, '', '#' + sel); }
    else if (a === 'pace') { st.pace = +el.getAttribute('data-v'); save(); render(); }
    else if (a === 'start') { if (st.cur && !st.cur.done && !DEMO && !confirm('开始新卷会放弃未交卷的《' + st.cur.name + '》，确定吗？')) return; start(sel); }
    else if (a === 'resume') { if (st.cur.run == null) st.cur.run = now(); view = 'exam'; save(); render(); }
    else if (a === 'drop') { if (!confirm('放弃这份未交卷的试卷？')) return; st.cur = null; save(); render(); }
    else if (a === 'ans') answer(+el.getAttribute('data-k'));
    else if (a === 'prev') move(-1);
    else if (a === 'next') move(1);
    else if (a === 'go') jump(+el.getAttribute('data-i'));
    else if (a === 'flag') toggleFlag();
    else if (a === 'pause') pause();
    else if (a === 'submit') { dlg = true; render(); }
    else if (a === 'confirm') submit();
    else if (a === 'tab') { revTab = el.getAttribute('data-v'); render(); var r = document.getElementById('mk-review'); if (r) r.scrollIntoView(); }
    else if (a === 'rj') { var i = +el.getAttribute('data-i'); if (!(res.ids[i] && document.getElementById('rv' + i))) { revTab = 'all'; render(); } var t = document.getElementById('rv' + i); if (t) t.scrollIntoView({ block: 'start' }); }
    else if (a === 'redo') { var ids = res.ids.filter(function (id) { return res.ans[id] !== QS[id].a; }); start('redo', ids); st.cur.name = res.name + ' · 错题重做'; render(); }
    else if (a === 'again') { sel = 'rand'; start('rand'); }
    else if (a === 'home') { view = 'home'; res = null; render(); window.scrollTo(0, 0); }
    else if (a === 'hist') { res = st.hist[+el.getAttribute('data-i')]; revTab = 'wrong'; view = 'result'; render(); window.scrollTo(0, 0); }
    else if (a === 'clear') { if (!confirm('清空全部交卷记录、错题本和未交卷的试卷？')) return; st = blank(); save(); render(); }
  });
  document.addEventListener('keydown', function (e) {
    if (view !== 'exam' || !st.cur || st.cur.run == null || dlg || e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
    var k = e.key.toLowerCase(), i = '12345'.indexOf(k); if (i < 0) i = 'abcde'.indexOf(k);
    if (i >= 0 && k.length === 1) { answer(i); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || (e.key === 'Enter' && tg !== 'BUTTON')) { move(1); e.preventDefault(); }
    else if (k === 'f') { toggleFlag(); e.preventDefault(); }
  });
  function tick() {
    var c = st.cur; if (view !== 'exam' || !c || c.run == null) return;
    var t = document.getElementById('mk-timer'); if (t) { t.textContent = timerText(c); t.classList.toggle('low', !!c.limit && left(c) < 5 * 60000); }
    if (c.limit && left(c) <= 0) { if (!DEMO) alert('时间到，自动交卷。'); submit(); }
  }
  setInterval(function () { if (!manual) tick(); }, 250);
  setInterval(function () { if (!manual && st.cur && st.cur.run != null) save(); }, 5000);
  window.addEventListener('hashchange', function () { goPaper(location.hash.slice(1)); });

  // ---------- 截图、录屏和直达接口 ----------
  var TOUR_MS = [6000, 6000, 6000, 6000, 6000, 5000, 5000];
  window.__items = PAPERS.map(function (p, i) { return { id: p.id, name: p.name, tourMs: TOUR_MS[i] }; });
  window.__meta = { title: TITLE, sub: SUB, tableName: '组卷规则', quiz: [] };
  window.Shell = { current: function () { return sel; }, go: goPaper };
  window.__manualClock = function () { manual = true; vt = 0; };
  // 演示：按预设节奏答题（约 3/4 答对），用于录屏和笔记截图
  function demoPick(i) { var q = QS[st.cur.ids[i]]; return i % 4 === 3 ? (q.a + 1) % q.o.length : q.a; }
  function demoFill() { var c = st.cur; c.ids.forEach(function (id, i) { if (c.ans[id] == null && i % 9 !== 5) c.ans[id] = demoPick(i); }); }
  window.__demo = function (stage) {
    st = blank(); sel = 'p1'; manual = true; vt = 0;
    if (stage === 'home') { view = 'home'; render(); return; }
    start('p1');
    var c = st.cur;
    for (var i = 0; i < 24; i++) c.ans[c.ids[i]] = demoPick(i);
    c.flag[c.ids[6]] = true; c.flag[c.ids[23]] = true;
    vt = 21 * 60000 + 35000;
    if (stage === 'exam') { c.i = 24; render(); return; }
    if (stage === 'a3') { for (i = 24; i < 62; i++) c.ans[c.ids[i]] = demoPick(i); vt = 52 * 60000 + 12000; c.i = 62; render(); return; }
    demoFill(); vt = 63 * 60000 + 48000; submit();
    if (stage === 'review') { var r = document.getElementById('mk-review'); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 8); }
  };
  var STEPS = [];
  if (TOUR) {
    var T = function (t, f) { STEPS.push([t, f]); };
    T(300, function () { st = blank(); goPaper('p1'); });
    T(1800, function () { goPaper('p2'); });
    T(3000, function () { goPaper('p1'); });
    T(4200, function () { start('p1'); });
    for (var k = 0; k < 6; k++) (function (k) {
      T(5600 + k * 1500, function () { answer(demoPick(k)); });
      if (k === 3) T(6000 + k * 1500, function () { toggleFlag(); });
      T(6300 + k * 1500, function () { move(1); });
    })(k);
    T(14800, function () { jump(20); });
    T(15800, function () { answer(demoPick(20)); });
    T(16600, function () { move(1); });
    T(17400, function () { answer(demoPick(21)); });
    T(18400, function () { jump(60); });
    T(19600, function () { answer(demoPick(60)); });
    T(20400, function () { move(1); });
    T(21300, function () { answer(demoPick(61)); });
    T(22400, function () { demoFill(); dlg = true; render(); });
    T(24600, function () { submit(); });
    T(28600, function () { var r = document.getElementById('mk-topic'); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 8); });
    T(32600, function () { var r = document.getElementById('mk-review'); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 8); });
    T(36400, function () { var r = document.getElementById('mk-review'); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY + 380); });
  }
  window.__advance = function (ms) {
    if (!manual) window.__manualClock();
    var t0 = vt; vt += ms;
    if (st.cur && st.cur.run != null && TOUR) st.cur.run -= ms * 90; // 录屏时倒计时加速显示
    STEPS.forEach(function (s) { if (s[0] > t0 && s[0] <= vt) s[1](); });
    tick();
  };

  var h0 = location.hash.slice(1);
  if (PBYID[h0]) sel = h0;
  if (st.cur && !st.cur.done) { st.cur.run = null; save(); }
  render();
})();
