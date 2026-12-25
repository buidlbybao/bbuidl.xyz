{
'01': () => STY.lib.run(() => {
// ================= 01 · KHU XE Ô LIU (x 0 → 5 300) =================
// Tường, trần, sàn, cửa tủ đều ô liu. Chân tường gạch men đứng 1 300; ba đĩa sơn bóng trên tường B; hàng ô gối trên cửa chính. Vật đối: xe tay ga màu hồng chín.
// Giữ công năng: 3 xe chéo 75° trục B (x 1 060 → 3 420); trước tủ điện x 3 700 và ổ sạc x 4 600 trống; tủ giày 350, ghế, móc áo mưa trục A.
cur = G[1]; LAYER = 'xe1';
const L = STY.lib, T = L.H.oliu, M = K.M, F = K.F(1), C = K.CL(1), nc = { cast: false }, YA = 100, YB = 3920, H1 = 1300, HD = 2180, CLh = C - F, P = L.pt(T.m), Lq = L.lq(T.m), Ld = L.lq(T.d), Ll = L.lq(T.l), Mm = L.mt(T.m), Md = L.mt(T.d), Ml = L.mt(T.l), glow = '#ffe0a0', LC = '#fff0d4', DY = 1935;
const ball = L.ball, dark = L.dark;
const rb = (x0, x1, y0, y1, z0, z1, r, mat) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return m; };
const tb = (pts, r, mat, seg = 8) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(p)), false, 'catmullrom', 0.4), seg, r * S, 6), mat);
const til = L.tiles({ w: 75, h: 300, nx: 16, ny: 4, tones: [T.m, T.m, '#5a5d36', '#76784d', '#51542f'], grout: '#33361e' });
K.wipe(1, 4400, 5300, 100, 470, ['khach1']); K.relight('gara', 1, 0, 5300, 0, 4020);
// ---- SÀN bàn cờ nhám hai sắc ô liu
K.floor(1, 360, 5300, 100, 3920, L.check('#74764f', '#5c5f39', 300, { grout: '#42452a', r: 0.85 })); K.floor(1, 0, 240, 100, 3920, L.check('#5c5f39', '#5c5f39', 300, { grout: '#42452a', r: 0.85 })); K.floor(1, 240, 360, 100, 3920, dark, 1);
K.on('san', () => K.item('Rãnh thu nước + nắp khe', () => { for (const x of [240, 354]) K.box(x, x + 6, YA, YB, F, F + 5, Md, nc); for (let y = YA + 8; y < YB - 8; y += 24) K.box(246, 354, y, y + 13, F + 1, F + 4.5, Ld, nc); }));
K.on('san', () => K.item('Thảm chùi chân hoa âm sàn, vạch ô xe', () => { K.ext('z', L.lobe(4760, DY, 500, 8, 0.12, 96), F + 3, F + 8, L.bc('#42452a'), [], nc); K.ext('z', L.lobe(4760, DY, 360, 8, 0.12, 96), F + 8, F + 9, L.bc('#62653d'), [], nc);
  for (const c of [900, 1700, 2500, 3300]) { const ux = Math.cos(75 * Math.PI / 180), uy = Math.sin(75 * Math.PI / 180), q = y => c + (y - 2840) * ux / uy; K.ext('z', [[q(1960) - 12, 1960], [q(1960) + 12, 1960], [q(3780) + 12, 3780], [q(3780) - 12, 3780]], F + 3, F + 4.5, L.mt(T.x), [], nc); } }));
// ---- TƯỜNG
const TOP = 3400 - F, runs = [
  ['y', YA, 1, 220, 1000, TOP], ['y', YA, 1, 1000, 2400, CLh], ['y', YA, 1, 2700, 5300, CLh], ['y', 200, 1, 2400, 2700, CLh], ['x', 2400, -1, 100, 200, CLh], ['x', 2700, 1, 100, 200, CLh],
  ['y', YB, -1, 220, 1000, TOP], ['y', YB, -1, 1000, 2400, CLh], ['y', YB, -1, 2700, 5300, CLh], ['y', 3820, -1, 2400, 2700, CLh], ['x', 2400, -1, 3820, 3920, CLh], ['x', 2700, 1, 3820, 3920, CLh],
  ['x', 220, 1, 100, 525, 2600], ['x', 220, 1, 3495, 3920, 2600], ['x', 5300, -1, 100, 450, CLh], ['x', 5300, -1, 3420, 3920, CLh]];
const isA = q => q[0] === 'y' ? q[1] <= 200 : q[3] <= 200, wa0 = wallA.length;
K.on('tuongngan', () => { for (const A of [true, false]) { const o = K.item(A ? 'Sơn, gạch men đứng trục A' : 'Sơn, gạch men đứng trục B', () => {
  for (const [f, c, d, a0, a1, ht] of runs.filter(q => isA(q) === A)) { K.skin(1, f, c, d, a0, a1, 100, H1, til, [], 8); K.skin(1, f, c, d, a0, a1, H1, ht, P, [], 4); }
  if (!A) K.skin(1, 'x', 5300, -1, 450, 3420, HD, CLh, P, [], 4); });
  if (A) { wallA.length = wa0; wallA.push(...o); } } });
K.item('Len và gờ ngực tròn', () => { for (const [f, c, d, a0, a1] of runs) { L.wbox(f, c, d, a0, a1, F, F + 100, 0, 13, Ld, nc); L.wround(f, c, d, a0, a1, F + H1 - 8, F + H1 + 46, -10, 30, 18, Lq, nc); } });
K.ceil(1, 1000, 5300, 100, 3920, 6, L.pt('#76784d'));
K.on('tran', () => K.item('Vành trần tròn mập', () => { for (const q of [0, 1]) K.tube(L.rrect(1300 + q * 260, 4900 - q * 260, 560 + q * 260, 3460 - q * 260, 700 - q * 200, 10).map(([x, y]) => [x, y, C - 6]), 34 - q * 10, q ? Mm : Lq, { seg: 150, closed: true, cast: false }); }));
// ba đĩa sơn bóng: mảng màu bóng trên nền mờ, đúng tim từng ô xe
K.item('Ba đĩa sơn nửa bóng nửa mờ trên tường B', () => { const N = 40, Z = F + 2130; for (const [a, c, r, u, v] of [[1330, YB, 330, Ld, Mm], [2030, YB, 330, Ll, L.mt(T.x)], [3060, YB, 300, Lq, Ld]]) { L.wall('y', [...L.arc(a, Z, r, 0.5, 0.5 + Math.PI, N)], c - 4, -1, 0, 22, u); L.wall('y', [...L.arc(a, Z, r, 0.5 + Math.PI, 0.5 + 2 * Math.PI, N)], c - 4, -1, 0, 14, v); } });
// hàng ô gối trên cửa chính
K.item('Hàng ô gối trên cửa chính', () => { K.box(5280, 5296, 100, 3920, F + HD + 70, C - 40, dark); L.pads('x', 5280, -1, 110, 3910, F + HD + 76, C - 60, 7, 2, L.vv('#666940'), Lq, { dep: 40, n: 8 }); K.round(5230, 5300, 100, 3920, F + HD + 14, F + HD + 74, 28, Ld); K.box(5246, 5262, 440, 3430, F + HD + 8, F + HD + 16, L.gl(glow, 1.4), nc); });
K.item('Nắp tủ điện 340 × 490, bản lề', () => { K.box(3530, 3870, 3880, 3916, F + 1255, F + 1880, Mm); L.pads('y', 3880, -1, 3540, 3860, F + 1265, F + 1870, 1, 1, Lq, Lq, { dep: 16, n: 8 }); L.knob('y', 3868, -1, 3825, F + 1440, 16, Ld); });
// ---- TRỤC A: ghế, đế nón, gương viên thuốc, tủ giày
K.contact(1, 3330, 4460, 110, 450, 0.5);
K.item('Ghế thay giày 1 180 × 350, giá dép', () => { for (const x of [3400, 4380]) K.cyl(x, 280, F + 3, F + 400, 74, Ld); K.round(3300, 4480, 112, 448, F + 372, F + 412, 18, Lq); for (let i = 0; i < 3; i++) L.puff(3497 + i * 393, 285, F + 462, 396, 350, 124, L.vv(T.l), { btn: Lq, dim: 0.3, nu: 28, nv: 10 }); for (const y of [170, 250, 330, 400]) K.tube([[3420, y, F + 160], [4360, y, F + 160]], 8, Lq, { seg: 2 }); });
const shoe = (x, y, mat, sole) => { for (const s of [0, 105]) { rb(x + s, x + s + 88, y, y + 255, F + 167, F + 187, 9, sole); rb(x + s + 5, x + s + 83, y + 130, y + 248, F + 183, F + 222, 17, mat); rb(x + s + 7, x + s + 81, y + 6, y + 150, F + 183, F + 246, 18, mat); } };
K.item('Giày dép', () => { shoe(3520, 150, L.mt(T.x), M.ceramicW); shoe(3800, 146, Md, dark); shoe(4080, 150, L.mt(T.l), M.ceramicW); });
const glassH = K.phy({ color: '#1b1d1d', roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }); K.add2 = (g, m) => add(g, m);
const helmet = (x, y, z, mat, a) => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  K.lathe(0, 0, 0, [[104, 0], [118, 30], [128, 80], [126, 125], [108, 172], [70, 205], [28, 219], [0, 221]], mat, 28).scale.set(1.14, 1, 1);
  K.lathe(0, 0, 0, [[106, 0], [121, 0], [123, 14], [110, 14]], M.black, 28).scale.set(1.14, 1, 1);
  const v = K.add2(new THREE.SphereGeometry(131 * S, 24, 12, Math.PI * 0.68, Math.PI * 0.64, 0.95, 0.75), glassH); v.scale.set(1.16, 1, 1.02); v.position.copy(V3([4, 0, 78]));
  g.position.copy(V3([x, y, z])); g.rotation.y = a; cur = p0; };
