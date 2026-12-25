{ ...(() => {
/* KIỂU 09 · ART DECO ĐƯƠNG ĐẠI, phần a: 01 khu xe · 03 bếp · 04 cầu thang · 08 ban công · 12 sân thượng. Từ vựng: STY.lib trong s09.js.
   lite(f, packs): chạy phòng với lưới nhẹ (trụ, tiện, hộp bo ít cạnh) rồi gộp các món cùng cụm theo vật liệu.
   packs = [[tên cụm, /tên món/, lớp ép (tuỳ chọn)]…]; món không tên khớp bằng "loose <lớp>". Không gộp tường trục A, tường, ký hiệu điện, quầng sáng, lưới lặp. */
const lite = (f, packs = []) => () => { const L = STY.lib, o = { cyl: K.cyl, lathe: K.lathe, round: K.round }, ball = L.ball, seen = new Set(); for (const k of [1, 2, 3]) for (const c of G[k].children) seen.add(c);
  K.cyl = (x, y, a, b, r, m, p = {}) => o.cyl(x, y, a, b, r, m, { ...p, seg: Math.min(p.seg ?? 28, r < 20 ? 10 : r < 70 ? 18 : r < 160 ? 26 : 40) });
  K.lathe = (x, y, z, p, m, seg = 32, q) => { const r = Math.max(...p.map(v => v[0])); return o.lathe(x, y, z, p, m, Math.min(seg, r < 45 ? 12 : r < 90 ? 18 : 30), q); };
  K.round = (x0, x1, y0, y1, z0, z1, r, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, r > 24 ? 2 : 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); };
  L.ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, r < 24 ? 8 : r < 70 ? 13 : 18, r < 24 ? 6 : r < 70 ? 9 : 12), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
  try { f(); } finally { Object.assign(K, o); L.ball = ball; }
  packs.forEach(([name, re, lay], pi) => { for (const k of [1, 2, 3]) { const by = new Map(); for (const c of [...G[k].children]) { if (seen.has(c) || !c.isMesh || c.isInstancedMesh || c.userData.glow || c.renderOrder || wallA.includes(c) || wallMesh.includes(c) || ELEC.includes(c) || !re.test(c.userData.name || 'loose ' + c.userData.layer)) continue; const key = c.material.uuid + c.castShadow + (lay || c.userData.layer); by.has(key) ? by.get(key).push(c) : by.set(key, [c]); }
    for (const l of by.values()) { const gs = l.map(c => { let q = c.geometry.clone(); c.updateMatrix(); q.applyMatrix4(c.matrix); if (q.index) q = q.toNonIndexed(); for (const a of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a); return q; }), c0 = l[0], pc = cur, pl = LAYER; cur = G[k]; LAYER = lay || c0.userData.layer; const m = new THREE.Mesh(gs.length > 1 ? mergeGeometries(gs) : gs[0], c0.material); m.castShadow = c0.castShadow; m.receiveShadow = true; m.userData.item = K.id + '-p' + pi + '-' + k; m.userData.name = name; l.forEach(c => c.removeFromParent()); cur.add(m); cur = pc; LAYER = pl; } } }); };
return {

'01': lite(() => {
// ================= 01 · KHU XE, CỔNG (x 0 → 5 300) =================
// Ý: sảnh rạp chiếu bóng thập niên 30. Mái hiên giật bậc có hàng cầu opal trên cửa chính, quạt đá khảm lớn trên sàn toả từ tim cửa (5 300, 1 935).
// Giữ nguyên công năng: 3 xe chéo 75° trục B (x 1 060 → 3 420); trước tủ điện x 3 700 và ổ sạc x 4 600 để trống; tủ giày 350, ghế, móc áo mưa ở trục A.
cur = G[1]; LAYER = 'xe1';
const L = STY.lib, M = K.M, F = K.F(1), C = K.CL(1), nc = { cast: false }, YA = 100, YB = 3920, H1 = 1100, HD = 2180, CLh = C - F, gold = M.brass, DY = 1935;
const ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 14, 9), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
const rb = (x0, x1, y0, y1, z0, z1, r, mat) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return m; };
const tb = (pts, r, mat, seg = 8) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(p)), false, 'catmullrom', 0.4), seg, r * S, 6), mat);
const dark = L.dark, coir = K.fabric('#6d5a4c', 16), leath = K.phy({ color: '#b98074', roughness: 0.55, side: THREE.DoubleSide });
const til = L.scallopTile({ w: 160, cols: ['#6f9393', '#587f81'], grout: '#d9c39a', rough: 0.3 });
K.wipe(1, 4400, 5300, 100, 470, ['khach1']); K.relight('gara', 1, 0, 5300, 0, 4020);

// ---- SÀN
const pav = K.tile({ w: 300, h: 300, joint: 3, base: '#cbbfb5', grout: '#9d928a', nx: 6, ny: 6, vary: 0.03, rough: 0.85 });
K.floor(1, 360, 5300, 210, 3810, pav); K.floor(1, 0, 240, 100, 3920, L.marbleB); K.floor(1, 240, 360, 100, 3920, dark, 1);
K.on('san', () => K.item('Viền đá đen, chỉ đồng', () => { for (const [a, b] of [[100, 210], [3810, 3920]]) K.box(360, 5300, a, b, F, F + 3, L.marbleB, nc); K.box(372, 5300, 226, 234, F + 3, F + 3.8, gold, nc); K.box(372, 5300, 3786, 3794, F + 3, F + 3.8, gold, nc); K.box(372, 380, 234, 3786, F + 3, F + 3.8, gold, nc); }));
K.on('san', () => K.item('Rãnh thu nước + nắp khe', () => { for (const x of [240, 354]) K.box(x, x + 6, YA, YB, F, F + 5, gold, nc); for (let y = YA + 8; y < YB - 8; y += 24) K.box(246, 354, y, y + 13, F + 1, F + 4.5, M.black, nc); }));
const secZ = (r0, r1, t0, t1, z0, z1, m) => K.ext('z', [...L.arc(5300, DY, r1, t0, t1, Math.ceil((t1 - t0) * 14)), ...L.arc(5300, DY, r0, t1, t0, Math.ceil((t1 - t0) * 14))], z0, z1, m, [], nc);
K.on('san', () => K.item('Quạt đá khảm bán kính 1 600, thảm chùi chân âm sàn', () => { const H = Math.PI / 2, n = 11, mats = [K.std({ color: '#efe4d8', roughness: 0.6 }), K.std({ color: '#c98f84', roughness: 0.6 }), K.std({ color: '#efe4d8', roughness: 0.6 }), K.std({ color: '#5b8486', roughness: 0.6 })];
  secZ(780, 1610, H, 3 * H, F + 3, F + 4, L.marbleB); for (let i = 0; i < n; i++) { const a = H + Math.PI * i / n, b = H + Math.PI * (i + 1) / n; secZ(830, 1500, a + 0.006, b - 0.006, F + 4, F + 5, mats[i % 4]); secZ(1512, 1560, a + 0.004, b - 0.004, F + 4, F + 5, gold); }
  secZ(2, 770, H, 3 * H, F + 3, F + 6, coir); for (const r of [770, 560, 350]) secZ(r, r + 12, H, 3 * H, F + 4, F + 7, gold); }));
const AN = 75 * Math.PI / 180, ux = Math.cos(AN), uy = Math.sin(AN), CX = [1300, 2100, 2900], CY = 2840;
K.on('san', () => K.item('Vạch ô đỗ xe', () => { for (const c of [900, 1700, 2500, 3300]) { const q = y => c + (y - CY) * ux / uy; K.ext('z', [[q(1960) - 7, 1960], [q(1960) + 7, 1960], [q(3780) + 7, 3780], [q(3780) - 7, 3780]], F + 3, F + 4, L.marbleB, [], nc); } }));

// ---- TƯỜNG: gạch vảy cá men xanh ngọc tới 1 100, trên là sơn hồng phấn + khung chỉ đồng
const TOP = 3400 - F;
const runs = [
  ['y', YA, 1, 220, 1000, TOP], ['y', YA, 1, 1000, 2400, CLh], ['y', YA, 1, 2700, 5300, CLh], ['y', 200, 1, 2400, 2700, CLh], ['x', 2400, -1, 100, 200, CLh], ['x', 2700, 1, 100, 200, CLh],
  ['y', YB, -1, 220, 1000, TOP], ['y', YB, -1, 1000, 2400, CLh], ['y', YB, -1, 2700, 5300, CLh], ['y', 3820, -1, 2400, 2700, CLh], ['x', 2400, -1, 3820, 3920, CLh], ['x', 2700, 1, 3820, 3920, CLh],
  ['x', 220, 1, 100, 525, 2600], ['x', 220, 1, 3495, 3920, 2600], ['x', 5300, -1, 100, 450, CLh], ['x', 5300, -1, 3420, 3920, CLh]];
const isA = q => q[0] === 'y' ? q[1] <= 200 : q[3] <= 200, wa0 = wallA.length;
K.on('tuongngan', () => { for (const A of [true, false]) { const o = K.item(A ? 'Sơn, gạch vảy cá trục A' : 'Sơn, gạch vảy cá trục B', () => {
  for (const [f, c, d, a0, a1, ht] of runs.filter(q => isA(q) === A)) { K.skin(1, f, c, d, a0, a1, 100, H1, til, [], 8); K.skin(1, f, c, d, a0, a1, H1, ht, M.p1, [], 4); }
  if (!A) K.skin(1, 'x', 5300, -1, 450, 3420, HD, CLh, M.p1, [], 4); });
  if (A) { wallA.length = wa0; wallA.push(...o); } } });
K.item('Len đá đen, gờ ngực ngà, khung chỉ đồng', () => { for (const [f, c, d, a0, a1] of runs) { L.wbox(f, c, d, a0, a1, F, F + 100, 0, 13, L.marbleB, nc); L.wbox(f, c, d, a0, a1, F + 100, F + 106, 0, 12, gold, nc); L.wbox(f, c, d, a0, a1, F + H1 - 6, F + H1 + 24, 0, 18, L.ivory, nc); L.wbox(f, c, d, a0, a1, F + H1 + 24, F + H1 + 30, 0, 24, gold, nc); }
  const fr = (c, d, a, b, z0 = 1230, z1 = 3040) => { L.frame('y', c, d, a, b, F + z0, F + z1, { step: 44, w: 6 }); L.frame('y', c, d, a + 34, b - 34, F + z0 + 34, F + z1 - 34, { step: 44, w: 3 }); };
  fr(YB - 4, -1, 1080, 2320); fr(YB - 4, -1, 2780, 3400); fr(YB - 4, -1, 3480, 3920); fr(YB - 4, -1, 4000, 5220); fr(YA + 4, 1, 1080, 2320); });

K.item('Nắp tủ điện 340 × 490, bản lề', () => { K.box(3530, 3870, 3884, 3894, F + 1255, F + 1745, L.teal); K.box(3530, 3870, 3894, 3916, F + 1255, F + 1262, L.ivory); L.frame('y', 3884, -1, 3552, 3848, F + 1277, F + 1723, { step: 22 }); L.fan('y', 3884, -1, 3700, F + 1430, 30, 118, { n: 7, mats: [gold], depths: [4], gap: 12 }); K.cyl(3700, 3876, F + 1396, F + 1412, 9, gold, { seg: 14 }); });

// ---- TRẦN: mâm giật ba bậc
K.ceil(1, 1000, 5300, 100, 3920, 3); K.on('tran', () => L.ceilTray(1160, 4560, 460, 3560, C - 3, { n: 3, t: 22, s: 110, r: 420 }));

// ---- MÁI HIÊN RẠP trên cửa chính
K.item('Mái hiên giật bậc kiểu rạp, hàng cầu opal', () => { const z0 = F + 2300, W = 5296;
  for (const [i, dep, a, b] of [[0, 560, 100, 3920], [1, 500, 100, 3920], [2, 430, 100, 3920]]) { K.box(W - dep, W, a, b, z0 + i * 46, z0 + i * 46 + 38, L.ivory); K.box(W - dep + 8, W, a, b, z0 + i * 46 + 38, z0 + i * 46 + 46, gold, nc); }
  K.box(W - 24, W, 100, 3920, F + HD + 6, z0, L.teal); const zt = z0 + 138, cap = C - 3;
  K.box(W - 20, W, 100, 3920, zt, cap, L.teal);
  L.flute('x', W - 20, -1, 100, 3920, zt, cap, L.teal, { pitch: 60, depth: 14 });
  for (const [hw, t, h] of [[1500, 60, 0.42], [1080, 100, 0.62], [660, 140, 0.82], [260, 190, 1]]) { const z1 = zt + (cap - zt) * h; K.box(W - t, W, DY - hw, DY + hw, zt, z1, hw === 260 ? L.ivory : L.teal); L.flute('x', W - t, -1, DY - hw, DY + hw, zt, z1 - 26, hw === 260 ? L.ivory : L.teal, { pitch: hw === 260 ? 52 : 70, depth: 12 }); K.box(W - t - 16, W, DY - hw - 4, DY + hw + 4, z1 - 26, z1 - 10, gold); } });
K.on('den', () => K.item('Hàng cầu opal dưới mái hiên', () => { for (let i = 0; i < 17; i++) { const y = 190 + i * (3640 / 16); K.cyl(4776, y, F + 2288, F + 2300, 30, gold, { seg: 16, cast: false }); L.ball(4776, y, F + 2264, 30, L.opal); } }));

// ---- TRỤC A: ghế, ba hốc nón, gương vòm, tủ giày
K.contact(1, 3330, 4460, 110, 440, 0.45);
K.item('Ghế thay giày 1 180 × 340, giá dép', () => { K.box(3300, 4480, 112, 444, F + 398, F + 424, L.marbleB); K.box(3300, 4480, 108, 448, F + 424, F + 432, gold);
  for (let i = 0; i < 8; i++) rb(3302 + i * 147 + 1, 3302 + (i + 1) * 147 - 1, 112, 448, F + 432, F + 486, 24, leath);
  for (const x of [3300, 4404]) { K.box(x, x + 76, 118, 430, F + 14, F + 398, L.ivory); L.flute('y', 430, 1, x, x + 76, F + 40, F + 398, L.ivory, { pitch: 25, depth: 7 }); K.box(x - 4, x + 80, 114, 442, F + 3, F + 40, L.marbleB); }
  for (let i = 0; i < 7; i++) K.box(3376, 4404, 146 + i * 39, 158 + i * 39, F + 150, F + 162, gold); });
const shoe = (x, y, mat, sole) => { for (const s of [0, 105]) { rb(x + s, x + s + 88, y, y + 255, F + 167, F + 187, 9, sole); rb(x + s + 5, x + s + 83, y + 130, y + 248, F + 183, F + 222, 17, mat); rb(x + s + 7, x + s + 81, y + 6, y + 150, F + 183, F + 246, 18, mat); } };
K.item('Giày dép', () => { shoe(3470, 150, L.clothI, M.ceramicW); shoe(3790, 146, L.velB, dark); shoe(4110, 150, L.velT, M.ceramicW); });
K.item('Bảng ngà ba hốc vòm để nón, móc đồng', () => { const c = 104, cx = 3890; L.wbox('y', c, 1, 3300, 4480, F + H1 + 30, F + 2200, 0, 14, L.ivory);
  for (const [hw, i] of [[590, 0], [410, 1], [230, 2]]) { L.wbox('y', c, 1, cx - hw, cx + hw, F + 2200 + i * 44, F + 2236 + i * 44, 0, 22 + i * 8, L.ivory); L.wbox('y', c, 1, cx - hw, cx + hw, F + 2236 + i * 44, F + 2244 + i * 44, 0, 26 + i * 8, gold); }
  for (const a of [3520, 3890, 4260]) { L.wall('y', L.archPts(a - 160, a + 160, F + 1560, F + 2130), c + 14, 1, 0, 3, L.velB); L.archFrame('y', c + 14, 1, a - 160, a + 160, F + 1560, F + 2130, 10, 12); L.fan('y', c + 17, 1, a, F + 1970, 26, 150, { n: 7, mats: [gold], depths: [3], gap: 12 });
    for (const [k, r, dz] of [[1, 290, 0], [0.8, 230, -26], [0.55, 160, -52]]) { K.ext('z', L.arc(a, c + 14, 168 * k, 0, Math.PI, 18, r), F + 1540 + dz, F + 1560 + dz, dz ? gold : L.marbleW); } }
  L.wbox('y', c + 14, 1, 3380, 4400, F + 1376, F + 1420, 0, 10, L.teal); L.wbox('y', c + 14, 1, 3380, 4400, F + 1420, F + 1425, 0, 13, gold); for (let i = 0; i < 6; i++) { const x = 3460 + i * 172; K.bar([x, 126, F + 1398], [x, 178, F + 1406], 11, 11, gold); ball(x, 182, F + 1407, 15, L.marbleB); } });
const glassH = K.phy({ color: '#1b1d1d', roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }); K.add2 = (g, m) => add(g, m);
const helmet = (x, y, z, mat, a) => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  K.lathe(0, 0, 0, [[104, 0], [118, 30], [128, 80], [126, 125], [108, 172], [70, 205], [28, 219], [0, 221]], mat, 28).scale.set(1.14, 1, 1);
  K.lathe(0, 0, 0, [[106, 0], [121, 0], [123, 14], [110, 14]], M.black, 28).scale.set(1.14, 1, 1);
  const v = K.add2(new THREE.SphereGeometry(131 * S, 24, 12, Math.PI * 0.68, Math.PI * 0.64, 0.95, 0.75), glassH); v.scale.set(1.16, 1, 1.02); v.position.copy(V3([4, 0, 78]));
  g.position.copy(V3([x, y, z])); g.rotation.y = a; cur = p0; };
K.item('Nón bảo hiểm', () => { const cc = (c, r = 0.35) => K.phy({ color: c, roughness: r, clearcoat: 0.5 }); helmet(3520, 262, F + 1560, cc('#f0e4d6'), Math.PI / 2 + 0.2); helmet(3890, 262, F + 1560, cc('#41696c'), Math.PI / 2); helmet(4260, 262, F + 1560, cc('#c58d83'), Math.PI / 2 - 0.2); });
// ---- phép quét tiết diện siêu elip dọc đường [x, z]: [x, z, nửa rộng, nửa dày] (y0: lệch ngang)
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
  const rc = K.std({ color: '#5f8486', roughness: 0.7 }), p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  loft([[4, 660, 226, 34], [4, 900, 205, 36], [0, 1200, 178, 38], [0, 1420, 160, 40], [0, 1520, 138, 36], [0, 1575, 84, 32], [0, 1610, 52, 34]], rc, { p: 2, sub: 2, n: 32, rip: 13 });
  loft([[-6, 1570, 60, 30], [-12, 1620, 84, 34], [-14, 1670, 74, 30], [-10, 1712, 30, 16]], rc, { p: 2, n: 18, sub: 2 });
  for (const s of [-1, 1]) loft([[-6, 930, 38, 24], [-4, 1120, 44, 28], [0, 1380, 46, 34], [0, 1490, 40, 32], [0, 1545, 20, 16]], rc, { p: 2, y0: s * 158, n: 14, sub: 2 }).rotation.x = s * -0.045;
  K.box(47, 51, -5, 5, 700, 1540, K.std({ color: '#c99a4e', roughness: 0.8 }));
  g.rotation.y = Math.PI / 2; g.position.copy(V3([2950, 178, F])); cur = p0;
});
K.item('Móc áo mưa, khay hứng nước, ống cắm ô', () => { L.wbox('y', 104, 1, 2790, 3230, F + 1676, F + 1724, 0, 12, L.ivory); L.wbox('y', 104, 1, 2790, 3230, F + 1724, F + 1730, 0, 15, gold); for (const x of [2830, 2950, 3080, 3190]) { K.bar([x, 116, F + 1700], [x, 184, F + 1708], 12, 12, gold); ball(x, 186, F + 1709, 15, L.marbleB); }
  K.box(2770, 3250, 112, 420, F + 3, F + 8, gold, nc); for (let x = 2790; x < 3236; x += 22) K.box(x, x + 9, 122, 410, F + 8, F + 14, M.black, nc);
  L.reed(3160, 235, F + 34, F + 470, 72, L.ivory, { pitch: 32, depth: 8 }); K.cyl(3160, 235, F + 14, F + 34, 84, L.marbleB); K.cyl(3160, 235, F + 470, F + 482, 82, gold, { open: true }); K.cyl(3160, 235, F + 482, F + 484, 74, dark, nc);
  K.cyl(3160, 235, F + 300, F + 800, 14, L.velB, { r2: 32 }); K.tube([[3160, 235, F + 790], [3160, 235, F + 950], [3160, 257, F + 985], [3160, 282, F + 965], [3160, 284, F + 925]], 10, gold, { seg: 14 }); });
K.contact(1, 4530, 5290, 110, 425, 0.5);
K.item('Tủ giày 790 × 345 × 1 100, mặt múi hồng, đá đen', () => L.cabinet('y', 104, 1, 4500, 5290, F + 3, F + 1100, 341, { mat: L.blush, top: 'B', r: 150, pitch: 42, plinth: 70, name: 'Tủ giày mặt múi' }));
K.item('Gương vòm tia nắng 500 × 860', () => L.sunArch('y', 104, 1, 4895, 500, F + 1230, F + 2090, { mats: [L.ivory, L.velB, L.ivory, L.tealD], n: 7, frame: L.ivory, fw: 22, glass: L.mirrorP }));
K.item('Khay chìa khoá, bình quạt', () => { L.tray(4690, 270, F + 1100, 92); K.tube([[4690, 280, F + 1112], [4720, 296, F + 1112], [4704, 310, F + 1112], [4680, 296, F + 1112]], 3, gold, { seg: 16, closed: true }); L.vase(5090, 250, F + 1100, { kind: 'fan', h: 200, mat: L.velT, rot: Math.PI }); });
K.contact(1, 480, 840, 250, 610, 0.45); L.pot(660, 430, F + 3, { r: 165, h: 480, mat: L.ivory }); L.palm(660, 430, F + 460, { h: 1050, r: 170, n: 14 });

