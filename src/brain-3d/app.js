// 3D 场景：网格、着色、选择、透视、剖切、标签与相机
window.APP = (function () {
  const S = window.S, BR = window.BR, $ = s => document.querySelector(s);
  const st = { mode: 'anat', sel: null, side: '', hideName: false, xray: false, labels: true, slice: 'none', sliceV: 50,
    layers: { hemiL: true, hemiR: true, cb: true, stem: true, deep: true, vent: true, vessel: false, visual: false, cn: false } };
  const EMBED = document.documentElement.classList.contains('embed');   // 笔记内嵌模式：不读写保存的图层
  if (!EMBED) try { const sv = JSON.parse(localStorage.getItem('brain3d') || '{}'); if (sv.layers) Object.assign(st.layers, sv.layers); if (sv.mode) st.mode = sv.mode; } catch (e) { }
  const save = () => { if (EMBED) return; try { localStorage.setItem('brain3d', JSON.stringify({ layers: st.layers, mode: st.mode })); } catch (e) { } };
  const api = { st, onSelect: null, onLayers: null, onMode: null };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stage = $('#stage'), canvas = $('#c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(34, 1, 0.5, 300);
  cam.position.set(27, 6, 8); scene.add(cam);
  const ctl = new THREE.OrbitControls(cam, canvas);
  ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 6; ctl.maxDistance = 80; ctl.autoRotateSpeed = 1.2;
  ctl.target.set(0, -0.6, -0.3);
  scene.add(new THREE.HemisphereLight(0xfff4ee, 0x2a2426, 0.72));
  const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(6, 9, 6); cam.add(key);
  const rim = new THREE.DirectionalLight(0xa8d8ff, 0.3); rim.position.set(-8, -5, -10); cam.add(rim);
  const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const SL = { axial: { n: [0, 1, 0], k: -1, min: -6, max: 6 }, coronal: { n: [0, 0, -1], k: 1, min: -8.5, max: 8.5 }, sagittal: { n: [-1, 0, 0], k: 1, min: -7, max: 7 } };

  const CORTEX_MODE = { frontal: 'anat', parietal: 'anat', temporal: 'anat', occipital: 'anat', limbic: 'anat', aca: 'vasc', mca: 'vasc', pca: 'vasc' };
  BR.FUNCS.forEach(f => { if (f) CORTEX_MODE[f] = 'func'; });
  const modeOf = id => CORTEX_MODE[id] || null;
  const XRAY_IDS = new Set(['sn', 'rn', 'lsa', 'ica', 'pcom', 'acom', 'v4', 'insula']);
  const cache = {}, colorOf = id => cache[id] || (cache[id] = new THREE.Color(S[id].c));
  const tissue = new THREE.Color('#d3bdb2'), white = new THREE.Color('#ffffff'), tmp = new THREE.Color();
  const cortex = [], pick = [], byId = {}, anchors = {}, allMats = new Set();
  let cbMesh = null, CB = null, anim = null, labelList = [];

  function reg(m) {
    pick.push(m); allMats.add(m.material);
    if (m.material.emissive) m.userData.em = m.material.emissive.clone();
    const id = m.userData.id; if (id) (byId[id] = byId[id] || []).push(m);
  }
  const tick = () => new Promise(r => setTimeout(r, 20));

  async function init(step) {
    step('正在生成大脑半球…'); await tick();
    const H = BR.buildHemis();
    for (const [side, h] of [['L', H.L], ['R', H.R]]) {
      const g = h.geo; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.66, metalness: 0, side: THREE.DoubleSide }));
      m.userData = { cortex: true, side, d: h, layer: side === 'L' ? 'hemiL' : 'hemiR' };
      scene.add(m); cortex.push(m); reg(m);
    }
    step('正在生成小脑、脑干与深部结构…'); await tick();
    CB = BR.buildCerebellum();
    CB.geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(CB.geo.attributes.position.count * 3), 3));
    cbMesh = new THREE.Mesh(CB.geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }));
    cbMesh.userData = { cb: true, layer: 'cb' }; scene.add(cbMesh); reg(cbMesh);
    const parts = PARTS.build(S, BR.toSurf);
    scene.add(parts.stem);
    parts.meshes.forEach(m => { if (!m.parent) scene.add(m); reg(m); });
    scene.updateMatrixWorld(true);
    computeAnchors();
    applyLayers(); applySlice(); refresh();
    resize();
    cam.position.copy(ctl.target).add(new THREE.Vector3(1, 0.24, 0.32).normalize().multiplyScalar(fitDist()));
    loop();
  }

  // ---------- 区域与着色 ----------
  function regionAt(m, i, strict) {
    const d = m.userData.d;
    if (st.mode === 'func') { const f = BR.FUNCS[d.func[i]]; if (f) return f; }
    else if (st.mode === 'vasc') { const t = BR.TERRS[d.terr[i]]; if (t) return t; }
    else return BR.LOBES[d.lobe[i]];
    return strict ? '' : BR.LOBES[d.lobe[i]];
  }
  function recolor() {
    const sel = st.sel;
    for (const m of cortex) {
      const col = m.geometry.attributes.color, n = col.count;
      for (let i = 0; i < n; i++) {
        const r = regionAt(m, i, true);
        if (r) tmp.copy(colorOf(r)); else tmp.copy(tissue);
        if (sel) { if (r === sel || (!r && regionAt(m, i, false) === sel)) tmp.lerp(white, 0.16); else tmp.multiplyScalar(0.5); }
        col.setXYZ(i, tmp.r, tmp.g, tmp.b);
      }
      col.needsUpdate = true;
    }
    if (cbMesh) {
      const col = cbMesh.geometry.attributes.color;
      for (let i = 0; i < col.count; i++) {
        const id = CB.part[i] ? 'verm' : 'cbh'; tmp.copy(colorOf(id));
        if (sel) { if (id === sel) tmp.lerp(white, 0.3); else tmp.multiplyScalar(0.6); }
        col.setXYZ(i, tmp.r, tmp.g, tmp.b);
      }
      col.needsUpdate = true;
    }
  }
  function applyHL() {
    for (const m of pick) {
      if (!m.userData.id || !m.material.emissive) continue;
      if (m.userData.id === st.sel) m.material.emissive.copy(colorOf(st.sel)).multiplyScalar(0.55);
      else m.material.emissive.copy(m.userData.em);
    }
  }
  function wantX() {
    if (st.xray) return 2;
    const s = st.sel; if (!s || !byId[s]) return 0;
    const L = byId[s][0].userData.layer;
    return (L === 'deep' || L === 'vent' || L === 'visual' || L === 'cn' || XRAY_IDS.has(s)) ? 1 : 0;
  }
  function setShell(m, op) {
    const mt = m.material, tr = op < 1;
    if (mt.transparent !== tr) { mt.transparent = tr; mt.depthWrite = !tr; mt.needsUpdate = true; }
    mt.opacity = op;
  }
  function applyX() {
    const x = wantX(), inStem = ['sn', 'rn', 'v4'].includes(st.sel);
    cortex.forEach(m => setShell(m, x ? 0.13 : 1));
    if (cbMesh) setShell(cbMesh, x ? 0.18 : 1);
    ['midbrain', 'pons', 'medulla'].forEach(id => (byId[id] || []).forEach(m => setShell(m, (x === 2 || inStem) ? 0.3 : 1)));
  }
  function applyLayers() { for (const m of pick) m.visible = !!st.layers[m.userData.layer]; }
  function applySlice() {
    const on = st.slice !== 'none';
    for (const mt of allMats) {
      const had = !!(mt.clippingPlanes && mt.clippingPlanes.length);
      mt.clippingPlanes = on ? [clip] : null; if (had !== on) mt.needsUpdate = true;
    }
    if (on) { const c = SL[st.slice], v = c.min + (c.max - c.min) * st.sliceV / 100; clip.normal.set(c.n[0], c.n[1], c.n[2]); clip.constant = c.k * v; }
  }
  function refresh() { recolor(); applyHL(); applyX(); buildLabels(); }

  // ---------- 标签锚点 ----------
  function computeAnchors() {
    for (const m of cortex) {
      const d = m.userData.d, pos = m.geometry.attributes.position, nor = m.geometry.attributes.normal, sg = m.userData.side === 'L' ? 1 : -1;
      for (const [mode, arr, names] of [['anat', d.lobe, BR.LOBES], ['func', d.func, BR.FUNCS], ['vasc', d.terr, BR.TERRS]]) {
        const acc = {};
        for (let pass = 0; pass < 2; pass++) for (let i = 0; i < arr.length; i++) {
          const id = names[arr[i]]; if (!id) continue;
          const a = acc[id] || (acc[id] = [{ x: 0, y: 0, z: 0, n: 0 }, { x: 0, y: 0, z: 0, n: 0 }]);
          if (pass === 0 && nor.getX(i) * sg < 0.35) continue;
          const b = a[pass]; b.x += pos.getX(i); b.y += pos.getY(i); b.z += pos.getZ(i); b.n++;
        }
        for (const id in acc) {
          const a = acc[id][0].n > 40 ? acc[id][0] : acc[id][1], cx = a.x / a.n, cy = a.y / a.n, cz = a.z / a.n;
          let best = -1, bd = 1e9;
          for (let i = 0; i < arr.length; i++) {
            if (names[arr[i]] !== id) continue;
            const dd = (pos.getX(i) - cx) ** 2 + (pos.getY(i) - cy) ** 2 + (pos.getZ(i) - cz) ** 2;
            if (dd < bd) { bd = dd; best = i; }
          }
          anchors[mode + '|' + id + '|' + m.userData.side] = { id, mode, side: m.userData.side, med: nor.getX(best) * sg < -0.5,
            p: new THREE.Vector3(pos.getX(best), pos.getY(best), pos.getZ(best)), n: new THREE.Vector3(nor.getX(best), nor.getY(best), nor.getZ(best)) };
        }
      }
    }
    const pos = cbMesh.geometry.attributes.position, nor = cbMesh.geometry.attributes.normal;
    const best = { cbh: [-1e9, 0], verm: [-1e9, 0] };
    for (let i = 0; i < pos.count; i++) {
      const id = CB.part[i] ? 'verm' : 'cbh';
      const sc = id === 'cbh' ? pos.getX(i) * 0.6 - pos.getZ(i) * 0.5 - Math.abs(pos.getY(i) + 3.7) : -pos.getZ(i) - Math.abs(pos.getY(i) + 3.0) * 0.8;
      if (sc > best[id][0]) best[id] = [sc, i];
    }
    for (const id in best) { const i = best[id][1]; anchors['all|' + id + '|C'] = { id, mode: 'all', p: new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)), n: new THREE.Vector3(nor.getX(i), nor.getY(i), nor.getZ(i)) }; }
  }
  function meshAnchor(m) {
    const p = m.geometry.attributes.position, i = Math.floor(p.count / 2);
    const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld);
    return { p: v, n: null };
  }
  function anchorOf(id) {
    const md = modeOf(id);
    if (md) return anchors[md + '|' + id + '|' + (st.layers.hemiL ? 'L' : 'R')] || anchors[md + '|' + id + '|R'] || anchors[md + '|' + id + '|L'];
    if (anchors['all|' + id + '|C']) return anchors['all|' + id + '|C'];
    if (byId[id]) return meshAnchor(byId[id][0]);
    return null;
  }
  const short = id => S[id].zh.split('（')[0];
  const CN_T = { cn1: 0.4, cn3: 0.55, cn4: 0.3, cn5: 0.75, cn6: 0.12, cn7: 0.95, cn8: 0.75, cn9: 0.7, cn10: 1, cn11: 0.08, cn12: 0.9 };
  const LBL_DEEP = ['thalamus', 'caudate', 'putamen', 'gp', 'ic', 'insula', 'hippo', 'amyg', 'cc', 'latv', 'hypoth', 'chiasm', 'or'];
  function buildLabels() {
    const box = $('#labels'); box.textContent = ''; labelList = [];
    const addL = (id, a, sel, cn) => {
      if (!a) return; const el = document.createElement('span');
      el.textContent = sel && st.hideName ? '？' : (cn ? S[id].num + ' ' : '') + short(id); if (sel) el.className = 'sel';
      box.appendChild(el); labelList.push({ el, p: a.p, n: a.n, sel, side: a.side, med: a.med, cn });
    };
    if (st.labels) {
      if (!wantX()) {
        for (const k in anchors) {
          const a = anchors[k];
          if (a.mode === 'all') { if (st.layers.cb) addL(a.id, a); continue; }
          if (a.mode !== st.mode || !st.layers[a.side === 'L' ? 'hemiL' : 'hemiR'] || a.id === st.sel) continue;
          if (st.mode === 'anat' && ['cc', 'thalamus', 'hypoth'].includes(a.id)) continue;
          if (a.med && st.layers[a.side === 'L' ? 'hemiR' : 'hemiL'] && st.slice !== 'sagittal') continue;
          addL(a.id, a);
        }
      } else {
        LBL_DEEP.forEach(id => { const m = byId[id] && byId[id][0]; if (m && m.visible && id !== st.sel) addL(id, meshAnchor(m)); });
      }
      if (st.layers.cn) Object.keys(S).forEach(id => {
        if (!S[id].nerve || id === st.sel || !byId[id]) return;
        const cv = byId[id][0].userData.curve;
        addL(id, cv ? { p: cv.getPointAt(CN_T[id] || 0.5) } : meshAnchor(byId[id][0]), false, true);
      });
    }
    if (st.sel) { const a = st.selP ? { p: st.selP, n: null } : anchorOf(st.sel); addL(st.sel, a, true); }
  }
  const pv = new THREE.Vector3(), tv = new THREE.Vector3();
  function updateLabels() {
    const w = stage.clientWidth, h = stage.clientHeight;
    for (const L of labelList) {
      let show = true;
      if (L.n && !L.sel) { tv.copy(cam.position).sub(L.p); show = tv.dot(L.n) > 0; if (L.side === 'L' || L.side === 'R') { const sg = (L.side === 'L' ? 1 : -1) * (L.med ? -1 : 1); if (sg * cam.position.x < -3) show = false; } }
      if (show && L.cn && !wantX() && cam.position.y > ctl.target.y + 3) show = false;
      if (show && !L.sel && st.slice !== 'none' && clip.distanceToPoint(L.p) < -0.2) show = false;
      if (show) { pv.copy(L.p).project(cam); if (pv.z > 1) show = false; }
      if (!show) { L.el.style.display = 'none'; continue; }
      L.el.style.display = ''; L.el.style.left = ((pv.x + 1) / 2 * w) + 'px'; L.el.style.top = ((1 - pv.y) / 2 * h) + 'px';
    }
  }

  // ---------- 选择、模式、图层 ----------
  function ensureVisible(id) {
    let ch = false;
    if (modeOf(id) && !st.layers.hemiL && !st.layers.hemiR) { st.layers.hemiL = true; ch = true; }
    if ((id === 'cbh' || id === 'verm') && !st.layers.cb) { st.layers.cb = true; ch = true; }
    (byId[id] || []).forEach(m => { const L = m.userData.layer; if (!st.layers[L]) { st.layers[L] = true; ch = true; } });
    if (ch) { applyLayers(); save(); api.onLayers && api.onLayers(); }
  }
  function select(id, o) {
    o = o || {};
    if (id && !S[id]) id = null;
    st.sel = id; st.hideName = !!o.hideName; st.side = o.side || ''; st.selP = o.p || null;
    if (id) { const md = modeOf(id); if (md && md !== st.mode) setMode(md, true); ensureVisible(id); }
    refresh();
    if (id && o.focus) focus(id);
    api.onSelect && api.onSelect(id, o);
  }
  function setMode(m, quiet) {
    st.mode = m; save();
    if (m === 'vasc' && !st.layers.vessel) { st.layers.vessel = true; applyLayers(); api.onLayers && api.onLayers(); }
    if (!quiet) { if (st.sel && modeOf(st.sel) && modeOf(st.sel) !== m) { st.sel = null; api.onSelect && api.onSelect(null, {}); } refresh(); }
    api.onMode && api.onMode(m);
  }
  function setLayer(k, v) { st.layers[k] = v; applyLayers(); save(); buildLabels(); }
  function setX(v) { st.xray = v; applyX(); buildLabels(); }
  function setLabels(v) { st.labels = v; buildLabels(); }
  function setSlice(s, v) {
    st.slice = s; if (v != null) st.sliceV = v; applySlice(); buildLabels();
    const dir = { axial: [0.001, -1, 0.12], coronal: [0.06, 0.12, 1], sagittal: [1, 0.12, 0.04] }[s];
    if (dir) flyTo(new THREE.Vector3(0, -0.6, -0.3), new THREE.Vector3(...dir), fitDist());
  }
  function setSliceV(v) { st.sliceV = v; applySlice(); }

  // ---------- 相机 ----------
  function flyTo(target, dir, dist) {
    const toP = target.clone().add(dir.clone().normalize().multiplyScalar(dist));
    if (reduce) { ctl.target.copy(target); cam.position.copy(toP); return; }
    anim = { fp: cam.position.clone(), ft: ctl.target.clone(), tp: toP, tt: target.clone(), t0: performance.now(), dur: 750 };
  }
  function focus(id) {
    const a = anchorOf(id); if (!a) return;
    const p = st.selP || a.p;
    const dir = a.n ? a.n.clone() : S[id].nerve ? new THREE.Vector3(p.x >= 0 ? 0.75 : -0.75, -0.7, 0.55) : new THREE.Vector3(p.x >= 0 ? 1 : -1, 0.55, 0.6);
    if (Math.abs(p.x) < 0.3 && !a.n) dir.set(1, 0.35, 0.25);
    flyTo(p.clone().multiplyScalar(0.5).add(new THREE.Vector3(0, -0.3, 0)), dir, fitDist() * 0.82);
  }
  const VIEWS = { left: [1, 0.15, 0.04], right: [-1, 0.15, 0.04], top: [0.001, 1, -0.1], bottom: [0.001, -1, 0.1], front: [0.04, 0.12, 1], back: [0.04, 0.2, -1] };
  const fitDist = () => Math.max(30, 21 / (0.61 * Math.min(cam.aspect || 1, 1.6)));
  function view(name) { flyTo(new THREE.Vector3(0, -0.6, -0.3), new THREE.Vector3(...VIEWS[name]), fitDist()); }

  // ---------- 拾取 ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.set((ev.clientX - r.left) / r.width * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    const c = pick.filter(m => m.visible && !(m.material.transparent && m.material.opacity < 0.5));
    for (const h of ray.intersectObjects(c, false)) {
      if (st.slice !== 'none' && clip.distanceToPoint(h.point) < 0) continue;
      const m = h.object; let id;
      if (m.userData.cortex) id = regionAt(m, h.face.a, false);
      else if (m.userData.cb) id = CB.part[h.face.a] ? 'verm' : 'cbh';
      else id = m.userData.id;
      if (!id || !S[id]) continue;
      const side = m.userData.cortex ? m.userData.side : (h.point.x > 0.3 ? 'L' : h.point.x < -0.3 ? 'R' : 'M');
      return { id, p: h.point.clone(), side };
    }
    return null;
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage);
  function loop() {
    requestAnimationFrame(loop);
    if (anim) {
      let t = Math.min(1, (performance.now() - anim.t0) / anim.dur); const e = t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
      cam.position.lerpVectors(anim.fp, anim.tp, e); ctl.target.lerpVectors(anim.ft, anim.tt, e);
      if (t >= 1) anim = null;
    }
    ctl.update(); renderer.render(scene, cam); updateLabels();
  }

  Object.assign(api, { init, select, setMode, setLayer, setX, setLabels, setSlice, setSliceV, view, focus, hit, modeOf, ctl, cam, canvas });
  return api;
})();
