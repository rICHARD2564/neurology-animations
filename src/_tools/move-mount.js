// 把 app.js 里的 Sh.mount({...}); 移到 IIFE 末尾（保证其后定义的变量已初始化）
const fs = require('fs');
for (const f of process.argv.slice(2)) {
  let c = fs.readFileSync(f, 'utf8');
  const a = c.indexOf('  Sh.mount({');
  if (a < 0) { console.log('no mount in', f); continue; }
  const b = c.indexOf('\n  });\n', a);
  const block = c.slice(a, b + 7);
  c = c.slice(0, a) + c.slice(b + 7);
  const end = c.lastIndexOf('})();');
  c = c.slice(0, end) + block + c.slice(end);
  fs.writeFileSync(f, c);
  console.log('moved mount to end:', f);
}
