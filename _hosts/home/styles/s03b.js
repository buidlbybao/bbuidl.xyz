(() => {
/* KIỂU 03 · BẮC ÂU SÁNG, phần b: 06 khối WC + hành lang T2 · 07 phòng ngủ 2 · 09 phòng làm việc T3 · 10 WC, giặt, kho T3 · 11 phòng ngủ 3
   Dùng từ vựng STY.lib (L). Dưới đây chỉ thêm các mảnh lib chưa có: gạch, khuôn cửa, cánh cửa, bồn cầu, sen, ghế xoay, đèn tay đòn. */
const L = STY.lib, C = L.C, nc = { cast: false }, memo = {}, once = (k, f) => memo[k] ??= f(), D2 = THREE.DoubleSide;
const lift = (m, k = 0.06) => { m.emissive.set('#e4eef4'); m.emissiveIntensity = k; return m; };
const T = {
  get steel() { return once('steel', () => K.std({ color: '#c9cfd2', roughness: 0.28, metalness: 0.6 })); },
  get cer() { return once('cer', () => { const m = K.phy({ color: '#f8f9f8', roughness: 0.2, clearcoat: 0.6, side: D2 }); return lift(m, 0.05); }); },
  get dark() { return once('dark', () => K.std({ color: '#3b4043', roughness: 0.8 })); },
  get frost() { return once('frost', () => K.phy({ color: '#eef4f5', roughness: 0.4, transparent: true, opacity: 0.72, depthWrite: false })); },
  get blueLt() { return once('blueLt', () => K.std({ color: C.blueL, roughness: 0.6 })); },
  get mir() { return once('mir', () => { const c = K.cvs(256), g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 256, 256); l.addColorStop(0, '#f4f6f5'); l.addColorStop(0.45, '#d8dfe1'); l.addColorStop(0.5, '#eef1f0'); l.addColorStop(1, '#ccd5d9'); g.fillStyle = l; g.fillRect(0, 0, 256, 256); return K.phy({ map: K.tx(c, 900), roughness: 0.08, clearcoat: 1 }); }); },
};
const org = (m, w, h, a0, b0) => { for (const t of [m.map, m.bumpMap]) if (t) t.offset.set(-((a0 / w) % 1), -((b0 / h) % 1)); return m; };
// gạch vuông / chữ nhật: gốc chia (a0, z0) tuyệt đối
const tile = (w, h, hex, grout, a0, z0, o = {}) => org(lift(K.tile({ w, h, joint: 3, base: hex, grout, style: 'plain', nx: 8, ny: 8, scale: 1, rough: 0.35, vary: 0.012, ...o }), 0.06), w * 8, h * 8, a0, z0);
// sàn ca rô 100 × 100 hai màu
const checkFloor = (c1, c2, x0, y0, w = 100) => { const n = 8, p = 64, c = K.cvs(n * p), g = c.getContext('2d'); g.fillStyle = '#aebac0'; g.fillRect(0, 0, n * p, n * p); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = new THREE.Color((i + j) % 2 ? c2 : c1).offsetHSL(0, 0, K.R(-0.012, 0.012)); g.fillStyle = '#' + q.getHexString(); g.fillRect(i * p + 1, j * p + 1, p - 2, p - 2); } K.speck(g, n * p, n * p, 4000, 0.04); return org(K.std({ map: K.tx(c, n * w), roughness: 0.5 }), n * w, n * w, x0, y0); };
const art = (w, h, f, tw, th, o = {}) => { const c = K.cvs(w, h), g = c.getContext('2d'); f(g, w, h); return K.std({ map: K.tx(c, tw, th), roughness: 0.6, ...o }); };
// chữ nhật bo góc [a, z]
const rr = (a0, a1, z0, z1, r, n = 7) => { const P = []; for (const [cx, cz, s] of [[a1 - r, z1 - r, 0], [a0 + r, z1 - r, 1], [a0 + r, z0 + r, 2], [a1 - r, z0 + r, 3]]) for (let i = 0; i <= n; i++) { const t = (s + i / n) * Math.PI / 2; P.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); } return P; };
// lỗ khoét tròn làm tay nắm trên mặt phẳng của w = L.W(...)
const hole = (w, a, z, p, r = 24) => { w.disc(a, z, r + 5, p, p + 1.2, L.ashEnd, 28); w.disc(a, z, r, p + 1.2, p + 2, T.dark, 28); };
// khuôn + nẹp hai mặt cho lỗ cửa trên tường vuông góc trục x (xa..xb), lỗ y0..y1, tới cao zt
const frameX = (st, xa, xb, y0, y1, zt, { z0 = 3, cas = 60, j = 20, sides = [1, 1] } = {}) => K.on('cua', () => K.item('Khuôn, nẹp cửa gỗ tần bì', () => { const F = K.F(st), a = xa - 4, b = xb + 4;
  K.box(a, b, y0, y0 + j, F + z0, F + zt, L.ash); K.box(a, b, y1 - j, y1, F + z0, F + zt, L.ash); K.box(a, b, y0 + j, y1 - j, F + zt - j, F + zt, L.ashH);
  [[a - 12, a], [b, b + 12]].forEach(([p, q], i) => { if (!sides[i]) return; K.box(p, q, y0 - cas + 12, y0 + 12, F + 3, F + zt - 8, L.ash); K.box(p, q, y1 - 12, y1 + cas - 12, F + 3, F + zt - 8, L.ash); K.box(p - (i ? 0 : 4), q + (i ? 4 : 0), y0 - cas - 2, y1 + cas + 2, F + zt - 8, F + zt + cas + 2, L.ashH); }); }));
// cánh cửa 2 ô lõm, bản lề tại gốc, cánh chạy theo +x địa phương rồi xoay rot
const leaf = (x, y, st, rot, w, h, mat, { z = 10, t = 40, name = 'Cánh cửa', key = false } = {}) => K.on('cua', () => K.item(name, () => L.at(x, y, K.F(st) + z, rot, () => { const q = t / 2, s = 105, m1 = 900, hx = w - 58;
  K.box(4, w, -q + 9, q - 9, 0, h, mat); for (const [a, b, c, d] of [[0, s, 0, h], [w - s, w, 0, h], [s, w - s, 0, 190], [s, w - s, m1, m1 + s], [s, w - s, h - s, h]]) K.box(a, b, -q, q, c, d, mat);
  for (const f of [1, -1]) { L.leg([hx, f * q, 1000], [hx, f * (q + 8), 1000], 26, 26, T.steel, 24); L.leg([hx, f * (q + 6), 1000], [hx, f * (q + 46), 1000], 8, 8, T.steel); L.leg([hx + 8, f * (q + 46), 1000], [hx - 122, f * (q + 46), 1000], 11, 10, L.ashEnd, 12); }
  for (const v of [220, 1050, h - 260]) K.cyl(-2, 0, v, v + 90, 7, T.steel, { seg: 10 }); })));
// co lá cho nằm gọn trong hộp
const fit = (m, x0, x1, y0, y1) => { const a = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), v = new THREE.Vector3(), ok = () => [[0, 1], [0.5, 0.5], [-0.5, 0.5]].every(([u, w]) => { v.set(u * s.x, w * s.y, 0).applyQuaternion(q).add(p).divideScalar(S); return v.x > x0 && v.x < x1 && v.z > y0 && v.z < y1; });
  for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, a); a.decompose(p, q, s); p.x = Math.min(x1 - 20, Math.max(x0 + 20, p.x / S)) * S; p.z = Math.min(y1 - 20, Math.max(y0 + 20, p.z / S)) * S; let k = 0; while (!ok() && k++ < 14) s.multiplyScalar(0.85); m.setMatrixAt(i, a.compose(p, q, s)); } m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); m.computeBoundingBox(); return m; };
// bồn cầu một khối đặt sàn 390 × 700, két tựa tường; nắp gỗ tần bì. (x, y) = điểm giữa trên mặt tường; rot như L.at (mặt trước −y)
const toilet = (st, x, y, rot) => K.item('Bồn cầu đặt sàn 390 × 700 × 760, nắp gỗ', () => L.at(x, y, K.F(st), rot, () => {
  const loft = (secs, mat) => { const P = [], I = [], n = secs[0].length, put = q => { const v = V3(q); P.push(v.x, v.y, v.z); }; secs.forEach(s => s.forEach(put)); for (let i = 0; i < secs.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; I.push(a, a + n, b, b, a + n, b + n); } const s = secs.at(-1), m = secs.length * n; s.forEach(put); let cx = 0, cy = 0; s.forEach(p => { cx += p[0] / n; cy += p[1] / n; }); put([cx, cy, s[0][2]]); for (let j = 0; j < n; j++) I.push(m + j, m + n, m + (j + 1) % n); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return add(g, mat); };
  // tiết diện: nửa sau vuông bo, nửa trước tròn
  const sec = (w, y0, y1, h) => Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), ym = y0 + (y1 - y0) * 0.5, sg = v => Math.sign(v); return s >= 0 ? [-w * c, -(ym + (y1 - ym) * s), h] : [-w * sg(c) * Math.abs(c) ** 0.4, -(ym - (ym - y0) * Math.abs(s) ** 0.4), h]; });
  loft([sec(128, 8, 610, 3), sec(130, 8, 615, 120), sec(158, 8, 660, 280), sec(182, 8, 690, 360), sec(186, 8, 696, 398)], T.cer);
  loft([sec(184, 196, 698, 400), sec(188, 194, 700, 406), sec(188, 194, 700, 420), sec(180, 200, 692, 427)], L.ashH);
  const R = (w, a, b, h) => rr(-w, w, a, b, 46, 5).map(([p, q]) => [-p, -q, h]);
  loft([R(178, 6, 182, 396), R(186, 6, 188, 480), R(192, 6, 190, 700)], T.cer); loft([R(196, 4, 194, 703), R(197, 4, 195, 728), R(188, 10, 186, 738)], T.cer);
  K.cyl(0, -98, 738, 744, 30, T.steel); K.cyl(0, -98, 744, 746, 25, L.white); for (const s of [-1, 1]) L.leg([s * 70, -188, 425], [s * 70, -208, 425], 13, 13, T.steel); }));
// sen cây nổi: tường w = L.W(...), tim a, đỉnh top
const shower = (w, a, F, { top = 2130, reach = 370 } = {}) => K.item('Sen cây nhiệt độ, thép mờ', () => { const m = T.steel, P = (u, p, z) => w.pt(u, p, F + z);
  L.leg(P(a - 145, 55, 1080), P(a + 145, 55, 1080), 21, 21, m, 20); for (const s of [-1, 1]) { L.leg(P(a + s * 75, 0, 1080), P(a + s * 75, 55, 1080), 17, 17, m); L.leg(P(a + s * 75, 0, 1080), P(a + s * 75, 8, 1080), 32, 32, m, 24); L.leg(P(a + s * 120, 55, 1080), P(a + s * 168, 55, 1080), 25, 25, L.white, 20); }
  K.tube([P(a, 55, 1095), P(a, 55, 1600), P(a, 55, top - 50), P(a, 95, top), P(a, reach - 60, top), P(a, reach, top - 8)], 10, m, { seg: 36 }); const [x, y] = P(a, reach, 0); K.cyl(x, y, F + top - 42, F + top - 5, 16, m); K.cyl(x, y, F + top - 54, F + top - 40, 120, m, { seg: 40 }); K.cyl(x, y, F + top - 56, F + top - 54, 108, L.white, { seg: 36 });
  L.leg(P(a, 0, 1900), P(a, 55, 1900), 9, 9, m); L.leg(P(a - 16, 60, 1590), P(a + 16, 60, 1590), 24, 24, m); L.leg(P(a, 80, 1540), P(a, 122, 1700), 13, 15, L.white); L.leg(P(a, 116, 1716), P(a, 140, 1694), 52, 48, L.white, 28);
  K.tube([P(a, 80, 1540), P(a + 60, 85, 1150), P(a + 95, 80, 800), P(a + 60, 70, 760), P(a + 20, 58, 1062)], 6, m, { seg: 40 }); });
const spray = (w, a, F, h = 660) => K.item('Vòi xịt vệ sinh', () => { const P = (u, p, z) => w.pt(u, p, F + z); L.leg(P(a, 0, h), P(a, 30, h), 20, 20, T.steel, 18); L.leg(P(a, 36, h - 60), P(a, 40, h + 62), 10, 14, L.white, 14); K.tube([P(a, 36, h - 60), P(a + 18, 50, h - 230), P(a + 62, 42, h - 320), P(a + 84, 4, h - 240)], 5, T.steel, { seg: 24 }); });
const paperRoll = (w, a, F, h = 760) => K.item('Lô giấy tay gỗ', () => { const P = (u, p, z) => w.pt(u, p, F + z); for (const s of [-1, 1]) w.round(a + s * 84 - 8, a + s * 84 + 8, 0, 84, F + h - 18, F + h + 18, 7, L.ash); L.leg(P(a - 80, 66, h), P(a + 80, 66, h), 10, 10, L.ash); L.leg(P(a - 52, 66, h - 42), P(a + 52, 66, h - 42), 52, 52, L.white, 28); });
const towel = (w, a, z, wd, len, mat, p = 30) => { w.round(a - wd / 2, a + wd / 2, p, p + 20, z - len, z, 9, mat); w.round(a - wd / 2 + 10, a + wd / 2 - 10, p - 16, p + 2, z - len * 0.8, z - 6, 8, mat); };
// hộp / giỏ đan chữ nhật
const wick = (x0, x1, y0, y1, z0, z1) => { L.rd(x0, x1, y0, y1, z0, z1, 14, L.wickerM); L.rd(x0 - 3, x1 + 3, y0 - 3, y1 + 3, z1 - 16, z1 + 2, 6, L.ashEnd); };
// chân ghế xoay 5 bánh, gọi trong at()
const swivel = (mat, zs) => { for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3, c = Math.cos(a), s = Math.sin(a); L.leg([0, 0, 108], [c * 280, s * 280, 74], 20, 13, mat); L.leg([c * 280 - s * 20, s * 280 + c * 20, 28], [c * 280 + s * 20, s * 280 - c * 20, 28], 27, 27, T.dark, 18); L.leg([c * 280, s * 280, 45], [c * 280, s * 280, 78], 7, 7, T.dark, 8); } K.cyl(0, 0, 80, 260, 27, mat); K.cyl(0, 0, 255, zs, 15, T.steel); };
// đèn tay đòn kẹp bàn (dáng anglepoise), gọi tại (x, y, z), chao hướng −y địa phương
const armLamp = (x, y, z, rot, mat) => K.on('den', () => K.item('Đèn bàn tay đòn', () => L.at(x, y, z, rot, () => { K.cyl(0, 0, 0, 16, 78, mat, { seg: 32 }); K.cyl(0, 0, 16, 60, 13, mat); for (const s of [-9, 9]) { L.leg([s, 0, 50], [s, 110, 330], 5, 5, mat, 10); L.leg([s, 110, 330], [s, -150, 500], 5, 5, mat, 10); } L.leg([-16, 110, 330], [16, 110, 330], 13, 13, L.ashEnd, 16); L.leg([-15, -150, 500], [15, -150, 500], 11, 11, L.ashEnd, 16); L.leg([0, -150, 500], [0, -185, 470], 20, 30, mat, 20); L.leg([0, -183, 474], [0, -238, 384], 32, 78, mat, 32); L.leg([0, -237, 385.5], [0, -239, 382], 68, 68, K.M.lamp, 28); })));
// ván soi trắng tự sáng nhẹ (bản lib hơi xám khi khuất nắng)
const boardW = () => once('boardW', () => lift(L.boards(C.white).clone(), 0.08));
// gỡ một mặt điện cũ và đặt lại (args = tham số K.E.el sau st)
const mv = (r, st, b, h, k, n, args) => { K.wipe(st, ...b, ['dien'], h - 60, h + 60); RC[r][k === 'sw2' ? 'sw' : k] -= n; if (k.startsWith('sw')) { const i = LREC.findIndex(o => o.r === r && o.t === k && Math.abs(o.h - h) < 2 && (o.f === 'x' ? o.a > b[2] && o.a < b[3] : o.a > b[0] && o.a < b[1])); if (i >= 0) LREC.splice(i, 1); } if (args) K.E.el(r, st, ...args); };
// nẹp gỗ mảnh quanh cửa sổ sau (tường x 13 818)
const winCasing = (st, h0, h1) => K.on('cua', () => K.item('Bậu và nẹp cửa sổ', () => { const F = K.F(st); L.rd(13776, 13860, 566, 1834, F + h0 - 22, F + h0, 6, L.ashH); K.box(13804, 13816, 560, 600, F + h0, F + h1 + 40, L.ash); K.box(13804, 13816, 1800, 1840, F + h0, F + h1 + 40, L.ash); K.box(13804, 13816, 600, 1800, F + h1, F + h1 + 40, L.ashH); }));
const acUnit = (st, x0, x1, h) => K.item('Điều hoà treo tường', () => { const F = K.F(st); L.rd(x0, x1, 105, 305, F + h, F + h + 285, 28, L.white); K.box(x0 + 40, x1 - 40, 220, 302, F + h - 2, F + h + 7, T.dark, nc); });
// khung cửa phòng ngủ sau (lỗ y 226 → 1 125, tường x 10 970 → 11 070) + cánh mở 90° nép tường A
const bedDoor = st => { const F = K.F(st); K.on('san', () => K.box(10984, 10996, 226, 1125, F, F + 5, L.ashEnd, nc)); K.on('cua', () => L.group('Cửa phòng tần bì hai ô', () => { frameX(st, 10974, 11070, 226, 1125, 2180, { j: 12, sides: [0, 1], cas: 56 }); leaf(11096, 255, st, 0, 864, 2150, L.ash); })); };

