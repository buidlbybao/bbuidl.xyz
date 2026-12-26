// KIỂU 05 · SANG TRỌNG TỐI, phần a: 01 khu xe · 03 bếp · 04 cầu thang · 08 ban công · 12 sân thượng. Từ vựng: STY.lib (xem đầu s05.js).
// Mỗi khu MỘT mảng tối quý trong vỏ sáng: 01 vách khuynh diệp đón khách · 03 hệ tủ khuynh diệp (mặt bếp, ốp bếp sáng) · 04 dải đá sẫm 13 m · 08 hai cánh đá sọc than · 12 vách đá sẫm góc trà.
(() => {
// pack(): gọi ở đầu khu, chạy hàm trả về ở cuối: gộp phụ kiện cùng vật liệu và các quầng sáng gần cùng độ mạnh thành ít lưới (giữ ngân sách)
const pack = () => { const old = new Set([1, 2, 3].flatMap(k => G[k].children)); return () => { const L = STY.lib, M = K.M, ok = new Set([L.metal, L.metalD, L.alab, L.gap, L.black, L.marble, L.ceram, L.ceramL, L.eucaD, L.eucaDH, L.leather, L.satin, M.led, M.lamp, M.p1, M.p2]), no = new Set([...wallA, ...wallMesh]);
  for (const g of [1, 2, 3].map(k => G[k])) { g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), by = new Map(); for (const o of g.children) { if (old.has(o) || no.has(o) || !o.isMesh || o.isInstancedMesh) continue; const gl = typeof o.userData.glow === 'number' && o.material.map, k = gl ? 'g' + o.material.map.uuid + Math.round(o.userData.glow * 7) : ok.has(o.material) ? o.material.uuid + o.userData.layer + o.castShadow : null; if (k) by.has(k) ? by.get(k).push(o) : by.set(k, [o]); }
    for (const [k, a] of by) { if (a.length < 2) continue; const m = new THREE.Mesh(mergeGeometries(a.map(o => { let q = o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)); if (q.index) q = q.toNonIndexed(); for (const n of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(n)) q.deleteAttribute(n); q.morphAttributes = {}; return q; })), a[0].material); m.castShadow = a[0].castShadow; m.receiveShadow = a[0].receiveShadow; m.renderOrder = a[0].renderOrder; m.userData.layer = a[0].userData.layer;
      if (k[0] === 'g' && a[0].userData.glow) { const v = a.reduce((t, o) => t + o.userData.glow, 0) / a.length; m.material.opacity = v; m.userData.glow = v; } else m.userData.name = 'Phụ kiện, chỉ, đèn'; a.forEach(o => o.removeFromParent()); g.add(m); } } }; };
return {
// ================================================================ 01
'01': () => { const goi = pack();
cur = G[1]; LAYER = 'xe1';
const L = STY.lib, F = K.F(1), C = K.CL(1), M = K.M, nc = { cast: false }, YA = 100, YB = 3920, H1 = 1050, HD = 2180, CLh = C - F, TOP = 3400 - F;
const dark = L.gap, sett = K.tile({ w: 100, h: 100, joint: 4, base: '#5c544d', grout: '#3b3530', nx: 12, ny: 12, vary: 0.035, style: 'plain', rough: 0.9, scale: 1 });
const paver = K.tile({ w: 1200, h: 600, joint: 2, base: '#a89d91', grout: '#83786d', nx: 1, ny: 3, stagger: 0.5, vary: 0.015, rough: 0.72 }), rib = K.mineral('#94867a'), basalt = K.mineral('#3b3735');
const ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 14, 9), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
const rb = (x0, x1, y0, y1, z0, z1, r, mat) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return m; };
const tb = (pts, r, mat, seg = 8) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(p)), false, 'catmullrom', 0.4), seg, r * S, 6), mat);
K.wipe(1, 4400, 5300, 100, 470, ['khach1']); K.relight('gara', 1, 0, 5300, 0, 4020); const xong = L.batch(G[1]);
// ---- sàn: lối đi đá sương nhám, chỗ xe cube than 100 × 100, chỉ champagne giữa hai mảng
const SX = [860, 3460], SY = 1950;
K.floor(1, 360, 5300, 100, SY, paver); K.floor(1, 360, SX[0], SY, 3920, paver); K.floor(1, SX[1], 5300, SY, 3920, paver); K.floor(1, SX[0], SX[1], SY, 3920, sett);
K.floor(1, 0, 240, 100, 3920, basalt); K.floor(1, 240, 360, 100, 3920, dark, 1);
K.on('san', () => K.item('Rãnh thu nước, chỉ phân mảng', () => { for (const x of [240, 354]) K.box(x, x + 6, YA, YB, F, F + 5, L.metal, nc); for (let y = YA + 8; y < YB - 8; y += 24) K.box(246, 354, y, y + 13, F + 1, F + 4.5, L.black, nc);
  K.box(SX[0] - 4, SX[1] + 4, SY - 8, SY, F + 2, F + 4.4, L.metal, nc); for (const x of [SX[0] - 4, SX[1] - 4]) K.box(x, x + 8, SY, YB, F + 2, F + 4.4, L.metal, nc); }));
const AN = 75 * Math.PI / 180, ux = Math.cos(AN), uy = Math.sin(AN), CX = [1300, 2100, 2900], CY = 2840;
K.on('san', () => K.item('Vạch ô đỗ xe', () => { for (const c of [1700, 2500]) { const q = y => c + (y - CY) * ux / uy; K.ext('z', [[q(SY) - 6, SY], [q(SY) + 6, SY], [q(3806) + 6, 3806], [q(3806) - 6, 3806]], F + 2, F + 4.2, L.metal, [], nc); } }));
K.on('san', () => K.item('Thảm chùi chân âm sàn 1 800 × 800', () => { K.box(4440, 5240, 1035, 2835, F + 2, F + 4.4, L.metal, nc); K.box(4446, 5234, 1041, 2829, F + 3, F + 4.8, K.fabric('#3b3735', 16), nc); }));
// ---- tường: đá sọc taupe tới 1 050 ở trục B, tấm phẳng ở trục A, sơn P1 phía trên
const runs = [
  ['y', YA, 1, 220, 1000, TOP], ['y', YA, 1, 1000, 2400, CLh], ['y', YA, 1, 2700, 5300, CLh], ['y', 200, 1, 2400, 2700, CLh], ['x', 2400, -1, 100, 200, CLh], ['x', 2700, 1, 100, 200, CLh],
  ['y', YB, -1, 220, 1000, TOP], ['y', YB, -1, 1000, 2400, CLh], ['y', YB, -1, 2700, 5300, CLh], ['y', 3820, -1, 2400, 2700, CLh], ['x', 2400, -1, 3820, 3920, CLh], ['x', 2700, 1, 3820, 3920, CLh],
  ['x', 220, 1, 100, 525, 2600], ['x', 220, 1, 3495, 3920, 2600], ['x', 5300, -1, 100, 450, CLh], ['x', 5300, -1, 3420, 3920, CLh]];
const isA = q => q[0] === 'y' ? q[1] <= 200 : q[3] <= 200, wa0 = wallA.length;
K.on('tuongngan', () => { for (const A of [true, false]) { const o = K.item(A ? 'Sơn, ốp đá trục A' : 'Sơn, đá sọc trục B', () => { for (const [f, c, d, a0, a1, ht] of runs.filter(q => isA(q) === A)) { if (f === 'y' && c >= 3800) { K.skin(1, f, c, d, a0, a1, 90, H1, rib, [], 4); L.fluted(f, c, d, a0, a1, F + 90, F + H1, { p: 50, t: 4, dp: 13, mat: rib }); } else K.skin(1, f, c, d, a0, a1, 90, H1, rib, [], 8); K.skin(1, f, c, d, a0, a1, H1, ht, M.p1, [], 4); } }); if (A) { wallA.length = wa0; wallA.push(...o); } } });
K.item('Len đá than, chỉ champagne', () => { for (const [f, c, d, a0, a1] of runs) { L.W(f, c, d, a0, a1, 0, 20, F, F + 90, basalt, nc); L.W(f, c, d, a0, a1, 0, 20, F + H1, F + H1 + 8, L.metal, nc); } });
// ---- trần sáng, đảo trần và đèn trống alabaster đón khách
K.ceil(1, 1000, 5300, 100, 3920, 3); L.tray(1, 3520, 5020, 1000, 3000, { drop: 60, k: 0.3 });
K.on('den', () => K.item('Đèn trống alabaster Ø660', () => L.pendant(4270, 2000, F + 2450, C - 60, { kind: 'drum', r: 330, h: 170 })));
// ---- mảng tối: vách khuynh diệp cao hết tường, gập qua đầu cửa
K.item('Vách khuynh diệp trục A', () => { K.box(2752, 5296, 100, 104, F, C - 3, L.gap, nc); L.clad('y', 104, 1, 2760, 3270, F + 4, C - 4, { t1: 22 }); L.clad('y', 104, 1, 3290, 4480, F + 4, C - 4, { t1: 22, n: 2 }); L.clad('y', 104, 1, 4500, 5296, F + 4, C - 4, { t1: 22 }); L.line('y', 100, 1, 2752, 2760, 0, 30, F, C - 4);
  for (const x of [3270, 4480]) L.slot('y', 104, 1, x, x + 20, 4, 0, F + 4, C - 4); });
K.item('Vách khuynh diệp trên cửa', () => { K.box(5294, 5298, 126, 3916, F + HD + 20, C - 4, L.gap, nc); L.clad('x', 5296, -1, 126, 450, F + HD + 20, C - 4, { t1: 20 }); L.clad('x', 5296, -1, 454, 3416, F + HD + 20, C - 4, { t1: 20, n: 4, line: true }); L.clad('x', 5296, -1, 3420, 3914, F + HD + 20, C - 4, { t1: 20 }); L.line('x', 5300, -1, 126, 3914, 0, 28, F + HD + 12, F + HD + 20); });
// ---- tủ giày, gương
K.contact(1, 4520, 5290, 110, 425, 0.5);
K.item('Tủ giày mặt sọc, đá sẫm sâu 350', () => { K.box(4550, 5290, 128, 380, F + 3, F + 150, L.gap); L.unit('y', 104, 1, 4506, 5292, F + 150, F + 1100, { D: 340, n: 2 }); });
K.item('Gương trụ viền champagne 560 × 1 000', () => { L.W('y', 126, 1, 4725, 5075, 0, 10, F + 1295, F + 2125, M.led, nc); L.mirror('y', 134, 1, 4620, 5180, F + 1210, F + 2210); });
K.glow('y', 126, 1, 4400, 5296, 1115, 2420, { type: 'pool', k: 0.95 });
K.item('Đồ bày tủ giày', () => { L.dish(4680, 280, F + 1100, 95); K.round(4650, 4705, 262, 276, F + 1108, F + 1116, 3, L.black); L.vase(5110, 270, F + 1100, { kind: 'bottle', k: 0.85 }); }); K.item('Cành nụ', () => L.branch(5110, 270, F + 1300, { h: 420, n: 4 }));
// ---- ghế da, giá giày, hộp nón phát sáng
K.contact(1, 3330, 4440, 110, 440, 0.45);
K.item('Ghế da cognac 1 140 × 320', () => L.bench(3885, 290, F + 3, 0, { w: 1140, d: 320, h: 450 }));
K.item('Khay giày champagne', () => { K.box(3460, 4310, 150, 420, F + 110, F + 116, L.metalD); for (const y of [150, 412]) K.box(3460, 4310, y, y + 8, F + 116, F + 134, L.metal, nc); });
const shoe = (x, y, mat, sole) => { for (const s of [0, 105]) { rb(x + s, x + s + 88, y, y + 255, F + 117, F + 137, 9, sole); rb(x + s + 5, x + s + 83, y + 130, y + 248, F + 133, F + 172, 17, mat); rb(x + s + 7, x + s + 81, y + 6, y + 150, F + 133, F + 196, 18, mat); } };
K.item('Giày', () => { shoe(3520, 158, L.leather, dark); shoe(3790, 158, L.leatherD, dark); shoe(4060, 158, L.ceramL, L.ceramL); });
K.item('Hộp nón 1 100 × 300 lưng sáng', () => { const a = 3335, b = 4435, z0 = F + 1560, z1 = F + 1950; L.W('y', 126, 1, a, b, 0, 6, z0, z1, L.litBack, nc); for (const [p, q, u, v] of [[a, b, z0 - 14, z0], [a, b, z1, z1 + 14], [a - 10, a, z0 - 14, z1 + 14], [b, b + 10, z0 - 14, z1 + 14]]) K.box(p, q, 126, 416, u, v, L.metalD); K.box(a - 10, b + 10, 416, 419, z0 - 14, z0, L.metal, nc); K.box(a - 10, b + 10, 416, 419, z1, z1 + 14, L.metal, nc); K.box(a + 10, b - 10, 136, 146, z1 - 12, z1 - 2, M.led, nc);
  for (let i = 0; i < 6; i++) { const x = 3440 + i * 178, o = K.cyl(x, 0, 0, 58, 12, L.metal, { seg: 18 }); o.rotation.x = Math.PI / 2; o.position.copy(V3([x, 155, F + 1390])); K.box(x - 16, x + 16, 126, 130, F + 1374, F + 1406, L.metal, nc); } });
const helmet = (x, y, z, mat, a) => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  K.lathe(0, 0, 0, [[104, 0], [118, 30], [128, 80], [126, 125], [108, 172], [70, 205], [28, 219], [0, 221]], mat, 28).scale.set(1.14, 1, 1);
  K.lathe(0, 0, 0, [[106, 0], [121, 0], [123, 14], [110, 14]], L.black, 28).scale.set(1.14, 1, 1);
  const v = K.add2(new THREE.SphereGeometry(131 * S, 24, 12, Math.PI * 0.68, Math.PI * 0.64, 0.95, 0.75), glassH); v.scale.set(1.16, 1, 1.02); v.position.copy(V3([4, 0, 78]));
  g.position.copy(V3([x, y, z])); g.rotation.y = a; cur = p0; };
const glassH = K.phy({ color: '#1b1d1d', roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }); K.add2 = (g, m) => add(g, m);
K.item('Nón bảo hiểm', () => { const cc = (c, r = 0.35) => K.phy({ color: c, roughness: r, clearcoat: 0.5 }); helmet(3560, 272, F + 1562, cc('#d8ccbe'), Math.PI / 2 + 0.25); helmet(3885, 272, F + 1562, cc('#74503a', 0.5), Math.PI / 2); helmet(4210, 272, F + 1562, cc('#2b2827', 0.5), Math.PI / 2 - 0.3); });
// ---- khoang áo mưa
const loft = (secs, mat, { n = 14, p = 2.4, y0 = 0, sub = 2, rip = 0 } = {}) => {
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
  const rc = K.std({ color: '#6b6059', roughness: 0.7 }), p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  loft([[4, 660, 226, 34], [4, 900, 205, 36], [0, 1200, 178, 38], [0, 1420, 160, 40], [0, 1520, 138, 36], [0, 1575, 84, 32], [0, 1610, 52, 34]], rc, { p: 2, sub: 2, n: 44, rip: 13 });
  loft([[-6, 1570, 60, 30], [-12, 1620, 84, 34], [-14, 1670, 74, 30], [-10, 1712, 30, 16]], rc, { p: 2, n: 18, sub: 2 });
  for (const s of [-1, 1]) loft([[-6, 930, 38, 24], [-4, 1120, 44, 28], [0, 1380, 46, 34], [0, 1490, 40, 32], [0, 1545, 20, 16]], rc, { p: 2, y0: s * 158, n: 14, sub: 2 }).rotation.x = s * -0.045;
  K.box(47, 51, -5, 5, 700, 1540, K.std({ color: '#4a423c', roughness: 0.8 }));
  g.rotation.y = Math.PI / 2; g.position.copy(V3([2950, 176, F])); cur = p0;
});
K.item('Khoang áo mưa, khay đá', () => { const z = F + 1712; for (const x of [2780, 3238]) K.box(x, x + 12, 126, 156, z - 10, z + 10, L.metal); K.tube([[2786, 186, z], [3015, 186, z], [3244, 186, z]], 8, L.metal, { seg: 3 }); for (const x of [2786, 3244]) K.bar([x, 126, z], [x, 186, z], 12, 12, L.metal);
  K.box(2770, 3260, 128, 430, F + 3, F + 16, L.marble); K.box(2790, 3240, 146, 412, F + 16, F + 17, L.gap, nc); for (let x = 2796; x < 3236; x += 22) K.box(x, x + 9, 146, 412, F + 17, F + 21, L.metalD, nc);
  L.flutedCyl(3190, 240, F + 21, F + 480, 62, Object.assign(L.eucaD.clone(), { side: THREE.DoubleSide }), { n: 18 }); K.cyl(3190, 240, F + 480, F + 488, 64, L.metal); K.cyl(3190, 240, F + 300, F + 800, 14, L.velC, { r2: 32 }); K.cyl(3190, 240, F + 800, F + 960, 7, L.metal); K.sphere(3190, 240, F + 968, 17, L.leather); });
// ---- cây sân trời
K.contact(1, 460, 860, 130, 520, 0.45); K.item('Đa búp lá sẫm, chậu gốm than', () => L.plant(660, 345, F + 3, { h: 1500, r: 290, n: 66, pr: 165, ph: 420 }));
// ---- 3 xe
const chrome = K.std({ color: '#c8c8c6', roughness: 0.22, metalness: 0.95 }), rub = K.std({ color: '#1c1c1c', roughness: 0.92 }), plast = K.std({ color: '#2a2a29', roughness: 0.75 }), alu = K.std({ color: '#8f9090', roughness: 0.4, metalness: 0.8 });
const lens = K.phy({ color: '#eef0ec', roughness: 0.08, clearcoat: 1 }), redL = K.phy({ color: '#7d1d18', roughness: 0.2, clearcoat: 0.8 }), plate = K.std({ color: '#eceae2', roughness: 0.6 });
const wheel = (x, R, tw, rim, spokes) => { const t = add(new THREE.TorusGeometry((R - tw) * S, tw * S, 8, 28), rub); t.position.copy(V3([x, 0, R]));
  const cy = (r, w, m, o) => { const c = add(new THREE.CylinderGeometry(r * S, r * S, w * S, 24, 1, !!o), m); c.rotation.x = Math.PI / 2; c.position.copy(V3([x, 0, R])); return c; };
  const r = R - tw * 1.75;
  if (!spokes) { cy(r, tw * 0.9, rim); cy(r * 0.62, tw * 1.15, rim); cy(r * 0.3, tw * 1.7, chrome); }
  else { const q = add(new THREE.TorusGeometry(r * S, 13 * S, 6, 28), rim); q.position.copy(V3([x, 0, R])); cy(34, 86, rim); const dk = cy(92, 6, chrome); dk.position.z = -38 * S;
    for (let i = 0; i < spokes; i++) { const a = i / spokes * 6.2832; K.bar([x + Math.cos(a) * 25, 0, R + Math.sin(a) * 25], [x + Math.cos(a + 0.25) * r, 0, R + Math.sin(a + 0.25) * r], 26, 14, rim); } } };
