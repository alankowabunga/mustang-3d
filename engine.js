// 289 HI-PO：缸徑 4.00、行程 2.87、點火順序 1-5-4-2-6-3-7-8。1–4 缸在乘客側、5–8 缸在駕駛側，皆由前往後數。
const ENG = { x0: 33, y0: 15, R: 1.435, L: 5.155, deck: 8.2, cam: 5.2, px: [17.9, 13.52, 9.14, 4.76], dx: [17.05, 12.67, 8.29, 3.91], off: [0, 90, 270, 180], order: [1, 5, 4, 2, 6, 3, 7, 8] };
// Ford AMA 規格表 p.6：282° 開啟角、54° 重疊、0.020 吋間隙下揚程 .4574；以點火上死點為 0°
const EV = { io: 330, ic: 612, eo: 102, ec: 384, lift: .457 };
const liftAt = (p, o, c) => { const m = (o + c) / 2, h = (c - o) / 2, d = ((p - m + 1080) % 720) - 360; return Math.abs(d) < h ? Math.cos(d / h * PI / 2) ** 2 : 0; };

function buildEngine() {
  const E = at(grp(), ENG.x0, ENG.y0, 0); car.add(E); A.engine = E;
  const ep = (id, ex, o, par = E) => part(id, ex, o, par);
  const { R, L, deck, px, dx, off } = ENG;
  const bank = s => { const b = rot(grp(), s * PI / 4); E.add(b); return b; }, bk = { 1: bank(1), '-1': bank(-1) };
  A.cyl = [];

  // 缸體：兩側汽缸列＋曲軸箱
  mirror(s => {
    const X = s > 0 ? px : dx, b = bk[s], sh = poly([[0, -2.9], [20.4, -2.9], [20.4, 2.7], [0, 2.7]]);
    const plate = (h0, h1, m, r = 2, sh2) => { const q = (sh2 || sh).clone(); q.holes = []; X.forEach(x => hole(q, x, 0, r)); const o = extr(q, h1 - h0, m, .05); o.rotation.x = -PI / 2; o.position.y = h0; return o; };
    ep('block', [0, 0, 0], [plate(3.4, deck, M.block), ...[...X].map(x => { const o = cylZ(.75, .3, M.brass, x + 2.1, 5, 2.8 * s); return o; })], b);
    ep('headgasket', [0, 9, 0], [plate(deck, deck + .06, M.copper, 2.06)], b);
    const hs = poly([[0, -3.6], [20.4, -3.6], [20.4, 2.9], [0, 2.9]]), hd = extr(hs, 3.1, M.iron, .1); hd.rotation.x = -PI / 2; hd.position.y = deck + .1; if (s > 0) hd.scale.y = -1;
    ep('head', [0, 17, 0], [hd, ...X.map(x => box(1.7, 1.7, .5, M.iron, x + (s > 0 ? -.9 : .9), 10, 3.1 * s, .2)), ...[1, 6, 11, 16, 19.5].map(x => bolt(.42, M.dark, x, 11.5, 2.4 * s, 'y'))], b);
    const vc = grp(box(20, 3.2, 5.2, M.chrome, 10.2, 13.3, -1.9 * s, 1.1), box(20.6, .4, 5.9, M.chrome, 10.2, 11.6, -1.9 * s, .15), ...[2, 18.4].map(x => bolt(.3, M.steel, x, 12, .8 * s, 'y')));
    if (s < 0) vc.add(cyl(1.2, 1, M.chrome, 16.5, 15.2, 1.9)); else vc.add(cyl(.6, .8, M.black, 3, 15.2, -1.9));
    ep('valvecover', [0, 30, 0], vc, b);
    const v = { int: [], exh: [], spr: [], rk: [], pr: [], lf: [] };
    X.forEach((x, i) => {
      const n = s > 0 ? i + 1 : i + 5, c = { n, s, i, x, b, tf: ENG.order.indexOf(n) * 90 }; A.cyl.push(c);
      // 活塞、連桿
      c.piston = ep('piston', [0, 11, 0], [latheP([[0, 1.6], [1.94, 1.6], [1.97, 1.5], [1.97, 1.34], [1.88, 1.34], [1.88, 1.24], [1.97, 1.24], [1.97, 1.06], [1.88, 1.06], [1.88, .96], [1.97, .96], [1.97, .78], [1.86, .78], [1.86, .6], [1.97, .6], [1.96, -1.2], [1.8, -1.2], [1.8, .9], [0, .9]], M.alu), cylX(.456, 3, M.steel, 0, 0, 0)], at(grp(), x, 0, 0)).parent; b.add(c.piston);
      c.rings = ep('rings', [0, 14.5, 0], [1.29, 1.01, .69].map((y, k) => rot(tor(1.96, .055, k > 1 ? M.brass : M.steel, 0, y, 0), PI / 2)), c.piston);
      c.rod = ep('rod', [0, 5.5, 0], [box(.6, 3.5, .95, M.dark, 0, 2.6, 0, .2), extrC(1.45, 1.1, .82, M.dark), extrC(.85, .47, .9, M.dark, L), bolt(.24, M.steel, 0, -1.05, 1.15, 'y'), bolt(.24, M.steel, 0, -1.05, -1.15, 'y')], at(grp(), x, 0, 0)).parent; b.add(c.rod);
      ep('rodbearing', [0, 1, 0], [extrC(1.1, 1.065, .84, M.copper)], c.rod);
      // 汽門：乘客側由前往後 進-排，駕駛側 排-進
      ['int', 'exh'].forEach(k => {
        const dir = (k === 'int') === (s > 0) ? .95 : -.95, vx = x + dir, tilt = at(grp(), vx, deck + .44, .25 * s); tilt.rotation.x = -s * .349; b.add(tilt);
        const mv = grp(); tilt.add(mv); const rv = k === 'int' ? .89 : .72;
        ep(k === 'int' ? 'valveI' : 'valveE', [0, 20, 0], [lathe([[0, 0], [rv, 0], [rv, .08], [.35, .42], [.17, 1], [.17, 4.58], [0, 4.58]], k === 'int' ? M.steel : M.copper, 24)], mv);
        ep('retainer', [0, 24, 0], [cyl(.7, .22, M.steel, 0, 4.23, 0, .6), cyl(.3, .3, M.brass, 0, 4.4, 0)], mv);
        const sp = spring(.62, .085, 5, 1, M.green); sp.userData.dyn = true; sp.position.y = 2.53; ep('vspring', [0, 21, 0], sp, tilt);
        const rk = at(grp(), vx, 12.95, -2.35 * s); b.add(rk);
        ep('rocker', [0, 26, 0], [box(.75, .42, 2.5, M.steel, 0, .06, -.05 * s, .18), ball(.42, M.steel, 0, .05, 0)], rk); ep('stud', [0, 25, 0], [cyl(.18, 2, M.dark, vx, 12.6, -2.35 * s), bolt(.32, M.dark, vx, 13.4, -2.35 * s, 'y')], b);
        const lift = grp(); b.add(lift); const cz = -3.68 * s;
        ep('lifter', [0, 4, 0], [latheP([[0, 0], [.437, 0], [.437, .8], [.38, .85], [.38, 1], [.437, 1.05], [.437, 2], [.2, 2], [.2, 1.8], [0, 1.8]], M.steel, vx, 4.62, cz)], lift);
        ep('pushrod', [0, 14, 0], [rod([vx, 6.5, cz], [vx, 12.75, -3.3 * s], .156, M.steel), ball(.19, M.steel, vx, 12.8, -3.3 * s)], lift);
        (c.v ??= {})[k] = { mv, rk, lift, sp, vx };
      });
      // 火星塞與高壓線
      const pg = at(grp(), x + (s > 0 ? -.9 : .9), 9.4, 2.4 * s); pg.rotation.x = s * 1.05; b.add(pg);
      ep('plug', [0, 9, 0], [cyl(.27, .7, M.steel, 0, .1, 0), cyl(.42, .45, M.steel, 0, .7, 0, .42, 6), cyl(.24, 1.2, M.white, 0, 1.5, 0, .2), cyl(.12, .3, M.steel, 0, 2.2, 0), rod([0, -.45, 0], [.2, -.5, 0], .05, M.steel)], pg);
      c.spark = ball(.32, new T.MeshBasicMaterial({ color: 0xfff2b0 }), x + (s > 0 ? -.5 : .5), 8.5, .9 * s); c.spark.visible = false; c.spark.userData.dyn = true; b.add(c.spark);
      c.gas = cyl(1.93, 1, new T.MeshBasicMaterial({ transparent: true, opacity: .55, depthWrite: false }), x, 0, 0); c.gas.visible = false; c.gas.userData.dyn = true; b.add(c.gas);
    });
  });
  function latheP(p, m, x = 0, y = 0, z = 0) { return at(lathe(p, m, 32), x, y, z); }
  function extrC(ro, ri, w, m, y = 0) { const o = extrX(circ(ro, [0, 0, ri]), w, m, .03); o.position.set(-w / 2, y, 0); return o; }

  // 曲軸箱、油底殼、主軸承
  const cc = poly([[-4.6, 4.2], [-5.3, 1], [-5.2, -2.3], [5.2, -2.3], [5.3, 1], [4.6, 4.2], [3.6, 4.6], [4.4, .8], [4.3, -2.1], [-4.3, -2.1], [-4.4, .8], [-3.6, 4.6]]);
  const web = hole(hole(poly([[-4.4, -1.2], [4.4, -1.2], [4.4, 2], [3, 6], [-3, 6], [-4.4, 2]]), 0, 0, 1.3), 0, ENG.cam, 1.05), jx = [.6, 6.5, 10.9, 15.3, 19.8];
  ep('block', [0, 0, 0], [extrX(cc, 20.4, M.block), ...jx.map(x => at(extrX(web, .7, M.block), x - .35, 0, 0)), box(20.4, .4, 5, M.block, 10.2, 8, 0, .1)]);
  ep('mainbearing', [0, -5, 0], jx.map(x => at(extrX(circ(1.3, [0, 0, 1.13]), .9, M.copper, .02), x - .45, 0, 0)));
  ep('maincap', [0, -9, 0], jx.map(x => box(.95, 1.5, 4.4, M.iron, x, -1.9, 0, .2)));
  ep('oilpan', [0, -20, 0], [panP()]);
  function panP() { const f = (x) => x > 8.6 ? -7.8 : -4.6, g = grp(box(20.4, .3, 10.8, M.black, 10.2, -2.4, 0, .1), box(11.4, 5.3, 8.6, M.black, 14.6, -5.1, 0, .8), box(9.4, 2.4, 8.6, M.black, 4.7, -3.6, 0, .8), bolt(.4, M.brass, 14, -7.9, 2, 'y')); return g; }

  // 曲軸
  const cr = grp(); E.add(cr); A.crank = cr;
  const crank = [...jx.map(x => cylX(1.124, 1.05, M.steel, x, 0, 0)), cylX(.7, 3.6, M.steel, 21.8, 0, 0), cylX(1.6, .5, M.steel, 0, 0, 0)];
  const webS = f => { const s = new T.Shape(); s.moveTo(-1.35, 0); s.lineTo(-1.25, 1.7); s.absarc(0, 1.5, 1.25, PI, 0, true); s.lineTo(1.35, 0); if (f) { s.lineTo(2.6, -.7); s.absarc(0, 0, 2.7, -.26, -PI + .26, true); } else s.absarc(0, 0, 1.4, 0, -PI, true); s.closePath(); return s; };
  [17.47, 13.1, 8.71, 4.33].forEach((x, i) => { const g = grp(cylX(1.06, 1.9, M.steel, x, R, 0), at(extrX(webS(1), .55, M.iron), x - 1.6, 0, 0), at(extrX(webS(1), .55, M.iron), x + 1.05, 0, 0)); g.rotation.x = PI / 4 - off[i] * PI / 180; crank.push(g); });
  ep('crank', [0, -13, 0], crank, cr);
  ep('balancer', [15, -4, 0], [cylX(3.2, 1.3, M.black, 23.6, 0, 0), cylX(3.35, .7, M.iron, 23.6, 0, 0), box(.72, .1, .5, M.white, 23.6, 3.36, 0, .02)], cr);
  ep('crankpulley', [19, -4, 0], [at(latheX([[.6, -.4], [3, -.4], [2.6, 0], [3, .4], [.6, .4]], M.black), 24.9, 0, 0), cylX(.5, .4, M.steel, 25.4, 0, 0, .5, 6)], cr);
  ep('crankgear', [12, -4, 0], gearX(21, 1.55, .5, .7, M.steel), at(grp(), 21, 0, 0)); cr.add(PARTS.crankgear[0].parent);

  // 凸輪軸、正時鏈
  const cm = at(grp(), 0, ENG.cam, 0); E.add(cm); A.cam = cm;
  const cams = [cylX(.62, 20, M.steel, 10.2, 0, 0), ...jx.map(x => cylX(1.02, .8, M.steel, x, 0, 0)), grp(gearX(13, .85, .7, .3, M.steel)).translateX(19)];
  A.cyl.forEach(c => ['int', 'exh'].forEach(k => {
    const [o, e] = k === 'int' ? [EV.io, EV.ic] : [EV.eo, EV.ec], pk = (o + e) / 2 + c.tf, s = new T.Shape();
    for (let i = 0; i < 72; i++) { const a = i / 72 * PI * 2, d = Math.abs(((i * 5 + 180) % 360) - 180) * 2, h = (e - o) / 2, r = .78 + (d < h ? .298 * Math.cos(d / h * PI / 2) ** 2 : 0); s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); }
    s.closePath(); const g = grp(at(extrX(s, .5, M.alu, .02), -.25, 0, 0)); g.position.x = c.v[k].vx; g.rotation.x = c.s * PI / 4 + pk / 2 * PI / 180; cams.push(g);
  }));
  ep('camshaft', [0, 11, 0], cams, cm);
  ep('camgear', [12, 5, 0], gearX(42, 3, .5, .6, M.alu), at(grp(), 21, 0, 0)); cm.add(PARTS.camgear[0].parent);
  ep('fuelcam', [15, 5, 0], [at(extrX(circ(1.1, [0, .25, .3]), .5, M.steel), 21.5, .25, 0)], cm);
  const chain = new T.InstancedMesh(new T.BoxGeometry(.42, .16, .34), M.dark, 58); chain.userData.dyn = true; A.chain = chain; ep('timingchain', [16, 0, 0], at(chain, 21, 0, 0));
  ep('timingcover', [22, 0, 0], [at(extrX(poly([[-3.4, -2.3], [3.4, -2.3], [3.9, 5], [2.6, 8.4], [-2.6, 8.4], [-3.9, 5]]), .3, M.alu), 22.3, 0, 0), at(extrX(circ(1.7, [0, 0, .9]), .5, M.alu), 22.5, 0, 0)]);

  // 機油系統
  ep('oilpump', [0, -16, 0], [box(2.4, 2.2, 2.6, M.iron, 17.6, -3, 2, .4), rod([17.6, -1.8, 2], [18.9, 4.2, .6], .22, M.steel)]);
  ep('oilpickup', [-3, -18, 0], [tube([[16.6, -3.8, 2], [14, -4.6, 1.8], [12.6, -5.8, .6], [12.5, -6.6, 0]], .33, M.steel), cyl(1.5, .5, M.steel, 12.5, -6.9, 0, 1)]);
  ep('oilfilter', [6, -6, -12], [rot(cyl(1.85, 4.6, M.white, 17.4, -.4, -7.6), PI / 2 - .3), rot(cyl(1.88, .5, M.red, 17.4, -.6, -6.8), PI / 2 - .3)]);
  ep('dipstick', [8, 10, 6], [tube([[22.4, .6, 3.6], [22.9, 3.4, 5.8], [22.7, 9, 6.8], [22.5, 14, 7.4]], .16, M.steel), tor(.5, .1, M.steel, 22.5, 14.5, 7.4)]);

  // 進氣歧管、化油器、空濾
  const carb = at(grp(), 11, 13.6, 0); E.add(carb);
  ep('intake', [0, 24, 0], [box(9.5, 1.5, 7, M.block, 11, 12, 0, .5), box(20, .5, 7, M.block, 10.4, 9, 0, .2), ...A.cyl.map(c => tube([[11 + (c.v.int.vx - 11) * .3, 11.6, 1.6 * c.s], [lerp(11, c.v.int.vx, .75), 11.2, 3.2 * c.s], [c.v.int.vx, 9.6, 5 * c.s]], .85, M.block)), at(latheX([[1.3, 0], [1.3, 2.2], [1.6, 2.4], [1.6, 2.8]], M.block), 18, 10.3, 1.2)]);
  const bores = [[1.7, -1.35], [1.7, 1.35], [-1.5, -1.45], [-1.5, 1.45]], cb = poly([[-3.4, -3], [3.4, -3], [3.4, 3], [-3.4, 3]]); bores.forEach(([x, z], i) => hole(cb, x, z, .8));
  const lay = (y, h, m) => { const o = extr(cb, h, m, .08); o.rotation.x = PI / 2; o.position.y = y + h; return o; };
  ep('carb', [0, 32, 0], [lay(-.8, 1.2, M.gold), lay(.7, 1.9, M.gold), box(2.4, 2.3, 5.6, M.gold, 4.3, 1.9, 0, .5), box(2.4, 2.3, 5.6, M.gold, -4.3, 1.9, 0, .5), lay(2.9, .9, M.gold), ...bores.map(([x, z]) => cyl(.24, .5, M.brass, x, 3, z)), rod([5.2, 1.4, -1.6], [6, 1.4, -1.6], .3, M.brass)], carb);
  A.throttle = bores.map(([x, z], i) => { const g = at(grp(), x, -.3, z); carb.add(g); ep('throttleplate', [0, 28, 0], [cyl(.77, .06, M.brass, 0, 0, 0), cylZ(.1, 2.4, M.steel, 0, 0, 0)], g); return g; });
  ep('throttlelink', [-3, 30, -8], [rod([1.7, -.3, -3], [1.2, -1.4, -3.4], .16, M.steel), rod([1.2, -1.4, -3.4], [-13, 3, -9], .14, M.steel), ball(.24, M.steel, 1.2, -1.4, -3.4)], carb);
  ep('airfilter', [0, 46, 0], [at(lathe([[5.3, 0], ...Array.from({ length: 1 }, () => [6.2, 0]), [6.2, 2.4], [5.3, 2.4], [5.3, 0]], M.white, 90), 0, 4.8, 0), ...ring(60, a => rot(box(.12, 2.3, .16, M.orange, 6.2 * Math.cos(a), 6, 6.2 * Math.sin(a), .03), 0, -a))], carb);
  ep('aircleaner', [0, 52, 0], [at(lathe([[0, .55], [1.2, .5], [6.4, .3], [7, 0], [7, -.25]], M.chrome, 72), 0, 7.4, 0), at(lathe([[2.4, 0], [6.6, 0], [7, .4]], M.chrome, 72), 0, 4.5, 0), cyl(.45, .5, M.chrome, 0, 8.1, 0)], carb);
  ep('choke', [4, 34, 5], [cylZ(1, .8, M.black, -1.2, 3.2, 3.8), tube([[-1.2, 3.2, 4.2], [-8, 5, 6], [-16, 6, 2]], .1, M.steel)], carb);

  // 汽油泵
  ep('fuelpump', [6, -4, -12], [cylZ(1.7, 1.2, M.alu, 22, 1.8, -5.6), cylZ(1.75, 1.6, M.alu, 22, 1.8, -6.9), cylZ(1.2, 2.2, M.steel, 22, 1.8, -8.6), rod([21.8, 3, -5], [21.7, 4.6, -1.4], .28, M.steel)]);
  ep('fuelline', [4, 18, -8], tube([[22, 2.9, -7.4], [21.8, 7, -7.6], [20.6, 12.5, -4.4], [17, 14.8, -1.8]], .19, M.steel));

  // 排氣歧管
  mirror(s => ep('exhmanifold', [0, 0, 18 * s], [...A.cyl.filter(c => c.s === s).map((c, i) => { const x = c.v.exh.vx, p = q => [q[0], q[1], q[2] * s]; return tube([p([x, 5.2, 9.2]), p([x - .5, 4.2, 10.6]), p([lerp(x, 5, .55), 2.6, 11]), p([5, .4, 10.6])], .92, M.iron); }), tube([[5.4, 1.4, 10.8 * s], [4.4, -1.6, 10.4 * s], [3.4, -3.4, 9.8 * s]], 1.35, M.iron), box(20, 1.8, .4, M.iron, 10.4, 5.4, 9 * s, .15)]));

  // 分電盤（凸輪軸驅動，轉速為曲軸一半）
  const D = at(grp(), 19, 0, .4); D.rotation.x = 0; E.add(D);
  ep('distributor', [6, 26, 0], [cyl(.75, 4, M.alu, 0, 8.4, 0, 1), at(lathe([[1, 0], [2.1, .9], [2.15, 2.2]], M.alu), 0, 10.6, 0), cyl(1.3, .3, M.dark, 0, 7.2, 0)], D);
  const ds = grp(); D.add(ds); A.dist = ds;
  ep('distshaft', [6, 20, 0], [cyl(.25, 9.5, M.steel, 0, 8.6, 0), cyl(.55, .5, M.steel, 0, 12.1, 0, .55, 8), at(rot(extr(gearShape(13, .85, .2), .8, M.steel, .02), PI / 2), 0, 6.1, 0)], ds);
  ep('rotor', [6, 34, 0], [cyl(.6, .8, M.plastic, 0, 13.3, 0), box(1.7, .22, .5, M.brass, .8, 13.7, 0, .05)], ds);
  ep('points', [6, 30, 0], mirror(s => [box(1.1, .3, .4, M.brass, 1 * s, 12.1, .9 * s, .05), box(.3, .5, .3, M.steel, 1.5 * s, 12.1, .55 * s, .05)]).flat(), D);
  ep('condenser', [6, 30, 4], [cylZ(.32, 1.2, M.alu, -1, 11.9, 1.5)], D);
  ep('distcap', [6, 40, 0], [at(lathe([[2.1, 0], [2.05, 1.4], [1.5, 2], [0, 2.1]], M.red), 0, 12.8, 0), cyl(.35, 1, M.red, 0, 15.2, 0), ...ring(8, a => cyl(.3, .9, M.red, 1.5 * Math.cos(a), 15, 1.5 * Math.sin(a)))], D);
  A.cyl.forEach(c => { const a = ENG.order.indexOf(c.n) / 8 * PI * 2, s = c.s, q = V(c.x + (s > 0 ? -.9 : .9), 9.4, 2.4 * s).add(V(0, 0, 0)), pw = V(0, 2.3, 0).applyAxisAngle(V(1, 0, 0), s * 1.05).add(q).applyAxisAngle(V(1, 0, 0), s * PI / 4);
    const st = V(19 + 1.5 * Math.cos(a), 15.3, .4 - 1.5 * Math.sin(a)); ep('plugwire', [0, 30, 8 * s], tube([st, st.clone().add(V(0, 1.6, 0)), V(lerp(19, c.x, .3) - .4, 16.1, 6 * s), V(c.x + .5, 14.4, 9.4 * s), V(c.x, 9.6, 12.4 * s), pw], .15, M.black, 60)); (A.wires ??= {})[c.n] = [st, V(c.x, 14.4, 9.4 * s), pw]; });
  ep('coil', [0, 22, 10], [cylX(1.1, 4.2, M.black, 19, 11.6, 5.4), cylX(.4, 1, M.red, 21.6, 11.6, 5.4), tube([[22, 11.6, 5.4], [22.6, 14, 4.6], [21, 17, 2], [19, 15.7, .4]], .15, M.black)]);

  // 水泵、風扇、皮帶、發電機
  ep('waterpump', [28, 0, 0], [at(latheX([[1, -1.6], [2.7, -1.4], [2.7, 0], [1.2, .6], [1, 2.4], [.4, 2.4]], M.alu), 24.2, 5.8, 0), tube([[24, 5, 1.4], [24.4, 3, 3.6], [25, 1.8, 5.4]], .85, M.alu), rod([23.6, 5.8, 2], [22.6, 7.6, 4.4], .8, M.alu), rod([23.6, 5.8, -2], [22.6, 7.6, -4.4], .8, M.alu)]);
  const wp = at(grp(), 0, 5.8, 0); E.add(wp); A.wp = wp;
  ep('impeller', [25, 0, 0], [cylX(.35, 5, M.steel, 24.6, 0, 0), ...ring(6, a => rot(grp(box(.6, 1.3, .16, M.steel, 23.4, 1.1, 0, .04)), a))], wp);
  ep('fanpulley', [33, 0, 0], at(latheX([[.4, -.4], [3, -.4], [2.6, 0], [3, .4], [.4, .4]], M.black), 26.9, 0, 0), wp);
  ep('fan', [40, 0, 0], [cylX(1.7, 1.6, M.alu, 28.4, 0, 0), ...[0, 75, 180, 255].map(a => { const bl = box(.12, 6, 3.6, M.steel, 0, 4.9, 0, .05); bl.rotation.y = .6; bl.position.x = 29.2; return rot(grp(bl), a * PI / 180); })], wp);
  const al = at(grp(), 25.3, 5.6, 9.2), alr = grp(); E.add(al); al.add(alr); A.alt = alr;
  ep('alternator', [16, 6, 12], [at(latheX([[.5, -4.4], [2.3, -4.2], [2.6, -3.4], [2.6, -.9], [2, -.2], [.5, -.1]], M.alu), 0, 0, 0), box(1.4, 3, .8, M.iron, -2, -3.4, -.6, .2), rod([-1, 2.4, -1], [-1.6, 2.2, -5.6], .28, M.steel)], al);
  ep('altpulley', [22, 6, 12], [at(latheX([[.3, -.35], [1.7, -.35], [1.4, 0], [1.7, .35], [.3, .35]], M.black), .9, 0, 0), ...ring(8, a => rot(grp(box(.5, 1.5, .1, M.steel, .2, 1.5, 0, .02)), a))], alr);
  const bp = beltPath([[0, 0, 2.7], [0, 5.8, 2.7], [9.2, 5.6, 1.5]]);
  ep('fanbelt', [30, 0, 6], [at(rot(extr(bp, .42, M.rubber, .02), 0, -PI / 2, 0), 27.05, 0, 0), ]);
  function beltPath(c) { // 三輪外切包絡：取各輪圓周點的凸包
    const pts = c.flatMap(([z, y, r]) => ring(48, a => [z + r * Math.cos(a), y + r * Math.sin(a)])).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = [];
    for (const l of [pts, [...pts].reverse()]) { const s = h.length; for (const p of l) { while (h.length >= s + 2 && cr(h.at(-2), h.at(-1), p) <= 0) h.pop(); h.push(p); } h.pop(); }
    const cx = h.reduce((a, p) => a + p[0], 0) / h.length, cy = h.reduce((a, p) => a + p[1], 0) / h.length, s = poly(h); s.holes.push(new T.Path(h.map(p => { const d = Math.hypot(p[0] - cx, p[1] - cy); return new T.Vector2(p[0] - (p[0] - cx) / d * .34, p[1] - (p[1] - cy) / d * .34); }).reverse())); return s;
  }
  ep('thermostat', [14, 20, 0], [rot(cylX(1.35, .3, M.brass, 21, 10.4, 1.2), 0, 0, -PI / 2), at(lathe([[.5, 0], [.9, .1], [.4, .8], [0, .9]], M.copper), 0, 0, 0).rotateZ(-PI / 2).translateY(21.2).translateX(-10.4).translateZ(1.2)]);
  ep('thermohousing', [18, 20, 0], [tube([[21.2, 10.4, 1.2], [22.6, 10.6, 1.2], [23.8, 11.6, 1.2]], 1, M.alu)]);
  ep('starter', [-4, -6, 14], [cylX(2.1, 7, M.black, 4.6, -1.6, 7.6), cylX(1.6, 2.4, M.alu, .2, -1.6, 7.6)]);
  const sg = at(grp(), -1.4, -1.6, 7.6); E.add(sg); A.starter = sg; ep('bendix', [-8, -6, 14], gearX(9, .95, .8, .3, M.steel), sg);
  mirror(s => ep('enginemount', [0, -8, 10 * s], [box(4, 3.6, 1.2, M.dark, 13, -.5, 6 * s, .2), box(4, 1.8, 2.6, M.rubber, 13, -1.6, 8 * s, .4), box(5, .5, 3.6, M.dark, 13, -2.8, 9.4 * s, .1)]));
  ep('pcv', [-2, 26, 6], [tube([[3, 12.6, 9.9], [3, 15.6, 9.6], [5, 16.4, 5], [7.4, 13.4, 1.4]], .3, M.rubber), rot(cyl(.5, 1.2, M.steel, 3, 12.5, 9.8), PI / 4)]);
}

