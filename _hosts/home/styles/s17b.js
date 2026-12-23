{
// KIỂU 17 · BAUHAUS · phần b: 06 WC tầng 2 (vàng) · 07 phòng ngủ 2 (đỏ) · 09 làm việc (vàng, lưới ô) · 10 WC, giặt tầng 3 (xanh) · 11 phòng ngủ 3 (xám dệt)
// _b = đồ nghề dùng chung của năm khu này (không phải phòng)
_b: () => STY.rooms.__h ??= (() => {
  const L = STY.lib, M = K.M, nc = { cast: false }, H = {};
  H.scaleX = (ms, cx, k) => ms.forEach(m => { m.scale.x *= k; m.position.x = m.position.x * k + cx * S * (1 - k); });
  Object.defineProperty(H, 'cer', { get: () => H._c ??= (() => { const m = M.ceramicW.clone(); m.side = THREE.DoubleSide; return m; })() });
  // co lá cho nằm gọn trong hộp
  H.fit = (m, x0, x1, y0, y1) => { const a = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), v = new THREE.Vector3(), ok = () => [[0, 1], [0.5, 0.5], [-0.5, 0.5]].every(([u, w]) => { v.set(u * s.x, w * s.y, 0).applyQuaternion(q).add(p).divideScalar(S); return v.x > x0 && v.x < x1 && v.z > y0 && v.z < y1; });
    for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, a); a.decompose(p, q, s); p.x = Math.min(x1 - 20, Math.max(x0 + 20, p.x / S)) * S; p.z = Math.min(y1 - 20, Math.max(y0 + 20, p.z / S)) * S; let k = 0; while (!ok() && k++ < 14) s.multiplyScalar(0.85); m.setMatrixAt(i, a.compose(p, q, s)); } m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); m.computeBoundingBox(); return m; };
  // bồn cầu một khối đặt sàn 386 × 700 × 700, men trắng, nắp đen. Toạ độ mẫu: tâm x 6 000, lưng y 1 240; R0 đổi sang vị trí thật
  H.toilet = (F, R0 = p => p, flip = false) => K.item('Bồn cầu một khối đặt sàn, nắp đen', () => { const C = H.cer, W = H._w ??= (() => { const m = M.walnutH.clone(); m.side = THREE.DoubleSide; m.roughness = 0.35; return m; })();
    const loft = (secs, mat) => { const pos = [], idx = [], n = secs[0].length, ad = p => { const v = V3(R0(p)); pos.push(v.x, v.y, v.z); }, tri = (a, b, c) => flip ? idx.push(a, b, c) : idx.push(a, c, b); secs.forEach(q => q.forEach(ad)); for (let i = 0; i < secs.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; tri(a, b, a + n); tri(b, b + n, a + n); }
      const q = secs[secs.length - 1], m = secs.length * n; let cx = 0, cy = 0; q.forEach(p => { cx += p[0] / n; cy += p[1] / n; }); q.forEach(ad); ad([cx, cy, q[0][2]]); for (let j = 0; j < n; j++) tri(m + j, m + (j + 1) % n, m + n);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return K.uv(add(g, mat)); };
    const egg = (w, y0, y1, h, wb = w * 0.8, n = 40) => [...Array(n)].map((_, i) => { const a = i / n * 2 * Math.PI, c = Math.cos(a), q = Math.sin(a), ym = y0 + (y1 - y0) * 0.45; return q >= 0 ? [6000 + w * c, ym + (y1 - ym) * q, F + h] : [6000 + (wb + (w - wb) * (1 + q)) * Math.sign(c) * Math.abs(c) ** 0.45, ym + (ym - y0) * -(Math.abs(q) ** 0.7), F + h]; });
    const rr = (w, y0, y1, h, e = 70) => { const P = []; for (const [cx, cy, a0] of [[6000 + w - e, y1 - e, 0], [6000 - w + e, y1 - e, 90], [6000 - w + e, y0 + e, 180], [6000 + w - e, y0 + e, 270]]) for (let k = 0; k <= 7; k++) { const a = (a0 + k * 90 / 7) * Math.PI / 180; P.push([cx + e * Math.cos(a), cy + e * Math.sin(a), F + h]); } return P; };
    loft([egg(118, 1262, 1830, 3), egg(122, 1262, 1838, 30), egg(130, 1262, 1860, 130), egg(158, 1262, 1905, 270), egg(178, 1262, 1932, 350), egg(183, 1262, 1938, 380), egg(180, 1264, 1935, 392)], C);
    loft([rr(140, 1242, 1420, 3), rr(150, 1242, 1424, 250), rr(180, 1242, 1428, 400), rr(190, 1242, 1426, 480), rr(190, 1242, 1420, 664)], C); loft([rr(193, 1240, 1424, 668), rr(193, 1240, 1424, 686), rr(182, 1250, 1414, 700, 62)], C);
    loft([egg(181, 1446, 1936, 395, 165), egg(181, 1446, 1936, 408, 165)], W); loft([egg(179, 1448, 1934, 411, 163), egg(182, 1445, 1937, 417, 165), egg(179, 1448, 1934, 430, 163), egg(166, 1462, 1918, 437, 150)], W);
    for (const x of [5930, 6070]) { const p = R0([x, 1440, 0]); K.cyl(p[0], p[1], F + 396, F + 425, 12, M.brass, { seg: 14 }); } const p = R0([6000, 1331, 0]); K.cyl(p[0], p[1], F + 699, F + 707, 30, M.brass); });
  H.soil = L.soil;
  H.towel = (x0, x1, y0, y1, z0, z1, col) => L.round(x0, x1, y0, y1, z0, z1, 11, L.fab(col, 16));
  H.disc = (x, y, z0, r, t, m) => { const o = K.cyl(0, 0, 0, t, r, m, { seg: 40 }); o.rotation.x = Math.PI / 2; o.position.copy(V3([x, y + t / 2, z0])); return o; };   // đĩa dựng, mặt nhìn ±y (cục bộ)
  H.ac = (st, x0, x1, y0, z0, z1) => K.item('Điều hoà treo tường', () => { L.round(x0, x1, y0, y0 + 196, z0, z1, 14, L.lac('trang')); K.box(x0 + 40, x1 - 40, y0 + 120, y0 + 190, z0 - 3, z0 + 5, L.lac('den'), nc); });
  // chai trụ có vòi bơm mạ
  H.pump = (x, y, z, h, col) => { L.cap(x, y, z, z + h, 32, L.lac(col), 24); L.cap(x, y, z + h, z + h + 6, 33, L.lac('den'), 24); K.cyl(x, y, z + h, z + h + 34, 5, L.chrome, { seg: 10 }); K.bar([x, y, z + h + 32], [x - 38, y, z + h + 32], 8, 8, L.chrome); };
  // ống sữa đứng trên tường: a = [vị trí…], từ z0 đến z1
  H.vline = (f, c, d, as, z0, z1) => L.lampItem('Đèn ống sữa đứng', () => as.forEach(a => L.onWall(f, c, d, a, 0, () => { L.rod([0, 52, z0 + 20], [0, 52, z1 - 20], 19, L.opal); for (const [p, q] of [[z0, z0 + 44], [z1 - 44, z1]]) L.rod([0, 52, p], [0, 52, q], 23); for (const z of [z0 + 22, z1 - 22]) L.rod([0, 0, z], [0, 52, z], 7); })));
  // khung + bậu cửa sổ sau nhà (x 13 818, ô y 600 → 1 800, +870 → +2 180)
  H.window = st => K.on('cua', () => K.item('Bậu đen và khung cửa sổ', () => { const F = K.F(st), m = L.lac('den'); K.box(13780, 13858, 560, 1840, F + 846, F + 872, m); for (const y of [566, 1800]) K.box(13802, 13818, y, y + 34, F + 872, F + 2214, m); K.box(13802, 13818, 600, 1800, F + 2180, F + 2214, m); }));
  // khuôn cửa đen phẳng cho phòng sau (tường trục 5, ô y 226 → 1 125)
  // gộp lưới các món nhỏ cùng vật liệu vào món chính (nhẹ máy): H.pack([[tên món, [đầu tên các món gộp]]…]), gọi sau L.done()
  H.pack = gs => gs.forEach(([name, ps]) => { const by = new Map(); for (const o of [...cur.children]) { if (!o.isMesh || o.isInstancedMesh || o.material.transparent || wallA.includes(o) || o.userData.item?.split('-')[0] !== K.id || !ps.some(p => o.userData.name?.startsWith(p))) continue; const k = o.material.uuid + o.castShadow + o.userData.layer; (by.get(k) || by.set(k, []).get(k)).push(o); }
    let id; for (const l of by.values()) { id ??= l[0].userData.item; const a = l[0]; if (l.length > 1) { const g = mergeGeometries(l.map(m => { m.updateMatrix(); return m.geometry.clone().applyMatrix4(m.matrix); })); a.geometry = g; a.position.set(0, 0, 0); a.quaternion.identity(); a.scale.set(1, 1, 1); a.updateMatrix(); l.slice(1).forEach(m => m.removeFromParent()); } a.userData.item = id; a.userData.name = name; } });
  return H; })(),

