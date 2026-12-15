// 7. 복제
LESSONS[6] = {
  scene: 'replication', law: 'DNA를 하나 더 만들어요', title: '반쪽마다 새 짝꿍을 붙여요',
  cam: [0, .8, 10], tgt: [0, 0, 0], fit: 1.35, T: 15,
  story: '세포는 둘로 나뉘며 자라요. 나뉘기 전에 DNA 설계도도 하나 더 있어야 해요.',
  watch: [
    ['지퍼 여는 친구가 와서 꼬인 사다리를 한가운데부터 쭉 열어요.', 8],
    ['열린 반쪽마다 금색 새 짝꿍이 와서 딱 붙어요. 짝꿍 글자는 정해져 있어요!', 12, '🔍 「새 짝꿍」을 누르면 새 글자가 붙는 걸 크게 봐요!'],
    ['똑같은 DNA가 두 개! 세포가 둘로 나뉘면서 하나씩 가져가요.', 9],
  ],
  q: '다 끝나고 DNA는 어떻게 됐나요?',
  choices: [['✌️', '똑같은 게 두 개!'], ['☝️', '그대로 딱 한 개예요!'], ['💔', '반쪽짜리만 두 개!']], answer: 0,
  hint: '마지막에 세포 두 개가 DNA를 하나씩 가져갔지요?',
  q2: '왜 DNA를 하나 더 만들까요?',
  choices2: [['🏠', '나뉜 방에 하나씩 주려고!'], ['🗑️', '헌 DNA를 버리고 싶어서!'], ['🎲', '심심해서 놀이하려고 해서!']], answer2: 0,
  hint2: '세포가 둘이 되면 둘 다 설계도가 있어야 해요.',
  kid: '나뉜 방에 하나씩 주려고!',
  name: { term: '복제', what: 'DNA를 똑같이 하나 더 만드는 거예요. 지퍼를 열고 반쪽마다 새 짝꿍을 붙여요!' },
  habit: '세포가 나뉘어야 키가 커요. 일찍 자고 푹 자요!',
  adult: '어른용 · DNA 복제(replication): 헬리케이스가 이중나선을 풀고 DNA 중합효소가 각 주형 가닥에 상보적인 새 가닥을 합성한다. 새 DNA는 헌 가닥 하나 + 새 가닥 하나로 이루어진다(반보존적 복제, 메셀슨-스탈 1958).',
};

