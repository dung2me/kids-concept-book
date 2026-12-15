// 양자물리 2권 9. 질량 — 하늘색 눈덩이 더미(꾹) · 펌프(뜨끈) → 눈덩이가 수소 알갱이로 바뀌어 꾹 모이고 뜨끈해지면 별이 켜져요
// 색 짝: 하늘색 눈덩이 = 하늘색 수소 알갱이 / 파란 "꾹" 화살표 = 파란 "꾹" 화살표 / 주황 뜨끈한 공기 = 주황 뜨끈한 가운데
const Q2D = {
  naming: () => typeof mode !== 'undefined' && mode === 'name',
  rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; },
  SKY: '#a5d8ff', BLUE: '#2563eb', HOT: '#f97316', SPACE: '#0b1026',
};

LESSONS[9] = {
  scene: 'q2_mass', law: '얼마나 모여야 별이 될까', title: '눈덩이 더미와 별',
  cam: [0, 1.5, 7.2], tgt: [0, 1.0, 0], fit: 1.15, T: 13.5,
  story: '지난번엔 해 속 알갱이가 아주 많아서 날마다 똑같이 빛났지요? 오늘은 보리와 친구들이 하늘색 눈덩이를 쌓아요. 얼마나 모여야 별이 켜질까요?',
  watch: [
    ['보리와 두리가 하늘색 눈덩이를 쌓아요. 많이 쌓을수록 맨 아래 눈덩이가 꾹 눌려 납작해져요.', 12, '🔍 「꾹 눌린 아래」를 누르면 눌리는 모습이 천천히 되풀이돼요'],
    ['눈 더미 옆에서 꿀이가 펌프를 꾹꾹 눌러요. 꾹 눌린 공기 알갱이는 주황색으로 뜨끈해져요!', 11, '🔍 「꾹꾹 펌프」를 누르면 알갱이가 주황색으로 바뀌는 순간이 천천히 되풀이돼요'],
    ['하늘색 눈덩이가 하늘색 수소 알갱이로 바뀌어요! 우주에서 수소가 아주아주 많이 모이면, 눈 더미처럼 가운데가 꾹 눌려요.', 13, '🔍 「바뀌는 눈덩이」를 누르면 눈덩이가 수소 알갱이로 바뀌는 순간이 천천히 되풀이돼요'],
    ['꾹 눌린 가운데는 펌프처럼 주황색으로 뜨끈뜨끈! 아주 뜨거워지면 별이 반짝 켜져요.', 12, '🔍 「뜨끈한 가운데」를 누르면 별이 켜지는 순간이 천천히 되풀이돼요'],
    ['수소가 조금 모자라게 모인 목성은 덜 눌려서, 덜 뜨거워요. 그래서 별이 못 켜졌어요.', 11, '🔍 「목성」을 누르면 덜 뜨거운 가운데가 천천히 되풀이돼요'],
    ['⚛️ 양자 한 조각 · 별 속을 크게 보면, 뜨끈해도 하늘색 수소 알갱이는 서로 밀어내는 초록 언덕을 못 넘어요. 그런데 아주 가끔 쏙! 알갱이가 아주 많아서 별이 계속 빛나요.', 11, '🔍 「쏙 통과하는 곳」을 누르면 언덕을 쏙 지나 합쳐지는 순간이 천천히 되풀이돼요'],
  ],
  q: '눈덩이를 많이 쌓으면 맨 아래 눈덩이는?',
  choices: [['🫓', '아래가 꾹 눌려요!'], ['🎈', '위로 둥둥 떠올라요!'], ['😐', '그대로 똑같아요!']], answer: 0,
  hint: '보리가 눈덩이를 쌓을 때 맨 아래 눈덩이 모양을 잘 봐요. 파란 화살표가 꾹 눌렀지요?',
  q2: '하늘색 수소 알갱이가 아주 많이 모이면?',
  choices2: [['⭐', '뜨끈해져 별이 켜져요!'], ['💨', '흩어져서 모두 사라져요!'], ['🧊', '차갑게 꽁꽁 얼어붙어요!']], answer2: 0,
  hint2: '눈 더미처럼 가운데가 꾹 눌리고, 펌프처럼 주황색으로 뜨끈해졌지요?',
  kid: '꾹 눌려서 뜨끈해지면 별이 켜져요!',
  name: { term: '질량', kid: '얼마나 모였나', what: '물건에 든 것이 얼마나 많은지예요. 수소가 아주 많이 모여야 꾹 눌리고 뜨끈해져서 별이 켜져요!' },
  habit: '자전거 펌프는 어른과 함께 써요. 뜨거워지면 손으로 만지지 않아요.',
  adult: '어른용 · 질량(mass): 물체에 든 물질의 양. 기체 구름은 자기 중력으로 수축하며(눈 더미의 아래가 눌리는 것) 중심이 뜨거워지고(공기를 압축하면 뜨거워지는 단열 압축과 같은 원리), 중심이 약 1000만 K를 넘으면 수소 핵융합이 켜져 별이 된다. 점화에 필요한 최소 질량은 약 0.075~0.08 태양질량(목성의 약 75~80배)이고, 이보다 작으면 갈색 왜성이 된다. 목성은 그 약 1/80이라 별이 되지 못했다. 태양 질량은 지구의 약 33만 배, 중심 온도 약 1500만 K. 양자 한 조각: 중심 약 1500만 K에서도 양성자는 서로 밀어내는 전기적 장벽(쿨롱 장벽)을 넘기에 에너지가 모자라지만, 양자 터널 효과로 아주 드물게 장벽을 통과해 융합한다(가모프, 1928). 양성자 수가 매우 많아(약 10^57개) 개별 사건은 드물어도 별은 꾸준히 빛난다.',
};

