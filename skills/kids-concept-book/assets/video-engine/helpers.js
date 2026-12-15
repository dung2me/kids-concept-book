
// ════════════════════════════════════════════════════════════
//  놀이터 영상 엔진 · 공용 도우미 (생물물리/양자물리 놀이터 공통)
// ════════════════════════════════════════════════════════════

// ── 손가락 회전/확대 + 돋보기(부드럽게 다가가기·따라가기) ──
class TouchOrbit {
  constructor(cam, el) {
    this.cam = cam; this.target = new THREE.Vector3(); this.sph = new THREE.Spherical();
    this.minDistance = 1.2; this.maxDistance = 40; this.pts = new Map(); this.anim = null; this.follow = null;
    el.addEventListener('pointerdown', e => { el.setPointerCapture?.(e.pointerId); this.pts.set(e.pointerId, [e.clientX, e.clientY]); this.onUser?.(); });
    el.addEventListener('pointermove', e => {
      if (!this.pts.has(e.pointerId)) return;
      const [px, py] = this.pts.get(e.pointerId);
      if (this.pts.size === 1) {
        this.sph.theta -= (e.clientX - px) * .008;
        this.sph.phi = Math.min(Math.PI - .15, Math.max(.15, this.sph.phi - (e.clientY - py) * .008));
        this.pts.set(e.pointerId, [e.clientX, e.clientY]);
      } else {
        const before = [...this.pts.values()], d0 = Math.hypot(before[0][0] - before[1][0], before[0][1] - before[1][1]);
        this.pts.set(e.pointerId, [e.clientX, e.clientY]);
        const after = [...this.pts.values()], d1 = Math.hypot(after[0][0] - after[1][0], after[0][1] - after[1][1]);
        if (d0 > 0 && d1 > 0) this.sph.radius = Math.min(this.maxDistance, Math.max(this.minDistance, this.sph.radius * d0 / d1));
        this.anim = null;
      }
      this.apply();
    });
    const up = e => this.pts.delete(e.pointerId);
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
    el.addEventListener('wheel', e => { e.preventDefault(); this.anim = null; this.sph.radius = Math.min(this.maxDistance, Math.max(this.minDistance, this.sph.radius * (1 + e.deltaY * .001))); this.apply(); }, { passive: false });
  }
  sync() { this.sph.setFromVector3(this.cam.position.clone().sub(this.target)); this.apply(); }
  apply() { this.cam.position.setFromSpherical(this.sph).add(this.target); this.cam.lookAt(this.target); }
  // to: Vector3 | Object3D | () => Vector3, r: 거리, dir: [theta, phi] (선택)
  goTo(to, r, dur = .7, dir = null) {
    const get = typeof to === 'function' ? to : to?.isObject3D ? () => to.getWorldPosition(new THREE.Vector3()) : (v => () => v.clone())(Array.isArray(to) ? new THREE.Vector3(...to) : to);
    this.follow = (typeof to === 'function' || to?.isObject3D) ? get : null;
    this.anim = { t: 0, dur, t0: this.target.clone(), r0: this.sph.radius, r1: r, get, th0: this.sph.theta, ph0: this.sph.phi, th1: dir ? dir[0] : this.sph.theta, ph1: dir ? dir[1] : this.sph.phi };
  }
  update(dt) {
    const a = this.anim;
    if (a) {
      a.t = Math.min(a.dur, a.t + dt); const k = ease(a.t / a.dur);
      this.target.lerpVectors(a.t0, a.get(), k); this.sph.radius = lerp(a.r0, a.r1, k);
      this.sph.theta = lerp(a.th0, a.th1, k); this.sph.phi = lerp(a.ph0, a.ph1, k);
      if (a.t >= a.dur) this.anim = null;
      this.apply(); return;
    }
    if (this.follow) { this.target.lerp(this.follow(), Math.min(1, dt * 8)); this.apply(); }
  }
}

