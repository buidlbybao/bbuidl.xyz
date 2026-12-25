{ ...(() => {
// ============================================================================================
// KIỂU 04 · MID-CENTURY RETRO · PHẦN a: 01 khu xe, 03 bếp, 04 cầu thang, 08 ban công, 12 sân thượng
// Mỗi khu MỘT màu phẳng lớn: 01 cam cháy · 03 xanh két · 04 dải ba sọc cuộn thành mặt trời · 08 mù tạt · 12 xanh két. Còn lại kem, teak, terrazzo.
// ============================================================================================
const nc = { cast: false };
// gạch hoa văn hình học: ô w mm; kind 'petal' cánh hoa ghép vòng tròn · 'quarter' phần tư vòng lồng · 'check' ô cờ hai màu
const pat = ({ w = 150, bg = '#f4ead8', fg = '#2f6f70', fg2, grout = '#d9cbb0', kind = 'petal', n = 6, rough = 0.3, px = 1536, z0 = 0 }) => { const c = K.cvs(px), g = c.getContext('2d'), T = px / n, sh = (h, a) => '#' + new THREE.Color(h).offsetHSL(0, 0, K.R(-a, a)).getHexString();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i * T, y = j * T, v = (i + j) % 2; g.save(); g.beginPath(); g.rect(x, y, T, T); g.clip(); g.fillStyle = sh(kind === 'check' && v ? fg : bg, 0.012); g.fillRect(x, y, T, T);
    if (kind === 'petal') { g.fillStyle = sh(fg2 && (v ? [[i, j], [i + 1, j + 1]] : [[i + 1, j], [i, j + 1]]).some(([p, q]) => { p %= n; q %= n; return (p === 1 && q === 0) || (p === 5 && q === 4); }) ? fg2 : fg, 0.012); const a = v ? [x, y] : [x + T, y], b = v ? [x + T, y + T] : [x, y + T], q = T * 0.94; g.save(); g.beginPath(); g.arc(...(v ? [x + T, y] : [x, y]), q, 0, 7); g.clip(); g.beginPath(); g.arc(...(v ? [x, y + T] : [x + T, y + T]), q, 0, 7); g.fill(); g.restore(); }
    if (kind === 'quarter') { const k = (i * 3 + j * 5 + (i * j) % 3) % 4, o = [[x, y], [x + T, y], [x + T, y + T], [x, y + T]][k]; [[0.92, fg], [0.62, bg], [0.36, fg2 || fg]].forEach(([r, h]) => { g.fillStyle = sh(h, 0.01); g.beginPath(); g.arc(...o, T * r, 0, 7); g.fill(); }); }
    g.restore(); g.strokeStyle = grout; g.lineWidth = Math.max(2, T * 0.02); g.strokeRect(x, y, T, T); }
  K.speck(g, px, px, 16000, 0.05, 1, 2); const t = K.tx(c, w * n); t.offset.y = -z0 / (w * n); return K.std({ map: t, roughness: rough }); };
let terM; const terOut = () => terM ??= STY.lib.terrazzo({ tile: 600, max: 40, base: '#d9ccb4', grout: '#b7a88e', chips: ['#a8755a', '#8a7a62', '#f6eedd', '#cf9136', '#5f9492', '#f6eedd'], rough: 0.88 });   // terrazzo nhám ngoài trời
// len chân nhiều đoạn: runs [[f, c, d, a0, a1]…]
const skirtM = (F, runs, h, t, m, z = 0) => { for (const [f, c, d, a, b] of runs) { const e = [c, c + d * t].sort((p, q) => p - q); f === 'x' ? K.box(e[0], e[1], a, b, F + z, F + z + h, m, nc) : K.box(a, b, e[0], e[1], F + z, F + z + h, m, nc); } };
// đĩa đứng: trục theo pháp tuyến cục bộ y (dùng trong L.onWall / L.at) hoặc trục x
// gộp nhiều món của thư viện thành một món (ít lưới); bóng tiếp xúc dời ra ngoài
const one = (name, f) => { const L = STY.lib, c = L.contact, q = []; L.contact = (...a) => q.push(a); try { K.item(name, f); } finally { L.contact = c; } q.forEach(a => L.contact(...a)); };
const discY = (x, y0, y1, z, r, m, seg = 36) => { const o = K.cyl(0, 0, 0, y1 - y0, r, m, { seg }); o.rotation.x = Math.PI / 2; o.position.copy(V3([x, (y0 + y1) / 2, z])); return o; };
const discX = (x0, x1, y, z, r, m, seg = 36) => { const o = K.cyl(0, 0, 0, x1 - x0, r, m, { seg }); o.rotation.z = Math.PI / 2; o.position.copy(V3([(x0 + x1) / 2, y, z])); return o; };
const half = (cx, cz, r, s) => Array.from({ length: 21 }, (_, i) => { const t = -Math.PI / 2 + Math.PI * i / 20; return [cx + s * Math.cos(t) * r, cz + Math.sin(t) * r]; });   // nửa đĩa, s = phía cong
// đèn tường cầu sữa trên đĩa teak
const globeWall = (f, c, d, a, z, r = 85) => K.on('den', () => K.item('Đèn tường cầu sữa Ø' + 2 * r, () => STY.lib.onWall(f, c, d, a, z, () => { discY(0, 0, 22, 0, r * 0.8, K.M.walnut); STY.lib.leg([0, 20, 0], [0, 60, 0], 9, 9, K.M.brass, false); STY.lib.ball(0, 50 + r, 0, r, STY.lib.opal); })));
// lá: hình lá 6 tam giác, bụi, túm, cau
let lg; const leafG = () => lg ??= (() => { const g = new THREE.BufferGeometry(), P = [[0, 0, 0], [-0.36, 0.22, 0.09], [-0.44, 0.52, 0.12], [0, 1, -0.04], [0.44, 0.52, 0.12], [0.36, 0.22, 0.09], [0, 0.5, 0]], v = []; for (let i = 0; i < 6; i++) v.push(...P[6], ...P[(i + 1) % 6], ...P[i]); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(36), 2)); g.computeVertexNormals(); return g; })();
const UPV = new THREE.Vector3(0, 1, 0), qd = (a, t) => new THREE.Quaternion().setFromUnitVectors(UPV, new THREE.Vector3(Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t))).multiply(new THREE.Quaternion().setFromAxisAngle(UPV, K.R(0, 6.28)));
const lc = (h = [0.22, 0.3], l = [0.2, 0.38], s = [0.28, 0.46]) => K.hsl(K.R(...h), K.R(...s), K.R(...l));
const tuft = (o, x, y, z, h, n, { w = 14, spread = 0.55, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const L = h * K.R(0.6, 1); o.push({ p: [x + K.R(-25, 25), y + K.R(-25, 25), z], s: [w * K.R(0.7, 1.3), L, L * 0.4], q: qd(i * 2.399, K.R(0.04, spread)), c: lc(hue, l, s) }); } };
const bush = (o, x, y, z, r, h, n, { len = 70, asp = 0.5, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = K.R(0, 6.28), e = Math.acos(K.R(-0.2, 1)), k = K.R(0.55, 1), L = len * K.R(0.7, 1.25); o.push({ p: [x + Math.cos(a) * Math.sin(e) * r * k, y + Math.sin(a) * Math.sin(e) * r * k, z + h * 0.45 + Math.cos(e) * h * 0.55 * k], s: [L * asp, L, L * 0.6], q: qd(a, Math.min(2, e + K.R(-0.4, 0.7))), c: lc(hue, l, s) }); } };
const Z = {

// ================================================================ 01
'01': () => {
// Mặt bằng giữ như bản gốc: 3 xe chéo 75° sát trục B, x 3 420 → 4 550 trống trước tủ điện + sạc EV; trục A: cây → áo mưa → ghế, kệ nón → tủ giày, gương.
// Màu: CAM CHÁY phẳng ôm góc về nhà: tường A từ x 3 180 (bo cung lớn) + cả mặt tường quanh cửa chính.
cur = G[1]; LAYER = 'xe1'; const L = STY.lib, M = K.M, F = K.F(1), FF = F + 3, C = K.CL(1), YA = 100, YB = 3920, H1 = 1050, HD = 2180, CLh = C - F, TOP = 3400 - F;
const TER = terOut(), CAM = L.paint('cam'), clay = M.floorOut, dark = K.std({ color: '#17130f', roughness: 0.95 });
const ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 14, 9), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
const rb = (x0, x1, y0, y1, z0, z1, r, mat) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return m; };
const tb = (pts, r, mat, seg = 8) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(p)), false, 'catmullrom', 0.4), seg, r * S, 6), mat);
K.wipe(1, 4400, 5300, 100, 470, ['khach1']); K.relight('gara', 1, 0, 5300, 0, 4020);
// ================= SÀN: terrazzo nhám, 3 viên thuốc đất nung làm ô xe
K.floor(1, 0, 240, 100, 3920, TER); K.floor(1, 360, 5300, 100, 3920, TER); K.floor(1, 240, 360, 100, 3920, dark, 1);
K.on('san', () => K.item('Rãnh thu nước + nắp khe', () => { for (const x of [240, 354]) K.box(x, x + 6, YA, YB, F, F + 5, M.black, nc); for (let y = YA + 8; y < YB - 8; y += 24) K.box(246, 354, y, y + 13, F + 1, F + 4.5, M.black, nc); }));
const AN = 75 * Math.PI / 180, ux = Math.cos(AN), uy = Math.sin(AN), CX = [1300, 2100, 2900], CY = 2840;
K.on('san', () => K.item('3 ô xe hình viên thuốc 620 × 1 980', () => { for (const c of CX) { const o = L.rrect(-990, 990, -310, 310, 309, 14), q = k => o.map(([u, v]) => { const f = k ? [u * (1 - 0.018), v * 0.945] : [u, v]; return [c + f[0] * ux - f[1] * uy, CY + f[0] * uy + f[1] * ux]; }); K.ext('z', q(0), F + 2, F + 4, L.lac('kem'), [], nc); K.ext('z', q(1), F + 2, F + 4.8, clay, [], nc); } }));
K.on('san', () => K.item('Thảm chùi chân âm sàn 1 800 × 800', () => { K.ext('z', L.rrect(4440, 5240, 1035, 2835, 390, 14), F + 2, F + 4.4, M.black, [], nc); K.ext('z', L.rrect(4450, 5230, 1045, 2825, 382, 14), F + 3, F + 5, K.fabric('#7a4526', 16), [], nc); for (const [r, m] of [[250, '#cf9136'], [170, '#7a4526']]) K.ext('z', L.rrect(4840 - r, 4840 + r, 1175 + 250 - r, 2695 - 250 + r, r - 1, 14), F + 4, F + 5.4 + (250 - r) / 400, K.fabric(m, 16), [], nc); }));
// ================= TƯỜNG
const tile = pat({ w: 200, n: 5, kind: 'petal', bg: '#f1e6cf', fg: '#ddc79d', grout: '#d3c3a3', z0: F + 100, rough: 0.35 }), P = M.p1;
const runs = [['y', YA, 1, 220, 1000, TOP], ['y', YA, 1, 1000, 2400, CLh], ['y', YA, 1, 2700, 3190, CLh], ['y', 200, 1, 2400, 2700, CLh], ['x', 2400, -1, 100, 200, CLh], ['x', 2700, 1, 100, 200, CLh],
  ['y', YB, -1, 220, 1000, TOP], ['y', YB, -1, 1000, 2400, CLh], ['y', YB, -1, 2700, 5290, CLh], ['y', 3820, -1, 2400, 2700, CLh], ['x', 2400, -1, 3820, 3920, CLh], ['x', 2700, 1, 3820, 3920, CLh], ['x', 220, 1, 100, 525, 2600], ['x', 220, 1, 3495, 3920, 2600]];
L.walls(1, runs.flatMap(([f, c, d, a, b, h]) => [[f, c, d, a, b, 100, H1, tile, [], 8], [f, c, d, a, b, H1, h, P, [], 4]]), 'Sơn, ốp tường');
L.walls(1, [['y', YA, 1, 3190, 5300, 0, CLh, P, [], 3], ['x', 5300, -1, 100, 450, 0, CLh, CAM, [], 6], ['x', 5300, -1, 450, 3420, HD, CLh, CAM, [], 6], ['x', 5300, -1, 3420, 3920, 0, CLh, CAM, [], 6]], 'Sơn cam quanh cửa');
K.on('tuongngan', () => { const p = [[3190, F], [5296, F], [5296, C - 1]], R = 1500; for (let i = 0; i <= 28; i++) { const t = Math.PI / 2 * (1 + i / 28); p.push([3190 + R + R * Math.cos(t), C - 1 - R + R * Math.sin(t)]); } wallA.push(...K.item('Mảng cam bo cung R 1 500', () => K.ext('y', p, YA + 3, YA + 9, CAM, [], nc))); });
K.item('Len terrazzo + nẹp teak đỉnh ốp', () => { const r = runs.map(q => q.slice(0, 5)); skirtM(F, r, 100, 12, TER); skirtM(F, r, 26, 16, M.walnutH, H1); skirtM(F, [['y', YA + 9, 1, 3190, 5290], ['x', 5294, -1, 109, 450], ['x', 5294, -1, 3420, 3920]], 100, 10, TER); });
// ================= TRẦN
K.ceil(1, 1000, 5296, 100, 3920, 3); const zp = L.ceilPanel(1, 3560, 5060, 760, 3260, { r: 750, drop: 70, k: 0.3 });
// ================= TRỤC A: tủ giày, gương, ghế, kệ nón
L.cabinet(4896, 266, 0, { w: 790, d: 312, h: 1100, leg: 170, name: 'Tủ giày teak 790 × 330 × 1 100', cols: [{ k: 'door', col: 'kem', side: 1 }, { k: 'door', side: -1 }] });
K.item('Khe thoáng cánh tủ giày', () => { for (const [x, m] of [[4712, L.teakD], [5080, L.teakD]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const o = discY(x + (i - 2) * 52, 412, 413.5, F + 330 + j * 52, 13, m, 10); o.castShadow = false; } });
L.roundMirror('y', 109, 1, 4896, F + 1700, { R: 350 });
K.item('Khay chìa khoá, bình gốm', () => { L.vase(5130, 250, FF + 1100, 'gourd', 'ket', 0.95); L.vase(4680, 270, FF + 1100, 'bowl', 'mutat', 0.9); });
L.bench(3890, 292, 0, { w: 1180, d: 350, h: 450, col: 'kem', name: 'Ghế thay giày 1 180 × 350' });
K.item('Dép dưới ghế', () => { for (const [x, m] of [[3500, M.linen], [3860, L.lac('mutat')], [4150, L.lac('ket')]]) for (const s of [0, 105]) { rb(x + s, x + s + 88, 170, 425, FF, FF + 20, 9, M.black); rb(x + s + 5, x + s + 83, 300, 418, FF + 16, FF + 58, 17, m); } });
L.stringShelf('y', 109, 1, 3360, 4420, [F + 1640], { depth: 270, bays: 1, name: 'Kệ nón dây đen, mặt teak' });
L.hangAll('y', 109, 1, 3420, 4360, F + 1240, { n: 6 });
const helmet = (x, y, z, mat, a) => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  K.lathe(0, 0, 0, [[104, 0], [118, 30], [128, 80], [126, 125], [108, 172], [70, 205], [28, 219], [0, 221]], mat, 20).scale.set(1.14, 1, 1);
  K.lathe(0, 0, 0, [[106, 0], [121, 0], [123, 14], [110, 14]], M.black, 20).scale.set(1.14, 1, 1);
  const v = K.add2(new THREE.SphereGeometry(131 * S, 16, 7, Math.PI * 0.68, Math.PI * 0.64, 0.95, 0.75), glassH); v.scale.set(1.16, 1, 1.02); v.position.copy(V3([4, 0, 78]));
  g.position.copy(V3([x, y, z])); g.rotation.y = a; cur = p0; };
const glassH = K.phy({ color: '#1b1d1d', roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }); K.add2 = (g, m) => add(g, m);

K.item('Nón bảo hiểm', () => { const cc = c => K.phy({ color: c, roughness: 0.35, clearcoat: 0.5 }); helmet(3590, 262, F + 1640, cc('#f1e7d4'), Math.PI / 2 + 0.25); helmet(3890, 262, F + 1640, cc('#2f6f70'), Math.PI / 2); helmet(4190, 262, F + 1640, cc('#cf9136'), Math.PI / 2 - 0.3); });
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
  const rc = L.lac('mutat'), p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  loft([[4, 660, 226, 34], [4, 900, 205, 36], [0, 1200, 178, 38], [0, 1420, 160, 40], [0, 1520, 138, 36], [0, 1575, 84, 32], [0, 1610, 52, 34]], rc, { p: 2, sub: 2, n: 44, rip: 13 });
  loft([[-6, 1570, 60, 30], [-12, 1620, 84, 34], [-14, 1670, 74, 30], [-10, 1712, 30, 16]], rc, { p: 2, n: 18, sub: 2 });
  for (const s of [-1, 1]) loft([[-6, 930, 38, 24], [-4, 1120, 44, 28], [0, 1380, 46, 34], [0, 1490, 40, 32], [0, 1545, 20, 16]], rc, { p: 2, y0: s * 158, n: 14, sub: 2 }).rotation.x = s * -0.045;
  K.box(47, 51, -5, 5, 700, 1540, L.lac('nau'));
  g.rotation.y = Math.PI / 2; g.position.copy(V3([2950, 176, F])); cur = p0;
});