// ---- XE MÁY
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
  for (const s of [-1, 1]) { const h = ball(578, s * 82, 742, 60, lens, [0.55, 1.15, 0.6]); h.rotation.x = s * 0.25; ball(560, s * 128, 640, 34, K.M.brass, [0.5, 0.9, 1.3]); }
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
const park = (name, cx, f) => { K.item(name, () => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g; f(); g.rotation.y = -AN; g.position.copy(V3([cx, CY, F + 3])); cur = p0; }); K.contact(1, cx - 760, cx + 760, CY - 130, CY + 130, 0.55, 7).rotation.z = -AN; };
park('Xe tay ga cổ điển hồng phấn', CX[2], () => vespa(paint('#e3b3a7'), K.std({ color: '#6e4936', roughness: 0.6 })));
park('Xe tay ga xanh ngọc', CX[1], () => scoot(paint('#4f797b', 0.35), K.std({ color: '#2a2422', roughness: 0.7 })));
park('Xe tay ga ngà', CX[0], () => scoot(paint('#e9dfd2'), K.std({ color: '#7d4a40', roughness: 0.65 })));

// ---- ĐÈN
const idl = (x, y, z, t) => { K.on('den', () => K.item('Đèn âm trần viền đồng', () => { K.cyl(x, y, z - 5, z, 52, gold, nc); K.cyl(x, y, z - 7, z - 4, 38, M.lamp, nc); })); K.rec('gara', 'spot', { x, y, txt: t }); };
for (const [x, y] of [[1700, 1000], [2900, 1000], [1700, 2900], [2900, 2900]]) idl(x, y, C - 72, 'đèn âm trần 9 W 3 000 K'); idl(3850, 760, C - 50, 'rọi ghế, hốc nón'); idl(3850, 3260, C - 50, 'rọi tủ điện, 4 000 K');
for (const [c, d] of [[104, 1], [3916, -1]]) { L.sconce('y', c, d, 660, F + 2080, { r: 130 }); K.rec('gara', 'wall', { x: 660, y: c, txt: 'vỏ sò opal 7 W 3 000 K, IP65' }); K.glow('y', c, d, 200, 1120, 1500, 3000, { type: 'pool', k: 0.42 }); }
K.rec('gara', 'strip', { x: 4776, y: DY, txt: 'mái hiên: 17 cầu opal 1,5 W 2 700 K, IP44' }); K.rec('gara', 'strip', { x: 3890, y: 126, txt: 'LED dưới ghế, 1,0 m' });
K.on('den', () => K.item('LED dưới ghế', () => K.box(3380, 4400, 126, 132, F + 388, F + 396, M.led, nc)));
K.glow('y', 112, 1, 3380, 4400, 110, 395, { k: 0.4 }); K.glow('y', 118, 1, 3300, 4480, 1140, 2180, { type: 'pool', k: 0.26 }); K.glow('y', 118, 1, 4500, 5290, 1140, 2280, { type: 'pool', k: 0.22 });
K.glow('x', 5262, -1, 120, 3900, 2440, 3240, { from: 'bottom', k: 0.4 }); K.glow('z', F + 8, 1, 4000, 5290, 500, 3400, { type: 'pool', k: 0.3 }); for (const x of [1700, 2900]) K.glow('z', F + 5, 1, x - 900, x + 900, 100, 1900, { type: 'pool', k: 0.15 });
K.glow('y', 3912, -1, 3300, 4100, 1130, 3000, { type: 'cone', k: 0.2 });
K.light(2300, 1500, C - 700, { i: 2.8, d: 7 }); K.light(4300, 1935, F + 2050, { i: 2.4, d: 5 }); K.light(4000, 900, F + 1250, { color: '#ffcf94', i: 0.7, d: 3 }); K.light(700, 2000, F + 2300, { i: 1.4, d: 5 });

K.view(1, 'Từ cổng nhìn vào', 420, 1250, [5300, 1800, 1230]);
K.view(1, 'Góc thay giày', 3950, 2850, [4250, 100, 1180]);
K.view(1, 'Ba xe và tủ điện', 4900, 700, [1900, 3300, 900]);
K.spec({ title: 'Hồ sơ · Khu xe, cổng', style: 'Về nhà như bước vào sảnh rạp thập niên 30: mái hiên giật bậc sáng đèn trên cửa, quạt đá khảm trải trước ngưỡng.',
  palette: [['P1 · Hồng phấn', '#f1ddd2', 'Tường trên 1 130'], ['Men xanh ngọc', '#6f9393', 'Gạch vảy cá chân tường'], ['Xanh ngọc xám', '#7f9c9c', 'Mái hiên'], ['Hồng phấn đậm', '#e6c6ba', 'Tủ giày'], ['Ngà', '#f5ece0', 'Bảng nón, gờ, khung gương'], ['Đá đen', '#1d2123', 'Viền sàn, len, mặt tủ'], ['Đồng xước', '#c99a4e', 'Chỉ, móc, đèn']],
  rows: [['Sàn', 'Gạch porcelain nhám 300 × 300 × ≥ 10, R11, ron 3 epoxy; viền đá đen nhám 110 và chỉ đồng. Dốc 1,5 % ra cổng.'],
    ['Quạt khảm trước cửa', 'Nửa hình quạt bán kính 1 610, 11 tia porcelain ngà, hồng, xanh cắt tia nước, nẹp đồng. Mọi viên phải nhám R11, phẳng mặt. Giữa là thảm sợi dừa bán kính 770 âm sàn.'],
    ['Rãnh thu nước', 'x 240 → 360, dài 3 820, nắp khe chịu tải xe máy, tháo được; có hố lắng cát.'],
    ['Tường', 'Gạch vảy cá men xanh ngọc rộng 160 tới cao 1 100, ron vàng cát epoxy; gờ ngực ngà 30 + đồng. Trên: sơn ngoại thất P1 #f1ddd2, phối theo mẫu, khung chỉ đồng hai nét góc giật bậc.'],
    ['Trần', 'Tấm chịu ẩm sơn P2, mâm giật 3 bậc × 22 bo góc, chỉ đồng.'],
    ['Mái hiên trong nhà', 'Trên cửa chính, nhô 560, đáy cao 2 300: khung thép hộp, mặt nhôm sơn ngà và xanh, 3 gờ, đỉnh giật bậc kiểu cao ốc. Neo vào dầm, cách đỉnh cánh cửa 120.'],
    ['Chỗ để 3 xe', 'Ô chéo 75°, bước 800, x ≈ 1 060 → 3 420. Lối giữa ≈ 1 450. Trước tủ điện (x 3 700) và ổ sạc xe (x 4 600) để trống ≈ 1 100.'],
    ['Tủ giày', '790 × 345 × 1 100, hai đầu bo, mặt múi hồng, mặt đá đen. Khe thoáng giấu sau múi và dưới đáy; không nhô quá y 450.'],
    ['Ghế, hốc nón, gương', 'Ghế 1 180 × 340 cao 486, giả da ngoài trời, giá dép nan đồng. Ba hốc vòm 320 × 570 có đế nón sâu 290 ở cao 1 560; 6 móc cao 1 400. Gương vòm 500 × 860.'],
    ['Áo mưa, ô', 'Thanh 4 móc cao 1 700, khay hứng nước 480 × 300, ống ô múi.'],
    ['Đèn', '4 đèn âm trần 9 W, 2 đèn rọi 7 W (tủ điện 4 000 K), 17 cầu opal 1,5 W IP44 ở mái hiên, 2 đèn vỏ sò IP65 ngoài sân, LED dưới ghế. 2 700 – 3 000 K, có cảm biến.'],
    ['Bảo trì, chi phí', 'Vớt cát rãnh mỗi tháng; lau đồng bằng khăn khô, nên dùng inox mạ màu đồng ở chỗ hay ướt. Mức chi phí ước tính: trung bình – cao (mái hiên, quạt khảm).']],
  note: 'Cánh cửa chính phía trục A khi mở 90° sát trước tủ giày ≈ 40: hằng ngày mở cặp cánh phía trục B. Tủ điện có nắp trang trí mở bản lề 180°, dán nhãn "Tủ điện", không khoá, không kê đồ phía trước.' });
}, [['Ba xe tay ga', /^Xe tay ga/], ['Ghế thay giày, bảng ba hốc nón', /^(Ghế thay|Giày dép|Bảng ngà|Nón)/], ['Tủ giày, gương vòm', /^(Tủ giày|Gương vòm|Khay chìa)/], ['Móc áo mưa, ống cắm ô', /^(Áo mưa|Móc áo)/], ['Đèn khu xe', /^(Đèn âm|Đèn tường|Hàng cầu|LED)/]]),

'03': lite(() => {
// ================= 03 · BẾP TẦNG 1 (x 10 970 → 13 818; hốc tủ lạnh x 10 020 → 10 970) =================
// Giữ thùng tủ, bồn, bếp từ, lò, tủ lạnh, khung cửa sau của khối BẾP TẦNG 1; thay toàn bộ mặt cánh, ốp, vòi, đèn, quạt.
// Dưới: xanh ngọc sâu mặt múi · trên: ngà khung chỉ đồng · ốp vảy cá hồng ngà · chụp hút mùi giật bậc · trục A: kệ vòm giấy vảy cá.
cur = G[1]; LAYER = 'bep';
const L = STY.lib, M = K.M, F = K.F(1), CL = K.CL(1), nc = { cast: false }, gold = M.brass;
const CT = F + 900, TK = F + 2400, PL = F + 100, GO = CT - 55, UZ = F + 1480, NZ0 = F + 1800, NZ1 = F + 2220, HZ = CT + 700;
const X0 = 10970, X1 = 13818, HT = CL - F;                       // HT: thông thủy 3 270
const same = (a, b) => Math.abs(a - b) < 3;
// gỡ đúng một khối theo 6 mặt (không đụng khối khác của hệ tủ)
const bbx = new THREE.Box3(), rmBox = (x0, x1, y0, y1, z0, z1) => { let n = 0; for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; bbx.setFromObject(o); const a = [bbx.min.x, bbx.max.x, Math.min(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), Math.max(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), bbx.min.y, bbx.max.y].map(v => v / S); if ([x0, x1, y0, y1, z0, z1].every((v, i) => same(v, a[i]))) { o.removeFromParent(); n++; } } if (n !== 1) console.error('r03 rmBox', x0, y0, z0, n); };

const rd = (x0, x1, y0, y1, z0, z1, q, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, q > 12 ? 3 : 1, Math.min(q * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); };   // khối bo cạnh ít lưới
// ---- gỡ mặt cánh cũ (mọi khối dùng vật liệu mặt cánh của khối bếp)
for (const o of [...G[1].children]) if (o.isMesh && o.userData.layer === 'bep' && [MAT.greige, MAT.walnutV].includes(o.material)) { bbx.setFromObject(o); if (bbx.min.x / S > 9990) o.removeFromParent(); }

// ---- 1. SÀN, TƯỜNG, TRẦN
K.floor(1, X0, X1, 100, 3920, M.floorT1); K.floor(1, 10020, X0, 1270, 3920, M.floorT1);
K.on('san', () => { K.box(13800, 13842, 275, 1310, F, F + 6, L.marbleB, nc); K.item('Viền sàn đá đen, chỉ đồng', () => { const R = (x0, x1, y0, y1, w, m, h) => { K.box(x0, x1, y0, y0 + w, F, F + h, m, nc); K.box(x0, x1, y1 - w, y1, F, F + h, m, nc); K.box(x0, x0 + w, y0 + w, y1 - w, F, F + h, m, nc); K.box(x1 - w, x1, y0 + w, y1 - w, F, F + h, m, nc); }; R(11130, 12640, 1270, 3080, 60, L.marbleB, 4); R(11204, 12566, 1344, 3006, 8, gold, 4.2); }); });
const RAIL = 1050, tealP = K.paintMat('#8faaa8');
K.item('Tấm hậu hốc tủ lạnh', () => { K.box(10022, X0, 3914, 3919, F, 2188, L.dark, nc); K.box(10962, 10968, 3822, 3914, F, 2188, L.dark, nc); });
K.skin(1, 'y', 100, 1, 11270, 13720, RAIL, HT, M.p1); K.skin(1, 'y', 100, 1, 11270, 13720, 0, RAIL, tealP);
for (const [a, b] of [[X0, 11270], [13720, X1]]) K.skin(1, 'y', 200, 1, a, b, 0, HT, M.p1);
K.skin(1, 'x', X0, -1, 100, 204, 0, HT, M.p1); K.skin(1, 'x', 11270, 1, 104, 204, 0, HT, M.p1); K.skin(1, 'x', 13720, -1, 104, 204, 0, HT, M.p1);
K.skin(1, 'x', X1, -1, 204, 1995, 0, HT, M.p1, [[275, 1995, 0, 2230]]);
const bh = (f, c, d, a, b) => { K.skin(1, f, c, d, a, b, 2410, HT, M.p1, [], 3, 'tran'); K.on('tran', () => L.wbox(f, c, d, a, b, TK, TK + 10, 0, 6, gold, nc)); };
bh('y', 3570, -1, 11380, 13468); bh('y', 3230, -1, X0, 11380); bh('x', 13468, -1, 1995, 3570); bh('x', 11380, 1, 3230, 3570); bh('y', 1995, -1, 13468, X1); bh('x', X0, -1, 3230, 3920);
K.ceil(1, X0, X1, 100, 3920, 2);
K.on('tran', () => K.item('Gờ trần giật bậc', () => { for (const [t, h] of [[70, 22], [44, 44], [20, 66]]) { K.box(11270, 13720, 104, 104 + t, CL - h, CL - 2, M.p2, nc); K.box(11384, 13465, 3567 - t, 3567, CL - h, CL - 2, M.p2, nc); K.box(13465 - t, 13465, 1992, 3567, CL - h, CL - 2, M.p2, nc); } K.box(11270, 13720, 174, 180, CL - 5, CL - 1, gold, nc); K.box(11384, 13395, 3491, 3497, CL - 5, CL - 1, gold, nc); K.box(13389, 13395, 1992, 3497, CL - 5, CL - 1, gold, nc); }));
L.skirting(F + 3, [['y', 104, 1, 11270, 13720], ['y', 204, 1, X0, 11282], ['y', 204, 1, 13708, X1], ['x', 11274, 1, 104, 204], ['x', 13716, -1, 104, 204]]);
K.item('Chỉ đồng tường trục A', () => { L.wbox('y', 104, 1, 11274, 13716, F + RAIL - 4, F + RAIL + 20, 0, 16, L.ivory, nc); L.wbox('y', 104, 1, 11274, 13716, F + RAIL + 20, F + RAIL + 26, 0, 20, gold, nc);
  for (const [a, b] of [[11330, 11780], [11850, 13150], [13220, 13660]]) L.frame('y', 104, 1, a, b, F + 190, F + 960, { step: 26 }); for (const [a, b] of [[11330, 11790], [13210, 13660]]) L.frame('y', 104, 1, a, b, F + 1160, F + 2960, { step: 38 }); });

// ---- 2. ỐP BẾP: gạch vảy cá hồng ngà, ron vàng cát
const til = L.scallopTile({ w: 116, cols: ['#e8c0b4', '#f3e2d7'], grout: '#cfa765', rough: 0.22 }); til.map.offset.y = -CT / 928;
{ const l = 'bep', t = 8; K.skin(1, 'y', 3900, -1, 11380, 13720, 900, 1480, til, [], t, l); K.skin(1, 'x', 13720, -1, 3820 - t, 3892, 900, 1480, til, [], t, l); K.skin(1, 'y', 3820, -1, 13712, 13790, 900, 1480, til, [], t, l); K.skin(1, 'x', 13798, -1, 1995, 3812, 900, 1480, til, [], t, l); K.skin(1, 'x', 13798, -1, 1995, 2970, 1480, 1600, til, [], t, l);
  K.item('Nẹp đồng ốp bếp', () => { K.box(13788, X1, 1991, 1996, CT, HZ + 40, gold, nc); K.box(13709, 13715, 3809, 3815, CT, UZ, gold, nc); K.box(11380, 13712, 3885, 3892, CT, CT + 5, gold, nc); K.box(13783, 13790, 1996, 3812, CT, CT + 5, gold, nc); }); }

// ---- 3. MẶT CÁNH MỚI
const half = (f, c, d, a, z, r, t0, t1) => L.wall(f, L.arc(a, z, r, t0, t1, 16), c, d, 0, 9, gold), PI = Math.PI, ivF = L.ivory, tD = L.tealD;
const lowF = (f, c, d, a0, a1, z0, z1, m = tD, pull = 0) => { a0 += 2; a1 -= 2; z0 += 2; z1 -= 2; L.wbox(f, c, d, a0, a1, z0, z1, 0, 14, m); if (z1 - z0 > 180 && a1 - a0 > 60) { L.flute(f, c + d * 14, d, a0 + 2, a1 - 2, z0 + 34, z1 - 46, m, { pitch: 37, depth: 9, seg: 4 }); L.wbox(f, c, d, a0, a1, z1 - 44, z1, 0, 22, m); L.wbox(f, c, d, a0, a1, z0, z0 + 30, 0, 22, m); L.wbox(f, c, d, a0, a1, z1 - 47, z1 - 43, 0, 24, gold, nc); L.wbox(f, c, d, a0, a1, z0 + 30, z0 + 34, 0, 24, gold, nc); }
  if (pull) { const a = pull === 'c' ? (a0 + a1) / 2 : pull > 0 ? a1 : a0; pull === 'c' ? half(f, c + d * 22, d, a, z1 - 47, 46, PI, 2 * PI) : half(f, c + d * 22, d, a, z1 - 160, 58, pull > 0 ? PI / 2 : -PI / 2, pull > 0 ? 1.5 * PI : PI / 2); } };
const upF = (f, c, d, a0, a1, z0, z1, side = 0, m = ivF) => { a0 += 2; a1 -= 2; z0 += 2; z1 -= 2; L.wbox(f, c, d, a0, a1, z0, z1, 0, 20, m); const g = Math.min(44, (a1 - a0) * 0.16); if (z1 - z0 > 260) { L.frame(f, c + d * 20, d, a0 + g, a1 - g, z0 + g, z1 - g, { step: 24, w: 5 }); L.frame(f, c + d * 20, d, a0 + g + 20, a1 - g - 20, z0 + g + 20, z1 - g - 20, { step: 24, w: 2.5 }); }
  if (side) half(f, c + d * 20, d, side > 0 ? a1 : a0, z0 + 130, 40, side > 0 ? PI / 2 : -PI / 2, side > 0 ? 1.5 * PI : PI / 2); };
K.item('Tủ dưới xanh ngọc sâu, mặt múi', () => { L.wbox('y', 3250, -1, 11382, 11418, PL + 2, GO - 2, 0, 20, tD); lowF('y', 3250, -1, 11420, 11970, PL, GO, tD, 1); lowF('y', 3250, -1, 11970, 12520, PL, GO, tD, -1); lowF('y', 3250, -1, 12520, 12970, PL, GO, tD, 'c'); lowF('y', 3250, -1, 12970, 13230, PL, GO);
  lowF('x', 13250, -1, 1920, 2200, PL, GO, tD, 'c'); lowF('x', 13250, -1, 2200, 2840, PL, F + 200); for (const [a, b] of [[PL, F + 360], [F + 360, F + 590], [F + 590, GO]]) lowF('x', 13250, -1, 2840, 3230, a, b, tD, 'c');
  K.box(11380, 13230, 3248.5, 3250, GO, CT - 20, gold, nc); K.box(13248.5, 13250, 1920, 3250, GO, CT - 20, gold, nc); K.box(11380, 13212, 3207, 3210, CT - 19, CT - 13, gold, nc); });
K.item('Khối tủ thấp hồng múi, mặt đá', () => { const m = L.blush; lowF('x', 12785, -1, 1310, 1920, F + 60, CT - 20, m); lowF('y', 1900, 1, 12765, 13230, F + 60, CT - 20, m); lowF('y', 1330, -1, 12765, 13300, F + 60, CT - 20, m, 1); lowF('y', 1330, -1, 13300, 13818, F + 60, CT - 20, m, -1); K.box(12763, 13230, 1308, 1922, F + 3, F + 60, L.marbleB); K.box(13230, 13818, 1308, 1330, F + 3, F + 60, L.marbleB); K.box(12761, 13818, 1306, 1310, CT - 19, CT - 13, gold, nc); K.box(12761, 12765, 1306, 1920, CT - 19, CT - 13, gold, nc); });
K.item('Tủ trên ngà, khung chỉ đồng', () => { upF('y', 3590, -1, 11380, 11930, UZ, TK, 1); upF('y', 3590, -1, 11930, 12480, UZ, TK, -1); upF('y', 3590, -1, 12480, 12900, UZ, TK, -1); upF('y', 3590, -1, 12900, 13460, UZ, NZ0); upF('y', 3590, -1, 12900, 13460, NZ1, TK); upF('y', 3590, -1, 13460, 13720, UZ, TK); K.box(13720, 13798, 3570, 3820, UZ, TK, ivF);
  upF('x', 13488, -1, 2970, 3270, UZ, TK, 1); upF('x', 13488, -1, 3270, 3570, UZ, TK, -1); K.box(13468, 13488, 1995, 2070, HZ, TK, ivF); K.box(13466, 13816, 1990, 1996, HZ, TK, ivF); K.box(13470, 13790, 2966, 2971, UZ, HZ, ivF); });
K.item('Chụp hút mùi giật bậc', () => { const a = 2070, b = 2970, c = 13488, z0 = HZ + 40; L.wbox('x', c, -1, a, b, z0, TK, 0, 16, ivF); const Z = [z0, z0 + 70, z0 + 140, z0 + 210, TK], T = [62, 48, 34, 20]; for (let i = 0; i < 4; i++) { const e = i * 26 * (i < 3 ? 1 : 0); L.wbox('x', c, -1, a + e, b - e, Z[i], Z[i + 1] - 8, 0, T[i], ivF); L.wbox('x', c, -1, a + e, b - e, Z[i + 1] - 8, Z[i + 1], 0, T[i] + 3, gold); }
  L.flute('x', c - 20, -1, a + 70, b - 70, Z[3] + 6, TK - 12, ivF, { pitch: 58, depth: 13 }); });
K.item('Tủ cao, hốc tủ lạnh xanh ngọc xám', () => { const m = L.teal; upF('y', 3250, -1, 10970, 11380, PL, F + 1250, 0, m); upF('y', 3250, -1, 10970, 11380, F + 1250, TK, 0, m); K.box(10970, 10990, 3230, 3820, F, PL, m); K.box(10966, 10970, 3230, 3820, F, TK, m); K.box(11272, 11380, 3821, 3919, PL, TK, m); K.box(11380, 11383, 3230, 3590, CT, TK, m); K.box(10000, 10020, 3210, 3920, F, 1975, m); upF('y', 3230, -1, 10020, 10495, F + 1880, 2190, 0, m); upF('y', 3230, -1, 10495, 10970, F + 1880, 2190, 0, m);
  for (const [z, s] of [[F + 1250, 1], [F + 1250, -1]]) half('y', 3230, -1, 11175, z + s * 4, 84, s > 0 ? 0 : PI, s > 0 ? PI : 2 * PI); });

// ---- 4. BỒN, VÒI ĐỒNG, THANH TREO
rmBox(11380, 13720, 3250, 3920, PL, GO); rmBox(11380, 13720, 3270, 3920, GO, CT - 20);
K.wipe(1, 11900, 12040, 3600, 3870, ['bep'], 895, 1260);
K.item('Thùng tủ dưới trục B', () => { const m = MAT.greigeIn, b = CT - 221;
  for (const [a, c] of [[11380, 11469], [12471, 13720]]) { box(a, c, 3250, 3920, PL, GO, m); box(a, c, 3270, 3920, GO, CT - 20, m); }
  box(11469, 12471, 3250, 3920, PL, b, m); box(11469, 12471, 3250, 3329, b, GO, m); box(11469, 12471, 3270, 3329, GO, CT - 20, m); box(11469, 12471, 3781, 3920, b, CT - 20, m); });
{ const X = 11970, Y = 3835;
K.item('Vòi cầu đồng hai tay vặn', () => { for (const s of [-1, 1]) { K.cyl(X + s * 100, Y, CT, CT + 10, 30, gold); K.cyl(X + s * 100, Y, CT + 10, CT + 92, 13, gold); K.cyl(X + s * 100, Y, CT + 92, CT + 104, 20, L.ivory); K.bar([X + s * 100 - 38, Y, CT + 112], [X + s * 100 + 38, Y, CT + 112], 11, 11, gold); K.bar([X + s * 100, Y - 38, CT + 112], [X + s * 100, Y + 38, CT + 112], 11, 11, gold); }
  K.bar([X - 100, Y, CT + 62], [X + 100, Y, CT + 62], 20, 20, gold); K.cyl(X, Y, CT + 50, CT + 78, 22, gold); const p = [[X, Y, CT + 78], [X, Y, CT + 270]]; for (let i = 1; i <= 8; i++) { const a = PI * i / 8; p.push([X, Y - 100 + 100 * Math.cos(a), CT + 270 + 100 * Math.sin(a)]); } p.push([X, Y - 200, CT + 240]); K.tube(p, 12, gold, { seg: 50 }); K.cyl(X, Y - 200, CT + 215, CT + 245, 17, gold); K.cyl(X + 210, Y, CT, CT + 110, 30, L.marbleB); K.cyl(X + 210, Y, CT + 110, CT + 120, 31, gold); K.tube([[X + 210, Y, CT + 118], [X + 210, Y, CT + 150], [X + 210, Y - 50, CT + 150]], 5, gold, { seg: 10 }); }); }
K.item('Giá ráo + ngăn bồn', () => { for (let i = 0; i < 11; i++) { const x = 11500 + i * 27; bar([x, 3322, CT + 5], [x, 3788, CT + 5], 9, 9, MAT.inox); } for (const y of [3345, 3765]) rd(11492, 11780, y - 9, y + 9, CT, CT + 11, 4, gold);
  for (const x of [11720, 12220]) { K.cyl(x, 3555, CT - 207, CT - 203, 55, MAT.inox); K.cyl(x, 3555, CT - 203, CT - 201, 34, MAT.steel); } });
K.item('Thanh treo đồng, khăn, muôi', () => { const z = F + 1405, y = 3868; K.tube([[11480, y, z], [12000, y, z], [12520, y, z]], 7, gold, { seg: 4 }); for (const x of [11480, 12000, 12520]) { K.bar([x, 3892, z], [x, y, z], 10, 10, gold); L.ball(x, y, z, 13, gold); }
  rd(11540, 11740, y - 12, y - 8, z - 290, z + 9, 2, L.clothB); rd(11545, 11735, y + 8, y + 12, z - 230, z + 9, 2, L.clothB); rd(11540, 11740, y - 12, y + 12, z + 7, z + 11, 2, L.clothB); K.box(11540, 11740, y - 13, y - 8, z - 262, z - 246, gold, nc);
  for (const [x, w] of [[12300, 26], [12375, 32], [12450, 22]]) { K.bar([x, y - 6, z - 8], [x, y - 6, z - 200], 10, 7, gold); L.ball(x, y - 8, z - 232, w + 6, gold, [1, 0.3, 1.2]); } });

// ---- 5. BÀN THỜ ÔNG TÁO
K.wipe(1, 12960, 13400, 3690, 3890, ['bep'], 1825, 2070);
K.item('Bàn thờ ông Táo', () => { const x = 13180, z = NZ0 + 25, red = K.std({ color: '#b04a3c', roughness: 0.6 }); K.box(12902, 13458, 3890, 3899, NZ0 + 2, NZ1 - 2, red, nc); L.fan('y', 3890, -1, x, NZ0 + 120, 90, 262, { n: 11, mats: [gold], depths: [4], gap: 12 }); L.frame('y', 3570, -1, 12903, 13457, NZ0 + 2, NZ1 - 2, { step: 0, w: 8, t: 6 });
  rd(x - 85, x + 85, 3850, 3878, z, z + 22, 4, M.walnut); rd(x - 66, x + 66, 3860, 3872, z + 22, z + 215, 5, red); K.box(x - 48, x + 48, 3857, 3860, z + 48, z + 192, gold, nc); for (const [w, h] of [[80, 0], [58, 16], [34, 32]]) K.box(x - w, x + w, 3856, 3876, z + 212 + h, z + 226 + h, gold);
  K.lathe(x, 3770, z, [[0, 0], [38, 0], [40, 8], [58, 34], [62, 62], [56, 78], [62, 86], [56, 86], [50, 76], [0, 72]], M.ceramicW); for (const [d, h] of [[-9, 165], [0, 185], [9, 160]]) K.cyl(x + d, 3770, z + 70, z + h, 1.6, red, { seg: 6 });
  for (const s of [-1, 1]) { L.vase(x + s * 170, 3790, z, { h: 125, mat: M.ceramicW }); K.lathe(x + s * 100, 3725, z, [[0, 0], [14, 0], [24, 26], [21, 26], [12, 6], [0, 5]], M.ceramicW, 20); for (let i = 0; i < 6; i++) L.ball(x + s * 170 + Math.cos(i * 2.4) * 20, 3790 + Math.sin(i * 2.4) * 16, z + 140 + (i % 3) * 13, 13, i % 2 ? gold : red); } });

// ---- 6. QUẠT TRẦN Ø1 100 CÓ ĐÈN
const QX = 12200, QY = 2150, QZ = CL - 280;
K.wipe(1, 11600, 12800, 1550, 2750, ['bep'], 2650, 3300); K.on('tran', () => L.medallion(QX, QY, CL, 400));
K.item('Quạt trần Ø1 100, bầu đồng giật bậc', () => { K.lathe(QX, QY, CL - 74, [[14, 0], [30, 2], [30, 14], [52, 14], [52, 30], [76, 30], [76, 44], [0, 44]], gold); K.cyl(QX, QY, QZ + 60, CL - 60, 11, gold); K.lathe(QX, QY, QZ - 34, [[0, 0], [116, 0], [116, 24], [98, 24], [98, 48], [78, 48], [78, 70], [54, 70], [54, 92], [16, 92], [0, 104]], gold, 40);
  const sh = new THREE.Shape(); sh.moveTo(0.095, -0.03); sh.lineTo(0.2, -0.062); sh.lineTo(0.47, -0.07); sh.quadraticCurveTo(0.55, -0.06, 0.55, 0); sh.quadraticCurveTo(0.55, 0.06, 0.47, 0.07); sh.lineTo(0.2, 0.062); sh.lineTo(0.095, 0.03); sh.closePath();
  for (let i = 0; i < 4; i++) for (const [m, s, dz] of [[L.ivory, 1, 0], [gold, 0.16, 8.5]]) { const g = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false, curveSegments: 12 }); g.scale(1000 * S * (s < 1 ? 0.9 : 1), 1000 * S * s, 1000 * S); g.rotateX(-PI / 2 + 0.18); g.rotateY(i * PI / 2 + 0.42); const o = add(g, m); o.position.copy(V3([QX, QY, QZ + 14 + dz])); } });

