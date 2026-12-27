// 傳動、底盤、煞車、冷卻、供油、排氣、電系
// 齒數：輸入 23，副軸 25-21-18-15，三／二／一檔 25/28/32（David Kee）
const TR = { cr: 25 / 23, D: 3.36, y: ENG.y0, g: { 1: 2.32, 2: 1.69, 3: 1.29, 4: 1, R: 2.32 }, fd: 3.5 };
function buildChassis() {
  const Y = TR.y, D = TR.D;
  // 飛輪與離合器（x 由引擎往後遞減）
  const fw = at(grp(), 32.2, Y, 0); car.add(fw); A.flywheel = fw;
  part('flywheel', [-3, 0, 0], [cylX(6.6, .9, M.iron, 0, 0, 0), gearX(160, 7, .3, 6.5, M.steel, .08), ...ring(6, a => bolt(.3, M.steel, -.5, 1.3 * Math.cos(a), 1.3 * Math.sin(a)))], fw);
  part('pressureplate', [-13, 0, 0], [at(latheX([[2.6, -2.2], [4.4, -2], [5.8, -.9], [6.4, -.9], [6.4, -.7], [5.6, -.7]], M.dark), -.4, 0, 0), at(extrX(circ(5.2, [0, 0, 3.2]), .5, M.iron), -1.4, 0, 0), ...ring(9, a => rot(grp(cylX(.45, 1.1, M.steel, -1.9, 4.4, 0)), a))], fw);
  A.fingers = ring(3, a => { const h = rot(grp(), a), p = at(grp(), -2.4, 3, 0); h.add(p); fw.add(h); part('fingers', [-13, 0, 0], box(.3, 2, .8, M.steel, -.1, -.9, 0, .1), p); return p; });
  const cd = at(grp(), 31.3, Y, 0); car.add(cd); A.disc = cd;
  part('clutchdisc', [-8, 0, 0], [at(extrX(circ(5.2, [0, 0, 3.25]), .32, M.friction), -.16, 0, 0), cylX(3.4, .1, M.steel, 0, 0, 0), cylX(.95, 1, M.steel, 0, 0, 0), ...ring(8, a => rot(grp(rot(cylZ(.34, 1.1, M.orange, 0, 2.1, 0), PI / 2, 0, PI / 2)), a)), ...ring(12, a => rot(grp(cylX(.1, .36, M.brass, 0, 4.2, 0)), a))], cd);
  const rb = at(grp(), 27.6, Y, 0); car.add(rb); A.release = rb;
  part('releasebearing', [-17, 0, 0], [at(extrX(circ(1.5, [0, 0, .9]), .8, M.steel), 0, 0, 0), at(extrX(circ(1.2, [0, 0, .9]), 1.2, M.iron), -1.2, 0, 0)], rb);
  const ff = at(grp(), 27, Y, -5.6); car.add(ff); A.fork = ff; part('clutchfork', [-17, 0, -6], [rod([0, 0, 4], [-.6, 0, -5], .45, M.steel, .3), box(.8, 2.6, .5, M.steel, 0, 0, 4.4, .15)], ff);
  part('bellhousing', [-10, 14, 0], [at(latheX([[4, 0], [4.6, .4], [6.6, 3.4], [7.7, 6.4], [8.1, 6.6], [8.1, 7], [7.5, 7], [6.3, 3.6], [4.2, .8], [4, 0]], M.iron), 26, Y, 0), ...[.35, 1.1, 2.04, 2.79, 3.95, 5.47].map(a => bolt(.32, M.steel, 33, Y + 7.8 * Math.sin(a), 7.8 * Math.cos(a)))]);
  const zb = at(grp(), 30, 13, -13); car.add(zb); A.zbar = zb; part('zbar', [0, 0, -10], [cylZ(.55, 6, M.dark, 0, 0, 2), rod([0, 0, -1], [2, 2.6, -1], .3, M.dark), rod([0, 0, 5], [-1.6, -2.4, 5], .3, M.dark)], zb);

  // Toploader 四速
  const tr = at(grp(), 0, Y, 0); car.add(tr); const tp = (id, ex, o, par = tr) => part(id, ex, o, par), cy = -D;
  const r = k => [D * k / (1 + k), D / (1 + k)], k = { 1: 2.32 / TR.cr, 2: 1.69 / TR.cr, 3: 1.29 / TR.cr }, tn = q => Math.round(q * 14.3);
  const X = { in: 24.6, s34: 23, 3: 21.7, 2: 20.1, s12: 18.6, 1: 17, R: 15.4 };
  const inp = at(grp(), 0, 0, 0); tr.add(inp); A.input = inp;
  const ri = D / (1 + TR.cr), rc = D - ri;
  tp('inputshaft', [6, 9, 0], [cylX(.5, 7.6, M.steel, 28.6, 0, 0), gearX(10, .55, 1.6, .2, M.steel, .06).translateX(31.2), gearX(tn(ri), ri, .85, .4, M.steel).translateX(X.in), gearX(24, 1.05, .3, .4, M.brass, .08).translateX(X.in - .7)], inp);
  const cl = at(grp(), 0, cy, 0); tr.add(cl); A.cluster = cl;
  tp('cluster', [0, -9, 0], [cylX(.72, 11, M.iron, 20, 0, 0), gearX(tn(rc), rc, .85, .5, M.iron).translateX(X.in), ...[3, 2, 1].map(g => gearX(tn(r(k[g])[1]), r(k[g])[1], .85, .5, M.iron).translateX(X[g]))], cl);
  A.gear = {};
  [3, 2, 1].forEach(g => { const h = grp(); tr.add(h); A.gear[g] = h; tp('gear' + g, [0, 8 + g * 1.5, 0], [gearX(tn(r(k[g])[0]), r(k[g])[0], .85, .75, M.steel).translateX(X[g]), gearX(24, 1.05, .3, .75, M.brass, .08).translateX(X[g] + (g === 1 ? .7 : g === 2 ? -.7 : .7))], h); });
  const ms = grp(); tr.add(ms); A.main = ms;
  tp('mainshaft', [-6, 5, 0], [cylX(.62, 21.5, M.steel, 13.4, 0, 0), cylX(.95, .7, M.steel, X.s34, 0, 0), cylX(.95, .7, M.steel, X.s12, 0, 0), gearX(14, .72, 3, .2, M.steel, .06).translateX(3.6)], ms);
  A.slide = {}; ['s34', 's12'].forEach(q => { const h = grp(); ms.add(h); A.slide[q] = h; tp('synchro', [0, 14, 0], [at(extrX(circ(1.55, [0, 0, 1]), .3, M.gold), X[q] - .45, 0, 0), at(extrX(circ(1.55, [0, 0, 1]), .3, M.gold), X[q] + .15, 0, 0), at(extrX(circ(1.35, [0, 0, 1]), .8, M.gold), X[q] - .4, 0, 0), ...(q === 's12' ? [gearX(35, 2.5, .35, 1.5, M.steel).translateX(X[q] + .38)] : [])], h); });
  // 倒檔：惰輪常咬副軸一檔齒，滑動齒輪往前咬一、二檔滑套外齒；圓心由兩組齒輪半徑解出
  const id = at(grp(), 0, -3.017, 2.142); tr.add(id); A.idler = id; tp('idlerR', [0, -4, 9], [gearX(15, 1.098, .85, .3, M.brass).translateX(X[1]), cylX(.6, 3.6, M.brass, 18, 0, 0), cylX(.3, 5, M.steel, 17.4, 0, 0)], id);
  const rg = grp(); id.add(rg); A.revgear = rg; tp('gearR', [0, -4, 13], gearX(17, 1.2, .45, .62, M.steel).translateX(17.75), rg);
  A.forks = ['s34', 's12'].map((q, i) => { const h = grp(); tr.add(h); tp('shiftfork', [0, 12, -8], [cylX(.25, 9, M.steel, 20, 2.6, -1.6 - i), rot(at(extrX(circ(1.95, [0, 0, 1.6]), .22, M.brass), X[q] - .1, 0, 0), 0, PI / 2), rod([X[q], 1.8, 0], [X[q], 2.6, -1.6 - i], .22, M.brass)], h); return h; });
  tp('transcase', [0, 18, 0], [box(12.4, 8.6, 7.4, M.iron, 19.8, -1.6, 0, .9), box(11, .3, 6, M.steel, 19.8, 2.9, 0, .1), ...[15, 18, 21.6, 24.6].flatMap(x => [bolt(.24, M.steel, x, 3.1, 2.5, 'y'), bolt(.24, M.steel, x, 3.1, -2.5, 'y')])]);
  tp('tailhousing', [-10, 8, 0], [at(latheX([[1.3, 0], [1.5, 1], [1.7, 6], [2.9, 11.6], [3.4, 12], [3.4, 12.4]], M.iron), 1.4, 0, 0)]);
  const lev = at(grp(), 4.6, 17.4, -1.4); car.add(lev); A.lever = lev;
  part('shifter', [0, 16, 0], [tube([[0, 0, 0], [.6, 5, -.4], [-1.6, 11, -.8], [-2.2, 14.4, -.8]], .32, M.chrome), ball(1, M.white, -2.2, 15.3, -.8)], lev);
  part('shiftboot', [0, 10, 0], at(lathe([[3.4, 0], [2.6, .6], [2.8, 1.1], [1.8, 1.8], [2, 2.3], [.6, 3]], M.rubber), 5, 17.4, -1.5));
  A.srods = [0, 1, 2].map(i => { const h = grp(); car.add(h); part('shiftrods', [0, -2, -12], [rod([5, Y + .6 - i * .5, -4.2 - i * .6], [i === 1 ? 23 : i === 0 ? 18.6 : 14, Y - i * .5, -4.2 - i * .6], .2, M.steel), box(.5, 2.4, .3, M.steel, i === 1 ? 23 : i === 0 ? 18.6 : 14, Y - .9 - i * .4, -4.2 - i * .6, .1)], h); return h; });
  part('transmount', [0, -12, 0], [box(4, 1.6, 4, M.rubber, 10, 10.6, 0, .3)]);
  part('speedocable', [0, 6, -10], tube([[3, Y - .6, 1.8], [5, Y - 2, 5.5], [16, 14, 8], [25, 20, 9.4], [29.8, 27, 3], [29.6, 31, -7], [15.6, 32.8, -14.5]], .2, M.black));

  // 傳動軸：輸出端 (0,15) → 小齒輪軸 (−41.5,10.6)
  const a = V(-1, Y, 0), b = V(-41.4, 11.15, 0), dsG = grp(); dsG.position.copy(a); dsG.rotation.z = Math.atan2(a.y - b.y, a.x - b.x); car.add(dsG); const dl = a.distanceTo(b), dsr = grp(); dsG.add(dsr); A.driveshaft = dsr;
  part('driveshaft', [0, -9, 0], [cylX(1.375, dl - 7, M.steel, -dl / 2, 0, 0), cylX(1.375, 1.2, M.dark, -2.9, 0, 0, 1), cylX(1, 1.2, M.dark, -dl + 2.9, 0, 0, 1.375)], dsr);
  const uj = x => [cyl(.42, 3, M.steel, x, 0, 0), cylZ(.42, 3, M.steel, x, 0, 0), ...[1, -1].flatMap(s => [box(1.7, .5, 1.1, M.dark, x - .7, 1.35 * s, 0, .15), box(1.7, 1.1, .5, M.dark, x + .7, 0, 1.35 * s, .15), cyl(.55, .4, M.chrome, x, 1.45 * s, 0), cylZ(.55, .4, M.chrome, x, 0, 1.45 * s)])];
  part('ujointF', [6, -9, 0], uj(-1.2), dsr); part('ujointR', [-6, -9, 0], uj(-dl + 1.2), dsr);

  // 後軸
  const ax = at(grp(), -54, 12.6, 0); car.add(ax); A.rear = ax; const xp = (id, ex, o, par = ax) => part(id, ex, o, par);
  xp('axlehousing', [0, 14, 0], [at(latheZ([[1.5, -25], [1.5, -8], [2.4, -6.4], [5.2, -3.6], [5.6, 0], [5.2, 3.6], [2.4, 6.4], [1.5, 8], [1.5, 25]], M.black), 0, 0, 0), ...mirror(s => cylZ(2.7, .4, M.black, 0, 0, 25 * s))]);
  xp('thirdmember', [12, 0, 0], [at(latheX([[4.9, 4.2], [5.4, 4.2], [5.4, 4.7], [4, 5.4], [2.4, 7.4], [1.9, 9.6], [1.6, 9.8]], M.iron), 0, -.2, 0), ...ring(10, q => bolt(.28, M.steel, 4.9, 5.1 * Math.cos(q), 5.1 * Math.sin(q)))]);
  const pn = at(grp(), 0, -1.5, 0); ax.add(pn); A.pinion = pn;
  xp('pinion', [9, -4, 0], [cylX(.8, 7.4, M.steel, 8, 0, 0), at(rot(bevelGear(10, 1.35, 1.6, M.steel, .72), 0, PI), 3.7, 0, 0), cylX(1.7, .5, M.dark, 11.6, 0, 0)], pn);
  const cage = grp(); ax.add(cage); A.carrier = cage;
  xp('ringgear', [0, 0, -9], [at(rot(grp(bevelGear(35, 4.4, 1.1, M.steel, .72)), 0, -PI / 2), 0, 0, -1.9)], cage);
  xp('diffcase', [0, 0, 5], [at(extrZ(circ(2.9, [0, 0, 1]), .35), 0, 0, -1.5), at(extrZ(circ(2.9, [0, 0, 1]), .35), 0, 0, 2.6), ...ring(4, q => rot(grp(box(1.1, .4, 4.2, M.dark, 0, 2.7, .7, .1)), 0, 0, q + .78))], cage);
  xp('spiderpin', [0, 0, 0], cyl(.36, 5.6, M.steel, 0, 0, .7), cage);
  A.spider = [1, -1].map(s => { const h = at(grp(), 0, 0, .7); cage.add(h); xp('spider', [0, 6 * s, 0], [at(rot(bevelGear(10, 1.15, .9, M.gold, .6), 0, 0, -PI / 2 * s), 0, 1.45 * s, 0)], h); return h; });
  const mw = {}; A.wheelR = mw;
  mirror(s => {
    const h = grp(); ax.add(h); mw[s] = h;
    xp('sidegear', [0, 0, 7 * s], [at(rot(bevelGear(14, 1.4, .9, M.copper, .6), 0, PI / 2 * s), 0, 0, .7 + 1.35 * s)], h);
    xp('axleshaft', [0, 0, 16 * s], [cylZ(.62, 23.4, M.steel, 0, 0, 14 * s), cylZ(2.9, .4, M.steel, 0, 0, 26.2 * s), ...ring(5, q => cylZ(.25, 1.6, M.steel, 2.25 * Math.cos(q), 2.25 * Math.sin(q), 26.9 * s))], h);
    xp('drum', [0, 0, 26 * s], [at(extrZ(circ(5.4, [0, 0, 5]), 2.6), 0, 0, 24.6 * s - 1.3), cylZ(5.4, .25, M.iron, 0, 0, 26.05 * s), ...[-.6, 0, .6].map(q => at(rot(tor(5.4, .1, M.iron, 0, 0, 0), 0), 0, 0, (24.6 + q) * s))], h);
    wheel(s, h, 28 * s);
    xp('backplate', [0, 0, 12 * s], [cylZ(5.2, .15, M.black, 0, 0, 23 * s)]);
    const sh = [1, -1].map(q => { const g = grp(); ax.add(g); const arc = new T.Shape(); arc.absarc(0, 0, 4.85, -1.15, 1.15); arc.absarc(0, 0, 4.55, 1.15, -1.15, true); const web = new T.Shape(); web.absarc(0, 0, 4.5, -1.2, 1.2); web.absarc(0, 0, 3.6, 1.2, -1.2, true); const l = at(extrZ(arc, 1.9, M.friction), 0, 0, 24.4 * s - .95), w = at(extrZ(web, .2), 0, 0, 24.4 * s - .1); if (q < 0) { l.rotation.z = PI; w.rotation.z = PI; } xp('shoes', [0, 0, 17 * s], [l, w], g); return { g, q }; });
    (A.shoes ??= []).push(...sh);
    xp('wheelcyl', [0, 3, 15 * s], [cylX(.62, 2.4, M.iron, 0, 3.9, 24.1 * s), cylX(.3, 3.4, M.steel, 0, 3.9, 24.1 * s)]);
    xp('drumsprings', [0, 0, 20 * s], [cylX(.16, 5, M.green, 0, 2.7, 24.7 * s), cylX(.16, 5.4, M.red, 0, -2.6, 24.7 * s), cylX(.32, 2.6, M.steel, 0, -3.6, 24.4 * s)]);
    // 板片彈簧與避震器
    const lf = grp(); car.add(lf); const pack = [];
    [[1, 0], [.73, -.32], [.5, -.64], [.27, -.96]].forEach(([f, dy]) => pack.push(sweep([[-31, 1], [-15.5, .5], [0, 0], [11, .5], [22, 1]].map(([dx, q]) => [-54 + dx * f, 10.2 + (q * f) ** 2 * 3 + dy, 21.5 * s]), .28, 2.5, M.dark, .3, 30)));
    part('leafspring', [0, -12, 6 * s], [...pack, cylZ(.75, 2.6, M.dark, -32, 13.5, 21.5 * s), cylZ(.75, 2.6, M.dark, -85, 13.5, 21.5 * s)], lf); A['leaf' + s] = lf;
    part('ubolt', [0, -16, 6 * s], [box(5, .4, 3.4, M.steel, -54, 8.4, 21.5 * s, .1), ...[-1.9, 1.9].flatMap(x => [-1.35, 1.35].map(z => cyl(.22, 6.6, M.steel, -54 + x, 11.4, 21.5 * s + z)))], lf);
    part('shackle', [-8, -6, 6 * s], [-1.5, 1.5].map(z => box(.9, 4.2, .25, M.steel, -85.5, 15.2, 21.5 * s + z, .1)));
    const [sa, sb] = shock([-51.4, 10.4, 17.6 * s], [-50, 25.6, 16.4 * s]); part('shockR', [-6, 0, 10 * s], sa, lf); part('shockR', [-6, 12, 10 * s], sb);
  });
  function extrZ(s, d, m = M.iron) { return extr(s, d, m, .03); }
  function shock(p, q) { const m = p.map((v, i) => lerp(v, q[i], .55)), t = p.map((v, i) => lerp(v, q[i], .38)); return [[rod(p, m, 1, M.blue), ball(.75, M.rubber, ...p)], [rod(t, q, .3, M.chrome), rod(p.map((v, i) => lerp(v, q[i], .58)), p.map((v, i) => lerp(v, q[i], .93)), 1.15, M.blue), ball(.65, M.rubber, ...q)]]; }
  function wheel(s, h, z, f) {
    part('tire', [0, 0, (f ? 26 : 38) * s], at(tireMesh(), 0, 0, z), h);
    const o = 1.2 * s, spk = ring(5, a => { const g = rot(grp(at(rot(extr(poly([[-1.5, 1.6], [1.5, 1.6], [1.05, 5.9], [-1.05, 5.9]]), .5, M.chrome, .2), 0), 0, 0, -.25)), 0, 0, a); g.position.z = z + o; return g; });
    part('rim', [0, 0, (f ? 19 : 31) * s], [at(latheZ([[7.3, -3.1], [7.35, -2.8], [6.9, -2.5], [6.5, -1], [6.3, 0], [6.5, 1.6], [6.9, 2.5], [7.35, 2.8], [7.3, 3.1]], M.steel), 0, 0, z), at(rot(tor(6.1, .35, M.chrome, 0, 0, 0), 0), 0, 0, z + o), cylZ(2.9, .5, M.chrome, 0, 0, z + o * .7), ...spk, cylZ(1.5, 1.5, M.chrome, 0, 0, z + o + .4 * s, s > 0 ? 1.1 : 1.5)], h);
    part('lugnut', [0, 0, (f ? 32 : 44) * s], ring(5, a => bolt(.38, M.steel, 2.25 * Math.cos(a), 2.25 * Math.sin(a), z + o + .6 * s, 'z')), h);
  }

  // 前懸吊、轉向節、碟煞
  A.front = {};
  mirror(s => {
    const f = A.front[s] = {};
    f.lca = at(grp(), 54, 9.4, 11.5 * s); car.add(f.lca);
    part('lca', [0, -10, 2 * s], [box(2.4, 1, 13, M.black, 0, -.4, 6.6 * s, .4), cylX(.8, 2.6, M.rubber, 0, 0, 0), cyl(1, 1.2, M.steel, 0, -.1, 13 * s)], f.lca);
    f.uca = at(grp(), 54, 18.8, 14.4 * s); car.add(f.uca);
    part('uca', [0, 10, 4 * s], [rod([-4.4, 0, 0], [0, -.2, 8.6 * s], .6, M.black), rod([4.4, 0, 0], [0, -.2, 8.6 * s], .6, M.black), cylX(.5, 10.6, M.steel, 0, 0, 0), box(4.6, .5, 4, M.black, 0, .3, 4.4 * s, .2), cyl(.95, 1.1, M.steel, 0, -.4, 8.8 * s)], f.uca);
    part('strutrod', [6, -8, 0], [rod([1, -.2, 9.5 * s], [22, -.3, 3.6 * s], .4, M.steel), cylX(1.1, 1.6, M.rubber, 21, -.3, 3.9 * s)], f.lca);
    const cs = spring(2.6, .3, 7, 13, M.blue); cs.userData.dyn = true; f.spring = cs; const cg = at(grp(), 54, 20, 18.4 * s); car.add(cg); f.cg = cg; part('coilspring', [0, 18, 6 * s], cs, cg);
    const [sa, sb] = shock([54, 19.4, 18.4 * s], [54, 33.4, 18.3 * s]); f.sh = grp(); car.add(f.sh); part('shockF', [0, 24, 6 * s], sa, f.sh); part('shockF', [0, 36, 6 * s], sb);
    f.hub = at(grp(), 54, 12.6, 24.4 * s); car.add(f.hub);
    const h = o => { o.position.z -= 24.4 * s; o.position.y -= 12.6; o.position.x -= 54; return o; };
    part('spindle', [0, 0, 7 * s], [rod([54, 8.8, 24.4 * s], [54, 18.6, 23.6 * s], .85, M.dark).translateX(0), cylZ(.75, 5.4, M.steel, 54, 12.6, 27 * s), rod([54, 10.6, 24.4 * s], [45.5, 9.9, 23.2 * s], .55, M.dark), ball(1, M.dark, 54, 12.6, 24.4 * s)].map(h), f.hub);
    f.roll = grp(); f.hub.add(f.roll);
    part('disc', [0, 0, 14 * s], [at(extrZ(circ(5.65, [0, 0, 3.4]), .22), 0, 0, 1 * s - .4), at(extrZ(circ(5.65, [0, 0, 3.4]), .22), 0, 0, 1 * s + .18), ...ring(24, a => rot(grp(box(.12, 2, .4, M.iron, 0, 4.5, 1 * s, .03)), 0, 0, a)), cylZ(3.3, 1.6, M.iron, 0, 0, 2 * s)], f.roll);
    part('hubF', [0, 0, 17 * s], [cylZ(1.5, 2.4, M.iron, 0, 0, 2.2 * s), cylZ(2.8, .4, M.iron, 0, 0, 3 * s), ...ring(5, q => cylZ(.25, 1.6, M.steel, 2.25 * Math.cos(q), 2.25 * Math.sin(q), 3.6 * s)), cylZ(.8, .8, M.chrome, 0, 0, 3.9 * s)], f.roll);
    part('wheelbearing', [0, 0, 11 * s], [at(extrZ(circ(1.3, [0, 0, .72]), .6, M.steel), 0, 0, 1.2 * s - .3), at(extrZ(circ(1, [0, 0, .5]), .5, M.steel), 0, 0, 3.4 * s - .25)], f.roll);
    wheel(s, f.roll, 3.6 * s, 1);
    // 卡鉗在輪心前方（+x），依 65–66 碟煞安裝手冊
    const cal = sgn => [box(2.6, 5.4, 1.5, M.iron, 4.6, .6, (1 + sgn * 1.35) * s, .4)];
    part('caliper', [8, 0, 14 * s], [...cal(1), ...cal(-1), box(1, 5, 3.2, M.iron, 6.3, .6, 1 * s, .3), ...[2, -.8].flatMap(y => [cylZ(.9, .3, M.dark, 4.6, y, 3.2 * s), cylZ(.9, .3, M.dark, 4.6, y, -1.2 * s)])], f.hub);
    f.pads = [1, -1].map(q => { const g = grp(); f.hub.add(g); part('pads', [15, 0, 14 * s], [box(1.9, 4.8, .3, M.friction, 4.6, .6, (1 + q * .5) * s, .08), box(2, 5, .12, M.steel, 4.6, .6, (1 + q * .7) * s, .04)], g); part('calpiston', [11, 3, 14 * s], [2, -.8].map(y => cylZ(.75, .5, M.chrome, 4.6, y, (1 + q * 1) * s)), g); return { g, q, s }; });
    part('brakehose', [4, 6, 6 * s], tube([[60.4, 14.4, 23 * s], [62, 17, 21 * s], [63, 18, 17 * s], [63.4, 17, 15 * s]], .25, M.rubber));
    f.tie = grp(); car.add(f.tie); part('tierod', [-8, -6, 5 * s], [rod([38.8, 9.4, 8.6 * s], [45.5, 9.9, 23.2 * s], .38, M.steel), rod([40.9, 9.55, 13.2 * s], [42.6, 9.68, 17 * s], .62, M.dark), ball(.7, M.steel, 45.5, 9.9, 23.2 * s), ball(.7, M.steel, 38.8, 9.4, 8.6 * s)], f.tie);
    part('balljoint', [0, -4, 8 * s], [ball(.9, M.brass, 0, .5, 13 * s)], f.lca); part('balljoint', [0, 6, 10 * s], [ball(.9, M.brass, 0, -1, 8.8 * s)], f.uca);
    part('swaylink', [6, -8, 6 * s], [cyl(.25, 4, M.steel, 57, 8, 20.6 * s), cyl(.6, .5, M.rubber, 57, 9.8, 20.6 * s), cyl(.6, .5, M.rubber, 57, 6.6, 20.6 * s)]);
  });
  part('swaybar', [14, -10, 0], tube([[57, 6.4, -20.6], [64, 7.6, -20], [70, 9.4, -17], [71, 9.8, -13], [71, 9.8, 0], [71, 9.8, 13], [70, 9.4, 17], [64, 7.6, 20], [57, 6.4, 20.6]], .4, M.black));

  // 轉向
  const bx = V(44, 15, -10.6), wc = V(4.5, 32.6, -14.5), dir = wc.clone().sub(bx).normalize(), sc = grp(); sc.position.copy(bx); sc.quaternion.setFromUnitVectors(V(0, 1, 0), dir); car.add(sc); const sl = bx.distanceTo(wc), srot = grp(); sc.add(srot); A.steer = srot;
  part('steeringwheel', [-12, 8, 0], [at(rot(tor(7.6, .42, M.black, 0, 0, 0), PI / 2), 0, sl, 0), ...[0, 2.2, -2.2].map(a => { const g = grp(rod([0, sl - 1.2, 1], [0, sl, 7.4], .35, M.alu)); g.rotation.y = a + PI / 2; return g; }), cyl(1.9, 1.2, M.black, 0, sl - 1, 0, 1.5), cyl(1.2, .3, M.chrome, 0, sl - .2, 0)], srot);
  part('steeringshaft', [0, 10, 0], cyl(.4, sl - 1, M.steel, 0, sl / 2, 0), srot);
  part('column', [-4, 18, 0], [cyl(1.05, 26, M.vinyl, 0, sl - 15, 0), rod([0, sl - 4, 0], [0, sl - 3.4, -6], .2, M.chrome)], sc);
  part('worm', [0, 6, -7], [cyl(.75, 4.4, M.gold, 0, .4, 0), ...[-1.4, -.7, 0, .7, 1.4].map(y => rot(at(tor(.8, .13, M.steel, 0, 0, 0), 0, y + .4, 0), PI / 2 + .2))], srot);
  part('steeringbox', [0, 4, -12], [cyl(1.9, 5.4, M.dark, 0, .4, 0), rot(cyl(1.7, 3.4, M.dark, 0, 0, 0), 0)], sc);
  const arm = [-5.2, -3.4, 0];
  A.pitman = at(grp(), 44, 13, -9.6); car.add(A.pitman); part('sector', [0, 0, -10], [cyl(.6, 3.6, M.steel, 0, .2, 0)], A.pitman); part('pitman', [0, -6, -6], [rod([0, -1.6, 0], arm, .5, M.dark, .4)], A.pitman);
  A.idlerarm = at(grp(), 44, 13, 9.6); car.add(A.idlerarm); part('idlerarm', [0, -6, 6], [cyl(.6, 3.6, M.steel, 0, -.2, 0), rod([0, -1.6, 0], arm, .45, M.dark, .4)], A.idlerarm);
  A.link = grp(); car.add(A.link); part('centerlink', [-4, -11, 0], [rod([38.8, 9.6, -9.8], [38.8, 9.6, 9.8], .5, M.dark)], A.link);

  // 踏板、總泵、煞車管
  const pedal = (id, z, w, m) => { const g = at(grp(), 24.5, 30, z); car.add(g); part(id, [-8, -2, 0], [rod([0, 0, 0], [-3, -9, 0], .4, M.black), rod([-3, -9, 0], [-1.6, -14.6, 0], .4, M.black), rot(box(.8, 2.6, w, M.rubber, -1.8, -15, 0, .3), 0, 0, -.45), cylZ(.6, 2, M.steel, 0, 0, 0)], g); return g; };
  A.pBrake = pedal('brakepedal', -14, 4); A.pClutch = pedal('clutchpedal', -20.4, 3); A.pGas = at(grp(), 22, 14.6, -7.4); car.add(A.pGas); part('gaspedal', [-8, -2, 0], [rot(box(.6, 8, 2.8, M.rubber, .6, 4, 0, .3), 0, 0, -.55), rod([2, 6, 0], [6, 12, 0], .2, M.steel)], A.pGas);
  part('mastercyl', [6, 8, -8], [cylX(1.15, 5.4, M.iron, 32.4, 27, -14), box(3.4, 2.2, 3, M.iron, 32, 28.8, -14, .5), box(3.6, .4, 3.2, M.gold, 32, 30, -14, .1), at(cylX(2, .4, M.iron, 29.6, 27, -14), 29.6, 27, -14)]);
  A.mpiston = at(grp(), 31, 27, -14); car.add(A.mpiston); part('mcpiston', [2, 14, -8], [cylX(.9, 1.4, M.alu, 0, 0, 0), rod([-1, 0, 0], [-6.5, -.4, 0], .22, M.steel)], A.mpiston);
  A.bl = { m: [[35.2, 27, -14], [37, 24, -15.4], [38, 18, -15.6]], fl: [[38, 18, -15.6], [42, 15.6, -13.6], [58, 15.6, -13.6], [63.4, 17, -15], [63, 18, -17], [62, 17, -21], [60.4, 14.4, -23], [58.6, 13.2, -25.4]], fr: [[38, 18, -15.6], [36.4, 16, -14], [36.4, 9.6, -8], [36.4, 9.6, 8], [36.4, 16, 14], [42, 15.6, 13.6], [58, 15.6, 13.6], [63.4, 17, 15], [63, 18, 17], [62, 17, 21], [60.4, 14.4, 23], [58.6, 13.2, 25.4]], r: [[38, 18, -15.6], [30, 9.4, -15.4], [10, 9, -15.4], [-28, 11, -14], [-44, 17, -8], [-52, 15, -3]], rl: [[-52, 15, -3], [-52.6, 15, -8], [-53, 14.6, -20], [-54, 16.4, -23.6]], rr: [[-52, 15, -3], [-52.6, 15, 8], [-53, 14.6, 20], [-54, 16.4, 23.6]] };
  part('brakeline', [0, -8, -4], [A.bl.m, A.bl.r.slice(0, 5), A.bl.rl, A.bl.rr, A.bl.fr.slice(0, 8), A.bl.fl.slice(0, 4)].map(p => tube(p, .13, M.copper)).concat(box(1.4, 1.2, 1.2, M.brass, 38, 18, -15.6, .2), box(1.4, 1, 1, M.brass, -52, 15, -3, .2)));
  part('brakehose', [0, 8, 0], tube(A.bl.r.slice(4), .25, M.rubber));
  part('parkbrake', [0, 4, -8], [rod([20, 26, -21], [12, 25.6, -21], .35, M.chrome), box(1, 1, 3, M.black, 11.6, 25.6, -21, .4), tube([[20, 26, -21], [26, 20, -19], [22, 9, -12], [-10, 7.6, -4], [-30, 8.6, 0]], .16, M.steel), tube([[-30, 8.6, 0], [-40, 9, -10], [-53, 11, -23]], .16, M.steel), tube([[-30, 8.6, 0], [-40, 9, 10], [-53, 11, 23]], .16, M.steel)]);

  // 冷卻
  const fins = []; for (let i = -10; i <= 10; i++) fins.push(box(2, 15.6, .14, M.brass, 73.6, 23, i * .82, .02)); for (let i = 0; i < 26; i++) fins.push(box(1.9, .07, 17.4, M.copper, 73.6, 15.6 + i * .6, 0, .01));
  part('radiator', [14, 6, 0], [...fins, box(2.8, 2.4, 18.4, M.black, 73.6, 32, 0, .5), box(2.8, 2.2, 18.4, M.black, 73.6, 14, 0, .5), box(2.4, 17, .6, M.black, 73.6, 23, 9.2, .1), box(2.4, 17, .6, M.black, 73.6, 23, -9.2, .1)]);
  part('radcap', [14, 14, 0], [cyl(1.3, .7, M.brass, 73.6, 33.6, 2), cyl(.8, .8, M.brass, 73.6, 33.2, 2)]);
  part('hoseU', [6, 18, 4], tube([[56.6, 26.4, 1.2], [60, 29.6, 2], [66, 31.6, 5], [72, 31.8, 6]], .95, M.rubber)); part('hoseL', [6, -10, 6], tube([[58, 16.8, 5.4], [62, 14.4, 7.4], [68, 13.4, 7.6], [72.4, 14, 7]], 1, M.rubber));
  part('heaterbox', [-6, 14, 8], [box(8, 9, 12, M.black, 22, 26, 9, 1), box(1.4, 6.4, 7.4, M.brass, 24.4, 26, 9, .1), cylX(2.6, 3, M.dark, 29.6, 27, 9)]);
  part('heaterhose', [0, 16, 8], [tube([[54, 25.4, 2.4], [50, 28, 10], [40, 29, 13], [29, 27.6, 11]], .45, M.rubber), tube([[56.4, 20, 3], [52, 25, 11.4], [40, 27, 14], [29, 25.4, 12.4]], .45, M.rubber)]);

  // 供油
  part('fueltank', [-6, -14, 0], [box(22, 6.6, 31, M.steel, -80.4, 19.4, 0, 1.6), box(23.6, .3, 32.6, M.steel, -80.4, 21.4, 0, .1), bolt(.6, M.brass, -78, 15.8, 4, 'y')]);
  part('sender', [8, -10, -4], [cylX(1.7, .4, M.brass, -69.2, 20, -5), rod([-69.6, 20, -5], [-76, 20.6, -5], .12, M.steel), cylX(1, 2.2, M.brass, -77, 20.6, -5)]);
  part('fillerneck', [-8, 0, 0], tube([[-93, 30.2, 0], [-90, 29.2, 0], [-86, 26, 0], [-84, 22.4, 0]], 1.2, M.steel));
  A.fl = [[-69, 19.4, -5], [-66, 20, -14], [-46, 20.6, -17], [-32, 9.2, -19], [0, 8.6, -19], [30, 9, -18], [44, 11, -17], [50, 12.4, -13], [55, 16.8, -9.6]];
  part('fuelfeed', [0, -10, -4], [tube(A.fl, .19, M.steel), cylX(.55, 1.8, M.rubber, 10, 8.65, -18.7)]);

  // 排氣：左右各一路，中段 H 管
  mirror(s => {
    const z = v => v * s;
    part('headpipe', [0, -13, 3 * s], tube([[36.4, 11.6, z(9.8)], [34, 8, z(9.4)], [28, 6.6, z(8.4)], [8, 6.4, z(8)]], 1, M.dark));
    part('muffler', [0, -14, 5 * s], [(() => { const o = cylX(3.4, 19, M.alu, -10, 7, z(11)); o.scale.z = 1.35; o.scale.x = .8; return o; })(), tube([[8, 6.4, z(8)], [4, 6.4, z(9)], [0, 7, z(11)]], 1, M.dark)]);
    part('tailpipe', [-6, -13, 3 * s], tube([[-19.5, 7, z(11)], [-34, 8, z(13)], [-44, 15, z(13.4)], [-54, 19.4, z(13.6)], [-64, 14, z(16.4)], [-72, 11.4, z(17.2)], [-93, 11.4, z(17.2)]], .95, M.dark, 80));
    part('hanger', [0, -8, 4 * s], [box(.4, 3.6, 1.2, M.rubber, -20, 10, z(11), .1), box(.4, 3.6, 1.2, M.rubber, -88, 13.6, z(17.2), .1)]);
  });
  part('hpipe', [0, -16, 0], cylZ(.95, 16, M.dark, 20, 6.5, 0));

  // 電系
  part('battery', [4, 14, 6], [box(9.4, 7.6, 6.8, M.black, 72, 22, 17.6, .3), box(9.6, .8, 7, M.red, 72, 26, 17.6, .2), cyl(.4, .8, M.alu, 75, 26.8, 16), cyl(.4, .8, M.alu, 69, 26.8, 16), box(11, .5, 8, M.under, 72, 17.8, 17.6, .1)]);
  part('solenoid', [2, 14, 10], [cylX(1.2, 2.4, M.black, 62, 27, 23.4), cyl(.25, .8, M.copper, 61.3, 28.2, 23.4), cyl(.25, .8, M.copper, 62.7, 28.2, 23.4)]);
  part('regulatorV', [4, 12, 8], box(1.8, 3.4, 4, M.black, 75.4, 27.6, -19, .3));
  A.el = { start: [[75, 27, 16], [68, 29, 21], [62.7, 28.6, 23.4], [61.3, 28.6, 23.4], [54, 22, 23], [45, 14, 14], [37.8, 13.4, 9.6]], gnd: [[69, 27, 16], [60, 24, 13], [52, 20, 8]], charge: [[58, 21, 12], [66, 24, 20], [70, 29, 20], [62.7, 28.6, 23.4], [75, 27, 16]], ign: [[62.7, 28.6, 23.4], [50, 33, 22], [30, 33, 4], [18, 31, -7], [30, 32, -2], [48, 29, 2], [50, 27, 5]] };
  part('cables', [0, 10, 12], [tube(A.el.start.slice(0, 3), .28, M.red), tube(A.el.start.slice(3), .28, M.black), tube(A.el.gnd, .28, M.black)]);
  part('harness', [0, 10, 0], [tube([[30, 32.6, -8], [44, 33, -23], [62, 32, -24], [78, 30, -22], [81, 26, -24]], .32, M.black), tube([[78, 30, -22], [78.4, 31, 0], [78, 30, 20], [81, 26, 24]], .28, M.black), tube([[24, 28, -20], [12, 10.6, -26], [-20, 11, -26], [-40, 24, -24], [-80, 27, -24], [-92, 29, -20]], .26, M.black), tube([[-92, 29, -20], [-91, 26, 0], [-92, 29, 20]], .24, M.black)]);
  part('fusebox', [-6, 4, -6], box(1.2, 4, 3, M.black, 26, 25, -22.6, .2)); part('ignswitch', [-10, 2, 0], [cylX(.7, 1.4, M.chrome, 14, 30.2, -7), box(1.2, .9, .16, M.chrome, 12.6, 30.2, -7, .05)]); part('horn', [8, 6, 0], mirror(s => latheX([[.6, 0], [1, 1], [2.3, 2.6]], M.black).translateY(76).translateX(-17).translateZ(12 * s)));
}