K.item('Móc áo mưa, ống ô', () => { for (const [x, c] of [[2800, 'cam'], [2950, 'kem'], [3095, 'ketNhat']]) { L.leg([x, 108, F + 1700], [x, 180, F + 1712], 7, 7, M.brass, false); L.ball(x, 190, F + 1714, 26, L.lac(c)); }
  K.ext('z', L.rrect(2770, 3290, 114, 400, 142), F + 3, F + 9, M.black, [], nc); for (let x = 2830; x < 3240; x += 24) K.box(x, x + 9, 134, 380, F + 9, F + 13, M.brass, nc);
  tb([[3210, 250, F + 130], [3210, 250, F + 900]], 7, M.black, 2); K.cyl(3210, 250, F + 200, F + 780, 14, L.lac('ket'), { r2: 34 }); tb([[3210, 250, F + 890], [3210, 250, F + 950], [3210, 272, F + 985], [3210, 297, F + 965], [3210, 299, F + 925]], 11, M.walnut, 14); K.cyl(3210, 250, F + 13, F + 420, 82, L.lac('kem'), { seg: 32, open: true }); K.cyl(3210, 250, F + 414, F + 424, 85, M.brass, { seg: 32 }); });
{ const z = L.pot(660, 340, { r: 185, h: 520, col: 'cam' }); K.plant(660, 345, z - 10, { h: 1150, r: 215, kind: 'fan', n: 90, l: [0.18, 0.36] }); }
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
const park = (name, cx, f) => { K.item(name, () => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g; f(); g.rotation.y = -AN; g.position.copy(V3([cx, CY, F + 3])); cur = p0; }); };
const blk = K.std({ color: '#232120', roughness: 0.7 }), tan = K.std({ color: '#7a4f32', roughness: 0.62 });

for (const cx of CX) K.contact(1, cx - 760, cx + 760, CY - 130, CY + 130, 0.55, 7).rotation.z = -AN;
park('Xe tay ga cổ điển xanh két nhạt', CX[2], () => vespa(paint('#5f9492'), K.std({ color: '#a9562a', roughness: 0.6 })));
one('Hai xe tay ga kem, nâu than', () => { park('Xe tay ga kem', CX[1], () => scoot(paint('#eadfc6', 0.35), blk)); park('Xe tay ga nâu than', CX[0], () => scoot(paint('#4a3b32', 0.4), blk)); });
// ================= ĐÈN
const dls = [[1700, 1000], [2850, 1000], [1700, 2900], [2850, 2900]]; L.dl(dls, C - 3); for (const [x, y] of dls) { K.rec('gara', 'dl', { x, y, txt: '9 W 3 000 K, IP44, viền đồng' }); K.glow('z', F + 5, 1, x - 900, x + 900, y - 900, y + 900, { type: 'pool', k: 0.13 }); }
one('Chùm 3 cầu sữa Ø210 – 280', () => { for (const [x, y, z, r] of [[4060, 2120, 2660, 105], [4330, 1880, 2380, 140], [4620, 2160, 2540, 120]]) L.pendant(x, y, F + z, zp, { kind: 'globe', r }); });
K.rec('gara', 'pendant', { x: 4330, y: 1880, txt: 'chùm 3 cầu sữa Ø210 – 280, 3 × 6 W 2 700 K, IP44, đáy ≥ 2 380' });
K.on('den', () => K.item('Spot rọi tủ điện', () => { K.cyl(4300, 3560, C - 70, C - 3, 34, M.brass); K.cyl(4300, 3560, C - 72, C - 69, 25, M.lamp, nc); })); K.rec('gara', 'spot', { x: 4300, y: 3560, txt: 'rọi tủ điện, 7 W 4 000 K' });
one('Đèn tường cầu sữa Ø200', () => { globeWall('y', 108, 1, 1350, F + 2150, 100); globeWall('y', 3912, -1, 660, F + 2150, 100); }); K.rec('gara', 'wall', { x: 1350, y: 170, txt: 'cầu sữa Ø200 IP65, 6 W 2 700 K' }); K.rec('gara', 'wall', { x: 660, y: 3850, txt: 'cầu sữa Ø200 IP65, 6 W 2 700 K' });
K.glow('y', 108, 1, 800, 1900, 1500, 2800, { type: 'pool', k: 0.4 }); K.glow('y', 3912, -1, 230, 1100, 1500, 2800, { type: 'pool', k: 0.4 }); K.glow('y', 111, 1, 3300, 5290, 900, 2700, { type: 'pool', k: 0.3 }); K.glow('x', 5290, -1, 700, 3300, 2190, 3260, { type: 'pool', k: 0.3 });
K.rec('gara', 'strip', { x: 4310, y: 2010, txt: 'quanh tấm trần viên thuốc ≈ 6 m, 2 700 K, cảm biến' });
K.light(2300, 1500, C - 700, { i: 2.8, d: 7 }); K.light(4330, 1950, F + 2300, { i: 1.9, d: 5.5 }); K.light(4300, 1000, F + 1700, { color: '#ffcf94', i: 0.7, d: 3 }); K.light(800, 2000, F + 2300, { i: 1.3, d: 5 });
L.done();
K.view(1, 'Từ cổng nhìn vào', 420, 1250, [5300, 1750, 1250]);
K.view(1, 'Góc thay giày', 4150, 2750, [4200, 100, 1180]);
K.view(1, 'Ba xe và tủ điện', 4900, 700, [1900, 3300, 800]);
K.spec({ title: 'Hồ sơ · Khu xe, cổng', style: 'Mảng cam cháy ôm trọn góc cửa: mở cổng là thấy nhà vui.',
  palette: [['Cam cháy', '#cb612c', 'mảng tường góc cửa, chậu cây'], ['P1 kem', '#f4ead8', 'tường khu xe, trần P2'], ['Gạch cánh hoa kem', '#f1e6cf', 'chân tường cao 1 050'], ['Terrazzo nhám', '#d9ccb4', 'sàn, len chân'], ['Gạch đất nung', '#a8755a', '3 ô xe viên thuốc'], ['W1 teak', '#a5683c', 'tủ giày, ghế, kệ, nẹp'], ['Đồng', '#b98d4b', 'đèn, tay nắm']],
  rows: [['Sàn', 'Terrazzo nhám R11 600 × 600, ron 3 epoxy, dốc 1,5 % ra cổng. 3 ô xe hình viên thuốc 620 × 1 980 cắt bằng gạch đất nung, viền kem 17, chéo 75°.'], ['Rãnh thu nước', 'Sau trụ cổng, x 240 → 360, dài 3 820, nắp khe chịu tải xe máy, tháo được, có hố lắng cát.'], ['Tường', 'Chân tường gạch 200 × 200 cánh hoa kem trên kem, cao 1 050, nẹp teak 26 (nhựa giả gỗ ngoài trời). Trên: P1 #f4ead8 ngoại thất lau được.'], ['Mảng cam', 'Sơn cam #cb612c mờ, phối theo mẫu: tường A từ x 3 190, góc trên bo cung R 1 500, chạy liền mặt tường quanh cửa chính.'], ['Trần', 'Tấm chịu ẩm sơn P2; tấm viên thuốc 1 500 × 2 500 hạ 70, viền teak, khe hắt sáng.'], ['Tủ giày', '790 × 330 × 1 100 trên chân vót 170, 2 cánh kem và teak, tay nắm đĩa đồng, lỗ thoáng tròn; không nhô quá y 450.'], ['Ghế, kệ nón', 'Ghế 1 180 × 350 cao 450, đệm vải ngoài trời kem. Kệ dây đen mặt teak sâu 270, cao 1 640; móc bi màu cao 1 240.'], ['Gương', 'Tròn Ø700 viền teak, tâm cao 1 700.'], ['Chỗ áo mưa', '3 móc bi cao 1 700, khay hứng nước 520 × 286, ống ô Ø164.'], ['Chỗ để 3 xe', 'Bước 800, mũi vào trục B, lối đi giữa ≈ 1 450. Trước tủ điện và ổ sạc EV luôn để trống ≈ 1 100.'], ['Đèn', '4 downlight 9 W; chùm 3 cầu sữa 6 W đáy ≥ 2 380; 2 đèn tường cầu IP65; spot tủ điện 4 000 K; LED quanh tấm trần có cảm biến.'], ['Bảo trì · chi phí', 'Phủ chống thấm terrazzo mỗi năm, dầu teak 6 tháng/lần. Mức chi phí: trung bình (ước tính).']],
  note: 'Cánh cửa chính phía trục A khi mở 90° nằm sát trước tủ giày: hằng ngày nên mở cặp cánh phía trục B. Kích thước đo lại tại hiện trường.' });

},

// ================================================================ 03
'03': () => {
// Giữ thùng tủ, thiết bị, bồn, hộc ông Táo, cửa sau. Mới: cánh, tay nắm nửa đĩa đồng, mặt terrazzo, gạch cánh hoa két, vòi đồng, tủ lạnh ốp kem, trần đĩa teak, quầy bar tường A trên mảng két bo tròn.
cur = G[1]; LAYER = 'bep'; const L = STY.lib, M = K.M, F = K.F(1), FF = F + 3, CL = K.CL(1);
const CT = F + 900, TK = F + 2400, PL = F + 100, GO = CT - 55, UZ = F + 1480, NZ0 = F + 1800, NZ1 = F + 2220, HZ = CT + 700, X0 = 10970, X1 = 13818, HT = CL - F;
const same = (a, b) => Math.abs(a - b) < 3;
// gỡ đúng một khối theo 6 mặt (không đụng khối khác của hệ tủ)
const bbx = new THREE.Box3(), rmBox = (x0, x1, y0, y1, z0, z1) => { let n = 0; for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; bbx.setFromObject(o); const a = [bbx.min.x, bbx.max.x, Math.min(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), Math.max(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), bbx.min.y, bbx.max.y].map(v => v / S); if ([x0, x1, y0, y1, z0, z1].every((v, i) => same(v, a[i]))) { o.removeFromParent(); n++; } } if (n !== 1) console.error('r03 rmBox', x0, y0, z0, n); };

const rd = (x0, x1, y0, y1, z0, z1, q, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, q > 12 ? 3 : 1, Math.min(q * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); };   // khối bo cạnh ít lưới

const KET = L.lac('ket'), KEM = L.lac('kem'), TE = M.walnut, soil = K.std({ color: '#3a2a1e', roughness: 1 });
const terz = L.terrazzo({ tile: 1200, max: 22, base: '#efe6d3', grout: '#efe6d3', chips: ['#2f6f70', '#cb612c', '#cf9136', '#c4ad8a', '#fffaf0', '#7a4526'], rough: 0.3 });
// đổi vật liệu khối có sẵn: mặt bếp → terrazzo, tủ lạnh → kem, tay nắm → đồng
for (const o of G[1].children) if (o.isMesh && o.userData.layer === 'bep') { if (o.material === MAT.stone) { o.material = terz; K.uv(o); } else if (o.material === MAT.fridge) o.material = KEM; }
for (const o of K.find(1, 10075, 10915, 3150, 3215, ['bep'], 500, 1700)) if (o.material === MAT.inox) o.material = M.brass;
// ================= 1. NỀN
K.floor(1, X0, X1, 100, 3920, M.floorT1); K.floor(1, 10020, X0, 1270, 3920, M.floorT1);
K.on('bep', () => K.item('Tấm hậu hốc tủ lạnh', () => { K.box(10022, X0, 3914, 3919, F, 2188, L.teakD, nc); K.box(10962, 10968, 3822, 3914, F, 2188, L.teakD, nc); }));
K.on('san', () => K.box(13800, 13842, 275, 1310, F, F + 6, terz, nc));
L.walls(1, [['y', 100, 1, 11270, 13720, 0, HT, M.p1], ['y', 200, 1, X0, 11270, 0, HT, M.p1], ['y', 200, 1, 13720, X1, 0, HT, M.p1], ['x', X0, -1, 100, 204, 0, HT, M.p1], ['x', 11270, 1, 104, 204, 0, HT, M.p1], ['x', 13720, -1, 104, 204, 0, HT, M.p1], ['x', X1, -1, 204, 1995, 0, HT, M.p1, [[275, 1995, 0, 2230]]]]);
K.on('tran', () => K.item('Hộp thạch cao trên tủ', () => { for (const [f, c, d, a, b] of [['y', 3570, -1, 11380, 13468], ['y', 3230, -1, X0, 11380], ['x', 13468, -1, 1995, 3570], ['x', 11380, 1, 3230, 3570], ['y', 1995, -1, 13468, X1], ['x', X0, -1, 3230, 3920]]) K.skin(1, f, c, d, a, b, 2400, HT, M.p1, [], 3); }));
K.on('tran', () => K.item('Nẹp teak đỉnh tủ', () => { const g = (a, b, c, d) => K.box(a, b, c, d, TK - 4, TK + 26, M.walnutH, nc); g(11380, 13450, 3548, 3570); g(X0, 11380, 3208, 3230); g(13446, 13468, 1995, 3570); g(11380, 11402, 3230, 3570); g(13446, X1, 1973, 1995); }));
K.ceil(1, X0, X1, 100, 3920, 2);
L.skirt(1, [['y', 104, 1, 11270, 13720], ['y', 204, 1, X0, 11282], ['y', 204, 1, 13708, X1], ['x', 11274, 1, 104, 204], ['x', 13716, -1, 104, 204]]);
// ================= 2. ỐP BẾP: gạch 145 × 145 cánh hoa két trên kem
{ const tl = pat({ w: 145, n: 8, kind: 'petal', bg: '#f4ead8', fg: '#2f6f70', fg2: '#cf9136', grout: '#e0d3b8', z0: CT + 290, rough: 0.24 }), t = 8, q = [];
  const s = (...a) => q.push(a); s('y', 3900, -1, 11380, 13720, 900, 1480, tl, [], t); s('x', 13720, -1, 3820 - t, 3892, 900, 1480, tl, [], t); s('y', 3820, -1, 13712, 13790, 900, 1480, tl, [], t); s('x', 13798, -1, 1995, 3812, 900, 1480, tl, [], t); s('x', 13798, -1, 1995, 2970, 1480, 1600, tl, [], t);
  K.item('Gạch cánh hoa 145 × 145', () => { q.forEach(a => K.skin(1, ...a)); K.box(13784, X1, 1991, 1996, CT, HZ + 40, M.brass, nc); K.box(13790, X1, 1996, 2070, HZ, HZ + 40, TE, nc); }); }
// ================= 3. BỒN, VÒI
rmBox(11380, 13720, 3250, 3920, PL, GO); rmBox(11380, 13720, 3270, 3920, GO, CT - 20);
K.wipe(1, 11900, 12040, 3600, 3870, ['bep'], 895, 1260);
K.item('Thùng tủ dưới trục B', () => { const m = MAT.greigeIn, b = CT - 221;
  for (const [a, c] of [[11380, 11469], [12471, 13720]]) { box(a, c, 3250, 3920, PL, GO, m); box(a, c, 3270, 3920, GO, CT - 20, m); }
  box(11469, 12471, 3250, 3920, PL, b, m); box(11469, 12471, 3250, 3329, b, GO, m); box(11469, 12471, 3270, 3329, GO, CT - 20, m); box(11469, 12471, 3781, 3920, b, CT - 20, m); });

K.item('Vòi cầu đồng xước', () => { const x = 11970, y = 3845, b = M.brass; for (const s of [-1, 1]) { K.cyl(x + s * 95, y, CT, CT + 8, 30, b); K.cyl(x + s * 95, y, CT + 8, CT + 88, 14, b); K.cyl(x + s * 95, y, CT + 88, CT + 104, 22, b, { r2: 18 }); L.leg([x + s * 95, y, CT + 112], [x + s * 165, y - 12, CT + 122], 6, 9, M.walnut, false); } L.leg([x - 95, y, CT + 62], [x + 95, y, CT + 62], 11, 11, b, false);
  const p = [[x, y, CT + 62], [x, y, CT + 280]]; for (let i = 1; i <= 8; i++) { const a = Math.PI * i / 8; p.push([x, y - 105 + 105 * Math.cos(a), CT + 280 + 105 * Math.sin(a)]); } p.push([x, y - 210, CT + 235]); K.tube(p, 11, b, { seg: 48 }); K.cyl(x, y - 210, CT + 205, CT + 240, 15, b); });
