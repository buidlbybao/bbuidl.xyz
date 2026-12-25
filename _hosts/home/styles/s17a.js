{ ...(() => {
// ============================================================================================
// KIỂU 17 · BAUHAUS · PHẦN a: 01 khu xe, 03 bếp, 04 cầu thang, 08 ban công, 12 sân thượng
// ============================================================================================
const nc = { cast: false };
// len chân nhiều đoạn: runs [[f, c, d, a0, a1]…]
const skirtM = (F, runs, h, t, m, z = 0) => { for (const [f, c, d, a, b] of runs) { const e = [c, c + d * t].sort((p, q) => p - q); f === 'x' ? K.box(e[0], e[1], a, b, F + z, F + z + h, m, nc) : K.box(a, b, e[0], e[1], F + z, F + z + h, m, nc); } };
// gộp nhiều món của thư viện thành một món (ít lưới); bóng tiếp xúc dời ra ngoài
const one = (name, f) => { const L = STY.lib, c = L.contact, q = []; L.contact = (...a) => q.push(a); try { K.item(name, f); } finally { L.contact = c; } q.forEach(a => L.contact(...a)); };
const discY = (x, y0, y1, z, r, m, seg = 36) => { const o = K.cyl(0, 0, 0, y1 - y0, r, m, { seg }); o.rotation.x = Math.PI / 2; o.position.copy(V3([x, (y0 + y1) / 2, z])); return o; };
const discX = (x0, x1, y, z, r, m, seg = 36) => { const o = K.cyl(0, 0, 0, x1 - x0, r, m, { seg }); o.rotation.z = Math.PI / 2; o.position.copy(V3([(x0 + x1) / 2, y, z])); return o; };
// lá: hình lá 6 tam giác, bụi, túm
let lg; const leafG = () => lg ??= (() => { const g = new THREE.BufferGeometry(), P = [[0, 0, 0], [-0.36, 0.22, 0.09], [-0.44, 0.52, 0.12], [0, 1, -0.04], [0.44, 0.52, 0.12], [0.36, 0.22, 0.09], [0, 0.5, 0]], v = []; for (let i = 0; i < 6; i++) v.push(...P[6], ...P[(i + 1) % 6], ...P[i]); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(36), 2)); g.computeVertexNormals(); return g; })();
const UPV = new THREE.Vector3(0, 1, 0), qd = (a, t) => new THREE.Quaternion().setFromUnitVectors(UPV, new THREE.Vector3(Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t))).multiply(new THREE.Quaternion().setFromAxisAngle(UPV, K.R(0, 6.28)));
const lc = (h = [0.22, 0.3], l = [0.2, 0.38], s = [0.28, 0.46]) => K.hsl(K.R(...h), K.R(...s), K.R(...l));
const tuft = (o, x, y, z, h, n, { w = 14, spread = 0.55, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const L = h * K.R(0.6, 1); o.push({ p: [x + K.R(-25, 25), y + K.R(-25, 25), z], s: [w * K.R(0.7, 1.3), L, L * 0.4], q: qd(i * 2.399, K.R(0.04, spread)), c: lc(hue, l, s) }); } };
const bush = (o, x, y, z, r, h, n, { len = 70, asp = 0.5, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = K.R(0, 6.28), e = Math.acos(K.R(-0.2, 1)), k = K.R(0.55, 1), L = len * K.R(0.7, 1.25); o.push({ p: [x + Math.cos(a) * Math.sin(e) * r * k, y + Math.sin(a) * Math.sin(e) * r * k, z + h * 0.45 + Math.cos(e) * h * 0.55 * k], s: [L * asp, L, L * 0.6], q: qd(a, Math.min(2, e + K.R(-0.4, 0.7))), c: lc(hue, l, s) }); } };
const Z = {

// ================================================================ 01 · KHU XE, CỔNG
'01': () => {
// 3 xe chéo 75° sát trục B, x 3 420 → 4 550 trống trước tủ điện + sạc EV; trục A: cây → áo mưa → băng ngồi, kệ nón → tủ giày, gương.
// Ý: sàn xám như bãi xe có vạch vàng và số 1–2–3; tam giác vàng khổng lồ dốc lên về phía cửa nhà; số tầng 1 đỏ.
cur = G[1]; LAYER = 'xe1'; const L = STY.lib, M = K.M, F = K.F(1), FF = F + 3, C = K.CL(1), YA = 100, YB = 3920, H1 = 1050, HD = 2180, CLh = C - F, TOP = 3400 - F;
const dark = K.std({ color: '#101012', roughness: 0.95 }), VG = L.paint('vang');
const ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 14, 9), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
const rb = (x0, x1, y0, y1, z0, z1, r, mat) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return m; };
const tb = (pts, r, mat, seg = 8) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(p)), false, 'catmullrom', 0.4), seg, r * S, 6), mat);
K.wipe(1, 4400, 5300, 100, 470, ['khach1']); K.relight('gara', 1, 0, 5300, 0, 4020);
// ================= SÀN
K.floor(1, 0, 240, 100, 3920, M.floorOut); K.floor(1, 360, 4380, 100, 3920, M.floorOut); K.floor(1, 4380, 5300, 100, 3920, L.rubber('than')); K.floor(1, 240, 360, 100, 3920, dark, 1);
K.on('san', () => K.item('Rãnh thu nước + nắp khe', () => { for (const x of [240, 354]) K.box(x, x + 6, YA, YB, F, F + 5, M.black, nc); for (let y = YA + 8; y < YB - 8; y += 24) K.box(246, 354, y, y + 13, F + 1, F + 4.5, M.black, nc); }));
const AN = 75 * Math.PI / 180, ux = Math.cos(AN), uy = Math.sin(AN), CX = [1300, 2100, 2900], CY = 2840;
K.on('san', () => K.item('Vạch xe vàng, số 1 – 2 – 3', () => { const y0 = 1840, y1 = 3880, m = L.lac('vang'), X = (c, y) => c + (y - CY) * ux / uy; for (const c of [900, 1700, 2500, 3300]) K.ext('z', [[X(c, y0) - 45, y0], [X(c, y0) + 45, y0], [X(c, y1) + 45, y1], [X(c, y1) - 45, y1]], F + 2, F + 4.2, m, [], nc); K.box(X(900, y0) - 45, X(3300, y0) + 45, y0 - 90, y0, F + 2, F + 4.2, m, nc);
  CX.forEach((c, i) => L.digit(i + 1, 420, 84).forEach(p => K.ext('z', p.map(([a, b]) => [X(c, 1300) - b + 210, 1290 + a]), F + 2, F + 4.4 + i * 0.01, L.lac('trang'), [], nc))); K.box(4364, 4380, YA, YB, F, F + 5, L.chrome, nc); }));
K.on('san', () => K.item('Thảm chùi chân đĩa đỏ Ø1 000', () => { K.box(4560, 5230, 1100, 2770, F + 2, F + 8, M.black, nc); K.ext('z', L.circ(4895, 1935, 300, 56), F + 8, F + 9.5, L.fab('do', 14), [], nc); }));
// ================= TƯỜNG
const TI = L.tiles('#d5d8d8', { w: 150, joint: 3, grout: '#9da2a4', n: 7, z0: F + 100, rough: 0.28 }), P = M.p1;
const runs = [['y', YA, 1, 220, 1000, TOP], ['y', YA, 1, 1000, 2400, CLh], ['y', YA, 1, 2700, 3190, CLh], ['y', 200, 1, 2400, 2700, CLh], ['x', 2400, -1, 100, 200, CLh], ['x', 2700, 1, 100, 200, CLh],
  ['y', YB, -1, 220, 1000, TOP], ['y', YB, -1, 1000, 2400, CLh], ['y', YB, -1, 2700, 5290, CLh], ['y', 3820, -1, 2400, 2700, CLh], ['x', 2400, -1, 3820, 3920, CLh], ['x', 2700, 1, 3820, 3920, CLh], ['x', 220, 1, 100, 525, 2600], ['x', 220, 1, 3495, 3920, 2600]];
L.walls(1, runs.flatMap(([f, c, d, a, b, h]) => [[f, c, d, a, b, 100, H1, TI, [], 8], [f, c, d, a, b, H1, h, P, [], 4]]), 'Sơn, ốp tường');
L.walls(1, [['y', YA, 1, 3190, 5300, 0, CLh, P, [], 3], ['x', 5300, -1, 100, 450, 0, CLh, P, [], 6], ['x', 5300, -1, 450, 3420, HD, CLh, P, [], 6], ['x', 5300, -1, 3420, 3920, 0, CLh, P, [], 6]], 'Sơn quanh cửa');
K.on('tuongngan', () => { wallA.push(...K.item('Tam giác vàng 2 100 × 3 270', () => K.ext('y', [[3190, F], [5294, F], [5294, C - 1]], YA + 3, YA + 9, VG, [], nc))); });
K.item('Len cao su đen + nẹp đỉnh ốp', () => { const r = runs.map(q => q.slice(0, 5)); skirtM(F, r, 100, 12, L.rub); skirtM(F, r, 20, 14, L.lac('den'), H1); skirtM(F, [['y', YA + 9, 1, 3190, 5290], ['x', 5294, -1, 109, 450], ['x', 5294, -1, 3420, 3920]], 100, 10, L.rub); });
L.number('y', 3916, -1, 3230, F + 1290, 1, { H: 1250, w: 220, col: 'do', t0: 0, t1: 24 });
L.relief('x', 5294, -1, 1935, F + 2710, [['b', -1460, -300, 1460, -300, 26, 'den', 0, 14], ['o', 1130, 60, 230, 'do', 0, 18], ['v', 560, 0, 330, 330, 'xanh', 0, 18], ['e', 40, 5, 380, 340, 'den', 0, 18]], 'Ba hình trên cửa chính');
// ================= TRẦN
K.ceil(1, 1000, 5296, 100, 3920, 3); const zp = L.ceilPlane(1, 3420, 5120, 700, 3220, { drop: 70, side: 'x0', k: 0.32 });
// ================= TRỤC A: tủ giày, gương, băng ngồi, kệ nón
L.cabinet(4896, 266, 0, { w: 790, d: 312, h: 1100, leg: 120, name: 'Tủ giày ống trượt 790 × 330 × 1 100', cols: [{ k: 'drawers', n: 4, w: 1 }, { k: 'door', col: 'do', w: 0.62, side: -1 }, { k: 'door', col: 'den', w: 0.62, side: -1 }] });
K.item('Lỗ thoáng cánh tủ giày', () => { for (const [x, m] of [[4757, 'den'], [4580, 'trang']]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const o = discY(x + (i - 1) * 46, 412, 415.5, F + 260 + j * 46, 13, L.lac(m), 14); o.castShadow = false; } });
L.mirror('y', 109, 1, 4896, F + 1720, { R: 350, col: 'den' });
K.item('Khay chìa khoá, gốm khối', () => { L.vase(5140, 250, FF + 1100, 'chong', ['xanh', 'trang', 'do'], 0.75); L.vase(4680, 270, FF + 1100, 'chen', ['den'], 0.9); });
L.bench(3890, 292, 0, { w: 1180, d: 350, h: 450, cols: ['den', 'do', 'den', 'xanh'], ws: [0.4, 0.15, 0.3, 0.15], name: 'Băng thay giày 1 180 × 350' });
K.item('Dép dưới ghế', () => { for (const [x, m] of [[3560, L.lac('trang')], [3850, L.lac('vang')], [4100, L.lac('xanh')]]) for (const s of [0, 105]) { rb(x + s, x + s + 88, 170, 425, FF, FF + 20, 9, M.black); rb(x + s + 5, x + s + 83, 300, 418, FF + 16, FF + 58, 17, m); } });
K.item('Kệ nón ống mạ 1 060 × 270', () => { K.box(3360, 4420, 109, 379, F + 1622, F + 1640, L.lac('trang')); K.box(3360, 4420, 377, 381, F + 1618, F + 1644, L.lac('den')); for (const x of [3440, 4340]) L.tb([[x, 109, F + 1850], [x, 365, F + 1850], [x, 365, F + 1600], [x, 109, F + 1600]], 9, L.chrome, { R: 50 }); });
L.pegs('y', 109, 1, 3890, F + 1280, { n: 7, step: 140 });
const helmet = (x, y, z, mat, a) => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  K.lathe(0, 0, 0, [[104, 0], [118, 30], [128, 80], [126, 125], [108, 172], [70, 205], [28, 219], [0, 221]], mat, 20).scale.set(1.14, 1, 1);
  K.lathe(0, 0, 0, [[106, 0], [121, 0], [123, 14], [110, 14]], M.black, 20).scale.set(1.14, 1, 1);
  const v = K.add2(new THREE.SphereGeometry(131 * S, 16, 7, Math.PI * 0.68, Math.PI * 0.64, 0.95, 0.75), glassH); v.scale.set(1.16, 1, 1.02); v.position.copy(V3([4, 0, 78]));
  g.position.copy(V3([x, y, z])); g.rotation.y = a; cur = p0; };
const glassH = K.phy({ color: '#1b1d1d', roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }); K.add2 = (g, m) => add(g, m);
K.item('Nón bảo hiểm', () => { const cc = c => K.phy({ color: c, roughness: 0.35, clearcoat: 0.5 }); helmet(3620, 262, F + 1640, cc('#f1f1ed'), Math.PI / 2 + 0.25); helmet(3890, 262, F + 1640, cc('#c8281e'), Math.PI / 2); helmet(4170, 262, F + 1640, cc('#1d4f9f'), Math.PI / 2 - 0.3); });
const loft = (secs, mat, { n = 12, p = 2.4, y0 = 0, sub = 2, rip = 0 } = {}) => {
  const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), Q = [], N = secs.length;
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < sub; k++) { const s = j => secs[Math.max(0, Math.min(N - 1, i + j))]; Q.push([0, 1, 2, 3].map(j => cr(s(-1)[j], s(0)[j], s(1)[j], s(2)[j], k / sub))); } Q.push(secs[N - 1].slice(0, 4));
  const P = [], I = [], e = 2 / p, sg = v => Math.sign(v) * Math.abs(v) ** e;
  Q.forEach((q, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l;
    for (let k = 0; k < n; k++) { const t = k / n * 6.28318, c = sg(Math.cos(t)) * Math.max(1, q[2]), h = sg(Math.sin(t)) * Math.max(1, q[3]) + rip * (1 - i / Q.length) * Math.cos(c / 17); P.push((q[0] + nx * h) * S, (q[1] + nz * h) * S, (y0 + c) * S); } });
  for (let i = 0; i < Q.length - 1; i++) for (let k = 0; k < n; k++) { const a = i * n + k, b = i * n + (k + 1) % n; I.push(a, b, a + n, b, b + n, a + n); }
  for (const [i, f] of [[0, 1], [Q.length - 1, -1]]) { const c = P.length / 3; P.push(Q[i][0] * S, Q[i][1] * S, y0 * S); for (let k = 0; k < n; k++) { const a = i * n + k, b = i * n + (k + 1) % n; f > 0 ? I.push(c, b, a) : I.push(c, a, b); } }
  let v = 0; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3]; v += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) + P[a + 1] * (P[b + 2] * P[c] - P[b] * P[c + 2]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]); }
  if (v < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return add(g, mat); };
K.item('Áo mưa', () => {
  const rc = L.lac('vang'), p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  loft([[4, 660, 226, 34], [4, 900, 205, 36], [0, 1200, 178, 38], [0, 1420, 160, 40], [0, 1520, 138, 36], [0, 1575, 84, 32], [0, 1610, 52, 34]], rc, { p: 2, sub: 2, n: 44, rip: 13 });
  loft([[-6, 1570, 60, 30], [-12, 1620, 84, 34], [-14, 1670, 74, 30], [-10, 1712, 30, 16]], rc, { p: 2, n: 18, sub: 2 });
  for (const s of [-1, 1]) loft([[-6, 930, 38, 24], [-4, 1120, 44, 28], [0, 1380, 46, 34], [0, 1490, 40, 32], [0, 1545, 20, 16]], rc, { p: 2, y0: s * 158, n: 14, sub: 2 }).rotation.x = s * -0.045;
  K.box(47, 51, -5, 5, 700, 1540, L.lac('den')); g.rotation.y = Math.PI / 2; g.position.copy(V3([2950, 176, F])); cur = p0; });
L.pegs('y', 108, 1, 2950, F + 1712, { n: 3, step: 150 });
K.item('Khay hứng nước, ống ô', () => { K.box(2770, 3290, 114, 400, F + 3, F + 9, M.black, nc); for (let x = 2790; x < 3280; x += 24) K.box(x, x + 9, 124, 390, F + 9, F + 13, L.chrome, nc);
  tb([[3210, 250, F + 130], [3210, 250, F + 900]], 7, M.black, 2); K.cyl(3210, 250, F + 200, F + 780, 14, L.lac('do'), { r2: 34 }); tb([[3210, 250, F + 890], [3210, 250, F + 950], [3210, 272, F + 985], [3210, 297, F + 965], [3210, 299, F + 925]], 11, M.black, 14); K.cyl(3210, 250, F + 13, F + 420, 82, L.lac('trang'), { seg: 32, open: true }); K.cyl(3210, 250, F + 360, F + 424, 84, L.lac('den'), { seg: 32, open: true }); });
{ const z = L.pot(660, 345, { r: 190, h: 520, col: 'trang', kind: 'hop' }); K.plant(660, 345, z - 6, { h: 1150, r: 215, kind: 'fan', n: 90, l: [0.18, 0.36] }); }
// ================================================================ XE MÁY (gốc giữa xe, mũi về +x, bánh chạm z = 0)
const chrome = K.std({ color: '#c8c8c6', roughness: 0.22, metalness: 0.95 }), rub = K.std({ color: '#1c1c1c', roughness: 0.92 }), plast = K.std({ color: '#2a2a29', roughness: 0.75 }), alu = K.std({ color: '#8f9090', roughness: 0.4, metalness: 0.8 });
const lens = K.phy({ color: '#eef0ec', roughness: 0.08, clearcoat: 1 }), redL = K.phy({ color: '#7d1d18', roughness: 0.2, clearcoat: 0.8 }), plate = K.std({ color: '#eceae2', roughness: 0.6 });
const wheel = (x, R, tw, rim, spokes) => { const t = add(new THREE.TorusGeometry((R - tw) * S, tw * S, 6, 24), rub); t.position.copy(V3([x, 0, R]));
  const cy = (r, w, m, o) => { const c = add(new THREE.CylinderGeometry(r * S, r * S, w * S, 24, 1, !!o), m); c.rotation.x = Math.PI / 2; c.position.copy(V3([x, 0, R])); return c; };
  const r = R - tw * 1.75;
  if (!spokes) { cy(r, tw * 0.9, rim); cy(r * 0.62, tw * 1.15, rim); cy(r * 0.3, tw * 1.7, chrome); }
  else { const q = add(new THREE.TorusGeometry(r * S, 13 * S, 6, 28), rim); q.position.copy(V3([x, 0, R])); cy(34, 86, rim); const dk = cy(92, 6, chrome); dk.position.z = -38 * S;
    for (let i = 0; i < spokes; i++) { const a = i / spokes * 6.2832; K.bar([x + Math.cos(a) * 25, 0, R + Math.sin(a) * 25], [x + Math.cos(a + 0.25) * r, 0, R + Math.sin(a + 0.25) * r], 26, 14, rim); } } };