// ================================================================ 06 · KHỐI WC TẦNG 2 + HÀNH LANG · màu của khu: VÀNG
'06': () => {
  cur = G[2]; LAYER = 'tang2'; const L = STY.lib, H = STY.rooms._b(), M = K.M, F = K.F(2), CH = K.CL(2) - F, LC = CH - 120, nc = { cast: false }, CER = H.cer, DARK = L.teakD, DEN = L.lac('den'), TR = L.lac('trang'), VA = L.lac('vang'), re = () => { cur = G[2]; LAYER = 'tang2'; };
  const mv = (r, t, n = 1) => { RC[r][t] -= n; };
  // ---- dọn đồ, đèn, điện cũ (như r06)
  K.wipe(2, 5500, 6500, 1230, 2695, ['tang2', 'cua'], -200, 1300); K.wipe(2, 6600, 8020, 1230, 2695, ['tang2']);
  K.wipe(2, 5500, 8020, 2790, 3920, ['tang2']); K.wipe(2, 6600, 7400, 2690, 2790, ['cua']); K.wipe(2, 5590, 6210, 2700, 2790, ['cua']);
  K.relight('wc2', 2, 5500, 8020, 1230, 3920); K.wipe(2, 6350, 7950, 90, 1130, ['den']);
  { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === 'hl2' && !['sw', 'sw2'].includes(o.t) && o.x < 7950) { LREC.splice(i, 1); n++; } } if (n) mv('hl2', 'den', n + 1); }
  if (K.wipe(2, 7250, 7350, 95, 125, ['dien'], 300, 400)) mv('hl2', 'so'); if (K.wipe(2, 8000, 8025, 3000, 3100, ['dien'], 1900, 2100)) mv('wc2', 'hv');
  if (K.wipe(2, 7550, 7650, 2675, 2700, ['dien'], 1200, 1400)) { mv('wc2', 'sw', 2); const i = LREC.findIndex(o => o.r === 'wc2' && o.t === 'sw' && o.c === 2695); if (i >= 0) LREC.splice(i, 1); }
  re();
  // ---- vật liệu
  const VG = L.tiles('vang', { w: 100, joint: 3, grout: '#f4f2e6', n: 8, z0: F }), TRG = L.tiles('#f6f6f3', { w: 100, joint: 3, grout: '#a4a9ab', n: 8, z0: F }), SL = K.std({ color: '#2a2b2d', roughness: 0.4 }), P3 = K.mineral('#c6cacb');
  const GEO = L.tiles('#f6f6f3', { w: 200, joint: 4, grout: '#2a2b2d', n: 6, m: 14, z0: F, dots: [[1, 1, 'den', 't', 'trang'], [2, 1, 'den', 't', 'trang'], [4, 2, 'vang'], [4, 3, 'vang', 'q', 'trang'], [2, 5, 'den'], [2, 6, 'trang', 'q', 'den'], [3, 6, 'vang', 'o', 'den'], [0, 8, 'vang', 't', 'trang'], [1, 8, 'vang'], [4, 9, 'den', 'q', 'trang'], [5, 9, 'den'], [2, 11, 'vang', 'q', 'trang'], [5, 12, 'den', 'o'], [0, 4, 'xam'], [5, 6, 'xam'], [3, 0, 'xam'], [1, 12, 'xam']] });
  // ---- SÀN
  K.floor(2, 6350, 8120, 100, 1130, M.floorT1); K.floor(2, 6262, 6350, 220, 1040, M.floorT1); K.floor(2, 6600, 8020, 1130, 2695, M.floorWet); K.floor(2, 5500, 6600, 1230, 2695, M.floorWet);
  K.on('san', () => K.item('Dốc khu tắm, ngạch cửa, dải vàng', () => { K.box(6600, 7400, 1127, 1133, F, F + 4.5, L.chrome, nc); K.box(6980, 7080, 1133, 2695, F, F + 4, VG, nc); K.ext('x', [[2795, F], [2795, F + 19], [3825, F + 3], [3920, F + 3], [3920, F]], 6350, 8020, M.floorWet, [], nc); K.box(6649, 7349, 2695, 2797, F, F + 21, SL, nc); }));
  // ---- TƯỜNG
  L.walls(2, [
    ['y', 100, 1, 6350, 7820, 0, CH, M.p1], ['x', 7820, -1, 100, 200, 0, CH, M.p1], ['y', 200, 1, 7820, 8120, 0, CH, M.p1],
    ['x', 6350, 1, 100, 1130, 0, CH, M.p1, [[220, 1040, 0, 2180]]], ['y', 1130, -1, 6350, 6600, 0, CH, M.p1], ['y', 1130, -1, 7400, 8120, 0, CH, M.p1], ['x', 8120, 1, 1126, 1270, 0, CH, M.p1]]);
  const s = (...a) => K.skin(2, ...a);
  K.on('tuongngan', () => K.item('Gạch và sơn khối WC', () => {
    K.box(8020, 8120, 1230, 1270, F - 20, F + CH, M.p1, nc);
    s('x', 6600, 1, 1230, 2695, 0, CH, M.p1, [[1894, 2596, 0, 2180]]); s('y', 2695, -1, 6600, 7420, 0, CH, M.p1, [[6649, 7349, 0, 2180]]); s('y', 1230, 1, 7400, 8020, 0, CH, M.p1);
    s('x', 8020, -1, 1230, 2620, 0, CH, VG, [], 8);                                          // mảng vàng sau chậu
    s('y', 1230, 1, 5500, 6500, 0, CH, VG, [], 8); for (const [f, c, d, a0, a1, h] of [['x', 5500, 1, 1230, 2695, []], ['x', 6500, -1, 1230, 2695, [[1894, 2596, 0, 2180]]], ['y', 2695, -1, 5500, 6500, [[5600, 6200, 1380, 2180]]]]) { s(f, c, d, a0, a1, 0, 1200, TRG, h, 8); s(f, c, d, a0, a1, 1200, 1216, L.paint('den'), h, 8); s(f, c, d, a0, a1, 1216, CH, M.p1, h); }
    s('y', 3920, -1, 6300, 7620, 0, CH, GEO, [], 8); s('x', 8020, -1, 2795, 3375, 0, 2250, TRG, [], 8); s('y', 2795, 1, 6300, 8020, 0, CH, TRG, [[6649, 7349, 0, 2180]], 4);
    s('y', 2795, 1, 5500, 6300, 0, CH, P3, [[5600, 6200, 1380, 2180]]); s('x', 5500, 1, 2795, 3820, 0, CH, M.p1); s('y', 3920, -1, 5600, 6300, 0, CH, P3); s('y', 3820, -1, 5500, 5600, 0, CH, P3); s('x', 5600, 1, 3820, 3920, 0, CH, P3);
    K.box(7620, 8020, 3375, 3920, F, F + CH, TRG, nc); K.box(7612, 7620, 3367, 3920, F, F + CH, TRG, nc); K.box(7612, 8020, 3367, 3375, F, F + CH, TRG, nc); K.box(7620, 8020, 2799, 3367, F + 2250, F + CH, TRG, nc);
    // má 75 đầu bàn lavabo, hốc chữ nhật 300 chia ba
    K.ext('y', [[7420, F], [8020, F], [8020, F + CH], [7420, F + CH]], 2620, 2695, M.p1, [[[7570, F + 920], [7870, F + 920], [7870, F + 2180], [7570, F + 2180]]], nc); K.box(7560, 7880, 2686, 2694, F + 900, F + 2200, L.paint('den'), nc);
    K.box(6600, 7400, 1126, 1234, F + 2400, F + CH, M.p1, nc);
    K.box(6649, 6653, 2691, 2799, F + 21, F + 2180, TRG, nc); K.box(7345, 7349, 2691, 2799, F + 21, F + 2180, TRG, nc); K.box(6649, 7349, 2691, 2799, F + 2176, F + 2180, TRG, nc);
  }));
  K.ceil(2, 6600, 8012, 1230, 2695, 120); K.ceil(2, 6340, 7612, 2795, 3912, 120);
  // ---- KHUNG, CỬA, LEN
  K.on('cua', () => K.item('Khung cổng vàng vào lavabo', () => { for (const [a, b, u, v] of [[6600, 6614, F + 3, F + 2400], [7386, 7400, F + 3, F + 2400], [6614, 7386, F + 2386, F + 2400]]) K.box(a, b, 1112, 1248, u, v, VA); for (const [a, b, u, v] of [[6556, 6600, F + 3, F + 2444], [7400, 7444, F + 3, F + 2444], [6600, 7400, F + 2400, F + 2444]]) K.box(a, b, 1112, 1126, u, v, DEN); }));
  K.on('cua', () => {
    K.item('Cửa WC 700, ba ô kính vuông', () => {
      for (const [a, b] of [[1894, 1914], [2576, 2596]]) K.box(6494, 6606, a, b, F + 3, F + 2180, DEN); K.box(6494, 6606, 1894, 2596, F + 2160, F + 2180, DEN);
      K.box(6505, 6545, 1917, 2573, F + 10, F + 2157, TR); for (const [c, d] of [[6545, 1], [6505, -1]]) L.onWall('x', c, d, 2245, 0, () => { K.box(-328, 328, 0, 4, F + 10, F + 210, DEN); for (let i = 0; i < 3; i++) { K.box(-82, 82, 0, 5, F + 1360 + i * 200 - 82, F + 1360 + i * 200 + 82, DEN); K.box(-72, 72, 5, 8, F + 1360 + i * 200 - 72, F + 1360 + i * 200 + 72, L.opal, nc); } });
      for (const [c, d] of [[6545, 1], [6505, -1]]) L.onWall('x', c, d, 1990, F + 1000, () => { K.box(-62, 62, 0, 5, -95, 95, VA); L.tb([[0, 4, -70], [0, 46, -70], [0, 46, 70], [0, 4, 70]], 8, L.chrome, { R: 18, n: 3 }); }); });
    K.item('Ô kính thoáng 600 × 800 chia lưới', () => { const a = F + 1380, b = F + 2180; for (const x of [5600, 6165]) K.box(x, x + 35, 2718, 2772, a, b, DEN); for (const z of [a, b - 35]) K.box(5635, 6165, 2718, 2772, z, z + 35, DEN); for (const x of [5806, 5982]) K.box(x - 9, x + 9, 2730, 2760, a, b, DEN); for (const z of [a + 270, a + 530]) K.box(5635, 6165, 2730, 2760, z - 9, z + 9, DEN); K.box(5635, 6165, 2742, 2748, a + 35, b - 35, M.glassC, nc); K.box(5600, 6200, 2680, 2718, a - 18, a + 1, DEN, nc); });
    K.item('Cửa kính tắm 8 ly khung đen', () => { K.box(6658, 7340, 2741, 2749, F + 28, F + 2128, M.glassC, nc); for (const [p, q, u, v] of [[6658, 6676, F + 28, F + 2128], [7322, 7340, F + 28, F + 2128], [6676, 7322, F + 28, F + 46], [6676, 7322, F + 2110, F + 2128], [6676, 7322, F + 700, F + 712], [6676, 7322, F + 1400, F + 1412]]) K.box(p, q, 2737, 2753, u, v, DEN); for (const [y, d] of [[2737, -1], [2753, 1]]) L.tb([[6720, y, F + 900], [6720, y + d * 42, F + 900], [6720, y + d * 42, F + 1200], [6720, y, F + 1200]], 9, L.chrome, { R: 18, n: 3 }); }); });
  L.casing(2, 'x', 6600, 1, 1914, 2576, 2168); L.casing(2, 'x', 6492, -1, 1914, 2576, 2168); L.casing(2, 'x', 6354, 1, 220, 1040, 2180); re();
  L.skirt(2, [['y', 104, 1, 6354, 7820], ['x', 7816, -1, 104, 204], ['y', 204, 1, 7808, 8120], ['y', 1126, -1, 6354, 6556], ['y', 1126, -1, 7444, 8132], ['x', 8124, 1, 1126, 1268], ['x', 6604, 1, 1234, 1870], ['y', 2691, -1, 6604, 6649], ['y', 2691, -1, 7349, 7420]]);
  // ---- LAVABO
  const VY = 2000, CT = 760, w = 8012;
  L.cabinet(7720, 1925, 90, { st: 2, w: 1376, d: 560, h: 720, leg: 200, name: 'Tủ lavabo 1 376 × 560 ống trượt', cols: [{ k: 'door', side: 1 }, { k: 'drawers', n: 2, w: 1.2, col: 'den' }, { k: 'door', side: -1 }] });
  K.item('Mặt đen 600 × 1 386, chậu trụ Ø420', () => { K.box(7420, 8012, 1234, 2620, F + CT - 40, F + CT, SL); K.lathe(7730, VY, F + CT, [[0, 0], [206, 0], [210, 6], [210, 126], [206, 130], [196, 130], [194, 124], [188, 30], [150, 18], [0, 16]], CER, 56); L.cap(7730, VY, F + CT + 16, F + CT + 20, 24, L.chrome);
    L.dx(w - 8, w, VY, F + 1030, 30, L.chrome); L.tb([[w, VY, F + 1030], [7780, VY, F + 1030], [7780, VY, F + 985]], 13, L.chrome, { R: 32, seg: 12 }); for (const [q, c] of [[-120, 'do'], [120, 'xanh']]) { L.rod([w, VY + q, F + 1030], [7962, VY + q, F + 1030], 9); L.dx(7944, 7964, VY + q, F + 1030, 26, L.lac(c), 28); } });
  L.mirror('x', w, -1, VY, F + 1640, { R: 400, col: 'den' }); K.item('Vạch đen mang gương', () => { K.box(w - 14, w, 1234, 2620, F + 1632, F + 1648, DEN, nc); }); H.vline('x', w, -1, [VY - 480, VY + 480], F + 1340, F + 1940); re();
  K.item('Hốc ba ô: đỏ, trắng, xanh', () => { for (const h of [1328, 1748]) K.box(7571, 7869, 2620, 2686, F + h, F + h + 14, TR); for (const [a, b, u, v] of [[7560, 7570, 910, 2190], [7870, 7880, 910, 2190], [7570, 7870, 910, 920], [7570, 7870, 2180, 2190]]) K.box(a, b, 2612, 2622, F + u, F + v, DEN); for (const [u, v, c] of [[920, 1328, 'do'], [1342, 1748, 'trang'], [1762, 2180, 'xanh']]) K.box(7571, 7869, 2684, 2687, F + u, F + v, L.lac(c), nc);
    L.vase(7720, 2652, F + 920, 'tru', ['trang', 'den'], 0.62); L.vase(7650, 2652, F + 1342, 'chong', ['do', 'vang', 'den'], 0.62); L.vase(7790, 2652, F + 1342, 'cau', ['den', 'trang'], 0.42); L.vase(7720, 2652, F + 1762, 'non', ['vang', 'trang'], 0.42); });
  K.item('Lọ xà phòng, khăn, bình', () => { H.pump(7880, 2340, F + CT, 130, 'trang'); H.pump(7880, 2430, F + CT, 130, 'do'); L.vase(7860, 1430, F + CT, 'tru', ['trang', 'den'], 1); H.towel(7560, 7780, 2370, 2560, F + CT, F + CT + 34, 'trang'); H.towel(7566, 7774, 2376, 2554, F + CT + 34, F + CT + 66, 'chi'); });
  H.fit(K.plant(7860, 1430, F + CT + 200, { h: 340, r: 190, kind: 'fan', n: 13 }), 7480, 8000, 1245, 1560);
  L.pegs('y', 2800, 1, 6480, F + 1620, { n: 2, step: 130 }); K.item('Khăn treo', () => { H.towel(6385, 6460, 2835, 2862, F + 900, F + 1620, 'vang'); H.towel(6505, 6585, 2835, 2862, F + 1020, F + 1620, 'trang'); });
  // ---- PHÒNG XÍ
  H.toilet(F); L.contact(2, 5890, 6110, 1290, 1820, 0.4);
  K.item('Tủ trên bồn cầu 984 × 270, ba khối', () => { K.box(5508, 6492, 1239, 1488, F + 1720, F + CH - 2, DARK); for (const x of [5508, 6476]) K.box(x, x + 16, 1239, 1508, F + 1704, F + CH - 2, TR); K.box(5524, 6476, 1239, 1508, F + 1704, F + 1720, TR); let a = 5526; for (const [q, c, sd] of [[420, 'trang', 1], [250, 'den', -1], [276, 'trang', -1]]) { K.box(a, a + q - 3, 1488, 1506, F + 1723, F + CH - 6, L.lac(c)); const x = sd > 0 ? a + q - 40 : a + 36; L.tb([[x, 1506, F + 1760], [x, 1532, F + 1760], [x, 1532, F + 1880], [x, 1506, F + 1880]], 5, L.chrome, { R: 10, n: 2 }); a += q; } });
  K.item('Kệ đen, gốm sau bồn', () => { K.box(5700, 6300, 1238, 1356, F + 1186, F + 1204, DEN); for (const x of [5780, 6220]) L.rod([x, 1238, F + 1150], [x, 1340, F + 1186], 6); L.vase(5800, 1298, F + 1204, 'chong', ['den', 'trang', 'do'], 0.72); L.vase(6190, 1298, F + 1204, 'tru', ['trang', 'do'], 0.62); });
  H.fit(K.plant(6190, 1298, F + 1320, { h: 190, r: 120, kind: 'spike', n: 13 }), 5510, 6490, 1242, 1480);
  K.item('Lô giấy, vòi xịt mạ', () => { K.box(5508, 5514, 1700, 1820, F + 740, F + 760, M.brass); K.bar([5512, 1700, F + 750], [5570, 1700, F + 750], 10, 10, M.brass); K.bar([5565, 1690, F + 750], [5565, 1828, F + 750], 10, 10, M.brass); L.ball(5565, 1832, F + 750, 12, M.brass); const p = K.cyl(0, 0, 0, 108, 52, TR); p.rotation.x = Math.PI / 2; p.position.copy(V3([5565, 1762, F + 750]));
    K.box(6310, 6350, 1238, 1248, F + 620, F + 680, M.brass); K.cyl(6330, 1266, F + 600, F + 740, 11, M.brass, { r2: 15, seg: 14 }); K.tube([[6330, 1266, F + 600], [6345, 1283, F + 430], [6390, 1278, F + 330], [6410, 1242, F + 420]], 5, M.brass, { seg: 24 }); K.cyl(5600, 2600, F + 3, F + 6, 50, M.brass, { seg: 36 }); for (let i = 0; i < 3; i++) K.cyl(5600, 2600, F + 6, F + 6.6 - i * 0.05 + i * 0.3, 40 - i * 14, i % 2 ? M.brass : DARK, { seg: 30 }); });
  // ---- TẮM ĐỨNG
  K.item('Sen mạ, bát tròn Ø250', () => { const y0 = 3912, Cc = L.chrome; L.tb([[7000, y0, F + 1000], [7000, 3862, F + 1000], [7000, 3862, F + 2200], [7000, 3560, F + 2200], [7000, 3560, F + 2110]], 12, Cc, { R: 60, seg: 12 }); L.cap(7000, 3560, F + 2094, F + 2112, 125, Cc, 56); L.cap(7000, 3560, F + 2091, F + 2094, 116, L.lac('chi'), 48); K.box(6860, 7140, 3872, y0, F + 1020, F + 1070, Cc); for (const [x, c] of [[6850, 'do'], [7150, 'xanh']]) L.dx(x - 14, x + 14, 3892, F + 1045, 30, L.lac(c), 28);
    L.rod([7000, y0, F + 1800], [7000, 3862, F + 1800], 7); L.tb([[7260, y0, F + 1100], [7260, 3870, F + 1100], [7260, 3870, F + 1720], [7260, y0, F + 1720]], 9, Cc, { R: 26 }); K.bar([7260, 3850, F + 1400], [7260, 3806, F + 1590], 20, 20, Cc); const h = K.cyl(7260, 3788, F + 1572, F + 1594, 50, Cc, { r2: 40 }); h.rotation.x = 0.9; K.tube([[7260, 3848, F + 1400], [7275, 3830, F + 1050], [7220, 3835, F + 780], [7160, 3860, F + 850], [7125, 3890, F + 1020]], 6, Cc, { seg: 36 }); });
  K.item('Ga thoát dài 1 000', () => { K.box(6560, 7560, 3828, 3892, F + 3, F + 6, M.brass, nc); for (const y of [3834, 3882]) K.box(6568, 7552, y, y + 4, F + 6, F + 6.8, DARK, nc); K.box(6568, 7552, 3838, 3882, F + 6, F + 7, M.floorWet, nc); });
  K.item('Bệ ngồi, 2 kệ đen sâu 200', () => { K.box(7626, 8012, 2799, 3367, F, F + 410, TRG, nc); K.box(7604, 8012, 2799, 3367, F + 410, F + 450, SL); for (const h of [1350, 1700]) K.box(7812, 8012, 2799, 3367, F + h, F + h + 20, SL);
    H.pump(7920, 2880, F + 1370, 180, 'trang'); H.pump(7920, 2970, F + 1370, 150, 'vang'); L.vase(7920, 3250, F + 1370, 'cau', ['do', 'den'], 0.6); H.towel(7830, 7995, 2830, 3050, F + 1720, F + 1756, 'trang'); H.towel(7834, 7990, 2836, 3044, F + 1756, F + 1791, 'den'); });
  K.item('Tấm che máy nước nóng, lỗ vuông', () => { K.ext('x', [[2801, F + 2256], [3365, F + 2256], [3365, F + LC - 4], [2801, F + LC - 4]], 7596, 7614, TR, [0, 1, 2, 3, 4, 5].flatMap(i => [0, 1, 2].map(j => { const y = 2850 + i * 93, z = F + 2350 + j * 120; return [[y - 24, z - 24], [y + 24, z - 24], [y + 24, z + 24], [y - 24, z + 24]]; }))); K.box(7614, 7619, 2801, 3365, F + 2256, F + LC - 4, DARK, nc); });
  K.item('Nắp thăm hộp gen', () => { for (const [y0, y1, a, b] of [[3540, 3780, 480, 483], [3540, 3780, 957, 960], [3540, 3543, 480, 960], [3777, 3780, 480, 960]]) K.box(7609, 7612, y0, y1, F + a, F + b, M.brass, nc); });
  K.item('Gờ ngăn vườn 80', () => K.box(6300, 6360, 2799, 3912, F, F + 80, SL));
  K.item('Kính lửng 520 khung đen', () => { K.box(6328, 6334, 3392, 3912, F + 84, F + 2080, M.glassC, nc); for (const [a, b, u, v] of [[3392, 3410, 84, 2080], [3894, 3912, 84, 2080], [3410, 3894, 84, 102], [3410, 3894, 2062, 2080], [3410, 3894, 745, 757], [3410, 3894, 1400, 1412]]) K.box(6322, 6340, a, b, F + u, F + v, DEN); });
  K.on('tran', () => K.item('Miệng hút gió tròn', () => { for (const [x, y, h] of [[5800, 2400, CH], [7440, 2950, LC]]) { K.cyl(x, y, F + h - 8, F + h, 112, M.p2, nc); for (let i = 0; i < 4; i++) K.cyl(x, y, F + h - 9 - i * 0.4, F + h - 8, 92 - i * 22, i % 2 ? M.p2 : DARK, nc); } }));
  // ---- VƯỜN GIẾNG TRỜI: tường trắng, vòng tròn vàng lớn, ba chậu khối
  L.relief('x', 5504, 1, 3300, F + 1620, [['v', 0, 0, 860, 1500, 'trang', 0, 10], ['o', 90, 250, 330, 'vang', 10, 24], ['v', -230, -330, 300, 300, 'den', 10, 24], ['e', 210, -420, 320, 300, 'do', 10, 24]], 'Phù điêu vườn 860 × 1 500');
  const BED = (() => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#aeb2b3'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1700; i++) { const l = K.R(185, 250); g.fillStyle = `rgb(${l},${l},${l})`; g.beginPath(); g.ellipse(K.R(0, 512), K.R(0, 512), K.R(6, 13), K.R(4, 9), K.R(0, 3), 0, 7); g.fill(); g.strokeStyle = 'rgba(60,64,66,.4)'; g.stroke(); } return K.std({ map: K.tx(c, 700), roughness: 0.9 }); })();
  K.on('san', () => K.item('Sỏi trắng, đá bước vuông', () => { K.box(5504, 6300, 2799, 3820, F, F + 45, BED, nc); K.box(5604, 6300, 3820, 3916, F, F + 45, BED, nc); for (const [x, y, r] of [[6120, 2950, 135], [6150, 3290, 110]]) K.box(x - r, x + r, y - r, y + r, F + 40, F + 62, SL); }));
  { const G6 = [5534, 6296, 2805, 3812], LF = M.leaf.clone(); LF.emissive = new THREE.Color('#3f5a26'); LF.emissiveIntensity = 0.32; const pl = (x, y, z, o) => { const m = H.fit(K.plant(x, y, z, o), ...G6); m.material = LF; };
    const a = L.pot(5850, 3480, { st: 2, lift: 42, r: 185, h: 430, col: 'xanh' }), b = L.pot(5740, 2990, { st: 2, lift: 42, r: 130, h: 560, col: 'den', kind: 'hop' });
    pl(5850, 3480, a, { h: 1650, r: 430, kind: 'fan', n: 46, l: [0.2, 0.4] }); pl(5740, 2990, b, { h: 560, r: 360, kind: 'fine', n: 80, l: [0.24, 0.42] }); pl(6130, 3690, F + 45, { h: 620, r: 260, kind: 'spike', n: 16, l: [0.2, 0.36] }); }
  K.on('den', () => K.item('Đèn rọi cây IP67', () => { for (const [x, y] of [[6130, 3500], [5650, 3700]]) { K.cyl(x, y, F + 45, F + 110, 26, M.brass); K.cyl(x, y, F + 108, F + 112, 20, M.lamp, nc); } }));
  // ---- HÀNH LANG: thang độ xám sang vàng, 3 × 5 ô vuông lệch chiều sâu
  L.relief('y', 104, 1, 7050, F + 1540, [0, 1, 2, 3, 4].flatMap(i => [0, 1, 2].map(j => ['v', (i - 2) * 224, (1 - j) * 224, 208, 208, [['den', 'than', 'ni', 'chi', 'xam'], ['than', 'vang', 'chi', 'xam', 'trang'], ['ni', 'chi', 'xam', 'do', 'trang']][j][i], 0, 12 + ((i * 2 + j * 3) % 4) * 13])), 'Phù điêu 15 ô vuông 1 104 × 656');
  // ---- ĐÈN, ĐIỆN
  L.dl([[6000, 2050]], F + CH); L.dl([[6980, 1950], [6970, 3180]], F + LC); for (const [x, y] of [[6000, 2050], [6980, 1950], [6970, 3180]]) K.rec('wc2', 'ip', { x, y });
  for (const y of [VY - 455, VY + 455]) K.rec('wc2', 'wall', { x: 7920, y, txt: 'ống sữa đứng 600, 7 W 3 000 K, IP44' });
  K.rec('wc2', 'strip', { x: 6000, y: 1480, txt: 'dưới tủ xí 0,95 m, đèn đêm cảm biến' }); K.on('den', () => K.box(5530, 6470, 1470, 1482, F + 1694, F + 1700, M.lamp, nc)); K.rec('wc2', 'spot', { x: 6130, y: 3500, txt: 'rọi cây 3 W, 3 000 K, IP67' }); K.rec('wc2', 'spot', { x: 5650, y: 3700, txt: 'rọi tường 3 W, 3 000 K, IP67' });
  K.E.dl('hl2', 2, 7000, 420); K.E.dl('hl2', 2, 7650, 660); K.E.foot(2, 'y', 100, 1, 7600, F + 300); K.rec('hl2', 'strip', { x: 7600, y: 100, txt: 'đèn chân tường 1 W, cảm biến' });
  K.E.el('hl2', 2, 'y', 100, 1, 7560, 350, 'so'); K.E.el('wc2', 2, 'x', 8020, -1, 3050, 2450, 'hv'); K.E.el('wc2', 2, 'y', 2620, -1, 7495, 1300, 'sw', 2); re();
  const gl = (...a) => { a[7] = { st: 2, ...a[7] }; return K.glow(...a); };
  gl('x', w, -1, VY - 860, VY - 60, 1200, 2080, { type: 'pool', k: 0.45 }); gl('x', w, -1, VY + 60, VY + 620, 1200, 2080, { type: 'pool', k: 0.45 }); gl('y', 1238, 1, 5510, 6490, 1204, 1700, { k: 0.32 }); gl('y', 3912, -1, 6500, 7500, 900, LC, { type: 'cone', k: 0.28 }); gl('y', 104, 1, 6450, 7550, 700, CH, { type: 'cone', k: 0.34 }); gl('y', 3916, -1, 5610, 6294, 60, 2300, { from: 'bottom', k: 0.35 }); gl('x', 5530, 1, 2810, 3810, 60, 2300, { from: 'bottom', k: 0.3 });
  K.light(7450, 1950, F + 1900, { i: 0.95, d: 3.4 }); K.light(6950, 3250, F + 2300, { i: 0.8, d: 2.8 }); K.light(5960, 2900, F + 2450, { i: 0.95, d: 3.1 }); K.light(7150, 600, F + 2300, { i: 0.7, d: 3 });
  L.done(); H.pack([['Mặt bàn, chậu, gương lavabo', ['Mặt đen', 'Lọ xà phòng', 'Hốc ba ô', 'Vạch đen', 'Gương tròn', 'Thanh móc', 'Khăn treo']], ['Tủ và kệ sau bồn cầu', ['Tủ trên bồn', 'Kệ đen, gốm', 'Lô giấy']], ['Sen mạ, bệ, kệ', ['Sen mạ', 'Bệ ngồi', 'Ga thoát', 'Nắp thăm', 'Gờ ngăn']], ['Khung cửa', ['Khung cửa', 'Khung cổng']]]);
  K.view(2, 'Lavabo từ hành lang', 6800, 860, [7440, 2200, 1230]); K.view(2, 'Phòng tắm và vườn', 7560, 2880, [6480, 3560, 1330]); K.view(2, 'Phòng xí', 6200, 2620, [5975, 1300, 900]);
  K.spec({ title: 'Hồ sơ · Khối WC và hành lang tầng 2', style: 'Vàng là màu của khối: cổng vàng dẫn vào mảng gạch vàng sau chậu; phòng tắm gạch trắng ron đen rải tròn, tam giác, vuông; vườn nhỏ có phù điêu.',
    palette: [['Vàng', '#f2b812', 'Gạch sau chậu và sau bồn cầu, khung cổng, dải sàn'], ['Men trắng', '#f6f6f3', 'Gạch các mặt còn lại'], ['P1 trắng', '#f3f3ef', 'Tường hành lang, lavabo'], ['Đen', '#1e1e20', 'Khung cửa, mặt bàn, ron gạch hình'], ['Xám', '#b9bebf', 'Sàn gốm nhỏ'], ['Đỏ', '#c8281e', 'Núm nước nóng, một ô hốc'], ['Xanh', '#1d4f9f', 'Núm nước lạnh, chậu cây']],
    rows: [
      ['Sàn', 'Khu ướt: gạch gốm nhám 100 × 100 xám (yêu cầu R10, ô tắm R11), dải vàng rộng 100 từ cổng tới cửa tắm. Hành lang: linoleum liền sảnh thang; nẹp mạ 6 tại y 1 130.'],
      ['Gạch tường', 'Vàng 100 × 100 kịch trần sau chậu (x 8 020) và sau bồn cầu. <b>Gạch 200 × 200 trắng ron đen</b> ở mảng sen trục B, 17 viên hình trên mỗi mảng 6 × 14 viên, dán theo sơ đồ. Còn lại trắng 100 × 100, ron xám 3, hàng đầu nguyên viên từ sàn.'],
      ['Ô vào lavabo', 'Cổng vuông 800 × 2 400, khung nhôm vàng 14, viền đen 44; hạ bằng tấm thạch cao chống ẩm, không đục tường.'],
      ['Lavabo rộng 1 420', 'Tủ trắng, ngăn kéo đen <b>1 376 × 560 trên ống trượt 200</b>, mặt compact đen 592 × 1 386 tại +760, chậu trụ Ø420 miệng +890, tâm y 2 000. Vòi gắn tường +1 030, núm đỏ nóng, xanh lạnh. Gương tròn Ø800, tâm +1 640, hai ống sữa đứng. Lối đi trước tủ 820. Hốc ba ô 300 × 1 260 ở má tường.'],
      ['Phòng xí 1 000 × 1 465', 'Bồn cầu <b>một khối đặt sàn</b> 386 × 700 × 700 men trắng, nắp đen, tâm x 6 000, tâm thoát cách tường ≈ 300; trước bồn còn ≈ 760. Kệ 600 × 118 ở +1 186. Tủ 984 × 270 từ +1 704 lên trần che máy nước nóng NL1, cánh tháo được.'],
      ['Phòng tắm và vườn 2 520 × 1 125', 'Một phòng, không vách. Bát sen Ø250 tại x 7 000, cao 2 090; củ sen +1 045; sen tay thanh trượt. Kính lửng 520 × 2 000 khung nhôm đen chia ba trên gờ, chừa lối vào vườn 590.'],
      ['Bệ, kệ, máy nước nóng', 'Bệ +450 ngồi được, 2 kệ sâu 200 tại +1 350 và +1 700. NL2 từ +2 250, tấm che 18 lỗ vuông 48 để thoáng. Hộp gen 400 × 545, nắp thăm 240 × 480.'],
      ['Vườn giếng trời', 'x 5 500 → 6 300. Phù điêu nhôm sơn 860 × 1 500 trên tường trắng. Chậu trụ xanh Ø370, chậu hộp đen 260, sỏi trắng 45, đá bước vuông. Tưới nhỏ giọt.'],
      ['Nước, dốc, ga', 'Đáy vườn dốc 2 % về <b>ga riêng Ø90 có rọ chắn lá</b>; gờ 60 × 80 có lỗ tràn +50. Khu tắm dốc 1,5 % về ga dài 1 000 dọc trục B, ngưỡng cửa 20. Chống thấm liền cả phòng, vén tường ≥ 2 200, ngâm thử 48 giờ.'],
      ['Trần, len, cửa', 'Thạch cao chống ẩm P2, +2 870; lavabo và khu tắm +2 750. Len cao su đen 80 ở phần khô. Cửa WC 700 trắng, 3 ô kính sữa vuông 144, bản lề y 2 596, mở vào phòng xí. Cửa kính tắm 700 × 2 100, 8 ly cường lực khung đen, bản lề x 7 349.'],
      ['Hành lang', 'Phù điêu 15 ô vuông 1 104 × 656, nhô ≤ 51; lối đi còn ≥ 900. Ổ cắm tại x 7 560.'],
      ['Đèn, chi phí', '2 ống sữa đứng 7 W 3 000 K CRI ≥ 90 hai bên gương; downlight 7 W; đèn đêm cảm biến dưới tủ xí; 2 đèn rọi cây 3 W. Mức chi phí ước tính: trung bình.'] ],
    note: '<b>An toàn điện:</b> RCBO 30 mA riêng cho WC và từng máy nước nóng, nối đẳng thế. Phòng tắm tới cao 2 250: thiết bị ≥ IPX5; đèn vườn 24 V IP67. Lavabo, phòng xí ≥ IP44. <b>Xác nhận trước khi thi công:</b> tâm thoát bồn cầu theo mã mua, vị trí ga vườn so với dầm, tải chậu cây, kích thước máy nước nóng, ống trong hộp gen. Ron đen dùng epoxy để không ố.',
    replaces: ['Tầng 2 · phòng ngủ, WC'] });
},

