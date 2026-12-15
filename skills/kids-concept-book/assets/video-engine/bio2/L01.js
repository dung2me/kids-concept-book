// 2권 1. 염기 — 글자는 딱 네 개
LESSONS[0] = {
  scene: 'b2_bases', law: '글자는 딱 네 개', title: 'DNA 기차 칸의 네 글자',
  cam: [0, 1.0, 6.3], tgt: [0, 0, 0], fit: 1.2, T: 13,
  story: '1권에서 DNA는 꼬인 사다리였지요? 이번엔 사다리의 글자를 기차 칸으로 하나씩 봐요.',
  watch: [
    ['DNA 기차 칸에 쓰인 글자는 딱 네 가지예요. 순서를 바꾸면 다른 말이 돼요!', 9],
    ['짝꿍을 크게 봐요. A는 T랑 손 두 개로, G는 C랑 손 세 개로 잡아요.', 9, '🔍 「A·T 손잡기」를 누르면 손이 생기는 순간이 천천히 되풀이돼요'],
    ['짝이 아닌 글자가 오면? 손이 안 맞아서 툭 튕겨 나가요.', 9],
  ],
  q: '기차 칸 글자는 몇 가지였나요?',
  choices: [['4️⃣', '딱 네 가지예요!'], ['🔟', '열 가지나 있어요!'], ['💯', '백 가지도 넘어요!']], answer: 0,
  hint: '빨강, 노랑, 초록, 파랑 칸만 있었지요?',
  q2: '왜 A는 T하고만 손잡을까요?',
  choices2: [['🤝', '손 개수가 딱 맞아서!'], ['📏', 'A가 제일 키가 커서요!'], ['🎨', '색깔이 같은 편이라서!']], answer2: 0,
  hint2: 'A·T는 손 두 개, G·C는 손 세 개. 손이 딱 맞는 짝꿍끼리만 잡아요.',
  kid: '손 개수가 딱 맞아서!',
  name: { term: '염기', what: 'DNA 기차 칸에 쓰인 글자예요. A, T, G, C 딱 네 가지뿐이에요!' },
  habit: '블록 놀이가 끝나면 같은 색끼리 짝지어 정리해요.',
  adult: '어른용 · 염기(base): 아데닌(A)·티민(T)·구아닌(G)·사이토신(C). A–T는 수소 결합 2개, G–C는 3개로 상보적 염기쌍을 이룬다. 네 염기의 배열 순서가 유전 정보다.',
};

