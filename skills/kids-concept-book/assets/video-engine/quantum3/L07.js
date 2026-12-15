// 양자물리 3권 7. 블랙홀 — 몽실이 솜뭉치를 꾹꾹(같은 무게, 아주 작게) → 같은 무게라도 작게 뭉치면 천이 깊고 뾰족하게 → 같은 자리에서 솜뭉치가 다 탄 큰 별로, 꾹 쭈그러들어 끝없이 깊은 구멍 → 노란 빛도 못 올라와요 → 해는 너무 가벼워서 안 돼요
// 색 짝: 하늘색 천·격자 = 우주 공간 / 흰 솜뭉치 = 다 탄 큰 별 / 진보라로 꽉 뭉친 공 = 쭈그러든 별 / 거의 검은 구멍 + 주황 빛 고리 / 노란 알갱이 = 빛
LESSONS[6] = {
  scene: 'q3_blackhole', law: '빛도 못 나오는 구멍', title: '몽실이 솜뭉치와 아주 깊은 구멍',
  cam: [0, 2.3, 5.6], tgt: [0, .45, 0], fit: 1.3, T: 15,
  story: '지난번엔 깊은 구멍일수록 아주 빨라야 빠져나갔지요? 그럼 빛보다 더 빨라야 하는 구멍은?',
  watch: [
    ['몽실이의 커다란 솜뭉치를 보리가 꾹꾹 눌러요. 구슬만큼 작아져도 다 누른 뒤 저울 바늘은 그대로! 같은 무게예요.', 10, '🔍 「꾹꾹 누르기」를 누르면 솜뭉치가 작아지는 순간이 천천히 되풀이돼요'],
    ['같은 무게라도 작게 꽉 뭉치면, 천이 훨씬 깊고 뾰족하게 움푹 들어가요.', 10, '🔍 「깊고 뾰족한 구멍」을 누르면 천이 움푹 들어가는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 흰 솜뭉치는 다 탄 큰 별이에요. 별이 꾹 쭈그러들면 구멍이 끝없이 깊어져요.', 15, '🔍 「쭈그러드는 별」을 누르면 별이 작아지고 구멍이 깊어지는 순간이 천천히 되풀이돼요'],
    ['노란 빛 알갱이가 올라오려고 해요. 얕은 구멍에서는 쑥! 아주 깊은 구멍에서는 빛도 못 올라와요.', 12, '🔍 「못 올라오는 빛」을 누르면 빛이 다시 미끄러지는 순간이 천천히 되풀이돼요'],
    ['우리 해는 너무 가벼워서 이렇게 되지 않아요. 해보다 아주아주 무거운 별만 이런 구멍이 돼요.', 11, '🔍 「무거운 별」을 누르면 무거운 별이 쭈그러드는 순간이 천천히 되풀이돼요'],
  ],
  q: '몽실이 솜뭉치를 꾹꾹 누르면 무게는?',
  choices: [['⚖️', '무게는 그대로예요!'], ['🪶', '아주 가벼워져요!'], ['🏋️', '두 배로 무거워져요!']], answer: 0,
  hint: '보리가 누를 때만 바늘이 흔들렸고, 다 누른 뒤에는 바늘이 처음 자리 그대로였지요?',
  q2: '아주 깊은 구멍 속 노란 빛 알갱이는?',
  choices2: [['🕳️', '빛도 못 올라와요!'], ['🚀', '쉽게 쑥 빠져나와요!'], ['✨', '더 밝게 반짝여요!']], answer2: 0,
  hint2: '아주 깊은 구멍에서는 노란 빛 알갱이가 올라오다가 다시 미끄러져 내려갔지요?',
  kid: '빛도 못 나오는 아주 깊은 구멍이라서!',
  name: { term: '블랙홀', kid: '빛도 못 나오는 구멍', what: '아주 무거운 것이 아주 작게 뭉쳐서, 빛조차 빠져나오지 못하는 우주의 깊은 구멍이에요.' },
  habit: '밤하늘을 볼 때는 어른과 함께 밝은 곳에서 봐요.',
  adult: { core: '블랙홀: 질량이 아주 작은 곳에 몰려 탈출 속도가 빛보다 커져서, 빛조차 빠져나오지 못하는 천체.', cond: ['해보다 훨씬 무거운 별(대략 해의 20배 이상)이 연료를 다 쓰면 자기 무게를 버티지 못하고 쭈그러든다(중력 붕괴, 초신성 폭발과 함께).', '아무 별이나 블랙홀이 되지 않는다. 해는 너무 가벼워서 나중에 백색 왜성이 된다.', '지구를 블랙홀로 만들려면 지름 약 1.8 cm(구슬 크기)까지 눌러야 한다(슈바르츠실트 반지름).'], life: '2019년 사건지평선망원경(EHT)이 M87 은하 중심 블랙홀의 그림자를 처음 찍었고, 2022년에는 우리은하 중심의 궁수자리 A*도 찍었다.', map: '흰 솜뭉치 = 다 탄 큰 별, 꾹 누른 작은 구슬 = 블랙홀, 노란 알갱이 = 빛', more: '블랙홀 자체는 검지만, 둘레를 도는 뜨거운 가스(강착 원반)가 밝게 빛나서 주황 고리처럼 보인다.' },
};

