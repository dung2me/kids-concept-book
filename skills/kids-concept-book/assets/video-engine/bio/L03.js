// 3. 염기쌍
LESSONS[2] = {
  scene: 'basePairPuzzle', law: '짝꿍 글자 퍼즐', title: '아무나 손잡지 않는 글자들',
  cam: [0, .4, 7.6], tgt: [0, 0, 0], fit: 1.3, T: 13.5,
  story: 'DNA 사다리의 가로대는 글자 두 개가 손을 잡은 거예요. 아무 글자나 잡을 수 있을까요?',
  watch: [
    ['빨간 글자에게 초록 글자가 다가와요. 땡! 튕겨 나가요. 노란 글자는? 딱!', 10, '🔍 「맞붙는 곳」을 누르면 작은 손이 몇 개인지 보여요!'],
    ['초록 글자에게는 빨강이 오면 땡! 파랑이 오면 딱! 이번엔 손이 세 개예요.', 10, '🔍 「맞붙는 곳」에서 손을 세어 봐요. 하나, 둘, 셋!'],
    ['짝꿍 조각이 하나씩 날아와 철컥! 틀린 조각은 튕겨 나가고 사다리가 완성돼요.', 13.5, '🔍 「퍼즐 맞추는 곳」을 누르면 날아오는 조각을 따라가요!'],
  ],
  q: '빨간 글자에 딱 붙은 건 무슨 색이었나요?',
  choices: [['💛', '노랑이요!'], ['💚', '초록 글자요!'], ['❤️', '똑같은 빨강!']], answer: 0,
  hint: '초록이 왔을 때는 땡! 하고 튕겨 나갔지요?',
  q2: '왜 아무 글자나 붙지 않을까요?',
  choices2: [['🧩', '짝꿍만 꼭 맞아서!'], ['😠', '글자끼리 싸워서!'], ['🌀', '빙글빙글 돌아서 그래!']], answer2: 0,
  hint2: '퍼즐 조각처럼 모양과 손 개수가 맞는 짝꿍만 붙어요.',
  kid: '짝꿍끼리만 꼭 맞으니까!',
  name: { term: '염기쌍', what: '서로 꼭 맞는 짝꿍 글자 두 개예요. 빨강(A)은 노랑(T)과, 초록(G)은 파랑(C)과만 손잡아요!' },
  habit: '신발은 짝을 맞춰 가지런히 벗어 둬요. 짝이 맞아야 바로 신을 수 있어요!',
  adult: '어른용 · 염기쌍(base pair): 상보적 염기쌍 A–T(수소결합 2개), G–C(수소결합 3개). 퓨린과 피리미딘이 짝을 이루어 사다리 폭이 일정하다(왓슨–크릭, 1953). 한쪽 가닥 서열이 정해지면 다른 쪽도 정해진다.',
};

