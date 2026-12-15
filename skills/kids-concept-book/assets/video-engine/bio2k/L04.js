// 7세판 4. 꼬리에만 붙이기 (5′→3′ 합성) — 놀이터 줄서기 → 몸속 블록 기차
// L04~L06 공용 도우미 (이름 충돌 없게 K7B 안에)
const K7B = {
  walk(t, pts) {
    if (t <= pts[0][0]) return { x: pts[0][1], z: pts[0][2], h: null };
    for (let i = 1; i < pts.length; i++) {
      const [ta, xa, za] = pts[i - 1], [tb, xb, zb] = pts[i];
      if (t <= tb) {
        const u = (t - ta) / Math.max(1e-6, tb - ta), dx = xb - xa, dz = zb - za;
        return { x: xa + dx * u, z: za + dz * u, h: Math.hypot(dx, dz) > .01 ? Math.atan2(dx, dz) : null };
      }
    }
    const l = pts[pts.length - 1]; return { x: l[1], z: l[2], h: null };
  },
  place(a, t, pts, face) {
    const w = K7B.walk(t, pts); a.position.set(w.x, 0, w.z); a.rotation.y = w.h ?? face;
    waddle(a, t, w.h !== null ? 1 : .12); return w;
  },
  room(g, y = .4) {
    const wall = mesh(new THREE.CircleGeometry(3.9, 48), '#fce7f3', 0, y, -1.7);
    const rim = mesh(new THREE.TorusGeometry(3.9, .08, 8, 64), '#f9a8d4', 0, y, -1.7);
    g.add(wall, rim);
    for (let i = 0; i < 7; i++) g.add(ball(.1 + .04 * (i % 3), '#fbcfe8', -3 + i, y + 2.6 * Math.sin(i * 1.7), -1.6));
  },
  flash(c = '#fde047') { const f = ball(.2, emat(c, 1)); f.material.transparent = true; f.visible = false; return f; },
  pop(f, t, t0, pos) {
    const a = t - t0; f.visible = a >= 0 && a < .45;
    if (f.visible) { f.position.copy(pos); f.scale.setScalar(1 + 2.5 * a); f.material.opacity = 1 - a / .45; }
  },
  naming: () => typeof mode !== 'undefined' && mode === 'name',
};

LESSONS[3] = {
  scene: 'k7_tailOnly', law: '줄 맨 뒤에 서요', title: '새 친구는 맨 뒤에!',
  cam: [0, 1.9, 6.6], tgt: [0, .65, 0], fit: 1.2, T: 24.5,
  story: '지난번엔 두 줄이 마주 봐야 쏙 맞았지요? 오늘은 놀이터 미끄럼틀 앞에서 줄을 서요.',
  watch: [
    ['미끄럼틀 줄에 바둑이가 왔어요. 앞에 끼려다가 "맨 뒤에 서요!" 듣고 맨 뒤로 가요.', 12],
    ['새 친구가 서는 곳을 크게 봐요. 앞에는 안 되고, 주황 화살표가 있는 맨 뒤에만 쏙!', 12, '🔍 「맨 뒤에 쏙」을 누르면 줄 끝에 서는 순간이 천천히 되풀이돼요'],
    ['친구들 줄이 블록 기차로 바뀌어요! 맨 앞은 파란 머리, 맨 뒤는 주황 꼬리. 나비도 꼬리에 찰칵!', 12, '🔍 「바뀌는 순간」을 누르면 친구들이 기차 칸으로 바뀌는 게 천천히 되풀이돼요'],
    ['몸속에서도 똑같아요! 새 블록은 기차 주황 꼬리 고리에만 찰칵 붙어요.', 12.5, '🔍 「꼬리에 찰칵」을 누르면 붙는 순간이 천천히 되풀이돼요'],
  ],
  q: '바둑이는 줄 어디에 섰나요?',
  choices: [['🔚', '맨 뒤에 섰어요!'], ['🔝', '맨 앞에 끼었어요!'], ['🐻', '보리 옆에 붙었어요!']], answer: 0,
  hint: '바둑이가 앞에 끼려다가 무슨 말을 들었지요? 주황 화살표가 어디 있었나요?',
  q2: '새 블록은 기차 어디에 찰칵 붙나요?',
  choices2: [['🧡', '주황 꼬리 고리에!'], ['🔵', '파란 머리 자석 쪽에!'], ['🎲', '아무 데나 막 붙어요!']], answer2: 0,
  hint2: '줄 맨 뒤 주황 화살표가 주황 꼬리 고리로 바뀌었지요? 새 블록은 거기에만 찰칵!',
  kid: '주황 꼬리 고리에 찰칵!',
  name: { kid: '꼬리에만 붙이기', term: '5′→3′ 합성', what: '새 블록은 기차 꼬리에만 붙어요. 줄 맨 뒤에 서는 것처럼! 그래서 새 기차는 한쪽으로만 길어져요.' },
  habit: '줄을 설 때는 맨 뒤에 서요. 새치기는 안 돼요!',
  adult: '어른용 · 5′→3′ 합성: DNA 중합효소는 자라는 가닥의 3′-OH 끝에만 새 뉴클레오타이드를 붙인다(5′ 인산과 인산다이에스터 결합). 그래서 새 가닥은 늘 5′→3′ 방향으로만 자라고, 주형 가닥과는 반대 방향(역평행)이다. 비유: 줄 맨 뒤 주황 화살표 = 3′ 끝(주황 고리), 줄 맨 앞(미끄럼틀 쪽) 파란 표시 = 5′ 끝(파란 자석).',
};

