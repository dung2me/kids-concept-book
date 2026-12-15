// 4. 5′→3′ 합성 : 새 칸은 꼬리에만 붙어요
LESSONS[3] = {
  scene: 'b2_synth', law: '새 칸은 꼬리에만', title: '베껴 쓰는 친구는 한 방향으로만',
  cam: [0, .9, 6.8], tgt: [0, .3, 0], fit: 1.2, T: 12,
  story: '지난번엔 두 줄이 반대로 달렸지요? 이번엔 베껴 쓰는 친구가 새 기차를 만들어요.',
  watch: [
    ['베껴 쓰는 친구가 아래 줄을 따라가며 새 기차를 길게 늘려요.', 10],
    ['다시 크게 봐요! 새 칸의 파란 머리가 주황 꼬리 고리에 찰칵 걸려요.', 11, '🔍 「찰칵 걸리는 곳」을 누르면 걸리는 순간이 천천히 되풀이돼요!'],
    ['머리 쪽에 붙으려는 칸은 튕겨 나가요. 꼬리 쪽에만 찰칵!', 9.5],
  ],
  q: '새 칸은 기차 어디에 붙었나요?',
  choices: [['🟠', '꼬리에만 붙어요!'], ['🔵', '머리 쪽에 붙어요!'], ['🎲', '아무 데나 붙어요!']], answer: 0,
  hint: '주황 고리가 있는 쪽을 잘 봐요.',
  q2: '왜 친구는 한 방향으로만 갈까요?',
  choices2: [['🪝', '꼬리에만 걸려서!'], ['🏃', '빨리 가고 싶어서!'], ['😨', '반대쪽이 무서워서!']], answer2: 0,
  hint2: '새 칸은 꼬리 고리에만 찰칵 걸려요. 그래서 꼬리 쪽으로만 자라요.',
  kid: '꼬리에만 걸려서!',
  name: { term: '5′→3′ 합성', what: '새 기차는 머리(5′)에서 꼬리(3′) 쪽으로만 자라요. 새 칸은 꼬리 고리에만 붙거든요!' },
  habit: '블록 기차를 만들 땐 한 칸씩 꾹 끼우고, 다 놀면 상자에 정리해요.',
  adult: '어른용 · DNA 중합효소는 새 뉴클레오타이드(dNTP)를 자라는 가닥의 3′-OH에만 붙인다(인산다이에스터 결합). 그래서 합성은 늘 5′→3′ 방향이고, 주형 가닥은 3′→5′ 방향으로 읽힌다.',
};