const arc = (x, z, R, a0, a1, hw, hh, mat) => loft(Array.from({ length: 9 }, (_, i) => { const t = (a0 + (a1 - a0) * i / 8) * Math.PI / 180, e = i === 0 || i === 8 ? 0.7 : 1; return [x + R * Math.cos(t), z + R * Math.sin(t), hw * e, hh]; }), mat, { p: 3, n: 20, sub: 2 });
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
  for (const s of [-1, 1]) { const h = ball(578, s * 82, 742, 60, lens, [0.55, 1.15, 0.6]); h.rotation.x = s * 0.25; ball(560, s * 128, 640, 34, L.metal, [0.5, 0.9, 1.3]); }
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
const blk = K.std({ color: '#232120', roughness: 0.7 }), tan = K.std({ color: '#74503a', roughness: 0.55 });
park('Xe tay ga cổ điển', CX[2], () => vespa(paint('#cfc2b2'), tan)); park('Xe tay ga đen ấm', CX[1], () => scoot(paint('#2e2a29', 0.4), blk)); park('Xe tay ga tím cà', CX[0], () => scoot(paint('#4b3038'), blk));
// ---- đèn
for (const [x, y] of [[1700, 1000], [2850, 1000], [1700, 2900], [2850, 2900]]) K.E.dl('gara', 1, x, y); cur = G[1];
K.on('den', () => { K.item('Ray nam châm rọi vách', () => L.track('x', 700, 2900, 5150, C - 3, { heads: [3015, 3650, 4120, 4900] })); K.item('LED đỉnh đá sọc', () => K.box(1000, 5290, 3900, 3906, F + H1 + 8, F + H1 + 14, M.led, nc));
  K.item('Đèn trụ tường sân cổng', () => { L.sconce('y', 104, 1, 740, F + 2150, { h: 480 }); L.sconce('y', 3916, -1, 660, F + 2150, { h: 480 }); }); });
K.rec('gara', 'pendant', { x: 4270, y: 2000, txt: 'Đèn trống alabaster Ø660, 24 W 2 700 K, đáy cao 2 450' }); K.rec('gara', 'strip', { x: 4270, y: 1000, txt: 'khe đảo trần, 7 m, 8 W/m 2 700 K' }); for (const x of [3015, 3650, 4120, 4900]) K.rec('gara', 'spot', { x, y: 700, txt: 'spot nam châm 5 W, 2 700 K' });
K.rec('gara', 'strip', { x: 3140, y: 3900, txt: 'trên gờ đá sọc, 4,3 m, 5 W/m' }); K.rec('gara', 'strip', { x: 4490, y: 110, txt: '2 khe đứng, hộp nón, sau gương, gầm tủ: 11 m' }); for (const y of [104, 3916]) K.rec('gara', 'wall', { x: 700, y, txt: 'Đèn tường alabaster 2 × 4 W IP65' });
K.glow('y', 3912, -1, 1000, 5290, H1 + 8, 2300, { from: 'bottom', k: 0.26 }); for (const x of [3280, 4490]) K.glow('y', 126, 1, x - 170, x + 170, 20, 3240, { type: 'pool', k: 0.28 }); K.glow('z', F + 4, 1, 4480, 5296, 120, 640, { type: 'pool', k: 0.4 });
for (const [y, d] of [[104, 1], [3916, -1]]) K.glow('y', y, d, 240, 1080, 1400, 2900, { type: 'pool', k: 0.4 });
for (const x of [1700, 2850]) for (const y of [1000, 2900]) K.glow('z', F + 4, 1, x - 900, x + 900, y - 900, y + 900, { type: 'pool', k: 0.14 });
K.light(2200, 1700, C - 650, { i: 2.8, d: 7 }); K.light(4270, 2000, F + 2300, { i: 2.4, d: 5.5 }); K.light(4000, 900, F + 1900, { color: '#ffcf94', i: 1.1, d: 3.4 }); K.light(700, 2000, F + 2300, { i: 1.4, d: 5 });
xong();
K.view(1, 'Từ cổng nhìn vào', 420, 1250, [5300, 1650, 1250]); K.view(1, 'Vách đón khách', 4000, 2900, [4050, 100, 1200]); K.view(1, 'Ba xe và tủ điện', 4900, 700, [1900, 3300, 800]);
K.spec({ title: 'Hồ sơ · Khu xe, cổng', style: 'Sảnh đón như khách sạn nhỏ: vách khuynh diệp hun khói cao hết tường gập qua đầu cửa, một đèn trống alabaster giữa trần sáng.',
  palette: [['P1 · Khói ấm', '#cbc1b4', 'tường trên 1 050'], ['P2 · Kem khói', '#f0eae0', 'trần'], ['Đá sương nhám', '#a89d91', 'lối đi'], ['Đá than', '#5c544d', 'cube 100 × 100 chỗ để xe'], ['Đá sọc taupe', '#94867a', 'chân tường'], ['Khuynh diệp hun khói', '#54473e', 'vách, tủ giày'], ['Da cognac', '#74503a', 'ghế, 1 nón']],
  rows: [['Sàn lối đi', 'Porcelain vân đá 600 × 1 200 nhám R11, ron 2. Dốc 1,5 % ra cổng.'], ['Cốt nền, tam cấp', '<b>±0,000 là mặt nền khu xe</b> (mặt cắt 1-1 chủ nhà gửi 26/12/2026); nền phòng khách → bếp cao hơn <b>450</b>. Trước cửa chính là <b>tam cấp 3 bậc × 150</b>: hai mặt bậc sâu 300, bậc thứ ba là ngưỡng cửa. Cửa chính 4 cánh <b>cao 2 800 × rộng 2 970</b>.'], ['Chỗ 3 xe', 'Cube đá than 100 × 100 × 30, ron 4 epoxy, chịu chống xe và dầu nhớt; vùng 2 600 × 1 970, chỉ inox champagne 8 viền quanh. Ô chéo 75°, bước 800; lối đi giữa ≈ 1 450.'], ['Rãnh thu nước', 'x 240 → 360, nắp thép chịu tải xe máy, tháo được; có hố lắng cát.'], ['Tường', 'Trục B: đá sọc đúc sẵn cao 960 trên len đá than 90, chỉ champagne và LED trên đỉnh. Trục A: tấm phẳng cùng màu. Trên: sơn ngoại thất P1 lau được, phối theo mẫu.'], ['Trần', 'Tấm chịu ẩm sơn P2, cách mặt dưới sàn tầng 2 đúng 500: cao 3 610 so với nền khu xe. Đảo trần 1 500 × 2 000 hạ 60, khe hắt bốn phía.'], ['Vách khuynh diệp', 'Trục A x 2 760 → 5 296 và trên cửa chính: tấm compact hoặc nhôm phủ vân khuynh diệp hun khói chịu ẩm, KHÔNG dùng veneer thật ngoài khu xe. Hai khe đứng 20 có LED.'], ['Tủ giày', '786 × 350 × 1 100, 2 cánh sọc, mặt đá sẫm 18, chân lùi 150 có LED gầm. Khoét khe thoáng sau lưng.'], ['Ghế, hộp nón', 'Ghế 1 140 × 320 × 450 bọc giả da ngoài trời màu cognac. Hộp nón 1 100 × 390 sâu 290 lưng sáng, 6 núm treo cao 1 390.'], ['Khoang áo mưa', 'Thanh champagne cao 1 712, khay đá 490 × 300 có vỉ, ống cắm ô.'], ['Gương', 'Trụ bo tròn 560 × 1 000, viền champagne, LED sau lưng.'], ['Đèn', '4 downlight 9 W 3 000 K; 4 spot nam châm 5 W; đèn trống 24 W IP44; 2 đèn tường IP65 ở sân; LED 24 V 2 700 K. Cảm biến cho nhóm LED.'], ['Tủ điện, sạc EV', 'Giữ nguyên vị trí trục B, vùng trống trước tủ x 3 460 → 4 600.'], ['Chi phí, bảo trì', 'Cao (ước tính): vách, đá sọc, đèn trống. Lau khô vách mỗi tuần, vớt cát rãnh mỗi tháng.']],
  note: 'Cánh cửa chính phía trục A khi mở 90° nằm sát trước tủ giày (≈ 40): hằng ngày mở cặp cánh phía trục B. Đo lại tại hiện trường.' });

goi();
},
// ================================================================ 03
'03': () => { const goi = pack();
cur = G[1]; LAYER = 'bep';
const L = STY.lib, F = K.F(1), CL = K.CL(1), M = K.M, nc = { cast: false };
const CT = F + 900, TK = F + 2400, PL = F + 100, GO = CT - 55, UZ = F + 1480, NZ0 = F + 1800, NZ1 = F + 2220, HZ = CT + 700, X0 = 10970, X1 = 13818, HT = CL - F;
const same = (a, b) => Math.abs(a - b) < 3;
// gỡ đúng một khối theo 6 mặt (không đụng khối khác của hệ tủ)
const bbx = new THREE.Box3(), rmBox = (x0, x1, y0, y1, z0, z1) => { let n = 0; for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; bbx.setFromObject(o); const a = [bbx.min.x, bbx.max.x, Math.min(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), Math.max(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), bbx.min.y, bbx.max.y].map(v => v / S); if ([x0, x1, y0, y1, z0, z1].every((v, i) => same(v, a[i]))) { o.removeFromParent(); n++; } } if (n !== 1) console.error('s05a rmBox', x0, y0, z0, n); };

const rd = (x0, x1, y0, y1, z0, z1, q, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, q > 12 ? 3 : 1, Math.min(q * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); };   // khối bo cạnh ít lưới
// đá ngà vân taupe – champagne cho mặt bếp và ốp bếp: vùng thao tác luôn sáng
const ivory = (W, H, sc, n) => { const c = K.cvs(W, H), g = c.getContext('2d'); g.fillStyle = '#d6cabb'; g.fillRect(0, 0, W, H); K.blot(g, W, H, 40, 0.05, 60, 300); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const big = i % 3 === 0, col = i % 4 === 1 ? '168,128,84' : '112,96,84'; let x = K.R(-0.3, 0.8) * W, y = K.R(-0.1, 0.9) * H, a = K.R(0.75, 1.1); for (let k = 0; k < 90; k++) { a += K.R(-0.2, 0.2) + (0.95 - a) * 0.12; const u = x + Math.cos(a) * 14 * sc, v = y + Math.sin(a) * 14 * sc; if (big) { g.strokeStyle = `rgba(${col},.05)`; g.lineWidth = 26 * sc; g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); } g.strokeStyle = `rgba(${col},${big ? 0.5 : 0.24})`; g.lineWidth = K.R(0.6, big ? 3 : 1.5) * sc; g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); x = u; y = v; } } return c; };
const pale = map => K.phy({ map, roughness: 0.24, clearcoat: 0.35, clearcoatRoughness: 0.2 }), stTop = pale(K.tx(ivory(1024, 1024, 1, 12), 1800)); const slabT = new THREE.CanvasTexture(ivory(820, 2048, 1, 18)); slabT.colorSpace = THREE.SRGBColorSpace; slabT.anisotropy = 8; const slabI = pale(slabT);
const taupe = K.std({ color: '#81756b', roughness: 0.42 }), soil = K.std({ color: '#2f2520', roughness: 1 });

// ================= 1. SÀN, TƯỜNG, TRẦN
K.floor(1, X0, X1, 100, 3920, M.floorT1); K.floor(1, 10020, X0, 1270, 3920, M.floorT1);
K.on('bep', () => K.item('Tấm hậu hốc tủ lạnh', () => { K.box(10022, X0, 3914, 3919, F, 2188, MAT.walnutIn, nc); K.box(10962, 10968, 3822, 3914, F, 2188, MAT.walnutIn, nc); }));
K.on('san', () => K.box(13800, 13842, 275, 1310, F, F + 6, L.marble, nc));
K.skin(1, 'y', 100, 1, 11270, 13720, 0, HT, M.p1); for (const [a, b] of [[X0, 11270], [13720, X1]]) K.skin(1, 'y', 200, 1, a, b, 0, HT, M.p1);
K.skin(1, 'x', X0, -1, 100, 204, 0, HT, M.p1); K.skin(1, 'x', 11270, 1, 104, 204, 0, HT, M.p1); K.skin(1, 'x', 13720, -1, 104, 204, 0, HT, M.p1);
K.skin(1, 'x', X1, -1, 204, 1995, 0, HT, M.p1, [[275, 1995, 0, 2230]]);
const bh = (f, c, d, a, b) => { K.skin(1, f, c, d, a, b, 2410, HT, M.p1, [], 3, 'tran'); K.on('tran', () => { const e = [c, c + d * 1.5].sort((p, q) => p - q); f === 'x' ? box(e[0], e[1], a, b, TK, TK + 10, MAT.steel, nc) : box(a, b, e[0], e[1], TK, TK + 10, MAT.steel, nc); }); };
bh('y', 3570, -1, 11380, 13468); bh('y', 3230, -1, X0, 11380); bh('x', 13468, -1, 1995, 3570); bh('x', 11380, 1, 3230, 3570); bh('y', 1995, -1, 13468, X1); bh('x', X0, -1, 3230, 3920);
K.ceil(1, X0, X1, 100, 3920, 2);
// trần: dải hạ sát trục A giấu LED, khe bóng quanh các mặt còn lại
K.on('tran', () => K.item('Dải trần hạ, chỉ champagne', () => { K.box(11274, 13716, 230, 520, CL - 70, CL - 2, M.p2, nc); K.box(11274, 13716, 520, 524, CL - 70, CL - 54, L.metal, nc); const g = (a, b, c, d) => K.box(a, b, c, d, CL - 5, CL - 2, L.gap, nc); g(13802, 13814, 216, 1992); g(13453, 13814, 1980, 1992); g(13453, 13465, 1992, 3567); g(11383, 13465, 3555, 3567); g(11383, 11395, 3227, 3567); g(X0, 11395, 3215, 3227); }));
{ const w0 = wallA.length, o = K.on('tuongngan', () => K.item('Len chân gỗ hun', () => L.skirting(F, [['y', 104, 1, 11270, 13720], ['y', 204, 1, X0, 11282], ['y', 204, 1, 13708, X1], ['x', 11274, 1, 104, 204], ['x', 13716, -1, 104, 204], ['x', 13814, -1, 216, 275]]))); wallA.push(...o); }

// ================= 2. MẶT ĐÁ SÁNG, ỐP ĐÁ GHÉP VÂN
for (const o of G[1].children) if (o.isMesh && o.userData.layer === 'bep' && o.material === MAT.stone) { o.material = stTop; K.uv(o); }
K.item('Ốp bếp đá ngà ghép vân đối xứng', () => { L.bookMatch('y', 3900, -1, 11380, 13720, CT, UZ, { n: 2, t0: 0, t1: 8, v0: 0.3, m: slabI }); K.box(13712, 13720, 3812, 3892, CT, UZ, stTop, nc); K.box(13712, 13790, 3812, 3820, CT, UZ, stTop, nc);
  L.bookMatch('x', 13798, -1, 1995, 3045, CT, UZ, { n: 2, t0: 0, t1: 8, v0: 0.3, m: slabI }); L.W('x', 13798, -1, 3047, 3812, 0, 8, CT, UZ, stTop, nc); L.W('x', 13798, -1, 1995, 2970, 0, 8, UZ, UZ + 120, stTop, nc); });
K.item('Nẹp champagne ốp bếp', () => { K.box(13786, X1, 1991, 1996, CT, HZ + 40, L.metal, nc); K.box(13708, 13713, 3807, 3813, CT, UZ, L.metal, nc); }); K.box(13790, X1, 1996, 2070, HZ, HZ + 40, MAT.walnutV, nc);

// ================= 3. MẶT CÁNH MỚI
// thùng dưới trục B khoét quanh hố bồn
rmBox(11380, 13720, 3250, 3920, PL, GO); rmBox(11380, 13720, 3270, 3920, GO, CT - 20); K.wipe(1, 11900, 12040, 3600, 3870, ['bep'], 895, 1260);
K.item('Thùng tủ dưới trục B', () => { const m = MAT.greigeIn, b = CT - 221;
  for (const [a, c] of [[11380, 11469], [12471, 13720]]) { box(a, c, 3250, 3920, PL, GO, m); box(a, c, 3270, 3920, GO, CT - 20, m); }
  box(11469, 12471, 3250, 3920, PL, b, m); box(11469, 12471, 3250, 3329, b, GO, m); box(11469, 12471, 3270, 3329, GO, CT - 20, m); box(11469, 12471, 3781, 3920, b, CT - 20, m); });
// rãnh gola champagne
rmBox(11380, 13230, 3250, 3270, GO, CT - 20); rmBox(13250, 13270, 1920, 3250, GO, CT - 20);
K.item('Rãnh tay nắm champagne', () => { K.box(11380, 13270, 3258, 3272, GO, CT - 20, L.metal, nc); K.box(13258, 13272, 1920, 3272, GO, CT - 20, L.metal, nc); });
// cánh dưới: sơn taupe mờ, chia lại theo nhịp; tủ chậu và ngăn kéo nồi mặt sọc
{ const fr = [[11380, 11420], [11420, 11970], [11970, 12520], [12520, 12970], [12970, 13230]]; for (const [a, b] of fr) rmBox(a + 2, b - 2, 3230, 3250, PL + 2, GO - 2); rmBox(13230, 13250, 2842, 3228, PL + 2, F + 358); rmBox(13230, 13250, 2842, 3228, F + 362, F + 588); rmBox(13230, 13250, 2842, 3228, F + 592, GO - 2); rmBox(13230, 13250, 1922, 2198, PL + 2, GO - 2); rmBox(13230, 13250, 2202, 2838, PL + 2, F + 198); }
K.item('Cánh tủ dưới sơn taupe mờ', () => { for (const [a, b] of [[11382, 11967], [11972, 12517], [12522, 12967], [12972, 13228]]) rd(a, b, 3230, 3250, PL + 2, GO - 2, 3, taupe); for (const [u, v] of [[PL + 2, F + 358], [F + 362, F + 588], [F + 592, GO - 2]]) rd(13230, 13250, 2842, 3228, u, v, 3, taupe); rd(13230, 13250, 1922, 2198, PL + 2, GO - 2, 3, taupe); rd(13230, 13250, 2202, 2838, PL + 2, F + 198, 3, taupe); });
// khối cuối dãy: hông và mặt sọc khuynh diệp, đế champagne
rmBox(12765, 12785, 1330, 1920, F, CT - 20); rmBox(12787, 13298, 1310, 1330, PL + 2, CT - 22); rmBox(13302, 13816, 1310, 1330, PL + 2, CT - 22);
K.item('Khối cuối dãy mặt sọc khuynh diệp', () => { K.box(12778, 12785, 1322, 1920, PL, CT - 20, L.gap, nc); L.fluted('x', 12785, -1, 1314, 1920, PL + 4, CT - 26, { p: 24, t: 9, dp: 9, mat: L.eucaD }); L.fluted('y', 1330, -1, 12768, 13298, PL + 4, CT - 26, { p: 24, t: 9, dp: 9, mat: L.eucaD }); L.fluted('y', 1330, -1, 13302, 13816, PL + 4, CT - 26, { p: 24, t: 9, dp: 9, mat: L.eucaD });
  K.box(12800, 13816, 1350, 1360, F + 3, PL, L.metal, nc); K.box(12790, 12800, 1350, 1920, F + 3, PL, L.metal, nc); K.box(12766, 13816, 1312, 1316, CT - 26, CT - 20, L.metal, nc); K.box(12766, 12770, 1312, 1920, CT - 26, CT - 20, L.metal, nc); });
