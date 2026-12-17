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
    } else if (j.type === 'video') {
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
