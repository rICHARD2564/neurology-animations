// 界面：工具栏、目录检索、结构详情、病例测验
(function () {
  const A = window.APP, S = window.S, CASES = window.CASES, BR = window.BR, st = A.st;
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const short = id => S[id].zh.split('（')[0];
  const EMPTY = $('#info').innerHTML;

  // ---------- 面板标签页 ----------
  let curTab = 'info';
  function tab(t) {
    curTab = t;
    $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
    $$('.pane').forEach(p => p.classList.toggle('on', p.id === t));
    if (t === 'quiz' && !Q.cur) nextQ();
  }
  $('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.t); };

  // ---------- 图层与工具 ----------
  const LAYERS = [['hemiL', '左半球', '#f2a65a'], ['hemiR', '右半球', '#5fb3d9'], ['cb', '小脑', '#e39a8f'], ['stem', '脑干', '#d4a073'],
    ['deep', '深部核团', '#7fd1b9'], ['vent', '脑室', '#4aa8ff'], ['vessel', '动脉', '#ff5a5f'], ['visual', '视觉通路', '#ffd43b'], ['cn', '脑神经', '#8fe388']];
  function drawTools() {
    $('#tools').innerHTML = LAYERS.map(([k, n, c]) => `<button class="chip" data-l="${k}" aria-pressed="${!!st.layers[k]}" style="--c:${c}"><i></i>${n}</button>`).join('') +
      `<button class="chip" data-x aria-pressed="${st.xray}">透视皮质</button><button class="chip" data-lb aria-pressed="${st.labels}">名称标签</button><button class="chip" data-rot aria-pressed="${A.ctl.autoRotate}">自动旋转</button>`;
  }
  $('#tools').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) { A.setLayer(b.dataset.l, !st.layers[b.dataset.l]); if (b.dataset.l === 'cn' && st.layers.cn) A.view('bottom'); }
    else if ('x' in b.dataset) A.setX(!st.xray);
    else if ('lb' in b.dataset) A.setLabels(!st.labels);
    else if ('rot' in b.dataset) A.ctl.autoRotate = !A.ctl.autoRotate;
    drawTools();
  };
  A.onLayers = drawTools;

  $('#views').insertAdjacentHTML('beforeend', [['left', '左侧'], ['right', '右侧'], ['top', '上面'], ['bottom', '底面'], ['front', '前面'], ['back', '后面']]
    .map(([k, n]) => `<button data-v="${k}">${n}</button>`).join(''));
  $('#views').onclick = e => { const b = e.target.closest('button'); if (b) A.view(b.dataset.v); };

  const sl = $('#sl');
  sl.insertAdjacentHTML('beforebegin', [['none', '无'], ['axial', '水平'], ['coronal', '冠状'], ['sagittal', '矢状']].map(([k, n]) => `<button data-s="${k}">${n}</button>`).join(''));
  function drawSlice() { $$('#slice button').forEach(b => b.classList.toggle('on', b.dataset.s === st.slice)); sl.disabled = st.slice === 'none'; sl.style.opacity = st.slice === 'none' ? 0.4 : 1; }
  $('#slice').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const s = b.dataset.s, def = { axial: 55, coronal: 53, sagittal: 50 }[s];
    if (def != null) sl.value = def;
    A.setSlice(s, def); drawSlice();
  };
  sl.oninput = () => A.setSliceV(+sl.value);

  const LEG = { anat: ['frontal', 'parietal', 'temporal', 'occipital', 'limbic', 'insula'], func: BR.FUNCS.filter(Boolean), vasc: ['aca', 'mca', 'pca'] };
  function drawLegend() { $('#legend').innerHTML = LEG[st.mode].map(id => `<button data-id="${id}" style="--c:${S[id].c}"><i></i>${esc(short(id))}</button>`).join(''); }
  $('#legend').onclick = e => { const b = e.target.closest('button'); if (b && !st.hideName) { A.select(b.dataset.id, { focus: true }); if (curTab === 'list') tab('info'); } };
  $('#modes').onclick = e => { const b = e.target.closest('button'); if (b) A.setMode(b.dataset.m); };
  A.onMode = m => { $$('#modes button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); drawLegend(); };

  // ---------- 结构详情 ----------
  const SIDE = { L: '左侧', R: '右侧', M: '中线' };
  function info(id, o) {
    const box = $('#info');
    if (!id) { box.innerHTML = EMPTY; return; }
    if (st.hideName) { box.innerHTML = '<div class="empty"><h2>答题中</h2><p>作答后即可查看这个结构的详情。</p></div>'; return; }
    const d = S[id], v = !!d.vessel, side = o && SIDE[o.side];
    const T = v ? ['走行', '供血范围', '来源与侧支'] : d.nerve ? ['出脑与出颅', '纤维成分与功能', '相关核团'] : ['位置', '主要功能', '血液供应'];
    const rel = CASES.map((c, i) => c.a === id ? i : -1).filter(i => i >= 0);
    box.innerHTML = `<div class="hd" style="--c:${d.c}"><i></i><div><h2>${esc(d.zh)}</h2><p class="en">${esc(d.en)}</p></div></div>
      <span class="grp">${esc(d.g)}</span> ${d.kind ? `<span class="grp">${esc(d.kind)}</span>` : ''} ${side ? `<span class="grp">点选位置：${side}</span>` : ''}
      <dl><dt>${T[0]}</dt><dd>${esc(d.loc)}</dd><dt>${T[1]}</dt><dd>${esc(d.fn)}</dd><dt>${T[2]}</dt><dd>${esc(d.nerve ? d.nuc : d.blood)}</dd></dl>
      <h3>${v ? '闭塞或病变表现' : '损伤表现'}</h3><ul>${d.lesion.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>相关疾病</h3><p style="margin:0">${esc(d.dz)}</p>
      <p class="tip"><b>记忆要点</b>${esc(d.tip)}</p>
      <div class="acts"><button class="pri" data-a="focus">在模型中定位</button>${rel.length ? `<button data-a="case" data-i="${rel[0]}">练习相关病例（${rel.length}）</button>` : ''}</div>
      <div class="acts"><button data-a="md">复制 Markdown 笔记</button><a class="obs" href="${esc(MD.obsidianUrl(id))}">在 Obsidian 中打开</a></div>`;
  }
  $('#info').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'focus' && st.sel) A.focus(st.sel);
    if (b.dataset.a === 'case') { setKind('case'); startCase(+b.dataset.i); tab('quiz'); }
    if (b.dataset.a === 'md' && st.sel) {
      const t = b.textContent, done = m => { b.textContent = m; setTimeout(() => { b.textContent = t; }, 1800); };
      (navigator.clipboard ? navigator.clipboard.writeText(MD.note(st.sel)) : Promise.reject()).then(() => done('已复制，可粘贴到 Obsidian'), () => done('复制失败'));
    }
  };

  // ---------- 目录与搜索 ----------
  const GROUPS = ['脑叶', '功能区', '脑血管', '基底节与间脑', '边缘系统', '白质与脑室', '脑干与小脑', '脑神经', '视觉通路'];
  const CN_ORDER = ['cn1', 'on', 'cn3', 'cn4', 'cn5', 'cn6', 'cn7', 'cn8', 'cn9', 'cn10', 'cn11', 'cn12'];
  const hay = {}; for (const id in S) hay[id] = [S[id].zh, S[id].en, S[id].loc, S[id].fn, S[id].nuc || '', S[id].dz, S[id].lesion.join(' ')].join(' ').toLowerCase();
  function drawList() {
    const q = $('#q').value.trim().toLowerCase(); let html = '';
    for (const g of GROUPS) {
      const ids = (g === '脑神经' ? CN_ORDER : Object.keys(S).filter(id => S[id].g === g)).filter(id => !q || hay[id].includes(q));
      if (!ids.length) continue;
      html += `<div class="gl"><h4>${g}</h4>${ids.map(id => `<button class="it${id === st.sel ? ' on' : ''}" data-id="${id}" style="--c:${S[id].c}"><i></i><span>${esc(S[id].zh)}</span><small>${esc(S[id].en)}</small></button>`).join('')}</div>`;
    }
    $('#gl').innerHTML = html || `<p class="empty">没有找到与“${esc(q)}”相关的结构。</p>`;
  }
  $('#q').oninput = drawList;
  $('#gl').onclick = e => { const b = e.target.closest('button'); if (b && !st.hideName) { A.select(b.dataset.id, { focus: true }); tab('info'); } };

  let ready = false;
  A.onSelect = (id, o) => {
    info(id, o); $$('#gl .it').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    $('#full').href = location.pathname + (id ? '#' + id : '');
    if (ready && id && !st.hideName && location.hash.slice(1) !== id) { try { location.replace('#' + id); } catch (er) { } }
  };
  const hashId = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (er) { return ''; } };
  window.addEventListener('hashchange', () => { const id = hashId(); if (ready && S[id] && id !== st.sel && !st.hideName) { A.select(id, { focus: true }); tab('info'); } });

  // ---------- 模型上的点击与悬停 ----------
  let down = null, last = 0;
  const tip = $('#tip');
  A.canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; tip.style.display = 'none'; });
  A.canvas.addEventListener('pointerup', e => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
    if (moved > 6 || st.hideName) return;
    const h = A.hit(e);
    if (h) { A.select(h.id, { p: h.p, side: h.side }); if (curTab === 'list') tab('info'); }
    else A.select(null);
  });
  A.canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons) { tip.style.display = 'none'; return; }
    const now = performance.now(); if (now - last < 60) return; last = now;
    const h = A.hit(e);
    if (h && !(st.hideName && h.id === st.sel)) {
      const r = $('#stage').getBoundingClientRect();
      tip.textContent = S[h.id].zh; tip.style.display = 'block';
      tip.style.left = (e.clientX - r.left + 14) + 'px'; tip.style.top = (e.clientY - r.top + 12) + 'px';
    } else tip.style.display = 'none';
  });
  A.canvas.addEventListener('pointerleave', () => { tip.style.display = 'none'; });

  // ---------- 测验 ----------
  const Q = { kind: 'case', cur: null, ok: 0, n: 0, streak: 0, best: 0, done: false };
  try { Q.best = JSON.parse(localStorage.getItem('brain3d-quiz') || '{}').best || 0; } catch (e) { }
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  function setKind(k) { Q.kind = k; $$('.qk button').forEach(x => x.classList.toggle('on', x.dataset.k === k)); }
  function nextQ() { if (Q.kind === 'case') startCase(Math.floor(Math.random() * CASES.length)); else startId(); }
  function startCase(i) {
    const c = CASES[i];
    Q.cur = { type: 'case', a: c.a, opts: shuffle([c.a].concat(c.o)), q: c.q, why: c.why }; Q.done = false;
    $('#legend').style.visibility = ''; A.select(null); drawQ();
  }
  function startId() {
    const ids = Object.keys(S).filter(id => !['acom', 'pcom', 'lsa', 'fornix'].includes(id));
    const a = ids[Math.floor(Math.random() * ids.length)];
    const same = shuffle(ids.filter(x => x !== a && S[x].g === S[a].g)), other = shuffle(ids.filter(x => x !== a && S[x].g !== S[a].g));
    Q.cur = { type: 'id', a, opts: shuffle([a].concat(same.concat(other).slice(0, 3))), q: '模型中标为“？”并高亮的是哪个结构？可以旋转模型观察它的位置。' }; Q.done = false;
    $('#legend').style.visibility = 'hidden';
    A.select(a, { hideName: true, focus: true }); drawQ();
  }
  function drawScore() { $('#score').textContent = `本次答对 ${Q.ok} / ${Q.n}` + (Q.best ? ` · 最高连对 ${Q.best} 题` : ''); }
  function drawQ() {
    const c = Q.cur; drawScore();
    $('#qbox').innerHTML = `<p class="qt">${esc(c.q)}</p><div class="opts">${c.opts.map(id => `<button data-id="${id}">${esc(S[id].zh)}</button>`).join('')}</div><div id="fb"></div>`;
  }
  $('.qk').onclick = e => { const b = e.target.closest('button'); if (b) { setKind(b.dataset.k); nextQ(); } };
  $('#qbox').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if ('next' in b.dataset) { nextQ(); return; }
    if ('view' in b.dataset) { tab('info'); return; }
    if (Q.done || !b.dataset.id) return;
    Q.done = true; const c = Q.cur, ok = b.dataset.id === c.a; Q.n++;
    if (ok) { Q.ok++; Q.streak++; if (Q.streak > Q.best) { Q.best = Q.streak; try { localStorage.setItem('brain3d-quiz', JSON.stringify({ best: Q.best })); } catch (er) { } } } else Q.streak = 0;
    $$('#qbox .opts button').forEach(x => { if (x.dataset.id === c.a) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
    const why = c.type === 'case' ? c.why : S[c.a].loc;
    $('#fb').innerHTML = `<div class="why"><b>${ok ? '回答正确' : '正确答案：' + esc(S[c.a].zh)}</b><p style="margin:6px 0 0">${esc(why)}</p></div><div class="acts"><button class="pri" data-next>下一题</button><button data-view>查看结构详情</button></div>`;
    $('#legend').style.visibility = '';
    A.select(c.a, { focus: true }); drawScore();
  };

  // ---------- 启动 ----------
  drawTools(); drawSlice(); drawLegend(); drawList();
  $$('#modes button').forEach(b => b.classList.toggle('on', b.dataset.m === st.mode));
  const ld = $('#load');
  A.init(t => { ld.textContent = t; }).then(() => {
    ld.remove(); ready = true;
    const h = hashId();
    if (S[h]) A.select(h, { focus: true }); else A.select({ anat: 'frontal', func: 'broca', vasc: 'mca' }[st.mode], { side: 'L' });
  }).catch(err => { ld.textContent = '模型生成失败：' + err.message; console.error(err); });
})();
