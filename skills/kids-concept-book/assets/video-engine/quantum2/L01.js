// 양자물리 2권 · 공용 도우미 (L01~L03 작업자 A, BRIEF5 다시 만들기 W2)
const Q2A = {
  light: '#dde9ff', dark: '#0b1026',
  rnd(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; },
  naming() { try { return mode === 'name'; } catch (e) { return false; } },
  sun(r) {
    const g = critter(r, emat('#fbbf24', .9), { squash: 1 });
    g.add(ball(r * 1.32, new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: .22, depthWrite: false })));
    return g;
  },
  ring(R, c = '#93c5fd', o = .5) {
    const m = mesh(new THREE.TorusGeometry(R, .014, 6, 96), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o }));
    m.rotation.x = Math.PI / 2; return m;
  },
  earth(r, face = true) {
    const e = face ? critter(r, '#3b82f6', { squash: 1 }) : (() => { const x = new THREE.Group(); x.add(ball(r, '#3b82f6')); return x; })();
    for (const [x, y, z, s] of [[.62, .5, .3, .42], [-.72, -.3, .35, .4], [.25, -.78, .3, .34], [-.35, .72, -.45, .38], [.2, .1, -.95, .4]]) {
      const d = V(x, y, z).normalize().multiplyScalar(r * .78); e.add(ball(r * s, '#22c55e', d.x, d.y, d.z));
    }
    return e;
  },
  // 그룹 투명도: 처음 투명도를 기억해 두고 곱해요 (해의 빛무리 같은 반투명도 지켜요)
  fade(o, k) {
    o.traverse(m => {
      const ms = m.material; if (!ms) return;
      if (ms.userData.o0 === undefined) ms.userData.o0 = ms.opacity;
      ms.transparent = true; ms.opacity = ms.userData.o0 * k;
    });
  },
  // 보이기 + 투명도 한 번에 (거의 0이면 숨겨요)
  show(o, k) { o.visible = k > .02; if (o.visible) Q2A.fade(o, Math.min(1, k)); },
  galaxy(R, seed, c = '#c7d2fe', n = 900) {
    const r = Q2A.rnd(seed), gr = new THREE.Group(), sz = Math.max(.035, .07 * R / 3);
    gr.add(dotCloud(n, i => {
      const arm = i % 2, d = Math.pow(r(), .6) * R, a = arm * Math.PI + d / R * 4.2 + (r() - .5) * .8;
      return V(Math.cos(a) * d, (r() - .5) * .14 * R / 3, Math.sin(a) * d);
    }, c, sz, .9));
    gr.add(dotCloud(Math.round(n / 4), () => V(r() - .5, (r() - .5) * .4, r() - .5).multiplyScalar(R * .32), '#fde68a', sz * 1.1, .95));
    return gr;
  },
};

