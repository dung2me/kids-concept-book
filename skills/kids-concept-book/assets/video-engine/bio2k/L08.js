// 8. 세균의 사진첩 (크리스퍼) · 7세판
LESSONS[7] = {
  scene: 'k7_album', law: '세균의 사진첩', title: '바둑이의 손님 사진첩',
  cam: [0, 1.75, 6.6], tgt: [0, 1.15, 0], fit: 1.3, T: 16,
  story: '지난번엔 꿀이가 요리법을 잘못 베껴 썼지요? 오늘은 집 지키는 바둑이에게 장난꾸러기 손님이 와요.',
  watch: [
    ['장난꾸러기 꼬마 가시공이 몰래 들어왔다 나갔어요. 바둑이는 사진을 찍어 사진첩에 붙여요.', 14],
    ['가시공이 또 왔어요! 사진이랑 똑같네? "너 알아!" 문을 닫아요.', 12, '🔍 「얼굴 비교」를 누르면 사진과 얼굴을 맞춰 보는 순간이 천천히 되풀이돼요'],
    ['아주 작은 세균도 똑같이 해요! 가시공 DNA 조각을 사진첩에 끼워 두었다가, 다시 오면 싹둑!', 16, '🔍 「싹둑 자리」를 누르면 쪽지가 딱 맞고 자르는 순간이 되풀이돼요'],
  ],
  q: '바둑이는 사진을 왜 찍었을까요?',
  choices: [['📷', '다시 오면 알아보려고!'], ['🖼️', '벽에 예쁘게 걸어 두려고!'], ['🍖', '간식을 받고 싶어서!']], answer: 0,
  hint: '가시공이 또 왔을 때 바둑이가 무엇을 꺼내 들었나요?',
  q2: '세균 속 가위 친구는 언제 싹둑 자를까요?',
  choices2: [['🧩', '쪽지랑 딱 맞을 때!'], ['🌙', '깜깜한 밤이 되었을 때!'], ['🎵', '노래가 나올 때!']], answer2: 0,
  hint2: '쪽지 모양과 가시공 DNA 모양을 하나씩 대 봐요. 쏙 맞았지요?',
  kid: '쪽지랑 딱 맞을 때!',
  name: { kid: '세균의 사진첩', term: '크리스퍼', what: '세균이 장난꾸러기 손님의 DNA 조각을 사진처럼 모아 두었다가, 다시 오면 알아보고 잘라요.' },
  habit: '밖에서 놀고 오면 비누로 손을 깨끗이 씻어요.',
  adult: '어른용 · CRISPR(Clustered Regularly Interspaced Short Palindromic Repeats): 세균·고세균의 적응 면역. Cas1–Cas2가 침입한 파지 DNA 조각을 스페이서로 CRISPR 배열(반복 서열 사이)에 끼워 넣고, 이 배열에서 전사된 crRNA가 Cas9 같은 효소를 안내해 같은 서열의 침입 DNA를 자른다. 2012년 다우드나·샤르팡티에가 유전자 편집 도구로 바꿨다(2020 노벨화학상). 이번 비유: 손님 사진 = 스페이서, 사진첩 = CRISPR 배열, 사진을 든 가위 친구 = crRNA를 단 Cas9, 꼬마 가시공 = 바이러스(파지).',
};

