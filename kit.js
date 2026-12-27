// 建模工具。單位：英吋。+x 車頭、+y 上、+z 乘客側（右）。地面 y=0。
const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const std = (c, m, r, o) => new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r, side: T.DoubleSide, ...o });
const M = {
  paint: new T.MeshPhysicalMaterial({ color: 0x0b0c0e, metalness: .25, roughness: .32, clearcoat: 1, clearcoatRoughness: .06, side: T.DoubleSide }),
  under: std(0x33363a, .2, .8), primer: std(0x6a5650, .1, .85), chrome: std(0xe6e9ec, 1, .1), steel: std(0xb4b9be, .9, .32), dark: std(0x4a4f55, .75, .45),
  iron: std(0x5d6268, .55, .62), block: std(0x3f464d, .4, .55), alu: std(0xc6cace, .8, .42), brass: std(0xc39a4a, .9, .32), copper: std(0xb8683c, .9, .35),
  rubber: std(0x1b1c1d, 0, .88), plastic: std(0x25272a, .05, .55), vinyl: std(0x1b1c1e, 0, .78), carpet: std(0x161719, 0, 1), red: std(0xc42a1c, .1, .4), orange: std(0xe08a1e, .1, .5),
  blue: std(0x2d64a8, .15, .5), green: std(0x3f8f5a, .15, .5), white: std(0xeeece4, 0, .6), friction: std(0x7c6248, .05, .95), black: std(0x151617, .3, .5), gold: std(0xc7a24a, .8, .35),
  glass: new T.MeshPhysicalMaterial({ color: 0xbfd6d4, metalness: 0, roughness: .04, transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false }),
  lens: new T.MeshPhysicalMaterial({ color: 0xf4f7f8, roughness: .08, metalness: .1, transparent: true, opacity: .6, side: T.DoubleSide }),
  tail: std(0xa5150f, .1, .2, { emissive: 0x3a0402 })
};

// ---- 基本形狀 ----
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); return o; };
const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
const grp = (...c) => { const g = new T.Group(); c.flat().forEach(o => o && g.add(o)); return g; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function box(w, h, d, m, x, y, z, r = .25) {
  r = Math.min(r, w / 2.2, h / 2.2, d / 2.2);
  const s = new T.Shape(), a = w / 2 - r, b = h / 2 - r;
  s.absarc(a, b, r, 0, PI / 2); s.absarc(-a, b, r, PI / 2, PI); s.absarc(-a, -b, r, PI, PI * 1.5); s.absarc(a, -b, r, PI * 1.5, PI * 2);
  const k = r * .6, g = new T.ExtrudeGeometry(s, { depth: d - 2 * k, bevelEnabled: true, bevelSize: k, bevelThickness: k, bevelOffset: -k, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -d / 2 + k); return mesh(g, m, x, y, z);
}
const cyl = (r, l, m, x, y, z, r2 = r, n = 28) => mesh(new T.CylinderGeometry(r2, r, l, n), m, x, y, z);
const cylX = (r, l, m, x, y, z, r2, n) => rot(cyl(r, l, m, x, y, z, r2, n), 0, 0, -PI / 2);   // r2 在 +x 端
const cylZ = (r, l, m, x, y, z, r2, n) => rot(cyl(r, l, m, x, y, z, r2, n), PI / 2, 0, 0);    // r2 在 +z 端
const ball = (r, m, x, y, z) => mesh(new T.SphereGeometry(r, 20, 14), m, x, y, z);
const tor = (R, r, m, x, y, z, arc = PI * 2) => mesh(new T.TorusGeometry(R, r, 12, 48, arc), m, x, y, z);
const lathe = (pts, m, n = 48) => mesh(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), n), m);
const latheX = (pts, m, n) => rot(lathe(pts, m, n), 0, 0, -PI / 2);
const latheZ = (pts, m, n) => rot(lathe(pts, m, n), PI / 2, 0, 0);
const curve = (pts, ten = .35) => new T.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(...p)), false, 'catmullrom', ten);
const tube = (pts, r, m, n) => mesh(new T.TubeGeometry(curve(pts), n || pts.length * 9, r, 12), m);
function rod(a, b, r, m, r2 = r) {
  a = V(...a); b = V(...b); const d = b.clone().sub(a), o = cyl(r, d.length(), m, 0, 0, 0, r2, 18);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).add(b).multiplyScalar(.5); return o;
}
const poly = pts => new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])));
const hole = (s, x, y, r) => { const h = new T.Path(); h.absarc(x, y, r, 0, PI * 2, true); s.holes.push(h); return s; };
const circ = (r, ...hs) => { const s = new T.Shape(); s.absarc(0, 0, r, 0, PI * 2); hs.forEach(h => hole(s, ...h)); return s; };
const extr = (s, d, m, bevel = .06) => mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 28 }), m);
const extrX = (s, d, m, bv) => rot(extr(s, d, m, bv), 0, PI / 2, 0);   // 形狀座標 (−z, y)，往 +x 長出
function gearShape(n, r, bore, t = .13) {
  const s = new T.Shape(), a = PI * 2 / n;
  for (let i = 0; i < n; i++) [[.02, r - t], [.24, r + t * .85], [.5, r + t * .85], [.72, r - t]].forEach(([f, q], j) => { const p = (i + f) * a; s[i + j ? 'lineTo' : 'moveTo'](Math.cos(p) * q, Math.sin(p) * q); });
  s.closePath(); if (bore) hole(s, 0, 0, bore); return s;
}
const gearX = (n, r, w, bore, m, t) => { const g = extrX(gearShape(n, r, bore, t), w, m, .02); g.position.x = -w / 2; return grp(g); };
function bevelGear(n, r, w, m, cone = .5) {   // 軸在 x，齒面朝 +x
  const g = grp(latheX([[r * .25, -w / 2], [r, -w / 2], [r, -w * .1], [r * cone, w / 2], [r * .25, w / 2]], m, 40));
  for (let i = 0; i < n; i++) { const a = i / n * PI * 2, t = box(w * .95, r * .1, r * PI / n * .85, m, 0, 0, 0, .02), h = grp(t); t.position.set(w * .22, r * (1 + cone) / 2 + r * .03, 0); t.rotation.z = -Math.atan2(r * (1 - cone), w * .6) + PI / 2 - PI / 2; h.rotation.x = a; g.add(h); }
  return g;
}
const spring = (R, r, turns, h, m) => { const p = [], n = turns * 18; for (let i = 0; i <= n; i++) { const a = i / 18 * PI * 2; p.push(V(Math.cos(a) * R, i / n * h, Math.sin(a) * R)); } const o = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), n * 2, r, 8), m); return o; };
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * PI * 2, i));
const bolt = (r, m, x, y, z, ax = 'x') => (ax === 'x' ? cylX : ax === 'z' ? cylZ : cyl)(r, r * 1.1, m, x, y, z, r, 6);

