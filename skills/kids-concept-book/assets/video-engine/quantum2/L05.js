// 양자물리 2권 5. 양자 도약 (이어지는 장면판) — 계단 하나로 끝까지
// 보리 계단 콩콩(허공엔 못 서요) → 불빛 계단: 공이 한 칸 내려오면 빨간 불 → 두 칸이면 초록 불
// → 장난감 계단이 원자 속 계단으로 쏙(같은 모양·같은 색) → 원자 속 전자도 한 칸 빨간 빛, 두 칸 초록 빛
LESSONS[4] = {
  scene: 'q2_jump', law: '계단 칸에만 서요', title: '보리의 불빛 계단',
  cam: [0, 1.6, 6.5], tgt: [0, .95, 0], fit: 1.2, T: 12,
  story: '지난번엔 의자 하나에 한 친구만 앉았지요? 오늘은 보리가 계단을 콩콩 올라가요.',
  watch: [
    ['보리는 계단 칸 위에만 설 수 있어요. 계단 사이 허공에는 못 서요!', 10, '🔍 「허공」을 누르면 허공에 서려다 사라지는 모습이 천천히 되풀이돼요'],
    ['밟으면 불이 켜지는 불빛 계단이에요. 파란 공이 한 칸 콩 내려오면 빨간 불이 반짝!', 8, '🔍 「한 칸 콩」을 누르면 빨간 불이 켜지는 순간이 천천히 되풀이돼요'],
    ['이번엔 파란 공이 두 칸을 한 번에 콩! 많이 내려오면 초록 불이 반짝해요.', 8, '🔍 「두 칸 콩」을 누르면 초록 불이 켜지는 순간이 천천히 되풀이돼요'],
    ['원자 속에도 똑같은 계단이 있어요! 파란 공처럼 파란 전자가 계단 칸에만 있어요.', 12, '🔍 「원자 속 계단」을 누르면 둘이 똑같이 콩 내려오는 모습이 천천히 되풀이돼요'],
    ['전자가 한 칸 콩 내려오면 빨간 빛이 뿅! 두 칸 내려오면 초록 빛이 뿅!', 12, '🔍 「전자」를 누르면 빛이 뿅 나오는 순간이 천천히 되풀이돼요'],
  ],
  q: '보리는 계단 사이 허공에 섰나요?',
  choices: [['🙅', '못 서요, 칸에만!'], ['🪽', '네, 허공에 섰어요!'], ['🛝', '반쯤 떠서 섰어요!']], answer: 0,
  hint: '허공에 나타난 흐릿한 보리는 어떻게 됐지요?',
  q2: '파란 전자가 아래 칸으로 콩 내려오면?',
  choices2: [['✨', '빛이 뿅 나와요!'], ['💧', '물이 졸졸 나와요!'], ['🔔', '종소리가 딩동 나요!']], answer2: 0,
  hint2: '불빛 계단에서 파란 공이 내려올 때처럼, 전자가 내려올 때도 반짝였지요?',
  kid: '빛이 뿅 나와요!',
  name: { term: '양자 도약', kid: '계단 콩 내려오기', what: '전자는 원자 속 계단 칸에만 있어요. 아래 칸으로 콩 내려올 때 빛이 뿅 나와요. 한 칸이면 빨강, 두 칸이면 초록처럼 내려온 만큼 빛 색이 달라요!' },
  habit: '계단에서는 뛰지 말고 손잡이를 잡고 한 칸씩 다녀요.',
  adult: '어른용 · 양자 도약(quantum jump): 원자 속 전자의 에너지는 띄엄띄엄한 값(에너지 준위)만 가질 수 있다. 높은 준위에서 낮은 준위로 떨어질 때 그 차이 ΔE = hf 만큼의 광자를 낸다. 많이 떨어질수록 에너지가 커서 빛의 진동수가 높다(빨강보다 초록). 원소마다 준위 간격이 달라 고유한 색(선 스펙트럼)이 나오며, 불꽃놀이·불꽃 반응의 색이 그 예다(나트륨 노랑, 바륨 초록, 스트론튬 빨강). 빛을 흡수하면 위 준위로 올라간다. 비유: 계단 칸 = 에너지 준위, 파란 공 = 전자, 불빛 = 광자.',
};