// ── 기본 도우미 ──
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));
const lerp = (a, b, t) => a + (b - a) * t;
const pulse = t => 1 + .12 * Math.sin(t * 6);
const seg = (t, a, b) => ease((t - a) / (b - a));           // a~b초 사이 0→1
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: .5 });
const emat = (c, k = .6) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: .4 });
const tmat = (c, o = .35) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .4, depthWrite: false });
function mesh(geo, c, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, c.isMaterial ? c : mat(c));
  m.position.set(x, y, z); return m;
}
const box = (w, h, d, c, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z);
const ball = (r, c, x, y, z) => mesh(new THREE.SphereGeometry(r, 24, 14), c, x, y, z);
const cyl = (rt, rb, h, c, x, y, z) => mesh(new THREE.CylinderGeometry(rt, rb, h, 20), c, x, y, z);
const hideAll = (...o) => o.forEach(x => x && (x.visible = false));
const showAll = (...o) => o.forEach(x => x && (x.visible = true));

// 글자 스프라이트: 글자 길이에 맞춰 폭이 늘어나요. size = 글자 높이(월드 단위)
function label(text, size = .45, color = '#fff', stroke = '#23324acc') {
  size *= (globalThis.LABEL_K || 1); // 폰처럼 좁은 화면이면 글자를 키워요
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), F = "78px Jua, 'Malgun Gothic', sans-serif";
  x.font = F; const w = Math.ceil(x.measureText(text).width) + 40;
  cv.width = Math.max(128, w); cv.height = 128;
  x.font = F; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = 14; x.lineJoin = 'round'; x.strokeStyle = stroke; x.strokeText(text, cv.width / 2, 68);
  x.fillStyle = color; x.fillText(text, cv.width / 2, 68);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.userData.base = [size * cv.width / 128, size]; s.scale.set(...s.userData.base, 1); s.renderOrder = 10; return s;
}
const setOpacity = (o, k) => o.traverse(m => { if (m.material) { m.material.transparent = true; m.material.opacity = k; } });
function line(pts, color, dashed = false) {
  const geo = new THREE.BufferGeometry().setFromPoints(pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p)));
  const m = dashed ? new THREE.LineDashedMaterial({ color, dashSize: .15, gapSize: .1 }) : new THREE.LineBasicMaterial({ color });
  const l = new THREE.Line(geo, m); if (dashed) l.computeLineDistances(); l.renderOrder = 5; return l;
}
// 화살표: 원점이 꼬리, 기본은 아래(-y). rotation.z = π/2 → 오른쪽, -π/2 → 왼쪽, π → 위
function arrow(len, color, w = .07) {
  const g = new THREE.Group();
  const shaft = cyl(w, w, len - .25, color, 0, -(len - .25) / 2, 0), tip = mesh(new THREE.ConeGeometry(w * 2.6, .25, 16), color, 0, -(len - .125), 0);
  tip.rotation.z = Math.PI; g.add(shaft, tip); return g;
}
// 원기둥 막대를 두 점 사이에 놓기 (막대는 높이 1짜리로 만들어 두기)
const _up = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
function stick(m, p, q) {
  _d.subVectors(q, p); const L = _d.length();
  m.position.addVectors(p, q).multiplyScalar(.5); m.scale.set(1, Math.max(L, 1e-4), 1);
  if (L > 1e-6) m.quaternion.setFromUnitVectors(_up, _d.multiplyScalar(1 / L));
}
const rod = (r, c) => mesh(new THREE.CylinderGeometry(r, r, 1, 12), c);
function bond(p, q, r = .07, c = '#cbd5e1') { const m = rod(r, c); stick(m, p, q); return m; }

// 별 반짝이 배경 (우주 장면용)
function starField(n = 400, R = 30, c = '#ffffff') {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(R * (.6 + .4 * Math.random())); pos.set([v.x, v.y, v.z], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ color: c, size: .12 }));
}
// 점구름 (전자 구름, 물방울 안개 등). spread(i) → Vector3
function dotCloud(n, spread, c = '#60a5fa', size = .06, o = .8) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = spread(i); pos.set([v.x, v.y, v.z], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ color: c, size, transparent: true, opacity: o, depthWrite: false }));
}
// 정규분포 난수 (전자 구름 퍼짐)
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

