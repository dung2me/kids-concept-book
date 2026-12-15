// ── 7세판 L01~L03 공통 소품 (K7A) ──
const K7A = {
  naming() { try { return mode === 'name'; } catch (e) { return false; } },
  pop(color = '#fde047', r = .2) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false })); m.renderOrder = 7; m.visible = false; return m; },
  popAt(m, k, p) { if (!(k > 0 && k < 1)) { m.visible = false; return; } m.visible = true; if (p) m.position.copy(p); m.scale.setScalar(.5 + 2.2 * k); m.material.opacity = .8 * (1 - k); },
  // 세포 방: 뒷벽만 보이는 분홍 방울 (앞은 가리지 않아요)
  cell(r = 3.4) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), new THREE.MeshStandardMaterial({ color: '#f9a8d4', transparent: true, opacity: .45, side: THREE.BackSide, depthWrite: false })); m.renderOrder = -1; return m; },
  // 퍼즐 모양: A ▼ 꽉 찬 세모, T ▽ 세모 테두리, G ● 꽉 찬 동그라미, C ○ 동그라미 테두리 (앞(+z)을 봐요)
  shape(base, r, c, d = .06) {
    let m;
    if (base === 'A') { m = mesh(new THREE.CylinderGeometry(r, r, d, 3), c); m.rotation.x = Math.PI / 2; }
    else if (base === 'G') { m = mesh(new THREE.CylinderGeometry(r * .85, r * .85, d, 28), c); m.rotation.x = Math.PI / 2; }
    else if (base === 'T') { m = mesh(new THREE.TorusGeometry(r * 1.05, r * .2, 6, 3), c); m.rotation.z = -Math.PI / 2; }
    else m = mesh(new THREE.TorusGeometry(r * .92, r * .2, 8, 28), c);
    return m;
  },
  // 글자 블록(장난감 정육면체 + 앞면 하얀 모양)
  block(base, w = .55) { const g = new THREE.Group(); g.add(box(w, w, w, BASE[base])); const e = K7A.shape(base, w * .3, '#ffffff', .03); e.position.z = w / 2 + .01; g.add(e); return g; },
  arc(a, b, k, h = .6) { return a.clone().lerp(b, k).add(V(0, h * Math.sin(Math.PI * k), 0)); },
  cheer(a, up, t) { a.userData.armR.rotation.z = up ? 2.4 + .2 * Math.sin(t * 8) : .25; a.userData.armL.rotation.z = up ? -2.4 - .2 * Math.sin(t * 8) : -.25; },
};

