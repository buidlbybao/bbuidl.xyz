// KIỂU 06 · KEM BO CONG, phần b: 06 khối WC tầng 2 + hành lang · 07 phòng ngủ 2 · 09 phòng làm việc · 10 WC, giặt, kho tầng 3 · 11 phòng ngủ 3
// Cử chỉ cong của từng khu: 06 cổng vòm · 07 đồi cát chạy quanh phòng · 09 bức tường lượn · 10 mặt trời mọc sau gương · 11 tường cuốn lên trần
(() => {
  const NC = { cast: false }, PI = Math.PI, memo = {}, one = (k, f) => memo[k] ??= f(), srt = (a, b) => a < b ? [a, b] : [b, a];
  // ---------------- vật liệu thêm (dựng khi cần)
  const kit = () => one('kit', () => { const t = K.tile({ w: 24, h: 145, joint: 2.5, base: '#d2b288', grout: '#ecdfc9', vary: 0.03, style: 'glaze', nx: 24, ny: 4, scale: 1.8, rough: 0.42 }); for (const q of [t.map, t.bumpMap]) q.offset.y = -((K.F(2) / 580) % 1); return t; });          // gạch que 24 × 145 mật ong nhạt
  const sq = () => one('sq', () => { const t = K.tile({ w: 100, h: 100, joint: 3, base: '#dcc7a5', grout: '#f0e6d5', vary: 0.028, style: 'glaze', nx: 8, ny: 8, scale: 1.5, rough: 0.4 }); for (const q of [t.map, t.bumpMap]) q.offset.y = -((K.F(3) / 800) % 1); return t; });     // gạch vuông 100 men sữa
  const cer = () => one('cer', () => { const c = K.M.ceramicW.clone(); c.side = THREE.DoubleSide; return c; });
  const rat = () => K.fabric('#c9a477', 16), glass = () => K.M.glassC, frost = () => one('frost', () => K.phy({ color: '#f3ebdc', roughness: 0.5, transparent: true, opacity: 0.8, depthWrite: false }));
  // ---------------- hình khối thêm (bản nhẹ của K.round, K.sphere)
  const rnd = (x0, x1, y0, y1, z0, z1, r, mat, opt, seg = 2) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, o = add(new RoundedBoxGeometry(a, b, c, seg, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); o.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(o); };
  const bead = (x, y, z, r, mat, sc = [1, 1, 1]) => { const o = add(new THREE.SphereGeometry(r * S, 12, 8), mat); o.position.copy(V3([x, y, z])); o.scale.set(sc[0], sc[2], sc[1]); return o; };
  // khung vòm / khung bo rộng w quanh lỗ, đùn c0 → c1. r = bán kính lỗ (bỏ trống = vòm tròn)
  const hoop = (f, a0, a1, z0, z1, w, c0, c1, mat, r, opt = NC) => { const L = STY.lib, o = L.arch(a0 - w, a1 + w, z0, z1 + w, r === undefined ? undefined : r + w), i = L.arch(a0, a1, z0, z1, r); return K.ext(f, [o[0], ...o.slice(2).reverse(), o[1], i[1], ...i.slice(2), i[0]], ...srt(c0, c1), mat, [], opt); };
  // vách kín khoét vòm chạm sàn / bệ: [b0, b1] × [z0, z1], vòm a0 → a1 đỉnh za
  const gate = (f, b0, b1, z0, z1, a0, a1, za, c0, c1, mat, r) => { const o = STY.lib.arch(a0, a1, z0, za, r); return K.ext(f, [[b0, z0], o[0], ...o.slice(2).reverse(), o[1], [b1, z0], [b1, z1], [b0, z1]].filter((p, i, l) => { const q = l[(i + 1) % l.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.1; }), ...srt(c0, c1), mat, [], NC); };
  const rrBox = (f, a0, a1, z0, z1, r) => STY.lib.rr(a0, a1, z0, z1, r, 8);
  // khung cửa sổ góc bo: mặt phẳng f, dày c0 → c1
  const winFrame = (f, a0, a1, z0, z1, c0, c1, mat, r = 110, w = 34) => K.ext(f, [[a0, z0], [a1, z0], [a1, z1], [a0, z1]], ...srt(c0, c1), mat, [f === 'x' ? rrBox(f, a0 + w, a1 - w, z0 + w, z1 - w, r).reverse() : rrBox(f, a0 + w, a1 - w, z0 + w, z1 - w, r)], NC);
  // dải sáng hắt lên trên một đường cong hở [[a, z]…]
  const grad = () => one('grad', () => { const c = K.cvs(4, 128), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 128); for (let i = 0; i <= 10; i++) q.addColorStop(i / 10, `rgba(255,255,255,${(1 - i / 10) ** 2})`); g.fillStyle = q; g.fillRect(0, 0, 4, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; });
  const crest = (f, c, d, pts, w, k = 0.32) => { const P = [], uv = [], ix = [], e = c + d * 6; pts.forEach(([a, z], i) => { const u = Math.min(1, i / 6, (pts.length - 1 - i) / 6); for (const [q, v] of [[z, 1], [z + w * (0.35 + 0.65 * u), 0]]) { P.push(...V3(f === 'y' ? [a, e, q] : f === 'x' ? [e, a, q] : [a, q, e]).toArray()); uv.push(0.5, v); } if (i) { const n = 2 * i; ix.push(n - 2, n - 1, n, n, n - 1, n + 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: grad(), color: '#ffcf94', transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); o.renderOrder = 3; o.userData.glow = k; K.on('den', () => cur.add(o)); return o; };
  // dải sáng rủ xuống (h < 0) hoặc hắt lên (h > 0) theo một đường mặt bằng [[x, y]…], chân sáng tại cao độ z
  const drape = (path, z, h, k = 0.32) => { const P = [], uv = [], ix = []; path.forEach(([x, y], i) => { P.push(...V3([x, y, z]).toArray(), ...V3([x, y, z + h]).toArray()); uv.push(0.5, 1, 0.5, 0); if (i) { const n = 2 * i; ix.push(n - 2, n - 1, n, n, n - 1, n + 1); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: grad(), color: '#ffcf94', transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); o.renderOrder = 3; o.userData.glow = k; K.on('den', () => cur.add(o)); return o; };
  // gương sỏi + quầng sáng đúng chiều méo của khung (L.mirror lật quầng ở mặt f 'x' d −1 và f 'y' d 1)
  const pebMirror = (f, c, d, a, st, { w, h, h0, code }) => { const L = STY.lib, z = K.F(st) + h0, s = (f === 'y') === (d < 0) ? 1 : -1; L.mirror(f, c, d, a, st, { w, h, h0, shape: 'pebble', led: false }); L.ringGlow(f, c, d, L.pebble(0, h / 2, w / 2, h / 2, { k: 0.1 }).map(p => [a + s * p[0], z + p[1]]), 190, { k: 0.4 }); K.rec(code, 'strip', { f, c, a, txt: 'sau gương, CRI ≥ 95' }); };
  // đường cong mềm qua các điểm [s, z]
  const wave = pts => { const n = pts.length, sl = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); }); return s => { let i = 0; while (i < n - 2 && s > pts[i + 1][0]) i++; const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], h = x1 - x0, t = Math.min(1, Math.max(0, (s - x0) / h)), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * sl[i] + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * h * sl[i + 1]; }; };
  const run = (a0, a1, fn, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [a, fn(a)]; });
  // ---------------- đồ thêm
  // cánh cửa sơn kem, ô vòm yến mạch viền sồi, tay gạt đồng; (x, y) = mép bản lề, cánh chạy theo hướng rot (0 = +x, 180 = −x, −90 = −y)
  const leaf = (x, y, rot, st, w, h, lift = 9) => { const L = STY.lib, m = L.m, M = K.M; return L.at(x, y, rot, st, () => K.item(`Cánh cửa ô vòm ${Math.round(w)} × ${Math.round(h)}`, () => { K.box(0, w, -19, 19, 0, h, m.lac); const a0 = 92, a1 = w - 92, r = (a1 - a0) / 2;
    for (const s of [-1, 1]) { K.ext('y', L.arch(a0, a1, 130, h - 130, r), ...srt(s * 19, s * 22), m.lacOat, [], NC); hoop('y', a0, a1, 130, h - 130, 9, s * 19, s * 25, M.oak);
      L.onWall('y', s * 19, s, w - 48, 1010, () => L.loft(L.rr(-21, 21, -78, 78, 20), L.soft(0, 7, 3, 1, 2), M.brass)); K.tube([[w - 48, s * 24, 1030], [w - 48, s * 62, 1030], [w - 62, s * 70, 1030], [w - 176, s * 70, 1030]], 9.5, M.brass, { seg: 10 }); bead(w - 178, s * 70, 1030, 10, M.brass); }
    for (const z of [230, 1040, h - 260]) K.cyl(-3, 0, z, z + 90, 7, M.brass, { seg: 10 }); }), lift); };
  // bồn cầu một khối đặt sàn 386 × 700 × 700, két bo tròn; to(u, v) → [x, y]: u ngang, v khoảng cách từ mặt tường
  const toilet = (st, to) => { const F = K.F(st), C = cer(), dk = STY.lib.m.gap; const loft = (secs, mat) => { const pos = [], idx = [], n = secs[0].length, N = secs.length, put = ([u, v, h]) => { const [x, y] = to(u, v); pos.push(...V3([x, y, F + h]).toArray()); }; secs.forEach(q => q.forEach(put)); for (let i = 0; i < N - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); }
      const q = secs[N - 1], o = N * n; q.forEach(put); put([q.reduce((s, p) => s + p[0], 0) / n, q.reduce((s, p) => s + p[1], 0) / n, q[0][2]]); for (let j = 0; j < n; j++) idx.push(o + j, o + n, o + (j + 1) % n); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return add(g, mat); };
    const egg = (w, v0, v1, h, wb = w * 0.82, n = 44) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI, c = Math.cos(a), q = Math.sin(a), vm = v0 + (v1 - v0) * 0.45; return q >= 0 ? [w * c, vm + (v1 - vm) * q, h] : [(wb + (w - wb) * (1 + q)) * Math.sign(c) * Math.abs(c) ** 0.5, vm + (vm - v0) * -(Math.abs(q) ** 0.72), h]; }), rr = (w, v0, v1, h, e = 78) => STY.lib.rr(-w, w, v0, v1, [e, e, 26, 26], 8).map(p => [...p, h]);
    K.item('Bồn cầu một khối đặt sàn', () => { loft([egg(122, 18, 600, 3), egg(128, 18, 612, 40), egg(140, 18, 632, 150), egg(162, 18, 668, 280), egg(180, 18, 693, 352), egg(184, 18, 698, 384), egg(178, 24, 692, 396)], C);
      loft([rr(150, 2, 184, 3), rr(158, 2, 184, 250), rr(180, 2, 186, 400), rr(188, 2, 184, 480), rr(190, 2, 180, 655)], C); loft([rr(184, 6, 174, 655, 72), rr(184, 6, 174, 660, 72)], dk); loft([rr(192, 0, 184, 660, 80), rr(193, 0, 185, 680, 80), rr(188, 4, 180, 694, 76), rr(176, 16, 168, 700, 66)], C);
      loft([egg(181, 206, 696, 398, 166), egg(182, 206, 697, 411, 166)], C); loft([egg(178, 210, 692, 414, 162), egg(182, 206, 697, 420, 166), egg(180, 208, 694, 434, 164), egg(162, 226, 674, 443, 146)], C); const [bx, by] = to(0, 92); K.cyl(bx, by, F + 700, F + 706, 27, K.M.brass); }); const [ax, ay] = to(-120, 60), [cx, cy] = to(120, 570); K.contact(st, ...srt(ax, cx), ...srt(ay, cy), 0.42, 12); };
  // chậu đặt bàn bo dày; k = tỉ lệ kéo dài theo y
  const basin = (x, y, z, r = 205, k = 1.2) => K.item(`Chậu gốm bo dày ${2 * r} × ${Math.round(2 * r * k)}`, () => { const q = r / 214, b = K.lathe(x, y, z, [[0, 0], [118, 0], [160, 10], [196, 44], [213, 92], [213, 116], [206, 130], [193, 132], [184, 122], [178, 92], [150, 44], [100, 26], [24, 20], [0, 20]].map(([a, h]) => [a * q, h * q]), cer(), 52); b.scale.z = k; K.cyl(x, y, z + 19, z + 23, 22, K.M.brass); });
  const basket = (x0, x1, y0, y1, z0, z1, mat = rat()) => { rnd(x0, x1, y0, y1, z0, z1, 34, mat); rnd(x0 - 4, x1 + 4, y0 - 4, y1 + 4, z1 - 26, z1 - 2, 11, STY.lib.m.lacOat, undefined, 1); };
  const fold = (x0, x1, y0, y1, z, n, ms, t = 44) => { for (let i = 0; i < n; i++) rnd(x0 + i * 2, x1 - i * 3, y0 + i * 2, y1 - i * 2, z + i * t, z + i * t + t - 2, t / 2.2, ms[i % ms.length], undefined, 1); };
  // khăn / vải treo trên thanh ngang chạy theo y tại (x, z): dài trước l1, sau l2
  const hang = (x, y0, y1, z, l1, l2, mat, ph = 0) => STY.lib.grid(12, 14, (u, v) => { const s = v * (l1 + l2) - l1, d = Math.abs(s), g = Math.sign(s), w = Math.min(1, d / 220), X = x + g * Math.min(1, d / 16) * 14 + Math.sin(u * 13 + ph + g) * 8 * w; return [X, y0 + (y1 - y0) * u, z + 13 - Math.max(0, d - 8), u * (y1 - y0), s]; }, mat);
  // ghế làm việc công thái học vỏ bouclé: đệm, lưng cong, tựa đầu, tay viên thuốc, đế 5 chấu
  const taskChair = (x, y, rot, st) => { const L = STY.lib, m = L.m, M = K.M, bend = (g, k) => { const o = g.children[0], p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i) / S; p.setY(i, p.getY(i) + k * X * X * S); } o.geometry.computeVertexNormals(); return g; }; K.contact(st, x - 240, x + 240, y - 240, y + 240, 0.36, 7);
    return L.at(x, y, rot, st, () => K.item('Ghế công thái học bouclé 640 × 640 × 1 180', () => { for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3, c = Math.cos(a), s = Math.sin(a); K.tube([[0, 0, 112], [c * 160, s * 160, 100], [c * 295, s * 295, 70]], 17, m.lacOat, { seg: 10 }); bead(c * 297, s * 297, 32, 31, m.gap); }
      K.cyl(0, 0, 92, 270, 30, m.lacOat); K.cyl(0, 0, 270, 400, 16, M.brass); rnd(-120, 120, -120, 130, 392, 420, 13, m.gap); L.loft(L.rr(-250, 250, -245, 225, [200, 200, 150, 150], 10), L.soft(412, 492, 40, 34), m.boucle, { crown: 14 });
      bend(L.puff(0, 262, 830, 480, 620, 96, m.boucle, { e: 0.6, tilt: 1.44 }), 0.0011); bend(L.puff(0, 232, 690, 330, 170, 84, m.caraF, { e: 0.7, tilt: 1.42 }), 0.0011); bend(L.puff(0, 300, 1130, 300, 150, 84, m.boucle, { e: 0.6, tilt: 1.4 }), 0.001); K.tube([[0, 60, 405], [0, 250, 415], [0, 332, 520], [0, 330, 800], [0, 342, 1110]], 17, m.lacOat, { seg: 28 });
      for (const s of [-1, 1]) { K.tube([[s * 180, 20, 405], [s * 288, 20, 425], [s * 296, 20, 540], [s * 296, 10, 655]], 13, m.lacOat, { seg: 18 }); rnd(s * 296 - 42, s * 296 + 42, -130, 130, 650, 684, 16, m.cara); } })); };
  // nguồn sáng: trắng kem (không vàng nâu) để cảnh đêm giữ được màu kem
  const lt = (x, y, z, i, d) => K.light(x, y, z, { i: i * 1.35, d: d * 1.25, color: '#ffe9cf' });
  // mặt điện: gỡ mặt điện cũ (tâm trong hộp) kèm bản ghi rồi đặt lại
  const mvEl = (r, st, box4, h0, h1, k, n, match, args) => { const pc = cur, l = LAYER; if (K.wipe(st, ...box4, ['dien'], h0, h1)) RC[r][k === 'sw2' ? 'sw' : k] -= n; if (match) for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === r && match(LREC[i])) LREC.splice(i, 1); if (args) K.E.el(r, st, ...args); cur = pc; LAYER = l; };
  const dots = (r, t, list) => { const M = K.M; K.on('den', () => K.item('Đèn âm trần viền kem', () => { for (const [x, y, z] of list) { K.cyl(x, y, z - 4, z, 48, M.p2, NC); K.cyl(x, y, z - 6, z - 3, 34, M.lamp, NC); } })); for (const [x, y, , txt] of list) K.rec(r, t, { x, y, ...(txt ? { txt } : {}) }); };
  const acUnit = (x0, x1, y0, y1, z0, z1, front) => K.item('Điều hoà treo tường bo tròn', () => { rnd(x0, x1, y0, y1, z0, z1, 60, STY.lib.m.lac); const e = front > 0 ? [y1 - 70, y1 - 8] : [y0 + 8, y0 + 70]; K.box(x0 + 60, x1 - 60, ...e, z0 - 4, z0 + 4, STY.lib.m.gap, NC); });

  // bản nhẹ của khối cầu, khối bo và lá cây cho cả đồ dựng từ L.* trong các khu này
  const lite = f => () => { const { sphere, round, lathe, tube, cyl } = K; K.sphere = bead; K.round = rnd; K.lathe = (x, y, z, p, q, seg = 32, o) => lathe(x, y, z, p, q, Math.round(seg * 0.72), o); K.tube = (p, r, q, o = {}) => tube(p, r, q, { ...o, seg: Math.max(2, Math.round((o.seg ?? 40) * 0.6)) }); K.cyl = (x, y, a, b, r, q, o = {}) => cyl(x, y, a, b, r, q, { seg: r < 60 ? 18 : 30, ...o }); try { f(); } finally { Object.assign(K, { sphere, round, lathe, tube, cyl }); } };
  const tree = (...a) => { const o = STY.lib.tree(...a); o.geometry = new THREE.SphereGeometry(0.5, 5, 3); return o; };
  const zones = {
  // ================================================================ 06 · KHỐI WC TẦNG 2 + HÀNH LANG: cổng vòm vào lavabo
  '06': () => {
    cur = G[2]; LAYER = 'tang2'; const L = STY.lib, m = L.m, M = K.M, F = K.F(2), FF = F + 3, CH = K.CL(2) - F, LC = CH - 120, nc = NC, KK = kit(), WC = L.plaster('#e6dac6'), GARD = L.plaster('#d8c29e');
    const mv = (r, t, n = 1) => { RC[r][t] -= n; };
    K.wipe(2, 5500, 6500, 1230, 2695, ['tang2', 'cua'], -200, 1300); K.wipe(2, 6600, 8020, 1230, 2695, ['tang2']); K.wipe(2, 5500, 8020, 2790, 3920, ['tang2']); K.wipe(2, 6600, 7400, 2690, 2790, ['cua']); K.wipe(2, 5590, 6210, 2700, 2790, ['cua']);
    K.relight('wc2', 2, 5500, 8020, 1230, 3920); K.wipe(2, 6350, 7950, 90, 1130, ['den']);
    { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) { const o = LREC[i]; if (o.r === 'hl2' && !['sw', 'sw2'].includes(o.t) && o.x < 7950) { LREC.splice(i, 1); n++; } } if (n) mv('hl2', 'den', n + 1); }
    if (K.wipe(2, 7250, 7350, 95, 125, ['dien'], 300, 400)) mv('hl2', 'so'); if (K.wipe(2, 8000, 8025, 3000, 3100, ['dien'], 1900, 2100)) mv('wc2', 'hv');
    if (K.wipe(2, 7550, 7650, 2675, 2700, ['dien'], 1200, 1400)) { mv('wc2', 'sw', 2); const i = LREC.findIndex(o => o.r === 'wc2' && o.t === 'sw' && o.c === 2695); if (i >= 0) LREC.splice(i, 1); }
    // ---- sàn
    
    K.on('san', () => K.item('sàn', () => { for (const [x0, x1, y0, y1, q] of [[6350, 8120, 100, 1130, M.floorT1], [6262, 6350, 220, 1040, M.floorT1], [6600, 8020, 1130, 2695, M.floorWet], [5500, 6600, 1230, 2695, M.floorWet]]) K.box(x0, x1, y0, y1, F, FF, q, nc); K.box(6612, 7388, 1127, 1133, F, F + 4.5, M.brass, nc); K.ext('x', [[2795, F], [2795, F + 19], [3825, F + 3], [3920, F + 3], [3920, F]], 6350, 8020, M.floorWet, [], nc); K.box(6649, 7349, 2695, 2797, F, F + 21, m.stone, nc); }).forEach(o => { delete o.userData.item; delete o.userData.name; }));
    // ---- tường
    K.skin(2, 'y', 100, 1, 6350, 7820, 0, CH, M.p1); K.skin(2, 'y', 200, 1, 7820, 8120, 0, CH, M.p1);
    L.skins(() => { const s = (...a) => K.skin(2, ...a), top = F + CH;
      s('x', 7820, -1, 100, 200, 0, CH, M.p1); s('x', 6350, 1, 100, 1130, 0, CH, M.p1, [[220, 1040, 0, 2180]]); s('y', 1130, -1, 6350, 6600, 0, CH, M.p1); s('y', 1130, -1, 7400, 8120, 0, CH, M.p1); K.box(8020, 8120, 1230, 1270, F - 20, top, M.p1, nc); s('x', 8120, 1, 1126, 1270, 0, CH, M.p1);
      s('x', 6600, 1, 1230, 2695, 0, CH, WC, [[1894, 2596, 0, 2180]]); s('y', 2695, -1, 6600, 7420, 0, CH, WC, [[6649, 7349, 0, 2180]]); s('y', 1230, 1, 7400, 8020, 0, CH, WC); s('x', 8020, -1, 1230, 2620, 0, CH, KK, [], 8);
      s('x', 5500, 1, 1230, 2695, 0, CH, WC); s('y', 1230, 1, 5560, 6440, 0, 2110, KK, [], 8); s('x', 6500, -1, 1230, 2695, 0, CH, WC, [[1894, 2596, 0, 2180]]); s('y', 2695, -1, 5500, 6500, 0, CH, WC, [[5600, 6200, 1380, 2180]]);
      s('y', 3920, -1, 6300, 7612, 0, CH, KK, [], 8); s('x', 8020, -1, 2795, 3375, 0, 2250, KK, [], 8); s('y', 2795, 1, 6300, 8020, 0, CH, WC, [[6649, 7349, 0, 2180]]); s('y', 2795, 1, 5500, 6300, 0, CH, GARD, [[5600, 6200, 1380, 2180]]); s('x', 5500, 1, 2795, 3820, 0, CH, GARD); s('y', 3920, -1, 5600, 6300, 0, CH, GARD);
      K.box(7612, 8020, 3375, 3920, F, top, WC, nc); K.box(7640, 8020, 3367, 3375, F, top, KK, nc); gate('x', 2799, 3375, F + 450, top, 2832, 3334, F + 2190, 7612, 7640, WC); K.box(7640, 8020, 2799, 3367, F + 2250, top, WC, nc);
      // cổng vòm vào lavabo, vòm cửa kính tắm, hốc vòm, hốc xí vòm
      gate('y', 6600, 7400, FF, top, 6601, 7399, F + 2420, 1126, 1234, M.p1); gate('y', 6649, 7349, F + 21, F + 2180, 6650, 7348, F + 2179, 2691, 2799, WC);
      K.ext('y', [[7420, F], [8020, F], [8020, top], [7420, top]], 2620, 2695, WC, [L.arch(7570, 7870, F + 760, F + 2180)], nc); K.box(7562, 7878, 2686, 2694, F + 752, F + 2188, GARD, nc);
      gate('y', 5504, 6496, FF, top, 5590, 6410, F + 2080, 1234, 1510, WC);
    });
    L.fillet(5504, 3916, 1, -1, 540, F, F + CH, { mat: GARD, skirt: false });
    // ---- trần
    K.on('tran', () => K.item('Trần hạ khu ướt', () => { for (const p of [[6600, 7880, 1230, 2695], [6340, 7612, 2795, 3780]]) K.box(...p, F + LC, F + CH - 1, M.p2, nc); }));
    K.on('den', () => K.item('LED khe trần, kệ tắm', () => { for (const h of [1350, 1700]) K.box(7990, 7998, 2805, 3360, F + h - 6, F + h, M.lamp, nc); K.box(7880, 7888, 1240, 2615, F + CH - 62, F + CH - 46, M.lamp, nc); K.box(6350, 7605, 3780, 3788, F + CH - 62, F + CH - 46, M.lamp, nc); }));
    // ---- khung, cửa, len
    K.item('Viền cổng vòm sồi', () => { hoop('y', 6613, 7387, FF, F + 2407, 13, 1108, 1246, M.oak); hoop('y', 6612, 7388, FF, F + 2408, 60, 1112, 1126, m.lacOat); });
    K.on('cua', () => { K.item('Khuôn, nẹp cửa WC và cửa sổ xí', () => {
      L.casing('x', 6496, -1, 1894, 2596, 2, 2160, { w0: 52, w1: 52 }); L.casing('x', 6604, 1, 1894, 2596, 2, 2160, { w0: 52, w1: 52 }); L.casing('x', 6354, 1, 220, 1040, 2, 2170, { w0: 58, w1: 58 });
      K.item('Khuôn cửa WC', () => { for (const [a, b] of [[1894, 1914], [2576, 2596]]) K.box(6496, 6604, a, b, FF, F + 2180, m.lacOat, nc); K.box(6496, 6604, 1914, 2576, F + 2160, F + 2180, m.lacOat, nc); }); 
      K.item('Cửa sổ xí góc bo 600 × 800', () => { const a = F + 1380, b = F + 2180; winFrame('y', 5600, 6200, a, b, 2716, 2774, M.oak, 150, 36); K.box(5630, 6170, 2742, 2748, a + 30, b - 30, M.glassC, nc); L.loft(L.rr(5570, 6230, 2660, 2716, [2, 2, 26, 26]), L.soft(a - 26, a + 2, 8, 6), m.stone); });
      }); leaf(6528, 2573, -90, 2, 656, 2145);
      K.item('Cửa kính tắm đỉnh vòm', () => { K.ext('y', L.arch(6658, 7340, F + 28, F + 2168, 341), 2741, 2749, M.glassC, [], nc); for (const h of [260, 980, 1700]) rnd(7282, 7347, 2732, 2758, F + h, F + h + 76, 10, M.brass); for (const y of [2708, 2782]) { K.tube([[6740, y, F + 830], [6740, y, F + 1270]], 11, M.brass, { seg: 4 }); for (const h of [830, 1270]) bead(6740, y, F + h, 11, M.brass); } for (const h of [900, 1200]) K.bar([6740, 2708, F + h], [6740, 2782, F + h], 12, 12, M.brass); }); });
    L.skirt([['y', 104, 1, 6354, 7820], ['x', 7816, -1, 116, 216], ['y', 204, 1, 7804, 8120], ['y', 1126, -1, 6354, 6540], ['y', 1126, -1, 7460, 8136], ['x', 8124, 1, 1126, 1268]], 2);
    K.on('tuongngan', () => K.item('Len chân terrazzo bo cổ ngỗng', () => { const s = (a, b, c, d) => K.box(a, b, c, d, FF, F + 63, M.floorWet, nc); s(6604, 6614, 1246, 1842); s(7349, 7420, 2681, 2691); s(5504, 5514, 1510, 2691); s(6486, 6496, 1510, 1842); s(5504, 6496, 2681, 2691); }));
    // ---- lavabo
    const VY = 2000, VT = FF + 760;
    L.pillCab('x', 8012, -1, 1246, 2608, 2, { depth: 590, h0: 390, h1: 760, r: 200, mat: M.oak, tt: 40, w: 38, name: 'Tủ lavabo treo đầu bo sóng tròn' });
    K.item('Phụ kiện lavabo và phòng xí', () => {
      K.item('Chậu, vòi, gốm và khăn khu lavabo', () => {
        basin(7730, VY, VT, 205, 1.2);
        K.item('Vòi chậu gắn tường', () => { L.onWall('x', 8012, -1, VY, F + 1040, () => L.loft(L.rr(-120, 120, -30, 30, 29), L.soft(0, 9, 4, 1, 2), M.brass)); K.tube([[8008, VY, F + 1040], [7900, VY, F + 1042], [7830, VY, F + 1034], [7812, VY, F + 1004]], 12, M.brass, { seg: 24 }); for (const s of [-1, 1]) { K.bar([8006, VY + s * 84, F + 1040], [7966, VY + s * 84, F + 1040], 16, 16, M.brass); bead(7958, VY + s * 84, F + 1040, 22, M.brass); } });
        K.item('Kệ và gốm trong hốc vòm', () => { K.box(7572, 7868, 2622, 2686, VT - 4, VT, m.stone, nc); for (const h of [1130, 1480, 1830]) L.loft(L.rr(7571, 7869, 2624, 2686, [2, 2, 22, 22]), L.soft(F + h, F + h + 20, 7, 7, 3), M.oakH); for (const [x, h0, h, k, q] of [[7645, 1150, 170, 'bottle', m.ceram], [7740, 1150, 96, 'moon', m.clay], [7730, 1500, 160, 'bottle', m.ceram], [7715, 1850, 100, 'moon', m.ceram]]) L.vase(x, 2654, F + h0, { h, kind: k, mat: q, sx: k === 'moon' ? 0.62 : 0.72 }); });
        K.item('Khay, lọ xà phòng', () => { L.tray2(7860, 2440, VT, { rx: 75, ry: 120 }); for (const [y, h, q] of [[2395, 128, m.ceram], [2478, 104, m.clay]]) { K.lathe(7866, y, VT + 9, [[0, 0], [30, 0], [34, 10], [34, h - 40], [24, h - 14], [11, h], [0, h]], q, 24); K.cyl(7866, y, VT + 9 + h, VT + 32 + h, 5, M.brass, { seg: 10 }); K.bar([7868, y, VT + 32 + h], [7832, y, VT + 30 + h], 8, 8, M.brass); } });
        K.item('Bình mặt trăng, cành bông', () => { L.vase(7850, 1560, VT, { h: 170 }); L.branches(7850, 1560, VT + 166, { h: 330, n: 4, sp: 0.36 }); });
        K.item('Giỏ bouclé đồ giặt', () => { K.lathe(7700, 1450, FF, [[0, 0], [140, 0], [168, 40], [176, 170], [160, 300], [150, 312], [138, 300], [0, 280]], m.boucleO, 32); K.cyl(7700, 1450, F + 282, F + 296, 136, m.linenW); });
        K.item('Thanh khăn 420', () => { for (const y of [1310, 1680]) K.bar([6604, y, F + 1090], [6664, y, F + 1090], 14, 14, M.brass); K.tube([[6664, 1290, F + 1090], [6664, 1700, F + 1090]], 9, M.brass, { seg: 4 }); hang(6664, 1345, 1635, F + 1090, 420, 520, m.linenC); });
      });
      K.item('Phụ kiện phòng xí', () => {
        K.item('Kệ đá trong hốc xí', () => L.loft(L.rr(5592, 6408, 1238, 1352, [2, 2, 40, 40]), L.soft(F + 1190, F + 1214, 8, 8, 3), m.stone)); K.item('Gốm trên kệ xí', () => { const z = F + 1214; L.vase(6280, 1296, z, { h: 170, kind: 'bottle' }); L.vase(5730, 1296, z, { h: 58, kind: 'cup', mat: m.clay }); });
        K.item('Cánh tủ máy nước nóng', () => { L.onWall('y', 1510, 1, 6000, F + 2250, () => { L.loft(L.rr(-404, 404, -4, 484, 74), [[0, 0], [0, 3]], m.gap); L.loft(L.rr(-400, 400, 0, 480, 70), L.soft(2, 16, 6, 2, 3), m.lac); }); for (let i = 0; i < 4; i++) rnd(5800, 6200, 1524, 1528, F + 2300 + i * 26, F + 2308 + i * 26, 3.5, m.gap, nc); });
        K.item('Lô giấy, vòi xịt', () => { K.bar([5504, 1700, F + 750], [5566, 1700, F + 750], 14, 14, M.brass); K.tube([[5566, 1692, F + 750], [5566, 1832, F + 750]], 8, M.brass, { seg: 4 }); const p = K.cyl(5566, 1768, F + 700, F + 800, 52, m.linenW); p.rotation.x = PI / 2; bead(5566, 1834, F + 750, 13, M.brass);
          K.cyl(6330, 1268, F + 600, F + 740, 12, M.brass, { r2: 17, seg: 14 }); bead(6330, 1246, F + 650, 20, M.brass); K.tube([[6330, 1268, F + 600], [6342, 1284, F + 430], [6375, 1278, F + 330], [6390, 1246, F + 420]], 5, M.brass, { seg: 24 }); });
        K.item('Ga thoát sàn xí', () => { rnd(5545, 5655, 2545, 2655, F + 1, F + 5, 1.8, M.brass, nc); for (let i = 0; i < 4; i++) K.box(5565, 5635, 2568 + i * 18, 2574 + i * 18, F + 5, F + 5.8, m.gap, nc); });
      });
    }).forEach(o => { delete o.userData.item; });
    pebMirror('x', 8012, -1, VY, 2, { w: 800, h: 960, h0: 1120, code: 'wc2' });
    L.cloud(7700, 1420, F + 1700, F + LC, { r: 105, code: 'wc2' });
    K.contact(2, 7540, 7860, 1290, 1610, 0.35);
    // ---- phòng xí: hốc vòm lát gạch que
    toilet(2, (u, v) => [6000 + u, 1240 + v]);
    L.ringGlow('y', 1238, 1, L.arch(5592, 6408, F + 1214, F + 2078), -240, { k: 0.4 }); K.rec('wc2', 'strip', { x: 6000, y: 1480, txt: 'mép hốc vòm xí 2,2 m, cảm biến, IP44' });
    // ---- tắm
    K.item('Sen, kính lửng, bệ ngồi hốc vòm', () => {
      K.item('Sen âm tường, bát Ø250', () => { K.tube([[7000, 3912, F + 2140], [7000, 3800, F + 2144], [7000, 3560, F + 2142]], 12, M.brass, { seg: 12 }); K.lathe(7000, 3560, F + 2090, [[0, 0], [118, 0], [125, 6], [121, 14], [40, 26], [18, 52], [0, 52]], M.brass, 44); K.cyl(7000, 3560, F + 2087, F + 2090, 108, m.gap, { seg: 40, cast: false });
        for (const [x, h, r] of [[7000, 2140, 34], [6935, 1050, 44], [7065, 1050, 44], [7260, 1720, 22], [7260, 1080, 22]]) L.onWall('y', 3912, -1, x, F + h, () => L.loft(L.circle(0, 0, r, 26), L.soft(0, r > 40 ? 26 : 10, 5, 1, 2), M.brass)); for (const x of [6935, 7065]) K.bar([x, 3884, F + 1050], [x + 26, 3878, F + 1074], 9, 9, M.brass);
        K.tube([[7260, 3872, F + 1050], [7260, 3872, F + 1750]], 9, M.brass, { seg: 4 }); for (const h of [1080, 1720]) K.bar([7260, 3910, F + h], [7260, 3872, F + h], 13, 13, M.brass); K.bar([7260, 3862, F + 1560], [7260, 3812, F + 1585], 18, 18, M.brass); K.tube([[7260, 3836, F + 1400], [7260, 3812, F + 1590]], 11, M.brass, { seg: 4 }); const h = K.cyl(7260, 3792, F + 1574, F + 1596, 54, M.brass); h.rotation.x = 0.9; K.tube([[7260, 3836, F + 1400], [7275, 3830, F + 1050], [7220, 3835, F + 780], [7120, 3860, F + 830], [7072, 3896, F + 1000]], 6, M.brass, { seg: 36 }); });
      K.item('Ga thoát dài 1 000', () => { K.box(6560, 7560, 3828, 3892, F + 3, F + 6, M.brass, nc); for (const y of [3834, 3882]) K.box(6568, 7552, y, y + 4, F + 6, F + 6.8, m.gap, nc); K.box(6568, 7552, 3838, 3882, F + 6, F + 7, M.floorWet, nc); });
      K.item('Bệ ngồi và kệ trong hốc vòm tắm', () => { K.box(7630, 8012, 2799, 3375, F, F + 410, KK, nc); L.loft(L.rr(7590, 8012, 2799, 3380, [2, 2, 2, 2]), L.soft(F + 408, F + 452, 14, 12), m.stone); for (const h of [1350, 1700]) L.loft(L.rr(7800, 8012, 2799, 3367, [2, 2, 70, 70]), L.soft(F + h, F + h + 24, 8, 8, 3), m.stone); for (const [y, h0, h, k, q] of [[2900, 1374, 200, 'bottle', m.clay], [3230, 1724, 130, 'moon', m.clay]]) L.vase(7920, y, F + h0, { h, kind: k, mat: q }); fold(7820, 7995, 2850, 3060, F + 1724, 3, [m.linenW], 36); });
      K.item('Nắp thăm hộp gen, cánh khoang máy nước nóng', () => { L.onWall('x', 7612, -1, 3650, F + 480, () => { L.loft(L.rr(-125, 125, -5, 485, 45), [[0, 0], [0, 2]], m.gap); L.loft(L.rr(-120, 120, 0, 480, 40), L.soft(2, 9, 3, 1, 2), m.lac); }); L.onWall('x', 7612, -1, 3083, F + 2300, () => { L.loft(L.rr(-245, 245, -5, 405, 65), [[0, 0], [0, 2]], m.gap); L.loft(L.rr(-240, 240, 0, 400, 60), L.soft(2, 14, 5, 1, 2), m.lac); }); });
      K.item('Gờ đá ngăn vườn 80', () => rnd(6300, 6360, 2799, 3912, F - 10, F + 80, 18, m.stone));
      K.item('Kính lửng góc bo 520 × 2 000', () => { const y0 = 3392, y1 = 3912, a = F + 82, b = F + 2080, r = 300, p = [[y1, a], [y1, b], [y0 + r, b]]; for (let i = 1; i <= 14; i++) { const t = i / 14 * PI / 2; p.push([y0 + r - r * Math.sin(t), b - r + r * Math.cos(t)]); } p.push([y0, a]); K.ext('x', p, 6326, 6336, M.glassC, [], nc); K.tube(p.slice(1).map(([y, z]) => [6331, y, z]), 5, M.brass, { seg: 60 }); K.box(6322, 6340, y0, y1, F + 78, F + 88, M.brass, nc); });
    });
    K.on('tran', () => K.item('Miệng hút gió tròn', () => { for (const [x, y, h] of [[5800, 2400, CH], [7440, 2950, LC]]) { K.cyl(x, y, F + h - 8, F + h, 105, M.p2, { seg: 26, cast: false }); K.cyl(x, y, F + h - 9, F + h - 8, 82, m.gap, { seg: 24, cast: false }); K.cyl(x, y, F + h - 14, F + h - 9, 68, M.p2, { seg: 24, cast: false }); } }));
    // ---- vườn giếng trời: sỏi kem, cây ô liu khô, bát gốm
    { const it = []; for (let i = 0; i < 62; i++) { const z = K.R(30, 54), x = K.R(5530, 6285), y = K.R(2825, 3890); if (Math.hypot(Math.min(0, x - 6044), Math.max(0, y - 3376)) > 520) continue; it.push({ p: [x, y, F + 48], s: [z * 1.3, z * 0.7, z], c: K.hsl(K.R(0.085, 0.115), K.R(0.18, 0.38), K.R(0.62, 0.88)) }); } K.inst(new THREE.SphereGeometry(1, 6, 4), K.std({ color: '#fff', roughness: 0.8 }), it, false); }
    tree(5870, 3380, 2, { h: 2150, r: 270, pot: 165, lift: 45 });
    K.item('Bát gốm và đá bước', () => { K.box(5504, 6300, 2799, 3914, F, F + 45, L.cement('#c9b490'), nc); K.lathe(5745, 3000, F + 45, [[0, 0], [70, 0], [120, 50], [140, 130], [134, 210], [118, 214], [116, 190], [0, 190]], m.clay, 36); K.cyl(5745, 3000, F + 225, F + 236, 116, m.dark); K.lathe(6130, 3190, F + 45, [[0, 0], [60, 0], [98, 40], [106, 100], [96, 150], [84, 150], [82, 130], [0, 130]], m.ceram, 32); L.loft(L.pebble(6090, 2930, 135, 95, { ph: 1 }), L.soft(F + 40, F + 74, 14, 6), m.stone); L.loft(L.pebble(6110, 3620, 120, 150, { ph: 3 }), L.soft(F + 40, F + 200, 60, 20), m.lacOat); for (const [x, y] of [[6150, 3420], [5690, 3560]]) { K.cyl(x, y, F + 45, F + 110, 26, M.brass); K.cyl(x, y, F + 108, F + 112, 20, M.lamp, nc); } });
    K.plant(5745, 3000, F + 235, { h: 420, r: 200, kind: 'fine', n: 17, hue: [0.14, 0.19], l: [0.34, 0.56] }); K.plant(6130, 3190, F + 185, { h: 240, r: 130, kind: 'fine', n: 15, hue: [0.14, 0.19], l: [0.38, 0.6] });
    // ---- hành lang: gương sỏi toàn thân đối diện cổng vòm
    pebMirror('y', 104, 1, 7000, 2, { w: 620, h: 1720, h0: 420, code: 'hl2' });
    // ---- đèn, điện
    dots('wc2', 'ip', [[6000, 2050, F + CH], [6980, 1950, F + LC], [6970, 3180, F + LC]]); K.E.dl('hl2', 2, 7000, 560); K.E.dl('hl2', 2, 7680, 660); K.E.foot(2, 'y', 104, 1, 7600, F + 260); K.rec('hl2', 'strip', { x: 7600, y: 100, txt: 'đèn chân tường 1 W, cảm biến' });
    K.rec('wc2', 'strip', { x: 7950, y: 1920, txt: 'khe trần sau lavabo 1,4 m, 2 700 K' }); K.rec('wc2', 'strip', { x: 6980, y: 3850, txt: 'khe trần mảng sen 1,25 m, IP65' }); K.rec('wc2', 'strip', { x: 7990, y: 3085, txt: 'dưới 2 tầng kệ đá 0,55 m × 2, 24 V, IP67' }); K.rec('wc2', 'spot', { x: 6150, y: 3420, txt: 'rọi cây 3 W, 3 000 K, IP67' }); K.rec('wc2', 'spot', { x: 5690, y: 3560, txt: 'rọi tường cong 3 W, 3 000 K, IP67' });
    K.E.el('hl2', 2, 'y', 104, 1, 7560, 350, 'so'); K.E.el('wc2', 2, 'x', 8020, -1, 3050, 2450, 'hv'); K.E.el('wc2', 2, 'y', 2620, -1, 7495, 1300, 'sw', 2); cur = G[2]; LAYER = 'tang2';
    const gl = (...a) => { a[7] = { st: 2, ...a[7] }; return K.glow(...a); };
    gl('x', 8012, -1, 1234, 2616, 1500, CH, { k: 0.3 }); gl('y', 3912, -1, 6304, 7610, 1000, CH, { k: 0.34 }); gl('x', 8012, -1, 2803, 3365, 900, 1350, { k: 0.4 });  
    { const p = [[5512, 2806], [5512, 3376]]; for (let i = 1; i <= 20; i++) { const t = i / 20 * PI / 2; p.push([5504 + 540 - 532 * Math.cos(t), 3376 + 532 * Math.sin(t)]); } p.push([6296, 3908]); drape(p, F + 46, 2200, 0.34); }
    lt(7350, 1900, F + 2050, 0.9, 3.2); lt(6950, 3250, F + 2300, 0.75, 2.6); lt(6060, 2250, F + 2250, 0.9, 3); lt(7150, 600, F + 2300, 0.7, 3);

    K.view(2, 'Lavabo gương sỏi', 6880, 1050, [7480, 2200, 1290]); K.view(2, 'Cổng vòm nhìn ra', 7000, 2560, [7020, 100, 1500]); K.view(2, 'Phòng tắm và vườn', 7560, 2880, [6480, 3560, 1250]);
    K.spec({ title: 'Hồ sơ · Khối WC và hành lang tầng 2', style: 'Đi qua một cổng vòm viền sồi vào spa màu sữa: gạch que mật ong, gương sỏi toả sáng, vườn giếng trời ôm trong bức tường cong.',
      palette: [['Kem', '#ebe1d1', 'Tường hành lang'], ['Vi xi măng sữa', '#e6dac6', 'Tường khu ướt'], ['Gạch que mật ong', '#d2b288', 'Sau chậu, mảng sen, hốc xí'], ['Cát ấm', '#d8c29e', 'Tường cong giếng trời, đáy hốc'], ['Sồi sáng', '#cfab7d', 'Tủ lavabo, viền cổng vòm'], ['Travertine kem', '#eee1cc', 'Mặt bàn, bệ ngồi, kệ'], ['Đồng sâm banh', '#c4a26c', 'Vòi, sen, bản lề']],
      rows: [
        ['Cổng vòm', 'Ô xây 800 giữ nguyên; thạch cao chống ẩm tạo đỉnh vòm R400 cao +2 420 (chân vòm +2 020). Viền sồi 13, thông thuỷ 774.'],
        ['Sàn', 'Terrazzo kem 300 × 300 nhám, yêu cầu R10, ô tắm R11. Khu tắm dốc 1,5 % về ga dài 1 000; ngưỡng cửa 20. Hành lang vi xi măng liền.'],
        ['Tường', 'Gạch que 24 × 145 xếp đứng, ron 2,5 màu sữa. Còn lại hệ vi xi măng chống thấm phủ PU mờ. Chống thấm liền cả phòng, vén tường ≥ 2 200, ngâm thử 48 giờ.'],
        ['Trần', 'Thạch cao chống ẩm +2 870; lavabo và khu tắm hạ còn 2 750, khe sáng 140 sát mảng gạch.'],
        ['Lavabo', 'Tủ treo sồi sóng tròn 1 362 × 590, hai góc trước bo R200, mặt đá +763, đáy +390. Chậu gốm bo dày 410 × 492. Vòi gắn tường +1 040. Gương sỏi 800 × 960 có quầng sáng. Lối trước tủ 820.'],
        ['Phòng xí', 'Bồn cầu <b>một khối đặt sàn</b> 386 × 700 × 700, tâm x 6 000, trong hốc vòm rộng 820 sâu 276, đỉnh +2 080. Trước bồn còn ≈ 755. Khoang máy nước nóng NL1 trên hốc, cánh tháo 800 × 480.'],
        ['Phòng tắm', 'Bát sen Ø250 cao 2 090, sen tay thanh trượt. Kính lửng 520 × 2 000 góc trên bo R300, lối vào vườn 590. Hốc vòm có bệ ngồi +450 và 2 kệ đá; NL2 ở khoang trên, cánh tháo 480 × 400.'],
        ['Cửa', 'Cửa WC 700 sơn kem ô vòm, mở vào phòng xí. Cửa kính tắm đỉnh vòm, 8 ly cường lực mài bo, mở vào phòng tắm; đo theo cổng sau khi hoàn thiện. Cửa sổ xí 600 × 800, khung góc bo, bậu +1 380.'],
        ['Vườn giếng trời', 'Góc bo R540 giấu cột trục 3. Sỏi kem dày 45, cây tán thưa ≈ 2,1 m, 2 bát gốm. Ga riêng Ø90 có rọ chắn lá; gờ đá 60 × 80 có lỗ tràn.'],
        ['Hành lang', 'Gương sỏi toàn thân 620 × 1 720 đối diện cổng vòm, có quầng sáng cảm biến. Lối đi còn ≥ 940. Ổ cắm x 7 560.'],
        ['Đèn', 'LED 24 V 2 700 K CRI ≥ 90 ở khe trần, gương, hốc vòm, kệ tắm; 3 đèn âm 7 W 3 000 K; đèn mây IP44; 2 đèn rọi cây 3 W IP67.'],
        ['Bảo trì, chi phí', 'Phủ lại PU 3–5 năm, chà ron gạch que mỗi tháng. Mức chi phí ước tính: trung bình – cao, phần lớn ở vòm, gạch que và kính bo.']],
      note: '<b>An toàn điện:</b> RCBO 30 mA riêng cho WC và từng máy nước nóng, nối đẳng thế. Trong phòng tắm tới cao 2 250 dùng thiết bị ≥ IPX5, đèn kệ 24 V SELV IP67, nguồn đặt ngoài. <b>Cần xác nhận:</b> tâm thoát bồn cầu (cách tường ≈ 300, theo mã mua), kích thước máy nước nóng so với khoang, ga vườn so với dầm.', replaces: ['Tầng 2 · phòng ngủ, WC'] });
  },

  // ================================================================ 07 · PHÒNG NGỦ 2 (người trẻ): đường đồi cát chạy quanh phòng
  '07': () => {
    cur = G[2]; LAYER = 'tang2'; const st = 2, L = STY.lib, m = L.m, M = K.M, F = K.F(2), FF = F + 3, CL = K.CL(2), DR = 90, H = CL - F, YB = 3816, nc = NC, honey = L.plaster('#cfae82'), oat = L.plaster('#dfcbaa');
    K.wipe(st, 11070, 13818, 100, 3920, ['tang2']); K.wipe(st, 11070, 11990, 200, 300, ['cua']); K.relight('pn2', st, 11070, 13818, 100, 3920);
    const Y1 = YB - 14, Y2 = YB - 28;                                                                       // mặt đồi sau, mặt đồi trước
    mvEl('pn2', st, [12650, 12800, 3880, 3920], -200, 3300, 'sw2', 2, o => o.t === 'sw2' && o.f === 'y' && o.a === 12750, ['y', Y2, -1, 12700, 760, 'sw2', 2]); mvEl('pn2', st, [12800, 13060, 3880, 3920], -200, 3300, 'so', 2, null, ['y', Y2, -1, 12960, 760, 'so', 2, 146]);
    mvEl('pn2', st, [11060, 11095, 3250, 3350], 800, 900, 'sw2', 2, o => o.t === 'sw2' && o.f === 'x', ['x', 11088, 1, 3300, 850, 'sw2', 2]);
    // ---- nền
    K.floor(st, 11070, 13818, 100, 3920, M.floorOak); K.floor(st, 10992, 11070, 226, 1125, M.floorOak, 3.4); K.on('san', () => K.box(10984, 10994, 226, 1125, F, F + 5, M.brass, nc));
    K.skin(st, 'y', 100, 1, 11270, 13720, 0, H, M.p1); K.skin(st, 'y', 200, 1, 11070, 11274, 0, H, M.p1); K.skin(st, 'y', 200, 1, 13716, 13818, 0, H, M.p1);
    L.skins(() => { const s = (...a) => K.skin(st, ...a); s('x', 11270, 1, 100, 200, 0, H, M.p1); s('x', 13720, -1, 100, 200, 0, H, M.p1); s('x', 11070, 1, 200, YB, 0, H, M.p1, [[226, 1125, 0, 2180]]); s('x', 13818, -1, 200, 1925, 0, H, M.p1, [[600, 1800, 880, 2180]]); K.box(11070, 13240, YB, 3916, F, CL, M.p1, nc); });
    // ---- đồi cát: hai lớp tấm cắt cong, chạy tường trục 5 → tường đầu giường → cánh tủ
    const A = wave([[0, 330], [800, 760], [1700, 1420], [2400, 1760], [3150, 1860], [3900, 1560], [4500, 1330], [5100, 1420], [5750, 1640], [6300, 1520], [6720, 1290]]), B = wave([[0, 160], [900, 420], [1800, 640], [2600, 1020], [3300, 1180], [4100, 1010], [4729, 900]]);
    const s5 = y => y - 1187, sB = x => 2629 + x - 11074, sW = y => 4729 + 3914 - y, poly = (a0, a1, fn, n) => [[a1, FF], [a0, FF], ...run(a0, a1, a => F + fn(a), n)];
    K.on('tuongngan', () => K.item('Đồi cát hai lớp', () => { K.ext('x', poly(1189, YB, y => A(s5(y))), 11074, 11081, honey, [], nc); K.ext('x', poly(1189, YB, y => B(s5(y))), 11081, 11088, oat, [], nc); K.ext('y', poly(11081, 13176, x => A(sB(x)), 34), Y1, YB, honey, [], nc); K.ext('y', poly(11088, 13176, x => B(sB(x)), 34), Y2, Y1, oat, [], nc); }).forEach(o => { delete o.userData.item; }));
    crest('y', YB, -1, run(11076, 13176, x => F + A(sB(x)) - 4), 420, 0.34); crest('x', 11074, 1, run(1189, YB, y => F + A(s5(y)) - 4), 380, 0.26); crest('y', Y1, -1, run(11088, 13176, x => F + B(sB(x)) - 4), 230, 0.2); K.rec('pn2', 'strip', { x: 12120, y: 3810, txt: 'giấu sau mép đồi cát 4,8 m, 24 V 2 700 K, dimmer' });
    // ---- trần hồ: vành hạ 90 khoét hình sỏi
    const hole = (i = 0) => L.pebble(12170, 1960, 830 + i, 1470 + i, { k: 0.1, ph: 2.1, n: 60 }), room = [[11070, 100], [13818, 100], [13818, 1925], [13174, 1925], [13174, 3920], [11070, 3920]];
    K.on('tran', () => K.item('Trần hạ khoét hình sỏi', () => { K.ext('z', room, CL - DR, CL - DR + 22, M.p2, [hole().reverse()], nc); K.ext('z', room, CL - DR + 22, CL - 1, M.p2, [hole(70).reverse()], nc); }));
    L.ringGlow('z', CL, -1, hole(66), -460, { k: 0.34 }); K.on('den', () => K.tube(hole(48).map(p => [...p, CL - DR + 28]), 6, M.led, { seg: 110, closed: true, cast: false })); K.rec('pn2', 'strip', { x: 12170, y: 1960, txt: 'khe hắt trần hình sỏi ≈ 7,6 m, dimmer' });
    L.skirt([['y', 104, 1, 11274, 13720], ['y', 204, 1, 11074, 11274], ['x', 13814, -1, 204, 1925]], st);
    // ---- cửa
    K.on('cua', () => { K.item('Khuôn cửa', () => { K.box(10970, 11074, 226, 238, F + 5, F + 2180, m.lacOat, nc); K.box(10970, 11074, 1113, 1125, F + 5, F + 2180, m.lacOat, nc); K.box(10970, 11074, 238, 1113, F + 2168, F + 2180, m.lacOat, nc); }); L.casing('x', 11074, 1, 226, 1125, st, 2170, { w0: 20, w1: 62 }); leaf(11100, 257, 0, st, 866, 2148); });
    // ---- giường, táp
    L.bed(11816, Y2, 0, st, { w: 1400, len: 2067, headW: 1446, headH: 930, headR: 300, base: m.boucleC, head: m.boucleC, throwM: m.linenO, p1: m.linenO, acc: m.boucle });
    L.pillCab('y', Y2, -1, 12610, 13110, st, { depth: 370, h0: 270, h1: 520, r: 150, mat: m.lac, top: M.oakH, tt: 26, knob: true, name: 'Táp treo đầu bo' }); K.contact(st, 12650, 13070, 3460, 3780, 0.26);
    L.cloud(12880, 3560, F + 1190, CL - DR, { r: 135, code: 'pn2' }); K.glow('y', Y2, -1, 12420, 13170, 760, 1700, { type: 'pool', k: 0.2, st });
    for (const x of [11300, 12330]) L.sconce('y', Y1, -1, x, st, 1300, { r: 46, code: 'pn2', k: 0.12 });
    // ---- tủ áo 2 cánh lùa: đồi cát sóng tròn chạy tiếp
    K.contact(st, 13220, 13800, 1935, 3900, 0.42, 6);
    K.item('Tủ áo lùa 1 995 × 600, đồi sóng tròn', () => { const top = CL - DR; K.box(13244, 13814, 1945, 3816, FF, top, m.gap); K.box(13244, 13716, 3816, 3916, FF, top, m.gap); rnd(13174, 13818, 1925, 1945, FF, top, 9, m.lac); K.box(13176, 13244, 1945, 3914, FF, F + 16, m.gap, nc); K.box(13190, 13244, 1945, 3914, top - 22, top, m.lac, nc);
      const door = (a, b, x) => { K.box(x, x + 16, a, b, F + 18, top - 6, m.lac); L.flute([[x, a + 2], [x, b - 2]], F + 20, F + 1000, { w: 34, dep: 9, mat: m.lacOat, side: -1, top: (X, y) => F + A(sW(y)), cast: false }); }; door(1947, 2962, 13186); door(2898, 3914, 13218);
      for (const [x, y] of [[13186, 2010], [13218, 3850]]) { L.onWall('x', x - 9, -1, y, F + 1000, () => { L.loft(L.rr(-20, 20, -150, 150, 19), [[0, 0], [0, 2]], M.brass); L.loft(L.rr(-13, 13, -143, 143, 12), [[0, 1.6], [0, 2.6]], m.dark); }); } });
    // ---- bàn học mép lượn + trụ sóng tròn
    K.contact(st, 13360, 13800, 200, 580, 0.42, 5); K.contact(st, 13560, 13720, 1690, 1850, 0.35, 5);
    K.item('Bàn học mép lượn 1 800 × 440–520', () => { const Z = F + 750, front = L.spline([[13330, 106], [13292, 420], [13352, 960], [13304, 1430], [13420, 1770], [13600, 1880], [13812, 1905]], { n: 46 }); L.loft([[13812, 206], [13714, 206], [13714, 106], ...front], L.soft(Z - 36, Z, 12, 10, 3), M.oakH);
      const q = L.rr(13376, 13792, 218, 566, 130, 10); L.loft(L.rr(13396, 13776, 236, 550, 112), [[0, FF], [0, F + 60]], m.dark); L.loft(q, [[-4, F + 58], [-4, Z - 34]], m.gap); for (let i = 0; i < 3; i++) L.flute([...q, q[0]].reverse(), F + 62 + i * 217, F + 274 + i * 217, { w: 32, dep: 12, mat: m.lac, side: -1 }); for (let i = 0; i < 3; i++) bead(13362, 392, F + 168 + i * 217, 15, M.brass);
      K.lathe(13640, 1770, FF, [[0, 0], [74, 0], [80, 14], [66, 300], [62, 520], [84, 712], [0, 712]], m.lac, 36); });
    L.chair(13010, 1090, 90, st, { swivel: true, mat: m.cara, back: m.cara, sh: 465 });
    L.mushroom(13660, 1690, F + 750, { r: 105, h: 290, code: 'pn2' }); K.glow('z', F + 751, 1, 13360, 13800, 1440, 1880, { type: 'pool', k: 0.32 });
    // ---- cửa sổ
    K.item('Bậu cửa sổ bo tròn', () => L.loft(L.rr(13770, 13862, 570, 1830, [2, 2, 40, 40]), L.soft(F + 872, F + 900, 9, 9, 3), m.stone));
    K.item('Rèm cuốn cản sáng + voan ngắn', () => { rnd(13752, 13812, 520, 1880, F + 2330, F + 2410, 28, m.lac); K.box(13786, 13789, 560, 1840, F + 1960, F + 2350, m.lacOat); rnd(13776, 13798, 560, 1840, F + 1940, F + 1964, 9, M.oakH); K.tube([[13784, 1200, F + 1942], [13784, 1200, F + 1890]], 1.5, m.gap, { seg: 2 }); bead(13784, 1200, F + 1880, 16, M.oak); for (const [a, b] of [[535, 760], [1640, 1865]]) L.curtain('y', 13756, a, b, F + 915, F + 2335, { amp: 18, wl: 56 }); });
    // ---- tường A: kệ viên thuốc, tranh, cây, đôn
    K.item('Kệ viên thuốc, sách, đồ học', () => {
      K.item('Kệ viên thuốc 740 × 520 × 190', () => { const o = L.rr(12965, 13705, F + 1300, F + 1820, 150, 10), i = L.rr(12989, 13681, F + 1324, F + 1796, 126, 10); K.ext('y', o, 104, 294, M.oak, [i]); K.ext('y', i, 104, 110, honey === null ? m.lac : m.lacOat, [], nc); K.box(12990, 13680, 110, 284, F + 1562, F + 1582, M.oakH); let x = 13090; for (const [w, h, c] of [[28, 190, 0], [22, 170, 1], [34, 200, 2], [24, 180, 0], [30, 196, 1]]) { K.box(x, x + w, 116, 250, F + 1324, F + 1324 + h, [m.lacOat, m.clay, m.ceram][c]); x += w + 1.5; } L.vase(13530, 200, F + 1324, { h: 180, mat: m.clay }); L.books(13400, 200, F + 1582, { n: 3, w: 200, d: 140 }); L.vase(13400, 200, F + 1648, { h: 46, kind: 'bowl', mat: m.clay });  });
      K.item('Sách, cốc trên táp', () => { const z = FF + 520; L.books(12730, 3600, z, { n: 3, w: 170, d: 130, rot: 0.2 }); L.vase(13010, 3580, z, { h: 84, kind: 'cup', mat: m.clay }); });
      K.item('Máy tính, sách, cốc bút', () => { const z = F + 750; L.loft(L.rr(13420, 13740, 760, 1390, 120), [[0, z], [0, z + 3]], m.linenO, nc); rnd(13450, 13665, 940, 1252, z + 4, z + 18, 6, m.ceram); K.box(13490, 13600, 960, 1232, z + 18, z + 19, m.gap, nc); K.bar([13668, 1096, z + 16], [13724, 1096, z + 214], 312, 7, m.ceram); K.bar([13663, 1096, z + 24], [13717, 1096, z + 207], 292, 4, m.tv); L.books(13600, 600, z, { n: 2, w: 200, d: 150, rot: 0.3 }); L.vase(13720, 330, z, { h: 110, kind: 'cup' }); for (const [a, b] of [[8, 10], [-10, 4]]) K.tube([[13720 + a, 330 + b, z + 14], [13720 + a * 2.2, 330 + b * 2.2, z + 170]], 3.4, a > 0 ? M.oak : m.clay, { seg: 2 }); });
    });
    acUnit(12890, 13700, 104, 300, F + 2245, F + 2530, 1);
    L.art('y', 104, 1, 12640, st, { w: 500, h: 700, h0: 1200, kind: 0 }); tree(12185, 310, st, { h: 1650, r: 175, pot: 120 }); L.pouf(12700, 350, st, { r: 195, h: 400, mat: m.boucle });
    L.rug(st, L.pebble(12330, 1560, 860, 640, { k: 0.12, ph: 0.4 }), { line: m.caraF });
    dots('pn2', 'dl', [[11750, 1000, CL], [12640, 1500, CL], [13480, 900, CL - DR, 'trên bàn học']]);
    lt(12200, 1900, CL - 300, 1.2, 5); lt(12880, 3400, F + 1290, 0.6, 3); lt(13380, 1150, F + 1250, 0.45, 2.6); lt(11820, 3500, F + 2050, 0.4, 3);

    K.view(st, 'Từ cửa vào', 11420, 640, [12420, 3300, 1120]); K.view(st, 'Bàn học mép lượn', 11560, 1500, [13700, 900, 1100]); K.view(st, 'Từ tủ áo ra cửa', 12850, 2350, [12250, 100, 1100]);
    K.spec({ title: 'Hồ sơ · Phòng ngủ 2', style: 'Phòng của người trẻ: một đường đồi cát chạy liền từ cửa, qua đầu giường, sang hết cánh tủ áo, dưới trần khoét hình viên sỏi.',
      palette: [['Kem', '#ebe1d1', 'Tường, cánh tủ, ngăn kéo'], ['Ngà trần', '#f5efe4', 'Trần khoét hình sỏi'], ['Mật ong', '#cfae82', 'Lớp đồi sau'], ['Cát sáng', '#dfcbaa', 'Lớp đồi trước'], ['Caramel', '#a67b56', 'Ghế da; giường bouclé #ae8662'], ['Sồi sáng', '#cfab7d', 'Bàn, kệ'], ['Vi xi măng ấm', '#d6c7ae', 'Sàn liền']],
      rows: [
        ['Sàn', 'Vi xi măng ấm dày 3 liền mạch, nẹp đồng 10 tại cửa. Thảm len hình sỏi 1 720 × 1 280.'],
        ['Tường đầu giường', 'Vách thạch cao dày 100 phẳng mặt cột B5, cao suốt. Hai lớp tấm sợi gỗ hoặc thạch cao 7–14 mm cắt CNC theo đường cong, đỉnh ≈ +1 860, LED giấu ở mép. In rập 1 : 1, dán thử trước khi cắt.'],
        ['Trần', 'Vành hạ 90 (còn 2 780) khoét hình sỏi ≈ 1 660 × 2 940, lòng trần 2 870, khe hắt quanh mép, có nắp thăm nguồn LED.'],
        ['Cửa', 'Cánh sơn kem ô vòm viền sồi, tay gạt đồng, nẹp bo góc 62; mở nép tường A.'],
        ['Giường', 'Nệm 1 400 × 2 000, khung và đầu giường bouclé caramel bo R300, cao 930, vỏ tháo giặt được.'],
        ['Táp', 'Treo 500 × 370, mặt +523, góc bo R150, 1 ngăn kéo. Công tắc và ổ đôi cao 760 ngay trên táp.'],
        ['Tủ áo', '1 995 × 600, cao 2 780, 2 cánh lùa sơn kem; nửa dưới ốp sóng tròn yến mạch, mép trên theo đường đồi. Tay nắm âm 300. Hai cánh phải ráp mẫu cùng nhau cho khớp đường cong.'],
        ['Bàn học', 'Mặt sồi mép lượn 1 800 × 440–520, cao 750. Trụ sóng tròn 3 ngăn kéo 416 × 348, chân trụ Ø160. Ghế xoay da caramel.'],
        ['Kệ, tranh', 'Kệ viên thuốc sồi 740 × 520 × 190 trên tường A; tranh giấy cắt 520 × 720.'],
        ['Rèm', 'Rèm cuốn cản sáng 1 280 trong hộp bo tròn, thêm voan ngắn hai bên; dây kéo có kẹp giữ an toàn trẻ em.'],
        ['Đèn', '3 downlight 7 W 3 000 K; LED 2 700 K dimmer ở trần và đồi cát; đèn mây trên táp; 2 đèn đọc 3 W; đèn nấm bàn 5 W. Cần thêm đèn bàn 4 000 K khi học lâu. CRI ≥ 90, IP20.'],
        ['Bảo trì, chi phí', 'Hút bụi rãnh sóng và bouclé 2 tuần/lần. Mức chi phí ước tính: trung bình – cao, phần lớn ở trần và tủ cắt cong.']],
      note: 'Bậu cửa sổ cao ≈ 880, bàn 750 ngay dưới: cần kính dán an toàn và chốt giới hạn độ mở 100 mm. Đặt gỗ gia cường trong vách tại chỗ treo táp, đèn đọc và kệ.' });
  },
  // ================================================================ 09 · PHÒNG LÀM VIỆC TẦNG 3: bức tường lượn sóng tròn ôm bàn làm việc và góc đọc
  '09': () => {
    cur = G[3]; LAYER = 'lamviec3'; const st = 3, L = STY.lib, m = L.m, M = K.M, F = K.F(3), FF = F + 3, C = K.CL(3), H = C - F, X0 = 2600, X1 = 5298, XR = 6250, YR = 1120, YA = 100, YB = 3920, nc = NC, felt = one('felt', () => { const c = K.cvs(256), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); K.speck(g, 256, 256, 9000, 0.12, 1, 2.2); return K.std({ color: '#d0b28a', roughness: 1, map: K.tx(c, 160) }); });
    K.wipe(3, 2600, 5300, 100, 3920, ['lamviec3']); K.relight('lv3', 3, 2600, 5300, 100, 3920);
    { const i = LREC.findIndex(o => o.r === 'hl3' && o.t === 'dl' && o.x === 5900 && o.y === 700); if (i >= 0) { LREC.splice(i, 1); RC.hl3.den--; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } }
    // ---- nền
    K.floor(3, X0, X1, YA, YB, M.floorOak); K.floor(3, 2570, X0, 755, 3265, M.floorOak); K.floor(3, X1, XR, YA, YR, M.floorOak); K.floor(3, XR, 6300, 165, 1065, M.floorOak); K.on('san', () => K.box(6297, 6303, 165, 1065, F, F + 5, M.brass, nc));
    K.skin(3, 'y', YA, 1, X0, 5300, 0, H, M.p1); K.skin(3, 'y', 200, 1, 5296, 5504, 0, H, M.p1); K.skin(3, 'y', YA, 1, 5500, XR, 0, H, M.p1);
    L.skins(() => { const s = (...a) => K.skin(3, ...a); s('x', X0, 1, YA, YB, 0, H, M.p1, [[755, 3265, 0, 2430]]); s('x', X1, -1, YR - 4, YB, 0, H, M.p1); s('x', 5300, -1, YA, 204, 0, H, M.p1); s('x', 5500, 1, YA, 204, 0, H, M.p1); s('y', YR, -1, X1, XR, 0, H, M.p1); s('x', XR, -1, YA, YR, 0, H, M.p1, [[165, 1065, 0, 2180]]); s('y', YB, -1, X0, X1, 0, H, M.p1); });
    // ---- tường lượn: góc bo R620, ốp nỉ sóng tròn cao 1 480, gờ sồi chạy theo đường cong
    const WY = YB - 4, WX = X1 - 4, R = 620, SH = F + 1480, YE = 2560;
    L.fillet(WX, WY, -1, -1, R, F, C, { skirt: false });
    const arcP = (o, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n * PI / 2; return [WX - R + (R - o) * Math.sin(t), WY - R + (R - o) * Math.cos(t)]; }), line = (o, x0 = X0 + 4, y1 = YE) => [[x0, WY - o], ...arcP(o), [WX - o, y1]];
    K.on('tuongngan', () => K.item('Vách nỉ tiêu âm sóng tròn, uốn theo tường', () => { L.flute(line(1), F + 74, SH, { w: 46, dep: 20, mat: felt, side: 1, cast: false }); K.ext('z', [...line(0), ...line(26).reverse()], FF, F + 74, m.lacOat, [], nc); }).forEach(o => { delete o.userData.item; }));
    K.item('Gờ kệ sồi lượn theo tường, sâu 170', () => { const e = line(0, 2820, YE - 20), i = line(172, 2820, YE - 20); i[0][0] += 60; i[i.length - 1][1] += 70; const pts = [...e, [WX - 60, YE - 20], [WX - 140, YE + 6], ...i.reverse(), [2836, WY - 130], [2820, WY - 70]]; L.loft(pts, L.soft(SH, SH + 34, 8, 8, 3), M.oakH); });
    K.on('den', () => K.item('LED dưới gờ lượn', () => { const p = line(40, 2860, YE + 20); K.tube(p.map(q => [...q, SH - 5]), 5, M.led, { seg: 80, cast: false }); })); K.rec('lv3', 'strip', { x: 4050, y: 3866, txt: 'dưới gờ kệ lượn, 4 m, 24 V 2 700 K' });
    drape(line(27, X0 + 190, YE + 10), SH - 2, -800, 0.42);
    L.skirt([['x', X1 - 4, -1, YR - 16, YE], ['x', X0 + 4, 1, 104, 752], ['x', X0 + 4, 1, 3268, 3890], ['y', 104, 1, X0, 5296], ['x', 5296, -1, 104, 216], ['y', 204, 1, 5284, 5516], ['x', 5504, 1, 104, 216], ['y', 104, 1, 5504, XR], ['y', YR - 4, -1, 5282, XR]], 3);
    // ---- đồ trên gờ
    K.item('Sách và gốm trên gờ', () => { const z = SH + 34; let x = 4420; for (const [w, h, c] of [[28, 220, 0], [24, 200, 1], [34, 235, 2], [26, 210, 0], [30, 225, 1], [22, 195, 2], [30, 215, 0]]) { K.box(x, x + w, 3768, 3904, z, z + h, [m.lacOat, m.clay, m.ceram][c]); x += w + 1.5; } L.vase(3010, 3835, z, { h: 260, kind: 'bottle' });  L.books(4120, 3830, z, { n: 3, w: 220, d: 140, rot: 0.08 }); L.vase(4120, 3830, z + 66, { h: 54, kind: 'bowl' }); L.vase(5060, 3540, z, { h: 190 }); L.branches(5060, 3540, z + 184, { h: 420, n: 6, sp: 0.4 }); L.vase(5215, 2960, z, { h: 120, mat: m.clay });  });
    // ---- bàn 1 400 × 600
    const DX0 = 3250, DX1 = 4650, DY0 = 3290, DY1 = 3890, DT = F + 750;
    K.contact(3, DX0 + 60, DX1 - 60, DY0 + 80, DY1, 0.34);
    K.item('Bàn sồi góc bo 1 400 × 600 × 750', () => { L.loft(L.rr(DX0, DX1, DY0, DY1, [30, 30, 250, 250], 12), L.soft(DT - 36, DT, 13, 11, 3), M.oakH); for (const s of [0, 1]) { const x0 = s ? DX1 - 330 : DX0 + 70, q = L.rr(x0, x0 + 260, DY0 + 110, DY1 - 60, 125, 12); L.loft(q, [[-8, FF], [-8, DT - 34]], m.gap); L.flute([...q, q[0]].reverse(), FF, DT - 34, { w: 33, dep: 13, mat: m.lac, side: -1 }); }
      rnd(3680, 4220, DY0 + 60, DY0 + 420, DT - 92, DT - 34, 14, m.lacOat); rnd(3890, 4010, DY0 + 50, DY0 + 64, DT - 70, DT - 56, 6, M.brass); rnd(3700, 4200, DY1 - 170, DY1 - 60, DT - 130, DT - 40, 16, m.lacOat); });
    K.item('Tấm lót nỉ bo tròn 900 × 380', () => L.loft(L.rr(3500, 4400, DY0 + 26, DY0 + 406, 120), [[0, DT], [0, DT + 4]], m.linenO, nc));
    K.item('Màn hình 27 inch trên tay đỡ', () => { const SY = 3640, az = DT + 300; K.cyl(3950, 3830, DT, DT + 14, 52, m.ceram); K.cyl(3950, 3830, DT + 14, az + 14, 17, m.ceram); K.bar([3950, 3830, az], [3950, SY + 40, az], 34, 34, m.ceram); rnd(3890, 4010, SY + 20, SY + 48, az - 55, az + 55, 13, m.ceram); rnd(3640, 4260, SY, SY + 26, DT + 122, DT + 490, 12, m.ceram);
      const c = K.cvs(960, 540), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 540); q.addColorStop(0, '#efe2cc'); q.addColorStop(1, '#dcc29a'); g.fillStyle = q; g.fillRect(0, 0, 960, 540); g.fillStyle = '#f8efdd'; g.beginPath(); g.arc(640, 210, 78, 0, 7); g.fill(); [['#d2b48b', 330, 46, 210], ['#bd9669', 405, 52, 170], ['#8f6a48', 478, 30, 230]].forEach(([k, y, a, f], i) => { g.fillStyle = k; g.beginPath(); g.moveTo(0, 540); for (let x = 0; x <= 960; x += 8) g.lineTo(x, y + Math.sin(x / f + i * 2) * a); g.lineTo(960, 540); g.fill(); });
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const p = add(new THREE.PlaneGeometry(596 * S, 344 * S), new THREE.MeshBasicMaterial({ map: t, color: '#c4c4c4' }), nc); p.rotation.y = PI; p.position.copy(V3([3950, SY - 1, DT + 306])); });
    K.item('Bàn phím, chuột, sổ, cốc', () => { const y = DY0 + 80; rnd(3700, 4060, y, y + 120, DT + 4, DT + 20, 7, m.ceram); K.inst(K.UNIT, m.lacOat, Array.from({ length: 45 }, (_, i) => ({ p: [3721 + (i % 15) * 22.7, y + 21 + Math.floor(i / 15) * 38, DT + 22], s: [19, 6, 30] })), false); bead(4150, y + 60, DT + 14, 32, m.ceram, [1, 1.7, 0.62]); rnd(4400, 4550, DY0 + 110, DY0 + 320, DT + 4, DT + 20, 5, m.clay); L.vase(4540, 3700, DT, { h: 92, kind: 'cup' }); L.vase(3420, 3500, DT, { h: 100, kind: 'cup', mat: m.clay }); for (const [a, b] of [[-10, 8], [12, -6]]) K.tube([[3420 + a / 2, 3500 + b / 2, DT + 12], [3420 + a * 1.8, 3500 + b * 1.6, DT + 165]], 3.4, M.oak, { seg: 2 }); });
    L.mushroom(3440, 3740, DT, { r: 120, h: 340, code: 'lv3' }); K.glow('z', DT + 5, 1, 3270, 3800, 3420, 3880, { type: 'pool', k: 0.3 });
    K.on('den', () => K.item('Đèn thả viên thuốc 1 150 × 130', () => { const z = F + 2140, y = 3500; L.loft(L.rr(3375, 4525, y - 65, y + 65, 64, 12), L.soft(z, z + 90, 40, 40, 5), m.shade, nc); L.loft(L.rr(3420, 4480, y - 24, y + 24, 23, 8), L.soft(z + 88, z + 104, 5, 2, 2), M.oakH, nc); for (const x of [3560, 4340]) K.cyl(x, y, z + 100, C - 20, 2, m.gap, { seg: 6, cast: false }); L.loft(L.rr(3500, 4400, y - 28, y + 28, 27, 8), L.soft(C - 24, C, 3, 6, 2), m.ceram, nc); })); K.rec('lv3', 'pendant', { x: 3950, y: 3500, txt: 'thanh viên thuốc 1 150, khuếch tán, 24 W, 3 000–4 000 K, UGR < 19' });
    taskChair(3930, 2930, 166, 3);
    // ---- góc đọc nhìn ra ban công
    L.rug(3, L.pebble(4270, 1830, 1030, 740, { k: 0.08, ph: 2.4 })); L.armchair(4790, 1720, -82, 3, { w: 740, lift: 18 }); L.drum(4760, 2330, 3, { r: 175, h: 460, ribs: true, mat: M.oak, top: M.oakH, lift: 18 }); L.floorMushroom(5090, 2560, 3, { r: 175, h: 1360, code: 'lv3' });
    K.item('Sách, chén trên bàn phụ', () => { const z = F + 18 + 460; L.books(4745, 2310, z, { n: 2, w: 190, d: 140, rot: 0.4 }); L.vase(4830, 2410, z, { h: 72, kind: 'cup', mat: m.clay }); });
    L.art('x', X1 - 4, -1, 1730, 3, { w: 640, h: 860, h0: 1130, kind: 1 });
    // ---- phông họp: ba gối sỏi bouclé tiêu âm trên tường A
    const PZ = F + 1520; { const pl = L.pebble(0, 20, 830, 520, { k: 0.05, n: 60 }); L.onWall('y', 104, 1, 3990, PZ, () => K.item('Tấm nền sỏi thạch cao 1 660 × 1 040', () => L.loft(pl, [[-40, 0], [-40, 8], [0, 8], ...L.soft(8, 24, 7, 1, 3).slice(1)], m.lacOat))); L.ringGlow('y', 104, 1, pl.map(p => [3990 - p[0], PZ + p[1]]), 330, { k: 0.32 }); } L.relief('y', 127, 1, 3960, PZ, { s: 1.62, mats: [m.boucle, L.boucle('#c08f5e'), L.boucle('#e6d3b3')] }); K.rec('lv3', 'strip', { x: 3960, y: 110, txt: 'hắt sau phông sỏi, 5 m, dimmer' });
    tree(2985, 390, 3, { h: 1900, r: 270, pot: 165 }); acUnit(4200, 5000, 104, 304, F + 2360, F + 2650, 1);
    // ---- trần, rèm
    L.tray(3, 3080, 4980, 760, 3080, { r: 520, code: 'lv3' }); dots('lv3', 'dl', [[3480, 1150], [4580, 1150], [3480, 2650], [4580, 2650]].map(p => [...p, C - 60, 'trên đảo trần'])); K.E.dl('lv3', 3, 5780, 610); cur = G[3];
    K.on('tran', () => K.item('Khe rèm âm trần', () => { K.box(2622, 2772, YA + 4, WY - 6, C - 2, C - 1, m.gap, nc); for (const x of [2645, 2715]) K.box(x - 9, x + 9, YA + 4, WY - 6, C - 6, C - 2, m.lac, nc); }));
    K.item('Rèm voan kem', () => { L.curtain('y', 2715, 112, 640, FF + 8, C - 6, { amp: 34, wl: 70 }); L.curtain('y', 2715, 3400, 3885, FF + 8, C - 6, { amp: 34, wl: 70 }); });
    K.item('Màn cuốn lọc nắng 2 560', () => { K.box(2644, 2646, 730, 3290, F + 2100, C - 4, one('scr', () => K.std({ color: '#e3d3b6', roughness: 0.9, transparent: true, opacity: 0.72, side: THREE.DoubleSide })), nc); rnd(2634, 2656, 730, 3290, F + 2076, F + 2100, 10, M.oakH, nc); });
    // ---- cửa cuối hốc, mở nép tường A, dừng ≈ 84°
    K.on('cua', () => { K.item('Khuôn cửa phòng', () => { for (const [a, b] of [[165, 185], [1045, 1065]]) K.box(6246, 6354, a, b, FF, F + 2180, m.lacOat, nc); K.box(6246, 6354, 185, 1045, F + 2160, F + 2180, m.lacOat, nc); for (const [a, b] of [[185, 197], [1033, 1045]]) K.box(6280, 6292, a, b, FF, F + 2160, m.lacOat, nc); }); L.casing('x', 6246, -1, 165, 1065, 3, 2170, { w0: 52, w1: 48 }); L.casing('x', 6354, 1, 165, 1065, 3, 2170, { w0: 52, w1: 48 }); leaf(6228, 212, 174.5, 3, 854, 2147); });
    // ---- điện
    const redo = (r, x0, x1, y0, y1, h0, h1, k, n) => { K.wipe(3, x0, x1, y0, y1, ['dien'], h0, h1); RC[r][k] -= n; };
    redo('lv3', 3300, 4600, 3880, 3925, 780, 920, 'so', 4); RC.lv3.tv -= 2; for (const x of [3560, 4340]) K.E.el('lv3', 3, 'y', WY - 20, -1, x, 850, 'so', 2, 146); K.E.el('lv3', 3, 'y', WY - 20, -1, 3950, 850, 'tv', 2);
    redo('lv3', 4500, 4700, 95, 120, 2200, 2400, 'hv', 1); K.E.el('lv3', 3, 'y', YA + 4, 1, 5080, 2500, 'hv');
    redo('bc3', 2595, 2620, 3200, 3400, 1200, 1400, 'sw', 2); for (let i = LREC.length - 1; i >= 0; i--) if (LREC[i].r === 'bc3' && LREC[i].t === 'sw') LREC.splice(i, 1); K.E.el('bc3', 3, 'x', X0 + 4, 1, 3335, 1300, 'sw', 2); cur = G[3]; LAYER = 'lamviec3';
    lt(3950, 1800, C - 900, 1, 5); lt(3950, 3400, F + 2040, 0.65, 3.4); lt(5000, 2480, F + 1250, 0.5, 3); lt(5780, 660, F + 2150, 0.55, 2.6);

    K.view(3, 'Tường lượn, bàn', 3480, 700, [4180, 3500, 1200]); K.view(3, 'Góc đọc', 3000, 2300, [5100, 2250, 1080]); K.view(3, 'Phông họp trực tuyến', 4150, 3080, [3900, 100, 1330]);
    K.spec({ title: 'Hồ sơ · Phòng làm việc tầng 3', style: 'Một bức tường sóng tròn lượn qua góc phòng, ôm bàn làm việc rồi dẫn sang ghế đọc nhìn ra ban công.',
      palette: [['Kem', '#ebe1d1', 'Tường'], ['Ngà trần', '#f5efe4', 'Trần, đảo trần bo góc'], ['Nỉ mật ong', '#d0b28a', 'Vách tiêu âm sóng tròn'], ['Sồi sáng', '#cfab7d', 'Bàn, gờ kệ, bàn phụ'], ['Bouclé ngà', '#efe6d7', 'Ghế làm việc, phông sỏi, thảm'], ['Caramel', '#a67b56', 'Ghế đọc da, tay ghế'], ['Vi xi măng ấm', '#d6c7ae', 'Sàn liền']],
      rows: [
        ['Mặt bằng', 'Phòng chữ L ≈ <b>11,3 m²</b>, phần chính x 2 600 → 5 298, hốc vào x 5 298 → 6 250. Không có tủ. Góc bo chỉ lấy ở góc trục 3 – trục B, không cản lối đi.'],
        ['Sàn', 'Vi xi măng ấm dày 3 chạy liền vào hốc, nẹp đồng 6 giữa ngưỡng cửa x 6 300. Thảm len hình sỏi 2 060 × 1 480.'],
        ['Tường lượn', 'Khung thép uốn, hai lớp thạch cao uốn 6,5, bán kính 620, cao hết trần. Nỉ PET sóng tròn nhịp 46 dày 20, từ +74 tới +1 480, dài ≈ 4 m; chọn loại có chứng chỉ chống cháy lan.'],
        ['Gờ kệ', 'Sồi dày 34 sâu 170, uốn theo tường, mặt +1 514, ke thép âm bắt vào tường gạch, tải ≤ 15 kg/m. LED giấu dưới gờ.'],
        ['Bàn', '<b>1 400 × 600 × 750</b>, x 3 250 → 4 650. Mặt sồi 36 bo góc trước R250; hai trụ sóng tròn 260 × 430; ngăn kéo bút 540, máng cáp 500 × 110. Khoảng chân rộng ≈ 740.'],
        ['Màn hình, ghế', 'Màn hình 27″ trên tay đỡ, cách mắt ≈ 600–700, vuông góc cửa kính. Ghế công thái học vỏ bouclé: đỡ thắt lưng, tay và đầu chỉnh được, bánh mềm.'],
        ['Góc đọc', 'Ghế bành da caramel Ø740, bàn phụ sồi sóng tròn Ø350 × 460, đèn nấm sàn 9 W, tranh giấy cắt 640 × 860.'],
        ['Phông họp', 'Tấm nền hình sỏi 1 660 × 1 040 và ba tấm bouclé lõi bông tiêu âm trên tường A, dày tổng ≈ 97, tâm +1 520, hắt sáng sau dimmer.'],
        ['Trần, rèm', 'Đáy trần +2 870; đảo hạ 60 cỡ 1 900 × 2 320 bo R520, khe hắt quanh mép. Khe rèm âm 150: voan kem xếp hai bên, màn cuốn lọc nắng 3–5 % hạ từ 14 giờ.'],
        ['Cửa', 'Lỗ 900 × 2 200 cuối hốc; cánh 854 sơn kem ô vòm viền sồi, bản lề phía tường A, chặn ở ≈ 84° để tay gạt không chạm cột.'],
        ['Lối đi', 'Dải dọc tường A trống ≥ 1 000 từ hốc ra ban công. Trong hốc còn 912 tại cột A3, ≈ 760 tại tay gạt khi cửa mở.'],
        ['Đèn, điện', 'Mục tiêu <b>500 lux</b> mặt bàn, đo lại khi nghiệm thu: đèn viên thuốc 24 W, đèn nấm 5 W, 5 downlight 7 W 3 000 K. 2 ổ đôi + 1 ổ mạng cao 850 đưa ra mặt nỉ. Ổ điều hoà x 5 080. CRI ≥ 90, IP20.'],
        ['Bảo trì, chi phí', 'Hút bụi nỉ, bouclé, thảm hằng tuần; giặt voan 6 tháng/lần. Mức chi phí ước tính: trung bình – cao, phần lớn ở tường lượn và ghế làm việc.']],
      note: 'Nỉ và phông bouclé chỉ giảm vang trong phòng, không cách âm với đường phố. Làm rập 1 : 1 cho gờ kệ sau khi tường lượn đã bả xong. Kích thước cần đo lại tại công trình.', replaces: ['Phòng làm việc tầng 3'] });
  },

  // ================================================================ 10 · WC, GIẶT, KHO KỆ, GIẾNG TRỜI, HÀNH LANG TẦNG 3: mặt trời mọc sau gương
  '10': () => {
    cur = G[3]; LAYER = 'giat3'; const st = 3, L = STY.lib, m = L.m, M = K.M, F = K.F(3), FF = F + 3, CH = K.CL(3) - F, HD = 2180, nc = NC, WC = L.plaster('#e6dac6'), SQ = sq(), WELL = L.plaster('#ddcbad');
    const b = (x0, x1, y0, y1, h0, h1, q, o) => K.box(x0, x1, y0, y1, F + h0, F + h1, q, o), rb = (x0, x1, y0, y1, h0, h1, r, q) => rnd(x0, x1, y0, y1, F + h0, F + h1, r, q), anon = l => l.forEach(o => { delete o.userData.item; delete o.userData.name; });
    // ---- gỡ đèn, ổ cũ (giữ đúng cách đếm mã của bản gốc)
    { const drop = f => { let n = 0; for (let i = LREC.length - 1; i >= 0; i--) if (f(LREC[i])) { LREC.splice(i, 1); n++; } return n; }, lit = o => !['sw', 'sw2'].includes(o.t), nf = K.find(3, 6750, 6850, 90, 130, ['den']).length ? 1 : 0; K.wipe(3, 6350, 8000, 90, 1120, ['den']);
      let n = drop(o => o.r === 'hl3' && lit(o) && o.x > 6350 && o.x < 7950); if (drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 700)) { n++; K.wipe(3, 5840, 5960, 640, 760, ['den'], 2800, 2900); } n += drop(o => o.r === 'hl3' && lit(o) && o.x === 5900 && o.y === 2000); RC.hl3.den = Math.max(0, RC.hl3.den - n - nf); K.relight('gs3', 3, 5398, 8020, 1120, 3920);
      if (K.wipe(3, 8000, 8025, 3200, 3400, ['dien'])) RC.gs3.hv -= 2; if (K.wipe(3, 8000, 8025, 1550, 1750, ['dien'])) RC.gs3.so -= 2; if (K.wipe(3, 6395, 6420, 3600, 3800, ['dien'])) { RC.gs3.sw -= 1; drop(o => o.r === 'gs3' && o.t === 'sw' && o.c === 6400); } K.wipe(3, 5490, 6110, 2930, 2960, ['cua']); K.wipe(3, 6340, 6360, 3000, 3610, ['cua']); }
    K.E.el('gs3', 3, 'x', 8012, -1, 2820, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8012, -1, 3110, 1980, 'hv'); K.E.el('gs3', 3, 'x', 8003, -1, 1470, 1120, 'so', 2, 146); K.E.el('gs3', 3, 'x', 6705, 1, 2370, 1300, 'sw', 1); cur = G[3]; LAYER = 'giat3';
    // ---- sàn
    K.on('san', () => anon(K.item('sàn', () => { const fl = (x0, x1, y0, y1, q) => b(x0, x1, y0, y1, 0, 3, q, nc); fl(6350, 8120, 100, 1120, M.floorT1); fl(6300, 6350, 165, 1065, M.floorT1); fl(6699, 7400, 1120, 1220, M.floorWet); fl(6699, 8020, 1220, 3920, M.floorWet); fl(6400, 6699, 2995, 3920, M.floorWet); b(6699, 7400, 1117, 1123, 0, 4.5, M.brass, nc); K.ext('y', [[5398, F], [5398, F + 3], [5480, F + 3], [6599, F + 19], [6599, F]], 1220, 2895, M.floorWet, [], nc); b(6595, 6703, 1395, 2094, 0, 24, m.stone, nc); b(5499, 6101, 2895, 3024, 1372, 1380, m.stone, nc); b(6296, 6404, 3015, 3595, 1072, 1080, m.stone, nc); })));
    // ---- tường
    K.skin(3, 'y', 100, 1, 6350, 7920, 0, CH, M.p1); K.skin(3, 'y', 200, 1, 7920, 8120, 0, CH, M.p1);
    const WX = [[1395, 2094, 0, HD]], WW = [[5499, 6101, 1380, HD]], WK = [[3015, 3595, 1080, HD]], top = F + CH;
    L.skins(() => { const s = (...a) => K.skin(3, ...a); s('x', 7920, -1, 100, 200, 0, CH, M.p1); s('x', 6350, 1, 100, 1120, 0, CH, M.p1, [[165, 1065, 0, HD]]); s('y', 1120, -1, 6350, 6699, 0, CH, M.p1); s('y', 1120, -1, 7400, 8120, 0, CH, M.p1); s('x', 7400, -1, 1116, 1224, 0, CH, M.p1); s('x', 6699, 1, 1116, 1224, 0, CH, M.p1); b(8020, 8120, 1220, 1270, 0, CH, M.p1); s('x', 8120, 1, 1116, 1270, 0, CH, M.p1);
      // WC: tường két gạch vuông men sữa, còn lại vi xi măng; hộp kỹ thuật có hốc vòm
      s('x', 5398, 1, 1220, 2895, 0, CH, SQ, [], 8); s('y', 1220, 1, 5398, 6599, 0, CH, WC, [], 8); s('x', 6599, -1, 1220, 2895, 0, CH, WC, WX, 8); s('y', 2895, -1, 5398, 6599, 0, HD, WC, WW, 8); b(5398, 6599, 2785, 2895, HD, CH, WC);
      K.ext('y', [[5406, F], [5880, F], [5880, top], [5406, top]], 1228, 1322, WC, [L.arch(5470, 5820, F + 1050, F + 1480)], nc); b(5460, 5830, 1228, 1236, 1040, 1490, SQ, nc);
      // giặt + kho
      s('x', 6699, 1, 1224, 2995, 0, CH, WC, WX, 6); s('y', 1220, 1, 7400, 8020, 0, CH, WC); s('x', 8020, -1, 1220, 3305, 0, CH, WC, [], 8); s('y', 2995, 1, 6400, 6707, 0, CH, WC); s('x', 6400, 1, 2995, 3920, 0, CH, WC, WK, 8); s('y', 3920, -1, 6400, 7635, 0, CH, WC); b(7635, 8020, 3305, 3920, 0, CH, WC); s('x', 7635, -1, 3305, 3920, 0, CH, WC);
      for (const [p, q] of [[5499, 5503], [6097, 6101]]) b(p, q, 2888, 2999, 1380, HD, WC); b(5499, 6101, 2888, 2999, HD - 4, HD, WC); for (const [p, q] of [[3015, 3019], [3591, 3595]]) b(6296, 6407, p, q, 1080, HD, WC); b(6296, 6407, 3015, 3595, HD - 4, HD, WC);
      // giếng trời
      b(5398, 5500, 2995, 3920, 0, CH, WELL); b(5500, 6300, 3820, 3920, 0, CH, WELL); s('x', 6300, -1, 2995, 3820, 0, CH, WELL, WK); s('y', 2995, 1, 5500, 6300, 0, CH, WELL, WW); for (const [f, c, d, a0, a1] of [['x', 5500, 1, 3020, 3820], ['x', 6300, -1, 3020, 3820], ['y', 3020, 1, 5500, 6300], ['y', 3820, -1, 5500, 6300]]) { s(f, c, d, a0, a1, CH - 12, 3380, WELL); s(f, c, d, a0, a1, -520, 0, WELL); } });
    L.skirt([['y', 104, 1, 6354, 7916], ['x', 7916, -1, 104, 216], ['y', 204, 1, 7904, 8120], ['y', 1116, -1, 6354, 6699], ['y', 1116, -1, 7400, 8136], ['x', 8124, 1, 1104, 1266]], 3);
    // ---- hành lang: tuần trăng
    K.item('Tuần trăng 5 đĩa gốm Ø190', () => { const dk = L.plaster('#c39a6e').clone(); for (let i = 0; i < 5; i++) { const x = 6560 + i * 250, o = (i - 2) * 62; L.onWall('y', 104, 1, x, F + 1560, () => { L.loft(L.circle(0, 0, 95, 44), L.soft(0, 14, 5, 1, 2), i === 2 ? m.ceram : m.clay); if (i !== 2) { const q = Math.abs(o), sg = Math.sign(o), p = []; for (let k = 0; k <= 26; k++) { const t = -PI / 2 + PI * k / 26; p.push([-sg * 88 * Math.cos(t), 88 * Math.sin(t)]); } const kx = q > 100 ? 0.62 : 0.1; for (let k = 26; k >= 0; k--) { const t = -PI / 2 + PI * k / 26; p.push([-sg * 88 * kx * Math.cos(t), 88 * Math.sin(t)]); } L.loft(p.filter((v, j, l) => { const n = l[(j + 1) % l.length]; return Math.hypot(v[0] - n[0], v[1] - n[1]) > 0.5; }), [[0, 12], [0, 17]], m.ceram); } }); } });
    K.glow('y', 104, 1, 6380, 7740, 700, CH, { type: 'wash', k: 0.2, st });
    // ---- cửa WC mở vào trong 90°, cửa sổ góc bo
    K.on('cua', () => { K.item('Khuôn, nẹp cửa WC', () => { b(6591, 6705, 1395, 1417, 24, HD, m.lacOat, nc); b(6591, 6705, 2072, 2094, 24, HD, m.lacOat, nc); b(6591, 6705, 1417, 2072, HD - 22, HD, m.lacOat, nc); L.casing('x', 6705, 1, 1395, 2094, 3, 2170, { w0: 52, w1: 52 }); L.casing('x', 6591, -1, 1395, 2094, 3, 2170, { w0: 52, w1: 52 }); }); leaf(6590, 1440, 180, 3, 646, 2118, 34); });
    K.item('Cửa sổ góc bo, kính mờ', () => {
      K.item('Cửa sổ WC góc bo, kính mờ', () => { winFrame('y', 5503, 6097, F + 1380, F + 2176, 2925, 2975, M.oak, 150, 36); b(5535, 6065, 2947, 2953, 1412, 1760, frost(), nc); K.box(5535, 6065, 2936, 2964, F + 1756, F + 1778, M.oak); for (let i = 0; i < 4; i++) K.bar([5800, 2940, F + 1786 + i * 90], [5800, 2962, F + 1870 + i * 90], 526, 6, frost()); });
      K.item('Cửa sổ kho góc bo, chớp kính', () => { winFrame('x', 3019, 3591, F + 1080, F + 2176, 6325, 6375, M.oak, 150, 36); for (let i = 0; i < 10; i++) K.bar([6362, 3305, F + 1124 + i * 101], [6338, 3305, F + 1214 + i * 101], 500, 6, frost()); });
    });
    // ---- WC
    toilet(3, (u, v) => [5406 + v, 2500 - u]);
    L.art('y', 2887, -1, 6330, 3, { w: 300, h: 400, h0: 1420, kind: 1 });
    K.on('tran', () => K.item('Quạt hút tròn WC + giặt', () => { for (const [x, y] of [[5760, 1560], [6980, 3560]]) { K.cyl(x, y, top - 10, top, 120, M.p2, { seg: 40, cast: false }); K.cyl(x, y, top - 11, top - 10, 96, m.gap, { seg: 40, cast: false }); K.cyl(x, y, top - 16, top - 11, 80, M.p2, { seg: 40, cast: false }); } }));
    // ---- bàn giặt đầu bo, vòm gạch sau gương
    const HT = 900, XF = 7420, X1 = 8011, AY = 1980;
    K.on('tuongngan', () => K.item('Vòm gạch sau gương', () => { K.ext('x', L.arch(1345, 2611, F + HT, F + 1900, 633, 26), 8003, 8012, SQ, [], nc); hoop('x', 1345, 2611, F + HT, F + 1900, 10, 7998, 8012, M.brass); }));
    K.item('Bàn giặt đầu bo 1 265 × 590, chậu âm', () => { const o = (i, r) => L.rr(XF + i, X1, 1345 + i, 2610, [2, 2, r, 2], 14); L.loft(o(60, 200), [[0, FF], [0, F + 80]], m.dark); L.loft(o(18, 242), [[0, F + 78], [0, F + 640]], m.gap); const q = [[X1, 1363], [7680, 1363]]; for (let i = 1; i <= 14; i++) { const t = i / 14 * PI / 2; q.push([7680 - 242 * Math.sin(t), 1605 - 242 * Math.cos(t)]); } q.push([7438, 2608]); L.flute(q, F + 82, F + 868, { w: 38, dep: 15, mat: M.oak, side: -1 });
      K.ext('z', o(0, 260), F + 868, F + HT, m.stone, [L.rr(7500, 7860, 1730, 2230, 90).reverse()]); K.ext('z', L.rr(7488, 7872, 1718, 2242, 100), F + 650, F + 868, M.ceramicW, [L.rr(7500, 7860, 1730, 2230, 90).reverse()]); K.box(7492, 7868, 1722, 2238, F + 642, F + 652, M.ceramicW); K.cyl(7680, AY, F + 652, F + 656, 38, M.brass);
      for (const y of [1990, 2010]) rnd(7404, 7424, y - 6, y + 6, F + 480, F + 640, 6, M.brass); });
    K.item('Phụ kiện WC và khu giặt', () => {
      K.item('Kệ, vòi, đồ dùng bàn giặt', () => {
        K.item('Vòi cổ ngỗng', () => { K.lathe(7920, AY, F + HT, [[0, 0], [30, 0], [30, 10], [16, 20], [0, 20]], M.brass, 24); K.tube([[7920, AY, F + 905], [7920, AY, F + 1090], [7898, AY, F + 1150], [7840, AY, F + 1166], [7785, AY, F + 1144], [7768, AY, F + 1092]], 12, M.brass, { seg: 30 }); K.bar([7920, AY, F + 950], [7920, AY + 62, F + 966], 10, 10, M.brass); bead(7920, AY + 64, F + 967, 11, M.brass); });
        K.item('Kệ sồi đầu bo trên vòm, sâu 220', () => { L.loft(L.rr(7792, X1, 1232, 2606, [2, 2, 100, 100]), L.soft(F + 1960, F + 1990, 9, 9, 3), M.oakH); b(7968, 7980, 1250, 2590, 1953, 1960, M.lamp, nc); basket(7806, 7994, 1300, 1560, F + 1990, F + 2180); basket(7806, 7994, 1600, 1860, F + 1990, F + 2180); fold(7812, 7992, 2320, 2570, F + 1990, 4, [m.linenW, m.linenC, m.linenW, m.linenO]); L.vase(7900, 2090, F + 1990, { h: 170, mat: m.clay }); });
        K.item('Lọ nước giặt, khăn gấp', () => { L.tray2(7890, 2380, F + HT, { rx: 70, ry: 120 }); L.vase(7890, 2330, F + HT + 9, { h: 170, kind: 'bottle', mat: m.clay }); L.vase(7890, 2430, F + HT + 9, { h: 92, kind: 'cup' }); fold(7540, 7760, 2350, 2570, F + HT, 3, [m.linenW, m.linenC, m.linenW], 36); });
        K.item('Cầu là gấp trong khe 125', () => { const p = []; for (let i = 0; i <= 14; i++) { const a = PI * i / 14; p.push([7700 + 160 * Math.cos(a), F + 1290 + 250 * Math.sin(a)]); } p.push([7540, F + 230], [7860, F + 230]); K.ext('y', p, 1258, 1290, m.linenO); K.ext('y', p.map(([x, z]) => [7700 + (x - 7700) * 0.94, F + 900 + (z - F - 900) * 0.98]), 1246, 1258, m.lacOat); rnd(7650, 7750, 1226, 1246, F + 1296, F + 1330, 8, M.oak); });
      });
      K.item('Sen cây, kính góc bo, phụ kiện WC', () => {
        K.item('Sen cây đồng sâm banh', () => { const x = 5406, y = 1700; K.tube([[x + 56, y - 140, F + 1080], [x + 56, y + 140, F + 1080]], 19, M.brass, { seg: 4 }); for (const s of [-1, 1]) { bead(x + 56, y + s * 146, F + 1080, 25, M.brass); K.bar([x, y + s * 75, F + 1080], [x + 56, y + s * 75, F + 1080], 26, 26, M.brass); } for (const [h, r] of [[1900, 22]]) L.onWall('x', x, 1, y, F + h, () => L.loft(L.circle(0, 0, r, 20), L.soft(0, 10, 4, 1, 2), M.brass)); K.bar([x, y, F + 1900], [x + 55, y, F + 1900], 14, 14, M.brass);
          K.tube([[x + 56, y, F + 1090], [x + 56, y, F + 1700], [x + 56, y, F + 2040], [x + 95, y, F + 2106], [x + 200, y, F + 2118], [x + 330, y, F + 2116]], 10.5, M.brass, { seg: 34 }); K.lathe(x + 330, y, F + 2084, [[0, 0], [110, 0], [117, 6], [112, 13], [36, 24], [18, 40], [0, 40]], M.brass, 40); K.cyl(x + 330, y, F + 2081, F + 2084, 100, m.gap, { seg: 36, cast: false });
          rnd(x + 38, x + 76, y - 22, y + 22, F + 1556, F + 1602, 10, M.brass); K.tube([[x + 74, y + 12, F + 1545], [x + 134, y + 12, F + 1690]], 11, M.brass, { seg: 3 }); const hd = K.cyl(x + 142, y + 12, F + 1686, F + 1706, 54, M.brass); hd.rotation.z = 0.9; K.tube([[x + 74, y + 12, F + 1545], [x + 88, y + 60, F + 1150], [x + 82, y + 90, F + 780], [x + 72, y + 50, F + 760], [x + 58, y + 20, F + 1060]], 6, M.brass, { seg: 40 });
          bead(x + 12, 2215, F + 650, 20, M.brass); K.cyl(x + 38, 2215, F + 600, F + 730, 11, M.brass, { r2: 16, seg: 14 }); K.tube([[x + 38, 2215, F + 600], [x + 48, 2230, F + 420], [x + 40, 2250, F + 340], [x + 10, 2262, F + 420]], 5, M.brass, { seg: 24 }); });
        K.item('Vách kính góc bo 520 × 2 000', () => { const x0 = 5408, x1 = 5928, a = F + 16, c = F + 2016, r = 300, p = [[x0, a], [x0, c], [x1 - r, c]]; for (let i = 1; i <= 14; i++) { const t = i / 14 * PI / 2; p.push([x1 - r + r * Math.sin(t), c - r + r * Math.cos(t)]); } p.push([x1, a]); K.ext('y', p, 2060, 2068, M.glassC, [], nc); K.tube(p.slice(1).map(([x, z]) => [x, 2064, z]), 5, M.brass, { seg: 60 }); K.box(x0, x1, 2056, 2072, F + 4, F + 20, M.brass, nc); });
        K.item('Rãnh thu nước 700 × 70', () => { b(5412, 5482, 1335, 2035, 3, 6, M.brass, nc); for (const x of [5424, 5464]) b(x, x + 6, 1345, 2025, 6, 7, m.gap, nc); });
        K.item('Đồ dùng trong WC', () => { for (const [x, h, q] of [[5560, 180, m.clay], [5650, 160, m.ceram]]) L.vase(x, 1284, F + 1050, { h, kind: 'bottle', mat: q, sx: 0.8 }); rb(5705, 5785, 1255, 1310, 1050, 1078, 12, m.lacOat); rb(6571, 6591, 2230, 2690, 1636, 1690, 9, M.oakH); for (const y of [2300, 2460, 2620]) { K.bar([6571, y, F + 1662], [6548, y, F + 1662], 12, 12, M.brass); bead(6542, y, F + 1662, 15, M.brass); } hang(6546, 2235, 2385, F + 1656, 620, 560, m.linenC); hang(6546, 2550, 2690, F + 1656, 430, 380, m.linenW, 2);
          bead(6170, 2885, F + 745, 14, M.brass); K.bar([6170, 2885, F + 745], [6170, 2835, F + 745], 11, 11, M.brass); K.tube([[6176, 2835, F + 745], [6022, 2835, F + 745]], 7.5, M.brass, { seg: 3 }); const p = K.cyl(6090, 2835, F + 685, F + 795, 52, m.linenW); p.rotation.z = PI / 2; L.vase(5640, 2918, F + 1380, { h: 110, sx: 0.7 }); L.branches(5640, 2915, F + 1486, { h: 240, n: 4, sp: 0.22 }); });
        K.item('Tủ che máy nước nóng 715 × 326', () => { const y0 = 2062, y1 = 2781; b(5406, 5706, y0, y1, 2060, CH - 3, m.gap); L.loft(L.rr(5406, 5738, y0 - 4, y1, [2, 2, 2, 60]), L.soft(F + 2040, F + 2062, 6, 6, 2), M.oakH); L.flute([[5706, y0], [5706, y1]], F + 2062, F + CH - 3, { w: 36, dep: 15, mat: m.lac, side: 1, cast: false }); b(5406, 5712, y0 - 2, y0, 2060, CH - 3, m.lac); });
      });
      K.item('Giàn phơi nâng hạ 1 300 × 460', () => { const h = 2480, y0 = 2140, y1 = 3440; for (const x of [6860, 6975, 7090, 7205, 7320]) K.tube([[x, y0, F + h], [x, y1, F + h]], 11, M.oak, { seg: 3 }); for (const y of [y0 + 120, y1 - 120]) { K.tube([[6845, y, F + h], [7335, y, F + h]], 13, M.brass, { seg: 3 }); for (const x of [6880, 7300]) K.bar([x, y, F + h + 14], [7090, y, F + CH - 24], 3, 3, m.gap); K.cyl(7090, y, F + CH - 24, F + CH, 34, M.p2); } hang(6975, 2620, 2990, F + h, 330, 290, m.linenC, 1); hang(7205, 2700, 3060, F + h, 380, 300, m.linenW, 2); });
    }).forEach(o => { delete o.userData.item; });
    pebMirror('x', 8003, -1, AY, 3, { w: 600, h: 640, h0: 1130, code: 'gs3' });
    K.glow('x', 8003, -1, 1300, 2606, 1000, 1953, { k: 0.26, st });
    K.item('Tủ ôm máy giặt + máy sấy', () => {
      K.item('Tủ ôm máy 690 × 610 × 2 870', () => { const x0 = 7410, t = CH - 4; rb(x0, X1, 2613, 2632, 3, t, 8, m.lac); b(x0, X1, 3285, 3303, 3, t, m.lac); b(7460, X1, 2632, 3285, 3, 60, m.dark); b(x0, X1, 2632, 3285, 60, 76, m.lacOat); b(x0, X1, 2632, 3285, 1804, 1822, m.lacOat); b(7436, 7990, 2632, 3285, 1822, t, m.gap); b(7985, X1 - 6, 2632, 3285, 76, 1804, m.gap); b(7450, 7990, 2632, 2650, 76, 1804, m.gap); b(7450, 7990, 3268, 3285, 76, 1804, m.gap);
        for (const [p, q] of [[2633, 2957], [2960, 3284]]) L.archFront('x', 7436, -1, p, q, F + 1825, F + t - 4, { inset: 42, hb: 60 }); for (const y of [2938, 2980]) L.pull('x', 7416, -1, y, F + 1900, { l: 120 }); });
      K.item('Máy giặt + máy sấy chồng 598 × 850', () => { const yc = 2959, x0 = 7428, cm = one('mc', () => K.std({ color: '#ece2d1', roughness: 0.42 })), dk = one('md', () => K.phy({ color: '#4b382a', roughness: 0.18, clearcoat: 0.7 })), ring = (x, h, r, q, t, R2 = r) => { const c = K.cyl(x, yc, F + h - t / 2, F + h + t / 2, r, q, { r2: R2, seg: 48 }); c.rotation.z = PI / 2; return c; };
        for (const [h, dry] of [[77, 0], [935, 1]]) { rb(x0, 7985, yc - 299, yc + 299, h, h + 848, 22, cm); ring(x0 - 8, h + 400, 236, m.lacOat, 24); ring(x0 - 20, h + 400, 212, M.brass, 12); ring(x0 - 26, h + 400, 196, dk, 14, 176); rb(x0 - 6, x0 + 4, yc - 270, yc + 270, h + 736, h + 822, 4, m.lacOat); const kn = K.cyl(x0 - 14, dry ? yc : yc + 90, F + h + 771, F + h + 789, 31, M.brass); kn.rotation.z = PI / 2; b(x0 - 9, x0 - 5, yc - 240, yc - 110, h + 760, h + 800, dk); } b(7445, 7980, yc - 290, yc + 290, 925, 935, m.gap); });
    });
    // ---- kho kệ hai vòm
    K.contact(3, 6412, 7622, 3646, 3911, 0.4);
    K.item('Kho kệ hai vòm và tủ thấp đầu bo', () => {
      K.item('Kệ kho hai vòm 1 215 × 270 × 2 180', () => { const x0 = 6412, x1 = 7626, y0 = 3646, y1 = 3912, xm = (x0 + x1) / 2, h = 2180, w = 545, c1 = [x0 + 34, x0 + 34 + w], c2 = [x1 - 34 - w, x1 - 34]; K.ext('y', [[x0, FF], [x1, FF], [x1, F + h], [x0, F + h]], y0, y0 + 20, m.lac, [L.arch(...c1, F + 90, F + h - 60), L.arch(...c2, F + 90, F + h - 60)]); for (const c of [c1, c2]) hoop('y', ...c, F + 90, F + h - 60, 8, y0 - 5, y0 + 2, M.oak);
        b(x0, x1, y1 - 8, y1, 3, h, m.lacOat, nc); b(x0, x0 + 18, y0 + 20, y1, 3, h, m.lac); b(x1 - 18, x1, y0 + 20, y1, 3, h, m.lac); b(xm - 12, xm + 12, y0 + 20, y1 - 8, 3, h - 18, m.lac); b(x0, x1, y0 + 20, y1, h - 18, h, m.lac); for (const z of [72, 480, 870, 1250, 1620]) b(x0 + 18, x1 - 18, y0 + 22, y1 - 8, z, z + 20, M.oakH); });
      K.item('Đồ trong kho kệ', () => { const y0 = 3680, y1 = 3895; for (const [x, z, h] of [[6460, 92, 260], [6725, 92, 260], [7060, 92, 260], [7320, 92, 260], [7060, 500, 250], [7320, 500, 250], [6460, 500, 250], [6500, 1640, 220], [7110, 1270, 230]]) basket(x, x + 240, y0, y1, F + z, F + z + h); fold(6725, 6965, y0, y1, F + 500, 4, [m.linenW, m.linenC]); fold(6460, 6700, y0, y1, F + 890, 5, [m.linenW, m.linenO]); fold(6730, 6970, y0, y1, F + 890, 4, [m.linenC, m.linenW]); fold(6470, 6720, y0, y1, F + 1270, 4, [m.linenO, m.linenW]); fold(7340, 7570, y0, y1, F + 890, 4, [m.linenW, m.linenC]); fold(7360, 7560, y0, y1, F + 1270, 3, [m.linenW]); for (const [x, h, q] of [[7090, 210, m.ceram], [7180, 180, m.clay], [7265, 150, m.ceram]]) { K.cyl(x, 3790, F + 890, F + 890 + h, 38, q); K.cyl(x, 3790, F + 890 + h, F + 906 + h, 39, M.oak); } L.vase(6880, 3790, F + 1270, { h: 190, mat: m.clay }); L.vase(6850, 3790, F + 1640, { h: 140 }); L.vase(7260, 3790, F + 1640, { h: 220, kind: 'bottle' }); L.vase(7400, 3790, F + 1640, { h: 130, mat: m.clay }); });
      K.item('Tủ thấp đầu bo dưới cửa sổ 285 × 630 × 900', () => { L.loft(L.rr(6408, 6680, 3006, 3636, [2, 2, 2, 90]), [[-30, FF], [-30, F + 70]], m.dark); L.loft(L.rr(6408, 6682, 3006, 3636, [2, 2, 2, 100]), [[0, F + 70], [0, F + 876]], m.gap); const q = [[6582, 3006]]; for (let i = 1; i <= 8; i++) { const t = i / 8 * PI / 2; q.push([6582 + 100 * Math.sin(t), 3106 - 100 * Math.cos(t)]); } q.push([6682, 3636]); L.flute(q, F + 72, F + 876, { w: 36, dep: 13, mat: m.lacOat, side: 1 }); L.loft(L.rr(6408, 6700, 2999, 3640, [2, 2, 2, 116]), L.soft(F + 876, F + 900, 8, 7, 3), M.oakH); L.vase(6540, 3180, F + 900, { h: 180 }); L.branches(6540, 3180, F + 1074, { h: 320, n: 5, sp: 0.35 }); fold(6440, 6640, 3380, 3600, F + 900, 3, [m.linenW, m.linenO], 40); });
      K.item('Thanh treo chổi 460', () => { rb(6705, 6725, 2470, 2885, 1636, 1690, 9, M.oakH); for (const y of [2540, 2680, 2820]) bead(6738, y, F + 1662, 14, M.brass); K.cyl(6749, 2540, F + 420, F + 1740, 11, M.oak, { seg: 10 }); rb(6730, 6770, 2440, 2640, 360, 420, 18, m.lacOat); K.cyl(6749, 2760, F + 470, F + 1740, 11, M.oak, { seg: 10 }); K.lathe(6749, 2760, F + 200, [[0, 0], [52, 0], [40, 180], [16, 270], [0, 270]], rat(), 16).scale.x = 0.36; });
      K.item('Phễu thu sàn, nắp thăm gen', () => { b(7000, 7120, 3470, 3590, 3, 6, M.brass, nc); for (let i = 0; i < 5; i++) b(7015, 7105, 3484 + i * 20, 3492 + i * 20, 6, 7, m.gap, nc); L.onWall('x', 7631, -1, 3480, F + 400, () => { L.loft(L.rr(-155, 155, -5, 605, 55), [[0, 0], [0, 2]], m.gap); L.loft(L.rr(-150, 150, 0, 600, 50), L.soft(2, 10, 3, 1, 2), m.lac); }); });
    });
    // ---- đèn
    for (const [x, y] of [[6780, 620], [7700, 620]]) K.E.dl('hl3', 3, x, y); K.E.foot(3, 'y', 104, 1, 6800, F + 260); K.rec('hl3', 'strip', { x: 6800, y: 104, txt: 'đèn chân tường 1 W cảm biến, cao 260' }); cur = G[3]; LAYER = 'giat3';
    dots('gs3', 'ip', [[6080, 1740], [6080, 2480], [7080, 1620], [6790, 3070], [7330, 3440]].map(p => [...p, top])); K.rec('gs3', 'strip', { x: 7972, y: 1920, txt: 'dưới kệ, trên gương 1,3 m, 3 000 K, IP65' });
    K.on('den', () => K.item('LED mép hộp, giếng trời', () => { rb(5560, 6240, 3790, 3814, 2560, 2592, 11, m.lacOat); b(5570, 6230, 3796, 3810, 2557, 2560, M.lamp, nc); b(5420, 6580, 2790, 2800, HD - 3, HD, M.lamp, nc); })); K.rec('gs3', 'strip', { x: 6000, y: 2795, txt: 'mép hộp trên cửa sổ WC 1,16 m, 2 700 K, IP65' }); K.rec('gs3', 'strip', { x: 5900, y: 3803, txt: 'hắt vách giếng trời 0,68 m, 3 000 K, IP66' });
    K.glow('y', 3816, -1, 5505, 6295, 300, 2560, { k: 0.4, st }); 
    lt(7150, 620, F + 2350, 1, 4); lt(6080, 1950, F + 2350, 1, 3.6); lt(7100, 1900, F + 2250, 0.95, 3.6); lt(6980, 3150, F + 2000, 0.75, 3);

    K.view(3, 'Vòm gương, bàn giặt', 6790, 2480, [7760, 1880, 1230]); K.view(3, 'WC tầng 3', 6500, 1560, [5620, 2560, 1130]); K.view(3, 'Kho kệ hai vòm', 7000, 1420, [7010, 3800, 1120]);
    K.spec({ title: 'Hồ sơ · WC, giặt sấy, kho kệ tầng 3', style: 'Một vòm gạch men sữa như mặt trời mọc sau gương ở bàn giặt; kho kệ hai vòm khép cuối phòng, WC sáng như bình sữa.',
      palette: [['Kem', '#ebe1d1', 'Hành lang'], ['Vi xi măng sữa', '#e6dac6', 'Tường WC, giặt, kho'], ['Gạch men sữa', '#dcc7a5', 'Vòm sau gương, tường két và sen'], ['Cát nhạt', '#ddcbad', 'Vách giếng trời'], ['Sồi sáng', '#cfab7d', 'Bàn giặt sóng tròn, kệ'], ['Đồng sâm banh', '#c4a26c', 'Sen, vòi, viền vòm'], ['Caramel', '#a98460', 'Khăn; đĩa gốm #bf9a74']],
      rows: [
        ['Sàn', 'Terrazzo kem 300 × 300 nhám (yêu cầu R10, chỗ tắm R11). WC dốc 1,5 % về rãnh 700 × 70 sát tường két; ngạch đá cửa 24. Giặt dốc về phễu 120 × 120. Hành lang vi xi măng liền, nẹp đồng y 1 120.'],
        ['Tường', 'Vi xi măng chống thấm phủ PU mờ; tường két lát gạch vuông 100 × 100 men sữa, ron 3. Chống thấm toàn bộ sàn WC, vén tường 2 000 chỗ tắm, 300 chỗ khác.'],
        ['Trần', 'Thạch cao chống ẩm ngà, +2 870. Hộp 110 trên cửa sổ WC che đầu lanh tô và ống gió. 2 quạt hút tròn thải ra ngoài mái, không thải vào giếng.'],
        ['Bồn cầu', 'Một khối <b>đặt sàn</b> 386 × 700 × 700, két tựa tường x 5 398, tâm y 2 500; trước bồn còn ≈ 490. Chọn mã dài ≤ 700, thoát sàn đúng tâm trước khi đổ sàn.'],
        ['Chỗ tắm', 'Sen cây đồng y 1 700, bát Ø234 cao 2 084. Kính cường lực 8 mm 520 × 2 000 góc trên bo R300, lối qua ≈ 660. Hốc vòm 350 × 430 trong hộp kỹ thuật.'],
        ['Cửa, cửa sổ', 'Cửa WC 700 × 2 100 lõi chống ẩm sơn kem ô vòm, bản lề phía y 1 395, mở vào trong. Cửa sổ khung góc bo màu sồi, kính mờ, khe mở ≤ 100.'],
        ['Bàn giặt', '1 265 × 590 × 900, mặt đá 32, đầu ngoài bo R260 để không vướng hông; thân sồi sóng tròn; chậu âm 360 × 500 × 230. Khe 125 cất cầu là. Lối đi ≈ 700.'],
        ['Vòm gương', 'Vòm gạch rộng 1 266, đỉnh +1 900, viền đồng 10; gương sỏi 600 × 640 có quầng sáng; kệ sồi đầu bo sâu 220 ở +1 960.'],
        ['Máy giặt + sấy', '2 máy 600 × 600 × 850 xếp chồng, bộ gá đúng hãng, tủ 690 × 610 × 2 870 cánh vòm. Ổ cắm trong khoang trên. Chừa khe thông gió theo hãng; nên dùng máy sấy bơm nhiệt.'],
        ['Kho kệ', 'Hai vòm 545 rộng, kệ 1 215 × 270 × 2 180, 5 đợt sồi. Tủ thấp đầu bo 285 × 630 × 900 dưới cửa sổ. Nắp thăm gen 300 × 600. Giàn phơi nâng hạ 1 300 × 460.'],
        ['Giếng trời, NL3', 'Giếng 800 × 800 thông tầng, vữa khoáng ngoài trời trên lớp chống thấm, không lối vào. Bình ngang trong tủ sóng tròn 715 × 326 trên bồn cầu, đáy +2 040, cánh tháo được.'],
        ['Đèn, chi phí', 'Hành lang 2 downlight 7 W và đèn chân tường cảm biến; WC, giặt, kho 5 đèn âm 7 W 3 000 K; LED mép hộp, dưới kệ, sau gương. Trong WC tối thiểu IP65 gần chỗ tắm. Mức chi phí (ước tính): trung bình – cao.']],
      note: '<b>An toàn:</b> RCBO 30 mA riêng cho WC, NL3 và máy giặt sấy; nối đẳng thế; ổ gần chậu có nắp che. Kính các cửa sổ ra giếng dùng loại mờ vì giếng thông xuống phòng tắm tầng 2. Đo lại tại công trình trước khi đặt đồ.' });
  },

  // ================================================================ 11 · PHÒNG NGỦ 3 (khách, ông bà): tường cuốn lên trần như mép chăn
  '11': () => {
    cur = G[3]; LAYER = 'tang3'; const st = 3, L = STY.lib, m = L.m, M = K.M, F = K.F(3), FF = F + 3, CL = K.CL(3), H = CL - F, YB = 3816, RC1 = 760, nc = NC, silk = L.plaster('#dcc9a9');
    K.wipe(3, 11000, 13830, 100, 3920, ['tang3']); K.wipe(3, 11060, 11980, 225, 275, ['cua']); K.relight('pn3', 3, 11070, 13818, 100, 3920);
    mvEl('pn3', 3, [12600, 12800, 3890, 3920], 400, 1300, 'sw2', 2, o => o.t === 'sw2' && o.f === 'y', ['y', YB, -1, 12700, 1110, 'sw2', 2]); mvEl('pn3', 3, [12800, 13150, 3890, 3920], 400, 1300, 'so', 2, null, ['y', YB, -1, 12960, 1110, 'so', 2, 146]);
    // ---- nền
    K.floor(3, 11030, 13818, 100, 3920, M.floorOak); K.on('san', () => K.box(11020, 11030, 226, 1125, F, F + 5, M.brass, nc)); K.ceil(3, 11070, 13818, 100, 3920, 2);
    K.skin(3, 'y', 100, 1, 11270, 13720, 0, H, M.p1); K.skin(3, 'y', 200, 1, 11070, 11274, 0, H, M.p1); K.skin(3, 'y', 200, 1, 13716, 13818, 0, H, M.p1);
    L.skins(() => { const s = (...a) => K.skin(3, ...a); s('x', 11070, 1, 200, YB, 0, H, M.p1, [[226, 1125, -5, 2170]]); s('x', 11270, 1, 100, 200, 0, H, M.p1); s('x', 13720, -1, 100, 200, 0, H, M.p1); s('x', 13818, -1, 200, 1925, 0, H, M.p1, [[600, 1800, 870, 2170]]); const c = M.p1.clone(); c.shadowSide = THREE.FrontSide; K.box(13830, 13912, 120, 590, F, CL, c); });
    // ---- tường đầu giường cuốn lên trần R760
    K.on('tuongngan', () => K.item('Tường cuốn lên trần R760', () => { K.box(11074, 13220, YB, 3916, F, CL, silk, nc); const p = [[YB + 1, CL - RC1], [YB + 1, CL - 3], [YB - RC1, CL - 3]]; for (let i = 1; i <= 28; i++) { const t = PI / 2 - i / 28 * PI / 2; p.push([YB - RC1 + RC1 * Math.cos(t), CL - 3 - RC1 + RC1 * Math.sin(t)]); } K.ext('x', p, 11074, 13220, silk, [], nc); }).forEach(o => { delete o.userData.item; }));
    L.skirt([['y', 104, 1, 11274, 13720], ['y', 204, 1, 11074, 11274], ['x', 13814, -1, 204, 1925], ['x', 11074, 1, 1187, 1720]], 3);
    // ---- cửa
    K.on('cua', () => { K.item('Khuôn cửa', () => { K.box(11030, 11074, 1113, 1125, FF, F + 2170, m.lacOat, nc); K.box(11030, 11074, 226, 238, FF, F + 2170, m.lacOat, nc); K.box(11030, 11074, 238, 1113, F + 2158, F + 2170, m.lacOat, nc); }); L.casing('x', 11074, 1, 226, 1125, 3, 2165, { w0: 20, w1: 62 }); leaf(11100, 257, 0, 3, 860, 2142); });
    // ---- đầu giường mây xếp ba tầng, giường ngà
    K.item('Đầu giường bouclé ba tầng 2 100 dài', () => { for (let i = 0; i < 3; i++) { const e = i === 2 ? 0 : 0; L.onWall('y', YB, -1, 12136, F + 232 + i * 262, () => L.loft(L.rr(-1056 + e, 1056 - e, 0, 258, 118, 9), L.soft(0, 74 - i * 5, 44, 4, 6), i === 1 ? m.boucle : m.boucleO, { crown: 7 })); } });
    L.bed(11816, 3812, 0, 3, { w: 1400, len: 2084, headW: 1444, headH: 300, headR: 90, base: m.boucleO, head: m.boucleO, throwM: m.linenC, duvet: m.linenW, p1: m.linenO, p2: m.linenW, acc: null }); K.item('Gối ôm tròn dài', () => { K.sphere(11816, 3300, F + 640, 100, m.boucleC, [3, 1, 1]); });
    // ---- táp trụ sóng tròn có ngăn, đèn nấm
    L.drum(12870, 3500, 3, { r: 215, h: 520, ribs: true, mat: M.oak, top: m.stone }); L.mushroom(12905, 3560, FF + 520, { r: 125, h: 330, code: 'pn3' }); K.glow('y', YB, -1, 12420, 13215, 700, 1700, { type: 'pool', k: 0.14, st }); K.glow('z', FF + 521, 1, 12680, 13060, 3310, 3690, { type: 'pool', k: 0.3 });
    K.item('Sách, chén trên táp', () => { L.books(12800, 3410, FF + 520, { n: 2, w: 150, d: 110, rot: 0.3 }); L.vase(12980, 3400, FF + 520, { h: 66, kind: 'cup', mat: m.clay }); });
    crest('y', YB, -1, [[11080, F + 1000], [11600, F + 1000], [12100, F + 1000], [12600, F + 1000], [13216, F + 1000]].flatMap((p, i, l) => i ? [[(p[0] + l[i - 1][0]) / 2, p[1]], p] : [p]), 1150, 0.3); K.on('den', () => K.box(11100, 13170, YB - 30, YB - 20, F + 1006, F + 1012, M.led, nc)); K.rec('pn3', 'strip', { x: 12136, y: 3800, txt: 'sau đầu giường hắt lên vòm cuốn, 2,1 m, dimmer' });
    // ---- tủ áo lùa: khung sồi lỗ bo tròn, lòng vải lanh
    K.contact(3, 13230, 13800, 1930, 3910, 0.4);
    K.item('Tủ áo lùa 1 995 × 600, ô vải bo tròn', () => { const T = CL - 4, ln = K.fabric('#eadfca', 14); K.box(13300, 13816, 1945, 3818, FF, T, m.gap); K.box(13300, 13716, 3818, 3916, FF, T, m.gap); rnd(13220, 13818, 1925, 1945, FF, T, 9, M.oak); K.box(13226, 13300, 1945, 3916, T - 40, T, M.oakH); K.box(13232, 13300, 1945, 3916, FF, F + 40, m.gap, nc);
      for (const [x, a, c] of [[13226, 1947, 2950], [13262, 2908, 3915]]) { const z0 = F + 43, z1 = T - 42, zm = F + 1020; K.ext('x', [[a, z0], [c, z0], [c, z1], [a, z1]], x, x + 28, M.oak, [L.rr(a + 58, c - 58, zm + 34, z1 - 58, 230, 12).reverse(), L.rr(a + 58, c - 58, z0 + 58, zm - 34, 230, 12).reverse()]); K.box(x + 12, x + 24, a + 30, c - 30, z0 + 30, z1 - 30, ln); }
      for (const [x, y] of [[13226, 1976], [13262, 3886]]) L.onWall('x', x, -1, y, F + 1020, () => { L.loft(L.rr(-15, 15, -130, 130, 14), [[0, 0], [0, 2]], M.brass); L.loft(L.rr(-9, 9, -124, 124, 8), [[0, 1.6], [0, 2.6]], m.dark); }); });
    // ---- bàn dưới cửa sổ: mặt bo, chân bầu, ghế bouclé
    K.contact(3, 13400, 13790, 220, 1880, 0.3);
    K.item('Bàn viết sồi đầu bo 1 800 × 490', () => { const Z = F + 750, p = [[13812, 206], [13714, 206], [13714, 106], [13326, 106]]; for (let i = 0; i <= 16; i++) { const t = i / 16 * PI / 2; p.push([13326 + 330 - 330 * Math.cos(t), 1585 + 330 * Math.sin(t)]); } p.push([13812, 1915]); L.loft(p, L.soft(Z - 32, Z, 11, 9, 3), M.oakH); rnd(13370, 13800, 420, 1500, Z - 118, Z - 32, 16, M.oak); for (const y of [780, 1140]) bead(13364, y, Z - 76, 13, M.brass); for (const [x, y] of [[13420, 190], [13680, 260], [13480, 1690], [13720, 1790]]) K.lathe(x, y, FF, [[0, 0], [22, 0], [27, 12], [36, 260], [40, 520], [30, 640], [34, 717], [0, 717]], M.oak, 26); });
    L.chair(13010, 960, 82, 3, { mat: m.boucle, back: m.boucle });
    K.item('Khay trà, sách trên bàn', () => { const z = F + 750; L.tray2(13580, 560, z, { rx: 120, ry: 180 }); L.vase(13580, 500, z + 9, { h: 128, mat: m.clay }); for (const [x, y] of [[13550, 630], [13620, 650]]) L.vase(x, y, z + 9, { h: 50, kind: 'cup' }); L.books(13560, 1130, z, { n: 2, w: 210, d: 150, rot: 1.3 }); K.tube([[13535, 1100, z + 48], [13590, 1200, z + 48]], 4, M.brass, { seg: 2 }); });
    L.mushroom(13660, 1660, F + 750, { r: 115, h: 310, stem: m.clay, code: 'pn3' }); K.glow('z', F + 751, 1, 13370, 13800, 1400, 1890, { type: 'pool', k: 0.3 });
    // ---- cửa sổ: bậu đá, rèm roman nếp mềm
    K.item('Bậu cửa sổ bo tròn', () => L.loft(L.rr(13770, 13858, 575, 1825, [2, 2, 40, 40]), L.soft(F + 846, F + 872, 9, 8, 3), m.stone));
    K.item('Rèm roman nếp mềm + voan', () => { const q = m.linenO; rnd(13742, 13810, 548, 1852, F + 2330, F + 2384, 22, m.lac); L.grid(20, 72, (u, v) => { const h = 2340 - v * 560, k = Math.max(0, (v - 0.35) / 0.65), sw = Math.abs(Math.sin(k * PI * 4)), y = 556 + u * 1288; return [13788 - 8 - sw * (18 + 26 * k), y, F + h - Math.sin(PI * u) * (12 + 34 * k), y, h]; }, q); K.box(13796, 13798, 610, 1790, F + 880, F + 1960, one('vo', () => K.std({ color: '#f5ecdd', roughness: 1, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })), nc); });
    // ---- tường A: gương vòm toàn thân, tranh, bình lớn
    L.mirror('y', 104, 1, 12820, 3, { w: 480, h: 1720, h0: 300, code: 'pn3' }); L.art('y', 104, 1, 12290, 3, { w: 440, h: 600, h0: 1260, kind: 2 }); K.contact(3, 12200, 12420, 200, 420, 0.4); K.item('Bình lớn và cành bông', () => { L.vase(12300, 310, FF, { h: 420, sx: 0.9, mat: m.lacOat }); L.branches(12300, 310, FF + 410, { h: 620, n: 7, sp: 0.28, r: 19 }); });
    acUnit(12380, 13180, 104, 304, F + 2380, F + 2660, 1); L.rug(3, L.rr(11640, 13120, 1130, 2900, 420, 14), { line: m.boucleO });
    // ---- đèn
    dots('pn3', 'dl', [[11800, 950, CL - 2], [12860, 2450, CL - 2], [13360, 1000, CL - 2, 'trên bàn viết']]); K.E.foot(3, 'x', 11074, 1, 1450, F + 250); K.rec('pn3', 'strip', { x: 11074, y: 1450, txt: 'đèn ngủ cảm biến 1 W' }); cur = G[3]; LAYER = 'tang3'; K.glow('x', 11074, 1, 1190, 1710, 20, 420, { type: 'pool', k: 0.26, st });
    lt(12250, 1650, CL - 320, 1.2, 5.2); lt(12880, 3280, F + 1080, 0.45, 3); lt(12000, 3300, F + 1900, 0.5, 3.2); lt(13480, 1500, F + 1120, 0.4, 2.2);

    K.view(3, 'Tường cuốn, giường', 12600, 760, [12080, 3700, 1230]); K.view(3, 'Bàn viết bên cửa sổ', 11650, 1450, [13700, 1000, 1130]); K.view(3, 'Gương vòm, cửa', 12800, 2900, [12250, 100, 1130]);
    K.spec({ title: 'Hồ sơ · Phòng ngủ 3', style: 'Phòng yên cho khách và ông bà: tường đầu giường cuốn nhẹ lên trần như mép chăn, đầu giường bouclé ba tầng, đèn thấp.',
      palette: [['Kem', '#ebe1d1', 'Ba mặt tường'], ['Lụa yến mạch', '#dcc9a9', 'Tường cuốn đầu giường'], ['Bouclé yến mạch', '#d9c8ad', 'Đầu giường, khung giường'], ['Bouclé ngà', '#efe6d7', 'Ghế, thảm, tầng giữa đầu giường'], ['Sồi sáng', '#cfab7d', 'Khung tủ, bàn viết, táp'], ['Caramel', '#a98460', 'Chăn vắt; gối ôm #ae8662'], ['Vi xi măng ấm', '#d6c7ae', 'Sàn liền']],
      rows: [
        ['Sàn', 'Vi xi măng ấm dày 3 liền mạch, chống trơn, không gờ bậc; nẹp đồng ở ngưỡng. Thảm len góc bo 1 480 × 1 770 có đế chống trượt.'],
        ['Tường cuốn', 'Vách thạch cao dày 100 phẳng mặt cột, đỉnh cuốn vào trần R760 bằng khung thép uốn và hai lớp thạch cao uốn 6,5. Phủ vữa khoáng mịn #dcc9a9, bả liền không nẹp.'],
        ['Trần, len', 'Trần phẳng +2 870. Len 70 × 12 sơn yến mạch.'],
        ['Giường', 'Nệm 1 400 × 2 000, mặt ≈ +510 dễ đứng lên. Đầu giường ba tầng bouclé dài 2 112, cao 1 014, chạy qua sau táp; vỏ tháo giặt từng tầng.'],
        ['Táp, đèn', 'Táp trụ sồi sóng tròn Ø430 × 520 mặt travertine, một khoang mở; đèn nấm 5 W. Công tắc và ổ đôi cao 1 110, với tay từ giường.'],
        ['Tủ áo', '1 995 × 600 kịch trần, 2 cánh lùa khung sồi 58, ô vải lanh bo R230 có tấm lót chắn bụi, tay nắm âm.'],
        ['Bàn viết, ghế', 'Mặt sồi 1 800 × 490, đầu ngoài bo R330, cao 750, chân bầu, 2 ngăn kéo. Ghế lưng ôm bouclé chân sồi, ngồi 455.'],
        ['Tường A', 'Gương vòm toàn thân 480 × 1 720 có quầng sáng; tranh giấy cắt 440 × 600; bình gốm cao 420.'],
        ['Cửa, rèm', 'Cánh sơn kem ô vòm viền sồi. Rèm roman lanh nếp mềm rộng 1 290 lót cản sáng, thêm voan.'],
        ['Đèn', '3 downlight 7 W 3 000 K; LED hắt vòm cuốn 2,1 m và viền gương 24 V 2 700 K dimmer; 2 đèn nấm 5 W; đèn ngủ cảm biến 1 W. Khi đọc lâu thêm bóng 4 000 K. CRI ≥ 90, IP20.'],
        ['Bảo trì, chi phí', 'Hút bụi bouclé hằng tuần, lau vữa khoáng bằng khăn ẩm, giặt rèm 6 tháng/lần. Mức chi phí ước tính: trung bình, phần lớn ở tường cuốn và tủ áo.']],
      note: 'Điều hoà trên tường A thổi dọc lối đi, không thổi thẳng đầu giường. Bậu cửa sổ thấp hơn 900 và có bàn bên dưới: dùng kính dán an toàn, chốt giới hạn mở 100 mm. Bình gốm đặt sát tường, dán đế chống đổ.', replaces: [] });
  },
  };
  return Object.fromEntries(Object.entries(zones).map(([k, f]) => [k, lite(f)]));
})()
