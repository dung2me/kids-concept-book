// 2. 머리와 꼬리 (5′ 끝과 3′ 끝)
LESSONS[1] = {
  scene: 'k7_ends', law: '기차 칸의 머리와 꼬리', title: '두리의 나무 기차',
  cam: [.3, 2.5, 7.4], tgt: [-.6, .8, 0], fit: 1.05, T: 15,
  story: '지난번엔 블록이 딱 네 가지였지요? 오늘은 토끼 두리가 나무 기차 놀이를 해요.',
  watch: [
    ['기차 칸은 앞이 파란 머리, 뒤가 주황 꼬리예요. 꼬리에 머리를 대면 찰칵!', 12],
    ['머리끼리 대면 뿅! 밀어내요. 돌려서 꼬리에 대면 찰칵 붙어요.', 11, '🔍 「앞끼리 쿵」을 누르면 뿅! 밀어내는 순간이 천천히 되풀이돼요.'],
    ['몸속 DNA 블록도 똑같아요. 꼬리에 머리가 찰칵, 찰칵 이어져요!', 12, '🔍 「찰칵 잇는 곳」을 누르면 이어지는 순간을 크게 봐요.'],
  ],
  q: '기차 머리끼리 대면 어떻게 될까요?',
  choices: [['💨', '뿅! 밀어내요!'], ['🔗', '찰칵 잘 붙어요!'], ['💥', '쾅 하고 부서져요!']], answer: 0,
  hint: '파란 머리끼리는 서로 밀어내요. 주황 꼬리에 대야 붙어요.',
  q2: '몸속 DNA 블록은 어떻게 이어질까요?',
  choices2: [['🧲', '꼬리에 머리 찰칵!'], ['🔵', '머리끼리 꼭 붙어요!'], ['🎲', '아무렇게나 붙어요!']], answer2: 0,
  hint2: '나무 기차랑 똑같아요. 주황 꼬리에 파란 머리가 붙어요.',
  kid: '꼬리에 머리 찰칵!',
  name: { kid: '머리와 꼬리', term: '5′ 끝과 3′ 끝', what: 'DNA 블록은 머리와 꼬리가 있어서 꼬리에 머리가 찰칵 이어져요. 그래서 줄에 맨 앞과 맨 뒤가 생겨요!' },
  habit: '장난감 기차는 놀고 나서 칸칸이 이어서 상자에 넣어요.',
  adult: '어른용 · 뉴클레오타이드는 5′ 탄소의 인산(이 책의 파란 머리)과 3′ 탄소의 OH(주황 꼬리)를 가진다. 앞 뉴클레오타이드의 3′-OH와 다음 것의 5′ 인산이 인산다이에스터 결합으로 이어져 가닥에 방향(5′→3′)이 생긴다. 자석 기차 비유는 방향성을 보여 주기 위한 것이다.',
};

