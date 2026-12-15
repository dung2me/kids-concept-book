// 7. 돌연변이 — 베껴 쓰다 글자가 틀렸어요
LESSONS[6] = {
  scene: 'b2_mutation', law: '글자가 틀렸어요', title: '베껴 쓰다 생긴 실수',
  cam: [0, 1.4, 7.0], tgt: [0, .5, 0], fit: 1.25, T: 13,
  story: '지난번엔 DNA 끝이 조금씩 닳았지요? 이번엔 베껴 쓰다 글자가 틀리면 어떻게 될까요?',
  watch: [
    ['베껴 쓰는 친구가 기차 칸을 하나씩 붙여요. 어? 틀린 칸이 끼었어요! 친구가 뒤로 가서 고쳐요.', 13],
    ['다시 크게 봐요. 짝이 안 맞는 칸은 불룩! 쏙 빼고 맞는 칸을 넣어요. 그런데 하나는 놓쳤어요.', 13, '🔍 「불룩한 짝」을 누르면 틀린 칸을 빼고 고치는 순간이 천천히 되풀이돼요!'],
    ['햇빛이 너무 세면 노랑 글자 둘이 찰싹 붙어요. 친구가 덜컹! 그래서 글자가 바뀌어요.', 12, '🔍 「붙은 글자 둘」을 누르면 햇빛에 찰싹 붙는 순간이 천천히 되풀이돼요!'],
  ],
  q: '베껴 쓰는 친구는 틀린 칸을 보고 어떻게 했나요?',
  choices: [['🔙', '뒤로 가서 고쳐요!'], ['🏃', '모른 척 쌩 달려가요!'], ['🙈', '꽁꽁 숨겨 버려요!']], answer: 0,
  hint: '친구가 뒤로 갔다가 다시 앞으로 갔지요?',
  q2: '틀린 칸은 왜 불룩 튀어나왔을까요?',
  choices2: [['🧩', '짝꿍이 안 맞아서!'], ['🎈', '바람이 들어가서!'], ['🍔', '밥을 너무 많이 먹어서!']], answer2: 0,
  hint2: '빨강은 노랑, 초록은 파랑하고만 딱 맞아요. 안 맞으면 불룩!',
  kid: '짝꿍이 안 맞아서!',
  name: { term: '돌연변이', what: 'DNA 글자가 바뀌어서 그대로 남는 거예요. 대부분은 고치지만 가끔 남아요.' },
  habit: '햇빛이 센 날에는 선크림을 바르고 모자를 써요.',
  adult: '어른용 · 돌연변이(mutation): DNA 중합효소의 교정 기능(3′→5′ 엑소뉴클레이스 proofreading)과 불일치 수선(mismatch repair)이 복제 오류를 대부분 고치지만, 남은 불일치는 다음 복제에서 다른 염기쌍으로 고정된다. 자외선(UVB)은 이웃한 티민 두 개를 공유결합시켜 티민 이량체를 만들고, 이것이 복제를 방해해 오류를 늘린다.',
};

