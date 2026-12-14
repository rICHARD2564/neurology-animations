# 3D 脑结构图谱源码

- 知识库：`data1.js`–`data4.js`（结构与病例题）；几何：`brain.js`、`parts.js`；交互：`app.js`、`ui.js`；Obsidian 笔记生成：`md.js`
- 重新打包网页：在仓库根目录运行 `node src/brain-3d/build.js`，生成 `brain-3d.html`
- 重新导出 Obsidian 笔记：`node src/brain-3d/export_obsidian.js src/brain-3d "G:/我的云端硬盘/Obsidian Vault"`（会覆盖 `01-学习/神经病学/10-3D脑结构图谱/` 里的同名笔记）
- 网址加 `#结构代号` 直达，加 `?embed=1` 为笔记内嵌的精简模式