return {
// ============================================================ 06 · KHỐI WC + HÀNH LANG TẦNG 2
'06': () => {
  cur = G[2]; LAYER = 'tang2';
  const st = 2, F = K.F(2), CH = K.CL(2) - F, M = K.M, LC = CH - 120, sub = (r, t, n = 1) => { RC[r][t] -= n; };
  K.wipe(2, 5500, 6500, 1230, 2695, ['tang2', 'cua'], -200, 1300); K.wipe(2, 6600, 8020, 1230, 2695, ['tang2']);
  K.wipe(2, 5500, 8020, 2790, 3920, ['tang2']); K.wipe(2, 6600, 7400, 2690, 2790, ['cua']); K.wipe(2, 5590, 6210, 2700, 2790, ['cua']);
  K.relight('wc2', 2, 5500, 8020, 1230, 3920); K.wipe(2, 6350, 7950, 90, 1130, ['den']);
  { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === 'hl2' && !['sw', 'sw2'].includes(o.t) && o.x < 7950) { LREC.splice(i, 1); n++; } } if (n) sub('hl2', 'den', n + 1); }
  if (K.wipe(2, 7250, 7350, 95, 125, ['dien'], 300, 400)) sub('hl2', 'so');
  if (K.wipe(2, 8000, 8025, 3000, 3100, ['dien'], 1900, 2100)) sub('wc2', 'hv');
  if (K.wipe(2, 7550, 7650, 2675, 2700, ['dien'], 1200, 1400)) { sub('wc2', 'sw', 2); const i = LREC.findIndex(o => o.r === 'wc2' && o.t === 'sw' && o.c === 2695); if (i >= 0) LREC.splice(i, 1); }

  // ---- vật liệu: gạch trắng 100 × 100 ron xanh; sàn ca rô; bức tường tam giác
  const GR = '#b7c4cb', WY = tile(100, 100, '#f3f4f1', GR, 1230, F), WX = tile(100, 100, '#f3f4f1', GR, 5500, F), CHK = checkFloor('#f1f1ed', C.blueL, 6600, 1230), TRIM = K.phy({ color: C.blue, roughness: 0.3, clearcoat: 0.5 });
  const MUR = (() => { const n = 11, m = 24, p = 88, c = K.cvs(n * p, m * p), g = c.getContext('2d'), q = [C.blueL, C.blue, C.blueD, C.blueL, C.blue]; g.fillStyle = GR; g.fillRect(0, 0, n * p, m * p);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const x = i * p + 1.2, y = j * p + 1.2, s = p - 2.4, up = 1 - j / m, k = Math.max(0.03, 1.02 - up * 1.45), r = K.R(), o = Math.floor(K.R(0, 4)); const w = new THREE.Color('#f4f5f2').offsetHSL(0, 0, K.R(-0.012, 0.008)); g.fillStyle = '#' + w.getHexString(); g.fillRect(x, y, s, s);
      if (r < k) { g.fillStyle = K.R() < 0.045 ? C.butter : q[Math.floor(K.R(0, 5))]; const V = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]; g.beginPath(); for (let t = 0; t < 3; t++) g.lineTo(...V[(o + t) % 4]); g.fill(); } }
    return org(lift(K.std({ map: K.tx(c, 1320, 2880), roughness: 0.32 }), 0.05), 1320, 2880, 6300, F); })();

  // ---- sàn
  K.on('san', () => K.item('Sàn khối WC', () => { K.box(6350, 8120, 100, 1130, F, F + 3, M.floorT1, nc); K.box(6262, 6350, 220, 1040, F, F + 3, M.floorT1, nc); K.box(6600, 8020, 1130, 2695, F, F + 3, CHK, nc); K.box(5500, 6600, 1230, 2695, F, F + 3, CHK, nc); K.box(6600, 7400, 1125, 1135, F, F + 5, L.ashEnd, nc);
    K.ext('x', [[2795, F], [2795, F + 19], [3825, F + 3], [3920, F + 3], [3920, F]], 6350, 8020, CHK, [], nc); K.box(6649, 7349, 2695, 2797, F, F + 21, MAT.stone, nc); }));

  // ---- tường
  const DH = 1200, TH = 1250, s = (...a) => K.skin(2, ...a), dado = (f, c, d, a0, a1, m, holes = []) => { s(f, c, d, a0, a1, 0, DH, m, holes, 8); s(f, c, d, a0, a1, DH, TH, TRIM, holes, 11); s(f, c, d, a0, a1, TH, CH, M.p1, holes); };
  L.walls(() => { s('y', 100, 1, 6350, 7820, 0, CH, M.p1); s('y', 200, 1, 7820, 8120, 0, CH, M.p1); s('y', 100, 1, 6416, 7820, 0, 1130, boardW(), [], 14); s('y', 200, 1, 7806, 8120, 0, 1130, boardW(), [], 14); }, true);
  L.walls(() => {
    s('x', 7820, -1, 100, 200, 0, CH, M.p1); s('x', 6350, 1, 100, 1130, 0, CH, M.p1, [[220, 1040, 0, 2180]]); s('y', 1130, -1, 6350, 6600, 0, CH, M.p1); s('y', 1130, -1, 7400, 8120, 0, CH, M.p1);
    K.box(8020, 8120, 1230, 1270, F - 20, F + CH, M.p1, nc); s('x', 8120, 1, 1126, 1270, 0, CH, M.p1); K.box(6600, 7400, 1130, 1230, F + 2420, F + CH, M.p1, nc);
    dado('x', 6600, 1, 1230, 2695, WY, [[1894, 2596, 0, 2180]]); dado('y', 2695, -1, 6600, 7420, WX, [[6649, 7349, 0, 2180]]); dado('y', 1230, 1, 7400, 8020, WX); dado('x', 8020, -1, 1230, 2620, WY);
    dado('x', 5500, 1, 1230, 2695, WY); dado('y', 1230, 1, 5500, 6500, WX); dado('x', 6500, -1, 1230, 2695, WY, [[1894, 2596, 0, 2180]]); dado('y', 2695, -1, 5500, 6500, WX, [[5600, 6200, 1380, 2180]]);
    // phòng tắm
    s('y', 3920, -1, 6300, 7620, 0, CH, MUR, [], 8); s('x', 8020, -1, 2795, 3375, 0, 2250, WY, [], 8); s('y', 2795, 1, 6300, 8020, 0, 2250, WX, [[6649, 7349, 0, 2180]], 8); s('y', 2795, 1, 6300, 8020, 2250, CH, M.p1);
    s('y', 2795, 1, 5500, 6300, 0, CH, M.p1, [[5600, 6200, 1380, 2180]]); s('x', 5500, 1, 2795, 3820, 0, CH, M.p1); s('y', 3920, -1, 5600, 6300, 0, CH, M.p1); s('y', 3820, -1, 5500, 5600, 0, CH, M.p1); s('x', 5600, 1, 3820, 3920, 0, CH, M.p1);
    K.box(7620, 8020, 3375, 3920, F, F + CH, M.p1, nc); K.box(7612, 7620, 3367, 3920, F, F + CH, WY, nc); K.box(7612, 8020, 3367, 3375, F, F + CH, WX, nc); K.box(7620, 8020, 2799, 3367, F + 2250, F + CH, M.p1, nc);
    // má dày thêm 75 ở đầu bàn, chừa hốc 300
    K.ext('y', [[7420, F], [8020, F], [8020, F + CH], [7420, F + CH]], 2620, 2695, M.p1, [[[7570, F + 760], [7870, F + 760], [7870, F + 2180], [7570, F + 2180]]], nc); K.box(7570, 7870, 2686, 2694, F + 760, F + 2180, TRIM, nc);
    s('y', 2620, -1, 7420, 8020, 0, DH, WX, [[7570, 7870, 760, 2180]], 6); s('y', 2620, -1, 7420, 8020, DH, TH, TRIM, [[7570, 7870, 760, 2180]], 9);
    K.box(6649, 6653, 2691, 2799, F + 21, F + 2180, MAT.stone, nc); K.box(7345, 7349, 2691, 2799, F + 21, F + 2180, MAT.stone, nc); K.box(6649, 7349, 2691, 2799, F + 2176, F + 2180, MAT.stone, nc);
  });
  L.ledge(2, 'y', 100, 1, 6416, 7820, 1130, 50, { t: 22 }); K.item('Gờ gỗ cạnh cột', () => { L.rd(7770, 8120, 200, 250, F + 1130, F + 1152, 6, L.ashH); });
  L.group('Len chân trắng', () => { L.skirting(2, [['y', 114, 1, 6416, 7806], ['x', 7806, -1, 114, 228], ['y', 214, 1, 7792, 8120], ['y', 1126, -1, 6370, 6590], ['y', 1126, -1, 7410, 8134], ['x', 8124, 1, 1112, 1270]]); });
  K.ceil(2, 6600, 8020, 1230, 2695, 120); K.ceil(2, 6340, 8020, 2795, 3920, 120);

  // ---- khuôn cửa, cánh, kính
  K.on('cua', () => K.item('Khung gỗ ô vào lavabo', () => { for (const x of [6600, 7382]) K.box(x, x + 18, 1112, 1244, F + 3, F + 2420, L.ash); K.box(6600, 7400, 1112, 1244, F + 2400, F + 2420, L.ashH); for (const [a, b] of [[6556, 6612], [7388, 7444]]) K.box(a, b, 1112, 1126, F + 3, F + 2412, L.ash); K.box(6548, 7452, 1108, 1126, F + 2412, F + 2474, L.ashH); }));
  K.on('cua', () => L.group('Cửa WC xanh bụi, cửa kính, vách kính', () => {
  frameX(2, 6500, 6600, 1894, 2596, 2180); leaf(6525, 2574, 2, 90, 658, 2140, L.blue, { name: 'Cửa WC 700 xanh bụi' });
  K.on('cua', () => K.item('Nẹp cửa phòng ngủ 1', () => { for (const [a, b] of [[166, 220], [1040, 1094]]) K.box(6354, 6368, a, b, F + 3, F + 2180, L.ash); K.box(6354, 6374, 156, 1104, F + 2180, F + 2244, L.ashH); }));
  const wbar = (f, ...b) => K.box(...b, f);
  K.on('cua', () => { K.item('Ô kính thoáng 600 × 800, khung trắng', () => { const a = F + 1380, b = F + 2180, w = L.white; for (const x of [5600, 6165, 5882]) K.box(x, x + (x === 5882 ? 24 : 35), 2718, 2772, a, b, w); for (const z of [a, b - 35, a + 520]) K.box(5600, 6200, 2718, 2772, z, z + (z === a + 520 ? 24 : 35), w); K.box(5635, 6165, 2742, 2748, a + 35, b - 35, M.glassC, nc); L.rd(5590, 6210, 2676, 2718, a - 18, a + 2, 6, MAT.stone); L.leg([6040, 2716, a + 550], [6040, 2700, a + 550], 9, 12, L.ashEnd); });
    K.item('Cửa kính tắm khung trắng ô lưới', () => { const w = L.white, a = F + 28, b = F + 2140; K.box(6662, 7336, 2742, 2748, a, b, M.glassC, nc); for (const x of [6656, 7312]) K.box(x, x + 28, 2732, 2758, a, b, w); for (const z of [a, F + 740, F + 1440, b - 28]) K.box(6684, 7312, 2732, 2758, z, z + (z === a || z === b - 28 ? 28 : 18), w); K.box(6989, 7007, 2733, 2757, a, b, w); for (const h of [260, 1880]) K.cyl(7343, 2745, F + h, F + h + 90, 8, T.steel); for (const y of [2700, 2790]) { L.leg([6670, 2745, F + 1050], [6670, y, F + 1050], 7, 7, T.steel); L.leg([6670, y, F + 960], [6670, y, F + 1140], 12, 12, L.ashEnd); } });
    K.item('Vách kính lửng 520 × 2 000, khung trắng', () => { const w = L.white, a = F + 80, b = F + 2100; K.box(6328, 6334, 3392, 3912, a, b, M.glassC, nc); for (const y of [3388, 3888]) K.box(6319, 6343, y, y + 24, a, b, w); for (const z of [a, F + 740, F + 1440, b - 24]) K.box(6319, 6343, 3412, 3888, z, z + 22, w); }); });
  }));

  // ---- lavabo
  const VY = 2000, CT = 780;
  L.group('Tủ lavabo chân tiện 1 372 × 588', () => {
  L.cabinet(2, 'x', 8012, -1, 1240, 2618, 588, 300, CT, [['drawer2', 1], ['door', 1.05], ['open', 1]], { top: MAT.stone, name: 'Tủ lavabo chân tiện 1 372 × 588 × 780' });
  K.item('Giỏ, khăn trong ngăn hở', () => { wick(7470, 7850, 2190, 2560, F + 322, F + 505); for (const [i, m] of [L.wool(C.blueL, 18), L.wool(C.linen, 14), L.wool(C.blue, 18)].entries()) L.rd(7480, 7820, 2210, 2540, F + 552 + i * 58, F + 606 + i * 58, 22, m); });
  });
  L.group('Chậu, vòi, gờ gỗ, gương bo góc', () => {
  K.item('Chậu tròn đặt bàn Ø430', () => { K.lathe(7730, VY, F + CT, [[0, 0], [170, 0], [196, 14], [212, 60], [215, 122], [209, 126], [203, 120], [199, 62], [182, 26], [24, 16], [0, 16]], T.cer, 48); K.cyl(7730, VY, F + CT + 16, F + CT + 20, 24, T.steel); });
  K.item('Vòi gắn tường thép mờ', () => { const w = L.W('x', 8012, -1), P = (a, p, z) => w.pt(VY + a, p, F + z); for (const a of [-95, 0, 95]) L.leg(P(a, 0, 1050), P(a, 8, 1050), 30, 30, T.steel, 24); K.tube([P(0, 0, 1050), P(0, 90, 1052), P(0, 185, 1050), P(0, 202, 1015)], 12, T.steel, { seg: 20 }); for (const a of [-95, 95]) { L.leg(P(a, 0, 1050), P(a, 46, 1050), 15, 15, T.steel); L.leg(P(a - 34, 44, 1050), P(a + 34, 44, 1050), 8, 8, L.ashEnd, 10); L.leg(P(a, 44, 1016), P(a, 44, 1084), 8, 8, L.ashEnd, 10); } });
  L.ledge(2, 'x', 8012, -1, 1238, 2610, TH, 105, { t: 22 });
  K.item('Gương bo góc 760 × 800 viền tần bì', () => { K.ext('x', rr(1620, 2380, F + 1300, F + 2100, 130), 7986, 8014, L.ash); const m = rr(1640, 2360, F + 1320, F + 2080, 112); K.ext('x', m, 7984, 7986, T.mir, [], nc); });
  });
  for (const a of [1440, 2505]) { L.bracketLamp(2, 'x', 8014, -1, a, 1780, { reach: 165, r: 78, drop: 40 }); K.rec('wc2', 'wall', { x: 7850, y: a, txt: 'đèn tay gỗ cạnh gương, cầu sữa Ø156, 5 W 3 000 K, IP44' }); }
  K.item('Đồ trên gờ, hốc kệ, khăn', () => { const z = F + TH + 22, c = F + CT; L.vase(7960, 1580, z, 'bottle', 0.7, L.blue); K.cyl(7960, 2440, z, z + 86, 30, L.white); K.cyl(7960, 2570, z, z + 60, 26, L.glazeB); L.rd(7800, 7950, 2330, 2480, c, c + 12, 5, L.ashH); for (const [y, m] of [[2370, L.white], [2440, L.blue]]) { K.cyl(7880, y, c + 12, c + 142, 29, m); K.cyl(7880, y, c + 142, c + 172, 9, T.steel); L.leg([7880, y, c + 170], [7838, y, c + 166], 6, 5, T.steel, 10); } L.vase(7860, 1430, c, 'round', 1.05, L.white); for (let i = 0; i < 3; i++) L.rd(7560, 7780, 1330 + i * 3, 1520 - i * 3, c + i * 34, c + 32 + i * 34, 14, i === 1 ? L.wool(C.blueL, 18) : L.wool(C.linen, 14)); });
  L.sprig(7860, 1430, F + CT + 160, 360, { n: 4 });
  L.group('Hốc kệ 300, thanh móc khăn', () => {
  K.item('Hốc kệ 300, viền gỗ', () => { for (const h of [760, 1120, 1480, 1830]) K.box(7574, 7866, 2606, 2685, F + h, F + h + 18, L.ashH); for (const x of [7552, 7866]) K.box(x, x + 22, 2604, 2686, F + 742, F + 2198, L.ash); K.box(7552, 7888, 2604, 2686, F + 2176, F + 2198, L.ashH); for (const [x, h, r, H, m] of [[7640, 1138, 27, 130, L.white], [7712, 1138, 27, 100, L.blue], [7800, 1138, 24, 150, L.white], [7660, 1498, 30, 90, L.butter], [7790, 1498, 27, 140, L.white]]) K.cyl(x, 2652, F + h, F + h + H, r, m); L.house(7680, 2650, F + 1848, 60, 118, 40, L.blueD); L.house(7750, 2650, F + 1848, 52, 90, 40, L.ashEnd); wick(7590, 7850, 2622, 2682, F + 778, F + 900); });
  L.group('Thanh móc khăn', () => { const w = L.W('x', 6600, 1), z = 1640, P = L.pegRail(2, 'x', 6604, 1, 1262, 1650, z, { step: 145 }); K.item('Khăn', () => { towel(w, P[2] - 30, F + z - 6, 180, 620, L.check(C.blueD, 60)); }); });
  });
  // ---- phòng xí
  L.ledge(2, 'y', 1238, 1, 5510, 6490, TH, 118, { t: 24 });
  toilet(2, 6000, 1240, 180); K.contact(2, 5890, 6110, 1290, 1820, 0.38);
  L.group('Tủ trắng, lô giấy, tranh phòng xí', () => {
  K.item('Tủ trắng che máy nước nóng 980 × 280', () => { const w = L.W('y', 1234, 1); w.box(5506, 6494, 0, 256, F + 1760, F + CH - 2, L.white); w.box(5504, 6496, 0, 284, F + 1740, F + 1760, L.ashH); for (const [a, b, k] of [[5508, 5998, 5950], [6002, 6492, 6050]]) { w.round(a, b, 256, 276, F + 1764, F + CH - 6, 4, L.white); hole(w, k, F + 1850, 276); for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) w.disc(a + 125 + i * 40, F + CH - 90 - j * 40, 8, 276, 277, T.dark, 12); } });
  { const w = L.W('x', 5508, 1); paperRoll(w, 1840, F); } spray(L.W('y', 1238, 1), 6320, F, 680);
  L.print(2, 'x', 5504, 1, 1500, 1860, 1400, 1900, 'fish', { frame: L.ash });
  K.item('Đồ trên gờ phòng xí', () => { const z = F + TH + 24; K.lathe(6330, 1300, z, [[0, 0], [38, 0], [46, 78], [41, 78], [38, 60], [0, 60]], L.white, 24); L.house(5640, 1300, z, 62, 120, 44, L.blue); L.house(5708, 1296, z, 50, 84, 40, L.white); L.candle(5800, 1300, z, 90); });
  });
  fit(K.plant(6330, 1300, F + TH + 88, { h: 200, r: 130, kind: 'fine', n: 46 }), 5512, 6490, 1244, 1620);
  K.item('Ga thoát sàn', () => { K.box(5550, 5650, 2550, 2650, F + 3, F + 5, T.steel, nc); for (let i = 0; i < 5; i++) K.box(5562, 5638, 2564 + i * 16, 2570 + i * 16, F + 5, F + 5.6, T.dark, nc); K.box(6560, 7560, 3828, 3892, F + 3, F + 6, T.steel, nc); for (const y of [3838, 3878]) K.box(6568, 7552, y, y + 4, F + 6, F + 6.8, T.dark, nc); });

  // ---- phòng tắm
  shower(L.W('y', 3912, -1), 7000, F);
  L.group('Bệ ngồi nan gỗ, kệ, khoang máy nước nóng', () => {
  K.item('Bệ ngồi nan gỗ 390 × 568', () => { K.box(7626, 8012, 2803, 3367, F, F + 408, WY, nc); K.box(7614, 8012, 2803, 3367, F + 408, F + 424, MAT.stone); for (let i = 0; i < 6; i++) L.rd(7610 + i * 66, 7610 + i * 66 + 56, 2806, 3364, F + 432, F + 456, 5, L.ashEnd); for (const y of [2880, 3280]) K.box(7620, 8000, y, y + 30, F + 424, F + 432, L.ashEnd, nc); });
  K.item('Hai kệ trắng, khăn, chai', () => { for (const h of [1350, 1700]) L.rd(7812, 8012, 2803, 3365, F + h, F + h + 24, 6, MAT.stone); for (const [y, h0, h, q, m] of [[2880, 1374, 170, 32, L.blue], [2960, 1374, 140, 32, L.white], [3040, 1374, 170, 30, L.white]]) { K.cyl(7920, y, F + h0, F + h0 + h, q, m); K.cyl(7920, y, F + h0 + h, F + h0 + h + 22, 11, L.ashEnd); } L.rd(7840, 7990, 3170, 3330, F + 1374, F + 1450, 30, L.straw); for (let i = 0; i < 3; i++) L.rd(7830, 7996, 2840 + i * 3, 3070 - i * 3, F + 1724 + i * 42, F + 1764 + i * 42, 17, i === 1 ? L.wool(C.blue, 18) : L.wool(C.linen, 14)); L.house(7920, 3240, F + 1724, 70, 130, 44, L.butter); });
  K.item('Cánh khoang máy nước nóng', () => { const w = L.W('x', 7620, -1); for (const [a, b] of [[2803, 3081], [3085, 3363]]) { w.round(a, b, 0, 18, F + 2258, F + LC - 6, 4, L.white); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) w.disc(a + 80 + i * 40, F + 2370 + j * 40, 8, 18, 19, T.dark, 12); } });
  K.item('Nắp thăm hộp gen', () => { for (const [y0, y1, a, b] of [[3540, 3780, 500, 503], [3540, 3780, 997, 1000], [3540, 3543, 500, 1000], [3777, 3780, 500, 1000]]) K.box(7609, 7612, y0, y1, F + a, F + b, T.steel, nc); });
  K.item('Gờ ngăn vườn 80', () => K.box(6300, 6360, 2799, 3912, F, F + 80, MAT.stone));
  });
  K.on('tran', () => K.item('Miệng hút gió', () => { for (const [x, y, h] of [[5800, 2400, CH], [7440, 2950, LC]]) { L.rd(x - 110, x + 110, y - 110, y + 110, F + h - 10, F + h, 4, L.white); for (let i = 0; i < 6; i++) K.box(x - 90, x + 90, y - 84 + i * 30, y - 72 + i * 30, F + h - 11, F + h - 10, T.dark, nc); } }));

  // ---- vườn giếng trời: sỏi trắng, đá tròn, chậu trắng
  const BED = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#9ba3a5'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1600; i++) { const l = K.R(185, 245); g.fillStyle = `rgb(${l},${l},${l * 0.98})`; g.beginPath(); g.ellipse(K.R(0, 512), K.R(0, 512), K.R(6, 13), K.R(4, 9), K.R(0, 3), 0, 7); g.fill(); g.strokeStyle = 'rgba(70,80,85,.35)'; g.stroke(); } return K.std({ map: K.tx(c, 700), roughness: 0.9 }); })();
  K.on('san', () => K.item('Sỏi trắng', () => { K.box(5504, 6300, 2799, 3820, F, F + 45, BED, nc); K.box(5604, 6300, 3820, 3916, F, F + 45, BED, nc); for (const [x, y, r] of [[6130, 2960, 130], [6090, 3300, 115]]) K.cyl(x, y, F + 40, F + 62, r, MAT.stone, { seg: 32 }); }));
  K.item('Chậu trong vườn', () => { const pot = (x, y, q, h, m) => { K.lathe(x, y, F + 45, [[0, 0], [q * 0.8, 0], [q * 0.86, 8], [q, h], [q * 0.9, h], [q * 0.86, h - 28], [0, h - 28]], m, 36); K.cyl(x, y, F + 45 + h - 34, F + 45 + h - 26, q * 0.86, L.soil, nc); }; pot(5800, 3500, 195, 400, L.white); pot(5740, 3010, 140, 300, L.blue); pot(6140, 3660, 110, 210, L.white); });
  { const LF = K.M.leaf.clone(), B = [5512, 6296, 2805, 3812], pl = (x, y, z, o) => { const m = fit(K.plant(x, y, z, o), ...B); m.material = LF; }; LF.emissive = new THREE.Color('#4a6a40'); LF.emissiveIntensity = 0.22;
    pl(5800, 3500, F + 415, { h: 1750, r: 420, kind: 'fan', n: 80, hue: [0.29, 0.37], l: [0.24, 0.42] }); pl(5740, 3010, F + 315, { h: 620, r: 360, kind: 'fine', n: 90, l: [0.3, 0.48] }); pl(6140, 3660, F + 225, { h: 420, r: 250, kind: 'fine', n: 60, l: [0.28, 0.46] }); }
  L.bracketLamp(2, 'x', 5504, 1, 3080, 2150, { reach: 230, r: 100, drop: 90 }); K.rec('wc2', 'wall', { x: 5734, y: 3080, txt: 'cầu sữa trong vườn Ø200, 5 W 2 700 K, IP65, 24 V' });

  // ---- hành lang: tranh trên ván trắng
  L.group('Ba tranh in hành lang', () => { L.print(2, 'y', 104, 1, 6640, 6980, 1330, 1800, 'boat'); L.print(2, 'y', 104, 1, 7040, 7380, 1330, 1800, 'houses', { frame: L.blueD }); L.print(2, 'y', 104, 1, 7440, 7780, 1330, 1800, 'circles'); });

  // ---- đèn
  const DL = [['wc2', 6000, 2050, CH, 'ip'], ['wc2', 6980, 1950, LC, 'ip'], ['wc2', 6970, 3180, LC, 'ip'], ['hl2', 6810, 480, CH, 'dl'], ['hl2', 7610, 480, CH, 'dl']]; L.downs(DL.map(([, x, y, h]) => [x, y, F + h])); for (const [r, x, y, , t] of DL) K.rec(r, t, { x, y });
  K.on('den', () => K.box(5520, 6480, 1470, 1482, F + 1732, F + 1740, M.led, nc)); K.rec('wc2', 'strip', { x: 6000, y: 1480, txt: 'dưới tủ xí 0,95 m, đèn đêm cảm biến 2 700 K' });
  K.E.foot(2, 'y', 114, 1, 7680, F + 300); K.rec('hl2', 'strip', { x: 7680, y: 100, txt: 'đèn chân tường 1 W, cảm biến' });
  K.E.el('hl2', 2, 'y', 114, 1, 7560, 350, 'so'); K.E.el('wc2', 2, 'x', 8020, -1, 3050, 2450, 'hv'); K.E.el('wc2', 2, 'y', 2614, -1, 7495, 1330, 'sw', 2);
  const gl = (...a) => { a[7] = { st: 2, ...a[7] }; return K.glow(...a); };
  for (const a of [1440, 2505]) gl('x', 8014, -1, a - 330, a + 330, 1330, 2130, { type: 'pool', k: 0.4 }); gl('y', 1242, 1, 5510, 6490, 1280, 1740, { k: 0.3 }); gl('y', 104, 1, 6500, 7120, 1150, CH, { type: 'cone', k: 0.2 }); gl('y', 104, 1, 7300, 7815, 1150, CH, { type: 'cone', k: 0.2 }); gl('y', 3910, -1, 6450, 7500, 900, CH, { type: 'cone', k: 0.16 }); gl('x', 5506, 1, 2820, 3480, 1500, 2300, { type: 'pool', k: 0.35 });
  K.light(7500, 1950, F + 2050, { i: 0.95, d: 3.3, color: '#ffe8cf' }); K.light(6950, 3250, F + 2300, { i: 0.85, d: 2.8, color: '#ffe8cf' }); K.light(5960, 2700, F + 2350, { i: 0.95, d: 3.2, color: '#ffe8cf' }); K.light(7150, 650, F + 2300, { i: 0.75, d: 3 });

  K.view(2, 'Lavabo từ hành lang', 6930, 960, [7430, 2200, 1200]);
  K.view(2, 'Phòng tắm và vườn', 7480, 2900, [6560, 3700, 1230]);
  K.view(2, 'Phòng xí', 6200, 2620, [5975, 1300, 900]);
  K.spec({ title: 'Hồ sơ · Khối WC và hành lang tầng 2', style: 'Phòng tắm nhà biển: gạch trắng ron xanh, sàn ca rô xanh trắng, một bức tường tam giác thưa dần lên cao.',
    palette: [['Trắng mềm', C.wall, 'Tường trên gạch, hành lang'], ['Trắng men', '#f3f4f1', 'Gạch 100 × 100 các mặt tường'], ['Xanh bụi nhạt', C.blueL, 'Ô ca rô sàn, tam giác'], ['Xanh bụi', C.blue, 'Hàng gạch viền, cánh cửa WC, khăn'], ['Tần bì sáng', C.ash, 'Tủ, khung cửa, gương, gờ kệ'], ['Trắng sơn bệt', C.white, 'Khung kính, tủ máy nước nóng, ván hành lang'], ['Vàng bơ', C.butter, 'Vài viên tam giác, một nhà gỗ nhỏ']],
    rows: [
      ['Sàn', 'Khu ướt: gạch 100 × 100 mờ, ca rô trắng và xanh bụi, ron 3 xám xanh, gốc chia x 6 600, y 1 230 (yêu cầu R10, ô tắm R11). Hành lang: gạch vân gỗ 200 × 1 200. Nẹp gỗ 10 tại y 1 130.'],
      ['Gạch tường', 'Gạch trắng 100 × 100 xếp thẳng, ron xanh nhạt, cao 1 200, thêm hàng viền xanh bụi 50. Phía trên sơn trắng chống ẩm. Khu tắm ốp tới 2 250.'],
      ['Tường sen', 'Trục B, x 6 300 → 7 620: gạch 120 × 120 hai nửa tam giác, 11 viên ngang × 24 viên cao, dày màu ở chân, thưa dần lên trần. Thợ lát theo bản đánh số từng viên.'],
      ['Phòng xí 1 000 × 1 465', 'Bồn cầu <b>một khối đặt sàn</b> ≈ 390 × 700 × 745, nắp gỗ, tâm x 6 000, két tựa tường y 1 230, thoát sàn. Trước bồn còn ≈ 755. Gờ gỗ +1 250. Tủ trắng 980 × 280 từ +1 740 che máy nước nóng NL1, có lỗ thoáng.'],
      ['Lavabo', 'Tủ chân tiện 1 372 × 588, mặt trắng đặc +780, hở sàn 300 dễ lau: 2 ngăn kéo, 1 cánh che ống, 1 ngăn hở. Chậu tròn Ø430, miệng ≈ +905, tâm y 2 000. Vòi gắn tường +1 050. Gương bo góc 760 × 800, tâm +1 700. Lối đi trước tủ ≈ 820.'],
      ['Hốc kệ, khăn', 'Hốc 300 × 1 420 trong má dày thêm 75, viền gỗ, 3 đợt. Thanh móc gỗ 388 ở +1 640 cho khăn tay.'],
      ['Phòng tắm và vườn', 'Một phòng 2 520 × 1 125. Sen cây nhiệt độ lắp nổi, thép mờ, tim x 7 000, đỉnh 2 130, bát Ø240. Cửa và vách lửng 520 kính 8 ly cường lực, khung nhôm sơn trắng chia ô. Lối vào vườn ≈ 590.'],
      ['Bệ ngồi, kệ', 'Bệ gạch +424, nan gỗ biến tính nhiệt tháo được để vệ sinh, mặt +456; 2 kệ trắng sâu 200 tại +1 350 và +1 700. Khoang máy nước nóng NL2 từ +2 250. Nắp thăm hộp gen 240 × 500.'],
      ['Vườn giếng trời', 'x 5 500 → 6 300: sỏi trắng dày ≈ 45 trên vải địa, 2 đá bước tròn, 3 chậu. Đáy dốc 2 % về ga riêng Ø90 có rọ lá; gờ 80 giữ sỏi, có lỗ tràn. Tường sơn ngoài trời trắng.'],
      ['Chống thấm', 'Liền cả phòng tắm và vườn, vén tường ≥ 2 200, ngâm thử 48 giờ. Khu tắm dốc 1,5 % về ga dài 1 000 dọc trục B. Ngưỡng cửa 20.'],
      ['Cửa', 'Cửa WC 700 sơn xanh bụi hai ô lõm, khuôn và nẹp tần bì, tay gạt gỗ; bản lề y 2 596, mở vào phòng xí. Ô kính thoáng 600 × 800, bậu +1 380.'],
      ['Hành lang', 'Ván soi rãnh trắng cao 1 130 trên trục A, gờ gỗ sâu 50, ba tranh in 340 × 470. Bề rộng còn ≥ 900 tại cột.'],
      ['Đèn, chi phí', '2 đèn tay gỗ cầu sữa 5 W cạnh gương; 1 cầu sữa trong vườn; 5 downlight 7 W 3 000 K; đèn đêm cảm biến. CRI ≥ 90. Kẻ lại ron 3–5 năm, dầu gỗ mỗi năm. Mức chi phí ước tính: trung bình.'] ],
    note: '<b>An toàn điện:</b> RCBO 30 mA riêng cho WC và từng máy nước nóng, nối đẳng thế. Thiết bị trong phòng tắm tới cao 2 250 ≥ IPX5; đèn vườn 24 V IP65; lavabo và phòng xí ≥ IP44. <b>Xác nhận trước khi làm:</b> tâm thoát bồn cầu theo mã mua, vị trí ga vườn so với dầm, kích thước máy nước nóng so với khoang chứa. Cửa sổ tầng 3 nhìn xuống giếng dùng kính mờ.',
    replaces: ['Tầng 2 · phòng ngủ, WC'] });
},

