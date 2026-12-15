// 3. 마주 보기 (역평행)
LESSONS[2] = {
  scene: 'k7_facing', law: '마주 봐야 잡혀요', title: '보리와 두리의 악수',
  cam: [0, 2.2, 6.4], tgt: [0, .9, 0], fit: 1.05, T: 15,
  story: '지난번엔 블록에 머리와 꼬리가 있었지요? 오늘은 보리와 두리가 공원에서 악수를 해요.',
  watch: [
    ['같은 쪽을 보면 손이 안 닿아요. 마주 보니까 손이 딱 잡혀요!', 10.5],
    ['손을 크게 봐요. 엇갈리던 손이, 마주 보면 꼭 잡혀요.', 10.5, '🔍 「악수하는 손」을 누르면 손이 잡히는 순간이 천천히 되풀이돼요.'],
    ['몸속 DNA 두 줄도 같은 쪽을 보면 안 맞아요. 한 줄이 빙글 돌아 마주 보면 쏙!', 12, '🔍 「딱 맞는 곳」을 누르면 모양이 쏙 맞는 순간을 크게 봐요.'],
  ],
  q: '보리와 두리는 어떻게 해야 악수할 수 있나요?',
  choices: [['🤝', '서로 마주 봐요!'], ['🙈', '두 눈을 꼭 감아요!'], ['↗️', '나란히 같은 쪽 봐요!']], answer: 0,
  hint: '같은 쪽을 보면 오른손끼리 엇갈려요. 얼굴을 마주 봐야 해요.',
  q2: '몸속 DNA 두 줄은 어떻게 쏙 맞았나요?',
  choices2: [['🔄', '돌아서 마주 봐서!'], ['➡️', '둘이 같은 쪽으로 가서!'], ['🧲', '자석으로 꽉 붙여서!']], answer2: 0,
  hint2: '보리와 두리처럼, 아래 줄이 빙글 돌아 위 줄과 마주 보니까 모양이 맞았어요.',
  kid: '돌아서 마주 봐서!',
  name: { kid: '마주 보기', term: '역평행', what: 'DNA 두 줄은 서로 반대 방향을 보고 마주 서 있어요. 그래야 짝꿍 모양이 쏙 맞아요!' },
  habit: '친구와 이야기할 때는 얼굴을 마주 보고 말해요.',
  adult: '어른용 · 역평행(antiparallel): 이중나선의 두 가닥은 방향이 반대다(한쪽 5′→3′, 다른 쪽 3′→5′). 그래야 염기쌍이 맞물리고 규칙적인 나선이 된다. 아래 줄이 "빙글 돌아" 맞는 장면은 방향성을 보여 주는 비유이며 실제 가닥이 회전하지는 않는다.',
};

