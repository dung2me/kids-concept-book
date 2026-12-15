// 5. 핵융합 · 해는 어떻게 빛날까
LESSONS[4] = {
  scene: 'fusion', law: '해는 어떻게 빛날까', title: '우주의 수소가 꽝! 합쳐지면',
  cam: [0, 1, 9.5], tgt: [0, 0, 0], fit: 1.3, T: 11,
  story: '밤하늘의 별도, 낮의 해도 반짝반짝 빛나요. 해는 어떻게 빛을 낼까요?',
  watch: [
    ['우주에 가장 많은 원자는 수소예요. 수소 구름이 뭉치고 또 뭉치면… 해가 돼요!', 9],
    ['해 속 깊은 곳에서 수소 알맹이들이 꽝! 합쳐져 헬륨이 되며 빛이 나와요.', 11, '🔍 「꽝 부딪히는 곳」을 누르고 🐢 느리게로 봐요!'],
    ['그 빛과 열이 우주를 날아 8분 만에 지구에 와요. 그래서 따뜻하고 새싹이 자라요!', 9.5, '🔍 「지구」를 눌러 새싹을 찾아봐요!'],
    ['⚛️ 양자 한 조각 · 해 속 수소 알맹이는 서로 밀어내는 언덕을 넘을 힘이 모자라요. 그래도 아주 가끔 쏙 통과해서 합쳐져요. 알맹이가 아주 많아서 날마다 똑같이 빛나요!', 10, '🔍 「쏙 통과하는 곳」을 누르면 언덕을 쏙 통과하는 순간이 천천히 되풀이돼요'],
  ],
  q: '해 속에서 수소들이 부딪히면 어떻게 됐나요?',
  choices: [['✨', '합쳐져서 빛이 나요!'], ['🧊', '얼음처럼 꽁꽁 얼어요!'], ['😴', '조용히 잠이 들어요!']], answer: 0,
  hint: '꽝! 부딪힌 뒤에 노란 화살표가 사방으로 퍼졌지요?',
  q2: '해는 왜 밝고 뜨거울까요?',
  choices2: [['☀️', '수소가 계속 합쳐져서!'], ['💡', '안에 큰 전구가 있어서!'], ['🪵', '불을 피운 장작이 많아서!']], answer2: 0,
  hint2: '수소 알맹이가 합쳐질 때마다 빛과 열이 나와요.',
  kid: '수소가 계속 합쳐져서!',
  name: { term: '핵융합', what: '작은 원자핵들이 꽝 부딪혀 하나로 합쳐지는 거예요. 이때 빛과 열이 나와서 해가 반짝여요!' },
  habit: '햇빛이 센 날에는 모자를 쓰고 선크림을 발라요. 해를 맨눈으로 똑바로 보지 않아요!',
  adult: '어른용 · 핵융합(nuclear fusion): 태양 중심(약 1,500만 ℃)에서 수소 원자핵 4개가 양성자-양성자 연쇄 반응으로 헬륨 원자핵 1개가 되며(양성자 2개는 중성자로 바뀜), 줄어든 질량이 에너지로 바뀐다(E = mc²). 우주 보통 물질 질량의 약 74%가 수소. 햇빛은 지구까지 약 8분 20초. 양자 한 조각: 태양 중심 온도만으로는 양성자끼리 밀어내는 전기적 장벽(쿨롱 장벽)을 넘기에 부족하지만, 양자 터널 효과로 아주 드물게 장벽을 통과해 융합하며(가모프), 양성자 수가 매우 많아(약 10^57개) 확률이 낮아도 꾸준히 빛난다.',
};

