// 9. 길 찾는 쪽지 (길잡이 RNA) — 7세판: 우체부 두리 → 몸속 가위 친구
LESSONS[8] = {
  scene: 'k7_guide', law: '주소 쪽지로 집 찾기', title: '우체부 두리의 주소 쪽지',
  cam: [0, 2.1, 7.6], tgt: [0, 1.05, 0], fit: 1.3, T: 16,
  story: '지난번엔 바둑이가 꼬마 가시공 사진을 앨범에 붙여 뒀지요? 오늘은 우체부 두리가 주소 쪽지를 들고 편지를 배달해요.',
  watch: [
    ['우체부 두리가 주소 쪽지를 들고 가요. 문패와 쪽지가 딱 맞는 집을 찾아요!', 17],
    ['쪽지와 문패를 하나씩 대 봐요. 하나라도 다르면 그냥 지나가요.', 14, '🔍 「문패 맞춰 보기」를 누르면 하나씩 대 보는 모습이 천천히 되풀이돼요.'],
    ['딱 맞는 집은 고칠 곳이에요. 우체통에 낡은 테이프가 붙어 있어서, 두리가 회색 가위로 싹둑 잘라요!', 9, '🔍 「싹둑 가위」를 누르면 테이프를 자르는 순간이 천천히 되풀이돼요'],
    ['쪽지를 크게 보면… 쪽지 모양이 블록으로, 노란 문패는 노란 반짝 문패로 바뀌어요!', 9, '🔍 「바뀌는 곳」을 누르면 쪽지가 블록으로 바뀌는 순간이 되풀이돼요'],
    ['몸속에서도 똑같아요! 가위 친구가 쪽지 블록을 하나씩 맞춰 보고, 노란 문패 옆 맞는 곳에서만 싹둑!', 16],
  ],
  q: '두리는 어느 집에 편지를 넣었나요?',
  choices: [['📮', '쪽지랑 딱 맞는 집!'], ['🏠', '제일 큰 집에 넣었어요'], ['🚪', '맨 처음 본 집이에요!']], answer: 0,
  hint: '두리는 쪽지와 문패를 하나씩 대 봤어요. 셋 다 O가 나온 집은 어디였나요?',
  q2: '몸속 가위 친구는 어디서 싹둑 했나요?',
  choices2: [['✂️', '노란 문패 옆 자리!'], ['🎲', '아무 데나 막 잘라요!'], ['🔚', '제일 끝 블록에서요!']], answer2: 0,
  hint2: '가위 친구도 두리처럼 노란 문패가 있고, 쪽지 블록이 모두 쏙 맞는 곳을 찾았어요.',
  kid: '쪽지랑 문패가 딱 맞아야 해!',
  name: { kid: '길 찾는 쪽지', term: '길잡이 RNA', what: '가위 친구가 들고 다니는 주소 쪽지예요. 쪽지와 딱 맞고 문패가 있는 곳만 찾아가요.' },
  habit: '편지나 택배를 보낼 때는 주소를 또박또박 바르게 써요.',
  adult: '어른용 · 길잡이 RNA(guide RNA, sgRNA): Cas9는 약 20염기의 가이드 서열과 상보적인 DNA 자리를 찾는다. 먼저 PAM(SpCas9는 NGG, 비유의 "문패")을 인식해야 결합을 시작하고, PAM 쪽부터 가이드가 한 염기씩 짝을 맞추며(R-loop) 끝까지 맞으면 두 가닥을 자른다(PAM 3염기 앞). 중간에 안 맞으면 떨어져 나간다. 비유: 우체부 = Cas9, 주소 쪽지 = 가이드 RNA. 그림에서는 3글자로 줄였다.',
};