// ---- 7. TRỤC A: kệ đứng ăn sáng + kệ vòm
const LX0 = 11750, LX1 = 13250, AC = 12500;
K.item('Kệ đứng ăn sáng 1 500 × 200, mặt đá', () => { const z = F + RAIL + 26; K.ext('z', [[LX0, 104], [LX1, 104], ...L.arc(LX1 - 80, 224, 80, 0, PI / 2, 8), ...L.arc(LX0 + 80, 224, 80, PI / 2, PI, 8)], z, z + 24, L.marbleW); K.ext('z', [[LX0 + 8, 104], [LX1 - 8, 104], ...L.arc(LX1 - 80, 224, 72, 0, PI / 2, 8), ...L.arc(LX0 + 80, 224, 72, PI / 2, PI, 8)], z - 8, z, gold);
  for (const x of [11940, AC, 13060]) for (const [t, h] of [[170, 26], [130, 60], [90, 100], [50, 150]]) K.box(x - 22, x + 22, 104, 104 + t, z - 8 - h, z - 8, L.ivory); });
K.item('Kệ vòm 1 200 × 1 130, giấy vảy cá', () => { const z0 = F + RAIL + 52, z1 = F + 2230, c = 104; L.wall('y', L.archPts(AC - 600, AC + 600, z0, z1, 36), c, 1, 0, 5, L.paperT); for (const [q, w, t] of [[0, 26, 30], [36, 20, 18]]) { L.archFrame('y', c, 1, AC - 600 - q, AC + 600 + q, z0, z1 + q, w, t, L.ivory); L.archFrame('y', c, 1, AC - 600 - q - w, AC + 600 + q + w, z0, z1 + q + w, 7, t + 3); }
  for (const [z, hw] of [[F + 1475, 594], [F + 1840, 548]]) { K.box(AC - hw, AC + hw, 109, 240, z, z + 16, L.ivory); K.box(AC - hw, AC + hw, 240, 244, z - 3, z + 19, gold); K.box(AC - hw + 20, AC + hw - 20, 114, 122, z - 6, z, M.led, nc); } });
const bowl = (x, y, z, r, h, m) => K.lathe(x, y, z, [[0, 0], [r * 0.42, 0], [r * 0.45, h * 0.1], [r * 0.85, h * 0.55], [r, h], [r * 0.95, h], [r * 0.78, h * 0.55], [r * 0.35, h * 0.16], [0, h * 0.14]], m);
const jar = (x, y, z, r, h, m, lid) => { K.lathe(x, y, z, [[0, 0], [r * 0.9, 0], [r, h * 0.06], [r, h * 0.92], [r * 0.93, h], [0, h]], m); K.cyl(x, y, z + h, z + h + 14, r * 0.96, lid); K.sphere(x, y, z + h + 22, 10, lid); };
K.item('Gốm, ly trên kệ vòm', () => { const a = F + 1491, b = F + 1856, iv = L.ivory, tl = L.tealD; for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) bowl(AC + s * 480, 178, a + i * 18, 62, 52, i % 2 ? iv : L.blush); jar(AC + s * 330, 178, a, 46, 120, tl, gold); jar(AC + s * 215, 178, a, 38, 84, iv, gold); L.vase(AC + s * 380, 178, b, { kind: 'step', h: 170, mat: s > 0 ? L.velB : L.velI }); K.lathe(AC + s * 220, 178, b, [[0, 0], [28, 0], [28, 4], [4, 8], [4, 62], [36, 96], [40, 116], [36, 116], [32, 98], [0, 66]], gold, 20); }
  L.vase(AC, 176, a, { kind: 'fan', h: 220, mat: L.velB, rot: PI }); K.lathe(AC, 180, b, [[0, 0], [58, 0], [78, 60], [80, 110], [50, 180], [30, 210], [34, 236], [28, 236], [24, 210], [0, 190]], tl); K.cyl(AC, 180, b + 84, b + 90, 81, gold, { open: true });
  const q = F + RAIL + 50; for (const x of [12180, 12800]) { K.lathe(x, 200, q, [[0, 0], [40, 0], [64, 9], [62, 12], [38, 4], [0, 4]], M.ceramicW); K.lathe(x, 200, q + 5, [[0, 0], [24, 0], [36, 28], [38, 60], [34, 60], [31, 26], [0, 10]], L.blush); } });
K.item('Ghế đôn cao 720, đệm nhung', () => { for (const x of [12180, 12800]) { const y = 300; K.cyl(x, y, F + 3, F + 26, 148, L.marbleB, { seg: 40 }); K.cyl(x, y, F + 26, F + 34, 122, gold, { seg: 40 }); L.reed(x, y, F + 34, F + 640, 46, L.ivory, { pitch: 26, depth: 8 }); K.cyl(x, y, F + 640, F + 652, 118, gold, { seg: 40 }); K.lathe(x, y, F + 652, [[140, 0], [156, 12], [156, 48], [140, 66], [0, 72]], L.velB, 40); const t = add(new THREE.TorusGeometry(120 * S, 8 * S, 8, 40), gold); t.rotation.x = PI / 2; t.position.copy(V3([x, y, F + 250])); for (const a of [0.8, 2.37, 3.94, 5.51]) K.bar([x, y, F + 250], [x + 120 * Math.cos(a), y + 120 * Math.sin(a), F + 250], 8, 8, gold); } });
for (const x of [12180, 12800]) K.contact(1, x - 130, x + 130, 170, 430, 0.35);
K.item('Điều hoà treo tường', () => { const w = K.std({ color: '#f3e9df', roughness: 0.6 }); rd(12060, 12940, 104, 312, F + 2310, F + 2600, 26, w); K.box(12090, 12910, 296, 314, F + 2328, F + 2334, gold, nc); K.box(12100, 12900, 210, 300, F + 2308, F + 2311, L.dark, nc); });

// ---- 8. RÈM, MẶT ĐÁ
K.item('Rèm xếp lớp ngà, hộp rèm giật bậc', () => { const z = F + 2236; for (const [t, a, b] of [[74, 0, 34], [60, 34, 64], [44, 64, 90]]) K.box(13814 - t, 13814, 262, 1990, z + a, z + b - 5, L.ivory); for (const [t, a] of [[74, 34], [60, 64], [44, 90]]) K.box(13814 - t - 2, 13814, 262, 1990, z + a - 5, z + a, gold, nc);
  const rom = (a, b, d) => { const n = Math.round(d / 95); for (let i = 0; i < n; i++) K.box(13784 - i % 2 * 3, 13794, a, b, z - (i + 1) * d / n, z - i * d / n + 4, i === n - 1 ? L.clothB : L.clothI, nc); K.box(13782, 13796, a, b, z - d - 8, z - d, gold, nc); }; rom(1330, 1972, 430); rom(300, 1300, 110); });
K.item('Đồ trên mặt bếp', () => { jar(13610, 3730, CT, 60, 165, L.tealD, gold); jar(13475, 3780, CT, 50, 125, L.blush, gold); jar(13495, 3655, CT, 40, 85, L.ivory, gold); for (const [x, w, h, m] of [[12990, 250, 360, L.marbleW], [13070, 200, 270, M.walnut]]) { const g = K.ext('y', L.archPts(-w / 2, w / 2, 0, h), -9, 9, m); g.rotation.x = -0.17; g.position.copy(V3([x, x < 13000 ? 3815 : 3782, CT + 2])); }
  K.lathe(13690, 3300, CT, [[0, 0], [52, 0], [56, 150], [50, 150], [46, 16], [0, 14]], L.ivory); K.cyl(13690, 3300, CT + 70, CT + 78, 55, gold, { open: true }); for (const [dx, dy, h, m] of [[-20, 12, 300, gold], [14, -18, 320, M.walnut], [22, 20, 285, gold]]) { K.bar([13690 + dx * 0.6, 3300 + dy * 0.6, CT + 20], [13690 + dx * 1.7, 3300 + dy * 1.7, CT + h - 50], 9, 9, m); L.ball(13690 + dx * 1.9, 3300 + dy * 1.9, CT + h - 25, 27, m, [0.45, 1, 1.4]); }
  const o = K.std({ color: '#d58a4a', roughness: 0.6 }), l = K.std({ color: '#c9705f', roughness: 0.5 }); K.cyl(13060, 1610, CT, CT + 10, 62, gold); K.cyl(13060, 1610, CT + 10, CT + 70, 16, gold); K.lathe(13060, 1610, CT + 66, [[0, 0], [70, 6], [150, 40], [156, 50], [146, 48], [66, 16], [0, 12]], L.marbleW, 40); for (const [dx, dy, dz, c] of [[-50, 20, 112, o], [40, 45, 112, l], [30, -45, 112, o], [-35, -50, 112, l], [0, 5, 158, o]]) L.ball(13060 + dx, 1610 + dy, CT + dz, 37, c); });
L.pot(13690, 1720, CT, { r: 72, h: 130, mat: L.ivory }); K.plant(13690, 1720, CT + 110, { h: 210, r: 110, kind: 'fan', n: 40, l: [0.2, 0.36], trunk: false }); L.pot(13700, 1470, CT, { r: 60, h: 110, mat: L.tealD }); K.plant(13700, 1470, CT + 92, { h: 180, r: 105, kind: 'fine', n: 50, l: [0.24, 0.4] });
K.contact(1, 12790, 13800, 1340, 1900, 0.35);
K.item('Đáy máy hút mùi', () => { for (const [a, b] of [[2110, 2505], [2535, 2930]]) K.box(13520, 13770, a, b, HZ - 4, HZ, MAT.inox, nc); });

// ---- 9. ĐÈN
K.relight('bep', 1, X0, X1, 100, 3920);
{ const dls = [[11650, 700], [12550, 700], [13350, 700]], sps = [[11800, 2870], [12880, 2560], [12900, 2950]];
  K.on('den', () => { K.item('Đèn âm trần viền đồng', () => { for (const [x, y] of [...dls, ...sps]) { K.cyl(x, y, CL - 8, CL, 52, gold, nc); K.cyl(x, y, CL - 10, CL - 6, 36, M.lamp, nc); } });
    K.item('Đèn quạt opal giật tầng', () => { L.reed(QX, QY, QZ - 96, QZ - 36, 96, L.opal, { pitch: 24, depth: 7 }, nc); K.cyl(QX, QY, QZ - 104, QZ - 95, 100, gold, nc); L.reed(QX, QY, QZ - 140, QZ - 104, 60, L.opal, { pitch: 24, depth: 6 }, nc); K.cyl(QX, QY, QZ - 146, QZ - 140, 64, gold, nc); L.ball(QX, QY, QZ - 150, 24, L.opal); });
    K.item('LED dưới tủ', () => { K.box(11395, 13705, 3860, 3872, UZ - 9, UZ - 1, M.led, nc); K.box(13760, 13772, 2985, 3570, UZ - 9, UZ - 1, M.led, nc); K.box(12915, 13445, 3600, 3612, NZ1 - 8, NZ1, M.led, nc); for (const y of [2250, 2790]) K.cyl(13455, y, HZ - 3, HZ, 26, M.lamp, nc); }); });
  L.pendant(13060, 1610, F + 1760, CL, { r: 100, n: 3 });
  const c = '#ffd9ac'; K.glow('y', 3892, -1, 11390, 13710, 900, 1475, { k: 0.24, color: c }); K.glow('x', 13790, -1, 2080, 3810, 900, 1475, { k: 0.2, color: c }); K.glow('y', 112, 1, AC - 590, AC + 590, 1110, 1470, { k: 0.3 }); K.glow('y', 112, 1, AC - 590, AC + 590, 1495, 1835, { k: 0.3 }); K.glow('y', 3885, -1, 12910, 13450, 1800, 2210, { k: 0.45 }); K.glow('z', CT, 1, 12830, 13330, 1360, 1860, { type: 'pool', k: 0.16 });
  for (const [x, y] of dls) K.glow('z', F + 5, 1, x - 550, x + 550, y - 450, y + 450, { type: 'pool', k: 0.13 });
  K.light(QX, QY, QZ - 230, { i: 2.1, d: 5.5 }); K.light(12250, 3300, F + 1270, { i: 0.5, d: 2.4 }); K.light(13300, 2520, F + 1420, { i: 0.45, d: 2.2, color: '#ffe3bd' }); K.light(11500, 1500, F + 2150, { i: 1.4, d: 4.2 });
  K.KIT = [...dls.map(p => ['dl', ...p]), ['pendant', 13060, 1610], ['fan', QX, QY], ...sps.map(p => ['spot', ...p]), ['led', 0, 0], ['led2', 0, 0]]; tally('bep', 'den', K.KIT.length); K.rec('bep', 'strip', { txt: 'dưới hai kệ vòm trục A, 2,2 m' }); }

