// 5. 오카자키 조각 : 반대 줄은 조각조각
LESSONS[4] = {
  scene: 'b2_okazaki', law: '반대 줄은 조각조각', title: '갈림길에서 두 줄을 한꺼번에',
  cam: [0, .3, 8.6], tgt: [0, 0, 0], fit: 1.15, T: 13.5,
  story: '지난번엔 새 칸이 꼬리에만 붙었지요? 이번엔 지퍼가 열리는 갈림길에서 두 줄을 한꺼번에 베껴요.',
  watch: [
    ['지퍼가 열리면, 아래 줄은 쭉 이어 쓰고 위 줄은 짧게 조각조각 써요.', 12],
    ['다시 크게 봐요! 짧은 조각이 생기고, 붙이는 친구가 틈을 찰싹 붙여요.', 13.5, '🔍 「붙이는 친구」를 누르면 틈이 붙는 순간이 천천히 되풀이돼요!'],
    ['조각 세 개가 이어 붙어서 긴 한 줄이 됐어요!', 9],
  ],
  q: '위 줄의 새 기차는 어떻게 생겼나요?',
  choices: [['🧩', '짧은 조각조각이에요!'], ['📏', '처음부터 긴 줄이에요!'], ['🫥', '아무것도 안 생겨요!']], answer: 0,
  hint: '위 줄에 생긴 새 기차가 몇 덩어리였나요? 색이 다른 덩어리를 세어 봐요.',
  q2: '왜 위 줄은 조각조각 쓸까요?',
  choices2: [['↩️', '방향이 반대라서!'], ['⏰', '시간이 너무 없어서!'], ['🧸', '조각이 더 귀여워서!']], answer2: 0,
  hint2: '위 줄은 지퍼가 열리는 쪽과 반대 방향이에요. 꼬리에만 붙이니까 뒤로 짧게 쓰고, 또 짧게 써요.',
  kid: '방향이 반대라서!',
  name: { term: '오카자키 조각', what: '반대 방향 줄을 베낄 때 생기는 짧은 조각이에요. 붙이는 친구가 이어 붙여 한 줄로 만들어요!' },
  habit: '퍼즐 조각은 하나씩 맞추고, 놀고 나면 조각을 빠짐없이 상자에 담아요.',
  adult: '어른용 · 복제 분기점에서 선도 가닥은 분기점 방향으로 연속 합성되고, 지연 가닥은 반대 방향이라 RNA 프라이머에서 시작하는 짧은 오카자키 절편(진핵 약 100~200 nt)으로 불연속 합성된다. 프라이머 제거·메움 후 DNA 리가아제가 절편을 잇는다(오카자키 레이지·쓰네코, 1968).',
};