SCENES.b2_mutation = (g, ctx) => {
  const CMP = { A: 'T', T: 'A', G: 'C', C: 'G' }, YT = .62, YB = -.62;
  // ── 장면 1·2·요약: 베껴 쓰기와 고치기 ──
  const TPL = 'TACGTAGCAT', N = TPL.length, X = i => (i - (N - 1) / 2) * CAR_GAP;
  const main = new THREE.Group(); g.add(main);
  const tpl = trainStrand(TPL, { y: YB, flip: true }); main.add(tpl.group);
  const top = [...TPL].map(c => { const car = nucCar(CMP[c]); main.add(car); return car; });
  const bad3 = nucCar('T'), bad7 = nucCar('A'); main.add(bad3, bad7);
  const pol = critter(.8, tmat('#f472b6', .3), { eyeY: .62 }); main.add(pol);
  const flash = ball(.2, emat('#fde047', 1.2)); main.add(flash);
  const ring = mesh(new THREE.TorusGeometry(.42, .045, 8, 32), emat('#ef4444', .8)); main.add(ring);
  const lOops = label('어? 틀렸다!', .4, '#fecaca'), lFix = label('고쳤어요!', .42, '#86efac'), lMiss = label('놓쳤어요', .4, '#fecaca'), lBad = label('짝이 안 맞아요', .34, '#fde047');
  main.add(lOops, lFix, lMiss, lBad);
  const A = i => i <= 3 ? .5 + .7 * i : 5.5 + .6 * (i - 4), F = i => i <= 3 ? .5 : .45;
  const place = (car, i, t0, dur, t, bulge) => {
    if (t < t0) { car.visible = false; return; }
    car.visible = true; const k = ease((t - t0) / dur);
    car.position.set(lerp(X(i) + .9, X(i), k), lerp(2.3, YT + (bulge ? .3 : 0), k), lerp(.9, bulge ? .2 : 0, k));
    car.rotation.set(0, 0, bulge ? .45 * k : 0); car.scale.setScalar(1);
  };
  const cpos = t => t < 3.3 ? clamp((t - .5) / .7, 0, 4) : t < 3.8 ? 4 : t < 4.4 ? lerp(4, 3, seg(t, 3.8, 4.4)) : t < 5.5 ? 3 : t < 9.1 ? 3 + (t - 5.5) / .6 : lerp(9, 9.6, seg(t, 9.1, 9.6));
  function copyScene(t, ph) {
    top.forEach((car, i) => { if (i === 7) { car.visible = false; return; } place(car, i, i === 3 ? 5.0 : A(i), F(i), t, false); });
    // 틀린 칸 3: 들어와 불룩 → 친구가 빼 냄
    if (t < 4.4) place(bad3, 3, A(3), .5, t, true);
    else if (t < 5.0) { const k = seg(t, 4.4, 5.0); bad3.visible = true; bad3.position.set(X(3) - 1.3 * k, YT + .3 + 2 * k, .2 + .6 * k); bad3.rotation.set(0, 0, .45 + 5 * k); bad3.scale.setScalar(1 - .7 * k); }
    else bad3.visible = false;
    place(bad7, 7, A(7), .45, t, true); // 틀린 칸 7: 놓쳐서 그대로
    const c = cpos(t), leave = seg(t, 9.6, 11);
    pol.visible = t < 11.2; pol.position.set(X(c) + 2 * leave, .95 + 1.4 * leave, -.3);
    pol.rotation.z = t > 3.3 && t < 3.8 ? .2 * Math.sin(t * 30) : 0; wobble(pol, t, 1);
    const fx = t > 5.45 && t < 5.85; flash.visible = fx; if (fx) { flash.position.set(X(3), YT, .25); flash.scale.setScalar(.7 + .9 * seg(t, 5.45, 5.85)); }
    lOops.visible = ph !== 2 && t > 3.3 && t < 4.4; lOops.position.copy(pol.position).add(V(0, 1.05, 0));
    lBad.visible = ph !== 1 && t > 3.1 && t < 4.4; lBad.position.set(X(3) - .2, 1.75, .3);
    lFix.visible = t > 5.4 && t < 6.8; lFix.position.set(X(3), 1.9, 0);
    const r3 = ph !== 1 && t > 3.1 && t < 4.4, r7 = t > 9.6;
    ring.visible = r3 || r7;
    if (ring.visible) { ring.position.set(r3 ? X(3) : X(7), YT + .2, .35); ring.scale.setScalar(pulse(t)); }
    lMiss.visible = t > 9.8; lMiss.position.set(X(7), 1.85, 0);
  }

  // ── 장면 3: 햇빛이 글자 둘을 붙여요 ──
  const uv = new THREE.Group(); g.add(uv);
  const T3 = 'CGATTGCA', N3 = T3.length, X3 = i => (i - (N3 - 1) / 2) * CAR_GAP;
  const tpl3 = trainStrand(T3, { y: YB, flip: true }); uv.add(tpl3.group);
  const top3 = [...T3].map(c => { const car = nucCar(CMP[c]); uv.add(car); return car; });
  const wrong3 = nucCar('G'); uv.add(wrong3);
  const pol3 = critter(.8, tmat('#f472b6', .3), { eyeY: .62 }); uv.add(pol3);
  const sun = ball(.45, emat('#facc15', 1)); sun.position.set(-2.6, 2.5, -.5); uv.add(sun);
  const dimer = box(CAR_GAP * .8, .1, .1, emat('#fde047', 1.2)); uv.add(dimer);
  const hit = V(X3(3.5), -.3, 0), sp = sun.position.clone();
  const wave = (a, b, n, amp) => Array.from({ length: n }, (_, i) => { const k = i / (n - 1), p = a.clone().lerp(b, k), d = b.clone().sub(a).normalize(); return p.add(V(-d.y, d.x, 0).multiplyScalar(amp * Math.sin(k * Math.PI * 6))); });
  const rayGeo = new THREE.SphereGeometry(.06, 8, 6), rayMat = emat('#facc15', 1.2);
  const ray1 = wave(sp, hit, 22, .18).map(p => { const m = new THREE.Mesh(rayGeo, rayMat); m.position.copy(p); uv.add(m); return m; });
  const dc = V(0, YB, 0), R = 2.7, H = sp.clone().sub(dc).normalize().multiplyScalar(R).add(dc);
  const out = H.clone().add(V(-1.6, 1.4, 0));
  const ray2 = [...wave(sp, H, 10, .14), ...wave(H, out, 10, .14).slice(1)].map(p => { const m = new THREE.Mesh(rayGeo, rayMat); m.position.copy(p); uv.add(m); return m; });
  const dome = mesh(new THREE.SphereGeometry(R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), tmat('#7dd3fc', .22)); dome.position.copy(dc); uv.add(dome);
  const lStick = label('찰싹 붙었어요', .38, '#fde047'), lBump = label('덜컹!', .42, '#fecaca'), lChg = label('글자가 바뀌어요', .38, '#fecaca'), lSun = label('선크림 방패!', .42, '#bae6fd');
  uv.add(lStick, lBump, lChg, lSun);
  const A3 = i => i < 3 ? 3.6 + .5 * i : i === 3 ? 5.6 : 6.1 + .4 * (i - 4);
  const c3 = t => t < 5.1 ? clamp((t - 3.6) / .5, -3, 3) : t < 6.0 ? 3 : Math.min(7.6, 3 + (t - 6) / .4);
  function uvScene(t) {
    const r1 = seg(t, 1, 2.5), r1off = t > 3.4;
    ray1.forEach((m, i) => m.visible = !r1off && i / ray1.length < r1);
    const k = seg(t, 2.5, 3.5);
    tpl3.cars.forEach((car, i) => { car.rotation.z = Math.PI; car.position.x = X3(i); });
    tpl3.cars[3].rotation.z = Math.PI + .28 * k; tpl3.cars[4].rotation.z = Math.PI - .28 * k;
    tpl3.cars[3].position.x = X3(3) + .07 * k; tpl3.cars[4].position.x = X3(4) - .07 * k;
    dimer.visible = k > 0; dimer.position.set(X3(3.5), -.3, .05); dimer.scale.set(Math.max(.01, k), 1, 1);
    dimer.material.emissiveIntensity = 1 + .5 * Math.sin(t * 8);
    top3.forEach((car, i) => {
      if (i === 3) { car.visible = false; return; }
      const t0 = A3(i); if (t < t0) { car.visible = false; return; }
      const q = ease((t - t0) / .4); car.visible = true; car.position.set(lerp(X3(i) + .9, X3(i), q), lerp(2.3, YT, q), lerp(.9, 0, q)); car.rotation.set(0, 0, 0);
    });
    if (t < 5.6) wrong3.visible = false;
    else { const q = ease((t - 5.6) / .4); wrong3.visible = true; wrong3.position.set(lerp(X3(3) + .9, X3(3), q), lerp(2.3, YT + .3, q), lerp(.9, .2, q)); wrong3.rotation.set(0, 0, .45 * q); }
    const c = c3(t), lv = seg(t, 7.8, 9);
    pol3.visible = t > 2.9 && t < 9.2; pol3.position.set(X3(c) + 2 * lv, .95 + 1.4 * lv, -.3);
    pol3.rotation.z = t > 5.1 && t < 6.0 ? .22 * Math.sin(t * 30) : 0; wobble(pol3, t, 1);
    sun.scale.setScalar(1 + .08 * Math.sin(t * 4));
    lStick.visible = t > 3.0 && t < 5.4; lStick.position.set(X3(3.5), -1.55, .3);
    lBump.visible = t > 5.1 && t < 6.0; lBump.position.copy(pol3.position).add(V(0, 1.05, 0));
    lChg.visible = t > 6.1 && t < 8.6; lChg.position.set(X3(3), 1.95, .2);
    const dk = seg(t, 8.5, 9.2); dome.visible = dk > 0; dome.scale.setScalar(Math.max(.01, dk));
    lSun.visible = t > 9.0; lSun.position.set(.6, 2.35, 0);
    const r2 = seg(t, 9.2, 10.8); ray2.forEach((m, i) => m.visible = i / ray2.length < r2 && t < 11.6);
  }

  const draw = (t, ph) => {
    main.visible = ph !== 3; uv.visible = ph === 3;
    if (ph === 3) uvScene(t); else copyScene(t, ph);
  };
  const s2 = [['🔍 불룩한 짝', [X(3), .3, 0], 2.3, '짝이 안 맞아 불룩! 친구가 쏙 빼고 맞는 칸을 넣어요', [0, 1.9], { loop: [2.9, 5.9], slow: .5 }],
    ['🔍 놓친 칸', [X(7), .3, 0], 2.5, '이 칸은 못 보고 지나갔어요. 그대로 남아요', [0, 1.9], { loop: [7.0, 10.5], slow: .5 }]];
  draw.spots = {
    1: [['🔍 베껴 쓰는 친구', pol, 3.6, '이 친구가 칸을 붙이고, 틀리면 뒤로 가서 고쳐요'], ['🔍 고친 자리', [X(3), .3, 0], 2.4, '틀린 칸을 빼고 맞는 칸을 넣어요', [0, 1.9], { loop: [2.9, 5.9], slow: .5 }]],
    2: s2,
    3: [['🔍 붙은 글자 둘', [X3(3.5), -.3, 0], 2.2, '햇빛을 맞은 노랑 글자 둘이 찰싹 붙어요', null, { loop: [2.2, 4.0], slow: .5 }],
      ['🔍 덜컹 자리', [X3(3), .2, 0], 2.6, '붙은 글자 앞에서 친구가 덜컹, 다른 칸을 넣어요', [0, 1.85], { loop: [4.9, 6.6], slow: .5 }]],
    0: s2,
  };
  draw.cam = { 2: [[2.8, 0], [6.2, -1], [9.6, 1], [12, -1]], 3: [[2.4, 0], [4.4, -1]], 0: [[2.8, 0], [6.2, -1]] };
  return draw;
};