// tủ trên bồn: ba khoang kính sọc đồng phát sáng
const AX0 = 12900; rmBox(11380, AX0, 3590, 3920, UZ, TK); for (const [a, b] of [[11380, 11930], [11930, 12480], [12480, AX0]]) rmBox(a + 2, b - 2, 3570, 3590, UZ + 2, TK - 2);
K.item('Tủ ly kính sọc đồng 1 520 × 920 × 350', () => { const xs = [11380, 11887, 12393, AX0], zs = [UZ + 20, UZ + 330, UZ + 620, TK - 20]; K.box(11380, AX0, 3570, 3916, UZ, UZ + 20, L.eucaDH); K.box(11380, AX0, 3570, 3916, TK - 20, TK, L.eucaDH); K.box(11380, AX0, 3904, 3916, UZ + 20, TK - 20, L.litBack, nc);
  for (const x of xs) K.box(Math.max(11380, x - 9), Math.min(AX0, x + 9), 3592, 3904, UZ + 20, TK - 20, L.euca); for (const z of zs.slice(1, 3)) K.box(11389, AX0 - 9, 3640, 3904, z - 12, z, L.metalD, nc);
  for (let i = 0; i < 3; i++) { const a = xs[i] + 2, b = xs[i + 1] - 2; for (const [p, q, u, v] of [[a, a + 14, UZ + 2, TK - 2], [b - 14, b, UZ + 2, TK - 2], [a + 14, b - 14, UZ + 2, UZ + 20], [a + 14, b - 14, TK - 20, TK - 2]]) K.box(p, q, 3570, 3590, u, v, L.metal); L.fluted('y', 3590, -1, a + 14, b - 14, UZ + 20, TK - 20, { p: 30, t: 4, dp: 9, mat: L.fluteG, cast: false });
    for (let j = 0; j < 3; j++) for (let k = 0; k < 4; k++) { const x = a + 75 + k * 118, z = zs[j], t = (i + j + k) % 3; K.lathe(x, 3740, z, t === 0 ? [[0, 0], [30, 0], [6, 10], [6, 70], [34, 110], [30, 170], [0, 120]] : t === 1 ? [[0, 0], [30, 0], [34, 90], [0, 90]] : [[0, 0], [40, 0], [62, 60], [40, 64], [0, 60]], t === 2 ? L.ceram : L.ceramL, 14, nc); }
    K.on('den', () => { for (const z of [zs[1] - 20, zs[2] - 20, TK - 30]) K.box(a + 20, b - 20, 3890, 3898, z, z + 8, M.led, nc); }); } });
K.box(11272, 11380, 3821, 3919, PL, TK, MAT.walnutV, nc);
// tay nắm dài tủ cao, mặt hút mùi đồng hun
K.item('Tay nắm champagne tủ cao', () => { for (const [a, b] of [[F + 1290, F + 2050], [F + 450, F + 1210]]) { rd(11334, 11350, 3200, 3210, a, b, 3, L.metal); for (const z of [a + 40, b - 40]) K.box(11337, 11347, 3210, 3230, z - 6, z + 6, L.metal); } });
rmBox(13468, 13488, 1995, 2070, UZ, TK);
K.item('Chụp hút mùi đồng hun', () => { K.box(13468, 13488, 1995, 2070, HZ + 40, TK, L.euca); K.box(13468, 13818, 1990, 1995, HZ + 40, TK, L.euca); K.box(13470, 13798, 2966, 2970, UZ, HZ + 40, L.euca); K.box(13458, 13468, 2072, 2968, HZ + 44, TK - 2, L.metalD); K.box(13455, 13458, 2072, 2968, HZ + 44, HZ + 50, L.metal, nc); for (const [a, b] of [[2110, 2505], [2535, 2930]]) K.box(13520, 13770, a, b, HZ - 4, HZ, MAT.inox, nc); K.box(13416, 13420, 2072, 2968, HZ, HZ + 40, L.metal, nc); });

// ================= 4. BỒN, VÒI, KỆ GIA VỊ
K.item('Vòi champagne cổ vuông', () => { const x = 11970, y = 3842, m = L.metal; K.cyl(x, y, CT, CT + 8, 29, m); K.cyl(x, y, CT + 8, CT + 110, 20, m); K.tube([[x, y, CT + 108], [x, y, CT + 330], [x, y - 8, CT + 352], [x, y - 30, CT + 360], [x, y - 200, CT + 360], [x, y - 218, CT + 352], [x, y - 224, CT + 332], [x, y - 224, CT + 262]], 12, m, { seg: 60 }); K.cyl(x, y - 224, CT + 226, CT + 290, 17, L.metalD); K.cyl(x, y - 224, CT + 222, CT + 226, 14, L.black, nc);
  K.bar([x + 18, y, CT + 74], [x + 52, y, CT + 74], 16, 16, m); K.bar([x + 50, y, CT + 70], [x + 58, y, CT + 160], 9, 9, m); K.cyl(x + 180, y, CT, CT + 74, 15, m); K.tube([[x + 180, y, CT + 74], [x + 180, y, CT + 92], [x + 180, y - 62, CT + 88]], 6, m, { seg: 12 });
  for (const q of [11720, 12220]) { K.cyl(q, 3555, CT - 207, CT - 203, 55, MAT.inox); K.cyl(q, 3555, CT - 203, CT - 201, 34, MAT.steel); } });
K.item('Kệ gia vị champagne 1 040', () => { const z = F + 1290, a = 11470, b = 12510; K.box(a, b, 3792, 3890, z, z + 6, L.metal); K.box(a, b, 3792, 3795, z + 6, z + 26, L.metal, nc); for (let i = 0; i < 5; i++) { const x = 11540 + i * 82; K.cyl(x, 3842, z + 6, z + 78, 28, i % 2 ? L.ceram : L.ceramL, { seg: 24 }); K.cyl(x, 3842, z + 78, z + 90, 29, L.eucaD, { seg: 24 }); } for (let i = 0; i < 4; i++) K.lathe(12180 + i * 82, 3842, z + 6, [[0, 0], [26, 0], [32, 34], [34, 62], [30, 62], [24, 8], [0, 8]], L.ceram, 22);
  rd(11505, 11690, 3780, 3786, z - 250, z + 30, 2, L.velT); rd(11505, 11690, 3780, 3800, z + 27, z + 31, 2, L.velT); K.box(11505, 11690, 3779, 3780, z - 226, z - 216, L.metal, nc); });

// ================= 5. BÀN THỜ ÔNG TÁO: khám sơn mài đỏ mận, đĩa mặt trời
K.wipe(1, 12960, 13400, 3690, 3890, ['bep'], 1825, 2070);
K.item('Bàn thờ ông Táo', () => { const x = 13180, z = NZ0 + 25, red = K.phy({ color: '#5f211c', roughness: 0.32, clearcoat: 0.5 }), por = K.phy({ color: '#ece4d6', roughness: 0.2, clearcoat: 0.6 }), joss = K.std({ color: '#7d2a1c', roughness: 0.8 });
  K.box(12902, 13458, 3890, 3899, NZ0 + 2, NZ1 - 2, red, nc); for (const [a, b, u, v] of [[12900, 13460, NZ0 - 5, NZ0], [12900, 13460, NZ1, NZ1 + 5], [12897, 12902, NZ0 - 5, NZ1 + 5], [13458, 13463, NZ0 - 5, NZ1 + 5]]) K.box(a, b, 3564, 3574, u, v, L.metal, nc);
  const d = K.cyl(0, 0, 0, 5, 118, L.metal, { seg: 44 }); d.rotation.x = Math.PI / 2; d.position.copy(V3([x, 3886, z + 215])); rd(x - 62, x + 62, 3856, 3870, z, z + 190, 4, L.lacq); K.box(x - 44, x + 44, 3853, 3856, z + 34, z + 164, L.metal, nc);
  K.lathe(x, 3765, z, [[0, 0], [38, 0], [40, 8], [58, 34], [62, 62], [56, 78], [62, 86], [56, 86], [50, 76], [0, 72]], por); for (const [e, h] of [[-9, 165], [0, 185], [9, 160]]) K.cyl(x + e, 3765, z + 70, z + h, 1.6, joss, { seg: 6 }); for (const s of [-1, 1]) { K.lathe(x + s * 165, 3800, z, [[0, 0], [24, 0], [34, 40], [30, 85], [14, 115], [20, 142], [15, 142], [10, 115], [0, 110]], por, 24); K.lathe(x + s * 100, 3715, z, [[0, 0], [14, 0], [24, 26], [21, 26], [12, 6], [0, 5]], por, 20); } });
for (const s of [-1, 1]) K.plant(13180 + s * 165, 3800, NZ0 + 160, { h: 95, r: 66, kind: 'fine', n: 26, hue: [0.13, 0.17], l: [0.4, 0.55] });

// ================= 6. QUẠT TRẦN Ø1 100: bầu champagne, đĩa alabaster
const QX = 12200, QY = 2150, QZ = F + 2920; K.wipe(1, 11600, 12800, 1550, 2750, ['bep'], 2650, 3300);
K.item('Quạt trần Ø1 100 + đèn alabaster', () => { K.cyl(QX, QY, CL - 34, CL, 68, L.metal); K.cyl(QX, QY, QZ + 50, CL - 30, 11, L.metal); K.lathe(QX, QY, QZ - 24, [[0, 0], [120, 0], [120, 58], [112, 66], [30, 72], [0, 72]], L.metalD, 44); K.cyl(QX, QY, QZ - 6, QZ + 2, 122, L.metal, { seg: 44 });
  for (let i = 0; i < 3; i++) { const g = new THREE.Group(), p = cur; p.add(g); cur = g; K.ext('z', [[112, -46], [500, -66], [548, -40], [550, 50], [530, 62], [112, 38]], 0, 9, L.eucaDH).rotation.x = 0; K.box(100, 190, -30, 26, 9, 14, L.metal); g.rotation.set(0.17, i * 2.0944 + 0.42, 0, 'YXZ'); g.position.copy(V3([QX, QY, QZ + 14])); cur = p; } });

// ================= 7. TƯỜNG A: bệ đứng đá sẫm, gương khói, đèn tường
const LX0 = 11750, LX1 = 13250;
K.item('Bệ đứng đá sẫm 1 500 × 200', () => { const z = F + 1070; K.ext('z', [[LX0, 104], [LX1, 104], [LX1, 214], [LX1 - 26, 276], [LX1 - 90, 300], [LX0 + 90, 300], [LX0 + 26, 276], [LX0, 214]], z - 24, z, L.marble); K.box(LX0 + 40, LX1 - 40, 104, 262, z - 30, z - 24, L.metal, nc); L.fluted('y', 104, 1, LX0 + 60, LX1 - 60, z - 150, z - 30, { p: 24, t: 70, dp: 9, mat: L.eucaD }); K.box(LX0 + 60, LX1 - 60, 104, 174, z - 150, z - 32, L.eucaD); K.box(LX0 + 80, LX1 - 80, 150, 160, z - 156, z - 150, M.led, nc); });
K.item('Tranh mực, chấm cognac 1 100 × 720', () => L.art('y', 104, 1, 12500, F + 1660, 1100, 720, { kind: 'ink' }));
K.item('Đồ bày bệ đứng', () => { const q = F + 1070; L.vase(12960, 190, q, { kind: 'disc', k: 0.95, m: L.ceram }); for (const x of [12110, 12290]) { K.lathe(x, 205, q, [[0, 0], [40, 0], [62, 9], [60, 12], [36, 4], [0, 4]], L.ceramL); K.lathe(x, 205, q + 5, [[0, 0], [24, 0], [34, 26], [36, 60], [32, 60], [29, 24], [0, 10]], L.ceram); } L.books(11930, 190, q, { w: 200, d: 140, n: 2 }); });
K.item('2 ghế đôn da cao 720', () => { for (const x of [12110, 12470]) { const y = 300, z = F + 3; K.cyl(x, y, z, z + 14, 150, L.metal, { seg: 44 }); K.cyl(x, y, z + 14, z + 640, 17, L.metal); const t = add(new THREE.TorusGeometry(110 * S, 7 * S, 8, 40), L.metal); t.rotation.x = Math.PI / 2; t.position.copy(V3([x, y, z + 235])); for (let i = 0; i < 2; i++) i ? K.bar([x, y - 110, z + 235], [x, y + 110, z + 235], 9, 9, L.metal) : K.bar([x - 110, y, z + 235], [x + 110, y, z + 235], 9, 9, L.metal);
  K.lathe(x, y, z + 628, [[0, 0], [120, 0], [152, 14], [160, 40], [156, 70], [130, 88], [70, 92], [0, 90]], L.leather, 44); K.cyl(x, y, z + 640, z + 650, 158, L.metal, { seg: 44 }); } });
for (const x of [12110, 12470]) K.contact(1, x - 110, x + 110, 190, 410, 0.35);
K.item('Điều hoà màu taupe', () => { rd(12060, 12940, 104, 312, F + 2300, F + 2590, 26, K.std({ color: '#b5a99d', roughness: 0.6 })); K.box(12090, 12910, 296, 314, F + 2318, F + 2324, L.metal, nc); K.box(12100, 12900, 210, 300, F + 2298, F + 2301, L.gap, nc); });

// ================= 8. RÈM, ĐỒ BÀY, THẢM
{ const bl = K.std({ color: '#a5988c', roughness: 0.95, map: K.fabric('#a5988c').map, side: THREE.DoubleSide, transparent: true, opacity: 0.94 }); K.item('Rèm cuốn chống cháy + hộp rèm', () => { const z = F + 2232; K.box(13744, 13814, 262, 1990, z, z + 90, L.eucaH); K.box(13741, 13744, 262, 1990, z, z + 5, L.metal, nc); for (const [a, b, d] of [[1330, 1972, 380], [300, 1300, 110]]) { K.box(13788, 13790.5, a, b, z - d, z + 10, bl, nc); rd(13782, 13796, a, b, z - d - 14, z - d + 6, 5, L.metal); } }); }
K.item('Thớt đá, hũ gốm, dao', () => { const put = (w, h, t, m, x, y) => { const g = rd(-w / 2, w / 2, -t / 2, t / 2, 0, h, 8, m); g.position.set(0, 0, 0); g.geometry.translate(0, h / 2 * S, 0); g.rotation.x = -0.16; g.position.copy(V3([x, y, CT])); }; put(260, 380, 18, L.eucaD, 12900, 3815); put(190, 290, 16, L.marble, 12975, 3785);
  for (const [x, y, r, h, m] of [[13600, 3730, 58, 170, L.ceram], [13465, 3780, 50, 125, L.ceramL], [13490, 3650, 40, 90, L.ceram]]) { K.lathe(x, y, CT, [[0, 0], [r * 0.9, 0], [r, h * 0.06], [r, h * 0.92], [r * 0.93, h], [0, h]], m); K.cyl(x, y, CT + h, CT + h + 12, r * 0.96, L.metal); }
  L.flutedCyl(13690, 3300, CT, CT + 150, 60, Object.assign(L.ceramL.clone(), { side: THREE.DoubleSide }), { n: 20 }); K.cyl(13690, 3300, CT + 120, CT + 140, 54, L.gap, nc); for (const [a, b, h, m] of [[-20, 12, 290, L.metal], [14, -18, 315, L.eucaD], [22, 20, 280, L.metal]]) { K.bar([13690 + a * 0.6, 3300 + b * 0.6, CT + 100], [13690 + a * 1.7, 3300 + b * 1.7, CT + h - 40], 8, 8, m); K.sphere(13690 + a * 1.9, 3300 + b * 1.9, CT + h - 20, 25, m, [0.45, 1, 1.4]); } });
K.item('Đĩa quả sung', () => { L.dish(13090, 1610, CT, 165); const f = K.std({ color: '#4b3038', roughness: 0.6 }), g = K.std({ color: '#8a7a3c', roughness: 0.6 }); for (const [a, b, m] of [[-60, 20, f], [30, 60, f], [40, -50, g], [-45, -60, f], [-10, 0, g], [92, 10, f]]) K.lathe(13090 + a, 1610 + b, CT + 8, [[0, 0], [22, 4], [33, 24], [28, 46], [10, 62], [0, 68]], m, 18); });
K.item('Chậu rau thơm gốm than', () => { for (const [y, r, h, m] of [[1400, 62, 118, L.ceram], [1520, 50, 96, L.ceramL], [1800, 62, 118, L.ceram]]) { K.lathe(13730, y, CT, [[0, 0], [r * 0.8, 0], [r, h * 0.3], [r, h], [r * 0.9, h], [r * 0.88, h - 14], [0, h - 14]], m); K.cyl(13730, y, CT + h - 16, CT + h - 12, r * 0.88, soil, nc); } });
for (const [y, z, k, n] of [[1400, 104, 'fine', 90], [1520, 84, 'fine', 70], [1800, 104, 'fan', 56]]) K.plant(13730, y, CT + z, { h: 210, r: 112, kind: k, n, hue: [0.26, 0.32], l: [0.12, 0.24], trunk: false });
K.item('Thảm bếp len viền than 1 000 × 480', () => L.rug(11470, 12470, 2700, 3180, F + 3, { kind: 'line', acc: '#74503a', t: 9 })); K.contact(1, 11470, 12470, 2700, 3180, 0.18, 4); K.contact(1, 12790, 13800, 1340, 1900, 0.35);

// ================= 9. ÁNH SÁNG
K.relight('bep', 1, X0, X1, 100, 3920);
K.on('den', () => K.item('Đèn tường alabaster', () => { for (const x of [11780, 13220]) L.sconce('y', 104, 1, x, F + 1660, { h: 460 }); }));
{ const dls = [[11650, 760], [12550, 760], [13350, 760]], sps = [[11970, 2870], [12600, 2870], [13000, 2870]];
  K.on('den', () => { K.item('Downlight lõi đen', () => { for (const [x, y] of dls) { K.cyl(x, y, CL - 5, CL, 48, L.metal, nc); K.cyl(x, y, CL - 6, CL - 3, 36, M.lamp, nc); } }); K.item('Ray nam châm trên bồn', () => L.track('x', 2870, 11500, 13300, CL - 2, { heads: sps.map(p => p[0]) }));
    K.lathe(QX, QY, QZ - 66, [[0, 0], [70, 0], [104, 8], [110, 42], [0, 42]], L.alab, 44, nc);
    K.item('LED dưới tủ', () => { K.box(11395, 13705, 3862, 3870, UZ - 8, UZ - 1, M.led, nc); K.box(13762, 13770, 2985, 3570, UZ - 8, UZ - 1, M.led, nc); K.box(12915, 13445, 3600, 3612, NZ1 - 8, NZ1, M.led, nc); for (const y of [2250, 2790]) K.cyl(13455 + 65, y, HZ - 5, HZ, 26, M.lamp, nc); K.box(11290, 13700, 218, 228, CL - 52, CL - 42, M.led, nc); });
    K.item('Đèn thả trụ alabaster đôi', () => L.pendant(13010, 1580, F + 1720, CL - 1, { kind: 'twin', r: 44, h: 300 })); });
  const c = '#ffe0b8'; K.glow('y', 3892, -1, 11390, 13710, 905, 1475, { k: 0.2, color: c }); K.glow('x', 13790, -1, 2080, 3810, 905, 1475, { k: 0.18, color: c }); K.glow('y', 104, 1, 11280, 13710, 2100, 3240, { k: 0.34 }); K.glow('y', 3890, -1, 12910, 13450, 1800, 2210, { k: 0.4 });
  for (const x of [11780, 13220]) K.glow('y', 104, 1, x - 420, x + 420, 1090, 2230, { type: 'pool', k: 0.36 }); for (const [x, y] of dls) K.glow('z', F + 5, 1, x - 550, x + 550, y - 450, y + 450, { type: 'pool', k: 0.13 });
  K.light(QX, QY, QZ - 130, { i: 2.4, d: 5.8 }); K.light(12250, 3300, F + 1270, { i: 0.8, d: 2.6, color: '#ffe3bd' }); K.light(13250, 2520, F + 1420, { i: 0.75, d: 2.4, color: '#ffe3bd' }); K.light(11500, 1500, F + 2150, { i: 1.5, d: 4.4 });
  K.KIT = [...dls.map(p => ['dl', ...p]), ['pendant', 13010, 1580], ['fan', QX, QY], ...sps.map(p => ['spot', ...p]), ['led', 0, 0], ['led2', 0, 0]]; tally('bep', 'den', K.KIT.length);
  K.rec('bep', 'strip', { txt: 'trong tủ ly kính sọc, 3 × 1,4 m' }); K.rec('bep', 'strip', { txt: 'khe trần hắt tường trục A, 2,4 m' }); for (const x of [11780, 13220]) K.rec('bep', 'wall', { x, y: 104, txt: 'Đèn tường alabaster 4 W 2 700 K' }); }
