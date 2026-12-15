// 6. 번역
LESSONS[5] = {
  scene: 'translation', law: '쪽지를 읽고 구슬을 꿰어요', title: '세 글자씩 읽는 친구',
  cam: [0, 1.6, 9.5], tgt: [0, 1, 0], fit: 1.3, T: 14,
  story: '전사로 만든 RNA 쪽지가 방 밖으로 나왔어요. 이 쪽지로 무엇을 만들까요?',
  watch: [
    ['쪽지에 위아래 두 덩어리 친구가 찰칵 붙어요. 쪽지를 읽는 친구예요.', 7],
    ['세 글자를 읽을 때마다 배달 친구가 맞는 구슬을 가져와요. 구슬이 줄줄이 꿰어져요!', 12, '🔍 「배달 친구」를 누르고 🐢 느리게로 보면 구슬이 옮겨 가요!'],
    ['다 읽으면 읽는 친구는 떨어지고, 구슬 줄은 꼭꼭 접혀서 모양이 돼요.', 8],
  ],
  q: '읽는 친구는 쪽지를 어떻게 읽었나요?',
  choices: [['3️⃣', '세 글자씩 읽어요!'], ['1️⃣', '한 글자씩만 읽어요!'], ['📖', '한꺼번에 다 읽어요!']], answer: 0,
  hint: '노란 상자 안에 글자가 몇 개 들어 있었나요?',
  q2: '구슬 줄은 왜 꼭꼭 접힐까요?',
  choices2: [['🔑', '모양이 있어야 일해서!'], ['🥶', '구슬들이 추워서 웅크려서!'], ['🗑️', '줄이 길어서 버리려고!']], answer2: 0,
  hint2: '열쇠도 모양이 맞아야 문이 열려요. 몸속 일꾼도 모양이 중요해요.',
  kid: '모양이 있어야 일해서!',
  name: { term: '번역', what: 'RNA 쪽지의 글자를 세 개씩 읽어서 구슬 줄(단백질)을 만드는 거예요. 글자 말을 구슬 말로 바꿔요!' },
  habit: '고기, 콩, 달걀, 우유를 골고루 먹어요. 몸이 새 구슬을 얻어요!',
  adult: '어른용 · 번역(translation): 리보솜이 mRNA의 코돈(염기 3개)을 읽고, tRNA가 안티코돈으로 짝을 맞춰 해당 아미노산을 운반해 펩타이드 결합으로 잇는다. 폴리펩타이드는 접혀(folding) 기능을 가진 단백질이 된다.',
};

