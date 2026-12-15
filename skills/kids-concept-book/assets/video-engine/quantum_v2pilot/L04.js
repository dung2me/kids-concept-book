// 양자물리 2권 8. 터널 효과 (BRIEF11 v2, 2026-11-13) — 초록 언덕 하나로 끝까지, 장면 4개:
//  ① 빨간 공을 살살 → 언덕 오르다 데굴 (오르는 중 예측 멈춤) → ② 그 자리에서 빨간 공이 아주 작은 빨간 알갱이로(대응 1개)
//  → ③ 작은 알갱이를 다섯 번: 네 번은 돌아오고 한 번만 언덕 속을 쏙 (점수판 점 5개) → ④ 해 속: 빨간 알갱이 = 수소 알갱이, 같은 초록 언덕, 가끔 쏙 → 합쳐져 반짝
//  자석 밀어내기 장면은 뺐어요(새 생각). 초록 언덕 = 밀어내는 벽(쿨롱 장벽)은 adult.cond / map 에.
//  색 짝: 빨간 공 = 작은 빨간 알갱이 = 빨간 수소 알갱이, 초록 언덕은 모든 장면에서 같은 초록
//  (다른 파일의 도우미를 쓰지 않아요: 혼자서 동작)
LESSONS[7] = {
  scene: 'q2_tunnel', law: '벽을 쏙 지나가요', title: '초록 언덕을 쏙 지나는 알갱이',
  cam: [0, 1.6, 6.9], tgt: [0, .9, 0], fit: 1.25, T: 16,
  story: '해가 왜 빛나는지 비밀 하나를 알아봐요.',
  ask: '힘이 모자란 공이 언덕을 넘을 수 있을까?',
  watch: [
    ['보리가 빨간 공을 살살 굴려요.', 12, '🔍 「공이 멈추는 곳」을 누르면 그 순간이 천천히 되풀이돼요'],
    ['빨간 공이 아주 작은 빨간 알갱이로 바뀌어요.', 8, '🔍 「공이 알갱이로」를 누르면 바뀌는 순간이 천천히 되풀이돼요'],
    ['여러 번 굴려요. 거의 돌아오는데, 아주 가끔 쏙!', 16, '🔍 「쏙 지나가는 곳」을 누르면 언덕 속을 지나는 순간이 천천히 되풀이돼요'],
    ['해 속 수소 알갱이도 가끔 쏙! 합쳐져서 해가 빛나요.', 16, '🔍 「쏙 합쳐지는 곳」을 누르면 합쳐지는 순간이 천천히 되풀이돼요'],
  ],
  predict: {
    scene: 0, at: 2.2, q: '힘이 모자란 공은 어떻게 될까?',
    choices: [['↩️', '데굴 다시 내려와요!'], ['🦘', '훌쩍 넘어가 버려요!'], ['🛑', '꼭대기에 딱 멈춰요!']], answer: 0,
    after: '데굴데굴, 다시 내려왔어요.',
  },
  q: '작은 알갱이가 언덕 너머로 간 건 어떻게?',
  choices: [['💫', '언덕 속을 쏙 지나서!'], ['🦘', '언덕 위로 훌쩍 뛰어서!'], ['🕳️', '언덕에 구멍을 내서!']], answer: 0, back: 3,
  hint: '3번 장면을 다시 봐요. 알갱이가 언덕 위로 갔나요, 언덕 안으로 갔나요? 언덕은 그대로였어요.',
  q2: '작은 알갱이를 아주 많이 굴리면?',
  choices2: [['🔴', '몇 개만 쏙 지나가요!'], ['🚫', '하나도 못 지나가요!'], ['🌊', '모두 다 쏙 넘어가요!']], answer2: 0,
  hint2: '많이 굴려도 거의 다 돌아와요. 그래도 아주 가끔, 몇 개는 쏙!',
  kid: '작은 알갱이는 아주 가끔 언덕을 쏙 지나가요!',
  name: { term: '터널 효과', kid: '벽 쏙 지나가기', what: '아주 작은 알갱이는 힘이 모자라도 아주 가끔 언덕(벽)을 쏙 지나가요. 해가 빛나는 비밀 가운데 하나예요!' },
  habit: '공놀이는 넓고 차가 다니지 않는 곳에서 해요!',
  adult: {
    core: '터널 효과: 아주 작은 입자는 넘을 에너지가 모자라도 일정 확률로 에너지 장벽을 통과한다.',
    cond: [
      '입자가 작을수록(가벼울수록), 장벽이 얇고 낮을수록 통과 확률이 커진다. 공처럼 큰 물체는 사실상 0이다.',
      '한 번 굴린 알갱이가 통과할지는 미리 알 수 없다. 많이 시도하면 통과하는 비율만 정해진다(도전 문제의 답).',
      '해 속 초록 언덕은 같은 (+)전하를 띤 수소 원자핵(양성자)끼리 밀어내는 벽(쿨롱 장벽)이다. 같은 극 자석이 밀어내는 것과 비슷하다. 영상에서는 새 생각을 줄이려고 이 부분을 뺐다.',
      '알갱이가 언덕 속을 지나가는 모습은 그림 표현이다. 실제로는 입자의 파동이 장벽 너머까지 조금 퍼져 있어, 거기서 발견될 수 있다는 뜻이다. 언덕에 구멍이 나지 않는다.',
    ],
    life: '해의 빛 말고도, USB·SSD 같은 플래시 메모리에 전자를 넣고 빼는 일과 원자 하나하나를 보는 주사 터널링 현미경(STM)이 터널 효과를 쓴다. 지하철 "터널"과는 이름만 같다.',
    map: '빨간 공 = 큰 물체(고전 입자), 눈 달린 작은 빨간 알갱이 = 양자 입자, 초록 언덕 = 에너지 장벽(쿨롱 장벽), 해 속 빨간 알갱이 = 양성자(수소 원자핵), 반짝 = 핵융합 에너지, 점수판 점 = 시도 횟수와 통과 비율',
    more: '태양 중심(약 1500만 K)의 양성자는 대부분 쿨롱 장벽을 넘을 에너지가 부족하지만 터널링 덕분에 융합해 p-p 연쇄 반응이 일어난다(가모프, 1928). 양성자 하나가 융합하기까지 평균 수십억 년이 걸릴 만큼 드물지만, 양성자 수가 엄청나게 많아 해는 날마다 꾸준히 빛난다. 영상 속 "다섯 번에 한 번"은 보여 주기 위한 비율이고 실제 비율은 훨씬 작다.',
  },
};

