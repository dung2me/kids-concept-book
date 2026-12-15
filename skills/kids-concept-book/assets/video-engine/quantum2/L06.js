// 6. 산화철 (화성은 왜 빨갈까) — 생활: 꿀이 자전거가 녹슬어요 → 확대: 쇠 원자와 산소가 손잡아요 → 우주: 화성 땅
// Q2C: L06·L07이 함께 쓰는 도우미
const Q2C = {
  naming() { try { return mode === 'name'; } catch (e) { return false; } },
  grey: new THREE.Color('#9ca3af'), rust: new THREE.Color('#b4410c'),
  flash(c = '#fde047') { return new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 10), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false })); },
  setFlash(m, k) { m.visible = k > 0 && k < 1; m.scale.setScalar(.4 + 1.6 * k); m.material.opacity = .8 * (1 - k); },
  rnd(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; },
  // 쇠 원자 + 날아와 손잡는 산소 원자 한 쌍. update(t, 도착시각)
  pair(parent, x, y, s = 1) {
    const m = mat('#9ca3af'), fe = critter(.42 * s, m); fe.position.set(x, y, 0);
    const o = critter(.3 * s, '#ef4444'), b = rod(.06 * s, '#fbbf24');
    parent.add(fe, o, b);
    const top = V(x, y + .36 * s, 0), A = V(x, y + .75 * s, 0), S = V(x + 1.4 * s, y + 2 * s, .4 * s);
    return {
      fe, o, A,
      update(t, a) {
        const f = seg(t, a - 1.1, a), p = S.clone().lerp(A, f); p.y += Math.sin(f * Math.PI) * .4 * s;
        o.position.copy(p); wobble(o, t * 1.3 + x, .8); wobble(fe, t + x, .3);
        b.visible = t >= a; if (b.visible) stick(b, top, V(x, y + .5 * s, 0));
        m.color.copy(Q2C.grey).lerp(Q2C.rust, seg(t, a, a + 1.2));
      },
    };
  },
};

LESSONS[5] = {
  scene: 'q2_rust', law: '화성은 왜 빨갈까', title: '꿀이 자전거가 빨개졌어요',
  cam: [0, 1.5, 8.2], tgt: [0, .8, 0], fit: 1.15, T: 14,
  story: '지난번엔 전자가 계단을 콩 내려오며 빛을 냈지요? 오늘은 꿀이 자전거가 밖에서 비를 맞았어요.',
  watch: [
    ['꿀이 자전거가 밖에서 비를 맞았어요. 며칠 지나니 빨갛게 변했어요!', 12],
    ['아주 크게 보면, 쇠 원자에 산소 원자가 날아와 손을 잡아요. 손잡으면 빨간 녹이 돼요.', 11, '🔍 「손잡는 곳」을 누르면 쇠와 산소가 손잡는 순간이 천천히 되풀이돼요.'],
    ['우주에서도 똑같아요! 화성 땅에는 쇠가 많아요. 온 땅이 녹슬어서 빨간 별로 보여요.', 14],
    ['⚛️ 양자 한 조각 · 햇빛 속 초록·파랑 빛 알갱이는 녹 속 전자가 쏙 먹고 계단을 콩 올라가요. 빨간 빛 알갱이만 튕겨 나와 눈에 들어와서 빨갛게 보여요.', 10, '🔍 「먹는 전자」를 누르면 전자가 빛 알갱이를 먹고 계단을 올라가는 순간이 천천히 되풀이돼요'],
  ],
  q: '비 맞은 자전거는 어떻게 됐나요?',
  choices: [['🟤', '빨갛게 녹슬었어요!'], ['✨', '반짝반짝해졌어요!'], ['🫧', '비누 거품이 났어요!']], answer: 0,
  hint: '며칠 뒤 꿀이 자전거가 무슨 색이 됐는지 떠올려 봐요.',
  q2: '화성은 왜 빨간색일까요?',
  choices2: [['🧲', '땅의 쇠가 녹슬어서!'], ['🍓', '딸기가 잔뜩 자라서!'], ['🔥', '화성이 불타고 있어서!']], answer2: 0,
  hint2: '쇠 원자가 산소와 손잡으면 빨간 녹이 돼요. 화성 땅에는 쇠가 아주 많아요.',
  kid: '땅의 쇠가 녹슬어서!',
  name: { term: '산화철', kid: '쇠의 녹', what: '쇠(철) 원자가 산소 원자와 손잡아서 생긴 빨간 가루예요. 화성이 빨간 까닭이에요!' },
  habit: '자전거가 비를 맞으면 마른 수건으로 닦아서 보관해요.',
  adult: '어른용 · 산화철: 철(Fe)이 산소·물과 반응하면 녹(주로 수화된 Fe₂O₃)이 된다. 화성 표면이 붉은 것은 먼지와 레골리스에 퍼진 산화철(헤마타이트 Fe₂O₃ 등) 때문이며, 먼지 폭풍이 이 가루를 행성 전체에 퍼뜨린다. 지구 흙에도 산화철이 있지만 바다·식물·구름에 덮여 푸르게 보인다. 양자 한 조각: 물체의 색은 그 속 전자가 올라갈 수 있는 에너지 계단(에너지 준위)에 따라 정해진다. 빛 알갱이(광자)는 에너지가 계단 차이와 맞을 때만 흡수되는데, 산화철 속 철 이온의 전자는 파랑·초록 빛 에너지를 주로 흡수하고(전하 이동·d-d 전이) 빨간 빛은 흡수하지 못해 반사·산란한다. 그래서 녹과 화성은 붉게 보인다. 흡수된 에너지는 대부분 열로 바뀐다.',
};

