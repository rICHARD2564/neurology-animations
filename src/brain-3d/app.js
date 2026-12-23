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
  renderer.outputEncoding = THREE.sRGBEncoding;            // 颜色按 sRGB 输出，和图例一致
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.98;
  const lin = c => new THREE.Color(c).convertSRGBToLinear();
  const vivid = c => { const k = new THREE.Color(c), h = {}; k.getHSL(h); return k.setHSL(h.h, Math.min(1, h.s * 1.18), h.l * 0.94).convertSRGBToLinear(); };   // 抵消色调映射的褪色
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(34, 1, 0.5, 300);
  cam.position.set(27, 6, 8); scene.add(cam);
  const ctl = new THREE.OrbitControls(cam, canvas);
  ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 6; ctl.maxDistance = 80; ctl.autoRotateSpeed = 1.2;
  ctl.target.set(0, -0.6, -0.3);
  scene.add(new THREE.HemisphereLight(lin('#dfe6ff'), lin('#1a1c3c'), 0.34));
  const key = new THREE.DirectionalLight(lin('#fff3ea'), 1.06); key.position.set(6, 10, 7); cam.add(key);
  const fill = new THREE.DirectionalLight(lin('#a9b4ff'), 0.24); fill.position.set(-9, -2, 4); cam.add(fill);
  const rim = new THREE.DirectionalLight(lin('#c79bff'), 0.5); rim.position.set(-7, 5, -12); cam.add(rim);
  // 环境光：自己搭一个小摄影棚（渐变天幕 + 两块柔光板），不用外部贴图
  (function () {
    const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(40, 24, 16), pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
    const up = lin('#8ea0ea'), mid = lin('#39457c'), low = lin('#12172f'), c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) { const t = pos.getY(i) / 40; c.copy(mid).lerp(t > 0 ? up : low, Math.abs(t)); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    [[14, 20, 16, 14, 7, 5.5, 5.4, 5.2], [-22, 6, -10, 8, 16, 2.2, 1.7, 3]].forEach(b => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(b[3], b[4]), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); m.material.color.setRGB(b[5], b[6], b[7]); m.position.set(b[0], b[1], b[2]); m.lookAt(0, 0, 0); sc.add(m);
    });
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(sc, 0.05).texture; pm.dispose();
  })();
  // 边缘光；uGlass=1 时中间透明、边缘发亮，像玻璃标本
  const RIM = { value: lin('#97a6ff') };
  function finish(mt) {
    mt.envMapIntensity = 0.42; mt.userData.glass = { value: 0 };
    mt.onBeforeCompile = sh => {
      sh.uniforms.uGlass = mt.userData.glass; sh.uniforms.uRim = RIM;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGlass; uniform vec3 uRim;')
        .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
        float fr = pow( 1.0 - saturate( abs( dot( normalize( normal ), normalize( vViewPosition ) ) ) ), 2.4 );
        gl_FragColor = vec4( outgoingLight * mix( 1.0, 0.55, uGlass ) + uRim * fr * mix( 0.2, 0.62, uGlass ), mix( diffuseColor.a, clamp( diffuseColor.a * 0.3 + fr * 0.5, 0.0, 1.0 ), uGlass ) );`);
    };
    return mt;
  }
  const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const SL = { axial: { n: [0, 1, 0], k: -1, min: -6, max: 6 }, coronal: { n: [0, 0, -1], k: 1, min: -8.5, max: 8.5 }, sagittal: { n: [-1, 0, 0], k: 1, min: -7, max: 7 } };

  const CORTEX_MODE = { frontal: 'anat', parietal: 'anat', temporal: 'anat', occipital: 'anat', limbic: 'anat', aca: 'vasc', mca: 'vasc', pca: 'vasc' };
  BR.FUNCS.forEach(f => { if (f) CORTEX_MODE[f] = 'func'; });
  const modeOf = id => CORTEX_MODE[id] || null;
  const XRAY_IDS = new Set(['midbrain', 'pons', 'medulla', 'basilar', 'vert', 'sca', 'aica', 'pica', 'sn', 'rn', 'lsa', 'ica', 'pcom', 'acom', 'v4', 'insula']);
  const cache = {}, colorOf = id => cache[id] || (cache[id] = vivid(S[id].c));
  const tissue = lin('#c9b2b4'), quiet = lin('#5d6690'), glass = lin('#7d90dd'), tmp = new THREE.Color();
  const cortex = [], pick = [], byId = {}, anchors = {}, allMats = new Set();
  setTimeout(() => allMats.add(haloMat), 0);
  let cbMesh = null, CB = null, anim = null, labelList = [];

  function reg(m) {
    pick.push(m); if (!allMats.has(m.material)) { allMats.add(m.material); finish(m.material); }
    if (m.material.emissive) m.userData.em = m.material.emissive.clone();
    const id = m.userData.id; if (id) (byId[id] = byId[id] || []).push(m);
  }
  const tick = () => new Promise(r => setTimeout(r, 20));

  async function init(step) {
    step('正在生成大脑半球…'); await tick();
    const H = BR.buildHemis();
    for (const [side, h] of [['L', H.L], ['R', H.R]]) {
      const g = h.geo; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
      const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.42, side: THREE.DoubleSide }));
      m.userData = { cortex: true, side, d: h, layer: side === 'L' ? 'hemiL' : 'hemiR' };
      scene.add(m); cortex.push(m); reg(m);
    }
    step('正在生成小脑、脑干与深部结构…'); await tick();
    CB = BR.buildCerebellum();
    CB.geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(CB.geo.attributes.position.count * 3), 3));
    cbMesh = new THREE.Mesh(CB.geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.52, clearcoat: 0.25, clearcoatRoughness: 0.45, side: THREE.DoubleSide }));
    cbMesh.userData = { cb: true, layer: 'cb' }; scene.add(cbMesh); reg(cbMesh);
    const parts = PARTS.build(S, BR.toSurf);
    scene.add(parts.stem);
    parts.meshes.forEach(m => { if (!m.parent) scene.add(m); reg(m); });
    scene.updateMatrixWorld(true);
    pick.forEach(m => { if (!m.userData.id) return; m.geometry.computeBoundingSphere(); const cx = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld).x; m.userData.sx = cx > 0.3 ? 'L' : cx < -0.3 ? 'R' : ''; });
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
  // 相邻顶点表（两半球拓扑相同，共用一份），用来柔化分区边界
  let ADJ = null;
  function adjacency(geo) {
    const ix = geo.index.array, n = geo.attributes.position.count, off = new Uint32Array(n + 1);
    for (let i = 0; i < ix.length; i++) off[ix[i] + 1]++;
    for (let i = 0; i < n; i++) off[i + 1] += off[i];
    const to = new Uint32Array(ix.length), at = off.slice();
    for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) to[at[ix[i + k]]++] = ix[i + (k + 1) % 3];
    return { off, to };
  }
  function soften(arr, dim, times) {
    const { off, to } = ADJ, n = off.length - 1; let src = arr, dst = new Float32Array(arr.length);
    for (let t = 0; t < times; t++) {
      for (let i = 0; i < n; i++) { const a = off[i], b = off[i + 1], w = b > a ? 0.6 / (b - a) : 0; for (let d = 0; d < dim; d++) { let s = 0; for (let j = a; j < b; j++) s += src[to[j] * dim + d]; dst[i * dim + d] = w ? src[i * dim + d] * 0.4 + s * w : src[i * dim + d]; } }
      const q = src; src = dst; dst = q;
    }
    return src;
  }
  const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function recolor() {
    const sel = st.sel, x = wantX(), region = sel && modeOf(sel);
    for (const m of cortex) {
      if (!ADJ) ADJ = adjacency(m.geometry);
      const col = m.geometry.attributes.color, n = col.count, deep = m.userData.d.deep;
      let C = new Float32Array(n * 3), M = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const r = regionAt(m, i, true), on = region && (r === sel || (!r && regionAt(m, i, false) === sel));
        if (r) tmp.copy(colorOf(r)); else tmp.copy(tissue);
        if (x) tmp.lerp(glass, 0.7);                                   // 透视：退成冷色玻璃
        else if (sel && !on) tmp.lerp(quiet, 0.82).multiplyScalar(0.7); // 有选中项时，其余区域退到背景
        M[i] = on ? 1 : 0; C[i * 3] = tmp.r; C[i * 3 + 1] = tmp.g; C[i * 3 + 2] = tmp.b;
      }
      C = soften(C, 3, 4); if (region) M = soften(M, 1, 2);
      for (let i = 0; i < n; i++) {
        const f = (1 - 0.74 * step(0.02, 0.5, deep[i])) * (deep[i] < 0.03 ? 1.05 : 1), e = region ? 4 * M[i] * (1 - M[i]) * 0.13 : 0;   // 脑沟加暗；选中区描一圈亮边
        col.setXYZ(i, C[i * 3] * f + e, C[i * 3 + 1] * f + e, C[i * 3 + 2] * f + e);
      }
      col.needsUpdate = true;
    }
    if (cbMesh) {
      const col = cbMesh.geometry.attributes.color;
      for (let i = 0; i < col.count; i++) {
        const id = CB.part[i] ? 'verm' : 'cbh'; tmp.copy(colorOf(id));
        if (x) tmp.lerp(glass, 0.6); else if (sel && id !== sel) tmp.lerp(quiet, 0.72).multiplyScalar(0.7);
        const f = 1 - 0.6 * step(0.01, 0.13, CB.deep[i]);
        col.setXYZ(i, tmp.r * f, tmp.g * f, tmp.b * f);
      }
      col.needsUpdate = true;
    }
  }
  // 选中的部件：自身微微发亮，外面描一圈等宽亮边（把背面沿屏幕法线推出去几个像素）
  const haloW = { value: new THREE.Vector2(1, 1) };
  const haloMat = new THREE.MeshBasicMaterial({ color: lin('#e9e4ff'), side: THREE.BackSide, toneMapped: false });
  haloMat.onBeforeCompile = sh => {
    sh.uniforms.uPx = haloW;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uPx;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvec2 hn = ( normalMatrix * normal ).xy; gl_Position.xy += hn / max( length( hn ), 1e-4 ) * uPx * gl_Position.w;');
  };
  let halos = [];
  function applyHL() {
    halos.forEach(h => h.parent && h.parent.remove(h)); halos = [];
    for (const m of pick) {
      if (!m.userData.id || !m.material.emissive) continue;
      if (m.userData.id === st.sel) {
        m.material.emissive.copy(colorOf(st.sel)).multiplyScalar(0.34);
        const h = new THREE.Mesh(m.geometry, haloMat); h.renderOrder = -1; m.add(h); halos.push(h);
      } else m.material.emissive.copy(m.userData.em);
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
    mt.opacity = op; m.userData.thru = op < 0.5; mt.userData.glass.value = tr ? 1 : 0;
    const sd = tr ? THREE.FrontSide : THREE.DoubleSide; if (mt.side !== sd) { mt.side = sd; mt.needsUpdate = true; }
  }
  // 选中深部结构：旁边的结构变半透明，目标保持实心，不再互相遮挡
  function ghost(m, op) {
    const mt = m.material, u = mt.userData; if (!u.b) u.b = { t: mt.transparent, o: mt.opacity };
    const tr = op < 1 || u.b.t; if (mt.transparent !== tr) { mt.transparent = tr; mt.needsUpdate = true; }
    mt.depthWrite = op === 1; mt.opacity = u.b.o * op; u.glass.value = op < 1 ? 0.6 : 0;
  }
  const KEEP = { stem: { cn: 0.3 }, cn: { cn: 0.62 }, vessel: { vessel: 0.62 }, visual: { visual: 0.7 } };
  let HID = '';   // 选中的区域在半球内侧面时，把对侧半球变成玻璃（值为被隐去的一侧）
  function applyX() {
    const x = wantX(), sel = st.sel, inStem = ['sn', 'rn', 'v4'].includes(sel), dim = x === 1;
    const a = sel && !x && modeOf(sel) ? anchorOf(sel) : null;
    HID = a && a.med ? (a.side === 'L' ? 'R' : 'L') : '';
    cortex.forEach(m => setShell(m, x ? 0.2 : m.userData.side === HID ? 0.16 : 1));
    if (cbMesh) setShell(cbMesh, x ? 0.24 : 1);
    ['midbrain', 'pons', 'medulla'].forEach(id => (byId[id] || []).forEach(m => setShell(m, (x === 2 || inStem) ? 0.3 : 1)));
    const own = sel && byId[sel] ? byId[sel][0].userData.layer : '';
    for (const m of pick) {
      const L = m.userData.layer; if (!m.userData.id || L === 'stem') continue;
      ghost(m, !dim || m.userData.id === sel ? 1 : (KEEP[own] && KEEP[own][L]) || (m.userData.id === 'ic' ? 0.12 : 0.26));
    }
    for (const m of pick) {   // 脑干保持实心（神经、动脉要有依附），没选中时退成冷灰
      if (m.userData.layer !== 'stem') continue; const mt = m.material, u = mt.userData; if (!u.c) u.c = mt.color.clone();
      mt.color.copy(u.c); if (dim && m.userData.id !== sel) mt.color.lerp(quiet, 0.6).multiplyScalar(0.62);
    }
    applyLayers();
  }
  function applyLayers() { for (const m of pick) m.visible = !!st.layers[m.userData.layer] && !(HID && m.userData.sx === HID); }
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
  const MEDIAL = {};
  function computeAnchors() {
    for (const m of cortex) {
      const d = m.userData.d, pos = m.geometry.attributes.position, nor = m.geometry.attributes.normal, sg = m.userData.side === 'L' ? 1 : -1;
      for (const [mode, arr, names] of [['anat', d.lobe, BR.LOBES], ['func', d.func, BR.FUNCS], ['vasc', d.terr, BR.TERRS]]) {
        const acc = {};
        for (let pass = 0; pass < 2; pass++) for (let i = 0; i < arr.length; i++) {
          const id = names[arr[i]]; if (!id) continue;
          const a = acc[id] || (acc[id] = [0, 1].map(() => ({ x: 0, y: 0, z: 0, n: 0, v: new THREE.Vector3() })));
          if (pass === 0 && nor.getX(i) * sg < 0.35) continue;
          const b = a[pass]; b.x += pos.getX(i); b.y += pos.getY(i); b.z += pos.getZ(i); b.n++; b.v.x += nor.getX(i); b.v.y += nor.getY(i); b.v.z += nor.getZ(i);
        }
        if (mode === 'vasc') {
          let k = -1, bd = 1e9; const t = [sg * 0.12, 3.4, 1.6];
          for (let i = 0; i < arr.length; i++) { if (names[arr[i]] !== 'aca' || nor.getX(i) * sg > -0.6) continue; const dd = (pos.getX(i) - t[0]) ** 2 + (pos.getY(i) - t[1]) ** 2 + (pos.getZ(i) - t[2]) ** 2; if (dd < bd) { bd = dd; k = i; } }
          if (k >= 0) MEDIAL['aca' + m.userData.side] = { id: 'aca', mode, side: m.userData.side, med: true, p: new THREE.Vector3(pos.getX(k), pos.getY(k), pos.getZ(k)), n: new THREE.Vector3(-sg, 0.12, 0.1) };
        }
        for (const id in acc) {
          const a = acc[id][0].n > 40 ? acc[id][0] : acc[id][1], av = a.v.normalize(), cx = a.x / a.n, cy = a.y / a.n, cz = a.z / a.n;
          let best = -1, bd = 1e9;
          for (let i = 0; i < arr.length; i++) {
            if (names[arr[i]] !== id) continue;
            const dd = (pos.getX(i) - cx) ** 2 + (pos.getY(i) - cy) ** 2 + (pos.getZ(i) - cz) ** 2;
            if (dd < bd) { bd = dd; best = i; }
          }
          anchors[mode + '|' + id + '|' + m.userData.side] = { id, mode, side: m.userData.side, med: av.x * sg < -0.5,
            p: new THREE.Vector3(pos.getX(best), pos.getY(best), pos.getZ(best)), n: av };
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
    const md = modeOf(id), mk = MEDIAL[id + (st.layers.hemiL ? 'L' : 'R')];
    if (mk) return mk;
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
      el.textContent = sel && st.hideName ? '？' : (cn ? S[id].num + ' ' : '') + short(id); if (sel) el.className = 'sel'; else if (wantX() === 1) el.className = 'far';
      box.appendChild(el); labelList.push({ el, p: a.p, n: a.n, sel, side: a.side, med: a.med, cn });
    };
    if (st.labels) {
      if (!wantX()) {
        for (const k in anchors) {
          const a = anchors[k];
          if (a.mode === 'all') { if (st.layers.cb && a.id !== st.sel) addL(a.id, a); continue; }
          if (HID && a.side) continue;
          if (a.mode !== st.mode || !st.layers[a.side === 'L' ? 'hemiL' : 'hemiR'] || a.id === st.sel) continue;
          if (st.mode === 'anat' && ['cc', 'thalamus', 'hypoth'].includes(a.id)) continue;
          if (a.med && st.layers[a.side === 'L' ? 'hemiR' : 'hemiL'] && st.slice !== 'sagittal') continue;
          addL(a.id, a);
        }
      } else {
        const own = st.sel && byId[st.sel] ? byId[st.sel][0].userData.layer : '';
        if (st.xray || own !== 'cn') LBL_DEEP.forEach(id => { const m = byId[id] && byId[id][0]; if (m && m.visible && id !== st.sel) addL(id, meshAnchor(m)); });
      }
      if (st.layers.cn) Object.keys(S).forEach(id => {
        if (!S[id].nerve || id === st.sel || !byId[id]) return;
        const cv = byId[id][0].userData.curve;
        addL(id, cv ? { p: cv.getPointAt(CN_T[id] || 0.5) } : meshAnchor(byId[id][0]), false, true);
      });
    }
    if (st.sel) { const a = st.selP ? { p: st.selP, n: null } : anchorOf(st.sel); addL(st.sel, a, true); }
  }
  const pv = new THREE.Vector3(), tv = new THREE.Vector3(), OFF = [0, -21, 21, -41, 41];
  let fixed = [];
  function fixedRects() {   // 控件占的地方不放标签
    const o = stage.getBoundingClientRect();
    fixed = Array.from(document.querySelectorAll('#bottom>*,#tools>*,#full')).map(e => e.getBoundingClientRect()).filter(r => r.width).map(r => [r.left - o.left - 4, r.top - o.top - 4, r.right - o.left + 4, r.bottom - o.top + 4]);
  }
  function updateLabels() {
    const w = stage.clientWidth, h = stage.clientHeight, vis = [];
    for (const L of labelList) {
      let show = true;
      if (L.n && !L.sel) { tv.copy(cam.position).sub(L.p); show = tv.dot(L.n) > 0; if (L.side === 'L' || L.side === 'R') { const sg = (L.side === 'L' ? 1 : -1) * (L.med ? -1 : 1); if (sg * cam.position.x < -3) show = false; } }
      if (show && L.cn && !wantX() && cam.position.y > ctl.target.y + 3) show = false;
      if (show && !L.sel && st.slice !== 'none' && clip.distanceToPoint(L.p) < -0.2) show = false;
      if (show) { pv.copy(L.p).project(cam); if (pv.z > 1) show = false; }
      if (!show) { L.el.style.display = 'none'; continue; }
      L.x = (pv.x + 1) / 2 * w; L.y = (1 - pv.y) / 2 * h; L.z = L.sel ? -9 : pv.z; vis.push(L);
    }
    vis.sort((p, q) => p.z - q.z);
    const put = fixed.slice();
    for (const L of vis) {
      L.el.style.display = '';
      if (!L.w) { L.w = L.el.offsetWidth / 2 + 3; L.h = L.el.offsetHeight / 2 + 2; }
      let dy = null;
      if (L.sel) dy = L.y > 96 ? -52 : 52;
      else for (const o of [L.dy || 0].concat(OFF)) { const y = L.y + o; if (!put.some(r => L.x - L.w < r[2] && L.x + L.w > r[0] && y - L.h < r[3] && y + L.h > r[1])) { dy = o; break; } }
      if (dy == null) { L.el.style.display = 'none'; L.oy = null; continue; }
      L.dy = dy; L.oy = L.oy == null ? dy : L.oy + (dy - L.oy) * 0.22;
      put.push([L.x - L.w, L.y + dy - L.h, L.x + L.w, L.y + dy + L.h]); if (L.sel) { put.push([L.x - 9, L.y - 9, L.x + 9, L.y + 9]); L.el.classList.toggle('low', dy > 0); }
      L.el.style.transform = 'translate(-50%,-50%) translate(' + L.x.toFixed(1) + 'px,' + (L.y + L.oy).toFixed(1) + 'px)';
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
  function setLayer(k, v) { st.layers[k] = v; applyX(); recolor(); save(); buildLabels(); }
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
    const LOOK = { cbh: [0.74, -0.02, -0.72], fusi: [0.42, -0.9, 0.2], basilar: [0.5, -0.22, 0.84], vert: [0.5, -0.22, 0.84], sca: [0.84, -0.3, 0.45], aica: [0.84, -0.35, 0.42], pica: [0.86, -0.3, -0.42], pcom: [0.5, -0.62, 0.6], acom: [0.4, -0.55, 0.73], sn: [0.9, 0.12, 0.42], rn: [0.9, 0.12, 0.42] }[id], glassy = wantX() === 1;
    // 越小的结构镜头越近
    const near = !glassy ? 0.82 : (() => { const g = byId[id][0], v = new THREE.Vector3().setFromMatrixScale(g.matrixWorld), r = g.geometry.boundingSphere.radius * Math.max(v.x, v.y, v.z); return r < 0.3 ? 0.4 : r < 0.62 ? 0.52 : r < 1.1 ? 0.62 : 0.7; })();
    const dir = LOOK ? new THREE.Vector3(...LOOK) : a.n ? a.n.clone() : S[id].nerve ? new THREE.Vector3(p.x >= 0 ? 0.75 : -0.75, -0.7, 0.55) : new THREE.Vector3(p.x >= 0 ? 1 : -1, 0.55, 0.6);
    if (!LOOK && Math.abs(p.x) < 0.3 && !a.n) dir.set(1, 0.35, 0.25);
    flyTo(p.clone().multiplyScalar(near < 0.6 ? 0.86 : 0.5).add(new THREE.Vector3(0, -0.3, 0)), dir, fitDist() * near);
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
    const c = pick.filter(m => m.visible && !m.userData.thru);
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
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); haloW.value.set(4.6 / w, 4.6 / h); setTimeout(fixedRects, 0);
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