SCENES.fusion = (g, ctx) => {
  const SPACE = '#0b1026';
  g.add(starField(500, 26));
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // ── 장면 1: 수소 구름 → 해 ──
  const mkCloud = (n, c, size) => { const st = []; const pts = dotCloud(n, () => { const v = V(gauss() * 2.6, gauss() * 1.3, gauss() * 1.6); st.push(v); return v; }, c, size, .95); pts.userData.st = st; return pts; };
  const cH = mkCloud(320, '#f8fafc', .12), cHe = mkCloud(30, '#67e8f9', .16);
  const pals = [[-2.6, 1.2, 1.5], [2.4, -1, 1.2], [.6, 1.5, 2.2]].map(p => { const a = atomBall('H', 1.8, true); a.userData.st = V(...p); return a; });
  const sun1 = ball(1, emat('#fbbf24', 1.2)), glow1 = ball(1.5, new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: .25, depthWrite: false }));
  const cloudG = new THREE.Group(); cloudG.add(cH, cHe, ...pals, sun1, glow1); g.add(cloudG);
  // ── 장면 2: 해 속 꽝! ──
  const coreG = new THREE.Group(); g.add(coreG);
  const back = ball(3.8, new THREE.MeshBasicMaterial({ color: '#c2410c', transparent: true, opacity: .35, depthWrite: false })); back.position.z = -3; coreG.add(back);
  const redM = mat('#ef4444'), grayM = mat('#94a3b8'), pg = new THREE.SphereGeometry(.3, 22, 14);
  const P = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(pg, redM); coreG.add(m); return m; });
  const fM = () => new THREE.MeshBasicMaterial({ color: '#fff7ae', transparent: true, depthWrite: false });
  const flashes = [0, 1, 2].map(() => { const f = ball(.5, fM()); coreG.add(f); return f; });
  const rays = Array.from({ length: 12 }, (_, i) => { const a = arrow(.7, '#fde047', .05); a.userData.ang = i / 12 * Math.PI * 2; coreG.add(a); return a; });
  // ── 장면 3: 해 → 지구 ──
  const skyG = new THREE.Group(); g.add(skyG);
  const sun3 = ball(1.15, emat('#fbbf24', 1.2), -3.1, 0, 0), glow3 = ball(1.55, new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: .25, depthWrite: false }), -3.1, 0, 0);
  const earth = new THREE.Group(); earth.add(ball(.62, '#2563eb'), ball(.3, '#22c55e', .3, .35, .3), ball(.26, '#22c55e', -.35, -.2, .38), ball(.22, '#16a34a', .1, -.4, -.4));
  earth.position.set(3.2, 0, 0);
  const warm = ball(.82, new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: 0, depthWrite: false })); warm.position.copy(earth.position);
  const sprout = new THREE.Group(); sprout.add(cyl(.03, .03, .4, '#16a34a', 0, .2, 0)); const lf1 = ball(.09, '#4ade80', -.09, .38, 0), lf2 = ball(.09, '#4ade80', .09, .42, 0); lf1.scale.set(1.4, .6, .8); lf2.scale.set(1.4, .6, .8); sprout.add(lf1, lf2);
  sprout.position.set(3.2, .6, 0);
  const phM = emat('#fde047', 1), photons = Array.from({ length: 18 }, (_, i) => { const b = ball(.07, phM); b.userData.y = (rnd() - .5) * 1.1; b.userData.z = (rnd() - .5) * .6; skyG.add(b); return b; });
  skyG.add(sun3, glow3, earth, warm, sprout);
  const L = (s, z, c, x, y, w = 0) => { const l = label(s, z, c); l.position.set(x, y, w); g.add(l); return l; };
  const lH = L('수소가 제일 많아요', .42, '#fff', 0, 2.4), lPull = L('뭉쳐요!', .5, '#fde047', 0, 2.2), lSun = L('해 탄생!', .55, '#fde047', 0, 2);
  const lBang1 = L('꽝!', .55, '#fff7ae', 0, 1.9), lBang2 = L('꽝!', .55, '#fff7ae', 0, -.1), lHe = L('헬륨 탄생!', .5, '#fde047', 0, 1.6), lLight = L('빛과 열', .45, '#fff7ae', 2.6, -1.7);
  const lRay = L('빛과 열', .42, '#fde047', 0, 1.1), lMin = L('8분 만에 도착!', .4, '#fff', 2.9, 1.6), lWarm = L('따뜻해요', .42, '#fdba74', 3.2, -1.2);
  // ── ⚛️ 양자 한 조각 (장면 4): 해 속 빨간 수소 둘 사이 초록 언덕, 아주 가끔 쏙 ──
  const tunG = new THREE.Group(); g.add(tunG);
  const back4 = ball(3.8, new THREE.MeshBasicMaterial({ color: '#c2410c', transparent: true, opacity: .32, depthWrite: false })); back4.position.z = -3; tunG.add(back4);
  const hill = mesh(new THREE.SphereGeometry(1.1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), tmat('#86efac', .75), 0, -.9, 0); hill.scale.set(1, 1.05, .45); tunG.add(hill);
  const HB = -.9, HR = 1.1, PR4 = .28, hillY = x => HB + PR4 + (Math.abs(x) < HR ? 1.05 * Math.sqrt(1 - (x / HR) ** 2) : 0);
  const floorLine = box(7.4, .05, .3, '#fdba74', 0, HB - .02, 0); tunG.add(floorLine);
  const pLM = new THREE.MeshStandardMaterial({ color: '#ef4444', transparent: true, roughness: .5 }), pRM = mat('#ef4444');
  const pL = new THREE.Mesh(pg, pLM), pR = new THREE.Mesh(pg, pRM); tunG.add(pL, pR);
  const ghost = line([[-.75, -.2, .35], [.75, -.2, .35]], '#22c55e', true); tunG.add(ghost);
  const merged = ball(.42, emat('#fb923c', .8)); tunG.add(merged);
  const mFlash = ball(.5, fM()); tunG.add(mFlash);
  const rays4 = Array.from({ length: 10 }, (_, i) => { const a = arrow(.6, '#fde047', .05); a.userData.ang = i / 10 * Math.PI * 2; tunG.add(a); return a; });
  const twinkles = Array.from({ length: 26 }, () => { const b = ball(.13, emat('#fde047', 1.2)); const ang = rnd() * Math.PI * 2, r = 1 + rnd() * 2.4; b.position.set(Math.cos(ang) * r, Math.sin(ang) * r * .8, -.6); b.userData.ph = rnd(); b.userData.sp = .5 + rnd() * .7; tunG.add(b); return b; });
  const lT1 = L('밀어내는 언덕', .4, '#86efac', 0, 1.15), lT2 = L('아주 가끔 쏙!', .46, '#fde047', .2, 1.0), lT3 = L('알맹이가 많아서 늘 반짝!', .42, '#fde047', 0, 3.1);
  const all = [cloudG, coreG, skyG, tunG, lH, lPull, lSun, lBang1, lBang2, lHe, lLight, lRay, lMin, lWarm, lT1, lT2, lT3];

  const cloudScene = t => {
    cloudG.visible = true; const c = seg(t, 2.4, 6.2), sw = t * .25 + c * 2.2, cs = Math.cos(sw), sn = Math.sin(sw), k = lerp(1, .1, c);
    for (const pts of [cH, cHe]) {
      const arr = pts.geometry.attributes.position.array, st = pts.userData.st;
      st.forEach((v, i) => { const x = v.x * k, z = v.z * k; arr[i * 3] = x * cs - z * sn; arr[i * 3 + 1] = v.y * k; arr[i * 3 + 2] = x * sn + z * cs; });
      pts.geometry.attributes.position.needsUpdate = true; pts.material.opacity = .95 * (1 - seg(t, 6, 7));
    }
    pals.forEach((a, i) => { a.visible = c < .9; a.position.copy(a.userData.st).multiplyScalar(k); a.position.y += .15 * Math.sin(t * 2 + i); a.scale.setScalar(lerp(1, .3, c)); wobble(a, t, 1); });
    const s = seg(t, 5.4, 7); sun1.visible = glow1.visible = s > 0; sun1.scale.setScalar(.05 + s); glow1.scale.setScalar((.05 + s) * pulse(t * .6)); sun1.material.emissiveIntensity = 1.2 * s;
    lH.visible = t < 2.5; lPull.visible = t > 2.6 && t < 5.6; lSun.visible = t > 6.6;
  };
  const coreScene = t => {
    coreG.visible = true;
    const jig = (i, amp) => V(amp * Math.sin(t * 13 + i * 2), amp * Math.cos(t * 11 + i * 3), 0);
    const tA = 2.5, tB = 5, tC = 7.4;
    const meet = (from, to, t0, t1) => { const u = clamp((t - t0) / (t1 - t0), 0, 1); return from.clone().lerp(to, u * u); };
    // 위 짝, 아래 짝
    const top = [meet(V(-3, 1.5, 0), V(-.3, 1, 0), .6, tA), meet(V(3, 1.5, 0), V(.3, 1, 0), .6, tA)];
    const bot = [meet(V(-3, -1.5, 0), V(-.3, -1, 0), 2.8, tB), meet(V(3, -1.5, 0), V(.3, -1, 0), 2.8, tB)];
    const fuse = seg(t, 6, tC);
    const fin = [V(-.3, .3, 0), V(.3, .3, 0), V(-.3, -.3, 0), V(.3, -.3, 0)];
    [...top, ...bot].forEach((p, i) => { p.lerp(fin[i], fuse * fuse); });
    const spin = t > tC ? (t - tC) * 1.2 : 0, cs = Math.cos(spin), sn = Math.sin(spin);
    [...top, ...bot].forEach((p, i) => {
      if (t < (i < 2 ? .6 : 2.8)) p.add(jig(i, .08));
      if (spin) { const x = p.x, y = p.y; p.x = x * cs - y * sn; p.y = x * sn + y * cs; }
      P[i].position.copy(p);
    });
    P[1].material = t > tA ? grayM : redM; P[3].material = t > tB ? grayM : redM;
    [[tA, V(0, 1, 0), 1], [tB, V(0, -1, 0), 1], [tC, V(0, 0, 0), 2.2]].forEach(([t0, at, big], i) => {
      const k = (t - t0) / .7, f = flashes[i]; f.visible = k >= 0 && k < 1; f.position.copy(at); f.scale.setScalar((.5 + 2 * k) * big); f.material.opacity = .9 * (1 - k);
    });
    lBang1.visible = t > tA && t < tA + 1.3; lBang2.visible = t > tB && t < tB + 1.3; lBang2.position.set(0, -1.9, 0);
    lHe.visible = t > tC + .2; lLight.visible = t > tC + .8;
    rays.forEach((a, i) => {
      a.visible = t > tC; const k = ((t - tC) * .9 + (i % 2) * .5) % 1, ang = a.userData.ang, d = V(Math.cos(ang), Math.sin(ang), 0);
      a.position.copy(d).multiplyScalar(.8 + 2.6 * k); a.rotation.z = ang + Math.PI / 2; a.scale.setScalar(.6 + .6 * k);
    });
    back.material.opacity = .3 + .15 * seg(t, tC, tC + .5) * (1 - seg(t, tC + 1, 11));
  };
  const skyScene = t => {
    skyG.visible = true; sun3.scale.setScalar(pulse(t * .5)); glow3.scale.setScalar(pulse(t * .7));
    earth.rotation.y = t * .6;
    photons.forEach((b, i) => { const k = ((t * .4) + i / photons.length) % 1; b.visible = t > .4; b.position.set(lerp(-1.85, 2.55, k), b.userData.y * (1 - k * .7), b.userData.z); });
    const w = seg(t, 2.5, 5); warm.material.opacity = .3 * w * pulse(t * .5);
    sprout.visible = t > 4.2; sprout.scale.setScalar(Math.max(.01, seg(t, 4.2, 7.2) * 1.4)); sprout.rotation.z = .1 * Math.sin(t * 2);
    lRay.visible = t > .8; lMin.visible = t > 2.6; lWarm.visible = t > 4.6;
  };
  const tunnelScene = t => {
    tunG.visible = true; pR.visible = pL.visible = true;
    // 왼쪽 빨간 알맹이: 두 번은 언덕을 못 넘고 데굴, 세 번째는 쏙 통과
    const tries = [[0, 2], [2, 4]];
    let x = -3, op = 1;
    for (const [a, b] of tries) if (t >= a && t < b) { const u = (t - a) / (b - a), up = Math.sin(u * Math.PI); x = lerp(-3, -.72, up); }
    if (t >= 4) {
      const u1 = seg(t, 4, 5.1), u2 = seg(t, 5.1, 5.9), u3 = seg(t, 5.9, 6.5);
      if (t < 5.1) x = lerp(-3, -.72, u1); else if (t < 5.9) { x = lerp(-.72, .72, u2); op = .25 + .75 * Math.abs(u2 * 2 - 1); } else x = lerp(.72, 1.45, u3);
    }
    const yL = t >= 5.1 && t < 5.9 ? HB + PR4 + .55 : hillY(x);
    pL.position.set(x, yL, .35); pLM.opacity = op; pLM.transparent = true;
    pR.position.set(1.75 + .04 * Math.sin(t * 12), HB + PR4, .35);
    ghost.visible = t > 5 && t < 6.2;
    // 6.5초: 합쳐져요 → 빛
    const fused = t >= 6.5;
    if (fused) { pL.visible = pR.visible = false; }
    merged.visible = fused; merged.position.set(1.6, HB + .42, .35); merged.scale.setScalar(pulse(t));
    const kf = (t - 6.5) / .7; mFlash.visible = kf >= 0 && kf < 1; mFlash.position.copy(merged.position); mFlash.scale.setScalar(.6 + 2 * kf); mFlash.material.opacity = .9 * (1 - kf);
    rays4.forEach((a, i) => { a.visible = fused; const k = ((t - 6.5) * .9 + (i % 2) * .5) % 1, ang = a.userData.ang, d = V(Math.cos(ang), Math.sin(ang), 0); a.position.copy(merged.position).add(d.multiplyScalar(.5 + 1.4 * k)); a.rotation.z = ang + Math.PI / 2; a.scale.setScalar(.5 + .5 * k); });
    // 7.6초~: 해 속 여기저기 늘 비슷하게 반짝 (하나하나는 언제일지 몰라요)
    twinkles.forEach(b => { const k = (t * b.userData.sp + b.userData.ph) % 1; b.visible = t > 7.4 && k < .22; b.scale.setScalar(.6 + 2 * k); });
    lT1.visible = t < 5; lT2.visible = t > 5.1 && t < 7.4; lT3.visible = t > 7.6;
    back4.material.opacity = .3 + .12 * seg(t, 7.4, 8);
  };
  const draw = (t, ph) => {
    ctx.bg(SPACE); hideAll(...all);
    if (ph === 1) cloudScene(t); else if (ph === 3) skyScene(t); else if (ph === 4) tunnelScene(t); else coreScene(t);
  };
  draw.spots = {
    1: [['🔍 수소 친구', pals[2], 2.4, '우주에서 가장 많은 원자, 수소예요'], ['🔍 뭉치는 곳', [0, 0, 0], 3.2, '수소들이 모이고 모이면 뜨거워져서 반짝 빛나요']],
    2: [['🔍 꽝 부딪히는 곳', [0, 1, 0], 2.4, '수소 알맹이 둘이 꽝! 하나는 회색으로 바뀌어요'], ['🔍 헬륨', [0, 0, 0], 2.2, '빨강 둘, 회색 둘이 붙은 헬륨이에요']],
    3: [['🔍 지구', [3.2, .2, 0], 2.3, '햇빛을 받은 지구에서 새싹이 자라요'], ['🔍 해', [-3.1, 0, 0], 4, '해는 쉬지 않고 빛과 열을 내보내요']],
    0: [['🔍 꽝 부딪히는 곳', [0, 1, 0], 2.4], ['🔍 헬륨', [0, 0, 0], 2.2]],
    4: [['🔍 쏙 통과하는 곳', [.3, -.2, 0], 4.4, '힘이 모자라도 아주 가끔 초록 언덕을 쏙 통과해요', null, { loop: [4.6, 7.2], slow: .5 }], ['🔍 반짝이는 해 속', [0, .3, 0], 6, '하나하나는 언제일지 몰라도, 아주 많아서 늘 반짝여요', null, { loop: [7.4, 10], slow: .5 }]],
  };
  draw.cam = { 4: [[4.6, 0], [7.3, -1]] };
  return draw;
};
