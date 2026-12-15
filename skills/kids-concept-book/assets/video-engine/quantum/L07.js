// 7. 규소 — 땅속의 원자: 지구 단면 → 모래알 속 규소+산소 그물 → 가운데 철
LESSONS[6] = {
  scene: 'earthAtoms', law: '땅속의 원자', title: '지구를 반으로 쪼개 보면',
  cam: [0, 1.2, 9.5], tgt: [0, 0, 0], fit: 1.3, T: 14,
  story: '우리가 밟고 서 있는 땅속은 어떻게 생겼을까요? 지구를 반으로 쪼개 봐요!',
  watch: [
    ['지구를 반으로 열면 층층이! 얇은 껍질, 뜨거운 돌, 가운데 핵이 있어요.', 8, '🔍 「땅 껍질」을 눌러 봐요. 사과 껍질처럼 얇아요!'],
    ['모래알을 아주 크게 보면, 규소 친구 하나가 산소 넷과 꽉 손잡고 있어요.', 10.5, '🔍 「규소 친구」를 누르면 손잡은 모습이 크게 보여요!'],
    ['지구 한가운데는 철 원자가 빽빽해요. 너무 뜨거워서 부르르 떨어요.', 7, '🔍 「철 원자」를 눌러 떨고 있는 모습을 봐요!'],
  ],
  q: '땅 껍질의 돌과 모래는 뭐로 되어 있나요?',
  choices: [['🪨', '산소랑 규소예요!'], ['🍫', '초콜릿 가루로 돼요!'], ['💧', '물방울만 가득해요!']], answer: 0,
  hint: '모래알을 크게 봤을 때 빨간 산소와 갈색 규소가 보였지요?',
  q2: '모래알이 단단한 까닭은 뭘까요?',
  choices2: [['🤝', '원자가 꽉 손잡아서!'], ['❄️', '꽁꽁 얼어 있어서!'], ['🧲', '자석이 붙잡고 있어서!']], answer2: 0,
  hint2: '규소 하나가 산소 넷과 손잡고, 그 산소가 또 옆 규소와 손잡아 그물이 돼요.',
  kid: '원자가 꽉 손잡아서!',
  name: { term: '규소', what: '모래와 돌 속에 아주 많은 원자예요. 산소랑 꽉 손잡고 단단한 모래알을 만들어요!' },
  habit: '놀이터 모래는 친구 쪽으로 던지지 않아요. 놀고 나면 손을 꼭 씻어요!',
  adult: '어른용 · 지각 질량의 약 46%는 산소, 약 28%는 규소(Si). 석영(SiO₂)은 규소 1개가 산소 4개와 결합한 사면체가 산소를 공유하며 그물처럼 이어진 결정이다(그림은 평면으로 단순화). 지구 핵은 주로 철·니켈이며 내핵은 약 5000 °C 이상.',
};

