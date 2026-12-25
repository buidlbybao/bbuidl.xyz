{
  // ============================================================================================
  // KIỂU 04 · MID-CENTURY RETRO
  // Ý: nhà phố thập niên 60. Gỗ teak cam nâu đặt trên chân vót xoè, mỗi phòng MỘT mảng màu phẳng lớn, đèn hình cầu / nấm / sputnik, terrazzo hạt to.
  //
  // BẢNG MÀU (60 / 30 / 10)
  //   60  P1 kem #f4ead8 tường · P2 trắng kem #fbf7ee trần · terrazzo kem sàn tầng 1
  //   30  W1 teak #a5683c (đồ gỗ, len, cửa) · mảng màu chính của phòng: mù tạt #cf9136 HOẶC xanh két #2f6f70
  //   10  cam cháy #cb612c · da bò cognac #a9562a · đồng #b98d4b · nâu than #2a2624 (nét mảnh, không làm mảng lớn)
  //   Mỗi phòng: 1 màu tường đậm + 1 màu đối (vải lớn) + 1 chấm. Đã dùng: '02' tường mù tạt, sofa két, da cognac · '05' tường két, đệm mù tạt, chăn cam.
  //   Gợi ý phòng còn lại: bếp = cánh dưới két + gạch cam/kem; WC = terrazzo ướt + gạch vuông một màu (mù tạt / két / cam); phòng ngủ 3 = cam đất nhạt; làm việc = mù tạt hoặc két.
  //
  // QUY TẮC
  //   · Mọi tủ, bàn, giường ĐỨNG TRÊN CHÂN vót xoè (nhìn thấy sàn bên dưới), bịt đầu đồng. Không treo tường trừ kệ String.
  //   · Mảng phẳng lớn, KHÔNG nan gỗ, không chỉ phào, không vữa loang. Hình tròn, nửa tròn, viên thuốc, boomerang là họ hình của kiểu.
  //   · Mỗi phòng 1 đèn "ngôi sao" + 1 tranh hoặc đồ treo lớn (sunburst / đồng hồ bi / tranh hình học), còn lại để trống.
  //   · Không quá 3 màu đậm trong một góc nhìn. Không dùng P1, P2, K.paintMat trên đồ gỗ: dùng L.lac(màu) cho sơn bóng mờ, L.fab(màu) cho vải.
  //   · Không: walnut đen, vải lanh greige, mây đan, đá vân lớn, đèn LED khe chạy dọc tường, đồ hộp sát sàn.
  //
  // QUY ƯỚC HÀM (mm)
  //   · Đồ rời: f(x, y, rot, opt): (x, y) = TÂM đồ trên mặt bằng; rot = độ, 0 → mặt trước nhìn +y (từ tường A ra), 180 → nhìn −y (từ tường B ra), −90 → nhìn +x, 90 → nhìn −x.
  //   · opt.st = tầng (mặc định 1), opt.lift = kê cao thêm (đặt trên thảm: 13). Tự tạo K.item + bóng tiếp xúc; gọi thẳng, đừng bọc thêm K.item. CUỐI MỖI PHÒNG gọi L.done().
  //   · Đồ tường: f, c, d như K.skin (f 'x'|'y', mặt tại c, d = ±1 hướng vào phòng); a = toạ độ dọc tường. Mọi z là TUYỆT ĐỐI (K.F(st) + …), như K.box.
  //   · col = tên màu trong L.C ('cam','mutat','ket','kem','teak','nau','cognac','hong','reu') hoặc '#hex' hoặc vật liệu.
  //   · Hàm có đèn (sputnik, pendant, mushroom, floorLamp, sconce) tự vào lớp 'den'; nhớ K.rec(mã phòng, 'pendant'|'floor'|'table'|'wall', {x, y, txt}) và K.light (≤ 4 mỗi khu).
  //
  // DANH MỤC (L = STY.lib)
  //   Vật liệu  L.C · L.teak L.teakH L.teakD L.brass L.black L.opal L.cream L.boucle L.leather L.mirrorM L.sheer · L.lac(col) L.fab(col, t) L.velvet(col) L.leatherM(col) L.paint(col) L.terrazzo({...}) L.parquet({...}) L.wallTile(col, {w, h})
  //   Khung     L.contact · L.done() · L.round · L.at(x, y, z, rot, build) · L.onWall(f, c, d, a, z, build) · L.leg(p, q, r0, r1) · L.legs(w, d, h, {inset, splay, r}) · L.pad(w, h, t, mat, {c, curve, curveV, tufts}) · L.place(obj, x, y, z, tilt, yaw) · L.disc(x, y, z0, z1, r, mat) · L.ball(x, y, z, r, mat, [sx, sy, sz]) · L.rrect(a0, a1, b0, b1, r)
  //   Ngồi      L.sofa · L.lounge · L.ottoman · L.chair · L.stool · L.bench
  //   Gỗ        L.cabinet({w, d, h, leg, cols}) · L.desk · L.wardrobe · L.roundTable · L.palette · L.stringShelf · L.planter · L.bed
  //   Đèn       L.sputnik · L.pendant('globe'|'bubble'|'dome'|'cone') · L.mushroom · L.floorLamp · L.sconce · L.dl
  //   Treo      L.sunburst · L.ballClock · L.roundMirror · L.art · L.hangAll · L.screen
  //   Nền       L.walls (sơn, gộp lưới: dùng thay cho nhiều K.skin) · L.skirt · L.casing · L.doorSkin · L.arch · L.ceilPanel · L.rug · L.drape · L.cushion · L.vase · L.pot · L.books
  // ============================================================================================
  name: 'Mid-century Retro',
  rail: 'oak', riser: 'white',
  names: { '#f4ead8': 'P1 kem', '#fbf7ee': 'P2 trắng kem', '#a5683c': 'W1 teak', '#cf9136': 'Mù tạt', '#2f6f70': 'Xanh két', '#cb612c': 'Cam cháy', '#ecdcbc': 'P3 kem vàng', '#e8dcc6': 'Terrazzo kem hạt to', '#b57f4c': 'Parquet teak', '#a8755a': 'Gạch đất nung', '#5f9492': 'Két nhạt', '#7a4526': 'Nâu cognac', '#efe4d0': 'Kem bouclé', '#b98d4b': 'Đồng', '#2a2624': 'Nâu than' },
  map: {
    // nền chung
    '#f1ebe0': '#f4ead8', '#faf8f3': '#fbf7ee', '#d8ccba': '#ecdcbc', '#d9cfbf': '#e8dcc6', '#c9a77c': '#b57f4c', '#a89c8b': '#a8755a', '#cfc5b6': '#e8dcc6', '#bfb3a1': '#d6c8ae',
    '#553622': '#a5683c', '#c29a6c': '#c68a52', '#201f1e': '#2a2624', '#a8824c': '#b98d4b', '#ece5d8': '#f1e7d4', '#b9ab98': '#efe4d0', '#6b4a33': '#8a5430', '#7a4a2e': '#a9562a',
    // 01 xe · 08 ban công · 12 sân thượng
    '#8b8172': '#cf9136', '#4f4b45': '#2f6f70', '#5f6355': '#2f6f70', '#8d8672': '#cb612c', '#5b4d3c': '#8a5430', '#93855f': '#cf9136',
    '#b5744f': '#cb612c', '#9a5f3f': '#a84c20', '#66725a': '#2f6f70', '#a9a08c': '#cf9136', '#b09c80': '#c68a52', '#7c8461': '#2f6f70', '#85896b': '#3f8283', '#b88a6e': '#cf9136', '#b7a68c': '#cf9136', '#d9ceba': '#efe4d0', '#a8987f': '#b98d4b',
    // 03 bếp
    '#9db3a0': '#dc8a45', '#7f9785': '#cb612c', '#bcc9ba': '#cf9136', '#93a694': '#cb612c', '#cfccbd': '#f4ead8', '#b98f6d': '#cb612c', '#e9e0cf': '#f1e7d4', '#cbbfa9': '#2f6f70', '#bd9565': '#c68a52', '#d9cdb8': '#efe4d0',
    // 04 thang
    '#c8a878': '#2f6f70', '#b98d54': '#cf9136', '#d2b27a': '#cb612c', '#efe5d4': '#f6ecd9',
    // 06, 10 WC
    '#6f8f86': '#2f6f70', '#aa9d88': '#cf9136', '#e2d8c8': '#f4ead8', '#8d877a': '#cb612c', '#b4925f': '#c68a52', '#8fa296': '#cf9136', '#e4dccd': '#f1e7d4', '#ab8a5e': '#c68a52', '#cdbda4': '#efe4d0', '#e6decf': '#f1e7d4',
    // 07, 11 phòng ngủ · 09 làm việc
    '#c79c86': '#dd9a6a', '#ac8170': '#cb612c', '#b98a74': '#cb612c', '#b9a891': '#cf9136', '#cdbfab': '#efe4d0', '#e3d8c5': '#f1e7d4', '#b99a84': '#cb612c', '#d3bfa5': '#ecc98a', '#a68a72': '#2f6f70',
    '#6e7358': '#cf9136', '#656b55': '#2f6f70', '#686d58': '#cb612c', '#5b5f48': '#2f6f70', '#a98a6c': '#cb612c', '#4b4842': '#2f6f70', '#d9cdb9': '#efe4d0', '#b48f5a': '#cb612c', '#d9cdba': '#efe4d0',
    '#8d9da2': '#2f6f70', '#9baaae': '#5f9492', '#7f8f94': '#2f6f70', '#c3bcae': '#cf9136', '#cfc6b6': '#ecc98a', '#b99c70': '#c68a52', '#b08c62': '#c68a52',
  },

  // ---------------------------------------------------------------- VẬT LIỆU CHUNG CẢ NHÀ
  theme() {
    const L = STY.lib;
    K.setM('p1', () => K.paintMat('#f4ead8')); K.setM('p2', () => K.paintMat('#fbf7ee')); K.setM('p3', () => K.paintMat('#ecdcbc'));
    K.setM('floorT1', () => L.terrazzo({}));                                                              // G1 terrazzo kem hạt 12–55 mm, 600 × 600, ron 2
    K.setM('floorWet', () => L.terrazzo({ tile: 300, max: 24, base: '#e6dfcb', chips: ['#2f6f70', '#5f9492', '#cf9136', '#fffaf0', '#7a4526'], rough: 0.6 }));   // G4 terrazzo nhám 300 × 300
    K.setM('floorOak', () => L.parquet({}));                                                              // G2 parquet teak ô 120 × 120, 5 nan, xoay xen kẽ
    K.setM('floorOut', () => K.tile({ w: 200, h: 200, joint: 5, base: '#a8755a', grout: '#8f7d69', vary: 0.018, style: 'plain', nx: 6, ny: 6, scale: 1, rough: 0.85 }));   // G3 gạch đất nung 200 × 200 nhám
    K.setM('walnut', () => L.woodM('#a5683c', 'v')); K.setM('walnutH', () => L.woodM('#a5683c', 'h')); K.setM('oak', () => L.woodM('#c68a52', 'v')); K.setM('oakH', () => L.woodM('#c68a52', 'h'));
    K.setM('black', () => K.std({ color: '#2a2624', roughness: 0.45, metalness: 0.35 })); K.setM('brass', () => K.std({ color: '#b98d4b', roughness: 0.32, metalness: 0.55 }));
    K.setM('linen', () => K.fabric('#f1e7d4', 24)); K.setM('greigeF', () => K.fabric('#efe4d0', 24));
    K.setM('shade', () => L.opal); K.setM('ceramicW', () => K.phy({ color: '#f6eedd', roughness: 0.22, clearcoat: 0.5 }));
    for (const k of ['wall', 'wallDS']) MAT[k].color.set('#f4ead8'); MAT.gyp.color.set('#fbf7ee'); MAT.tile.color.set('#e8dcc6');
    { const m = L.woodM('#a5683c', 'v'); const t = m.map.clone(); t.repeat.set(1, 1); t.needsUpdate = true; MAT.walnutV.map = t; MAT.walnutV.roughness = 0.45; MAT.walnutV.needsUpdate = true; }   // khối box() gốc dùng UV 0–1
    MAT.oak.color.set('#e8a67a'); MAT.walnutIn.color.set('#5a3620'); MAT.greige.color.set('#2f6f70'); MAT.greige.roughness = 0.5; MAT.greigeIn.color.set('#1f4a4b'); MAT.fabric.color.set('#cb612c'); MAT.ceramic.color.set('#f6eedd');
  },

  lib: (() => {
    const L = {}, mem = {}, mm = (k, f) => mem[k] ??= f(), get = (k, f) => Object.defineProperty(L, k, { get: () => mm(k, f), enumerable: true });
    const C = L.C = { cam: '#cb612c', mutat: '#cf9136', ket: '#2f6f70', ketNhat: '#5f9492', kem: '#f1e7d4', teak: '#a5683c', nau: '#7a4526', than: '#2a2624', cognac: '#a9562a', hong: '#dd9a6a', reu: '#7d7a3a' };
    const hex = c => C[c] || c, isM = c => c && c.isMaterial, nc = { cast: false }, D2 = Math.PI / 180;
    const DS = m => { const n = m.clone(); n.side = THREE.DoubleSide; return n; };

    // ================= VẬT LIỆU
    Object.defineProperty(L, 'teak', { get: () => K.M.walnut }); Object.defineProperty(L, 'teakH', { get: () => K.M.walnutH });
    Object.defineProperty(L, 'brass', { get: () => K.M.brass }); Object.defineProperty(L, 'black', { get: () => K.M.black });
    get('teakD', () => K.std({ color: '#5d3821', roughness: 0.7 }));                                      // mép lùi, lòng tủ, khe
    get('opal', () => K.std({ color: '#fbf0da', roughness: 0.35, emissive: '#ffd59a', emissiveIntensity: 0.62 }));   // thuỷ tinh trắng sữa có bóng đèn
    L.lac = c => isM(c) ? c : c === 'teak' ? K.M.walnut : mm('lac' + hex(c), () => K.phy({ color: hex(c), roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.4 }));   // sơn bóng mờ cho đồ gỗ, đèn, gốm
    L.fab = (c, t = 18) => isM(c) ? c : mm('fab' + hex(c) + t, () => DS(K.fabric(hex(c), t)));
    L.velvet = c => isM(c) ? c : mm('vel' + hex(c), () => { const m = K.phy({ color: hex(c), roughness: 0.85, sheen: 0.7, sheenRoughness: 0.45, side: THREE.DoubleSide }); m.sheenColor.set(hex(c)).lerp(new THREE.Color('#ffffff'), 0.35); return m; });
    L.leatherM = c => isM(c) ? c : mm('lea' + hex(c), () => { const k = K.cvs(256), g = k.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); K.speck(g, 256, 256, 5000, 0.3, 1, 3); return K.phy({ color: hex(c), roughness: 0.5, clearcoat: 0.12, clearcoatRoughness: 0.5, bumpMap: K.tx(k, 90, 90, false), bumpScale: 0.5, side: THREE.DoubleSide }); });
    L.paint = c => K.paintMat(hex(c));                                                                    // CHỈ cho tường
    get('cream', () => L.lac('kem')); get('leather', () => L.leatherM('cognac'));
    get('boucle', () => { const k = K.cvs(256), g = k.getContext('2d'), b = K.cvs(256), q = b.getContext('2d'); g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, 256, 256); q.fillStyle = '#606060'; q.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1500; i++) { const x = K.R(0, 256), y = K.R(0, 256), r = K.R(3, 7), v = K.R(205, 255); g.strokeStyle = `rgba(${v},${v},${v},.7)`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, K.R(3, 6)); g.stroke(); q.strokeStyle = `rgba(255,255,255,${K.R(0.2, 0.7)})`; q.lineWidth = 2.4; q.beginPath(); q.arc(x, y, r, 0, K.R(3, 6)); q.stroke(); }
      return K.std({ color: '#efe4d0', map: K.tx(k, 150), bumpMap: K.tx(b, 150, 150, false), bumpScale: 1.6, roughness: 1, side: THREE.DoubleSide }); });
    get('sheer', () => K.std({ color: '#f9f0de', roughness: 1, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
    get('mirrorM', () => { const c = K.cvs(512), g = c.getContext('2d'); g.fillStyle = '#d9d2c2'; g.fillRect(0, 0, 512, 512); g.filter = 'blur(26px)'; g.fillStyle = '#f2ecdf'; g.fillRect(-40, -40, 600, 200); g.fillStyle = '#c9b793'; g.fillRect(300, 130, 260, 230); g.fillStyle = '#b48a62'; g.fillRect(-40, 360, 600, 200); g.fillStyle = '#f7f5ee'; g.fillRect(70, 120, 150, 220); g.filter = 'none';
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return K.phy({ map: t, roughness: 0.1, clearcoat: 0.6 }); });
    // teak: vân sọc cam nâu + vân núi thưa. Ảnh 900 × 1 800 mm
    L.woodM = (h, dir = 'v') => mm('wd' + h + dir, () => { const W = 768, H = 1536, c = K.cvs(W, H), g = c.getContext('2d'), base = new THREE.Color(h), hx = l => '#' + base.clone().offsetHSL(0, 0.02, l).getHexString(); g.fillStyle = h; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 34; i++) { const x = K.R(0, W), w = K.R(16, 90), l = K.R(-0.045, 0.05); g.globalAlpha = 0.35; for (const o of [-W, 0, W]) { const q = g.createLinearGradient(x + o, 0, x + o + w, 0), k = hx(l); q.addColorStop(0, k + '00'); q.addColorStop(0.5, k); q.addColorStop(1, k + '00'); g.fillStyle = q; g.fillRect(x + o, 0, w, H); } }
      for (let i = 0; i < 150; i++) { g.strokeStyle = hx(K.R(-0.2, -0.1)); g.globalAlpha = K.R(0.06, 0.24); g.lineWidth = K.R(0.6, 2); const x0 = K.R(0, W), a = K.R(1, 6), n = Math.round(K.R(1, 3)), p = K.R(0, 6); g.beginPath(); for (let y = 0; y <= H; y += 16) g.lineTo(x0 + Math.sin(y / H * 2 * Math.PI * n + p) * a, y); g.stroke(); }
      for (const [cx, cy, s] of [[W * 0.28, H * 0.62, 1], [W * 0.78, H * 0.3, -1]]) for (let k = 0; k < 9; k++) { g.strokeStyle = hx(-0.16); g.globalAlpha = 0.17; g.lineWidth = 1.7; const w = 9 + k * 8.5, L0 = 90 + k * 62; g.beginPath(); for (let u = -1; u <= 1.001; u += 0.05) g.lineTo(cx + u * w, cy + s * (L0 * (1 - Math.abs(u) ** 2.4) - L0 * 0.35)); g.stroke(); }
      g.globalAlpha = 1; for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(50,22,6,${K.R(0.05, 0.22)})`; g.fillRect(K.R(0, W), K.R(0, H), 1, K.R(5, 26)); }
      const t = K.tx(c, 900, 1800); if (dir === 'h') t.rotation = Math.PI / 2; return K.std({ map: t, roughness: 0.46 }); });
    // terrazzo hạt to: tile = cạnh viên mm; max = cỡ hạt lớn nhất mm; rỗng ron 2 mm
    L.terrazzo = ({ tile = 600, max = 56, base = '#e8dcc6', grout = '#cdbfa6', chips = ['#cb612c', '#2f6f70', '#cf9136', '#7a4526', '#fffaf0', '#c4ad8a', '#fffaf0', '#d9a987'], rough = 0.42 } = {}) => mm('ter' + [tile, max, base, chips.join()].join('|'), () => {
      const n = Math.round(1800 / tile), P = 2048, k = P / (n * tile), c = K.cvs(P), g = c.getContext('2d'), T = tile * k; g.fillStyle = base; g.fillRect(0, 0, P, P);
      for (let r = 0; r < n; r++) for (let i = 0; i < n; i++) { const x0 = i * T, y0 = r * T, put = []; g.save(); g.beginPath(); g.rect(x0, y0, T, T); g.clip(); g.fillStyle = '#' + new THREE.Color(base).offsetHSL(0, 0, K.R(-0.012, 0.012)).getHexString(); g.fillRect(x0, y0, T, T);
        const chip = (s, al) => { let x, y, t = 0; do { x = K.R(0, T); y = K.R(0, T); } while (t++ < 14 && put.some(p => Math.hypot(p[0] - x, p[1] - y) < (p[2] + s) * 0.54)); if (t > 14) return; put.push([x, y, s]); const m = 5 + Math.floor(K.R(0, 3)), a = K.R(0, 6.3), e = K.R(0.62, 1), b = K.R(0, 3.1); g.fillStyle = chips[Math.floor(K.R(0, chips.length))]; g.globalAlpha = al; g.beginPath(); for (let v = 0; v < m; v++) { const q = a + v * 6.283 / m + K.R(-0.25, 0.25), d = s / 2 * K.R(0.78, 1.05), u = Math.cos(q) * d, w = Math.sin(q) * d * e; g.lineTo(x0 + x + u * Math.cos(b) - w * Math.sin(b), y0 + y + u * Math.sin(b) + w * Math.cos(b)); } g.closePath(); g.fill(); g.globalAlpha = 1; };
        const A = (tile / 600) ** 2 * (56 / max) ** 2; for (let j = 0; j < 34 * A; j++) chip(K.R(0.55, 1) * max * k, 0.94); for (let j = 0; j < 80 * A; j++) chip(K.R(0.22, 0.45) * max * k, 0.9); for (let j = 0; j < 150 * A; j++) chip(K.R(0.08, 0.18) * max * k, 0.75);
        g.restore(); g.strokeStyle = grout; g.lineWidth = Math.max(1.4, 2.4 * k); g.strokeRect(x0, y0, T, T); }
      return K.std({ map: K.tx(c, n * tile), roughness: rough }); });
    // parquet ngón: ô s × s, n nan, ô kề nhau xoay 90°
    L.parquet = ({ s = 120, n = 5, base = '#b57f4c', rough = 0.46 } = {}) => mm('par' + s + n + base, () => { const P = 1536, N = 8, q = P / N, c = K.cvs(P), g = c.getContext('2d');
      for (let r = 0; r < N; r++) for (let i = 0; i < N; i++) for (let j = 0; j < n; j++) { const v = (r + i) % 2, a = q / n, x = i * q + (v ? j * a : 0), y = r * q + (v ? 0 : j * a), w = v ? a : q, h = v ? q : a; g.fillStyle = '#' + new THREE.Color(base).offsetHSL(K.R(-0.006, 0.006), K.R(-0.03, 0.03), K.R(-0.04, 0.045)).getHexString(); g.fillRect(x, y, w, h);
        for (let l = 0; l < 7; l++) { g.fillStyle = `rgba(70,34,12,${K.R(0.04, 0.16)})`; v ? g.fillRect(x + K.R(0, w), y, K.R(0.8, 2), h) : g.fillRect(x, y + K.R(0, h), w, K.R(0.8, 2)); } g.fillStyle = 'rgba(60,30,12,.32)'; g.fillRect(x, y, w, 1.3); g.fillRect(x, y, 1.3, h); }
      return K.std({ map: K.tx(c, N * s), roughness: rough }); });
    L.wallTile = (c, { w = 100, h = 100, joint = 3, grout = '#efe5d2' } = {}) => mm('wt' + hex(c) + w + h, () => K.tile({ w, h, joint, base: hex(c), grout, vary: 0.03, style: 'glaze', nx: Math.max(2, Math.round(900 / w)), ny: Math.max(2, Math.round(900 / h)), scale: 1.4, rough: 0.24 }));   // gạch men một màu cho WC, bếp

    // ================= KHUNG DỰNG
    // nhóm cục bộ: trong build, gốc = (x, y, z); mặt trước của đồ = +y cục bộ
    L.at = (x, y, z, rot, build) => { const g = new THREE.Group(), pc = cur; cur = g; try { build(); } finally { cur = pc; } g.position.copy(V3([x, y, z])); g.rotation.y = -rot * D2; cur.add(g); return g; };
    // trên tường: x cục bộ dọc tường, +y nhô ra phòng, z cao
    L.onWall = (f, c, d, a, z, build) => f === 'y' ? L.at(a, c, z, d > 0 ? 0 : 180, build) : L.at(c, a, z, d > 0 ? -90 : 90, build);
    L.place = (o, x, y, z, tilt = 0, yaw = 0, roll = 0) => { o.position.copy(V3([x, y, z])); o.rotation.set(tilt, yaw, roll, 'YXZ'); return o; };   // tilt > 0: mép −y nhấc lên (tựa lưng, mặt nhìn +y)
    L.grid = (nu, nv, f, mat, opt) => { const p = [], uv = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z, s, t] = f(i / nu, j / nv); p.push(x * S, z * S, y * S); uv.push(s, t); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return add(g, mat, opt); };
    // đệm phồng / vỏ ván uốn: w theo x, h theo y, dày t; c 0 vuông → 1 tròn; curve = cong ngang (mm ở mép), curveV = cong dọc; tufts [[a, b]…] (−1…1) = nút rút; pow nhỏ → mặt phẳng, mép đứng
    L.pad = (w, h, t, mat, { c = 0.22, curve = 0, curveV = 0, tufts = [], pow = 0.42, n = tufts.length ? 14 : 9, dip = 0.55 } = {}) => { const g0 = new THREE.Group(), pc = cur; cur = g0;
      for (const s of [1, -1]) L.grid(n, n, (u, v) => { const e = q => Math.sin((q * 2 - 1) * Math.PI / 2), a = s * e(u), b = e(v), X = a * Math.sqrt(1 - c * b * b / 2) * w / 2, Y = b * Math.sqrt(1 - c * a * a / 2) * h / 2; let k = Math.pow(Math.max(0, (1 - a ** 6) * (1 - b ** 6)), pow); if (s > 0) for (const [p, q] of tufts) k -= dip * Math.exp(-(((X - p * w / 2) ** 2 + (Y - q * h / 2) ** 2) / 1500)); return [X, Y, s * k * t / 2 + curve * a * a + curveV * b * b, X, Y]; }, mat);
      for (const [p, q] of tufts) L.ball(p * w / 2, q * h / 2, (1 - dip) * t / 2 + curve * p * p + curveV * q * q + 1, 9, mat, [1, 1, 0.5]);
      cur = pc; cur.add(g0); return g0; };
    // gối ôm: L.cushion(x, y, z tâm, w, h, t, tilt, col | vật liệu, yaw), mặt nhìn +y cục bộ
    L.cushion = (x, y, z, w, h, t, tilt, m, yaw = 0) => L.place(L.pad(w, h, t, isM(m) ? m : L.fab(m), { c: 0.0, pow: 0.55, n: 12 }), x, y, z, tilt, yaw);
    L.round = (x0, x1, y0, y1, z0, z1, r, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, r <= 14 ? 1 : 3, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); };   // như K.round, bo nhỏ thì nhẹ lưới
    L.ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const n = r < 32 ? 12 : r < 70 ? 16 : 24, m = add(new THREE.SphereGeometry(r * S, n, Math.round(n * 0.66)), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };   // cầu nhẹ lưới
    const uvs = (m, su, sv) => { const u = m.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * su, u.getY(i) * sv); return m; };
    // chân vót tròn: p chân đất, q đầu trên; bịt đồng 34 mm
    L.leg = (p, q, r0 = 11, r1 = 20, mat = K.M.walnut, cap = true) => { const P = V3(p), Q = V3(q), d = Q.clone().sub(P), n = d.clone().normalize(), rot = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n), cy = (a, b, ra, rb, m) => { const o = add(new THREE.CylinderGeometry(rb * S, ra * S, (b - a) * d.length(), r1 < 8 ? 6 : 12, 1, r1 < 8), m); o.quaternion.copy(rot); o.position.copy(P).addScaledVector(d, (a + b) / 2); return uvs(o, 130, (b - a) * d.length() / S); };
      const k = cap ? Math.min(0.3, 34 * S / d.length()) : 0, rk = r0 + (r1 - r0) * k; if (cap) cy(0, k, r0, rk + 0.6, K.M.brass); return cy(k, 1, rk, r1, mat); };
    // 4 chân xoè cho mặt w × d, cao h (gốc cục bộ)
    L.legs = (w, d, h, { inset = 95, insetY = Math.min(inset, d * 0.24), splay = Math.min(55, h * 0.2), r = [11, 20], mat } = {}) => { for (const a of [-1, 1]) for (const b of [-1, 1]) L.leg([a * (w / 2 - inset + splay), b * (d / 2 - insetY + splay * 0.6), 0], [a * (w / 2 - inset), b * (d / 2 - insetY), h], ...r, mat); };
    L.circ = (x, y, r, n = 40) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]);
    L.disc = (x, y, z0, z1, r, mat) => K.ext('z', L.circ(x, y, r), z0, z1, mat);                             // đĩa tròn có UV mm (vân gỗ đúng)
    L.rrect = (a0, a1, b0, b1, r, n = 8) => { const o = []; for (const [cx, cy, s] of [[a1 - r, b1 - r, 0], [a0 + r, b1 - r, 1], [a0 + r, b0 + r, 2], [a1 - r, b0 + r, 3]]) for (let i = 0; i <= n; i++) { const t = (s + i / n) * Math.PI / 2; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return o; };
    const base = o => K.F(o.st ?? 1) + 3 + (o.lift || 0);
    // bóng tiếp xúc: L.contact(như K.contact) rồi gọi L.done() MỘT lần ở cuối phòng để gộp hết bóng thành 1 lưới (nhẹ máy)
    const cq = []; L.contact = (...a) => { const m = K.contact(...a); m.userData.st = a[0]; cq.push(m); return m; };
    L.done = () => { const by = {}; for (const m of cq.splice(0)) (by[m.userData.st] ??= []).push(m); for (const l of Object.values(by)) { if (l.length < 2) continue; const p = l[0].parent, g = mergeGeometries(l.map(m => { m.updateMatrix(); return m.geometry.clone().applyMatrix4(m.matrix); })), o = new THREE.Mesh(g, l[0].material); o.material.opacity = 0.44; o.renderOrder = 2; l.forEach(m => m.removeFromParent()); K.on('san', () => p.add(o)); } };
    const shadow = (x, y, rot, w, d, o, k = 0.4) => { L.contact(...(() => { const c = Math.abs(Math.cos(rot * D2)), s = Math.abs(Math.sin(rot * D2)), W = (w * c + d * s) / 2 - 30, H = (w * s + d * c) / 2 - 30; return [o.st ?? 1, x - W, x + W, y - H, y + H, k, 5 + (o.lift || 0)]; })()); };
    const unit = (name, x, y, rot, w, d, o, build, k) => { shadow(x, y, rot, w, d, o, k); return K.item(o.name || name, () => L.at(x, y, base(o), rot, build)); };

    // ================= ĐỒ NGỒI
    // sofa khung teak, tựa rút nút, tay ốp teak. seat = 430
    L.sofa = (x, y, rot, o = {}) => { const { w = 1960, d = 850, n = 3, col = 'ket', bolster = 'cam' } = o, m = isM(col) ? col : L.velvet(col); return unit('Sofa ' + n + ' chỗ ' + w + ' × ' + d, x, y, rot, w, d, o, () => {
      const W = w / 2, B = -d / 2, Fr = d / 2, iw = (w - 150) / n; L.legs(w, d, 175, { inset: 130, r: [12, 22] });
      L.round(-W, W, B + 50, Fr - 30, 175, 222, 8, K.M.walnutH); L.round(-W + 24, W - 24, B + 60, Fr - 40, 222, 300, 14, m);
      for (const s of [-1, 1]) { L.round(s > 0 ? W - 72 : -W, s > 0 ? W : -W + 72, B + 30, Fr - 40, 215, 560, 26, m); L.round(s > 0 ? W - 84 : -W - 8, s > 0 ? W + 8 : -W + 84, B + 24, Fr - 20, 560, 584, 10, K.M.walnutH); }
      { const b = L.round(-W + 70, W - 70, -36, 36, -280, 280, 28, m); b.position.copy(V3([0, B + 78, 545])); b.rotation.x = -0.14; }
      for (let i = 0; i < n; i++) { const c = -W + 75 + iw * (i + 0.5); L.round(c - iw / 2 + 2, c + iw / 2 - 2, B + 170, Fr, 298, 432, 40, m); L.place(L.pad(iw - 6, 430, 190, m, { c: 0.08, tufts: [[-0.36, 0], [0.36, 0]], pow: 0.36 }), c, B + 200, 622, 1.38); }
      if (bolster) for (const s of [-1, 1]) { const q = K.cyl(0, 0, -215, 215, 82, L.fab(bolster), { seg: 20 }); q.rotation.x = Math.PI / 2; q.position.copy(V3([s * (W - 160), 40, 512])); for (const e of [-1, 1]) L.ball(s * (W - 160), 40 + e * 215, 512, 12, L.fab(bolster)); }
    }, 0.5); };
    // ghế thư giãn vỏ ván teak uốn, đệm da rút nút; tuỳ chọn đôn. Chỗ đứng ≈ 780 × 820
    const star = (z, r, n, m) => { K.cyl(0, 0, 40, z, 24, m, { r2: 20, seg: 16 }); for (let i = 0; i < n; i++) { const a = (i + 0.25) * 2 * Math.PI / n; K.bar([Math.cos(a) * 14, Math.sin(a) * 14, 62], [Math.cos(a) * r, Math.sin(a) * r, 18], 30, 22, m); K.cyl(Math.cos(a) * r, Math.sin(a) * r, 0, 14, 14, m, { seg: 12 }); } };
    const shell = (w, h, t, x, y, z, tilt, m, cv, tf, c = 0.3) => { const n = [0, -Math.sin(tilt) * -1, Math.cos(tilt)], q = t / 2 + 12; L.place(L.pad(w + 34, h + 34, 16, K.M.walnut, { c, curve: cv, pow: 0.12 }), x, y - n[1] * q, z - n[2] * q, tilt); L.place(L.pad(w, h, t, m, { c, curve: cv, tufts: tf, pow: 0.4 }), x, y, z, tilt); };
    L.lounge = (x, y, rot, o = {}) => { const m = o.col ? L.leatherM(o.col) : o.boucle ? L.boucle : L.leather, tf = [[-0.4, 0], [0.4, 0]]; return unit(o.boucle ? 'Ghế thư giãn bouclé' : 'Ghế thư giãn da cognac', x, y, rot, 640, 660, o, () => {
      star(300, 310, 5, K.M.black); K.box(-130, 130, -120, 150, 296, 312, K.M.black);
      shell(580, 560, 130, 0, 70, 400, -0.2, m, 34, [[-0.4, 0.05], [0.4, 0.05]]); shell(600, 330, 120, 0, -262, 610, 1.2, m, 62, tf, 0.26); shell(590, 300, 120, 0, -372, 892, 1.24, m, 62, tf, 0.34);
      for (const s of [-1, 1]) { K.bar([s * 215, -330, 560], [s * 215, -440, 860], 34, 8, K.M.black); L.place(L.pad(120, 370, 62, m, { c: 0.4, n: 10 }), s * 336, -62, 556, -0.08); L.place(L.pad(112, 350, 14, K.M.walnut, { c: 0.4, pow: 0.12, n: 10 }), s * 336, -62, 520, -0.08); K.bar([s * 345, -190, 535], [s * 300, -268, 590], 46, 10, K.M.black); } }, 0.5); };
    L.ottoman = (x, y, rot, o = {}) => { const m = o.col ? L.leatherM(o.col) : o.boucle ? L.boucle : L.leather; return unit('Đôn gác chân', x, y, rot, 520, 440, o, () => { star(268, 235, 4, K.M.black); K.box(-100, 100, -90, 90, 264, 280, K.M.black); shell(560, 450, 130, 0, 0, 362, -0.04, m, 34, [[-0.4, 0], [0.4, 0]]); }, 0.42); };
    // ghế vỏ đúc một màu, chân teak chụm (bàn làm việc, bàn ăn, trang điểm); ngồi 440
    L.chair = (x, y, rot, o = {}) => { const m = L.lac(o.col || 'cam'), Q = DS(m); return unit('Ghế vỏ đúc chân teak', x, y, rot, 430, 430, o, () => { for (const a of [-1, 1]) for (const b of [-1, 1]) L.leg([a * 205, b * 200, 0], [a * 120, b * 105, 405], 10, 15); for (const a of [-1, 1]) { K.bar([a * 175, 165, 140], [-a * 135, -118, 330], 7, 7, K.M.black); } K.box(-130, 130, -115, 115, 400, 412, K.M.black);
      // vỏ liền: mặt ngồi cong lên thành tựa
      const f = (u, v, e) => { const a = u * 2 - 1, t = v, wx = (t < 0.5 ? 235 - 20 * (1 - t * 2) : 235 - 50 * ((t - 0.5) * 2) ** 2) * Math.max(0.2, 1 - (Math.abs(t - 0.5) * 2) ** 10) ** 0.3; let Y, Z; if (t < 0.55) { const q = t / 0.55; Y = 225 - q * 370; Z = 438 - 22 * Math.sin(q * Math.PI) - 14 * (1 - q) ** 4; } else { const q = (t - 0.55) / 0.45; Y = -145 - 85 * Math.sin(q * 1.25); Z = 438 + 375 * q ** 1.18; } const dish = a * a * (t < 0.55 ? 46 * Math.sin(Math.min(1, t * 1.9) * 1.5) : 0), wrap = a * a * (t > 0.4 ? 60 * Math.min(1, (t - 0.4) * 3) : 0); return [a * wx, Y + wrap - (t > 0.55 ? e : 0), Z + dish - (t > 0.55 ? 0 : e), a, t]; };
      L.grid(16, 24, (u, v) => f(u, v, 0), Q); L.grid(16, 24, (u, v) => f(u, v, 7), Q); if (o.seat !== false) L.place(L.pad(360, 350, 40, L.fab(o.seat || 'kem'), { c: 0.5, curve: 16 }), 0, 35, 440, -0.05); }); };
    L.stool = (x, y, o = {}) => { const { r = 190, h = 450, col = 'mutat' } = o; return unit('Đôn tròn Ø' + 2 * r, x, y, 0, 2 * r, 2 * r, o, () => { for (let i = 0; i < 4; i++) { const a = (i + 0.5) * Math.PI / 2; L.leg([Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, 0], [Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, h - 105], 10, 17); } L.disc(0, 0, h - 106, h - 84, r - 6, K.M.walnutH); K.lathe(0, 0, h - 84, [[0, 0], [r - 8, 0], [r, 20], [r, 54], [r - 18, 76], [r * 0.5, 84], [0, 86]], L.fab(col), 40); L.ball(0, 0, h + 1, 10, L.fab(col), [1, 1, 0.5]); }); };
    L.bench = (x, y, rot, o = {}) => { const { w = 1100, d = 380, h = 440, col = 'mutat' } = o; return unit('Băng ngồi ' + w + ' × ' + d, x, y, rot, w, d, o, () => { L.legs(w, d, h - 100, { inset: 120 }); L.round(-w / 2, w / 2, -d / 2, d / 2, h - 100, h - 70, 8, K.M.walnutH); if (col) { const n = Math.max(1, Math.round(w / 420)), q = (w - 20) / n; for (let i = 0; i < n; i++) L.place(L.pad(q - 4, d - 16, 90, L.fab(col), { c: 0.04, tufts: [[0, 0]], pow: 0.3 }), -w / 2 + 10 + q * (i + 0.5), 0, h - 28); } }); };

    // ================= ĐỒ GỖ
    // tủ trên chân. cols: [{ k: 'door' | 'drawers' | 'open', col, w: tỉ lệ, n: số ngăn kéo, pull: 'disc' | 'cut' | 'bar', side: ±1 }]; h = cao tổng, leg = cao chân
    L.cabinet = (x, y, rot, o = {}) => { const { w = 1600, d = 420, h = 720, leg = 190, cols = [{ k: 'door' }, { k: 'drawers' }, { k: 'door' }], t = 22 } = o; return unit('Tủ teak ' + w + ' × ' + d + ' × ' + h, x, y, rot, w, d, o, () => {
      const W = w / 2, D = d / 2; L.legs(w, d, leg - 26, { inset: Math.min(170, w * 0.17), insetY: d * 0.2, r: [11, 21] }); for (const s of [-1, 1]) K.box(-W + 110, W - 110, s * d * 0.3 - 12, s * d * 0.3 + 12, leg - 28, leg, K.M.walnutH);
      K.box(-W, W, -D, D, h - t, h, K.M.walnutH); K.box(-W, W, -D, D, leg, leg + t, K.M.walnutH); for (const s of [-1, 1]) K.box(s > 0 ? W - t : -W, s > 0 ? W : -W + t, -D, D, leg + t, h - t, K.M.walnut);
      K.box(-W + t, W - t, -D, -D + 8, leg + t, h - t, L.teakD); const sum = cols.reduce((a, c) => a + (c.w || 1), 0), iw = w - 2 * t, z0 = leg + t, z1 = h - t; let a = -W + t;
      cols.forEach((c, i) => { const cw = iw * (c.w || 1) / sum, b = a + cw, m = L.lac(c.col || 'teak'), pf = D - 10, yb = pf - 20; if (i) K.box(a - 8, a + 8, -D + 8, D - 32, z0, z1, L.teakD);
        const pull = (px, pz, R = 26) => { if (c.pull === 'bar') { L.round(px - 60, px + 60, pf, pf + 20, pz - 5, pz + 5, 4, K.M.brass); return; } const o1 = K.cyl(0, 0, 0, 5, R, c.pull === 'cut' ? L.teakD : K.M.brass, { seg: 28 }); o1.rotation.x = Math.PI / 2; o1.position.copy(V3([px, pf + (c.pull === 'cut' ? 0 : 5), pz])); if (c.pull !== 'cut') { const o2 = K.cyl(0, 0, 0, 14, 8, K.M.brass, { seg: 14 }); o2.rotation.x = Math.PI / 2; o2.position.copy(V3([px, pf + 12, pz])); } };
        if (c.k === 'open') { K.box(a, b, -D + 8, D - 30, (z0 + z1) / 2 - 8, (z0 + z1) / 2 + 8, K.M.walnutH); } else if (c.k === 'drawers') { const n = c.n || 3, dh = (z1 - z0) / n; K.box(a, b, yb - 14, yb - 4, z0, z1, L.teakD); for (let j = 0; j < n; j++) { K.box(a + 2.5, b - 2.5, yb, pf, z0 + j * dh + 2.5, z0 + (j + 1) * dh - 2.5, c.col ? m : K.M.walnutH); pull((a + b) / 2, z0 + (j + 0.5) * dh, 17); } }
        else { K.box(a, b, yb - 14, yb - 4, z0, z1, L.teakD); K.box(a + 2.5, b - 2.5, yb, pf, z0 + 2.5, z1 - 2.5, m); pull((c.side ?? (i % 2 ? -1 : 1)) > 0 ? b - 52 : a + 52, (z0 + z1) / 2); } a = b; }); }, 0.42); };
    // bàn viết: mặt bo, 2 hộc mỏng, chân xoè
    L.desk = (x, y, rot, o = {}) => { const { w = 1200, d = 560, h = 745, drawers = ['kem', 'cam'] } = o; return unit('Bàn teak ' + w + ' × ' + d, x, y, rot, w, d, o, () => { const W = w / 2, D = d / 2; L.legs(w, d, h - 118, { inset: 85, insetY: Math.min(75, d * 0.2), splay: 48, r: [12, 23] }); L.round(-W, W, -D, D, h - 26, h, 9, K.M.walnutH); K.box(-W + 40, W - 40, -D + 10, D - 34, h - 122, h - 26, K.M.walnutH);
      const n = drawers.length, q = (w - 80) / n; drawers.forEach((c, i) => { const a = -W + 40 + i * q; K.box(a + 3, a + q - 3, D - 34, D - 16, h - 118, h - 30, L.lac(c)); const p = K.cyl(0, 0, 0, 16, 12, K.M.brass, { seg: 16 }); p.rotation.x = Math.PI / 2; p.position.copy(V3([a + q / 2, D - 8, h - 74])); }); }); };
    // tủ áo: khung teak, cánh phẳng; mỗi CẶP cánh có một đĩa tay nắm chẻ đôi. doors: màu từng cánh; disc: 'brass' | màu | mảng màu theo cánh; h = tổng cao, top = cao khoang trên (0 = không)
    L.wardrobe = (x, y, rot, o = {}) => { const { w = 1690, d = 598, h = 2860, top = 520, doors = ['teak', 'teak', 'kem', 'kem'], disc = 'brass', R = 150, zd = 1060 } = o; return unit('Tủ áo ' + doors.length + ' cánh ' + w + ' × ' + d, x, y, rot, w, d, o, () => { const W = w / 2, D = d / 2, k = 90, t = 24, n = doors.length, q = (w - 2 * t) / n, zs = h - top;
      K.box(-W + 20, W - 20, -D, D - 60, 0, k, L.teakD); for (const s of [-1, 1]) K.box(s > 0 ? W - t : -W, s > 0 ? W : -W + t, -D, D, 0, h, K.M.walnut); K.box(-W + t, W - t, -D, D, h - t, h, K.M.walnutH); K.box(-W + t, W - t, -D, D, k, k + t, K.M.walnutH); if (top) K.box(-W + t, W - t, -D, D, zs - 12, zs + 12, K.M.walnutH); K.box(-W + t, W - t, -D, D - 34, k + t, h - t, L.teakD);
      doors.forEach((c, i) => { const a = -W + t + i * q, b = a + q, m = L.lac(c), f = D - 6; K.box(a + 2, b - 2, D - 28, f, k + t + 3, (top ? zs - 12 : h - t) - 3, m); if (top) K.box(a + 2, b - 2, D - 28, f, zs + 15, h - t - 3, L.lac(o.topCol || c)); const s = i % 2 ? 1 : -1, e = s > 0 ? a + 3 : b - 3, p = []; for (let j = 0; j <= 24; j++) { const u = -Math.PI / 2 + Math.PI * j / 24; p.push([e + s * Math.cos(u) * R, zd + Math.sin(u) * R]); } const dk = Array.isArray(disc) ? disc[i] : disc, dm = dk === 'brass' ? K.M.brass : dk === 'teak' ? K.M.walnut : L.lac(dk); K.ext('y', p, f, f + 14, dm); }); }, 0.45); };
    L.roundTable = (x, y, o = {}) => { const { r = 200, h = 480, col = 'teak', legs = 3 } = o; return unit('Bàn tròn Ø' + 2 * r, x, y, 0, 2 * r, 2 * r, o, () => { for (let i = 0; i < legs; i++) { const a = (i + 0.2) * 2 * Math.PI / legs; L.leg([Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, 0], [Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, h - 24], 9, 16); } L.disc(0, 0, h - 24, h, r, col === 'teak' ? K.M.walnutH : L.lac(col)); if (col !== 'teak') L.disc(0, 0, h - 30, h - 24, r - 5, K.M.walnutH); }, 0.35); };
    // bàn trà bảng màu (boomerang bo tròn): viền teak, mặt laminate kem, 3 chân xoè
    L.palette = (x, y, rot, o = {}) => { const { w = 900, d = 560, h = 380, col = 'kem' } = o; return unit('Bàn trà boomerang ' + w + ' × ' + d, x, y, rot, w, d, o, () => { const sh = k => { const p = []; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, r = 1 + 0.13 * Math.cos(2 * a) - 0.24 * Math.exp(-(((a - Math.PI / 2) / 0.62) ** 2)) + 0.07 * Math.cos(3 * a + 0.4); p.push([Math.cos(a) * r * w / 2 * 0.86 - Math.sign(Math.cos(a)) * k * Math.abs(Math.cos(a)), Math.sin(a) * r * d / 2 * 1.02 + 25 - Math.sin(a) * k]); } return p; };
      K.ext('z', sh(0), h - 26, h, K.M.walnutH); K.ext('z', sh(16), h, h + 2, L.lac(col), [], nc); for (const [a, b] of [[-0.62, -0.2], [0.62, -0.2], [0.0, -0.62]]) L.leg([a * w * 0.56, b * d * 0.62, 0], [a * w * 0.42, b * d * 0.42, h - 26], 12, 21); for (const s of [-1, 1]) L.leg([s * w * 0.35, d * 0.27, 0], [s * w * 0.27, d * 0.2, h - 26], 12, 21); }); };
    // kệ String: 2+ thang dây đen, tầng kệ teak, tuỳ chọn hộc tủ. zs = cao độ các mặt kệ; box: { i: bay, z, col }
    L.stringShelf = (f, c, d, a0, a1, zs, o = {}) => { const { depth = 230, bays = Math.max(1, Math.round((a1 - a0) / 700)), boxes = [] } = o; return K.item(o.name || 'Kệ String teak', () => L.onWall(f, c, d, (a0 + a1) / 2, 0, () => { const W = (a1 - a0) / 2, q = 2 * W / bays, lo = Math.min(...zs) - 60, hi = Math.max(...zs) + 180;
      for (let i = 0; i <= bays; i++) { const x = -W + i * q; for (const y of [8, depth - 8]) K.cyl(x, y, lo, hi, 4, K.M.black, { seg: 8 }); for (let z = lo + 20; z < hi; z += 70) { const r = K.cyl(0, 0, 0, depth - 16, 2.2, K.M.black, { seg: 6 }); r.rotation.x = Math.PI / 2; r.position.copy(V3([x, depth / 2, z])); } }
      for (const z of zs) for (let i = 0; i < bays; i++) K.box(-W + i * q + 6, -W + (i + 1) * q - 6, 10, depth - 6, z - 20, z, K.M.walnutH);
      for (const b of boxes) { const x0 = -W + b.i * q + 6, x1 = x0 + q - 12, H = b.h || 300; K.box(x0, x1, 10, depth - 4, b.z, b.z + H, K.M.walnut); K.box(x0 + 14, (x0 + x1) / 2 - 1.5, depth - 4, depth + 12, b.z + 12, b.z + H - 12, L.lac(b.col || 'cam')); K.box((x0 + x1) / 2 + 1.5, x1 - 14, depth - 4, depth + 12, b.z + 12, b.z + H - 12, L.lac(b.col2 || b.col || 'cam')); } })); };
    // chậu cây dài trên chân; trả z mặt đất trong chậu → trồng bằng K.plant
    L.planter = (x, y, rot, o = {}) => { const { w = 800, d = 230, h = 430, leg = 130, col = 'teak' } = o; unit('Bồn cây ' + w + ' × ' + d, x, y, rot, w, d, o, () => { const W = w / 2, D = d / 2; L.legs(w, d, leg, { inset: 80, splay: 26 }); for (const [a, b, e, g] of [[-W, W, -D, -D + 18], [-W, W, D - 18, D], [-W, -W + 18, -D + 18, D - 18], [W - 18, W, -D + 18, D - 18]]) K.box(a, b, e, g, leg, h, col === 'teak' ? K.M.walnutH : L.lac(col)); K.box(-W + 18, W - 18, -D + 18, D - 18, leg, h - 40, mm('soil', () => K.std({ color: '#3a2a1e', roughness: 1 }))); }); return base(o) + h - 40; };
    // giường: (x, y) tâm 1 660 × 2 000; đầu giường ở −y cục bộ. Chỉ khung + chăn ga + gối; tấm đầu giường: L.headboard
    const cover = (x0, x1, y0, y1, zt, drop, mat, { foot = true, amp = 8, nx = 48, ny = 36, side = 28 } = {}) => { const W = x1 - x0, xm = (x0 + x1) / 2, f0 = foot ? drop : 0, p1 = 1.3, p2 = 4.1; return L.grid(nx, ny, (u, v) => { const a = (u - 0.5) * (W + 2 * drop), b = -f0 + v * (y1 - y0 + f0), ox = Math.max(0, Math.abs(a) - W / 2), oy = Math.max(0, -b), dd = Math.min(Math.hypot(ox, oy), drop), sg = Math.sign(a), fo = Math.sin((y0 + b) / 62 + p1) * 0.6 + Math.sin((y0 + b) / 27 + p2) * 0.25, fa = Math.sin(a / 70 + p2) * 0.6 + Math.sin(a / 31 + p1) * 0.25, gx = 1 - Math.exp(-ox / 28), gy = 1 - Math.exp(-oy / 28), e = Math.min(W / 2 - Math.min(Math.abs(a), W / 2), 90) / 90, z = zt - (1 - e) ** 2 * 16 - dd + (dd === 0 ? amp * (Math.sin(a / 210 + (y0 + b) / 330 + p1) * 0.7 + Math.sin(a / 95 - (y0 + b) / 170 + p2) * 0.45) * e : 0);
      return [xm + sg * (Math.min(Math.abs(a), W / 2) + gx * (side + fo * 12 * dd / drop)), y0 + Math.max(0, b) - gy * (side + fa * 12 * dd / drop), z, a, b]; }, mat); };
    L.bed = (x, y, rot, o = {}) => { const { w = 1660, l = 2000, sheet = 'kem', duvet = '#f6eddc', throwC = 'cam', pillows = ['mutat', 'kem', 'cam'] } = o; return unit('Giường teak ' + (w - 60) + ' × ' + l, x, y, rot, w - 140, l - 100, o, () => L.at(0, 0, 0, 180, () => { const W = w / 2, D = l / 2;
      for (const s of [-1, 1]) for (const [b, sp] of [[-D + 190, -50], [0, 0], [D - 190, 40]]) L.leg([s * (W - 90), b + sp, 0], [s * (W - 150), b, 170], 15, 26); L.round(-W, W, -D, D, 170, 262, 14, K.M.walnutH); L.round(-W + 32, W - 32, -D + 26, D - 6, 258, 495, 50, L.fab(sheet));
      cover(-W + 32, W - 32, -D + 42, D - 740, 528, 190, L.fab(duvet, 16)); cover(-W + 30, W - 30, D - 900, D - 580, 538, 175, L.fab(sheet, 16), { foot: false, ny: 8, side: 34 }); if (throwC) cover(-W + 30, W - 30, -D + 190, -D + 700, 539, 200, L.fab(throwC, 22), { foot: false, ny: 14, side: 35 });
      const P = (px, py, z, a, b, t, tl, m, yw) => L.place(L.pad(a, b, t, L.fab(m, 14), { c: 0.03, pow: 0.5 }), px, py, z, -tl, yw); for (const s of [-1, 1]) { P(s * 395, D - 100, 745, 640, 500, 170, 1.22, pillows[0], s * 0.03); P(s * 388, D - 255, 680, 700, 450, 170, 0.95, pillows[1], -s * 0.04); } if (pillows[2]) P(20, D - 440, 640, 560, 300, 130, 0.95, pillows[2], 0.05); }), 0.5); };
    // tấm đầu giường teak phẳng + 2 đệm bọc: mặt tường c, nhô 36 + 60
    L.headboard = (f, c, d, a0, a1, z0, z1, o = {}) => { const { pads = null, col = 'mutat', zp = [z0 + 330, z1 - 130] } = o; return K.item(o.name || 'Tấm đầu giường teak ' + Math.round(a1 - a0), () => L.onWall(f, c, d, (a0 + a1) / 2, 0, () => { const W = (a1 - a0) / 2, n = Math.max(1, Math.round(2 * W / 620)); for (let i = 0; i < n; i++) K.box(-W + i * 2 * W / n + (i ? 1.5 : 0), -W + (i + 1) * 2 * W / n - (i < n - 1 ? 1.5 : 0), 4, 36, z0, z1 - 20, K.M.walnut); K.box(-W, W, 4, 28, z0, z1 - 20, L.teakD); L.round(-W, W, 2, 52, z1 - 20, z1, 7, K.M.walnutH);
      if (pads) { const m = (a0 + a1) / 2, [p0, p1] = pads.map(v => (v - m) * (f === 'y' ? d : -d)).sort((p, q) => p - q), q = (p1 - p0) / 2; for (let i = 0; i < 2; i++) L.place(L.pad(q - 8, zp[1] - zp[0], 120, L.fab(col, 14), { c: 0.1, pow: 0.32, tufts: [[-0.45, 0], [0, 0], [0.45, 0]] }), p0 + q * (i + 0.5), 60, (zp[0] + zp[1]) / 2, Math.PI / 2); } })); };

    // ================= ĐÈN (lớp 'den'; nhớ K.rec + K.light)
    const lampItem = (n, f) => K.on('den', () => K.item(n, f));
    // zc = cao độ tâm; zt = mặt trần
    L.sputnik = (x, y, zc, zt, { R = 390, n = 20, bulb = 27, col = 'brass' } = {}) => lampItem('Đèn sputnik Ø' + 2 * R, () => { const m = col === 'brass' ? K.M.brass : L.lac(col); K.cyl(x, y, zt - 26, zt, 62, m, { r2: 66 }); K.cyl(x, y, zc, zt - 20, 7, m, { seg: 10 }); L.ball(x, y, zc, 58, m);
      for (let i = 0; i < n; i++) { const h = 0.93 - 1.86 * (i + 0.5) / n, a = i * 2.39996, r = Math.sqrt(1 - h * h), k = i % 2 ? 1 : 0.8, v = [Math.cos(a) * r, Math.sin(a) * r, h], p = q => [x + v[0] * q, y + v[1] * q, zc + v[2] * q]; L.leg(p(50), p(R * k - 42), 4.5, 4.5, m, false); L.leg(p(R * k - 50), p(R * k - 10), 9, 15, m, false); L.ball(...p(R * k), bulb, L.opal); } });
    // kind 'globe' cầu sữa · 'bubble' đĩa lồng (Nelson) · 'dome' chao sơn màu · 'cone'; z = ĐÁY đèn
    L.pendant = (x, y, z, zt, { kind = 'globe', r = 130, col = 'cam' } = {}) => lampItem('Đèn thả ' + kind + ' Ø' + 2 * r, () => { const m = L.lac(col); K.cyl(x, y, zt - 22, zt, 48, K.M.brass, { r2: 52 }); let top = z + 2 * r;
      if (kind === 'globe') { L.ball(x, y, z + r, r, L.opal); K.cyl(x, y, z + 2 * r - 14, z + 2 * r + 34, 40, K.M.brass, { r2: 22 }); }
      else if (kind === 'bubble') { const H = r * 1.15, p = []; for (let i = 0; i <= 20; i++) { const t = -Math.PI / 2 + Math.PI * i / 20; p.push([Math.max(16, r * Math.cos(t) ** 0.72), H / 2 + H / 2 * Math.sin(t)]); } K.lathe(x, y, z, p, L.opal, 48); top = z + H; const rib = mm('rib', () => K.std({ color: '#c9b48c', roughness: 0.8 })); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; K.tube(p.filter((_, i) => i % 2 === 0).map(([q, h]) => [x + Math.cos(a) * (q + 0.8), y + Math.sin(a) * (q + 0.8), z + h]), 1.6, rib, { seg: 16, cast: false }); } K.cyl(x, y, top - 8, top + 22, 34, K.M.brass, { r2: 18 }); K.cyl(x, y, z - 6, z + 6, 26, K.M.brass); }
      else { const H = kind === 'dome' ? r * 0.72 : r * 1.25, p = []; for (let i = 0; i <= 14; i++) { const t = i / 14; p.push(kind === 'dome' ? [Math.max(20, r * Math.cos(t * Math.PI / 2) ** 0.8), H * Math.sin(t * Math.PI / 2)] : [r + (30 - r) * t, H * t]); } K.lathe(x, y, z, p, DS(m), 40); K.lathe(x, y, z + 3, p.map(([a, b]) => [Math.max(4, a - 5), b * 0.97]), L.opal, 32, nc); K.cyl(x, y, z + H - 4, z + H + 40, 24, K.M.brass, { r2: 14 }); L.ball(x, y, z + H * 0.35, 36, K.M.lamp); top = z + H; }
      K.cyl(x, y, top, zt - 16, 3, K.M.black, { seg: 8 }); });
    // đèn nấm để bàn; z = mặt bàn
    L.mushroom = (x, y, z, { h = 350, r = 150, col = 'cam' } = {}) => lampItem('Đèn nấm cao ' + h, () => { const m = L.lac(col), H = r * 0.78, z1 = z + h - H, p = []; K.lathe(x, y, z, [[0, 0], [r * 0.56, 0], [r * 0.56, 8], [r * 0.4, 24], [r * 0.2, h * 0.24], [r * 0.17, h * 0.5], [r * 0.24, h - H + 12]], m, 32); for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI / 2; p.push([Math.max(0, r * Math.cos(t) ** 0.7), H * Math.sin(t)]); } K.lathe(x, y, z1, [[r - 9, -7], [r, -5], ...p], DS(m), 40); K.lathe(x, y, z1 + 4, [[0, 0], [r - 8, 0]], K.M.lamp, 32, nc); });
    // 'globes' trụ đồng 3 cầu so le · 'tripod' 3 chân teak + chao trống · 'arc' cần cong chao nửa cầu
    L.floorLamp = (x, y, { st = 1, lift = 0, kind = 'tripod', h = 1550, col = 'kem', dir = 0 } = {}) => { const z = K.F(st) + 3 + lift; return lampItem('Đèn sàn ' + kind, () => {
      if (kind === 'globes') { K.cyl(x, y, z, z + 20, 120, K.M.walnutH, { seg: 40 }); K.cyl(x, y, z + 20, z + h - 90, 9, K.M.brass, { seg: 14 }); [[h - 90, 0, 92], [h - 420, 2.1, 72], [h - 700, 4.6, 60]].forEach(([q, a, r], i) => { a += dir * D2; const e = i ? r + 26 : 0, X = x + Math.cos(a) * e, Y = y + Math.sin(a) * e; if (i) L.leg([x, y, z + q - r + 6], [X, Y, z + q - r + 6], 6, 6, K.M.brass, false); K.cyl(X, Y, z + q - r - 8, z + q - r + 16, r * 0.42, K.M.brass, { r2: r * 0.52 }); L.ball(X, Y, z + q, r, L.opal); }); }
      else if (kind === 'arc') { const a = dir * D2, R = 700; K.cyl(x, y, z, z + 60, 150, L.lac('than'), { seg: 40 }); const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10 * 2.2; p.push([x + Math.cos(a) * R * (1 - Math.cos(t)) * 0.7, y + Math.sin(a) * R * (1 - Math.cos(t)) * 0.7, z + 60 + (h - 60) * Math.sin(Math.min(t, Math.PI / 2)) - Math.max(0, t - 1.57) ** 2 * 260]); } K.tube(p, 9, K.M.brass, { seg: 40 }); const e = p[10], q = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI / 2; q.push([Math.max(8, 150 * Math.cos(t)), 150 * Math.sin(t)]); } K.lathe(e[0], e[1], e[2] - 150, q, DS(L.lac(col)), 36); L.ball(e[0], e[1], e[2] - 110, 55, L.opal); }
      else { for (let i = 0; i < 3; i++) { const a = i * 2.094 + dir * D2; L.leg([x + Math.cos(a) * 175, y + Math.sin(a) * 175, z], [x + Math.cos(a) * 24, y + Math.sin(a) * 24, z + h - 330], 11, 17); } K.cyl(x, y, z + h - 345, z + h - 320, 42, K.M.brass); K.cyl(x, y, z + h - 320, z + h, 165, mm('drum', () => K.std({ color: '#f6e6c4', roughness: 0.95, emissive: '#ffcb85', emissiveIntensity: 0.5, side: THREE.DoubleSide })), { r2: 135, seg: 40, open: true }); L.ball(x, y, z + h - 190, 48, K.M.lamp); } }); };
    // đèn tường nón đôi, z = tâm; a = một số hoặc mảng (cặp đèn đầu giường, hai bên gương)
    L.sconce = (f, c, d, a, z, { col = 'cam', s = 1, up = true } = {}) => lampItem('Đèn tường nón', () => [].concat(a).forEach(a1 => L.onWall(f, c, d, a1, z, () => { const b = K.cyl(0, 0, 0, 14, 36 * s, K.M.brass, { seg: 24 }); b.rotation.x = Math.PI / 2; b.position.copy(V3([0, 7, 0])); L.leg([0, 10, 0], [0, 78, 0], 6, 6, K.M.brass, false); const m = DS(L.lac(col)); K.cyl(0, 78, -120 * s, -8, 46 * s, m, { r2: 16 * s, open: true, seg: 28 }); K.cyl(0, 78, -112 * s, -108 * s, 40 * s, K.M.lamp, { seg: 24, cast: false }); if (up) { K.cyl(0, 78, 8, 120 * s, 16 * s, m, { r2: 46 * s, open: true, seg: 28 }); K.cyl(0, 78, 108 * s, 112 * s, 40 * s, K.M.lamp, { seg: 24, cast: false }); } L.ball(0, 78, 0, 18 * s, K.M.brass); })));
    // downlight viền đồng: pts [[x, y]…]; z = mặt trần tại đó. Nhớ K.rec(…, 'dl', …) nếu không dùng K.E.dl
    L.dl = (pts, z) => lampItem('Downlight viền đồng', () => pts.forEach(([x, y]) => { K.cyl(x, y, z - 4, z, 46, K.M.brass, { cast: false }); K.cyl(x, y, z - 6, z - 3, 34, K.M.lamp, { cast: false }); }));

    // ================= ĐỒ TREO
    L.sunburst = (f, c, d, a, z, { R = 450, n = 36, r = 0.36, name } = {}) => K.item(name || 'Gương mặt trời Ø' + 2 * R, () => L.onWall(f, c, d, a, z, () => { const q = R * r; for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, k = [1, 0.7, 0.86, 0.7][i % 4], e = [Math.cos(t), Math.sin(t)], w = i % 2 ? 5 : 9; const p = [[q * 0.9, -w], [R * k * 0.96, -w * 0.3], [R * k, 0], [R * k * 0.96, w * 0.3], [q * 0.9, w]].map(([u, v]) => [e[0] * u - e[1] * v, e[1] * u + e[0] * v]); K.ext('y', p, i % 2 ? 14 : 20, i % 2 ? 22 : 30, i % 2 ? K.M.brass : K.M.walnut); if (!(i % 4)) L.ball(e[0] * R, 25, e[1] * R, 13, K.M.brass); }
      const o = K.cyl(0, 0, 0, 38, q, K.M.walnut, { seg: 56 }); o.rotation.x = Math.PI / 2; o.position.copy(V3([0, 19, 0])); const b = add(new THREE.TorusGeometry((q - 8) * S, 9 * S, 10, 56), K.M.brass); b.position.copy(V3([0, 40, 0])); const m = add(new THREE.CircleGeometry((q - 12) * S, 48), L.mirrorM, nc); m.position.copy(V3([0, 43, 0])); }));
    L.ballClock = (f, c, d, a, z, { R = 220, cols = ['cam', 'mutat', 'kem', 'cam', 'mutat', 'kem'] } = {}) => K.item('Đồng hồ bi Ø' + 2 * R, () => L.onWall(f, c, d, a, z, () => { for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6, e = [Math.sin(t), Math.cos(t)]; L.leg([e[0] * 40, 26, e[1] * 40], [e[0] * (R - 20), 26, e[1] * (R - 20)], 3.5, 3.5, K.M.brass, false); L.ball(e[0] * (R - 22), 26, e[1] * (R - 22), 24, L.lac(cols[i % cols.length])); }
      const o = K.cyl(0, 0, 0, 44, 52, K.M.walnut, { r2: 46, seg: 36 }); o.rotation.x = Math.PI / 2; o.position.copy(V3([0, 24, 0])); const hand = (t, l, w) => { const e = [Math.sin(t), Math.cos(t)]; K.ext('y', [[-e[0] * 26 - e[1] * w, -e[1] * 26 + e[0] * w], [e[0] * l * 0.7 - e[1] * w * 1.6, e[1] * l * 0.7 + e[0] * w * 1.6], [e[0] * l, e[1] * l], [e[0] * l * 0.7 + e[1] * w * 1.6, e[1] * l * 0.7 - e[0] * w * 1.6], [-e[0] * 26 + e[1] * w, -e[1] * 26 - e[0] * w]], 48, 51, K.M.black); }; hand(-1.02, 104, 5); hand(0.96, 150, 4); }));
    L.roundMirror = (f, c, d, a, z, { R = 320 } = {}) => K.item('Gương tròn Ø' + 2 * R, () => L.onWall(f, c, d, a, z, () => { K.ext('y', L.circ(0, 0, R, 64), 2, 34, K.M.walnut, [L.circ(0, 0, R - 26, 64)]); const m = add(new THREE.CircleGeometry((R - 25) * S, 64), L.mirrorM, nc); m.position.copy(V3([0, 14, 0])); K.ext('y', L.circ(0, 0, R - 26, 64), 2, 12, L.teakD); }));
    // tranh hình học. kind: 'sun' mặt trời + dải · 'arcs' lưới cung tròn · 'pods' cành quả Bắc Âu · 'boom' boomerang + sao · 'arch' cầu vồng lồng
    const P7 = ['#cb612c', '#cf9136', '#2f6f70', '#7a4526', '#5f9492', '#dd9a6a'];
    L.artCv = (kind, W, H, bg = '#f4e9d2') => { const c = K.cvs(W, H), g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, W, H); const disk = (x, y, r, k, a0 = 0, a1 = 7) => { g.fillStyle = k; g.beginPath(); g.arc(x, y, r, a0, a1); g.fill(); };
      if (kind === 'sun') { const hz = H * 0.62, cx = W * 0.62; [[0.52, '#ecc98a'], [0.42, '#cf9136'], [0.31, '#dd9a6a'], [0.2, '#cb612c']].forEach(([k, q]) => disk(cx, hz, H * k * 1.08, q, Math.PI, 2 * Math.PI)); [['#2f6f70', 0.115], ['#f4e9d2', 0.028], ['#5f9492', 0.085], ['#f4e9d2', 0.028], ['#7a4526', 0.2]].reduce((y, [q, k]) => { g.fillStyle = q; g.fillRect(0, y, W, H * k + 1); return y + H * k; }, hz); disk(W * 0.2, H * 0.27, H * 0.1, '#7a4526'); disk(W * 0.2 + H * 0.07, H * 0.27, H * 0.1, bg); }
      else if (kind === 'arcs') { const n = Math.max(2, Math.round(H / (Math.min(W, H) / (W > H * 1.3 ? 2 : 3)))), s = H / n, m = Math.round(W / s), sx = W / m; for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const x = i * sx, y = j * s, q = (i * 2 + j * 3) % 6, k = (i * 5 + j * 7 + 1) % 4; g.fillStyle = (i + j) % 3 === 0 ? P7[(q + 3) % 6] : bg; g.fillRect(x, y, sx + 1, s + 1); g.save(); g.beginPath(); g.rect(x, y, sx, s); g.clip(); const [ox, oy] = [[x, y], [x + sx, y], [x, y + s], [x + sx, y + s]][k]; if ((i + j) % 4 === 3) disk(x + sx / 2, y + s / 2, s * 0.34, P7[q]); else { g.save(); g.translate(ox, oy); g.scale(sx / s, 1); disk(0, 0, s, P7[q]); disk(0, 0, s * 0.62, P7[(q + 1) % 6]); disk(0, 0, s * 0.28, bg); g.restore(); } g.restore(); } }
      else if (kind === 'pods') { const n = Math.max(3, Math.round(W / H * 4.4)); for (let i = 0; i < n; i++) { const x = W * (i + 0.5) / n, top = H * (0.16 + 0.12 * ((i * 7) % 3)), w = W / n * 0.44; g.strokeStyle = '#2a2624'; g.lineWidth = W / 260; g.beginPath(); g.moveTo(x, H * 0.95); g.lineTo(x, top); g.stroke(); const m = 3 + (i % 2), q = (H * 0.86 - top) / m; for (let j = 0; j < m; j++) { const y = top + q * (j + 0.5), k = P7[(i * 2 + j) % 5]; g.fillStyle = k; g.beginPath(); g.ellipse(x, y, w * (i % 2 ? 1 : 0.8), q * 0.44, 0, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.ellipse(x, y, w * (i % 2 ? 0.55 : 0.3), q * 0.24, 0, 0, 7); g.fill(); if (i % 2) disk(x, y, w * 0.18, P7[(i + j + 2) % 5]); } } }
      else if (kind === 'arch') { const n = 5, cx = W / 2, R = Math.min(W * 0.42, H * 0.5), by = H * 0.9, cy = H * 0.12 + R; ['#2f6f70', '#cf9136', '#cb612c', '#f4e9d2', '#7a4526'].forEach((q, i) => { const r = R * (1 - i / n * 0.9); g.fillStyle = q; g.beginPath(); g.moveTo(cx - r, by); g.lineTo(cx - r, cy); g.arc(cx, cy, r, Math.PI, 2 * Math.PI); g.lineTo(cx + r, by); g.fill(); }); }
      else { const bm = (x, y, s, a, k) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = k; g.beginPath(); g.moveTo(-s, -s * 0.5); g.quadraticCurveTo(0, s * 0.55, s, -s * 0.5); g.quadraticCurveTo(s * 1.25, -s * 0.2, s, s * 0.05); g.quadraticCurveTo(0, s * 1.35, -s, s * 0.05); g.quadraticCurveTo(-s * 1.25, -s * 0.2, -s, -s * 0.5); g.fill(); g.restore(); }, st = (x, y, r) => { g.strokeStyle = '#2a2624'; g.lineWidth = Math.max(2, r / 16); for (let i = 0; i < 4; i++) { const t = i * Math.PI / 4, q = i % 2 ? r * 0.62 : r; g.beginPath(); g.moveTo(x - Math.cos(t) * q, y - Math.sin(t) * q); g.lineTo(x + Math.cos(t) * q, y + Math.sin(t) * q); g.stroke(); } }; const s = Math.min(W, H); bm(W * 0.3, H * 0.3, s * 0.24, 0.3, P7[2]); bm(W * 0.66, H * 0.42, s * 0.27, 2.5, P7[0]); bm(W * 0.36, H * 0.7, s * 0.25, -0.7, P7[1]); bm(W * 0.76, H * 0.78, s * 0.15, 0.9, P7[3]); st(W * 0.76, H * 0.15, s * 0.1); st(W * 0.14, H * 0.52, s * 0.07); st(W * 0.58, H * 0.9, s * 0.07); }
      K.speck(g, W, H, W * H / 40, 0.05, 1, 2); return c; };
    const cvM = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return K.std({ map: t, roughness: 0.85 }); };
    L.art = (f, c, d, a0, a1, z0, z1, kind = 'sun', { frame = 'teak', passe = 0, bg, name } = {}) => K.item(name || 'Tranh hình học ' + (a1 - a0) + ' × ' + (z1 - z0), () => L.onWall(f, c, d, (a0 + a1) / 2, z0, () => { const W = (a1 - a0) / 2, H = z1 - z0, t = 18, m = frame === 'teak' ? K.M.walnutH : L.lac(frame); for (const [a, b, u, v] of [[-W, W, 0, t], [-W, W, H - t, H], [-W, -W + t, t, H - t], [W - t, W, t, H - t]]) K.box(a, b, 2, 38, u, v, m); K.box(-W + t, W - t, 2, 16, t, H - t, passe ? L.cream : L.teakD); const w = 2 * (W - t - passe), h = H - 2 * (t + passe), k = 1100 / Math.max(w, h), p = add(new THREE.PlaneGeometry(w * S, h * S), cvM(L.artCv(kind, Math.round(w * k), Math.round(h * k), bg)), nc); p.position.copy(V3([0, 18, H / 2])); }));
    // móc bi màu treo tường
    L.hangAll = (f, c, d, a0, a1, z, { n = 8 } = {}) => K.item('Móc treo bi màu', () => L.onWall(f, c, d, (a0 + a1) / 2, z, () => { const W = (a1 - a0) / 2, q = 2 * W / (n - 1), cs = ['cam', 'mutat', 'kem', 'ketNhat']; for (const h of [0, 70]) { const r = K.cyl(0, 0, -W, W, 4, K.M.black, { seg: 8 }); r.rotation.z = Math.PI / 2; r.position.copy(V3([0, 14, h])); } for (let i = 0; i < n; i++) { const x = -W + i * q, u = i % 2, y = u ? 105 : 80, h = u ? 112 : 34; K.tube([[x, 14, 0], [x, 14, 70], [x, 40, 60], [x, y, h]], 3.5, K.M.black, { seg: 12 }); L.ball(x, y, h, 25, L.lac(cs[i % 4])); } }));
    // bình phong hình học. f 'x' | 'y', mặt tâm tại c, dày depth; a0–a1, z0–z1 = phủ bì; kind 'circle' ô vuông khoét tròn · 'eye' khoét hạt lúa · 'ring' vòng tròn hở; dots = số ô gắn đĩa màu
    L.screen = (f, c, a0, a1, z0, z1, { cols = 5, rows, kind = 'circle', depth = 30, post = 34, dots = [], name } = {}) => K.item(name || 'Bình phong teak ' + Math.round(a1 - a0) + ' × ' + Math.round(z1 - z0), () => L.onWall(f, c, 1, (a0 + a1) / 2, z0, () => { const W = (a1 - a0) / 2, H = z1 - z0, cw = (2 * W - 2 * post) / cols; rows ??= Math.round((H - 2 * post) / cw); const ch = (H - 2 * post) / rows, D = depth / 2;
      for (const s of [-1, 1]) K.box(s > 0 ? W - post : -W, s > 0 ? W : -W + post, -D - 6, D + 6, 0, H, K.M.walnut); for (const [a, b] of [[0, post], [H - post, H]]) K.box(-W + post, W - post, -D - 6, D + 6, a, b, K.M.walnutH);
      const sh = new THREE.Shape(), hole = new THREE.Path(); if (kind === 'ring') { sh.absarc(0, 0, 0.5, 0, 2 * Math.PI); hole.absarc(0, 0, 0.415, 0, 2 * Math.PI, true); } else { sh.moveTo(-0.5, -0.5); sh.lineTo(0.5, -0.5); sh.lineTo(0.5, 0.5); sh.lineTo(-0.5, 0.5); if (kind === 'eye') { hole.moveTo(0, -0.45); hole.quadraticCurveTo(-0.72, 0, 0, 0.45); hole.quadraticCurveTo(0.72, 0, 0, -0.45); } else hole.absarc(0, 0, 0.425, 0, 2 * Math.PI, true); } sh.holes.push(hole);
      const g = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false, curveSegments: kind === 'eye' ? 7 : 9 }); g.translate(0, 0, -0.5); const u = g.attributes.uv, ps = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, ps.getX(i) * cw, ps.getY(i) * ch); const it = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) it.push({ p: [-W + post + (i + 0.5) * cw, 0, post + (j + 0.5) * ch], s: [cw, ch, depth] }); K.inst(g, K.M.walnut, it);
      for (const [i, j, k] of dots) { const o = K.cyl(0, 0, -5, 5, cw * 0.43, L.lac(k), { seg: 36 }); o.rotation.x = Math.PI / 2; o.scale.z = ch / cw; o.position.copy(V3([-W + post + (i + 0.5) * cw, 0, post + (j + 0.5) * ch])); } }));

    // ================= NỀN, TƯỜNG, TRẦN, VẢI
    // sơn nhiều mặt tường một lần, gộp lưới theo màu: runs = mảng tham số K.skin bỏ st: [[f, c, d, a0, a1, h0, h1, mat, holes?]…]; mặt trục A tự vào nhóm ẩn tường A
    L.walls = (st, runs, name = 'Sơn tường') => { const n = wallA.length, isA = r => r[0] === 'y' && r[1] <= 210 && r[2] === 1, go = q => q.length ? K.on('tuongngan', () => K.item(name, () => q.forEach(r => K.skin(st, ...r)))) : []; go(runs.filter(r => !isA(r))); const a = go(runs.filter(isA)); wallA.length = n; a.forEach(m => wallA.push(m)); };
    // len teak 70 × 12: runs [[f, c, d, a0, a1]…]
    L.skirt = (st, runs, { h = 70, t = 12 } = {}) => K.item('Len chân teak ' + h + ' × ' + t, () => { const z = K.F(st) + 3; for (const [f, c, d, a, b] of runs) { const e = [c, c + d * t].sort((p, q) => p - q); f === 'x' ? K.box(e[0], e[1], a, b, z, z + h, K.M.walnutH, nc) : K.box(a, b, e[0], e[1], z, z + h, K.M.walnutH, nc); } });
    // nẹp cửa phẳng 64 × 18 quanh ô a0–a1, cao h (tính từ sàn)
    L.casing = (st, f, c, d, a0, a1, h, { w = 64, t = 18 } = {}) => K.on('cua', () => K.item('Nẹp cửa teak', () => L.onWall(f, c, d, (a0 + a1) / 2, K.F(st) + 3, () => { const W = (a1 - a0) / 2; K.box(-W - w, -W, 0, t, 0, h + w, K.M.walnut); K.box(W, W + w, 0, t, 0, h + w, K.M.walnut); K.box(-W, W, 0, t, h, h + w, K.M.walnutH); })));
    // da cho cánh cửa có sẵn: mặt tại c hướng d, từ a0 đến a1, cao h; teak phẳng + cột 3 ô tròn màu + núm đồng đĩa tròn. hinge = 'lo' | 'hi' (bản lề phía a nhỏ / lớn)
    L.doorSkin = (st, f, c, d, a0, a1, h, { hinge = 'lo', cols = ['cam', 'mutat', 'ketNhat'], col = 'teak' } = {}) => K.on('cua', () => K.item('Cánh cửa teak 3 ô tròn', () => L.onWall(f, c, d, (a0 + a1) / 2, K.F(st) + 8, () => { const W = (a1 - a0) / 2, flip = (f === 'y' ? d : -d) * (hinge === 'lo' ? 1 : -1); K.box(-W, W, 0, 4, 0, h, L.lac(col)); const X = flip * W * 0.0; cols.forEach((k, i) => { const z = h * 0.8 - i * 290; const r = K.cyl(0, 0, 0, 7, 112, K.M.brass, { seg: 40 }); r.rotation.x = Math.PI / 2; r.position.copy(V3([X, 4, z])); const q = K.cyl(0, 0, 0, 8, 100, L.lac(k), { seg: 40 }); q.rotation.x = Math.PI / 2; q.position.copy(V3([X, 6, z])); }); const kx = flip * (W - 72), e = K.cyl(0, 0, 0, 6, 46, K.M.brass, { seg: 32 }); e.rotation.x = Math.PI / 2; e.position.copy(V3([kx, 6, 1000])); L.leg([kx, 6, 1000], [kx, 46, 1000], 9, 9, K.M.brass, false); L.ball(kx, 56, 1000, 26, K.M.brass, [1, 0.75, 1]); })));
    // mảng vòm sơn phẳng (sau bàn thờ, đầu giường trẻ, bồn rửa): a0–a1, từ z0 đến đỉnh z1; dùng paint
    L.arch = (f, c, d, a0, a1, z0, z1, col = 'cam', t = 5) => K.on('tuongngan', () => K.item('Mảng vòm sơn', () => L.onWall(f, c, d, (a0 + a1) / 2, 0, () => { const r = (a1 - a0) / 2, p = [[-r, z0], [r, z0]]; for (let i = 0; i <= 28; i++) { const q = Math.PI * i / 28; p.push([r * Math.cos(q), z1 - r + r * Math.sin(q)]); } K.ext('y', p, 0, t, L.paint(col), [], nc); })));
    // trần: tấm nổi bo góc r, viền teak mảnh, khe hắt sáng quanh. Nhớ K.rec(mã, 'strip'|'cove', …)
    L.ceilPanel = (st, x0, x1, y0, y1, { r = 500, drop = 60, trim = true, k = 0.3 } = {}) => { const z = K.CL(st), q = 130, R = Math.min(r, (x1 - x0) / 2 - 1, (y1 - y0) / 2 - 1); K.on('tran', () => K.item('Tấm trần bo tròn hạ ' + drop, () => { K.ext('z', L.rrect(x0, x1, y0, y1, R, 14), z - drop, z - drop + 14, K.M.p2, [], nc); K.ext('z', L.rrect(x0 + q, x1 - q, y0 + q, y1 - q, Math.max(20, R - q), 14), z - drop + 14, z - 1, K.M.p2, [], nc); if (trim) K.ext('z', L.rrect(x0 - 9, x1 + 9, y0 - 9, y1 + 9, R + 9, 14), z - drop - 4, z - drop + 18, K.M.walnutH, [L.rrect(x0, x1, y0, y1, R, 14)], nc); }));
      K.on('den', () => K.item('LED quanh tấm trần', () => K.ext('z', L.rrect(x0 + q - 14, x1 - q + 14, y0 + q - 14, y1 - q + 14, Math.max(30, R - q + 14), 14), z - drop + 16, z - drop + 24, K.M.led, [L.rrect(x0 + q - 4, x1 - q + 4, y0 + q - 4, y1 - q + 4, Math.max(20, R - q + 4), 14)], nc)));
      const h = (cx, cy, len, th) => { const g = K.glow('z', z, -1, cx - len / 2, cx + len / 2, cy - 190, cy + 190, { k, st }); g.rotation.z = th; }; const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, lx = x1 - x0 - R * 0.9, ly = y1 - y0 - R * 0.9; h(xm, y1 + 190, lx, 0); h(xm, y0 - 190, lx, Math.PI); if (ly > 200) { h(x1 + 190, ym, ly, Math.PI / 2); h(x0 - 190, ym, ly, -Math.PI / 2); } return z - drop; };
    // thảm bo góc. kind 'rings' viên thuốc lồng lệch tâm · 'arcs' cung lớn · 'pebble' viên bo rải; lift = kê
    L.rug = (st, x0, x1, y0, y1, kind = 'rings', { r = 60, cols, bg = '#f1e6cf', lift = 0, t = 11 } = {}) => { const W = x1 - x0, H = y1 - y0, k = 1200 / Math.max(W, H), c = K.cvs(Math.round(W * k), Math.round(H * k)), g = c.getContext('2d'), cs = cols || ['#cb612c', '#cf9136', '#7a4526', '#2f6f70', '#ecc98a']; g.scale(k, k); g.fillStyle = bg; g.fillRect(0, 0, W, H); const rr = (a, b, w, h, q, m) => { g.fillStyle = m; g.beginPath(); g.roundRect(a, b, w, h, Math.min(q, w / 2, h / 2)); g.fill(); }, disk = (x, y, q, m) => { g.fillStyle = m; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      if (kind === 'rings') { const seq = [cs[4], bg, cs[1], bg, cs[0], bg, cs[2]]; seq.forEach((m, i) => { const e = 95 + i * Math.min(W, H) * 0.062; rr(e, e, W - 2 * e, H - 2 * e, (Math.min(W, H) / 2 - e) * 0.8, m); }); }
      else if (kind === 'arcs') { const s = Math.min(W, H) * 0.5; for (const [x, y, q, o] of [[0, H, 1.25, 0], [W, 0, 1.15, 2]]) [1, 0.8, 0.6, 0.38].forEach((f, i) => disk(x, y, s * q * f, i % 2 ? bg : cs[(i / 2 + o) % 4])); disk(W * 0.52, H * 0.5, s * 0.24, cs[1]); }
      else { const s = 230, n = Math.ceil(W / s), m = Math.ceil(H / s); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const w = W / n, h = H / m; rr(i * w + 16, j * h + 16, w - 32, h - 32, 90, (i * 3 + j * 5) % 7 < 3 ? cs[(i + 2 * j) % 5] : '#e4d3b1'); rr(i * w + 62, j * h + 62, w - 124, h - 124, 60, bg); } }
      g.setTransform(1, 0, 0, 1, 0, 0); for (let y = 0; y < c.height; y += 4) { g.fillStyle = `rgba(60,34,14,${y % 8 ? 0.05 : 0.1})`; g.fillRect(0, y, c.width, 1.6); } K.speck(g, c.width, c.height, 26000, 0.1, 1, 2.6);
      const T = K.tx(c, W, H); T.offset.set(-x0 / W, -y0 / H); const z = K.F(st) + 3 + lift; return K.item('Thảm len ' + Math.round(W) + ' × ' + Math.round(H), () => { K.ext('z', L.rrect(x0, x1, y0, y1, r), z, z + t - 1, L.fab('#d9c39a', 30), [], nc); K.ext('z', L.rrect(x0 + 2, x1 - 2, y0 + 2, y1 - 2, r), z + t - 1, z + t, K.std({ map: T, roughness: 1 }), [], nc); }); };
    // rèm xếp sóng. ax 'y': chạy theo y tại x = c; ax 'x': chạy theo x tại y = c. amp biên độ, wl bước sóng
    L.drape = (ax, c, a0, a1, z0, z1, { mat, col = 'mutat', amp = 32, wl = 70 } = {}) => { const n = Math.max(1, Math.round((a1 - a0) / wl)), ph = K.R(0, 6), m = mat || L.fab(col, 14); return L.grid(n * 10, 5, (u, v) => { const t = u * n * 2 * Math.PI, w = (Math.sin(t) + 0.22 * Math.sin(t * 0.37 + ph) * (1 - v)) * amp * (0.8 + 0.2 * (1 - v)), s = a0 + (a1 - a0) * u + amp * 0.16 * Math.sin(2 * t), z = z0 + (z1 - z0) * v; return ax === 'y' ? [c + w, s, z, u * n * wl * 1.8, z] : [s, c + w, z, u * n * wl * 1.8, z]; }, m, { cast: !m.transparent }); };
    // gốm men. kind 'gourd' hồ lô · 'bottle' cổ cao · 'bowl' tô · 'jug' trụ eo; col = màu; s = tỉ lệ (gọi trong K.item)
    L.vase = (x, y, z, kind = 'gourd', col = 'cam', s = 1) => K.lathe(x, y, z, ({ gourd: [[0, 0], [44, 0], [72, 40], [74, 80], [46, 124], [30, 146], [40, 180], [36, 214], [20, 232], [24, 240], [16, 240], [0, 200]], bottle: [[0, 0], [52, 0], [66, 26], [60, 90], [26, 150], [14, 210], [13, 300], [19, 308], [10, 308], [0, 280]], bowl: [[0, 0], [30, 0], [34, 10], [84, 40], [104, 66], [99, 66], [78, 42], [0, 16]], jug: [[0, 0], [46, 0], [50, 10], [36, 90], [50, 170], [54, 190], [48, 190], [32, 92], [0, 80]] })[kind].map(([a, b]) => [a * s, b * s]), L.lac(col), 32);
    // chậu tròn đặt trên kiềng teak 4 chân; trả z mặt đất
    L.pot = (x, y, o = {}) => { const { r = 150, h = 430, col = 'kem' } = o; unit('Chậu trên kiềng teak', x, y, 0, 2 * r, 2 * r, o, () => { for (let i = 0; i < 4; i++) { const a = (i + 0.5) * Math.PI / 2; L.leg([Math.cos(a) * (r + 30), Math.sin(a) * (r + 30), 0], [Math.cos(a) * (r + 12), Math.sin(a) * (r + 12), h * 0.72], 10, 14); } for (const s of [-1, 1]) K.bar([-s * (r + 14) * 0.707, -(r + 14) * 0.707, h * 0.3], [s * (r + 14) * 0.707, (r + 14) * 0.707, h * 0.3], 20, 22, K.M.walnut); K.lathe(0, 0, h * 0.33, [[0, 0], [r * 0.8, 0], [r * 0.92, 12], [r, h * 0.3], [r, h * 0.67], [r - 14, h * 0.67], [r - 16, h * 0.56], [0, h * 0.56]], L.lac(col), 40); L.disc(0, 0, h * 0.33 + h * 0.56, h * 0.33 + h * 0.58, r - 16, mm('soil', () => K.std({ color: '#3a2a1e', roughness: 1 }))); }); return base(o) + h * 0.91; };
    // chồng sách nằm, gọi trong K.item: trả z đỉnh
    L.books = (x, y, z, cols = ['cam', 'kem', 'ket'], { w = 230, d = 165 } = {}) => { cols.forEach((c, i) => { const e = i * 9, h = 22 - (i % 2) * 4; K.box(x - w / 2 + e, x + w / 2 - e / 2, y - d / 2 + e / 2, y + d / 2 - e, z + 2, z + h - 2, L.lac('kem')); for (const q of [z, z + h - 2]) K.box(x - w / 2 + e - 3, x + w / 2 - e / 2 + 3, y - d / 2 + e / 2 - 3, y + d / 2 - e + 3, q, q + 2, L.lac(c)); K.box(x - w / 2 + e - 3, x - w / 2 + e, y - d / 2 + e / 2 - 3, y + d / 2 - e + 3, z, z + h, L.lac(c)); z += h; }); return z; };
    return L;
  })(),
  rooms: {
// ================================================================ 02 · PHÒNG KHÁCH (x 5 400 → 8 120, y 100 → 3 920)
// Mặt bằng: sofa tâm (6 770, 3 370) nhìn −y · bàn boomerang tâm (6 120, 2 280) · ghế da tâm (7 530, 2 160), đôn (6 985, 1 975) · bình phong x 7 985, y 2 200 → 3 480
// tủ TV x 5 990 → 7 780, y 200 → 505 · bàn thờ x 5 422 → 5 902, y 230 → 600 · lối đi trống y 600 → 1 740
'02': () => {
  cur = G[1]; LAYER = 'khach1'; const L = STY.lib, M = K.M, F = K.F(1), CL = K.CL(1), H = CL - F, nc = { cast: false }, FF = F + 3;
  K.wipe(1, 5400, 8020, 100, 3920, ['khach1'], -200, 3200); K.relight('khach', 1, 5400, 8120, 100, 3920);
  // ================= NỀN
  K.floor(1, 5400, 8120, 100, 3920, M.floorT1);
  const MU = L.paint('mutat');
  L.walls(1, [['x', 5400, 1, 100, 3920, 0, H, M.p1, [[450, 3420, 0, 2180]]], ['y', 200, 1, 7820, 8120, 0, H, M.p1]]);
  K.on('tuongngan', () => K.item('Mảng tường mù tạt 2 716 × 2 970', () => { K.box(5600, 7820, 3816, 3916, F, CL, MU, nc); K.box(5404, 5600, 3814, 3820, F, CL, MU, nc); K.box(7820, 8120, 3814, 3820, F, CL, MU, nc); K.box(5600, 7820, 3814, 3817, F, CL, MU, nc); }));
  K.on('tuongngan', () => { wallA.push(K.box(5404, 7820, 100, 200, F, CL, M.p1, nc)); });
  L.skirt(1, [['x', 5404, 1, 3420, 3802], ['y', 3814, -1, 5416, 8018], ['y', 204, 1, 7820, 8120], ['y', 200, 1, 5930, 7820]]);
  // ================= TRẦN: tấm viên thuốc quanh đèn sputnik
  const zp = L.ceilPanel(1, 5700, 6960, 1640, 2840, { r: 600, drop: 70, k: 0.34 });
  K.on('tran', () => K.item('Ray rèm teak', () => K.box(5420, 5470, 206, 3812, CL - 34, CL, M.walnutH, nc)));
  // ================= TƯỜNG TV
  K.item('Tấm veneer teak bo góc 1 860 × 1 180', () => { K.ext('y', L.rrect(5946, 7806, F + 560, F + 1740, 110), 200, 212, M.walnut); });
  K.item('TV 75 inch', () => { K.box(6300, 7450, 212, 230, F + 760, F + 1440, L.teakD); L.round(6035, 7715, 230, 252, F + 640, F + 1600, 5, M.black); K.box(6041, 7709, 252, 253, F + 648, F + 1594, K.std({ color: '#0d0e10', roughness: 0.28 }), nc); });
  L.cabinet(6885, 352.5, 0, { w: 1790, d: 305, h: 510, leg: 165, name: 'Tủ TV teak 1 790 × 305 × 510', cols: [{ k: 'door', col: 'cam', side: 1 }, { k: 'door', col: 'kem', side: 1 }, { k: 'drawers', n: 2, w: 1.1 }, { k: 'door', col: 'kem', side: -1 }, { k: 'door', col: 'ket', side: -1 }] });
  K.item('Loa thanh, gốm men', () => { L.round(6460, 7290, 350, 430, FF + 510, FF + 566, 14, M.black); L.vase(6090, 360, FF + 510, 'jug', 'mutat', 0.62); L.vase(7690, 370, FF + 510, 'bowl', 'cam', 0.75); });
  // ================= BÀN THỜ ÔNG ĐỊA – THẦN TÀI trên vòm cam
  L.arch('y', 200, 1, 5440, 5884, F, F + 1720, 'cam');
  const ball = L.ball;
  const quaC = L.lac('cam'), laX = K.std({ color: '#53693a', roughness: 0.9 }), glaze = L.lac('ketNhat');
  L.contact(1, 5440, 5884, 250, 560, 0.4);
  K.item('Bàn thờ Ông Địa – Thần Tài 480 × 370 × 690', () => { const x0 = 5422, x1 = 5902, y0 = 230, y1 = 600, cx = 5662, zb = FF + 206, zt = FF + 650;
    for (const a of [-1, 1]) for (const b of [-1, 1]) L.leg([cx + a * 205, 415 + b * 150, FF], [cx + a * 175, 415 + b * 130, FF + 86], 12, 19);
    K.box(x0, x1, y0, y1 - 14, FF + 86, zb - 14, M.walnutH); K.box(x0 + 14, x1 - 14, y1 - 14, y1, FF + 98, zb - 24, L.cream); { const p = K.cyl(0, 0, 0, 16, 13, M.brass); p.rotation.x = Math.PI / 2; p.position.copy(V3([cx, y1 + 6, FF + 145])); }
    K.box(x0, x1, y0, y1, zb - 14, zb, MAT.stone);
    for (const [a, b] of [[x0, x0 + 20], [x1 - 20, x1]]) K.box(a, b, y0, y1 - 20, zb, zt, M.walnut); K.box(x0 + 20, x1 - 20, y0, y0 + 14, zb, zt, M.walnut); K.box(x0 + 20, x1 - 20, y0 + 14, y1 - 60, zt - 6, zt, M.black, nc); L.round(x0 - 10, x1 + 10, y0, y1 + 8, zt, zt + 26, 9, M.walnutH);
    // hậu: mặt trời đồng trên nền mù tạt
    K.box(x0 + 20, x1 - 20, y0 + 14, y0 + 20, zb, zt, L.lac('mutat')); { const d = K.cyl(0, 0, 0, 6, 92, M.brass, { seg: 40 }); d.rotation.x = Math.PI / 2; d.position.copy(V3([cx, y0 + 25, zb + 262])); } for (let i = 0; i < 24; i++) { const t = i / 24 * 2 * Math.PI, e = [Math.cos(t), Math.sin(t)], r = i % 2 ? 142 : 168; K.bar([cx + e[0] * 102, y0 + 24, zb + 262 + e[1] * 102], [cx + e[0] * r, y0 + 24, zb + 262 + e[1] * r], 6, 6, M.brass); }
    K.box(x0 + 40, x1 - 40, y0 + 30, y0 + 38, zt - 12, zt - 6, M.led, nc); K.box(x0 + 50, x1 - 50, y0 + 34, y0 + 164, zb, zb + 46, M.walnutH);
    for (const [x, robe, hat] of [[cx + 88, glaze, true], [cx - 88, M.ceramicW, false]]) { const y = y0 + 98, z = zb + 46; K.lathe(x, y, z, [[0, 0], [54, 0], [60, 14], [54, 38], [44, 74], [36, 100], [18, 114], [0, 118]], robe, 14); ball(x, y + 6, z + 134, 24, M.ceramicW, [1, 1, 1.08]);
      for (const s of [-1, 1]) { ball(x + s * 34, y + 26, z + 26, 24, robe, [1.1, 1.1, 0.7]); ball(x + s * 38, y + 14, z + 72, 16, robe, [0.9, 1.3, 1.6]); }
      if (hat) { K.cyl(x, y + 4, z + 150, z + 172, 22, glaze, { r2: 15, seg: 18 }); ball(x, y + 48, z + 58, 12, M.brass, [1.5, 0.8, 0.8]); } else { ball(x, y + 22, z + 56, 30, robe, [1.1, 0.9, 1]); K.cyl(x, y, z + 150, z + 160, 25, quaC, { r2: 14, seg: 18 }); } }
    K.lathe(cx, y0 + 222, zb, [[0, 0], [26, 0], [30, 8], [46, 34], [48, 58], [43, 60], [40, 48], [0, 46]], M.ceramicW, 16); for (const d of [-7, 0, 7]) K.cyl(cx + d, y0 + 222 + Math.abs(d) / 2, zb + 46, zb + 150, 1.6, quaC, { seg: 6 });
    for (const d of [-44, 0, 44]) K.lathe(cx + d, y0 + 306, zb, [[0, 0], [10, 0], [16, 18], [14, 18], [8, 4], [0, 4]], M.ceramicW, 12);
    K.lathe(cx - 150, y0 + 240, zb, [[0, 0], [20, 0], [30, 34], [22, 74], [14, 92], [18, 104], [12, 104], [0, 80]], glaze, 20); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 14 + (i % 3) * 13, p = [cx - 150 + Math.cos(a) * r, y0 + 240 + Math.sin(a) * r, zb + 140 + (i % 4) * 14]; ball(...p, 13, i % 3 ? L.lac('mutat') : quaC, [1, 1, 0.75]); K.bar([cx - 150, y0 + 240, zb + 90], [p[0], p[1], p[2] - 2], 3, 3, laX); }
    K.lathe(cx + 145, y0 + 240, zb, [[0, 0], [28, 0], [32, 16], [56, 26], [54, 30], [0, 20]], M.ceramicW, 20); for (const [a, b, c] of [[-20, -10, 40], [20, -10, 40], [0, 20, 40], [0, 0, 72]]) ball(cx + 145 + a, y0 + 240 + b, zb + c, 22, quaC); });
  // ================= TƯỜNG MÙ TẠT: gương mặt trời + tranh
  L.sunburst('y', 3814, -1, 6240, F + 1770, { R: 470 });
  L.art('y', 3814, -1, 6900, 7620, F + 1260, F + 2220, 'arcs');
  // ================= THẢM, ĐỒ NGỒI
  L.rug(1, 5720, 7900, 1760, 3300, 'rings', { r: 300 });
  L.sofa(6770, 3365, 180, { w: 1960, d: 850, col: 'ket', bolster: 'cam' });
  K.item('Gối ôm', () => L.at(6770, 3365, FF, 180, () => { L.cushion(560, -70, 615, 440, 420, 150, 1.12, 'mutat', 0.12); L.cushion(-520, -70, 600, 420, 400, 150, 1.12, 'kem', -0.15); }));
  L.palette(6120, 2280, 180, { w: 900, d: 560, h: 380, lift: 11 });
  L.lounge(7530, 2160, 108, { lift: 11 }); L.ottoman(6985, 1975, 108, { lift: 11 });
  K.item('Bình, sách trên bàn trà', () => { const z = FF + 11 + 382; const t = L.books(6290, 2270, z, ['cam', 'ket', 'mutat']); L.vase(6295, 2265, t, 'bowl', 'kem', 0.6); L.vase(5960, 2270, z, 'gourd', 'ketNhat', 0.95); });
  // ================= GÓC CỬA: đèn 3 cầu + bàn phụ, rèm
  L.contact(1, 5500, 5730, 3470, 3700, 0.35); L.floorLamp(5610, 3590, { kind: 'globes', h: 1640, dir: 20 });
  L.roundTable(5595, 3090, { r: 150, h: 470 }); K.item('Cốc, sách bàn phụ', () => { L.vase(5570, 3060, FF + 470, 'bottle', 'mutat', 0.75); K.lathe(5650, 3130, FF + 470, [[0, 0], [28, 0], [36, 40], [37, 74], [33, 74], [30, 10], [0, 10]], L.lac('cam'), 24); });
  K.item('Rèm voan kem', () => L.drape('y', 5445, 3440, 3796, FF + 10, CL - 34, { mat: L.sheer, amp: 20, wl: 40 }));
  // ================= BÌNH PHONG + BỒN CÂY che lan can thang
  L.screen('x', 7985, 2200, 3480, FF, F + 2300, { cols: 6, kind: 'circle', dots: [[1, 8, 'cam'], [4, 6, 'mutat'], [2, 3, 'ket']] });
  { const z = L.planter(7860, 3070, 90, { w: 800, d: 200, h: 400, leg: 120, col: 'kem' }); for (const [y, h] of [[2880, 700], [3240, 860]]) K.plant(7860, y, z - 5, { h, r: 520, kind: 'spike', n: 19 }); }
  // ================= ĐÈN
  L.sputnik(6330, 2240, F + 2560, zp, { R: 400 });
  K.on('den', () => K.item('Spot bàn thờ 7 W', () => { K.cyl(5662, 640, CL - 12, CL, 40, M.brass); K.cyl(5662, 640, CL - 90, CL - 12, 30, M.brass); K.cyl(5662, 640, CL - 92, CL - 89, 22, M.lamp, nc); }));
  for (const [x, y] of [[6300, 1120], [7250, 1120], [6240, 3420], [7260, 3420]]) if (y < 2000) K.E.dl('khach', 1, x, y); cur = G[1];
  K.glow('y', 200, 1, 5960, 7790, 1745, 2500, { from: 'bottom', k: 0.24 }); K.glow('y', 212, 1, 5960, 7790, 480, 1740, { type: 'pool', k: 0.35 });
  K.glow('y', 3813, -1, 5404, 8100, 1500, 3260, { k: 0.2 }); K.glow('y', 3813, -1, 5410, 6000, 900, 2300, { type: 'pool', k: 0.4 }); K.glow('y', 206, 1, 5420, 5905, 700, 3200, { type: 'cone', k: 0.3 }); K.glow('y', 250, 1, 5462, 5862, 230, 650, { k: 0.4 });
  K.rec('khach', 'pendant', { x: 6330, y: 2240, txt: 'sputnik 20 bóng G9 2 W, 2 700 K, dimmer' }); K.rec('khach', 'floor', { x: 5610, y: 3590, txt: '3 cầu sữa, 3 × 4 W 2 700 K' }); K.rec('khach', 'spot', { x: 5662, y: 640, txt: 'bàn thờ Ông Địa, 3 000 K, phím riêng' }); K.rec('khach', 'strip', { txt: 'quanh tấm trần viên thuốc ≈ 4,4 m, 2 700 K' }); K.rec('khach', 'strip', { txt: 'sau tấm teak tường TV 1,6 m' }); K.rec('khach', 'strip', { txt: 'trong bàn thờ 0,4 m' });
  K.light(6330, 2240, F + 2350, { i: 1.35, d: 5 }); K.light(5760, 3180, F + 1620, { i: 0.6, d: 3 }); K.light(6900, 1200, F + 2300, { i: 0.7, d: 4.4 }); K.light(5662, 700, F + 640, { i: 0.35, d: 1.5 });
  K.E.el('khach', 1, 'y', 218, 1, 5660, 110, 'so', 1); cur = G[1]; LAYER = 'khach1';
  L.done();
  K.view(1, 'Từ cửa chính', 5540, 740, [7000, 2720, 1480]);
  K.view(1, 'Toàn cảnh phòng khách', 7620, 720, [6150, 2850, 1420]);
  K.view(1, 'Tường TV, bàn thờ', 6750, 2720, [6500, 200, 1050]);
  K.spec({ title: 'Hồ sơ · Phòng khách tầng 1', style: 'Một mảng tường mù tạt phẳng, sofa xanh két chân teak, ghế da cognac và đèn sputnik: phòng khách thập niên 60 vui, ấm, tự tin.',
    palette: [['P1 kem', '#f4ead8', 'Tường cửa, tường TV'], ['Mù tạt', '#cf9136', 'Tường sofa, gối, thảm'], ['W1 teak', '#a5683c', 'Tủ TV, khung sofa, bình phong, len, bàn'], ['Xanh két', '#2f6f70', 'Sofa, một cánh tủ TV'], ['Cam cháy', '#cb612c', 'Vòm sau bàn thờ, gối trụ, một cánh tủ TV'], ['Da cognac', '#a9562a', 'Ghế thư giãn, đôn'], ['Terrazzo kem', '#e8dcc6', 'Sàn, hạt cam, két, mù tạt, nâu, trắng']],
    rows: [
      ['Sàn', 'Terrazzo kem hạt to 12–55 mm, viên 600 × 600, mờ, ron 2 màu #cdbfa6. Lát liền sang sảnh thang và bếp, viên nguyên bắt đầu ở ngưỡng cửa. Phủ chống thấm vì hạt đá xi măng dễ ngậm cà phê, nước mắm.'],
      ['Tường', 'P1 #f4ead8 mờ. Tường sofa (trục B) làm phẳng một mặt với hai cột: vách khung thép + thạch cao chống ẩm từ x 5 404 → 8 120, sơn mù tạt #cf9136 kịch trần, phối theo mẫu. Không nan, không phào.'],
      ['Trần', 'Đáy trần +3 240 giữ nguyên. Một tấm viên thuốc 1 260 × 1 200 hạ 70, viền teak mảnh, khe hắt sáng quanh. Tránh khe thổi và miệng hồi AC1.'],
      ['Len chân · rèm', 'Len teak 70 × 12. Voan kem 1 lớp, ray teak sát trần, xếp gọn góc trục B.'],
      ['Sofa', '3 chỗ 1 960 × 850, ngồi cao 432, tựa ≈ 840. Khung và mặt tay teak, chân vót 175 bịt đồng, vải nhung két rút nút, 2 gối trụ cam. Vải nên chọn loại chống xước ≥ 40 000 vòng Martindale.'],
      ['Ghế thư giãn, đôn', 'Vỏ ván teak uốn, đệm da cognac, chân sao đen; ghế ≈ 790 × 830, ngồi cao ≈ 420; đôn 560 × 450 cao ≈ 430. Quay về phía TV và cửa.'],
      ['Bàn trà, bàn phụ', 'Bàn boomerang ≈ 900 × 560 cao 393, mặt laminate kem, viền teak; cách sofa ≈ 370. Bàn tròn Ø300 cao 470 cạnh sofa.'],
      ['Tủ TV', 'Teak 1 790 × 305 × 510 trên chân 165: 4 cánh két, kem, kem, cam và 2 ngăn kéo. TV 75" tâm cao 1 120 trên tấm veneer teak bo góc 1 860 × 1 180.'],
      ['Bình phong, bồn cây', 'Teak khoét tròn 1 280 × 2 297, dày 30, che lan can thang; bắt chân xuống sàn và ke vào tường hông thang. Lỗ tròn ≈ Ø170: không để trẻ leo, lan can thang phía sau vẫn giữ. Bồn 800 × 200 trồng lưỡi hổ.'],
      ['Bàn thờ Ông Địa – Thần Tài', '480 × 370 × 690, teak trên chân thấp, lòng lót đá, hậu mù tạt gắn mặt trời đồng, tấm inox dưới nóc chống ám khói, 1 ngăn để nhang. Lưng tựa tường trục A, sau có vòm sơn cam cao 1 720.'],
      ['Treo tường', 'Gương mặt trời Ø940 (teak + đồng), tâm cao 1 770. Tranh cung tròn 720 × 960.'],
      ['Đèn', 'Sputnik Ø800, 20 bóng G9 2 W 2 700 K, đáy ≈ 2 160, treo trên bàn trà. Đèn sàn 3 cầu sữa 12 W. 2 downlight 7 W 3 000 K ở lối đi. Spot bàn thờ 7 W phím riêng. LED dây 24 V 2 700 K, CRI ≥ 90. Khu khô, IP20.'],
      ['Bảo trì · chi phí', 'Teak lau dầu 6 tháng/lần; da tránh nắng trực tiếp; sputnik lau bụi mỗi tháng. Mức chi phí ước tính: trung bình – cao (sofa, ghế da và terrazzo là phần lớn nhất).'] ],
    note: 'Lối đi dọc trục A trống ≈ 1 200 từ tủ TV (y 505) tới đôn gác chân (y ≈ 1 700). Đo lại sau khi trát trước khi đặt đồ gỗ. Hướng đặt bàn thờ nên hỏi lại gia đình.', replaces: ['Phòng khách tầng 1'] });
},
// ================================================================ 05 · PHÒNG NGỦ 1 (T2, phía trước)
// Mặt bằng: giường tâm (3 660, 2 808), đầu tường B · táp tâm (4 915, 3 680) · tủ áo x 2 810 → 4 500, y 100 → 700 · băng ngồi tâm (4 895, 300)
// bàn trang điểm tâm (5 240, 1 590) tựa tường trục 3, rộng 800 × sâu 310 · đèn đĩa lồng (4 900, 1 420)
'05': () => {
  cur = G[2]; LAYER = 'tang2'; const L = STY.lib, M = K.M, F = K.F(2), CL = K.CL(2), HR = CL - F, FF = F + 3, nc = { cast: false };
  K.wipe(2, 2600, 5400, 90, 3930, ['tang2']); K.relight('pn1', 2, 2600, 5450, 90, 3930); K.wipe(2, 5450, 6250, 90, 1130, ['den']);
  const mv = (box4, k, n, old, args) => { K.wipe(2, ...box4, ['dien'], old - 80, old + 80); RC.pn1[k === 'sw2' ? 'sw' : k] -= n; if (k === 'sw2') { const i = LREC.findIndex(o => o.r === 'pn1' && o.t === 'sw2' && o.a === (box4[0] + box4[1]) / 2 && o.h === old); if (i >= 0) LREC.splice(i, 1); } K.E.el('pn1', 2, ...args); cur = G[2]; };
  mv([4600, 4800, 3850, 3930], 'sw2', 2, 850, ['y', 3880, -1, 4660, 850, 'sw2', 2]); mv([4850, 5050, 3850, 3930], 'so', 2, 650, ['y', 3880, -1, 4680, 680, 'so', 2, 146]);
  mv([2850, 3050, 3850, 3930], 'sw2', 2, 1150, ['y', 3880, -1, 2890, 1090, 'sw2', 2]); mv([4700, 4900, 90, 130], 'so', 2, 400, ['y', 100, 1, 4800, 300, 'so', 2, 146]);
  mv([5000, 5200, 90, 130], 'tv', 2, 400, ['y', 100, 1, 5100, 300, 'tv', 2]); mv([4850, 5050, 90, 130], 'hv', 1, 2300, ['y', 3920, -1, 5210, 2400, 'hv']);
  // ================= NỀN
  K.floor(2, 2560, 5400, 100, 3920, M.floorOak); K.floor(2, 5400, 6250, 100, 1130, M.floorOak); K.on('san', () => K.box(6246, 6262, 220, 1040, F, F + 5, M.brass, nc));
  const KE = L.paint('ket');
  L.walls(2, [
    ['x', 2600, 1, 100, 3920, 0, HR, M.p1, [[634, 3334, 0, 2170]]],
    ['y', 100, 1, 2700, 5300, 0, HR, M.p1],
    ['y', 100, 1, 5600, 6250, 0, HR, M.p1],
    ['x', 2700, 1, 100, 200, 0, HR, M.p1],
    ['y', 200, 1, 2600, 2700, 0, HR, M.p1],
    ['x', 2700, 1, 3820, 3920, 0, HR, KE],
    ['y', 3820, -1, 2600, 2700, 0, HR, KE],
    ['x', 5300, -1, 100, 200, 0, HR, M.p1],
    ['x', 5600, 1, 100, 200, 0, HR, M.p1],
    ['y', 200, 1, 5296, 5604, 0, HR, M.p1],
    ['y', 3920, -1, 2700, 5300, 0, HR, KE],
    ['x', 5300, -1, 3820, 3920, 0, HR, KE],
    ['y', 3820, -1, 5296, 5400, 0, HR, KE],
    ['x', 5400, -1, 1130, 3820, 0, HR, M.p1],
    ['y', 1130, -1, 5396, 6250, 0, HR, M.p1],
    ['x', 6250, -1, 100, 1130, 0, HR, M.p1, [[220, 1040, 0, 2170]]]]);
  L.skirt(2, [['y', 104, 1, 4500, 5296], ['x', 5296, -1, 104, 204], ['y', 204, 1, 5284, 5616], ['x', 5604, 1, 104, 204], ['y', 104, 1, 5604, 6250], ['y', 1126, -1, 5384, 6246], ['x', 5396, -1, 1114, 3816], ['y', 3816, -1, 5284, 5396], ['x', 2604, 1, 204, 634], ['x', 2604, 1, 3334, 3816], ['y', 3916, -1, 4500, 5296]]);
  L.casing(2, 'x', 6250, -1, 220, 1040, 2170, { w: 60 }); L.doorSkin(2, 'y', 265, 1, 5450, 6250, 2150, { hinge: 'hi' });
  // ================= TRẦN: tấm bo tròn lớn; hộp rèm
  const zp = L.ceilPanel(2, 2980, 5220, 900, 3600, { r: 620, drop: 60, k: 0.26 });
  K.on('tran', () => K.item('Hộp rèm teak', () => { K.box(2792, 2808, 100, 3920, CL - 100, CL - 1, M.walnutH, nc); K.box(2645, 2665, 206, 3814, CL - 26, CL, L.cream, nc); K.box(2735, 2755, 110, 3910, CL - 26, CL, L.cream, nc); }));
  L.dl([[3350, 1250], [4300, 1000], [4960, 2650]], zp);
  for (const [x, y] of [[3350, 1250], [4300, 1000], [4960, 2650]]) { K.rec('pn1', 'dl', { x, y, txt: 'trên tấm trần' }); } K.E.dl('pn1', 2, 5900, 660); cur = G[2]; K.rec('pn1', 'strip', { x: 4100, y: 2250, txt: 'quanh tấm trần ≈ 8 m, 2 700 K' });
  // ================= RÈM
  K.item('Rèm voan kem', () => L.drape('y', 2655, 210, 3810, F + 12, CL - 26, { mat: L.sheer, amp: 27, wl: 112 }));
  K.item('Rèm cản sáng mù tạt', () => { L.drape('y', 2745, 112, 420, F + 12, CL - 26, { col: 'mutat', amp: 34, wl: 62 }); L.drape('y', 2745, 3470, 3900, F + 12, CL - 26, { col: 'mutat', amp: 34, wl: 62 }); });
  // ================= ĐẦU GIƯỜNG, GIƯỜNG
  L.headboard('y', 3916, -1, 2812, 5290, FF + 70, F + 1180, { pads: [2836, 4484], col: 'mutat', zp: [F + 480, F + 1000] });
  L.bed(3660, 2800, 180, { st: 2, w: 1660, l: 2000, pillows: ['ketNhat', 'kem', 'cam'] });
  L.art('y', 3916, -1, 2990, 4330, F + 1420, F + 2100, 'sun');
  L.sconce('y', 3880, -1, [2985, 4335], F + 1110, { col: 'cam', s: 0.52, up: false }); for (const x of [2985, 4335]) { K.rec('pn1', 'read', { f: 'y', c: 3880, a: x, h: 1110 }); }
  // ================= TÁP
  L.cabinet(4920, 3690, 180, { st: 2, w: 680, d: 370, h: 545, leg: 185, name: 'Táp teak 680 × 370 × 545', cols: [{ k: 'drawers', n: 2, col: 'kem' }] });
  L.mushroom(5060, 3680, FF + 545, { h: 390, r: 165, col: 'cam' }); K.rec('pn1', 'table', { x: 5060, y: 3680, txt: 'đèn nấm cam, 5 W 2 700 K' });
  K.item('Sách, cốc trên táp', () => { const z = L.books(4740, 3650, FF + 545, ['ket', 'ket']); K.lathe(4750, 3650, z, [[0, 0], [26, 0], [34, 36], [35, 66], [31, 66], [28, 10], [0, 10]], L.lac('kem'), 24); });
  L.ballClock('y', 3916, -1, 4920, F + 1790, { R: 250 });
  K.item('Điều hoà treo tường AC3', () => { L.round(4520, 5285, 3722, 3912, F + 2480, F + 2760, 30, K.std({ color: '#f4ecdc', roughness: 0.6 })); K.box(4560, 5245, 3726, 3790, F + 2476, F + 2484, L.teakD, nc); });
  // ================= TỦ ÁO, BĂNG NGỒI
  L.wardrobe(3655, 401, 0, { st: 2, w: 1690, d: 594, h: HR - 8, top: 520, doors: ['kem', 'kem', 'teak', 'teak'], topCol: 'teak', disc: ['teak', 'teak', 'kem', 'kem'], R: 165, zd: 1080 });
  L.bench(4898, 300, 0, { st: 2, w: 780, d: 370, h: 460, col: 'cam' }); L.hangAll('y', 104, 1, 4560, 5230, F + 1640, { n: 8 });
  K.item('Túi vải', () => { L.round(4850, 5030, 176, 226, F + 1130, F + 1400, 22, L.fab('ketNhat')); K.tube([[4875, 201, F + 1390], [4925, 200, F + 1560], [4942, 190, F + 1678], [4960, 200, F + 1560], [5005, 201, F + 1390]], 5, L.fab('ketNhat'), { seg: 16 }); });
  // ================= BÀN TRANG ĐIỂM
  L.desk(5238, 1590, 90, { st: 2, w: 800, d: 312, h: 745, drawers: ['kem', 'cam'] }); L.roundMirror('x', 5396, -1, 1590, F + 1360, { R: 330 });
  L.stool(5085, 1590, { st: 2, r: 175, h: 440, col: 'ket' });
  K.item('Gốm, khay trang điểm', () => { L.vase(5290, 1880, FF + 745, 'bottle', 'ket', 0.8); L.vase(5270, 1300, FF + 745, 'bowl', 'ket', 0.6); });
  L.art('x', 5396, -1, 2460, 2990, F + 1180, F + 1960, 'pods');
  K.item('Hộp teak bọc đầu lanh tô, rọi tranh', () => { K.box(5284, 5396, 2460, 2990, F + 2160, F + 2336, M.walnutH); K.box(5300, 5330, 2480, 2970, F + 2157, F + 2161, M.led, nc); }); K.rec('pn1', 'strip', { x: 5315, y: 2725, txt: 'hộp rọi tranh, 0,45 m' }); K.glow('x', 5372, -1, 2420, 3030, 1180, 2158, { type: 'cone', k: 0.24, st: 2 });
  // ================= THẢM, ĐÈN SAO
  L.rug(2, 2860, 4980, 1080, 2700, 'arcs', { r: 40 });
  L.pendant(4860, 1720, F + 2130, zp, { kind: 'bubble', r: 250 }); K.rec('pn1', 'pendant', { x: 4860, y: 1720, txt: 'đĩa lồng Ø500, 9 W 2 700 K, đáy +2 130' });
  K.glow('y', 3914, -1, 4540, 5290, 560, 1900, { type: 'pool', k: 0.3, st: 2 }); K.glow('z', FF + 547, 1, 4600, 5250, 3500, 3870, { type: 'pool', k: 0.35 });
  K.light(5040, 3480, F + 1050, { i: 0.75, d: 3.2 }); K.light(4860, 1720, F + 1950, { i: 1.05, d: 4.6 }); K.light(3750, 1900, F + 2050, { i: 0.75, d: 3.8 }); K.light(5700, 700, F + 2400, { i: 0.6, d: 3 });
  L.done();
  K.view(2, 'Từ cửa vào', 4850, 860, [3620, 3300, 1050]); K.view(2, 'Từ góc rèm', 2950, 1000, [5000, 3000, 1100]); K.view(2, 'Tủ áo, bàn trang điểm', 4400, 2900, [4450, 300, 1200]);
  K.spec({ title: 'Hồ sơ · Phòng ngủ 1', style: 'Tường đầu giường xanh két phẳng, vách và đồ gỗ teak chân xoè, chăn cam, đèn nấm và đồng hồ bi: phòng ngủ retro ấm mà vẫn dịu mắt.',
    palette: [['P1 kem', '#f4ead8', 'Tường mặt tiền, trục A, trục 3'], ['Xanh két', '#2f6f70', 'Tường đầu giường, đôn'], ['W1 teak', '#a5683c', 'Đầu giường, giường, táp, tủ, bàn, cửa'], ['Mù tạt', '#cf9136', 'Đệm đầu giường, rèm cản sáng'], ['Cam cháy', '#cb612c', 'Chăn vắt, đệm băng ngồi, đèn nấm'], ['Kem', '#f1e7d4', 'Ga, cánh tủ, ngăn kéo'], ['Parquet teak', '#b57f4c', 'Sàn']],
    rows: [
      ['Sàn', 'Parquet ngón teak, ô 120 × 120 gồm 5 nan, xoay xen kẽ, dán keo toàn mặt, phủ dầu sáp mờ. Khe giãn nở 8–10 dưới len chân. Nẹp đồng ở cửa x 6 250.'],
      ['Tường', 'P1 #f4ead8 mờ, lau được. Tường đầu giường cùng hai cột sơn phẳng xanh két #2f6f70, phối theo mẫu, thử mảng 1 m² tại chỗ. Tường giáp nhà bên: xử lý chống ẩm trước khi ốp teak.'],
      ['Trần', 'Đáy trần +2 870. Một tấm thạch cao bo góc R620, 2 240 × 2 700, hạ 60, viền teak mảnh, khe hắt sáng quanh. Hộp rèm diềm teak cao 100.'],
      ['Len chân · cửa', 'Len teak 70 × 12, nẹp cửa phẳng 60 × 18. Mặt trong cánh cửa ốp teak, 3 ô tròn Ø200 cam, mù tạt, két nhạt viền đồng, núm đồng ở cao 1 000.'],
      ['Rèm · nắng tây bắc', 'Voan kem kéo cả ngày; rèm cản sáng ≥ 95 % màu mù tạt, mặt lưng sáng màu, kéo từ 14 giờ và khi ngủ. Vải mù tạt nên chọn sợi nhuộm dope, bền nắng ≥ cấp 6.'],
      ['Đầu giường', 'Tấm teak phẳng 2 478 × 1 110, 4 tấm veneer liền vân, gờ trên bo. Hai đệm mù tạt rút nút 820 × 520, vỏ tháo giặt được.'],
      ['Giường', 'Nệm 1 600 × 2 000 trên khung teak 1 660 × 2 000, 6 chân vót cao 170, mặt nệm ≈ +520. Ga kem, chăn vắt cam.'],
      ['Táp', '680 × 370 × 545, 2 ngăn kéo kem, núm đồng, chân 185. Đèn nấm cam cao 390.'],
      ['Tủ áo', '1 690 × 594, cao 2 862; 4 cánh ≈ 410: 2 kem, 2 teak, khoang trên 520. Tay nắm đĩa tròn Ø330 chẻ đôi. Mở cánh vẫn còn ≈ 690 tới chân giường.'],
      ['Băng ngồi, móc', 'Băng teak 780 × 370 cao ≈ 450, đệm cam. Móc bi màu 8 điểm ở cao 1 640, bi tròn không mắc áo.'],
      ['Bàn trang điểm', 'Bàn teak 800 × 312 × 745, 2 ngăn kéo; gương tròn Ø660 tâm cao 1 360; đôn Ø350 cất dưới bàn.'],
      ['Đèn', 'Đèn đĩa lồng Ø500 9 W, đáy +2 130, ở lối đi, không nằm trên giường. 4 downlight 7 W 3 000 K. 2 đèn đọc nón cam 3 W. LED quanh trần và hộp rọi tranh: 24 V 2 700 K, dimmer. IP20.'],
      ['Điều hoà', 'Tường B, x 4 520 → 5 285, đáy +2 480, thổi ngang lối đi về tường A. Ống nước ngưng dốc ≥ 1 %.'],
      ['Bảo trì · chi phí', 'Parquet lau khăn vắt kiệt, dầu sáp lại 3–4 năm/lần; giặt voan 3 tháng/lần. Mức chi phí ước tính: trung bình – cao (parquet, tủ và đầu giường là phần lớn nhất).'] ],
    note: 'Đầu lanh tô LT-600E nhô 100 vào phòng tại y 2 695 → 2 795, cao ≈ +2 180: bọc thành hộp teak rọi tranh, không đục cắt kết cấu. Điểm cấp điện điều hoà ở tường B.' });
}
  }
}