const arc = (x, z, R, a0, a1, hw, hh, mat) => loft(Array.from({ length: 9 }, (_, i) => { const t = (a0 + (a1 - a0) * i / 8) * Math.PI / 180, e = i === 0 || i === 8 ? 0.7 : 1; return [x + R * Math.cos(t), z + R * Math.sin(t), hw * e, hh]; }), mat, { p: 3, n: 12, sub: 1 });
const bars = (x, z, w, mat) => { for (const s of [-1, 1]) {
  tb([[x, s * 60, z], [x - 15, s * (w - 130), z + 12], [x - 60, s * w, z + 4]], 13, mat, 10); tb([[x - 32, s * (w - 95), z + 9], [x - 64, s * (w + 12), z + 4]], 18, rub, 4);
  tb([[x + 14, s * (w - 130), z + 6], [x + 10, s * (w - 60), z - 8], [x - 22, s * (w + 5), z - 10]], 5, chrome, 8);
  tb([[x + 2, s * (w - 150), z + 14], [x + 22, s * (w - 130), z + 110], [x + 4, s * (w - 90), z + 178]], 5, chrome, 10); } };
const mir = (x, y, z, m) => { const c = ball(x, y, z, 56, m, [0.3, 1, 0.92]); const g = ball(x - 12, y, z, 50, M.mirror, [0.18, 1, 0.92]); };
const stand = () => { for (const s of [-1, 1]) K.bar([-250, s * 70, 260], [-300, s * 130, 6], 18, 18, plast); K.bar([-300, -140, 10], [-300, 140, 10], 18, 14, plast); };
const vespa = (c, seat) => {
  wheel(655, 218, 52, alu); wheel(-600, 218, 54, alu);
  loft([[-868, 470, 60, 60], [-820, 492, 118, 125], [-690, 520, 150, 180], [-500, 535, 156, 205], [-300, 535, 148, 200], [-150, 500, 130, 190], [-70, 450, 100, 140]], c, { p: 2.5 });
  for (const s of [-1, 1]) { K.sphere(-500, s * 128, 455, 100, c, [3.35, 0.82, 1.75]); K.box(-330, -200, s * 196 - 4, s * 196 + 4, 470, 476, chrome, nc); K.box(-330, -200, s * 196 - 4, s * 196 + 4, 492, 498, chrome, nc); }
  loft([[-90, 330, 150, 40], [60, 300, 178, 20], [240, 296, 182, 18], [330, 330, 188, 16], [385, 450, 205, 14], [425, 620, 212, 14], [455, 790, 196, 16], [478, 915, 140, 24], [488, 985, 70, 34]], c, { p: 2.6 });
  for (const y of [-90, -45, 0, 45, 90]) K.box(-60, 250, y - 9, y + 9, 314, 322, rub, nc);
  loft([[545, 455, 30, 20], [510, 640, 44, 40], [505, 800, 48, 44], [505, 960, 40, 40]], c, { p: 2 }); 
  tb([[500, 0, 900], [575, 50, 500], [655, 72, 218]], 20, chrome, 10);
  arc(655, 218, 250, -5, 172, 82, 20, c); for (const s of [-1, 1]) ball(655, s * 62, 330, 100, c, [1.55, 0.28, 1.2]);
  loft([[395, 1000, 50, 40], [450, 1030, 105, 62], [510, 1035, 98, 66], [560, 1030, 78, 66]], c, { p: 2 });
  { const h = K.add2(new THREE.CylinderGeometry(72 * S, 72 * S, 40 * S, 32), chrome); h.rotation.z = Math.PI / 2; h.position.copy(V3([566, 0, 1030])); const l = ball(582, 0, 1030, 64, lens, [0.35, 1, 1]); }
  bars(440, 1045, 335, chrome); for (const s of [-1, 1]) mir(444, s * 262, 1240, chrome);
  loft([[-800, 742, 80, 22], [-740, 762, 125, 42], [-560, 770, 140, 46], [-400, 762, 142, 44], [-220, 758, 128, 42], [-90, 745, 92, 26]], seat, { p: 2.8 });
  loft([[-800, 712, 90, 14], [-500, 722, 146, 14], [-100, 716, 100, 14]], plast, { p: 3 });
  tb([[-790, -80, 790], [-880, -78, 800], [-900, 0, 802], [-880, 78, 800], [-790, 80, 790]], 8, chrome, 10);
  rb(-892, -858, -48, 48, 520, 590, 10, redL); rb(-880, -868, -95, 95, 330, 470, 4, plate); rb(-872, -840, -60, 60, 300, 500, 6, plast);
  loft([[-400, 185, 30, 30], [-520, 188, 46, 46], [-760, 226, 50, 50], [-830, 240, 40, 40]], alu, { y0: -126, p: 2, n: 16 }); rb(-640, -330, 20, 105, 150, 300, 30, plast); stand();
};
const scoot = (c, seat) => {
  wheel(660, 250, 42, plast, 5); wheel(-600, 245, 46, plast, 5);
  // thân sau vuốt đuôi, yếm, sàn
  loft([[-930, 770, 46, 22], [-840, 742, 92, 56], [-660, 690, 132, 100], [-450, 640, 146, 130], [-260, 580, 142, 160], [-130, 500, 128, 165], [-60, 430, 112, 120]], c, { p: 3 });
  loft([[-780, 560, 60, 36], [-560, 500, 122, 74], [-300, 420, 138, 94], [-60, 340, 140, 60]], plast, { p: 3 });
  loft([[-120, 320, 140, 44], [60, 300, 158, 28], [260, 300, 160, 26], [345, 350, 164, 24], [385, 480, 176, 26], [415, 650, 178, 26], [440, 800, 150, 28], [455, 930, 90, 30]], plast, { p: 3 });
  loft([[470, 340, 60, 26], [500, 470, 128, 44], [535, 640, 172, 52], [545, 760, 176, 54], [520, 880, 140, 50], [490, 960, 84, 36]], c, { p: 2.8 });
  for (const s of [-1, 1]) { const h = ball(578, s * 82, 742, 60, lens, [0.55, 1.15, 0.6]); h.rotation.x = s * 0.25; ball(560, s * 128, 640, 34, chrome, [0.5, 0.9, 1.3]); }
  K.box(596, 602, -28, 28, 660, 668, chrome, nc);
  for (const s of [-1, 1]) tb([[560, s * 58, 560], [610, s * 60, 400], [660, s * 60, 250]], 17, chrome, 8);
  arc(660, 250, 272, 10, 165, 62, 14, c); arc(-600, 245, 275, 60, 172, 62, 9, plast);
  loft([[400, 990, 60, 34], [450, 1018, 118, 46], [510, 1010, 96, 40], [545, 985, 50, 18]], c, { p: 2.6 }); K.box(425, 470, -60, 60, 1052, 1064, plast, nc);
  bars(430, 1028, 325, plast); for (const s of [-1, 1]) mir(434, s * 255, 1222, plast);
  loft([[-840, 806, 74, 16], [-700, 806, 118, 40], [-520, 786, 132, 46], [-420, 762, 138, 42], [-250, 752, 126, 44], [-110, 738, 78, 22]], seat, { p: 3 });
  tb([[-700, -112, 800], [-850, -110, 836], [-912, -60, 846], [-912, 60, 846], [-850, 110, 836], [-700, 112, 800]], 12, plast, 10);
  rb(-944, -900, -78, 78, 742, 780, 10, redL); rb(-960, -948, -95, 95, 480, 620, 4, plate); K.bar([-840, 0, 690], [-960, 0, 480], 110, 14, plast);
  loft([[-420, 215, 36, 36], [-560, 226, 50, 52], [-820, 300, 54, 58], [-860, 312, 40, 44]], plast, { y0: -128, p: 2.4 }); ball(-700, -178, 262, 40, chrome, [2.4, 0.16, 0.8]);
  rb(-660, -300, 40, 118, 170, 310, 30, alu); stand();
};
const paint = (h, r = 0.3) => K.phy({ color: h, roughness: r, clearcoat: 0.6, clearcoatRoughness: 0.12 });
const park = (name, cx, f) => { K.item(name, () => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g; f(); g.rotation.y = -AN; g.position.copy(V3([cx, CY, F + 3])); cur = p0; }); };
const blk = K.std({ color: '#1c1c1e', roughness: 0.7 });
for (const cx of CX) K.contact(1, cx - 760, cx + 760, CY - 130, CY + 130, 0.55, 7).rotation.z = -AN;
park('Xe tay ga cổ điển đỏ', CX[2], () => vespa(paint('#c8281e'), blk));
one('Hai xe tay ga trắng, đen', () => { park('Xe tay ga trắng', CX[1], () => scoot(paint('#ebece8', 0.35), blk)); park('Xe tay ga đen', CX[0], () => scoot(paint('#2c2d30', 0.4), blk)); });
// ================= ĐÈN: ống sữa lệch bậc
const dls = [[1700, 1000], [2850, 1000], [1700, 2900], [2850, 2900]]; L.dl(dls, C - 3); for (const [x, y] of dls) { K.rec('gara', 'dl', { x, y, txt: '9 W 3 000 K, IP44, viền đen' }); K.glow('z', F + 5, 1, x - 900, x + 900, y - 900, y + 900, { type: 'pool', k: 0.13 }); }
one('4 ống sữa so le', () => { [[1050, 1950, 2690], [1450, 2350, 2600], [1850, 2750, 2510], [2250, 3150, 2420]].forEach(([a, b, z], i) => L.line('y', a, b, 3720 + i * 340, F + z, { zt: zp, r: 21 })); });
K.rec('gara', 'pendant', { x: 4230, y: 2100, txt: '4 ống sữa 900 hai đầu mạ, 4 × 9 W 2 700 K, IP44, đáy ≥ 2 400' });
K.on('den', () => K.item('Spot rọi tủ điện', () => { K.cyl(4300, 3560, C - 70, C - 3, 34, M.black); K.cyl(4300, 3560, C - 72, C - 69, 25, M.lamp, nc); })); K.rec('gara', 'spot', { x: 4300, y: 3560, txt: 'rọi tủ điện, 7 W 4 000 K' });
one('Đèn tường đĩa Ø220', () => { L.sconce('y', 108, 1, 900, F + 2150, { r: 110, col: 'den' }); L.sconce('y', 3912, -1, 660, F + 2150, { r: 110, col: 'vang' }); }); K.rec('gara', 'wall', { x: 900, y: 170, txt: 'đĩa + cầu sữa IP65, 6 W 2 700 K' }); K.rec('gara', 'wall', { x: 660, y: 3850, txt: 'đĩa + cầu sữa IP65, 6 W 2 700 K' });
K.glow('y', 108, 1, 400, 1400, 1500, 2800, { type: 'pool', k: 0.4 }); K.glow('y', 3912, -1, 230, 1100, 1500, 2800, { type: 'pool', k: 0.4 }); K.glow('x', 5290, -1, 700, 3300, 2190, 3260, { type: 'pool', k: 0.25 });
K.rec('gara', 'strip', { x: 3440, y: 1960, txt: 'một cạnh mảng trần 2,4 m, 2 700 K, cảm biến' });
K.light(2300, 1500, C - 700, { i: 2.6, d: 7 }); K.light(4230, 1950, F + 2200, { i: 1.8, d: 5.5 }); K.light(4300, 1000, F + 1700, { i: 0.7, d: 3 }); K.light(800, 2000, F + 2300, { i: 1.3, d: 5 });
L.done();
K.view(1, 'Từ cổng nhìn vào', 420, 1250, [5300, 1750, 1250]);
K.view(1, 'Góc thay giày', 4150, 2750, [4200, 100, 1180]);
K.view(1, 'Ba xe và tủ điện', 4900, 700, [1900, 3300, 800]);
K.spec({ title: 'Hồ sơ · Khu xe, cổng', style: 'Bãi xe thu nhỏ: vạch vàng, số 1 – 2 – 3 trên sàn và một tam giác vàng dốc thẳng về phía cửa nhà.',
  palette: [['Vàng', '#f2b812', 'tam giác tường, vạch xe, áo mưa'], ['P1 trắng', '#f3f3ef', 'tường, trần P2'], ['Gạch xám nhạt', '#d5d8d8', 'chân tường cao 1 050'], ['Gạch xám nhám', '#a9adae', 'sàn khu xe'], ['Cao su đen', '#3a3d40', 'sàn góc thay giày, len'], ['Đỏ', '#c8281e', 'số tầng, một cánh tủ, xe'], ['Xanh', '#1d4f9f', 'ô vuông trên cửa, đệm']],
  rows: [['Sàn', 'Gạch nhám R11 300 × 300 xám, dốc 1,5 % ra cổng. Từ x 4 380: cao su núm tròn màu than, nẹp mạ. Vạch xe rộng 90 chéo 75° và số cao 420: sơn epoxy hai thành phần phủ hạt chống trượt.'], ['Rãnh thu nước', 'Sau trụ cổng, x 240 → 360, dài 3 820, nắp khe chịu tải xe máy, tháo được, có hố lắng cát.'], ['Tường', 'Chân tường gạch men 150 × 150 xám nhạt cao 1 050, nẹp đen 20. Trên: P1 #f3f3ef ngoại thất lau được.'], ['Tam giác vàng', '2 104 × 3 270, sơn #f2b812 mờ phối theo mẫu; cạnh huyền căng dây từ (x 3 190, sàn) tới góc trần trên cửa.'], ['Số tầng 1', 'Cao 1 250, nét 220, tấm nhôm hộp dày 24 sơn tĩnh điện đỏ, tường trục B.'], ['Ba hình trên cửa', 'Đĩa đỏ Ø460, vuông xanh 330, tam giác đen 380 trên vạch đen, dày 18, vít nở giấu.'], ['Trần', 'Tấm chịu ẩm sơn P2; mảng phẳng 1 700 × 2 520 hạ 70, khe đen, LED một cạnh.'], ['Tủ giày', '790 × 330 × 1 100 trên ống trượt 120: 4 ngăn kéo trắng, cánh đỏ, cánh đen có lỗ thoáng; không nhô quá y 450.'], ['Băng ngồi, kệ nón', 'Băng 1 180 × 350 cao 450, khung ống mạ. Kệ nón 1 060 × 270 cao 1 640, thanh 7 móc ở cao 1 280, cạnh bo.'], ['Chỗ để 3 xe', 'Bước 800, mũi vào trục B, lối đi giữa ≈ 1 450. Trước tủ điện và ổ sạc EV luôn để trống ≈ 1 100.'], ['Đèn', '4 downlight 9 W; 4 ống sữa dài 900 so le, đáy ≥ 2 400; 2 đèn tường đĩa IP65; spot tủ điện 4 000 K; LED mảng trần có cảm biến.'], ['Bảo trì · chi phí', 'Vạch epoxy dặm lại 2 – 3 năm/lần. Mức chi phí: thấp – trung bình (ước tính).']],
  note: 'Cánh cửa chính phía trục A khi mở 90° nằm sát trước tủ giày: hằng ngày nên mở cặp cánh phía trục B. Kích thước đo lại tại hiện trường.' });
},

// ================================================================ 03 · BẾP
'03': () => {
// Giữ thùng tủ, thiết bị, bồn, hộc ông Táo, cửa sau. Ý: bếp như bảng ghép hình. Dưới đen, trên trắng, ba khối đỏ – vàng – xanh; gạch trắng ron đen rải hình tròn, vuông, tam giác; quạt ba cánh ba màu.
cur = G[1]; LAYER = 'bep'; const L = STY.lib, M = K.M, F = K.F(1), FF = F + 3, CL = K.CL(1);
const CT = F + 900, TK = F + 2400, PL = F + 100, GO = CT - 55, UZ = F + 1480, NZ0 = F + 1800, NZ1 = F + 2220, HZ = CT + 700, X0 = 10970, X1 = 13818, HT = CL - F;
const same = (a, b) => Math.abs(a - b) < 3;
// gỡ đúng một khối theo 6 mặt (không đụng khối khác của hệ tủ)
const bbx = new THREE.Box3(), rmBox = (x0, x1, y0, y1, z0, z1) => { let n = 0; for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; bbx.setFromObject(o); const a = [bbx.min.x, bbx.max.x, Math.min(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), Math.max(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), bbx.min.y, bbx.max.y].map(v => v / S); if ([x0, x1, y0, y1, z0, z1].every((v, i) => same(v, a[i]))) { o.removeFromParent(); n++; } } if (n !== 1) console.error('r03 rmBox', x0, y0, z0, n); };

const rd = (x0, x1, y0, y1, z0, z1, q, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, q > 12 ? 3 : 1, Math.min(q * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); };   // khối bo cạnh ít lưới

const DEN = L.lac('den'), TR = L.lac('trang'), DO = L.lac('do'), VA = L.lac('vang'), XA = L.lac('xanh'), KEM = TR, TE = DEN, soil = L.soil;
const terz = K.std({ color: '#2a2b2d', roughness: 0.42 });
// đổi vật liệu khối có sẵn: mặt bếp → đá đen mờ, tủ lạnh → trắng, tay nắm → mạ
for (const o of G[1].children) if (o.isMesh && o.userData.layer === 'bep') { if (o.material === MAT.stone) { o.material = terz; K.uv(o); } else if (o.material === MAT.fridge) o.material = KEM; }
for (const o of K.find(1, 10075, 10915, 3150, 3215, ['bep'], 500, 1700)) if (o.material === MAT.inox) o.material = M.brass;
// ================= 1. NỀN
K.floor(1, X0, X1, 100, 3920, M.floorT1); K.floor(1, 10020, X0, 1270, 3920, M.floorT1);
K.on('bep', () => K.item('Tấm hậu hốc tủ lạnh', () => { K.box(10022, X0, 3914, 3919, F, 2188, L.teakD, nc); K.box(10962, 10968, 3822, 3914, F, 2188, L.teakD, nc); }));
K.on('san', () => K.box(13800, 13842, 275, 1310, F, F + 6, terz, nc));
L.walls(1, [['y', 100, 1, 11270, 13720, 0, HT, M.p1], ['y', 200, 1, X0, 11270, 0, HT, M.p1], ['y', 200, 1, 13720, X1, 0, HT, M.p1], ['x', X0, -1, 100, 204, 0, HT, M.p1], ['x', 11270, 1, 104, 204, 0, HT, M.p1], ['x', 13720, -1, 104, 204, 0, HT, M.p1], ['x', X1, -1, 204, 1995, 0, HT, M.p1, [[275, 1995, 0, 2230]]]]);
K.on('tran', () => K.item('Hộp thạch cao trên tủ', () => { for (const [f, c, d, a, b] of [['y', 3570, -1, 11380, 13468], ['y', 3230, -1, X0, 11380], ['x', 13468, -1, 1995, 3570], ['x', 11380, 1, 3230, 3570], ['y', 1995, -1, 13468, X1], ['x', X0, -1, 3230, 3920]]) K.skin(1, f, c, d, a, b, 2400, HT, M.p1, [], 3); }));
K.on('tran', () => K.item('Nẹp đen đỉnh tủ', () => { const g = (a, b, c, d) => K.box(a, b, c, d, TK - 4, TK + 26, DEN, nc); g(11380, 13450, 3548, 3570); g(X0, 11380, 3208, 3230); g(13446, 13468, 1995, 3570); g(11380, 11402, 3230, 3570); g(13446, X1, 1973, 1995); }));
K.ceil(1, X0, X1, 100, 3920, 2);
L.skirt(1, [['y', 104, 1, 11270, 13720], ['y', 204, 1, X0, 11278], ['y', 204, 1, 13712, X1], ['x', 11274, 1, 104, 204], ['x', 13716, -1, 104, 204]]);
// ================= 2. ỐP BẾP: gạch trắng 145 × 145 ron đen, rải hình
{ const dt = [[1, 1, 'do', 'q'], [4, 2, 'vang'], [6, 0, 'xanh', 't'], [2, 3, 'den', 'o'], [7, 3, 'vang', 't', 'den'], [5, 1, 'do'], [0, 2, 'xanh', 'q'], [9, 2, 'do', 'o'], [10, 0, 'den'], [11, 3, 'vang', 'q'], [8, 1, 'den', 't'], [3, 0, 'xam']], tl = L.tiles('#f6f6f3', { w: 145, joint: 4, grout: '#2a2b2d', n: 12, m: 4, z0: CT, rough: 0.2, dots: dt }), t = 8, q = [];
  const s = (...a) => q.push(a); s('y', 3900, -1, 11380, 13720, 900, 1480, tl, [], t); s('x', 13720, -1, 3820 - t, 3892, 900, 1480, tl, [], t); s('y', 3820, -1, 13712, 13790, 900, 1480, tl, [], t); s('x', 13798, -1, 1995, 3812, 900, 1480, tl, [], t); s('x', 13798, -1, 1995, 2970, 1480, 1600, tl, [], t);
  K.item('Gạch trắng 145 × 145 rải hình', () => { q.forEach(a => K.skin(1, ...a)); K.box(13784, X1, 1991, 1996, CT, HZ + 40, L.chrome, nc); K.box(13790, X1, 1996, 2070, HZ, HZ + 40, TR, nc); }); }
