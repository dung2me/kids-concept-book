// 10. 유전자 교정
LESSONS[9] = {
  scene: 'editing', law: '틀린 글자 고치기', title: '잘라 내고, 새 조각 넣고, 꼭꼭 붙이기',
  cam: [0, 1, 8.6], tgt: [0, .4, 0], fit: 1.35, T: 12,
  story: 'DNA에 틀린 글자가 하나 있으면 몸에 탈이 날 수 있어요. 유전자 가위로 고쳐 볼까요?',
  watch: [
    ['빨간 동그라미 안에 틀린 글자가 있어요. 가위 친구가 그 조각 양쪽을 싹둑 잘라 내요.', 6.5, '🔍 「틀린 글자」를 누르면 노란 막대가 보여요. 원래는 빨간 막대여야 해요!'],
    ['맞는 글자가 든 금색 새 조각을 쏙 넣으면, 수리 친구들이 끊긴 곳을 꼭꼭 붙여요.', 7.5, '🔍 「붙이는 곳」을 누르면 수리 친구가 붙이는 걸 크게 봐요!'],
    ['고친 설계도로 만든 피 세포는 뾰족한 모양에서 동글동글한 모양이 돼요!', 9],
  ],
  q: '틀린 글자는 어떻게 됐나요?',
  choices: [['✨', '새 조각으로 바뀌었어요!'], ['🙈', '그냥 그대로 남아 있었어요!'], ['🔴', '빨간 글자가 더 많아졌어요!']], answer: 0,
  hint: '금색 새 조각이 들어간 다음 초록 동그라미가 나왔지요?',
  q2: '왜 새 조각을 같이 넣어 줄까요?',
  choices2: [['🩹', '맞는 글자로 고치려고!'], ['🎀', '잘린 곳이 예뻐 보이라고!'], ['📏', 'DNA를 더 길게 만들려고!']], answer2: 0,
  hint2: '새 조각 안에는 원래 있어야 할 맞는 글자가 들어 있어요.',
  kid: '맞는 글자로 고치려고!',
  name: { term: '유전자 교정', what: '유전자 가위로 자르고, 맞는 글자가 든 새 조각을 넣어서 틀린 글자를 고치는 거예요.' },
  habit: '글씨를 틀리면 지우개로 그 글자만 고쳐 써요. 다 버리지 않아도 돼요!',
  adult: '어른용 · 유전자 교정: Cas9이 이중 가닥을 자르면 세포는 비상동 말단 연결(NHEJ)이나 상동 재조합(HDR)으로 복구한다. 올바른 서열의 주형 DNA를 함께 넣으면 HDR로 돌연변이를 고칠 수 있다(예: 겸상적혈구빈혈의 HBB GAG→GTG 변이). 2023년 영국·미국이 처음 승인한 CRISPR 치료제 Casgevy는 BCL11A 조절 부위를 잘라 태아 헤모글로빈을 다시 켜는 방식이다.',
};

