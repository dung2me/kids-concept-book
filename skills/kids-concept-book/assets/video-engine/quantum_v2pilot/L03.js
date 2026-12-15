// 양자물리 4권 3. 중첩 (BRIEF11 v2, "퐁! 물결 하나" 비유, 2026-11-13 사용자 선택) — 4-2와 같은 물놀이 통·두 틈. 동전·구슬은 쓰지 않음.
//  ① 돌멩이 하나 퐁! 파란 물결 하나가 퍼져 두 틈을 다 지나요
//  ② 두 틈을 지난 물결이 다시 만나요: 만나면 출렁(노란 공 크게 흔들), 엇갈리면 잔잔 → 끝 벽에 노란 출렁 자리 표시
//  ③ 이번엔 하늘색 전자 하나를 쏴요 → (예측 멈춤) → 예전 4-3 애니메이션: 전자가 물결처럼 두 갈래로 두 틈을 다 지나고 다시 만나요
//  ④ 벽에 닿으면 쫙 퍼지지 않고 콕 하나! 하나씩 더 쏘면 콕이 노란 출렁 자리에 모여요
//  색 짝: 파란 물결 #60a5fa = 물 물결 / 하늘색 #38bdf8 = 전자와 전자의 물결 / 노란 #fde047 = 출렁 큰 곳·콕 반짝
LESSONS[2] = {
  scene: 'q4_sup3', law: '날아갈 땐 물결처럼', title: '퐁! 물결과 전자 하나',
  cam: [-1.0, 6.6, 4.6], tgt: [.3, 0, .3], fit: 1.25, T: 12,
  story: '전자도 모이면 줄무늬였지요? 오늘은 전자 하나를 따라가 봐요.',
  ask: '전자 하나는 어느 틈으로 지나갈까?',
  watch: [
    ['보리가 물놀이 통에 돌멩이 하나를 퐁!', 10, '🔍 「두 틈 다」를 누르면 물결 하나가 두 틈을 지나는 순간이 천천히 되풀이돼요'],
    ['두 틈을 지난 물결이 다시 만나요. 만나면 출렁, 엇갈리면 잔잔.', 10, '🔍 「출렁 큰 곳」을 누르면 노란 공이 크게 흔들리는 곳을 가까이 봐요'],
    ['이번엔 퐁 대신 하늘색 전자 하나를 쏴요.', 10, '🔍 「두 틈 다」를 누르면 전자가 두 틈을 지나는 순간이 천천히 되풀이돼요'],
    ['벽에 닿으면 물결처럼 쫙 퍼지지 않고, 콕 하나!', 14, '🔍 「콕 하나」를 누르면 전자가 벽에 닿는 순간이 천천히 되풀이돼요'],
  ],
  predict: {
    scene: 2, at: 2.2, answer: -1,
    q: '전자 하나는 어느 틈으로 갈까?',
    choices: [['⬅️', '한쪽 틈으로만!'], ['↔️', '두 틈 다 지나요!'], ['🧱', '벽에 막혀요!']],
    after: '퐁 물결처럼 두 틈을 다 지났어요!', afterAt: 4.4,
  },
  q: '전자 하나가 두 틈을 다 지난 걸 어떻게 알까?',
  choices: [['🌊', '물결처럼 다시 만나서!'], ['✂️', '전자가 둘로 쪼개져서!'], ['📏', '틈이 아주 넓어서!']], answer: 0, back: 3,
  hint: '3번 장면을 다시 봐요. 두 틈을 지난 물결이 다시 만났지요? 한 틈으로만 갔다면 만날 짝이 없어요.',
  q2: '출렁 큰 곳과 잔잔한 곳, 콕이 자주 찍히는 곳은?',
  choices2: [['🌊', '출렁 큰 곳!'], ['💧', '잔잔한 곳!'], ['⚖️', '둘이 똑같이!']], answer2: 0,
  hint2: '2번 장면에서 노란 공이 크게 출렁인 자리를 떠올려 봐요. 4번 장면에서 콕도 그 노란 자리에 모였어요.',
  kid: '날아갈 땐 퐁 물결처럼 두 틈 다, 도착할 땐 콕 하나!',
  name: { term: '중첩', kid: '여러 길이 겹친 모습', what: '전자 하나가 날아가는 동안은 퐁 물결처럼 여러 길에 겹쳐 퍼져 있어요. 벽에 닿으면 한 곳에 콕!' },
  habit: '방문 두 개를 열고 "야호!" 해 봐요. 소리 하나가 두 문으로 다 들어가요.',
  adult: {
    core: '중첩: 전자 하나의 상태는 여러 가능한 상태(왼쪽 틈 경로와 오른쪽 틈 경로)가 더해진 하나의 상태일 수 있고, 두 경로의 확률 진폭이 물결처럼 겹쳐(간섭) 도착 확률을 정한다.',
    cond: [
      '전자가 반으로 쪼개져 두 틈을 지나는 것이 아니다. 전자 하나의 확률 진폭(물결)이 두 경로에 함께 걸쳐 있다. 영상의 흐린 두 친구는 "두 길에 걸친 물결"을 그린 것이다.',
      '검출(벽에 닿음)은 언제나 한 점, 전자 하나 전체로 나타난다. 어디에 나타날지는 물결이 크게 출렁이는 곳(진폭 제곱)이 더 잘 된다.',
      '물결 비유의 한계: 물 물결은 벽에 닿을 때도 넓게 퍼져 있지만, 전자는 도착하는 순간 한 점에만 나타난다(장면 4가 이 차이를 보여 줌).',
      '빙글 동전 비유는 이 편에서 쓰지 않는다(매 순간 한쪽 면이라 "몰라서 섞여 보인다"는 오개념). 동전은 4권 양자 컴퓨터(큐비트) 편에서만 쓴다.',
      '어느 틈으로 갔는지 확인하거나 틈 하나를 막으면 겹침이 깨져 출렁 무늬가 사라진다 → 다음 편(측정)에서 다룬다.',
    ],
    life: '집에서: 방문 두 개를 열고 소리를 내면 소리 물결 하나가 두 문을 다 지나 들린다(소리도 물결). 기술: 양자 컴퓨터의 큐비트, 원자시계, MRI가 다루는 핵 스핀 상태가 모두 중첩을 쓴다.',
    map: '파란 물결 = 물 물결, 하늘색 물결·흐린 두 친구 = 전자의 확률 물결(파동함수), 노란 출렁 자리 = 보강 간섭, 잔잔한 자리 = 상쇄 간섭, 노란 반짝 + 하늘색 점 = 전자가 검출된 한 자리',
    more: '상태 |ψ⟩ = (|왼쪽⟩ + |오른쪽⟩)/√2, 화면 위 확률 ∝ |ψ왼 + ψ오|². 디랙: "각 입자는 자기 자신과만 간섭한다." 1989년 도노무라 아키라 팀이 전자를 한 번에 하나씩 보내 점이 쌓여 무늬가 되는 것을 보였다. 연못·기타 화음처럼 물결이 더해지는 것을 고전적 중첩이라 하고, 양자 중첩은 그 물결이 "확률의 물결"이라는 점이 다르다.',
  },
};

