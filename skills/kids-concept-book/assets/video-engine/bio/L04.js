// 4. 유전자
LESSONS[3] = {
  scene: 'geneRecipe', law: 'DNA 속 한 문단', title: '긴 설계도 속 요리법 한 장',
  cam: [0, .4, 8.2], tgt: [0, 0, 0], fit: 1.35, T: 12,
  story: 'DNA는 아주 긴 책 같아요. 그 안에 여러 가지를 만드는 법이 한 문단씩 적혀 있어요.',
  watch: [
    ['긴 DNA가 지나가요. 읽는 창에 들어오면 문단 하나가 반짝! 눈 색, 털 색, 키…', 11, '🔍 「문단 하나」 돋보기로 반짝이는 칸을 크게 봐요!'],
    ['눈 색 문단이 반짝! 만드는 법이 친구에게 가면, 갈색 재료가 퐁퐁 나와 눈에 쏙!', 12, '🔍 「눈」 돋보기를 누르고 눈 색이 바뀌는 걸 봐요!'],
    ['토끼 두 마리의 털 색 문단은 글자가 조금 달라요. 그래서 털 색도 달라요!', 12, '🔍 「다른 글자」 돋보기로 두 문단을 비교해 봐요!'],
  ],
  q: '반짝인 문단에서 무엇이 만들어졌나요?',
  choices: [['👁️', '눈 색 재료!'], ['🍪', '쿠키 반죽이요!'], ['🎈', '풍선 바람이요!']], answer: 0,
  hint: '갈색 재료가 퐁퐁 나와서 어디로 들어갔지요?',
  q2: '왜 DNA를 문단으로 나눠 읽을까요?',
  choices2: [['📖', '칸마다 만드는 게 달라서!'], ['📏', 'DNA가 너무 짧아서 그래!'], ['💤', '한 번에 읽으면 졸려서!']], answer2: 0,
  hint2: '눈 색 문단, 털 색 문단처럼 문단마다 만드는 게 하나씩 있어요.',
  kid: '문단마다 만드는 게 달라서!',
  name: { term: '유전자', what: '긴 DNA 속 한 문단이에요. 문단마다 눈 색, 털 색처럼 한 가지를 만드는 법이 적혀 있어요.' },
  habit: '블록 설명서는 한 쪽씩 순서대로 따라 해요. 차근차근 하면 멋지게 완성!',
  adult: '어른용 · 유전자(gene): 단백질이나 기능성 RNA를 만드는 정보가 담긴 DNA 구간. 사람은 단백질 암호 유전자가 약 2만 개다. 같은 유전자의 서로 다른 형태(대립유전자)가 눈 색·털 색 차이를 만든다(예: 멜라닌 색소 관련 OCA2, MC1R).',
};