K.view(1, 'Từ thang vào bếp', 10800, 800, [12900, 2800, 1230]);
K.view(1, 'Bồn rửa, gạch vảy cá', 11900, 1500, [12350, 3900, 1200]);
K.view(1, 'Kệ vòm, ghế đôn', 12420, 2750, [12500, 100, 1300]);
K.spec({ title: 'Hồ sơ · Bếp tầng 1', style: 'Tủ dưới xanh ngọc múi đứng, tủ trên ngà khung chỉ đồng, gạch vảy cá hồng ôm góc nấu và một kệ vòm như tủ rượu khách sạn cũ.',
  palette: [['P1 · Hồng phấn', '#f1ddd2', 'Tường trên, hộp trên tủ'], ['Xanh ngọc sâu', '#41696c', 'Tủ dưới'], ['Ngà', '#f5ece0', 'Tủ trên, chụp hút mùi'], ['Hồng phấn đậm', '#e6c6ba', 'Khối tủ thấp'], ['Men hồng', '#e8c0b4', 'Gạch vảy cá'], ['Xanh ngọc xám', '#7f9c9c', 'Tủ cao, quanh tủ lạnh'], ['Đồng xước', '#c99a4e', 'Vòi, chỉ, tay nắm']],
  rows: [['Sàn', 'Gạch vân đá trắng chốt đen 600 × 600, R10, liền sảnh; vùng đứng nấu có viền đá đen 60 và chỉ đồng, lát phẳng mặt.'],
    ['Tường', 'P1 #f1ddd2 lau chùi được. Trục A tới 1 050: sơn #8faaa8 chống bẩn, khung chỉ đồng góc giật bậc, gờ ngực ngà. Màu phối theo mẫu.'],
    ['Trần', 'Thạch cao P2, gờ giật 3 bậc, chỉ đồng, phù điêu tia Ø800 quanh quạt. Trên tủ đóng hộp thạch cao từ cao 2 400.'],
    ['Ốp bếp', 'Gạch vảy cá men bóng rộng 116, hồng và ngà, ron epoxy vàng cát, cao 580. Nẹp đồng ở mép; mua dư 12 %. Sau bếp từ lau ngay khi nấu.'],
    ['Tủ dưới', 'MDF chống ẩm sơn PU, mặt múi 37, nẹp đồng trên dưới; rãnh gola lót đồng, tay nắm bán nguyệt. Mặt đá trắng vân xám dày 20, cao 900.'],
    ['Tủ trên, tủ cao', 'Đáy 1 480, đỉnh 2 400; ngà, khung chỉ đồng hai nét. Tủ cao xanh ngọc xám 410 × 590, tay nắm tròn đôi. Hộc ông Táo 560 × 420 có hậu quạt đồng.'],
    ['Chụp hút mùi', 'Giật 3 bậc che máy hút mùi âm 900; đáy cao 1 600, cách mặt bếp 700.'],
    ['Thiết bị (giữ nguyên)', 'Bếp từ đôi 730 × 430 · lò 60 · máy rửa bát 45 · tủ lạnh R ≤ 840 · bồn 2 hố 1 000 × 450. Vòi cầu đồng hai tay vặn, thanh treo đồng 1 040.'],
    ['Khối tủ thấp', '1 053 × 610 × 900, mặt múi hồng, chân đá đen, đúng vị trí cũ.'],
    ['Trục A', 'Kệ đứng đá trắng 1 500 × 200, mặt cao 1 100; kệ vòm 1 200 × 1 130, 2 đợt sâu 130; 2 đôn Ø312 cao 720 đế đá đen. Lối đi hẹp nhất cạnh khối tủ thấp ≈ 1 010.'],
    ['Quạt, đèn', 'Quạt 4 cánh ngà Ø1 100 có đèn opal 18 W, tâm (12 200, 2 150). 3 đèn âm trần 9 W, 3 đèn rọi 7 W, LED dưới tủ 10 W/m, LED kệ vòm, đèn thả ba cầu 7 W đáy 1 760. 3 000 K, CRI ≥ 90.'],
    ['Ổ cắm', 'Giữ vị trí cũ; nâng đế ổ 8 theo gạch. Ổ trục A x 12 000 nằm trong khung chỉ.'],
    ['Bảo trì, chi phí', 'Khe múi quét bằng cọ mềm, đồng lau khăn khô. Mức chi phí ước tính: cao (mặt múi, gạch vảy cá, vòi đồng).']],
  note: 'Kệ đứng và kệ vòm bắt vào tường gạch bằng tắc kê thép. Rèm cửa sổ cách bếp từ ≈ 160: chỉ dùng vải chống cháy, kéo lên khi nấu. Mặt múi cạnh lò phải là loại chịu nhiệt.',
  replaces: ['Bếp · vật liệu, thiết bị, đèn'] });
}, [['Hộp thạch cao trên tủ', /^(loose tran|Gờ trần|Phù điêu)/], ['Vòi, thanh treo, giá ráo', /^(Vòi|Thanh treo|Giá ráo)/], ['Kệ vòm, kệ đứng ăn sáng, gốm', /^(Kệ|Gốm)/], ['Đồ và chậu cây trên mặt bếp', /^(Đồ trên|Chậu)/], ['Đèn bếp', /^(Đèn|LED)/], ['Tủ dưới, chụp hút mùi, tủ trên', /^(Tủ trên|Chụp|Đáy máy|Nẹp)/], ['Viền sàn, chỉ đồng', /^(Viền|loose san)/]]),

'04': lite(() => {
// ================= 04 · CẦU THANG, TẦNG 1 → TUM (x 8 120 → 10 970) =================
// Ý: một toà tháp Deco vẽ bằng các dải phẳng chạy liền 13 m trên tường trục B, mặt trời ở đỉnh, đối diện là thác ống thuỷ tinh 9 tầng thả từ giếng trời.
// Lòng thang trống: x 9 080 → 10 010, y 1 275 → 2 960. Thác đèn nằm trong x 9 280 → 9 810, y 1 580 → 2 700, cách tay vịn ≥ 200, đáy ≈ +2 700.
const L = STY.lib, M4 = K.M, gold = M4.brass, OCH = K.paintMat('#9fb6b3'), nc4 = { cast: false }, Gs = st => G[Math.min(st, 3)], PI = Math.PI;
const stone4 = K.std({ color: '#171618', roughness: 0.28 }), dark4 = L.dark;
const FL4 = st => { const z0 = LV[st], R = (LV[st + 1] - z0) / 21; return { z0, R, zc1: z0 + 8 * R, zc2: z0 + 13 * R, soff: TS * Math.hypot(R, T) / T }; };
const ZC4 = 13560;                                                              // đáy trần thạch cao tum
const RL4 = { 1: 'thang1', 2: 'hl2', 3: 'hl3', 4: 'tum' };
// ---------------------------------------------------------------- 1. DỌN
K.wipe(1, 8100, 10015, 2000, 3930, ['tugam']);
const forget = (r, t, f) => { for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === r && o.t === t && f(o)) { LREC.splice(i, 1); RC[r].den--; } } };
for (const st of [1, 2, 3]) {
  K.wipe(st, 8120, 10970, 500, 800, ['den'], 3150, 3300);                       // downlight cũ
  K.wipe(st, 9400, 9600, 2100, 3500, ['den'], 3200, 3500);                      // 2 nguồn sáng cũ
  forget(RL4[st], 'dl', o => o.x > 8120 && o.x < 10970);
}
K.wipe(4, 8120, 10970, 500, 800, ['den'], 3100, 3300); forget('tum', 'surf', o => o.x > 8120 && o.x < 10970);
for (const st of [2, 3]) { K.wipe(st, 8100, 8300, 3380, 3560, ['den'], 1500, 4000); forget(RL4[st], 'wall', o => o.f === 'x' && o.c === 8120); }
// ---- TƯỜNG (gồm tường bao trục A, B của buồng thang tum)
// ---------------------------------------------------------------- 2. TƯỜNG
// tường bao trục A, B của buồng thang tum (hồ sơ ghi "xây kín", mô hình chưa dựng)
cur = G[3]; LAYER = 'tuongbao';
wallMesh.push(box(8119, 10970, 3920, 4020, LV[4], 13600, MAT.wall));
{ const w = box(8119, 10970, 0, 100, LV[4], 13600, MAT.wall); wallMesh.push(w); wallA.push(w); }
const Q4 = { 1: [], 2: [], 3: [], 4: [] }, S4 = { 1: [], 2: [], 3: [], 4: [] }; let s4 = 1;                    // gom da tường theo tầng rồi gộp lưới
const sk4 = (...a) => Q4[s4].push(() => K.box(...a, nc4));
for (const st of [1, 2, 3, 4]) {
  s4 = st; cur = Gs(st); const za = st === 1 ? K.F(1) : LV[st], zb = st === 4 ? ZC4 : LV[st + 1], xr = st === 1 || st === 4 ? 10970 : 10870;
  if (st === 1) { sk4(8120, 10000, 3916, 3920, za, zb, OCH); sk4(10000, xr, 3916, 3920, FL4(1).zc2 - 60, zb, OCH); sk4(10000, xr, 3916, 3920, za, FL4(1).zc2 - 60, dark4); } else sk4(8120, xr, 3916, 3920, za, zb, OCH);                                       // mảng vữa khoáng liền 4 tầng
  if (st > 1) Q4[st].push(() => K.box(8124, st === 4 ? 10968 : 10868, 3913, 3917, LV[st] + 16, LV[st] + 24, M4.brass, nc4));   // nẹp đồng 8 mm = khe co giãn tại cốt sàn
}
for (const st of [2, 3, 4]) { s4 = st;                                           // tường trước x 8 120, tường sau x 10 870
  sk4(st === 4 ? 8119 : 8120, 8122, 1270, 3916, st === 2 ? 3240 : LV[st], st === 4 ? ZC4 : LV[st + 1], M4.p1);
  if (st < 4) sk4(10868, 10870, 1270, 3916, LV[st] - 120, LV[st + 1] - 120, M4.p1);
}
cur = G[3]; sk4(10870, 10970, 3914, 3916, 10430, 10550, OCH); sk4(10862, 10970, 1270, 3916, 10430, 10450, stone4); sk4(10968, 10970, 1270, 3916, 10450, ZC4, M4.p1);   // gờ đỉnh tường sau + tường tum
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
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.on('tuongthang', () => K.item('Vữa khoáng + sơn lòng thang', () => Q4[st].forEach(f => f()))); K.on('tuongngan', () => K.item('Sơn P1 hành lang', () => S4[st].forEach(a => K.skin(...a)))); }
// ---- THÁP DECO: dải phẳng cùng mặt, không chồng lớp; tim x 9 495
{ const CXT = 9495, paint = h => K.std({ color: h, roughness: 0.72 }), T = [[1000, 9500, paint('#7f9c9c')], [740, 10150, paint('#f1e4d7')], [500, 10800, paint('#5b8183')], [270, 11450, paint('#d9a79b')], [110, 11950, paint('#f5ece0')]];
  for (const st of [1, 2, 3, 4]) { cur = Gs(st); const lo = st === 1 ? 1400 : LV[st] + 24, hi = st === 4 ? ZC4 : LV[st + 1] + 16;
    K.on('tuongthang', () => K.item('Tháp Deco sơn dải, chỉ đồng', () => { const bx = (a, b, z0, z1, m, t = 5) => { z0 = Math.max(z0, lo); z1 = Math.min(z1, hi); if (z1 - z0 < 2) return; const go = (p, q, u) => { if (q - p > 1 && z1 - u > 2) K.box(p, q, 3916 - t, 3916, u, z1, m, nc4); }; if (st === 1 && b > 10000) { go(a, Math.min(b, 10000), z0); go(Math.max(a, 10000), b, Math.max(z0, 2260)); } else go(a, b, z0); };
      T.forEach(([hw, top, m], i) => { const n = T[i + 1], h2 = n ? n[0] : 0; for (const s of [-1, 1]) { const a = CXT + s * h2, b = CXT + s * hw; bx(Math.min(a, b), Math.max(a, b), 0, top, m); bx(b - 5, b + 5, 0, top, gold, 9); if (i % 2 === 0 && n) bx((a + b) / 2 - 2.5, (a + b) / 2 + 2.5, 0, top - 90, gold, 8); } if (n) bx(CXT - h2, CXT + h2, n[1], top, m); bx(CXT - hw - 5, CXT + hw + 5, top - 5, top + 5, gold, 9); });
      for (const s of [-1, 1]) for (const [o, w] of [[1130, 6], [1160, 3]]) bx(CXT + s * o - w / 2, CXT + s * o + w / 2, 0, ZC4 - 120, gold, 8);
      if (st === 4) { const z = 11950; L.fan('y', 3916, -1, CXT, z, 250, 1330, { n: 15, mats: [T[4][2], T[3][2], T[4][2], T[2][2]], depths: [10, 16], gap: 14, tip: 50 }); L.ring('y', 3916, -1, CXT, z, 1346, 9, 12); L.ring('y', 3916, -1, CXT, z, 214, 16, 20); L.wall('y', [[CXT - 210, z], ...L.arc(CXT, z, 210, 0, PI, 24)], 3916, -1, 0, 14, gold); K.box(CXT - 1360, CXT + 1360, 3904, 3916, z - 8, z, gold, nc4); }
    })); } }
// ---- SÀN, LEN, BỤNG THANG
for (const st of [1, 2, 3, 4]) { cur = Gs(st); const F = K.F(st); K.floor(st, 8120, 10970, 100, st === 1 ? 3920 : 1270, M4.floorT1);
  K.on('san', () => L.skirting(F + 3, [['y', 102, 1, 8120, 10970], ...(st > 1 ? [['x', 10968, -1, st === 4 ? 1175 : 1125, 1268]] : []), ...(st === 4 ? [['x', 8121, 1, 1175, 1270]] : [])]));
  K.item('Gờ ngực ngà, khung chỉ đồng hành lang', () => { L.wbox('y', 102, 1, 8122, 10968, F + 980, F + 1004, 0, 16, L.ivory, nc4); L.wbox('y', 102, 1, 8122, 10968, F + 1004, F + 1010, 0, 20, gold, nc4); for (const [a, b] of [[8200, 9000], [9080, 10010], [10090, 10890]]) L.frame('y', 102, 1, a, b, F + 190, F + 900, { step: 28 }); }); }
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
// ---- KHUNG CHỈ + ĐÈN VỎ SÒ trên tường chiếu nghỉ 1, tranh trên tường chiếu nghỉ 2
for (const st of [2, 3]) { cur = G[st]; const { zc1 } = FL4(st), z = zc1 + 1560; K.item('Khung chỉ đồng chiếu nghỉ', () => { L.frame('x', 8122, 1, 3130, 3810, zc1 + 380, zc1 + 2500, { step: 40 }); L.frame('x', 8122, 1, 3164, 3776, zc1 + 414, zc1 + 2466, { step: 40, w: 3 }); }); L.sconce('x', 8122, 1, 3470, z, { r: 135 }); K.rec(RL4[st], 'wall', { x: 8122, y: 3470, txt: 'vỏ sò opal chiếu nghỉ, 7 W 2 700 K' }); K.glow('x', 8128, 1, 3000, 3900, z - K.F(st) - 900, z - K.F(st) + 900, { type: 'pool', k: 0.42, st }); }
[1, 2, 3].forEach((st, i) => { cur = G[st]; const { zc2 } = FL4(st); LAYER = 'noithat'; L.art('x', 10868, -1, 3170, 3770, zc2 + 1080, zc2 + 1930, ['moon', 'palm', 'sun'][i]); LAYER = 'tuongthang'; K.glow('x', 10840, -1, 3020, 3910, zc2 - K.F(st) + 800, zc2 - K.F(st) + 2100, { type: 'pool', k: 0.22, st }); });
// ---- TRẦN + ĐÈN HÀNH LANG
for (const st of [1, 2, 3]) { cur = G[st]; const C = K.CL(st), F = K.F(st), r = RL4[st];
  K.on('tran', () => K.item('Trần hành lang giật ba bậc, khe hắt trục A', () => { K.box(8120, 10970, 225, 1274, C - 60, C - 1, M4.p2, nc4); K.box(8120, 10970, 102, 225, C - 3, C - 1, M4.p2, nc4); for (const [e, t] of [[0, 78], [70, 96]]) K.ext('z', L.rrect(8260 + e, 10830 - e, 340 + e, 1170 - e, 90), C - t, C - 60, M4.p2, [], nc4); K.ext('z', L.rrect(8350, 10740, 430, 1080, 70), C - 99, C - 96, gold, [L.rrect(8357, 10733, 437, 1073, 66)], nc4); K.box(8122, 10968, 225, 231, C - 64, C - 60, gold, nc4); }));
  K.on('den', () => K.item('LED hắt, đèn âm trần viền đồng', () => { K.box(8150, 10940, 214, 224, C - 40, C - 28, M4.led, nc4); for (const x of [8750, 9550, 10350]) { K.cyl(x, 755, C - 101, C - 96, 46, gold, nc4); K.cyl(x, 755, C - 103, C - 100, 32, M4.lamp, nc4); } }));
  K.glow('y', 102, 1, 8125, 10965, C - F - 1500, C - F, { k: 0.32, st }); for (const x of [8750, 9550, 10350]) K.rec(r, 'dl', { x, y: 755, txt: 'Ø75, 6 W 3 000 K, viền đồng' }); K.rec(r, 'strip', { x: 9545, y: 220, txt: 'khe trần hắt tường A, 2,8 m, 2 700 K' }); K.light(9545, 780, C - 800, { i: 2.4, d: 6.5 }); }