// 車輪轉角 wl/wr（rad）、引擎角 th（度）、離合器盤角、輸出軸角
function animChassis(q) {
  A.flywheel.rotation.x = -q.th * PI / 180; A.disc.rotation.x = -q.disc; A.input.rotation.x = -q.disc; A.cluster.rotation.x = q.disc / TR.cr;
  for (const g of [1, 2, 3]) A.gear[g].rotation.x = -q.disc / TR.g[g];
  A.main.rotation.x = -q.out; A.idler.rotation.x = -q.disc / TR.cr * 1.072 / 1.098; A.driveshaft.rotation.x = -q.out; A.pinion.rotation.x = -q.out;
  A.carrier.rotation.z = -q.out / TR.fd; A.wheelR[1].rotation.z = -q.wr; A.wheelR[-1].rotation.z = -q.wl;
  const df = (q.wr - q.wl) * .6; A.spider.forEach((s, i) => s.rotation.y = i ? -df : df);
  A.front[1].roll.rotation.z = -q.fr; A.front[-1].roll.rotation.z = -q.fl;
  // 離合器：踏板 0–1
  const c = q.clutch; A.pClutch.rotation.z = c * .33; A.pBrake.rotation.z = q.brake * .26; A.pGas.rotation.z = -q.thr * .3; A.zbar.rotation.z = -c * .35;
  A.release.position.x = 27.6 + c * .75; A.fork.rotation.y = c * .16; A.fingers.forEach(f => f.rotation.z = c * .38); A.disc.position.x = 31.3 - c * .16; A.throttle.forEach((t, i) => t.rotation.z = -(i < 2 ? q.thr : clamp(q.thr * 2 - 1, 0, 1)) * 1.4 - .04);
  // 換檔
  const g = q.gear, s34 = g === '3' ? -.55 : g === '4' ? .55 : 0, s12 = g === '1' ? -.55 : g === '2' ? .55 : 0, ap = (o, v) => o.position.x += (v - o.position.x) * q.k;
  ap(A.slide.s34, s34); ap(A.slide.s12, s12); ap(A.forks[0], s34); ap(A.forks[1], s12); ap(A.revgear, g === 'R' ? 1.22 : 0); ap(A.srods[1], s34); ap(A.srods[0], s12); ap(A.srods[2], g === 'R' ? 1 : 0);
  const L = { 1: [.16, -.13], 2: [-.16, -.13], 3: [.16, .1], 4: [-.16, .1], R: [.16, -.3], N: [0, 0] }[g]; A.lever.rotation.z += (-L[0] - A.lever.rotation.z) * q.k; A.lever.rotation.x += (L[1] - A.lever.rotation.x) * q.k;
  // 轉向：st>0 向左
  const st = q.steer; A.steer.rotation.y = st * 22; const dz = 8.5 * Math.sin(st), pa = Math.asin(clamp(dz / 5.2, -1, 1)); A.link.position.z = dz; A.pitman.rotation.y = A.idlerarm.rotation.y = pa;
  for (const s of [1, -1]) {
    const f = A.front[s], b = q.bump[s]; f.hub.rotation.y = st * (1 + (st * s < 0 ? .12 : 0)); f.hub.position.y = 12.6 + b; f.tie.position.z = dz; f.tie.position.y = b * .55;
    f.lca.rotation.x = -s * b / 13; f.uca.rotation.x = -s * b / 8.8; const by = 19.6 + b * .5; f.cg.position.y = by; f.spring.scale.y = (33 - by) / 13; f.sh.position.y = b * .5;
    f.pads.forEach(p => p.g.position.z = -p.q * p.s * q.brake * .1);
  }
  A.rear.position.y = 12.6 + (q.bump.r || 0); A.leaf1.position.y = A['leaf-1'].position.y = (q.bump.r || 0) * .6;
  A.shoes.forEach(s => s.g.position.x = s.q * q.brake * .13); A.mpiston.position.x = 31 + q.brake * 1.1;
  if (A.speedo) A.speedo.position.z = -19 + clamp(q.mph, 0, 120) / 120 * 9;
}