SCENES.q4_sup3 = (g, ctx) => {
  const SKY = '#38bdf8', YEL = '#fde047', WAVE = '#60a5fa';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  let sd = 20261113; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const lab = (txt, sz, col, x, y, z) => { const l = label(txt, sz, col); l.position.set(x, y, z); g.add(l); l.visible = false; return l; };
  const SRC = V(-2.7, .08, 0), SLIT = [-.5, .5], ZW = 1.9;
  const I = z => Math.cos(Math.PI * z / .55) ** 2 * Math.exp(-((z / 1.7) ** 2));   // 출렁 세기 (4-2 줄무늬와 같음)
  const PEAKS = [0, -.55, .55, -1.1, 1.1, -1.65, 1.65];

  // 물놀이 통 + 두 틈 칸막이 (4-2와 같은 그림)
  g.add(box(6.6, .06, 4.2, '#bfdbfe', .2, 0, 0));
  for (const [w, d, x, z] of [[6.8, .12, .2, 2.15], [6.8, .12, .2, -2.15], [.12, 4.4, -3.15, 0]]) g.add(box(w, .3, d, '#f8fafc', x, .12, z));
  for (const [z0, z1] of [[-2.1, -.66], [-.34, .34], [.66, 2.1]]) g.add(box(.14, .38, z1 - z0, '#64748b', 0, .19, (z0 + z1) / 2));
  const scr = new THREE.Group(); scr.position.set(3.3, .03, 0); scr.rotation.z = -.95; g.add(scr);
  scr.add(box(.06, 1.2, 4.2, '#f8fafc', 0, .6, 0));
  const onScr = (v, z, d = 0) => V(-.045 - d, .12 + v * .96, z);
  scr.updateMatrixWorld(true);
  const scrW = (v, z, d = 0) => scr.localToWorld(onScr(v, z, d));
  // 끝 벽의 노란 출렁 자리 (장면 2와 4가 같은 표시)
  const marks = PEAKS.map(z => { const b = box(.012, 1.0, .16, new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: 0, depthWrite: false })); b.position.copy(onScr(.5, z)).add(V(-.012, 0, 0)); scr.add(b); return b; });
  const setMarks = k => marks.forEach((b, i) => { b.visible = k > .02; b.material.opacity = k * (.35 + .5 * I(PEAKS[i])); });

  // 틈 반짝
  const glowG = new THREE.CircleGeometry(.3, 28);
  const glow = SLIT.map(z => { const m = new THREE.Mesh(glowG, new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(0, .4, z); g.add(m); return m; });
  const setGlow = (s, k) => { glow[s].visible = k > .02; glow[s].material.opacity = .85 * k; glow[s].scale.setScalar(.8 + .4 * k); };

  // 물결 (통 안에서만 보이게 잘라요)
  ctx.renderer.localClippingEnabled = true;
  const PZ = [new THREE.Plane(V(0, 0, -1), 2.08), new THREE.Plane(V(0, 0, 1), 2.08)];
  const CLIP_IN = [...PZ, new THREE.Plane(V(-1, 0, 0), 0), new THREE.Plane(V(1, 0, 0), 3.08)], CLIP_OUT = [...PZ, new THREE.Plane(V(-1, 0, 0), 3.2)];
  const arcG = new THREE.RingGeometry(.95, 1, 64, 1, -Math.PI / 2, Math.PI), fullG = new THREE.RingGeometry(.94, 1, 72);
  const mkArc = (clip, col, geo = arcG) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, side: THREE.DoubleSide, depthWrite: false, clippingPlanes: clip })); m.rotation.x = -Math.PI / 2; m.visible = false; g.add(m); return m; };
  const wSrc = [0, 1, 2].map(() => mkArc(CLIP_IN, WAVE, fullG)), wSl = [0, 1].map(() => [0, 1, 2, 3].map(() => mkArc(CLIP_OUT, WAVE)));
  const srcA = [0, 1, 2].map(() => mkArc(CLIP_IN, SKY)), slA = [0, 1].map(() => [0, 1, 2].map(() => mkArc(CLIP_OUT, SKY)));

  // 보리 + 돌멩이 + 쏘개 + 전자
  const bori = animal('bear', '#c68642', .9); bori.position.set(-2.95, 0, 1.75); bori.rotation.y = .9; g.add(bori);
  const D = V(-2.1, .08, 0);
  const stone = ball(.14, '#94a3b8'); stone.visible = false; g.add(stone);
  const splash = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false })); splash.visible = false; g.add(splash);
  const gun = new THREE.Group(); gun.position.set(-3.0, .32, 0); g.add(gun);
  const gb = cyl(.22, .28, .7, '#475569'); gb.rotation.z = -Math.PI / 2; gun.add(gb, cyl(.05, .05, .3, '#475569', 0, -.2, 0));
  const fadeObj = (o, k) => { o.visible = k > .02; if (o.visible) setOpacity(o, k); };
  const elec = critter(.16, SKY); elec.visible = false; g.add(elec);
  const ghosts = SLIT.map(() => { const c = critter(.17, SKY); c.visible = false; g.add(c); return c; });
  const meet = ball(.22, emat(YEL, 1)); meet.material.transparent = true; meet.visible = false; g.add(meet);
  const haze = mesh(new THREE.CircleGeometry(.5, 32), new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0, depthWrite: false })); haze.rotation.x = -Math.PI / 2; g.add(haze);
  const flC = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, depthWrite: false })); flC.visible = false; scr.add(flC);
  // 물 위 공(부표) 줄: 출렁 큰 곳은 노랑, 잔잔한 곳은 흰색
  const FZ = Array.from({ length: 13 }, (_, i) => -1.65 + i * .275);
  const floats = FZ.map(z => { const b = ball(.085, I(z) > .5 ? YEL : '#ffffff'); b.position.set(2.75, .12, z); b.visible = false; g.add(b); return b; });

  // ── 물 물결 ──
  const SPW = .95, TS = 1.25, RSW = Math.hypot(D.x, .5), ASW = TS + RSW / SPW;
  const pongAt = t => {
    const fall = seg(t, .6, TS);
    stone.visible = t > .45 && t < TS + .05; stone.position.set(D.x, .08 + 1.5 * (1 - fall * fall), D.z);
    const sa = t - TS; splash.visible = sa >= 0 && sa < .5; if (splash.visible) { splash.position.copy(D); splash.scale.setScalar(1 + 3 * sa); splash.material.opacity = .9 * (1 - sa / .5); }
    bori.userData.armR.rotation.z = t > .2 && t < .9 ? -2.0 : -.3;
    wSrc.forEach((a, j) => { const r = SPW * (t - TS) - .3 * j; a.visible = r > .08 && r < 3.4; if (a.visible) { a.position.copy(D).setY(.08); a.scale.set(r, r, 1); a.material.opacity = .85 * (1 - .22 * j) * clamp((3.4 - r) / .5, 0, 1); } });
    const gk = clamp(1 - Math.abs(t - ASW - .3) / .7, 0, 1); setGlow(0, gk); setGlow(1, gk);
    wSl.forEach((arr, s) => arr.forEach((a, j) => { const r = SPW * (t - ASW) - .3 * j; a.visible = r > .05 && j < 3; if (a.visible) { a.position.set(0, .09, SLIT[s]); a.scale.set(r, r, 1); a.material.opacity = .85 * (1 - .22 * j) * clamp((4.2 - r) / .6, 0, 1); } }));
  };
  // 계속 오는 물결: 두 틈에서 나온 물결이 겹쳐 출렁/잔잔
  const meetAt = t => {
    wSl.forEach((arr, s) => arr.forEach((a, j) => { const r = ((t * SPW + j * 1.05) % 4.2); a.visible = r > .05; if (a.visible) { a.position.set(0, .09, SLIT[s]); a.scale.set(r, r, 1); a.material.opacity = .8 * clamp(r / .4, 0, 1) * clamp((4.2 - r) / .6, 0, 1); } }));
    const k = seg(t, .3, 1.8);
    floats.forEach((b, i) => { b.visible = true; b.position.y = .12 + .2 * k * I(FZ[i]) * Math.sin(6 * t); });
    setMarks(seg(t, 2.5, 4));
  };

  // ── 전자 하나 (예전 4-3 애니메이션): 날아가기 → 두 갈래 물결로 두 틈 다 → 다시 만나요 ──
  const G0 = V(-2.55, .36, 0), WALLP = V(-.45, .3, 0), MEET = V(2.0, .3, 0);
  const ghostTrip = t => {
    const u = seg(t, .6, 2.9);
    const ef = t < 2.9 ? 1 : 1 - seg(t, 2.9, 3.2);
    if (t >= .6 && ef > .02 && t < 3.2) { elec.visible = true; elec.scale.setScalar(1); elec.position.copy(G0).lerp(WALLP, u); elec.position.y += .04 * Math.sin(t * 9); setOpacity(elec, ef); wobble(elec, t, .7); }
    const s = seg(t, 2.9, 7.3), go = .75 * seg(t, 2.9, 3.2) * (1 - seg(t, 7.3, 7.8));
    if (t >= 2.9 && t < 7.8) ghosts.forEach((c, i) => {
      const sz = SLIT[i], slit = V(0, .3, sz);
      const p = s < .2 ? WALLP.clone().lerp(slit, s / .2) : slit.clone().lerp(MEET, (s - .2) / .8);
      if (s > .2) p.z += Math.sin(Math.PI * (s - .2) / .8) * sz * .9;
      c.visible = true; c.position.copy(p); setOpacity(c, go); wobble(c, t + i, .5);
    });
    const gk = clamp(1 - Math.abs(t - 3.5) / .6, 0, 1); setGlow(0, gk); setGlow(1, gk);
    slA.forEach((arr, si) => arr.forEach((r, k) => { const a = t - 3.3 - .8 * k, life = 2.8; r.visible = a >= 0 && a <= life && t < 8; if (r.visible) { const rad = .15 + 1.15 * a; r.position.set(0, .09, SLIT[si]); r.scale.set(rad, rad, 1); r.material.opacity = .8 * (1 - a / life); } }));
    if (t >= 7.3) {
      elec.visible = true; elec.scale.setScalar(1); elec.position.copy(MEET); elec.position.y += .04 * Math.sin(t * 3); setOpacity(elec, seg(t, 7.3, 7.7)); wobble(elec, t, .4);
      const f = (t - 7.3) / .6; meet.visible = f >= 0 && f < 1; if (meet.visible) { meet.position.copy(MEET); meet.scale.setScalar(.6 + 2 * f); meet.material.opacity = 1 - f; }
    }
  };

  // ── 벽까지 가는 전자 (장면 4): 물결로 두 틈 다 → 벽에서 콕 하나 ──
  const G1 = V(-1.55, .3, 0), F1 = 1.6, SP = 1.1;
  const R0 = Math.hypot(G1.x - SRC.x, G1.z - SRC.z), RS = Math.hypot(SRC.x, .5);
  const AS = F1 + (RS - R0) / SP, AH = AS + 3.15 / SP;
  const hideAll = () => {
    elec.visible = false; haze.material.opacity = 0; meet.visible = false; flC.visible = false; stone.visible = false; splash.visible = false;
    [...srcA, ...slA.flat(), ...wSrc, ...wSl.flat(), ...ghosts, ...floats].forEach(a => a.visible = false);
    setGlow(0, 0); setGlow(1, 0); setMarks(0);
  };
  const trip = (t, t0, k = 1) => {
    const a = (t - t0) * k;
    if (a < 0) return a;
    const ef = 1 - seg(a, F1, F1 + .45);
    if (ef > .02) { elec.visible = true; elec.position.copy(G0.clone().lerp(G1, clamp(a / F1, 0, 1))); elec.position.y += .04 * Math.sin(a * 9); setOpacity(elec, ef); wobble(elec, a, .8); elec.scale.setScalar(1); }
    const hz = clamp(1 - Math.abs(a - F1 - .1) / .45, 0, 1);
    haze.material.opacity = .45 * hz; haze.position.set(G1.x, .09, 0); haze.scale.setScalar(.5 + 1.2 * clamp((a - F1 + .3) / .9, 0, 1));
    const fin = seg(a, F1, F1 + .35);
    srcA.forEach((arc, j) => { const r = R0 + SP * (a - F1) - .2 * j; arc.visible = a >= F1 && r > .1 && r < 2.7 && fin > .02; if (arc.visible) { arc.position.set(SRC.x, .08, 0); arc.scale.set(r, r, 1); arc.material.opacity = fin * .9 * (1 - .25 * j) * clamp((2.7 - r) / .3, 0, 1); } });
    const gk = clamp(1 - Math.abs(a - AS - .35) / .65, 0, 1); setGlow(0, gk); setGlow(1, gk);
    const out = a < AH ? clamp((AH - a) / .35, 0, 1) : 0;
    slA.forEach((arr, s) => arr.forEach((arc, j) => { const r = SP * (a - AS) - .2 * j; arc.visible = r > .05 && out > .02; if (arc.visible) { arc.position.set(0, .09, SLIT[s]); arc.scale.set(r, r, 1); arc.material.opacity = .85 * (1 - .25 * j) * out; } }));
    return a;
  };
  // 콕: 물결이 사라지고 한 점 (whole: 눈 달린 전자가 그 자리에 통째로 나타났다가 점이 돼요 = 쪼개지지 않아요)
  const hitAt = (fa, v, z, whole) => {
    const f = fa >= 0 && fa < .45; if (f) { flC.visible = true; flC.position.copy(onScr(v, z)); flC.scale.setScalar(1 + 2.5 * fa); flC.material.opacity = 1 - fa / .45; }
    if (whole && fa >= 0 && fa < 1.6) { const sh = 1 - seg(fa, 1.1, 1.6); elec.visible = true; setOpacity(elec, 1); elec.scale.setScalar(.35 + .65 * sh); elec.position.copy(scrW(v, z, .14 * sh)); wobble(elec, fa, .5); }
  };
  // 장면 4의 콕 점들: 첫째(천천히) + 둘(조금 빠르게) + 나머지는 노란 출렁 자리 근처에 톡톡
  const SHOTS = [{ t0: .4, k: 1, z: .55 }, { t0: 7.6, k: 3, z: 0 }, { t0: 9.7, k: 3, z: -1.1 }];
  const extra = []; while (extra.length < 9) { const z = (rnd() * 2 - 1) * ZW; if (rnd() < I(z) ** 2) extra.push({ z, v: .2 + .6 * rnd() }); }
  const dots = [...SHOTS.map(s => ({ z: s.z, v: .5 })), ...extra].map(o => { const d = ball(.06, emat(SKY, .5)); d.position.copy(onScr(o.v, o.z)); d.visible = false; scr.add(d); return { d, ...o }; });
  const dotT = i => i < SHOTS.length ? SHOTS[i].t0 + AH / SHOTS[i].k + (i === 0 ? 1.5 : .05) : 11.9 + (i - SHOTS.length) * .17;
  // 문제 화면(ph 0): 장면 3 → 만난 전자가 벽으로 가서 콕
  const ph0Dot = ball(.06, emat(SKY, .5)); ph0Dot.visible = false; scr.add(ph0Dot);
  const toWall = t => {
    const end = scrW(.5, 0, .14);
    if (t < 9.2) { elec.visible = true; setOpacity(elec, 1); elec.scale.setScalar(1); elec.position.copy(MEET).lerp(end, seg(t, 8.4, 9.2)); wobble(elec, t, .5); return; }
    hitAt(t - 9.2, .5, 0, true); ph0Dot.visible = t > 10.7; ph0Dot.position.copy(onScr(.5, 0));
  };

  const l1a = lab('퐁!', .6, YEL, -2.1, 1.0, 0), l1b = lab('● 물결 하나가 두 틈 다!', .42, '#93c5fd', 1.0, 1.5, -1.5);
  const l2a = lab('만나면 출렁!', .44, YEL, 2.2, 1.25, -.2), l2b = lab('엇갈리면 잔잔', .4, '#93c5fd', 1.3, 1.1, 1.45);
  const l3a = lab('전자 하나', .42, YEL, 0, 0, 0), l3b = lab('● 두 틈 다 지나요!', .44, '#7dd3fc', .9, 1.4, -1.6), l3c = lab('다시 만나요!', .46, YEL, 2.0, 1.1, 0);
  const l4a = lab('콕 하나!', .5, YEL, 2.4, 1.9, -1.0), l4b = lab('● 출렁 큰 곳에 콕!', .42, '#7dd3fc', 2.2, 2.1, -1.4);
  const LB = [l1a, l1b, l2a, l2b, l3a, l3b, l3c, l4a, l4b];

  const draw = (t, ph) => {
    LB.forEach(l => l.visible = false); const n = nm();
    bori.userData.armR.rotation.z = -.3; waddle(bori, t, .1);
    hideAll(); ph0Dot.visible = false; dots.forEach(o => o.d.visible = false);
    if (ph === 1) { fadeObj(gun, 0); pongAt(t); l1a.visible = !n && t > TS && t < TS + 1.4; l1b.visible = !n && t > ASW + .2; return; }
    if (ph === 2) { fadeObj(gun, 0); meetAt(t); l2a.visible = !n && t > 1.6; l2b.visible = !n && t > 3.0; return; }
    fadeObj(gun, 1);
    if (ph === 3 || ph === 0) {
      if (ph === 0 && t >= 8.4) { setMarks(.8); toWall(t); l4a.visible = !n && t > 9.2; return; }
      ghostTrip(t);
      l3a.visible = !n && t > .6 && t < 2.9; if (l3a.visible) l3a.position.copy(elec.position).add(V(0, .55, 0));
      l3b.visible = !n && t > 3.4 && t < 7.3; l3c.visible = !n && t >= 7.3;
      return;
    }
    // ph 4
    setMarks(.85);
    let act = -1; SHOTS.forEach((s, i) => { if (t >= s.t0) act = i; });
    if (act >= 0) { const S = SHOTS[act], a = trip(t, S.t0, S.k); if (a >= AH) hitAt(a - AH, .5, S.z, act === 0); }
    dots.forEach((o, i) => { o.d.visible = t >= dotT(i); });
    l4a.visible = !n && t > SHOTS[0].t0 + AH && t < 9.6; l4b.visible = !n && t > 11.6;
  };
  const sw = (v, z) => { const p = scrW(v, z); return [p.x, p.y, p.z]; };
  const s3 = [
    ['🔍 두 틈 다', [0, .3, 0], 2.8, '전자 하나가 물결처럼 두 갈래로 두 틈을 다 지나요', [0, .8], { loop: [2.7, 5.6], slow: .5 }],
    ['🔍 다시 만나는 곳', [MEET.x, MEET.y, 0], 2.4, '두 틈을 지난 물결이 다시 하나로 만나요', [0, .8], { loop: [5.6, 8.6], slow: .5 }],
  ];
  draw.spots = {
    1: [['🔍 퐁! 물결', [D.x, .1, 0], 3.0, '돌멩이 하나가 퐁! 동그란 물결이 퍼져요', [0, .8], { loop: [.5, 3.0], slow: .5 }],
        ['🔍 두 틈 다', [0, .2, 0], 3.0, '물결 하나가 두 틈을 다 지나요. 두 틈이 함께 반짝!', [0, .75], { loop: [3.4, 6.2], slow: .5 }]],
    2: [['🔍 출렁 큰 곳', [2.75, .15, 0], 2.4, '물결이 만나면 출렁! 노란 공이 크게 흔들려요', [0, .9], { loop: [2.0, 6.0], slow: .5 }],
        ['🔍 잔잔한 곳', [2.75, .15, .275], 2.0, '엇갈리면 잔잔! 흰 공은 거의 안 흔들려요', [0, .9]]],
    3: s3,
    4: [['🔍 콕 하나', sw(.5, .55), 3.0, '벽에 닿으면 쫙 퍼지지 않고 한 점에 콕!', null, { loop: [5.4, 8.2], slow: .5 }],
        ['🔍 모인 콕', sw(.5, 0), 4.3, '콕이 노란 출렁 자리에 모여요']],
    0: [...s3, ['🔍 콕 하나', sw(.5, 0), 3.0, '만난 전자가 벽에 닿으면 한 점에 콕!', null, { loop: [8.6, 11.0], slow: .5 }]],
  };
  draw.cam = {
    1: [[.5, 0], [2.6, -1], [3.6, 1], [6.6, -1]],
    2: [[2.4, 0], [6.4, -1]],
    3: [[3.0, 0], [5.8, 1], [8.8, -1]],
    4: [[5.4, 0], [8.3, -1], [12.4, 1]],
    0: [[3.0, 0], [5.8, 1], [8.6, 2], [11.4, -1]],
  };
  return draw;
};