// 1. 글자 블록 (염기) — 보리 블록 → (바뀌는 장면) → 몸속 블록. 5장면
LESSONS[0] = {
  scene: 'k7_blocks', law: '네 가지 글자 블록', title: '보리의 네 가지 블록',
  cam: [-.3, 2.6, 7.4], tgt: [-.3, 1.0, 0], fit: 1.05, T: 19,
  story: '1권에서 DNA는 꼬인 사다리였지요? 오늘은 아기 곰 보리가 블록 놀이를 해요.',
  watch: [
    ['보리의 블록은 딱 네 가지예요. 순서만 바꾸면 집도 되고 배도 돼요!', 13],
    ['모양 맞추기! 빨간 세모는 노란 세모 구멍에, 초록 동그라미는 파란 동그라미 구멍에만 쏙!', 10, '🔍 「세모 쏙」을 누르면 톡! 튕기고 쏙! 들어가는 게 천천히 되풀이돼요.'],
    ['보리 블록을 아주 크게 보면… 몸속 블록으로 바뀌어요! 색도 모양도 똑같아요.', 10, '🔍 「바뀌는 순간」을 누르면 보리 블록이 몸속 블록으로 바뀌는 게 천천히 되풀이돼요.'],
    ['몸속 블록도 순서를 바꾸면 다른 말이 돼요. 집 만드는 법이 배 만드는 법으로!', 11, '🔍 「순서 바꾸기」를 누르면 블록이 자리를 바꾸는 게 천천히 되풀이돼요.'],
    ['몸속에서도 짝꿍 모양끼리만 쏙! 빨간 세모는 노란 세모 구멍에 쏙!', 12, '🔍 「첫 짝꿍」을 누르면 톡! 하고 쏙! 하는 순간을 크게 봐요.'],
  ],
  q: '보리 블록 순서를 바꾸니 무엇이 됐나요?',
  choices: [['⛵', '집이 배가 됐어요!'], ['💨', '블록이 다 사라졌어요!'], ['🎨', '블록 색이 다 바뀌었어요!']], answer: 0,
  hint: '같은 블록인데 자리만 바꿨더니 집이 다른 것이 됐어요.',
  q2: '몸속 빨간 세모 블록의 짝꿍은 누구예요?',
  choices2: [['🔺', '노란 세모 구멍!'], ['🔵', '파란 동그라미 구멍!'], ['🟢', '초록 동그라미 블록!']], answer2: 0,
  hint2: '보리 블록이랑 똑같아요. 세모는 세모 구멍에만 쏙 들어가요.',
  kid: '빨간 세모는 노란 세모 구멍에 쏙!',
  name: { kid: '글자 블록', term: '염기', what: 'DNA는 네 가지 블록으로 쓰여 있어요. 순서가 바뀌면 다른 말이 되고, 짝꿍 모양끼리만 쏙 맞아요!' },
  habit: '블록 놀이가 끝나면 같은 모양끼리 모아서 정리해요.',
  adult: '어른용 · 염기(base): DNA의 네 염기 A(아데닌)·T(티민)·G(구아닌)·C(사이토신). 상보적 염기쌍은 A–T(수소 결합 2개), G–C(3개)뿐이다. 그림: 빨강 ▼ A ↔ 노랑 ▽ T, 초록 ● G ↔ 파랑 ○ C (보리 블록과 몸속 블록의 색·모양을 똑같이 맞춤). 네 염기의 순서(염기 서열)가 유전 정보이고, 순서가 바뀌면 다른 단백질을 만드는 정보가 된다.',
};

