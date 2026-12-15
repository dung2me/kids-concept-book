// 양자물리 4권 2. 파동-입자 이중성 (BRIEF11 v2) — 물놀이 통: 물결은 줄무늬 → 주황 구슬(비교 친구)은 두 무더기 → 하늘색 전자를 하나씩 콕(예측 멈춤) → 모이면 줄무늬 → 물결 줄무늬와 나란히
// 색 짝: 파란 물결 #60a5fa = 물결 줄무늬(확률 파동) / 하늘색 #38bdf8 = 전자 / 주황 구슬 #f97316 = 보통 물건(비교, 전자와 다른 것이라 다른 색, 바뀌는 장면 없음) / 노란 반짝 #fde047
// 이 편은 "하나씩 와도 모이면 줄무늬"까지만. 전자 하나가 두 틈을 다 지나는 이야기는 4-3, 불빛이 건드리면 사라지는 이야기는 4-4.
LESSONS[1] = {
  scene: 'q4_dual', law: '알갱이인데 물결처럼', title: '물놀이 통의 두 틈',
  cam: [-1.0, 6.6, 4.6], tgt: [.3, 0, .3], fit: 1.25, T: 12,
  story: '빛이 알갱이였지요? 이번엔 전자가 알갱이인지 물결인지 봐요.',
  ask: '구슬처럼 콕? 물결처럼 줄무늬? 전자는 어느 쪽일까?',
  watch: [
    ['물결이 두 틈을 지나면 끝 벽에 줄무늬가 생겨요.', 12, '🔍 「겹치는 물결」을 누르면 두 틈에서 나온 물결이 겹치는 모습이 천천히 되풀이돼요'],
    ['주황 구슬은 한 틈으로만 쏙! 끝 벽에 두 무더기가 쌓여요.', 10, '🔍 「틈을 지나는 구슬」을 누르면 구슬이 한 틈으로 지나가는 순간이 천천히 되풀이돼요'],
    ['이번엔 하늘색 전자를 하나씩 쏴요.', 12, '🔍 「하나씩 콕」을 누르면 전자 하나가 끝 벽에 콕 찍히는 순간이 천천히 되풀이돼요'],
    ['하나씩 콕인데, 모이면 물결 줄무늬랑 똑같아요!', 11, '🔍 「똑같은 줄무늬」를 누르면 전자 점 위로 물결 줄무늬가 겹쳐지는 모습이 되풀이돼요'],
  ],
  predict: { scene: 2, at: 7.0, q: '전자가 아주 많이 모이면 벽은?',
    choices: [['🦓', '줄무늬가 생겨요!'], ['⛰️', '두 무더기가 돼요!'], ['🌫️', '골고루 퍼져요!']], answer: -1,
    after: '하나씩 콕콕인데, 모이니 줄무늬!', afterAt: 11.0 },
  q: '전자는 하나씩 왔어요. 그런데 왜 줄무늬가 생겼을까?',
  choices: [['🌊', '물결처럼 지나가서!'], ['💥', '서로 많이 부딪혀서!'], ['🧱', '벽이 원래 줄무늬라서!']], answer: 0, back: 3,
  hint: '전자는 하나씩 와서 부딪힐 친구가 없었어요. 같은 벽에 구슬은 두 무더기였지요? 전자는 물결이랑 같은 줄무늬였어요.',
  q2: '전자를 딱 세 개만 쏘면 벽은?',
  choices2: [['🔵', '점 세 개만 콕!'], ['🦓', '줄무늬가 또렷!'], ['⛰️', '무더기 두 개!']], answer2: 0,
  hint2: '영상이 멈췄을 때를 떠올려 봐요. 처음 몇 개는 점만 콕콕이었지요? 아주 많이 모여야 줄무늬가 보여요.',
  kid: '전자는 하나씩 콕! 모이면 물결 줄무늬!',
  name: { term: '파동-입자 이중성', kid: '알갱이이면서 물결', what: '전자는 벽에 하나씩 콕 찍히는 알갱이예요. 그런데 많이 모이면 물결처럼 줄무늬를 그려요. 알갱이이면서 물결이에요!' },
  habit: '물놀이할 때는 어른과 함께 하고, 친구 얼굴에 물을 튀기지 않아요.',
  adult: {
    core: '파동-입자 이중성: 전자와 빛은 검출될 때는 한 점씩 알갱이로 나타나지만, 어디에 나타날지의 확률은 파동처럼 간섭 무늬를 따른다.',
    cond: ['전자를 한 번에 하나씩 보내도 쌓이면 무늬가 생긴다. 전자끼리 부딪혀서 생기는 무늬가 아니다(문제 ②의 오답 "서로 부딪혀서"가 이 오개념).', '점 몇 개만으로는 무늬가 보이지 않는다. 무늬는 많이 쌓였을 때의 통계(확률 분포)다(문제 ③).', '틈 간격이 파장과 비슷할 만큼 작아야 무늬가 보인다. 공이나 사람처럼 무거운 것은 파장이 너무 짧아 무늬가 보이지 않는다.', '이 편은 "하나씩 와도 모이면 줄무늬"까지만 다룬다. 전자 하나의 파동이 두 틈을 함께 지나는 이야기(중첩)는 4-3, 어느 틈으로 갔는지 빛으로 확인하면 무늬가 사라지는 이야기(측정)는 4-4로 넘긴다.'],
    life: '전자 현미경은 전자의 아주 짧은 파장 덕분에 빛 현미경보다 훨씬 작은 것(바이러스, 원자 배열)을 볼 수 있다.',
    map: '파란 물결 = 확률 파동, 칸막이의 두 틈 = 이중 슬릿, 주황 구슬 = 보통 물건(비교 대상, 전자가 아님), 하늘색 = 전자, 끝 벽의 점 = 전자가 검출된 자리',
    more: '토머스 영이 1801년 빛으로 두 틈 실험을 했고, 1961년 옌손(Claus Jönsson)이 전자로, 1989년 도노무라 아키라 연구팀이 전자를 한 개씩 보내 점이 쌓여 무늬가 되는 것을 보였다. 드브로이(1924): 물질도 파장 λ = h/p를 가진다. 물결 통은 비유이며 실제 전자 무늬는 훨씬 작다.',
  },
};