SCENES.geneRecipe = (g, ctx) => {
  // ── 장면 1: 긴 DNA가 읽는 창을 지나가요 ──
  const long = dnaModel(randSeq(60, 11), { rise: .3 }); g.add(long.group);
  const secs = [[8, 17, '#fbbf24', '눈 색'], [26, 35, '#f472b6', '털 색'], [44, 53, '#34d399', '키']].map(([a, b, c, name]) => {
    const band = mesh(new THREE.BoxGeometry((b - a + 1) * .3 + .1, 1.6, 1.6), tmat(c, .12)); band.position.x = long.x((a + b) / 2);
    const lb = label(name, .5, c); lb.position.set(long.x((a + b) / 2), 1.45, 0);
    long.group.add(band, lb); return { band, lb, a, b };
  });
  const frame = new THREE.Group(); { const fm = emat('#f59e0b', .5); frame.add(box(3.4, .1, .1, fm, 0, 1.15, 1), box(3.4, .1, .1, fm, 0, -1.15, 1), box(.1, 2.4, .1, fm, -1.7, 0, 1), box(.1, 2.4, .1, fm, 1.7, 0, 1)); }
  const lFrame = label('읽는 창', .38, '#fcd34d'); lFrame.position.set(0, -1.55, 1); frame.add(lFrame); g.add(frame);
  const scrollPart = t => {
    long.group.visible = frame.visible = true;
    const sx = lerp(6.4, -6.4, seg(t, .3, 9.8)); long.group.position.x = sx; long.update(t * .5);
    secs.forEach(s => {
      const wx = sx + s.band.position.x, inn = clamp(1 - Math.abs(wx) / 1.6, 0, 1);
      s.band.material.opacity = .1 + .45 * inn * (.8 + .2 * Math.sin(t * 8)); s.lb.visible = inn > .2; s.lb.scale.set(s.lb.userData.base[0] * (.6 + .5 * inn), s.lb.userData.base[1] * (.6 + .5 * inn), 1);
    });
  };

  // ── 장면 2: 눈 색 문단 → 만드는 친구 → 눈 ──
  const eyeSeq = randSeq(30, 5), dn = dnaModel(eyeSeq, { rise: .3 }); dn.group.scale.setScalar(.8); dn.group.position.set(-.3, 1.4, 0); g.add(dn.group);
  const eyeBand = mesh(new THREE.BoxGeometry(10 * .3 + .1, 1.6, 1.6), tmat('#fbbf24', .15)); eyeBand.position.x = dn.x(14.5); dn.group.add(eyeBand);
  const lEyeSec = label('눈 색 문단', .5, '#fde047'); lEyeSec.position.set(dn.x(14.5), 1.5, 0); dn.group.add(lEyeSec);
  const card = new THREE.Group(); card.add(box(1.1, .55, .06, '#fff7ed')); for (let i = 0; i < 6; i++) card.add(box(.1, .32, .08, BASE['AUGCUA'[i]], -.4 + i * .16, 0, .03));
  g.add(card);
  const maker = critter(.6, '#34d399', { eyeY: .3 }); maker.position.set(-2.4, -1.35, 0); g.add(maker);
  const lMaker = label('만드는 친구', .38, '#bbf7d0'); lMaker.position.set(-2.4, -.45, 0); g.add(lMaker);
  const eye = new THREE.Group(), irisM = mat('#d1d5db');
  const ew = ball(.9, '#ffffff'), iris = mesh(new THREE.CircleGeometry(.46, 36), irisM, 0, 0, .91), pupil = mesh(new THREE.CircleGeometry(.2, 24), '#111827', 0, 0, .92), shine = mesh(new THREE.CircleGeometry(.07, 12), '#ffffff', .12, .12, .93);
  eye.add(ew, iris, pupil, shine); eye.position.set(2.3, -1.1, 0); g.add(eye);
  const lEye = label('갈색 눈 완성!', .44, '#fde047'); lEye.position.set(2.3, .1, 0); g.add(lEye);
  const pig = Array.from({ length: 10 }, () => { const b = ball(.1, '#7c4a1e'); g.add(b); return b; });
  const GREY = new THREE.Color('#d1d5db'), BROWN = new THREE.Color('#8b5a2b');
  const eyePart = t => {
    showAll(dn.group, maker, lMaker, eye);
    const sec = i => i >= 10 && i <= 19;
    const op = seg(t, 1.5, 2.5) * (1 - seg(t, 4.5, 5.5));
    dn.update(t * .4 * (1 - seg(t, 1, 1.5)) + Math.min(t, 1.25) * .4 * 0, i => sec(i) ? op : 0);
    eyeBand.material.opacity = t > .8 ? .15 + .35 * (.5 + .5 * Math.sin(t * 7)) : .15; lEyeSec.visible = t > .8;
    const c = seg(t, 2.5, 4.2); card.visible = t > 2.4 && t < 4.4;
    const p0 = dn.group.localToWorld(V(dn.x(14.5), 0, 0)).sub(g.position), p1 = maker.position.clone().add(V(0, .5, .3));
    card.position.copy(p0.lerp(p1, c)).add(V(0, 1.1 * Math.sin(Math.PI * c), .4)); card.rotation.z = Math.sin(t * 6) * .2 * (1 - c); card.scale.setScalar(1 - .5 * seg(t, 3.8, 4.3));
    wobble(maker, t, t > 4.2 && t < 8.5 ? 2.5 : .6); maker.rotation.y = t > 4.2 && t < 8.5 ? .5 : 0;
    let arrived = 0;
    pig.forEach((b, i) => {
      const s0 = 4.6 + i * .35, k = seg(t, s0, s0 + .9); b.visible = t > s0 && k < 1; if (k >= 1) arrived++;
      const a = maker.position.clone().add(V(.5, .1, .4)), z = eye.position.clone().add(V(0, 0, .9));
      b.position.copy(a.lerp(z, k)).add(V(0, 1.4 * Math.sin(Math.PI * k), 0));
    });
    irisM.color.lerpColors(GREY, BROWN, arrived / pig.length);
    eye.scale.setScalar(1 + (t > 8.4 && t < 9 ? .08 * Math.sin((t - 8.4) * 10) : 0));
    lEye.visible = t > 8.6;
  };

  // ── 장면 3: 토끼 두 마리, 털 색 문단 ──
  const bunny = furM => {
    const b = new THREE.Group(), body = ball(.55, furM, 0, .5, 0); body.scale.set(1, .9, .9);
    const head = ball(.38, furM, 0, 1.15, .15);
    const e1 = mesh(new THREE.CapsuleGeometry(.1, .45, 4, 8), furM, -.15, 1.68, .08), e2 = mesh(new THREE.CapsuleGeometry(.1, .45, 4, 8), furM, .15, 1.68, .08); e1.rotation.z = .2; e2.rotation.z = -.2;
    b.add(body, head, e1, e2, ball(.05, '#111827', -.13, 1.22, .47), ball(.05, '#111827', .13, 1.22, .47), ball(.05, '#f9a8d4', 0, 1.1, .52), ball(.15, '#ffffff', 0, .5, -.55));
    return b;
  };
  const furA = mat('#9ca3af'), furB = mat('#9ca3af'), bA = bunny(furA), bB = bunny(furB);
  bA.position.set(-2.2, -2.3, 0); bB.position.set(2.2, -2.3, 0); g.add(bA, bB);
  const seqA = randSeq(16, 3), seqB = seqA.slice(0, 7) + (seqA[7] === 'G' ? 'A' : 'G') + (seqA[8] === 'C' ? 'T' : 'C') + seqA.slice(9);
  const dA = dnaModel(seqA, { rise: .3 }), dB = dnaModel(seqB, { rise: .3 });
  [[dA, -2.2], [dB, 2.2]].forEach(([d, x]) => { d.group.scale.setScalar(.85); d.group.position.set(x, 1.3, 0); g.add(d.group); });
  const bandA = mesh(new THREE.BoxGeometry(6 * .3 + .1, 1.6, 1.6), tmat('#f472b6', .2)), bandB = mesh(new THREE.BoxGeometry(6 * .3 + .1, 1.6, 1.6), tmat('#f472b6', .2));
  bandA.position.x = dA.x(7.5); bandB.position.x = dB.x(7.5); dA.group.add(bandA); dB.group.add(bandB);
  const ring = mesh(new THREE.TorusGeometry(.42, .05, 8, 30), emat('#ef4444', .7)); ring.position.set(dB.x(7.5), 0, .7); dB.group.add(ring);
  const lA = label('갈색 털 문단', .4, '#fde68a'), lB = label('흰 털 문단', .4, '#fde68a'); lA.position.set(-2.2, 2.45, 0); lB.position.set(2.2, 2.45, 0);
  const lDiff = label('글자가 달라!', .42, '#fca5a5'); lDiff.position.set(2.2, .3, .6); g.add(lA, lB, lDiff);
  const cards = [0, 1].map(() => { const c = card.clone(); g.add(c); return c; });
  const GREY2 = new THREE.Color('#9ca3af'), FA = new THREE.Color('#92562a'), FB = new THREE.Color('#ffffff');
  const bunnyPart = t => {
    showAll(bA, bB, dA.group, dB.group, lA, lB);
    dA.update(t * .3); dB.update(t * .3);
    const gl = t > .8 ? .2 + .3 * (.5 + .5 * Math.sin(t * 7)) : .2; bandA.material.opacity = bandB.material.opacity = gl;
    ring.visible = lDiff.visible = t > 1.5 && t < 4.5; ring.scale.setScalar(pulse(t));
    const c = seg(t, 3, 5);
    cards.forEach((cd, i) => { const x = i ? 2.2 : -2.2; cd.visible = t > 2.9 && t < 5.1; cd.position.set(x, lerp(1.3, -1.2, c), .5); cd.rotation.y = t * 3; cd.scale.setScalar(1 - .6 * seg(t, 4.6, 5)); });
    const f = seg(t, 5, 7); furA.color.lerpColors(GREY2, FA, f); furB.color.lerpColors(GREY2, FB, f);
    const hop = t > 7.2 ? Math.abs(Math.sin((t - 7.2) * 4)) * .45 : 0, hop2 = t > 7.2 ? Math.abs(Math.sin((t - 7.2) * 4 + 1.2)) * .45 : 0;
    bA.position.y = -2.3 + hop; bB.position.y = -2.3 + hop2; bA.rotation.y = .35; bB.rotation.y = -.35;
  };
  const draw = (t, ph) => {
    hideAll(long.group, frame, dn.group, card, maker, lMaker, eye, lEye, ...pig, bA, bB, dA.group, dB.group, lA, lB, lDiff, ring, ...cards);
    if (ph === 1) scrollPart(t);
    else if (ph === 3) bunnyPart(t);
    else eyePart(t);
  };
  const nearest = () => { let best = secs[0], bd = 1e9; secs.forEach(s => { const d = Math.abs(long.group.position.x + s.band.position.x); if (d < bd) { bd = d; best = s; } }); return best.band.getWorldPosition(V()); };
  draw.spots = {
    1: [['🔍 문단 하나', nearest, 3.2, '반짝이는 칸 하나가 한 가지를 만드는 법이에요']],
    2: [['🔍 반짝이는 문단', eyeBand, 2.8, '이 문단에 눈 색 만드는 법이 적혀 있어요'], ['🔍 만드는 친구', maker, 2.4, '만드는 법을 받아 재료를 만들어요'], ['🔍 눈', eye, 2.6, '재료가 모일수록 눈 색이 진해져요']],
    3: [['🔍 다른 글자', ring, 2.2, '여기 글자 두 개가 달라요'], ['🔍 갈색 토끼', () => bA.getWorldPosition(V()).add(V(0, .9, 0)), 3, '갈색 털 문단을 가진 토끼예요'], ['🔍 흰 토끼', () => bB.getWorldPosition(V()).add(V(0, .9, 0)), 3, '글자가 조금 달라서 흰 털이 됐어요']],
    0: [['🔍 눈', eye, 2.6]],
  };
  return draw;
};