K.view(1, 'Từ thang vào bếp', 10800, 800, [12900, 2800, 1200]); K.view(1, 'Bồn rửa, đá ghép vân', 11900, 1500, [12350, 3900, 1200]); K.view(1, 'Tường tranh, bệ đứng', 12250, 2750, [12600, 100, 1250]);
K.spec({ title: 'Hồ sơ · Bếp tầng 1', style: 'Hệ tủ khuynh diệp hun khói như một món đồ lớn, ở giữa là vùng thao tác bằng đá ngà sáng và tủ ly kính sọc phát sáng.',
  palette: [['P1 · Khói ấm', '#cbc1b4', 'tường, hộp trên tủ'], ['P2 · Kem khói', '#f0eae0', 'trần'], ['Đá sương', '#c1b7aa', 'sàn'], ['Đá ngà vân taupe', '#d6cabb', 'mặt bếp, ốp bếp'], ['Khuynh diệp hun khói', '#54473e', 'tủ trên, tủ cao, khối cuối dãy'], ['Taupe mờ', '#81756b', 'cánh dưới'], ['Đồng champagne', '#b89d74', 'vòi, rãnh tay, viền kính']],
  rows: [['Sàn', 'Đá sương 600 × 1 200 bán bóng, liền mạch với sảnh; trước bồn có thảm đế chống trượt.'], ['Tường, trần', 'P1 loại lau chùi được. Trần P2 cách mặt dưới sàn 500 (đáy +3 160), dải hạ 70 × 290 sát trục A giấu LED. Len gỗ hun 60 + chỉ 3.'], ['Mặt bếp', 'Đá nung kết màu ngà vân taupe, cao 900, dày 20; không dùng marble thật ở bếp. Lỗ bồn, bếp từ giữ nguyên.'], ['Ốp bếp', 'Cùng đá ngà khổ lớn 8, ghép vân đối xứng 2 tấm × 1 170 × 580 sau bồn, 2 tấm sau bếp từ. Nẹp champagne ở mép cửa sổ, góc cột. Khoét ổ cắm tại xưởng.'], ['Tủ dưới', 'Sơn taupe mờ chống vân tay, rãnh tay nắm champagne 35 mm. Khối cuối dãy mặt sọc khuynh diệp bước 24, nhấn mở.'], ['Tủ trên, tủ cao', 'Veneer khuynh diệp hun khói vân đứng, đỉnh 2 400. Trên bồn: 3 khoang kính cường lực sọc màu đồng, khung champagne, LED từng đợt.'], ['Thiết bị', 'Giữ vị trí: bếp từ đôi, hút mùi âm tủ 900 (chụp đồng hun), lò 60, máy rửa bát 45, tủ lạnh French door, thùng rác âm tủ; máy lạnh treo tường trên trục A.'], ['Bồn, vòi', 'Bồn inox 2 hố 1 000 × 450; vòi cổ vuông champagne PVD cao 360, bình xà phòng âm; kệ gia vị 1 040 × 98.'], ['Tường trục A', 'Bệ đứng đá sẫm 1 500 × 200 cao 1 070; tranh 1 100 × 720; 2 ghế đôn da Ø320 cao 720. Lối đi cạnh khối cuối dãy ≈ 1 010.'], ['Ông Táo', 'Hộc 560 × 420 giữ vị trí: lòng sơn mài đỏ mận, đĩa mặt trời champagne, LED 2 700 K.'], ['Đèn', '3 000 K, CRI ≥ 90: 3 downlight 9 W, đèn quạt 18 W, 3 spot nam châm 7 W, LED dưới tủ 10 W/m. 2 700 K: đèn thả đôi (đáy 1 720), 2 đèn tường, LED tủ ly, khe trần. Tách công tắc làm việc và không khí.'], ['Quạt trần', 'Ø1 100, 3 cánh gỗ hun, bầu đồng hun, tâm (12 200, 2 150), cánh cao ≈ 2 930.'], ['Bảo trì, chi phí', 'Cao (ước tính): đá khổ lớn, kính sọc, PVD. Lau khô vòi và cánh hằng ngày; ron, đá lau xà phòng trung tính.']],
  note: 'Tủ ly kính nặng: treo bằng ray thép bắt tắc kê vào tường gạch. Rèm cửa sổ cách bếp từ ≈ 160: chỉ dùng vải chống cháy, cuốn lên khi nấu.', replaces: ['Bếp · vật liệu, thiết bị, đèn'] });

goi();
},
// ================================================================ 04
'04': () => { const goi = pack();
// Ý: một dải đá sẫm ghép vân rộng 1 200 chạy 13 m trên tường trục B, hai khe sáng kẹp hai bên; chùm trụ alabaster xoắn thả từ giếng trời.
// Lòng thang trống: x 9 080 → 10 010, y 1 275 → 2 960; mọi trụ đèn nằm trong x 9 270 → 9 820, y 1 570 → 2 710.
const L = STY.lib, xong = [1, 2, 3].map(g => L.batch(G[g]));
const M4 = K.M, OCH = K.mineral('#a5988c'), nc4 = { cast: false }, Gs = st => G[Math.min(st, 3)];
const stone4 = K.std({ color: '#26211f', roughness: 0.3 }), dark4 = K.std({ color: '#1d130c', roughness: 0.9 });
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

// ---------------------------------------------------------------- dải đá sẫm 13 m
const BX0 = 8945, BX1 = 10145;
for (const st of [1, 2, 3, 4]) { cur = Gs(st); const za = st === 1 ? K.F(1) : LV[st], zb = st === 4 ? ZC4 : LV[st + 1];
  K.on('tuongthang', () => K.item('Đá sẫm ghép vân 1 200 × 13 000', () => { L.bookMatch('y', 3920, -1, BX0, BX1, za, zb, { n: 2, t0: 0, t1: 8, m: L.slab }); for (const x of [BX0 - 26, BX1 + 20]) L.line('y', 3920, -1, x, x + 6, 0, 10, za, zb); for (const x of [BX0 - 20, BX1]) L.W('y', 3920, -1, x, x + 20, 0, 6, za, zb, L.gap, nc4); }));
  K.on('den', () => K.item('LED khe dải đá', () => { for (const x of [BX0 - 13, BX1 + 7]) L.W('y', 3920, -1, x, x + 6, 6, 9, za + 5, zb - 5, M4.led, nc4); }));
  const h = zb - za, b = za - K.F(st); for (const [a, c] of [[BX0 - 330, BX0 - 10], [BX1 + 10, BX1 + 330]]) K.glow('y', 3916, -1, a, c, b - h * 0.15, b + h * 1.15, { type: 'pool', k: 0.3, st }); K.rec(RL4[st], 'strip', { x: 9545, y: 3912, txt: '2 khe sáng kẹp dải đá, 2 × ' + (h / 1000).toFixed(1).replace('.', ',') + ' m, 4 W/m 2 700 K' }); }
// ---------------------------------------------------------------- 3. SÀN, LEN, BỤNG THANG
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.floor(st, 8120, 10970, 100, st === 1 ? 3920 : 1270, M4.floorT1); K.on('san', () => K.item('Len chân gỗ hun', () => { const s = [['y', 102, 1, 8120, 10970]]; if (st > 1) s.push(['x', 10968, -1, st === 4 ? 1175 : 1125, 1268]); if (st === 4) s.push(['x', 8121, 1, 1175, 1270]); L.skirting(K.F(st), s); })); }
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
// ---------------------------------------------------------------- 4. TRẦN + ĐÈN HÀNH LANG: đảo hẹp viền champagne, khe hắt tường A, ray nam châm
for (const st of [1, 2, 3]) { cur = G[st]; const C = K.CL(st), F = K.F(st), r = RL4[st], hd = [8700, 9300, 9900, 10500];
  K.on('tran', () => K.item('Trần giật 60 viền champagne', () => { K.box(8120, 10970, 225, 1274, C - 60, C - 1, M4.p2, nc4); K.box(8120, 10970, 102, 225, C - 3, C - 1, M4.p2, nc4); K.box(8120, 10970, 221, 225, C - 60, C - 44, L.metal, nc4); K.box(8120, 10970, 1274, 1277, C - 60, C - 48, L.metal, nc4); }));
  K.on('den', () => { K.item('LED hắt tường hành lang', () => K.box(8150, 10940, 210, 220, C - 40, C - 28, M4.led, nc4)); K.item('Ray nam châm hành lang', () => L.track('x', 700, 8420, 10700, C - 61, { heads: hd })); });
  K.glow('y', 102, 1, 8125, 10965, C - F - 1500, C - F, { k: 0.34, st }); for (const x of hd) K.rec(r, 'spot', { x, y: 700, txt: 'spot nam châm 5 W 3 000 K, chống chói' }); K.rec(r, 'strip', { x: 9545, y: 220, txt: 'khe trần hắt tường A, 2,8 m, 8 W/m 2 700 K' }); K.light(9545, st === 1 ? 1050 : 900, C - 800, { i: st === 1 ? 3.6 : 2.5, d: 6.8 }); }
for (const st of [2, 3]) { cur = G[st]; const h = 8 * FL4(st).R + 1700; if (K.wipe(st, 8118, 8300, 3300, 3640, ['den'], h - 60, h + 60)) K.on('den', () => K.item('Đèn tường alabaster chiếu nghỉ', () => L.sconce('x', 8122, 1, 3470, K.F(st) + h, { h: 460 }))); }
for (const st of [2, 3]) { cur = G[st]; const { zc1, zc2 } = FL4(st), F = K.F(st);
  const s2 = x => x <= 9020 ? zc1 - 104 : x >= 10020 ? zc2 - 104 : zc1 - FL4(st).soff - 4 + (x - 9020) * FL4(st).R / T;
  K.on('den', () => K.item('LED dưới chiếu nghỉ + vế 2', () => { K.box(8150, 9010, 3886, 3900, zc1 - 114, zc1 - 104, M4.led, nc4); K.box(10030, 10840, 3886, 3900, zc2 - 114, zc2 - 104, M4.led, nc4); K.bar([9040, 3893, s2(9040) - 5], [10000, 3893, s2(10000) - 5], 14, 10, M4.led); }));
  { const m = K.glow('y', 3916, -1, 8125, 10865, 0, 1700, { k: 0.4, st }), xs = [8125, 9020, 9021, 10019, 10020, 10865], P = [], U = [], I = [];   // quầng sáng bám theo bụng thang
    xs.forEach((x, i) => { for (const [dz, v] of [[0, 1], [-1700, 0]]) { const q = V3([x, 3907, s2(x) + dz]); P.push(q.x, q.y, q.z); U.push((x - 8125) / 2740, v); } if (i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i, 2 * i - 1, 2 * i + 1); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); m.geometry = g; m.position.set(0, 0, 0); m.scale.set(1, 1, 1); m.rotation.set(0, 0, 0); }
  K.glow('x', 8122, 1, 3250, 3690, 8 * FL4(st).R + 1800, 8 * FL4(st).R + 2700, { type: 'cone', from: 'bottom', k: 0.45, st }); K.glow('x', 8122, 1, 3250, 3690, 8 * FL4(st).R + 600, 8 * FL4(st).R + 1600, { type: 'cone', k: 0.45, st });
  K.rec(RL4[st], 'strip', { x: 9545, y: 3893, txt: 'dưới CN1, vế 2, CN2 quét mảng vữa, 2,9 m, 8 W/m 2 700 K' });
}
// ---------------------------------------------------------------- 5. TUM: giếng trời, lưới vòng champagne lồng nhau
cur = G[3];
K.on('tran', () => K.item('Trần tum + lòng giếng trời', () => {
  const [a, b, c, d] = [9270, 9870, 1470, 2820];
  K.ext('z', [[8121, 102], [10968, 102], [10968, 3916], [8121, 3916]], ZC4, ZC4 + 14, M4.p2, [[[a, c], [b, c], [b, d], [a, d]]], nc4);
  K.box(a, a + 4, c, d, ZC4, 13950, M4.p2, nc4); K.box(b - 4, b, c, d, ZC4, 13950, M4.p2, nc4); K.box(a, b, c, c + 4, ZC4, 13950, M4.p2, nc4); K.box(a, b, d - 4, d, ZC4, 13950, M4.p2, nc4);
}));
K.on('tum4', () => {
  K.item('Mái kính giếng trời', () => { for (const q of [[9170, 9270, 1370, 2920], [9870, 9970, 1370, 2920], [9270, 9870, 1370, 1470], [9270, 9870, 2820, 2920]]) K.box(...q, 13950, 14150, M4.p3);
    for (const q of [[9160, 9210, 1360, 2930], [9930, 9980, 1360, 2930], [9210, 9930, 1360, 1410], [9210, 9930, 2880, 2930]]) K.box(...q, 14150, 14190, M4.black); K.box(9210, 9930, 1410, 2880, 14166, 14178, M4.glassC, nc4); });
  K.item('Lưới champagne vòng lồng 600 × 1 350', () => { const z = 13600, cx = 9570, cy = 2145, ring = (w, d, t = 12, h = 46) => K.ext('z', L.pill(w, d, w / 2, cx, cy), z - h / 2, z + h / 2, L.metal, [L.pill(w - 2 * t, d - 2 * t, w / 2 - t, cx, cy)]); ring(590, 1340); ring(440, 1190, 10); ring(290, 1040, 10); ring(140, 890, 10);
    for (const [a, b, c, d] of [[9272, 9282, 1472, 2818], [9858, 9868, 1472, 2818], [9272, 9868, 1472, 1482], [9272, 9868, 2808, 2818]]) K.box(a, b, c, d, z - 30, z + 30, L.metalD); for (const y of [1700, 2145, 2590]) for (const s of [-1, 1]) K.box(Math.min(cx + s * 62, cx + s * 290), Math.max(cx + s * 62, cx + s * 290), y - 5, y + 5, z - 14, z + 14, L.metal);
    for (const s of [-1, 1]) for (const x of [-150, 0, 150]) { const y0 = cy + s * (x ? 520 : 440), y1 = cy + s * 662; K.box(cx + x - 5, cx + x + 5, Math.min(y0, y1), Math.max(y0, y1), z - 14, z + 14, L.metal); } });
});
K.on('den', () => { K.item('LED hắt trần tum', () => K.box(8150, 10940, 3880, 3892, ZC4 - 12, ZC4 - 1, M4.led, nc4));
  K.item('Downlight tum', () => { for (const x of [8900, 10200]) { K.cyl(x, 700, ZC4 - 3, ZC4 + 1, 42, M4.black, nc4); K.cyl(x, 700, ZC4 - 5, ZC4 - 2, 30, M4.lamp, nc4); } }); });
K.glow('y', 3916, -1, 8125, 10965, 13560 - K.F(4) - 2600, 13560 - K.F(4), { k: 0.34, st: 4 });
for (const x of [8900, 10200]) K.rec('tum', 'dl', { x, y: 700, txt: 'Ø75 IP54, 6 W 3 000 K' });
K.rec('tum', 'strip', { x: 9545, y: 3886, txt: 'quét mảng vữa từ trần tum, 2,8 m, 10 W/m 2 700 K' });
K.light(9545, 2100, 12900, { i: 2.2, d: 6.5 });

// ---------------------------------------------------------------- 6. CHÙM 16 TRỤ ALABASTER xoắn ốc, tời điện
{ const N = 16, zBar = 13440, P = Array.from({ length: N }, (_, i) => { const a = i * Math.PI * 2 / 7 + 0.4, k = i % 2 ? 0.55 : 1; return { x: 9545 + Math.cos(a) * 222 * k, y: 2140 + Math.sin(a) * 515 * k, z: 12520 - i * 662, r: [44, 34, 50][i % 3], h: [420, 560, 300][i % 3] }; });
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 30), low = new THREE.CylinderGeometry(1, 1, 1, 8);
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? zBar : LV[g + 1], me = P.filter(p => p.z >= lo && p.z < hi);
    K.on('den', () => K.item('Chùm 16 trụ alabaster', () => { K.inst(cyl, L.alab, me.map(p => ({ p: [p.x, p.y, p.z + p.h / 2], s: [p.r, p.h, p.r] })), false); K.inst(cyl, L.metal, me.flatMap(p => [[-6, 12], [p.h + 6, 12], [p.h * 0.72, 7]].map(([d, t]) => ({ p: [p.x, p.y, p.z + d], s: [p.r + 3, t, p.r + 3] })).concat([{ p: [p.x, p.y, p.z + p.h + 34], s: [10, 46, 10] }])), false);
      K.inst(low, L.metalD, P.map(p => ({ p, a: Math.max(p.z + p.h, lo) })).filter(q => q.a < hi).map(({ p, a }) => ({ p: [p.x, p.y, (a + hi) / 2], s: [2.5, hi - a, 2.5] })), false); })); }
  cur = G[3]; K.on('den', () => K.item('Vành treo champagne + tời điện', () => { K.ext('z', L.pill(520, 1120, 260, 9545, 2140), zBar, zBar + 26, L.metal, [L.pill(440, 1040, 220, 9545, 2140)]); for (const p of P) K.box(Math.min(p.x, 9545), Math.max(p.x, 9545) + 6, p.y - 4, p.y + 4, zBar + 4, zBar + 16, L.metalD, nc4); K.box(9541, 9549, 1600, 2680, zBar + 4, zBar + 18, L.metalD, nc4); for (const x of [9320, 9770]) for (const y of [1880, 2400]) K.box(x - 2, x + 2, y - 2, y + 2, zBar + 20, 13580, L.black, nc4); K.box(8600, 9000, 900, 1200, ZC4 - 2, ZC4, M4.p2, nc4); }));
  K.rec('thang1', 'pendant', { x: 9545, y: 2140, txt: 'chùm 16 trụ alabaster, 16 × 4 W 2 700 K, vành treo hạ bằng tời điện' }); }