// ================= 3. BỒN, VÒI
rmBox(11380, 13720, 3250, 3920, PL, GO); rmBox(11380, 13720, 3270, 3920, GO, CT - 20);
K.wipe(1, 11900, 12040, 3600, 3870, ['bep'], 895, 1260);
K.item('Thùng tủ dưới trục B', () => { const m = MAT.greigeIn, b = CT - 221;
  for (const [a, c] of [[11380, 11469], [12471, 13720]]) { box(a, c, 3250, 3920, PL, GO, m); box(a, c, 3270, 3920, GO, CT - 20, m); }
  box(11469, 12471, 3250, 3920, PL, b, m); box(11469, 12471, 3250, 3329, b, GO, m); box(11469, 12471, 3270, 3329, GO, CT - 20, m); box(11469, 12471, 3781, 3920, b, CT - 20, m); });

K.item('Vòi mạ cần xoay', () => { const x = 11970, y = 3845, b = L.chrome; K.cyl(x, y, CT, CT + 10, 34, b); L.tb([[x, y, CT + 8], [x, y, CT + 330], [x, y - 215, CT + 330], [x, y - 215, CT + 262]], 13, b, { R: 34, seg: 12 }); K.cyl(x, y - 215, CT + 240, CT + 268, 17, b, { seg: 20 }); L.rod([x, y, CT + 90], [x + 80, y, CT + 90], 8, b); L.dx(x + 78, x + 96, y, CT + 90, 20, DO, 24); });
K.item('Giá ráo + ngăn bồn', () => { for (let i = 0; i < 11; i++) { const x = 11500 + i * 27; bar([x, 3322, CT + 5], [x, 3788, CT + 5], 9, 9, MAT.inox); } for (const y of [3345, 3765]) rd(11492, 11780, y - 9, y + 9, CT, CT + 11, 4, M.black);
  for (const x of [11720, 12220]) { K.cyl(x, 3555, CT - 207, CT - 203, 55, MAT.inox); K.cyl(x, 3555, CT - 203, CT - 201, 34, MAT.steel); } });

// ================= 4. CÁNH MỚI: dày 14, dán trước cánh cũ; tay nắm ống mạ
K.box(11272, 11380, 3821, 3919, PL, TK, TR, nc);
// fy: mặt nhìn −y tại y; fx: mặt nhìn −x tại x. h = [toạ độ dọc, cao, 'v' | 'h'] tay nắm đứng / ngang
const pull = (p, h) => { const q = h === 'h' ? [[-70, 0], [70, 0]] : [[0, -70], [0, 70]]; return q; };
const fy = (y, a, b, z0, z1, m, ...hs) => { K.box(a + 2, b - 2, y - 14, y - 2, z0 + 2, z1 - 2, m); for (const [c, z, k] of hs) { const [[a0, b0], [a1, b1]] = pull(0, k); L.tb([[c + a0, y - 14, z + b0], [c + a0, y - 42, z + b0], [c + a1, y - 42, z + b1], [c + a1, y - 14, z + b1]], 5.5, L.chrome, { R: 10, n: 2, seg: 6 }); } };
const fx = (x, a, b, z0, z1, m, ...hs) => { K.box(x - 14, x - 2, a + 2, b - 2, z0 + 2, z1 - 2, m); for (const [c, z, k] of hs) { const [[a0, b0], [a1, b1]] = pull(0, k); L.tb([[x - 14, c + a0, z + b0], [x - 42, c + a0, z + b0], [x - 42, c + a1, z + b1], [x - 14, c + a1, z + b1]], 5.5, L.chrome, { R: 10, n: 2, seg: 6 }); } };
K.item('Cánh tủ dưới đen, một khối đỏ', () => { const T = CT - 22, BK = L.teakD; K.box(11380, 13230, 3227, 3230, PL, T, BK, nc); K.box(13227, 13230, 1920, 2200, PL, T, BK, nc); K.box(13227, 13230, 2840, 3230, PL, T, BK, nc);
  fy(3230, 11380, 11420, PL, T, DEN); fy(3230, 11420, 11970, PL, T, DEN, [11920, T - 110, 'v']); fy(3230, 11970, 12520, PL, T, DEN, [12020, T - 110, 'v']); fy(3230, 12520, 12970, PL, T, DO, [12920, T - 110, 'v']); fy(3230, 12970, 13214, PL, T, DEN, [13016, T - 110, 'v']);
  fx(13230, 1920, 2200, PL, T, DEN, [2060, T - 60, 'h']); const dz = [PL, F + 360, F + 610, T]; for (let i = 0; i < 3; i++) fx(13230, 2840, 3214, dz[i], dz[i + 1], [TR, TR, VA][i], [3027, dz[i + 1] - 55, 'h']);
  K.box(12785, X1, 1307, 1310, PL, T, BK, nc); fy(1310, 12765, 13300, F + 100, T, DEN, [13250, T - 110, 'v']); fy(1310, 13300, X1, F + 100, T, XA, [13350, T - 110, 'v']); K.box(12751, 12765, 1296, 1920, F + 100, T, TR);
  K.box(12751, 12765, 1296, 1920, CT - 20, CT, terz); K.box(12765, X1, 1296, 1310, CT - 20, CT, terz); });
K.item('Hình tròn đen đầu quầy', () => { L.dx(12745, 12751, 1608, F + 480, 250, DEN, 56); K.box(12742, 12746, 1608, 1858, F + 230, F + 480, VA, nc); });
K.item('Cánh tủ trên trắng, một khối vàng', () => { const BK = L.teakD, c = (a, b, z0, z1, m, ...h) => fy(3570, a, b, z0, z1, m, ...h); K.box(11380, 12900, 3567, 3570, UZ, TK, BK, nc); K.box(13460, 13468, 3567, 3570, UZ, TK, BK, nc); K.box(13465, 13468, 1995, 3570, HZ + 40, TK, BK, nc);
  c(11380, 11930, UZ, TK, TR, [11880, UZ + 110, 'v']); c(11930, 12480, UZ, TK, TR, [11980, UZ + 110, 'v']); c(12480, 12900, UZ, UZ + 420, VA, [12530, UZ + 110, 'v']); c(12480, 12900, UZ + 420, TK, TR); c(12900, 13460, UZ, NZ0, TR); c(12900, 13460, NZ1, TK, TR);
  fx(13468, 2970, 3270, UZ, TK, TR, [3220, UZ + 110, 'v']); fx(13468, 3270, 3556, UZ, TK, L.lac('xam'), [3320, UZ + 110, 'v']); fx(13468, 1995, 2520, HZ + 40, TK, TR); fx(13468, 2520, 2970, HZ + 40, TK, TR); });
K.item('Cánh tủ cao', () => { K.box(X0, 11380, 3227, 3230, PL, TK, L.teakD, nc); fy(3230, X0, 11380, PL, F + 1250, XA, [11330, F + 1100, 'v']); fy(3230, X0, 11380, F + 1250, TK, TR, [11330, F + 1400, 'v']); });
K.item('Đáy máy hút mùi', () => { for (const [a, b] of [[2110, 2505], [2535, 2930]]) K.box(13520, 13770, a, b, HZ - 4, HZ, MAT.inox, nc); K.box(13412, 13418, 2072, 2968, HZ, HZ + 40, L.chrome, nc); });
K.wipe(1, 12960, 13400, 3690, 3890, ['bep'], 1825, 2070);
K.item('Bàn thờ ông Táo', () => { const x = 13180, z = NZ0 + 25;
  K.box(12900, 13460, 3568, 3574, NZ0 - 5, NZ0, DO, nc); K.box(12900, 13460, 3568, 3574, NZ1, NZ1 + 5, DO, nc);
  rd(x - 85, x + 85, 3855, 3880, z, z + 22, 4, DEN); rd(x - 72, x + 72, 3862, 3874, z + 22, z + 235, 5, MAT.red); K.box(x - 52, x + 52, 3859, 3862, z + 50, z + 210, MAT.gold, nc); rd(x - 82, x + 82, 3858, 3878, z + 228, z + 250, 6, MAT.red);
  K.lathe(x, 3770, z, [[0, 0], [38, 0], [40, 8], [58, 34], [62, 62], [56, 78], [62, 86], [56, 86], [50, 76], [0, 72]], VA); for (const [d, h] of [[-9, 165], [0, 185], [9, 160]]) K.cyl(x + d, 3770, z + 70, z + h, 1.6, MAT.red, { seg: 6 });
  for (const s of [-1, 1]) { K.lathe(x + s * 160, 3800, z, [[0, 0], [24, 0], [34, 40], [30, 85], [14, 115], [20, 142], [15, 142], [10, 115], [0, 110]], M.ceramicW, 24); K.lathe(x + s * 100, 3725, z, [[0, 0], [14, 0], [24, 26], [21, 26], [12, 6], [0, 5]], M.ceramicW, 20); } });
for (const s of [-1, 1]) K.plant(13180 + s * 160, 3800, NZ0 + 160, { h: 95, r: 70, kind: 'fine', n: 26, l: [0.2, 0.36] });
// ================= 5. TRẦN, QUẠT BA MÀU
const QX = 12200, QY = 2150, QZ = F + 2860, zd = L.ceilPlane(1, 11360, 13040, 1310, 2990, { drop: 60, side: 'x0', k: 0.3 });
K.wipe(1, 11600, 12800, 1550, 2750, ['bep'], 2650, 3236);
K.item('Quạt trần Ø1 120 ba cánh ba màu', () => { const b = L.chrome; L.cap(QX, QY, zd - 40, zd, 70, DEN, 40); K.cyl(QX, QY, QZ + 60, zd - 36, 11, b); L.cap(QX, QY, QZ - 24, QZ + 52, 96, b, 40); L.cap(QX, QY, QZ + 52, QZ + 62, 60, DEN, 32);
  [DO, VA, XA].forEach((m, i) => { const sh = new THREE.Shape([[0.08, -0.04], [0.2, -0.04], [0.24, -0.075], [0.56, -0.075], [0.56, 0.075], [0.24, 0.075], [0.2, 0.04], [0.08, 0.04]].map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false }); g.scale(1000 * S, 1000 * S, 1000 * S); g.rotateX(-Math.PI / 2 + 0.2); g.rotateY(i * 2.0944 + 0.42); add(g, m).position.copy(V3([QX, QY, QZ + 14])); }); });
// ================= 6. TƯỜNG A: quầy bar, kệ lưới, đồng hồ
K.on('tuongngan', () => wallA.push(...K.item('Mảng xám + vuông vàng sau quầy', () => { K.box(11560, 12620, 104, 107, F, F + 1420, L.paint('xanh'), nc); K.box(12620, 13120, 104, 107, F + 920, F + 1420, L.paint('vang'), nc); K.box(11560, 13440, 104, 108, F + 1420, F + 1436, L.paint('den'), nc); })));
K.item('Quầy bar mặt đen 1 440 × 200', () => { const z = F + 1060; K.box(11780, 13220, 108, 308, z - 26, z, DEN); K.box(11780, 13220, 308, 311, z - 26, z, TR, nc); K.box(11820, 13180, 108, 126, z - 80, z - 26, DEN); for (const x of [11870, 13130]) L.tb([[x, 120, z - 30], [x, 288, z - 30], [x, 288, FF + 12], [x, 120, FF + 12]], 13, L.chrome, { R: 60 }); });
L.gridShelf('y', 104, 1, 12500, F + 1640, { cols: 5, rows: 2, cw: 290, ch: 290, depth: 190, name: 'Kệ lưới 1 450 × 580 trên quầy', panels: [[0, 1, 'do'], [3, 0, 'xanh', 'h'], [4, 1, 'xam'], [1, 0, 'den']] });
for (const [x, c] of [[12180, 'do'], [12780, 'den']]) L.stool(x, 450, { r: 160, h: 740, col: c, name: 'Ghế bar Ø320 cao 740' });
const jar = (x, y, z, r, h, m, l) => { L.cap(x, y, z, z + h, r, m, 32); L.cap(x, y, z + h, z + h + 12, r + 2, l, 32); L.ball(x, y, z + h + 22, 11, l); };
K.item('Gốm khối, sách nấu ăn trên kệ', () => L.onWall('y', 104, 1, 12500, F + 1640, () => { const X = i => 580 - i * 290, q = [8, 298]; L.spines(X(0) - 100, 20, 170, q[0], [[28, 210, 'do'], [22, 190, 'trang'], [32, 225, 'den'], [24, 200, 'vang'], [30, 215, 'xanh'], [22, 195, 'xam']]); for (let i = 0; i < 4; i++) L.vase(X(1), 100, q[0] + i * 22, 'chen', [i % 2 ? 'do' : 'trang'], 0.85); jar(X(2) + 60, 100, q[0], 46, 120, TR, DEN); jar(X(2) - 55, 100, q[0], 46, 160, DEN, DO); L.vase(X(4), 100, q[0], 'cau', ['vang', 'den'], 0.85); L.vase(X(0), 100, q[1], 'chong', ['trang', 'den', 'xanh'], 0.85); L.vase(X(2), 100, q[1], 'non', ['do', 'den'], 0.9); for (let i = 0; i < 5; i++) L.cap(X(3), 100, q[1] + i * 10, q[1] + i * 10 + 6, 84, i % 2 ? L.lac('xam') : TR, 32); L.vase(X(4), 100, q[1], 'tru', ['trang', 'do'], 0.9); }));
K.item('Đĩa, tách trên quầy', () => { for (const [x, c] of [[12380, 'vang'], [12600, 'trang']]) { L.cap(x, 205, F + 1060, F + 1066, 62, TR, 32); L.cup(x, 205, F + 1066, c); } });
{ K.plant(12500 - 290, 200, F + 1945, { h: 230, r: 130, kind: 'fan', n: 26, trunk: false }); }
K.item('Điều hoà treo tường', () => { L.round(12060, 12940, 104, 312, F + 2300, F + 2590, 14, TR); K.box(12090, 12910, 296, 314, F + 2318, F + 2324, DEN, nc); });
// ================= 7. RÈM CUỐN
K.item('Rèm cuốn trắng dải đen', () => { const z = F + 2232; K.box(13738, 13814, 262, 1990, z, z + 94, DEN); const bl = L.fab('trang'), roll = (a, b, d) => { K.box(13788, 13790, a, b, z - d, z + 10, bl, nc); K.box(13787, 13791, a, b, z - d + 30, z - d + 90, L.fab('den'), nc); K.box(13787, 13791, a, a + (b - a) * 0.4, z - d + 110, z - d + 126, L.fab('do'), nc); K.box(13783, 13795, a, b, z - d - 14, z - d + 4, L.chrome); }; roll(1330, 1972, 430); roll(300, 1300, 170); });
// ================= 8. MẶT BẾP
K.item('Thớt, hũ, ấm', () => { const lean = (m, x, w, h, t, y, o) => { const g = o ? K.cyl(0, 0, 0, t, w / 2, m, { seg: 48 }) : L.round(-w / 2, w / 2, -t / 2, t / 2, 0, h, 4, m); if (!o) { g.position.set(0, 0, 0); g.geometry.translate(0, h / 2 * S, 0); g.rotation.x = -0.17; g.position.copy(V3([x, y, CT])); } else { g.rotation.x = Math.PI / 2 - 0.17; g.position.copy(V3([x, y, CT + w / 2])); } }; lean(M.oak, 12990, 250, 340, 20, 3812); lean(DEN, 13120, 260, 0, 18, 3790, true);
  jar(13590, 3730, CT, 58, 190, DO, DEN); jar(13460, 3780, CT, 50, 140, VA, DEN); jar(13480, 3650, CT, 42, 88, XA, DEN);
  L.cap(13690, 3300, CT, CT + 150, 52, TR, 28); for (const [dx, dy, h, m] of [[-20, 12, 300, M.oak], [14, -18, 320, DEN], [22, 20, 285, M.oak]]) { K.bar([13690 + dx * 0.6, 3300 + dy * 0.6, CT + 20], [13690 + dx * 1.7, 3300 + dy * 1.7, CT + h - 50], 9, 9, m); L.ball(13690 + dx * 1.9, 3300 + dy * 1.9, CT + h - 25, 27, m, [0.45, 1, 1.4]); }
  const kx = 13520, ky = 2700, z = CT + 7; K.cyl(kx, ky, z, z + 130, 96, L.chrome, { r2: 40, seg: 40 }); L.ball(kx, ky, z + 142, 15, DO); L.tb([[kx, ky - 74, z + 90], [kx, ky - 74, z + 210], [kx, ky + 74, z + 210], [kx, ky + 74, z + 90]], 7, DEN, { R: 30 }); L.rod([kx - 70, ky, z + 50], [kx - 140, ky, z + 104], 11, L.chrome); });
