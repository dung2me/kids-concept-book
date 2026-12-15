// 10. 한 글자 고치기 (염기 교정) — 7세판: 보리의 받아쓰기 → 몸속 연필 친구
LESSONS[9] = {
  scene: 'k7_fix', law: '틀린 글자 하나만 고쳐요', title: '보리의 받아쓰기와 지우개',
  cam: [-.4, 2.0, 7.0], tgt: [-.4, 1.15, 0], fit: 1.25, T: 14,
  story: '지난번엔 우체부 두리가 쪽지로 딱 맞는 집을 찾았지요? 오늘은 보리가 집에서 엄마랑 받아쓰기 놀이를 해요.',
  watch: [
    ['보리가 "곰"을 "공"으로 잘못 썼어요. 지우개로 한 글자만 쓱쓱 고쳐요!', 14],
    ['가위로 오리면 공책이 망가져요. 지우개로 틀린 글자만 쓱쓱!', 12, '🔍 「쓱쓱 지우개」를 누르면 지우고 다시 쓰는 모습이 천천히 되풀이돼요.'],
    ['몸속에서도 똑같아요! 연필 친구가 틀린 블록 하나만 쓱쓱 바꾸고, 짝꿍 블록도 맞춰 바뀌어요.', 14],
  ],
  q: '보리는 틀린 글자를 어떻게 고쳤나요?',
  choices: [['✏️', '지우개로 쓱쓱!'], ['✂️', '가위로 싹둑 오렸어요!'], ['📕', '새 공책에 다 써요!']], answer: 0,
  hint: '보리는 공책을 자르지 않았어요. 연필 뒤에 있는 걸로 문질렀지요?',
  q2: '몸속 연필 친구는 무엇을 바꿨나요?',
  choices2: [['🔤', '틀린 블록 하나만!'], ['🧱', '블록을 몽땅 다!'], ['✂️', '두 줄을 싹둑 잘라요!']], answer2: 0,
  hint2: '빨간 동그라미 안의 블록 하나만 색과 모양이 바뀌었어요. 줄은 그대로였지요.',
  kid: '틀린 블록 하나만 고쳐요!',
  name: { kid: '한 글자 고치기', term: '염기 교정', what: '줄을 자르지 않고, 틀린 글자 하나만 지우고 다시 쓰는 거예요.' },
  habit: '틀린 글자는 지우개로 지우고 또박또박 다시 써요.',
  adult: '어른용 · 염기 교정(base editing): Cas9 니카아제에 탈아미노효소를 붙여 이중 가닥을 자르지 않고 염기 하나만 바꾼다(ABE: A·T→G·C, 이노신 경유 / CBE: C·G→T·A). 한쪽 글자를 바꾼 뒤 반대 가닥의 짝은 세포의 복구·복제로 맞춰진다(D. Liu 연구실, 2016~2017). 비유: 공책을 오리지 않고 지우개로 한 글자만 고치기.',
};