// ---------------------------------------------------------------- 7. TỦ GẦM THANG: khuynh diệp, hốc đá sẫm phát sáng
cur = G[1]; LAYER = 'tugam';
{
  const F = K.F(1), { z0, R, zc1, soff } = FL4(1), k = R / T, PL = F + 90, cn1 = zc1 - TS - 34;
  const topA = x => x <= xB ? cn1 : zc1 - soff - 34 + (x - xB) * k, topB = y => y >= yL ? cn1 : z0 - soff - 34 + (y - yS) * k;
  const pan = (a, b, z, top, br, zt) => { const xs = [a, ...[br].filter(v => v > a && v < b), b]; return [[a, z], [b, z], ...xs.reverse().map(v => [v, zt ?? top(v)])]; };
  K.item('Tủ gầm thang A · khuynh diệp, hốc đá', () => { const nx0 = 9560, nx1 = 9965, nz0 = F + 780, nz1 = F + 1440, Y = 3220, dk = L.gap;
    K.box(8150, 10000, Y + 50, 3900, F, PL, dk); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), Y + 21, 3560, dk, [[[nx0, nz0], [nx1, nz0], [nx1, nz1], [nx0, nz1]]]); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), 3560, 3900, dk);
    K.ext('y', pan(9004, 9242, PL + 3, x => topA(x) - 8, xB), Y, Y + 20, L.euca); K.ext('y', pan(9246, 9486, PL + 3, x => topA(x) - 8, xB), Y, Y + 20, L.euca); K.box(9486, 9500, Y - 4, Y + 20, PL + 3, topA(9490) - 10, L.metal);
    L.fluted('y', Y + 20, -1, 9504, 9998, PL + 3, nz0 - 12, { p: 24, t: 11, dp: 9, mat: L.eucaD }); K.ext('y', pan(9504, 9998, nz1 + 12, x => topA(x) - 8, 0), Y, Y + 20, L.euca);
    K.box(9504, nx0, Y, Y + 20, nz0 - 9, nz1 + 9, L.euca); K.box(nx1, 9998, Y, Y + 20, nz0 - 9, nz1 + 9, L.euca); L.bookMatch('y', 3560, -1, nx0, nx1, nz0, nz1, { n: 2, t0: 0, t1: 12, v0: 0.35 }); for (const [a, b, c, d] of [[nx0, nx1, nz0 - 9, nz0 + 6], [nx0, nx1, nz1 - 6, nz1 + 9]]) K.box(a, b, Y - 3, 3559, c, d, L.metalD); K.box(nx0 - 3, nx0 + 8, Y - 3, 3548, nz0, nz1, L.metalD); K.box(nx1 - 8, nx1 + 3, Y - 3, 3548, nz0, nz1, L.metalD);
    K.box(nx0 + 20, nx1 - 20, 3520, 3532, nz1 - 14, nz1 - 7, M4.led, nc4); L.vase(9680, 3390, nz0 + 6, { kind: 'disc', k: 1.05, m: L.ceramL }); L.tableLamp(9860, 3400, nz0 + 6, { h: 300, r: 78 }); });
  K.glow('y', 3548, -1, 9570, 9955, 790, 1430, { k: 0.6 });
  K.item('Tủ gầm thang B · khuynh diệp', () => { const X = 9000, h1 = F + 470; K.box(8150, X - 50, 2070, 3200, F, PL, L.gap); K.ext('x', pan(2060, 3200, PL, y => topB(y) - 4, yL), 8140, X - 21, L.gap); K.box(8140, X, 2040, 2060, F, topB(2040) - 8, L.euca);
    K.ext('x', pan(2062, 2618, PL + 3, y => topB(y) - 8, yL), X - 20, X, L.euca); L.fluted('x', X - 20, 1, 2632, 3198, PL + 3, h1, { p: 24, t: 11, dp: 9, mat: L.eucaD }); K.ext('x', pan(2632, 3198, h1 + 3, y => topB(y) - 8, yL), X - 20, X, L.euca); K.box(X - 20, X + 4, 2618, 2632, PL + 3, topB(2620) - 10, L.metal); });
  K.on('den', () => K.item('LED chân tủ', () => { K.box(9000, 10000, 3264, 3269, F + 70, F + 78, M4.led, nc4); K.box(8951, 8956, 2080, 3190, F + 70, F + 78, M4.led, nc4); }));
  K.glow('y', 3218, -1, 8960, 10060, -100, 1500, { type: 'pool', k: 0.3 }); K.glow('x', 9004, 1, 2000, 3260, -100, 1150, { type: 'pool', k: 0.3 }); K.glow('z', F + 3, 1, 8900, 9330, 1950, 3350, { type: 'pool', k: 0.3 }); K.glow('z', F + 3, 1, 9050, 10050, 3030, 3330, { type: 'pool', k: 0.3 }); K.rec('thang1', 'strip', { x: 9500, y: 3266, txt: 'LED chân tủ + hốc đá, 2,5 m, 5 W/m 2 700 K, cảm biến' }); }
// ---------------------------------------------------------------- 8. TRANH, KỆ, CÂY
LAYER = 'noithat';
cur = G[1]; K.item('Tranh lá kim loại 1 400 × 900', () => L.art('y', 102, 1, 9550, K.F(1) + 1560, 1400, 900, { kind: 'leaf', seed: 2 }));
cur = G[2]; K.item('Tranh bản lề che tủ điện 540 × 740', () => L.art('y', 102, 1, 9300, K.F(2) + 1640, 540, 740, { kind: 'dune', seed: 1 })); K.item('Tranh cồn cát 540 × 740', () => L.art('y', 102, 1, 9900, K.F(2) + 1640, 540, 740, { kind: 'dune', seed: 3.4 }));
K.item('Kệ treo mặt sọc, đá sẫm 1 260 × 158', () => { const F = K.F(2); L.unit('y', 102, 1, 8970, 10230, F + 660, F + 860, { D: 154, n: 3 }); L.vase(10090, 182, F + 860, { kind: 'bottle', k: 0.95 }); L.dish(9140, 182, F + 860, 68); L.books(9330, 182, F + 860, { w: 190, d: 120, n: 2 }); }); K.item('Cành nụ', () => L.branch(10090, 182, K.F(2) + 1090, { h: 340, n: 3 }));
K.glow('y', 102, 1, 8950, 10250, 150, 660, { k: 0.4, st: 2 });
cur = G[3]; K.item('Tranh bản lề che tủ điện 540 × 740', () => L.art('y', 102, 1, 9300, K.F(3) + 1640, 540, 740, { kind: 'ink' })); K.item('Gương trụ viền champagne 480 × 1 100', () => L.mirror('y', 102, 1, 9780, 10260, K.F(3) + 1000, K.F(3) + 2100));
cur = G[3]; K.item('Thanh móc sân thượng 1 000', () => { const F = K.F(4); L.clad('y', 102, 1, 9050, 10050, F + 1640, F + 1760, { t1: 20 }); L.line('y', 102, 1, 9050, 10050, 20, 23, F + 1640, F + 1645); for (let i = 0; i < 5; i++) { const o = K.cyl(0, 0, 0, 62, 13, L.metal, { seg: 18 }); o.rotation.x = Math.PI / 2; o.position.copy(V3([9150 + i * 200, 152, F + 1704])); }
  K.round(9660, 9840, 150, 176, F + 1130, F + 1706, 12, L.velT); K.round(9270, 9430, 146, 178, F + 1300, F + 1706, 14, L.leather); });
cur = G[1]; K.contact(1, 9190, 9510, 1440, 1760); K.item('Đa búp, chậu gốm than', () => L.plant(9350, 1600, K.F(1) + 3, { h: 1050, r: 260, n: 45, pr: 150, ph: 340 }));
xong.forEach(f => f());
// ---------------------------------------------------------------- 9. GÓC NHÌN + HỒ SƠ
K.view(2, 'Dải đá 13 m, chùm đèn', 9750, 330, [9480, 3900, 1750]); K.view(1, 'Hốc sáng gầm thang', 9980, 1450, [9450, 3220, 1000]); K.view(2, 'Sảnh thang tầng 2', 10800, 620, [8900, 900, 1380]);
K.spec({ title: 'Hồ sơ · Cầu thang', style: 'Một dải đá sẫm ghép vân rộng 1 200 cao 13 m kẹp giữa hai khe sáng, chùm trụ alabaster xoắn từ giếng trời xuống tầng 1; mọi tường khác giữ sáng.',
  palette: [['P1 · Khói ấm', '#cbc1b4', 'tường hành lang, tường thang'], ['P2 · Kem khói', '#f0eae0', 'trần, bụng thang'], ['Vữa khói', '#a5988c', 'tường trục B hai bên dải đá'], ['Đá đen nâu', '#322d2a', 'dải đá, hốc tủ'], ['Đá sương', '#c1b7aa', 'sàn sảnh, hành lang'], ['Khuynh diệp hun khói', '#54473e', 'tủ gầm thang, kệ'], ['Đồng champagne', '#b89d74', 'nẹp, lưới giếng trời, đèn']],
  rows: [['Sàn', 'Đá sương 600 × 1 200 bán bóng ở sảnh và hành lang; bậc, chiếu nghỉ giữ Black Galaxy, cổ bậc trắng, tay vịn gỗ.'], ['Dải đá', 'Gạch khổ lớn 6 mm vân đá sẫm, 2 tấm × 600 ghép đối xứng, x 8 945 → 10 145, 4 tầng. Dán keo C2S1 và móc cơ khí chống rơi; khe co giãn tại cốt sàn che bằng nẹp champagne 8.'], ['Khe sáng', 'Hai khe 20 có LED 4 W/m trong nhôm mờ, dimmer; ngắt đoạn tại bản thang.'], ['Tường', 'Trục B hai bên: vữa khoáng #a5988c. Còn lại P1 lau được, phối theo mẫu. Bụng thang P2.'], ['Trần hành lang', 'Giật 60, viền champagne, khe 123 hắt tường trục A; ray nam châm 2,3 m, 4 spot mỗi tầng.'], ['Len chân', 'Gỗ hun 60 + chỉ champagne 3. Dọc bậc: đá than 60 × 8 cắt theo bậc.'], ['Giếng trời', 'Lỗ 600 × 1 350, gờ cao 200, kính dán an toàn. Lưới 4 vòng champagne lồng nhau, nhôm 46 × 10, tháo được từ dưới.'], ['Chùm đèn', '16 trụ alabaster (hoặc nhựa vân đá cho nhẹ) Ø68 – 100, cao 300 – 560, đáy +12 520 → ≈ +2 590. Vành treo 520 × 1 120 hạ bằng tời điện, nắp thăm 400 × 300 trên trần tum.'], ['Tủ gầm thang A', '1 860 × 700: 2 cánh cao vát, cánh sọc, hốc đá sáng 405 × 660 sâu 330, cánh trên. Đoạn khuất sau tủ B là kho góc.'], ['Tủ gầm thang B', '860 × 1 140: ngăn giày vát, ngăn kéo mặt sọc, cánh vát; tay nắm khe champagne 14.'], ['Tranh, kệ', 'T1 1 400 × 900. T2 kệ sâu 158 (lối đi ≈ 950), 2 tranh 540 × 740. T3 tranh và gương 480 × 1 100. Tranh ở x 9 300 (T2, T3) gắn bản lề che tủ điện.'], ['Chi phí, bảo trì', 'Cao (ước tính): dải đá, chùm đèn, tời. Hạ đèn lau 6 tháng/lần; kiểm cáp mỗi năm.']],
  note: 'Vành treo bắt vào dầm bê tông, có cáp an toàn độc lập; kỹ sư kiểm tải (alabaster thật nặng ≈ 6 – 9 kg mỗi trụ) và keo, móc của đá trên cao. Làm dải đá, đèn, kính trong một lần giàn giáo. Tranh che tủ điện phải mở được 90° và có nhãn.', replaces: ['Tủ gầm thang tầng 1'] });

goi();
},
// ================================================================ 08
'08': () => { const goi = pack();
// Dải 600 sát lan can (x 1 110 → 1 710) trống; đồ ngồi tựa cánh kính cố định phía trục B, cánh mở phía trục A thông thoáng.
LAYER = 'noithat';
const L = STY.lib, M = K.M, N = { cast: false }, xong = [2, 3].map(g => L.batch(G[g]));
const PAVE = K.tile({ w: 600, h: 600, joint: 3, base: '#9a8f84', grout: '#7a7067', nx: 2, ny: 3, vary: 0.015, rough: 0.8 }), BAND = K.mineral('#4a423c'), RIB = K.mineral('#5c544d'), SMOKE = K.mineral('#bdb1a4');
const two = (h, s) => Object.assign(K.fabric(h, s).clone(), { side: THREE.DoubleSide }), OUT = two('#8b7f74', 18), OUTD = two('#5a504a', 18), COG = two('#74503a', 14), SOIL = K.std({ color: '#2f2520', roughness: 1 }), STONE = K.std({ color: '#3b3633', roughness: 0.78, side: THREE.DoubleSide });
const UP = new THREE.Vector3(0, 1, 0);
const LEAFG = (() => { const g = new THREE.PlaneGeometry(1, 1, 1, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + 0.5, w = Math.sin(Math.PI * Math.min(1, v * 0.9 + 0.08)) ** 0.5, x = p.getX(i) * w; p.setXYZ(i, x, v - 0.24 * v * v, 0.6 * v * v ); } g.computeVertexNormals(); return g; })();
// cỏ lá sẫm (mạch môn đen, cỏ lan chi than): lá dải rủ, giữ trong hộp [ya, yb]
const grass = (it, x, y, z, len, n, ya, yb, hue = [0.22, 0.3], l = [0.12, 0.28]) => { for (let i = 0; i < n; i++) { const a = i * 2.399, t = K.R(0.15, 1.05); let dx = Math.cos(a) * Math.sin(t), dy = Math.sin(a) * Math.sin(t); if (x + dx * len > 2370) dx *= -0.5; if (y + dy * len > yb || y + dy * len < ya) dy *= -0.3; const up = V3([dx, dy, Math.cos(t)]).normalize(), dn = new THREE.Vector3(0, -1, 0), zz = dn.addScaledVector(up, up.y); if (zz.lengthSq() < 1e-4) zz.set(1, 0, 0); zz.normalize(); const xx = new THREE.Vector3().crossVectors(up, zz); it.push({ p: [x + Math.cos(a) * 16, y + Math.sin(a) * 16, z], s: [K.R(9, 15), len * K.R(0.65, 1), len], q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx, up, zz)), c: K.hsl(K.R(...hue), K.R(0.18, 0.34), K.R(...l)) }); } };
const spike = (r, x, y, z) => { K.on('den', () => { K.cyl(x, y, z, z + 34, 5, L.black, { seg: 8 }); K.cyl(x, y, z + 32, z + 84, 17, L.black, { seg: 16 }); K.cyl(x, y, z + 84, z + 87, 13, M.lamp, { seg: 14, cast: false }); }); K.rec(r, 'spot', { x, y, txt: 'Đèn cắm rọi cây 3 W, 2 700 K, IP67, 24 V' }); };
// đèn lồng sạc: trụ alabaster nhỏ
const lantern = (x, y, z) => { K.cyl(x, y, z, z + 12, 52, L.metal); K.cyl(x, y, z + 12, z + 180, 42, L.alab, { cast: false }); K.cyl(x, y, z + 180, z + 192, 46, L.metal); K.tube([[x - 38, y, z + 190], [x - 30, y, z + 236], [x, y, z + 250], [x + 30, y, z + 236], [x + 38, y, z + 190]], 3, L.metal, { seg: 16 }); };
for (const st of [2, 3]) {
  const F = K.F(st), T = F + 11, r = st === 2 ? 'bc2' : 'bc3', [d0, d1, dh] = st === 2 ? [634, 3334, 2180] : [755, 3265, 2430], H = K.CL(st) - F;
  cur = G[st]; LAYER = 'noithat'; K.wipe(st, 1000, 2400, 100, 3920, ['noithat']); K.relight(r, st, 1000, 2400, 100, 3920); cur = G[st];
  // sàn: đá 600 trong khung viền than, chỉ champagne, rãnh khe hẹp
  K.on('san', () => { K.box(1200, 2400, 100, 3920, F + 8, T - 0.5, BAND, N); const m = K.box(1300, 2300, 210, 3810, F + 8, T, PAVE, N), uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) - 100, uv.getY(i) + 210 * (V3([0, 1, 0]).z > 0 ? -1 : 1));
    K.item('Chỉ sàn, rãnh thu nước', () => { K.box(2400, 2445, d0 + 8, d1 - 8, F + 2, F + 9, L.black, N); for (const q of [[1294, 1300, 204, 3816], [2300, 2306, 204, 3816], [1300, 2300, 204, 210], [1300, 2300, 3810, 3816]]) K.box(...q, F + 9, T + 0.6, L.metal, N); K.box(1130, 1200, 100, 3920, F + 8, F + 8.6, L.gap, N); for (const x of [1130, 1147, 1164, 1181]) K.box(x, x + 11, 100, 3920, F + 8, T, L.metalD, N); }); });
  // mặt tường quanh cửa: hai cánh đá sọc than, trên cửa vữa khói
  K.skin(st, 'x', 2400, -1, 100, 3920, 11, H, SMOKE, [[d0, d1, 0, dh]]);
  K.on('tuongngan', () => K.item('Đá sọc than hai cánh cửa', () => { for (const [a, b] of [[104, d0 - 50], [d1 + 50, 3916]]) { L.fluted('x', 2396, -1, a, b, F + 90, F + H - 4, { p: 44, t: 2, dp: 13, mat: RIB }); K.box(2378, 2396, a, b, F + 11, F + 90, BAND, N); } }));
  K.on('cua', () => K.item('Nẹp cửa đồng hun', () => { K.box(2374, 2438, d0 - 47, d0 + 8, F + 11, F + dh + 47, L.metalD); K.box(2374, 2438, d1 - 8, d1 + 47, F + 11, F + dh + 47, L.metalD); K.box(2374, 2438, d0 + 8, d1 - 8, F + dh - 8, F + dh + 47, L.metalD); K.box(2372, 2374, d0 + 4, d1 - 4, F + dh - 8, F + dh - 3, L.metal, N); }));
  K.E.dl(r, st, 1450, 1000, 'ip'); K.E.dl(r, st, 1450, 3020, 'ip'); cur = G[st];
  const ya = st === 2 ? 344 : 404, yb = st === 2 ? 3650 : 3616; K.on('den', () => K.item('Đèn tường alabaster', () => { for (const y of [ya, yb]) L.sconce('x', 2381, -1, y, F + 1900, { h: 520 }); })); for (const y of [ya, yb]) { K.rec(r, 'wall', { x: 2380, y, txt: 'Đèn tường alabaster 6 W 2 700 K, IP65' }); K.glow('x', 2380, -1, y - 240, y + 240, 900, 2900, { type: 'pool', k: 0.55, st }); }
  LAYER = 'noithat';
  // góc trục A: đa búp trong chậu sọc than + chậu thấp mạch môn
  { const by = 345; K.contact(st, 1970, 2370, by - 200, by + 200, 0.5, 14); K.contact(st, 1730, 1960, 170, 400, 0.45, 14);
    const pot = (x, y, R0, h) => { K.cyl(x, y, T, T + 26, R0 * 0.8, L.metalD, { seg: 40 }); L.flutedCyl(x, y, T + 26, T + h, R0 * 0.88, STONE, { n: 30, dp: 8, r2: R0 }); K.lathe(x, y, T + h - 8, [[R0 - 14, 0], [R0 + 2, 0], [R0 + 2, 14], [R0 - 24, 14], [R0 - 24, -20]], STONE, 40); K.cyl(x, y, T + h - 26, T + h - 14, R0 - 20, SOIL, { cast: false }); return T + h - 14; };
    K.item('Chậu sọc than Ø390 × 460', () => pot(2160, by, 195, 460)); K.item(st === 2 ? 'Đa búp lá sẫm' : 'Bàng Singapore', () => st === 2 ? L.plant(2140, by, T + 130, { h: 1300, r: 270, n: 54, pr: 150, ph: 330, m: STONE }) : K.plant(2130, by + 20, T + 440, { h: 1150, r: 265, n: 38, hue: [0.27, 0.32], l: [0.12, 0.24] }));
    K.item('Chậu thấp mạch môn', () => { const z = pot(1845, 285, 118, 260), o = []; grass(o, 1845, 285, z, 270, 80, 112, 700); K.inst(LEAFG, M.leaf, o); }); spike(r, 2010, by + 130, T + 440); }
  // góc trục B: bồn dài đá than, lưỡi hổ thẳng hàng + mạch môn
  { const y0 = st === 2 ? 3622 : 3600, y1 = 3905, ym = (y0 + y1) / 2, h = 420; K.contact(st, 1720, 2372, y0, y1, 0.5, 14);
    K.item('Bồn đá than 650 × ' + (y1 - y0) + ' × 420', () => { K.box(1742, 2352, y0 + 20, y1 - 10, T, T + 30, L.metalD); L.fluted('y', y0 + 12, -1, 1722, 2372, T + 30, T + h - 22, { p: 26, t: 0, dp: 9, mat: STONE }); K.box(1722, 2372, y0 + 12, y0 + 34, T + 30, T + h - 22, STONE); K.box(1722, 1744, y0 + 34, y1, T + 30, T + h - 22, STONE); K.box(2350, 2372, y0 + 34, y1, T + 30, T + h - 22, STONE); for (const q of [[1718, 2374, y0, y0 + 36], [1718, 1746, y0 + 36, y1], [2348, 2374, y0 + 36, y1]]) K.box(...q, T + h - 22, T + h, STONE); K.box(1744, 2350, y0 + 34, y1, T + h - 60, T + h - 40, SOIL, N); });
    for (const [x, hh] of st === 2 ? [[1990, 760], [2180, 900]] : [[2020, 860], [2200, 700]]) K.plant(x, ym, T + h - 44, { h: hh, r: 150, kind: 'spike', n: 20, hue: [0.26, 0.33], l: [0.09, 0.2] }); K.item('Mạch môn', () => { const o = []; for (const x of [1810, 1905, 2090, 2285]) grass(o, x, ym, T + h - 44, 230, 44, y0 - 120, 3912); K.inst(LEAFG, M.leaf, o); }); spike(r, 1950, y0 + 70, T + h - 44); }
}
// ==== T2: sofa thân ôm uống trà
{ const F = K.F(2), T = F + 11; cur = G[2]; LAYER = 'noithat';
  K.item('Thảm ngoài trời 900 × 1 560', () => L.rug(1470, 2360, 1840, 3400, T, { kind: 'line', base: '#a5988c', ink: '#6b6059', acc: '#74503a', t: 7, r: 3 })); K.contact(2, 1830, 2360, 2000, 3240, 0.4, 24);
  K.item('Sofa thân ôm ngoài trời 1 280 × 560', () => { L.sofa(2088, 2620, T + 7, Math.PI / 2, { w: 1280, d: 560, h: 700, mat: OUT, seat: OUT, n: 2 }); });
  K.item('Gối tựa', () => { L.at(2100, 2620, T + 7, Math.PI / 2, () => { L.pillow(-285, -95, 610, 380, 360, 120, COG, { rx: 0.36, ry: 0.08 }); L.pillow(300, -90, 590, 380, 310, 110, OUTD, { rx: 0.38, ry: -0.1 }); }); });
  const tx = 2080, ty = 3450; K.contact(2, tx - 130, tx + 130, ty - 130, ty + 130, 0.45, 14); K.item('Bàn trà đá Ø320 × 460', () => L.roundTable(tx, ty, T, { r: 160, h: 460, base: 'stem' }));
  const zt = T + 460; K.item('Bộ trà gốm than', () => { L.dish(tx, ty, zt, 128); const z = zt + 8; K.lathe(tx + 28, ty + 34, z, [[0, 0], [38, 0], [56, 22], [58, 44], [48, 66], [24, 76], [22, 82], [8, 86], [9, 96], [0, 100]], L.ceram); K.tube([[tx - 22, ty + 24, z + 36], [tx - 46, ty + 18, z + 54], [tx - 58, ty + 14, z + 76]], 6, L.ceram, { seg: 12 }); K.tube([[tx - 12, ty + 34, z + 74], [tx, ty + 34, z + 118], [tx + 58, ty + 34, z + 118], [tx + 70, ty + 34, z + 74]], 3.5, L.metal, { seg: 20 }); for (const [a, b] of [[-62, -44], [20, -76]]) K.lathe(tx + a, ty + b, z, [[0, 0], [20, 0], [29, 24], [31, 44], [27, 44], [22, 8], [0, 6]], L.ceramL, 22); });
  K.item('Đèn lồng alabaster sạc', () => lantern(1800, 3500, T)); K.contact(2, 1755, 1845, 3455, 3545, 0.4, 14); K.rec('bc2', 'table', { x: 1800, y: 3500, txt: 'Đèn lồng alabaster sạc 2 W, 2 700 K, IP54' }); K.glow('z', T + 9, 1, 1480, 2120, 3180, 3820, { type: 'pool', k: 0.4, st: 2 });
  K.item('Giá phơi xếp gọn 420 (gập 60)', () => { const y = 344, z = F + 1380; K.round(2318, 2380, y - 210, y + 210, z, z + 70, 8, L.metalD); K.box(2315, 2318, y - 200, y + 200, z + 30, z + 35, L.metal, N); for (const s of [-140, -47, 47, 140]) K.cyl(2310, y + s, z + 6, z + 22, 6, L.metal, { seg: 12 }); }); }