SCENES.k7_blocks = (g) => {
  const S = new THREE.Group(), Bd = new THREE.Group(), M = new THREE.Group(), R = new THREE.Group(); g.add(S, Bd, M, R);
  S.add(floor(11, 4.6, '#fde7c4'));
  const bori = animal('bear', '#c68642', 1.1); S.add(bori);

  // ① 블록 놀이: 줄 → 집 → 배
  const P1 = new THREE.Group(); S.add(P1);
  const blocks = [...'ATGCTAGC'].map(b => { const k = K7A.block(b); P1.add(k); return k; });
  const row = blocks.map((_, i) => V(-1.5 + i * .6, .28, 0));
  const house = blocks.map((_, i) => V(.7 + ((i % 4) - 1.5) * .57, .28 + Math.floor(i / 4) * .57, 0));
  const boat = blocks.map((_, i) => i < 6 ? V(.7 + (i - 2.5) * .57, .28, 0) : V(.7, .85 + (i - 6) * .57, 0));
  const roof = mesh(new THREE.ConeGeometry(1.6, .95, 4), '#b45309', .7, 1.13 + .47, 0); roof.rotation.y = Math.PI / 4; P1.add(roof);
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 1.3); sh.lineTo(1.05, 0); sh.closePath();
  const sail = mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: '#fff7ed', side: THREE.DoubleSide }), .99, .62, 0); P1.add(sail);

  // ② 모양 맞추기 판
  const P2 = new THREE.Group(); S.add(P2);
  P2.add(box(2.6, .2, .8, '#a16207', .9, .1, 0), box(2.4, 1.1, .4, '#e9b872', .9, .75, 0));
  const holeT = K7A.shape('A', .27, '#6b4423', .02); holeT.position.set(.35, .78, .205);
  const holeC = K7A.shape('G', .3, '#6b4423', .02); holeC.position.set(1.45, .78, .205);
  const ringT = K7A.shape('T', .3, BASE.T, .06); ringT.position.set(.35, .78, .22);
  const ringC = K7A.shape('C', .3, BASE.C, .06); ringC.position.set(1.45, .78, .22);
  const pA = K7A.shape('A', .22, BASE.A, .26), pG = K7A.shape('G', .24, BASE.G, .26);
  P2.add(holeT, holeC, ringT, ringC, pA, pG);

  // ③ 바뀌는 장면 (다리): 바닥 위 보리 블록 4개 → 같은 자리에서 몸속 블록 4개로
  const mFloor = floor(11, 4.6, '#fde7c4'); M.add(mFloor);
  const mBori = animal('bear', '#c68642', 1.1); mBori.position.set(-2.6, 0, .5); mBori.rotation.y = .6; M.add(mBori);
  const mCell = K7A.cell(3.4); mCell.position.set(0, .8, 0); M.add(mCell);
  const MS = 'ATGC', mX = i => -.96 + i * .64;
  const mBlocks = [...MS].map((b, i) => { const k = K7A.block(b, .55); k.position.set(-1.65 + i * 1.1, .28, 0); M.add(k); return k; });
  const mCars = [...MS].map((b, i) => { const c = toyCar(b, { s: 1.25, face: true }); c.position.set(-1.65 + i * 1.1, .55, 0); M.add(c); return c; });
  const lEq1 = label('보리 블록', .4, '#fde047'), lEq2 = label('몸속 블록', .4, '#fde047'), lSame = label('색도 모양도 똑같아요!', .42, '#fde047');
  lEq1.position.set(0, 1.6, 0); lEq2.position.set(0, 2.2, 0); lSame.position.set(0, 2.2, 0); M.add(lEq1, lEq2, lSame);
  const mPop = K7A.pop(); M.add(mPop);
  function bridge(t) {
    const fade = seg(t, 1.8, 3.6), nm = K7A.naming();
    setOpacity(mFloor, 1 - fade); mFloor.visible = fade < .99;
    setOpacity(mBori, 1 - fade); mBori.visible = fade < .99; waddle(mBori, t, .2);
    mCell.visible = fade > .01; mCell.scale.setScalar(.4 + .6 * fade); mCell.material.opacity = .45 * fade;
    let lastI = -1, lastT = -9;
    mBlocks.forEach((b, i) => {
      const a = 3.6 + i * .55, k = seg(t, a, a + .5);  // 블록이 줄어들며 사라지고, 같은 자리에 몸속 블록이 나타나요
      setOpacity(b, 1 - k); b.visible = k < .99; b.scale.setScalar(1 - .35 * k);
      const c = mCars[i]; setOpacity(c, k); c.visible = k > .01;
      const j = seg(t, 6.4, 7.6), x0 = -1.65 + i * 1.1;
      b.position.set(x0, .28 + .27 * k, 0);
      c.position.set(lerp(x0, mX(i) * 1.25, j), .55 + .45 * j, 0); c.scale.setScalar(.75 + .25 * k);
      if (t >= a + .5) { lastI = i; lastT = a + .5; }
    });
    K7A.popAt(mPop, (t - lastT) / .5, lastI >= 0 ? mCars[lastI].position.clone().add(V(0, .1, .3)) : null);
    lEq1.visible = t < 3.4 && !nm; lEq2.visible = t > 4.6 && t < 7 && !nm; lSame.visible = t > 7.2 && !nm;
  }

  // ④ 몸속: 순서를 바꾸면 다른 말 (집 만드는 법 → 배 만드는 법)
  const rCell = K7A.cell(3.4); rCell.position.set(0, .8, 0); R.add(rCell);
  const RS = 'ATGCGA', rs = 1.2, rX = i => (i - 2.5) * TOY_GAP * rs;
  const ORD = [5, 2, 0, 4, 1, 3]; // 새 자리
  const rCars = [...RS].map(b => { const c = toyCar(b, { s: rs }); R.add(c); return c; });
  const iconH = new THREE.Group(); iconH.add(box(.5, .38, .4, '#fbbf24', 0, 0, 0)); const rf = mesh(new THREE.ConeGeometry(.42, .34, 4), '#b45309', 0, .36, 0); rf.rotation.y = Math.PI / 4; iconH.add(rf);
  const iconB = new THREE.Group(); const hull = box(.7, .18, .3, '#92400e', 0, 0, 0); iconB.add(hull); const sl = mesh(new THREE.ConeGeometry(.22, .45, 3), '#fff7ed', .02, .32, 0); iconB.add(sl);
  iconH.position.set(-1.9, 2.25, 0); iconB.position.set(-1.9, 2.25, 0); R.add(iconH, iconB);
  const lHow1 = label('집 만드는 법', .42, '#fde047'), lHow2 = label('배 만드는 법', .42, '#fde047');
  lHow1.position.set(.5, 2.25, 0); lHow2.position.set(.5, 2.25, 0); R.add(lHow1, lHow2);
  function reorder(t) {
    const k = seg(t, 3.5, 6.5), nm = K7A.naming();
    rCars.forEach((c, i) => {
      const d = i * .12, kk = seg(t, 3.5 + d, 5.8 + d);
      c.position.copy(K7A.arc(V(rX(i), .9, 0), V(rX(ORD[i]), .9, 0), kk, .9 + .25 * (i % 2)));
    });
    iconH.visible = k < .5; iconB.visible = k >= .5; const sc = 1 + .15 * Math.sin(t * 5); iconH.scale.setScalar(sc); iconB.scale.setScalar(sc);
    lHow1.visible = k < .5 && !nm; lHow2.visible = k >= .5 && !nm;
  }

  // ⑤ 몸속 짝꿍
  const cell = K7A.cell(3.4); cell.position.set(0, .8, 0); Bd.add(cell);
  const s = 1.25, seq = 'AGTCG', top = toyStrand(seq, { y: .95, s, face: true }); Bd.add(top.group);
  const yF = .95 - .745 * s, yB = -1.9;
  const bot = [...seq].map((b, i) => { const c = toyCar(PAIR[b], { s }); c.rotation.z = Math.PI; c.position.x = top.x(i); Bd.add(c); return c; });
  const wrong = toyCar('G', { s }); wrong.rotation.z = Math.PI; Bd.add(wrong);
  const meetP = i => V(top.x(i), .95 - .36 * s, 0);

  const lFour = label('블록은 딱 네 가지!', .42, '#fde047'); lFour.position.set(.5, 2.6, 0);
  const lHouse = label('집!', .6, '#fde047'); lHouse.position.set(.7, 2.75, 0);
  const lBoat = label('배!', .6, '#fde047'); lBoat.position.set(.7, 2.75, 0);
  const lTok = label('톡! 안 맞아요', .42, '#fecaca'), lSsok = label('쏙!', .55, '#fde047');
  const lPair = label('짝꿍끼리 쏙!', .46, '#fde047'); lPair.position.set(0, 2.6, 0);
  const labels = [lFour, lHouse, lBoat, lTok, lSsok, lPair];
  const pop = K7A.pop(); g.add(pop, ...labels);

  function build(t) {
    blocks.forEach((b, i) => {
      const d0 = .2 + i * .25, h0 = 3 + i * .15, b0 = 8.2 + i * .15;
      b.visible = t > d0;
      let p = row[i].clone().add(V(0, 3.5 * (1 - seg(t, d0, d0 + .5)), 0));
      if (t > h0) p = K7A.arc(row[i], house[i], seg(t, h0, h0 + .7), .8);
      if (t > b0) p = K7A.arc(house[i], boat[i], seg(t, b0, b0 + .7), .8);
      b.position.copy(p);
    });
    roof.visible = t > 5 && t < 8.2; roof.scale.setScalar(.01 + .99 * seg(t, 5, 5.4));
    sail.visible = t > 10; sail.scale.setScalar(.01 + .99 * seg(t, 10, 10.4));
    lFour.visible = t > .6 && t < 2.9; lHouse.visible = t > 5.3 && t < 8.1; lBoat.visible = t > 10.4;
  }
  const hand = V(-1.4, 1.0, .9), hand2 = V(-1.4, .62, .9);
  function sorter(t) {
    let p;
    if (t < 1.4) p = hand.clone().add(V(0, .05 * Math.sin(t * 4), 0));
    else if (t < 2.1) p = K7A.arc(hand, V(1.45, .78, .75), seg(t, 1.4, 2.1), .4);
    else if (t < 2.4) p = V(1.45, .78, lerp(.75, .5, seg(t, 2.1, 2.4)));
    else if (t < 3.2) p = K7A.arc(V(1.45, .78, .5), V(1.0, 1.15, 1.0), seg(t, 2.4, 3.1), .3);
    else if (t < 4.3) p = K7A.arc(V(1.0, 1.15, 1.0), V(.35, .78, .8), seg(t, 3.2, 4.3), .3);
    else p = V(.35, .78, lerp(.8, .22, seg(t, 4.3, 4.9)));
    if (t > 2.35 && t < 2.75) p.x += .06 * Math.sin(t * 60);
    pA.position.copy(p);
    let q;
    if (t < 5.6) q = hand2.clone();
    else if (t < 6.6) q = K7A.arc(hand2, V(1.45, .78, .8), seg(t, 5.6, 6.6), .5);
    else q = V(1.45, .78, lerp(.8, .22, seg(t, 6.6, 7.2)));
    pG.position.copy(q);
    K7A.popAt(pop, t < 6 ? (t - 4.9) / .5 : (t - 7.2) / .5, t < 6 ? V(.35, .78, .35) : V(1.45, .78, .35));
    lTok.visible = t > 2.3 && t < 3.6; lTok.position.set(1.45, 1.75, .4);
    lSsok.visible = (t > 4.9 && t < 5.9) || (t > 7.2 && t < 8.3); lSsok.position.set(t < 6.5 ? .35 : 1.45, 1.7, .4);
  }
  const arrT = i => i === 0 ? 3.9 : 5 + (i - 1) * 1.0;
  function body(t) {
    cell.scale.setScalar(.3 + .7 * seg(t, 0, .8));
    let wy = yB;
    if (t > 2.3 && t < 3.1) wy = lerp(yB, yF - .3, seg(t, 2.3, 3.0));
    else if (t >= 3.1) wy = lerp(yF - .3, yB, seg(t, 3.1, 3.8));
    wrong.visible = t > 2.2 && t < 3.85; wrong.position.set(top.x(0) + (t > 3.0 && t < 3.4 ? .06 * Math.sin(t * 60) : 0), wy, 0);
    lTok.visible = t > 3.0 && t < 3.9; lTok.position.set(top.x(0), -1.25, .3);
    let last = -1, lastT = -9;
    bot.forEach((c, i) => { const a = arrT(i); c.visible = t > a - .1; c.position.y = lerp(yB, yF, seg(t, a, a + .8)); if (t >= a + .8) { last = i; lastT = a + .8; } });
    K7A.popAt(pop, (t - lastT) / .5, last >= 0 ? meetP(last) : null);
    lSsok.visible = last >= 0 && t - lastT < .8 && t < 9.3; if (last >= 0) lSsok.position.copy(meetP(last)).add(V(0, -1.6, .3));
    lPair.visible = t > 9.3;
  }
  const BR = 8; // ph0: 앞 8초 = 바뀌는 장면, 뒤 = 몸속 짝꿍
  const draw = (t, ph) => {
    const which = ph === 0 ? (t < BR ? 'M' : 'B') : ph <= 2 ? 'S' : ph === 3 ? 'M' : ph === 4 ? 'R' : 'B';
    S.visible = which === 'S'; M.visible = which === 'M'; R.visible = which === 'R'; Bd.visible = which === 'B';
    P1.visible = ph === 1; P2.visible = ph === 2;
    labels.forEach(l => l.visible = false); pop.visible = false;
    if (ph === 1) { bori.position.set(-2.8, 0, .6); bori.rotation.y = .5; build(t); K7A.cheer(bori, (t > 5.4 && t < 8) || t > 10.6, t); waddle(bori, t, .25); }
    else if (ph === 2) { bori.position.set(-2.0, 0, .5); bori.rotation.y = .7; sorter(t); K7A.cheer(bori, t > 7.4, t); waddle(bori, t, .25); }
    else if (which === 'M') bridge(ph === 0 ? t * 1.1 : t);
    else if (which === 'R') reorder(t);
    else body(ph === 0 ? (t - BR) * 1.15 : t);
    if (K7A.naming()) labels.forEach(l => l.visible = false);
  };
  const mp = i => () => g.localToWorld(meetP(i).add(V(0, -.3, 0)));
  const morphS = ['🔍 바뀌는 순간', [-.2, .6, 0], 3.6, '보리 블록이 몸속 블록으로 바뀌어요. 색도 모양도 똑같아요!', null, { loop: [3.3, 6.4], slow: .5 }];
  draw.spots = {
    1: [['🔍 집 짓기', [.7, .9, 0], 3.8, '똑같은 블록으로 집을 지어요', null, { loop: [2.9, 6.6], slow: .5 }],
        ['🔍 배 만들기', [.7, .9, 0], 3.8, '순서를 바꾸니 배가 됐어요', null, { loop: [8.1, 11.4], slow: .5 }]],
    2: [['🔍 세모 쏙', [.9, .85, .4], 2.6, '동그라미 구멍엔 톡! 세모 구멍엔 쏙!', null, { loop: [1.3, 5.6], slow: .5 }],
        ['🔍 동그라미 쏙', [1.45, .8, .4], 2.0, '동그라미는 동그라미 구멍에 쏙!', null, { loop: [5.5, 7.8], slow: .5 }]],
    3: [morphS],
    4: [['🔍 순서 바꾸기', [0, 1.2, 0], 4.6, '같은 블록인데 자리만 바꾸면 다른 말!', null, { loop: [3.2, 7.2], slow: .5 }]],
    5: [['🔍 첫 짝꿍', mp(0), 3.0, '동그라미는 톡! 세모 구멍에 세모가 쏙!', null, { loop: [2.2, 5.0], slow: .5 }],
        ['🔍 동그라미 짝꿍', mp(1), 2.8, '초록 동그라미는 파란 동그라미 구멍에 쏙!', null, { loop: [4.9, 6.2], slow: .5 }]],
    0: [['🔍 바뀌는 순간', [-.2, .6, 0], 3.6, morphS[3], null, { loop: [3.0, 6.0], slow: .5 }],
        ['🔍 몸속 짝꿍', mp(0), 3.0, '몸속 블록도 짝꿍 모양끼리 쏙!', null, { loop: [9.8, 12.8], slow: .5 }]],
  };
  draw.cam = {
    2: [[1.2, 0], [5.4, 1], [8.0, -1]],
    3: [[3.0, 0], [7.4, -1]],
    4: [[3.3, 0], [7.6, -1]],
    5: [[2.2, 0], [4.9, 1], [6.4, -1]],
    0: [[2.8, 0], [6.8, -1], [10.0, 1], [15.5, -1]],
  };
  return draw;
};