SCENES.b2_synth = (g, ctx) => {
  const tseq = 'TACGGATCAT', N = tseq.length, nseq = [...tseq].map(c => PAIR[c]).join('');
  const tpl = trainStrand(tseq, { y: -.62, flip: true }); g.add(tpl.group);
  const nw = trainStrand(nseq, { y: .62 }); g.add(nw.group);
  const X = nw.x, FLY = .9;
  const wrong = nucCar('G'); g.add(wrong);
  const pol = critter(.62, tmat('#f472b6', .35), { eyeY: .6 }); g.add(pol);
  const lClick = label('찰칵!', .5, '#fde047'), lTail = label('꼬리', .44, '#fdba74'), lHead = label('머리', .44, '#7dd3fc');
  const lNo = label('머리엔 안 붙어요', .4, '#fecaca'), lYes = label('꼬리엔 찰칵!', .42, '#fde047');
  const dir = arrow(2.6, '#a21caf', .06); dir.rotation.z = Math.PI / 2;
  g.add(lClick, lTail, lHead, lNo, lYes, dir);
  const tip = V();
  const sched = { 1: i => 1 + i * .8, 2: i => 1.5 + i * 1.4, 0: i => 1 + i };
  const maxN = { 1: N, 2: 6, 0: N };
  const home = (c, i) => { c.visible = true; c.position.set(X(i), .62, 0); c.rotation.z = 0; };
  const fly = (c, i, a, t) => {
    const k = seg(t, a - FLY, a); c.visible = t >= a - FLY;
    c.position.set(lerp(X(i) + 1.1, X(i), k), lerp(2.3, .62, k), lerp(.9, 0, k)); c.rotation.z = (1 - k) * .8;
    return k;
  };
  const draw = (t, ph) => {
    hideAll(lClick, lNo, lYes, dir, wrong);
    nw.cars.forEach(c => c.userData.hook.scale.setScalar(1));
    lHead.visible = lTail.visible = true;
    let tipIdx = 0;
    if (ph === 3) {
      nw.cars.forEach((c, i) => { if (i <= 4) home(c, i); else if (i === 5) fly(c, i, 5.5, t); else c.visible = false; });
      tipIdx = t >= 5.5 ? 5 : 4;
      const hx = X(0) - CAR_GAP, k1 = seg(t, .6, 2.2), k2 = seg(t, 2.35, 3.5);
      wrong.visible = t > .6 && t < 4;
      wrong.position.set(lerp(hx - .4, hx + .03, k1) - 1.1 * k2, lerp(2.4, .62, k1) + 1.6 * k2, lerp(.8, 0, k1) + .6 * k2);
      if (t > 2.2 && t < 2.5) wrong.position.x += .05 * Math.sin(t * 70);
      wrong.rotation.z = (1 - k1) * -.6 + k2 * 2;
      lNo.visible = t > 2.2 && t < 4.8; lNo.position.set(X(1), 1.8, 0);
      lYes.visible = t > 5.5 && t < 8.6; lYes.position.set(X(5) - .2, 1.75, 0);
      dir.visible = t > 6.3; dir.position.set(X(0) - .2, 2.35, 0); dir.scale.setScalar(1 + .06 * Math.sin(t * 6));
      if (t > 3.5 && t < 5.5) nw.cars[4].userData.hook.scale.setScalar(1.5 + .3 * Math.sin(t * 9));
      lHead.visible = !lNo.visible;
    } else {
      const A = sched[ph], M = maxN[ph]; let lastA = -9, li = 0, cnt = 1;
      nw.cars.forEach((c, i) => {
        if (i === 0) return home(c, 0);
        if (i >= M) { c.visible = false; return; }
        const a = A(i), k = fly(c, i, a, t);
        if (k >= 1) { cnt++; if (a > lastA) { lastA = a; li = i; } }
      });
      tipIdx = cnt - 1;
      const nextFlying = tipIdx + 1 < M && t >= A(tipIdx + 1) - FLY;
      if (nextFlying) nw.cars[tipIdx].userData.hook.scale.setScalar(1.6 + .3 * Math.sin(t * 9));
      lClick.visible = t - lastA < .8; lClick.position.set(X(li) + .1, 1.55, .2);
    }
    tip.set(X(tipIdx) + .28, .62, 0);
    const px = ph === 3 ? X(4) : X(tipIdx);
    pol.position.set(px + .25, .05, -.6); wobble(pol, t, 1.2);
    lHead.position.set(X(0) - .45, 1.25, 0); lTail.position.set(X(tipIdx) + .5, 1.25, 0);
  };
  const tipFn = () => g.localToWorld(tip.clone());
  const SAY = '파란 머리 공이 주황 꼬리 고리에 찰칵 걸려요';
  draw.spots = {
    1: [['🔍 자라는 꼬리', tipFn, 3.0, '새 칸이 꼬리 고리에 붙으며 기차가 자라요', [.3, 1.35], { loop: [3.3, 4.6], slow: .5 }], ['🔍 베껴 쓰는 친구', pol, 3.4, '친구는 꼬리 쪽으로만 가요']],
    2: [['🔍 찰칵 걸리는 곳', tipFn, 2.6, SAY, [.35, 1.35], { loop: [3.4, 4.6], slow: .25 }], ['🔍 베껴 쓰는 친구', pol, 3.2]],
    3: [['🔍 머리 쪽', [X(0) - .5, .9, 0], 3.2, '머리 쪽에는 새 칸이 안 붙고 튕겨요', [-.3, 1.35], { loop: [.6, 3.6], slow: .5 }], ['🔍 꼬리 쪽', [X(5), .9, 0], 3.2, '꼬리 쪽에는 찰칵 붙어요', [.3, 1.35], { loop: [4.4, 6.4], slow: .5 }]],
    0: [['🔍 찰칵 걸리는 곳', tipFn, 2.6, SAY, [.35, 1.35], { loop: [3.1, 4.4], slow: .5 }], ['🔍 베껴 쓰는 친구', pol, 3.4]],
  };
  draw.cam = { 2: [[2.2, 0], [9.6, -1]], 0: [[3, 0], [9.5, -1]] };
  return draw;
};
