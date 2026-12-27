{
const $ = i => document.getElementById(i), view = $('view'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = new T.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; view.prepend(R.domElement);
const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 2, 1600), ctl = new T.OrbitControls(cam, R.domElement);
ctl.enableDamping = true; ctl.maxDistance = 600; ctl.minDistance = 8; ctl.maxPolarAngle = 2.5;
scene.environment = new T.PMREMGenerator(R).fromScene(new T.RoomEnvironment(), .04).texture; scene.environmentIntensity = .75;
const sun = new T.DirectionalLight(0xffffff, 2.2); sun.position.set(70, 150, 90); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -120, right: 120, top: 120, bottom: -120, near: 10, far: 400 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .7; scene.add(sun);
const rim = new T.DirectionalLight(0xffffff, 1.1); rim.position.set(-120, 70, -90); scene.add(rim);
const ground = mesh(new T.PlaneGeometry(900, 900), new T.ShadowMaterial({ opacity: .28 }), 0, 0, 0); ground.rotation.x = -PI / 2; ground.receiveShadow = true; scene.add(ground);
const lines = grp(), lm = new T.MeshBasicMaterial({ color: 0x888e8c, transparent: true, opacity: .35 }); for (let i = -7; i <= 7; i++) lines.add(mesh(new T.BoxGeometry(.5, .02, 110), lm, i * 24, .02, 0)); scene.add(lines);

buildBody(); buildEngine(); buildChassis(); bake(car); scene.add(car);
const G0 = Object.values(PARTS).flat(); G0.forEach(g => { g.userData.meshes = []; g.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !p.userData.id) p = p.parent; if (p === g) { g.userData.meshes.push(o); o.userData.pid = g.userData.id; } }); });

// ---- 狀態 ----
const S = { tab: 'parts', sel: null, tour: null, step: 0, off: new Set(), only: null, shell: 'ghost', ex: 0, exT: 0, run: true, slow: .05, open: 0, openT: 0, focus: null };
const sim = { on: true, crank: 0, we: 80, v: 0, th: 0, disc: 0, wd: 0, out: 0, wl: 0, wr: 0, fl: 0, fr: 0, thr: 0, clutch: 0, brake: 0, gear: 'N', steer: 0, auto: true, shift: 0, next: null, bump: { 1: 0, '-1': 0, r: 0 }, msg: '' };
const BODY = new Set([...all('body', 'glass'), 'headliner']), CAB = new Set([...all('cabin', 'unibody'), 'weather']);

function modes() {
  const t = S.tour && TOURS[S.tour.i], st = t && t.steps[S.tour.s][2] || {}, show = t && new Set(st.show || t.show), gh = t && new Set(st.ghost || (st.show ? [] : t.ghost)), foc = S.focus && new Set(S.focus);
  return id => {
    if (t) return show.has(id) ? 'solid' : gh.has(id) ? 'ghost' : 'hide';
    if (S.iso && S.sel) return id === S.sel ? 'solid' : BODY.has(id) ? 'faint' : CAT[id].sys === CAT[S.sel].sys || SHELL.includes(id) ? 'ghost' : 'hide';
    if (foc) return foc.has(id) ? 'solid' : BODY.has(id) || CAB.has(id) ? 'faint' : 'ghost';
    const sys = CAT[id].sys; if (S.only) return sys === S.only ? 'solid' : id === S.sel ? 'solid' : 'hide'; if (S.off.has(sys)) return 'hide';
    if (BODY.has(id)) return S.shell === 'solid' ? 'solid' : S.shell === 'ghost' ? (id === S.sel ? 'solid' : 'faint') : id === S.sel ? 'solid' : 'hide';
    if (CAB.has(id) && S.shell === 'ghost' && id !== S.sel) return 'ghost';
    if (S.sel && S.shell !== 'solid' && SHELL.includes(id) && !SHELL.includes(S.sel)) return 'ghost';
    return 'solid';
  };
}
function paint() {
  const f = modes();
  for (const g of G0) {
    const id = g.userData.id, m = f(id), sel = id === S.sel; g.userData.mode = m;
    for (const o of g.userData.meshes) {
      const a = o.material, u = a.userData; o.visible = m !== 'hide'; const gh = m === 'ghost' || m === 'faint';
      const tr = gh || u.tr; if (a.transparent !== tr) { a.transparent = tr; a.needsUpdate = true; } a.opacity = gh ? Math.min(u.op, m === 'faint' ? .1 : .13) : u.op; a.depthWrite = gh ? false : u.dw; if (u.dark) a.color.setHex(gh ? 0xaebcc0 : u.col); o.renderOrder = gh ? 5 : u.tr ? 4 : 0;
      a.emissive.setHex(sel ? 0xc42a1c : u.em); a.emissiveIntensity = sel ? .42 : 1; o.castShadow = m === 'solid' && !u.tr; o.receiveShadow = m === 'solid';
    }
  }
}
// ---- 相機 ----
let fly = null;
const HOME = () => innerWidth < 861 ? [[205, 105, 245], [-2, 22, 0]] : [[176, 84, 214], [2, 20, 0]];
function goto(p, t, ms = 900) { const fit = Math.max(1, 1.45 / cam.aspect), a = V(...t), b = V(...p).sub(a).multiplyScalar(fit).add(a); if (still) { cam.position.copy(b); ctl.target.copy(a); return; } fly = { t0: performance.now(), ms, p0: cam.position.clone(), q0: ctl.target.clone(), p1: b, q1: a }; }
const bb = g => { const b = new T.Box3(); g.updateWorldMatrix(true, true); g.userData.meshes.forEach(o => { if (o.isInstancedMesh) return b.expandByPoint(g.getWorldPosition(V(0, 0, 0))); o.geometry.boundingBox || o.geometry.computeBoundingBox(); b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)); }); return b; };
function frame(ids, wide = 1) { const b = new T.Box3(); ids.forEach(i => (PARTS[i] || []).forEach((g, k) => { if (g.userData.meshes.length && (ids.length > 1 || k < 2 || true)) b.union(bb(g)); })); const c = b.getCenter(V(0, 0, 0)), r = Math.max(6, b.getSize(V(0, 0, 0)).length() / 2), d = r * 3.6 * wide, dir = cam.position.clone().sub(ctl.target).normalize(); dir.y = clamp(dir.y, .2, .75); goto(c.clone().add(dir.normalize().multiplyScalar(d)).toArray(), c.toArray(), 800); }
ctl.addEventListener('start', () => fly = null);

