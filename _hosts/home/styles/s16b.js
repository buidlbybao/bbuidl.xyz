// KIỂU 16 · TỐI GIẢN TUYỆT ĐỐI, phần b: 06 khối WC tầng 2 + hành lang · 07 phòng ngủ 2 · 09 phòng làm việc · 10 WC, giặt, kho tầng 3 · 11 phòng ngủ 3
(() => {
  const NC = { cast: false }, PI = Math.PI, srt = (a, b) => a < b ? [a, b] : [b, a];
  // bồn cầu một khối đặt sàn, dáng hộp mềm 380 × 690 × 690; to(u, v) → [x, y]: u ngang, v khoảng cách từ mặt tường
  const toilet = (st, to) => { const L = STY.lib, F = K.F(st), C = K.M.ceramicW.clone(); C.side = THREE.DoubleSide;
    const rr = (w, v0, v1, h, rb, rf) => { const o = [], arc = (cu, cv, r, a0) => { for (let i = 0; i <= 7; i++) { const t = a0 + i / 7 * PI / 2; o.push([cu + r * Math.cos(t), cv + r * Math.sin(t), h]); } }; arc(w - rf, v1 - rf, rf, 0); arc(-w + rf, v1 - rf, rf, PI / 2); arc(-w + rb, v0 + rb, rb, PI); arc(w - rb, v0 + rb, rb, PI * 1.5); return o; };
    const loft = (secs, mat) => { const pos = [], idx = [], n = secs[0].length, N = secs.length, put = ([u, v, h]) => { const [x, y] = to(u, v); pos.push(...V3([x, y, F + h]).toArray()); }; secs.forEach(q => q.forEach(put)); for (let i = 0; i < N - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); } const q = secs[N - 1], o = N * n; q.forEach(put); put([0, (q[0][1] + q[n >> 1][1]) / 2, q[0][2]]); for (let j = 0; j < n; j++) idx.push(o + j, o + n, o + (j + 1) % n); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return add(g, mat); };
    K.item('Bồn cầu một khối đặt sàn 380 × 690 × 690', () => { loft([rr(130, 10, 560, 3, 14, 90), rr(140, 10, 580, 60, 14, 100), rr(160, 10, 630, 240, 14, 130), rr(184, 6, 682, 372, 14, 160), rr(186, 6, 686, 396, 14, 164)], C); loft([rr(186, 178, 688, 399, 14, 166), rr(188, 176, 690, 402, 14, 168), rr(188, 176, 690, 424, 14, 168), rr(182, 180, 684, 430, 14, 162)], C); loft([rr(188, 2, 172, 396, 10, 22), rr(188, 2, 172, 660, 10, 22)], C); loft([rr(186, 4, 170, 660, 10, 20), rr(186, 4, 170, 664, 10, 20)], L.m.soft); loft([rr(188, 2, 172, 664, 10, 22), rr(188, 2, 172, 686, 10, 22), rr(184, 6, 168, 690, 8, 18)], C); const [bx, by] = to(0, 88); K.box(bx - 24, bx + 24, by - 14, by + 14, F + 690, F + 694, L.m.metal); });
    const [ax, ay] = to(-120, 40), [cx, cy] = to(120, 590); K.contact(st, ...srt(ax, cx), ...srt(ay, cy), 0.42, 12); };
  // hộp phẳng liền giấu máy lạnh trên tường A (mặt y0, sâu dep), nan ngang tại g0 → g1
  const acBox = (st, x0, x1, y0, dep, h0, g0, g1) => K.on('tran', () => K.item('Hộp phẳng giấu máy lạnh', () => { const F = K.F(st), C = K.CL(st), M = K.M, m = STY.lib.m, z = F + h0, y1 = y0 + dep; K.box(x0, x1, y1 - 16, y1, z, z + 42, M.p1, NC); K.box(x0, x1, y1 - 16, y1, z + 338, C - 1, M.p1, NC); K.box(x0, g0, y1 - 16, y1, z + 42, z + 338, M.p1, NC); if (g1 < x1) K.box(g1, x1, y1 - 16, y1, z + 42, z + 338, M.p1, NC); K.box(x0, x1, y0, y1 - 16, z, z + 14, M.p1, NC); K.box(g0, g1, y1 - 70, y1 - 64, z + 42, z + 338, m.soft, NC); for (let i = 0; i < 9; i++) K.box(g0, g1, y1 - 20, y1, z + 50 + i * 32, z + 60 + i * 32, m.lac, NC); }));
  // ghế: mặt ngồi và lưng là hai tấm mềm; swivel = trụ và đế vuông có bánh
  const chair = (x, y, rot, st, { mat, swivel = false, sh = 460, hb = 830, arm = false } = {}) => { const L = STY.lib, m = L.m, M = K.M; mat ??= m.wool; K.contact(st, x - 210, x + 210, y - 210, y + 210, 0.34, 7); return L.at(x, y, rot, st, () => K.item(swivel ? 'Ghế làm việc lưng phẳng' : 'Ghế tấm lưng phẳng', () => { L.soft(-235, 235, -240, 215, sh - 62, sh, mat, { r: 22, crown: 6 }); const p = L.soft(-225, 225, -26, 26, -(hb - sh - 110) / 2, (hb - sh - 110) / 2, mat, { r: 20, crown: 0 }); p.rotation.x = -0.16; p.position.copy(V3([0, 262, (hb + sh + 110) / 2])); K.box(-20, 20, 214, 262, sh - 50, sh - 38, m.metal); { const q = K.box(-20, 20, -6, 6, -150, 150, m.metal); q.rotation.x = -0.16; q.position.copy(V3([0, 288, sh + 110])); } if (arm) for (const s of [-1, 1]) { K.box(s * 262 - 6, s * 262 + 6, -60, -30, sh - 40, sh + 190, m.metal); K.box(Math.min(s * 200, s * 262), Math.max(s * 200, s * 262), -60, -30, sh - 50, sh - 38, m.metal); L.blk(s * 262 - 34, s * 262 + 34, -170, 90, sh + 190, sh + 214, m.wool2, 6); }
      if (swivel) { K.cyl(0, 0, 90, sh - 62, 24, m.metal, { seg: 18 }); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3, c = Math.cos(a), s = Math.sin(a); K.bar([0, 0, 92], [c * 270, s * 270, 72], 34, 20, m.metal); K.cyl(c * 272, s * 272, 4, 60, 24, m.ink, { seg: 14 }); } } else for (const s of [-1, 1]) for (const q of [-1, 1]) K.box(s * 200 - 11, s * 200 + 11, q * 195 - 11, q * 195 + 11, 0, sh - 60, M.oak); })); };
  const fold = (x0, x1, y0, y1, z, n, ms, t = 44) => { const L = STY.lib; for (let i = 0; i < n; i++) L.soft(x0 + i, x1 - i, y0, y1 - i, z + i * t, z + i * t + t - 1, ms[i % ms.length], { r: t / 2.3, crown: 1, nx: 4, ny: 4 }); };
  // khăn vắt thanh ngang chạy theo y tại (x, z)
  const hang = (x, y0, y1, z, l1, l2, mat) => STY.lib.grid(6, 12, (u, v) => { const s = v * (l1 + l2) - l1, d = Math.abs(s), g = Math.sign(s); return [x + g * Math.min(1, d / 14) * 12, y0 + (y1 - y0) * u, z + 11 - Math.max(0, d - 8), u * (y1 - y0), s]; }, mat);
  // sen tay trên thanh trượt vuông gắn tường: f, c, d mặt tường; a vị trí
  const handShower = (st, f, c, d, a) => K.item('Sen tay thanh trượt vuông', () => { const L = STY.lib, m = L.m, F = K.F(st), B = (a0, a1, t0, t1, h0, h1, q = m.metal) => L.on(f, c, d, a0, a1, t0, t1, F + h0, F + h1, q); B(a - 9, a + 9, 34, 52, 1000, 1800); for (const h of [1020, 1764]) B(a - 9, a + 9, 0, 34, h, h + 18); B(a - 18, a + 18, 52, 76, 1590, 1626); B(a - 11, a + 11, 64, 84, 1440, 1660); B(a - 46, a + 46, 78, 96, 1650, 1690);
    const P = (t, u, h) => f === 'y' ? [a + u, c + d * t, F + h] : [c + d * t, a + u, F + h]; K.tube([P(74, 0, 1440), P(70, 30, 1050), P(60, 60, 760), P(50, 110, 800), P(20, 140, 980)], 6, m.metal, { seg: 26 }); for (const u of [140, 230]) { B(a + u - 32, a + u + 32, 0, 8, 990, 1054); B(a + u - 14, a + u + 14, 8, 40, 1008, 1036); } });
  const lt = (x, y, z, i, d) => STY.lib.lt(x, y, z, i * 1.35, d * 1.25);
