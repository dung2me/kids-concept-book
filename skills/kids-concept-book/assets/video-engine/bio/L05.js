// 5. 전사 (기준 예시 레슨: 다른 레슨도 이 구조를 따라요)
LESSONS[4] = {
  scene: 'transcription', law: 'DNA를 베껴 써요', title: '눈 달린 친구의 베껴 쓰기',
  cam: [0, 1.2, 9.5], tgt: [0, .3, 0], fit: 1.3, T: 13,
  story: 'DNA 설계도는 세포 한가운데 방(핵)에만 있어요. 밖으로 들고 나갈 수 없대요.',
  watch: [
    ['꼬인 사다리 DNA에 눈 달린 친구가 찾아와 꽉 붙잡아요.', 7],
    ['친구가 지퍼를 열고 한 칸씩 가며, 짝꿍 글자를 붙여 RNA 쪽지를 써요.', 11, '🔍 「지퍼 여는 곳」을 누르고 🐢 느리게로 보면 글자가 하나씩 붙어요!'],
    ['다 쓰면 쪽지는 밖으로 출발! DNA는 다시 지퍼를 닫고 그대로 있어요.', 7],
  ],
  q: '눈 달린 친구가 지나가면 뭐가 생겼나요?',
  choices: [['📜', 'RNA 쪽지가 나와요!'], ['✂️', 'DNA가 싹둑 잘려요!'], ['💨', 'DNA가 몽땅 사라져요!']], answer: 0,
  hint: '친구가 지나간 뒤에 주황색 줄이 길어졌지요?',
  q2: '왜 DNA 대신 쪽지를 만들까요?',
  choices2: [['📚', '원본은 집에 두려고!'], ['🍭', '쪽지가 더 맛있어서!'], ['🏋️', '원본이 너무 무거워서!']], answer2: 0,
  hint2: '소중한 설계도 원본은 방에 두고, 베낀 쪽지만 들고 나가요.',
  kid: '원본은 집에 두려고!',
  name: { term: '전사', what: 'DNA 설계도의 한 부분을 RNA 쪽지로 베껴 쓰는 거예요. 원본은 그대로!' },
  habit: '소중한 물건은 제자리에 두고 써요. 다 쓰면 다시 제자리!',
  adult: '어른용 · 전사(transcription): RNA 중합효소가 프로모터에 결합해 이중나선을 국소적으로 풀고(전사 버블), 주형 가닥에 상보적인 mRNA를 5′→3′ 방향으로 합성한다(T 대신 U). 진핵세포에서는 핵 안에서 일어나고 mRNA는 핵공으로 나간다.',
};

SCENES.transcription = (g, ctx) => {
  const seq = 'GCTATGACCGTAGCTTACGGATCCTAGCA', n = seq.length, s0 = 4, s1 = 23;
  const dna = dnaModel(seq, { rise: .3 }); g.add(dna.group);
  const X = i => dna.x(0) + i * .3;
  const rna = beadChain([...seq].map(c => c === 'T' ? 'U' : c), { color: '#fb923c', br: .1 }); g.add(rna.group);
  const pol = critter(1.05, tmat('#f472b6', .32), { eyeY: .62 }); g.add(pol);
  const lp = label('베껴 쓰는 친구', .34, '#fde047'), ld = label('DNA', .42), lr = label('RNA 쪽지', .38, '#fdba74');
  g.add(lp, ld, lr);
  // 떠다니는 글자 구슬 (재료)
  const free = Array.from({ length: 8 }, (_, k) => { const b = ball(.1, BASE['AUGC'[k % 4]]); g.add(b); return b; });
  const O = new Array(n).fill(0);
  let newest = V();
  const state = (t, arr, ok, p, lv) => {
    const a = ease(arr);
    pol.position.set(lerp(-6, X(p), a) + 3 * lv, lerp(3, 0, a) + 3 * lv, 0);
    pol.visible = lv < .98; wobble(pol, t, arr < 1 || lv > 0 ? 1.5 : .6);
    for (let i = 0; i < n; i++) {
      O[i] = ok * clamp((3.2 - Math.abs(i - p)) / 1.5, 0, 1) * (1 - lv);
      const o = ease(O[i]); dna.bp[i].offA.set(0, .45 * o, -.3 * o);
    }
    dna.update(0, i => O[i]);
    rna.place(i => {
      if (i < s0 || i > s1 || ok < 1 || p < i - 1) return { v: false };
      if (p < i) { const f = ease(p - (i - 1)), from = V(X(i) + .9, -1.7, 1); newest = from.lerp(V(X(i), .1, 0), f); return { p: newest.clone(), d: V(0, -1, 0) }; }
      const back = p - i + lv * 4;
      if (back < 2.2) return { p: V(X(i), .1, 0), d: V(0, -1, 0) };
      const j = back - 2.2, ex = X(Math.min(p, s1) - 2.2);
      return { p: V(ex - .2 * j - 2.5 * lv, .1 + .28 * j + 2.2 * lv, .22 * j + .08 * Math.sin(t * 2 + i)), d: V(0, -1, .3) };
    });
    lp.position.copy(pol.position).add(V(0, 1.35, 0)); lp.visible = pol.visible;
    ld.position.set(X(0) - .1, 1.25, 0);
    const mid = rna.items[s0].v ? rna.items[s0].p : null;
    lr.visible = !!mid && (p - s0 > 6 || lv > 0); if (mid) lr.position.copy(mid).add(V(0, .55, 0));
    free.forEach((b, k) => { b.visible = ok > 0 && lv < .5; b.position.set(pol.position.x + 1.2 * Math.cos(t * 1.3 + k * .8), -1.5 + .4 * Math.sin(t * 2 + k), .9 + .3 * Math.sin(t + k)); });
  };
  const draw = (t, ph) => {
    if (ph === 1) state(t, seg(t, .3, 3.5), seg(t, 3.8, 5.8), s0, 0);
    else if (ph === 2) state(t, 1, 1, s0 + (s1 - s0) * clamp((t - .5) / 9.5, 0, 1), 0);
    else if (ph === 3) state(t, 1, 1, s1, seg(t, .5, 4.5));
    else state(t, seg(t, 0, 2), seg(t, 2, 2.8), s0 + (s1 - s0) * clamp((t - 2.8) / 7.6, 0, 1), seg(t, 10.6, 12.6));
  };
  const rnaMid = () => g.localToWorld((rna.items[s0 + 5].v ? rna.items[s0 + 5].p : V()).clone());
  draw.spots = {
    1: [['🔍 눈 달린 친구', pol, 3.4, '이 친구가 DNA를 읽고 베껴 써요'], ['🔍 꼬인 사다리', [-2, 0, 0], 3.5, '두 줄이 빙글빙글 꼬여 있어요']],
    2: [['🔍 지퍼 여는 곳', pol, 3.4, '지퍼가 열린 곳에서 짝꿍 글자를 하나씩 붙여요', [.25, 1.95]], ['🔍 새 글자', () => g.localToWorld(newest.clone()), 2.4, null, [.4, 1.9]]],
    3: [['🔍 RNA 쪽지', rnaMid, 3.2, '베낀 쪽지가 밖으로 나가요']],
    0: [['🔍 지퍼 여는 곳', pol, 3.4, null, [.25, 1.95]], ['🔍 RNA 쪽지', rnaMid, 3.2]],
  };
  return draw;
};
