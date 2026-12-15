// 9. 길잡이 RNA — 쪽지와 문패
LESSONS[8] = {
  scene: 'b2_guide', law: '쪽지와 문패로 찾아요', title: '가위 친구는 어떻게 딱 맞는 곳을 찾을까?',
  cam: [0, 1.0, 9], tgt: [0, .2, 0], fit: 1.25, T: 15,
  story: '지난번엔 세균의 사진첩을 봤지요? 이번엔 쪽지를 든 가위 친구가 긴 DNA에서 딱 한 곳을 찾아가요.',
  watch: [
    ['가위 친구가 쪽지를 들고 DNA를 따라가요. 노란 문패 앞에서 멈춰 쪽지를 맞춰 봐요.', 15],
    ['크게 보면: 먼저 문패를 만지고, 쪽지 글자가 하나씩 짝꿍을 맞춰요. 다 맞으면 싹둑!', 12, '🔍 「쪽지 맞추기」를 누르면 글자가 하나씩 짝을 맞추는 게 천천히 되풀이돼요!'],
    ['문패가 없으면 글자가 맞아도 그냥 지나가요. 문패가 있는 곳에서만 멈춰요.', 12],
  ],
  q: '가위 친구는 어디에서 싹둑 잘랐나요?',
  choices: [['🟨', '문패 옆 맞는 곳!'], ['🎲', '아무 데나 막 잘라요!'], ['🔚', '맨 끝에서 잘라요!']], answer: 0,
  hint: '노란 문패가 있고, 쪽지 글자가 다 O였던 곳이에요.',
  q2: '왜 다른 곳은 안 잘랐을까요?',
  choices2: [['✖️', '쪽지 글자가 안 맞아서!'], ['😴', '가위 친구가 너무 졸려서!'], ['🌧️', '비가 와서 미끄러워서!']], answer2: 0,
  hint2: '쪽지 글자가 아래 줄과 하나씩 짝꿍이 맞아야 해요. 하나라도 X면 떠나요.',
  kid: '쪽지 글자가 안 맞아서!',
  name: { term: '길잡이 RNA', what: '가위 친구가 든 쪽지예요. 짝꿍 글자를 맞춰서 자를 곳을 딱 찾아 줘요.', josa: '라고' },
  habit: '우리 집 주소와 엄마 아빠 전화번호를 외워 둬요. 길잡이 쪽지처럼 집을 찾게 해 줘요!',
  adult: '어른용 · Cas9는 sgRNA(길잡이 RNA, 약 20nt 스페이서)와 결합해 DNA를 훑다가 먼저 PAM(SpCas9: 비표적 가닥의 5′-NGG-3′)에 결합하고, PAM 가까운 쪽(seed)부터 이중나선을 풀며 sgRNA–표적 가닥 염기쌍(R-loop)을 만든다. 끝까지 맞으면 HNH·RuvC 도메인이 두 가닥을 PAM 3bp 앞에서 자른다. PAM이 없으면 서열이 맞아도 자르지 않는다(세균이 자기 CRISPR 배열을 자르지 않는 이유). 그림은 스페이서를 6글자로 줄였다.',
};

