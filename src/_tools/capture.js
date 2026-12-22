// 用本机 Edge（无界面）给页面截图、录视频、查报错。不依赖任何 npm 包（Node 18+ 自带 WebSocket 需 22+）。
// 用法：node src/_tools/capture.js jobs.json
// jobs.json = [{ "type":"shot", "url":"file:///.../brainstem.html?shot=1#weber", "out":"a.png", "w":1280, "h":720, "advance":12000 },
//              { "type":"video", "url":"file:///...?shot=1&tour=1", "out":"a.mp4", "w":1280, "h":720, "fps":30, "dur":60000 },
//              { "type":"check", "url":"file:///...", "out":"full.png", "w":1280, "h":900 }]
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const { spawn } = require('child_process');
const EDGE = process.env.EDGE || ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const PORT = 9400 + Math.floor(Math.random() * 400);
const sleep = ms => new Promise(r => setTimeout(r, ms));
function getJSON(url) {
  return new Promise((res, rej) => { http.get(url, r => { let b = ''; r.on('data', d => b += d); r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } }); }).on('error', rej); });
}
async function main() {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8').replace(/^﻿/, ''));
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-'));
  const br = spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + prof, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  let targets = null;
  for (let i = 0; i < 60 && !targets; i++) { await sleep(250); try { targets = await getJSON('http://127.0.0.1:' + PORT + '/json/list'); } catch (e) { } }
  if (!targets) throw new Error('browser did not start');
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pend = new Map(), listeners = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    else if (m.method) listeners.forEach(f => f(m));
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJS = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.result && r.result.value; };
  await send('Page.enable'); await send('Runtime.enable');
  const errors = [];
  listeners.push(m => {
    if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION ' + (m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description || m.params.exceptionDetails.text));
    if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) errors.push('CONSOLE.' + m.params.type + ' ' + m.params.args.map(a => a.value || a.description || '').join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  });
  await send('Log.enable');
  async function load(url, w, h) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    const loaded = new Promise(res => { const f = m => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(f), 1); res(); } }; listeners.push(f); });
    await send('Page.navigate', { url });
    await Promise.race([loaded, sleep(15000)]);
    await evalJS('document.fonts ? document.fonts.ready.then(()=>1) : 1');
    await sleep(300);
  }
  for (const j of jobs) {
    const w = j.w || 1280, h = j.h || 720;
    errors.length = 0;
    if (j.scheme) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: j.scheme }] });   // 'light' / 'dark'
    await load(j.url, w, h);
    if (j.type === 'shot' || j.type === 'check') {
      if (j.advance) { await evalJS('window.__manualClock&&__manualClock()'); const st = j.step || 250, steps = Math.ceil(j.advance / st); for (let i = 0; i < steps; i++) await evalJS('__advance(' + st + ')'); }
      if (j.eval) await evalJS(j.eval);
      await sleep(j.wait || 200);
      let params = { format: 'png' };
      if (j.full) {
        const lm = await send('Page.getLayoutMetrics');
        const cs = lm.cssContentSize || lm.contentSize;
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: Math.min(6000, Math.ceil(cs.height)), deviceScaleFactor: 1, mobile: false });
        await sleep(300);
      }
      const shot = await send('Page.captureScreenshot', params);
      fs.mkdirSync(path.dirname(j.out), { recursive: true });
      fs.writeFileSync(j.out, Buffer.from(shot.data, 'base64'));
      const uniq = [...new Set(errors.map(e => e.split('\n')[0]))].slice(0, 5);
      console.log('shot', j.out, uniq.length ? '\n  ' + uniq.join('\n  ') : '(no errors)');
    } else if (j.type === 'allshots') {
      // 每个条目一张图：url 应含 ?shot=1；按 tourMs 的 85% 推进时钟后截图
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s));
      await evalJS('__manualClock()');
      fs.mkdirSync(j.outDir, { recursive: true });
      for (const it of items) {
        await evalJS('location.hash=' + JSON.stringify('#' + it.id));
        await sleep(120);
        const adv = (j.at && j.at[it.id]) || Math.min(j.max || 13000, Math.round(it.tourMs * (j.frac || 0.85)));   // j.at：给个别条目指定截图时刻
        for (let a = 0; a < adv; a += 250) await evalJS('__advance(250)');
        await sleep(80);
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        const out = path.join(j.outDir, j.prefix + '-' + it.id + '.png');
        fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
      }
      const uniq = [...new Set(errors.map(e => e.split('\n')[0]))].slice(0, 5);
      console.log('allshots', j.prefix, items.length + ' images', uniq.length ? '\n  ' + uniq.join('\n  ') : '(no errors)');
      fs.writeFileSync(path.join(j.outDir, j.prefix + '-items.json'), JSON.stringify(items, null, 1));
    } else if (j.type === 'dump') {
      // 导出条目、要点（转 Markdown）、对照表与自测题，供生成笔记
      const data = await evalJS(`(function () {
        function inl(n) { var s = ''; n.childNodes.forEach(function (c) {
          if (c.nodeType === 3) { s += c.textContent; return; } if (c.nodeType !== 1) return;
          var t = c.tagName.toLowerCase(), x = inl(c), cl = c.classList;
          if (t === 'span' && cl.contains('n')) return;
          if (t === 'span' && cl.contains('tag')) { s += '【' + x.trim() + '】'; return; }
          if (t === 'div' && cl.contains('s')) { s += '（' + x.trim() + '）'; return; }
          if (t === 'div' || t === 'p' || t === 'li') { s += ' ' + x.trim() + ' '; return; }
          if (t === 'a' && c.getAttribute('href')) { var h = c.getAttribute('href'), me = location.pathname.split('/').pop(); if (!/^https?:/.test(h)) h = 'https://richard2564.github.io/neurology-animations/' + (h.charAt(0) === '#' ? me + h : h.replace(/^\\.\\//, '')); s += '[' + x.trim() + '](' + h + ')'; return; }
          if (t === 'button') return;
          if (t === 'b' || t === 'strong') s += x.trim() ? '**' + x.trim() + '**' : ''; else if (t === 'i' || t === 'em') s += '*' + x + '*'; else if (t === 'br') s += ' '; else if (t === 'code') s += '\\x60' + x + '\\x60'; else s += x; });
          return s.replace(/\\s+/g, ' '); }
        function table(tb) { var rows = [].slice.call(tb.querySelectorAll('tr')), out = '', w = 0;
          var cells = rows.map(function (r) { var a = []; [].slice.call(r.children).forEach(function (c) { var v = inl(c).trim().replace(/\\|/g, '／'); a.push(v || ' '); for (var k = 1; k < (c.colSpan || 1); k++) a.push(' '); }); w = Math.max(w, a.length); return a; });
          cells.forEach(function (a, i) { while (a.length < w) a.push(' '); out += '| ' + a.join(' | ') + ' |\\n'; if (i === 0) out += '|' + a.map(function () { return ' --- '; }).join('|') + '|\\n'; });
          return out + '\\n'; }
        function md(node, skipH) { var out = '';
          node.childNodes.forEach(function (c) {
            if (c.nodeType === 3) { if (c.textContent.trim()) out += c.textContent.trim() + '\\n\\n'; return; } if (c.nodeType !== 1) return;
            var t = c.tagName.toLowerCase();
            if (t === 'h2' || t === 'h3') { var h = inl(c).trim(); if (h !== skipH) out += '**' + h + '**\\n\\n'; }
            else if (t === 'p') out += (c.classList.contains('en') ? '*' + inl(c).trim() + '*' : inl(c).trim()) + '\\n\\n';
            else if (t === 'ul' || t === 'ol') { [].slice.call(c.children).forEach(function (li, i) { out += (t === 'ol' ? (i + 1) + '. ' : '- ') + inl(li).trim() + '\\n'; }); out += '\\n'; }
            else if (t === 'table') out += table(c);
            else if (t === 'dl') { c.querySelectorAll('dt').forEach(function (dt) { var dd = dt.nextElementSibling; out += '- **' + dt.textContent.trim() + '**：' + (dd ? inl(dd).trim() : '') + '\\n'; }); out += '\\n'; }
            else if (t === 'div' && c.classList.contains('box')) { var tt = c.querySelector('b.t'), title = tt ? tt.textContent.trim() : ''; var cl = c.cloneNode(true); var x = cl.querySelector('b.t'); if (x) x.remove(); out += '> [!' + (c.classList.contains('warn') ? 'warning' : 'tip') + '] ' + title + '\\n> ' + inl(cl).trim() + '\\n\\n'; }
            else if (t === 'details') { var sm = c.querySelector('summary'), dc = c.cloneNode(true), sx = dc.querySelector('summary'); if (sx) sx.remove(); out += '> [!success]- ' + (sm ? sm.textContent.trim() : '答案') + '\\n' + md(dc, skipH).trim().split('\\n').map(function (l) { return '> ' + l; }).join('\\n') + '\\n\\n'; }
            else if (t === 'div') out += md(c, skipH);
            else { var s = inl(c).trim(); if (s) out += s + '\\n\\n'; }
          });
          return out; }
        var panes = document.querySelectorAll('.pane'), info = panes[0], tab = null;
        panes.forEach(function (p) { if (p !== info && p.querySelector('table') && !tab) tab = p; });
        var items = (window.__items || []).map(function (it) { Shell.go(it.id); return { id: it.id, name: it.name, group: it.group, cap: it.cap, md: md(info, it.name).trim() }; });
        return JSON.stringify({ meta: window.__meta, items: items, table: tab ? md(tab, '').trim() : '' });
      })()`);
      fs.writeFileSync(j.out, data);
      console.log('dump', j.out, (JSON.parse(data).items || []).length + ' items');
    } else if (j.type === 'svgtext') {
      // 导出画进图里的文字（核对教材用）：每个条目沿时间轴多次取样，合并去重；url 应含 ?shot=1
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s)), res = [];
      await evalJS('__manualClock()');
      for (const it of items) {
        await evalJS('location.hash=' + JSON.stringify('#' + it.id)); await sleep(50);
        const seen = [], adv = Math.min(16000, Math.round(it.tourMs * 0.95));
        for (let a = 0; a <= adv; a += 1000) {
          await evalJS('__advance(250);__advance(250);__advance(250);__advance(250)');
          if (a % 3000 === 0 || a + 1000 > adv) JSON.parse(await evalJS('JSON.stringify([].map.call(document.querySelectorAll("svg text"),function(t){return t.textContent.trim()}).filter(Boolean))')).forEach(t => { if (seen.indexOf(t) < 0) seen.push(t); });
        }
        res.push({ id: it.id, name: it.name, text: seen });
      }
      fs.writeFileSync(j.out, JSON.stringify(res, null, 1));
      console.log('svgtext', j.out, res.length + ' items');
    } else if (j.type === 'overlap') {
      // 自动找压字：每个条目取几个时刻，报告文字互相重叠、超出面板、跑出画面
      const items = await evalJS('JSON.stringify(window.__items||[])').then(x => JSON.parse(x)); await evalJS('__manualClock()'); const found = {};
      const probe = `(function () {
        var svg = document.querySelector('svg.main'); if (!svg) return '[]'; var vb = svg.viewBox.baseVal, m = svg.getScreenCTM().inverse(), out = [];
        function box(e) { var r = e.getBoundingClientRect(), p = svg.createSVGPoint(); p.x = r.left; p.y = r.top; var a = p.matrixTransform(m); p.x = r.right; p.y = r.bottom; var b = p.matrixTransform(m); return [a.x, a.y, b.x, b.y]; }
        function vis(e) { var o = 1; for (var n = e; n && n !== svg; n = n.parentNode) { var c = getComputedStyle(n); if (c.display === 'none' || c.visibility === 'hidden') return 0; o *= parseFloat(c.opacity); } return o; }
        var T = [].slice.call(svg.querySelectorAll('text')).filter(function (t) { return t.textContent.trim() && vis(t) > .4; }).map(function (t) { var b = box(t), h = b[3] - b[1]; return { s: t.textContent.trim(), b: [b[0] + .5, b[1] + h * .2, b[2] - .5, b[3] - h * .2] }; }).filter(function (t) { return t.b[2] - t.b[0] > 3; });
        for (var i = 0; i < T.length; i++) { var a = T[i].b; if (a[0] < vb.x - 1 || a[2] > vb.x + vb.width + 1 || a[1] < vb.y - 1 || a[3] > vb.y + vb.height + 1) out.push(['出界', T[i].s, '']);
          for (var k = i + 1; k < T.length; k++) { var b = T[k].b, w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]); if (w > 2.5 && h > 2 && w * h / Math.min((a[2] - a[0]) * (a[3] - a[1]), (b[2] - b[0]) * (b[3] - b[1])) > .06) out.push(['重叠', T[i].s, T[k].s]); } }
        var R = [].slice.call(svg.querySelectorAll('rect')).filter(function (r) { return vis(r) > .3 && !r.closest('defs') && !r.closest('clipPath'); }).map(box).filter(function (r) { return r[2] - r[0] > 90 && r[3] - r[1] > 26; });
        T.forEach(function (t) { var a = t.b, cx = (a[0] + a[2]) / 2, cy = (a[1] + a[3]) / 2, best = null; R.forEach(function (r) { if (cx > r[0] && cx < r[2] && cy > r[1] && cy < r[3] && (!best || (r[2] - r[0]) * (r[3] - r[1]) < (best[2] - best[0]) * (best[3] - best[1]))) best = r; }); if (best && (a[2] > best[2] + 1 || a[0] < best[0] - 1 || a[3] > best[3] + 1.5)) out.push(['超框', t.s, Math.round(Math.max(a[2] - best[2], best[0] - a[0], a[3] - best[3])) + 'px']); });
        return JSON.stringify(out); })()`;
      for (const it of items) { await evalJS('location.hash=' + JSON.stringify('#' + it.id)); await sleep(60); let done = 0; for (const fr of [.12, .4, .68, .95]) { const to = Math.round(it.tourMs * fr); for (; done < to; done += 250) await evalJS('__advance(250)'); JSON.parse(await evalJS(probe)).forEach(r => { const key = it.id + '|' + r.join('|'); found[key] = (found[key] || 0) + 1; }); } }
      const L = Object.keys(found).map(k => k.split('|').concat(found[k])); fs.mkdirSync('overlap', { recursive: true }); fs.writeFileSync('overlap/' + j.prefix + '.json', JSON.stringify(L, null, 0)); console.log('overlap', j.prefix, L.length + ' issues');
    } else if (j.type === 'hashcheck') {
      // 每个条目单独用 网址#代号 重新打开，确认直达时不报错
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s));
      let bad = 0;
      for (let i = 0; i < items.length; i++) {
        errors.length = 0;
        await load(j.url + (j.url.includes('?') ? '&' : '?') + 'n=' + i + '#' + items[i].id, w, h);
        await evalJS('window.__manualClock&&__manualClock()');
        for (let a = 0; a < (j.advance || 4000); a += 250) await evalJS('__advance(250)');
        const cur = await evalJS('window.Shell&&Shell.current&&Shell.current()');
        const uniq = [...new Set(errors.map(e => e.split('\n')[0]))].slice(0, 3);
        if (uniq.length || (cur && cur !== items[i].id)) { bad++; console.log('  ERR', items[i].id, 'current=' + cur, uniq.join(' | ')); }
      }
      console.log('hashcheck', j.url.split('/').pop(), items.length + ' items', bad ? bad + ' bad' : 'all ok');
    } else if (j.type === 'tourvideo') {
      const items = await evalJS('JSON.stringify(window.__items||[])').then(s => JSON.parse(s));
      j.dur = items.reduce((s, it) => s + it.tourMs, 0) - 200;
      j.type = 'video';
    }
    if (j.type === 'video') {
      const fps = j.fps || 30, n = Math.round((j.dur || 30000) / 1000 * fps);
      await evalJS('__manualClock()');
      fs.mkdirSync(path.dirname(j.out), { recursive: true });
      const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', String(j.crf || 25), '-preset', 'medium', '-tune', 'animation', '-movflags', '+faststart', j.out], { stdio: ['pipe', 'inherit', 'inherit'] });
      const t0 = Date.now();
      for (let f = 0; f < n; f++) {
        await evalJS('__advance(' + (1000 / fps) + ')');
        const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
        const buf = Buffer.from(shot.data, 'base64');
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (f % (fps * 10) === 0) process.stdout.write('  frame ' + f + '/' + n + '\r');
      }
      ff.stdin.end();
      await new Promise(r => ff.on('close', r));
      console.log('video', j.out, n + ' frames in ' + ((Date.now() - t0) / 1000).toFixed(0) + 's', errors.length ? '\n  ' + errors.join('\n  ') : '');
    }
  }
  ws.close();
  br.kill();
  await sleep(500);
  try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
}
main().catch(e => { console.error(e); process.exit(1); });