SCENES.basePairPuzzle = (g, ctx) => {
  const BG = { A: 2, T: 2, G: 3, C: 3 };
  const boxG = new THREE.BoxGeometry(.78, .34, .3), beadG = new THREE.SphereGeometry(.2, 18, 12), railG = new THREE.CylinderGeometry(.07, .07, .62, 10), handG = new THREE.SphereGeometry(.07, 10, 8);
  const handM = emat('#ffffff', .8);
  // 반쪽 조각: side -1 = 왼쪽(고정), +1 = 오른쪽(날아옴). 원점이 맞붙는 곳
  const half = (b, side, letter = true, rail = side < 0 ? '#a78bfa' : '#38bdf8') => {
    const h = new THREE.Group(), bm = emat(BASE[b], 0);
    const bx = new THREE.Mesh(boxG, bm); bx.position.x = side * .54;
    const bead = new THREE.Mesh(beadG, mat(rail)); bead.position.x = side * 1.05;
    const r = new THREE.Mesh(railG, mat(rail)); r.position.x = side * 1.05;
    const lb = label(b, .34, '#fff'); lb.position.set(side * .55, .42, 0);
    h.add(bx, bead, r); if (letter) h.add(lb); h.userData = { bm, base: b }; return h;
  };
  const hands = n => { const h = new THREE.Group(); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(handG, handM); m.position.y = (i - (n - 1) / 2) * .13; h.add(m); } return h; };

  // ── 장면 1·2: 큰 퍼즐 한 칸 ──
  const mkDuo = (a, wrong, right) => {
    const d = new THREE.Group(), A = half(a, -1), W = half(wrong, 1), Rt = half(right, 1), H = hands(BG[a]);
    d.add(A, W, Rt, H); d.scale.setScalar(1.75); g.add(d);
    const ding = label('땡!', .5, '#fca5a5'), click = label('딱!', .55, '#fde047'), pairL = label(a === 'A' ? '빨강·노랑 짝꿍!' : '초록·파랑 짝꿍!', .44, '#fde047');
    const xm = new THREE.Group(); { const m1 = box(.12, .7, .1, '#ef4444'), m2 = box(.12, .7, .1, '#ef4444'); m1.rotation.z = .8; m2.rotation.z = -.8; xm.add(m1, m2); }
    ding.position.set(0, 1.5, 0); click.position.set(0, 1.5, 0); pairL.position.set(0, -1.45, 0); xm.position.set(0, 0, .5);
    g.add(ding, click, pairL, xm);
    return { d, A, W, Rt, H, ding, click, pairL, xm };
  };
  const duo1 = mkDuo('A', 'G', 'T'), duo2 = mkDuo('G', 'A', 'C');
  const playDuo = (o, t) => {
    o.d.visible = true;
    // 틀린 조각: 0.4~2초 다가옴 → 2~3.3초 튕겨 나감
    const inW = seg(t, .4, 2), out = seg(t, 2, 3.3);
    o.W.visible = t < 3.3; o.W.position.set(lerp(2.4, .02, inW) + 2.6 * out, .6 * (1 - inW) + 1.2 * out, 0); o.W.rotation.z = -2.5 * out;
    o.A.position.x = t > 2 && t < 2.6 ? -.05 * Math.sin((t - 2) * 40) : 0;
    o.ding.visible = o.xm.visible = t > 2 && t < 3.2; o.xm.scale.setScalar(1 + .4 * seg(t, 2, 2.2));
    // 맞는 조각: 3.6~5.2초 다가옴 → 딱!
    const inR = seg(t, 3.6, 5.2);
    o.Rt.visible = t > 3.4; o.Rt.position.set(lerp(2.6, 0, inR), -.7 * (1 - inR), 0); o.Rt.rotation.z = .6 * (1 - inR);
    const on = t > 5.2;
    o.H.visible = on; o.H.scale.setScalar(on ? 1 + .6 * Math.exp(-(t - 5.2) * 4) : 1);
    const glow = on ? .5 * Math.exp(-(t - 5.2) * 1.5) + .12 : 0; o.A.userData.bm.emissiveIntensity = o.Rt.userData.bm.emissiveIntensity = glow;
    o.click.visible = t > 5.2 && t < 6.8; o.pairL.visible = t > 6.2;
    o.d.position.y = on ? .08 * Math.sin((t - 5.2) * 2.5) : 0;
  };

  // ── 장면 3: 사다리 조립 ──
  const seq = 'ATGCCGTA', rows = seq.length, yRow = i => 2.1 - i * .6;
  const lad = new THREE.Group(); lad.scale.setScalar(1.1); g.add(lad);
  const lefts = [], rights = [], hs = [], links = [], wrongs = {};
  const sch = []; let tc = .6;
  for (let i = 0; i < rows; i++) {
    const L = half(seq[i], -1, false), R = half(PAIR[seq[i]], 1, false), H = hands(BG[seq[i]]);
    L.position.y = yRow(i); lad.add(L, R, H); lefts.push(L); rights.push(R); hs.push(H);
    if (i === 2 || i === 5) { const W = half(i === 2 ? 'A' : 'T', 1, false); lad.add(W); wrongs[i] = { W, t: tc }; tc += 1.4; }
    sch.push(tc); tc += 1;
    if (i < rows - 1) { const k = rod(.07, '#38bdf8'); lad.add(k); links.push(k); }
    const k2 = rod(.07, '#a78bfa'); stick(k2, V(-1.05, yRow(i), 0), V(-1.05, yRow(Math.min(i + 1, rows - 1)), 0)); if (i < rows - 1) lad.add(k2);
  }
  const lDone = label('사다리 완성!', .48, '#fde047'), lDing3 = label('땡!', .45, '#fca5a5'); lDone.position.set(0, 2.75, 0); g.add(lDone, lDing3);
  let flying = V(1, 0, 0);
  const playLadder = (t, k = 1) => {
    lad.visible = true; lDing3.visible = false;
    for (let i = 0; i < rows; i++) {
      const R = rights[i], s = seg(t, sch[i], sch[i] + .8), side = i % 2 ? 1 : -1;
      R.visible = t > sch[i] - .1; R.position.set(lerp(3.6, 0, s), yRow(i) + side * 1.4 * (1 - s), 0); R.rotation.z = side * 1.2 * (1 - s);
      if (R.visible && s < 1) flying = R.position.clone();
      const on = t > sch[i] + .8; hs[i].visible = on; hs[i].position.y = yRow(i); hs[i].scale.setScalar(on ? 1 + .8 * Math.exp(-(t - sch[i] - .8) * 5) : 1);
      const glow = on ? .6 * Math.exp(-(t - sch[i] - .8) * 2) : 0; lefts[i].userData.bm.emissiveIntensity = R.userData.bm.emissiveIntensity = glow;
      const w = wrongs[i];
      if (w) {
        const a = seg(t, w.t, w.t + .6), o = seg(t, w.t + .6, w.t + 1.3);
        w.W.visible = t > w.t - .1 && t < w.t + 1.3; w.W.position.set(lerp(3.6, .02, a) + 3 * o, yRow(i) + 1.2 * o, 0); w.W.rotation.z = -2 * o;
        if (w.W.visible && o < 1) flying = w.W.position.clone();
        if (t > w.t + .6 && t < w.t + 1.2) { lDing3.visible = true; lDing3.position.set(.7, yRow(i) * 1.1 + .6, .5); lefts[i].position.x = -.05 * Math.sin((t - w.t) * 40); } else lefts[i].position.x = 0;
      }
      if (i < rows - 1) { const ok = t > sch[i] + .8 && t > sch[i + 1] + .8; links[i].visible = ok; if (ok) stick(links[i], V(1.05, yRow(i), 0), V(1.05, yRow(i + 1), 0)); }
    }
    const done = t > sch[rows - 1] + .9; lDone.visible = done;
    lad.rotation.y = done ? .5 * Math.sin((t - sch[rows - 1] - .9) * 1.5) : 0;
  };
  const draw = (t, ph) => {
    hideAll(duo1.d, duo1.ding, duo1.click, duo1.pairL, duo1.xm, duo2.d, duo2.ding, duo2.click, duo2.pairL, duo2.xm, lad, lDone, lDing3);
    if (ph === 1) playDuo(duo1, t);
    else if (ph === 2) playDuo(duo2, t);
    else playLadder(t);
  };
  draw.spots = {
    1: [['🔍 맞붙는 곳', [0, 0, 0], 3, '빨강과 노랑 사이에 작은 손이 두 개!']],
    2: [['🔍 맞붙는 곳', [0, 0, 0], 3, '초록과 파랑 사이에는 손이 세 개!']],
    3: [['🔍 퍼즐 맞추는 곳', () => lad.localToWorld(flying.clone()), 3, '날아오는 조각을 따라가요'], ['🔍 손 개수', [0, 1.5, 0], 2.4, '손이 둘인 짝, 셋인 짝이 있어요']],
    0: [['🔍 퍼즐 맞추는 곳', () => lad.localToWorld(flying.clone()), 3]],
  };
  return draw;
};