// ── 눈 달린 친구(효소·단백질·원자 캐릭터) ──
// critter(반지름, 색) → 그룹. 앞(+z)을 봐요. g.userData.body 를 흔들면 살아 있는 느낌.
function critter(r, c, { eyes = true, smile = true, squash = .85, eyeY = .22 } = {}) {
  const g = new THREE.Group(), body = new THREE.Group();
  const b = ball(r, c); b.scale.set(1, squash, 1); body.add(b);
  if (eyes) for (const s of [-1, 1]) {
    const ez = Math.sqrt(Math.max(.05, 1 - eyeY * eyeY)) * squash, w = ball(r * .22, '#ffffff', s * r * .33, r * eyeY * squash, r * ez * .92), p = ball(r * .11, '#1f2937', s * r * .33, r * eyeY * squash, r * (ez * .92 + .18));
    body.add(w, p);
  }
  if (smile) { const my = eyeY > .4 ? eyeY - .25 : -.05, mz = Math.sqrt(Math.max(.05, 1 - my * my)) * squash; const m = mesh(new THREE.TorusGeometry(r * .18, r * .04, 8, 16, Math.PI), '#1f2937', 0, r * my * squash, r * mz * .95); m.rotation.z = Math.PI; body.add(m); }
  g.add(body); g.userData.body = body; return g;
}
const wobble = (g, t, k = 1) => { const b = g.userData.body || g; b.scale.set(1 + .05 * k * Math.sin(t * 7), 1 - .05 * k * Math.sin(t * 7), 1); };

// ════════ 생물: DNA · RNA ════════
// 염기 색: A 빨강, T 노랑, G 초록, C 파랑, U(RNA) 주황
const BASE = { A: '#ef4444', T: '#facc15', G: '#22c55e', C: '#3b82f6', U: '#fb923c' };
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
const RPAIR = { A: 'U', T: 'A', G: 'C', C: 'G' };   // DNA 글자 → RNA 짝
const randSeq = (n, seed = 1) => { let s = seed; return Array.from({ length: n }, () => 'ATGC'[(s = (s * 9301 + 49297) % 233280) % 4]).join(''); };

