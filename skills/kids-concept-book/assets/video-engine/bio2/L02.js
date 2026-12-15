// 2권 2. 5′ 끝과 3′ 끝 — 기차 칸에는 앞뒤가 있어
LESSONS[1] = {
  scene: 'b2_ends', law: '기차 칸에는 앞뒤가 있어', title: '꼬리 고리에 머리를 찰칵',
  cam: [0, 1.0, 6.4], tgt: [0, -.1, 0], fit: 1.2, T: 12,
  story: '지난번엔 글자가 딱 네 가지였지요? 이번엔 기차 칸을 하나씩 이어 볼 거예요.',
  watch: [
    ['칸마다 파란 머리와 주황 꼬리가 있어요. 꼬리에 머리를 걸면 기차가 돼요!', 10],
    ['이어지는 곳을 크게 봐요. 꼬리 고리에 다음 칸 머리가 찰칵!', 9, '🔍 「찰칵 거는 곳」을 누르면 걸리는 순간이 천천히 되풀이돼요'],
    ['머리끼리 만나면? 안 걸려요! 빙글 돌아서 꼬리를 걸어야 해요.', 9.5],
  ],
  q: '기차 칸은 어떻게 이어졌나요?',
  choices: [['🔗', '꼬리에 머리를 걸어요!'], ['🧲', '자석처럼 아무 데나 붙어요!'], ['🧴', '풀로 몽땅 붙여 놨어요!']], answer: 0,
  hint: '파란 머리가 주황 고리에 쏙 걸리는 걸 봤지요?',
  q2: '머리끼리 만나면 왜 안 될까요?',
  choices2: [['🪝', '걸 고리가 없어서!'], ['😠', '머리끼리는 싸워서요!'], ['🏋️', '머리가 너무 무거워서!']], answer2: 0,
  hint2: '고리는 꼬리에만 있어요. 머리끼리는 걸 데가 없어요.',
  kid: '걸 고리가 없어서!',
  name: { term: '5′ 끝과 3′ 끝', what: '기차의 머리 쪽 끝을 5′(오 프라임), 꼬리 쪽 끝을 3′(삼 프라임)이라고 해요. 그래서 DNA 줄에는 방향이 있어요!' },
  habit: '신발은 왼쪽 오른쪽, 앞뒤를 맞춰서 신어요.',
  adult: '어른용 · 뉴클레오타이드는 한 칸의 3′ 탄소 OH와 다음 칸의 5′ 인산이 포스포다이에스터 결합으로 이어진다. 그래서 DNA 가닥은 5′ 끝(인산)과 3′ 끝(OH)이라는 방향성을 가진다.',
};

