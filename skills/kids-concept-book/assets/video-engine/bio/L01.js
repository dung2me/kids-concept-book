// 1. 세포
LESSONS[0] = {
  scene: 'cellRoom', law: '아주 작은 방', title: '곰돌이 손바닥 속 작은 방',
  cam: [0, .5, 7.6], tgt: [0, 0, 0], fit: 1.35, T: 13,
  story: '곰돌이 손바닥을 돋보기로 크게, 더 크게 들여다봐요.',
  watch: [
    ['곰돌이 손을 크게, 더 크게! 작은 방이 빽빽하게 붙어 있어요.', 9, '🔍 「세포 하나」 돋보기로 방 하나를 크게 봐요!'],
    ['방 하나를 열어 보면 가운데에 또 작은 방이 있고, 그 안에 실이 돌돌!', 9, '🔍 「설계도 실」 돋보기를 누르면 가운데 방 속 실이 보여요!'],
    ['방 하나가 쭉 늘어나다가 둘로 똑! 이렇게 방이 늘어서 몸이 자라요.', 10, '🔍 「갈라지는 곳」을 누르고 🐢 느리게로 봐요!'],
  ],
  q: '곰돌이 손을 크게 보니 뭐가 보였나요?',
  choices: [['🧱', '작은 방이 빽빽!'], ['🌊', '물만 출렁출렁해요!'], ['🕳️', '텅 빈 구멍뿐이에요!']], answer: 0,
  hint: '돋보기로 크게 보니 동글동글한 방이 줄줄이 붙어 있었지요?',
  q2: '그런데 왜 손에서 방이 안 보였을까요?',
  choices2: [['🔬', '방이 너무 작아서!'], ['🙈', '방이 숨어 있어서요!'], ['🌙', '밤이라 깜깜해서요!']], answer2: 0,
  hint2: '아주아주 작아서 돋보기로 크게 해야 겨우 보여요.',
  kid: '방이 너무 작아서 안 보였어!',
  name: { term: '세포', what: '우리 몸을 만드는 아주 작은 방이에요. 몸에는 세포가 수십조 개나 있어요!' },
  habit: '골고루 먹고 밤에 푹 자요. 자는 동안 세포가 늘어나 몸이 자라요!',
  adult: '어른용 · 세포(cell): 생물의 구조·기능 단위. 사람 몸은 약 37조 개의 세포로 이루어진다. 진핵세포는 핵막 안에 DNA(염색질)를 두며, 체세포 분열(유사 분열)로 똑같은 세포 두 개가 된다.',
};

