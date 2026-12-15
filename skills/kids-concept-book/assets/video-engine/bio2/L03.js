// 2권 3. 역평행 — 두 줄은 반대로 달려
LESSONS[2] = {
  scene: 'b2_antiparallel', law: '두 줄은 반대로 달려', title: '왕복 2차선 기차 길',
  cam: [0, 1.0, 6.7], tgt: [0, 0, 0], fit: 1.2, T: 13,
  story: '지난번엔 칸마다 머리와 꼬리가 있었지요? 이번엔 기차 두 줄이 만나요.',
  watch: [
    ['위 기차는 오른쪽으로, 아래 기차는 왼쪽으로! 반대로 달려와 나란히 서고, 빙글 꼬여요.', 11],
    ['가운데를 크게 봐요. 위아래 글자 끝이 딱 맞닿고 손이 착 생겨요.', 9, '🔍 「손잡는 곳」을 누르면 맞닿는 순간이 천천히 되풀이돼요'],
    ['같은 쪽으로 달려오면? 글자가 엇갈려서 못 잡아요. 아래 칸들이 빙글 돌아야 꼭 맞아요!', 10.5],
  ],
  q: '두 기차는 어떻게 달려왔나요?',
  choices: [['↔️', '서로 반대쪽에서요!'], ['➡️', '둘 다 같은 쪽에서요!'], ['↕️', '위아래로 뛰어왔어요!']], answer: 0,
  hint: '위 화살표와 아래 화살표가 서로 다른 쪽을 가리켰지요?',
  q2: '왜 반대로 달려야 할까요?',
  choices2: [['🧩', '그래야 꼭 맞아서!'], ['🎢', '부딪히면 재밌어서요!'], ['🚀', '반대가 더 빨라서요!']], answer2: 0,
  hint2: '같은 쪽으로 오면 글자가 엇갈려요. 반대로 와야 짝꿍 끝이 딱 마주 봐요.',
  kid: '그래야 꼭 맞아서!',
  name: { term: '역평행', what: '나란히 있지만 서로 반대 방향을 보는 거예요. DNA 두 줄은 늘 반대로 달려요!' },
  habit: '좁은 길에서는 오른쪽으로 걸어요. 마주 오는 친구와 부딪히지 않아요.',
  adult: '어른용 · 역평행(antiparallel): 이중나선의 두 가닥은 한쪽이 5′→3′, 다른 쪽이 3′→5′ 방향으로 놓인다. 그래야 상보적 염기가 마주 보고 수소 결합을 이루며 규칙적인 이중나선이 된다.',
};