SCENES.k7_tailOnly = (g) => {
  const S = new THREE.Group(), M = new THREE.Group(), B = new THREE.Group(); g.add(S, M, B);
  const ORANGE = '#f97316', BLUE = '#3b82f6';

  // ── 놀이터: 미끄럼틀 줄 (미끄럼틀이 왼쪽 = 줄 맨 앞, 오른쪽 = 맨 뒤 · 몸속 기차와 같은 방향) ──
  S.add(floor(8.4, 4.0, '#d9f99d'));
  for (const z of [-.38, .38]) S.add(box(.1, 1.55, .1, '#64748b', -1.75, .78, z));
  for (let k = 0; k < 4; k++) S.add(box(.08, .06, .76, '#94a3b8', -1.75, .3 + k * .36, 0));
  S.add(box(.5, .08, .8, '#38bdf8', -2.0, 1.55, 0));
  const chute = box(1.75, .08, .72, ORANGE, -2.75, .85, 0); chute.rotation.z = .82; S.add(chute);
  const frontMark = cyl(.28, .28, .04, BLUE, -1.0, .03, .75); S.add(frontMark); // 줄 맨 앞 파란 표시
  const P = {
    bori: animal('bear', '#c68642', .95), duri: animal('rabbit', '#f5f5f4', .95), ggul: animal('pig', '#f9a8d4', .95),
    bad: animal('dog', '#e7c08a', .95), nabi: animal('cat', '#fbbf24', .95),
  };
  Object.values(P).forEach(a => S.add(a));
  const LINE = [[P.bori, -1.0], [P.duri, 0], [P.ggul, 1.0]];
  const BADP = [[0, -3.6, 1.7], [1.0, -3.6, 1.7], [2.6, -1.55, .85], [4.2, -1.55, .85], [5.0, -1.1, 1.35], [7.0, 1.9, 1.35], [7.6, 2.0, 0]];
  const NABIP = [[0, 4.4, 0], [8.4, 4.4, 0], [10.4, 3.0, 0]];
  const say1 = label('맨 뒤에 서요!', .42, '#fde047'); say1.position.set(-1.0, 2.0, 0);
  const say2 = label('맨 뒤에 쏙!', .44, '#fde047');
  const here = arrow(.7, ORANGE); here.position.set(2.0, 2.35, 0);
  S.add(say1, say2, here);
  const FACE = -Math.PI / 2;
  const story = (t, ph) => {
    const nm = K7B.naming();
    LINE.forEach(([a, x], i) => {
      a.position.set(x, 0, 0); a.rotation.y = FACE; waddle(a, t + i, .12);
      a.userData.head.rotation.y = 0; a.userData.armR.rotation.z = 0;
    });
    K7B.place(P.bad, t, BADP, FACE);
    if (t > 7.6 && t < 8.1) P.bad.position.y = .3 * Math.sin((t - 7.6) / .5 * Math.PI);
    const scold = t > 2.6 && t < 4.3;
    P.bad.userData.head.rotation.y = scold ? .45 * Math.sin((t - 2.6) * 11) : 0;
    if (scold) { P.bori.userData.head.rotation.y = .8; P.bori.userData.armR.rotation.z = 2.3; }
    P.nabi.visible = t > 8.3; K7B.place(P.nabi, t, NABIP, FACE);
    say1.visible = scold && !nm;
    const lift = ph !== 1;
    say2.visible = t > 7.6 && t < 10.8 && !nm; say2.position.set(2.0, lift ? 2.95 : 2.0, 0);
    here.visible = t > 4.6 && t < 11.5 && !nm; here.scale.setScalar(pulse(t));
    frontMark.scale.setScalar(1 + .1 * Math.sin(t * 4));
  };

  // ── 다리: 친구들 줄 → 블록 기차 (같은 방향, 주황 화살표 = 주황 꼬리 고리) ──
  M.add(floor(8.4, 4.0, '#d9f99d'));
  const mFloor = M.children[0];
  const mA = [animal('bear', '#c68642', .95), animal('rabbit', '#f5f5f4', .95), animal('pig', '#f9a8d4', .95), animal('dog', '#e7c08a', .95)];
  const mX0 = [-1.0, 0, 1.0, 2.0];
  mA.forEach((a, i) => { a.position.set(mX0[i], 0, 0); a.rotation.y = FACE; M.add(a); });
  const mNabi = animal('cat', '#fbbf24', .95); M.add(mNabi);
  const MSQ = 'ATGCT', TX = i => -1.28 + i * TOY_GAP * 1.1;
  const mCars = [...MSQ].map(b => { const c = toyCar(b, { s: 1.1 }); M.add(c); return c; });
  const mArrow = arrow(.7, ORANGE); M.add(mArrow);
  const mFront = cyl(.28, .28, .04, BLUE, -1.0, .03, .75); M.add(mFront);
  const mRoom = mesh(new THREE.CircleGeometry(3.9, 48), '#fce7f3', 0, .4, -1.7); M.add(mRoom);
  const lHead = label('맨 앞 = 파란 머리', .38, '#bfdbfe'), lTail = label('맨 뒤 = 주황 꼬리', .38, '#fed7aa'), lClick = label('꼬리에 찰칵!', .44, '#fde047');
  M.add(lHead, lTail, lClick);
  const mFl = K7B.flash(); M.add(mFl);
  const bridge = (t) => {
    const nm = K7B.naming(), m = seg(t, 2.6, 4.8);   // 친구 → 기차 칸
    setOpacity(mFloor, 1 - m); mFloor.visible = m < .98;
    mRoom.visible = m > .01; setOpacity(mRoom, m);
    mA.forEach((a, i) => {
      a.visible = m < .98; setOpacity(a, 1 - m); a.scale.setScalar(1 - .5 * m); waddle(a, t + i, .12);
      const c = mCars[i]; c.visible = m > .02; setOpacity(c, m);
      c.position.set(lerp(mX0[i], TX(i), seg(t, 4.2, 5.6)), lerp(.9, .55, m), 0);
    });
    // 맨 앞 파란 표시 → 첫 칸 파란 머리 / 맨 뒤 주황 화살표 → 마지막 칸 주황 꼬리
    mFront.visible = m < .98; setOpacity(mFront, 1 - m);
    const tailP = V(TX(3) + .34 * 1.1, .55, 0);
    mArrow.visible = t < 6.4; mArrow.position.copy(V(2.0, 2.35, 0).lerp(tailP.clone().add(V(0, .9, 0)), seg(t, 4.4, 5.8))); mArrow.scale.setScalar(pulse(t));
    mCars[3].userData.hook.scale.setScalar(t > 5.6 && t < 9 ? 1 + .45 * Math.abs(Math.sin(t * 5)) : 1);
    mCars[0].userData.head.scale.setScalar(t > 5.6 && t < 7.4 ? 1 + .35 * Math.abs(Math.sin(t * 5)) : 1);
    // 나비가 와서 → 새 칸이 되어 꼬리에 찰칵
    const w = K7B.walk(t, [[0, 4.4, 0], [6.0, 4.4, 0], [7.4, 3.0, 0]]);
    mNabi.visible = t > 5.9 && t < 8.4; mNabi.position.set(w.x, 0, w.z); mNabi.rotation.y = FACE; waddle(mNabi, t, w.h !== null ? 1 : .12);
    const n = seg(t, 7.6, 8.4); setOpacity(mNabi, 1 - n); mNabi.scale.setScalar(1 - .5 * n);
    const c4 = mCars[4], j = seg(t, 8.2, 9.0); c4.visible = t > 7.6; setOpacity(c4, seg(t, 7.6, 8.2));
    c4.position.set(lerp(3.0, TX(4), j), lerp(1.1, .55, j) + .3 * Math.sin(Math.PI * j), 0);
    K7B.pop(mFl, t, 9.0, tailP.clone().add(V(.02, 0, .15)));
    lHead.visible = t > 5.4 && t < 7.6 && !nm; lHead.position.set(TX(0) - .4, 1.6, 0);
    lTail.visible = t > 5.4 && t < 7.6 && !nm; lTail.position.set(TX(3) + .4, 2.15, 0);
    lClick.visible = t > 9.0 && !nm; lClick.position.set(TX(4), 1.6, 0);
  };

  // ── 몸속: 블록 기차 ──
  K7B.room(B);
  const roomL = label('몸속 세포 방', .36, '#be185d'); roomL.position.set(-2.2, 2.85, -1.6); B.add(roomL);
  const tpl = toyStrand('TACGGAT', { y: -.25, flip: true }); B.add(tpl.group);
  const X = tpl.x, Y = .5, NEW = 'ATGCCTA', TA = [0, 1.5, 2.9, 4.3, 5.7, 7.1, 8.5];
  const cars = [...NEW].map((c, i) => { const k = toyCar(c, { face: i === 0 }); B.add(k); return k; });
  const pal = critter(.42, '#f472b6', { eyeY: .45 }); B.add(pal);
  const clickL = label('찰칵!', .44, '#fde047'), noL = label('머리엔 안 붙어요', .36, '#fecaca');
  noL.position.set(X(0) - .3, 1.75, 0); B.add(clickL, noL);
  const fl = K7B.flash(), fl2 = K7B.flash('#ef4444'); B.add(fl, fl2);
  const stray = toyCar('G'); B.add(stray);
  const dir = arrow(1, ORANGE); dir.rotation.z = Math.PI / 2; B.add(dir);
  const body = (t) => {
    const nm = K7B.naming();
    roomL.visible = !nm;
    let tail = 0;
    cars.forEach((c, i) => {
      if (i === 0) { c.position.set(X(0), Y, 0); c.visible = true; return; }
      const ta = TA[i], k = seg(t, ta - 1, ta);
      c.visible = t > ta - 1;
      c.position.set(lerp(X(i) + .8, X(i), k), lerp(Y + 1.7, Y, k) + .3 * Math.sin(Math.PI * k), lerp(.9, 0, k));
      c.rotation.z = .5 * (1 - k);
      if (t >= ta) tail = i;
    });
    const prog = tail < 6 ? tail + seg(t, TA[tail + 1] - 1, TA[tail + 1]) : 6;
    cars.forEach((c, i) => c.userData.hook.scale.setScalar(i === tail && t < 9.2 ? 1 + .4 * Math.abs(Math.sin(t * 5)) : 1));
    let last = 0; for (let i = 1; i < 7; i++) if (t >= TA[i]) last = i;
    if (last > 0) K7B.pop(fl, t, TA[last], V(X(last) - .32, Y, .15)); else fl.visible = false;
    clickL.visible = last > 0 && t - TA[last] < .9 && !nm;
    if (clickL.visible) clickL.position.set(X(last) - .32, Y + 1.05, 0);
    pal.position.set(X(0) + .75 + .64 * prog, Y + .55, -.55); wobble(pal, t, 1);
    dir.visible = t < 9.2 && !nm; dir.position.set(X(0) - .2 + .64 * prog, Y + 1.5, 0); dir.scale.setScalar(.8 + .1 * Math.sin(t * 6));
    stray.visible = t > 9.4 && t < 11.3;
    const a = seg(t, 9.4, 10.2), b = seg(t, 10.3, 11.2);
    stray.position.set(lerp(lerp(X(0) - 2.3, X(0) - .72, a), X(0) - 2.8, b), lerp(lerp(Y + 1.4, Y, a), Y + 1.9, b), lerp(lerp(.8, 0, a), .9, b));
    stray.rotation.z = t > 10.2 ? .5 * Math.sin((t - 10.2) * 18) * (1 - b) : 0;
    K7B.pop(fl2, t, 10.2, V(X(0) - .4, Y, .15));
    noL.visible = t > 10.2 && t < 11.9 && !nm;
  };

  const draw = (t, ph) => {
    const which = ph === 0 ? (t < 12 ? 'M' : 'B') : ph <= 2 ? 'S' : ph === 3 ? 'M' : 'B';
    S.visible = which === 'S'; M.visible = which === 'M'; B.visible = which === 'B';
    if (which === 'S') story(t, ph); else if (which === 'M') bridge(t); else body(ph === 0 ? t - 12 : t);
  };
  const front = ['🔍 맨 앞', [-1.3, .8, .5], 3.0, '앞에 끼면 안 돼요. "맨 뒤에 서요!"', null, { loop: [2.4, 4.4], slow: .5 }];
  const back = ['🔍 맨 뒤에 쏙', [1.6, .8, .3], 3.0, '새 친구는 주황 화살표가 있는 줄 맨 뒤에 서요', null, { loop: [6.6, 8.6], slow: .5 }];
  const morphS = ['🔍 바뀌는 순간', [.4, .7, 0], 4.2, '친구들이 기차 칸으로! 주황 화살표가 주황 꼬리 고리가 돼요', null, { loop: [2.4, 6.2], slow: .5 }];
  const bTail = ['🔍 나비 찰칵', [TX(3) + .6, .6, 0], 3.0, '새 칸은 주황 꼬리 고리에 찰칵!', null, { loop: [7.4, 9.8], slow: .5 }];
  const tailS = ['🔍 꼬리에 찰칵', [X(2) + .32, Y + .2, 0], 3.2, '새 블록은 주황 꼬리 고리에만 찰칵 붙어요', null, { loop: [3.3, 4.6], slow: .5 }];
  const headS = ['🔍 머리 쪽', [X(0) - .6, Y + .2, 0], 3.2, '파란 머리 쪽에는 안 붙고 톡 튕겨요', null, { loop: [9.5, 11.3], slow: .5 }];
  draw.spots = {
    1: [back, front],
    2: [front, back],
    3: [morphS, bTail],
    4: [tailS, headS],
    0: [morphS, bTail, ['🔍 몸속 찰칵', tailS[1], 3.2, tailS[3], null, { loop: [15.3, 16.6], slow: .5 }]],
  };
  draw.cam = {
    2: [[2.4, 0], [4.6, -1], [6.6, 1], [9.4, -1]],
    3: [[3.0, 0], [6.6, -1], [7.6, 1], [10.6, -1]],
    4: [[3.3, 0], [5.0, -1], [9.5, 1], [11.6, -1]],
    0: [[3.0, 0], [6.6, -1], [7.6, 1], [10.4, -1], [15.3, 2], [17.2, -1]],
  };
  return draw;
};