K.item('Kệ nón ba đế tròn, thanh móc', () => { K.round(3300, 4480, 104, 128, F + 1480, F + 1560, 11, Lq); for (let i = 0; i < 6; i++) L.knob('y', 126, 1, 3400 + i * 196, F + 1520, 25, Ll); for (const a of [3520, 3890, 4260]) { L.wdisc('y', 104, 1, a, F + 1950, 176, 0, 22, Ll, 44); L.wdisc('y', 126, 1, a, F + 1950, 150, 0, 4, Md, 40); K.round(a - 150, a + 150, 110, 396, F + 1756, F + 1782, 12, Lq); } });
K.item('Nón bảo hiểm', () => { const cc = (c, r = 0.25) => L.lq(c, r); helmet(3520, 262, F + 1782, cc(T.x), Math.PI / 2 + 0.2); helmet(3890, 262, F + 1782, cc(T.d), Math.PI / 2); helmet(4260, 262, F + 1782, cc(T.l), Math.PI / 2 - 0.2); });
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
  const rc = K.std({ color: '#999a5c', roughness: 0.7 }), p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  loft([[4, 660, 226, 34], [4, 900, 205, 36], [0, 1200, 178, 38], [0, 1420, 160, 40], [0, 1520, 138, 36], [0, 1575, 84, 32], [0, 1610, 52, 34]], rc, { p: 2, sub: 2, n: 32, rip: 13 });
  loft([[-6, 1570, 60, 30], [-12, 1620, 84, 34], [-14, 1670, 74, 30], [-10, 1712, 30, 16]], rc, { p: 2, n: 18, sub: 2 });
  for (const s of [-1, 1]) loft([[-6, 930, 38, 24], [-4, 1120, 44, 28], [0, 1380, 46, 34], [0, 1490, 40, 32], [0, 1545, 20, 16]], rc, { p: 2, y0: s * 158, n: 14, sub: 2 }).rotation.x = s * -0.045;
  K.box(47, 51, -5, 5, 700, 1540, K.std({ color: '#c4c394', roughness: 0.8 }));
  g.rotation.y = Math.PI / 2; g.position.copy(V3([2950, 178, F])); cur = p0;
});
K.item('Móc áo mưa, khay hứng nước, ống cắm ô', () => { K.round(2790, 3230, 104, 126, F + 1662, F + 1742, 11, Lq); for (const x of [2850, 2950, 3080, 3180]) L.knob('y', 126, 1, x, F + 1702, 25, Ll); K.round(2770, 3250, 112, 420, F + 3, F + 14, 5, Ld); L.drum(3160, 245, F + 14, 82, 460, Lq); K.cyl(3160, 245, F + 470, F + 476, 66, dark, nc); K.cyl(3160, 245, F + 300, F + 800, 14, L.mt(T.x), { r2: 32 }); K.tube([[3160, 245, F + 790], [3160, 245, F + 950], [3160, 267, F + 985], [3160, 292, F + 965], [3160, 294, F + 925]], 11, Ld, { seg: 14 }); });
K.contact(1, 4530, 5290, 110, 440, 0.5);
K.item('Tủ giày 790 × 346 × 1 100, cánh ô gối', () => { K.box(4520, 5270, 110, 400, F + 3, F + 70, dark); K.round(4500, 5290, 104, 420, F + 70, F + 1064, 14, Mm); L.pads('y', 420, 1, 4506, 5284, F + 76, F + 1056, 2, 3, Lq, L.vv(T.m), { dep: 24, n: 9, gap: 6 }); K.round(4490, 5294, 104, 452, F + 1064, F + 1100, 16, Ld); for (const s of [-1, 1]) for (const z of [560, 230, 880]) L.knob('y', 440, 1, 4895 + s * 44, F + z, 15, L.lq(T.x)); });
K.item('Gương viên thuốc 460 × 900 viền ống', () => { const p = L.rrect(4665, 5125, F + 1390, F + 2290, 228, 14); L.fit(L.wall('y', p, 104, 1, 10, 16, L.mir(T.l)), 'y', 4665, 5125, F + 1390, F + 2290); K.tube(p.map(([a, z]) => [a, 122, z]), 28, Lq, { seg: 90, closed: true }); });
K.item('Khay chìa khoá, bình', () => { const z = F + 1100; L.slab(L.lobe(4690, 285, 105, 6, 0.14, 48), z, z + 16, Ll); L.vase(5120, 260, z, 260, L.mt(T.x), 'gourd'); L.vase(4990, 290, z, 130, Lq, 'pod'); }); L.twigs(5120, 260, F + 1345, 420, Md, [0.17, 0.32, 0.4], { n: 6, sp: 0.4, sz: 44, per: 10 });
K.contact(1, 460, 860, 230, 630, 0.45); L.pot(660, 430, F + 3, 190, 480, Ld); L.twigs(660, 430, F + 430, 1500, L.mt('#5b5a30'), [0.18, 0.28, 0.42], { n: 11, sp: 0.2, sz: 60, per: 22 });
// ---- XE MÁY
const AN = 75 * Math.PI / 180, ux = Math.cos(AN), uy = Math.sin(AN), CX = [1300, 2100, 2900], CY = 2840;
const chrome = K.std({ color: '#c8c8c6', roughness: 0.22, metalness: 0.95 }), rub = K.std({ color: '#1c1c1c', roughness: 0.92 }), plast = K.std({ color: '#2a2a29', roughness: 0.75 }), alu = K.std({ color: '#8f9090', roughness: 0.4, metalness: 0.8 });
const lens = K.phy({ color: '#eef0ec', roughness: 0.08, clearcoat: 1 }), redL = K.phy({ color: '#7d1d18', roughness: 0.2, clearcoat: 0.8 }), plate = K.std({ color: '#eceae2', roughness: 0.6 });
const wheel = (x, R, tw, rim, spokes) => { const t = add(new THREE.TorusGeometry((R - tw) * S, tw * S, 7, 22), rub); t.position.copy(V3([x, 0, R]));
  const cy = (r, w, m, o) => { const c = add(new THREE.CylinderGeometry(r * S, r * S, w * S, 24, 1, !!o), m); c.rotation.x = Math.PI / 2; c.position.copy(V3([x, 0, R])); return c; };
  const r = R - tw * 1.75;
  if (!spokes) { cy(r, tw * 0.9, rim); cy(r * 0.62, tw * 1.15, rim); cy(r * 0.3, tw * 1.7, chrome); }
  else { const q = add(new THREE.TorusGeometry(r * S, 13 * S, 5, 22), rim); q.position.copy(V3([x, 0, R])); cy(34, 86, rim); const dk = cy(92, 6, chrome); dk.position.z = -38 * S;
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
  loft([[-400, 185, 30, 30], [-520, 188, 46, 46], [-760, 226, 50, 50], [-830, 240, 40, 40]], alu, { y0: -126, p: 2, n: 10 }); rb(-640, -330, 20, 105, 150, 300, 30, plast); stand();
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
const park = (name, cx, f) => { K.item(name, () => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g; f(); g.rotation.y = -AN; g.position.copy(V3([cx, CY, F + 3])); cur = p0; }); K.contact(1, cx - 760, cx + 760, CY - 130, CY + 130, 0.55, 7).rotation.z = -AN; };
const paint = (h, r = 0.25) => L.lq(h, r);
park('Xe tay ga cổ điển ô liu nhạt', CX[2], () => vespa(paint(T.l), L.mt(T.d)));
park('Xe tay ga hồng chín', CX[1], () => scoot(paint(T.c), K.std({ color: '#3a2a1c', roughness: 0.7 })));
park('Xe tay ga ô liu đậm', CX[0], () => scoot(paint(T.d), L.mt(T.l)));
// ---- ĐÈN
for (const [x, y] of [[1900, 1050], [3000, 1050], [1900, 2900], [3000, 2900], [3950, 720], [3950, 3260]]) L.dl('gara', 1, x, y, Ld, 50);
for (const x of [2300, 4100]) { L.dome(x, DY, C - 420, C - 6, 250, Lq, { glow: '#ffd890', gi: 1, stem: Ld }); K.rec('gara', 'pendant', { x, y: DY, txt: 'vòm sơn mài Ø500, đáy ≈ +2 850, 18 W 3 000 K, IP44' }); }
for (const [c, d] of [[104, 1], [3916, -1]]) { L.cap('y', c, d, 660, F + 2080, 90, Ll, { glow }); K.rec('gara', 'wall', { x: 660, y: c, txt: 'chỏm sơn bóng Ø180, 7 W 3 000 K, IP65' }); K.glow('y', c, d, 200, 1120, 1400, 2800, { type: 'pool', k: 0.42, color: glow }); }
K.rec('gara', 'strip', { x: 5250, y: DY, txt: 'LED dưới gờ cửa chính 3,0 m, IP44' }); K.rec('gara', 'strip', { x: 3890, y: 126, txt: 'LED dưới ghế, 1,0 m' });
K.on('den', () => K.item('LED dưới ghế', () => K.box(3380, 4400, 126, 134, F + 358, F + 366, L.gl(glow, 1.4), nc)));
K.glow('y', 112, 1, 3380, 4400, 110, 370, { k: 0.5, color: glow }); K.glow('y', 118, 1, 3300, 5290, 1340, 2700, { type: 'pool', k: 0.3, color: glow }); K.glow('x', 5236, -1, 120, 3900, 2260, 3100, { from: 'bottom', k: 0.25, color: glow }); K.glow('z', F + 10, 1, 4000, 5290, 500, 3400, { type: 'pool', k: 0.3, color: glow }); K.glow('y', 3910, -1, 900, 3420, 1350, 3000, { type: 'pool', k: 0.3, color: glow });
K.light(2300, 1500, C - 620, { i: 3.2, d: 7.5, color: LC }); K.light(4300, 1935, F + 2150, { i: 3, d: 5.5, color: LC }); K.light(4100, 900, F + 1450, { color: LC, i: 0.9, d: 3 }); K.light(700, 2000, F + 2300, { i: 1.8, d: 5, color: LC });

K.view(1, 'Từ cổng nhìn vào', 420, 1250, [5300, 1800, 1230]);
K.view(1, 'Góc thay giày', 3950, 2850, [4250, 100, 1180]);
K.view(1, 'Ba xe và tủ điện', 4900, 700, [1900, 3300, 900]);
K.spec({ title: 'Hồ sơ · Khu xe, cổng', style: 'Bước qua cổng là bước vào một màu ô liu: gạch men đứng, sơn mờ, đĩa sơn bóng; chiếc xe màu hồng chín là vật duy nhất khác màu.',
  palette: [['Ô liu', T.m, 'Tường, len, gương, tủ giày'], ['Ô liu đậm', T.d, 'Viền, chậu, xe trong'], ['Ô liu nhạt', T.l, 'Nệm ghế, núm, xe cổ điển'], ['Ô liu phấn', T.x, 'Bình, vạch ô xe'], ['Trần ô liu', '#76784d', 'Trần, viên gạch sáng'], ['Hồng chín (vật đối)', T.c, 'Duy nhất một chiếc xe']],
  rows: [['Sàn', 'Gạch porcelain nhám 300 × 300 × ≥ 10, R11, bàn cờ hai sắc ô liu, ron 3 epoxy. Dốc 1,5 % ra cổng.'],
    ['Thảm trước cửa', 'Thảm hoa 8 cánh Ø1 000 âm sàn, phẳng mặt gạch, gom cát, tháo giặt được.'],
    ['Rãnh thu nước', 'x 240 → 360, dài 3 820, nắp khe chịu tải xe máy, tháo được; có hố lắng cát.'],
    ['Tường', 'Gạch men 75 × 300 xếp đứng tới 1 300, 5 sắc trộn ngẫu nhiên, ron epoxy ô liu đậm; gờ tròn 54 trên đỉnh. Trên: sơn ngoại thất ô liu mờ. Ba đĩa MDF chống ẩm hoặc nhôm composite sơn bóng, bắt vít ẩn.'],
    ['Trần', 'Tấm chịu ẩm sơn ô liu sáng hơn tường một bậc; hai vành tròn mập bằng thạch cao đúc.'],
    ['Trên cửa chính', '7 × 2 ô gối bọc vải ngoài trời xen sơn bóng, dày 40; gờ tròn giấu LED. Không cản cánh cửa.'],
    ['Chỗ để 3 xe', 'Ô chéo 75°, bước 800, x ≈ 1 060 → 3 420. Lối giữa ≈ 1 450. Trước tủ điện (x 3 700) và ổ sạc xe (x 4 600) để trống ≈ 1 100.'],
    ['Tủ giày', '790 × 346 × 1 100, 6 cánh ô gối, khe thoáng giấu sau mép cánh và dưới đáy.'],
    ['Ghế, nón, gương', 'Ghế 1 180 × 350 cao ≈ 520, nệm giả da hoặc vải ngoài trời, giá dép 4 thanh. Ba đế nón sâu 290 ở +1 780; gương viên thuốc 460 × 900.'],
    ['Đèn', '2 vòm thả sát trần Ø500 18 W, 6 đèn âm trần 9 W 3 000 – 4 000 K, 2 chỏm tường IP65, LED dưới gờ cửa và ghế.'],
    ['Bảo trì, chi phí', 'Lau gạch men bằng nước xà phòng; sơn mờ dễ in vệt bánh xe nên gạch lên tới 1 300. Mức chi phí ước tính: trung bình.']],
  note: 'Sơn xe hoặc dán đổi màu xe phải làm lại đăng ký theo quy định; nếu không đổi, vật đối màu có thể là nón và áo mưa. Khoảng thông xe và vị trí tủ điện, ổ sạc giữ như bản gốc.',
  replaces: ['Khu xe, cổng'] });
})(),
'03': () => STY.lib.run(() => {
// ================= 03 · BẾP BƠ (x 10 970 → 13 818; hốc tủ lạnh x 10 020 → 10 970) =================
// Giữ thùng tủ, bồn, bếp từ, lò, tủ lạnh, khung cửa sau; thay mặt cánh, ốp, vòi, đèn, quạt. Dưới: sơn bóng phẳng, tay nắm khoét nửa tròn. Trên: cánh gối mờ. Chụp hút mùi bụng trống. Vật đối: đèn thả màu máu bò.
cur = G[1]; LAYER = 'bep';
const L = STY.lib, T = L.H.bo, M = K.M, F = K.F(1), CL = K.CL(1), nc = { cast: false }, PI = Math.PI, P = L.pt(T.m), Pl = L.pt(T.l), Lq = L.lq(T.m), Ld = L.lq(T.d), Ll = L.lq(T.l), Mm = L.mt(T.m, 0.55), Md = L.mt(T.d), Ml = L.mt(T.l, 0.6), Mx = L.mt(T.x), hole = L.mt('#8f6a24', 0.9), glow = '#ffe2a8', LC = '#fff1da';
const CT = F + 900, TK = F + 2400, PLZ = F + 100, GO = CT - 55, UZ = F + 1480, NZ0 = F + 1800, NZ1 = F + 2220, HZ = CT + 700, X0 = 10970, X1 = 13818, HT = CL - F;
const same = (a, b) => Math.abs(a - b) < 3, bbx = new THREE.Box3(), rmBox = (x0, x1, y0, y1, z0, z1) => { let n = 0; for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; bbx.setFromObject(o); const a = [bbx.min.x, bbx.max.x, Math.min(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), Math.max(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), bbx.min.y, bbx.max.y].map(v => v / S); if ([x0, x1, y0, y1, z0, z1].every((v, i) => same(v, a[i]))) { o.removeFromParent(); n++; } } if (n !== 1) console.error('r03 rmBox', x0, y0, z0, n); };
for (const o of [...G[1].children]) if (o.isMesh && o.userData.layer === 'bep' && [MAT.greige, MAT.walnutV].includes(o.material)) { bbx.setFromObject(o); if (bbx.min.x / S > 9990) o.removeFromParent(); }
// ---- 1. SÀN, TƯỜNG, TRẦN
const fl = L.terr('#e6c476', ['#f7e7b8', '#c4953a', '#a87b2a', '#fbf3da', '#eed08a'], { s: 900, n: 2, grout: '#c79f4c', size: 26, dens: 0.32, r: 0.45 });
K.floor(1, X0, X1, 100, 3920, fl); K.floor(1, 10020, X0, 1270, 3920, fl); K.on('san', () => K.box(13800, 13842, 275, 1310, F, F + 6, Ld, nc));
K.item('Tấm hậu hốc tủ lạnh', () => { K.box(10022, X0, 3914, 3919, F, 2188, L.dark, nc); K.box(10962, 10968, 3822, 3914, F, 2188, L.dark, nc); });
K.skin(1, 'y', 100, 1, 11270, 13720, 0, HT, P);
for (const [a, b] of [[X0, 11270], [13720, X1]]) K.skin(1, 'y', 200, 1, a, b, 0, HT, P);
K.skin(1, 'x', X0, -1, 100, 204, 0, HT, P); K.skin(1, 'x', 11270, 1, 104, 204, 0, HT, P); K.skin(1, 'x', 13720, -1, 104, 204, 0, HT, P);
K.skin(1, 'x', X1, -1, 204, 1995, 0, HT, P, [[275, 1995, 0, 2230]]);
for (const [f, c, d, a, b] of [['y', 3570, -1, 11380, 13468], ['y', 3230, -1, X0, 11380], ['x', 13468, -1, 1995, 3570], ['x', 11380, 1, 3230, 3570], ['y', 1995, -1, 13468, X1], ['x', X0, -1, 3230, 3920]]) { K.skin(1, f, c, d, a, b, 2410, HT, P, [], 3, 'tran'); K.on('tran', () => L.wbox(f, c, d, a, b, TK - 2, TK + 14, 0, 5, Ld, nc)); }
K.ceil(1, X0, X1, 100, 3920, 5, L.lq('#f6d794', 0.12));
K.on('tran', () => K.item('Gờ trần tròn', () => { const z = CL - 26; K.tube([[11290, 126, z], [12500, 126, z], [13700, 126, z]], 24, Lq, { seg: 2, cast: false }); K.tube([[11386, 3546, z], [12400, 3546, z], [13444, 3546, z]], 24, Lq, { seg: 2, cast: false }); K.tube([[13444, 3546, z], [13444, 2800, z], [13444, 2000, z]], 24, Lq, { seg: 2, cast: false }); }));
L.skirt(F + 3, [['y', 104, 1, 11270, 13720], ['y', 204, 1, X0, 11282], ['y', 204, 1, 13708, X1], ['x', 11274, 1, 104, 204], ['x', 13716, -1, 104, 204]], Lq);
// ---- 2. ỐP BẾP: gạch men vuông 100 bốn sắc bơ
const til = L.tiles({ w: 97, h: 97, nx: 12, ny: 12, tones: [T.m, T.l, '#ebc06c', '#f5d692'], grout: '#b98f3e', r: 0.1, bump: 2 });
{ const l = 'bep', t = 8; K.skin(1, 'y', 3900, -1, 11380, 13720, 900, 1480, til, [], t, l); K.skin(1, 'x', 13720, -1, 3820 - t, 3892, 900, 1480, til, [], t, l); K.skin(1, 'y', 3820, -1, 13712, 13790, 900, 1480, til, [], t, l); K.skin(1, 'x', 13798, -1, 1995, 3812, 900, 1480, til, [], t, l); K.skin(1, 'x', 13798, -1, 1995, 2970, 1480, 1600, til, [], t, l); }
// ---- 3. MẶT CÁNH: dưới phẳng bóng + nửa trăng khoét; trên gối mờ
const lowF = (f, c, d, a0, a1, z0, z1, m = Lq, pull = 0) => { a0 += 2; a1 -= 2; z0 += 2; z1 -= 2; L.wround(f, c, d, a0, a1, z0, z1, 0, 21, 7, m); if (pull) { const e = c + d * 21, a = pull === 'c' ? (a0 + a1) / 2 : pull > 0 ? a1 - 78 : a0 + 78, r = Math.min(62, (a1 - a0) * 0.32, (z1 - z0) * 0.44); L.wall(f, [...L.arc(a, z1 - 2, r, PI, 2 * PI, 22)], e, d, -3, 1.5, hole); K.on('bep', () => L.wall(f, [...L.arc(a, z1 - 2, r + 11, PI, 2 * PI, 22), ...L.arc(a, z1 - 2, r, 2 * PI, PI, 22)], e, d, 0, 9, Ld)); } };
const upF = (f, c, d, a0, a1, z0, z1, side = 0, m = Ml) => { L.wbox(f, c, d, a0 + 2, a1 - 2, z0 + 2, z1 - 2, 0, 6, m); L.pads(f, c + d * 4, d, a0 + 1, a1 - 1, z0 + 1, z1 - 1, 1, 1, m, m, { dep: 24, n: 10, e: 12, gap: 3 }); if (side) L.knob(f, c + d * 24, d, side > 0 ? a1 - 54 : a0 + 54, z0 + 66, 19, Ld); };
K.item('Tủ dưới bơ bóng, tay nắm nửa trăng', () => { L.wbox('y', 3250, -1, 11382, 11418, PLZ + 2, GO - 2, 0, 20, Lq); lowF('y', 3250, -1, 11420, 11970, PLZ, GO, Lq, 1); lowF('y', 3250, -1, 11970, 12520, PLZ, GO, Lq, -1); lowF('y', 3250, -1, 12520, 12970, PLZ, GO, Lq, 'c'); lowF('y', 3250, -1, 12970, 13230, PLZ, GO);
  lowF('x', 13250, -1, 1920, 2200, PLZ, GO, Lq, 'c'); lowF('x', 13250, -1, 2200, 2840, PLZ, F + 200); for (const [a, b] of [[PLZ, F + 360], [F + 360, F + 590], [F + 590, GO]]) lowF('x', 13250, -1, 2840, 3230, a, b, Lq, 'c'); K.box(11380, 13230, 3247, 3250, GO, CT - 20, hole, nc); K.box(13247, 13250, 1920, 3250, GO, CT - 20, hole, nc); });
K.item('Khối tủ thấp bo góc', () => { K.box(12800, 13818, 1340, 1890, F + 3, F + 60, Md); lowF('x', 12785, -1, 1310, 1920, F + 60, CT - 20, Lq); lowF('y', 1900, 1, 12765, 13230, F + 60, CT - 20, Lq); lowF('y', 1330, -1, 12765, 13300, F + 60, CT - 20, Lq, 1); lowF('y', 1330, -1, 13300, 13818, F + 60, CT - 20, Lq, -1); });
K.item('Tủ trên cánh gối mờ', () => { upF('y', 3590, -1, 11380, 11930, UZ, TK, 1); upF('y', 3590, -1, 11930, 12480, UZ, TK, -1); upF('y', 3590, -1, 12480, 12900, UZ, TK, -1); upF('y', 3590, -1, 12900, 13460, UZ, NZ0); upF('y', 3590, -1, 12900, 13460, NZ1, TK); L.wbox('y', 3590, -1, 13460, 13720, UZ, TK, 0, 20, Ml); K.box(13720, 13798, 3570, 3820, UZ, TK, Ml);
  upF('x', 13488, -1, 2970, 3270, UZ, TK, 1); upF('x', 13488, -1, 3270, 3570, UZ, TK, -1); K.box(13468, 13488, 1995, 2070, HZ, TK, Ml); K.box(13466, 13816, 1990, 1996, HZ, TK, Ml); K.box(13470, 13790, 2966, 2971, UZ, HZ, Ml); });
K.item('Chụp hút mùi bụng trống sơn bóng', () => { const a = 2072, b = 2966, x0 = 13492, p = [[x0, HZ], [x0 - 150, HZ], [x0 - 158, HZ + 12], [x0 - 158, HZ + 60]]; for (let i = 0; i <= 14; i++) { const t = i / 14 * PI / 2; p.push([x0 - 158 * Math.cos(t), HZ + 60 + (TK - HZ - 64) * Math.sin(t)]); } K.ext('y', p, a, b, Lq); K.box(x0 - 162, x0 - 120, a - 2, b + 2, HZ + 26, HZ + 46, Ld); });
K.item('Tủ cao, hốc tủ lạnh', () => { const m = Mm; K.box(10970, 11380, 3228, 3252, PLZ, TK, m); L.pads('y', 3230, -1, 10974, 11376, PLZ + 4, TK - 4, 1, 3, Lq, Lq, { dep: 26, n: 10, e: 10 }); for (const z of [F + 780, F + 1240, F + 1720]) L.knob('y', 3206, -1, 11330, z, 19, Ld); K.box(10970, 10990, 3230, 3820, F, PLZ, m); K.box(10966, 10970, 3230, 3820, F, TK, m); K.box(11272, 11380, 3821, 3919, PLZ, TK, m); K.box(11380, 11383, 3230, 3590, CT, TK, m); K.box(10000, 10020, 3210, 3920, F, 1975, m); upF('y', 3230, -1, 10020, 10495, F + 1880, 2190, 0, m); upF('y', 3230, -1, 10495, 10970, F + 1880, 2190, 0, m); });
// ---- 4. BỒN, VÒI, GIÁ
rmBox(11380, 13720, 3250, 3920, PLZ, GO); rmBox(11380, 13720, 3270, 3920, GO, CT - 20); K.wipe(1, 11900, 12040, 3600, 3870, ['bep'], 895, 1260);
K.item('Thùng tủ dưới trục B', () => { const m = MAT.greigeIn, b = CT - 221; for (const [a, c] of [[11380, 11469], [12471, 13720]]) { box(a, c, 3250, 3920, PLZ, GO, m); box(a, c, 3270, 3920, GO, CT - 20, m); } box(11469, 12471, 3250, 3920, PLZ, b, m); box(11469, 12471, 3250, 3329, b, GO, m); box(11469, 12471, 3270, 3329, GO, CT - 20, m); box(11469, 12471, 3781, 3920, b, CT - 20, m); });
K.item('Vòi mập sơn bơ', () => { const X = 11970, Y = 3835; K.cyl(X, Y, CT, CT + 12, 42, Ld); const p = [[X, Y, CT + 10], [X, Y, CT + 250]]; for (let i = 1; i <= 8; i++) { const a = PI * i / 8; p.push([X, Y - 105 + 105 * Math.cos(a), CT + 250 + 105 * Math.sin(a)]); } p.push([X, Y - 210, CT + 200]); K.tube(p, 20, Lq, { seg: 50 }); K.cyl(X, Y - 210, CT + 186, CT + 206, 24, Ld); K.cyl(X + 120, Y, CT, CT + 60, 24, Lq); L.ball(X + 120, Y, CT + 78, 30, Ld); });
K.item('Giá ráo + ngăn bồn', () => { for (let i = 0; i < 11; i++) { const x = 11500 + i * 27; K.bar([x, 3322, CT + 5], [x, 3788, CT + 5], 9, 9, MAT.inox); } for (const y of [3345, 3765]) K.box(11492, 11780, y - 9, y + 9, CT, CT + 11, MAT.inox); for (const x of [11720, 12220]) { K.cyl(x, 3555, CT - 207, CT - 203, 55, MAT.inox); K.cyl(x, 3555, CT - 203, CT - 201, 34, MAT.steel); } });
K.item('Kệ gờ dài, cốc, khăn', () => { K.round(11420, 12640, 3770, 3894, F + 1290, F + 1314, 12, Lq); const z = F + 1314; for (const [x, k, h, m] of [[11500, 'cup', 90, Mx], [11600, 'cup', 90, Ld], [11700, 'cup', 90, Ml], [11860, 'pod', 110, Ld], [12220, 'bot', 150, L.gls('#e6b84e', 0.75)], [12330, 'bot', 120, L.gls('#f2dc9e', 0.75)], [12480, 'pod', 100, Mx]]) L.vase(x, 3832, z, h, m, k); });
// ---- 5. BÀN THỜ ÔNG TÁO
K.wipe(1, 12960, 13400, 3690, 3890, ['bep'], 1825, 2070);
K.item('Bàn thờ ông Táo', () => { const x = 13180, z = NZ0 + 25, red = K.std({ color: '#a8263a', roughness: 0.55 }), g = K.std({ color: '#d9a441', roughness: 0.35, metalness: 0.4 }), W = M.ceramicW; K.box(12902, 13458, 3890, 3899, NZ0 + 2, NZ1 - 2, red, nc); L.wdisc('y', 3890, -1, x, NZ0 + 230, 165, 0, 5, g, 44); L.wdisc('y', 3890, -1, x, NZ0 + 230, 148, 5, 8, red, 44); K.round(x - 85, x + 85, 3850, 3878, z, z + 22, 6, Ld); K.round(x - 66, x + 66, 3860, 3872, z + 22, z + 235, 6, red); K.box(x - 46, x + 46, 3857, 3860, z + 50, z + 205, g, nc);
  K.lathe(x, 3770, z, [[0, 0], [38, 0], [40, 8], [58, 34], [62, 62], [56, 78], [62, 86], [56, 86], [50, 76], [0, 72]], W); for (const [d, h] of [[-9, 165], [0, 185], [9, 160]]) K.cyl(x + d, 3770, z + 70, z + h, 1.6, red, { seg: 6 }); for (const s of [-1, 1]) { L.vase(x + s * 170, 3790, z, 125, W, 'gourd'); K.lathe(x + s * 100, 3725, z, [[0, 0], [14, 0], [24, 26], [21, 26], [12, 6], [0, 5]], W, 20); for (let i = 0; i < 6; i++) L.ball(x + s * 170 + Math.cos(i * 2.4) * 20, 3790 + Math.sin(i * 2.4) * 16, z + 140 + (i % 3) * 13, 13, i % 2 ? g : red); } });
// ---- 6. QUẠT TRẦN Ø1 100: năm cánh hoa bơ, đèn chỏm
const QX = 12200, QY = 2150, QZ = CL - 280; K.wipe(1, 11600, 12800, 1550, 2750, ['bep'], 2650, 3300);
K.item('Quạt trần năm cánh hoa Ø1 100', () => { K.cyl(QX, QY, CL - 40, CL - 5, 76, Lq); K.cyl(QX, QY, QZ + 60, CL - 36, 13, Lq); K.lathe(QX, QY, QZ - 30, [[0, 0], [104, 0], [120, 18], [120, 60], [96, 92], [20, 104], [0, 104]], Lq, 40); for (let i = 0; i < 5; i++) { const g = L.place(QX, QY, QZ + 18, i * PI * 0.4 + 0.3, () => { const m = L.slab([...L.arc(430, 0, 118, -PI / 2, PI / 2, 16), [250, 92], [110, 34], [110, -34], [250, -92]], 0, 11, i % 2 ? Ll : Lq); m.rotation.x = 0.16; }); } });
// ---- 7. TRỤC A: quầy đứng, hai kệ dài, đĩa gốm treo
const LX0 = 11750, LX1 = 13250, AC = 12500;
K.item('Quầy đứng ăn sáng 1 500 × 220', () => { const z = F + 1060, p = [[LX0, 104], [LX1, 104], ...L.arc(LX1 - 110, 214, 110, 0, PI / 2, 8), ...L.arc(LX0 + 110, 214, 110, PI / 2, PI, 8)]; L.slab(p, z, z + 40, MAT.stone); L.wround('y', 104, 1, LX0 + 40, LX1 - 40, z - 130, z - 4, -6, 60, 26, Lq); });
K.item('Hai kệ dài mép tròn, gốm bơ', () => { for (const z of [F + 1500, F + 1860]) { K.round(LX0, LX1, 90, 250, z - 34, z, 16, Lq); K.box(LX0 + 40, LX1 - 40, 112, 122, z - 40, z - 34, L.gl(glow, 1.4), nc); }
  const a = F + 1500, b = F + 1860, y = 178; [[11850, 'cup', 90, Mx], [11955, 'cup', 90, Mm], [12060, 'cup', 90, Ld], [12230, 'pod', 170, Ml], [12420, 'gourd', 230, Ld], [12600, 'bot', 200, Mx], [12760, 'pod', 130, Mm], [12960, 'cup', 110, Ml], [13090, 'cup', 110, Ld]].forEach(([x, k, h, m]) => L.vase(x, y, a, h, m, k)); [[11900, 'gourd', 280, Mm], [12080, 'bot', 210, L.gls('#e6b84e', 0.75)], [12220, 'bot', 260, L.gls('#f2dc9e', 0.75)], [12420, 'pod', 170, Ld], [12880, 'pod', 240, Mx], [13080, 'gourd', 200, Mm]].forEach(([x, k, h, m]) => L.vase(x, y, b, h, m, k)); for (let i = 0; i < 6; i++) K.lathe(12640, y, b + i * 12, [[0, 0], [50, 0], [84, 12], [82, 15], [48, 4], [0, 4]], i % 2 ? Mx : Mm, 30); });
K.item('Đĩa gốm treo tường', () => { for (const [x, h, r, m] of []) { if (h > 2300 && x > 12060 && x < 12940) continue; L.wdisc('y', 104, 1, x, F + h, r, 0, 12, m, 40); L.wdisc('y', 104, 1, x, F + h, r * 0.6, 12, 15, Mm, 32); } for (const [x, h, r, m] of [[11520, 1980, 150, Ld], [11470, 1610, 110, Ml], [11590, 2310, 100, Lq], [13480, 1960, 150, Lq], [13530, 1600, 110, Ld], [13420, 2300, 100, Mx]]) { L.wdisc('y', 104, 1, x, F + h, r, 0, 14, m, 44); L.wdisc('y', 104, 1, x, F + h, r * 0.62, 14, 18, m === Lq ? Ll : Mm, 36); } });
K.item('Hai đôn cao 720 mặt bọt', () => { for (const x of [12180, 12800]) { const y = 330; K.lathe(x, y, F + 3, [[0, 0], [150, 0], [152, 14], [120, 40], [52, 140], [40, 320], [52, 520], [110, 620], [0, 624]], Lq, 36); L.puff(x, y, F + 680, 330, 330, 120, L.vv(T.l), { btn: Ld, dim: 0.3, p: 3.2, nu: 26, nv: 10 }); } });
for (const x of [12180, 12800]) K.contact(1, x - 140, x + 140, 190, 470, 0.35);
K.item('Điều hoà treo tường sơn bơ', () => { K.round(12060, 12940, 104, 312, F + 2310, F + 2600, 28, Ml); K.box(12100, 12900, 210, 300, F + 2306, F + 2312, L.dark, nc); });
// ---- 8. RÈM, ĐỒ MẶT BẾP
K.item('Rèm xếp lớp vải bơ, hộp tròn', () => { const z = F + 2236; K.round(13730, 13816, 262, 1990, z, z + 96, 40, Lq); const f = L.fb(T.l), rom = (a, b, d) => { const n = Math.round(d / 95); for (let i = 0; i < n; i++) K.box(13784 - i % 2 * 5, 13794, a, b, z - (i + 1) * d / n, z - i * d / n + 4, f, nc); K.round(13776, 13800, a, b, z - d - 22, z - d, 10, Ld, nc); }; rom(1330, 1972, 430); rom(300, 1300, 110); });
K.item('Đồ trên mặt bếp', () => { const jar = (x, y, r, h, m, l) => { L.drum(x, y, CT, r, h, m); K.cyl(x, y, CT + h, CT + h + 16, r * 0.9, l); L.ball(x, y, CT + h + 26, 14, l); }; jar(13610, 3730, 62, 170, Lq, Ld); jar(13475, 3780, 52, 130, Mx, Ld); jar(13495, 3655, 42, 90, Ld, Lq); for (const [x, y, r, m] of [[12960, 3822, 150, Ld], [13040, 3790, 105, Ml]]) { const g = K.ext('y', L.lobe(0, r, r, 6, 0.12, 48), -9, 9, m); g.rotation.x = -0.16; g.position.copy(V3([x, y, CT + 2])); }
  K.lathe(13690, 3300, CT, [[0, 0], [52, 0], [58, 150], [50, 150], [46, 16], [0, 14]], Mx); for (const [dx, dy, h] of [[-20, 12, 300], [14, -18, 320], [22, 20, 285]]) { K.bar([13690 + dx * 0.6, 3300 + dy * 0.6, CT + 20], [13690 + dx * 1.7, 3300 + dy * 1.7, CT + h - 50], 10, 10, Ld); L.ball(13690 + dx * 1.9, 3300 + dy * 1.9, CT + h - 25, 27, Ld, [0.45, 1, 1.4]); }
  K.lathe(12990, 1560, CT, [[0, 0], [56, 0], [60, 40], [150, 92], [164, 110], [150, 108], [60, 60], [0, 50]], Lq, 40); for (const [dx, dy, dz] of [[-55, 20, 112], [40, 50, 112], [35, -45, 112], [-35, -50, 112], [0, 5, 160]]) L.ball(12990 + dx, 1560 + dy, CT + dz, 40, L.mt('#efc83f', 0.5), [1.2, 0.95, 0.95]); L.pot(13690, 1700, CT, 80, 150, Lq); L.pot(13700, 1460, CT, 64, 116, Mx); });
K.plant(13690, 1700, CT + 125, { h: 230, r: 120, kind: 'fine', n: 60, hue: [0.16, 0.2], l: [0.4, 0.56] }); K.plant(13700, 1460, CT + 96, { h: 170, r: 100, kind: 'fine', n: 46, hue: [0.15, 0.19], l: [0.42, 0.6] });
K.contact(1, 12790, 13800, 1340, 1900, 0.4); K.item('Đáy máy hút mùi', () => { for (const [a, b] of [[2110, 2505], [2535, 2930]]) K.box(13520, 13770, a, b, HZ - 4, HZ, MAT.inox, nc); });
// ---- 9. ĐÈN
K.relight('bep', 1, X0, X1, 100, 3920);
{ const dls = [[11650, 700], [12550, 700], [13350, 700]], sps = [[11800, 2870], [12880, 2560], [12900, 2950]], g = L.gl(glow, 1.5);
  K.on('den', () => { K.item('Đèn âm trần viền bơ', () => { for (const [x, y] of [...dls, ...sps]) { K.cyl(x, y, CL - 12, CL - 4, 54, Ld, nc); K.cyl(x, y, CL - 14, CL - 10, 38, M.lamp, nc); } }); K.item('Đèn quạt', () => { K.lathe(QX, QY, QZ - 110, [[0, 0], [44, 6], [78, 28], [96, 80]], L.gl(glow, 1), 36, nc); });
    K.item('LED dưới tủ', () => { K.box(11395, 13705, 3860, 3872, UZ - 9, UZ - 1, g, nc); K.box(13760, 13772, 2985, 3570, UZ - 9, UZ - 1, g, nc); K.box(12915, 13445, 3600, 3612, NZ1 - 8, NZ1, g, nc); for (const y of [2250, 2790]) K.cyl(13440, y, HZ - 3, HZ, 26, M.lamp, nc); }); });
  L.dome(13060, 1610, F + 1700, CL - 5, 190, L.lq(T.c), { h: 170, glow: '#ffc69a', gi: 1.1 });
  K.glow('y', 3892, -1, 11390, 13710, 900, 1475, { k: 0.2, color: glow }); K.glow('x', 13790, -1, 2080, 3810, 900, 1475, { k: 0.18, color: glow }); K.glow('y', 112, 1, LX0, LX1, 1110, 1465, { k: 0.28, color: glow }); K.glow('y', 112, 1, LX0, LX1, 1505, 1825, { k: 0.28, color: glow }); K.glow('y', 3885, -1, 12910, 13450, 1800, 2210, { k: 0.45 });
  K.light(QX, QY, QZ - 230, { i: 2.1, d: 6, color: LC }); K.light(12250, 3300, F + 1270, { i: 0.4, d: 2.4, color: LC }); K.light(13060, 1610, F + 1600, { i: 0.5, d: 2.4, color: '#ffd9ae' }); K.light(11600, 1300, F + 2050, { i: 1.4, d: 4.6, color: LC });
  K.KIT = [...dls.map(p => ['dl', ...p]), ['pendant', 13060, 1610], ['fan', QX, QY], ...sps.map(p => ['spot', ...p]), ['led', 0, 0], ['led2', 0, 0]]; tally('bep', 'den', K.KIT.length); K.rec('bep', 'strip', { txt: 'dưới hai kệ dài trục A, 2,8 m' }); }

K.view(1, 'Từ thang vào bếp', 10800, 800, [12900, 2800, 1230]);
K.view(1, 'Bồn rửa, gạch bơ', 11900, 1500, [12350, 3900, 1200]);
K.view(1, 'Quầy đứng, gốm bơ', 12420, 2750, [12500, 100, 1300]);
K.spec({ title: 'Hồ sơ · Bếp tầng 1', style: 'Cả gian bếp là một khối bơ: cánh dưới bóng, cánh trên mềm như gối, gạch men vuông nắng vàng; một chiếc đèn thả màu máu bò giữ nhịp.',
  palette: [['Bơ', T.m, 'Tường, tủ dưới, gờ, vòi'], ['Bơ sáng', T.l, 'Tủ trên, rèm, đệm đôn'], ['Bơ đậm', T.d, 'Núm, viền, gốm'], ['Kem bơ', T.x, 'Gốm sáng'], ['Terrazzo bơ', '#e6c476', 'Sàn hạt lớn'], ['Máu bò (vật đối)', T.c, 'Duy nhất đèn thả']],
  rows: [['Sàn', 'Terrazzo bơ hạt lớn 20–50, khổ 900 × 900, bóng mờ R10, ron 2 cùng màu.'],
    ['Tường, trần', 'Sơn bơ lau chùi được trên mọi tường; trần sơn bóng cùng màu sáng hơn một bậc; gờ trần tròn Ø48. Trên tủ đóng hộp thạch cao từ cao 2 400.'],
    ['Ốp bếp', 'Gạch men thủ công 100 × 100 bốn sắc bơ, ron epoxy vàng đậm, cao 580. Mua dư 12 %.'],
    ['Tủ dưới', 'MDF chống ẩm sơn PU bóng, cạnh bo 7, tay nắm khoét nửa trăng Ø124 có vành. Mặt đá terrazzo bơ dày 20, cao 900.'],
    ['Tủ trên, tủ cao', 'Đáy 1 480, đỉnh 2 400; cánh MDF phay phồng 24 sơn mờ, núm cầu. Tủ cao 410 × 590 ba cánh gối bóng. Hộc ông Táo 560 × 420 hậu đỏ vòng vàng.'],
    ['Chụp hút mùi', 'Mặt cong bụng trống 894 rộng, nhô 158, thép sơn tĩnh điện, che máy âm 900; đáy cao 1 600, cách mặt bếp 700.'],
    ['Thiết bị (giữ nguyên)', 'Bếp từ đôi 730 × 430 · lò 60 · máy rửa bát 45 · tủ lạnh R ≤ 840 · bồn 2 hố 1 000 × 450. Vòi thân Ø40 sơn bơ.'],
    ['Khối tủ thấp', '1 053 × 610 × 900, đúng vị trí cũ.'],
    ['Trục A', 'Quầy đứng 1 500 × 220 mặt cao 1 100; hai kệ dài sâu 146 ở +1 500 và +1 860; đĩa gốm treo; 2 đôn Ø330 cao ≈ 740. Lối đi hẹp nhất cạnh khối tủ thấp ≈ 1 000.'],
    ['Quạt, đèn', 'Quạt 5 cánh Ø1 100 có đèn 18 W tâm (12 200, 2 150); 3 đèn âm trần 9 W, 3 đèn rọi 7 W, LED dưới tủ, LED kệ, đèn thả Ø380 màu máu bò đáy 1 700. 3 000 – 3 500 K, CRI ≥ 90.'],
    ['Bảo trì, chi phí', 'Mặt bóng lau khăn ẩm rồi khăn khô; ron sau bếp lau ngay khi nấu. Mức chi phí ước tính: trung bình – cao.']],
  note: 'Vàng bơ dễ ngả xanh dưới đèn 4 000 K: dùng đèn 3 000 – 3 500 K và duyệt mẫu ngay tại bếp. Kệ, quầy bắt tắc kê thép vào tường gạch. Rèm cách bếp từ ≈ 160: dùng vải chống cháy, kéo lên khi nấu.',
  replaces: ['Bếp · vật liệu, thiết bị, đèn'] });
})(),
'04': () => STY.lib.run(() => {
// ================= 04 · CẦU THANG TỬ ĐINH HƯƠNG KHÓI, TẦNG 1 → TUM (x 8 120 → 10 970) =================
// Tường trục B chuyển sắc liền 13 m: đậm dưới chân, phấn trên đỉnh; bong bóng sơn bóng nổi lên theo tường, bong bóng thuỷ tinh thả xuống giữa lòng thang, đúng một quả màu cam (vật đối).
// Lòng thang trống: x 9 080 → 10 010, y 1 275 → 2 960. Chùm đèn nằm trong x 9 300 → 9 790, y 1 640 → 2 640, đáy ≈ +2 750.
const L = STY.lib, T4 = L.H.lilac, M4 = K.M, nc4 = { cast: false }, Gs = st => G[Math.min(st, 3)], PI = Math.PI, glow = '#ffd9bd', LC = '#fff0ea';
const HUE = { 1: '#a08fb2', 2: '#b1a2c1', 3: '#c1b4cf', 4: '#d2c8dd' }, stone4 = L.lq('#5b4d6d'), dark4 = L.dark, Lq = L.lq(T4.m), Ld = L.lq(T4.d), Ll = L.lq(T4.l), Lx = L.lq(T4.x), CEI = L.pt('#cbbfd7');
const OMB = K.std({ map: (() => { const c = K.cvs(8, 1024), g = c.getContext('2d'), q = g.createLinearGradient(0, 1024, 0, 0); q.addColorStop(0, '#6a5a7d'); q.addColorStop(0.3, '#8b7a9e'); q.addColorStop(0.62, '#b3a4c2'); q.addColorStop(1, '#e2dae9'); g.fillStyle = q; g.fillRect(0, 0, 8, 1024); const t = K.tx(c, 3000, 14400); t.wrapT = THREE.ClampToEdgeWrapping; return t; })(), roughness: 0.9 });
const FL4 = st => { const z0 = LV[st], R = (LV[st + 1] - z0) / 21; return { z0, R, zc1: z0 + 8 * R, zc2: z0 + 13 * R, soff: TS * Math.hypot(R, T) / T }; }, ZC4 = 13560, RL4 = { 1: 'thang1', 2: 'hl2', 3: 'hl3', 4: 'tum' };
// ---- 1. DỌN
K.wipe(1, 8100, 10015, 2000, 3930, ['tugam']);
const forget = (r, t, f) => { for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === r && o.t === t && f(o)) { LREC.splice(i, 1); RC[r].den--; } } };
for (const st of [1, 2, 3]) { K.wipe(st, 8120, 10970, 500, 800, ['den'], 3150, 3300); K.wipe(st, 9400, 9600, 2100, 3500, ['den'], 3200, 3500); forget(RL4[st], 'dl', o => o.x > 8120 && o.x < 10970); }
K.wipe(4, 8120, 10970, 500, 800, ['den'], 3100, 3300); forget('tum', 'surf', o => o.x > 8120 && o.x < 10970);
for (const st of [2, 3]) { K.wipe(st, 8100, 8300, 3380, 3560, ['den'], 1500, 4000); forget(RL4[st], 'wall', o => o.f === 'x' && o.c === 8120); }
// ---- 2. TƯỜNG (gồm tường bao trục A, B của buồng thang tum)
cur = G[3]; LAYER = 'tuongbao'; wallMesh.push(box(8119, 10970, 3920, 4020, LV[4], 13600, MAT.wall)); { const w = box(8119, 10970, 0, 100, LV[4], 13600, MAT.wall); wallMesh.push(w); wallA.push(w); }
const Q4 = { 1: [], 2: [], 3: [], 4: [] }, S4 = { 1: [], 2: [], 3: [], 4: [] }; let s4 = 1; const sk4 = (...a) => Q4[s4].push(() => K.box(...a, nc4)), pw = st => L.pt(HUE[st]);
for (const st of [1, 2, 3, 4]) { s4 = st; cur = Gs(st); const za = st === 1 ? K.F(1) : LV[st], zb = st === 4 ? ZC4 : LV[st + 1], xr = st === 1 || st === 4 ? 10970 : 10870;
  if (st === 1) { sk4(8120, 10000, 3916, 3920, za, zb, OMB); sk4(10000, xr, 3916, 3920, FL4(1).zc2 - 60, zb, OMB); sk4(10000, xr, 3916, 3920, za, FL4(1).zc2 - 60, dark4); } else sk4(8120, xr, 3916, 3920, za, zb, OMB); }