// ==== T3: hai ghế thùng + bàn đá
{ const F = K.F(3), T = F + 11, cx = 2062, ty = 2600; cur = G[3]; LAYER = 'noithat';
  K.item('Thảm ngoài trời 880 × 1 900', () => L.rug(1480, 2360, 1640, 3540, T, { kind: 'line', base: '#a5988c', ink: '#6b6059', acc: '#74503a', t: 7, r: 3 }));
  for (const [y, rot, s] of [[1990, Math.PI - 0.22, 1], [3215, -0.22 + 0.44, -1]]) { K.contact(3, cx - 230, cx + 230, y - 230, y + 230, 0.4, 24); K.item('Ghế thùng ngoài trời Ø600', () => { L.tubChair(cx, y, T + 7, rot, { w: 560, h: 700, mat: OUTD, ch: 92 }); L.at(cx, y, T + 7, rot, () => L.pillow(0, 100, 565, 320, 240, 90, COG, { rx: 0.22 })); }); }
  K.contact(3, cx - 170, cx + 170, ty - 170, ty + 170, 0.45, 24); K.item('Bàn đá sẫm Ø460 × 560', () => L.roundTable(cx, ty, T + 7, { r: 230, h: 560, m: STONE }));
  const z = T + 567; K.item('Cốc, sách', () => { L.books(cx - 60, ty - 60, z, { w: 190, d: 130, n: 2, rot: 0.4 }); for (const [a, b] of [[-90, 110], [90, -120]]) { K.lathe(cx + a, ty + b, z, [[0, 0], [46, 0], [58, 8], [56, 11], [0, 5]], L.ceramL); K.lathe(cx + a, ty + b, z + 5, [[0, 0], [22, 0], [32, 26], [33, 54], [29, 54], [24, 8], [0, 6]], L.ceram, 22); } });
  K.item('Đèn lồng alabaster sạc', () => lantern(cx + 95, ty + 70, z)); K.rec('bc3', 'table', { x: cx + 95, y: ty + 70, txt: 'Đèn lồng alabaster sạc 2 W, 2 700 K, IP54' }); K.glow('z', z + 2, 1, cx - 230, cx + 230, ty - 230, ty + 230, { type: 'pool', k: 0.3, st: 3 }); }
cur = G[2]; K.light(1720, 3250, K.F(2) + 950, { i: 1.1, d: 3.6 }); K.light(1720, 850, K.F(2) + 1200, { i: 0.9, d: 3.4 }); cur = G[3]; K.light(1720, 3150, K.F(3) + 1050, { i: 1.1, d: 3.6 }); K.light(1720, 900, K.F(3) + 1200, { i: 0.9, d: 3.4 });
xong.forEach(f => f());
K.view(2, 'Ban công T2 · góc trà', 1330, 700, [2120, 2900, 620]); K.view(3, 'Ban công T3 · đôi ghế', 1360, 760, [2100, 2900, 650]); K.view(2, 'Đa búp, cánh đá sọc', 1420, 2700, [2250, 250, 1050]);
K.spec({ title: 'Hồ sơ · Ban công tầng 2 + 3', style: 'Hai hiên khách sạn nhỏ: cánh cửa ốp đá sọc than, đèn alabaster, ghế thân ôm trên sàn đá viền sẫm. T2 uống trà, T3 ngồi đôi giữa giờ làm.',
  palette: [['Đá xám ấm', '#9a8f84', 'sàn 600 × 600'], ['Than nâu', '#4a423c', 'viền sàn, len'], ['Đá sọc than', '#5c544d', 'hai cánh bên cửa'], ['Vữa khói', '#bdb1a4', 'tường trên cửa'], ['Taupe', '#8b7f74', 'vải sofa T2'], ['Cognac', '#74503a', 'gối'], ['Đồng champagne', '#b89d74', 'đèn, chỉ sàn']],
  rows: [['Sàn', 'Porcelain 600 × 600 nhám R11 trong khung viền than 100, chỉ inox champagne 6. Dốc 1,5 % ra lan can; mặt sàn sát cửa thấp hơn trong nhà ≥ 20.'], ['Thoát nước', 'Rãnh khe hẹp 70 sát chân lan can, nắp nhấc được, ≥ 2 phễu và một lỗ tràn. Chống thấm 2 lớp, lên chân tường 300; ngâm thử 24 h.'], ['Tường quanh cửa', 'Hai cánh: đá sọc đúc sẵn bước 44, dày ≈ 15, neo keo ngoài trời. Trên cửa: vữa khoáng #bdb1a4 kỵ nước. Lan can, tường bên, trần giữ theo mặt tiền.'], ['Cửa', 'Giữ cửa lùa; nẹp nhôm đồng hun 55. Cánh phía trục A là lối ra, không đặt đồ chắn. Chốt trẻ em cao ≥ 1 500.'], ['T2 · chỗ ngồi', 'Sofa thân ôm 1 280 × 560 × 700 khung nhôm, mút thoát nước; bàn đá Ø320 × 460. Lối đi trước ghế ≈ 700.'], ['T3 · chỗ ngồi', '2 ghế thùng Ø600 chia múi, bàn đá sẫm Ø460 × 560. Lối đi ≈ 640.'], ['Vải ngoài trời', 'Acrylic nhuộm sợi taupe, than, cognac; vỏ tháo giặt. Cất gối khi mưa lớn.'], ['Cây', 'Đa búp (T2), bàng Singapore (T3), lưỡi hổ, mạch môn: lá sẫm, ít rụng, chịu nắng chiều.'], ['Chậu, tưới', 'Chậu sọc Ø390 × 460, Ø236 × 260, bồn 650 × 283 – 305 × 420 bằng xi măng sợi màu than. Đất nhẹ; tưới nhỏ giọt hẹn giờ, chờ một điểm nước mỗi ban công.'], ['Đèn', 'Mỗi tầng: 2 downlight 7 W IP44, 2 đèn tường 6 W IP65 cao 1 900, 2 đèn cắm rọi cây 3 W IP67, 1 đèn lồng sạc.'], ['Phơi gấp T2', 'Giá xếp 420, gập 60, cao 1 400: chỉ cho khăn, đồ nhỏ.'], ['Bảo trì · chi phí', 'Vệ sinh rãnh mỗi tháng, lau đá sọc mỗi quý. Mức chi phí: trung bình – cao (ước tính).']],
  note: '<b>An toàn trẻ nhỏ:</b> mọi chậu, bồn, đồ ngồi cách mặt trong lan can ≥ 600. Ghế, bàn vẫn có thể bị kéo ra để trèo: neo sofa và bàn, cất ghế T3 khi không dùng, khoá cửa.', replaces: [] });

goi();
},
// ================================================================ 12
'12': () => { const goi = pack();
cur = G[3]; LAYER = 'tum4';
const F = K.F(4), Z = F + 10, M = K.M, R = K.R;               // Z = mặt lát hoàn thiện
const N0 = { cast: false };
// ---------------- dọn bản phác cũ (tường lan can nằm trong wallMesh nên không bị gỡ)
let nw = 0; for (const [a, b] of [[1112, 7930], [11160, 13808]]) {
  nw += K.wipe(4, a, b, 90, 3930, ['noithat']); nw += K.wipe(4, a, b, 90, 3930, ['bancong'], -50, 700); nw += K.wipe(4, a, b, 90, 3930, ['dien']);
  nw += K.relight('st', 4, a, b, 90, 3930, -50, 3400);
}
RC.st.ip = 0; RC.st.hv = 0;
const L = STY.lib, xong = L.batch(G[3]);
const STONE = K.std({ color: '#3b3633', roughness: 0.78, side: THREE.DoubleSide }), mPlant = STONE, mSoil = K.std({ color: '#2f2520', roughness: 1 }), two = (h, s) => Object.assign(K.fabric(h, s).clone(), { side: THREE.DoubleSide }), OUT = two('#8b7f74', 18), OUTD = two('#5a504a', 18), COG = two('#74503a', 14), IV = two('#d3c8bb', 14);
const PAVE = K.tile({ w: 600, h: 600, joint: 3, base: '#9a8f84', grout: '#7a7067', nx: 2, ny: 3, vary: 0.015, rough: 0.8 }), BAND = K.mineral('#4a423c'), RIB = K.mineral('#5c544d');
const PEB = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#28231f'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 3000; i++) { const l = R(16, 40), r = R(5, 12), x = R(0, 512), y = R(0, 512); for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { if (x + dx < -14 || x + dx > 526 || y + dy < -14 || y + dy > 526) continue; g.fillStyle = `hsl(28,9%,${l}%)`; g.beginPath(); g.ellipse(x + dx, y + dy, r, r * 0.7, l, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,220,.07)'; g.beginPath(); g.ellipse(x + dx - r * 0.2, y + dy - r * 0.2, r * 0.5, r * 0.3, l, 0, 7); g.fill(); } } const t = K.tx(c, 900); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.75 }); })();   // sỏi suối đen
const leafG = (() => { const g = new THREE.BufferGeometry(), P = [[0, 0, 0], [-0.36, 0.22, 0.09], [-0.44, 0.52, 0.12], [0, 1, -0.04], [0.44, 0.52, 0.12], [0.36, 0.22, 0.09], [0, 0.5, 0]], v = []; for (let i = 0; i < 6; i++) v.push(...P[6], ...P[(i + 1) % 6], ...P[i]); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(36), 2)); g.computeVertexNormals(); return g; })();
const up = new THREE.Vector3(0, 1, 0), qd = (a, t) => new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t))).multiply(new THREE.Quaternion().setFromAxisAngle(up, R(0, 6.28)));
const G1 = [0.20, 0.27], col = (h = G1, l = [0.2, 0.4], s = [0.24, 0.42]) => K.hsl(R(...h), R(...s), R(...l));
const tuft = (o, x, y, z, h, n, { w = 11, spread = 0.55, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), L = h * R(0.6, 1); o.push({ p: [x + R(-30, 30), y + R(-30, 30), z], s: [w * R(0.7, 1.3), L, L * 0.4], q: qd(a, R(0.04, spread)), c: col(hue, l, s) }); } };
const bush = (o, x, y, z, r, h, n, { len = 70, asp = 0.5, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), e = Math.acos(R(-0.2, 1)), k = R(0.55, 1), L = len * R(0.7, 1.25); o.push({ p: [x + Math.cos(a) * Math.sin(e) * r * k, y + Math.sin(a) * Math.sin(e) * r * k, z + h * 0.45 + Math.cos(e) * h * 0.55 * k], s: [L * asp, L, L * 0.6], q: qd(a, Math.min(2, e + R(-0.4, 0.7))), c: col(hue, l, s) }); } };
const DK = { l: [0.1, 0.23], s: [0.18, 0.32], hue: [0.25, 0.32] }, AUB = { l: [0.13, 0.24], s: [0.16, 0.28], hue: [0.93, 0.98] };
// ================= SÀN, TƯỜNG
K.on('san', () => { K.item('Sàn sân thượng đá 600 × 600', () => { K.box(2900, 5400, 100, 3920, F, Z, PAVE, N0); K.box(5400, 6400, 100, 2920, F, Z, PAVE, N0); K.box(6400, 7919, 100, 3920, F, Z, PAVE, N0); K.box(11170, 13808, 100, 3920, F, Z, PAVE, N0); K.box(1112, 2900, 100, 3920, F, Z - 4, PEB, N0); });
  K.item('Viền than, chỉ champagne', () => { K.box(2900, 3000, 660, 2800, F, Z + 1, BAND, N0); K.box(3000, 3006, 660, 2800, F, Z + 1.6, L.metal, N0); K.box(6440, 6500, 100, 3920, F, Z + 1, BAND, N0); K.box(6500, 6506, 100, 3920, F, Z + 1.6, L.metal, N0); }); });
K.item('Đĩa đá bước chân Ø860', () => { for (const [x, y, r] of [[1560, 1300, 430], [2120, 2040, 430], [2560, 1230, 300]]) { K.cyl(x, y, Z - 6, Z + 1, r, PAVE, { seg: 56 }); K.cyl(x, y, Z - 6, Z, r + 7, L.metal, { seg: 56 }); } });
const RUN = [[1112, 6300], [6500, 7919], [11170, 13808]];
for (const [a, b] of RUN) { K.skin(4, 'y', 100, 1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 100, 1, a, b, 10, 100, BAND, [], 10); }
K.on('tuongngan', () => K.item('Sơn ngoài trời, len than', () => { for (const [a, b] of RUN) { K.skin(4, 'y', 3920, -1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 3920, -1, a, b, 10, 100, BAND, [], 10); }
  K.skin(4, 'x', 7919, -1, 0, 1225, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 7919, -1, 1225, 3820, 100, 3258, M.p1); K.skin(4, 'x', 7919, -1, 200, 1225, 3030, 3258, M.p1); K.skin(4, 'x', 7919, -1, 3820, 4020, 100, 3030, M.p1); K.skin(4, 'x', 7919, -1, 1225, 3910, 10, 100, BAND, [], 10);
  K.skin(4, 'x', 11170, 1, 0, 4020, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 11170, 1, 1225, 3910, 10, 100, BAND, [], 10); K.skin(4, 'y', 3820, -1, 6300, 6500, 10, 3030, M.p1); }));