SCENES.b2_guide = (g, ctx) => {
  const s = .7, GAP = CAR_GAP * s, Y = .62 * s;
  // 0-1 CA | 2-7 A자리(TTGTGA) | 8-10 문패A(AGG) | 11-16 B자리(GCATGA) | 17-19 문패B(TGG)
  const TOP0 = 'CATTGTGAAGGGCATGATGG', TOP3 = 'CAGCATGATCAGCATGATGG';
  const n = TOP0.length, x0 = -(n - 1) * GAP / 2, X = i => x0 + i * GAP;
  const top = trainStrand(TOP0, { s, y: Y }), bot = trainStrand([...TOP0].map(c => PAIR[c]).join(''), { s, y: -Y, flip: true });
  g.add(top.group, bot.group);
  const guide = [...'GCAUGA'].map(c => { const k = nucCar(c, { s, body: '#f9a8d4' }); g.add(k); return k; });
  const pamBox = i0 => { const b = box(3 * GAP, 1.25, .42, tmat('#fde047', .15)); b.position.set(X(i0 + 1), 0, 0); g.add(b); return b; };
  const pamA = pamBox(8), pamB = pamBox(17);
  const pamLA = label('문패', .34, '#fde047'), pamLB = label('문패', .34, '#fde047');
  pamLA.position.set(X(9), 1.0, .2); pamLB.position.set(X(18), 1.0, .2); g.add(pamLA, pamLB);
  const fr = critter(.95, tmat('#60a5fa', .3), { eyeY: .55 }); g.add(fr);
  // 문패를 만져 보는 손
  const hand = ball(.11, '#60a5fa'), arm = rod(.04, '#60a5fa'); g.add(hand, arm);
  const marksO = Array.from({ length: 6 }, () => { const l = label('O', .32, '#4ade80'); g.add(l); return l; });
  const markX = label('X', .36, '#f87171'); g.add(markX);
  const msgs = {};
  for (const m of ['가위 친구', '아니야!', '딱 맞아!', '싹둑!', '문패가 없어요', '여기!', '찾았다!']) { msgs[m] = label(m, .4, m === '아니야!' || m === '문패가 없어요' ? '#fecaca' : '#fde047'); g.add(msgs[m]); }
  const lg = label('길잡이 쪽지', .32, '#f9a8d4'); g.add(lg);
  // 가위 날 + 번쩍
  const blades = new THREE.Group(), bm = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: .6, roughness: .3, emissive: '#fef08a', emissiveIntensity: 0 });
  const bg = new THREE.BoxGeometry(.07, 1.3, .03), b1 = new THREE.Mesh(bg, bm), b2 = new THREE.Mesh(bg, bm);
  blades.add(b1, b2, ball(.06, '#475569')); g.add(blades);
  const flash = mesh(new THREE.SphereGeometry(.25, 16, 10), new THREE.MeshBasicMaterial({ color: '#fef9c3', transparent: true, opacity: .8, depthWrite: false })); g.add(flash);

  const setCol = (car, b) => { const c = BASE[b]; car.userData.stick.material.color.set(c); car.userData.cap.material.color.set(c); };
  let curAlt = null;
  const applySeq = alt => { if (alt === curAlt) return; curAlt = alt; const T = alt ? TOP3 : TOP0; for (let i = 0; i < n; i++) { setCol(top.cars[i], T[i]); setCol(bot.cars[i], PAIR[T[i]]); } };
  const fxA = X(4.5), fxB = X(13.5), START = -5.4, CUTX = (X(13) + X(14)) / 2;

  const render = (S, t) => {
    applySeq(!!S.alt);
    pamA.visible = !S.alt;
    const gA = S.alt ? 0 : (S.gA || 0), gB = S.gB || 0;
    pamA.material.opacity = .12 + .38 * gA * (.75 + .25 * Math.sin(t * 8));
    pamB.material.opacity = .12 + .38 * gB * (.75 + .25 * Math.sin(t * 8));
    pamLA.visible = gA > .3; pamLB.visible = gB > .3;
    const sep = (S.cut || 0) * .45;
    for (let i = 0; i < n; i++) {
      const dx = i >= 14 ? sep : 0;
      top.cars[i].position.set(X(i) + dx, Y, 0); bot.cars[i].position.set(X(i) + dx, -Y, 0);
    }
    // 문패 칸이 살짝 흔들려요 (작은 움직임)
    for (const [i0, gl] of [[8, gA], [17, gB]]) for (let i = i0; i < i0 + 3; i++) { const b = .05 * gl * Math.sin(t * 10 + i); top.cars[i].position.y += b; bot.cars[i].position.y += b; }
    const site = S.site, st0 = site === 'A' ? 2 : 11, mis = site === 'A' && !S.alt, pk = S.pk || 0, back = S.back || 0;
    marksO.forEach(m => m.visible = false); markX.visible = false;
    guide.forEach((k, j) => {
      let d = 0;
      if (site) {
        let L;
        d = clamp(pk - (5 - j), 0, 1); L = clamp(pk - (5 - j) + .7, 0, 1);
        if (mis && j === 2) { d = Math.min(d, .4); L = Math.min(L, .5); }
        if (mis && j < 2) { d = 0; L = 0; }
        d *= 1 - back; L *= 1 - back;
        const i = st0 + j, tc = top.cars[i];
        tc.position.y += .8 * ease(L); tc.position.z = -1.0 * ease(L);
        if (d > .95) { const m = marksO[j]; m.visible = true; m.position.set(X(i) + (i >= 14 ? sep : 0), -.95, .2); }
      }
      const gx = site ? X(st0 + j) + (st0 + j >= 14 ? sep : 0) : S.fx + (j - 2.5) * GAP;
      const shake = mis && j === 2 && d > .3 ? .04 * Math.sin(t * 30) : 0;
      k.position.set(gx + shake, lerp(1.85, Y, ease(d)), lerp(.15, 0, ease(d)));
    });
    if (mis && pk > 3.25 && back < .6) { markX.visible = true; markX.position.set(X(st0 + 2), -.95, .2); }
    fr.position.set(S.fx, .75 + .04 * Math.sin(t * 4), -.75);
    fr.rotation.y = (S.no || 0) * .35 * Math.sin(t * 14);
    fr.rotation.z = -.12 * (S.lean || 0);
    wobble(fr, t, .8);
    // 손: 문패 쪽으로 쭉
    const hk = ease(Math.max(gA * (site === 'A' ? 1 : 0), gB * (site === 'B' ? 1 : 0)));
    const sh = V(S.fx + .75, .55, -.35), pt = V(X(site === 'A' ? 9 : 18), Y + .22, .25);
    hand.visible = arm.visible = hk > .02;
    hand.position.copy(sh.clone().lerp(pt, hk)); stick(arm, sh, hand.position);
    lg.visible = !!S.guideLabel; lg.position.set(S.fx, 2.45, .2);
    for (const k in msgs) msgs[k].visible = false;
    if (S.msg) { const m = msgs[S.msg[0]]; m.visible = true; m.position.set(Math.max(-3.4, S.msg[1]), -1.55, .3); }
    blades.visible = (S.blade ?? -1) >= 0;
    if (blades.visible) { const a = lerp(.6, .06, S.blade); b1.rotation.z = a; b2.rotation.z = -a; blades.position.set(CUTX + sep * .5, 0, .5); bm.emissiveIntensity = S.blade > .95 ? .8 : 0; }
    const fk = S.flash || 0; flash.visible = fk > 0 && fk < 1; flash.scale.setScalar(.3 + 2.2 * fk); flash.material.opacity = .85 * (1 - fk); flash.position.set(CUTX + sep * .5, 0, .35);
  };

  // 장면 1 · 요약: 큰 움직임 (안 맞는 곳 → 떠나기 → 딱 맞는 곳 → 싹둑)
  const tl1 = t => {
    const S = { fx: START, guideLabel: t < 3 };
    if (t < 6.8) {
      S.fx = lerp(START, fxA, seg(t, 0, 2));
      if (t < 1.8) S.msg = ['가위 친구', S.fx];
      if (t >= 2) {
        S.site = 'A'; S.gA = seg(t, 2, 2.6) * (1 - seg(t, 6, 6.8)); S.lean = S.gA;
        S.pk = 3.6 * clamp((t - 3) / 2, 0, 1); S.back = seg(t, 6, 6.8);
        S.no = t > 5 && t < 6.3 ? 1 : 0; if (t > 5 && t < 6.8) S.msg = ['아니야!', fxA];
      }
    } else {
      S.fx = lerp(fxA, fxB, seg(t, 6.8, 9));
      if (t >= 9) {
        S.site = 'B'; S.gB = seg(t, 9, 9.8); S.lean = S.gB; S.pk = 6 * clamp((t - 9.8) / 2.2, 0, 1);
        if (t > 12 && t < 12.7) S.msg = ['딱 맞아!', fxB];
        if (t > 12.1 && t < 13.6) S.blade = seg(t, 12.2, 12.8);
        S.flash = clamp((t - 12.75) / .5, 0, 1); S.cut = seg(t, 12.8, 13.8);
        if (t >= 12.7) S.msg = ['싹둑!', fxB];
      }
    }
    return S;
  };
  // 장면 2: 같은 일을 가까이서 (문패 만지기 → 한 글자씩 짝 맞추기 → 싹둑)
  const tl2 = t => {
    const S = { fx: lerp(fxB - 1.6, fxB, seg(t, 0, 1.2)) };
    if (t >= 1.2) { S.site = 'B'; S.gB = seg(t, 1.2, 2.2); S.lean = S.gB; S.pk = 6 * clamp((t - 3.4) / 5, 0, 1); }
    if (t > 1.8 && t < 3.3) S.msg = ['찾았다!', X(18)];
    if (t > 8.4 && t < 9.1) S.msg = ['딱 맞아!', fxB];
    if (t > 8.5 && t < 10.4) S.blade = seg(t, 8.6, 9.2);
    S.flash = clamp((t - 9.15) / .5, 0, 1); S.cut = seg(t, 9.2, 10.2);
    if (t >= 9.1) S.msg = ['싹둑!', fxB];
    return S;
  };
  // 장면 3: 문패가 없으면 그냥 지나가요
  const tl3 = t => {
    const S = { alt: true, fx: lerp(START, fxB, seg(t, 0, 5)) };
    if (Math.abs(S.fx - fxA) < 1.3 && t < 5) S.msg = ['문패가 없어요', X(9)];
    if (t >= 5) { S.site = 'B'; S.gB = seg(t, 5, 5.8); S.lean = S.gB; S.pk = 6 * clamp((t - 6.2) / 2.6, 0, 1); }
    if (t > 5.3 && t < 6.6) S.msg = ['여기!', X(18)];
    if (t > 9 && t < 10.6) S.blade = seg(t, 9.2, 9.7);
    S.flash = clamp((t - 9.65) / .5, 0, 1); S.cut = seg(t, 9.7, 10.6);
    if (t >= 9.6) S.msg = ['싹둑!', fxB];
    return S;
  };

  const draw = (t, ph) => render(ph === 2 ? tl2(t) : ph === 3 ? tl3(t) : tl1(t), t);
  const A_CHK = [X(4.5), .15, 0], B_CHK = [X(13.5), .15, 0], CUT = [CUTX + .2, .1, 0], PAMB = [X(18), .25, 0], ANG = [0, 1.4];
  draw.spots = {
    1: [['🔍 안 맞는 곳', A_CHK, 3.2, '세 글자는 O인데 하나가 X! 그래서 떠나요', ANG, { loop: [2.6, 6.8], slow: .5 }],
        ['🔍 딱 맞는 곳', B_CHK, 3.4, '여섯 글자가 다 O! 그다음 싹둑', ANG, { loop: [9.4, 14.2], slow: .5 }]],
    2: [['🔍 문패 찾기', PAMB, 2.4, '먼저 노란 문패를 손으로 만져 봐요', ANG, { loop: [1.0, 3.3], slow: .5 }],
        ['🔍 쪽지 맞추기', B_CHK, 3.4, '쪽지 글자가 문패 쪽부터 하나씩 짝꿍을 맞춰요', ANG, { loop: [3.3, 8.5], slow: .5 }],
        ['🔍 싹둑', CUT, 2.2, '위 줄도 아래 줄도 같이 싹둑!', ANG, { loop: [8.4, 10.6], slow: .5 }]],
    3: [['🔍 문패 없는 곳', [X(6.5), .3, 0], 3.6, '글자는 맞아도 문패가 없어서 그냥 지나가요', ANG, { loop: [.8, 3.8], slow: .5 }],
        ['🔍 문패 있는 곳', PAMB, 2.6, '문패가 있어야 멈춰요', ANG, { loop: [4.8, 6.8], slow: .5 }]],
    0: [['🔍 안 맞는 곳', A_CHK, 3.2, null, ANG, { loop: [2.6, 6.8], slow: .5 }],
        ['🔍 딱 맞는 곳', B_CHK, 3.4, null, ANG, { loop: [9.4, 14.2], slow: .5 }]],
  };
  draw.cam = { 2: [[1.2, 0], [3.3, 1], [8.5, 2], [10.8, -1]], 3: [[1.0, 0], [4.4, -1]], 0: [[2.4, 0], [6.9, -1], [9.4, 1], [14.0, -1]] };
  return draw;
};