for (const st of [2, 3, 4]) { s4 = st; sk4(st === 4 ? 8119 : 8120, 8122, 1270, 3916, st === 2 ? 3240 : LV[st], st === 4 ? ZC4 : LV[st + 1], OMB); if (st < 4) sk4(10868, 10870, 1270, 3916, LV[st] - 120, LV[st + 1] - 120, OMB); }
cur = G[3]; sk4(10870, 10970, 3914, 3916, 10430, 10550, OMB); sk4(10862, 10970, 1270, 3916, 10430, 10450, stone4); sk4(10968, 10970, 1270, 3916, 10450, ZC4, OMB);
{ const { zc2, R } = FL4(1); Q4[1].push(() => K.ext('x', [[3916, zc2], [3020, zc2], [1270, zc2 + 7 * R], [1270, 3630], [3916, 3630]], 10868, 10870, OMB, [], nc4)); }
for (const st of [1, 2, 3, 4]) { s4 = st; cur = Gs(st); const H = (st === 4 ? ZC4 : K.CL(st)) - K.F(st), p = pw(st);
  K.skin(st, 'y', 100, 1, 8120, 10970, 0, H, p, [], 2);
  if (st < 4) { S4[st].push([st, 'x', 8120, 1, 100, 200, 0, H, p, [], 2]); S4[st].push([st, 'x', 10970, -1, 100, 200, 0, H, p, [], 2]); }
  if (st === 2 || st === 3) { S4[st].push([st, 'x', 10970, -1, 200, 1270, 0, H, p, [[226, 1125, 0, 2180]], 2]); S4[st].push([st, 'y', 1270, -1, 10870, 10970, 0, H, p, [], 2]); S4[st].push([st, 'y', 1270, -1, 8020, 8120, 0, H, p, [], 2]); }
  if (st === 4) { S4[st].push([4, 'x', 8119, 1, 100, 1270, 0, H, p, [[275, 1175, 0, 2180]], 2]); S4[st].push([4, 'x', 10970, -1, 100, 1270, 0, H, p, [[275, 1175, 0, 2180]], 2]); }
  if (st > 1) { sk4(9020, 10070, 1270, 1274, LV[st] - 570, LV[st] + 23, Ll); sk4(8122, 9020, 1270, 1274, LV[st] - 570, LV[st] - 60, Ll); sk4(10070, 10868, 1270, 1274, LV[st] - 570, LV[st] - 60, Ll); } }
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.on('tuongthang', () => K.item('Sơn chuyển sắc lòng thang', () => Q4[st].forEach(f => f()))); K.on('tuongngan', () => K.item('Sơn tử đinh hương hành lang', () => S4[st].forEach(a => K.skin(...a)))); }
{ cur = G[1]; const { z0, R, zc1, soff } = FL4(1); K.on('tuongthang', () => K.ext('x', [[yS + soff * T / R, z0], [yL, z0 + 7 * R - soff], [yL, zc1 - TS], [3820, zc1 - TS], [3820, z0]], 8015, 8020, L.pt(T4.m), [], nc4)); }   // mặt trước gầm thang nhìn từ phòng khách
// ---- BONG BÓNG SƠN BÓNG nổi trên tường trục B
{ const B = []; let i = 0; for (let z = 300; z < 13000; i++) { const k = z / 13000, r = (285 - 85 * k) * K.R(0.35, 1); B.push([8500 + K.R(0, 1) * 1950, z, r]); z += K.R(140, 300) * (0.75 + 0.35 * k); }
  const ok = []; for (const b of B.sort((p, q) => q[2] - p[2])) if (!ok.some(o => Math.hypot(o[0] - b[0], o[1] - b[1]) < o[2] + b[2] + 26)) ok.push(b); const MS = [Ld, Lq, L.lq('#ab9bbb'), Ll, Lx];
  for (const st of [1, 2, 3, 4]) { cur = Gs(st); const lo = st === 1 ? -100 : LV[st], hi = st === 4 ? 14000 : LV[st + 1]; K.on('tuongthang', () => K.item('Bong bóng sơn bóng nổi tường', () => { ok.filter(b => b[1] >= lo && b[1] < hi && !(st === 1 && b[0] > 9850 && b[1] < 2400)).forEach(([x, z, r], j) => { const c = MS[Math.max(0, Math.min(4, Math.floor(z / 13000 * 4 + (j % 3) * 0.8)))]; const m = L.ball(x, 3914, z, r, c, [1, Math.min(0.3, 62 / r), 1]); }); })); } }