SCENES.translation = (g, ctx) => {
  const rseq = 'AUGGCUAAGGGCUUCCCAGAUGAA', n = rseq.length, rise = .33, NC = 7;
  const X = i => -3.8 + i * rise, xc = k => X(3 * k + 1);
  const rna = beadChain(rseq, { color: '#fb923c', br: .1 }); g.add(rna.group);
  rna.place(i => ({ p: V(X(i), -.3, 0), d: V(0, 1, 0) }));
  const big = critter(.8, tmat('#a78bfa', .38), { eyeY: .55 }), small = critter(.55, tmat('#c4b5fd', .5), { eyes: false, smile: false });
  g.add(big, small);
  const codon = box(3 * rise, .62, .5, tmat('#fde047', .45)); g.add(codon);
  const AC = ['#f43f5e', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#14b8a6', '#f97316'];
  const beads = AC.map(c => { const b = ball(.17, c); g.add(b); return b; });
  const links = Array.from({ length: NC - 1 }, () => { const r = rod(.05, '#e2e8f0'); g.add(r); return r; });
  const trna = [0, 1].map(() => { const c = critter(.3, '#2dd4bf', { eyeY: .35 }); g.add(c); return c; });
  const lRib = label('읽는 친구', .4, '#fde047'), lRna = label('RNA 쪽지', .4, '#fdba74'), lT = label('배달 친구', .38, '#5eead4');
  const l3 = label('세 글자씩!', .42, '#fde047'), lFold = label('꼭꼭 접혀요!', .45, '#fde047');
  g.add(lRib, lRna, lT, l3, lFold);
  // 접힌 모양 자리 (공 모양으로 뭉치기)
  const FC = V(.6, 1.7, 0), folded = AC.map((_, j) => { const y = 1 - 2 * (j + .5) / NC, r = Math.sqrt(1 - y * y), a = j * 2.4; return V(r * Math.cos(a), y, r * Math.sin(a)).multiplyScalar(.42).add(FC); });
  let tPos = V(), newest = V(), foldC = FC.clone();
  const chainAt = (rx, d) => V(rx - .25 - .32 * d, 1.6 + .22 * d, .2 * Math.sin(d * 1.7));

  // c: 붙기(0~1), p: 읽은 묶음 수(0~7, 소수), part: 읽는 친구 떨어지기, fold: 접기
  const state = (t, c, p, part, fold) => {
    p = clamp(p, 0, NC); const k = Math.min(Math.floor(p), NC), f = p - k;
    const rx = k >= NC ? xc(NC) : xc(k) + 3 * rise * seg(f, .72, .95);
    big.position.set(rx, lerp(3.6, .75, ease(c)) + 3 * ease(part), 0);
    small.position.set(rx, lerp(-3.3, -.85, ease(c)) - 3 * ease(part), 0);
    big.visible = small.visible = part < .99; wobble(big, t, .6);
    lRib.visible = big.visible && c > .3 && fold < .1; lRib.position.copy(big.position).add(V(1.45, -.15, .8));
    lRna.position.set(X(0) + .3, -.9, .2);
    codon.visible = c > .95 && part < .1 && k < NC; codon.position.set(rx, -.05, 0); codon.scale.setScalar(pulse(t * .8));
    l3.visible = codon.visible && (p < 1.5) && c > .99; l3.position.set(rx + 1.4, -1.0, .4);
    // 붙은 구슬 수
    const cnt = Math.min(NC, k + (f >= .55 ? 1 : 0));
    const pos = beads.map(() => null);
    for (let j = 0; j < cnt; j++) pos[j] = chainAt(rx, cnt - 1 - j).lerp(folded[j], ease(fold));
    // 배달 친구
    trna.forEach(o => o.visible = false); lT.visible = false;
    if (c > .99 && k < NC) {
      const o = trna[k % 2]; o.visible = f < .95;
      const a = seg(f, 0, .45), lv = seg(f, .6, .95);
      tPos = V(xc(k) + 1.8, 3.6, .8).lerp(V(xc(k), .55, .55), a).lerp(V(xc(k) - 1.6, 3.8, .8), lv);
      o.position.copy(tPos); wobble(o, t, 1.3);
      lT.visible = o.visible && p < 2.5; lT.position.copy(tPos).add(V(.2, .62, 0));
      if (f < .55) { const top = tPos.clone().add(V(0, .42, 0)), mv = seg(f, .45, .55); pos[k] = top.lerp(chainAt(rx, 0), mv); }
    }
    beads.forEach((b, j) => { b.visible = !!pos[j]; if (pos[j]) b.position.copy(pos[j]); });
    links.forEach((r, j) => { const ok = j + 1 < cnt; r.visible = ok; if (ok) stick(r, pos[j], pos[j + 1]); });
    newest = pos[Math.max(0, Math.min(cnt, NC) - 1)] || chainAt(rx, 0);
    lFold.visible = fold > .3; lFold.position.copy(FC).add(V(0, 1.0, 0));
    foldC = fold > 0 ? FC.clone() : newest.clone();
  };
  const draw = (t, ph) => {
    if (ph === 1) state(t, seg(t, .4, 3), clamp((t - 3.8) / 2.4, 0, .62), 0, 0);
    else if (ph === 2) state(t, 1, clamp((t - .3) * NC / 10.5, 0, NC), 0, 0);
    else if (ph === 3) state(t, 1, NC, seg(t, .5, 2.2), seg(t, 1.8, 5));
    else state(t, seg(t, 0, 1.5), clamp((t - 1.6) * NC / 8.4, 0, NC), seg(t, 10.2, 11.5), seg(t, 11, 13));
  };
  const W = v => () => g.localToWorld(v().clone());
  draw.spots = {
    1: [['🔍 읽는 친구', big, 3.4, '두 덩어리가 쪽지를 위아래로 꽉 잡아요'], ['🔍 세 글자', codon, 2.2, '세 글자가 한 묶음이에요']],
    2: [['🔍 배달 친구', W(() => tPos), 2.8, '세 글자에 맞는 구슬을 가져와요'], ['🔍 구슬 줄', W(() => newest), 3, '구슬이 하나씩 줄줄이 꿰어져요']],
    3: [['🔍 구슬 줄', W(() => foldC), 2.8, '구슬 줄이 꼭꼭 접혀 모양이 생겨요']],
    0: [['🔍 배달 친구', W(() => tPos), 2.8], ['🔍 구슬 줄', W(() => newest), 3]],
  };
  return draw;
};
