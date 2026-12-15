// 10. 염기 교정 — 자르지 않고 글자 하나만
LESSONS[9] = {
  scene: 'b2_baseEdit', law: '자르지 않고 고쳐요', title: '지우개 연필로 글자 하나만 쓱쓱',
  cam: [0, 1.0, 9], tgt: [0, .2, 0], fit: 1.2, T: 14,
  story: '지난번엔 쪽지로 딱 맞는 곳을 찾았지요? 이번엔 줄을 자르지 않고, 틀린 글자 하나만 고쳐요.',
  watch: [
    ['연필 친구가 쪽지로 틀린 글자를 찾아요. 지우개로 쓱쓱, 빨강이 초록으로 바뀌어요!', 14],
    ['크게 보면: 위 글자가 먼저 바뀌고, 아래 짝꿍도 맞춰 고쳐져요.', 12, '🔍 「글자 바꾸기」를 누르면 빨강이 초록으로 바뀌는 게 천천히 되풀이돼요!'],
    ['가위는 두 줄을 싹둑 끊어요. 연필은 끊지 않고 글자만 바꿔요.', 12],
  ],
  q: '연필 친구는 무엇을 했나요?',
  choices: [['✏️', '글자 하나만 바꿨어요!'], ['✂️', '두 줄을 싹둑 끊었어요!'], ['🗑️', 'DNA를 몽땅 버렸어요!']], answer: 0,
  hint: '빨간 글자가 초록으로 바뀌었지요? 줄은 끊어졌나요?',
  q2: '왜 아래 줄 글자도 바뀌었을까요?',
  choices2: [['🤝', '짝꿍이 맞아야 해서!'], ['🎨', '색칠 놀이가 너무 좋아서!'], ['🌙', '밤이 되어서 바뀌어서!']], answer2: 0,
  hint2: 'A는 T, G는 C하고만 짝꿍이에요. 위가 초록(G)이 되면 아래는 파랑(C)이어야 해요.',
  kid: '짝꿍이 맞아야 해서!',
  name: { term: '염기 교정', what: 'DNA를 자르지 않고, 틀린 글자 하나만 콕 집어 바꾸는 거예요.' },
  habit: '글씨를 틀리면 종이를 찢지 말고, 지우개로 그 글자만 고쳐 써요.',
  adult: '어른용 · 염기 교정(base editing): Cas9 니케이스(한 가닥만 살짝 자름)에 탈아미노효소를 붙인 편집기. ABE는 길잡이 RNA가 연 R-loop에서 드러난 비표적 가닥의 A를 이노신(I, G처럼 읽힘)으로 바꾸고, 세포의 수선·복제를 거쳐 A·T 쌍이 G·C 쌍이 된다(CBE는 C·G→T·A). 이중 가닥 절단이 없어 큰 결손 같은 부작용이 적다. 2016~2017년 David Liu 연구팀 개발.',
};