// ---- 流體與電流 ----
const e = (...p) => p.map(([x, y, z]) => [x + ENG.x0, y + ENG.y0, z]), J = a => a.flat();
const flowDefs = {
  fuel: [[0xe0a21c, [...A.fl, ...e([22, 1.8, -8], [22, 2.9, -7.4], [21.8, 7, -7.6], [20.6, 12.5, -4.4], [17, 14.8, -1.8], [14, 15, -1])], 70, .1]],
  air: J([1, -1].map(s => J(A.cyl.filter(c => c.s === s).map(c => [[0x3d8fd6, e([11 + s * 9, 19.8, s * 6], [11 + s * 5, 19.8, s * 4], [11, 19, s * 1.4], [11, 15, s * 1.4], [11, 12, 1.6 * s], [lerp(11, c.v.int.vx, .75), 11.2, 3.2 * s], [c.v.int.vx, 8.6, 6 * s]), 9, .35]])))),
  exh: J([1, -1].map(s => [...A.cyl.filter(c => c.s === s).map(c => [0x6d6f71, e([c.v.exh.vx, 6, 8], [c.v.exh.vx, 5.2, 9.2], [lerp(c.v.exh.vx, 5, .55), 2.6, 11], [5, .4, 10.6]).map(p => [p[0], p[1], p[2] * s]), 6, .6]), [0x6d6f71, [[38, 15.4, 10.6 * s], [36.4, 11.6, 9.8 * s], [34, 8, 9.4 * s], [28, 6.6, 8.4 * s], [8, 6.4, 8 * s], [0, 7, 11 * s], [-19.5, 7, 11 * s], [-34, 8, 13 * s], [-44, 15, 13.4 * s], [-54, 19.4, 13.6 * s], [-64, 14, 16.4 * s], [-72, 11.4, 17.2 * s], [-100, 11.4, 17.2 * s]], 60, .22]])),
  cool: J([1, -1].map(s => [[0x2f7fd0, [[73.6, 30, 5 * s], [73.6, 15, 6 * s], [72.4, 14, 7], [68, 13.4, 7.6], [62, 14.4, 7.4], [58, 16.8, 5.4], [57, 20.4, 0], [55, 22.4, 4.4 * s], [52, 19, 7 * s], [36, 19, 7 * s]], 34, .14], [0xd6402f, [[36, 19, 7 * s], [35, 23.4, 9 * s], [44, 24.4, 9 * s], [52, 25, 6 * s], [54, 25.4, 1.2], [56.6, 26.4, 1.2], [60, 29.6, 2], [66, 31.6, 5], [72, 31.8, 6], [73.6, 32, 3 * s], [73.6, 30, 5 * s]], 34, .14]])),
  oil: [[0xd9971f, e([12.5, -7, 0], [12.5, -5.8, .6], [14, -4.6, 1.8], [17.6, -3, 2], [18.4, -2, -3], [17.4, -.4, -7.6], [16, 1, -4.6], [16, 3, -2.6], [.6, 3, -2.6]), 34, .18], ...[.6, 6.5, 10.9, 15.3, 19.8].map(x => [0xd9971f, e([x, 3, -2.6], [x, 1.4, -.4], [x, 0, 0], [x, -1.5, 1], [x, -5, 2]), 7, .4]), ...J(A.cyl.map(c => [[0xd9971f, e([c.v.int.vx, 5.2, 0], [c.v.int.vx, 7.2, 1.2 * c.s], [c.v.int.vx, 11.4, 6.7 * c.s], [c.v.int.vx, 11, 7.8 * c.s], [c.v.int.vx, 7, 8.6 * c.s], [c.v.int.vx, 2, 4.8 * c.s], [c.v.int.vx, -5, 3 * c.s]), 9, .25]]))],
  brake: ['fl', 'fr', 'r', 'rl', 'rr'].map(k => [0xe04a2f, k[0] === 'f' ? [...A.bl.m, ...A.bl[k].slice(1)] : k === 'r' ? [...A.bl.m, ...A.bl.r.slice(1)] : A.bl[k], k === 'r' ? 46 : k[0] === 'f' ? 30 : 12, 0]),
  start: [[0xf0c419, A.el.start, 26, .5], [0x3a6fd0, A.el.gnd, 12, .5]], charge: [[0x35a05a, A.el.charge, 26, .4]], ign: [[0xf0c419, A.el.ign, 36, .35]]
};
const flows = {}, dot = new T.SphereGeometry(.42, 10, 8), mtx = new T.Matrix4();
for (const k in flowDefs) flows[k] = flowDefs[k].map(([c, pts, n, sp]) => { const im = new T.InstancedMesh(dot, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .95, depthTest: false }), n); im.frustumCulled = false; im.renderOrder = 20; im.visible = false; car.add(im); return { im, c: curve(pts, .3), n, sp, t: 0 }; });
const hv = Object.fromEntries(Object.entries(A.wires).map(([n, p]) => { const o = tube(p.map(q => q.clone()), .32, new T.MeshBasicMaterial({ color: 0xffd23a, depthTest: false, transparent: true }), 30); o.position.set(ENG.x0, ENG.y0, 0); o.renderOrder = 21; o.visible = false; car.add(o); return [n, o]; }));