SCENES.earthAtoms = (g, ctx) => {
  let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  // ── 지구 (뒤 반쪽 + 단면, 앞 반쪽은 뚜껑처럼 열려요) ──
  const R = 2, earth = new THREE.Group(); g.add(earth);
  const back = new THREE.Group(), lid = new THREE.Group(); earth.add(back, lid);
  back.add(mesh(new THREE.SphereGeometry(R, 40, 20, Math.PI, Math.PI), new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: .5, side: THREE.DoubleSide })));
  const lidMat = new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: .5, side: THREE.DoubleSide, transparent: true }), lidGreen = new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: .6, transparent: true });
  lid.add(mesh(new THREE.SphereGeometry(R, 40, 20, 0, Math.PI), lidMat));
  for (let i = 0; i < 12; i++) {
    const n = V(rnd() * 2 - 1, rnd() * 1.6 - .8, rnd() * 2 - 1).normalize(); if (Math.abs(n.z) < .35) continue;
    const pt = mesh(new THREE.SphereGeometry(.5, 16, 10), n.z > 0 ? lidGreen : mat('#22c55e')); pt.position.copy(n).multiplyScalar(R * .96); pt.lookAt(n.clone().multiplyScalar(9)); pt.scale.set(1, 1, .22);
    (n.z > 0 ? lid : back).add(pt);
  }
  const LAY = [[0, .55, '#fde047'], [.55, 1.05, '#f59e0b'], [1.05, 1.85, '#ea580c'], [1.85, 2, '#7c4a1e']];
  const coreDisc = LAY.map(([a, b, c]) => { const m = mesh(a ? new THREE.RingGeometry(a, b, 64) : new THREE.CircleGeometry(b, 48), new THREE.MeshStandardMaterial({ color: c, roughness: .7, emissive: c, emissiveIntensity: a < 1 ? .35 : .12, side: THREE.DoubleSide })); m.position.z = .01; back.add(m); return m; });
  const LT = [['껍질 (땅)', 1.75, [1.24, 1.5], '#fde68a'], ['뜨거운 돌', .55, [1.42, .4], '#fed7aa'], ['핵 (철)', -.75, [.32, -.2], '#fef08a']];
  const etags = LT.map(([s, y, [px, py], c]) => { const l = label(s, .42, c); l.position.set(3.55, y, .1); const ln = line([V(2.75, y, .05), V(px, py, .05)], '#1e293b'); g.add(l, ln); return [l, ln]; });
  const lCut = label('반으로 쩍!', .5, '#fde047'); lCut.position.set(0, 3.1, 0); g.add(lCut);
  const earthScene = t => {
    earth.visible = true; earth.position.set(0, 0, 0); earth.scale.setScalar(1);
    earth.rotation.y = 2 * Math.PI * seg(t, 0, 2.2);
    const o = seg(t, 2.4, 3.8); lid.visible = o < 1; lid.position.set(0, 4 * o, 2.2 * o); lid.rotation.x = -.8 * o; lidMat.opacity = lidGreen.opacity = 1 - o;
    lCut.visible = t > 2.3 && t < 4.2;
    etags.forEach((a, i) => a.forEach(x => x.visible = t > 4 + i * .7));
    coreDisc[0].material.emissiveIntensity = .35 + .25 * Math.sin(t * 4);
  };
  // ── 모래알 → 규소·산소 그물 ──
  const sand = new THREE.Group(); g.add(sand);
  const sandMat = new THREE.MeshStandardMaterial({ color: '#e7c08d', roughness: .9, transparent: true });
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = rnd() * 2.6; const s = mesh(new THREE.SphereGeometry(.12 + .08 * rnd(), 8, 6), sandMat); s.position.set(r * Math.cos(a), -1.9 + (2.6 - r) * .25 * rnd(), r * Math.sin(a) * .5); sand.add(s); }
  const crys = new THREE.Group(), cMat = tmat('#e0f2fe', .6); cMat.emissive = new THREE.Color('#bae6fd'); cMat.emissiveIntensity = .3;
  crys.add(mesh(new THREE.CylinderGeometry(.55, .55, 1.4, 6), cMat, 0, 0, 0), mesh(new THREE.ConeGeometry(.55, .6, 6), cMat, 0, 1, 0));
  crys.position.set(0, -1.2, 0); sand.add(crys); sand.scale.setScalar(1.5); sand.position.y = .8;
  const lSand = label('모래알 하나를 크게!', .42, '#fde68a'); lSand.position.set(0, 1.4, 0); g.add(lSand);
  const NET = [], BONDS = [], S = 1.62;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) NET.push({ el: 'Si', L: V((c - 1.5) * S, (r - 1) * S, 0), id: `s${r}${c}` });
  const siIdx = (r, c) => r * 4 + c;
  for (let r = 0; r < 3; r++) for (let c = 0; c <= 4; c++) { const i = NET.push({ el: 'O', L: V((c - 2) * S, (r - 1) * S, (c + r) % 2 ? .28 : -.28) }) - 1; if (c > 0) BONDS.push([i, siIdx(r, c - 1)]); if (c < 4) BONDS.push([i, siIdx(r, c)]); }
  for (let c = 0; c < 4; c++) for (let r = 0; r <= 3; r++) { const i = NET.push({ el: 'O', L: V((c - 1.5) * S, (r - 1.5) * S, (c + r) % 2 ? -.28 : .28) }) - 1; if (r > 0) BONDS.push([i, siIdx(r - 1, c)]); if (r < 3) BONDS.push([i, siIdx(r, c)]); }
  const net = new THREE.Group(); g.add(net);
  NET.forEach((a, i) => {
    a.m = a.el === 'Si' ? atomBall('Si', 1, true) : atomBall('O', .72);
    a.S = V(rnd() * 8 - 4, rnd() * 4.4 - 2.2, rnd() * 3 - 1.5); a.arr = a.el === 'Si' ? 3.4 + i * .12 : 4.6 + (i - 12) * .09; a.p = V();
    net.add(a.m);
  });
  const bMat = mat('#e2e8f0'), bm = BONDS.map(() => { const m = rod(.06, bMat); net.add(m); return m; });
  const lSi = label('규소', .42, '#fde68a'), lO = label('산소', .42, '#fecaca'), lHand = label('꽉 손잡았어요!', .45, '#fde047');
  lSi.position.set(-1.33, .45, .8); lO.position.set(.42, -.42, .8); lHand.position.set(0, 2.95, 0); net.add(lSi, lO, lHand);
  const lattice = (t, skipCrystal = false) => {
    const fc = skipCrystal ? 1 : seg(t, 2, 3.2);
    sand.visible = fc < 1; crys.scale.setScalar(1 + 4 * fc); crys.rotation.y = t * .8; cMat.opacity = .6 * (1 - fc); sandMat.opacity = 1 - fc;
    lSand.visible = !skipCrystal && t < 2.2;
    net.visible = fc > .6;
    NET.forEach((a, i) => {
      const k = seg(t, a.arr, a.arr + 1.2);
      a.p.copy(a.S).add(V(.25 * Math.sin(t * 2 + i), .25 * Math.cos(t * 1.7 + i), 0)).lerp(a.L, k);
      if (k >= 1) a.p.add(V(.025 * Math.sin(t * 9 + i), .025 * Math.cos(t * 8 + i * 2), 0));
      a.m.position.copy(a.p); a.m.scale.setScalar(seg(t, 3.0, 3.5) * (1 + .25 * Math.max(0, 1 - Math.abs(t - a.arr - 1.2) * 4)));
      if (a.el === 'Si') wobble(a.m, t + i, .6);
    });
    BONDS.forEach(([i, j], b) => { const ok = t > Math.max(NET[i].arr, NET[j].arr) + 1.2; bm[b].visible = ok; if (ok) stick(bm[b], NET[i].p, NET[j].p); });
    lSi.visible = lO.visible = t > 7.3; lHand.visible = t > 8; net.rotation.y = .25 * Math.sin(t * .6) * seg(t, 8, 9);
  };
  // ── 가운데 핵: 빽빽한 철 원자 ──
  const iron = new THREE.Group(); iron.position.set(1.7, 0, 0); g.add(iron);
  const FE = []; const feMat = emat('#c2410c', .35);
  for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) { const m = ball(.32, feMat); const L = V((x - 1) * .7, (y - 1) * .7, (z - 1) * .7); m.position.copy(L); iron.add(m); FE.push({ m, L }); }
  const feFace = critter(.33, feMat, { squash: 1 }); iron.add(feFace); feFace.position.set(0, 0, .7); FE[14].hide = true;
  const glow = ball(1.7, tmat('#f97316', .15)); glow.material.emissive = new THREE.Color('#f97316'); iron.add(glow);
  const arr = arrow(1.4, '#fde047'); arr.rotation.z = Math.PI / 2; arr.position.set(-2.55, 0, 0); g.add(arr);
  const lFe = label('철 원자가 빽빽!', .45, '#fde68a'), lHot = label('아주 뜨거워요', .42, '#fecaca'); lFe.position.set(1.7, 1.9, 0); lHot.position.set(1.7, -1.9, 0); g.add(lFe, lHot);
  const core = t => {
    earth.visible = true; earth.position.set(-2.9, 0, 0); earth.scale.setScalar(.55); earth.rotation.y = 0; lid.visible = false;
    coreDisc[0].material.emissiveIntensity = .35 + .35 * Math.sin(t * 6);
    const s = seg(t, .6, 1.8); iron.visible = arr.visible = s > 0; iron.scale.setScalar(Math.max(.01, s)); arr.scale.setScalar(Math.max(.01, s));
    FE.forEach((a, i) => (a.m.visible = !a.hide) && a.m.position.copy(a.L).add(V(.06 * Math.sin(t * 23 + i), .06 * Math.sin(t * 19 + i * 2), .06 * Math.sin(t * 17 + i * 3))));
    feFace.position.set(.06 * Math.sin(t * 21), .06 * Math.sin(t * 18), .7); wobble(feFace, t * 2, 1.5);
    glow.material.opacity = .12 + .08 * Math.sin(t * 5); iron.rotation.y = .3 * Math.sin(t * .5);
    lFe.visible = t > 2; lHot.visible = t > 3;
  };
  const allObj = [earth, sand, net, iron, arr, lCut, lSand, lFe, lHot, ...etags.flat()];
  const draw = (t, ph) => {
    hideAll(...allObj);
    if (ph === 1) earthScene(t);
    else if (ph === 2) lattice(t);
    else if (ph === 3) core(t);
    else if (t < 6.8) earthScene(t);
    else lattice(t - 6.8 + 3.3, true);
  };
  draw.spots = {
    1: [['🔍 땅 껍질', [1.24, 1.5, 0], 2.4, '우리가 사는 땅은 사과 껍질처럼 얇은 껍질이에요'], ['🔍 가운데 핵', [0, 0, 0], 2.8, '한가운데는 철이 가득한 뜨거운 핵이에요']],
    2: [['🔍 규소 친구', NET[5].m, 2.2, '규소 하나가 산소 넷과 손잡아요'], ['🔍 손잡은 그물', [0, 0, 0], 4.8, '산소가 옆 규소와도 손잡아 그물이 돼요']],
    3: [['🔍 철 원자', feFace, 2.0, '철 원자들이 빽빽하게 모여 부르르 떨어요'], ['🔍 지구 속', [-2.9, 0, 0], 2.6, '여기, 지구 한가운데 핵이에요']],
    0: [['🔍 땅 껍질', [1.24, 1.5, 0], 2.4], ['🔍 규소 친구', NET[5].m, 2.2]],
  };
  return draw;
};