// dnaModel(seq) : x축으로 누운 이중나선. 매 프레임 dna.update(돌림각, i => 벌어짐 0~1)
//  - bp[i].off (Vector3) 로 조각을 옮길 수 있고 (offA/offB 는 위/아래 가닥만), hideA/hideB 로 한 가닥만 숨기기, bp[i].cut = true 면 i와 i+1 사이 뼈대가 끊겨요.
//  - dna.posA(i)/posB(i): 현재 두 뼈대 구슬 위치, dna.x(i): i번째 칸의 x
function dnaModel(seq, o = {}) {
  const { rise = .34, R = .55, perTurn = 10, c1 = '#a78bfa', c2 = '#38bdf8', br = .1, gap = .9, x0 = null } = o;
  const g = new THREE.Group(), n = seq.length, bp = [];
  const sg = new THREE.SphereGeometry(br, 14, 10), rg = new THREE.CylinderGeometry(.065, .065, 1, 10), cg = new THREE.CylinderGeometry(.045, .045, 1, 8);
  const m1 = mat(c1), m2 = mat(c2), mb = {}; for (const k in BASE) mb[k] = mat(BASE[k]);
  const start = x0 ?? -(n - 1) * rise / 2;
  for (let i = 0; i < n; i++) {
    const s = seq[i], p = PAIR[s] || 'A';
    const a = new THREE.Mesh(sg, m1), b = new THREE.Mesh(sg, m2), ra = new THREE.Mesh(rg, mb[s]), rb = new THREE.Mesh(rg, mb[p]);
    const ca = new THREE.Mesh(cg, m1), cb = new THREE.Mesh(cg, m2);
    g.add(a, b, ra, rb, ca, cb); bp.push({ a, b, ra, rb, ca, cb, base: s, pair: p, off: new THREE.Vector3(), offA: new THREE.Vector3(), offB: new THREE.Vector3(), cut: false, hide: false });
  }
  const PA = [], PB = []; for (let i = 0; i < n; i++) { PA.push(V()); PB.push(V()); }
  const api = {
    group: g, bp, n, seq, rise, R,
    x: i => start + i * rise,
    posA: i => g.localToWorld(PA[i].clone()), posB: i => g.localToWorld(PB[i].clone()),
    localA: i => PA[i], localB: i => PB[i],
    update(spin = 0, openFn = null) {
      for (let i = 0; i < n; i++) {
        const B = bp[i], o = ease(openFn ? openFn(i) : 0), th = i * 2 * Math.PI / perTurn + spin, x = start + i * rise;
        PA[i].set(x, lerp(R * Math.cos(th), gap, o), lerp(R * Math.sin(th), 0, o)).add(B.off).add(B.offA);
        PB[i].set(x, lerp(-R * Math.cos(th), -gap, o), lerp(-R * Math.sin(th), 0, o)).add(B.off).add(B.offB);
        const mid = V(x, 0, 0).add(B.off), L = .42;
        const ea = mid.clone().lerp(PA[i].clone().add(V(0, -L, 0)), o), eb = mid.clone().add(B.offB).lerp(PB[i].clone().add(V(0, L, 0)), o);
        if (o < .01) eb.copy(ea);
        B.a.position.copy(PA[i]); B.b.position.copy(PB[i]);
        stick(B.ra, PA[i], ea); stick(B.rb, PB[i], eb);
        for (const m of [B.a, B.b, B.ra, B.rb]) m.visible = !B.hide;
        B.rb.visible = B.b.visible = !B.hide && !B.hideB;
        B.ra.visible = B.a.visible = !B.hide && !B.hideA;
      }
      for (let i = 0; i < n; i++) {
        const B = bp[i], ok = i < n - 1 && !B.cut && !B.hide && !bp[i + 1].hide;
        B.ca.visible = ok && !B.hideA && !bp[i + 1]?.hideA; B.cb.visible = ok && !B.hideB && !bp[i + 1]?.hideB && !B.cutB;
        if (ok) { stick(B.ca, PA[i], PA[i + 1]); stick(B.cb, PB[i], PB[i + 1]); }
      }
    },
  };
  api.update(0);
  return api;
}

// beadChain(글자들) : 구슬 사슬 (RNA, 아미노산 줄, 고분자 등). 매 프레임 chain.place(i => ({p, d, v}))
//  p: 구슬 위치, d: 염기 막대 방향(없으면 막대 숨김), v: 보임 여부
function beadChain(seq, o = {}) {
  const { color = '#fb923c', br = .1, stubLen = .42, colors = BASE, link = .045 } = o;
  const g = new THREE.Group(), n = seq.length, items = [];
  const sg = new THREE.SphereGeometry(br, 14, 10), rg = new THREE.CylinderGeometry(.065, .065, 1, 10), cg = new THREE.CylinderGeometry(link, link, 1, 8);
  const mbk = mat(color);
  for (let i = 0; i < n; i++) {
    const c = typeof colors === 'string' ? colors : (colors[seq[i]] || color);
    const bead = new THREE.Mesh(sg, o.beadColors ? mat(c) : mbk), stub = new THREE.Mesh(rg, mat(c)), con = new THREE.Mesh(cg, mbk);
    g.add(bead, stub, con); items.push({ bead, stub, con, base: seq[i], p: V(), v: false });
  }
  return {
    group: g, items, n,
    place(fn) {
      for (let i = 0; i < n; i++) {
        const it = items[i], r = fn(i) || { v: false };
        it.v = r.v !== false && !!r.p; it.bead.visible = it.v;
        if (!it.v) { it.stub.visible = false; continue; }
        it.p.copy(r.p); it.bead.position.copy(r.p);
        if (r.d) { it.stub.visible = true; stick(it.stub, r.p, r.p.clone().add(r.d.clone().setLength(stubLen))); } else it.stub.visible = false;
      }
      for (let i = 0; i < n; i++) {
        const it = items[i], nx = items[i + 1], ok = nx && it.v && nx.v; it.con.visible = !!ok;
        if (ok) stick(it.con, it.p, nx.p);
      }
    },
  };
}

