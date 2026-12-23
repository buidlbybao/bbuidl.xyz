(() => {
/* KIỂU 20 · BOHO TỰ DO, phần b: 06 khối WC + hành lang T2 · 07 phòng ngủ 2 · 09 phòng làm việc T3 · 10 WC, giặt, kho T3 · 11 phòng ngủ 3. Dùng STY.lib (chú thích đầu s20.js). */
const L = STY.lib, C = L.C, nc = { cast: false }, once = (k, f) => L.once('b.' + k, f), R = K.R, PI = Math.PI;
const drop = f => { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) if (f(LREC[i])) { LREC.splice(i, 1); n++; } return n; };
return {
// ============================================================ 06 · KHỐI WC + HÀNH LANG TẦNG 2 · "tấm thảm" lát bằng gạch trên tường sen
'06': () => {
  cur = G[2]; LAYER = 'tang2';
  const st = 2, F = K.F(2), CH = K.CL(2) - F, M = K.M, LC = CH - 120, sub = (r, t, n = 1) => { RC[r][t] -= n; };
  K.wipe(2, 5500, 6500, 1230, 2695, ['tang2', 'cua'], -200, 1300); K.wipe(2, 6600, 8020, 1230, 2695, ['tang2']);
  K.wipe(2, 5500, 8020, 2790, 3920, ['tang2']); K.wipe(2, 6600, 7400, 2690, 2790, ['cua']); K.wipe(2, 5590, 6210, 2700, 2790, ['cua']);
  K.relight('wc2', 2, 5500, 8020, 1230, 3920); K.wipe(2, 6350, 7950, 90, 1130, ['den']);
  { const n = drop(o => o.r === 'hl2' && !['sw', 'sw2'].includes(o.t) && o.x < 7950); if (n) sub('hl2', 'den', n + 1); }
  if (K.wipe(2, 7250, 7350, 95, 125, ['dien'], 300, 400)) sub('hl2', 'so');
  if (K.wipe(2, 8000, 8025, 3000, 3100, ['dien'], 1900, 2100)) sub('wc2', 'hv');
  if (K.wipe(2, 7550, 7650, 2675, 2700, ['dien'], 1200, 1400)) { sub('wc2', 'sw', 2); const i = LREC.findIndex(o => o.r === 'wc2' && o.t === 'sw' && o.c === 2695); if (i >= 0) LREC.splice(i, 1); }

  // ---- vật liệu
  const GR = '#cdb99c', IV = '#f1e7d6', WY = L.zel('iv', 100, IV, GR, 1230, F), WX = L.zel('iv', 100, IV, GR, 5500, F), CLAY = K.mineral('#dba98f'), PLT = L.zel('pl', 50, C.plum, '#a98f86', 0, 0);
  // hàng gạch viền: thoi đất nung – mù tạt 100 × 100
  const EDG = (a0) => L.once('edg' + a0, () => L.org(L.tileMap('edg' + a0, 4, 1, 100, GR, (g, x, y, w, h, i) => { g.fillStyle = C.terra; g.fillRect(x, y, w, h); g.fillStyle = i % 2 ? '#e9d9bd' : C.must; g.beginPath(); g.moveTo(x + w / 2, y + 6); g.lineTo(x + w - 6, y + h / 2); g.lineTo(x + w / 2, y + h - 6); g.lineTo(x + 6, y + h / 2); g.fill(); for (let k = 0; k < 4; k++) L.petal(g, x + w / 2, y + h / 2, k * PI / 2, w * 0.04, w * 0.24, w * 0.055, i % 2 ? C.terra : C.plum); }, { rough: 0.3 }), 400, 100, a0, F + 1200));
  // tấm thảm gạch: ô 110, 12 × 26
  const MUR = L.once('rugtile', () => L.org(L.tileMap('rugtile', 12, 26, 110, GR, (g, x, y, w, h, i, j) => { const tri = (c, k) => { const V = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; g.fillStyle = c; g.beginPath(); for (let t = 0; t < 3; t++) g.lineTo(...V[(k + t) % 4]); g.fill(); }, bg = c => { g.fillStyle = '#' + new THREE.Color(c).offsetHSL(0, R(-0.03, 0.03), R(-0.03, 0.03)).getHexString(); g.fillRect(x, y, w, h); };
    const a0 = 1, a1 = 10, b0 = 4, b1 = 22; if (i < a0 || i > a1 || j < b0 || j > b1) { if (j === b1 + 1 && i >= a0 && i <= a1) { bg(IV); g.fillStyle = C.must; for (let k = 0; k < 5; k++) g.fillRect(x + 8 + k * 18, y, 7, h * 0.72); return; } bg(IV); return; }
    const e = Math.min(i - a0, a1 - i, j - b0, b1 - j); if (e === 0) { bg(C.terra); L.drop(g, x + w / 2, y + h / 2, w * 0.3, (j === b0 || j === b1) ? 0 : PI / 2, '#f1e2c6'); L.drop(g, x + w / 2, y + h / 2, w * 0.15, (j === b0 || j === b1) ? 0 : PI / 2, C.terra); return; } if (e === 1) { bg(C.plum); (i + j) % 2 ? L.flower(g, x + w / 2, y + h / 2, w * 0.36, ['#f1e2c6', C.must, C.terra], 8) : L.dot(g, x + w / 2, y + h / 2, w * 0.14, C.must); return; }
    // lòng thảm: thoi bậc bằng viên nửa tam giác
    const u = i - 5.5, v = ((j - 7) % 6 + 6) % 6 - 2.5, d = Math.abs(u) + Math.abs(v); const cs = [C.must, '#f1e2c6', C.terra, C.plum, C.rose]; const c0 = cs[Math.min(4, Math.floor(d))], c1 = cs[Math.min(4, Math.floor(d) + 1)]; bg(c1); tri(c0, u < 0 ? (v < 0 ? 1 : 0) : (v < 0 ? 2 : 3)); }, { px: 80, rough: 0.3 }), 1320, 2860, 6300, F));

  // ---- sàn
  K.on('san', () => K.item('Sàn khối WC', () => { K.box(6350, 8120, 100, 1130, F, F + 3, M.floorT1, nc); K.box(6262, 6350, 220, 1040, F, F + 3, M.floorT1, nc); K.box(6600, 8020, 1130, 2695, F, F + 3, M.floorWet, nc); K.box(5500, 6600, 1230, 2695, F, F + 3, M.floorWet, nc); K.box(6600, 7400, 1125, 1135, F, F + 5, L.woodD, nc);
    K.ext('x', [[2795, F], [2795, F + 19], [3825, F + 3], [3920, F + 3], [3920, F]], 6350, 8020, M.floorWet, [], nc); K.box(6649, 7349, 2695, 2797, F, F + 21, MAT.stone, nc); }));

  // ---- tường
  const DH = 1200, TH = 1300, s = (...a) => K.skin(2, ...a), dado = (f, c, d, a0, a1, m, holes = [], up = M.p1) => { s(f, c, d, a0, a1, 0, DH, m, holes, 8); s(f, c, d, a0, a1, DH, TH, EDG(f === 'x' ? 1230 : 5500), holes, 9); s(f, c, d, a0, a1, TH, CH, up, holes); };
  const SP = L.stamp(C.plum, C.wall, 175);
  L.walls(() => { s('y', 100, 1, 6350, 7820, 1000, CH, M.p1); s('y', 200, 1, 7820, 8120, 1000, CH, M.p1); s('y', 100, 1, 6350, 7820, 0, 1000, SP); s('y', 200, 1, 7820, 8120, 0, 1000, SP); }, true);
  L.walls(() => {
    s('x', 7820, -1, 100, 200, 0, CH, M.p1); s('x', 6350, 1, 100, 1130, 0, CH, M.p1, [[220, 1040, 0, 2180]]); s('y', 1130, -1, 6350, 6600, 0, CH, M.p1); s('y', 1130, -1, 7400, 8120, 0, CH, M.p1);
    K.box(8020, 8120, 1230, 1270, F - 20, F + CH, M.p1, nc); s('x', 8120, 1, 1126, 1270, 0, CH, M.p1); K.box(6600, 7400, 1130, 1230, F + 2420, F + CH, M.p1, nc);
    dado('x', 6600, 1, 1230, 2695, WY, [[1894, 2596, 0, 2180]], CLAY); dado('y', 2695, -1, 6600, 7420, WX, [[6649, 7349, 0, 2180]], CLAY); dado('y', 1230, 1, 7400, 8020, WX, [], CLAY); dado('x', 8020, -1, 1230, 2620, WY, [], CLAY);
    dado('x', 5500, 1, 1230, 2695, WY, [], CLAY); dado('y', 1230, 1, 5500, 6500, WX, [], CLAY); dado('x', 6500, -1, 1230, 2695, WY, [[1894, 2596, 0, 2180]], CLAY); dado('y', 2695, -1, 5500, 6500, WX, [[5600, 6200, 1380, 2180]], CLAY);
    s('y', 3920, -1, 6300, 7620, 0, CH, MUR, [], 8); s('x', 8020, -1, 2795, 3375, 0, 2250, WY, [], 8); s('y', 2795, 1, 6300, 8020, 0, 2250, WX, [[6649, 7349, 0, 2180]], 8); s('y', 2795, 1, 6300, 8020, 2250, CH, M.p1);
    s('y', 2795, 1, 5500, 6300, 0, CH, CLAY, [[5600, 6200, 1380, 2180]]); s('x', 5500, 1, 2795, 3820, 0, CH, CLAY); s('y', 3920, -1, 5600, 6300, 0, CH, CLAY); s('y', 3820, -1, 5500, 5600, 0, CH, CLAY); s('x', 5600, 1, 3820, 3920, 0, CH, CLAY);
    K.box(7620, 8020, 3375, 3920, F, F + CH, M.p1, nc); K.box(7612, 7620, 3367, 3920, F, F + CH, WY, nc); K.box(7612, 8020, 3367, 3375, F, F + CH, WX, nc); K.box(7620, 8020, 2799, 3367, F + 2250, F + CH, M.p1, nc);
    K.ext('y', [[7420, F], [8020, F], [8020, F + CH], [7420, F + CH]], 2620, 2695, CLAY, [[[7570, F + 760], [7870, F + 760], [7870, F + 2180], [7570, F + 2180]]], nc); K.box(7570, 7870, 2686, 2694, F + 760, F + 2180, PLT, nc);
    s('y', 2620, -1, 7420, 8020, 0, DH, WX, [[7570, 7870, 760, 2180]], 6); s('y', 2620, -1, 7420, 8020, DH, TH, EDG(5500), [[7570, 7870, 760, 2180]], 7);
    K.box(6649, 6653, 2691, 2799, F + 21, F + 2180, MAT.stone, nc); K.box(7345, 7349, 2691, 2799, F + 21, F + 2180, MAT.stone, nc); K.box(6649, 7349, 2691, 2799, F + 2176, F + 2180, MAT.stone, nc);
  });
  K.item('Nẹp gỗ trên dải in hoa', () => { L.rd(6416, 7820, 100, 122, F + 1000, F + 1036, 5, L.woodH); L.rd(7798, 8120, 200, 222, F + 1000, F + 1036, 5, L.woodH); });
  L.skirting(2, [['y', 104, 1, 6416, 7816], ['x', 7816, -1, 104, 218], ['y', 204, 1, 7802, 8120], ['y', 1126, -1, 6370, 6590], ['y', 1126, -1, 7410, 8134], ['x', 8124, 1, 1112, 1270]]);
  K.ceil(2, 6600, 8020, 1230, 2695, 120); K.ceil(2, 6340, 8020, 2795, 3920, 120);

  // ---- cửa, kính
  K.on('cua', () => L.group('Khung ô lavabo, cửa WC sơn mận, kính khung đồng', () => {
    K.item('Khung', () => { for (const x of [6600, 7382]) K.box(x, x + 18, 1112, 1244, F + 3, F + 2420, L.wood); K.box(6600, 7400, 1112, 1244, F + 2400, F + 2420, L.woodH); for (const [a, b] of [[6552, 6612], [7388, 7448]]) K.box(a, b, 1110, 1126, F + 3, F + 2412, L.wood); K.box(6540, 7460, 1104, 1126, F + 2412, F + 2500, L.woodDH); const w = L.W('y', 1104, -1); for (let i = 0; i < 9; i++) { const a = 6540 + 920 * (i + 0.5) / 9; w.disc(a, F + 2456, 30, 0, 5, L.wood, 16); w.disc(a, F + 2456, 11, 4, 9, L.paintF(i % 2 ? C.plum : C.terra), 10); }
      for (const [a, b] of [[166, 220], [1040, 1094]]) K.box(6354, 6368, a, b, F + 3, F + 2180, L.wood); K.box(6354, 6374, 156, 1104, F + 2180, F + 2262, L.woodDH); });
    L.frameX(2, 6500, 6600, 1894, 2596, 2180); L.leaf(6525, 2574, 2, 90, 658, 2140, { hex: '#7a4559', name: 'Cửa WC 700 sơn mận' });
    K.item('Ô kính thoáng 600 × 800', () => { const a = F + 1380, b = F + 2180, w = L.wood; for (const x of [5600, 6165, 5882]) K.box(x, x + (x === 5882 ? 24 : 35), 2718, 2772, a, b, w); for (const z of [a, b - 35]) K.box(5600, 6200, 2718, 2772, z, z + 35, w); K.box(5635, 6165, 2742, 2748, a + 35, b - 35, M.glassC, nc); L.rd(5590, 6210, 2676, 2718, a - 18, a + 2, 6, MAT.stone); });
    K.item('Cửa kính tắm khung đồng', () => { const w = L.brass, a = F + 28, b = F + 2140; K.box(6662, 7336, 2742, 2748, a, b, M.glassC, nc); for (const x of [6656, 7324]) K.box(x, x + 16, 2734, 2756, a, b, w); for (const z of [a, b - 16]) K.box(6672, 7324, 2734, 2756, z, z + 16, w); for (const y of [2700, 2790]) { L.leg([6700, 2745, F + 1090], [6700, y, F + 1090], 7, 7, w); L.leg([6700, y, F + 940], [6700, y, F + 1120], 11, 11, L.woodD); } });
    K.item('Vách kính lửng 520 × 2 000 khung đồng', () => { const w = L.brass, a = F + 80, b = F + 2100; K.box(6328, 6334, 3392, 3912, a, b, M.glassC, nc); for (const y of [3388, 3896]) K.box(6322, 6340, y, y + 16, a, b, w); for (const z of [a, b - 16]) K.box(6322, 6340, 3404, 3896, z, z + 16, w); });
  }));

  // ---- lavabo: tủ kéo cũ, chậu gốm vẽ tay, gương tròn khảm chấm
  const VY = 2000, CT = 780, cl = L.cloth;
  L.cabinet(2, 'x', 8012, -1, 1240, 2618, 580, 170, CT, [['drawer3', 1.1], ['cloth', 1], ['open', 0.9]], { top: MAT.stone, cloth: cl('block', [C.terra, C.plum], C.cot, 240), seed: 1, name: 'Tủ kéo cũ làm tủ lavabo 1 372 × 588 × 780' });
  L.basket(7710, 2370, 2, { r: 140, h: 190, z0: F + 196, hex: C.plum });
  L.group('Chậu gốm, vòi đồng, đồ rửa mặt', () => {
    K.item('Khăn gấp trong ngăn hở', () => { L.folds(7540, 7840, 2230, 2530, F + 488, [[54, L.linen(C.rose, 18)], [54, L.linen(C.cot)], [50, L.linen(C.must, 18)]]); });
    K.item('Chậu gốm vẽ tay Ø430', () => { const m = once('basin', () => { const [c, g] = L.ctx(1024, 128, '#c06f4a'); for (let i = 0; i < 16; i++) { L.drop(g, 32 + i * 64, 70, 26, 0, '#f3e6cf'); L.drop(g, 32 + i * 64, 74, 13, 0, C.plum); L.dot(g, 64 + i * 64 - 0, 60, 6, C.must); } g.fillStyle = '#f3e6cf'; g.fillRect(0, 14, 1024, 7); g.fillRect(0, 114, 1024, 6); return K.phy({ map: L.pic(c), roughness: 0.3, clearcoat: 0.5 }); }); K.lathe(7730, VY, F + CT, [[150, 0], [186, 14], [208, 60], [215, 122]], m, 40); K.lathe(7730, VY, F + CT, [[215, 122], [209, 127], [202, 120], [198, 62], [180, 26], [24, 16], [0, 16]], L.cer, 36); K.lathe(7730, VY, F + CT, [[0, 0], [150, 0]], L.cer, 20); K.cyl(7730, VY, F + CT + 16, F + CT + 20, 24, L.brass); });
    K.item('Vòi gắn tường đồng cổ', () => { const w = L.W('x', 8012, -1), P = (a, p, z) => w.pt(VY + a, p, F + z); for (const a of [-95, 0, 95]) w.disc(VY + a, F + 1050, 30, 0, 9, L.brass, 18); K.tube([P(0, 0, 1050), P(0, 90, 1062), P(0, 185, 1058), P(0, 206, 1015)], 12, L.brass, { seg: 18 }); for (const a of [-95, 95]) { L.leg(P(a, 0, 1050), P(a, 46, 1050), 14, 14, L.brass); for (const t of [0.4, 1.97]) L.leg(P(a - Math.cos(t) * 34, 46, 1050 - Math.sin(t) * 34), P(a + Math.cos(t) * 34, 46, 1050 + Math.sin(t) * 34), 7, 7, L.brass, 8); L.ball(...P(a, 50, 1050), 13, L.cer); } });
    K.item('Lọ, khay, khăn', () => { const c = F + CT; L.rd(7800, 7950, 2330, 2480, c, c + 12, 5, L.woodDH); for (const [y, m] of [[2370, L.glaze(C.must)], [2440, L.glaze(C.plum)]]) { K.cyl(7880, y, c + 12, c + 132, 29, m, { seg: 18 }); K.cyl(7880, y, c + 132, c + 162, 9, L.brass, { seg: 10 }); L.leg([7880, y, c + 160], [7838, y, c + 156], 6, 5, L.brass); } L.vase(7860, 1400, c, 'round', 1.1, L.clay); L.folds(7540, 7760, 1320, 1510, c, [[36, L.linen(C.cot)], [34, L.linen(C.terra)], [34, L.linen(C.cot)]]); });
    K.item('Hốc kệ 300, viền gỗ', () => { for (const h of [760, 1120, 1480, 1830]) K.box(7574, 7866, 2606, 2685, F + h, F + h + 18, L.woodH); for (const x of [7552, 7866]) K.box(x, x + 22, 2604, 2686, F + 742, F + 2198, L.wood); K.box(7552, 7888, 2604, 2686, F + 2176, F + 2198, L.woodH); for (const [x, h, r, H, m] of [[7640, 1138, 27, 130, L.glaze(C.terra)], [7712, 1138, 27, 100, L.chalk], [7800, 1138, 24, 150, L.glaze(C.must)], [7660, 1498, 30, 90, L.chalk], [7790, 1498, 27, 140, L.glaze(C.rose)], [7640, 778, 32, 160, L.clay], [7740, 778, 32, 120, L.glaze(C.cot)]]) K.cyl(x, 2652, F + h, F + h + H, r, m, { seg: 16 }); L.lantern(7720, 2648, F + 1848, { h: 190, r: 34 }); });
  });
  { const o = []; L.dried(o, 7860, 1400, F + CT + 160, 340, 14, undefined, 0.32); L.tuft(o, 7860, 1400, F + CT + 160, 260, 10, { w: 9, hue: [0.14, 0.2], l: [0.4, 0.55] }); L.put(o); }
  L.mirror(2, 'x', 8012, -1, VY, 1700, 300, { fr: 0, ring: 62 });
  L.group('2 đèn tường chao lụa', () => { for (const a of [1440, 2505]) L.sconce(2, 'x', 8014, -1, a, 1700, { reach: 150, r: 84, hex: C.must, trim: C.plum, fr: 45 }); }); for (const a of [1440, 2505]) K.rec('wc2', 'wall', { x: 7850, y: a, txt: 'đèn tường chao lụa cạnh gương, 5 W 3 000 K, IP44' });
  L.group('Khăn treo cành gỗ', () => { const w = L.W('x', 6608, 1), z = F + 1660; for (const a of [1290, 1640]) w.disc(a, z + 90, 9, 0, 40, L.brass, 10); L.branch(w.pt(1250, 44, z), w.pt(1690, 44, z), 12, L.woodD, 5); for (const a of [1290, 1640]) L.leg(w.pt(a, 44, z), w.pt(a, 34, z + 90), 3.5, 3.5, L.linen(C.cot), 6); L.towel(w, 1400, z + 8, 200, 640, cl('stripe', [C.terra, C.must, C.plum], '#f0e4cd', 260), { p: 36, fr: L.fringeM(C.cot) }); L.towel(w, 1575, z + 8, 110, 420, L.linen(C.plum, 18), { p: 36, fr: L.fringeM(C.plum) }); });
  L.rug(2, 7170, 1980, 520, 1050, 'boucher', { cs: ['#c98a6a', C.cot, C.must, '#8d5568', C.rose], name: 'Thảm vải vụn 520 × 1 050' });

  // ---- phòng xí
  K.item('Gờ gỗ phòng xí', () => L.rd(5510, 6490, 1238, 1356, F + TH, F + TH + 24, 6, L.woodH));
  L.toilet(2, 6000, 1240, 180); K.contact(2, 5890, 6110, 1290, 1820, 0.38);
  L.group('Tủ ván che máy nước nóng, tranh, đồ phòng xí', () => {
    K.item('Tủ ván cũ 980 × 280', () => { const w = L.W('y', 1234, 1); w.box(5506, 6494, 0, 256, F + 1760, F + CH - 2, L.woodD); w.box(5504, 6496, 0, 284, F + 1740, F + 1760, L.woodH); L.door1(w, 5508, 5998, 256, 278, F + 1764, F + CH - 6, 'slat', { side: 1, seed: 1, kz: F + 1850 }); L.door1(w, 6002, 6492, 256, 278, F + 1764, F + CH - 6, 'slat', { side: -1, seed: 4, kz: F + 1850 }); });
    L.paperRoll(L.W('x', 5508, 1), 1840, F); L.spray(L.W('y', 1238, 1), 6320, F, 680);
    L.gallery(2, 'x', 5504, 1, [[1560, 1660, 300, 400, 'moth', 'light', { mat: 18 }], [1880, 1620, 220, 280, 'pom', 'plum', { fw: 16 }]]);
    K.item('Đồ trên gờ', () => { const z = F + TH + 24; K.lathe(6330, 1300, z, [[0, 0], [38, 0], [48, 82], [43, 82], [38, 62], [0, 62]], L.clay, 20); L.candle(5640, 1300, z, 90); L.vase(5760, 1300, z, 'bottle', 0.7, L.glaze(C.plum)); });
  });
  L.fit(K.plant(6330, 1300, F + TH + 90, { h: 200, r: 130, kind: 'fine', n: 46 }), 5512, 6490, 1244, 1620);
  K.item('Ga thoát sàn', () => { K.box(5550, 5650, 2550, 2650, F + 3, F + 5, L.brass, nc); for (let i = 0; i < 5; i++) K.box(5562, 5638, 2564 + i * 16, 2570 + i * 16, F + 5, F + 5.6, L.ink, nc); K.box(6560, 7560, 3828, 3892, F + 3, F + 6, L.brass, nc); for (const y of [3838, 3878]) K.box(6568, 7552, y, y + 4, F + 6, F + 6.8, L.ink, nc); });

  // ---- phòng tắm
  L.shower(L.W('y', 3912, -1), 7000, F);
  L.group('Bệ ngồi, kệ, khoang máy nước nóng', () => {
    K.item('Bệ ngồi nan gỗ 390 × 568', () => { K.box(7626, 8012, 2803, 3367, F, F + 408, WY, nc); K.box(7614, 8012, 2803, 3367, F + 408, F + 424, MAT.stone); for (let i = 0; i < 6; i++) L.rd(7610 + i * 66, 7610 + i * 66 + 56, 2806, 3364, F + 432, F + 456, 5, L.tone(i, 'h')); for (const y of [2880, 3280]) K.box(7620, 8000, y, y + 30, F + 424, F + 432, L.woodD, nc); });
    K.item('Hai kệ, khăn, chai', () => { for (const h of [1350, 1700]) L.rd(7812, 8012, 2803, 3365, F + h, F + h + 24, 6, L.woodH); for (const [y, h, q, m] of [[2880, 170, 32, L.glaze(C.plum)], [2960, 140, 32, L.glaze(C.must)], [3040, 170, 30, L.glaze(C.cot)]]) { K.cyl(7920, y, F + 1374, F + 1374 + h, q, m, { seg: 16 }); K.cyl(7920, y, F + 1374 + h, F + 1396 + h, 11, L.brass, { seg: 10 }); } L.folds(7830, 7996, 2840, 3070, F + 1724, [[42, L.linen(C.cot)], [42, L.linen(C.terra)], [40, L.linen(C.cot)]]); L.vase(7920, 3240, F + 1724, 'round', 0.8, L.clay); });
    K.item('Cánh khoang máy nước nóng', () => { const w = L.W('x', 7620, -1); L.door1(w, 2803, 3081, 0, 18, F + 2258, F + LC - 6, 'slat', { seed: 2, knob: null }); L.door1(w, 3085, 3363, 0, 18, F + 2258, F + LC - 6, 'slat', { seed: 5, knob: null }); });
    K.item('Nắp thăm hộp gen', () => { for (const [y0, y1, a, b] of [[3540, 3780, 500, 503], [3540, 3780, 997, 1000], [3540, 3543, 500, 1000], [3777, 3780, 500, 1000]]) K.box(7609, 7612, y0, y1, F + a, F + b, L.brass, nc); });
    K.item('Gờ ngăn vườn 80', () => K.box(6300, 6360, 2799, 3912, F, F + 80, MAT.stone));
  });
  K.on('tran', () => K.item('Miệng hút gió', () => { L.vent(5800, 2400, F + CH); L.vent(7440, 2950, F + LC); }));

  // ---- vườn giếng trời: sỏi nâu ấm, chậu đất nung, dây leo rủ
  const BED = once('bed', () => { const [c, g] = L.ctx(512, 512, '#a68f76'); for (let i = 0; i < 1500; i++) { g.fillStyle = ['#d8c3a5', '#c9a98a', '#b98f6d', '#e6d8c0'][i % 4]; g.beginPath(); g.ellipse(R(0, 512), R(0, 512), R(6, 13), R(4, 9), R(0, 3), 0, 7); g.fill(); g.strokeStyle = 'rgba(80,55,35,.35)'; g.stroke(); } return K.std({ map: K.tx(c, 700), roughness: 0.9 }); });
  K.on('san', () => K.item('Sỏi nâu ấm', () => { K.box(5504, 6300, 2799, 3820, F, F + 45, BED, nc); K.box(5604, 6300, 3820, 3916, F, F + 45, BED, nc); for (const [x, y, r] of [[6130, 2960, 130], [6090, 3300, 115]]) K.cyl(x, y, F + 40, F + 62, r, MAT.stone, { seg: 24 }); }));
  { const B = [5512, 6296, 2805, 3812], a = L.pot(5790, 3500, 2, { r: 190, h: 390, z0: F + 45 }), b = L.pot(5720, 3000, 2, { r: 135, h: 280, mat: L.glaze(C.must), band: null, z0: F + 45 }), c = L.pot(6130, 3660, 2, { r: 110, h: 210, mat: L.glaze(C.plum), band: C.rose, z0: F + 45 });
    L.plantIn(B, 5790, 3500, a, { h: 1700, r: 420, kind: 'fan', n: 56, hue: [0.27, 0.35], l: [0.24, 0.42] }); L.plantIn(B, 5720, 3000, b, { h: 600, r: 340, kind: 'fine', n: 60, l: [0.3, 0.48] }); L.plantIn(B, 6130, 3660, c, { h: 480, r: 220, kind: 'spike', n: 26, l: [0.28, 0.46] }); }
  L.group('Đèn tường trong vườn', () => L.sconce(2, 'x', 5504, 1, 3120, 1950, { reach: 190, r: 90, hex: '#c97a55' })); K.rec('wc2', 'wall', { x: 5694, y: 3120, txt: 'đèn tường trong vườn chao sợi tổng hợp, 5 W 2 700 K, IP65, 24 V' });

  // ---- hành lang: chùm đĩa gốm và vòng thêu trên dải in hoa
  K.item('Chùm đĩa gốm, vòng thêu', () => { const o = L.W('y', 104, 1); [[6640, 1560, 150, 0], [6910, 1720, 110, 1], [6930, 1440, 125, 2], [7170, 1590, 145, 3], [7400, 1430, 100, 0], [7420, 1690, 130, 1], [7650, 1560, 120, 2]].forEach(([a, h, r, k]) => L.hoop(o, F, a, h, r, k)); });

  // ---- đèn
  const DL = [['wc2', 6000, 2050, CH, 'ip'], ['wc2', 6980, 1950, LC, 'ip'], ['wc2', 6970, 3180, LC, 'ip'], ['hl2', 6810, 480, CH, 'dl'], ['hl2', 7610, 480, CH, 'dl']]; L.downs(DL.map(([, x, y, h]) => [x, y, F + h])); for (const [r, x, y, , t] of DL) K.rec(r, t, { x, y });
  K.on('den', () => K.box(5520, 6480, 1470, 1482, F + 1732, F + 1740, M.led, nc)); K.rec('wc2', 'strip', { x: 6000, y: 1480, txt: 'dưới tủ xí 0,95 m, đèn đêm cảm biến 2 700 K' });
  K.E.foot(2, 'y', 104, 1, 7680, F + 300); K.rec('hl2', 'strip', { x: 7680, y: 100, txt: 'đèn chân tường 1 W, cảm biến' });
  K.E.el('hl2', 2, 'y', 104, 1, 7560, 350, 'so'); K.E.el('wc2', 2, 'x', 8020, -1, 3050, 2450, 'hv'); K.E.el('wc2', 2, 'y', 2614, -1, 7495, 1360, 'sw', 2);
  const gl = (...a) => { a[7] = { st: 2, ...a[7] }; return K.glow(...a); };
  for (const a of [1440, 2505]) gl('x', 8014, -1, a - 330, a + 330, 1330, 2230, { type: 'pool', k: 0.4 }); gl('y', 1242, 1, 5510, 6490, 1330, 1740, { k: 0.3 }); gl('y', 104, 1, 6500, 7120, 1050, CH, { type: 'cone', k: 0.2 }); gl('y', 104, 1, 7300, 7815, 1050, CH, { type: 'cone', k: 0.2 }); gl('x', 5506, 1, 2860, 3420, 1500, 2300, { type: 'pool', k: 0.4 });
  K.light(7500, 1950, F + 2050, { i: 1.05, d: 3.4, color: '#ffe8cf' }); K.light(6950, 3250, F + 2300, { i: 0.95, d: 3, color: '#ffe8cf' }); K.light(5960, 2700, F + 2350, { i: 1, d: 3.2, color: '#ffe8cf' }); K.light(7150, 650, F + 2300, { i: 0.75, d: 3 });

  L.done();
  K.view(2, 'Lavabo từ hành lang', 6930, 960, [7430, 2200, 1200]);
  K.view(2, 'Phòng tắm, thảm gạch', 7480, 2900, [6620, 3800, 1230]);
  K.view(2, 'Phòng xí', 6230, 2560, [5880, 1300, 1080]);
  K.spec({ title: 'Hồ sơ · Khối WC và hành lang tầng 2', style: 'Tường sen treo một "tấm thảm" lát bằng gạch; tủ kéo cũ làm lavabo, chậu gốm vẽ tay, vòi đồng, gạch men tay trắng ngà.',
    palette: [['Trắng men ngà', IV, 'Gạch men tay 100 × 100'], ['Vữa hồng đất', '#dba98f', 'Tường trên gạch, vách vườn'], ['Đất nung', C.terra, 'Hàng viền, thảm gạch, chậu rửa'], ['Mận', C.plum, 'Cửa WC, hoa in hành lang, hốc kệ'], ['Mù tạt', C.must, 'Hoa văn, chao đèn'], ['Gỗ cũ sáng', C.wood, 'Tủ, khung, kệ'], ['Đồng cổ', '#b98f4e', 'Vòi, sen, khung kính']],
    rows: [
      ['Sàn', 'Khu ướt: lục giác 62 ngà mờ, rải hoa đất nung – mận, ron 2 nâu nhạt (yêu cầu R10, ô tắm R11). Hành lang: gạch vân gỗ xương cá. Nẹp gỗ tại y 1 130.'],
      ['Gạch tường', 'Gạch men tay ngà 100 × 100 cao 1 200, một hàng viền thoi 100. Phía trên vữa khoáng hồng đất chống ẩm. Khu tắm ốp tới 2 250.'],
      ['Thảm gạch trục B', 'x 6 300 → 7 620: lưới 12 × 26 viên 110. "Thảm" 10 × 19 viên: viền đất nung, viền mận, lòng thoi ghép viên nửa tam giác, hàng tua dưới. Thợ lát theo bản đánh số từng viên.'],
      ['Phòng xí 1 000 × 1 465', 'Bồn cầu <b>một khối đặt sàn</b> ≈ 390 × 700 × 745, nắp gỗ, tâm x 6 000, két tựa tường y 1 230, thoát sàn. Trước bồn ≈ 755. Tủ ván 980 × 280 từ +1 740 che máy nước nóng NL1, có khe thoáng.'],
      ['Lavabo', 'Tủ kéo cũ 1 372 × 580, mặt đá +780, 3 ngăn kéo, 1 cánh vải, 1 ngăn hở; gỗ phủ PU chống nước, vải cánh loại ngoài trời. Chậu gốm Ø430, miệng ≈ +907. Vòi gắn tường +1 050. Gương Ø724 khung gỗ, tâm +1 700. Lối đi trước tủ ≈ 820.'],
      ['Hốc kệ, khăn', 'Hốc 300 × 1 420 trong má dày thêm 75, lưng gạch mận 50, viền gỗ. Cành gỗ treo khăn 440 ở +1 660.'],
      ['Phòng tắm và vườn', 'Một phòng 2 520 × 1 125. Sen cây nhiệt độ đồng cổ, tim x 7 000, đỉnh 2 130. Cửa và vách lửng 520 kính 8 ly cường lực khung đồng mảnh. Lối vào vườn ≈ 590.'],
      ['Bệ ngồi, kệ', 'Bệ gạch, nan gỗ biến tính nhiệt tháo được, mặt +456; 2 kệ sâu 200 tại +1 350 và +1 700. Khoang máy nước nóng NL2 từ +2 250. Nắp thăm hộp gen 240 × 500.'],
      ['Vườn giếng trời', 'x 5 500 → 6 300: sỏi nâu ấm dày ≈ 45 trên vải địa, 2 đá bước, 3 chậu gốm. Đáy dốc 2 % về ga riêng Ø90; gờ 80 giữ sỏi, có lỗ tràn.'],
      ['Chống thấm', 'Liền cả phòng tắm và vườn, vén tường ≥ 2 200, ngâm thử 48 giờ. Khu tắm dốc 1,5 % về ga dài 1 000 dọc trục B. Ngưỡng cửa 20.'],
      ['Cửa', 'Cửa WC 700 lõi chống ẩm sơn mận, ô trên khắc hoa, khuôn nẹp gỗ cũ mi hoa; bản lề y 2 596, mở vào phòng xí. Ô kính thoáng 600 × 800, bậu +1 380.'],
      ['Hành lang', 'Trục A in hoa mận cao 1 000, nẹp gỗ, chùm 7 đĩa gốm và vòng thêu Ø200 – 300. Bề rộng còn ≥ 900 tại cột.'],
      ['Đèn, chi phí', '2 đèn tường chao vải 5 W cạnh gương IP44; 1 đèn vườn; 5 downlight 7 W 3 000 K; đèn đêm cảm biến. CRI ≥ 90. Phủ bảo vệ gạch men tay và ron 2 năm/lần. Mức chi phí ước tính: trung bình – cao vì gạch lát theo hình.'] ],
    note: '<b>An toàn điện:</b> RCBO 30 mA riêng cho WC và từng máy nước nóng, nối đẳng thế. Thiết bị trong phòng tắm tới cao 2 250 ≥ IPX5; đèn vườn 24 V IP65; lavabo và phòng xí ≥ IP44. <b>Xác nhận trước khi làm:</b> tâm thoát bồn cầu theo mã mua, vị trí ga vườn so với dầm, kích thước máy nước nóng so với khoang chứa.',
    replaces: ['Tầng 2 · phòng ngủ, WC'] });
},
// ============================================================ 07 · PHÒNG NGỦ 2: người trẻ · góc giường mận in hoa, tấm suzani thêu lớn, tủ vẽ tay, máy đĩa than, đàn
'07': () => {
  cur = G[2]; LAYER = 'tang2';
  const st = 2, F = K.F(2), CL = K.CL(2), M = K.M, H = CL - F, HB = 1150, FX = 11082, FY = 3816, cl = L.cloth;
  K.wipe(2, 11070, 13818, 100, 3920, ['tang2']); K.wipe(2, 11070, 11990, 200, 300, ['cua']); K.relight('pn2', 2, 11070, 13818, 100, 3920);
  K.wipe(2, 12650, 13060, 3880, 3920, ['dien']); drop(o => o.r === 'pn2' && o.f === 'y' && o.a === 12750 && o.t === 'sw2'); RC.pn2.sw -= 2; RC.pn2.so -= 2;
  K.E.el('pn2', 2, 'y', FY, -1, 12690, 760, 'sw2', 2); K.E.el('pn2', 2, 'y', FY, -1, 12880, 760, 'so', 2, 146);
  const oldSw = LREC.find(o => o.r === 'pn2' && o.f === 'x' && o.a === 3300); if (oldSw) L.mv('pn2', 2, [11060, 11090, 3200, 3400], 850, oldSw.t, oldSw.n, ['x', FX - 8, 1, 3300, 850, oldSw.t, oldSw.n]);
  // ---- vỏ phòng: mận in hoa ngà tới gờ gỗ +1 150
  K.floor(2, 11070, 13818, 100, 3920, M.floorOak); K.floor(2, 10992, 11070, 226, 1125, M.floorOak, 3.4);
  const s = (...a) => K.skin(2, ...a), PM = L.stamp('#e6c9a6', '#6f3f55', 190, 'fl');
  L.walls(() => { s('y', 100, 1, 11270, 13720, 0, H, M.p1); s('y', 200, 1, 11070, 11274, 0, H, M.p1); s('y', 200, 1, 13716, 13818, 0, H, M.p1); }, true);
  L.walls(() => { s('x', 11270, 1, 100, 200, 0, H, M.p1); s('x', 13720, -1, 100, 200, 0, H, M.p1); s('x', 11070, 1, 200, 1186, 0, H, M.p1, [[226, 1125, 0, 2180]]); s('x', 11070, 1, 1186, 3820, HB, H, M.p1); s('x', 11070, 1, 1186, 3820, 0, HB, PM); s('y', 3820, -1, 11070, 11270, HB, H, M.p1); s('x', 11270, 1, 3820, 3920, HB, H, M.p1); s('y', 3920, -1, 11270, 13220, HB, H, M.p1); s('x', 13818, -1, 200, 1925, 0, H, M.p1, [[600, 1800, 880, 2180]]);
    K.box(11070, 13170, FY, 3916, F, F + HB, PM, nc); });
  K.item('Gờ gỗ quanh góc giường', () => { L.rd(11072, 11112, 1180, 3780, F + HB, F + HB + 30, 6, L.woodH); L.rd(11072, 13170, 3774, 3916, F + HB, F + HB + 30, 6, L.woodH); });
  L.skirting(2, [['y', 104, 1, 11274, 13716], ['x', 11274, 1, 104, 214], ['y', 204, 1, 11130, 11288], ['x', 13814, -1, 204, 1925], ['x', 11074, 1, 1186, 3816], ['y', FY, -1, 11084, 13170]]);
  L.bedDoor(2); L.winCasing(2, 880, 2180);

  // ---- giường ván thấp, gối tựa treo cành gỗ, chăn móc ô vuông
  const bx = 11822;
  L.bed(bx, 3800, 0, 2, { w: 1448, l: 2076, head: 'none', seed: 3, quilt: cl('granny', [C.terra, C.must, C.plum, C.rose, C.olive], '#f0e4cd', 720), throwM: [L.linen(C.must, 18), L.fringeM(C.must)], name: 'Giường ván thấp 1 448 × 2 076', pillows: [
    [-340, -230, 170, 640, 450, 170, 0.85, '#efe5d3', 0.05], [340, -230, 170, 640, 450, 170, 0.85, C.rose, -0.05], [-180, -430, 148, 440, 420, 135, 0.9, cl('mud', [C.cot], C.terra, 230), 0.12, C.must], [210, -470, 128, 500, 290, 125, 0.8, cl('ikat', [C.plum, C.cot, C.terra], C.must, 300), -0.08, C.plum]] });
  K.item('Hai gối tựa treo cành gỗ', () => { const z = F + 1050, y = 3752; L.branch([11130, y, z], [12514, y, z], 17, L.woodD, 8); for (const x of [11190, 11822, 12454]) L.leg([x, FY, z + 6], [x, y, z + 6], 9, 9, L.brass); for (const [x, m] of [[11490, cl('kilim', [C.terra, C.must, C.plum, C.cot], '#8d4632', 420)], [12154, cl('stripe', [C.plum, C.terra, C.must], '#ead3aa', 420)]]) { L.rd(x - 305, x + 305, 3712, 3806, F + 545, F + 975, 42, m); for (const d of [-200, 0, 200]) { K.box(x + d - 22, x + d + 22, 3708, 3712, F + 900, z + 20, L.linen(C.cot)); K.box(x + d - 22, x + d + 22, 3708, 3778, z + 18, z + 22, L.linen(C.cot)); } L.fringeLine([x - 298, 3716, F + 560], [x + 298, 3716, F + 560], 60, L.fringeM(C.must)); } });
  // tấm suzani thêu lớn
  K.item('Tấm suzani thêu 1 560 × 1 120', () => { const w0 = 1560, h0 = 1120, m = once('suz', () => { const W = 1092, Hh = 784, [c, g] = L.ctx(W, Hh, '#f1e4cb'); const vine = (x, y, r, a0, a1) => { g.strokeStyle = C.olive; g.lineWidth = 9; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); const n = Math.round(r * Math.abs(a1 - a0) / 38); for (let k = 0; k <= n; k++) { const t = a0 + (a1 - a0) * k / n, e = k % 2 ? 1 : -1; L.drop(g, x + Math.cos(t) * (r + e * 20), y + Math.sin(t) * (r + e * 20), 20, t + (e > 0 ? 0.9 : 2.4), k % 3 ? C.olive : '#a58a3a'); } };
      g.strokeStyle = C.terra; g.lineWidth = 16; g.strokeRect(20, 20, W - 40, Hh - 40); g.strokeStyle = C.must; g.lineWidth = 6; g.strokeRect(38, 38, W - 76, Hh - 76); for (let i = 0; i < 26; i++) { L.dot(g, 60 + i * 38.9, 58, 6, C.plum); L.dot(g, 60 + i * 38.9, Hh - 58, 6, C.plum); } vine(546, 392, 262, 0.35, 2.8); vine(546, 392, 262, 3.5, 5.95); const fl = (x, y, r, a) => { L.flower(g, x, y, r, a, 14); L.flower(g, x, y, r * 0.56, [a[2], a[1], a[0]], 10); }; fl(546, 392, 205, [C.terra, C.must, C.plum]); for (const [x, y, k] of [[190, 200, 0], [902, 200, 1], [190, 584, 1], [902, 584, 0]]) { vine(x, y, 116, k ? 0.6 : 2.4, k ? 5 : 6.9); fl(x, y, 92, k ? [C.plum, C.rose, C.must] : [C.must, C.terra, C.plum]); } for (const [x, y] of [[546, 88], [546, 696], [330, 110], [762, 110], [330, 674], [762, 674]]) L.bud(g, x, y, 34, C.terra, '#f1e4cb'); L.weave(g, W, Hh, 0.07, 4); return K.std({ map: L.pic(c), roughness: 1, side: THREE.DoubleSide }); });
    const o = L.W('y', 3920, -1), a = 11990, z = F + 2560; L.grid(24, 6, (u, v) => { const [x, y] = o.pt(a + w0 / 2 - u * w0, 26 + 9 * Math.sin(u * 19) * (1 - v), 0); return [x, y, z - h0 + h0 * v, u, v]; }, m); L.branch(o.pt(a - w0 / 2 - 80, 30, z + 8), o.pt(a + w0 / 2 + 80, 30, z + 8), 15, L.woodD, 6); for (let i = 0; i <= 10; i++) { const u = a - w0 / 2 + 20 + i * (w0 - 40) / 10; o.box(u - 14, u + 14, 12, 48, z - 30, z + 26, L.linen(C.terra)); } for (const q of [-1, 1]) for (const k of [0, 1, 2]) L.tassel(...o.pt(a + q * (w0 / 2 - 20 - k * 60), 30, z - h0 + 4), 110, L.linen([C.must, C.plum, C.terra][k])); });
  L.group('Đèn đọc chao lụa', () => { L.sconce(2, 'x', 11074, 1, 2960, 1420, { reach: 160, r: 82, hex: '#c97a55', trim: C.must }); }); K.rec('pn2', 'read', { f: 'x', c: 11074, a: 2960, h: 1420 });

  // ---- hai thùng gỗ cũ làm tủ đầu giường, đèn gốm, chậu treo
  K.contact(2, 12620, 13060, 3440, 3790, 0.32);
  K.item('Hai thùng gỗ cũ chồng 460 × 370 × 560', () => { const z = F + 3; L.crate(12612, 13072, 3430, 3800, z, z + 272, 0); L.crate(12630, 13056, 3440, 3796, z + 276, z + 540, 3); K.box(12606, 13078, 3424, 3804, z + 540, z + 558, L.woodH); });
  L.group('Đèn gốm đầu giường', () => L.tableLamp(12930, 3640, F + 561, { h: 400, r: 125, sh: 125, hex: C.must, body: L.glaze(C.plum), trim: C.terra })); K.rec('pn2', 'table', { x: 12930, y: 3640, txt: 'đèn gốm mận chao mù tạt rủ tua, 6 W 2 700 K' });
  K.item('Sách, cốc đầu giường', () => { const z = F + 561; L.books(12640, 3460, z, [[200, 145, 24, C.terra], [185, 135, 18, C.cot]]); L.cup(12720, 3700, z, L.glaze(C.must)); });
  { const z = L.hanger(12960, 3690, F + 1690, CL, { r: 100, h: 140, mat: L.glaze(C.terra), tail: 0 }); L.vines(12960, 3690, z + 12, { n: 6, len: 420, r: 100, leaf: 42, out: [0, -1] }); }

  // ---- tủ áo cánh lùa ván cũ vẽ tay
  K.contact(2, 13200, 13800, 1935, 3900, 0.4, 6);
  K.item('Tủ áo cánh lùa vẽ tay 1 995 × 600', () => { const top = CL - 3, DM = once('ward', () => { const W = 760, Hh = 1100, [c, g] = L.ctx(W, Hh, '#d3b286'); g.globalAlpha = 1; for (let i = 0; i < 5; i++) { g.fillStyle = ['#d8bd98', '#cba67a', '#d3b48a', '#c69f72', '#dcc3a0'][i]; g.fillRect(i * W / 5, 0, W / 5, Hh); } const u = W / 20, step = (cx, cy, n, cs) => { for (let j = -n; j <= n; j++) { const k = n - Math.abs(j); for (let e = 0; e < cs.length; e++) { const q = k - e * 2; if (q < 0) continue; g.fillStyle = cs[e]; g.fillRect(cx - (q + 0.5) * u, cy + (j - 0.5) * u, (2 * q + 1) * u + 0.5, u + 0.5); } } }; for (let j = 0; j < 3; j++) { step(W / 2, (j + 0.5) * Hh / 3, 8, ['#6f3f55', '#e9d8b8', C.terra, C.must, '#6f3f55']); for (const x of [0, W]) step(x, j * Hh / 3, 4, [C.terra, '#e9d8b8', C.must]); for (const x of [0, W]) step(x, (j + 1) * Hh / 3, 4, [C.terra, '#e9d8b8', C.must]); } for (let i = 1; i < 5; i++) { g.fillStyle = 'rgba(70,40,20,.55)'; g.fillRect(i * W / 5 - 1.5, 0, 3, Hh); } for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(214,184,140,${R(0.1, 0.55)})`; g.fillRect(R(0, W), R(0, Hh), R(1, 3), R(2, 12)); } K.speck(g, W, Hh, 9000, 0.1); return K.std({ map: L.pic(c), roughness: 0.75 }); });
    K.box(13222, 13814, 1947, 3816, F, top, L.woodL); K.box(13222, 13716, 3816, 3916, F, top, L.woodL); K.box(13174, 13814, 1925, 1947, F + 3, top, L.wood); K.box(13172, 13222, 3896, 3917, F + HB + 30, top, L.wood); K.box(13174, 13222, 1947, 3916, top - 60, top, L.woodH); K.box(13180, 13222, 1947, 3800, F + 3, F + 20, L.woodD, nc);
    const door = (x, a, b, ha) => { K.box(x, x + 20, a, b, F + 24, top - 64, L.wood); const w = L.W('x', x, -1); w.plane(a + 40, b - 40, F + 64, top - 104, 1, DM); for (const [p, q] of [[a, a + 40], [b - 40, b]]) w.box(p, q, 0, 7, F + 24, top - 64, L.woodD); w.box(a + 40, b - 40, 0, 7, F + 24, F + 64, L.woodDH); w.box(a + 40, b - 40, 0, 7, top - 104, top - 64, L.woodDH); w.round(ha - 9, ha + 9, 7, 22, F + 930, F + 1150, 6, L.brass); }; door(13176, 1949, 2950, 2006); door(13200, 2890, 3800, 3742); });

  // ---- bàn học mặt ván trên hai mễ, kệ dây
  const Z = F + 750; K.contact(2, 13380, 13780, 230, 1880, 0.3);
  K.item('Bàn học ván cũ 1 700 × 500 trên hai mễ', () => { K.ext('z', [[13318, 110], [13714, 110], [13714, 210], [13812, 210], [13812, 1905], [13318, 1905]], Z - 34, Z - 12, L.woodD); for (const [a, b, i] of [[13318, 13482, 0], [13485, 13648, 1], [13651, 13812, 4]]) K.box(a, b, b > 13714 ? 214 : 110, 1905, Z - 12, Z, L.tone(i, 'v'));
    for (const yc of [380, 1360]) { L.rd(13345, 13785, yc - 26, yc + 26, Z - 84, Z - 34, 6, L.woodDH); for (const x of [13385, 13745]) for (const q of [-1, 1]) L.leg([x, yc + q * 165, F + 3], [x, yc + q * 14, Z - 80], 18, 16, L.wood); for (const q of [-110, 110]) L.leg([13385, yc + q, F + 270], [13745, yc + q, F + 270], 11, 11, L.woodD); } });
  K.item('Thùng gỗ có bánh', () => { L.crate(13380, 13780, 1530, 1890, F + 60, F + 420, 2); for (const x of [13430, 13730]) for (const y of [1575, 1845]) L.leg([x, y - 10, F + 30], [x, y + 10, F + 30], 27, 27, L.ink, 14); L.folds(13410, 13750, 1560, 1860, F + 300, [[60, L.linen(C.plum, 18)], [56, L.linen(C.rose, 18)]]); });
  L.group('Kệ dây trên bàn', () => { L.ropeShelf(2, 'y', 104, 1, 12960, 13660, [1230, 1580], 2050, 180); const w = L.W('y', 104, 1), a = F + 1256, b = F + 1606; L.booksUp(w, 13030, 28, 164, a, 9, 3); L.lantern(13360, 200, a, { h: 200, r: 50 }); L.vase(13500, 196, a, 'round', 0.8, L.glaze(C.terra)); L.booksUp(w, 13320, 28, 164, b, 8, 0); K.lathe(13110, 196, b, [[0, 0], [46, 0], [60, 84], [54, 84], [50, 64], [0, 64]], L.clay, 18); L.vase(13230, 196, b, 'bottle', 0.75, L.glaze(C.plum)); });
  L.vines(13110, 210, F + 1690, { n: 4, len: 460, r: 70, out: [-0.4, 1], leaf: 38 });
  K.item('Đồ trên bàn học', () => { L.rd(13430, 13660, 760, 1085, Z, Z + 14, 6, L.chalk); const m = L.rd(13655, 13664, 760, 1085, Z + 12, Z + 232, 4, L.chalk); m.rotation.z = -0.2; K.box(13470, 13570, 785, 1060, Z + 14, Z + 15, L.ink, nc); L.books(13440, 1180, Z, [[230, 165, 20, C.plum], [215, 155, 16, C.must]]); K.lathe(13740, 560, Z, [[0, 0], [38, 0], [40, 100], [36, 100], [34, 10], [0, 8]], L.glaze(C.must), 18); for (const [a, b, q] of [[8, 10, C.terra], [-10, 4, C.cot], [4, -12, C.plum]]) L.leg([13740 + a, 560 + b, Z + 12], [13740 + a * 2.2, 560 + b * 2.2, Z + 170], 3.5, 3.5, L.paintF(q), 6); });
  L.gooseLamp(13690, 1600, Z, 35, C.terra); K.rec('pn2', 'table', { x: 13620, y: 1420, txt: 'đèn cổ cong men đất nung 7 W 4 000 K' });
  L.chair(13070, 1040, 262, 2, { hex: C.plum, cushion: L.linen(C.must, 18), name: 'Ghế gỗ lưng nan 440 × 480 × 820' });

  // ---- tủ đĩa than, đàn guitar
  L.cabinet(2, 'y', 104, 1, 12040, 12800, 380, 120, 520, [['open', 1.4], ['carve', 1]], { name: 'Tủ đĩa than 760 × 380 × 520' });
  K.item('Đĩa than, máy quay đĩa', () => { const w = L.W('y', 104, 1), HX = [C.terra, C.cot, C.plum, C.must, '#c9b894', C.rose, C.olive]; for (let i = 0; i < 26; i++) w.box(12080 + i * 14, 12091 + i * 14, 30, 330, F + 156, F + 306 + (i % 3) * 3, L.paintF(HX[(i * 3) % 7])); const z = F + 520; L.rd(12110, 12530, 150, 450, z, z + 70, 8, L.woodDH); K.cyl(12290, 300, z + 70, z + 78, 138, L.ink, { seg: 32 }); K.cyl(12290, 300, z + 78, z + 81, 132, L.paintF('#1f1a18', 0.35), { seg: 32 }); K.cyl(12290, 300, z + 81, z + 82.5, 46, L.paintF(C.terra), { seg: 22 }); L.leg([12480, 200, z + 100], [12420, 330, z + 92], 4, 4, L.brass, 6); K.cyl(12480, 200, z + 70, z + 108, 15, L.brass, { seg: 12 }); L.rd(12590, 12750, 170, 380, z, z + 250, 10, L.woodDH); for (const [h, r] of [[80, 56], [185, 30]]) L.leg([12670, 380, z + h], [12670, 384, z + h], r, r, L.linen('#8a6b52'), 22); });
  K.item('Đàn guitar treo tường, dây đeo dệt', () => { const x = 12350, z = F + 1010, pr = [[0, 90], [40, 165], [120, 188], [200, 172], [290, 122], [370, 128], [440, 138], [490, 92], [500, 30]], cv = new THREE.CatmullRomCurve3(pr.map(([h, w]) => new THREE.Vector3(w, h, 0))), Rr = cv.getPoints(24).map(p => [x + p.x, z + p.y]), Lf = cv.getPoints(24).reverse().map(p => [x - p.x, z + p.y]); K.ext('y', [...Rr, ...Lf], 118, 200, L.paintF('#8a5a36')); K.ext('y', [...Rr, ...Lf], 200, 203, L.paintF('#d29a5c', 0.45), [], nc); const w = L.W('y', 203, 1); w.disc(x, z + 330, 62, 0, 0.8, L.paintF(C.cot), 26); w.disc(x, z + 330, 50, 0, 1.6, L.ink, 26); w.box(x - 62, x + 62, 0, 8, z + 130, z + 150, L.ink); w.box(x - 27, x + 27, -18, 6, z + 385, z + 860, L.ink); w.round(x - 38, x + 38, -22, -2, z + 860, z + 1010, 6, L.woodD); for (const q of [-1, 1]) for (const h of [890, 930, 970]) L.leg([x + q * 38, 190, z + h], [x + q * 56, 190, z + h], 6, 7, L.brass, 6); w.box(x - 15, x + 15, 6, 7, z + 140, z + 860, L.paintF('#c9b48e'), nc); w.round(x - 46, x + 46, -99, -10, z + 830, z + 856, 8, L.wood); L.grid(20, 2, (u, v) => { const q = [[x + 100, z + 60], [x + 250, z + 140], [x + 235, z + 520], [x + 60, z + 880]], t = u * 3, i = Math.min(2, Math.floor(t)), f = t - i, e = f * f * (3 - 2 * f); return [q[i][0] + (q[i + 1][0] - q[i][0]) * e, 178 + (v - 0.5) * 44, q[i][1] + (q[i + 1][1] - q[i][1]) * f, u * 1100, v * 46]; }, cl('kilim', [C.terra, C.must, C.cot, C.plum], C.plum, 130)); });
  L.gallery(2, 'y', 104, 1, [[12770, 1560, 260, 340, 'cat', 'light', { fw: 16 }], [12030, 1500, 200, 260, 'shapes', 'plum', { fw: 14 }]]);

  // ---- thảm, đệm bệt, rèm
  L.rug(2, 12600, 1330, 1500, 1040, 'beni', { cs: [C.plum, C.must], bg: '#f0e5cf', t: 10, name: 'Thảm len dài viền mận 1 500 × 1 040' });
  L.floorCushion(12340, 1080, 2, { s: 520, rot: -10, lift: 11, mats: [L.linen(C.terra, 18), cl('suzani', [C.terra, C.must, C.plum], '#ead9b8', 420)] });
  K.item('Rèm roman mù tạt lót cản sáng', () => { const y0 = 550, y1 = 1850, zt = F + 2420; L.rd(13762, 13804, y0 - 10, y1 + 10, zt, zt + 40, 6, L.woodDH); const m = cl('dash', ['#f4e6c8'], '#cf9a48', 320); L.grid(24, 26, (u, v) => { const z = zt - v * 560, k = Math.max(0, v - 0.45) / 0.55, x = 13786 - Math.abs(Math.sin(k * PI * 3)) * 30; return [x, y0 + (y1 - y0) * u, z, (y1 - y0) * u, v * 800]; }, m); L.fringeLine([13776, y0, zt - 560], [13776, y1, zt - 560], 70, L.fringeM(C.plum)); });
  L.ac(2, 'y', 104, 1, 12890, 13680, 2250);

  // ---- đèn
  L.pendant(12330, 1330, F + 2130, { st: 2, r: 225, h: 210, kind: 'tulip', hex: '#c06a48', trim: C.must, fr: 130, n: 9, k: 0.4 }); K.rec('pn2', 'pendant', { x: 12330, y: 1330, txt: 'chao lụa đất nung Ø450 rủ tua, đáy +2 000, 12 W 2 700 K' });
  const DL = [[11650, 700, CL], [12870, 2700, CL], [13480, 950, CL]]; L.downs(DL); for (const [x, y] of DL) K.rec('pn2', 'dl', { x, y });
  K.glow('z', Z + 3, 1, 13330, 13800, 1160, 1690, { type: 'pool', k: 0.35, st, color: '#ffeed2' }); K.glow('y', 3914, -1, 12560, 13200, 700, 1900, { type: 'pool', k: 0.35, st }); K.glow('x', 11076, 1, 2660, 3260, 900, 1900, { type: 'pool', k: 0.35, st }); K.glow('y', 104, 1, 11980, 12860, 900, 2300, { type: 'cone', k: 0.18, st }); K.glow('z', CL - 2, -1, 11730, 12930, 730, 1930, { type: 'pool', k: 0.22 });
  K.light(12330, 1300, F + 1900, { i: 1.4, d: 5.2, color: '#ffe6c8' }); K.light(12500, 2600, CL - 350, { i: 0.85, d: 3.8, color: '#ffe6c8' }); K.light(13540, 1400, F + 1130, { i: 0.55, d: 2.4, color: '#ffeacb' }); K.light(12760, 3440, F + 1250, { i: 0.6, d: 2.8 });

  L.done();
  K.view(2, 'Từ cửa vào', 11420, 640, [12420, 3300, 1050]);
  K.view(2, 'Góc bàn học', 11560, 1500, [13700, 900, 1100]);
  K.view(2, 'Đàn, máy đĩa than', 12560, 2560, [12420, 150, 1000]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 2', style: 'Phòng của người trẻ chơi nhạc: góc giường mận in hoa, tấm suzani thêu lớn, chăn móc ô vuông, tủ áo vẽ tay, tủ đĩa than và cây đàn.',
    palette: [['Trắng ngà vữa', C.wall, 'Tường trên gờ, trần'], ['Mận in hoa', '#6f3f55', 'Tường quanh giường tới +1 150'], ['Gỗ cũ sáng', C.wood, 'Giường, bàn, thùng, gờ'], ['Mù tạt', C.must, 'Rèm, khăn phủ, chao đèn'], ['Đất nung', C.terra, 'Suzani, chao đèn thả, gối'], ['Vải ngà', '#f1e4cb', 'Nền suzani, chăn móc'], ['Ván cũ lệch tông', C.floor, 'Sàn']],
    rows: [
      ['Sàn', 'Sàn gỗ kỹ thuật mặt ván cũ rộng 130 – 210, chạy dọc nhà. Nẹp gỗ 12 ở ngưỡng cửa.'],
      ['Tường', 'Quanh giường cao 1 150: nền mận #6f3f55, hoa ngà in khuôn bước 190, phủ bảo vệ mờ. Phía trên trắng ngà. Gờ gỗ 30 trên đỉnh, sâu 140 phía tường B. Phối theo mẫu.'],
      ['Tấm suzani', '1 560 × 1 120, vải bông thêu hoặc in giả thêu, treo cành gỗ bằng 11 dải vải, nặng < 3 kg, bắt 3 điểm. Giặt khô.'],
      ['Trần, len chân', 'Trần phẳng +2 870. Len gỗ sáng 80 × 12.'],
      ['Cửa, cửa sổ', 'Cánh ván cũ 864 × 2 150, ô trên khắc hoa, tay gạt gỗ có tua. Cửa sổ 1 200 × 1 300: nẹp gỗ, rèm roman mù tạt lót cản sáng vì nắng sớm Đông Nam.'],
      ['Giường', 'Nệm 1 400 × 2 000, phủ bì 1 448 × 2 076, mặt nệm ≈ +470. Tựa lưng: hai gối 610 × 430 treo cành gỗ, tháo giặt được. Chăn móc ô vuông.'],
      ['Đầu giường', 'Hai thùng gỗ cũ chồng, mặt +561, đèn gốm chao tua. Công tắc, ổ đôi +760 ngay phía trên. Chậu treo đáy +1 690, móc vào dầm hoặc bê tông.'],
      ['Tủ áo', '1 990 × 640, kịch trần. Hai cánh lùa ván ghép, vẽ hoạ tiết bậc thang bằng sơn phấn, chà mòn, phủ sáp. Tay nắm đồng dài 220.'],
      ['Bàn, ghế', 'Mặt ván 1 700 × 500 × 750 trên hai mễ, bù mặt vào tường A. Thùng gỗ có bánh dưới bàn. Kệ dây 2 tầng 700 × 180. Ghế gỗ hợp ngồi ngắn; ngồi học lâu nên đổi ghế xoay.'],
      ['Góc nhạc', 'Tủ đĩa than 760 × 380 × 520, máy quay đĩa, loa. Đàn treo giá gỗ, tránh gió lạnh thổi thẳng từ điều hoà.'],
      ['Thảm, đệm', 'Thảm len dài 1 500 × 1 040, đệm bệt 520 hai lớp, nằm ngoài tầm quét của cửa.'],
      ['Đèn', 'Đèn thả chao lụa Ø450 12 W 2 700 K, đáy tua ≈ +2 000; đèn đọc 3 W; đèn gốm 6 W; đèn bàn 7 W 4 000 K; 3 downlight 7 W 3 000 K. CRI ≥ 90, IP20.'],
      ['Bảo trì, chi phí', 'Hút bụi suzani, tua mỗi 2 tuần; giặt chăn móc bằng túi lưới. Mức chi phí ước tính: trung bình, vẽ tủ tự làm được thì thấp hơn.'] ],
    note: 'An toàn: bậu cửa sổ cao ≈ 880 và có bàn 750 ngay dưới; cần kính dán an toàn và chốt giới hạn độ mở 100 mm. Gờ trên đầu giường không để vật nặng.' });
},
// ============================================================ 09 · PHÒNG LÀM VIỆC TẦNG 3 · tường đất nung, kệ dây treo; góc đọc thấp; thảm kilim lớn làm phông họp
'09': () => {
  cur = G[3]; LAYER = 'lamviec3';
  const st = 3, F = K.F(3), C3 = K.CL(3), H = C3 - F, M = K.M, X0 = 2600, X1 = 5298, XR = 6250, YR = 1120, YB = 3920, cl = L.cloth;
  K.wipe(3, 2600, 5300, 100, 3920, ['lamviec3']); K.relight('lv3', 3, 2600, 5300, 100, 3920);
  { const i = LREC.findIndex(o => o.r === 'hl3' && o.t === 'dl' && o.x === 5900 && o.y === 700); if (i >= 0) { LREC.splice(i, 1); RC.hl3.den--; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } }
  // ---- vỏ
  K.floor(3, X0, X1, 100, YB, M.floorOak); K.floor(3, 2570, X0, 755, 3265, M.floorOak); K.floor(3, X1, XR, 100, YR, M.floorOak); K.floor(3, XR, 6300, 165, 1065, M.floorOak); K.on('san', () => K.box(6294, 6306, 165, 1065, F, F + 5, L.woodD, nc));
  const s = (...a) => K.skin(3, ...a);
  L.walls(() => { s('y', 100, 1, X0, 5300, 0, H, M.p1); s('y', 200, 1, 5296, 5504, 0, H, M.p1); s('y', 100, 1, 5500, XR, 0, H, M.p1); }, true);
  L.walls(() => { s('x', X0, 1, 100, YB, 0, H, M.p1, [[755, 3265, 0, 2430]]); s('x', X1, -1, YR - 4, YB, 0, H, M.p1); s('x', 5300, -1, 100, 204, 0, H, M.p1); s('x', 5500, 1, 100, 204, 0, H, M.p1); s('y', YR, -1, X1, XR, 0, H, M.p1); s('x', XR, -1, 100, YR, 0, H, M.p1, [[165, 1065, 0, 2180]]); s('y', YB, -1, X0, X1, 0, H, K.mineral('#c47e5e')); });
  L.skirting(3, [['y', 104, 1, 2604, 5296], ['x', 5296, -1, 104, 218], ['y', 204, 1, 5282, 5518], ['x', 5504, 1, 104, 218], ['y', 104, 1, 5504, 6234], ['y', 1116, -1, 5284, 6234], ['x', 2604, 1, 104, 752], ['x', 2604, 1, 3268, 3916], ['x', 5294, -1, 1102, 3916], ['y', 3916, -1, 2604, 5294]]);
  L.group('Cửa phòng làm việc', () => { L.frameX(3, 6250, 6350, 165, 1065, 2180, { cas: 54 }); L.leaf(6226, 211, 3, 174.5, 854, 2145, { name: 'Cánh cửa ván cũ, mở vào hốc' }); });
  L.ceilPlanks(3, 2860, 5060, 420, 3560); const CB = C3 - 18;
  K.on('tran', () => K.item('Khe rèm âm trần 150', () => { K.box(2622, 2772, 104, 3916, C3 - 2, C3 - 1, L.paintF('#d3c6b0'), nc); for (const x of [2645, 2715]) K.box(x - 9, x + 9, 104, 3916, C3 - 7, C3 - 2, L.chalk, nc); }));
  K.item('Rèm voan ngà', () => { L.curtain('y', 112, 640, 2715, F + 12, C3 - 8, { amp: 30, wl: 72 }); L.curtain('y', 3400, 3890, 2715, F + 12, C3 - 8, { amp: 30, wl: 72 }); });
  K.item('Màn vải thô lọc nắng, viền tua', () => { K.box(2644, 2646, 730, 3290, F + 2110, C3 - 4, once('lin', () => K.std({ color: '#ead9ba', roughness: 0.95, transparent: true, opacity: 0.78, side: THREE.DoubleSide })), nc); L.rd(2634, 2656, 730, 3290, F + 2084, F + 2112, 6, L.woodDH); L.fringeLine([2645, 734, F + 2086], [2645, 3286, F + 2086], 80, L.fringeM(C.terra)); });

  // ---- hai kệ dây treo so le trên tường đất nung
  const w = L.W('y', 3920, -1);
  L.group('Hai kệ dây treo, sách, gốm', () => { L.ropeShelf(3, 'y', 3920, -1, 2960, 3930, [1480, 1830, 2180], 2640, 200); L.ropeShelf(3, 'y', 3920, -1, 4060, 5130, [1640, 2010], 2640, 200); const q = (h, d = 0) => F + h + 26 + d;
    L.booksUp(w, 3040, 34, 180, q(1480), 12, 1); L.vase(3560, 3816, q(1480), 'round', 1, L.glaze(C.plum)); L.bowl(3760, 3816, q(1480), 78, L.glaze(C.must));
    K.lathe(3090, 3816, q(1830), [[0, 0], [56, 0], [72, 92], [66, 92], [60, 72], [0, 72]], L.chalk, 20); L.booksUp(w, 3300, 34, 180, q(1830), 9, 4); L.lantern(3640, 3816, q(1830), { h: 220, r: 54 }); L.vase(3800, 3816, q(1830), 'bottle', 0.85, L.glaze(C.cot));
    L.crate(3010, 3270, 3734, 3900, q(2180), q(2180) + 150, 1); L.vase(3420, 3816, q(2180), 'jug', 1, L.clay); L.booksUp(w, 3560, 34, 180, q(2180), 7, 2); K.lathe(3830, 3816, q(2180), [[0, 0], [48, 0], [62, 84], [56, 84], [52, 64], [0, 64]], L.glaze(C.must), 20);
    L.booksUp(w, 4130, 34, 180, q(1640), 8, 5); L.vase(4420, 3816, q(1640), 'round', 0.8, L.clay); L.frame(L.W('y', 3906, -1), 0, 4640, q(1640) + 135, 210, 270, 'moth', 'light', { fw: 14 }); L.vase(4850, 3816, q(1640), 'bottle', 1, L.glaze(C.plum)); L.bowl(5010, 3816, q(1640), 66, L.chalk);
    K.lathe(4140, 3816, q(2010), [[0, 0], [56, 0], [74, 96], [68, 96], [60, 74], [0, 74]], L.glaze(C.cot), 20); L.crate(4300, 4600, 3734, 3900, q(2010), q(2010) + 150, 3); L.booksUp(w, 4660, 34, 180, q(2010), 9, 0); K.lathe(5040, 3816, q(2010), [[0, 0], [50, 0], [66, 88], [60, 88], [54, 68], [0, 68]], L.glaze(C.plum), 20); });
  L.group('Dây leo trên kệ', () => { L.vines(3090, 3800, F + 1830 + 116, { n: 5, len: 560, r: 74, out: [-0.2, -1], leaf: 42 }); L.vines(3830, 3800, F + 2180 + 106, { n: 5, len: 640, r: 70, out: [0.2, -1], leaf: 40, hue: [0.2, 0.26], l: [0.34, 0.5] }); L.vines(4140, 3800, F + 2010 + 120, { n: 4, len: 400, r: 74, out: [0, -1], leaf: 42 }); L.vines(5040, 3800, F + 2010 + 110, { n: 6, len: 760, r: 72, out: [0.1, -1], leaf: 42 }); });
  { const o = []; L.dried(o, 3420, 3810, F + 2180 + 200, 180, 10, undefined, 0.35, [3.3, 6.1]); L.put(o); }

  // ---- bàn ván cũ trên hai mễ
  const DT = F + 753, DY0 = 3312; L.table(3950, 3612, 3, { w: 1400, d: 600, h: 750, leg: 'tres', name: 'Bàn ván cũ hai mễ 1 400 × 600 × 750' });
  K.item('Màn hình 27 inch, máng dây', () => { const SY = 3650, scr = once('scr', () => { const [c, g] = L.ctx(960, 540, '#ecd9bd'); g.fillStyle = C.must; g.beginPath(); g.arc(640, 190, 56, 0, 7); g.fill(); [['#dcb48f', 280, 46, 210], ['#c98a6a', 345, 52, 150], [C.terra, 420, 40, 230], [C.plum, 480, 22, 120]].forEach(([k, y, a, f], i) => { g.fillStyle = k; g.beginPath(); g.moveTo(0, 540); for (let x = 0; x <= 960; x += 8) g.lineTo(x, y + Math.sin(x / f + i * 2) * a); g.lineTo(960, 540); g.fill(); }); return new THREE.MeshBasicMaterial({ map: L.pic(c), color: '#d6d0c8' }); }); L.rd(3643, 4257, SY, SY + 24, DT + 132, DT + 494, 6, L.ink); const m = add(new THREE.PlaneGeometry(598 * S, 344 * S), scr, nc); m.rotation.y = PI; m.position.copy(V3([3950, SY - 1, DT + 314])); L.leg([3950, SY + 34, DT + 18], [3950, SY + 34, DT + 330], 16, 13, L.ink); L.rd(3810, 4090, SY - 60, SY + 110, DT, DT + 22, 8, L.woodDH); K.box(3480, 4420, 3740, 3850, DT - 150, DT - 146, L.woodD); K.box(3480, 4420, 3740, 3744, DT - 146, DT - 80, L.woodD); });
  K.item('Tấm lót nỉ, bàn phím, chuột, sổ', () => { L.rd(3500, 4400, DY0 + 36, DY0 + 300, DT, DT + 4, 1.8, L.linen('#d9b9a0', 14)); const y = DY0 + 90; L.rd(3700, 4060, y, y + 118, DT + 4, DT + 18, 5, L.chalk); for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) K.box(3712 + i * 24.4, 3732 + i * 24.4, y + 9 + r * 26, y + 30 + r * 26, DT + 18, DT + 21, L.paintF((i + r) % 9 === 4 ? C.terra : '#e6d9c2'), nc); L.ball(4160, y + 58, DT + 12, 32, L.chalk, [1, 1.75, 0.6]); L.rd(4430, 4590, DY0 + 100, DY0 + 310, DT, DT + 14, 3, L.paintF(C.must)); L.leg([4470, DY0 + 130, DT + 18], [4550, DY0 + 260, DT + 18], 4, 4, L.ink, 8); L.cup(4510, 3690, DT, L.glaze(C.plum)); K.lathe(3580, 3810, DT, [[0, 0], [36, 0], [40, 98], [36, 98], [34, 10], [0, 8]], L.clay, 20); for (const [a, b, q] of [[-10, 8, C.plum], [12, -6, C.cot], [4, 14, C.must]]) L.leg([3580 + a / 2, 3810 + b / 2, DT + 12], [3580 + a * 2, 3810 + b * 1.6, DT + 170], 3.4, 3.4, L.paintF(q), 6); });
  L.gooseLamp(3380, 3800, DT, -38, C.plum); K.rec('lv3', 'table', { x: 3500, y: 3620, txt: 'đèn cổ cong men mận 8 W 4 000 K' });
  L.group('2 đèn thả gốm trên bàn', () => { for (const x of [3560, 4340]) L.claylamp(x, 3470, F + 2060, { st: 3, r: 130, h: 150, mat: L.glaze(C.cot), top: CB }); }); for (const x of [3560, 4340]) K.rec('lv3', 'pendant', { x, y: 3470, txt: 'đèn thả gốm ngà Ø260 viền hạt, đáy +2 060, 9 W 4 000 K, CRI ≥ 90' });

  // ---- ghế công thái học vải mù tạt, tay gỗ
  K.contact(3, 3660, 4220, 2680, 3220, 0.28);
  K.item('Ghế công thái học 660 × 640 × 1 160', () => L.at(3930, 2950, F + 3, 16, () => { const m = L.paintF('#5b4636'), sf = L.linen(C.must, 16), bkm = cl('kilim', [C.terra, C.plum, C.must, '#8b5c49'], C.cot, 560); L.swivel(m, 410); L.rd(-90, 90, -130, 110, 400, 434, 12, m); L.rd(-246, 246, -228, 250, 432, 454, 9, m); L.rd(-245, 245, -225, 255, 448, 512, 30, sf);
    const bk = (u, v) => { const w = 218 - 34 * v * v - 14 * (1 - v), y = -250 - 62 * v + 31 * Math.sin(v * PI) + 46 * u * u; return [u * w, y, 545 + 520 * v]; }; L.grid(12, 14, (u, v) => [...bk(u * 2 - 1, v), u * 480, v * 560], bkm); const e = []; for (let k = 0; k <= 8; k++) e.push(bk(1, k / 8)); for (let k = 3; k >= -3; k--) e.push(bk(k / 4, 1)); for (let k = 8; k >= 0; k--) e.push(bk(-1, k / 8)); for (let k = -3; k <= 3; k++) e.push(bk(k / 4, 0)); K.tube(e, 13, L.wood, { seg: 70, closed: true }); L.rd(-150, 150, -264, -234, 640, 720, 14, sf); K.tube([[0, -120, 418], [0, -240, 432], [0, -302, 560], [0, -302, 740]], 17, m, { seg: 14 }); L.leg([0, -304, 1040], [0, -292, 1120], 8, 8, m); L.rd(-128, 128, -302, -262, 1090, 1186, 18, sf); for (const q of [-1, 1]) { K.tube([[q * 190, -30, 425], [q * 285, -30, 442], [q * 292, -30, 560], [q * 292, -30, 655]], 13, m, { seg: 12 }); L.rd(q * 292 - 40, q * 292 + 40, -140, 110, 655, 682, 12, L.woodD); } }));

  // ---- góc đọc: ghế thấp, đôn, đèn tua, thảm
  L.rug(3, 4170, 1780, 2150, 1380, 'kilim', { cs: [C.plum, C.terra, C.must, '#8b5c49'], bg: '#ead9ba', t: 9, name: 'Thảm kilim 2 150 × 1 380' });
  L.lounge(5276, 1820, 90, 3, { w: 1080, dp: 880, n: 1, lift: 12, mats: [L.linen('#ecdfc6', 15)], pipe: C.plum, name: 'Ghế đọc thấp 1 080 × 880', backs: z => { L.pillow(-130, -150, z + 230, 640, 500, 200, 1.2, L.linen(C.plum, 18), 0.04); L.pillow(270, -210, z + 190, 470, 440, 150, 1.1, cl('suzani', [C.terra, C.must, C.plum], C.cot, 430), -0.2, C.must); L.pillow(-200, -390, z + 130, 500, 290, 125, 0.95, cl('ikat', [C.terra, C.cot, C.plum], C.must, 300), 0.1, C.terra); } });
  L.pouf(4070, 1600, 3, { r: 230, h: 310, hex: C.must, hex2: '#bd8528', lift: 12 });
  L.drumTable(5060, 2590, 3, { r: 200, h: 420, name: 'Bàn trống khắc Ø400 × 420' });
  K.item('Sách, cốc góc đọc', () => { L.books(4960, 2500, F + 423, [[175, 128, 22, C.terra], [160, 120, 16, C.cot]]); L.cup(5130, 2670, F + 423, L.glaze(C.plum)); });
  L.floorLamp(5090, 3010, 3, { h: 1600, r: 195, sh: 210, hex: '#c97a55', kind: 'dome', trim: C.must, fr: 120, k: 0.38 }); K.rec('lv3', 'floor', { x: 5090, y: 3010, txt: 'đèn sàn chao lụa đất nung rủ tua, 9 W 2 700 K' });
  L.group('Tranh góc đọc', () => { L.gallery(3, 'x', 5294, -1, [[1500, 1560, 440, 580, 'pom', 'dark', { fw: 26 }], [1960, 1430, 320, 320, 'print', 'light', { fw: 14 }], [1960, 1790, 320, 260, 'dunes', 'gold', { mat: 16 }], [2300, 1600, 240, 320, 'shapes', 'plum', { fw: 14 }]]); const o = L.W('x', 5294, -1); L.hoop(o, F, 1420, 2010, 95, 1); L.hoop(o, F, 1690, 2040, 120, 2); L.hoop(o, F, 2290, 1900, 90, 0); });

  // ---- tường A: thảm dệt lớn làm phông họp, bình lau khô, macramé hẹp
  L.hang(3, 'y', 104, 1, 4080, 2270, 1760, 1180, 'kilim', { cs: ['#a9573a', C.plum, C.must, '#7b7a4a'], bg: '#eddcbf', fr: 130, frM: L.fringeM('#eddcbf') });
  L.macrame(3, 'y', 104, 1, 2900, 2230, 300, 1150, { kind: 'net', cut: 0.45, peg: 110, p: 26, br: 12 });
  K.contact(3, 2830, 3070, 260, 500, 0.4); K.item('Bình gốm sàn', () => L.vase(2950, 380, F + 3, 'floor', 1.05, L.glaze(C.plum))); L.pampas(2950, 380, F + 460, 1000, 8, { arc: [0.1, 2.7], lean: 0.26 });
  L.ac(3, 'y', 104, 1, 4200, 5000, 2400);
  { const z = L.pot(5060, 380, 3, { r: 150, h: 270, stand: 120, mat: L.clay }); K.plant(5060, 380, z, { h: 760, r: 190, n: 40, hue: [0.27, 0.35], l: [0.22, 0.4] }); }

  // ---- đèn, điện
  const DL = [[3150, 640, CB], [4100, 640, CB], [4900, 640, CB], [5780, 610, C3], [3950, 2750, CB]]; L.downs(DL); DL.forEach(([x, y], i) => K.rec('lv3', i === 1 ? 'spot' : 'dl', { x, y }));
  L.pendant(3650, 1750, F + 2270, { st: 3, top: CB, r: 280, h: 200, kind: 'cone', hex: C.must, trim: C.plum, fr: 140, k: 0.42, n: 10 }); K.rec('lv3', 'pendant', { x: 3650, y: 1750, txt: 'chao lụa mù tạt Ø560 rủ tua, đáy ≈ +2 130, 14 W 3 000 K' });
  K.glow('z', CB, -1, 2900, 4400, 1000, 2500, { type: 'pool', k: 0.22 }); K.glow('y', 200, 1, 3200, 4900, 900, 2350, { type: 'cone', k: 0.18, st: 3 }); K.glow('z', DT + 5, 1, 3270, 4640, 3320, 3880, { type: 'pool', k: 0.25, color: '#fff0dc' }); K.glow('y', 3914, -1, 3050, 4850, 800, 2300, { type: 'pool', k: 0.2, st: 3 }); K.glow('x', 5292, -1, 2500, 3520, 1000, 2250, { type: 'pool', k: 0.34, st: 3 });
  K.light(3650, 1750, C3 - 800, { color: '#ffe8cc', i: 1.25, d: 5 }); K.light(3950, 3300, F + 1950, { color: '#ffefda', i: 0.95, d: 3.6 }); K.light(4950, 2850, F + 1300, { color: '#ffdcae', i: 0.7, d: 3 }); K.light(5780, 660, F + 2150, { i: 0.5, d: 2.6 });
  const redo = (r, x0, x1, a, b, h0, h1, k, n) => { K.wipe(3, x0, x1, a, b, ['dien'], h0, h1); RC[r][k] -= n; };
  redo('lv3', 3300, 4600, 3870, 3925, 780, 920, 'so', 4); RC.lv3.tv -= 2; for (const x of [3440, 4460]) K.E.el('lv3', 3, 'y', 3916, -1, x, 850, 'so', 2, 146); K.E.el('lv3', 3, 'y', 3916, -1, 4300, 850, 'tv', 2);
  redo('lv3', 4500, 4700, 95, 120, 2200, 2400, 'hv', 1); K.E.el('lv3', 3, 'y', 104, 1, 5080, 2520, 'hv');
  redo('bc3', 2595, 2620, 3200, 3400, 1200, 1400, 'sw', 2); drop(o => o.r === 'bc3' && o.t === 'sw'); K.E.el('bc3', 3, 'x', 2604, 1, 3385, 1300, 'sw', 2);

  L.done();
  K.view(3, 'Bàn làm việc', 4060, 800, [3700, 3600, 1250]);
  K.view(3, 'Từ cửa ban công', 2820, 1050, [4950, 2750, 1050]);
  K.view(3, 'Phông họp trực tuyến', 3950, 3150, [3860, 100, 1330]);
  K.spec({ title: 'Hồ sơ · Phòng làm việc tầng 3', style: 'Xưởng nhỏ của người viết, người vẽ: tường đất nung, kệ dây treo đầy cây, bàn ván trên hai mễ; thảm kilim lớn làm phông họp và bớt vang.',
    palette: [['Trắng ngà vữa', C.wall, 'Ba mặt tường'], ['Đất nung vữa', '#c47e5e', 'Tường B sau bàn'], ['Gỗ cũ sáng', C.wood, 'Bàn, kệ, cửa, bệ ghế'], ['Ván cũ lệch tông', C.floor, 'Sàn'], ['Mù tạt', C.must, 'Chao đèn, nệm ghế làm việc, đôn'], ['Mận', C.plum, 'Gối, gốm, đèn bàn'], ['Vải mộc', C.cot, 'Dây kệ, macramé, rèm']],
    rows: [
      ['Mặt bằng', 'Phòng chữ L <b>11,28 m²</b>: phần chính x 2 600 → 5 298 và hốc vào x 5 298 → 6 250. Bàn tựa tường B, nhận sáng từ bên trái. Lối từ hốc vào phòng rộng ≥ 900.'],
      ['Sàn, len chân', 'Sàn gỗ kỹ thuật mặt ván cũ chạy liền vào hốc; nẹp gỗ 12 ở ngưỡng x 6 300. Len gỗ sáng 80 × 12.'],
      ['Tường', 'Trắng ngà #f4ecdf; tường B vữa khoáng đất nung #c47e5e xoa loang tay, phủ chống bụi. Phối theo mẫu.'],
      ['Trần, rèm', 'Mảng ván quét trắng 2 200 × 3 140 dày 18, nẹp gỗ. Khe rèm âm 150. Voan ngà hai bên, màn vải thô lọc nắng rộng 2 560 viền tua, hạ từ 14 giờ.'],
      ['Kệ dây treo', 'Hai kệ 970 và 1 070 × 200, 5 tầng từ +1 480 tới +2 206, dây bông Ø8 lõi thép, móc +2 640. Kệ hở, <b>không có tủ</b>. Tải ≤ 12 kg mỗi tầng, bắt vào tường gạch, buộc thêm một điểm chống đung đưa.'],
      ['Bàn', '<b>1 400 × 600 × 750</b>, x 3 250 → 4 650, mặt ván cũ phủ dầu cứng, hai mễ gỗ, máng dây 940. Mặt phải phẳng và khít để viết.'],
      ['Màn hình, ghế', 'Màn hình 27″ mép trên ≈ +1 250, vuông góc cửa kính nên ít loá. Ghế công thái học 660 × 640 × 1 160 bọc lại vải dệt: đỡ thắt lưng, tựa đầu, tay gỗ, bánh mềm.'],
      ['Góc đọc', 'Ghế thấp 1 080 × 880 bệ ván, ngồi cao ≈ 390; đôn da Ø460; bàn trống Ø400 × 420; đèn sàn chao tua; thảm kilim 2 150 × 1 380 có lót chống trượt.'],
      ['Phông họp', 'Thảm dệt 1 760 × 1 180 treo thanh gỗ, đỉnh +2 270, bình lau khô và macramé hẹp bên cạnh. Lót nỉ tiêu âm 9 sau thảm nếu hay họp.'],
      ['Cửa phòng', 'Lỗ 900 × 2 200 cuối hốc, cánh ván cũ khắc hoa 854, bản lề phía tường A, mở vào hốc, chặn ở ≈ 84°. Ron cao su, ron sập đáy.'],
      ['Đèn', '2 đèn gốm Ø260 9 W 4 000 K trên bàn, đèn cổ cong 8 W; mục tiêu <b>500 lux</b> mặt bàn. Đèn chao mù tạt 14 W, đèn sàn 9 W 2 700 K, 4 downlight + 1 spot 7 W 3 000 K. CRI ≥ 90, IP20.'],
      ['Điện, điều hoà', '2 ổ đôi + 1 ổ mạng +850 trên tường B. Điều hoà tường A tâm x 4 600, đáy +2 400; ổ điều hoà x 5 080. Công tắc ban công y 3 385.'],
      ['Bảo trì, chi phí', 'Hút bụi thảm, tua hằng tuần; tưới cây trên kệ bằng bình vòi dài, chậu có đĩa. Mức chi phí ước tính: trung bình; ưu tiên tiền cho ghế làm việc.'] ],
    note: 'Thảm, vải chỉ giảm vang trong phòng, không cách âm với đường phố; muốn giảm tiếng xe cần xử lý kính và ron cửa lùa. Chậu cây đặt lệch khỏi màn hình và ổ điện. Đo lại tại công trình trước khi đặt đồ.',
    replaces: ['Phòng làm việc tầng 3'] });
},
// ============================================================ 10 · WC, GIẶT, KHO, HÀNH LANG TẦNG 3 · gạch hoa in khuôn sau chậu, rèm vải thay cánh tủ, WC vàng mù tạt
'10': () => {
  cur = G[3]; LAYER = 'giat3';
  const st = 3, F = K.F(3), CLh = K.CL(3) - F, M = K.M, HD = 2180, cl = L.cloth, b = (x0, x1, y0, y1, h0, h1, m, o) => K.box(x0, x1, y0, y1, F + h0, F + h1, m, o), rb = (x0, x1, y0, y1, h0, h1, r, m) => L.rd(x0, x1, y0, y1, F + h0, F + h1, r, m);
  { const lit = o => !['sw', 'sw2'].includes(o.t); const nf = K.find(3, 6750, 6850, 90, 130, ['den']).length ? 1 : 0; K.wipe(3, 6350, 8000, 90, 1120, ['den']);
    let n = drop(o => o.r === 'hl3' && lit(o) && o.x > 6350 && o.x < 7950); if (drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 700)) { n++; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); }
    n += drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 2000); RC.hl3.den = Math.max(0, RC.hl3.den - n - nf);
    K.relight('gs3', 3, 5398, 8020, 1120, 3920);
    if (K.wipe(3, 8000, 8025, 3200, 3400, ['dien'])) RC.gs3.hv -= 2; if (K.wipe(3, 8000, 8025, 1550, 1750, ['dien'])) RC.gs3.so -= 2;
    if (K.wipe(3, 6395, 6420, 3600, 3800, ['dien'])) { RC.gs3.sw -= 1; drop(o => o.r === 'gs3' && o.t === 'sw' && o.c === 6400); }
    K.wipe(3, 5490, 6110, 2930, 2960, ['cua']); K.wipe(3, 6340, 6360, 3000, 3610, ['cua']); }
  K.E.el('gs3', 3, 'x', 8012, -1, 2820, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 3110, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 1450, 1120, 'so', 2, 146); K.E.el('gs3', 3, 'x', 6707, 1, 2370, 1330, 'sw', 1);
  cur = G[3]; LAYER = 'giat3';

  // ---- gạch: mù tạt men tay 65 × 200 dựng đứng (WC); ngà 100 × 100; hoa in khuôn 200 × 200 sau chậu
  const GR = '#d8c6a8', IV = '#f1e7d6', WY = L.zel('iv', 100, IV, GR, 1220, F), WX = L.zel('iv', 100, IV, GR, 5398, F), sk = { sy: 200, px: 72 }, MY = L.zel('ms', 66.7, '#d09a3c', '#efe0bf', 1220, F, [['#c08a2e', 0.2], ['#dcac55', 0.2]], sk), MX = L.zel('ms', 66.7, '#d09a3c', '#efe0bf', 5398, F, [['#c08a2e', 0.2], ['#dcac55', 0.2]], sk);
  const HOA = L.once('hoa', () => L.org(L.tileMap('hoa', 2, 2, 200, '#cdb99c', (g, x, y, w, h, i, j) => { const q = (i + j) % 2, bg = q ? '#74405a' : '#efe2cb', a = q ? '#efe2cb' : C.terra, d = q ? C.must : C.plum; g.fillStyle = bg; g.fillRect(x, y, w, h); L.flower(g, x + w / 2, y + h / 2, w * 0.3, [a, d, bg], 8); for (let k = 0; k < 4; k++) { const t = k * PI / 2 + PI / 4; L.drop(g, x + w / 2 + Math.cos(t) * w * 0.47, y + h / 2 + Math.sin(t) * w * 0.47, w * 0.13, t + PI / 2, d); L.dot(g, x + w / 2 + Math.cos(t - PI / 4) * w * 0.42, y + h / 2 + Math.sin(t - PI / 4) * w * 0.42, w * 0.035, a); } for (const [u, v] of [[0, 0], [w, 0], [w, h], [0, h]]) { L.dot(g, x + u, y + v, w * 0.12, d); L.dot(g, x + u, y + v, w * 0.06, bg); } }, { px: 224, rough: 0.35 }), 400, 400, 1230, F + 900));
  const clay = K.mineral('#dba98f');

  // ---- sàn, tường
  const fl = (x0, x1, y0, y1, m) => b(x0, x1, y0, y1, 0, 3, m, nc);
  K.on('san', () => K.item('Sàn khu giặt, WC', () => { fl(6350, 8120, 100, 1120, M.floorT1); fl(6300, 6350, 165, 1065, M.floorT1); fl(6699, 7400, 1120, 1220, M.floorWet); fl(6699, 8020, 1220, 3920, M.floorWet); fl(6400, 6699, 2995, 3920, M.floorWet); b(6699, 7400, 1115, 1125, 0, 5, L.woodD, nc);
    K.ext('y', [[5398, F], [5398, F + 3], [5480, F + 3], [6599, F + 19], [6599, F]], 1220, 2895, M.floorWet, [], nc); b(6595, 6703, 1395, 2094, 0, 24, MAT.stone, nc); b(5499, 6101, 2895, 3024, 1372, 1380, MAT.stone, nc); b(6296, 6404, 3015, 3595, 1072, 1080, MAT.stone, nc); }));
  const WXd = [[1395, 2094, 0, HD]], WW = [[5499, 6101, 1380, HD]], WK = [[3015, 3595, 1080, HD]], s = (...a) => K.skin(3, ...a), two = (f, c, d, a0, a1, m, holes = [], h = HD) => { s(f, c, d, a0, a1, 0, h, m, holes, 8); s(f, c, d, a0, a1, h, CLh, M.p1, holes); };
  L.walls(() => { s('y', 100, 1, 6350, 7920, 0, CLh, M.p1); s('y', 200, 1, 7920, 8120, 0, CLh, M.p1); }, true);
  L.walls(() => {
    s('x', 7920, -1, 100, 200, 0, CLh, M.p1); s('x', 6350, 1, 100, 1120, 0, CLh, M.p1, [[165, 1065, 0, HD]]); s('y', 1120, -1, 6350, 6699, 0, CLh, M.p1); s('y', 1120, -1, 7400, 8120, 0, CLh, M.p1); s('x', 7400, -1, 1116, 1224, 0, CLh, M.p1); b(8020, 8120, 1220, 1270, 0, CLh, M.p1, nc); s('x', 8120, 1, 1116, 1270, 0, CLh, M.p1);
    two('x', 5398, 1, 1220, 2895, MY); two('y', 1220, 1, 5398, 6599, MX); two('x', 6599, -1, 1220, 2895, WY, WXd); s('y', 2895, -1, 5398, 6599, 0, HD, WX, WW, 8); b(5398, 6599, 2785, 2895, HD, CLh, M.p1, nc);
    b(5402, 5880, 1228, 1322, 0, 1050, MX); b(5402, 5880, 1228, 1322, 1400, HD, MX); b(5402, 5450, 1228, 1322, 1050, 1400, MX); b(5830, 5880, 1228, 1322, 1050, 1400, MX); b(5450, 5830, 1228, 1234, 1050, 1400, WX); b(5402, 5880, 1224, 1322, HD, CLh, M.p1); b(5450, 5830, 1234, 1326, 1050, 1062, MAT.stone);
    two('x', 6699, 1, 1120, 2995, WY, WXd, 1200); two('y', 1220, 1, 7400, 8020, WX, [], 1200); s('x', 8020, -1, 1220, 3305, 0, 1870, HOA, [], 8); s('x', 8020, -1, 1220, 3305, 1870, CLh, M.p1); two('y', 2995, 1, 6400, 6707, WX, [], 1200);
    s('x', 6400, 1, 2995, 3920, 0, 1200, WY, [[3015, 3595, 1080, 1200]], 8); s('x', 6400, 1, 2995, 3920, 1200, CLh, M.p1, WK); two('y', 3920, -1, 6400, 7635, WX, [], 1200); b(7635, 8020, 3305, 3920, 0, CLh, M.p1, nc); two('x', 7635, -1, 3305, 3920, WY, [], 1200);
    for (const [p, q] of [[5499, 5503], [6097, 6101]]) b(p, q, 2888, 2999, 1380, HD, M.p2, nc); b(5499, 6101, 2888, 2999, HD - 4, HD, M.p2, nc); for (const [p, q] of [[3015, 3019], [3591, 3595]]) b(6296, 6407, p, q, 1080, HD, M.p2, nc); b(6296, 6407, 3015, 3595, HD - 4, HD, M.p2, nc);
    b(5398, 5500, 2995, 3920, 0, CLh, clay, nc); b(5500, 6300, 3820, 3920, 0, CLh, clay, nc); s('x', 6300, -1, 2995, 3820, 0, CLh, clay, WK); s('y', 2995, 1, 5500, 6300, 0, CLh, clay, WW);
    for (const [f, c, d, a0, a1] of [['x', 5500, 1, 3020, 3820], ['x', 6300, -1, 3020, 3820], ['y', 3020, 1, 5500, 6300], ['y', 3820, -1, 5500, 6300]]) { s(f, c, d, a0, a1, CLh - 12, 3380, clay); s(f, c, d, a0, a1, -520, 0, clay); } });
  L.skirting(3, [['y', 104, 1, 6370, 7916], ['x', 7916, -1, 104, 218], ['y', 204, 1, 7902, 8120], ['y', 1116, -1, 6370, 6650], ['y', 1116, -1, 7404, 8134], ['x', 8124, 1, 1102, 1270]]);
  K.item('Đĩa gốm trong giếng trời', () => { const o = L.W('y', 3816, -1); [[5720, 1350, 120, 0], [5960, 1530, 150, 1], [6160, 1320, 90, 2], [5740, 1700, 100, 3], [6150, 1800, 110, 0]].forEach(([a, h, r, k]) => L.hoop(o, F, a, h, r, k)); });

  // ---- cửa, cửa sổ
  K.on('cua', () => L.group('Cửa WC đất nung, hai cửa sổ khung gỗ', () => { L.frameX(3, 6599, 6699, 1395, 2094, HD, { z0: 24 }); L.leaf(6592, 1439, 3, 180, 648, 2124, { hex: '#b4694a', z: 32, name: 'Cửa WC 700 sơn đất nung, mở vào trong' });
    K.item('Khung gỗ ô vào khu giặt', () => { K.box(7382, 7400, 1104, 1236, F + 3, F + 2400, L.wood); K.box(6699, 6717, 1104, 1130, F + 3, F + 2400, L.wood); });
    K.item('Cửa sổ WC 602 × 800, kính mờ', () => { const m = L.wood, f = (a, c, h0, h1) => b(a, c, 2925, 2975, h0, h1, m); f(5503, 5538, 1380, 2176); f(6062, 6097, 1380, 2176); f(5538, 6062, 1380, 1415); f(5538, 6062, 2141, 2176); f(5538, 6062, 1700, 1725); b(5538, 6062, 2946, 2954, 1415, 1700, L.frost, nc); for (let i = 0; i < 4; i++) K.bar([5800, 2935, F + 1734 + i * 100], [5800, 2966, F + 1826 + i * 100], 520, 6, L.frost); });
    K.item('Cửa sổ kho 580 × 1 100, chớp kính', () => { const m = L.wood, f = (a, c, h0, h1) => b(6325, 6375, a, c, h0, h1, m); f(3019, 3054, 1080, 2176); f(3556, 3591, 1080, 2176); f(3054, 3556, 1080, 1115); f(3054, 3556, 2141, 2176); for (let i = 0; i < 10; i++) K.bar([6366, 3305, F + 1122 + i * 101], [6335, 3305, F + 1214 + i * 101], 500, 6, L.frost); }); }));

  // ---- WC
  L.toilet(3, 5408, 2500, 270); K.contact(3, 5460, 6000, 2390, 2610, 0.36, 14);
  L.shower(L.W('x', 5406, 1), 1700, F, { top: 2110, reach: 330 });
  L.group('Vách kính, tủ ván, khăn, đồ WC', () => {
    K.item('Tủ ván che máy nước nóng 715 × 330', () => { const w = L.W('x', 5406, 1); w.box(2066, 2781, 0, 306, F + 2062, F + CLh - 3, L.woodD); w.box(2062, 2785, 0, 332, F + 2042, F + 2062, L.woodH); L.door1(w, 2068, 2421, 306, 328, F + 2066, F + CLh - 8, 'slat', { side: 1, seed: 2, kz: F + 2150 }); L.door1(w, 2426, 2779, 306, 328, F + 2066, F + CLh - 8, 'slat', { side: -1, seed: 5, kz: F + 2150 }); });
    L.spray(L.W('x', 5406, 1), 2215, F, 660); L.paperRoll(L.W('y', 2887, -1), 6090, F, 770);
    K.item('Vách kính 520 × 2 000 khung đồng', () => { b(5410, 5926, 2061, 2067, 16, 2016, M.glassC, nc); for (const [p, q] of [[5406, 5422], [5914, 5930]]) b(p, q, 2055, 2073, 8, 2024, L.brass); for (const h of [4, 2008]) b(5422, 5914, 2055, 2073, h, h + 16, L.brass); });
    K.item('Rãnh thu nước 700 × 70', () => { b(5412, 5482, 1335, 2035, 3, 6, L.brass, nc); for (const x of [5424, 5464]) b(x, x + 6, 1345, 2025, 6, 7, L.ink, nc); });
    { const w = L.W('x', 6591, -1), P = L.hookRail(3, 'x', 6591, -1, 2170, 2750, 1660, 4); K.item('Khăn', () => { L.towel(w, P[0] + 20, F + 1640, 210, 700, cl('stripe', [C.terra, C.plum, C.must], '#f0e4cd', 260), { p: 36, fr: L.fringeM(C.cot) }); L.towel(w, P[2] + 30, F + 1640, 180, 540, L.linen(C.plum, 18), { p: 36, fr: L.fringeM(C.plum) }); }); }
    K.item('Đồ dùng trong WC', () => { for (const [x, h, m] of [[5530, 170, L.glaze(C.plum)], [5615, 170, L.chalk]]) { K.cyl(x, 1285, F + 1062, F + 1032 + h, 31, m, { seg: 16 }); K.cyl(x, 1285, F + 1032 + h, F + 1056 + h, 10, L.brass, { seg: 10 }); } rb(5700, 5780, 1255, 1310, 1062, 1086, 10, L.chalk); K.lathe(5640, 2912, F + 1380, [[0, 0], [38, 0], [46, 78], [41, 78], [38, 60], [0, 60]], L.clay, 18); });
    L.gallery(3, 'y', 2887, -1, [[6380, 1600, 240, 320, 'pressed', 'light', { mat: 14 }]]);
  });
  K.plant(5640, 2912, F + 1444, { h: 180, r: 100, kind: 'fine', n: 34 });
  K.on('tran', () => K.item('Quạt hút WC, giặt', () => { L.vent(5760, 1560, F + CLh, 120); L.vent(6980, 3560, F + CLh, 120); }));

  // ---- bàn giặt: khung gỗ cũ, rèm vải in, ngăn kéo; chậu sứ mặt lộ
  const X1 = 8010, HT = 900, SHZ = 1870, bp = cl('block', [C.plum, C.terra], '#f1e7d5', 260);
  L.group('Bàn giặt 1 265 × 590 × 900, rèm vải, chậu sứ', () => {
    K.item('Khung bàn giặt gỗ cũ', () => { for (const [y0, y1] of [[1345, 1395], [1690, 1726], [2234, 2270], [2560, 2610]]) for (const x of [7424, 7960]) L.rd(x, x + 50, y0, y1, F + 3, F + 866, 5, L.woodD); b(7430, X1, 1345, 2610, 130, 156, L.woodH); b(7424, 7450, 1395, 1690, 806, 866, L.woodH); const w = L.W('x', 7446, -1); for (const [p, q] of [[160, 392], [396, 628], [632, 862]]) { w.round(2272, 2558, 0, 22, F + p, F + q, 4, L.tone(p, 'h')); L.pull(w, 2415, F + (p + q) / 2, 22, C.must); } b(7446, X1, 2270, 2560, 160, 862, L.woodD);
      for (const [y0, y1] of [[1397, 1688], [1728, 2232]]) { const h = y0 > 1500 ? 628 : 800; L.grid(Math.round((y1 - y0) / 9), 4, (u, v) => [7436 + 12 * Math.sin(u * (y1 - y0) / 11) * (0.5 + 0.5 * (1 - v)), y0 + (y1 - y0) * u, F + 140 + (h - 140) * v, u * (y1 - y0) * 1.7, v * (h - 140)], bp); L.leg([7440, y0, F + h], [7440, y1, F + h], 6, 6, L.brass, 8); }
      const m = MAT.stone; b(7410, X1, 1335, 1726, 866, HT, m); b(7410, X1, 2234, 2620, 866, HT, m); b(7880, X1, 1726, 2234, 866, HT, m); });
    K.item('Chậu sứ mặt lộ 508 × 470 × 250', () => { const c = L.cer; rb(7396, 7424, 1728, 2232, 640, HT + 4, 10, c); b(7424, 7880, 1728, 1746, 640, HT, c); b(7424, 7880, 2214, 2232, 640, HT, c); b(7862, 7880, 1746, 2214, 640, HT, c); b(7424, 7862, 1746, 2214, 640, 664, c); K.cyl(7680, 1980, F + 664, F + 668, 40, L.brass, { seg: 18 }); });
    K.item('Vòi cổ cong đồng cổ', () => { K.cyl(7945, 1980, F + HT, F + HT + 12, 28, L.brass, { seg: 18 }); K.tube([[7945, 1980, F + 905], [7945, 1980, F + 1110], [7922, 1980, F + 1172], [7860, 1980, F + 1188], [7800, 1980, F + 1164], [7784, 1980, F + 1108]], 12, L.brass, { seg: 26 }); for (const s2 of [-1, 1]) { L.leg([7945, 1980, F + 945], [7945, 1980 + s2 * 58, F + 945], 9, 9, L.brass); L.ball(7945, 1980 + s2 * 64, F + 945, 15, L.cer); } });
    K.item('Kệ ván dài 1 374 × 220', () => { rb(7790, X1, 1232, 2606, SHZ, SHZ + 28, 6, L.woodH); for (const y of [1400, 1980, 2520]) { L.wire([[X1 - 6, y, F + SHZ - 170], [7900, y, F + SHZ - 120], [7840, y, F + SHZ - 10]], 8, L.brass, 10, 6); b(7830, X1, y - 9, y + 9, SHZ - 14, SHZ, L.brass); } L.folds(7812, 7992, 2385, 2600, F + SHZ + 28, [[44, L.linen(C.cot)], [44, L.linen(C.rose, 18)], [44, L.linen(C.must, 18)], [42, L.linen(C.cot)]]); K.lathe(7900, 2300, F + SHZ + 28, [[0, 0], [52, 0], [68, 104], [62, 104], [56, 84], [0, 84]], L.clay, 20); L.crate(7806, 7990, 1255, 1530, F + SHZ + 28, F + SHZ + 190, 1); for (const [y, r, h, m] of [[1610, 46, 130, L.glaze(C.plum)], [1720, 40, 100, L.glaze(C.must)], [1815, 42, 120, L.glaze(C.cot)]]) { K.cyl(7900, y, F + SHZ + 28, F + SHZ + 28 + h, r, m, { seg: 18 }); K.cyl(7900, y, F + SHZ + 28 + h, F + SHZ + 46 + h, r * 0.9, L.woodD, { seg: 18 }); } });
    K.item('Lọ bột giặt, khăn', () => { for (const [y, h, m] of [[2330, 190, L.glaze(C.cot)], [2428, 160, L.glaze(C.terra)]]) { K.cyl(7920, y, F + HT, F + HT + h, 43, m, { seg: 18 }); K.cyl(7920, y, F + HT + h, F + HT + h + 16, 45, L.woodD, { seg: 18 }); } K.cyl(7930, 1660, F + HT, F + HT + 130, 30, L.glaze(C.plum), { seg: 16 }); K.cyl(7930, 1660, F + HT + 130, F + HT + 162, 9, L.brass, { seg: 10 }); L.folds(7480, 7740, 1410, 1640, F + HT, [[36, L.linen(C.cot)], [34, L.linen(C.terra)], [34, L.linen(C.cot)]]); });
  });
  L.vines(7880, 2305, F + SHZ + 122, { n: 4, len: 420, r: 80, out: [-1, 0], leaf: 40 });
  L.mirror(3, 'x', 8012, -1, 1980, 1480, 225, { fr: 0, ring: 50 });
  // ---- tủ ôm máy
  L.group('Tủ gỗ ôm máy giặt, máy sấy 690 × 610', () => { const x0 = 7410, t = CLh - 4; b(x0, X1, 2622, 2640, 3, t, L.wood); b(x0, X1, 3285, 3303, 3, t, L.wood); b(7460, X1, 2640, 3285, 3, 60, L.woodD); b(x0, X1, 2640, 3285, 60, 76, L.woodH); b(x0, X1, 2640, 3285, 1804, 1826, L.woodH); b(7432, 7990, 2640, 3285, 1826, t, L.woodD); b(7985, X1 - 6, 2640, 3285, 76, 1804, L.woodD); b(7450, 7990, 2640, 2655, 76, 1804, L.woodD); b(7450, 7990, 3270, 3285, 76, 1804, L.woodD); const w = L.W('x', 7432, -1); L.door1(w, 2642, 2960, 0, 22, F + 1830, F + t - 6, 'carve', { side: 1, seed: 1, kz: F + 1930 }); L.door1(w, 2964, 3283, 0, 22, F + 1830, F + t - 6, 'carve', { side: -1, seed: 3, kz: F + 1930, knob: C.plum });
    const yc = 2963, v = L.W('x', 7424, -1), mach = (h, dry) => { rb(7424, 7985, yc - 299, yc + 299, h, h + 848, 10, L.chalk); v.disc(yc, F + h + 400, 226, 0, 22, L.brass, 36); v.disc(yc, F + h + 400, 206, 22, 32, L.chalk, 36); v.disc(yc, F + h + 400, 160, 32, 37, MAT.blackGlass, 36); v.disc(dry ? yc : yc + 80, F + h + 782, 31, 4, 24, L.woodD, 20); v.box(yc + 140, yc + 260, 4, 7, F + h + 762, F + h + 802, MAT.blackGlass); }; mach(77, false); mach(935, true); b(7440, 7980, yc - 290, yc + 290, 925, 935, L.woodD); });
  // ---- giàn phơi: 5 cành gỗ treo dây bông
  const hang = (x, y0, y1, h, l1, l2, m, ph = 0, fr) => { const f = (u, v) => { const q = v * (l1 + l2) - l1, d = Math.abs(q), sg = q < 0 ? -1 : 1, w = Math.min(1, d / 260), k = Math.min(1, d / 14); return [x + sg * k * 17 + Math.sin(u * 15 + ph + sg) * 11 * w, y0 + (y1 - y0) * (0.5 + (u - 0.5) * (1 - 0.05 * w)), F + h + 17 - Math.max(0, d - 8), u * (y1 - y0), q]; }; L.grid(20, 16, f, m); if (fr) { L.fringeLine([x - 17, y0 + 10, F + h + 25 - l1], [x - 17, y1 - 10, F + h + 25 - l1], 60, fr); } };
  K.item('Giàn phơi cành gỗ 1 300 × 460', () => { const h = 2470, y0 = 2140, y1 = 3440, P = [6860, 6975, 7090, 7205, 7320]; for (const x of P) L.leg([x, y0, F + h], [x, y1, F + h], 14, 14, L.tone(x, 'v')); for (const y of [y0 + 130, y1 - 130]) { L.leg([6840, y, F + h - 16], [7340, y, F + h - 16], 12, 12, L.woodD); for (const x of [6860, 7320]) L.leg([x, y, F + h], [7090, y, F + h + 210], 4, 4, L.linen(C.cot), 6); L.leg([7090, y, F + h + 210], [7090, y, F + CLh - 24], 4, 4, L.linen(C.cot), 6); L.ball(7090, y, F + h + 212, 15, L.linen(C.cot)); K.cyl(7090, y, F + CLh - 24, F + CLh, 34, L.woodD, { seg: 18 }); }
    hang(6975, 2380, 2830, h, 420, 360, cl('stripe', [C.must, C.terra, C.plum], '#f0e4cd', 300)); hang(7205, 2480, 2860, h, 300, 380, L.linen(C.terra, 16), 2, L.fringeM(C.terra)); hang(7090, 2990, 3270, h, 330, 280, cl('block', [C.plum], '#f1e7d5', 200), 4); });
  L.group('Chổi, phễu thu, nắp thăm', () => { const P = L.hookRail(3, 'x', 6707, 1, 2115, 2335, 1700, 3), w = L.W('x', 6707, 1), z = F; const a = P[2], c = P[0]; L.leg(w.pt(a, 62, z + 430), w.pt(a, 62, z + 1690), 12, 12, L.wood); w.round(a - 40, a + 40, 44, 82, z + 372, z + 432, 12, L.linen(C.terra)); K.lathe(...w.pt(a, 62, z + 130), [[56, 0], [46, 120], [30, 245], [0, 250]], L.paintF('#d3b06f', 1), 12); L.towel(w, c, z + 1690, 70, 420, L.linen(C.must, 16), { p: 40, fr: L.fringeM(C.must) }); L.leg(w.pt(P[1], 62, z + 1330), w.pt(P[1], 62, z + 1690), 9, 9, L.wood); w.round(P[1] - 36, P[1] + 36, 42, 78, z + 1240, z + 1335, 14, L.paintF('#d3b06f', 1));
    b(7000, 7120, 3470, 3590, 3, 6, L.brass, nc); for (let i = 0; i < 5; i++) b(7015, 7105, 3484 + i * 20, 3492 + i * 20, 6, 7, L.ink, nc); rb(7618, 7627, 3335, 3635, 400, 1000, 3, L.chalk); });
  // ---- kho: kệ ván cũ, giỏ thừng, thùng gỗ
  K.contact(3, 6412, 7600, 3646, 3911, 0.35); K.contact(3, 7430, 8010, 1350, 3300, 0.4);
  L.group('Kệ kho ván cũ 1 200 × 265 × 2 060', () => { const y0 = 3650, y1 = 3900; for (const x of [6426, 7012, 7598]) for (const y of [y0 + 16, y1 - 16]) L.rd(x - 16, x + 16, y - 16, y + 16, F + 3, F + 2060, 5, L.woodD); for (const [i, h] of [140, 570, 1000, 1430, 1860].entries()) for (const [k, y] of [y0 + 2, y0 + 126].entries()) L.rd(6430, 7594, y, y + 120, F + h, F + h + 24, 4, L.tone(i * 2 + k, 'h')); L.leg([6440, 3908, F + 300], [7584, 3908, F + 1300], 5, 5, L.brass, 6);
    const a = h => F + h + 24; L.crate(6460, 6720, 3664, 3888, a(140), a(140) + 250, 0); L.crate(6735, 6995, 3664, 3888, a(140), a(140) + 250, 3); L.crate(7050, 7310, 3664, 3888, a(1430), a(1430) + 200, 2); L.crate(6460, 6720, 3664, 3888, a(1860), a(1860) + 180, 4); for (const [x, h, hx] of [[7170, 140, C.terra], [7440, 140, C.plum], [6590, 1000, C.must], [7450, 1430, C.terra]]) L.basket(x, 3778, 3, { r: 112, h: 200, z0: a(h), hex: hx });
    for (const [x, h, l] of [[6460, 570, [C.cot, C.rose, C.cot, C.terra]], [6735, 570, [C.must, C.cot, C.plum]], [6740, 1000, [C.cot, C.plum, C.cot, C.rose]], [6460, 1430, [C.terra, C.cot, C.must]], [7060, 1860, [C.cot, C.rose, C.cot]]]) L.folds(x, x + 240, 3668, 3886, a(h), l.map(c => [54, L.linen(c, 16)])); for (const [x, H, m] of [[7090, 230, C.plum], [7185, 210, C.cot], [7275, 180, C.must], [7390, 220, C.terra], [7490, 160, C.cot]]) { K.cyl(x, 3780, a(1000), a(1000) + H, 40, L.glaze(m), { seg: 16 }); K.cyl(x, 3780, a(1000) + H, a(1000) + H + 16, 41, L.woodD, { seg: 16 }); } for (const [x, H, m] of [[7090, 200, C.cot], [7190, 240, C.terra], [7300, 160, C.plum]]) K.cyl(x, 3780, a(570), a(570) + H, 44, L.glaze(m), { seg: 16 }); L.vase(7450, 3780, a(570), 'round', 1.2, L.clay); L.vase(6860, 3780, a(1860), 'round', 1, L.glaze(C.must)); });
  K.contact(3, 6412, 6690, 3010, 3636, 0.3);
  L.cabinet(3, 'x', 6410, 1, 3006, 3636, 270, 90, 900, ['cloth', 'cloth'], { cloth: bp, feet: true, gap0: 0, name: 'Tủ thấp dưới cửa sổ 270 × 630 × 900' });
  K.item('Bàn là, giỏ kẹp', () => { const q = [[6500, 3080], [6610, 3080], [6612, 3150], [6585, 3250], [6555, 3305], [6525, 3250], [6498, 3150]], c = [6555, 3190]; K.ext('z', q, F + 900, F + 910, L.brass); K.ext('z', q.map(([x, y]) => [c[0] + (x - c[0]) * 0.9, c[1] + (y - c[1]) * 0.93]), F + 910, F + 950, L.glaze(C.plum)); L.wire([[6555, 3105, F + 944], [6555, 3100, F + 1004], [6555, 3150, F + 1020], [6555, 3210, F + 1004], [6555, 3240, F + 949]], 12, L.woodD, 14, 7); }); L.basket(6545, 3490, 3, { r: 84, h: 100, z0: F + 900, hex: C.must });
  // ---- hành lang
  L.hang(3, 'y', 104, 1, 7060, 2120, 620, 1150, 'kilim', { cs: [C.terra, C.must, C.plum, '#8b5c49'], fr: 120 });
  // ---- đèn
  const DL = [['hl3', 6780, 560, 'dl'], ['hl3', 7700, 560, 'dl'], ['gs3', 6080, 1740, 'ip'], ['gs3', 6080, 2480, 'ip'], ['gs3', 7080, 1620, 'ip'], ['gs3', 7330, 3480, 'ip']]; L.downs(DL.map(([, x, y]) => [x, y, F + CLh])); for (const [r, x, y, t] of DL) K.rec(r, t, { x, y });
  K.E.foot(3, 'y', 104, 1, 6800, F + 300); K.rec('hl3', 'strip', { x: 6800, y: 104, txt: 'đèn chân tường 1 W cảm biến, cao 300' });
  K.on('den', () => { b(7960, 7972, 1250, 2590, SHZ - 8, SHZ, M.lamp, nc); b(5420, 6580, 2790, 2800, HD - 3, HD, M.led, nc); }); K.rec('gs3', 'strip', { x: 7966, y: 1920, txt: 'dưới kệ, trên gương 1,3 m, 4 000 K, IP65' }); K.rec('gs3', 'strip', { x: 6000, y: 2795, txt: 'mép hộp trên cửa sổ WC 1,16 m, 2 700 K, IP65' });
  L.group('Đèn trong giếng trời', () => L.sconce(3, 'x', 5504, 1, 3420, 2250, { reach: 190, r: 90, hex: C.must })); K.rec('gs3', 'wall', { x: 5694, y: 3420, txt: 'đèn tường trong giếng trời, 5 W 2 700 K, IP65' });
  K.glow('x', 8010, -1, 1235, 2606, 900, SHZ, { k: 0.26, color: '#fff0d8', st }); K.glow('y', 2885, -1, 5410, 6590, 1250, HD, { k: 0.18, st }); K.glow('y', 3816, -1, 5505, 6295, 1200, 2800, { type: 'pool', k: 0.35, st }); K.glow('y', 104, 1, 6700, 7420, 900, CLh, { type: 'cone', k: 0.2, st });
  K.light(7150, 620, F + 2350, { i: 1.1, d: 4.4, color: '#ffe8cc' }); K.light(6080, 1950, F + 2350, { i: 1.2, d: 3.8, color: '#ffeed8' }); K.light(7080, 1900, F + 2250, { i: 1.15, d: 3.8, color: '#ffeed8' }); K.light(6980, 3150, F + 2000, { i: 0.9, d: 3, color: '#ffeed8' });

  L.done();
  K.view(3, 'Bàn giặt, gạch hoa', 6830, 2780, [7700, 1700, 1180]);
  K.view(3, 'WC tầng 3', 6460, 1560, [5620, 2560, 1110]);
  K.view(3, 'Kho kệ, máy giặt', 7180, 2260, [6990, 3800, 1000]);
  K.spec({ title: 'Hồ sơ · WC, giặt sấy, kho kệ tầng 3', style: 'Gạch hoa in khuôn mận – ngà sau chậu sứ, rèm vải thay cánh tủ, khăn phơi trên cành gỗ; WC một mảng gạch mù tạt dựng đứng.',
    palette: [['Trắng men ngà', IV, 'Gạch 100 × 100'], ['Mù tạt men tay', '#d09a3c', 'Tường sen và tường két WC'], ['Mận', '#74405a', 'Gạch hoa, khăn, lọ'], ['Đất nung', C.terra, 'Hoa văn, cửa WC'], ['Gỗ cũ sáng', C.wood, 'Kệ, khung bàn giặt, tủ máy'], ['Vữa hồng đất', '#dba98f', 'Vách giếng trời'], ['Đồng cổ', '#b98f4e', 'Vòi, sen']],
    rows: [
      ['Sàn', 'Lục giác 62 ngà mờ rải hoa, ron 2 (yêu cầu R10, chỗ tắm R11). WC dốc 1,5 % về rãnh 700 × 70 sát tường két; ngạch cửa 24. Khu giặt dốc về phễu 120 × 120 (x 7 060, y 3 530). Hành lang gạch vân gỗ xương cá.'],
      ['Tường', 'WC ốp tới 2 180: tường két và sen gạch men tay mù tạt 65 × 200 dựng đứng, mặt khác ngà 100 × 100. Khu giặt, kho ốp ngà cao 1 200. Sau chậu: gạch hoa 200 × 200 hai màu so le tới +1 870. Ron epoxy màu cát.'],
      ['Chống thấm, trần', 'Toàn bộ sàn WC, vén tường 2 000 chỗ tắm, 300 chỗ khác. Trần chống ẩm +2 870, hộp 110 trên cửa sổ WC che lanh tô và ống gió. 2 quạt hút thải ra ngoài mái.'],
      ['Bồn cầu', 'Một khối đặt sàn ≈ 390 × 700 × 745, nắp gỗ, két tựa tường x 5 398, tâm y 2 500, trước bồn còn ≈ 490. Kiểm tra tâm thoát sàn theo mã trước khi đổ sàn.'],
      ['Chỗ tắm', 'Sen cây đồng cổ y 1 700, đỉnh 2 110. Vách kính cường lực 8 mm 520 × 2 000 khung đồng tại y 2 060, lối qua ≈ 660. Hốc đồ 380 × 350.'],
      ['Cửa, cửa sổ', 'Cửa WC 700 × 2 100 lõi chống ẩm sơn đất nung, ô trên khắc hoa, bản lề phía y 1 395, mở vào trong. Cửa sổ WC 602 × 800, kho 580 × 1 100: khung nhôm vân gỗ, chớp kính mờ, khe mở ≤ 100.'],
      ['Bàn giặt', '1 285 × 600 × 900: khung gỗ phủ PU chống nước, 3 ngăn kéo, hai rèm vải in luồn thanh đồng (tháo giặt được). Chậu sứ mặt lộ 508 × 470, tâm y 1 980. Gương Ø550. Kệ ván sâu 220 ở +1 870. Lối đi trước bàn ≈ 690.'],
      ['Máy giặt + sấy', '2 máy 600 × 600 × 850 xếp chồng, tâm y 2 963, bộ gá đúng hãng, trong khung gỗ 690 × 600 × 2 870, hai cánh trên khắc hoa. Chừa khe thông gió theo hãng; nên dùng máy sấy bơm nhiệt.'],
      ['Giàn phơi', '5 cành gỗ 1 300 × 460 trên dây bông có lõi thép, treo cố định +2 470, tải ≤ 12 kg. Bắt vào khung xương gia cường; nếu cần hạ thấp thì thêm ròng rọc có khoá.'],
      ['Kho kệ', 'Kệ ván cũ 1 200 × 265 × 2 060, 5 tầng, neo tường chống đổ; thùng gỗ, giỏ thừng. Tủ thấp cánh vải 270 × 630 × 900. Nắp thăm hộp gen 300 × 600.'],
      ['Giếng trời', '800 × 800, thông tầng, không lối vào. Vách vữa hồng đất ngoài trời trên lớp chống thấm, 5 đĩa gốm bắt vít có keo.'],
      ['Nước nóng NL3', 'Bình ngang nhỏ trong tủ ván 715 × 330 trên bồn cầu, đáy +2 042, có khe thoáng, tháo được để bảo trì.'],
      ['Đèn, chi phí', '6 downlight 7 W 3 000 K, LED dưới kệ 4 000 K, LED mép hộp WC 2 700 K, đèn giếng IP65, đèn chân tường cảm biến. WC tối thiểu IP65 gần chỗ tắm. Giặt rèm vải 2 tháng/lần. Mức chi phí ước tính: trung bình.'] ],
    note: '<b>An toàn:</b> RCBO 30 mA riêng cho WC, NL3 và máy giặt sấy; nối đẳng thế; ổ gần chậu có nắp che. Kính các cửa sổ ra giếng dùng loại mờ. Rèm vải dưới chậu cách ống xả và van, để trống nắp thăm. Đo lại trước khi đặt đồ.' });
},
// ============================================================ 11 · PHÒNG NGỦ 3: khách, bố mẹ · yên: ngà, hồng đất nhạt, mật ong; vòng lông vải trên giường, đầu giường đan dây bông
'11': () => {
  cur = G[3]; LAYER = 'tang3';
  const st = 3, F = K.F(3), CL = K.CL(3), H = CL - F, M = K.M, WH = 1050, Y0 = 3816, cl = L.cloth, OL = '#a9803f', IV = '#f3e9d8';
  K.wipe(3, 11000, 13830, 100, 3920, ['tang3']); K.wipe(3, 11060, 11980, 225, 275, ['cua']); K.relight('pn3', 3, 11070, 13818, 100, 3920);
  // ---- vỏ: dưới vữa yến mạch, trên in hoa hồng đất rất nhạt
  K.floor(3, 11030, 13818, 100, 3920, M.floorOak); K.floor(3, 10992, 11030, 226, 1125, M.floorOak);
  const s = (...a) => K.skin(3, ...a), door = [226, 1125, 0, 2180], OAT = K.mineral('#d8c4a4'), FL = L.stamp('#e0b7a0', C.wall, 185);
  L.walls(() => { s('y', 100, 1, 11270, 13720, 0, H, M.p1); s('y', 200, 1, 11070, 11270, 0, H, M.p1); s('y', 200, 1, 13720, 13818, 0, H, M.p1); }, true);
  L.walls(() => { s('x', 11070, 1, 200, 1184, 0, H, M.p1, [door]); s('x', 11070, 1, 1184, 3820, WH, H, FL); s('x', 11070, 1, 1184, 3820, 0, WH, OAT); s('x', 11270, 1, 100, 204, 0, H, M.p1); s('x', 13720, -1, 104, 204, 0, H, M.p1); s('x', 13818, -1, 204, 1925, 0, H, M.p1, [[600, 1800, 870, 2170]]); s('y', 3820, -1, 11074, 11273, WH, H, FL); s('x', 11270, 1, 3817, 3916, WH, H, FL); s('y', 3920, -1, 11274, 13225, WH, H, FL); s('y', 3820, -1, 11074, 13216, 0, WH, OAT); });
  K.on('tuongngan', () => { const m = M.p1.clone(); m.shadowSide = THREE.FrontSide; K.box(13830, 13912, 120, 590, F, CL, m); });
  K.item('Gờ gỗ đầu giường', () => { L.rd(11070, 11106, 1184, 3790, F + WH, F + WH + 28, 6, L.woodLH); L.rd(11074, 13216, 3780, 3920, F + WH, F + WH + 28, 6, L.woodLH); });
  L.skirting(3, [['x', 11074, 1, 1184, 3816], ['y', Y0, -1, 11084, 13216], ['y', 104, 1, 11274, 13716], ['x', 11274, 1, 104, 214], ['y', 204, 1, 11130, 11288], ['x', 13814, -1, 204, 1925]]);
  L.bedDoor(3); L.winCasing(3, 870, 2170);
  K.wipe(3, 12600, 13150, 3780, 3920, ['dien'], 400, 1000); drop(o => o.r === 'pn3' && o.t === 'sw2' && o.f === 'y'); RC.pn3.sw -= 2; RC.pn3.so -= 2;
  K.E.el('pn3', 3, 'y', Y0, -1, 12660, 800, 'sw2', 2); K.E.el('pn3', 3, 'y', Y0, -1, 13060, 700, 'so', 2, 146);
  { const o = LREC.find(o => o.r === 'pn3' && o.f === 'x' && o.a === 3300); if (o) L.mv('pn3', 3, [11060, 11090, 3200, 3400], 850, o.t, o.n, ['x', 11074, 1, 3300, 850, o.t, o.n]); }

  // ---- giường: đầu giường khung gỗ đan dây bông chéo
  const bx = 11826, X = 724;
  L.bed(bx, 3806, 0, 3, { w: 1448, l: 2070, head: 'none', base: 250, seed: 1, sheet: '#f4ecde', quilt: cl('dash', ['#cf9078'], '#f1e6d2', 330), throwM: [L.linen('#cda868', 20), L.fringeM('#cda868')], name: 'Giường khách 1 448 × 2 070, mặt nệm +510', pillows: [
    [-335, -190, 208, 620, 440, 165, 1.1, '#f6efe2', 0.03], [335, -190, 208, 620, 440, 165, 1.1, '#f6efe2', -0.03], [-330, -340, 160, 640, 410, 160, 0.85, '#dfb39d', -0.05], [330, -340, 160, 640, 410, 160, 0.85, '#e8dabd', 0.05], [0, -500, 128, 560, 280, 125, 0.78, cl('block', [C.terra, OL], '#f3e9d8', 210), 0.04, OL]] });
  K.item('Đầu giường khung gỗ đan dây bông 1 448 × 1 120', () => { const y = 3786, z0 = F + 500, z1 = F + 1090, m = L.linen('#efe5d0'); for (const q of [-1, 1]) { K.lathe(bx + q * (X - 26), y, F + 3, [[0, 0], [22, 0], [26, 300], [30, 520], [20, 560], [28, 600], [28, 1040], [18, 1070], [32, 1100], [22, 1128], [0, 1132]], L.wood, 14); } for (const z of [z0, z1]) L.leg([bx - X + 26, y, z], [bx + X - 26, y, z], 19, 19, L.wood, 12); const a0 = bx - X + 60, a1 = bx + X - 60, n = 22, dz = z1 - z0; for (let i = 0; i <= n; i++) { const x = a0 + (a1 - a0) * i / n; for (const q of [-1, 1]) { const x2 = x + q * (a1 - a0) / n * 4; if (x2 < a0 - 1 || x2 > a1 + 1) { const k = ((q > 0 ? a1 : a0) - x) / (x2 - x); if (k > 0.05) L.leg([x, y - q * 5, z0], [x + (x2 - x) * k, y - q * 5, z0 + dz * k], 4.5, 4.5, m, 5); const e = q > 0 ? a0 : a1, kk = 1 - k; continue; } L.leg([x, y - q * 5, z0], [x2, y - q * 5, z1], 4.5, 4.5, m, 5); } L.ball(x, y - 18, z1, 11, m); L.ball(x, y - 18, z0, 11, m); } for (const q of [-1, 1]) for (let k = 1; k < 4; k++) { const x = q > 0 ? a0 : a1; L.leg([x, y + q * 5, z0 + dz * k / 4], [x + q * (a1 - a0) / n * (4 - k), y + q * 5, z1], 4.5, 4.5, m, 5); } });
  // vòng lông vải trên đầu giường
  K.item('Vòng lông vải Ø880, Ø440', () => { const o = L.W('y', 3916, -1); L.juju(o, F, bx - 120, 1850, 440); L.juju(o, F, bx + 540, 2130, 220, { hex: '#d9a78f', tip: '#b9705a', core: OL }); });
  L.group('Hai đèn đọc chao lụa', () => { for (const a of [11180, 12470]) L.sconce(3, 'y', 3916, -1, a, 1420, { reach: 165, r: 80, hex: '#e6c4a8', trim: OL, k: 0.5 }); }); for (const a of [11180, 12470]) K.rec('pn3', 'read', { f: 'y', c: 3916, a, h: 1420 });

  // ---- bàn trống khắc đầu giường
  L.drumTable(12860, 3560, 3, { r: 220, h: 540, name: 'Bàn trống khắc đầu giường Ø440 × 540' });
  L.tableLamp(12910, 3630, F + 543, { h: 420, r: 135, sh: 140, hex: '#e6c4a8', k: 0.5, trim: OL, body: L.clay }); K.rec('pn3', 'table', { x: 12910, y: 3630, txt: 'đèn đầu giường thân đất nung, chao vải tua, 6 W 2 700 K' });
  K.item('Sách, cốc, bình trên gờ', () => { const z = F + 543, g = F + WH + 28; L.books(12700, 3420, z, [[165, 122, 22, OL], [152, 115, 16, C.cot]]); L.vase(12760, 3856, g, 'jug', 0.95, L.chalk); L.vase(13080, 3856, g, 'round', 0.8, L.clay); L.candle(12960, 3856, g, 110); });
  { const o = []; L.dried(o, 12760, 3850, F + WH + 28 + 170, 330, 13, [[0.05, 0.38, 0.62], [0.12, 0.35, 0.66], [0.14, 0.24, 0.42]], 0.3, [3.4, 6]); L.put(o); }

  // ---- tủ áo: cánh lùa khung gỗ căng vải sọc nhạt
  K.contact(3, 13230, 13800, 1930, 3910, 0.36);
  K.item('Tủ áo cánh lùa căng vải in 1 995 × 600', () => { const top = CL - 3, fb = cl('stripe', ['#dfb39d', '#e7d9b8', '#cdbd92'], '#f3e9d8', 520); K.box(13268, 13816, 1947, 3818, F + 3, top, L.woodL); K.box(13268, 13718, 3818, 3916, F + 3, top, L.woodL); K.box(13218, 13816, 1925, 1947, F + 3, top, L.woodL); K.box(13218, 13268, 1947, 3916, top - 48, top, L.woodLH); K.box(13224, 13268, 1947, 3804, F + 3, F + 40, L.woodL);
    const lf = (x, a, c, ka) => { const z0 = F + 44, z1 = top - 52, t = 58, w = L.W('x', x, -1), mid = (a + c) / 2; w.box(a + 10, c - 10, -16, -8, z0 + 10, z1 - 10, fb); for (const [p, q] of [[a, a + t], [c - t, c], [mid - t / 2, mid + t / 2]]) w.box(p, q, -20, 0, z0, z1, L.wood); for (const [p, q] of [[z0, z0 + 90], [F + 760, F + 818], [z1 - 70, z1]]) for (const [m, n] of [[a + t, mid - t / 2], [mid + t / 2, c - t]]) w.box(m, n, -20, 0, p, q, L.woodH); for (const [m, n] of [[a + t, mid - t / 2], [mid + t / 2, c - t]]) w.box(m, n, -20, -6, z0 + 90, F + 760, L.woodL); L.pull(w, ka, F + 1080, 0, '#cf9078', 90); }; lf(13222, 1949, 2920, 1982); lf(13245, 2850, 3803, 3770); });

  // ---- bàn viết ván cũ chân tiện, ghế nệm hồng
  L.table(13562, 1066, 3, { w: 490, d: 1700, h: 750, name: 'Bàn viết ván cũ 1 700 × 490 × 750' });
  L.chair(13120, 1080, 262, 3, { hex: '#cf9078', cushion: L.linen('#dfb39d', 18), name: 'Ghế gỗ nệm hồng 440 × 480 × 820' });
  K.item('Đồ trên bàn viết', () => { const z = F + 753; L.vase(13700, 400, z, 'jug', 1.1, L.glaze('#cda868')); L.rd(13430, 13610, 960, 1190, z, z + 16, 3, L.paintF('#cf9078')); L.leg([13470, 1000, z + 20], [13560, 1130, z + 20], 4, 4, L.brass, 6); L.books(13640, 560, z, [[150, 190, 24, C.cot], [140, 180, 18, OL]]); L.rd(13640, 13780, 1690, 1850, z, z + 12, 5, L.woodDH); L.cup(13710, 1770, z + 12, L.clay); });
  { const o = []; L.dried(o, 13700, 400, F + 753 + 190, 360, 16, [[0.05, 0.38, 0.62], [0.12, 0.35, 0.66], [0.02, 0.35, 0.5]], 0.32); L.tuft(o, 13700, 400, F + 753 + 190, 300, 12, { w: 9, hue: [0.14, 0.2], l: [0.42, 0.56], r: 12 }); L.put(o); }
  L.gooseLamp(13690, 1500, F + 753, 35, '#cda868'); K.rec('pn3', 'table', { x: 13620, y: 1390, txt: 'đèn cổ cong men mật ong 7 W 3 000 K' });

  // ---- rèm vải hồng vén tua, voan lửng
  L.rod('y', 440, 1916, 13748, F + 2360, { stand: 64, wall: 1, rings: [[480, 840, 6], [1540, 1890, 6]] });
  K.item('Rèm vải hồng đất vén tua', () => { const m = L.linen('#deb7a2', 18); L.swag('y', 470, 880, 13748, F + 775, F + 2342, F + 1420, -1, { mat: m, amp: 24, n: 5, tie: OL }); L.swag('y', 1500, 1896, 13748, F + 775, F + 2342, F + 1420, 1, { mat: m, amp: 24, n: 5, tie: OL }); });
  K.item('Voan lửng', () => { L.curtain('y', 612, 1788, 13794, F + 884, F + 1500, { amp: 9, wl: 70 }); L.leg([13794, 600, F + 1504], [13794, 1800, F + 1504], 6, 6, L.brass, 8); });

  // ---- ghế băng để vali, ván móc
  L.bench(3, 'y', 104, 1, 12030, 12830, 390, { h: 450, cushion: cl('stripe', ['#cf9078', OL, C.must], '#efe2ca', 420, PI / 2), btn: OL });
  L.group('Ván móc, mũ, khăn', () => { const w = L.W('y', 104, 1), P = L.hookRail(3, 'y', 104, 1, 12030, 12830, 1700, 5), z = F + 1700, str = L.paintF('#dcbf8c', 1); const a = P[1]; L.leg(w.pt(a, 60, z - 110), w.pt(a, 70, z - 110), 165, 165, str, 32); L.leg(w.pt(a, 70, z - 110), w.pt(a, 148, z - 110), 88, 72, str, 24); L.leg(w.pt(a, 72, z - 110), w.pt(a, 90, z - 110), 91, 89, L.paintF(C.terra), 24); L.towel(w, P[3] - 20, z - 8, 210, 760, cl('dash', ['#cf9078'], '#f1e6d2', 330), { p: 50, fr: L.fringeM('#cf9078') }); });
  K.item('Chăn dự phòng, gối', () => { L.folds(12500, 12800, 150, 440, F + 452, [[54, L.linen('#cda868', 20)], [54, L.linen('#f1e6d2')], [52, L.linen('#dfb39d', 18)]]); L.pillow(12230, 270, F + 640, 400, 380, 130, -1.25, cl('suzani', ['#cf9078', C.must, OL], '#f3e9d8', 400), 0.08, OL); });
  L.basket(12250, 290, 3, { r: 125, h: 215, fill: L.linen('#e8dabd', 24), hex: '#cf9078' });
  L.gallery(3, 'y', 104, 1, [[13130, 1760, 260, 340, 'pressed', 'light', { mat: 18 }], [13130, 1360, 260, 340, 'dunes', 'light', { mat: 18 }]]);
  K.contact(3, 13020, 13220, 230, 430, 0.35); K.item('Bình gốm sàn', () => L.vase(13120, 330, F + 3, 'floor', 0.85, L.chalk)); L.pampas(13120, 330, F + 375, 640, 6, { arc: [0.2, 2.9], lean: 0.24 });
  L.ac(3, 'y', 104, 1, 12380, 13180, 2380);
  L.rug(3, 12390, 1290, 1560, 1040, 'persian', { cs: ['#cf9883', '#d0ab68', '#f3e8d4', '#c9a05a'], name: 'Thảm cũ hồng đất 1 560 × 1 040' });

  // ---- đèn
  L.pendant(12380, 1290, F + 2210, { st: 3, r: 270, h: 200, kind: 'drum', hex: '#ecd3b8', k: 0.5, trim: '#cf9078', fr: 150, name: 'Đèn thả chao vải trống Ø540, tua' }); K.rec('pn3', 'pendant', { x: 12380, y: 1290, txt: 'chao vải ngà hồng Ø540 rủ tua, đáy ≈ +2 060, 12 W 2 700 K' });
  const DL = [[11700, 640, CL], [12860, 2550, CL], [13420, 1010, CL]]; L.downs(DL); for (const [x, y] of DL) K.rec('pn3', 'dl', { x, y });
  K.E.foot(3, 'x', 11074, 1, 1450, F + 250); K.rec('pn3', 'strip', { x: 11074, y: 1450, txt: 'đèn ngủ cảm biến 1 W' });
  K.glow('z', CL, -1, 11650, 13110, 560, 2020, { type: 'pool', k: 0.2 }); K.glow('y', 3914, -1, 12450, 13215, WH + 28, 2000, { type: 'pool', k: 0.24, st }); K.glow('y', Y0, -1, 12560, 13216, 500, 1050, { type: 'pool', k: 0.35, st }); K.glow('z', F + 755, 1, 13330, 13800, 1130, 1680, { type: 'pool', k: 0.3, st, color: '#fff0dc' }); K.glow('y', 104, 1, 11980, 12880, 900, 2300, { type: 'cone', k: 0.16, st });
  K.light(12380, 1300, F + 1950, { i: 1.4, d: 5.4, color: '#ffe6c8' }); K.light(12880, 3480, F + 1050, { i: 0.75, d: 3 }); K.light(13540, 1380, F + 1080, { i: 0.45, d: 2, color: '#ffeacb' }); K.light(11950, 2900, F + 2150, { i: 1.1, d: 4, color: '#ffe6c8' });

  L.done();
  K.view(3, 'Nhìn về đầu giường', 12640, 820, [11980, 3700, 1060]);
  K.view(3, 'Bàn bên cửa sổ', 11650, 1500, [13700, 1050, 1150]);
  K.view(3, 'Ghế băng, cửa phòng', 12890, 2900, [12200, 100, 1100]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 3', style: 'Phòng khách ngủ và bố mẹ: phần dịu nhất của kiểu boho. Ngà, hồng đất nhạt, mật ong; vòng lông vải lớn và đầu giường đan dây bông.',
    palette: [['Trắng ngà vữa', C.wall, 'Ba mặt tường, trần'], ['Yến mạch', '#d8c4a4', 'Tường quanh giường tới +1 050'], ['Hoa in hồng', '#e0b7a0', 'Hoạ tiết phía trên đầu giường'], ['Hồng đất', '#cf9078', 'Chỉ khâu chăn, nệm ghế, rèm'], ['Mật ong', '#cda868', 'Khăn phủ, đèn bàn, tua'], ['Gỗ cũ sáng', C.wood, 'Giường, tủ, bàn, cửa'], ['Vải ngà', '#f1e6d2', 'Chăn, ga, dây đan']],
    rows: [
      ['Sàn', 'Sàn gỗ kỹ thuật mặt ván cũ rộng 130 – 210, chạy dọc nhà; nẹp gỗ 12 ở ngưỡng cửa.'],
      ['Tường', 'Quanh giường: vữa khoáng yến mạch cao 1 050 lau được, trên là hoa búp in khuôn hồng nhạt bước 185. Mặt còn lại trắng ngà. Phối theo mẫu.'],
      ['Gờ đầu giường', 'Gỗ 28, mặt +1 078, tận dụng hốc 100 giữa hai cột, để bình và nến LED phía ngoài giường.'],
      ['Vòng lông vải', 'Ø880 và Ø440, sợi vải hoặc lông nhân tạo chống cháy, nặng ≈ 1,5 kg và 0,5 kg, mỗi vòng hai điểm treo.'],
      ['Trần, len chân', 'Trần phẳng +2 870. Len gỗ sáng 80 × 12.'],
      ['Giường', 'Nệm 1 400 × 2 000 × 210, phủ bì 1 448 × 2 070, mặt nệm ≈ +510 cho người lớn tuổi dễ đứng dậy. Đầu giường 1 448 × 1 135, khung gỗ, dây bông Ø9 đan chéo; dây chùng thì siết lại được.'],
      ['Đầu giường', 'Bàn trống khắc Ø440 × 540. Đèn thân đất nung. Công tắc +800, ổ đôi +700 trong tầm tay.'],
      ['Tủ áo', '1 990 × 600, kịch trần. Hai cánh lùa khung gỗ, phần trên căng vải sọc nhạt, dưới ván phẳng; tay kéo có tua.'],
      ['Bàn, ghế', 'Bàn viết 1 700 × 490 × 750 chân tiện. Ghế gỗ nệm rời.'],
      ['Ghế băng, móc', 'Ghế 800 × 390 × 450 để vali, giỏ thừng bên dưới. Ván 5 móc ở +1 700.'],
      ['Rèm', 'Vải hồng đất lót cản sáng ≥ 90 %, vén tua hai bên trên thanh gỗ Ø26; voan lửng cao 616 che nửa dưới kính.'],
      ['Đèn', 'Đèn chao trống Ø540 12 W 2 700 K, đáy tua ≈ +2 060; 2 đèn đọc 3 W; đèn đầu giường 6 W; đèn bàn 7 W; 3 downlight 7 W 3 000 K; đèn ngủ cảm biến. CRI ≥ 90, IP20.'],
      ['Bảo trì, chi phí', 'Hút bụi vòng lông mỗi 2 tuần bằng máy sấy mát hoặc đầu chổi mềm. Mức chi phí ước tính: trung bình.'] ],
    note: 'Người hay dị ứng bụi: bỏ vòng lông vải và lau khô (pampas), thay bằng tranh vải phẳng. Cửa sổ bậu ≈ 870: kính dán an toàn và chốt giới hạn độ mở 100 mm.' });
},
};
})()
