// 由各页面导出的自测题生成模拟卷题库 src/mock/bank.js
// 用法：node src/mock/make-bank.js <dump 目录>
//   dump 目录里是 capture.js 的 dump 任务导出的 <页面>.json（含 meta.title、meta.quiz、items）
// 分类：a3、a3b 的病例组题 → A3（拆出共用题干）；题干以“男/女/患者/患儿…”开头的病例题 → A2；其余 → A1
const fs = require('fs'), path = require('path');
const DUMP = process.argv[2];
if (!DUMP) { console.error('用法：node src/mock/make-bank.js <dump 目录>'); process.exit(1); }
// 先收录病例题页面，去重时保留它们的版本
const FIRST = ['a2', 'a2b', 'a2c', 'a3', 'a3b', 'trap-dx', 'trap-loc'];
const files = fs.readdirSync(DUMP).filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, '')).filter(p => p !== 'mock');
files.sort((x, y) => (FIRST.indexOf(x) < 0 ? 99 : FIRST.indexOf(x)) - (FIRST.indexOf(y) < 0 ? 99 : FIRST.indexOf(y)) || x.localeCompare(y));
const A3P = ['a3', 'a3b'];
const pages = {}, cases = {}, qs = [], seen = new Set(), stat = { A1: 0, A2: 0, A3: 0, dup: 0 };
const norm = s => s.replace(/[\s，。、；：:,.;（）()“”"'？?！!·\-—]/g, '');
for (const p of files) {
  const d = JSON.parse(fs.readFileSync(path.join(DUMP, p + '.json'), 'utf8'));
  pages[p] = d.meta.title;
  const codes = new Set((d.items || []).map(i => i.id));
  const used = {};
  const quiz = d.meta.quiz || [];
  // A3：同一病例的题去掉“（病例X · 第 n 问）”后求公共前缀，截到最后一个句号，作为共用题干
  const caseOf = {};
  if (A3P.includes(p)) {
    const grp = {};
    quiz.forEach(x => { const m = /^（病例(.+?) · 第 \d+ 问）/.exec(x.q); if (m) (grp[m[1]] = grp[m[1]] || []).push(x.q.slice(m[0].length)); });
    for (const [c, list] of Object.entries(grp)) {
      let pre = list[0]; list.forEach(s => { let i = 0; while (i < pre.length && i < s.length && pre[i] === s[i]) i++; pre = pre.slice(0, i); });
      pre = pre.slice(0, pre.lastIndexOf('。') + 1);
      const key = p + '/' + c; cases[key] = pre; caseOf[c] = { key, pre };
    }
  }
  for (const x of quiz) {
    const k = norm(x.q) + '|' + norm(x.o.join('|'));
    if (seen.has(k)) { stat.dup++; continue; }
    seen.add(k);
    used[x.id] = (used[x.id] || 0) + 1;
    const id = p + '/' + x.id + (used[x.id] > 1 ? '~' + used[x.id] : '');
    let t = 'A1', q = x.q, ck = '';
    const m = /^（病例(.+?) · 第 \d+ 问）/.exec(x.q);
    if (A3P.includes(p) && m && caseOf[m[1]]) { t = 'A3'; ck = caseOf[m[1]].key; q = x.q.slice(m[0].length + caseOf[m[1]].pre.length); }
    else if (/^(男|女|患者|患儿|男孩|女孩)/.test(x.q)) t = 'A2';
    stat[t]++;
    qs.push([id, t, p, codes.has(x.id) ? x.id : '', x.src || '', q, x.o, x.a, x.why || '', ck]);
  }
}
const out = '/* 模拟卷题库：由 make-bank.js 从各页面自测题生成，请勿手改 */\nwindow.BANK = ' + JSON.stringify({ v: new Date().toISOString().slice(0, 10), pages, cases, qs }) + ';\n';
fs.writeFileSync(path.join(__dirname, 'bank.js'), out);
console.log('pages', Object.keys(pages).length, 'questions', qs.length, JSON.stringify(stat), 'cases', Object.keys(cases).length, (out.length / 1024).toFixed(0) + ' KB');
