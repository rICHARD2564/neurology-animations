// 由 src/manifest.js 生成首页 index.html（卡片画廊，模板在 home.js；缩略图用 thumbs.js 拍）
// 用法：node src/_tools/mkindex.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..');
const HOME = {
  "title": "神经病学图解",
  "meta": "神经病学动画与交互图解：定位诊断、脑血管病、常见疾病、病例分析与真题速刷。",
  "sub": "动画与交互图解，按人卫《神经病学》第 9 版常见考点整理。网址后加 <code>#代号</code> 可直接打开某一项，加 <code>?embed=1</code> 为笔记内嵌的精简模式。",
  "foot": "教学示意：图形为程序绘制的简化示意，结构位置和比例为近似；临床要点为常见考点整理，请以所用教材为准。"
};
const IDX = path.join(ROOT, 'assets/thumb/index.json'), T = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX, 'utf8')) : {};
const tag = p => p.tag || (T[p.id] && T[p.id].n ? T[p.id].n + (T[p.id].num ? ' 题' : ' 幕') : '');
const sections = require('../manifest.js').map(([s, l]) => [s, l.map(p => Object.assign({}, p, { tag: tag(p) }))]);
const pages = sections.reduce((a, s) => a + s[1].length, 0), scenes = Object.values(T).reduce((a, t) => a + (t.n || 0), 0);
fs.writeFileSync(path.join(ROOT, 'index.html'), require('./home.js')(Object.assign({ repo: 'neurology-animations', sections, nums: [[pages, '个图解页面']].concat(scenes ? [[scenes, '个动画与题目场景']] : []) }, HOME)));
console.log('index.html written:', pages, 'pages');
