// 양자물리 2권 8. 터널 효과 — 초록 언덕 하나로 끝까지:
//  ① 빨간 공이 초록 언덕을 못 넘고 데굴 → ② 눈 달린 빨간 공은 아주 가끔 쏙 → ③ 같은 색 끝 자석이 밀어내는 힘 = 보이지 않는 초록 언덕
//  → ④ 다리: 빨간 자석이 그 자리에서 빨간 수소 알갱이로 바뀌고, 초록 언덕은 그대로 → ⑤ 해 속: 수소 알갱이가 언덕을 쏙 통과해 합쳐져요
//  색 짝: 빨간 공 = 빨간 자석 끝 = 빨간 수소 알갱이, 초록 언덕 = 밀어내는 힘(벽)
//  (다른 파일의 도우미를 쓰지 않아요: 혼자서 동작)
LESSONS[7] = {
  scene: 'q2_tunnel', law: '벽을 쏙 통과해요', title: '초록 언덕을 넘는 마법',
  cam: [0, 1.6, 6.9], tgt: [0, .8, 0], fit: 1.25, T: 15,
  story: '지난번엔 지구의 두꺼운 공기 이불을 봤지요? 오늘은 보리가 초록 언덕으로 빨간 공을 굴려요.',
  watch: [
    ['보리가 빨간 공을 초록 언덕으로 굴려요. 힘이 모자라면 공은 언덕을 못 넘고 데굴데굴 다시 내려와요.', 12, '🔍 「공이 멈추는 곳」을 누르면 다시 내려오는 순간이 천천히 되풀이돼요'],
    ['양자 세상의 마법! 눈 달린 빨간 공처럼 아주 작은 알갱이는, 힘이 모자라도 아주 가끔 언덕을 쏙 통과해요.', 12, '🔍 「쏙 통과하는 곳」을 누르면 통과하는 순간이 천천히 되풀이돼요'],
    ['자석 기억나요? 같은 빨간 끝끼리는 서로 밀어내요. 밀어내는 힘을 그려 보면 보이지 않는 초록 언덕이에요!', 12, '🔍 「보이지 않는 언덕」을 누르면 자석 수레가 밀려 내려오는 순간이 천천히 되풀이돼요'],
    ['이제 해 속으로! 빨간 자석은 빨간 수소 알갱이가 되고, 초록 언덕은 그대로 남아요.', 10, '🔍 「자석이 알갱이로」를 누르면 바뀌는 순간이 천천히 되풀이돼요'],
    ['해 속에서도 똑같아요! 수소 알갱이는 초록 언덕을 못 넘고 내려오다가, 아주 가끔 쏙 통과해 합쳐져요. 그래서 해가 빛나요.', 14, '🔍 「쏙 합쳐지는 곳」을 누르면 합쳐지는 순간이 천천히 되풀이돼요'],
  ],
  q: '빨간 공은 초록 언덕을 넘었나요?',
  choices: [['↩️', '데굴 다시 내려왔어요!'], ['⛰️', '훌쩍 넘어갔어요!'], ['🕳️', '언덕에 구멍을 뚫었어요!']], answer: 0,
  hint: '빨간 공이 초록 언덕 중간까지 올라갔다가 어떻게 됐지요?',
  q2: '빨간 수소 알갱이는 초록 언덕을 어떻게 지났나요?',
  choices2: [['✨', '쏙 통과했어요!'], ['🔨', '망치로 부쉈어요!'], ['🧴', '풀로 꼭 붙였어요!']], answer2: 0,
  hint2: '눈 달린 빨간 공처럼, 아주 가끔 언덕 저편에 쏙 나타났지요?',
  kid: '초록 언덕을 쏙 통과했어요!',
  name: { term: '터널 효과', kid: '벽 통과하기', what: '아주 작은 알갱이는 힘이 모자라도 아주 가끔 벽을 쏙 통과해요. 해가 빛나는 비밀 가운데 하나예요!' },
  habit: '공놀이는 넓고 차가 다니지 않는 곳에서 해요!',
  adult: '어른용 · 양자 터널 효과(quantum tunneling): 입자의 파동함수는 장벽 안과 너머에도 0이 아닌 값을 가져, 에너지가 장벽보다 낮아도 일정 확률로 장벽을 통과한다. 태양 중심(약 1500만 K)의 양성자는 서로의 전기적 반발(쿨롱 장벽)을 넘을 에너지가 부족하지만 터널링 덕분에 융합해 p-p 연쇄 반응이 일어난다(가모프, 1928). 비유: 초록 언덕 = 퍼텐셜 장벽(같은 극 자석·같은 전하가 밀어내는 힘을 높이로 그린 것), 굴러 내려오는 공 = 고전 입자.',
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
  const slope = x => Math.atan2(surf(x + .02) - surf(x - .02), .04);
  const X0 = -2.75, XM = -1.0;
  const tryRoll = u => X0 + (XM - X0) * Math.sin(Math.PI * clamp(u, 0, 1));

  // 바닥 · 보리 (①②③④)
  const ground = floor(8.8, 3.4, '#fde7c4'); g.add(ground);
  const bori = animal('bear', '#c68642', .85); bori.position.set(-3.3, 0, 0); bori.rotation.y = Math.PI / 2; g.add(bori);
  const R = .22;
  const pball = ball(R, C_RED); const stripe = ball(R * 1.01, '#ffffff'); stripe.scale.set(1, .25, 1); pball.add(stripe); g.add(pball);
  const qball = critter(R, C_RED, { squash: 1 }); g.add(qball);
  const ghost = line([[-1, surf(-1) + R, 0], [-.5, surf(-1) + R + .05, .2], [.5, surf(1) + R + .05, .2], [1, surf(1) + R, 0]], '#7c3aed', true); g.add(ghost);
  const spark = flash('#c4b5fd', .2); g.add(spark);

  // 자석 (③④): 빨강 = 같은 끝(밀어내요), 파랑 = 다른 끝
  const magnet = flip => { const m = new THREE.Group(); m.add(box(.4, .26, .26, C_RED, flip ? -.2 : .2, 0, 0), box(.4, .26, .26, '#3b82f6', flip ? .2 : -.2, 0, 0)); return m; };
  const cart = new THREE.Group();
  cart.add(box(.7, .12, .4, '#a16207', 0, .14, 0));
  for (const [x, z] of [[-.24, .22], [.24, .22], [-.24, -.22], [.24, -.22]]) { const w = cyl(.08, .08, .06, '#1f2937', x, .08, z); w.rotation.x = Math.PI / 2; cart.add(w); }
  const cMag = magnet(false); cMag.position.set(.05, .34, 0); cart.add(cMag); g.add(cart);
  const FIXX = 1.95, fixMag = new THREE.Group(); fixMag.add(box(.3, .3, .5, '#9ca3af', .1, .15, 0)); const fMag = magnet(true); fMag.position.set(0, .43, 0); fixMag.add(fMag); fixMag.position.set(FIXX, 0, 0); g.add(fixMag);
  const pushL = arrow(.5, C_RED, .05), pushR = arrow(.5, C_RED, .05); pushL.rotation.z = -Math.PI / 2; pushR.rotation.z = Math.PI / 2; g.add(pushL, pushR);

  // 해 속 (④⑤)
  const stars = starField(260, 24); stars.material.transparent = true; g.add(stars);
  const glowM = new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: .45, depthWrite: false });
  const glow = mesh(new THREE.SphereGeometry(4.2, 40, 24), glowM, 0, .8, -4.5); g.add(glow);
  const base = box(8.8, .04, .5, emat('#fdba74', .6), 0, -.02, 0); g.add(base);
  const HR = .3, hL = critter(HR, C_RED, { squash: 1 }), hR = critter(HR, C_RED, { squash: 1 }); g.add(hL, hR);
  const fused = critter(.4, '#f59e0b', { squash: 1 }); g.add(fused);
  const boom = flash('#fde047', .3); g.add(boom);
  const rays = Array.from({ length: 8 }, (_, i) => { const r = rod(.035, '#fde047'); r.material = emat('#fde047', 1); g.add(r); return { r, a: i * Math.PI / 4 }; });

  // 라벨 (한 화면 2개까지)
  const lWeak = label('힘이 모자라요', .4, '#fde047'), lBack = label('데굴 다시 내려와요', .4, '#fde047'), lPop = label('아주 가끔 쏙!', .46, '#c4b5fd');
  const lPushTxt = tag('빨간 끝끼리 밀어내요', .36, C_RED), lHillTxt = tag('보이지 않는 언덕!', .38, C_HILL);
  const lMag = tag('빨간 자석', .38, C_RED), lH = tag('빨간 수소 알갱이', .38, C_RED), lStay = tag('초록 언덕은 그대로', .34, C_HILL);
  const lFuse = label('쏙! 합쳐져요', .46, '#fde047'), lShine = label('해가 빛나요!', .46, '#fde047');
  lWeak.position.set(-1.3, 2.1, 0); lBack.position.set(-2.2, 1.3, 0); lPop.position.set(.3, 2.05, 0);
  lPushTxt.position.set(.1, 1.75, .3); lHillTxt.position.set(-.5, 1.85, .3);
  lMag.position.set(-1.6, 1.55, .3); lH.position.set(-1.6, 1.55, .3); lStay.position.set(.4, 2.05, .3);
  lFuse.position.set(1.0, 1.95, .3); lShine.position.set(0, 2.5, .3);
  const labels = [lWeak, lBack, lPop, lPushTxt, lHillTxt, lMag, lH, lStay, lFuse, lShine];
  g.add(...labels);

  const showStage = sun => { ground.visible = bori.visible = !sun; stars.visible = glow.visible = base.visible = sun; };
  const hideMovers = () => hideAll(pball, qball, ghost, spark, cart, fixMag, pushL, pushR, hL, hR, fused, boom, ...rays.map(o => o.r), ...labels);
  const resetFade = () => { setOpacity(cart, 1); setOpacity(fixMag, 1); setOpacity(bori, 1); setOpacity(hL, 1); setOpacity(hR, 1); stars.material.opacity = 1; glowM.opacity = .45; setOpacity(base, 1); cMag.scale.setScalar(1); fMag.scale.setScalar(1); };

  // ① 보통 공
  const classic = (t, lab) => {
    setHill(1); pball.visible = true;
    let u = -1;
    if (t >= .5 && t < 5.5) u = (t - .5) / 5; else if (t >= 6.5 && t < 11.5) u = (t - 6.5) / 5;
    const x = u >= 0 ? tryRoll(u) : X0;
    pball.position.set(x, surf(x) + R, 0); pball.rotation.z = -(x - X0) / R;
    const push = u >= 0 && u < .12;
    bori.userData.body.rotation.z = push ? -.15 : 0; bori.position.x = push ? -3.2 : -3.3; waddle(bori, t, .1);
    lWeak.visible = lab && u > .38 && u < .7; lBack.visible = lab && u >= .7;
  };
  // ② 눈 달린 양자 공
  const quantum = (t, lab) => {
    setHill(.72); qball.visible = true; bori.userData.body.rotation.z = 0; bori.position.x = -3.3;
    let x = X0, op = 1, back = false;
    if (t < 3) { x = tryRoll(t / 3); back = t / 3 > .6; }
    else if (t < 6) { x = tryRoll((t - 3) / 3); back = (t - 3) / 3 > .6; }
    else if (t < 7.5) x = lerp(X0, XM, Math.sin(Math.PI / 2 * (t - 6) / 1.5));
    else if (t < 7.9) { x = XM; op = 1 - (t - 7.5) / .4; }
    else if (t < 8.3) { x = -XM; op = (t - 7.9) / .4; }
    else x = lerp(-XM, 2.75, Math.sin(Math.PI / 2 * clamp((t - 8.3) / 1.5, 0, 1)));
    qball.position.set(x, surf(x) + R, 0); setOpacity(qball, clamp(op, 0, 1)); wobble(qball, t, 1);
    ghost.visible = t > 7.5 && t < 10;
    pop(spark, t, 8.05, V(-XM, surf(-XM) + R, .2), .6, 3);
    lBack.visible = lab && back; lPop.visible = lab && t > 8 && t < 11.6;
  };
  // ③ 자석 수레: 처음엔 평평한 바닥, 다음엔 같은 움직임을 초록 언덕 위에 그려요
  const placeCart = (x, onHill) => {
    const y = onHill ? surf(x + .1) : 0; cart.position.set(x, y, 0); cart.rotation.z = onHill ? slope(x + .1) : 0;
  };
  const magnets = (t, lab) => {
    cart.visible = fixMag.visible = true;
    const hillK = seg(t, 5.6, 6.6); setHill(.55 * hillK); hill.visible = hillK > .01;
    let u = -1;
    if (t >= .5 && t < 5.5) u = (t - .5) / 5; else if (t >= 6.5 && t < 11.5) u = (t - 6.5) / 5;
    const x = u >= 0 ? tryRoll(u) : X0;
    placeCart(x, t >= 6);
    const push = u >= 0 && u < .12;
    bori.userData.body.rotation.z = push ? -.15 : 0; bori.position.x = push ? -3.2 : -3.3; waddle(bori, t, .1);
    const near = u > .35 && u < .7;
    pushL.visible = pushR.visible = near && t < 6;
    if (pushL.visible) { const k = pulse(t); pushL.position.set(x + .1, .95, .35); pushR.position.set(FIXX - .5, .95, .35); pushL.scale.setScalar(k); pushR.scale.setScalar(k); }
    lPushTxt.visible = lab && t > 1.5 && t < 5.6;
    lHillTxt.visible = lab && t > 6.2;
  };
  // ④ 다리: 자석 → 수소 알갱이, 바닥 → 해 속, 초록 언덕은 그대로
  const LPOS = V(X0, surf(X0) + HR, 0), RPOS = V(FIXX, HR, 0);
  const bridgeAt = (t, lab) => {
    const k = seg(t, 2, 6);
    setHill(.55);
    ctx.bg(BG_TMP.copy(BG_DAY).lerp(BG_SUN, k));
    // 바닥·보리·자석은 흐려지고, 같은 자리에 빨간 알갱이가 자라요
    const day = k < .99;
    ground.visible = bori.visible = day; stars.visible = glow.visible = base.visible = k > .01;
    setOpacity(ground, 1 - k); setOpacity(bori, 1 - k);
    stars.material.opacity = k; glowM.opacity = .45 * k; setOpacity(base, k);
    cart.visible = fixMag.visible = day; placeCart(X0, true); setOpacity(cart, 1 - k); setOpacity(fixMag, 1 - k);
    cMag.scale.setScalar(lerp(1, .5, k)); fMag.scale.setScalar(lerp(1, .5, k));
    hL.visible = hR.visible = k > .01;
    const s = Math.max(.01, k);
    hL.scale.setScalar(s); hR.scale.setScalar(s); hL.position.copy(LPOS); hR.position.copy(RPOS);
    setOpacity(hL, k); setOpacity(hR, k); wobble(hL, t, .6); wobble(hR, t + 1, .6);
    hL.rotation.y = .5; hR.rotation.y = -.5;
    lMag.visible = lab && t < 2.4; lH.visible = lab && t > 6; lStay.visible = lab && t > 6.4;
  };
  // ⑤ 해 속: 왼쪽 알갱이가 언덕을 오르다 내려오기 두 번, 세 번째에 쏙 → 오른쪽 알갱이와 합쳐져요
  const sunCore = (t, lab) => {
    setHill(.55); hL.scale.setScalar(1); hR.scale.setScalar(1); hL.rotation.y = .5; hR.rotation.y = -.5;
    let x = X0, op = 1, back = false;
    if (t < 3) { x = tryRoll(t / 3); back = t / 3 > .6; }
    else if (t < 6) { x = tryRoll((t - 3) / 3); back = (t - 3) / 3 > .6; }
    else if (t < 7.5) x = lerp(X0, XM, Math.sin(Math.PI / 2 * (t - 6) / 1.5));
    else if (t < 7.9) { x = XM; op = 1 - (t - 7.5) / .4; }
    else if (t < 8.3) { x = -XM; op = (t - 7.9) / .4; }
    else x = lerp(-XM, FIXX - 2 * HR, ease((t - 8.3) / .9));
    const merged = t >= 9.2;
    hL.visible = hR.visible = !merged; fused.visible = merged;
    hL.position.set(x, surf(x) + HR, 0); setOpacity(hL, clamp(op, 0, 1)); hR.position.copy(RPOS); setOpacity(hR, 1);
    wobble(hL, t, 1); wobble(hR, t + 1, .6); wobble(fused, t, .6);
    ghost.visible = t > 7.5 && t < 9.4;
    pop(spark, t, 8.05, V(-XM, surf(-XM) + HR, .2), .6, 3);
    const FP = V(FIXX - HR, .45, 0); fused.position.copy(FP);
    pop(boom, t, 9.2, V(FP.x, FP.y, .2), .7, 4);
    const k = ease((t - 9.2) / 1.4);
    rays.forEach(o => { o.r.visible = merged; if (merged) { const L = (.62 + 1.0 * k) * (1 + .08 * Math.sin(t * 6 + o.a)); stick(o.r, V(FP.x + .5 * Math.cos(o.a), FP.y + .5 * Math.sin(o.a), 0), V(FP.x + L * Math.cos(o.a), FP.y + L * Math.sin(o.a), 0)); } });
    glowM.opacity = merged ? .45 + .25 * k : .45;
    lBack.visible = lab && back && t < 6; lBack.position.set(-2.2, 1.4, .3);
    lFuse.visible = lab && t > 9.3 && t < 11.6; lShine.visible = lab && t > 11.6;
  };

  const draw = (t, ph) => {
    const lab = !naming();
    hideMovers(); hill.visible = true; lBack.position.set(-2.2, 1.3, 0);
    if (ph !== 4 && !(ph === 0 && t < 6)) { resetFade(); setOpacity(ground, 1); }
    if (ph === 1) { ctx.bg(BG_DAY); showStage(false); classic(t, lab); return; }
    if (ph === 2) { ctx.bg(BG_Q); showStage(false); quantum(t, lab); return; }
    if (ph === 3) { ctx.bg(BG_DAY); showStage(false); magnets(t, lab); return; }
    if (ph === 4) { bridgeAt(t, lab); return; }
    if (ph === 5) { ctx.bg(BG_SUN); showStage(true); sunCore(t, lab); return; }
    if (t < 6) bridgeAt(t + 1, lab);                                          // 요약: 자석 → 알갱이
    else { ctx.bg(BG_SUN); showStage(true); sunCore(t - 6 + 5.5, lab); }   //       → 해 속에서 쏙 합쳐져요
  };
  const tunSpot = loop => ['🔍 쏙 통과하는 곳', [0, 1.1, 0], 3.2, '힘이 모자라도 아주 가끔 초록 언덕을 쏙 지나가요', null, { loop, slow: .5 }];
  const fuseSpot = loop => ['🔍 쏙 합쳐지는 곳', [.6, .8, 0], 3.4, '빨간 수소 알갱이가 초록 언덕을 쏙 지나 합쳐져요', null, { loop, slow: .5 }];
  const morphSpot = loop => ['🔍 자석이 알갱이로', [X0 + .2, .5, 0], 2.8, '빨간 자석이 그 자리에서 빨간 수소 알갱이로 바뀌어요', null, { loop, slow: .5 }];
  draw.spots = {
    1: [['🔍 공이 멈추는 곳', [-1.1, 1, 0], 2.6, '힘이 모자라 멈췄다가 데굴 내려와요', null, { loop: [2, 5], slow: .5 }]],
    2: [tunSpot([6.8, 9.4]), ['🔍 다시 내려오는 공', qball, 2.4, '보통은 이렇게 다시 내려와요', null, { loop: [0, 3], slow: .5 }]],
    3: [['🔍 밀어내는 곳', [.2, .7, 0], 3.4, '같은 빨간 끝끼리 가까워지면 서로 밀어내요', null, { loop: [2, 5.5], slow: .5 }], ['🔍 보이지 않는 언덕', [-.6, .8, 0], 3.8, '밀어내는 힘을 그리면 초록 언덕이 돼요. 수레가 언덕을 못 넘고 내려와요', null, { loop: [6.5, 11.5], slow: .5 }]],
    4: [morphSpot([1.5, 6.5]), ['🔍 오른쪽 알갱이', [FIXX, .5, 0], 2.8, '오른쪽 자석도 빨간 알갱이로 바뀌어요', null, { loop: [1.5, 6.5], slow: .5 }]],
    5: [fuseSpot([7.6, 10.6]), ['🔍 다시 내려오는 알갱이', hL, 2.6, '보통은 초록 언덕을 못 넘고 내려와요', null, { loop: [0, 3], slow: .5 }]],
    0: [morphSpot([1, 5]), fuseSpot([8.1, 11.1])],
  };
  draw.cam = {
    2: [[6.6, 0], [9.9, -1]],
    3: [[2.4, 0], [5.6, -1], [7.5, 1], [11.6, -1]],
    5: [[6.4, 0], [11, -1]],
    0: [[7.6, 1], [11.6, -1]],
  };
  return draw;
};