K.item('Giá ráo + ngăn bồn', () => { for (let i = 0; i < 11; i++) { const x = 11500 + i * 27; bar([x, 3322, CT + 5], [x, 3788, CT + 5], 9, 9, MAT.inox); } for (const y of [3345, 3765]) rd(11492, 11780, y - 9, y + 9, CT, CT + 11, 4, M.black);
  for (const x of [11720, 12220]) { K.cyl(x, 3555, CT - 207, CT - 203, 55, MAT.inox); K.cyl(x, 3555, CT - 203, CT - 201, 34, MAT.steel); } });

// ================= 4. CÁNH MỚI: dày 14, dán trước cánh cũ; tay nắm nửa đĩa đồng Ø130
K.box(11272, 11380, 3821, 3919, PL, TK, TE, nc);
const R0 = 62; // fy: mặt nhìn −y tại y; fx: mặt nhìn −x tại x. h = [toạ độ dọc, cao, phía cong]
const fy = (y, a, b, z0, z1, m, ...hs) => { K.box(a + 2, b - 2, y - 14, y - 2, z0 + 2, z1 - 2, m); for (const [c, z, s] of hs) K.ext('y', half(c, z, R0, s), y - 20, y - 14, M.brass); };
const fx = (x, a, b, z0, z1, m, ...hs) => { K.box(x - 14, x - 2, a + 2, b - 2, z0 + 2, z1 - 2, m); for (const [c, z, s] of hs) K.ext('x', half(c, z, R0, s), x - 20, x - 14, M.brass); };
K.item('Cánh tủ dưới xanh két', () => { const T = CT - 22; K.box(11380, 13230, 3227, 3230, PL, T, L.teakD, nc); K.box(13227, 13230, 1920, 2200, PL, T, L.teakD, nc); K.box(13227, 13230, 2840, 3230, PL, T, L.teakD, nc);
  fy(3230, 11380, 11420, PL, T, KET); fy(3230, 11420, 11970, PL, T, KET, [11966, T - 130, -1]); fy(3230, 11970, 12520, PL, T, KET, [11974, T - 130, 1]); fy(3230, 12520, 12970, PL, T, KET, [12966, T - 130, -1]); fy(3230, 12970, 13214, PL, T, KET, [12974, T - 130, 1]);
  fx(13230, 1920, 2200, PL, T, KET, [2060, T - 130, 1]); const dz = [PL, F + 360, F + 610, T]; for (let i = 0; i < 3; i++) { fx(13230, 2840, 3214, dz[i], dz[i + 1], TE); discX(13208, 13216, 3027, (dz[i] + dz[i + 1]) / 2, 26, M.brass); }
  K.box(12785, X1, 1307, 1310, PL, T, L.teakD, nc); fy(1310, 12765, 13300, F + 100, T, KET, [13296, T - 130, -1]); fy(1310, 13300, X1, F + 100, T, KET, [13304, T - 130, 1]); K.box(12751, 12765, 1296, 1920, F + 100, T, KET);
  K.box(12751, 12765, 1296, 1920, CT - 20, CT, terz); K.box(12765, X1, 1296, 1310, CT - 20, CT, terz); });
K.item('Cánh tủ trên teak, kem', () => { const c = (a, b, z0, z1, m, ...h) => fy(3570, a, b, z0, z1, m, ...h); K.box(11380, 12900, 3567, 3570, UZ, TK, L.teakD, nc); K.box(13460, 13468, 3567, 3570, UZ, TK, L.teakD, nc); K.box(13465, 13468, 1995, 3570, HZ + 40, TK, L.teakD, nc);
  c(11380, 11930, UZ, TK, TE, [11926, UZ + 110, -1]); c(11930, 12480, UZ, TK, KEM, [11934, UZ + 110, 1]); c(12480, 12900, UZ, TK, TE, [12484, UZ + 110, 1]); c(12900, 13460, UZ, NZ0, KEM); c(12900, 13460, NZ1, TK, KEM);
  fx(13468, 2970, 3270, UZ, TK, TE, [3266, UZ + 110, -1]); fx(13468, 3270, 3556, UZ, TK, TE, [3274, UZ + 110, 1]); fx(13468, 1995, 2520, HZ + 40, TK, KEM); fx(13468, 2520, 2970, HZ + 40, TK, KEM); });
K.item('Cánh tủ cao', () => { K.box(X0, 11380, 3227, 3230, PL, TK, L.teakD, nc); fy(3230, X0, 11380, PL, F + 1250, TE, [11372, F + 1130, -1]); fy(3230, X0, 11380, F + 1250, TK, KEM, [11372, F + 1370, -1]); });
K.item('Đáy máy hút mùi', () => { for (const [a, b] of [[2110, 2505], [2535, 2930]]) K.box(13520, 13770, a, b, HZ - 4, HZ, MAT.inox, nc); K.box(13412, 13418, 2072, 2968, HZ, HZ + 40, M.brass, nc); });
K.wipe(1, 12960, 13400, 3690, 3890, ['bep'], 1825, 2070);
K.item('Bàn thờ ông Táo', () => { const x = 13180, z = NZ0 + 25;
  K.box(12900, 13460, 3568, 3574, NZ0 - 5, NZ0, M.brass, nc); K.box(12900, 13460, 3568, 3574, NZ1, NZ1 + 5, M.brass, nc);
  rd(x - 85, x + 85, 3855, 3880, z, z + 22, 4, M.walnut); rd(x - 72, x + 72, 3862, 3874, z + 22, z + 235, 5, MAT.red); K.box(x - 52, x + 52, 3859, 3862, z + 50, z + 210, MAT.gold, nc); rd(x - 82, x + 82, 3858, 3878, z + 228, z + 250, 6, MAT.red);
  K.lathe(x, 3770, z, [[0, 0], [38, 0], [40, 8], [58, 34], [62, 62], [56, 78], [62, 86], [56, 86], [50, 76], [0, 72]], L.lac('cam')); for (const [d, h] of [[-9, 165], [0, 185], [9, 160]]) K.cyl(x + d, 3770, z + 70, z + h, 1.6, MAT.red, { seg: 6 });
  for (const s of [-1, 1]) { K.lathe(x + s * 160, 3800, z, [[0, 0], [24, 0], [34, 40], [30, 85], [14, 115], [20, 142], [15, 142], [10, 115], [0, 110]], M.ceramicW, 24); K.lathe(x + s * 100, 3725, z, [[0, 0], [14, 0], [24, 26], [21, 26], [12, 6], [0, 5]], M.ceramicW, 20); } });
for (const s of [-1, 1]) K.plant(13180 + s * 160, 3800, NZ0 + 160, { h: 95, r: 70, kind: 'fine', n: 26, l: [0.2, 0.36] });


// ================= 5. TRẦN ĐĨA + QUẠT
const QX = 12200, QY = 2150, QZ = CL - 300, zd = CL - 34;
K.on('tran', () => K.item('Trần đĩa Ø1 700 viền teak', () => { L.disc(QX, QY, zd, CL - 2, 850, M.p2); K.ext('z', L.circ(QX, QY, 862, 64), zd - 5, CL - 2, M.walnutH, [L.circ(QX, QY, 850, 64)], nc); }));
K.wipe(1, 11600, 12800, 1550, 2750, ['bep'], 2650, 3236);
K.item('Quạt trần Ø1 100 + đèn cầu', () => { const b = M.brass; K.lathe(QX, QY, zd - 50, [[14, 0], [40, 4], [66, 30], [70, 50], [0, 50]], b); K.cyl(QX, QY, QZ + 60, zd - 46, 11, b); K.lathe(QX, QY, QZ - 24, [[0, 0], [92, 0], [100, 12], [100, 40], [84, 64], [30, 84], [16, 96], [0, 96]], b, 36);
  for (let i = 0; i < 3; i++) { const sh = new THREE.Shape([[0.09, -0.03], [0.2, -0.062], [0.36, -0.082], [0.5, -0.07], [0.545, -0.03], [0.55, 0.015], [0.52, 0.055], [0.42, 0.066], [0.26, 0.05], [0.09, 0.03]].map(p => new THREE.Vector2(...p))); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.009, bevelEnabled: false }); g.scale(1000 * S, 1000 * S, 1000 * S); const u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getY(k) * 1000, u.getX(k) * 1000); g.rotateX(-Math.PI / 2 + 0.2); g.rotateY(i * 2.0944 + 0.42); const m = add(g, M.walnut); m.position.copy(V3([QX, QY, QZ + 14])); } });
// ================= 6. TƯỜNG A: quầy bar trên mảng két, kệ String, đồng hồ bi
const bx0 = 11680, bx1 = 13320;
K.on('tuongngan', () => wallA.push(...K.item('Mảng két bo tròn 1 640 × 1 420', () => { const p = [[bx0, F], [bx1, F]], R = 420, zt = F + 1420; for (let i = 0; i <= 16; i++) { const t = Math.PI / 2 * i / 16; p.push([bx1 - R + R * Math.cos(t), zt - R + R * Math.sin(t)]); } for (let i = 0; i <= 16; i++) { const t = Math.PI / 2 * (1 + i / 16); p.push([bx0 + R + R * Math.cos(t), zt - R + R * Math.sin(t)]); } K.ext('y', p, 104, 108, L.paint('ket'), [], nc); })));
K.item('Quầy bar teak 1 440 × 200', () => { const z = F + 1060; K.ext('z', [...L.rrect(11780, 13220, 0, 304, 100).filter(p => p[1] > 150), [11780, 112], [13220, 112]], z - 26, z, M.walnutH); K.ext('z', [...L.rrect(11792, 13208, 0, 292, 90).filter(p => p[1] > 150), [11792, 114], [13208, 114]], z, z + 2, KEM, [], nc); K.box(11840, 13160, 108, 130, z - 96, z - 26, M.walnutH); for (const x of [11860, 13140]) L.leg([x + (x < 12500 ? -30 : 30), 290, FF], [x, 262, z - 26], 11, 19); });
L.stringShelf('y', 104, 1, 11780, 13220, [F + 1620, F + 1960], { depth: 190, bays: 2, name: 'Kệ String 1 440 × 190' });
for (const [x, c] of [[12180, 'mutat'], [12780, 'cam']]) L.stool(x, 440, { r: 155, h: 740, col: c, name: 'Ghế bar Ø310 cao 740' });
const bowl = (x, y, z, r, h, m) => K.lathe(x, y, z, [[0, 0], [r * 0.42, 0], [r * 0.45, h * 0.1], [r * 0.85, h * 0.55], [r, h], [r * 0.95, h], [r * 0.78, h * 0.55], [r * 0.35, h * 0.16], [0, h * 0.14]], m);
const jar = (x, y, z, r, h, m, lid) => { K.lathe(x, y, z, [[0, 0], [r * 0.9, 0], [r, h * 0.06], [r, h * 0.92], [r * 0.93, h], [0, h]], m); K.cyl(x, y, z + h, z + h + 14, r * 0.96, lid); K.sphere(x, y, z + h + 22, 10, lid); };

const lid = M.walnut; K.item('Gốm, sách nấu ăn trên kệ', () => { const z = F + 1620, q = F + 1960; for (let i = 0; i < 4; i++) bowl(11920, 205, z + i * 19, 68, 58, i % 2 ? KEM : L.lac('ketNhat')); jar(12130, 200, z, 52, 120, L.lac('cam'), lid); jar(12255, 200, z, 45, 90, L.lac('mutat'), lid); L.vase(12400, 200, z, 'jug', 'ket', 0.95); let x = 12560; for (const [w, h, c] of [[28, 210, 'cam'], [22, 190, 'kem'], [32, 225, 'ket'], [24, 200, 'mutat'], [30, 215, 'nau'], [22, 195, 'ketNhat']]) { K.box(x, x + w, 125, 265, z, z + h, L.lac(c)); x += w + 2; } for (let i = 0; i < 5; i++) K.lathe(12960, 200, z + i * 10, [[0, 0], [45, 0], [78, 13], [76, 16], [44, 5], [0, 5]], i % 2 ? KEM : L.lac('mutat'), 28);
  L.vase(12000, 200, q, 'gourd', 'mutat', 0.8); L.vase(12220, 200, q, 'bottle', 'cam', 0.6); L.vase(12900, 200, q, 'bowl', 'ketNhat', 0.9); L.vase(13090, 200, q, 'gourd', 'kem', 0.7);
  for (const x of [12380, 12590]) { K.lathe(x, 215, F + 1062, [[0, 0], [38, 0], [62, 9], [60, 12], [36, 4], [0, 4]], KEM, 28); K.lathe(x, 215, F + 1067, [[0, 0], [24, 0], [36, 28], [38, 62], [34, 62], [31, 26], [0, 10]], L.lac('cam'), 28); } });
{ K.item('Chậu trên kệ', () => K.lathe(12560, 200, F + 1960, [[0, 0], [48, 0], [62, 90], [56, 90], [50, 78], [0, 78]], L.lac('kem'), 28)); K.plant(12560, 200, F + 2036, { h: 150, r: 115, kind: 'fan', n: 30, trunk: false }); }
K.item('Điều hoà treo tường', () => { L.round(12060, 12940, 104, 312, F + 2300, F + 2590, 26, L.lac('#f1ead9')); K.box(12090, 12910, 296, 314, F + 2318, F + 2324, MAT.steel, nc); K.box(12100, 12900, 210, 300, F + 2298, F + 2301, MAT.steel, nc); });
// ================= 7. RÈM CUỐN SỌC
K.item('Rèm cuốn sọc + hộp teak', () => { const z = F + 2232; L.round(13738, 13814, 262, 1990, z, z + 94, 24, M.walnutH); const bl = L.fab('#f1e4c8'), roll = (a, b, d) => { K.box(13788, 13790, a, b, z - d, z + 10, bl, nc); [['#cb612c', 40], ['#cf9136', 80], ['#2f6f70', 120]].forEach(([c, e]) => K.box(13787, 13791, a, b, z - d + e - 26, z - d + e, L.fab(c), nc)); K.box(13783, 13795, a, b, z - d - 14, z - d + 4, TE); }; roll(1330, 1972, 430); roll(300, 1300, 170); });
// ================= 8. MẶT BẾP
K.item('Thớt, hũ gốm, ấm', () => { const lean = (m, x, w, h, t, y) => { const g = L.round(-w / 2, w / 2, -t / 2, t / 2, 0, h, 8, m); g.position.set(0, 0, 0); g.geometry.translate(0, h / 2 * S, 0); g.rotation.x = -0.17; g.position.copy(V3([x, y, CT])); }; lean(M.walnut, 12990, 250, 390, 20, 3812); lean(M.oak, 13070, 200, 280, 18, 3780);
  jar(13590, 3730, CT, 62, 170, L.lac('cam'), lid); jar(13450, 3780, CT, 52, 130, L.lac('mutat'), lid); jar(13480, 3650, CT, 42, 88, KEM, lid);
  K.lathe(13690, 3300, CT, [[0, 0], [52, 0], [58, 20], [48, 150], [54, 156], [46, 156], [44, 20], [0, 18]], KEM, 28); for (const [dx, dy, h, m] of [[-20, 12, 300, M.oak], [14, -18, 320, M.walnut], [22, 20, 285, M.oak]]) { K.bar([13690 + dx * 0.6, 3300 + dy * 0.6, CT + 20], [13690 + dx * 1.7, 3300 + dy * 1.7, CT + h - 50], 9, 9, m); L.ball(13690 + dx * 1.9, 3300 + dy * 1.9, CT + h - 25, 27, m, [0.45, 1, 1.4]); }
  const kx = 13520, ky = 2700, z = CT + 7; K.lathe(kx, ky, z, [[0, 0], [88, 0], [98, 20], [90, 70], [56, 112], [30, 122], [0, 124]], L.lac('cam'), 36); L.ball(kx, ky, z + 134, 13, TE); K.tube([[kx - 70, ky, z + 90], [kx - 60, ky, z + 190], [kx + 60, ky, z + 190], [kx + 70, ky, z + 90]], 7, TE, { seg: 20 }); L.leg([kx - 80, ky, z + 55], [kx - 145, ky, z + 105], 9, 16, L.lac('cam'), false); });