// ============================================================ 07 · PHÒNG NGỦ 2: người trẻ
'07': () => {
  cur = G[2]; LAYER = 'tang2';
  const st = 2, F = K.F(2), CL = K.CL(2), M = K.M, H = CL - F, HB = 1150, FX = 11082, FY = 3804;
  K.wipe(2, 11070, 13818, 100, 3920, ['tang2']); K.wipe(2, 11070, 11990, 200, 300, ['cua']); K.relight('pn2', 2, 11070, 13818, 100, 3920);
  K.wipe(2, 12650, 13060, 3880, 3920, ['dien']); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'pn2' && LREC[i].f === 'y' && LREC[i].a === 12750 && LREC[i].t === 'sw2') LREC.splice(i, 1); RC.pn2.sw -= 2; RC.pn2.so -= 2;
  K.E.el('pn2', 2, 'y', FY, -1, 12690, 760, 'sw2', 2); K.E.el('pn2', 2, 'y', FY, -1, 12880, 760, 'so', 2, 146);
  const oldSw = LREC.find(o => o.r === 'pn2' && o.f === 'x' && o.a === 3300); if (oldSw) mv('pn2', 2, [11060, 11090, 3200, 3400], 850, oldSw.t, oldSw.n, ['x', FX, 1, 3300, 850, oldSw.t, oldSw.n]);

  // ---- vỏ phòng
  K.floor(2, 11070, 13818, 100, 3920, M.floorOak); K.floor(2, 10992, 11070, 226, 1125, M.floorOak, 3.4);
  const s = (...a) => K.skin(2, ...a);
  L.walls(() => { s('y', 100, 1, 11270, 13720, 0, H, M.p1); s('y', 200, 1, 11070, 11274, 0, H, M.p1); s('y', 200, 1, 13716, 13818, 0, H, M.p1); }, true);
  L.walls(() => { s('x', 11270, 1, 100, 200, 0, H, M.p1); s('x', 13720, -1, 100, 200, 0, H, M.p1); s('x', 11070, 1, 200, 3820, 0, H, M.p1, [[226, 1125, 0, 2180]]); s('y', 3820, -1, 11070, 11270, 0, H, M.p1); s('x', 11270, 1, 3820, 3920, HB, H, M.p1); s('y', 3920, -1, 11270, 13220, HB, H, M.p1); s('x', 13818, -1, 200, 1925, 0, H, M.p1, [[600, 1800, 880, 2180]]);
    K.box(11270, 13170, 3816, 3916, F, F + HB, M.p1, nc);
    // nửa vòng tròn sơn xanh mọc lên từ gờ gỗ
    K.ext('y', Array.from({ length: 49 }, (_, i) => { const t = i / 48 * Math.PI; return [11816 + 536 * Math.cos(t), F + HB + 20 + 536 * Math.sin(t)]; }), 3913, 3915.4, L.paint(C.blue), [], nc); });
  K.item('Ốp ván bạch dương quanh giường, cao 1 150', () => { const gap = 4, P = [[1186, 2056], [2060, 2930], [2934, FY]]; for (const [a, b] of P) K.box(11072, FX, a, b, F + 60, F + HB, M.oak); for (const [a, b] of [[FX, 11780], [11784, 12470], [12474, 13166]]) K.box(a, b, FY, 3816, F + 60, F + HB, M.oak); K.box(11072, 11080, 1186, FY, F + 3, F + 60, L.white, nc); K.box(11080, 13166, FY + 4, 3816, F + 3, F + 60, L.white, nc);
    L.rd(11072, 11110, 1180, 3780, F + HB, F + HB + 24, 6, L.ashH); L.rd(11072, 13170, 3776, 3916, F + HB, F + HB + 24, 6, L.ashH); });
  L.skirting(2, [['y', 104, 1, 11274, 13716], ['x', 11274, 1, 104, 214], ['y', 204, 1, 11130, 11288], ['x', 13814, -1, 204, 1925]]);
  bedDoor(2); winCasing(2, 880, 2180);

  // ---- giường hộp chân thấp, 2 ngăn kéo; tựa đầu là hai nệm treo thanh gỗ
  const bx0 = 11098, bx1 = 12546, by0 = 1724;
  K.contact(2, 11130, 12520, 1760, 3780, 0.45);
  K.item('Giường hộp 1 450 × 2 070, ngăn kéo', () => { for (const x of [bx0 + 80, bx1 - 80]) for (const y of [by0 + 80, 2760, 3700]) L.turned([x, y, F + 3], [x, y, F + 130], 28); L.rd(bx0, bx1, by0, 3796, F + 130, F + 156, 8, L.ashH); K.box(bx0 + 10, bx1 - 26, by0 + 20, 3790, F + 156, F + 340, L.ash); L.rd(bx0, bx1, by0, by0 + 26, F + 130, F + 372, 8, L.ashH); L.rd(bx1 - 26, bx1, by0 + 20, 3796, F + 340, F + 372, 8, L.ashH);
    const w = L.W('x', bx1 - 26, 1); for (const [a, b] of [[1756, 2752], [2758, 3786]]) { w.round(a, b, 0, 22, F + 160, F + 336, 4, L.white); hole(w, (a + b) / 2, F + 262, 22, 26); }
    L.rd(11124, 12516, 1758, 3700, F + 330, F + 530, 44, L.wool(C.linen, 14)); });
  K.item('Hai nệm tựa treo thanh gỗ', () => { const w = L.W('y', FY, -1), z = F + 1050; L.leg([11150, 3752, z], [12494, 3752, z], 15, 15, L.ash, 16); for (const x of [11150, 12494]) L.ball(x, 3752, z, 22, L.ash); for (const x of [11200, 11822, 12444]) L.leg([x, FY, z], [x, 3752, z], 11, 11, L.ash); const hx = L.wool(C.blueD, 20); for (const x of [11490, 12154]) { L.rd(x - 300, x + 300, 3712, 3796, F + 560, F + 985, 40, hx); L.pipe(x - 292, x + 292, 3718, 3720, F + 770, hx, 1); for (const d of [-190, 190]) { K.box(x + d - 20, x + d + 20, 3706, 3711, F + 900, z + 8, L.ashEnd); K.box(x + d - 20, x + d + 20, 3706, 3778, z + 8, z + 18, L.ashEnd); } for (const d of [-150, 0, 150]) L.ball(x + d, 3712, F + 775, 10, hx, [1, 0.6, 1]); } });
  K.item('Chăn sọc, khăn len', () => { L.cover(11136, 12504, 1764, 3060, F + 556, 190, L.stripe(C.blue, 150, '#f3f1ec', 0.1), { amp: 11, side: 26 }); L.cover(11136, 12504, 2880, 3130, F + 566, 175, L.dbl(L.wool('#e6e5e0', 14)), { foot: false, ny: 8, side: 33, amp: 9 }); L.cover(11136, 12504, 1960, 2330, F + 568, 235, L.dbl(L.wool(C.blueL, 30)), { foot: false, ny: 10, side: 29, amp: 9 }); });
  K.item('Gối', () => { const wh = L.dbl(L.wool(C.linen, 14)); L.pillow(11480, 3560, F + 650, 660, 450, 170, 0.75, wh, 0.05); L.pillow(12160, 3560, F + 650, 660, 450, 170, 0.75, L.dbl(L.wool(C.blueL, 16)), -0.05); L.pillow(11640, 3390, F + 625, 430, 420, 130, 0.85, L.check(C.blueD, 80), 0.12); L.pillow(12010, 3340, F + 600, 480, 290, 125, 0.75, L.dbl(L.wool(C.butter)), -0.08); });
  K.on('den', () => L.group('Hai đèn đọc xanh', () => { for (const [a, d] of [[11410, 1], [12230, -1]]) L.readLamp(2, 'y', 3915, -1, a, 1420, { side: d, mat: L.white }); })); for (const a of [11410, 12230]) K.rec('pn2', 'read', { f: 'y', c: 3916, a, h: 1420 });

  // ---- hai hộp khối làm tủ đầu giường
  K.contact(2, 12620, 13060, 3440, 3790, 0.32);
  K.item('Hai hộp gỗ đầu giường 460 × 370 × 560', () => { const x0 = 12612, x1 = 13072, y0 = 3430, y1 = 3800, z = F + 100, w = L.W('y', y0, -1); for (const x of [x0 + 50, x1 - 50]) for (const y of [y0 + 50, y1 - 50]) L.turned([x, y, F + 3], [x, y, z], 18); for (const [a, b, body] of [[z, z + 228, T.blueLt], [z + 232, z + 460, L.ash]]) { K.box(x0, x1, y0, y1, a, a + 18, body); K.box(x0, x1, y0, y1, b - 18, b, body); K.box(x0, x0 + 18, y0, y1, a + 18, b - 18, body); K.box(x1 - 18, x1, y0, y1, a + 18, b - 18, body); K.box(x0 + 18, x1 - 18, y1 - 12, y1, a + 18, b - 18, body); }
    w.round(x0 + 21, x1 - 21, -20, -2, z + 253, z + 439, 3, L.white); hole(w, (x0 + x1) / 2, z + 380, -2); L.books(12650, 3480, z + 18, [[230, 165, 24, L.white], [215, 155, 20, L.butter], [205, 150, 22, L.blueD]]); });
  K.item('Đồ đầu giường', () => { const z = F + 560; K.lathe(12990, 3530, z, [[0, 0], [30, 0], [38, 10], [40, 80], [36, 80], [33, 10], [0, 8]], L.blue, 24); L.rd(12650, 12860, 3490, 3650, z, z + 22, 3, L.white); L.rd(12664, 12850, 3500, 3640, z + 22, z + 40, 3, L.blue); });
  L.group('Tranh, đồ trên gờ', () => { L.print(2, 'y', 3914, -1, 12500, 12840, 1174, 1640, 'grid', { lean: 0.1 }); K.item('Bình', () => { L.vase(12950, 3850, F + 1174, 'jug', 0.9, L.white); L.house(13060, 3850, F + 1174, 60, 120, 44, L.butter); }); }); L.sprig(12950, 3850, F + 1174 + 160, 330, { n: 3 });

  // ---- tủ áo cánh lùa phối mảng
  K.contact(2, 13200, 13800, 1935, 3900, 0.4, 6);
  K.item('Tủ áo cánh lùa phối mảng 1 995 × 600', () => { const top = CL - 3; K.box(13222, 13814, 1947, 3816, F, top, L.white); K.box(13222, 13716, 3816, 3916, F, top, L.white); K.box(13174, 13814, 1925, 1947, F + 3, top, L.ash); K.box(13172, 13222, 3896, 3917, F + HB + 24, top, L.white); K.box(13174, 13222, 1947, 3916, top - 40, top, L.white); K.box(13180, 13222, 1947, 3800, F + 3, F + 20, T.dark, nc);
    const door = (x, a, b, parts, ha) => { let z = F + 24; for (const [h, m] of parts) { const z1 = h ? F + h : top - 44; K.box(x, x + 20, a + 14, b - 14, z, z1 - 3, m); z = z1; } K.box(x - 1, x + 21, a, a + 14, F + 22, top - 42, L.ash); K.box(x - 1, x + 21, b - 14, b, F + 22, top - 42, L.ash); hole(L.W('x', x, -1), ha, F + 1050, 0, 30); };
    door(13176, 1949, 2950, [[880, L.blue], [1960, L.white], [0, L.ash]], 2010); door(13200, 2890, 3800, [[1500, L.white], [2240, T.blueLt], [0, L.white]], 3738); });

  // ---- bàn học: mặt gỗ trên hai mễ, hộc kéo lăn, bảng đục lỗ
  const Z = F + 750; K.contact(2, 13380, 13780, 230, 1880, 0.3);
  K.item('Bàn học mặt 1 700 × 500 trên hai mễ', () => { K.ext('z', [[13318, 124], [13332, 110], [13714, 110], [13714, 210], [13812, 210], [13812, 1905], [13332, 1905], [13318, 1891]], Z - 28, Z, L.ashH);
    for (const yc of [360, 1360]) { L.rd(13345, 13785, yc - 28, yc + 28, Z - 78, Z - 28, 8, L.ashH); for (const x of [13385, 13745]) for (const q of [-1, 1]) L.leg([x, yc + q * 165, F + 3], [x, yc + q * 14, Z - 74], 17, 15, L.ash); L.leg([13385, yc - 110, F + 270], [13745, yc - 110, F + 270], 10, 10, L.ash); L.leg([13385, yc + 110, F + 270], [13745, yc + 110, F + 270], 10, 10, L.ash); for (const x of [13385, 13745]) L.leg([x, yc - 110, F + 270], [x, yc + 110, F + 270], 10, 10, L.ash); } });
  K.item('Hộc kéo có bánh 370 × 420 × 600', () => { const x0 = 13360, x1 = 13780, y0 = 1520, y1 = 1890, w = L.W('x', x0 + 20, -1); K.box(x0 + 20, x1, y0, y1, F + 60, F + 620, L.white); L.rd(x0, x1, y0 - 2, y1 + 2, F + 620, F + 640, 5, L.ashH); [[62, 246], [250, 434], [438, 616]].forEach(([a, b], i) => { w.round(y0 + 3, y1 - 3, 0, 18, F + a, F + b, 4, i === 1 ? L.blue : L.white); hole(w, (y0 + y1) / 2, F + b - 58, 18, 20); }); for (const x of [x0 + 60, x1 - 40]) for (const y of [y0 + 40, y1 - 40]) { L.leg([x, y - 10, F + 28], [x, y + 10, F + 28], 25, 25, T.dark, 18); } });
  L.group('Bảng đục lỗ trên bàn', () => { L.pegBoard(2, 'y', 104, 1, 12930, 13680, 1000, 1900, { shelves: [[12960, 13400, 1290, 130], [13260, 13650, 1580, 130]], pegs: [[13500, 1430], [13580, 1430], [13000, 1780], [13120, 1780]] });
    K.item('Đồ trên bảng', () => { const a = F + 1308, b = F + 1598; L.booksUp(12985, 140, 252, a, 9); L.house(13290, 195, a, 60, 110, 44, L.butter); L.vase(13340, 195, a, 'tall', 0.55, L.blue); L.booksUp(13440, 140, 252, b, 7); K.lathe(13320, 195, b, [[0, 0], [38, 0], [46, 74], [41, 74], [38, 56], [0, 56]], L.white, 22);
      K.tube(Array.from({ length: 11 }, (_, i) => { const t = i / 10 * Math.PI; return [13540 + 72 * Math.cos(t), 188, F + 1350 + 88 * Math.sin(t)]; }), 7, L.coal, { seg: 20 }); for (const d of [-72, 72]) L.leg([13540 + d - 14, 188, F + 1335], [13540 + d + 14, 188, F + 1335], 36, 36, L.blueD, 22);
      K.box(12980, 13130, 134, 137, F + 1560, F + 1756, L.white, nc); K.box(12994, 13116, 137, 138, F + 1600, F + 1740, T.blueLt, nc); }); });
  K.plant(13320, 195, F + 1656, { h: 170, r: 110, kind: 'fine', n: 40 });
  K.item('Đồ trên bàn học', () => { L.rd(13430, 13660, 760, 1085, Z, Z + 14, 6, T.steel); const m = L.rd(13655, 13664, 760, 1085, Z + 12, Z + 232, 4, T.steel); m.rotation.z = -0.2; K.box(13470, 13570, 785, 1060, Z + 14, Z + 15, T.dark, nc); L.books(13440, 1180, Z, [[230, 165, 20, L.blueD], [215, 155, 16, L.white]]); K.lathe(13740, 560, Z, [[0, 0], [38, 0], [40, 100], [36, 100], [34, 10], [0, 8]], L.white, 24); for (const [a, b, q] of [[8, 10, L.butter], [-10, 4, L.ashEnd], [4, -12, L.blueD]]) L.leg([13740 + a, 560 + b, Z + 12], [13740 + a * 2.2, 560 + b * 2.2, Z + 170], 3.5, 3.5, q, 6); });
  armLamp(13690, 1600, Z, 35, L.butter); K.rec('pn2', 'table', { x: 13620, y: 1420, txt: 'đèn tay đòn vàng bơ 7 W 4 000 K' });
  // ghế vỏ cong xoay
  K.contact(2, 12860, 13280, 830, 1250, 0.32);
  K.item('Ghế xoay vỏ cong xanh bụi', () => L.at(13060, 1040, F + 3, 262, () => { swivel(L.white, 400); K.cyl(0, 0, 396, 428, 90, L.white); const q = new THREE.CatmullRomCurve3([[-236, 425], [-200, 455], [-60, 450], [90, 446], [185, 482], [226, 600], [252, 730], [262, 845]].map(([a, b]) => new THREE.Vector3(a, b, 0)));
    const f = (u, v, o = 0) => { const p = q.getPoint(v), a = u * 2 - 1, t = Math.max(0, (v - 0.5) / 0.5), e = v > 0.86 ? Math.sqrt(Math.max(0, 1 - ((v - 0.86) / 0.17) ** 2)) : v < 0.1 ? Math.sqrt(1 - ((0.1 - v) / 0.17) ** 2) : 1, w = (232 - 22 * t) * e; return [a * w, p.x - a * a * 58 * t, p.y + a * a * 34 * (1 - t) + o, a * 225, v * 800]; }; const m = L.dbl(L.blue); L.grid(16, 28, (u, v) => f(u, v), m); const E = []; for (let i = 0; i <= 14; i++) E.push(f(1, i / 14).slice(0, 3)); for (let i = 14; i >= 0; i--) E.push(f(0, i / 14).slice(0, 3)); K.tube(E, 6, L.blue, { seg: 90, closed: true }); L.rd(-180, 180, -200, 120, 456, 482, 12, L.wool('#e6e5e0', 14)); }));

  // ---- đàn guitar, giỏ, thảm tròn, rèm
  K.item('Đàn guitar treo tường', () => { const x = 12480, z = F + 820, pr = [[0, 90], [40, 165], [120, 188], [200, 172], [290, 122], [370, 128], [440, 138], [490, 92], [500, 30]], cv = new THREE.CatmullRomCurve3(pr.map(([h, w]) => new THREE.Vector3(w, h, 0))), R = cv.getPoints(30).map(p => [x + p.x, z + p.y]), Lf = cv.getPoints(30).reverse().map(p => [x - p.x, z + p.y]), sp = K.std({ color: '#dcb67c', roughness: 0.45 }); K.ext('y', [...R, ...Lf], 118, 200, L.ashEnd); K.ext('y', [...R, ...Lf], 200, 203, sp, [], nc); const w = L.W('y', 203, 1); w.disc(x, z + 330, 50, 0, 1, T.dark, 28); w.box(x - 62, x + 62, 0, 8, z + 130, z + 150, L.blueD); w.box(x - 27, x + 27, -18, 6, z + 385, z + 860, L.blueD); w.round(x - 38, x + 38, -22, -2, z + 860, z + 1010, 6, L.ashEnd); for (const q of [-1, 1]) for (const h of [890, 930, 970]) L.leg([x + q * 38, 190, z + h], [x + q * 56, 190, z + h], 6, 7, T.steel, 8); for (let i = 0; i < 6; i++) { const u = x - 15 + i * 6; w.box(u - 0.5, u + 0.5, 6, 8, z + 140, z + 860, T.steel, nc); } w.round(x - 46, x + 46, -99, -10, z + 830, z + 856, 8, L.ash); });
  L.basket(12180, 330, 2, { r: 165, h: 300, fill: L.wool(C.wool, 24) });
  { const c = K.cvs(512), g = c.getContext('2d'), Q = ['#eceae4', C.blueL, '#eceae4', C.blue, '#eceae4', '#d8d8d5', '#eceae4', C.blueL, C.butter, '#eceae4', C.blueD]; for (let i = 0; i < 22; i++) { g.fillStyle = Q[Math.floor(i / 2) % 11]; g.beginPath(); g.arc(256, 256, 256 - i * 11.6, 0, 7); g.fill(); } for (let i = 0; i < 44; i++) { g.strokeStyle = `rgba(60,66,70,${i % 2 ? 0.16 : 0.05})`; g.lineWidth = 2; g.beginPath(); g.arc(256, 256, 256 - i * 5.8, 0, 7); g.stroke(); } K.speck(g, 512, 512, 9000, 0.1); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    K.on('san', () => K.item('Thảm tết tròn Ø940', () => { K.cyl(12330, 1150, F + 3, F + 11, 470, L.wool('#dcd9d1', 14), { seg: 48, cast: false }); const m = add(new THREE.CircleGeometry(470 * S, 56), K.std({ map: t, roughness: 1 }), nc); m.rotation.x = -Math.PI / 2; m.position.copy(V3([12330, 1150, F + 11.6])); })); }
  K.item('Rèm roman ô vuông, lót cản sáng', () => { const y0 = 556, y1 = 1844, zt = F + 2420; L.rd(13762, 13804, y0 - 10, y1 + 10, zt, zt + 40, 6, L.ashH); const m = L.check(C.blue, 105); L.grid(24, 26, (u, v) => { const z = zt - v * 560, k = Math.max(0, v - 0.45) / 0.55, x = 13786 - Math.abs(Math.sin(k * Math.PI * 3)) * 30; return [x, y0 + (y1 - y0) * u, z, (y1 - y0) * u, v * 800]; }, m); L.rd(13766, 13786, y0, y1, zt - 574, zt - 552, 5, L.ashH); });
  acUnit(2, 12890, 13680, 2250);

  // ---- đèn
  L.coneLamp(12330, 1150, F + 2110, { st: 2, r: 215, h: 215, mat: L.blueD }); K.rec('pn2', 'pendant', { x: 12330, y: 1150, txt: 'đèn thả chụp côn Ø430, đáy +2 110, 12 W 2 700 K' });
  const DL = [[11650, 700, CL], [12870, 2700, CL], [13480, 950, CL]]; L.downs(DL); for (const [x, y] of DL) K.rec('pn2', 'dl', { x, y });
  K.glow('z', F + 13, 1, 11850, 12810, 670, 1630, { type: 'pool', k: 0.25, st }); K.glow('z', Z + 3, 1, 13330, 13800, 1160, 1690, { type: 'pool', k: 0.35, st, color: '#ffeed2' }); for (const a of [11445, 12196]) K.glow('y', 3912, -1, a - 300, a + 300, HB + 24, 1390, { type: 'cone', k: 0.25, st });
  K.glow('y', 104, 1, 12100, 12900, 800, 2300, { type: 'cone', k: 0.16, st });
  K.light(12330, 1250, F + 2000, { i: 1.35, d: 5.2, color: '#ffe6c8' }); K.light(12500, 2600, CL - 350, { i: 0.7, d: 3.6, color: '#ffe6c8' }); K.light(13540, 1400, F + 1130, { i: 0.55, d: 2.4, color: '#ffeacb' }); K.light(11820, 3560, F + 1500, { i: 0.4, d: 2.8 });

  K.view(2, 'Từ cửa vào', 11420, 640, [12420, 3300, 1050]);
  K.view(2, 'Góc bàn học', 11560, 1500, [13700, 900, 1100]);
  K.view(2, 'Từ bàn về giường', 12740, 620, [11900, 3700, 950]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 2', style: 'Phòng của người trẻ: hốc giường ốp ván bạch dương, nửa vòng tròn xanh bụi, bàn mặt mễ, bảng đục lỗ và cây đàn trên tường.',
    palette: [['Trắng mềm', C.wall, 'Tường, trần'], ['Bạch dương', '#e2d0b0', 'Ván ốp quanh giường cao 1 150'], ['Tần bì sáng', C.ash, 'Giường, bàn, cửa, viền tủ'], ['Xanh bụi', C.blue, 'Nửa vòng tròn, cánh tủ, ghế'], ['Xanh bụi đậm', C.blueD, 'Nệm tựa đầu giường, đèn thả'], ['Bạch dương nhạt', C.floor, 'Sàn'], ['Vàng bơ', C.butter, 'Đèn bàn, một gối nhỏ']],
    rows: [
      ['Sàn', 'Ván bạch dương quét trắng 140 × 1 400, chạy dọc nhà. Nẹp gỗ 12 ở ngưỡng cửa.'],
      ['Tường', 'Sơn trắng mềm lau được. Nửa vòng tròn #8fa6b4 bán kính 536, chân đặt trên gờ gỗ, tâm trùng tâm giường: kẻ bằng dây và băng dính, 2 lớp.'],
      ['Ván ốp', 'Ván bạch dương ép 12 phủ dầu sáp, cao 1 150, tấm rộng ≈ 690–870, khe 4. Gờ gỗ 24 trên đỉnh tận dụng hốc cột sâu 100. Chân ván cách sàn 60, có len trắng.'],
      ['Trần, len chân', 'Trần phẳng +2 870, bỏ giật cấp và khe hắt. Len trắng 90 × 14.'],
      ['Cửa, cửa sổ', 'Cánh tần bì hai ô lõm 864 × 2 150, tay gạt gỗ. Cửa sổ 1 200 × 1 300: nẹp 40, bậu gỗ; rèm roman ô vuông 1 290 có lót cản sáng vì nắng sớm Đông Nam.'],
      ['Giường', 'Nệm 1 400 × 2 000, phủ bì 1 448 × 2 072. Hai ngăn kéo cạnh phải, lỗ tay Ø52, hở sàn 130. Tựa đầu: hai nệm 600 × 425 treo thanh gỗ bằng quai da, tháo giặt được.'],
      ['Đầu giường', 'Hai hộp gỗ chồng 460 × 370, mặt +560, 1 ngăn kéo và 1 ngăn hở. Công tắc, ổ đôi +760 ngay phía trên.'],
      ['Tủ áo', '1 990 × 640, kịch trần 2 870. Hai cánh lùa sơn phối mảng xanh, trắng, gỗ; viền tần bì 14, lỗ tay Ø60.'],
      ['Bàn, ghế', 'Mặt tần bì 1 700 × 500 × 750 trên hai mễ gỗ, bù mặt vào tường A. Hộc ba ngăn kéo có bánh 370 × 420 × 640. Ghế xoay vỏ cong, ngồi ≈ 480, bánh mềm cho sàn gỗ.'],
      ['Bảng đục lỗ, đàn', 'Tấm 750 × 900 trên tường A, 2 kệ sâu 130, 4 chốt. Đàn treo giá gỗ, tránh gió lạnh thổi thẳng từ điều hoà.'],
      ['Thảm', 'Thảm tết tròn Ø940, dày 8, lót chống trượt, nằm ngoài tầm quét của cửa.'],
      ['Đèn', 'Đèn thả chụp côn Ø430 12 W 2 700 K, đáy +2 110; 2 đèn đọc 3 W; đèn bàn 7 W 4 000 K; 3 downlight 7 W 3 000 K. CRI ≥ 90, IP20.'],
      ['Bảo trì, chi phí', 'Dầu sáp ván và mặt bàn mỗi năm, giặt vỏ nệm tựa 3 tháng/lần. Mức chi phí ước tính: trung bình; tủ áo và giường chiếm phần lớn.'] ],
    note: 'An toàn: bậu cửa sổ cao ≈ 880 và có bàn 750 ngay dưới; cần kính dán an toàn và chốt giới hạn độ mở 100 mm. Gờ trên đầu giường không để vật nặng. Thanh treo nệm tựa bắt vào ba điểm có gỗ gia cường.' });
},

