// 3. 원소 · 빨간 알갱이를 하나씩 붙이면
LESSONS[2] = {
  scene: 'elements', law: '원자의 이름', title: '빨간 알갱이를 하나씩 붙이면',
  cam: [0, 1.3, 8.4], tgt: [0, .1, 0], fit: 1.3, T: 13,
  story: '원자는 다 똑같이 생겼을까요? 가운데에 빨간 알갱이를 하나씩 붙여 봐요!',
  watch: [
    ['수소 원자는 가운데 빨간 알갱이가 1개! 하나가 더 붙으면… 헬륨으로 이름이 바뀌어요.', 9, '🔍 「가운데 알맹이」를 누르고 빨간 알갱이를 세어 봐요!'],
    ['빨간 알갱이가 3개, 4개, 5개… 6개가 되면 탄소! 연필심이 바로 탄소예요.', 12, '🔍 「알갱이 세기」로 크게 보며 같이 세어 봐요!'],
    ['7개면 질소, 8개면 산소! 우리가 숨 쉬는 바로 그 산소예요.', 9],
  ],
  q: '빨간 알갱이가 하나 늘면 어떻게 됐나요?',
  choices: [['🏷️', '이름이 바뀌어요!'], ['😶', '아무 일도 없어요!'], ['🟥', '모양만 네모가 돼요!']], answer: 0,
  hint: '위에 있는 큰 글자를 봐요. 수소, 헬륨, 리튬…',
  q2: '원자 이름은 무엇으로 정해질까요?',
  choices2: [['🔴', '빨간 알갱이 개수로!'], ['🌀', '도는 빠르기에 따라서!'], ['🎨', '예쁜 색깔에 따라서!']], answer2: 0,
  hint2: '빨간 알갱이가 1개면 수소, 6개면 탄소, 8개면 산소였지요?',
  kid: '빨간 알갱이 개수로!',
  name: { term: '원소', what: '빨간 알갱이 수가 같은 원자끼리 부르는 이름이에요. 수소, 헬륨, 탄소, 산소… 모두 원소예요!' },
  habit: '물건마다 이름이 있으면 찾기 쉬워요. 내 물건에 이름을 써 두어요!',
  adult: '어른용 · 원소(element): 원자 번호 = 양성자 수. 1 H 수소, 2 He 헬륨, 3 Li 리튬, 4 Be 베릴륨, 5 B 붕소, 6 C 탄소, 7 N 질소, 8 O 산소 … 현재 118종. 양성자 수가 같고 중성자 수가 다르면 동위원소, 중성 원자의 전자 수는 양성자 수와 같다.',
};