SCENES.b2_antiparallel = (g) => {
  const S = 1.1, gap = CAR_GAP * S, Y = 1.0, N = 7, top = 'GATCAGC';
  const xs = i => (i - (N - 1) / 2) * gap;
  const handGeo = new THREE.CylinderGeometry(.03, .03, 1, 8), handMat = emat('#fef08a', .9);
  const hLen = 2 * (Y - .58 * S) - .2 * S;
  const pairs = [...top].map((ch, i) => {
    const P = new THREE.Group(); P.position.set(xs(i), 0, 0); g.add(P);
    const a = nucCar(ch, { s: S }), b = nucCar(PAIR[ch], { s: S }); b.rotation.order = 'YXZ';
    P.add(a, b);
    const n = ch === 'G' || ch === 'C' ? 3 : 2;
    const hands = Array.from({ length: n }, (_, k) => { const m = new THREE.Mesh(handGeo, handMat); m.position.set((k - (n - 1) / 2) * .08, 0, 0); P.add(m); return m; });
    return { P, a, b, hands };
  });
  const aTop = arrow(1.3, '#38bdf8', .08), aBot = arrow(1.3, '#fb923c', .08); g.add(aTop, aBot);
  const lOpp = label('서로 반대로!', .46, '#fde047'), lTw = label('빙글 꼬여요!', .46, '#fde047'), lHold = label('손잡기!', .46, '#fde047');
  const lMiss = label('엇갈려서 못 잡아요', .42, '#fca5a5'), lFit = label('이제 꼭 맞아요!', .46, '#fde047');
  for (const l of [lOpp, lTw, lHold, lMiss, lFit]) { l.position.set(0, 2.25, 0); g.add(l); }
  const fl = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff7ae', transparent: true, opacity: 0, depthWrite: false })); g.add(fl);
  const flash = (t, a, x) => { const k = (t - a) / .6; fl.visible = k > 0 && k < 1; if (fl.visible) { fl.position.set(x, 0, 0); fl.scale.setScalar(.5 + 2.2 * k); fl.material.opacity = .8 * (1 - k); } };

  // dxT/dxB: 위·아래 기차 위치, hk: 손, tw: 꼬임, spin: 아래 칸 방향(π = 반대 방향), sh: 아래 줄 반 칸 밀림
  const setAll = (t, dxT, dxB, hk, tw, spin = Math.PI, sh = 0, moving = 0) => {
    pairs.forEach(({ P, a, b, hands }, i) => {
      P.rotation.x = tw * (i - 3) * .5;
      a.position.set(dxT, Y + .09 * moving * Math.abs(Math.sin(t * 9 + i)), 0);
      b.position.set(dxB + sh, -Y - .09 * moving * Math.abs(Math.sin(t * 9 + i + 1)), 0);
      b.rotation.set(Math.PI, spin, 0);
      hands.forEach(m => { m.visible = hk > .01; m.scale.y = Math.max(.001, hLen * hk); });
    });
  };
  const arrows = (on, dxT, dxB, botRot = Math.PI * 1.5) => {
    aTop.visible = aBot.visible = on;
    aTop.rotation.z = Math.PI / 2; aTop.position.set(-.65 + dxT, Y + .65, 0);
    aBot.rotation.z = botRot; const k = (botRot - Math.PI / 2) / Math.PI; // 0 → 오른쪽, 1 → 왼쪽
    aBot.position.set(lerp(-.65, .65, clamp(k, 0, 1)) + dxB, -Y - .65, 0);
  };
  const hideLabels = () => hideAll(lOpp, lTw, lHold, lMiss, lFit);

  const draw = (t, ph) => {
    hideLabels(); fl.visible = false;
    if (ph === 1 || ph === 0) { // 큰 움직임: 반대로 달려와 → 손잡고 → 빙글 꼬임
      const L = ph === 1 ? [3, 3.3, 4, 5.2, 8.2] : [3, 3.2, 4, 6, 9];
      const m = seg(t, 0, L[0]), d = (ph === 1 ? 6.5 : 4.2) * (1 - m);
      setAll(t, -d, d, seg(t, L[1], L[2]), seg(t, L[3], L[4]), Math.PI, 0, m < 1 ? 1 : 0);
      arrows(t < L[2] + .2, -d, d);
      lOpp.visible = t > .6 && t < L[2] + .2; lTw.visible = t > L[4] + .2;
      flash(t, L[1], 0);
      if (typeof mode !== 'undefined' && mode === 'name') hideAll(lOpp, lTw); // 이름표와 겹치지 않게
      return;
    }
    if (ph === 2) { // 작은 움직임: 글자 끝이 맞닿고 손이 착
      const m = seg(t, 0, 3.4), d = 6.5 * (1 - m);
      setAll(t, -d, d, seg(t, 3.5, 4.3), 0, Math.PI, 0, m < 1 ? 1 : 0);
      arrows(t < 3.6, -d, d);
      flash(t, 3.5, 0); lHold.visible = t > 4.3;
      return;
    }
    // ph 3: 같은 쪽으로 오면 엇갈려요 → 아래 칸이 빙글 돌고 미끄러져 꼭 맞아요
    const m = seg(t, 0, 3), d = 6.5 * (1 - m), sp = seg(t, 4.8, 6.4);
    const jig = t > 3.1 && t < 4.6 ? .05 * Math.sin(t * 30) : 0;
    setAll(t, -d, -d + jig, seg(t, 7.8, 8.5), 0, Math.PI * sp, gap * .5 * (1 - seg(t, 6.6, 7.6)), m < 1 ? 1 : 0);
    arrows(t < 7.8, -d, -d, Math.PI / 2 + Math.PI * sp);
    lMiss.visible = t > 3.2 && t < 4.8; lFit.visible = t > 8.5;
    flash(t, 7.8, 0);
  };
  const mid = [xs(3), 0, 0];
  draw.spots = {
    1: [['🔍 가운데 짝', pairs[3].P, 2.2, '반대로 온 두 칸이 손을 잡아요', null, { loop: [2.3, 4.6], slow: .5 }], ['🔍 꼬인 사다리', [0, 0, 0], 4.0, '손잡은 두 줄이 빙글 꼬였어요', [.9, 1.25], { loop: [5, 9.5], slow: 1 }]],
    2: [['🔍 손잡는 곳', mid, 1.9, '반대로 온 두 칸의 글자 끝이 딱 맞닿아요', null, { loop: [2.4, 4.8], slow: .5 }], ['🔍 A·T 손 두 개', [xs(1), 0, 0], 1.9, 'A와 T는 손 두 개로 잡아요', null, { loop: [2.4, 4.8], slow: .5 }]],
    3: [['🔍 엇갈린 곳', mid, 2.2, '같은 쪽으로 오면 글자 끝이 엇갈려요', null, { loop: [2.4, 4.8], slow: .5 }], ['🔍 빙글 돌기', [xs(3), -.6, 0], 2.6, '아래 칸이 빙글 돌고 미끄러져서 꼭 맞아요', [.6, 1.3], { loop: [4.6, 8.8], slow: .5 }]],
    0: [['🔍 손잡는 곳', mid, 1.9, '글자 끝이 딱 맞닿아 손이 생겨요', null, { loop: [2.2, 4.4], slow: .5 }], ['🔍 꼬인 사다리', [0, 0, 0], 4.0, '빙글 꼬였어요', [.9, 1.25]]],
  };
  draw.cam = { 2: [[2.0, 0], [6.6, -1]], 3: [[2.6, 0], [4.7, 1], [9.2, -1]], 0: [[2.0, 0], [5.4, -1]] };
  return draw;
};