K.item('Bát trái cây', () => { bowl(13080, 1600, CT, 150, 82, KEM); const o = K.std({ color: '#d9822f', roughness: 0.6 }), l = K.std({ color: '#8fa14a', roughness: 0.55 }); for (const [dx, dy, dz, c] of [[-50, 20, 62, 0], [40, 45, 62, 1], [30, -45, 60, 0], [-35, -50, 62, 1], [0, 5, 105, 1]]) L.ball(13080 + dx, 1600 + dy, CT + dz, 38, c ? o : l); });
K.item('Chậu rau thơm', () => { for (const [y, r, h, c] of [[1400, 62, 112, 'cam'], [1530, 54, 98, 'kem'], [1805, 62, 112, 'mutat']]) { K.lathe(13730, y, CT, [[0, 0], [r * 0.78, 0], [r, h], [r * 0.9, h], [r * 0.85, h - 14], [0, h - 14]], L.lac(c), 28); K.cyl(13730, y, CT + h - 16, CT + h - 12, r * 0.86, soil, nc); } });
{ const o = []; bush(o, 13730, 1400, CT + 98, 95, 190, 60, { len: 55, asp: 0.6, l: [0.26, 0.42] }); tuft(o, 13730, 1530, CT + 84, 210, 40, { w: 9 }); bush(o, 13730, 1805, CT + 98, 100, 210, 70, { len: 60, asp: 0.6, l: [0.24, 0.4] }); K.inst(leafG(), M.leaf, o); }
L.rug(1, 11450, 12550, 2660, 3170, 'arcs', { r: 250, cols: ['#2f6f70', '#cf9136', '#cb612c', '#7a4526', '#5f9492'] });
// ================= 9. ĐÈN
K.relight('bep', 1, X0, X1, 100, 3920);
{ const dls = [[11650, 800], [12550, 800], [13350, 800]], sps = [[11700, 3080], [12700, 3050], [13120, 2560]]; L.dl([...dls, ...sps], CL - 2);
  K.on('den', () => K.item('LED tủ bếp, hộc thờ', () => { K.box(11395, 13705, 3860, 3872, UZ - 9, UZ - 1, M.led, nc); K.box(13760, 13772, 2985, 3570, UZ - 9, UZ - 1, M.led, nc); K.box(12915, 13445, 3600, 3612, NZ1 - 8, NZ1, M.led, nc); for (const y of [2250, 2790]) K.cyl(13455, y, HZ - 3, HZ, 26, M.lamp, nc); L.ball(QX, QY, QZ - 90, 92, L.opal); }));
  L.pendant(13080, 1610, F + 1760, CL - 2, { kind: 'dome', r: 165, col: 'mutat' });
  K.glow('y', 3892, -1, 11390, 13710, 900, 1475, { k: 0.2 }); K.glow('x', 13790, -1, 2080, 3810, 900, 1475, { k: 0.2 }); K.glow('y', 3900, -1, 12910, 13450, 1800, 2210, { k: 0.45 }); K.glow('z', CT, 1, 12800, 13360, 1330, 1890, { type: 'pool', k: 0.2 });
  for (const [x, y] of dls) K.glow('z', F + 5, 1, x - 550, x + 550, y - 450, y + 450, { type: 'pool', k: 0.13 });
  K.light(QX, QY, QZ - 220, { i: 2.1, d: 5.5 }); K.light(12250, 3300, F + 1270, { i: 0.55, d: 2.4 }); K.light(13300, 2520, F + 1420, { i: 0.5, d: 2.2, color: '#ffe3bd' }); K.light(11700, 1400, F + 2150, { i: 1.3, d: 4.2 });
  K.KIT = [...dls.map(p => ['dl', ...p]), ['pendant', 13080, 1610], ['fan', QX, QY], ...sps.map(p => ['spot', ...p]), ['led', 0, 0], ['led2', 0, 0]]; tally('bep', 'den', K.KIT.length); }
L.done();
K.view(1, 'Từ thang vào bếp', 10800, 900, [12950, 2750, 1150]);
K.view(1, 'Quầy bar tường A', 12500, 2600, [12520, 100, 1330]);
K.view(1, 'Từ cửa sau về thang', 13000, 720, [11150, 3000, 1400]);
K.spec({ title: 'Hồ sơ · Bếp tầng 1', style: 'Tủ xanh két và teak, tay nắm nửa đĩa đồng, gạch cánh hoa: bếp thập niên 60 với thiết bị hôm nay.',
  palette: [['Xanh két', '#2f6f70', 'cánh dưới, mảng tường quầy bar, hoa văn gạch'], ['P1 kem', '#f4ead8', 'tường, nền gạch'], ['Kem sơn mờ', '#f1e7d4', 'một phần cánh trên, tủ lạnh'], ['W1 teak', '#a5683c', 'cánh trên, kệ, quầy, nẹp'], ['Terrazzo sáng', '#efe6d3', 'mặt bếp'], ['Đồng', '#b98d4b', 'vòi, tay nắm, quạt'], ['Cam, mù tạt', '#cb612c', 'ghế bar, ấm, hũ, đèn']],
  rows: [['Sàn', 'Terrazzo kem hạt to 600 × 600, ron 2, liền với phòng khách và sảnh thang.'], ['Tường', 'P1 #f4ead8 lau được. Trục A: mảng két bo tròn 1 640 × 1 420 sau quầy bar, sơn chống bẩn, phối theo mẫu.'], ['Trần', 'P2 #fbf7ee; đĩa thạch cao Ø1 700 dày 34 viền teak quanh quạt. Hộp trên tủ sơn P1, nẹp teak 26 tại +2 400.'], ['Ốp bếp', 'Gạch men 145 × 145 cánh hoa két trên kem, vài hoa mù tạt; ron epoxy 2. Dán trước lớp ốp đá, hàng dưới nguyên viên từ mặt bếp. Mua dư 12 %.'], ['Cánh tủ', 'Giữ thùng tủ. Cánh dưới MDF chống ẩm sơn két bóng mờ, cánh trên teak xen kem; tay nắm nửa đĩa đồng Ø124 dày 6. Cánh kéo tới sát mặt bếp, bỏ rãnh gola.'], ['Mặt bếp', 'Terrazzo xi măng epoxy hoặc thạch anh hạt màu dày 20, cao 900. Phủ chống thấm, lau ngay nghệ, nước mắm.'], ['Thiết bị (giữ vị trí)', 'Bếp từ đôi 730 × 430 · hút mùi âm 900 · lò 60 · máy rửa bát 45 · tủ lạnh R ≤ 840, chọn bản màu kem hoặc dán phim, không che khe thoát nhiệt.'], ['Bồn, vòi', 'Bồn inox 2 hố 1 000 × 450. Vòi cầu đồng xước 2 tay teak, cổ cao 385.'], ['Tường trục A', 'Quầy bar 1 440 × 200 cao 1 062, 2 chân vót; 2 ghế Ø310 cao 740. Kệ String 1 440 × 190, mặt kệ cao 1 620 và 1 960. Đẩy ghế sát quầy, lối đi cạnh tủ thấp ≈ 990.'], ['Rèm, thảm', 'Rèm cuốn chống cháy kem ba sọc. Thảm giặt được 1 100 × 510 chống trượt.'], ['Đèn, quạt', 'Quạt 3 cánh teak Ø1 100 có đèn cầu Ø184 18 W 3 000 K; 3 downlight 9 W, 3 spot 7 W; LED dưới tủ 2,9 m IP44; đèn thả vòm mù tạt Ø330 đáy 1 760; LED hộc ông Táo.'], ['Ổ cắm · bảo trì · chi phí', 'Ổ giữ vị trí, nâng đế thêm 8 theo gạch. Dầu teak 6 tháng/lần. Mức chi phí: trung bình – cao, nặng nhất là cánh sơn và mặt terrazzo (ước tính).']],
  note: 'Ke kệ và quầy bắt vào tường gạch bằng tắc kê thép. Rèm cửa sổ gần bếp từ: chỉ dùng vải chống cháy, cuốn lên khi nấu.', replaces: ['Bếp · vật liệu, thiết bị, đèn'] });

},

// ================================================================ 04
'04': () => {
// Tường trục B kem; một dải ba sọc cam – mù tạt – két rộng 750 chạy từ gầm thang lên, lượn hai lần rồi cuộn thành mặt trời Ø2 100 ở tum. Chùm 18 cầu sữa xoắn từ giếng trời.
const L = STY.lib, M4 = K.M, nc4 = nc, Gs = st => G[Math.min(st, 3)];
const stone4 = K.std({ color: '#171618', roughness: 0.28 }), dark4 = L.teakD;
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
  if (st === 1) { sk4(8120, 10000, 3916, 3920, za, zb, M4.p1); sk4(10000, xr, 3916, 3920, FL4(1).zc2 - 60, zb, M4.p1); sk4(10000, xr, 3916, 3920, za, FL4(1).zc2 - 60, dark4); } else sk4(8120, xr, 3916, 3920, za, zb, M4.p1);                                       // mảng vữa khoáng liền 4 tầng
  if (st > 1) Q4[st].push(() => K.box(8124, st === 4 ? 10968 : 10868, 3913, 3917, LV[st] + 16, LV[st] + 24, M4.walnutH, nc4));   // nẹp đồng 8 mm = khe co giãn tại cốt sàn
}
for (const st of [2, 3, 4]) { s4 = st;                                           // tường trước x 8 120, tường sau x 10 870
  sk4(st === 4 ? 8119 : 8120, 8122, 1270, 3916, st === 2 ? 3240 : LV[st], st === 4 ? ZC4 : LV[st + 1], M4.p1);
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
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.on('tuongthang', () => K.item('Vữa khoáng + sơn lòng thang', () => Q4[st].forEach(f => f()))); K.on('tuongngan', () => K.item('Sơn P1 hành lang', () => S4[st].forEach(a => K.skin(...a)))); }

// ---------------------------------------------------------------- 3. SÀN, LEN, BỤNG THANG
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.floor(st, 8120, 10970, 100, st === 1 ? 3920 : 1270, M4.floorT1);
  K.on('san', () => K.item('Len chân tường óc chó 70', () => { const F = K.F(st);
    K.box(8120, 10970, 102, 114, F, F + 70, M4.walnutH, nc4);
    if (st > 1) K.box(10956, 10968, st === 4 ? 1175 : 1125, 1268, F, F + 70, M4.walnutH, nc4);
    if (st === 4) K.box(8121, 8133, 1175, 1270, F, F + 70, M4.walnutH, nc4); })); }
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


// ================= DẢI BA SỌC: tim dải (x, z), nửa rộng 375; mặt y 3 916 → 3 911
{ const XL = 8870, XR = 10220, Rr = (XR - XL) / 2, zc = 11900, path = []; let z = -20; const up = (x, a, b) => { for (let q = a; q < b; q += 60) path.push([x, q, 0, 1]); };
  const sBend = (x0, x1, z0) => { const s = Math.sign(x1 - x0), n = 28; for (let i = 0; i <= n; i++) { const t = Math.PI / 2 * i / n; path.push([x0 + s * Rr * (1 - Math.cos(t)), z0 + Rr * Math.sin(t), s * Math.sin(t), Math.cos(t)]); } for (let i = 1; i <= n; i++) { const t = Math.PI / 2 * i / n; path.push([x0 + s * Rr * (1 + Math.sin(t)), z0 + Rr * (2 - Math.cos(t)), s * Math.cos(t), Math.sin(t)]); } };
  up(XL, -20, 2560); sBend(XL, XR, 2560); up(XR, 2560 + 2 * Rr, 6260); sBend(XR, XL, 6260); up(XL, 6260 + 2 * Rr, zc); path.push([XL, zc, 0, 1]);
  const cs = ['#cb612c', '#cf9136', '#2f6f70'].map(h => K.paintMat(h)), Y = 3911.5, fl = q => q < LV[2] ? 1 : q < LV[3] ? 2 : 3;
  for (const g of [1, 2, 3]) { cur = G[g]; K.on('tuongthang', () => K.item('Dải ba sọc sơn tường', () => cs.forEach((m, k) => { const a = -375 + k * 252, b = a + 246, P = [], N = [], U = [], I = [];
    const quad = (p, q) => { const i = P.length / 3; for (const [u, o] of [[p, a], [p, b], [q, a], [q, b]]) { const x = u[0] + u[3] * o, h = u[1] - u[2] * o, v = V3([x, Y, h]); P.push(v.x, v.y, v.z); const n = V3([0, -1, 0]).normalize(); N.push(n.x, n.y, n.z); U.push(x, h); } I.push(i, i + 2, i + 1, i + 1, i + 2, i + 3); };
    for (let i = 0; i < path.length - 1; i++) if (fl((path[i][1] + path[i + 1][1]) / 2) === g) quad(path[i], path[i + 1]); if (!I.length) return;
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ge.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); ge.setIndex(I); add(ge, m, nc); }))); }
  cur = G[3]; K.on('tuongthang', () => K.item('Mặt trời cuộn Ø2 100', () => { const cx = XL + Rr; [[1050, cs[0]], [804, M4.p1], [798, cs[1]], [552, M4.p1], [546, cs[2]], [300, M4.p1], [294, cs[0]]].forEach(([r, m], i) => K.ext('y', L.circ(cx, zc, r, 72), 3911 - i * 0.6, 3912, m, [], nc)); })); }
// ================= TRẦN, ĐÈN HÀNH LANG: tấm viên thuốc hạ 60
for (const st of [1, 2, 3]) { cur = G[st]; const C = K.CL(st), F = K.F(st), r = RL4[st]; K.on('tran', () => K.box(8120, 10970, 102, 1274, C - 3, C - 1, M4.p2, nc4));
  const zp = L.ceilPanel(st, 8420, 10670, 330, 1050, { r: 359, drop: 60, k: 0.24 }); const xs = [8850, 9545, 10240]; L.dl(xs.map(x => [x, 690]), zp);
  for (const x of xs) K.rec(r, 'dl', { x, y: 690, txt: 'Ø92 viền đồng, 6 W 3 000 K, chống chói' }); K.rec(r, 'strip', { x: 9545, y: 690, txt: 'quanh tấm trần viên thuốc ≈ 5,3 m, 2 700 K' });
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
  K.item('Lưới teak khoét tròn 600 × 1 350', () => { const h = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) h.push(L.circ(9570 + (i - 1.5) * 144, 2145 + (j - 4) * 146, 61, 20)); K.ext('z', [[9276, 1476], [9864, 1476], [9864, 2814], [9276, 2814]], 13578, 13606, M4.walnut, h); });
});
K.on('den', () => K.item('LED hắt trần tum', () => K.box(8150, 10940, 3880, 3892, ZC4 - 12, ZC4 - 1, M4.led, nc4))); L.dl([[8900, 700], [10200, 700]], ZC4);
K.glow('y', 3911, -1, 8125, 10965, 13560 - K.F(4) - 2600, 13560 - K.F(4), { k: 0.2, st: 4 });
for (const x of [8900, 10200]) K.rec('tum', 'dl', { x, y: 700, txt: 'Ø92 IP54, 6 W 3 000 K' }); K.rec('tum', 'strip', { x: 9545, y: 3886, txt: 'quét mặt trời ba sọc từ trần tum, 2,8 m, 10 W/m 2 700 K' }); K.light(9545, 2100, 12900, { i: 2.2, d: 6.5 });
// ================= CHÙM 18 CẦU SỮA
{ const RY = [1650, 1846, 2042, 2238, 2434, 2630], pts = [], zBar = 13440; RY.forEach((y, j) => [-152, 0, 152].forEach(dx => pts.push([9545 + dx + (j % 2 ? 18 : -18), y])));
  pts.sort((p, q) => Math.atan2((p[1] - 2140) / 2, p[0] - 9545) - Math.atan2((q[1] - 2140) / 2, q[0] - 9545)); const ord = [...pts.filter((_, i) => i % 2 === 0), ...pts.filter((_, i) => i % 2)], zs = ord.map((_, i) => 12650 - i * 595 + K.R(-70, 70)), rr = i => [112, 78, 95, 62, 105, 84][i % 6];
  const opB = L.opal.clone(); opB.emissiveIntensity = 0.95; const glob = new THREE.SphereGeometry(1, 20, 13), cg = new THREE.CylinderGeometry(0.5, 0.75, 1, 16), dg = new THREE.CylinderGeometry(0.5, 0.5, 1, 32), amb = K.std({ color: '#e0a44c', roughness: 0.3, emissive: '#e08a24', emissiveIntensity: 0.5 });
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? zBar : LV[g + 1]; K.on('den', () => K.item('Chùm 18 cầu sữa', () => { const cab = [], op = [], am = [], cap = [], dsk = [];
    ord.forEach(([x, y], i) => { const r = rr(i), top = zs[i] + 2 * r, a = Math.max(top, lo); if (a < hi) cab.push({ p: [x, y, (a + hi) / 2], s: [4, hi - a, 4] }); if (zs[i] >= lo && zs[i] < hi) { (i % 6 === 3 ? am : op).push({ p: [x, y, zs[i] + r], s: [r, r, r] }); cap.push({ p: [x, y, top + 12], s: [44, 44, 44] }); dsk.push({ p: [x, y, top + 40], s: [r * 1.05, 9, r * 1.05] }); } });
    if (cab.length) K.inst(K.UNIT, M4.black, cab, false); if (op.length) K.inst(glob, opB, op, false); if (am.length) K.inst(glob, amb, am, false); K.inst(cg, M4.brass, cap, false); K.inst(dg, M4.walnutH, dsk, false); })); }
  cur = G[3]; K.on('den', () => K.item('Khung treo + tời điện', () => { K.ext('z', L.rrect(9285, 9805, 1590, 2690, 240, 12), zBar, zBar + 22, M4.brass, [L.rrect(9309, 9781, 1614, 2666, 216, 12)]); for (const y of RY) K.box(9300, 9790, y - 5, y + 5, zBar + 4, zBar + 18, M4.brass); for (const x of [9320, 9770]) for (const y of [1846, 2434]) K.box(x - 2, x + 2, y - 2, y + 2, zBar + 18, 13575, M4.black, nc4); K.box(8600, 9000, 900, 1200, ZC4 - 2, ZC4, M4.p1, nc4); }));
  K.rec('thang1', 'pendant', { x: 9545, y: 2140, txt: 'chùm 18 cầu sữa Ø124 – 224, 18 × 2,5 W 2 700 K, khung hạ bằng tời điện' }); }