for (const st of [2, 3]) { cur = G[st]; const { zc1, zc2 } = FL4(st), F = K.F(st);
  const s2 = x => x <= 9020 ? zc1 - 104 : x >= 10020 ? zc2 - 104 : zc1 - FL4(st).soff - 4 + (x - 9020) * FL4(st).R / T;
  K.on('den', () => K.item('LED dưới chiếu nghỉ + vế 2', () => { K.box(8150, 9010, 3886, 3900, zc1 - 114, zc1 - 104, M4.led, nc4); K.box(10030, 10840, 3886, 3900, zc2 - 114, zc2 - 104, M4.led, nc4); K.bar([9040, 3893, s2(9040) - 5], [10000, 3893, s2(10000) - 5], 14, 10, M4.led); }));
  { const m = K.glow('y', 3916, -1, 8125, 10865, 0, 1700, { k: 0.4, st }), xs = [8125, 9020, 9021, 10019, 10020, 10865], P = [], U = [], I = [];   // quầng sáng bám theo bụng thang
    xs.forEach((x, i) => { for (const [dz, v] of [[0, 1], [-1700, 0]]) { const q = V3([x, 3907, s2(x) + dz]); P.push(q.x, q.y, q.z); U.push((x - 8125) / 2740, v); } if (i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i, 2 * i - 1, 2 * i + 1); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); m.geometry = g; m.position.set(0, 0, 0); m.scale.set(1, 1, 1); m.rotation.set(0, 0, 0); }
  K.rec(RL4[st], 'strip', { x: 9545, y: 3893, txt: 'dưới chiếu nghỉ và vế 2, quét tháp Deco, 2,9 m, 2 700 K' });
}
// ---- TUM: trần, giếng trời, lưới tia đồng
cur = G[3];
K.on('tran', () => K.item('Trần tum + lòng giếng trời', () => {
  const [a, b, c, d] = [9270, 9870, 1470, 2820];
  K.ext('z', [[8121, 102], [10968, 102], [10968, 3916], [8121, 3916]], ZC4, ZC4 + 14, M4.p2, [[[a, c], [b, c], [b, d], [a, d]]], nc4);
  K.box(a, a + 4, c, d, ZC4, 13950, M4.p2, nc4); K.box(b - 4, b, c, d, ZC4, 13950, M4.p2, nc4); K.box(a, b, c, c + 4, ZC4, 13950, M4.p2, nc4); K.box(a, b, d - 4, d, ZC4, 13950, M4.p2, nc4);
}));
K.on('tum4', () => {
  K.item('Mái kính giếng trời', () => { for (const q of [[9170, 9270, 1370, 2920], [9870, 9970, 1370, 2920], [9270, 9870, 1370, 1470], [9270, 9870, 2820, 2920]]) K.box(...q, 13950, 14150, M4.p3);
    for (const q of [[9160, 9210, 1360, 2930], [9930, 9980, 1360, 2930], [9210, 9930, 1360, 1410], [9210, 9930, 2880, 2930]]) K.box(...q, 14150, 14190, gold); K.box(9210, 9930, 1410, 2880, 14166, 14178, M4.glassC, nc4); });
  K.item('Lưới tia mặt trời 600 × 1 350', () => { const z = 13600, [a, b, c, d] = [9274, 9866, 1474, 2816], m = 9570; for (const q of [[a, a + 16, c, d], [b - 16, b, c, d], [a, b, c, c + 16], [a, b, d - 16, d], [a, b, 2137, 2153]]) K.box(...q, z - 26, z + 26, gold);
    for (const [yc, s] of [[c + 16, 1], [d - 16, -1]]) { for (let i = 1; i < 12; i++) { const t = PI * i / 12, cx = Math.cos(t), sy = Math.sin(t), k = Math.min(Math.abs(cx) > 1e-3 ? 280 / Math.abs(cx) : 1e9, 655 / sy); K.bar([m + 60 * cx, yc + s * 60 * sy, z], [m + k * cx, yc + s * k * sy, z], 11, 30, gold); } for (const r of [60, 170, 275]) K.ext('z', [...L.arc(m, yc, r + 6, 0, s * PI, 24), ...L.arc(m, yc, r - 6, s * PI, 0, 24)], z - 16, z + 16, gold); } });
});
K.on('den', () => { K.item('LED hắt trần tum', () => K.box(8150, 10940, 3880, 3892, ZC4 - 12, ZC4 - 1, M4.led, nc4)); K.item('Đèn âm trần tum', () => { for (const x of [8900, 10200]) { K.cyl(x, 700, ZC4 - 4, ZC4 + 1, 46, gold, nc4); K.cyl(x, 700, ZC4 - 6, ZC4 - 3, 32, M4.lamp, nc4); } }); });
K.glow('y', 3916, -1, 8125, 10965, 13560 - K.F(4) - 2600, 13560 - K.F(4), { k: 0.34, st: 4 });
for (const x of [8900, 10200]) K.rec('tum', 'dl', { x, y: 700, txt: 'Ø75 IP54, 6 W 3 000 K' });
K.rec('tum', 'strip', { x: 9545, y: 3886, txt: 'quét mảng vữa từ trần tum, 2,8 m, 10 W/m 2 700 K' });
K.light(9545, 2100, 12900, { i: 2.2, d: 6.5 });
// ---- THÁC ỐNG THUỶ TINH 9 TẦNG
{ const X = 9545, Y = 2140, zBar = 13440, rose = K.phy({ color: '#e3b0a4', roughness: 0.15, transparent: true, opacity: 0.78, emissive: '#d98a78', emissiveIntensity: 0.25 }), rod = new THREE.CylinderGeometry(0.5, 0.5, 1, 6, 1, true);
  const TI = Array.from({ length: 9 }, (_, i) => ({ zt: 12950 - i * 1195, rx: 262 - i * 13, ry: 555 - i * 38 }));
  const ov = (rx, ry, n = 9) => L.stadium(-ry, ry, -rx, rx, n).map(([p, q]) => [X + q, Y + p]), along = (P, n) => { const c = [...P, P[0]], l = [0]; for (let i = 1; i < c.length; i++) l.push(l[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); return Array.from({ length: n }, (_, k) => { const s = l.at(-1) * k / n; let i = 1; while (l[i] < s) i++; const u = (s - l[i - 1]) / Math.max(1e-6, l[i] - l[i - 1]); return [c[i - 1][0] + (c[i][0] - c[i - 1][0]) * u, c[i - 1][1] + (c[i][1] - c[i - 1][1]) * u]; }); };
  const RZ = [[1, 330, 48], [0.7, 470, 50], [0.38, 600, 46]];
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? zBar : LV[g + 1], tl = TI.filter(t => t.zt >= lo && t.zt < hi); K.on('den', () => K.item('Thác đèn ống thuỷ tinh 9 tầng', () => { const A = [], B = [];
    for (const { zt, rx, ry } of tl) { RZ.forEach(([k, len, p], j) => { const P = ov(rx * k, ry * k), per = 2 * PI * rx * k + 4 * (ry - rx) * k; K.ext('z', ov(rx * k + 9, ry * k + 9), zt - 10, zt + 12, gold, [ov(rx * k - 5, ry * k - 5)], nc4); for (const [q, i] of along(P, Math.round(per / p)).map((q, i) => [q, i])) (j === 1 ? B : A).push({ p: [q[0], q[1], zt - 10 - len / 2], s: [24, len, 24] }); });
      for (const s of [-1, 1]) K.box(X - rx, X + rx, Y + s * ry * 0.3 - 5, Y + s * ry * 0.3 + 5, zt, zt + 10, gold, nc4); K.box(X - 5, X + 5, Y - ry, Y + ry, zt, zt + 10, gold, nc4); L.ball(X, Y, zt - 120, 58, L.opal); }
    const lowZ = Math.max(TI[8].zt, lo); for (const s of [-1, 1]) K.box(X - 3, X + 3, Y + s * 75 - 3, Y + s * 75 + 3, lowZ, hi, gold, nc4);
    K.inst(rod, L.opal, A, false); K.inst(rod, rose, B, false); })); }
  cur = G[3]; K.on('den', () => K.item('Khung treo + tời điện', () => { for (const x of [9295, 9795]) K.box(x - 8, x + 8, 1620, 2660, zBar, zBar + 24, gold); for (const y of [1700, 2065, 2215, 2580]) K.box(9303, 9787, y - 6, y + 6, zBar + 4, zBar + 18, gold); for (const x of [9295, 9795]) for (const y of [1700, 2580]) K.box(x - 2, x + 2, y - 2, y + 2, zBar + 24, 13575, gold, nc4); K.box(8600, 9000, 900, 1200, ZC4 - 2, ZC4, M4.p1, nc4); }));
  K.rec('thang1', 'pendant', { x: X, y: Y, txt: 'thác ống thuỷ tinh 9 tầng, 9 × 9 W 2 700 K, dimmer, hạ bằng tời điện' }); }
// ---- TỦ GẦM THANG mặt múi theo bụng thang, hốc sáng
cur = G[1]; LAYER = 'tugam';
{
  const F = K.F(1), { z0, R, zc1, soff } = FL4(1), k = R / T, PL = F + 90, cn1 = zc1 - TS - 34;
  const topA = x => x <= xB ? cn1 : zc1 - soff - 34 + (x - xB) * k, topB = y => y >= yL ? cn1 : z0 - soff - 34 + (y - yS) * k;
  const pan = (a, b, z, top, br, zt) => { const xs = [a, ...[br].filter(v => v > a && v < b), b]; return [[a, z], [b, z], ...xs.reverse().map(v => [v, zt ?? top(v)])]; };
  const m = L.teal, nx0 = 9535, nx1 = 9965, nz0 = F + 1060, nz1 = F + 1440, Y = 3220, fl = (f, c, d, a, b, z0, top) => { const n = Math.round((b - a) / 41), w = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + i * w, q = p + w; L.flute(f, c, d, p, q, z0, typeof top === 'function' ? Math.min(top(p), top(q)) - 12 : top, m, { pitch: w, depth: 9 }); } };
  K.item('Tủ gầm thang A · xanh ngọc múi, hốc sáng', () => {
    K.box(8150, 10000, Y + 50, 3900, F, PL, L.marbleB); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), Y + 21, 3560, dark4, [[[nx0, nz0], [nx1, nz0], [nx1, nz1], [nx0, nz1]]]); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), 3560, 3900, dark4);
    K.ext('y', pan(9004, 9488, PL + 3, x => topA(x) - 8, xB), Y + 4, Y + 20, m); fl('y', Y + 4, -1, 9004, 9488, PL + 12, topA); K.ext('y', pan(9512, 9998, PL + 3, topA, 0, nz0 - 12), Y + 4, Y + 20, m); fl('y', Y + 4, -1, 9512, 9998, PL + 12, nz0 - 24); K.ext('y', pan(9512, 9998, nz1 + 12, x => topA(x) - 8, 0), Y + 4, Y + 20, m); fl('y', Y + 4, -1, 9512, 9998, nz1 + 24, topA);
    K.box(9490, 9510, Y - 4, Y + 21, PL + 3, topA(9490) - 10, gold); K.box(9512, nx0, Y, Y + 20, nz0 - 9, nz1 + 9, L.ivory); K.box(nx1, 9998, Y, Y + 20, nz0 - 9, nz1 + 9, L.ivory); K.box(9004, 9998, Y - 3, Y + 4, PL + 2, PL + 8, gold);
    K.box(nx0, nx1, 3545, 3559, nz0, nz1, L.velB, nc4); K.box(nx0, nx1, Y - 3, 3559, nz0 - 9, nz0 + 9, L.marbleW); K.box(nx0, nx1, Y - 3, 3559, nz1 - 9, nz1 + 9, L.ivory); K.box(nx0, nx0 + 12, Y + 22, 3545, nz0, nz1, L.ivory); K.box(nx1 - 12, nx1, Y + 22, 3545, nz0, nz1, L.ivory); L.frame('y', Y, -1, nx0 - 4, nx1 + 4, nz0 - 4, nz1 + 4, { step: 0, w: 7, t: 6 });
    L.fan('y', 3545, -1, 9750, nz0 + 90, 60, 205, { n: 9, mats: [gold], depths: [4], gap: 12 }); K.box(nx0 + 20, nx1 - 20, 3500, 3512, nz1 - 16, nz1 - 9, M4.led, nc4); L.vase(9750, 3390, nz0 + 9, { h: 190, mat: L.velT }); for (const s of [-1, 1]) L.vase(9750 + s * 135, 3400, nz0 + 9, { kind: 'step', h: 120, mat: L.velI }); });
  K.glow('y', 3540, -1, 9550, 9950, 1075, 1430, { k: 0.6 });
  K.item('Tủ gầm thang B · xanh ngọc múi', () => { const X = 9000, h1 = F + 470; K.box(8150, X - 50, 2070, 3200, F, PL, L.marbleB); K.ext('x', pan(2060, 3200, PL, y => topB(y) - 4, yL), 8140, X - 21, dark4); K.box(8140, X, 2040, 2060, F, topB(2040) - 8, m);
    K.ext('x', pan(2062, 2618, PL + 3, y => topB(y) - 8, yL), X - 20, X - 4, m); fl('x', X - 4, 1, 2062, 2618, PL + 12, topB); K.box(X - 20, X - 4, 2642, 3198, PL + 3, h1, m); fl('x', X - 4, 1, 2642, 3198, PL + 12, h1 - 10); K.ext('x', pan(2642, 3198, h1 + 3, y => topB(y) - 8, yL), X - 20, X - 4, m); fl('x', X - 4, 1, 2642, 3198, h1 + 14, topB); K.box(X - 21, X + 4, 2620, 2640, PL + 3, topB(2620) - 10, gold); K.box(X - 4, X + 3, 2062, 3198, PL + 2, PL + 8, gold); K.box(X - 4, X + 3, 2642, 3198, h1 - 6, h1 + 6, gold); });
  K.on('den', () => K.item('LED chân tủ', () => { K.box(9000, 10000, 3264, 3269, F + 70, F + 78, M4.led, nc4); K.box(8951, 8956, 2080, 3190, F + 70, F + 78, M4.led, nc4); }));
  K.glow('z', F + 3, 1, 8900, 9330, 1950, 3350, { type: 'pool', k: 0.3 }); K.glow('z', F + 3, 1, 9050, 10050, 3030, 3330, { type: 'pool', k: 0.3 }); K.rec('thang1', 'strip', { x: 9500, y: 3266, txt: 'LED chân tủ + hốc trưng bày, 2,5 m, 2 700 K, cảm biến' });
}
// ---- TRANH, KỆ, GƯƠNG, CÂY
LAYER = 'noithat';
const art = (st, x, w, h0, h1, k, lid) => { cur = Gs(st); const z = K.F(st); if (lid) K.item('Hộp che tủ điện, bản lề', () => K.box(x - w / 2 + 12, x + w / 2 - 12, 104, 132, z + h0 + 12, z + h1 - 12, L.ivory)); L.art('y', lid ? 132 : 102, 1, x - w / 2, x + w / 2, z + h0, z + h1, k); };
art(1, 9550, 720, 1130, 2130, 'sun'); art(1, 8950, 380, 1230, 2030, 'palm'); art(1, 10150, 380, 1230, 2030, 'palm'); art(2, 9300, 540, 1230, 1970, 'moon', 1); art(2, 9900, 540, 1230, 1970, 'palm'); art(3, 9300, 540, 1230, 1970, 'sun', 1);
for (const [st, a, b] of [[1, 8700, 10400], [2, 8900, 10300], [3, 8900, 10300]]) { cur = G[st]; K.glow('y', 158, 1, a, b, 1000, 2300, { type: 'pool', k: 0.13, st }); }
cur = G[2]; L.cabinet('y', 104, 1, 9030, 10170, K.F(2) + 560, K.F(2) + 860, 165, { mat: L.tealD, r: 110, pitch: 34, name: 'Kệ treo mặt múi hai đầu bo' });
K.item('Đồ trên kệ hành lang', () => { const z = K.F(2) + 860; L.vase(9990, 186, z, { kind: 'fan', h: 210, mat: L.velB, rot: PI }); L.books(9230, 186, z, { w: 200, d: 120 }); L.ball(9230, 186, z + 98, 26, gold); L.tray(9600, 186, z, 66); L.ball(9600, 186, z + 32, 24, L.marbleB); });
cur = G[3]; K.item('Gương mặt trời Ø620', () => { const x = 9990, z = K.F(3) + 1600; for (let i = 0; i < 32; i++) { const a = PI * i / 16, r = i % 2 ? 260 : 310; K.bar([x + 170 * Math.cos(a), 110, z + 170 * Math.sin(a)], [x + r * Math.cos(a), 110, z + r * Math.sin(a)], 9, 9, gold); if (i % 2 === 0) L.ball(x + 312 * Math.cos(a), 110, z + 312 * Math.sin(a), 11, gold); } L.wall('y', L.arc(x, z, 184, 0, 2 * PI, 40), 102, 1, 0, 22, gold); L.fit(L.wall('y', L.arc(x, z, 164, 0, 2 * PI, 40), 102, 1, 22, 26, L.mirrorP, [], nc4), 'y', x - 164, x + 164, z - 164, z + 164); });
cur = G[3]; K.item('Thanh móc ngà 1 000, nón, khăn', () => { const F = K.F(4); L.wbox('y', 102, 1, 9050, 10050, F + 1660, F + 1734, 0, 20, L.ivory); L.wbox('y', 102, 1, 9050, 10050, F + 1734, F + 1741, 0, 25, gold); for (let i = 0; i < 5; i++) { K.bar([9150 + i * 200, 122, F + 1695], [9150 + i * 200, 180, F + 1704], 13, 13, gold); L.ball(9150 + i * 200, 184, F + 1705, 17, L.marbleB); }
  const hat = add(new THREE.LatheGeometry([[0, 105], [70, 100], [86, 60], [92, 14], [150, 6], [205, 0], [205, -4], [90, 6]].map(([a, b]) => new THREE.Vector2(a * S, b * S)), 36), L.clothI); hat.rotation.x = PI / 2 - 0.12; hat.position.copy(V3([9350, 135, F + 1640])); K.round(9660, 9840, 150, 176, F + 1130, F + 1712, 12, L.clothB); K.box(9659, 9841, 149, 177, F + 1180, F + 1196, gold, nc4); });
cur = G[1]; K.contact(1, 9200, 9500, 1450, 1750); L.pot(9350, 1600, K.F(1) + 3, { r: 160, h: 400, mat: L.ivory }); L.palm(9350, 1600, K.F(1) + 380, { h: 850, r: 240, n: 12 });

K.view(2, 'Sảnh thang tầng 2', 10800, 420, [8900, 1900, 1480]);
K.view(1, 'Nhìn lên lòng thang', 9900, 1500, [9400, 2700, 4730]);
K.view(4, 'Tháp Deco, giếng trời', 8450, 420, [9780, 3300, 1900]);
K.spec({ title: 'Hồ sơ · Cầu thang', style: 'Toà tháp Deco sơn dải cao 13 m với mặt trời ở đỉnh, soi bằng thác ống thuỷ tinh 9 tầng thả từ giếng trời.',
  palette: [['P1 · Hồng phấn', '#f1ddd2', 'Tường hành lang, đầu thang'], ['Xanh ngọc nhạt', '#9fb6b3', 'Nền tường trục B'], ['Xanh ngọc xám', '#7f9c9c', 'Dải tháp, tủ gầm thang'], ['Xanh ngọc', '#5b8183', 'Dải tháp, tia'], ['Hồng khô', '#d9a79b', 'Dải tháp, tia'], ['Ngà', '#f5ece0', 'Lõi tháp, len, gờ'], ['Đồng xước', '#c99a4e', 'Chỉ, thác đèn, lưới giếng trời']],
  rows: [['Sàn', 'Đá trắng chốt đen 600 × 600 mờ (R10). Bậc, chiếu nghỉ giữ Black Galaxy, tay vịn gỗ và song thép giữ nguyên.'],
    ['Tường tháp trục B', 'Sơn mờ lau được 5 màu theo dải đứng, tim x 9 495, rộng 2 000, đỉnh giật bậc tới +11 950; chỉ đồng nhôm mạ 5 – 10 mm. Kẻ dải bằng laser từ tum xuống. Nẹp đồng ngang 8 tại cốt sàn trùng khe co giãn.'],
    ['Mặt trời tum', 'Quạt 15 tia thạch cao sơn, bán kính 1 330, tâm +11 950, viền đồng.'],
    ['Tường hành lang', 'P1 #f1ddd2, gờ ngực ngà cao 1 000, khung chỉ đồng góc giật bậc. Bụng thang sơn P2.'],
    ['Trần', 'Hành lang giật 3 bậc bo góc, chỉ đồng, khe hắt trục A. Tum: thạch cao chống ẩm.'],
    ['Len', 'Hành lang: ngà 110 + chỉ đồng. Dọc bậc: đá đen 60 × 8 cắt theo bậc.'],
    ['Giếng trời', 'Lỗ 600 × 1 350, gờ cao 200, kính dán an toàn. Lưới hai nửa mặt trời bằng nhôm sơn màu đồng, tháo được từ dưới. Thợ kính tính dốc và chống thấm.'],
    ['Thác đèn', '9 tầng ống thuỷ tinh opal và hồng Ø24, dài 330 – 600; tầng trên 524 × 1 110, tầng dưới 316 × 502, đáy ≈ +2 780. Khung đồng, cáp chính đôi, hạ bằng tời điện, nắp thăm 400 × 300.'],
    ['Tủ gầm thang', 'A 1 860 × 700, B 860 × 1 140: mặt múi xanh ngọc cắt theo bụng thang, nhấn mở, nẹp đồng 20, chân đá đen. Hốc sáng 430 × 380 nền nhung hồng.'],
    ['Tranh, kệ, gương', 'T1 ba tranh. T2: kệ treo 1 140 × 165, lối đi còn ≈ 1 000; tranh che tủ điện mở bản lề. T3: tranh che tủ điện, gương mặt trời Ø620. Mỗi chiếu nghỉ 2 một tranh 600 × 850.'],
    ['Đèn', 'Thác 81 W dimmer; âm trần 6 W 3 000 K; LED 24 V 2 700 K dưới vế 2, khe trần, chân tủ; 2 đèn vỏ sò chiếu nghỉ. Đèn rọi bậc giữ nguyên.'],
    ['Bảo trì, chi phí', 'Hạ thác đèn lau 6 tháng/lần, kiểm cáp mỗi năm. Mức chi phí ước tính: sơn dải trung bình; thác đèn, tời, giếng trời cao.']],
  note: 'Khung treo bắt vào dầm bê tông, có cáp an toàn độc lập; ống thuỷ tinh phải là loại cường lực hoặc bọc phim, kỹ sư kiểm tải (ước ≤ 90 kg). Làm trần, sơn tháp, kính và đèn trong một lần giàn giáo. Tranh che tủ điện mở được 90°, có nhãn "Tủ điện".',
  replaces: ['Tủ gầm thang tầng 1'] });
}, [['Tháp Deco, gờ, chỉ đồng', /^(Tháp|Gờ ngực|Khung chỉ|Len chân ngà|Len đá)/, 'tuongthang'], ['Tranh, kệ, gương hành lang', /^(Tranh|Kệ treo|Đồ trên|Gương|Hộp che)/], ['Đèn hành lang, LED', /^(LED|Đèn|loose den)/], ['Trần giật bậc', /^(Trần|loose tran)/], ['Sơn lòng thang, bụng thang', /^(Vữa|Sơn P1|Bụng|loose tuongbao)/, 'tuongthang'], ['Tủ gầm thang', /^Tủ gầm/]]),