SCENES.replication = (g, ctx) => {
  const seq = 'ATGCGTACCTAGGCATTCGATCCA', n = seq.length, NEW = '#fbbf24';
  // 위 DNA = 헌 보라 줄 + 새 금색 줄, 아래 DNA = 새 금색 줄 + 헌 파랑 줄. 처음엔 겹쳐서 한 개처럼 보여요.
  const U = dnaModel(seq, { rise: .3, c1: '#a78bfa', c2: NEW }), L = dnaModel(seq, { rise: .3, c1: NEW, c2: '#38bdf8' });
  const ug = new THREE.Group(), lg = new THREE.Group(); ug.add(U.group); lg.add(L.group); g.add(ug, lg);
  const X = i => U.x(i);
  const hel = critter(.7, tmat('#f472b6', .42), { eyeY: .6 }); g.add(hel);
  const cellA = ball(1, tmat('#f9a8d4', .16)), cellB = ball(1, tmat('#f9a8d4', .16)); g.add(cellA, cellB);
  const lHel = label('지퍼 여는 친구', .38, '#fde047'), lOld = label('헌 줄', .4, '#c4b5fd'), lNew = label('새 짝꿍', .42, '#fde047');
  const lTwo = label('똑같은 DNA 둘!', .48, '#fde047'), lOld2 = label('헌 줄', .4, '#7dd3fc');
  g.add(lHel, lOld, lNew, lTwo, lOld2);
  let fork = V(), newest = V();
  // p: 갈라진 곳 위치(칸), enter: 친구 들어오기, s: 나뉘기, spin: 돌기
  const state = (t, enter, p, s, spin) => {
    for (let i = 0; i < n; i++) {
      const u = clamp((p - i) / 1.5, 0, 1), k = seg(u, .45, 1), e = ease(u);
      U.bp[i].off.set(0, 1.25 * e, 0); U.bp[i].hideB = k <= 0; U.bp[i].offB.set(0, -.9 * (1 - k), .9 * (1 - k));
      L.bp[i].off.set(0, -1.25 * e, 0); L.bp[i].hideA = k <= 0; L.bp[i].offA.set(0, .9 * (1 - k), .9 * (1 - k));
    }
    U.update(spin); L.update(spin);
    const sc = 1 - .45 * ease(s);
    ug.scale.setScalar(sc); lg.scale.setScalar(sc);
    ug.position.set(-2.4 * ease(s), -1.25 * sc * ease(s), 0); lg.position.set(2.4 * ease(s), 1.25 * sc * ease(s), 0);
    const pc = clamp(p, 0, n - 1);
    hel.position.set(p < 0 ? lerp(-6.5, X(0) - .3, ease(enter)) : X(0) + p * .3 - .3 * (1 - clamp(p, 0, 1)), 0, .1);
    hel.visible = hel.position.x < 5.2 && s < .05; wobble(hel, t, p > 0 && p < n ? 1.4 : .6);
    lHel.visible = hel.visible && p < 8; lHel.position.copy(hel.position).add(V(0, 1.05, 0));
    fork.set(X(pc) - .45, 0, 0);
    const ni = clamp(Math.floor(p - 1.3), 0, n - 1); newest = U.localB(ni).clone();
    lOld.visible = p > 6 && s < .05; lOld.position.set(X(1), 2.25, 0);
    lOld2.visible = lOld.visible; lOld2.position.set(X(1), -2.25, 0);
    lNew.visible = p > 7 && s < .05; lNew.position.copy(U.localB(2)).add(V(-.7, -.25, .9));
    cellA.visible = cellB.visible = s > 0;
    const cx = lerp(4.6, 2.25, ease(s)), cy = lerp(2.7, 1.8, ease(s));
    cellA.scale.set(cx, cy, 1.3); cellB.scale.set(cx, cy, 1.3);
    cellA.position.set(-2.4 * ease(s), 0, 0); cellB.position.set(2.4 * ease(s), 0, 0);
    lTwo.visible = s > .9; lTwo.position.set(0, 2.2, 0);
  };
  const draw = (t, ph) => {
    if (ph === 1) state(t, seg(t, .3, 2.5), t < 2.5 ? -1 : -1 + 5 * seg(t, 3, 7), 0, 0);
    else if (ph === 2) state(t, 1, -1 + (n + 3) * clamp((t - .3) / 10.5, 0, 1), 0, 0);
    else if (ph === 3) state(t, 1, n + 3, seg(t, .5, 3), .7 * Math.max(0, t - 3.2));
    else state(t, seg(t, 0, 1.5), t < 1.5 ? -1 : -1 + (n + 3) * clamp((t - 1.6) / 8.5, 0, 1), seg(t, 10.6, 12.8), 0);
  };
  const W = v => () => g.localToWorld(v().clone());
  draw.spots = {
    1: [['🔍 지퍼 여는 친구', hel, 3, '이 친구가 꼬인 사다리의 지퍼를 열어요']],
    2: [['🔍 새 짝꿍', () => U.group.localToWorld(newest.clone()), 3.4, '열린 반쪽에 맞는 짝꿍 글자만 와서 붙어요', [.35, 1.35]], ['🔍 갈라진 곳', W(() => fork), 3.6, 'Y자처럼 갈라지며 열려요']],
    3: [['🔍 왼쪽 DNA', () => ug.localToWorld(V(0, 1.25, 0)), 3.2, '헌 보라 줄 하나 + 새 금색 줄 하나'], ['🔍 오른쪽 DNA', () => lg.localToWorld(V(0, -1.25, 0)), 3.2, '새 금색 줄 하나 + 헌 파랑 줄 하나']],
    0: [['🔍 갈라진 곳', W(() => fork), 3.6], ['🔍 새 짝꿍', () => U.group.localToWorld(newest.clone()), 3.4, null, [.35, 1.35]]],
  };
  return draw;
};