SCENES.q3_blackhole = (g, ctx) => {
  const SKY = new THREE.Color(BOOK.sceneBg), SPACE = new THREE.Color('#0b1026'), BGC = new THREE.Color();
  const SHEET = '#dbeafe', GRID = '#93c5fd', PURPLE = '#4c1d95', HOLE = '#111827', RING = '#fb923c', YEL = '#fde047', STAR = '#fef3c7';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const G = [0, 1, 2, 3, 4, 5].map(() => { const q = new THREE.Group(); g.add(q); return q; });
  const L2 = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };
  let sd = 11; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  const sky = starField(500, 26); sky.material.transparent = true; g.add(sky);
  const bgSet = k => { BGC.copy(SKY).lerp(SPACE, k); ctx.bg(BGC); sky.material.opacity = k; sky.visible = k > .01; };

  // ── 휘어지는 천(동그란 트램펄린 = 우주 공간 격자). 가운데가 r=0, 테두리 r=R은 늘 높이 0 ──
  const dip = (A, w, R) => r => -A * w / (r + w) + A * w / (R + w);
  function mkSheet(par, R, x = 0, y = 0) {
    const NR = 18, NS = 40, rs = [];
    for (let i = 0; i <= NR; i++) rs.push(Math.max(.03, R * (i / NR) ** 1.5));
    const id = (i, j) => i * NS + (j % NS), N = (NR + 1) * NS, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), idx = [];
    for (let i = 0; i < NR; i++) for (let j = 0; j < NS; j++) idx.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1));
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: .82, depthWrite: false, roughness: .85 });
    const m = new THREE.Mesh(geo, mat);
    const segs = []; for (let i = 2; i <= NR; i += 2) for (let j = 0; j < NS; j++) segs.push([id(i, j), id(i, j + 1)]);
    for (let j = 0; j < NS; j += 4) for (let i = 0; i < NR; i++) segs.push([id(i, j), id(i + 1, j)]);
    const lp = new Float32Array(segs.length * 6), lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    const lm = new THREE.LineBasicMaterial({ color: GRID, transparent: true }), lines = new THREE.LineSegments(lg, lm);
    const grp = new THREE.Group(); grp.position.set(x, y, 0); grp.add(m, lines); par.add(grp);
    const cS = new THREE.Color(SHEET), cD = new THREE.Color(HOLE), c = new THREE.Color(), cs = [], sn = [];
    for (let j = 0; j < NS; j++) { cs.push(Math.cos(j / NS * Math.PI * 2)); sn.push(Math.sin(j / NS * Math.PI * 2)); }
    const S = {
      grp, R, fn: dip(0, 1, R),
      update(fn, op = 1) {
        S.fn = fn;
        for (let i = 0; i <= NR; i++) {
          const r = rs[i], yy = fn(r); c.copy(cS).lerp(cD, clamp(-yy / 1.8, 0, 1) ** 1.3);
          for (let j = 0; j < NS; j++) { const k = id(i, j) * 3; pos[k] = r * cs[j]; pos[k + 1] = yy; pos[k + 2] = r * sn[j]; col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b; }
        }
        geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
        for (let n = 0; n < segs.length; n++) { const [a, b] = segs[n]; for (let q = 0; q < 3; q++) { lp[n * 6 + q] = pos[a * 3 + q]; lp[n * 6 + 3 + q] = pos[b * 3 + q]; } }
        lg.attributes.position.needsUpdate = true; lg.computeBoundingSphere();
        mat.opacity = .82 * op; lm.opacity = op; grp.visible = op > .01;
      },
      // 천 위 한 점 (부모 그룹 기준)
      at(r, th = 0) { return V(grp.position.x + r * Math.cos(th), grp.position.y + S.fn(r), r * Math.sin(th)); },
    };
    S.update(S.fn); return S;
  }
  function mkFrame(par, R, x, y, legH) {
    const grp = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: .5, transparent: true });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, .05, 8, 64), m); ring.rotation.x = Math.PI / 2; grp.add(ring);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, leg = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, legH, 8), m); leg.position.set(R * .92 * Math.cos(a), -legH / 2, R * .92 * Math.sin(a)); grp.add(leg); }
    grp.position.set(x, y, 0); par.add(grp);
    return { grp, set(op) { m.opacity = op; grp.visible = op > .01; } };
  }
  // ── 솜뭉치: s 0 = 크고 푹신한 흰 솜 → s 1 = 작고 꽉 뭉친 진보라 공 (무게는 그대로) ──
  const cotGeo = new THREE.SphereGeometry(.3, 16, 12);
  function mkCotton(par) {
    const grp = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .95, transparent: true });
    const offs = [V()]; for (let i = 0; i < 14; i++) offs.push(new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(.3 + .12 * rnd()));
    const parts = offs.map(o => { const m = new THREE.Mesh(cotGeo, mat); m.position.copy(o); grp.add(m); return m; });
    par.add(grp);
    const cW = new THREE.Color('#ffffff'), cP = new THREE.Color(PURPLE);
    return {
      grp,
      set(s, op = 1) {
        grp.scale.setScalar(lerp(1, .38, s));
        parts.forEach((m, i) => m.position.copy(offs[i]).multiplyScalar(lerp(1, .3, s)));
        mat.color.copy(cW).lerp(cP, s ** 1.4); mat.roughness = lerp(.95, .4, s); mat.opacity = op; grp.visible = op > .01;
      },
      rad: s => lerp(1, .38, s) * (.3 + .42 * lerp(1, .3, s)),
    };
  }
  // ── 쭈그러드는 별 + 주황 빛 고리 + 바깥이 살짝 흩어지는 알갱이 ──
  function mkStar(par) {
    const m = new THREE.MeshStandardMaterial({ color: STAR, emissive: STAR, emissiveIntensity: .7, transparent: true, roughness: .4 });
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), m); par.add(s);
    const cA = new THREE.Color(STAR), cP = new THREE.Color(PURPLE), cH = new THREE.Color(HOLE);
    return {
      s, set(k2, op) { // k2: 0 다 탄 큰 별 → 1 아주 작고 검게
        s.visible = op > .01; m.opacity = op;
        m.color.copy(cA).lerp(cP, clamp(k2 * 2, 0, 1)).lerp(cH, clamp(k2 * 2 - 1, 0, 1)); m.emissive.copy(m.color); m.emissiveIntensity = .7 * (1 - k2);
      },
    };
  }
  function mkRing(par) {
    const grp = new THREE.Group();
    const tm = new THREE.MeshStandardMaterial({ color: RING, emissive: RING, emissiveIntensity: .9, transparent: true, depthWrite: false });
    const tor = new THREE.Mesh(new THREE.TorusGeometry(1, .16, 10, 48), tm); tor.rotation.x = Math.PI / 2; grp.add(tor);
    const dm = new THREE.MeshBasicMaterial({ color: '#fdba74', transparent: true }), dg = new THREE.SphereGeometry(.05, 8, 6);
    const dots = Array.from({ length: 12 }, () => { const d = new THREE.Mesh(dg, dm); grp.add(d); return d; });
    par.add(grp);
    return {
      set(t, op, r, x, y) {
        grp.visible = op > .01; grp.position.set(x, y, 0); grp.scale.setScalar(r); tm.opacity = .85 * op; dm.opacity = op;
        dots.forEach((d, i) => { const a = i / 12 * Math.PI * 2 + t * 1.6; d.position.set(1.25 * Math.cos(a), .05 * Math.sin(a * 3), 1.25 * Math.sin(a)); d.scale.setScalar(1 / r); });
      },
    };
  }
  const burstCols = ['#fef3c7', '#f9a8d4', '#bfdbfe', '#fde68a'].map(c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false }));
  function mkBurst(par, n) {
    const dg = new THREE.SphereGeometry(.06, 8, 6);
    const ds = Array.from({ length: n }, (_, i) => { const d = new THREE.Mesh(dg, burstCols[i % 4]); d.userData.dir = new THREE.Vector3(rnd() - .5, rnd() * .8 - .2, rnd() - .5).normalize(); par.add(d); return d; });
    return {
      set(t, t0, dur, r0, r1, cx, cy) {
        const u = (t - t0) / dur, on = u > 0 && u < 1;
        ds.forEach(d => { d.visible = on; if (on) d.position.set(cx, cy, 0).addScaledVector(d.userData.dir, lerp(r0, r1, ease(u))); });
        if (on) burstCols.forEach(m => m.opacity = 1 - u);
      },
    };
  }
  const lightM = emat(YEL, 1), lightG = new THREE.SphereGeometry(.07, 12, 8);
  const mkLights = (par, n) => Array.from({ length: n }, () => { const m = new THREE.Mesh(lightG, lightM); m.visible = false; par.add(m); return m; });

  // ══ ① 저울 위 솜뭉치를 꾹꾹 ══
  const g1 = G[1];
  g1.add(box(5.4, .1, 2.4, '#e8d9c0', 0, -.05, 0));
  g1.add(box(.9, .55, .7, '#f9a8d4', 0, .275, 0), cyl(.05, .05, .2, '#94a3b8', 0, .62, 0));
  g1.add(cyl(.6, .55, .06, '#e2e8f0', 0, .74, 0));
  const dial = cyl(.2, .2, .04, '#ffffff', 0, .3, .36); dial.rotation.x = Math.PI / 2; g1.add(dial);
  const needle = new THREE.Group(); needle.position.set(0, .3, .39); needle.add(box(.025, .17, .02, '#ef4444', 0, .085, 0)); g1.add(needle);
  const dialRing = mesh(new THREE.TorusGeometry(.24, .02, 8, 32), '#22c55e', 0, .3, .38); g1.add(dialRing);
  const cot1 = mkCotton(g1);
  const paw = ball(.2, '#c68642'); paw.scale.set(1.1, .7, 1); g1.add(paw);
  const arm1 = rod(.07, '#c68642'); g1.add(arm1);
  const bori1 = animal('bear', '#c68642', 1.05); bori1.position.set(-1.3, 0, .1); bori1.rotation.y = .5; g1.add(bori1);
  const mong1 = animal('sheep', '#ffffff', .95); mong1.position.set(1.3, 0, .15); mong1.rotation.y = -.5; g1.add(mong1);
  const l1a = L2('꾹!', .42, YEL, .1, 1.95, 0, g1), l1b = L2('같은 무게, 아주 작게!', .4, YEL, 0, 1.9, 0, g1), l1c = L2('● 바늘 그대로', .3, '#86efac', .78, .62, .45, g1);
  const PT = [1.4, 2.7, 4.0, 5.3];
  const s1 = t => {
    let s = 0, press = 0;
    PT.forEach(p => { s += seg(t, p + .25, p + .6) / 4; press = Math.max(press, seg(t, p, p + .45) * (1 - seg(t, p + .7, p + 1.1))); });
    cot1.set(s); const r = cot1.rad(s), sq = 1 - .18 * press;
    cot1.grp.scale.y *= sq; cot1.grp.position.set(0, .77 + r * sq, 0);
    const top = .77 + 2 * r * sq;
    // 쉴 때는 손이 보리 어깨 옆, 꾹 누를 때만 솜뭉치 위로
    const reach = seg(t, PT[0] - .5, PT[0]) * (1 - seg(t, PT[3] + 1.1, PT[3] + 1.6)), sh = V(-1.05, .8, .2);
    paw.position.copy(V(-.75, .95, .15).lerp(V(0, top + .1, .05), reach * (.55 + .45 * press)));
    paw.position.y += .25 * reach * (1 - press);
    paw.visible = arm1.visible = reach > .02; stick(arm1, sh, paw.position);
    needle.rotation.z = -.5 - .45 * press; // 누를 때만 흔들리고, 놓으면 처음 자리
    bori1.position.y = .04 * press;
    mong1.userData.armR.rotation.z = t > 7.2 ? -1.2 - .3 * Math.sin(t * 6) : 0; mong1.position.y = t > 7.2 ? .06 * Math.abs(Math.sin(t * 5)) : 0;
    l1a.visible = press > .5 && !nm(); l1b.visible = t > 7.2 && !nm(); l1c.visible = t > 7.2 && !nm();
    dialRing.visible = t > 7.2; dialRing.scale.setScalar(pulse(t));
  };

  // ══ ② 같은 무게, 다른 크기 → 두 트램펄린 ══
  const g2 = G[2], XL = -1.5, XR = 1.5, Y2 = .55, R2 = 1.25;
  g2.add(box(6.2, .1, 2.8, '#e8d9c0', 0, -1.05, 0));
  const shL = mkSheet(g2, R2, XL, Y2), shR = mkSheet(g2, R2, XR, Y2);
  mkFrame(g2, R2, XL, Y2, 1.55); mkFrame(g2, R2, XR, Y2, 1.55);
  const cotL = mkCotton(g2), cotR = mkCotton(g2);
  const l2a = L2('같은 무게', .4, YEL, 0, 2.2, 0, g2), l2b = L2('넓게 살짝', .38, YEL, XL, 1.75, 0, g2), l2c = L2('깊고 뾰족!', .4, YEL, XR, 1.75, 0, g2);
  const s2 = t => {
    const u = clamp((t - .5) / .8, 0, 1), k = seg(t, 1.3, 2.6) * (1 + .1 * Math.sin(Math.max(0, t - 1.3) * 9) * Math.exp(-Math.max(0, t - 1.3) * 2));
    const fL = dip(.32 * k, .7, R2), fR = dip(1.45 * k, .1, R2);
    shL.update(fL); shR.update(fR);
    cotL.set(0); cotR.set(1);
    const rL = cotL.rad(0), rR = cotR.rad(1);
    cotL.grp.position.set(XL, u < 1 ? lerp(Y2 + 2.2, Y2 + rL, u * u) : Y2 + fL(0) + rL, 0);
    cotR.grp.position.set(XR, u < 1 ? lerp(Y2 + 2.2, Y2 + rR, u * u) : Y2 + fR(rR) + .05, 0);
    l2a.visible = t > .3 && t < 3.6 && !nm(); l2b.visible = l2c.visible = t > 3.8 && !nm();
  };

  // ══ ③ 바뀌는 장면: 솜뭉치 → 다 탄 큰 별 → 꾹 쭈그러들어 끝없이 깊은 구멍 → 빛도 못 올라와요 ══
  const g3 = G[3], Y3 = .75, R3 = 2.3;
  const sh3 = mkSheet(g3, R3, 0, Y3), fr3 = mkFrame(g3, R3, 0, Y3, 1.6);
  const cot3 = mkCotton(g3), star3 = mkStar(g3), ring3 = mkRing(g3), burst3 = mkBurst(g3, 40), lights3 = mkLights(g3, 4);
  const l3a = L2('● 흰 솜뭉치 = 다 탄 큰 별', .34, '#ffffff', 0, 2.35, 0, g3), l3g = L2('● 하늘색 천 = 우주 공간', .3, GRID, -1.2, .95, 1.3, g3);
  const l3b = L2('꾹 쭈그러들어요', .4, YEL, 0, 2.2, 0, g3), l3c = L2('아주 깊은 구멍', .4, RING, 0, 1.9, 0, g3), l3d = L2('노란 빛도 못 올라와요', .4, YEL, 0, 1.9, 0, g3);
  const s3 = t => {
    const k1 = seg(t, 1.5, 4), k2 = seg(t, 4.6, 7.2), k3 = seg(t, 6.2, 9);
    bgSet(k1);
    const fn = dip(lerp(.32, 2.5, k3), lerp(.7, .07, k3), R3); sh3.update(fn); fr3.set(1 - k1);
    cot3.set(0, 1 - k1); const r0 = cot3.rad(0); cot3.grp.position.set(0, Y3 + fn(0) + r0, 0);
    const rs = lerp(r0 * .95, .11, k2);
    star3.set(k2, k1); star3.s.scale.setScalar(rs); star3.s.position.set(0, Y3 + lerp(fn(0) + rs, fn(rs), k3), 0);
    burst3.set(t, 5.6, 2.6, .6, 3.2, 0, Y3 + fn(0) + .6);
    ring3.set(t, seg(t, 8, 9.5), .42, 0, Y3 + fn(.42) + .02);
    lights3.forEach((m, i) => {
      const st = 10.4 + i * .45, on = t >= st; m.visible = on; if (!on) return;
      const u = ((t - st) % 1.9) / 1.9, r = .14 + .42 * Math.sin(Math.PI * u), th = i * Math.PI / 2 + .4;
      m.position.set(r * Math.cos(th), Y3 + fn(r) + .07, r * Math.sin(th));
    });
    const N = nm();
    l3a.visible = l3g.visible = t > 1.8 && t < 4.6 && !N; l3b.visible = t > 4.8 && t < 7.6 && !N; l3c.visible = t > 8 && t < 10.4 && !N; l3d.visible = t > 10.5 && !N;
  };

  // ══ ④ 얕은 구멍에서는 쑥, 아주 깊은 구멍에서는 못 올라와요 ══
  const g4 = G[4], XL4 = -1.5, XR4 = 1.5, Y4 = .55, R4 = 1.25;
  const shA = mkSheet(g4, R4, XL4, Y4), shB = mkSheet(g4, R4, XR4, Y4);
  const fA = dip(.42, .4, R4), fB = dip(2.2, .06, R4); shA.update(fA); shB.update(fB);
  const sun4 = mesh(new THREE.SphereGeometry(.26, 24, 16), emat('#fdba74', .7), XL4, Y4 + fA(0) + .26, 0); g4.add(sun4);
  const hole4 = ball(.1, HOLE, XR4, Y4 + fB(.1), 0); g4.add(hole4);
  const ring4 = mkRing(g4), litA = mkLights(g4, 3), litB = mkLights(g4, 3);
  const l4a = L2('쑥! 빠져나와요', .4, YEL, XL4 + .35, 2.0, 0, g4), l4b = L2('못 올라와요', .4, YEL, XR4 - .2, 2.0, 0, g4);
  const s4 = t => {
    ring4.set(t, 1, .36, XR4, Y4 + fB(.36) + .02);
    litA.forEach((m, i) => {
      const st = 1.2 + i * .6, on = t >= st && t < 6.4; m.visible = on; if (!on) return;
      const u = ((t - st) % 1.8) / 1.8, th = i * 2.1 + .6;
      if (u < .55) { m.position.copy(shA.at(lerp(.3, R4, u / .55), th)); m.position.y += .07; }
      else { const e = (u - .55) / .45, p = shA.at(R4, th); m.position.set(p.x + Math.cos(th) * 1.1 * e, p.y + .07 + 1.6 * e, p.z + Math.sin(th) * 1.1 * e); }
    });
    litB.forEach((m, i) => {
      const st = 6.2 + i * .55, on = t >= st; m.visible = on; if (!on) return;
      const u = ((t - st) % 1.7) / 1.7, th = i * 2.1 + .6, p = shB.at(.12 + .38 * Math.sin(Math.PI * u), th);
      m.position.set(p.x, p.y + .07, p.z);
    });
    l4a.visible = t > 1.6 && t < 6.2 && !nm(); l4b.visible = t > 6.6 && !nm();
  };

  // ══ ⑤ 우리 해는 너무 가벼워요 / 아주아주 무거운 별만 ══
  const g5 = G[5], XS = -1.55, XG = 1.45, Y5 = .55, R5 = 1.15;
  const shS = mkSheet(g5, R5, XS, Y5), shG = mkSheet(g5, R5, XG, Y5);
  const fS = dip(.25, .45, R5); shS.update(fS);
  const sun5 = critter(.3, emat('#fbbf24', .55), { squash: 1 }); sun5.position.set(XS, Y5 + fS(0) + .3, 0); g5.add(sun5);
  const big5 = mkStar(g5), ring5 = mkRing(g5), burst5 = mkBurst(g5, 30);
  const l5a = L2('우리 해', .38, YEL, XS, 1.75, 0, g5), l5b = L2('아주아주 무거운 별', .36, '#ffffff', XG, 2.15, 0, g5), l5c = L2('꾹 쭈그러들어요', .4, YEL, XG, 2.05, 0, g5);
  const l5d = L2('나는 너무 가벼워요', .34, YEL, XS, 1.6, 0, g5), l5e = L2('깊은 구멍', .38, RING, XG, 1.75, 0, g5);
  const s5 = t => {
    const k2 = seg(t, 4, 6.6), k3 = seg(t, 5.4, 7.6), fG = dip(lerp(.75, 2.2, k3), lerp(.55, .06, k3), R5);
    shG.update(fG);
    const rs = lerp(.75, .1, k2); big5.set(k2, 1); big5.s.scale.setScalar(rs); big5.s.position.set(XG, Y5 + lerp(fG(0) + rs, fG(rs), k3), 0);
    burst5.set(t, 5, 2.6, .7, 2.6, XG, Y5 + .5);
    ring5.set(t, seg(t, 7, 8.2), .36, XG, Y5 + fG(.36) + .02);
    wobble(sun5, t, .6); sun5.position.y = Y5 + fS(0) + .3 + (t > 7.4 ? .06 * Math.abs(Math.sin(t * 5)) : 0);
    const N = nm();
    l5a.visible = l5b.visible = t > .5 && t < 4 && !N; l5c.visible = t > 4.2 && t < 7.2 && !N; l5d.visible = l5e.visible = t > 7.4 && !N;
  };

  const draw = (t, ph) => {
    G.forEach((q, i) => q.visible = i === ph || (ph === 0 && i === 3));
    if (ph === 1) { bgSet(0); s1(t); } else if (ph === 2) { bgSet(0); s2(t); } else if (ph === 4) { bgSet(1); s4(t); } else if (ph === 5) { bgSet(1); s5(t); } else s3(t);
  };
  const bridgeSpots = [
    ['🔍 바뀌는 솜뭉치', [0, 1.35, 0], 2.8, '흰 솜뭉치가 같은 자리에서 다 탄 큰 별로 바뀌어요', null, { loop: [1.4, 4.4], slow: .5 }],
    ['🔍 쭈그러드는 별', [0, .7, 0], 2.8, '큰 별이 꾹 쭈그러들고, 구멍이 끝없이 깊어져요', [0, 1.1], { loop: [4.4, 9.2], slow: .5 }],
    ['🔍 못 올라오는 빛', [0, .2, 0], 2.6, '노란 빛 알갱이가 올라오다가 다시 미끄러져 내려가요', [0, .85], { loop: [10.4, 14.2], slow: .5 }],
  ];
  draw.spots = {
    1: [['🔍 꾹꾹 누르기', [0, 1.1, 0], 2.4, '보리가 꾹 누를 때마다 솜뭉치가 작아져요', null, { loop: [1.3, 4.1], slow: .5 }],
        ['🔍 저울 바늘', [0, .32, .4], 1.6, '누를 때만 바늘이 흔들리고, 다 누른 뒤에는 처음 자리 그대로예요', null, { loop: [5.2, 8.6], slow: .5 }]],
    2: [['🔍 깊고 뾰족한 구멍', [XR, Y2 - .45, 0], 2.6, '작게 꽉 뭉친 공은 천을 깊고 뾰족하게 눌러요', [0, 1.05], { loop: [.4, 3.2], slow: .5 }],
        ['🔍 넓고 얕은 구멍', [XL, Y2 - .1, 0], 2.6, '큰 솜뭉치는 같은 무게라도 넓게 살짝 눌러요', [0, 1.05], { loop: [.4, 3.2], slow: .5 }]],
    3: bridgeSpots, 0: bridgeSpots,
    4: [['🔍 쑥 나오는 빛', [XL4, .8, 0], 2.6, '얕은 구멍에서는 노란 빛 알갱이가 쑥 빠져나와요', [0, 1.0], { loop: [1.3, 4.6], slow: .5 }],
        ['🔍 못 올라오는 빛', [XR4, .1, 0], 2.4, '아주 깊은 구멍에서는 노란 빛 알갱이가 다시 미끄러져요', [0, .85], { loop: [6.4, 9.8], slow: .5 }]],
    5: [['🔍 무거운 별', [XG, .8, 0], 2.8, '해보다 아주아주 무거운 별이 꾹 쭈그러들어 깊은 구멍이 돼요', [0, 1.05], { loop: [3.8, 7.8], slow: .5 }],
        ['🔍 우리 해', [XS, .95, 0], 2.2, '우리 해는 너무 가벼워서 이런 구멍이 되지 않아요', null, { loop: [7.2, 10.6], slow: .5 }]],
  };
  draw.cam = { 1: [[1.3, 0], [4.4, -1], [7.2, 1], [9.6, -1]], 2: [[1.2, 0], [5.4, 1], [8.6, -1]], 3: [[1.6, 0], [4.4, 1], [9.4, -1], [10.6, 2], [14.6, -1]], 0: [[1.6, 0], [4.4, 1], [9.4, -1], [10.6, 2], [14.6, -1]], 4: [[1.5, 0], [5.8, -1], [6.4, 1], [10.8, -1]], 5: [[4, 0], [7.6, 1], [10.6, -1]] };
  return draw;
};