K.item('Bát trái cây, chậu rau thơm', () => { L.vase(13080, 1600, CT, 'chen', ['trang'], 1.45); const o = K.std({ color: '#d9822f', roughness: 0.6 }), l = K.std({ color: '#8fa14a', roughness: 0.55 }); for (const [dx, dy, dz, c] of [[-50, 20, 62, 0], [40, 45, 62, 1], [30, -45, 60, 0], [-35, -50, 62, 1], [0, 5, 105, 1]]) L.ball(13080 + dx, 1600 + dy, CT + dz, 38, c ? o : l); for (const [y, c] of [[1400, 'do'], [1530, 'vang'], [1805, 'xanh']]) { K.box(13675, 13785, y - 55, y + 55, CT, CT + 110, L.lac(c)); K.box(13683, 13777, y - 47, y + 47, CT + 110, CT + 111, soil, nc); } });
{ const o = []; bush(o, 13730, 1400, CT + 98, 95, 190, 60, { len: 55, asp: 0.6, l: [0.26, 0.42] }); tuft(o, 13730, 1530, CT + 100, 210, 40, { w: 9 }); bush(o, 13730, 1805, CT + 98, 100, 210, 70, { len: 60, asp: 0.6, l: [0.24, 0.4] }); K.inst(leafG(), M.leaf, o); }
L.rug(1, 11450, 12650, 2640, 3170, 'soc', { cols: ['#1e1e20', '#eceae2', '#8b9093', '#c8281e', '#1e1e20', '#f2b812'] });
// ================= 9. ĐÈN
K.relight('bep', 1, X0, X1, 100, 3920);
{ const dls = [[11650, 800], [12550, 800], [13350, 800]], sps = [[11700, 3120], [12700, 3090], [13140, 2600]]; L.dl([...dls, ...sps], CL - 2);
  K.on('den', () => K.item('LED mảng trần, tủ bếp, hộc thờ, đèn quạt', () => { K.box(11394, 11406, 1370, 2930, CL - 45, CL - 36, M.led, nc); K.box(11395, 13705, 3860, 3872, UZ - 9, UZ - 1, M.led, nc); K.box(13760, 13772, 2985, 3570, UZ - 9, UZ - 1, M.led, nc); K.box(12915, 13445, 3600, 3612, NZ1 - 8, NZ1, M.led, nc); for (const y of [2250, 2790]) K.cyl(13455, y, HZ - 3, HZ, 26, M.lamp, nc); L.ball(QX, QY, QZ - 100, 100, L.opal); }));
  L.pendant(13080, 1610, F + 1740, CL - 2, { kind: 'dia', r: 105, R: 220, col: 'vang' }); K.glow('z', CL, -1, 11000, 11400, 1350, 2950, { type: 'pool', k: 0.4 });
  K.glow('y', 3892, -1, 11390, 13710, 900, 1475, { k: 0.2 }); K.glow('x', 13790, -1, 2080, 3810, 900, 1475, { k: 0.2 }); K.glow('y', 3900, -1, 12910, 13450, 1800, 2210, { k: 0.45 });
  for (const [x, y] of dls) K.glow('z', F + 5, 1, x - 550, x + 550, y - 450, y + 450, { type: 'pool', k: 0.13 });
  K.light(QX, QY, QZ - 220, { i: 2.0, d: 5.5 }); K.light(12250, 3300, F + 1270, { i: 0.55, d: 2.4 }); K.light(13300, 2520, F + 1420, { i: 0.5, d: 2.2 }); K.light(11700, 1400, F + 2150, { i: 1.2, d: 4.2 });
  K.KIT = [...dls.map(p => ['dl', ...p]), ['pendant', 13080, 1610], ['fan', QX, QY], ...sps.map(p => ['spot', ...p]), ['led', 0, 0], ['led2', 0, 0]]; tally('bep', 'den', K.KIT.length); }
L.done();
K.view(1, 'Từ thang vào bếp', 10800, 900, [12950, 2750, 1150]);
K.view(1, 'Quầy bar tường A', 12150, 2620, [12500, 100, 1300]);
K.view(1, 'Từ cửa sau về thang', 13000, 720, [11150, 3000, 1400]);
K.spec({ title: 'Hồ sơ · Bếp tầng 1', style: 'Bếp như bảng ghép hình: dưới đen, trên trắng, ba khối đỏ, vàng, xanh; gạch trắng ron đen rải tròn, vuông, tam giác.',
  palette: [['Đen mờ', '#1e1e20', 'cánh dưới, mặt bếp, quầy bar'], ['Trắng', '#f1f1ed', 'cánh trên, tủ lạnh'], ['P1 trắng', '#f3f3ef', 'tường'], ['Đỏ', '#c8281e', 'một cánh dưới, viền hộc ông Táo, ghế'], ['Vàng', '#f2b812', 'một cánh trên, ngăn kéo, đèn thả'], ['Xanh', '#1d4f9f', 'tủ cao, một cánh quầy'], ['Linoleum xám', '#bfc3c4', 'sàn']],
  rows: [['Sàn', 'Linoleum viên 600 × 600 liền phòng khách. Trước chậu và bếp phủ thêm lớp PU; nước đọng lau ngay, không ngâm.'], ['Tường', 'P1 #f3f3ef lau được. Trục A: mảng xanh 1 060 × 1 420 và ô vàng 500 sau quầy bar, sơn chống bẩn.'], ['Trần', 'P2 #fbfbf8; mảng phẳng 1 680 × 1 680 hạ 60 quanh quạt, khe đen, LED một cạnh. Hộp trên tủ sơn P1, nẹp đen 30 tại +2 400.'], ['Ốp bếp', 'Gạch men trắng 145 × 145, ron epoxy đen 4; cứ 48 viên có 12 viên hình (tròn, phần tư tròn, tam giác, vuông màu), dán theo sơ đồ. Mua dư 12 %.'], ['Cánh tủ', 'Giữ thùng tủ. Cánh MDF chống ẩm sơn mờ: dưới đen, trên trắng, điểm đỏ, vàng, xanh. Tay nắm ống mạ 140.'], ['Mặt bếp', 'Thạch anh hoặc compact HPL đen mờ dày 20, cao 900. Màu đen lộ vệt nước cứng: lau khô sau khi nấu.'], ['Thiết bị (giữ vị trí)', 'Bếp từ đôi 730 × 430 · hút mùi âm 900 · lò 60 · máy rửa bát 45 · tủ lạnh trắng R ≤ 840, không che khe thoát nhiệt.'], ['Bồn, vòi', 'Bồn inox 2 hố 1 000 × 450. Vòi mạ cần vuông cao 330, núm đỏ.'], ['Tường trục A', 'Quầy bar 1 440 × 203 cao 1 060, khung ống mạ; 2 ghế Ø320 cao 740. Kệ lưới 1 450 × 580 sâu 190, đáy +1 640. Đẩy ghế sát quầy, lối đi cạnh tủ thấp ≈ 960.'], ['Rèm, thảm', 'Rèm cuốn chống cháy trắng dải đen. Thảm dệt giặt được 1 200 × 530 chống trượt.'], ['Đèn, quạt', 'Quạt 3 cánh đỏ, vàng, xanh Ø1 120 có đèn cầu 18 W 3 000 K; 3 downlight 9 W, 3 spot 7 W; LED dưới tủ 2,9 m IP44; đèn thả đĩa vàng Ø440 đáy 1 740; LED hộc ông Táo.'], ['Ổ cắm · bảo trì · chi phí', 'Ổ giữ vị trí, nâng đế thêm 8 theo gạch. Ron epoxy không ngả màu. Mức chi phí: trung bình (ước tính).']],
  note: 'Ke kệ và quầy bắt vào tường gạch bằng tắc kê thép. Rèm cửa sổ gần bếp từ: chỉ dùng vải chống cháy, cuốn lên khi nấu.', replaces: ['Bếp · vật liệu, thiết bị, đèn'] });
},

// ================================================================ 04 · CẦU THANG
'04': () => {
// Ý: đi lên là đi qua ba hình. Tường trục B trắng: đĩa đỏ, vuông xanh, tam giác đen, một vạch đen nối suốt; số tầng cao 900 ở hành lang; giữa lòng thang chùm cầu sữa đội đĩa màu.
const L = STY.lib, M4 = K.M, nc4 = nc, Gs = st => G[Math.min(st, 3)];
const stone4 = K.std({ color: '#171618', roughness: 0.28 }), dark4 = L.teakD, BK4 = L.lac('den');
const FL4 = st => { const z0 = LV[st], R = (LV[st + 1] - z0) / 21; return { z0, R, zc1: z0 + 8 * R, zc2: z0 + 13 * R, soff: TS * Math.hypot(R, T) / T }; };
const ZC4 = 13560, RL4 = { 1: 'thang1', 2: 'hl2', 3: 'hl3', 4: 'tum' };
// ---------------------------------------------------------------- 1. DỌN
K.wipe(1, 8100, 10015, 2000, 3930, ['tugam']);
const forget = (r, t, f) => { for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === r && o.t === t && f(o)) { LREC.splice(i, 1); RC[r].den--; } } };
for (const st of [1, 2, 3]) {
  K.wipe(st, 8120, 10970, 500, 800, ['den'], 3150, 3300);                       // downlight cũ
  K.wipe(st, 9400, 9600, 2100, 3500, ['den'], 3200, 3500);                      // 2 nguồn sáng cũ
  forget(RL4[st], 'dl', o => o.x > 8120 && o.x < 10970);
}
K.wipe(4, 8120, 10970, 500, 800, ['den'], 3100, 3300); forget('tum', 'surf', o => o.x > 8120 && o.x < 10970);

// ---------------------------------------------------------------- 2. TƯỜNG
// tường bao trục A, B của buồng thang tum (hồ sơ ghi "xây kín", mô hình chưa dựng)
cur = G[3]; LAYER = 'tuongbao';
wallMesh.push(box(8119, 10970, 3920, 4020, LV[4], 13600, MAT.wall));
{ const w = box(8119, 10970, 0, 100, LV[4], 13600, MAT.wall); wallMesh.push(w); wallA.push(w); }
const Q4 = { 1: [], 2: [], 3: [], 4: [] }, S4 = { 1: [], 2: [], 3: [], 4: [] }; let s4 = 1;                    // gom da tường theo tầng rồi gộp lưới
const sk4 = (...a) => Q4[s4].push(() => K.box(...a, nc4));
for (const st of [1, 2, 3, 4]) {
  s4 = st; cur = Gs(st); const za = st === 1 ? K.F(1) : LV[st], zb = st === 4 ? ZC4 : LV[st + 1], xr = st === 1 || st === 4 ? 10970 : 10870;
  if (st === 1) { sk4(8120, 10000, 3916, 3920, za, zb, M4.p1); sk4(10000, xr, 3916, 3920, FL4(1).zc2 - 60, zb, M4.p1); sk4(10000, xr, 3916, 3920, za, FL4(1).zc2 - 60, dark4); } else sk4(8120, xr, 3916, 3920, za, zb, M4.p1);                                       // mảng sơn liền 4 tầng
  if (st > 1) Q4[st].push(() => K.box(8124, st === 4 ? 10968 : 10868, 3913, 3917, LV[st] + 16, LV[st] + 24, L.lac('den'), nc4));   // nẹp đen 8 mm = khe co giãn tại cốt sàn
}
for (const st of [2, 3, 4]) { s4 = st;                                           // tường trước x 8 120, tường sau x 10 870
  sk4(st === 4 ? 8119 : 8120, 8122, 1270, 3916, st === 2 ? 3240 : LV[st], st === 4 ? ZC4 : LV[st + 1], L.paint('vang'));
  if (st < 4) sk4(10868, 10870, 1270, 3916, LV[st] - 120, LV[st + 1] - 120, M4.p1);
}
cur = G[3]; sk4(10870, 10970, 3914, 3916, 10430, 10550, M4.p1); sk4(10862, 10970, 1270, 3916, 10430, 10450, stone4); sk4(10968, 10970, 1270, 3916, 10450, ZC4, M4.p1);   // gờ đỉnh tường sau + tường tum
{ const { zc2, R } = FL4(1); Q4[1].push(() => K.ext('x', [[3916, zc2], [3020, zc2], [1270, zc2 + 7 * R], [1270, 3630], [3916, 3630]], 10868, 10870, M4.p1, [], nc4)); }
// tường hành lang
for (const st of [1, 2, 3, 4]) {
  s4 = st; cur = Gs(st); const H = (st === 4 ? ZC4 : K.CL(st)) - K.F(st);
  K.skin(st, 'y', 100, 1, 8120, 10970, 0, H, M4.p1, [], 2);
  if (st < 4) { S4[st].push([st, 'x', 8120, 1, 100, 200, 0, H, M4.p1, [], 2]); S4[st].push([st, 'x', 10970, -1, 100, 200, 0, H, M4.p1, [], 2]); }
  if (st === 2 || st === 3) {
    S4[st].push([st, 'x', 10970, -1, 200, 1270, 0, H, M4.p1, [[226, 1125, 0, 2180]], 2]);
    S4[st].push([st, 'y', 1270, -1, 10870, 10970, 0, H, M4.p1, [], 2]); S4[st].push([st, 'y', 1270, -1, 8020, 8120, 0, H, M4.p1, [], 2]);
  }
  if (st === 4) { S4[st].push([4, 'x', 8119, 1, 100, 1270, 0, H, M4.p1, [[275, 1175, 0, 2180]], 2]); S4[st].push([4, 'x', 10970, -1, 100, 1270, 0, H, M4.p1, [[275, 1175, 0, 2180]], 2]); }
  // mép lỗ thang phía hành lang: bọc phẳng dầm + mép sàn
  if (st > 1) sk4(9020, 10070, 1270, 1274, LV[st] - 570, LV[st] + 23, M4.p1);
  if (st > 1) { sk4(8122, 9020, 1270, 1274, LV[st] - 570, LV[st] - 60, M4.p1); sk4(10070, 10868, 1270, 1274, LV[st] - 570, LV[st] - 60, M4.p1); }
}
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.on('tuongthang', () => K.item('Sơn lòng thang', () => Q4[st].forEach(f => f()))); K.on('tuongngan', () => K.item('Sơn P1 hành lang', () => S4[st].forEach(a => K.skin(...a)))); }

// ---------------------------------------------------------------- 3. SÀN, LEN, BỤNG THANG
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.floor(st, 8120, 10970, 100, st === 1 ? 3920 : 1270, M4.floorT1);
  K.on('san', () => K.item('Len chân tường cao su đen 80', () => { const F = K.F(st);
    K.box(8120, 10970, 102, 114, F, F + 80, L.rub, nc4);
    if (st > 1) K.box(10956, 10968, st === 4 ? 1175 : 1125, 1268, F, F + 80, L.rub, nc4);
    if (st === 4) K.box(8121, 8133, 1175, 1270, F, F + 80, L.rub, nc4); })); }
for (const st of [1, 2, 3]) {
  cur = G[st]; const { z0, R, zc1, zc2, soff } = FL4(st);
  K.on('thang', () => K.item('Len đá theo bậc', () => {                          // dải đá đen 60, dày 8, bám theo cổ và mặt bậc
    const run = (zb, put) => { for (let k = 1; k <= 7; k++) { const z = zb + k * R + 20; put((k - 1) * T - 30, k * T - 25, z, z + 60); put(k * T - 85, k * T - 25, z + 60, z + R + 60); } };
    if (st > 1) { run(z0, (a, b, c, d) => K.box(8122, 8130, 1270 + Math.max(0, a), 1270 + b, c, d, stone4, nc4)); K.box(8122, 8130, 2990, 3916, zc1 + 20, zc1 + 80, stone4, nc4); }
    run(zc2, (a, b, c, d) => K.box(10860, 10868, 3020 - b, 3020 - a, c, d, stone4, nc4)); K.box(10860, 10868, 3050, 3916, zc2 + 20, zc2 + 80, stone4, nc4);
    for (let k = 1; k <= 4; k++) { const z = zc1 + k * R + 20, a = 9020 + (k - 1) * T; K.box(a - 30, a + T - 25, 3908, 3916, z, z + 60, stone4, nc4); K.box(a + T - 85, a + T - 25, 3908, 3916, z + 60, z + R + 60, stone4, nc4); }
    K.box(8122, 8990, 3908, 3916, zc1 + 20, zc1 + 80, stone4, nc4); K.box(8935, 8995, 3908, 3916, zc1 + 80, zc1 + R + 80, stone4, nc4); K.box(9990, 10868, 3908, 3916, zc2 + 20, zc2 + 80, stone4, nc4);
  }));
  K.on('thang', () => K.item('Bụng thang sơn phẳng', () => {
    const lo = zb => [[0, zb - soff], [1750, zb + 7 * R - soff]], y0 = 1270;
    const p = (f, zb) => { const [[a, b], [c, d]] = lo(zb); return [[f(a), b], [f(c), d], [f(c), d - 4], [f(a), b - 4]]; };
    K.ext('x', p(s => y0 + s, z0), 8122, 9020, M4.p2, [], nc4);
    K.ext('x', p(s => 3020 - s, zc2), 10070, st === 1 ? 10970 : 10868, M4.p2, [], nc4);
    K.ext('y', [[9020, zc1 - soff], [10020, zc1 + 4 * R - soff], [10020, zc1 + 4 * R - soff - 4], [9020, zc1 - soff - 4]], 3020, 3916, M4.p2, [], nc4);
    K.box(8122, 9020, 3020, 3916, zc1 - 104, zc1 - 100, M4.p2, nc4); K.box(10020, 10868, 3020, 3916, zc2 - 104, zc2 - 100, M4.p2, nc4);
  }));
}


// ================= BA HÌNH LỚN tường trục B (mặt y 3 916): đĩa đỏ · vuông xanh · tam giác đen, vạch đen suốt
{ const X = 9545, y0 = 3904, y1 = 3911, C1 = 3260, C2 = LV[2] + 3260, C3 = LV[3] + 3560, P3 = M4.p3, pt = L.paint, bx = (a, b, c, d, m, t = 0) => K.box(a, b, y1 - t, 3914, c, d, m, nc4);
  const put = [[1, () => { bx(8700, 9400, C1 - 1150, C1 + 520, P3); K.ext('y', L.circ(X + 130, C1 - 40, 760, 72), y1 - 3, 3914, pt('do'), [], nc4); }], [2, () => { bx(9500, 10560, C2 - 1000, C2 + 230, P3); bx(X - 780, X + 520, C2 - 560, C2 + 740, pt('xanh'), 3); }], [3, () => { bx(8500, 9560, C3 - 1500, C3 + 900, P3); K.ext('y', [[X - 1000, C3 - 700], [X + 1050, C3 - 700], [X + 1050, C3 + 1500]], y1 - 3, 3914, pt('den'), [], nc4); }]];
  for (const [g, f] of put) { cur = G[g]; K.on('tuongthang', () => K.item(['', 'Đĩa đỏ Ø1 520', 'Vuông xanh 1 300', 'Tam giác đen 2 050 × 2 200'][g], () => { f(); bx(8860, 8900, g === 1 ? 1500 : LV[g] + 30, g === 3 ? ZC4 : LV[g + 1] + 30, pt('den'), 6); })); }
  cur = G[1]; K.on('tuongthang', () => K.item('Vạch đen ngang', () => bx(8300, 10700, C1 + 700, C1 + 730, pt('den'), 8))); cur = G[2]; K.on('tuongthang', () => K.item('Vạch đen ngang', () => bx(8300, 10300, C2 - 820, C2 - 790, pt('den'), 8))); }
// ================= TRẦN, ĐÈN HÀNH LANG: mảng phẳng + ống sữa
for (const st of [1, 2, 3]) { cur = G[st]; const C = K.CL(st), F = K.F(st), r = RL4[st]; K.on('tran', () => K.box(8120, 10970, 102, 1274, C - 3, C - 1, M4.p2, nc4));
  const zp = L.ceilPlane(st, 8420, 10670, 340, 1040, { drop: 60, side: 'y0', k: 0.24 }); cur = G[st]; one('Ống sữa hành lang', () => { L.line('x', 8700, 9500, 690, zp - 32, { r: 17 }); L.line('x', 9600, 10400, 690, zp - 32, { r: 17 }); });
  for (const x of [9100, 10000]) K.rec(r, 'surf', { x, y: 690, txt: 'ống sữa 800, 9 W 3 000 K, ốp sát mảng trần' }); K.rec(r, 'strip', { x: 9545, y: 370, txt: 'một cạnh mảng trần 2,1 m, 2 700 K' });
  K.light(9545, 780, C - 800, { i: 2.2, d: 6.5 }); }
