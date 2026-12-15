// 9. 열운동 — 얼음(제자리 흔들) → 물(미끄러져 다님) → 김(훨훨)
LESSONS[8] = {
  scene: 'thermal', law: '흔들흔들 원자', title: '얼음 → 물 → 김',
  cam: [0, .8, 9.5], tgt: [0, -.4, 0], fit: 1.3, T: 16,
  story: '얼음을 냄비에 넣고 불을 켜요. 얼음 속 물 분자들은 어떻게 움직일까요?',
  watch: [
    ['꽁꽁 얼음 속 물 분자들은 서로 손잡고 제자리에서 살짝 흔들흔들해요.', 7, '🔍 「물 분자 친구」를 누르면 떨고 있는 게 보여요!'],
    ['불로 데우면 더 세게 흔들흔들! 손을 놓고 미끄러져 다니면 물이에요.', 10, '🔍 「온도계」를 눌러 빨간 줄이 올라가는 걸 봐요!'],
    ['더 뜨거워지면 아주 빨리 움직여 훨훨 날아가요. 이게 김이에요.', 10, '🔍 「날아가는 친구」를 누르면 따라가 볼 수 있어요!'],
  ],
  q: '데우니까 물 분자들이 어떻게 됐나요?',
  choices: [['💃', '더 세게 흔들렸어요!'], ['😴', '꼼짝 않고 잠들었어요!'], ['🧊', '더 꽉 붙어 버렸어요!']], answer: 0,
  hint: '불이 커질수록 물 분자 친구들이 어떻게 움직였나요?',
  q2: '얼음이 녹아 물이 되는 까닭은?',
  choices2: [['🔥', '흔들려서 손을 놓아서!'], ['🌙', '밤이 깜깜해져서 그래요!'], ['🎨', '색깔이 싹 바뀌어 버려서!']], answer2: 0,
  hint2: '세게 흔들리면 잡고 있던 손을 놓치고 이리저리 다녀요.',
  kid: '흔들려서 손을 놓아서!',
  name: { term: '열운동', what: '원자와 분자가 쉬지 않고 흔들흔들 움직이는 거예요. 따뜻할수록 더 세게!' },
  habit: '뜨거운 냄비와 김 가까이엔 가지 않아요. 김도 아주 뜨거워요!',
  adult: '어른용 · 열운동(thermal motion): 온도는 입자 운동 에너지의 평균에 비례한다. 고체는 제자리 진동, 액체는 자리를 바꾸며 이동, 기체는 자유롭게 날아다닌다. 얼음은 물 분자가 수소 결합으로 붙잡힌 결정이다. 절대영도에서도 양자역학적 영점 진동은 남는다.',
};