// ================================================================ 07 · PHÒNG NGỦ 2 (T2, phía sau) · màu của khu: ĐỎ
// Ý: một đĩa đỏ Ø2 100 gập qua góc phòng sau đầu giường; tam giác đen và vuông vàng trên tủ lùa; loa vuông mặt tròn, bàn ống thép dài.
'07': () => {
  cur = G[2]; LAYER = 'tang2'; const L = STY.lib, H = STY.rooms._b(), M = K.M, st = 2, F = K.F(2), CL = K.CL(2), CH = CL - F, FF = F + 3, YB = 3816, nc = { cast: false }, re = () => { cur = G[2]; LAYER = 'tang2'; };
  K.wipe(2, 11070, 13818, 100, 3920, ['tang2']); K.wipe(2, 11070, 11990, 200, 300, ['cua']); K.relight('pn2', 2, 11070, 13818, 100, 3920);
  K.wipe(2, 12650, 13060, 3880, 3920, ['dien']); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'pn2' && LREC[i].f === 'y' && LREC[i].a === 12750 && LREC[i].t === 'sw2') LREC.splice(i, 1);
  RC.pn2.sw -= 2; RC.pn2.so -= 2; K.E.el('pn2', 2, 'y', YB, -1, 12660, 760, 'sw2', 2); K.E.el('pn2', 2, 'y', YB, -1, 13090, 760, 'so', 2, 146); re();
  // ---- NỀN
  K.floor(2, 11070, 13818, 100, 3920, M.floorOak); K.floor(2, 10992, 11070, 226, 1125, M.floorOak, 3.4); K.on('san', () => K.box(10984, 10994, 226, 1125, F, F + 5, M.brass, nc));
  const DEN = L.lac('den'), TR = L.lac('trang');
  L.walls(2, [['y', 100, 1, 11270, 13720, 0, CH, M.p1], ['y', 200, 1, 11070, 11274, 0, CH, M.p1], ['x', 11270, 1, 100, 200, 0, CH, M.p1], ['y', 200, 1, 13716, 13818, 0, CH, M.p1], ['x', 13720, -1, 100, 200, 0, CH, M.p1],
    ['x', 11070, 1, 200, 1181, 0, CH, M.p1, [[226, 1125, 0, 2180]]], ['x', 11070, 1, 1181, YB, 0, CH, M.p1], ['x', 13818, -1, 200, 1925, 0, CH, M.p1, [[600, 1800, 870, 2180]]]]);
  K.on('san', () => K.item('Chỉ sàn đỏ', () => { K.box(12612, 12632, 200, YB, F, F + 4, L.lac('do'), nc); K.box(11070, 13818, 1716, 1728, F, F + 4, DEN, nc); }));
  // tường đầu giường làm phẳng với mặt cột (y 3 816) kịch trần; đĩa đỏ gập góc, vạch đen
  K.on('tuongngan', () => K.item('Đĩa đỏ Ø2 100 gập góc', () => { K.box(11270, 13172, YB, 3916, F, CL, M.p1, nc); K.box(11074, 11270, YB, YB + 4, F, CL, M.p1, nc);
    const cx = 11760, cz = F + 1640, R = 1050, C0 = 11077, RD = L.paint('do'), t0 = Math.acos((C0 - cx) / R), p = [], q = []; for (let i = 0; i <= 60; i++) { const t = -t0 + 2 * t0 * i / 60; p.push([cx + R * Math.cos(t), cz + R * Math.sin(t)]); } for (let i = 0; i <= 24; i++) { const t = t0 + (2 * Math.PI - 2 * t0) * i / 24; q.push([YB - (C0 - cx - R * Math.cos(t)), cz + R * Math.sin(t)]); }
    K.ext('y', p, YB - 3, YB, RD, [], nc); K.ext('x', q, 11074, 11077, RD, [], nc); K.box(11077, 13172, YB - 6, YB, F + 2030, F + 2070, L.paint('den'), nc); K.box(11074, 11080, 1900, YB, F + 2030, F + 2070, L.paint('den'), nc); K.box(12560, 12600, YB - 5, YB, F, CL, L.paint('xam'), nc); }));
  L.skirt(2, [['y', 104, 1, 11274, 13720], ['x', 11274, 1, 104, 204], ['y', 204, 1, 11074, 11282], ['x', 11074, 1, 1169, YB], ['y', YB, -1, 11082, 13172], ['x', 13814, -1, 204, 1925]]);
  const zp = L.ceilPlane(2, 11700, 13100, 640, 2620, { drop: 60, side: 'x0', k: 0.3 });
  // ---- CỬA
  K.on('cua', () => K.item('Khuôn, cánh cửa 868', () => { const Q = F + 2180; K.box(10970, 11074, 226, 238, F + 5, Q, DEN); K.box(10970, 11074, 1113, 1125, F + 5, Q, DEN); K.box(10970, 11074, 238, 1113, Q - 12, Q, DEN); K.box(11096, 11964, 236, 274, F + 10, Q - 16, TR); for (const z of [250, 1050, 1900]) K.cyl(11090, 262, F + z, F + z + 90, 7, L.chrome);
    K.box(11074, 11090, 1125, 1169, F, Q + 44, DEN); K.box(11074, 11090, 204, 226, F, Q + 44, DEN); K.box(11074, 11090, 226, 1125, Q, Q + 44, DEN); }));
  L.doorSkin(2, 'y', 274, 1, 11098, 11962, 2150, { hinge: 'lo', acc: 'do', sign: 'e' }); L.doorSkin(2, 'y', 236, -1, 11098, 11962, 2150, { hinge: 'lo', acc: 'do', sign: 'e' }); re();
  // ---- GIƯỜNG
  const BX = 11818; L.bed(BX, 2752, 180, { st: 2, w: 1450, l: 2050, weave: 'soc', wo: { cols: ['#1e1e20', '#eceae2', '#c8281e', '#8b9093', '#1e1e20', '#f2b812', '#eceae2'] }, pillows: ['trang', 'den', 'vang'], pads: 'den' });
  L.read('y', YB - 6, -1, [11190, 12470], F + 1190); for (const x of [11190, 12470]) K.rec('pn2', 'read', { f: 'y', c: YB, a: x, h: 1190 });
  L.rug(2, 12690, 13130, 660, 2560, 'bac', { n: 3, cols: ['#c8281e', '#1e1e20', '#8b9093', '#1e1e20', '#c8281e'], bg: '#e2e2dc' });
  // ---- TÁP, ĐÈN
  L.cabinet(12890, 3610, 180, { st: 2, w: 460, d: 370, h: 500, leg: 150, name: 'Táp ống trượt 460 × 370 × 500', cols: [{ k: 'drawers', n: 2, col: 'den' }] });
  L.pendant(12890, 3560, F + 1240, CL, { kind: 'dia', r: 95, R: 190, col: 'do' }); K.rec('pn2', 'pendant', { x: 12890, y: 3560, txt: 'cầu sữa Ø190 đội đĩa đỏ Ø380, 6 W 2 700 K, công tắc đầu giường' });
  K.item('Sách, cốc trên táp', () => { L.books(12840, 3600, FF + 500, ['vang', 'trang'], { w: 190, d: 140 }); L.cup(13030, 3590, FF + 500, 'do'); });
  // ---- TỦ ÁO 2 CÁNH LÙA: tam giác đen vắt qua hai cánh, vuông vàng
  L.contact(2, 13200, 13800, 1935, 3900, 0.45);
  K.item('Tủ áo lùa 1 995 × 600, tam giác – vuông', () => { const t = CL - 4, y0 = 1925;
    K.box(13222, 13814, y0 + 20, 3816, F, t, L.teakD); K.box(13222, 13716, 3816, 3916, F, t, L.teakD); K.box(13174, 13814, y0, y0 + 20, F, t, TR); K.box(13174, 13222, y0 + 20, 3916, F, F + 40, DEN, nc); K.box(13172, 13222, y0 + 20, 3916, t - 40, t, DEN);
    for (const [a, b, x] of [[1947, 2962, 13176], [2900, 3914, 13200]]) K.box(x, x + 20, a, b, F + 44, t - 42, TR); const z0 = F + 46, z1 = t - 44, k = (z1 - z0) / (3910 - 1950), Zt = y => z1 - (y - 1950) * k;
    K.ext('x', [[1950, z0], [2960, z0], [2960, Zt(2960)], [1950, z1]], 13172, 13176, DEN, [], nc); K.ext('x', [[2962, z0], [3910, z0], [2962, Zt(2962)]], 13196, 13200, DEN, [], nc); K.box(13195, 13200, 3270, 3860, F + 1960, F + 2550, L.lac('vang'), nc);
    for (const [x, y] of [[13172, 2030], [13196, 3830]]) L.tb([[x, y, F + 950], [x - 32, y, F + 950], [x - 32, y, F + 1250], [x, y, F + 1250]], 8, L.chrome, { R: 15, n: 3 }); });
  // ---- BÀN HỌC, GHẾ, CỬA SỔ
  L.desk(13562, 1062, 90, { st: 2, w: 1700, d: 500, h: 747, box: 'vang', bw: 420, bh: 150, side: -1, name: 'Bàn học ống thép 1 700 × 500' }); L.chair(12960, 1110, -82, { st: 2, col: 'den', bcol: 'do', back: 'o', lift: 10 });
  H.window(2);
  K.item('Rèm cuốn trắng, khối đỏ – đen', () => L.onWall('x', 13776, -1, 1200, 0, () => { K.box(-660, 660, 0, 3, F + 1880, F + 2380, L.fab('trang', 14), nc); K.box(-660, -180, 3, 5, F + 1880, F + 2130, L.fab('do', 14), nc); K.box(-180, 660, 3, 5, F + 1920, F + 1950, L.fab('den', 14), nc); K.box(-668, 668, -36, 14, F + 2376, F + 2430, DEN); K.box(-660, 660, -6, 8, F + 1866, F + 1884, L.chrome, nc); }));
  L.tableLamp(13690, 1700, FF + 747, { h: 400, r: 95, col: 'xanh', rot: 90 }); K.rec('pn2', 'table', { x: 13690, y: 1700, txt: 'đèn đĩa xanh bàn học 8 W, 4 000 K' });
  K.item('Máy tính, ống bút, sách', () => { const Z = FF + 747, al = K.std({ color: '#c9cdcf', roughness: 0.4, metalness: 0.5 }); L.round(13420, 13640, 900, 1210, Z, Z + 15, 6, al); K.box(13450, 13560, 920, 1190, Z + 15, Z + 16, M.black, nc); K.bar([13644, 1055, Z + 13], [13704, 1055, Z + 212], 310, 6, al); K.bar([13639, 1055, Z + 20], [13697, 1055, Z + 206], 294, 5, K.std({ color: '#1d2a2c', roughness: 0.25 }));
    L.vase(13700, 640, Z, 'tru', ['do', 'den'], 0.62); for (const [a, b, c] of [[8, 10, 'vang'], [-10, 4, 'xanh'], [4, -12, 'trang']]) K.bar([13700 + a, 640 + b, Z + 30], [13700 + a * 2.6, 640 + b * 2.6, Z + 190], 7, 7, L.lac(c)); L.books(13560, 420, Z, ['den', 'do', 'trang'], { w: 200, d: 150 }); });
  // ---- TƯỜNG A: tủ thấp, hai loa vuông mặt tròn, tranh khối, kệ lưới
  L.cabinet(12330, 282, 0, { st: 2, w: 700, d: 340, h: 480, leg: 140, name: 'Tủ thấp 700 × 340 × 480', cols: [{ k: 'open', shelf: false, w: 0.8 }, { k: 'door', col: 'do' }] });
  K.item('Hai loa thùng vuông, ampli', () => { for (const [x, c] of [[11850, 'vang'], [12810, 'trang']]) { K.box(x - 100, x + 100, 160, 390, FF, FF + 40, L.teakD); K.box(x - 125, x + 125, 130, 410, FF + 40, FF + 700, DEN); L.dy(x, 410, 414, FF + 210, 100, L.lac(c), 48); L.dy(x, 414, 417, FF + 210, 42, DEN, 32); L.dy(x, 410, 414, FF + 440, 66, L.lac(c), 40); L.dy(x, 414, 417, FF + 440, 26, DEN, 24); L.dy(x, 410, 414, FF + 600, 32, L.chrome, 28); }
    const z = FF + 480; K.box(12080, 12440, 140, 400, z + 10, z + 100, TR); K.box(12090, 12430, 150, 390, z, z + 10, L.teakD); ['do', 'vang', 'xanh'].forEach((c, i) => L.dy(12140 + i * 62, 400, 418, z + 55, 19, L.lac(c), 24)); K.box(12310, 12420, 400, 402, z + 35, z + 75, DEN, nc); L.vase(12580, 270, z, 'chong', ['trang', 'do', 'den'], 0.85); let x = 12370; for (let i = 0; i < 18; i++) { const q = 8 + (i % 3) * 2; K.box(x, x + q, 130, 420, FF + 166, FF + 440 - (i % 4) * 4, L.lac(['do', 'trang', 'vang', 'den', 'xanh'][(i * 3) % 5])); x += q + 3; } });
  L.art('y', 104, 1, 12010, 12650, F + 1150, F + 2050, 'khoi3', { passe: 30 });
  L.gridShelf('y', 104, 1, 13330, F + 1230, { cols: 2, rows: 2, cw: 340, ch: 310, depth: 220, name: 'Kệ lưới 680 × 620', panels: [[0, 1, 'vang'], [1, 0, 'den']] });
  K.item('Sách trên kệ', () => L.onWall('y', 104, 1, 13330, F + 1230, () => { L.spines(20, 30, 180, 9, [[28, 230, 'do'], [22, 210, 'trang'], [34, 245, 'den'], [26, 220, 'xanh'], [30, 235, 'vang'], [24, 205, 'xam'], [32, 240, 'trang'], [26, 225, 'do']]); L.vase(-170, 110, 9, 'chen', ['do'], 0.9); L.vase(170, 110, 319, 'cau', ['den', 'vang'], 0.95); L.spines(-320, 30, 180, 319, [[30, 225, 'xanh'], [24, 240, 'trang'], [28, 215, 'den'], [34, 235, 'xam']]); }));
  { const z = L.pot(13180, 330, { st: 2, r: 130, h: 420, col: 'trang' }); H.fit(K.plant(13180, 330, z, { h: 680, r: 260, kind: 'fan', n: 30 }), 12950, 13420, 112, 640); }
  H.ac(2, 12900, 13700, 104, F + 2300, F + 2580);
  // ---- ĐÈN
  L.dl([[12100, 1200], [12800, 2200]], zp); L.dl([[11480, 700], [12800, 2900]], CL); for (const [x, y] of [[12100, 1200], [12800, 2200], [11480, 700], [12800, 2900]]) K.rec('pn2', 'dl', { x, y }); K.rec('pn2', 'strip', { x: 11720, y: 1630, txt: 'một cạnh mảng trần 1,9 m, 2 700 K' });
  K.glow('y', YB - 6, -1, 12600, 13170, 700, 2100, { type: 'pool', k: 0.35, st }); K.glow('z', FF + 748, 1, 13340, 13800, 1400, 1900, { type: 'pool', k: 0.4 });
  K.light(12400, 1700, CL - 420, { i: 1.25, d: 5 }); K.light(12860, 3420, F + 1300, { i: 0.75, d: 3.2 }); K.light(13540, 1560, F + 1130, { i: 0.55, d: 2.4 }); K.light(11700, 2700, F + 2200, { i: 0.6, d: 3.4 });
  L.done(); H.pack([['Bàn học 1 700 × 500', ['Bàn học', 'Máy tính']], ['Góc nhạc: tủ, loa, kệ lưới', ['Tủ thấp', 'Hai loa', 'Kệ lưới', 'Sách trên kệ', 'Tranh']], ['Táp 460 × 370 × 500', ['Táp', 'Sách, cốc']], ['Cửa phòng', ['Cánh cửa', 'Khuôn, cánh']]]);
  K.view(2, 'Từ cửa vào', 11420, 640, [12380, 3300, 1150]); K.view(2, 'Góc bàn học, nghe nhạc', 11700, 1560, [13500, 640, 1050]); K.view(2, 'Từ bàn về giường', 12880, 700, [11750, 3700, 1100]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 2', style: 'Phòng của người trẻ: đĩa đỏ hai mét gập qua góc tường sau đầu giường, tam giác đen vắt qua hai cánh tủ, loa vuông mặt tròn và bàn ống thép dài.',
    palette: [['P1 trắng', '#f3f3ef', 'Tường, cánh tủ'], ['Đỏ', '#c8281e', 'Đĩa tường, tựa ghế, đèn thả, chỉ sàn'], ['Đen', '#1e1e20', 'Tam giác tủ, bàn, loa, đệm đầu giường'], ['Vàng', '#f2b812', 'Vuông trên tủ, hộc bàn, gối trụ'], ['Xám', '#8b9093', 'Chi tiết dệt'], ['Xanh', '#1d4f9f', 'Đèn bàn, chấm nhỏ'], ['Linoleum xám đậm', '#9da3a5', 'Sàn']],
    rows: [
      ['Sàn', 'Linoleum cuộn #9da3a5 dày 2,5, chỉ đỏ 20 dọc phòng và chỉ đen 12 ngang; nẹp mạ tại cửa. Thảm dệt 440 × 1 900 có đế chống trượt.'],
      ['Tường', 'P1 #f3f3ef, sơn mờ lau được. Tường đầu giường làm phẳng với mặt cột (y 3 816) bằng khung thép, thạch cao.'],
      ['Đĩa đỏ gập góc', 'Ø2 100, tâm x 11 760, cao 1 640; phần vượt góc vẽ tiếp trên tường trục 5 rộng ≈ 370. Vẽ rập khổ 1 : 1, dán băng giấy, sơn 2 lớp #c8281e phối theo mẫu. Vạch đen 40 ở cao 2 030 chạy qua góc.'],
      ['Trần, len, cửa', 'P2 +2 870; mảng phẳng 1 400 × 1 980 hạ 60, LED một cạnh. Len cao su đen 80. Cửa trắng, tấm chân đen, ô vuông đỏ ôm tay nắm, tam giác báo phòng.'],
      ['Giường', 'Nệm 1 400 × 2 000 trên khung đen ≈ 1 450 × 2 050, ống trượt mạ. Khung đầu giường ống uốn cao 1 130, hai đệm đen treo quai, tháo giặt được. Chăn vắt dệt sọc khối.'],
      ['Táp', '460 × 370 × 500, 2 ngăn kéo đen. Công tắc và ổ đôi ở cao 760 hai bên.'],
      ['Tủ áo', '1 995 × 600, cao 2 866, 2 cánh lùa trắng; tam giác đen sơn liền qua hai cánh khi đóng, ô vàng 590; tay nắm ống mạ 300.'],
      ['Bàn, ghế', 'Bàn 1 700 × 500 × 750 mặt linoleum đen, hai khung ống kín, một hộc vàng 420. Ghế công xôn tựa tròn, ngồi 455; ngồi học lâu nên thay ghế chỉnh được độ cao.'],
      ['Góc nhạc', 'Tủ 700 × 340 × 480, hai loa đứng 250 × 280 × 700, tranh khối 640 × 900, kệ lưới 680 × 620 ở +1 230.'],
      ['Rèm', 'Rèm cuốn cản sáng trắng, khối đỏ, vạch đen, rộng 1 320; hướng Đông Nam có nắng sớm.'],
      ['Đèn', '4 downlight 7 W 3 000 K; LED mảng trần 2 700 K; cầu sữa đội đĩa đỏ cạnh giường, không treo trên giường; 2 đèn đọc cần ống 3 W; đèn bàn học 8 W 4 000 K. CRI ≥ 90, IP20.'],
      ['Chi phí, bảo trì', 'Mức chi phí ước tính: trung bình; tủ áo là phần lớn nhất. Giữ 0,5 lít sơn đỏ để dặm.'] ],
    note: 'An toàn: bậu cửa sổ ≈ 870, ngay trên bàn 750; cần kính dán an toàn và chốt giới hạn độ mở 100 mm. Tủ, kệ lưới bắt vít vào tường. Đi giữa chân giường và tủ thấp còn ≈ 1 270.', replaces: [] });
},

