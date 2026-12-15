// 8. 분자 모터
LESSONS[7] = {
  scene: 'kinesin', law: '세포 속 짐꾼', title: '기찻길을 걷는 두 발 친구',
  cam: [0, 2.2, 8.8], tgt: [0, 1.5, 0], fit: 1.3, T: 12,
  story: '세포 속에도 길이 있어요. 짐을 나르는 아주 작은 친구가 살아요.',
  watch: [
    ['기찻길 위에 두 발 친구가 짐 주머니를 메고 서 있어요. 노란 밥을 먹으면 한 걸음!', 8],
    ['왼발, 오른발! 뒤에 있는 발이 앞으로 휙 넘어가요. 밥 하나에 한 걸음씩.', 12, '🔍 「노란 밥」을 누르고 🐌 아주 느리게로 보면 발이 넘어가는 게 보여요!'],
    ['밥이 없으면 그 자리에 멈춰서 기다려요. 밥이 오면 다시 출발!', 8.5],
  ],
  q: '두 발 친구는 어떻게 짐을 날랐나요?',
  choices: [['🚶', '한 발씩 번갈아 걸어요!'], ['🐸', '두 발로 깡충깡충 뛰어요!'], ['🎈', '바람 타고 둥둥 날아가요!']], answer: 0,
  hint: '뒤에 있던 발이 앞으로 넘어가고, 또 다른 발이 넘어갔지요?',
  q2: '왜 멈췄다가 다시 걸을까요?',
  choices2: [['🍙', '밥을 먹어야 걸어서!'], ['🦵', '다리가 아파서 쉬려고!'], ['🧊', '기찻길이 꽁꽁 미끄러워서!']], answer2: 0,
  hint2: '노란 밥이 없을 때 멈췄고, 노란 밥이 오자 다시 걸었어요.',
  kid: '밥을 먹어야 걸어서!',
  name: { term: '분자 모터', what: '세포 속에서 밥(에너지)을 먹고 움직이는 아주 작은 기계예요. 한 걸음씩 짐을 날라요!' },
  habit: '밥을 꼭꼭 씹어 골고루 먹어요. 몸속 작은 일꾼들도 힘이 나요!',
  adult: '어른용 · 분자 모터: 키네신은 ATP 1개를 가수분해할 때마다 미세소관 위를 약 8 nm씩 손 바꾸기(hand-over-hand) 방식으로 걸으며 소낭(짐)을 세포 바깥쪽(+ 끝)으로 운반한다. 다이네인, 근육의 미오신도 분자 모터다.',
};