SCENES.thermal = (g, ctx) => {
  let sd = 31; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  // ── 냄비(투명 상자) + 불 + 온도계 ──
  const pot = mesh(new THREE.BoxGeometry(4.6, 3.4, 2.2), tmat('#e2e8f0', .16), 0, -.6, 0);
  const rim = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.6, 3.4, 2.2)), new THREE.LineBasicMaterial({ color: '#94a3b8' })); rim.position.copy(pot.position);
  const stove = box(5, .3, 2.4, '#475569', 0, -3.45, 0); g.add(pot, rim, stove);
  const flames = [-1.4, -.5, .5, 1.4].map(x => { const f = mesh(new THREE.ConeGeometry(.28, .9, 12), emat('#f97316', .9), x, -3, 0); g.add(f); return f; });
  const thermo = new THREE.Group(); thermo.position.set(3.45, -.4, 0); g.add(thermo);
  thermo.add(mesh(new THREE.CylinderGeometry(.17, .17, 3, 16), tmat('#ffffff', .45)), ball(.3, '#ef4444', 0, -1.6, 0));
  const fill = cyl(.1, .1, 1, '#ef4444'); thermo.add(fill);
  const lTemp = label('온도', .4, '#fecaca'); lTemp.position.set(0, 1.9, 0); thermo.add(lTemp);
  // ── 얼음 덩어리 + 물 ──
  const iceMat = tmat('#a5f3fc', .3), ice = mesh(new THREE.BoxGeometry(3.9, 2.6, 1.4), iceMat, 0, -1.0, 0); g.add(ice);
  const wMat = tmat('#60a5fa', .2), pool = mesh(new THREE.BoxGeometry(4.4, 1, 2), wMat, 0, 0, 0); g.add(pool);
  // ── 물 분자 12개 (산소 얼굴 + 수소 둘) ──
  const hM = mat('#f8fafc');
  const mols = Array.from({ length: 12 }, (_, i) => {
    const m = new THREE.Group(), o = critter(.3, '#ef4444', { squash: 1 }); m.add(o);
    for (const s of [-1, 1]) m.add(mesh(new THREE.SphereGeometry(.18, 14, 10), hM, s * .32, -.24, .06));
    const c = i % 4, r = Math.floor(i / 4);
    m.userData = { o, G: V((c - 1.5) * .95, -1.95 + r * .92, 0), w: [.6 + rnd() * .8, .7 + rnd() * .9, .5 + rnd()], p: [rnd() * 6.3, rnd() * 6.3, rnd() * 6.3], dep: i, dx: rnd() * 2 - 1, dv: 1.4 + rnd() };
    g.add(m); return m;
  });
  const hbMat = tmat('#93c5fd', .8), HB = [];
  for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4); if (c < 3) HB.push([i, i + 1]); if (r < 2) HB.push([i, i + 4]); }
  const hbm = HB.map(() => { const m = rod(.05, hbMat); g.add(m); return m; });
  const steam = Array.from({ length: 10 }, (_, i) => { const s = ball(.35, tmat('#ffffff', .4)); g.add(s); return s; });
  const lIce = label('꽁꽁 얼음', .45, '#cffafe'), lJig = label('제자리에서 살짝', .4, '#e0f2fe'), lMore = label('더 세게 흔들흔들!', .45, '#fde68a'),
    lWater = label('손을 놓으면 물!', .45, '#bfdbfe'), lGas = label('훨훨 날아가 김!', .48, '#fde047');
  lIce.position.set(0, 1.45, 0); lJig.position.set(0, 2.05, 0); lMore.position.set(0, 1.6, 0); lWater.position.set(0, 2.2, 0); lGas.position.set(0, 2.6, 0);
  g.add(lIce, lJig, lMore, lWater, lGas);
  const tv = V(), liquid = (d, t, out) => out.set(1.75 * Math.sin(.9 * t * d.w[0] + d.p[0]), -1.55 + .5 * Math.sin(1.3 * t * d.w[1] + d.p[1]), .55 * Math.sin(t * d.w[2] + d.p[2]));
  // h: 0 얼음 · 1 물 · 2 끓음, depT(i): i번째 분자가 날아가기 시작하는 시각
  const state = (t, h, depT) => {
    const m1 = ease(clamp(h, 0, 1)), amp = .03 + .07 * clamp(h, 0, 2);
    mols.forEach((m, i) => {
      const d = m.userData; m.visible = true;
      tv.copy(d.G).lerp(liquid(d, t, V()), m1);
      const dt = depT ? t - depT(i) : -1;
      if (dt > 0) { tv.y += dt * dt * .9 + dt * d.dv; tv.x += d.dx * dt * .8; }
      m.position.set(tv.x + amp * Math.sin(23 * t + i), tv.y + amp * Math.sin(19 * t + 2 * i), tv.z + amp * Math.sin(17 * t + 3 * i));
      m.rotation.z = amp * 2.5 * Math.sin(15 * t + i) + m1 * t * d.w[0] * 1.5; m.rotation.y = m1 * .6 * Math.sin(t * d.w[1] + i);
      wobble(d.o, t * (1 + h), .5 + h);
    });
    const hb = 1 - clamp(m1 * 3, 0, 1); hbMat.opacity = .8 * hb;
    HB.forEach(([a, b], k) => { hbm[k].visible = hb > 0; if (hb > 0) stick(hbm[k], mols[a].position, mols[b].position); });
    ice.visible = m1 < .5; iceMat.opacity = .3 * (1 - m1 * 2); ice.scale.y = 1 - m1 * .3;
    const gone = depT ? clamp((t - depT(0)) / 5, 0, 1) : 0;
    pool.visible = m1 > .3; wMat.opacity = .22 * ease((m1 - .3) / .7) * (1 - gone); pool.position.y = -1.7; pool.scale.y = 1.2;
    const fh = clamp(h, 0, 2) / 2; flames.forEach((f, i) => { f.visible = fh > .02; f.scale.set(.6 + .5 * fh, (.35 + .6 * fh) * (1 + .2 * Math.sin(t * 20 + i * 2)), .6 + .5 * fh); f.position.y = -3.3 + .45 * f.scale.y; });
    const L = .15 + 2.6 * (.08 + .46 * clamp(h, 0, 2)) / 1; fill.scale.y = Math.min(2.8, L); fill.position.y = -1.45 + Math.min(2.8, L) / 2;
    steam.forEach((s, i) => { const k = ((t * .35 + i / 10) % 1); s.visible = h > 1.3; s.position.set(Math.sin(i * 2.3) * 1.6 + .3 * Math.sin(t + i), 1.1 + k * 3.2, Math.cos(i * 1.7) * .5); s.scale.setScalar(.5 + k); s.material.opacity = .35 * (1 - k) * clamp((h - 1.3) / .4, 0, 1); });
  };
  const all = [lIce, lJig, lMore, lWater, lGas, ...steam];
  const draw = (t, ph) => {
    hideAll(...all);
    if (ph === 1) { state(t, 0, null); lIce.visible = true; lJig.visible = t > 1.5; }
    else if (ph === 2) { const h = seg(t, 1, 6.5) * 1.05; state(t, h, null); lMore.visible = t > 1.2 && t < 5.8; lWater.visible = t > 6; }
    else if (ph === 3) { const h = 1.05 + .95 * seg(t, .3, 3); state(t, h, i => 3 + i * .4); lGas.visible = t > 3.6; }
    else {
      const h = seg(t, 2, 7) * 1.05 + .95 * seg(t, 8.5, 10.5);
      state(t, h, i => 11 + i * .3);
      lIce.visible = t < 2; lMore.visible = t > 2.2 && t < 6.6; lWater.visible = t > 7 && t < 10.8; lGas.visible = t > 11.3;
    }
  };
  draw.spots = {
    1: [['🔍 물 분자 친구', mols[5], 1.9, '산소 하나에 수소 둘, 물 분자예요. 제자리에서 살짝 떨어요'], ['🔍 손잡은 줄', [0, -1.03, 0], 2.0, '얼음 속 물 분자는 옆 친구와 손잡고 있어요']],
    2: [['🔍 흔들리는 친구', mols[5], 2.2, '따뜻해지면 더 세게 흔들려요'], ['🔍 온도계', [3.45, -.4, 0], 3.4, '빨간 줄이 올라가면 더 뜨거워요']],
    3: [['🔍 날아가는 친구', mols[0], 2.6, '아주 뜨거우면 훨훨 날아가요'], ['🔍 불', [0, -2.7, 0], 3.2, '불이 세질수록 분자가 더 빨라져요']],
    0: [['🔍 물 분자 친구', mols[5], 1.9], ['🔍 온도계', [3.45, -.4, 0], 3.4]],
  };
  return draw;
};