'08': lite(() => {
// ================= 08 · BAN CÔNG TẦNG 2 + 3 (x 1 130 → 2 400, y 100 → 3 920) =================
// Ý: hiên khách sạn biển thập niên 30: hai trụ múi ngà kẹp cửa, vỏ sò trên đầu cửa T2, sàn chốt xanh. Dải 600 sát lan can để trống, cây dồn hai góc sau, cánh cửa phía trục A thông.
LAYER = 'noithat';
const L = STY.lib, M = K.M, gold = M.brass, nc = { cast: false }, PI = Math.PI, SOIL = K.std({ color: '#3b2c21', roughness: 1 }), WALLC = K.paintMat('#ecd2c6');
const outF = L.cabochon({ s: 300, base: '#d9cdc2', dot: '#4f7577', grout: '#a89c92', d: 42, line: '#c9a566', rough: 0.85 });
// bồn múi hai đầu bo (tâm x, y; dài lx, sâu ly), trả về cao độ đất
const planter = (x0, x1, y0, y1, z, h, m, name) => { K.item(name, () => { const p = L.rrect(x0 + 10, x1 - 10, y0 + 10, y1 - 10, Math.min(130, (y1 - y0) / 2 - 14)); K.ext('z', L.rrect(x0 + 30, x1 - 30, y0 + 30, y1 - 30, 90), z, z + 34, L.dark); K.ext('z', p, z + 34, z + h - 70, m); L.flutePath([...p, p[0]], z + 34, z + h - 26, m, { pitch: 38, depth: 9 }); const o = L.rrect(x0, x1, y0, y1, Math.min(136, (y1 - y0) / 2 - 8)), i = L.rrect(x0 + 24, x1 - 24, y0 + 24, y1 - 24, Math.min(112, (y1 - y0) / 2 - 30)); K.ext('z', o, z + h - 26, z + h, gold, [i]); K.ext('z', p, z + 34, z + 46, gold); K.ext('z', i, z + h - 72, z + h - 40, SOIL, [], nc); }); return z + h - 40; };
// tán cầu cắt tỉa trên thân
const topG = (() => { const g = new THREE.BufferGeometry(), v = [0, 0, 0, -0.5, 0.45, 0.16, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0.5, 0.45, 0.16]; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(12), 2)); g.computeVertexNormals(); return g; })();
const topi = (x, y, z, hs, rs) => { const it = [], up = new THREE.Vector3(0, 1, 0), core = K.std({ color: '#2c4526', roughness: 1 }); K.cyl(x, y, z, z + hs.at(-1), 13, K.std({ color: '#6d5a44', roughness: 0.95 }), { seg: 8 }); hs.forEach((h, k) => { const r = rs[k], n = Math.round(560 * (r / 170) ** 2); L.ball(x, y, z + h, r - 14, core); for (let i = 0; i < n; i++) { const u = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, e = Math.sqrt(1 - u * u), d = new THREE.Vector3(Math.cos(a) * e, u, Math.sin(a) * e), t = d.clone().add(new THREE.Vector3(K.R(-1, 1), K.R(-0.5, 1.1), K.R(-1, 1)).multiplyScalar(1.1)).normalize(), q = r - K.R(12, 24); it.push({ p: [x + d.x * q, y + d.z * q, z + h + d.y * q], s: [K.R(27, 38), K.R(42, 58), 34], q: new THREE.Quaternion().setFromUnitVectors(up, t), c: K.hsl(K.R(0.26, 0.32), K.R(0.32, 0.45), K.R(0.2, 0.34) + 0.05 * u) }); } }); K.inst(topG, M.leaf, it); };
for (const st of [2, 3]) { const F = K.F(st), T = F + 11, H = K.CL(st) - F, r = st === 2 ? 'bc2' : 'bc3', [d0, d1, dh] = st === 2 ? [634, 3334, 2180] : [755, 3265, 2430], pa = st === 2 ? [190, 490] : [215, 555], pb = st === 2 ? [3530, 3830] : [3465, 3805];
  cur = G[st]; K.wipe(st, 1000, 2400, 100, 3920, ['noithat']); K.relight(r, st, 1000, 2400, 100, 3920); K.wipe(st, 2300, 2420, 3380, 3620, ['dien']); RC[r].ip = 0; K.E.el(r, st, 'x', 2394, -1, st === 2 ? 3462 : 3400, 400, 'ip'); cur = G[st]; LAYER = 'noithat';
  // sàn, rãnh
  K.on('san', () => { K.box(1200, 2400, 100, 3920, F + 8, T, outF, nc); K.item('Rãnh thu nước khe hẹp 70', () => { K.box(1130, 1200, 100, 3920, F + 8, F + 8.6, L.dark, nc); for (const x of [1130, 1147, 1164, 1181]) K.box(x, x + 9, 100, 3920, F + 8, T, gold, nc); K.box(1194, 1200, 100, 3920, F + 8, T, gold, nc); }); });
  // tường quanh cửa
  K.skin(st, 'x', 2400, -1, 100, 3920, 11, H, WALLC, [[d0, d1, 0, dh]]);
  K.on('cua', () => K.item('Nẹp cửa giật bậc ngà', () => L.casing('x', 2396, -1, d0, d1, T, F + dh)));
  K.item('Trụ múi ngà, đỉnh giật bậc', () => { for (const [a, b] of [pa, pb]) { L.wbox('x', 2396, -1, a - 14, b + 14, T, F + 130, 0, 44, L.marbleB); L.wbox('x', 2396, -1, a - 6, b + 6, F + 130, F + 142, 0, 40, gold); L.wbox('x', 2396, -1, a, b, F + 142, F + 1660, 0, 18, L.ivory); L.flute('x', 2378, -1, a, b, F + 142, F + 1660, L.ivory, { pitch: 50, depth: 16 }); for (const [e, z, h] of [[8, 1660, 36], [-22, 1704, 36], [-56, 1748, 36]]) { L.wbox('x', 2396, -1, a - e, b + e, F + z, F + z + h, 0, 40 + e, L.ivory); L.wbox('x', 2396, -1, a - e, b + e, F + z + h, F + z + h + 8, 0, 42 + e, gold); } }
    for (const [a, b] of [[104, d0 - 70], [d1 + 70, 3916]]) L.wbox('x', 2396, -1, a, b, T, F + 100, 0, 12, L.marbleB, nc);
    L.wbox('x', 2396, -1, 104, 3916, F + H - 46, F + H - 2, 0, 34, L.ivory, nc); L.wbox('x', 2396, -1, 104, 3916, F + H - 54, F + H - 46, 0, 26, gold, nc); });
  if (st === 2) K.item('Phù điêu quạt trên cửa', () => { const y = 1984, z = F + dh + 76; L.fan('x', 2396, -1, y, z, 110, 520, { n: 13, mats: [L.ivory, L.velB, L.ivory, L.teal], depths: [14, 22], gap: 8, tip: 30 }); L.wall('x', [[y - 100, z], ...L.arc(y, z, 100, 0, PI, 20)], 2396, -1, 0, 26, gold); });
  else K.item('Đỉnh cửa giật bậc', () => { for (const [hw, h] of [[900, 44], [620, 88], [340, 132]]) { L.wbox('x', 2396, -1, 2010 - hw, 2010 + hw, F + dh + 72, F + dh + 72 + h, 0, 14 + h * 0.14, L.ivory); L.wbox('x', 2396, -1, 2010 - hw, 2010 + hw, F + dh + 72 + h, F + dh + 79 + h, 0, 17 + h * 0.14, gold); } });
  // đèn
  for (const y of [1000, 3020]) K.E.dl(r, st, 1450, y, 'ip'); cur = G[st]; LAYER = 'noithat';
  for (const [a, b] of [pa, pb]) { const y = (a + b) / 2; L.sconce('x', 2394, -1, y, F + 2020, { r: 112 }); K.rec(r, 'wall', { f: 'x', c: 2394, a: y, h: 2020, x: 2394, y, txt: 'vỏ sò opal, 6 W 2 700 K, IP65' }); K.glow('x', 2350, -1, Math.max(104, y - 430), Math.min(3916, y + 430), 1250, H - 10, { type: 'pool', k: 0.45, st }); }
  // cây góc A: chậu tròn · góc B: bồn múi dài
  const by = st === 2 ? 335 : 345; K.contact(st, 1945, 2345, by - 190, by + 190, 0.5, 14); K.contact(st, 1730, 1980, 170, 420, 0.42, 14);
  L.pot(2140, by, T, { r: 180, h: 420, mat: st === 2 ? L.tealD : L.ivory }); if (st === 2) topi(2140, by, T + 400, [330, 690, 960], [205, 150, 100]); else L.palm(2110, by + 20, T + 400, { h: 900, r: 150, n: 11 });
  L.pot(1850, 290, T, { r: 118, h: 260, mat: L.velB }); K.plant(1850, 290, T + 240, { h: 260, r: 150, kind: 'fine', n: 42, l: [0.24, 0.42] });
  { const y0 = st === 2 ? 3600 : 3560, y1 = 3895, ym = (y0 + y1) / 2; K.contact(st, 1720, 2350, y0, y1, 0.5, 14); const s = planter(1732, 2345, y0, y1, T, 420, st === 2 ? L.ivory : L.tealD, `Bồn múi 613 × ${y1 - y0} × 420`); if (st === 2) L.palm(2120, ym - 10, s, { h: 920, r: 130, n: 10 }); else topi(2150, ym, s, [270, 560], [160, 115]); K.plant(1870, ym, s, { h: 250, r: 150, kind: 'fine', n: 46, l: [0.24, 0.42] });
    K.on('den', () => { K.cyl(2000, ym - 60, s, s + 60, 16, gold, { seg: 14 }); K.cyl(2000, ym - 60, s + 60, s + 63, 12, M.lamp, nc); }); K.rec(r, 'spot', { x: 2000, y: ym, txt: 'cắm rọi cây 3 W 2 700 K, IP67, 24 V' }); }
  for (const [y, xx] of [[190, 2140], [3885, 2250]]) K.item('Ống tưới nhỏ giọt Ø8', () => K.tube([[2392, y, T + 135], [2374, y, T + 140], [2372, y, T + 420], [xx, y + (y < 1000 ? 40 : -50), T + 432]], 4, gold, { seg: 20 }));
}
// ---- T2: ghế ôm múi nhìn ra phố, bàn tròn, thảm quạt
{ const st = 2, F = K.F(2), T = F + 11; cur = G[2]; LAYER = 'noithat';
  L.rug(1480, 2372, 1850, 3330, T, { kind: 'scallop', tone: 'teal' }); K.contact(2, 1800, 2365, 1950, 3190, 0.45, 26);
  K.item('Ghế ôm ngoài trời 1 260 × 570, gối', () => { L.tub(2076, 2570, T + 12, PI / 2, { w: 1260, d: 570, h: 740, arm: 580, seat: 410, mat: L.velB, seats: 2, th: 90, r: 150, name: 'Ghế ôm ngoài trời nhung múi' }); L.pillow(2135, 2280, T + 568, 340, 330, 120, L.velT, { lean: 0.35, yaw: PI / 2 - 0.2, fan: true }); L.pillow(2135, 2860, T + 568, 340, 330, 120, L.velI, { lean: 0.35, yaw: PI / 2 + 0.2 }); });
  K.contact(2, 1960, 2260, 3270, 3570, 0.4, 14); K.item('Bàn trà Ø320, bộ trà', () => { L.table(2090, 3415, T, { r: 160, h: 440, base: L.tealD, br: 84 }); const z = T + 440, x = 2100, y = 3440; K.lathe(x, y, z, [[0, 0], [38, 0], [56, 20], [60, 44], [48, 72], [26, 82], [24, 90], [0, 92]], M.ceramicW, 28); L.ball(x, y, z + 98, 9, gold); K.cyl(x, y, z + 40, z + 45, 61, gold, { open: true }); K.tube([[x - 50, y, z + 38], [x - 76, y, z + 58], [x - 88, y, z + 82]], 6, M.ceramicW, { seg: 10 }); for (const [a, b] of [[2020, 3370], [2120, 3330]]) K.lathe(a, b, z, [[0, 0], [18, 0], [30, 44], [32, 50], [28, 50], [18, 8], [0, 6]], L.blush, 20); });
  K.item('Giá phơi xếp gọn 300 (khi gập 60)', () => { const y = 340, z = F + 1430; L.wbox('x', 2360, -1, y - 150, y + 150, z, z + 80, 0, 26, L.teal); L.wbox('x', 2360, -1, y - 150, y + 150, z + 80, z + 87, 0, 30, gold); for (const s of [-90, 0, 90]) L.ball(2326, y + s, z + 34, 12, gold); });
}
// ---- T3: hai ghế vỏ sò, bàn trụ múi mặt đá đen
{ const F = K.F(3), T = F + 11, cx = 2080, ty = 2640; cur = G[3]; LAYER = 'noithat';
  for (const [y, rot, m] of [[2060, PI - 0.1, L.velB], [3205, 0.1, L.velB]]) { K.contact(3, cx - 240, cx + 240, y - 240, y + 240, 0.38, 14); L.shellChair(cx, y, T, rot, { mat: m, w: 520, h: 800, seat: 440, name: 'Ghế vỏ sò ngoài trời' }); }
  K.contact(3, cx - 180, cx + 180, ty - 180, ty + 180, 0.4, 14); K.item('Bàn trụ múi Ø540 × 720, đèn, cốc', () => { L.table(cx, ty, T, { r: 270, h: 720, top: 'B', base: L.ivory, br: 92 }); const z = T + 720; for (const [x, y] of [[cx - 110, ty - 120], [cx - 40, ty + 160]]) { K.cyl(x, y, z, z + 5, 58, gold, { seg: 32 }); K.lathe(x, y, z + 5, [[0, 0], [22, 0], [36, 46], [38, 58], [34, 58], [22, 8], [0, 6]], M.ceramicW, 22); } });
  K.on('den', () => K.item('Đèn bàn sạc cầu opal', () => { const z = T + 720; K.cyl(cx + 120, ty, z, z + 12, 46, gold); K.cyl(cx + 120, ty, z + 12, z + 90, 9, gold); K.cyl(cx + 120, ty, z + 90, z + 98, 50, gold); L.ball(cx + 120, ty, z + 140, 46, L.opal); })); K.rec('bc3', 'table', { x: cx + 120, y: ty, txt: 'đèn bàn sạc cầu opal 2 W 2 700 K, IP54' }); K.glow('z', T + 722, 1, cx - 150, cx + 270, ty - 210, ty + 210, { type: 'pool', k: 0.3, st: 3 });
}
cur = G[2]; K.light(1720, 3250, K.F(2) + 1150, { i: 1.1, d: 3.6 }); K.light(1720, 850, K.F(2) + 1300, { i: 0.9, d: 3.4 }); cur = G[3]; K.light(1720, 3150, K.F(3) + 1150, { i: 1.1, d: 3.6 }); K.light(1720, 900, K.F(3) + 1300, { i: 0.9, d: 3.4 });
K.view(2, 'Ban công T2 · ghế ôm', 1330, 700, [2180, 2900, 820]);
K.view(3, 'Ban công T3 · ghế vỏ sò', 1340, 860, [2150, 2900, 800]);
K.view(2, 'T2 · nhìn về trục A', 1360, 3400, [2200, 500, 1050]);
K.spec({ title: 'Hồ sơ · Ban công tầng 2 + 3', style: 'Hiên khách sạn biển thập niên 30: trụ múi ngà, quạt phù điêu trên cửa, ghế nhung ngoài trời nhìn ra phố.',
  palette: [['Hồng cát', '#ecd2c6', 'Tường quanh cửa'], ['Ngà', '#f5ece0', 'Trụ múi, nẹp cửa'], ['Nhung hồng đất', '#c08c82', 'Ghế T2, T3'], ['Xanh ngọc sâu', '#41696c', 'Chậu, gối'], ['Đá trắng hồng', '#d9cdc2', 'Sàn'], ['Xanh ngọc', '#4f7577', 'Chốt sàn'], ['Đồng xước', '#c99a4e', 'Chỉ, đèn, miệng chậu']],
  rows: [['Sàn', 'Porcelain nhám 300 × 300 R11, chốt thoi xanh ngọc viền vàng, ron 3. Dốc 1,5 % từ cửa ra lan can; mặt sàn sát cửa thấp hơn trong nhà ≥ 20.'],
    ['Thoát nước', 'Rãnh khe hẹp 70 sát chân lan can, nhấc được, ≥ 2 phễu và một lỗ tràn. Chống thấm 2 lớp, lên tường 300, ngâm thử 24 h.'],
    ['Tường, trụ', 'Sơn ngoài trời #ecd2c6 phối theo mẫu. Hai trụ múi GRC hoặc xốp phủ vữa sơn ngà, rộng 300 – 340, cao 1 800, đỉnh giật bậc, đế đá đen. Lan can, tường bên, trần giữ theo mặt tiền.'],
    ['Cửa', 'Giữ cửa lùa. Nẹp ngà giật bậc 70, chỉ đồng. T2 có quạt phù điêu bán kính 520; T3 đỉnh giật bậc. Cánh phía trục A là lối ra, không đặt đồ. Thêm chốt trẻ em cao ≥ 1 500.'],
    ['T2 · chỗ ngồi', 'Ghế ôm 1 260 × 570 × 740, ngồi 410; bàn Ø320 × 440; thảm PP vảy cá 890 × 1 480. Lối trước ghế ≈ 660.'],
    ['T3 · chỗ ngồi', '2 ghế vỏ sò 520 rộng, bàn trụ múi Ø540 × 720 mặt đá đen.'],
    ['Vải', 'Nhung ngoài trời (sợi nhuộm, chống UV), mút thoát nước, vỏ tháo giặt. Cất khi mưa lớn.'],
    ['Cây, chậu', 'T2 nguyệt quế tỉa ba cầu, cọ quạt; T3 cọ quạt, nguyệt quế tỉa hai cầu; dương xỉ thấp. Chậu múi Ø360, Ø236, bồn 613 × 300 cao 420, đất nhẹ, tưới nhỏ giọt hẹn giờ.'],
    ['Đèn', 'Mỗi tầng: 2 downlight 7 W IP44, 2 đèn vỏ sò 6 W IP65, 1 cắm rọi cây IP67; T3 đèn bàn sạc. 2 700 – 3 000 K. Ổ IP66 cao 400 dời sát nẹp cửa trục B.'],
    ['Phơi gấp T2', 'Giá xếp 300 cao 1 450, chỉ cho khăn; đồ nặng phơi ở sân thượng.'],
    ['Bảo trì, chi phí', 'Vét rãnh mỗi tháng, tỉa cầu cây mỗi 6 tuần, chi tiết đồng nên là inox mạ PVD. Mức chi phí ước tính: trung bình – cao.']],
  note: '<b>An toàn trẻ nhỏ:</b> không đặt gì trong 600 tính từ mặt trong lan can. Ghế và bàn vẫn có thể bị kéo ra để trèo: neo ghế T2 và bàn T3, cất ghế T3 khi không dùng, khoá cửa, không để trẻ ở ban công một mình.', replaces: [] });
}, [['Chậu và bồn múi', /^(Chậu|Bồn|Ống|loose noithat)/], ['Trụ múi, nẹp cửa, quạt phù điêu', /^(Trụ|Phù|Đỉnh|Nẹp)/, 'cua'], ['Đèn ban công', /^(Đèn|loose den)/], ['Bộ ghế, bàn ban công', /^(Ghế|Bàn|Giá phơi)/]]),