SCENES.q2_rust = (g, ctx) => {
  const R = Q2C.rnd(11);
  // ── ① 생활: 꿀이와 자전거 ──
  const life = new THREE.Group(); g.add(life);
  life.add(floor(9, 4, '#bbf7d0'));
  const pig = animal('pig', '#f9a8d4', 1.1); pig.position.set(-2.3, 0, .6); pig.rotation.y = .5; life.add(pig);
  const bike = new THREE.Group(); bike.position.set(.7, 0, 0); bike.scale.setScalar(1.25); life.add(bike);
  const frameMat = mat('#9ca3af'), wheelGeo = new THREE.TorusGeometry(.45, .06, 10, 32);
  for (const x of [-.75, .75]) { const w = new THREE.Mesh(wheelGeo, mat('#1f2937')); w.position.set(x, .5, 0); bike.add(w); const h = cyl(.07, .07, .14, frameMat, x, .5, 0); h.rotation.x = Math.PI / 2; bike.add(h); }
  for (const [a, b] of [[[-.75, .5], [0, .55]], [[0, .55], [.75, .5]], [[0, .55], [.3, 1.15]], [[-.75, .5], [-.35, 1.08]], [[-.35, 1.08], [.3, 1.15]], [[.75, .5], [.6, 1.3]]]) { const r = rod(.055, frameMat); stick(r, V(a[0], a[1], 0), V(b[0], b[1], 0)); bike.add(r); }
  bike.add(box(.36, .08, .2, '#1f2937', -.38, 1.15, 0), box(.08, .06, .7, frameMat, .6, 1.32, 0));
  const spots = Array.from({ length: 7 }, (_, i) => { const s = ball(.07, '#9a3412'); const k = i / 6; s.position.set(lerp(-.6, .6, k), lerp(.55, 1.1, R()), .06); bike.add(s); return s; });
  const cloud = new THREE.Group(); cloud.position.set(.7, 3.2, 0); life.add(cloud);
  for (let i = 0; i < 5; i++) cloud.add(ball(.35 + .1 * (i % 2), '#94a3b8', -.8 + i * .4, .1 * (i % 2), 0));
  const dropGeo = new THREE.SphereGeometry(.045, 8, 6), dropMat = mat('#3b82f6');
  const drops = Array.from({ length: 36 }, (_, k) => { const d = new THREE.Mesh(dropGeo, dropMat); d.scale.set(1, 2.4, 1); d.userData.x = .7 - 1.6 + 3.2 * R(); d.userData.z = -.6 + 1.2 * R(); life.add(d); return d; });
  const sun = ball(.35, emat('#facc15', .9), -1, 3.1, -.5); life.add(sun);
  const lRain = label('비가 와요', .42, '#bfdbfe'), lDays = label('며칠 뒤…', .42, '#fde047'), lRed = label('빨개졌어요!', .48, '#fdba74');
  lRain.position.set(-1.1, 2.6, 0); lDays.position.set(.7, 2.7, 0); lRed.position.set(.7, 2.7, 0); life.add(lRain, lDays, lRed);
  function lifeAt(t, labels = true) {
    const rain = t > 1 && t < 5;
    cloud.visible = t > .6 && t < 5.4; cloud.position.x = .7 + .15 * Math.sin(t);
    drops.forEach((d, k) => { d.visible = rain; d.position.set(d.userData.x, .1 + ((3 - ((t * 3.2 + k * .37) % 3)) % 3), d.userData.z); });
    sun.visible = t > 5.2; sun.position.y = 2.5 + .6 * seg(t, 5.2, 6.4);
    const rk = seg(t, 6.5, 9.5); frameMat.color.copy(Q2C.grey).lerp(Q2C.rust, rk);
    spots.forEach((s, i) => { s.visible = rk > i / 8; s.scale.setScalar(.4 + rk); });
    const hop = t > 9.5 ? Math.abs(Math.sin((t - 9.5) * 6)) * .25 : 0;
    pig.position.y = hop; pig.userData.armR.rotation.z = t > 9.5 ? -1.6 - .4 * Math.sin(t * 8) : 0;
    lRain.visible = labels && rain; lDays.visible = labels && t > 5.2 && t < 6.6; lRed.visible = labels && t > 9.5;
  }

  // ── ② 확대: 쇠 원자 + 산소 원자 ──
  const atoms = new THREE.Group(); g.add(atoms);
  atoms.add(box(5, .3, 1.4, '#9ca3af', 0, .1, 0));
  const FeX = [-1.65, -.55, .55, 1.65], pairs = FeX.map(x => Q2C.pair(atoms, x, .62, 1));
  const T0 = k => 1.6 + k * 1.5;
  const fl = Q2C.flash(); atoms.add(fl);
  const lFe = label('쇠 원자', .42), lO = label('산소', .42, '#fecaca'), lJoin = label('손잡아요!', .46, '#fde047'), lRust = label('빨간 녹!', .5, '#fdba74');
  lFe.position.set(-1.65, 1.55, .3); lO.position.set(-.25, 3.2, .4); lJoin.position.set(-1.65, 1.98, .3); lRust.position.set(0, 2.3, .3); atoms.add(lFe, lO, lJoin, lRust);
  function atomsAt(t, labels = true) {
    pairs.forEach((p, k) => p.update(t, T0(k)));
    let fk = -1; FeX.forEach((x, k) => { if (t >= T0(k) && t < T0(k) + .6) fk = k; });
    if (fk >= 0) { fl.position.copy(pairs[fk].A).add(V(0, -.15, .2)); Q2C.setFlash(fl, (t - T0(fk)) / .6); } else fl.visible = false;
    lFe.visible = labels && t < 1.2; lO.visible = labels && t < 1.2;
    lJoin.visible = labels && t > T0(0) && t < T0(0) + 1.8; lRust.visible = labels && t > T0(3) + 1;
  }

  // ── ③ 우주: 화성 ──
  const space = new THREE.Group(); g.add(space);
  space.add(starField(300, 25));
  const mars = new THREE.Group(); mars.position.set(-1, .8, 0); space.add(mars);
  const marsSpin = new THREE.Group(); mars.add(marsSpin);
  marsSpin.add(ball(1.3, '#c2410c'));
  for (let i = 0; i < 14; i++) { const d = V(R() - .5, R() - .5, R() - .5).normalize(); const p = ball(.22 + .18 * R(), i % 2 ? '#9a3412' : '#ea580c'); p.position.copy(d.multiplyScalar(1.2)); p.scale.set(1, 1, .3); p.lookAt(0, 0, 0); marsSpin.add(p); }
  const cap = ball(.45, '#f8fafc', 0, 1.13, 0); cap.scale.set(1, .3, 1); marsSpin.add(cap);
  const dust = Array.from({ length: 30 }, () => { const d = ball(.06, '#fb923c'); mars.add(d); return d; });
  const patch = new THREE.Group(); patch.position.set(2.45, -.15, 0); space.add(patch);
  patch.add(box(2, .25, 1.1, '#9a3412', 0, 0, 0));
  for (let i = 0; i < 6; i++) patch.add(ball(.07 + .05 * R(), '#c2410c', -.85 + 1.7 * R(), .15, -.4 + .8 * R()));
  const ring = mesh(new THREE.TorusGeometry(1.35, .05, 8, 48), '#e5e7eb', 0, .55, 0); patch.add(ring);
  const mp = [Q2C.pair(patch, -.45, .42, .62), Q2C.pair(patch, .45, .42, .62)];
  const fl2 = Q2C.flash(); fl2.scale.setScalar(.6); patch.add(fl2);
  const dash = line([[.25, .9, 0], [1.1, .55, 0]], '#e5e7eb', true); space.add(dash);
  const lMars = label('화성', .5, '#fdba74'), lLand = label('녹슨 땅!', .45, '#fde047'), lDust = label('빨간 먼지 바람', .42, '#fed7aa');
  lMars.position.set(-1, 2.6, 0); lLand.position.set(2.45, 1.75, 0); lDust.position.set(-1, 2.6, 0); space.add(lMars, lLand, lDust);
  function spaceAt(t, labels = true) {
    marsSpin.rotation.y = t * .35;
    const pk = seg(t, 3.5, 4.5); patch.visible = dash.visible = pk > 0; patch.scale.setScalar(Math.max(.01, pk));
    mp[0].update(t, 5.6); mp[1].update(t, 6.6);
    const fa = t >= 5.6 && t < 6.2 ? (t - 5.6) / .6 : t >= 6.6 && t < 7.2 ? (t - 6.6) / .6 : -1;
    if (fa >= 0) { fl2.position.copy(mp[t < 6.6 ? 0 : 1].A).add(V(0, -.1, .15)); Q2C.setFlash(fl2, fa); fl2.scale.multiplyScalar(.6); } else fl2.visible = false;
    const storm = seg(t, 9.5, 10.5);
    dust.forEach((d, k) => { d.visible = storm > 0; const a = k * 2 * Math.PI / 30 + t * .9, r = 1.42 + .15 * Math.sin(t * 3 + k); d.position.set(r * Math.cos(a), .45 * Math.sin(k * 1.7 + t), r * Math.sin(a)); d.scale.setScalar(storm); });
    lMars.visible = labels && t < 3.5; lLand.visible = labels && t > 6.2 && t < 9.6; lDust.visible = labels && t > 10.2;
  }

  // ── ④ ⚛️ 양자 한 조각: 녹 속 전자가 초록·파랑 빛을 먹고, 빨강만 튕겨요 ──
  const qz6 = new THREE.Group(); g.add(qz6);
  qz6.add(starField(220, 25));
  const qSun = ball(.45, emat('#facc15', .9), -3.0, 2.3, 0); qz6.add(qSun);
  const GP = V(-.2, .55, 0);
  const qMars = ball(.9, '#c2410c'); qMars.position.copy(GP); qz6.add(qMars);
  const grain = new THREE.Group(); grain.position.copy(GP); qz6.add(grain);
  const gFe = critter(.5, '#b4410c'); grain.add(gFe);
  const gO = critter(.32, '#ef4444'); gO.position.set(.05, .72, 0); grain.add(gO);
  const gB = rod(.06, '#fbbf24'); stick(gB, V(0, .4, 0), V(.04, .5, 0)); grain.add(gB);
  // 전자 계단 (2권 5편과 같은 모양): 녹 알갱이 바로 오른쪽
  const stairs = new THREE.Group(); stairs.position.set(1.05, -.05, 0); qz6.add(stairs);
  const SH = [0, .42, .84], SX = [0, .45, .9];
  SH.forEach((h, i) => stairs.add(box(.45, h + .12, .5, ['#fef3c7', '#fde68a', '#fbbf24'][i], SX[i], (h + .12) / 2 - .06, 0)));
  const qe = critter(.13, '#38bdf8', { squash: 1 }); stairs.add(qe);
  const eyeG = new THREE.Group(); eyeG.position.set(2.9, 2.25, .3); qz6.add(eyeG);
  eyeG.add(ball(.42, '#ffffff'), ball(.17, '#1f2937', 0, 0, .33));
  const iris = mesh(new THREE.TorusGeometry(.24, .05, 8, 28), '#ef4444', 0, 0, .3); eyeG.add(iris);
  const phGeo = new THREE.SphereGeometry(.12, 12, 8);
  const PH = [['#3b82f6', 1.4, 'eat', 2], ['#22c55e', 2.2, 'eat', 1], ['#ef4444', 3.0, 'bounce', 0]].map(([c, t0, kind, st]) => { const m = new THREE.Mesh(phGeo, emat(c, 1)); qz6.add(m); const f = mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false })); qz6.add(f); return { m, f, t0, kind, st }; });
  const SUNP = V(-3.0, 2.3, 0), HIT = GP.clone().add(V(-.3, .2, .3)), EYEP = V(2.9, 2.25, .5);
  const lQ1 = label('화성 녹 가루를 아주 크게!', .42, '#fdba74'), lQ2 = label('● 햇빛 = 빨·초·파 빛 알갱이', .4, '#fde68a'), lQ3 = label('초록·파랑은 쏙 먹어요', .44, '#86efac'), lQ4 = label('빨강만 튕겨 눈으로!', .46, '#fca5a5');
  [lQ1, lQ2, lQ3, lQ4].forEach(l => { l.position.set(.2, 3.25, .3); qz6.add(l); });
  // 전자 높이: 파랑을 먹으면 두 칸, 초록을 먹으면 한 칸 올라갔다가 천천히 내려와요(열)
  const stepAt = t => { const up2 = seg(t, 2.6, 2.9) * (1 - seg(t, 3.3, 3.9)), up1 = seg(t, 3.4, 3.7) * (1 - seg(t, 4.3, 4.9)); return Math.max(2 * up2, up1); };
  function qzAt(t) {
    const m = seg(t, .3, 1.4); qMars.scale.setScalar(Math.max(.01, 1 - m)); qMars.visible = m < .99;
    grain.visible = m > .01; grain.scale.setScalar(Math.max(.01, m)); wobble(gFe, t, .3); wobble(gO, t + 1, .4);
    stairs.visible = eyeG.visible = m > .5; stairs.scale.setScalar(Math.max(.01, seg(t, .8, 1.6)));
    const sk = stepAt(t), i0 = Math.floor(sk), fr = sk - i0, i1 = Math.min(2, i0 + 1);
    qe.position.set(lerp(SX[i0], SX[i1], fr), lerp(SH[i0], SH[i1], fr) + .19 + .12 * Math.sin(Math.PI * fr), .05); wobble(qe, t, .6);
    PH.forEach(o => {
      const a = seg(t, o.t0, o.t0 + 1.2);
      if (o.kind === 'eat') {
        o.m.visible = a > 0 && a < 1; o.m.position.lerpVectors(SUNP, HIT, a);
        const fk = (t - o.t0 - 1.2) / .6; o.f.visible = fk > 0 && fk < 1; if (o.f.visible) { o.f.position.copy(HIT); o.f.scale.setScalar(.5 + 1.5 * fk); o.f.material.opacity = .7 * (1 - fk); }
      } else {
        const b = seg(t, o.t0 + 1.25, o.t0 + 2.9);
        o.m.visible = a > 0 && b < 1; o.m.position.copy(a < 1 ? SUNP.clone().lerp(HIT, a) : HIT.clone().lerp(EYEP, b)); if (a >= 1 && b > 0) o.m.position.y += .5 * Math.sin(Math.PI * b);
        o.f.visible = false; iris.scale.setScalar(.6 + .6 * seg(t, o.t0 + 2.8, o.t0 + 3.2)); iris.visible = t > o.t0 + 2.8;
      }
    });
    const nm = Q2C.naming();
    lQ1.visible = !nm && t < 1.4; lQ2.visible = !nm && t >= 1.4 && t < 2.6; lQ3.visible = !nm && t >= 2.6 && t < 4.6; lQ4.visible = !nm && t >= 4.6;
  }
  qz6.visible = false;

  const draw = (t, ph) => {
    const nm = Q2C.naming(), lab = !nm;
    let L = false, A = false, S = false; qz6.visible = false;
    if (ph === 1) { L = true; lifeAt(t, lab); }
    else if (ph === 2) { A = true; atomsAt(t, lab); }
    else if (ph === 3) { S = true; spaceAt(t, lab); }
    else if (ph === 4) { qz6.visible = true; qzAt(t); }
    else if (t < 6) { L = true; lifeAt(t * 2, lab); }          // 요약: 자전거 녹슬기(빠르게) → 화성
    else { S = true; spaceAt((t - 6) * 1.75, lab); }
    life.visible = L; atoms.visible = A; space.visible = S;
    ctx.bg(S || ph === 4 ? '#0b1026' : BOOK.sceneBg);
  };
  const patchSpot = () => patch.localToWorld(V(0, .6, 0));
  draw.spots = {
    1: [['🔍 녹스는 자전거', [.7, 1, 0], 3.4, '비를 맞은 쇠가 며칠 동안 조금씩 빨개져요', null, { loop: [6.3, 9.8], slow: .5 }], ['🔍 꿀이', pig, 3]],
    2: [['🔍 손잡는 곳', () => g.localToWorld(V(-1.65, 1.3, 0)), 2.5, '산소가 쇠 원자에 와서 손잡으면 빨갛게 변해요', null, { loop: [.6, 3.4], slow: .5 }], ['🔍 빨간 녹', [0, .9, 0], 4.6, '쇠와 산소가 손잡은 녹 알갱이들이에요']],
    3: [['🔍 녹슨 땅', patchSpot, 2.8, '화성 땅의 쇠가 산소와 손잡아 녹이 됐어요', null, { loop: [4.6, 7.8], slow: .5 }], ['🔍 먼지 바람', mars, 5.2, '빨간 녹 가루가 바람에 날려 온 화성을 덮어요', null, { loop: [9.6, 13.5], slow: .5 }]],
    4: [['🔍 먹는 전자', [.55, .8, 0], 3.0, '초록·파랑 빛 알갱이를 먹고 전자가 계단을 콩 올라가요', null, { loop: [1.6, 4.4], slow: .5 }], ['🔍 튕기는 빨간 빛', [1.4, 1.5, 0], 4.3, '빨간 빛 알갱이만 튕겨 나와 눈으로 가요', null, { loop: [3.4, 6.6], slow: .5 }]],
    0: [['🔍 녹스는 자전거', [.7, 1, 0], 3.4, '비를 맞은 쇠가 빨개져요', null, { loop: [3, 5], slow: .5 }], ['🔍 녹슨 땅', patchSpot, 2.8, '화성 땅의 쇠도 녹슬었어요', null, { loop: [8.6, 10.4], slow: .5 }]],
  };
  draw.cam = {
    2: [[1, 0], [5.4, 1], [9.4, -1]],
    3: [[4.2, 0], [8.8, 1], [13.2, -1]],
    4: [[2.2, 0], [5, -1], [5.6, 1], [8.8, -1]],
    0: [[3, 0], [5.6, -1], [8.6, 1], [12.6, -1]],
  };
  return draw;
};