// ============================================================ 09 · PHÒNG LÀM VIỆC TẦNG 3
'09': () => {
  cur = G[3]; LAYER = 'lamviec3';
  const st = 3, F = K.F(3), C3 = K.CL(3), H = C3 - F, M = K.M, X0 = 2600, X1 = 5298, XR = 6250, YR = 1120, YB = 3920;
  K.wipe(3, 2600, 5300, 100, 3920, ['lamviec3']); K.relight('lv3', 3, 2600, 5300, 100, 3920);
  { const i = LREC.findIndex(o => o.r === 'hl3' && o.t === 'dl' && o.x === 5900 && o.y === 700); if (i >= 0) { LREC.splice(i, 1); RC.hl3.den--; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } }
  // ---- vỏ
  K.floor(3, X0, X1, 100, YB, M.floorOak); K.floor(3, 2570, X0, 755, 3265, M.floorOak); K.floor(3, X1, XR, 100, YR, M.floorOak); K.floor(3, XR, 6300, 165, 1065, M.floorOak); K.on('san', () => K.box(6294, 6306, 165, 1065, F, F + 5, L.ashEnd, nc));
  const s = (...a) => K.skin(3, ...a);
  L.walls(() => { s('y', 100, 1, X0, 5300, 0, H, M.p1); s('y', 200, 1, 5296, 5504, 0, H, M.p1); s('y', 100, 1, 5500, XR, 0, H, M.p1); }, true);
  L.walls(() => { s('x', X0, 1, 100, YB, 0, H, M.p1, [[755, 3265, 0, 2430]]); s('x', X1, -1, YR - 4, YB, 0, H, M.p1); s('x', 5300, -1, 100, 204, 0, H, M.p1); s('x', 5500, 1, 100, 204, 0, H, M.p1); s('y', YR, -1, X1, XR, 0, H, M.p1); s('x', XR, -1, 100, YR, 0, H, M.p1, [[165, 1065, 0, 2180]]); });
  L.walls(() => s('y', YB, -1, X0, X1, 0, H, L.paint(C.blue)));
  L.skirting(3, [['y', 104, 1, 2604, 5296], ['x', 5296, -1, 104, 218], ['y', 204, 1, 5282, 5518], ['x', 5504, 1, 104, 218], ['y', 104, 1, 5504, 6234], ['y', 1116, -1, 5284, 6234], ['x', 2604, 1, 104, 752], ['x', 2604, 1, 3268, 3916], ['x', 5294, -1, 1102, 3916], ['y', 3916, -1, 2604, 5294]]);
  frameX(3, 6250, 6350, 165, 1065, 2180, { cas: 54 }); leaf(6226, 211, 3, 174.5, 854, 2145, L.ash, { name: 'Cánh cửa tần bì, mở vào hốc' });
  // trần ván trắng + khe rèm
  L.ceilBoards(3, 2860, 5060, 420, 3560); const CB = C3 - 14;
  K.on('tran', () => K.item('Khe rèm âm trần 150', () => { K.box(2622, 2772, 104, 3916, C3 - 2, C3 - 1, K.std({ color: '#c9cccb', roughness: 1 }), nc); for (const x of [2645, 2715]) K.box(x - 9, x + 9, 104, 3916, C3 - 7, C3 - 2, L.white, nc); }));
  K.on('cua', () => { K.item('Rèm voan trắng', () => { L.curtain('y', 112, 640, 2715, F + 12, C3 - 8, { amp: 30, wl: 72 }); L.curtain('y', 3400, 3890, 2715, F + 12, C3 - 8, { amp: 30, wl: 72 }); });
    K.item('Màn cuốn lọc nắng trắng', () => { K.box(2644, 2646, 730, 3290, F + 2080, C3 - 4, K.std({ color: '#eef0ee', roughness: 0.9, transparent: true, opacity: 0.7, side: D2 }), nc); L.rd(2634, 2656, 730, 3290, F + 2052, F + 2080, 6, L.ashH); }); });

  // ---- kệ dây thang trắng treo tường xanh
  const LX = [2990, 3740, 4490, 5240], y0 = 3712, y1 = 3910;
  K.item('Kệ dây thang trắng 3 nhịp, 2 270 × 200', () => { const m = L.white; for (const x of LX) { for (const y of [y0, y1]) L.leg([x, y, F + 1340], [x, y, F + 2420], 5, 5, m, 8); for (let h = 1340; h <= 2420; h += 90) L.leg([x, y0, F + h], [x, y1, F + h], 3.5, 3.5, m, 6); }
    for (const [i, h] of [[0, 1520], [0, 1970], [1, 1610], [1, 2060], [2, 1520], [2, 1880], [2, 2240]]) L.rd(LX[i] + 6, LX[i + 1] - 6, y0 + 2, y1 - 2, F + h, F + h + 20, 5, L.ashH); });
  K.item('Sách trên kệ', () => { L.booksUp(3030, 3744, 3894, F + 1540, 9); L.booksUp(4530, 3744, 3894, F + 1900, 13); L.booksUp(3990, 3744, 3894, F + 2080, 10); L.booksUp(4960, 3744, 3894, F + 1540, 7); L.books(3420, 3735, F + 1540, [[230, 150, 26, L.blueD], [210, 145, 20, L.white], [190, 140, 18, L.butter]]); L.books(3790, 3735, F + 2080, [[170, 150, 24, L.white], [150, 140, 18, L.blueD]]); wick(3040, 3340, 3725, 3895, F + 1990, F + 2150); wick(3390, 3690, 3725, 3895, F + 1990, F + 2150); wick(4540, 4840, 3725, 3895, F + 2260, F + 2400); });
  K.item('Đồ nhỏ trên kệ', () => { const y = 3810; L.vase(3820, y, F + 1630, 'round', 0.95, L.white); L.house(3960, y, F + 1630, 66, 130, 46, L.butter); L.house(4032, y, F + 1630, 56, 94, 42, L.white); L.house(4096, y, F + 1630, 52, 150, 42, L.blueD); K.lathe(4340, y, F + 1630, [[0, 0], [46, 0], [56, 90], [50, 90], [47, 70], [0, 70]], L.white, 24); L.vase(4600, y, F + 1540, 'jug', 1, L.white); L.bowl(4770, y, F + 1540, 74, L.butter); L.vase(5080, y, F + 2260, 'bottle', 0.8, L.white); });
  K.plant(4340, 3810, F + 1702, { kind: 'fine', h: 190, r: 145, n: 80, hue: [0.28, 0.38] }); L.sprig(4600, 3810, F + 1540 + 182, 200, { n: 3 });

  // ---- bàn, màn hình
  const DT = F + 753, DY0 = 3312; L.table(3950, 3612, 3, { w: 1400, d: 600, h: 750, t: 26, name: 'Bàn tần bì chân tiện 1 400 × 600 × 750' });
  K.item('Ngăn kéo bút, máng dây', () => { const w = L.W('y', 3384, -1); L.rd(3600, 4300, 3366, 3384, DT - 90, DT - 28, 4, L.white); L.leg([3950, 3366, DT - 60], [3950, 3344, DT - 60], 9, 15, L.ashEnd, 18); K.box(3612, 4288, 3384, 3680, DT - 86, DT - 80, L.ash); K.box(3480, 4420, 3740, 3850, DT - 130, DT - 126, L.white); K.box(3480, 4420, 3740, 3744, DT - 126, DT - 60, L.white); });
  const SY = 3650, scr = art(960, 540, (g, w, h) => { g.fillStyle = '#e6edef'; g.fillRect(0, 0, w, h); g.fillStyle = C.butter; g.beginPath(); g.arc(660, 170, 48, 0, 7); g.fill(); [['#c5d2d8', 300, 46, 210], [C.blueL, 350, 52, 150], [C.blue, 425, 40, 230], [C.blueD, 480, 22, 120]].forEach(([k, y, a, f], i) => { g.fillStyle = k; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x / f + i * 2) * a); g.lineTo(w, h); g.fill(); }); }, 1, 1);
  K.item('Màn hình 27 inch, chân gỗ', () => { L.rd(3643, 4257, SY, SY + 24, DT + 132, DT + 494, 6, L.white); const m = add(new THREE.PlaneGeometry(598 * S, 344 * S), new THREE.MeshBasicMaterial({ map: scr.map, color: '#d4d4d4' }), nc); scr.map.repeat.set(1, 1); m.rotation.y = Math.PI; m.position.copy(V3([3950, SY - 1, DT + 314])); L.leg([3950, SY + 34, DT + 18], [3950, SY + 34, DT + 330], 16, 13, L.white); L.rd(3930, 3970, SY + 20, SY + 44, DT + 290, DT + 350, 6, L.white); L.rd(3810, 4090, SY - 60, SY + 110, DT, DT + 18, 8, L.ashH); });
  K.item('Tấm lót, bàn phím, chuột, sổ', () => { L.rd(3500, 4400, DY0 + 36, DY0 + 300, DT, DT + 4, 1.8, L.wool('#b9c4c9', 14)); const y = DY0 + 90; L.rd(3700, 4060, y, y + 118, DT + 4, DT + 18, 5, L.white); for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) K.box(3712 + i * 24.4, 3732 + i * 24.4, y + 9 + r * 26, y + 30 + r * 26, DT + 18, DT + 21, (i + r) % 9 === 4 ? L.blue : L.stoneware, nc); L.ball(4160, y + 58, DT + 12, 32, L.white, [1, 1.75, 0.6]); L.rd(4430, 4590, DY0 + 100, DY0 + 310, DT, DT + 14, 3, L.butter); L.leg([4470, DY0 + 130, DT + 18], [4550, DY0 + 260, DT + 18], 4, 4, L.coal, 8); K.lathe(4510, 3690, DT, [[0, 0], [30, 0], [38, 10], [40, 84], [36, 84], [33, 12], [0, 10]], L.glazeB, 24); K.lathe(3560, 3800, DT, [[0, 0], [36, 0], [40, 98], [36, 98], [34, 10], [0, 8]], L.white, 24); for (const [a, b, q] of [[-10, 8, L.ashEnd], [12, -6, L.blueD], [4, 14, L.butter]]) L.leg([3560 + a / 2, 3800 + b / 2, DT + 12], [3560 + a * 2, 3800 + b * 1.6, DT + 170], 3.4, 3.4, q, 6); });
  armLamp(3370, 3790, DT, -38, L.white); K.rec('lv3', 'table', { x: 3500, y: 3620, txt: 'đèn tay đòn trắng 8 W 4 000 K' });
  for (const x of [3560, 4340]) { L.coneLamp(x, 3450, F + 2060, { st: 3, r: 130, h: 160, mat: L.white, top: CB }); K.rec('lv3', 'pendant', { x, y: 3450, txt: 'đèn thả chụp côn Ø260, đáy +2 060, 9 W 4 000 K, CRI ≥ 90' }); }

  // ---- ghế công thái học trắng, lưới xám
  K.contact(3, 3660, 4220, 2680, 3220, 0.28);
  K.item('Ghế công thái học trắng 660 × 640 × 1 160', () => L.at(3930, 2950, F + 3, 16, () => { const m = L.white, sf = L.wool(C.blueD, 16), mesh = K.std({ color: '#b9c3c7', roughness: 0.85, transparent: true, opacity: 0.8, side: D2 }); swivel(m, 410); L.rd(-90, 90, -130, 110, 400, 434, 12, m); L.rd(-246, 246, -228, 250, 432, 454, 9, m); L.rd(-245, 245, -225, 255, 448, 508, 28, sf);
    const bk = (u, v) => { const w = 218 - 34 * v * v - 14 * (1 - v), y = -250 - 62 * v + 31 * Math.sin(v * Math.PI) + 46 * u * u; return [u * w, y, 545 + 520 * v]; }; L.grid(12, 14, (u, v) => [...bk(u * 2 - 1, v), u * 400, v * 500], mesh, nc);
    const e = []; for (let k = 0; k <= 8; k++) e.push(bk(1, k / 8)); for (let k = 3; k >= -3; k--) e.push(bk(k / 4, 1)); for (let k = 8; k >= 0; k--) e.push(bk(-1, k / 8)); for (let k = -3; k <= 3; k++) e.push(bk(k / 4, 0)); K.tube(e, 12, m, { seg: 80, closed: true }); L.rd(-150, 150, -264, -238, 640, 716, 12, sf); K.tube([[0, -120, 418], [0, -240, 432], [0, -302, 560], [0, -302, 740]], 17, m, { seg: 16 }); L.leg([0, -304, 1040], [0, -292, 1120], 8, 8, m); L.rd(-128, 128, -302, -262, 1090, 1186, 18, sf); for (const q of [-1, 1]) { K.tube([[q * 190, -30, 425], [q * 285, -30, 442], [q * 292, -30, 560], [q * 292, -30, 655]], 13, m, { seg: 14 }); L.rd(q * 292 - 40, q * 292 + 40, -140, 110, 655, 680, 11, L.ash); } }));

  // ---- góc đọc: ghế nan lưng cao + da cừu, đôn, bàn, đèn ba chân
  { const m = art(512, 288, (g, w, h) => { g.fillStyle = '#efede7'; g.fillRect(0, 0, w, h); const p = 64; g.strokeStyle = C.blue; g.lineWidth = 5; for (let x = p / 2; x < w; x += p) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 40; y < h; y += 69) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(70,70,66,${y % 4 ? 0.03 : 0.08})`; g.fillRect(0, y, w, 1); } K.speck(g, w, h, 9000, 0.08); }, 2160, 1180, { roughness: 1 }); org(m, 2160, 1180, 3080, 1130); K.on('san', () => K.item('Thảm len ô vuông 2 160 × 1 180', () => { K.box(3080, 5240, 1130, 2310, F + 3, F + 13, m, nc); for (let i = 0; i < 28; i++) for (const x of [3040, 5240]) K.box(x, x + 40, 1142 + i * 42.6, 1149 + i * 42.6, F + 3, F + 6, L.white, nc); })); }
  L.spindleChair(4890, 1720, 78, 3, { arms: true, w: 640, seatH: 400, backH: 1010, hex: C.wool, lift: 10, sheepskin: true, name: 'Ghế đọc nan tiện' });
  L.stool(4180, 1610, 3, { r: 215, h: 370, hex: C.blueD, lift: 10, name: 'Đôn gác chân bọc len Ø430 × 370' });
  L.table(4960, 2480, 3, { r: 200, h: 500, top: L.white, lip: true, name: 'Bàn nhỏ Ø400 × 500' });
  K.item('Sách, cốc góc đọc', () => { L.books(4860, 2390, F + 503, [[180, 130, 22, L.blue], [165, 122, 16, L.white]]); K.lathe(5060, 2540, F + 503, [[0, 0], [28, 0], [36, 10], [37, 76], [33, 76], [31, 10], [0, 8]], L.stoneware, 20); });
  L.tripod(5090, 2960, 3, { h: 1560, r: 165, shade: 175 }); K.rec('lv3', 'floor', { x: 5090, y: 2960, txt: 'đèn ba chân cạnh ghế đọc, 9 W 2 700 K' });
  L.group('Hai tranh góc đọc', () => { L.print(3, 'x', 5294, -1, 1330, 1850, 1240, 1960, 'boat'); L.print(3, 'x', 5294, -1, 1930, 2290, 1460, 1960, 'leaf', { frame: L.white }); });

  // ---- tường A: rừng thông nỉ tiêu âm, nền họp trực tuyến
  const tree = (x, z, w, h, y, t, m) => { const n = 4, P = [], Q = []; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, wa = w / 2 * (1 - a * 0.86), top = i === n - 1; P.push([x + wa, z + h * a]); if (!top) P.push([x + w / 2 * (1 - b * 0.86) * 0.62, z + h * b]); } P.push([x, z + h]); for (const [u, v] of P.slice(0, -1).reverse()) Q.push([2 * x - u, v]); K.ext('y', [...P, ...Q], y, y + t, m); };
  { const Gz = F + 1000, f1 = L.wool('#d5dde0', 12), f2 = L.wool(C.blueL, 12), f3 = L.wool(C.blue, 12), f4 = L.wool(C.blueD, 12); L.ledge(3, 'y', 104, 1, 3230, 5110, 1000 - 24, 96, { t: 24 });
    K.item('Rừng thông nỉ tiêu âm 1 840 × 1 150', () => { for (const [x, w, h, k] of [[3260, 330, 830, 0], [3620, 380, 1010, 0], [4010, 400, 1150, 0], [4420, 380, 960, 0], [4760, 320, 780, 0], [3440, 330, 720, 1], [3830, 350, 860, 1], [4240, 360, 790, 1], [4600, 320, 640, 1], [3190, 240, 470, 2], [4060, 290, 560, 2], [4820, 250, 470, 2], [3600, 230, 390, 3], [4430, 240, 430, 3]]) { tree(x + 160, Gz + 60, w, h - 60, 106 + k * 21, 16, [f1, f2, f3, f4][k]); K.box(x + 151, x + 169, 108 + k * 21, 120 + k * 21, Gz, Gz + 62, L.ashEnd); } L.leg([4790, 106, Gz + 1010], [4790, 116, Gz + 1010], 95, 95, L.butter, 40); }); }
  K.item('Điều hoà treo tường', () => { L.rd(4200, 5000, 104, 304, F + 2360, F + 2650, 28, L.white); K.box(4240, 4960, 220, 302, F + 2358, F + 2367, T.dark, nc); });
  { const z = L.pot(2960, 380, 3, { r: 165, h: 290, stand: 180 }); K.plant(2960, 380, z, { h: 1050, r: 250, n: 54, hue: [0.27, 0.36], l: [0.22, 0.4] }); }
  { const z = L.pot(5050, 3560, 3, { r: 115, h: 210, stand: 150, mat: L.white }); fit(K.plant(5050, 3560, z, { h: 560, r: 170, kind: 'spike', n: 30 }), 4700, 5285, 3300, 3700); }

  // ---- đèn, điện
  const DL = [[3150, 640, CB], [4100, 640, CB], [4900, 640, CB], [5780, 610, C3], [3950, 2750, CB]]; L.downs(DL); DL.forEach(([x, y], i) => K.rec('lv3', i === 1 ? 'spot' : 'dl', { x, y }));
  L.paperLamp(3750, 1700, F + 2420, { st: 3, r: 300, k: 0.52, top: CB }); K.rec('lv3', 'pendant', { x: 3750, y: 1700, txt: 'đèn giấy dẹt Ø600, đáy ≈ +2 260, 14 W 3 000 K' });
  K.glow('z', CB, -1, 2950, 4550, 900, 2500, { type: 'pool', k: 0.22 }); K.glow('y', 200, 1, 3200, 4900, 900, 2350, { type: 'cone', k: 0.18, st: 3 }); K.glow('z', DT + 5, 1, 3270, 4640, 3320, 3880, { type: 'pool', k: 0.25, color: '#fff0dc' }); K.glow('y', 3914, -1, 3050, 4850, 800, 2100, { type: 'pool', k: 0.14, st: 3 }); K.glow('x', 5292, -1, 2450, 3470, 1150, 2350, { type: 'pool', k: 0.3, st: 3 });
  K.light(3750, 1700, C3 - 700, { color: '#ffe8cc', i: 1.2, d: 5 }); K.light(3950, 3380, F + 1950, { color: '#ffefda', i: 0.8, d: 3.4 }); K.light(5000, 2850, F + 1250, { color: '#ffdcae', i: 0.6, d: 3 }); K.light(5780, 660, F + 2150, { i: 0.5, d: 2.6 });
  const redo = (r, x0, x1, a, b, h0, h1, k, n) => { K.wipe(3, x0, x1, a, b, ['dien'], h0, h1); RC[r][k] -= n; };
  redo('lv3', 3300, 4600, 3870, 3925, 780, 920, 'so', 4); RC.lv3.tv -= 2; for (const x of [3440, 4460]) K.E.el('lv3', 3, 'y', 3916, -1, x, 850, 'so', 2, 146); K.E.el('lv3', 3, 'y', 3916, -1, 4300, 850, 'tv', 2);
  redo('lv3', 4500, 4700, 95, 120, 2200, 2400, 'hv', 1); K.E.el('lv3', 3, 'y', 104, 1, 5080, 2500, 'hv');
  redo('bc3', 2595, 2620, 3200, 3400, 1200, 1400, 'sw', 2); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'bc3' && LREC[i].t === 'sw') LREC.splice(i, 1); K.E.el('bc3', 3, 'x', 2604, 1, 3385, 1300, 'sw', 2);

  K.view(3, 'Bàn làm việc', 4060, 800, [3700, 3600, 1250]);
  K.view(3, 'Từ cửa ban công', 2820, 1050, [4850, 3150, 1100]);
  K.view(3, 'Phông họp trực tuyến', 3950, 3150, [3860, 100, 1330]);
  K.spec({ title: 'Hồ sơ · Phòng làm việc tầng 3', style: 'Tường xanh bụi, kệ dây thang trắng, bàn gỗ chân tiện; phía sau người họp là một rừng thông nỉ vừa vui vừa bớt vang.',
    palette: [['Trắng mềm', C.wall, 'Tường, trần ván'], ['Xanh bụi', C.blue, 'Tường B sau bàn, nỉ'], ['Tần bì sáng', C.ash, 'Bàn, mặt kệ, ghế đọc, cửa'], ['Trắng sơn bệt', C.white, 'Khung thang, ghế làm việc, đèn thả'], ['Bạch dương nhạt', C.floor, 'Sàn'], ['Xanh bụi đậm', C.blueD, 'Nệm ghế, đôn, thông nhỏ'], ['Vàng bơ', C.butter, 'Mặt trời nỉ, sổ, nhà gỗ']],
    rows: [
      ['Mặt bằng', 'Phòng chữ L <b>11,28 m²</b>: phần chính x 2 600 → 5 298 và hốc vào x 5 298 → 6 250. Bàn tựa tường B, nhận sáng từ bên trái. Dải dọc tường A trống ≈ 1 020 tính tới mép thảm.'],
      ['Sàn, len chân', 'Ván bạch dương quét trắng 140 × 1 400 chạy liền vào hốc; nẹp gỗ 12 ở ngưỡng x 6 300. Len trắng 90 × 14.'],
      ['Tường', 'Trắng mềm #f5f6f3; riêng tường B xanh bụi #8fa6b4 kịch trần, sơn mờ lau được, phối theo mẫu.'],
      ['Trần, rèm', 'Mảng ván soi trắng 2 200 × 3 140 dày 14, nẹp gỗ. Khe rèm âm 150. Voan trắng xếp hai bên, màn cuốn lọc nắng 3–5 % rộng 2 560, hạ từ 14 giờ.'],
      ['Kệ dây thang', '4 thang thép sơn trắng cao 1 080, sâu 200, nhịp 750; 7 đợt gỗ dày 20 từ +1 520 tới +2 240, dời đợt theo bước 90. Kệ hở, <b>không có tủ</b>. Tải ≤ 25 kg mỗi đợt, bắt vào tường gạch, thử tải trước khi bày sách.'],
      ['Bàn', '<b>1 400 × 600 × 750</b>, x 3 250 → 4 650, mặt tần bì 26, chân tiện, ngăn kéo bút 700, máng dây trắng 940.'],
      ['Màn hình, ghế', 'Màn hình 27″ chân gỗ, mép trên ≈ +1 250, vuông góc cửa kính nên ít loá. Ghế công thái học trắng 660 × 640 × 1 160: lưng lưới, đỡ thắt lưng, tựa đầu, bánh mềm.'],
      ['Góc đọc', 'Ghế nan tiện 640 rộng, ngồi 400, lưng 1 010, phủ da cừu; đôn len Ø430; bàn Ø400 × 500; thảm len ô vuông 2 160 × 1 180.'],
      ['Phông họp', '14 cây thông cắt từ nỉ tiêu âm PET 16, bốn lớp cách nhau 5, rộng 1 840, cao 1 150, đứng trên gờ gỗ sâu 96 ở +1 000. Chọn nỉ có chứng chỉ chống cháy lan.'],
      ['Cửa phòng', 'Lỗ 900 × 2 200 cuối hốc, cánh tần bì hai ô lõm 854, bản lề phía tường A, mở vào hốc, chặn ở ≈ 84° để tay gạt không chạm cột A3. Ron cao su, ron sập đáy.'],
      ['Đèn', '2 đèn côn Ø260 9 W 4 000 K trên bàn, đèn tay đòn 8 W; mục tiêu <b>500 lux</b> mặt bàn. Đèn giấy dẹt Ø600 14 W, đèn ba chân 9 W 2 700 K, 4 downlight + 1 spot 7 W 3 000 K. CRI ≥ 90, IP20.'],
      ['Điện, điều hoà', '2 ổ đôi + 1 ổ mạng +850 trên tường B. Điều hoà tường A tâm x 4 600, đáy +2 360; ổ điều hoà x 5 080. Công tắc ban công y 3 385.'],
      ['Bảo trì, chi phí', 'Hút bụi nỉ, thảm hằng tuần; dầu sáp mặt bàn mỗi năm. Mức chi phí ước tính: trung bình; ưu tiên tiền cho ghế làm việc.'] ],
    note: 'Nỉ, thảm và rèm chỉ giảm vang trong phòng, không cách âm với đường phố; muốn giảm tiếng xe cần xử lý kính và ron cửa lùa. Đo lại tại công trình trước khi đặt đồ.',
    replaces: ['Phòng làm việc tầng 3'] });
},

// ============================================================ 10 · WC, GIẶT, KHO, HÀNH LANG TẦNG 3
'10': () => {
  cur = G[3]; LAYER = 'giat3';
  const st = 3, F = K.F(3), CLh = K.CL(3) - F, M = K.M, HD = 2180, b = (x0, x1, y0, y1, h0, h1, m, o) => K.box(x0, x1, y0, y1, F + h0, F + h1, m, o), rb = (x0, x1, y0, y1, h0, h1, r, m) => L.rd(x0, x1, y0, y1, F + h0, F + h1, r, m);
  { const drop = f => { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) if (f(LREC[i])) { LREC.splice(i, 1); n++; } return n; }, lit = o => !['sw', 'sw2'].includes(o.t);
    const nf = K.find(3, 6750, 6850, 90, 130, ['den']).length ? 1 : 0; K.wipe(3, 6350, 8000, 90, 1120, ['den']);
    let n = drop(o => o.r === 'hl3' && lit(o) && o.x > 6350 && o.x < 7950); if (drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 700)) { n++; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); }
    n += drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 2000); RC.hl3.den = Math.max(0, RC.hl3.den - n - nf);
    K.relight('gs3', 3, 5398, 8020, 1120, 3920);
    if (K.wipe(3, 8000, 8025, 3200, 3400, ['dien'])) RC.gs3.hv -= 2; if (K.wipe(3, 8000, 8025, 1550, 1750, ['dien'])) RC.gs3.so -= 2;
    if (K.wipe(3, 6395, 6420, 3600, 3800, ['dien'])) { RC.gs3.sw -= 1; drop(o => o.r === 'gs3' && o.t === 'sw' && o.c === 6400); }
    K.wipe(3, 5490, 6110, 2930, 2960, ['cua']); K.wipe(3, 6340, 6360, 3000, 3610, ['cua']); }
  K.E.el('gs3', 3, 'x', 8012, -1, 2820, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 3110, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 1450, 1120, 'so', 2, 146); K.E.el('gs3', 3, 'x', 6707, 1, 2370, 1330, 'sw', 1);
  cur = G[3]; LAYER = 'giat3';

  // ---- gạch: trắng 100 × 200 ron vàng bơ; tường sen xanh bụi; tường chậu hoa tuyết
  const GB = '#e9cf8f', WY = tile(200, 100, '#f5f5f1', GB, 1220, F, { nx: 8 }), WX = tile(200, 100, '#f5f5f1', GB, 5398, F), BL = tile(100, 100, C.blue, '#dfe6e8', 1220, F, { style: 'glaze', vary: 0.03, rough: 0.3 }), BLX = tile(100, 100, C.blue, '#dfe6e8', 5398, F, { style: 'glaze', vary: 0.03, rough: 0.3 });
  const ROSE = org(lift(art(512, 512, (g, w) => { const p = w / 2; g.fillStyle = '#c9d2d5'; g.fillRect(0, 0, w, w); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.save(); g.translate(i * p + p / 2, j * p + p / 2); g.fillStyle = '#f6f6f2'; g.fillRect(-p / 2 + 2, -p / 2 + 2, p - 4, p - 4); const u = p * 0.2; for (let r = 0; r < 4; r++) { for (const q of [1, -1]) { g.fillStyle = q > 0 ? C.blueD : C.blue; g.beginPath(); for (const [x, y] of [[0.05, 0.12], [0.96, 1.03], [0.96, 1.94], [0.05, 1.03]]) g.lineTo(q * x * u, y * u); g.fill(); } g.rotate(Math.PI / 2); } g.fillStyle = C.blueL; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); const cx = x * (p / 2 - 2), cy = y * (p / 2 - 2), d = p * 0.15; g.moveTo(cx, cy); g.lineTo(cx - x * d, cy); g.lineTo(cx, cy - y * d); g.fill(); } g.restore(); } }, 400, 400, { roughness: 0.32 }), 0.05), 400, 400, 1230, F + 900);
  const mineral = L.paint('#eef1f1');

  // ---- sàn, tường (giữ khung kỹ thuật bản gốc)
  const fl = (x0, x1, y0, y1, m) => b(x0, x1, y0, y1, 0, 3, m, nc);
  K.on('san', () => K.item('Sàn khu giặt, WC', () => { fl(6350, 8120, 100, 1120, M.floorT1); fl(6300, 6350, 165, 1065, M.floorT1); fl(6699, 7400, 1120, 1220, M.floorWet); fl(6699, 8020, 1220, 3920, M.floorWet); fl(6400, 6699, 2995, 3920, M.floorWet); b(6699, 7400, 1115, 1125, 0, 5, L.ashEnd, nc);
    K.ext('y', [[5398, F], [5398, F + 3], [5480, F + 3], [6599, F + 19], [6599, F]], 1220, 2895, M.floorWet, [], nc); b(6595, 6703, 1395, 2094, 0, 24, MAT.stone, nc); b(5499, 6101, 2895, 3024, 1372, 1380, MAT.stone, nc); b(6296, 6404, 3015, 3595, 1072, 1080, MAT.stone, nc); }));
  const WXd = [[1395, 2094, 0, HD]], WW = [[5499, 6101, 1380, HD]], WK = [[3015, 3595, 1080, HD]], s = (...a) => K.skin(3, ...a), two = (f, c, d, a0, a1, m, holes = [], h = HD) => { s(f, c, d, a0, a1, 0, h, m, holes, 8); s(f, c, d, a0, a1, h, CLh, M.p1, holes); };
  L.walls(() => { s('y', 100, 1, 6350, 7920, 0, CLh, M.p1); s('y', 200, 1, 7920, 8120, 0, CLh, M.p1); }, true);
  L.walls(() => {
    s('x', 7920, -1, 100, 200, 0, CLh, M.p1); s('x', 6350, 1, 100, 1120, 0, CLh, M.p1, [[165, 1065, 0, HD]]); s('y', 1120, -1, 6350, 6699, 0, CLh, M.p1); s('y', 1120, -1, 7400, 8120, 0, CLh, M.p1); s('x', 7400, -1, 1116, 1224, 0, CLh, M.p1); b(8020, 8120, 1220, 1270, 0, CLh, M.p1, nc); s('x', 8120, 1, 1116, 1270, 0, CLh, M.p1);
    two('x', 5398, 1, 1220, 2895, BL); two('y', 1220, 1, 5398, 6599, WX); two('x', 6599, -1, 1220, 2895, WY, WXd); s('y', 2895, -1, 5398, 6599, 0, HD, WX, WW, 8); b(5398, 6599, 2785, 2895, HD, CLh, M.p1, nc);
    b(5402, 5880, 1228, 1322, 0, 1050, BLX); b(5402, 5880, 1228, 1322, 1400, HD, BLX); b(5402, 5450, 1228, 1322, 1050, 1400, BLX); b(5830, 5880, 1228, 1322, 1050, 1400, BLX); b(5450, 5830, 1228, 1234, 1050, 1400, WX); b(5402, 5880, 1224, 1322, HD, CLh, M.p1); b(5450, 5830, 1234, 1326, 1050, 1062, MAT.stone);
    two('x', 6699, 1, 1120, 2995, WY, WXd, 1200); two('y', 1220, 1, 7400, 8020, WX, [], 1200); s('x', 8020, -1, 1220, 3305, 0, 1870, ROSE, [], 8); s('x', 8020, -1, 1220, 3305, 1870, CLh, M.p1); two('y', 2995, 1, 6400, 6707, WX, [], 1200);
    s('x', 6400, 1, 2995, 3920, 0, 1200, WY, [[3015, 3595, 1080, 1200]], 8); s('x', 6400, 1, 2995, 3920, 1200, CLh, M.p1, WK); two('y', 3920, -1, 6400, 7635, WX, [], 1200); b(7635, 8020, 3305, 3920, 0, CLh, M.p1, nc); two('x', 7635, -1, 3305, 3920, WY, [], 1200);
    for (const [p, q] of [[5499, 5503], [6097, 6101]]) b(p, q, 2888, 2999, 1380, HD, L.white, nc); b(5499, 6101, 2888, 2999, HD - 4, HD, L.white, nc); for (const [p, q] of [[3015, 3019], [3591, 3595]]) b(6296, 6407, p, q, 1080, HD, L.white, nc); b(6296, 6407, 3015, 3595, HD - 4, HD, L.white, nc);
    b(5398, 5500, 2995, 3920, 0, CLh, mineral, nc); b(5500, 6300, 3820, 3920, 0, CLh, mineral, nc); s('x', 6300, -1, 2995, 3820, 0, CLh, mineral, WK); s('y', 2995, 1, 5500, 6300, 0, CLh, mineral, WW);
    for (const [f, c, d, a0, a1] of [['x', 5500, 1, 3020, 3820], ['x', 6300, -1, 3020, 3820], ['y', 3020, 1, 5500, 6300], ['y', 3820, -1, 5500, 6300]]) { s(f, c, d, a0, a1, CLh - 12, 3380, mineral); s(f, c, d, a0, a1, -520, 0, mineral); } });
  L.skirting(3, [['y', 104, 1, 6370, 7916], ['x', 7916, -1, 104, 218], ['y', 204, 1, 7902, 8120], ['y', 1116, -1, 6370, 6650], ['y', 1116, -1, 7404, 8134], ['x', 8124, 1, 1102, 1270]]);
  // đàn chim gỗ trên vách giếng trời
  K.item('Đàn chim gỗ trong giếng trời', () => { const bird = (x, z, k, m, d) => K.ext('y', [[-70, 8], [-20, 14], [-4, 58], [14, 60], [16, 14], [46, 20], [66, 8], [44, -4], [10, -14], [-26, -8]].map(([a, c]) => [x + a * k * d, F + z + c * k]), 3802, 3812, m); for (const [x, z, k, m, d] of [[5700, 1300, 1.3, L.blueD, 1], [5900, 1470, 1.1, L.white, 1], [6060, 1640, 1.2, L.blue, 1], [5810, 1720, 0.9, L.ashEnd, 1], [6130, 1330, 0.9, L.butter, -1], [5640, 1900, 1, L.blue, 1]]) bird(x, z, k, m, d); });

  // ---- cửa, cửa sổ
  K.on('cua', () => L.group('Cửa WC xanh bụi, hai cửa sổ khung trắng', () => {
  frameX(3, 6599, 6699, 1395, 2094, HD, { z0: 24 }); leaf(6592, 1439, 3, 180, 648, 2124, L.blue, { z: 32, name: 'Cửa WC 700 xanh bụi, mở vào trong' });
  K.on('cua', () => K.item('Khung gỗ ô vào khu giặt', () => { K.box(7382, 7400, 1104, 1236, F + 3, F + 2400, L.ash); K.box(6699, 6717, 1104, 1130, F + 3, F + 2400, L.ash); }));
  K.item('Cửa sổ WC 602 × 800, khung trắng kính mờ', () => { const m = L.white, f = (a, c, h0, h1) => b(a, c, 2925, 2975, h0, h1, m); f(5503, 5538, 1380, 2176); f(6062, 6097, 1380, 2176); f(5538, 6062, 1380, 1415); f(5538, 6062, 2141, 2176); f(5538, 6062, 1700, 1725); b(5538, 6062, 2946, 2954, 1415, 1700, T.frost, nc); for (let i = 0; i < 4; i++) K.bar([5800, 2935, F + 1734 + i * 100], [5800, 2966, F + 1826 + i * 100], 520, 6, T.frost); });
  K.item('Cửa sổ kho 580 × 1 100, chớp kính', () => { const m = L.white, f = (a, c, h0, h1) => b(6325, 6375, a, c, h0, h1, m); f(3019, 3054, 1080, 2176); f(3556, 3591, 1080, 2176); f(3054, 3556, 1080, 1115); f(3054, 3556, 2141, 2176); for (let i = 0; i < 10; i++) K.bar([6366, 3305, F + 1122 + i * 101], [6335, 3305, F + 1214 + i * 101], 500, 6, T.frost); });
  }));

  // ---- WC
  toilet(3, 5408, 2500, 270); K.contact(3, 5460, 6000, 2390, 2610, 0.36, 14);
  K.item('Tủ trắng che máy nước nóng 715 × 330', () => { const w = L.W('x', 5406, 1); w.box(2066, 2781, 0, 306, F + 2062, F + CLh - 3, L.white); w.box(2062, 2785, 0, 332, F + 2042, F + 2062, L.ashH); for (const [a, c, k] of [[2068, 2421, 2376], [2426, 2779, 2470]]) { w.round(a, c, 306, 326, F + 2066, F + CLh - 8, 4, L.white); hole(w, k, F + 2140, 326, 22); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) w.disc(a + 96 + i * 40, F + 2560 + j * 40, 8, 326, 327, T.dark, 12); } });
  L.group('Sen vòi, vách kính, đồ dùng WC', () => {
  shower(L.W('x', 5406, 1), 1700, F, { top: 2110, reach: 330 }); spray(L.W('x', 5406, 1), 2215, F, 660);
  K.item('Vách kính 520 × 2 000 khung trắng', () => { b(5410, 5926, 2061, 2067, 16, 2016, M.glassC, nc); for (const [p, q] of [[5406, 5428], [5908, 5930]]) b(p, q, 2053, 2075, 8, 2024, L.white); for (const h of [4, 700, 1360, 2004]) b(5428, 5908, 2053, 2075, h, h + 20, L.white); });
  K.item('Rãnh thu nước 700 × 70', () => { b(5412, 5482, 1335, 2035, 3, 6, T.steel, nc); for (const x of [5424, 5464]) b(x, x + 6, 1345, 2025, 6, 7, T.dark, nc); });
  { const w = L.W('y', 2887, -1); paperRoll(w, 6090, F, 770); }
  L.group('Thanh móc khăn WC', () => { const P = L.pegRail(3, 'x', 6591, -1, 2170, 2750, 1660, { step: 160 }), w = L.W('x', 6591, -1); K.item('Khăn', () => { towel(w, P[0] + 30, F + 1650, 220, 720, L.stripe(C.blue, 60)); towel(w, P[2] + 40, F + 1650, 190, 560, L.wool(C.linen, 14)); }); });
  K.item('Đồ dùng trong WC', () => { for (const [x, h, m] of [[5530, 170, L.white], [5615, 170, L.butter]]) { K.cyl(x, 1285, F + 1062, F + 1062 + h - 30, 31, m); K.cyl(x, 1285, F + 1032 + h, F + 1056 + h, 10, L.ashEnd); } rb(5700, 5780, 1255, 1310, 1062, 1086, 10, L.stoneware); K.lathe(5640, 2912, F + 1380, [[0, 0], [38, 0], [46, 78], [41, 78], [38, 60], [0, 60]], L.white, 22); });
  });
  K.plant(5640, 2912, F + 1444, { h: 180, r: 100, kind: 'fine', n: 34 });
  K.on('tran', () => K.item('Quạt hút WC, giặt', () => { for (const [x, y] of [[5760, 1560], [6980, 3560]]) { rb(x - 120, x + 120, y - 120, y + 120, CLh - 14, CLh, 6, L.white); for (let i = 0; i < 7; i++) b(x - 100, x + 100, y - 98 + i * 30, y - 86 + i * 30, CLh - 15, CLh - 14, T.dark, nc); } }));

  // ---- bàn giặt: tủ trắng, mặt trắng, chậu sứ mặt lộ
  const XF = 7424, X1 = 8010, HT = 900, SHZ = 1870;
  L.group('Bàn giặt 1 265 × 590 × 900, chậu sứ, kệ gỗ', () => {
  K.item('Bàn giặt 1 265 × 590 × 900', () => { b(7470, X1, 1350, 2606, 3, 90, L.white); b(7446, X1, 1348, 1718, 90, 862, L.white); b(7446, X1, 2242, 2608, 90, 862, L.white); b(7446, X1, 1718, 2242, 90, 620, L.white); b(XF, X1, 1345, 1363, 3, 862, L.ash); const w = L.W('x', 7446, -1), kn = (a, h) => { L.leg(w.pt(a, 19, F + h), w.pt(a, 32, F + h), 7, 9, L.ashEnd); L.leg(w.pt(a, 32, F + h), w.pt(a, 44, F + h), 16, 14, L.ashEnd, 18); };
    w.round(1366, 1714, 0, 20, F + 94, F + 856, 4, L.white); kn(1672, 760); w.round(1720, 1978, 0, 20, F + 94, F + 612, 4, L.white); w.round(1982, 2240, 0, 20, F + 94, F + 612, 4, L.white); kn(1938, 540); kn(2022, 540); for (const [p, q] of [[94, 344], [348, 598], [602, 856]]) { w.round(2246, 2604, 0, 20, F + p, F + q, 4, L.white); kn(2425, (p + q) / 2); }
    const m = MAT.stone; b(7416, X1, 1345, 1726, 866, HT, m); b(7416, X1, 2234, 2610, 866, HT, m); b(7880, X1, 1726, 2234, 866, HT, m); });
  L.group('Chậu sứ mặt lộ, vòi, gương tròn', () => {
  K.item('Chậu sứ mặt lộ 508 × 470 × 250', () => { const c = T.cer; rb(7400, 7424, 1728, 2232, 640, HT + 4, 10, c); b(7424, 7880, 1728, 1746, 640, HT, c); b(7424, 7880, 2214, 2232, 640, HT, c); b(7862, 7880, 1746, 2214, 640, HT, c); b(7424, 7862, 1746, 2214, 640, 664, c); K.cyl(7680, 1980, F + 664, F + 668, 40, T.steel); });
  K.item('Vòi cổ cong thép mờ', () => { K.cyl(7945, 1980, F + HT, F + HT + 12, 28, T.steel); K.tube([[7945, 1980, F + 905], [7945, 1980, F + 1110], [7922, 1980, F + 1172], [7860, 1980, F + 1188], [7800, 1980, F + 1164], [7784, 1980, F + 1108]], 12, T.steel, { seg: 28 }); L.leg([7945, 1980, F + 955], [7945, 2030, F + 968], 9, 9, T.steel); L.leg([7945, 2028, F + 967], [7945, 2082, F + 980], 9, 8, L.ashEnd); });
  L.mirror(3, 'x', 8012, -1, 1980, 1475, 270);
  });
  K.item('Kệ gỗ dài 1 374 × 220 trên bàn giặt', () => { rb(7790, X1, 1232, 2606, SHZ, SHZ + 26, 6, L.ashH); for (const y of [1400, 1980, 2520]) { K.box(7830, X1, y - 9, y + 9, F + SHZ - 18, F + SHZ, L.ash); L.leg([7990, y, F + SHZ - 150], [7840, y, F + SHZ - 10], 8, 8, L.ash, 10); } wick(7810, 7990, 1262, 1530, F + SHZ + 26, F + SHZ + 210); wick(7810, 7990, 1562, 1830, F + SHZ + 26, F + SHZ + 210); for (const [i, m] of [L.wool(C.linen, 14), L.wool(C.blue, 18), L.wool(C.linen, 14), L.wool(C.blueL, 18)].entries()) rb(7812, 7992, 2300 + i * 2, 2570 - i * 3, SHZ + 26 + i * 44, SHZ + 69 + i * 44, 18, m); K.lathe(7900, 2080, F + SHZ + 26, [[0, 0], [52, 0], [66, 104], [60, 104], [56, 84], [0, 84]], L.white, 26); });
  K.plant(7900, 2080, F + SHZ + 114, { h: 170, r: 140, kind: 'fine', n: 34 });
  L.group('Đồ giặt, khăn, cầu là', () => {
  L.group('Thanh móc cạnh gương', () => { const P = L.pegRail(3, 'x', 8012, -1, 2290, 2600, 1640, { step: 100, name: 'Thanh móc' }), w = L.W('x', 8012, -1); K.item('Bàn chải, khăn lau', () => { towel(w, P[2] - 20, F + 1630, 120, 330, L.check(C.blueD, 50)); L.leg(w.pt(P[0], 34, F + 1420), w.pt(P[0], 34, F + 1634), 7, 9, L.ash, 10); w.round(P[0] - 27, P[0] + 27, 24, 44, F + 1290, F + 1424, 10, L.ash); w.round(P[0] - 23, P[0] + 23, 44, 64, F + 1296, F + 1412, 6, L.straw); }); });
  K.item('Lọ bột giặt, khăn trên mặt bàn', () => { for (const [y, h, m] of [[2330, 190, L.white], [2428, 160, L.butter]]) { K.cyl(7920, y, F + HT, F + HT + h, 43, m); K.cyl(7920, y, F + HT + h, F + HT + h + 16, 45, L.ashEnd); } K.cyl(7930, 1660, F + HT, F + HT + 130, 30, L.blue); K.cyl(7930, 1660, F + HT + 130, F + HT + 162, 9, T.steel); L.leg([7930, 1660, F + HT + 160], [7890, 1660, F + HT + 157], 6, 5, T.steel, 10); for (let i = 0; i < 3; i++) rb(7480, 7740, 1410 + i * 3, 1640 - i * 3, HT + i * 36, HT + 34 + i * 36, 15, i === 1 ? L.wool(C.blueL, 18) : L.wool(C.linen, 14)); });
  K.item('Cầu là gấp cất khe 125', () => { const p = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; p.push([7690 + 160 * Math.cos(a), F + 1290 + 250 * Math.sin(a)]); } p.push([7530, F + 230], [7850, F + 230]); K.ext('y', p, 1262, 1292, L.stripe(C.blue, 70)); K.ext('y', p.map(([x, z]) => [7690 + (x - 7690) * 0.94, F + 900 + (z - F - 900) * 0.98]), 1250, 1262, L.ashEnd); });
  });
  });
  // ---- tủ ôm máy + máy trắng
  L.group('Tủ ôm máy giặt, máy sấy 690 × 610', () => {
  K.item('Tủ trắng ôm máy 690 × 610 × 2 870', () => { const x0 = 7410, t = CLh - 4; b(x0, X1, 2613, 2631, 3, t, L.ash); b(x0, X1, 3285, 3303, 3, t, L.ash); b(7460, X1, 2631, 3285, 3, 60, T.dark); b(x0, X1, 2631, 3285, 60, 76, L.ashH); b(x0, X1, 2631, 3285, 1804, 1822, L.ashH); b(7432, 7990, 2631, 3285, 2100, t, L.white); b(7985, X1 - 6, 2631, 3285, 76, 1804, T.dark); b(7432, 7450, 2631, 3285, 1822, 2100, L.white); b(7450, 7990, 2631, 2650, 76, 1804, T.dark); b(7450, 7990, 3268, 3285, 76, 1804, T.dark); const w = L.W('x', 7432, -1); for (const [p, q, k] of [[2633, 2956, 2910], [2960, 3283, 3006]]) { w.round(p, q, 0, 20, F + 1826, F + t - 6, 4, L.white); hole(w, k, F + 1910, 20, 24); } });
  K.item('Máy giặt + máy sấy chồng 598 × 850, trắng', () => { const yc = 2959, w = L.W('x', 7424, -1), mach = (h, dry) => { rb(7424, 7985, yc - 299, yc + 299, h, h + 848, 10, L.white); w.box(yc - 290, yc + 290, 0, 4, F + h + 726, F + h + 836, L.stoneware); w.disc(yc, F + h + 400, 226, 0, 22, T.steel, 44); w.disc(yc, F + h + 400, 208, 22, 32, L.white, 44); w.disc(yc, F + h + 400, 160, 32, 37, MAT.blackGlass, 44); w.disc(dry ? yc : yc + 80, F + h + 782, 31, 4, 24, L.ashEnd, 24); w.box(yc + 140, yc + 260, 4, 7, F + h + 762, F + h + 802, MAT.blackGlass); }; mach(77, false); mach(935, true); b(7440, 7980, yc - 290, yc + 290, 925, 935, T.dark); });
  });
  // ---- giàn phơi ròng rọc
  const cloth = (x, y0, y1, h, l1, l2, m, ph = 0) => L.grid(22, 18, (u, v) => { const q = v * (l1 + l2) - l1, d = Math.abs(q), sg = q < 0 ? -1 : 1, w = Math.min(1, d / 260), k = Math.min(1, d / 14); return [x + sg * k * 17 + Math.sin(u * 15 + ph + sg) * 11 * w, y0 + (y1 - y0) * (0.5 + (u - 0.5) * (1 - 0.05 * w)), F + h + 17 - Math.max(0, d - 8), u * (y1 - y0), q]; }, L.dbl(m));
  K.item('Giàn phơi ròng rọc 1 300 × 460, 5 thanh gỗ', () => { const h = 2470, y0 = 2140, y1 = 3440, P = [[6860, 0], [6975, 30], [7090, 42], [7205, 30], [7320, 0]]; for (const [x, d] of P) { L.leg([x, y0, F + h + d], [x, y1, F + h + d], 14, 14, L.ash, 14); } for (const y of [y0 + 130, y1 - 130]) { K.tube(P.map(([x, d]) => [x, y, F + h + d]), 9, L.white, { seg: 24 }); K.tube([[6860, y, F + h], [6960, y, F + h + 130], [7090, y, F + h + 190]], 7, L.white, { seg: 12 }); K.tube([[7320, y, F + h], [7220, y, F + h + 130], [7090, y, F + h + 190]], 7, L.white, { seg: 12 }); L.leg([7090, y, F + h + 190], [7090, y, F + CLh - 60], 3, 3, L.straw, 6); L.leg([7078, y, F + CLh - 45], [7102, y, F + CLh - 45], 28, 28, L.white, 20); K.cyl(7090, y, F + CLh - 24, F + CLh, 34, L.white); }
    cloth(6975, 2380, 2830, h + 30, 420, 360, L.check(C.blue, 90)); cloth(7205, 2480, 2860, h + 30, 300, 380, L.wool(C.linen, 14), 2); cloth(7090, 2990, 3270, h + 42, 330, 280, L.stripe(C.blueD, 60), 4); });
  L.group('Chổi, phễu thu sàn, nắp thăm', () => {
  L.group('Thanh móc chổi', () => { const P = L.pegRail(3, 'x', 6707, 1, 2470, 2885, 1700, { step: 150 }), w = L.W('x', 6707, 1); K.item('Chổi, ky hốt rác', () => { const a = P[0], c = P[1] + 4, z = F; L.leg(w.pt(a, 58, z + 430), w.pt(a, 58, z + 1720), 12, 12, L.ash); w.round(a - 105, a + 105, 38, 78, z + 372, z + 432, 12, L.ash); w.round(a - 98, a + 98, 34, 82, z + 270, z + 374, 14, L.straw); L.leg(w.pt(c, 58, z + 1180), w.pt(c, 58, z + 1720), 10, 10, L.ash); w.round(c - 92, c + 92, 28, 66, z + 960, z + 1190, 12, L.blue); L.leg(w.pt(P[2], 58, z + 1330), w.pt(P[2], 58, z + 1700), 9, 9, L.ash); w.round(P[2] - 36, P[2] + 36, 40, 76, z + 1240, z + 1335, 14, L.straw); }); });
  K.item('Phễu thu sàn, nắp thăm gen', () => { b(7000, 7120, 3470, 3590, 3, 6, T.steel, nc); for (let i = 0; i < 5; i++) b(7015, 7105, 3484 + i * 20, 3492 + i * 20, 6, 7, T.dark, nc); rb(7618, 7627, 3335, 3635, 400, 1000, 3, L.white); hole(L.W('x', 7618, -1), 3380, F + 700, 0, 14); });
  });
  // ---- kho: kệ thang gỗ
  K.contact(3, 6412, 7600, 3646, 3911, 0.35); K.contact(3, 7430, 8010, 1350, 3300, 0.4);
  L.group('Kệ thang gỗ 1 200 × 265 × 2 060', () => {
  K.item('Kệ thang gỗ 1 200 × 265 × 2 060, 5 tầng', () => { const X = [6426, 7012, 7598], y0 = 3650, y1 = 3900; for (const x of X) { for (const y of [y0 + 14, y1 - 14]) L.rd(x - 14, x + 14, y - 14, y + 14, F + 3, F + 2060, 5, L.ash); for (let h = 130; h < 2060; h += 215) L.leg([x, y0 + 14, F + h], [x, y1 - 14, F + h], 9, 9, L.ash, 10); } for (const h of [140, 570, 1000, 1430, 1860]) for (const y of [y0 + 4, y0 + 88, y0 + 172]) L.rd(6430, 7594, y, y + 74, F + h, F + h + 18, 4, L.ashH); for (const [a, c] of [[6440, 6998], [7026, 7584]]) L.leg([a, 3908, F + 300], [c, 3908, F + 1300], 5, 5, L.ashEnd, 8); });
  K.item('Giỏ, hộp, khăn trong kho', () => { const y0 = 3662, y1 = 3890; for (const [x, w, h, H] of [[6460, 250, 158, 250], [6735, 250, 158, 250], [7050, 240, 588, 230], [7310, 260, 588, 230], [6460, 250, 1878, 170]]) wick(x, x + w, y0, y1, F + h, F + h + H); for (const [x, w, h, H, m] of [[7050, 255, 158, 260, L.white], [7325, 245, 158, 260, L.blue], [6735, 250, 1878, 150, L.white], [7050, 255, 1448, 190, L.white], [7325, 245, 1448, 190, T.blueLt]]) { rb(x, x + w, y0, y1, h, h + H - 34, 10, m); rb(x - 4, x + w + 4, y0 - 4, y1 + 4, h + H - 34, h + H, 8, m); rb(x + w / 2 - 36, x + w / 2 + 36, y0 - 3, y0, h + H / 2 - 22, h + H / 2 + 14, 1, L.ashEnd); }
    for (const [x, h, n] of [[6460, 588, 4], [6735, 588, 3], [6460, 1018, 4], [6735, 1018, 5], [6460, 1448, 3]]) for (let i = 0; i < n; i++) rb(x + i * 2, x + 235 - i * 3, y0 + 4, y1 - 4, h + i * 56, h + 54 + i * 56, 20, [L.wool(C.linen, 14), L.wool(C.blueL, 18), L.wool(C.blue, 18)][(i + n) % 3]); for (const [x, H, m] of [[7090, 230, L.white], [7185, 230, L.white], [7275, 180, L.butter], [7390, 210, L.white], [7490, 160, L.blue]]) { K.cyl(x, 3780, F + 1018, F + 1018 + H, 40, m); K.cyl(x, 3780, F + 1018 + H, F + 1034 + H, 41, L.ashEnd); } });
  });
  K.contact(3, 6412, 6690, 3010, 3636, 0.3);
  L.group('Tủ thấp dưới cửa sổ 280 × 630 × 900', () => {
  K.item('Tủ thấp dưới cửa sổ 280 × 630 × 900', () => { const x1 = 6690, w = L.W('x', 6670, 1); b(6412, 6670, 3006, 3636, 90, 880, L.white); for (const y of [3050, 3590]) for (const x of [6450, 6640]) L.leg([x, y, F + 3], [x, y, F + 90], 17, 22, L.ash); rb(6409, 6700, 3000, 3642, 880, 902, 6, L.ashH); w.round(3010, 3319, 0, 18, F + 94, F + 876, 4, L.white); w.round(3323, 3632, 0, 18, F + 94, F + 876, 4, L.white); for (const y of [3280, 3362]) hole(w, y, F + 790, 18, 20); });
  K.item('Bàn là, giỏ kẹp', () => { const q = [[6500, 3080], [6610, 3080], [6612, 3150], [6585, 3250], [6555, 3305], [6525, 3250], [6498, 3150]], c = [6555, 3190]; K.ext('z', q, F + 902, F + 912, T.steel); K.ext('z', q.map(([x, y]) => [c[0] + (x - c[0]) * 0.9, c[1] + (y - c[1]) * 0.93]), F + 912, F + 952, L.white); K.tube([[6555, 3105, F + 944], [6555, 3100, F + 1004], [6555, 3150, F + 1020], [6555, 3210, F + 1004], [6555, 3240, F + 949]], 12, L.blueD, { seg: 18 }); K.lathe(6550, 3490, F + 902, [[0, 0], [70, 0], [92, 90], [86, 90], [66, 10], [0, 10]], L.wickerM, 26); });
  });
  // ---- hành lang
  L.textile(3, 'y', 104, 1, 7060, 2060, 640, 940, { peg: 110 }); K.item('Núm gỗ treo vải', () => { L.leg([7060, 104, F + 2168], [7060, 150, F + 2174], 10, 9, L.ash); L.leg([7060, 148, F + 2174], [7060, 162, F + 2176], 15, 13, L.ash); });

  // ---- đèn
  const DL = [['hl3', 6780, 560, 'dl'], ['hl3', 7700, 560, 'dl'], ['gs3', 6080, 1740, 'ip'], ['gs3', 6080, 2480, 'ip'], ['gs3', 7080, 1620, 'ip'], ['gs3', 7330, 3480, 'ip']]; L.downs(DL.map(([, x, y]) => [x, y, F + CLh])); for (const [r, x, y, t] of DL) K.rec(r, t, { x, y });
  K.E.foot(3, 'y', 104, 1, 6800, F + 300); K.rec('hl3', 'strip', { x: 6800, y: 104, txt: 'đèn chân tường 1 W cảm biến, cao 300' });
  K.on('den', () => { b(7960, 7972, 1250, 2590, SHZ - 8, SHZ, M.lamp, nc); b(5420, 6580, 2790, 2800, HD - 3, HD, M.led, nc); }); K.rec('gs3', 'strip', { x: 7966, y: 1920, txt: 'dưới kệ, trên gương 1,3 m, 4 000 K, IP65' }); K.rec('gs3', 'strip', { x: 6000, y: 2795, txt: 'mép hộp trên cửa sổ WC 1,16 m, 2 700 K, IP65' });
  L.bracketLamp(3, 'x', 5504, 1, 3420, 2350, { reach: 220, r: 100, drop: 80 }); K.rec('gs3', 'wall', { x: 5724, y: 3420, txt: 'cầu sữa trong giếng trời Ø200, 5 W 2 700 K, IP65' });
  K.glow('x', 8010, -1, 1235, 2606, 900, SHZ, { k: 0.26, color: '#fff0d8', st }); K.glow('y', 2885, -1, 5410, 6590, 1250, HD, { k: 0.18, st }); K.glow('y', 3816, -1, 5505, 6295, 1200, 2800, { type: 'pool', k: 0.35, st }); K.glow('y', 104, 1, 6700, 7420, 900, CLh, { type: 'cone', k: 0.18, st });
  K.light(7150, 620, F + 2350, { i: 1.1, d: 4.4, color: '#ffe8cc' }); K.light(6080, 1950, F + 2350, { i: 1.2, d: 3.8, color: '#ffeed8' }); K.light(7080, 1900, F + 2250, { i: 1.05, d: 3.8, color: '#ffeed8' }); K.light(6980, 3150, F + 2000, { i: 0.8, d: 3, color: '#ffeed8' });

  K.view(3, 'Bàn giặt, gương', 6830, 2780, [7700, 1700, 1180]);
  K.view(3, 'WC tầng 3', 6500, 1560, [5620, 2560, 1110]);
  K.view(3, 'Kho kệ, máy giặt', 7090, 2050, [6990, 3800, 1010]);
  K.spec({ title: 'Hồ sơ · WC, giặt sấy, kho kệ tầng 3', style: 'Phòng giặt vui mắt: gạch hoa tuyết đan len sau chậu sứ mặt lộ, ron vàng bơ, giàn phơi ròng rọc gỗ; WC một mảng xanh bụi.',
    palette: [['Trắng mềm', C.wall, 'Tường trên gạch, hành lang'], ['Trắng men', '#f5f5f1', 'Gạch 100 × 200'], ['Xanh bụi', C.blue, 'Tường sen, cửa WC, hoa văn'], ['Tần bì sáng', C.ash, 'Kệ kho, kệ trên chậu, khung cửa'], ['Trắng sơn bệt', C.white, 'Tủ giặt, khung cửa sổ, khung kính'], ['Trắng gạch sàn', '#eceae4', 'Sàn 100 × 100'], ['Vàng bơ nhạt', GB, 'Ron gạch trắng, lọ nhỏ']],
    rows: [
      ['Sàn', 'Gạch trắng ngà 100 × 100 mờ, ron 3 (yêu cầu R10, chỗ tắm R11). WC dốc 1,5 % về rãnh 700 × 70 sát tường két; ngạch cửa 24. Khu giặt dốc về phễu 120 × 120 (x 7 060, y 3 530). Hành lang gạch vân gỗ 200 × 1 200, nẹp gỗ 10.'],
      ['Tường', 'WC ốp tới 2 180: tường két và sen gạch men xanh bụi 100 × 100, các mặt khác gạch trắng 100 × 200 nằm ngang, ron vàng bơ. Khu giặt, kho ốp trắng cao 1 200, trên sơn chống ẩm. Sau chậu: gạch hoa tuyết 200 × 200 tới +1 870. Ron màu chọn loại epoxy để không ố.'],
      ['Chống thấm, trần', 'Toàn bộ sàn WC, vén tường 2 000 chỗ tắm, 300 chỗ khác. Trần chống ẩm +2 870, hộp 110 trên cửa sổ WC che lanh tô và ống gió. 2 quạt hút thải ra ngoài mái.'],
      ['Bồn cầu', 'Một khối đặt sàn ≈ 390 × 700 × 745, nắp gỗ, két tựa tường x 5 398, tâm y 2 500, trước bồn còn ≈ 490. Kiểm tra tâm thoát sàn theo mã trước khi đổ sàn.'],
      ['Chỗ tắm', 'Sen cây nhiệt độ y 1 700, đỉnh 2 110, bát Ø240. Vách kính cường lực 8 mm 520 × 2 000 khung trắng tại y 2 060, lối qua ≈ 660. Hốc đồ 380 × 350.'],
      ['Cửa, cửa sổ', 'Cửa WC 700 × 2 100 lõi chống ẩm sơn xanh bụi, khuôn tần bì, bản lề phía y 1 395, mở vào trong. Cửa sổ WC 602 × 800, kho 580 × 1 100: khung trắng, chớp kính mờ, khe mở ≤ 100.'],
      ['Bàn giặt', '1 265 × 590 × 900, tủ sơn trắng núm gỗ, mặt trắng đặc 34. Chậu sứ mặt lộ 508 × 470, sâu ≈ 235, tâm y 1 980. Gương Ø540. Kệ gỗ sâu 220 ở +1 870. Khe 125 cất cầu là. Lối đi trước bàn ≈ 690.'],
      ['Máy giặt + sấy', '2 máy 600 × 600 × 850 xếp chồng, tâm y 2 960, bộ gá đúng hãng, trong tủ trắng 690 × 610 × 2 870. Ổ cắm trong khoang trên. Chừa khe thông gió theo hãng; nên dùng máy sấy bơm nhiệt.'],
      ['Giàn phơi', 'Ròng rọc 1 300 × 460, 5 thanh tần bì, gọng thép sơn trắng, hạ xuống bằng dây có khoá hãm. Bắt vào khung xương gia cường, tải ≤ 15 kg.'],
      ['Kho kệ', 'Kệ thang gỗ 1 200 × 265 × 2 060, 5 tầng nan, neo tường chống đổ. Tủ thấp dưới cửa sổ 280 × 630 × 900. Nắp thăm hộp gen 300 × 600.'],
      ['Giếng trời', '800 × 800, thông tầng, không lối vào, không trồng cây ở tầng này. Vách sơn ngoài trời trắng #eef1f1 trên lớp chống thấm, 6 con chim nhựa gỗ bắt vít.'],
      ['Nước nóng NL3', 'Bình ngang nhỏ trong tủ trắng 715 × 330 trên bồn cầu, đáy +2 042, cánh có lỗ thoáng, tháo được để bảo trì.'],
      ['Đèn, chi phí', '6 downlight 7 W 3 000 K, LED dưới kệ 4 000 K, LED mép hộp WC 2 700 K, cầu sữa trong giếng IP65, đèn chân tường cảm biến. WC tối thiểu IP65 gần chỗ tắm. Mức chi phí ước tính: trung bình.'] ],
    note: '<b>An toàn:</b> RCBO 30 mA riêng cho WC, NL3 và máy giặt sấy; nối đẳng thế; ổ gần chậu có nắp che. Miệng giếng trên sân thượng có mái kính và rào (xem hồ sơ sân thượng). Kính các cửa sổ ra giếng dùng loại mờ. Đèn và chim trong giếng phải với tới được từ cửa sổ kho để bảo trì. Đo lại trước khi đặt đồ.' });
},

// ============================================================ 11 · PHÒNG NGỦ 3: khách, bố mẹ
'11': () => {
  cur = G[3]; LAYER = 'tang3';
  const st = 3, F = K.F(3), CL = K.CL(3), H = CL - F, M = K.M, WH = 1090, Y0 = 3806;
  K.wipe(3, 11000, 13830, 100, 3920, ['tang3']); K.wipe(3, 11060, 11980, 225, 275, ['cua']); K.relight('pn3', 3, 11070, 13818, 100, 3920);
  // ---- vỏ
  K.floor(3, 11030, 13818, 100, 3920, M.floorOak); K.floor(3, 10992, 11030, 226, 1125, M.floorOak);
  const s = (...a) => K.skin(3, ...a), door = [226, 1125, 0, 2180], mist = L.paint('#cddbe1');
  L.walls(() => { s('y', 100, 1, 11270, 13720, 0, H, M.p1); s('y', 200, 1, 11070, 11270, 0, H, M.p1); s('y', 200, 1, 13720, 13818, 0, H, M.p1); }, true);
  L.walls(() => { s('x', 11070, 1, 200, 3820, 0, H, M.p1, [door]); s('x', 11270, 1, 100, 204, 0, H, M.p1); s('x', 13720, -1, 104, 204, 0, H, M.p1); s('x', 13818, -1, 204, 1925, 0, H, M.p1, [[600, 1800, 870, 2170]]); s('y', 3820, -1, 11074, 11273, WH, H, mist); s('x', 11270, 1, 3817, 3916, WH, H, mist); s('y', 3920, -1, 11274, 13225, WH, H, mist); });
  K.on('tuongngan', () => { const m = M.p1.clone(); m.shadowSide = THREE.FrontSide; K.box(13830, 13912, 120, 590, F, CL, m); });
  L.walls(() => { s('y', 3820, -1, 11084, 13216, 0, WH, boardW(), [], 14); s('x', 11070, 1, 1184, 3806, 0, WH, boardW(), [], 14); }); L.ledge(3, 'x', 11070, 1, 1184, 3806, WH, 40, { t: 24 }); L.ledge(3, 'y', 3920, -1, 11074, 13216, WH, 140, { t: 24 });
  L.skirting(3, [['x', 11084, 1, 1184, 3806], ['y', 3806, -1, 11084, 13216], ['y', 104, 1, 11274, 13716], ['x', 11274, 1, 104, 214], ['y', 204, 1, 11130, 11288], ['x', 13814, -1, 204, 1925]]);
  bedDoor(3); winCasing(3, 870, 2170);
  K.wipe(3, 12600, 13150, 3780, 3920, ['dien'], 400, 1000); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'pn3' && LREC[i].t === 'sw2' && LREC[i].f === 'y') LREC.splice(i, 1); RC.pn3.sw -= 2; RC.pn3.so -= 2;
  K.E.el('pn3', 3, 'y', Y0, -1, 12660, 800, 'sw2', 2); K.E.el('pn3', 3, 'y', Y0, -1, 13060, 700, 'so', 2, 146);
  { const o = LREC.find(o => o.r === 'pn3' && o.f === 'x' && o.a === 3300); if (o) mv('pn3', 3, [11060, 11090, 3200, 3400], 850, o.t, o.n, ['x', 11084, 1, 3300, 850, o.t, o.n]); }

  // ---- giường đầu đan sợi giấy
  const bx = 11826, X = 724; K.contact(3, 11150, 12510, 1790, 3760, 0.42);
  K.item('Giường đầu đan sợi giấy 1 448 × 2 060', () => L.at(bx, 3800, F + 3, 0, () => { for (const q of [-1, 1]) { const e = q * (X - 26); L.leg([e, -28, 0], [e, -28, 1064], 26, 22, L.ash, 18); L.ball(e, -28, 1066, 24, L.ash, [1, 1, 0.7]); L.turned([q * (X - 44), -2000, 0], [q * (X - 44), -2000, 220], 32, L.ash); L.rd(q * (X - 16) - 16, q * (X - 16) + 16, -2050, -40, 200, 306, 10, L.ashH); }
    L.rd(-X, X, -2060, -2030, 200, 306, 12, L.ashH); L.leg([-X + 26, -28, 1026], [X - 26, -28, 1026], 19, 19, L.ash, 16); L.leg([-X + 26, -28, 660], [X - 26, -28, 660], 17, 17, L.ash, 16);
    const w = (2 * X - 104) / 4; for (let i = 0; i < 4; i++) { const c = -X + 52 + w * (i + 0.5), h = 332; L.grid(2, 2, (u, v) => [c + (u - 0.5) * (w - 6), -46, 677 + v * h, (u - 0.5) * (w - 6), (v - 0.5) * h], L.dbl(L.cord(w))); L.grid(2, 2, (u, v) => [c + (u - 0.5) * (w - 6), -12, 677 + v * h, (u - 0.5) * (w - 6), (v - 0.5) * h], L.dbl(L.cord(w))); if (i) L.leg([c - w / 2, -28, 660], [c - w / 2, -28, 1026], 11, 11, L.ash); }
    K.box(-X + 40, X - 40, -2020, -70, 256, 286, L.ashEnd, nc); L.rd(-X + 30, X - 30, -2024, -72, 284, 492, 44, L.wool(C.linen, 14)); }));
  K.item('Chăn ga vải trắng, chăn chần xanh nhạt', () => { const a = bx - X + 44, c = bx + X - 34; L.cover(a, c, 1784, 3150, F + 520, 200, L.dbl(L.wool('#f3f1ec', 14)), { amp: 11, side: 26 }); L.cover(a, c, 2960, 3210, F + 531, 180, L.stripe(C.blue, 34, '#f3f1ec', 0.16), { foot: false, ny: 8, side: 33, amp: 8 });
    const q = L.dbl(L.wool(C.blueL, 22)); L.grid(56, 26, (u, v) => { const W = c - a, d = 270, A = u * (W + d) - W / 2, o = Math.max(0, Math.abs(A) - W / 2), y = 1830 + v * 620, pu = Math.abs(Math.sin(A / 155 * Math.PI)) * Math.abs(Math.sin(v * 4 * Math.PI)), g = 1 - Math.exp(-o / 28); return [(a + c) / 2 + Math.sign(A) * (Math.min(Math.abs(A), W / 2) + g * (A < 0 ? 18 : 31) + (o && A > 0 ? pu * 7 : 0)), y, F + 530 - (1 - Math.min(W / 2 - Math.min(Math.abs(A), W / 2), 90) / 90) ** 2 * 16 - o + (o ? 0 : 6 + pu * 15), A, y]; }, q); });
  K.item('Gối', () => { const wh = L.dbl(L.wool(C.linen, 14)); for (const [x, a] of [[11490, 0.03], [12165, -0.04]]) { L.pillow(x, 3650, F + 645, 620, 360, 160, 1.05, L.stripe(C.blue, 34, '#f3f1ec', 0.16), a); L.pillow(x + 6, 3490, F + 598, 640, 400, 160, 0.55, wh, -a); } L.pillow(11830, 3330, F + 590, 500, 270, 120, 0.7, L.dbl(L.wool('#dfddd6', 26)), 0.05); });

  // ---- vòng cành khô trên giường: nhẹ, không khung
  K.item('Vòng gỗ cành khuynh diệp Ø460', () => { const m = add(new THREE.TorusGeometry(230 * S, 7 * S, 8, 64), L.ash); m.position.copy(V3([bx, 3900, F + 1720])); L.leg([bx, 3916, F + 1956], [bx, 3876, F + 1960], 9, 9, L.ash); });
  { const it = [], up = new THREE.Vector3(0, 1, 0); for (let i = 0; i < 54; i++) { const t = Math.PI * (0.82 + 0.92 * i / 53), side = i % 2 ? 1 : -1, r = 230 + side * 16, d = new THREE.Vector3(Math.cos(t + side * 0.6) * side + 0.5 * -Math.sin(t), Math.sin(t + side * 0.6) * side + 0.5 * Math.cos(t), K.R(-0.15, 0.1)).normalize(); it.push({ p: [bx + Math.cos(t) * r, 3890 - K.R(0, 14), F + 1720 + Math.sin(t) * r], s: [30, 58, 6], q: new THREE.Quaternion().setFromUnitVectors(up, d), c: K.hsl(K.R(0.4, 0.5), 0.15, K.R(0.42, 0.6)) }); } K.inst(new THREE.SphereGeometry(0.5, 6, 5), M.leaf, it); }
  K.on('den', () => L.group('Hai đèn đọc', () => { for (const [a, d] of [[11360, 1], [12292, -1]]) L.readLamp(3, 'y', 3916, -1, a, 1330, { side: d }); })); for (const a of [11360, 12292]) K.rec('pn3', 'read', { f: 'y', c: 3920, a, h: 1330 });

  // ---- bàn tròn đầu giường, đèn bàn
  L.table(12850, 3560, 3, { r: 215, h: 540, top: L.ashH, lip: true, splay: 30, name: 'Bàn tròn đầu giường Ø430 × 540' });
  K.on('den', () => K.item('Đèn bàn chân gỗ tiện, chao vải', () => { const x = 12900, y = 3620, z = F + 543; K.lathe(x, y, z, [[0, 0], [62, 0], [64, 12], [30, 24], [20, 50], [42, 92], [46, 130], [24, 176], [12, 200], [12, 250], [0, 250]], L.ash, 28); K.cyl(x, y, z + 215, z + 400, 125, L.paper, { r2: 84, seg: 40, cast: false, open: true }); K.cyl(x, y, z + 396, z + 400, 83, L.paper, nc); K.cyl(x, y, z + 218, z + 221, 112, M.lamp, nc); })); K.rec('pn3', 'table', { x: 12900, y: 3620, txt: 'đèn đầu giường chân gỗ, chao vải, 6 W 2 700 K' });
  K.item('Sách, cốc, bình trên gờ', () => { const z = F + 543, g = F + WH + 24; L.books(12690, 3440, z, [[170, 125, 22, L.blueD], [158, 118, 16, L.white]]); L.vase(12640, 3856, g, 'round', 0.95, L.white); L.house(13040, 3856, g, 62, 124, 44, L.white); L.house(13108, 3856, g, 52, 88, 40, L.blue); L.candle(12960, 3856, g, 120); }); L.sprig(12640, 3856, F + WH + 24 + 148, 380, { n: 4 });

  // ---- tủ áo: cánh lùa trắng ô pa nô, núm gỗ
  K.contact(3, 13230, 13800, 1930, 3910, 0.36);
  K.item('Tủ áo cánh lùa ô pa nô trắng 1 995 × 600', () => { const top = CL - 3; K.box(13268, 13816, 1947, 3818, F + 3, top, L.white); K.box(13268, 13718, 3818, 3916, F + 3, top, L.white); K.box(13218, 13816, 1925, 1947, F + 3, top, L.ash); K.box(13218, 13268, 1947, 3916, top - 48, top, L.ashH); K.box(13224, 13268, 1947, 3804, F + 3, F + 40, L.ash);
    const MIST = K.std({ color: '#cddbe1', roughness: 0.6 }), lf = (x, a, c, ka) => { const z0 = F + 44, z1 = top - 52, t = 72, w = L.W('x', x, -1); K.box(x + 11, x + 19, a + 10, c - 10, z0 + 10, z1 - 10, MIST); for (const [p, q] of [[a, a + t], [c - t, c], [(a + c) / 2 - t / 2, (a + c) / 2 + t / 2]]) K.box(x, x + 20, p, q, z0, z1, L.white); for (const [p, q] of [[z0, z0 + 110], [F + 940, F + 1030], [F + 2080, F + 2170], [z1 - 80, z1]]) for (const [m, n] of [[a + t, (a + c) / 2 - t / 2], [(a + c) / 2 + t / 2, c - t]]) K.box(x, x + 20, m, n, p, q, L.white); L.leg(w.pt(ka, 0, F + 985), w.pt(ka, 12, F + 985), 9, 11, L.ashEnd); L.leg(w.pt(ka, 11, F + 985), w.pt(ka, 26, F + 985), 22, 19, L.ashEnd, 22); };
    lf(13222, 1949, 2920, 1985); lf(13245, 2850, 3803, 3766); });

  // ---- bàn viết chân tiện, ghế chữ Y
  L.table(13562, 1066, 3, { w: 496, d: 1700, h: 750, t: 26, splay: 20, name: 'Bàn viết chân tiện 1 700 × 496 × 750' });
  K.item('Hai ngăn kéo mỏng', () => { const w = L.W('x', 13396, -1); for (const [a, c] of [[640, 1060], [1072, 1492]]) { K.box(13396, 13740, a, c, F + 662, F + 727, L.ash); w.round(a + 2, c - 2, 0, 18, F + 660, F + 725, 4, L.white); L.leg(w.pt((a + c) / 2, 17, F + 692), w.pt((a + c) / 2, 42, F + 692), 8, 14, L.ashEnd, 16); } });
  L.wishbone(13130, 1080, 262, 3, { cushion: '#e9e4d8' });
  K.item('Đồ trên bàn viết', () => { const z = F + 753; L.vase(13700, 380, z, 'jug', 1.05, L.white); L.rd(13430, 13610, 960, 1190, z, z + 16, 3, L.blue); L.leg([13470, 1000, z + 20], [13560, 1130, z + 20], 4, 4, L.coal, 8); L.books(13640, 520, z, [[150, 190, 24, L.white], [140, 180, 18, L.blueD]]); L.rd(13640, 13780, 1690, 1850, z, z + 12, 5, L.white); K.lathe(13710, 1770, z + 12, [[0, 0], [28, 0], [36, 10], [37, 76], [33, 76], [31, 10], [0, 8]], L.stoneware, 22); }); L.sprig(13700, 380, F + 753 + 190, 330, { n: 3 });
  armLamp(13690, 1560, F + 753, 35, L.white); K.rec('pn3', 'table', { x: 13620, y: 1390, txt: 'đèn bàn tay đòn trắng 7 W 3 000 K' });

  // ---- rèm vải mộc trên thanh gỗ + voan lửng
  L.rod('y', 470, 1900, 13748, F + 2360, { stand: 64, wall: 1, rings: [[510, 720, 6], [1660, 1870, 6]] });
  K.item('Rèm vải mộc cản sáng, voan lửng', () => { const m = L.dbl(L.wool('#e4e2db', 18)); L.curtain('y', 500, 730, 13748, F + 775, F + 2342, { mat: m, amp: 26, wl: 46 }); L.curtain('y', 1650, 1885, 13748, F + 775, F + 2342, { mat: m, amp: 26, wl: 47 }); L.curtain('y', 612, 1788, 13794, F + 884, F + 1520, { amp: 9, wl: 70 }); L.leg([13794, 600, F + 1524], [13794, 1800, F + 1524], 6, 6, L.ash, 10); });

  // ---- băng ghế để vali, thanh móc
  L.bench(3, 'y', 104, 1, 12030, 12830, 380, { h: 450, gap0: 18, cushion: C.wool });
  L.group('Thanh móc, áo choàng, mũ', () => { const w = L.W('y', 104, 1), P = L.pegRail(3, 'y', 104, 1, 12030, 12830, 1700, { step: 175 }), z = F + 1700; K.item('Mũ, túi, khăn', () => { const a = P[1]; L.leg(w.pt(a, 40, z - 110), w.pt(a, 50, z - 110), 160, 160, L.straw, 36); L.leg(w.pt(a, 50, z - 110), w.pt(a, 128, z - 110), 86, 72, L.straw, 28); L.leg(w.pt(a, 52, z - 110), w.pt(a, 70, z - 110), 89, 87, L.blueD, 28); towel(w, P[3] - 30, z - 8, 210, 820, L.stripe(C.blue, 34, '#f3f1ec', 0.16), 26); }); });
  K.item('Chăn dự phòng, gối băng ghế', () => { for (const [i, m] of [L.wool(C.blueL, 22), L.wool(C.linen, 14), L.wool(C.butter)].entries()) L.rd(12480 + i * 6, 12800 - i * 6, 150, 440 - i * 4, F + 453 + i * 52, F + 503 + i * 52, 22, m); L.pillow(12230, 260, F + 640, 400, 380, 130, -1.25, L.check(C.blueD, 70), 0.08); });
  L.basket(12180, 300, 3, { r: 130, h: 230, fill: L.wool('#e4e2db', 24) });
  L.group('Tranh nhỏ', () => L.print(3, 'y', 104, 1, 12960, 13290, 1370, 1830, 'leaf'));
  { const z = L.pot(13110, 330, 3, { r: 120, h: 220, stand: 170 }); K.plant(13110, 330, z, { h: 620, r: 220, kind: 'fine', n: 80, hue: [0.27, 0.36], l: [0.24, 0.42] }); }
  acUnit(3, 12380, 13180, 2380);
  L.rug(3, 11700, 13060, 780, 1640, 'border', { bg: '#e6e6e2', c1: C.blue });

  // ---- đèn
  L.paperLamp(12380, 1240, F + 2330, { st: 3, r: 285, k: 0.42 }); K.rec('pn3', 'pendant', { x: 12380, y: 1240, txt: 'đèn giấy dáng đĩa Ø570, đáy ≈ +2 210, 12 W 2 700 K' });
  const DL = [[11700, 640, CL], [12860, 2550, CL], [13420, 1010, CL]]; L.downs(DL); for (const [x, y] of DL) K.rec('pn3', 'dl', { x, y });
  K.E.foot(3, 'x', 11084, 1, 1450, F + 250); K.rec('pn3', 'strip', { x: 11084, y: 1450, txt: 'đèn ngủ cảm biến 1 W' });
  K.glow('z', CL, -1, 11650, 13110, 510, 1970, { type: 'pool', k: 0.2 }); K.glow('y', 3914, -1, 12450, 13215, WH + 24, 2000, { type: 'pool', k: 0.22, st }); K.glow('y', Y0, -1, 12560, 13216, 500, 1090, { type: 'pool', k: 0.35, st }); for (const a of [11395, 12257]) K.glow('y', 3912, -1, a - 300, a + 300, WH + 24, 1300, { type: 'cone', k: 0.2, st }); K.glow('z', F + 755, 1, 13330, 13800, 1130, 1680, { type: 'pool', k: 0.3, st, color: '#fff0dc' });
  K.light(12380, 1300, F + 2050, { i: 1.35, d: 5.4, color: '#ffe6c8' }); K.light(12880, 3480, F + 1000, { i: 0.7, d: 3 }); K.light(13540, 1380, F + 1080, { i: 0.45, d: 2, color: '#ffeacb' }); K.light(11950, 2900, F + 2150, { i: 1.05, d: 4, color: '#ffe6c8' });

  K.view(3, 'Nhìn về đầu giường', 12640, 820, [11980, 3700, 960]);
  K.view(3, 'Bàn bên cửa sổ', 11650, 1500, [13700, 1050, 1150]);
  K.view(3, 'Băng ghế, cửa phòng', 12890, 2900, [12200, 100, 1100]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 3', style: 'Phòng khách ngủ và bố mẹ: ván trắng thấp, tường xanh sương, giường đầu đan sợi giấy, băng ghế để vali. Yên, sáng, ít đồ.',
    palette: [['Trắng mềm', C.wall, 'Ba mặt tường, trần'], ['Trắng sơn bệt', C.white, 'Ván soi cao 1 090, cánh tủ áo, len chân'], ['Xanh sương nhạt', '#cddbe1', 'Tường đầu và ô pa nô tủ áo, phía giường phía trên ván'], ['Tần bì sáng', C.ash, 'Giường, bàn, ghế, cửa, gờ'], ['Bạch dương nhạt', C.floor, 'Sàn'], ['Xanh bụi nhạt', C.blueL, 'Chăn chần'], ['Sợi giấy', '#d9c69d', 'Ô đan đầu giường, mặt ghế']],
    rows: [
      ['Sàn', 'Ván bạch dương quét trắng 140 × 1 400, chạy dọc nhà; nẹp gỗ 12 ở ngưỡng cửa.'],
      ['Tường', 'Trắng mềm #f5f6f3. Tường đầu giường và cạnh giường ốp ván soi rãnh MDF chống ẩm sơn trắng cao 1 090; trên đầu giường sơn xanh sương #cddbe1, phối theo mẫu.'],
      ['Gờ đầu giường', 'Gờ tần bì 24, mặt +1 114, tận dụng hốc 100 giữa hai cột, để bình và nến LED phía ngoài giường.'],
      ['Trần, len chân', 'Trần phẳng +2 870, không giật cấp. Len trắng 90 × 14.'],
      ['Giường', 'Nệm 1 400 × 2 000 × 210, phủ bì 1 448 × 2 060, mặt chăn ≈ +525 vừa tầm người lớn tuổi. Đầu giường cao 1 090, bốn ô đan sợi giấy, gầm hở 200.'],
      ['Đầu giường', 'Bàn tròn Ø430 × 540 có gờ khay. Đèn bàn chân tiện chao vải. Công tắc +800, ổ đôi +700 trong tầm tay.'],
      ['Tủ áo', '1 990 × 600, kịch trần. Hai cánh lùa sơn trắng chia ô pa nô, viền tần bì, núm gỗ Ø44. Lòng treo ≈ 540.'],
      ['Bàn, ghế', 'Bàn viết 1 700 × 496 × 750, bốn chân tiện, hai ngăn kéo mỏng. Ghế chữ Y mặt đan sợi giấy có nệm mỏng, ngồi ≈ 480.'],
      ['Băng ghế', '800 × 380 × 450, vừa một vali cabin; thanh 5 núm phía trên treo áo, mũ. Từ mép ghế tới chân giường ≈ 1 260.'],
      ['Cửa, cửa sổ', 'Cánh tần bì hai ô lõm, tay gạt gỗ dễ bấm. Cửa sổ 1 200 × 1 300: rèm vải mộc cản sáng ≥ 95 % trên thanh gỗ, voan lửng +884 → +1 520 giữ kín đáo.'],
      ['Thảm', 'Len dệt phẳng 1 360 × 860 viền xanh, dán lót chống trượt vì phòng có người lớn tuổi.'],
      ['Đèn', 'Đèn giấy dáng đĩa Ø570 12 W 2 700 K; đèn đầu giường 6 W; 2 đèn đọc 3 W; đèn bàn 7 W; 3 downlight 7 W 3 000 K; đèn ngủ cảm biến 1 W. CRI ≥ 90, IP20.'],
      ['Bảo trì, chi phí', 'Hút bụi ô đan mỗi tháng, tránh ướt; giặt chăn chần 3 tháng/lần. Mức chi phí ước tính: trung bình.'] ],
    note: 'Điều hoà trên tường A thổi dọc lối đi, không thổi thẳng đầu giường. Bậu cửa sổ ≈ 870 có bàn phía dưới: dùng kính dán an toàn, chốt giới hạn độ mở 100 mm. Đo lại sau khi trát rồi mới đặt đồ gỗ.', replaces: [] });
},
};
})()