SCENES.editing = (g, ctx) => {
  // 피 설계도(HBB) 앞부분: 9~11번 GTG(틀림) → GAG(맞음). 10번 T가 틀린 글자.
  const seq = 'CTGACTCCT' + 'GTG' + 'GAGAAGTCTGCC', n = seq.length, rise = .3, TAU = Math.PI * 2;
  const dg = new THREE.Group(); g.add(dg);
  const dna = dnaModel(seq, { rise }); dg.add(dna.group);
  const X = i => dna.x(i);
  const fix = dnaModel('GAG', { rise, x0: X(9), c1: '#fbbf24', c2: '#fbbf24' }); dg.add(fix.group);
  const ringR = mesh(new THREE.TorusGeometry(.78, .05, 8, 40), emat('#ef4444', .8)); ringR.position.x = X(10);
  const ringG = mesh(new THREE.TorusGeometry(.78, .05, 8, 40), emat('#22c55e', .8)); ringG.position.x = X(10);
  dg.add(ringR, ringG);
  const cutter = critter(.6, tmat('#38bdf8', .38), { eyeY: .55 }); dg.add(cutter);
  const xc1 = (X(8) + X(9)) / 2, xc2 = (X(11) + X(12)) / 2;
  const flashes = [xc1, xc2].map(x => { const f = ball(.4, new THREE.MeshBasicMaterial({ color: '#fff7ae', transparent: true })); f.position.set(x, 0, .2); dg.add(f); return f; });
  const helpers = [0, 1].map(() => { const c = critter(.28, '#34d399', { eyeY: .3 }); dg.add(c); return c; });
  const glue = Array.from({ length: 4 }, () => { const r = rod(.045, '#fbbf24'); dg.add(r); return r; });
  const sparks = Array.from({ length: 8 }, () => { const s = ball(.06, emat('#fef08a', 1)); dg.add(s); return s; });
  const lWrong = label('틀린 글자!', .52, '#fca5a5'), lSnip = label('싹둑!', .65, '#fde047'), lNew = label('새 조각', .52, '#fde047');
  const lFixer = label('수리 친구', .48, '#6ee7b7'), lGood = label('고쳤어요!', .6, '#86efac');
  dg.add(lWrong, lSnip, lNew, lFixer, lGood);
  // 피 세포 (뾰족 → 동글)
  const cells = [-2.2, 0, 2.2].map(x => {
    const c = new THREE.Group(), sick = mesh(new THREE.TorusGeometry(.5, .15, 10, 24, Math.PI * 1.15), '#b91c1c'), round = mesh(new THREE.TorusGeometry(.38, .21, 12, 28), '#ef4444');
    sick.rotation.z = -.2; c.add(sick, round); c.position.set(x, -1.5, 0); g.add(c); return { c, sick, round };
  });
  const lSick = label('뾰족 세포', .55, '#fecaca'), lRound = label('동글 세포', .55, '#fecaca'); lSick.position.set(0, -.45, .5); lRound.position.set(0, -.45, .5); g.add(lSick, lRound);
  let jL = V(), newC = V();
  const at = (τ, spin = 0) => {
    // 가위 친구: 들어와서 자르고 떠나요
    const ci = seg(τ, 2, 3.2), co = seg(τ, 4, 5);
    cutter.position.set(lerp(-6, X(10), ease(ci)), 1.55 + 3 * ease(co), .1); cutter.visible = τ > 1.9 && co < .99; wobble(cutter, τ, 1);
    const cut = τ >= 3.4, fk = (τ - 3.4) / .6;
    flashes.forEach(f => { f.visible = fk > 0 && fk < 1; f.scale.setScalar(.2 + 1.2 * fk); f.material.opacity = 1 - fk; });
    lSnip.visible = τ > 3.4 && τ < 4.4; lSnip.position.set(X(10), 2.6, 0);
    // 틀린 조각 빼내기
    const r = seg(τ, 3.8, 5);
    for (let i = 9; i <= 11; i++) { dna.bp[i].off.set(0, 2.6 * ease(r), 1.4 * ease(r)); dna.bp[i].hide = r >= .999; }
    dna.bp[8].cut = dna.bp[11].cut = cut;
    ringR.visible = τ < 3.8 || (r > 0 && r < .999); ringR.position.set(X(10), 2.6 * ease(r), 1.4 * ease(r)); ringR.scale.setScalar(τ < 3.4 ? pulse(τ) : 1);
    lWrong.visible = τ < 3.4; lWrong.position.set(X(10), 1.35, .4);
    // 새 조각 넣기
    const a = seg(τ, 5.2, 6.6), off = V(0, 2.6, 1.4).multiplyScalar(1 - ease(a));
    fix.group.visible = τ > 5.0; fix.group.position.copy(off);
    lNew.visible = τ > 5.0 && τ < 7.2; lNew.position.set(X(10), 1.3, 0).add(off);
    newC = V(X(10), 0, 0).add(off);
    // 수리 친구가 붙이기
    const hi = seg(τ, 6.6, 7.2), ho = seg(τ, 8.6, 9.2), gk = seg(τ, 7.2, 8.4);
    const ends = [[dna.localA(8), fix.localA(0)], [dna.localB(8), fix.localB(0)], [fix.localA(2), dna.localA(12)], [fix.localB(2), dna.localB(12)]];
    glue.forEach((rd, k) => { const [p, q] = ends[k], q2 = q.clone().add(k < 2 ? off : V()), p2 = p.clone().add(k < 2 ? V() : off); rd.visible = gk > 0 && a >= 1; if (rd.visible) stick(rd, p2, p2.clone().lerp(q2, gk)); });
    const J = [V(xc1, 0, 0), V(xc2, 0, 0)]; jL = J[0];
    helpers.forEach((h, k) => { h.visible = hi > 0 && ho < .99; h.position.copy(J[k]).add(V(0, .95 + 3 * (1 - ease(hi)) + 3 * ease(ho), .55)); wobble(h, τ * 1.3, 1.5); });
    sparks.forEach((s, k) => { const j = J[k >> 2], ang = τ * 5 + k * 1.57; s.visible = gk > 0 && gk < 1; s.position.copy(j).add(V(.12 * Math.sin(ang), .55 * Math.cos(ang), .55 * Math.sin(ang))); });
    lFixer.visible = hi > .5 && ho < .5; lFixer.position.set(xc1 - .4, 1.75, .5);
    ringG.visible = τ > 8.8; ringG.scale.setScalar(pulse(τ));
    lGood.visible = τ > 8.8; lGood.position.set(X(10), 1.4, .4);
    dna.update(spin); fix.update(spin + 9 * TAU / 10);
  };
  const cellState = (t, on) => {
    cells.forEach(({ c, sick, round }, i) => {
      c.visible = on; if (!on) return;
      const k = seg(t, 2.5, 4.5);
      sick.scale.setScalar(1 - k + .001); round.scale.setScalar(k + .001);
      c.rotation.set(.5, .6 * Math.sin(t * .8 + i), 0); c.position.y = -1.5 + .1 * Math.sin(t * 2 + i);
    });
    lSick.visible = on && t < 2.6; lRound.visible = on && t > 4.4;
  };
  const draw = (t, ph) => {
    const three = ph === 3;
    dg.scale.setScalar(three ? .6 : 1); dg.position.y = three ? 1.4 : 0;
    cellState(t, three);
    if (ph === 1) at(Math.min(t, 5.3));
    else if (ph === 2) at(5.0 + Math.min(t, 5.5));
    else if (three) at(10.5, .8 * t);
    else at(Math.min(t, 10.5));
  };
  const D = v => () => dg.localToWorld(v().clone());
  draw.spots = {
    1: [['🔍 틀린 글자', D(() => V(X(10), 0, 0)), 3.0, '노란 막대 자리에 빨간 막대가 와야 해요', [0, 1.45]], ['🔍 자르는 곳', D(() => V(X(10), .6, 0)), 3.6, '틀린 글자 양쪽을 싹둑 잘라요']],
    2: [['🔍 새 조각', D(() => newC), 2.6, '맞는 글자가 든 금색 새 조각이에요'], ['🔍 붙이는 곳', D(() => jL), 2.2, '수리 친구가 끊긴 곳을 꼭꼭 붙여요', [.3, 1.35]]],
    3: [['🔍 동글 세포', [0, -1.5, 0], 2.6, '고친 설계도로 만든 피 세포는 동글동글해요'], ['🔍 고친 DNA', D(() => V(X(10), 0, 0)), 2.2, '초록 동그라미 안 글자가 고쳐졌어요']],
    0: [['🔍 틀린 글자', D(() => V(X(10), 0, 0)), 3.0, null, [0, 1.45]], ['🔍 붙이는 곳', D(() => jL), 2.2, null, [.3, 1.35]]],
  };
  return draw;
};
