// 10. 전자구름 — 찰칵! 찍을 때마다 다른 곳 → 점이 쌓여 구름 → 빛을 먹으면 모양이 바뀜
LESSONS[9] = {
  scene: 'eCloud', law: '전자는 어디 있을까', title: '찰칵! 전자 사진 찍기',
  cam: [0, .8, 8.2], tgt: [0, 0, 0], fit: 1.15, T: 12,
  story: '원자 둘레에는 아주 작은 전자가 있어요. 사진을 찍어서 어디 있는지 찾아봐요!',
  watch: [
    ['찰칵! 찍을 때마다 전자가 매번 다른 곳에 콕 나타나요.', 9.5, '🔍 「찍힌 점」을 누르면 방금 찍힌 전자가 보여요!'],
    ['아주 많이 찍어서 점을 모으면 동그란 구름이 돼요. 가운데에 점이 많아요.', 10, '🔍 「구름 속」을 눌러 점이 많은 곳을 찾아봐요!'],
    ['빛을 먹으면 구름 모양이 땅콩처럼 바뀌고, 빛을 내놓으면 다시 동그래져요.', 10.5],
  ],
  q: '찍을 때마다 전자는 어디 있었나요?',
  choices: [['🎲', '매번 다른 곳에 콕!'], ['📌', '늘 똑같은 자리에 있어요!'], ['🙈', '하나도 안 찍혔어요!']], answer: 0,
  hint: '찰칵할 때마다 새 점이 어디에 생겼나요?',
  q2: '왜 전자를 구름으로 그릴까요?',
  choices2: [['☁️', '어디 있을지 몰라서!'], ['🍭', '전자가 솜사탕이라서!'], ['💤', '전자가 잠을 자고 있어서!']], answer2: 0,
  hint2: '전자는 찍기 전에는 어디 있을지 몰라요. 그래서 있을 만한 곳을 구름처럼 그려요.',
  kid: '어디 있을지 몰라서!',
  name: { term: '전자구름', what: '전자가 있을 만한 곳을 점으로 찍어 모은 구름이에요. 점이 많은 곳에 자주 있어요!' },
  habit: '궁금한 건 한 번만 보지 말고 여러 번 살펴봐요. 그림일기에 그려 봐요!',
  adult: '어른용 · 전자구름(electron cloud)·오비탈: 전자의 상태는 파동함수 ψ로 기술되고, 측정하면 |ψ|²에 비례하는 확률로 한 점에서 발견된다(보른 해석). 수소 1s 오비탈은 공 모양, 광자를 흡수해 들뜨면 2p처럼 아령 모양 오비탈이 되고, 광자를 내놓으며 바닥 상태로 돌아온다. 행성처럼 도는 보어 궤도 그림은 옛 모형.',
};

