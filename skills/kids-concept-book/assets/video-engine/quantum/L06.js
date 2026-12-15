// 6. 초신성 — 별 속 원자 공장 → 펑! → 다시 모여 지구와 우리 몸
LESSONS[5] = {
  scene: 'supernova', law: '별이 펑 터져요', title: '우리는 별 부스러기',
  cam: [0, 1, 9.5], tgt: [0, 0, 0], fit: 1.15, T: 17,
  story: '밤하늘의 별은 커다란 원자 공장이에요. 아주 큰 별은 마지막에 특별한 일이 생겨요.',
  watch: [
    ['아주 큰 별 한가운데에서 원자들이 꽝 부딪혀 더 큰 원자가 돼요. 탄소, 산소, 철까지!', 9, '🔍 「별 한가운데」를 누르고 🐢 느리게로 보면 원자가 합쳐져요!'],
    ['가운데가 철로 꽉 차면 별이 쪼그라들다가... 펑! 원자들이 우주로 훨훨 퍼져요.', 8],
    ['퍼진 원자들이 아주 오랫동안 다시 모여 지구가 되고, 우리 몸도 됐어요.', 9.5, '🔍 「토끼 친구」를 눌러 봐요. 몸속 원자도 별에서 왔어요!'],
  ],
  q: '큰 별이 펑 터지면 뭐가 나왔나요?',
  choices: [['✨', '원자가 우주로 퍼져요!'], ['🍬', '사탕이 우르르 쏟아져요!'], ['🌙', '동그란 달이 하나 생겨요!']], answer: 0,
  hint: '펑 터진 뒤에 여러 색 구슬이 사방으로 날아갔지요?',
  q2: '우리 몸의 원자는 어디서 왔을까요?',
  choices2: [['⭐', '옛날 별이 만들었어요!'], ['🏭', '공장에서 뚝딱 만들었어요!'], ['🌧️', '비가 내려서 생겨났어요!']], answer2: 0,
  hint2: '별 속에서 만들어진 원자가 퍼졌다가 다시 모여 지구와 우리가 됐어요.',
  kid: '옛날 별이 만들었어요!',
  name: { term: '초신성', what: '아주 큰 별이 마지막에 펑 터지는 거예요. 별이 만든 원자들이 우주로 퍼져요!' },
  habit: '해는 아무리 궁금해도 맨눈으로 똑바로 보지 않아요. 눈이 다쳐요!',
  adult: '어른용 · 초신성(supernova): 태양 질량 약 8배 이상인 별은 핵융합으로 헬륨→탄소→산소→규소를 거쳐 철 핵을 만든 뒤 중력 붕괴하며 폭발해 원소를 우주에 흩뿌린다. 우리 몸의 탄소·산소·철은 이런 별에서 만들어진 원자다(철보다 무거운 원소 일부는 중성자별 충돌에서도 생김).',
};

