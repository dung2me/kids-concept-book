// 8. 크리스퍼 — 세균의 사진첩
LESSONS[7] = {
  scene: 'b2_crispr', law: '세균의 사진첩', title: '바이러스를 기억하는 세균',
  cam: [0, .8, 6.6], tgt: [0, .2, 0], fit: 1.3, T: 16,
  story: '지난번엔 베껴 쓰다 글자가 틀렸지요? 이번엔 아주 작은 세균이 바이러스를 기억하는 방법을 봐요.',
  watch: [
    ['바이러스가 세균에 DNA를 쏙! 세균은 그 조각을 잘라 사진첩에 끼워 둬요. 또 오면 알아보고 싹둑!', 16],
    ['다시 크게 봐요. 사진을 끼우는 순간, 그리고 쪽지가 딱 맞아 싹둑 자르는 순간!', 16, '🔍 「싹둑 자리」를 누르면 쪽지가 맞고 자르는 순간이 천천히 되풀이돼요!'],
    ['사람들이 이 가위를 빌려 왔어요. 쪽지만 바꾸면 원하는 곳을 찾아가 싹둑!', 12, '🔍 「싹둑 자리」를 누르면 두 줄이 잘리는 순간이 천천히 되풀이돼요!'],
  ],
  q: '두 번째로 온 바이러스 DNA는 어떻게 됐나요?',
  choices: [['✂️', '싹둑 잘렸어요!'], ['🏠', '세균 집에 살아요!'], ['🎁', '선물을 받았어요!']], answer: 0,
  hint: '보라색 가위 친구가 쪽지를 들고 갔지요?',
  q2: '세균은 바이러스를 어떻게 알아봤을까요?',
  choices2: [['📸', '사진을 찍어 둬서!'], ['👃', '코로 냄새를 맡아서!'], ['👀', '눈이 아주 좋아서!']], answer2: 0,
  hint2: '처음 왔을 때 바이러스 조각을 사진첩에 끼워 뒀어요.',
  kid: '사진을 찍어 둬서!',
  name: { term: '크리스퍼', what: '세균이 바이러스 조각을 사진처럼 모아 두는 DNA 사진첩이에요. 유전자 가위가 여기서 왔어요!' },
  habit: '밖에서 놀고 오면 비누로 손을 깨끗이 씻어요.',
  adult: '어른용 · CRISPR(Clustered Regularly Interspaced Short Palindromic Repeats): 세균·고세균의 적응 면역. Cas1–Cas2가 침입한 파지 DNA 조각을 스페이서로 CRISPR 배열의 리더 쪽 끝(반복 서열 사이)에 끼워 넣고, 이 배열에서 전사된 crRNA가 Cas9 같은 효소를 안내해 같은 서열의 침입 DNA를 자른다. 2012년 다우드나·샤르팡티에가 유전자 편집 도구로 바꿨다(2020 노벨화학상).',
};