SCENES.k7_ends = (g) => {
  const S = new THREE.Group(), Bd = new THREE.Group(); g.add(S, Bd);
  S.add(floor(11, 4.6, '#fde7c4'), box(9.5, .05, .7, '#d9b38c', 0, .025, 0));
  const duri = animal('rabbit', '#f5f5f4', 1.1); S.add(duri);
  // 나무 기차 칸: 왼쪽 파란 머리, 오른쪽 주황 꼬리
  const wood = (c, engine = false) => {
    const w = new THREE.Group();
    w.add(box(.8, .42, .46, c, 0, .4, 0));
    for (const x of [-.24, .24]) for (const z of [-.24, .24]) { const wh = cyl(.12, .12, .07, '#3f3f46', x, .14, z); wh.rotation.x = Math.PI / 2; w.add(wh); }
    if (engine) w.add(cyl(.09, .11, .3, '#3f3f46', -.2, .76, 0), box(.32, .3, .46, c, .2, .76, 0));
    const head = cyl(.11, .11, .1, '#3b82f6', -.45, .4, 0); head.rotation.z = Math.PI / 2;
    const hook = mesh(new THREE.TorusGeometry(.1, .035, 8, 18), '#f97316', .5, .4, 0); hook.rotation.y = Math.PI / 2;
    w.add(head, hook); w.userData = { head, hook }; return w;
  };
  const P1 = new THREE.Group(), P2 = new THREE.Group(); S.add(P1, P2);
  const c1 = wood('#ef4444', true), c2 = wood('#22c55e'), c3 = wood('#a78bfa'); P1.add(c1, c2, c3);
  const cA = wood('#22c55e'), cB = wood('#facc15'); P2.add(cA, cB);

  // 몸속
  const s = 1.2, seq = 'GATCA', yS = .9;
  const cell = K7A.cell(3.4); cell.position.set(0, .7, 0); Bd.add(cell);
  const xs = i => (i - 2) * TOY_GAP * s;
  const cars = [...seq].map(b => { const c = toyCar(b, { s, face: true }); Bd.add(c); return c; });
  const start = [V(-2.4, 2.0, -.6), V(2.3, 2.1, .3), V(-2.0, -.9, .4), V(2.4, -.8, -.4), V(.3, 2.5, -.8)];
  const at = i => i === 0 ? .4 : 1.2 + (i - 1) * 1.3;
  const joint = i => V(xs(i) - TOY_GAP * s / 2, yS, 0);

  const lClick = label('찰칵!', .55, '#fde047'), lPung = label('뿅! 밀어내요', .45, '#fecaca');
  const lHead = label('머리', .48, '#93c5fd'), lTail = label('꼬리', .48, '#fdba74');
  const lBody = label('몸속에서도 똑같아요!', .42, '#fde047'); lBody.position.set(0, 2.7, 0);
  const lHE = label('머리 끝', .44, '#93c5fd'), lTE = label('꼬리 끝', .44, '#fdba74');
  const labels = [lClick, lPung, lHead, lTail, lBody, lHE, lTE];
  const pop = K7A.pop(); g.add(pop, ...labels);
  const resetPulse = () => [c1, c3, cars[0], cars[4]].forEach(c => { c.userData.head.scale.setScalar(1); c.userData.hook.scale.setScalar(1); });

  function train(t) {
    const dx = .6 * seg(t, 6.2, 8.4);
    const k2 = clamp((t - 1) / 2, 0, 1) ** 1.6, k3 = clamp((t - 3.6) / 2, 0, 1) ** 1.6;
    c1.position.x = -1.8 + dx; c2.position.x = lerp(2.6, -.8, k2) + dx; c3.position.x = lerp(3.8, .2, k3) + dx;
    const j = t < 4.5 ? 3.0 : 5.6, jx = (t < 4.5 ? c1 : c2).position.x + .5;
    K7A.popAt(pop, (t - j) / .5, V(jx, .4, 0));
    lClick.visible = (t > 3.0 && t < 3.9) || (t > 5.6 && t < 6.5); lClick.position.set(jx, 1.4, 0);
    const end = t > 8.6; lHead.visible = lTail.visible = end;
    lHead.position.set(c1.position.x - .5, 1.5, 0); lTail.position.set(c3.position.x + .5, 1.5, 0);
    if (end) { c1.userData.head.scale.setScalar(1.3 * pulse(t * 1.5)); c3.userData.hook.scale.setScalar(1.3 * pulse(t * 1.5)); }
    duri.position.set(-3.0, 0, .7); duri.rotation.y = .5; K7A.cheer(duri, t > 3.1 && t < 4 || t > 5.7 && t < 6.6 || end, t);
  }
  function bump(t) {
    let xb, ry = Math.PI, yb = 0;
    if (t < 2.0) xb = lerp(-3.0, -.62, seg(t, .5, 2.0));
    else if (t < 4.8) { const k = seg(t, 2.0, 2.7); xb = lerp(-.62, -1.9, 1 - (1 - k) * (1 - k)); }
    else xb = lerp(-1.9, -.62, clamp((t - 4.8) / 1.6, 0, 1) ** 1.6);
    if (t > 3.4) { const k = seg(t, 3.4, 4.6); ry = Math.PI * (1 - k); yb = .35 * Math.sin(Math.PI * k); }
    cB.position.set(xb, yb, 0); cB.rotation.y = ry;
    cA.position.x = .4 + .18 * Math.sin(Math.PI * seg(t, 2.0, 2.6));
    K7A.popAt(pop, (t - 6.4) / .5, V(-.1, .4, 0));
    lPung.visible = t > 2.0 && t < 3.3; lPung.position.set(-.4, 1.5, 0);
    lClick.visible = t > 6.4 && t < 7.8; lClick.position.set(-.1, 1.4, 0);
    duri.position.set(1.9, 0, .7); duri.rotation.y = -.5; K7A.cheer(duri, t > 6.5 && t < 8.5, t);
  }
  function body(t) {
    cell.scale.setScalar(.3 + .7 * seg(t, 0, .8));
    lBody.visible = t < 1.8;
    let last = 0, lastT = -9;
    cars.forEach((c, i) => {
      const a = at(i), k = seg(t, a, a + .9), bob = V(0, .1 * Math.sin(t * 2 + i), 0);
      c.position.copy(K7A.arc(start[i].clone().add(bob), V(xs(i), yS, 0), k, .3));
      c.rotation.z = (1 - k) * .3 * Math.sin(t * 1.5 + i);
      if (i > 0 && t >= a + .9) { last = i; lastT = a + .9; }
    });
    K7A.popAt(pop, (t - lastT) / .5, last ? joint(last) : null);
    lClick.visible = last > 0 && t - lastT < .8; if (last) lClick.position.copy(joint(last)).add(V(0, 1.0, 0));
    const end = t > 6.6; lHE.visible = lTE.visible = end;
    lHE.position.set(xs(0) - .2, yS + 1.0, 0); lTE.position.set(xs(4) + .2, yS + 1.0, 0);
    if (end) { cars[0].userData.head.scale.setScalar(1.4 * pulse(t * 1.5)); cars[4].userData.hook.scale.setScalar(1.4 * pulse(t * 1.5)); }
  }

  const draw = (t, ph) => {
    const story = ph === 1 || ph === 2 || (ph === 0 && t < 7.0);
    S.visible = story; Bd.visible = !story; P1.visible = ph === 1; P2.visible = story && ph !== 1;
    labels.forEach(l => l.visible = false); pop.visible = false; resetPulse();
    if (ph === 1) train(t); else if (story) bump(t); else body(ph === 0 ? t - 7.0 : t);
    waddle(duri, t, .25);
    if (K7A.naming()) labels.forEach(l => l.visible = false);
  };
  const jw = i => () => g.localToWorld(joint(i));
  const J = [-.1, .45, 0];
  draw.spots = {
    1: [['🔍 찰칵 붙는 곳', () => g.localToWorld(V(c1.position.x + .5, .4, 0)), 2.2, '주황 꼬리에 파란 머리가 찰칵!', null, { loop: [1.8, 3.6], slow: .5 }],
        ['🔍 머리와 꼬리', [0, .6, 0], 4.8, '맨 앞은 파란 머리, 맨 뒤는 주황 꼬리예요']],
    2: [['🔍 앞끼리 쿵', J, 2.2, '파란 머리끼리 대면 뿅! 밀어내요', null, { loop: [1.2, 3.4], slow: .5 }],
        ['🔍 찰칵 붙는 곳', J, 2.2, '돌려서 꼬리를 대면 찰칵!', null, { loop: [4.8, 7.2], slow: .5 }]],
    3: [['🔍 찰칵 잇는 곳', jw(1), 2.2, '꼬리에 머리가 찰칵 이어져요', null, { loop: [1.0, 2.6], slow: .5 }],
        ['🔍 머리 끝 꼬리 끝', [0, yS, 0], 4.4, '줄의 맨 앞은 머리, 맨 뒤는 꼬리예요']],
    0: [['🔍 앞끼리 쿵', J, 2.2, '파란 머리끼리 대면 뿅! 밀어내요', null, { loop: [1.2, 3.3], slow: .5 }],
        ['🔍 찰칵 붙는 곳', J, 2.2, '돌려서 꼬리를 대면 찰칵!', null, { loop: [4.8, 6.9], slow: .5 }],
        ['🔍 몸속 찰칵', jw(1), 2.2, '몸속 블록도 꼬리에 머리가 찰칵!', null, { loop: [8.0, 9.6], slow: .5 }]],
  };
  draw.cam = { 2: [[1.3, 0], [3.3, -1], [5.0, 1], [8.2, -1]], 3: [[1.8, 0], [4.4, -1]], 0: [[1.3, 0], [3.3, -1], [5.0, 1], [7.0, -1], [8.9, 2], [11.6, -1]] };
  return draw;
};