return {
  // ================================================================ 06 · KHỐI WC TẦNG 2 + HÀNH LANG: máng đá suốt tường, gương suốt tường, một cây trên sỏi trắng
  '06': () => {
    cur = G[2]; LAYER = 'tang2'; const L = STY.lib, m = L.m, M = K.M, F = K.F(2), FF = F + 3, CH = K.CL(2) - F, LC = CH - 120, nc = NC, WC = L.plane('#efede7'), SL = L.slab(600, 1435, '#cfc8bb', { oy: F % 2870, rough: 0.6 }), GARD = L.plane('#e9e6df');
    const mv = (r, t, n = 1) => { RC[r][t] -= n; };
    K.wipe(2, 5500, 6500, 1230, 2695, ['tang2', 'cua'], -200, 1300); K.wipe(2, 6600, 8020, 1230, 2695, ['tang2']); K.wipe(2, 5500, 8020, 2790, 3920, ['tang2']); K.wipe(2, 6600, 7400, 2690, 2790, ['cua']); K.wipe(2, 5590, 6210, 2700, 2790, ['cua']); K.wipe(2, 6352, 6372, 140, 1110, ['cua'], -20, 2300);
    K.relight('wc2', 2, 5500, 8020, 1230, 3920); K.wipe(2, 6350, 7950, 90, 1130, ['den']);
    { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === 'hl2' && !['sw', 'sw2'].includes(o.t) && o.x < 7950) { LREC.splice(i, 1); n++; } } if (n) mv('hl2', 'den', n + 1); }
    if (K.wipe(2, 7250, 7350, 95, 125, ['dien'], 300, 400)) mv('hl2', 'so'); if (K.wipe(2, 8000, 8025, 3000, 3100, ['dien'], 1900, 2100)) mv('wc2', 'hv');
    if (K.wipe(2, 7550, 7650, 2675, 2700, ['dien'], 1200, 1400)) { mv('wc2', 'sw', 2); const i = LREC.findIndex(o => o.r === 'wc2' && o.t === 'sw' && o.c === 2695); if (i >= 0) LREC.splice(i, 1); }
    // ---- sàn
    K.on('san', () => K.item('sàn', () => { for (const [x0, x1, y0, y1, q] of [[6350, 8120, 100, 1130, M.floorT1], [6262, 6350, 220, 1040, M.floorT1], [6600, 8020, 1130, 2695, M.floorWet], [5500, 6600, 1230, 2695, M.floorWet]]) K.box(x0, x1, y0, y1, F, FF, q, nc); K.ext('x', [[2795, F], [2795, F + 19], [3825, F + 3], [3920, F + 3], [3920, F]], 6350, 8020, M.floorWet, [], nc); K.box(6649, 7349, 2695, 2797, F, F + 21, m.stone, nc); }).forEach(o => { delete o.userData.item; delete o.userData.name; }));
    // ---- tường
    K.skin(2, 'y', 100, 1, 6350, 7820, 0, CH, M.p1); K.skin(2, 'y', 200, 1, 7820, 8120, 0, CH, M.p1);
    L.skins(() => { const s = (...a) => K.skin(2, ...a), top = F + CH;
      s('x', 7820, -1, 100, 200, 0, CH, M.p1); s('x', 6350, 1, 100, 1130, 0, CH, M.p1, [[220, 1040, 0, 2180]]); s('y', 1130, -1, 6350, 6600, 0, CH, M.p1); s('y', 1130, -1, 7400, 8120, 0, CH, M.p1); K.box(8020, 8120, 1230, 1270, F - 20, top, M.p1, nc); s('x', 8120, 1, 1126, 1270, 0, CH, M.p1); s('x', 6600, 1, 1126, 1230, 0, CH, M.p1); s('x', 7400, -1, 1126, 1234, 0, CH, M.p1);
      s('x', 6600, 1, 1230, 2695, 0, CH, WC, [[1894, 2596, 0, 2180]]); s('y', 2695, -1, 6600, 7420, 0, CH, WC, [[6649, 7349, 0, 2180]]); s('y', 1230, 1, 7400, 8020, 0, CH, WC); s('x', 8020, -1, 1230, 2695, 0, CH, SL, [], 8);
      s('x', 5500, 1, 1230, 2695, 0, CH, WC); s('y', 1230, 1, 5500, 6500, 0, 2130, SL, [], 8); s('x', 6500, -1, 1230, 2695, 0, CH, WC, [[1894, 2596, 0, 2180]]); s('y', 2695, -1, 5500, 6500, 0, CH, WC, [[5600, 6200, 1380, 2180]]);
      s('y', 3920, -1, 6300, 7612, 0, CH, SL, [], 8); s('x', 8020, -1, 2795, 3375, 0, 2250, SL, [], 8); s('y', 2795, 1, 6300, 8020, 0, CH, SL, [[6649, 7349, 0, 2180]], 8); s('y', 2795, 1, 5500, 6300, 0, CH, GARD, [[5600, 6200, 1380, 2180]]); s('x', 5500, 1, 2795, 3820, 0, CH, GARD); s('y', 3920, -1, 5600, 6300, 0, CH, GARD); s('y', 3820, -1, 5500, 5600, 0, CH, GARD); s('x', 5600, 1, 3820, 3920, 0, CH, GARD);
      K.box(7612, 8020, 3375, 3920, F, top, SL, nc); K.box(7612, 8020, 2803, 3375, F + 2250, top, WC, nc);
      // hốc oak giữa lavabo và cửa tắm; lòng cửa tắm
      K.ext('y', [[7420, F], [8020, F], [8020, top], [7420, top]], 2620, 2695, WC, [[[7560, F + 1000], [7860, F + 1000], [7860, F + 2180], [7560, F + 2180]]], nc); for (const [p, q] of [[6649, 6653], [7345, 7349]]) K.box(p, q, 2690, 2804, F + 21, F + 2180, m.stone, nc); K.box(6653, 7345, 2690, 2804, F + 2176, F + 2180, m.stone, nc);
      // khoang máy nước nóng liền mặt trên bồn cầu
      K.box(5504, 6496, 1238, 1500, F + 2130, top, WC, nc);
    });
    K.on('tran', () => K.item('Trần hạ khu ướt', () => { for (const p of [[6604, 7880, 1234, 2620], [6340, 7612, 2803, 3780]]) K.box(...p, F + LC, F + CH - 1, M.p2, nc); }));
    K.on('den', () => K.item('LED khe trần', () => { K.box(7880, 7890, 1240, 2615, F + CH - 60, F + CH - 48, M.led, nc); K.box(6350, 7605, 3780, 3790, F + CH - 60, F + CH - 48, M.led, nc); K.box(5510, 6490, 1486, 1498, F + 2124, F + 2130, M.led, nc); }));
    L.gap([['y', 104, 1, 6354, 7820], ['x', 7816, -1, 104, 200], ['y', 204, 1, 7820, 8120], ['y', 1126, -1, 6354, 6600], ['y', 1126, -1, 7400, 8120], ['x', 8124, 1, 1126, 1268], ['x', 6604, 1, 1126, 1894], ['x', 6604, 1, 2596, 2691], ['x', 5504, 1, 1238, 2691], ['x', 6496, -1, 1238, 1894], ['y', 2691, -1, 5504, 6496], ['y', 2691, -1, 7349, 7420]], 2);
    // ---- cửa: khuôn ẩn, cánh phẳng; cửa tắm kính không khung; cửa sổ khung trắng mảnh
    L.jamb('x', 6496, 6604, 1894, 2596, 2, 2180); L.leaf(6528, 2582, -90, 2, 676, 2160); L.jamb('x', 6346, 6354, 220, 1040, 2, 2180, { faces: [0, 1] }); cur = G[2]; LAYER = 'tang2';
    K.on('cua', () => { K.item('Cửa kính tắm không khung', () => { K.box(6658, 7340, 2741, 2749, F + 28, F + 2168, M.glassC, nc); for (const h of [260, 1700]) K.box(7290, 7347, 2732, 2758, F + h, F + h + 60, m.metal); for (const y of [2700, 2778]) { K.box(6732, 6748, y, y + 12, F + 900, F + 1300, m.metal); } for (const h of [920, 1268]) K.box(6735, 6745, 2712, 2778, F + h, F + h + 12, m.metal); });
      K.item('Cửa sổ xí khung mảnh', () => { const a = F + 1380, b = F + 2180; K.ext('y', [[5600, a], [6200, a], [6200, b], [5600, b]], 2720, 2770, m.lac, [[[5622, a + 22], [6178, a + 22], [6178, b - 22], [5622, b - 22]]], nc); K.box(5622, 6178, 2742, 2748, a + 22, b - 22, M.glassC, nc); K.box(5600, 6200, 2691, 2720, a - 1, a + 6, m.stone, nc); }); });
    // ---- LAVABO: khối đá 1 382 × 580 × 200 kẹp giữa hai tường, máng rửa khoét 900
    { const x0 = 7432, x1 = 8012, y0 = 1238, y1 = 2616, h0 = F + 640, h1 = F + 840, a = [7540, 7900], b = [1480, 2380], q = m.stone;
      K.item('Khối lavabo đá vôi 1 378 × 580 × 200, máng 900 × 360', () => { K.box(x0, a[0], y0, y1, h0, h1, q); K.box(a[1], x1, y0, y1, h0, h1, q); K.box(a[0], a[1], y0, b[0], h0, h1, q); K.box(a[0], a[1], b[1], y1, h0, h1, q); K.box(a[0], a[1], b[0], b[1], h0, h1 - 128, m.stoneD); K.box(a[0] + 12, a[1] - 12, b[1] - 60, b[1] - 34, h1 - 128, h1 - 126, m.gap, nc); });
      K.item('Khối ngăn kéo sồi lùi 60', () => { K.box(x0 + 60, x1, y0, y1, F + 330, h0, m.gap); L.panels('x', x0 + 60, -1, [y0, 1927, y1], F + 330, h0 - 12, { mat: M.oakH, back: m.gap }); });
      K.item('Vòi vuông gắn tường', () => { for (const y of [1720, 2140]) { K.box(7862, 8010, y - 11, y + 11, F + 1000, F + 1016, m.metal); K.box(7862, 7880, y - 11, y + 11, F + 984, F + 1000, m.metal); K.box(7990, 8012, y + 60, y + 104, F + 986, F + 1030, m.metal); } });
      K.item('Lọ xà phòng, khăn gấp', () => { L.blk(7930, 8000, 1500, 1570, h1, h1 + 120, m.ceram, 3); K.box(7958, 7970, 1528, 1540, h1 + 120, h1 + 146, m.metal); K.box(7920, 7970, 1530, 1538, h1 + 140, h1 + 147, m.metal); fold(7480, 7900, 2420, 2600, h1, 3, [m.linen, m.wool, m.linen], 34); }); }
    L.mirror('x', 8012, -1, 1238, 2616, F + 1120, F + LC - 4, { t: 26 }); L.slot('x', 8012, -1, 1242, 2612, F + 1098, F + 1114, { k: 0.3, sp: 360, st: 2 }); K.rec('wc2', 'strip', { x: 7990, y: 1920, txt: 'khe sáng ngang dưới gương 1,4 m, CRI ≥ 95, IP44' });
    K.item('Hốc sồi ba ngăn', () => { K.box(7560, 7860, 2682, 2694, F + 1000, F + 2180, m.oak, nc); for (const x of [7560, 7848]) K.box(x, x + 12, 2622, 2682, F + 1000, F + 2180, m.oak, nc); for (const h of [1000, 1390, 1780, 2168]) K.box(7572, 7848, 2622, 2682, F + h, F + h + 12, M.oakH); L.vase(7650, 2654, F + 1012, { r: 22, h: 150 }); L.vase(7760, 2654, F + 1012, { r: 24, h: 100, mat: m.dish }); L.vase(7710, 2654, F + 1402, { r: 24, h: 170, mat: m.stoneD }); });
    // ---- phòng xí
    toilet(2, (u, v) => [6000 + u, 1240 + v]);
    K.item('Gờ đá suốt tường, cánh khoang máy nước nóng', () => { L.blk(5504, 6496, 1238, 1358, F + 1180, F + 1220, m.stone, 2); L.panels('y', 1500, 1, [5504, 6000, 6496], F + 2134, F + CH - 3, { mat: m.lac, t: 14 }); L.vase(6340, 1298, F + 1220, { r: 30, h: 150, mat: m.dish }); });
    K.item('Lô giấy, vòi xịt, ga sàn', () => { K.box(5504, 5570, 1690, 1702, F + 744, F + 756, m.metal); K.box(5558, 5570, 1702, 1836, F + 744, F + 756, m.metal); const p = K.cyl(5564, 1768, F + 700, F + 800, 50, m.linen, { seg: 24 }); p.rotation.x = PI / 2; K.box(6318, 6342, 1238, 1262, F + 560, F + 584, m.metal); K.box(6321, 6339, 1262, 1284, F + 550, F + 710, m.metal); K.tube([[6330, 1272, F + 550], [6345, 1286, F + 400], [6380, 1278, F + 320], [6395, 1244, F + 420]], 5, m.metal, { seg: 20 }); K.box(5540, 5660, 2540, 2660, F + 1, F + 4.4, m.gap, nc); K.box(5548, 5652, 2548, 2652, F + 2, F + 5, M.floorWet, nc); });
    K.glow('y', 1238, 1, 5510, 6490, 700, 2126, { k: 0.42, st: 2, color: '#ffe2bb' }); K.rec('wc2', 'strip', { x: 6000, y: 1490, txt: 'dưới khoang máy nước nóng 1,0 m rọi tường đá, cảm biến, IP44' });
    // ---- tắm: bát sen vuông phẳng trần, bệ đá
    K.item('Bát sen vuông 300 âm trần', () => { K.box(6845, 7155, 3265, 3575, F + LC - 3, F + LC, m.soft, nc); K.box(6850, 7150, 3270, 3570, F + LC - 10, F + LC - 2, m.metal); }); handShower(2, 'y', 3912, -1, 7180);
    K.item('Rãnh thoát dài 1 000 cùng đá', () => { K.box(6560, 7560, 3826, 3894, F + 3, F + 5.6, m.gap, nc); K.box(6566, 7554, 3834, 3886, F + 4, F + 6.4, M.floorWet, nc); });
    K.item('Bệ ngồi đá 400 × 572 × 440, gờ đá', () => { L.blk(7600, 8012, 2803, 3375, F, F + 440, m.stone, 3); L.blk(7640, 8012, 2803, 3375, F + 1300, F + 1330, m.stone, 2); L.vase(7920, 2900, F + 1330, { r: 26, h: 170, mat: m.dish }); L.vase(7920, 2990, F + 1330, { r: 26, h: 130 }); fold(7720, 7990, 3080, 3340, F + 440, 2, [m.linen], 40); });
    K.on('den', () => K.box(7980, 7990, 2810, 3368, F + 1292, F + 1299, M.led, nc)); K.glow('x', 8012, -1, 2808, 3370, 700, 1298, { k: 0.34, st: 2, color: '#ffe2bb' }); K.rec('wc2', 'strip', { x: 7985, y: 3085, txt: 'dưới gờ đá 0,55 m, 24 V, IP67' });
    K.item('Nắp thăm hộp gen, cánh máy nước nóng', () => { L.panels('x', 7612, -1, [3530, 3770], F + 480, F + 960, { mat: m.stone, t: 6 }); L.panels('x', 7612, -1, [2840, 3340], F + 2290, F + LC - 6, { t: 6 }); });
    K.item('Gờ đá ngăn vườn 80, kính lửng 520 × 2 000', () => { L.blk(6300, 6360, 2803, 3912, F - 10, F + 80, m.stone, 2); K.box(6326, 6336, 3392, 3912, F + 80, F + 2080, M.glassC, nc); });
    K.on('tran', () => K.item('Khe hút gió vuông', () => { for (const [x, y, h] of [[5800, 2400, CH], [7440, 2950, LC]]) { K.box(x - 95, x + 95, y - 95, y + 95, F + h - 2, F + h, m.gap, nc); K.box(x - 84, x + 84, y - 84, y + 84, F + h - 6, F + h - 1, M.p2, nc); } }));
    // ---- giếng trời: ô sỏi trắng, một cây, một khối đá
    K.item('Ô sỏi trắng, khối đá', () => { K.box(5504, 6300, 2799, 3916, F, F + 45, m.gravel, nc); L.blk(5980, 6240, 2900, 3160, F + 40, F + 230, m.stone, 3); K.box(5702, 5730, 3560, 3588, F + 45, F + 100, m.metal); K.box(5706, 5726, 3564, 3584, F + 100, F + 103, M.lamp, nc); });
    L.tree(5880, 3400, F + 45, { h: 2350, r: 340, n: 3, lv: 620 });
    // ---- hành lang: gương phẳng đúng trục ô cửa lavabo
    L.mirror('y', 104, 1, 6600, 7400, F + 14, F + 2180, { t: 14 });
    // ---- đèn, điện
    L.dots('wc2', 'ip', [[6000, 2100, F + CH], [6980, 1950, F + LC], [6700, 3150, F + LC]]); L.dots('hl2', 'dl', [[6560, 620, F + CH], [7700, 660, F + CH]]); K.rec('hl2', 'strip', { x: 7600, y: 100, txt: 'đèn chân tường 1 W, cảm biến' }); K.E.foot(2, 'y', 104, 1, 7600, F + 260);
    K.rec('wc2', 'strip', { x: 7950, y: 1920, txt: 'khe trần sau lavabo 1,4 m, 2 700 K' }); K.rec('wc2', 'strip', { x: 6980, y: 3850, txt: 'khe trần mảng sen 1,25 m, IP65' }); K.rec('wc2', 'spot', { x: 5716, y: 3574, txt: 'rọi cây 3 W, 3 000 K, IP67' });
    K.E.el('hl2', 2, 'y', 104, 1, 7560, 350, 'so'); K.E.el('wc2', 2, 'x', 8020, -1, 3050, 2450, 'hv'); K.E.el('wc2', 2, 'y', 2620, -1, 7470, 1300, 'sw', 2); cur = G[2]; LAYER = 'tang2';
    L.glows([['y', 3912, -1, 6304, 7610, 1000, CH, { k: 0.34 }], ['y', 3916, -1, 5610, 6296, 45, 1900, { k: 0.24, from: 'bottom' }], ['x', 5504, 1, 2803, 3816, 45, 1900, { k: 0.24, from: 'bottom' }]], 2);
    lt(7250, 1900, F + 2050, 0.9, 3.2); lt(6950, 3250, F + 2300, 0.75, 2.8); lt(6060, 2250, F + 2250, 0.9, 3); lt(7150, 600, F + 2300, 0.75, 3);
    K.view(2, 'Máng đá, gương', 6800, 1120, [7700, 2300, 1080]); K.view(2, 'Phòng tắm và cây', 7480, 2900, [6250, 3500, 1200]); K.view(2, 'Phòng xí', 6420, 2560, [5900, 1240, 1000]);
    K.spec({ title: 'Hồ sơ · Khối WC và hành lang tầng 2', style: 'Một khối đá khoét máng rửa kẹp giữa hai tường, gương hết bề ngang, và một cây đứng trên sỏi trắng dưới giếng trời.',
      palette: [['Trắng khoáng', '#f2f1ed', 'Hành lang'], ['Trắng chống ẩm', '#efede7', 'Tường khô trong WC'], ['Đá vôi nhạt', '#cfc8bb', 'Khối lavabo, tường ướt, bệ ngồi'], ['Đá vôi nhám', '#c9c2b5', 'Sàn'], ['Sồi rift tự nhiên', '#9c8265', 'Ngăn kéo, hốc'], ['Niken xước', '#b4b1aa', 'Vòi, sen'], ['Trắng giếng trời', '#e9e6df', 'Tường ngoài trời quanh cây']],
      rows: [
        ['Ô vào', 'Ô xây 800 mở suốt tới trần, không cửa, không nẹp. Đối diện là gương phẳng 800 × 2 166 đúng trục ô.'],
        ['Sàn', 'Đá hoặc sứ vân đá vôi 600 × 600 nhám R10, ô tắm R11. Khu tắm dốc 1,5 % về rãnh dài 1 000 nắp cùng đá; ngưỡng cửa 20.'],
        ['Tường', 'Tường ướt ốp tấm 600 × 1 435 (đúng 2 tấm tới trần), ron 1,6. Tường khô hệ vi xi măng trắng phủ PU mờ. Chống thấm liền cả phòng, vén tường ≥ 2 200, ngâm thử 48 giờ.'],
        ['Trần', 'Chống ẩm +2 870; lavabo và khu tắm hạ còn 2 750, khe sáng 140 sát tường đá.'],
        ['Lavabo', 'Khối 1 378 × 580 × 200, mặt +840, đá nung kết dán khung inox, máng 900 × 360 sâu 128, đáy dốc về khe thoát. Hai vòi vuông gắn tường. Ngăn kéo sồi lùi 60, đáy +330. Lối trước ≈ 830.'],
        ['Gương', '1 378 × 1 626 hết bề ngang, có sưởi chống mờ; khe sáng ngang 1 370 ngay mép dưới.'],
        ['Phòng xí', 'Bồn cầu <b>một khối đặt sàn</b> 380 × 690 × 690, tâm x 6 000. Gờ đá suốt tường +1 220. Máy nước nóng NL1 trong khoang liền mặt trên +2 130, cánh nhấn mở. Trước bồn còn ≈ 760.'],
        ['Phòng tắm', 'Bát sen vuông 300 phẳng trần, sen tay thanh trượt. Bệ đá 412 × 572 × 440, gờ đá có LED. Kính lửng 520 × 2 000 không khung, lối vào vườn 590. NL2 trong khoang trên bệ.'],
        ['Cửa', 'Cửa WC 700 cánh phẳng sơn trắng, khuôn nhôm ẩn, mở vào phòng xí. Cửa tắm kính cường lực 8, không khung.'],
        ['Giếng trời', 'Sỏi trắng dày 45, một cây nhiều thân ≈ 2,4 m trong hố trồng có ga riêng Ø90 và lỗ tràn; một khối đá 260.'],
        ['Đèn', 'LED 24 V 2 700 – 3 000 K CRI ≥ 90 ở khe trần, gương, dưới gờ; 3 đèn âm vuông 7 W; rọi cây IP67.'],
        ['Bảo trì, chi phí', 'Gạt nước tường đá sau khi tắm, phủ chống thấm 2 năm. Mức chi phí ước tính: cao, phần lớn ở khối lavabo và tấm ốp cao.']],
      note: '<b>An toàn điện:</b> RCBO 30 mA riêng cho WC và từng máy nước nóng, nối đẳng thế. Trong phòng tắm tới cao 2 250 dùng thiết bị ≥ IPX5, LED 24 V SELV IP67, nguồn đặt ngoài. <b>Cần xác nhận:</b> tâm thoát bồn cầu, kích thước máy nước nóng so với khoang, ke đỡ khối lavabo ≈ 130 kg.', replaces: ['Tầng 2 · phòng ngủ, WC'] });
  },
  // ================================================================ 07 · PHÒNG NGỦ 2 (người trẻ): một tấm gỗ gập từ tường lên trần ôm lấy giường, khoét một rãnh sáng dài
  '07': () => {
    // hộp gỗ: x 11 074 → 13 170, y 2 516 → 3 816, trần hộp hạ 90 (còn 2 780). Rãnh sáng +900 → +1 140 x 11 290 → 13 170 (chừa cột). Bệ giường trắng, táp là khối đá. Bàn trắng 1 800 × 500 liền tường
    cur = G[2]; LAYER = 'tang2'; const st = 2, L = STY.lib, m = L.m, M = K.M, F = K.F(2), FF = F + 3, CL = K.CL(2), H = CL - F, YB = 3816, YC = 2516, nc = NC, X0 = 11074, XE = 13170, dark = K.fabric('#6d685f', 20);
    K.wipe(st, 11070, 13818, 100, 3920, ['tang2']); K.wipe(st, 11070, 11990, 200, 300, ['cua']); K.relight('pn2', st, 11070, 13818, 100, 3920);
    L.mvEl('pn2', st, [12650, 12800, 3880, 3920], -200, 3300, 'sw2', 2, o => o.t === 'sw2' && o.f === 'y' && o.a === 12750, ['y', YB, -1, 12690, 780, 'sw2', 2]); L.mvEl('pn2', st, [12800, 13060, 3880, 3920], -200, 3300, 'so', 2, null, ['y', YB, -1, 12930, 780, 'so', 2, 146]);
    L.mvEl('pn2', st, [11060, 11095, 3250, 3350], 800, 900, 'sw2', 2, o => o.t === 'sw2' && o.f === 'x', ['x', X0 + 16, 1, 3300, 780, 'sw2', 2]);
    // ---- nền
    K.floor(st, 11070, 13818, 100, 3920, M.floorOak); K.floor(st, 10992, 11070, 226, 1125, M.floorOak, 3.4); K.on('san', () => K.box(10984, 10992, 226, 1125, F, F + 4, m.metal, nc));
    K.skin(st, 'y', 100, 1, 11270, 13720, 0, H, M.p1); K.skin(st, 'y', 200, 1, 11070, 11274, 0, H, M.p1); K.skin(st, 'y', 200, 1, 13716, 13818, 0, H, M.p1);
    L.skins(() => { const s = (...a) => K.skin(st, ...a); s('x', 11270, 1, 100, 200, 0, H, M.p1); s('x', 13720, -1, 100, 200, 0, H, M.p1); s('x', 11070, 1, 200, 3916, 0, H, M.p1, [[226, 1125, 0, 2180]]); s('x', 13818, -1, 200, 1925, 0, H, M.p1, [[600, 1800, 880, 2180]]); });
    K.ceil(st, 11070, 13818, 100, 3920, 2);
    // ---- HỘP GỖ GẬP: tường đầu giường, tường bên, trần; mép trước dày 40 như một tấm liền
    const N0 = F + 900, N1 = F + 1140, T0 = CL - 90, XN = 11290;
    K.on('tuongngan', () => K.item('Hộp gỗ sồi gập ôm giường 2 096 × 1 300', () => { K.box(X0, XE, YB, 3916, FF, N0, M.oakH, nc); K.box(X0, XE, YB, 3916, N1, T0, M.oakH, nc); K.box(XN, XE, 3896, 3916, N0, N1, m.oakH, nc); K.box(X0, XN, YB, 3916, N0, N1, M.oakH, nc); L.blk(XN, XE, YB - 4, 3896, N0 - 18, N0, M.oakH, 1.5, nc); K.box(X0, X0 + 16, YC, YB, FF + 14, T0, m.oak, nc); L.blk(X0, X0 + 40, YC - 16, YC + 24, FF + 14, T0, m.oak, 2, nc); L.blk(X0, XE + 4, YC - 16, YB + 10, T0, T0 + 40, m.oak, 2, nc); K.box(X0, XE, YC + 30, YB, T0 + 40, CL - 2, m.gap, nc); K.box(X0, XE, YB - 1.2, YB, FF, FF + 14, m.gap, nc); K.box(X0 + 16, X0 + 17.2, YC, YB, FF, FF + 14, m.gap, nc); }).forEach(o => { delete o.userData.item; }));
    K.on('den', () => K.item('LED rãnh sáng và mép hộp', () => { K.box(XN + 6, XE - 4, 3880, 3892, N1 - 10, N1 - 2, M.led, nc); K.box(X0 + 60, XE - 20, YC + 34, YC + 44, CL - 40, CL - 30, M.led, nc); })); K.glow('y', 3896, -1, XN + 2, XE - 2, 900, 1140, { k: 0.5, st, color: '#ffe2bb' }); L.halo('z', CL - 2, -1, X0 + 20, XE, YC - 900, YC + 30, { dir: 'z', k: 0.26, half: -1 }); K.rec('pn2', 'strip', { x: 12120, y: 3886, txt: 'trong rãnh đầu giường 1,9 m, 24 V 2 700 K, dimmer' }); K.rec('pn2', 'strip', { x: 12120, y: 2556, txt: 'trên mép hộp gỗ hắt lên trần 2,0 m, 2 700 K' });
    K.item('Sách, vài món trong rãnh', () => { let x = 12690; for (const [w, h, q] of [[26, 186, m.linen], [20, 170, m.wool2], [32, 196, m.ceram], [24, 178, m.wool], [28, 190, m.ink]]) { K.box(x, x + w, 3826, 3890, N0, N0 + h, q); x += w + 2; } L.vase(11380, 3858, N0, { r: 26, h: 150, mat: m.dish }); });
    // ---- cửa
    L.jamb('x', 10966, 11074, 226, 1125, st, 2180, { faces: [0, 1] }); L.leaf(11096, 252, 0, st, 868, 2160); cur = G[2]; LAYER = 'tang2';
    // ---- giường 1 400: bệ sơn trắng, ga lanh, chăn than
    K.contact(st, 11140, 12510, 1810, 3800, 0.52); K.item('Bệ giường trắng 1 440 × 2 040 × 210', () => L.plinth(11096, 12536, 1772, 3812, FF, 210, m.lac, { g: 70, i: 110, wall: 'y1' }));
    L.bedding(st, 11116, 12516, 1794, 3806, 440, { base: 213, throwM: dark, p2: dark });
    K.contact(st, 12640, 13060, 3420, 3800, 0.4); K.item('Táp khối đá 440 × 380 × 420', () => L.plinth(12630, 13070, 3430, 3810, FF, 420, m.stone, { g: 20, i: 30 })); L.opal(12960, 3690, FF + 420, { w: 120, h: 120, code: 'pn2' }); K.item('Cốc trên táp', () => L.vase(12740, 3560, FF + 420, { r: 34, h: 76, mat: m.dish }));
    // ---- tủ áo 2 cánh lùa trắng, khe nắm đứng suốt chiều cao
    K.contact(st, 13220, 13800, 1935, 3900, 0.4, 6);
    K.item('Tủ áo lùa trắng 1 995 × 600 kịch trần', () => { const top = CL - 3; K.box(13246, 13814, 1945, 3816, FF, top, m.soft); K.box(13246, 13716, 3816, 3916, FF, top, m.soft); L.blk(13174, 13818, 1925, 1945, FF, top, m.lac, 1.5); K.box(13186, 13246, 1945, 3914, FF, F + 16, m.gap, nc); K.box(13182, 13246, 1945, 3914, top - 14, top, m.gap, nc); L.blk(13186, 13208, 1947, 2944, F + 18, top - 16, m.lac, 1.5); L.blk(13216, 13238, 2900, 3914, F + 18, top - 16, m.lac, 1.5); K.box(13185, 13186.5, 2906, 2930, F + 18, top - 16, m.soft, nc); });
    // ---- bàn học: một bản trắng 1 800 × 500 × 60 giữa tường A và tủ, một khối ngăn kéo sồi
    K.contact(st, 13360, 13800, 220, 600, 0.42, 5);
    K.item('Bàn trắng 1 800 × 500 × 60, khối ngăn kéo sồi', () => { const z = F + 750; L.blk(13312, 13812, 206, 1921, z - 60, z, m.lac, 3); K.box(13312, 13714, 106, 206, z - 60, z, m.lac); L.plinth(13372, 13806, 214, 614, FF, 684, m.oak, { g: 20, i: 30 }); for (const h of [240, 462]) K.box(13371, 13372.5, 214, 614, F + h, F + h + 3, m.gap, nc); });
    chair(12990, 1130, 90, st, { swivel: true, mat: m.wool, arm: true });
    K.item('Máy tính, sổ, cốc bút', () => { const z = F + 750; L.blk(13440, 13660, 980, 1300, z, z + 15, m.metal, 4); K.box(13480, 13590, 1000, 1280, z + 15, z + 16, m.gap, nc); K.bar([13664, 1140, z + 14], [13716, 1140, z + 212], 320, 7, m.metal); K.bar([13659, 1140, z + 22], [13710, 1140, z + 205], 300, 4, m.tv); L.book(13470, 13660, 640, 770, z, 18, m.wool2); L.vase(13730, 1660, z, { r: 34, h: 104, mat: m.stoneD }); K.box(13722, 13728, 1652, 1658, z + 20, z + 178, m.oak); K.box(13736, 13742, 1664, 1670, z + 20, z + 160, m.ink); });
    // ---- cửa sổ: bậu đá, màn cuốn trắng trong hộp phẳng
    K.item('Bậu đá, khe bóng quanh cửa sổ', () => { L.blk(13808, 13862, 600, 1800, F + 870, F + 898, m.stone, 2); for (const [a, b] of [[594, 600], [1800, 1806]]) L.on('x', 13814, -1, a, b, 0, 1.2, F + 880, F + 2186, m.soft, 0, nc); }); K.item('Màn cuốn cản sáng trắng', () => { K.box(13738, 13812, 560, 1840, F + 2300, F + 2400, m.lac, nc); K.box(13776, 13779, 590, 1810, F + 2010, F + 2310, m.drape); K.box(13770, 13785, 590, 1810, F + 1996, F + 2010, m.lac); });
    // ---- tường A: máy lạnh trong hộp liền, một kệ trắng dài thẳng hàng mép bàn, một ván trượt gỗ dựng tường
    acBox(st, 11274, 13716, 104, 240, 2440, 12860, 13700);
    K.item('Kệ trắng 1 200 × 200 × 40, loa, đĩa', () => { const z = F + 1400; L.blk(12100, 13300, 104, 304, z, z + 40, m.lac, 2); L.blk(12160, 12320, 130, 290, z + 40, z + 290, m.wool2, 4); for (let i = 0; i < 14; i++) K.box(12700 + i * 8, 12706 + i * 8, 116, 296, z + 40, z + 220, [m.linen, m.ink, m.wool, m.dish][i % 4]); });
    K.item('Ván trượt gỗ dựng tường', () => { const o = L.blk(-100, 100, -6, 6, -390, 390, m.oak, 5); o.position.copy(V3([12330, 150, F + 402])); o.rotation.x = 0.075; for (const h of [150, 650]) for (const s of [-62, 62]) { const w = K.cyl(0, 0, 0, 32, 26, m.ink, { seg: 16 }); w.rotation.z = PI / 2; w.position.copy(V3([12330 + s, 212 - h * 0.075, F + h])); } });
    L.rug(st, 11560, 12960, 760, 2360, '#b7b1a6'); L.gap([['y', 104, 1, 11274, 13716], ['y', 204, 1, 11074, 11274], ['x', 13814, -1, 204, 1925], ['x', 11074, 1, 1125, YC - 16]], st);
    L.dots('pn2', 'dl', [[11700, 900, CL - 2], [12600, 1300, CL - 2], [13480, 1050, CL - 2, 'trên bàn học']]);
    lt(12300, 1500, CL - 350, 1.6, 5.4); lt(12850, 3200, F + 900, 0.45, 2.8); lt(13300, 1150, F + 1350, 0.4, 2.6); lt(12000, 2700, F + 1800, 0.6, 3.4);
    K.view(st, 'Hộp gỗ ôm giường', 12700, 760, [12000, 3700, 1080]); K.view(st, 'Bàn học bên cửa sổ', 11500, 1700, [13700, 950, 1000]); K.view(st, 'Kệ trắng, cửa', 12300, 2350, [12480, 100, 960]);
    K.spec({ title: 'Hồ sơ · Phòng ngủ 2', style: 'Phòng của người trẻ: một tấm gỗ gập từ tường lên trần tạo hốc ngủ ấm, phần còn lại trắng và trống cho bàn học.',
      palette: [['Trắng khoáng', '#f2f1ed', 'Tường, hộp máy lạnh'], ['Trắng sơn đồ', '#f3f2ee', 'Tủ, bàn, kệ, bệ giường'], ['Sồi rift tự nhiên', '#9c8265', 'Hộp gỗ, khối ngăn kéo; sàn #ad957a'], ['Than nhạt', '#6d685f', 'Chăn vắt, gối sau'], ['Lanh', '#e9e6de', 'Ga'], ['Đá vôi nhạt', '#cfc8bb', 'Táp, bậu cửa sổ']],
      rows: [
        ['Hộp gỗ', 'Veneer sồi trên khung thép nhẹ: tường đầu giường 2 096, tường bên và trần sâu 1 300, trần hộp còn 2 780. Vân chạy ngang ở tường, dọc ở trần; mép trước 40 vát 45°. Có nắp thăm nguồn LED.'],
        ['Rãnh sáng', '1 880 × 240 × 80 trong bề dày vách, chừa cột trục 5, +900 → +1 140, thay kệ đầu giường. LED giấu mép trên, dimmer.'],
        ['Sàn, tường', 'Sồi bản 273 dầu xà phòng, thảm len xám 1 400 × 1 600. Tường sơn khoáng mờ #f2f1ed phối theo mẫu, khe chân tường 14.'],
        ['Giường', 'Nệm 1 400 × 2 000, mặt ≈ +470; bệ sơn trắng 1 440 × 2 040 chân lùi 110, có thể làm hai ngăn kéo cạnh bên.'],
        ['Táp', 'Khối đá 440 × 380 × 420 rỗng; đèn khối opal 120. Công tắc, ổ đôi +780 trên mặt gỗ.'],
        ['Tủ áo', '1 995 × 600 kịch trần, 2 cánh lùa trắng phẳng, khe nắm đứng suốt chiều cao, không tay nắm nổi.'],
        ['Bàn học', 'Bản trắng 1 715 × 500 × 60 liền tường A, mặt +750, khung thép âm; khối 3 ngăn kéo sồi 434 × 400. Ghế xoay lưng phẳng có tay, chỉnh cao.'],
        ['Tường A', 'Kệ trắng 1 200 × 200 ở +1 440. Máy lạnh trong hộp liền sâu 240, nan tháo được, khe thoáng ≥ 70 %.'],
        ['Cửa, rèm', 'Cánh phẳng 868 khuôn nhôm ẩn, mở nép tường A. Màn cuốn cản sáng trắng trong hộp 100, không dây kéo.'],
        ['Đèn', '3 downlight vuông 7 W 3 000 K, LED rãnh và mép hộp 2 700 K dimmer, đèn khối 5 W. Học lâu cần thêm đèn bàn 4 000 K. CRI ≥ 90, IP20.'],
        ['Bảo trì, chi phí', 'Lau bản trắng bằng khăn ẩm; veneer tránh nước. Mức chi phí ước tính: trung bình – cao, phần lớn ở hộp gỗ.']],
      note: 'Bậu cửa sổ cao ≈ 880, bàn 750 ngay dưới: kính dán an toàn và chốt giới hạn mở 100 mm. Đặt gỗ gia cường trong vách tại chỗ treo kệ, bàn. Dưới trần hộp không lắp đèn trên giường.' });
  },
  // ================================================================ 09 · PHÒNG LÀM VIỆC TẦNG 3: bàn là một tấm sồi gập, chân trời là một khe sáng chạy hết tường
  '09': () => {
    // khe sáng ngang +1 300 suốt trục B x 2 604 → 5 296 · bàn x 3 250 → 4 650, y 3 290 → 3 890 · băng đọc x 4 560 → 5 292, y 1 180 → 2 560 · phông họp mảng sồi x 3 060 → 4 860 trên trục A
    cur = G[3]; LAYER = 'lamviec3'; const st = 3, L = STY.lib, m = L.m, M = K.M, F = K.F(3), FF = F + 3, C = K.CL(3), H = C - F, X0 = 2600, X1 = 5298, XR = 6250, YR = 1120, YA = 100, YB = 3920, nc = NC, WY = YB - 4;
    K.wipe(3, 2600, 5300, 100, 3920, ['lamviec3']); K.wipe(3, 5300, 6360, 130, 1110, ['cua'], -20, 2300); K.relight('lv3', 3, 2600, 5300, 100, 3920);
    { const i = LREC.findIndex(o => o.r === 'hl3' && o.t === 'dl' && o.x === 5900 && o.y === 700); if (i >= 0) { LREC.splice(i, 1); RC.hl3.den--; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } }
    // ---- nền
    K.floor(3, X0, X1, YA, YB, M.floorOak); K.floor(3, 2570, X0, 755, 3265, M.floorOak); K.floor(3, X1, XR, YA, YR, M.floorOak); K.floor(3, XR, 6300, 165, 1065, M.floorOak); K.on('san', () => K.box(6297, 6303, 165, 1065, F, F + 4, m.metal, nc));
    K.skin(3, 'y', YA, 1, X0, 5300, 0, H, M.p1); K.skin(3, 'y', 200, 1, 5296, 5504, 0, H, M.p1); K.skin(3, 'y', YA, 1, 5500, XR, 0, H, M.p1);
    L.skins(() => { const s = (...a) => K.skin(3, ...a); s('x', X0, 1, YA, YB, 0, H, M.p1, [[755, 3265, 0, 2430]]); s('x', X1, -1, YR - 4, YB, 0, H, M.p1); s('x', 5300, -1, YA, 204, 0, H, M.p1); s('x', 5500, 1, YA, 204, 0, H, M.p1); s('y', YR, -1, X1, XR, 0, H, M.p1); s('x', XR, -1, YA, YR, 0, H, M.p1, [[165, 1065, 0, 2180]]); s('y', YB, -1, X0, X1, 0, H, M.p1); });
    L.gap([['x', X1 - 4, -1, YR - 4, WY], ['x', X0 + 4, 1, 104, 755], ['x', X0 + 4, 1, 3265, WY], ['y', 104, 1, X0, 5296], ['x', 5296, -1, 104, 204], ['y', 204, 1, 5296, 5504], ['x', 5504, 1, 104, 204], ['y', 104, 1, 5504, XR], ['y', YR - 4, -1, 5294, XR], ['y', WY, -1, X0, 5294]], 3); K.ceil(3, X0, X1, YA, YB, 2);
    // ---- CHÂN TRỜI: khe sáng ngang suốt tường, dưới là hai tấm nỉ tiêu âm trắng xám phẳng, trên là trắng
    K.item('Nỉ tiêu âm phẳng dưới khe sáng', () => { const cut = [2604, 3942, 5290]; for (let i = 0; i < 2; i++) L.on('y', WY, -1, cut[i] + (i ? 1.5 : 0), cut[i + 1] - (i ? 0 : 1.5), 0, 14, FF + 14, F + 1286, K.fabric('#d9d5cb', 9), 0, nc); });
    L.slot('y', WY, -1, 2606, 5288, F + 1292, F + 1308, { k: 0.34, sp: 620, st: 3, code: 'lv3', txt: 'khe sáng ngang 16 × 2 680 suốt trục B, 24 V 3 000 K, dimmer' });
    // ---- BÀN: một tấm sồi 60 gập xuống hai đầu
    const DX0 = 3250, DX1 = 4650, DY0 = 3284, DY1 = 3884, DT = F + 750;
    K.contact(3, DX0, DX1, DY0 + 20, DY1, 0.36);
    K.item('Bàn sồi tấm gập 1 400 × 600 × 750', () => { L.blk(DX0, DX1, DY0, DY1, DT - 60, DT, M.oakH, 2.5); for (const x of [DX0, DX1 - 60]) L.blk(x, x + 60, DY0, DY1, FF, DT - 60, m.oak, 2.5); L.blk(DX0 + 80, DX1 - 80, DY1 - 200, DY1 - 40, DT - 130, DT - 60, m.lac, 2); L.blk(3690, 4210, DY0 + 40, DY0 + 420, DT - 122, DT - 62, m.lac, 2); });
    K.item('Màn hình 27 inch lưng trắng', () => { const y = 3700, z = DT; L.blk(3850, 4050, y - 40, y + 120, z, z + 8, m.metal, 2); K.box(3935, 3965, y + 50, y + 62, z + 8, z + 340, m.metal); L.blk(3644, 4256, y, y + 24, z + 130, z + 486, m.lac, 3); const c = K.cvs(960, 540), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 540); q.addColorStop(0, '#eceae4'); q.addColorStop(0.62, '#f4f2ee'); q.addColorStop(0.625, '#c9c3b7'); q.addColorStop(1, '#dad5ca'); g.fillStyle = q; g.fillRect(0, 0, 960, 540); g.fillStyle = '#9c8265'; g.fillRect(610, 250, 74, 85); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const p = add(new THREE.PlaneGeometry(598 * S, 342 * S), new THREE.MeshBasicMaterial({ map: t, color: '#d2d2d2' }), nc); p.rotation.y = PI; p.position.copy(V3([3950, y - 1, z + 308])); });
    K.item('Bàn phím, chuột, sổ, đèn', () => { const y = DY0 + 110; L.blk(3720, 4070, y, y + 118, DT, DT + 14, m.lac, 3); K.inst(K.UNIT, m.ceram, Array.from({ length: 45 }, (_, i) => ({ p: [3740 + (i % 15) * 22.2, y + 22 + Math.floor(i / 15) * 37, DT + 16], s: [19, 5, 30] })), false); L.blk(4140, 4200, y + 10, y + 112, DT, DT + 24, m.lac, 11); L.book(4370, 4540, y, y + 220, DT, 16, m.wool2); L.vase(3380, 3780, DT, { r: 36, h: 100, mat: m.stoneD }); K.box(3374, 3380, 3774, 3780, DT + 14, DT + 170, m.oak); });
    L.opal(4530, 3790, DT, { w: 110, h: 260, code: 'lv3' });
    chair(3950, 2960, 180, 3, { swivel: true, mat: m.linen, arm: true, hb: 980 });
    // ---- góc đọc: băng đá thấp, nệm lanh, nhìn ra ban công
    L.rug(3, 3500, 4900, 1100, 2640, '#d5d0c5'); K.contact(3, 4600, 5290, 1190, 2550, 0.48, 20);
    K.item('Băng đọc đá vôi 732 × 1 380 × 240', () => L.plinth(4560, 5292, 1180, 2560, FF, 240, m.stone, { g: 50, i: 70, wall: 'x1' })); K.item('Nệm băng đọc, gối', () => { L.soft(4568, 5288, 1186, 2320, FF + 240, FF + 400, m.linen, { r: 34, crown: 10, wr: 2, ny: 14 }); const p = L.soft(-85, 85, -560, 560, -170, 170, m.linen, { r: 46, crown: 0, nx: 5, ny: 14 }); p.rotation.z = -0.15; p.position.copy(V3([5196, 1753, FF + 570])); L.pillow(4980, 1390, FF + 570, 420, 380, 140, 1.05, m.wool, PI - 0.35); });
    K.item('Sách, chén ở đầu băng', () => { L.book(4800, 5010, 2380, 2530, FF + 240, 26); L.book(4808, 5000, 2388, 2522, FF + 266, 18, m.wool2); L.vase(5160, 2450, FF + 240, { r: 32, h: 66, mat: m.dish }); }); L.slot('x', X1 - 4, -1, 2434, 2446, FF + 330, F + 1900, { k: 0.26, sp: 300, st: 3, code: 'lv3', txt: 'khe đọc sách đứng 1,6 m, 2 700 K' });
    // ---- phông họp: mảng sồi trơn liền cây, một cây
    K.on('tuongngan', () => K.item('Mảng sồi liền cây 1 800 × 2 340', () => { K.box(3064, 4856, 104, 110, FF + 14, F + 2340, m.gap, nc); L.blk(3060, 4860, 110, 128, FF + 14, F + 2340, m.oak, 1.5, nc); })).forEach(o => { delete o.userData.item; });
    K.contact(3, 2700, 3000, 150, 440, 0.42); K.item('Bồn đá vuông 340 × 320 × 360', () => { L.plinth(2690, 3030, 130, 450, FF, 360, m.stone, { g: 18, i: 26 }); K.box(2712, 3008, 152, 428, F + 362, F + 364, m.gravel, nc); }); L.tree(2860, 300, F + 360, { h: 1650, r: 170, n: 3, lv: 340 });
    acBox(3, 2604, 5296, 104, 240, 2360, 4160, 5040);
    // ---- trần, rèm
    L.dots('lv3', 'dl', [[3450, 1150, C - 2], [4450, 1150, C - 2], [3450, 2700, C - 2], [4450, 2700, C - 2]]); K.E.dl('lv3', 3, 5780, 610); cur = G[3];
    K.on('tran', () => K.item('Khe rèm âm trần', () => { K.box(2622, 2772, 344, WY, C - 4, C - 2, m.soft, nc); })); K.item('Rèm voan lanh trắng', () => { L.curtain('y', 2712, 350, 700, FF + 8, C - 6, { amp: 30, wl: 70 }); L.curtain('y', 2712, 3420, 3890, FF + 8, C - 6, { amp: 30, wl: 70 }); }); K.item('Màn cuốn lọc nắng 2 560', () => { K.box(2644, 2646, 730, 3290, F + 2140, C - 4, K.std({ color: '#efede8', roughness: 0.9, transparent: true, opacity: 0.74, side: THREE.DoubleSide }), nc); K.box(2638, 2652, 730, 3290, F + 2126, F + 2140, m.lac, nc); });
    // ---- cửa cuối hốc
    L.jamb('x', 6246, 6354, 165, 1065, 3, 2180, { faces: [1, 0] }); L.leaf(6228, 208, 174.5, 3, 866, 2160); cur = G[3]; LAYER = 'lamviec3';
    // ---- điện
    const redo = (r, x0, x1, y0, y1, h0, h1, k, n) => { K.wipe(3, x0, x1, y0, y1, ['dien'], h0, h1); RC[r][k] -= n; };
    redo('lv3', 3300, 4600, 3880, 3925, 780, 920, 'so', 4); RC.lv3.tv -= 2; for (const x of [3560, 4340]) K.E.el('lv3', 3, 'y', WY - 14, -1, x, 850, 'so', 2, 146); K.E.el('lv3', 3, 'y', WY - 14, -1, 3950, 850, 'tv', 2);
    redo('lv3', 3840, 3960, 95, 120, 340, 460, 'so', 2); K.E.el('lv3', 3, 'y', 104, 1, 4960, 300, 'so', 2, 146); redo('lv3', 4500, 4700, 95, 120, 2200, 2400, 'hv', 1); K.E.el('lv3', 3, 'y', YA + 4, 1, 5100, 2560, 'hv');
    redo('bc3', 2595, 2620, 3200, 3400, 1200, 1400, 'sw', 2); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'bc3' && LREC[i].t === 'sw') LREC.splice(i, 1); K.E.el('bc3', 3, 'x', X0 + 4, 1, 3335, 1100, 'sw', 2); cur = G[3]; LAYER = 'lamviec3';
    lt(3950, 1800, C - 900, 1.1, 5); lt(3950, 3200, F + 1900, 0.6, 3.6); lt(4700, 2200, F + 1500, 0.4, 3); lt(5780, 660, F + 2150, 0.55, 2.6);
    K.view(3, 'Chân trời, bàn gập', 3300, 760, [4120, 3700, 1060]); K.view(3, 'Băng đọc', 3050, 2350, [5100, 1950, 900]); K.view(3, 'Phông họp', 4100, 3080, [3900, 100, 1250]);
    K.spec({ title: 'Hồ sơ · Phòng làm việc tầng 3', style: 'Ngồi trước một đường chân trời: khe sáng ngang chạy hết bức tường, cái bàn chỉ là một tấm sồi gập xuống hai đầu.',
      palette: [['Trắng khoáng', '#f2f1ed', 'Tường, trần #f7f6f3'], ['Nỉ trắng xám', '#d9d5cb', 'Tấm tiêu âm dưới khe sáng'], ['Sồi rift tự nhiên', '#9c8265', 'Bàn, phông họp; sàn #ad957a'], ['Đá vôi nhạt', '#cfc8bb', 'Băng đọc, bồn cây'], ['Lanh', '#e9e6de', 'Nệm, ghế'], ['Len xám cát', '#c8c2b6', 'Gối; thảm #d5d0c5']],
      rows: [
        ['Mặt bằng', 'Phòng chữ L ≈ <b>11,3 m²</b>, không tủ. Phần chính x 2 600 → 5 298, hốc vào x 5 298 → 6 250.'],
        ['Khe sáng ngang', '16 × 2 680 âm tường ở +1 300, trên mép màn hình; tán quang mờ, dimmer. Khi làm việc để ≤ 30 % cho khỏi chói, họp để 60 %.'],
        ['Tiêu âm', 'Hai tấm nỉ PET 14 phẳng 1 338 × 1 270 dưới khe sáng, chọn loại chống cháy lan.'],
        ['Bàn', '<b>1 400 × 600 × 750</b>, tấm sồi 60 gập vát 45° xuống hai đầu, khoảng chân rộng 1 280. Ngăn kéo bút 520 và máng cáp sơn trắng nép dưới.'],
        ['Màn hình, ghế', '27″ cách mắt ≈ 600 – 700, vuông góc cửa kính. Ghế lưng phẳng vải lanh: chọn mã công thái học có đỡ thắt lưng, chỉnh cao, bánh mềm; hình vẽ chỉ là dáng.'],
        ['Góc đọc', 'Băng đá 732 × 1 380 × 240 chân lùi 70, nệm 720 × 1 134 ngồi cao 405; 240 cuối băng để sách. Khe đọc sách đứng cạnh nệm.'],
        ['Phông họp', 'Mảng veneer sồi liền cây 1 800 × 2 340 trên tường A, cách tường 6; một cây trong bồn đá 340.'],
        ['Trần, rèm', 'Trần phẳng +2 870. Khe rèm âm 150: voan lanh hai bên, màn cuốn lọc nắng 3 – 5 % hạ từ 14 giờ. Máy lạnh trong hộp liền trục A.'],
        ['Sàn', 'Sồi bản 273 chạy liền vào hốc, nẹp niken 6 ở ngưỡng x 6 300. Thảm len 1 400 × 1 540.'],
        ['Cửa, lối đi', 'Cánh phẳng 866, khuôn ẩn, chặn ở ≈ 84°. Dải dọc tường A trống ≥ 1 000 từ hốc ra ban công.'],
        ['Đèn, điện', 'Mục tiêu <b>500 lux</b> mặt bàn, đo lại khi nghiệm thu: 5 downlight 9 W 3 000 – 4 000 K, khe sáng, đèn khối 5 W. 2 ổ đôi + 1 ổ mạng cao 850. CRI ≥ 90, IP20.'],
        ['Bảo trì, chi phí', 'Hút bụi nỉ và thảm hằng tuần, dầu mặt bàn 6 tháng/lần. Mức chi phí ước tính: trung bình – cao, phần lớn ở bàn và mảng veneer.']],
      note: 'Khe sáng phía trước mắt phải có tán quang sâu ≥ 15 để không chói khi nhìn màn hình. Nỉ chỉ giảm vang, không cách âm với đường phố.', replaces: ['Phòng làm việc tầng 3'] });
  },
  // ================================================================ 10 · WC, GIẶT, KHO, HÀNH LANG TẦNG 3: tường cánh ẩn, một kệ sồi, một khối đá
  '10': () => {
    cur = G[3]; LAYER = 'giat3'; const st = 3, L = STY.lib, m = L.m, M = K.M, F = K.F(3), FF = F + 3, CH = K.CL(3) - F, HD = 2180, nc = NC, WC = L.plane('#efede7'), SL = L.slab(700, 1435, '#cfc8bb', { oy: F % 2870, ox: 1220, rough: 0.6 }), WELL = L.plane('#e9e6df');
    const b = (x0, x1, y0, y1, h0, h1, q, o) => K.box(x0, x1, y0, y1, F + h0, F + h1, q, o), anon = l => l.forEach(o => { delete o.userData.item; delete o.userData.name; });
    // ---- gỡ đèn, ổ cũ (giữ đúng cách đếm mã của bản gốc)
    { const drop = f => { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) if (f(LREC[i])) { LREC.splice(i, 1); n++; } return n; }, lit = o => !['sw', 'sw2'].includes(o.t), nf = K.find(3, 6750, 6850, 90, 130, ['den']).length ? 1 : 0; K.wipe(3, 6350, 8000, 90, 1120, ['den']);
      let n = drop(o => o.r === 'hl3' && lit(o) && o.x > 6350 && o.x < 7950); if (drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 700)) { n++; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } n += drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 2000); RC.hl3.den = Math.max(0, RC.hl3.den - n - nf); K.relight('gs3', 3, 5398, 8020, 1120, 3920);
      if (K.wipe(3, 8000, 8025, 3200, 3400, ['dien'])) RC.gs3.hv -= 2; if (K.wipe(3, 8000, 8025, 1550, 1750, ['dien'])) RC.gs3.so -= 2; if (K.wipe(3, 6395, 6420, 3600, 3800, ['dien'])) { RC.gs3.sw -= 1; drop(o => o.r === 'gs3' && o.t === 'sw' && o.c === 6400); } K.wipe(3, 5490, 6110, 2930, 2960, ['cua']); K.wipe(3, 6340, 6360, 3000, 3610, ['cua']); K.wipe(3, 6352, 6372, 90, 1130, ['cua'], -20, 2300); }
    K.E.el('gs3', 3, 'x', 8012, -1, 2820, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 3110, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 1420, 1130, 'so', 2, 146); K.E.el('gs3', 3, 'x', 6705, 1, 2370, 1300, 'sw', 1); cur = G[3]; LAYER = 'giat3';
    // ---- sàn
    K.on('san', () => anon(K.item('sàn', () => { const fl = (x0, x1, y0, y1, q) => b(x0, x1, y0, y1, 0, 3, q, nc); fl(6350, 8120, 100, 1120, M.floorT1); fl(6300, 6350, 165, 1065, M.floorT1); fl(6699, 7400, 1120, 1220, M.floorWet); fl(6699, 8020, 1220, 3920, M.floorWet); fl(6400, 6699, 2995, 3920, M.floorWet); b(6699, 7400, 1117, 1123, 0, 4, m.metal, nc); K.ext('y', [[5398, F], [5398, F + 3], [5480, F + 3], [6599, F + 19], [6599, F]], 1220, 2895, M.floorWet, [], nc); b(6595, 6703, 1395, 2094, 0, 24, m.stone, nc); b(5499, 6101, 2895, 3024, 1372, 1380, m.stone, nc); b(6296, 6404, 3015, 3595, 1072, 1080, m.stone, nc); })));
    // ---- tường
    K.skin(3, 'y', 100, 1, 6350, 7920, 0, CH, M.p1); K.skin(3, 'y', 200, 1, 7920, 8120, 0, CH, M.p1);
    const WX = [[1395, 2094, 0, HD]], WW = [[5499, 6101, 1380, HD]], WK = [[3015, 3595, 1080, HD]], top = F + CH;
    L.skins(() => { const s = (...a) => K.skin(3, ...a); s('x', 7920, -1, 100, 200, 0, CH, M.p1); s('x', 6350, 1, 100, 1120, 0, CH, M.p1, [[165, 1065, 0, HD]]); s('y', 1120, -1, 6350, 6699, 0, CH, M.p1); s('y', 1120, -1, 7400, 8120, 0, CH, M.p1); s('x', 7400, -1, 1116, 1224, 0, CH, M.p1); s('x', 6699, 1, 1116, 1224, 0, CH, M.p1); b(8020, 8120, 1220, 1270, 0, CH, M.p1); s('x', 8120, 1, 1116, 1270, 0, CH, M.p1);
      s('x', 5398, 1, 1220, 2895, 0, CH, SL, [], 8); s('y', 1220, 1, 5398, 6599, 0, CH, WC, [], 8); s('x', 6599, -1, 1220, 2895, 0, CH, WC, WX, 8); s('y', 2895, -1, 5398, 6599, 0, HD, WC, WW, 8); b(5398, 6599, 2785, 2895, HD, CH, WC);
      b(5406, 5880, 1228, 1322, 0, 1040, SL, nc); b(5406, 5880, 1228, 1322, 1340, CH, SL, nc); b(5406, 5470, 1228, 1322, 1040, 1340, SL, nc); b(5820, 5880, 1228, 1322, 1040, 1340, SL, nc); b(5470, 5820, 1228, 1234, 1040, 1340, m.stoneD, nc);
      s('x', 6699, 1, 1224, 2995, 0, CH, WC, WX, 6); s('y', 1220, 1, 7400, 8020, 0, CH, WC); s('x', 8020, -1, 1220, 3305, 0, CH, SL, [], 8); s('y', 2995, 1, 6400, 6707, 0, CH, WC); s('x', 6400, 1, 2995, 3920, 0, CH, WC, WK, 8); s('y', 3920, -1, 6400, 7635, 0, CH, WC); b(7635, 8020, 3305, 3920, 0, CH, WC); s('x', 7635, -1, 3305, 3920, 0, CH, WC);
      for (const [p, q] of [[5499, 5503], [6097, 6101]]) b(p, q, 2888, 2999, 1380, HD, WC); b(5499, 6101, 2888, 2999, HD - 4, HD, WC); for (const [p, q] of [[3015, 3019], [3591, 3595]]) b(6296, 6407, p, q, 1080, HD, WC); b(6296, 6407, 3015, 3595, HD - 4, HD, WC);
      b(5398, 5500, 2995, 3920, 0, CH, WELL); b(5500, 6300, 3820, 3920, 0, CH, WELL); s('x', 6300, -1, 2995, 3820, 0, CH, WELL, WK); s('y', 2995, 1, 5500, 6300, 0, CH, WELL, WW); for (const [f, c, d, a0, a1] of [['x', 5500, 1, 3020, 3820], ['x', 6300, -1, 3020, 3820], ['y', 3020, 1, 5500, 6300], ['y', 3820, -1, 5500, 6300]]) { s(f, c, d, a0, a1, CH - 12, 3380, WELL); s(f, c, d, a0, a1, -520, 0, WELL); } });
    L.gap([['y', 104, 1, 6354, 7916], ['x', 7916, -1, 104, 200], ['y', 204, 1, 7920, 8120], ['y', 1116, -1, 6354, 6699], ['y', 1116, -1, 7400, 8120], ['x', 8124, 1, 1120, 1266], ['x', 6705, 1, 1224, 1395], ['x', 6705, 1, 2094, 2995], ['x', 6703, 1, 1120, 1224], ['x', 6591, -1, 2094, 2887], ['y', 2887, -1, 5406, 6591]], 3);
    // ---- hành lang: một gờ sồi dài và vệt sáng cùng chiều dài
    K.item('Gờ sồi 1 200 × 120 × 50', () => { L.blk(6480, 7680, 104, 224, F + 850, F + 900, M.oakH, 3); L.vase(6640, 164, F + 900, { r: 44, h: 120, kind: 'jar', mat: m.stoneD }); }); L.slot('y', 104, 1, 6480, 7680, F + 1574, F + 1586, { k: 0.28, sp: 420, st: 3, code: 'hl3', txt: 'khe sáng ngang 12 × 1 200 trên gờ sồi' });
    // ---- cửa, cửa sổ
    L.jamb('x', 6591, 6705, 1395, 2094, 3, HD); L.leaf(6580, 1432, 180, 3, 650, 2142, { lift: 24 }); L.jamb('x', 6346, 6354, 165, 1065, 3, HD, { faces: [0, 1] }); cur = G[3]; LAYER = 'giat3';
    K.on('cua', () => K.item('Cửa sổ khung trắng mảnh, kính mờ', () => { const fr = K.phy({ color: '#f1f3f1', roughness: 0.5, transparent: true, opacity: 0.8, depthWrite: false }); K.ext('y', [[5503, F + 1380], [6097, F + 1380], [6097, F + 2176], [5503, F + 2176]], 2925, 2975, m.lac, [[[5525, F + 1402], [6075, F + 1402], [6075, F + 2154], [5525, F + 2154]]], nc); b(5525, 6075, 2947, 2953, 1402, 1770, fr, nc); b(5525, 6075, 2940, 2960, 1770, 1784, m.lac, nc); for (let i = 0; i < 4; i++) K.bar([5800, 2940, F + 1790 + i * 90], [5800, 2962, F + 1874 + i * 90], 540, 6, fr);
      K.ext('x', [[3019, F + 1080], [3591, F + 1080], [3591, F + 2176], [3019, F + 2176]], 6325, 6375, m.lac, [[[3041, F + 1102], [3569, F + 1102], [3569, F + 2154], [3041, F + 2154]].reverse()], nc); for (let i = 0; i < 10; i++) K.bar([6362, 3305, F + 1112 + i * 103], [6338, 3305, F + 1204 + i * 103], 526, 6, fr); }));
    // ---- WC
    toilet(3, (u, v) => [5406 + v, 2480 - u]);
    K.item('Hộp máy nước nóng liền tường trên bồn cầu', () => { K.box(5406, 5718, 2070, 2785, F + 2060, top - 2, m.lac); L.panels('x', 5718, 1, [2070, 2427, 2785], F + 2064, top - 4, { t: 16 }); });
    K.on('den', () => { b(5420, 5432, 2076, 2780, 2052, 2060, M.led, nc); b(5420, 6580, 2790, 2800, HD - 3, HD, M.led, nc); }); K.glow('x', 5406, 1, 2074, 2784, 760, 2056, { k: 0.36, st, color: '#ffe2bb' }); K.rec('gs3', 'strip', { x: 5426, y: 2430, txt: 'dưới hộp máy nước nóng 0,7 m, IP65' }); K.rec('gs3', 'strip', { x: 6000, y: 2795, txt: 'mép hộp trên cửa sổ WC 1,16 m, 2 700 K, IP65' });
    handShower(3, 'x', 5406, 1, 1440); K.item('Bát sen vuông 250 trên tay ngang', () => { b(5406, 5800, 1690, 1710, 2150, 2166, m.metal); b(5660, 5910, 1575, 1825, 2134, 2146, m.metal); });
    K.item('Vách kính 520 × 2 000, rãnh thu nước', () => { b(5408, 5928, 2056, 2066, 16, 2016, M.glassC, nc); b(5408, 5928, 2054, 2068, 4, 18, m.metal, nc); b(5410, 5484, 1330, 2040, 3, 5.6, m.gap, nc); b(5418, 5476, 1338, 2032, 4, 6.4, M.floorWet, nc); });
    K.item('Đồ dùng trong WC', () => { L.vase(5560, 1280, F + 1040, { r: 26, h: 170, mat: m.dish }); L.vase(5650, 1280, F + 1040, { r: 26, h: 130 }); b(6560, 6591, 2240, 2256, 1640, 1656, m.metal); b(6560, 6591, 2680, 2696, 1640, 1656, m.metal); b(6548, 6562, 2240, 2696, 1640, 1656, m.metal); hang(6555, 2300, 2640, F + 1650, 620, 560, m.woolD); b(6000, 6012, 2820, 2887, 740, 752, m.metal); b(6000, 6150, 2820, 2832, 740, 752, m.metal); const p = K.cyl(6085, 2826, F + 696, F + 796, 50, m.linen, { seg: 24 }); p.rotation.z = PI / 2;
      K.box(5406, 5430, 2210, 2234, F + 580, F + 604, m.metal); b(5430, 5448, 2213, 2231, 570, 720, m.metal); K.tube([[5440, 2222, F + 570], [5450, 2236, F + 420], [5440, 2256, F + 350], [5410, 2262, F + 430]], 5, m.metal, { seg: 20 }); });
    // ---- GIẶT: khối đá liền từ tường sang tủ máy, chậu vuông khoét; gương; một kệ sồi
    { const x0 = 7420, x1 = 8012, y0 = 1224, y1 = 2612, a = [7530, 7890], q = [1640, 2140];
      K.contact(3, 7480, 8000, 1240, 2600, 0.4); K.item('Khối giặt đá vôi 1 388 × 592 × 120, tủ trắng', () => { const h0 = F + 780, h1 = F + 900; K.box(x0, a[0], y0, y1, h0, h1, m.stone); K.box(a[1], x1, y0, y1, h0, h1, m.stone); K.box(a[0], a[1], y0, q[0], h0, h1, m.stone); K.box(a[0], a[1], q[1], y1, h0, h1, m.stone); K.box(a[0] - 10, a[1] + 10, q[0] - 10, q[1] + 10, h0 - 130, h0 - 110, m.stoneD); for (const [p, r, s, t] of [[a[0] - 10, a[0], ...q], [a[1], a[1] + 10, ...q], [a[0] - 10, a[1] + 10, q[0] - 10, q[0]], [a[0] - 10, a[1] + 10, q[1], q[1] + 10]]) K.box(p, r, s, t, h0 - 112, h0, m.stoneD); K.cyl(7710, 1890, h0 - 110, h0 - 107, 32, m.metal, { cast: false });
        b(7510, x1, y0, y1, 3, 74, m.gap, nc); b(7494, 7520, y0, y1, 74, 768, m.gap); L.panels('x', 7494, -1, [y0, 1686, 2149, y1], F + 74, F + 766, { back: m.gap }); });
      K.item('Vòi vuông', () => { b(7930, 7954, 1878, 1902, 900, 1200, m.metal); b(7740, 7954, 1878, 1902, 1176, 1200, m.metal); b(7930, 7954, 1902, 1950, 950, 962, m.metal); });
      K.item('Kệ sồi 1 384 × 240 × 50, hộp vải', () => { L.blk(7772, 8012, y0 + 2, y1 - 4, F + 1900, F + 1950, M.oakH, 3); for (const y of [1260, 1580]) L.blk(7800, 8000, y, y + 290, F + 1950, F + 2150, m.wool, 8); fold(7800, 8000, 2290, 2570, F + 1950, 4, [m.linen, m.wool], 42); });
      K.on('den', () => b(7985, 7996, 1240, 2600, 1892, 1899, M.led, nc)); K.rec('gs3', 'strip', { x: 7990, y: 1920, txt: 'dưới kệ sồi 1,36 m, 3 000 K, IP65' }); K.glow('x', 8012, -1, 1230, 2608, 900, 1896, { k: 0.3, st, color: '#ffe2bb' });
      L.mirror('x', 8012, -1, 1640, 2140, F + 1130, F + 1830, { t: 20 }); K.item('Lọ nước giặt, khăn', () => { L.vase(7940, 2300, F + 900, { r: 38, h: 190, mat: m.dish }); L.vase(7940, 2400, F + 900, { r: 38, h: 150 }); fold(7500, 7760, 2300, 2560, F + 900, 3, [m.linen, m.wool, m.linen], 36); }); }
    // ---- tủ máy giặt + sấy sau cánh phẳng có khe thoáng
    K.item('Tủ ẩn máy giặt + sấy 690 × 600 kịch trần', () => { b(7420, 8012, 2614, 3303, 3, CH - 3, m.lac); L.panels('x', 7420, -1, [2614, 2958, 3303], F + 30, F + 1850, { t: 20 }); L.panels('x', 7420, -1, [2614, 2958, 3303], F + 1853, top - 5, { t: 20 }); b(7399, 7404, 2614, 3303, 3, 30, m.gap, nc); for (const [p, q] of [[2634, 2940], [2976, 3283]]) for (const h of [70, 90, 110, 1770, 1790, 1810]) b(7399.4, 7401, p, q, h, h + 8, m.soft, nc); });
    // ---- KHO: tường cánh ẩn, một khe sồi đứng ở giữa
    K.contact(3, 6420, 7620, 3640, 3900, 0.36);
    K.item('Kho cánh ẩn kịch trần, khe sồi đứng 300', () => { const y = 3640, a = 6872, c = 7172, z1 = top - 5; b(6408, a, y + 20, 3916, 3, CH - 5, m.lac); b(c, 7631, y + 20, 3916, 3, CH - 5, m.lac); L.panels('y', y + 20, -1, [6410, 6641, a], FF + 14, z1); L.panels('y', y + 20, -1, [c, 7401, 7629], FF + 14, z1); b(a, a + 14, y, 3916, 17, CH - 5, m.oak); b(c - 14, c, y, 3916, 17, CH - 5, m.oak); b(a + 14, c - 14, 3896, 3916, 17, CH - 5, m.oak); for (const h of [17, 620, 1220, 1820]) L.blk(a + 14, c - 14, y, 3896, F + h, F + h + 24, M.oakH, 1.5); b(a + 14, c - 14, y, 3896, CH - 24, CH - 5, M.oakH); b(6408, 7631, y + 1, y + 30, 3, 17, m.gap, nc);
      for (const [h, n, q] of [[41, 5, [m.linen, m.wool]], [1244, 3, [m.linen]]]) fold(a + 32, c - 32, y + 24, 3880, F + h, n, q, 52); L.blk(a + 40, c - 40, y + 30, 3870, F + 644, F + 860, m.wool, 8); L.vase(7022, 3770, F + 1844, { r: 56, h: 210, mat: m.dish }); });
    K.on('den', () => b(6888, 6894, 3884, 3892, 42, CH - 28, M.led, nc)); K.glow('y', 3896, -1, 6886, 7158, 42, CH - 24, { k: 0.3, st, color: '#ffe2bb' }); K.rec('gs3', 'strip', { x: 6890, y: 3888, txt: 'góc khe sồi kho, đứng 2,8 m, cảm biến' });
    K.item('Tủ thấp trắng mặt đá 285 × 640 × 900', () => { b(6408, 6680, 2999, 3636, 74, 860, m.lac); b(6408, 6650, 3003, 3636, 3, 74, m.gap, nc); L.panels('x', 6680, 1, [2999, 3636], F + 74, F + 858, { t: 14 }); L.blk(6408, 6700, 2999, 3640, F + 860, F + 900, m.stone, 2); L.vase(6550, 3130, F + 900, { r: 44, h: 170, mat: m.stoneD }); L.bough(6550, 3130, F + 1070, { h: 460, dx: 60, dy: 170, n: 4 }); });
    K.item('Giàn phơi nâng hạ trắng 1 300 × 460', () => { const h = 2620; for (const x of [6860, 6975, 7090, 7205, 7320]) b(x - 8, x + 8, 2140, 3440, h, h + 16, m.lac); for (const y of [2260, 3320]) { b(6850, 7330, y - 10, y + 10, h + 16, h + 34, m.lac); for (const x of [6880, 7300]) K.bar([x, y, F + h + 34], [x, y, F + CH], 3, 3, m.metal); } }); K.item('Phễu thu sàn', () => { b(7000, 7120, 3380, 3500, 3, 5.4, m.gap, nc); b(7008, 7112, 3388, 3492, 4, 6, M.floorWet, nc); });
    K.on('tran', () => K.item('Khe hút gió vuông', () => { for (const [x, y] of [[5760, 1560], [6980, 3400]]) { K.box(x - 105, x + 105, y - 105, y + 105, top - 2, top, m.gap, nc); K.box(x - 94, x + 94, y - 94, y + 94, top - 6, top - 1, M.p2, nc); } }));
    // ---- đèn
    L.dots('hl3', 'dl', [[6780, 640, top], [7700, 640, top]]); K.E.foot(3, 'y', 104, 1, 6800, F + 260); K.rec('hl3', 'strip', { x: 6800, y: 104, txt: 'đèn chân tường 1 W cảm biến, cao 260' }); cur = G[3]; LAYER = 'giat3';
    L.dots('gs3', 'ip', [[6200, 1700], [6200, 2480], [7080, 1620], [6790, 3070], [7330, 3440]].map(p => [...p, top])); K.on('den', () => b(5560, 6240, 3800, 3814, 2556, 2566, M.led, nc)); K.rec('gs3', 'strip', { x: 5900, y: 3807, txt: 'hắt vách giếng trời 0,68 m, 3 000 K, IP66' }); K.glow('y', 3816, -1, 5505, 6295, 300, 2556, { k: 0.34, st, color: '#ffe2bb' });
    lt(7150, 620, F + 2350, 1, 4); lt(6080, 1950, F + 2350, 1, 3.6); lt(7100, 1900, F + 2250, 0.95, 3.6); lt(6980, 2950, F + 2000, 0.75, 3.2);
    K.view(3, 'Khối giặt, kệ sồi', 6800, 2560, [7760, 1800, 1130]); K.view(3, 'Kho cánh ẩn, khe sồi', 7180, 1420, [6960, 3800, 1080]); K.view(3, 'WC tầng 3', 6480, 1500, [5560, 2250, 1080]);
    K.spec({ title: 'Hồ sơ · WC, giặt sấy, kho kệ tầng 3', style: 'Cả khu hậu cần biến thành tường trắng: máy, đồ, chổi nằm sau cánh ẩn; chỉ còn một khối đá, một kệ sồi và một khe sồi đứng.',
      palette: [['Trắng khoáng', '#f2f1ed', 'Hành lang'], ['Trắng chống ẩm', '#efede7', 'Tường khô'], ['Trắng sơn đồ', '#f3f2ee', 'Cánh ẩn'], ['Đá vôi nhạt', '#cfc8bb', 'Khối giặt, tường ướt'], ['Đá vôi nhám', '#c9c2b5', 'Sàn'], ['Sồi rift tự nhiên', '#9c8265', 'Kệ, khe kho, gờ hành lang'], ['Niken xước', '#b4b1aa', 'Vòi, sen']],
      rows: [
        ['Sàn', 'Đá hoặc sứ vân đá vôi 600 × 600 nhám R10, chỗ tắm R11. WC dốc 1,5 % về rãnh 710 × 74 sát tường két; ngạch đá cửa 24. Giặt dốc về phễu 120.'],
        ['Tường', 'Tường ướt ốp tấm 700 × 1 435, tường khô vi xi măng trắng phủ PU mờ. Chống thấm toàn bộ sàn WC, vén tường 2 000 chỗ tắm, 300 chỗ khác.'],
        ['Trần', 'Chống ẩm +2 870. Hộp 110 trên cửa sổ WC che đầu lanh tô và ống gió. 2 khe hút vuông thải ra ngoài mái, không thải vào giếng.'],
        ['Bồn cầu', 'Một khối <b>đặt sàn</b> 380 × 690 × 690, két tựa tường x 5 398, tâm y 2 480; trước bồn còn ≈ 500. Thoát sàn đúng tâm trước khi đổ sàn.'],
        ['Chỗ tắm', 'Bát sen vuông 250 cao 2 134, sen tay thanh trượt. Kính 520 × 2 000 không khung, lối qua ≈ 660. Hốc đá 350 × 300 trong hộp kỹ thuật.'],
        ['Khối giặt', '1 388 × 592, mặt +900 dày 120, đá nung kết, chậu vuông 360 × 500 × 230. Ba cánh trắng nhấn mở. Lối đi ≈ 700. Gương 500 × 700.'],
        ['Kệ sồi', '1 384 × 240 × 50 đáy +1 900, ke âm, LED dưới kệ.'],
        ['Máy giặt + sấy', '2 máy 600 × 600 × 850 xếp chồng, bộ gá đúng hãng, sau hai cánh phẳng 344. <b>Mở cánh khi chạy</b> hoặc giữ khe thoáng trên dưới ≥ 200 cm²; nên dùng máy sấy bơm nhiệt. Ổ cắm trong khoang.'],
        ['Kho', 'Cánh phẳng kịch trần 1 220 × 270, 4 cánh, giữa là khe sồi hở 300 có 4 đợt. Khoang trái để chổi, cầu là. Tủ thấp 285 × 640 × 900 dưới cửa sổ. Nắp thăm gen sau cánh phải.'],
        ['Phơi trong nhà', 'Giàn nâng hạ trắng 1 300 × 460, cao 2 620 khi rút.'],
        ['Giếng trời, NL3', 'Giếng 800 × 800 thông tầng, sơn khoáng trắng trên lớp chống thấm, không lối vào. Bình ngang trong hộp 715 × 312 trên bồn cầu, đáy +2 060, cánh tháo được.'],
        ['Đèn, chi phí', '5 đèn âm vuông 7 W 3 000 K, 5 đường LED; trong WC tối thiểu IP65 gần chỗ tắm. Mức chi phí (ước tính): trung bình – cao, phần lớn ở cánh ẩn và đá.']],
      note: '<b>An toàn:</b> RCBO 30 mA riêng cho WC, NL3 và máy giặt sấy; nối đẳng thế; ổ gần chậu có nắp che. Kính các cửa sổ ra giếng dùng loại mờ vì giếng thông xuống phòng tắm tầng 2. Dán nhãn nhỏ mặt trong cánh để người giúp việc biết mở đâu.' });
  },
  // ================================================================ 11 · PHÒNG NGỦ 3 (khách, ông bà): tường vải lanh êm, đối diện là một mặt gỗ sồi liền từ sàn tới trần
  '11': () => {
    // tấm lanh x 11 074 → 13 220 cao kịch trần, năm tấm 429; tủ lùa hai mặt sồi x 13 220 → 13 818, y 1 925 → 3 916; bàn đá dưới cửa sổ; một ghế, một gương
    cur = G[3]; LAYER = 'tang3'; const st = 3, L = STY.lib, m = L.m, M = K.M, F = K.F(3), FF = F + 3, CL = K.CL(3), H = CL - F, YB = 3816, nc = NC, X0 = 11074, XE = 13220, pad = K.fabric('#dcd7cc', 16);
    K.wipe(3, 11000, 13830, 100, 3920, ['tang3']); K.wipe(3, 11060, 11980, 225, 275, ['cua']); K.relight('pn3', 3, 11070, 13818, 100, 3920);
    L.mvEl('pn3', 3, [12600, 12800, 3890, 3920], 400, 1300, 'sw2', 2, o => o.t === 'sw2' && o.f === 'y', ['y', YB - 40, -1, 12640, 720, 'sw2', 2]); L.mvEl('pn3', 3, [12800, 13150, 3890, 3920], 400, 1300, 'so', 2, null, ['y', YB - 40, -1, 13080, 720, 'so', 2, 146]);
    // ---- nền
    K.floor(3, 11030, 13818, 100, 3920, M.floorOak); K.on('san', () => K.box(11022, 11030, 226, 1125, F, F + 4, m.metal, nc)); K.ceil(3, 11070, 13818, 100, 3920, 2);
    K.skin(3, 'y', 100, 1, 11270, 13720, 0, H, M.p1); K.skin(3, 'y', 200, 1, 11070, 11274, 0, H, M.p1); K.skin(3, 'y', 200, 1, 13716, 13818, 0, H, M.p1);
    L.skins(() => { const s = (...a) => K.skin(3, ...a); s('x', 11070, 1, 200, 3916, 0, H, M.p1, [[226, 1125, 0, 2180]]); s('x', 11270, 1, 100, 200, 0, H, M.p1); s('x', 13720, -1, 100, 200, 0, H, M.p1); s('x', 13818, -1, 200, 1925, 0, H, M.p1, [[600, 1800, 870, 2180]]); });
    L.gap([['y', 104, 1, 11274, 13716], ['y', 204, 1, 11074, 11274], ['x', 11274, 1, 104, 204], ['x', 13814, -1, 204, 1925], ['x', X0, 1, 1125, YB - 40]], 3);
    // ---- cửa
    L.jamb('x', 11026, 11074, 226, 1125, 3, 2180, { faces: [0, 1] }); L.leaf(11096, 252, 0, 3, 868, 2160); cur = G[3]; LAYER = 'tang3';
    // ---- TƯỜNG LANH: năm tấm bọc đệm cao suốt, khe 6; một khe sáng ngang ngắn trên táp
    K.item('Tường bọc lanh 5 tấm 2 146 × 2 840', () => { K.box(X0, XE, YB, 3916, FF, CL - 2, m.soft, nc); const w = (XE - X0) / 5; for (let i = 0; i < 5; i++) L.blk(X0 + i * w + 3, X0 + (i + 1) * w - 3, YB - 40, YB + 6, FF + 14, CL - 16, pad, 12, nc); });
    { const x0 = X0 + 4 * (XE - X0) / 5; L.slot('y', YB - 40, -1, 12362 + 8, XE - 8, F + 1294, F + 1306, { k: 0.3, sp: 460, st: 3, code: 'pn3', txt: 'khe đọc sách ngang 0,84 m bên táp, 2 700 K, dimmer' }); }
    // ---- giường 1 400: khung bọc len, mặt cao dễ đứng lên
    K.contact(3, 11140, 12510, 1770, 3760, 0.52); K.item('Khung giường bọc len 1 440 × 2 050', () => { K.box(11200, 12430, 1860, 3700, FF, FF + 90, m.gap, nc); L.blk(11096, 12536, 1722, 3772, FF + 90, FF + 290, m.wool, 14); });
    L.bedding(3, 11116, 12516, 1744, 3768, 500, { base: 290, throwM: m.wool, p2: m.wool2 }); K.item('Gối ôm dài', () => { const o = K.cyl(0, 0, -380, 380, 92, m.wool2, { seg: 26 }); o.rotation.z = PI / 2; o.position.copy(V3([11816, 3250, F + 620])); });
    // ---- táp sồi nguyên khối, đèn khối, nước
    K.contact(3, 12630, 13070, 3380, 3760, 0.4); K.item('Táp khối sồi 460 × 400 × 500', () => { L.plinth(12620, 13080, 3374, 3774, FF, 500, m.oak, { g: 20, i: 30 }); K.box(12620, 13080, 3373, 3374.5, F + 330, F + 333, m.gap, nc); }); L.opal(12940, 3640, FF + 500, { w: 130, h: 210, code: 'pn3' }); K.item('Kính nước, sách', () => { L.book(12660, 12830, 3430, 3560, FF + 500, 22); L.vase(12740, 3680, FF + 500, { r: 30, h: 90 }); }); L.halo('y', YB - 40, -1, 12700, 13180, FF + 500, F + 1200, { k: 0.16 });
    // ---- TỦ: hai mặt gỗ liền kịch trần
    K.contact(3, 13250, 13800, 1935, 3900, 0.42);
    K.item('Tủ áo lùa hai mặt sồi 1 995 × 598 kịch trần', () => { const T = CL - 3; K.box(13290, 13816, 1945, 3818, FF, T, m.soft); K.box(13290, 13716, 3818, 3916, FF, T, m.soft); L.blk(13220, 13818, 1925, 1945, FF, T, m.oak, 1.5); K.box(13232, 13290, 1945, 3916, FF, F + 16, m.gap, nc); K.box(13226, 13290, 1945, 3916, T - 14, T, m.gap, nc); L.blk(13230, 13252, 1947, 2946, F + 18, T - 16, m.oak, 1.5); L.blk(13260, 13282, 2902, 3916, F + 18, T - 16, m.oak, 1.5); K.box(13229.4, 13230.6, 2906, 2932, F + 18, T - 16, m.gap, nc); });
    // ---- bàn đá mỏng trên hai tấm đứng, ghế
    K.contact(3, 13400, 13800, 210, 1880, 0.32);
    K.item('Bàn đá vôi 1 720 × 480 × 750', () => { const z = F + 750; L.blk(13332, 13812, 206, 1921, z - 40, z, m.stone, 3); for (const y of [300, 1780]) L.blk(13412, 13812, y, y + 40, FF, z - 40, m.stone, 2.5); L.blk(13420, 13800, 340, 900, z - 130, z - 42, M.oakH, 2); });
    chair(13060, 1140, 90, 3, { mat: m.wool, sh: 460, hb: 820 });
    K.item('Ấm trà, hai chén, một cành', () => { const z = F + 750; L.blk(13470, 13690, 1120, 1440, z, z + 14, m.oak, 2); L.vase(13580, 1200, z + 14, { r: 48, h: 92, kind: 'jar', mat: m.dish }); for (const y of [1320, 1390]) L.vase(13580, y, z + 14, { r: 27, h: 50 }); L.vase(13640, 460, z, { r: 52, h: 220, mat: m.stoneD }); L.bough(13640, 460, z + 220, { h: 520, dx: -120, dy: 130, n: 4 }); });
    // ---- cửa sổ
    K.item('Bậu đá, khe bóng quanh cửa sổ', () => { L.blk(13808, 13858, 600, 1800, F + 846, F + 872, m.stone, 2); for (const [a, b] of [[594, 600], [1800, 1806]]) L.on('x', 13814, -1, a, b, 0, 1.2, F + 872, F + 2186, m.soft, 0, nc); }); K.item('Rèm voan và màn cuốn trong hộp phẳng', () => { K.box(13722, 13812, 206, 1921, F + 2330, F + 2430, m.lac, nc); K.box(13790, 13793, 590, 1810, F + 2060, F + 2335, m.drape); K.box(13784, 13799, 590, 1810, F + 2046, F + 2060, m.lac); for (const [a, b] of [[330, 640], [1770, 1912]]) L.curtain('y', 13762, a, b, F + 760, F + 2332, { amp: 18, wl: 62 }); });
    // ---- tường A: gương cao bằng cửa, ghế băng thấp; máy lạnh trong hộp liền
    L.mirror('y', 104, 1, 12700, 13200, F + 14, F + 2180, { t: 16 }); acBox(3, 11274, 13716, 104, 240, 2440, 12260, 13140);
    K.contact(3, 11700, 12480, 130, 460, 0.4); K.item('Băng thấp sồi 800 × 360 × 430 để hành lý', () => { L.plinth(11690, 12490, 110, 470, FF, 390, M.oakH, { g: 24, i: 36, wall: 'y0' }); L.soft(11696, 12484, 116, 464, FF + 390, FF + 432, m.linen, { r: 17, crown: 4, nx: 10, ny: 5 }); });
    L.rug(3, 11700, 13080, 900, 2480, '#d5d0c5');
    // ---- đèn
    L.dots('pn3', 'dl', [[11800, 950, CL - 2], [12860, 2400, CL - 2], [13420, 1050, CL - 2, 'trên bàn đá']]); K.E.foot(3, 'x', 11074, 1, 1450, F + 250); K.rec('pn3', 'strip', { x: 11074, y: 1450, txt: 'đèn ngủ cảm biến 1 W' }); cur = G[3]; LAYER = 'tang3'; K.glow('x', 11074, 1, 1190, 1710, 20, 420, { type: 'pool', k: 0.24, st, color: '#ffe2bb' });
    lt(12250, 1500, CL - 380, 1.6, 5.4); lt(12800, 3150, F + 1050, 0.45, 3); lt(11900, 2700, F + 1950, 0.6, 3.6); lt(13350, 1500, F + 1300, 0.4, 2.4);
    K.view(3, 'Tường lanh, giường', 12650, 720, [12060, 3700, 1080]); K.view(3, 'Mặt gỗ, bàn đá', 11400, 1750, [13700, 1950, 1050]); K.view(3, 'Gương, băng hành lý', 12850, 2900, [12250, 100, 1000]);
    K.spec({ title: 'Hồ sơ · Phòng ngủ 3', style: 'Phòng yên nhất nhà: một bức tường bọc lanh êm tay sau giường, đối diện là một mặt gỗ sồi liền từ sàn tới trần.',
      palette: [['Trắng khoáng', '#f2f1ed', 'Ba mặt tường'], ['Lanh sẫm', '#dcd7cc', 'Tường bọc'], ['Len xám cát', '#c8c2b6', 'Khung giường, ghế, chăn vắt'], ['Sồi rift tự nhiên', '#9c8265', 'Tủ áo, táp, băng; sàn #ad957a'], ['Đá vôi nhạt', '#cfc8bb', 'Bàn, bậu cửa sổ'], ['Lanh', '#e9e6de', 'Ga']],
      rows: [
        ['Tường bọc lanh', '5 tấm 423 × 2 840 dày 40, mút 20 trên ván, vải lanh pha chống bám, cài tháo được từng tấm để giặt; khe 6. Phía trong có gỗ gia cường.'],
        ['Khe đọc sách', '12 × 842 nằm ngang ở +1 300 bên phải giường, cạnh táp, dimmer; không chiếu vào mặt người nằm.'],
        ['Giường', 'Nệm 1 400 × 2 000, mặt ≈ <b>+530</b> cho người lớn tuổi dễ đứng lên. Khung bọc len cạnh mềm, không góc cứng ngang ống chân.'],
        ['Táp', 'Khối sồi 460 × 400 × 500, một ngăn kéo; đèn khối opal 5 W. Công tắc, ổ đôi +720 với tay từ giường.'],
        ['Tủ áo', '1 995 × 598 kịch trần, hai cánh lùa veneer sồi vân đứng ghép liền cây, khe nắm suốt chiều cao.'],
        ['Bàn, ghế', 'Bàn đá nung kết 1 715 × 480 × 750 trên hai tấm đứng, ngăn kéo sồi 560; ghế tấm lưng phẳng ngồi 460 chân sồi.'],
        ['Tường A', 'Gương 500 × 2 166 cao bằng cửa; băng sồi 800 × 360 × 435 để hành lý hoặc ngồi mang tất.'],
        ['Máy lạnh', 'Trong hộp liền sâu 240, nan tháo được, thổi dọc lối đi, không thổi thẳng đầu giường; khe thoáng ≥ 70 %.'],
        ['Sàn, trần', 'Sồi bản 273 dầu xà phòng, không gờ bậc. Trần phẳng +2 870. Thảm len 1 380 × 1 580 có đế chống trượt.'],
        ['Cửa, rèm', 'Cánh phẳng 868 khuôn ẩn. Màn cuốn cản sáng và voan lanh hai bên trong hộp phẳng 100.'],
        ['Đèn', '3 downlight vuông 7 W 3 000 K; khe đọc sách, đèn khối 2 700 K; đèn ngủ cảm biến 1 W ở lối ra cửa. CRI ≥ 90, IP20.'],
        ['Bảo trì, chi phí', 'Hút bụi tường lanh 2 tuần/lần, dầu gỗ mỗi năm. Mức chi phí ước tính: trung bình – cao, phần lớn ở mặt tủ và tường bọc.']],
      note: 'Bậu cửa sổ thấp hơn 900 và có bàn bên dưới: dùng kính dán an toàn, chốt giới hạn mở 100 mm. Phòng ẩm nên chọn mút chống mốc sau vải và chừa khe thở 5 sau tấm.', replaces: [] });
  },
}; })()
