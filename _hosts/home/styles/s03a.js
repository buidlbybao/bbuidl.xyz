(() => {
/* KIỂU 03 · BẮC ÂU SÁNG, phần a: 01 khu xe · 03 bếp · 04 cầu thang · 08 ban công · 12 sân thượng. Dùng STY.lib (xem chú thích đầu s03.js). */
const L = STY.lib, C = L.C, nc = { cast: false }, memo = {}, once = (k, f) => memo[k] ??= f();
// quầng sáng: gom theo tầng + kiểu + độ mạnh, cuối phòng gọi flush() để gộp lưới
let GLW = []; const glow = (...a) => { GLW.push(a); };
const flush = () => { const by = {}; for (const a of GLW) { const o = a[7] || {}, k = Math.round((o.k ?? 0.35) * 12) / 12 || 0.08; (by[[o.st || 1, o.type || 'wash', k.toFixed(2)]] ??= []).push([a, k]); } GLW = [];
  for (const [key, l] of Object.entries(by)) { const st = +key.split(',')[0], p = cur; cur = G[Math.min(st, 3)]; K.on('den', () => { let m0; const out = K.item('Quầng sáng', () => { for (const [a, k] of l) { const m = K.glow(...a.slice(0, 7), { ...(a[7] || {}), k }); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } }); out.forEach(m => { m.renderOrder = 3; m.receiveShadow = false; m.userData.glow = l[0][1]; }); }); cur = p; } };
const paintF = (hex, r = 0.58) => once('pf' + hex + r, () => K.std({ color: hex, roughness: r }));                    // sơn đồ rời
const pale = () => paintF(C.blueL), stoneG = () => once('stoneG', () => K.std({ color: '#8d9597', roughness: 0.85 }));
const quartz = () => once('quartz', () => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#f2f3f0'; g.fillRect(0, 0, 512, 512); K.speck(g, 512, 512, 2600, 0.12, 1, 2.6); return K.phy({ map: K.tx(c, 420), roughness: 0.4, clearcoat: 0.2 }); });
// ván soi trắng cho ĐỒ RỜI (cánh tủ), rãnh đứng bước p
const bead = (hex = C.white, p = 70) => once('bead' + hex + p, () => { const c = K.cvs(128, 16), g = c.getContext('2d'); g.fillStyle = hex; g.fillRect(0, 0, 128, 16); g.fillStyle = 'rgba(60,66,70,.30)'; g.fillRect(0, 0, 4, 16); g.fillStyle = 'rgba(60,66,70,.10)'; g.fillRect(4, 0, 5, 16); return K.std({ map: K.tx(c, p), roughness: 0.6, emissive: '#e4eef4', emissiveIntensity: 0.04 }); });
// lỗ khoét tròn trên mặt cánh (thay tay nắm): vòng gỗ + lòng tối. w = L.W(...), p = mặt cánh
const hole = (w, a, z, p, r = 17) => { w.disc(a, z, r + 5, p - 4, p + 1.2, L.ashEnd, 24); w.disc(a, z, r, p, p + 1.8, paintF('#5b4c38', 0.9), 20); };
const knob = (w, a, z, p, m = L.ashEnd) => { L.leg(w.pt(a, p - 1, z), w.pt(a, p + 14, z), 7, 9, m, 10); L.leg(w.pt(a, p + 13, z), w.pt(a, p + 25, z), 16, 14, m, 18); };
// cánh khung (shaker): khung 52, lòng lõm 8
const shaker = (w, a0, a1, z0, z1, p0, p1, m, fr = 52) => { a0 += 2; a1 -= 2; z0 += 2; z1 -= 2; w.box(a0, a1, p0, p1 - 8, z0, z1, m); for (const [q, r, s, t] of [[a0, a0 + fr, z0, z1], [a1 - fr, a1, z0, z1], [a0 + fr, a1 - fr, z0, z0 + fr], [a0 + fr, a1 - fr, z1 - fr, z1]]) w.box(q, r, p1 - 8, p1, s, t, m); };
// đa giác đầu hồi: ngôi nhà nhỏ là dấu hiệu lặp lại của kiểu này
const gab = (a0, a1, z0, zw, zt) => [[a0, z0], [a1, z0], [a1, zw], [(a0 + a1) / 2, zt], [a0, zw]];
// chim én gỗ: hình dẹt trên mặt tường 'y' = c, d hướng vào phòng
const BIRD = [[-150, -34], [-62, -10], [-20, 14], [-46, 62], [-72, 118], [-8, 78], [34, 24], [70, 26], [92, 14], [112, 8], [88, -4], [54, -18], [16, -26], [-30, -22], [-70, -26], [-138, -58], [-112, -36]];
const bird = (x, z, c, d, s, rot, flip, m) => { const q = BIRD.map(([a, b]) => [a * s * flip, b * s]).map(([a, b]) => [x + a * Math.cos(rot) - b * Math.sin(rot), z + a * Math.sin(rot) + b * Math.cos(rot)]); K.ext('y', q, Math.min(c + d * 14, c + d * 24), Math.max(c + d * 14, c + d * 24), m); L.leg([x, c, z], [x, c + d * 16, z], 4, 4, L.coal, 6); };
// đèn tường ngoài trời: đế gỗ, tay cong, chụp vòm sơn trắng, bóng sữa. Tự ghi mã đèn r
const sconce = (r, st, f, c, d, a, h, { mat = L.white, k = 0.4, txt = 'Đèn tường chụp vòm trắng Ø200, 6 W 2 700 K, IP65' } = {}) => { const w = L.W(f, c, d), z = K.F(st) + h, P = w.pt(a, 190, 0); K.on('den', () => K.item('Đèn tường chụp vòm Ø200', () => { w.disc(a, z, 48, 0, 16, L.ash, 28); K.tube([w.pt(a, 14, z), w.pt(a, 70, z + 70), w.pt(a, 150, z + 92), w.pt(a, 190, z + 50)], 7, L.coal, { seg: 14 }); K.lathe(P[0], P[1], z - 40, [[100, 0], [102, 4], [88, 46], [54, 78], [20, 92], [0, 92]], mat, 28); K.lathe(P[0], P[1], z - 40, [[97, 1], [84, 44], [50, 74], [0, 86]], L.dbl(L.white), 24, nc); L.ball(P[0], P[1], z - 14, 40, L.opal); }));
  const e = w.pt(a, 0, 0); K.rec(r, 'wall', { x: Math.round(e[0]), y: Math.round(e[1]), txt }); glow(f, c + d * 2, d, a - 330, a + 330, h - 1150, h - 20, { type: 'cone', k, st }); };
// quả cầu thủy tinh sữa: treo dây (drop > 0) hoặc ốp sát trần
const globe = (x, y, top, drop, r) => { K.cyl(x, y, top - 22, top - 1, r * 0.42, L.ash); if (drop) K.cyl(x, y, top - drop, top - 20, 2.5, L.coal, { seg: 6 }); K.cyl(x, y, top - drop - 34, top - drop - (drop ? 0 : 20), r * 0.3, L.ash, { r2: r * 0.24 }); const s = add(new THREE.SphereGeometry(r * S, 24, 16), L.opal, nc); s.position.copy(V3([x, y, top - drop - 28 - r])); };
// ---- cây
const leafG = once('leafG', () => { const g = new THREE.BufferGeometry(), v = [[0, 0, 0], [0, 1, -0.04], [-0.42, 0.45, 0.13], [0, 0, 0], [0.42, 0.45, 0.13], [0, 1, -0.04]].flat(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(12), 2)); g.computeVertexNormals(); return g; });
const R = K.R, UPV = new THREE.Vector3(0, 1, 0), dir = (a, t) => new THREE.Quaternion().setFromUnitVectors(UPV, new THREE.Vector3(Math.cos(a) * Math.sin(t), Math.cos(t), Math.sin(a) * Math.sin(t))).multiply(new THREE.Quaternion().setFromAxisAngle(UPV, R(0, 6.28)));
const col = (h = [0.23, 0.3], l = [0.26, 0.46], s = [0.24, 0.4]) => K.hsl(R(...h), R(...s), R(...l));
const tuft = (o, x, y, z, h, n, { w = 11, spread = 0.55, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const L0 = h * R(0.6, 1); o.push({ p: [x + R(-30, 30), y + R(-30, 30), z], s: [w * R(0.7, 1.3), L0, L0 * 0.4], q: dir(R(0, 6.28), R(0.04, spread)), c: col(hue, l, s) }); } };
const bush = (o, x, y, z, r, h, n, { len = 70, asp = 0.5, hue, l, s } = {}) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), e = Math.acos(R(-0.2, 1)), k = R(0.55, 1), q = len * R(0.7, 1.25); o.push({ p: [x + Math.cos(a) * Math.sin(e) * r * k, y + Math.sin(a) * Math.sin(e) * r * k, z + h * 0.45 + Math.cos(e) * h * 0.55 * k], s: [q * asp, q, q * 0.6], q: dir(a, Math.min(2, e + R(-0.4, 0.7))), c: col(hue, l, s) }); } };
const blooms = (o, x, y, z, r, h, n, c = [0.13, 0.1, 0.93], sz = 30) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), q = r * Math.sqrt(R()), X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q, Z = z + h * R(0.85, 1.1); for (let k = 0; k < 5; k++) o.push({ p: [X, Y, Z], s: [sz * 0.55, sz * 0.75, sz * 0.4], q: dir(k * 1.257, 1.25), c: K.hsl(c[0], c[1], c[2] * R(0.94, 1)) }); o.push({ p: [X, Y, Z], s: [sz * 0.4, sz * 0.3, sz * 0.4], q: dir(0, 0.1), c: K.hsl(0.13, 0.7, 0.62) }); } };
// oải hương / xô thơm xanh: thân mảnh, bông xanh tím ở ngọn
const lavender = (o, x, y, z, h, n) => { for (let i = 0; i < n; i++) { const a = R(0, 6.28), t = R(0.04, 0.42), H = h * R(0.7, 1), d = [Math.cos(a) * Math.sin(t), Math.sin(a) * Math.sin(t), Math.cos(t)]; o.push({ p: [x + d[0] * 20, y + d[1] * 20, z], s: [9, H, 30], q: dir(a, t), c: col([0.24, 0.3], [0.42, 0.56], [0.14, 0.24]) }); for (let k = 0; k < 5; k++) { const u = H * (0.72 + k * 0.075); o.push({ p: [x + d[0] * (u + 20), y + d[1] * (u + 20), z + d[2] * u], s: [17, 30, 17], q: dir(R(0, 6.28), 0.5), c: K.hsl(R(0.64, 0.7), 0.3, R(0.52, 0.68)) }); } } };
// cây tràm vỏ trắng (thay bạch dương, hợp khí hậu TP.HCM): 3 thân trắng đốm, lá nhỏ. lim [x0,x1,y0,y1] giữ tán không xuyên tường
const barkM = () => once('bark', () => { const c = K.cvs(64, 512), g = c.getContext('2d'); g.fillStyle = '#ece9e1'; g.fillRect(0, 0, 64, 512); for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(70,64,58,${R(0.25, 0.7)})`; g.fillRect(R(0, 64), R(0, 512), R(6, 26), R(1.5, 5)); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return K.std({ map: t, roughness: 0.9 }); });
const tram = (x, y, z, H, r, n, lim = [-1e5, 1e5, -1e5, 1e5], rs = 15) => { const o = [], cl = (v, a, b) => Math.max(a, Math.min(b, v)), tips = []; K.item('Cây tràm vỏ trắng', () => { for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.5, e = [cl(x + Math.cos(a) * r * 0.55, lim[0] + 60, lim[1] - 60), cl(y + Math.sin(a) * r * 0.55, lim[2] + 60, lim[3] - 60), z + H * (0.94 - i * 0.09)]; K.tube([[x + Math.cos(a) * 24, y + Math.sin(a) * 24, z - 10], [x + (e[0] - x) * 0.3, y + (e[1] - y) * 0.3, z + H * 0.35], [x + (e[0] - x) * 0.8, y + (e[1] - y) * 0.75, z + H * 0.7], e], rs, barkM(), { seg: 14 });
    for (let k = 0; k < 6; k++) { const b = a + k * 1.05, u = 0.5 + k * 0.09, q = [x + (e[0] - x) * u, y + (e[1] - y) * u, z + H * (0.94 - i * 0.09) * (u + 0.03)], t = [cl(q[0] + Math.cos(b) * r * 0.6, lim[0] + 40, lim[1] - 40), cl(q[1] + Math.sin(b) * r * 0.6, lim[2] + 40, lim[3] - 40), q[2] + H * 0.1]; K.tube([q, [(q[0] + t[0]) / 2, (q[1] + t[1]) / 2, (q[2] + t[2]) / 2 + 20], t], 4, barkM(), { seg: 4 }); tips.push(q, t); } tips.push(e); } });
  for (let i = 0; i < n; i++) { const t = tips[i % tips.length], a = R(0, 6.28), q = r * 0.34 * Math.sqrt(R()), l = R(38, 62); o.push({ p: [cl(t[0] + Math.cos(a) * q, lim[0] + 20, lim[1] - 20), cl(t[1] + Math.sin(a) * q, lim[2] + 20, lim[3] - 20), t[2] + R(-0.07, 0.08) * H], s: [l * 0.55, l, l * 0.5], q: dir(R(0, 6.28), R(0.9, 2.5)), c: col([0.22, 0.28], [0.34, 0.54], [0.3, 0.46]) }); } K.inst(leafG, K.M.leaf, o); };
return {
// ================= 01 · KHU XE, CỔNG (x 0 → 5 300) · bức tranh tường đồi xanh sau dãy xe, góc thay giày ván soi trắng
'01': () => {
const lathe0 = K.lathe; K.lathe = (x, y, z, p, m, seg = 20, o) => lathe0(x, y, z, p, m, Math.min(seg, Math.max(...p.map(q => q[0])) > 170 ? 32 : 18), o);   // ít lưới
cur = G[1]; LAYER = 'xe1';
const F = K.F(1), CL = K.CL(1), M = K.M, YA = 100, YB = 3920, HD = 2180, H = CL - F, TOP = 3400 - F, W1 = 1180, W2 = 2060;
const grey = stoneG(), dark = K.std({ color: '#3b4144', roughness: 0.95 }), sg = V3([0, 1, 0]).z > 0 ? 1 : -1;
K.wipe(1, 4400, 5300, 100, 470, ['khach1']); K.relight('gara', 1, 0, 5300, 0, 4020); cur = G[1];
// ---- sàn: gạch xám sáng cho xe, "thảm gạch" ô cờ 300 × 300 ở góc vào nhà
const paver = M.floorOut.clone(); paver.map = M.floorOut.map.clone(); paver.bumpMap = M.floorOut.bumpMap.clone(); for (const t of [paver.map, paver.bumpMap]) { t.offset.set(-(3400 % 1800) / 1800, -sg * 210 / 1800); t.needsUpdate = true; }
const chk = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#c3c8c8'; g.fillRect(0, 0, 512, 512); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { g.fillStyle = (i + j) % 2 ? '#a7bac4' : '#eeefec'; g.fillRect(i * 256 + 1.5, j * 256 + 1.5, 253, 253); } K.blot(g, 512, 512, 14, 0.04, 40, 160); K.speck(g, 512, 512, 5000, 0.05); const t = K.tx(c, 600); t.offset.set(-(3500 % 600) / 600, -sg * 210 / 600); return K.std({ map: t, roughness: 0.7 }); })();
K.floor(1, 360, 3400, 210, 3810, paver); K.floor(1, 3400, 3500, 210, 3810, grey); K.floor(1, 3500, 5300, 210, 3810, chk);
K.on('san', () => K.item('Viền sàn, rãnh thu nước', () => { const Z = F; for (const [a, b, c, d] of [[0, 240, 100, 3920], [360, 5300, 100, 210], [360, 5300, 3810, 3920]]) K.box(a, b, c, d, Z, Z + 3, grey, nc); K.box(240, 360, 100, 3920, Z, Z + 1, dark, nc);
  for (const x of [240, 354]) K.box(x, x + 6, YA, YB, F, F + 5, L.coal, nc); for (let y = YA + 8; y < YB - 8; y += 24) K.box(246, 354, y, y + 13, F + 1, F + 4.5, L.coal, nc); }));
const AN = 75 * Math.PI / 180, ux = Math.cos(AN), uy = Math.sin(AN), CX = [1300, 2100, 2900], CY = 2840;
K.on('san', () => K.item('Vạch ô đỗ xe', () => { for (const c of [900, 1700, 2500, 3300]) { const q = y => c + (y - CY) * ux / uy; K.ext('z', [[q(1960) - 9, 1960], [q(1960) + 9, 1960], [q(3806) + 9, 3806], [q(3806) - 9, 3806]], F + 2, F + 3.8, L.white, [], nc); } }));
K.on('san', () => K.item('Thảm chùi chân sọc', () => { K.box(4480, 5230, 1110, 2760, F + 2, F + 5, L.coal, nc); K.box(4490, 5220, 1120, 2750, F + 4, F + 8, K.fabric('#c9b48d', 14), nc); for (const y of [1200, 1250, 2600, 2650]) K.box(4490, 5220, y, y + 26, F + 7, F + 8.8, L.wool(C.blueD, 14), nc); }));

// ---- tường B: tranh tường đồi núi 5 lớp (sơn thường, vẽ bằng băng keo), trùm cả mặt cột
const mur = (() => { const W = 2600, Hh = 1635, c = K.cvs(W, Hh), g = c.getContext('2d'), X = x => x / 2, Zz = h => Hh - h / 2; g.fillStyle = C.wall; g.fillRect(0, 0, W, Hh);
  g.fillStyle = '#f2dda4'; g.beginPath(); g.arc(X(3560), Zz(2020), 155, 0, 7); g.fill();
  const tri = (pts, hex) => { g.fillStyle = hex; g.beginPath(); g.moveTo(0, Hh); for (const [x, h] of pts) g.lineTo(X(x), Zz(h)); g.lineTo(W, Hh); g.fill(); };
  tri([[0, 1900], [500, 2250], [1050, 1780], [1500, 2080], [2150, 2620], [2850, 1900], [3300, 1740], [3900, 2060], [4550, 1640], [5200, 1980]], '#dbe4e7');
  g.fillStyle = '#fbfcfa'; g.beginPath(); for (const [x, h] of [[2150, 2620], [1935, 2441], [2020, 2400], [2100, 2470], [2180, 2390], [2270, 2470], [2340, 2424]]) g.lineTo(X(x), Zz(h)); g.fill();
  tri([[0, 1450], [700, 1800], [1500, 1420], [2300, 1240], [2900, 1620], [3500, 1330], [4200, 1610], [4800, 1380], [5200, 1500]], '#c2d0d7');
  const hill = (y, a, f, p, hex) => { g.fillStyle = hex; g.beginPath(); g.moveTo(0, Hh); for (let x = 0; x <= 5200; x += 20) g.lineTo(X(x), Zz(y + a * Math.sin(x / f + p) + a * 0.35 * Math.sin(x / f * 2.3 + p))); g.lineTo(W, Hh); g.fill(); };
  hill(1130, 130, 620, 0.4, '#a5b8c3'); hill(820, 120, 760, 2.1, '#8fa6b4');
  // hàng thông nhỏ trên sườn đồi
  for (const [x, h, s] of [[620, 860, 150], [760, 830, 210], [900, 830, 160], [3560, 880, 170], [3690, 870, 230], [3830, 860, 180], [4760, 700, 200], [4900, 680, 260], [5040, 680, 190]]) { g.fillStyle = '#7690a0'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(X(x), Zz(h + s * 1.5 - k * s * 0.38)); g.lineTo(X(x - s * (0.26 + k * 0.1)), Zz(h + s * 0.85 - k * s * 0.42)); g.lineTo(X(x + s * (0.26 + k * 0.1)), Zz(h + s * 0.85 - k * s * 0.42)); g.fill(); } g.fillRect(X(x) - 3, Zz(h + 20), 6, 30); }
  hill(470, 90, 900, 3.6, '#7690a0');
  K.speck(g, W, Hh, 30000, 0.035); const t = K.tx(c, 5200, 3270); t.offset.y = -F / 3270; t.wrapT = THREE.ClampToEdgeWrapping; return t; })();
const murM = K.std({ map: mur, roughness: 0.9 }), side = x => { const t = mur.clone(); t.repeat.x = 1e-7; t.offset.x = x / 5200; t.needsUpdate = true; return K.std({ map: t, roughness: 0.9 }); };
L.walls(() => { K.skin(1, 'y', YB, -1, 220, 1000, 100, TOP, murM); K.skin(1, 'y', YB, -1, 1000, 2400, 100, H, murM); K.skin(1, 'y', YB, -1, 2700, 5300, 100, H, murM); K.skin(1, 'y', 3820, -1, 2400, 2700, 100, H, murM); K.skin(1, 'x', 2400, -1, 3820, 3920, 100, H, side(2400)); K.skin(1, 'x', 2700, 1, 3820, 3920, 100, H, side(2700));
  K.skin(1, 'x', 220, 1, 100, 525, 100, 2600, M.p1); K.skin(1, 'x', 220, 1, 3495, 3920, 100, 2600, M.p1); K.skin(1, 'x', 5300, -1, 100, 450, 100, H, M.p1); K.skin(1, 'x', 5300, -1, 3420, 3920, 100, H, M.p1); K.skin(1, 'x', 5300, -1, 450, 3420, HD, H, M.p1); });
// ---- tường A: ván soi trắng, thấp ở khu xe, cao ở góc thay giày
const BD = L.boards(C.wall, 95);
L.walls(() => { K.skin(1, 'y', YA, 1, 220, 1000, W1, TOP, M.p1); K.skin(1, 'y', YA, 1, 1000, 2400, W1, H, M.p1); K.skin(1, 'y', 200, 1, 2400, 2700, W1, H, M.p1); K.skin(1, 'y', YA, 1, 2700, 5300, W2, H, M.p1); K.skin(1, 'x', 2400, -1, 100, 200, W1, H, M.p1); K.skin(1, 'x', 2700, 1, 100, 200, 100, H, M.p1);
  K.skin(1, 'y', YA, 1, 220, 2400, 100, W1, BD, [], 8); K.skin(1, 'y', 200, 1, 2400, 2700, 100, W1, BD, [], 8); K.skin(1, 'x', 2400, -1, 100, 200, 100, W1, BD, [], 8); K.skin(1, 'y', YA, 1, 2700, 5300, 100, W2, BD, [], 8); }, true);
L.group('Gờ gỗ trên ván soi', () => { L.ledge(1, 'y', YA, 1, 224, 2392, W1, 44); L.ledge(1, 'y', 200, 1, 2360, 2712, W1, 44); });
K.item('Len gạch xám 100', () => { for (const [f, c, d, a0, a1] of [['y', YA, 1, 220, 2400], ['y', 200, 1, 2400, 2700], ['x', 2400, -1, 100, 200], ['x', 2700, 1, 100, 200], ['y', YA, 1, 2700, 5300], ['y', YB, -1, 220, 2400], ['y', YB, -1, 2700, 5300], ['y', 3820, -1, 2400, 2700], ['x', 2400, -1, 3820, 3920], ['x', 2700, 1, 3820, 3920], ['x', 220, 1, 100, 525], ['x', 220, 1, 3495, 3920], ['x', 5300, -1, 100, 450], ['x', 5300, -1, 3420, 3920]]) L.W(f, c, d).box(a0, a1, 0, 12, F, F + 100, grey, nc); });
L.door(1, 'x', 5296, -1, 450, 3420, HD, { w: 84, t: 22 });
K.item('Đàn én gỗ trên cửa', () => { const g = new THREE.Group(), p = cur; cur = g; [[-900, 0, 1.05, 0.2], [-420, 190, 0.8, 0.35], [60, 20, 1.2, 0.1], [560, 210, 0.75, 0.3], [960, 60, 0.95, 0.15]].forEach(([a, b, s, r], i) => bird(a, b, 0, 1, s, r, 1, i === 3 ? L.blue : L.ash)); cur = p; g.rotation.y = -Math.PI / 2 * sg; g.position.copy(V3([5296, 1935, F + 2620])); if (V3([1, 0, 0]).x) g.updateMatrixWorld(true); cur.add(g); });

// ---- trần
K.ceil(1, 1000, 3320, 100, 3920, 3); L.ceilBoards(1, 3340, 5230, 130, 3890);

// ---- góc thay giày
const SH = W2;
L.group('Kệ nón gỗ 1 180 × 290', () => { L.ledge(1, 'y', YA + 8, 1, 2712, 5290, SH, 34); const w = L.W('y', 108, 1), z = F + 1830; w.round(3300, 4480, 0, 290, z, z + 26, 8, L.ashH); for (const a of [3420, 4360]) K.ext('x', [[108, z], [340, z], [340, z - 22], [130, z - 190], [108, z - 190]], a - 11, a + 11, L.ash); });
const glassH = K.phy({ color: '#2a3033', roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }); K.add2 = (g, m) => add(g, m);
const helmet = (x, y, z, mat, a) => { const p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  K.lathe(0, 0, 0, [[104, 0], [118, 30], [128, 80], [126, 125], [108, 172], [70, 205], [28, 219], [0, 221]], mat, 20).scale.set(1.14, 1, 1);
  K.lathe(0, 0, 0, [[106, 0], [121, 0], [123, 14], [110, 14]], L.coal, 20).scale.set(1.14, 1, 1);
  const v = K.add2(new THREE.SphereGeometry(131 * S, 24, 12, Math.PI * 0.68, Math.PI * 0.64, 0.95, 0.75), glassH); v.scale.set(1.16, 1, 1.02); v.position.copy(V3([4, 0, 78]));
  g.position.copy(V3([x, y, z])); g.rotation.y = a; cur = p0; };
K.item('Nón bảo hiểm', () => { const cc = c => K.phy({ color: c, roughness: 0.38, clearcoat: 0.5 }); helmet(3560, 272, F + 1856, cc('#eceeeb'), Math.PI / 2 + 0.25); helmet(3880, 272, F + 1856, cc(C.blue), Math.PI / 2); helmet(4200, 272, F + 1856, cc('#5d6a71'), Math.PI / 2 - 0.3); });
const P = L.pegRail(1, 'y', 108, 1, 3320, 4460, 1520, { step: 175 });
K.item('Túi, mũ cói, khăn', () => { const o = L.W('y', 108, 1), z = F + 1520, a = P[1]; L.leg(o.pt(a, 44, z - 120), o.pt(a, 54, z - 120), 165, 165, L.straw, 36); L.leg(o.pt(a, 54, z - 120), o.pt(a, 130, z - 120), 88, 74, L.straw, 28); L.leg(o.pt(a, 56, z - 120), o.pt(a, 76, z - 120), 91, 88, L.blueD, 28);
  const h = P[4]; o.round(h - 150, h + 150, 26, 60, z - 520, z - 190, 14, L.stripe(C.blueD, 60)); for (const s of [-1, 1]) K.tube([o.pt(h + s * 80, 44, z - 200), o.pt(h + s * 40, 56, z - 70), o.pt(h, 60, z + 8)], 5, L.wool(C.linen), { seg: 10 }); const k = P[5]; o.round(k - 55, k + 75, 26, 50, z - 560, z - 8, 11, L.check(C.blue, 70)); });
L.bench(1, 'y', 108, 1, 3300, 4470, 340, { h: 470, cushion: C.blue });
L.group('Giỏ giày, đôi ủng', () => { L.basket(3520, 275, 1, { r: 118, h: 210, fill: L.wool(C.blueL, 22) }); L.basket(4240, 275, 1, { r: 118, h: 210 }); });
K.item('Giày vải, ủng đi mưa', () => { const sh = (x, y, mat) => { for (const s of [0, 100]) { L.rd(x + s, x + s + 86, y, y + 250, F + 4, F + 24, 9, L.white); L.rd(x + s + 4, x + s + 82, y + 120, y + 246, F + 20, F + 62, 17, mat); L.rd(x + s + 6, x + s + 80, y + 6, y + 150, F + 20, F + 88, 18, mat); } }; sh(3690, 150, L.blueD); sh(3925, 156, L.wool('#dedcd5', 14)); });
// tủ giày cánh lật 2 × 3, sâu 350, lỗ khoét tròn
K.contact(1, 4540, 5270, 120, 420, 0.4);
K.item('Tủ giày cánh lật 796 × 345 × 1 100', () => { const w = L.W('y', 108, 1), a0 = 4500, a1 = 5290, z0 = F + 130, z1 = F + 1100, D = 340; for (const a of [a0 + 80, a1 - 80]) for (const p of [60, D - 50]) L.turned(w.pt(a, p, F + 3), w.pt(a, p, z0), 20); w.box(a0, a1, 0, D - 22, z0, z0 + 20, L.ash); for (const a of [a0, a1 - 20]) w.box(a, a + 20, 0, D, z0, z1 - 26, L.ash); w.box(a0 + 20, a1 - 20, 0, D - 24, z0 + 20, z1 - 26, L.ashEnd); w.round(a0 - 4, a1 + 4, 0, D + 2, z1 - 26, z1, 7, L.ashH);
  const m = (a0 + a1) / 2, h = (z1 - 26 - z0) / 3; for (const [u, v] of [[a0 + 22, m - 2], [m + 2, a1 - 22]]) for (let i = 0; i < 3; i++) { w.round(u, v, D - 22, D - 2, z0 + i * h + 3, z0 + (i + 1) * h - 2, 3, L.white); hole(w, (u + v) / 2, z0 + (i + 1) * h - 48, D - 2); } });
L.mirror(1, 'y', 108, 1, 4895, 1560, 290, { strap: 120 }); K.item('Núm treo gương', () => L.leg([4895, 108, F + 1968], [4895, 152, F + 1974], 12, 15, L.ash));
K.item('Nhà gỗ, khay chìa khoá', () => { const z = F + 1100; L.bowl(4640, 280, z, 78, L.blue); L.house(5070, 250, z, 66, 128, 46, L.white); L.house(5140, 240, z, 54, 92, 42, L.ashEnd); L.vase(5225, 260, z, 'bottle', 0.9, L.stoneware); L.rd(4600, 4640, 262, 272, z + 40, z + 47, 3, L.ashEnd); }); L.sprig(5225, 260, F + 1280, 360, { n: 3 });
// chỗ áo mưa
// ---- phép quét tiết diện siêu elip dọc đường [x, z]: [x, z, nửa rộng, nửa dày] (y0: lệch ngang)
const loft = (secs, mat, { n = 16, p = 2.4, y0 = 0, sub = 2, rip = 0 } = {}) => {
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
L.pegRail(1, 'y', 108, 1, 2760, 3250, 1720, { step: 130 });
K.item('Áo mưa vàng bơ', () => { const rc = K.std({ color: '#eac268', roughness: 0.62 }), p0 = cur, g = new THREE.Group(); p0.add(g); cur = g;
  loft([[4, 700, 226, 34], [4, 920, 205, 36], [0, 1200, 178, 38], [0, 1420, 160, 40], [0, 1520, 138, 36], [0, 1575, 84, 32], [0, 1610, 52, 34]], rc, { p: 2, sub: 2, n: 36, rip: 9 }); loft([[-6, 1570, 60, 30], [-12, 1620, 84, 34], [-14, 1670, 74, 30], [-10, 1712, 30, 16]], rc, { p: 2, n: 18, sub: 2 });
  for (const s of [-1, 1]) loft([[-6, 930, 38, 24], [-4, 1120, 44, 28], [0, 1380, 46, 34], [0, 1490, 40, 32], [0, 1545, 20, 16]], rc, { p: 2, y0: s * 158, n: 14, sub: 2 }).rotation.x = s * -0.045; K.box(42, 46, -4, 4, 720, 1540, L.white); for (let i = 0; i < 5; i++) L.leg([40, 22, 860 + i * 160], [50, 22, 860 + i * 160], 10, 10, L.white, 12); for (const s of [-1, 1]) K.box(36, 44, s * 105 - 60, s * 105 + 60, 960, 975, rc);
  g.rotation.y = Math.PI / 2; g.position.copy(V3([2985, 184, F])); cur = p0; });
K.item('Khay hứng nước, ống ô', () => { K.box(2760, 3250, 116, 420, F + 3, F + 9, L.white, nc); for (let x = 2780; x < 3236; x += 26) K.box(x, x + 12, 126, 410, F + 8, F + 14, grey, nc); K.lathe(3190, 225, F + 14, [[70, 0], [74, 6], [84, 430], [79, 430], [69, 14], [0, 14]], L.white, 28); K.lathe(3190, 225, F + 300, [[80.5, 0], [83.5, 60]], L.dbl(L.blue), 28); K.cyl(3190, 225, F + 200, F + 760, 14, L.blueD, { r2: 32, seg: 14 }); K.tube([[3190, 225, F + 750], [3190, 225, F + 930], [3190, 247, F + 975], [3190, 272, F + 955], [3190, 274, F + 915]], 11, L.ash, { seg: 14 }); });

// ---- cây ở phần sân có trời
{ const z = L.pot(660, 330, 1, { r: 185, h: 380, stand: 60 }); tram(660, 330, z, 1650, 330, 620, [250, 1050, 110, 800]); }

// ---- 3 xe máy
const ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 14, 9), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
const rb = (x0, x1, y0, y1, z0, z1, r, mat) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return m; };
const tb = (pts, r, mat, seg = 8) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(p)), false, 'catmullrom', 0.4), seg, r * S, 6), mat);
const chrome = K.std({ color: '#d2d4d4', roughness: 0.22, metalness: 0.95 }), rub = K.std({ color: '#1c1c1c', roughness: 0.92 }), plast = K.std({ color: '#2a2a29', roughness: 0.75 }), alu = K.std({ color: '#8f9090', roughness: 0.4, metalness: 0.8 });
const lens = K.phy({ color: '#eef0ec', roughness: 0.08, clearcoat: 1 }), redL = K.phy({ color: '#7d1d18', roughness: 0.2, clearcoat: 0.8 }), plate = K.std({ color: '#eceae2', roughness: 0.6 });
const wheel = (x, R, tw, rim, spokes) => { const t = add(new THREE.TorusGeometry((R - tw) * S, tw * S, 8, 22), rub); t.position.copy(V3([x, 0, R]));
  const cy = (r, w, m, o) => { const c = add(new THREE.CylinderGeometry(r * S, r * S, w * S, 24, 1, !!o), m); c.rotation.x = Math.PI / 2; c.position.copy(V3([x, 0, R])); return c; };
  const r = R - tw * 1.75;
  if (!spokes) { cy(r, tw * 0.9, rim); cy(r * 0.62, tw * 1.15, rim); cy(r * 0.3, tw * 1.7, chrome); }
  else { const q = add(new THREE.TorusGeometry(r * S, 13 * S, 6, 28), rim); q.position.copy(V3([x, 0, R])); cy(34, 86, rim); const dk = cy(92, 6, chrome); dk.position.z = -38 * S;
    for (let i = 0; i < spokes; i++) { const a = i / spokes * 6.2832; K.bar([x + Math.cos(a) * 25, 0, R + Math.sin(a) * 25], [x + Math.cos(a + 0.25) * r, 0, R + Math.sin(a + 0.25) * r], 26, 14, rim); } } };
const arc = (x, z, R, a0, a1, hw, hh, mat) => loft(Array.from({ length: 9 }, (_, i) => { const t = (a0 + (a1 - a0) * i / 8) * Math.PI / 180, e = i === 0 || i === 8 ? 0.7 : 1; return [x + R * Math.cos(t), z + R * Math.sin(t), hw * e, hh]; }), mat, { p: 3, n: 14, sub: 1 });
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
  for (const s of [-1, 1]) { const h = ball(578, s * 82, 742, 60, lens, [0.55, 1.15, 0.6]); h.rotation.x = s * 0.25; ball(560, s * 128, 640, 34, L.butter, [0.5, 0.9, 1.3]); }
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
const blk = K.std({ color: '#3a4043', roughness: 0.7 }), tan = K.std({ color: '#c39a68', roughness: 0.62 });
L.group('Ba xe tay ga', () => { park('Xe tay ga cổ điển', CX[2], () => vespa(paint('#8fa9b6'), tan)); park('Xe tay ga trắng', CX[1], () => scoot(paint('#eceeeb'), blk)); park('Xe tay ga xám', CX[0], () => scoot(paint('#5d6a71', 0.4), blk)); });

// ---- đèn
const DL = [[1700, 1000], [2850, 1000], [1700, 2900], [2850, 2900]]; L.downs(DL.map(([x, y]) => [x, y, CL - 3])); for (const [x, y] of DL) K.rec('gara', 'dl', { x, y, txt: '9 W 3 000 K IP44' });
K.on('den', () => K.item('2 đèn cầu sữa Ø300', () => { for (const y of [1150, 2870]) globe(4270, y, CL - 14, 330, 150); })); for (const y of [1150, 2870]) K.rec('gara', 'pendant', { x: 4270, y, txt: 'cầu thủy tinh sữa Ø300, đáy ≈ +2 590, 10 W 2 700 K IP44' });
K.on('den', () => { K.box(3340, 4440, 150, 157, F + 1822, F + 1829, M.led, nc); L.spot(4000, 3300, 1); }); K.rec('gara', 'strip', { x: 3890, y: 154, txt: 'dưới kệ nón, 1,1 m, cảm biến' }); K.rec('gara', 'spot', { x: 4000, y: 3300, txt: 'rọi tủ điện, 4 000 K' });
K.on('den', () => L.group('2 đèn tường chụp vòm Ø200', () => { sconce('gara', 1, 'y', YA + 4, 1, 1180, 2320); sconce('gara', 1, 'y', YB - 4, -1, 660, 2320); }));
glow('y', 108, 1, 3310, 4470, 1100, 1822, { k: 0.4 }); glow('z', CL - 16, -1, 3500, 5040, 380, 1920, { type: 'pool', k: 0.24 }); glow('z', CL - 16, -1, 3500, 5040, 2100, 3640, { type: 'pool', k: 0.24 });
for (const [x, y] of DL) glow('z', F + 4, 1, x - 900, x + 900, y - 900, y + 900, { type: 'pool', k: 0.13 }); glow('z', F + 4, 1, 3500, 5200, 500, 3500, { type: 'pool', k: 0.12 });
for (const x of [1700, 2950]) glow('y', 3916, -1, x - 560, x + 560, 1000, 3000, { type: 'cone', k: 0.15 });
K.light(2300, 1500, CL - 700, { i: 2.8, d: 7 }); K.light(4270, 2100, F + 2350, { i: 2.4, d: 6 }); K.light(4300, 900, F + 1300, { i: 0.8, d: 3 }); K.light(700, 2000, F + 2200, { i: 1.3, d: 5 });

flush(); K.lathe = lathe0;
K.view(1, 'Từ cổng nhìn vào', 420, 1250, [5300, 1850, 1150]);
K.view(1, 'Góc thay giày', 4000, 2850, [4150, 100, 1120]);
K.view(1, 'Tranh tường, ba xe', 4700, 620, [2300, 3700, 1050]);
K.spec({ title: 'Hồ sơ · Khu xe, cổng', style: 'Đồi xanh vẽ trên tường sau dãy xe, góc thay giày bằng ván trắng và gỗ tần bì: về tới cổng là thấy nhà.',
  palette: [['Trắng mềm', C.wall, 'Ván soi và tường trục A, tường cửa'], ['Xanh đồi nhạt', '#c2d0d7', 'Lớp núi xa của tranh tường'], ['Xanh bụi', C.blue, 'Lớp đồi gần, nệm ghế, một xe'], ['Tần bì sáng', C.ash, 'Kệ, ghế, tủ giày, nẹp cửa'], ['Xám sáng nhám', C.out, 'Sàn chỗ để xe'], ['Xám đá', '#8d9597', 'Len chân, viền sàn'], ['Vàng bơ', C.butter, 'Áo mưa, mặt trời trong tranh']],
  rows: [
    ['Sàn khu xe', 'Gạch nhám 300 × 600 xám sáng, dày ≥ 10, R11, ron 3 epoxy, viền xám đá 110. Dốc 1,5 % ra rãnh thu nước ở cổng (x 240 → 360, nắp khe thép chịu tải xe, có hố lắng cát).'],
    ['Thảm gạch ô cờ', 'x 3 500 → 5 300: gạch mờ 300 × 300 trắng và xanh bụi nhạt, 6 × 12 viên nguyên, ngăn với khu xe bằng băng xám 100. Chọn R10 trở lên.'],
    ['Tranh tường trục B', 'Đồi núi 5 lớp màu, cao tới ≈ 2 600, trùm qua mặt cột. Sơn ngoại thất lau rửa được, phủ lớp bảo vệ mờ tới 1 200 vì bánh và tay lái hay quệt. Thợ kẻ băng keo theo bản in tỉ lệ 1:1.'],
    ['Ván soi trục A', 'Tấm xi măng sợi soi rãnh, bước 95, dày 8, sơn trắng: cao 1 180 ở khu xe, 2 060 ở góc thay giày. Gờ gỗ sơn dầu ngoài trời 24 × 44. Không dùng MDF ở đây.'],
    ['Len chân', 'Gạch xám đá cao 100, dày 12, keo epoxy.'],
    ['Trần', 'Khu xe: tấm chịu ẩm sơn trắng. Góc vào nhà: mảng ván trắng 1 890 × 3 760, nẹp gỗ.'],
    ['Chỗ để 3 xe', 'Ô chéo 75°, bước 800, x ≈ 1 060 → 3 420, vạch trắng. Lối đi giữa còn ≈ 1 450. Trước tủ điện và ổ sạc xe điện để trống ≈ 1 100.'],
    ['Tủ giày', '790 × 342 × 1 100, khung tần bì, 6 cánh lật sơn trắng, lỗ khoét tròn Ø34 thay tay nắm nên không nhô ra lối cửa. Chân tiện hở 130 dễ lau.'],
    ['Ghế, kệ nón, móc', 'Ghế 1 170 × 340 × 470, nệm vải ngoài trời xanh bụi. Thanh 7 núm ở +1 520. Kệ nón 1 180 × 290 ở +1 856, trên đầu người ngồi, bắt vào tường gạch bằng tắc kê.'],
    ['Chỗ áo mưa', 'Thanh móc 490 ở +1 720, khay hứng nước 490 × 304, ống cắm ô.'],
    ['Gương, cây', 'Gương tròn Ø580, tâm +1 560. Cây tràm vỏ trắng cao ≈ 2 000 trong chậu Ø370, đặt ở phần sân có trời.'],
    ['Đèn', '4 downlight 9 W 3 000 K; 2 cầu sữa Ø300 10 W 2 700 K; LED kệ nón 1,1 m có cảm biến; spot tủ điện 4 000 K; 2 đèn tường chụp vòm 6 W IP65.'],
    ['Bảo trì, chi phí', 'Rửa sàn bằng nước lau trung tính, vớt cát rãnh mỗi tháng, dầu gỗ 1 năm/lần, dặm sơn chân tường 2 – 3 năm/lần. Mức chi phí ước tính: trung bình.']],
  note: 'Khi mở 90°, cánh cửa chính phía trục A nằm sát trước tủ giày: hằng ngày nên mở cặp cánh phía trục B. Đo lại tại hiện trường trước khi đóng tủ.' });
},
// ================= 03 · BẾP TẦNG 1 (x 10 970 → 13 818) · cánh khung xanh nhạt dưới, ván soi trắng trên, gỗ tần bì ở tủ cao, hút mùi, khối cuối dãy
'03': () => {
cur = G[1]; LAYER = 'bep';
const F = K.F(1), CL = K.CL(1), M = K.M, CT = F + 900, TK = F + 2400, PL = F + 100, GO = CT - 55, TOPF = CT - 22, UZ = F + 1480, NZ0 = F + 1800, NZ1 = F + 2220, HZ = CT + 700, X0 = 10970, X1 = 13818, HT = CL - F;
const same = (a, b) => Math.abs(a - b) < 3, bbx = new THREE.Box3(), inside = m => { bbx.setFromObject(m); return [bbx.min.x, bbx.max.x, Math.min(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), Math.max(Math.abs(bbx.min.z), Math.abs(bbx.max.z)), bbx.min.y, bbx.max.y].map(v => v / S); };
const rmBox = (...q) => { let n = 0; for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; const a = inside(o); if (q.every((v, i) => same(v, a[i]))) { o.removeFromParent(); n++; } } if (n !== 1) console.error('s03 rmBox', q[0], q[2], q[4], n); };
const BL = pale(), WH = bead(), wood = L.ash, QU = quartz();
// ---- gỡ mặt cánh cũ, thay vật liệu mặt bàn, rãnh gola, hút mùi (thùng tủ giữ nguyên)
for (const o of [...G[1].children]) { if (!o.isMesh || o.userData.layer !== 'bep') continue; const a = inside(o); if (o.material === MAT.greige || o.material === MAT.walnutV) o.removeFromParent(); else if (o.material === MAT.stone) o.material = a[3] < 1925 ? L.ashH : QU; else if (o.material === MAT.steel && same(a[4], GO)) o.material = L.white; else if (o.material === MAT.blackGlass && same(a[4], HZ)) o.material = L.white; else if (o.material === MAT.walnut || (o.material === MAT.walnutIn && a[0] > 11300)) o.material = L.white; else if (o.material === MAT.greigeIn) o.material = a[4] < PL - 5 && a[5] < PL + 5 ? stoneG() : L.white; }

// ================= 1. SÀN, TƯỜNG, TRẦN
K.floor(1, X0, X1, 100, 3920, M.floorT1); K.floor(1, 10020, X0, 1270, 3920, M.floorT1);
K.item('Tấm hậu hốc tủ lạnh', () => { K.box(10022, X0, 3914, 3919, F, 2188, L.ashEnd, nc); K.box(10962, 10968, 3822, 3914, F, 2188, L.ashEnd, nc); });
K.on('san', () => K.box(13800, 13842, 275, 1310, F, F + 6, QU, nc));
const WH0 = 1030;
L.walls(() => { K.skin(1, 'y', 100, 1, 11270, 13720, WH0, HT, M.p1); for (const [a, b] of [[X0, 11270], [13720, X1]]) K.skin(1, 'y', 200, 1, a, b, 0, HT, M.p1); K.skin(1, 'x', X0, -1, 100, 204, 0, HT, M.p1); K.skin(1, 'x', 11270, 1, 104, 204, 0, HT, M.p1); K.skin(1, 'x', 13720, -1, 104, 204, 0, HT, M.p1); K.skin(1, 'y', 100, 1, 11270, 13720, 0, WH0, L.boards(C.wall, 95), [], 8); }, true);
L.walls(() => K.skin(1, 'x', X1, -1, 204, 1995, 0, HT, M.p1, [[275, 1995, 0, 2230]]));
K.on('tran', () => K.item('Hộp thạch cao trên tủ', () => { for (const [f, c, d, a, b] of [['y', 3570, -1, 11380, 13468], ['y', 3230, -1, X0, 11380], ['x', 13468, -1, 1995, 3570], ['x', 11380, 1, 3230, 3570], ['y', 1995, -1, 13468, X1], ['x', X0, -1, 3230, 3920]]) { const w = L.W(f, c, d); w.box(a, b, 0, 3, TK + 26, CL, M.p1, nc); w.round(a - (f === 'y' ? 14 : 0), b + (f === 'y' && b < X1 ? 14 : 0), 0, 16, TK, TK + 26, 5, L.ashH, nc); } }));   // phào gỗ mảnh chốt đỉnh tủ
K.ceil(1, X0, X1, 100, 3920, 2);
L.skirting(1, [['y', 108, 1, 11270, 13720], ['y', 204, 1, X0, 11282], ['y', 204, 1, 13708, X1], ['x', 11274, 1, 104, 204], ['x', 13716, -1, 104, 204], ['x', 13814, -1, 216, 275]]);

// ================= 2. ỐP BẾP: gạch vuông 100 × 100 trắng bóng, ron xanh bụi, xen vài viên xanh nhạt
const tile = (() => { const n = 10, s = 96, c = K.cvs(n * s), g = c.getContext('2d'), b = K.cvs(n * s), q = b.getContext('2d'); g.fillStyle = '#b3c3cb'; g.fillRect(0, 0, n * s, n * s); q.fillStyle = '#333'; q.fillRect(0, 0, n * s, n * s); const sp = { 13: 1, 27: 2, 38: 1, 46: 3, 54: 1, 62: 2, 71: 1, 85: 3, 99: 1, 8: 2 };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = sp[y * n + x], v = R(-0.012, 0.012); g.fillStyle = '#' + new THREE.Color(k === 1 ? '#a9bdc7' : k === 2 ? '#c9d6dc' : '#f5f6f3').offsetHSL(0, 0, v).getHexString(); g.fillRect(x * s + 1.5, y * s + 1.5, s - 3, s - 3); if (k === 3) { g.fillStyle = C.blue; g.beginPath(); g.moveTo(x * s + 2, y * s + s - 2); g.lineTo(x * s + s - 2, y * s + s - 2); g.lineTo(x * s + 2, y * s + 2); g.fill(); } const l = g.createLinearGradient(x * s, y * s, x * s + s, y * s + s); l.addColorStop(0, 'rgba(255,255,255,.25)'); l.addColorStop(1, 'rgba(70,90,100,.07)'); g.fillStyle = l; g.fillRect(x * s + 1.5, y * s + 1.5, s - 3, s - 3); const u = Math.round(R(205, 230)); q.fillStyle = `rgb(${u},${u},${u})`; q.fillRect(x * s + 2, y * s + 2, s - 4, s - 4); }
  const t = K.tx(c, 1000), t2 = K.tx(b, 1000, 1000, false); t.offset.y = t2.offset.y = -CT / 1000; return K.phy({ map: t, bumpMap: t2, bumpScale: 1, roughness: 0.22, clearcoat: 0.5 }); })();
for (const a of [['y', 3900, -1, 11380, 13720, 900, 1480], ['x', 13720, -1, 3812, 3892, 900, 1480], ['y', 3820, -1, 13712, 13790, 900, 1480], ['x', 13798, -1, 1995, 3812, 900, 1480], ['x', 13798, -1, 1995, 2970, 1480, 1600]]) K.skin(1, ...a, tile, [], 8, 'bep');
K.item('Nẹp gạch', () => K.box(13786, X1, 1989, 1996, CT, HZ + 40, L.ash, nc));

// ================= 3. BỒN RỬA + VÒI
rmBox(11380, 13720, 3250, 3920, PL, GO); rmBox(11380, 13720, 3270, 3920, GO, CT - 20); K.wipe(1, 11900, 12040, 3600, 3870, ['bep'], 895, 1260);
K.item('Thùng tủ dưới trục B', () => { const m = L.white, b = CT - 221; for (const [a, c] of [[11380, 11469], [12471, 13720]]) { K.box(a, c, 3250, 3920, PL, GO, m); K.box(a, c, 3270, 3920, GO, CT - 20, m); }
  K.box(11469, 12471, 3250, 3920, PL, b, m); K.box(11469, 12471, 3250, 3329, b, GO, m); K.box(11469, 12471, 3270, 3329, GO, CT - 20, m); K.box(11469, 12471, 3781, 3920, b, CT - 20, m); });
K.item('Vòi cầu trắng, cần gỗ', () => { const x = 11970, y = 3845, w = L.white; K.cyl(x, y, CT, CT + 10, 30, w); K.cyl(x, y, CT + 10, CT + 90, 20, w); K.tube([[x, y, CT + 90], [x, y, CT + 300], [x, y - 14, CT + 338], [x, y - 60, CT + 352], [x, y - 180, CT + 352], [x, y - 222, CT + 338], [x, y - 236, CT + 300], [x, y - 236, CT + 226]], 12, w, { seg: 48 }); K.cyl(x, y - 236, CT + 196, CT + 232, 17, w, { r2: 14 }); L.leg([x + 16, y, CT + 62], [x + 40, y, CT + 66], 9, 9, w); L.leg([x + 38, y, CT + 66], [x + 118, y, CT + 92], 9, 7, L.ash);
  K.lathe(x + 190, 3840, CT, [[0, 0], [34, 0], [36, 6], [36, 110], [26, 132], [12, 138], [12, 152], [0, 152]], L.glazeB, 20); K.tube([[x + 190, 3840, CT + 150], [x + 190, 3840, CT + 172], [x + 190, 3790, CT + 170]], 5, L.white, { seg: 10 }); });
K.item('Giá ráo, thoát nước', () => { for (let i = 0; i < 9; i++) L.leg([11505 + i * 32, 3322, CT + 8], [11505 + i * 32, 3788, CT + 8], 7, 7, L.ash, 8); for (const y of [3345, 3765]) L.rd(11490, 11776, y - 10, y + 10, CT, CT + 10, 4, L.ashH); for (const x of [11720, 12220]) { K.cyl(x, 3555, CT - 207, CT - 203, 55, MAT.inox); K.cyl(x, 3555, CT - 203, CT - 201, 34, L.coal); } });

// ================= 4. MẶT CÁNH
const wB = L.W('y', 3250, -1), wS = L.W('x', 13250, -1), wE = L.W('y', 1330, -1);
K.item('Cánh tủ dưới khung xanh nhạt', () => { const z1 = TOPF;
  wB.box(11382, 11418, 0, 14, PL + 2, z1, BL); for (const [a, b, k] of [[11420, 11970, 1], [11970, 12520, -1], [12520, 12970, 0], [12970, 13230, -1]]) { shaker(wB, a, b, PL, z1, 0, 20, BL); if (k) knob(wB, k > 0 ? b - 28 : a + 28, z1 - 70, 20); }
  L.rd(12600, 12890, 3194, 3208, z1 - 40, z1 - 24, 6, L.ashH); for (const x of [12625, 12865]) L.leg([x, 3230, z1 - 32], [x, 3206, z1 - 32], 6, 6, L.ashEnd, 10);            // tay kéo gỗ máy rửa bát
  shaker(wS, 1920, 2200, PL, z1, 0, 20, BL); knob(wS, 2172, z1 - 70, 20); wS.box(2202, 2838, 0, 20, PL + 2, F + 198, BL); wS.box(2202, 2838, 0, 16, F + 812, z1, BL); for (const [a, b] of [[2202, 2220], [2820, 2838]]) wS.box(a, b, 0, 16, F + 198, F + 812, BL);
  for (const [p, q] of [[PL, F + 360], [F + 360, F + 610], [F + 610, z1]]) { shaker(wS, 2840, 3228, p, q, 0, 20, BL, 40); knob(wS, 3034, (p + q) / 2, 20); } });
K.item('Khối cuối dãy ốp gỗ tần bì', () => { K.box(12767, 12785, 1332, 1918, F, CT - 20, wood); K.box(12785, 13230, 1900, 1918, PL, CT - 20, wood); for (const [a, b, k] of [[12787, 13300, 1], [13300, 13816, -1]]) { wE.round(a + 2, b - 2, 0, 20, PL + 2, TOPF, 3, wood); hole(wE, k > 0 ? b - 48 : a + 48, TOPF - 70, 20, 18); } });
K.item('Mặt gỗ dày 40, khối cuối dãy', () => { L.rd(12757, X1, 1302, 1922, CT - 38, CT + 2, 9, L.ashH); });
const PT = L.pegRail(1, 'x', 12767, -1, 1370, 1880, 800, { step: 150, name: 'Thanh móc khăn' });
K.item('Khăn ô vuông, găng nhấc nồi', () => { L.rd(12712, 12738, PT[0] - 20, PT[0] + 130, F + 330, F + 800, 9, L.check(C.blueD, 60)); L.rd(12714, 12740, PT[3] - 75, PT[3] + 75, F + 590, F + 748, 12, L.wool(C.blue, 14)); K.tube([[12724, PT[3] - 10, F + 744], [12716, PT[3], F + 806], [12724, PT[3] + 10, F + 744]], 3, L.white, { seg: 8 }); });
K.item('Tủ cao, hốc tủ lạnh ốp tần bì', () => { const w = L.W('y', 3250, -1); K.box(10000, 10020, 3212, 3920, F, 1975, wood); K.box(10970, 10990, 3250, 3820, F, PL, wood); K.box(10968, 10971, 3250, 3820, PL, TK, wood, nc); K.box(11380, 11383, 3250, 3822, PL, TK, wood, nc); K.box(11272, 11380, 3821, 3919, PL, TK, wood, nc);
  for (const [p, q] of [[PL, F + 1250], [F + 1250, TK]]) w.round(10972, 11378, 0, 20, p + 2, q - 2, 3, wood); hole(w, 11330, F + 1160, 20, 20); hole(w, 11330, F + 1340, 20, 20);
  const v = L.W('y', 3230, -1); for (const [a, b, k] of [[10020, 10495, 1], [10495, 10970, -1]]) { v.round(a + 2, b - 2, 0, 20, F + 1882, 2188, 3, WH); hole(v, k > 0 ? b - 45 : a + 45, F + 1925, 20, 15); } });
// tủ trên: ván soi trắng; ô x 12 480 → 12 900 mở thành kệ gỗ để chén đĩa
rmBox(11380, 12900, 3590, 3920, UZ, TK); K.wipe(1, 12960, 13400, 3690, 3890, ['bep'], 1825, 2070);
K.item('Tủ trên ván soi trắng', () => { const w = L.W('y', 3590, -1), h = L.W('x', 13488, -1); K.box(11382, 12478, 3590, 3920, UZ, TK, L.white); for (const [a, b, k] of [[11384, 11930, 1], [11930, 12480, -1]]) { w.round(a + 2, b - 2, 0, 20, UZ, TK - 2, 3, WH); knob(w, k > 0 ? b - 34 : a + 34, UZ + 60, 20); }
  w.round(12902, 13458, 0, 20, UZ, NZ0 - 34, 3, WH); knob(w, 13180, UZ + 50, 20); w.round(12902, 13458, 0, 20, NZ1 + 34, TK - 2, 3, WH); w.round(13462, 13718, 0, 20, UZ, TK - 2, 3, WH); K.box(13716, 13798, 3570, 3820, UZ, TK, L.white);
  for (const [a, b, k] of [[2972, 3270, -1], [3270, 3568, 1]]) { h.round(a + 2, b - 2, 0, 20, UZ, TK - 2, 3, WH); knob(h, k > 0 ? a + 34 : b - 34, UZ + 60, 20); } });
K.item('Kệ mở tần bì trong dãy tủ trên', () => { const y0 = 3572; for (const [a, b] of [[12482, 12500], [12882, 12900]]) K.box(a, b, y0, 3900, UZ, TK - 2, wood); K.box(12500, 12882, 3885, 3900, UZ, TK - 2, L.white); for (const z of [UZ, UZ + 300, UZ + 600, TK - 22]) K.box(12500, 12882, y0 + 4, 3888, z, z + 20, L.ashH);
  const z = UZ + 20; for (let i = 0; i < 5; i++) K.lathe(12590, 3740, z + i * 11, [[0, 0], [62, 0], [96, 14], [94, 17], [60, 6], [0, 6]], i === 3 ? L.blue : L.white, 28); for (let i = 0; i < 3; i++) L.bowl(12790, 3740, z + i * 24, 66, i === 1 ? L.glazeB : L.white); const q = z + 300; for (const [x, m] of [[12560, L.white], [12650, L.blue], [12740, L.white], [12828, L.stoneware]]) K.lathe(x, 3700, q, [[0, 0], [30, 0], [36, 10], [37, 82], [33, 82], [31, 10], [0, 8]], m, 20); L.vase(12590, 3760, q + 300, 'jug', 0.92, L.white); L.rd(12700, 12850, 3690, 3830, q + 300, q + 420, 10, L.wickerM); });
K.item('Hộp hút mùi ốp gỗ', () => { const h = L.W('x', 13488, -1); h.round(1997, 2970, 0, 20, HZ + 42, TK - 2, 3, wood); h.round(1995, 2972, 0, 74, HZ + 2, HZ + 58, 8, L.ashH); K.box(13488, X1, 1996, 2070, HZ, TK, wood); K.ext('x', gab(2430, 2610, HZ + 330, HZ + 445, HZ + 530), 13464.5, 13468, L.white, [gab(2444, 2596, HZ + 344, HZ + 438, HZ + 512)]); });
K.item('Đáy máy hút mùi', () => { for (const [a, b] of [[2110, 2505], [2535, 2930]]) K.box(13520, 13770, a, b, HZ - 4, HZ, MAT.inox, nc); });
// ---- hốc ông Táo: mặt tủ khoét hình mái nhà
K.item('Hốc ông Táo hình mái nhà', () => { const z0 = NZ0, zt = NZ1; K.ext('y', [[12902, z0 - 32], [13458, z0 - 32], [13458, zt + 32], [12902, zt + 32]], 3570, 3590, L.white, [gab(12936, 13424, z0 + 4, z0 + 236, zt + 12)]); const g = gab(12928, 13432, z0 - 6, z0 + 240, zt + 20), i = gab(12944, 13416, z0 + 10, z0 + 232, zt + 4); K.ext('y', g, 3560, 3572, L.ash, [i]); K.box(12902, 13458, 3590, 3900, z0 - 8, z0 + 2, L.ashH); K.box(12902, 13458, 3892, 3899, z0, zt, L.ash, nc); });
K.item('Bàn thờ ông Táo', () => { const x = 13180, z = NZ0 + 25, red = K.std({ color: '#b4553f', roughness: 0.7 }); L.rd(x - 80, x + 80, 3855, 3880, z, z + 20, 4, L.ash); K.ext('y', gab(x - 66, x + 66, z + 20, z + 170, z + 226), 3862, 3876, red); K.ext('y', gab(x - 48, x + 48, z + 36, z + 158, z + 200), 3859, 3863, L.butter);
  K.lathe(x, 3765, z, [[0, 0], [38, 0], [40, 8], [56, 34], [58, 62], [50, 62], [46, 50], [0, 48]], L.glazeB); for (const [d, h] of [[-9, 165], [0, 185], [9, 160]]) K.cyl(x + d, 3765, z + 46, z + h, 1.6, red, { seg: 6 }); for (const s of [-1, 1]) { L.vase(x + s * 160, 3790, z, 'bottle', 0.55, L.white); K.lathe(x + s * 100, 3725, z, [[0, 0], [14, 0], [24, 26], [21, 26], [12, 6], [0, 5]], L.white, 16); } });
{ const o = []; for (const s of [-1, 1]) blooms(o, 13180 + s * 160, 3790, NZ0 + 125, 30, 60, 6, [0.13, 0.75, 0.68], 26); K.inst(leafG, M.leaf, o); }

// ================= 5. THANH MÓC TRƯỚC GẠCH, ĐỒ TRÊN MẶT BẾP
const PK = L.pegRail(1, 'y', 3892, -1, 11420, 12470, 1395, { step: 118 });
K.item('Ca tráng men, muôi gỗ, khăn', () => { const z = F + 1395, mug = (a, m) => { K.cyl(a, 3836, z - 108, z - 24, 40, m, { seg: 22 }); K.cyl(a, 3836, z - 26, z - 23, 41.5, L.coal, { seg: 22 }); const t = add(new THREE.TorusGeometry(27 * S, 5 * S, 8, 20), m); t.position.copy(V3([a, 3836, z - 28])); t.rotation.y = Math.PI / 2; t.scale.set(1, 1, 1); }; mug(PK[1], L.white); mug(PK[2], L.blue); mug(PK[3], L.white);
  for (const [i, q] of [[6, 0], [7, 1], [8, 2]]) { const a = PK[i], y = 3840; L.leg([a, y, z + 4], [a, y, z - 190], 6, 7, L.ash, 10); if (q === 1) L.rd(a - 27, a + 27, y - 4, y + 4, z - 275, z - 180, 4, L.ash); else L.ball(a, y, z - 220, 32, q ? L.ashEnd : L.ash, [1, 0.45, 1.2]); }
  L.rd(PK[0] - 45, PK[0] + 45, 3832, 3850, z - 300, z + 8, 7, L.stripe(C.blueD, 40)); });
K.item('Thớt gỗ', () => { const put = (m, x, y) => { m.geometry.translate(0, 0, 0); m.rotation.x = -0.17; m.position.copy(V3([x, y, CT])); }; const a = K.lathe(0, 0, 0, [[0, 0], [150, 0], [155, 8], [150, 18], [0, 18]], L.ash, 40); a.rotation.x = Math.PI / 2 - 0.17; a.position.copy(V3([12800, 3826, CT + 156])); const b = L.rd(-105, 105, -9, 9, 0, 300, 9, L.ashEnd); b.position.set(0, 0, 0); b.geometry.translate(0, 150 * S, 0); put(b, 12960, 3822); });
L.group('Hũ gốm, nồi men, bát chanh', () => { K.item('Hũ gốm, ống đũa', () => { const jar = (x, y, r, h, m) => { K.lathe(x, y, CT, [[0, 0], [r * 0.92, 0], [r, 8], [r, h - 8], [r * 0.94, h], [0, h]], m, 26); K.cyl(x, y, CT + h, CT + h + 16, r * 0.97, L.ash, { seg: 26 }); L.ball(x, y, CT + h + 25, 11, L.ash); }; jar(13610, 3730, 60, 170, L.white); jar(13475, 3780, 52, 128, L.blue); jar(13490, 3650, 42, 88, L.white);
  K.lathe(13690, 3300, CT, [[0, 0], [54, 0], [58, 8], [58, 150], [53, 150], [52, 16], [0, 16]], L.stoneware, 26); for (const [dx, dy, h] of [[-20, 12, 300], [14, -18, 320], [22, 20, 285]]) { L.leg([13690 + dx * 0.6, 3300 + dy * 0.6, CT + 20], [13690 + dx * 1.7, 3300 + dy * 1.7, CT + h - 50], 5, 6, L.ash, 8); L.ball(13690 + dx * 1.9, 3300 + dy * 1.9, CT + h - 25, 26, L.ash, [0.45, 1, 1.4]); } });
K.item('Nồi tráng men xanh', () => { const x = 13520, y = 2700, z = CT + 7; K.lathe(x, y, z, [[0, 0], [108, 0], [118, 10], [120, 116], [124, 120], [0, 120]], L.glazeB, 40); K.lathe(x, y, z + 120, [[122, 0], [124, 6], [90, 26], [30, 36], [0, 37]], L.glazeB, 40); K.cyl(x, y, z + 156, z + 172, 9, L.ash); K.cyl(x, y, z + 170, z + 184, 21, L.ash, { r2: 18 }); for (const s of [-1, 1]) K.tube([[x - 34, y + s * 116, z + 88], [x - 26, y + s * 152, z + 92], [x + 26, y + s * 152, z + 92], [x + 34, y + s * 116, z + 88]], 8, L.glazeB, { seg: 14 }); });
K.item('Bát chanh, khay gỗ', () => { L.rd(12880, 13260, 1450, 1720, CT + 2, CT + 20, 8, L.ashEnd); L.bowl(13090, 1590, CT + 20, 130, L.white); const y = K.std({ color: '#e6c659', roughness: 0.55 }); for (const [dx, dy, dz] of [[-44, 16, 62], [36, 40, 62], [26, -42, 60], [-30, -44, 62], [0, 4, 100]]) L.ball(13090 + dx, 1590 + dy, CT + 20 + dz, 34, y, [1.2, 1, 0.95]); });
});
{ const o = []; K.item('Chậu rau thơm tráng men', () => { for (const [y, r, h, m] of [[1400, 60, 112, L.white], [1530, 54, 100, L.blue], [1795, 62, 116, L.white]]) { K.lathe(13730, y, CT, [[0, 0], [r * 0.8, 0], [r, h - 6], [r + 4, h], [r * 0.9, h], [r * 0.85, h - 14], [0, h - 14]], m, 26); K.cyl(13730, y, CT + h - 16, CT + h - 11, r * 0.86, L.soil, nc); } });
  bush(o, 13730, 1400, CT + 100, 85, 170, 80, { len: 46, asp: 0.6 }); tuft(o, 13730, 1530, CT + 90, 210, 60, { w: 7, spread: 0.35 }); bush(o, 13730, 1795, CT + 105, 95, 200, 90, { len: 34, asp: 0.5, hue: [0.27, 0.33] }); K.inst(leafG, M.leaf, o); }

// ================= 6. QUẠT TRẦN Ø1 100 CÓ ĐÈN (12 200, 2 150)
const QX = 12200, QY = 2150, QZ = CL - 280;
K.wipe(1, 11600, 12800, 1550, 2750, ['bep'], 2650, 3300);
K.item('Quạt trần Ø1 100 + đèn', () => { const b = L.white; K.lathe(QX, QY, CL - 55, [[14, 0], [40, 4], [66, 30], [70, 53], [0, 53]], b); K.cyl(QX, QY, QZ + 60, CL - 50, 11, b); K.lathe(QX, QY, QZ - 30, [[0, 0], [108, 0], [114, 10], [112, 46], [84, 70], [18, 84], [0, 84]], b, 36); K.cyl(QX, QY, QZ + 52, QZ + 64, 40, L.ash);
  const sh = new THREE.Shape(); sh.moveTo(0.10, -0.030); sh.lineTo(0.20, -0.052); sh.lineTo(0.485, -0.066); sh.absarc(0.485, 0, 0.066, -Math.PI / 2, Math.PI / 2, false); sh.lineTo(0.20, 0.052); sh.lineTo(0.10, 0.030); sh.closePath();
  for (let i = 0; i < 3; i++) { const g = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1, curveSegments: 12 }); g.scale(1000 * S, 1000 * S, 1000 * S); const u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getY(k) * 1000, u.getX(k) * 1000); g.rotateX(-Math.PI / 2 + 0.2); g.rotateY(i * 2.0944 + 0.42); add(g, L.ash).position.copy(V3([QX, QY, QZ + 12])); } });

// ================= 7. TƯỜNG A: kệ đứng ăn sáng, kệ đĩa treo
const LX0 = 11750, LX1 = 13250;
L.group('Kệ đứng ăn sáng, 2 đôn cao', () => { L.stool(12340, 330, 1, { r: 150, h: 690 }); L.stool(12720, 330, 1, { r: 150, h: 690 }); const z = F + WH0; K.ext('z', [[LX0, 108], [LX1, 108], [LX1, 220], [LX1 - 24, 276], [LX1 - 80, 300], [LX0 + 80, 300], [LX0 + 24, 276], [LX0, 220]], z, z + 30, L.ashH); L.ledge(1, 'y', 100, 1, 11272, LX0, WH0, 40); L.ledge(1, 'y', 100, 1, LX1, 13718, WH0, 40); for (const x of [LX0 + 170, LX1 - 170]) K.ext('x', [[108, z], [276, z], [276, z - 20], [128, z - 170], [108, z - 170]], x - 11, x + 11, L.ash); });
const KX0 = 11850, KX1 = 13150;
L.group('Kệ đĩa treo 1 300 × 690 × 130', () => { K.item('Kệ đĩa treo 1 300 × 690 × 130', () => { const z0 = F + 1400, z1 = F + 2090, Y0 = 104, Y1 = 234; for (const x of [KX0, KX1 - 20]) K.ext('x', [[Y0, z0], [Y0 + 70, z0], [Y1, z0 + 60], [Y1, z1 - 40], [Y0 + 80, z1], [Y0, z1]], x, x + 20, L.ash); for (const z of [z0 + 70, z0 + 380]) { L.rd(KX0 + 20, KX1 - 20, Y0, Y1, z, z + 18, 4, L.ashH); L.leg([KX0 + 20, Y1 - 10, z + 70], [KX1 - 20, Y1 - 10, z + 70], 7, 7, L.ashEnd, 10); K.box(KX0 + 20, KX1 - 20, Y1 - 34, Y1 - 26, z + 18, z + 24, L.ashEnd); } L.rd(KX0 + 20, KX1 - 20, Y0, Y0 + 18, z0, z0 + 50, 4, L.ashH); L.rd(KX0 + 20, KX1 - 20, Y0, Y0 + 60, z1 - 22, z1 - 4, 4, L.ashH);
  for (let i = 0; i < 6; i++) { const x = KX0 + 125 + i * 210; L.leg([x, Y0 + 16, z0 + 24], [x, Y0 + 62, z0 + 32], 7, 6, L.ashEnd, 8); } });
K.item('Đĩa, ca trên kệ', () => { const z0 = F + 1400, pl = (x, z, r, m, m2) => { const g = new THREE.Group(), p = cur; cur = g; K.lathe(0, 0, 0, [[0, 0], [r * 0.6, 0], [r, 14], [r - 2, 18], [r * 0.58, 6], [0, 6]], m, 36); if (m2) K.lathe(0, 0, 6.6, [[0, 0], [r * 0.4, 0], [r * 0.4, 0.8], [0, 0.8]], m2, 30); cur = p; g.rotation.x = Math.PI / 2 + 0.17 * -1; g.position.copy(V3([x, 122, z + r + 1])); cur.add(g); };
  [[0, 118, L.white, L.blue], [1, 105, L.blue], [2, 118, L.white], [3, 118, L.stoneware, L.butter], [4, 105, L.white, L.blueD]].forEach(([i, r, m, q]) => pl(KX0 + 155 + i * 248, z0 + 88, r, m, q)); [[0, 105, L.white], [1, 105, L.white, L.blue], [2, 92, L.blueD]].forEach(([i, r, m, q]) => pl(KX0 + 145 + i * 235, z0 + 398, r, m, q));
  const z = z0 + 398; L.vase(12800, 168, z, 'jug', 1, L.white); L.house(12920, 165, z, 62, 118, 44, L.blue); K.lathe(13040, 168, z, [[0, 0], [44, 0], [54, 84], [50, 84], [44, 70], [0, 70]], L.white, 24);
  for (const [i, m] of [[0, L.white], [1, L.blue], [3, L.white], [5, L.stoneware]]) { const x = KX0 + 125 + i * 210, h = z0 + 30; K.cyl(x, 160, h - 104, h - 22, 38, m, { seg: 20 }); const t = add(new THREE.TorusGeometry(24 * S, 5 * S, 8, 18), m); t.position.copy(V3([x, 160, h - 20])); t.rotation.y = Math.PI / 2; } });
});
{ const o = []; bush(o, 13040, 170, F + 1860, 80, 150, 60, { len: 40, asp: 0.6 }); K.inst(leafG, M.leaf, o); }
K.item('Trên kệ ăn sáng', () => { const q = F + WH0 + 30; for (const x of [12330, 12640]) { K.lathe(x, 206, q, [[0, 0], [38, 0], [64, 9], [62, 12], [36, 4], [0, 4]], L.white, 28); K.lathe(x, 206, q + 5, [[0, 0], [26, 0], [36, 26], [38, 60], [34, 60], [31, 26], [0, 10]], L.blue, 22); } L.books(12900, 124, q, [[210, 150, 22, L.white], [195, 140, 18, L.blue]]); L.house(11900, 190, q, 56, 104, 44, L.ashEnd); L.candle(11990, 190, q, 110); });
K.item('Điều hoà treo tường', () => { L.rd(12060, 12940, 104, 312, F + 2300, F + 2590, 26, L.white); K.box(12090, 12910, 296, 314, F + 2318, F + 2324, L.coal, nc); K.box(12100, 12900, 210, 300, F + 2298, F + 2301, L.coal, nc); });

// ================= 8. RÈM XẾP CỬA SAU
K.item('Rèm xếp vải trắng viền sọc', () => { const z = F + 2232; L.rd(13736, 13814, 255, 1990, z, z + 96, 6, L.ashH); const m = once('blind', () => K.std({ color: '#f1efe9', roughness: 0.95, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  const ro = (a, b, d) => { const n = d > 200 ? 3 : 2, h = d / n; for (let i = 0; i < n; i++) { const t = L.rd(13776 - i * 4, 13784 - i * 4, a, b, z - d + i * h * 0.92, z - d + i * h * 0.92 + h + 8, 3, m, nc); } K.box(13767, 13792, a, b, z - d - 4, z - d + 26, L.wool(C.blue, 14), nc); }; ro(1330, 1972, 420); ro(300, 1300, 120); });

// ================= 9. THẢM CHẠY TRƯỚC BỒN
L.rug(1, 11560, 12900, 2560, 3110, 'stripe', { t: 9 }); K.contact(1, 12790, 13800, 1340, 1900, 0.32);

// ================= 10. ĐÈN
K.relight('bep', 1, X0, X1, 100, 3920); cur = G[1];
{ const dls = [[11650, 700], [12550, 700], [13350, 700]], sps = [[11800, 2870], [12880, 2560], [12900, 2950]]; L.downs(dls.map(([x, y]) => [x, y, CL - 2])); L.group('Spot trắng', () => { for (const [x, y] of sps) L.spot(x, y, 1); });
  K.on('den', () => K.item('LED bếp, đèn quạt', () => { K.lathe(QX, QY, QZ - 78, [[0, 0], [50, 6], [84, 24], [98, 48], [0, 48]], L.opal, 36, nc); K.box(11395, 13705, 3860, 3872, UZ - 9, UZ - 1, M.led, nc); K.box(13760, 13772, 2985, 3570, UZ - 9, UZ - 1, M.led, nc); K.box(13110, 13250, 3594, 3606, NZ1 - 4, NZ1 + 2, M.led, nc); for (const y of [2250, 2790]) K.cyl(13455, y, HZ - 1, HZ + 3, 26, M.lamp, nc); K.box(KX0 + 30, KX1 - 30, 118, 126, F + 1392, F + 1398, M.led, nc); }));
  L.coneLamp(13080, 1610, F + 1800, { r: 165, h: 170, mat: L.butter });
  const c = '#ffe0b8'; glow('y', 3892, -1, 11390, 13710, 900, 1475, { k: 0.2, color: c }); glow('x', 13790, -1, 2975, 3810, 900, 1475, { k: 0.18, color: c }); glow('x', 13790, -1, 2080, 2960, 900, 1590, { k: 0.16, color: c }); glow('y', 108, 1, KX0, KX1, 1065, 1395, { k: 0.34 }); glow('y', 3890, -1, 12940, 13420, 1810, 2060, { k: 0.35 }); glow('z', CT + 2, 1, 12830, 13330, 1360, 1860, { type: 'pool', k: 0.16 });
  for (const [x, y] of dls) glow('z', F + 5, 1, x - 550, x + 550, y - 450, y + 450, { type: 'pool', k: 0.12 });
  K.light(QX, QY, QZ - 130, { i: 2.1, d: 5.5 }); K.light(12250, 3300, F + 1270, { i: 0.55, d: 2.4 }); K.light(13300, 2520, F + 1420, { i: 0.5, d: 2.2, color: '#ffe3bd' }); K.light(11500, 1500, F + 2150, { i: 1.4, d: 4.2 });
  K.KIT = [...dls.map(p => ['dl', ...p]), ['pendant', 13080, 1610], ['fan', QX, QY], ...sps.map(p => ['spot', ...p]), ['led', 0, 0], ['led2', 0, 0]]; tally('bep', 'den', K.KIT.length); K.rec('bep', 'strip', { txt: 'dưới kệ đĩa trục A, 1,2 m, 2 700 K' }); }

flush();
K.view(1, 'Từ thang vào bếp', 10800, 800, [12900, 2800, 1200]);
K.view(1, 'Bồn rửa, gạch vuông', 11900, 1500, [12500, 3900, 1250]);
K.view(1, 'Kệ đĩa tường A', 12450, 2650, [12500, 100, 1330]);
K.spec({ title: 'Hồ sơ · Bếp tầng 1', style: 'Bếp nhà gỗ ven biển: cánh khung xanh nhạt, ván soi trắng, gạch vuông trắng ron xanh, đồ treo lên núm gỗ, một chụp đèn vàng bơ.',
  palette: [['Trắng mềm', C.wall, 'Tường, ván soi trục A'], ['Trắng sơn bệt', C.white, 'Cánh tủ trên, vòi, quạt'], ['Xanh bụi nhạt', C.blueL, 'Cánh khung tủ dưới'], ['Tần bì sáng', C.ash, 'Tủ cao, hộp hút mùi, kệ, khối cuối dãy'], ['Gạch trắng', '#f5f6f3', 'Ốp bếp 100 × 100, ron xanh bụi #b3c3cb'], ['Đá trắng hạt mịn', '#f2f3f0', 'Mặt bếp'], ['Vàng bơ', C.butter, 'Đèn thả trên khối cuối dãy']],
  rows: [
    ['Sàn', 'Gạch vân gỗ nhạt 200 × 1 200, ron 2, liền mạch từ phòng khách. Chọn R10 vì gần bồn rửa.'],
    ['Tường, len chân', 'Sơn trắng mềm lau được, phối theo mẫu. Trục A: tấm xi măng sợi soi rãnh sơn trắng cao 1 030, gờ gỗ trên đỉnh. Len trắng 90 × 14.'],
    ['Trần', 'Thạch cao trắng, đáy +3 240. Trên tủ đóng hộp thạch cao kín, chốt bằng phào gỗ 26 × 16.'],
    ['Ốp bếp', 'Gạch men bóng 100 × 100 × 8, trắng, cứ 10 viên xen 1 viên xanh nhạt; ron 2 epoxy xanh bụi để không lộ ố. Hàng dưới nguyên viên từ mặt đá. Mua dư 10 %.'],
    ['Tủ dưới', 'Giữ thùng và chia khoang. Cánh khung (shaker) MDF chống ẩm sơn 2K mờ xanh nhạt, khung rộng 52, núm gỗ Ø32. Máy rửa bát tay kéo gỗ 290. Không còn rãnh gola.'],
    ['Tủ trên', 'Cánh ván soi trắng bước 70, đỉnh 2 400. Ô x 12 480 → 12 900 mở thành kệ tần bì 3 tầng để chén đĩa dùng hằng ngày.'],
    ['Tủ cao, tủ lạnh', 'Tủ kho kéo và vách hốc tủ lạnh ốp tần bì, lỗ khoét tròn thay tay nắm. Tủ lạnh 4 cánh R ≤ 840, giữ khe thoát nhiệt.'],
    ['Mặt bếp', 'Thạch anh nhân tạo trắng hạt mịn dày 20, cao 900. Khối cuối dãy: gỗ tần bì ghép dày 40 phủ dầu thực phẩm, chỉ để đồ khô, không đặt nồi nóng.'],
    ['Hốc ông Táo', 'Giữ vị trí, đáy +1 800; mặt khoét hình mái nhà 472 × 414, nẹp gỗ. Lót thép sơn trắng ở nóc hốc chống ám khói.'],
    ['Bồn, vòi, hút mùi', 'Bồn 2 hố 1 000 × 450; vòi cầu trắng mờ, cần gỗ hoặc kim loại sơn vân gỗ. Hút mùi âm 900, đáy cách bếp 700, viền gỗ cách mép vùng nấu ≥ 90; gỗ phủ PU chịu ẩm.'],
    ['Tường trục A', 'Kệ đứng ăn sáng 1 500 × 200, mặt +1 060. Kệ đĩa treo 1 300 × 690 × 130 có thanh chặn, 6 núm treo ca. 2 đôn Ø300 × 690 đẩy dưới kệ. Lối đi hẹp nhất cạnh khối cuối dãy ≈ 1 000.'],
    ['Đèn, quạt', '3 downlight 9 W, 3 spot 7 W, LED dưới tủ 2,9 m 3 000 K; đèn thả chụp côn Ø330 7 W 2 700 K, đáy +1 800; LED kệ đĩa 1,2 m. Quạt 3 cánh gỗ Ø1 100 có đèn 18 W tại (12 200, 2 150). CRI ≥ 90.'],
    ['Rèm, thảm', 'Rèm xếp vải chống cháy trắng viền xanh, cuốn lên khi nấu. Thảm chạy 1 340 × 550 giặt máy, đế chống trượt.'],
    ['Bảo trì, chi phí', 'Lau cánh ngay khi dính dầu, dầu lại mặt gỗ 6 tháng/lần, rửa lọc hút mùi mỗi tháng. Mức chi phí ước tính: trung bình.']],
  note: 'Vị trí thiết bị, cấp thoát nước, ổ cắm giữ nguyên; nâng đế ổ thêm 8 theo chiều dày gạch. Kệ đĩa và kệ đứng bắt vào tường gạch bằng tắc kê thép. Rèm cửa sổ cách mép bếp từ ≈ 160 nên bắt buộc dùng vải chống cháy.',
  replaces: ['Bếp · vật liệu, thiết bị, đèn'] });
},
// ================= 04 · CẦU THANG, TẦNG 1 → TUM · tường trục B bốn nấc xanh nhạt dần lên trời, đàn én gỗ, chùm đèn giấy
// Lòng thang trống: x 9 080 → 10 010, y 1 275 → 2 960. Mép chao đèn nằm trong x 9 261 → 9 829, y 1 536 → 2 744, cách tay vịn ≥ 185.
'04': () => {
const M4 = K.M, Gs = st => G[Math.min(st, 3)], AS = L.ash, WT = L.white, SKY = { 1: '#9fb4c0', 2: '#b4c6cf', 3: '#ccd9de', 4: '#e2e9ea' }, sky = st => L.paint(SKY[st]);
const FL4 = st => { const z0 = LV[st], R = (LV[st + 1] - z0) / 21; return { z0, R, zc1: z0 + 8 * R, zc2: z0 + 13 * R, soff: TS * Math.hypot(R, T) / T }; }, ZC4 = 13560, RL4 = { 1: 'thang1', 2: 'hl2', 3: 'hl3', 4: 'tum' };
const s2f = (st, x) => { const { zc1, zc2, R, soff } = FL4(st); return x <= 9020 ? zc1 - 104 : x >= 10020 ? zc2 - 104 : zc1 - soff - 4 + (x - 9020) * R / T; };   // đáy bụng thang sát tường B
// ---- 1. dọn
K.wipe(1, 8100, 10015, 2000, 3930, ['tugam']);
const forget = (r, t, f) => { for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === r && o.t === t && f(o)) { LREC.splice(i, 1); RC[r].den--; } } };
for (const st of [1, 2, 3]) { K.wipe(st, 8120, 10970, 500, 800, ['den'], 3150, 3300); K.wipe(st, 9400, 9600, 2100, 3500, ['den'], 3200, 3500); forget(RL4[st], 'dl', o => o.x > 8120 && o.x < 10970); }
for (const st of [2, 3]) { const h = 8 * FL4(st).R + 1700; K.wipe(st, 8110, 8260, 3350, 3600, ['den'], h - 130, h + 130); forget(RL4[st], 'wall', o => o.f === 'x' && o.c === 8120); }
K.wipe(4, 8120, 10970, 500, 800, ['den'], 3100, 3300); forget('tum', 'surf', o => o.x > 8120 && o.x < 10970);
// ---- 2. tường (giữ tường bao hai bên của buồng thang tum)
cur = G[3]; LAYER = 'tuongbao'; wallMesh.push(box(8119, 10970, 3920, 4020, LV[4], 13600, MAT.wall)); { const w = box(8119, 10970, 0, 100, LV[4], 13600, MAT.wall); wallMesh.push(w); wallA.push(w); }
const Q4 = { 1: [], 2: [], 3: [], 4: [] }, S4 = { 1: [], 2: [], 3: [], 4: [] }; let s4 = 1; const sk4 = (...a) => Q4[s4].push(() => K.box(...a, nc));
for (const st of [1, 2, 3, 4]) { s4 = st; const za = st === 1 ? K.F(1) : LV[st], zb = st === 4 ? ZC4 : LV[st + 1], xr = st === 1 || st === 4 ? 10970 : 10870, m = sky(st);
  if (st === 1) { sk4(8120, 10000, 3916, 3920, za, zb, m); sk4(10000, xr, 3916, 3920, FL4(1).zc2 - 60, zb, m); sk4(10000, xr, 3916, 3920, za, FL4(1).zc2 - 60, L.ashEnd); } else sk4(8120, xr, 3916, 3920, za, zb, m);
  if (st > 1) Q4[st].push(() => K.box(8124, st === 4 ? 10968 : 10868, 3904, 3917, LV[st] + 2, LV[st] + 38, L.ashH, nc)); }                                   // nẹp gỗ 36 = khe co giãn + chỗ đổi màu
for (const st of [2, 3, 4]) { s4 = st; sk4(st === 4 ? 8119 : 8120, 8122, 1270, 3916, st === 2 ? 3240 : LV[st], st === 4 ? ZC4 : LV[st + 1], M4.p1); if (st < 4) sk4(10868, 10870, 1270, 3916, LV[st] - 120, LV[st + 1] - 120, M4.p1); }
s4 = 4; sk4(10870, 10970, 3914, 3916, 10430, 10550, sky(4)); sk4(10862, 10970, 1270, 3916, 10430, 10450, L.ashH); sk4(10968, 10970, 1270, 3916, 10450, ZC4, M4.p1);
{ const { zc2, R } = FL4(1); Q4[1].push(() => K.ext('x', [[3916, zc2], [3020, zc2], [1270, zc2 + 7 * R], [1270, 3630], [3916, 3630]], 10868, 10870, M4.p1, [], nc)); }
for (const st of [1, 2, 3, 4]) { s4 = st; cur = Gs(st); const H = (st === 4 ? ZC4 : K.CL(st)) - K.F(st); K.skin(st, 'y', 100, 1, 8120, 10970, 0, H, M4.p1, [], 2);
  if (st < 4) S4[st].push([st, 'x', 8120, 1, 100, 200, 0, H, M4.p1, [], 2], [st, 'x', 10970, -1, 100, 200, 0, H, M4.p1, [], 2]);
  if (st === 2 || st === 3) S4[st].push([st, 'x', 10970, -1, 200, 1270, 0, H, M4.p1, [[226, 1125, 0, 2180]], 2], [st, 'y', 1270, -1, 10870, 10970, 0, H, M4.p1, [], 2], [st, 'y', 1270, -1, 8020, 8120, 0, H, M4.p1, [], 2]);
  if (st === 4) S4[st].push([4, 'x', 8119, 1, 100, 1270, 0, H, M4.p1, [[275, 1175, 0, 2180]], 2], [4, 'x', 10970, -1, 100, 1270, 0, H, M4.p1, [[275, 1175, 0, 2180]], 2]);
  if (st > 1) { sk4(9020, 10070, 1270, 1274, LV[st] - 570, LV[st] + 23, M4.p1); sk4(8122, 9020, 1270, 1274, LV[st] - 570, LV[st] - 60, M4.p1); sk4(10070, 10868, 1270, 1274, LV[st] - 570, LV[st] - 60, M4.p1); } }
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.on('tuongthang', () => K.item('Sơn lòng thang', () => Q4[st].forEach(f => f()))); K.on('tuongngan', () => K.item('Sơn hành lang', () => S4[st].forEach(a => K.skin(...a)))); }
// ---- 3. sàn, len, bụng thang
for (const st of [1, 2, 3, 4]) { cur = Gs(st); K.floor(st, 8120, 10970, 100, st === 1 ? 3920 : 1270, M4.floorT1);
  L.skirting(st, [['y', 102, 1, 8120, 10970], ...(st > 1 ? [['x', 10968, -1, st === 4 ? 1178 : 1128, 1268]] : []), ...(st === 4 ? [['x', 8121, 1, 1178, 1270]] : [])]); }
for (const st of [1, 2, 3]) { cur = G[st]; const { z0, R, zc1, zc2, soff } = FL4(st);
  K.on('thang', () => K.item('Len gạch trắng theo bậc', () => { const run = (zb, put) => { for (let k = 1; k <= 7; k++) { const z = zb + k * R + 20; put((k - 1) * T - 30, k * T - 25, z, z + 60); put(k * T - 85, k * T - 25, z + 60, z + R + 60); } };
    if (st > 1) { run(z0, (a, b, c, d) => K.box(8122, 8130, 1270 + Math.max(0, a), 1270 + b, c, d, WT, nc)); K.box(8122, 8130, 2990, 3916, zc1 + 20, zc1 + 80, WT, nc); }
    run(zc2, (a, b, c, d) => K.box(10860, 10868, 3020 - b, 3020 - a, c, d, WT, nc)); K.box(10860, 10868, 3050, 3916, zc2 + 20, zc2 + 80, WT, nc);
    for (let k = 1; k <= 4; k++) { const z = zc1 + k * R + 20, a = 9020 + (k - 1) * T; K.box(a - 30, a + T - 25, 3908, 3916, z, z + 60, WT, nc); K.box(a + T - 85, a + T - 25, 3908, 3916, z + 60, z + R + 60, WT, nc); }
    K.box(8122, 8990, 3908, 3916, zc1 + 20, zc1 + 80, WT, nc); K.box(8935, 8995, 3908, 3916, zc1 + 80, zc1 + R + 80, WT, nc); K.box(9990, 10868, 3908, 3916, zc2 + 20, zc2 + 80, WT, nc); }));
  K.on('thang', () => K.item('Bụng thang sơn trắng', () => { const p = (f, zb) => { const a = zb - soff, b = zb + 7 * R - soff; return [[f(0), a], [f(1750), b], [f(1750), b - 4], [f(0), a - 4]]; }; K.ext('x', p(s => 1270 + s, z0), 8122, 9020, M4.p2, [], nc); K.ext('x', p(s => 3020 - s, zc2), 10070, st === 1 ? 10970 : 10868, M4.p2, [], nc);
    K.ext('y', [[9020, zc1 - soff], [10020, zc1 + 4 * R - soff], [10020, zc1 + 4 * R - soff - 4], [9020, zc1 - soff - 4]], 3020, 3916, M4.p2, [], nc); K.box(8122, 9020, 3020, 3916, zc1 - 104, zc1 - 100, M4.p2, nc); K.box(10020, 10868, 3020, 3916, zc2 - 104, zc2 - 100, M4.p2, nc); })); }
// ---- 4. trần ván trắng, đèn bán cầu sữa ở hành lang
for (const st of [1, 2, 3]) { cur = G[st]; const CL = K.CL(st), F = K.F(st), r = RL4[st]; L.ceilBoards(st, 8150, 10940, 150, 1240, { drop: 16 });
  K.on('den', () => K.item('3 đèn cầu sữa ốp trần Ø200', () => { for (const x of [8750, 9550, 10350]) globe(x, 690, CL - 16, 0, 100); if (st > 1) L.bracketLamp(st, 'x', 8122, 1, 3470, 8 * FL4(st).R + 1750, { reach: 170, r: 90, drop: 70 }); }));
  for (const x of [8750, 9550, 10350]) { K.rec(r, 'surf', { x, y: 690, txt: 'cầu sữa Ø200 đế gỗ, 7 W 2 700 K' }); glow('z', CL - 18, -1, x - 520, x + 520, 180, 1210, { type: 'pool', k: 0.25 }); glow('y', 104, 1, x - 560, x + 560, 1500, CL - F - 40, { type: 'pool', k: 0.08, st }); }
  K.light(9545, 780, CL - 700, { i: 2.4, d: 6.5 }); }
// đèn tay gỗ ở chiếu nghỉ, chỗ cũ
for (const st of [2, 3]) { cur = G[st]; const h = 8 * FL4(st).R + 1750; K.rec(RL4[st], 'wall', { x: 8122, y: 3470, txt: 'đèn tay gỗ cầu sữa Ø180 trên chiếu nghỉ, 6 W 2 700 K' }); glow('x', 8124, 1, 3040, 3900, h - 520, h + 340, { type: 'pool', k: 0.25, st }); }
// ---- 5. tum: trần, giếng trời, nan hình thoi
cur = G[3]; K.on('tran', () => K.item('Trần tum + lòng giếng trời', () => { const [a, b, c, d] = [9270, 9870, 1470, 2820]; K.ext('z', [[8121, 102], [10968, 102], [10968, 3916], [8121, 3916]], ZC4, ZC4 + 14, M4.p2, [[[a, c], [b, c], [b, d], [a, d]]], nc);
  K.box(a, a + 4, c, d, ZC4, 13950, M4.p2, nc); K.box(b - 4, b, c, d, ZC4, 13950, M4.p2, nc); K.box(a, b, c, c + 4, ZC4, 13950, M4.p2, nc); K.box(a, b, d - 4, d, ZC4, 13950, M4.p2, nc); for (const q of [[a - 40, b + 40, c - 40, c], [a - 40, b + 40, d, d + 40], [a - 40, a, c, d], [b, b + 40, c, d]]) K.box(...q, ZC4 - 14, ZC4, L.ashH, nc); }));
K.on('tum4', () => { K.item('Mái kính giếng trời', () => { for (const q of [[9170, 9270, 1370, 2920], [9870, 9970, 1370, 2920], [9270, 9870, 1370, 1470], [9270, 9870, 2820, 2920]]) K.box(...q, 13950, 14150, M4.p3); for (const q of [[9160, 9210, 1360, 2930], [9930, 9980, 1360, 2930], [9210, 9930, 1360, 1410], [9210, 9930, 2880, 2930]]) K.box(...q, 14150, 14190, L.coal); K.box(9210, 9930, 1410, 2880, 14166, 14178, M4.glassC, nc); });
  const it = [], z = 13620, X0 = 9294, X1 = 9846, Y0 = 1494, Y1 = 2796, W = X1 - X0, D = Y1 - Y0, nx = 3, ny = 7, cx = W / nx, cy = D / ny, sl = cy / cx, an = Math.atan2(cy, cx), ln = Math.hypot(cx, cy);
  for (const x of [X0 - 10, X1 + 10]) it.push({ p: [x, 2145, z], s: [20, 56, D + 40] }); for (const y of [Y0 - 10, Y1 + 10]) it.push({ p: [9570, y, z], s: [W, 56, 20] });
  const e = V3([0, 1, 0]).z > 0 ? 1 : -1; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (const s of [-1, 1]) it.push({ p: [X0 + (i + 0.5) * cx, Y0 + (j + 0.5) * cy, z + s], s: [ln + 6, 40, 11], q: new THREE.Quaternion().setFromAxisAngle(UPV, -s * an * e) });
  K.item('Nan gỗ hình thoi 600 × 1 350', () => K.inst(K.UNIT, AS, it)); });
K.on('den', () => { K.item('2 đèn cầu sữa ốp trần tum', () => { for (const x of [8800, 10300]) globe(x, 690, ZC4, 0, 100); }); K.item('LED hắt trần tum', () => K.box(8150, 10940, 3880, 3892, ZC4 - 12, ZC4 - 1, M4.led, nc)); });
for (const x of [8800, 10300]) K.rec('tum', 'surf', { x, y: 690, txt: 'cầu sữa Ø200, 7 W 2 700 K, IP54' }); K.rec('tum', 'strip', { x: 9545, y: 3886, txt: 'hắt tường xanh từ trần tum, 2,8 m, 8 W/m 2 700 K' });
glow('y', 3914, -1, 8125, 10965, 13560 - K.F(4) - 2000, 13560 - K.F(4), { k: 0.25, st: 4 }); K.light(9545, 2100, 12900, { i: 2, d: 6.5 });
// ---- 6. chùm 12 đèn giấy tròn thả từ giếng trời, 2 đèn có màu
{ const RR = [205, 130, 170, 115, 185, 145, 210, 125, 165, 190, 120, 175], zBar = 13440, cn = [[0.15, 0.1], [0.85, 0.32], [0.2, 0.62], [0.8, 0.95], [0.3, 0.98], [0.9, 0.08], [0.05, 0.35], [0.85, 0.66], [0.2, 0.05], [0.7, 0.5], [0.1, 0.8], [0.6, 0.22]];
  const P = RR.map((r, i) => ({ r, x: 9261 + r + (568 - 2 * r) * cn[i][0], y: 1536 + r + (1208 - 2 * r) * cn[i][1], z: 12560 - i * 868, c: i === 3 || i === 10 ? 1 : i === 7 ? 2 : 0 }));
  const tint = [L.paper, once('papB', () => K.std({ color: '#a9bfca', roughness: 0.95, emissive: '#ffd9a8', emissiveIntensity: 0.12 })), once('papY', () => K.std({ color: '#f0d48f', roughness: 0.95, emissive: '#ffc870', emissiveIntensity: 0.22 }))];
  const lan = ({ x, y, z, r, c }) => { const pr = [], n = 27, H = r * 0.88; for (let i = 0; i <= n; i++) { const t = -1.34 + 2.68 * i / n; pr.push([r * Math.cos(t) * (1 - 0.03 * Math.abs(Math.sin(i / 3 * Math.PI))), H * Math.sin(t)]); } K.lathe(x, y, z, pr, tint[c], 20, nc); const e = H * Math.sin(1.34); K.cyl(x, y, z + e - 4, z + e + 10, r * 0.24, AS, { seg: 18 }); K.cyl(x, y, z - e - 5, z - e, r * 0.23, M4.lamp, { seg: 18, cast: false }); };
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? zBar : LV[g + 1]; K.on('den', () => K.item('Chùm 12 đèn giấy tròn', () => { const cab = []; for (const p of P) { const a = Math.max(p.z + p.r * 0.86, lo); if (a < hi) cab.push({ p: [p.x, p.y, (a + hi) / 2], s: [3, hi - a, 3] }); if (p.z >= lo && p.z < hi) lan(p); } K.inst(K.UNIT, L.coal, cab, false); })); }
  cur = G[3]; K.on('den', () => K.item('Khung treo + tời điện', () => { for (const x of [9295, 9795]) K.box(x - 9, x + 9, 1600, 2680, zBar, zBar + 24, AS); for (const p of P) K.box(9304, 9786, p.y - 5, p.y + 5, zBar + 4, zBar + 18, AS); for (const x of [9295, 9795]) for (const y of [1700, 2580]) K.box(x - 2, x + 2, y - 2, y + 2, zBar + 24, 13592, L.coal, nc); K.box(8450, 8850 - 100, 900, 1200, ZC4 - 2, ZC4, M4.p1, nc); }));
  K.rec('thang1', 'pendant', { x: 9545, y: 2140, txt: 'chùm 12 đèn cầu vải giấy Ø230 – 420, 12 × 4 W 2 700 K, khung hạ bằng tời điện' }); }
for (const [g, x, h] of [[2, 9500, 700], [2, 9700, 2700], [3, 9500, 900], [3, 9650, 2800]]) { cur = G[g]; glow('y', 3914, -1, x - 1300, x + 1300, h - 1200, h + 1200, { type: 'pool', k: 0.08, st: g }); }
// ---- 7. đàn én gỗ bay dọc tường xanh
{ const N = 26, B = []; for (let i = 0; i < N; i++) { const u = i / (N - 1); let x = 9500 + 1000 * Math.sin(u * 9.4 + 0.6) + R(-90, 90), z = 3350 + u * 9500; const st = z < LV[2] ? 1 : z < LV[3] ? 2 : z < LV[4] ? 3 : 4; for (const k of [1, 2, 3]) { const a = s2f(k, x) - 260, b = s2f(k, x) + 560; if (z > a && z < b) z = z - a < 300 ? a : b; } for (const k of [2, 3, 4]) if (Math.abs(z - LV[k]) < 170) z = LV[k] + 190; const f = Math.cos(u * 9.4 + 0.6) > 0 ? 1 : -1; B.push([x, z, 0.75 + 0.55 * ((i * 7) % 5) / 4, (0.2 + 0.25 * ((i * 3) % 4) / 3) * f, f, i % 9 === 4 ? L.butter : i % 3 === 1 ? WT : AS]); }
  for (const g of [1, 2, 3]) { cur = G[g]; const lo = g === 1 ? -100 : LV[g], hi = g === 3 ? 2e4 : LV[g + 1]; K.on('noithat', () => K.item('Đàn én gỗ trên tường', () => { for (const [x, z, s, r, f, m] of B) if (z >= lo && z < hi) bird(x, z, 3916, -1, s, r, f, m); })); } }
// ---- 8. tủ gầm thang: cánh trắng lỗ tròn, viền gỗ, hốc hình nhà
cur = G[1]; LAYER = 'tugam';
{ const F = K.F(1), { z0, R: R1, zc1, soff } = FL4(1), k = R1 / T, PL = F + 90, cn1 = zc1 - TS - 34, topA = x => x <= xB ? cn1 : zc1 - soff - 34 + (x - xB) * k, topB = y => y >= yL ? cn1 : z0 - soff - 34 + (y - yS) * k, grey = stoneG();
  const pan = (a, b, z, top, br, zt) => { const xs = [a, ...[br].filter(v => v > a && v < b), b]; return [[a, z], [b, z], ...xs.reverse().map(v => [v, zt ?? top(v)])]; };
  L.group('Tủ gầm thang, cánh trắng, hốc mái nhà', () => { K.item('Tủ gầm thang A · cánh trắng, hốc mái nhà', () => { const nx0 = 9560, nx1 = 9950, n0 = F + 1030, nw = F + 1300, nt = F + 1470, Y = 3220, w = L.W('y', Y + 20, -1), ho = gab(nx0, nx1, n0, nw, nt);
    K.box(8150, 10000, Y + 50, 3900, F, PL, grey); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), Y + 21, 3560, L.ashEnd, [ho]); K.ext('y', pan(8150, 10000, PL, x => topA(x) - 4, xB), 3560, 3900, L.ashEnd);
    K.ext('y', pan(9004, 9494, PL + 3, x => topA(x) - 8, xB), Y, Y + 20, WT); hole(w, 9450, F + 1000, 20, 19);
    K.ext('y', pan(9500, 9998, PL + 3, topA, 0, n0 - 32), Y, Y + 20, WT); hole(w, 9549, F + 930, 20, 19);
    K.ext('y', pan(9500, 9998, n0 - 29, x => topA(x) - 8, 0), Y, Y + 20, WT, [ho]); K.ext('y', gab(nx0 - 14, nx1 + 14, n0 - 12, nw + 8, nt + 20), Y - 10, Y + 4, AS, [ho]);
    const i0 = gab(nx0 + 1, nx1 - 1, n0 + 1, nw, nt - 1); K.box(nx0, nx1, Y + 4, 3558, n0 - 1, n0 + 12, L.ashH); K.ext('y', i0, 3548, 3558, pale(), [], nc); K.box(9735, 9775, Y + 24, Y + 34, nt - 20, nt - 15, M4.led, nc);
    L.vase(9660, 3390, n0 + 12, 'jug', 1, WT); L.house(9770, 3400, n0 + 12, 60, 110, 44, AS); L.bowl(9870, 3390, n0 + 12, 52, L.glazeB); });
  glow('y', 3546, -1, 9565, 9945, 1040, 1460, { k: 0.25 });
  K.item('Tủ gầm thang B · cánh trắng, một cánh đục lỗ', () => { const X = 9000, w = L.W('x', X - 20, 1), h1 = F + 470; K.box(8150, X - 50, 2070, 3200, F, PL, grey); K.ext('x', pan(2060, 3200, PL, y => topB(y) - 4, yL), 8140, X - 21, L.ashEnd); K.box(8140, X, 2040, 2060, F, topB(2040) - 8, AS);
    K.ext('x', pan(2062, 2624, PL + 3, y => topB(y) - 8, yL), X - 20, X, WT); hole(w, 2566, F + 500, 20, 19); K.box(X - 20, X, 2630, 3198, PL + 3, h1, WT); hole(w, 2914, h1 - 60, 20, 19); K.ext('x', pan(2630, 3198, h1 + 3, y => topB(y) - 8, yL), X - 20, X, L.pegM); }); L.sprig(9660, 3390, F + 1225, 190, { n: 3 }); });
  K.on('den', () => K.item('LED chân tủ', () => { K.box(9000, 10000, 3264, 3269, F + 70, F + 78, M4.led, nc); K.box(8951, 8956, 2080, 3190, F + 70, F + 78, M4.led, nc); })); glow('z', F + 3, 1, 8900, 9330, 1950, 3350, { type: 'pool', k: 0.25 }); glow('z', F + 3, 1, 9050, 10050, 3030, 3330, { type: 'pool', k: 0.25 }); K.rec('thang1', 'strip', { x: 9500, y: 3266, txt: 'LED chân tủ + hốc mái nhà, 2,4 m, 5 W/m 2 700 K, cảm biến' }); }
// ---- 9. tường hành lang
LAYER = 'noithat';
const hinged = (st, x0, x1, h0, h1, kind) => { L.group('Tranh bản lề che tủ điện 540 × 740', () => { const F = K.F(st); for (const q of [[x0, x0 + 12, h0, h1], [x1 - 12, x1, h0, h1], [x0, x1, h0, h0 + 12], [x0, x1, h1 - 12, h1]]) K.box(q[0], q[1], 102, 134, F + q[2], F + q[3], AS); L.print(st, 'y', 102, 1, x0, x1, h0, h1, kind, { p0: 30 }); }); };
cur = G[1]; { const F = K.F(1); L.group('Gờ tranh 1 700, ba tranh', () => { L.ledge(1, 'y', 102, 1, 8900, 10600, 1100, 90, { lip: true }); const z = 1124; L.print(1, 'y', 102, 1, 8960, 9480, z, z + 720, 'boat', { lean: 0.07 }); L.print(1, 'y', 102, 1, 9540, 9920, z, z + 520, 'circles', { lean: 0.08, frame: L.blueD }); L.print(1, 'y', 102, 1, 10100, 10540, z, z + 620, 'leaf', { lean: 0.07 }); L.house(10010, 150, F + z, 58, 112, 42, AS); L.house(9955, 146, F + z, 44, 78, 38, WT); }); }
cur = G[2]; { const F = K.F(2); L.group('Tranh che tủ điện, kệ gờ, thanh móc', () => { hinged(2, 9030, 9570, 1230, 1970, 'houses'); L.ledge(2, 'y', 102, 1, 9680, 10360, 1240, 134); L.house(9790, 170, F + 1264, 66, 126, 46, WT); L.house(9860, 166, F + 1264, 52, 92, 42, L.blue); L.vase(10240, 168, F + 1264, 'bottle', 1, L.stoneware); const P = L.pegRail(2, 'y', 102, 1, 9680, 10360, 1140, { step: 145 }); const o = L.W('y', 102, 1); o.round(P[3] - 75, P[3] + 95, 26, 52, F + 740, F + 1126, 11, L.stripe(C.blueD, 50)); }); L.sprig(10240, 168, F + 1264 + 190, 400, { n: 4 }); }
cur = G[3]; L.group('Tranh che tủ điện, tranh đồi', () => { hinged(3, 9030, 9570, 1230, 1970, 'grid'); L.print(3, 'y', 102, 1, 9760, 10240, 1280, 1920, 'hills'); });
{ const F = K.F(4); L.group('Thanh móc 1 100, mũ cói, khăn', () => { const P = L.pegRail(4, 'y', 102, 1, 9000, 10100, 1700, { step: 200 }), o = L.W('y', 102, 1), z = F + 1700, a = P[1]; L.leg(o.pt(a, 44, z - 110), o.pt(a, 54, z - 110), 175, 175, L.straw, 36); L.leg(o.pt(a, 54, z - 110), o.pt(a, 135, z - 110), 90, 74, L.straw, 28); L.leg(o.pt(a, 56, z - 110), o.pt(a, 76, z - 110), 93, 90, L.butter, 28); o.round(P[3] - 95, P[3] + 95, 26, 54, z - 560, z - 8, 11, L.stripe(C.blue, 60)); o.round(P[4] - 60, P[4] + 80, 26, 50, z - 430, z - 8, 11, L.check(C.blueD, 60)); }); }
cur = G[1]; { const z = L.pot(9360, 1610, 1, { r: 150, h: 270, stand: 170 }); K.plant(9360, 1610, z, { h: 800, r: 250, n: 34, hue: [0.27, 0.36], l: [0.2, 0.36] }); }

flush();
K.view(2, 'Sảnh thang tầng 2', 10800, 420, [8900, 1900, 1380]);
K.view(3, 'Tầng 3 nhìn xuống', 10350, 330, [9250, 2900, 500]);
K.view(1, 'Tủ gầm thang', 9980, 1450, [9450, 3220, 1000]);
K.spec({ title: 'Hồ sơ · Cầu thang', style: 'Tường trục B nhạt dần từ xanh bụi lên trắng trời qua bốn tầng, đàn én gỗ bay theo, chùm đèn giấy tròn thả từ giếng trời.',
  palette: [['Trắng mềm', C.wall, 'Tường hành lang, bụng thang, trần'], ['Xanh bụi tầng 1', SKY[1], 'Tường trục B, tầng 1'], ['Xanh nhạt tầng 2', SKY[2], 'Tường trục B, tầng 2'], ['Xanh sương tầng 3', SKY[3], 'Tường trục B, tầng 3'], ['Trắng trời tum', SKY[4], 'Tường trục B, tum'], ['Tần bì sáng', C.ash, 'Nẹp cốt sàn, én gỗ, nan giếng trời, kệ'], ['Vàng bơ', C.butter, 'Ba con én, một đèn']],
  rows: [
    ['Sàn', 'Gạch vân gỗ nhạt 200 × 1 200 ở sảnh tầng 1 và hành lang rộng 1 170. Bậc, chiếu nghỉ giữ đá Black Galaxy; tay vịn gỗ, song thép giữ nguyên.'],
    ['Tường xanh trục B', 'Sơn mờ lau được, 4 màu nhạt dần theo tầng, phối theo mẫu. Đổi màu tại nẹp gỗ 36 × 13 ở cốt sàn 2, 3, tum; nẹp che luôn khe co giãn giữa tường và dầm.'],
    ['Đàn én gỗ', '26 con, sải 200 – 340, ván tần bì hoặc bạch dương 10 mm cắt CNC, bắt bằng chốt Ø8 cách tường 14. Không đặt trong tầm với từ bậc thang ở vế 2 nếu nhà có trẻ nhỏ.'],
    ['Tường, trần còn lại', 'Trắng mềm. Trần hành lang mảng ván soi trắng 2 790 × 1 090 dày 16, nẹp gỗ. Bụng thang sơn trắng.'],
    ['Len chân', 'Hành lang: len trắng 90 × 14. Dọc bậc: gạch trắng 60 × 8 cắt theo bậc.'],
    ['Giếng trời', 'Lỗ 600 × 1 350, gờ xây cao 200, kính dán an toàn, nan hình thoi cao 40 – 56 bằng nhôm sơn vân gỗ, tháo được từ dưới. Gờ, độ dốc kính, chống thấm do thợ kính tính.'],
    ['Chùm đèn', '12 cầu Ø230 – 420, thả từ ≈ +12 560 xuống +3 010, thấp nhất vẫn cao hơn đầu người. Chao sợi tổng hợp giả giấy chống ẩm, không dùng giấy gạo thật. Khung 500 × 1 080 hạ bằng tời điện, nắp thăm trên trần tum.'],
    ['Tủ gầm thang A', '1 860 × 700, cánh sơn trắng cắt vát theo bụng thang, lỗ khoét tròn Ø38, hốc mái nhà 390 × 440 sâu 330 có đèn. Đoạn khuất sau tủ B là kho góc sâu.'],
    ['Tủ gầm thang B', '860 × 1 140: ngăn vát để giày, ngăn kéo thấp, một cánh bạch dương đục lỗ cho thoáng. Chân lùi 50.'],
    ['Tường hành lang', 'T1: gờ tranh 1 700 × 90, 3 tranh. T2, T3: tranh 540 × 740 gắn bản lề che tủ điện. T2: kệ gờ 680 × 134 và thanh móc. T3: thêm tranh đồi 480 × 640. Lối đi còn ≥ 1 000.'],
    ['Đèn', 'Chùm 12 × 4 W; mỗi hành lang 3 cầu sữa Ø200 7 W; đèn tay gỗ 6 W ở chiếu nghỉ; LED chân tủ có cảm biến. Tất cả 2 700 K, tum IP54. Đèn rọi bậc giữ nguyên.'],
    ['Bảo trì, chi phí', 'Hạ chùm đèn phủi bụi 3 – 6 tháng/lần, kiểm cáp tời mỗi năm. Mức chi phí ước tính: sơn, én gỗ thấp; tủ trung bình; tời, giếng trời cao.']],
  note: 'Khung treo bắt vào dầm bê tông, có cáp an toàn độc lập; kỹ sư kiểm tải và vị trí khoan. Dùng một lần giàn giáo cho trần, sơn, én gỗ, kính và đèn. Tranh che tủ điện phải mở được 90°, có nhãn "Tủ điện".',
  replaces: ['Tủ gầm thang tầng 1'] });
},
// ================= 08 · BAN CÔNG T2 + T3 · sàn gỗ ghép ô, ván trắng / xanh nhạt quanh cửa, ghế nan tiện, chậu tráng men. Không đặt gì ở x < 1 720.
'08': () => {
LAYER = 'noithat'; const AS = L.ash, WT = L.white, SOIL = L.soil, sg = V3([0, 1, 0]).z > 0 ? 1 : -1, GR = paintF('#b9bebd', 0.5);
// vỉ gỗ nhựa 300 × 300, mỗi vỉ 6 nan, đổi chiều ô cờ
const deck = (() => { const c = K.cvs(1024), g = c.getContext('2d'), b = K.cvs(1024), q = b.getContext('2d'); g.fillStyle = '#7d6d55'; g.fillRect(0, 0, 1024, 1024); q.fillStyle = '#222'; q.fillRect(0, 0, 1024, 1024); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) for (let k = 0; k < 6; k++) { const v = (i + j) % 2, w = 512 / 6, x = i * 512 + (v ? k * w + 3 : 3), y = j * 512 + (v ? 3 : k * w + 3), W = v ? w - 6 : 506, H = v ? 506 : w - 6; g.fillStyle = '#' + new THREE.Color('#cdb993').offsetHSL(R(-0.006, 0.006), 0, R(-0.035, 0.035)).getHexString(); g.fillRect(x, y, W, H); q.fillStyle = '#ddd'; q.fillRect(x, y, W, H); g.strokeStyle = 'rgba(110,86,52,.22)'; for (let s = 1; s < 5; s++) { g.beginPath(); if (v) { g.moveTo(x + s * W / 5, y); g.lineTo(x + s * W / 5 + R(-3, 3), y + H); } else { g.moveTo(x, y + s * H / 5); g.lineTo(x + W, y + s * H / 5 + R(-3, 3)); } g.stroke(); } }
  const t = K.tx(c, 600), t2 = K.tx(b, 600, 600, false); for (const u of [t, t2]) u.offset.set(0, -sg * 210 / 600); return K.std({ map: t, bumpMap: t2, bumpScale: 1, roughness: 0.8 }); })();
// chậu tráng men trắng viền xanh, đặt trên chân gỗ thấp
const enamel = (x, y, z, r, h, m = WT, rim = L.blueD) => { for (let i = 0; i < 3; i++) { const t = i * 2.094 + 0.4; L.leg([x + Math.cos(t) * r * 0.86, y + Math.sin(t) * r * 0.86, z], [x + Math.cos(t) * r * 0.6, y + Math.sin(t) * r * 0.6, z + 62], 12, 15, AS); } K.lathe(x, y, z + 58, [[0, 0], [r * 0.74, 0], [r * 0.8, 10], [r * 0.98, h - 14], [r * 0.9, h - 14], [r * 0.86, h - 42], [0, h - 42]], m, 32); K.lathe(x, y, z + 58 + h - 16, [[r * 0.9, 0], [r, 0], [r * 1.03, 8], [r, 16], [r * 0.9, 16]], rim, 32); K.cyl(x, y, z + 58 + h - 40, z + 58 + h - 30, r * 0.86, SOIL, nc); return z + 58 + h - 32; };
const crate = (x0, x1, y0, y1, z, h) => { for (const x of [x0 + 40, x1 - 40]) for (const y of [y0 + 35, y1 - 35]) L.leg([x, y, z], [x, y, z + 90], 14, 18, AS); for (const y of [y0, y1 - 20]) for (let i = 0; i < 3; i++) K.box(x0, x1, y, y + 20, z + 84 + i * (h - 84) / 3, z + 78 + (i + 1) * (h - 84) / 3, WT); for (const x of [x0, x1 - 20]) for (let i = 0; i < 3; i++) K.box(x, x + 20, y0 + 20, y1 - 20, z + 84 + i * (h - 84) / 3, z + 78 + (i + 1) * (h - 84) / 3, WT); L.rd(x0 - 8, x1 + 6, y0 - 8, y0 + 22, z + h - 8, z + h + 10, 5, L.ashH); L.rd(x0 - 8, x0 + 22, y0 + 22, y1, z + h - 8, z + h + 10, 5, L.ashH); K.box(x0 + 18, x1 - 18, y0 + 18, y1 - 18, z + 90, z + h - 40, SOIL, nc); return z + h - 42; };
const lantern = (x, y, z) => { L.rd(x - 58, x + 58, y - 58, y + 58, z, z + 14, 4, WT); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.box(x + a * 50 - 6, x + a * 50 + 6, y + b * 50 - 6, y + b * 50 + 6, z + 14, z + 170, WT); L.rd(x - 58, x + 58, y - 58, y + 58, z + 170, z + 182, 4, WT); K.lathe(x, y, z + 182, [[62, 0], [18, 46], [0, 50]], WT, 4).rotation.y = Math.PI / 4; K.cyl(x, y, z + 14, z + 96, 26, L.opal, { cast: false }); K.tube([[x - 20, y, z + 226], [x - 24, y, z + 262], [x + 24, y, z + 262], [x + 20, y, z + 226]], 3, L.coal, { seg: 12 }); };
const cup = (x, y, z, m) => K.lathe(x, y, z, [[0, 0], [28, 0], [36, 8], [38, 66], [34, 66], [32, 10], [0, 8]], m, 20);
const lim = [1500, 2372, 112, 3906];
for (const st of [2, 3]) { const F = K.F(st), Z = F + 11, r = st === 2 ? 'bc2' : 'bc3', [d0, d1, dh] = st === 2 ? [634, 3334, 2180] : [755, 3265, 2430], CL = K.CL(st), H = CL - F, hex = st === 2 ? C.wall : C.blueL;
  cur = G[st]; LAYER = 'noithat'; K.wipe(st, 1000, 2400, 100, 3920, ['noithat']); K.relight(r, st, 1000, 2400, 100, 3920); cur = G[st];
  K.on('san', () => { K.box(1200, 2400, 100, 3920, F + 8, Z, deck, nc); K.item('Rãnh thu nước khe hẹp 70', () => { K.box(1130, 1200, 100, 3920, F + 8, F + 8.6, L.coal, nc); for (const x of [1130, 1147, 1164, 1181]) K.box(x, x + 11, 100, 3920, F + 8, Z, GR, nc); K.box(1194, 1200, 100, 3920, F + 8, Z, GR, nc); }); });
  K.skin(st, 'x', 2400, -1, 100, 3920, 11, H, L.boards(hex, 110), [[d0, d1, 0, dh]], 8);
  K.on('cua', () => K.item('Nẹp cửa gỗ 62', () => { L.rd(2372, 2438, d0 - 54, d0 + 8, F + 11, F + dh + 4, 4, AS); L.rd(2372, 2438, d1 - 8, d1 + 54, F + 11, F + dh + 4, 4, AS); L.rd(2364, 2438, d0 - 72, d1 + 72, F + dh - 8, F + dh + 60, 5, L.ashH); }));
  K.item('Len gạch xám 80', () => { for (const [a, b] of [[100, d0 - 54], [d1 + 54, 3920]]) K.box(2380, 2392, a, b, F + 11, F + 91, stoneG(), nc); });
  const dl = [[1450, 1000], [1450, 3020]]; L.downs(dl.map(([x, y]) => [x, y, CL])); for (const [x, y] of dl) K.rec(r, 'ip', { x, y });
  const ya = st === 2 ? 340 : 400, yb = st === 2 ? 3630 : 3600; K.on('den', () => L.group('2 đèn tường chụp vòm Ø200', () => { for (const y of [ya, yb]) sconce(r, st, 'x', 2392, -1, y, 1980, { mat: st === 2 ? L.blue : WT, k: 0.45 }); })); LAYER = 'noithat';
  // góc trục A: cây vỏ trắng + chậu nhỏ
  const o = []; { const bx = 2150, by = st === 2 ? 330 : 350; K.contact(st, 1970, 2330, by - 170, by + 170, 0.42, 14); K.contact(st, 1740, 1980, 165, 405, 0.36, 14); let z1, z2; K.item('Chậu tráng men Ø380, Ø250', () => { z1 = enamel(bx, by, Z, 190, 370, WT, st === 2 ? L.blueD : L.butter); z2 = enamel(1860, 285, Z, 125, 230, st === 2 ? L.blue : WT, WT); });
    tram(bx, by, z1, st === 2 ? 1250 : 1150, 260, 420, [1750, 2360, 118, 700], 10); if (st === 2) { bush(o, 1860, 285, z2 - 20, 130, 170, 70, { len: 52 }); blooms(o, 1860, 285, z2, 115, 170, 13); } else lavender(o, 1860, 285, z2, 380, 60); }
  // góc trục B: bồn gỗ sơn trắng
  { const y0 = st === 2 ? 3600 : 3560; K.contact(st, 1730, 2365, y0, 3900, 0.45, 14); let z; K.item('Bồn gỗ sơn trắng 650 × 310 × 420', () => { z = crate(1724, 2366, y0, 3902, Z, 420); }); const ym = (y0 + 3902) / 2; if (st === 2) { lavender(o, 1850, ym, z, 420, 60); lavender(o, 2030, ym + 20, z, 460, 60); bush(o, 2240, ym, z - 20, 125, 260, 90, { len: 55 }); blooms(o, 2240, ym, z, 110, 250, 12); } else { tuft(o, 1850, ym, z, 480, 60, { w: 9, spread: 0.45, l: [0.4, 0.58] }); bush(o, 2040, ym, z - 20, 130, 240, 90, { len: 50 }); blooms(o, 2040, ym, z, 115, 240, 14, [0.13, 0.75, 0.66], 26); tuft(o, 2240, ym, z, 560, 60, { w: 9, spread: 0.45, l: [0.4, 0.58] }); } }
  K.inst(leafG, K.M.leaf, o);
  K.item('Ống tưới nhỏ giọt Ø8', () => { K.tube([[2390, 190, Z + 140], [2376, 190, Z + 160], [2374, 220, Z + 420], [2280, 280, Z + 432]], 4, GR, { seg: 20 }); K.tube([[2390, 3885, Z + 140], [2378, 3895, Z + 300], [2370, 3890, Z + 440], [2250, 3850, Z + 400]], 4, GR, { seg: 20 }); });
}
// ==== T2: ghế nan tiện uống trà sáng
{ const st = 2, F = K.F(2), Z = F + 11; cur = G[2]; LAYER = 'noithat'; const x0 = 1822, x1 = 2366, y0 = 1990, y1 = 3230; K.contact(2, 1850, 2360, 2010, 3210, 0.36, 16);
  K.item('Ghế dài nan tiện 1 240 × 545', () => { for (const y of [y0 + 26, y1 - 26]) { L.turned([x0 + 30, y, Z], [x0 + 30, y, Z + 590], 23, AS); L.turned([x1 - 26, y, Z], [x1 - 26, y, Z + 800], 23, AS); L.ball(x1 - 26, y, Z + 812, 21, AS); L.rd(x0 - 4, x1 - 20, y - 30, y + 30, Z + 588, Z + 612, 11, L.ashH); L.rd(x0 + 40, x1 - 40, y - 12, y + 12, Z + 300, Z + 350, 6, L.ashH); for (let i = 1; i < 6; i++) { const x = x0 + 30 + i * 76; L.leg([x, y, Z + 345], [x, y, Z + 592], 8, 7, AS, 8); } }
    L.rd(x0 + 18, x0 + 42, y0 + 40, y1 - 40, Z + 300, Z + 356, 7, L.ashH); for (let x = x0 + 46; x < x1 - 70; x += 72) L.rd(x, x + 62, y0 + 14, y1 - 14, Z + 340, Z + 358, 5, L.ashH); L.rd(x1 - 40, x1 - 12, y0 + 24, y1 - 24, Z + 742, Z + 790, 12, L.ashH); L.rd(x1 - 38, x1 - 14, y0 + 40, y1 - 40, Z + 420, Z + 452, 8, L.ashH); for (let i = 1; i < 13; i++) { const y = y0 + 26 + (y1 - y0 - 52) * i / 13; L.leg([x1 - 26, y, Z + 448], [x1 - 26, y, Z + 750], 9, 8, AS, 8); } });
  K.item('Nệm sọc, gối', () => { L.rd(x0 + 24, x1 - 56, y0 + 44, y1 - 44, Z + 358, Z + 422, 24, once('strY', () => { const m = L.stripe(C.blue, 110, '#f3f1ea', 0.34).clone(); m.map = m.map.clone(); m.map.rotation = Math.PI / 2; m.map.needsUpdate = true; return m; })); const g = (y, s, m, a) => { const q = L.rd(-55, 55, -s / 2, s / 2, -s / 2, s / 2, 48, m); q.position.copy(V3([x1 - 122, y, Z + 420 + s * 0.47])); q.rotation.set(0, a, -0.26); }; g(y0 + 270, 380, L.wool('#e9e6dd', 18), 0.08); g(y0 + 570, 340, L.wool(C.blue), -0.1); g(y1 - 260, 370, L.wool(C.butter), -0.08); });
  L.table(2070, 3420, 2, { r: 165, h: 450, top: WT, mat: AS, lift: 8, splay: 22, name: 'Bàn trà nhỏ Ø330 × 450' }); K.item('Ca trà, sách', () => { cup(2030, 3390, Z + 450, L.blue); cup(2130, 3400, Z + 450, WT); L.books(2030, 3440, Z + 450, [[150, 110, 16, L.blueD]]); });
  L.rug(2, 1560, 2300, 1960, 3240, 'border', { t: 16, bg: '#e3e4e0' }); K.item('Đèn lồng sạc di động', () => lantern(1790, 3480, Z)); K.rec('bc2', 'table', { x: 1790, y: 3480, txt: 'Đèn lồng sạc di động 2 W, 2 700 K, IP54' }); glow('z', Z + 8, 1, 1430, 2150, 3120, 3840, { type: 'pool', k: 0.4, st });
  K.item('Giá phơi xếp gọn 460 (khi gập 70)', () => { const y = 344, z = F + 1420; L.rd(2322, 2392, y - 230, y + 230, z, z + 92, 8, L.ashH); for (const s of [-160, -55, 55, 160]) L.leg([2324, y + s, z + 30], [2296, y + s, z + 34], 8, 11, L.ashEnd, 10); }); }
// ==== T3: bàn xếp quán nhỏ
{ const st = 3, F = K.F(3), Z = F + 11; cur = G[3]; LAYER = 'noithat'; const cx = 2095, ty = 2640;
  const fold = (y, rot, m) => { K.contact(3, cx - 190, cx + 190, y - 200, y + 200, 0.32, 14); K.item('Ghế xếp nan gỗ 420 × 470 × 800', () => L.at(cx, y, Z, rot, () => { for (const s of [-1, 1]) { L.leg([s * 190, -200, 0], [s * 190, 215, 800], 11, 11, m, 10); L.leg([s * 170, 200, 0], [s * 170, -190, 450], 11, 11, m, 10); } L.leg([-190, -120, 155], [190, -120, 155], 7, 7, m, 8); L.leg([-170, 120, 95], [170, 120, 95], 7, 7, m, 8); for (let i = 0; i < 7; i++) L.rd(-205, 205, -205 + i * 56, -156 + i * 56, 448, 464, 4, L.ashH); for (const z of [610, 690, 755]) { const v = -200 + 415 * z / 800; L.rd(-200, 200, v - 20, v - 6, z - 24, z + 24, 6, L.ashH); } L.rd(-180, 180, -190, 170, 464, 496, 15, L.wool(C.wool, 15)); })); };
  fold(2070, 180, WT); fold(3205, 0, WT); K.contact(3, cx - 180, cx + 180, ty - 180, ty + 180, 0.32, 14);
  K.item('Bàn xếp tròn Ø560 × 720', () => { for (const s of [-1, 1]) { L.leg([cx + s * 175, ty - 190, Z], [cx - s * 60, ty + 60 * s, Z + 700], 11, 11, WT, 10); L.leg([cx + s * 175, ty + 190, Z], [cx - s * 60, ty - 60 * s, Z + 700], 11, 11, WT, 10); } K.cyl(cx, ty, Z + 300, Z + 326, 26, L.ashEnd); K.lathe(cx, ty, Z + 696, [[0, 0], [270, 0], [280, 6], [280, 20], [272, 26], [0, 26]], L.blue, 48); });
  const z = Z + 722; K.item('Cốc, đĩa bánh, hoa', () => { cup(cx - 60, ty - 150, z, WT); cup(cx + 20, ty + 165, z, L.butter); L.bowl(cx - 130, ty + 20, z, 74, WT); L.vase(cx + 120, ty - 90, z, 'bottle', 0.7, WT); }); { const o = []; tuft(o, cx + 120, ty - 90, z + 120, 170, 9, { w: 8, spread: 0.4 }); blooms(o, cx + 120, ty - 90, z + 130, 55, 130, 7); K.inst(leafG, K.M.leaf, o); }
  K.item('Đèn lồng sạc di động', () => lantern(cx + 95, ty + 70, z)); K.rec('bc3', 'table', { x: cx + 95, y: ty + 70, txt: 'Đèn lồng sạc di động 2 W, 2 700 K, IP54' }); glow('z', z + 2, 1, cx - 170, cx + 270, ty - 170, ty + 270, { type: 'pool', k: 0.3, st }); }
cur = G[2]; K.light(1720, 3250, K.F(2) + 950, { i: 1.1, d: 3.6 }); K.light(1720, 850, K.F(2) + 1300, { i: 0.9, d: 3.4 }); cur = G[3]; K.light(1720, 3150, K.F(3) + 1150, { i: 1.1, d: 3.6 }); K.light(1720, 900, K.F(3) + 1300, { i: 0.9, d: 3.4 });
flush();
K.view(2, 'Ban công T2 · góc trà', 1330, 700, [2120, 2900, 560]);
K.view(3, 'Ban công T3 · bàn xếp', 1360, 960, [2100, 2900, 650]);
K.view(2, 'T2 · nhìn về trục A', 1400, 3300, [2150, 500, 800]);
K.spec({ title: 'Hồ sơ · Ban công tầng 2 + 3', style: 'Hai hiên gỗ nhỏ: T2 ván trắng với ghế nan tiện uống trà sáng, T3 ván xanh nhạt với bàn ghế xếp. Dải 600 sát lan can để trống.',
  palette: [['Trắng mềm', C.wall, 'Ván quanh cửa T2'], ['Xanh bụi nhạt', C.blueL, 'Ván quanh cửa T3'], ['Gỗ nhựa màu tần bì', '#cdb993', 'Sàn vỉ ghép'], ['Tần bì sáng', C.ash, 'Nẹp cửa, ghế, chân chậu'], ['Trắng sơn bệt', C.white, 'Bồn cây, chậu, đèn, khung ghế xếp'], ['Xanh bụi', C.blue, 'Mặt bàn T3, đèn tường T2, gối'], ['Vàng bơ', C.butter, 'Một gối T2, một ca và viền chậu T3']],
  rows: [
    ['Sàn', 'Vỉ gỗ nhựa 300 × 300 × 22 ghép ô cờ trên gạch nhám có sẵn, đối xứng qua tim cửa y 2 010, nhấc lên rửa được. Dốc 1,5 % ra lan can. Mặt sàn thấp hơn trong nhà ≥ 20: kiểm tra lại trước khi mua vỉ.'],
    ['Thoát nước', 'Rãnh khe hẹp 70 sát chân lan can, tối thiểu 2 phễu và một lỗ tràn. Chống thấm 2 lớp, lên chân tường 300, thử ngâm nước 24 giờ.'],
    ['Tường quanh cửa', 'Tấm xi măng sợi soi rãnh bước 110, sơn ngoại thất: T2 trắng, T3 xanh bụi nhạt, phối theo mẫu. Len gạch xám 80. Lan can, tường bên, trần giữ theo mặt tiền.'],
    ['Cửa', 'Giữ cửa lùa. Nẹp nhôm vân gỗ hoặc gỗ biến tính 62. Cánh phía trục A là lối ra, không đặt đồ. Thêm chốt trẻ em cao ≥ 1 500.'],
    ['T2 · ghế dài', '1 240 × 545, hai đầu và lưng nan tiện, tay cao 612, mặt ngồi ≈ 420 cả nệm. Gỗ tếch hoặc gỗ biến tính phủ dầu màu sáng. Lối đi trước ghế ≈ 710.'],
    ['T2 · bàn, thảm', 'Bàn Ø330 × 450 chân tiện. Thảm sợi PP 740 × 1 280 viền xanh, phơi khô sau mưa. Giá phơi gập 460 cao +1 420 chỉ cho khăn, đồ nhỏ.'],
    ['T3 · bàn ghế xếp', '2 ghế xếp nan gỗ 420 × 470 × 800, khung thép sơn trắng; bàn xếp Ø560 × 722 mặt xanh bụi. Xếp phẳng cất được khi có trẻ nhỏ hoặc mưa bão.'],
    ['Cây', 'Mỗi tầng một cây tràm vỏ trắng cao ≈ 1 600 trong chậu Ø380. T2: oải hương Pháp hoặc xô thơm xanh, cúc trắng. T3: cỏ lá mảnh, cúc vàng, xô thơm. Oải hương khó sống qua mùa mưa: xô thơm xanh bền hơn.'],
    ['Chậu, tưới', 'Chậu tráng men Ø380 × 430 và Ø250 × 290 có chân gỗ; bồn sơn trắng 642 × 310 cao 430. Tưới nhỏ giọt hẹn giờ, chờ một điểm nước mỗi tầng.'],
    ['Đèn', 'Mỗi tầng 2 downlight 7 W IP44 trên lối đi, 2 đèn tường chụp vòm Ø200 6 W 2 700 K IP65 ở +1 980, 1 đèn lồng sạc 2 W. Giữ ổ IP66 cao 400.'],
    ['Bảo trì, chi phí', 'Nhấc vỉ sàn rửa rãnh mỗi tháng, dầu gỗ 1 – 2 lần/năm. Mức chi phí ước tính: thấp – trung bình.']],
  note: '<b>An toàn trẻ nhỏ:</b> mọi chậu và đồ ngồi cách mặt trong lan can ≥ 600. Ghế, bàn vẫn có thể bị kéo ra để trèo: neo ghế dài vào tường, cất ghế xếp khi không dùng, khoá cửa và không để trẻ ở ban công một mình.',
  replaces: [] });
},
// ================= 12 · SÂN THƯỢNG TRƯỚC + SAU · giàn trắng căng vải sọc, hàng rào ván đầu hồi trắng, vườn cúc và oải hương
'12': () => {
const lathe0 = K.lathe; K.lathe = (x, y, z, p, m, seg = 20, o) => lathe0(x, y, z, p, m, Math.min(seg, Math.max(...p.map(q => q[0])) > 170 ? 32 : 18), o);   // ít lưới
cur = G[3]; LAYER = 'tum4';
const F = K.F(4), Z = F + 10, M = K.M, N0 = nc, AS = L.ash, AH = L.ashH, WT = L.white, SOIL = L.soil, sg = V3([0, 1, 0]).z > 0 ? 1 : -1, grey = stoneG();
for (const [a, b] of [[1112, 7930], [11160, 13808]]) { K.wipe(4, a, b, 90, 3930, ['noithat']); K.wipe(4, a, b, 90, 3930, ['bancong'], -50, 700); K.wipe(4, a, b, 90, 3930, ['dien']); K.relight('st', 4, a, b, 90, 3930, -50, 3400); }
RC.st.ip = 0; RC.st.hv = 0; cur = G[3];
const pebble = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#b4b6b2'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 4200; i++) { const l = R(66, 94), r = R(4, 9), x = R(0, 512), y = R(0, 512), a = R(0, 3), q = R(0.6, 0.9); g.fillStyle = 'rgba(60,66,70,.35)'; g.beginPath(); g.ellipse(x + 1, y + 2, r, r * q, a, 0, 7); g.fill(); g.fillStyle = `hsl(${R(30, 60)},${R(2, 9)}%,${l}%)`; g.beginPath(); g.ellipse(x, y, r, r * q, a, 0, 7); g.fill(); } const t = K.tx(c, 700); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.95 }); })();
// ván sàn gỗ nhựa chạy ngang nhà ở góc ăn và góc trà
const board = (() => { const c = K.cvs(1024, 512), g = c.getContext('2d'); g.fillStyle = '#7d6d55'; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < 6; i++) { const y = i * 512 / 6; g.fillStyle = '#' + new THREE.Color('#cdb993').offsetHSL(R(-0.006, 0.006), 0, R(-0.035, 0.035)).getHexString(); g.fillRect(0, y + 2, 1024, 512 / 6 - 4); g.strokeStyle = 'rgba(110,86,52,.2)'; for (let k = 0; k < 7; k++) { const v = y + R(6, 80); g.lineWidth = R(0.6, 2); g.beginPath(); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, v + Math.sin(x / 163 * 1 + k) * 2); g.stroke(); } g.fillStyle = '#7d6d55'; g.fillRect((i * 390) % 1024, y, 3, 86); } const t = K.tx(c, 2400, 840); return K.std({ map: t, roughness: 0.8 }); })();
// ================= BỀ MẶT
K.on('san', () => { K.item('Sàn sân thượng', () => { K.box(2900, 5400, 100, 3920, F, Z, board, N0); K.box(5400, 6400, 100, 2920, F, Z, board, N0); K.box(6400, 7919, 100, 3920, F, Z, board, N0); K.box(1112, 2900, 100, 3920, F, Z - 4, pebble, N0); K.box(11170, 13808, 100, 3920, F, Z, M.floorOut, N0); K.box(2880, 2900, 100, 3920, F, Z + 1, grey, N0); });
  K.item('Tấm bước tròn Ø430 – 520', () => { for (const [x, y, r] of [[1420, 2330, 230], [1760, 1880, 260], [2230, 1700, 245], [2660, 1480, 220]]) K.lathe(x, y, Z - 8, [[0, 0], [r, 0], [r, 7], [r - 5, 10], [0, 10]], M.floorOut, 40, N0); }); });
const RUN = [[1112, 6300], [6500, 7919], [11170, 13808]], BLW = L.boards(C.blueL, 110);
L.walls(() => { for (const [a, b] of RUN) { K.skin(4, 'y', 100, 1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 100, 1, a, b, 10, 100, grey, [], 10); } K.skin(4, 'y', 200, 1, 6300, 6500, 10, 3030, M.p1); }, true);
L.walls(() => { for (const [a, b] of RUN) { K.skin(4, 'y', 3920, -1, a, b, 100, 1168, M.p1); K.skin(4, 'y', 3920, -1, a, b, 10, 100, grey, [], 10); }
  K.skin(4, 'x', 7919, -1, 0, 1225, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 7919, -1, 1225, 3820, 100, 3258, BLW); K.skin(4, 'x', 7919, -1, 200, 1225, 3030, 3258, M.p1); K.skin(4, 'x', 7919, -1, 3820, 4020, 100, 3030, M.p1); K.skin(4, 'x', 7919, -1, 1225, 3910, 10, 100, grey, [], 10);
  K.skin(4, 'x', 11170, 1, 0, 4020, 100, 3030, M.p1, [[275, 1175, 0, 2180]]); K.skin(4, 'x', 11170, 1, 1225, 3910, 10, 100, grey, [], 10); K.skin(4, 'y', 3820, -1, 6300, 6500, 10, 3030, M.p1); });
K.on('tran', () => K.box(6500, 7918, 200, 3820, 13826, 13830, M.p2, N0));
L.group('Nẹp cửa tum tần bì', () => { for (const [x, d] of [[7915, -1], [11174, 1]]) { const w = L.W('x', x, d); for (const [a, b] of [[213, 275], [1175, 1237]]) w.round(a, b, 0, 18, F + 10, F + 2180, 4, AS); w.round(199, 1251, 0, 26, F + 2180, F + 2250, 5, AH); } });
// ================= HÀNG RÀO VÁN ĐẦU HỒI, chắn an toàn hai tường bên: ván 66, khe 42, thanh giằng phía ngoài
const fence = (x0, x1, side, z0, z1) => { const n = Math.round((x1 - x0) / 108), p = (x1 - x0) / n, y0 = side ? 3888 : 112, y1 = side ? 3908 : 132; for (let i = 0; i < n; i++) { const x = x0 + p * (i + 0.5); K.ext('y', gab(x - 33, x + 33, F + z0, F + z1 - 45, F + z1), y0, y1, WT); } for (const z of [1230, z1 - 190]) K.box(x0, x1, side ? 3908 : 104, side ? 3916 : 112, F + z, F + z + 50, AH); };
K.item('Hàng rào ván trắng đầu hồi 1 800 / 2 100', () => { fence(1180, 6280, 1, 180, 1800); fence(1180, 3630, 0, 180, 1800); fence(3660, 6280, 0, 180, 2100); fence(6520, 7800, 0, 180, 2100); fence(6520, 7800, 1, 180, 2700); fence(11680, 13780, 0, 180, 2100); fence(11200, 13780, 1, 180, 2100); });
// ================= GIÀN TRẮNG + VẢI SỌC KÉO
const BX = [2900, 3685, 4470, 5255, 6040];
K.item('Giàn nhôm trắng, xà gỗ, tháo lắp', () => { for (const x of [3000, 5270]) for (const y of [152, 3784]) { K.box(x - 38, x + 38, y, y + 76, Z + 10, F + 2430, WT); L.rd(x - 75, x + 75, y - 4, y + 104, Z, Z + 12, 4, WT); for (const s of [-1, 1]) if (x + s * 380 > 2860) L.leg([x + s * 34, y + 38, F + 2070], [x + s * 390, y + 38, F + 2436], 20, 20, AS, 8); }
  for (const y of [156, 3784]) K.box(2860, 6080, y, y + 76, F + 2430, F + 2550, WT); for (const x of BX) L.rd(x - 26, x + 26, 110, 3910, F + 2550, F + 2650, 8, AH); for (const y of [330, 1960, 2060, 3690]) L.leg([2890, y, F + 2536], [6050, y, F + 2536], 4, 4, grey, 6); });
K.item('Vải sọc kéo trên giàn', () => { const m = once('awn', () => { const q = L.stripe(C.blue, 260, '#f7f7f2', 0.42).clone(); q.map = q.map.clone(); q.map.rotation = Math.PI / 2; q.map.needsUpdate = true; q.emissive = new THREE.Color('#e4eef4'); q.emissiveIntensity = 0.1; return q; });
  const lane = (y0, y1, bays, bunch) => { for (const i of bays) { const a = BX[i], b = BX[i + 1]; L.grid(12, 4, (u, v) => [a + (b - a) * u, y0 + (y1 - y0) * v, F + 2540 - 165 * 4 * u * (1 - u) + 6 * Math.sin(v * 9 + i), (b - a) * u, y0 + (y1 - y0) * v], m); } const [c, d] = bunch; L.grid(30, 3, (u, v) => [c + (d - c) * u, y0 + (y1 - y0) * v, F + 2450 - 75 * Math.cos(u * 10 * Math.PI), u * 700, y0 + (y1 - y0) * v], m); };
  lane(330, 1960, [2, 3], [4180, 4450]); lane(2060, 3690, [0, 1, 2], [5280, 5560]); });
// ================= BỒN CÂY
const trough = (x0, x1, y0, y1, h) => { const t = 28; for (const x of [x0 + 60, x1 - 60]) for (const y of [y0 + 45, y1 - 45]) K.box(x - 25, x + 25, y - 25, y + 25, Z, Z + 60, AS); K.box(x0, x1, y0, y0 + t, Z + 60, F + h - 24, WT); K.box(x0, x1, y1 - t, y1, Z + 60, F + h - 24, WT); K.box(x0, x0 + t, y0 + t, y1 - t, Z + 60, F + h - 24, WT); K.box(x1 - t, x1, y0 + t, y1 - t, Z + 60, F + h - 24, WT);
  for (const q of [[x0 - 10, x1 + 10, y0 - 8, y0 + 42], [x0 - 10, x1 + 10, y1 - 42, y1 + 8], [x0 - 10, x0 + 40, y0 + 42, y1 - 42], [x1 - 40, x1 + 10, y0 + 42, y1 - 42]]) L.rd(...q, F + h - 24, F + h, 6, AH); K.box(x0 + t, x1 - t, y0 + t, y1 - t, F + h - 90, F + h - 60, SOIL, N0); };
K.item('3 bồn cây trắng viền gỗ', () => { trough(1720, 4120, 240, 635, 450); trough(1720, 2880, 2820, 3775, 500); trough(2890, 5365, 3295, 3775, 450); });
tram(2270, 3310, F + 440, 2450, 700, 1900, [1600, 3300, 2500, 3870], 26);
{ const o = []; for (let i = 0; i < 12; i++) { const x = 1830 + i * 198, y = 440 + R(-40, 40), k = i % 4; if (k === 0) { lavender(o, x - 40, y, F + 390, 480, 34); lavender(o, x + 50, y + 30, F + 390, 430, 28); } else if (k === 2) { bush(o, x, y, F + 380, 135, 220, 62, { len: 52 }); blooms(o, x, y, F + 390, 125, 230, 11); } else tuft(o, x, y, F + 390, R(420, 580), 42, { w: 8, spread: 0.45, l: [0.42, 0.6], hue: [0.17, 0.24], s: [0.2, 0.34] }); }
  for (let i = 0; i < 12; i++) { const x = 3010 + i * 203, y = 3540 + R(-50, 50), k = i % 4; if (k === 1) { lavender(o, x - 40, y, F + 390, 500, 34); lavender(o, x + 50, y, F + 390, 460, 28); } else if (k === 3) { bush(o, x, y, F + 380, 140, 260, 66, { len: 60 }); blooms(o, x, y, F + 390, 130, 260, 12, i > 6 ? [0.13, 0.75, 0.66] : undefined); } else if (k === 0) tuft(o, x, y, F + 390, 600, 44, { w: 9, spread: 0.45, l: [0.42, 0.6], hue: [0.17, 0.24], s: [0.2, 0.34] }); else bush(o, x, y, F + 380, 150, 330, 80, { len: 95, asp: 0.45, l: [0.24, 0.42] }); }
  for (let i = 0; i < 6; i++) { const x = 1850 + (i % 3) * 400, y = i < 3 ? 2960 : 3600; bush(o, x, y, F + 430, 160, 200, 60, { len: 55 }); blooms(o, x, y, F + 440, 145, 200, i % 2 ? 11 : 4); } K.item('Cúc trắng, oải hương, cỏ mảnh', () => K.inst(leafG, M.leaf, o)); }
// ================= GÓC ĂN: bàn sơn trắng mặt gỗ, băng ghế, hai ghế nan tiện xanh
L.group('Góc ăn: bàn 1 500 × 760, băng ghế', () => { L.table(3870, 2478, 4, { w: 1500, d: 760, h: 742, mat: WT, lift: 7, splay: 18, t: 28, name: 'Bàn ngoài trời 1 500 × 760 × 742' });
L.bench(4, 'y', 3288, -1, 2970, 4770, 400, { h: 475, cushion: null, name: 'Băng ngồi 1 800 × 400 × 475' });
K.item('Nệm băng ngồi', () => { L.rd(2995, 4745, 2898, 3270, F + 475, F + 515, 18, L.stripe(C.blueD, 90)); for (const [x, m, a] of [[3180, L.wool(C.butter), 0.1], [4530, L.wool(C.blue), -0.1]]) L.pillow(x, 3225, F + 690, 400, 370, 120, 1.25, L.dbl(m), a); });
L.group('2 ghế nan tiện sơn xanh', () => { for (const x of [3480, 4270]) L.spindleChair(x, 1850, 180, 4, { w: 460, hex: C.wool, mat: L.blue, lift: 7, name: 'Ghế nan tiện sơn xanh' }); });
K.item('Bày bàn', () => { const z = F + 742, y = K.std({ color: '#e6c659', roughness: 0.55 }); L.rd(3500, 4240, 2380, 2580, z, z + 2, 1, L.wool('#e9e6dd', 18)); L.bowl(3930, 2480, z + 2, 135, WT); for (const [a, b, c] of [[-46, 14, 62], [36, 40, 62], [26, -44, 60], [0, 0, 98]]) L.ball(3930 + a, 2480 + b, z + c, 33, y, [1.2, 1, 0.95]); L.vase(3620, 2480, z + 2, 'jug', 1.05, L.blue);
  for (const [a, b] of [[3480, 2230], [4270, 2230], [3500, 2720], [4250, 2720]]) { K.lathe(a, b, z, [[0, 0], [70, 0], [112, 12], [110, 15], [68, 6], [0, 6]], WT, 28); K.lathe(a + 150, b, z, [[0, 0], [28, 0], [34, 8], [36, 80], [32, 80], [30, 10], [0, 8]], L.blue, 18); } });
});
{ const o = []; tuft(o, 3620, 2480, F + 920, 240, 14, { w: 9, spread: 0.45 }); blooms(o, 3620, 2480, F + 930, 85, 200, 11); lavender(o, 3620, 2480, F + 900, 330, 10); K.inst(leafG, M.leaf, o); }
// ================= QUẦY RỬA, NƯỚNG ĐIỆN
K.item('Quầy rửa, nướng điện 1 600 × 550', () => { const x0 = 4260, x1 = 5840, y0 = 240, y1 = 760, w = L.W('y', y1 - 18, 1), z0 = F + 110, z1 = F + 858, T = [F + 860, F + 900], s0 = 5310, s1 = 5710, t0 = 330, t1 = 660, Q = quartz(); K.box(x0 + 40, x1 - 40, y0 + 20, y1 - 70, Z, z0, grey); K.box(x0 + 20, x1 - 20, y0, y1 - 18, z0, F + 860, WT); for (const x of [x0, x1 - 20]) K.box(x, x + 20, y0, y1 + 2, Z, F + 860, AS);
  const W = (x1 - x0 - 40) / 3; for (let k = 0; k < 3; k++) { const a = x0 + 20 + k * W, b = a + W; if (k === 0) for (let j = 0; j < 3; j++) { shaker(w, a, b, z0 + j * (z1 - z0) / 3, z0 + (j + 1) * (z1 - z0) / 3, 0, 20, L.blue, 42); knob(w, (a + b) / 2, z0 + (j + 0.5) * (z1 - z0) / 3, 20); } else { shaker(w, a, b, z0, z1, 0, 20, L.blue); knob(w, k === 1 ? b - 28 : a + 28, z1 - 80, 20); } }
  K.box(x0 - 15, s0, y0 - 5, y1 + 22, ...T, Q); K.box(s1, x1 + 15, y0 - 5, y1 + 22, ...T, Q); K.box(s0, s1, y0 - 5, t0, ...T, Q); K.box(s0, s1, t1, y1 + 22, ...T, Q); K.box(s0, s1, t0, t1, F + 866, F + 870, WT); K.cyl(5510, 495, F + 870, F + 874, 26, L.coal, { seg: 16 });
  K.tube([[5510, 285, F + 900], [5510, 285, F + 1120], [5510, 310, F + 1165], [5510, 400, F + 1175], [5510, 440, F + 1150], [5510, 446, F + 1090]], 11, WT, { seg: 24 }); L.leg([5525, 285, F + 950], [5600, 285, F + 966], 8, 7, AS);
  L.rd(4440, 4980, 340, 680, F + 900, F + 955, 14, L.coal); for (let i = 0; i < 13; i++) K.box(4470 + i * 38, 4482 + i * 38, 365, 655, F + 955, F + 963, MAT.steel); K.lathe(5120, 420, F + 900, [[0, 0], [52, 0], [66, 104], [70, 110], [62, 110], [58, 90], [0, 88]], L.butter, 24); L.rd(5765, 5830, 300, 660, F + 902, F + 920, 7, AH); });
{ const o = []; bush(o, 5120, 420, F + 985, 85, 160, 62, { len: 42, asp: 0.6 }); K.inst(leafG, M.leaf, o); }
// ================= GÓC TRÀ DƯỚI MÁI, trước mảng ván xanh nhạt
L.rug(4, 5960, 7440, 1480, 2880, 'stripe', { t: 16, bg: '#e6e6e1' });
L.sofa(7896, 2250, 90, 4, { w: 1700, dp: 820, n: 2, hex: '#dfe0dc', lift: 9, name: 'Sofa ngoài trời nan tiện 1 700 × 820' });
K.item('Gối tựa ngoài trời', () => { const g = (y, s, h, m, a) => { const q = L.pillow(0, 0, 0, s, h, 140, 1.15, L.dbl(m), 0); const t = new THREE.Group(); cur.remove(q); t.add(q); t.rotation.y = Math.PI / 2 * sg + a; t.position.copy(V3([7510, y, F + 700])); cur.add(t); }; g(1690, 440, 420, L.stripe(C.blueD, 60), 0.1); g(2060, 420, 300, L.wool(C.butter), -0.08); g(2790, 440, 420, L.wool(C.blue), -0.1); });
L.group('Bàn khay Ø720, hai đôn', () => {  L.table(6520, 2200, 4, { r: 360, h: 390, lip: true, lift: 16, name: 'Bàn khay tròn Ø720 × 390' });
L.table(5980, 2430, 4, { r: 200, h: 420, top: L.blue, mat: AS, lift: 8, name: 'Đôn mặt xanh Ø400 × 420' }); L.stool(6260, 1640, 4, { r: 185, h: 440, hex: C.wool, lift: 16, name: 'Đôn bọc vải Ø370 × 440' }); });
K.item('Đồ trên bàn trà', () => { const z = F + 409; L.vase(6440, 2100, z, 'jug', 0.85, WT); for (const [x, y, m] of [[6560, 2120, L.blue], [6610, 2260, WT]]) K.lathe(x, y, z, [[0, 0], [28, 0], [36, 8], [38, 64], [34, 64], [32, 10], [0, 8]], m, 20); L.books(6380, 2250, z, [[200, 150, 20, L.blueD], [180, 135, 16, WT]]); }); { const o = []; tuft(o, 6440, 2100, F + 550, 170, 9, { w: 8 }); blooms(o, 6440, 2100, F + 560, 60, 140, 8); K.inst(leafG, M.leaf, o); }
{ const z = L.pot(7480, 3470, 4, { r: 185, h: 330, stand: 90, lift: 7 }); K.plant(7480, 3470, z, { h: 1200, r: 380, n: 36, hue: [0.27, 0.36], l: [0.2, 0.36] }); const z2 = L.pot(6400, 380, 4, { r: 140, h: 300, stand: 90, lift: 7, mat: L.blue }), o = []; bush(o, 6400, 380, z2 - 20, 190, 420, 130, { len: 58 }); blooms(o, 6400, 380, z2, 170, 400, 14); K.inst(leafG, M.leaf, o); }
// ================= GIẾNG TRỜI: giữ gờ 260, khe thoáng, kính dán, rào 1 650
{ const [a0, a1, b0, b1] = SHAFT, w = 100, X = [a0 - w, a1 + w], Y = [b0 - w, 3916], B = F - 20, KH = F + 260, VH = F + 430;
  const mesh = new THREE.MeshStandardMaterial({ color: '#c9c4b4', emissive: '#ffb866', emissiveIntensity: 0.75, transparent: true, opacity: 0.6, side: THREE.DoubleSide, roughness: 0.9, depthWrite: false });
  const lam = K.phy({ color: '#cfe0dc', roughness: 0.05, transparent: true, opacity: 0.26, depthWrite: false });
  K.item('Cửa lấy sáng giếng trời 1 000 × 1 000', () => {
    K.box(X[0], a0, Y[0], Y[1], B, KH, WT); K.box(a1, X[1], Y[0], 3818, B, KH, WT); K.box(a0, a1, Y[0], b0, B, KH, WT); K.box(a0, a1, b1, Y[1], B, KH, WT);
    // tôn úp mép gờ (flashing), nhỏ giọt ra ngoài
    K.box(X[0] - 6, X[1] + 2, Y[0] - 6, Y[0], KH - 60, KH + 4, WT); K.box(X[0] - 6, X[0], Y[0], Y[1], KH - 60, KH + 4, WT); K.box(X[0], a0 + 6, Y[0], Y[1], KH, KH + 4, WT); K.box(a1 - 6, X[1] - 4, Y[0], 3818, KH, KH + 4, WT); K.box(a0, a1, Y[0], b0 + 6, KH, KH + 4, WT); K.box(a0, a1, b1 - 6, Y[1], KH, KH + 4, WT);
    // khung thép + khe thoáng có lưới côn trùng, lá chớp nghiêng
    const x0 = a0 - 60, x1 = a1 + 60, y0 = b0 - 60, y1 = b1 + 60; for (const x of [x0, x1 - 40]) for (const y of [y0, y1 - 40]) K.box(x, x + 40, y, y + 40, KH, VH + (y - y0) * 0.05, WT);
    for (const y of [y0 + 18, y1 - 20]) K.box(x0 + 40, x1 - 40, y, y + 2, KH, VH, mesh, N0); for (const x of [x0 + 18, x1 - 20]) K.box(x, x + 2, y0 + 40, y1 - 40, KH, VH, mesh, N0);
    for (let i = 0; i < 3; i++) { const z = KH + 34 + i * 48; for (const y of [y0 - 4, y1 - 26]) K.box(x0 + 40, x1 - 40, y, y + 30, z, z + 5, WT); for (const x of [x0 - 4, x1 - 26]) K.box(x, x + 30, y0 + 40, y1 - 40, z, z + 5, WT); }
    // khung mái dốc 5 % về phía sân, kính dán an toàn
    const sl = (p, q, u, v, t0, t1, m) => K.ext('x', [[p, VH + (p - y0) * 0.05 + t0], [q, VH + (q - y0) * 0.05 + t0], [q, VH + (q - y0) * 0.05 + t1], [p, VH + (p - y0) * 0.05 + t1]], u, v, m);
    for (const x of [x0 - 10, a0 + 380, x1 - 40]) sl(y0 - 10, y1 + 10, x, x + (x === a0 + 380 ? 40 : 50), 0, 45, WT); sl(y0 - 10, y0 + 40, x0 + 40, x1 - 40, 0, 45, WT); sl(y1 - 40, y1 + 10, x0 + 40, x1 - 40, 0, 45, WT);
    sl(y0 - 40, y1 + 20, x0 - 25, x1 + 25, 45, 66, lam);
    K.box(X[0], X[1], Y[0] - 5, Y[0] - 1, KH - 72, KH - 62, M.led, N0); K.box(X[1] + 1, X[1] + 5, Y[0], 3815, KH - 72, KH - 62, M.led, N0);
    for (const [p, q, u, v] of [[a0 + 2, a1 - 2, b0 + 2, b0 + 10], [a0 + 2, a1 - 2, b1 - 10, b1 - 2], [a0 + 2, a0 + 10, b0 + 10, b1 - 10], [a1 - 10, a1 - 2, b0 + 10, b1 - 10]]) K.box(p, q, u, v, KH - 26, KH - 14, M.led, N0);
    { const z0 = Z + 40, z1 = F + 1650, gx0 = X[0] - 34, gx1 = X[1] + 8, gy = Y[0] - 36, P = (x, y) => K.box(x, x + 26, y, y + 26, z0, z1, WT);
    const nx = 9, ny = 9; for (let i = 0; i <= nx; i++) P(gx0 + (gx1 - gx0) * i / nx, gy); for (let i = 1; i <= ny; i++) { P(gx0, gy + 985 * i / ny); if (i < ny) P(gx1, gy + 900 * i / (ny - 1)); }
    for (const [u, v] of [[z0 + 20, z0 + 50], [z1 - 60, z1 - 20]]) { K.box(gx0 + 26, gx1, gy + 26, gy + 32, u, v, WT); K.box(gx0 + 26, gx0 + 32, gy + 32, 3900, u, v, WT); K.box(gx1 - 6, gx1, gy + 32, 3815, u, v, WT); }
    for (const [x, y] of [[gx0, gy], [gx1, gy], [gx0, 3860], [gx1, 3780]]) K.box(x - 12, x + 38, y - 12, y + 38, Z, z0, WT); K.box(gx1 + 26, gx1 + 40, 3330, 3370, F + 1000, F + 1110, WT); } });   // khoá cửa bảo trì
  K.item('Dây leo hoa trắng quanh rào', () => { const o = [], gx = X[0] - 34, gy = Y[0] - 36; for (let i = 0; i < 240; i++) { const v = R() ** 1.3, q = R(42, 72), t = 3790 - (R() + R()) * 230 * (0.5 + 0.6 * v) - 60 * v; o.push({ p: [gx - R(0, 45), t, F + 420 + 1180 * v], s: [q * 0.6, q, 40], q: dir(R(1.9, 4.4), R(1.1, 2.4)), c: col([0.24, 0.3], [0.28, 0.46]) }); } for (let i = 0; i < 9; i++) blooms(o, gx - 40, R(3350, 3780), F + R(700, 1550), 20, 20, 1, undefined, 34); K.inst(leafG, M.leaf, o); });
}
// ================= SÂN SAU
K.item('Bồn rau 900 × 500 × 600', () => trough(12300, 13200, 240, 740, 600));
{ const o = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = 12390 + i * 145, y = 330 + j * 160; if (j === 2) bush(o, x, y, F + 530, 62, 100, 26, { len: 90, asp: 0.75, l: [0.38, 0.54], hue: [0.2, 0.26] }); else if (j === 1) bush(o, x, y, F + 530, 65, 190, 30, { len: 60, asp: 0.6 }); else tuft(o, x, y, F + 535, 330, 16, { w: 9, spread: 0.3 }); } K.item('Rau, gia vị', () => K.inst(leafG, M.leaf, o)); }
K.item('Rào che 4 dàn nóng, mái dốc gỗ', () => { const x0 = 11300, x1 = 13200, y0 = 3240, z1 = F + 1720; for (const x of [x0, x1 - 40]) for (const y of [y0 + 30, 3820]) K.box(x, x + 40, y, y + 40, Z, z1 - 40, WT); for (const z of [F + 150, z1 - 220]) K.box(x0, x1, y0 + 30, y0 + 70, z, z + 40, WT);
  const n = 17, p = (x1 - x0) / n; for (let i = 0; i < n; i++) { const x = x0 + p * (i + 0.5); K.ext('y', gab(x - 27, x + 27, F + 90, z1 - 80, z1 - 40), y0 + 8, y0 + 28, i % 6 === 2 ? L.blue : WT); } for (let i = 0; i < 6; i++) for (const x of [x0 - 14, x1]) K.box(x, x + 14, y0 + 85 + i * 96, y0 + 139 + i * 96, F + 90, z1 - 60, WT); for (let i = 0; i < 7; i++) K.box(x0 - 12, x1 + 12, y0 + 40 + i * 90, y0 + 84 + i * 90, z1 - 40, z1 - 15, AH);
  const rg = grey; for (const z of [F + 130, F + 890]) { for (const y of [3490, 3750]) K.box(11345, 13155, y, y + 40, z - 40, z, rg); for (const x of [11390, 12320]) { L.rd(x, x + 800, 3480, 3790, z, z + 640, 12, WT); const c = K.cyl(x + 300, 3478, 0, 8, 235, rg, { seg: 32 }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x + 300, 3477, z + 320])); } } });
const cloth = (x0, x1, y, drop, mat) => { const g = new THREE.PlaneGeometry((x1 - x0) * S, drop * S, 24, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / S, v = 0.5 - p.getY(i) / S / drop; p.setZ(i, (Math.sin(u / 38) * 14 + Math.sin(u / 95) * 12) * v * S); } g.computeVertexNormals(); const m = add(g, mat); m.position.copy(V3([(x0 + x1) / 2, y, F + 1935 - drop / 2])); K.uv(m); };
K.item('Dây phơi inox 3 sợi × 1 950', () => { L.rd(11174, 11196, 2060, 2640, F + 1915, F + 1975, 6, AH); K.box(13120, 13160, 2330, 2370, Z, F + 1930, WT); L.rd(13116, 13164, 2060, 2640, F + 1930, F + 1980, 6, AH); K.box(13070, 13210, 2280, 2420, Z, Z + 10, WT); for (const y of [2110, 2350, 2590]) K.bar([11196, y, F + 1945], [13120, y, F + 1945], 5, 5, MAT.inox); });
K.item('Khăn phơi', () => { cloth(11420, 11900, 2110, 640, L.stripe(C.blue, 90)); cloth(11960, 12260, 2110, 430, L.butterL); cloth(12320, 12640, 2110, 480, L.check(C.blueD, 80)); for (const x of [11440, 11880, 11980, 12240, 12340, 12620]) K.box(x - 6, x + 6, 2100, 2120, F + 1915, F + 1962, AS); });
K.item('Chậu giặt tay tráng men, vòi', () => { const x0 = 11180, x1 = 11600, y0 = 1420, y1 = 1920, z0 = F + 560, z1 = F + 800; for (const x of [x0 + 45, x1 - 45]) for (const y of [y0 + 45, y1 - 45]) L.turned([x, y, Z], [x, y, z0], 22, AS); L.rd(x0, x1, y0, y1, z0 - 24, z0 + 6, 6, AH); for (const q of [[x0, x1, y0, y0 + 26], [x0, x1, y1 - 26, y1], [x0, x0 + 26, y0 + 26, y1 - 26], [x1 - 26, x1, y0 + 26, y1 - 26]]) L.rd(...q, z0 + 6, z1, 7, WT); for (const q of [[x0 - 3, x1 + 3, y0 - 3, y0 + 5], [x0 - 3, x1 + 3, y1 - 5, y1 + 3], [x1 - 5, x1 + 3, y0, y1]]) L.rd(...q, z1 - 6, z1 + 4, 3, L.blueD); K.box(x0 + 26, x1 - 26, y0 + 26, y1 - 26, z0 + 6, z0 + 12, WT, N0); K.cyl(11390, 1670, z0 + 12, z0 + 15, 24, grey, { seg: 16 }); K.tube([[11176, 1670, F + 1010], [11290, 1670, F + 1010], [11312, 1670, F + 990], [11312, 1670, F + 945]], 11, WT, { seg: 14 }); L.leg([11240, 1670, F + 1016], [11240, 1670, F + 1060], 8, 14, AS); });
L.group('Thanh móc sân sau, xô, chổi', () => { const P = L.pegRail(4, 'x', 11174, 1, 1330, 1900, 1420, { step: 150 }); const o = L.W('x', 11174, 1), z = F + 1420; o.round(P[0] - 60, P[0] + 70, 26, 50, z - 330, z - 6, 11, L.check(C.blue, 60)); K.lathe(...o.pt(P[3], 95, z - 175), [[0, 0], [58, 0], [80, 120], [75, 120], [54, 8], [0, 8]], L.blue, 24); K.tube([o.pt(P[3] - 76, 95, z - 60), o.pt(P[3], 62, z + 14), o.pt(P[3] + 76, 95, z - 60)], 4, L.coal, { seg: 12 }); });
// ================= ĐÈN
const LN = [[3290, 1250, 130, 2330], [4080, 2470, 150, 2250], [4870, 1320, 115, 2350], [5640, 2150, 130, 2320]]; K.on('den', () => { L.group('4 đèn cầu vải ngoài trời', () => { for (const [x, y, r, h] of LN) { const pr = [], H = r * 0.88; for (let i = 0; i <= 24; i++) { const t = -1.34 + 2.68 * i / 24; pr.push([r * Math.cos(t) * (1 - 0.03 * Math.abs(Math.sin(i / 3 * Math.PI))), H * Math.sin(t)]); } K.lathe(x, y, F + h - 95, pr, L.paper, 20, nc); K.cyl(x, y, F + h + H - 100, F + h + H - 88, r * 0.24, AS, { seg: 16 }); K.cyl(x, y, F + h + H - 90, F + 2560, 2.5, L.coal, { seg: 6 }); } }); }); for (const [x, y, r] of LN) K.rec('st', 'pendant', { x, y, txt: `cầu vải ngoài trời Ø${2 * r}, 4 W 2 700 K IP65, 24 V` });
K.on('den', () => K.item('2 đèn cầu sữa dưới mái', () => { for (const y of [900, 2200]) globe(6760, y, K.CL(4), y > 1000 ? 420 : 0, 130); })); for (const y of [900, 2200]) K.rec('st', 'surf', { x: 6760, y, txt: 'cầu sữa Ø260, 9 W 2 700 K IP54' });
K.on('den', () => L.group('3 đèn tường chụp vòm Ø200', () => { sconce('st', 4, 'x', 7911, -1, 1390, 1980); sconce('st', 4, 'x', 7911, -1, 3640, 1980); sconce('st', 4, 'x', 11174, 1, 1310, 2060); })); cur = G[3];
K.on('den', () => { K.item('4 đèn nấm IP67, rọi cây', () => { for (const [x, y] of [[1810, 560], [3350, 570], [1830, 2900], [4900, 3380]]) { K.cyl(x, y, F + 380, F + 640, 11, AS, { seg: 12 }); K.lathe(x, y, F + 625, [[84, 0], [86, 5], [60, 42], [20, 58], [0, 58]], WT, 28); K.cyl(x, y, F + 612, F + 628, 38, M.lamp, { seg: 18, cast: false }); } for (const [x, y] of [[2050, 3080], [2560, 3080]]) { K.cyl(x, y, F + 445, F + 520, 28, WT, { seg: 14 }); K.cyl(x, y, F + 520, F + 523, 22, M.lamp, { seg: 14, cast: false }); } }); K.item('LED hắt chân quầy, giếng trời', () => K.box(4310, 5790, 694, 700, F + 96, F + 104, M.led, N0)); });
for (const [x, y] of [[1810, 560], [3350, 570], [1830, 2900], [4900, 3380]]) K.rec('st', 'floor', { x, y, txt: 'Đèn nấm trong bồn 3 W, 2 700 K, IP67' }); for (const x of [2050, 2560]) K.rec('st', 'spot', { x, y: 3080, txt: 'Rọi cây IP67, 24°' }); K.rec('st', 'strip', { x: 5050, y: 700, txt: 'LED dây IP67 24 V 2 700 K dưới quầy và quanh giếng trời ≈ 6 m' });
K.on('den', () => { const run = (k, l) => { let m0; const out = K.item('Quầng sáng', () => { for (const [o, ...a] of l) { const m = K.glow(...a, { st: 4, k, ...o }); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } }); out.forEach(m => { m.renderOrder = 3; m.receiveShadow = false; m.userData.glow = k; }); }, P = { type: 'pool' };
  run(0.26, [[P, 'z', Z, 1, 2850, 4950, 2100, 3300], [P, 'z', Z, 1, 3000, 5900, 800, 3000], [P, 'z', Z, 1, 5100, 6900, 1300, 3300], [P, 'z', F + 744, 1, 3300, 4450, 2130, 2820], [P, 'z', Z, 1, 1800, 4100, 480, 1000], [P, 'z', Z, 1, 1150, 2900, 2200, 2900], [P, 'z', F + 560, 1, 5480, 6320, 3040, 3800]]); run(0.4, [[P, 'z', Z, 1, 4200, 5900, 600, 1050]]); });
K.light(4300, 1900, F + 2050, { i: 2.2, d: 6.5 }); K.light(6700, 2250, F + 2500, { i: 1.6, d: 5 }); K.light(2250, 2750, F + 900, { i: 1.5, d: 4.5 }); K.light(12250, 1500, F + 2150, { i: 1.4, d: 5 });
K.E.el('st', 4, 'x', 7915, -1, 1300, 400, 'ip'); K.E.el('st', 4, 'x', 5840, 1, 480, 600, 'ip');
K.E.el('st', 4, 'x', 11174, 1, 2010, 1300, 'ip'); K.E.el('st', 4, 'x', 11174, 1, 2900, 1500, 'hv');
K.item('Phễu thu nước inox 150 × 150', () => { for (const [x, y] of [[1200, 330], [1200, 2690], [13650, 330], [13650, 3000]]) { K.box(x - 75, x + 75, y - 75, y + 75, Z - 4, Z + 3, MAT.inox, N0); for (let i = 0; i < 5; i++) K.box(x - 55, x + 55, y - 54 + i * 24, y - 44 + i * 24, Z + 3, Z + 4, L.coal, N0); } });
{ let m0; K.on('san', () => K.item('Bóng chân đồ', () => { for (const [a, b, c, d] of [[3230, 4520, 2190, 2770], [6300, 6740, 1980, 2420], [1740, 4100, 260, 615], [2890, 5365, 3310, 3760], [1740, 2870, 2840, 3760], [5380, 6420, 2890, 3880], [4260, 5840, 240, 750], [12300, 13200, 250, 730], [11300, 13200, 3230, 3900], [11210, 11580, 1440, 1900]]) { const m = K.contact(4, a, b, c, d, 0.38, 18); m0 ? m.material = m0 : m0 = m.material; m.castShadow = false; } })).forEach(m => { m.renderOrder = 2; m.receiveShadow = false; }); }

flush(); K.lathe = lathe0;
K.view(4, 'Vườn trước vào góc trà', 1420, 1480, [7900, 2250, 1050]);
K.view(4, 'Từ góc trà ra vườn', 7450, 950, [2300, 2650, 950]);
K.view(4, 'Sân sau', 13640, 1500, [11500, 1850, 1080]);
K.spec({ title: 'Hồ sơ · Sân thượng trước và sau', style: 'Khu vườn mùa hè Bắc Âu trên mái: giàn trắng căng vải sọc, rào ván đầu hồi, cúc trắng và oải hương, bàn ăn gỗ sáng, góc trà trước mảng ván xanh nhạt.',
  palette: [['Trắng mềm', C.wall, 'Tường bên, tường tum'], ['Trắng sơn bệt', C.white, 'Rào ván, giàn, bồn cây, che dàn nóng'], ['Xanh bụi nhạt', C.blueL, 'Mảng ván sau sofa'], ['Xanh bụi', C.blue, 'Vải sọc, cánh quầy, ghế nan'], ['Gỗ nhựa màu tần bì', '#cdb993', 'Ván sàn'], ['Tần bì sáng', C.ash, 'Xà giàn, mặt bàn, viền bồn, sofa'], ['Vàng bơ', C.butter, 'Hai gối, một chậu']],
  rows: [
    ['Lan can, tường (giữ nguyên)', 'Tường xây quanh sân cao <b>1 200</b>. Lan can ban công: T2 xây 1 200; T3 xây 900 + thép 300. Sơn ngoại thất trắng mềm, len gạch xám 100.'],
    ['Rào ván hai bên', 'Ván nhôm sơn trắng 66 × 20 đầu hồi, khe ≤ 45, không có thanh ngang phía trong. Đỉnh <b>1 800</b> sau bồn cây 450 – 500; <b>2 100</b> sau quầy và ở sân sau. Từ mặt trong lan can trước và sau: 600 không đặt bồn, không kê đồ. Kỹ sư kiểm gió vì rào kín hơn lam thưa.'],
    ['Sàn, thoát nước', 'Ván gỗ nhựa 140 rộng màu tần bì, khung nhôm thấp; vườn trước sỏi trắng xám và 4 tấm bước tròn Ø440 – 520; sân sau gạch nhám 300 × 600 R11. Dốc 1,5 % về 4 phễu thu 150 × 150, ô ván tại phễu nhấc được. Chống thấm 2 lớp, lên chân tường 300, ngâm thử 48 giờ.'],
    ['Giàn, vải sọc', 'Nhôm trắng 3 220 × 3 780, cao 2 650: 4 cột 76, dầm 76 × 120, 5 xà vân gỗ 52 × 100. Vải acrylic sọc 2 làn kéo tay trên cáp inox, võng 165; <b>thu vải khi mưa to, gió lớn</b>. Phải hỏi phép xây dựng, kỹ sư kiểm neo, gió giật, chống sét; chân cột đặt trên dầm biên x 3 000 và 5 270.'],
    ['Cửa lấy sáng giếng trời', 'Lỗ sàn <b>800 × 800</b> (x 5 500 → 6 300, y 3 020 → 3 820). Gờ bê tông cao <b>250</b>, chống thấm chạy hết gờ, tôn úp mép nhỏ giọt; khe thoáng 170 có lá chớp và lưới côn trùng; <b>kính cường lực dán 2 lớp chịu được người bước lên</b>, dốc 5 %, kỹ sư tính chiều dày. Rào đứng cố định <b>1 650</b> ba mặt, khe ≤ 95, cửa bảo trì có khoá.'],
    ['Bồn cây', 'Xi măng sợi sơn trắng, viền nhôm vân gỗ: 2 400 × 395 × 450, 2 475 × 480 × 450, 1 160 × 955 × 500. Đất nhẹ 250, lớp thoát nước 60. Ước tính <b>≈ 300 – 350 kg/m² khi no nước</b>: kỹ sư kết cấu xác nhận.'],
    ['Cây', 'Tràm vỏ trắng nhiều thân cao ≈ 2 900 (chằng rễ), thay bạch dương vốn không sống ở TP.HCM. Cúc trắng, xô thơm xanh hoặc oải hương Pháp, cỏ lá mảnh. Tưới nhỏ giọt hẹn giờ.'],
    ['Góc ăn', 'Bàn 1 500 × 760 × 742 chân trắng mặt gỗ; băng 1 800 × 400 × 475, nệm sọc; 2 ghế nan tiện sơn xanh 460 × 520 × 860.'],
    ['Quầy rửa, nướng', '1 580 × 520 × 900, cánh khung nhôm xanh bụi núm gỗ, mặt đá trắng, chậu 400 × 330, vỉ nướng <b>điện</b>; không dùng than hay gas dưới giàn vải.'],
    ['Góc trà dưới mái', 'Sofa nan tiện 1 700 × 820, nệm thoát nước nhanh; bàn khay Ø720 × 390, 2 đôn, thảm PP 1 480 × 1 400. Tường ván xi măng sợi xanh nhạt. Lối từ cửa tum ≥ 900.'],
    ['Sân sau', 'Bồn rau 900 × 500 × 600; dây phơi 3 sợi 1 930; chậu tráng men 420 × 500 chân tiện, thanh móc. Rào che 4 dàn nóng 1 900 × 660 × 1 700, khe ≈ 58, nóc thoáng: hãng máy lạnh duyệt độ hở và khoảng gió. Bồn nước, máy nước nóng đặt trên mái tum, kỹ sư duyệt.'],
    ['Đèn', '4 cầu vải ngoài trời Ø230 – 300 IP65 24 V dưới giàn; 2 cầu sữa Ø260 dưới mái; 3 đèn tường chụp vòm IP65; 4 đèn nấm và 2 rọi cây IP67; LED ≈ 6 m. Tất cả 2 700 K. Ổ IP66, RCBO 30 mA.'],
    ['Bảo trì, chi phí', 'Vét phễu thu mỗi tháng, giặt vải 6 tháng/lần, dặm sơn trắng 2 năm/lần, siết neo giàn và rào mỗi 6 tháng, cất nệm khi có bão. Mức chi phí ước tính: <b>trung bình – cao</b>.']],
  note: '<b>Giếng trời:</b> không lát đè, không đặt đồ hay đi lên kính; thử ngâm và phun nước quanh gờ. <b>An toàn trẻ em:</b> ghế, đôn, bàn trà di chuyển được nên trẻ có thể kéo ra sát lan can; cần người lớn trông. Lối cửa tum hai phía (y 275 → 1 175) luôn để trống. Tải trọng, gió và số máy lạnh là ước tính thiết kế, chưa phải tính toán kết cấu.',
  replaces: ['Ban công · sân thượng'] });
},
};
})()