SCENES.b2_bases = (g) => {
  const S = 1.15, gap = CAR_GAP * S, Y = 1.0;
  const handGeo = new THREE.CylinderGeometry(.032, .032, 1, 8), handMat = emat('#fef08a', .9), flGeo = new THREE.SphereGeometry(.2, 16, 12);
  const mkHands = (parent, n, x) => Array.from({ length: n }, (_, k) => { const m = new THREE.Mesh(handGeo, handMat); m.position.set(x + (k - (n - 1) / 2) * .08, 0, 0); parent.add(m); return m; });
  const setHands = (hs, k) => hs.forEach(m => { m.visible = k > .01; m.scale.y = Math.max(.001, .44 * k); });
  const mkFlash = (parent, c = '#fff7ae') => { const m = new THREE.Mesh(flGeo, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false })); parent.add(m); return m; };
  const setFlash = (f, t, a, x, y = 0) => { const k = (t - a) / .5; f.visible = k > 0 && k < 1; if (f.visible) { f.position.set(x, y, 0); f.scale.setScalar(.5 + 2 * k); f.material.opacity = .8 * (1 - k); } };

  // ① 큰 움직임: 기차 칸 행진 → 자리 바꾸기
  const row = new THREE.Group(); row.position.y = .2; g.add(row);
  const seq1 = 'GATCCATG', perm = [5, 0, 7, 2, 6, 1, 4, 3];
  const slot = j => (j - 3.5) * gap;
  const rcars = [...seq1].map(ch => { const c = nucCar(ch, { s: S, letter: true }); row.add(c); return c; });
  const l4 = label('글자는 딱 네 가지!', .44, '#fde047'); l4.position.set(0, 1.4, 0);
  const lw = label('순서를 바꾸면 다른 말!', .44, '#fde047'); lw.position.set(0, 1.4, 0);
  row.add(l4, lw);
  const drawRow = t => {
    const m = seg(t, 0, 3), f = seg(t, 5.5, 7.5), s = Math.sin(f * Math.PI);
    rcars.forEach((c, i) => {
      const side = i % 2 ? 1 : -1;
      c.position.set(lerp(slot(i), slot(perm[i]), f) - 6.5 * (1 - m), (m < 1 ? .1 * Math.abs(Math.sin(t * 9 + i)) : 0) + .45 * s, side * .9 * s);
    });
    l4.visible = t > 3.2 && t < 5.4; lw.visible = t > 7.6;
  };

  // ② 작은 움직임: 짝꿍 손잡기 (A·T 손 2개, G·C 손 3개)
  const pairG = new THREE.Group(); g.add(pairG);
  const xa = -1.3, xg = 1.3;
  const tA = nucCar('A', { s: S, letter: true }), tG = nucCar('G', { s: S, letter: true }), bT = nucCar('T', { s: S, letter: true }), bC = nucCar('C', { s: S, letter: true });
  bT.rotation.z = bC.rotation.z = Math.PI;
  tA.position.set(xa, Y, 0); tG.position.set(xg, Y, 0);
  pairG.add(tA, tG, bT, bC);
  const hAT = mkHands(pairG, 2, xa), hGC = mkHands(pairG, 3, xg), fA = mkFlash(pairG), fG = mkFlash(pairG);
  const l2 = label('손 2개', .42, '#fde047'), l3 = label('손 3개', .42, '#fde047');
  l2.position.set(xa, -2.05, 0); l3.position.set(xg, -2.05, 0); pairG.add(l2, l3);
  const drawPair = t => {
    const a1 = .3, a2 = 3.3;
    bT.position.set(xa, lerp(-4.4, -Y, seg(t, a1, a1 + 1.5)), 0);
    bC.position.set(xg, lerp(-4.4, -Y, seg(t, a2, a2 + 1.5)), 0);
    setHands(hAT, seg(t, a1 + 1.5, a1 + 2)); setHands(hGC, seg(t, a2 + 1.5, a2 + 2));
    setFlash(fA, t, a1 + 1.5, xa); setFlash(fG, t, a2 + 1.5, xg);
    l2.visible = t > a1 + 2; l3.visible = t > a2 + 2;
  };

  // ③ 다른 경우: 짝이 아니면 툭 튕겨요
  const wG = new THREE.Group(); g.add(wG);
  const wA = nucCar('A', { s: S, letter: true }); wA.position.set(0, Y, 0); wG.add(wA);
  const cands = ['C', 'G', 'T'].map(ch => { const c = nucCar(ch, { s: S, letter: true }); c.rotation.z = Math.PI; wG.add(c); return c; });
  const hW = mkHands(wG, 2, 0), fW = mkFlash(wG), fNo = mkFlash(wG, '#fca5a5');
  const lNo = label('땡! 안 맞아요', .42, '#fca5a5'), lYes = label('딱! 짝꿍', .44, '#fde047');
  lNo.position.set(0, -2.25, 0); lYes.position.set(0, -2.25, 0); wG.add(lNo, lYes);
  const drawWrong = t => {
    const times = [.3, 3.2];
    cands.forEach((c, k) => {
      if (k < 2) {
        const a = times[k], come = seg(t, a, a + 1.2), back = seg(t, a + 2.2, a + 2.9);
        const sh = t > a + 1.2 && t < a + 2.2 ? .1 * Math.sin((t - a) * 32) * (a + 2.2 - t) : 0;
        c.visible = t > a && t < a + 2.9;
        c.position.set(sh, lerp(lerp(-4.4, -Y - .18, come), -4.6, back), 0);
      } else { const a = 6.1; c.visible = t > a; c.position.set(0, lerp(-4.4, -Y, seg(t, a, a + 1.1)), 0); }
    });
    setFlash(fNo, (t > 3) ? t - 2.9 : t, 1.5, 0, 0);
    setHands(hW, seg(t, 7.2, 7.7)); setFlash(fW, t, 7.2, 0);
    lNo.visible = (t > 1.5 && t < 2.7) || (t > 4.4 && t < 5.6); lYes.visible = t > 7.5;
  };

  const draw = (t, ph) => {
    const sum = ph === 0;
    row.visible = ph === 1 || (sum && t < 5); pairG.visible = ph === 2 || (sum && t >= 5); wG.visible = ph === 3;
    if (row.visible) drawRow(sum ? t * 1.75 : t);
    if (pairG.visible) drawPair(sum ? t - 5 : t);
    if (wG.visible) drawWrong(t);
    if (typeof mode !== 'undefined' && mode === 'name') hideAll(l4, lw); // 이름표와 겹치지 않게
  };
  const AT = [xa, 0, 0], GC = [xg, 0, 0];
  draw.spots = {
    1: [['🔍 글자 칸', rcars[1], 2.3, 'A·T·G·C 글자가 칸마다 하나씩 있어요'], ['🔍 자리 바꾸기', [0, .3, 0], 3.4, '칸들이 자리를 바꾸면 다른 말이 돼요', null, { loop: [5.2, 7.9], slow: .5 }]],
    2: [['🔍 A·T 손잡기', AT, 1.9, 'A와 T가 만나면 손 두 개가 쏙!', null, { loop: [.9, 2.8], slow: .5 }], ['🔍 G·C 손잡기', GC, 1.9, 'G와 C는 손 세 개로 꼭!', null, { loop: [3.9, 5.8], slow: .5 }]],
    3: [['🔍 안 맞는 짝', [0, -.1, 0], 2.1, '손이 안 맞아서 툭 튕겨 나가요', null, { loop: [1, 2.9], slow: .5 }], ['🔍 딱 맞는 짝', [0, 0, 0], 1.9, 'T가 오면 손 두 개로 착!', null, { loop: [6.6, 8.4], slow: .5 }]],
    0: [['🔍 A·T 손잡기', AT, 1.9, 'A와 T가 만나면 손 두 개!', null, { loop: [5.9, 7.8], slow: .5 }], ['🔍 G·C 손잡기', GC, 1.9, 'G와 C는 손 세 개!', null, { loop: [8.9, 10.8], slow: .5 }]],
  };
  draw.cam = { 2: [[1.0, 0], [3.4, 1], [6.6, -1]], 3: [[.9, 0], [5.4, -1], [6.4, 1], [8.7, -1]], 0: [[5.9, 0], [8.4, 1], [11.7, -1]] };
  return draw;
};