// ════════ 원자 · 분자 ════════
const ELEM = {
  H: { c: '#f8fafc', r: .26, ko: '수소', p: 1 }, He: { c: '#67e8f9', r: .28, ko: '헬륨', p: 2 },
  C: { c: '#3f3f46', r: .36, ko: '탄소', p: 6 }, N: { c: '#3b82f6', r: .35, ko: '질소', p: 7 },
  O: { c: '#ef4444', r: .34, ko: '산소', p: 8 }, Na: { c: '#a78bfa', r: .42, ko: '나트륨', p: 11 },
  Al: { c: '#cbd5e1', r: .4, ko: '알루미늄', p: 13 }, Si: { c: '#d4a373', r: .4, ko: '규소', p: 14 },
  Cl: { c: '#22c55e', r: .4, ko: '염소', p: 17 }, Ca: { c: '#a3e635', r: .44, ko: '칼슘', p: 20 },
  Fe: { c: '#c2410c', r: .42, ko: '철', p: 26 }, Au: { c: '#facc15', r: .44, ko: '금', p: 79 },
};
// atomBall('O', 크기배율, 얼굴?) → 원소 색 공 (분자 모형용)
function atomBall(el, s = 1, face = false) {
  const e = ELEM[el] || ELEM.C;
  if (face) { const g = critter(e.r * s, e.c, { squash: 1 }); g.userData.el = el; return g; }
  const m = ball(e.r * s, e.c); m.userData.el = el; return m;
}
// atomModel({p:양성자, n:중성자, e:전자}) : 가운데 원자핵 + 도는 전자. 매 프레임 atom.update(t)
//  cloud:true 면 전자 대신 흐릿한 구름. shell: 전자 궤도 반지름
function atomModel({ p = 1, n = 0, e = 1, s = 1, shell = 1.4, cloud = false, eColor = '#38bdf8', rings = true } = {}) {
  const g = new THREE.Group(), nuc = new THREE.Group(), N = p + n, rr = .16 * s;
  const pm = mat('#ef4444'), nm = mat('#94a3b8'), sg = new THREE.SphereGeometry(rr, 16, 12);
  const kr = rr * Math.cbrt(N) * .95;
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(sg, i % 2 === 0 && i / 2 < p ? pm : (i >= 2 * Math.min(p, n) && i < N && p > n ? pm : nm));
    const v = N === 1 ? V() : new THREE.Vector3().randomDirection().multiplyScalar(kr * Math.cbrt(Math.random()));
    m.position.copy(v); nuc.add(m);
  }
  // 양성자 수가 정확하도록 색 다시 칠하기
  nuc.children.forEach((m, i) => m.material = i < p ? pm : nm);
  g.add(nuc);
  const elec = [], orbits = [];
  const shells = []; let left = e; const cap = [2, 8, 8, 18]; for (const c of cap) { if (left <= 0) break; shells.push(Math.min(c, left)); left -= c; }
  shells.forEach((cnt, si) => {
    const R = shell * s * (1 + si * .75);
    const tilt = new THREE.Euler(.5 + si * .7, si * 1.1, .3 * si);
    if (rings && !cloud) { const ring = new THREE.Mesh(new THREE.TorusGeometry(R, .012 * s, 6, 80), new THREE.MeshBasicMaterial({ color: '#93c5fd', transparent: true, opacity: .55 })); ring.rotation.copy(tilt); ring.rotation.x += Math.PI / 2; g.add(ring); orbits.push(ring); }
    for (let k = 0; k < cnt; k++) { const el = ball(.09 * s, emat(eColor, .8)); g.add(el); elec.push({ el, R, ph: k / cnt * Math.PI * 2, sp: 2.2 / (1 + si * .6), tilt }); }
  });
  let cl = null;
  if (cloud) { cl = dotCloud(700, () => V(gauss(), gauss(), gauss()).multiplyScalar(shell * s * .55), eColor, .05 * s, .55); g.add(cl); elec.forEach(o => o.el.visible = false); }
  const api = {
    group: g, nucleus: nuc, electrons: elec, orbits, cloud: cl,
    update(t) {
      nuc.rotation.y = t * .3; nuc.position.set(.01 * Math.sin(t * 40), .01 * Math.cos(t * 37), 0);
      for (const o of elec) { const a = o.ph + t * o.sp; o.el.position.set(o.R * Math.cos(a), 0, o.R * Math.sin(a)).applyEuler(o.tilt); }
      if (cl) cl.rotation.y = t * .2;
    },
  };
  api.update(0); return api;
}
// molecule([[원소, x,y,z], ...], [[i,j], ...], 크기) → 그룹 (공-막대 모형)
function molecule(atoms, bonds = [], s = 1, face = false) {
  const g = new THREE.Group(), list = atoms.map(([el, x, y, z]) => { const a = atomBall(el, s, face); a.position.set(x * s, y * s, z * s); g.add(a); return a; });
  for (const [i, j] of bonds) g.add(bond(list[i].position, list[j].position, .06 * s));
  g.userData.atoms = list; return g;
}
// 물 분자 H₂O (산소 가운데)
const water = (s = 1, face = false) => molecule([['O', 0, 0, 0], ['H', -.55, -.42, 0], ['H', .55, -.42, 0]], [[0, 1], [0, 2]], s, face);