// LED giấu dưới 2 chiếu nghỉ, quét xuống mảng vữa
for (const st of [2, 3]) { cur = G[st]; const { zc1, zc2 } = FL4(st), F = K.F(st);
  const s2 = x => x <= 9020 ? zc1 - 104 : x >= 10020 ? zc2 - 104 : zc1 - FL4(st).soff - 4 + (x - 9020) * FL4(st).R / T;
  K.on('den', () => K.item('LED dưới chiếu nghỉ + vế 2', () => { K.box(8150, 9010, 3886, 3900, zc1 - 114, zc1 - 104, M4.led, nc4); K.box(10030, 10840, 3886, 3900, zc2 - 114, zc2 - 104, M4.led, nc4); K.bar([9040, 3893, s2(9040) - 5], [10000, 3893, s2(10000) - 5], 14, 10, M4.led); }));
  { const m = K.glow('y', 3916, -1, 8125, 10865, 0, 1700, { k: 0.22, st }), xs = [8125, 9020, 9021, 10019, 10020, 10865], P = [], U = [], I = [];   // quầng sáng bám theo bụng thang
    xs.forEach((x, i) => { for (const [dz, v] of [[0, 1], [-1700, 0]]) { const q = V3([x, 3907, s2(x) + dz]); P.push(q.x, q.y, q.z); U.push((x - 8125) / 2740, v); } if (i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i, 2 * i - 1, 2 * i + 1); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); m.geometry = g; m.position.set(0, 0, 0); m.scale.set(1, 1, 1); m.rotation.set(0, 0, 0); }
  K.glow('x', 8122, 1, 3250, 3690, 8 * FL4(st).R + 1800, 8 * FL4(st).R + 2700, { type: 'cone', from: 'bottom', k: 0.45, st }); K.glow('x', 8122, 1, 3250, 3690, 8 * FL4(st).R + 600, 8 * FL4(st).R + 1600, { type: 'cone', k: 0.45, st });
  K.rec(RL4[st], 'strip', { x: 9545, y: 3893, txt: 'dưới CN1, vế 2, CN2 quét tường trục B, 2,9 m, 8 W/m 2 700 K' });
}


// ================= TUM
cur = G[3];
K.on('tran', () => K.item('Trần tum + lòng giếng trời', () => {
  const [a, b, c, d] = [9270, 9870, 1470, 2820];
  K.ext('z', [[8121, 102], [10968, 102], [10968, 3916], [8121, 3916]], ZC4, ZC4 + 14, M4.p2, [[[a, c], [b, c], [b, d], [a, d]]], nc4);
  K.box(a, a + 4, c, d, ZC4, 13950, M4.p2, nc4); K.box(b - 4, b, c, d, ZC4, 13950, M4.p2, nc4); K.box(a, b, c, c + 4, ZC4, 13950, M4.p2, nc4); K.box(a, b, d - 4, d, ZC4, 13950, M4.p2, nc4);
}));
K.on('tum4', () => {
  K.item('Mái kính giếng trời', () => { for (const q of [[9170, 9270, 1370, 2920], [9870, 9970, 1370, 2920], [9270, 9870, 1370, 1470], [9270, 9870, 2820, 2920]]) K.box(...q, 13950, 14150, M4.p3);
    for (const q of [[9160, 9210, 1360, 2930], [9930, 9980, 1360, 2930], [9210, 9930, 1360, 1410], [9210, 9930, 2880, 2930]]) K.box(...q, 14150, 14190, M4.black); K.box(9210, 9930, 1410, 2880, 14166, 14178, M4.glassC, nc4); });
  K.item('Lưới vuông giếng trời, 5 ô mica màu', () => { const a = 9276, c = 1476, w = 588, h = 1338, nx = 3, ny = 7, q = w / nx, r = h / ny; for (let i = 0; i <= nx; i++) K.box(a + i * q - 9 + (i ? 0 : 9), a + i * q + 9 - (i < nx ? 0 : 9), c, c + h, 13576, 13606, BK4); for (let j = 0; j <= ny; j++) K.box(a, a + w, c + j * r - 9 + (j ? 0 : 9), c + j * r + 9 - (j < ny ? 0 : 9), 13576, 13606, BK4);
    const T = h => K.phy({ color: h, roughness: 0.2, transparent: true, opacity: 0.72, depthWrite: false, emissive: h, emissiveIntensity: 0.35 }), m = { do: T('#c8281e'), vang: T('#f2b812'), xanh: T('#1d4f9f') }; for (const [i, j, k] of [[0, 1, 'do'], [2, 2, 'vang'], [1, 4, 'xanh'], [0, 5, 'vang'], [2, 6, 'do']]) K.box(a + i * q + 9, a + (i + 1) * q - 9, c + j * r + 9, c + (j + 1) * r - 9, 13586, 13592, m[k], nc4); });
});
K.on('den', () => K.item('LED hắt trần tum', () => K.box(8150, 10940, 3880, 3892, ZC4 - 12, ZC4 - 1, M4.led, nc4))); L.dl([[8900, 700], [10200, 700]], ZC4);
K.glow('y', 3904, -1, 8125, 10965, 13560 - K.F(4) - 2600, 13560 - K.F(4), { k: 0.2, st: 4 });
for (const x of [8900, 10200]) K.rec('tum', 'dl', { x, y: 700, txt: 'Ø90 IP54, 6 W 3 000 K' }); K.rec('tum', 'strip', { x: 9545, y: 3886, txt: 'quét tam giác đen từ trần tum, 2,8 m, 10 W/m 2 700 K' }); K.light(9545, 2100, 12900, { i: 2.2, d: 6.5 });
// ================= CHÙM 11 CẦU SỮA ĐỘI ĐĨA MÀU: hai hàng, so le đều 950
{ const zBar = 13440, cs = ['do', 'den', 'vang', 'trang', 'xanh'], it = Array.from({ length: 11 }, (_, i) => ({ x: 9545 + (i % 2 ? 150 : -150), y: 1720 + (i * 3 % 5) * 210, z: 12250 - i * 950, r: [120, 80, 100][i % 3], R: [230, 150, 190][(i + 1) % 3], c: cs[i % 5] })), opB = L.opal.clone(); opB.emissiveIntensity = 0.95;
  const glob = new THREE.SphereGeometry(1, 20, 13), cy = new THREE.CylinderGeometry(0.5, 0.5, 1, 40);
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? zBar : LV[g + 1]; K.on('den', () => K.item('Chùm cầu sữa đội đĩa', () => { const cab = [], op = [], cap = [], by = {};
    for (const o of it) { const top = o.z + 2 * o.r, a = Math.max(top, lo); if (a < hi) cab.push({ p: [o.x, o.y, (a + hi) / 2], s: [5, hi - a, 5] }); if (o.z >= lo && o.z < hi) { op.push({ p: [o.x, o.y, o.z + o.r], s: [o.r, o.r, o.r] }); cap.push({ p: [o.x, o.y, top + 14], s: [o.r * 0.8, 46, o.r * 0.8] }); (by[o.c] ??= []).push({ p: [o.x, o.y, top + 12], s: [o.R * 2, 8, o.R * 2] }); } }
    if (cab.length) K.inst(K.UNIT, BK4, cab, false); if (op.length) { K.inst(glob, opB, op, false); K.inst(cy, L.chrome, cap, false); } for (const [c, l] of Object.entries(by)) K.inst(cy, L.lac(c), l, false); })); }
  cur = G[3]; K.on('den', () => K.item('Khung treo + tời điện', () => { for (const x of [9395, 9695]) K.box(x - 12, x + 12, 1600, 2690, zBar, zBar + 24, L.chrome); for (const y of [1640, 2650]) { K.box(9395, 9695, y - 12, y + 12, zBar, zBar + 24, L.chrome); for (const x of [9395, 9695]) K.box(x - 2, x + 2, y - 2, y + 2, zBar + 24, 13575, BK4, nc4); } K.box(8600, 9000, 900, 1200, ZC4 - 2, ZC4, M4.p1, nc4); }));
  K.rec('thang1', 'pendant', { x: 9545, y: 2140, txt: 'chùm 11 cầu sữa Ø160 – 240 đội đĩa Ø300 – 460, 11 × 4 W 2 700 K, khung hạ bằng tời điện' }); }
// ================= TỦ GẦM THANG: mảng tam giác vát theo thang
cur = G[1]; LAYER = 'tugam';
{   const F = K.F(1), { z0, R, zc1, soff } = FL4(1), k = R / T, PL = F + 90, cn1 = zc1 - TS - 34;
  const topA = x => x <= xB ? cn1 : zc1 - soff - 34 + (x - xB) * k, topB = y => y >= yL ? cn1 : z0 - soff - 34 + (y - yS) * k;
  const pan = (a, b, z, top, br, zt) => { const xs = [a, ...[br].filter(v => v > a && v < b), b]; return [[a, z], [b, z], ...xs.reverse().map(v => [v, zt ?? top(v)])]; };

  one('Tủ gầm thang A, B', () => { K.item('A', () => { const Y = 3220, a = 9580, b = 9930, z = F + 1040, z2 = z + 350; K.box(8150, 10000, Y + 50, 3900, F, PL, dark4); const H = [[a, z], [b, z], [b, z2], [a, z2]];
    K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), Y + 21, 3560, dark4, [H]); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), 3560, 3900, dark4);
    K.ext('y', pan(9004, 9500, PL + 3, x => topA(x) - 8, xB), Y, Y + 20, L.lac('xam')); K.ext('y', pan(9504, 9998, PL + 3, x => topA(x) - 8, 0), Y, Y + 20, L.lac('trang'), [H]);
    for (const [p, q, u, v] of [[a, b, z - 12, z], [a, b, z2, z2 + 12], [a - 12, a, z - 12, z2 + 12], [b, b + 12, z - 12, z2 + 12]]) K.box(p, q, Y - 6, 3545, u, v, L.lac('do')); K.box(a, b, 3540, 3546, z, z2, L.lac('vang'), nc4);
    for (const x of [9470, 9536]) L.tb([[x, Y, F + 800], [x, Y - 30, F + 800], [x, Y - 30, F + 980], [x, Y, F + 980]], 6, L.chrome, { R: 12, n: 2 }); L.vase(9680, 3380, z, 'chong', ['trang', 'xanh', 'do'], 0.9); L.vase(9840, 3400, z, 'cau', ['den', 'trang'], 0.75); });
  K.item('B', () => { const X = 9000, h1 = F + 470, xp = (p, m) => K.ext('x', p, X - 20, X, m); K.box(8150, X - 50, 2070, 3200, F, PL, dark4); K.ext('x', pan(2060, 3200, PL, y => topB(y) - 4, yL), 8140, X - 21, dark4); K.box(8140, X, 2040, 2060, F, topB(2040) - 8, L.lac('trang'));
    xp(pan(2062, 2628, PL + 3, y => topB(y) - 8, yL), L.lac('trang')); K.box(X - 20, X, 2632, 3198, PL + 3, h1, L.lac('do')); xp(pan(2632, 3198, h1 + 4, y => topB(y) - 8, yL), L.lac('den')); for (const [y, h] of [[2560, F + 250], [2915, F + 400], [2700, F + 540]]) L.tb([[X, y - 60, h], [X + 30, y - 60, h], [X + 30, y + 60, h], [X, y + 60, h]], 6, L.chrome, { R: 12, n: 2 }); }); });
  K.glow('y', 3540, -1, 9580, 9930, 1045, 1390, { k: 0.5, type: 'pool' });
  K.on('den', () => K.item('LED chân tủ', () => { K.box(9000, 10000, 3264, 3269, F + 70, F + 78, M4.led, nc4); K.box(8951, 8956, 2080, 3190, F + 70, F + 78, M4.led, nc4); }));
  K.glow('z', F + 3, 1, 8900, 9330, 1950, 3350, { type: 'pool', k: 0.26 }); K.glow('z', F + 3, 1, 9050, 10050, 3030, 3330, { type: 'pool', k: 0.26 }); K.rec('thang1', 'strip', { x: 9500, y: 3266, txt: 'LED chân tủ, 2,2 m, 5 W/m 2 700 K, cảm biến' }); }
// ================= SỐ TẦNG, TRANH, KỆ (mặt tường y 102)
LAYER = 'noithat';
const box4 = st => { const F = K.F(st); K.item('Hộp khung che tủ điện', () => { for (const q of [[9030, 9042, 1230, 1970], [9558, 9570, 1230, 1970], [9042, 9558, 1230, 1242], [9042, 9558, 1958, 1970]]) K.box(q[0], q[1], 102, 122, F + q[2], F + q[3], BK4); }); };
cur = G[1]; L.art('y', 102, 1, 8560, 9960, K.F(1) + 1100, K.F(1) + 2080, 'quydao', { name: 'Tranh quỹ đạo 1 400 × 980' });
for (const [st, c, d] of [[2, 'vang', 'den'], [3, 'xanh', 'den'], [4, 'den', 'do']]) { cur = Gs(st); const F = K.F(st), x = st === 4 ? 9545 : 10180; L.relief('y', 102, 1, x, F + 1500, [['v', 0, 0, 660, 1240, 'xam', 0, 8], ['b', -330, -680, 330, -680, 24, d, 0, 16]], 'Tấm nền số tầng ' + st); cur = Gs(st); L.number('y', 110, 1, x, F + 1020, st, { H: 960, w: 170, col: c, t1: 16 }); }
cur = G[2]; one('Tranh che tủ điện, console ống mạ', () => { L.art('y', 120, 1, 9030, 9570, K.F(2) + 1230, K.F(2) + 1970, 'cheo', { name: 'Tranh bản lề che tủ điện 540 × 740' }); box4(2); const F = K.F(2), z = F + 800; K.item('Console ống mạ 1 000 × 165', () => { K.box(8800, 9800, 104, 269, z - 20, z, L.lac('trang')); K.box(8800, 9800, 104, 269, z, z + 3, BK4); for (const x of [8870, 9730]) L.tb([[x, 118, z - 20], [x, 118, F + 14], [x, 255, F + 14], [x, 255, z - 20]], 10, L.chrome, { R: 45 }); K.box(9100, 9400, 110, 262, z - 130, z - 20, L.lac('do')); L.dy(9250, 262, 276, z - 75, 11, L.chrome, 20); L.books(8960, 186, z + 3, ['xanh', 'trang', 'do'], { w: 210, d: 130 }); L.vase(9620, 186, z + 3, 'chong', ['den', 'vang', 'trang'], 0.85); }); });
cur = G[3]; one('Tranh che tủ điện, đồng hồ', () => { L.art('y', 120, 1, 9030, 9570, K.F(3) + 1230, K.F(3) + 1970, 'o', { name: 'Tranh bản lề che tủ điện 540 × 740' }); box4(3); });
cur = G[3]; one('Thanh móc, nón, khăn', () => { const F = K.F(4); L.pegs('y', 102, 1, 8600, F + 1660, { n: 5, step: 160 }); K.item('Nón, khăn', () => { const hat = add(new THREE.LatheGeometry([[0, 105], [70, 100], [86, 60], [92, 14], [150, 6], [205, 0], [205, -4], [90, 6]].map(([a, b]) => new THREE.Vector2(a * S, b * S)), 36), Object.assign(K.fabric('#ece8dc', 14).clone(), { side: THREE.DoubleSide })); hat.rotation.x = Math.PI / 2 - 0.12; hat.position.copy(V3([8440, 205, F + 1640])); L.round(8860, 8980, 165, 190, F + 1130, F + 1650, 10, L.fab('xanh')); }); });
cur = G[1]; { const z = L.pot(9350, 1600, { r: 170, h: 420, col: 'vang' }); K.plant(9350, 1600, z, { h: 780, r: 260, kind: 'fan', n: 34, l: [0.14, 0.28] }); }
L.done(); for (const g of [1, 2, 3]) { cur = G[g]; STY.rooms._b().pack([['Số tầng, tranh, console', ['Số tầng', 'Tấm nền', 'Tranh', 'Hộp khung', 'Console', 'Thanh móc', 'Nón']], ['Hình lớn tường trục B', ['Đĩa đỏ', 'Vuông xanh', 'Tam giác đen', 'Vạch đen ngang']], ['Sơn lòng thang, len đá, bụng thang', ['Len đá', 'Bụng thang', 'Sơn lòng', 'Len chân', 'Sơn P1']], ['Mảng trần, đèn hành lang', ['Mảng trần', 'Ống sữa', 'LED một cạnh', 'LED dưới', 'LED hắt', 'LED chân', 'Downlight', 'Khung treo']], ['Giếng trời', ['Trần tum', 'Mái kính', 'Lưới vuông']]]); }
K.view(3, 'Sảnh thang tầng 3', 10780, 460, [8900, 2500, 1500]);
K.view(2, 'Số tầng 2', 8450, 1080, [10150, 200, 1350]);
K.view(1, 'Nhìn lên lòng thang', 9900, 1500, [9400, 2700, 4730]);
K.view(4, 'Tam giác đen ở tum', 8620, 560, [9900, 3916, 1100]);
K.view(1, 'Tủ gầm thang', 10150, 1350, [9350, 3220, 900]);
K.spec({ title: 'Hồ sơ · Cầu thang', style: 'Đi lên là đi qua đĩa đỏ, vuông xanh, tam giác đen; mỗi tầng một chữ số cao 960, giữa lòng thang là chùm cầu sữa đội đĩa màu.',
  palette: [['P1 trắng', '#f3f3ef', 'tường thang, hành lang'], ['Đỏ', '#c8281e', 'đĩa tầng 1, ngăn kéo, viền hốc'], ['Vàng', '#f2b812', 'cả bức tường vế thang trước, số 2'], ['Xanh', '#1d4f9f', 'vuông tầng 2, số 3'], ['P3 xám', '#c6cacb', 'mảng nền lệch, tấm số'], ['Đen', '#1e1e20', 'tam giác tum, vạch nối suốt, len, lưới giếng trời'], ['Linoleum xám', '#bfc3c4', 'sàn sảnh, hành lang']],
  rows: [['Sàn', 'Linoleum viên 600 × 600 ở sảnh tầng 1 và hành lang 1 170. Bậc, chiếu nghỉ giữ Black Galaxy; tay vịn gỗ dẻ gai sáng.'], ['Ba hình lớn', 'Tường trục B: đĩa đỏ Ø1 520, vuông xanh 1 300, tam giác đen 2 050 × 2 200 trên mảng xám lệch, vạch đen 40 chạy suốt. Sơn mờ lau được, phối theo mẫu; kẻ từ giàn giáo lòng thang.'], ['Số tầng', 'Số 2, 3, 4 cao 960, nét 170, nhôm hộp dày 16 sơn tĩnh điện trên tấm xám 660 × 1 240 ở hành lang; số 1 ở khu xe.'], ['Tường còn lại', 'Tường trước vế thang (x 8 120) vàng #f2b812 liền từ tầng 2 lên tum. Còn lại P1 #f3f3ef mờ, bụng thang P2. Nẹp đen 8 tại cốt sàn trùng khe co giãn.'], ['Trần', 'Tầng 1 – 3: mảng phẳng 2 250 × 700 hạ 60, khe đen, LED một cạnh. Tum: thạch cao chống ẩm đáy cao 2 990.'], ['Len chân', 'Hành lang cao su đen 80 × 12; dọc bậc đá đen 60 × 8 cắt theo bậc.'], ['Giếng trời', 'Lỗ 600 × 1 350, kính dán an toàn; lưới nhôm đen 3 × 7 ô, 5 ô mica đỏ, vàng, xanh thả bóng màu lên tường; tháo được từ dưới.'], ['Chùm đèn', '11 cầu Ø160 – 240 đội đĩa nhôm Ø300 – 460, cách nhau 950 theo chiều cao, từ ≈ +12 250 xuống +2 750. Khung 300 × 1 010 hạ bằng tời điện, nắp thăm 400 × 300. Cầu nhựa opal.'], ['Tủ gầm thang', 'A 1 860 × 700: cánh vát xám, cánh trắng có hốc vuông 350 viền đỏ lòng vàng. B 860 × 1 140: trắng, đen, ngăn kéo đỏ. Tay nắm ống mạ.'], ['Tranh, kệ', 'T1 tranh 1 400 × 980. T2, T3 tranh 540 × 740 bản lề che tủ điện. T2 console ống mạ 1 000 × 165, lối đi còn ≈ 1 000. Tum thanh 5 móc.'], ['Đèn', '11 × 4 W 2 700 K; ống sữa hành lang 2 × 9 W mỗi tầng; LED 24 V dưới chiếu nghỉ, chân tủ. Đèn rọi bậc giữ nguyên.'], ['Bảo trì · chi phí', 'Hạ chùm đèn lau 6 tháng/lần, kiểm cáp mỗi năm. Sơn và số tầng thấp – trung bình; chùm đèn, tời, giếng trời cao (ước tính).']],
  note: 'Khung treo bắt vào dầm bê tông, có cáp an toàn độc lập; kỹ sư kiểm tải. Giàn giáo lòng thang dùng một lần cho trần, sơn hình, kính và đèn. Tranh che tủ điện mở được 90°, dán nhãn "Tủ điện".', replaces: ['Tủ gầm thang tầng 1'] });
},

