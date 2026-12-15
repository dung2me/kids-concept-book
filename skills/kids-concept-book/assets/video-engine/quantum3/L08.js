// 양자물리 3권 8. 사건의 지평선 — 강물 배와 빨간 점선 → 같은 자리에서 강물이 블랙홀로 흘러드는 공간, 점선이 빨간 고리, 배가 노란 빛 알갱이로
// 색 짝: 파란 강물·화살표 = 블랙홀로 흘러드는 공간 / 빨간 점선 = 빨간 고리(돌아올 수 없는 선) / 주황 배 = 노란 빛 알갱이 / 폭포 = 블랙홀
LESSONS[7] = {
  scene: 'q3_horizon', law: '어디서부터 못 나올까', title: '강물 배와 빨간 점선',
  cam: [.6, 4.2, 6.6], tgt: [-1.2, -.3, 0], fit: 1.25, T: 13,
  story: '지난번엔 빛도 못 나오는 블랙홀이 생겼지요? 그럼 어디서부터 못 나올까요?',
  watch: [
    ['보리와 두리가 주황 배를 타요. 물살이 느린 곳에서는 노를 저어 앞으로도 뒤로도 쓱쓱 가요.', 10, '🔍 「노 젓는 배」를 누르면 배가 앞뒤로 가는 모습이 천천히 되풀이돼요'],
    ['폭포 쪽으로 갈수록 파란 물살이 빨라져요. 빨간 점선 너머는 노 젓는 것보다 빨라서 못 돌아와요. 배는 그 앞에서 "여기까지!" 하고 돌아와요.', 11, '🔍 「여기까지!」를 누르면 배가 점선 앞에서 돌아오는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 강물은 블랙홀로 흘러드는 공간, 빨간 점선은 블랙홀 둘레 빨간 고리, 배는 노란 빛 알갱이가 돼요.', 12, '🔍 「바뀌는 점선」을 누르면 점선이 고리로 휘는 순간이 천천히 되풀이돼요'],
    ['빨간 고리 밖의 빛 알갱이는 쏙 빠져나와요. 고리 안의 빛 알갱이는 나오려다 다시 안으로 돌아가요.', 12, '🔍 「고리 안 빛」을 누르면 빛이 못 나오는 순간이 천천히 되풀이돼요'],
    ['아주 멀리 있는 행성은 그냥 빙글빙글 돌아요. 블랙홀은 진공청소기처럼 다 빨아들이지 않아요.', 11, '🔍 「멀리 도는 행성」을 누르면 행성이 계속 도는 모습이 천천히 되풀이돼요'],
  ],
  q: '빨간 점선 너머 파란 물살은 어땠나요?',
  choices: [['🌊', '노보다 더 빨라요!'], ['🐢', '아주 천천히 흘러요!'], ['🧊', '물이 멈춰 있어요!']], answer: 0,
  hint: '배가 점선 앞에서 돌아온 까닭을 생각해 봐요. 점선 너머 물살은 노 젓는 것보다 빨라요.',
  q2: '블랙홀 빨간 고리 안의 노란 빛 알갱이는?',
  choices2: [['🔙', '다시 못 나와요!'], ['🚀', '쏙 빠져나와 날아가요!'], ['💤', '그 자리에서 쉬어요!']], answer2: 0,
  hint2: '고리 밖 빛은 빠져나왔지만, 고리 안 빛은 나오려다 다시 안으로 돌아갔지요?',
  kid: '선 안으로 들어가면 빛도 못 나와요!',
  name: { term: '사건의 지평선', kid: '돌아올 수 없는 선', what: '블랙홀 둘레에 있는 보이지 않는 선이에요. 이 선 안으로 들어가면 빛도 다시 나올 수 없어요.' },
  habit: '물가에서는 어른 손을 잡고, 구명조끼를 입어요.',
  adult: { core: '사건의 지평선: 블랙홀 둘레에서, 안으로 들어가면 빛도 다시 나올 수 없는 경계.', cond: ['경계에는 벽이나 표면이 없다. 넘는 순간 특별한 일이 없어 보여도 다시 나올 수 없다.', '반지름은 슈바르츠실트 반지름으로, 해만 한 질량이면 약 3 km다.', '멀리서 보면 빠져드는 물체는 점점 느려지고 붉어지며 흐려진다(시간 지연, 적색 이동).'], life: '"강물 모형": 폭포로 흐르는 물살이 배가 노 저어 낼 수 있는 빠르기보다 빨라지는 지점이 지평선과 비슷하다. 물리학자들도 실제로 쓰는 비유다.', map: '파란 강물 = 블랙홀로 흘러드는 공간, 빨간 점선 = 사건의 지평선, 주황 배 = 빛 알갱이', more: '블랙홀에서 멀리 있으면 같은 질량의 별과 똑같은 중력을 받는다. 블랙홀이 진공청소기처럼 다 빨아들이는 것은 아니다.' },
};