// ================= TỦ GẦM THANG: cánh màu, đĩa đồng, hốc tròn
cur = G[1]; LAYER = 'tugam';
{   const F = K.F(1), { z0, R, zc1, soff } = FL4(1), k = R / T, PL = F + 90, cn1 = zc1 - TS - 34;
  const topA = x => x <= xB ? cn1 : zc1 - soff - 34 + (x - xB) * k, topB = y => y >= yL ? cn1 : z0 - soff - 34 + (y - yS) * k;
  const pan = (a, b, z, top, br, zt) => { const xs = [a, ...[br].filter(v => v > a && v < b), b]; return [[a, z], [b, z], ...xs.reverse().map(v => [v, zt ?? top(v)])]; };

  const yD = (x, y0, y1, z, r, m) => { const o = K.cyl(0, 0, 0, y1 - y0, r, m, { seg: 40 }); o.rotation.x = Math.PI / 2; o.position.copy(V3([x, (y0 + y1) / 2, z])); return o; };
  one('Tủ gầm thang A, B', () => { K.item('A', () => { const Y = 3220, cx = 9755, cz = F + 1250, r = 188; K.box(8150, 10000, Y + 50, 3900, F, PL, dark4);
    K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), Y + 21, 3560, dark4, [L.circ(cx, cz, r + 6, 40)]); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), 3560, 3900, dark4);
    K.ext('y', pan(9004, 9500, PL + 3, x => topA(x) - 8, xB), Y, Y + 20, L.lac('kem')); K.ext('y', pan(9504, 9998, PL + 3, x => topA(x) - 8, 0), Y, Y + 20, M4.walnut, [L.circ(cx, cz, r, 48)]);
    K.ext('y', L.circ(cx, cz, r + 16, 56), Y - 10, Y + 4, M4.brass, [L.circ(cx, cz, r, 56)]); K.ext('y', L.circ(cx, cz, r + 5, 48), Y + 4, 3545, L.teakD, [L.circ(cx, cz, r, 48)]); K.ext('y', L.circ(cx, cz, r + 4, 48), 3540, 3546, L.lac('ket'), [], nc4);
    K.box(cx - 150, cx + 150, Y + 24, 3540, cz - 112, cz - 98, M4.walnutH); yD(9560, Y - 6, Y, F + 620, 40, M4.brass); yD(9440, Y - 6, Y, F + 900, 40, M4.brass); L.vase(9700, 3380, cz - 98, 'gourd', 'cam', 0.85); L.vase(9835, 3400, cz - 98, 'bowl', 'mutat', 0.6); });
  K.item('B', () => { const X = 9000, h1 = F + 470, xp = (p, m) => K.ext('x', p, X - 20, X, m); K.box(8150, X - 50, 2070, 3200, F, PL, dark4); K.ext('x', pan(2060, 3200, PL, y => topB(y) - 4, yL), 8140, X - 21, dark4); K.box(8140, X, 2040, 2060, F, topB(2040) - 8, M4.walnut);
    xp(pan(2062, 2628, PL + 3, y => topB(y) - 8, yL), M4.walnut); K.box(X - 20, X, 2632, 3198, PL + 3, h1, L.lac('mutat')); xp(pan(2632, 3198, h1 + 4, y => topB(y) - 8, yL), L.lac('kem')); for (const [y, z] of [[2560, F + 330], [2915, F + 285], [2700, F + 560]]) discX(X, X + 6, y, z, 40, M4.brass); }); });
  K.glow('y', 3540, -1, 9580, 9930, 1075, 1430, { k: 0.6, type: 'pool' });
  K.on('den', () => K.item('LED chân tủ', () => { K.box(9000, 10000, 3264, 3269, F + 70, F + 78, M4.led, nc4); K.box(8951, 8956, 2080, 3190, F + 70, F + 78, M4.led, nc4); }));
  K.glow('z', F + 3, 1, 8900, 9330, 1950, 3350, { type: 'pool', k: 0.26 }); K.glow('z', F + 3, 1, 9050, 10050, 3030, 3330, { type: 'pool', k: 0.26 }); K.rec('thang1', 'strip', { x: 9500, y: 3266, txt: 'LED chân tủ, 2,2 m, 5 W/m 2 700 K, cảm biến' }); }
// ================= TRANH, KỆ, ĐỒ TREO (mặt tường y 102)
LAYER = 'noithat'; const art = (st, x0, x1, h0, h1, k, o) => { cur = Gs(st); wallA.push(); L.art('y', 102, 1, x0, x1, K.F(st) + h0, K.F(st) + h1, k, o); };
art(1, 8800, 10300, 1120, 2060, 'boom', { name: 'Tranh boomerang 1 500 × 940' });
const deep = (st, k) => K.item('Tranh', () => { const F = K.F(st); L.art('y', 120, 1, 9030, 9570, F + 1230, F + 1970, k, { name: 'Tranh bản lề che tủ điện 540 × 740' }); K.item('Hộp khung tranh che tủ điện', () => { for (const q of [[9030, 9042, 1230, 1970], [9558, 9570, 1230, 1970], [9042, 9558, 1230, 1242], [9042, 9558, 1958, 1970]]) K.box(q[0], q[1], 102, 122, F + q[2], F + q[3], M4.walnut); }); });

cur = G[2]; one('Tranh che tủ điện, gương mặt trời, console', () => { deep(2, 'arch'); L.sunburst('y', 102, 1, 10080, K.F(2) + 1640, { R: 300, n: 32 }); { const F = K.F(2), z = F + 740; K.item('Kệ console 3 hộc 1 140 × 165', () => { for (const x of [9080, 10120]) L.leg([x, 245, F + 3], [x, 225, z], 10, 17); K.box(9030, 10170, 104, 262, z, z + 20, M4.walnutH); K.box(9030, 10170, 104, 262, z + 130, z + 152, M4.walnutH); for (const x of [9030, 9403, 9777, 10148]) K.box(x, x + 22, 104, 262, z + 20, z + 130, M4.walnut); K.box(9052, 10148, 104, 240, z + 20, z + 130, L.teakD);
    [[9054, 9401, 'cam'], [9427, 9775, 'kem'], [9801, 10146, 'mutat']].forEach(([a, b, c]) => { K.box(a, b, 240, 258, z + 23, z + 127, L.lac(c)); yB((a + b) / 2, z + 75); }); L.books(9200, 184, z + 152, ['ket', 'kem', 'cam'], { w: 210, d: 130 }); L.vase(9990, 184, z + 152, 'bottle', 'ket', 0.9); L.vase(9860, 184, z + 152, 'gourd', 'mutat', 0.65); }); } });
function yB(x, z) { discY(x, 258, 266, z, 15, K.M.brass, 20); }
cur = G[3]; one('Tranh che tủ điện, đồng hồ bi Ø500', () => { deep(3, 'pods'); L.ballClock('y', 102, 1, 10050, K.F(3) + 1650, { R: 250 }); });
cur = G[3]; one('Móc treo bi màu, nón cói', () => { const F = K.F(4); L.hangAll('y', 102, 1, 9050, 10050, F + 1660, { n: 6 }); K.item('Nón cói, khăn', () => { const hat = add(new THREE.LatheGeometry([[0, 105], [70, 100], [86, 60], [92, 14], [150, 6], [205, 0], [205, -4], [90, 6]].map(([a, b]) => new THREE.Vector2(a * S, b * S)), 36), Object.assign(K.fabric('#e3c384', 14).clone(), { side: THREE.DoubleSide })); hat.rotation.x = Math.PI / 2 - 0.12; hat.position.copy(V3([9192, 215, F + 1640])); L.round(9710, 9850, 175, 200, F + 1130, F + 1695, 12, L.fab('mutat')); }); });
cur = G[1]; { const z = L.pot(9350, 1600, { r: 165, h: 460, col: 'mutat' }); K.plant(9350, 1600, z - 10, { h: 760, r: 250, kind: 'fan', n: 32, l: [0.14, 0.28] }); }
L.done();
K.view(4, 'Mặt trời ở tum', 8620, 560, [9750, 3916, 1250]);
K.view(1, 'Nhìn lên lòng thang', 9900, 1500, [9400, 2700, 4730]);
K.view(2, 'Sảnh thang tầng 2', 10800, 420, [8950, 2100, 1250]);
K.view(1, 'Tủ gầm thang', 10150, 1350, [9350, 3220, 900]);
K.spec({ title: 'Hồ sơ · Cầu thang', style: 'Một dải ba sọc cam, mù tạt, két chạy từ gầm thang lên và cuộn thành mặt trời ở tum; chùm 18 cầu sữa rơi giữa lòng thang.',
  palette: [['P1 kem', '#f4ead8', 'tường thang, hành lang'], ['Cam cháy', '#cb612c', 'sọc ngoài, tâm mặt trời'], ['Mù tạt', '#cf9136', 'sọc giữa, ngăn kéo gầm thang'], ['Xanh két', '#2f6f70', 'sọc trong'], ['W1 teak', '#a5683c', 'tủ, len, lưới giếng trời, tay vịn'], ['Terrazzo kem', '#e8dcc6', 'sàn sảnh, hành lang'], ['Đồng', '#b98d4b', 'khung treo, đĩa tay nắm']],
  rows: [['Sàn', 'Terrazzo kem 600 × 600 ở sảnh tầng 1 và hành lang 1 170. Bậc, chiếu nghỉ giữ Black Galaxy.'], ['Dải ba sọc', 'Tường trục B, rộng 750 = 3 sọc 246, khe kem 6, lượn hai lần bán kính 675, kết bằng mặt trời Ø2 100 tâm +11 900. Sơn mờ lau được, phối theo mẫu; căng dây, dán băng, kẻ từ giàn giáo lòng thang.'], ['Tường còn lại', 'P1 #f4ead8 mờ, bụng thang P2. Nẹp teak 8 tại cốt sàn trùng khe co giãn.'], ['Trần', 'Tầng 1 – 3: tấm viên thuốc 2 250 × 720 hạ 60, viền teak, khe hắt sáng. Tum: thạch cao chống ẩm đáy cao 2 990.'], ['Len chân', 'Hành lang teak 70 × 12; dọc bậc đá đen 60 × 8 cắt theo bậc.'], ['Giếng trời', 'Lỗ 600 × 1 350, kính dán an toàn; lưới 36 lỗ tròn Ø122 bằng nhôm sơn vân teak dày 28, tháo được từ dưới.'], ['Chùm đèn', '18 cầu Ø124 – 224, trong đó 3 cầu hổ phách, đĩa teak và chụp đồng; thả từ ≈ +12 650 xuống +2 500. Khung bo tròn 520 × 1 100, hạ bằng tời điện, nắp thăm 400 × 300. Nên dùng nhựa opal hoặc thuỷ tinh dán màng.'], ['Tủ gầm thang A', '1 860 × 700: cánh cao vát kem, cánh teak có hốc tròn Ø376 viền đồng, đĩa đồng Ø80 làm tay nắm.'], ['Tủ gầm thang B', '860 × 1 140: cánh vát teak để giày, ngăn kéo mù tạt, cánh vát kem.'], ['Tranh, kệ', 'T1 tranh 1 500 × 940. T2, T3 tranh 540 × 740 bản lề che tủ điện. T2 kệ console 3 hộc sâu 165, lối đi còn ≈ 1 000; gương mặt trời Ø600. T3 đồng hồ bi Ø500. Tum móc bi màu.'], ['Đèn', '18 × 2,5 W 2 700 K; downlight 6 W 3 000 K; LED 24 V 2 700 K quanh tấm trần, dưới chiếu nghỉ, chân tủ. Đèn rọi bậc giữ nguyên.'], ['Bảo trì · chi phí', 'Hạ chùm đèn lau 6 tháng/lần, kiểm cáp mỗi năm. Sơn thấp – trung bình; chùm đèn, tời, giếng trời cao (ước tính).']],
  note: 'Khung treo bắt vào dầm bê tông, có cáp an toàn độc lập; kỹ sư kiểm tải. Giàn giáo lòng thang dùng một lần cho trần, sơn sọc, kính và đèn. Tranh che tủ điện mở được 90°, dán nhãn "Tủ điện".', replaces: ['Tủ gầm thang tầng 1'] });

},

// ================================================================ 08
'08': () => {
// Dải 600 sát lan can (x 1 110 → 1 710) để trống; cánh mở phía trục A thông thoáng. Màu: MÙ TẠT phẳng trên mảng tường quanh cửa. Sàn ô cờ kem – đất nung.
LAYER = 'noithat'; const L = STY.lib, M = K.M, WAL = M.walnut, BLK = M.black, MU = L.paint('mutat'), GRATE = K.std({ color: '#6a655d', roughness: 0.45, metalness: 0.5 });
const chk = pat({ w: 200, n: 6, kind: 'check', bg: '#eadcc0', fg: '#b3694a', grout: '#cdbb9a', rough: 0.82 }), terT = L.terrazzo({ tile: 900, max: 26, rough: 0.5 });
const disc3 = (y, s, st, F) => K.item('Mặt trời gốm Ø' + 2 * s, () => L.onWall('y', y, -1, 2030, F + 1720, () => { for (const [r, c, a, b] of [[s, 'cam', 4, 16], [s * 0.74, 'kem', 10, 20], [s * 0.7, 'mutat', 12, 26], [s * 0.42, 'kem', 20, 30], [s * 0.38, 'ket', 22, 36]]) discY(0, a, b, 0, r, L.lac(c), 56); }));
// ghế Acapulco: khung quả lê, dây căng tụ về tâm; mặt trước +y cục bộ
const acapulco = (x, y, rot, st, T, col) => { L.contact(st, x - 260, x + 260, y - 240, y + 240, 0.4, 14); const W = 335, cm = L.lac(col); K.item('Ghế Acapulco 670 × 700', () => L.at(x, y, T, rot, () => {
  const rim = t => { const a = t * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), up = (1 + s) / 2; return [c * W * (1 - 0.16 * up * up + 0.02), 330 - 640 * up + 30 * Math.sin(Math.PI * up), 400 + 400 * up ** 1.35]; };       // s = −1 mép trước, +1 đỉnh tựa
  const hub = t => { const a = t * 2 * Math.PI; return [Math.cos(a) * 52, -40 - Math.sin(a) * 42, 292 + 18 * Math.sin(a)]; };
  const Rm = Array.from({ length: 40 }, (_, i) => rim(i / 40)); K.tube(Rm, 10, BLK, { seg: 90, closed: true }); K.tube(Array.from({ length: 16 }, (_, i) => hub(i / 16)), 8, BLK, { seg: 24, closed: true });
  const it = []; for (let i = 0; i < 62; i++) { const p = rim(i / 62), q = hub(i / 62), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 - 34]; for (const [a, b] of [[p, m], [m, q]]) { const d = V3([a[0] - b[0], a[1] - b[1], a[2] - b[2]]), l = d.length() / S; it.push({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], s: [7, l, 7], q: new THREE.Quaternion().setFromUnitVectors(UPV, d.normalize()) }); } } K.inst(new THREE.CylinderGeometry(0.5, 0.5, 1, 5), cm, it);
  for (const [a, b, u, v] of [[-245, 250, -40, -30], [245, 250, 40, -30], [0, -300, 0, -70]]) K.tube([[a, b, 6], [(a + u) / 2, (b + v) / 2, 160], [u, v, 288]], 9, BLK, { seg: 10 }); K.tube([[-245, 250, 8], [245, 250, 8], [0, -300, 8]], 8, BLK, { seg: 30, closed: true }); const f0 = rim(0.75); K.tube([[-245, 250, 8], [-150, 315, 230], [f0[0] - 120, f0[1] - 6, f0[2] + 2]], 8, BLK, { seg: 10 }); K.tube([[245, 250, 8], [150, 315, 230], [f0[0] + 120, f0[1] - 6, f0[2] + 2]], 8, BLK, { seg: 10 }); })); };