// ════════ 구슬 기차 (생물물리 2권 공통 그림말) ════════
// nucCar('A') : DNA 글자 한 칸 = 기차 한 칸. +x 쪽이 진행 방향(5′→3′).
//  보라 오각형 몸통(당), 왼쪽 파란 공 = 머리(5′, 인산), 오른쪽 주황 고리 = 꼬리(3′, 새 칸이 붙는 곳), 아래로 색 막대 = 글자(염기).
//  car.rotation.z = Math.PI 로 뒤집으면 반대 방향 줄(역평행, 글자가 위를 봐요). 칸 사이 간격 CAR_GAP.
const CAR_GAP = .56;
const _carGeo = {};
function nucCar(base = 'A', { s = 1, letter = false, body = '#c4b5fd' } = {}) {
  const k = 'g' + s;
  const G = _carGeo[k] || (_carGeo[k] = {
    body: new THREE.CylinderGeometry(.2 * s, .2 * s, .16 * s, 5), head: new THREE.SphereGeometry(.085 * s, 14, 10),
    hook: new THREE.TorusGeometry(.065 * s, .025 * s, 8, 16), stick: new THREE.CylinderGeometry(.075 * s, .075 * s, .44 * s, 12), cap: new THREE.SphereGeometry(.09 * s, 12, 8),
  });
  const g = new THREE.Group();
  const b = new THREE.Mesh(G.body, mat(body)); b.rotation.x = Math.PI / 2; b.rotation.y = Math.PI / 10;
  const h = new THREE.Mesh(G.head, mat('#38bdf8')); h.position.set(-.27 * s, 0, 0);
  const t = new THREE.Mesh(G.hook, mat('#fb923c')); t.position.set(.27 * s, 0, 0); t.rotation.y = Math.PI / 2;
  const c = BASE[base] || '#999', st = new THREE.Mesh(G.stick, mat(c)); st.position.set(0, -.36 * s, 0);
  const cp = new THREE.Mesh(G.cap, mat(c)); cp.position.set(0, -.58 * s, 0);
  g.add(b, h, t, st, cp);
  if (letter) { const l = label(base, .3 * s, '#fff'); l.position.set(0, -.36 * s, .12 * s); g.add(l); g.userData.letter = l; }
  Object.assign(g.userData, { base, head: h, hook: t, stick: st, cap: cp, bodyMesh: b });
  return g;
}
// trainStrand('ATGC', {x0, y, flip}) → { group, cars, n }. flip=true 면 반대 방향(오른쪽이 5′) 줄
function trainStrand(seq, { x0 = null, y = 0, z = 0, flip = false, letter = false, s = 1 } = {}) {
  const g = new THREE.Group(), n = seq.length, start = x0 ?? -(n - 1) * CAR_GAP * s / 2;
  const cars = [...seq].map((ch, i) => { const c = nucCar(ch, { s, letter }); c.position.set(start + i * CAR_GAP * s, y, z); if (flip) c.rotation.z = Math.PI; g.add(c); return c; });
  return { group: g, cars, n, x: i => start + i * CAR_GAP * s };
}