SCENES.q4_dual = (g, ctx) => {
  const WAVE = '#60a5fa', SKY = '#38bdf8', YEL = '#fde047', ORG = '#f97316';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  let sd = 20251109; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const gss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
  const lab = (txt, sz, col, x, y, z, par = g) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); l.visible = false; return l; };
  const SRC = V(-2.7, .08, 0), SLIT = [-.5, .5], SX = 3.15, ZW = 1.9;
  const I = z => Math.cos(Math.PI * z / .55) ** 2 * Math.exp(-((z / 1.7) ** 2));   // 줄무늬 밝기

  // 물놀이 통
  g.add(box(6.6, .06, 4.2, '#bfdbfe', .2, 0, 0));
  for (const [w, d, x, z] of [[6.8, .12, .2, 2.15], [6.8, .12, .2, -2.15], [.12, 4.4, -3.15, 0]]) g.add(box(w, .3, d, '#f8fafc', x, .12, z));
  for (const [z0, z1] of [[-2.1, -.62], [-.38, .38], [.62, 2.1]]) g.add(box(.14, .38, z1 - z0, '#64748b', 0, .19, (z0 + z1) / 2));
  // 끝 벽(카메라 쪽으로 기울여서 점이 잘 보이게)
  const scr = new THREE.Group(); scr.position.set(SX + .15, .03, 0); scr.rotation.z = -.95; g.add(scr);
  scr.add(box(.06, 1.2, 4.2, '#f8fafc', 0, .6, 0));
  const onScr = (v, z) => V(-.045, .12 + v * .96, z);   // v 0..1
  scr.updateMatrixWorld(true);
  const scrW = (v, z) => scr.localToWorld(onScr(v, z));
  // 물결 줄무늬 띠
  const bands = []; const NB = 23;
  for (let i = 0; i < NB; i++) {
    const z = -ZW + (i + .5) * 2 * ZW / NB, b = box(.012, 1.0, 2 * ZW / NB, new THREE.MeshBasicMaterial({ color: new THREE.Color('#f8fafc').lerp(new THREE.Color('#2563eb'), I(z)), transparent: true, opacity: 0, depthWrite: false }));
    b.position.copy(onScr(.5, z)).add(V(-.01, 0, 0)); scr.add(b); bands.push(b);
  }
  const setBands = k => bands.forEach(b => { b.visible = k > .02; b.material.opacity = k; });

  // 물결 반원
  const arcG = new THREE.RingGeometry(.955, 1, 56, 1, -Math.PI / 2, Math.PI);
  const mkArc = () => { const m = new THREE.Mesh(arcG, new THREE.MeshBasicMaterial({ color: WAVE, transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; g.add(m); return m; };
  const srcArcs = Array.from({ length: 4 }, mkArc), slitArcs = [0, 1].map(() => Array.from({ length: 5 }, mkArc));
  const P = .9, SP = 1.1, DEL = Math.hypot(SRC.x, .5) / SP;
  const arcsAt = (t, t0, k = 1) => {
    const n = Math.floor((t - t0) / P);
    srcArcs.forEach((a, i) => { const age = t - t0 - (n - i) * P, r = age * SP; a.visible = k > .02 && n - i >= 0 && r > .05 && r < 2.65; if (a.visible) { a.position.set(SRC.x, .07, 0); a.scale.set(r, r, 1); a.material.opacity = k * .85 * (1 - r / 3); } });
    slitArcs.forEach((arr, s) => {
      const t1 = t0 + DEL, m = Math.floor((t - t1) / P);
      arr.forEach((a, i) => { const age = t - t1 - (m - i) * P, r = age * SP; a.visible = k > .02 && m - i >= 0 && r > .05 && r < 3.1; if (a.visible) { a.position.set(0, .08, SLIT[s]); a.scale.set(r, r, 1); a.material.opacity = k * .8 * (1 - r / 3.4); } });
    });
  };

  // 보리 + 쏘개
  const bori = animal('bear', '#c68642', .9); bori.position.set(-3.0, 0, 2.6); bori.rotation.y = .5; g.add(bori);
  const gun = new THREE.Group(); gun.position.set(-3.0, .32, 0); g.add(gun);
  const gb = cyl(.22, .28, .7, '#475569'); gb.rotation.z = -Math.PI / 2; gun.add(gb, cyl(.05, .05, .3, '#475569', 0, -.2, 0));
  const fadeObj = (o, k) => { o.visible = k > .02; if (o.visible) setOpacity(o, k); };

  // 구슬(장면 2): 한 틈을 골라 곧게, 두 무더기
  const NM = 24, MT = i => .8 + i * .34, MF = .75;
  const mInfo = Array.from({ length: NM }, () => { const s = rnd() < .5 ? 0 : 1, z = clamp(SLIT[s] * 2.1 + gss() * .16, -ZW, ZW); return { s, z, v: .15 + .7 * rnd() }; });
  const mFly = Array.from({ length: NM }, () => { const b = ball(.09, ORG); b.visible = false; g.add(b); return b; });
  const mDot = mInfo.map(o => { const d = ball(.065, '#ea580c'); d.position.copy(onScr(o.v, o.z)); d.visible = false; scr.add(d); return d; });
  const pathAt = (start, s, end, u) => u < .5 ? start.clone().lerp(V(0, .25, s), u * 2) : V(0, .25, s).lerp(end, (u - .5) * 2);
  const marblesAt = (t, k = 1) => mInfo.forEach((o, i) => {
    const a = t - MT(i), f = mFly[i]; f.visible = k > .5 && a > 0 && a < MF;
    if (f.visible) f.position.copy(pathAt(V(-2.6, .35, .1), SLIT[o.s], scrW(o.v, o.z), a / MF));
    mDot[i].visible = a >= MF && k > .02; if (mDot[i].visible) { mDot[i].material.transparent = true; mDot[i].material.opacity = k; }
  });

  // 전자(장면 3·4): 줄무늬 확률로 콕
  const NE = 72, eInfo = [];
  while (eInfo.length < NE) { const z = (rnd() * 2 - 1) * ZW; if (rnd() < I(z)) eInfo.push({ z, v: .1 + .8 * rnd() }); }
  const ET = i => i < 6 ? 3.8 + i * .75 : 8.3 + (i - 6) * .045, EF = .6;
  const eDot = eInfo.map(o => { const d = ball(.055, emat(SKY, .5)); d.position.copy(onScr(o.v, o.z)); d.visible = false; scr.add(d); return d; });
  const eBig = critter(.16, SKY); eBig.visible = false; g.add(eBig);
  const eSmall = Array.from({ length: 4 }, () => { const b = ball(.06, emat(SKY, .8)); b.visible = false; g.add(b); return b; });
  const haze = mesh(new THREE.CircleGeometry(.75, 32), new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0, depthWrite: false })); haze.rotation.x = -Math.PI / 2; haze.position.set(.05, .1, 0); g.add(haze);
  const flC = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, depthWrite: false })); scr.add(flC);
  const morphBall = ball(.16, SKY); g.add(morphBall);
  const elecAt = (t, timeOf) => {
    let si = 0; let hz = 0, lastHit = -9, lastI = -1;
    eInfo.forEach((o, i) => {
      const a = t - timeOf(i); eDot[i].visible = a >= EF;
      if (a >= EF && a - EF < .45 && timeOf(i) + EF > lastHit) { lastHit = timeOf(i) + EF; lastI = i; }
      if (a > 0 && a < EF) {
        const u = a / EF, p = u < .5 ? V(-2.6, .35, 0).lerp(V(0, .25, 0), u * 2) : V(0, .25, 0).lerp(scrW(o.v, o.z), (u - .5) * 2);
        if (i < 6) { eBig.visible = true; eBig.position.copy(p); wobble(eBig, t, .8); } else if (si < eSmall.length) { eSmall[si].visible = true; eSmall[si].position.copy(p); si++; }
        hz = Math.max(hz, 1 - Math.abs(u - .5) * 4);
      }
    });
    haze.material.opacity = .45 * clamp(hz, 0, 1);
    const fa = t - lastHit; flC.visible = lastI >= 0 && fa >= 0 && fa < .45 && lastI < 6;
    if (flC.visible) { flC.position.copy(onScr(eInfo[lastI].v, eInfo[lastI].z)); flC.scale.setScalar(1 + 2.5 * fa); flC.material.opacity = 1 - fa / .45; }
  };
  const hideE = () => { eDot.forEach(d => d.visible = false); eBig.visible = false; eSmall.forEach(b => b.visible = false); haze.material.opacity = 0; flC.visible = false; };

  const LP = scrW(.5, -1.0).add(V(-.3, .2, 0));   // 끝 벽 라벨 자리(확대해도 화면 안)
  const l1a = lab('찰랑!', .48, YEL, -2.6, 1.2, 0), l1b = lab('물결이 겹쳐요', .42, YEL, .9, 1.6, -1.6), l1c = lab('● 끝 벽에 줄무늬!', .4, '#93c5fd', LP.x, LP.y, LP.z);
  const l2a = lab('구슬은 한 틈으로만', .42, YEL, -.6, 1.4, -1.5), l2b = lab('● 두 무더기!', .42, '#fdba74', LP.x, LP.y, LP.z);
  const l3a = lab('● 하늘색 전자', .4, '#7dd3fc', -1.9, 1.3, -1.0), l3b = lab('하나씩 콕!', .46, YEL, LP.x, LP.y, LP.z), l3c = lab('어? 줄무늬!', .46, YEL, LP.x, LP.y, LP.z), l0a = lab('모이니 줄무늬!', .46, YEL, LP.x, LP.y, LP.z);
  const l4a = lab('똑같은 줄무늬!', .44, YEL, LP.x, LP.y, LP.z), l4b = lab('● 하늘색 점 = 전자', .38, '#7dd3fc', -1.4, 1.5, 1.6);
  const L = [l1a, l1b, l1c, l2a, l2b, l3a, l3b, l3c, l4a, l4b, l0a];
  // ph 0(문제·이름표 화면 반복): 전자가 하나씩 콕콕 → 빠르게 모여 줄무늬 → 물결 줄무늬가 살짝 겹침
  const ET0 = i => i < 6 ? .6 + i * .7 : 5.0 + (i - 6) * .05;

  const draw = (t, ph) => {
    L.forEach(l => l.visible = false); const n = nm();
    bori.userData.armR.rotation.z = -.2; waddle(bori, t, .1);
    if (ph === 1) {
      fadeObj(bori, 1); fadeObj(gun, 0); morphBall.visible = false; marblesAt(t, 0); hideE();
      arcsAt(t, .8); setBands(seg(t, 5.6, 7.6) * .95);
      bori.userData.armR.rotation.z = -.4 - .5 * Math.abs(Math.sin((t - .8) * Math.PI / P));
      l1a.visible = !n && t > .8 && t < 2.2; l1b.visible = !n && t > 3.6 && t < 7.4; l1c.visible = !n && t > 7.2;
      return;
    }
    arcsAt(-99, 0, 0);
    if (ph === 2) {
      fadeObj(bori, 1); fadeObj(gun, 0); morphBall.visible = false; setBands(0); hideE();
      marblesAt(t);
      let w = 0; for (let i = 0; i < NM; i++) w = Math.max(w, clamp(1 - Math.abs(t - MT(i) + .05) / .2, 0, 1)); bori.userData.armR.rotation.z = -.3 - 1.0 * w;
      l2a.visible = !n && t > 1 && t < 5.5; l2b.visible = !n && t > 6;
      return;
    }
    if (ph === 0) {
      fadeObj(bori, 0); fadeObj(gun, 1); morphBall.visible = false; marblesAt(99, 0); setOpacity(eBig, 1);
      elecAt(t, ET0); setBands(seg(t, 9.0, 10.4) * .45);
      l3b.visible = !n && t > .8 && t < 4.8; l0a.visible = !n && t > 8.4;
      return;
    }
    if (ph === 3) {
      const mf = seg(t, .8, 3.0);
      fadeObj(bori, 1 - mf); fadeObj(gun, mf); setBands(0);
      marblesAt(99, 1 - mf);
      morphBall.visible = false;
      eBig.visible = false; eSmall.forEach(b => b.visible = false);
      if (t < 3.4) { eBig.visible = mf > .02; eBig.position.set(-2.55, .36, 0); setOpacity(eBig, mf); wobble(eBig, t, .6); eDot.forEach(d => d.visible = false); haze.material.opacity = 0; flC.visible = false; }
      else { setOpacity(eBig, 1); elecAt(t, ET); }
      l3a.visible = !n && t > 1.2 && t < 4.2; l3b.visible = !n && t > 4.2 && t < 8.6; l3c.visible = !n && t > 9.6;
      return;
    }
    // ph 4: 점이 빠르게 쌓이고, 물결 줄무늬가 겹쳐요
    fadeObj(bori, 0); fadeObj(gun, 1); morphBall.visible = false; marblesAt(99, 0); setOpacity(eBig, 1);
    elecAt(t, i => .4 + i * .055);
    const k = seg(t, 4.6, 6.6); setBands(k * .7); arcsAt(t, 3.8, k * .8);
    l4b.visible = !n && t > .6 && t < 4.6; l4a.visible = !n && t > 6.2;
  };
  const sw = (v, z) => { const p = scrW(v, z); return [p.x, p.y, p.z]; };
  const bridgeSpots = [
    ['🔍 하늘색 전자', [-2.55, .4, 0], 2.0, '쏘개에서 하늘색 전자가 나와요. 구슬과는 다른 친구예요', null, { loop: [.6, 3.4], slow: .5 }],
    ['🔍 하나씩 콕', sw(.5, 0), 3.8, '전자가 하나씩 와서 끝 벽에 콕 찍혀요. 점이 모이면 줄무늬!', null, { loop: [3.7, 6.8], slow: .5 }],
    ['🔍 끝 벽 줄무늬', sw(.5, 0), 4.3, '점이 모여서 줄이 생겼어요'],
  ];
  draw.spots = {
    1: [['🔍 겹치는 물결', [.9, .1, 0], 3.2, '두 틈에서 나온 물결이 겹쳐요. 만나면 커지고 엇갈리면 잔잔', [0, .7], { loop: [3.0, 6.0], slow: .5 }], ['🔍 끝 벽 줄무늬', sw(.5, 0), 4.3, '파란 줄과 하얀 줄이 번갈아 생겼어요']],
    2: [['🔍 틈을 지나는 구슬', [0, .25, 0], 2.6, '주황 구슬은 한 틈으로만 쏙 지나가요', [0, .8], { loop: [1.6, 3.6], slow: .5 }], ['🔍 두 무더기', sw(.5, 0), 4.3, '구슬은 끝 벽에 두 무더기만 쌓여요']],
    3: bridgeSpots,
    4: [['🔍 똑같은 줄무늬', sw(.5, 0), 4.3, '전자 점 위로 물결 줄무늬가 겹쳐요. 똑같아요!', null, { loop: [3.8, 8.0], slow: .5 }], ['🔍 두 틈', [0, .25, 0], 2.8]],
    0: [['🔍 하나씩 콕', sw(.5, 0), 3.8, '전자가 하나씩 와서 끝 벽에 콕 찍혀요', null, { loop: [.5, 4.8], slow: .5 }], ['🔍 모인 줄무늬', sw(.5, 0), 4.3, '점이 많이 모이니 줄무늬가 생겼어요']],
  };
  draw.cam = { 1: [[3.0, 0], [6.2, -1], [7.4, 1], [10.4, -1]], 2: [[1.6, 0], [4.2, -1], [6.4, 1], [9.0, -1]], 3: [[.8, 0], [3.4, -1], [3.8, 1], [7.4, -1], [9.6, 2]], 4: [[5.0, 0], [9.4, -1]], 0: [[.5, 0], [4.9, -1], [8.4, 1], [11.4, -1]] };
  return draw;
};