for (const st of [2, 3]) {
  const F = K.F(st), T = F + 11, r = st === 2 ? 'bc2' : 'bc3', [d0, d1, dh] = st === 2 ? [634, 3334, 2180] : [755, 3265, 2430], H = K.CL(st) - F;
  cur = G[st]; LAYER = 'noithat'; K.wipe(st, 1000, 2400, 100, 3920, ['noithat']); K.relight(r, st, 1000, 2400, 100, 3920); cur = G[st];
  { const m = K.on('san', () => K.box(1200, 2400, 100, 3920, F + 8, T, chk, nc)), uv = m.geometry.attributes.uv, sg = V3([0, 1, 0]).z > 0 ? 1 : -1; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) - 110 * sg); }
  K.on('san', () => K.item('Rãnh thu nước khe hẹp 70', () => { K.box(1130, 1200, 100, 3920, F + 8, F + 8.6, K.std({ color: '#0d0d0d', roughness: 1 }), nc); for (const [x, w] of [[1130, 11], [1147, 11], [1164, 11], [1181, 11], [1194, 6]]) K.box(x, x + w, 100, 3920, F + 8, T, GRATE, nc); }));
  L.walls(st, [['x', 2400, -1, 100, 3920, 11, H, MU, [[d0, d1, 0, dh]]]], 'Mảng tường mù tạt');
  K.on('cua', () => K.item('Nẹp cửa vân teak 60', () => { K.box(2380, 2438, d0 - 52, d0 + 8, F + 11, F + dh + 52, WAL); K.box(2380, 2438, d1 - 8, d1 + 52, F + 11, F + dh + 52, WAL); K.box(2380, 2438, d0 + 8, d1 - 8, F + dh - 8, F + dh + 52, M.walnutH); }));
  K.item('Len chân đất nung 80', () => skirtM(F, [['x', 2396, -1, 100, d0 - 52], ['x', 2396, -1, d1 + 52, 3920]], 80, 10, L.lac('#a8755a'), 11));
  L.dl([[1450, 1000], [1450, 3020]], K.CL(st)); for (const y of [1000, 3020]) K.rec(r, 'dl', { x: 1450, y, txt: '7 W 3 000 K, IP44, viền đồng' });
  const ya = st === 2 ? 344 : 404, yb = st === 2 ? 3640 : 3610; for (const y of [ya, yb]) { globeWall('x', 2396, -1, y, F + 1980, 80); K.rec(r, 'wall', { x: 2330, y, txt: 'cầu sữa Ø160 IP65, 5 W 2 700 K' }); K.glow('x', 2394, -1, y - 260, Math.min(3918, y + 260), 1350, 2650, { type: 'pool', k: 0.45, st }); }
  cur = G[st]; LAYER = 'noithat';
  // góc trục A: chậu trên kiềng teak
  { const o = [], z = L.pot(2130, 340, { st, lift: 8, r: 175, h: 520, col: st === 2 ? 'cam' : 'ket' }); if (st === 2) K.plant(2130, 345, z - 10, { h: 950, r: 215, kind: 'fan', n: 60, l: [0.18, 0.36] }); else { bush(o, 2130, 340, z + 60, 230, 620, 300, { len: 75, asp: 0.42 }); K.tube([[2130, 340, z - 10], [2140, 335, z + 250], [2125, 345, z + 420]], 12, K.std({ color: '#6d5a44', roughness: 0.95 }), { seg: 8 }); }
    const z2 = L.pot(1850, 260, { st, lift: 8, r: 105, h: 300, col: 'kem' }); tuft(o, 1850, 260, z2 - 8, 330, 40, { w: 18, spread: 0.7, l: [0.28, 0.44] }); K.inst(leafG(), M.leaf, o); }
}
// ================= T2: hai ghế Acapulco + bàn terrazzo
{ const st = 2, F = K.F(2), T = F + 11; cur = G[2]; LAYER = 'noithat';
  acapulco(2045, 2330, 14, 2, T, 'cam'); acapulco(2045, 3290, 166, 2, T, 'kem');
  L.contact(2, 1980, 2220, 2690, 2930, 0.4, 14); K.item('Bàn terrazzo Ø340 cao 430', () => { const x = 2160, y = 2810; for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; L.leg([x + Math.cos(a) * 165, y + Math.sin(a) * 165, T], [x + Math.cos(a) * 50, y + Math.sin(a) * 50, T + 400], 9, 15); } L.disc(x, y, T + 398, T + 412, 160, WAL); L.disc(x, y, T + 412, T + 430, 170, terT); });
  K.item('Cốc, bình trên bàn', () => { const z = T + 430; L.vase(2190, 2860, z, 'gourd', 'ket', 0.62); for (const [y, c] of [[2740, 'cam'], [2800, 'kem']]) K.lathe(2100, y, z, [[0, 0], [24, 0], [32, 34], [33, 62], [29, 62], [26, 10], [0, 10]], L.lac(c), 22); });
  disc3(3918, 270, 2, F); { const z = L.pot(2225, 3765, { st, lift: 8, r: 105, h: 330, col: 'mutat' }), o = []; tuft(o, 2225, 3765, z - 8, 520, 20, { w: 44, spread: 0.24, l: [0.22, 0.38] }); K.inst(leafG(), M.leaf, o); } }
// ================= T3: ghế băng thanh teak có tựa + bàn nấm
{ const st = 3, F = K.F(3), T = F + 11; cur = G[3]; LAYER = 'noithat'; const y0 = 2060, y1 = 3240, x0 = 1850, x1 = 2360;
  L.contact(3, x0, x1, y0, y1, 0.4, 14); K.item('Ghế băng thanh teak 1 180 × 510', () => { for (const y of [y0 + 170, y1 - 170]) { for (const [a, b] of [[x0 + 30, x0 + 90], [x1 - 30, x1 - 100]]) L.leg([a, y, T], [b, y, T + 330], 11, 19); K.box(x0 + 60, x1 - 60, y - 14, y + 14, T + 328, T + 352, BLK); L.leg([x1 - 100, y, T + 345], [x1 - 6, y, T + 800], 14, 11, WAL, false); }
    for (let i = 0; i < 9; i++) K.box(x0 + i * 52, x0 + i * 52 + 36, y0, y1, T + 352, T + 380, M.walnutH); for (const z of [560, 660, 760]) K.box(x1 - 62 + (z - 560) * 0.2, x1 - 40 + (z - 560) * 0.2, y0 + 40, y1 - 40, T + z, T + z + 44, M.walnutH);
    const m = L.fab('kem'); for (let i = 0; i < 2; i++) { const a = y0 + 12 + i * 580; L.round(x0 + 6, x1 - 80, a, a + 574, T + 380, T + 460, 30, m); } });
  K.item('Gối ghế băng', () => { L.place(L.pad(420, 400, 140, L.fab('cam'), { c: 0, pow: 0.55, n: 12 }), 2205, 2330, T + 640, 1.2, Math.PI / 2 * (V3([0, 1, 0]).z > 0 ? -1 : 1)); L.place(L.pad(420, 400, 140, L.fab('ket'), { c: 0, pow: 0.55, n: 12 }), 2205, 2930, T + 640, 1.2, Math.PI / 2 * (V3([0, 1, 0]).z > 0 ? -1 : 1)); });
  L.contact(3, 1930, 2230, 3420, 3720, 0.4, 14); K.item('Bàn nấm Ø400 cao 520', () => { K.lathe(2090, 3570, T, [[0, 0], [140, 0], [142, 8], [60, 30], [26, 90], [20, 260], [28, 430], [70, 496], [0, 500]], L.lac('kem'), 40); L.disc(2090, 3570, T + 498, T + 520, 200, terT); });
  K.item('Cốc, sách', () => { const z = T + 520; L.books(2100, 3620, z, ['ket', 'cam'], { w: 190, d: 135 }); K.lathe(2020, 3490, z, [[0, 0], [24, 0], [32, 34], [33, 62], [29, 62], [26, 10], [0, 10]], L.lac('mutat'), 22); });
  L.sunburst('y', 3918, -1, 2030, F + 1720, { R: 300, n: 32, name: 'Mặt trời kim loại ngoài trời Ø600' }); }
cur = G[2]; K.light(1720, 3250, K.F(2) + 1250, { i: 1.1, d: 3.6 }); K.light(1720, 850, K.F(2) + 1300, { i: 0.9, d: 3.4 }); cur = G[3]; K.light(1720, 3150, K.F(3) + 1250, { i: 1.1, d: 3.6 }); K.light(1720, 900, K.F(3) + 1300, { i: 0.9, d: 3.4 });
L.done();
K.view(2, 'Ban công T2 · Acapulco', 1330, 800, [2120, 3000, 750]);
K.view(3, 'Ban công T3 · ghế băng', 1340, 960, [2120, 3000, 760]);
K.view(2, 'T2 · nhìn về góc cây', 1500, 3300, [2150, 700, 850]);
K.spec({ title: 'Hồ sơ · Ban công tầng 2 + 3', style: 'Hiên nắng thập niên 60: mảng tường mù tạt, sàn ô cờ, ghế Acapulco ở tầng 2 và ghế băng thanh teak ở tầng 3.',
  palette: [['Mù tạt', '#cf9136', 'tường quanh cửa T2, T3'], ['Kem', '#eadcc0', 'ô sáng sàn'], ['Đất nung', '#b3694a', 'ô đậm sàn'], ['W1 teak', '#a5683c', 'nẹp cửa, ghế băng, kiềng chậu'], ['Cam cháy', '#cb612c', 'dây ghế, chậu, gối'], ['Xanh két', '#2f6f70', 'chậu, gối'], ['Nâu than', '#2a2624', 'khung ghế']],
  rows: [['Sàn', 'Gạch xi măng nhám 200 × 200 ô cờ kem và đất nung, R11, ron 4, dốc 1,5 % ra lan can. Sát cửa thấp hơn trong nhà ≥ 20.'], ['Thoát nước', 'Rãnh khe hẹp 70 sát chân lan can, ≥ 2 phễu và một lỗ tràn. Chống thấm 2 lớp lên chân tường 300, ngâm thử 24 h.'], ['Tường quanh cửa', 'Sơn ngoài trời mù tạt #cf9136 mờ, phối theo mẫu, chọn dòng bền tia UV. Len đất nung 80. Lan can, tường bên, trần giữ theo mặt tiền.'], ['Cửa', 'Giữ cửa lùa. Nẹp nhôm vân teak 60. Lối ra phía trục A không đặt đồ. Thêm chốt trẻ em cao ≥ 1 500.'], ['T2', '2 ghế Acapulco 670 × 700, khung thép sơn tĩnh điện, dây nhựa cam và kem; bàn terrazzo Ø340 cao 430. Mặt trời gốm Ø540 trên tường bên.'], ['T3', 'Ghế băng thanh teak 1 180 × 510, ngồi cao 460, tựa 800; bàn nấm Ø400 cao 520; mặt trời kim loại Ø600.'], ['Khoảng an toàn', 'Mọi món cách mặt trong lan can ≥ 580 – 600; lối đi trước ghế ≈ 600.'], ['Cây, chậu', 'Chậu sứ Ø350, Ø210 trên kiềng teak: bàng Singapore (T2), nguyệt quế (T3), cỏ lan chi, lưỡi hổ. Tưới tay hoặc nhỏ giọt Ø8.'], ['Đèn', 'Mỗi tầng 2 downlight 7 W 3 000 K IP44 và 2 đèn tường cầu sữa 5 W 2 700 K IP65. Giữ ổ IP66.'], ['Bảo trì · chi phí', 'Vệ sinh rãnh mỗi tháng, dầu teak 3 – 4 tháng/lần ở ngoài trời. Mức chi phí: thấp – trung bình (ước tính).']],
  note: '<b>An toàn trẻ nhỏ:</b> ghế, bàn, chậu có thể bị kéo ra để trèo: neo dây vào chân tường, khoá cửa, không để trẻ ở ban công một mình. Mặt trời kim loại bắt 3 vít nở inox, chịu gió.', replaces: [] });

},