SCENES.k7_fix = (g) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const bubble = (parent, txt, c = '#fde047', s = .4) => { const l = label(txt, s, c); l.visible = false; parent.add(l); return l; };
  const mkPencil = (s = 1) => {
    const p = new THREE.Group(), tip = mesh(new THREE.ConeGeometry(.07 * s, .2 * s, 16), '#f5deb3', 0, -.5 * s, 0); tip.rotation.z = Math.PI;
    p.add(cyl(.07 * s, .07 * s, .8 * s, '#facc15'), tip, ball(.025 * s, '#1f2937', 0, -.59 * s, 0), cyl(.075 * s, .075 * s, .08 * s, '#94a3b8', 0, .44 * s, 0), cyl(.07 * s, .07 * s, .14 * s, '#f9a8d4', 0, .55 * s, 0));
    return p;
  };
  // 끝(연필심 또는 지우개)이 (tx, ty)에 닿게: th 가 π 만큼 돌면 반대쪽 끝이 닿아요
  const pose = (p, tx, ty, z, th, s = 1) => { p.rotation.set(0, 0, th); p.position.set(tx - .6 * s * Math.sin(th), ty + .6 * s * Math.cos(th), z); };

  // ═════ 동화: 보리의 받아쓰기 ═════
  const tale = new THREE.Group(); g.add(tale);
  tale.add(floor(10, 4.2, '#fde7c4'), mesh(new THREE.CircleGeometry(1.6, 40), '#bfdbfe', -1.6, .01, .6));
  tale.children[1].rotation.x = -Math.PI / 2;
  const BX = .7, BY = 1.45;
  const easel = new THREE.Group();
  easel.add(box(1.8, 1.3, .06, '#ffffff', BX, BY, 0), box(1.9, .08, .1, '#a16207', BX, BY - .7, .03));
  for (const k of [-1, 1]) { const leg = cyl(.04, .04, 1.9, '#a16207', BX + k * .7, .95, -.1); leg.rotation.z = k * .12; easel.add(leg); }
  for (let i = 0; i < 4; i++) easel.add(box(1.6, .012, .01, '#bfdbfe', BX, BY - .45 + i * .3, .035));
  tale.add(easel);
  const wrong = label('공', .85, '#1f2937', '#ffffff'), right = label('곰', .85, '#1f2937', '#ffffff');
  wrong.position.set(BX, BY, .1); right.position.set(BX, BY, .1); tale.add(wrong, right);
  const mom = animal('bear', '#a0673a', 1.3), bori = animal('bear', '#c68642', .95);
  mom.position.set(-2.7, 0, .2); mom.rotation.y = .55; bori.position.set(-.85, 0, .75); bori.rotation.y = .7; tale.add(mom, bori);
  const pencil = mkPencil(1); tale.add(pencil);
  const crumbs = Array.from({ length: 6 }, (_, i) => { const c = ball(.04, '#f9a8d4'); tale.add(c); return c; });
  const scis = new THREE.Group(), sa = new THREE.Group(), sb = new THREE.Group();
  for (const [grp, c] of [[sa, '#ef4444'], [sb, '#3b82f6']]) { grp.add(box(.75, .07, .03, '#94a3b8', .38, 0, 0)); const r = mesh(new THREE.TorusGeometry(.12, .035, 8, 20), c, -.14, 0, 0); grp.add(r); scis.add(grp); }
  tale.add(scis);
  const bigX = label('X', 1.1, '#ef4444'); tale.add(bigX);
  const tb1 = bubble(tale, '곰!', '#fde047', .45), tb2 = bubble(tale, '어? 다시 볼까?', '#fde047', .38), tb3 = bubble(tale, '딱 맞아요!', '#fde047', .42),
    tb4 = bubble(tale, '쓱쓱', '#f9a8d4', .42), tb5 = bubble(tale, '가위는 안 돼요!', '#fecaca', .4);
  tb1.position.set(-2.7, 2.35, .3); tb2.position.set(-2.4, 2.35, .3); tb3.position.set(-1.4, 2.5, .6); tb4.position.set(BX + .75, BY + .9, .3); tb5.position.set(BX + .6, 2.4, .4);

  function taleAt(tt, scis2 = -1) {
    tb1.visible = tt < 1.5; tb2.visible = tt > 3.0 && tt < 4.5; tb3.visible = tt > 9.9;
    bori.userData.head.rotation.z = tt > 3.0 && tt < 4.6 ? .25 : 0;
    // 연필: 쓰기 → 뒤집기 → 지우기 → 뒤집기 → 다시 쓰기
    const flip1 = seg(tt, 4.4, 5.3), flip2 = seg(tt, 8.0, 8.6), th = .6 + Math.PI * (flip1 - flip2);
    const lift = Math.sin(Math.PI * flip1) * .5 + Math.sin(Math.PI * flip2) * .5;
    const writing = (tt > 1.4 && tt < 3.0) || (tt > 8.7 && tt < 9.8), rubbing = tt > 5.4 && tt < 8.0;
    let ox = 0, oy = 0;
    if (writing) { ox = .12 * Math.sin(tt * 11); oy = .1 * Math.cos(tt * 7); }
    if (rubbing) { ox = .2 * Math.sin(tt * 18); oy = .04 * Math.sin(tt * 9); }
    const rest = tt < 1.2 || tt > 10.2 ? 1 : 0;
    pose(pencil, BX + .1 + ox + .55 * rest, BY - .15 + oy - .35 * rest, .14 + lift, th);
    wrong.material.opacity = seg(tt, 1.6, 2.8) * (1 - seg(tt, 5.6, 7.6)); wrong.visible = wrong.material.opacity > .01;
    right.material.opacity = seg(tt, 8.8, 9.6); right.visible = right.material.opacity > .01;
    tb4.visible = rubbing;
    crumbs.forEach((c, i) => { const k = ((tt * 1.3 + i / 6) % 1); c.visible = rubbing; c.position.set(BX - .2 + .08 * i, BY - .1 - .9 * k, .15 + .1 * k); });
    // 엄마 손뼉, 보리 깡충
    const clap = tt > 9.9 ? .35 + .35 * Math.sin(tt * 12) : 0;
    mom.userData.armL.rotation.z = -clap * 1.4; mom.userData.armR.rotation.z = clap * 1.4;
    bori.position.y = tt > 9.9 ? .25 * Math.abs(Math.sin(tt * 5)) : 0;
    // 가위 (장면 2 앞부분)
    scis.visible = bigX.visible = tb5.visible = false;
    if (scis2 >= 0) {
      const s = scis2, inn = seg(s, 0, 1.0) * (1 - seg(s, 2.4, 3.0)), snap = s > 1.0 && s < 2.4 ? .3 + .3 * Math.sin(s * 14) : .35;
      scis.visible = s < 3.0; scis.position.set(lerp(3.6, BX + 1.05, inn), BY, .5); scis.rotation.z = Math.PI;
      sa.rotation.z = snap; sb.rotation.z = -snap;
      bigX.visible = s > 1.1 && s < 2.6; bigX.position.set(BX + .9 + .08 * Math.sin(s * 30), BY, .6);
      tb5.visible = s > 1.1 && s < 2.9;
      pencil.visible = s >= 3.0;
    } else pencil.visible = true;
  }

  // ═════ 몸속: 연필 친구 ═════
  const body = new THREE.Group(); g.add(body);
  body.add(mesh(new THREE.CircleGeometry(3.6, 48), tmat('#fbcfe8', .5), -.3, 1.1, -1.3), mesh(new THREE.TorusGeometry(3.6, .07, 8, 64), '#f9a8d4', -.3, 1.1, -1.3));
  const S = .95, TOPY = 1.15, BOTY = TOPY - .74 * S, W = 3;
  const top = toyStrand('TCGAGCT', { s: S, y: TOPY, x0: -.3 - 3 * TOY_GAP * S }), bot = toyStrand('AGCTCGA', { s: S, y: BOTY, flip: true, x0: -.3 - 3 * TOY_GAP * S });
  body.add(top.group, bot.group);
  const X = i => top.x(i);
  const newTop = toyCar('G', { s: S }), newBot = toyCar('C', { s: S }); newBot.rotation.z = Math.PI; body.add(newTop, newBot);
  const ringR = mesh(new THREE.TorusGeometry(.72, .045, 8, 48), '#ef4444'), ringG = mesh(new THREE.TorusGeometry(.72, .045, 8, 48), '#22c55e');
  body.add(ringR, ringG); ringR.position.set(X(W), (TOPY + BOTY) / 2, .35); ringG.position.copy(ringR.position);
  const friend = critter(.42, '#86efac', { eyeY: .5 }); body.add(friend);
  const bPencil = mkPencil(.75); body.add(bPencil);
  const helper = critter(.26, '#67e8f9', { eyeY: .45 }); body.add(helper);
  const bIn = bubble(body, '몸속 세포 방으로 쏙!', '#fde047', .38), bS = bubble(body, '쓱쓱', '#f9a8d4', .4), bM = bubble(body, '짝이 안 맞아요', '#fecaca', .36),
    bF = bubble(body, '고쳤어요!', '#bbf7d0', .42), bK = bubble(body, '줄은 그대로!', '#fde047', .4);
  bIn.position.set(-.3, 3.0, 0); bM.position.set(X(W) + 1.3, BOTY - .55, .5); bF.position.set(X(W), 2.95, .3); bK.position.set(-.3, -.15, .5);

  function bodyAt(tb, ti) {
    body.scale.setScalar(.45 + .55 * ease(ti / .7)); bIn.visible = ti < 1.5;
    const fx = lerp(-4.2, X(W) - .2, seg(tb, .5, 2.0)) + 4 * seg(tb, 12.0, 13.2);
    friend.position.set(fx, 2.45 + .05 * Math.sin(tb * 3), .3); wobble(friend, tb, tb < 2 || tb > 12 ? 1.6 : .5);
    const lift = seg(tb, 2.0, 2.6) * (1 - seg(tb, 6.0, 6.6));
    const u1 = seg(tb, 3.6, 5.4), u2 = seg(tb, 8.4, 9.6);
    const wob = tb > 6.6 && tb < 8.4 ? .12 * Math.sin(tb * 25) : 0;
    for (let i = 0; i < 7; i++) { top.cars[i].position.set(X(i), TOPY + (i === W ? .45 * lift : 0), 0); bot.cars[i].position.set(X(i), BOTY, 0); }
    top.cars[W].scale.setScalar(Math.max(.001, 1 - u1)); newTop.scale.setScalar(Math.max(.001, u1)); newTop.position.copy(top.cars[W].position);
    bot.cars[W].scale.setScalar(Math.max(.001, 1 - u2)); newBot.scale.setScalar(Math.max(.001, u2)); newBot.position.copy(bot.cars[W].position);
    bot.cars[W].rotation.z = newBot.rotation.z = Math.PI + wob;
    // 연필(지우개 쪽)으로 쓱쓱
    const rub = tb > 3.0 && tb < 6.0;
    bPencil.visible = tb > 2.6 && tb < 6.1;
    pose(bPencil, X(W) + .15 * Math.sin(tb * 18) * (rub ? 1 : 0), TOPY + .45 * lift + .05, .3, .5 + Math.PI, .75);
    bS.visible = rub; bS.position.set(X(W) + 1.1, TOPY + 1.0, .4);
    bM.visible = tb > 6.6 && tb < 8.2;
    // 작은 수리 친구가 아래 짝꿍을 바꿔요
    const hin = seg(tb, 7.6, 8.2) * (1 - seg(tb, 9.8, 10.4));
    helper.visible = hin > .01; helper.position.set(X(W) + .1 * Math.sin(tb * 16) * (tb > 8.2 && tb < 9.8 ? 1 : 0), lerp(BOTY - 1.6, BOTY - .75, hin), .45);
    wobble(helper, tb, 1.5);
    ringR.visible = tb < 10; ringG.visible = tb >= 10;
    const rp = tb > 10 && tb < 10.6 ? 1 + .3 * Math.sin(Math.PI * (tb - 10) / .6) : 1; ringG.scale.setScalar(rp);
    bF.visible = tb > 10 && tb < 11.8; bK.visible = tb > 11.6;
  }

  const bubbles = [tb1, tb2, tb3, tb4, tb5, bIn, bS, bM, bF, bK];
  const draw = (t, ph) => {
    const showTale = ph === 1 || ph === 2 || (ph === 0 && t < 6);
    tale.visible = showTale; body.visible = !showTale;
    if (ph === 1) taleAt(t); else if (ph === 2) taleAt(t < 3 ? 0 : t + 1.5, t); else if (ph === 3) bodyAt(t, t);
    else if (t < 6) taleAt(t + 4.6); else bodyAt(t - 6 + 2.0, t - 6);
    if (ph === 2 && t < 3) { wrong.material.opacity = 1; wrong.visible = true; tb1.visible = false; }
    if (naming()) bubbles.forEach(b => b.visible = false);
  };
  const FRONT = [0, 1.3];
  draw.spots = {
    1: [['🔍 쓱쓱 지우개', [BX, BY, .1], 2.4, '틀린 글자 하나만 쓱쓱 지우고 다시 써요', FRONT, { loop: [5.2, 9.8], slow: .5 }],
        ['🔍 처음 쓴 글자', [BX, BY, .1], 2.4, '"곰"이라고 했는데 "공"이라고 썼어요', FRONT, { loop: [1.2, 3.2], slow: .5 }]],
    2: [['🔍 쓱쓱 지우개', [BX, BY, .1], 2.4, '지우개로 한 글자만 쓱쓱!', FRONT, { loop: [3.6, 8.4], slow: .5 }],
        ['🔍 가위는 안 돼', [BX + .6, BY, .3], 2.8, '가위로 오리면 공책이 망가져요', FRONT, { loop: [0.2, 3.0], slow: .5 }]],
    3: [['🔍 위 블록 바꾸기', [X(W), TOPY + .3, 0], 2.6, '빨간 세모 블록이 초록 동그라미로 바뀌어요', FRONT, { loop: [2.8, 6.4], slow: .5 }],
        ['🔍 아래 짝꿍', [X(W), BOTY, 0], 2.6, '짝꿍도 모양이 맞게 바뀌어요', FRONT, { loop: [6.4, 10.4], slow: .5 }]],
    0: [['🔍 쓱쓱 지우개', [BX, BY, .1], 2.4, '틀린 글자 하나만 쓱쓱', FRONT, { loop: [0.8, 5.0], slow: .5 }],
        ['🔍 블록 바꾸기', [X(W), TOPY, 0], 2.8, '줄은 자르지 않고 블록 하나만 바꿔요', FRONT, { loop: [7.0, 11.8], slow: .5 }]],
  };
  draw.cam = {
    2: [[3.3, 0], [10.2, -1]],
    3: [[2.0, 0], [6.4, 1], [10.6, -1]],
    0: [[0.5, 0], [5.4, -1], [7.0, 1], [12.5, -1]],
  };
  return draw;
};