K.skin(4, 'y', 200, 1, 6300, 6500, 10, 3030, M.p1); K.on('tran', () => K.box(6500, 7918, 200, 3820, 13826, 13829, M.p2, N0));
K.item('Nẹp cửa tum đồng hun', () => { for (const [x, d] of [[7919, -1], [11170, 1]]) { L.W('x', x, d, 225, 275, 0, 16, F + 10, F + 2230, L.metalD); L.W('x', x, d, 1175, 1225, 0, 16, F + 10, F + 2230, L.metalD); L.W('x', x, d, 275, 1175, 0, 16, F + 2180, F + 2230, L.metalD); } });
// mảng tối: vách đá sẫm ghép vân sau sofa, hai khe sáng
K.item('Vách đá sẫm ghép vân 1 720 × 3 240', () => { L.bookMatch('x', 7915, -1, 1390, 3110, F + 10, F + 3255, { n: 2, t0: 0, t1: 26 }); for (const a of [1366, 3110]) L.slot('x', 7915, -1, a, a + 24, 5, 0, F + 10, F + 3255); for (const a of [1360, 3134]) L.line('x', 7915, -1, a, a + 6, 0, 28, F + 10, F + 3255); });
// ================= LAN CHẮN: lá đồng hun 60 × 12 xoay 35°, khe thông thuỷ ≤ 85, không thanh ngang phía trong
{ const fins = [], rail = [], q = new THREE.Quaternion().setFromAxisAngle(up, 0.61), Sg = (x0, x1, side, z0, z1) => { const n = Math.ceil((x1 - x0) / 130), y = side ? 3889 : 131; for (let i = 0; i <= n; i++) fins.push({ p: [x0 + 28 + (x1 - x0 - 56) * i / n, y, F + (z0 + z1) / 2], s: [60, z1 - z0, 12], q }); for (const z of [1210, z1 - 50]) rail.push({ p: [(x0 + x1) / 2, side ? 3914 : 106, F + z], s: [x1 - x0, 40, 8] }); };
  Sg(1180, 6280, 1, 180, 1800); Sg(1180, 3630, 0, 180, 1800); Sg(3660, 6280, 0, 180, 2100); Sg(6520, 7880, 0, 180, 2100); Sg(6520, 7880, 1, 180, 3000); Sg(11680, 13780, 0, 180, 2100); Sg(11200, 13780, 1, 180, 2100); K.item('Lá đồng hun chắn an toàn 1 800 / 2 100', () => { K.inst(K.UNIT, L.metalD, fins); K.inst(K.UNIT, L.black, rail); }); }
// ================= GIÀN THÉP ĐEN + LÁ CHỚP XOAY
K.item('Giàn thép đen 3 180 × 3 780', () => { for (const x of [3000, 5270]) for (const y of [152, 3784]) { K.box(x - 40, x + 40, y, y + 80, Z + 12, F + 2440, L.black); K.box(x - 75, x + 75, y - 4, y + 104, Z, Z + 12, L.black); K.box(x - 42, x + 42, y - 2, y + 82, F + 2400, F + 2406, L.metal, N0); } for (const y of [152, 3784]) K.box(2860, 6040, y, y + 80, F + 2440, F + 2620, L.black); for (const x of [2860, 5980]) K.box(x, x + 60, 232, 3784, F + 2440, F + 2620, L.black); K.box(2920, 5980, 232, 236, F + 2440, F + 2452, L.metal, N0); K.box(2920, 5980, 3780, 3784, F + 2440, F + 2452, L.metal, N0);
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.62), it = []; for (let i = 0; i < 17; i++) it.push({ p: [3010 + i * 180, 2008, F + 2540], s: [168, 9, 3540], q }); K.inst(K.UNIT, L.metalD, it); });
K.on('den', () => K.item('LED viền giàn', () => { K.box(2930, 5970, 238, 246, F + 2456, F + 2466, M.led, N0); K.box(2930, 5970, 3770, 3778, F + 2456, F + 2466, M.led, N0); }));
// ================= BỒN CÂY: xi măng sợi than mặt sọc, cây lá sẫm
const trough = (x0, x1, y0, y1, h, zs = 50) => { const t = 28; K.box(x0 + 50, x1 - 50, y0 + 50, y1 - 50, Z, Z + 50, L.metalD);
  K.box(x0, x1, y0, y0 + t, Z + 50, F + h, mPlant); K.box(x0, x1, y1 - t, y1, Z + 50, F + h, mPlant); K.box(x0, x0 + t, y0 + t, y1 - t, Z + 50, F + h, mPlant); K.box(x1 - t, x1, y0 + t, y1 - t, Z + 50, F + h, mPlant); K.box(x0 + t, x1 - t, y0 + t, y1 - t, F + h - 70, F + h - zs, mSoil, N0); };
K.item('3 bồn cây than mặt sọc', () => { trough(1720, 4120, 240, 635, 450); trough(1720, 2880, 2820, 3775, 500); trough(2890, 5365, 3310, 3775, 450); L.fluted('y', 635, 1, 1720, 4120, Z + 50, F + 425, { p: 40, dp: 11, mat: STONE }); L.fluted('y', 2820, -1, 1720, 2880, Z + 50, F + 475, { p: 40, dp: 11, mat: STONE }); L.fluted('y', 3310, -1, 2890, 5365, Z + 50, F + 425, { p: 40, dp: 11, mat: STONE }); L.fluted('x', 2880, 1, 2820, 3300, Z + 50, F + 475, { p: 40, dp: 11, mat: STONE }); L.fluted('x', 1720, -1, 2820, 3775, Z + 50, F + 475, { p: 40, dp: 5, mat: STONE }); });
// cây nguyệt quế: thân chụm 3 nhánh, tán xốp
K.item('Cây nguyệt quế cao ≈ 2 600', () => { const bk = K.std({ color: '#4a3a30', roughness: 0.95 }), o = [], x = 2260, y = 3330, z = F + 440, tips = [];
  for (const [a, dx, dy, h, r] of [[0, -230, -120, 1450, 24], [1, 210, -190, 1600, 27], [2, 40, 190, 1750, 25]]) { const e = [x + dx, y + dy, z + h]; K.tube([[x + dx * 0.1, y + dy * 0.1, z], [x + dx * 0.25, y + dy * 0.35, z + h * 0.35], [x + dx * 0.8, y + dy * 0.6, z + h * 0.72], e], r, bk, { seg: 14 });
    for (let k = 0; k < 5; k++) { const an = a * 2.1 + k * 1.257, rr = R(150, 330), t = [e[0] + Math.cos(an) * rr, e[1] + Math.sin(an) * rr, e[2] + R(-60, 330)]; K.tube([[x + dx * 0.85, y + dy * 0.75, z + h * 0.78], [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2, e[2] + 20], t], 8, bk, { seg: 6 }); tips.push(t); } }
  for (const t of tips) bush(o, t[0], t[1], t[2] - 110, R(170, 230), 270, 62, { len: 88, ...DK });
  K.inst(leafG, M.leaf, o); });
// trúc quân tử: thân mảnh đứng, tán hẹp che nắng hai tường bên
K.item('Trúc quân tử cao ≈ 2 100', () => { const o = [], cu = [], low = new THREE.CylinderGeometry(0.5, 0.5, 1, 6), row = (x0, x1, y, n, z0, hm) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + R(0.2, 0.8)) / n, yy = y + R(-55, 55), h = hm * R(0.8, 1), a = R(0, 6.28), t = R(0, 0.05); cu.push({ p: [x, yy, z0 + h / 2], s: [13, h, 13], q: qd(a, t), c: K.hsl(R(0.17, 0.24), 0.22, R(0.2, 0.32)) }); for (let k = 0; k < 34; k++) { const v = 0.28 + 0.74 * k / 34, b = R(0, 6.28), rr = R(20, 150) * (1.1 - v * 0.45); o.push({ p: [x + Math.cos(b) * rr, yy + Math.sin(b) * rr * 0.75, z0 + h * v], s: [15, R(90, 150), 60], q: qd(b, R(1, 2.1)), c: col([0.23, 0.3], [0.13, 0.3], [0.22, 0.38]) }); } } };
  row(1800, 4040, 390, 15, F + 385, 1700); row(2980, 5300, 3640, 17, F + 385, 1700); K.inst(low, K.std({ color: '#ffffff', roughness: 0.6 }), cu); K.inst(leafG, M.leaf, o); });
K.item('Mạch môn, tía tô cảnh', () => { const o = []; for (let i = 0; i < 16; i++) { const x = 1790 + i * 150; tuft(o, x, 555, F + 385, 270, 26, { w: 12, spread: 1, ...DK }); } for (let i = 0; i < 16; i++) { const x = 2960 + i * 155; i % 3 === 1 ? bush(o, x, 3400, F + 385, 85, 190, 46, { len: 62, asp: 0.62, ...AUB }) : tuft(o, x, 3395, F + 385, 270, 26, { w: 12, spread: 1, ...DK }); } for (let i = 0; i < 9; i++) { const x = 1800 + (i % 5) * 245, y = i < 5 ? 2905 : 3640; i % 2 ? tuft(o, x, y, F + 435, 300, 30, { w: 13, spread: 1, ...DK }) : bush(o, x, y, F + 435, 100, 210, 56, { len: 66, asp: 0.62, ...AUB }); } K.inst(leafG, M.leaf, o); });
// ================= GÓC ĂN
K.item('Băng da ngoài trời 1 800 × 400', () => { for (const x of [3130, 4610]) { K.box(x - 8, x + 8, 2900, 3220, Z, F + 330, L.metal); K.box(x - 60, x + 60, 2900, 3220, Z, Z + 10, L.metal); } K.ext('z', L.pill(1780, 380, 60, 3870, 3060), F + 330, F + 350, L.black); for (let i = 0; i < 3; i++) K.round(2972 + i * 600, 3568 + i * 600, 2862, 3258, F + 350, F + 470, 46, COG); });
K.item('Bàn đá sẫm bo tròn 1 500 × 760', () => { K.ext('z', L.pill(1500, 760, 380, 3870, 2470), F + 716, F + 740, L.marble); K.ext('z', L.pill(1470, 730, 365, 3870, 2470), F + 706, F + 716, L.metal); for (const x of [3500, 4240]) { K.cyl(x, 2470, Z, Z + 20, 178, L.metal, { seg: 44 }); L.flutedCyl(x, 2470, Z + 20, F + 706, 165, STONE, { n: 26 }); } });
K.item('2 ghế lưng cong ngoài trời', () => { for (const [x, a] of [[3480, 0.12], [4260, -0.12]]) L.at(x, 1840, Z, Math.PI + a, () => { for (const [p, q] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.bar([p * 220, q * 210, 0], [p * 185, q * 180, 400], 20, 20, L.metalD); K.cyl(0, 0, 388, 402, 224, L.black, { seg: 32 }); K.lathe(0, -6, 402, [[0, 0], [226, 0], [248, 20], [246, 58], [212, 82], [0, 90]], OUTD, 32); L.sweep(L.arc(0, 0, 242, -0.25, Math.PI + 0.25, 28), 60, 402, u => 630 + 150 * Math.sin(Math.PI * u), OUTD, { r: 28 }); }); });
K.item('Đồ bày bàn', () => { const z = F + 740; L.dish(3870, 2470, z, 170); for (const [a, b] of [[-50, 20], [40, 40], [20, -50]]) K.lathe(3870 + a, 2470 + b, z + 8, [[0, 0], [22, 4], [33, 24], [28, 46], [10, 62], [0, 68]], K.std({ color: '#4b3038', roughness: 0.6 }), 18); for (const [x, y] of [[3480, 2260], [4260, 2260], [3480, 2690], [4260, 2690]]) { K.lathe(x, y, z, [[0, 0], [90, 0], [120, 10], [118, 14], [88, 5], [0, 5]], L.ceram); K.lathe(x + 150, y + (y < 2400 ? 60 : -60), z, [[0, 0], [28, 0], [32, 80], [29, 80], [25, 8], [0, 8]], L.ceramL, 20); } });
K.on('den', () => K.item('3 đèn thả alabaster IP65', () => { for (const [x, h, d] of [[3420, 220, 60], [3870, 320, 0], [4320, 220, 60]]) L.pendant(x, 2470, F + 1640 + d, F + 2520, { r: 40, h }); }));
// ================= QUẦY RỬA, NƯỚNG ĐIỆN
K.item('Quầy rửa, nướng điện 1 600 × 550', () => { const x0 = 4260, x1 = 5840, y0 = 240, y1 = 760; K.box(x0 + 40, x1 - 40, y0 + 20, y1 - 60, Z, F + 90, L.metalD); K.box(x0, x1, y0, y1 - 14, F + 90, F + 846, STONE); K.box(x0, x1, y0, y1 - 24, F + 846, F + 860, L.gap); for (let k = 0; k < 3; k++) L.fluted('y', y1 - 14, 1, x0 + 4 + k * 527, x0 + 524 + k * 527, F + 94, F + 842, { p: 26, t: 2, dp: 10, mat: L.eucaD }); K.box(x0, x1, y1 - 14, y1 + 2, F + 842, F + 847, L.metal, N0);
  const s0 = 5310, s1 = 5710, t0 = 330, t1 = 660, T = [F + 860, F + 900]; K.box(x0 - 20, s0, y0 - 5, y1 + 20, ...T, MAT.stone); K.box(s1, x1 + 20, y0 - 5, y1 + 20, ...T, MAT.stone); K.box(s0, s1, y0 - 5, t0, ...T, MAT.stone); K.box(s0, s1, t1, y1 + 20, ...T, MAT.stone);
  K.box(s0, s1, t0, t1, F + 868, F + 872, MAT.inox); K.cyl(5510, 495, F + 872, F + 875, 26, M.black, { seg: 16 }); K.tube([[5510, 285, F + 900], [5510, 285, F + 1150], [5510, 340, F + 1200], [5510, 430, F + 1190], [5510, 440, F + 1130]], 11, M.black, { seg: 20 }); K.box(5550, 5600, 279, 291, F + 940, F + 952, M.black);
  K.round(4440, 4980, 340, 680, F + 900, F + 955, 14, M.black); for (let i = 0; i < 13; i++) K.box(4470 + i * 38, 4482 + i * 38, 365, 655, F + 955, F + 963, MAT.steel);
  L.flutedCyl(5110, 420, F + 900, F + 1010, 66, STONE, { n: 20 }); K.cyl(5110, 420, F + 990, F + 1000, 58, mSoil); });
K.item('Húng, bạc hà', () => { const o = []; bush(o, 5110, 420, F + 995, 85, 150, 60, { len: 42, asp: 0.6, l: [0.18, 0.3] }); K.inst(leafG, M.leaf, o); });
// ================= GÓC TRÀ DƯỚI MÁI: đảo trần, đèn trống, sofa thân ôm trước vách đá
L.tray(4, 6620, 7800, 1080, 3420, { drop: 60, k: 0.28 }); K.on('den', () => K.item('Đèn trống alabaster Ø560', () => L.pendant(6880, 2250, F + 2460, 13770, { kind: 'drum', r: 280, h: 150 })));
K.item('Thảm ngoài trời 1 500 × 1 640', () => L.rug(5980, 7480, 1430, 2870, Z, { kind: 'arc', acc: '#74503a', t: 8 }));
K.item('Sofa thân ôm ngoài trời 1 720 × 820', () => { L.sofa(7465, 2250, Z, Math.PI / 2, { w: 1720, d: 820, h: 720, mat: OUT, seat: OUT, n: 2 }); L.at(7465, 2250, Z, Math.PI / 2, () => { L.pillow(-520, -30, 630, 430, 410, 140, COG, { rx: 0.36, ry: 0.1 }); L.pillow(-200, -40, 600, 400, 330, 120, OUTD, { rx: 0.4 }); L.pillow(520, -30, 620, 430, 400, 140, IV, { rx: 0.36, ry: -0.1 }); }); });
K.item('Đôi bàn trà đá Ø680, Ø400', () => { L.roundTable(6500, 2130, Z + 8, { r: 340, h: 340, m: STONE }); L.roundTable(6640, 2610, Z + 8, { r: 200, h: 430, base: 'stem', top: 'metal' }); }); K.item('Bộ trà, sách', () => { L.books(6440, 2050, Z + 348, { n: 2 }); L.vase(6600, 2210, Z + 348, { kind: 'bowl', k: 1, m: L.ceramL }); L.vase(6640, 2610, Z + 430, { kind: 'bottle', k: 0.7 }); });
K.item('Đôn sọc cognac Ø380', () => L.pouf(6180, 1600, Z + 8, { mat: COG })); K.item('Đôn sọc than Ø380', () => L.pouf(5890, 2330, Z, { mat: OUTD }));
K.on('den', () => K.item('Đèn đứng alabaster IP65', () => L.floorLamp(7730, 3330, Z, { h: 1540 })));
K.item('Đa búp lá sẫm', () => L.plant(7320, 3560, Z, { h: 1500, r: 300, n: 60, pr: 180, ph: 440, m: STONE })); K.item('Lưỡi hổ cạnh cột', () => { L.flutedCyl(6400, 400, Z, Z + 400, 140, STONE, { n: 24, r2: 155 }); K.cyl(6400, 400, Z + 370, Z + 385, 140, mSoil); }); K.plant(6400, 400, Z + 380, { h: 720, r: 170, kind: 'spike', n: 24, hue: [0.26, 0.33], l: [0.1, 0.22] });
// ================= GIẾNG TRỜI: giữ gờ, khe thoáng, kính dán, rào 1 650
{ const [a0, a1, b0, b1] = SHAFT, w = 100, X = [a0 - w, a1 + w], Y = [b0 - w, 3916], B = F - 20, KH = F + 260, VH = F + 430;
  const mesh = new THREE.MeshStandardMaterial({ color: '#6d5f50', emissive: '#ffb866', emissiveIntensity: 0.75, transparent: true, opacity: 0.6, side: THREE.DoubleSide, roughness: 0.9, depthWrite: false });
  const lam = K.phy({ color: '#cfe0dc', roughness: 0.05, transparent: true, opacity: 0.26, depthWrite: false });
  K.item('Cửa lấy sáng giếng trời 1 000 × 1 000', () => {
    K.box(X[0], a0, Y[0], Y[1], B, KH, mPlant); K.box(a1, X[1], Y[0], 3818, B, KH, mPlant); K.box(a0, a1, Y[0], b0, B, KH, mPlant); K.box(a0, a1, b1, Y[1], B, KH, mPlant);
    // tôn úp mép gờ (flashing), nhỏ giọt ra ngoài
    K.box(X[0] - 6, X[1] + 2, Y[0] - 6, Y[0], KH - 60, KH + 4, L.black); K.box(X[0] - 6, X[0], Y[0], Y[1], KH - 60, KH + 4, L.black); K.box(X[0], a0 + 6, Y[0], Y[1], KH, KH + 4, L.black); K.box(a1 - 6, X[1] - 4, Y[0], 3818, KH, KH + 4, L.black); K.box(a0, a1, Y[0], b0 + 6, KH, KH + 4, L.black); K.box(a0, a1, b1 - 6, Y[1], KH, KH + 4, L.black);
    // khung thép + khe thoáng có lưới côn trùng, lá chớp nghiêng
    const x0 = a0 - 60, x1 = a1 + 60, y0 = b0 - 60, y1 = b1 + 60; for (const x of [x0, x1 - 40]) for (const y of [y0, y1 - 40]) K.box(x, x + 40, y, y + 40, KH, VH + (y - y0) * 0.05, L.black);
    for (const y of [y0 + 18, y1 - 20]) K.box(x0 + 40, x1 - 40, y, y + 2, KH, VH, mesh, N0); for (const x of [x0 + 18, x1 - 20]) K.box(x, x + 2, y0 + 40, y1 - 40, KH, VH, mesh, N0);
    for (let i = 0; i < 3; i++) { const z = KH + 34 + i * 48; for (const y of [y0 - 4, y1 - 26]) K.box(x0 + 40, x1 - 40, y, y + 30, z, z + 5, L.black); for (const x of [x0 - 4, x1 - 26]) K.box(x, x + 30, y0 + 40, y1 - 40, z, z + 5, L.black); }
    // khung mái dốc 5 % về phía sân, kính dán an toàn
    const sl = (p, q, u, v, t0, t1, m) => K.ext('x', [[p, VH + (p - y0) * 0.05 + t0], [q, VH + (q - y0) * 0.05 + t0], [q, VH + (q - y0) * 0.05 + t1], [p, VH + (p - y0) * 0.05 + t1]], u, v, m);
    for (const x of [x0 - 10, a0 + 380, x1 - 40]) sl(y0 - 10, y1 + 10, x, x + (x === a0 + 380 ? 40 : 50), 0, 45, L.black); sl(y0 - 10, y0 + 40, x0 + 40, x1 - 40, 0, 45, L.black); sl(y1 - 40, y1 + 10, x0 + 40, x1 - 40, 0, 45, L.black);
    sl(y0 - 40, y1 + 20, x0 - 25, x1 + 25, 45, 66, lam);
    K.box(X[0], X[1], Y[0] - 5, Y[0] - 1, KH - 72, KH - 62, M.led, N0); K.box(X[1] + 1, X[1] + 5, Y[0], 3815, KH - 72, KH - 62, M.led, N0);
    for (const [p, q, u, v] of [[a0 + 2, a1 - 2, b0 + 2, b0 + 10], [a0 + 2, a1 - 2, b1 - 10, b1 - 2], [a0 + 2, a0 + 10, b0 + 10, b1 - 10], [a1 - 10, a1 - 2, b0 + 10, b1 - 10]]) K.box(p, q, u, v, KH - 26, KH - 14, M.led, N0);
    { const z0 = Z + 40, z1 = F + 1650, gx0 = X[0] - 34, gx1 = X[1] + 8, gy = Y[0] - 36, P = (x, y) => K.box(x, x + 26, y, y + 26, z0, z1, L.metalD);
    const nx = 9, ny = 9; for (let i = 0; i <= nx; i++) P(gx0 + (gx1 - gx0) * i / nx, gy); for (let i = 1; i <= ny; i++) { P(gx0, gy + 985 * i / ny); if (i < ny) P(gx1, gy + 900 * i / (ny - 1)); }
    for (const [u, v] of [[z0 + 20, z0 + 50], [z1 - 60, z1 - 20]]) { K.box(gx0 + 26, gx1, gy + 26, gy + 32, u, v, L.black); K.box(gx0 + 26, gx0 + 32, gy + 32, 3900, u, v, L.black); K.box(gx1 - 6, gx1, gy + 32, 3815, u, v, L.black); }
    for (const [x, y] of [[gx0, gy], [gx1, gy], [gx0, 3860], [gx1, 3780]]) K.box(x - 12, x + 38, y - 12, y + 38, Z, z0, L.black); K.box(gx1 + 26, gx1 + 40, 3330, 3370, F + 1000, F + 1110, L.black); } });   // khoá cửa bảo trì
}
// ================= SÂN SAU
K.item('Bồn rau than mặt sọc 900 × 500 × 600', () => { trough(12300, 13200, 240, 740, 600); L.fluted('y', 740, 1, 12300, 13200, Z + 50, F + 575, { p: 40, dp: 11, mat: STONE }); });
K.item('Rau, gia vị', () => { const o = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = 12390 + i * 145, y = 330 + j * 160; if (j === 2) bush(o, x, y, F + 540, 62, 100, 26, { len: 90, asp: 0.75, ...(i % 2 ? AUB : { l: [0.22, 0.36] }) }); else if (j === 1) bush(o, x, y, F + 540, 65, 190, 30, { len: 60, asp: 0.6, ...DK }); else tuft(o, x, y, F + 545, 330, 16, { w: 9, spread: 0.3, l: [0.18, 0.32] }); } K.inst(leafG, M.leaf, o); });
{ const mOlive = L.metalD;
K.item('Lam che 4 dàn nóng', () => { const x0 = 11300, x1 = 13200, y0 = 3240, z1 = F + 1720; for (const x of [x0, x1 - 40]) for (const y of [y0 + 30, 3820]) K.box(x, x + 40, y, y + 40, Z, z1 - 40, L.black); for (const z of [F + 110, z1 - 80]) { K.box(x0, x1, y0 + 30, y0 + 70, z, z + 40, L.black); }
  const n = 24; for (let i = 0; i <= n; i++) { const x = x0 + 12 + (x1 - x0 - 24) * i / n; K.box(x - 12, x + 12, y0 - 15, y0 + 28, F + 90, z1 - 40, mOlive); } for (let i = 0; i < 7; i++) for (const x of [x0 - 12, x1]) K.box(x, x + 12, y0 + 75 + i * 80, y0 + 110 + i * 80, F + 90, z1 - 40, mOlive); for (let i = 0; i < 7; i++) K.box(x0 - 12, x1 + 12, y0 + i * 95, y0 + 40 + i * 95, z1 - 40, z1 - 15, mOlive);
  const w = K.std({ color: '#b5a99d', roughness: 0.6 }), mRing = K.std({ color: '#5a5953', roughness: 0.6 }); for (const z of [F + 130, F + 890]) { for (const y of [3490, 3750]) K.box(11345, 13155, y, y + 40, z - 40, z, L.black); for (const x of [11390, 12320]) { K.round(x, x + 800, 3480, 3790, z, z + 640, 12, w); const c = K.cyl(x + 300, 3478, 0, 8, 235, L.black, { seg: 36 }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x + 300, 3477, z + 320])); for (const q of [90, 160, 225]) { const t = add(new THREE.TorusGeometry(q * S, 4 * S, 4, 18), mRing); t.position.copy(V3([x + 300, 3471, z + 320])); } } } });
}
const cloth = (x0, x1, y, drop, mat) => { const g = new THREE.PlaneGeometry((x1 - x0) * S, drop * S, 24, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / S, v = 0.5 - p.getY(i) / S / drop; p.setZ(i, (Math.sin(u / 38) * 14 + Math.sin(u / 95) * 12) * v * S); } g.computeVertexNormals(); const m = add(g, mat); m.position.copy(V3([(x0 + x1) / 2, y, F + 1935 - drop / 2])); K.uv(m); };
K.item('Dây phơi inox 3 sợi × 1 950', () => { K.box(11174, 11190, 2080, 2620, F + 1925, F + 1965, L.metalD); K.box(13120, 13160, 2330, 2370, Z, F + 1930, L.black); K.box(13120, 13160, 2080, 2620, F + 1930, F + 1970, L.metalD); K.cyl(13140, 2350, Z, Z + 12, 85, L.metalD); for (const y of [2110, 2350, 2590]) K.bar([11190, y, F + 1945], [13120, y, F + 1945], 5, 5, MAT.inox); });
K.item('Khăn phơi', () => { cloth(11420, 11860, 2110, 620, IV); cloth(11920, 12220, 2110, 430, OUT); cloth(12280, 12560, 2110, 380, COG); });
K.item('Chậu trụ sọc than Ø420, vòi champagne', () => { K.cyl(11400, 1670, Z, Z + 26, 165, L.metalD, { seg: 44 }); L.flutedCyl(11400, 1670, Z + 26, F + 700, 175, STONE, { n: 30, r2: 200 }); K.lathe(11400, 1670, F + 696, [[196, 0], [212, 10], [212, 100], [196, 104], [186, 96], [170, 30], [0, 22]], STONE, 48); K.cyl(11400, 1670, F + 718, F + 723, 26, L.metal); K.box(11174, 11184, 1636, 1704, F + 976, F + 1090, L.metal); K.tube([[11176, 1670, F + 1010], [11330, 1670, F + 1010], [11362, 1670, F + 1002], [11370, 1670, F + 970]], 12, L.metal, { seg: 18 }); K.bar([11200, 1670, F + 1020], [11200, 1670, F + 1070], 9, 9, L.metal); });
// ================= ĐÈN
K.E.dl('st', 4, 7250, 640, 'surf'); cur = G[3];
K.on('den', () => { K.item('Đèn tường alabaster IP65', () => { for (const y of [1255, 3530]) L.sconce('x', 7915, -1, y, F + 2000, { h: 520 }); L.sconce('x', 11174, 1, 1330, F + 2000, { h: 520 }); });
  K.item('Trụ đèn alabaster, rọi cây IP67', () => { for (const [x, y] of [[1790, 590], [3350, 590], [1790, 2870], [4900, 3350]]) { K.cyl(x, y, F + 440, F + 470, 34, L.metalD); K.cyl(x, y, F + 470, F + 730, 30, L.alab, { cast: false }); K.cyl(x, y, F + 730, F + 742, 34, L.metal); } for (const [x, y] of [[2050, 3080], [2560, 3080]]) { K.cyl(x, y, F + 445, F + 520, 30, L.black, { seg: 16 }); K.cyl(x, y, F + 520, F + 523, 24, M.lamp, { seg: 16, cast: false }); } });
  K.item('LED hắt chân bồn, băng, quầy', () => { K.box(2940, 5315, 3352, 3358, Z + 38, Z + 46, M.led, N0); K.box(1770, 4070, 587, 593, Z + 38, Z + 46, M.led, N0); K.box(4300, 5800, 702, 708, F + 76, F + 86, M.led, N0); }); });