SCENES.k7_facing = (g) => {
  const S = new THREE.Group(), Bd = new THREE.Group(); g.add(S, Bd);
  S.add(floor(11, 4.6, '#d9f99d'));
  for (const x of [-3.4, 3.4]) S.add(cyl(.12, .16, 1.0, '#92400e', x, .5, -1.4), ball(.7, '#4ade80', x, 1.4, -1.4));
  const sc = 1.15, bori = animal('bear', '#c68642', sc), duri = animal('rabbit', '#f5f5f4', sc); S.add(bori, duri);
  const arm = c => { const r = rod(.065, c), h = ball(.1, c); S.add(r, h); return { r, h }; };
  const aB = arm('#c68642'), aD = arm('#f5f5f4');
  const shoulder = a => V(.28 * sc, .55 * sc + .02, .02 * sc).applyAxisAngle(V(0, 1, 0), a.rotation.y).add(a.position);
  const reach = (a, A, target, k) => {
    const sh = shoulder(a), rest = sh.clone().add(V(0, -.22, 0)), hp = rest.lerp(target, k), on = k > .02;
    a.userData.armR.visible = !on; A.r.visible = A.h.visible = on;
    if (on) { stick(A.r, sh, hp); A.h.position.copy(hp); }
  };

  // 몸속
  const s = 1.2, seq = 'AGCTG', n = seq.length;
  const cell = K7A.cell(3.4); cell.position.set(0, .6, 0); Bd.add(cell);
  const top = toyStrand(seq, { y: .95, s, face: true }); Bd.add(top.group);
  const bot = toyStrand([...seq].reverse().map(b => PAIR[b]).join(''), { y: 0, s }); Bd.add(bot.group);
  const yF = .95 - .745 * s, meetY = .95 - .36 * s;
  const arT = arrow(2, '#0ea5e9', .08), arB = arrow(2, '#f97316', .08); Bd.add(arT, arB);
  const pops = Array.from({ length: n }, () => K7A.pop('#fde047', .16)); Bd.add(...pops);

  const lNo = label('어? 안 닿아요', .44, '#fecaca'); lNo.position.set(.6, 2.3, 0);
  const lYes = label('악수!', .58, '#fde047'); lYes.position.set(0, 2.3, 0);
  const lBody = label('몸속에서도 똑같아요!', .42, '#fde047'); lBody.position.set(0, 2.7, 0);
  const lNo2 = label('어? 안 맞아요', .44, '#fecaca'); lNo2.position.set(0, -1.55, .3);
  const lYes2 = label('딱 맞아요!', .5, '#fde047'); lYes2.position.set(0, 2.5, 0);
  const labels = [lNo, lYes, lBody, lNo2, lYes2];
  const pop = K7A.pop(); g.add(pop, ...labels);

  function story(t) {
    const turn = seg(t, 4.2, 5.4);
    bori.position.set(lerp(-.75, -.62, turn), 0, 0); duri.position.set(lerp(.75, .62, turn), 0, 0);
    bori.rotation.y = turn * Math.PI / 2; duri.rotation.y = -turn * Math.PI / 2;
    const kA = t < 3.4 ? seg(t, .8, 1.8) : 1 - seg(t, 3.4, 4.1), kB = seg(t, 5.6, 6.6);
    const M = V(0, .8 + (t > 6.6 && t < 8.4 ? .07 * Math.sin((t - 6.6) * 14) : 0), 0);
    if (t < 4.2) { reach(bori, aB, V(.15, .8, .35), kA); reach(duri, aD, V(1.75, .8, .3), kA); }
    else { reach(bori, aB, M.clone().add(V(-.05, 0, -.03)), kB); reach(duri, aD, M.clone().add(V(.05, 0, .03)), kB); }
    K7A.popAt(pop, (t - 6.6) / .6, V(0, .8, 0));
    lNo.visible = t > 2.0 && t < 3.6; lYes.visible = t > 6.6 && t < 9.8;
  }
  function body(t) {
    cell.scale.setScalar(.3 + .7 * seg(t, 0, .8));
    const off = -6 * (1 - seg(t, .3, 2.2));
    top.group.position.x = off;
    const k = seg(t, 4.2, 5.8);
    bot.group.position.x = off; bot.group.rotation.z = Math.PI * k;
    let y = yF - .3 + (t > 2.4 && t < 3.0 ? .12 * Math.sin(Math.PI * seg(t, 2.4, 3.0)) : 0);
    y -= 2.2 * Math.sin(Math.PI * k);
    y = lerp(y, yF, seg(t, 6.0, 7.0));
    bot.group.position.y = y;
    arT.rotation.z = Math.PI / 2; arT.position.set(-1 + off, 1.85, 0);
    arB.rotation.z = k < .5 ? Math.PI / 2 : -Math.PI / 2; arB.position.set((k < .5 ? -1 : 1) + off, -1.0, 0);
    arB.scale.setScalar(.15 + .85 * Math.abs(1 - 2 * k));
    pops.forEach((p, i) => K7A.popAt(p, (t - 7.0 - i * .12) / .6, V(top.x(i), meetY, 0)));
    lBody.visible = t < 2.3; lNo2.visible = t > 2.6 && t < 4.1; lYes2.visible = t > 7.0;
  }

  const draw = (t, ph) => {
    const st = ph === 1 || ph === 2 || (ph === 0 && t < 6);
    S.visible = st; Bd.visible = !st;
    labels.forEach(l => l.visible = false); pop.visible = false;
    if (st) story(ph === 0 ? t + 4.0 : t); else body(ph === 0 ? t - 6 : t);
    if (K7A.naming()) labels.forEach(l => l.visible = false);
  };
  draw.spots = {
    1: [['🔍 안 닿는 손', [.7, .8, .3], 2.8, '같은 쪽을 보면 오른손이 엇갈려요', null, { loop: [.8, 3.6], slow: .5 }],
        ['🔍 악수하는 손', [0, .8, 0], 2.2, '마주 보니까 손이 딱 잡혀요', null, { loop: [5.4, 8.4], slow: .5 }]],
    2: [['🔍 안 닿는 손', [.7, .8, .3], 2.8, '같은 쪽을 보면 오른손이 엇갈려요', null, { loop: [.8, 3.6], slow: .5 }],
        ['🔍 악수하는 손', [0, .8, 0], 2.2, '마주 보니까 손이 딱 잡혀요', null, { loop: [5.4, 8.4], slow: .5 }]],
    3: [['🔍 안 맞는 모양', [0, .3, 0], 2.8, '같은 쪽을 보면 모양이 서로 등을 돌려요', null, { loop: [2.2, 4.1], slow: .5 }],
        ['🔍 딱 맞는 곳', [0, meetY, 0], 2.6, '빙글 돌아 마주 보니 모양이 쏙!', null, { loop: [5.8, 7.8], slow: .5 }]],
    0: [['🔍 악수하는 손', [0, .8, 0], 2.2, '마주 보니까 손이 딱 잡혀요', null, { loop: [1.4, 4.4], slow: .5 }],
        ['🔍 딱 맞는 곳', [0, meetY, 0], 2.6, '몸속 두 줄도 마주 보니 쏙!', null, { loop: [11.8, 13.8], slow: .5 }]],
  };
  draw.cam = { 2: [[1.4, 0], [3.9, -1], [5.6, 1], [9.0, -1]], 3: [[2.4, 0], [4.1, -1], [6.4, 1], [9.6, -1]], 0: [[1.6, 0], [5.4, -1], [12.4, 1], [14.6, -1]] };
  return draw;
};