// ---- 3. SÀN, LEN, NỬA TƯỜNG BÓNG, BỤNG THANG
for (const st of [1, 2, 3, 4]) { cur = Gs(st); const F = K.F(st); K.floor(st, 8120, 10970, 100, st === 1 ? 3920 : 1270, M4.floorT1);
  const w = L.lq(new THREE.Color(HUE[st]).multiplyScalar(0.86).getHexString().replace(/^/, '#'), 0.2);
  K.on('san', () => L.skirt(F + 3, [['y', 102, 1, 8120, 10970], ...(st > 1 ? [['x', 10968, -1, st === 4 ? 1175 : 1125, 1268]] : []), ...(st === 4 ? [['x', 8121, 1, 1175, 1270]] : [])], w));
  K.item('Nửa tường sơn bóng, gờ tròn hành lang', () => { L.wbox('y', 102, 1, 8122, 10968, F + 150, F + 1000, 0, 5, w, nc4); L.wround('y', 102, 1, 8122, 10968, F + 984, F + 1034, -10, 28, 17, w, nc4); }); }
for (const st of [1, 2, 3]) { cur = G[st]; const { z0, R, zc1, zc2, soff } = FL4(st);
  K.on('thang', () => K.item('Len sơn bóng theo bậc', () => { const run = (zb, put) => { for (let k = 1; k <= 7; k++) { const z = zb + k * R + 20; put((k - 1) * T - 30, k * T - 25, z, z + 60); put(k * T - 85, k * T - 25, z + 60, z + R + 60); } };
    if (st > 1) { run(z0, (a, b, c, d) => K.box(8122, 8130, 1270 + Math.max(0, a), 1270 + b, c, d, stone4, nc4)); K.box(8122, 8130, 2990, 3916, zc1 + 20, zc1 + 80, stone4, nc4); }
    run(zc2, (a, b, c, d) => K.box(10860, 10868, 3020 - b, 3020 - a, c, d, stone4, nc4)); K.box(10860, 10868, 3050, 3916, zc2 + 20, zc2 + 80, stone4, nc4);
    for (let k = 1; k <= 4; k++) { const z = zc1 + k * R + 20, a = 9020 + (k - 1) * T; K.box(a - 30, a + T - 25, 3908, 3916, z, z + 60, stone4, nc4); K.box(a + T - 85, a + T - 25, 3908, 3916, z + 60, z + R + 60, stone4, nc4); }
    K.box(8122, 8990, 3908, 3916, zc1 + 20, zc1 + 80, stone4, nc4); K.box(8935, 8995, 3908, 3916, zc1 + 80, zc1 + R + 80, stone4, nc4); K.box(9990, 10868, 3908, 3916, zc2 + 20, zc2 + 80, stone4, nc4); }));
  K.on('thang', () => K.item('Bụng thang sơn bóng', () => { const lo = zb => [[0, zb - soff], [1750, zb + 7 * R - soff]], y0 = 1270, p = (f, zb) => { const [[a, b], [c, d]] = lo(zb); return [[f(a), b], [f(c), d], [f(c), d - 4], [f(a), b - 4]]; };
    K.ext('x', p(s => y0 + s, z0), 8122, 9020, Ll, [], nc4); K.ext('x', p(s => 3020 - s, zc2), 10070, st === 1 ? 10970 : 10868, Ll, [], nc4); K.ext('y', [[9020, zc1 - soff], [10020, zc1 + 4 * R - soff], [10020, zc1 + 4 * R - soff - 4], [9020, zc1 - soff - 4]], 3020, 3916, Ll, [], nc4); K.box(8122, 9020, 3020, 3916, zc1 - 104, zc1 - 100, Ll, nc4); K.box(10020, 10868, 3020, 3916, zc2 - 104, zc2 - 100, Ll, nc4); })); }
// ---- 4. CHIẾU NGHỈ: chỏm sáng lớn, tranh cắt lớp
for (const st of [2, 3]) { cur = G[st]; const { zc1 } = FL4(st), z = zc1 + 1560; L.cap('x', 8122, 1, 3470, z, 150, Lq, { glow, gi: 0.9 }); K.rec(RL4[st], 'wall', { x: 8122, y: 3470, txt: 'chỏm sơn bóng Ø300 hắt vòng, 8 W 2 700 K' }); K.glow('x', 8128, 1, 2900, 3910, z - K.F(st) - 950, z - K.F(st) + 950, { type: 'pool', k: 0.5, st, color: glow }); }
[1, 2, 3].forEach((st, i) => { cur = G[st]; const { zc2 } = FL4(st); LAYER = 'noithat'; L.relief('x', 10868, -1, 3170, 3770, zc2 + 1080, zc2 + 1930, [Ld, L.mt(T4.m), L.mt(T4.l), L.mt(T4.x)].slice().reverse(), ['drop', 'orbit', 'twist'][i], { frame: Lq, t: 14 }); LAYER = 'tuongthang'; });
// ---- 5. TRẦN + ĐÈN HÀNH LANG
for (const st of [1, 2, 3]) { cur = G[st]; const C = K.CL(st), F = K.F(st), r = RL4[st];
  K.on('tran', () => K.item('Trần hành lang mép tròn, khe hắt trục A', () => { K.box(8120, 10970, 240, 1274, C - 60, C - 1, CEI, nc4); K.box(8120, 10970, 102, 240, C - 3, C - 1, CEI, nc4); K.round(8122, 10968, 218, 262, C - 70, C - 18, 20, Ll, nc4); for (const x of [8750, 9550, 10350]) L.slab(L.lobe(x, 755, 240, 6, 0.14, 60), C - 74, C - 60, Lx, nc4); }));
  K.on('den', () => K.item('LED hắt, đèn hoa trần', () => { K.box(8150, 10940, 204, 214, C - 40, C - 28, L.gl(glow, 1.4), nc4); for (const x of [8750, 9550, 10350]) { L.ball(x, 755, C - 74, 74, L.gl('#ffe2cc', 1), [1, 1, 0.55]); } }));
  K.glow('y', 102, 1, 8125, 10965, C - F - 1500, C - F, { k: 0.26, st, color: glow }); for (const x of [8750, 9550, 10350]) { K.rec(r, 'dl', { x, y: 755, txt: 'đèn trần hoa Ø480, bóng Ø150, 8 W 3 000 K' }); K.glow('z', C - 61, -1, x - 520, x + 520, 340, 1170, { type: 'pool', k: 0.45, color: glow }); } K.rec(r, 'strip', { x: 9545, y: 210, txt: 'khe trần hắt tường A, 2,8 m, 2 700 K' }); K.light(9545, 780, C - 800, { i: 2, d: 6.5, color: LC }); }
for (const st of [2, 3]) { cur = G[st]; const { zc1, zc2 } = FL4(st), F = K.F(st), s2 = x => x <= 9020 ? zc1 - 104 : x >= 10020 ? zc2 - 104 : zc1 - FL4(st).soff - 4 + (x - 9020) * FL4(st).R / T, g1 = L.gl(glow, 1.3);
  K.on('den', () => K.item('LED dưới chiếu nghỉ + vế 2', () => { K.box(8150, 9010, 3886, 3900, zc1 - 114, zc1 - 104, g1, nc4); K.box(10030, 10840, 3886, 3900, zc2 - 114, zc2 - 104, g1, nc4); K.bar([9040, 3893, s2(9040) - 5], [10000, 3893, s2(10000) - 5], 14, 10, g1); }));
  { const m = K.glow('y', 3916, -1, 8125, 10865, 0, 1700, { k: 0.34, st, color: glow }), xs = [8125, 9020, 9021, 10019, 10020, 10865], P = [], U = [], I = []; xs.forEach((x, i) => { for (const [dz, v] of [[0, 1], [-1700, 0]]) { const q = V3([x, 3907, s2(x) + dz]); P.push(q.x, q.y, q.z); U.push((x - 8125) / 2740, v); } if (i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i, 2 * i - 1, 2 * i + 1); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); m.geometry = g; m.position.set(0, 0, 0); m.scale.set(1, 1, 1); m.rotation.set(0, 0, 0); }
  K.rec(RL4[st], 'strip', { x: 9545, y: 3893, txt: 'dưới chiếu nghỉ và vế 2, quét tường chuyển sắc, 2,9 m, 2 700 K' }); }
// ---- 6. TUM: trần, giếng trời, lưới vòng tròn
cur = G[3];
K.on('tran', () => K.item('Trần tum + lòng giếng trời', () => { const [a, b, c, d] = [9270, 9870, 1470, 2820], m = K.std({ color: '#ddd0ea', roughness: 0.95, emissive: '#a890c4', emissiveIntensity: 0.16 }); K.ext('z', [[8121, 102], [10968, 102], [10968, 3916], [8121, 3916]], ZC4, ZC4 + 14, m, [[[a, c], [b, c], [b, d], [a, d]]], nc4); K.box(a, a + 4, c, d, ZC4, 13950, m, nc4); K.box(b - 4, b, c, d, ZC4, 13950, m, nc4); K.box(a, b, c, c + 4, ZC4, 13950, m, nc4); K.box(a, b, d - 4, d, ZC4, 13950, m, nc4); }));
K.on('tum4', () => { K.item('Mái kính giếng trời', () => { for (const q of [[9170, 9270, 1370, 2920], [9870, 9970, 1370, 2920], [9270, 9870, 1370, 1470], [9270, 9870, 2820, 2920]]) K.box(...q, 13950, 14150, M4.p3); for (const q of [[9160, 9210, 1360, 2930], [9930, 9980, 1360, 2930], [9210, 9930, 1360, 1410], [9210, 9930, 2880, 2930]]) K.box(...q, 14150, 14190, Ld); K.box(9210, 9930, 1410, 2880, 14166, 14178, M4.glassC, nc4); });
  K.item('Lưới vòng tròn 600 × 1 350', () => { const z = 13600, m = Lx, [a, b, c, d] = [9274, 9866, 1474, 2816]; for (const q of [[a, a + 16, c, d], [b - 16, b, c, d], [a, b, c, c + 16], [a, b, d - 16, d]]) K.box(...q, z - 26, z + 26, m); const ring = (x, y, r) => K.ext('z', L.circ(x, y, r, 36), z - 18, z + 18, m, [L.circ(x, y, r - 13, 36)], nc4); for (let j = 0; j < 5; j++) for (const s of [0, 1]) { ring(9428 + s * 284, 1624 + j * 260, 141); ring(9428 + s * 284, 1624 + j * 260, 74); } }); });
K.on('den', () => { K.item('LED hắt trần tum', () => K.box(8150, 10940, 3880, 3892, ZC4 - 12, ZC4 - 1, L.gl(glow, 1.4), nc4)); K.item('Đèn chỏm trần tum', () => { for (const x of [8900, 10200]) { K.cyl(x, 700, ZC4 - 14, ZC4 + 1, 130, Lx, nc4); L.ball(x, 700, ZC4 - 14, 84, L.gl('#ffe2cc', 1), [1, 1, 0.55]); } }); });
K.glow('y', 3916, -1, 8125, 10965, 13560 - K.F(4) - 2600, 13560 - K.F(4), { k: 0.24, st: 4, color: glow }); for (const x of [8900, 10200]) K.rec('tum', 'dl', { x, y: 700, txt: 'chỏm Ø260 IP54, 8 W 3 000 K' }); K.rec('tum', 'strip', { x: 9545, y: 3886, txt: 'quét tường từ trần tum, 2,8 m, 10 W/m 2 700 K' }); K.light(9545, 2100, 12900, { i: 1.9, d: 6.5, color: LC });
// ---- 7. CHÙM BONG BÓNG THUỶ TINH: 24 quả tím khói, 1 quả cam
{ const X = 9545, Y = 2140, zBar = 13440, N = 25, TI = Array.from({ length: N }, (_, i) => { const a = i * 2.05, k = i / (N - 1), q = 0.45 + 0.55 * ((i * 7) % 5) / 4; return { x: X + Math.cos(a) * 185 * q, y: Y + Math.sin(a) * 440 * q, z: 12900 - k * 10050, r: 62 + ((i * 5) % 4) * 17 + k * 14, c: i === 18 }; });
  const gA = L.gl('#d9b8f0', 0.42, '#b9a3cf'), gB = L.gl('#c9a0e6', 0.3, '#8f79a6'), gC = L.gl('#ff7a24', 0.75, '#f08a3c');
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? zBar : LV[g + 1]; K.on('den', () => K.item('Chùm 25 bong bóng thuỷ tinh', () => { TI.forEach((o, i) => { const zt = o.z + o.r * 1.12; if (o.z >= lo && o.z < hi) { L.ball(o.x, o.y, o.z, o.r, o.c ? gC : i % 3 ? gA : gB, [1, 1, 1.14]); K.cyl(o.x, o.y, zt - 6, zt + 34, 15, Ld, nc4); } if (zt < hi) K.box(o.x - 1.6, o.x + 1.6, o.y - 1.6, o.y + 1.6, Math.max(lo, zt + 30), hi, Ld, nc4); }); })); }
  cur = G[3]; K.on('den', () => K.item('Khung treo + tời điện', () => { for (const x of [9315, 9775]) K.box(x - 8, x + 8, 1640, 2640, zBar, zBar + 24, Ld); for (const y of [1700, 1900, 2140, 2380, 2580]) K.box(9315, 9775, y - 8, y + 8, zBar, zBar + 20, Ld); for (const x of [9315, 9775]) for (const y of [1700, 2580]) K.box(x - 2, x + 2, y - 2, y + 2, zBar + 24, 13575, Ld, nc4); K.box(8600, 9000, 900, 1200, ZC4 - 2, ZC4, L.pt('#d2c8dd'), nc4); }));
  K.rec('thang1', 'pendant', { x: X, y: Y, txt: '25 bong bóng thuỷ tinh Ø125 – 250, 25 × 3 W 2 700 K, dimmer, hạ bằng tời điện' }); }