SCENES.eCloud = (g, ctx) => {
  let sd = 17; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const DARK = new THREE.Color('#111a3a'), WHITE = new THREE.Color('#e0e7ff'), bgc = new THREE.Color();
  const N = 1600, S1 = new Float32Array(N * 3), P2 = new Float32Array(N * 3), dir = V();
  for (let i = 0; i < N; i++) {
    const r1 = -Math.log((1 - rnd()) * (1 - rnd()) * (1 - rnd())) / 2 * .85;         // 1s: r² e^(−2r)
    dir.randomDirection(); S1.set([dir.x * r1, dir.y * r1, dir.z * r1], i * 3);
    let d2; do { d2 = V().randomDirection(); } while (rnd() > d2.x * d2.x);         // 2p: cos²θ (x축)
    let pr = 1; for (let k = 0; k < 5; k++) pr *= (1 - rnd()); const r2 = Math.min(4.2, -Math.log(pr) * .42);
    P2.set([d2.x * r2, d2.y * r2 * .9, d2.z * r2 * .9], i * 3);
  }
  const pos = new Float32Array(S1), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const cloud = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#60a5fa', size: .09, transparent: true, opacity: .9, depthWrite: false })); g.add(cloud);
  // 원자핵
  const nuc = new THREE.Group(); nuc.add(ball(.16, '#ef4444', -.05, 0, 0), ball(.16, '#ef4444', .08, .07, .05)); const ng = ball(.4, tmat('#fca5a5', .25)); nuc.add(ng); g.add(nuc);
  const lNuc = label('원자핵', .38, '#fecaca'); lNuc.position.set(0, -.8, 0); g.add(lNuc);
  // 모르는 동안: 흐릿한 물음표 구름
  const fog = ball(1.5, tmat('#93c5fd', .1)); g.add(fog);
  const lQ = label('전자 어디 있지?', .42, '#bfdbfe'); lQ.position.set(0, 2.2, 0); g.add(lQ);
  // 사진기 친구
  const cam = new THREE.Group(), cb = critter(.45, '#a78bfa', { eyeY: .5 }); cam.add(cb);
  const lens = cyl(.2, .24, .3, '#1f2937', 0, -.08, .45); lens.rotation.x = Math.PI / 2; cam.add(lens);
  const flashM = emat('#ffffff', .2), flash = ball(.14, flashM, 0, -.08, .62); cam.add(flash);
  cam.position.set(-2.9, -1.6, 1); cam.lookAt(0, 0, 4); g.add(cam);
  const lClick = label('찰칵!', .45, '#fde047'); g.add(lClick);
  // 찍힌 점(크게)
  const dotM = emat('#7dd3fc', .9), dots = Array.from({ length: 10 }, (_, i) => { const d = ball(.14, dotM); d.position.set(S1[i * 3], S1[i * 3 + 1], S1[i * 3 + 2]); g.add(d); return d; });
  const lHere = label('여기!', .4, '#fde68a'); g.add(lHere);
  const lPile = label('점이 쌓이면 구름!', .45, '#fde68a'); lPile.position.set(0, 2.7, 0); g.add(lPile);
  // 빛 물결(들어오는 빛, 나가는 빛)
  const wave = c => { const pts = []; for (let i = 0; i <= 60; i++) pts.push(V(-1.2 + 2.4 * i / 60, .22 * Math.sin(i / 60 * Math.PI * 6), 0)); const m = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, .05, 6), emat(c, .9)); g.add(m); return m; };
  const wIn = wave('#fde047'), wOut = wave('#fde047');
  const lEat = label('빛을 먹으면', .42, '#fde68a'), lShape = label('땅콩 모양!', .48, '#fde047'), lBack = label('빛을 내놓으면 동그랗게', .4, '#fde68a');
  lEat.position.set(-2.6, 1.2, 0); lShape.position.set(0, 2.6, 0); lBack.position.set(0, 2.6, 0); g.add(lEat, lShape, lBack);
  let latest = 0;
  const morph = k => { const e = ease(k); for (let i = 0; i < N * 3; i++) pos[i] = S1[i] + (P2[i] - S1[i]) * e; geo.attributes.position.needsUpdate = true; };
  const snaps = (t, times) => {
    let f = 0, n = 0;
    times.forEach((ts, k) => { if (t >= ts) { n = k + 1; f = Math.max(f, Math.exp(-(t - ts) * 9)); } });
    dots.forEach((d, k) => { d.visible = k < n; d.scale.setScalar(k === n - 1 ? 1 + 1.5 * Math.exp(-(t - times[k]) * 4) : 1); });
    latest = Math.max(0, n - 1); flashM.emissiveIntensity = .2 + 3 * f;
    lClick.visible = f > .05; lClick.position.set(-2.9, -.65, 1);
    lHere.visible = n > 0 && t - times[n - 1] < .6; lHere.position.copy(dots[latest].position).add(V(0, .45, 0));
    fog.visible = true; fog.material.opacity = .08 + .05 * Math.sin(t * 3); lQ.visible = n < 3;
    return f;
  };
  const build = (t, a, b) => {
    const k = seg(t, a, b); cloud.visible = k > 0; morph(0);
    geo.setDrawRange(0, Math.floor(N * k * k)); cloud.material.size = .09;
    return Math.exp(-((t * 7) % 1) * 6) * (k > 0 && k < 1 ? .6 : 0);  // 빠른 찰칵찰칵 (사진기만 반짝, 배경은 안 깜빡여요)
  };
  const all = [cloud, fog, lQ, lClick, ...dots, lHere, lPile, wIn, wOut, lEat, lShape, lBack];
  const draw = (t, ph) => {
    hideAll(...all); cam.visible = true; let f = 0;
    nuc.position.set(.01 * Math.sin(t * 30), 0, 0); ng.material.opacity = .2 + .1 * Math.sin(t * 4); wobble(cb, t);
    if (ph === 1) f = snaps(t, Array.from({ length: 10 }, (_, k) => 1 + k * .75));
    else if (ph === 2) {
      flashM.emissiveIntensity = .2 + 3 * build(t, .5, 7.5); dots.forEach(d => d.visible = true);
      lPile.visible = t > 5;
    } else if (ph === 3) {
      cloud.visible = true; geo.setDrawRange(0, N); cam.visible = false;
      const kin = seg(t, .3, 2.4), kout = seg(t, 7, 9.2);
      wIn.visible = kin > 0 && kin < 1; wIn.position.set(lerp(-5.5, -1.2, kin), 0, 0);
      wOut.visible = kout > 0 && kout < 1; wOut.position.set(lerp(1.2, 6, kout), .6, 0);
      morph(seg(t, 2.3, 4.6) * (1 - seg(t, 7, 9)));
      lEat.visible = t > .3 && t < 4.4; lShape.visible = t > 4.4 && t < 7; lBack.visible = t > 7.2;
    } else {
      if (t < 4.6) f = snaps(t, [.6, 1.4, 2.2, 3.0, 3.8]);
      else { flashM.emissiveIntensity = .2 + 3 * build(t, 4.8, 10.5); dots.slice(0, 5).forEach(d => d.visible = true); lPile.visible = t > 9; }
    }
    bgc.copy(DARK).lerp(WHITE, .3 * f); ctx.bg(bgc);
  };
  draw.spots = {
    1: [['🔍 원자핵', [0, 0, 0], 2.2, '가운데 원자핵. 전자는 둘레 어딘가에 있어요'], ['🔍 찍힌 점', () => dots[latest].getWorldPosition(V()), 1.7, '찰칵 찍을 때마다 다른 곳에 콕!']],
    2: [['🔍 구름 속', [0, 0, 0], 3.2, '가운데 가까울수록 점이 많아요. 전자가 자주 있는 곳이에요'], ['🔍 사진기 친구', cam, 2.4, '아주 많이 찍어요. 찰칵찰칵!']],
    3: [['🔍 바뀐 모양', [0, 0, 0], 7, '두 덩어리 땅콩 모양 구름이 됐어요', [.6, 1.0]], ['🔍 땅콩 한쪽', [2, 0, 0], 3.4, '한쪽 덩어리에도 점이 가득해요']],
    0: [['🔍 원자핵', [0, 0, 0], 2.2], ['🔍 구름 속', [0, 0, 0], 3.2]],
  };
  return draw;
};