// 沿路徑掃出扁平截面（保險桿、皮帶、鈑件邊條）：h 垂直高、t 厚度
function sweep(pts, h, t, m, round = .6, n = 80) {
  const c = curve(pts, .5), P = c.getSpacedPoints(n), pos = [], idx = [], K = 14, sec = [];
  for (let k = 0; k < K; k++) { const a = k / K * PI * 2, f = v => Math.sign(v) * Math.pow(Math.abs(v), round); sec.push([f(Math.cos(a)) * t / 2, f(Math.sin(a)) * h / 2]); }
  P.forEach((p, i) => { const d = P[Math.min(n, i + 1)].clone().sub(P[Math.max(0, i - 1)]).setY(0).normalize(), nr = V(-d.z, 0, d.x); sec.forEach(s => pos.push(p.x + nr.x * s[0], p.y + s[1], p.z + nr.z * s[0])); });
  for (let i = 0; i < n; i++) for (let k = 0; k < K; k++) { const a = i * K + k, b = i * K + (k + 1) % K; idx.push(a, b, a + K, b, b + K, a + K); }
  const cap = (o, f) => { for (let k = 1; k < K - 1; k++) f ? idx.push(o, o + k + 1, o + k) : idx.push(o, o + k, o + k + 1); }; cap(0, 1); cap(n * K, 0);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return mesh(g, m);
}