// ---- 8. TỦ GẦM THANG, hốc tròn
cur = G[1]; LAYER = 'tugam';
{ const F = K.F(1), { z0, R, zc1, soff } = FL4(1), k = R / T, PZ = F + 90, cn1 = zc1 - TS - 34, topA = x => x <= xB ? cn1 : zc1 - soff - 34 + (x - xB) * k, topB = y => y >= yL ? cn1 : z0 - soff - 34 + (y - yS) * k;
  const pan = (a, b, z, top, br, zt) => { const xs = [a, ...[br].filter(v => v > a && v < b), b]; return [[a, z], [b, z], ...xs.reverse().map(v => [v, zt ?? top(v)])]; }, m = Lq, Y = 3220, NX = 9750, NZ = F + 1130, nr = 195, hc = L.circ(NX, NZ, nr, 44);
  K.item('Tủ gầm thang A · sơn bóng, hốc tròn', () => { K.box(8150, 10000, Y + 50, 3900, F, PZ, dark4); K.ext('y', pan(8150, 10000, PZ, x => topA(x) - 4, xB), Y + 21, 3560, dark4, [hc]); K.ext('y', pan(8150, 10000, PZ, x => topA(x) - 4, xB), 3560, 3900, dark4);
    K.ext('y', pan(9004, 9494, PZ + 3, x => topA(x) - 8, xB), Y, Y + 20, m); K.ext('y', pan(9500, 9998, PZ + 3, x => topA(x) - 8, 0), Y, Y + 20, m, [hc]); K.box(9490, 9504, Y + 12, Y + 21, PZ + 3, topA(9490) - 10, dark4); K.ext('y', L.circ(NX, NZ, nr + 2, 44), 3545, 3559, L.mt(T4.x)); K.tube(L.circ(NX, NZ, nr + 6, 40).map(([a, z]) => [a, Y - 2, z]), 18, Ld, { seg: 64, closed: true });
    L.patches([{ nu: 40, nv: 1, f: (u, v) => { const a = u * 2 * PI; return [NX + nr * Math.cos(a), Y + v * 325, NZ + nr * Math.sin(a), u * 1200, v * 325]; } }], L.mt(T4.l), nc4); K.box(NX - 130, NX + 130, Y + 30, 3545, NZ - 150, NZ - 134, Lx); L.vase(NX - 40, 3380, NZ - 134, 200, Ld, 'gourd'); L.vase(NX + 65, 3340, NZ - 134, 110, L.mt(T4.m), 'pod'); for (const [x, z] of [[9440, 560], [9554, 560]]) L.knob('y', Y, -1, x, F + z, 22, Ll); });
  K.glow('y', 3544, -1, 9570, 9930, 950, 1320, { type: 'pool', k: 0.8, color: glow });
  K.item('Tủ gầm thang B · sơn bóng', () => { const X = 9000, h1 = F + 470; K.box(8150, X - 50, 2070, 3200, F, PZ, dark4); K.ext('x', pan(2060, 3200, PZ, y => topB(y) - 4, yL), 8140, X - 21, dark4); K.box(8140, X, 2040, 2060, F, topB(2040) - 8, m); K.ext('x', pan(2062, 2626, PZ + 3, y => topB(y) - 8, yL), X - 20, X, m); K.box(X - 20, X, 2634, 3198, PZ + 3, h1 - 3, m); K.ext('x', pan(2634, 3198, h1 + 3, y => topB(y) - 8, yL), X - 20, X, m); for (const [y, z] of [[2560, 380], [2916, 400], [2700, 560]]) L.knob('x', X, 1, y, F + z, 22, Ll); });
  K.on('den', () => K.item('LED chân tủ', () => { K.box(9000, 10000, 3264, 3269, F + 70, F + 78, L.gl(glow, 1.4), nc4); K.box(8951, 8956, 2080, 3190, F + 70, F + 78, L.gl(glow, 1.4), nc4); })); K.glow('z', F + 3, 1, 8900, 9330, 1950, 3350, { type: 'pool', k: 0.3, color: glow }); K.glow('z', F + 3, 1, 9050, 10050, 3030, 3330, { type: 'pool', k: 0.3, color: glow }); K.rec('thang1', 'strip', { x: 9500, y: 3266, txt: 'LED chân tủ + hốc tròn, 2,5 m, 2 700 K, cảm biến' }); }
// ---- 9. TRANH, KỆ, GƯƠNG, CÂY
LAYER = 'noithat'; const mts = [L.mt('#5a4b6c'), L.mt(T4.d), L.mt(T4.m), L.mt(T4.l), L.mt(T4.x)];
const art = (st, x, w, h0, h1, k, lid, ms = mts) => { cur = Gs(st); const z = K.F(st); if (lid) K.item('Hộp che tủ điện, bản lề', () => K.box(x - w / 2 + 12, x + w / 2 - 12, 104, 132, z + h0 + 12, z + h1 - 12, Lq)); L.relief('y', lid ? 132 : 104, 1, x - w / 2, x + w / 2, z + h0, z + h1, ms, k, { t: 12, frame: Ld }); };
art(1, 9550, 900, 1190, 2090, 'orbit'); art(2, 9300, 540, 1230, 1970, 'drop', 1); art(2, 9960, 540, 1230, 1970, 'twist', 0, mts.slice().reverse()); art(3, 9300, 540, 1230, 1970, 'topo', 1, mts.slice().reverse());
cur = G[2]; K.item('Kệ treo ống tròn 1 140 × 165', () => { const z = K.F(2) + 860; K.round(9060, 10200, 90, 272, z - 90, z, 40, Lq); L.vase(10080, 188, z, 210, L.mt(T4.x), 'gourd'); L.books(9230, 186, z, [L.mt(T4.d), L.mt(T4.x), L.mt(T4.m)], { w: 210, d: 130 }); L.ball(9230, 186, z + 110, 32, Ld); L.vase(9940, 188, z, 120, Ld, 'pod'); });
cur = G[3]; K.item('Gương giọt nước viền ống', () => { const x = 9980, z = K.F(3) + 1620, p = L.blob(x, z, 270, 380, 0.7, 48, 0.9); L.fit(L.wall('y', p, 104, 1, 8, 14, L.mir(T4.l)), 'y', x - 320, x + 320, z - 430, z + 430); K.tube(p.map(([a, b]) => [a, 122, b]), 26, Ld, { seg: 90, closed: true }); });
cur = G[3]; K.item('Thanh móc 1 000, nón, khăn', () => { const F = K.F(4); K.round(9050, 10050, 104, 130, F + 1650, F + 1740, 12, Lq); for (let i = 0; i < 5; i++) L.knob('y', 128, 1, 9150 + i * 200, F + 1695, 27, Ld); const hat = add(new THREE.LatheGeometry([[0, 105], [70, 100], [86, 60], [92, 14], [150, 6], [205, 0], [205, -4], [90, 6]].map(([a, b]) => new THREE.Vector2(a * S, b * S)), 36), L.bc(T4.x)); hat.rotation.x = PI / 2 - 0.12; hat.position.copy(V3([9350, 150, F + 1620])); K.round(9660, 9840, 150, 180, F + 1130, F + 1712, 12, L.cor(T4.d)); });
cur = G[1]; K.contact(1, 9180, 9520, 1430, 1770, 0.45); L.pot(9350, 1600, K.F(1) + 3, 185, 420, Lq); L.twigs(9350, 1600, K.F(1) + 380, 1250, L.mt('#5e4f72'), [0.76, 0.3, 0.7], { n: 11, sp: 0.24, sz: 58, per: 20 });

