// 7. 글자 실수 (돌연변이) · 7세판
LESSONS[6] = {
  scene: 'k7_mistake', law: '베껴 쓰다 틀렸어요', title: '꿀이의 짠 쿠키',
  cam: [0, 1.75, 6.6], tgt: [0, 1.25, 0], fit: 1.3, T: 16,
  story: '지난번엔 신발끈 끝 마개가 조금씩 닳았지요? 오늘은 꿀이가 할머니 쿠키 요리법을 베껴 써요.',
  watch: [
    ['꿀이가 할머니 요리법을 베껴 써요. 그런데 설탕 자리에 소금을 썼어요!', 12],
    ['나비가 하나씩 대 보며 확인해요. 다른 걸 찾아서 바꿔요!', 12, '🔍 「비교하는 곳」을 누르면 틀린 걸 찾아 바꾸는 순간이 천천히 되풀이돼요'],
    ['창가의 할머니 요리법에 따가운 햇빛이 비쳐요. 설탕 그림이 흐려져서 꿀이가 소금으로 잘못 읽었어요. 하늘색 커튼 방패를 치니 햇빛이 톡!', 13, '🔍 「흐려진 글자」를 누르면 햇빛에 설탕 그림이 흐려지는 순간이 되풀이돼요'],
    ['요리법을 크게 보면… 한 줄 한 줄이 색깔 블록으로 바뀌어요! 소금 줄은 모양이 다른 파란 블록이 돼요.', 10, '🔍 「바뀌는 곳」을 누르면 요리법 줄이 블록으로 바뀌는 순간이 되풀이돼요'],
    ['몸속 DNA도 베껴 쓰다 블록을 틀려요. 따가운 햇빛도 블록에 상처를 내요. 하늘색 선크림 방패가 막아 줘요!', 15, '🔍 「불룩한 블록」을 누르면 안 맞는 블록을 빼고 고치는 순간이 되풀이돼요'],
  ],
  q: '꿀이 쿠키는 왜 짰을까요?',
  choices: [['🧂', '설탕을 소금으로 써서!'], ['🔥', '오븐이 너무너무 뜨거워서!'], ['🐷', '꿀이가 배가 불러서!']], answer: 0,
  hint: '꿀이가 베낀 요리법을 할머니 것과 하나씩 대 봐요. 세 번째가 달라요!',
  q2: '하늘색 커튼과 하늘색 선크림 방패는 무엇을 했나요?',
  choices2: [['🛡️', '햇빛을 톡 막았어요!'], ['🍪', '쿠키를 달콤하게 했어요!'], ['🎨', '블록을 색칠했어요!']], answer2: 0,
  hint2: '하늘색 방패가 생기자 햇빛이 어떻게 됐나요? 톡 튕겨 나갔지요?',
  kid: '햇빛을 톡 막았어요!',
  name: { kid: '글자 실수', term: '돌연변이', what: 'DNA를 베껴 쓰다 블록 글자가 바뀌는 거예요. 대부분은 몸이 찾아서 고쳐요!' },
  habit: '햇빛이 센 날에는 선크림을 바르고 모자를 써요.',
  adult: '어른용 · 돌연변이(mutation): DNA 중합효소의 교정 기능(3′→5′ 엑소뉴클레이스 proofreading)과 불일치 수선(mismatch repair)이 복제 오류를 대부분 고치지만, 남은 불일치는 다음 복제에서 다른 염기쌍으로 고정된다. 자외선(UVB)은 이웃한 티민 두 개를 공유결합시켜 티민 이량체를 만들어 복제를 방해한다. 이번 비유: 요리법 베끼기 실수 = 복제 오류, 하나씩 대 보는 나비 = 교정·수선, 선크림 = 자외선 차단.',
};