// ---- 標籤 ----
const nm = id => tx(CAT[id].zh, CAT[id].en), sysNm = k => tx(SYS[k][0], EN_SYS[k]);
const lab = $('labels'); let L = [];
function labels() {
  const t = S.tour && TOURS[S.tour.i].steps[S.tour.s][2]; let ids = t ? t.labels || [] : S.sel ? [S.sel] : S.focus || [];
  L = ids.map(id => ({ id, txt: nm(id), g: pick(id) })).filter(l => l.g); if (t && t.cyl) L = A.cyl.map(c => ({ txt: tx('第 ' + c.n + ' 缸', 'Cylinder ' + c.n), g: c.piston.children.find(x => x.userData.id === 'piston'), c }));
  lab.innerHTML = '<svg>' + L.map(() => '<line/><circle r="4"/>').join('') + '</svg>' + L.map(l => `<div>${l.txt}</div>`).join('');
  L.forEach((l, i) => { l.el = lab.children[i + 1]; l.ln = lab.firstChild.children[i * 2]; l.ci = lab.firstChild.children[i * 2 + 1]; });
}
const pick = id => (PARTS[id] || []).filter(g => g.userData.meshes.length).sort((a, b) => bb(a).getCenter(V(0, 0, 0)).distanceTo(cam.position) - bb(b).getCenter(V(0, 0, 0)).distanceTo(cam.position))[0];
function drawLabels() {
  const w = view.clientWidth, h = view.clientHeight, P = L.map(l => { const p = bb(l.g).getCenter(V(0, 0, 0)).project(cam); return { l, x: (p.x + 1) / 2 * w, y: (1 - p.y) / 2 * h, off: p.z > 1 || Math.abs(p.x) > 1.02 || Math.abs(p.y) > 1.02 }; });
  const side = { l: [], r: [] }; P.forEach(p => { for (const o of [p.l.el, p.l.ln, p.l.ci]) o.style.display = p.off ? 'none' : ''; if (!p.off) (p.x < w / 2 ? side.l : side.r).push(p); });
  for (const k in side) { let last = 70; side[k].sort((a, b) => a.y - b.y).forEach(p => { const el = p.l.el, W = el.offsetWidth, H = el.offsetHeight; let y = clamp(p.y - 44, last, h - 90), x = clamp(k === 'l' ? p.x - W - 46 : p.x + 46, 8, w - W - 8); last = y + H + 5; el.style.transform = `translate(${x}px,${y}px)`; const ax = { x1: p.x, y1: p.y, x2: k === 'l' ? x + W : x, y2: y + H / 2 }; for (const q in ax) p.l.ln.setAttribute(q, ax[q]); p.l.ci.setAttribute('cx', p.x); p.l.ci.setAttribute('cy', p.y); if (p.l.c) el.style.background = p.l.c.stroke === 0 ? '#c42a1c' : ''; }); }
}