K.view(2, 'Sảnh thang tầng 2', 10800, 420, [8900, 1900, 1480]);
K.view(1, 'Nhìn lên lòng thang', 9900, 1500, [9400, 2700, 4730]);
K.view(4, 'Đỉnh thang, giếng trời', 8450, 420, [9780, 3300, 1900]);
K.spec({ title: 'Hồ sơ · Cầu thang', style: 'Càng lên cao màu càng nhạt: tử đinh hương khói đậm ở tầng 1, phấn ở tum. Bong bóng sơn bóng nổi lên theo tường, bong bóng thuỷ tinh thả xuống, đúng một quả màu cam.',
  palette: [['Tím khói đậm', T4.d, 'Chân tường trục B, viền, len bậc'], ['Tử đinh hương khói', T4.m, 'Tủ gầm thang, tường tầng 1'], ['Tử đinh hương sáng', T4.l, 'Tường tầng 2, bụng thang'], ['Phấn tím', T4.x, 'Tầng 3, tum, hoa trần'], ['Terrazzo tím', '#a99bb8', 'Sàn sảnh, hành lang'], ['Cam quýt (vật đối)', T4.c, 'Duy nhất một bong bóng đèn']],
  rows: [['Sàn', 'Terrazzo tím xám 600 × 600 mờ R10. Bậc, chiếu nghỉ giữ Black Galaxy, tay vịn gỗ và song thép giữ nguyên.'],
    ['Tường chuyển sắc trục B', 'Sơn 10 – 12 sắc pha sẵn, lăn chồng mí khi còn ướt (hoặc in giấy dán tường không dệt khổ liền), từ #6a5a7d ở chân tới #e2dae9 ở đỉnh. Làm một lần giàn giáo.'],
    ['Bong bóng nổi tường', 'Khoảng 40 chỏm composite Ø90 – 520, nhô ≤ 62, sơn bóng 5 sắc, bắt vít ẩn; không đặt ở tầm tay vịn vế 2.'],
    ['Tường hành lang', 'Mỗi tầng nhạt hơn một bậc: ' + [1, 2, 3, 4].map(i => HUE[i]).join(', ') + '. Dưới 1 000 sơn bóng, trên mờ, gờ tròn 50 ngăn giữa.'],
    ['Trần, bụng thang', 'Hành lang trần phấn tím, mép tròn, khe hắt trục A, ba hoa thạch cao Ø480 mang đèn. Bụng thang sơn bóng.'],
    ['Giếng trời', 'Lỗ 600 × 1 350, gờ cao 200, kính dán an toàn. Lưới vòng tròn nhôm sơn, tháo được từ dưới. Thợ kính tính dốc và chống thấm.'],
    ['Chùm đèn', '25 bong bóng thuỷ tinh thổi Ø125 – 250 rải từ +12 900 xuống ≈ +2 850; khung treo 460 × 1 000 bắt dầm, cáp an toàn riêng, hạ bằng tời điện, nắp thăm 400 × 300.'],
    ['Tủ gầm thang', 'A 1 860 × 700, B 860 × 1 140: cánh phẳng sơn bóng cắt theo bụng thang, núm cầu, hốc tròn Ø390 có đèn.'],
    ['Tranh, kệ, gương', 'Tranh cắt lớp đơn sắc 4–5 lớp MDF. T2 kệ treo sâu 165, lối đi còn ≈ 1 000. Tranh che tủ điện T2, T3 mở bản lề 90°, có nhãn "Tủ điện".'],
    ['Đèn', 'Chùm 75 W dimmer; đèn hoa trần 8 W; LED 24 V 2 700 K dưới vế 2, khe trần, chân tủ; 2 chỏm chiếu nghỉ. Đèn rọi bậc giữ nguyên.'],
    ['Bảo trì, chi phí', 'Hạ chùm đèn lau 6 tháng/lần, kiểm cáp mỗi năm. Mức chi phí ước tính: sơn trung bình; chùm đèn, tời, giếng trời cao.']],
  note: 'Khung treo bắt vào dầm bê tông, kỹ sư kiểm tải (ước ≤ 70 kg). Tím khói rất nhạy ánh sáng: duyệt mẫu ở cả ban ngày và dưới đèn 3 000 K, tránh LED CRI thấp vì tường sẽ ngả xám.',
  replaces: ['Tủ gầm thang tầng 1'] });
})(),
'08': () => STY.lib.run(() => {
// ================= 08 · BAN CÔNG TẦNG 2 + 3, ĐẤT SAN HÔ (x 1 130 → 2 400, y 100 → 3 920) =================
// Sàn gạch thẻ, tường quanh cửa, chậu, ghế đều đất san hô; T2 một gối, T3 một bàn xanh băng (vật đối). Dải 600 sát lan can để trống, cánh cửa phía trục A thông.
LAYER = 'noithat';
const L = STY.lib, T8 = L.H.dat, M = K.M, nc = { cast: false }, PI = Math.PI, SOIL = K.std({ color: '#3b241c', roughness: 1 }), WALLC = L.pt(T8.m), Lq = L.lq(T8.m, 0.3), Ld = L.lq(T8.d, 0.3), Mm = L.mt(T8.m), Md = L.mt(T8.d), Ml = L.mt(T8.l), Mx = L.mt(T8.x), glow = '#ffc79c', LC = '#ffe6d2';
const outF = L.tiles({ w: 240, h: 80, nx: 6, ny: 18, tones: [T8.m, T8.l, '#ab5f48', '#c47a62'], grout: '#8a4532', stagger: 0.5, r: 0.8, joint: 5 }), ice = L.lq(T8.c, 0.3);
const box8 = (x0, x1, y0, y1, z, h, m, name) => { K.item(name, () => { const p = L.rrect(x0, x1, y0, y1, Math.min(150, (y1 - y0) / 2 - 4)), i = L.rrect(x0 + 34, x1 - 34, y0 + 34, y1 - 34, Math.min(120, (y1 - y0) / 2 - 38)); K.ext('z', L.rrect(x0 + 26, x1 - 26, y0 + 26, y1 - 26, 100), z, z + 30, L.dark); K.ext('z', p, z + 28, z + h - 20, m); K.ext('z', p, z + h - 20, z + h, m, [i]); K.tube(p.map(([a, b]) => [a, b, z + h - 16]), 20, m, { seg: 70, closed: true }); K.ext('z', i, z + h - 21, z + h - 16, SOIL, [], nc); }); return z + h - 18; };
for (const st of [2, 3]) { const F = K.F(st), T = F + 11, H = K.CL(st) - F, r = st === 2 ? 'bc2' : 'bc3', [d0, d1, dh] = st === 2 ? [634, 3334, 2180] : [755, 3265, 2430], pa = st === 2 ? [170, 500] : [170, 610], pb = st === 2 ? [3470, 3850] : [3410, 3850];
  cur = G[st]; K.wipe(st, 1000, 2400, 100, 3920, ['noithat']); K.relight(r, st, 1000, 2400, 100, 3920); K.wipe(st, 2300, 2420, 3380, 3620, ['dien']); RC[r].ip = 0; K.E.el(r, st, 'x', 2394, -1, st === 2 ? 3452 : 3392, 300, 'ip'); cur = G[st]; LAYER = 'noithat';
  K.on('san', () => { K.box(1200, 2400, 100, 3920, F + 8, T, outF, nc); K.item('Rãnh thu nước khe hẹp 70', () => { K.box(1130, 1200, 100, 3920, F + 8, F + 8.6, L.dark, nc); for (const x of [1130, 1147, 1164, 1181]) K.box(x, x + 9, 100, 3920, F + 8, T, Ld, nc); K.box(1194, 1200, 100, 3920, F + 8, T, Ld, nc); }); });
  K.skin(st, 'x', 2400, -1, 100, 3920, 11, H, WALLC, [[d0, d1, 0, dh]]);
  for (const [c, d] of [[100, 1], [3920, -1]]) K.skin(st, 'y', c, d, 1200, 2400, 11, H, WALLC);
  K.on('cua', () => K.item('Nẹp cửa đất san hô, nút tròn', () => L.casing('x', 2396, -1, d0, d1, T, F + dh, Mm, Lq, 60)));
  K.item('Cột ô gối gốm men, len', () => { for (const [a, b] of [pa, pb]) { L.pads('x', 2396, -1, a, Math.min(b, b), F + 160, F + 1760, 1, 4, Lq, Ml, { dep: 32, n: 9 }); } for (const [a, b] of [[104, d0 - 62], [d1 + 62, 3916]]) { L.wbox('x', 2396, -1, a, b, T, F + 110, 0, 14, Md, nc); L.wround('x', 2396, -1, a, b, F + 100, F + 134, -6, 24, 15, Mm, nc); } L.wround('x', 2396, -1, 104, 3916, F + H - 60, F + H - 4, -10, 44, 26, Mm, nc); });
  for (const y of [1000, 3020]) K.E.dl(r, st, 1450, y, 'ip'); cur = G[st]; LAYER = 'noithat';
  for (const [a, b] of [pa, pb]) { const y = (a + b) / 2; L.cap('x', 2394, -1, y, F + 2040, 92, Lq, { glow, gi: 0.9 }); K.rec(r, 'wall', { f: 'x', c: 2394, a: y, h: 2040, x: 2394, y, txt: 'chỏm gốm men hắt vòng, 6 W 2 700 K, IP65' }); K.glow('x', 2360, -1, Math.max(104, y - 430), Math.min(3916, y + 430), 1300, H - 10, { type: 'pool', k: 0.5, st, color: glow }); }
  const by = 330; K.contact(st, 1945, 2345, by - 190, by + 190, 0.5, 14); K.contact(st, 1710, 1950, 170, 410, 0.42, 14);
  L.pot(2140, by, T, 205, 460, st === 2 ? Lq : Md); K.plant(2140, by, T + 400, st === 2 ? { h: 1050, r: 330, kind: 'fan', n: 40, hue: [0.25, 0.32], l: [0.2, 0.36] } : { h: 900, r: 420, kind: 'spike', n: 44, hue: [0.22, 0.3], l: [0.25, 0.42] });
  L.pot(1830, 290, T, 125, 270, Ml); K.plant(1830, 290, T + 235, { h: 300, r: 170, kind: 'fine', n: 60, l: [0.28, 0.46] });
  { const y0 = st === 2 ? 3600 : 3560, y1 = 3895, ym = (y0 + y1) / 2; K.contact(st, 1720, 2350, y0, y1, 0.5, 14); const s = box8(1732, 2345, y0, y1, T, 420, st === 2 ? Md : Lq, `Bồn bo tròn 613 × ${y1 - y0} × 420`); K.plant(2130, ym, s, { h: st === 2 ? 760 : 620, r: 130, kind: 'spike', n: 30, hue: [0.24, 0.31], l: [0.2, 0.4] }); K.plant(1880, ym, s, { h: 260, r: 150, kind: 'fine', n: 60, hue: [0.2, 0.28], l: [0.3, 0.5] });
    K.on('den', () => { K.cyl(2000, ym - 60, s, s + 60, 16, Ld); K.cyl(2000, ym - 60, s + 60, s + 63, 12, M.lamp, nc); }); K.rec(r, 'spot', { x: 2000, y: ym, txt: 'cắm rọi cây 3 W 2 700 K, IP67, 24 V' }); }
}
// ---- T2: ghế bọt ngoài trời nhìn ra phố, thảm hoa, bàn xanh băng
{ const F = K.F(2), T = F + 11; cur = G[2]; LAYER = 'noithat'; L.rug([L.rrect(1500, 2330, 1740, 3420, 260, 12), L.rrect(1590, 2240, 1830, 3330, 200, 12)], T, [L.bc('#a9543c'), L.bc('#cf7f63')], { kind: 'dệt ngoài trời 830 × 1 680' }); K.contact(2, 1790, 2365, 1890, 3110, 0.5, 30);
  K.item('Ghế bọt ngoài trời 1 260 × 590, gối', () => L.place(2075, 2500, T + 14, PI / 2, () => { const V = L.fb(T8.m, 22); K.box(-540, 540, -220, 240, 0, 50, L.dark); K.round(-600, 600, -260, 285, 44, 200, 60, L.fb(T8.d, 22)); for (const s of [-1, 1]) { L.puff(s * 262, -60, 300, 530, 470, 230, V, { btn: Md, dim: 0.26 }); L.puff(s * 262, 205, 545, 530, 190, 370, V, { pole: 'y', btn: Md, dim: 0.3 }); L.puff(s * 575, 0, 340, 130, 540, 400, V, { dim: 0.04, fold: 0.3, p: 4 }); } L.pillow(-350, 60, 560, 360, 340, 140, L.fb(T8.x), { lean: 0.4, yaw: 0.2 }); L.pillow(340, 40, 575, 400, 380, 160, L.fb('#a9d6e2'), { lean: 0.4, yaw: -0.25 }); }));
  K.contact(2, 1890, 2250, 3180, 3540, 0.4, 20); K.item('Bàn hoa Ø380 × 430, bộ trà', () => { const x = 2070, y = 3340; K.lathe(x, y, T, [[0, 0], [120, 0], [122, 14], [60, 70], [46, 200], [60, 330], [130, 392], [0, 394]], Lq, 36); L.slab(L.lobe(x, y, 192, 6, 0.13, 72), T + 392, T + 430, Lq); const z = T + 430; K.lathe(x + 30, y + 30, z, [[0, 0], [38, 0], [56, 20], [60, 44], [48, 72], [26, 82], [24, 90], [0, 92]], Mm, 28); L.ball(x + 30, y + 30, z + 98, 10, Md); for (const [a, b] of [[x - 80, y - 40], [x + 10, y - 90]]) L.vase(a, b, z, 48, Mx, 'cup'); });
  K.item('Giá phơi xếp gọn 300 (khi gập 60)', () => { const y = 335, z = F + 1830; K.round(2330, 2362, y - 150, y + 150, z, z + 80, 12, Mm); }); }
// ---- T3: hai ghế lá uốn, bàn xanh băng
{ const F = K.F(3), T = F + 11, cx = 2060, ty = 2620; cur = G[3]; LAYER = 'noithat';
  for (const [y, rot, m] of [[1990, PI - 0.25, L.lq(T8.l, 0.45)], [3190, 0.25, L.lq(T8.m, 0.45)]]) { K.contact(3, cx - 260, cx + 260, y - 270, y + 270, 0.4, 14); K.item('Ghế ăn dải uốn 520 × 560', () => L.place(cx, y, T, rot, () => L.ribbon(0, [[270, 800], [222, 640], [180, 480], [90, 425], [-130, 440], [-245, 420], [-262, 330], [-225, 150], [-200, 50], [-60, 22], [230, 22]], 500, 46, m, { n: 56 }))); }
  K.contact(3, cx - 200, cx + 200, ty - 200, ty + 200, 0.4, 14); K.item('Bàn hoa xanh băng Ø580 × 720, cốc', () => { K.lathe(cx, ty, T, [[0, 0], [190, 0], [192, 16], [80, 90], [52, 360], [80, 600], [180, 680], [0, 682]], ice, 40); L.slab(L.lobe(cx, ty, 290, 6, 0.12, 84), T + 680, T + 720, ice); for (const [x, y] of [[cx - 110, ty - 120], [cx - 60, ty + 150]]) L.vase(x, y, T + 720, 62, Lq, 'cup'); });
  L.mush(cx + 90, ty + 20, T + 720, { h: 230, r: 90, mat: Lq, glow }); K.rec('bc3', 'table', { x: cx + 90, y: ty, txt: 'đèn nấm sạc 2 W 2 700 K, IP54' }); K.glow('z', T + 724, 1, cx - 150, cx + 270, ty - 210, ty + 230, { type: 'pool', k: 0.35, st: 3, color: glow }); }
cur = G[2]; K.light(1720, 3250, K.F(2) + 1250, { i: 1, d: 3.6, color: LC }); K.light(1720, 850, K.F(2) + 1400, { i: 0.9, d: 3.4, color: LC }); cur = G[3]; K.light(1720, 3150, K.F(3) + 1250, { i: 1, d: 3.6, color: LC }); K.light(1720, 900, K.F(3) + 1400, { i: 0.9, d: 3.4, color: LC });
K.view(2, 'Ban công T2 · ghế bọt', 1330, 700, [2180, 2900, 820]);
K.view(3, 'Ban công T3 · bàn hoa', 1340, 860, [2150, 2900, 800]);
K.view(2, 'T2 · nhìn về trục A', 1360, 3400, [2200, 500, 1050]);
K.spec({ title: 'Hồ sơ · Ban công tầng 2 + 3', style: 'Một chiếc hộp đất nung màu san hô mở ra phố; lá xanh, một chiếc gối và một chiếc bàn màu băng làm mát mắt.',
  palette: [['Đất san hô', T8.m, 'Tường quanh cửa, ghế, sàn'], ['Đất nung', T8.d, 'Bồn, len, đế ghế'], ['San hô sáng', T8.l, 'Ô gốm mờ, chậu nhỏ, viên sáng'], ['San hô phấn', T8.x, 'Gối, cốc'], ['Mạch gạch', '#8a4532', 'Ron, chân tường'], ['Xanh băng (vật đối)', T8.c, 'T2 một chiếc gối, T3 một chiếc bàn']],
  rows: [['Sàn', 'Gạch thẻ đất nung hoặc porcelain nhám 240 × 80 R11, bốn sắc, lát so le, ron 5. Dốc 1,5 % từ cửa ra lan can; mặt sàn sát cửa thấp hơn trong nhà ≥ 20.'],
    ['Thoát nước', 'Rãnh khe hẹp 70 sát chân lan can, nhấc được, ≥ 2 phễu và một lỗ tràn. Chống thấm 2 lớp, lên tường 300, ngâm thử 24 h.'],
    ['Tường, cột gối', 'Sơn ngoài trời đất san hô phối theo mẫu. Hai bên cửa là cột 4 ô gối gốm men (hoặc GRC sơn) dày 34, cao 1 600. Mặt trong hai tường bên sơn cùng màu từ x 1 200 trở vào; lan can, trần giữ theo mặt tiền.'],
    ['Cửa', 'Giữ cửa lùa. Nẹp 60 sơn cùng màu tường, nút tròn ở góc. Cánh phía trục A là lối ra, không đặt đồ. Thêm chốt trẻ em cao ≥ 1 500.'],
    ['T2 · chỗ ngồi', 'Ghế bọt 1 280 × 590 × 740, ngồi ≈ 410; bàn hoa Ø380 × 430; thảm PP 830 × 1 680. Lối trước ghế ≈ 660.'],
    ['T3 · chỗ ngồi', '2 ghế dải uốn 500 rộng (nhôm hoặc composite sơn), bàn hoa Ø580 × 720.'],
    ['Vải', 'Vải ngoài trời sợi nhuộm, mút thoát nước, vỏ tháo giặt. Cất khi mưa lớn.'],
    ['Cây, chậu', 'T2 bàng Singapore nhỏ, lưỡi hổ, dương xỉ; T3 dứa cảnh, lưỡi hổ. Chậu Ø410, Ø250, bồn 613 × 300 cao 420, đất nhẹ, tưới nhỏ giọt hẹn giờ.'],
    ['Đèn', 'Mỗi tầng: 2 downlight 7 W IP44, 2 chỏm gốm 6 W IP65, 1 cắm rọi cây IP67; T3 đèn nấm sạc. 2 700 – 3 000 K. Ổ IP66 cao 300 sát nẹp cửa trục B.'],
    ['Phơi gấp T2', 'Giá xếp 300 cao 1 850, chỉ cho khăn; đồ nặng phơi ở sân thượng.'],
    ['Bảo trì, chi phí', 'Màu đất đỏ phai chậm nhưng thấy vệt nước: phủ chống thấm gạch 2 năm/lần, vét rãnh mỗi tháng. Mức chi phí ước tính: trung bình.']],
  note: '<b>An toàn trẻ nhỏ:</b> không đặt gì trong 600 tính từ mặt trong lan can. Ghế và bàn vẫn có thể bị kéo ra để trèo: neo ghế T2 và bàn T3, cất ghế T3 khi không dùng, khoá cửa, không để trẻ ở ban công một mình.', replaces: [] });
})(),
'12': () => STY.lib.run(() => {
// ================= 12 · SÂN THƯỢNG TRƯỚC + SAU (tum), NGỌC ĐỒNG =================
// Vườn ngọc đồng: giàn tấm nhôm đục lỗ tròn rắc bóng nắng, lam đứng chuyển sắc, chậu men; bàn hoa màu dâu là vật đối duy nhất. Giữ giếng trời, rào, khoảng lùi 600, lam dàn nóng, điểm nước, lối cửa tum.
cur = G[3]; LAYER = 'tum4';
const L = STY.lib, T9 = L.H.ngoc, F = K.F(4), Z = F + 10, M = K.M, R = K.R, N0 = { cast: false }, PI = Math.PI, P = L.pt(T9.m), Lq = L.lq(T9.m, 0.25), Ld = L.lq(T9.d, 0.25), Ll = L.lq(T9.l, 0.25), Lx = L.lq(T9.x, 0.3), Mm = L.mt(T9.m, 0.6), Md = L.mt(T9.d, 0.6), Ml = L.mt(T9.l, 0.6), Mx = L.mt(T9.x, 0.6), glow = '#ffe0ae', LC = '#fff0d8', gold = Md, slat = Ml, mOlive = Md, mPlant = Mm, mSoil = K.std({ color: '#33302a', roughness: 1 }), dark = L.dark;
let nw = 0; for (const [a, b] of [[1112, 7930], [11160, 13808]]) { nw += K.wipe(4, a, b, 90, 3930, ['noithat']); nw += K.wipe(4, a, b, 90, 3930, ['bancong'], -50, 700); nw += K.wipe(4, a, b, 90, 3930, ['dien']); nw += K.relight('st', 4, a, b, 90, 3930, -50, 3400); }
RC.st.ip = 0; RC.st.hv = 0;
const mGravel = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#3d6f61'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { const l = R(36, 66), r = R(3, 8), x = R(0, 512), y = R(0, 512); g.fillStyle = 'rgba(10,40,30,.4)'; g.beginPath(); g.ellipse(x + 1, y + 2, r, r * 0.75, 0, 0, 7); g.fill(); g.fillStyle = `hsl(${R(155, 172)},${R(18, 32)}%,${l}%)`; g.beginPath(); g.ellipse(x, y, r, r * R(0.6, 0.9), R(0, 3), 0, 7); g.fill(); } const t = K.tx(c, 700); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.95 }); })();
const leafG = (() => { const g = new THREE.BufferGeometry(), P = [[0, 0, 0], [-0.36, 0.22, 0.09], [-0.44, 0.52, 0.12], [0, 1, -0.04], [0.44, 0.52, 0.12], [0.36, 0.22, 0.09], [0, 0.5, 0]], v = []; for (let i = 0; i < 6; i++) v.push(...P[6], ...P[(i + 1) % 6], ...P[i]); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(36), 2)); g.computeVertexNormals(); return g; })();
const up = new THREE.Vector3(0, 1, 0), qd = (a, t) => new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t))).multiply(new THREE.Quaternion().setFromAxisAngle(up, R(0, 6.28)));
const G1 = [0.20, 0.27], col = (h = G1, l = [0.2, 0.4], s = [0.24, 0.42]) => K.hsl(R(...h), R(...s), R(...l));
const tuft = (o, x, y, z, h, n, { w = 11, spread = 0.55, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), L = h * R(0.6, 1); o.push({ p: [x + R(-30, 30), y + R(-30, 30), z], s: [w * R(0.7, 1.3), L, L * 0.4], q: qd(a, R(0.04, spread)), c: col(hue, l, s) }); } };
const bush = (o, x, y, z, r, h, n, { len = 70, asp = 0.5, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), e = Math.acos(R(-0.2, 1)), k = R(0.55, 1), L = len * R(0.7, 1.25); o.push({ p: [x + Math.cos(a) * Math.sin(e) * r * k, y + Math.sin(a) * Math.sin(e) * r * k, z + h * 0.45 + Math.cos(e) * h * 0.55 * k], s: [L * asp, L, L * 0.6], q: qd(a, Math.min(2, e + R(-0.4, 0.7))), c: col(hue, l, s) }); } };
const vine = (o, x0, x1, y, dy, z0, z1, n, seeds) => { for (let i = 0; i < n; i++) { const [cx, sp] = seeds[Math.floor(R(0, seeds.length))], v = R() ** 1.25, x = cx + (R() + R() - 1) * sp * (0.45 + 0.7 * v); if (x < x0 || x > x1) { continue; } const L = R(45, 82); o.push({ p: [x, y + dy * R(0, 70), z0 + (z1 - z0) * v], s: [L * 0.62, L, L * 0.6], q: qd(dy > 0 ? R(0.3, 2.8) : R(3.5, 5.9), R(1.1, 2.4)), c: col([0.22, 0.29], [0.19, 0.38]) }); } };
const flowers = (o, x, y, z, r, h, n, hue = [0.03, 0.06]) => { for (let i = 0; i < n; i++) o.push({ p: [x + R(-r, r), y + R(-r, r), z + h * R(0.75, 1.1)], s: [26, 34, 20], q: qd(R(0, 6.28), R(0, 1.2)), c: K.hsl(R(...hue), 0.55, R(0.5, 0.66)) }); };
// ---- BỀ MẶT
const outF = L.terr('#5e9785', ['#a9cfc0', '#2f6555', '#d3e8de', '#84b9a7'], { s: 600, n: 2, grout: '#3b7362', size: 16, dens: 0.6, r: 0.8 });
K.on('san', () => K.item('Sàn sân thượng', () => { K.box(2900, 5400, 100, 3920, F, Z, outF, N0); K.box(5400, 6400, 100, 2920, F, Z, outF, N0); K.box(6400, 7919, 100, 3920, F, Z, outF, N0); K.box(1112, 2900, 100, 3920, F, Z - 4, mGravel, N0); K.box(11170, 13808, 100, 3920, F, Z, outF, N0); }));
K.item('Tấm lát tròn bước chân', () => { for (let i = 0; i < 4; i++) L.slab(L.circ(1430 + i * 390, 1560 + (i % 2 ? 230 : -230), 285, 44), Z - 6, Z + 2, L.mt(T9.x, 0.9)); });
const RUN = [[1112, 6300], [6500, 7919], [11170, 13808]];
for (const [a, b] of RUN) { K.skin(4, 'y', 100, 1, a, b, 100, 1168, P); K.skin(4, 'y', 100, 1, a, b, 10, 100, Md, [], 10); }
K.skin(4, 'x', 1112, 1, 100, 3920, 0, 1186, P); K.skin(4, 'x', 13808, -1, 100, 3920, 0, 1186, P);
K.on('tuongngan', () => K.item('Sơn ngọc đồng ngoài trời, len', () => {
  for (const [a, b] of RUN) { K.skin(4, 'y', 3920, -1, a, b, 100, 1168, P); K.skin(4, 'y', 3920, -1, a, b, 10, 100, Md, [], 10); }
  K.skin(4, 'x', 7919, -1, 0, 1225, 100, 3030, P, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 7919, -1, 1225, 3820, 100, 3258, P); K.skin(4, 'x', 7919, -1, 200, 1225, 3030, 3258, P); K.skin(4, 'x', 7919, -1, 3820, 4020, 100, 3030, P); K.skin(4, 'x', 7919, -1, 1225, 3910, 10, 100, Md, [], 10);
  K.skin(4, 'x', 11170, 1, 0, 4020, 100, 3030, P, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 11170, 1, 1225, 3910, 10, 100, Md, [], 10); K.skin(4, 'y', 3820, -1, 6300, 6500, 10, 3030, P); }));