// ================================================================ 08 · BAN CÔNG T2, T3
'08': () => {
// Dải 600 sát lan can (x 1 110 → 1 710) để trống; cánh mở phía trục A thông thoáng. Ý: boong tàu. Sàn sọc trắng – xám – đen, tường xám, mỗi tầng một mảng màu lệch cửa (T2 đỏ, T3 xanh), ghế ống thép vải sọc.
LAYER = 'noithat'; const L = STY.lib, M = K.M, DEN = L.lac('den'), TR = L.lac('trang'), P3 = M.p3, GRATE = K.std({ color: '#5d6163', roughness: 0.45, metalness: 0.4 });
const row = (n, m, f) => { const o = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const c = f(i, j); if (c) o.push([i, j, c]); } return o; };
const soc = L.tiles('#e3e4e1', { w: 200, joint: 4, grout: '#8d9294', n: 6, m: 9, rough: 0.84, dots: row(6, 9, (i, j) => [0, 0, 'xam', 0, 'than', 'than', 0, 'xam', 'chi'][j]) });
const stripe = (a, b) => { const k = K.cvs(256), g = k.getContext('2d'); g.fillStyle = L.hex(a); g.fillRect(0, 0, 256, 256); g.fillStyle = L.hex(b); g.fillRect(0, 0, 90, 256); g.fillStyle = L.hex('den'); g.fillRect(120, 0, 14, 256); return K.std({ map: K.tx(k, 150), roughness: 0.95, side: THREE.DoubleSide }); };
// ghế lười ống thép: một ống liền, vải căng sọc; 640 × 760, ngồi ≈ 380
const deck = (x, y, rot, st, T, m) => { L.contact(st, x - 260, x + 260, y - 300, y + 300, 0.4, 14); K.item('Ghế ống thép vải sọc 640 × 760', () => L.at(x, y, T, rot, () => { const W = 306; L.tb([[-W, -390, 850], [-W, -150, 330], [-W, 330, 420], [-W, 330, 14], [-W, -330, 14], [W, -330, 14], [W, 330, 14], [W, 330, 420], [W, -150, 330], [W, -390, 850]], 14, L.chrome, { R: 80, seg: 10 }); L.rod([-W, 326, 414], [W, 326, 414], 9); L.rod([-W, -388, 846], [W, -388, 846], 9);
  const p = [[-392, 850], [-345, 735], [-250, 520], [-180, 385], [-120, 335], [0, 335], [180, 375], [326, 416]]; for (const e of [0, 5]) L.grid(8, 28, (u, v) => { const q = v * (p.length - 1), i = Math.min(p.length - 2, Math.floor(q)), t = q - i, Y = p[i][0] + (p[i + 1][0] - p[i][0]) * t, H = p[i][1] + (p[i + 1][1] - p[i][1]) * t - 14 * Math.sin(Math.PI * u) * Math.sin(Math.PI * v) - e; return [(u - 0.5) * 2 * (W - 14), Y, H, (u - 0.5) * 580, v * 900]; }, m);
  for (const s of [-1, 1]) { L.tb([[s * W, 200, 395], [s * W, 200, 600], [s * W, -270, 600]], 10, L.chrome, { R: 50 }); L.round(s * W - 24, s * W + 24, -230, 170, 606, 626, 6, DEN); } })); };
for (const st of [2, 3]) {
  const F = K.F(st), T = F + 11, r = st === 2 ? 'bc2' : 'bc3', [d0, d1, dh] = st === 2 ? [634, 3334, 2180] : [755, 3265, 2430], H = K.CL(st) - F, col = st === 2 ? 'do' : 'xanh';
  cur = G[st]; LAYER = 'noithat'; K.wipe(st, 1000, 2400, 100, 3920, ['noithat']); K.relight(r, st, 1000, 2400, 100, 3920); cur = G[st];
  K.on('san', () => K.box(1200, 2400, 100, 3920, F + 8, T, soc, nc));
  K.on('san', () => K.item('Rãnh thu nước khe hẹp 70', () => { K.box(1130, 1200, 100, 3920, F + 8, F + 8.6, K.std({ color: '#0d0d0d', roughness: 1 }), nc); for (const [x, w] of [[1130, 11], [1147, 11], [1164, 11], [1181, 11], [1194, 6]]) K.box(x, x + w, 100, 3920, F + 8, T, GRATE, nc); }));
  L.walls(st, [['x', 2400, -1, 100, 3920, 11, H, P3, [[d0, d1, 0, dh]]]], 'Tường xám quanh cửa');
  L.walls(st, [['x', 2396, -1, d1, 3920, 11, H, L.paint(col), [], 3], ['x', 2396, -1, d1 - 900, d1, dh, H, L.paint(col), [], 3]], 'Mảng màu góc trục B');
  K.on('cua', () => K.item('Khung cửa thép đen 44', () => { K.box(2380, 2438, d0 - 40, d0 + 4, F + 11, F + dh + 40, DEN); K.box(2380, 2438, d1 - 4, d1 + 40, F + 11, F + dh + 40, DEN); K.box(2380, 2438, d0 + 4, d1 - 4, F + dh - 4, F + dh + 40, DEN); }));
  K.item('Len đen 80', () => skirtM(F, [['x', 2393, -1, 100, d0 - 40], ['x', 2393, -1, d1 + 40, 3920]], 80, 10, L.rub, 11));
  L.dl([[1450, 1000], [1450, 3020]], K.CL(st)); for (const y of [1000, 3020]) K.rec(r, 'dl', { x: 1450, y, txt: '7 W 3 000 K, IP44, viền đen' });
  const ya = st === 2 ? 344 : 404, yb = st === 2 ? 3640 : 3610; one('Đèn tường đĩa', () => { L.sconce('x', 2396, -1, ya, F + 1980, { r: 120, col: 'den' }); L.sconce('x', 2393, -1, yb, F + 1980, { r: 120, col: 'trang' }); }); for (const y of [ya, yb]) { K.rec(r, 'wall', { x: 2330, y, txt: 'đĩa Ø240 + cầu sữa IP65, 5 W 2 700 K' }); K.glow('x', 2392, -1, y - 260, Math.min(3918, y + 260), 1350, 2650, { type: 'pool', k: 0.45, st }); }
  cur = G[st]; LAYER = 'noithat';
  { const o = [], z = L.pot(2130, 340, { st, lift: 8, r: 180, h: 460, col: st === 2 ? 'vang' : 'do' }); if (st === 2) K.plant(2130, 345, z, { h: 980, r: 215, kind: 'fan', n: 60, l: [0.18, 0.36] }); else { bush(o, 2130, 340, z + 60, 230, 620, 300, { len: 75, asp: 0.42 }); K.tube([[2130, 340, z - 10], [2140, 335, z + 250], [2125, 345, z + 420]], 12, K.std({ color: '#6d5a44', roughness: 0.95 }), { seg: 8 }); }
    const z2 = L.pot(1850, 250, { st, lift: 8, r: 110, h: 280, col: 'trang', kind: 'hop' }); tuft(o, 1850, 250, z2, 330, 40, { w: 18, spread: 0.7, l: [0.28, 0.44] }); K.inst(leafG(), M.leaf, o); }
}
// ================= T2: hai ghế ống thép + bàn tròn, vòng và đĩa kim loại trên tường bên
{ const st = 2, F = K.F(2), T = F + 11; cur = G[2]; LAYER = 'noithat';
  deck(2030, 2200, 18, 2, T, stripe('trang', 'do')); deck(2030, 3330, 162, 2, T, stripe('trang', 'vang'));
  L.side(2170, 2790, { st, lift: 8, r: 170, h: 430, col: 'trang', dir: 90 }); K.item('Cốc, sách trên bàn', () => { const z = T + 430; L.cup(2210, 2850, z, 'do'); L.cup(2120, 2760, z, 'vang'); });
  L.relief('y', 3918, -1, 1960, F + 1640, [['r', -60, 60, 300, 26, 'den', 6, 20], ['o', 80, -60, 190, 'vang', 20, 34], ['b', -330, -330, 330, 300, 16, 'bac', 34, 44]], 'Vòng, đĩa, vạch nhôm 700 × 660'); }
// ================= T3: băng nan đen, bàn vuông
{ const st = 3, F = K.F(3), T = F + 11; cur = G[3]; LAYER = 'noithat'; const y0 = 2060, y1 = 3240, x0 = 1850, x1 = 2360;
  L.contact(3, x0, x1, y0, y1, 0.4, 14); K.item('Băng ống thép nan đen 1 180 × 510', () => { for (const y of [y0 + 60, y1 - 60]) L.tb([[x1 - 10, y, T + 800], [x1 - 70, y, T + 372], [x0 + 20, y, T + 372], [x0 + 20, y, T + 14], [x1 - 20, y, T + 14], [x1 - 40, y, T + 372]], 14, L.chrome, { R: 60, seg: 10 });
    for (let i = 0; i < 8; i++) K.box(x0 + 10 + i * 54, x0 + 48 + i * 54, y0, y1, T + 388, T + 406, DEN); for (const z of [540, 630, 720]) K.box(x1 - 62 + (z - 400) * 0.135, x1 - 46 + (z - 400) * 0.135, y0, y1, T + z, T + z + 52, DEN);
    const w = y1 - y0; [[0, 0.5, 'chi'], [0.5, 0.78, 'xanh'], [0.78, 1, 'vang']].forEach(([a, b, c]) => L.round(x0 + 8, x1 - 70, y0 + a * w + 2, y0 + b * w - 2, T + 406, T + 466, 12, L.fab(c))); });
  L.contact(3, 1930, 2230, 3430, 3710, 0.4, 14); K.item('Bàn vuông 360 cao 480', () => { K.box(1910, 2270, 3390, 3750, T + 462, T + 480, TR); for (const y of [3420, 3720]) L.tb([[1935, y, T + 460], [1935, y, T + 12], [2245, y, T + 12], [2245, y, T + 460]], 10, L.chrome, { R: 45 }); L.books(2080, 3600, T + 480, ['do', 'trang'], { w: 190, d: 135 }); L.cup(2190, 3470, T + 480, 'den'); });
  L.relief('y', 3918, -1, 1960, F + 1640, [['v', -90, 60, 420, 420, 'vang', 6, 20], ['t', 110, -80, 400, 400, 1, 'den', 20, 34], ['o', -150, -150, 90, 'do', 34, 46]], 'Vuông, tam giác, đĩa nhôm'); }
cur = G[2]; K.light(1720, 3250, K.F(2) + 1250, { i: 1.1, d: 3.6 }); K.light(1720, 850, K.F(2) + 1300, { i: 0.9, d: 3.4 }); cur = G[3]; K.light(1720, 3150, K.F(3) + 1250, { i: 1.1, d: 3.6 }); K.light(1720, 900, K.F(3) + 1300, { i: 0.9, d: 3.4 });
L.done();
K.view(2, 'Ban công T2 · ghế sọc', 1330, 800, [2120, 3000, 750]);
K.view(3, 'Ban công T3 · băng nan', 1340, 960, [2120, 3000, 760]);
K.view(2, 'T2 · nhìn về góc cây', 1500, 3300, [2150, 700, 850]);
K.spec({ title: 'Hồ sơ · Ban công tầng 2 + 3', style: 'Hai boong tàu nhỏ: sàn sọc trắng, xám, đen, tường xám với một mảng đỏ (tầng 2) hoặc xanh (tầng 3), ghế ống thép vải sọc.',
  palette: [['P3 xám', '#c6cacb', 'tường quanh cửa'], ['Đỏ', '#c8281e', 'mảng góc T2, vải, chậu'], ['Xanh', '#1d4f9f', 'mảng góc T3, đệm'], ['Vàng', '#f2b812', 'vải, chậu, hình tường'], ['Trắng', '#e3e4e1', 'sọc sáng sàn, bàn'], ['Than', '#3a3d40', 'sọc đậm sàn'], ['Đen', '#1e1e20', 'khung cửa, nan ghế']],
  rows: [['Sàn', 'Gạch nhám R11 200 × 200, xếp sọc theo hàng trắng, xám, than song song lan can hai đầu; ron 4, dốc 1,5 % ra lan can. Sát cửa thấp hơn trong nhà ≥ 20.'], ['Thoát nước', 'Rãnh khe hẹp 70 sát chân lan can, ≥ 2 phễu và một lỗ tràn. Chống thấm 2 lớp lên chân tường 300, ngâm thử 24 h.'], ['Tường quanh cửa', 'Sơn ngoài trời xám #c6cacb; mảng màu hình chữ L ngược ở góc trục B: T2 đỏ, T3 xanh, phối theo mẫu, chọn dòng bền tia UV vì đỏ nhanh phai. Len đen 80. Lan can, tường bên, trần giữ theo mặt tiền.'], ['Cửa', 'Giữ cửa lùa. Khung nhôm đen 44. Lối ra phía trục A không đặt đồ. Thêm chốt trẻ em cao ≥ 1 500.'], ['T2', '2 ghế ống thép 640 × 760 vải ngoài trời sọc đỏ, sọc vàng, ngồi ≈ 380; bàn tròn Ø340 cao 430. Hình vòng – đĩa – vạch 700 × 660.'], ['T3', 'Băng 1 180 × 510 ống thép, nan nhôm đen, ngồi cao 466, tựa 800; bàn vuông 360 cao 480; hình vuông – tam giác – đĩa.'], ['Khoảng an toàn', 'Mọi món cách mặt trong lan can ≥ 580 – 600; lối đi trước ghế ≈ 600.'], ['Vật liệu ống', 'Ngoài trời dùng <b>inox 304 đánh bóng Ø28</b>, không dùng thép mạ crôm.'], ['Cây, chậu', 'Chậu trụ Ø360 và hộp 220: bàng Singapore (T2), nguyệt quế (T3), cỏ lan chi. Tưới tay hoặc nhỏ giọt Ø8.'], ['Đèn', 'Mỗi tầng 2 downlight 7 W 3 000 K IP44 và 2 đèn tường đĩa Ø240 5 W 2 700 K IP65. Giữ ổ IP66.'], ['Bảo trì · chi phí', 'Vệ sinh rãnh mỗi tháng, cất vải khi mưa dài ngày. Mức chi phí: thấp – trung bình (ước tính).']],
  note: '<b>An toàn trẻ nhỏ:</b> ghế, bàn, chậu có thể bị kéo ra để trèo: neo dây vào chân tường, khoá cửa, không để trẻ ở ban công một mình. Hình kim loại bắt vít nở inox, chịu gió.', replaces: [] });
},