'12': lite(() => {
// ================= 12 · SÂN THƯỢNG TRƯỚC + SAU (tum) =================
// Ý: sàn tắm nắng Deco: giàn vòm ngà căng bạt sọc hồng, lam ngà đỉnh lượn vỏ sò, quạt phù điêu lớn sau sofa. Giữ giếng trời, rào, khoảng lùi 600, lam dàn nóng, điểm nước, lối cửa tum.
cur = G[3]; LAYER = 'tum4';
const L = STY.lib, F = K.F(4), Z = F + 10, M = K.M, R = K.R, gold = M.brass, N0 = { cast: false }, PI = Math.PI;
let nw = 0; for (const [a, b] of [[1112, 7930], [11160, 13808]]) {
  nw += K.wipe(4, a, b, 90, 3930, ['noithat']); nw += K.wipe(4, a, b, 90, 3930, ['bancong'], -50, 700); nw += K.wipe(4, a, b, 90, 3930, ['dien']);
  nw += K.relight('st', 4, a, b, 90, 3930, -50, 3400);
}
RC.st.ip = 0; RC.st.hv = 0;
const T0 = '#c08c82', O0 = '#5f8486', slat = K.std({ color: '#efe3d6', roughness: 0.6 }), mTerraW = K.paintMat('#86a3a2'), mTerra = K.std({ color: T0, roughness: 0.75 }), mOlive = L.tealD, mPlant = K.std({ color: '#ead3c6', roughness: 0.85 }), mSoil = K.std({ color: '#4a3a2c', roughness: 1 });
const mGravel = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#8f8373'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { const h = R(28, 40), s = R(8, 20), l = R(48, 78), r = R(3, 8); g.fillStyle = 'rgba(40,30,22,.4)'; const x = R(0, 512), y = R(0, 512); g.beginPath(); g.ellipse(x + 1, y + 2, r, r * 0.75, 0, 0, 7); g.fill(); g.fillStyle = `hsl(${h},${s}%,${l}%)`; g.beginPath(); g.ellipse(x, y, r, r * R(0.6, 0.9), R(0, 3), 0, 7); g.fill(); } const t = K.tx(c, 700); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.95 }); })();
// ---------------- lá: một hình lá 6 tam giác, tất cả dùng InstancedMesh
const leafG = (() => { const g = new THREE.BufferGeometry(), P = [[0, 0, 0], [-0.36, 0.22, 0.09], [-0.44, 0.52, 0.12], [0, 1, -0.04], [0.44, 0.52, 0.12], [0.36, 0.22, 0.09], [0, 0.5, 0]], v = []; for (let i = 0; i < 6; i++) v.push(...P[6], ...P[(i + 1) % 6], ...P[i]); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(36), 2)); g.computeVertexNormals(); return g; })();
const up = new THREE.Vector3(0, 1, 0), qd = (a, t) => new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t))).multiply(new THREE.Quaternion().setFromAxisAngle(up, R(0, 6.28)));
const G1 = [0.20, 0.27], col = (h = G1, l = [0.2, 0.4], s = [0.24, 0.42]) => K.hsl(R(...h), R(...s), R(...l));
const tuft = (o, x, y, z, h, n, { w = 11, spread = 0.55, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), L = h * R(0.6, 1); o.push({ p: [x + R(-30, 30), y + R(-30, 30), z], s: [w * R(0.7, 1.3), L, L * 0.4], q: qd(a, R(0.04, spread)), c: col(hue, l, s) }); } };
const bush = (o, x, y, z, r, h, n, { len = 70, asp = 0.5, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), e = Math.acos(R(-0.2, 1)), k = R(0.55, 1), L = len * R(0.7, 1.25); o.push({ p: [x + Math.cos(a) * Math.sin(e) * r * k, y + Math.sin(a) * Math.sin(e) * r * k, z + h * 0.45 + Math.cos(e) * h * 0.55 * k], s: [L * asp, L, L * 0.6], q: qd(a, Math.min(2, e + R(-0.4, 0.7))), c: col(hue, l, s) }); } };
const vine = (o, x0, x1, y, dy, z0, z1, n, seeds) => { for (let i = 0; i < n; i++) { const [cx, sp] = seeds[Math.floor(R(0, seeds.length))], v = R() ** 1.25, x = cx + (R() + R() - 1) * sp * (0.45 + 0.7 * v); if (x < x0 || x > x1) { continue; } const L = R(45, 82); o.push({ p: [x, y + dy * R(0, 70), z0 + (z1 - z0) * v], s: [L * 0.62, L, L * 0.6], q: qd(dy > 0 ? R(0.3, 2.8) : R(3.5, 5.9), R(1.1, 2.4)), c: col([0.22, 0.29], [0.19, 0.38]) }); } };
const flowers = (o, x, y, z, r, h, n, hue = [0.03, 0.06]) => { for (let i = 0; i < n; i++) o.push({ p: [x + R(-r, r), y + R(-r, r), z + h * R(0.75, 1.1)], s: [26, 34, 20], q: qd(R(0, 6.28), R(0, 1.2)), c: K.hsl(R(...hue), 0.55, R(0.5, 0.66)) }); };
const outF = L.cabochon({ s: 600, base: '#d9cdc2', dot: '#4f7577', grout: '#a89c92', d: 80, line: '#c9a566', rough: 0.85 });
// ---- BỀ MẶT
K.on('san', () => K.item('Sàn sân thượng', () => { K.box(2900, 5400, 100, 3920, F, Z, outF, N0); K.box(5400, 6400, 100, 2920, F, Z, outF, N0); K.box(6400, 7919, 100, 3920, F, Z, outF, N0); K.box(1112, 2900, 100, 3920, F, Z - 4, mGravel, N0); K.box(11170, 13808, 100, 3920, F, Z, outF, N0); }));
K.item('Tấm lát quạt bước chân', () => { for (let i = 0; i < 4; i++) { const x = 1140 + i * 440; K.round(x, x + 380, 760, 2560, Z - 6, Z + 1, 3, K.M.floorOut); K.box(x + 40, x + 340, 800, 806, Z + 1, Z + 1.8, gold, N0); K.box(x + 40, x + 340, 2514, 2520, Z + 1, Z + 1.8, gold, N0); } });
const RUN = [[1112, 6300], [6500, 7919], [11170, 13808]];
for (const [a, b] of RUN) { K.skin(4, 'y', 100, 1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 100, 1, a, b, 10, 100, L.marbleB, [], 10); }
K.on('tuongngan', () => K.item('Sơn ngoài trời, len đá', () => {
  for (const [a, b] of RUN) { K.skin(4, 'y', 3920, -1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 3920, -1, a, b, 10, 100, L.marbleB, [], 10); }
  K.skin(4, 'x', 7919, -1, 0, 1225, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 7919, -1, 1225, 3820, 100, 3258, mTerraW);
  K.skin(4, 'x', 7919, -1, 200, 1225, 3030, 3258, M.p1); K.skin(4, 'x', 7919, -1, 3820, 4020, 100, 3030, M.p1);
  K.skin(4, 'x', 7919, -1, 1225, 3910, 10, 100, L.marbleB, [], 10);
  K.skin(4, 'x', 11170, 1, 0, 4020, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 11170, 1, 1225, 3910, 10, 100, L.marbleB, [], 10);
  K.skin(4, 'y', 3820, -1, 6300, 6500, 10, 3030, M.p1); }));
K.skin(4, 'y', 200, 1, 6300, 6500, 10, 3030, M.p1);
K.on('tran', () => K.box(6500, 7918, 200, 3820, 13826, 13830, M.p2, N0));
K.item('Nẹp cửa tum giật bậc', () => { for (const [x, d] of [[7915, -1], [11174, 1]]) L.casing('x', x, d, 275, 1175, Z, F + 2180); });
K.item('Chỉ đồng tường bên, gờ ngà', () => { for (const [a, b] of RUN) for (const [c, d] of [[104, 1], [3916, -1]]) { L.wbox('y', c, d, a, b, F + 1126, F + 1158, 0, 14, L.ivory, N0); L.wbox('y', c, d, a, b, F + 1120, F + 1126, 0, 11, gold, N0); } });
// ---- LAM CHẮN: đứng, khe ≤ 95, đỉnh lượn vỏ sò, thanh ngang ở phía ngoài
const battens = (x0, x1, side, z0, z1, amp = 230, mod = 1150) => { const n = Math.round((x1 - x0) / 120), k = Math.max(1, Math.round((x1 - x0) / mod)); for (let i = 0; i <= n; i++) { const x = x0 + 15 + (x1 - x0 - 30) * i / n, u = ((x - x0) / (x1 - x0) * k) % 1 * 2 - 1, top = F + z1 + amp * Math.sqrt(Math.max(0, 1 - u * u)); K.box(x - 13, x + 13, side ? 3882 : 110, side ? 3910 : 138, F + z0, top, slat); K.box(x - 14, x + 14, side ? 3881 : 109, side ? 3911 : 139, top, top + 12, gold); } for (const z of [1230, z1 - 60]) K.box(x0, x1, side ? 3910 : 104, side ? 3916 : 110, F + z, F + z + 40, gold); };
K.item('Lam ngà đỉnh lượn vỏ sò', () => { battens(1180, 6280, 1, 180, 1800); battens(1180, 3630, 0, 180, 1800); battens(3660, 6280, 0, 180, 2100); battens(6520, 7800, 0, 180, 2100); battens(6520, 7800, 1, 180, 2700); battens(11680, 13780, 0, 180, 2100); battens(11200, 13780, 1, 180, 2100); });
// ---- GIÀN VÒM + BẠT SỌC
const arcZ = y => { const c = 3668 / 2, h = 420, rr = (c * c + h * h) / (2 * h), yy = y - 2010; return F + 2540 + h - rr + Math.sqrt(rr * rr - yy * yy); };
K.item('Giàn vòm nhôm ngà tháo lắp', () => { for (const x of [3000, 5270]) for (const y of [192, 3824]) { K.box(x - 75, x + 75, y - 44, y + 64 - (y > 2000 ? 0 : 0), Z, Z + 12, gold); K.box(x - 40, x + 40, y - 40, y + 40, Z + 12, F + 2420, slat); for (const [e, z] of [[14, 2280], [26, 2330], [38, 2380]]) { const o = y < 2000 ? [y - 44, y + 40 + e] : [y - 40 - e, y + 44]; K.box(x - 40 - e, x + 40 + e, o[0], o[1], F + z, F + z + 40, slat); K.box(x - 40 - e, x + 40 + e, o[0], o[1], F + z + 40, F + z + 46, gold); } L.flute('y', y < 2000 ? y + 40 : y - 40, y < 2000 ? 1 : -1, x - 36, x + 36, Z + 120, F + 2260, slat, { pitch: 24, depth: 8 }); }
  for (const y of [156, 3784]) { K.box(2860, 6040, y, y + 80, F + 2420, F + 2540, slat); K.box(2860, 6040, y + (y < 2000 ? 80 : -4), y + (y < 2000 ? 84 : 0), F + 2434, F + 2442, gold); }
  const ys = Array.from({ length: 25 }, (_, i) => 176 + 3668 * i / 24); for (let i = 0; i < 6; i++) { const x = 2900 + i * 620; K.ext('x', [...ys.map(y => [y, arcZ(y)]), ...ys.slice().reverse().map(y => [y, arcZ(y) - 78])], x - 22, x + 22, slat); }
  for (let i = 1; i < 12; i++) { const y = 176 + 3668 * i / 12; K.box(2900, 6020, y - 12, y + 12, arcZ(y) - 60, arcZ(y) - 30, slat); } });
K.item('Bạt sọc hồng ngà tháo được', () => { const n = 13, m = [K.std({ color: '#f7ede1', roughness: 0.95, side: THREE.DoubleSide }), K.std({ color: '#d9a196', roughness: 0.95, side: THREE.DoubleSide })]; for (let i = 0; i < n; i++) { const x0 = 2850 + i * 146, x1 = x0 + 146; L.grid(1, 24, (u, v) => { const y = 150 + 3720 * v; return [x0 + (x1 - x0) * u, y, arcZ(Math.max(177, Math.min(3843, y))) + 10, 0, 0]; }, m[i % 2]); } });
// ---- BỒN CÂY múi, cây
const planter = (x0, x1, y0, y1, h, m) => { const p = L.rrect(x0 + 10, x1 - 10, y0 + 10, y1 - 10, 90), o = L.rrect(x0, x1, y0, y1, 98), i = L.rrect(x0 + 28, x1 - 28, y0 + 28, y1 - 28, 76); K.ext('z', L.rrect(x0 + 40, x1 - 40, y0 + 40, y1 - 40, 70), Z, Z + 50, L.dark); K.ext('z', p, Z + 50, F + h - 80, m); L.flutePath([...p, p[0]], Z + 50, F + h - 30, m, { pitch: 56, depth: 11, seg: 3 }); K.ext('z', o, F + h - 30, F + h, gold, [i]); K.ext('z', i, F + h - 82, F + h - 50, mSoil, [], N0); };
K.item('3 bồn cây múi', () => { planter(1720, 4120, 240, 635, 450, L.ivory); planter(1720, 2880, 2820, 3775, 500, L.tealD); planter(2890, 5365, 3295, 3775, 450, L.ivory); });
// cây nguyệt quế: thân chụm 3 nhánh, tán xốp
K.item('Cây nguyệt quế cao ≈ 2 600', () => { const bk = K.std({ color: '#8a7460', roughness: 0.95 }), o = [], x = 2260, y = 3330, z = F + 440, tips = [];
  for (const [a, dx, dy, h, r] of [[0, -230, -120, 1450, 24], [1, 210, -190, 1600, 27], [2, 40, 190, 1750, 25]]) { const e = [x + dx, y + dy, z + h]; K.tube([[x + dx * 0.1, y + dy * 0.1, z], [x + dx * 0.25, y + dy * 0.35, z + h * 0.35], [x + dx * 0.8, y + dy * 0.6, z + h * 0.72], e], r, bk, { seg: 14 });
    for (let k = 0; k < 5; k++) { const an = a * 2.1 + k * 1.257, rr = R(150, 330), t = [e[0] + Math.cos(an) * rr, e[1] + Math.sin(an) * rr, e[2] + R(-60, 330)]; K.tube([[x + dx * 0.85, y + dy * 0.75, z + h * 0.78], [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2, e[2] + 20], t], 8, bk, { seg: 6 }); tips.push(t); } }
  for (const t of tips) bush(o, t[0], t[1], t[2] - 110, R(170, 230), 270, 52, { len: 92, hue: [0.22, 0.28], l: [0.2, 0.42] });
  K.inst(leafG, M.leaf, o); });
const ballG = (() => { const g = new THREE.BufferGeometry(), v = [0, 0, 0, -0.5, 0.45, 0.16, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0.5, 0.45, 0.16]; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(12), 2)); g.computeVertexNormals(); return g; })(), core = K.std({ color: '#2c4526', roughness: 1 }), topi = (o, x, y, z, r) => { const zc = z + r * 0.8, n = Math.round(360 * (r / 170) ** 2); L.ball(x, y, zc, r - 14, core); for (let i = 0; i < n; i++) { const u = 1 - 1.75 * (i + 0.5) / n, a = i * 2.39996, e = Math.sqrt(1 - u * u), d = new THREE.Vector3(Math.cos(a) * e, u, Math.sin(a) * e), t = d.clone().add(new THREE.Vector3(R(-1, 1), R(-0.5, 1.1), R(-1, 1)).multiplyScalar(1.1)).normalize(), q = r - R(12, 24); o.push({ p: [x + d.x * q, y + d.z * q, zc + d.y * q], s: [R(34, 48), R(50, 70), 40], q: new THREE.Quaternion().setFromUnitVectors(up, t), c: K.hsl(R(0.26, 0.32), R(0.32, 0.45), R(0.2, 0.34) + 0.05 * u) }); } };
K.item('Cầu cây tỉa, cỏ, hoa hồng nhạt', () => { const o = [], b = []; for (let i = 0; i < 5; i++) topi(b, 1980 + i * 470, 437, F + 390, i % 2 ? 130 : 175); for (let i = 0; i < 4; i++) { const x = 2215 + i * 470; tuft(o, x, 437, F + 395, 430, 40, { l: [0.3, 0.5], s: [0.2, 0.34], hue: [0.17, 0.23] }); }
  for (let i = 0; i < 6; i++) { const x = 3120 + i * 400; if (i % 2 === 0) topi(b, x, 3540, F + 390, 185); else { bush(o, x, 3540, F + 385, 170, 280, 100, { len: 80 }); flowers(o, x, 3540, F + 385, 130, 300, 22, [0.0, 0.04]); } } for (const [x, y] of [[1860, 2960], [2720, 2960], [2720, 3620], [1860, 3620]]) topi(b, x, y, F + 440, 120); for (const x of [2140, 2440]) tuft(o, x, 2950, F + 445, 330, 36, { l: [0.3, 0.5], hue: [0.17, 0.23], s: [0.2, 0.34] }); K.inst(leafG, M.leaf, o); K.inst(ballG, M.leaf, b); });
// ---- GÓC ĂN: băng múi, bàn đá hai đầu bo, ghế vỏ sò
K.item('Băng nhung ngoài trời 1 800 × 400', () => { const p = L.rrect(2990, 4750, 2894, 3262, 120); K.ext('z', L.rrect(3020, 4720, 2920, 3240, 100), Z, Z + 50, L.dark); K.ext('z', p, Z + 50, F + 372, L.tealD); L.flutePath([...p, p[0]], Z + 64, F + 360, L.tealD, { pitch: 48, depth: 11, seg: 4 }); K.ext('z', L.rrect(2978, 4762, 2882, 3274, 126), F + 360, F + 374, gold); for (let i = 0; i < 9; i++) K.round(2970 + i * 200 + 1, 3170 + i * 200 - 1, 2872, 3282, F + 374, F + 470, 34, L.velB); });
K.item('Bàn đá hai đầu bo 1 500 × 740', () => { const y = 2450; K.ext('z', L.stadium(3120, 4620, 2080, 2820), F + 716, F + 740, L.marbleW); K.ext('z', L.stadium(3130, 4610, 2090, 2810), F + 706, F + 716, gold); K.ext('z', L.stadium(3200, 4540, 2160, 2740), F + 690, F + 706, L.dark); for (const x of [3500, 4240]) { K.cyl(x, y, Z, Z + 26, 220, L.marbleB, { seg: 40 }); K.cyl(x, y, Z + 26, Z + 36, 180, gold, { seg: 40 }); L.reed(x, y, Z + 36, F + 660, 110, L.ivory, { pitch: 40, depth: 12 }); K.cyl(x, y, F + 660, F + 690, 180, gold, { seg: 40 }); } });
for (const x of [3490, 4260]) L.shellChair(x, 1800, Z, PI + (x < 4000 ? 0.12 : -0.12), { mat: L.velT, w: 560, h: 810, seat: 450, name: 'Ghế vỏ sò ngoài trời' });
K.item('Đồ bày bàn', () => { const z = F + 740, o = K.std({ color: '#d58a4a', roughness: 0.6 }); K.cyl(3870, 2450, z, z + 10, 70, gold); K.cyl(3870, 2450, z + 10, z + 76, 15, gold); K.lathe(3870, 2450, z + 72, [[0, 0], [70, 6], [150, 38], [156, 48], [146, 46], [0, 12]], L.blush, 40); for (const [a, b, c] of [[-45, 20, 114], [40, 40, 114], [15, -48, 114], [0, 5, 160]]) L.ball(3870 + a, 2450 + b, z + c, 36, o); for (const [x, y] of [[3480, 2230], [4270, 2230], [3480, 2680], [4270, 2680]]) { K.cyl(x, y, z, z + 6, 120, M.ceramicW, { seg: 36 }); K.cyl(x, y, z + 6, z + 8, 84, gold, { seg: 36 }); K.cyl(x, y, z + 8, z + 10, 78, M.ceramicW, { seg: 36 }); K.lathe(x + 170, y + 20, z, [[0, 0], [28, 0], [28, 4], [4, 8], [4, 66], [34, 98], [38, 120], [34, 120], [30, 100], [0, 70]], gold, 18); } });
L.tableLamp(3870, 2700, F + 740, { h: 300, mat: L.velB }); K.rec('st', 'table', { x: 3870, y: 2700, txt: 'đèn bàn sạc chao quạt, 2 W 2 700 K, IP54' });
// ---- QUẦY RỬA, NƯỚNG ĐIỆN
K.item('Quầy múi rửa, nướng điện 1 600 × 550', () => { const x0 = 4250, x1 = 5850, y0 = 240, r = 170, prof = (e, y1) => [[x0 + e, y0], [x1 - e, y0], ...L.arc(x1 - e - r, y1 - r, r, 0, PI / 2, 8), ...L.arc(x0 + e + r, y1 - r, r, PI / 2, PI, 8)], bd = prof(14, 750), s0 = 5310, s1 = 5710, t0 = 330, t1 = 640; K.ext('z', prof(50, 700), Z, F + 90, L.marbleB); K.ext('z', bd, F + 90, F + 850, L.tealD); L.flutePath([bd[1], ...bd.slice(2), bd[0]], F + 110, F + 838, L.tealD, { pitch: 46, depth: 13 }); K.ext('z', prof(0, 768), F + 90, F + 110, gold); K.ext('z', prof(0, 768), F + 838, F + 852, gold);
  K.ext('z', prof(-10, 784), F + 864, F + 900, L.marbleW, [[[s0, t0], [s1, t0], [s1, t1], [s0, t1]]]); K.box(s0, s1, t0, t1, F + 852, F + 866, MAT.inox); K.cyl(5510, 485, F + 866, F + 870, 26, gold, { seg: 16 }); K.tube([[5510, 285, F + 900], [5510, 285, F + 1130], [5510, 330, F + 1200], [5510, 420, F + 1190], [5510, 436, F + 1130]], 11, gold, { seg: 20 }); for (const s of [-1, 1]) { K.cyl(5510 + s * 80, 285, F + 900, F + 950, 12, gold); K.bar([5510 + s * 80 - 30, 285, F + 955], [5510 + s * 80 + 30, 285, F + 955], 9, 9, gold); }
  K.round(4440, 4980, 340, 680, F + 900, F + 955, 14, M.black); for (let i = 0; i < 13; i++) K.box(4470 + i * 38, 4482 + i * 38, 365, 655, F + 955, F + 963, MAT.steel); });