K.rec('st', 'pendant', { x: 3870, y: 2470, txt: '3 đèn thả alabaster 4 W IP65, đáy cao 1 640 – 1 700' }); K.rec('st', 'pendant', { x: 6880, y: 2250, txt: 'Đèn trống alabaster Ø560, 18 W IP54' }); K.rec('st', 'floor', { x: 7730, y: 3330, txt: 'Đèn đứng alabaster IP65, 8 W' }); K.rec('st', 'strip', { x: 4400, y: 240, txt: 'LED viền giàn 2 × 3 m, IP67 24 V' }); K.rec('st', 'strip', { x: 7000, y: 1080, txt: 'khe đảo trần 6 m, IP54' }); K.rec('st', 'strip', { x: 7900, y: 2250, txt: '2 khe sáng cạnh vách đá, 6,4 m' });
for (const y of [1255, 3530]) K.rec('st', 'wall', { x: 7915, y, txt: 'Đèn tường alabaster 6 W IP65' }); K.rec('st', 'wall', { x: 11174, y: 1330, txt: 'Đèn tường alabaster 6 W IP65' }); for (const [x, y] of [[1790, 590], [3350, 590], [1790, 2870], [4900, 3350]]) K.rec('st', 'floor', { x, y, txt: 'Trụ thấp trong bồn 3 W, IP67' }); for (const x of [2050, 2560]) K.rec('st', 'spot', { x, y: 3080, txt: 'Rọi cây IP67, 24°' }); K.rec('st', 'strip', { x: 4400, y: 3330, txt: 'LED dây IP67 dưới bồn, quầy, quanh giếng trời ≈ 12 m' });
for (const [f, c, d, a, b, e, h, o] of [['z', Z, 1, 2900, 4900, 1900, 3100, { k: 0.26, type: 'pool' }], ['z', F + 742, 1, 3150, 4590, 2120, 2820, { k: 0.3, type: 'pool' }], ['z', Z, 1, 1800, 4100, 480, 900, { k: 0.35, type: 'pool' }], ['z', Z, 1, 4200, 5900, 600, 1050, { k: 0.4, type: 'pool' }], ['z', Z, 1, 2900, 5400, 3050, 3420, { k: 0.35, type: 'pool' }], ['x', 7888, -1, 1000, 1640, 0, 3250, { k: 0.3, type: 'pool' }], ['x', 7888, -1, 2860, 3500, 0, 3250, { k: 0.3, type: 'pool' }], ['x', 11174, 1, 1000, 1660, 1000, 3000, { k: 0.45, type: 'pool' }], ['y', 100, 1, 1150, 4200, 400, 1165, { from: 'bottom', k: 0.24 }], ['y', 3920, -1, 1150, 5400, 400, 1165, { from: 'bottom', k: 0.24 }], ['y', 3920, -1, 11250, 13750, 200, 1165, { from: 'bottom', k: 0.26 }], ['z', F + 560, 1, 5480, 6320, 3040, 3800, { k: 0.4, type: 'pool' }]]) K.glow(f, c, d, a, b, e, h, { st: 4, ...o });
K.light(3900, 1950, F + 2080, { i: 2.9, d: 7 }); K.light(6750, 2250, F + 2350, { i: 2, d: 5.5 }); K.light(2250, 2750, F + 1000, { i: 2, d: 5, color: '#ffd9a0' }); K.light(12250, 1500, F + 2150, { i: 1.4, d: 5 });
K.E.el('st', 4, 'x', 7915, -1, 1300, 400, 'ip'); K.E.el('st', 4, 'x', 5840, 1, 480, 600, 'ip');
K.E.el('st', 4, 'x', 11174, 1, 2010, 1300, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2900, 1500, 'hv');
K.item('Phễu thu nước inox 150 × 150', () => { for (const [x, y] of [[1200, 330], [1200, 2690], [13650, 330], [13650, 3000]]) { K.box(x - 75, x + 75, y - 75, y + 75, Z - 4, Z + 3, MAT.inox, N0); for (let i = 0; i < 5; i++) K.box(x - 55, x + 55, y - 54 + i * 24, y - 44 + i * 24, Z + 3, Z + 4, M.black, N0); } });
{ let m0; K.on('san', () => K.item('Bóng chân đồ', () => { for (const [a, b, c, d] of [[7070, 7860, 1400, 3100], [6260, 6740, 1890, 2370], [2990, 4750, 2880, 3240], [3300, 4440, 2280, 2660], [3270, 3690, 1640, 2040], [4050, 4470, 1640, 2040], [6010, 6350, 1430, 1770], [5720, 6060, 2160, 2500], [7170, 7470, 3410, 3710], [7640, 7820, 3240, 3420], [5380, 6420, 2890, 3880], [6290, 6510, 290, 510], [1740, 4100, 260, 640], [2890, 5365, 3310, 3760], [1740, 2870, 2840, 3760], [4260, 5840, 240, 750], [12300, 13200, 250, 730], [11300, 13200, 3230, 3900], [11260, 11540, 1530, 1810]]) { const m = K.contact(4, a, b, c, d, 0.42, 20); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } })).forEach(m => { m.renderOrder = 2; m.receiveShadow = false; }); }
xong();
K.view(4, 'Bàn ăn nhìn vào vách đá', 1700, 1500, [7900, 2350, 1050]); K.view(4, 'Góc trà, vách đá sẫm', 4950, 1250, [7300, 2600, 1000]); K.view(4, 'Sân sau', 13640, 1500, [11500, 1850, 1080]);
K.spec({ title: 'Hồ sơ · Sân thượng trước và sau', style: 'Sân trên mái như quầy bar khách sạn: giàn thép đen lá chớp đồng hun, bàn đá dưới ba trụ alabaster, sofa thân ôm trước vách đá sẫm ghép vân.',
  palette: [['P1 · Khói ấm', '#cbc1b4', 'tường bên, tường tum'], ['Đá xám ấm', '#9a8f84', 'sàn 600 × 600'], ['Đá đen nâu', '#322d2a', 'vách sofa, mặt bàn'], ['Than', '#3b3633', 'bồn cây, chậu, thân quầy'], ['Đồng hun', '#6d5a42', 'lá chớp, lá chắn an toàn'], ['Taupe', '#8b7f74', 'vải sofa'], ['Cognac', '#74503a', 'băng, đôn, gối']],
  rows: [['Tường, lan can (giữ nguyên)', 'Bốn phía xây cao <b>1 200</b>. Sơn ngoài trời P1, phối theo mẫu; len than 90.'], ['Chắn an toàn hai bên', 'Lá nhôm đồng hun 60 × 12 đứng, xoay 35°, khe thông thuỷ ≤ 90, không có thanh ngang phía trong. Đỉnh <b>1 800</b> sau bồn cây, <b>2 100</b> sau quầy và ở sân sau. Từ mặt trong lan can trước và sau: 600 không kê đồ, không đặt bồn.'], ['Sàn, thoát nước', 'Porcelain 600 × 600 nhám R11; vườn trước sỏi suối đen, 3 đĩa đá Ø600 – 860 cùng cao độ. Dốc 1,5 % về 4 phễu 150 × 150, thêm lỗ tràn. Chống thấm 2 lớp, lên chân tường 300, ngâm thử 48 giờ.'], ['Giàn thép + lá chớp', '3 180 × 3 780, cao 2 620: 4 cột 80 × 80, dầm 80 × 180, 17 lá nhôm 168 xoay được. <b>Phải hỏi phép xây dựng và kỹ sư kiểm tra</b> neo, gió giật, chống sét; chân cột đặt trên dầm biên trục A, B.'], ['Vách đá sẫm', 'Gạch khổ lớn 6 mm ghép vân đối xứng 1 720 × 3 240, dán C2S1 và móc cơ khí; 2 khe sáng 24.'], ['Cửa lấy sáng giếng trời', 'Trên lỗ sàn <b>800 × 800</b>: gờ bê tông cao <b>250</b>, tôn úp mép, khe thoáng 170 có lá chớp và lưới, kính cường lực dán dốc 5 % loại chịu được người bước lên (kỹ sư tính). Rào lá đứng cao <b>1 650</b> ba mặt, cửa bảo trì có khoá.'], ['Bồn cây', 'Xi măng sợi màu than mặt sọc: 2 400 × 395 × 450, 2 475 × 465 × 450, 1 160 × 955 × 500. Đất nhẹ 250. <b>≈ 300 – 350 kg/m² khi no nước</b> (ước tính): kỹ sư kết cấu xác nhận.'], ['Cây', 'Nguyệt quế cao ≈ 2 600, trúc quân tử hai bên (chọn loại mọc bụi, có tấm chặn rễ), mạch môn, tía tô cảnh. Tưới nhỏ giọt hẹn giờ.'], ['Góc ăn, quầy', 'Bàn đá 1 500 × 760 bo tròn, băng 1 800 × 400, 2 ghế. Quầy 1 600 × 550 × 900, chậu 400 × 330, vỉ nướng <b>điện</b>; không dùng than hay gas dưới giàn.'], ['Góc trà dưới mái', 'Sofa 1 720 × 820, đôi bàn Ø680 / Ø400, 2 đôn Ø380, thảm PP 1 500 × 1 440. Lối từ cửa tum giữ ≥ 900.'], ['Sân sau', 'Bồn rau 900 × 500 × 600; dây phơi 1 930, cao 1 945; chậu trụ Ø420. Lam 1 900 × 660 × 1 700 che 4 dàn nóng: hãng máy lạnh duyệt độ hở và gió.'], ['Đèn 2 700 K', '3 đèn thả và đèn đứng IP65, đèn trống IP54, 3 đèn tường, 4 trụ thấp, 2 rọi cây IP67, LED 24 V. Ổ IP66, RCBO 30 mA.'], ['Bảo trì, chi phí', 'Vét phễu mỗi tháng; siết neo giàn, lá chắn mỗi 6 tháng; tháo đèn thả, cất nệm khi có bão. Mức chi phí: <b>cao</b> (ước tính).']],
  note: '<b>Giếng trời:</b> không đặt đồ hay đi lên kính; thử phun nước quanh gờ. <b>An toàn trẻ em:</b> ghế, đôn di chuyển được nên có thể bị kéo ra sát lan can; cần người lớn trông. Lối cửa tum hai phía (y 275 → 1 175) luôn trống. Tải trọng, gió là ước tính thiết kế, chưa phải tính toán kết cấu.', replaces: ['Ban công · sân thượng'] });

goi();
},
};
})()