SCENES.q2_mass = (g, ctx) => {
  const S = new THREE.Group(), P = new THREE.Group(), U = new THREE.Group(); g.add(S, P, U);
  const tmpC = new THREE.Color(), cSky = new THREE.Color(Q2D.SKY), cHot = new THREE.Color(Q2D.HOT), cYel = new THREE.Color('#fde047');
  const cBg = new THREE.Color(BOOK.sceneBg), cSpace = new THREE.Color(Q2D.SPACE);
  const heatCol = (k, out) => (k < .6 ? out.copy(cSky).lerp(cHot, k / .6) : out.copy(cHot).lerp(cYel, (k - .6) / .4));

  // ── 눈 더미 모양 (시간만으로 정해져요) ──
  const R = .34, GAP = .7, sg = new THREE.SphereGeometry(R, 22, 14);
  const slots = []; for (const [cnt, L] of [[4, 0], [3, 1], [2, 2], [1, 3]]) for (let i = 0; i < cnt; i++) slots.push({ x: (i - (cnt - 1) / 2) * GAP, L });
  const arrive = k => .6 + k * .75;
  const pilePose = t => {   // [{pos, scale}] + 꼭대기 높이
    const got = slots.map((_, k) => t >= arrive(k) + .55);
    const sq = [0, 1, 2, 3].map(L => 1 - .075 * slots.filter((s, k) => s.L > L && got[k]).length);
    const ys = []; let y = 0; for (let L = 0; L < 4; L++) { ys.push(y + R * sq[L] * .95); y += 2 * R * sq[L] * .86; }
    return { top: y, list: slots.map((s, k) => {
      const ta = arrive(k), from = k % 2 ? V(1.8, 1.0, .7) : V(-1.8, 1.0, .7), to = V(s.x, ys[s.L], 0);
      if (t < ta) return { v: false };
      if (t < ta + .55) { const u = ease((t - ta) / .55), p = from.clone().lerp(to, u); p.y += 1.2 * Math.sin(Math.PI * u); return { v: true, pos: p, sc: V(1, 1, 1) }; }
      return { v: true, pos: to, sc: V(1 + (1 - sq[s.L]) * .55, sq[s.L], 1 + (1 - sq[s.L]) * .3) };
    }) };
  };
  const mkPile = (par) => slots.map(() => { const m = new THREE.Mesh(sg, mat(Q2D.SKY)); par.add(m); return m; });
  const placePile = (meshes, t, off = V(), s = 1) => { const pp = pilePose(t); meshes.forEach((m, k) => { const o = pp.list[k]; m.visible = o.v; if (o.v) { m.position.copy(o.pos).multiplyScalar(s).add(off); m.scale.copy(o.sc).multiplyScalar(s); } }); return pp; };

  // ── 펌프 (꿀이 펌프, 우주 장면의 생각 풍선 속 작은 펌프 둘 다) ──
  const mkPump = (par, s, seed) => {
    const G = new THREE.Group(); G.scale.setScalar(s); par.add(G);
    G.add(box(1, .08, .55, '#475569', 0, .04, 0));
    const tubeM = tmat('#cbd5e1', .38); G.add(cyl(.22, .22, 1.35, tubeM, 0, .76, 0));
    const piston = cyl(.19, .19, .06, '#334155', 0, .8, 0), rodM = rod(.04, '#64748b'), handle = box(.9, .1, .12, '#ef4444', 0, 2, 0);
    G.add(piston, rodM, handle);
    const hose = mesh(new THREE.TorusGeometry(.5, .035, 8, 24, Math.PI * 1.2), '#1f2937', .55, .35, 0); hose.rotation.z = Math.PI * 1.1; G.add(hose);
    const airM = mat(Q2D.SKY), rA = Q2D.rnd(seed);
    const air = Array.from({ length: 16 }, () => { const m = ball(.055, airM); m.userData.p = [rA() * 2 - 1, rA() * 2 - 1, rA(), rA() * 6]; G.add(m); return m; });
    const heat = [0, 1, 2].map(() => { const m = ball(.07, tmat(Q2D.HOT, .8)); G.add(m); return m; });
    return { G, at(t, w) {
      const py = .8 + .45 * Math.cos(2 * Math.PI * t / 1.1);
      piston.position.y = py; handle.position.y = py + 1.05; stick(rodM, V(0, py, 0), V(0, py + 1.05, 0));
      heatCol(w * .6, tmpC); airM.color.copy(tmpC);
      air.forEach(m => { const [ax, az, fy, ph] = m.userData.p, j = .015 + .045 * w, f = 8 + 26 * w;
        m.position.set(.12 * ax + j * Math.sin(t * f + ph), .14 + fy * (py - .2) + j * Math.cos(t * f * 1.3 + ph), .12 * az * .7); });
      heat.forEach((m, k) => { const u = (t * .7 + k / 3) % 1; m.visible = w > .45; m.position.set(.35 + .08 * Math.sin(u * 9 + k), .3 + 1.3 * u, .25); m.material.opacity = .85 * (1 - u); });
      return py;
    } };
  };

  // ── ① 눈덩이 쌓기 ──
  S.add(floor(8.4, 4, '#f1f5f9'));
  const bori = animal('bear', '#c68642', .9), duri = animal('rabbit', '#f5f5f4', .9);
  bori.position.set(-2.1, 0, .7); duri.position.set(2.1, 0, .7); S.add(bori, duri);
  const snow = mkPile(S);
  const down = arrow(.8, Q2D.BLUE); S.add(down);
  const kk = label('꾹!', .55, '#fde047'); kk.position.set(0, .2, .9); S.add(kk);
  const many = label('많이 쌓아요', .42, '#fde047'); many.position.set(0, 3.5, 0); S.add(many);
  const snowAt = (t) => {
    const nm = Q2D.naming(), pp = placePile(snow, t);
    const kNow = slots.findIndex((_, k) => t >= arrive(k) && t < arrive(k) + .4);
    bori.userData.armR.rotation.z = kNow >= 0 && kNow % 2 === 0 ? -2.2 : -.2;
    duri.userData.armL.rotation.z = kNow >= 0 && kNow % 2 === 1 ? 2.2 : .2;
    [bori, duri].forEach((a, i) => { a.rotation.y = i ? -Math.PI / 2.6 : Math.PI / 2.6; waddle(a, t + i, .15); });
    const full = t > arrive(9) + .6;
    bori.position.y = duri.position.y = full ? .15 * Math.abs(Math.sin((t - 8) * 6)) : 0;
    down.visible = t > 5 && !nm; down.position.set(0, pp.top + .9, 0); down.scale.setScalar(pulse(t));
    kk.visible = t > 5; kk.scale.set(kk.userData.base[0] * pulse(t), kk.userData.base[1] * pulse(t), 1);
    many.visible = t < 5 && !nm;
  };

  // ── ② 눈 더미 옆 펌프 ──
  P.add(floor(8.4, 4, '#f1f5f9'));
  const snow2 = mkPile(P), pileOff = V(-1.9, 0, 0);
  const down2 = arrow(.6, Q2D.BLUE); down2.position.set(-1.9, 2.25, 0); P.add(down2);
  const ggul = animal('pig', '#f9a8d4', 1.2); ggul.position.set(.15, 0, .3); ggul.rotation.y = Math.PI / 2.4; P.add(ggul);
  const pump = mkPump(P, 1.35, 7); pump.G.position.set(1.5, 0, 0);
  const warmL = label('뜨끈해요!', .44, '#fde047'); warmL.position.set(2.8, 1.7, .3);
  const pushL = label('꾹꾹!', .44, '#fde047'); pushL.position.set(1.3, 3.6, 0); P.add(warmL, pushL);
  const pumpAt = (t) => {
    const nm = Q2D.naming(), w = seg(t, .8, 7.5);
    placePile(snow2, 99, pileOff, .72); down2.scale.setScalar(.8 * pulse(t));
    pump.at(t, w);
    ggul.userData.armR.rotation.z = -2.4; ggul.userData.armL.rotation.z = 2.4;
    ggul.position.y = .06 * (1 - Math.cos(2 * Math.PI * t / 1.1)) - .05; waddle(ggul, t, .1);
    warmL.visible = w > .6 && !nm; pushL.visible = t < 6 && !nm;
  };

  // ── ③④⑤ 우주 ──
  const stars = starField(350, 26); stars.material.transparent = true; U.add(stars);
  const mkCloud = (n, seed, size = .1) => {
    const r = Q2D.rnd(seed), dots = Array.from({ length: n }, () => [new THREE.Vector3().randomDirection(), .35 + .65 * Math.cbrt(r()), r() * 6, r()]);
    const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: Q2D.SKY, size, transparent: true, depthWrite: false })); U.add(pts);
    const coreM = emat(Q2D.SKY, .9); coreM.transparent = true; const core = ball(.32, coreM); U.add(core);
    return { pts, pos, geo, dots, core, coreM, render(t, c, gather, Rr, heat, alpha = 1) {
      dots.forEach(([d, f, ph, dl], i) => {
        const gi = clamp((gather - dl * .6) / .4, 0, 1), RR = lerp(6.5, Rr, ease(gi)), j = .05 * Math.sin(t * (3 + 4 * heat) + ph) * (1 + 2 * heat);
        pos[i * 3] = c.x + d.x * RR * f + j; pos[i * 3 + 1] = c.y + d.y * RR * f + j; pos[i * 3 + 2] = c.z + d.z * RR * f;
      });
      geo.attributes.position.needsUpdate = true;
      heatCol(heat * .6, tmpC); pts.material.color.copy(tmpC); pts.material.opacity = .9 * alpha * clamp(gather * 3, 0, 1);
      heatCol(heat, tmpC); coreM.color.copy(tmpC); coreM.emissive.copy(tmpC);
      core.position.copy(c); core.visible = heat > .12 && alpha > .02; core.scale.setScalar((.4 + 1.1 * heat) * (1 + .08 * Math.sin(t * 8) * heat)); coreM.opacity = (.9 * seg(heat, .12, .35)) * alpha;
    } };
  };
  const big = mkCloud(150, 3), small = mkCloud(55, 11, .085);
  // 바뀌는 눈 더미: 눈덩이(하늘색) → 같은 자리 같은 색 수소 알갱이(눈 달린 친구)
  const mFloor = floor(4.2, 2.4, '#f1f5f9'); U.add(mFloor);
  const snow3 = mkPile(U);
  const hyd = slots.map(() => { const c = critter(R, Q2D.SKY, { squash: 1 }); const bm = c.userData.body.children[0].material; bm.emissive = new THREE.Color(Q2D.SKY); bm.emissiveIntensity = .35; U.add(c); return c; });
  const sph = slots.map((_, k) => new THREE.Vector3().randomDirection().multiplyScalar(.9 + .1 * (k % 3)));
  const CEN = V(0, 1.2, 0);
  const inArr = [0, 1, 2, 3, 4, 5].map(k => { const a = arrow(.7, Q2D.BLUE); a.userData.k = k; U.add(a); return a; });
  // 별과 목성
  const sun = new THREE.Group(); U.add(sun);
  sun.add(ball(.8, emat('#fde047', 1)), ball(1.05, tmat('#fbbf24', .28)));
  const rays = new THREE.Group(); sun.add(rays);
  for (let k = 0; k < 10; k++) { const r = rod(.035, emat('#fde68a', 1)); const a = k / 10 * Math.PI * 2; stick(r, V(Math.cos(a), Math.sin(a), 0), V(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0)); rays.add(r); }
  const jup = new THREE.Group(); U.add(jup);
  jup.add(ball(.55, '#d6a76c'));
  for (const y of [-.18, .12]) { const b = mesh(new THREE.TorusGeometry(Math.sqrt(.55 * .55 - y * y) + .005, .045, 8, 40), '#9a5b2a', 0, y, 0); b.rotation.x = Math.PI / 2; jup.add(b); }
  jup.add(ball(.09, '#b45309', .3, -.18, .47));
  // 생각 풍선 속 작은 펌프 (펌프처럼 뜨끈!)
  const bub = new THREE.Group(); bub.position.set(-2.75, 2.15, -.3); U.add(bub);
  bub.add(mesh(new THREE.CircleGeometry(.95, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .92 })));
  for (const [x, y, r] of [[.55, -1.05, .16], [.85, -1.35, .09]]) bub.add(mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .92 }), x, y, 0));
  const mini = mkPump(bub, .5, 21); mini.G.position.set(-.1, -.72, .05);
  const lMorph = label('눈덩이 → 수소', .4, '#bae6fd'); lMorph.position.set(0, 3.0, 0);
  const lPress = label('눈 더미처럼 꾹!', .44, '#93c5fd'); lPress.position.set(0, 3.0, 0);
  const lHot = label('펌프처럼 뜨끈!', .44, '#fdba74'); lHot.position.set(.6, 2.9, 0);
  const lStar = label('별이 켜졌어요!', .44, '#fde047'), lJup = label('조금 모자라요', .4, '#fdba74');
  U.add(lMorph, lPress, lHot, lStar, lJup);

  const space = (k) => { tmpC.copy(cBg).lerp(cSpace, k); ctx.bg(tmpC); stars.material.opacity = k; };
  const hideU = () => { small.pts.visible = small.core.visible = false; jup.visible = sun.visible = bub.visible = false; hideAll(lMorph, lPress, lHot, lStar, lJup, ...inArr); };
  const showSun = (c, on, t, s = 1) => { sun.visible = on > 0; sun.position.copy(c); sun.scale.setScalar(s * (.2 + .8 * ease(on) + .03 * Math.sin(t * 5))); rays.rotation.z = t * .5; };
  const arrowsIn = (c, Rr, t, vis) => inArr.forEach(a => { const ang = a.userData.k / 6 * Math.PI * 2 + .3; a.visible = vis; if (!vis) return;
    const d = V(Math.cos(ang), Math.sin(ang), 0); a.position.copy(c).addScaledVector(d, Rr + .95 + .12 * Math.sin(t * 6)); a.scale.setScalar(.8); });
  // 화살표 기본 방향은 아래(-y): 바깥 점에서 가운데로 향하려면 -d 방향 → rotation.z = atan2(-d.y,-d.x)+π/2
  const aim = () => inArr.forEach(a => { const ang = a.userData.k / 6 * Math.PI * 2 + .3; a.rotation.z = Math.atan2(-Math.sin(ang), -Math.cos(ang)) + Math.PI / 2; });

  // ③ 눈덩이가 수소로 바뀌고 꾹 모여요 (0~13)
  const morphAt = (t) => {
    const nm = Q2D.naming(), bgK = seg(t, .3, 2.6), fade = seg(t, 2.2, 4.6), toS = seg(t, 4.6, 6.6), gather = seg(t, 5.6, 9.2);
    hideU(); space(bgK);
    mFloor.visible = bgK < 1; setOpacity(mFloor, 1 - bgK);
    const pp = pilePose(99);
    const Rr = lerp(2.0, 1.3, seg(t, 9.2, 12.6)), shrink = Rr / 2.0;
    snow3.forEach((m, k) => { const o = pp.list[k]; m.visible = fade < 1; m.position.copy(o.pos); m.scale.copy(o.sc); m.material.transparent = true; m.material.opacity = 1 - fade; });
    hyd.forEach((h, k) => {
      const o = pp.list[k]; h.visible = fade > 0; setOpacity(h, fade); h.userData.body.children[0].material.color.copy(cSky); h.userData.body.children[0].material.emissive.copy(cSky);
      const target = CEN.clone().addScaledVector(sph[k], 1.7 * shrink);
      h.position.copy(o.pos).lerp(target, ease(toS)); h.scale.setScalar(lerp(1, .55, ease(toS)) * (1 - .25 * (1 - shrink)));
      wobble(h, t + k, .6);
    });
    big.pts.visible = true; big.render(t, CEN, gather, Rr, 0);
    arrowsIn(CEN, Rr, t, t > 9 && !nm); aim();
    lMorph.visible = fade > .2 && toS < .9 && !nm; lPress.visible = t > 9 && !nm;
  };
  // ④ 가운데가 뜨끈해지다 별이 켜져요 (0~12), R0: 시작 반지름
  const heatAt = (t, R0 = 1.3) => {
    const nm = Q2D.naming(), heat = seg(t, .8, 8.6), on = seg(t, 8.6, 9.6), Rr = lerp(R0, .6, seg(t, 0, 8.6));
    hideU(); space(1); mFloor.visible = false; snow3.forEach(m => m.visible = false);
    hyd.forEach((h, k) => { h.visible = on < .6; setOpacity(h, 1 - on); h.position.copy(CEN).addScaledVector(sph[k], 1.7 * Rr / 2); h.scale.setScalar(.55 * (1 - .25 * (1 - Rr / 2))); wobble(h, t * (1 + 2 * heat) + k, .6 + heat);
      const bm = h.userData.body.children[0].material; bm.color.copy(heatCol(heat * .6, tmpC)); bm.emissive.copy(tmpC); });
    big.pts.visible = true; big.render(t, CEN, 1, Rr, heat, 1 - on);
    showSun(CEN, on, t);
    arrowsIn(CEN, Rr, t, on < .3 && !nm); aim();
    bub.visible = !nm && on < 1; mini.at(t, heat);
    lHot.visible = heat > .15 && on < .5 && !nm; lStar.visible = on > .7 && !nm; lStar.position.set(0, 2.85, 0);
  };
  // ⑤ 많이 모인 별 vs 조금 모인 목성 (0~11)
  const twoAt = (t) => {
    const nm = Q2D.naming(), shr = seg(t, 0, 7.5), heat = seg(t, 1, 7.5), on = seg(t, 7.5, 8.5);
    hideU(); space(1); mFloor.visible = false; snow3.forEach(m => m.visible = false); hyd.forEach(h => h.visible = false);
    const cA = V(-1.8, 1.2, 0), cB = V(2.0, 1.2, 0);
    big.pts.visible = true; big.render(t, cA, 1, lerp(1.6, .5, shr), heat, 1 - on);
    small.pts.visible = true; small.render(t, cB, 1, lerp(1.0, .42, shr), heat * .35, 1 - on);
    showSun(cA, on, t, .85);
    jup.visible = on > 0; jup.position.copy(cB); jup.scale.setScalar(ease(on)); jup.rotation.y = t * .6;
    lStar.visible = on > .7 && !nm; lStar.position.set(-1.8, 2.6, 0);
    lJup.visible = on > .7 && !nm; lJup.position.set(2.0, 2.2, 0);
  };

  // ── ⑥ 양자 한 조각: 별 속 하늘색 수소 알갱이가 초록 언덕을 아주 가끔 쏙 (2권 8편 터널) ──
  const TG = new THREE.Group(); TG.position.copy(CEN).add(V(0, -.35, .2)); U.add(TG);
  const coreBg = mesh(new THREE.SphereGeometry(2.3, 32, 20), tmat('#fdba74', .2)); coreBg.position.set(0, .35, -.4); TG.add(coreBg);
  TG.add(box(3.6, .05, .5, '#fb923c', 0, -.025, 0));
  const hill = mesh(new THREE.SphereGeometry(.62, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), tmat('#86efac', .85)); TG.add(hill);
  const HR = .62, PR = .2;
  const hA = critter(PR, Q2D.SKY, { squash: 1 }), hB = critter(PR, Q2D.SKY, { squash: 1 }); TG.add(hA, hB);
  hB.rotation.y = -.5; hA.rotation.y = .5;
  const merged = new THREE.Group(); merged.add(ball(.26, emat('#fde047', 1))); const mRays = new THREE.Group(); merged.add(mRays); TG.add(merged);
  for (let k = 0; k < 8; k++) { const r = rod(.025, emat('#fde68a', 1)); const a = k / 8 * Math.PI * 2; stick(r, V(Math.cos(a) * .32, Math.sin(a) * .32, 0), V(Math.cos(a) * .55, Math.sin(a) * .55, 0)); mRays.add(r); }
  const tFlash = ball(.35, tmat('#fef9c3', .8)); TG.add(tFlash);
  const tDash = line([[-.33, PR + .52, .05], [.33, PR + .52, .05]], '#f8fafc', true); TG.add(tDash);
  const tw = Array.from({ length: 16 }, (_, k) => { const m = ball(.1, emat('#ffffff', 1)); const dd = new THREE.Vector3().randomDirection(); dd.z = Math.abs(dd.z) + .3; m.userData.d = dd.normalize().multiplyScalar(.86 + .12 * ((k * 37) % 10) / 10); m.userData.ph = (k * .61) % 1; U.add(m); return m; });
  const lHill = label('꾹 밀어내요', .34, '#bbf7d0'), lSok = label('아주 가끔 쏙!', .4, '#fde047'), lJoin = label('합쳐져요!', .4, '#fde047'), lMany = label('아주 많아서 계속 반짝!', .38, '#fde047');
  lHill.position.set(0, 1.25, 0); lSok.position.set(0, 1.25, 0); lJoin.position.set(.9, .95, 0); TG.add(lHill, lSok, lJoin); lMany.position.set(0, 2.55, 0); U.add(lMany);
  const yOn = x => PR + (Math.abs(x) < HR ? Math.sqrt(HR * HR - x * x) * .95 : 0);
  const tunnelAt = (t) => {
    const nm = Q2D.naming();
    hideU(); space(1); mFloor.visible = false; snow3.forEach(m => m.visible = false); hyd.forEach(h => h.visible = false); big.pts.visible = false; big.core.visible = false;
    const inK = seg(t, .8, 2.0), outK = seg(t, 8.0, 8.9), sc = Math.max(.01, inK * (1 - outK));
    showSun(CEN, 1 - seg(t, .6, 1.8) + seg(t, 8.2, 9.2), t);
    TG.visible = sc > .02; TG.scale.setScalar(sc);
    // 시도 1 (2.2~4.2): 올라가다 데굴 / 시도 2 (4.2~6.4): 꼭대기 근처에서 흐려지고 저편에 쏙
    let xA = -1.35, oA = 1;
    if (t >= 2.2 && t < 4.2) xA = -1.35 + 1.0 * Math.sin(Math.PI * seg(t, 2.2, 4.2));
    else if (t >= 4.2 && t < 6.4) { const u = seg(t, 4.2, 6.4); if (u < .45) xA = -1.35 + 1.0 * ease(u / .45); else if (u < .6) { xA = -.35; oA = 1 - (u - .45) / .15; } else { xA = lerp(.35, .95, (u - .6) / .4); oA = Math.min(1, (u - .6) / .1); } }
    else if (t >= 6.4) xA = .95;
    hA.position.set(xA, yOn(xA), 0); setOpacity(hA, oA); wobble(hA, t, .8);
    hB.position.set(1.3, PR, 0); wobble(hB, t + 1, .8);
    const mg = seg(t, 6.4, 7.0); hA.visible = hB.visible = mg < .95; if (mg > 0) { hA.position.x = lerp(.95, 1.12, mg); hB.position.x = lerp(1.3, 1.12, mg); }
    merged.visible = mg > .3; merged.position.set(1.12, .3, 0); merged.scale.setScalar(ease(mg)); mRays.rotation.z = t;
    tFlash.visible = t > 6.6 && t < 7.1; tFlash.position.set(1.12, .3, 0); tFlash.scale.setScalar(1 + 2 * seg(t, 6.6, 7.1));
    tDash.visible = t > 5.1 && t < 5.9;
    tw.forEach(m => { const on = t > 8.6; const u = ((t * .9 + m.userData.ph) % 1); m.visible = on && u < .35; m.position.copy(CEN).add(m.userData.d); m.scale.setScalar(1.2 * Math.sin(Math.PI * u / .35)); });
    hideAll(lHill, lSok, lJoin, lMany);
    if (nm) return;
    lHill.visible = t > 2.2 && t < 4.4; lSok.visible = t > 5.0 && t < 6.6; lJoin.visible = t > 6.7 && t < 8.0; lMany.visible = t > 8.8;
  };
  const tunHide = () => { TG.visible = false; tw.forEach(m => m.visible = false); lMany.visible = false; };

  const draw = (t, ph) => {
    tunHide();
    const sp = ph >= 3 || (ph === 0 && t >= 3.6);
    S.visible = ph === 1 || (ph === 0 && t < 3.6); P.visible = ph === 2; U.visible = sp;
    if (!sp) ctx.bg(cBg);
    if (ph === 1) snowAt(t);
    else if (ph === 2) pumpAt(t);
    else if (ph === 3) morphAt(t);
    else if (ph === 4) heatAt(t);
    else if (ph === 5) twoAt(t);
    else if (ph === 6) tunnelAt(t);
    else if (t < 3.6) snowAt(Math.min(11, t * 2.4));
    else if (t < 7.4) morphAt((t - 3.6) * 2.42);
    else heatAt(Math.min(12, (t - 7.4) * 1.7), 2.0);
  };
  draw.spots = {
    1: [['🔍 꾹 눌린 아래', [0, .35, 0], 3.0, '맨 아래 눈덩이가 납작하게 꾹 눌려요', null, { loop: [5, 9.2], slow: .5 }], ['🔍 보리', bori, 2.6]],
    2: [['🔍 꾹꾹 펌프', [1.5, .9, 0], 2.6, '눌린 공기 알갱이가 주황색으로 뜨끈해져요', null, { loop: [3, 6], slow: .5 }], ['🔍 눈 더미', [-1.9, .8, 0], 2.6, '옆의 눈 더미도 아래가 꾹 눌려 있어요']],
    3: [['🔍 바뀌는 눈덩이', [0, .8, 0], 3.2, '하늘색 눈덩이에 눈이 생기며 하늘색 수소 알갱이로 바뀌어요', null, { loop: [1.8, 6.2], slow: .5 }], ['🔍 꾹 모이는 곳', [0, 1.2, 0], 4.2, '수소 알갱이가 가운데로 꾹 모여요', null, { loop: [8.6, 12.8], slow: .5 }]],
    4: [['🔍 뜨끈한 가운데', [0, 1.2, 0], 3.2, '가운데가 하늘색에서 주황색으로 뜨끈해지다 별이 켜져요', null, { loop: [5, 10], slow: .5 }], ['🔍 생각 속 펌프', [-2.75, 2.0, -.3], 2.2, '펌프 공기처럼 주황색으로 뜨끈해져요']],
    5: [['🔍 목성', [2.0, 1.2, 0], 2.8, '조금 모자라서 덜 눌리고 덜 뜨거워요', null, { loop: [5.5, 10], slow: .5 }], ['🔍 별', [-1.8, 1.2, 0], 3.2, '많이 모여서 별이 켜졌어요', null, { loop: [5.5, 10], slow: .5 }]],
    6: [['🔍 쏙 통과하는 곳', [0, 1.05, .2], 3.1, '하늘색 수소 알갱이가 초록 언덕 꼭대기 근처에서 사라졌다가 저편에 쏙 나타나 합쳐져요', null, { loop: [4.2, 7.4], slow: .5 }], ['🔍 반짝이는 별', [0, 1.2, 0], 3.4, '여기저기서 아주 가끔 쏙! 수가 아주 많아서 별이 계속 빛나요', null, { loop: [8.4, 11], slow: .5 }]],
    0: [['🔍 바뀌는 눈덩이', [0, .8, 0], 3.4, null, null, { loop: [3.8, 7.2], slow: .5 }], ['🔍 별 켜지는 곳', [0, 1.2, 0], 3.4, null, null, { loop: [10, 13.4], slow: .5 }]],
  };
  draw.cam = { 2: [[2.6, 0], [8.6, -1]], 3: [[1.8, 0], [6.6, -1], [8.8, 1], [12.6, -1]], 4: [[4.5, 0], [10.6, -1]], 5: [[6, 0], [10.4, -1]], 6: [[1.6, 0], [8.0, -1]], 0: [[4.2, 0], [7.4, -1], [10, 1], [13.3, -1]] };
  return draw;
};