SCENES.k7_guide = (g) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  // 키프레임 [[초, 값], ...] → [값, 움직이는 중?]
  const kf = (keys, t) => {
    if (t <= keys[0][0]) return [keys[0][1], false];
    for (let i = 1; i < keys.length; i++) { const [t1, v1] = keys[i], [t0, v0] = keys[i - 1]; if (t <= t1) return [lerp(v0, v1, ease((t - t0) / (t1 - t0))), v0 !== v1]; }
    return [keys[keys.length - 1][1], false];
  };
  const bubble = (txt, c = '#fde047', s = .4) => { const l = label(txt, s, c); l.visible = false; g.add(l); return l; };

  // ═════ 동화: 우체부 두리 ═════
  const tale = new THREE.Group(); g.add(tale);
  tale.add(floor(10, 4.2, '#bbf7d0'), box(10, .02, 1.1, '#f5deb3', 0, .01, .95));
  const sym = (k, c, s = .12) => k === 0 ? mesh(new THREE.ConeGeometry(s * 1.2, s * 2, 3), c) : k === 1 ? ball(s, c) : box(s * 1.6, s * 1.6, s * 1.6, c);
  const plateOf = (syms, col) => { const p = new THREE.Group(); p.add(box(1.05, .4, .06, col)); syms.forEach(([k, c], i) => { const m = sym(k, c); m.position.set((i - 1) * .32, 0, .09); p.add(m); }); return p; };
  // 쪽지 모양·색 = 몸속 쪽지 블록(G 초록 ●, A 빨강 ▼, T 노랑 ▽)과 같게
  const ADDR = [[1, '#22c55e'], [0, '#ef4444'], [0, '#facc15']];
  const HX = [-2.5, 0, 2.5], HC = ['#fca5a5', '#93c5fd', '#fcd34d'];
  HX.forEach((x, i) => {
    const h = new THREE.Group(); h.add(box(1.5, 1.3, 1.2, HC[i], 0, .65, 0));
    const roof = mesh(new THREE.ConeGeometry(1.2, .8, 4), '#b45309', 0, 1.7, 0); roof.rotation.y = Math.PI / 4;
    h.add(roof, box(.42, .66, .05, '#7c4a2d', 0, .33, .61)); h.position.set(x, 0, -.6); tale.add(h);
  });
  const plate1 = plateOf([ADDR[0], ADDR[1], [2, '#3b82f6']], '#fde047'), plate2 = plateOf(ADDR, '#fde047');
  plate1.position.set(0, 1.0, .04); plate2.position.set(2.5, 1.0, .04); tale.add(plate1, plate2);
  // 우체통
  const mbox = new THREE.Group(); mbox.add(cyl(.05, .05, .9, '#6b7280', 0, .45, 0), box(.42, .32, .36, '#ef4444', 0, 1.0, 0), box(.26, .03, .02, '#1f2937', 0, 1.06, .19));
  mbox.position.set(3.45, 0, .45); tale.add(mbox);
  // 두리(토끼 우체부) + 모자 + 쪽지 + 편지
  const rabbit = animal('rabbit', '#f5f5f4', .85); rabbit.userData.head.add(cyl(.2, .23, .1, '#2563eb', 0, .2, 0)); tale.add(rabbit);
  const note = plateOf(ADDR, '#ffffff'); tale.add(note);
  const letter = box(.32, .22, .03, '#fef9c3'); tale.add(letter);
  const dog = animal('dog', '#e7c08a', .8); tale.add(dog);
  const marks = [0, 1, 2].map(() => { const o = label('O', .3, '#22c55e'), x = label('X', .3, '#ef4444'); tale.add(o, x); return { o, x }; });
  const tb0 = bubble('문패가 없어요', '#fde047', .36), tb1 = bubble('아니에요!', '#fecaca'), tb2 = bubble('딱 맞아요!');
  [tb0, tb1, tb2].forEach(l => tale.attach(l));
  tb0.position.set(-2.5, 2.5, .4); tb1.position.set(0, 2.5, .4); tb2.position.set(2.5, 2.5, .4);
  const RX = [[0, -4.2], [1.4, -3.45], [2.8, -3.45], [3.8, -1.05], [8.6, -1.05], [9.8, 1.45], [17, 1.45]];
  function taleAt(tt) {
    const [rx, walking] = kf(RX, tt);
    rabbit.position.set(rx, 0, .95); rabbit.rotation.y = walking ? Math.PI / 2 : 0; waddle(rabbit, tt, walking ? 1 : 0);
    rabbit.userData.head.rotation.y = tt > 1.5 && tt < 2.7 ? .5 * Math.sin(tt * 10) : 0;
    tb0.visible = tt > 1.5 && tt < 2.9;
    const h = tt < 9 ? 1 : 2, a = h === 1 ? 4.0 : 10.0, hx = HX[h];
    const u = seg(tt, a, a + .6) * (1 - seg(tt, a + 3.4, a + 4.0));
    const hand = V(rx + .32, .62, 1.2), at = V(hx, .4, .22);
    note.position.copy(hand.clone().lerp(at, u)); note.scale.setScalar(lerp(.6, 1, u));
    note.rotation.z = h === 1 && tt > a + 2.3 && tt < a + 3.0 ? .15 * Math.sin(tt * 30) : 0;
    rabbit.userData.armR.rotation.z = -1.1 * Math.max(u, tt > 13.6 && tt < 14.6 ? 1 : 0);
    marks.forEach((m, i) => {
      const on = tt > a + .9 + .7 * i && tt < a + 3.6, bad = h === 1 && i === 2;
      m.o.visible = on && !bad; m.x.visible = on && bad;
      m.o.position.set(hx + (i - 1) * .32, .74, .55); m.x.position.copy(m.o.position);
    });
    tb1.visible = tt > 6.4 && tt < 8.4; tb2.visible = tt > 12.6 && tt < 16.6;
    // 편지 → 우체통
    const lf = seg(tt, 13.6, 14.6); letter.visible = tt > 13.6 && tt < 14.65;
    letter.position.set(lerp(rx + .35, 3.45, lf), lerp(.65, 1.06, lf) + .5 * Math.sin(Math.PI * lf), lerp(1.2, .7, lf));
    // 바둑이가 나와서 손 흔들기
    dog.visible = tt > 14.6; dog.position.set(2.5, 0, lerp(-.45, .45, seg(tt, 14.6, 15.2)));
    dog.userData.armR.rotation.z = -1.3 - .4 * Math.sin(tt * 8);
    rabbit.userData.armL.rotation.z = tt > 15.2 ? 1.3 + .4 * Math.sin(tt * 8) : 0;
  }

  // ═════ 몸속: 가위 친구와 쪽지 블록 ═════
  const body = new THREE.Group(); g.add(body);
  body.add(mesh(new THREE.CircleGeometry(4.4, 48), tmat('#fbcfe8', .5), 0, 1.0, -1.3), mesh(new THREE.TorusGeometry(4.4, .07, 8, 64), '#f9a8d4', 0, 1.0, -1.3));
  const S = .8, GAP = TOY_GAP * S, TOPY = 1.05, BOTY = TOPY - .74 * S;
  const SEQ = 'CGATCATGGGATGG', COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const top = toyStrand(SEQ, { s: S, y: TOPY }), bot = toyStrand([...SEQ].map(c => COMP[c]).join(''), { s: S, y: BOTY, flip: true });
  body.add(top.group, bot.group);
  const X = i => top.x(i), CUT = 10;
  const pam = [[7, 8], [12, 13]].map(([a, b]) => { const m = box(GAP * 2 - .04, 1.2, .55, tmat('#fde047', .3), (X(a) + X(b)) / 2, (TOPY + BOTY) / 2, 0); body.add(m); return m; });
  const friend = critter(.42, '#a78bfa', { eyeY: .5 }); body.add(friend);
  const noteCars = [...'GAT'].map(ch => { const c = toyCar(ch, { s: S }); body.add(c); return c; });
  const bladesG = new THREE.Group(), blA = box(.9, .07, .03, '#64748b'), blB = box(.9, .07, .03, '#64748b');
  bladesG.add(blA, blB); body.add(bladesG);
  const flash = ball(.25, emat('#ffffff', 1.5)); body.add(flash);
  const bm = [0, 1, 2].map(() => { const o = label('O', .3, '#22c55e'), x = label('X', .3, '#ef4444'); body.add(o, x); return { o, x }; });
  const bIn = bubble('몸속 세포 방으로 쏙!', '#fde047', .38), bA = bubble('문패가 없어요', '#fde047', .34), bP = bubble('문패!', '#fde047', .36),
    bB = bubble('아니에요!', '#fecaca', .38), bC = bubble('딱 맞아요!', '#fde047', .38), bD = bubble('싹둑!', '#fde047', .44);
  [bIn, bA, bP, bB, bC, bD].forEach(l => body.attach(l));
  bIn.position.set(0, 3.1, 0); bA.position.set(X(2), 3.05, .3);
  const FX = [[0, -5], [1.0, X(2)], [2.4, X(2)], [3.4, X(5)], [8.8, X(5)], [9.6, X(10)], [16, X(10)]];
  function bodyAt(tb, ti) {
    body.scale.setScalar(.45 + .55 * ease(ti / .7)); bIn.visible = ti < 1.5;
    const [fx, moving] = kf(FX, tb);
    friend.position.set(fx, 2.3 + .05 * Math.sin(tb * 3), .3); wobble(friend, tb, moving ? 1.6 : .5);
    bA.visible = tb > 1.0 && tb < 2.6;
    const site = tb < 9.2 ? 1 : 2, a = site === 1 ? 3.4 : 9.6, i0 = site === 1 ? 4 : 9;
    const upT = site === 1 ? a + 4.0 : a + 4.8;
    const open = seg(tb, a + .5, a + 1.0) * (1 - seg(tb, upT + .2, upT + .7));
    const d = seg(tb, a + 1.0, a + 1.5) * (1 - seg(tb, upT, upT + .6));
    const sp = .35 * seg(tb, 13.9, 14.7);
    pam.forEach((p, k) => { const glow = k === site - 1 && tb > a - .2 && tb < upT + .6; p.material.opacity = glow ? .4 + .25 * Math.sin(tb * 8) : .25; p.position.x = (X(k ? 12 : 7) + X(k ? 13 : 8)) / 2 + (k ? sp : 0); });
    bP.visible = tb > a && tb < a + 1.3; bP.position.set(site === 1 ? (X(7) + X(8)) / 2 : (X(12) + X(13)) / 2, TOPY + .95, .4);
    for (let i = 0; i < SEQ.length; i++) {
      const lift = i >= i0 && i < i0 + 3 ? open : 0, dx = i <= CUT ? -sp : sp;
      top.cars[i].position.set(X(i) + dx, TOPY + .55 * lift, -.95 * lift); if (i >= 4 && i < 12) setOpacity(top.cars[i], 1 - .55 * lift);
      bot.cars[i].position.set(X(i) + dx, BOTY, 0);
    }
    noteCars.forEach((c, k) => {
      const o = 2 - k, td = a + 1.6 + .6 * o, bad = site === 1 && k === 0;
      const drop = bad ? Math.max(0, Math.sin(Math.PI * clamp((tb - td) / .5, 0, 1))) * .6 : seg(tb, td, td + .25);
      const P0 = V(fx + (k - 1) * GAP, 1.62, .35), P1 = V(X(i0 + k) + (i0 + k <= CUT ? -sp : sp), TOPY + .3, 0);
      c.position.copy(P0.lerp(P1, d)); c.position.y -= .3 * drop * d;
      c.rotation.z = bad && tb > td + .4 && tb < td + 1.1 ? .25 * Math.sin(tb * 30) : 0;
      const on = d > .9 && tb > td + .25 && tb < upT;
      bm[k].o.visible = on && !bad; bm[k].x.visible = on && bad;
      bm[k].o.position.set(X(i0 + k), TOPY + .62, .55); bm[k].x.position.copy(bm[k].o.position);
    });
    bB.visible = site === 1 && tb > 6.6 && tb < 8.4; bB.position.set(X(5), 3.05, .3);
    bC.visible = site === 2 && tb > 12.6 && tb < 13.5; bC.position.set(X(10), 3.05, .3);
    // 싹둑
    const cutX = X(CUT) + GAP / 2, ang = .55 * (1 - seg(tb, 13.3, 13.65));
    bladesG.visible = tb > 12.9 && tb < 14.3; bladesG.position.set(cutX, (TOPY + BOTY) / 2, .55);
    blA.rotation.z = Math.PI / 2 + ang; blB.rotation.z = Math.PI / 2 - ang;
    const fl = tb > 13.6 && tb < 14.0 ? Math.sin(Math.PI * (tb - 13.6) / .4) : 0;
    flash.visible = fl > 0; flash.position.set(cutX, (TOPY + BOTY) / 2, .5); flash.scale.setScalar(.15 + .75 * fl);
    bD.visible = tb > 13.6 && tb < 15.6; bD.position.set(cutX, BOTY - .6, .6);
  }

  // ═════ 장면 3: 고칠 곳 — 낡은 테이프를 회색 가위로 싹둑 ═════
  const MB = V(3.45, 1.0, .64);
  const tapeA = box(.5, .07, .02, '#94a3b8'), tapeB = box(.5, .07, .02, '#94a3b8'); tale.add(tapeA, tapeB);
  const sc = new THREE.Group(), scA = box(.6, .06, .03, '#64748b'), scB = box(.6, .06, .03, '#64748b'); sc.add(scA, scB, ball(.06, '#a78bfa')); tale.add(sc);
  const tFlash = ball(.18, emat('#ffffff', 1.5)); tale.add(tFlash);
  const fOld = bubble('낡은 테이프', '#e5e7eb', .34), fCut = bubble('싹둑!', '#fde047', .44), fIn = bubble('편지 쏙!', '#fde047', .4);
  [fOld, fCut, fIn].forEach(l => tale.attach(l)); fOld.position.set(3.45, 1.75, .7); fCut.position.set(3.45, 1.75, .7); fIn.position.set(3.0, 2.2, .7);
  function fixAt(t) {
    taleAt(12.9); tb2.visible = false; dog.visible = false;
    const cut = seg(t, 3.2, 3.5), fall = seg(t, 3.5, 4.6);
    [[tapeA, .55], [tapeB, -.55]].forEach(([m, a], j) => {
      m.visible = t < 4.8; m.rotation.z = a + (j ? -1 : 1) * 1.2 * fall;
      m.position.set(MB.x + (j ? .25 : -.25) * fall, MB.y - 1.0 * fall * fall, MB.z + .05 * fall);
    });
    const sp = lerp(-.6, 0, seg(t, .8, 2.6)), ang = .5 * (1 - cut) + (t > 3.5 ? .5 * seg(t, 3.6, 4.2) : 0);
    sc.visible = t > .6 && t < 5.2; sc.position.set(MB.x + .62 + sp * -1 - .62 * seg(t, .8, 2.6), MB.y, MB.z + .12); sc.position.x = lerp(2.6, MB.x + .1, seg(t, .8, 2.6));
    scA.rotation.z = ang; scB.rotation.z = -ang;
    const fl = t > 3.4 && t < 3.8 ? Math.sin(Math.PI * (t - 3.4) / .4) : 0; tFlash.visible = fl > 0; tFlash.position.copy(MB).add(V(0, 0, .1)); tFlash.scale.setScalar(.2 + .8 * fl);
    fOld.visible = t > .4 && t < 3.2; fCut.visible = t > 3.4 && t < 5.2;
    const lf = seg(t, 5.6, 6.6); letter.visible = t > 5.6 && t < 6.65;
    letter.position.set(lerp(1.8, 3.45, lf), lerp(.65, 1.06, lf) + .5 * Math.sin(Math.PI * lf), lerp(1.2, .7, lf));
    fIn.visible = t > 6.6;
    dog.visible = t > 6.8; dog.position.set(2.5, 0, lerp(-.45, .45, seg(t, 6.8, 7.4))); dog.userData.armR.rotation.z = -1.3 - .4 * Math.sin(t * 8);
    rabbit.userData.armR.rotation.z = t > .8 && t < 4.4 ? -1.2 : 0;
  }
  const hideFix = () => { hideAll(tapeA, tapeB, sc, tFlash, fOld, fCut, fIn); };

  // ═════ 장면 4: 다리 — 쪽지 → 쪽지 블록, 노란 문패 → 노란 반짝 문패 ═════
  const BRG = new THREE.Group(); g.add(BRG); BRG.scale.setScalar(1.5); BRG.position.y = -1.35;
  BRG.add(floor(10, 4.2, '#bbf7d0'));
  const bNote = plateOf(ADDR, '#ffffff'), bPlate = plateOf(ADDR, '#fde047'); bNote.scale.setScalar(1.6); bPlate.scale.setScalar(1.6);
  bNote.position.set(0, 2.25, 0); bPlate.position.set(0, .95, 0); BRG.add(bNote, bPlate);
  const bCars = [...'GAT'].map(ch => { const c = toyCar(ch, { s: S }); BRG.add(c); return c; });
  const bPam = box(GAP * 3 + .1, 1.0, .5, tmat('#fde047', .35), 0, .95, 0); BRG.add(bPam);
  const bLs = [label('주소 쪽지 → 쪽지 블록', .36, '#fde047'), label('노란 문패 → 노란 반짝 문패', .36, '#fde047')];
  bLs[0].position.set(0, 3.1, 0); bLs[1].position.set(0, .3, .5); BRG.add(...bLs);
  function bridgeAt(t) {
    const k = seg(t, 1.6, 4.8), nm = naming();
    bNote.visible = bPlate.visible = k < .99; setOpacity(bNote, 1 - k); setOpacity(bPlate, 1 - k);
    bCars.forEach((c, i) => { c.visible = k > .01; setOpacity(c, k); c.position.set(lerp((i - 1) * .32 * 1.6, (i - 1) * GAP, k), 2.25 + .1 * k, 0); c.scale.setScalar(t > 6 ? pulse(t) : 1); });
    bPam.visible = k > .01; bPam.material.opacity = .35 * k + (t > 6 ? .2 * Math.sin(t * 8) : 0);
    bLs[0].visible = t > .6 && !nm; bLs[1].visible = t > 2.4 && !nm;
  }

  const bubbles = [tb0, tb1, tb2, bIn, bA, bP, bB, bC, bD, fOld, fCut, fIn];
  const draw = (t, ph) => {
    const showTale = ph === 1 || ph === 2 || ph === 3, showBr = ph === 4 || (ph === 0 && t < 7);
    tale.visible = showTale; BRG.visible = showBr; body.visible = !showTale && !showBr;
    hideFix();
    if (ph === 1) taleAt(t); else if (ph === 2) taleAt(t + 3); else if (ph === 3) fixAt(t);
    else if (ph === 4) bridgeAt(t); else if (ph === 5) bodyAt(t, t);
    else if (t < 7) bridgeAt(t + 1); else bodyAt(t - 7 + 9.4, t - 7 + 1);
    if (naming()) bubbles.forEach(b => b.visible = false);
  };
  const FRONT = [0, 1.25];
  draw.spots = {
    1: [['🔍 문패 맞춰 보기', [0, .72, .2], 2.6, '쪽지와 문패를 하나씩 대 봐요. 하나라도 다르면 X!', FRONT, { loop: [4.0, 8.2], slow: .5 }],
        ['🔍 편지 쏙', [3.0, 1.0, .4], 3.0, '딱 맞는 집 우체통에 편지가 쏙!', FRONT, { loop: [13.2, 15.8], slow: .5 }]],
    2: [['🔍 문패 맞춰 보기', [0, .72, .2], 2.6, '쪽지와 문패를 하나씩 대 봐요', FRONT, { loop: [1.0, 5.2], slow: .5 }],
        ['🔍 딱 맞는 집', [2.5, .72, .2], 2.6, '셋 다 O! 딱 맞는 집이에요', FRONT, { loop: [7.0, 10.6], slow: .5 }],
        ['🔍 편지 쏙', [3.0, 1.0, .4], 3.0, '우체통에 편지가 쏙!', FRONT, { loop: [10.4, 12.8], slow: .5 }]],
    3: [['🔍 싹둑 가위', [3.45, 1.0, .6], 2.4, '낡은 테이프를 회색 가위로 싹둑!', FRONT, { loop: [2.4, 4.8], slow: .5 }]],
    4: [['🔍 바뀌는 곳', [0, 1.05, 0], 3.6, '쪽지 모양이 같은 색 블록으로 바뀌어요', FRONT, { loop: [1.2, 5.2], slow: .5 }]],
    5: [['🔍 안 맞는 자리', [X(5), TOPY - .1, 0], 2.8, '쪽지 블록 하나가 안 맞아서 톡 튕겨요', FRONT, { loop: [4.3, 8.2], slow: .5 }],
        ['🔍 싹둑 자리', [X(10) + .2, TOPY - .1, 0], 2.8, '노란 문패도 있고 셋 다 쏙! 그래서 싹둑', FRONT, { loop: [10.5, 14.8], slow: .5 }]],
    0: [['🔍 바뀌는 곳', [0, 1.05, 0], 3.6, '쪽지 → 쪽지 블록, 노란 문패 → 반짝 문패', FRONT, { loop: [.4, 4.2], slow: .5 }],
        ['🔍 싹둑 자리', [X(10) + .2, TOPY - .1, 0], 2.8, '쪽지가 쏙 맞고 노란 문패가 있는 곳에서 싹둑', FRONT, { loop: [9.6, 12.4], slow: .5 }]],
  };
  draw.cam = {
    2: [[1.2, 0], [5.4, -1], [7.2, 1], [11.0, 2], [12.9, -1]],
    3: [[2.0, 0], [7.4, -1]],
    4: [[1.0, 0], [6.4, -1]],
    5: [[3.9, 0], [8.6, -1], [10.0, 1], [15.2, -1]],
    0: [[.6, 0], [5.0, -1], [8.0, 1], [12.0, -1]],
  };
  return draw;
};