SCENES.q2_tunnel = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const flash = (c, r) => { const f = ball(r, emat(c, 1)); f.material.transparent = true; f.visible = false; return f; };
  const pop = (f, t, t0, pos, dur = .5, grow = 3) => { const a = t - t0; f.visible = a >= 0 && a < dur; if (f.visible) { f.position.copy(pos); f.scale.setScalar(1 + grow * a / dur); f.material.opacity = 1 - a / dur; } };
  const C_RED = '#ef4444', C_HILL = '#86efac';
  const BG_DAY = new THREE.Color(BOOK.sceneBg), BG_Q = new THREE.Color('#ede9fe'), BG_SUN = new THREE.Color('#1c0f2e'), BG_TMP = new THREE.Color();
  const tag = (txt, sz, col) => { const gg = new THREE.Group(), l = label(txt, sz, col), r = l.userData.base[1] * .3, d = ball(r, emat(col, .5)); d.position.x = -l.userData.base[0] / 2 - r * .6; gg.add(l, d); return gg; };

  // ── 모든 장면에 같은 초록 언덕 ──
  const hillMat = new THREE.MeshStandardMaterial({ color: C_HILL, roughness: .55, transparent: true, opacity: 1 });
  const hill = mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), hillMat); hill.scale.set(1.5, 1.15, 1.1); g.add(hill);
  const setHill = op => { hillMat.opacity = op; hillMat.depthWrite = op > .95; };
  const hy = x => 1.15 * Math.sqrt(Math.max(0, 1 - (x / 1.5) ** 2));
  const surf = x => (Math.abs(x) < 1.5 ? hy(x) : 0);
  const X0 = -2.75, XM = -1.0;              // 보통 공: 꼭대기 조금 전(XM)까지 올라갔다가 내려와요
  const XQ = -1.25, XS = -1.3;              // 작은 알갱이·수소 알갱이: 낮은 곳에서 멈추고, 가끔 그 높이 그대로 언덕 속을 지나가요
  const tryRoll = (u, xm = XM) => X0 + (xm - X0) * Math.sin(Math.PI * clamp(u, 0, 1));

  // 바닥 · 보리
  const ground = floor(8.8, 3.4, '#fde7c4'); g.add(ground);
  const bori = animal('bear', '#c68642', .85); bori.position.set(-3.3, 0, 0); bori.rotation.y = Math.PI / 2; g.add(bori);
  const R = .22, QR = .15;
  const pball = ball(R, C_RED); const stripe = ball(R * 1.01, '#ffffff'); stripe.scale.set(1, .25, 1); pball.add(stripe); g.add(pball);
  const qball = critter(QR, C_RED, { squash: 1 }); g.add(qball);
  const qY = surf(XQ) + QR;
  const ghostQ = line([[XQ, qY, 0], [-XQ, qY, 0]], '#7c3aed', true); g.add(ghostQ);
  const spark = flash('#c4b5fd', .18); g.add(spark);

  // ③ 점수판: 굴릴 때마다 점 하나 (돌아옴 = 회색, 쏙 = 보라)
  const TRY = 2.4, NT = 5;
  const tally = Array.from({ length: NT }, (_, i) => { const d = ball(.11, emat(i === NT - 1 ? '#a78bfa' : '#94a3b8', .5)); d.position.set(-1 + i * .5, 2.55, 0); g.add(d); return d; });

  // 해 속 (④)
  const stars = starField(260, 24); stars.material.transparent = true; g.add(stars);
  const glowM = new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: .45, depthWrite: false });
  const glow = mesh(new THREE.SphereGeometry(4.2, 40, 24), glowM, 0, .8, -4.5); g.add(glow);
  const base = box(8.8, .04, .5, emat('#fdba74', .6), 0, -.02, 0); g.add(base);
  const FIXX = 1.95, HR = .24, hL = critter(HR, C_RED, { squash: 1 }), hR = critter(HR, C_RED, { squash: 1 }); g.add(hL, hR);
  const hY = surf(XS) + HR;
  const ghostS = line([[XS, hY, 0], [-XS, hY, 0]], '#7c3aed', true); g.add(ghostS);
  const fused = critter(.36, '#f59e0b', { squash: 1 }); g.add(fused);
  const boom = flash('#fde047', .3); g.add(boom);
  const rays = Array.from({ length: 8 }, (_, i) => { const r = rod(.035, '#fde047'); r.material = emat('#fde047', 1); g.add(r); return { r, a: i * Math.PI / 4 }; });

  // 라벨 (한 화면 2개까지)
  const lWeak = label('힘이 모자라요', .4, '#fde047'), lBack = label('데굴 다시 내려와요', .34, '#fde047'), lPop = label('아주 가끔 쏙!', .46, '#c4b5fd');
  const lBall = tag('빨간 공', .38, C_RED), lTiny = tag('아주 작은 빨간 알갱이', .3, C_RED);
  const lH = tag('빨간 수소 알갱이', .38, C_RED), lIn = label('해 속이에요', .4, '#fde047');
  const lFuse = label('쏙! 합쳐져요', .46, '#fde047'), lShine = label('해가 빛나요!', .46, '#fde047');
  lWeak.position.set(-1.3, 2.1, 0); lPop.position.set(1.3, 1.7, .3);
  lBall.position.set(-2.2, 1.1, .3); lTiny.position.set(-1.25, 1.1, .3);
  lH.position.set(-1.7, 1.55, .3); lIn.position.set(1.2, 2.2, .3);
  lFuse.position.set(1.0, 1.95, .3); lShine.position.set(0, 2.5, .3);
  const labels = [lWeak, lBack, lPop, lBall, lTiny, lH, lIn, lFuse, lShine];
  g.add(...labels);

  const showStage = sun => { ground.visible = bori.visible = !sun; stars.visible = glow.visible = base.visible = sun; };
  const hideMovers = () => hideAll(pball, qball, ghostQ, ghostS, spark, hL, hR, fused, boom, ...tally, ...rays.map(o => o.r), ...labels);
  const resetFade = () => { setOpacity(pball, 1); setOpacity(qball, 1); qball.scale.setScalar(1); pball.scale.setScalar(1); setOpacity(ground, 1); setOpacity(bori, 1); setOpacity(hL, 1); setOpacity(hR, 1); hL.scale.setScalar(1); hR.scale.setScalar(1); stars.material.opacity = 1; glowM.opacity = .45; setOpacity(base, 1); };
  const borStill = () => { bori.userData.body.rotation.z = 0; bori.position.x = -3.3; };

  // ① 보통 공: 두 번 굴려요 (첫 번째 오르는 중 2.2초에 예측 멈춤)
  const classic = (t, lab) => {
    setHill(1); pball.visible = true;
    let u = -1;
    if (t >= .5 && t < 5.5) u = (t - .5) / 5; else if (t >= 6.5 && t < 11.5) u = (t - 6.5) / 5;
    const x = u >= 0 ? tryRoll(u) : X0;
    pball.position.set(x, surf(x) + R, 0); pball.rotation.z = -(x - X0) / R;
    const push = u >= 0 && u < .12;
    bori.userData.body.rotation.z = push ? -.15 : 0; bori.position.x = push ? -3.2 : -3.3; waddle(bori, t, .1);
    lWeak.visible = lab && u > .42 && u < .7; lBack.visible = lab && u >= .7; lBack.position.set(-1.5, 1.6, 0);
  };
  // ② 다리: 그 자리에서 빨간 공 → 아주 작은 빨간 알갱이 (같은 빨강)
  const bridgeQ = (t, lab) => {
    const k = seg(t, 1.5, 4.5);
    ctx.bg(BG_TMP.copy(BG_DAY).lerp(BG_Q, k)); setHill(lerp(1, .6, k)); borStill();
    const P = V(X0, surf(X0) + R, 0);
    pball.visible = k < .99; pball.position.copy(P); pball.scale.setScalar(lerp(1, QR / R, k)); setOpacity(pball, 1 - k); pball.rotation.z = 0;
    qball.visible = k > .01; qball.position.set(X0, surf(X0) + QR, 0); setOpacity(qball, k); qball.scale.setScalar(lerp(R / QR, 1, k)); wobble(qball, t, .6);
    lBall.visible = lab && t < 1.6; lTiny.visible = lab && t > 4.6;
  };
  // ③ 작은 알갱이 다섯 번: 네 번은 낮은 곳에서 돌아오고, 다섯 번째만 그 높이 그대로 언덕 속을 쏙
  const T5 = TRY * (NT - 1);                 // 9.6초: 다섯 번째 출발
  const tiny = (t, lab) => {
    setHill(.6); qball.visible = true; borStill();
    let x = X0, y = null, op = 1, back = false;
    if (t < T5) { const u = (t % TRY) / TRY; x = tryRoll(u, XQ); back = u > .55; }
    else if (t < T5 + 1.2) x = lerp(X0, XQ, Math.sin(Math.PI / 2 * (t - T5) / 1.2));
    else if (t < T5 + 2.0) { x = lerp(XQ, -XQ, (t - T5 - 1.2) / .8); y = qY; op = .8; }
    else x = lerp(-XQ, 2.75, Math.sin(Math.PI / 2 * clamp((t - T5 - 2.0) / 1.5, 0, 1)));
    qball.position.set(x, y ?? surf(x) + QR, 0); setOpacity(qball, op); wobble(qball, t, 1);
    ghostQ.visible = t > T5 + 1.2 && t < T5 + 3.6;
    pop(spark, t, T5 + 2.0, V(-XQ, qY, .2), .6, 3);
    tally.forEach((d, i) => { d.visible = i < NT - 1 ? t >= (i + 1) * TRY - .3 : t >= T5 + 2.0; });
    lBack.visible = lab && back && t < T5; lBack.position.set(-1.5, 1.5, 0);
    lPop.visible = lab && t > T5 + 1.9;
  };
  // ④ 해 속: 0~3.5초 다리(작은 알갱이 → 빨간 수소 알갱이, 바닥 → 해 속), 그 뒤 두 번 돌아오고 세 번째에 쏙 → 합쳐져 반짝
  const sunCore = (t, lab) => {
    setHill(.55); hL.rotation.y = .5; hR.rotation.y = -.5;
    let x = X0, y = null, op = 1, back = false;
    if (t < 3) { x = tryRoll(t / 3, XS); back = t / 3 > .55; }
    else if (t < 6) { x = tryRoll((t - 3) / 3, XS); back = (t - 3) / 3 > .55; }
    else if (t < 7.5) x = lerp(X0, XS, Math.sin(Math.PI / 2 * (t - 6) / 1.5));
    else if (t < 8.3) { x = lerp(XS, -XS, (t - 7.5) / .8); y = hY; op = .8; }
    else x = lerp(-XS, FIXX - 2 * HR, ease((t - 8.3) / .9));
    const RPOS = V(FIXX, HR, 0), merged = t >= 9.2;
    hL.visible = hR.visible = !merged; fused.visible = merged;
    hL.position.set(x, y ?? surf(x) + HR, 0); setOpacity(hL, op); hR.position.copy(RPOS); setOpacity(hR, 1);
    wobble(hL, t, 1); wobble(hR, t + 1, .6); wobble(fused, t, .6);
    ghostS.visible = t > 7.5 && t < 9.4;
    pop(spark, t, 8.3, V(-XS, hY, .2), .6, 3);
    const FP = V(FIXX - HR, .45, 0); fused.position.copy(FP);
    pop(boom, t, 9.2, V(FP.x, FP.y, .2), .7, 4);
    const k = ease((t - 9.2) / 1.4);
    rays.forEach(o => { o.r.visible = merged; if (merged) { const L = (.62 + 1.0 * k) * (1 + .08 * Math.sin(t * 6 + o.a)); stick(o.r, V(FP.x + .5 * Math.cos(o.a), FP.y + .5 * Math.sin(o.a), 0), V(FP.x + L * Math.cos(o.a), FP.y + L * Math.sin(o.a), 0)); } });
    glowM.opacity = merged ? .45 + .25 * k : .45;
    lBack.visible = lab && back && t < 6; lBack.position.set(-1.5, 1.6, .3);
    lFuse.visible = lab && t > 9.3 && t < 11.6; lShine.visible = lab && t > 11.6;
  };
  const SB = 3.5;
  const sunScene = (t, lab) => {
    if (t >= SB) { ctx.bg(BG_SUN); showStage(true); sunCore(t - SB, lab); return; }
    const k = seg(t, .4, 3);
    setHill(lerp(.6, .55, k)); borStill();
    ctx.bg(BG_TMP.copy(BG_Q).lerp(BG_SUN, k));
    ground.visible = bori.visible = k < .99; stars.visible = glow.visible = base.visible = k > .01;
    setOpacity(ground, 1 - k); setOpacity(bori, 1 - k); stars.material.opacity = k; glowM.opacity = .45 * k; setOpacity(base, k);
    // 같은 자리에서 작은 알갱이가 수소 알갱이로 (같은 빨강), 오른쪽에도 수소 알갱이가 나타나요
    qball.visible = k < .99; qball.position.set(X0, surf(X0) + QR, 0); setOpacity(qball, 1 - k); wobble(qball, t, .6);
    hL.visible = hR.visible = k > .01; hL.scale.setScalar(lerp(QR / HR, 1, k)); hR.scale.setScalar(Math.max(.01, k));
    hL.position.set(X0, surf(X0) + HR, 0); hR.position.set(FIXX, HR, 0); setOpacity(hL, k); setOpacity(hR, k);
    hL.rotation.y = .5; hR.rotation.y = -.5; wobble(hL, t, .6); wobble(hR, t + 1, .6);
    lH.visible = lab && t > 1.6; lIn.visible = lab && t > 2.4;
  };

  const draw = (t, ph) => {
    const lab = !naming();
    hideMovers(); hill.visible = true; resetFade();
    if (ph === 1) { ctx.bg(BG_DAY); showStage(false); classic(t, lab); return; }
    if (ph === 2) { showStage(false); bridgeQ(t, lab); return; }
    if (ph === 3) { ctx.bg(BG_Q); showStage(false); tiny(t, lab); return; }
    if (ph === 4) { sunScene(t, lab); return; }
    ctx.bg(BG_Q); showStage(false); tiny(t, lab);                   // 문제·이름표 화면: 작은 알갱이가 가끔 쏙
  };
  const tunSpot = loop => ['🔍 쏙 지나가는 곳', [.2, .9, 0], 4.2, '힘이 모자라도 아주 가끔, 그 높이 그대로 언덕 속을 쏙 지나가요', null, { loop, slow: .5 }];
  const fuseSpot = loop => ['🔍 쏙 합쳐지는 곳', [.4, .8, 0], 3.4, '빨간 수소 알갱이가 초록 언덕 속을 쏙 지나 합쳐져요', null, { loop, slow: .5 }];
  draw.spots = {
    1: [['🔍 공이 멈추는 곳', [-1.3, 1, 0], 3.4, '힘이 모자라 멈췄다가 데굴 내려와요', null, { loop: [2, 5], slow: .5 }]],
    2: [['🔍 공이 알갱이로', [X0 + .5, .6, 0], 3.2, '빨간 공이 그 자리에서 아주 작은 빨간 알갱이로 바뀌어요', null, { loop: [1, 5], slow: .5 }]],
    3: [tunSpot([T5 + .6, T5 + 3.2]), ['🔍 다시 내려오는 알갱이', qball, 2.2, '거의 다 이렇게 다시 내려와요', null, { loop: [0, TRY], slow: .5 }]],
    4: [fuseSpot([SB + 7.2, SB + 10.6]), ['🔍 수소 알갱이로', [X0 + .2, .5, 0], 2.6, '작은 빨간 알갱이가 그 자리에서 빨간 수소 알갱이로 바뀌어요', null, { loop: [.3, 3.4], slow: .5 }]],
    0: [tunSpot([T5 + .6, T5 + 3.2])],
  };
  draw.cam = {
    1: [[3.4, 0], [5.6, -1]],
    2: [[.8, 0], [6.2, -1]],
    3: [[T5 + .8, 0], [T5 + 4.2, -1]],
    4: [[SB + 6.2, 0], [SB + 10.8, -1]],
    0: [[T5 + .8, 0], [T5 + 4.2, -1]],
  };
  return draw;
};