// ================================================================ 12 · SÂN THƯỢNG
'12': () => {
// Mặt bằng: bồn cây hộp trắng sát hai tường · bàn tròn Ø1 100 + 4 ghế ống dưới giàn lưới treo ba cánh buồm (vuông đỏ, tam giác vàng, tròn xanh) · quầy nướng trục A · giếng trời có rào · góc trà dưới mái với phù điêu · sân sau.
cur = G[3]; LAYER = 'tum4'; const L = STY.lib, M = K.M, R = K.R, F = K.F(4), Z = F + 10, N0 = nc;
// ---------------- dọn bản phác cũ (tường lan can nằm trong wallMesh nên không bị gỡ)
let nw = 0; for (const [a, b] of [[1112, 7930], [11160, 13808]]) {
  nw += K.wipe(4, a, b, 90, 3930, ['noithat']); nw += K.wipe(4, a, b, 90, 3930, ['bancong'], -50, 700); nw += K.wipe(4, a, b, 90, 3930, ['dien']);
  nw += K.relight('st', 4, a, b, 90, 3930, -50, 3400);
}
RC.st.ip = 0; RC.st.hv = 0;

const DEN = L.lac('den'), KET = DEN, KEM = L.lac('trang'), CAM = L.lac('do'), MUT = L.lac('vang'), XA = L.lac('xanh'), TER = K.tile({ w: 600, h: 600, joint: 4, base: '#c3c6c7', grout: '#8d9192', vary: 0.012, style: 'plain', nx: 3, ny: 3, scale: 0.5, rough: 0.88 }), BASE = L.rub, mPlant = K.std({ color: '#e9eae6', roughness: 0.8 }), mOlive = L.lac('xam'), mSoil = K.std({ color: '#3a2f26', roughness: 1 });
const mGravel = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#8b8f90'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { const h = R(200, 220), s = R(0, 6), l = R(52, 88), r = R(3, 8); g.fillStyle = 'rgba(40,30,22,.4)'; const x = R(0, 512), y = R(0, 512); g.beginPath(); g.ellipse(x + 1, y + 2, r, r * 0.75, 0, 0, 7); g.fill(); g.fillStyle = `hsl(${h},${s}%,${l}%)`; g.beginPath(); g.ellipse(x, y, r, r * R(0.6, 0.9), R(0, 3), 0, 7); g.fill(); } const t = K.tx(c, 700); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.95 }); })();
const vine = (o, x0, x1, y, dy, z0, z1, n, seeds) => { for (let i = 0; i < n; i++) { const [cx, sp] = seeds[Math.floor(R(0, seeds.length))], v = R() ** 1.25, x = cx + (R() + R() - 1) * sp * (0.45 + 0.7 * v); if (x < x0 || x > x1) { continue; } const L = R(45, 82); o.push({ p: [x, y + dy * R(0, 70), z0 + (z1 - z0) * v], s: [L * 0.62, L, L * 0.6], q: qd(dy > 0 ? R(0.3, 2.8) : R(3.5, 5.9), R(1.1, 2.4)), c: lc([0.22, 0.29], [0.19, 0.38]) }); } };
// ================= NỀN: đá xám 600, dải đen, vườn sỏi có đĩa – vuông – tam giác bước chân
K.on('san', () => K.item('Sàn đá xám nhám 600', () => { K.box(2900, 5400, 100, 3920, F, Z, TER, N0); K.box(5400, 6400, 100, 2920, F, Z, TER, N0); K.box(6400, 7919, 100, 3920, F, Z, TER, N0); K.box(1112, 2900, 100, 3920, F, Z - 4, mGravel, N0); K.box(11170, 13808, 100, 3920, F, Z, M.floorOut, N0); K.box(2900, 3000, 100, 3920, F + 8, Z + 1, DEN, N0); K.box(3000, 7919, 1040, 1060, F + 8, Z + 1, L.lac('do'), N0); }));
K.item('Tấm bước chân tròn, vuông, tam giác', () => { const sq = (x, y, r, m) => K.box(x - r, x + r, y - r, y + r, Z - 6, Z, m); L.disc(1500, 960, Z - 6, Z, 330, L.lac('chi')); sq(2280, 1200, 330, TER); L.disc(1600, 1900, Z - 6, Z, 390, DEN); K.ext('z', [[2060, 1830], [2830, 1830], [2830, 2600]], Z - 6, Z, L.lac('chi')); sq(1480, 2680, 250, TER); L.disc(1480, 3330, Z - 6, Z, 300, L.lac('chi')); });
// sơn ngoài trời P1 mặt trong tường bên và mặt tường tum; len chân đá 100
const RUN = [[1112, 6300], [6500, 7919], [11170, 13808]];
for (const [a, b] of RUN) { K.skin(4, 'y', 100, 1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 100, 1, a, b, 10, 100, BASE, [], 10); }
K.on('tuongngan', () => K.item('Sơn ngoài trời, len đá', () => {
  for (const [a, b] of RUN) { K.skin(4, 'y', 3920, -1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 3920, -1, a, b, 10, 100, BASE, [], 10); }
  K.skin(4, 'x', 7919, -1, 0, 1225, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 7919, -1, 1225, 3820, 100, 3258, M.p3);
  K.skin(4, 'x', 7919, -1, 200, 1225, 3030, 3258, M.p1); K.skin(4, 'x', 7919, -1, 3820, 4020, 100, 3030, M.p1);
  K.skin(4, 'x', 7919, -1, 1225, 3910, 10, 100, BASE, [], 10);
  K.skin(4, 'x', 11170, 1, 0, 4020, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 11170, 1, 1225, 3910, 10, 100, BASE, [], 10);
  K.skin(4, 'y', 3820, -1, 6300, 6500, 10, 3030, M.p1); }));
K.skin(4, 'y', 200, 1, 6300, 6500, 10, 3030, M.p1);
K.on('tran', () => K.box(6500, 7918, 200, 3820, 13826, 13830, M.p2, N0));

K.item('Khung cửa tum đen', () => { for (const [x, d] of [[7919, -1], [11170, 1]]) { const a = Math.min(x, x + d * 16), b = Math.max(x, x + d * 16); K.box(a, b, 231, 275, F + 10, F + 2224, DEN); K.box(a, b, 1175, 1219, F + 10, F + 2224, DEN); K.box(a, b, 275, 1175, F + 2180, F + 2224, DEN); } });
// ================= LAM ĐỨNG CHẮN AN TOÀN: hộp nhôm 60 × 40, khe ≤ 60, không thanh ngang phía trong; nhịp trắng – đen – màu
K.item('Lam đứng 1 800 / 2 100', () => { const run = (x0, x1, side, z1, c) => { const n = Math.round((x1 - x0) / 118), q = (x1 - x0) / n; for (let i = 0; i < n; i++) { const a = x0 + (i + 0.5) * q, k = i % 12; K.box(a - 30, a + 30, side ? 3870 : 110, side ? 3902 : 150, F + 180, F + z1, k === 3 || k === 4 ? DEN : k === 9 ? c : KEM); } for (const z of [1230, z1 - 170]) K.box(x0, x1, side ? 3902 : 104, side ? 3916 : 110, F + z, F + z + 40, DEN); };
  run(1180, 6280, 1, 1800, MUT); run(1180, 3640, 0, 1800, CAM); run(3660, 6280, 0, 2100, XA); run(6520, 7800, 0, 2100, CAM); run(6520, 7800, 1, 2700, MUT); run(11680, 13780, 0, 2100, XA); run(11200, 13780, 1, 2100, CAM); });
// ================= GIÀN LƯỚI THÉP + BA CÁNH BUỒM che nắng, đặt lệch cao độ
const RX = [2860, 3920, 4980, 6040], RY = [160, 1384, 2608, 3832];
K.item('Giàn thép hộp đen 3 180 × 3 700', () => { for (const x of [3000, 5270]) for (const y of [192, 3824]) { K.box(x - 34, x + 34, y - 34, y + 34, Z, F + 2440, DEN); K.box(x - 85, x + 85, y - 85, y + 85, Z, Z + 10, DEN); } for (const x of RX) K.box(x - 25, x + 25, 135, 3857, F + 2470, F + 2540, DEN); for (const y of RY) K.box(2835, 6065, y - 25, y + 25, F + 2440, F + 2500, DEN); });
K.item('Ba cánh buồm lưới: vuông đỏ, tam giác vàng, tròn xanh', () => { const fb = c => { const m = L.fab(c, 20).clone(); m.emissive = new THREE.Color(L.hex(c)); m.emissiveIntensity = 0.12; return m; }, z = F + 2600; K.box(2900, 4640, 200, 1900, z, z + 6, fb('do'), N0); K.ext('z', [[4150, 3830], [6040, 3830], [6040, 1500]], z + 60, z + 66, fb('vang'), [], N0); K.ext('z', L.circ(3560, 2930, 880, 56), z + 110, z + 116, fb('xanh'), [], N0); K.box(4720, 6040, 200, 1360, z + 30, z + 36, fb('trang'), N0);
  for (const [x, y, h] of [[2900, 200, 0], [4640, 200, 0], [2900, 1900, 0], [4640, 1900, 0], [6040, 1500, 60], [6040, 3830, 60], [4150, 3830, 60], [3560, 2050, 110], [3560, 3810, 110], [2680, 2930, 110], [4440, 2930, 110]]) K.box(x - 8, x + 8, y - 8, y + 8, F + 2500, z + h, DEN); });
// ================= BỒN CÂY HỘP TRẮNG chân lùi đen
const hop = (x0, x1, y0, y1, h, c = mPlant) => { K.box(x0 + 50, x1 - 50, y0 + 50, y1 - 50, Z, Z + 50, DEN); for (const [a, b, u, v] of [[x0, x1, y0, y0 + 30], [x0, x1, y1 - 30, y1], [x0, x0 + 30, y0 + 30, y1 - 30], [x1 - 30, x1, y0 + 30, y1 - 30]]) K.box(a, b, u, v, Z + 50, F + h, c); K.box(x0 + 30, x1 - 30, y0 + 30, y1 - 30, F + h - 90, F + h - 50, mSoil, N0); };
K.item('3 bồn cây hộp', () => { hop(1725, 4110, 240, 640, 450); hop(1760, 2660, 2855, 3755, 500, L.lac('chi')); hop(2890, 5360, 3300, 3775, 450); K.box(2100, 2340, 639, 643, F + 130, F + 370, CAM, N0); L.dy(3000 + 260, 3295, 3300, F + 250, 120, MUT, 48); });
K.item('Cây tầng cao và thấp', () => { const o = [];
  for (let i = 0; i < 12; i++) { const x = 1880 + i * 185, k = i % 3; if (k === 0) tuft(o, x, 440, F + 395, 620, 18, { w: 50, spread: 0.36, l: [0.24, 0.4] }); else if (k === 1) tuft(o, x, 440, F + 395, 480, 34, { w: 15, l: [0.32, 0.5], hue: [0.18, 0.24] }); else bush(o, x, 440, F + 385, 125, 220, 42, { len: 72, asp: 0.55 }); }
  for (let i = 0; i < 12; i++) { const x = 3020 + i * 200, k = i % 3; if (k === 0) tuft(o, x, 3540, F + 395, 760, 20, { w: 60, spread: 0.36, l: [0.22, 0.38] }); else if (k === 1) bush(o, x, 3540, F + 385, 155, 300, 55, { len: 125, asp: 0.45 }); else { bush(o, x, 3540, F + 385, 130, 230, 45, { len: 66 }); for (let j = 0; j < 9; j++) o.push({ p: [x + R(-90, 90), 3540 + R(-90, 90), F + 385 + R(210, 290)], s: [40, 46, 24], q: qd(R(0, 6.28), R(0, 1.2)), c: K.hsl(R(0.0, 0.02), 0.72, R(0.44, 0.54)) }); } }
  for (let i = 0; i < 9; i++) { const a = i * 0.7; tuft(o, 2210 + Math.cos(a) * 330, 3305 + Math.sin(a) * 330, F + 445, 330, 16, { w: 19, spread: 0.8, l: [0.3, 0.46] }); }
  vine(o, 1760, 5300, 3860, -1, F + 420, F + 1700, 360, [[3050, 340], [4300, 380], [5150, 200]]); K.inst(leafG(), M.leaf, o); });
K.item('Cây sứ đại cao ≈ 2 500', () => { const bk = K.std({ color: '#9a8a74', roughness: 0.9 }), o = [], x = 2210, y = 3305, z = F + 440; const br = (p, a, t, l, d) => { const q = [p[0] + Math.cos(a) * Math.sin(t) * l, p[1] + Math.sin(a) * Math.sin(t) * l, p[2] + Math.cos(t) * l]; q[1] = Math.min(3720, q[1]); q[0] = Math.max(1780, q[0]); K.tube([p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 - 12], q], 17 + d * 9, bk, { seg: 5 }); if (d) for (const s of [-1, 0, 1]) br(q, a + s * 1.25, Math.min(1.05, t * 0.55 + 0.42), l * 0.62, d - 1); else { for (let i = 0; i < 15; i++) { const e = i * 2.4, tt = R(0.7, 1.55); o.push({ p: [...q], s: [82, R(230, 310), 160], q: new THREE.Quaternion().setFromUnitVectors(UPV, new THREE.Vector3(Math.cos(e) * Math.sin(tt), Math.cos(tt), Math.sin(e) * Math.sin(tt))), c: lc([0.24, 0.29], [0.2, 0.36]) }); } for (let i = 0; i < 9; i++) o.push({ p: [q[0] + R(-70, 70), q[1] + R(-70, 70), q[2] + R(40, 100)], s: [58, 66, 30], q: qd(R(0, 6), R(0, 1.2)), c: K.hsl(0.12, 0.7, R(0.82, 0.92)) }); } };
  K.tube([[x, y, z], [x + 20, y - 10, z + 300], [x, y, z + 620]], 42, bk, { seg: 8 }); for (const a of [0.4, 2.5, 4.6]) br([x, y, z + 610], a, 0.5, 620, 1); K.inst(leafG(), M.leaf, o); });
// ================= BÀN ĂN TRÒN + 4 GHẾ ỐNG
const TX = 3780, TY = 2260; L.contact(4, TX - 300, TX + 300, TY - 300, TY + 300, 0.4, 14);
K.item('Bàn tròn Ø1 100 cao 740', () => { K.box(TX - 290, TX + 290, TY - 290, TY + 290, Z, Z + 14, DEN); K.cyl(TX, TY, Z + 14, F + 712, 38, L.chrome); L.cap(TX, TY, F + 700, F + 712, 240, DEN, 48); L.cap(TX, TY, F + 712, F + 740, 550, KEM, 72); L.cap(TX, TY, F + 740, F + 740.6, 90, DEN, 40); });
one('4 ghế ống ngoài trời', () => { [[45, 'do', 'o'], [135, 'den', 'v'], [225, 'vang', 'o'], [315, 'xanh', 'v']].forEach(([a, c, b]) => { const t = a * Math.PI / 180, d = 690; L.chair(TX + Math.cos(t) * d, TY + Math.sin(t) * d, a + 90, { st: 4, lift: 7, col: c, back: b }); }); });
K.item('Đồ bày bàn', () => { const z = F + 741; L.vase(TX + 60, TY + 40, z, 'tru', ['xanh', 'trang'], 1.05); L.vase(TX - 210, TY - 90, z, 'chen', ['den'], 1.35); const o = K.std({ color: '#d9822f', roughness: 0.6 }); for (const [a, b, c] of [[-30, 0, 52], [30, 12, 52], [0, -34, 54], [0, 6, 96]]) L.ball(TX - 210 + a, TY - 90 + b, z + c, 33, o); for (const [a, b, c] of [[250, 250, 'vang'], [-240, 260, 'do'], [240, -280, 'xanh']]) L.cup(TX + a, TY + b, z, c); });
{ const o = []; tuft(o, TX + 60, TY + 40, F + 900, 330, 16, { w: 40, spread: 0.6, l: [0.26, 0.42] }); K.inst(leafG(), M.leaf, o); }
// ================= QUẦY NƯỚNG: ba khối
L.contact(4, 4300, 5800, 250, 730, 0.45, 14); K.item('Quầy rửa, nướng điện 1 600 × 550', () => { const x0 = 4260, x1 = 5840, y0 = 240, y1 = 740, zb = F + 150, q = (x1 - x0) / 3; for (const x of [x0 + 160, x1 - 160]) L.tb([[x, y0 + 40, zb], [x, y0 + 40, Z + 14], [x, y1 - 50, Z + 14], [x, y1 - 50, zb]], 14, L.chrome, { R: 50 }); K.box(x0, x1, y0, y1 - 20, zb, F + 862, DEN);
  [KEM, CAM, KEM].forEach((m, i) => { const a = x0 + i * q, x = i === 1 ? a + 50 : a + q - 50; K.box(a + 3, a + q - 3, y1 - 20, y1 - 2, zb + 4, F + 856, m); L.tb([[x, y1 - 2, F + 640], [x, y1 + 26, F + 640], [x, y1 + 26, F + 790], [x, y1 - 2, F + 790]], 6, L.chrome, { R: 12, n: 2 }); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) discY(a + q / 2 + (k - 1) * 48, y1 - 2.5, y1 - 1, F + 260 + r * 48, 13, L.teakD, 10).castShadow = false; });
  const T = [F + 862, F + 900], tz = K.std({ color: '#2a2b2d', roughness: 0.42 }), s0 = 5310, s1 = 5710, t0 = 330, t1 = 660; K.box(x0 - 20, s0, y0 - 5, y1 + 20, ...T, tz); K.box(s1, x1 + 20, y0 - 5, y1 + 20, ...T, tz); K.box(s0, s1, y0 - 5, t0, ...T, tz); K.box(s0, s1, t1, y1 + 20, ...T, tz); K.box(s0, s1, t0, t1, F + 868, F + 872, MAT.inox); K.cyl(5510, 495, F + 872, F + 875, 26, DEN, { seg: 16 });
  L.tb([[5510, 285, F + 900], [5510, 285, F + 1200], [5510, 450, F + 1200], [5510, 450, F + 1130]], 12, L.chrome, { R: 32 }); L.dx(5530, 5556, 285, F + 960, 16, CAM, 20);
  const cx = 4700, cy = 490, cz = F + 900; K.box(cx - 230, cx + 230, cy - 180, cy + 180, cz + 12, cz + 90, DEN); for (const a of [-1, 1]) for (const b of [-1, 1]) K.cyl(cx + a * 190, cy + b * 140, cz, cz + 12, 14, DEN, { seg: 12 }); { const c = K.cyl(0, 0, -230, 230, 178, L.lac('chi'), { seg: 40 }); c.rotation.z = Math.PI / 2; c.scale.x = 0.55; c.position.copy(V3([cx, cy, cz + 92])); } L.tb([[cx - 120, cy + 176, cz + 130], [cx - 120, cy + 215, cz + 130], [cx + 120, cy + 215, cz + 130], [cx + 120, cy + 176, cz + 130]], 8, L.chrome, { R: 18, n: 2 }); L.dy(cx + 170, cy + 180, cy + 196, cz + 50, 18, CAM, 20); L.vase(5120, 420, F + 900, 'cau', ['vang', 'den'], 0.9); });