SCENES.q3_horizon = (g, ctx) => {
  const BLUE = '#60a5fa', SKY = '#93c5fd', RED = '#ef4444', BOAT = '#f97316', YEL = '#fde047', ORANGE = '#fb923c', HOLE = '#111827';
  const DAY = new THREE.Color(BOOK.sceneBg), SPACE = new THREE.Color('#0b1026'), BGT = new THREE.Color();
  const nm = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const R = 1.1, SHIFT = -1.2, LINE_X = -1.1;
  const fy = r => Math.max(-.9, -.35 / Math.max(r, .05));      // 휘어진 공간(깔때기) 높이
  const L2 = (txt, sz, col, x, y, z) => { const l = label(txt, sz * 1.2, col); l.position.set(x, y, z); l.visible = false; g.add(l); return l; };

  // ── 강 (생활 장면) ──
  const river = new THREE.Group(); g.add(river);
  river.add(box(4.4, 1.3, 3.4, '#86c06a', -2.2, -.65, 0));                     // 언덕 땅(위가 초록)
  const water = box(4.4, .03, 2.0, BLUE, -2.2, .02, 0); river.add(water);
  const pool = box(1.8, .3, 3.4, '#4f8fe0', .9, -1.45, 0); river.add(pool);
  const fall = mesh(new THREE.PlaneGeometry(2.0, 1.3), new THREE.MeshStandardMaterial({ color: '#7fb6f5', side: THREE.DoubleSide }), .02, -.63, 0); fall.rotation.y = Math.PI / 2; river.add(fall);
  const foam = Array.from({ length: 10 }, (_, i) => { const b = ball(.06, '#ffffff'); river.add(b); return b; });
  const streaks = Array.from({ length: 14 }, () => { const b = box(.16, .015, .04, '#e0f2fe'); river.add(b); return b; });
  // 배 + 보리 + 두리
  const boat = new THREE.Group(); river.add(boat);
  boat.add(box(.8, .16, .44, BOAT, 0, .08, 0), box(.84, .05, .48, '#ea580c', 0, .17, 0));
  const bear = animal('bear', '#c68642', .3); bear.position.set(-.17, .12, 0); boat.add(bear);
  const rab = animal('rabbit', '#f5f5f4', .3); rab.position.set(.18, .12, 0); boat.add(rab);
  const oar = new THREE.Group(); oar.position.set(0, .3, .26); const oarS = cyl(.02, .02, .8, '#92400e', 0, -.3, 0); oar.add(oarS, box(.06, .2, .02, '#92400e', 0, -.68, 0)); boat.add(oar);
  const leaf = ball(.13, '#16a34a'); leaf.scale.set(1.4, .35, .8); river.add(leaf);

  // ── 우주 (블랙홀) ──
  const space = new THREE.Group(); g.add(space);
  const stars = starField(300, 22); stars.material.transparent = true; g.add(stars);
  const gridM = new THREE.LineBasicMaterial({ color: SKY, transparent: true });
  for (let r = .55; r <= 3.7; r += .45) { const pts = []; for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2; pts.push(V(r * Math.cos(th), fy(r), r * Math.sin(th))); } space.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridM)); }
  for (let k = 0; k < 16; k++) { const th = k / 16 * Math.PI * 2, pts = []; for (let r = .45; r <= 3.7; r += .1) pts.push(V(r * Math.cos(th), fy(r), r * Math.sin(th))); space.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridM)); }
  const hole = mesh(new THREE.SphereGeometry(.4, 32, 20), new THREE.MeshBasicMaterial({ color: HOLE, transparent: true }), 0, -.62, 0); g.add(hole);
  const disk = mesh(new THREE.TorusGeometry(.64, .035, 10, 64), new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true }), 0, -.62, 0); disk.rotation.x = Math.PI / 2; g.add(disk);
  const sparkM = new THREE.MeshBasicMaterial({ color: '#fdba74', transparent: true });
  const sparks = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), sparkM); g.add(m); return m; });

  // ── 바뀌는 것들: 빨간 점선 → 빨간 고리, 파란 화살표 → 안으로 흐르는 화살표 ──
  const N = 29, dashM = new THREE.MeshBasicMaterial({ color: RED }), dashG = new THREE.BoxGeometry(.05, .05, .11);
  const dashes = Array.from({ length: N }, (_, i) => {
    const m = new THREE.Mesh(dashG, dashM); g.add(m);
    const u = i / (N - 1) - .5, a = Math.PI - u * 2 * Math.PI * (N - 1) / N;
    return { m, z: u * 2.0, a };
  });
  const dashMid = dashes[(N - 1) / 2].m;
  const AR = [[-3.7, .45, .35, 3.0, 2.2], [-3.0, -.45, .45, 2.6, 4.1], [-2.3, .45, .6, 2.1, 2.9], [-1.6, -.45, .8, 1.7, 3.6], [-.95, .3, .9, 1.4, .3]]; // 강 x, 강 z, 길이, 고리 반지름, 고리 각도
  const arrows = AR.map(([x, z, L, r, b]) => {
    const outer = new THREE.Group(), a = arrow(1, BLUE, .045); a.rotation.z = Math.PI / 2; outer.add(a); g.add(outer);
    return { outer, a, x, z, L, r, b, th1: Math.atan2(Math.sin(b), -Math.cos(b)) };
  });
  // 빛 알갱이 둘: pA(고리 밖에서 빠져나옴), pB(고리 안에서 못 나옴)
  const pA = mesh(new THREE.SphereGeometry(.12, 16, 12), emat(YEL, .9)); g.add(pA);
  const pB = mesh(new THREE.SphereGeometry(.11, 16, 12), emat(YEL, .9)); g.add(pB);
  const trail = [0, 1, 2].map(i => { const m = mesh(new THREE.SphereGeometry(.07 - i * .015, 10, 8), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: .5 - i * .13 })); g.add(m); return m; });
  // 멀리 도는 행성
  const p1 = critter(.26, '#3b82f6'), p2 = critter(.2, '#f472b6'); g.add(p1, p2);
  const orbM = new THREE.MeshBasicMaterial({ color: '#cbd5e1', transparent: true, opacity: .35 });
  const orb1 = mesh(new THREE.TorusGeometry(2.9, .012, 6, 96), orbM, 0, fy(2.9) + .25, 0), orb2 = mesh(new THREE.TorusGeometry(2.0, .012, 6, 96), orbM, 0, fy(2.0) + .22, 0);
  orb1.rotation.x = orb2.rotation.x = Math.PI / 2; g.add(orb1, orb2);

  // 라벨 (한 화면 2개 이하)
  const lFwd = L2('앞으로 쓱쓱', .4, '#fde047', -2.9, 1.15, 0), lBack = L2('뒤로도 쓱쓱', .4, '#fde047', -2.9, 1.15, 0);
  const lLine = L2('● 빨간 점선', .36, '#fca5a5', LINE_X + .2, .45, 1.3);
  const lFast = L2('물살이 점점 빨라요', .38, '#bfdbfe', -1.3, 1.25, 0);
  const lHere = L2('여기까지!', .44, '#fde047', -1.6, 1.05, 0);
  const lOver = L2('선 너머는 못 돌아와요', .36, '#fca5a5', -.6, .35, 1.3);
  const lM1 = L2('● 빨간 점선 → 빨간 고리', .34, '#fca5a5', 0, 1.45, 0);
  const lM2 = L2('● 배 → 노란 빛 알갱이', .34, '#fde047', -1.5, .35, 1.2);
  const lOut = L2('고리 밖: 쏙 나와요', .36, '#fde047', -1.6, 1.1, 0);
  const lIn = L2('고리 안: 못 나와요', .36, '#fca5a5', .4, 1.0, 1.0);
  const lFar = L2('멀리서는 빙글빙글', .4, '#bfdbfe', 0, 1.55, 0);
  const lNo = L2('다 빨아들이지 않아요', .38, '#fde047', 0, 1.55, 0);
  const allLabels = [lFwd, lBack, lLine, lFast, lHere, lOver, lM1, lM2, lOut, lIn, lFar, lNo];
  const say = (l, on) => { l.visible = on && !nm(); };

  // ── 상태 그리기 ──
  function world(k, t) {     // k: 0 = 강, 1 = 우주
    g.position.x = SHIFT * k;
    ctx.bg(BGT.copy(DAY).lerp(SPACE, k));
    const kr = 1 - k;
    river.visible = kr > .01; if (river.visible) setOpacity(river, kr);
    space.visible = k > .01; gridM.opacity = .55 * k;
    stars.visible = k > .01; stars.material.opacity = k;
    const kh = ease(clamp((k - .3) / .7, 0, 1));
    hole.visible = disk.visible = kh > .01; hole.scale.setScalar(Math.max(.01, kh)); disk.scale.setScalar(Math.max(.01, kh)); disk.material.opacity = kh;
    sparks.forEach((s, i) => { const a = t * 1.5 + i / 12 * Math.PI * 2; s.visible = kh > .5; s.position.set(.64 * Math.cos(a) * kh, -.62, .64 * Math.sin(a) * kh); });
    dashes.forEach(d => {
      const ring = V(R * Math.cos(d.a), fy(R) + .04, R * Math.sin(d.a)), lin = V(LINE_X, .07, d.z);
      d.m.position.lerpVectors(lin, ring, k); d.m.rotation.y = lerp(0, Math.PI - d.a, k);
    });
    arrows.forEach((o, i) => {
      const L = o.L * (1 + .1 * Math.sin(t * 4 + i)), lin = V(o.x, .14, o.z), ring = V(o.r * Math.cos(o.b), fy(o.r) + .1, o.r * Math.sin(o.b));
      o.outer.position.lerpVectors(lin, ring, k); o.outer.rotation.y = lerp(0, o.th1, k); o.a.scale.set(1, L, 1);
    });
    // 물살 줄무늬: 폭포에 가까울수록 빨라져요
    streaks.forEach((s, i) => { const u = (t * .12 + i / 14) % 1, x = -4.2 + 4.15 * Math.pow(u, 2.2); s.position.set(x, .045, (((i * .37) % 1) - .5) * 1.6); s.scale.x = 1 + 3 * u * u; });
    foam.forEach((f, i) => { const u = (t * .6 + i / 10) % 1; f.position.set(.08 + .25 * u, -.05 - 1.25 * u, (((i * .61) % 1) - .5) * 1.8); });
    p1.visible = p2.visible = orb1.visible = orb2.visible = false;
  }
  function boatAt(x, t, rowing, dir = 1) {
    boat.position.set(x, .03 + .02 * Math.sin(t * 3), 0); boat.rotation.z = .03 * Math.sin(t * 2.3);
    oar.rotation.x = rowing ? .55 * Math.sin(t * 6) * dir : 0;
    bear.userData.armR.rotation.z = rowing ? -.6 - .4 * Math.sin(t * 6) : -.2; rab.userData.armL.rotation.z = rowing ? .6 + .4 * Math.sin(t * 6) : .2;
  }
  const hideP = () => { pA.visible = pB.visible = false; trail.forEach(m => m.visible = false); };
  function leafAt(t) {
    leaf.visible = t > 1.5 && t < 8.8; if (!leaf.visible) return;
    const s = clamp((t - 1.5) / 7, 0, 1), x = -2.6 + 3.8 * Math.pow(s, 2.3);
    leaf.position.set(x, x < 0 ? .07 : Math.max(-1.27, .07 - x * 3), .25); leaf.rotation.y = t * 2;
  }
  // 빛 알갱이 B: 고리 안에서 나오려다 다시 안으로
  const bPos = tb => {
    const a = .9 + .25 * tb;
    let r = .72;
    if (tb > 5) r = tb < 7.2 ? .72 + .28 * Math.sin(seg(tb, 5, 7.2) * Math.PI / 2) : 1.0 - .5 * ease(seg(tb, 7.2, 10));
    return V(r * Math.cos(a), fy(r) + .14, r * Math.sin(a));
  };
  function lightB(tb) {
    pB.visible = tb > 4.4 && tb < 10.6; if (!pB.visible) { trail.forEach(m => m.visible = false); return; }
    pB.position.copy(bPos(tb)); pB.scale.setScalar(ease(seg(tb, 4.4, 5)) * (tb > 10 ? 1 - seg(tb, 10, 10.6) : 1) + .001);
    trail.forEach((m, i) => { m.visible = tb > 5.3; m.position.copy(bPos(tb - .18 * (i + 1))); });
  }

  // 장면별
  function s1(t) {
    world(0, t); hideP(); leaf.visible = false;
    let x = -3.6;
    if (t < 4.6) x = -3.6 + 1.4 * ease(seg(t, .5, 4)); else x = -2.2 - 1.4 * ease(seg(t, 4.6, 8.2));
    boatAt(x, t, (t > .5 && t < 4) || (t > 4.6 && t < 8.2), t < 4.3 ? 1 : -1);
    lFwd.position.x = x; lBack.position.x = x;
    say(lFwd, t > .6 && t < 4.3); say(lBack, t > 4.7 && t < 8.6); say(lLine, true);
  }
  function s2(t) {
    world(0, t); hideP(); leafAt(t);
    let x;
    if (t < 5) x = -3.4 + 1.9 * (1 - Math.pow(1 - seg(t, .5, 5), 2));
    else if (t < 6.2) x = -1.5 + .06 * Math.sin((t - 5) * 9) * (1 - seg(t, 5, 6.2));
    else x = -1.5 - 1.9 * ease(seg(t, 6.2, 9.8));
    boatAt(x, t, t > .5 && t < 9.8, t < 5.6 ? 1 : -1);
    lHere.position.x = x;
    say(lFast, t > 1 && t < 4.8); say(lHere, t > 5 && t < 7.6); say(lOver, t > 6.4 && t < 9.4);
  }
  function s3(t) {      // 바뀌는 장면 (0~12초)
    const k = ease(seg(t, 2, 6)); world(k, t); leaf.visible = false;
    boatAt(-1.8, t, false);
    const kb = ease(seg(t, 3, 5.5));
    boat.visible = kb < .99;
    // 배 자리에 노란 빛 알갱이가 생기고, 고리 밖이라 쏙 빠져나와요
    pB.visible = false; trail.forEach(m => m.visible = false);
    const kp = ease(seg(t, 3.5, 6)), r = 1.8 + 2.8 * Math.pow(seg(t, 6.5, 10), 1.6);
    pA.visible = kp > .01 && t < 10.5; pA.scale.setScalar(Math.max(.01, kp * (1 - seg(t, 9.6, 10.5))));
    pA.position.set(-r, lerp(.25, fy(r) + .15, k), 0);
    say(lM1, t > 2.5 && t < 7); say(lM2, t > 4 && t < 8); say(lOut, t > 8 && t < 11.6);
    lOut.position.set(-2.4, .8, 0);
  }
  function s4(t) {
    world(1, t);
    // A: 고리 밖 → 쏙
    const ua = seg(t, .5, 4.5), ra = 1.5 + 3 * Math.pow(ua, 1.5), aa = 2.5;
    pA.visible = t > .5 && t < 4.6; pA.scale.setScalar(Math.max(.01, ease(seg(t, .5, .9)) * (1 - seg(t, 3.8, 4.6))));
    pA.position.set(ra * Math.cos(aa), fy(ra) + .15, ra * Math.sin(aa));
    lightB(t);
    say(lOut, t > .8 && t < 4.5); lOut.position.set(-1.9, .9, 1.0); say(lIn, t > 6 && t < 11);
  }
  function s5(t) {
    world(1, t); hideP();
    p1.visible = p2.visible = orb1.visible = orb2.visible = true;
    const a1 = .45 * t + 1, a2 = .7 * t + 3;
    p1.position.set(2.9 * Math.cos(a1), fy(2.9) + .25, 2.9 * Math.sin(a1)); p2.position.set(2.0 * Math.cos(a2), fy(2.0) + .22, 2.0 * Math.sin(a2));
    wobble(p1, t, .5); wobble(p2, t + 1, .5);
    say(lFar, t > 1 && t < 6); say(lNo, t > 6.2 && t < 10.6);
  }
  const draw = (t, ph) => {
    allLabels.forEach(l => l.visible = false);
    if (ph === 1) return s1(t);
    if (ph === 2) return s2(t);
    if (ph === 3) return s3(t);
    if (ph === 4) return s4(t);
    if (ph === 5) return s5(t);
    if (t < 8) return s3(t);                 // 요약: 강 → 블랙홀로 바뀌기
    world(1, t); pA.visible = false; lightB(t - 8 + 5); say(lIn, t > 9 && t < 12.6);   // 고리 안 빛은 못 나와요
  };

  draw.spots = {
    1: [['🔍 노 젓는 배', boat, 2.6, '물살이 느린 곳에서는 배가 앞으로도 뒤로도 가요', null, { loop: [3.6, 6.0], slow: .5 }], ['🔍 빨간 점선', dashMid, 3.0, '빨간 점선은 폭포 가까이에 있어요']],
    2: [['🔍 여기까지!', boat, 2.4, '배는 빨간 점선 앞에서 "여기까지!" 하고 돌아와요', null, { loop: [3.6, 6.8], slow: .5 }], ['🔍 점선 너머', leaf, 3.1, '점선 너머 나뭇잎은 물살이 너무 빨라 못 돌아와요', null, { loop: [5.4, 8.2], slow: .5 }]],
    3: [['🔍 바뀌는 점선', dashMid, 4.2, '빨간 점선이 휘어서 블랙홀 둘레 빨간 고리가 돼요', null, { loop: [2, 6.2], slow: .5 }], ['🔍 빠져나오는 빛', pA, 2.4, '고리 밖에 있던 빛 알갱이는 쏙 빠져나와요', null, { loop: [6.2, 10], slow: .5 }]],
    4: [['🔍 고리 안 빛', pB, 2.9, '고리 안 빛 알갱이는 나오려다 다시 안으로 돌아가요', null, { loop: [5, 10.4], slow: .5 }], ['🔍 고리 밖 빛', pA, 2.6, '고리 밖 빛 알갱이는 쏙 빠져나와요', null, { loop: [.5, 4.5], slow: .5 }]],
    5: [['🔍 멀리 도는 행성', p1, 2.4, '멀리 있는 행성은 블랙홀 둘레를 그냥 빙글빙글 돌아요', null, { loop: [1, 6], slow: .5 }], ['🔍 블랙홀', hole, 2.8, '가운데 검은 동그라미가 빛도 못 나오는 블랙홀이에요']],
    0: [['🔍 바뀌는 점선', dashMid, 4.2, '빨간 점선이 휘어서 빨간 고리가 돼요', null, { loop: [2, 6.2], slow: .5 }], ['🔍 고리 안 빛', pB, 2.9, '고리 안 빛 알갱이는 다시 못 나와요', null, { loop: [8, 12.8], slow: .5 }]],
  };
  draw.cam = { 1: [[1.2, 0], [8.6, -1]], 2: [[3.4, 0], [6.9, 1], [9.4, -1]], 3: [[2.4, 0], [6.2, -1], [6.8, 1], [10.2, -1]], 4: [[1.0, 1], [4.4, -1], [5.4, 0], [10.6, -1]], 5: [[1.5, 0], [6, -1], [6.5, 1], [9.8, -1]], 0: [[2.4, 0], [6.2, -1], [8.4, 1], [12.6, -1]] };
  return draw;
};