// ════════ 7세판 공통: 동물 친구 · 장난감 블록 · 바닥 ════════
// animal('bear'|'rabbit'|'pig'|'dog'|'cat'|'sheep', 색, 크기) → 발바닥 y=0, 앞(+z)을 봐요. 키 약 1.2*s
//  userData: head, armL, armR(어깨에서 돌리면 손 흔들기: armR.rotation.z = -1.2 등), body
function animal(kind = 'bear', c = '#c68642', s = 1, { belly = '#fff3e0', ear2 = null } = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const bd = ball(.32 * s, c, 0, .4 * s, 0); bd.scale.set(1, 1.1, .9); body.add(bd);
  const bl = ball(.2 * s, belly, 0, .38 * s, .17 * s); bl.scale.set(1, 1.15, .5); body.add(bl);
  for (const k of [-1, 1]) { const f = ball(.11 * s, c, k * .14 * s, .07 * s, .06 * s); f.scale.set(1, .6, 1.3); body.add(f); }
  const arms = [-1, 1].map(k => { const a = new THREE.Group(); a.position.set(k * .28 * s, .55 * s, .02 * s); const h = ball(.09 * s, c, k * .08 * s, -.12 * s, 0); h.scale.set(.9, 1.4, .9); a.add(h); body.add(a); return a; });
  const head = new THREE.Group(); head.position.set(0, .95 * s, 0); body.add(head);
  const fc = kind === 'sheep' ? '#f5e1c8' : c; head.add(ball(.28 * s, fc));
  for (const k of [-1, 1]) {
    head.add(ball(.037 * s, '#1f2937', k * .095 * s, .05 * s, .245 * s), ball(.013 * s, '#ffffff', k * .095 * s + .012 * s, .065 * s, .275 * s));
    const ck = ball(.045 * s, '#fda4af', k * .17 * s, -.04 * s, .2 * s); ck.scale.set(1, .6, .4); head.add(ck);
    const ec = ear2 || c;
    if (kind === 'bear') head.add(ball(.09 * s, ec, k * .19 * s, .2 * s, -.02 * s));
    if (kind === 'rabbit') { const e = ball(.07 * s, ec, k * .1 * s, .42 * s, -.02 * s); e.scale.set(1, 3, .7); e.rotation.z = -k * .12; head.add(e); const ei = ball(.04 * s, '#fbcfe8', k * .1 * s, .42 * s, .03 * s); ei.scale.set(1, 3, .5); ei.rotation.z = -k * .12; head.add(ei); }
    if (kind === 'pig' || kind === 'cat') { const e = mesh(new THREE.ConeGeometry(.08 * s, .17 * s, 12), ec, k * .16 * s, .26 * s, 0); e.rotation.z = -k * .35; head.add(e); }
    if (kind === 'dog') { const e = ball(.09 * s, ec, k * .26 * s, .02 * s, -.02 * s); e.scale.set(.55, 1.5, .8); e.rotation.z = k * .25; head.add(e); }
    if (kind === 'sheep') { for (let q = 0; q < 4; q++) head.add(ball(.1 * s, '#ffffff', k * (.08 + .07 * q) * s, (.24 - .05 * q) * s, -.04 * s)); }
  }
  if (kind === 'pig') { const sn = cyl(.08 * s, .08 * s, .06 * s, '#f9a8d4', 0, -.05 * s, .27 * s); sn.rotation.x = Math.PI / 2; head.add(sn); }
  else if (kind === 'sheep') { head.add(ball(.03 * s, '#7c4a2d', 0, -.04 * s, .275 * s)); for (let q = 0; q < 7; q++) bd.add(ball(.14, '#ffffff', Math.cos(q) * .26, .05 + .2 * Math.sin(q * 2), Math.sin(q) * .2)); }
  else { const mz = ball(.1 * s, kind === 'bear' || kind === 'dog' ? '#f5deb3' : fc, 0, -.06 * s, .2 * s); mz.scale.set(1.1, .8, .8); head.add(mz, ball(.035 * s, '#3b2a1a', 0, -.03 * s, .29 * s)); }
  const sm = mesh(new THREE.TorusGeometry(.045 * s, .011 * s, 6, 12, Math.PI), '#3b2a1a', 0, -.1 * s, .275 * s); sm.rotation.z = Math.PI; head.add(sm);
  g.userData = { head, armL: arms[0], armR: arms[1], body, kind };
  return g;
}
// 걷는 흔들림: t초, 세기
const waddle = (a, t, k = 1) => { a.userData.body.rotation.z = .08 * k * Math.sin(t * 9); a.userData.body.position.y = .03 * k * Math.abs(Math.sin(t * 9)); };
// 바닥 (생활 장면용): floor(가로, 세로, 색)
const floor = (w = 10, d = 5, c = '#fde7c4') => box(w, .1, d, c, 0, -.05, 0);