SCENES.kinesin = (g, ctx) => {
  // 기찻길(미세소관)
  const segGeo = new THREE.CylinderGeometry(.17, .17, .48, 16), mA = mat('#86efac'), mB = mat('#22c55e');
  for (let j = -12; j <= 12; j++) { const m = new THREE.Mesh(segGeo, j % 2 ? mA : mB); m.rotation.z = Math.PI / 2; m.position.set(j * .5, 0, 0); g.add(m); }
  const S = .8, x0 = -3.2, xj = j => x0 + j * S;
  const feet = [0, 1].map(() => { const f = ball(.2, '#f472b6'); f.scale.set(1.3, .8, 1); g.add(f); return f; });
  const legs = [0, 1].map(() => { const r = rod(.07, '#f9a8d4'); g.add(r); return r; });
  const body = critter(.34, '#ec4899', { eyeY: .3 }); g.add(body);
  const stalk = rod(.05, '#f9a8d4'); g.add(stalk);
  const cargo = new THREE.Group(); cargo.add(ball(.85, tmat('#fde68a', .45)));
  [['#60a5fa', .3, .2, .1], ['#f87171', -.3, -.1, .2], ['#a78bfa', 0, -.35, -.2], ['#34d399', .1, .35, -.3], ['#fb923c', -.2, .25, .35]].forEach(([c, x, y, z]) => cargo.add(ball(.16, c, x, y, z)));
  g.add(cargo);
  const atp = ball(.15, emat('#facc15', 1)); g.add(atp);
  const lTrack = label('기찻길', .45, '#bbf7d0'), lCargo = label('짐 주머니', .45, '#fde047'), lWalk = label('걷는 친구', .45, '#fbcfe8');
  const lAtp = label('노란 밥', .45, '#fde047'), lYum = label('냠!', .5, '#fde047'), lHungry = label('배고파요…', .45, '#fecaca');
  g.add(lTrack, lCargo, lWalk, lAtp, lYum, lHungry);
  let lead = V(), hip = V();
  // p: 걸음 수(소수), food: 밥이 있나, labels: 이름 라벨 보이기
  const state = (t, p, food = true, labels = false, hungry = false) => {
    const k = Math.floor(p), f = p - k, s = seg(f, .35, .85), sw = Math.sin(Math.PI * s);
    const fp = [0, 1].map(m => k % 2 === m ? V(lerp(xj(k), xj(k + 2), s), .25 + .75 * sw, .35 * sw) : V(xj(k + 1), .25, 0));
    feet.forEach((o, m) => o.position.copy(fp[m]));
    hip = fp[0].clone().add(fp[1]).multiplyScalar(.5).add(V(0, .95 - .15 * sw - (hungry ? .12 : 0), 0));
    legs.forEach((r, m) => stick(r, fp[m], hip));
    body.position.copy(hip).add(V(0, .2, 0)); wobble(body, t, hungry ? .3 : 1);
    body.rotation.z = hungry ? .15 * Math.sin(t * 2) : 0;
    const cp = hip.clone().add(V(-.55, 2.0, 0)); cargo.position.copy(cp); cargo.rotation.z = .08 * Math.sin(t * 3);
    stick(stalk, hip.clone().add(V(0, .45, 0)), cp.clone().add(V(.15, -.8, 0)));
    lead = fp[(k + 1) % 2].clone();
    const a = seg(f, 0, .32);
    atp.visible = food && f < .38; atp.position.copy(lead.clone().add(V(1.3, 1.6, .9)).lerp(lead.clone().add(V(0, .3, .1)), a));
    atp.scale.setScalar(f > .32 ? 1 - seg(f, .32, .38) : 1);
    lYum.visible = food && f > .3 && f < .6; lYum.position.copy(lead).add(V(.5, .8, .3));
    lAtp.visible = labels && atp.visible; lAtp.position.copy(atp.position).add(V(.4, .45, 0));
    lTrack.visible = lCargo.visible = lWalk.visible = labels;
    lTrack.position.set(3.3, -.6, 0); lCargo.position.copy(cp).add(V(0, 1.2, 0)); lWalk.position.copy(body.position).add(V(1.1, .2, 0));
    lHungry.visible = hungry; lHungry.position.copy(body.position).add(V(0, .9, .6));
  };
  const draw = (t, ph) => {
    if (ph === 1) state(t, seg(t, 3.5, 7.3), true, true);
    else if (ph === 2) state(t, clamp((t - .4) / 1.45, 0, 7));
    else if (ph === 3) {
      if (t < 1.6) state(t, seg(t, .2, 1.6));
      else if (t < 5) state(t, 1, false, false, t > 2);
      else state(t, Math.min(3, 1 + (t - 5) / 1.4));
    } else state(t, clamp((t - .4) / 1.4, 0, 7));
  };
  const W = v => () => g.localToWorld(v().clone());
  draw.spots = {
    1: [['🔍 두 발', W(() => hip.clone().add(V(0, -.45, 0))), 2.6, '두 발로 기찻길을 꼭 디디고 있어요'], ['🔍 짐 주머니', cargo, 3.4, '세포에 필요한 물건이 가득 들어 있어요']],
    2: [['🔍 노란 밥', W(() => lead.clone().add(V(0, .4, 0))), 2.6, '밥을 먹은 발 덕분에 뒷발이 앞으로 넘어가요', [.5, 1.3]], ['🔍 걷는 친구', body, 3.4]],
    3: [['🔍 걷는 친구', body, 3.2, '밥이 없으면 멈춰서 기다려요']],
    0: [['🔍 두 발', W(() => hip.clone().add(V(0, -.45, 0))), 2.8], ['🔍 짐 주머니', cargo, 3.4]],
  };
  return draw;
};