// ================================================================ 09 · PHÒNG LÀM VIỆC TẦNG 3 · màu của khu: VÀNG + LƯỚI Ô
// bàn (3 250 → 4 650, 3 316 → 3 916) tựa tường B · góc đọc tâm (4 830, 1 770) nhìn ra ban công · lối đi trống dọc tường A y 100 → 1 130
// Ý: phòng dạy màu. Tường vàng treo ba tấm "ô vuông lồng nhau", trần tấm tiêu âm vuông, kệ lưới, đèn ống sữa dài trên bàn.
'09': () => {
  cur = G[3]; LAYER = 'lamviec3'; const L = STY.lib, H = STY.rooms._b(), M = K.M, st = 3, F = K.F(3), Z = F + 3, C = K.CL(3), CH = C - F, nc = { cast: false }, X0 = 2600, X1 = 5298, XR = 6250, YR = 1120, YA = 100, YB = 3920, re = () => { cur = G[3]; LAYER = 'lamviec3'; };
  K.wipe(3, 2600, 5300, 100, 3920, ['lamviec3']); K.relight('lv3', 3, 2600, 5300, 100, 3920);
  { const i = LREC.findIndex(o => o.r === 'hl3' && o.t === 'dl' && o.x === 5900 && o.y === 700); if (i >= 0) { LREC.splice(i, 1); RC.hl3.den--; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } }
  // ---- NỀN
  K.floor(3, X0, X1, YA, YB, M.floorOak); K.floor(3, 2570, X0, 755, 3265, M.floorOak); K.floor(3, X1, 6250, YA, YR, M.floorOak); K.floor(3, 6250, 6300, 165, 1065, M.floorOak); K.on('san', () => K.box(6297, 6303, 165, 1065, F, F + 5, M.brass, nc));
  const VG = L.paint('vang'), DEN = L.lac('den'), TR = L.lac('trang');
  K.on('san', () => K.item('Dải sàn đen, trắng', () => { K.box(X0, 6250, 1130, 1150, F, F + 4, DEN, nc); K.box(X0, 5298, 1158, 1164, F, F + 4, TR, nc); }));
  L.walls(3, [['x', X0, 1, YA, YB, 0, CH, M.p1, [[755, 3265, 0, 2430]]], ['x', X1, -1, YR - 4, YB, 0, CH, M.p1], ['y', YB, -1, X0, X1, 0, CH, M.p1], ['y', YR, -1, X1, XR, 0, CH, M.p1], ['x', XR, -1, YA, YR, 0, CH, M.p1, [[165, 1065, 0, 2180]]],
    ['y', YA, 1, X0, 5300, 0, CH, VG], ['x', 5300, -1, YA, 204, 0, CH, VG], ['y', 200, 1, 5296, 5504, 0, CH, VG], ['x', 5500, 1, YA, 204, 0, CH, VG], ['y', YA, 1, 5500, XR, 0, CH, VG]]);
  L.skirt(3, [['y', 104, 1, X0 + 4, 5296], ['x', 5296, -1, 104, 212], ['y', 204, 1, 5288, 5512], ['x', 5504, 1, 104, 216], ['y', 104, 1, 5516, XR - 16], ['y', YR - 4, -1, 5286, XR - 16], ['x', X0 + 4, 1, 116, 752], ['x', X0 + 4, 1, 3268, 3916], ['x', X1 - 4, -1, 1116, 3916], ['y', 3916, -1, X0 + 16, X1 - 16]]);
  // ---- CỬA cuối hốc: khuôn suốt tường, cánh mở vào hốc, dừng ≈ 84,5°
  K.on('cua', () => K.item('Cửa phòng 900 × 2 200, mở vào hốc', () => { const w = DEN;
    for (const [a, b] of [[6232, 6246], [6354, 6368]]) { K.box(a, b, 121, 165, Z, F + 2224, w, nc); K.box(a, b, 1065, 1109, Z, F + 2224, w, nc); K.box(a, b, 165, 1065, F + 2180, F + 2224, w, nc); }
    K.box(6246, 6354, 165, 185, Z, F + 2180, w, nc); K.box(6246, 6354, 1045, 1065, Z, F + 2180, w, nc); K.box(6246, 6354, 185, 1045, F + 2160, F + 2180, w, nc); K.box(6280, 6292, 185, 197, Z, F + 2160, w, nc); K.box(6280, 6292, 1033, 1045, Z, F + 2160, w, nc);
    L.at(6230, 187, 0, -5.5, () => { K.box(-856, 0, 4, 44, F + 9, F + 2156, TR); for (const z of [250, 1100, 1950]) K.cyl(3, 0, F + z, F + z + 90, 7, L.chrome, { seg: 10 });
      for (const [c, d] of [[44, 1], [4, -1]]) L.onWall('y', c, d, -428, 0, () => { const x = -d * 340; K.box(-428, 428, 0, 4, F + 9, F + 219, DEN); K.box(x - 88, x + 88, 0, 5, F + 905, F + 1095, L.lac('xanh')); L.tb([[x, 4, F + 930], [x, 50, F + 930], [x, 50, F + 1070], [x, 4, F + 1070]], 8, L.chrome, { R: 18, n: 3 }); K.box(-60, 60, 0, 6, F + 1600, F + 1720, L.lac('vang')); }); }); })); re();
  // ---- TRẦN: tấm tiêu âm vuông treo + khe rèm
  K.on('tran', () => K.item('6 tấm tiêu âm vuông 760', () => { for (const [x, y, h, c] of [[3300, 1500, 80, 'trang'], [4100, 1500, 110, 'xam'], [4900, 1500, 80, 'trang'], [3300, 2300, 110, 'chi'], [4100, 2300, 80, 'trang'], [4900, 2300, 110, 'vang']]) { L.round(x - 380, x + 380, y - 380, y + 380, C - h, C - h + 40, 6, L.fab(c, 12)); for (const a of [-1, 1]) for (const b of [-1, 1]) K.box(x + a * 300 - 2, x + a * 300 + 2, y + b * 300 - 2, y + b * 300 + 2, C - h + 40, C, DEN); } }));
  K.on('den', () => K.item('LED trên tấm tiêu âm', () => { for (const y of [1900]) K.box(2950, 5250, y - 6, y + 6, C - 32, C - 24, M.led, nc); })); K.rec('lv3', 'strip', { x: 4100, y: 1900, txt: 'khe giữa hai hàng tấm tiêu âm, 2,3 m' }); K.glow('z', C - 3, -1, 2900, 5290, 1300, 2500, { type: 'pool', k: 0.6 });
  K.on('tran', () => K.item('Khe rèm âm trần 150', () => { K.box(2622, 2772, YA + 4, YB - 4, C - 2, C - 1, L.teakD, nc); for (const x of [2645, 2715]) K.box(x - 9, x + 9, YA + 4, YB - 4, C - 6, C - 2, TR, nc); K.box(2772, 2786, YA + 4, YB - 4, C - 80, C - 1, DEN, nc); }));
  // ---- BÀN 1 400 × 600
  const DT = Z + 747, BX = 3950;
  L.desk(BX, 3612, 180, { st: 3, w: 1400, d: 600, h: 747, box: 'do', bw: 360, bh: 130, side: 1, name: 'Bàn ống thép 1 400 × 600 × 750' });
  K.item('Máng cáp, khe luồn dây', () => { K.box(3480, 4420, 3872, 3876, DT - 150, DT - 40, DEN); K.box(3480, 4420, 3790, 3872, DT - 153, DT - 150, DEN); K.box(3680, 4220, 3878, 3900, DT, DT + 1.5, L.lac('chi'), nc); });
  K.item('Màn hình 27 inch', () => { K.box(3810, 4090, 3690, 3850, DT, DT + 10, L.chrome); L.tb([[BX, 3800, DT + 8], [BX, 3800, DT + 330]], 16, L.chrome); L.round(3643, 4257, 3748, 3772, DT + 150, DT + 512, 5, DEN); const c = K.cvs(960, 540), g = c.getContext('2d'); g.fillStyle = '#ecebe5'; g.fillRect(0, 0, 960, 540); g.fillStyle = '#1e1e20'; g.fillRect(0, 380, 960, 14); g.fillStyle = '#c8281e'; g.beginPath(); g.arc(300, 270, 150, 0, 7); g.fill(); g.fillStyle = '#1d4f9f'; g.fillRect(420, 190, 190, 190); g.fillStyle = '#f2b812'; g.beginPath(); g.moveTo(660, 380); g.lineTo(860, 380); g.lineTo(860, 150); g.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; const m = add(new THREE.PlaneGeometry(600 * S, 348 * S), new THREE.MeshBasicMaterial({ map: t, color: '#c4c4c4' }), nc); m.rotation.y = Math.PI; m.position.copy(V3([BX, 3746.5, DT + 331])); });
  K.item('Bàn phím, chuột, sổ, ống bút', () => { K.box(3560, 4330, 3345, 3640, DT, DT + 3, L.fab('ni', 14), nc); L.round(3700, 4060, 3420, 3540, DT + 4, DT + 18, 4, TR); K.inst(K.UNIT, L.lac('chi'), [...Array(60)].map((_, i) => ({ p: [3720 + (i % 15) * 22.8, 3440 + Math.floor(i / 15) * 26, DT + 20], s: [19, 5, 21], c: i === 14 ? new THREE.Color('#ff6a55') : new THREE.Color('#ffffff') })), false); L.ball(4160, 3480, DT + 14, 30, TR, [1, 1.7, 0.55]);
    L.books(4500, 3560, DT, ['xanh', 'trang'], { w: 210, d: 150 }); L.cap(4560, 3790, DT, DT + 110, 42, DEN, 28); for (const [a, b, c] of [[8, 8, 'do'], [-10, 4, 'vang'], [4, -12, 'xanh']]) K.bar([4560 + a, 3790 + b, DT + 30], [4560 + a * 2.4, 3790 + b * 2, DT + 190], 7, 7, L.lac(c)); });
  L.tableLamp(3390, 3740, DT, { h: 400, r: 92, col: 'vang', rot: 180 }); K.rec('lv3', 'table', { x: 3390, y: 3740, txt: 'đèn đĩa vàng 6 W 2 700 K' });
  L.line('x', 3330, 4570, 3500, F + 2060, { zt: C, r: 24 }); K.rec('lv3', 'pendant', { x: BX, y: 3500, txt: 'ống sữa dài 1 240 treo trên bàn, 20 W, 4 000 K, UGR < 19' });
  // ---- TƯỜNG B: bảng ghim vuông + kệ lưới
  L.relief('y', 3916, -1, 3330, F + 1720, [['v', 0, 60, 760, 760, L.fab('den', 9), 0, 18], ['v', -180, 230, 190, 250, 'trang', 18, 20], ['v', 60, 270, 150, 150, 'vang', 18, 20], ['v', 160, -20, 220, 160, 'xam', 18, 20], ['v', -140, -110, 150, 210, 'do', 18, 20], ['o', -180, 335, 9, 'bac', 20, 28], ['o', 60, 325, 9, 'bac', 20, 28], ['o', 160, 40, 9, 'bac', 20, 28], ['o', -140, -25, 9, 'bac', 20, 28]], 'Bảng ghim nỉ đen 760 × 760');
  L.gridShelf('y', 3916, -1, 4650, F + 1330, { cols: 4, rows: 3, cw: 290, ch: 300, depth: 225, name: 'Kệ lưới 1 160 × 900 × 225', panels: [[0, 0, 'xanh'], [3, 2, 'do'], [2, 1, 'xam'], [1, 2, 'den', 'h']] });
  K.item('Sách, gốm trên kệ', () => L.onWall('y', 3916, -1, 4650, F + 1330, () => { const X = i => 435 - i * 290, Q = j => 8 + j * 300, sp = (i, j, l) => L.spines(X(i) - 125, 20, 180, Q(j), l); sp(1, 0, [[28, 230, 'den'], [22, 215, 'trang'], [34, 240, 'do'], [26, 220, 'xam'], [30, 235, 'vang'], [24, 210, 'den'], [32, 225, 'xanh']]); sp(3, 0, [[30, 220, 'trang'], [26, 240, 'vang'], [34, 225, 'den'], [22, 210, 'do']]); sp(0, 1, [[36, 245, 'xam'], [24, 215, 'do'], [28, 230, 'trang'], [30, 220, 'xanh'], [26, 235, 'den'], [22, 205, 'vang']]); sp(2, 2, [[26, 225, 'xanh'], [32, 240, 'den'], [24, 210, 'trang'], [30, 230, 'xam'], [28, 220, 'do']]); L.vase(X(0), 115, Q(0), 'cau', ['trang', 'do'], 0.95); L.vase(X(2), 115, Q(0), 'chong', ['den', 'vang', 'trang'], 0.95); L.vase(X(2), 115, Q(1), 'non', ['vang', 'den'], 0.95); L.vase(X(3), 115, Q(1), 'tru', ['do', 'trang'], 1); L.vase(X(0), 115, Q(2), 'chen', ['den'], 0.95); L.vase(X(3), 115, Q(2), 'cau', ['trang', 'den'], 0.9); }));
  // ---- GHẾ LÀM VIỆC: khung mạ, lưng và ngồi vuông bọc nỉ, xoay
  L.contact(3, 3640, 4240, 2680, 3240, 0.32);
  K.item('Ghế xoay khung mạ 620 × 620', () => L.at(3960, 2960, Z, -17, () => { const Cc = L.chrome, m = L.fab('den'); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3, c = Math.cos(a), s = Math.sin(a); L.tb([[0, 0, 120], [c * 300, s * 300, 82]], 14, Cc); const o = K.cyl(0, 0, -22, 22, 32, L.rub, { seg: 20 }); o.rotation.z = Math.PI / 2; o.rotation.y = a; o.position.copy(V3([c * 300, s * 300, 34])); K.cyl(c * 300, s * 300, 50, 84, 9, Cc, { seg: 10 }); }
    K.cyl(0, 0, 90, 290, 26, Cc); K.cyl(0, 0, 290, 420, 16, DEN); K.box(-120, 120, -120, 120, 414, 430, DEN); L.round(-250, 250, -230, 250, 430, 492, 20, m); for (const s of [-1, 1]) { L.tb([[s * 268, 190, 452], [s * 268, -250, 452], [s * 268, -330, 1080]], 12, Cc, { R: 70, seg: 10 }); L.tb([[s * 268, 130, 452], [s * 300, 130, 660], [s * 300, -270, 660]], 10, Cc, { R: 40 }); L.round(s * 300 - 24, s * 300 + 24, -190, 120, 664, 686, 6, L.rub); }
    for (const [y, z] of [[190, 452], [-324, 1040]]) L.rod([-268, y, z], [268, y, z], 9); const b1 = L.round(-256, 256, -24, 24, -190, 190, 16, m); b1.position.copy(V3([0, -276, 730])); b1.rotation.x = -0.126; const b2 = L.round(-200, 200, -24, 24, -65, 65, 16, L.fab('vang')); b2.position.copy(V3([0, -312, 1010])); b2.rotation.x = -0.126; }));
  // ---- GÓC ĐỌC
  L.rug(3, 3080, 5250, 1190, 2400, 'khoi', { n: 8, cols: ['#f2b812', '#1e1e20', '#8b9093', '#1e1e20', '#8b9093', '#c8281e'], bg: '#e4e4de' });
  L.hoop(4800, 1790, 78, { st: 3, lift: 10, col: 'ni', bcol: 'ni' }); L.stool(4130, 1800, { st: 3, lift: 10, r: 200, h: 390, col: 'den' });
  K.item('Gối vàng', () => L.at(4800, 1790, Z + 10, 78, () => L.cushion(0, -135, 560, 380, 280, 110, 1.2, 'vang', 0.06)));
  L.side(4880, 2560, { st: 3, r: 185, h: 500, col: 'do', dir: 90 }); K.item('Sách, cốc', () => { const z = L.books(4860, 2540, Z + 500, ['trang', 'den'], { w: 190, d: 140 }); L.cup(4980, 2650, Z + 500, 'xanh'); });
  L.contact(3, 4990, 5250, 2840, 3100, 0.3); L.floorLamp(5110, 2960, { st: 3, kind: 'ong', h: 1640, rot: 60 }); K.rec('lv3', 'floor', { x: 5110, y: 2960, txt: 'ba ống sữa so le, 3 × 5 W 2 700 K' });
  L.art('x', X1 - 4, -1, 1400, 2140, F + 1180, F + 2140, 'bacthang', { passe: 30 });
  // ---- TƯỜNG A: phông gọi video, ba tấm vuông lồng nhau
  L.relief('y', YA + 4, 1, 4250, F + 1640, [[-700, ['den', 'ni', 'chi', 'trang']], [0, ['trang', 'xam', 'do', 'den']], [700, ['xanh', 'den', 'xam', 'trang']]].flatMap(([x, cs]) => cs.map((c, i) => { const q = 660 * (1 - i * 0.25); return ['v', x, -(660 - q) * 0.22, q, q, L.fab(c, 10), 0, 16 + i * 12]; })), 'Ba tấm nỉ ô vuông lồng nhau 2 060 × 660');
  H.ac(3, 4260, 5060, YA + 4, F + 2390, F + 2670);
  { const z = L.pot(2965, 390, { st: 3, r: 160, h: 460, col: 'den' }); H.fit(K.plant(2965, 390, z, { h: 1350, r: 310, kind: 'fan', n: 50 }), 2800, 3190, 112, 760); }
  // ---- RÈM
  K.on('cua', () => K.item('Voan trắng, rèm cản sáng xám dải đen', () => { L.drape('y', 2645, 600, 800, Z + 9, C - 6, { mat: L.sheer, amp: 20, wl: 40 }); L.drape('y', 2645, 3230, 3420, Z + 9, C - 6, { mat: L.sheer, amp: 20, wl: 40 }); for (const [a, b] of [[120, 600], [3440, 3890]]) { L.drape('y', 2715, a, b, Z + 9, Z + 420, { col: 'den', amp: 30, wl: 64 }); L.drape('y', 2715, a, b, Z + 420, C - 6, { col: 'xam', amp: 30, wl: 64 }); } }));
  // ---- ĐÈN, ĐIỆN
  for (const [x, y] of [[3150, 600], [5110, 600], [2990, 3330], [4950, 3330]]) K.E.dl('lv3', 3, x, y); K.E.dl('lv3', 3, 4130, 640, 'spot'); K.E.dl('lv3', 3, 5780, 610); re();
  const redo = (r, x0, x1, y0, y1, h0, h1, k, n) => { K.wipe(3, x0, x1, y0, y1, ['dien'], h0, h1); RC[r][k] -= n; };
  redo('lv3', 3300, 4600, 3880, 3925, 780, 920, 'so', 4); RC.lv3.tv -= 2; for (const x of [3500, 4400]) K.E.el('lv3', 3, 'y', 3916, -1, x, 850, 'so', 2, 146); K.E.el('lv3', 3, 'y', 3916, -1, 3950, 850, 'tv', 2);
  redo('lv3', 4500, 4700, 95, 120, 2200, 2400, 'hv', 1); K.E.el('lv3', 3, 'y', YA + 4, 1, 5160, 2500, 'hv'); redo('bc3', 2595, 2620, 3200, 3400, 1200, 1400, 'sw', 2); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'bc3' && LREC[i].t === 'sw') LREC.splice(i, 1); K.E.el('bc3', 3, 'x', X0 + 4, 1, 3335, 1300, 'sw', 2); re();
  K.glow('y', YA + 56, 1, 3000, 5200, 900, 2750, { type: 'cone', k: 0.24, st }); K.glow('x', X1 - 5, -1, 2450, 3450, 1200, 2500, { from: 'bottom', type: 'cone', k: 0.3, st }); K.glow('z', DT + 5, 1, 3270, 4640, 3330, 3880, { type: 'pool', k: 0.22 }); K.glow('y', YR - 4, -1, 5380, 6180, 700, 2800, { type: 'cone', k: 0.2, st });
  K.light(3850, 1420, C - 850, { i: 1.65, d: 5.6 }); K.light(5780, 660, F + 2150, { i: 0.5, d: 2.6 }); K.light(BX, 3340, F + 1960, { i: 0.8, d: 3.4 }); K.light(5000, 2850, F + 1250, { i: 0.65, d: 3.2 });
  L.done(); H.pack([['Bàn 1 400 × 600, máy tính', ['Bàn ống', 'Máng cáp', 'Màn hình', 'Bàn phím']], ['Kệ lưới, bảng ghim', ['Kệ lưới', 'Sách, gốm', 'Bảng ghim']], ['Góc đọc', ['Ghế bành', 'Gối vàng', 'Đôn', 'Bàn phụ', 'Sách, cốc']]]);
  K.view(3, 'Bàn làm việc', 4060, 800, [3760, 3600, 1300]); K.view(3, 'Từ bàn nhìn góc đọc', 2960, 2560, [4760, 640, 1130]); K.view(3, 'Phông họp trực tuyến', 3330, 2620, [4180, 100, 1330]);
  K.spec({ title: 'Hồ sơ · Phòng làm việc tầng 3', style: 'Phòng dạy màu: tường vàng treo ba tấm vuông lồng nhau làm phông gọi video, kệ lưới, trần tấm tiêu âm vuông, bàn ống thép dưới một ống sữa dài.',
    palette: [['Vàng', '#f2b812', 'Tường trục A và hốc vào, phông họp'], ['P1 trắng', '#f3f3ef', 'Tường bàn làm việc, mặt tiền, trục 3'], ['Đen', '#1e1e20', 'Kệ lưới, mặt bàn, bảng ghim, ghế'], ['Xám nỉ', '#6f7477', 'Ghế vòng'], ['Đỏ', '#c8281e', 'Hộc bàn, bàn phụ, một ô kệ'], ['Xanh', '#1d4f9f', 'Ô tay nắm cửa, một tấm vuông'], ['Linoleum xám đậm', '#9da3a5', 'Sàn']],
    rows: [
      ['Mặt bằng', 'Phòng chữ L <b>11,28 m²</b>: x 2 600 → 5 298, y 100 → 3 920 và hốc vào x 5 298 → 6 250, y 100 → 1 120. Không có tủ. Sau tường trục 3 là WC.'],
      ['Sàn', 'Linoleum cuộn #9da3a5 chạy liền vào hốc, dải đen 20 đánh dấu lối đi dọc tường A, nẹp mạ 6 ở x 6 300. Thảm dệt 2 170 × 1 210 có đế chống trượt. Bánh ghế phải là loại mềm.'],
      ['Tường', 'Vàng #f2b812 và P1 #f3f3ef, sơn mờ, phối theo mẫu. Người ngồi bàn nhìn tường trắng nên không mỏi mắt; màu đậm nằm sau lưng.'],
      ['Tiêu âm', 'Trần: 6 tấm vuông 760 lõi bông bọc vải, hạ 80 – 110, ty thép bắt khung xương gia cường. Tường A: 3 tấm nỉ PET 660 × 660, 4 lớp. Chọn vật liệu có chứng nhận chống cháy lan.'],
      ['Cửa phòng', 'Lỗ <b>900 × 2 200</b> (y 165 → 1 065), lọt lòng 860. Cánh trắng 856 × 40, tấm chân đen, ô xanh ôm tay nắm chữ U, bản lề phía tường A, mở vào hốc, chặn ở ≈ 84°. Ron cao su và ron sập đáy.'],
      ['Cửa mặt tiền', '<b>T3:</b> lùa 3 cánh nhôm đen, lọt lòng <b>2 400 × 2 400</b> (y 810 → 3 210), lỗ xây y 755 → 3 265. <b>T2:</b> lùa 2 cánh, lỗ <b>2 700</b> (y 634 → 3 334). <b>T1 cửa chính:</b> 4 cánh, lọt lòng 2 970, mở về phía gara. <b>Cổng T1:</b> 4 cánh 2 970 × 2 400 mở ra ngoài.'],
      ['Rèm', 'Khe âm trần 150, diềm đen 80. Voan trắng sát kính; rèm cản sáng xám đáy đen xếp hai bên, kéo từ 14 giờ chắn nắng Tây Bắc.'],
      ['Bàn', '<b>1 400 × 600 × 750</b>, x 3 250 → 4 650, mặt linoleum đen, hai khung ống kín, một hộc đỏ 360, máng cáp 940 × 82, khe luồn dây 540 × 22. Màn hình 27″ mép trên ≈ +1 265, vuông góc cửa kính nên ít loá.'],
      ['Ghế làm việc', 'Ghế xoay khung mạ, nệm và lưng nỉ đen, tựa đầu vàng, 5 bánh PU mềm. Khi mua cần bản chỉnh được độ cao, ngả và đỡ thắt lưng.'],
      ['Kệ, bảng ghim', 'Kệ lưới 4 × 3 ô, 1 160 × 900 × 225 từ +1 330, tải ≤ 25 kg/m, bắt vào tường gạch. Bảng ghim nỉ đen 760 × 760.'],
      ['Góc đọc', 'Ghế hai vòng tròn nỉ xám, đôn Ø400, bàn phụ đỏ Ø370, đèn ba ống sữa 1 640, tranh thang độ xám 740 × 960. Dải dọc tường A trống ≈ 1 050 từ hốc ra ban công. Trong hốc: 1 012, tại cột còn 912; khi cửa mở còn ≈ 800.'],
      ['Đèn', 'Ống sữa 1 240 trên bàn 20 W 4 000 K, đáy +2 036; mục tiêu <b>500 lux</b> mặt bàn, đo khi nghiệm thu. LED khe trần 2,3 m 8 W/m 2 700 K. 5 downlight + 1 spot 7 W 3 000 K. CRI ≥ 90, IP20, dimmer.'],
      ['Điện, điều hoà', '2 ổ đôi + ổ mạng cao 850. Điều hoà tường A x 4 260 → 5 060, đáy +2 390, ổ dời x 5 160. Công tắc ban công ở y 3 335.'],
      ['Bảo trì, chi phí', 'Hút bụi nỉ, thảm hằng tuần; ống mạ lau khăn khô. Mức chi phí ước tính: <b>trung bình</b>; ưu tiên ghế làm việc và tấm tiêu âm.'] ],
    note: 'Nỉ, thảm, rèm chỉ giảm vang trong phòng, không cách âm với đường phố. Kích thước cần đo lại tại công trình trước khi đặt đồ.', replaces: ['Phòng làm việc tầng 3'] });
},