L.pot(5120, 420, F + 900, { r: 66, h: 120, mat: L.velB }); { const o = []; bush(o, 5120, 420, F + 1000, 85, 150, 60, { len: 42, asp: 0.6, l: [0.28, 0.45] }); K.inst(leafG, M.leaf, o); }
// ---- GÓC TRÀ DƯỚI MÁI: quạt phù điêu
K.item('Quạt phù điêu bán kính 1 050', () => { const y = 2250, z = F + 1010, c = 7915; L.fan('x', c, -1, y, z, 230, 1000, { n: 15, mats: [L.ivory, L.plaster], depths: [26, 14], gap: 9, tip: 60 }); L.ring('x', c, -1, y, z, 1024, 9, 14); L.wall('x', [[y - 200, z], ...L.arc(y, z, 200, 0, PI, 28)], c, -1, 0, 24, gold); L.wall('x', [[y - 130, z], ...L.arc(y, z, 130, 0, PI, 24)], c, -1, 24, 34, L.velB); L.wbox('x', c, -1, 1232, 3816, z - 40, z, 0, 18, L.ivory); L.wbox('x', c, -1, 1232, 3816, z, z + 7, 0, 22, gold); L.frame('x', c, -1, 1300, 3750, F + 1110, F + 3130, { step: 60, w: 7 }); L.wbox('x', c, -1, 1232, 3816, F + 110, F + 118, 0, 12, gold, N0); });
L.rug(5960, 7480, 1540, 2920, Z, { kind: 'fan', tone: 'blush' });
K.item('Sofa ngoài trời 1 700 × 820, gối', () => { L.tub(7480, 2250, Z, PI / 2, { w: 1700, d: 820, h: 800, arm: 600, seat: 430, mat: L.velB, name: 'Sofa ngoài trời nhung múi' }); L.pillow(7600, 1690, F + 640, 420, 400, 140, L.velT, { lean: 0.35, yaw: PI / 2 - 0.25, fan: true }); L.pillow(7600, 2810, F + 640, 420, 400, 140, L.velT, { lean: 0.35, yaw: PI / 2 + 0.25, fan: true }); L.bolster(7440, 2250, F + 520, 420, 70, L.velG, PI / 2); });
K.item('Bàn trà Ø700 trụ múi, bộ trà', () => { L.table(6560, 2220, Z + 12, { r: 350, h: 370, base: L.tealD }); const z = Z + 382; L.tray(6500, 2200, z, 130); K.lathe(6500, 2190, z + 8, [[0, 0], [40, 0], [64, 22], [66, 50], [40, 84], [14, 92], [12, 106], [0, 110]], M.ceramicW, 26); L.vase(6690, 2330, z, { kind: 'fan', h: 170, mat: L.velB, rot: PI / 2 }); });
L.pouf(6230, 1700, Z + 11, { r: 180, h: 420, mat: L.velT }); L.pouf(5950, 2400, Z, { r: 180, h: 420, mat: L.velG });
L.pot(7500, 3500, Z, { r: 190, h: 460, mat: L.ivory }); L.palm(7440, 3440, Z + 440, { h: 1450, r: 300, n: 13 }); L.pot(6400, 420, Z, { r: 150, h: 400, mat: L.tealD }); { const o = []; tuft(o, 6400, 420, F + 370, 620, 26, { w: 50, spread: 0.3, l: [0.22, 0.4] }); K.inst(leafG, M.leaf, o); }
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
K.item('Bồn rau múi 900 × 500 × 600', () => planter(12300, 13200, 240, 740, 600, L.tealD));
K.item('Rau, gia vị', () => { const o = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = 12390 + i * 145, y = 350 + j * 140; if (j === 2) bush(o, x, y, F + 540, 62, 100, 26, { len: 90, asp: 0.75, l: [0.34, 0.5], hue: [0.2, 0.26] }); else if (j === 1) bush(o, x, y, F + 540, 65, 190, 30, { len: 60, asp: 0.6 }); else tuft(o, x, y, F + 545, 330, 16, { w: 9, spread: 0.3 }); } K.inst(leafG, M.leaf, o); });
K.item('Lam che 4 dàn nóng', () => { const x0 = 11300, x1 = 13200, y0 = 3240, z1 = F + 1720; for (const x of [x0, x1 - 40]) for (const y of [y0 + 30, 3820]) K.box(x, x + 40, y, y + 40, Z, z1 - 40, M.black); for (const z of [F + 110, z1 - 80]) { K.box(x0, x1, y0 + 30, y0 + 70, z, z + 40, M.black); }
  const n = 24; for (let i = 0; i <= n; i++) { const x = x0 + 12 + (x1 - x0 - 24) * i / n; K.box(x - 12, x + 12, y0 - 15, y0 + 28, F + 90, z1 - 40, slat); K.box(x - 13, x + 13, y0 - 16, y0 + 28, z1 - 260 + 210 * Math.abs(((i / n * 3) % 1) * 2 - 1), z1 - 40, mOlive); } for (let i = 0; i < 7; i++) for (const x of [x0 - 12, x1]) K.box(x, x + 12, y0 + 75 + i * 80, y0 + 110 + i * 80, F + 90, z1 - 40, mOlive); for (let i = 0; i < 7; i++) K.box(x0 - 12, x1 + 12, y0 + i * 95, y0 + 40 + i * 95, z1 - 40, z1 - 15, mOlive);
  const w = K.std({ color: '#cfcabd', roughness: 0.6 }), mRing = K.std({ color: '#5a5953', roughness: 0.6 }); for (const z of [F + 130, F + 890]) { for (const y of [3490, 3750]) K.box(11345, 13155, y, y + 40, z - 40, z, M.black); for (const x of [11390, 12320]) { K.round(x, x + 800, 3480, 3790, z, z + 640, 12, w); const c = K.cyl(x + 300, 3478, 0, 8, 235, M.black, { seg: 36 }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x + 300, 3477, z + 320])); for (const q of [90, 160, 225]) { const t = add(new THREE.TorusGeometry(q * S, 4 * S, 5, 32), mRing); t.position.copy(V3([x + 300, 3471, z + 320])); } } } });
const cloth = (x0, x1, y, drop, mat) => { const g = new THREE.PlaneGeometry((x1 - x0) * S, drop * S, 24, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / S, v = 0.5 - p.getY(i) / S / drop; p.setZ(i, (Math.sin(u / 38) * 14 + Math.sin(u / 95) * 12) * v * S); } g.computeVertexNormals(); const m = add(g, mat); m.position.copy(V3([(x0 + x1) / 2, y, F + 1935 - drop / 2])); K.uv(m); };
const ds = m => { const c = m.clone(); c.side = THREE.DoubleSide; return c; };
K.item('Dây phơi inox 3 sợi × 1 950', () => { K.box(11174, 11190, 2080, 2620, F + 1925, F + 1965, M.black); K.box(13120, 13160, 2330, 2370, Z, F + 1930, M.black); K.box(13120, 13160, 2080, 2620, F + 1930, F + 1970, M.black); K.box(13070, 13210, 2280, 2420, Z, Z + 10, M.black); for (const y of [2110, 2350, 2590]) K.bar([11190, y, F + 1945], [13120, y, F + 1945], 5, 5, MAT.inox); });
K.item('Khăn phơi', () => { const lin = c => K.std({ color: c, roughness: 0.95, side: THREE.DoubleSide }); cloth(11420, 11860, 2110, 620, lin('#f7ede1')); cloth(11920, 12220, 2110, 430, lin('#dba99d')); cloth(12280, 12560, 2110, 380, lin('#86a3a2')); });
{ const til = L.scallopTile({ w: 116, cols: ['#e8c0b4', '#f3e2d7'], grout: '#cfa765', rough: 0.3 }); K.item('Vách gạch vảy cá, chậu rửa sân sau', () => { K.box(11174, 11182, 1392, 1948, F + 110, F + 1290, til, N0); L.frame('x', 11182, 1, 1396, 1944, F + 114, F + 1286, { step: 0, w: 9, t: 4 });
  const p = [[11184, 1420], [11184 + 230, 1420], ...L.arc(11184 + 230, 1670, 250, -PI / 2, PI / 2, 18), [11184, 1920]], h = L.arc(11184 + 230, 1670, 205, 0, 2 * PI, 30).slice(0, -1); K.ext('z', p, F + 610, F + 800, L.ivory, [h]); K.ext('z', p, F + 580, F + 610, L.ivory); K.ext('z', p, F + 786, F + 792, gold, [h]); K.cyl(11414, 1670, F + 610, F + 614, 26, gold, { seg: 16 }); L.reed(11400, 1670, Z, F + 580, 90, L.ivory, { pitch: 36, depth: 10 }); K.cyl(11400, 1670, Z, Z + 40, 116, L.marbleB);
  K.tube([[11182, 1670, F + 1010], [11360, 1670, F + 1010], [11390, 1670, F + 990], [11390, 1670, F + 945]], 12, gold, { seg: 14 }); for (const s of [-1, 1]) { K.cyl(11200, 1670 + s * 90, F + 985, F + 1035, 12, gold); L.ball(11200, 1670 + s * 90, F + 1048, 20, L.ivory); } }); }
// ---- ĐÈN
K.on('den', () => K.item('Cầu opal dưới giàn vòm', () => { for (const y of [1000, 3020]) for (let i = 0; i < 6; i++) { const x = 2900 + i * 620, zt = arcZ(y) - 78; K.cyl(x, y, zt - 150, zt, 3.5, gold, { seg: 6 }); K.cyl(x, y, zt - 158, zt - 146, 44, gold, { seg: 20 }); L.ball(x, y, zt - 210, 58, L.opal); } }));
K.rec('st', 'strip', { x: 4400, y: 2010, txt: '12 cầu opal dưới giàn vòm, 2 W 2 700 K, IP65, 24 V' }); K.E.dl('st', 4, 6720, 900, 'surf'); K.E.dl('st', 4, 6720, 2200, 'surf'); cur = G[3]; LAYER = 'tum4';
for (const [c, d, y, h] of [[7915, -1, 1330, 1900], [7915, -1, 3700, 1900], [11174, 1, 1290, 2000]]) { L.sconce('x', c, d, y, F + h, { r: 105 }); K.rec('st', 'wall', { f: 'x', c, a: y, h, x: c, y, txt: 'vỏ sò opal 7 W 2 700 K, IP65' }); }
K.on('den', () => K.item('Đèn trụ, rọi cây IP67', () => { for (const [x, y] of [[1850, 560], [3390, 560], [2290, 2900], [4900, 3400]]) { K.cyl(x, y, F + 400, F + 640, 14, gold, { seg: 14 }); K.cyl(x, y, F + 640, F + 650, 46, gold, { seg: 24 }); L.ball(x, y, F + 694, 46, L.opal); } for (const x of [2050, 2560]) { K.cyl(x, 3080, F + 420, F + 500, 26, gold, { seg: 16 }); K.cyl(x, 3080, F + 500, F + 503, 20, M.lamp, N0); } }));
for (const [x, y] of [[1850, 560], [3390, 560], [2290, 2900], [4900, 3400]]) K.rec('st', 'floor', { x, y, txt: 'trụ cầu opal trong bồn 3 W, 2 700 K, IP67' }); for (const x of [2050, 2560]) K.rec('st', 'spot', { x, y: 3080, txt: 'Rọi cây IP67, 24°' });
K.on('den', () => K.item('LED hắt chân bồn, băng, quầy', () => { K.box(2990, 4750, 2890, 2898, F + 374, F + 384, M.led, N0); K.box(2940, 5315, 3337, 3343, Z + 38, Z + 46, M.led, N0); K.box(1770, 4070, 587, 593, Z + 38, Z + 46, M.led, N0); K.box(4300, 5800, 702, 708, F + 76, F + 86, M.led, N0); }));
K.rec('st', 'strip', { x: 4400, y: 2890, txt: 'LED dây IP67 24 V 2 700 K dưới băng, bồn, quầy và quanh giếng trời ≈ 13 m' });
const GL = [];   // gom quầng sáng cùng loại, cùng độ mạnh thành một lưới
const g = o => (...a) => GL.push([o, a]);
g({ k: 0.3, type: 'pool' })('z', Z, 1, 2850, 4950, 2300, 3300);
for (const [a, b] of [[1150, 2900], [2900, 4200], [4200, 6250]]) { g({ from: 'bottom', k: 0.24 })('y', 100, 1, a, b, 400, 1165); g({ from: 'bottom', k: 0.24 })('y', 3920, -1, a, b, 400, 1165); }
g({ from: 'bottom', k: 0.3 })('y', 100, 1, 12250, 13750, 200, 1165); g({ from: 'bottom', k: 0.3 })('y', 3920, -1, 11250, 13750, 200, 1165); 
g({ k: 0.4, type: 'pool' })('z', F + 742, 1, 3900, 4540, 2160, 2800); g({ k: 0.4, type: 'pool' })('z', Z, 1, 1800, 4100, 480, 900); g({ k: 0.42, type: 'pool' })('z', Z, 1, 4200, 5900, 600, 1050); g({ k: 0.28, type: 'pool' })('z', Z, 1, 3000, 5900, 800, 3000);
for (const y of [1330, 3760]) { g({ type: 'cone', from: 'bottom', k: 0.55 })('x', 7915, -1, y - 420, Math.min(3915, y + 420), 2010, 3200); g({ type: 'cone', k: 0.5 })('x', 7915, -1, y - 380, Math.min(3915, y + 380), 500, 1790); }
g({ k: 0.42, type: 'pool' })('z', F + 560, 1, 5480, 6320, 3040, 3800); g({ from: 'bottom', k: 0.42, type: 'wash' })('y', 3916, -1, 5440, 6290, 480, 1700); g({ k: 0.3, type: 'pool' })('z', Z, 1, 5100, 6750, 2350, 3500);
g({ type: 'cone', from: 'bottom', k: 0.45 })('x', 11174, 1, 900, 1700, 2110, 3000); g({ type: 'cone', k: 0.45 })('x', 11174, 1, 920, 1680, 700, 1890);
K.on('den', () => { const by = {}; for (const e of GL) (by[(e[0].type || 'wash') + (e[0].k < 0.35 ? 'a' : e[0].k > 0.7 ? 'c' : 'b')] ??= []).push(e);
  for (const l of Object.values(by)) { const k = l.reduce((t, e) => t + e[0].k, 0) / l.length; let m0; const out = K.item('Quầng sáng', () => { for (const [o, a] of l) { const m = K.glow(...a, { st: 4, ...o, k }); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } }); out.forEach(m => { m.renderOrder = 3; m.receiveShadow = false; m.userData.glow = k; }); } });
K.light(4450, 1900, F + 2080, { i: 2.1, d: 6.5 }); K.light(6700, 2350, F + 2600, { i: 1.4, d: 5 }); K.light(2250, 2850, F + 900, { i: 1.5, d: 4.5, color: '#ffd9a0' }); K.light(12250, 1500, F + 2150, { i: 1.3, d: 5 });
// ---------------- ổ, công tơ (dời khỏi lưng sofa và dàn nóng)
K.E.el('st', 4, 'x', 7915, -1, 1300, 400, 'ip'); K.E.el('st', 4, 'x', 5840, 1, 480, 600, 'ip');
K.E.el('st', 4, 'x', 11174, 1, 2010, 1300, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2900, 1500, 'hv');
K.item('Phễu thu nước inox 150 × 150', () => { for (const [x, y] of [[1200, 330], [1200, 2690], [13650, 330], [13650, 3000]]) { K.box(x - 75, x + 75, y - 75, y + 75, Z - 4, Z + 3, MAT.inox, N0); for (let i = 0; i < 5; i++) K.box(x - 55, x + 55, y - 54 + i * 24, y - 44 + i * 24, Z + 3, Z + 4, M.black, N0); } });
// ---------------- bóng tiếp xúc
{ let m0; K.on('san', () => K.item('Bóng chân đồ', () => { for (const [a, b, c, d] of [[7070, 7890, 1400, 3100], [6330, 6790, 1990, 2450], [2990, 4750, 2880, 3280], [3280, 3720, 2230, 2670], [4020, 4460, 2230, 2670], [3240, 3740, 1540, 2060], [4010, 4510, 1540, 2060], [6060, 6400, 1530, 1870], [5780, 6120, 2230, 2570], [7320, 7680, 3320, 3680], [5380, 6420, 2890, 3880], [6270, 6530, 290, 550], [1740, 4100, 260, 615], [2890, 5365, 3310, 3760], [1740, 2870, 2840, 3760], [4270, 5830, 240, 740], [12300, 13200, 250, 730], [11300, 13200, 3230, 3900], [11190, 11640, 1440, 1900]]) { const m = K.contact(4, a, b, c, d, 0.42, 19); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } })).forEach(m => { m.renderOrder = 2; m.receiveShadow = false; }); }

K.view(4, 'Vườn trước vào góc trà', 1420, 1480, [7900, 2250, 1250]);
K.view(4, 'Từ góc trà ra vườn', 7000, 950, [2300, 2650, 1050]);
K.view(4, 'Sân sau', 13640, 1500, [11500, 1850, 1080]);
K.spec({ title: 'Hồ sơ · Sân thượng trước và sau', style: 'Sàn tắm nắng thập niên 30: giàn vòm ngà căng bạt sọc hồng, quạt phù điêu lớn sau sofa nhung, cây tỉa cầu trong bồn múi.',
  palette: [['P1 · Hồng phấn', '#f1ddd2', 'Tường bên, tường tum'], ['Xanh ngọc xám', '#86a3a2', 'Tường góc trà'], ['Ngà', '#efe3d6', 'Giàn, lam, bồn'], ['Hồng khô', '#d9a196', 'Sọc bạt'], ['Nhung hồng đất', '#c08c82', 'Sofa, băng'], ['Xanh ngọc sâu', '#41696c', 'Quầy, bồn, ghế'], ['Đồng xước', '#c99a4e', 'Chỉ, đèn, vòi']],
  rows: [['Lan can, tường (giữ nguyên)', 'Bốn phía xây cao <b>1 200</b>. Sơn ngoài trời P1 #f1ddd2 phối theo mẫu; len đá đen 90; gờ ngà và chỉ đồng dưới đỉnh tường.'],
    ['Chắn an toàn hai bên', 'Lam đứng nhôm sơn ngà 26 × 28, khe ≤ 95, thanh ngang nằm phía ngoài. Đỉnh lượn vỏ sò, chỗ thấp nhất <b>1 800</b> sau bồn cây, <b>2 100</b> sau quầy và ở sân sau. Cách mặt trong lan can trước và sau 600 không kê đồ, không đặt bồn.'],
    ['Sàn, thoát nước', 'Porcelain nhám R11 600 × 600 chốt thoi xanh ngọc; vườn trước 4 tấm 380 × 1 800 trên sỏi. Dốc 1,5 % về 4 phễu 150 × 150, thêm lỗ tràn. Chống thấm 2 lớp, lên tường 300, ngâm thử 48 giờ.'],
    ['Giàn vòm tháo lắp', 'Nhôm sơn ngà 3 180 × 3 750, chân vòm cao 2 540, đỉnh ≈ 2 960: 4 cột 80 × 80, 6 sườn cong, 11 thanh dọc. Bạt sọc 1 900 × 3 720 tháo được. <b>Phải hỏi phép xây dựng và kỹ sư kiểm tra</b> neo, gió giật, chống sét; <b>tháo bạt khi có gió mạnh, bão</b>.'],
    ['Cửa lấy sáng giếng trời', 'Trên lỗ <b>800 × 800</b> (x 5 500 → 6 300, y 3 020 → 3 820). Gờ bê tông dày 100, cao <b>250</b>; khe thoáng 170 có lá chớp, lưới côn trùng; khung thép dốc 5 %, <b>kính cường lực dán 2 lớp loại chịu được người bước lên</b>, kỹ sư tính dày. Rào lam đứng cố định cao <b>1 650</b> ba mặt, khe ≤ 95; cửa bảo trì có khoá.'],
    ['Bồn cây', 'GRC mặt múi, đáy hở 50: 2 400 × 395 × 450, 2 475 × 480 × 450, 1 160 × 955 × 500. Đất nhẹ 250, lõi xốp. Ước tính <b>≈ 300 – 350 kg/m² khi no nước</b>: kỹ sư kết cấu phải xác nhận.'],
    ['Cây', 'Nguyệt quế cao ≈ 2 600, cầu cây tỉa Ø240 – 370, cỏ lá dài, hoa hồng nhạt, cọ quạt. Tưới nhỏ giọt hẹn giờ.'],
    ['Góc ăn', 'Bàn đá hai đầu bo 1 500 × 740 × 740, hai trụ múi; băng nhung ngoài trời 1 800 × 400 cao 470; 2 ghế vỏ sò.'],
    ['Quầy', '1 600 × 550 × 900, mặt múi xanh ngọc, đá trắng, chậu 400 × 310, vỉ nướng <b>điện</b>; không dùng than hay gas dưới bạt.'],
    ['Góc trà dưới mái', 'Sofa 1 700 × 820, bàn trụ múi Ø700, 2 đôn Ø360. Quạt phù điêu GRC 15 tia bán kính 1 000 neo inox. Lối từ cửa tum ≥ 900.'],
    ['Sân sau', 'Bồn rau 900 × 500 × 600; dây phơi 3 sợi dài 1 930, cao 1 945; chậu bán nguyệt trên vách gạch vảy cá. Lam 1 900 × 660 × 1 700 che 4 dàn nóng: hãng duyệt độ hở, gió, tải khung.'],
    ['Đèn', '12 cầu opal 2 W IP65, 4 trụ cầu 3 W và 2 rọi cây IP67, 3 đèn vỏ sò IP65, 2 ốp nổi 12 W, LED dây ≈ 13 m. 2 700 K. Ổ IP66, RCBO 30 mA.'],
    ['Bảo trì, chi phí', 'Vét phễu mỗi tháng; giặt bạt 2 lần/năm, thay sau 5 – 7 năm; siết neo mỗi 6 tháng; cất nệm khi mưa bão. Mức chi phí ước tính: <b>cao</b> (giàn vòm, bồn GRC, chống thấm).']],
  note: '<b>Giếng trời:</b> không lát đè, không đặt đồ hay đi lên kính; thử ngâm và phun nước quanh gờ; đáy giếng cần phễu thu. <b>An toàn trẻ em:</b> ghế, đôn, bàn có thể bị kéo ra sát lan can; cần người lớn trông và cất đôn khi không dùng. Lối cửa tum hai phía (y 275 → 1 175) luôn để trống. Tải, gió và số máy lạnh là ước tính thiết kế, chưa phải tính toán kết cấu.',
  replaces: ['Ban công · sân thượng'] });
}, [['Góc ăn', /^(Bàn đá|Đồ bày|Băng|Ghế vỏ sò)/], ['Góc trà, quạt phù điêu', /^(Sofa|Bàn trà|Đôn|Quạt phù)/], ['Đèn sân thượng', /^(Đèn|Cầu opal|LED|loose den)/], ['Bồn và chậu múi', /^(3 bồn|Bồn rau|Chậu)/], ['Giàn vòm, lam ngà', /^(Giàn|Lam ngà|Tấm lát|Chỉ đồng tường|Nẹp cửa)/], ['Sân sau: chậu rửa, dây phơi, lam', /^(Vách gạch|Dây phơi|Lam che|Khăn|Phễu)/]]),

}; })() }