SCENES.elements = (g, ctx) => {
  const NAMES = ['수소', '헬륨', '리튬', '베릴륨', '붕소', '탄소', '질소', '산소'], NN = [0, 2, 4, 5, 6, 6, 7, 8];
  const slots = Array.from({ length: 16 }, (_, k) => {
    if (!k) return V(); const y = 1 - 2 * (k + .5) / 16, r = Math.sqrt(1 - y * y), a = k * 2.39996;
    return V(r * Math.cos(a), y, r * Math.sin(a)).multiplyScalar(.2 * Math.cbrt(k) * 1.2);
  });
  const nucG = new THREE.Group(); nucG.scale.setScalar(1.35); g.add(nucG); const YAX = V(0, 1, 0);
  const sg = new THREE.SphereGeometry(.17, 18, 12), pM = mat('#ef4444'), nM = mat('#94a3b8');
  const P = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(sg, pM); nucG.add(m); return m; });
  const N = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(sg, nM); nucG.add(m); return m; });
  const flash = ball(.5, new THREE.MeshBasicMaterial({ color: '#fff7ae', transparent: true, depthWrite: false })); nucG.add(flash);
  // 전자 궤도 (기울어진 판)
  const orbG = new THREE.Group(); orbG.rotation.set(.38, 0, .18); g.add(orbG);
  const ringM = new THREE.MeshBasicMaterial({ color: '#93c5fd', transparent: true, opacity: .6 });
  const rings = [1.05, 1.75].map(R => { const r = new THREE.Mesh(new THREE.TorusGeometry(R, .014, 6, 80), ringM); r.rotation.x = Math.PI / 2; orbG.add(r); return r; });
  const eM = emat('#38bdf8', .8), E = Array.from({ length: 8 }, () => { const m = ball(.09, eM); orbG.add(m); return m; });
  // 글자
  const L = (s, z, c, x, y, w = 0) => { const l = label(s, z, c); l.position.set(x, y, w); g.add(l); return l; };
  const lName = NAMES.map(s => L(s, .65, '#fde047', 0, 2.55));
  const lCnt = NAMES.map((_, i) => L(`빨간 알갱이 ${i + 1}개`, .4, '#fecaca', 0, -2.3));
  const lPlus = L('+1', .45, '#fff', 0, 0);
  // 소품: 헬륨 풍선, 연필, 산소 방울
  const balloon = new THREE.Group(); balloon.add(ball(.55, '#67e8f9', 0, 0, 0), mesh(new THREE.ConeGeometry(.08, .14, 10), '#22d3ee', 0, -.58, 0), line([[0, -.62, 0], [.1, -1.3, 0], [-.05, -2, 0]], '#475569'));
  balloon.position.set(3.2, .2, 0); g.add(balloon);
  const pencil = new THREE.Group(); pencil.add(cyl(.15, .15, 1.8, '#facc15', 0, 0, 0), mesh(new THREE.ConeGeometry(.15, .38, 18), '#f5d0a9', 0, -1.09, 0));
  const tip = mesh(new THREE.ConeGeometry(.06, .15, 12), '#27272a', 0, -1.3, 0); tip.rotation.z = Math.PI; pencil.children[1].rotation.z = Math.PI; pencil.add(tip, cyl(.155, .155, .2, '#f472b6', 0, 1, 0));
  pencil.rotation.z = -.5; pencil.position.set(-3.1, .2, 0); g.add(pencil);
  const bubM = tmat('#bae6fd', .55), bubs = Array.from({ length: 10 }, (_, i) => { const b = ball(.12 + .05 * (i % 3), bubM); g.add(b); return b; });
  const lBal = L('헬륨 풍선 둥둥', .38, '#fff', 3.2, 1.25), lPen = L('연필심은 탄소', .38, '#fff', -3.1, 1.6), lO = L('숨 쉬는 산소', .38, '#fff', 3.1, 1.5);
  const all = [...lName, ...lCnt, lPlus, balloon, pencil, ...bubs, lBal, lPen, lO];
  const startP = V(3.4, 2.2, .6), startN = V(-3.4, 2.2, .6), FLY = .8;
  const SCHED = { 1: [1, [2.5]], 2: [2, [1.5, 3.5, 5.5, 7.5]], 3: [6, [1.5, 4]], 0: [1, [1, 2.5, 4, 5.5, 7, 8.5, 10]] };
  const draw = (t, ph) => {
    hideAll(...all);
    const [p0, at] = SCHED[ph] || SCHED[0];
    const pT = P.map((_, k) => k < p0 ? -1e9 : (at[k - p0] ?? 1e9));
    const nT = N.map((_, j) => { const c = NN.findIndex(v => v > j); return c < 0 ? 1e9 : pT[c]; });
    let landed = 0, flying = null, lastLand = -1e9;
    const rot = t * .5; nucG.rotation.y = rot;
    const place = (m, T0, slot, from0) => {
      const from = from0.clone().multiplyScalar(1 / 1.35).applyAxisAngle(YAX, -rot);
      if (t < T0) { m.visible = false; return; }
      m.visible = true; const u = ease((t - T0) / FLY);
      m.position.lerpVectors(from, slot, u); m.position.y += 1.2 * Math.sin(u * Math.PI) * (u < 1 ? 1 : 0);
      if (u >= 1) m.position.add(V(.015 * Math.sin(t * 30 + T0), .015 * Math.cos(t * 27 + T0), 0));
      return u;
    };
    P.forEach((m, k) => { const u = place(m, pT[k], slots[2 * k], startP); if (u >= 1) { landed++; lastLand = Math.max(lastLand, pT[k] + FLY); } else if (u !== undefined) flying = m; });
    N.forEach((m, j) => place(m, nT[j], slots[2 * j + 1], startN));
    landed = Math.max(1, landed);
    const fk = (t - lastLand) / .6; flash.visible = fk >= 0 && fk < 1 && lastLand > 0; flash.scale.setScalar(.5 + 2 * fk); flash.material.opacity = .8 * (1 - fk);
    lName[landed - 1].visible = true; lName[landed - 1].scale.set(...lName[landed - 1].userData.base.map(v => v * (1 + .25 * Math.max(0, 1 - (t - lastLand) * 3))), 1);
    lCnt[landed - 1].visible = true;
    try { if (mode === 'name') lName[landed - 1].visible = false; } catch (e) {} // 이름표가 위에 뜰 때 겹치지 않게
    if (flying) { lPlus.visible = true; lPlus.position.copy(flying.position).applyAxisAngle(YAX, rot).multiplyScalar(1.35).add(V(0, .5, 0)); }
    rings[1].visible = landed > 2;
    E.forEach((m, k) => {
      m.visible = k < landed; const inner = k < 2, R = inner ? 1.05 : 1.75, a = t * (inner ? 2 : 1.3) + (inner ? k * Math.PI : (k - 2) * Math.PI / 3);
      m.position.set(R * Math.cos(a), 0, R * Math.sin(a));
    });
    if (ph === 1) { const inf = seg(t, 3.4, 4.6); balloon.visible = true; lBal.visible = t > 4.6; balloon.scale.setScalar(lerp(.45, 1, inf)); balloon.position.y = -.9 + 1.1 * inf + .2 * Math.sin(t * 2) * inf; balloon.rotation.z = .1 * Math.sin(t * 1.5); lBal.position.y = balloon.position.y + 1.05; }
    if (ph === 2) { pencil.visible = true; lPen.visible = landed >= 6 && t > 8.6; const hop = t > 8.6 ? Math.abs(Math.sin((t - 8.6) * 4)) * (1 - seg(t, 9.6, 10.4)) : 0; pencil.position.y = .2 + .5 * hop; pencil.rotation.z = -.5 + .15 * Math.sin(t * 3); }
    if (ph === 3) {
      lO.visible = landed >= 8 && t > 5.2;
      bubs.forEach((b, i) => { const k = (t * .35 + i / 10) % 1; b.visible = true; b.position.set(3.1 + .5 * Math.sin(i * 2.1 + t * 2), -2 + 3.2 * k, .3 * Math.cos(i)); b.scale.setScalar(.6 + .6 * k); });
    }
  };
  draw.spots = {
    1: [['🔍 가운데 알맹이', nucG, 1.5, '빨간 알갱이가 몇 개인지 세어 봐요'], ['🔍 헬륨 풍선', balloon, 2.6, '헬륨은 가벼워서 풍선이 둥둥 떠요']],
    2: [['🔍 알갱이 세기', nucG, 1.7, '빨간 알갱이를 같이 세어 봐요. 하나, 둘, 셋…'], ['🔍 연필심', tip, 1.4, '연필의 까만 심이 탄소로 되어 있어요']],
    3: [['🔍 가운데 알맹이', nucG, 1.8, '빨간 알갱이 8개면 산소예요'], ['🔍 산소 방울', [3.1, 0, 0], 2.6, '우리가 숨 쉬는 산소예요']],
    0: [['🔍 가운데 알맹이', nucG, 1.7]],
  };
  return draw;
};