K.skin(4, 'y', 200, 1, 6300, 6500, 10, 3030, P); K.on('tran', () => K.box(6500, 7918, 200, 3820, 13824, 13830, L.pt(T9.l), N0));
K.item('Nẹp cửa tum, nút tròn', () => { for (const [x, d] of [[7915, -1], [11174, 1]]) L.casing('x', x, d, 275, 1175, Z, F + 2180, Mm, Lq); });
K.item('Gờ tròn tường bên', () => { for (const [a, b] of RUN) for (const [c, d] of [[104, 1], [3916, -1]]) L.wround('y', c, d, a, b, F + 1110, F + 1160, -8, 26, 17, Lq, N0); });
// ---- LAM CHẮN chuyển sắc: đứng, khe ≤ 95, thanh ngang ở phía ngoài
const TN = [Md, Mm, L.mt('#589b88', 0.6), Ml, L.mt('#90c1b0', 0.6), Mx], battens = (x0, x1, side, z0, z1, amp = 150) => { const n = Math.round((x1 - x0) / 116); for (let i = 0; i <= n; i++) { const x = x0 + 15 + (x1 - x0 - 30) * i / n, top = F + z1 + amp * (0.5 + 0.5 * Math.sin(x / 420)); K.box(x - 17, x + 17, side ? 3878 : 110, side ? 3910 : 142, F + z0, top, TN[Math.round((0.5 + 0.5 * Math.sin(x / 640 + 0.6)) * 5)]); } for (const z of [1230, z1 - 60]) K.box(x0, x1, side ? 3910 : 104, side ? 3916 : 110, F + z, F + z + 40, Md); };
K.item('Lam đứng chuyển sắc ngọc', () => { battens(1180, 6280, 1, 180, 1800); battens(1180, 3630, 0, 180, 1800); battens(3660, 6280, 0, 180, 2100); battens(6520, 7800, 0, 180, 2100); battens(6520, 7800, 1, 180, 2700); battens(11680, 13780, 0, 180, 2100); battens(11200, 13780, 1, 180, 2100); });
// ---- GIÀN TẤM ĐỤC LỖ TRÒN
K.item('Khung giàn ống tròn', () => { for (const x of [3000, 5270]) for (const y of [196, 3824]) { K.cyl(x, y, Z, Z + 16, 92, Md); K.cyl(x, y, Z + 16, F + 2500, 50, Lq); L.ball(x, y, F + 2500, 84, Lq); } for (const y of [196, 3824]) K.tube([[2860, y, F + 2560], [4400, y, F + 2560], [6040, y, F + 2560]], 48, Lq, { seg: 2 }); for (let i = 0; i < 4; i++) { const x = 2900 + i * 1035; K.box(x - 25, x + 25, 200, 3820, F + 2560, F + 2650, Mm); } });
K.item('Tấm nhôm đục lỗ tròn', () => { for (let p = 0; p < 3; p++) { const x0 = 2904 + p * 1035, x1 = x0 + 1027, H = [], nx = 5, ny = 17; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = x0 + 1027 * (i + 0.5) / nx, y = 190 + 3640 * (j + 0.5) / ny, r = 32 + 58 * (0.5 + 0.5 * Math.sin(x / 520 + y / 700)); H.push(L.circ(x, y, r, 12)); } K.ext('z', [[x0, 190], [x1, 190], [x1, 3830], [x0, 3830]], F + 2650, F + 2656, L.mt('#6fae9a', 0.6), H); } });
// ---- BỒN CÂY men tròn góc, cây
const planter = (x0, x1, y0, y1, h, m) => { const p = L.rrect(x0 + 10, x1 - 10, y0 + 10, y1 - 10, 150), i = L.rrect(x0 + 48, x1 - 48, y0 + 48, y1 - 48, 116); K.ext('z', L.rrect(x0 + 40, x1 - 40, y0 + 40, y1 - 40, 120), Z, Z + 50, dark); K.ext('z', p, Z + 50, F + h - 60, m); K.ext('z', p, F + h - 60, F + h - 16, m, [i]); K.tube(p.map(([a, b]) => [a, b, F + h - 26]), 28, m, { seg: 90, closed: true }); K.ext('z', i, F + h - 82, F + h - 50, mSoil, [], N0); };
K.item('3 bồn cây men ngọc', () => { planter(1720, 4120, 240, 635, 450, Lq); planter(1720, 2880, 2820, 3775, 500, Ld); planter(2890, 5365, 3295, 3775, 450, Ll); });
K.item('Cây nguyệt quế cao ≈ 2 600', () => { const bk = K.std({ color: '#8a7460', roughness: 0.95 }), o = [], x = 2260, y = 3330, z = F + 440, tips = [];
  for (const [a, dx, dy, h, r] of [[0, -230, -120, 1450, 24], [1, 210, -190, 1600, 27], [2, 40, 190, 1750, 25]]) { const e = [x + dx, y + dy, z + h]; K.tube([[x + dx * 0.1, y + dy * 0.1, z], [x + dx * 0.25, y + dy * 0.35, z + h * 0.35], [x + dx * 0.8, y + dy * 0.6, z + h * 0.72], e], r, bk, { seg: 14 });
    for (let k = 0; k < 5; k++) { const an = a * 2.1 + k * 1.257, rr = R(150, 330), t = [e[0] + Math.cos(an) * rr, e[1] + Math.sin(an) * rr, e[2] + R(-60, 330)]; K.tube([[x + dx * 0.85, y + dy * 0.75, z + h * 0.78], [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2, e[2] + 20], t], 8, bk, { seg: 6 }); tips.push(t); } }
  for (const t of tips) bush(o, t[0], t[1], t[2] - 110, R(170, 230), 270, 52, { len: 92, hue: [0.28, 0.36], l: [0.24, 0.46], s: [0.18, 0.32] });
  K.inst(leafG, M.leaf, o); });
K.item('Cỏ, bụi lá bạc, cúc trắng', () => { const o = []; for (let i = 0; i < 9; i++) { const x = 1960 + i * 240; i % 3 === 0 ? bush(o, x, 437, F + 390, 175, 330, 90, { len: 82, hue: [0.38, 0.44], s: [0.14, 0.26], l: [0.4, 0.6] }) : tuft(o, x, 437, F + 395, i % 2 ? 620 : 480, 44, { hue: [0.3, 0.4], l: [0.3, 0.5], s: [0.2, 0.34] }); }
  for (let i = 0; i < 6; i++) { const x = 3130 + i * 400; if (i % 2 === 0) bush(o, x, 3540, F + 385, 210, 360, 110, { len: 96, hue: [0.33, 0.4], l: [0.24, 0.42] }); else { tuft(o, x, 3540, F + 385, 560, 40, { w: 18, hue: [0.36, 0.43], l: [0.34, 0.52], s: [0.2, 0.32] }); flowers(o, x, 3540, F + 395, 150, 420, 26, [0.42, 0.45]); } } for (const [x, y] of [[1870, 2960], [2720, 2960], [2720, 3620], [1870, 3620]]) bush(o, x, y, F + 440, 130, 250, 60, { len: 74, hue: [0.38, 0.44], s: [0.14, 0.26], l: [0.38, 0.58] }); for (const x of [2140, 2440]) tuft(o, x, 2950, F + 445, 420, 36, { hue: [0.3, 0.4], l: [0.3, 0.5] }); K.inst(leafG, M.leaf, o); });
// ---- GÓC ĂN: bàn hoa màu dâu, băng bọt, hai ghế dải uốn
const FB = L.fb(T9.m, 24), FBl = L.fb(T9.l, 24);
K.item('Băng bọt ngoài trời 1 800 × 430', () => { K.ext('z', L.rrect(3020, 4720, 2920, 3240, 140), Z, Z + 50, dark); K.ext('z', L.rrect(2980, 4760, 2884, 3272, 180), Z + 50, F + 330, Lq); for (let i = 0; i < 4; i++) L.puff(3202 + i * 445, 3078, F + 400, 455, 420, 170, FBl, { btn: Md, dim: 0.28, nu: 28, nv: 9 }); });
K.item('Bàn hoa sơn dâu Ø1 160 × 740', () => { const x = 3870, y = 2350, m = L.lq(T9.c, 0.2); K.lathe(x, y, Z, [[0, 0], [330, 0], [334, 22], [150, 110], [86, 330], [130, 570], [330, 680], [0, 684]], m, 48); L.slab(L.lobe(x, y, 580, 8, 0.1, 128), F + 694, F + 740, m); });
for (const x of [3400, 4340]) K.item('Ghế dải uốn ngoài trời 540 × 600', () => L.place(x, 1560, Z, PI + (x < 4000 ? 0.3 : -0.3), () => L.ribbon(0, [[290, 810], [240, 640], [190, 480], [95, 430], [-140, 446], [-262, 424], [-280, 330], [-240, 150], [-210, 50], [-60, 24], [250, 24]], 540, 52, Ll, { n: 56 })));
K.item('Đồ bày bàn', () => { const z = F + 740, x = 3870, y = 2350; K.lathe(x, y, z, [[0, 0], [60, 0], [64, 40], [150, 84], [164, 100], [150, 98], [60, 56], [0, 50]], Ld, 40); for (const [a, b, c] of [[-50, 20, 104], [42, 42, 104], [18, -50, 104], [0, 5, 150]]) L.ball(x + a, y + b, z + c, 38, L.mt('#b9d49a', 0.5)); for (const [a, b] of [[-330, -160], [330, -160], [-330, 190], [330, 190]]) { K.lathe(x + a, y + b, z, [[0, 0], [60, 0], [112, 12], [110, 16], [58, 5], [0, 5]], Mx, 36); K.lathe(x + a * 0.72, y + b * 1.9, z, [[0, 0], [28, 0], [28, 4], [5, 8], [5, 60], [36, 92], [40, 126], [37, 126], [32, 96], [0, 66]], L.gls('#5fae9a', 0.7), 20); } });
L.mush(3870, 2690, F + 740, { h: 260, r: 105, mat: Lq, glow }); K.rec('st', 'table', { x: 3870, y: 2690, txt: 'đèn nấm sạc, 2 W 2 700 K, IP54' });
// ---- QUẦY RỬA, NƯỚNG ĐIỆN
K.item('Quầy men ngọc rửa, nướng điện 1 600 × 550', () => { const x0 = 4250, x1 = 5850, y0 = 240, r = 200, prof = (e, y1) => [[x0 + e, y0], [x1 - e, y0], ...L.arc(x1 - e - r, y1 - r, r, 0, PI / 2, 10), ...L.arc(x0 + e + r, y1 - r, r, PI / 2, PI, 10)], s0 = 5310, s1 = 5710, t0 = 330, t1 = 640, TI = L.tiles({ w: 60, h: 180, nx: 20, ny: 5, tones: [T9.m, T9.l, '#357a68', '#5a9f8c'], grout: '#1f4f43' }); K.ext('z', prof(50, 700), Z, F + 90, dark); K.ext('z', prof(14, 754), F + 90, F + 864, TI);
  K.ext('z', prof(-10, 784), F + 860, F + 900, L.terr('#8fc2b1', ['#cfe6dc', '#3f8573', '#e6f3ed', '#6fa997'], { s: 900, n: 1, size: 12, r: 0.3 }), [[[s0, t0], [s1, t0], [s1, t1], [s0, t1]]]); K.box(s0, s1, t0, t1, F + 852, F + 866, MAT.inox); K.cyl(5510, 485, F + 866, F + 870, 26, MAT.steel); K.tube([[5510, 285, F + 900], [5510, 285, F + 1130], [5510, 330, F + 1200], [5510, 420, F + 1190], [5510, 436, F + 1130]], 17, Lq, { seg: 24 }); L.ball(5600, 285, F + 930, 26, Ld); K.round(4440, 4980, 340, 680, F + 900, F + 955, 14, M.black); for (let i = 0; i < 13; i++) K.box(4470 + i * 38, 4482 + i * 38, 365, 655, F + 955, F + 963, MAT.steel); });
L.pot(5130, 440, F + 900, 80, 140, Ld); { const o = []; bush(o, 5130, 440, F + 1010, 95, 170, 60, { len: 46, asp: 0.6, l: [0.32, 0.5] }); K.inst(leafG, M.leaf, o); }
// ---- GÓC TRÀ DƯỚI MÁI: hoa cắt lớp khổng lồ
K.item('Hoa cắt lớp 2 300 × 1 900', () => { const y = 2430, z = F + 2010, m = [L.mt('#143d33'), Md, L.mt('#317564'), Mm, Ml]; L.cut('x', 7915, -1, y - 1150, y + 1150, z - 950, z + 950, m, k => L.lobe(y + 60 * k, z - 50 * k, 900 * (1 - 0.74 * k), 8, 0.17, 112, k * 0.45), { t: 24, frame: Lq, fw: 40 }); });
L.rug([L.blob(6640, 2290, 860, 780, 0.4, 56, 0.6), L.blob(6650, 2290, 680, 600, 1, 56, 0.8), L.blob(6660, 2290, 470, 400, 1.8, 56, 1)], Z, [L.bc('#2f6b5a'), L.bc('#5a9f8c'), L.bc('#8cc0af')], { kind: 'ngoài trời ba quầng 1 720 × 1 560' });
K.item('Sofa bọt ngoài trời 1 800 × 860, gối', () => L.place(7440, 2250, Z, PI / 2, () => { K.box(-820, 820, -330, 360, 0, 50, dark); K.round(-880, 880, -390, 410, 44, 200, 60, Mm); for (const s of [-1, 1]) { L.puff(s * 372, -90, 300, 750, 680, 250, FB, { btn: Md, dim: 0.3 }); L.puff(s * 372, 300, 580, 750, 240, 430, FB, { pole: 'y', btn: Md, dim: 0.34 }); L.puff(s * 845, -10, 330, 190, 810, 450, FB, { dim: 0.05, fold: 0.4, p: 4 }); } L.pillow(-560, 60, 600, 420, 400, 150, L.fb(T9.x), { lean: 0.38, yaw: 0.25 }); L.pillow(560, 60, 600, 420, 400, 150, L.cor(T9.d, 26), { lean: 0.38, yaw: -0.25 }); }));
K.item('Bàn trống men Ø640, bộ trà', () => { L.drum(6620, 2220, Z + 14, 320, 360, Ld); const z = Z + 374; K.lathe(6560, 2190, z, [[0, 0], [40, 0], [64, 22], [66, 50], [40, 84], [14, 92], [12, 106], [0, 110]], Mx, 26); L.vase(6740, 2330, z, 200, Ll, 'gourd'); for (const [a, b] of [[6500, 2330], [6640, 2060]]) L.vase(a, b, z, 56, Lq, 'cup'); });
for (const [x, y, m] of [[6200, 1640, FBl], [5930, 2420, FB]]) K.item('Đôn bọt ngoài trời Ø400', () => { K.cyl(x, y, Z, Z + 40, 140, dark); L.puff(x, y, Z + 230, 400, 400, 390, m, { p: 3, btn: Md, dim: 0.16 }); });
L.pot(7480, 3480, Z, 215, 520, Ld); K.plant(7460, 3460, Z + 460, { h: 1250, r: 330, kind: 'fan', n: 46, hue: [0.33, 0.4], l: [0.2, 0.36] }); L.pot(6400, 420, Z, 170, 420, Ll); { const o = []; tuft(o, 6400, 420, F + 390, 680, 28, { w: 50, spread: 0.3, hue: [0.33, 0.4], l: [0.22, 0.4] }); K.inst(leafG, M.leaf, o); }
// ---- GIẾNG TRỜI: gờ 250, khe thoáng, kính dán, rào 1 650 (giữ nguyên bản gốc, đổi màu)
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
    { const z0 = Z + 40, z1 = F + 1650, gx0 = X[0] - 34, gx1 = X[1] + 8, gy = Y[0] - 36, P = (x, y) => K.box(x, x + 26, y, y + 26, z0, z1, slat);
    const nx = 9, ny = 9; for (let i = 0; i <= nx; i++) P(gx0 + (gx1 - gx0) * i / nx, gy); for (let i = 1; i <= ny; i++) { P(gx0, gy + 985 * i / ny); if (i < ny) P(gx1, gy + 900 * i / (ny - 1)); }
    for (const [u, v] of [[z0 + 20, z0 + 50], [z1 - 60, z1 - 20]]) { K.box(gx0 + 26, gx1, gy + 26, gy + 32, u, v, gold); K.box(gx0 + 26, gx0 + 32, gy + 32, 3900, u, v, gold); K.box(gx1 - 6, gx1, gy + 32, 3815, u, v, gold); }
    for (const [x, y] of [[gx0, gy], [gx1, gy], [gx0, 3860], [gx1, 3780]]) K.box(x - 12, x + 38, y - 12, y + 38, Z, z0, M.black); K.box(gx1 + 26, gx1 + 40, 3330, 3370, F + 1000, F + 1110, M.black); } });   // khoá cửa bảo trì
}
// ---- SÂN SAU
K.item('Bồn rau 900 × 500 × 600', () => planter(12300, 13200, 240, 740, 600, Lq));
K.item('Rau, gia vị', () => { const o = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = 12390 + i * 145, y = 350 + j * 140; if (j === 2) bush(o, x, y, F + 540, 62, 100, 26, { len: 90, asp: 0.75, l: [0.34, 0.5], hue: [0.2, 0.26] }); else if (j === 1) bush(o, x, y, F + 540, 65, 190, 30, { len: 60, asp: 0.6 }); else tuft(o, x, y, F + 545, 330, 16, { w: 9, spread: 0.3 }); } K.inst(leafG, M.leaf, o); });
K.item('Lam che 4 dàn nóng', () => { const x0 = 11300, x1 = 13200, y0 = 3240, z1 = F + 1720; for (const x of [x0, x1 - 40]) for (const y of [y0 + 30, 3820]) K.box(x, x + 40, y, y + 40, Z, z1 - 40, M.black); for (const z of [F + 110, z1 - 80]) { K.box(x0, x1, y0 + 30, y0 + 70, z, z + 40, M.black); }
  const n = 24; for (let i = 0; i <= n; i++) { const x = x0 + 12 + (x1 - x0 - 24) * i / n; K.box(x - 12, x + 12, y0 - 15, y0 + 28, F + 90, z1 - 40, slat); K.box(x - 13, x + 13, y0 - 16, y0 + 28, z1 - 260 + 210 * Math.abs(((i / n * 3) % 1) * 2 - 1), z1 - 40, mOlive); } for (let i = 0; i < 7; i++) for (const x of [x0 - 12, x1]) K.box(x, x + 12, y0 + 75 + i * 80, y0 + 110 + i * 80, F + 90, z1 - 40, mOlive); for (let i = 0; i < 7; i++) K.box(x0 - 12, x1 + 12, y0 + i * 95, y0 + 40 + i * 95, z1 - 40, z1 - 15, mOlive);
  const w = K.std({ color: '#8fb5a8', roughness: 0.6 }), mRing = K.std({ color: '#2f5c50', roughness: 0.6 }); for (const z of [F + 130, F + 890]) { for (const y of [3490, 3750]) K.box(11345, 13155, y, y + 40, z - 40, z, M.black); for (const x of [11390, 12320]) { K.round(x, x + 800, 3480, 3790, z, z + 640, 12, w); const c = K.cyl(x + 300, 3478, 0, 8, 235, M.black, { seg: 36 }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x + 300, 3477, z + 320])); for (const q of [90, 160, 225]) { const t = add(new THREE.TorusGeometry(q * S, 4 * S, 5, 32), mRing); t.position.copy(V3([x + 300, 3471, z + 320])); } } } });