SCENES.b2_crispr = (g, ctx) => {
  const main = new THREE.Group(), lab = new THREE.Group(); g.add(main, lab); lab.position.y = -.4;
  // ── 세균 ──
  const bac = mesh(new THREE.CapsuleGeometry(1.3, 3.0, 8, 24), tmat('#86efac', .26)); bac.rotation.z = Math.PI / 2; main.add(bac);
  for (const [ex, ey] of [[-2.25, .4], [-1.85, .6]]) { const ez = Math.sqrt(1.69 - (ex + 1.5) ** 2 - ey * ey); main.add(ball(.13, '#ffffff', ex, ey, ez + .02), ball(.065, '#1f2937', ex, ey, ez + .13)); }
  // ── 사진첩 (반복 틀 + 사진 조각) ──
  const AY = -.78, AZ = -.3, PS = .5;
  const frame = x => { const f = box(.12, .42, .3, '#f59e0b', x, AY - .1, AZ); main.add(f); return f; };
  const F0 = frame(-2.1); frame(-.95); frame(.25); frame(1.45);
  const photo = (seq, cx) => { const p = trainStrand(seq, { s: PS, x0: cx - CAR_GAP * PS, y: AY, z: AZ }); main.add(p.group); return p; };
  const Pnew = photo('ACT', -1.55); photo('GGC', -.35); photo('TCA', .85);
  // ── 바이러스 ──
  const vmat = mat('#fb7185'), vPink = new THREE.Color('#fb7185'), vGray = new THREE.Color('#9ca3af');
  const virus = critter(.32, vmat, { squash: 1 }); main.add(virus);
  for (let i = 0; i < 10; i++) { const d = new THREE.Vector3().randomDirection(); if (d.z > .55) d.z = -d.z; const sp = mesh(new THREE.ConeGeometry(.05, .18, 8), vmat); sp.position.copy(d.clone().multiplyScalar(.36)); sp.quaternion.setFromUnitVectors(V(0, 1, 0), d); virus.userData.body.add(sp); }
  const VS = .7, vx = .8, vy = .4, DOCK = V(vx, 1.72, 0), FAR = V(3.6, 3.2, 0);
  const vdna = trainStrand('GACTTA', { s: VS, x0: -2.5 * CAR_GAP * VS }); main.add(vdna.group);
  const lx = i => (i - 2.5) * CAR_GAP * VS;
  // ── 친구들 ──
  const col = critter(.28, '#22d3ee'); main.add(col);           // 조각을 모으는 친구
  const cas = critter(.5, tmat('#a855f7', .45), { eyeY: .55 }); main.add(cas); // 가위 친구
  const note = trainStrand('UGA', { s: VS, flip: true, x0: 0 }); main.add(note.group);
  const blades = (() => { const b = new THREE.Group(), a1 = box(.07, .9, .05, '#64748b'), a2 = box(.07, .9, .05, '#94a3b8'); b.add(a1, b.userData.a2 = a2); b.userData.a1 = a1; return b; })(); main.add(blades);
  const setBlades = (b, open) => { b.userData.a1.rotation.z = .5 * open; b.userData.a2.rotation.z = -.5 * open; };
  const flash = ball(.2, emat('#fde047', 1.2)), flash2 = ball(.2, emat('#fde047', 1.2)); main.add(flash, flash2);
  const lBac = label('세균', .42), lVir = label('바이러스', .38, '#fecdd3'), lAlb = label('사진첩에 쏙!', .38, '#fde047'), lOk = label('딱 맞아!', .4, '#86efac'), lCut = label('싹둑!', .48, '#fde047');
  main.add(lBac, lVir, lAlb, lOk, lCut);
  const slotX = j => -1.55 + (j - 1) * CAR_GAP * PS;
  const NOTE_AL = V(vx + lx(1), vy - 1.16 * VS - .02, 0), CAS_IDLE = V(2.2, .15, -.6);
  const flashAt = (f, on, p, t0, t1, t) => { f.visible = on; if (on) { f.position.copy(p); f.scale.setScalar(.6 + .8 * seg(t, t0, t1)); } };

  function story(t, ph) {
    const v2 = t >= 7.8;
    // 바이러스 몸
    let vp, vs = 1, gray = 0;
    if (!v2) { vp = t < 6.5 ? FAR.clone().lerp(DOCK, seg(t, 0, 1.8)) : DOCK.clone().lerp(FAR, seg(t, 6.5, 7.6)); vs = t < 6.5 ? 1 : 1 - .6 * seg(t, 6.5, 7.6); }
    else { gray = seg(t, 14, 14.8); vp = FAR.clone().lerp(DOCK, seg(t, 7.8, 9.3)).add(V(.6 * seg(t, 14.6, 15.8), -2.6 * seg(t, 14.6, 15.8) ** 2, .8 * seg(t, 14.6, 15.8))); vs = 1 - .7 * seg(t, 14.6, 15.8); }
    virus.position.copy(vp); virus.scale.setScalar(vs); wobble(virus, t, 1.4); vmat.color.lerpColors(vPink, vGray, gray);
    virus.visible = !(t > 7.6 && t < 7.8) && t < 15.9;
    // 바이러스 DNA 넣기
    const ti = v2 ? 9.3 : 1.8, inj = seg(t, ti, ti + 1.2);
    vdna.group.visible = t > ti;
    vdna.group.position.copy(DOCK.clone().lerp(V(vx, vy, 0), inj)); vdna.group.scale.setScalar(.3 + .7 * inj);
    vdna.group.rotation.z = (!v2 && t > 3 && t < 4.3) || (v2 && t > 10.5 && t < 11.8) ? .06 * Math.sin(t * 9) : 0;
    vdna.cars.forEach((car, i) => {
      car.visible = true; car.scale.setScalar(1); car.position.set(lx(i), 0, 0);
      if (!v2) {
        if (i >= 1 && i <= 3) { // 사진 조각이 되어 사진첩으로
          const k = seg(t, 4.5, 6.0), dst = V(slotX(i), AY, AZ).sub(V(vx, vy, 0));
          car.position.lerp(dst, k); car.scale.setScalar(lerp(1, PS / VS, k)); car.visible = t < 6.0;
        } else { car.scale.setScalar(Math.max(.01, 1 - seg(t, 6.0, 7.0))); car.visible = t < 7.0; }
      } else {
        const sp = seg(t, 12.9, 13.5), sh = 1 - seg(t, 13.8, 14.8);
        car.position.x += i <= 3 ? -.45 * sp : .45 * sp; car.position.y -= .25 * sp * (i <= 3 ? 1 : .5);
        car.rotation.z = (i <= 3 ? .25 : -.25) * sp; car.scale.setScalar(Math.max(.01, sh)); car.visible = sh > .01;
      }
      if (!(v2 && t > 12.9)) car.rotation.z = 0;
    });
    // 모으는 친구 (첫 방문)
    col.visible = t < 7.4;
    const cIdle = V(-1.6, .5, .3), cWork = V(vx, vy + .55, .35), cAlb = V(-2.35, AY + .8, .1);
    const cp = t < 3 ? cIdle : t < 4.5 ? cIdle.clone().lerp(cWork, seg(t, 3, 4.2)) : t < 6.2 ? cWork.clone().lerp(cAlb, seg(t, 4.5, 6.0)) : cAlb.clone().lerp(cIdle, seg(t, 6.2, 7.2));
    col.position.copy(cp); col.position.y += .05 * Math.sin(t * 5); wobble(col, t, 1.2);
    flashAt(flash, t > 4.2 && t < 4.6, V(vx + lx(.5), vy, .2), 4.2, 4.6, t);
    flashAt(flash2, (t > 4.2 && t < 4.6) || (t > 12.85 && t < 13.3), t < 8 ? V(vx + lx(3.5), vy, .2) : V(vx + lx(3.5), vy - .2, .35), t < 8 ? 4.2 : 12.85, t < 8 ? 4.6 : 13.3, t);
    // 사진첩 맨 앞에 새 사진
    const nk = seg(t, 5.8, 6.4); F0.visible = nk > 0; F0.scale.set(1, Math.max(.01, nk), 1);
    Pnew.group.visible = t >= 6.0;
    // 가위 친구 + 쪽지 (두 번째 방문)
    const go = seg(t, 11.0, 12.3), casP = CAS_IDLE.clone().lerp(V(vx + lx(2), vy - .45, -.75), go);
    cas.position.copy(casP); cas.position.y += .05 * Math.sin(t * 3); wobble(cas, t, .8);
    const nUp = seg(t, 9.0, 10.5), nFrom = V(slotX(0), AY + .1, AZ), nHold = V(CAS_IDLE.x - .35, -.45, .15);
    note.group.visible = t > 9.0;
    note.group.position.copy(t < 10.5 ? nFrom.clone().lerp(nHold, nUp) : nHold.clone().lerp(NOTE_AL, go));
    note.group.scale.setScalar(lerp(PS / VS, 1, nUp));
    note.cars.forEach(c => c.userData.bodyMesh.material.emissive?.set(t > 12.0 && t < 12.9 ? '#22c55e' : '#000000'));
    const bOn = t > 12.2 && t < 13.6; blades.visible = bOn; blades.position.set(vx + lx(3.5), vy - .2, .4); setBlades(blades, 1 - seg(t, 12.45, 12.9));
    // 라벨
    lBac.visible = ph !== 0 && t < 3; lBac.position.set(-2.3, 1.75, 0);
    lVir.visible = ph !== 0 && ((t < 2.2) || (t > 7.8 && t < 9.4)); lVir.position.copy(vp).add(V(0, .75, 0));
    lAlb.visible = t > 6.0 && t < 7.8; lAlb.position.set(-1.4, .15, .4);
    lOk.visible = t > 12.0 && t < 12.85; lOk.position.set(2.4, .55, .3);
    lCut.visible = t > 12.9 && t < 14.4; lCut.position.set(2.4, .55, .3);
  }

  // ── 장면 3: 사람이 빌려 온 가위 ──
  const TOP = 'GATCCGTAAC', NB = TOP.length, XB = i => (i - (NB - 1) / 2) * CAR_GAP, CMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const sT = trainStrand(TOP, { y: .62 }), sB = trainStrand([...TOP].map(c => CMP[c]).join(''), { y: -.62, flip: true });
  lab.add(sT.group, sB.group);
  const cas3 = critter(.55, tmat('#a855f7', .5), { eyeY: .55 }); lab.add(cas3);
  const note3 = trainStrand('UGC', { s: .6, flip: true, x0: -CAR_GAP * .6 }); lab.add(note3.group); // 쪽지(새로 쓴 것)
  const bl3 = (() => { const b = new THREE.Group(), a1 = box(.07, 1.9, .05, '#64748b'), a2 = box(.07, 1.9, .05, '#94a3b8'); b.add(a1, a2); b.userData.a1 = a1; b.userData.a2 = a2; return b; })(); lab.add(bl3);
  const fl3 = ball(.25, emat('#fde047', 1.2)); lab.add(fl3);
  const lNew = label('새 쪽지', .38, '#fdba74'), lNo = label('아니야!', .4, '#fecaca'), lYes = label('딱 맞아!', .4, '#86efac'), lSnip = label('두 줄 다 싹둑!', .42, '#fde047');
  lab.add(lNew, lNo, lYes, lSnip);
  const CUT = 7.5;
  const cx3 = t => t < 1.5 ? lerp(-3.9, XB(1), seg(t, 0, 1.5)) : t < 2.2 ? lerp(XB(1), XB(2), seg(t, 1.5, 2.2)) : t < 3.4 ? XB(2) : lerp(XB(2), XB(7), seg(t, 3.4, 5.2));
  function borrowed(t) {
    const x = cx3(t), dn = seg(t, 5.2, 5.9), shake = t > 2.2 && t < 3.4 ? .12 * Math.sin(t * 28) : 0;
    cas3.position.set(x + shake, lerp(2.15, 1.75, dn), -.2); wobble(cas3, t, 1);
    note3.group.position.set(x + shake, lerp(1.35, 1.0, dn), .3);
    const ok = t > 5.2 && t < 7.0, no = t > 2.4 && t < 3.4;
    note3.cars.forEach(c => c.userData.bodyMesh.material.emissive?.set(ok ? '#22c55e' : no ? '#ef4444' : '#000000'));
    const sp = seg(t, 6.8, 7.8);
    [sT, sB].forEach(s => s.cars.forEach((c, i) => { c.position.x = XB(i) + (i <= 7 ? -.35 : .35) * sp; }));
    bl3.visible = t > 5.8 && t < 7.2; bl3.position.set(XB(CUT), 0, .45); const o = 1 - seg(t, 6.0, 6.6); bl3.userData.a1.rotation.z = .4 * o; bl3.userData.a2.rotation.z = -.4 * o;
    fl3.visible = t > 6.55 && t < 7.0; fl3.position.set(XB(CUT), 0, .4); fl3.scale.setScalar(.7 + 1.1 * seg(t, 6.55, 7.0));
    lNew.visible = t > .4 && t < 2.2; lNew.position.set(x, 2.85, 0);
    lNo.visible = no; lNo.position.set(XB(2), 2.85, 0);
    lYes.visible = t > 5.2 && t < 6.6; lYes.position.set(XB(7), 2.85, 0);
    lSnip.visible = t > 6.6 && t < 11.5; lSnip.position.set(XB(CUT), -1.65, .3);
  }

  const draw = (t, ph) => {
    main.visible = ph !== 3; lab.visible = ph === 3;
    if (ph === 3) borrowed(t); else story(t, ph);
  };
  const s2 = [['🔍 사진 끼우기', [-1.1, AY + .2, AZ], 3.0, '잘라 온 조각이 사진첩 맨 앞에 쏙 끼워져요', null, { loop: [4.4, 6.8], slow: .5 }],
    ['🔍 싹둑 자리', [vx + lx(2.2), vy - .3, 0], 2.4, '쪽지가 딱 맞으면 가위가 싹둑 잘라요', null, { loop: [11.2, 13.8], slow: .5 }]];
  draw.spots = {
    1: [['🔍 바이러스', virus, 2.4, '가시 달린 바이러스가 DNA를 쏙 넣어요', null, { loop: [1.2, 3.4], slow: .5 }],
      ['🔍 사진첩', [-.4, AY, AZ], 3.0, '바이러스 조각을 사진처럼 모아 둔 줄이에요', null, { loop: [4.3, 7.0], slow: .5 }]],
    2: s2,
    3: [['🔍 가위 친구', cas3, 3.2, '쪽지를 들고 딱 맞는 곳을 찾아다녀요'],
      ['🔍 싹둑 자리', [XB(CUT), -.4, 0], 2.6, '딱 맞는 곳에서 두 줄을 싹둑 잘라요', null, { loop: [4.8, 7.8], slow: .5 }]],
    0: s2,
  };
  draw.cam = { 2: [[4.3, 0], [7.0, -1], [11.0, 1], [14.4, -1]], 3: [[4.8, 1], [8.4, -1]], 0: [[11.0, 1], [14.4, -1]] };
  return draw;
};
