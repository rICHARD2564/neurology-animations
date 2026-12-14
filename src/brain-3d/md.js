// 把结构知识库生成 Obsidian 笔记：页面里的“复制 Markdown”和本地导出脚本共用这一份代码
window.MD = (function () {
  const S = window.S, CASES = window.CASES;
  const ATLAS = 'https://richard2564.github.io/neurology-animations/brain-3d.html';
  const DIR = '01-学习/神经病学/10-3D脑结构图谱', OVERVIEW = '01-学习/神经病学/3D脑结构图谱', CASE_NOTE = '神经定位病例题', VAULT = '27530dca291f4532';
  const GROUPS = ['脑叶', '功能区', '脑血管', '基底节与间脑', '边缘系统', '白质与脑室', '脑干与小脑', '脑神经', '视觉通路'];
  const CN_ORDER = ['cn1', 'on', 'cn3', 'cn4', 'cn5', 'cn6', 'cn7', 'cn8', 'cn9', 'cn10', 'cn11', 'cn12'];
  const EXTRA = { a1: ['颞横回'], v1: ['距状沟'], ipl: ['角回', '缘上回'], limbic: ['扣带回', '海马旁回'], broca: ['Broca'], wernicke: ['Wernicke'],
    aca: ['ACA'], mca: ['MCA'], pca: ['PCA'], ica: ['ICA'], sca: ['SCA'], aica: ['AICA'], pica: ['PICA'], v4: ['第四脑室', '中脑导水管'], or: ['Meyer 环'] };
  const STOP = ['Wernicke 脑病', 'Wernicke–Korsakoff', '视神经脊髓炎'];
  const name = id => S[id].zh.split('（')[0].trim();
  const path = id => DIR + '/' + S[id].g + '/' + name(id);
  const q = s => JSON.stringify(s);
  let qualified = new Set();                       // 与仓库里已有笔记重名时，改用带路径的双链

  const pats = [];
  for (const id in S) new Set([S[id].zh, name(id)].concat(EXTRA[id] || [])).forEach(p => pats.push([p, id]));
  STOP.forEach(p => pats.push([p, null]));
  pats.sort((a, b) => b[0].length - a[0].length);

  const wl = (id, label) => {
    const target = qualified.has(name(id)) ? path(id) : name(id);
    return target === label ? `[[${label}]]` : `[[${target}|${label}]]`;
  };
  function link(text, self, used) {                // 每篇笔记中，每个结构只在第一次出现时加双链
    let out = '', i = 0;
    while (i < text.length) {
      let hit = null;
      for (const pr of pats) if (text.startsWith(pr[0], i)) { hit = pr; break; }
      if (!hit) { out += text[i++]; continue; }
      const [p, id] = hit; i += p.length;
      if (!id || id === self || used.has(id)) { out += p; continue; }
      used.add(id); out += wl(id, p);
    }
    return out;
  }

  function note(id) {
    const d = S[id], used = new Set(), L = t => link(t, id, used), url = ATLAS + '#' + id;
    const T = d.vessel ? ['走行', '供血范围', '来源与侧支'] : d.nerve ? ['出脑与出颅', '纤维成分与功能', '相关核团'] : ['位置', '主要功能', '血液供应'];
    const aliases = [d.zh !== name(id) ? d.zh : '', d.en, d.num ? 'CN ' + d.num : ''].concat(EXTRA[id] || []).filter(Boolean);
    const rel = CASES.map((c, i) => c.a === id ? i + 1 : 0).filter(Boolean);
    const out = ['---', 'aliases: [' + aliases.map(q).join(', ') + ']', '英文名: ' + q(d.en), '分组: ' + d.g];
    if (d.kind) out.push('纤维成分: ' + d.kind);
    out.push('图谱链接: ' + q(url), 'tags: [神经病学, 神经解剖/' + d.g + ']', '---', '',
      '# ' + d.zh, '', `<iframe src="${ATLAS}?embed=1#${id}" width="100%" height="480" style="border:0;border-radius:12px"></iframe>`, '',
      `*${d.en}* · [在浏览器中打开完整图谱](${url})`, '',
      '## ' + T[0], L(d.loc), '', '## ' + T[1], L(d.fn), '', '## ' + T[2], L(d.nerve ? d.nuc : d.blood), '',
      '## ' + (d.vessel ? '闭塞或病变表现' : '损伤表现'), ...d.lesion.map(x => '- ' + L(x)), '',
      '## 相关疾病', L(d.dz), '', '> [!tip] 记忆要点', '> ' + L(d.tip));
    if (rel.length) out.push('', '## 相关病例', ...rel.map(n => `- [[${CASE_NOTE}#病例 ${n}]]`));
    return out.join('\n') + '\n';
  }

  function cases() {
    const out = ['---', 'tags: [神经病学, 病例题]', '---', '', '# 神经定位病例题', '',
      `> 先根据症状判断病灶部位，再展开答案。每题都能在 [3D 图谱](${ATLAS}) 里查看对应结构。`, ''];
    CASES.forEach((c, i) => {
      const opts = [c.a].concat(c.o); let s = i * 7919 + 17;
      for (let k = opts.length - 1; k > 0; k--) { s = (s * 16807) % 2147483647; const j = s % (k + 1); const t = opts[k]; opts[k] = opts[j]; opts[j] = t; }
      out.push('## 病例 ' + (i + 1), c.q, '', opts.map((id, k) => 'ABCD'[k] + '. ' + name(id)).join('　'), '',
        '> [!success]- 答案', `> **${wl(c.a, name(c.a))}**（${'ABCD'[opts.indexOf(c.a)]}）`, '> ' + link(c.why, c.a, new Set()),
        `> [在 3D 图谱中查看](${ATLAS}#${c.a})`, '');
    });
    return out.join('\n');
  }

  function index() {
    const out = ['---', 'tags: [神经病学, 神经解剖]', '---', '# 3D 脑结构图谱', '',
      `<iframe src="${ATLAS}" width="100%" height="900" style="border:0;border-radius:12px"></iframe>`, '',
      '- 上面的图谱需要联网；网址后加结构代号可直接打开对应结构，如 `#thalamus` `#cn3` `#mca`。每篇结构笔记开头的“在 3D 图谱中查看”就是这种链接',
      '- 在浏览器里打开图谱、选中结构后，点“在 Obsidian 中打开”可以跳回对应笔记',
      '- 网页地址：' + ATLAS, '',
      `- [[${CASE_NOTE}]]：${CASES.length} 道神经定位病例题，答案默认折叠`, ''];
    for (const g of GROUPS) {
      const ids = g === '脑神经' ? CN_ORDER : Object.keys(S).filter(id => S[id].g === g);
      out.push('## ' + g, ...ids.map(id => `- ${wl(id, name(id))} · ${S[id].en}`), '');
    }
    out.push('## 结构总表', '需要启用 Dataview 插件。', '', '```dataview', 'TABLE 英文名, 分组, 纤维成分', `FROM "${DIR}"`, 'WHERE 分组', 'SORT 分组 ASC, file.name ASC', '```', '',
      '> [!note] 关于这些笔记', '> 结构笔记和病例题在“10-3D脑结构图谱”文件夹里，由图谱的知识库自动导出，双链按内容自动生成。重新导出会覆盖那里的同名笔记，自己的补充建议写在单独的笔记里。', '',
      '---', '3D 模型为程序生成的示意图，结构位置和比例为近似；临床要点为常见考点整理，请以所用教材为准。', '');
    return out.join('\n');
  }

  const files = () => Object.keys(S).map(id => ({ path: path(id) + '.md', text: note(id) }))
    .concat([{ path: DIR + '/' + CASE_NOTE + '.md', text: cases() }, { path: OVERVIEW + '.md', text: index() }]);
  const obsidianUrl = id => 'obsidian://open?vault=' + VAULT + '&file=' + encodeURIComponent(path(id));
  return { note, cases, index, files, name, path, obsidianUrl, CN_ORDER, DIR, OVERVIEW, setQualified: s => { qualified = s; } };
})();
