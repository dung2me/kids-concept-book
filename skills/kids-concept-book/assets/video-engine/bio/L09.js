// 9. 유전자 가위
LESSONS[8] = {
  scene: 'crispr', law: '똑같은 무늬를 찾아 싹둑', title: '길잡이 쪽지를 든 가위 친구',
  cam: [0, 1.3, 10], tgt: [0, .8, 0], fit: 1.35, T: 15,
  story: '유전자 가위 친구는 길잡이 쪽지를 들고 다녀요. 쪽지와 똑같은 무늬를 찾으면 싹둑!',
  watch: [
    ['가위 친구가 DNA를 따라 오며 한 글자씩 비교해요. 같으면 O, 다르면 X!', 6, '🔍 「비교하는 곳」을 누르면 O와 X가 잘 보여요!'],
    ['안 맞으면 그냥 지나가요. 여섯 글자가 다 맞는 곳을 찾으면 지퍼를 열고 쪽지가 쏙!', 9, '🔍 「딱 맞는 곳」을 누르면 쪽지가 들어가 짝을 맞추는 게 보여요!'],
    ['가위 날이 탁 닫히며 두 줄을 한꺼번에 싹둑! DNA가 둘로 나뉘어요.', 7.5, '🔍 「가위 날」을 누르고 ⏮ 처음부터 보면 자르는 순간을 크게 봐요!'],
  ],
  q: '가위 친구는 어디를 잘랐나요?',
  choices: [['🎯', '쪽지랑 똑같은 곳!'], ['🎲', '아무 데나 막 잘랐어요!'], ['🔚', '맨 끝만 조금 잘랐어요!']], answer: 0,
  hint: 'O가 여섯 개 다 나온 곳에서 멈췄지요?',
  q2: '왜 다른 곳은 그냥 지나갔을까요?',
  choices2: [['🧩', '무늬가 안 맞아서!'], ['😴', '가위가 졸려서 그래요!'], ['🪨', '거기는 너무 단단해서!']], answer2: 0,
  hint2: 'X가 하나라도 나오면 자르지 않고 다음 곳으로 가요.',
  kid: '무늬가 안 맞아서!',
  name: { term: '유전자 가위', what: '길잡이 쪽지와 똑같은 곳만 찾아서 DNA를 싹둑 자르는 아주 작은 가위예요.' },
  habit: '가위는 쓸 곳만 조심조심 잘라요. 다 쓰면 날을 닫아 제자리에!',
  adult: '어른용 · CRISPR-Cas9: 가이드 RNA(약 20염기)가 표적 DNA와 상보 결합하고, PAM 서열(NGG) 바로 앞에서 Cas9의 두 절단 부위(HNH, RuvC)가 양쪽 가닥을 자른다(이중 가닥 절단). 2020 노벨 화학상(샤르팡티에, 다우드나).',
};

