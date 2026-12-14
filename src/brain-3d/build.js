// 把本目录的源码打包成仓库根目录的 brain-3d.html：node src/brain-3d/build.js
const fs = require('fs'), path = require('path');
let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
html = html.replace(/<script src="([a-z0-9]+\.js)"><\/script>/g, (m, f) => '<script>\n' + fs.readFileSync(path.join(__dirname, f), 'utf8') + '\n</script>');
if (/<script src="(?!https:)/.test(html)) throw new Error('unbundled local script left');
fs.writeFileSync(path.join(__dirname, '..', '..', 'brain-3d.html'), html);
console.log('built brain-3d.html', (html.length / 1024).toFixed(0) + ' KB');