SCENES.q2_jump = (g, ctx) => {
  const TOP = [.3, .6, .9, 1.2], COLS = ['#fef3c7', '#fde68a', '#fcd34d', '#fbbf24'], BALL = '#38bdf8', RED = '#ef4444', GREEN = '#22c55e', OFF = '#64748b';
  const nm = Q2B.naming;
  const SS = new THREE.Group(), SB = new THREE.Group(), SA = new THREE.Group(); g.add(SS, SB, SA);

  // 계단 만들기: 같은 모양·같은 색을 크기만 바꿔 씁니다. pos(i) = i번째 칸 위 가운데
  const makeStairs = (parent, s, x0, y0) => {
    const grp = new THREE.Group(); grp.position.set(x0, y0, 0); grp.scale.setScalar(s); parent.add(grp);
    const strips = TOP.map((h, i) => {
      const x = (i - 1.5) * .9; grp.add(box(.9, h, 1.3, COLS[i], x, h / 2, 0));
      const m = new THREE.MeshStandardMaterial({ color: OFF, emissive: '#000000', roughness: .4 });
      const st = new THREE.Mesh(new THREE.BoxGeometry(.8, .08, .06), m); st.position.set(x, h - .07, .66); grp.add(st); return m;
    });
    return {
      grp, s, x0, y0,
      pos: (i, r = 0) => V(x0 + (i - 1.5) * .9 * s, y0 + TOP[i] * s + r, 0),
      light(i, c, k) { const m = strips[i]; if (k <= 0) { m.color.set(OFF); m.emissive.set('#000000'); m.emissiveIntensity = 0; } else { m.color.set(c); m.emissive.set(c); m.emissiveIntensity = 1.2 * k; } },
      off() { strips.forEach((_, i) => this.light(i, OFF, 0)); },
    };
  };
  // 공(전자)이 칸 사이를 콩 움직이는 길. ev: [시작초, 도착 칸, 걸리는 초, 높이]
  const path = (t, st, r, evs) => {
    let idx = 3, p = st.pos(3, r), landed = null;
    for (const [t0, to, dur, h] of evs) {
      if (t < t0) break;
      const a = st.pos(idx, r), b = st.pos(to, r);
      if (t < t0 + dur) { const u = (t - t0) / dur, k = ease(u); p = a.clone().lerp(b, k); p.y += h * st.s * Math.sin(Math.PI * u); return { p, landed }; }
      if (to < idx) landed = { i: to, at: t0 + dur, c: idx - to === 1 ? RED : GREEN, n: idx - to };
      idx = to; p = b;
    }
    return { p, landed };
  };
  const glow = (st, landed, t) => { st.off(); if (landed) st.light(landed.i, landed.c, clamp(1 - (t - landed.at) / 2.6, 0, 1)); };

  // ── 장면 1~3: 보리네 불빛 계단 ──
  SS.add(floor(8.4, 3.6, '#fde7c4'));
  const T1 = makeStairs(SS, 1, -.45, 0);
  const bori = animal('bear', '#c68642', .8); SS.add(bori);
  const ghost = animal('bear', '#c68642', .8); SS.add(ghost); Q2B.fade(ghost, .4);
  const lStep = label('한 칸씩 콩콩!', .42, '#fde047'), lX = label('✕ 허공엔 못 서요', .4, '#f87171');
  lStep.position.set(-.4, 2.6, 0); lX.position.set(-1.6, 2.35, .3); SS.add(lStep, lX);
  const ball1 = critter(.15, BALL, { squash: 1 }); SS.add(ball1);
  const ray1 = Q2B.flash(RED, .16), ray1b = Q2B.flash(GREEN, .16); SS.add(ray1, ray1b);
  const lRed = label('한 칸 → 빨간 불!', .42, RED), lGreen = label('두 칸 → 초록 불!', .42, GREEN);
  lRed.position.set(-.2, 2.4, .3); lGreen.position.set(-.7, 2.3, .3); SS.add(lRed, lGreen);
  const lLamp = label('불빛 계단', .4, '#fde047'); lLamp.position.set(-.45, 2.6, 0); SS.add(lLamp);

  const climb = t => {
    T1.off(); ball1.visible = false; Q2B.vis(false, lRed, lGreen, lLamp, ray1, ray1b);
    let x = -2.9, y = 0, face = Math.PI / 2;
    const PX = [-2.9, ...[0, 1, 2, 3].map(i => T1.pos(i).x)], PY = [0, ...TOP];
    for (let k = 0; k < 4; k++) {
      const h = Q2B.hop(t, .6 + k, .7, PX[k], PY[k], PX[k + 1], PY[k + 1], .45);
      if (h) { x = h.x; y = h.y; break; }
      if (t >= 1.3 + k) { x = PX[k + 1]; y = PY[k + 1]; }
    }
    if (t >= 4.3) face = 0;
    bori.position.set(x, y, 0); bori.rotation.y = face;
    bori.userData.armR.rotation.z = t > 4.4 && t < 9 ? 2.4 + .4 * Math.sin(t * 8) : 0; waddle(bori, t, .15);
    // 허공의 흐릿한 보리: 나타났다가 흔들리며 사라져요
    const gk = seg(t, 5, 5.6) * (1 - seg(t, 7.6, 8.4));
    ghost.visible = gk > .02; Q2B.fade(ghost, .45 * gk);
    ghost.position.set(-2.3, .85 + .08 * Math.sin(t * 3), .2); ghost.rotation.y = 0;
    ghost.userData.body.rotation.z = t > 6.4 ? .25 * Math.sin(t * 16) : 0;
    lStep.visible = !nm() && t > .6 && t < 4.6;
    lX.visible = !nm() && t > 5.8 && t < 8.6;
  };
  const standTop = () => { const p = T1.pos(3); bori.position.set(p.x + .3, p.y, -.15); bori.rotation.y = -Math.PI / 2; bori.userData.armR.rotation.z = 0; bori.userData.body.rotation.z = 0; ghost.visible = false; Q2B.vis(false, lStep, lX); };
  const lampScene = (t, two) => {
    standTop(); Q2B.vis(false, ray1, ray1b, lRed, lGreen);
    const evs = two ? [[2, 1, 1, .8]] : [[2, 2, .8, .35]];
    const { p, landed } = path(t, T1, .15, evs);
    p.x -= .25; ball1.position.copy(p); ball1.visible = true; wobble(ball1, t, landed ? .3 : 1);
    bori.userData.armL.rotation.z = t < 2 ? -1.2 : lerp(-1.2, 0, seg(t, 2, 2.6));
    glow(T1, landed, t);
    const ray = two ? ray1b : ray1;
    if (landed) { const a = t - landed.at; ray.visible = a < 1.6; if (ray.visible) { ray.position.copy(T1.pos(landed.i)).add(V(0, .2 + 1.1 * a, .7)); ray.scale.setScalar(.8 + .6 * a); ray.material.opacity = 1 - a / 1.6; } } else ray.visible = false;
    lLamp.visible = !nm() && t < 1.9;
    (two ? lGreen : lRed).visible = !nm() && !!landed && t - landed.at < 4.5;
  };

  // ── 장면 4: 장난감 계단 = 원자 속 계단 (같은 모양으로 쏙 들어가요) ──
  SB.add(box(2.9, .1, 1.4, '#fde7c4', -1.65, -.05, 0));
  const T2 = makeStairs(SB, .6, -1.65, 0);
  const ball2 = critter(.12, BALL, { squash: 1 }); SB.add(ball2);
  const AC = V(1.45, 1.2, 0), bubble = mesh(new THREE.SphereGeometry(1.35, 36, 24), tmat('#a5b4fc', .35)); bubble.position.copy(AC); SB.add(bubble);
  const nucB = critter(.2, RED, { squash: 1 }); nucB.position.set(AC.x, AC.y - .95, .2); SB.add(nucB);
  const A2 = makeStairs(SB, .42, AC.x, AC.y - .62);
  const ghostSt = makeStairs(SB, .6, -1.65, 0);
  const el2 = critter(.1, BALL, { squash: 1 }); SB.add(el2);
  const ph2 = [RED, GREEN].map(c => { const f = Q2B.flash(c, .1); SB.add(f); return f; });
  const lToy = label('장난감 계단', .36, '#fde047'), lAtom = label('원자 속 계단', .36, '#c7d2fe'), lSame = label('똑같아요!', .46, '#fde047');
  lToy.position.set(-1.65, 1.5, .3); lAtom.position.set(AC.x, AC.y + 1.45, .3); lSame.position.set(0, 3.0, .3); SB.add(lToy, lAtom, lSame);
  const SYNC = [[3.5, 2, .8, .35], [6.3, 3, .8, .35], [8.2, 1, 1, .8]];
  const bridge = t => {
    // 0~2.8 장난감 계단 그림자가 원자 속으로 날아가 작아져요
    const k = seg(t, .4, 2.6);
    ghostSt.grp.position.set(lerp(-1.65, A2.x0, k), lerp(0, A2.y0, k), lerp(0, .1, k)); ghostSt.grp.scale.setScalar(lerp(.6, .42, k));
    Q2B.fade(ghostSt.grp, (k > 0 ? .55 : 0) * (1 - seg(t, 2.4, 3)));
    Q2B.fade(A2.grp, seg(t, 2.2, 3));
    bubble.visible = true; bubble.material.opacity = .35 * seg(t, 0, 1.2); nucB.visible = t > .6; wobble(nucB, t, .3);
    const a = path(t, T2, .12, SYNC), b = path(t, A2, .1, SYNC);
    ball2.position.copy(a.p); el2.position.copy(b.p).add(V(0, 0, .15)); el2.visible = t > 2.6;
    wobble(ball2, t, 1); wobble(el2, t + 1, 1);
    glow(T2, a.landed, t); glow(A2, b.landed, t);
    ph2.forEach(f => f.visible = false);
    if (b.landed && t > 2.6) { const f = ph2[b.landed.n === 1 ? 0 : 1], u = t - b.landed.at; f.visible = u < 1.6; if (f.visible) { f.position.set(b.p.x + 1.2 * u, b.p.y + .15 * Math.sin(u * 12), .3); f.material.opacity = 1; f.scale.setScalar(1); } }
    lToy.visible = lAtom.visible = !nm() && t > 2.4 && t < 5;
    lSame.visible = !nm() && t >= 5;
  };

  // ── 장면 5: 원자 속 계단과 전자 ──
  const BC = V(0, 1.05, 0), bubble5 = mesh(new THREE.SphereGeometry(2.05, 40, 28), tmat('#a5b4fc', .3)); bubble5.position.copy(BC); SA.add(bubble5);
  const nuc5 = critter(.3, RED, { squash: 1 }); nuc5.position.set(0, BC.y - 1.45, .3); SA.add(nuc5);
  const A5 = makeStairs(SA, .8, 0, BC.y - .95);
  const el5 = critter(.16, BALL, { squash: 1 }); SA.add(el5);
  const inL = ball(.12, emat('#fde68a', 1)); SA.add(inL);
  const trail = c => Array.from({ length: 4 }, (_, j) => { const b = ball(.13 - j * .02, emat(c, 1)); b.material.transparent = true; SA.add(b); return b; });
  const tR = trail(RED), tG = trail(GREEN);
  const l5a = label('한 칸 → 빨간 빛 뿅!', .4, RED), l5b = label('두 칸 → 초록 빛 뿅!', .4, GREEN), l5e = label('● 파란 전자', .36, BALL);
  l5a.position.set(.2, 3.45, .3); l5b.position.set(.2, 3.45, .3); SA.add(l5a, l5b, l5e);
  const EV5 = [[1.5, 2, .8, .35], [5.2, 3, .8, .35], [7.4, 1, 1, .8]];
  const atomScene = t => {
    wobble(nuc5, t, .3);
    const { p, landed } = path(t, A5, .16, EV5);
    el5.position.copy(p).add(V(0, 0, .2)); wobble(el5, t, 1);
    glow(A5, landed, t);
    // 빛을 먹으면 다시 위 칸으로 (노란 빛이 날아와요)
    inL.visible = t > 4.2 && t < 5.2; if (inL.visible) inL.position.copy(V(-3.4, 2.2, .3).lerp(A5.pos(2, .16), ease((t - 4.2) / 1)));
    [tR, tG].forEach(tr => tr.forEach(b => b.visible = false));
    if (landed) {
      const tr = landed.n === 1 ? tR : tG, u = t - landed.at;
      tr.forEach((b, j) => { const v = u - j * .08; b.visible = v > 0 && v < 1.8; if (b.visible) { b.position.set(p.x + 2 * v, p.y + .18 * Math.sin(v * 12), .4); b.material.opacity = 1 - v / 1.8; } });
    }
    l5e.position.copy(p).add(V(-.9, .45, .4)); l5e.visible = !nm() && t < 1.4;
    l5a.visible = !nm() && t > 2.3 && t < 4.8; l5b.visible = !nm() && t > 8.4 && t < 11.5;
  };

  const only = (...on) => [SS, SB, SA].forEach(x => x.visible = on.includes(x));
  const draw = (t, ph) => {
    if (ph === 1) { ctx.bg(BOOK.sceneBg); only(SS); climb(t); return; }
    if (ph === 2) { ctx.bg(BOOK.sceneBg); only(SS); lampScene(t, false); return; }
    if (ph === 3) { ctx.bg(BOOK.sceneBg); only(SS); lampScene(t, true); return; }
    if (ph === 5) { ctx.bg('#ede9fe'); only(SA); atomScene(t); return; }
    // 장면 4와 요약(문제·이름표 화면): 장난감 계단과 원자 속 계단이 똑같이 콩
    ctx.bg('#ede9fe'); only(SB); bridge(t);
  };
  draw.cam = { 2: [[1.6, 0], [5.6, -1]], 3: [[1.6, 0], [6, -1]], 4: [[3.0, 0], [5.9, -1]], 5: [[1.2, 0], [4.6, -1], [7, 0], [10.6, -1]], 0: [[3.0, 0], [5.9, -1]] };
  const atomSpot = ['🔍 원자 속 계단', [1.45, 1.2, 0], 3.7, '장난감 계단과 원자 속 계단이 똑같이 콩! 같은 색 불이 켜져요', null, { loop: [3.2, 5.6], slow: .5 }];
  draw.spots = {
    1: [['🔍 허공', [-2.3, 1.1, .2], 2.6, '계단 칸이 아닌 허공에는 설 수 없어요', null, { loop: [4.8, 8.6], slow: .5 }], ['🔍 콩콩 계단', bori, 2.8, '보리는 계단 칸에만 서요', [.6, 1.3], { loop: [.5, 3.6], slow: .5 }]],
    2: [['🔍 한 칸 콩', () => g.localToWorld(T1.pos(2).add(V(.2, .5, .3))), 3.5, '파란 공이 한 칸 내려오면 빨간 불!', null, { loop: [1.6, 4.4], slow: .5 }]],
    3: [['🔍 두 칸 콩', () => g.localToWorld(T1.pos(1).add(V(.5, .6, .3))), 3.8, '두 칸을 한 번에 내려오면 초록 불!', null, { loop: [1.6, 4.8], slow: .5 }]],
    4: [atomSpot, ['🔍 두 칸 함께', [0, 1.1, 0], 6.2, '두 칸 내려오면 둘 다 초록!', null, { loop: [8, 10.6], slow: .5 }]],
    5: [['🔍 전자', el5, 3.6, '한 칸 콩 내려오면 빨간 빛이 뿅!', null, { loop: [1.2, 3.6], slow: .5 }], ['🔍 초록 빛', el5, 3.8, '두 칸 내려오면 초록 빛이 뿅!', null, { loop: [7.2, 9.8], slow: .5 }]],
    0: [atomSpot],
  };
  return draw;
};