SCENES.supernova = (g, ctx) => {
  const SPACE = new THREE.Color('#0b1026'), FLASH = new THREE.Color('#fde68a'), bgc = new THREE.Color();
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  g.add(starField(500, 26));
  // ── 별(층층이 원자 공장) ──
  const SC = ['#fdba74', '#67e8f9', '#a1a1aa', '#f87171', '#ea580c'], NM = ['수소', '헬륨', '탄소', '산소', '철'], RAD = [2.2, 1.75, 1.3, .9, .5];
  const star = new THREE.Group(); g.add(star);
  const shells = SC.map((c, k) => {
    const m = tmat(k === 0 ? '#fbbf24' : c, k === 0 ? .38 : .42); m.emissive = new THREE.Color(k === 0 ? '#f59e0b' : c); m.emissiveIntensity = k === 0 ? 1.1 : .8;
    const s = ball(RAD[k], m); s.userData.o = m.opacity; star.add(s); return s;
  });
  const tags = NM.map((n, k) => {
    const y = 1.7 - k * .85, l = label(n, .42, SC[k] === '#a1a1aa' ? '#e5e7eb' : SC[k]); l.position.set(3.45, y, 0);
    const p = V(2.8, y, 0).normalize().multiplyScalar(RAD[k] * .97), ln = line([V(2.85, y, 0), p], '#e2e8f0');
    g.add(l, ln); return [l, ln];
  });
  const fa = ball(.2, mat('#ffffff')), fb = ball(.2, mat('#ffffff')), fl = ball(.4, emat('#fff7cc', 1)); fl.material.transparent = true;
  star.add(fa, fb, fl); for (const m of [fa, fb, fl]) { m.material.depthTest = false; m.renderOrder = 8; }
  const factory = u => {
    star.visible = true; star.scale.setScalar(1); star.position.set(0, 0, 0);
    const near = clamp((ctx.camera.position.distanceTo(g.localToWorld(V())) - 3.6) / 4, .25, 1); // 돋보기로 다가가면 겉껍질이 흐려져 속이 보여요
    shells.forEach(s => s.material.opacity = s.userData.o * near);
    shells.forEach((s, k) => { const gr = k === 0 ? 1 : seg(u, (k - .5) / 4, k / 4); s.visible = gr > 0; s.scale.setScalar(Math.max(.01, gr)); tags[k].forEach(o => o.visible = gr > .6); });
    const kk = clamp(Math.floor(u * 4), 0, 3), v = u * 4 - kk;
    fa.visible = fb.visible = u < 1 && v < .62; fa.material.color.set(SC[kk]); fb.material.color.set(SC[kk]);
    const d = 1.6 * (1 - seg(v, 0, .55)); fa.position.set(-d, .25 * d, .3); fb.position.set(d, -.25 * d, .3);
    const f = u < 1 ? clamp(1 - Math.abs(v - .62) / .18, 0, 1) : 0; fl.visible = f > 0; fl.scale.setScalar(.4 + 1.6 * f); fl.material.opacity = f;
  };
  // ── 펑! ──
  const PCOL = ['#fdba74', '#67e8f9', '#d4d4d8', '#f87171', '#ea580c', '#d4a373', '#a3e635'];
  const pmats = PCOL.map(c => emat(c, .5));
  const parts = Array.from({ length: 70 }, (_, i) => {
    const m = ball(.12 + .06 * (i % 3), pmats[i % PCOL.length]), dir = V(rnd() * 2 - 1, (rnd() * 2 - 1) * .62, rnd() * 2 - 1).normalize();
    g.add(m); return { m, dir, R: 2.4 + 1.8 * rnd(), w: .5 + rnd() };
  });
  const boomBall = ball(1, tmat('#fff7cc', 1)); boomBall.material.emissive = new THREE.Color('#fde68a'); boomBall.material.emissiveIntensity = 1;
  const ring = mesh(new THREE.TorusGeometry(1, .05, 8, 80), tmat('#fde68a', 1)); ring.rotation.x = 1.25;
  const lBoom = label('펑!', .9, '#fde047'), lSpread = label('원자가 퍼져요', .45, '#fde68a'); lBoom.position.set(0, 2.3, 1); lSpread.position.set(0, -2.4, 0);
  g.add(boomBall, ring, lBoom, lSpread);
  const endPos = (p, out) => out.copy(p.dir).multiplyScalar(.3 + p.R);
  const boom = t => {
    const c = seg(t, .3, 1.6);
    if (t < 1.6) { factory(1); star.scale.setScalar(1 - .45 * c); star.position.set(.06 * c * Math.sin(t * 45), .06 * c * Math.cos(t * 39), 0); tags.forEach(a => a.forEach(o => o.visible = false)); }
    else star.visible = false;
    const b = t - 1.6, k = b > 0 ? 1 - Math.exp(-b * 1.4) : 0;
    parts.forEach(p => { p.m.visible = b > 0; p.m.position.copy(p.dir).multiplyScalar(.3 + p.R * k); });
    boomBall.visible = b > 0 && b < 1.2; boomBall.scale.setScalar(1 + 3.5 * seg(b, 0, .7)); boomBall.material.opacity = 1 - seg(b, .2, 1.2);
    ring.visible = b > 0 && b < 2.5; ring.scale.setScalar(.5 + 4 * seg(b, 0, 2.2)); ring.material.opacity = 1 - seg(b, .6, 2.5);
    lBoom.visible = b > 0 && b < 1.8; lBoom.scale.set(lBoom.userData.base[0] * pulse(t * 2), lBoom.userData.base[1] * pulse(t * 2), 1);
    lSpread.visible = b > 2.1;
    bgc.copy(SPACE).lerp(FLASH, b > 0 ? .8 * Math.exp(-b * 4) : 0); ctx.bg(bgc);
  };
  // ── 다시 모여 지구 + 토끼 ──
  const planet = new THREE.Group(); g.add(planet);
  planet.add(ball(1.1, '#3b82f6'));
  for (let i = 0; i < 7; i++) { const n = V(rnd() * 2 - 1, rnd() * 1.6 - .8, rnd() * 2 - 1).normalize(), pt = ball(.42, '#22c55e'); pt.position.copy(n).multiplyScalar(1.02); pt.lookAt(n.clone().multiplyScalar(5)); pt.scale.set(1, 1, .25); planet.add(pt); }
  const rabbit = new THREE.Group(), rb = critter(.42, '#f9a8d4', { eyeY: .3 });
  rabbit.add(rb); for (const s of [-1, 1]) { const e = ball(.11, '#f9a8d4', s * .15, .5, 0); e.scale.set(1, 2.6, .8); rabbit.add(e); }
  planet.add(rabbit);
  const orb = ['#3f3f46', '#ef4444', '#c2410c'].map(c => { const m = ball(.08, emat(c, .3)); rabbit.add(m); return m; });
  const lEarth = label('지구', .45, '#bfdbfe'), lBody = label('우리 몸도!', .42, '#fbcfe8'); lEarth.position.set(-1.9, -1.2, 0); lBody.position.set(1.7, 1.9, 0);
  g.add(lEarth, lBody);
  const tv = V();
  const gather = t => {
    const v = seg(t, .3, 5);
    parts.forEach(p => {
      endPos(p, tv); const a = v * 3 * p.w, x = tv.x * Math.cos(a) - tv.z * Math.sin(a), z = tv.x * Math.sin(a) + tv.z * Math.cos(a);
      p.m.visible = t < 5.6; p.m.position.set(x, tv.y, z).lerp(tv.copy(p.dir).multiplyScalar(1.1), v);
    });
    const ps = seg(t, 2.5, 5.5); planet.visible = ps > 0; planet.scale.setScalar(Math.max(.01, ps)); planet.rotation.y = .4 * Math.sin(t * .5);
    const rs = seg(t, 6, 6.8); rabbit.visible = rs > 0; rabbit.scale.setScalar(Math.max(.01, rs) / Math.max(.01, ps));
    rabbit.position.set(0, 1.25 + .25 * Math.abs(Math.sin(Math.max(0, t - 6.8) * 4)), 0); wobble(rb, t);
    orb.forEach((m, i) => { m.visible = t > 6.9; const a = t * 2.5 + i * 2.1; m.position.set(.6 * Math.cos(a), .4 + .15 * Math.sin(a * 2), .6 * Math.sin(a)); });
    lEarth.visible = t > 5.2; lBody.visible = t > 7.1;
  };
  const all = [star, ...parts.map(p => p.m), boomBall, ring, lBoom, lSpread, planet, lEarth, lBody, fl, ...tags.flat()];
  const draw = (t, ph) => {
    hideAll(...all); ctx.bg(SPACE);
    if (ph === 1) factory(clamp((t - .5) / 7.5, 0, 1));
    else if (ph === 2) boom(t);
    else if (ph === 3) gather(t);
    else if (t < 4.5) factory(clamp(t / 4.2, 0, 1));
    else if (t < 9) boom(t - 4.5);
    else gather(t - 9);
  };
  const flyer = () => parts[3].m.getWorldPosition(V());
  draw.spots = {
    1: [['🔍 별 한가운데', [0, 0, 0], 3.2, '별 한가운데에서 원자 둘이 꽝 합쳐져 새 원자가 돼요'], ['🔍 층층이 원자', [1.2, .2, 0], 4.5, '바깥은 수소, 안쪽으로 갈수록 무거운 원자예요']],
    2: [['🔍 쪼그라드는 별', [0, 0, 0], 4.5, '철이 꽉 차면 별이 버티지 못하고 쪼그라들어요'], ['🔍 날아가는 원자', flyer, 2.4, '탄소, 산소, 철이 우주로 날아가요']],
    3: [['🔍 지구', planet, 4, '흩어진 원자들이 모여 지구가 돼요'], ['🔍 토끼 친구', rabbit, 2, '토끼 몸속 탄소, 산소, 철도 옛날 별에서 왔어요']],
    0: [['🔍 별 한가운데', [0, 0, 0], 3.2], ['🔍 지구', planet, 4]],
  };
  return draw;
};