// 曲面鈑件：把 2D 輪廓細分後投影到 fn(a,b)→[x,y,z]，法線用數值微分取得
function panel(fn, outline, holes, m, out, max = 3) {
  const v2 = p => p.map(q => new T.Vector2(q[0], q[1])), C = v2(outline), H = (holes || []).map(v2);
  if (T.ShapeUtils.isClockWise(C)) C.reverse(); H.forEach(h => { if (!T.ShapeUtils.isClockWise(h)) h.reverse(); });
  const pts = [...C, ...H.flat()]; let tris = T.ShapeUtils.triangulateShape(C, H);
  const mids = new Map(), mid = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (!mids.has(k)) { mids.set(k, pts.length); pts.push(pts[a].clone().add(pts[b]).multiplyScalar(.5)); } return mids.get(k); };
  for (let it = 0; it < 9; it++) {
    const nx = []; let any = false; const L = (a, b) => pts[a].distanceTo(pts[b]) > max;
    for (const [a, b, c] of tris) {
      const x = L(a, b), y = L(b, c), z = L(c, a), n = x + y + z; if (!n) { nx.push([a, b, c]); continue; } any = true;
      if (n === 3) { const p = mid(a, b), q = mid(b, c), r = mid(c, a); nx.push([a, p, r], [p, b, q], [r, q, c], [p, q, r]); }
      else { let [i, j, k] = [a, b, c], f = [x, y, z]; while (!(f[0] && (n === 1 || f[1]))) { [i, j, k] = [j, k, i]; f = [f[1], f[2], f[0]]; } const p = mid(i, j); if (n === 1) nx.push([i, p, k], [p, j, k]); else { const q = mid(j, k); nx.push([p, j, q], [i, p, q], [i, q, k]); } }
    }
    tris = nx; if (!any) break;
  }
  const pos = [], nor = [], e = .05, O = typeof out === 'function' ? out : () => out, N = [];
  pts.forEach(p => { const P = V(...fn(p.x, p.y)), A = V(...fn(p.x + e, p.y)).sub(V(...fn(p.x - e, p.y))), B = V(...fn(p.x, p.y + e)).sub(V(...fn(p.x, p.y - e))); const n = A.cross(B).normalize(); if (n.dot(V(...O(P))) < 0) n.negate(); N.push([P, n]); pos.push(P.x, P.y, P.z); nor.push(n.x, n.y, n.z); });
  const idx = []; tris.forEach(([a, b, c]) => { const f = N[b][0].clone().sub(N[a][0]).cross(N[c][0].clone().sub(N[a][0])); f.dot(N[a][1]) >= 0 ? idx.push(a, b, c) : idx.push(a, c, b); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return mesh(g, m);
}
const table = (...kv) => x => { if (x <= kv[0][0]) return kv[0][1]; for (let i = 1; i < kv.length; i++) if (x <= kv[i][0]) { const [a, b, c, d] = [kv[Math.max(0, i - 2)], kv[i - 1], kv[i], kv[Math.min(kv.length - 1, i + 1)]], h = c[0] - b[0], t = (x - b[0]) / h, m1 = (c[1] - a[1]) / (c[0] - a[0]) * h, m2 = (d[1] - b[1]) / (d[0] - b[0]) * h; return (2 * t ** 3 - 3 * t * t + 1) * b[1] + (t ** 3 - 2 * t * t + t) * m1 + (3 * t * t - 2 * t ** 3) * c[1] + (t ** 3 - t * t) * m2; } return kv.at(-1)[1]; };

// ---- 零件登錄 ----
const PARTS = {}, car = new T.Group(), A = {};   // A：需要動畫的節點
function part(id, ex, objs, parent = car) {
  const g = grp(...[objs].flat()); g.userData = { id, ex: V(...ex), base: V(0, 0, 0) }; (PARTS[id] ??= []).push(g); parent.add(g); return g;
}
const mirror = f => [f(1), f(-1)];   // s=+1 乘客側、−1 駕駛側
// 把同一節點下同材質的靜態網格合併，降低 draw call
function bake(g, own) {
  if (g.userData.id) own = new Map();
  const by = new Map();
  [...g.children].forEach(c => { if (!c.isMesh) return bake(c, own); if (c.userData.dyn || c.isInstancedMesh) { if (own) c.material = ownMat(own, c.material); return; } (by.get(c.material) || by.set(c.material, []).get(c.material)).push(c); });
  by.forEach((ms, mat) => {
    const pos = [], nor = [], n = new T.Matrix3(), v = V(0, 0, 0);
    ms.forEach(o => { o.updateMatrix(); const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, p = q.attributes.position, N = q.attributes.normal, flip = o.matrix.determinant() < 0; n.getNormalMatrix(o.matrix);
      for (let i = 0; i < p.count; i++) { const j = flip ? i - i % 3 + [0, 2, 1][i % 3] : i; v.fromBufferAttribute(p, j).applyMatrix4(o.matrix); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, j).applyMatrix3(n).normalize(); nor.push(v.x, v.y, v.z); } g.remove(o); });
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    g.add(mesh(G, own ? ownMat(own, mat) : mat));
  });
}
function ownMat(own, m) { if (!own.has(m)) { const c = m.clone(); c.userData = { op: m.opacity, tr: m.transparent, em: m.emissive.getHex(), dw: m.depthWrite, col: m.color.getHex(), dark: m === M.paint || m === M.vinyl }; own.set(m, c); } return own.get(m); }