const cloth = (x0, x1, y, drop, mat) => { const g = new THREE.PlaneGeometry((x1 - x0) * S, drop * S, 24, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / S, v = 0.5 - p.getY(i) / S / drop; p.setZ(i, (Math.sin(u / 38) * 14 + Math.sin(u / 95) * 12) * v * S); } g.computeVertexNormals(); const m = add(g, mat); m.position.copy(V3([(x0 + x1) / 2, y, F + 1935 - drop / 2])); K.uv(m); };
const ds = m => { const c = m.clone(); c.side = THREE.DoubleSide; return c; };
K.item('Dây phơi inox 3 sợi × 1 950', () => { K.box(11174, 11190, 2080, 2620, F + 1925, F + 1965, M.black); K.box(13120, 13160, 2330, 2370, Z, F + 1930, M.black); K.box(13120, 13160, 2080, 2620, F + 1930, F + 1970, M.black); K.box(13070, 13210, 2280, 2420, Z, Z + 10, M.black); for (const y of [2110, 2350, 2590]) K.bar([11190, y, F + 1945], [13120, y, F + 1945], 5, 5, MAT.inox); });
K.item('Khăn phơi', () => { const lin = c => K.std({ color: c, roughness: 0.95, side: THREE.DoubleSide }); cloth(11420, 11860, 2110, 620, lin('#dcefe6')); cloth(11920, 12220, 2110, 430, lin('#70ad99')); cloth(12280, 12560, 2110, 380, lin('#428a77')); });
{ const til = L.tiles({ w: 97, h: 97, nx: 8, ny: 12, tones: [T9.m, T9.l, '#357a68', '#5a9f8c'], grout: '#1f4f43' }); K.item('Vách gạch men, chậu rửa sân sau', () => { K.box(11174, 11184, 1392, 1948, F + 110, F + 1290, til, N0); for (const y of [1384, 1956]) K.tube([[11182, y, F + 110], [11182, y, F + 700], [11182, y, F + 1296]], 18, Lq, { seg: 2 }); K.tube([[11182, 1384, F + 1296], [11182, 1670, F + 1296], [11182, 1956, F + 1296]], 18, Lq, { seg: 2 });
  const p = [[11184, 1420], [11414, 1420], ...L.arc(11414, 1670, 250, -PI / 2, PI / 2, 18), [11184, 1920]], h = L.circ(11414, 1670, 205, 30); K.ext('z', p, F + 610, F + 800, Ll, [h]); K.ext('z', p, F + 570, F + 612, Ll); K.cyl(11414, 1670, F + 612, F + 616, 26, MAT.steel); K.lathe(11400, 1670, Z, [[0, 0], [150, 0], [150, 20], [84, 90], [76, 400], [130, 562], [0, 562]], Ll, 36); K.tube([[11182, 1670, F + 1010], [11360, 1670, F + 1010], [11390, 1670, F + 990], [11390, 1670, F + 935]], 17, Lq, { seg: 14 }); L.knob('x', 11184, 1, 1780, F + 1010, 30, Ld); }); }
// ---- ĐÈN
K.on('den', () => K.item('Bóng đèn dưới giàn', () => { for (const y of [1000, 3020]) for (let i = 0; i < 6; i++) { const x = 3000 + i * 575, d = 170 + (i % 3) * 90; K.cyl(x, y, F + 2650 - d, F + 2650, 3.5, Md, { seg: 6 }); K.cyl(x, y, F + 2650 - d - 20, F + 2650 - d + 14, 24, Lq); L.ball(x, y, F + 2650 - d - 74, 62, L.gl('#ffd9a0', 0.8, '#d9e6c8')); } }));
K.rec('st', 'strip', { x: 4400, y: 2010, txt: '12 bóng thuỷ tinh dưới giàn, 2 W 2 700 K, IP65, 24 V' }); K.E.dl('st', 4, 6720, 900, 'surf'); K.E.dl('st', 4, 6720, 2200, 'surf'); cur = G[3]; LAYER = 'tum4';
for (const [c, d, y, h] of [[7915, -1, 3740, 1300], [11174, 1, 1290, 2000]]) { L.cap('x', c, d, y, F + h, 90, Ll, { glow }); K.rec('st', 'wall', { f: 'x', c, a: y, h, x: c, y, txt: 'chỏm men hắt vòng 7 W 2 700 K, IP65' }); }
K.on('den', () => K.item('Đèn nấm vườn, rọi cây IP67', () => { for (const [x, y] of [[1850, 560], [3390, 560], [2290, 2900], [4900, 3400]]) { K.cyl(x, y, F + 400, F + 690, 13, Md); K.lathe(x, y, F + 670, [[84, 0], [88, 6], [76, 36], [44, 60], [0, 68]], Lq, 28); K.cyl(x, y, F + 666, F + 671, 74, L.gl(glow, 1.2), N0); } for (const x of [2050, 2560]) { K.cyl(x, 3080, F + 420, F + 500, 26, Md); K.cyl(x, 3080, F + 500, F + 503, 20, M.lamp, N0); } }));
for (const [x, y] of [[1850, 560], [3390, 560], [2290, 2900], [4900, 3400]]) K.rec('st', 'floor', { x, y, txt: 'đèn nấm trong bồn 3 W, 2 700 K, IP67' }); for (const x of [2050, 2560]) K.rec('st', 'spot', { x, y: 3080, txt: 'Rọi cây IP67, 24°' });
K.on('den', () => K.item('LED hắt chân bồn, băng, quầy', () => { const g1 = L.gl(glow, 1.4); K.box(2990, 4750, 2890, 2898, Z + 38, Z + 48, g1, N0); K.box(3000, 5255, 3337, 3343, Z + 38, Z + 46, g1, N0); K.box(1830, 4010, 587, 593, Z + 38, Z + 46, g1, N0); K.box(4400, 5700, 702, 708, F + 76, F + 86, g1, N0); }));
K.rec('st', 'strip', { x: 4400, y: 2890, txt: 'LED dây IP67 24 V 2 700 K dưới băng, bồn, quầy và quanh giếng trời ≈ 13 m' });
const GL = [];   // gom quầng sáng cùng loại, cùng độ mạnh thành một lưới
const g = o => (...a) => GL.push([o, a]);
g({ k: 0.3, type: 'pool' })('z', Z, 1, 2850, 4950, 2300, 3300);
for (const [a, b] of [[1150, 2900], [2900, 4200], [4200, 6250]]) { g({ from: 'bottom', k: 0.24 })('y', 100, 1, a, b, 400, 1165); g({ from: 'bottom', k: 0.24 })('y', 3920, -1, a, b, 400, 1165); }
g({ from: 'bottom', k: 0.3 })('y', 100, 1, 12250, 13750, 200, 1165); g({ from: 'bottom', k: 0.3 })('y', 3920, -1, 11250, 13750, 200, 1165); 
g({ k: 0.4, type: 'pool' })('z', F + 742, 1, 3900, 4540, 2160, 2800); g({ k: 0.4, type: 'pool' })('z', Z, 1, 1800, 4100, 480, 900); g({ k: 0.42, type: 'pool' })('z', Z, 1, 4200, 5900, 600, 1050); g({ k: 0.28, type: 'pool' })('z', Z, 1, 3000, 5900, 800, 3000);
for (const y of [3740]) { g({ type: 'cone', from: 'bottom', k: 0.55 })('x', 7915, -1, y - 420, Math.min(3915, y + 420), 1420, 2300); g({ type: 'cone', k: 0.5 })('x', 7915, -1, y - 380, Math.min(3915, y + 380), 500, 1190); }
g({ k: 0.42, type: 'pool' })('z', F + 560, 1, 5480, 6320, 3040, 3800); g({ from: 'bottom', k: 0.42, type: 'wash' })('y', 3916, -1, 5440, 6290, 480, 1700); g({ k: 0.3, type: 'pool' })('z', Z, 1, 5100, 6750, 2350, 3500);
g({ type: 'cone', from: 'bottom', k: 0.45 })('x', 11174, 1, 900, 1700, 2110, 3000); g({ type: 'cone', k: 0.45 })('x', 11174, 1, 920, 1680, 700, 1890);
K.on('den', () => { const by = {}; for (const e of GL) (by[(e[0].type || 'wash') + (e[0].k < 0.35 ? 'a' : e[0].k > 0.7 ? 'c' : 'b')] ??= []).push(e);
  for (const l of Object.values(by)) { const k = l.reduce((t, e) => t + e[0].k, 0) / l.length; let m0; const out = K.item('Quầng sáng', () => { for (const [o, a] of l) { const m = K.glow(...a, { st: 4, color: glow, ...o, k }); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } }); out.forEach(m => { m.renderOrder = 3; m.receiveShadow = false; m.userData.glow = k; }); } });
K.light(4450, 1900, F + 2080, { i: 1.9, d: 6.5, color: LC }); K.light(6700, 2350, F + 2600, { i: 1.7, d: 5, color: LC }); K.light(2250, 2850, F + 900, { i: 1.3, d: 4.5, color: LC }); K.light(12250, 1500, F + 2150, { i: 1.3, d: 5, color: LC });
// ---------------- ổ, công tơ (dời khỏi lưng sofa và dàn nóng)
K.E.el('st', 4, 'x', 7915, -1, 1300, 400, 'ip'); K.E.el('st', 4, 'x', 5840, 1, 480, 600, 'ip');
K.E.el('st', 4, 'x', 11174, 1, 2010, 1300, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2900, 1500, 'hv');
K.item('Phễu thu nước inox 150 × 150', () => { for (const [x, y] of [[1200, 330], [1200, 2690], [13650, 330], [13650, 3000]]) { K.box(x - 75, x + 75, y - 75, y + 75, Z - 4, Z + 3, MAT.inox, N0); for (let i = 0; i < 5; i++) K.box(x - 55, x + 55, y - 54 + i * 24, y - 44 + i * 24, Z + 3, Z + 4, M.black, N0); } });
// ---------------- bóng tiếp xúc
{ let m0; K.on('san', () => K.item('Bóng chân đồ', () => { for (const [a, b, c, d] of [[7070, 7890, 1400, 3100], [6330, 6790, 1990, 2450], [2990, 4750, 2880, 3280], [3280, 3720, 2230, 2670], [4020, 4460, 2230, 2670], [3240, 3740, 1540, 2060], [4010, 4510, 1540, 2060], [6060, 6400, 1530, 1870], [5780, 6120, 2230, 2570], [7320, 7680, 3320, 3680], [5380, 6420, 2890, 3880], [6270, 6530, 290, 550], [1740, 4100, 260, 615], [2890, 5365, 3310, 3760], [1740, 2870, 2840, 3760], [4270, 5830, 240, 740], [12300, 13200, 250, 730], [11300, 13200, 3230, 3900], [11190, 11640, 1440, 1900]]) { const m = K.contact(4, a, b, c, d, 0.42, 19); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } })).forEach(m => { m.renderOrder = 2; m.receiveShadow = false; }); }

K.view(4, 'Vườn trước vào góc trà', 1420, 1480, [7900, 2250, 1250]);
K.view(4, 'Từ góc trà ra vườn', 7000, 950, [2300, 2650, 1050]);
K.view(4, 'Sân sau', 13640, 1500, [11500, 1850, 1080]);
K.spec({ title: 'Hồ sơ · Sân thượng trước và sau', style: 'Khu vườn màu ngọc đồng: tường, lam, giàn, chậu, vải cùng một dải xanh; nắng rơi qua lỗ tròn thành những đồng xu sáng quanh chiếc bàn hoa màu dâu.',
  palette: [['Ngọc đồng', T9.m, 'Tường, khung giàn, sofa'], ['Ngọc sẫm', T9.d, 'Len, bồn, thanh ngang'], ['Ngọc sáng', T9.l, 'Lam, ghế, đệm băng'], ['Ngọc phấn', T9.x, 'Lam sáng, tấm bước chân, gối'], ['Terrazzo ngọc', '#5e9785', 'Sàn'], ['Dâu chín (vật đối)', T9.c, 'Duy nhất bàn ăn hoa']],
  rows: [['Lan can, tường (giữ nguyên)', 'Bốn phía xây cao <b>1 200</b>. Mặt trong sơn ngoài trời ngọc đồng phối theo mẫu, len 90, gờ tròn 50 dưới đỉnh tường. Mặt ngoài giữ theo mặt tiền.'],
    ['Chắn an toàn hai bên', 'Lam đứng nhôm 34 × 32, 6 sắc ngọc, khe ≤ 95, thanh ngang nằm phía ngoài. Chỗ thấp nhất <b>1 800</b> sau bồn cây, <b>2 100</b> sau quầy và ở sân sau. Cách mặt trong lan can trước và sau 600 không kê đồ, không đặt bồn.'],
    ['Sàn, thoát nước', 'Terrazzo xi măng hoặc porcelain nhám R11 600 × 600; vườn trước 4 tấm tròn Ø570 trên sỏi xanh. Dốc 1,5 % về 4 phễu 150 × 150, thêm lỗ tràn. Chống thấm 2 lớp, lên tường 300, ngâm thử 48 giờ.'],
    ['Giàn đục lỗ tháo lắp', 'Cột ống Ø100, dầm Ø96, tấm nhôm 6 đục lỗ tròn Ø64 – 180, 3 tấm 1 030 × 3 640, cao 2 650. <b>Phải hỏi phép xây dựng và kỹ sư kiểm tra</b> neo, gió giật, chống sét. Không che mưa.'],
    ['Cửa lấy sáng giếng trời', 'Trên lỗ <b>800 × 800</b> (x 5 500 → 6 300, y 3 020 → 3 820). Gờ bê tông dày 100, cao <b>250</b>; khe thoáng 170 có lá chớp, lưới côn trùng; khung thép dốc 5 %, <b>kính cường lực dán 2 lớp loại chịu được người bước lên</b>, kỹ sư tính dày. Rào lam đứng cố định cao <b>1 650</b> ba mặt, khe ≤ 95; cửa bảo trì có khoá.'],
    ['Bồn cây', 'GRC phủ men, góc tròn, đáy hở 50: 2 400 × 395 × 450, 2 475 × 480 × 450, 1 160 × 955 × 500. Đất nhẹ 250, lõi xốp. Ước tính <b>≈ 300 – 350 kg/m² khi no nước</b>: kỹ sư kết cấu phải xác nhận.'],
    ['Cây', 'Ô liu hoặc nguyệt quế cao ≈ 2 600, cỏ lá dài, cúc bạc, bàng Singapore. Tưới nhỏ giọt hẹn giờ.'],
    ['Góc ăn', 'Bàn hoa 8 cánh Ø1 160 × 740 composite sơn dâu; băng bọt 1 800 × 430 cao ≈ 480; 2 ghế dải uốn.'],
    ['Quầy', '1 600 × 550 × 900 ốp gạch men 60 × 180, mặt terrazzo, chậu 400 × 310, vỉ nướng <b>điện</b>; không dùng than hay gas dưới giàn.'],
    ['Góc trà dưới mái', 'Sofa bọt 1 860 × 860, bàn Ø640, 2 đôn Ø400. Phù điêu hoa 5 lớp 2 300 × 1 900 bằng nhôm hoặc GRC, neo inox. Lối từ cửa tum ≥ 900.'],
    ['Sân sau', 'Bồn rau 900 × 500 × 600; dây phơi 3 sợi dài 1 930, cao 1 945; chậu bán nguyệt. Lam 1 900 × 660 × 1 700 che 4 dàn nóng: hãng duyệt độ hở, gió, tải khung.'],
    ['Đèn', '12 bóng 2 W IP65, 4 đèn nấm 3 W và 2 rọi cây IP67, 2 chỏm tường IP65, 2 ốp nổi 12 W, LED dây ≈ 13 m. 2 700 K. Ổ IP66, RCBO 30 mA.'],
    ['Bảo trì, chi phí', 'Vét phễu mỗi tháng; rửa tấm đục lỗ 2 lần/năm; siết neo mỗi 6 tháng; cất nệm khi mưa bão. Mức chi phí ước tính: <b>cao</b> (giàn, bồn GRC, chống thấm).']],
  note: '<b>Giếng trời:</b> không lát đè, không đặt đồ hay đi lên kính; thử ngâm và phun nước quanh gờ; đáy giếng cần phễu thu. <b>An toàn trẻ em:</b> ghế, đôn, bàn có thể bị kéo ra sát lan can; cần người lớn trông và cất đôn khi không dùng. Lối cửa tum hai phía (y 275 → 1 175) luôn để trống. Tải, gió và số máy lạnh là ước tính thiết kế, chưa phải tính toán kết cấu.',
  replaces: ['Ban công · sân thượng'] });
})(),
}