SCENES.k7_album = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  // 꼬마 가시공 (장난꾸러기 손님, 무섭지 않게 둥글둥글)
  function spiky(r) {
    const o = critter(r, '#86efac', { eyeY: .3 }), b = o.userData.body;
    for (let i = 0; i < 14; i++) {
      const y = 1 - 2 * (i + .5) / 14, rr = Math.sqrt(1 - y * y), th = i * 2.4, v = V(rr * Math.cos(th), y, rr * Math.sin(th));
      if (v.z > .55) continue;
      const c = mesh(new THREE.ConeGeometry(r * .2, r * .45, 8), '#22c55e'); c.position.copy(v).multiplyScalar(r * 1.05); c.quaternion.setFromUnitVectors(V(0, 1, 0), v); b.add(c);
    }
    const mats = []; o.traverse(m => { if (m.material) { m.material = m.material.clone(); mats.push([m.material, m.material.color.clone()]); } });
    o.userData.tint = k => mats.forEach(([m, c]) => m.color.copy(c).lerp(new THREE.Color('#9ca3af'), k));
    return o;
  }
  const bounceY = (t, h = .45) => .34 + h * Math.abs(Math.sin(t * 7));

  // ── 바둑이네 집 (동화 장면) ──
  const H = new THREE.Group(); g.add(H);
  H.add(floor(10, 4.4, '#d9f99d'));
  const house = new THREE.Group(); house.position.set(1.0, 0, -.6); H.add(house);
  house.add(box(1.8, 1.4, 1.4, '#fca5a5', 0, .7, 0)); const roof = mesh(new THREE.ConeGeometry(1.45, .9, 4), '#b91c1c', 0, 1.85, 0); roof.rotation.y = Math.PI / 4; house.add(roof);
  house.add(box(.62, .92, .02, '#3b2a1a', 0, .46, .705));
  const door = new THREE.Group(); door.position.set(-.31, .46, .72); door.add(box(.6, .9, .05, '#92400e', .3, 0, 0), ball(.04, '#facc15', .5, 0, .04)); house.add(door);
  // 사진첩
  const SX = [-2.87, -2.4, -1.93], SY = 1.45, SZ = -.55;
  H.add(box(1.5, 1.0, .06, '#fef3c7', -2.4, 1.4, -.62), box(1.56, .08, .1, '#f59e0b', -2.4, 1.92, -.62), cyl(.04, .04, .9, '#a16207', -2.9, .45, -.66), cyl(.04, .04, .9, '#a16207', -1.9, .45, -.66));
  const photoOf = (c, face) => { const o = new THREE.Group(); o.add(box(.4, .4, .03, '#ffffff')); o.add(ball(.11, c, 0, 0, .05)); if (face) o.add(ball(.025, '#1f2937', -.04, .03, .15), ball(.025, '#1f2937', .04, .03, .15)); return o; };
  H.add(box(.42, .42, .02, '#fde68a', SX[0], SY, SZ - .02));
  [['#60a5fa', 1], ['#c084fc', 2]].forEach(([c, i]) => { const p = photoOf(c, true); p.position.set(SX[i], SY, SZ); H.add(p); });
  const photo = photoOf('#86efac', true); H.add(photo);
  const dog = animal('dog', '#e7c08a', 1, { ear2: '#a16207' }); dog.position.set(2.15, 0, .6); dog.rotation.y = -.5; H.add(dog);
  const guest = spiky(.32); H.add(guest);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(.25, 16, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true })); H.add(flash);
  const gm = emat('#22c55e', .7), rg = new THREE.TorusGeometry(.32, .035, 8, 32), r1 = new THREE.Mesh(rg, gm), r2 = new THREE.Mesh(rg, gm); H.add(r1, r2);
  const lSneak = label('살금살금', .36, '#fde047'), lZz = label('쿨쿨', .34, '#e0e7ff'), lPhoto = label('사진첩에 쏙!', .4, '#fde047'), lMatch = label('딱 맞아! 너 알아!', .38, '#bbf7d0'), lBonk = label('콩!', .45, '#fde047');
  lPhoto.position.set(-2.4, 2.3, -.5); lZz.position.set(2.2, 1.65, .7); lMatch.position.set(.15, 1.5, .7); lBonk.position.set(.9, 1.25, .5);
  H.add(lSneak, lZz, lPhoto, lMatch, lBonk);
  const slot0 = V(SX[0], SY, SZ), P = V(.5, .62, .85), hand = V(1.9, 1.25, .95);
  const arc = (a, b, k, h = .8) => V(lerp(a.x, b.x, k), lerp(a.y, b.y, k) + h * Math.sin(k * Math.PI), lerp(a.z, b.z, k));

  function houseScene(t, md) {
    hideAll(lSneak, lZz, lPhoto, lMatch, lBonk, flash, r1, r2);
    house.rotation.z = 0; dog.userData.head.rotation.set(0, 0, 0); dog.userData.armR.rotation.z = 0; dog.userData.body.rotation.z = 0;
    guest.visible = true; guest.scale.setScalar(1); guest.rotation.set(0, 0, 0); photo.visible = true;
    if (md === 'first') {
      door.rotation.y = t < 2.5 ? 0 : t < 5.0 ? -1.3 * seg(t, 2.5, 2.9) : -1.3 * (1 - seg(t, 5.0, 5.4));
      if (t < 2.5) { const k = seg(t, 0, 2.5); guest.position.set(lerp(-4.5, .7, k), bounceY(t), .7); lSneak.visible = true; lSneak.position.set(guest.position.x, 1.35, .7); }
      else if (t < 3.4) { const k = seg(t, 2.5, 3.4); guest.position.set(lerp(.7, 1.0, k), .34, lerp(.7, -.3, k)); guest.scale.setScalar(Math.max(.001, 1 - k)); }
      else if (t < 4.4) { guest.visible = false; house.rotation.z = .03 * Math.sin(t * 30); }
      else if (t < 5.0) { const k = seg(t, 4.4, 5.0); guest.position.set(lerp(1.0, .6, k), .34, lerp(-.3, .8, k)); guest.scale.setScalar(Math.max(.001, k)); }
      else { const k = seg(t, 5.0, 6.6); guest.position.set(lerp(.6, -4.6, k), bounceY(t), .8); guest.visible = k < 1; }
      if (t < 5.2) { dog.userData.head.rotation.x = .35 + .05 * Math.sin(t * 2); lZz.visible = !naming(); }
      if (t > 5.7 && t < 6.8) dog.userData.armR.rotation.z = -1.6;
      if (t > 6.0 && t < 6.35) { flash.visible = true; flash.position.copy(hand); const k = seg(t, 6.0, 6.35); flash.scale.setScalar(1 + 2 * k); flash.material.opacity = 1 - k; }
      if (t < 6.1) photo.visible = false;
      else if (t < 6.6) photo.position.copy(hand);
      else photo.position.copy(arc(hand, slot0, seg(t, 6.6, 7.8), 1.0));
      lPhoto.visible = t > 7.8 && t < 10.5 && !naming();
      if (t > 10) dog.userData.body.rotation.z = .08 * Math.sin(t * 8);
    } else {
      door.rotation.y = t < 5.9 ? -1.3 : -1.3 * (1 - seg(t, 5.9, 6.4));
      if (t < 3.0) guest.position.set(lerp(-4.5, -.25, seg(t, 0, 3.0)), bounceY(t), .75);
      else if (t < 6.4) guest.position.set(-.25, t > 4.4 && t < 6.2 ? .4 : bounceY(t, .12), .75);
      else if (t < 6.9) guest.position.copy(V(-.25, .4, .75).lerp(V(.85, .4, .45), seg(t, 6.4, 6.9)));
      else if (t < 7.4) guest.position.copy(V(.85, .4, .45).lerp(V(.1, .4, .85), seg(t, 6.9, 7.4)));
      else { const k = seg(t, 7.4, 10.4); guest.position.set(lerp(.1, -4.6, k), .34 + .06 * Math.abs(Math.sin(t * 9)), .85); guest.rotation.z = (t - 7.4) * 3; guest.visible = k < 1; }
      lBonk.visible = t > 6.85 && t < 7.6;
      if (t < 2.4) photo.position.copy(slot0);
      else if (t < 3.3) photo.position.copy(arc(slot0, P, seg(t, 2.4, 3.3), .9));
      else if (t < 8.0) photo.position.copy(P);
      else photo.position.copy(arc(P, slot0, seg(t, 8.0, 9.0), .9));
      if (t > 2.3 && t < 6.4) dog.userData.armR.rotation.z = -1.5;
      if (t > 4.6 && t < 6.2) { r1.visible = r2.visible = true; r1.position.set(-.25, .4, .9); r2.position.copy(P).add(V(0, 0, .05)); r1.scale.setScalar(pulse(t)); r2.scale.setScalar(pulse(t)); }
      lMatch.visible = t > 4.6 && t < 6.6;
    }
    photo.rotation.y = 0;
  }

  // ── 아주 작은 세균 속 ──
  const Bg = new THREE.Group(); g.add(Bg);
  const capM = tmat('#bbf7d0', .4), cap = mesh(new THREE.CapsuleGeometry(1.25, 3.8, 8, 24), capM, 0, .95, 0); cap.rotation.z = Math.PI / 2; Bg.add(cap);
  for (const x of [-2.45, -2.1]) Bg.add(ball(.1, '#ffffff', x, 1.35, 1.0), ball(.05, '#1f2937', x, 1.35, 1.1));
  const sm = mesh(new THREE.TorusGeometry(.12, .02, 6, 12, Math.PI), '#1f2937', -2.28, 1.12, 1.08); sm.rotation.z = Math.PI; Bg.add(sm);
  const lGerm = label('아주 작은 세균', .36); lGerm.position.set(-1.6, 2.6, 0); Bg.add(lGerm);
  const FX = [-1.9, -1.0, -.1], FY = .4, FZ = .35;
  FX.forEach(x => Bg.add(box(.8, .42, .04, '#fed7aa', x, FY, FZ - .05)));
  const mini = (seq, x) => { const s = toyStrand(seq, { s: .26, x0: x - .17 }); s.group.position.set(0, FY + .05, FZ); Bg.add(s.group); return s; };
  mini('CCA', FX[1]); mini('TGT', FX[2]);
  const photoMini = toyStrand('GAT', { s: .26, x0: -.17 }); Bg.add(photoMini.group);
  const vir = spiky(.32); Bg.add(vir);
  const VX = .9, VY = 1.4, sv = .6, vg = TOY_GAP * sv;
  const vdna = [...'GAT'].map((c, i) => { const o = toyCar(c, { s: sv }); Bg.add(o); return o; });
  const vx = i => VX + (i - 1) * vg;
  // 가위 친구 + 쪽지
  const sc = new THREE.Group(); Bg.add(sc);
  const note = toyStrand('CTA', { s: sv, flip: true, x0: -vg }); sc.add(note.group);
  const scF = critter(.32, '#c084fc', { eyeY: .4 }); scF.position.set(.78, -.05, .25); sc.add(scF);
  const blades = [-1, 1].map(k => { const b = box(.06, .55, .04, '#475569'); const p = new THREE.Group(); p.add(b); b.position.y = .27; Bg.add(p); return p; });
  const snipFlash = new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true })); Bg.add(snipFlash);
  const r3 = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 8, 32), gm); r3.scale.set(2.2, 1.6, 1); Bg.add(r3);
  const lAlbum = label('사진첩에 쏙!', .38, '#fde047'), lM = label('딱 맞아!', .4, '#bbf7d0'), lSnip = label('싹둑!', .48, '#fde047');
  lAlbum.position.set(-1.9, -.6, .3); lM.position.set(VX, -.6, .3); lSnip.position.set(VX, -.6, .3); Bg.add(lAlbum, lM, lSnip);
  const scHome = V(1.75, .35, .45), cutX = VX - vg / 2;

  function germ(t) {
    hideAll(lAlbum, lM, lSnip, snipFlash, r3, ...blades);
    lGerm.visible = t < 3 && !naming();
    // 손님(가시공)
    vir.userData.tint(0); vir.visible = true;
    const land = V(VX, 2.55, 0);
    if (t < 1.6) vir.position.copy(V(-3.6, 3.5, 0).lerp(land, seg(t, 0, 1.6)));
    else if (t < 6.0) vir.position.copy(land).add(V(0, .05 * Math.sin(t * 6), 0));
    else if (t < 7.6) { vir.position.copy(land.clone().lerp(V(-3.8, 3.6, 0), seg(t, 6.0, 7.4))); vir.visible = t < 7.4; }
    else if (t < 8.8) vir.position.copy(V(-3.6, 3.5, 0).lerp(land, seg(t, 7.6, 8.8)));
    else if (t < 13) vir.position.copy(land).add(V(0, .05 * Math.sin(t * 6), 0));
    else { const k = seg(t, 13, 15.4); vir.userData.tint(seg(t, 12.6, 13.2)); vir.position.copy(land.clone().lerp(V(3.6, 3.7, 0), k)); vir.visible = k < 1; }
    if (t > 12.6 && t < 13) vir.userData.tint(seg(t, 12.6, 13.2));
    wobble(vir, t, 1);
    // 가시공 DNA: 쏙 들어왔다가 치워짐(1번째), 다시 들어왔다가 싹둑(2번째)
    vdna.forEach((o, i) => {
      o.rotation.z = 0; o.scale.setScalar(1); o.visible = false;
      const inA = 1.7 + i * .35, inB = 8.9 + i * .3;
      const drop = (a) => { const k = seg(t, a, a + .5); o.position.set(vx(i), lerp(2.3, VY, k), 0); o.visible = true; };
      if (t >= inA && t < 7.2) { drop(inA); if (t > 5.8) { const k = seg(t, 5.8, 7.0); o.scale.setScalar(Math.max(.001, 1 - k)); } }
      else if (t >= inB) {
        drop(inB);
        if (t > 12.5) { const k = seg(t, 12.5, 14.5), dir = i === 0 ? -1 : 1; o.position.x += dir * .7 * k; o.position.y -= .3 * k; o.rotation.z = dir * -.6 * k; o.scale.setScalar(Math.max(.001, 1 - .9 * seg(t, 13.5, 14.8))); }
      }
    });
    // 사진 끼우기
    if (t < 4.0) photoMini.group.visible = false;
    else { photoMini.group.visible = true; const k = seg(t, 4.0, 5.6), a = V(VX, VY, .2), b = V(FX[0], FY + .05, FZ); photoMini.group.position.copy(arc(a, b, k, .5)); photoMini.group.scale.setScalar(lerp(2.3, 1, k)); }
    lAlbum.visible = t > 5.6 && t < 8.0;
    // 가위 친구
    const align = V(VX, VY - .74 * sv, .02);
    let sp;
    if (t < 9.6) sp = scHome; else if (t < 11.2) sp = scHome.clone().lerp(align, seg(t, 9.6, 11.2)); else if (t < 14) sp = align; else sp = align.clone().lerp(scHome, seg(t, 14, 15.5));
    sc.position.copy(sp); wobble(scF, t, 1);
    if (t > 11.2 && t < 12.4) { r3.visible = lM.visible = true; r3.position.set(VX, VY - .22, .3); r3.material = gm; }
    if (t > 11.4 && t < 12.9) {
      const k = seg(t, 12.0, 12.35);
      blades.forEach((p, j) => { p.visible = true; p.position.set(cutX, VY - .05, .45); p.rotation.z = (j ? 1 : -1) * lerp(.6, .05, k); });
    }
    if (t > 12.3 && t < 12.7) { snipFlash.visible = true; snipFlash.position.set(cutX, VY + .1, .5); const k = seg(t, 12.3, 12.7); snipFlash.scale.setScalar(1 + 2 * k); snipFlash.material.opacity = 1 - k; }
    lSnip.visible = t > 12.35 && t < 14.5;
  }

  const draw = (t, ph) => {
    const hs = ph === 1 || ph === 2 || (ph === 0 && t < 6);
    H.visible = hs; Bg.visible = !hs;
    if (ph === 1) houseScene(t, 'first'); else if (ph === 2) houseScene(t, 'again'); else if (ph === 3) germ(t);
    else if (t < 6) houseScene(t + 2, 'again'); else germ(t - 6 + 3.5);
  };
  const cmp = ['🔍 얼굴 비교', [.15, .8, .8], 3.0, '사진이랑 얼굴이 똑같은지 대 봐요. 딱 맞아!'];
  const snip = ['🔍 싹둑 자리', [VX, VY - .3, .2], 3.2, '쪽지와 모양이 딱 맞으면 가위 친구가 싹둑!'];
  draw.spots = {
    1: [['🔍 사진 찍기', photo, 2.8, '바둑이가 찰칵! 사진을 사진첩에 붙여요', null, { loop: [5.7, 8.3], slow: .5 }], ['🔍 사진첩', [-2.4, 1.4, -.5], 2.4, '사진첩에 손님 사진이 모여 있어요']],
    2: [[...cmp, null, { loop: [3.2, 6.8], slow: .5 }], ['🔍 콩! 문', [.6, .7, .3], 2.6, '문이 닫혀서 콩! 못 들어가요', null, { loop: [5.8, 7.8], slow: .5 }]],
    3: [['🔍 사진 끼우기', [FX[0] + .3, FY + .2, FZ], 2.8, '가시공 DNA 조각을 사진처럼 사진첩에 끼워요', null, { loop: [3.8, 6.0], slow: .5 }], [...snip, null, { loop: [10.8, 13.6], slow: .5 }]],
    0: [[...cmp, null, { loop: [1.2, 4.8], slow: .5 }], [...snip, null, { loop: [13.3, 15.95], slow: .5 }]],
  };
  draw.cam = { 2: [[3.3, 0], [7.8, -1]], 3: [[4.0, 0], [6.2, -1], [11.0, 1], [14.2, -1]], 0: [[1.4, 0], [4.6, -1], [13.2, 1], [15.9, -1]] };
  return draw;
};