// ================================================================ 12
'12': () => {
// Mặt bằng: bồn cây viên thuốc sát hai tường · bàn tròn Ø1 100 + 4 ghế vỏ đúc dưới mái gấp zigzag · quầy nướng trục A · giếng trời có rào · góc trà tường két dưới mái · sân sau.
cur = G[3]; LAYER = 'tum4'; const L = STY.lib, M = K.M, R = K.R, F = K.F(4), Z = F + 10, N0 = nc;
// ---------------- dọn bản phác cũ (tường lan can nằm trong wallMesh nên không bị gỡ)
let nw = 0; for (const [a, b] of [[1112, 7930], [11160, 13808]]) {
  nw += K.wipe(4, a, b, 90, 3930, ['noithat']); nw += K.wipe(4, a, b, 90, 3930, ['bancong'], -50, 700); nw += K.wipe(4, a, b, 90, 3930, ['dien']);
  nw += K.relight('st', 4, a, b, 90, 3930, -50, 3400);
}
RC.st.ip = 0; RC.st.hv = 0;

const KETW = L.paint('ket'), KET = L.lac('ket'), KEM = L.lac('kem'), CAM = L.lac('cam'), MUT = L.lac('mutat'), TER = terOut(), BASE = L.lac('#a8755a'), mPlant = K.std({ color: '#eadfc8', roughness: 0.85 }), mOlive = KET, mSoil = K.std({ color: '#4a3a2c', roughness: 1 });
const mGravel = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#8f8373'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { const h = R(28, 40), s = R(8, 20), l = R(48, 78), r = R(3, 8); g.fillStyle = 'rgba(40,30,22,.4)'; const x = R(0, 512), y = R(0, 512); g.beginPath(); g.ellipse(x + 1, y + 2, r, r * 0.75, 0, 0, 7); g.fill(); g.fillStyle = `hsl(${h},${s}%,${l}%)`; g.beginPath(); g.ellipse(x, y, r, r * R(0.6, 0.9), R(0, 3), 0, 7); g.fill(); } const t = K.tx(c, 700); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.95 }); })();

const vine = (o, x0, x1, y, dy, z0, z1, n, seeds) => { for (let i = 0; i < n; i++) { const [cx, sp] = seeds[Math.floor(R(0, seeds.length))], v = R() ** 1.25, x = cx + (R() + R() - 1) * sp * (0.45 + 0.7 * v); if (x < x0 || x > x1) { continue; } const L = R(45, 82); o.push({ p: [x, y + dy * R(0, 70), z0 + (z1 - z0) * v], s: [L * 0.62, L, L * 0.6], q: qd(dy > 0 ? R(0.3, 2.8) : R(3.5, 5.9), R(1.1, 2.4)), c: lc([0.22, 0.29], [0.19, 0.38]) }); } };

// ================= NỀN
K.on('san', () => K.item('Sàn terrazzo nhám', () => { K.box(2900, 5400, 100, 3920, F, Z, TER, N0); K.box(5400, 6400, 100, 2920, F, Z, TER, N0); K.box(6400, 7919, 100, 3920, F, Z, TER, N0); K.box(1112, 2900, 100, 3920, F, Z - 4, mGravel, N0); K.box(11170, 13808, 100, 3920, F, Z, M.floorOut, N0); }));
K.item('Đĩa lát bước chân', () => { for (const [x, y, r, m] of [[1480, 1000, 330, KEM], [1560, 1900, 400, BASE], [2230, 1330, 390, MUT], [2420, 2150, 330, KEM], [1420, 2650, 250, MUT], [1480, 3300, 330, KEM]]) L.disc(x, y, Z - 6, Z, r, m === KEM ? TER : m); });
// sơn ngoài trời P1 mặt trong tường bên và mặt tường tum; len chân đá 100
const RUN = [[1112, 6300], [6500, 7919], [11170, 13808]];
for (const [a, b] of RUN) { K.skin(4, 'y', 100, 1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 100, 1, a, b, 10, 100, BASE, [], 10); }
K.on('tuongngan', () => K.item('Sơn ngoài trời, len đá', () => {
  for (const [a, b] of RUN) { K.skin(4, 'y', 3920, -1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 3920, -1, a, b, 10, 100, BASE, [], 10); }
  K.skin(4, 'x', 7919, -1, 0, 1225, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 7919, -1, 1225, 3820, 100, 3258, KETW);
  K.skin(4, 'x', 7919, -1, 200, 1225, 3030, 3258, M.p1); K.skin(4, 'x', 7919, -1, 3820, 4020, 100, 3030, M.p1);
  K.skin(4, 'x', 7919, -1, 1225, 3910, 10, 100, BASE, [], 10);
  K.skin(4, 'x', 11170, 1, 0, 4020, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 11170, 1, 1225, 3910, 10, 100, BASE, [], 10);
  K.skin(4, 'y', 3820, -1, 6300, 6500, 10, 3030, M.p1); }));
K.skin(4, 'y', 200, 1, 6300, 6500, 10, 3030, M.p1);
K.on('tran', () => K.box(6500, 7918, 200, 3820, 13826, 13830, M.p2, N0));

K.item('Nẹp cửa tum teak', () => { for (const [x, d] of [[7919, -1], [11170, 1]]) { const a = Math.min(x, x + d * 16), b = Math.max(x, x + d * 16); K.box(a, b, 215, 275, F + 10, F + 2240, M.walnut); K.box(a, b, 1175, 1235, F + 10, F + 2240, M.walnut); K.box(a, b, 275, 1175, F + 2180, F + 2240, M.walnutH); } });
// ================= VÁN ĐỨNG CHẮN AN TOÀN: ván 104, khe 56, đầu ván bo tròn, không thanh ngang phía trong
K.item('Ván đứng đầu tròn 1 800 / 2 100', () => { const run = (x0, x1, side, z1) => { const n = Math.round((x1 - x0) / 160), q = (x1 - x0) / n; for (let i = 0; i < n; i++) { const c = x0 + (i + 0.5) * q, p = [[c - 52, F + 180], [c + 52, F + 180]]; for (let k = 0; k <= 5; k++) { const t = Math.PI * k / 5; p.push([c + 52 * Math.cos(t), F + z1 - 52 + 52 * Math.sin(t)]); } K.ext('y', p, side ? 3880 : 118, side ? 3902 : 140, i % 6 === 3 ? MUT : KEM); } for (const z of [1230, z1 - 170]) K.box(x0, x1, side ? 3902 : 104, side ? 3916 : 118, F + z, F + z + 40, M.black); };
  run(1180, 6280, 1, 1800); run(1180, 3640, 0, 1800); run(3660, 6280, 0, 2100); run(6520, 7800, 0, 2100); run(6520, 7800, 1, 2700); run(11680, 13780, 0, 2100); run(11200, 13780, 1, 2100); });
// ================= MÁI GẤP ZIGZAG: khung thép + lưới che nắng căng, thoáng gió
const zx = [2860, 3390, 3920, 4450, 4980, 5510, 6040], zh = i => F + (i % 2 ? 2790 : 2500);
K.item('Khung mái gấp 3 180 × 3 780', () => { for (const x of [3000, 5270]) for (const y of [192, 3824]) { K.cyl(x, y, Z + 12, F + 2420, 34, M.black, { seg: 20 }); K.cyl(x, y, Z, Z + 12, 85, M.black, { seg: 24 }); } for (const y of [160, 3792]) K.box(2860, 6040, y, y + 64, F + 2410, F + 2480, M.walnutH);
  for (const y of [130, 1990, 3850]) for (let i = 0; i < 6; i++) K.bar([zx[i], y + 20, zh(i) - 12], [zx[i + 1], y + 20, zh(i + 1) - 12], 26, 34, M.black); for (let i = 1; i < 6; i += 2) for (const y of [192, 3824]) K.bar([zx[i], y, F + 2470], [zx[i], y, zh(i) - 10], 24, 24, M.black); });
K.item('Lưới che nắng gấp nếp két – kem', () => { for (let i = 0; i < 6; i++) { const m = L.fab([0, 3, 4].includes(i) ? 'ket' : '#f1e4c8', 20); K.ext('y', [[zx[i], zh(i)], [zx[i + 1], zh(i + 1)], [zx[i + 1], zh(i + 1) + 5], [zx[i], zh(i) + 5]], 110, 3910, m); } });
// ================= BỒN CÂY VIÊN THUỐC
const pill = (x0, x1, y0, y1, h) => { const r = (y1 - y0) / 2 - 1, o = L.rrect(x0, x1, y0, y1, r, 8), q = L.rrect(x0 + 30, x1 - 30, y0 + 30, y1 - 30, r - 29, 8), b = L.rrect(x0 + 60, x1 - 60, y0 + 60, y1 - 60, r - 59, 8); K.ext('z', b, Z, Z + 50, M.black); K.ext('z', o, Z + 50, F + h, mPlant, [q]); K.ext('z', q, F + h - 90, F + h - 50, mSoil, [], N0); };
K.item('3 bồn cây bo tròn', () => { pill(1725, 4110, 240, 640, 450); pill(1740, 2680, 2835, 3775, 500); pill(2890, 5360, 3300, 3775, 450); });
K.item('Cây tầng cao và thấp', () => { const o = [];
  for (let i = 0; i < 12; i++) { const x = 1880 + i * 185, k = i % 4; if (k === 0) tuft(o, x, 440, F + 395, 640, 18, { w: 58, spread: 0.42, l: [0.24, 0.4] }); else if (k === 2) tuft(o, x, 440, F + 395, 460, 30, { w: 17, l: [0.3, 0.48], hue: [0.17, 0.23] }); else bush(o, x, 440, F + 385, 125, 230, 42, { len: 82, asp: 0.55 }); }
  for (let i = 0; i < 12; i++) { const x = 3020 + i * 200, k = i % 3; if (k === 0) tuft(o, x, 3540, F + 395, 760, 20, { w: 64, spread: 0.4, l: [0.22, 0.38] }); else if (k === 1) bush(o, x, 3540, F + 385, 155, 300, 55, { len: 135, asp: 0.45 }); else { bush(o, x, 3540, F + 385, 130, 230, 45, { len: 66 }); for (let j = 0; j < 9; j++) o.push({ p: [x + R(-90, 90), 3540 + R(-90, 90), F + 385 + R(210, 290)], s: [40, 46, 24], q: qd(R(0, 6.28), R(0, 1.2)), c: K.hsl(R(0.04, 0.09), 0.75, R(0.5, 0.6)) }); } }
  for (let i = 0; i < 9; i++) { const a = i * 0.7; tuft(o, 2210 + Math.cos(a) * 330, 3305 + Math.sin(a) * 330, F + 445, 330, 16, { w: 19, spread: 0.8, l: [0.3, 0.46] }); }
  vine(o, 1760, 5300, 3870, -1, F + 420, F + 1700, 420, [[3050, 340], [4300, 380], [5150, 200]]); vine(o, 1800, 4050, 150, 1, F + 400, F + 1650, 240, [[2300, 300], [3500, 300]]); K.inst(leafG(), M.leaf, o); });
K.item('Cây sứ đại cao ≈ 2 500', () => { const bk = K.std({ color: '#9a8a74', roughness: 0.9 }), o = [], x = 2210, y = 3305, z = F + 440; const br = (p, a, t, l, d) => { const q = [p[0] + Math.cos(a) * Math.sin(t) * l, p[1] + Math.sin(a) * Math.sin(t) * l, p[2] + Math.cos(t) * l]; q[1] = Math.min(3720, q[1]); q[0] = Math.max(1780, q[0]); K.tube([p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 - 12], q], 17 + d * 9, bk, { seg: 5 }); if (d) for (const s of [-1, 0, 1]) br(q, a + s * 1.25, Math.min(1.05, t * 0.55 + 0.42), l * 0.62, d - 1); else { for (let i = 0; i < 15; i++) { const e = i * 2.4, tt = R(0.7, 1.55); o.push({ p: [...q], s: [82, R(230, 310), 160], q: new THREE.Quaternion().setFromUnitVectors(UPV, new THREE.Vector3(Math.cos(e) * Math.sin(tt), Math.cos(tt), Math.sin(e) * Math.sin(tt))), c: lc([0.24, 0.29], [0.2, 0.36]) }); } for (let i = 0; i < 9; i++) o.push({ p: [q[0] + R(-70, 70), q[1] + R(-70, 70), q[2] + R(40, 100)], s: [58, 66, 30], q: qd(R(0, 6), R(0, 1.2)), c: K.hsl(0.12, 0.7, R(0.82, 0.92)) }); } };
  K.tube([[x, y, z], [x + 20, y - 10, z + 300], [x, y, z + 620]], 42, bk, { seg: 8 }); for (const a of [0.4, 2.5, 4.6]) br([x, y, z + 610], a, 0.5, 620, 1); K.inst(leafG(), M.leaf, o); });
// ghế vỏ đúc bản ngoài trời, ngồi 440, chân teak giằng thép
const shellChair = (x, y, rot, c) => { L.contact(4, x - 190, x + 190, y - 190, y + 190, 0.4, 14); L.at(x, y, Z, rot, () => { for (const a of [-1, 1]) { for (const b of [-1, 1]) L.leg([a * 205, b * 200, 0], [a * 120, b * 105, 405], 10, 15, M.walnut, false); K.bar([a * 175, 165, 140], [-a * 135, -118, 330], 7, 7, M.black); } K.box(-130, 130, -115, 115, 400, 412, M.black);
  const m = Object.assign(L.lac(c).clone(), { side: THREE.DoubleSide }), f = (u, v, e) => { const a = u * 2 - 1, t = v, wx = (t < 0.5 ? 235 - 20 * (1 - t * 2) : 235 - 50 * ((t - 0.5) * 2) ** 2) * Math.max(0.2, 1 - (Math.abs(t - 0.5) * 2) ** 10) ** 0.3; let Y, H; if (t < 0.55) { const q = t / 0.55; Y = 225 - q * 370; H = 438 - 22 * Math.sin(q * Math.PI) - 14 * (1 - q) ** 4; } else { const q = (t - 0.55) / 0.45; Y = -145 - 85 * Math.sin(q * 1.25); H = 438 + 375 * q ** 1.18; } const dish = a * a * (t < 0.55 ? 46 * Math.sin(Math.min(1, t * 1.9) * 1.5) : 0), wrap = a * a * (t > 0.4 ? 60 * Math.min(1, (t - 0.4) * 3) : 0); return [a * wx, Y + wrap - (t > 0.55 ? e : 0), H + dish - (t > 0.55 ? 0 : e), a, t]; };
  L.grid(10, 18, (u, v) => f(u, v, 0), m); L.grid(10, 18, (u, v) => f(u, v, 7), m); }); };
// ================= BÀN ĂN TRÒN + GHẾ VỎ ĐÚC
const TX = 3780, TY = 2260; L.contact(4, TX - 300, TX + 300, TY - 300, TY + 300, 0.4, 14);
K.item('Bàn nấm Ø1 100 cao 740', () => { K.lathe(TX, TY, Z, [[0, 0], [300, 0], [304, 8], [170, 30], [70, 90], [42, 240], [40, 480], [70, 640], [170, 690], [0, 694]], KEM, 32); L.disc(TX, TY, F + 704, F + 712, 520, M.walnutH); K.lathe(TX, TY, F + 712, [[0, 0], [535, 0], [550, 14], [548, 28], [0, 28]], L.terrazzo({ tile: 1200, max: 30, rough: 0.45 }), 44); });
one('4 ghế vỏ đúc ngoài trời', () => { [[45, 'cam'], [135, 'kem'], [225, 'mutat'], [315, 'ket']].forEach(([a, c]) => { const t = a * Math.PI / 180, d = 690; shellChair(TX + Math.cos(t) * d, TY + Math.sin(t) * d, a + 90, c); }); });
K.item('Đồ bày bàn', () => { const z = F + 740; L.vase(TX + 60, TY + 40, z, 'jug', 'ket', 1.05); L.vase(TX - 210, TY - 90, z, 'bowl', 'cam', 1.35); const o = K.std({ color: '#d9822f', roughness: 0.6 }); for (const [a, b, c] of [[-30, 0, 52], [30, 12, 52], [0, -34, 54], [0, 6, 96]]) L.ball(TX - 210 + a, TY - 90 + b, z + c, 33, o); for (const [a, b, c] of [[250, 250, 'mutat'], [-240, 260, 'cam'], [240, -280, 'kem']]) K.lathe(TX + a, TY + b, z, [[24, 0], [34, 6], [38, 74], [35, 74], [30, 8]], L.lac(c), 20); });
{ const o = []; tuft(o, TX + 60, TY + 40, F + 900, 330, 16, { w: 40, spread: 0.6, l: [0.26, 0.42] }); K.inst(leafG(), M.leaf, o); }
// ================= QUẦY NƯỚNG
L.contact(4, 4300, 5800, 250, 730, 0.45, 14); K.item('Quầy rửa, nướng điện 1 600 × 550', () => { const x0 = 4260, x1 = 5840, y0 = 240, y1 = 740, zb = F + 190; for (const x of [x0 + 130, (x0 + x1) / 2, x1 - 130]) for (const [y, s] of [[y0 + 90, -1], [y1 - 90, 1]]) L.leg([x + (x < 5000 ? -26 : x > 5100 ? 26 : 0), y + s * 30, Z], [x, y, zb], 13, 22); K.box(x0, x1, y0, y1 - 20, zb, F + 862, M.walnutH);
  const n = 3, q = (x1 - x0) / n; [KET, KEM, KET].forEach((m, i) => { const a = x0 + i * q; K.box(a + 4, a + q - 4, y1 - 20, y1 - 2, zb + 6, F + 854, m); discY(a + q / 2, y1 - 2, y1 + 5, F + 740, 34, M.brass); for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) discY(a + q / 2 + (k - 2) * 60, y1 - 2.5, y1 - 1, F + 300 + r * 48, 13, L.teakD, 10).castShadow = false; });
  const T = [F + 862, F + 900], tz = L.terrazzo({ tile: 1200, max: 22, base: '#efe6d3', grout: '#efe6d3', chips: ['#2f6f70', '#cb612c', '#cf9136', '#c4ad8a', '#fffaf0', '#7a4526'], rough: 0.3 }), s0 = 5310, s1 = 5710, t0 = 330, t1 = 660; K.box(x0 - 20, s0, y0 - 5, y1 + 20, ...T, tz); K.box(s1, x1 + 20, y0 - 5, y1 + 20, ...T, tz); K.box(s0, s1, y0 - 5, t0, ...T, tz); K.box(s0, s1, t1, y1 + 20, ...T, tz); K.box(s0, s1, t0, t1, F + 868, F + 872, MAT.inox); K.cyl(5510, 495, F + 872, F + 875, 26, M.black, { seg: 16 });
  K.tube([[5510, 285, F + 900], [5510, 285, F + 1150], [5510, 340, F + 1200], [5510, 430, F + 1190], [5510, 440, F + 1130]], 11, M.brass, { seg: 20 }); L.leg([5545, 285, F + 940], [5610, 285, F + 950], 7, 9, M.walnut, false);
  // bếp nướng điện tròn nắp cam
  const cx = 4700, cy = 500, cz = F + 900; for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; L.leg([cx + Math.cos(a) * 150, cy + Math.sin(a) * 150, cz], [cx + Math.cos(a) * 110, cy + Math.sin(a) * 110, cz + 60], 8, 12, M.black, false); } K.lathe(cx, cy, cz + 50, [[0, 0], [120, 8], [190, 50], [212, 100], [212, 108], [0, 108]], M.black, 30); K.lathe(cx, cy, cz + 160, [[214, 0], [214, 8], [190, 70], [120, 118], [0, 134]], CAM, 30); K.tube([[cx - 60, cy, cz + 284], [cx - 50, cy, cz + 325], [cx + 50, cy, cz + 325], [cx + 60, cy, cz + 284]], 8, M.walnut, { seg: 14 });
  L.vase(5120, 420, F + 900, 'bottle', 'mutat', 0.8); });