SCENES.crispr = (g, ctx) => {
  // 창1 GCTATG(앞 둘만 같음), 창2 GCAGTC(넷만 같음), 창3 GCAGCA(다 같음) + CGG(PAM)
  const seq = 'TA' + 'GCTATG' + 'C' + 'GCAGTC' + 'TT' + 'GCAGCA' + 'CGGTA', n = seq.length, GUIDE = 'GCAGCA', GL = 6;
  const dna = dnaModel(seq, { rise: .3 }); g.add(dna.group);
  const X = i => dna.x(i), rise = .3, wc = w => X(w) + 2.5 * rise;
  const STOPS = [[2, 2.0, 3.6], [9, 4.6, 6.2], [17, 7.4, 99]];   // [창 시작, 비교 시작, 끝]
  const guide = beadChain(GUIDE, { color: '#fb923c', br: .11 }); g.add(guide.group);
  const cas = critter(.95, tmat('#38bdf8', .32), { eyeY: .55 }); g.add(cas);
  const hold = rod(.03, '#fb923c'); g.add(hold);
  // 가위 날 (손잡이 고리 + 날)
  const CUT = 19, xCut = (X(CUT) + X(CUT + 1)) / 2;
  const sc = new THREE.Group(); sc.position.set(xCut, .95, 1.25); g.add(sc);
  const bladeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: .6, roughness: .25 });
  const blades = [1, -1].map(sg => { const b = new THREE.Group(); b.add(box(.14, 2.1, .05, bladeMat, 0, -1.05, sg * .03), mesh(new THREE.TorusGeometry(.2, .06, 8, 20), sg > 0 ? '#f43f5e' : '#8b5cf6', 0, .38, 0)); sc.add(b); return b; });
  const flash = ball(.5, new THREE.MeshBasicMaterial({ color: '#fff7ae', transparent: true })); flash.position.set(xCut, 0, .2); g.add(flash);
  const mO = Array.from({ length: GL }, () => { const l = label('O', .42, '#4ade80'); g.add(l); return l; });
  const mX = Array.from({ length: GL }, () => { const l = label('X', .42, '#f87171'); g.add(l); return l; });
  const lCas = label('가위 친구', .48, '#7dd3fc'), lGuide = label('길잡이 쪽지', .45, '#fdba74'), lNo = label('아니야!', .6, '#fca5a5');
  const lYes = label('딱 맞아!', .62, '#86efac'), lSnip = label('싹둑!', .8, '#fde047'), lTwo = label('두 줄 다 싹둑!', .55, '#fde047');
  g.add(lCas, lGuide, lNo, lYes, lSnip, lTwo);
  const cM = wc(17), bump = (τ, a, b) => seg(τ, a, a + .2) * (1 - seg(τ, b - .2, b));
  let gc = V(), look = V(cM, .2, 0);
  const at = τ => {
    // 가위 친구 위치
    const c1 = wc(2), c2 = wc(9);
    const cx = τ < 2 ? lerp(-7.2, c1, ease(τ / 2)) : τ < 3.6 ? c1 : τ < 4.6 ? lerp(c1, c2, ease(τ - 3.6)) : τ < 6.2 ? c2 : τ < 7.4 ? lerp(c2, cM, ease((τ - 6.2) / 1.2)) : cM;
    const m = seg(τ, 8.8, 9.8) * (1 - seg(τ, 11, 12));             // 쪽지가 DNA 속으로
    const o = seg(τ, 8.4, 9.4) * (1 - seg(τ, 11.2, 12.4));          // 지퍼 열기
    const sep = seg(τ, 11.2, 12.6);                                 // 잘린 두 조각 벌어지기
    const down = Math.max(bump(τ, 2.0, 3.6), bump(τ, 4.6, 6.2), seg(τ, 7.4, 7.6));
    const gy = lerp(1.25 - .2 * down, .15, m), gz = lerp(.35, 0, m), cy = 2.2 - .9 * m + .4 * sep;
    // 고개 젓기 (아니야)
    let shake = 0; for (const [a, b] of [[2.9, 3.5], [5.5, 6.1]]) if (τ > a && τ < b) shake = .4 * Math.sin((τ - a) * 16);
    cas.position.set(cx, cy, -.1); cas.rotation.y = shake; wobble(cas, τ, .7);
    lCas.position.set(cx, cy + 1.05, 0); lCas.visible = τ < 8.2 || τ > 12;
    // 쪽지
    guide.place(j => ({ p: V(cx + (j - 2.5) * rise, gy, gz), d: V(0, -1, 0) }));
    gc.set(cx, gy, gz); stick(hold, V(cx, gy + .08, gz), V(cx, cy - .6, 0));
    lGuide.visible = τ > 1.2 && τ < 3.4; lGuide.position.set(cx - 1.9, gy + .1, .3);
    // O / X 표시
    mO.forEach(l => l.visible = false); mX.forEach(l => l.visible = false);
    for (const [w, cs, ce] of STOPS) {
      if (τ < cs || τ > Math.min(ce, 10.8)) continue;
      for (let j = 0; j < GL; j++) {
        if (τ < cs + .3 + .13 * j) continue;
        const ok = seq[w + j] === GUIDE[j], l = ok ? mO[j] : mX[j];
        l.visible = true; l.position.set(X(w + j), gy + .5 + (m > 0 ? .9 * m : 0), .45);
      }
    }
    lNo.visible = (τ > 2.9 && τ < 3.6) || (τ > 5.5 && τ < 6.2); lNo.position.set(cx, 3.5, 0);
    lYes.visible = τ > 8.2 && τ < 10; lYes.position.set(cM, 3.4, 0);
    // DNA: 지퍼 열기 + 자르기 + 벌어지기
    for (let i = 0; i < n; i++) {
      const B = dna.bp[i], inW = i >= 17 && i <= 22, oi = inW ? o : 0;
      B.offA.set(0, .45 * ease(oi), -.3 * ease(oi));
      B.off.set(i <= CUT ? -1.0 * sep : 1.0 * sep, 0, 0);
    }
    dna.bp[CUT].cut = τ >= 10.6;
    dna.update(0, i => (i >= 17 && i <= 22 ? o : 0));
    // 가위 날
    sc.visible = τ > 9.2 && τ < 12.2; sc.scale.setScalar(seg(τ, 9.2, 9.6) * (1 - seg(τ, 11.8, 12.2)) + .001);
    const ang = .45 * (1 - seg(τ, 10.2, 10.6)); blades[0].rotation.z = ang; blades[1].rotation.z = -ang;
    const fk = (τ - 10.6) / .6; flash.visible = fk > 0 && fk < 1; flash.scale.setScalar(.2 + 1.3 * fk); flash.material.opacity = 1 - fk;
    lSnip.visible = τ > 10.6 && τ < 12.3; lSnip.position.set(xCut, 2.2, .5);
    lTwo.visible = τ > 12.2; lTwo.position.set(0, -1.7, 0);
    look.set(cx, .75, 0);
  };
  const draw = (t, ph) => {
    if (ph === 1) at(Math.min(t, 3.55));
    else if (ph === 2) at(3.6 + Math.min(t, 6.2));
    else if (ph === 3) at(9.6 + Math.min(t, 4.4));
    else at(Math.min(t, 13.6));
  };
  const W = v => () => g.localToWorld(v().clone());
  draw.spots = {
    1: [['🔍 비교하는 곳', W(() => look), 3.8, '한 글자씩 비교해요. O는 같아요, X는 달라요', [0, 1.3]], ['🔍 길잡이 쪽지', W(() => gc), 2.4, '이 쪽지와 똑같은 무늬를 찾아요']],
    2: [['🔍 비교하는 곳', W(() => look), 3.8, null, [0, 1.3]], ['🔍 딱 맞는 곳', [cM, .1, 0], 2.9, '지퍼를 열고 쪽지가 쏙 들어가 짝을 맞춰요', [.4, 1.6]]],
    3: [['🔍 가위 날', [xCut, .2, .5], 2.8, '두 줄을 한꺼번에 싹둑!', [0, 1.45]], ['🔍 잘린 끝', [xCut, 0, 0], 4.2, '잘린 DNA가 둘로 나뉘어요']],
    0: [['🔍 비교하는 곳', W(() => look), 3.8, null, [0, 1.3]], ['🔍 가위 날', [xCut, .2, .5], 2.8, null, [0, 1.45]]],
  };
  return draw;
};
