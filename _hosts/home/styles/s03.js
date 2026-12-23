(() => {
/* ================================================================================================
   KIỂU 03 · BẮC ÂU SÁNG (Scandinavian)                                             nhà ống 4 × 14 m
   ------------------------------------------------------------------------------------------------
   Ý TƯỞNG  Căn nhà gỗ ven biển Bắc Âu: vỏ trắng mềm, đồ gỗ tần bì / bạch dương nhạt chân tiện, len xám
            sáng, một mảng xanh bụi, vài chấm vàng bơ, đèn giấy tròn to. Đồ nhẹ, hở chân, treo lên móc.
   BẢNG MÀU 60 % trắng: tường C.wall #f5f6f3 · trần C.ceil #fbfaf7 · đồ sơn trắng C.white #f1f3f1
            30 % gỗ + len: gỗ C.ash #dcc7a4 · sàn C.floor #e0d2bb · len xám C.wool #c9cbcb · vải trắng C.linen #f1efe9
            10 % nhấn: xanh bụi C.blue #8fa6b4 (tường nhạt C.blueL #b4c6cf, đậm C.blueD #64808f) · vàng bơ C.butter #ecca7e
            nét đen: C.coal #42474a, chỉ dùng cho nét mảnh (tay nắm, dây đèn, nét tranh)
   NÊN      · Mỗi phòng 1 mảng xanh HOẶC 1 mảng ván trắng, không cả hai ở cỡ lớn; vàng bơ ≤ 3 vật nhỏ.
            · Đồ đứng chân tiện côn, hở sàn ≥ 130. Mép gỗ bo tròn. Tay nắm: núm gỗ tròn hoặc lỗ khoét tròn.
            · Hốc 100 giữa các cột = kệ gờ gỗ (ledge). Đồ treo lên pegRail / pegBoard, mặt bàn để trống.
            · Đèn: paperLamp (chính), coneLamp (bàn bếp, bàn làm việc), tripod, bracketLamp. LED hắt rất ít.
            · Hình trên vải: ô vuông mảnh, sọc, tam giác, hình thoi. Tranh: print() nền trắng, viền giấy rộng.
   KHÔNG    · Lam gỗ dọc, đá vân, đồng bóng, gỗ sẫm, nhung, cong mềm quá to, phào cổ điển, tường bê tông.
            · Không dùng vật liệu tường (K.M.p1, L.paint, L.boards) cho đồ rời: dùng L.white, L.blue, L.ash…
   QUY ƯỚC  mm. st = tầng 1..4. Mọi hàm đồ rời tự đứng trên sàn hoàn thiện + 3 (thêm lift nếu trên thảm: 10).
            z tuyệt đối khi tên tham số là z / zc; h = cao so với sàn hoàn thiện (như K.skin).
            rot (độ): 0 mặt trước quay về −y (tường A) · 90 về −x (phố) · 180 về +y (tường B) · 270 về +x.
            Hàm bám tường nhận (st, f, c, d, …) đúng như K.skin: f 'x'|'y', mặt tường c, d = ±1 hướng vào phòng.
            Đặt cur = G[st]; LAYER = '…' trước khi gọi. Hàm đã bọc K.item (tự đặt tên), đèn tự vào lớp 'den'
            nhưng PHẢI tự ghi K.rec(...) và K.light(...) trong phòng.
   NGÂN SÁCH ≤ 110 lưới, ≤ 55k tam giác mỗi khu: gộp tường bằng L.walls, gộp đồ nhỏ và tranh bằng L.group.
   DANH MỤC (xem chú thích ở từng hàm)
     vật liệu   L.ash ashH ashEnd straw butterL white blue blueD butter coal cord wickerM paper opal sheer sheep soil · L.wool(hex) check(hex, ô) stripe(hex, bước)
                L.boards(hex, bước) L.pegM · L.paint(hex) · L.dbl(mat) bản 2 mặt cho vải rủ
     hình khối  at(x,y,z,rot,fn) · rd · ball · group(tên,fn) · walls(fn,A) · downs(pts) · leg(p,q,r0,r1,mat) · turned(p,q,r,mat) · grid(nu,nv,f,mat) · W(f,c,d)
     ghế, bàn   wishbone · spindleChair · stool · table · cabinet · bench · bed · sofa
     tường      wainscot · ledge · pegRail · pegBoard · skirting · door · print · textile · mirror
     trần, đèn  ceilBoards · paperLamp · coneLamp · tripod · bracketLamp · readLamp · spot
     vải, nhỏ   curtain · rod · pillow · cover · throwOver · rug · fleece · vase · sprig · bowl · books · booksUp · basket · pot · house · candle
   ================================================================================================ */
const C = { wall: '#f5f6f3', ceil: '#fbfaf7', white: '#f1f3f1', ash: '#dcc7a4', floor: '#e0d2bb', wool: '#c9cbcb', linen: '#f1efe9', blue: '#8fa6b4', blueL: '#b4c6cf', blueD: '#64808f', butter: '#ecca7e', coal: '#42474a', out: '#bfc0bc' };
const memo = {}, once = (k, f) => memo[k] ??= f(), nc = { cast: false }, rad = Math.PI / 180;
const ctx = (w, h, bg) => { const c = K.cvs(w, h), g = c.getContext('2d'); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } return [c, g]; };
const mul = (hex, k) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();

// ---- gỗ tần bì / bạch dương: vân nhạt, có vân núi, không đỏ
const ashTex = (hex, dir) => { const [c, g] = ctx(512, 1024, hex); K.blot(g, 512, 1024, 10, 0.03, 80, 260); const d = mul(hex, 0.62);
  for (let i = 0; i < 150; i++) { g.strokeStyle = i % 5 ? d : '#fff'; g.globalAlpha = i % 5 ? K.R(0.05, 0.24) : K.R(0.05, 0.18); g.lineWidth = K.R(0.5, 2); const x0 = K.R(0, 512), f = K.R(120, 300), a = K.R(1, 7), p = K.R(0, 6); g.beginPath(); for (let y = 0; y <= 1024; y += 16) g.lineTo(x0 + Math.sin(y / f + p) * a, y); g.stroke(); }
  for (const [cx, cy] of [[140, 330], [390, 820]]) for (let k = 1; k < 9; k++) { g.strokeStyle = d; g.globalAlpha = 0.16; g.lineWidth = 1.5; g.beginPath(); for (let t = -1; t <= 1.001; t += 0.1) g.lineTo(cx + t * k * 9, cy - k * 26 + Math.abs(t) ** 1.7 * (150 + k * 22)); g.stroke(); }
  g.globalAlpha = 1; const t = K.tx(c, 520, 1300); if (dir === 'h') t.rotation = Math.PI / 2; return t; };
const ashM = (hex, dir, rough = 0.62) => once('ash' + hex + dir, () => K.std({ map: ashTex(hex, dir), roughness: rough }));

// sơn trắng: tự sáng rất nhẹ để mặt tường khuất nắng không ngả nâu
const lift = (m, k) => { m.emissive.set('#e4eef4'); m.emissiveIntensity = k; return m; };
const L = {
  C,
  // ================= VẬT LIỆU
  get ash() { return ashM(C.ash, 'v'); }, get ashH() { return ashM(C.ash, 'h'); },                 // gỗ chính: vân đứng / vân ngang
  get ashEnd() { return once('ashEnd', () => K.std({ color: '#cbb189', roughness: 0.7 })); },       // gỗ trơn đậm hơn một chút: núm, mộng, cạnh ván ép
  get white() { return once('white', () => lift(K.std({ color: C.white, roughness: 0.55 }), 0.05)); },          // sơn bệt trắng cho ĐỒ
  get blue() { return once('blue', () => K.std({ color: C.blue, roughness: 0.6 })); }, get blueD() { return once('blueD', () => K.std({ color: C.blueD, roughness: 0.6 })); },
  get butter() { return once('butter', () => K.std({ color: C.butter, roughness: 0.6 })); }, get coal() { return once('coal', () => K.std({ color: C.coal, roughness: 0.55, metalness: 0.2 })); },
  get glazeB() { return once('glazeB', () => K.phy({ color: C.blue, roughness: 0.3, clearcoat: 0.5 })); },                                                        // gốm men xanh
  get stoneware() { return once('stoneware', () => K.std({ color: '#e9e6df', roughness: 0.55 })); }, get soil() { return once('soil', () => K.std({ color: '#4a3b2e', roughness: 1 })); },
  get paper() { return once('paper', () => K.std({ color: '#fbf8f0', roughness: 0.95, emissive: '#ffe7c4', emissiveIntensity: 0.42 })); },                       // giấy gạo có sáng
  get opal() { return once('opal', () => K.phy({ color: '#ffffff', roughness: 0.25, clearcoat: 0.4, emissive: '#ffe9ca', emissiveIntensity: 0.55 })); },        // thủy tinh sữa
  get sheer() { return once('sheer', () => K.std({ color: '#fcfdfb', roughness: 1, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false })); },
  get sheep() { return once('sheep', () => { const [c, g] = ctx(256, 256, '#f4f0e6'); for (let i = 0; i < 2600; i++) { g.strokeStyle = K.R() < 0.55 ? `rgba(150,135,110,${K.R(0.05, 0.24)})` : `rgba(255,255,255,${K.R(0.2, 0.7)})`; g.lineWidth = K.R(1, 2.5); const x = K.R(0, 256), y = K.R(0, 256), a = K.R(0, 6.3), l = K.R(5, 14); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 1) * l, y + Math.sin(a + 1) * l); g.stroke(); } const t = K.tx(c, 260); return K.std({ map: t, bumpMap: t, bumpScale: 2.5, roughness: 1, side: THREE.DoubleSide }); }); },
  // sợi giấy xoắn (paper cord) đan mặt ghế: 4 tam giác kiểu phong bì, dùng cho mặt vuông cạnh s, tâm ở gốc
  cord: s => once('cord' + s, () => { const n = 512, [c, g] = ctx(n, n, '#d9c69d'); const tri = [[[0, 0], [n, 0]], [[n, 0], [n, n]], [[n, n], [0, n]], [[0, n], [0, 0]]]; tri.forEach(([p, q], k) => { g.save(); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.lineTo(n / 2, n / 2); g.clip(); for (let i = 0; i < n; i += 9) { g.fillStyle = i % 18 ? '#e6d6b2' : '#cdb789'; k % 2 ? g.fillRect(0, i, n, 6) : g.fillRect(i, 0, 6, n); g.fillStyle = 'rgba(90,65,30,.32)'; k % 2 ? g.fillRect(0, i + 6.5, n, 2) : g.fillRect(i + 6.5, 0, 2, n); } g.restore(); });
    g.strokeStyle = 'rgba(90,65,30,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(n, n); g.moveTo(n, 0); g.lineTo(0, n); g.stroke(); const t = K.tx(c, s); t.offset.set(0.5, 0.5); return K.std({ map: t, roughness: 0.9 }); }),
  get wickerM() { return once('wicker', () => { const [c, g] = ctx(128, 128, '#b7965f'); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#e0c897' : '#d1b580'; g.beginPath(); g.ellipse(x * 32 + (y % 2) * 16, y * 16 + 8, 17, 7, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x * 32 + (y % 2) * 16 + 128, y * 16 + 8, 17, 7, 0, 0, 7); g.fill(); } const t = K.tx(c, 60); return K.std({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.85 }); }); },
  get straw() { return once('straw', () => K.std({ color: '#e2cf9f', roughness: 0.9 })); }, get butterL() { return L.dbl(L.wool('#f4dea6', 20)); },      // cói · len vàng bơ nhạt cho mảng vải lớn
  wool: (hex = C.wool, t = 16) => K.fabric(hex, t),                                                  // len / nỉ dệt
  dbl: m => once('dbl' + m.uuid, () => { const q = m.clone(); q.side = THREE.DoubleSide; return q; }),
  check: (hex = C.blue, p = 90, bg = '#f4f2ed') => once('chk' + hex + p + bg, () => { const [c, g] = ctx(128, 128, bg); g.fillStyle = hex; g.globalAlpha = 0.85; g.fillRect(0, 0, 128, 6); g.fillRect(0, 0, 6, 128); return K.std({ map: K.tx(c, p), roughness: 0.97, side: THREE.DoubleSide }); }),        // ô vuông nét mảnh
  stripe: (hex = C.blue, p = 60, bg = '#f1efe9', w = 0.4) => once('str' + hex + p + bg + w, () => { const [c, g] = ctx(128, 16, bg); g.fillStyle = hex; g.fillRect(0, 0, 128 * w, 16); return K.std({ map: K.tx(c, p, p), roughness: 0.97, side: THREE.DoubleSide }); }),    // sọc
  // VẬT LIỆU TƯỜNG (không dùng cho đồ rời)
  paint: hex => K.paintMat(hex),
  boards: (hex = C.wall, p = 95) => once('brd' + hex + p, () => { const [c, g] = ctx(256, 64, hex), [b, q] = ctx(256, 64, '#c0c0c0'); g.fillStyle = 'rgba(60,66,70,.34)'; g.fillRect(0, 0, 5, 64); g.fillStyle = 'rgba(60,66,70,.12)'; g.fillRect(5, 0, 7, 64); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(249, 0, 7, 64); q.fillStyle = '#303030'; q.fillRect(0, 0, 9, 64); return K.std({ map: K.tx(c, p), bumpMap: K.tx(b, p, p, false), bumpScale: 1, roughness: 0.8 }); }),                       // ván soi rãnh dọc, bước p
  // tấm đục lỗ (bạch dương ép): lỗ Ø11, bước 50
  get pegM() { return once('pegM', () => { const [c, g] = ctx(1024, 1024, C.ash), t0 = ashTex('#e2d0b0', 'v').image; g.drawImage(t0, 0, 0, 1024, 1024); for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { const X = (x + 0.5) * 1024 / 12, Y = (y + 0.5) * 1024 / 12; g.fillStyle = 'rgba(255,250,235,.7)'; g.beginPath(); g.arc(X + 1, Y + 1.5, 10, 0, 7); g.fill(); g.fillStyle = '#6d5a40'; g.beginPath(); g.arc(X, Y, 9, 0, 7); g.fill(); } return K.std({ map: K.tx(c, 600), roughness: 0.65 }); }); },

  // ================= HÌNH KHỐI
  // khối bo góc ít lưới (dùng thay K.round) · quả cầu ít lưới (thay K.sphere)
  rd: (x0, x1, y0, y1, z0, z1, r, mat, opt) => { const a = (x1 - x0) * S, b = (z1 - z0) * S, c = (y1 - y0) * S, m = add(new RoundedBoxGeometry(a, b, c, r > 34 ? 3 : r > 14 ? 2 : 1, Math.min(r * S, a / 2.01, b / 2.01, c / 2.01)), mat, opt); m.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])); return K.uv(m); },
  ball: (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 14, 9), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; },
  // GỘP LƯỚI để giữ ngân sách: group('Tên nhóm', fn) bọc nhiều hàm L.* / K.item thành một món (gộp theo vật liệu).
  // walls(fn): gộp các K.skin của phòng, tự báo wallA cho mặt tường A nếu A = true (gọi riêng một lượt cho trục A)
  group: (name, fn) => K.item(name, fn),
  walls: (fn, A = false) => K.on('tuongngan', () => { const o = K.item('Sơn tường', fn); for (const m of o) { delete m.userData.item; delete m.userData.name; if (A) wallA.push(m); } return o; }),
  // cụm downlight trắng: pts [[x, y, z đáy trần]…]; nhớ K.rec từng đèn
  downs: pts => K.on('den', () => K.item('Đèn âm trần', () => { for (const [x, y, z] of pts) { K.cyl(x, y, z - 4, z, 48, L.white, nc); K.cyl(x, y, z - 6, z - 3, 36, K.M.lamp, nc); } })),
  // hệ toạ độ riêng của món đồ: fn vẽ quanh gốc, mặt trước quay về −y; rồi đặt tại (x, y, z), xoay rot độ
  at: (x, y, z, rot, fn) => { const g = new THREE.Group(), p = cur; cur = g; try { fn(); } finally { cur = p; } g.position.copy(V3([x, y, z])); g.rotation.y = rot * rad; cur.add(g); return g; },
  // thanh tròn côn từ p tới q (r0 tại p, r1 tại q)
  leg: (p, q, r0, r1 = r0, mat = L.ash, seg = 12) => { const P = V3(p), Q = V3(q), d = Q.clone().sub(P), m = add(new THREE.CylinderGeometry(r1 * S, r0 * S, d.length(), seg), mat); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.position.copy(P.add(Q).multiplyScalar(0.5)); return m; },
  // chân / trụ TIỆN từ p (chân) tới q (đỉnh), bán kính lớn nhất r: cổ thắt, bụng, ngấn
  turned: (p, q, r, mat = L.ash, seg = 16) => { const P = V3(p), Q = V3(q), d = Q.clone().sub(P), H = d.length(), pr = [[0.5, 0], [0.62, 0.02], [0.72, 0.2], [0.98, 0.52], [1, 0.62], [0.86, 0.72], [0.6, 0.76], [0.82, 0.775], [0.82, 0.8], [0.62, 0.815], [0.92, 0.86], [0.92, 1]]; const m = add(new THREE.LatheGeometry(pr.map(([a, b]) => new THREE.Vector2(a * r * S, b * H)), seg), mat); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.position.copy(P); return m; },
  // lưới vải tham số: f(u, v) → [x, y, z, s, t] mm (s, t = toạ độ hoa văn, mm)
  grid: (nu, nv, f, mat, opt) => { const p = [], uv = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z, s, t] = f(i / nu, j / nv); p.push(x * S, z * S, y * S); uv.push(s, t); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, c, b, b, c, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return add(g, mat, opt); },
  // hệ toạ độ trên tường: a dọc tường, p nhô khỏi tường, z tuyệt đối. W(f,c,d).box(a0,a1,p0,p1,z0,z1,mat) · .round(…,r,mat) · .pt(a,p,z) → [x,y,z]
  W: (f, c, d) => { const o = (a, p) => f === 'x' ? [c + d * p, a] : [a, c + d * p], bx = (fn, a0, a1, p0, p1, ...r) => { const [q0, q1] = [c + d * p0, c + d * p1].sort((m, n) => m - n); return f === 'x' ? fn(q0, q1, a0, a1, ...r) : fn(a0, a1, q0, q1, ...r); }; return { pt: (a, p, z) => [...o(a, p), z], box: (...r) => bx(K.box, ...r), round: (...r) => bx(L.rd, ...r),
      disc: (a, z, r, p0, p1, mat, seg = 40) => L.leg([...o(a, p0), z], [...o(a, p1), z], r, r, mat, seg),                                               // đĩa tròn áp tường
      plane: (a0, a1, z0, z1, p, mat) => { const m = add(new THREE.PlaneGeometry((a1 - a0) * S, (z1 - z0) * S), mat, nc); m.rotation.y = f === 'y' ? (d < 0 ? Math.PI : 0) : d * Math.PI / 2; m.position.copy(V3([...o((a0 + a1) / 2, p), (z0 + z1) / 2])); return m; } }; },

  // ================= GHẾ, BÀN, TỦ
  // Ghế chữ Y (dáng wishbone) 550 × 520 × 760, ngồi 450, mặt đan sợi giấy. cushion: hex nệm mỏng
  wishbone: (x, y, rot, st, { mat = L.ash, cushion, lift = 0, name = 'Ghế chữ Y 550 × 520 × 760' } = {}) => { K.contact(st, x - 230, x + 230, y - 220, y + 220, 0.3, 5 + lift); return K.item(name, () => L.at(x, y, K.F(st) + 3 + lift, rot, () => {
    const Z = 712, rail = Array.from({ length: 15 }, (_, i) => { const t = (-104 + i * 208 / 14) * rad; return [Math.sin(t) * 268, 6 + Math.cos(t) * 236 - (Math.abs(t) > 1.4 ? (Math.abs(t) - 1.4) * 150 : 0), Z + 14 * Math.cos(t)]; });
    for (const s of [-1, 1]) { L.leg([s * 246, -226, 0], [s * 238, -218, 452], 12, 18, mat); K.tube([[s * 190, 232, 0], [s * 182, 214, 250], [s * 186, 196, 440], [s * 226, 130, 600], [s * 262, 40, Z - 6]], 14, mat, { seg: 20 });
      L.leg([s * 243, -222, 300], [s * 185, 206, 300], 9, 9, mat); L.leg([s * 240, -220, 428], [s * 184, 198, 428], 13, 13, mat); }
    L.leg([-242, -222, 360], [242, -222, 360], 9, 9, mat); L.leg([-184, 206, 340], [184, 206, 340], 9, 9, mat);
    K.tube(rail, 15, mat, { seg: 36 });
    // nan chữ Y
    K.ext('y', [[-24, 0], [24, 0], [24, 150], [84, 292], [44, 296], [0, 196], [-44, 296], [-84, 292], [-24, 150]], -5, 5, mat); const Y = cur.children.at(-1); Y.position.copy(V3([0, 200, 432])); Y.rotation.x = 0.13;
    // mặt ngồi hình thang đan phong bì, võng nhẹ
    L.grid(14, 14, (u, v) => { const w = 252 - 58 * v, a = u * 2 - 1, b = v * 2 - 1, e = Math.max(Math.abs(a), Math.abs(b)); return [a * w, -236 + 452 * v, 456 - 15 * (1 - e * e) - (e > 0.98 ? 22 : 0), a * 225, b * 225]; }, L.dbl(L.cord(450)));
    if (cushion) L.rd(-200, 200, -205, 185, 446, 486, 18, L.wool(cushion));
  })); },
  // Ghế nan tiện lưng cao (spindle). arms: có tay · w 480 / 560 · hex nệm · seatH
  spindleChair: (x, y, rot, st, { arms = false, w = arms ? 560 : 440, hex = C.blue, seatH = 440, backH = 860, mat = L.ash, lift = 0, sheepskin = false, name = 'Ghế nan tiện' } = {}) => { K.contact(st, x - w / 2, x + w / 2, y - 220, y + 220, 0.3, 5 + lift); return K.item(name + ` ${w} × 520 × ${backH}`, () => L.at(x, y, K.F(st) + 3 + lift, rot, () => { const a = w / 2 - 40;
    for (const s of [-1, 1]) { L.turned([s * (a + 30), -230, 0], [s * a, -180, seatH - 20], 18, mat); L.turned([s * (a + 26), 250, 0], [s * (a - 10), 180, seatH - 20], 18, mat); L.leg([s * (a + 18), -208, 170], [s * (a + 12), 222, 170], 8, 8, mat); if (arms) { L.leg([s * (a + 18), -150, seatH + 5], [s * (a + 26), -160, seatH + 205], 11, 9, mat); L.rd(s * (a + 26) - 26, s * (a + 26) + 26, -215, 235, seatH + 203, seatH + 225, 10, mat); } }
    L.leg([-a - 15, 8, 170], [a + 15, 8, 170], 8, 8, mat); L.rd(-w / 2, w / 2, -235, 215, seatH - 24, seatH + 8, 14, mat);
    const n = Math.round((w - 80) / 62); for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, X = t * (w / 2 - 34); L.leg([X, 185 + 10 * (1 - t * t), seatH], [X * 1.08, 262 + 26 * (1 - t * t), backH - 24], 8, 6, mat, 8); }
    K.tube([[-w / 2 - 14, 258, backH - 34], [-w / 4, 282, backH - 14], [0, 290, backH - 8], [w / 4, 282, backH - 14], [w / 2 + 14, 258, backH - 34]], 17, mat, { seg: 20 });
    if (hex) L.rd(-w / 2 + 28, w / 2 - 28, -212, 172, seatH + 6, seatH + 46, 18, L.wool(hex)); if (sheepskin) L.fleece(w * 0.84, seatH + 52, backH + 6);
  })); },
  // da cừu vắt trên ghế (dùng trong hệ toạ độ ghế, gọi bên trong at())
  fleece: (w, zs, zb) => L.grid(22, 34, (u, v) => { const a = u * 2 - 1, e = 1 + 0.06 * Math.sin(v * 23) + 0.05 * Math.sin(v * 41 + a), W = w / 2 * e * (v < 0.08 || v > 0.94 ? 0.86 : 1), n = 5 * Math.sin(a * 19 + v * 31) + 4 * Math.sin(v * 57 - a * 11); let y, z; if (v < 0.12) { y = -222; z = zs - 90 * (1 - v / 0.12); } else if (v < 0.5) { y = -222 + (v - 0.12) / 0.38 * 380; z = zs + 4; } else if (v < 0.9) { const t = (v - 0.5) / 0.4; y = 158 + 92 * t; z = zs + 4 + (zb - zs) * t; } else { const t = (v - 0.9) / 0.1; y = 262 + 58 * t; z = zb + 8 - 60 * t * t; } return [a * W, y - (v > 0.5 && v < 0.9 ? n : 0), z + (v <= 0.5 ? n : 0), a * W, v * 1100]; }, L.sheep),
  // Đôn 3 chân tiện: mặt gỗ hoặc bọc len (hex)
  stool: (x, y, st, { r = 170, h = 440, hex, mat = L.ash, lift = 0, name } = {}) => { K.contact(st, x - r * 0.8, x + r * 0.8, y - r * 0.8, y + r * 0.8, 0.28, 5 + lift); return K.item(name || `Đôn gỗ Ø${2 * r} × ${h}`, () => L.at(x, y, K.F(st) + 3 + lift, 20, () => { for (let i = 0; i < 3; i++) { const t = i * 2.094; L.turned([Math.cos(t) * r * 0.98, Math.sin(t) * r * 0.98, 0], [Math.cos(t) * r * 0.6, Math.sin(t) * r * 0.6, h - 26], 17, mat); } const t = hex ? 30 : 0; K.lathe(0, 0, h - 30 - t, [[0, 0], [r - 8, 0], [r, 8], [r, 24], [r - 6, 30], [0, 30]], mat, 36); if (hex) K.lathe(0, 0, h - t, [[0, 0], [r - 6, 0], [r + 2, 14], [r - 10, 32], [0, 38]], L.wool(hex), 32); })); },
  // Bàn chân tiện. Tròn: { r } · chữ nhật bo góc: { w (x), d (y) }. legs 3|4 · top: vật liệu mặt · lip: gờ khay
  table: (x, y, st, { r, w, d, h = 440, top = L.ashH, mat = L.ash, legs = r ? 3 : 4, lip = false, lift = 0, splay = 40, rot = 0, t = 24, name } = {}) => { const a = r ?? w / 2, b = r ?? d / 2; K.contact(st, x - a * 0.7, x + a * 0.7, y - b * 0.7, y + b * 0.7, 0.26, 5 + lift); return K.item(name || (r ? `Bàn tròn Ø${2 * r} × ${h}` : `Bàn ${w} × ${d} × ${h}`), () => L.at(x, y, K.F(st) + 3 + lift, rot, () => {
    const P = r ? Array.from({ length: legs }, (_, i) => { const q = i * 2 * Math.PI / legs + 0.5; return [Math.cos(q) * r * 0.62, Math.sin(q) * r * 0.62, Math.cos(q), Math.sin(q)]; }) : [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [i * (a - 90), j * (b - 80), i * 0.8, j * 0.6]);
    for (const [px, py, dx, dy] of P) L.turned([px + dx * splay, py + dy * splay, 0], [px, py, h - t], Math.min(26, 16 + h / 60), mat);
    if (r) { K.lathe(0, 0, h - t, [[0, 0], [r - 14, 0], [r - 3, 7], [r, t * 0.6], [r - 2, t], [0, t]], top, 56); if (lip) K.lathe(0, 0, h - 4, [[r - 14, 0], [r, 0], [r + 2, 26], [r - 8, 26], [r - 14, 0]], mat, 56); for (let i = 0; i < P.length; i++) { const p = P[i]; L.leg([0, 0, h - t - 14], [p[0], p[1], h - t - 14], 11, 11, mat, 8); } }
    else { L.rd(-a, a, -b, b, h - t, h, 10, top); K.box(-a + 90, a - 90, -b + 72, -b + 90, h - t - 60, h - t, mat); K.box(-a + 90, a - 90, b - 90, b - 72, h - t - 60, h - t, mat); for (const s of [-1, 1]) K.box(s * (a - 90) - 9, s * (a - 90) + 9, -b + 80, b - 80, h - t - 60, h - t, mat); }
  })); },
  // Tủ thấp chân tiện, lưng tựa tường. a0..a1 dọc tường, sâu dp, h0 hở chân, h1 mặt trên. cells: mảng 'door' | 'drawer2' | 'drawer3' | 'open' | 'peg' chia đều (hoặc [kiểu, tỉ lệ])
  cabinet: (st, f, c, d, a0, a1, dp, h0, h1, cells = ['door', 'open', 'door'], { front = L.white, body = L.ash, top = L.ashH, knob = L.ashEnd, gap0 = 4, feet = true, name } = {}) => { const w = L.W(f, c, d), F = K.F(st), z0 = F + h0, z1 = F + h1, T = 20; if (feet) { const e = [w.pt(a0 + 40, gap0 + 20, 0), w.pt(a1 - 40, dp - 20, 0)]; K.contact(st, Math.min(e[0][0], e[1][0]), Math.max(e[0][0], e[1][0]), Math.min(e[0][1], e[1][1]), Math.max(e[0][1], e[1][1]), 0.34); }
    return K.item(name || `Tủ ${Math.round(a1 - a0)} × ${dp} × ${h1}`, () => { if (feet) for (const a of [a0 + 90, a1 - 90]) for (const [p, s] of [[60, -1], [dp - 60, 1]]) L.turned(w.pt(a + (a < (a0 + a1) / 2 ? -26 : 26), p + (s > 0 ? 18 : -18), F + 3), w.pt(a, p, z0), 19, body);
      w.round(a0, a1, gap0, dp, z1 - T, z1, 6, top); w.box(a0, a1, gap0, dp - 6, z0, z0 + T, body); for (const a of [a0, a1 - T]) w.box(a, a + T, gap0, dp - 6, z0 + T, z1 - T, body); w.box(a0 + T, a1 - T, gap0, gap0 + 8, z0 + T, z1 - T, body);
      const N = cells.map(k => Array.isArray(k) ? k : [k, 1]), sum = N.reduce((s, k) => s + k[1], 0); let a = a0 + T; const W0 = a1 - a0 - 2 * T; N.forEach(([k, q], i) => { const b = a + W0 * q / sum, y0 = z0 + T, y1 = z1 - T, m = (a + b) / 2; if (i) w.box(a - 8, a + 8, gap0 + 8, dp - (k === 'open' || N[i - 1][0] === 'open' ? 8 : 26), y0, y1, body);
        const leaf = (u0, u1, v0, v1, M, kx, kz) => { w.round(u0 + 2, u1 - 2, dp - 24, dp - 4, v0 + 2, v1 - 2, 3, M); if (kx != null) { L.leg(w.pt(kx, dp - 5, kz), w.pt(kx, dp + 14, kz), 7, 9, knob); L.leg(w.pt(kx, dp + 13, kz), w.pt(kx, dp + 24, kz), 15, 13, knob, 18); } };
        if (k === 'door' || k === 'peg') { const s = i < N.length / 2 ? b - 40 : a + 40; leaf(a, b, y0, y1, k === 'peg' ? L.pegM : front, s, y1 - Math.min(70, (y1 - y0) / 2)); } else if (k.startsWith('drawer')) { const n = +k[6]; for (let j = 0; j < n; j++) { const v0 = y0 + (y1 - y0) * j / n, v1 = y0 + (y1 - y0) * (j + 1) / n; leaf(a, b, v0, v1, front, m, (v0 + v1) / 2); } } else w.box(a + (i ? 8 : 0), b - (i < N.length - 1 ? 8 : 0), gap0 + 8, dp - 30, (y0 + y1) / 2 - 8, (y0 + y1) / 2 + 8, body); a = b; }); }); },
  // Băng ghế chân tiện: (a0..a1) × dp tựa tường, cushion hex
  bench: (st, f, c, d, a0, a1, dp, { h = 440, cushion = C.wool, gap0 = 10, name } = {}) => { const w = L.W(f, c, d), F = K.F(st), e = [w.pt(a0 + 50, 50, 0), w.pt(a1 - 50, dp - 40, 0)]; K.contact(st, Math.min(e[0][0], e[1][0]), Math.max(e[0][0], e[1][0]), Math.min(e[0][1], e[1][1]), Math.max(e[0][1], e[1][1]), 0.3); return K.item(name || `Băng ghế ${a1 - a0} × ${dp}`, () => { const t = cushion ? 45 : 0; for (const [a, s] of [[a0 + 80, -1], [a1 - 80, 1]]) for (const [p, q] of [[70, -20], [dp - 60, 20]]) L.turned(w.pt(a + s * 24, p + q, F + 3), w.pt(a, p, F + h - t - 28), 20); w.round(a0, a1, gap0, dp, F + h - t - 30, F + h - t, 10, L.ashH); if (cushion) w.round(a0 + 12, a1 - 12, gap0 + 8, dp - 8, F + h - t, F + h, 20, L.wool(cushion)); }); },
  // Giường nan tiện, đầu giường tại (x, y) = điểm giữa mép lưng, thân chạy về −y khi rot = 0. w × l là phủ bì; mặt nệm 500
  // duvet: vật liệu chăn · foot: vật liệu khăn cuối giường · pillows: [hex|mat…] gối nhỏ phía trước
  bed: (x, y, rot, st, { w = 1660, l = 2020, headH = 1080, duvet = L.check(C.blue, 110), foot = L.butterL, pillows = [[L.stripe(C.blueD, 46), 480, 480], [L.wool(C.butter), 520, 300]], mat = L.ash, name } = {}) => { const s = Math.abs(rot % 180) < 1, cx = x - Math.sin(rot * rad) * l / 2, cy = y - Math.cos(rot * rad) * l / 2, a = (s ? w : l) / 2 - 80, b = (s ? l : w) / 2 - 80; K.contact(st, cx - a, cx + a, cy - b, cy + b, 0.42, 5); const X = w / 2, W1 = w / 2 - 30;
    K.item(name || `Giường nan tiện ${w} × ${l}`, () => L.at(x, y, K.F(st) + 3, rot, () => { for (const q of [-1, 1]) { L.turned([q * (X - 28), -30, 0], [q * (X - 28), -30, headH], 27, mat, 18); L.ball(q * (X - 28), -30, headH + 16, 24, mat); L.turned([q * (X - 42), -l + 60, 0], [q * (X - 50), -l + 80, 210], 30, mat); L.rd(q * (X - 14) - 14, q * (X - 14) + 14, -l + 30, -40, 200, 300, 8, L.ashH); }
      L.rd(-X, X, -l, -l + 30, 200, 300, 10, L.ashH); L.rd(-X + 40, X - 40, -48, -14, 250, 310, 8, L.ashH); L.rd(-X + 20, X - 20, -52, -10, headH - 62, headH - 14, 16, L.ashH); L.rd(-X + 40, X - 40, -46, -16, 560, 600, 10, L.ashH);
      const n = Math.round(w / 104); for (let i = 1; i < n; i++) { const u = -X + 28 + (w - 56) * i / n; L.leg([u, -30, 600], [u, -30, headH - 50], 9, 9, mat, 10); }
      K.box(-X + 40, X - 40, -l + 40, -60, 262, 290, L.ashEnd); L.rd(-W1, W1, -l + 34, -62, 288, 496, 44, L.wool(C.linen, 14)); }));
    K.item('Chăn, khăn phủ giường', () => L.at(x, y, K.F(st) + 3, rot, () => { L.cover(-W1 + 4, W1 - 4, -l + 40, -640, 522, 190, duvet, { amp: 10, side: 26 }); L.cover(-W1 + 4, W1 - 4, -820, -590, 531, 175, L.dbl(L.wool(C.linen, 14)), { foot: false, amp: 9, ny: 8, side: 33 }); if (foot) L.cover(-W1 + 4, W1 - 4, -l + 230, -l + 590, 532, 230, foot, { foot: false, amp: 10, ny: 10, side: 35 }); }));
    K.item('Gối', () => L.at(x, y, K.F(st) + 3, rot, () => { const wh = L.dbl(L.wool(C.linen, 14)), gr = L.dbl(L.wool('#dcdad4', 14)), k = w / 1660; for (const q of [-1, 1]) { L.pillow(q * 395 * k, -140, 716, 660 * k, 500, 170, 1.2, gr, q * 0.03); L.pillow(q * 385 * k, -296, 664, 690 * k, 460, 165, 0.92, wh, -q * 0.05); } pillows.forEach(([m, pw, ph], i) => L.pillow((i ? 90 : -230) * k, i ? -560 : -452, i ? 612 : 668, pw, ph, 130, i ? 0.9 : 1, L.dbl(typeof m === 'string' ? L.wool(m) : m), i ? 0.06 : -0.1)); })); },
  // Sofa khung gỗ, hai đầu nan tiện. Tâm mép lưng (x, y); w × dp; n nệm
  sofa: (x, y, rot, st, { w = 2000, dp = 900, n = 3, hex = C.wool, mat = L.ash, lift = 0, name } = {}) => { const s = Math.abs(rot % 180) < 1, cx = x - Math.sin(rot * rad) * dp / 2, cy = y - Math.cos(rot * rad) * dp / 2, a = (s ? w : dp) / 2 - 40, b = (s ? dp : w) / 2 - 40; K.contact(st, cx - a, cx + a, cy - b, cy + b, 0.42, 6 + lift); const X = w / 2, F = L.wool(hex, 15), sm = L.wool('#b4b3af', 15);
    K.item(name || `Sofa khung gỗ nan tiện ${w} × ${dp}`, () => L.at(x, y, K.F(st) + 3 + lift, rot, () => { for (const q of [-1, 1]) { const e = q * (X - 24); L.turned([e, -dp + 40, 0], [e, -dp + 40, 600], 25, mat, 14); L.turned([e, -44, 0], [e, -44, 720], 25, mat, 14); L.rd(e - 34, e + 34, -dp - 6, -16, 598, 626, 13, L.ashH); L.rd(e - 14, e + 14, -dp + 40, -44, 196, 262, 8, L.ashH); for (let i = 1; i < 9; i++) { const v = -dp + 40 + (dp - 84) * i / 9; L.leg([e, v, 255], [e, v, 602], 9, 8, mat, 8); } }
      L.rd(-X + 30, X - 30, -dp + 26, -dp + 54, 192, 268, 9, L.ashH); L.rd(-X + 30, X - 30, -58, -30, 192, 268, 9, L.ashH); L.rd(-X + 24, X - 24, -60, -28, 676, 718, 12, L.ashH); K.box(-X + 40, X - 40, -dp + 54, -58, 226, 246, L.ashH);
      const W1 = (w - 130) / n; for (let i = 0; i < n; i++) { const u = -X + 65 + i * W1, z = 256; L.rd(u + 3, u + W1 - 3, -dp + 22, -215, z, z + 172, 52, F); L.pipe(u + 14, u + W1 - 14, -dp + 32, -226, z + 152, sm); const m = L.rd(u + 5, u + W1 - 5, -262, -86, z + 164, z + 560, 66, F); m.rotation.x = 0.16; for (const [bx, bz] of [[0.32, 470], [0.68, 470]]) L.ball(u + W1 * bx, -262 + (bz - 380) * 0.17, bz + 90, 9, sm); } })); },
  pipe: (x0, x1, y0, y1, z, mat, r = 44) => { const p = []; for (const [cx, cy, a] of [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 1], [x0 + r, y0 + r, 2], [x1 - r, y0 + r, 3]]) for (let i = 0; i <= 3; i++) { const t = (a + i / 3) * Math.PI / 2; p.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r, z]); } K.tube(p, 3.5, mat, { seg: 24, closed: true }); },   // viền chỉ quanh nệm

  // ================= TƯỜNG
  // Ốp ván soi rãnh cao h (từ sàn), dày t, có gờ gỗ trên đỉnh nhô cap. hex sơn (trắng hoặc C.blueL)
  wainscot: (st, f, c, d, a0, a1, h, { hex = C.white, t = 14, cap = 34, p = 95, holes = [] } = {}) => { K.skin(st, f, c, d, a0, a1, 0, h, L.boards(hex, p), holes, t); if (cap) L.ledge(st, f, c, d, a0, a1, h, t + cap, { t: 22 }); },
  // Gờ / kệ gỗ mảnh: mặt trên ở cao h + t; sâu dp; lip: nẹp chặn tranh
  ledge: (st, f, c, d, a0, a1, h, dp, { t = 24, lip = false, p0 = 0 } = {}) => K.item(`Gờ kệ gỗ sâu ${Math.round(dp - p0)}`, () => { const w = L.W(f, c, d), z = K.F(st) + h; w.round(a0, a1, p0, dp, z, z + t, 6, L.ashH); if (lip) w.round(a0, a1, dp - 12, dp, z + t - 2, z + t + 14, 4, L.ashH); }),
  // Thanh móc Shaker: thanh gỗ cao 70 tâm h, núm mỗi ~step. Trả về mảng vị trí núm a để treo đồ (đầu núm nhô 62)
  pegRail: (st, f, c, d, a0, a1, h, { step = 180, name = 'Thanh móc gỗ' } = {}) => { const w = L.W(f, c, d), z = K.F(st) + h, n = Math.max(1, Math.round((a1 - a0 - 100) / step)), P = Array.from({ length: n + 1 }, (_, i) => a0 + 50 + (a1 - a0 - 100) * i / n); K.item(name + ` ${Math.round(a1 - a0)}`, () => { w.round(a0, a1, 0, 18, z - 35, z + 35, 6, L.ashH); for (const a of P) { L.leg(w.pt(a, 16, z), w.pt(a, 54, z + 7), 8, 6, L.ash, 10); L.leg(w.pt(a, 52, z + 7), w.pt(a, 66, z + 9), 11, 10, L.ash, 12); } }); return P; },
  // Tấm đục lỗ treo cách tường 12 (bước lỗ 50). shelves: [[a0, a1, h, sâu]…], pegs: [[a, h]…]
  pegBoard: (st, f, c, d, a0, a1, h0, h1, { shelves = [], pegs = [], p0 = 12, frame = true } = {}) => K.item(`Tấm đục lỗ ${Math.round(a1 - a0)} × ${Math.round(h1 - h0)}`, () => { const w = L.W(f, c, d), F = K.F(st); w.box(a0, a1, p0, p0 + 14, F + h0, F + h1, L.pegM); if (frame) { for (const [u, v] of [[h0 - 14, h0], [h1, h1 + 14]]) w.box(a0 - 14, a1 + 14, 0, p0 + 20, F + u, F + v, L.ashH); for (const u of [a0 - 14, a1]) w.box(u, u + 14, 0, p0 + 20, F + h0, F + h1, L.ash); } const q = p0 + 14; for (const [u, v, h, dp] of shelves) { w.round(u, v, q, q + dp, F + h, F + h + 18, 5, L.ashH); for (const a of [u + 45, v - 45]) L.leg(w.pt(a, q, F + h - 9), w.pt(a, q + dp - 14, F + h - 9), 8, 8, L.ashEnd, 10); } for (const [a, h] of pegs) L.leg(w.pt(a, q, F + h), w.pt(a, q + 58, F + h + 5), 7, 7, L.ashEnd, 10); }),
  // Len chân trắng cao 90, mép trên bo. segs [[f, c, d, a0, a1]…]
  skirting: (st, segs, { h = 90, t = 14, mat = L.white } = {}) => K.item('Len chân trắng 90 × 14', () => segs.forEach(([f, c, d, a0, a1]) => L.W(f, c, d).round(a0, a1, 0, t, K.F(st) + 3, K.F(st) + h, 4, mat, nc))),
  // Cửa: nẹp gỗ tần bì phẳng quanh lỗ (a0..a1, cao h) trên mặt tường; leaf {x0,x1,y0,y1} = cánh đang mở cần ốp mặt (cánh gốc giữ nguyên): thêm tay gạt + núm
  door: (st, f, c, d, a0, a1, h = 2170, { w = 60, t = 18, lever } = {}) => K.on('cua', () => K.item('Nẹp cửa gỗ tần bì', () => { const o = L.W(f, c, d), F = K.F(st); for (const [u, v] of [[a0 - w, a0], [a1, a1 + w]]) o.round(u, v, 0, t, F + 3, F + h, 4, L.ash); o.round(a0 - w - 14, a1 + w + 14, 0, t + 8, F + h, F + h + w + 10, 5, L.ashH);
    if (lever) { const [lf, lc, ld, la, dir] = lever, q = L.W(lf, lc, ld); q.disc(la, F + 1000, 26, 0, 8, L.coal, 24); L.leg(q.pt(la, 6, F + 1000), q.pt(la, 46, F + 1000), 8, 8, L.coal); L.leg(q.pt(la, 44, F + 1000), q.pt(la + dir * 122, 44, F + 1000), 10, 10, L.ash, 12); } })),      // lever: [f, c, d, a, ±1] = tay gạt gỗ trên mặt cánh
  // Tranh: khung gỗ mảnh. kind: 'hills' 'houses' 'circles' 'leaf' 'fish' 'grid' 'boat'; frame: vật liệu khung; p0 khoảng hở lưng; lean: ngả (rad) khi dựng trên gờ
  print: (st, f, c, d, a0, a1, h0, h1, kind = 'hills', { frame = L.ash, p0 = 2, lean = 0, t = 18, name } = {}) => K.item(name || `Tranh in ${Math.round(a1 - a0)} × ${Math.round(h1 - h0)}`, () => { const w = L.W(f, c, d), F = K.F(st), g = new THREE.Group(), pc = cur, m = L.artM(kind, (a1 - a0) / (h1 - h0)); const [ox, oy, oz] = w.pt((a0 + a1) / 2, p0, F + h0); cur = g; const v = L.W(f, 0, d), A = (a1 - a0) / 2, H = h1 - h0; v.box(-A + 4, A - 4, 0, t - 8, 4, H - 4, L.white); for (const [p, q, r, s] of [[-A, A, 0, 13], [-A, A, H - 13, H], [-A, -A + 13, 13, H - 13], [A - 13, A, 13, H - 13]]) v.box(p, q, 0, t, r, s, frame); v.plane(-A + 12, A - 12, 12, H - 12, t - 6, m); cur = pc; g.position.copy(V3([ox, oy, oz])); if (lean) { f === 'y' ? g.rotation.x = -d * lean : g.rotation.z = d * lean; const z = w.pt(0, H * Math.sin(lean), 0); if (f === 'y') g.position.z = z[1] * S; else g.position.x = z[0] * S; } cur.add(g); }),
  artM: (kind, ratio = 0.72) => once('art' + kind + ratio.toFixed(2), () => { const H = 720, W = Math.round(H * ratio), [c, g] = ctx(W, H, '#f8f6f0'), B = C.blue, D = C.blueD, Y = C.butter, m = Math.round(Math.min(W, H) * 0.13), X = u => m + (W - 2 * m) * u, Q = v => m + (H - 2 * m) * v; g.save(); g.beginPath(); g.rect(m, m, W - 2 * m, H - 2 * m); g.clip(); const poly = (col, ...p) => { g.fillStyle = col; g.beginPath(); p.forEach(([u, v]) => g.lineTo(X(u), Q(v))); g.fill(); }, dot = (col, u, v, r) => { g.fillStyle = col; g.beginPath(); g.arc(X(u), Q(v), r * (W - 2 * m), 0, 7); g.fill(); };
    if (kind === 'hills') { g.fillStyle = '#e8edee'; g.fillRect(0, 0, W, H); dot(Y, 0.66, 0.27, 0.13); poly('#c5d2d8', [0, 0.62], [0.28, 0.36], [0.55, 0.6], [0.78, 0.42], [1, 0.58], [1, 1], [0, 1]); poly(B, [0, 0.8], [0.2, 0.62], [0.46, 0.82], [0.7, 0.6], [1, 0.84], [1, 1], [0, 1]); poly(D, [0, 0.93], [0.35, 0.8], [0.72, 0.94], [1, 0.86], [1, 1], [0, 1]); }
    if (kind === 'houses') { g.fillStyle = '#f8f6f0'; [[0, 0.24, 0.42, B], [0.25, 0.22, 0.3, '#fffdf8'], [0.48, 0.25, 0.48, Y], [0.74, 0.26, 0.36, D]].forEach(([u, w, v, col]) => { poly(col, [u, 1], [u, v + 0.12], [u + w / 2, v], [u + w, v + 0.12], [u + w, 1]); g.strokeStyle = C.coal; g.lineWidth = 2.5; g.stroke(); g.fillStyle = 'rgba(66,71,74,.75)'; for (let r = 0; r < 4; r++) for (const k of [0.25, 0.6]) if (v + 0.2 + r * 0.13 < 0.9) g.fillRect(X(u + w * k), Q(v + 0.2 + r * 0.13), 0.035 * W, 0.05 * H); }); }
    if (kind === 'circles') { dot(B, 0.36, 0.3, 0.3); g.globalCompositeOperation = 'multiply'; dot(Y, 0.66, 0.5, 0.26); dot('#c5d2d8', 0.38, 0.74, 0.28); g.globalCompositeOperation = 'source-over'; }
    if (kind === 'leaf' || kind === 'fish' || kind === 'boat') { g.strokeStyle = D; g.lineWidth = 4; if (kind === 'leaf') { g.beginPath(); g.moveTo(X(0.5), Q(1)); g.lineTo(X(0.5), Q(0.05)); g.stroke(); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { g.fillStyle = i % 3 === 1 ? B : D; g.save(); g.translate(X(0.5), Q(0.88 - i * 0.115)); g.rotate(s * 1); g.beginPath(); g.ellipse(0, -0.17 * W, 0.052 * W, 0.17 * W * (1 - i * 0.07), 0, 0, 7); g.fill(); g.restore(); } }
      if (kind === 'fish') [0.18, 0.4, 0.62, 0.84].forEach((v, i) => { const s = i % 2 ? -1 : 1, col = i === 1 ? Y : i % 2 ? B : D; g.fillStyle = col; g.beginPath(); g.ellipse(X(0.5), Q(v), 0.3 * W, 0.045 * H, 0, 0, 7); g.fill(); poly(col, [0.5 + s * 0.34, v], [0.5 + s * 0.5, v - 0.06], [0.5 + s * 0.5, v + 0.06]); dot('#fff', 0.5 - s * 0.28, v - 0.008, 0.016); });
      if (kind === 'boat') { g.fillStyle = '#e8edee'; g.fillRect(0, 0, W, Q(0.7)); g.fillStyle = B; g.fillRect(0, Q(0.7), W, H); poly('#fffdf8', [0.52, 0.12], [0.52, 0.6], [0.84, 0.6]); poly(Y, [0.47, 0.2], [0.47, 0.6], [0.22, 0.6]); poly(D, [0.18, 0.64], [0.86, 0.64], [0.74, 0.76], [0.3, 0.76]); } }
    if (kind === 'grid') for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const k = (i * 7 + j * 3) % 5, u = i / 4, v = j / 5, col = [B, '#e8edee', Y, D, '#c5d2d8'][k]; poly(col, [u, v], [u + 0.25, v], [u, v + 0.2]); }
    g.restore(); K.speck(g, W, H, 2500, 0.05); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return K.std({ map: t, roughness: 0.9 }); }),
  // Thảm dệt treo hình học: thanh gỗ + dây + tua. Tâm a, đỉnh h (thanh), rộng w, cao hh
  textile: (st, f, c, d, a, h, w, hh, { peg } = {}) => K.item(`Vải dệt treo ${w} × ${hh}`, () => { const o = L.W(f, c, d), z = K.F(st) + h, m = once('txt' + w + hh, () => { const [c2, g] = ctx(512, Math.round(512 * hh / w), '#f2efe7'), H = c2.height, u = 512 / 8, tri = (x, y, s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s); g.lineTo(x + s / 2, y); g.lineTo(x + s, y + s); g.fill(); }; const rows = [[C.blueD, 0], [C.blueL, 1], [C.butter, 0], [C.blue, 1]]; g.fillStyle = C.blue; g.fillRect(0, 0, 512, H * 0.05); const y0 = H * 0.1, rh = (H * 0.8) / rows.length; rows.forEach(([col, q], j) => { for (let i = -1; i < 9; i++) tri(i * u + (q ? u / 2 : 0), y0 + j * rh + rh * 0.08, u, col); g.fillStyle = col; g.fillRect(0, y0 + j * rh + rh * 0.08 + u + 6, 512, 6); }); g.fillStyle = C.blueD; g.fillRect(0, H * 0.95, 512, H * 0.05); for (let y = 0; y < H; y += 4) { g.fillStyle = `rgba(${y % 8 ? '255,255,255' : '60,60,60'},.09)`; g.fillRect(0, y, 512, 2); } const t = new THREE.CanvasTexture(c2); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return K.std({ map: t, roughness: 1, side: THREE.DoubleSide }); });
    o.plane(a - w / 2, a + w / 2, z - hh, z, 20, m); L.leg(o.pt(a - w / 2 - 40, 22, z + 2), o.pt(a + w / 2 + 40, 22, z + 2), 10, 10, L.ash); if (peg) K.tube([o.pt(a - w / 2 - 10, 22, z + 8), o.pt(a, 40, z + peg), o.pt(a + w / 2 + 10, 22, z + 8)], 2, L.ashEnd, { seg: 16 }); const F = L.wool(C.linen, 14); for (let i = 0; i < 26; i++) { const x = a - w / 2 + 8 + (w - 16) * i / 25; o.box(x - 3, x + 3, 18, 21, z - hh - 62 - (i % 3) * 6, z - hh + 2, F, nc); } }),
  // Gương tròn viền gỗ; strap: treo dây da lên núm cao hơn tâm (mm)
  mirror: (st, f, c, d, a, h, r, { strap = 0, tint = '#e3e8e9' } = {}) => K.item(`Gương tròn Ø${2 * r}`, () => { const w = L.W(f, c, d), z = K.F(st) + h; w.disc(a, z, r, 4, 26, L.ash, 56); w.disc(a, z, r - 20, 26, 28, once('mir' + tint, () => { const [q, g] = ctx(256, 256); const l = g.createLinearGradient(0, 0, 256, 256); l.addColorStop(0, '#f4f6f5'); l.addColorStop(0.45, '#d6dddf'); l.addColorStop(0.5, '#eef1f0'); l.addColorStop(1, '#c9d2d6'); g.fillStyle = l; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; return K.phy({ map: t, color: tint, roughness: 0.08, clearcoat: 1 }); }), 56); if (strap) { K.tube([w.pt(a - r * 0.7, 12, z + r * 0.72), w.pt(a, 30, z + r + strap), w.pt(a + r * 0.7, 12, z + r * 0.72)], 4, L.ashEnd, { seg: 16 }); } }),

  // ================= TRẦN, ĐÈN
  // Mảng ván soi trắng trên trần (rãnh chạy dọc x), dày drop, nẹp gỗ quanh nếu trim. Không phủ lên khe gió
  ceilBoards: (st, x0, x1, y0, y1, { drop = 14, trim = true } = {}) => K.on('tran', () => K.item('Trần ván soi trắng', () => { const z = K.CL(st), m = once('ceilB', () => { const [c, g] = ctx(16, 256, C.ceil); g.fillStyle = 'rgba(70,76,80,.30)'; g.fillRect(0, 0, 16, 5); g.fillStyle = 'rgba(70,76,80,.10)'; g.fillRect(0, 5, 16, 6); return K.std({ map: K.tx(c, 120), roughness: 0.85 }); }); K.box(x0, x1, y0, y1, z - drop, z - 1, m, nc); if (trim) for (const [a, b, c, d] of [[x0 - 20, x1 + 20, y0 - 20, y0], [x0 - 20, x1 + 20, y1, y1 + 20], [x0 - 20, x0, y0, y1], [x1, x1 + 20, y0, y1]]) K.box(a, b, c, d, z - drop - 12, z - 1, L.ashH, nc); })),
  // Đèn giấy gạo tròn dẹt, gân ngang: tâm zc, treo từ trần. k = tỉ lệ cao / rộng
  paperLamp: (x, y, zc, { st = 1, r = 260, k = 0.86, ribs = 15, top = K.CL(st) } = {}) => K.on('den', () => K.item(`Đèn giấy tròn Ø${2 * r}`, () => { const P = [], n = ribs * 3, H = r * k; for (let i = 0; i <= n; i++) { const t = -1.36 + 2.72 * i / n; P.push([r * Math.cos(t) * (1 - 0.022 * Math.abs(Math.sin(i / 3 * Math.PI))), H * Math.sin(t)]); } K.lathe(x, y, zc, P, L.paper, 32, nc); const e = H * Math.sin(1.36); K.cyl(x, y, zc + e - 6, zc + e + 8, r * 0.22, L.ash); K.cyl(x, y, zc - e - 6, zc - e, r * 0.215, K.M.lamp, nc); K.cyl(x, y, zc + e, top - 22, 2.5, L.coal, { seg: 6 }); K.cyl(x, y, top - 24, top - 1, 46, L.ash, { r2: 50 }); })),
  // Đèn chụp côn sơn bệt (bếp, bàn làm việc): zb đáy chụp; hex 'white' | 'blue' | 'butter'
  coneLamp: (x, y, zb, { st = 1, r = 150, h = 170, mat = L.blue, top = K.CL(st) } = {}) => K.on('den', () => K.item(`Đèn thả chụp côn Ø${2 * r}`, () => { K.lathe(x, y, zb, [[r, 0], [r + 2, 4], [r * 0.32, h], [r * 0.3, h + 4], [0, h + 4]], mat, 40); K.lathe(x, y, zb, [[r - 3, 1], [r * 0.3, h - 4], [0, h - 4]], L.dbl(L.white), 32, nc); L.ball(x, y, zb + h * 0.42, 34, K.M.lamp); K.cyl(x, y, zb + h + 2, zb + h + 50, r * 0.17, L.ash, { r2: r * 0.13 }); K.cyl(x, y, zb + h + 50, top - 20, 2.5, L.coal, { seg: 6 }); K.cyl(x, y, top - 22, top - 1, 45, mat); })),
  // Đèn sàn ba chân gỗ, chao vải trắng: cao h, bán kính chân r
  tripod: (x, y, st, { h = 1480, r = 200, shade = 185, lift = 0, a0 = 0.4 } = {}) => { K.contact(st, x - r, x + r, y - r, y + r, 0.16, 5 + lift); return K.item(`Đèn sàn ba chân cao ${h}`, () => { const z = K.F(st) + 3 + lift, n = h - 320; for (let i = 0; i < 3; i++) { const t = a0 + i * 2.094; L.leg([x + Math.cos(t) * r, y + Math.sin(t) * r, z], [x + Math.cos(t) * 20, y + Math.sin(t) * 20, z + n], 9, 14); L.leg([x, y, z + n * 0.46], [x + Math.cos(t) * r * 0.58, y + Math.sin(t) * r * 0.58, z + n * 0.46], 6, 6, L.ash, 8); } K.cyl(x, y, z + n - 20, z + n + 26, 34, L.ash); K.cyl(x, y, z + n, z + n + 70, 8, L.ash); K.cyl(x, y, z + h - 300, z + h, shade, L.paper, { r2: shade * 0.72, seg: 44, cast: false, open: true }); K.cyl(x, y, z + h - 296, z + h - 294, shade * 0.93, K.M.lamp, nc); K.cyl(x, y, z + h - 4, z + h, shade * 0.71, L.paper, nc); }); },
  // Đèn tay gỗ gắn tường, quả cầu thủy tinh sữa treo ở đầu tay. a vị trí dọc tường, h chân tay đỡ, reach tầm với, r cầu, drop dây
  bracketLamp: (st, f, c, d, a, h, { reach = 260, r = 105, drop = 90 } = {}) => K.on('den', () => K.item(`Đèn tay gỗ, cầu sữa Ø${2 * r}`, () => { const w = L.W(f, c, d), z = K.F(st) + h; w.round(a - 24, a + 24, 0, 20, z - 130, z + 130, 9, L.ash); L.leg(w.pt(a, 14, z + 90), w.pt(a, reach + 20, z + 90), 10, 9, L.ash); L.leg(w.pt(a, 14, z - 90), w.pt(a, reach * 0.72, z + 88), 8, 8, L.ash); K.cyl(...w.pt(a, reach, 0).slice(0, 2), z + 90 - drop, z + 90, 2.5, L.coal, { seg: 6 }); const [x, y] = w.pt(a, reach, 0), zc = z + 90 - drop - 30 - r; K.cyl(x, y, zc + r - 10, zc + r + 32, 26, L.ash, { r2: 20 }); const s = add(new THREE.SphereGeometry(r * S, 32, 22), L.opal, nc); s.position.copy(V3([x, y, zc])); })),
  // Đèn đọc nhỏ trên tường: đế gỗ tròn, chụp côn sơn trắng / màu, chúc xuống
  readLamp: (st, f, c, d, a, h, { mat = L.white, side = 0 } = {}) => K.on('den', () => K.item('Đèn đọc chụp côn', () => { const w = L.W(f, c, d), z = K.F(st) + h; w.disc(a, z, 42, 0, 16, L.ash, 28); L.leg(w.pt(a, 14, z), w.pt(a, 95, z + 26), 6, 6, L.coal, 10); L.leg(w.pt(a, 95, z + 32), w.pt(a + side * 34, 132, z - 62), 16, 50, mat, 28); L.leg(w.pt(a + side * 34, 131.5, z - 60.5), w.pt(a + side * 34.7, 133, z - 64.5), 43, 43, K.M.lamp, 24); })),
  // Spot nhỏ trắng gắn trần, rọi chỗ cần (bàn thờ, kệ)
  spot: (x, y, st) => K.on('den', () => K.item('Spot trắng', () => { const z = K.CL(st); K.cyl(x, y, z - 24, z - 1, 44, L.white); K.cyl(x, y, z - 104, z - 22, 32, L.white, { r2: 28 }); K.cyl(x, y, z - 106, z - 103, 24, K.M.lamp, nc); })),

  // ================= VẢI, ĐỒ NHỎ
  // Rèm rủ chạy dọc y (axis 'y') hoặc x (axis 'x') tại mặt phẳng c, từ a0 tới a1, z0..z1 tuyệt đối. rod: thanh gỗ lộ Ø28 (đặt trong phòng)
  curtain: (axis, a0, a1, c, z0, z1, { mat = L.sheer, amp = 26, wl = 100 } = {}) => { const n = Math.max(2, Math.round((a1 - a0) / wl)), ph = K.R(0, 6); return L.grid(n * 10, 6, (u, v) => { const t = u * n * 2 * Math.PI, k = 0.8 + 0.2 * (1 - v), w = Math.sin(t) + 0.22 * Math.sin(t * 0.37 + ph) * (1 - v), p = c + amp * k * w, q = a0 + (a1 - a0) * u + amp * 0.16 * Math.sin(2 * t), z = z0 + (z1 - z0) * v; return axis === 'y' ? [p, q, z, u * n * wl * 1.8, v * (z1 - z0)] : [q, p, z, u * n * wl * 1.8, v * (z1 - z0)]; }, mat, { cast: !mat.transparent }); },
  // thanh rèm gỗ + đầu tròn + vòng; axis như trên
  rod: (axis, a0, a1, c, z, { r = 14, rings = [], stand = 60, wall = -1 } = {}) => K.item('Thanh rèm gỗ', () => { const P = (a, p, h) => axis === 'y' ? [p, a, h] : [a, p, h]; L.leg(P(a0, c, z), P(a1, c, z), r, r, L.ash, 14); for (const a of [a0, a1]) L.ball(...P(a, c, z), r * 1.7, L.ash); for (const a of [a0 + 60, a1 - 60]) L.leg(P(a, c + wall * stand, z), P(a, c, z), 9, 9, L.ash, 10); for (const [u, v, n] of rings) for (let i = 0; i < n; i++) { const a = u + (v - u) * (i + 0.5) / n, m = add(new THREE.TorusGeometry((r + 6) * S, 2.5 * S, 4, 12), L.ashEnd); m.position.copy(V3(P(a, c, z - 5))); if (axis !== 'y') m.rotation.y = Math.PI / 2; } }),
  // Gối phồng: tâm (cx,cy,cz); w × d × dày t; tilt ngả (rad, ~1 = dựng tựa về +y), yaw xoay
  pillow: (cx, cy, cz, w, d, t, tilt, mat, yaw = 0) => { const g0 = new THREE.Group(), pc = cur; cur = g0; for (const s of [1, -1]) L.grid(14, 12, (u, v) => { const a = u * 2 - 1, b = v * 2 - 1, h = Math.pow(Math.max(0, (1 - a ** 4) * (1 - b ** 4)), 0.45) * t / 2; return [s * a * w / 2 * (1 - 0.07 * (1 - b * b)), b * d / 2 * (1 - 0.07 * (1 - a * a)), s * h, a * w / 2, b * d / 2]; }, mat); cur = pc; g0.rotation.set(-tilt, yaw, 0, 'YXZ'); g0.position.copy(V3([cx, cy, cz])); cur.add(g0); return g0; },
  // Vải phủ giường rủ 2 bên (và chân giường nếu foot). zt mặt trên, drop độ rủ
  cover: (x0, x1, y0, y1, zt, drop, mat, { foot = true, amp = 7, nx = 40, ny = 26, side = 30 } = {}) => { const W = x1 - x0, xm = (x0 + x1) / 2, f0 = foot ? drop : 0, p1 = 1.3, p2 = 4.1; return L.grid(nx, ny, (u, v) => { const a = (u - 0.5) * (W + 2 * drop), b = -f0 + v * (y1 - y0 + f0), ox = Math.max(0, Math.abs(a) - W / 2), oy = Math.max(0, -b), d = Math.min(Math.hypot(ox, oy), drop), sg = Math.sign(a), fo = Math.sin((y0 + b) / 62 + p1) * 0.6 + Math.sin((y0 + b) / 27 + p2) * 0.25, fa = Math.sin(a / 70 + p2) * 0.6 + Math.sin(a / 31 + p1) * 0.25, gx = 1 - Math.exp(-ox / 28), gy = 1 - Math.exp(-oy / 28), e = Math.min(W / 2 - Math.min(Math.abs(a), W / 2), 90) / 90, top = (1 - e) ** 2 * 16;
      const z = zt - top - d + (d === 0 ? amp * (Math.sin(a / 210 + (y0 + b) / 330 + p1) * 0.7 + Math.sin(a / 95 - (y0 + b) / 170 + p2) * 0.45) * e : 0); return [xm + sg * (Math.min(Math.abs(a), W / 2) + gx * (side + fo * 13 * d / drop)), y0 + Math.max(0, b) - gy * (side + fa * 13 * d / drop), z, a, b]; }, mat); },
  // Chăn mỏng vắt qua gờ / tay ghế nằm dọc trục y tại x, rộng y0..y1, đỉnh z, rủ xuống dz2 hai phía; hw nửa bề ngang gờ
  throwOver: (x, y0, y1, z, hw, dl, dr, mat) => L.grid(26, 12, (u, v) => { const Lw = dl + 2 * hw + dr, s = u * Lw, y = y0 + (y1 - y0) * v, r = 5 * Math.sin(v * 17 + 1) * Math.min(1, Math.abs(u - 0.5) * 3); let X, Z; if (s < dl) { X = x - hw - 7 - r * 0.6 - 4; Z = z - (dl - s); } else if (s < dl + 2 * hw) { X = x - hw + (s - dl); Z = z + 7; } else { X = x + hw + 7 + r * 0.6 + 4; Z = z - (s - dl - 2 * hw); } return [X, y, Z, s, y - y0]; }, mat),
  // Thảm dệt phẳng: kind 'diamond' hình thoi nét mảnh · 'stripe' sọc · 'border' viền. Có tua ở 2 đầu x
  rug: (st, x0, x1, y0, y1, kind = 'diamond', { bg = '#ece9e2', c1 = C.blue, c2 = C.butter, t = 10 } = {}) => K.item(`Thảm len ${x1 - x0} × ${y1 - y0}`, () => { const w = x1 - x0, d = y1 - y0, k = 900 / Math.max(w, d), W = Math.round(w * k), H = Math.round(d * k), [c, g] = ctx(W, H, bg); K.blot(g, W, H, 20, 0.03, 40, 160); g.lineJoin = 'miter'; const u = 300 * k;
    if (kind === 'diamond') { const n = Math.round(W / u), m = Math.round(H / u), a = W / n, b = H / m; g.strokeStyle = '#8d979c'; g.lineWidth = 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { g.beginPath(); g.moveTo(i * a, (j - 0.5) * b); g.lineTo((i + 0.5) * a, j * b); g.lineTo(i * a, (j + 0.5) * b); g.lineTo((i - 0.5) * a, j * b); g.closePath(); g.stroke(); if ((i + 2 * j) % 5 === 1) { g.fillStyle = (i + j) % 2 ? c1 : c2; g.beginPath(); g.moveTo(i * a, (j - 0.17) * b); g.lineTo((i + 0.17) * a, j * b); g.lineTo(i * a, (j + 0.17) * b); g.lineTo((i - 0.17) * a, j * b); g.fill(); } } }
    if (kind === 'stripe') { const s = [[0.06, 0.03, c1], [0.11, 0.012, c1], [0.2, 0.012, '#9aa3a7'], [0.5, 0.05, c1], [0.565, 0.012, c2], [0.43, 0.012, c2], [0.8, 0.012, '#9aa3a7'], [0.88, 0.012, c1], [0.92, 0.03, c1]]; for (const [p, q, col] of s) { g.fillStyle = col; g.fillRect(p * W, 0, q * W, H); } }
    if (kind === 'border') { g.strokeStyle = c1; g.lineWidth = 12; g.strokeRect(36, 36, W - 72, H - 72); g.lineWidth = 3; g.strokeRect(56, 56, W - 112, H - 112); }
    for (let y = 0; y < H; y += 3) { g.fillStyle = `rgba(70,70,66,${y % 6 ? 0.04 : 0.09})`; g.fillRect(0, y, W, 1.3); } K.speck(g, W, H, 16000, 0.08, 1, 2.5); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const z = K.F(st) + 3; K.box(x0, x1, y0, y1, z, z + t, L.wool('#dcd9d1', 14), nc); const p = add(new THREE.PlaneGeometry(w * S, d * S), K.std({ map: tx, roughness: 1 }), nc); p.rotation.x = -Math.PI / 2; p.position.copy(V3([(x0 + x1) / 2, (y0 + y1) / 2, z + t + 0.7])); const F = L.white, nT = Math.round(d / 42); for (const [a, b] of [[x0 - 48, x0], [x1, x1 + 48]]) for (let i = 0; i < nT; i++) { const y = y0 + 12 + (d - 24) * i / (nT - 1); K.box(a + K.R(0, 8), b, y - 4, y + 4, z, z + 2.5, F, nc); } }),
  // Gốm: 'bottle' 'round' 'jug' 'tall' · z mặt đặt · s tỉ lệ (1 ≈ cao 200) · mat
  vase: (x, y, z, kind = 'bottle', s = 1, mat = L.stoneware) => K.lathe(x, y, z, ({ bottle: [[0, 0], [38, 0], [50, 14], [52, 90], [40, 124], [16, 142], [14, 190], [19, 200], [13, 200], [10, 150], [0, 140]], round: [[0, 0], [36, 0], [70, 34], [80, 76], [66, 118], [30, 142], [26, 156], [31, 162], [24, 162], [20, 140], [0, 130]], jug: [[0, 0], [44, 0], [48, 8], [44, 110], [30, 150], [34, 186], [28, 186], [24, 150], [0, 140]], tall: [[0, 0], [30, 0], [36, 10], [36, 236], [30, 246], [24, 246], [26, 230], [0, 220]] })[kind].map(([a, b]) => [a * s, b * s]), mat, 22),
  bowl: (x, y, z, r = 90, mat = L.stoneware) => K.lathe(x, y, z, [[0, 0], [r * 0.4, 0], [r * 0.45, 5], [r * 0.85, r * 0.36], [r, r * 0.62], [r * 0.95, r * 0.62], [r * 0.78, r * 0.36], [0, r * 0.12]], mat, 32),
  // cành khô / khuynh diệp cắm bình: gốc (x, y, z miệng bình), cao h
  sprig: (x, y, z, h = 420, { hue = [0.42, 0.5], sat = 0.16, l = [0.42, 0.58], n = 4 } = {}) => { const it = [], up = new THREE.Vector3(0, 1, 0); K.item('Cành khuynh diệp', () => { for (let i = 0; i < n; i++) { const a = i * 2.2 + 0.4, r = h * (0.22 + 0.1 * (i % 3)), H = h * (1 - 0.13 * i), P = t => [x + Math.cos(a) * r * t * t, y + Math.sin(a) * r * t * t, z + H * t]; K.tube([P(-0.02), P(0.35), P(0.7), P(1)], 2.2, L.ashEnd, { seg: 6 }); for (let k = 2; k < 11; k++) for (const s of [-1, 1]) { const p = P(k / 10), b = a + s * 1.4, d = new THREE.Vector3(Math.cos(b), 0.7, Math.sin(b)).normalize(); it.push({ p: [p[0] + d.x * 18, p[1] + d.z * 18, p[2] + d.y * 18], s: [30, 42, 5], q: new THREE.Quaternion().setFromUnitVectors(up, d), c: K.hsl(K.R(...hue), sat, K.R(...l)) }); } } }); K.inst(once('sprigG', () => new THREE.SphereGeometry(0.5, 5, 4)), K.M.leaf, it); },
  // Chồng sách nằm: [[dài, rộng, dày, vật liệu]…]; góc dưới trái (x, y)
  books: (x, y, z, l = [[230, 165, 26, L.white], [215, 155, 20, L.blue], [200, 150, 16, L.butter]]) => { for (const [a, b, h, m] of l) { K.box(x, x + a, y, y + b, z, z + h, m); K.box(x + 3, x + a + 1, y + 4, y + b - 4, z + 3, z + h - 3, L.white); z += h; } return z; },
  // Sách dựng hàng: dọc trục x từ x0, lưng về phía d (±1 theo y); trả về x cuối
  booksUp: (x0, y0, y1, z, n = 7) => { const M = [L.white, L.blue, L.white, L.blueD, L.butter, L.white, L.ashEnd]; for (let i = 0; i < n; i++) { const w = 18 + (i * 7 % 5) * 5; K.box(x0, x0 + w - 1, y0 + (i % 3) * 5, y1 - (i % 2) * 4, z, z + 170 + (i * 13 % 7) * 10, M[i % 7]); x0 += w; } return x0; },
  // Giỏ đan có quai
  basket: (x, y, st, { r = 170, h = 300, lift = 0, fill } = {}) => { K.contact(st, x - r * 0.8, x + r * 0.8, y - r * 0.8, y + r * 0.8, 0.3, 5 + lift); return K.item(`Giỏ đan Ø${2 * r}`, () => { const z = K.F(st) + 3 + lift, m = K.lathe(x, y, z, [[0, 0], [r * 0.82, 0], [r * 0.92, 20], [r, h * 0.5], [r * 0.95, h], [r * 0.9, h], [r * 0.93, h * 0.5], [0, 20]], L.wickerM, 36), u = m.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 2 * Math.PI * r, u.getY(i) * h * 2); K.tube(Array.from({ length: 12 }, (_, i) => [x + Math.cos(i / 6 * Math.PI) * r * 0.94, y + Math.sin(i / 6 * Math.PI) * r * 0.94, z + h]), 8, L.ashEnd, { seg: 32, closed: true }); if (fill) for (let i = 0; i < 3; i++) L.ball(x + (i - 1) * r * 0.38, y + (i % 2 ? r * 0.2 : -r * 0.15), z + h * 0.86, r * 0.52, fill, [1, 1, 0.62]); }); },
  // Chậu trắng trên giá gỗ 4 chân; trả về z mặt đất để gọi K.plant
  pot: (x, y, st, { r = 140, h = 260, stand = 190, mat = L.white, lift = 0 } = {}) => { K.contact(st, x - r, x + r, y - r, y + r, 0.28, 5 + lift); const z = K.F(st) + 3 + lift; K.item('Chậu trắng giá gỗ', () => { if (stand) { for (let i = 0; i < 4; i++) { const t = 0.78 + i * Math.PI / 2, a = Math.cos(t), b = Math.sin(t); L.leg([x + a * (r + 14), y + b * (r + 14), z], [x + a * (r + 14), y + b * (r + 14), z + stand + h * 0.45], 11, 11); } for (const t of [0.78, 0.78 + Math.PI / 2]) L.leg([x - Math.cos(t) * (r + 14), y - Math.sin(t) * (r + 14), z + stand - 12], [x + Math.cos(t) * (r + 14), y + Math.sin(t) * (r + 14), z + stand - 12], 10, 10); } K.lathe(x, y, z + stand, [[0, 0], [r * 0.82, 0], [r * 0.88, 8], [r, h], [r * 0.92, h], [r * 0.88, h - 26], [0, h - 28]], mat, 40); K.cyl(x, y, z + stand + h - 36, z + stand + h - 26, r * 0.87, L.soil); }); return z + stand + h - 28; },
  // Nhà gỗ nhỏ trang trí (khối đầu hồi): rộng w, cao h, sâu t, lưng về +y
  house: (x, y, z, w = 60, h = 110, t = 40, mat = L.white) => K.ext('y', [[x - w / 2, z], [x + w / 2, z], [x + w / 2, z + h * 0.68], [x, z + h], [x - w / 2, z + h * 0.68]], y - t / 2, y + t / 2, mat),
  candle: (x, y, z, h = 160) => { K.lathe(x, y, z, [[0, 0], [38, 0], [40, 8], [14, 14], [12, 40], [16, 46], [0, 46]], L.ash, 16); K.cyl(x, y, z + 44, z + 44 + h, 9, L.white, { r2: 7, seg: 14 }); },
};