// toyCar('A') : 7세판 DNA 장난감 블록 한 칸. +x 진행 방향.
//  왼쪽 파란 자석 = 머리(5′), 오른쪽 주황 고리 = 꼬리(3′), 아래 퍼즐 모양 = 글자:
//  A ▼ 꽉 찬 세모  ↔  T ▽ 세모 테두리(구멍)  /  G ● 꽉 찬 동그라미  ↔  C ○ 동그라미 테두리(구멍)
//  짝은 모양이 같아서 쏙 들어가요. rotation.z = Math.PI 면 반대 방향 줄(모양이 위).
const TOY_GAP = .64;
function toyCar(base = 'A', { s = 1, face = false } = {}) {
  const g = new THREE.Group(), c = BASE[base] || '#999';
  const body = box(.48 * s, .34 * s, .34 * s, c); g.add(body);
  const top = box(.5 * s, .06 * s, .36 * s, '#ffffff', 0, .19 * s, 0); setOpacity(top, .55); g.add(top);
  const head = cyl(.1 * s, .1 * s, .07 * s, '#3b82f6', -.28 * s, 0, 0); head.rotation.z = Math.PI / 2; g.add(head);
  const hook = mesh(new THREE.TorusGeometry(.07 * s, .025 * s, 8, 16), '#f97316', .31 * s, 0, 0); hook.rotation.y = Math.PI / 2; g.add(hook);
  const stem = cyl(.04 * s, .04 * s, .12 * s, c, 0, -.22 * s, 0); g.add(stem);
  let shape;
  if (base === 'A') { shape = cyl(.15 * s, .15 * s, .14 * s, c, 0, -.36 * s, 0); shape.geometry = new THREE.CylinderGeometry(.15 * s, .15 * s, .14 * s, 3); shape.rotation.x = Math.PI / 2; }
  else if (base === 'G') { shape = cyl(.13 * s, .13 * s, .14 * s, c, 0, -.38 * s, 0); shape.rotation.x = Math.PI / 2; }
  else if (base === 'T') { shape = mesh(new THREE.TorusGeometry(.16 * s, .035 * s, 6, 3), c, 0, -.37 * s, 0); shape.rotation.z = Math.PI / 2; }
  else { shape = mesh(new THREE.TorusGeometry(.14 * s, .035 * s, 8, 28), c, 0, -.38 * s, 0); }
  g.add(shape);
  if (face) for (const k of [-1, 1]) g.add(ball(.035 * s, '#1f2937', k * .09 * s, .04 * s, .175 * s));
  Object.assign(g.userData, { base, body, head, hook, shape, stem });
  return g;
}
function toyStrand(seq, { x0 = null, y = 0, z = 0, flip = false, s = 1, face = false } = {}) {
  const g = new THREE.Group(), n = seq.length, start = x0 ?? -(n - 1) * TOY_GAP * s / 2;
  const cars = [...seq].map((ch, i) => { const c = toyCar(ch, { s, face }); c.position.set(start + i * TOY_GAP * s, y, z); if (flip) c.rotation.z = Math.PI; g.add(c); return c; });
  return { group: g, cars, n, x: i => start + i * TOY_GAP * s };
}