// ================================================================ 10 · WC, GIẶT SẤY, KHO KỆ, GIẾNG TRỜI, HÀNH LANG TẦNG 3 · màu của khu: XANH
// WC x 5 398 → 6 599, y 1 220 → 2 895 · giặt x 6 699 → 8 020, y 1 120 → 3 920 · giếng trời x 5 500 → 6 300, y 3 020 → 3 820 · hành lang x 6 350 → 8 120, y 100 → 1 120
// Ý: tam giác. Tường giặt lát gạch nửa vuông xanh – trắng xếp thành chong chóng; tường sen xanh đặc; cửa máy giặt là hai đĩa tròn, tủ là khối vuông.
'10': () => {
  cur = G[3]; LAYER = 'giat3'; const L = STY.lib, H = STY.rooms._b(), M = K.M, st = 3, F = K.F(3), CLh = K.CL(3) - F, HD = 2180, nc = { cast: false }, CER = H.cer, dark = L.teakD, DEN = L.lac('den'), TR = L.lac('trang'), re = () => { cur = G[3]; LAYER = 'giat3'; };
  const b = (x0, x1, y0, y1, h0, h1, m, o) => K.box(x0, x1, y0, y1, F + h0, F + h1, m, o), rb = (x0, x1, y0, y1, h0, h1, r, m) => L.round(x0, x1, y0, y1, F + h0, F + h1, r, m);
  const rodX = (x0, x1, y, h, r, m, seg = 28) => { const c = K.cyl(0, 0, 0, x1 - x0, r, m, { seg }); c.rotation.z = Math.PI / 2; c.position.copy(V3([(x0 + x1) / 2, y, F + h])); return c; }, rodY = (x, y0, y1, h, r, m, seg = 12) => { const c = K.cyl(0, 0, 0, y1 - y0, r, m, { seg }); c.rotation.x = Math.PI / 2; c.position.copy(V3([x, (y0 + y1) / 2, F + h])); return c; };
  // ---- gỡ đèn, ổ cũ (như r10)
  { const drop = f => { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) if (f(LREC[i])) { LREC.splice(i, 1); n++; } return n; }, lit = o => !['sw', 'sw2'].includes(o.t);
    const nf = K.find(3, 6750, 6850, 90, 130, ['den']).length ? 1 : 0; K.wipe(3, 6350, 8000, 90, 1120, ['den']);
    let n = drop(o => o.r === 'hl3' && lit(o) && o.x > 6350 && o.x < 7950); if (drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 700)) { n++; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); }
    n += drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 2000); RC.hl3.den = Math.max(0, RC.hl3.den - n - nf);
    K.relight('gs3', 3, 5398, 8020, 1120, 3920); if (K.wipe(3, 8000, 8025, 3200, 3400, ['dien'])) RC.gs3.hv -= 2; if (K.wipe(3, 8000, 8025, 1550, 1750, ['dien'])) RC.gs3.so -= 2;
    if (K.wipe(3, 6395, 6420, 3600, 3800, ['dien'])) { RC.gs3.sw -= 1; drop(o => o.r === 'gs3' && o.t === 'sw' && o.c === 6400); }
    K.wipe(3, 5490, 6110, 2930, 2960, ['cua']); K.wipe(3, 6340, 6360, 3000, 3610, ['cua']); }
  K.E.el('gs3', 3, 'x', 8012, -1, 2820, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 3110, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 1450, 1120, 'so', 2, 146); K.E.el('gs3', 3, 'x', 6707, 1, 2370, 1300, 'sw', 1); re();
  // ---- BỀ MẶT
  const XG = L.tiles('xanh', { w: 100, joint: 3, grout: '#dfe5ea', n: 8, z0: F }), KEM = L.tiles('#f6f6f3', { w: 100, joint: 3, grout: '#a4a9ab', n: 8, z0: F }), SL = K.std({ color: '#2a2b2d', roughness: 0.4 }), P3 = K.mineral('#e4e6e4');
  const TAM = (() => { const n = 8, P = 1024, q = P / n, k = K.cvs(P), g = k.getContext('2d'); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i * q, y = j * q, c = [[x, y], [x + q, y], [x + q, y + q], [x, y + q]], r = [[0, 1], [3, 2]][j % 2][i % 2], sp = (i * 5 + j * 3) % 17 === 4 ? '#f2b812' : (i * 3 + j * 7) % 23 === 9 ? '#1e1e20' : '#1d4f9f', p = c.filter((_, e) => e !== (r + 2) % 4); g.fillStyle = '#f6f6f3'; g.fillRect(x, y, q, q); g.fillStyle = sp; g.beginPath(); p.forEach(v => g.lineTo(...v)); g.fill(); g.strokeStyle = '#c3cad0'; g.lineWidth = 3; g.strokeRect(x, y, q, q); } const t = K.tx(k, 150 * n); t.offset.y = -F / (150 * n); return K.std({ map: t, roughness: 0.24 }); })();
  K.on('san', () => K.item('Sàn gốm nhỏ', () => { const fl = (x0, x1, y0, y1, m) => b(x0, x1, y0, y1, 0, 3, m, nc); fl(6350, 8120, 100, 1120, M.floorT1); fl(6300, 6350, 165, 1065, M.floorT1); fl(6699, 7400, 1120, 1220, M.floorWet); fl(6699, 8020, 1220, 3920, M.floorWet); fl(6400, 6699, 2995, 3920, M.floorWet); b(6699, 7400, 1117, 1123, 0, 4.5, M.brass, nc);
    K.ext('y', [[5398, F], [5398, F + 3], [5480, F + 3], [6599, F + 19], [6599, F]], 1220, 2895, M.floorWet, [], nc); b(6595, 6703, 1395, 2094, 0, 24, SL, nc); b(5499, 6101, 2895, 3024, 1372, 1380, SL, nc); b(6296, 6404, 3015, 3595, 1072, 1080, SL, nc); }));
  L.walls(3, [['y', 100, 1, 6350, 7920, 0, CLh, M.p1], ['y', 200, 1, 7920, 8120, 0, CLh, M.p1], ['x', 7920, -1, 100, 200, 0, CLh, M.p1], ['x', 6350, 1, 100, 1120, 0, CLh, M.p1, [[165, 1065, 0, HD]]], ['y', 1120, -1, 6350, 6699, 0, CLh, M.p1], ['y', 1120, -1, 7400, 8120, 0, CLh, M.p1], ['x', 7400, -1, 1116, 1224, 0, CLh, M.p1], ['x', 8120, 1, 1116, 1270, 0, CLh, M.p1]]);
  const WX = [[1395, 2094, 0, HD]], WW = [[5499, 6101, 1380, HD]], WK = [[3015, 3595, 1080, HD]];
  K.on('tuongngan', () => K.item('Gạch men và sơn', () => {
    const s = (...a) => K.skin(3, ...a), two = (f, c, d, a0, a1, t, holes = []) => { s(f, c, d, a0, a1, 0, HD, t, holes, 8); s(f, c, d, a0, a1, HD, CLh, M.p1); }, full = (f, c, d, a0, a1, t) => s(f, c, d, a0, a1, 0, CLh, t, [], 8);
    b(8020, 8120, 1220, 1270, 0, CLh, M.p1);
    full('x', 5398, 1, 1220, 2895, XG); two('y', 1220, 1, 5398, 6599, KEM); two('x', 6599, -1, 1220, 2895, KEM, WX); s('y', 2895, -1, 5398, 6599, 0, HD, KEM, WW, 8); b(5398, 6599, 2785, 2895, HD, CLh, M.p1);
    // hộp kỹ thuật 110 góc sen, hốc vuông viền vàng
    K.ext('y', [[5402, F], [5880, F], [5880, F + CLh], [5402, F + CLh]], 1228, 1322, KEM, [[[5450, F + 1050], [5830, F + 1050], [5830, F + 1410], [5450, F + 1410]]], nc); b(5440, 5840, 1228, 1234, 1040, 1420, L.lac('vang'));
    two('x', 6699, 1, 1120, 2995, KEM, WX); full('y', 1220, 1, 7400, 8020, TAM); full('x', 8020, -1, 1220, 3305, TAM); two('y', 2995, 1, 6400, 6707, KEM); s('x', 6400, 1, 2995, 3920, 0, HD, KEM, WK, 8); s('x', 6400, 1, 2995, 3920, HD, CLh, M.p1); two('y', 3920, -1, 6400, 7635, KEM); b(7635, 8020, 3305, 3920, 0, CLh, M.p1); two('x', 7635, -1, 3305, 3920, KEM);
    for (const [p, q] of [[5499, 5503], [6097, 6101]]) b(p, q, 2888, 2999, 1380, HD, KEM); b(5499, 6101, 2888, 2999, HD - 4, HD, KEM); for (const [p, q] of [[3015, 3019], [3591, 3595]]) b(6296, 6407, p, q, 1080, HD, KEM); b(6296, 6407, 3015, 3595, HD - 4, HD, KEM);
    // giếng trời: trắng xám, vách y 3 820 xanh có thang ô vuông trắng
    const MT = K.mineral('#1d4f9f'); b(5398, 5500, 2995, 3920, 0, CLh, P3); b(5500, 6300, 3820, 3920, 0, CLh, MT); s('x', 6300, -1, 2995, 3820, 0, CLh, P3, WK); s('y', 2995, 1, 5500, 6300, 0, CLh, P3, WW);
    for (const [f, c, d, a0, a1] of [['x', 5500, 1, 3020, 3820], ['x', 6300, -1, 3020, 3820], ['y', 3020, 1, 5500, 6300], ['y', 3820, -1, 5500, 6300]]) { const m = c === 3820 ? MT : P3; s(f, c, d, a0, a1, CLh - 12, 3380, m); s(f, c, d, a0, a1, -520, 0, m); }
    for (let i = 0; i < 6; i++) b(5560 + i * 110, 5670 + i * 110, 3808, 3820, 500 + i * 260, 760 + i * 260, P3, nc);
  }));
  L.skirt(3, [['y', 104, 1, 6366, 7920], ['x', 7916, -1, 104, 216], ['y', 204, 1, 7904, 8120], ['y', 1116, -1, 6366, 6695], ['y', 1116, -1, 7404, 8136], ['x', 8124, 1, 1104, 1266]]);
  // ---- HÀNH LANG: tranh dài, đèn đĩa
  L.art('y', 104, 1, 6560, 7760, F + 1230, F + 1910, 'day', { name: 'Tranh dây căng 1 200 × 680', passe: 30 });
  L.pendant(7160, 640, F + 2280, F + CLh, { kind: 'ba', R: 190, h: 200, col: 'xanh' }); K.rec('hl3', 'pendant', { x: 7160, y: 640, txt: 'ba đĩa Ø380 xanh, trắng, đen, 9 W 2 700 K, đáy +2 280' });
  // ---- CỬA, CỬA SỔ
  K.on('cua', () => K.item('Cửa WC 700 × 2 100, ba ô kính vuông', () => { b(6593, 6705, 1395, 1417, 24, HD, DEN); b(6593, 6705, 2072, 2094, 24, HD, DEN); b(6593, 6705, 1417, 2072, HD - 22, HD, DEN);
    for (const [x0, x1] of [[6707, 6721], [6577, 6591]]) { b(x0, x1, 1359, 1403, 3, HD + 36, DEN); b(x0, x1, 2086, 2130, 3, HD + 36, DEN); b(x0, x1, 1403, 2086, HD - 8, HD + 36, DEN); }
    b(5947, 6596, 1420, 1458, 32, HD - 26, TR); b(5947, 6596, 1416, 1462, 32, 232, DEN); for (const h of [250, 1090, 1930]) b(6592, 6604, 1414, 1424, h, h + 100, L.chrome);
    for (const [c, d] of [[1458, 1], [1420, -1]]) L.onWall('y', c, d, 6271, F, () => { for (let i = 0; i < 3; i++) { K.box(-82, 82, 0, 5, 1278 + i * 200, 1442 + i * 200, DEN); K.box(-72, 72, 5, 8, 1288 + i * 200, 1432 + i * 200, L.opal, nc); } const X = -d * 240; K.box(X - 62, X + 62, 0, 5, 905, 1095, L.lac('xanh')); L.tb([[X, 4, 930], [X, 48, 930], [X, 48, 1070], [X, 4, 1070]], 8, L.chrome, { R: 18, n: 3 }); }); }));
  const frost = K.phy({ color: '#efe9d8', roughness: 0.4, transparent: true, opacity: 0.74, depthWrite: false });
  K.on('cua', () => { K.item('Cửa sổ WC 602 × 800, kính mờ', () => { const f = (a, c, h0, h1) => b(a, c, 2925, 2975, h0, h1, M.black); f(5503, 5538, 1380, 2176); f(6062, 6097, 1380, 2176); f(5538, 6062, 1380, 1415); f(5538, 6062, 2141, 2176); f(5538, 6062, 1700, 1725); b(5538, 6062, 2946, 2954, 1415, 1700, frost, nc); for (let i = 0; i < 4; i++) K.bar([5800, 2935, F + 1734 + i * 100], [5800, 2966, F + 1826 + i * 100], 520, 6, frost); });
    K.item('Cửa sổ kho 580 × 1 100, chớp kính', () => { const f = (a, c, h0, h1) => b(6325, 6375, a, c, h0, h1, M.black); f(3019, 3054, 1080, 2176); f(3556, 3591, 1080, 2176); f(3054, 3556, 1080, 1115); f(3054, 3556, 2141, 2176); for (let i = 0; i < 10; i++) K.bar([6366, 3305, F + 1122 + i * 101], [6335, 3305, F + 1214 + i * 101], 500, 6, frost); }); }); re();
  // ---- WC
  H.toilet(F, ([x, y, z]) => [5406 + (y - 1240), 2500 - (x - 6000), z]); L.contact(3, 5460, 6000, 2390, 2610, 0.4, 14);
  K.item('Tủ che máy nước nóng 715 × 330', () => { const y0 = 2066, y1 = 2781; b(5408, 5710, y0 + 16, y1 - 16, 2062, CLh - 3, dark); b(5406, 5734, y0, y1, 2044, 2062, TR); for (const y of [y0, y1 - 18]) b(5406, 5734, y, y + 18, 2062, CLh - 3, TR);
    K.ext('x', [[y0 + 20, F + 2065], [y1 - 20, F + 2065], [y1 - 20, F + CLh - 6], [y0 + 20, F + CLh - 6]], 5712, 5732, TR, [0, 1, 2, 3, 4].flatMap(i => [0, 1, 2].map(j => { const y = y0 + 117 + i * 120, z = F + 2210 + j * 190; return [[y - 34, z - 34], [y + 34, z - 34], [y - 34, z + 34]]; }))); });
  K.item('Sen cây mạ, bát tròn', () => { const x = 5406, y = 1700, Cc = L.chrome; b(x + 26, x + 70, y - 140, y + 140, 1058, 1102, Cc); for (const q of [-75, 75]) rodX(x, x + 30, y + q, 1080, 16, Cc, 18); for (const [q, c] of [[-1, 'xanh'], [1, 'do']]) rodY(x + 48, y + q * 155 - 13, y + q * 155 + 13, 1080, 28, L.lac(c === 'xanh' ? 'trang' : 'do'), 24);
    L.tb([[x + 48, y, F + 1100], [x + 48, y, F + 2130], [x + 340, y, F + 2130], [x + 340, y, F + 2060]], 11, Cc, { R: 55, seg: 12 }); L.cap(x + 340, y, F + 2042, F + 2060, 115, Cc, 48); rodX(x, x + 48, y, 1900, 8, Cc, 12); K.bar([x + 72, y + 12, F + 1545], [x + 128, y + 12, F + 1690], 24, 20, Cc); K.cyl(x + 140, y + 12, F + 1688, F + 1710, 52, Cc, { r2: 40 }).rotation.z = 0.9;
    K.tube([[x + 72, y + 12, F + 1545], [x + 85, y + 60, F + 1150], [x + 80, y + 90, F + 780], [x + 70, y + 50, F + 760], [x + 58, y + 20, F + 1060]], 6, Cc, { seg: 40 });
    rodX(x, x + 34, 2215, 640, 20, Cc, 18); K.cyl(x + 40, 2215, F + 600, F + 720, 11, Cc, { r2: 15, seg: 14 }); K.tube([[x + 40, 2215, F + 600], [x + 50, 2235, F + 330], [x + 45, 2262, F + 260], [x + 20, 2280, F + 330]], 5, Cc, { seg: 24 }); });
  K.item('Vách kính 520 × 2 000 khung đen', () => { b(5418, 5916, 2061, 2067, 16, 2016, M.glassC, nc); for (const [a, c, u, v] of [[5406, 5422, 4, 2020], [5914, 5930, 4, 2020], [5422, 5914, 4, 20], [5422, 5914, 2004, 2020], [5422, 5914, 690, 702], [5422, 5914, 1350, 1362]]) b(a, c, 2056, 2072, u, v, DEN); });
  K.item('Rãnh thu nước 700 × 70', () => { b(5412, 5482, 1335, 2035, 3, 6, M.brass, nc); for (const x of [5424, 5464]) b(x, x + 6, 1345, 2025, 6, 7, dark, nc); });
  K.item('Chai, khăn, giấy, chậu nhỏ', () => { H.pump(5540, 1282, F + 1052, 170, 'trang'); H.pump(5640, 1282, F + 1052, 170, 'do'); b(5700, 5790, 1250, 1305, 1052, 1080, L.lac('den'));
    H.towel(6530, 6560, 2230, 2380, F + 960, F + 1600, 'xanh'); H.towel(6534, 6558, 2530, 2670, F + 1130, F + 1600, 'trang'); rodX(6036, 6144, 2835, 715, 52, TR, 24); L.tb([[6010, 2887, F + 715], [6010, 2835, F + 715], [6165, 2835, F + 715]], 7, L.chrome, { R: 14, n: 3 }); L.cap(5640, 2912, F + 1380, F + 1470, 42, L.lac('vang'), 28); });
  H.fit(K.plant(5640, 2912, F + 1462, { h: 190, r: 95, kind: 'spike', n: 13 }), 5510, 5900, 2800, 2944); L.pegs('x', 6591, -1, 2450, F + 1620, { n: 4, step: 145, cols: ['vang', 'do', 'den'] });
  K.on('tran', () => K.item('Quạt hút tròn', () => { for (const [x, y] of [[5760, 1560], [6980, 3560]]) { K.cyl(x, y, F + CLh - 10, F + CLh, 125, M.p2, nc); for (let i = 0; i < 4; i++) K.cyl(x, y, F + CLh - 11 - i * 0.4, F + CLh - 10, 104 - i * 24, i % 2 ? M.p2 : dark, nc); } }));
  // ---- BÀN GIẶT
  L.cabinet(7725, 1977, 90, { st: 3, w: 1262, d: 560, h: 640, leg: 160, name: 'Tủ giặt 1 262 × 560 ống trượt', cols: [{ k: 'door', side: 1 }, { k: 'door', col: 'den', side: 1 }, { k: 'door', side: -1 }] });
  K.item('Mặt đen +900, chậu sứ 560 × 480 sâu 230', () => { for (const [p, q, cc] of [[1346, 1698, 'vang'], [2264, 2608, 'trang']]) { b(7465, 8008, p, q, 640, 880, TR); b(7445, 7465, p + 3, q - 3, 646, 868, L.lac(cc)); const m = (p + q) / 2; L.tb([[7445, m - 60, F + 820], [7420, m - 60, F + 820], [7420, m + 60, F + 820], [7445, m + 60, F + 820]], 5, L.chrome, { R: 10, n: 2, seg: 6 }); }
    b(7420, 8010, 1344, 1700, 880, 900, SL); b(7420, 8010, 2262, 2612, 880, 900, SL); b(7884, 8010, 1700, 2262, 640, 900, SL);
    const c = CER; rb(7400, 7426, 1702, 2260, 642, 892, 6, c); rb(7858, 7884, 1702, 2260, 642, 892, 6, c); rb(7412, 7872, 1702, 1728, 642, 892, 6, c); rb(7412, 7872, 2234, 2260, 642, 892, 6, c); b(7420, 7864, 1720, 2242, 642, 662, c); K.cyl(7680, 1981, F + 662, F + 666, 40, L.chrome); b(7396, 7400, 1900, 2062, 700, 860, L.lac('xanh'), nc);
    L.cap(7940, 1981, F + 900, F + 910, 30, L.chrome, 28); L.tb([[7940, 1981, F + 905], [7940, 1981, F + 1190], [7765, 1981, F + 1190], [7765, 1981, F + 1120]], 13, L.chrome, { R: 36, seg: 12 }); for (const [q, k] of [[-95, 'do'], [95, 'xanh']]) { L.cap(7940, 1981 + q, F + 900, F + 936, 12, L.chrome, 16); L.cap(7940, 1981 + q, F + 936, F + 956, 26, L.lac(k), 28); } });
  L.mirror('x', 8012, -1, 1981, F + 1520, { w: 600, h: 560, col: 'den' }); H.vline('x', 8012, -1, [1981 - 400, 1981 + 400], F + 1260, F + 1780); re();
  K.item('Kệ đen 1 340 × 220 trên bàn giặt, 2 tầng', () => { for (const z of [1900, 2230]) b(7792, 8012, 1250, 2590, z - 18, z, TR); for (const y of [1250, 1700, 2140, 2576]) { b(7792, 7806, y, y + 14, 1860, 2500, DEN); b(7998, 8012, y, y + 14, 1860, 2500, DEN); } b(7800, 8008, 1714, 2140, 1902, 2212, L.lac('do')); rodX(7780, 7800, 1770, 2060, 14, L.chrome, 20); b(8004, 8010, 2154, 2576, 1900, 2212, L.lac('vang')); });
  K.item('Khăn, chai trên bàn và kệ', () => { H.towel(7805, 7985, 1300, 1560, F + 1900, F + 1945, 'trang'); H.towel(7808, 7982, 1304, 1556, F + 1945, F + 1990, 'xanh'); H.towel(7811, 7979, 1308, 1552, F + 1990, F + 2032, 'trang'); L.vase(7900, 2360, F + 1900, 'cau', ['den', 'trang'], 0.85); L.vase(7900, 1420, F + 2230, 'chen', ['trang'], 0.9); L.vase(7900, 1900, F + 2230, 'chong', ['vang', 'trang', 'do'], 0.85); L.vase(7900, 2360, F + 2230, 'non', ['xanh', 'den'], 0.9);
    H.pump(7930, 2380, F + 900, 140, 'trang'); H.towel(7520, 7750, 2330, 2570, F + 900, F + 936, 'trang'); H.towel(7526, 7744, 2336, 2564, F + 936, F + 970, 'vang'); L.vase(7880, 1470, F + 900, 'tru', ['trang', 'xanh'], 0.95); });
  H.fit(K.plant(7880, 1470, F + 1090, { h: 280, r: 170, kind: 'fan', n: 11 }), 7480, 7998, 1350, 1700);
  K.item('Cầu là gấp, cất khe 125', () => { const p = [[7530, F + 230], [7850, F + 230], [7850, F + 1250], [7740, F + 1540], [7640, F + 1540], [7530, F + 1250]]; K.ext('y', p, 1262, 1292, L.fab('chi', 16)); K.box(7530, 7850, 1292, 1294, F + 700, F + 760, L.fab('do', 16), nc); for (const h of [500, 1300]) b(7640, 7740, 1228, 1262, h, h + 30, L.chrome); });
  // ---- TỦ MÁY GIẶT + SẤY
  K.item('Tủ trắng ôm máy 690 × 610 × 2 866', () => { const x0 = 7410, X1 = 8010, t = CLh - 4; b(x0, X1, 2614, 2632, 3, t, TR); b(x0, X1, 3285, 3303, 3, t, TR); b(7460, X1, 2632, 3285, 3, 60, dark); b(x0, X1, 2632, 3285, 60, 76, TR); b(x0, X1, 2632, 3285, 1804, 1820, TR); b(7436, 7990, 2632, 3285, 1820, t, dark); b(7985, X1 - 6, 2632, 3285, 76, 1804, dark); b(7450, 7990, 2632, 2650, 76, 1804, dark); b(7450, 7990, 3268, 3285, 76, 1804, dark); b(x0 + 2, 7436, 2632, 3285, t - 20, t, TR);
    const z0 = F + 1824, z1 = F + t - 23; b(x0 + 2, 7432, 2634, 2957, 1824, t - 23, TR); b(x0 + 2, 7432, 2960, 3283, 1824, t - 23, TR); K.ext('x', [[2636, z0 + 2], [2955, z0 + 2], [2955, z1 - 2]], x0 - 3, x0 + 2, L.lac('xanh'), [], nc); K.ext('x', [[2962, z0 + 2], [3281, z0 + 2], [2962, z1 - 2]], x0 - 3, x0 + 2, DEN, [], nc); });
  K.item('Máy giặt + máy sấy chồng 598 × 850', () => { const yc = 2959, x0 = 7424, mach = (h, dry, c) => { rb(x0, 7985, yc - 299, yc + 299, h, h + 848, 6, TR); b(x0 - 4, x0 + 1, yc - 290, yc + 290, h + 728, h + 838, DEN); rodX(x0 - 24, x0 - 2, yc, h + 380, 250, L.lac(c), 56); rodX(x0 - 32, x0 - 24, yc, h + 380, 205, L.chrome, 48); rodX(x0 - 36, x0 - 31, yc, h + 380, 182, MAT.blackGlass, 48); for (const [y, k] of dry ? [[yc + 160, 'do']] : [[yc + 60, 'vang'], [yc + 160, 'do']]) rodX(x0 - 24, x0 - 4, y, h + 783, 27, L.lac(k), 24); b(x0 - 7, x0 - 4, yc - 260, yc - 100, h + 763, h + 803, L.lac('xam')); }; mach(77, false, 'xanh'); mach(935, true, 'vang'); b(7440, 7980, yc - 290, yc + 290, 925, 935, dark); });
  // ---- GIÀN PHƠI, CHỔI, PHỄU
  const DS = m => { const c = m.clone(); c.side = THREE.DoubleSide; return c; }, cloth = (x, y0, y1, h, l1, l2, m, ph = 0) => { const g = new THREE.PlaneGeometry(1, 1, 22, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, s = (p.getY(i) + 0.5) * (l1 + l2) - l1, d = Math.abs(s), sg = s < 0 ? -1 : 1, w = Math.min(1, d / 260), k = Math.min(1, d / 14), v = V3([x + sg * k * 13 + Math.sin(u * 15 + ph + sg) * 11 * w, y0 + (y1 - y0) * (0.5 + (u - 0.5) * (1 - 0.05 * w)), F + h + 13 - Math.max(0, d - 8)]); p.setXYZ(i, v.x, v.y, v.z); g.attributes.uv.setXY(i, u * (y1 - y0), s); } g.computeVertexNormals(); return add(g, m); };
  const stripe = (() => { const c = K.cvs(256), g = c.getContext('2d'); g.fillStyle = '#f1f1ed'; g.fillRect(0, 0, 256, 256); [['#1d4f9f', 20, 60], ['#1e1e20', 100, 14], ['#c8281e', 134, 24]].forEach(([k, y, h]) => { g.fillStyle = k; g.fillRect(0, y, 256, h); }); return K.std({ map: K.tx(c, 260), roughness: 1, side: THREE.DoubleSide }); })();
  K.item('Giàn phơi nâng hạ 1 300 × 460', () => { const h = 2470, y0 = 2140, y1 = 3440; for (const x of [6860, 6975, 7090, 7205, 7320]) { rodY(x, y0, y1, h, 11, L.chrome, 14); L.ball(x, y0, F + h, 17, L.lac('do')); L.ball(x, y1, F + h, 17, L.lac('do')); } for (const y of [y0 + 120, y1 - 120]) { b(6845, 7335, y - 8, y + 8, h - 16, h + 16, M.brass); for (const x of [6880, 7300]) K.bar([x, y, F + h + 14], [7090, y, F + CLh - 24], 3, 3, M.black); K.cyl(7090, y, F + CLh - 26, F + CLh, 34, M.brass); }
    cloth(6975, 2480, 2860, h, 400, 330, stripe); cloth(7205, 2920, 3290, h, 330, 300, DS(L.fab('trang', 16)), 2); });
  L.pegs('x', 6707, 1, 2620, F + 1660, { n: 3, step: 140 }); K.item('Chổi, hốt rác', () => { K.cyl(6790, 2480, F + 420, F + 1660, 11, L.chrome, { seg: 10 }); b(6770, 6812, 2390, 2570, 380, 425, DEN); b(6766, 6816, 2395, 2565, 330, 385, L.fab('chi', 12)); K.cyl(6790, 2760, F + 440, F + 1660, 11, L.chrome, { seg: 10 }); K.ext('x', [[2665, F + 220], [2855, F + 220], [2855, F + 440]], 6760, 6820, L.lac('vang')); });
  K.item('Phễu thu sàn tròn, nắp thăm gen', () => { K.cyl(7060, 3530, F + 3, F + 6, 62, M.brass, { seg: 36, cast: false }); K.cyl(7060, 3530, F + 6, F + 6.5, 48, dark, nc); K.cyl(7060, 3530, F + 6.5, F + 7, 36, M.brass, nc); b(7621, 7627, 3335, 3635, 400, 1000, TR); b(7618, 7621, 3350, 3362, 690, 710, M.brass); });
  // ---- KHO KỆ: kệ lưới kịch tầm, hộp màu
  const bin = (x0, x1, y0, y1, h0, h1, c) => { b(x0, x1, y0, y1, h0, h1, L.lac(c)); rodY((x0 + x1) / 2, y0 - 3, y0, h1 - 55, 22, c === 'den' ? TR : dark, 24); };
  L.gridShelf('y', 3912, -1, 7018, F + 100, { cols: 4, rows: 6, cw: 299, ch: 330, depth: 262, name: 'Kệ lưới kho 1 196 × 1 980, 4 × 6 ô' });
  K.item('Hộp màu, khăn, lọ', () => { const y0 = 3664, y1 = 3896, X = i => 6420 + 14 + i * 299, Q = j => 100 + j * 330 + 9; for (const [i, j, c] of [[0, 0, 'xanh'], [1, 0, 'trang'], [2, 0, 'den'], [3, 0, 'trang'], [2, 1, 'do'], [0, 2, 'trang'], [3, 2, 'xanh'], [1, 3, 'vang'], [3, 4, 'den'], [0, 4, 'do'], [2, 5, 'trang'], [1, 5, 'xanh']]) bin(X(i), X(i) + 270, y0, y1, Q(j), Q(j) + 240, c);
    for (const [i, j, n] of [[0, 1, 4], [1, 1, 3], [1, 2, 4], [0, 3, 3], [2, 3, 4], [3, 3, 3]]) for (let e = 0; e < n; e++) H.towel(X(i) + 10 + e * 2, X(i) + 255 - e * 3, y0 + 4, y1, F + Q(j) + e * 54, F + Q(j) + 53 + e * 54, ['trang', 'chi', 'trang', 'xanh'][e]);
    for (const [e, h, c] of [[50, 190, 'trang'], [135, 190, 'den'], [215, 150, 'do']]) { L.cap(X(2) + e, 3780, F + Q(2), F + Q(2) + h, 36, L.lac(c), 24); L.cap(X(2) + e, 3780, F + Q(2) + h, F + Q(2) + h + 16, 38, L.lac('vang'), 24); } L.vase(X(1) + 135, 3780, F + Q(4), 'chong', ['xanh', 'trang', 'vang'], 0.95); L.vase(X(2) + 135, 3780, F + Q(4), 'cau', ['trang', 'den'], 1); L.vase(X(3) + 135, 3780, F + Q(1), 'chen', ['vang'], 1); });
  L.cabinet(6556, 3321, -90, { st: 3, w: 624, d: 282, h: 897, leg: 140, name: 'Tủ thấp dưới cửa sổ 624 × 282 × 900', cols: [{ k: 'door', col: 'xanh', side: 1 }, { k: 'door', side: -1 }] });
  K.item('Bàn là', () => { const s = [[6500, 3180], [6610, 3180], [6612, 3250], [6585, 3350], [6555, 3405], [6525, 3350], [6498, 3250]], c = [6555, 3290]; K.ext('z', s, F + 900, F + 910, M.brass); K.ext('z', s.map(([x, y]) => [c[0] + (x - c[0]) * 0.9, c[1] + (y - c[1]) * 0.93]), F + 910, F + 950, L.lac('do')); K.tube([[6555, 3205, F + 942], [6555, 3200, F + 1002], [6555, 3250, F + 1018], [6555, 3310, F + 1002], [6555, 3340, F + 947]], 12, M.black, { seg: 18 }); });
  // ---- ĐÈN
  for (const [x, y] of [[6560, 620], [7760, 620]]) K.E.dl('hl3', 3, x, y); K.E.foot(3, 'y', 104, 1, 6800, F + 300); K.rec('hl3', 'strip', { x: 6800, y: 104, txt: 'đèn chân tường 1 W cảm biến, cao 300' });
  for (const [x, y] of [[6080, 1740], [6080, 2480], [7080, 1620], [6640, 3300], [7330, 3440]]) K.E.dl('gs3', 3, x, y, 'ip'); re();
  for (const y of [1581, 2381]) K.rec('gs3', 'wall', { x: 7920, y, txt: 'ống sữa đứng 520 cạnh gương, 5 W 3 000 K, IP44' });
  K.on('den', () => K.item('Đèn hắt vách giếng trời', () => { b(5560, 6240, 3792, 3812, 2560, 2590, M.brass); b(5570, 6230, 3796, 3810, 2557, 2560, M.lamp, nc); })); K.rec('gs3', 'strip', { x: 5900, y: 3803, txt: 'hắt vách giếng trời 0,68 m, 3 000 K, IP66' });
  K.glow('y', 3810, -1, 5505, 6295, 300, 2560, { k: 0.4, st }); K.glow('y', 104, 1, 6450, 7870, 900, 2600, { type: 'pool', k: 0.3, st }); K.glow('x', 8010, -1, 1240, 2600, 950, 2000, { type: 'pool', k: 0.3, st });
  K.light(7160, 620, F + 2200, { i: 1.2, d: 4.4 }); K.light(6080, 1950, F + 2350, { i: 1.35, d: 3.8 }); K.light(7250, 1950, F + 2000, { i: 1.15, d: 3.8 }); K.light(6980, 3150, F + 2000, { i: 0.95, d: 3.2 });
  L.contact(3, 6412, 7622, 3660, 3911, 0.35); L.done(); H.pack([['Kệ lưới kho 4 × 6 ô, hộp màu', ['Kệ lưới kho', 'Hộp màu', 'Tủ thấp', 'Bàn là', 'Chổi', 'Phễu']], ['Bàn giặt 1 268 × 590 × 900', ['Tủ giặt', 'Mặt đen', 'Khăn, chai', 'Kệ đen', 'Gương', 'Cầu là']], ['Tủ máy giặt + sấy 690 × 610 × 2 866', ['Tủ trắng ôm', 'Máy giặt']], ['Phụ kiện phòng tắm', ['Chai, khăn', 'Sen cây', 'Rãnh thu', 'Thanh móc', 'Tủ che máy']]]);
  K.view(3, 'Bàn giặt, gương', 6830, 2780, [7700, 1700, 1180]); K.view(3, 'WC tầng 3', 6500, 1540, [5620, 2560, 1110]); K.view(3, 'Kho kệ, máy giặt', 7000, 1420, [7010, 3800, 1080]);
  K.spec({ title: 'Hồ sơ · WC, giặt sấy, kho kệ tầng 3', style: 'Tam giác, tròn, vuông làm việc nhà: gạch nửa vuông xanh trắng sau bàn giặt, hai cửa máy tròn viền xanh và vàng, kệ lưới vuông với hộp màu; phòng tắm một tường xanh.',
    palette: [['Xanh', '#1d4f9f', 'Tường sen, gạch tam giác, vòng cửa máy giặt'], ['Men trắng', '#f6f6f3', 'Gạch các mặt còn lại'], ['P1 trắng', '#f3f3ef', 'Hành lang, tường trên gạch'], ['Đen', '#1e1e20', 'Mặt bàn, khung cửa, kệ lưới'], ['Vàng', '#f2b812', 'Ngăn kéo, vòng máy sấy, viên gạch điểm'], ['Đỏ', '#c8281e', 'Núm, hộp, chấm nhỏ'], ['Gốm xám', '#b9bebf', 'Sàn khu ướt']],
    rows: [
      ['Sàn', 'WC, giặt, kho: gốm nhám 100 × 100 xám (R10, chỗ tắm R11). WC dốc 1,5 % về rãnh 700 × 70 sát tường xanh; ngạch cửa 24. Giặt dốc về phễu tròn Ø124 (x 7 060, y 3 530). Hành lang linoleum 600 × 600, nẹp mạ 6 tại y 1 120.'],
      ['Tường', 'Gạch xanh 100 × 100 kịch trần ở tường sen (x 5 398). <b>Gạch nửa vuông chéo 150 × 150</b> xanh – trắng, xoay theo cụm 4 viên, điểm vàng và đen, sau bàn giặt và máy. Còn lại men trắng 100 × 100 tới 2 180, trên là P1 chống ẩm. Chống thấm WC toàn bộ sàn, vén 2 000 chỗ tắm, 300 chỗ khác.'],
      ['Trần', 'Thạch cao chống ẩm P2, +2 870. Hộp 110 trên cửa sổ WC che lanh tô và ống gió. 2 quạt hút Ø250, thải ra ngoài mái, không thải vào giếng.'],
      ['Bồn cầu', 'Một khối đặt sàn 386 × 700 × 700 men trắng, nắp đen, két tựa tường x 5 398, tâm y 2 500. Tới vách kính 432, tới tường cửa sổ 387; trước bồn ≈ 490. Chọn mã dài ≤ 700, đúng tâm thoát trước khi đổ sàn.'],
      ['Chỗ tắm', 'Sen cây mạ y 1 700, bát tròn Ø230 cao 2 042; vách kính cường lực 8 mm 520 × 2 000 khung đen chia ba, lối qua ≈ 660. Hộp kỹ thuật 110 có hốc vuông 380 × 360 lòng vàng.'],
      ['Cửa, cửa sổ', 'Cửa WC 700 × 2 100 (thông thuỷ ≈ 655) lõi chống ẩm sơn trắng, 3 ô kính sữa 144, bản lề y 1 395, mở vào trong qua chỗ tắm, chân ốp đen 200. Cửa sổ WC 602 × 800 bậu 1 400; kho 580 × 1 100 bậu 1 100; kính mờ, chớp mở ≤ 100.'],
      ['Bàn giặt', '1 268 × 590 × 900, mặt compact đen 20. <b>Chậu sứ mặt trước lộ 558 × 484, sâu 230</b>, tâm y 1 981, dùng chung rửa tay và giặt; đỡ bằng khung thép, không tựa lên cánh tủ. Tủ trên ống trượt 160 lau được bên dưới. Gương 600 × 560, 2 ống sữa đứng. Khe 125 cất cầu là. Lối đi ≈ 700.'],
      ['Máy giặt + sấy', '2 máy 600 × 600 × 850 xếp chồng, tâm y 2 960, bộ gá đúng hãng, tủ trắng 690 × 610 × 2 866; vòng cửa màu là decal hoặc nẹp nam châm. Ổ cắm trong khoang trên. Chừa khe thông gió theo hãng; nên dùng máy sấy bơm nhiệt.'],
      ['Kho kệ', 'Kệ lưới 4 × 6 ô 299 × 330, sâu 262, tới +2 087, bắt ke vào tường; hộp sơn màu 270 × 240. Tủ thấp 624 × 282 × 900. Hộp gen nắp thăm 300 × 600. Giàn phơi nâng hạ 1 300 × 460.'],
      ['Giếng trời', '800 × 800 thông tầng, không lối vào. Vữa khoáng trắng xám ngoài trời; vách trục B xanh với bậc thang ô vuông trắng nổi 12, nhìn từ cửa sổ kho.'],
      ['Hành lang', 'Tranh dây căng 1 200 × 680; đèn ba đĩa Ø380, đáy +2 280. Lối đi ≥ 900.'],
      ['Nước nóng, đèn, chi phí', 'Bình NL3 trong tủ 715 × 330 trên bồn cầu, đáy +2 044, cánh khoét 15 lỗ tam giác, tháo được. Ống sữa 5 W 3 000 K, downlight 7 W; trong WC tối thiểu IP65 gần chỗ tắm. Mức chi phí ước tính: trung bình.'] ],
    note: '<b>An toàn:</b> RCBO 30 mA riêng cho WC, NL3 và máy giặt sấy; nối đẳng thế; ổ gần chậu có nắp che. Miệng giếng trên sân thượng có mái kính (xem hồ sơ sân thượng). Kính nhìn ra giếng dùng loại mờ vì giếng thông xuống phòng tắm tầng 2. Kệ kho bắt vít tường gạch, đồ nặng để dưới. Đo lại tại công trình trước khi đặt đồ.', replaces: [] });
},