SCENES.b2_okazaki = (g, ctx) => {
  const N = 12, Ts = 'ATGCCTAGGATC', Bs = [...Ts].map(c => PAIR[c]).join('');
  const top = trainStrand(Ts, { y: .62 }), bot = trainStrand(Bs, { y: -.62, flip: true });
  const lead = trainStrand(Ts, { y: -.36 }), lag = trainStrand(Bs, { y: .36, flip: true });
  g.add(top.group, bot.group, lead.group, lag.group);
  const X = top.x, FC = ['#fde68a', '#a7f3d0', '#fbcfe8'];
  lag.cars.forEach((c, i) => c.userData.bodyMesh.material.color.set(FC[Math.floor(i / 4)]));
  const seamX = k => (X(4 * k - 1) + X(4 * k)) / 2;
  const fork = critter(.45, tmat('#38bdf8', .4), { eyeY: .55 }); g.add(fork);
  const glue = critter(.32, '#4ade80', { eyeY: .5 }); g.add(glue);
  const ringG = new THREE.TorusGeometry(.16, .035, 8, 24), ringM = emat('#ffffff', .8);
  const seams = [1, 2].map(k => { const r = new THREE.Mesh(ringG, ringM); r.position.set(seamX(k), .36, .25); g.add(r); return r; });
  const lLead = label('쭉 이어 써요', .5, '#bbf7d0'), lLag = label('조각조각', .52, '#fde68a'), lSnap = label('찰싹!', .5, '#fde047'), lDone = label('한 줄 완성!', .56, '#fde047');
  g.add(lLead, lLag, lSnap, lDone);
  const aLead = arrow(5.6, '#22c55e', .06); aLead.rotation.z = Math.PI / 2; aLead.position.set(X(0) - .2, -2.2, 0); g.add(aLead);
  const aLag = [0, 1, 2].map(k => { const a = arrow(1.9, '#f59e0b', .06); a.rotation.z = -Math.PI / 2; a.position.set(X(4 * k + 3) + .2, 2.25, 0); g.add(a); return a; });
  const lagTip = V(), FLY = .6;
  const Fof = (t, ph) => ph === 3 ? 16.5 : ph === 1 ? clamp((t - .5) / 10.5, 0, 1) * 16.5 : clamp((t - .5) / 12, 0, 1) * 16.5;
  const lagStart = i => { const k = Math.floor(i / 4), m = 4 * k + 3 - i; return 4 * k + 4.2 + m * .8; };
  const sealAt = k => 4 * k + 7.8;
  const draw = (t, ph) => {
    const F = Fof(t, ph);
    for (let i = 0; i < N; i++) {
      const o = ease(clamp(F - i, 0, 1));
      top.cars[i].position.y = lerp(.62, 1.6, o); bot.cars[i].position.y = lerp(-.62, -1.6, o);
      const kl = seg(F, i + 1.2, i + 1.2 + FLY), cl = lead.cars[i];
      cl.visible = F >= i + 1.2; cl.position.set(X(i) + .5 * (1 - kl), -.36 - 1.1 * (1 - kl), 1.4 * (1 - kl));
      const s0 = lagStart(i), kg = seg(F, s0, s0 + FLY), cg = lag.cars[i];
      cg.visible = F >= s0; cg.position.set(X(i) - .5 * (1 - kg), .36 + 1.1 * (1 - kg), 1.4 * (1 - kg));
    }
    // 지금 자라는 위 조각의 끝
    let gi = -1, gs = -9; for (let i = 0; i < N; i++) { const s0 = lagStart(i); if (F >= s0 && s0 > gs) { gs = s0; gi = i; } }
    if (gi >= 0) lagTip.set(X(gi), .36, 0); else lagTip.set(X(3), .36, 0);
    // 지퍼 여는 친구
    fork.visible = F < N + .6; fork.position.set(X(0) + (clamp(F, 0, N) - .6) * CAR_GAP, 0, .2); wobble(fork, t, 1.4);
    // 붙이는 친구·틈
    hideAll(glue, lSnap, lDone, aLead, ...aLag);
    lag.cars.forEach((c, i) => c.userData.bodyMesh.material.color.set(ph === 3 && t > 6.2 ? '#c4b5fd' : FC[Math.floor(i / 4)]));
    if (ph === 3) {
      const sealT = [0, 4.4, 5.6];
      [1, 2].forEach(k => { seams[k - 1].visible = t < sealT[k]; seams[k - 1].scale.setScalar(1 + .3 * Math.sin(t * 8)); });
      const gk = t < 5 ? 1 : 2, gin = seg(t, 3.5, 3.9) * (1 - seg(t, 6, 6.4));
      glue.visible = t > 3.5 && t < 6.4; glue.position.set(seamX(gk), .36 + .05 * Math.sin(t * 9), .45); glue.scale.setScalar(Math.max(.01, gin)); wobble(glue, t, 1.5);
      const sk = t > 4.4 && t < 5.1 ? 1 : t > 5.6 && t < 6.3 ? 2 : 0;
      if (sk) { lSnap.visible = true; lSnap.position.set(seamX(sk), 1.15, .4); }
      aLead.visible = t > .5; aLead.scale.set(1, seg(t, .5, 1.8) + .001, 1);
      aLag.forEach((a, k) => { a.visible = t > 1.6 + k * .6 && t < 6.2; });
      lLead.visible = true; lLead.position.set(0, -2.65, 0);
      lLag.visible = t < 6.2; lLag.position.set(0, 2.7, 0);
      lDone.visible = t > 6.2; lDone.position.set(0, 2.7, 0);
      return;
    }
    [1, 2].forEach(k => { const r = seams[k - 1]; r.visible = F >= sealAt(k) - .6 && F < sealAt(k); r.scale.setScalar(1 + .3 * Math.sin(t * 8)); });
    let gk = 0; [1, 2].forEach(k => { if (F >= sealAt(k) - 1 && F < sealAt(k) + .5) gk = k; });
    if (gk) {
      const u = clamp((F - (sealAt(gk) - 1)) / 1.5, 0, 1), sc = Math.min(1, u * 4, (1 - u) * 4);
      glue.visible = sc > .02; glue.scale.setScalar(Math.max(.01, sc)); glue.position.set(seamX(gk), .36 + .05 * Math.sin(t * 9), .45); wobble(glue, t, 1.5);
      if (F >= sealAt(gk) && F < sealAt(gk) + .5) { lSnap.visible = true; lSnap.position.set(seamX(gk), 1.15, .4); }
    }
    lLead.visible = F > 3; lLead.position.set(0, -2.65, 0);
    lLag.visible = F > 6; lLag.position.set(0, 2.7, 0);
  };
  const lagFn = () => g.localToWorld(lagTip.clone());
  const SEAL = '틈을 찰싹 붙여서 한 줄로 이어요';
  draw.spots = {
    1: [['🔍 조각 생기는 곳', lagFn, 3.4, '위 줄은 왼쪽(꼬리 쪽)으로 짧게 써요', [-.25, 1.3], { loop: [5.7, 7.9], slow: .5 }], ['🔍 지퍼 갈림길', fork, 3, '여기서 지퍼가 열려요']],
    2: [['🔍 새 조각', lagFn, 3.4, '짧은 조각이 왼쪽으로 자라요', [-.25, 1.3], { loop: [6.6, 9.0], slow: .5 }], ['🔍 붙이는 친구', [seamX(1), .5, .2], 3.4, SEAL, [0, 1.3], { loop: [8.6, 10.2], slow: .5 }]],
    3: [['🔍 이어 붙은 곳', [seamX(1), .5, .2], 3.0, '조각 사이 틈이 찰싹 붙어요', [0, 1.3], { loop: [3.4, 5.0], slow: .5 }], ['🔍 쭉 이어 쓴 줄', [0, -.6, 0], 4.4, '아래 줄은 한 번에 쭉!']],
    0: [['🔍 새 조각', lagFn, 3.4, '짧은 조각이 왼쪽으로 자라요', [-.25, 1.3], { loop: [6.6, 9.0], slow: .5 }], ['🔍 붙이는 친구', [seamX(1), .5, .2], 3.4, SEAL, [0, 1.3], { loop: [8.6, 10.2], slow: .5 }]],
  };
  draw.cam = { 2: [[6.2, 0], [8.7, 1], [10.8, -1]], 0: [[6.2, 0], [8.7, 1], [10.8, -1]] };
  return draw;
};