LESSONS[0] = {
  scene: 'q2_cosmos', law: '반듯반듯 질서 있는 우주', title: '보리 방 정리와 기차 놀이',
  cam: [0, 3.2, 6.2], tgt: [0, .55, .25], fit: 1.15, T: 14,
  story: '1권에서 모든 건 원자로 되어 있었지요? 오늘은 아주아주 큰 우주 이야기예요. 먼저 보리 방을 볼까요?',
  watch: [
    ['보리 방이 뒤죽박죽! 하나씩 제자리에 놓으니 반듯반듯해졌어요.', 10],
    ['정리한 방에서 기차 놀이! 기차마다 자기 길로만 빙글빙글 달려요. 안쪽 기차가 더 빨라요.', 11, '🔍 「안쪽 기차」를 누르면 짧은 길을 빨리 도는 모습이 천천히 되풀이돼요'],
    ['불을 끄고 크게 보면… 기차가 같은 색 행성으로, 가운데 노란 공은 해로 바뀌어요!', 12, '🔍 「파란 기차」를 누르면 파란 기차가 파란 지구로 바뀌는 순간이 천천히 되풀이돼요'],
    ['우주도 똑같아요! 해 둘레를 행성들이 자기 길로 규칙대로 빙글빙글 돌아요.', 10],
  ],
  q: '보리의 기차들은 어떻게 달렸나요?',
  choices: [['🚂', '자기 길로 빙글빙글!'], ['💥', '서로 꽝꽝 부딪쳤어요!'], ['🛤️', '한 길로 줄줄이 섰어요!']], answer: 0,
  hint: '기차마다 색이 같은 동그란 자기 길이 있었지요? 그 길로만 돌았어요.',
  q2: '파란 기차 길은 우주에서 무엇이 됐나요?',
  choices2: [['🌍', '지구가 도는 길!'], ['🌙', '달이 숨는 큰 동굴!'], ['🍭', '사탕 가게 길이에요!']], answer2: 0,
  hint2: '파란 기차가 있던 자리에 같은 파란색 지구가 나타났어요.',
  kid: '지구도 자기 길로 빙글빙글 돌아요!',
  name: { term: '코스모스', kid: '질서 있는 우주', what: '규칙대로 반듯하게 움직이는 우주를 옛날 사람들은 코스모스라고 불렀어요. 뒤죽박죽은 카오스! 꽃잎이 반듯한 가을 코스모스 꽃도 같은 말에서 이름을 얻었어요.' },
  habit: '놀고 나면 장난감을 제자리에 정리해요.',
  adult: '어른용 · 코스모스(kosmos)는 그리스어로 "질서·조화·장식"이며 혼돈(chaos)의 반대말. 피타고라스가 우주를 처음 kosmos라 불렀다고 전해진다. 꽃 코스모스도 같은 말(꽃잎이 고르게 배열된 아름다움)에서 왔다. 칼 세이건 「코스모스」(1980). 행성은 케플러 법칙대로 돈다(안쪽일수록 빠름, T² ∝ a³). 장난감 트랙은 궤도의 비유이며, 실제 궤도는 원이 아니라 약간 찌그러진 타원이다.',
};