return {
  name: 'Bắc Âu sáng', rail: 'oak', riser: 'white', lib: L,
  // ---------------------------------------------------------------- màu cũ → mới cho các phòng còn dùng bản gốc
  map: {
    '#f1ebe0': C.wall, '#faf8f3': C.ceil, '#d8ccba': '#e6e5df', '#d9cfbf': C.floor, '#c9a77c': C.floor, '#a89c8b': C.out, '#cfc5b6': '#eceae4', '#553622': C.ash, '#c29a6c': '#e2d0b0', '#201f1e': C.coal, '#a8824c': '#c4a970', '#ece5d8': C.linen, '#b9ab98': C.wool,
    '#5a3a26': C.ash, '#b5a895': '#c3cfd5', '#6b4a33': '#cdb68e', '#6b4a2c': '#cdb68e', '#6a5138': '#cdb68e', '#7a4f32': '#c79f6c', '#7a4a2e': '#c79f6c', '#8a6f55': '#c9b48d', '#8a6a48': C.blue, '#43301f': C.blueD, '#4a3423': C.blueD, '#6b4c30': '#b59b70', '#5e4636': C.blueD, '#4d3321': C.blueD,
    // 01 khu xe
    '#5f6355': '#8fa3ae', '#484a42': '#74858e', '#4f4b45': '#8b8f90', '#5b4d3c': '#a59a86', '#8d8672': C.blue, '#b8ab95': '#d3d2cd', '#8b8172': '#b9bab6', '#e6dcc6': '#eeece6',
    // 03 bếp
    '#9db3a0': '#a9bdc7', '#cfccbd': '#eceeec', '#7f9785': C.blueD, '#bcc9ba': '#d3dde1', '#93a694': C.blue, '#cbbfa9': '#dcd9d1', '#bd9565': '#dcc493', '#d9cdb8': '#e6e4de', '#b98f6d': C.butter, '#e9e0cf': C.linen,
    // 04 thang
    '#c8a878': '#f2e5c8', '#b98d54': '#dfbc62', '#e9dfcc': '#f5f6f3', '#c08a48': C.butter, '#d2b27a': '#ead79c', '#cfc3ad': '#e3e1da', '#7a6248': '#c9b48d', '#a5793f': '#cbb189', '#b28a55': '#dcc493', '#efe5d4': '#f8f5ec',
    // 05, 07, 11 ngủ
    '#a7ab93': C.blueL, '#8e917d': C.blue, '#b08d6c': C.butter, '#b59a7c': '#e3e1da', '#c79c86': '#c3d1d8', '#ac8170': '#f4dea6', '#b98a74': C.butter, '#b9a891': C.wool, '#cdbfab': '#d9d7d1', '#eee7da': C.linen, '#e3d8c5': '#efede6', '#cdb592': '#e2cfaa', '#c4ab87': '#d3bd93', '#d8c3a1': '#ebdcbe', '#d1bb98': '#dfcba3', '#b9826b': C.blue, '#6f6a5b': C.blueD, '#cbb79b': '#c5d2d8', '#9a7a66': C.butter, '#e9dfcf': C.linen, '#d9cdb9': '#dedcd5', '#a98f78': '#cbb189', '#b99a84': '#c5d2d8', '#8f7457': C.blue, '#d3bfa5': '#dedcd5', '#a68a72': C.blueD, '#8d9079': C.blueD,
    '#9baaae': '#b7c6ce', '#8d9da2': C.blue, '#7f8f94': C.blueD, '#d9cdba': '#dedcd5', '#e4dccd': '#f3f1ea', '#e4dccb': '#f0eee7', '#d5ccbd': '#dedcd5', '#b99c70': '#e0cc9e', '#b08c62': '#dcc493', '#c3bcae': '#d6d5d0', '#cfc6b6': '#e3e1da', '#6a513a': '#cbb189', '#8f9b9d': C.blue,
    // 06, 10 ướt
    '#6f8f86': '#a3b8c3', '#93a59c': '#e2e7e8', '#e2d8c8': '#eeede8', '#aa9d88': '#c9cbc8', '#8d877a': '#aeb1b0', '#b4925f': '#dcc493', '#8fa296': '#a3b8c3', '#cdbda4': '#dedcd5', '#ab8a5e': '#dcc493', '#e6decf': '#f1f0ec', '#cfc7b8': '#dcdeda',
    // 08, 09, 12 ngoài trời, làm việc
    '#b5744f': '#e0bf66', '#9a5f3f': '#c8a850', '#66725a': '#7f97a4', '#a9a08c': '#cfd0cb', '#b09c80': '#e0d6c0', '#6e7358': C.blue, '#656b55': '#7f97a4', '#686d58': C.blue, '#4b4842': '#7a8488', '#a98a6c': '#d8c8a6', '#4c4a40': C.blueD, '#5a544b': '#9aa0a1', '#7c8461': C.blue, '#b88a6e': '#e3cf94', '#85896b': '#a3b8c3', '#b8ab98': '#cfcfca', '#d9ceba': '#e3e1da', '#b7a68c': '#cfd0cb', '#7d6a53': '#c9b48d', '#a8987f': '#e0d6c0', '#8f8373': '#b9bab6',
  },
  names: { [C.wall]: 'Trắng mềm', [C.ceil]: 'Trắng trần', '#e6e5df': 'Trắng xám', [C.floor]: 'Bạch dương nhạt (sàn)', [C.out]: 'Xám sáng nhám', '#eceae4': 'Gạch trắng 100 × 100', [C.ash]: 'Tần bì sáng', '#e2d0b0': 'Bạch dương', [C.coal]: 'Than chì', '#c4a970': 'Đồng nhạt xước', [C.linen]: 'Vải trắng ngà', [C.wool]: 'Len xám sáng', '#c3cfd5': 'Xanh bụi nhạt', '#8fa3ae': 'Xanh bụi gara', '#8b8f90': 'Xám đá', '#a9bdc7': 'Men xanh bụi', '#d3dde1': 'Xanh sương', '#f2e5c8': 'Vàng bơ nhạt', [C.blueL]: 'Xanh bụi nhạt', [C.butter]: 'Vàng bơ', '#c3d1d8': 'Xanh sương mai', '#e2cfaa': 'Mây sáng', '#b7c6ce': 'Xanh bụi nhạt', '#dedcd5': 'Len yến mạch', [C.blue]: 'Xanh bụi', '#f3f1ea': 'Giấy trắng', '#a3b8c3': 'Men xanh bụi', '#eeede8': 'Vữa trắng', '#f1f0ec': 'Men trắng', '#e0bf66': 'Vàng bơ', '#7f97a4': 'Xanh bụi đậm', '#cfcfca': 'Xi măng sáng' },
  // ---------------------------------------------------------------- vật liệu chung cả nhà
  theme() {
    K.setM('floorT1', () => K.planks({ w: 200, len: 1200, n: 5, base: '#ded1bd', dark: '#a48d69', rough: 0.6, joint: 2 }));      // gạch vân gỗ 200 × 1 200
    K.setM('floorOak', () => K.planks({ w: 140, len: 1400, n: 6, base: C.floor, dark: '#a98f66', rough: 0.62 }));               // ván bạch dương quét trắng
    K.setM('floorOut', () => K.tile({ w: 600, h: 300, joint: 3, base: C.out, grout: '#9c9e9b', nx: 3, ny: 6, stagger: 0.5, rough: 0.88, vary: 0.02 }));
    K.setM('floorWet', () => K.tile({ w: 100, h: 100, joint: 3, base: '#eceae4', grout: '#b9c0c2', style: 'plain', nx: 8, ny: 8, rough: 0.55, vary: 0.015 }));
    K.setM('p1', () => lift(K.paintMat(C.wall), 0.07)); K.setM('p2', () => lift(K.paintMat(C.ceil), 0.06)); K.setM('p3', () => lift(K.paintMat('#e6e5df'), 0.05));
    K.setM('walnut', () => L.ash); K.setM('walnutH', () => L.ashH); K.setM('oak', () => ashM('#e2d0b0', 'v')); K.setM('oakH', () => ashM('#e2d0b0', 'h'));
    K.setM('black', () => L.coal); K.setM('brass', () => K.std({ color: '#c4a970', roughness: 0.45, metalness: 0.55 }));
    K.setM('linen', () => K.fabric(C.linen, 14)); K.setM('greigeF', () => K.fabric(C.wool, 15)); K.setM('shade', () => L.paper);
    K.setM('led', () => new THREE.MeshBasicMaterial({ color: '#ffe6c2' })); K.setM('lamp', () => new THREE.MeshBasicMaterial({ color: '#fff4e0' }));
    const wood = (a, b, rot) => { const t = woodTex(a, b); if (rot) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; } return t; };
    MAT.wall.color.set(C.wall); MAT.wallDS.color.set(C.wall); MAT.gyp.color.set(C.ceil); MAT.tile.color.set('#ded1bd');
    MAT.oak.map = wood('#d8c096', '#b2945f'); MAT.walnut.map = wood('#d8c096', '#b2945f'); MAT.walnutV.map = wood('#dcc7a4', '#b89c6c', true);   // tay vịn, tủ bếp trên, cánh cửa
    MAT.walnutIn.color.set('#c2a97f'); MAT.greige.color.set('#c3cfd5'); MAT.greigeIn.color.set('#a9b7be'); MAT.fabric.color.set(C.wool); MAT.fridge.color.set('#d5d8d8'); MAT.fridge.metalness = 0.35;
    MAT.stone.color.set('#ffffff'); MAT.stone.roughness = 0.42;
  },
  rooms: {
    // ================= 02 · PHÒNG KHÁCH TẦNG 1 (x 5 400 → 8 120, y 100 → 3 920) =================
    // sofa x 5 760 → 7 760, y 2 896 → 3 796 · bàn trà tâm (6 430, 2 130) Ø800 · ghế chữ Y (7 590, 2 080) · thảm x 5 720 → 7 940, y 1 660 → 3 140
    // hốc trục A (x 5 930 → 7 820, sâu 100): tấm đục lỗ + TV 75" · tủ thấp x 5 990 → 7 780, sâu 400 · bàn thờ x 5 422 → 5 902, y 230 → 600
    '02': () => {
      cur = G[1]; LAYER = 'khach1';
      const F = K.F(1), CL = K.CL(1), M = K.M, H = CL - F, nc = { cast: false }, FF = F + 3;
      K.wipe(1, 5400, 8020, 100, 3920, ['khach1'], -200, 3200);
      K.relight('khach', 1, 5400, 8120, 100, 3920); cur = G[1];

      // ổ điện sau TV: dời vào mặt tấm đục lỗ, khuất sau lưng TV
      const mv = (x, y, h, k, args) => { K.wipe(1, x - 90, x + 90, y - 40, y + 40, ['dien'], h - 60, h + 60); RC.khach[k] -= 2; K.E.el('khach', 1, ...args); cur = G[1]; LAYER = 'khach1'; };
      mv(6300, 200, 200, 'so', ['y', 104, 1, 6300, 115, 'so', 2, 146]); mv(7100, 200, 200, 'tv', ['y', 104, 1, 7100, 115, 'tv', 2, 146]); mv(6710, 200, 1100, 'so', ['y', 118, 1, 6710, 1100, 'so', 2, 146]); mv(5500, 3820, 300, 'so', ['y', 3806, -1, 5500, 300, 'so', 2, 146]);
      // ---- sàn, tường, len chân
      K.floor(1, 5400, 8120, 100, 3920, M.floorT1);
      const WH = 1130;                                                                         // đỉnh ván soi
      L.walls(() => { K.skin(1, 'x', 5400, 1, 100, 3920, 0, H, M.p1, [[450, 3420, 0, 2180]]);
        K.skin(1, 'y', 3820, -1, 5404, 5600, WH, H, M.p1); K.skin(1, 'y', 3820, -1, 7820, 8120, WH, H, M.p1); K.skin(1, 'y', 3920, -1, 5600, 7820, WH, H, M.p1);
        K.skin(1, 'x', 5600, 1, 3820, 3916, WH, H, M.p1); K.skin(1, 'x', 7820, -1, 3820, 3916, WH, H, M.p1); K.skin(1, 'x', 7820, -1, 100, 200, 0, H, M.p1); });
      L.walls(() => { K.skin(1, 'y', 200, 1, 7820, 8120, 0, H, M.p1); K.skin(1, 'y', 100, 1, 5930, 7820, 0, H, M.p1);
        K.skin(1, 'y', 100, 1, 5600, 5930, 0, H, M.p1, [], 100); K.skin(1, 'y', 200, 1, 5404, 5930, 0, H, M.p1); }, true);                      // bịt phẳng hốc sau bàn thờ
      L.wainscot(1, 'y', 3820, -1, 5404, 8120, WH, { cap: 0 });
      L.ledge(1, 'y', 3920, -1, 5404, 8120, WH, 136);
      L.skirting(1, [['x', 5404, 1, 3420, 3806], ['y', 3806, -1, 5404, 8120], ['y', 204, 1, 7820, 8120], ['x', 7816, -1, 104, 204], ['y', 104, 1, 5930, 7816]]);

      // ---- gờ trưng bày trục B
      const zL = WH + 24, zl = F + zL;
      L.group('Tranh in dựng trên gờ', () => { L.print(1, 'y', 3916, -1, 6000, 6520, zL, zL + 720, 'hills', { lean: 0.09 });
      L.print(1, 'y', 3916, -1, 6560, 6940, zL, zL + 520, 'fish', { lean: 0.1, frame: L.blueD });
      L.print(1, 'y', 3916, -1, 7200, 7650, zL, zL + 620, 'houses', { lean: 0.09 }); });
      K.item('Nhà gỗ nhỏ, chân nến', () => { L.house(7010, 3858, zl, 62, 120, 44, L.white); L.house(7076, 3850, zl, 54, 88, 40, L.blue); L.house(7134, 3862, zl, 48, 142, 40, L.ashEnd); L.candle(5860, 3860, zl, 170); L.candle(5770, 3856, zl, 110); L.vase(7730, 3850, zl, 'bottle', 0.95, L.blue); L.sprig(7730, 3850, zl + 186, 380, { n: 3 }); });

      // ---- tường TV: tấm đục lỗ trong hốc
      K.item('TV 75 inch', () => { K.box(6300, 7450, 130, 150, F + 760, F + 1440, L.coal); L.rd(6035, 7715, 150, 176, F + 640, F + 1600, 5, L.coal); K.box(6041, 7709, 176, 177, F + 648, F + 1594, K.std({ color: '#15181b', roughness: 0.3 }), nc); });
      L.cabinet(1, 'y', 104, 1, 5990, 7780, 390, 170, 480, [['door', 1], ['open', 1.05], ['door', 1]], { name: 'Tủ TV chân tiện 1 790 × 390 × 480' });
      const S1 = 1690, S2 = 2040;
      L.group('Tấm đục lỗ 1 860 × 1 920, đồ treo', () => {
      L.pegBoard(1, 'y', 104, 1, 5946, 7802, 500, 2420, { shelves: [[5990, 7758, S1, 96], [6640, 7758, S2, 96]], pegs: [[6046, 2200], [6196, 2200], [6346, 2200], [6496, 2200]] });
      K.item('Đồ trên kệ tấm đục lỗ', () => { const a = F + S1 + 18, b = F + S2 + 18;
        L.booksUp(6960, 132, 214, a, 11); L.vase(6420, 176, a, 'round', 0.85, L.white); L.house(6540, 176, a, 60, 120, 44, L.butter); L.house(6606, 172, a, 50, 86, 40, L.white); L.vase(7500, 176, a, 'tall', 0.85, L.blue); L.bowl(7640, 176, a, 44, L.white);
        L.booksUp(7330, 132, 212, b, 8); L.vase(6760, 176, b, 'jug', 1, L.white); L.house(6900, 174, b, 56, 118, 44, L.blue); L.candle(6990, 174, b, 130); });
      K.item('Giỏ, sách trong tủ TV', () => { const z = F + 190; L.books(6660, 200, z, [[240, 170, 28, L.blue], [225, 160, 22, L.white], [210, 150, 18, L.butter]]); L.rd(6950, 7130, 190, 440, z, z + 104, 16, L.wickerM); });
      K.item('Nhà trên tủ TV', () => { L.bowl(6200, 300, F + 480, 96, L.white); L.rd(6460, 7290, 300, 380, F + 480, F + 536, 14, L.coal); });
      // túi vải + mũ treo móc
      K.item('Túi vải, vòng gỗ', () => { L.rd(6060, 6330, 150, 178, F + 1830, F + 2110, 12, L.stripe(C.blue, 60)); for (const s of [-1, 1]) K.tube([[6196 + s * 60, 164, F + 2106], [6196 + s * 30, 170, F + 2190], [6196, 172, F + 2212]], 4, L.white, { seg: 8 }); const t = add(new THREE.TorusGeometry(92 * S, 9 * S, 8, 40), L.ash); t.position.copy(V3([6430, 160, F + 2112])); });
      });
      K.plant(6430, 168, F + 2010, { h: 150, r: 90, kind: 'fine', n: 40, hue: [0.36, 0.44], l: [0.3, 0.45] });

      // ---- BÀN THỜ ÔNG ĐỊA – THẦN TÀI: ngôi nhà gỗ nhỏ
      const ball = (x, y, z, r, mat, sc = [1, 1, 1]) => { const m = add(new THREE.SphereGeometry(r * S, 10, 7), mat); m.position.copy(V3([x, y, z])); m.scale.set(sc[0], sc[2], sc[1]); return m; };
      const red = K.std({ color: '#b4553f', roughness: 0.7 }), fruit = K.std({ color: '#dd9a3c', roughness: 0.6 });
      K.item('Tấm gỗ sau bàn thờ', () => { K.box(5412, 5922, 204, 220, FF, F + 1500, L.ash); L.rd(5404, 5930, 204, 234, F + 1500, F + 1522, 6, L.ashH); });
      K.item('Bàn thờ Ông Địa – Thần Tài 480 × 370 × 900', () => { const x0 = 5422, x1 = 5902, y0 = 230, y1 = 600, cx = 5662, zb = FF + 170, zw = zb + 470, zr = zb + 700, t = 22;
        K.box(x0 + 25, x1 - 25, y0, y1 - 30, FF, FF + 50, L.white); K.box(x0, x1, y0, y1 - 20, FF + 50, zb - 16, L.ashH); L.rd(x0 + 3, x1 - 3, y1 - 20, y1, FF + 54, zb - 20, 3, L.white); L.leg([cx, y1 - 2, FF + 102], [cx, y1 + 20, FF + 102], 9, 14, L.ashEnd, 18); L.rd(x0 - 4, x1 + 4, y0, y1 + 4, zb - 16, zb, 4, MAT.stone);
        const sl = t * 1.35; K.ext('y', [[x0, zb], [x0, zw], [cx, zr], [x1, zw], [x1, zb], [x1 - t, zb], [x1 - t, zw - 8], [cx, zr - sl], [x0 + t, zw - 8], [x0 + t, zb]], y0, y1 - 24, L.ash);
        K.ext('y', [[x0 + t, zb], [x1 - t, zb], [x1 - t, zw - 8], [cx, zr - sl], [x0 + t, zw - 8]], y0, y0 + 12, L.white);
        for (const s of [-1, 1]) { K.ext('y', [[cx, zr + 24], [cx, zr], [cx + s * 262, zw - 12], [cx + s * 262, zw + 12]], y0 - 4, y1 + 6, L.blueD); }
        L.leg([cx, y0 + 12, zb + 300], [cx, y0 + 18, zb + 300], 150, 150, L.butter, 32);
        K.box(cx - 90, cx + 90, y0 + 30, y0 + 40, zr - 118, zr - 112, M.led, nc);
        L.rd(x0 + 50, x1 - 50, y0 + 34, y0 + 164, zb, zb + 46, 5, L.ashH);
        for (const [x, robe, hat] of [[cx + 88, L.glazeB, true], [cx - 88, L.white, false]]) { const y = y0 + 98, z = zb + 46;
          K.lathe(x, y, z, [[0, 0], [54, 0], [60, 14], [54, 38], [44, 74], [36, 100], [18, 114], [0, 118]], robe, 18); ball(x, y + 6, z + 134, 24, L.white, [1, 1, 1.08]);
          for (const s of [-1, 1]) { ball(x + s * 34, y + 26, z + 26, 24, robe, [1.1, 1.1, 0.7]); ball(x + s * 38, y + 14, z + 72, 16, robe, [0.9, 1.3, 1.6]); }
          if (hat) { K.cyl(x, y + 4, z + 150, z + 172, 22, L.glazeB, { r2: 15, seg: 18 }); ball(x, y + 48, z + 58, 12, L.butter, [1.5, 0.8, 0.8]); } else { ball(x, y + 22, z + 56, 30, robe, [1.1, 0.9, 1]); K.cyl(x, y, z + 150, z + 160, 25, red, { r2: 14, seg: 18 }); } }
        K.lathe(cx, y0 + 222, zb, [[0, 0], [26, 0], [30, 8], [46, 34], [48, 58], [43, 60], [40, 48], [0, 46]], L.white); for (const d of [-7, 0, 7]) K.cyl(cx + d, y0 + 222 + Math.abs(d) / 2, zb + 46, zb + 150, 1.6, red, { seg: 6 });
        for (const d of [-44, 0, 44]) K.lathe(cx + d, y0 + 306, zb, [[0, 0], [10, 0], [16, 18], [14, 18], [8, 4], [0, 4]], L.white, 14);
        L.vase(cx - 150, y0 + 240, zb, 'bottle', 0.5, L.white); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 14 + (i % 3) * 13; ball(cx - 150 + Math.cos(a) * r, y0 + 240 + Math.sin(a) * r, zb + 140 + (i % 4) * 14, 13, i % 3 ? L.butter : L.white, [1, 1, 0.75]); K.bar([cx - 150, y0 + 240, zb + 90], [cx - 150 + Math.cos(a) * r, y0 + 240 + Math.sin(a) * r, zb + 138 + (i % 4) * 14], 3, 3, L.glazeB); }
        L.bowl(cx + 145, y0 + 240, zb, 54, L.white); for (const [a, b, c] of [[-20, -10, 40], [20, -10, 40], [0, 20, 40], [0, 0, 72]]) ball(cx + 145 + a, y0 + 240 + b, zb + c, 22, fruit);
      });

      // ---- trần, đèn
      const CB = CL - 14; L.ceilBoards(1, 5660, 7420, 420, 3700);
      const DL = [[6050, 1000], [7150, 1000], [5900, 2560], [7330, 2560]]; K.on('den', () => L.group('Đèn âm trần, spot bàn thờ', () => { L.downs(DL.map(([x, y]) => [x, y, CB])); L.spot(5600, 360, 1); })); for (const [x, y] of DL) K.rec('khach', 'dl', { x, y });
      L.paperLamp(6430, 2130, F + 2215, { r: 280, top: CB }); K.rec('khach', 'pendant', { x: 6430, y: 2130, txt: 'đèn giấy tròn Ø560 trên bàn trà, 12 W 2 700 K' });
      K.rec('khach', 'spot', { x: 5600, y: 360, txt: 'bàn thờ Ông Địa, 3 000 K, phím riêng' });
      L.tripod(5620, 3530, 1, { h: 1500, r: 135, shade: 160 }); K.rec('khach', 'floor', { x: 5620, y: 3530, txt: 'đèn ba chân cạnh sofa, 9 W 2 700 K' });
      K.on('den', () => K.box(6010, 7740, 128, 134, F + S1 - 10, F + S1 - 4, M.led, nc)); K.rec('khach', 'strip', { txt: 'dưới kệ trên TV 1,75 m, 2 700 K' }); K.rec('khach', 'strip', { txt: 'trong bàn thờ 0,2 m, 2 700 K' });
      K.glow('z', CB, -1, 5700, 7160, 1400, 2860, { type: 'pool', k: 0.2 }); K.glow('y', 118 + 14, 1, 5960, 7790, 1000, S1, { k: 0.42 });
      K.glow('x', 5404, 1, 3420, 3806, 900, 2300, { type: 'pool', k: 0.2 }); K.glow('y', 242, 1, 5480, 5844, 200, 640, { k: 0.3 });
      K.light(6430, 2130, F + 2000, { i: 1.25, d: 5 }); K.light(5640, 3440, F + 1300, { i: 0.7, d: 2.8 }); K.light(6900, 900, F + 2400, { i: 0.6, d: 4 }); K.light(5662, 640, 560, { i: 0.35, d: 1.5 });
      K.E.el('khach', 1, 'y', 220, 1, 5660, 110, 'so', 1); cur = G[1]; LAYER = 'khach1';

      // ---- thảm, sofa, bàn, ghế
      L.rug(1, 5720, 7940, 1660, 3140, 'diamond');
      L.sofa(6760, 3796, 0, 1);
      K.item('Gối tựa sofa', () => { const p = (...a) => L.pillow(...a), D = L.dbl, w = L.wool; p(6060, 3410, F + 690, 480, 460, 160, 1.22, D(w(C.blue)), 0.12); p(6220, 3310, F + 640, 430, 400, 140, 1.1, L.check(C.blueD, 80), -0.05); p(7470, 3410, F + 690, 480, 460, 160, 1.22, L.stripe(C.blue, 70), -0.14); p(7290, 3300, F + 580, 480, 290, 125, 1.05, D(w(C.butter)), 0.04); });
      K.item('Chăn len vắt tay ghế', () => L.throwOver(7736, 3080, 3400, F + 628, 38, 210, 300, L.dbl(L.wool('#e9e4d8', 24))));
      L.table(6430, 2130, 1, { r: 400, h: 420, lip: true, lift: 10, name: 'Bàn trà khay tròn Ø800 × 420' });
      L.table(6975, 2320, 1, { r: 215, h: 360, top: L.blue, mat: L.ash, lift: 10, name: 'Bàn phụ xanh bụi Ø430 × 360' });
      K.item('Đồ trên bàn trà', () => { const z = F + 433; L.books(6250, 1950, z); L.vase(6560, 2200, z, 'round', 1.05, L.white); L.bowl(6350, 2330, z, 80, L.blue); K.lathe(6975, 2320, F + 373, [[0, 0], [30, 0], [38, 10], [40, 74], [36, 74], [33, 10], [0, 8]], L.white, 24); L.sprig(6560, 2200, F + 433 + 160, 430); });
      L.wishbone(7600, 2080, 100, 1, { lift: 10, cushion: '#e9e4d8' });
      L.basket(5605, 3080, 1, { r: 140, h: 260, fill: L.wool(C.blueL, 24) });
      { const z = L.pot(7850, 2780, 1, { r: 125, h: 230, stand: 170 }); K.plant(7850, 2780, z, { h: 1150, r: 250, n: 46, hue: [0.27, 0.36], l: [0.2, 0.36] }); }

      // ---- rèm voan, thanh gỗ
      L.rod('y', 930, 3796, 5452, F + 2330, { rings: [[3440, 3780, 9]], stand: 48 });
      K.item('Rèm voan trắng', () => L.curtain('y', 3440, 3780, 5452, FF + 12, F + 2312, { amp: 24, wl: 52 }));

      K.view(1, 'Từ cửa chính', 5560, 1300, [7060, 3150, 1300]);
      K.view(1, 'Tường TV, bàn thờ', 7150, 2700, [6350, 200, 1150]);
      K.view(1, 'Từ chân thang', 7560, 900, [6200, 3300, 1120]);
      K.spec({
        title: 'Hồ sơ · Phòng khách tầng 1',
        style: 'Vỏ trắng, gỗ tần bì sáng, len xám; tranh dựng trên gờ gỗ, đồ treo trên tấm đục lỗ, một đèn giấy tròn to giữa phòng.',
        palette: [['Trắng mềm', C.wall, 'Tường, mặt cột'], ['Trắng sơn bệt', C.white, 'Ván soi chân tường, cánh tủ, len chân'], ['Tần bì sáng', C.ash, 'Khung sofa, ghế, bàn, tủ, gờ kệ, tấm đục lỗ'], ['Bạch dương nhạt', '#ded1bd', 'Sàn gạch vân gỗ'], ['Len xám sáng', C.wool, 'Nệm sofa'], ['Xanh bụi', C.blue, 'Gối, bàn phụ, gốm; đậm #64808f ở mái bàn thờ'], ['Vàng bơ', C.butter, 'Một gối, sách, đĩa tròn bàn thờ']],
        rows: [
          ['Sàn', 'Gạch men mờ vân gỗ nhạt 200 × 1 200, ron 2 cùng tông, lát so le, chạy dọc nhà từ cửa vào bếp. Chọn độ chống trượt R10 vì gần khu xe.'],
          ['Tường, len chân', 'Sơn trắng mềm #f5f6f3, mờ, lau được, phối theo mẫu. Chân tường trục B: ván soi rãnh MDF chống ẩm sơn trắng, bước rãnh 95, cao 1 130. Len trắng 90 × 14. Tường giáp nhà bên xử lý chống ẩm trước khi ốp.'],
          ['Gờ tranh trục B', 'Gỗ tần bì dày 24, đỉnh +1 154, tận dụng hốc sâu 100 giữa hai cột nên chỉ nhô khoảng 30 khỏi ván. 3 tranh in dựng nghiêng: 520 × 720, 380 × 520, 450 × 620; dán đệm chống trượt ở chân khung.'],
          ['Tường TV trục A', 'Tấm bạch dương ép 14 đục lỗ Ø11, bước 50, khoảng 1 860 × 1 920, nằm gọn trong hốc cột. Hai kệ sâu 96 ở +1 690 và +2 040, 4 chốt treo. TV 75" (1 680 × 960) tâm cao 1 120, bắt thẳng vào tường qua tấm, không treo vào tấm đục lỗ.'],
          ['Tủ TV', '1 790 × 390 × 480, khung tần bì, 2 cánh sơn trắng, khoang giữa mở, chân tiện hở sàn 170. Mặt trước tủ ở y 494, lối đi tới mép thảm rộng ≈ 1 165.'],
          ['Sofa', '2 000 × 900, khung tần bì, hai đầu nan tiện, tay cao 626. 3 nệm ngồi và 3 nệm tựa len pha, vỏ tháo giặt được. Ngồi cao ≈ 430.'],
          ['Bàn, ghế', 'Bàn khay tròn Ø800 × 420, cách mép sofa ≈ 370. Bàn phụ xanh bụi Ø430 × 360. Ghế chữ Y 550 × 520 × 760, mặt đan sợi giấy, nệm mỏng.'],
          ['Thảm, rèm, cây', 'Thảm len dệt phẳng hình thoi 2 220 × 1 480, lót chống trượt. Voan trắng 1 lớp trên thanh gỗ Ø28, cao +2 330, gom về góc trục B. Cây lá to trong chậu trắng Ø250, giá gỗ.'],
          ['Bàn thờ Ông Địa – Thần Tài', 'Ngôi nhà gỗ nhỏ 480 × 370, cao ≈ 890 tới đỉnh mái, mái xanh bụi, mặt đá chịu nhiệt, ngăn để nhang phía dưới. Dưới mái lót thép sơn trắng chống ám khói. Lưng tựa trục A trên tấm gỗ cao 1 500 dễ lau. Giữ đúng vị trí cạnh cửa.'],
          ['Trần', 'Đáy trần +3 240. Mảng ván soi trắng 1 760 × 3 280 dày 14, nẹp gỗ quanh, dừng trước khe thổi và miệng hồi AC1 nên không chắn gió.'],
          ['Đèn', 'Đèn giấy tròn Ø560 trên bàn trà, đáy ≈ +1 980, 12 W 2 700 K; đèn sàn ba chân 9 W 2 700 K; 4 downlight 7 W 3 000 K; spot bàn thờ 7 W phím riêng; LED dưới kệ TV và trong bàn thờ 2 700 K. CRI ≥ 90, IP20.'],
          ['Bảo trì, chi phí', 'Phủi bụi đèn giấy mỗi tháng, thay chao sau vài năm; lau gỗ bằng khăn ẩm vắt khô, phủ dầu sáp 1 năm/lần. Mức chi phí ước tính: trung bình.'],
        ],
        note: 'Đo lại hai hốc cột sau khi trát trước khi cắt tấm đục lỗ và gờ tranh. Vỏ nệm sáng màu dễ bám bẩn, nên may sẵn một bộ thay. Hướng bàn thờ nên hỏi lại gia đình trước khi đóng.',
        replaces: ['Phòng khách tầng 1'],
      });
    },
    // ================= 05 · PHÒNG NGỦ 1 (T2, phía trước; x 2 600 → 5 400 + lối vào tới 6 250) =================
    // giường x 2 830 → 4 490, y 1 886 → 3 906 · tủ cạnh giường x 4 580 → 5 250 · tủ áo x 2 812 → 4 500, y 104 → 698 · băng ghế x 4 530 → 5 285
    // bàn trang điểm trục 3: x 5 100 → 5 396, y 1 200 → 1 980 · thảm x 2 900 → 5 000, y 1 200 → 2 600
    '05': () => {
      cur = G[2]; LAYER = 'tang2';
      const F = K.F(2), CL = K.CL(2), M = K.M, H = CL - F, nc = { cast: false };
      K.wipe(2, 2600, 5400, 90, 3930, ['tang2']); K.relight('pn1', 2, 2600, 5450, 90, 3930); K.wipe(2, 5450, 6250, 90, 1130, ['den']);
      const mv = (b, k, n, old, args) => { K.wipe(2, ...b, ['dien'], old - 80, old + 80); RC.pn1[k === 'sw2' ? 'sw' : k] -= n; if (k === 'sw2') { const i = LREC.findIndex(o => o.r === 'pn1' && o.t === 'sw2' && o.a === (b[0] + b[1]) / 2 && o.h === old); if (i >= 0) LREC.splice(i, 1); } K.E.el('pn1', 2, ...args); cur = G[2]; };
      mv([4600, 4800, 3850, 3930], 'sw2', 2, 850, ['y', 3916, -1, 4690, 800, 'sw2', 2]); mv([4850, 5050, 3850, 3930], 'so', 2, 650, ['y', 3916, -1, 5140, 650, 'so', 2, 146]);
      mv([2850, 3050, 3850, 3930], 'sw2', 2, 1150, ['y', 3916, -1, 2920, 1190, 'sw2', 2]); mv([4700, 4900, 90, 130], 'so', 2, 400, ['y', 104, 1, 4800, 300, 'so', 2, 146]);
      mv([5000, 5200, 90, 130], 'tv', 2, 400, ['y', 104, 1, 5100, 300, 'tv', 2]); mv([4850, 5050, 90, 130], 'hv', 1, 2300, ['y', 3920, -1, 5210, 2420, 'hv']);

      // ---- sàn, tường: xanh bụi tới đầu cửa +2 170, trên để trắng
      const PH = 2170, BL = L.paint(C.blueL);
      K.floor(2, 2560, 5400, 100, 3920, M.floorOak); K.floor(2, 5400, 6250, 100, 1130, M.floorOak); K.on('san', () => K.box(6246, 6262, 220, 1040, F, F + 5, L.ashEnd, nc));
      L.walls(() => { K.skin(2, 'x', 2600, 1, 100, 3920, 0, H, M.p1, [[634, 3334, 0, 2170]]);
        for (const [y0, y1, fy, d] of [[100, 200, 200, 1], [3820, 3920, 3820, -1]]) { K.skin(2, 'x', 2700, 1, y0, y1, 0, H, M.p1); K.skin(2, 'y', fy, d, 2600, 2700, 0, H, M.p1); }
        K.skin(2, 'x', 5300, -1, 100, 200, 0, H, M.p1); K.skin(2, 'x', 5600, 1, 100, 200, 0, H, M.p1);
        K.skin(2, 'x', 5300, -1, 3820, 3920, 0, H, M.p1); K.skin(2, 'y', 3820, -1, 5296, 5400, 0, H, M.p1); K.skin(2, 'y', 3920, -1, 2700, 5300, PH, H, M.p1);
        K.skin(2, 'x', 5400, -1, 1130, 3820, 0, H, M.p1); K.skin(2, 'y', 1130, -1, 5396, 6250, 0, H, M.p1); K.skin(2, 'x', 6250, -1, 100, 1130, 0, H, M.p1, [[220, 1040, 0, 2170]]); });
      L.walls(() => { K.skin(2, 'y', 100, 1, 2700, 5300, 0, H, M.p1); K.skin(2, 'y', 100, 1, 5600, 6250, 0, H, M.p1); K.skin(2, 'y', 200, 1, 5296, 5604, 0, H, M.p1); }, true);
      K.skin(2, 'y', 3920, -1, 2700, 5300, 0, PH, BL);
      L.skirting(2, [['y', 3916, -1, 2704, 5296], ['y', 104, 1, 4500, 5296], ['x', 5296, -1, 104, 218], ['y', 204, 1, 5282, 5618], ['x', 5604, 1, 104, 218], ['y', 104, 1, 5604, 6246], ['y', 1126, -1, 5382, 6246], ['x', 5396, -1, 1112, 3816], ['y', 3816, -1, 5284, 5396], ['x', 2604, 1, 204, 634], ['x', 2604, 1, 3334, 3816]]);
      L.door(2, 'x', 6246, -1, 218, 1042, 2170, { w: 54, lever: ['y', 270, 1, 5510, 1] });

      // ---- trần ván trắng, hộp rèm
      const CB = CL - 14; L.ceilBoards(2, 2960, 5240, 880, 3560);
      K.on('tran', () => K.item('Diềm rèm trắng', () => { K.box(2794, 2812, 104, 3916, CL - 110, CL - 1, L.white, nc); K.box(2790, 2816, 104, 3916, CL - 122, CL - 110, L.ashH, nc); K.box(2645, 2665, 206, 3814, CL - 26, CL, L.white, nc); K.box(2735, 2755, 110, 3910, CL - 26, CL, L.white, nc); }));
      K.item('Rèm voan trắng', () => L.curtain('y', 210, 3810, 2655, F + 12, CL - 26, { amp: 26, wl: 112 }));
      K.item('Rèm cản sáng vải mộc', () => { const m = L.dbl(L.wool('#dfddd6', 18)); L.curtain('y', 112, 400, 2748, F + 12, CL - 28, { mat: m, amp: 34, wl: 62 }); L.curtain('y', 3500, 3905, 2748, F + 12, CL - 28, { mat: m, amp: 34, wl: 62 }); });

      // ---- tường đầu giường
      const RH = 1900; L.group('Thanh móc gỗ 2 290, vải dệt treo', () => { L.pegRail(2, 'y', 3916, -1, 2960, 5250, RH, { step: 183 }); L.textile(2, 'y', 3916, -1, 3660, RH - 80, 900, 560, { peg: 86 }); });
      L.bed(3660, 3906, 0, 2, { name: 'Giường nan tiện 1 660 × 2 020' });
      K.on('den', () => L.group('Hai đèn đọc chụp côn', () => { for (const [a, s] of [[2960, 1], [4392, -1]]) L.readLamp(2, 'y', 3916, -1, a, 1290, { side: s }); })); for (const a of [2960, 4392]) { K.rec('pn1', 'read', { f: 'y', c: 3916, a, h: 1290 }); }

      // ---- tủ cạnh giường, đèn tay gỗ
      L.cabinet(2, 'y', 3916, -1, 4590, 5250, 390, 190, 560, ['drawer2'], { name: 'Tủ cạnh giường 660 × 390 × 560' });
      L.bracketLamp(2, 'y', 3916, -1, 4900, 1470, { reach: 240, r: 105, drop: 100 }); K.rec('pn1', 'wall', { x: 4900, y: 3676, txt: 'đèn tay gỗ, cầu sữa Ø210, 6 W 2 700 K' });
      K.item('Đồ trên tủ cạnh giường', () => { const z = F + 560; L.books(4650, 3600, z, [[220, 160, 24, L.white], [205, 150, 18, L.blueD]]); K.lathe(5130, 3640, z, [[0, 0], [28, 0], [36, 10], [37, 78], [33, 78], [31, 10], [0, 8]], L.stoneware, 24); });
      K.item('Móc áo, túi vải', () => { const x = 5194, z = F + RH; L.rd(x - 95, x + 95, 3866, 3890, z - 420, z - 170, 12, L.stripe(C.blueD, 60)); for (const s of [-1, 1]) K.tube([[x + s * 48, 3878, z - 176], [x + s * 26, 3866, z - 70], [x, 3862, z + 6]], 4, L.wool(C.linen), { seg: 10 }); });
      K.item('Điều hoà treo tường AC3', () => { L.rd(4520, 5285, 3722, 3912, F + 2480, F + 2760, 30, L.white); K.box(4560, 5245, 3726, 3790, F + 2476, F + 2484, L.coal, nc); });

      // ---- tủ áo: khung gỗ, cánh trắng, 2 cánh đục lỗ thoáng
      K.contact(2, 2820, 4500, 120, 660, 0.4);
      K.item('Tủ áo kịch trần, 4 cánh', () => { const x0 = 2812, x1 = 4500, zs = F + 2270, w = (x1 - x0 - 44) / 4; K.box(x0 + 10, x1 - 10, 106, 640, F + 3, F + 84, L.white); K.box(x0, x1, 106, 670, F + 84, F + H - 2, L.white); for (const [a, b] of [[x0, x0 + 22], [x1 - 22, x1]]) K.box(a, b, 106, 698, F + 3, F + H - 2, L.ash); K.box(x0 + 22, x1 - 22, 640, 698, zs, zs + 22, L.ashH); K.box(x0 + 22, x1 - 22, 640, 698, F + 84, F + 104, L.ashH);
        for (let i = 0; i < 4; i++) { const a = x0 + 24 + i * w, b = a + w - 4, peg = i === 1 || i === 2; L.rd(a, b, 674, 696, zs + 25, F + H - 8, 3, L.white); if (peg) K.box(a, b, 674, 696, F + 107, zs - 3, L.pegM); else L.rd(a, b, 674, 696, F + 107, zs - 3, 3, L.white);
          const kx = i % 2 ? a + 42 : b - 42, m = peg ? L.white : L.ashEnd; for (const z of [F + 1060, zs + 70]) { L.leg([kx, 694, z], [kx, 712, z], 8, 10, m); L.leg([kx, 711, z], [kx, 724, z], 19, 17, m, 20); } } });

      // ---- băng ghế, thanh móc
      L.bench(2, 'y', 104, 1, 4534, 5282, 370, { h: 460, gap0: 18 });
      L.group('Thanh móc, mũ cói, gối', () => {
      const P = L.pegRail(2, 'y', 104, 1, 4530, 5284, 1680, { step: 160 });
      K.item('Mũ cói, khăn', () => { const o = L.W('y', 104, 1), z = F + 1680, a = P[1]; L.leg(o.pt(a, 40, z - 110), o.pt(a, 50, z - 110), 165, 165, L.straw, 36); L.leg(o.pt(a, 50, z - 110), o.pt(a, 130, z - 110), 88, 74, L.straw, 28); L.leg(o.pt(a, 52, z - 110), o.pt(a, 72, z - 110), 91, 88, L.blueD, 28); const h = P[3]; o.round(h - 70, h + 70, 26, 52, z - 640, z - 12, 11, L.check(C.blue, 70)); });
      K.item('Gối trên băng ghế', () => L.pillow(4720, 250, F + 640, 400, 380, 130, -1.25, L.dbl(L.wool(C.butter)), 0.1));
      });
      L.basket(5080, 300, 2, { r: 130, h: 220, fill: L.wool(C.blueL, 22) });

      // ---- bàn trang điểm treo, 2 chân trước
      K.item('Chân bàn trang điểm', () => { for (const y of [1250, 1930]) L.turned([5122, y, F + 3], [5136, y, F + 634], 19); });
      L.cabinet(2, 'x', 5396, -1, 1200, 1980, 296, 632, 752, ['drawer1', 'drawer1'], { feet: false, gap0: 0, name: 'Bàn trang điểm 780 × 296 × 752' });
      L.mirror(2, 'x', 5396, -1, 1590, 1360, 290, { strap: 130 }); 
      K.glow('x', 5396, -1, 1150, 2030, 850, 1900, { type: 'pool', k: 0.28, st: 2 });
      L.stool(5105, 1590, 2, { r: 170, h: 450, hex: C.blue, name: 'Đôn bọc len Ø340 × 450' });
      K.item('Khay, lọ', () => { const z = F + 752; L.vase(5270, 1890, z, 'bottle', 0.95, L.glazeB); L.rd(5190, 5330, 1270, 1480, z, z + 12, 5, L.ashH); K.cyl(5250, 1330, z + 12, z + 78, 24, L.white); K.cyl(5268, 1410, z + 12, z + 58, 30, L.butter); L.leg([5396, 1590, F + 1778], [5352, 1590, F + 1782], 12, 14, L.ash); });
      L.sprig(5270, 1890, F + 752 + 184, 360, { n: 3 });
      // đầu lanh tô LT-600E nhô 100: bọc hộp gỗ, rọi tranh
      K.item('Hộp gỗ rọi tranh 480 × 116', () => { K.box(5284, 5396, 2505, 2985, F + 2160, F + 2336, L.ashH); K.box(5300, 5330, 2525, 2965, F + 2157, F + 2161, M.led, nc); }); K.rec('pn1', 'strip', { x: 5315, y: 2745, txt: 'hộp rọi tranh, 0,45 m' });
      L.print(2, 'x', 5396, -1, 2500, 2990, 1180, 1860, 'leaf'); K.glow('x', 5376, -1, 2470, 3020, 1180, 2158, { type: 'cone', k: 0.22, st: 2 });

      // ---- thảm, đèn chung
      L.rug(2, 2900, 5000, 1200, 2600, 'stripe');
      L.paperLamp(3900, 1400, F + 2290, { st: 2, r: 240, top: CB }); K.rec('pn1', 'pendant', { x: 3900, y: 1400, txt: 'đèn giấy tròn Ø480, đáy +2 080, 12 W 2 700 K' });
      const DL = [[3250, 1150, CB], [4850, 1150, CB], [4960, 2650, CB], [5900, 660, CL]]; L.downs(DL); for (const [x, y] of DL) K.rec('pn1', 'dl', { x, y });
      K.glow('z', CB, -1, 3150, 4650, 900, 1900, { type: 'pool', k: 0.22 }); K.glow('y', 3914, -1, 4500, 5296, 700, 1900, { type: 'pool', k: 0.32, st: 2 });
      for (const a of [2990, 4362]) K.glow('y', 3914, -1, a - 330, a + 330, 700, 1230, { type: 'cone', k: 0.2, st: 2 });
      K.light(4900, 3560, F + 1250, { i: 0.75, d: 3.2 }); K.light(3900, 1400, F + 2020, { i: 1.15, d: 5 }); K.light(3650, 3500, F + 1500, { i: 0.6, d: 3 }); K.light(5700, 700, F + 2400, { i: 0.6, d: 3 });

      K.view(2, 'Từ cửa vào', 4800, 880, [3560, 3300, 1050]);
      K.view(2, 'Từ góc rèm', 2950, 1000, [5000, 3000, 1100]);
      K.view(2, 'Tủ áo, băng ghế', 4750, 2900, [3900, 300, 1150]);
      K.spec({
        title: 'Hồ sơ · Phòng ngủ 1',
        style: 'Tường xanh bụi tới đầu cửa, giường nan tiện gỗ tần bì, chăn ô vuông trắng, đèn giấy tròn: phòng ngủ sáng, nhẹ, dễ dọn.',
        palette: [['Trắng mềm', C.wall, 'Ba mặt tường, phần trên tường đầu giường'], ['Xanh bụi nhạt', C.blueL, 'Tường đầu giường tới +2 170'], ['Trắng sơn bệt', C.white, 'Cánh tủ, ngăn kéo, len chân'], ['Tần bì sáng', C.ash, 'Giường, tủ, bàn, thanh móc, nẹp cửa'], ['Bạch dương nhạt', C.floor, 'Sàn'], ['Vải trắng ngà', C.linen, 'Ga, chăn kẻ ô'], ['Vàng bơ', C.butter, 'Hai gối nhỏ; khăn phủ cuối giường nhạt hơn #f4dea6']],
        rows: [
          ['Sàn', 'Ván bạch dương kỹ thuật quét dầu trắng 140 × 1 400, chạy dọc nhà; nẹp gỗ ở ngưỡng cửa x 6 250; khe giãn nở 8–10 dưới len chân.'],
          ['Tường', 'Trắng mềm #f5f6f3 mờ, lau được. Tường đầu giường xanh bụi #b4c6cf tới +2 170, ngang đầu cửa, phần trên trắng nên máy lạnh chìm vào nền. Phối theo mẫu, thử 1 m² tại chỗ.'],
          ['Trần', 'Đáy trần +2 870. Mảng ván soi trắng 2 280 × 2 680 dày 14, nẹp gỗ mảnh quanh. Diềm rèm trắng cao 122, mép gỗ.'],
          ['Len chân · cửa', 'Len trắng 90 × 14. Nẹp cửa tần bì phẳng rộng 54, tay gạt gỗ đế than chì.'],
          ['Rèm · nắng tây bắc', 'Voan trắng kéo cả ngày; lớp cản sáng vải mộc ≥ 95 %, lưng sáng màu, kéo từ khoảng 14 giờ và khi ngủ. Nên dán phim cách nhiệt trung tính, hỏi nhà cung cấp kính trước để tránh nứt nhiệt.'],
          ['Giường', '1 660 × 2 020 phủ bì, nệm 1 600 × 2 000, mặt nệm ≈ +500, đầu giường nan tiện cao 1 080, gầm hở 200 dễ hút bụi. Từ mặt tủ áo tới chân giường ≈ 1 190. Lối cạnh giường ≈ 610 tại bàn trang điểm.'],
          ['Thanh móc, vải treo', 'Thanh gỗ 2 290 × 70 ở +1 900, 13 núm. Vải dệt hình tam giác 900 × 560, nhẹ dưới 1 kg, không treo vật nặng trên đầu giường.'],
          ['Tủ áo', '1 690 × 600, kịch trần. 4 cánh dưới: 2 cánh sơn trắng, 2 cánh bạch dương đục lỗ cho thoáng, đỡ mốc; ngăn trên +2 290. Núm gỗ tròn.'],
          ['Tủ cạnh giường · băng ghế', 'Tủ 660 × 390 × 560, 2 ngăn kéo, chân tiện. Băng ghế 748 × 370 × 460, phía trên thanh 5 núm để áo mặc dở, dưới là giỏ đan.'],
          ['Bàn trang điểm', '780 × 296, mặt +752, 2 ngăn kéo, bắt tường và 2 chân tiện trước. Gương tròn Ø580 treo dây, tâm +1 360. Đôn len Ø340 đẩy gọn vào bàn.'],
          ['Đèn', 'Đèn giấy Ø480 ở khoảng trống trước tủ, đáy ≈ +2 080, 12 W 2 700 K. Đèn tay gỗ cầu sữa 6 W. 2 đèn đọc 3 W hai bên giường. 4 downlight 7 W 3 000 K, không cái nào trên giường. Hộp gỗ rọi tranh. CRI ≥ 90, IP20.'],
          ['Điều hoà', 'Tường B, x 4 520 → 5 285, đáy +2 480, cạnh giường; khoá cánh gió không quét về phía gối. Ống nước ngưng dốc ≥ 1 %.'],
          ['Bảo trì · chi phí', 'Giặt voan 3 tháng/lần, hút bụi gầm giường mỗi tuần, phủ dầu sáp gỗ 1 năm/lần. Mức chi phí ước tính: trung bình.'],
        ],
        note: 'Đầu lanh tô LT-600E nhô 100 vào phòng tại y 2 695 → 2 795 được bọc thành hộp gỗ rọi tranh, không đục cắt kết cấu. Điểm cấp điện điều hoà ở tường B, x ≈ 5 210.',
      });
    },
  },
};
})()