// ================================================================ 11 · PHÒNG NGỦ 3 (T3, phía sau) · màu của khu: XÁM DỆT, phòng khách ngủ / ông bà
// Ý: phòng của xưởng dệt. Không màu gốc nào to tiếng: vách đầu giường ghép ô vải xám, tấm dệt treo, tủ áo cánh bọc vải, một chấm xanh nhạt và một chấm vàng.
'11': () => {
  cur = G[3]; LAYER = 'tang3'; const L = STY.lib, H = STY.rooms._b(), M = K.M, st = 3, F = K.F(3), CL = K.CL(3), CH = CL - F, FF = F + 3, nc = { cast: false }, re = () => { cur = G[3]; LAYER = 'tang3'; };
  K.wipe(3, 11000, 13830, 100, 3920, ['tang3']); K.wipe(3, 11060, 11980, 225, 275, ['cua']); K.relight('pn3', 3, 11070, 13818, 100, 3920);
  // ---- NỀN
  K.floor(3, 11030, 13818, 100, 3920, M.floorOak); K.on('san', () => K.box(11020, 11030, 226, 1125, F, F + 5, M.brass, nc));
  const DEN = L.lac('den'), TR = L.lac('trang'), XN = 'xanhNhat';
  L.walls(3, [['x', 11070, 1, 200, 3820, 0, CH, M.p1, [[226, 1125, -5, 2170]]], ['y', 3820, -1, 11074, 11273.5, 0, CH, M.p3], ['x', 11270, 1, 3816.5, 3916, 0, CH, M.p3], ['y', 3920, -1, 11274, 13300, 0, CH, M.p3], ['y', 100, 1, 11270, 13720, 0, CH, M.p1], ['y', 200, 1, 11070, 11270, 0, CH, M.p1], ['x', 11270, 1, 100, 204, 0, CH, M.p1], ['y', 200, 1, 13720, 13818, 0, CH, M.p1], ['x', 13720, -1, 104, 204, 0, CH, M.p1], ['x', 13818, -1, 204, 1925, 0, CH, M.p1, [[600, 1800, 870, 2170]]]]);
  K.on('tuongngan', () => { const m = M.p1.clone(); m.shadowSide = THREE.FrontSide; K.box(13830, 13912, 120, 590, F, CL, m); });   // chặn vệt nắng giả ở góc cột (như r11)
  L.skirt(3, [['x', 11074, 1, 1169, 3820], ['y', 104, 1, 11274, 13720], ['x', 11274, 1, 104, 204], ['y', 204, 1, 11074, 11282], ['x', 13814, -1, 204, 1925]]);
  const zp = L.ceilPlane(3, 11360, 13060, 520, 2700, { drop: 50, side: 'y1', k: 0.26 });
  // ---- CỬA
  K.on('cua', () => K.item('Khuôn, cánh cửa 900 × 2 200', () => { K.box(11074, 11090, 1125, 1169, F + 3, F + 2214, DEN); K.box(11074, 11090, 204, 226, F + 3, F + 2214, DEN); K.box(11074, 11090, 226, 1125, F + 2170, F + 2214, DEN); K.box(11030, 11074, 1113, 1125, F + 3, F + 2170, DEN, nc); K.box(11030, 11074, 226, 1125, F + 2158, F + 2170, DEN, nc); K.box(11096, 11962, 234, 270, F + 8, F + 2156, TR);
    for (const [c, d] of [[270, 1], [234, -1]]) L.onWall('y', c, d, 11530, 0, () => { K.box(-432, 432, 0, 4, F + 8, F + 208, DEN); K.box(-56, 56, 0, 5, F + 1650, F + 1762, L.lac('ni')); const X = d * 360; K.box(X - 45, X + 45, 0, 5, F + 920, F + 1100, L.lac('ni')); L.tb([[X, 4, F + 1010], [X, 52, F + 1010], [X - d * 140, 52, F + 1010]], 10, L.chrome, { R: 20, n: 4 }); }); }));
  // ---- VÁCH ĐẦU GIƯỜNG: 6 × 4 ô vải 323, thớ vải xoay xen kẽ
  K.item('Vách ô vải 1 940 × 1 300', () => { const cs = ['chi', 'xam', 'ni', 'trang', 'xam', 'chi', 'xam', 'ni', 'chi', XN, 'trang', 'ni', 'trang', 'chi', 'xam', 'ni', 'chi', 'xam', 'ni', 'xam', 'trang', 'chi', 'xam', 'ni']; K.box(11274, 13215, 3860, 3916, F + 3, F + 1312, DEN); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const a = 11278 + i * 322.4; L.round(a + 2, a + 320, 3826, 3866, F + 12 + j * 323, F + 330 + j * 323, 8, L.fab(cs[j * 6 + i], (i + j) % 2 ? 30 : 16)); } K.box(11076, 11274, 3808, 3816, F + 3, F + 1312, L.fab('chi', 30)); K.box(11076, 13217, 3806, 3916, F + 1312, F + 1326, DEN); });
  const BX = 11818; L.bed(BX, 2752, 180, { st: 3, w: 1450, l: 2050, weave: 'tinh', wo: { cols: ['#8fabc9'] }, pillows: ['trang', 'xam', XN], pads: null, hoop: false });
  L.tapestry('y', 3916, -1, 11360, 12420, F + 1520, F + 2420, 'tinh', { cols: ['#8fabc9'], name: 'Tấm dệt xám 1 060 × 900' });
  // ---- TÁP, ĐÈN BÀN
  L.cabinet(12860, 3600, 180, { st: 3, w: 500, d: 380, h: 540, leg: 160, name: 'Táp 500 × 380 × 540', cols: [{ k: 'drawers', n: 2, col: 'xam' }] });
  L.tableLamp(12960, 3640, FF + 540, { kind: 'tru', h: 430, r: 95, col: 'den', rot: 180 }); K.rec('pn3', 'table', { x: 12960, y: 3640, txt: 'đèn trụ sữa nắp đĩa đen, 6 W 2 700 K' });
  K.item('Sách, cốc nước', () => { const z = L.books(12740, 3590, FF + 540, ['chi', 'trang'], { w: 180, d: 140 }); L.cup(12745, 3590, z, 'trang'); });
  L.read('y', 3826, -1, [11190, 12440], F + 1220); for (const x of [11190, 12440]) K.rec('pn3', 'read', { f: 'y', c: 3920, a: x, h: 1220 });
  // ---- TỦ ÁO LÙA: khung đen, cánh bọc vải
  L.contact(3, 13230, 13800, 1930, 3910, 0.42);
  K.item('Tủ áo lùa 1 995 × 600 bọc vải', () => { const t = CL - 4; K.box(13268, 13816, 1945, 3818, F + 3, t, L.teakD); K.box(13268, 13718, 3818, 3916, F + 3, t, L.teakD); K.box(13220, 13816, 1925, 1945, F + 3, t, TR); K.box(13220, 13268, 1945, 3916, t - 46, t, DEN); K.box(13228, 13268, 1945, 3916, F + 3, F + 44, DEN);
    for (const [x, a, b, sg, cs] of [[13222, 1947, 2950, 1, ['chi', 'xam', 'trang']], [13246, 2890, 3914, -1, ['xam', 'trang', 'chi']]]) { const z0 = F + 47, z1 = t - 48; K.box(x, x + 20, a, b, z0, z1, DEN); const zs = [z0 + 8, z0 + 800, z0 + 2080, z1 - 8]; for (let i = 0; i < 3; i++) K.box(x - 4, x + 2, a + 10, b - 10, zs[i] + (i ? 5 : 0), zs[i + 1] - 5, i === 2 ? L.lac(cs[2]) : L.fab(cs[i], i ? 30 : 16)); const y = sg > 0 ? 2030 : 3830; L.tb([[x - 4, y, F + 900], [x - 36, y, F + 900], [x - 36, y, F + 1300], [x - 4, y, F + 1300]], 9, L.chrome, { R: 18, n: 3 }); } });
  // ---- BÀN VIẾT, GHẾ, CỬA SỔ
  L.desk(13562, 1062, 90, { st: 3, w: 1700, d: 500, h: 747, box: 'xam', bw: 520, bh: 110, side: -1, top: 'trang', name: 'Bàn viết ống thép 1 700 × 500' }); L.chair(13010, 1010, -84, { st: 3, col: 'chi', bcol: 'chi', back: 'v' }); H.window(3);
  K.item('Rèm cuốn vải thô hai lớp xám', () => L.onWall('x', 13776, -1, 1200, 0, () => { K.box(-660, 660, 0, 3, F + 1900, F + 2380, L.fab('xam', 22), nc); K.box(-660, 660, 3, 5, F + 1900, F + 1990, L.fab('ni', 22), nc); K.box(-660, 660, 3, 5, F + 2010, F + 2022, L.fab(XN, 22), nc); K.box(-668, 668, -36, 14, F + 2376, F + 2430, DEN); K.box(-660, 660, -6, 8, F + 1886, F + 1902, L.chrome, nc); }));
  L.tableLamp(13690, 1700, FF + 747, { h: 400, r: 92, col: 'trang', rot: 90 }); K.rec('pn3', 'table', { x: 13690, y: 1700, txt: 'đèn viết đĩa trắng 7 W 4 000 K' });
  K.item('Đồ trên bàn', () => { const Q = FF + 747; K.box(13400, 13680, 800, 1240, Q, Q + 3, L.fab('ni', 14), nc); K.box(13470, 13620, 900, 1110, Q + 3, Q + 17, TR); K.box(13470, 13620, 900, 930, Q + 17, Q + 18, DEN, nc); L.rod([13500, 1130, Q + 8], [13600, 1150, Q + 8], 4, DEN); L.vase(13680, 420, Q, 'chong', ['xam', 'trang', 'den'], 0.95); L.vase(13600, 580, Q, 'chen', ['trang'], 0.75); });
  // ---- TƯỜNG A: ghế vòng, gương, móc
  L.rug(3, 11900, 13180, 520, 2160, 'tinh', { cols: ['#8fabc9'] });
  L.hoop(12390, 560, -14, { st: 3, lift: 10, col: 'chi', bcol: 'xam' }); K.item('Gối xanh nhạt', () => L.at(12390, 560, FF + 10, -14, () => L.cushion(20, -140, 560, 380, 280, 110, 1.2, XN, 0.06)));
  L.side(12900, 380, { st: 3, r: 175, h: 520, col: 'trang', dir: 0 }); K.item('Ấm trà nhỏ', () => { const z = FF + 520; L.cap(12890, 370, z, z + 80, 50, TR, 28); L.cap(12890, 370, z + 80, z + 86, 40, DEN, 28); L.ball(12890, 370, z + 94, 9, DEN); L.rod([12935, 370, z + 36], [12985, 370, z + 72], 7, TR); });
  L.mirror('y', 104, 1, 12390, F + 1680, { R: 330 }); L.clock('y', 104, 1, 13020, F + 1720, { R: 150, col: 'vang' }); L.pegs('y', 104, 1, 11640, F + 1640, { n: 4, step: 140, cols: ['ni', 'trang', XN] });
  H.ac(3, 12380, 13180, 104, F + 2390, F + 2670);
  // ---- ĐÈN SAO: ba đĩa trắng xếp tầng, ngoài mặt giường
  L.pendant(12880, 2340, F + 2080, CL, { kind: 'ba', R: 230, h: 230, col: 'trang' }); K.rec('pn3', 'pendant', { x: 12880, y: 2340, txt: 'ba đĩa Ø460 – 210, 9 W 2 700 K, đáy +2 080, ánh sáng phản xạ không chói' });
  L.dl([[11900, 1000], [12800, 1600]], zp); L.dl([[13480, 1010], [12860, 3080]], CL); for (const [x, y] of [[11900, 1000], [12800, 1600], [13480, 1010], [12860, 3080]]) K.rec('pn3', 'dl', { x, y }); K.rec('pn3', 'strip', { x: 12210, y: 2680, txt: 'một cạnh mảng trần 1,6 m, 2 700 K' });
  K.E.foot(3, 'x', 11074, 1, 1450, F + 250); K.rec('pn3', 'strip', { x: 11074, y: 1450, txt: 'Đèn ngủ cảm biến 1 W' }); re();
  K.glow('x', 11074, 1, 1190, 1710, 20, 420, { type: 'pool', k: 0.3, st }); K.glow('y', 3914, -1, 12480, 13215, 1330, 2400, { type: 'pool', k: 0.25, st }); K.glow('z', FF + 748, 1, 13340, 13780, 1350, 1850, { type: 'pool', k: 0.35 });
  K.light(12870, 2300, F + 2020, { i: 1.25, d: 5 }); K.light(12950, 3500, F + 1000, { i: 0.75, d: 3 }); K.light(13540, 1450, F + 1080, { i: 0.45, d: 2 }); K.light(11950, 1300, F + 2200, { i: 0.7, d: 4 });
  // ---- ĐIỆN đầu giường
  K.wipe(3, 12600, 13150, 3890, 3920, ['dien'], 400, 1000); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'pn3' && LREC[i].t === 'sw2' && LREC[i].f === 'y') LREC.splice(i, 1);
  RC.pn3.sw -= 2; RC.pn3.so -= 2; K.E.el('pn3', 3, 'y', 3824, -1, 12650, 860, 'sw2', 2); K.E.el('pn3', 3, 'y', 3824, -1, 13150, 800, 'so', 2, 146); re();
  L.done(); H.pack([['Bàn viết 1 700 × 500', ['Bàn viết', 'Đồ trên bàn']], ['Táp 500 × 380 × 540', ['Táp', 'Sách, cốc']], ['Ghế vòng, bàn phụ', ['Ghế bành', 'Gối xanh', 'Bàn phụ', 'Ấm trà']], ['Gương, đồng hồ, móc', ['Gương', 'Đồng hồ', 'Thanh móc']]]);
  K.view(3, 'Từ cửa vào', 11300, 700, [13100, 3000, 1100]); K.view(3, 'Ghế đọc, bàn cửa sổ', 11420, 1560, [13250, 560, 1050]); K.view(3, 'Nhìn về đầu giường', 12780, 640, [12000, 3700, 1240]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 3', style: 'Phòng của xưởng dệt: vách đầu giường ghép ô vải xám, tấm dệt tua ngắn, tủ áo bọc vải, ghế hai vòng tròn cạnh cửa sổ. Phòng lặng nhất nhà.',
    palette: [['P1 trắng', '#f3f3ef', 'Tường'], ['P3 xám', '#c6cacb', 'Tường đầu giường'], ['Xám vải', '#8b9093', 'Ô vách, cánh tủ, ghế'], ['Xám nỉ', '#6f7477', 'Ô vách đậm, viền rèm'], ['Đen', '#1e1e20', 'Khung tủ, nẹp, len'], ['Xanh nhạt', '#8fabc9', 'Một ô vách, gối, sợi dệt'], ['Linoleum xám đậm', '#9da3a5', 'Sàn']],
    rows: [
      ['Sàn', 'Linoleum cuộn #9da3a5, êm chân, không trơn; nẹp mạ ở cửa. Thảm dệt phẳng 1 280 × 1 640, dán đế chống trượt để không vấp.'],
      ['Tường', 'P1 #f3f3ef; tường đầu giường và mặt cột xám #c6cacb, mờ, phối theo mẫu.'],
      ['Trần, len', 'P2 +2 870; mảng phẳng 1 700 × 2 180 hạ 50, khe đen, LED một cạnh. Len cao su đen 80 × 8.'],
      ['Cửa', 'Cánh trắng dày 36, tấm chân đen, ô vuông xám báo phòng; <b>tay gạt ống mạ</b> dài 140, dễ mở cho người lớn tuổi.'],
      ['Vách đầu giường', '1 940 × 1 312, sâu 94: 24 ô vải 318 × 318 lõi mút 30, thớ xoay xen kẽ, bắt bằng khoá dán để tháo giặt từng ô. Cũng tiêu âm cho phòng.'],
      ['Tấm dệt', '1 060 × 900, len pha bông xám, thanh mạ, tua 80; treo trên vách, tâm cao 1 970.'],
      ['Giường, táp', 'Nệm 1 400 × 2 000 trên khung đen ≈ 1 450 × 2 050, ống trượt, mặt nệm ≈ +520. Táp 500 × 380 × 540, 2 ngăn kéo xám.'],
      ['Tủ áo', '1 995 × 600, cao 2 866: 2 cánh lùa khung nhôm đen, bọc vải xám hai tông, khoang trên sơn; tay nắm ống mạ 400.'],
      ['Bàn viết, ghế', 'Bàn 1 700 × 500 × 750 mặt linoleum trắng, hộc xám 520. Ghế công xôn tựa vuông, ngồi 455.'],
      ['Góc đọc', 'Ghế hai vòng tròn 700 × 720, ngồi ≈ 410, vòng ống làm tay tì khi đứng dậy. Bàn phụ Ø350 cao 520. Gương Ø660, đồng hồ Ø300. Còn ≈ 780 tới chân giường.'],
      ['Rèm', 'Rèm cuốn vải thô xám cản sáng 1 320, viền đậm, chỉ xanh nhạt.'],
      ['Đèn', 'Ba đĩa trắng Ø460 9 W 2 700 K giữa giường và tủ, không trên mặt giường; 4 downlight 7 W 3 000 K; đèn trụ đầu giường 6 W; 2 đèn đọc 3 W; đèn viết 7 W 4 000 K; đèn ngủ cảm biến 1 W trên lối ra cửa. IP20, CRI ≥ 90, dimmer.'],
      ['Chi phí, bảo trì', 'Mức chi phí ước tính: trung bình; tủ áo và vách vải chiếm phần lớn. Vải hút bụi hằng tuần, chọn loại chống mốc vì khí hậu ẩm.'] ],
    note: 'Điều hoà trên tường A, thổi dọc lối đi, không thẳng đầu giường. Đo lại sau khi trát rồi mới đặt đồ. Cửa sổ bậu ≈ 870: chốt giới hạn độ mở 100 mm.', replaces: [] });
},
}