SCENES.q2_cosmos = (g, ctx) => {
  const R = Q2A.rnd(11);
  // ── 보리 방 ──
  const room = new THREE.Group(); g.add(room);
  const flr = floor(9.4, 4.6, '#fde7c4'); room.add(flr);
  const shelf = new THREE.Group(); room.add(shelf);
  shelf.add(box(3.9, 2.2, .08, '#e7c39a', 0, 1.1, -1.66));
  for (const y of [.75, 1.65]) shelf.add(box(3.9, .08, .7, '#a16207', 0, y, -1.3));
  for (const x of [-1.95, 1.95]) shelf.add(box(.08, 2.2, .7, '#a16207', x, 1.1, -1.3));
  const defs = [['b', '#ef4444'], ['s', '#f97316'], ['b', '#3b82f6'], ['c', '#ec4899'], ['b', '#22c55e'], ['s', '#a855f7'], ['k', '#06b6d4'], ['b', '#facc15']];
  const toys = defs.map(([k, c], i) => {
    let m, h;
    if (k === 'b') { m = box(.38, .38, .38, c); h = .38; }
    else if (k === 's') { m = ball(.19, c); h = .38; }
    else if (k === 'c') { m = mesh(new THREE.ConeGeometry(.2, .44, 16), c); h = .44; }
    else {
      m = new THREE.Group(); m.add(box(.5, .2, .28, c, 0, .02, 0), box(.26, .16, .24, '#e0f2fe', -.04, .2, 0));
      for (const [x, z] of [[-.16, .15], [.16, .15], [-.16, -.15], [.16, -.15]]) { const w = cyl(.07, .07, .05, '#1f2937', x, -.1, z); w.rotation.x = Math.PI / 2; m.add(w); }
      h = .34;
    }
    shelf.add(m);
    const row = i < 4 ? 0 : 1, lie = k === 'c';
    return {
      m, a: V(-2.0 + 4.4 * R(), lie ? .2 : h / 2, -.1 + 1.6 * R()), ry: R() * 6.28, rz: lie ? Math.PI / 2 : 0,
      b: V(-1.35 + .9 * (i % 4), [.75, 1.65][row] + .04 + h / 2, -1.3),
    };
  });
  const bori = animal('bear', '#c68642', 1.05); room.add(bori);

  // ── 기차 놀이 → 해 가족 (같은 자리, 같은 색) ──
  const stars = starField(350, 24); g.add(stars);
  const sys = new THREE.Group(); sys.position.set(0, .03, .25); g.add(sys);
  const playMat = cyl(2.75, 2.75, .04, '#fef3c7', 0, 0, 0); sys.add(playMat);
  const sunToy = critter(.4, '#facc15', { squash: 1 }); sunToy.position.y = .42; sys.add(sunToy);
  const sunSp = Q2A.sun(.44); sunSp.position.y = .42; sys.add(sunSp);
  const earth = Q2A.earth(.2);
  const LANES = [[.9, '#a8a29e', .12], [1.35, '#fcd34d', .15], [1.85, '#3b82f6', .2], [2.4, '#ef4444', .15]];
  const lanes = LANES.map(([Rr, c, r], i) => {
    const track = mesh(new THREE.TorusGeometry(Rr, .055, 8, 96), c); track.rotation.x = Math.PI / 2; track.position.y = .06; sys.add(track);
    const orbit = mesh(new THREE.TorusGeometry(Rr, .028, 6, 96), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9 })); orbit.rotation.x = Math.PI / 2; orbit.position.y = .22; sys.add(orbit);
    const car = new THREE.Group(); sys.add(car);
    const train = new THREE.Group(); car.add(train);
    train.add(box(.38, .2, .22, c, 0, .2, 0), box(.16, .16, .2, '#e0f2fe', -.08, .36, 0), cyl(.04, .04, .14, '#334155', .12, .36, 0));
    for (const [x, z] of [[-.12, .12], [.12, .12], [-.12, -.12], [.12, -.12]]) { const w = cyl(.06, .06, .04, '#1f2937', x, .08, z); w.rotation.x = Math.PI / 2; train.add(w); }
    const planet = c === '#3b82f6' ? earth : ball(r, c); planet.position.y = .22; car.add(planet);
    return { Rr, c, track, orbit, car, train, planet, w: 1.3 / Math.pow(Rr, 1.5), ph: i * 1.7 };
  });

  const lMess = label('뒤죽박죽!', .5, '#fde047'); lMess.position.set(.3, 2.6, 0);
  const lTidy = label('반듯반듯!', .5, '#fde047'); lTidy.position.set(0, 2.75, -1.3);
  const lOwn = label('자기 길로 빙글빙글!', .46, '#fde047'); lOwn.position.set(0, 2.55, 0);
  const lBridge = label('기차 길 = 행성 길', .46, '#fde047'); lBridge.position.set(0, 2.55, 0);
  const lBlue = label('● 파란 기차', .38, '#60a5fa'), lEarth = label('● 지구', .38, '#60a5fa');
  g.add(lMess, lTidy, lOwn, lBridge, lBlue, lEarth);
  const lightC = new THREE.Color(Q2A.light), darkC = new THREE.Color(Q2A.dark), bgC = new THREE.Color();

  const roomAt = (t, t0, gap) => {
    toys.forEach((o, i) => {
      const s = t0 + gap * i, f = seg(t, s, s + .55);
      o.m.position.lerpVectors(o.a, o.b, f); o.m.position.y += .9 * Math.sin(Math.PI * f);
      o.m.rotation.set(0, lerp(o.ry, 0, f), lerp(o.rz, 0, f));
    });
    const busy = t > t0 - .3 && t < t0 + gap * 8 + .3;
    waddle(bori, t, busy ? 1 : .3);
    bori.userData.armR.rotation.z = busy ? -.4 - .9 * Math.abs(Math.sin(t * 4)) : 0;
    bori.userData.head.rotation.y = busy ? .3 * Math.sin(t * 2) : 0;
  };
  // k: 0 = 장난감 기차 놀이, 1 = 해 가족
  const playAt = (ts, k) => {
    lanes.forEach(o => {
      const a = o.ph + o.w * ts; o.car.position.set(Math.cos(a) * o.Rr, 0, -Math.sin(a) * o.Rr);
      o.train.rotation.y = a + Math.PI / 2;
      Q2A.show(o.train, 1 - k); Q2A.show(o.track, 1 - k); Q2A.show(o.planet, k); Q2A.show(o.orbit, k);
      o.planet.scale.setScalar(lerp(.5, 1.5, k));
    });
    wobble(sunToy, ts, .4); wobble(sunSp, ts, .4);
    Q2A.show(sunToy, 1 - k); Q2A.show(sunSp, k); Q2A.show(playMat, 1 - k);
    Q2A.show(flr, 1 - k); Q2A.show(bori, 1 - k); Q2A.show(stars, k);
    bgC.copy(lightC).lerp(darkC, k); ctx.bg(bgC);
    bori.position.set(-2.75, 0, 1.75); bori.rotation.y = .6;
    bori.userData.armR.rotation.z = -1 - .4 * Math.sin(ts * 5); waddle(bori, ts, .4);
  };
  const tag = (lab, o, show) => { lab.position.copy(sys.position).add(o.car.position).add(V(0, .75, 0)); lab.visible = show && camera.position.distanceTo(g.localToWorld(lab.position.clone())) > 3.2; };
  const draw = (t, ph) => {
    hideAll(lMess, lTidy, lOwn, lBridge, lBlue, lEarth);
    if (ph === 1) {
      shelf.visible = true; sys.visible = false; Q2A.show(flr, 1); Q2A.show(bori, 1); stars.visible = false; ctx.bg(Q2A.light);
      bori.position.set(-2.4, 0, .9); bori.rotation.y = .7;
      roomAt(t, 2, .5); lMess.visible = t < 1.9; lTidy.visible = t > 6.3;
    } else {
      shelf.visible = false; sys.visible = true;
      const k = ph === 2 ? 0 : ph === 3 ? seg(t, 2.5, 7.5) : ph === 4 ? 1 : seg(t, 6, 10);
      playAt(t, k);
      const blue = lanes[2];
      if (ph === 2) { lOwn.visible = true; tag(lBlue, blue, true); }
      else if (ph === 3) { tag(lBlue, blue, t < 3.2); lBridge.visible = t > 3 && t < 9; tag(lEarth, blue, t > 7.5); }
      else if (ph === 4) { lOwn.visible = true; tag(lEarth, blue, true); }
      else { tag(lBlue, blue, t < 6.5); lBridge.visible = t > 6 && t < 11; tag(lEarth, blue, t > 10); }
    }
    if (Q2A.naming()) hideAll(lMess, lTidy, lOwn, lBridge, lBlue, lEarth);
  };
  const boriHead = () => bori.localToWorld(V(0, .75, 0));
  const blueCar = lanes[2].car, innerCar = lanes[0].car;
  draw.spots = {
    1: [['🔍 정리하는 곳', [0, 1.3, -1.3], 3.4, '장난감이 하나씩 제자리로 쏙!', null, { loop: [2, 6.2], slow: .5 }], ['🔍 보리', boriHead, 2.6, '보리가 하나씩 정리해요']],
    2: [['🔍 안쪽 기차', innerCar, 2.0, '안쪽 기차는 짧은 길을 빨리 돌아요', null, { loop: [0, 5], slow: .5 }], ['🔍 파란 기차', blueCar, 2.2, '파란 기차도 자기 길로만 달려요']],
    3: [['🔍 파란 기차', blueCar, 2.2, '파란 기차가 파란 지구로 바뀌어요!', null, { loop: [2.5, 7.8], slow: .5 }], ['🔍 가운데 노란 공', [0, .45, .25], 2.4, '가운데 노란 공이 해가 돼요', null, { loop: [2.5, 7.8], slow: .5 }]],
    4: [['🔍 지구', blueCar, 2.2, '지구도 자기 길로 해 둘레를 돌아요'], ['🔍 해 가까이', [0, .45, .25], 3.6, '해와 가까운 행성일수록 더 빨리 돌아요', null, { loop: [0, 6], slow: .5 }]],
    0: [['🔍 파란 기차', blueCar, 2.2, '파란 기차가 파란 지구로 바뀌어요', null, { loop: [5.6, 10.4], slow: .5 }]],
  };
  draw.cam = { 2: [[1.2, 0], [5.5, -1]], 3: [[2.2, 0], [8.4, -1]], 4: [[3.5, 1], [8, -1]], 0: [[5.4, 0], [10.6, -1]] };
  return draw;
};