function animEngine(th) {   // th：曲軸角（度，0–720）
  const { R, L, deck, off, cam } = ENG, t = th * PI / 180;
  A.crank.rotation.x = -t; A.cam.rotation.x = -t / 2; A.dist.rotation.y = t / 2; A.wp.rotation.x = -t; A.alt.rotation.x = -t * 2;
  for (const c of A.cyl) {
    const p = (th - c.tf + 1440) % 720, d = p * PI / 180, y = R * Math.cos(d) + Math.sqrt(L * L - (R * Math.sin(d)) ** 2), zl = -R * Math.sin(d);
    c.p = p; c.piston.position.y = y; c.rod.position.set(c.x, R * Math.cos(d), zl); c.rod.rotation.x = Math.asin(-zl / L);
    const crown = y + 1.6, h = Math.max(.04, deck + .12 - crown); c.gas.scale.y = h; c.gas.position.y = crown + h / 2;
    const st = Math.floor(p / 180); c.stroke = st; c.gas.material.color.setHex(st === 0 ? (p < 60 ? 0xff5a1f : 0xe8472a) : st === 1 ? 0x7d7f82 : st === 2 ? 0x4c9fe0 : 0x8a63c9);
    c.gas.material.opacity = st === 0 ? lerp(1, .6, p / 180) : st === 3 ? lerp(.55, .85, (p - 540) / 180) : .7; c.spark.visible = A.showGas && (p > 704 || p < 14) && !A.noSpark; c.gas.visible = !!A.showGas;
    for (const k of ['int', 'exh']) { const l = k === 'int' ? liftAt(p, EV.io, EV.ic) : liftAt(p, EV.eo, EV.ec), v = c.v[k]; v.mv.position.y = -l * EV.lift; v.lift.position.y = l * .298; v.rk.rotation.x = c.s * l * .29; v.sp.scale.y = 1.62 - l * EV.lift; }
  }
  // 正時鏈
  const r1 = 1.55, r2 = 3, C = cam, be = Math.asin((r2 - r1) / C), sl = Math.sqrt(C * C - (r2 - r1) ** 2), a1 = PI - 2 * be, a2 = PI + 2 * be, len = r1 * a1 + r2 * a2 + 2 * sl, m = new T.Matrix4(), n = 58;
  for (let i = 0; i < n; i++) {
    let q = ((i / n * len + t * r1) % len + len) % len, z, y, a;   // 由前方看順時針＝往 −z 前進
    if (q < r2 * a2) { const w = -be + q / r2; z = r2 * Math.cos(w); y = C + r2 * Math.sin(w); a = w; }
    else if ((q -= r2 * a2) < sl) { const w = PI + be, z0 = r2 * Math.cos(w), y0 = C + r2 * Math.sin(w), z1 = r1 * Math.cos(w), y1 = r1 * Math.sin(w), f = q / sl; z = lerp(z0, z1, f); y = lerp(y0, y1, f); a = w; }
    else if ((q -= sl) < r1 * a1) { const w = PI + be + q / r1; z = r1 * Math.cos(w); y = r1 * Math.sin(w); a = w; }
    else { q -= r1 * a1; const w = -be, z0 = r1 * Math.cos(w), y0 = r1 * Math.sin(w), z1 = r2 * Math.cos(w), y1 = C + r2 * Math.sin(w), f = q / sl; z = lerp(z0, z1, f); y = lerp(y0, y1, f); a = w; }
    m.makeRotationX(a - PI / 2); m.setPosition(0, y, z); A.chain.setMatrixAt(i, m);
  }
  A.chain.instanceMatrix.needsUpdate = true;
}