// ---- 側欄 ----
const body = $('body'), card = $('card');
function select(id, move = true) { S.sel = id; S.iso = !!id && move && !S.tour && !BODY.has(id); if (id && !S.tour) S.focus = null; if (id && move && S.shell === 'solid' && !BODY.has(id)) { S.shell = 'ghost'; shellUI(); } paint(); labels(); drawCard(); document.querySelectorAll('[data-part]').forEach(b => b.setAttribute('aria-pressed', b.dataset.part === id)); if (id && move) frame([id]); }
function drawCard() {
  const c = CAT[S.sel]; card.hidden = !c; if (!c) return;
  card.innerHTML = `<header><div><h2>${LANG === 'en' ? c.en : c.zh}</h2>${LANG === 'en' ? '' : `<div class="en">${c.en}</div>`}</div><button id="cx" aria-label="${tp('關閉說明', 'Close details')}">${tx('關閉', 'Close')}</button></header><b>${tx('功能與運作', 'What it does')}</b><p>${tx(c.what, c.whatE)}</p><b>${tx('復車時看什麼', 'What to check')}</b><p>${tx(c.look, c.lookE)}</p><div class="row"><button id="cz">${tx('拉近看', 'Zoom in')}</button>${S.tour ? '' : `<button id="co">${tx(`只看「${SYS[c.sys][0]}」`, 'Only ' + EN_SYS[c.sys].toLowerCase())}</button>`}</div>`; card.scrollTop = 0;
  $('cx').onclick = () => select(null); $('cz').onclick = () => frame([c.id], .8); if ($('co')) $('co').onclick = () => { S.iso = false; S.only = S.only === c.sys ? null : c.sys; S.focus = null; paint(); tab('parts'); frame(all(S.only || c.sys)); };
}
const chips = ids => `<div class="list">${ids.map(i => `<button data-part="${i}" aria-pressed="${i === S.sel}">${nm(i)}</button>`).join('')}</div>`;
let openSys = 'engine', query = '';
const V0 = {
  parts() {
    body.innerHTML = `<input id="q" type="search" placeholder="${LANG === 'en' ? 'Search parts' : LANG === 'zh' ? '搜尋零件，中英文都可以' : '搜尋零件 Search parts'}" aria-label="${tp('搜尋零件', 'Search parts')}" value="${query.replace(/["<&]/g, '')}"><div id="pl"></div>`;
    const draw = () => {
      const q = query.trim().toLowerCase();
      $('pl').innerHTML = q ? chips(RAW.filter(r => (r[2] + r[3] + (LANG === 'en' ? CAT[r[0]].whatE : r[4])).toLowerCase().includes(q)).map(r => r[0])) : `<p class="mute">${tx(`${RAW.length} 種零件，分成 ${Object.keys(SYS).length} 個系統。${S.only ? `目前只顯示「${SYS[S.only][0]}」。` : ''}`, `${RAW.length} kinds of parts in ${Object.keys(SYS).length} systems.${S.only ? ` Showing only ${EN_SYS[S.only].toLowerCase()}.` : ''}`)}</p>${S.only || S.off.size ? `<button id="alls">${tx('顯示全部系統', 'Show all systems')}</button>` : ''}` + Object.entries(SYS).map(([k, [n, c]]) => { const ids = all(k); return `<div class="sys"><div><button class="nm" data-open="${k}" aria-expanded="${openSys === k}"><i style="background:${c}"></i><span>${sysNm(k)}</span><small>${ids.length}</small></button><button class="only" data-only="${k}">${S.only === k ? tx('取消', 'Clear') : tx('只看', 'Only')}</button><button class="eye" data-eye="${k}" aria-pressed="${!S.off.has(k)}" aria-label="${tp('顯示' + n, 'Show ' + EN_SYS[k])}">${tx('顯示', 'Show')}</button></div>${openSys === k ? chips(ids) : ''}</div>`; }).join('');
      if ($('alls')) $('alls').onclick = () => { S.only = null; S.off.clear(); paint(); draw(); goto(...HOME()); };
    };
    draw(); $('q').oninput = ev => { query = ev.target.value; draw(); };
    $('pl').onclick = ev => { const d = ev.target.closest('button')?.dataset || {}; if (d.open) { openSys = openSys === d.open ? null : d.open; draw(); } if (d.only) { S.only = S.only === d.only ? null : d.only; openSys = d.only; S.focus = null; paint(); draw(); S.only ? frame(all(S.only)) : goto(...HOME()); } if (d.eye) { S.off.has(d.eye) ? S.off.delete(d.eye) : S.off.add(d.eye); S.only = null; paint(); draw(); } };
  },
  tours() {
    if (!S.tour) { body.innerHTML = `<p class="mute">${tx('選一個系統，畫面會只留下相關零件並慢動作運轉。', 'Pick a system. The view keeps only its parts and runs them in slow motion.')}</p>` + TOURS.map((t, i) => `<button class="tour" data-tour="${i}"><b>${tx(t.zh, t.en)}</b><span>${tx(t.sub, t.subE)}</span></button>`).join(''); return; }
    const t = TOURS[S.tour.i], last = S.tour.s === t.steps.length - 1;
    body.innerHTML = `<button id="bk">${tx('所有系統', 'All systems')}</button><h2 style="margin:14px 0 12px">${tx(t.zh, t.en)}</h2>${t.steps.map((s, i) => `<button class="step${i === S.tour.s ? ' on' : ''}" data-step="${i}"><b>${tx(s[0], t.stepsE[i][0])}</b><p>${tx(s[1], t.stepsE[i][1])}</p></button>`).join('')}${t.demo.gas ? `<div class="key"><span style="background:#2f7db8">${tx('進氣', 'Intake')}</span><span style="background:#7650b0">${tx('壓縮', 'Compression')}</span><span style="background:#c9381f">${tx('做功', 'Power')}</span><span style="background:#66696b">${tx('排氣', 'Exhaust')}</span></div>` : ''}${t.gears ? `<h3>${tx('直接換檔看看', 'Try the gears')}</h3><div class="gate">${['1', '2', '3', '4', 'N', 'R'].map(g => `<button data-dg="${g}" aria-pressed="${demo().gear === g}">${g}</button>`).join('')}</div>` : ''}<div class="row"><button id="pv" ${S.tour.s ? '' : 'disabled'}>${tx('上一步', 'Back')}</button><button id="nx">${last ? tx('下一個系統', 'Next system') : tx('下一步', 'Next')}</button></div><h3>${tx('這個系統的零件', 'Parts in this system')}</h3>${chips((t.steps[S.tour.s][2].show || t.show))}`;
    $('bk').onclick = () => { S.tour = null; select(null, false); tab('tours'); goto(...HOME()); }; $('pv').onclick = () => step(S.tour.s - 1); $('nx').onclick = () => last ? startTour((S.tour.i + 1) % TOURS.length) : step(S.tour.s + 1);
  },
  drive() {
    body.innerHTML = `<div class="dash"><div><b id="rpm">0</b><span>${tx('轉速 rpm', 'Engine rpm')}</span></div><div><b id="kmh">0</b><span>${tx('時速 km/h', LANG === 'en' ? 'Speed, mph' : 'Speed')}</span></div><div><b id="gr">N</b><span id="rt"></span></div></div><div class="row" style="margin:0 0 8px"><button id="ig"></button><button id="rs">${tx('重新開始', 'Start over')}</button></div><p id="msg" role="status"></p>
${[['thr', tx('油門', 'Gas')], ['brake', tx('煞車', 'Brake')], ['clutch', tx('離合器', 'Clutch')]].map(([k, n]) => `<div class="ped"><label for="p-${k}">${n}</label><input id="p-${k}" type="range" min="0" max="1" step=".01" value="${sim[k]}"><output id="o-${k}"></output></div>`).join('')}<div class="ped"><label for="p-steer">${tx('方向盤', 'Steering')}</label><input id="p-steer" type="range" min="-.5" max=".5" step=".01" value="${-sim.steer}"><output id="o-steer"></output></div>
<div class="gate">${['1', '2', '3', '4', 'N', 'R'].map(g => `<button data-gear="${g}">${g}</button>`).join('')}</div><label class="ck"><input id="au" type="checkbox" ${sim.auto ? 'checked' : ''}><span>${tx('自動幫我踩離合器', 'Work the clutch for me')}</span></label>
<p class="mute">${tx('關掉自動離合器，就能體會放太快會熄火。鍵盤：W 油門、S 煞車、C 離合器、1–4、N、R。', 'Turn this off to feel how releasing the clutch too fast stalls the engine. Keys: W gas, S brake, C clutch, 1–4, N, R.')}</p><h3>${tx('用 3D 對照', 'See it in 3D')}</h3><div class="list"><button data-look="all">${tx('整車', 'Whole car')}</button><button data-look="engine">${tx('引擎', 'Engine')}</button><button data-look="trans">${tx('離合器與變速箱', 'Clutch and gearbox')}</button><button data-look="final">${tx('後軸', 'Rear axle')}</button><button data-look="steer">${tx('前輪與轉向', 'Front wheels and steering')}</button></div>
<details><summary>${tx('模擬怎麼算', 'How the simulation works')}</summary><p>${tx('額定數字採 271 hp／6,000 rpm 與 312 lb-ft／3,400 rpm，其餘扭力曲線為估計。齒比用近比 2.32、1.69、1.29、1.00，後軸比 3.50，車重假設 1,360 公斤。用途是理解操作，不是性能預測。', 'Rated figures are 271 hp at 6,000 rpm and 312 lb-ft at 3,400 rpm. The rest of the torque curve is estimated. It uses close-ratio gears (2.32, 1.69, 1.29, 1.00), a 3.50 rear axle and an assumed weight of 3,000 lb. It is for learning the controls, not predicting performance.')}</p></details>`;
    $('ig').onclick = ignite; $('rs').onclick = () => { reset(); V0.drive(); }; $('au').onchange = ev => { sim.auto = ev.target.checked; sim.clutch = 0; };
    ['thr', 'brake', 'clutch'].forEach(k => $('p-' + k).oninput = ev => { sim[k] = +ev.target.value; if (k === 'clutch' && sim.auto) { sim.auto = false; $('au').checked = false; } }); $('p-steer').oninput = ev => sim.steer = -ev.target.value;
  },
  status() {
    body.innerHTML = `<p class="mute">${tx('依車主的信、規劃稿與筆記整理。點一項，車上會亮出位置。', 'Based on the owner\'s emails, build sheets and notes. Click an item to see where it is on the car.')}</p>` + STATUS.map((g, i) => `<h3>${tx(g[0], EN_STATUS[i][0])}</h3>` + g[1].map((r, j) => `<button class="st" data-st="${i}-${j}" aria-pressed="${S.st === i + '-' + j}"><b>${tx(r[0], EN_STATUS[i][1][j][0])}</b><span>${tx(r[2], EN_STATUS[i][1][j][1])}</span></button>`).join('')).join('') +
      `<details open><summary>${tx('模型的準確度', 'How accurate the model is')}</summary><ul style="padding-left:20px;margin:0"><li>${tx('依規格建模：軸距 108 吋、車長 181.6 吋、車寬 68.2 吋、缸徑與行程、點火順序、四速齒比、後軸比。', 'Built to specification: 108-inch wheelbase, 181.6-inch length, 68.2-inch width, bore and stroke, firing order, gear ratios and axle ratio.')}</li><li>${tx('示意：車身曲面、鑄件外形、管線走向、輪圈樣式、齒數與小五金。不能拿來量尺寸或訂料。', 'Approximate: body curves, casting shapes, line routing, wheel style, tooth counts and small hardware. Do not measure from it or order parts by it.')}</li><li>${tx('未對照實車：這是同型車的模型，選配以車上標牌為準。', 'Not compared with the actual car: this models the type. Go by the tags on the car for options.')}</li></ul></details>
<details><summary>${tx('資料來源', 'Sources')}</summary><ul style="padding-left:20px;margin:0">${[[tx('Ford 1965 Mustang AMA 規格表（原廠）', 'Ford AMA specifications, 1965 Mustang (factory)'), 'https://over-drive-magazine.com/wp-content/uploads/2022/10/1965_FORD_Mustang_AMA_Specs_1-40.pdf'], [tx('David Kee：Toploader 齒數', 'David Kee: Toploader tooth counts'), 'http://www.davidkeetoploaders.com/torqueandgear.htm'], [tx('OnAllCylinders：289 HI-PO 內部構造', 'OnAllCylinders: inside the 289 HI-PO'), 'https://www.onallcylinders.com/2026/09/04/inside-fords-mighty-289-hi-po-small-block/'], [tx('CJ Pony Parts：1965 規格與變速箱', 'CJ Pony Parts: 1965 specifications and transmissions'), 'https://www.cjponyparts.com/resources/1965-mustang-history'], [tx('EngineLabs：K-code 馬力與扭力', 'EngineLabs: K-code power and torque'), 'https://www.enginelabs.com/?p=249841'], [tx('Toploader 齒比與輸出軸', 'Toploader ratios and output shaft'), 'https://en.wikipedia.org/wiki/Ford_Toploader_transmission'], [tx('Speedway Motors：點火順序', 'Speedway Motors: firing order'), 'https://www.speedwaymotors.com/the-toolbox/engine-firing-order-1-8-4-3-6-5-7-2-gm-ford-mopar-and-more/145781'], [tx('HiPo Mustang eKschange：後軸標牌討論（論壇）', 'HiPo Mustang eKschange: axle tag discussion (forum)'), 'https://hipo-mustang.com/thread/4611-9-inch-rear-end-tag-code/']].map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></details>`;
  }
};
function tab(t) {
  if (t !== 'tours' && S.tour) { S.tour = null; S.sel = null; } if (t !== 'status') S.focus = null; S.st = null; if (S.tab !== t) { S.sel = null; if (t === 'drive') { S.only = null; S.off.clear(); } } S.tab = t;
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); V0[t](); paint(); labels(); drawCard(); body.scrollTop = 0;
}
function startTour(i) { S.tour = { i, s: 0 }; S.sel = null; S.exT = 0; $('ex').value = 0; step(0); body.scrollTop = 0; }
function step(s) { S.tour.s = s; S.tour.gear = null; const t = TOURS[S.tour.i], o = t.steps[s][2]; V0.tours(); drawCard(); paint(); labels(); goto(...(o.cam || t.cam)); }
const demo = () => { const t = TOURS[S.tour.i], d = { ...t.demo, ...t.steps[S.tour.s][2].demo }; if (S.tour.gear) d.gear = S.tour.gear; return d; };
$('tabs').onclick = ev => { const t = ev.target.dataset.tab; if (t) { const was = S.tour; tab(t); if (was || t === 'drive') goto(...HOME()); } };
body.addEventListener('click', ev => {
  const d = ev.target.closest('button')?.dataset; if (!d) return;
  if (d.part) select(d.part === S.sel ? null : d.part, !S.tour || true); if (d.tour) startTour(+d.tour); if (d.step) step(+d.step); if (d.dg) { S.tour.gear = d.dg; body.querySelectorAll('[data-dg]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dg === d.dg)); } if (d.gear) shift(d.gear);
  if (d.look) { S.only = null; S.shell = 'ghost'; shellUI(); const F = { engine: [eng, 1], trans: [drv.slice(0, 12), 1.1], final: [['ringgear', 'spider', 'pinion', 'axleshaft'], .9], steer: [all('steer'), 1.1] }[d.look]; S.focus = F ? [...F[0], ...(d.look === 'steer' ? ['tire'] : [])] : null; paint(); L = []; lab.innerHTML = ''; F ? frame(F[0], F[1]) : goto(...HOME()); }
  if (d.st) { const [i, j] = d.st.split('-'), r = STATUS[i][1][j]; S.sel = null; S.st = d.st; S.focus = r[1]; body.querySelectorAll('.st').forEach(b => b.setAttribute('aria-pressed', b.dataset.st === d.st)); paint(); labels(); drawCard(); frame(r[1]); }
});
const shellUI = () => document.querySelectorAll('[data-shell]').forEach(b => b.setAttribute('aria-pressed', b.dataset.shell === S.shell));
document.querySelectorAll('[data-shell]').forEach(b => b.onclick = () => { S.shell = b.dataset.shell; S.focus = null; S.iso = false; if (S.tour) { S.tour = null; tab('tours'); } shellUI(); paint(); labels(); });
$('ex').oninput = ev => S.exT = +ev.target.value; $('run').onclick = () => { S.run = !S.run; $('run').setAttribute('aria-pressed', S.run); }; $('slow').onchange = ev => S.slow = +ev.target.value;
$('open').onclick = () => { S.openT = 1 - S.openT; $('open').setAttribute('aria-pressed', !!S.openT); if (S.openT && S.shell === 'hide') { S.shell = 'solid'; shellUI(); paint(); } }; $('home').onclick = () => { S.exT = 0; S.iso = false; $('ex').value = 0; S.focus = null; paint(); const t = S.tour && TOURS[S.tour.i]; t ? goto(...(t.steps[S.tour.s][2].cam || t.cam)) : goto(...HOME()); };

// ---- 點選 ----
const ray = new T.Raycaster(), mp = new T.Vector2(); let dn = null;
R.domElement.addEventListener('pointerdown', ev => dn = [ev.clientX, ev.clientY]);
R.domElement.addEventListener('pointerup', ev => { if (!dn || Math.hypot(ev.clientX - dn[0], ev.clientY - dn[1]) > 5) return; const r = R.domElement.getBoundingClientRect(); mp.set((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2); ray.setFromCamera(mp, cam); const h = ray.intersectObjects(G0.flatMap(g => g.userData.mode === 'solid' ? g.userData.meshes : []), false)[0]; select(h ? h.object.userData.pid : null, false); });

// ---- 駕駛物理 ----
const TQ = table([0, 90], [500, 170], [1000, 235], [2000, 285], [3400, 312], [4500, 288], [6000, 237], [6800, 180]);
function reset() { Object.assign(sim, { on: true, crank: 0, we: 80, v: 0, thr: 0, clutch: 0, brake: 0, gear: 'N', steer: 0, next: null, shift: 0, msg: ['引擎怠速中。先踩油門感受轉速，再選一檔起步。', 'The engine is idling. Press the gas to feel the revs, then pick 1st to pull away.'] }); }
function ignite() { if (sim.on) { sim.on = false; sim.msg = ['已熄火。', 'Engine off.']; } else if (sim.gear !== 'N' && sim.clutch < .7 && !sim.auto) sim.msg = ['還在檔位上。先踩離合器或排回空檔，再發動。', 'Still in gear. Press the clutch or select neutral, then start.']; else { sim.crank = 1.1; sim.msg = ['起動馬達帶動飛輪。', 'The starter is turning the flywheel.']; } }
function shift(g) { if (g === sim.gear) return; if (g === 'R' && sim.v > 1) return sim.msg = ['倒檔沒有同步器，要停穩才能入檔。', 'Reverse has no synchronizer. Stop fully first.']; if (sim.auto) { sim.next = g; sim.shift = .5; } else if (sim.clutch < .6 && g !== 'N') sim.msg = ['離合器沒踩到底，齒輪會磨。先踩下再換檔。', 'The clutch is not fully down, so the gears would grind. Press it, then shift.']; else { sim.gear = g; say(g); } }
const say = g => sim.msg = g === 'N' ? ['空檔。引擎轉動，但主軸沒有鎖住任何齒輪。', 'Neutral. The engine turns, but no gear is locked to the main shaft.'] : g === 'R' ? ['倒檔。惰輪讓輸出反轉。', 'Reverse. The idler gear reverses the output.'] : g === '4' ? ['四檔直接連通，傳動軸與引擎同速。', '4th is straight through. The driveshaft turns at engine speed.'] : [`${'一二三'[g - 1]}檔，引擎轉 ${TR.g[g].toFixed(2)} 圈，傳動軸轉 1 圈。`, `${['1st', '2nd', '3rd'][g - 1]} gear. The engine turns ${TR.g[g].toFixed(2)} times for each driveshaft turn.`];
const ratio = g => g === 'N' ? 0 : TR.g[g] * TR.fd * (g === 'R' ? -1 : 1), WR = .318;
function physics(dt) {
  const s = sim; if (s.crank > 0) { s.crank -= dt; s.we += (22 - s.we) * dt * 6; if (s.crank <= 0) { s.on = true; s.we = 75; s.msg = ['發動成功，發電機開始供電。', 'Running. The alternator now supplies the power.']; } }
  if (s.auto) { let c = 0; const rpm = s.we * 9.55, vg = Math.abs(s.v); if (s.gear !== 'N' && s.on && Math.abs(ratio(s.gear) * s.v / WR) * 9.55 < 950) c = s.thr > .03 ? clamp(1 - (rpm - 900) / 900, .3, 1) * .75 + .1 : 1; if (s.shift > 0) { s.shift -= dt; c = 1; if (s.next && s.shift < .25) { s.gear = s.next; say(s.next); s.next = null; } } s.clutch += (c - s.clutch) * Math.min(1, dt * 12); }
  const n = 24, h = dt / n, cap = 620 * (1 - sstep(.3, .75, s.clutch)), k = ratio(s.gear), I = .32, Lb = 1.356;
  for (let i = 0; i < n; i++) {
    const rpm = s.we * 9.55; let te = 0; if (s.on) { const idle = clamp((820 - rpm) / 260, 0, .55); te = rpm > 6700 ? -40 : TQ(rpm) * Lb * Math.max(s.thr, idle) - 14 - rpm * .009; } else if (s.crank <= 0) te = s.we > .5 ? -45 : 0;
    let tc = 0; if (k) { const wd = s.v / WR * k; tc = clamp((s.we - wd) * 38, -cap, cap); s.wd = wd; } else s.wd += (s.we - s.wd) * Math.min(1, h * cap * .03) - s.wd * h * (cap < 50 ? 1.2 : 0);
    s.we = Math.max(0, s.we + (te - tc) / I * h); let F = tc * k * .88 / WR - .42 * s.v * Math.abs(s.v); const res = 180 + s.brake * 9500, a = F / 1360; let v = s.v + a * h; const dv = res / 1360 * h; v = Math.abs(v) <= dv ? 0 : v - Math.sign(v) * dv; s.v = v;
  }
  if (s.on && s.we < 34) { s.on = false; s.msg = ['熄火了。離合器放太快，或煞停時沒有踩離合器。', 'Stalled. The clutch came up too fast, or it was not pressed while stopping.']; }
}
// ---- 每格更新 ----
let last = performance.now(), clock = 0, k0 = 1, roll = 0;
function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000); last = now; const go = S.run ? 1 : 0; clock += dt * go;
  let q = { gear: 'N', clutch: 0, brake: 0, thr: 0, steer: 0, bump: { 1: 0, '-1': 0, r: 0 }, mph: 0 }, we = 0, wd = 0, wo = 0, wL = 0, wR = 0, sl = S.slow, fl = [], D = null;
  const o1 = (1 - Math.cos(clock * 1.5)) / 2, osc = v => v === 'osc' ? sstep(.15, .85, o1) : v || 0;
  if (S.tour) {
    D = demo(); sl = Math.min(1, S.slow); we = D.rpm / 9.55; q.gear = D.gear || 'N'; q.clutch = osc(D.clutch); q.brake = osc(D.brake); q.thr = D.thr === 'osc' ? o1 * .9 : 0; q.steer = D.steer ? Math.sin(clock * .9) * .45 : 0;
    if (D.bump === 'osc') { q.bump = { 1: Math.sin(clock * 2.2) * 2, '-1': Math.sin(clock * 2.2 + .5) * 2, r: Math.sin(clock * 2.2 - 1) * 2 }; } else if (D.bump === 'roll') { const b = Math.sin(clock * 1.8) * 2; q.bump = { 1: b, '-1': -b, r: 0 }; }
    S.wd ??= 0; const tgt = we * (1 - sstep(.35, .7, q.clutch)); S.wd += (tgt - S.wd) * Math.min(1, dt * 3); wd = S.wd; wo = q.gear === 'N' ? 0 : wd / TR.g[q.gear] * (q.gear === 'R' ? -1 : 1); const w = wo / TR.fd, df = D.diff || 0; wL = w * (1 - df); wR = w * (1 + df); if (D.roll) { S.rl = (S.rl ?? 30) + ((1 - q.brake) * 26 + 2 - (S.rl ?? 30)) * dt * 2; wL = wR = S.rl; }
    fl = TOURS[S.tour.i].steps[S.tour.s][2].flows || TOURS[S.tour.i].flows || [];
  } else {
    if (S.tab === 'drive') { if (go) physics(dt); } else { sim.we += ((sim.on ? 82 : 0) - sim.we) * dt * 2; sim.v *= 1 - Math.min(1, dt * 2); sim.gear = 'N'; sim.wd = sim.we; sim.thr = sim.brake = sim.clutch = 0; }
    we = sim.we; wd = sim.wd; const w = sim.v / WR; wo = w * TR.fd; if (sim.gear === 'N') wo = w * TR.fd; const tk = Math.tan(sim.steer) * 28 / 108; wL = w * (1 - tk); wR = w * (1 + tk); Object.assign(q, { gear: sim.gear, clutch: sim.clutch, brake: sim.brake, thr: sim.thr, steer: sim.steer, mph: Math.abs(sim.v) * 2.237 });
  }
  const f = dt * go * sl; sim.th = (sim.th + we * f * 180 / PI) % 1440; sim.disc += wd * f; sim.out += wo * f; sim.wl += wL * f; sim.wr += wR * f; sim.fl += wL * f; sim.fr += wR * f;
  A.showGas = D ? !!D.gas : S.tab !== 'drive' && S.shell === 'hide' && false; A.noSpark = !D && !sim.on; animEngine(sim.th % 720);
  S.ex += (S.exT - S.ex) * Math.min(1, dt * 7); S.open += (S.openT - S.open) * Math.min(1, dt * 4);
  animChassis({ ...q, th: sim.th, disc: sim.disc, out: sim.out, wl: sim.wl, wr: sim.wr, fl: sim.fl, fr: sim.fr, k: Math.min(1, dt * 9) });
  A.starter.position.x = -1.4 + ((D && D.crank && D.rpm < 300) || sim.crank > 0 ? .9 : -.6); A.starter.rotation.x = sim.th * PI / 180 * 7;
  const x = S.ex * 1.15; if (Math.abs(S.ex - (S.exL ?? 9)) > 1e-4) { G0.forEach(g => g.position.copy(g.userData.ex).multiplyScalar(x)); S.exL = S.ex; }
  A.door1.rotation.y = S.open * 1.05; A['door-1'].rotation.y = -S.open * 1.05; A.hood.rotation.z = S.open * .85; A.deck.rotation.z = -S.open * .9;
  roll = (roll + (S.tour ? 0 : sim.v * 39.37 * f)) % 24; lines.position.x = -roll; lines.visible = !S.tour;
  const ds = clamp(cam.position.distanceTo(ctl.target) / 95, .3, 2);
  for (const k in flows) { const on = fl.includes(k); for (const w of flows[k]) { w.im.visible = on; if (!on) continue; w.t += k === 'brake' ? (q.brake - (S.pb ?? 0)) * .16 : w.sp * dt * go; for (let i = 0; i < w.n; i++) { const p = w.c.getPoint((((i / w.n + w.t) % 1) + 1) % 1); mtx.makeScale(ds, ds, ds).setPosition(p.x, p.y, p.z); w.im.setMatrixAt(i, mtx); } w.im.instanceMatrix.needsUpdate = true; } } S.pb = q.brake;
  const hvOn = S.tour && TOURS[S.tour.i].id === 'spark'; A.cyl.forEach(c => hv[c.n].visible = !!hvOn && (c.p > 690 || c.p < 24));
  if (fly) { const t = clamp((now - fly.t0) / fly.ms, 0, 1), s = t * t * (3 - 2 * t); cam.position.lerpVectors(fly.p0, fly.p1, s); ctl.target.lerpVectors(fly.q0, fly.q1, s); if (t >= 1) fly = null; }
  ctl.update(); R.render(scene, cam); if (L.length) drawLabels(); if (S.tab === 'drive' && $('rpm')) hud();
}
const put = (id, h) => { const n = $(id); if (n._h !== h) { n._h = h; n.innerHTML = h; } };
function hud() {
  const s = sim; $('rpm').textContent = Math.round(s.we * 9.55 / 10) * 10; $('kmh').textContent = Math.round(Math.abs(s.v) * (LANG === 'en' ? 2.237 : 3.6)); $('gr').textContent = s.gear; put('rt', s.gear === 'N' ? tx('空檔', 'Neutral') : TR.g[s.gear].toFixed(2) + ' : 1'); put('ig', s.on ? tx('熄火', 'Stop engine') : tx('發動', 'Start engine')); put('msg', tx(...s.msg));
  for (const k of ['thr', 'brake', 'clutch']) { $('o-' + k).textContent = Math.round(s[k] * 100) + '%'; if (document.activeElement !== $('p-' + k) || (k === 'clutch' && s.auto)) $('p-' + k).value = s[k]; } put('o-steer', Math.abs(s.steer) < .02 ? tp('正', '').trim() || 'Center' : s.steer > 0 ? tp('左', LANG === 'en' ? 'Left' : 'L') : tp('右', LANG === 'en' ? 'Right' : 'R')); body.querySelectorAll('[data-gear]').forEach(b => b.setAttribute('aria-pressed', b.dataset.gear === (s.next || s.gear)));
}
$('lang').onclick = ev => { const l = ev.target.closest('button')?.dataset.lang; if (!l || l === LANG) return; try { localStorage.setItem('mustang-lang', l); } catch { } const y = body.scrollTop; applyLang(l); V0[S.tab](); labels(); drawCard(); body.scrollTop = y; };
const keys = { w: 'thr', s: 'brake', c: 'clutch' };
addEventListener('keydown', ev => { if (S.tab !== 'drive' || /search|text/.test(ev.target.type || '') || ev.metaKey || ev.ctrlKey) return; const k = ev.key.toLowerCase(); if (keys[k]) { if (k === 'c' && sim.auto) { sim.auto = false; $('au').checked = false; } document.activeElement.blur?.(); sim[keys[k]] = k === 'w' ? .7 : 1; } else if ('1234nr'.includes(k)) shift(k.toUpperCase()); });
addEventListener('keyup', ev => { const k = keys[ev.key.toLowerCase()]; if (k && S.tab === 'drive') sim[k] = 0; });
const size = () => { const w = view.clientWidth, h = view.clientHeight; R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }; const viewSize = new ResizeObserver(size); viewSize.observe(view); size();
const theme = () => scene.background = new T.Color(getComputedStyle(document.body).backgroundColor); theme(); const themeWatch = new MutationObserver(theme); themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
if (still) { S.run = false; $('run').setAttribute('aria-pressed', false); }
{ const [p, t] = HOME(), a = V(...t); cam.position.copy(V(...p).sub(a).multiplyScalar(Math.max(1, 1.45 / cam.aspect)).add(a)); ctl.target.copy(a); } reset(); shellUI(); tab('parts'); requestAnimationFrame(tick); $('load').remove();
window.__m = { S, sim, cam, ctl, PARTS, goto, startTour, step, tab, select, frame, R, scene, physics, reset, shift };
}