SCENES.cellRoom = (g, ctx) => {
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  // ── 곰돌이 손바닥 + 돋보기 ──
  const paw = new THREE.Group(), pawM = mat('#b7793f'), padM = mat('#f9a8d4');
  pawM.transparent = padM.transparent = true;
  const palm = mesh(new THREE.SphereGeometry(1.25, 28, 18), pawM); palm.scale.set(1, 1.05, .4); paw.add(palm);
  const pad = mesh(new THREE.SphereGeometry(.6, 20, 12), padM, 0, -.25, .45); pad.scale.set(1.15, .85, .25); paw.add(pad);
  [[-1, .95], [-.36, 1.35], [.36, 1.35], [1, .95]].forEach(([x, y]) => {
    const toe = mesh(new THREE.SphereGeometry(.42, 20, 12), pawM, x, y, 0); toe.scale.set(1, 1.1, .45);
    const tp = mesh(new THREE.SphereGeometry(.2, 14, 10), padM, x, y, .18); tp.scale.set(1, 1.1, .3); paw.add(toe, tp);
  });
  const mag = new THREE.Group();
  const rimM = mat('#475569'), glassM = tmat('#bfdbfe', .35), handM = mat('#7c2d12'); rimM.transparent = handM.transparent = true;
  const rim = mesh(new THREE.TorusGeometry(.75, .08, 10, 40), rimM), glass = mesh(new THREE.CircleGeometry(.75, 32), glassM);
  const handle = cyl(.08, .1, 1.2, handM, .95, -.95, 0); handle.rotation.z = Math.PI / 4;
  mag.add(rim, glass, handle); g.add(paw, mag);

  // ── 세포가 빽빽한 벽 ──
  const grid = new THREE.Group(), cellM = tmat('#fda4af', 1), hlM = tmat('#fb7185', 1), nucM = tmat('#7e22ce', 1);
  cellM.depthWrite = hlM.depthWrite = true;
  const cellG = new THREE.SphereGeometry(.5, 22, 14), nucG = new THREE.SphereGeometry(.16, 14, 10), cells = [];
  let hl = null, hlN = null;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const x = (c - 3) * 1.05 + (r % 2 ? .26 : -.26), y = (r - 2) * .9, isH = r === 2 && c === 3;
    const m = mesh(cellG, isH ? hlM : cellM, x, y, 0), n = mesh(nucG, nucM, x + .1 * (rnd() - .5), y + .08 * (rnd() - .5), .24);
    grid.add(m, n); cells.push({ m, n, ph: rnd() * 6 }); if (isH) { hl = m; hlN = n; }
  }
  g.add(grid);
  const lCells = label('세포가 빽빽!', .55, '#fde047'); lCells.position.set(0, 2.45, 0); g.add(lCells);

  // ── 세포 하나 크게 ──
  const big = new THREE.Group();
  const mem = mesh(new THREE.SphereGeometry(2, 40, 24), tmat('#fda4af', .28)); mem.scale.set(1.3, 1, 1);
  const nuc = new THREE.Group(), nm = mesh(new THREE.SphereGeometry(.8, 32, 20), tmat('#a855f7', .38)); nuc.add(nm);
  const pts = Array.from({ length: 28 }, () => V(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(.15 + .5 * rnd()));
  const tubeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 420, .035, 6, true), tubeM = emat('#e879f9', .45);
  const thread = mesh(tubeGeo, tubeM); nuc.add(thread);
  const beans = Array.from({ length: 6 }, (_, k) => { const b = mesh(new THREE.CapsuleGeometry(.12, .34, 4, 10), '#f59e0b'); big.add(b); return { b, a: k / 6 * Math.PI * 2, r: 1.45 + .25 * rnd(), z: (rnd() - .5) * 1.2 }; });
  big.add(mem, nuc); g.add(big);
  const lRoom = label('가운데 방', .48, '#fde047'), lThread = label('설계도 실', .48, '#f5d0fe');
  lRoom.position.set(0, 1.25, 0); lThread.position.set(0, -1.25, 1.2); big.add(lRoom, lThread);

  // ── 둘로 나뉘기 ──
  const divG = new THREE.Group(); divG.scale.setScalar(1.3); g.add(divG);
  const mkCell = () => {
    const c = new THREE.Group(), m = mesh(new THREE.SphereGeometry(1.2, 32, 20), tmat('#fda4af', .32));
    const n = new THREE.Group(), nb = mesh(new THREE.SphereGeometry(.45, 24, 14), tmat('#a855f7', .45)), d = mesh(tubeGeo, tubeM);
    d.scale.setScalar(.6); n.add(nb, d); c.add(m); divG.add(n); c.userData = { m, n, d }; return c;
  };
  const cA = mkCell(), cB = mkCell(); divG.add(cA, cB);
  const lTwo = label('하나가 둘로!', .44, '#fde047'), lSame = label('실도 똑같이 둘!', .36, '#f5d0fe');
  lTwo.position.set(0, 1.65, 0); lSame.position.set(0, -1.5, 0); divG.add(lTwo, lSame);

  const all = [paw, mag, grid, lCells, big, cA, cB, cA.userData.n, cB.userData.n, lTwo, lSame];

  const zoomPart = t => {
    showAll(paw, mag, grid);
    const z = seg(t, 2, 3.3);
    paw.visible = z < 1; paw.scale.setScalar(1 + 5 * z); paw.rotation.z = .08 * Math.sin(t * 2) * (1 - z);
    pawM.opacity = padM.opacity = 1 - z;
    const m = seg(t, 0, 1.6); mag.position.set(lerp(3.6, .1, m), lerp(-2.2, -.2, m), .9);
    mag.scale.setScalar(1 + 4 * z); rimM.opacity = handM.opacity = 1 - z; glassM.opacity = .35 * (1 - z); mag.visible = z < 1;
    const gk = seg(t, 2.2, 3.6); grid.visible = gk > 0; grid.scale.setScalar(lerp(.12, 1, gk));
    cellM.opacity = hlM.opacity = nucM.opacity = clamp(gk * 1.5, 0, 1);
    cells.forEach(o => o.m.scale.set(1 + .05 * Math.sin(t * 2.2 + o.ph), .88 - .05 * Math.sin(t * 2.2 + o.ph), .6));
    if (t > 4.5) hl.scale.multiplyScalar(1 + .1 * Math.sin((t - 4.5) * 5));
    lCells.visible = t > 4;
  };
  const bigPart = t => {
    big.visible = true; const k = seg(t, 0, 1.2); big.scale.setScalar(lerp(.3, 1.15, k));
    mem.scale.set(1.3 + .04 * Math.sin(t * 2), 1 - .04 * Math.sin(t * 2), 1);
    nm.material.opacity = t < 4.5 ? .38 + .2 * Math.max(0, Math.sin((t - 2) * 4)) * (t > 2 ? 1 : 0) : lerp(.38, .1, seg(t, 4.5, 5.5));
    tubeM.emissiveIntensity = t > 5 ? .45 + .4 * Math.sin(t * 5) : .45;
    thread.rotation.set(t * .3, t * .5, 0);
    beans.forEach((o, i) => { const a = o.a + t * .25; o.b.position.set(Math.cos(a) * o.r * 1.15, Math.sin(a) * o.r * .75, o.z); o.b.rotation.set(t + i, t * .7, i); });
    lRoom.visible = t > 2; lThread.visible = t > 5;
  };
  const divPart = t => {
    showAll(cA, cB, cA.userData.n, cB.userData.n);
    const sN = seg(t, 2, 3.6), sD = seg(t, 3.6, 7), d = 1.35 * sD, st = 1 + .15 * Math.sin(Math.PI * seg(t, .5, 3.6));
    [[cA, -1], [cB, 1]].forEach(([c, s]) => {
      c.position.set(s * d, 0, 0); c.scale.set(st - .12 * Math.sin(Math.PI * sD), 1 - .06 * Math.sin(Math.PI * sD), 1);
      const n = c.userData.n; n.position.set(s * lerp(.55 * sN, d, sD), 0, 0); c.userData.d.rotation.set(t * .4, t * .6 * s, 0);
      if (t > 7) c.userData.m.scale.setScalar(1 + .04 * Math.sin(t * 3 + s));
    });
    lSame.visible = t > 2.2 && t < 7; lTwo.visible = t > 6.5;
  };
  const draw = (t, ph) => {
    hideAll(...all);
    if (ph === 1) zoomPart(t);
    else if (ph === 2) bigPart(t);
    else if (ph === 3) divPart(t);
    else if (t < 4.6) zoomPart(t * 1.1); else divPart((t - 4.6) * 10 / 8.4);
  };
  const midA = () => divG.localToWorld(cA.position.clone().lerp(cB.position, .5));
  draw.spots = {
    1: [['🔍 세포 하나', hl, 2.2, '동글동글한 방 하나가 세포예요'], ['🔍 가운데 점', hlN, 1.2, '세포마다 가운데에 작은 방이 있어요']],
    2: [['🔍 가운데 방', nuc, 2.8, '세포 한가운데 있는 방이에요'], ['🔍 설계도 실', nuc, 2.1, '가운데 방 속에 실이 돌돌 감겨 있어요', [0, 1.4]]],
    3: [['🔍 갈라지는 곳', midA, 4.2, '가운데가 잘록해지며 둘로 나뉘어요'], ['🔍 새 방', cB, 3.2, '나뉜 방에도 실이 똑같이 들어 있어요']],
    0: [['🔍 갈라지는 곳', midA, 4.2]],
  };
  return draw;
};
