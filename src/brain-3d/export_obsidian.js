// 用法: node export_obsidian.js <图谱源码目录> <仓库目录> [--dry <输出目录>]
const fs = require('fs'), path = require('path'), vm = require('vm');
const [src, vault] = process.argv.slice(2);
const dryIdx = process.argv.indexOf('--dry'), outRoot = dryIdx > 0 ? process.argv[dryIdx + 1] : vault;
global.window = global;
for (const f of ['data1.js', 'data2.js', 'data3.js', 'data4.js', 'md.js']) vm.runInThisContext(fs.readFileSync(path.join(src, f), 'utf8'), { filename: f });
const MD = window.MD;
// 仓库里已有的同名笔记（不读内容，只看文件名），用于避免双链指错
const existing = new Map();
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name), rel = path.relative(vault, p).split(path.sep).join('/');
    if (e.name.startsWith('.') || rel === MD.DIR || rel === '神经病学3D图谱' || rel === MD.OVERVIEW + '.md') continue;
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.md')) existing.set(e.name.slice(0, -3), path.relative(vault, p));
  }
})(vault);
const ours = Object.keys(window.S).map(id => MD.name(id));
const clash = new Set(ours.filter(n => existing.has(n)).concat(['神经定位病例题', '3D脑结构图谱'].filter(n => existing.has(n))));
MD.setQualified(clash);
console.log('existing notes in vault:', existing.size, '| name clashes:', clash.size ? [...clash].map(n => n + ' ← ' + existing.get(n)).join('; ') : 'none');
const files = MD.files();
// 校验：所有双链都能解析到本次导出的笔记（或带路径的目标）
const names = new Set(files.map(f => path.basename(f.path, '.md'))), paths = new Set(files.map(f => f.path.slice(0, -3)));
let links = 0, bad = [];
for (const f of files) for (const m of f.text.matchAll(/\[\[([^\]|#]+)(#[^\]|]+)?(\|[^\]]+)?\]\]/g)) { links++; if (!names.has(m[1]) && !paths.has(m[1])) bad.push(f.path + ' → ' + m[1]); }
console.log('notes:', files.length, '| wikilinks:', links, '| unresolved:', bad.length ? bad.join('\n') : 0);
if (bad.length) process.exit(1);
let wrote = 0, over = 0;
for (const f of files) {
  const p = path.join(outRoot, f.path);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  if (fs.existsSync(p)) over++;
  fs.writeFileSync(p, f.text, 'utf8'); wrote++;
}
console.log('written:', wrote, 'to', outRoot, '| overwritten:', over);