// ================= GÓC TRÀ: tường két, mặt trời mọc ba sọc
K.on('tuongngan', () => K.item('Nửa mặt trời sơn tường Ø2 000', () => { const cy = 2250, z = F + 1130; [[1000, 'cam'], [745, 'kem'], [735, 'mutat'], [480, 'kem'], [470, 'hong']].forEach(([r, c], i) => { const p = []; for (let k = 0; k <= 40; k++) { const t = Math.PI * k / 40; p.push([cy + r * Math.cos(t), z + r * Math.sin(t)]); } K.ext('x', p, 7913.4 - i * 0.6, 7915, L.paint(c), [], N0); }); }));
L.rug(4, 6050, 7480, 1420, 3000, 'rings', { r: 300, lift: 7 }); L.sofa(7480, 2250, 90, { st: 4, lift: 7, w: 1760, d: 800, n: 2, col: L.fab('kem'), bolster: 'cam', name: 'Sofa ngoài trời 1 760 × 800' });
K.item('Gối tựa ngoài trời', () => L.at(7480, 2250, Z, 90, () => { L.cushion(430, -60, 625, 420, 400, 140, 1.12, 'ket', 0.12); L.cushion(-400, -60, 625, 420, 400, 140, 1.12, 'mutat', -0.12); }));
L.palette(6560, 2250, 90, { st: 4, lift: 19, w: 860, d: 540, h: 370, col: 'mutat' }); L.stool(6330, 1560, { st: 4, lift: 19, r: 185, h: 420, col: 'cam' });
K.item('Ấm trà, cốc', () => { const z = Z + 385; K.lathe(6560, 2330, z, [[0, 0], [62, 0], [74, 20], [68, 60], [40, 92], [16, 100], [0, 104]], KET, 22); L.ball(6560, 2330, z + 110, 10, M.walnut); L.leg([6560, 2270, z + 45], [6560, 2215, z + 84], 7, 13, KET, false); K.tube([[6560, 2385, z + 75], [6560, 2430, z + 66], [6560, 2392, z + 26]], 5, KET, { seg: 10 }); for (const [x, y] of [[6500, 2090], [6600, 2030]]) K.lathe(x, y, z, [[0, 0], [22, 0], [30, 30], [31, 52], [27, 52], [24, 10], [0, 8]], KEM, 20); });
{ const z = L.pot(7560, 3480, { st: 4, lift: 7, r: 190, h: 520, col: 'cam' }); K.plant(7560, 3480, z - 10, { h: 1250, r: 300, kind: 'fan', n: 40, l: [0.18, 0.36] }); const z2 = L.pot(6400, 430, { st: 4, lift: 7, r: 150, h: 440, col: 'mutat' }), o = []; tuft(o, 6400, 430, z2 - 8, 700, 24, { w: 54, spread: 0.3, l: [0.22, 0.4] }); K.inst(leafG(), M.leaf, o); }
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
K.item('Bồn rau bo tròn 900 × 500 × 600', () => pill(12300, 13200, 240, 740, 600));
K.item('Rau, gia vị', () => { const o = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = 12470 + i * 140, y = 350 + j * 140; if (j === 2) bush(o, x, y, F + 540, 62, 100, 24, { len: 90, asp: 0.75, l: [0.34, 0.5], hue: [0.2, 0.26] }); else if (j === 1) bush(o, x, y, F + 540, 65, 190, 28, { len: 60, asp: 0.6 }); else tuft(o, x, y, F + 545, 330, 16, { w: 11, spread: 0.3 }); } K.inst(leafG(), M.leaf, o); });
K.item('Lam che 4 dàn nóng', () => { const x0 = 11300, x1 = 13200, y0 = 3240, z1 = F + 1720; for (const x of [x0, x1 - 40]) for (const y of [y0 + 30, 3820]) K.box(x, x + 40, y, y + 40, Z, z1 - 40, M.black); for (const z of [F + 110, z1 - 80]) { K.box(x0, x1, y0 + 30, y0 + 70, z, z + 40, M.black); }
  const n = 24; for (let i = 0; i <= n; i++) { const x = x0 + 12 + (x1 - x0 - 24) * i / n; K.box(x - 12, x + 12, y0 - 15, y0 + 28, F + 90, z1 - 40, mOlive); } for (let i = 0; i < 7; i++) for (const x of [x0 - 12, x1]) K.box(x, x + 12, y0 + 75 + i * 80, y0 + 110 + i * 80, F + 90, z1 - 40, mOlive); for (let i = 0; i < 7; i++) K.box(x0 - 12, x1 + 12, y0 + i * 95, y0 + 40 + i * 95, z1 - 40, z1 - 15, mOlive);
  const w = K.std({ color: '#cfcabd', roughness: 0.6 }), mRing = K.std({ color: '#5a5953', roughness: 0.6 }); for (const z of [F + 130, F + 890]) { for (const y of [3490, 3750]) K.box(11345, 13155, y, y + 40, z - 40, z, M.black); for (const x of [11390, 12320]) { L.round(x, x + 800, 3480, 3790, z, z + 640, 12, w); const c = K.cyl(x + 300, 3478, 0, 8, 235, M.black, { seg: 36 }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x + 300, 3477, z + 320])); for (const q of [90, 160, 225]) { const t = add(new THREE.TorusGeometry(q * S, 4 * S, 3, 18), mRing); t.position.copy(V3([x + 300, 3471, z + 320])); } } } });

const cloth = (x0, x1, y, drop, mat) => { const g = new THREE.PlaneGeometry((x1 - x0) * S, drop * S, 24, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / S, v = 0.5 - p.getY(i) / S / drop; p.setZ(i, (Math.sin(u / 38) * 14 + Math.sin(u / 95) * 12) * v * S); } g.computeVertexNormals(); const m = add(g, mat); m.position.copy(V3([(x0 + x1) / 2, y, F + 1935 - drop / 2])); K.uv(m); };

K.item('Dây phơi inox 3 sợi × 1 950', () => { K.box(11174, 11190, 2080, 2620, F + 1925, F + 1965, M.black); K.box(13120, 13160, 2330, 2370, Z, F + 1930, M.black); K.box(13120, 13160, 2080, 2620, F + 1930, F + 1970, M.black); K.box(13070, 13210, 2280, 2420, Z, Z + 10, M.black); for (const y of [2110, 2350, 2590]) K.bar([11190, y, F + 1945], [13120, y, F + 1945], 5, 5, MAT.inox); });

K.item('Khăn phơi', () => { const lin = c => K.std({ color: c, roughness: 0.95, side: THREE.DoubleSide }); cloth(11420, 11860, 2110, 620, lin('#f1e7d4')); cloth(11920, 12220, 2110, 430, lin('#cb612c')); cloth(12280, 12560, 2110, 380, lin('#cf9136')); });
K.item('Vòi nước, chậu rửa sân sau', () => { K.box(11176, 11600, 1420, 1920, F + 560, F + 600, mPlant); for (const [a, b, c, d] of [[11176, 11600, 1420, 1450], [11176, 11600, 1890, 1920], [11176, 11206, 1450, 1890], [11570, 11600, 1450, 1890]]) K.box(a, b, c, d, F + 600, F + 800, mPlant); K.box(11206, 11570, 1450, 1890, F + 600, F + 604, mPlant, N0); K.cyl(11390, 1670, F + 604, F + 608, 26, M.black, { seg: 16 }); for (const y of [1480, 1840]) K.box(11200, 11540, y, y + 30, Z, F + 560, M.black); K.tube([[11176, 1670, F + 1010], [11290, 1670, F + 1010], [11310, 1670, F + 990], [11310, 1670, F + 950]], 11, M.brass, { seg: 14 }); K.box(11174, 11182, 1640, 1700, F + 980, F + 1040, M.brass); });


// ================= ĐÈN
one('3 đèn cầu dưới mái gấp', () => { for (const [x, y, z, r] of [[3780, 2260, 2010, 150], [3390, 1560, 2260, 95], [4450, 2960, 2230, 105]]) L.pendant(x, y, F + z, F + (x === 3780 ? 2560 : 2760), { kind: 'globe', r }); });
K.rec('st', 'pendant', { x: 3780, y: 2260, txt: '3 cầu nhựa opal Ø190 – 300 dưới mái gấp, 3 × 6 W 2 700 K, IP65, có dây giữ chống gió' });
K.E.dl('st', 4, 6720, 900, 'surf'); K.E.dl('st', 4, 6720, 2200, 'surf'); cur = G[3];
one('Đèn tường cầu sữa Ø190', () => { globeWall('x', 7915, -1, 1330, F + 2050, 95); globeWall('x', 7915, -1, 3480, F + 2050, 95); globeWall('x', 11174, 1, 1330, F + 2050, 95); }); for (const [x, y] of [[7850, 1330], [7850, 3480], [11240, 1330]]) K.rec('st', 'wall', { x, y, txt: 'cầu sữa Ø190 IP65, 6 W 2 700 K' });
K.on('den', () => K.item('Đèn nấm trong bồn IP67', () => { for (const [x, y] of [[1990, 560], [2500, 3080], [4150, 3420]]) { K.cyl(x, y, F + 400, F + 660, 14, M.brass, { seg: 14 }); const p = []; for (let i = 0; i <= 6; i++) { const t = i / 6 * Math.PI / 2; p.push([Math.max(0, 92 * Math.cos(t)), 62 * Math.sin(t)]); } K.lathe(x, y, F + 650, p, Object.assign(CAM.clone(), { side: THREE.DoubleSide }), 20); L.ball(x, y, F + 652, 30, M.lamp); } }));
for (const [x, y] of [[1990, 560], [2500, 3080], [4150, 3420]]) K.rec('st', 'floor', { x, y, txt: 'đèn nấm trong bồn 3 W 2 700 K, IP67' });
K.on('den', () => K.item('LED hắt chân bồn', () => { K.box(3130, 5120, 3352, 3358, Z + 38, Z + 46, M.led, N0); K.box(1930, 3910, 582, 588, Z + 38, Z + 46, M.led, N0); })); K.rec('st', 'strip', { x: 4400, y: 3350, txt: 'LED dây IP67 24 V 2 700 K dưới bồn và quanh giếng trời ≈ 8 m' });
{ const g = (o, ...a) => K.glow(...a, { st: 4, ...o }); g({ k: 0.3, type: 'pool' }, 'z', Z, 1, 2700, 4900, 1200, 3300); g({ k: 0.4, type: 'pool' }, 'z', F + 742, 1, 3230, 4330, 1710, 2810); g({ k: 0.35, type: 'pool' }, 'z', Z, 1, 1800, 4100, 450, 950); g({ from: 'bottom', k: 0.24 }, 'y', 3920, -1, 1150, 6250, 400, 1165); g({ from: 'bottom', k: 0.24 }, 'y', 100, 1, 1150, 6250, 400, 1165); for (const y of [1330, 3480]) g({ type: 'pool', k: 0.4 }, 'x', 7911, -1, y - 430, Math.min(3900, y + 430), 1300, 2900); g({ type: 'pool', k: 0.4 }, 'x', 11174, 1, 900, 1760, 1300, 2900); g({ k: 0.4, type: 'pool' }, 'z', F + 560, 1, 5480, 6320, 3040, 3800); g({ from: 'bottom', k: 0.24 }, 'y', 3920, -1, 11250, 13750, 200, 1165); }
K.light(3780, 2150, F + 1950, { i: 2.2, d: 6.5 }); K.light(6700, 2250, F + 2500, { i: 1.5, d: 5 }); K.light(2250, 2850, F + 1000, { i: 1.4, d: 4.5, color: '#ffd9a0' }); K.light(12250, 1500, F + 2150, { i: 1.3, d: 5 });
K.E.el('st', 4, 'x', 7915, -1, 1300, 400, 'ip'); K.E.el('st', 4, 'x', 5840, 1, 480, 600, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2010, 1300, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2900, 1500, 'hv'); cur = G[3]; LAYER = 'tum4';
K.item('Phễu thu nước inox 150 × 150', () => { for (const [x, y] of [[1200, 330], [1200, 2690], [13650, 330], [13650, 3000]]) { K.box(x - 75, x + 75, y - 75, y + 75, Z - 4, Z + 3, MAT.inox, N0); for (let i = 0; i < 5; i++) K.box(x - 55, x + 55, y - 54 + i * 24, y - 44 + i * 24, Z + 3, Z + 4, M.black, N0); } });
for (const [a, b, c, d] of [[1780, 4060, 290, 590], [2940, 5310, 3350, 3725], [1850, 2570, 2945, 3665], [5380, 6420, 2890, 3880], [12380, 13120, 290, 690], [11300, 13200, 3230, 3900], [11190, 11580, 1440, 1900]]) L.contact(4, a, b, c, d, 0.42, 14);
L.done();
K.view(4, 'Vườn trước, mái gấp', 1480, 1250, [6500, 2300, 1300]);
K.view(4, 'Góc trà mặt trời', 5050, 1050, [7600, 2450, 1050]);
K.view(4, 'Sân sau', 13640, 1500, [11500, 1950, 1080]);
K.spec({ title: 'Hồ sơ · Sân thượng trước và sau', style: 'Hiên nhà Palm Springs giữa phố: mái gấp zigzag, bàn nấm, bồn cây viên thuốc và mặt trời mọc trên tường két.',
  palette: [['Xanh két', '#2f6f70', 'tường góc trà, nếp mái, cánh quầy, lam dàn nóng'], ['P1 kem', '#f4ead8', 'tường bên, tường tum'], ['Kem sơn', '#f1e7d4', 'ván đứng, nếp mái, sofa, bàn'], ['Terrazzo nhám', '#d9ccb4', 'sàn sân trước'], ['Đất nung', '#a8755a', 'sàn sân sau, len'], ['Cam cháy', '#cb612c', 'mặt trời, ghế, chậu, đèn nấm'], ['Mù tạt', '#cf9136', 'bàn trà, vài ván, ghế']],
  rows: [['Tường sân thượng (giữ nguyên)', 'Bốn phía xây cao <b>1 200</b>. Sơn ngoài trời P1, len đất nung 90.'], ['Chắn an toàn hai bên', 'Ván đứng nhôm hoặc xi măng sợi 104 × 22 đầu bo tròn, khe ≤ 60, không thanh ngang phía trong. Đỉnh <b>1 800</b> sau bồn cây, <b>2 100</b> sau quầy và ở sân sau. Trong 600 từ lan can trước, sau không kê đồ.'], ['Sàn, thoát nước', 'Sân trước terrazzo nhám R11 600 × 600; vườn sỏi có 6 đĩa Ø500 – 800 ngang mặt sàn; sân sau gạch đất nung 200. Dốc 1,5 % về 4 phễu, thêm lỗ tràn. Chống thấm 2 lớp lên chân tường 300, ngâm thử 48 giờ.'], ['Mái gấp', '3 180 × 3 780, cao 2 500 – 2 790: 4 cột thép Ø68 tại x 3 000 và 5 270, 6 nếp lưới HDPE thoáng gió màu két và kem, tháo nhanh khi có bão. <b>Phải hỏi phép xây dựng và kỹ sư kiểm tra</b> neo, gió giật, chống sét.'], ['Cửa lấy sáng giếng trời', 'Giữ thiết kế gốc: lỗ 800 × 800, gờ cao 250, khe thoáng 170 có lưới, kính cường lực dán chịu người bước, dốc 5 %. Rào lam cố định cao <b>1 650</b> ba mặt, khe ≤ 95, cửa bảo trì có khoá.'], ['Bồn cây', 'Xi măng sợi bo tròn: 2 385 × 400 × 450, 2 470 × 475 × 450, tròn Ø940 × 500. Đất nhẹ, lõi XPS. Ước tính <b>≈ 300 – 350 kg/m² khi no nước</b>: kỹ sư kết cấu xác nhận.'], ['Cây', 'Sứ đại cao ≈ 2 500, lưỡi hổ, cỏ lá dài, húng, cúc cam, dây leo. Tưới nhỏ giọt hẹn giờ.'], ['Bàn ăn', 'Bàn nấm terrazzo Ø1 100 cao 740, 4 ghế vỏ đúc nhựa ngoài trời; mép ghế cách rào giếng trời > 600.'], ['Quầy', '1 580 × 500 × 900 trên chân vót, mặt terrazzo, chậu 400 × 330, bếp nướng <b>điện</b> tròn; không than, gas dưới mái.'], ['Góc trà dưới mái', 'Sofa 1 760 × 800 nệm thoát nước, bàn boomerang 860 × 540, đôn Ø370, thảm PP 1 430 × 1 580. Tường két, nửa mặt trời ba sọc Ø2 000. Lối cửa tum ≥ 900.'], ['Sân sau', 'Bồn rau 900 × 500 × 600; dây phơi 3 sợi; chậu 420 × 500 có vòi. Lam két 1 900 × 660 × 1 700 cho 4 dàn nóng: hãng máy lạnh duyệt độ hở.'], ['Đèn', '3 cầu opal IP65 dưới mái, 3 đèn nấm IP67, 3 đèn tường cầu IP65, 2 ốp nổi 12 W, LED 24 V IP67 ≈ 8 m. Ổ IP66, RCBO 30 mA.'], ['Bảo trì · chi phí', 'Tháo lưới, cất đèn cầu và nệm khi có bão; vét phễu mỗi tháng; siết neo 6 tháng/lần; lưới thay sau 5 – 7 năm. Mức chi phí: trung bình – cao (ước tính).']],
  note: '<b>Giếng trời:</b> không đi lên kính, không đặt đồ; kỹ sư kiểm tra gờ, neo khung, gió hút. <b>Trẻ em:</b> ghế, đôn, bàn di chuyển được nên có thể bị kéo sát lan can: cần người lớn trông, cất ghế khi không dùng. Lối cửa tum hai phía (y 275 → 1 175) luôn để trống. Tải trọng là ước tính, chưa phải tính toán kết cấu.', replaces: ['Ban công · sân thượng'] });

},

};
return Z; })() }