SCENES.k7_mistake = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const pop = (o, t, a, b = a + .35) => { const k = seg(t, a, b); o.visible = t >= a; o.scale.setScalar((o.userData.big || 1) * Math.max(.001, k + .3 * Math.sin(k * Math.PI))); };

  // ── 부엌 (동화 장면) ──
  const K = new THREE.Group(); g.add(K);
  K.add(floor(10, 4.4, '#fde7c4'));
  K.add(box(4.4, .12, 1.5, '#d4a373', 0, .84, -.1));
  for (const [x, z] of [[-2, -.7], [2, -.7], [-2, .5], [2, .5]]) K.add(cyl(.07, .07, .8, '#a16207', x, .4, z));
  const GX = -1.15, CX = 1.15, IY = [2.05, 1.62, 1.19], IZ = -.2;
  for (const x of [GX, CX]) K.add(box(1.15, 1.4, .05, '#fffbeb', x, 1.62, -.3), box(1.2, .06, .08, '#f59e0b', x, 2.33, -.3));
  K.add(ball(.08, '#ef4444', GX - .42, 2.22, -.25)); // 할머니 하트 스티커
  const egg = () => { const o = new THREE.Group(), m = ball(.14, '#fef3c7'); m.scale.set(1, 1.25, 1); o.add(m); return o; };
  const flour = () => { const o = new THREE.Group(); o.add(box(.3, .26, .12, '#e7d3b0'), box(.3, .05, .13, '#a16207', 0, .1, 0)); return o; };
  const sugar = () => { const o = new THREE.Group(); o.add(box(.24, .24, .24, '#ffffff'), ball(.05, '#f472b6', .08, .14, .1)); return o; };
  const salt = () => { const o = new THREE.Group(); o.add(cyl(.09, .1, .26, '#cbd5e1'), ball(.1, '#64748b', 0, .15, 0)); return o; };
  const place = (o, x, i) => { o.position.set(x, IY[i], IZ); const w = new THREE.Group(); w.add(o); K.add(w); o.userData.big = 1.35; return o; };
  const gItems = [egg(), flour(), sugar()]; gItems.forEach((o, i) => { place(o, GX, i); o.scale.setScalar(1.35); });
  // 줄마다 색깔 표시 (= 몸속 블록 색): 달걀 빨강 · 밀가루 노랑 · 설탕 초록 (소금은 파랑)
  const TABC = ['#ef4444', '#facc15', '#22c55e'];
  TABC.forEach((c, i) => K.add(box(.12, .12, .04, c, GX - .48, IY[i], -.26)));
  const cTabs = TABC.map((c, i) => { const b = box(.12, .12, .04, c, CX - .48, IY[i], -.26); K.add(b); return b; });
  const cEgg = place(egg(), CX, 0), cFlour = place(flour(), CX, 1), cSalt = place(salt(), CX, 2), cSugar = place(sugar(), CX, 2);
  const lSugar = label('설탕', .34), lSalt = label('소금', .34, '#cbd5e1');
  lSugar.position.set(GX, IY[2] - .33, -.05); lSalt.position.set(CX, IY[2] - .33, -.05); K.add(lSugar, lSalt);
  const pencil = new THREE.Group(), tip = mesh(new THREE.ConeGeometry(.045, .12, 12), '#7c2d12', 0, -.06, 0);
  tip.rotation.z = Math.PI; pencil.add(cyl(.045, .045, .5, '#facc15', 0, .25, 0), tip); K.add(pencil);
  const rest = V(.6, .98, .5);
  const cookieG = new THREE.Group(); cookieG.position.set(0, .99, .35); K.add(cookieG, cyl(.42, .36, .05, '#ffffff', 0, .93, .35));
  const cookies = [[-.18, 0, .05], [.17, 0, .05], [0, .05, -.1]].map(p => { const c = ball(.13, '#b45309'); c.scale.set(1, .4, 1); c.position.set(...p); cookieG.add(c); return c; });
  const pig = animal('pig', '#f9a8d4', 1); pig.position.set(2.6, 0, .45); pig.rotation.y = -.55; K.add(pig);
  const cat = animal('cat', '#fbbf24', 1); cat.rotation.y = .6; K.add(cat);
  const gm = emat('#22c55e', .7), rm = emat('#ef4444', .7), rg = new THREE.TorusGeometry(.27, .035, 8, 32);
  const ringG = new THREE.Mesh(rg, gm), ringC = new THREE.Mesh(rg, gm); K.add(ringG, ringC);
  const lSalty = label('앗, 짜요!', .42, '#fde047'), lDiff = label('달라요!', .42, '#fecaca'), lSweet = label('달콤해!', .42, '#fde047');
  lDiff.position.set(0, IY[1], .1); K.add(lSalty, lDiff, lSweet);
  const eat = (t, a) => { if (t < a) return; const k = seg(t, a, a + .7); if (k < 1) cookies[0].position.lerpVectors(V(-.18, 0, .05), V(2.3, -.05, .3), k); else cookies[0].visible = false; };

  // ── 햇빛과 하늘색 커튼 방패 (장면 3) ──
  const kSun = new THREE.Group(); kSun.add(ball(.32, emat('#fde047', .9)));
  for (let i = 0; i < 8; i++) { const r = mesh(new THREE.ConeGeometry(.07, .22, 8), emat('#facc15', .8), Math.cos(i * Math.PI / 4) * .47, Math.sin(i * Math.PI / 4) * .47, 0); r.rotation.z = i * Math.PI / 4 - Math.PI / 2; kSun.add(r); }
  const SUNP = V(-3.3, 3.0, .2); kSun.position.copy(SUNP); K.add(kSun);
  const kRay = ball(.1, emat('#facc15', 1)); K.add(kRay);
  const curtain = box(.06, 2.0, 1.3, tmat('#7dd3fc', .55), -2.15, 2.0, -.1); K.add(curtain);
  const lBlur = label('흐려졌어요', .38, '#fde047'), lMis = label('소금인 줄 알았어요', .36, '#fecaca'), lCur = label('커튼 방패!', .42, '#e0f2fe');
  lBlur.position.set(GX, 2.65, 0); lMis.position.set(CX, 2.65, 0); lCur.position.set(-2.4, 3.2, 0); K.add(lBlur, lMis, lCur);
  function sunScene(t) {
    kitchen(0, 'sun');
    const nm = naming();
    kSun.visible = true; kSun.scale.setScalar(Math.max(.001, seg(t, 0, .8))); kSun.rotation.z = t * .5;
    const hitP = V(GX, IY[2], IZ + .1), curP = V(-2.15, 2.6, -.05);
    kRay.visible = (t > 1 && t < 2.6) || (t > 8.6 && t < 10.4);
    if (t < 2.6) { const q = seg(t, 1, 2.6); kRay.position.lerpVectors(SUNP, hitP, q); kRay.position.y += .12 * Math.sin(q * 20); }
    else if (t < 9.6) kRay.position.lerpVectors(SUNP, curP, seg(t, 8.6, 9.6));
    else kRay.position.lerpVectors(curP, V(-3.8, 3.7, .3), seg(t, 9.6, 10.4));
    setOpacity(gItems[2], 1 - .82 * seg(t, 2.6, 3.6));
    lBlur.visible = t > 3 && t < 8 && !nm;
    // 꿀이가 흐린 글자를 보고 소금으로 베껴요
    cSugar.visible = false; cEgg.visible = cFlour.visible = true; cEgg.scale.setScalar(1.35); cFlour.scale.setScalar(1.35);
    pop(cSalt, t, 5.6); cSalt.position.set(CX, IY[2], IZ); lSalt.visible = t > 5.8;
    const wr = t > 4.4 && t < 5.6; if (wr) pencil.position.set(CX + .12 + .05 * Math.sin(t * 25), IY[2] + .12, -.05); else pencil.position.copy(rest); pencil.rotation.z = wr ? -.45 : -1.4;
    lMis.visible = t > 5.9 && t < 8.2 && !nm;
    pig.userData.head.rotation.z = t > 3.8 && t < 5.4 ? .25 * Math.sin(t * 6) : 0;
    // 나비가 하늘색 커튼을 쳐요
    cat.visible = true; cat.position.set(-2.9, 0, .6); cat.rotation.y = .4; cat.userData.armR.rotation.z = t > 6.6 && t < 8 ? -2.4 : 0; waddle(cat, t, .1);
    curtain.visible = t > 6.6; curtain.scale.set(1, 1, Math.max(.001, seg(t, 6.6, 7.8)));
    lCur.visible = t > 7.6 && !nm;
    cookieG.visible = false;
    cTabs[2].material.color.set(t > 5.6 ? '#3b82f6' : '#22c55e');
  }

  function kitchen(t, md) {
    hideAll(lSalty, lDiff, lSweet, ringG, ringC, kSun, kRay, curtain, lBlur, lMis, lCur);
    setOpacity(gItems[2], 1); cookieG.visible = true;
    pig.position.y = 0; pig.userData.head.rotation.set(0, 0, 0); pig.userData.body.rotation.z = 0; pig.userData.armR.rotation.z = 0;
    cookies[0].position.set(-.18, 0, .05); cookies[0].visible = true;
    cEgg.visible = cFlour.visible = true; cEgg.scale.setScalar(1.35); cFlour.scale.setScalar(1.35); cSalt.position.set(CX, IY[2], IZ);
    if (md === 'sun') { cat.visible = false; cSugar.visible = false; pencil.position.copy(rest); pencil.rotation.z = -1.4; }
    else if (md === 'copy') {
      cat.visible = false; cSugar.visible = false;
      pop(cEgg, t, 1.1); pop(cFlour, t, 2.5); pop(cSalt, t, 3.9);
      lSalt.visible = t > 4.0;
      const k = clamp(Math.floor((t - .5) / 1.4), 0, 2), wr = t > .5 && t < 4.6;
      if (wr) pencil.position.set(CX + .12 + .05 * Math.sin(t * 25), IY[k] + .12 + .04 * Math.cos(t * 19), -.05); else pencil.position.copy(rest);
      pencil.rotation.z = wr ? -.45 : -1.4;
      pop(cookieG, t, 5.8);
      eat(t, 6.8);
      if (t > 7.6) { lSalty.visible = true; const f = Math.max(0, 1 - (t - 7.6) / 3); pig.userData.head.rotation.y = .5 * Math.sin(t * 18) * f; pig.userData.body.rotation.z = .08 * Math.sin(t * 14) * f; }
    } else {
      cat.visible = true; cat.position.set(lerp(-4.3, -2.65, seg(t, 0, 2)), 0, .45);
      if (t < 2) waddle(cat, t); else { cat.userData.body.rotation.z = 0; cat.userData.body.position.y = 0; }
      cat.userData.armR.rotation.z = t > 2.2 && t < 7.6 ? -1.5 - .2 * Math.sin(t * 6) : 0;
      if (t < 6.4) { cSalt.visible = true; cSalt.scale.setScalar(1.35); }
      else { const k = seg(t, 6.4, 7.0); cSalt.visible = k < 1; cSalt.position.set(CX + .3 * k, IY[2] + .7 * k, IZ + .4 * k); cSalt.scale.setScalar(Math.max(.001, 1.35 * (1 - k))); }
      lSalt.visible = t < 6.6;
      pop(cSugar, t, 7.0);
      const ci = t < 2.4 ? -1 : t < 3.6 ? 0 : t < 4.8 ? 1 : t < 6.6 ? 2 : (t > 7.5 && t < 8.4) ? 2 : -1;
      if (ci >= 0) {
        const bad = ci === 2 && t < 6.6; ringG.material = ringC.material = bad ? rm : gm; ringG.visible = ringC.visible = true;
        ringG.position.set(GX, IY[ci], IZ + .02); ringC.position.set(CX, IY[ci], IZ + .02); ringG.scale.setScalar(pulse(t)); ringC.scale.setScalar(pulse(t));
      }
      lDiff.visible = t > 4.8 && t < 6.6;
      cookieG.visible = true; cookieG.scale.setScalar(1); if (t > 8.0) pop(cookieG, t, 8.0);
      eat(t, 8.8);
      if (t > 9.6) { lSweet.visible = true; pig.position.y = .35 * Math.abs(Math.sin((t - 9.6) * 5)) * Math.max(0, 1 - (t - 9.6) / 2.5); pig.userData.armR.rotation.z = -1.4; }
      pencil.position.copy(rest); pencil.rotation.z = -1.4;
    }
    lSugar.visible = true;
    cTabs[2].material.color.set(cSalt.visible && !cSugar.visible ? '#3b82f6' : '#22c55e');
    const ly = naming() ? 1.55 : 2.1; lSalty.position.set(2.6, ly, .5); lSweet.position.set(2.6, ly, .5);
  }

  // ── 몸속 세포 방 (DNA 장난감 블록) ──
  const B = new THREE.Group(); B.position.y = 1.1; g.add(B);
  const disc = mesh(new THREE.CircleGeometry(3.3, 48), '#ffe4e6', 0, 0, -1.2), rim = mesh(new THREE.TorusGeometry(3.3, .08, 8, 64), '#fb7185', 0, 0, -1.2);
  disc.scale.set(1.3, .8, 1); rim.scale.set(1.3, .8, 1); B.add(disc, rim);
  const lRoom = label('몸속 세포 방', .38); lRoom.position.set(0, 2.15, 0); B.add(lRoom);
  const SEQB = 'TACGTTGC', SEQT = 'ATGCAACG';
  const bot = toyStrand(SEQB, { flip: true, y: -.37 }); B.add(bot.group);
  const top = [...SEQT].map((c, i) => { const o = toyCar(c); o.position.set(bot.x(i), .37, 0); B.add(o); return o; });
  const wrong = toyCar('A'); B.add(wrong);
  const friend = critter(.5, tmat('#f472b6', .5), { eyeY: .45 }); B.add(friend);
  const DT = [.6, 1.3, 2.0, 4.6, 5.4, 5.9, 6.4, 6.9];
  const rg2 = new THREE.TorusGeometry(.42, .04, 8, 32), ringBad = new THREE.Mesh(rg2, rm), ringOk = new THREE.Mesh(rg2, gm); B.add(ringBad, ringOk);
  const lBulge = label('불룩! 안 맞아요', .36, '#fde047'), lFix = label('고쳤어요!', .4, '#bbf7d0'), lStick = label('찰싹! 붙었어요', .36, '#fde047'), lShield = label('선크림 방패!', .4, '#e0f2fe');
  const wx = bot.x(3), hx = (bot.x(4) + bot.x(5)) / 2;
  lBulge.position.set(wx, -1.0, .3); lFix.position.set(wx, -1.0, .3); lStick.position.set(hx, -1.0, .3); lShield.position.set(-1.9, -1.0, .3);
  B.add(lBulge, lFix, lStick, lShield);
  const sunG = new THREE.Group(); sunG.add(ball(.38, emat('#fde047', .9)));
  for (let i = 0; i < 8; i++) { const r = mesh(new THREE.ConeGeometry(.08, .25, 8), emat('#facc15', .8), Math.cos(i * Math.PI / 4) * .55, Math.sin(i * Math.PI / 4) * .55, 0); r.rotation.z = i * Math.PI / 4 - Math.PI / 2; sunG.add(r); }
  const S = V(3.0, 2.3, 0); sunG.position.copy(S); B.add(sunG);
  const ray = ball(.11, emat('#facc15', 1)); B.add(ray);
  const glow = box(.55, .09, .12, emat('#fde047', 1), hx, -.37, .2); B.add(glow);
  const dome = mesh(new THREE.SphereGeometry(1, 32, 16), tmat('#7dd3fc', .28), 0, .1, 0); B.add(dome);
  const hit = V(hx, -.2, .25);

  function body(t) {
    hideAll(lBulge, lFix, lStick, lShield, ringBad, ringOk, ray, glow, dome, sunG);
    lRoom.visible = t < 2.5 && !naming();
    top.forEach((o, i) => { const k = seg(t, DT[i], DT[i] + .4); o.visible = t >= DT[i]; o.position.set(bot.x(i), lerp(1.8, .37, k), 0); });
    if (t >= 2.7 && t < 4.5) {
      wrong.visible = true; const k = seg(t, 2.7, 3.1), out = seg(t, 3.8, 4.5);
      wrong.position.set(wx + 1.2 * out, lerp(1.8, .68, k) + 1.4 * out, .5 * out);
      wrong.rotation.z = t > 3.1 ? .22 * Math.sin(t * 9) * (1 - out) + 2 * out : 0; wrong.scale.setScalar(Math.max(.001, 1 - .7 * out));
      if (t > 3.1 && t < 3.9) { ringBad.visible = lBulge.visible = true; ringBad.position.set(wx, .3, .3); ringBad.scale.setScalar(pulse(t)); }
    } else wrong.visible = false;
    if (t > 5.0 && t < 6.2) { ringOk.visible = lFix.visible = true; ringOk.position.set(wx, 0, .3); ringOk.scale.setScalar(pulse(t)); }
    // 베껴 쓰는 친구
    const xs = i => bot.x(i); let fx;
    if (t < .6) fx = lerp(-4.0, xs(0), seg(t, 0, .6));
    else if (t < 2.7) fx = xs(clamp((t - .6) / .7, 0, 3));
    else if (t < 3.3) fx = xs(3);
    else if (t < 3.8) fx = xs(3) - .5 * Math.sin(seg(t, 3.3, 3.8) * Math.PI);
    else if (t < 5.4) fx = xs(3);
    else if (t < 7.3) fx = xs(clamp(4 + (t - 5.4) / .5, 4, 7));
    else fx = lerp(xs(7), 4.2, seg(t, 7.3, 8.1));
    friend.visible = t < 8.1; friend.position.set(fx, 1.25, .1); wobble(friend, t, 1);
    // 햇빛
    bot.cars.forEach(c => c.rotation.z = Math.PI);
    if (t > 7.9) {
      sunG.visible = true; sunG.scale.setScalar(Math.max(.001, seg(t, 7.9, 8.4))); sunG.rotation.z = t * .5;
      if (t > 8.5 && t < 9.4) { ray.visible = true; const q = seg(t, 8.5, 9.4); ray.position.lerpVectors(S, hit, q); ray.position.x += .15 * Math.sin(q * 20); }
      if (t > 9.4) {
        const k = seg(t, 9.4, 9.8); bot.cars[4].rotation.z = Math.PI - .3 * k; bot.cars[5].rotation.z = Math.PI + .3 * k;
        glow.visible = true; glow.scale.set(1, 1 + .4 * Math.sin(t * 10), 1); lStick.visible = t < 11.4;
      }
      if (t > 11.4) {
        const k = seg(t, 11.4, 12.0); dome.visible = true; dome.scale.set(Math.max(.001, 3.0 * k), Math.max(.001, 1.5 * k), Math.max(.001, 1.1 * k)); lShield.visible = t > 11.8;
        if (t > 12.2 && t < 13.6) {
          ray.visible = true; const top2 = V(1.2, 1.55, .2);
          if (t < 12.9) ray.position.lerpVectors(S, top2, seg(t, 12.2, 12.9)); else ray.position.lerpVectors(top2, V(3.9, 3.0, 0), seg(t, 12.9, 13.6));
        }
      }
    }
  }

  // ── 다리: 요리법 한 줄 = 블록 한 칸 (장면 4) ──
  const BR = new THREE.Group(); g.add(BR);
  BR.add(floor(10, 4.4, '#fde7c4'));
  const BY = [2.25, 1.75, 1.25];
  const bCards = [-1.5, 1.5].map(x => { const c = box(1.15, 1.4, .05, '#fffbeb', x, 1.75, -.3); BR.add(c); return c; });
  const mk = [egg, flour, sugar, egg, flour, salt].map((f, j) => { const o = f(); o.scale.setScalar(1.25); o.position.set(j < 3 ? -1.5 : 1.5, BY[j % 3], -.2); BR.add(o); return o; });
  const bTabs = ['#ef4444', '#facc15', '#22c55e', '#ef4444', '#facc15', '#3b82f6'].map((c, j) => { const b = box(.12, .12, .04, c, (j < 3 ? -1.5 : 1.5) - .48, BY[j % 3], -.26); BR.add(b); return b; });
  const bBlocks = [...'ATGATC'].map((ch, j) => { const c = toyCar(ch, { s: .9 }); BR.add(c); return c; });
  const rowY = [2.35, 1.0], bx = i => (i - 1) * .75;
  const lRowG = label('할머니 줄', .32, '#fde047'), lRowC = label('꿀이가 베낀 줄', .32, '#fde047'), lEq = label('요리법 한 줄 = 블록 한 칸', .38, '#fde047'), lOdd = label('다른 블록!', .38, '#fecaca');
  lRowG.position.set(-1.9, rowY[0] + .55, 0); lRowC.position.set(-1.9, rowY[1] - .75, 0); lEq.position.set(0, 3.3, 0); lOdd.position.set(bx(2) + .9, rowY[1] + .1, .3);
  BR.add(lRowG, lRowC, lEq, lOdd);
  const bRings = [0, 1, 2].map(i => { const r = new THREE.Mesh(rg, i === 2 ? rm : gm); r.scale.setScalar(1.3); BR.add(r); return r; });
  function bridge(t) {
    const nm = naming(), k = seg(t, 1.6, 4.6);
    bCards.forEach(c => { setOpacity(c, 1 - k); c.visible = k < .99; });
    mk.forEach((o, j) => { o.visible = k < .99; setOpacity(o, 1 - k); o.position.set((j < 3 ? -1.5 : 1.5), BY[j % 3], -.2); });
    bBlocks.forEach((c, j) => {
      const i = j % 3, from = V(j < 3 ? -1.5 : 1.5, BY[i], -.15), to = V(bx(i), rowY[j < 3 ? 0 : 1], 0);
      c.visible = k > .01; setOpacity(c, k); c.position.copy(from.lerp(to, k));
      c.rotation.z = j === 5 && t > 6 ? .18 * Math.sin(t * 9) : 0;
    });
    bTabs.forEach((b, j) => { b.visible = k < .99; setOpacity(b, 1 - k); b.scale.setScalar(t > .4 && t < 1.6 ? pulse(t * 2) * 1.4 : 1); });
    bRings.forEach((r, i) => { r.visible = t > 5.6 + .5 * i; r.position.set(bx(i), (rowY[0] + rowY[1]) / 2, .3); r.scale.set(1.2, 2.4, 1); });
    lRowG.visible = lRowC.visible = t > 4.4 && !nm; lEq.visible = t > 2 && !nm; lOdd.visible = t > 6.8 && !nm;
  }

  const draw = (t, ph) => {
    const kit = ph === 1 || ph === 2 || ph === 3, br = ph === 4 || (ph === 0 && t < 8);
    K.visible = kit; BR.visible = br; B.visible = !kit && !br;
    if (ph === 1) kitchen(t, 'copy'); else if (ph === 2) kitchen(t, 'fix'); else if (ph === 3) sunScene(t);
    else if (ph === 4) bridge(t); else if (ph === 5) body(t);
    else if (t < 8) bridge(t + .6); else body(t - 8 + 2.2);
  };
  const cmp = ['🔍 비교하는 곳', [0, IY[2], 0], 3.0, '할머니 요리법과 하나씩 대 봐요. 다른 걸 찾아 바꿔요!'];
  const bulge = ['🔍 불룩한 블록', [wx, 1.1 + .25, 0], 3.0, '모양이 안 맞는 블록이 불룩! 빼고 맞는 걸 넣어요'];
  draw.spots = {
    1: [['🔍 베껴 쓰는 곳', [CX, 1.6, 0], 2.6, '꿀이가 한 칸씩 베껴 써요. 세 번째를 봐요!', null, { loop: [3.4, 4.8], slow: .5 }], ['🔍 꿀이 얼굴', pig, 2.6, '앗, 짜요! 소금 쿠키예요', null, { loop: [6.6, 9.6], slow: .5 }]],
    2: [[...cmp, null, { loop: [4.6, 7.8], slow: .5 }], ['🔍 꿀이 얼굴', pig, 2.6, '이번엔 달콤해요!', null, { loop: [8.6, 11.2], slow: .5 }]],
    3: [['🔍 흐려진 글자', [GX, IY[2], 0], 2.6, '따가운 햇빛에 설탕 그림이 흐려져요', null, { loop: [1.0, 4.2], slow: .5 }], ['🔍 하늘색 커튼', [-2.15, 2.4, 0], 3.0, '하늘색 커튼 방패에 햇빛이 톡 튕겨요', null, { loop: [8.4, 10.6], slow: .5 }]],
    4: [['🔍 바뀌는 곳', [0, 1.7, 0], 3.6, '요리법 한 줄이 색깔 블록 한 칸으로 바뀌어요', null, { loop: [1.4, 5.0], slow: .5 }], ['🔍 다른 블록', [bx(2), 1.7, 0], 2.6, '소금 줄은 모양이 다른 파란 블록이에요', null, { loop: [5.4, 8.6], slow: .5 }]],
    5: [[...bulge, null, { loop: [2.6, 5.6], slow: .5 }], ['🔍 햇빛 맞은 곳', [hx, 1.1 - .45, 0], 3.2, '햇빛이 블록 두 개를 찰싹 붙여 버려요', null, { loop: [8.4, 11.0], slow: .5 }], ['🔍 선크림 방패', [0, 1.6, 0], 4.0, '하늘색 선크림 방패가 햇빛을 톡 막아요', null, { loop: [11.4, 13.6], slow: .5 }]],
    0: [['🔍 바뀌는 곳', [0, 1.7, 0], 3.6, '요리법 한 줄 = 블록 한 칸', null, { loop: [.6, 4.4], slow: .5 }], [...bulge, null, { loop: [8.4, 11.4], slow: .5 }]],
  };
  draw.cam = { 2: [[4.6, 0], [8.2, -1]], 3: [[1.6, 0], [5.0, -1], [8.4, 1], [10.8, -1]], 4: [[1.4, 0], [5.0, -1], [6.0, 1], [9.2, -1]], 5: [[2.9, 0], [5.9, -1], [9.0, 1], [11.2, -1]], 0: [[1.0, 0], [4.6, -1], [8.6, 1], [11.6, -1]] };
  return draw;
};