// ================= GÓC TRÀ: tường xám, phù điêu lớn
L.relief('x', 7915, -1, 2380, F + 1960, [['v', -420, 100, 1150, 1150, 'trang', 0, 10], ['o', -420, 80, 470, 'vang', 10, 26], ['t', 480, -80, 900, 1300, 1, 'den', 0, 16], ['b', -1080, -560, 1120, -560, 26, 'do', 26, 40], ['o', 860, 780, 110, 'xanh', 0, 18]], 'Phù điêu góc trà 2 200 × 1 500');
L.rug(4, 6050, 7480, 1420, 3000, 'soc', { lift: 7, cols: ['#8b9093', '#1e1e20', '#eceae2', '#c8281e', '#8b9093', '#1d4f9f'] }); L.sofa(7480, 2250, 90, { st: 4, lift: 7, w: 1760, d: 800, cols: ['ni', 'ni', 'vang'], backs: ['chi', 'chi', 'chi'], roll: 'do', name: 'Sofa ống ngoài trời 1 760 × 800' });
L.coffee(6520, 2300, 90, { st: 4, lift: 17, a: 560, r: 230, h1: 290, h2: 380, col: 'trang', col2: 'do' }); L.stool(6340, 1560, { st: 4, lift: 17, r: 185, h: 420, col: 'xanh' });
K.item('Ấm trà, cốc', () => { const z = Z + 10 + 290, x = 6500, y = 2110; L.cap(x, y, z, z + 90, 62, KEM, 32); L.cap(x, y, z + 90, z + 98, 50, DEN, 32); L.ball(x, y, z + 110, 12, CAM); L.rod([x, y - 58, z + 40], [x, y - 118, z + 84], 9, KEM); L.tb([[x, y + 58, z + 78], [x, y + 108, z + 78], [x, y + 108, z + 22], [x, y + 58, z + 22]], 6, DEN, { R: 14, n: 2 }); for (const [a, b] of [[6400, 2230], [6640, 2200]]) L.cup(a, b, z, 'vang'); });
{ const z = L.pot(7560, 3480, { st: 4, lift: 7, r: 190, h: 480, col: 'xanh' }); K.plant(7560, 3480, z, { h: 1250, r: 300, kind: 'fan', n: 40, l: [0.18, 0.36] }); const z2 = L.pot(6400, 430, { st: 4, lift: 7, r: 150, h: 400, col: 'vang', kind: 'hop' }), o = []; tuft(o, 6400, 430, z2, 700, 24, { w: 54, spread: 0.3, l: [0.22, 0.4] }); K.inst(leafG(), M.leaf, o); }
// ================= GIẾNG TRỜI (lỗ sàn SHAFT x 5 500 → 6 300, y 3 020 → 3 820): gờ 260, khe thoáng, kính dán, rào lam 1 650 =================
{ const [a0, a1, b0, b1] = SHAFT, w = 100, X = [a0 - w, a1 + w], Y = [b0 - w, 3916], B = F - 20, KH = F + 260, VH = F + 430;
  const mesh = new THREE.MeshStandardMaterial({ color: '#8a7a62', emissive: '#ffb866', emissiveIntensity: 0.75, transparent: true, opacity: 0.6, side: THREE.DoubleSide, roughness: 0.9, depthWrite: false });
  const lam = K.phy({ color: '#cfe0dc', roughness: 0.05, transparent: true, opacity: 0.26, depthWrite: false });
  K.item('Cửa lấy sáng giếng trời 1 000 × 1 000', () => {
    K.box(X[0], a0, Y[0], Y[1], B, KH, mPlant); K.box(a1, X[1], Y[0], 3818, B, KH, mPlant); K.box(a0, a1, Y[0], b0, B, KH, mPlant); K.box(a0, a1, b1, Y[1], B, KH, mPlant);
    // tôn úp mép gờ (flashing), nhỏ giọt ra ngoài
    K.box(X[0] - 6, X[1] + 2, Y[0] - 6, Y[0], KH - 60, KH + 4, M.black); K.box(X[0] - 6, X[0], Y[0], Y[1], KH - 60, KH + 4, M.black); K.box(X[0], a0 + 6, Y[0], Y[1], KH, KH + 4, M.black); K.box(a1 - 6, X[1] - 4, Y[0], 3818, KH, KH + 4, M.black); K.box(a0, a1, Y[0], b0 + 6, KH, KH + 4, M.black); K.box(a0, a1, b1 - 6, Y[1], KH, KH + 4, M.black);
    // khung thép + khe thoáng có lưới côn trùng, lá chớp nghiêng
    const x0 = a0 - 60, x1 = a1 + 60, y0 = b0 - 60, y1 = b1 + 60; for (const x of [x0, x1 - 40]) for (const y of [y0, y1 - 40]) K.box(x, x + 40, y, y + 40, KH, VH + (y - y0) * 0.05, M.black);
    for (const y of [y0 + 18, y1 - 20]) K.box(x0 + 40, x1 - 40, y, y + 2, KH, VH, mesh, N0); for (const x of [x0 + 18, x1 - 20]) K.box(x, x + 2, y0 + 40, y1 - 40, KH, VH, mesh, N0);
    for (let i = 0; i < 3; i++) { const z = KH + 34 + i * 48; for (const y of [y0 - 4, y1 - 26]) K.box(x0 + 40, x1 - 40, y, y + 30, z, z + 5, M.black); for (const x of [x0 - 4, x1 - 26]) K.box(x, x + 30, y0 + 40, y1 - 40, z, z + 5, M.black); }
    // khung mái dốc 5 % về phía sân, kính dán an toàn
    const sl = (p, q, u, v, t0, t1, m) => K.ext('x', [[p, VH + (p - y0) * 0.05 + t0], [q, VH + (q - y0) * 0.05 + t0], [q, VH + (q - y0) * 0.05 + t1], [p, VH + (p - y0) * 0.05 + t1]], u, v, m);
    for (const x of [x0 - 10, a0 + 380, x1 - 40]) sl(y0 - 10, y1 + 10, x, x + (x === a0 + 380 ? 40 : 50), 0, 45, M.black); sl(y0 - 10, y0 + 40, x0 + 40, x1 - 40, 0, 45, M.black); sl(y1 - 40, y1 + 10, x0 + 40, x1 - 40, 0, 45, M.black);
    sl(y0 - 40, y1 + 20, x0 - 25, x1 + 25, 45, 66, lam);
    K.box(X[0], X[1], Y[0] - 5, Y[0] - 1, KH - 72, KH - 62, M.led, N0); K.box(X[1] + 1, X[1] + 5, Y[0], 3815, KH - 72, KH - 62, M.led, N0);
    for (const [p, q, u, v] of [[a0 + 2, a1 - 2, b0 + 2, b0 + 10], [a0 + 2, a1 - 2, b1 - 10, b1 - 2], [a0 + 2, a0 + 10, b0 + 10, b1 - 10], [a1 - 10, a1 - 2, b0 + 10, b1 - 10]]) K.box(p, q, u, v, KH - 26, KH - 14, M.led, N0);
    { const z0 = Z + 40, z1 = F + 1650, gx0 = X[0] - 34, gx1 = X[1] + 8, gy = Y[0] - 36, P = (x, y) => K.box(x, x + 26, y, y + 26, z0, z1, M.walnut);
    const nx = 9, ny = 9; for (let i = 0; i <= nx; i++) P(gx0 + (gx1 - gx0) * i / nx, gy); for (let i = 1; i <= ny; i++) { P(gx0, gy + 985 * i / ny); if (i < ny) P(gx1, gy + 900 * i / (ny - 1)); }
    for (const [u, v] of [[z0 + 20, z0 + 50], [z1 - 60, z1 - 20]]) { K.box(gx0 + 26, gx1, gy + 26, gy + 32, u, v, M.black); K.box(gx0 + 26, gx0 + 32, gy + 32, 3900, u, v, M.black); K.box(gx1 - 6, gx1, gy + 32, 3815, u, v, M.black); }
    for (const [x, y] of [[gx0, gy], [gx1, gy], [gx0, 3860], [gx1, 3780]]) K.box(x - 12, x + 38, y - 12, y + 38, Z, z0, M.black); K.box(gx1 + 26, gx1 + 40, 3330, 3370, F + 1000, F + 1110, M.black); } });   // khoá cửa bảo trì
}
// ================= SÂN SAU
K.item('Bồn rau hộp 900 × 500 × 600', () => { hop(12300, 13200, 240, 740, 600, L.lac('chi')); K.box(12990, 13150, 739, 743, F + 420, F + 580, MUT, N0); });
K.item('Rau, gia vị', () => { const o = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = 12470 + i * 140, y = 350 + j * 140; if (j === 2) bush(o, x, y, F + 540, 62, 100, 24, { len: 90, asp: 0.75, l: [0.34, 0.5], hue: [0.2, 0.26] }); else if (j === 1) bush(o, x, y, F + 540, 65, 190, 28, { len: 60, asp: 0.6 }); else tuft(o, x, y, F + 545, 330, 16, { w: 11, spread: 0.3 }); } K.inst(leafG(), M.leaf, o); });
K.item('Lam che 4 dàn nóng', () => { const x0 = 11300, x1 = 13200, y0 = 3240, z1 = F + 1720; for (const x of [x0, x1 - 40]) for (const y of [y0 + 30, 3820]) K.box(x, x + 40, y, y + 40, Z, z1 - 40, M.black); for (const z of [F + 110, z1 - 80]) { K.box(x0, x1, y0 + 30, y0 + 70, z, z + 40, M.black); }
  const n = 24; for (let i = 0; i <= n; i++) { const x = x0 + 12 + (x1 - x0 - 24) * i / n; K.box(x - 12, x + 12, y0 - 15, y0 + 28, F + 90, z1 - 40, mOlive); } for (let i = 0; i < 7; i++) for (const x of [x0 - 12, x1]) K.box(x, x + 12, y0 + 75 + i * 80, y0 + 110 + i * 80, F + 90, z1 - 40, mOlive); for (let i = 0; i < 7; i++) K.box(x0 - 12, x1 + 12, y0 + i * 95, y0 + 40 + i * 95, z1 - 40, z1 - 15, mOlive);
  const w = K.std({ color: '#d5d8d8', roughness: 0.6 }), mRing = K.std({ color: '#5a5953', roughness: 0.6 }); for (const z of [F + 130, F + 890]) { for (const y of [3490, 3750]) K.box(11345, 13155, y, y + 40, z - 40, z, M.black); for (const x of [11390, 12320]) { L.round(x, x + 800, 3480, 3790, z, z + 640, 12, w); const c = K.cyl(x + 300, 3478, 0, 8, 235, M.black, { seg: 36 }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x + 300, 3477, z + 320])); for (const q of [90, 160, 225]) { const t = add(new THREE.TorusGeometry(q * S, 4 * S, 3, 18), mRing); t.position.copy(V3([x + 300, 3471, z + 320])); } } } });

const cloth = (x0, x1, y, drop, mat) => { const g = new THREE.PlaneGeometry((x1 - x0) * S, drop * S, 24, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / S, v = 0.5 - p.getY(i) / S / drop; p.setZ(i, (Math.sin(u / 38) * 14 + Math.sin(u / 95) * 12) * v * S); } g.computeVertexNormals(); const m = add(g, mat); m.position.copy(V3([(x0 + x1) / 2, y, F + 1935 - drop / 2])); K.uv(m); };

K.item('Dây phơi inox 3 sợi × 1 950', () => { K.box(11174, 11190, 2080, 2620, F + 1925, F + 1965, M.black); K.box(13120, 13160, 2330, 2370, Z, F + 1930, M.black); K.box(13120, 13160, 2080, 2620, F + 1930, F + 1970, M.black); K.box(13070, 13210, 2280, 2420, Z, Z + 10, M.black); for (const y of [2110, 2350, 2590]) K.bar([11190, y, F + 1945], [13120, y, F + 1945], 5, 5, MAT.inox); });

K.item('Khăn phơi', () => { const lin = c => K.std({ color: c, roughness: 0.95, side: THREE.DoubleSide }); cloth(11420, 11860, 2110, 620, lin('#eef0ed')); cloth(11920, 12220, 2110, 430, lin('#c8281e')); cloth(12280, 12560, 2110, 380, lin('#1d4f9f')); });
L.relief('x', 11174, 1, 1840, F + 1740, [['v', 0, 0, 620, 620, 'xanh', 0, 14], ['o', 160, 120, 190, 'trang', 14, 26], ['b', -420, -380, 420, -380, 22, 'den', 0, 20]], 'Hình tường sân sau');
K.item('Vòi nước, chậu rửa sân sau', () => { K.box(11176, 11600, 1420, 1920, F + 560, F + 600, mPlant); for (const [a, b, c, d] of [[11176, 11600, 1420, 1450], [11176, 11600, 1890, 1920], [11176, 11206, 1450, 1890], [11570, 11600, 1450, 1890]]) K.box(a, b, c, d, F + 600, F + 800, mPlant); K.box(11206, 11570, 1450, 1890, F + 600, F + 604, mPlant, N0); K.cyl(11390, 1670, F + 604, F + 608, 26, M.black, { seg: 16 }); for (const y of [1480, 1840]) K.box(11200, 11540, y, y + 30, Z, F + 560, M.black); K.tube([[11176, 1670, F + 1010], [11290, 1670, F + 1010], [11310, 1670, F + 990], [11310, 1670, F + 950]], 11, M.brass, { seg: 14 }); K.box(11174, 11182, 1640, 1700, F + 980, F + 1040, M.brass); });
// ================= ĐÈN
one('3 đèn đĩa dưới giàn', () => { for (const [x, y, z, r, c] of [[3780, 2260, 1980, 130, 'den'], [3920, 1384, 2120, 85, 'vang'], [4980, 2608, 2100, 95, 'trang']]) L.pendant(x, y, F + z, F + 2442, { kind: 'dia', r, col: c }); });
K.rec('st', 'pendant', { x: 3780, y: 2260, txt: '3 cầu nhựa opal đội đĩa Ø300 – 455 dưới giàn, 3 × 6 W 2 700 K, IP65, có dây giữ chống gió' });
K.E.dl('st', 4, 6720, 900, 'surf'); K.E.dl('st', 4, 6720, 2200, 'surf'); cur = G[3];
one('Đèn tường đĩa Ø240', () => { L.sconce('x', 7915, -1, [1330], F + 2050, { r: 120, col: 'den' }); L.sconce('x', 11174, 1, 1330, F + 2050, { r: 120, col: 'do' }); }); for (const [x, y] of [[7850, 1330], [11240, 1330]]) K.rec('st', 'wall', { x, y, txt: 'đĩa + cầu sữa IP65, 6 W 2 700 K' });
K.on('den', () => K.item('Trụ ống sữa trong bồn IP67', () => { for (const [x, y] of [[1990, 560], [2480, 3040], [4150, 3420]]) { L.cap(x, y, F + 400, F + 640, 20, L.chrome, 20); L.cap(x, y, F + 640, F + 860, 24, L.opal, 24); L.cap(x, y, F + 860, F + 872, 27, DEN, 24); } }));
for (const [x, y] of [[1990, 560], [2480, 3040], [4150, 3420]]) K.rec('st', 'floor', { x, y, txt: 'trụ ống sữa trong bồn 4 W 2 700 K, IP67' });
K.on('den', () => K.item('LED hắt chân bồn', () => { K.box(3130, 5120, 3345, 3351, Z + 38, Z + 46, M.led, N0); K.box(1930, 3910, 588, 594, Z + 38, Z + 46, M.led, N0); })); K.rec('st', 'strip', { x: 4400, y: 3350, txt: 'LED dây IP67 24 V 2 700 K dưới bồn và quanh giếng trời ≈ 8 m' });
{ const g = (o, ...a) => K.glow(...a, { st: 4, ...o }); g({ k: 0.3, type: 'pool' }, 'z', Z, 1, 2700, 4900, 1200, 3300); g({ k: 0.4, type: 'pool' }, 'z', F + 742, 1, 3230, 4330, 1710, 2810); g({ k: 0.35, type: 'pool' }, 'z', Z, 1, 1800, 4100, 450, 950); g({ from: 'bottom', k: 0.24 }, 'y', 3920, -1, 1150, 6250, 400, 1165); g({ from: 'bottom', k: 0.24 }, 'y', 100, 1, 1150, 6250, 400, 1165); for (const y of [1330, 3480]) g({ type: 'pool', k: 0.4 }, 'x', 7911, -1, y - 430, Math.min(3900, y + 430), 1300, 2900); g({ type: 'pool', k: 0.4 }, 'x', 11174, 1, 900, 1760, 1300, 2900); g({ k: 0.4, type: 'pool' }, 'z', F + 560, 1, 5480, 6320, 3040, 3800); g({ from: 'bottom', k: 0.24 }, 'y', 3920, -1, 11250, 13750, 200, 1165); }
K.light(3780, 2150, F + 1950, { i: 2.2, d: 6.5 }); K.light(6700, 2250, F + 2500, { i: 1.5, d: 5 }); K.light(2250, 2850, F + 1000, { i: 1.4, d: 4.5 }); K.light(12250, 1500, F + 2150, { i: 1.3, d: 5 });
K.E.el('st', 4, 'x', 7915, -1, 1300, 400, 'ip'); K.E.el('st', 4, 'x', 5840, 1, 480, 600, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2010, 1300, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2900, 2300, 'hv'); cur = G[3]; LAYER = 'tum4';
K.item('Phễu thu nước inox 150 × 150', () => { for (const [x, y] of [[1200, 330], [1200, 2690], [13650, 330], [13650, 3000]]) { K.box(x - 75, x + 75, y - 75, y + 75, Z - 4, Z + 3, MAT.inox, N0); for (let i = 0; i < 5; i++) K.box(x - 55, x + 55, y - 54 + i * 24, y - 44 + i * 24, Z + 3, Z + 4, M.black, N0); } });
for (const [a, b, c, d] of [[1780, 4060, 290, 590], [2940, 5310, 3350, 3725], [1850, 2570, 2945, 3665], [5380, 6420, 2890, 3880], [12380, 13120, 290, 690], [11300, 13200, 3230, 3900], [11190, 11580, 1440, 1900]]) L.contact(4, a, b, c, d, 0.42, 14);
L.done();
STY.rooms._b().pack([['Bàn tròn Ø1 100, 4 ghế ống', ['Bàn tròn', '4 ghế', 'Đồ bày']], ['Góc trà: sofa, bàn vuông – tròn, đôn', ['Sofa', 'Bàn trà', 'Đôn', 'Ấm trà', 'Chậu cây', 'Phù điêu góc']], ['Bồn cây, lam đứng, giàn thép', ['3 bồn', 'Tấm bước', 'Lam đứng', 'Khung cửa tum', 'Giàn thép']], ['Sân sau: bồn rau, lam dàn nóng, chậu rửa', ['Bồn rau', 'Lam che', 'Dây phơi', 'Vòi nước', 'Hình tường', 'Phễu']], ['Đèn sân thượng', ['3 đèn', 'Đèn tường', 'Trụ ống', 'LED hắt']]]);
K.view(4, 'Vườn trước, ba cánh buồm', 1480, 1250, [6500, 2300, 1400]);
K.view(4, 'Góc trà dưới mái', 5050, 1050, [7600, 2450, 1050]);
K.view(4, 'Sân sau', 13640, 1500, [11500, 1950, 1080]);
K.spec({ title: 'Hồ sơ · Sân thượng trước và sau', style: 'Giàn lưới thép đen treo ba cánh buồm vuông đỏ, tam giác vàng, tròn xanh; bồn cây hộp trắng, ghế ống bốn màu quanh bàn tròn.',
  palette: [['P1 trắng', '#f3f3ef', 'tường bên, tường tum'], ['P3 xám', '#c6cacb', 'tường góc trà, đá sàn'], ['Đen', '#1e1e20', 'giàn thép, khung, mặt quầy'], ['Đỏ', '#c8281e', 'buồm vuông, cánh quầy, ghế, chỉ sàn'], ['Vàng', '#f2b812', 'buồm tam giác, đĩa phù điêu, đệm'], ['Xanh', '#1d4f9f', 'buồm tròn, đôn, chậu'], ['Trắng xám', '#e9eae6', 'bồn cây']],
  rows: [['Tường sân thượng (giữ nguyên)', 'Bốn phía xây cao <b>1 200</b>. Sơn ngoài trời P1, len đen 90.'], ['Chắn an toàn hai bên', 'Lam đứng nhôm hộp 60 × 40, khe ≤ 60, không thanh ngang phía trong, nhịp trắng – đen – màu. Đỉnh <b>1 800</b> sau bồn cây, <b>2 100</b> sau quầy và ở sân sau. Trong 600 từ lan can trước, sau không kê đồ.'], ['Sàn, thoát nước', 'Sân trước đá xám nhám R11 600 × 600, chỉ đỏ 20 dọc lối đi; vườn sỏi có tấm bước tròn, vuông, tam giác ngang mặt sàn; sân sau gạch 300. Dốc 1,5 % về 4 phễu, thêm lỗ tràn. Chống thấm 2 lớp lên chân tường 300, ngâm thử 48 giờ.'], ['Giàn và buồm', 'Giàn thép hộp 3 180 × 3 700, cao 2 440 – 2 540, 4 cột 68 × 68 tại x 3 000 và 5 270. Buồm lưới HDPE 95 % che nắng, căng khung nhôm: vuông 1 740 × 1 700, tam giác 1 890 × 2 330, tròn Ø1 760, lệch cao 60; tháo nhanh khi có bão. <b>Phải hỏi phép xây dựng và kỹ sư kiểm tra</b> neo, gió giật, chống sét.'], ['Cửa lấy sáng giếng trời', 'Giữ thiết kế gốc: lỗ 800 × 800, gờ cao 250, khe thoáng 170 có lưới, kính cường lực dán chịu người bước, dốc 5 %. Rào lam cố định cao <b>1 650</b> ba mặt, khe ≤ 95, cửa bảo trì có khoá.'], ['Bồn cây', 'Hộp xi măng sợi: 2 385 × 400 × 450, 2 470 × 475 × 450, vuông 900 × 500. Đất nhẹ, lõi XPS. Ước tính <b>≈ 300 – 350 kg/m² khi no nước</b>: kỹ sư kết cấu xác nhận.'], ['Cây', 'Sứ đại cao ≈ 2 500, lưỡi hổ, cỏ lá dài, hoa đỏ thấp, dây leo trục B. Tưới nhỏ giọt hẹn giờ.'], ['Bàn ăn', 'Bàn tròn Ø1 100 cao 740 đế vuông, 4 ghế công xôn inox 304 tựa tròn hoặc vuông; mép ghế cách rào giếng trời > 600.'], ['Quầy', '1 580 × 500 × 900 trên ống trượt, mặt compact đen, chậu 400 × 330, bếp nướng <b>điện</b>; không than, gas dưới mái.'], ['Góc trà dưới mái', 'Sofa ống 1 760 × 800 nệm thoát nước, bàn vuông – tròn, đôn Ø370, thảm PP 1 430 × 1 580. Phù điêu nhôm 2 200 × 1 500 trên tường xám. Lối cửa tum ≥ 900.'], ['Sân sau', 'Bồn rau 900 × 500 × 600; dây phơi 3 sợi; chậu 420 × 500 có vòi. Lam xám 1 900 × 660 × 1 700 cho 4 dàn nóng: hãng máy lạnh duyệt độ hở.'], ['Đèn', '3 cầu opal đội đĩa IP65, 3 trụ ống sữa IP67, 2 đèn tường đĩa IP65, 2 ốp nổi 12 W, LED 24 V IP67 ≈ 8 m. Ổ IP66, RCBO 30 mA.'], ['Bảo trì · chi phí', 'Tháo buồm, cất đèn và nệm khi có bão; vét phễu mỗi tháng; siết neo 6 tháng/lần; lưới thay sau 5 – 7 năm. Mức chi phí: trung bình – cao (ước tính).']],
  note: '<b>Giếng trời:</b> không đi lên kính, không đặt đồ; kỹ sư kiểm tra gờ, neo khung, gió hút. <b>Trẻ em:</b> ghế, đôn, bàn di chuyển được nên có thể bị kéo sát lan can: cần người lớn trông, cất ghế khi không dùng. Lối cửa tum hai phía (y 275 → 1 175) luôn để trống. Tải trọng là ước tính, kỹ sư kết cấu tính lại.', replaces: ['Ban công · sân thượng'] });
},
};
return Z; })() }