SCENES.b2_ends = (g) => {
  const S = 1.3, gap = CAR_GAP * S, R = .27 * S;
  const flGeo = new THREE.SphereGeometry(.2, 16, 12);
  const mkFlash = (parent, c = '#fff7ae') => { const m = new THREE.Mesh(flGeo, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false })); parent.add(m); return m; };
  const setFlash = (f, t, a, x, y = 0) => { const k = (t - a) / .5; f.visible = k > 0 && k < 1; if (f.visible) { f.position.set(x, y, 0); f.scale.setScalar(.4 + 1.6 * k); f.material.opacity = .85 * (1 - k); } };
  const pop = (car, t, a) => { const k = clamp((t - a) / .45, 0, 1); car.userData.hook.scale.setScalar(1 + .7 * Math.sin(Math.PI * k)); };

  // ① 큰 움직임 + 요약: 흩어진 칸이 하나씩 이어져 기차가 돼요
  const N = 6, slot = i => (i - (N - 1) / 2) * gap;
  const asm = new THREE.Group(); g.add(asm);
  const acars = [...'GATCAT'].map(ch => { const c = nucCar(ch, { s: S }); asm.add(c); return c; });
  const start = [[-2.6, 1.7, -1], [2.4, 1.9, -.5], [-2.8, -1.7, .3], [2.7, -1.6, -1], [.3, 2.3, -1.5], [-.6, -2.3, .6]];
  const aFl = mkFlash(asm);
  const lH = label('머리 끝', .44, '#7dd3fc'), lT = label('꼬리 끝', .44, '#fdba74');
  lH.position.set(slot(0) - .25, .85, 0); lT.position.set(slot(N - 1) + .25, .85, 0); asm.add(lH, lT);
  const drawAsm = (t, a0, step) => {
    let fl = null;
    acars.forEach(c => { c.userData.head.scale.setScalar(1); c.userData.hook.scale.setScalar(1); });
    acars.forEach((c, i) => {
      const a = a0 + i * step, f = seg(t, a, a + .8), [sx, sy, sz] = start[i];
      c.position.set(lerp(sx, slot(i), f), lerp(sy + .15 * Math.sin(t * 2 + i), 0, f), lerp(sz, 0, f));
      c.rotation.set(0, .7 * Math.sin(t + i) * (1 - f), .5 * Math.sin(t * 1.5 + i) * (1 - f));
      if (i > 0) { pop(acars[i - 1], t, a + .8); if (t > a + .8 && t < a + 1.3) fl = [a + .8, slot(i) - gap / 2]; }
    });
    if (fl) setFlash(aFl, t, fl[0], fl[1]); else aFl.visible = false;
    const done = t > a0 + (N - 1) * step + 1.1;
    lH.visible = lT.visible = done;
    const pk = done ? 1 + .25 * Math.sin(t * 6) : 1;
    acars[0].userData.head.scale.setScalar(pk);
    if (done) acars[N - 1].userData.hook.scale.setScalar(pk);
  };

  // ② 작은 움직임: 꼬리 고리에 머리가 찰칵
  const cl = new THREE.Group(); g.add(cl);
  const c1 = nucCar('G', { s: S }), c2 = nucCar('A', { s: S }), c3 = nucCar('T', { s: S }); cl.add(c1, c2, c3);
  const x1 = -gap, x2 = 0, x3 = gap; c1.position.x = x1;
  const cFl = mkFlash(cl), lClick = label('찰칵!', .5, '#fde047'); cl.add(lClick);
  const drawClick = t => {
    c2.position.x = lerp(3.8, x2, seg(t, .3, 2.3));
    c3.visible = t > 4.0; c3.position.x = lerp(3.8, x3, seg(t, 4.3, 6.3));
    pop(c1, t, 2.3); pop(c2, t, 6.3); c3.userData.hook.scale.setScalar(1);
    if (t < 4) setFlash(cFl, t, 2.3, x1 + gap / 2); else setFlash(cFl, t, 6.3, x2 + gap / 2);
    const on1 = t > 2.3 && t < 3.7, on2 = t > 6.3 && t < 7.7;
    lClick.visible = on1 || on2; lClick.position.set(on1 ? x1 + gap / 2 : x2 + gap / 2, .75, 0);
  };

  // ③ 다른 경우: 머리끼리는 안 걸려요 → 빙글 돌아서 찰칵
  const ww = new THREE.Group(); g.add(ww);
  const wa = nucCar('C', { s: S }), wb = nucCar('G', { s: S }); ww.add(wa, wb);
  const xa = .4; wa.position.x = xa;
  const wFl = mkFlash(ww), wNo = mkFlash(ww, '#fca5a5');
  const lNo = label('안 걸려요!', .46, '#fca5a5'), lSpin = label('빙글!', .46, '#fde047'), lOk = label('찰칵!', .5, '#fde047');
  lNo.position.set(0, .95, 0); lSpin.position.set(-1.5, 1.0, 0); lOk.position.set(0, .95, 0); ww.add(lNo, lSpin, lOk);
  const drawWrong = t => {
    const xb = t < 1.8 ? lerp(-3.6, -.52, seg(t, .2, 1.8)) : t < 3.4 ? lerp(-.52, -.85, seg(t, 1.8, 2.2)) : t < 5.5 ? lerp(-.85, -1.5, seg(t, 3.4, 4)) : lerp(-1.5, -.328, seg(t, 5.6, 7.2));
    const sh = t > 1.8 && t < 2.5 ? .06 * Math.sin(t * 40) : 0;
    wb.position.set(xb + sh, t > 4 && t < 5.4 ? .3 * Math.sin(Math.PI * (t - 4) / 1.4) : 0, 0);
    wb.rotation.set(0, Math.PI * (1 - seg(t, 4, 5.4)), 0);
    setFlash(wNo, t, 1.8, -.06); setFlash(wFl, t, 7.2, .03);
    pop(wb, t, 7.2);
    lNo.visible = t > 1.8 && t < 3.4; lSpin.visible = t > 4 && t < 5.5; lOk.visible = t > 7.2;
  };

  const draw = (t, ph) => {
    asm.visible = ph === 1 || ph === 0; cl.visible = ph === 2; ww.visible = ph === 3;
    if (ph === 1) drawAsm(t, .4, .9);
    if (ph === 0) drawAsm(t, .6, 1.3);
    if (ph === 2) drawClick(t);
    if (ph === 3) drawWrong(t);
  };
  const dir = [.45, 1.35];
  draw.spots = {
    1: [['🔍 머리와 꼬리', acars[0], 1.9, '파란 공이 머리, 주황 고리가 꼬리예요', [.3, 1.35]], ['🔍 찰칵 이어지기', [slot(2) - gap / 2, 0, 0], 1.7, '꼬리 고리에 다음 칸 머리가 걸려요', dir, { loop: [1.9, 3.7], slow: .5 }]],
    2: [['🔍 찰칵 거는 곳', [x1 + gap / 2, 0, 0], 1.5, '주황 꼬리 고리에 파란 머리가 쏙 걸려요', dir, { loop: [1.4, 3.2], slow: .5 }], ['🔍 다음 칸 찰칵', [x2 + gap / 2, 0, 0], 1.5, '또 꼬리에 머리를 찰칵!', dir, { loop: [5.4, 7.2], slow: .5 }]],
    3: [['🔍 머리끼리 쿵', [-.06, 0, 0], 1.6, '머리끼리는 걸 고리가 없어서 안 걸려요', dir, { loop: [.9, 3], slow: .5 }], ['🔍 돌아서 찰칵', [.03, 0, 0], 1.6, '빙글 돌아서 꼬리 고리를 머리에 찰칵!', dir, { loop: [5.8, 8], slow: .5 }]],
    0: [['🔍 찰칵 거는 곳', [slot(3) - gap / 2, 0, 0], 1.6, '꼬리 고리에 머리가 찰칵!', dir, { loop: [4.3, 6.2], slow: .5 }]],
  };
  draw.cam = { 2: [[1.3, 0], [4.0, 1], [7.8, -1]], 3: [[1.0, 0], [3.3, -1], [6.2, 1], [8.6, -1]], 0: [[4.2, 0], [6.8, -1]] };
  return draw;
};