SCENES.b2_baseEdit = (g, ctx) => {
  const s = .75, GAP = CAR_GAP * s, Y = .62 * s, CAPO = .58 * s;
  const TOP0 = 'GTCCATGCAAGTCTAG', W = 9, n = TOP0.length, x0 = -(n - 1) * GAP / 2, X = i => x0 + i * GAP; // 9번 A가 틀린 글자(원래 G)
  const main = new THREE.Group(), cmp = new THREE.Group(); g.add(main, cmp);
  const top = trainStrand(TOP0, { s, y: Y }), bot = trainStrand([...TOP0].map(c => PAIR[c]).join(''), { s, y: -Y, flip: true });
  main.add(top.group, bot.group);
  const G0 = 6, guide = [...'GCAAG'].map(c => { const k = nucCar(c, { s, body: '#f9a8d4' }); main.add(k); return k; });
  const fr = critter(.95, tmat('#34d399', .3), { eyeY: .55 }); main.add(fr);
  const makePencil = (k = 1) => {
    const p = new THREE.Group(), inner = new THREE.Group();
    inner.add(cyl(.085 * k, .085 * k, .16 * k, '#f472b6', 0, .08 * k, 0), cyl(.09 * k, .09 * k, .08 * k, '#cbd5e1', 0, .2 * k, 0),
      cyl(.08 * k, .08 * k, .8 * k, '#facc15', 0, .64 * k, 0), mesh(new THREE.ConeGeometry(.08 * k, .22 * k, 16), '#f5deb3', 0, 1.15 * k, 0),
      mesh(new THREE.ConeGeometry(.03 * k, .07 * k, 12), '#334155', 0, 1.28 * k, 0));
    inner.quaternion.setFromUnitVectors(V(0, 1, 0), V(.55, .75, .38).normalize());
    p.add(inner); return p;
  };
  const pen = makePencil(1); main.add(pen);
  const rf = critter(.28, '#a3e635', { eyeY: .3 }); main.add(rf);
  const ringM = new THREE.MeshBasicMaterial({ color: '#ef4444' }), ring = mesh(new THREE.TorusGeometry(.78, .035, 8, 48), ringM, X(W), 0, .05); main.add(ring);
  const L = {};
  for (const [k, c] of [['연필 친구', '#fde047'], ['틀린 글자', '#fecaca'], ['쓱쓱', '#fde047'], ['짝이 안 맞아요', '#fecaca'], ['고쳤어요!', '#bbf7d0']]) { L[k] = label(k, .4, c); main.add(L[k]); }
  const cR = new THREE.Color(BASE.A), cG = new THREE.Color(BASE.G), cY = new THREE.Color(BASE.T), cB = new THREE.Color(BASE.C);
  const paint = (car, a, b, k) => { car.userData.stick.material.color.lerpColors(a, b, k); car.userData.cap.material.color.lerpColors(a, b, k); };

  const render = (S, t) => {
    const fx = S.fx, pk = S.pk || 0, back = S.back || 0;
    for (let i = 0; i < n; i++) { top.cars[i].position.set(X(i), Y, 0); bot.cars[i].position.set(X(i), -Y, 0); top.cars[i].rotation.z = 0; }
    let lift = 0;
    guide.forEach((k, j) => {
      const d = clamp(pk - (4 - j), 0, 1) * (1 - back), Lf = clamp(pk - (4 - j) + .7, 0, 1) * (1 - back);
      const tc = top.cars[G0 + j]; tc.position.y = Y + .9 * ease(Lf); tc.position.z = .35 * ease(Lf);
      if (G0 + j === W) lift = ease(Lf);
      k.position.set(fx + (j - 2) * GAP, lerp(1.85, Y, ease(d)), lerp(-.2, 0, ease(d)));
    });
    const bg = S.bulge || 0;
    top.cars[W].position.y += .12 * bg; bot.cars[W].position.y -= .12 * bg;
    if (bg > .01) top.cars[W].rotation.z = .07 * bg * Math.sin(t * 9);
    paint(top.cars[W], cR, cG, S.k1 || 0); paint(bot.cars[W], cY, cB, S.k2 || 0);
    fr.position.set(fx, .75 + .04 * Math.sin(t * 4), -.75); wobble(fr, t, .8);
    // 지우개 연필: 쉬는 자리 → 틀린 글자 막대 끝
    const rest = V(fx + 1.15, 1.75, .45), rub = V(X(W), Y + .9 * lift - CAPO + .08, .35 * lift + .12);
    const pp = rest.lerp(rub, ease(S.pen || 0));
    if (S.rub) { pp.x += .05 * Math.sin(t * 28); pp.y += .02 * Math.sin(t * 31); }
    pen.position.copy(pp);
    // 아래 줄 고치는 친구
    const rk = S.rf || 0, rp = V(X(W) + 2.6, -2.6, .3).lerp(V(X(W) + .3, -1.0, .35), ease(rk));
    if (S.rhop) rp.y += .12 * Math.abs(Math.sin(t * 9));
    rf.visible = rk > .01; rf.position.copy(rp); wobble(rf, t, 1.2);
    ringM.color.lerpColors(cR, cG, S.ok || 0);
    for (const k in L) L[k].visible = false;
    if (S.lbFriend) { L['연필 친구'].visible = true; L['연필 친구'].position.set(Math.max(-3.4, fx), 2.55, .2); }
    if (S.rub) { L['쓱쓱'].visible = true; L['쓱쓱'].position.set(X(W) + .8, 1.65, .5); }
    const slot = (S.ok || 0) >= .5 ? '고쳤어요!' : bg >= .5 ? '짝이 안 맞아요' : '틀린 글자';
    L[slot].visible = true; L[slot].position.set(X(W), -1.65, .3);
  };

  // 장면 1 · 요약: 큰 움직임 (찾아오기 → 글자 바꾸기 → 아래 짝꿍 고치기 → 떠나기)
  const tl1 = t => {
    const S = { fx: lerp(-5.6, X(8), seg(t, 0, 2)), lbFriend: t < 2.2 };
    S.pk = 5 * clamp((t - 2) / 1.8, 0, 1); S.back = seg(t, 6.6, 7.4);
    S.pen = seg(t, 3.6, 4.2) * (1 - seg(t, 6.2, 6.8)); S.rub = t > 4.2 && t < 6.2;
    S.k1 = seg(t, 4.4, 6.0);
    S.rf = seg(t, 7.4, 8.0) * (1 - seg(t, 10, 10.6)); S.rhop = t > 8 && t < 9.8;
    S.k2 = seg(t, 8.3, 9.6); S.bulge = seg(t, 7.0, 7.4) * (1 - S.k2);
    S.ok = seg(t, 9.6, 10.1);
    if (t > 11) S.fx = lerp(X(8), 6.2, seg(t, 11, 12.6));
    return S;
  };
  // 장면 2: 가까이서 (글자 색이 바뀌는 순간 → 아래 짝꿍이 바뀌는 순간)
  const tl2 = t => {
    const S = { fx: X(8) };
    S.pk = 5 * clamp(t / 1.6, 0, 1); S.back = seg(t, 6.2, 6.9);
    S.pen = seg(t, 1.8, 2.4) * (1 - seg(t, 6.0, 6.5)); S.rub = t > 2.4 && t < 6.0;
    S.k1 = seg(t, 2.8, 5.6);
    S.rf = seg(t, 6.8, 7.3) * (1 - seg(t, 10, 10.5)); S.rhop = t > 7.3 && t < 9.8;
    S.k2 = seg(t, 7.6, 9.6); S.bulge = seg(t, 6.7, 7.0) * (1 - S.k2);
    S.ok = seg(t, 9.6, 10);
    return S;
  };

  // ── 장면 3: 가위(1권) vs 연필 비교 ──
  const s3 = .7, G3 = CAR_GAP * s3, Y3 = .62 * s3, SEQ3 = 'GTCCAAGCTG', X3 = i => -9 * G3 / 2 + i * G3, UY = 1.35, DY = -1.25;
  const mk = yc => ({ top: trainStrand(SEQ3, { s: s3, y: yc + Y3 }), bot: trainStrand([...SEQ3].map(c => PAIR[c]).join(''), { s: s3, y: yc - Y3, flip: true }) });
  const U = mk(UY), D = mk(DY);
  cmp.add(U.top.group, U.bot.group, D.top.group, D.bot.group);
  const blades = new THREE.Group(), bm = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: .6, roughness: .3, emissive: '#fef08a', emissiveIntensity: 0 });
  const bgeo = new THREE.BoxGeometry(.07, 1.2, .03), bl1 = new THREE.Mesh(bgeo, bm), bl2 = new THREE.Mesh(bgeo, bm);
  blades.add(bl1, bl2, ball(.06, '#475569')); cmp.add(blades);
  const flash = mesh(new THREE.SphereGeometry(.25, 16, 10), new THREE.MeshBasicMaterial({ color: '#fef9c3', transparent: true, opacity: .8, depthWrite: false })); cmp.add(flash);
  const pen2 = makePencil(.85); cmp.add(pen2);
  const rf2 = critter(.22, '#a3e635', { eyeY: .3 }); cmp.add(rf2);
  const ring2M = new THREE.MeshBasicMaterial({ color: '#ef4444' }), ring2 = mesh(new THREE.TorusGeometry(.62, .03, 8, 48), ring2M, X3(5), DY, .05); cmp.add(ring2);
  const C = {};
  for (const [k, c, y] of [['가위는 싹둑', '#fde047', 2.4], ['두 줄이 끊겨요', '#fecaca', 2.4], ['연필은 쓱쓱', '#fde047', .05], ['줄은 그대로!', '#bbf7d0', .05]]) { C[k] = label(k, .4, c); C[k].position.set(0, y, .3); cmp.add(C[k]); }
  const UCUT = (X3(4) + X3(5)) / 2;
  const render3 = t => {
    const cut = seg(t, 2.0, 3.0);
    for (let i = 0; i < 10; i++) {
      const dx = i >= 5 ? .5 * cut : 0, dy = i >= 5 ? -.18 * cut : 0;
      U.top.cars[i].position.set(X3(i) + dx, UY + Y3 + dy, 0); U.bot.cars[i].position.set(X3(i) + dx, UY - Y3 + dy, 0);
    }
    const bk = seg(t, 1.5, 2.0); blades.visible = t > 1.3 && t < 3.2;
    bl1.rotation.z = lerp(.6, .06, bk); bl2.rotation.z = -lerp(.6, .06, bk); blades.position.set(UCUT + .25 * cut, UY, .45); bm.emissiveIntensity = bk > .95 ? .8 : 0;
    const fk = clamp((t - 1.95) / .5, 0, 1); flash.visible = fk > 0 && fk < 1; flash.scale.setScalar(.3 + 2 * fk); flash.material.opacity = .85 * (1 - fk); flash.position.set(UCUT, UY, .35);
    const k1 = seg(t, 2, 3.8), k2 = seg(t, 4.6, 5.6);
    paint(D.top.cars[5], cR, cG, k1); paint(D.bot.cars[5], cY, cB, k2);
    const pk = seg(t, 1.2, 1.8) * (1 - seg(t, 4, 4.5));
    const pp = V(X3(5) + 1.3, -.2, .6).lerp(V(X3(5), DY + Y3 - .58 * s3 + .12, .18), pk);
    if (t > 1.8 && t < 4) { pp.x += .045 * Math.sin(t * 28); pp.y += .02 * Math.sin(t * 31); }
    pen2.position.copy(pp);
    const rk = seg(t, 4.3, 4.7) * (1 - seg(t, 5.8, 6.2)), rp = V(X3(5) + 2.2, -3.0, .3).lerp(V(X3(5) + .25, DY - .85, .3), rk);
    if (t > 4.7 && t < 5.8) rp.y += .1 * Math.abs(Math.sin(t * 9));
    rf2.visible = rk > .01; rf2.position.copy(rp); wobble(rf2, t, 1.2);
    ring2M.color.lerpColors(cR, cG, seg(t, 5.6, 6));
    C['가위는 싹둑'].visible = t < 3.2; C['두 줄이 끊겨요'].visible = t >= 3.2;
    C['연필은 쓱쓱'].visible = t < 6; C['줄은 그대로!'].visible = t >= 6;
  };

  const draw = (t, ph) => {
    main.visible = ph !== 3; cmp.visible = ph === 3;
    if (ph === 3) render3(t); else render(ph === 2 ? tl2(t) : tl1(t), t);
  };
  const LET = [X(W), .85, .35], BOT = [X(W), -.25, 0], ANG = [0, 1.45], LANG = [-.35, 1.5];
  draw.spots = {
    1: [['🔍 글자 바꾸기', LET, 2.4, '지우개로 쓱쓱! 빨강(A)이 초록(G)으로 바뀌어요', LANG, { loop: [4.0, 6.4], slow: .5 }],
        ['🔍 아래 짝꿍', BOT, 2.2, '아래 노랑(T)도 파랑(C)으로 맞춰 고쳐요', ANG, { loop: [7.0, 10.2], slow: .5 }]],
    2: [['🔍 글자 바꾸기', LET, 2.4, '지우개로 쓱쓱! 빨강(A)이 초록(G)으로 바뀌어요', LANG, { loop: [2.2, 6.0], slow: .5 }],
        ['🔍 아래 짝꿍', BOT, 2.2, '아래 노랑(T)도 파랑(C)으로 맞춰 고쳐요', ANG, { loop: [6.7, 10.1], slow: .5 }]],
    3: [['🔍 싹둑 가위', [UCUT + .25, UY, 0], 2.3, '가위는 위 줄 아래 줄을 다 끊어요', ANG, { loop: [1.2, 3.4], slow: .5 }],
        ['🔍 쓱쓱 연필', [X3(5), DY, 0], 2.3, '연필은 줄을 끊지 않고 글자만 바꿔요', ANG, { loop: [1.4, 6.2], slow: .5 }]],
    0: [['🔍 글자 바꾸기', LET, 2.4, null, LANG, { loop: [4.0, 6.4], slow: .5 }],
        ['🔍 아래 짝꿍', BOT, 2.2, null, ANG, { loop: [7.0, 10.2], slow: .5 }]],
  };
  draw.cam = { 2: [[2.0, 0], [6.6, 1], [10.2, -1]], 3: [[6.4, 0], [8.4, 1], [10.6, -1]], 0: [[3.8, 0], [7.0, 1], [10.4, -1]] };
  return draw;
};
