// 程序化生成大脑与小脑表面。坐标：+x = 患者左侧，+y = 上，+z = 前（单位约为 cm）
(function () {
  // ---------- 噪声与 SDF 工具 ----------
  const P = new Uint8Array(512);
  { const p = []; for (let i = 0; i < 256; i++) p[i] = i; let s = 20240611;
    for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); const t = p[i]; p[i] = p[j]; p[j] = t; }
    for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  function grad(h, x, y, z) { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
  function noise(x, y, z) {
    const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z); const X = fx & 255, Y = fy & 255, Z = fz & 255;
    x -= fx; y -= fy; z -= fz; const u = fade(x), v = fade(y), w = fade(z);
    const A = P[X] + Y, AA = P[A] + Z, AB = P[A + 1] + Z, B = P[X + 1] + Y, BA = P[B] + Z, BB = P[B + 1] + Z;
    return mix(mix(mix(grad(P[AA], x, y, z), grad(P[BA], x - 1, y, z), u), mix(grad(P[AB], x, y - 1, z), grad(P[BB], x - 1, y - 1, z), u), v),
      mix(mix(grad(P[AA + 1], x, y, z - 1), grad(P[BA + 1], x - 1, y, z - 1), u), mix(grad(P[AB + 1], x, y - 1, z - 1), grad(P[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  }
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function ell(x, y, z, a, b, c) {
    const k0 = Math.sqrt((x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2);
    const k1 = Math.sqrt((x / a / a) ** 2 + (y / b / b) ** 2 + (z / c / c) ** 2) || 1e-6;
    return k0 * (k0 - 1) / k1;
  }
  function smin(a, b, k) { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; }
  const smax = (a, b, k) => -smin(-a, -b, k);
  function cap(x, y, z, ax, ay, az, bx, by, bz, r) {
    const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az;
    const h = Math.max(0, Math.min(1, (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)));
    return Math.hypot(px - dx * h, py - dy * h, pz - dz * h) - r;
  }
  const groove = (d, w, depth) => -depth * Math.exp(-((d / w) ** 2));

  // ---------- 大脑半球（以左半球为模板） ----------
  const TA = 0.16, TC = [4.1, -1.4, -0.4], TR = [2.4, 1.68, 4.0];
  const C = new Float64Array(5);
  function comps(x, y, z) {
    C[0] = ell(x - 3.0, y - 1.9, z + 0.3, 3.7, 3.45, 7.0);       // 背侧大脑
    C[1] = ell(x - 2.9, y - 1.2, z - 3.6, 3.2, 2.9, 3.9);        // 额叶下部
    const wy = y - TC[1], wz = z - TC[2];
    const ly = Math.sin(TA) * wz + Math.cos(TA) * wy, lz = Math.cos(TA) * wz - Math.sin(TA) * wy;
    C[2] = ell(x - TC[0], ly, lz, TR[0], TR[1], TR[2]);           // 颞叶
    C[3] = ell(x - 2.6, y - 1.1, z + 4.6, 2.9, 2.7, 3.3);        // 枕叶
    C[4] = smin(smin(C[0], C[1], 1.2), C[3], 1.2);               // 除颞叶外
    return C;
  }
  function hemi(x, y, z) { const c = comps(x, y, z); return smax(smin(c[4], c[2], 0.4), 0.15 - x, 0.5); }
  const tLocal = (y, z) => { const wy = y - TC[1], wz = z - TC[2]; return [Math.sin(TA) * wz + Math.cos(TA) * wy, Math.cos(TA) * wz - Math.sin(TA) * wy]; };

  // 解剖标志线
  const zcs = y => -0.9 + 0.36 * (5.3 - y);                 // 中央沟
  const zpo = y => -3.4 - 0.27 * (y - 0.5);                 // 顶枕沟（内侧）
  const zocc = y => -4.6 - 0.12 * (4.5 - y);                // 枕叶外侧界
  const ycal = z => 0.5 - (z + 3.5) * 0.1;                  // 距状沟
  const CCP = [[2.2, 0.15], [2.85, 0.75], [2.6, 1.75], [1.4, 2.3], [-0.5, 2.45], [-2.2, 2.25], [-3.15, 1.6], [-3.05, 0.95]];
  const CCS = [];
  for (let i = 0; i < CCP.length - 1; i++) for (let t = 0; t < 1; t += 0.08) CCS.push([mix(CCP[i][0], CCP[i + 1][0], t), mix(CCP[i][1], CCP[i + 1][1], t)]);
  function ccDist(z, y) { let m = 1e9; for (const p of CCS) { const d = (z - p[0]) ** 2 + (y - p[1]) ** 2; if (d < m) m = d; } return Math.sqrt(m); }

  const LOBES = ['frontal', 'parietal', 'temporal', 'occipital', 'limbic', 'cc', 'thalamus', 'hypoth'];
  const FUNCS = ['', 'm1', 's1', 'para', 'sma', 'fef', 'pfc', 'ofc', 'broca', 'wernicke', 'a1', 'v1', 'ipl', 'spl', 'fusi'];
  const TERRS = ['', 'aca', 'mca', 'pca'];

  function lobeOf(x, y, z, nx, ny, c) {
    const med = x < 0.8 && nx < -0.55;
    if (med) {
      const cd = ccDist(z, y);
      if (cd < 0.42) return 'cc';
      if (((z + 0.2) / 2.75) ** 2 + ((y - 0.25) / 1.75) ** 2 < 1) return y > -0.25 ? 'thalamus' : 'hypoth';
      if (cd < 1.45 && y > -0.6 && z > -3.6) return 'limbic';
      if (z < zpo(y)) return 'occipital';
      return z > zcs(y) ? 'frontal' : 'parietal';
    }
    if (c[2] < c[4]) {                                   // 属于颞叶团块
      if (z < zocc(y) - 0.3) return 'occipital';
      if (nx < -0.35 && x < 3.4) return 'limbic';        // 海马旁回
      return 'temporal';
    }
    if (z < zocc(y)) return 'occipital';
    return z > zcs(y) ? 'frontal' : 'parietal';
  }
  function funcOf(x, y, z, nx, ny, lobe, left) {
    const dcs = z - zcs(y), med = x < 0.8 && nx < -0.55;
    if (lobe === 'frontal' || lobe === 'parietal') {
      if (med && y > 2.3 && Math.abs(dcs) < 1.15) return 'para';
      if (lobe === 'frontal') {
        if (!med && dcs < 1.05 && y > 0.2) return 'm1';
        if (med && y > 2.3 && dcs < 3.1) return 'sma';
        if (ny < -0.45 && z > 1.2) return 'ofc';
        if (left && !med && dcs < 3.3 && y > -0.8 && y < 1.55 && x > 2.4) return 'broca';
        if (!med && dcs < 2.25 && y > 2.5 && y < 4.2) return 'fef';
        return med && y < 2.3 ? '' : 'pfc';
      }
      if (med) return '';
      if (dcs > -1.1) return 's1';
      return y < 3.0 ? 'ipl' : 'spl';
    }
    if (lobe === 'temporal') {
      const t = tLocal(y, z), lyN = t[0] / TR[1];
      if (ny < -0.5 && x < 5.2) return 'fusi';
      if (lyN > 0.4 && t[1] > -1.4 && t[1] < 0.7) return 'a1';
      if (left && lyN > 0.15 && t[1] <= -1.4 && t[1] > -3.7) return 'wernicke';
      return '';
    }
    if (lobe === 'occipital') {
      if ((med && y > -0.9 && y < 2.1) || z < -7.15) return 'v1';
      if (ny < -0.5) return 'fusi';
    }
    return '';
  }
  function terrOf(x, y, z, nx, ny, lobe) {
    const med = x < 0.8 && nx < -0.55;
    if (lobe === 'thalamus' || lobe === 'hypoth') return '';
    if (lobe === 'occipital' || (lobe === 'temporal' && (ny < -0.45 || nx < -0.3)) || (lobe === 'limbic' && !med) || (lobe === 'cc' && z < -2.5)) return 'pca';
    if (med || lobe === 'cc' || (y > 3.2 && x < 2.0 && z > -4.5) || (ny < -0.5 && x < 1.4 && z > 1)) return 'aca';
    return 'mca';
  }
  function sulci(x, y, z, nx, c, lobe) {
    const med = x < 0.8 && nx < -0.55;
    if (med && (lobe === 'cc' || lobe === 'thalamus' || lobe === 'hypoth')) return 0;
    let d = -0.27 * (1 - ss(0, 0.2, Math.abs(noise(x * 0.55 + 1.7, y * 0.55, z * 0.55))))
      - 0.13 * (1 - ss(0, 0.14, Math.abs(noise(x * 1.25 + 9.1, y * 1.25, z * 1.25))));
    if (y > 0.4) d += groove(z - zcs(y), 0.2, 0.5) * ss(0.4, 1.0, y);
    if (!med && y > 1.4) { d += groove(z - zcs(y) - 1.3, 0.16, 0.25); d += groove(z - zcs(y) + 1.3, 0.16, 0.25); }
    if (x > 2.2) d += groove(c[2] - c[4], 0.28, 0.6) * ss(2.2, 3.2, x);   // 外侧沟
    if (lobe === 'temporal') { const t = tLocal(y, z); d += groove(t[0] / TR[1] - 0.15, 0.13, 0.3); }
    if (med) {
      const cd = ccDist(z, y);
      d += groove(cd - 1.5, 0.17, 0.38) * ss(-0.6, 0.3, y);
      d += groove(z - zpo(y), 0.2, 0.45) * ss(0, 0.6, y);
      if (z < -3.4) d += groove(y - ycal(z), 0.2, 0.45);
      if (cd < 1.45) d *= 0.4;
    }
    return d + 0.05;
  }

  // ---------- Surface Nets 等值面提取 ----------
  function nets(f, mn, mx, h) {
    const nx = Math.ceil((mx[0] - mn[0]) / h) + 1, ny = Math.ceil((mx[1] - mn[1]) / h) + 1, nz = Math.ceil((mx[2] - mn[2]) / h) + 1;
    const F = new Float32Array(nx * ny * nz); let n = 0;
    for (let k = 0; k < nz; k++) { const z = mn[2] + k * h; for (let j = 0; j < ny; j++) { const y = mn[1] + j * h; for (let i = 0; i < nx; i++) F[n++] = f(mn[0] + i * h, y, z); } }
    const cx = nx - 1, cy = ny - 1, cz = nz - 1, sy = nx, sz = nx * ny;
    const V = new Int32Array(cx * cy * cz).fill(-1), pos = [], g = new Float32Array(8);
    const co = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const ed = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (let k = 0; k < cz; k++) for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) {
      const b = i + j * sy + k * sz; let m = 0;
      for (let c = 0; c < 8; c++) { const o = co[c]; const v = F[b + o[0] + o[1] * sy + o[2] * sz]; g[c] = v; if (v < 0) m |= 1 << c; }
      if (m === 0 || m === 255) continue;
      let ax = 0, ay = 0, az = 0, cnt = 0;
      for (const e of ed) { const ga = g[e[0]], gb = g[e[1]]; if ((ga < 0) !== (gb < 0)) { const t = ga / (ga - gb), A = co[e[0]], B = co[e[1]]; ax += A[0] + t * (B[0] - A[0]); ay += A[1] + t * (B[1] - A[1]); az += A[2] + t * (B[2] - A[2]); cnt++; } }
      V[i + j * cx + k * cx * cy] = pos.length / 3;
      pos.push(mn[0] + (i + ax / cnt) * h, mn[1] + (j + ay / cnt) * h, mn[2] + (k + az / cnt) * h);
    }
    const idx = [], cid = (i, j, k) => V[i + j * cx + k * cx * cy];
    const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
    for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const v0 = F[i + j * sy + k * sz] < 0;
      if (i < cx && j > 0 && j < cy && k > 0 && k < cz && v0 !== (F[i + 1 + j * sy + k * sz] < 0))
        quad(cid(i, j - 1, k - 1), cid(i, j, k - 1), cid(i, j, k), cid(i, j - 1, k), !v0);
      if (j < cy && i > 0 && i < cx && k > 0 && k < cz && v0 !== (F[i + (j + 1) * sy + k * sz] < 0))
        quad(cid(i - 1, j, k - 1), cid(i - 1, j, k), cid(i, j, k), cid(i, j, k - 1), !v0);
      if (k < cz && i > 0 && i < cx && j > 0 && j < cy && v0 !== (F[i + j * sy + (k + 1) * sz] < 0))
        quad(cid(i - 1, j - 1, k), cid(i, j - 1, k), cid(i, j, k), cid(i - 1, j, k), !v0);
    }
    return { pos: new Float32Array(pos), idx: new Uint32Array(idx) };
  }
  function geoOf(m) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3));
    g.setIndex(new THREE.BufferAttribute(m.idx, 1));
    g.computeVertexNormals(); return g;
  }
  function mirror(geo) {
    const g = geo.clone(), p = g.attributes.position.array, ix = g.index.array;
    for (let i = 0; i < p.length; i += 3) p[i] = -p[i];
    for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
    g.computeVertexNormals(); return g;
  }

  function buildHemis() {
    const geo = geoOf(nets(hemi, [0, -3.4, -8.5], [7.1, 5.8, 8.1], 0.1));
    const p = geo.attributes.position.array, nr = geo.attributes.normal.array, n = p.length / 3;
    const L = { lobe: new Uint8Array(n), func: new Uint8Array(n), terr: new Uint8Array(n) };
    const R = { lobe: L.lobe, func: new Uint8Array(n), terr: L.terr };
    L.deep = R.deep = new Float32Array(n);   // 脑沟深度，0 为脑回表面
    for (let i = 0; i < n; i++) {
      const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], nx = nr[i * 3], ny = nr[i * 3 + 1];
      const c = comps(x, y, z), lobe = lobeOf(x, y, z, nx, ny, c);
      L.lobe[i] = LOBES.indexOf(lobe);
      L.func[i] = FUNCS.indexOf(funcOf(x, y, z, nx, ny, lobe, true));
      R.func[i] = FUNCS.indexOf(funcOf(x, y, z, nx, ny, lobe, false));
      L.terr[i] = TERRS.indexOf(terrOf(x, y, z, nx, ny, lobe));
      const d = sulci(x, y, z, nx, c, lobe);
      L.deep[i] = Math.max(0, 0.05 - d);
      p[i * 3] += nr[i * 3] * d; p[i * 3 + 1] += ny * d; p[i * 3 + 2] += nr[i * 3 + 2] * d;
      if (p[i * 3] < 0.12) p[i * 3] = 0.12;
    }
    geo.computeVertexNormals();
    L.geo = geo; R.geo = mirror(geo);
    return { L, R };
  }

  // ---------- 小脑 ----------
  function cb(x, y, z) {
    const ax = Math.abs(x);
    let d = ell(ax - 2.25, y + 3.65, z + 5.0, 2.6, 1.85, 2.55);
    d = smin(d, ell(x, y + 3.5, z + 4.75, 1.15, 1.75, 2.35), 0.7);
    d = smin(d, cap(ax, y, z, 1.0, -2.85, -1.7, 2.0, -3.3, -3.1, 0.62), 0.5);
    return smax(d, y + 1.55, 0.6);
  }
  function buildCerebellum() {
    const geo = geoOf(nets(cb, [-5.2, -6.0, -8.0], [5.2, -1.2, -1.0], 0.085));
    const p = geo.attributes.position.array, nr = geo.attributes.normal.array, n = p.length / 3, part = new Uint8Array(n), deep = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], ax = Math.abs(x);
      part[i] = ax < 1.05 ? 1 : 0;
      const ph = Math.atan2(y + 3.65, z + 5.0);
      let d = -0.09 * (1 - Math.abs(Math.sin(ph * 17 + ax * 0.35)));
      const dh = Math.atan2(Math.sin(ph - Math.PI), Math.cos(ph - Math.PI));
      d += groove(dh, 0.07, 0.32) * ss(0.9, 1.6, ax);
      d += groove(ax - 1.08, 0.16, 0.18) * ss(-2.4, -3.2, z);
      if (z > -2.6) d *= 0.3;
      deep[i] = Math.max(0, -d);
      p[i * 3] += nr[i * 3] * d; p[i * 3 + 1] += nr[i * 3 + 1] * d; p[i * 3 + 2] += nr[i * 3 + 2] * d;
    }
    geo.computeVertexNormals();
    return { geo, part, deep };
  }

  // 把控制点贴到皮层表面（血管走行用）
  function toSurf(pt, off) {
    let [x, y, z] = pt; const e = 0.02;
    for (let i = 0; i < 14; i++) {
      const d = hemi(x, y, z) - off;
      const gx = (hemi(x + e, y, z) - hemi(x - e, y, z)) / (2 * e), gy = (hemi(x, y + e, z) - hemi(x, y - e, z)) / (2 * e), gz = (hemi(x, y, z + e) - hemi(x, y, z - e)) / (2 * e);
      const gl = Math.hypot(gx, gy, gz) || 1; x -= gx / gl * d; y -= gy / gl * d; z -= gz / gl * d;
    }
    return [x, y, z];
  }

  window.BR = { buildHemis, buildCerebellum, toSurf, LOBES, FUNCS, TERRS };
})();
