// 4권 9편 · LED (전자가 계단을 내려오는 전구)
LESSONS[8] = {
  scene: 'q4_led', law: '전자가 내려오면 빛나요', title: '미끄럼틀과 작은 전구',
  cam: [0, 2.3, 8], tgt: [0, 1.6, 0], fit: 1.15, T: 14,
  story: '지난번엔 거울 사이를 오가며 줄 맞춘 빛이 생겼지요? 2권에서 전자가 계단을 콩 내려오면 빛이 뿅 나왔던 것도 기억나요? 오늘은 놀이터 미끄럼틀에서 시작해요.',
  watch: [
    ['보리가 2층 미끄럼틀 파란 높은 칸에서 보라 낮은 칸으로 슝 내려와요. 콩!', 10],
    ['미끄럼틀이 작은 전구 속 두 층으로 바뀌어요. 파란 위층은 전자 길, 보라 아래층은 빈자리예요.', 12, '🔍 「바뀌는 보리」를 누르면 보리가 하늘색 전자로 바뀌는 순간을 천천히 봐요!'],
    ['하늘색 전자가 위층에서 아래층 빈자리로 콩! 내려오면서 빛 알갱이가 뿅 나와요.', 11],
    ['두 층 사이가 낮으면 빨간 빛, 높으면 파란 빛이 나와요.', 12],
    ['신호등과 전광판도 이 작은 전구로 반짝여요!', 10],
  ],
  q: '보리는 미끄럼틀 어디에서 내려왔나요?',
  choices: [['⬇️', '높은 칸에서 콩!'], ['⬆️', '낮은 칸에서 위로 슝!'], ['↔️', '옆으로만 데굴데굴!']], answer: 0,
  hint: '보리는 파란 높은 칸에서 보라 낮은 칸으로 내려왔어요.',
  q2: '하늘색 전자가 보라 아래층으로 콩 내려오면?',
  choices2: [['✨', '빛 알갱이가 뿅!'], ['💨', '전자가 그냥 사라져요!'], ['🔼', '위층으로 다시 올라가요!']], answer2: 0,
  hint2: '전자가 아래층 빈자리에 콩 앉을 때 무엇이 나왔는지 다시 볼까요?',
  kid: '전자가 콩 내려오면 빛이 뿅!',
  name: { term: 'LED', kid: '전자가 계단을 내려오는 전구', what: '전자가 위층에서 아래층 빈자리로 콩 내려오며 빛 알갱이를 내는 작은 전구예요. 두 층 사이 높이에 따라 빛 색이 달라요!' },
  habit: '안 쓰는 불은 꺼요. 전기를 아낄 수 있어요!',
  adult: {
    core: 'LED(발광 다이오드): 반도체 p-n 접합에서 전도띠의 전자가 원자가띠의 빈자리(정공)로 떨어지며, 띠간격만큼의 에너지를 빛 알갱이(광자) 하나로 내는 소자.',
    cond: ['띠간격이 작으면 빨강, 크면 파랑·보라 빛이 나온다(예: 빨강 AlGaInP 계열, 파랑 InGaN).', '전압을 걸어 전자와 정공을 접합부로 계속 밀어 넣어야 빛난다. 전류는 한쪽 방향으로만 흐른다(다이오드).', '흰 LED는 보통 파란 LED에 노란 형광체를 씌워 만든다.'],
    life: '2014년 노벨 물리학상(아카사키 이사무, 아마노 히로시, 나카무라 슈지)은 밝은 파란 LED를 만든 공로다. 파란 LED 덕분에 흰 LED 조명이 가능해졌고, 백열전구보다 전기를 훨씬 적게 쓴다.',
    map: '미끄럼틀 파란 높은 칸 = 전도띠(전자 길), 보라 낮은 칸 = 원자가띠의 빈자리(정공), 보리 = 하늘색 전자, 두 층 사이 높이 = 띠간격, 노란·빨간·파란 알갱이 = 광자',
    more: '2권 5편 양자 도약과 같은 원리로, 빛 알갱이 하나의 에너지 E = hf가 띠간격과 같다. 백열전구는 필라멘트를 뜨겁게 달궈 빛을 내므로 대부분의 에너지가 열로 버려진다.',
  },
};

SCENES.q4_led = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const fade = (o, k) => { o.visible = k > .01; if (o.visible) setOpacity(o, Math.min(1, k)); };
  const BLUE = '#60a5fa', LILAC = '#c4b5fd', CY = '#38bdf8', Y = '#fde047', RED = '#ef4444', BL = '#3b82f6';
  const C_DAY = new THREE.Color(BOOK.sceneBg), C_IN = new THREE.Color('#1e293b'), C_TMP = new THREE.Color();

  // ── 작은 전구 속 두 층 만들기 ──
  const makeLED = (cx, w, yUp, yLo, n, pc) => {
    const grp = new THREE.Group(); g.add(grp);
    const up = box(w, .3, 1.4, BLUE, cx, yUp, 0), lo = box(w, .3, 1.4, LILAC, cx, yLo, 0);
    grp.add(up, lo);
    const xs = Array.from({ length: n }, (_, i) => cx + (i - (n - 1) / 2) * (w / n));
    const holes = xs.map(x => { const h = cyl(.18, .18, .04, '#312e81', x, yLo + .17, 0); grp.add(h); return h; });
    const els = xs.map(x => { const e = critter(.2, CY); e.position.set(x, yUp + .35, 0); grp.add(e); return e; });
    const phs = xs.map(() => { const p = ball(.14, emat(pc, 1)); p.visible = false; grp.add(p); return p; });
    const run = (t, t0, per) => {
      let last = -1;
      xs.forEach((x, i) => {
        const td = t0 + i * per, e = els[i], f = clamp((t - td) / .55, 0, 1);
        e.position.set(x, lerp(yUp + .35, yLo + .35, f * f), 0);
        wobble(e, t + i, f > 0 && f < 1 ? 2 : .4);
        holes[i].visible = f < .98;
        const ph = phs[i], a = clamp((t - td - .55) / 1.5, 0, 1);
        ph.visible = a > 0 && a < 1;
        if (ph.visible) { ph.position.set(x + .4 * a, yLo + .4 + 1.7 * a, .3 + 1.6 * a); ph.scale.setScalar(1 + .7 * Math.sin(a * Math.PI)); last = i; }
      });
      return last;
    };
    return { grp, up, lo, xs, holes, els, phs, run };
  };

  // ── 놀이터 (장면 1) ──
  const play = new THREE.Group(); g.add(play);
  play.add(floor(11, 5, '#fde7c4'));
  const slide = box(3.58, .08, 1.0, '#fb923c', -.2, 1.68, 0); slide.rotation.z = Math.atan2(-1.6, 3.2); play.add(slide);
  for (const z of [-.45, .45]) play.add(cyl(.05, .05, 2.4, '#94a3b8', -3.45, 1.2, z));
  for (let k = 0; k < 5; k++) play.add(cyl(.035, .035, .9, '#94a3b8', -3.45, .35 + k * .45, 0).rotateX(Math.PI / 2));
  for (const [x, h] of [[-3.3, 2.4], [-1.9, 2.4], [1.5, .8], [2.9, .8]]) for (const z of [-.6, .6]) play.add(cyl(.06, .06, h, '#94a3b8', x, h / 2, z));

  // 큰 LED (높은 칸·낮은 칸이 그대로 위층·아래층이 돼요)
  const L = makeLED(0, 5.6, 2.4, .8, 4, Y);
  const shell = new THREE.Group(); g.add(shell);
  const dome = mesh(new THREE.SphereGeometry(1, 32, 16), tmat('#e0f2fe', .22), 0, 1.6, 0); dome.scale.set(3.55, 1.9, 1.3); shell.add(dome);
  for (const x of [-.9, .9]) shell.add(cyl(.07, .07, 1.3, '#94a3b8', x, -.1, 0));
  const fadeShell = k => { shell.visible = k > .01; if (shell.visible) { setOpacity(shell, k); dome.material.opacity = .22 * k; } };

  const bori = animal('bear', '#c68642', .75); g.add(bori);
  const lHi = label('● 높은 칸', .4, '#93c5fd'), lLo = label('● 낮은 칸', .4, '#c4b5fd'), lPop = label('뿅!', .5, '#fde047'), lKong = label('콩!', .5, '#fde047'), lShoong = label('슝!', .5, '#fde047');
  const lUp2 = label('● 위층 = 전자 길', .38, '#93c5fd'), lLo2 = label('● 아래층 = 빈자리', .38, '#c4b5fd');
  g.add(lHi, lLo, lPop, lUp2, lLo2, lKong, lShoong);

  // ── 빨강·파랑 비교 (장면 4) ──
  const LR = makeLED(-2.0, 2.6, 1.3, .8, 2, RED), LB = makeLED(2.0, 2.6, 2.6, .8, 2, BL);
  const aR = arrow(.5, RED, .05); aR.position.set(-2.0, 1.15, .75); LR.grp.add(aR);
  const aB = arrow(1.8, BL, .05); aB.position.set(2.0, 2.45, .75); LB.grp.add(aB);
  const lR = label('낮으면 빨강', .4, '#fca5a5'), lB = label('높으면 파랑', .4, '#93c5fd');
  lR.position.set(-2.0, 2.2, 0); lB.position.set(2.0, 3.5, 0); LR.grp.add(lR); LB.grp.add(lB);

  // ── 신호등과 전광판 (장면 5) ──
  const street = new THREE.Group(); g.add(street);
  street.add(floor(11, 5, '#cbd5e1'));
  for (let k = 0; k < 5; k++) street.add(box(.35, .02, 1.6, '#ffffff', -.6 + k * .6, .01, 1));
  street.add(cyl(.08, .08, 2.6, '#475569', 2.6, 1.3, -.3), box(.8, 2.1, .45, '#1f2937', 2.6, 3.3, -.3));
  const lampCols = ['#ef4444', '#f59e0b', '#22c55e'];
  const lamps = lampCols.map((c, i) => { const m = cyl(.27, .27, .08, c, 2.6, 4.0 - i * .68, -.05); m.rotation.x = Math.PI / 2; m.material = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0 }); street.add(m); return m; });
  const board = new THREE.Group(); board.position.set(-1.9, 2.9, -.4); street.add(board);
  board.add(box(2.6, 1.5, .15, '#111827', 0, 0, 0));
  const dots = []; for (let c = 0; c < 9; c++) for (let r = 0; r < 5; r++) { const d = ball(.08, '#7f1d1d', -1.05 + c * .26, -.52 + r * .26, .1); d.material = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 0 }); board.add(d); dots.push([d, c, r]); }
  street.add(cyl(.06, .06, 2.2, '#475569', -1.9, 1.1, -.45));
  const bori2 = animal('bear', '#c68642', .8); street.add(bori2);
  const lGo = label('작은 전구가 반짝!', .42, '#fde047'); lGo.position.set(0, 4.5, 0); street.add(lGo);
  const ARROW = ['000010000', '000011000', '111111100', '000011000', '000010000']; // 전광판 화살표

  // ── 상태 ──
  const setMorph = (k, t) => {
    ctx.bg(C_TMP.copy(C_DAY).lerp(C_IN, k));
    fade(play, 1 - k);
    L.grp.visible = true;
    L.up.position.x = lerp(-2.6, 0, k); L.up.scale.x = lerp(1.6 / 5.6, 1, k);
    L.lo.position.x = lerp(2.2, 0, k); L.lo.scale.x = lerp(1.6 / 5.6, 1, k);
    setOpacity(L.up, 1); setOpacity(L.lo, 1);
    fadeShell(clamp((k - .6) / .4, 0, 1));
    L.holes.forEach(h => { const s = clamp((k - .5) * 4, 0, 1); h.visible = s > .01; h.scale.setScalar(Math.max(.01, s)); });
    L.els.forEach((e, i) => { e.position.set(L.xs[i], 2.75, 0); fade(e, i === 0 ? k : clamp((k - .5) * 2, 0, 1)); wobble(e, t + i, .4); });
    L.phs.forEach(p => p.visible = false);
  };
  const ledOn = (t, t0, per) => {
    ctx.bg(C_IN); play.visible = false; fadeShell(1); L.grp.visible = true;
    L.up.position.x = 0; L.up.scale.x = 1; L.lo.position.x = 0; L.lo.scale.x = 1;
    L.els.forEach(e => fade(e, 1)); L.holes.forEach(h => h.scale.setScalar(1));
    return L.run(t, t0, per);
  };
  const morphScene = (t, k) => {
    setMorph(k, t);
    fade(bori, 1 - k); bori.position.set(-2.1, 2.55, 0); bori.rotation.set(0, 0, 0);
    bori.userData.armR.rotation.z = -1 - .4 * Math.sin(t * 6);
    lHi.visible = k < .4; lLo.visible = k < .4; lHi.position.set(-2.6, 3.7, 0); lLo.position.set(2.2, 1.9, 0);
    lUp2.visible = lLo2.visible = k > .7; lUp2.position.set(-.8, 3.85, 0); lLo2.position.set(.8, -.2, .8);
  };

  const draw = (t, ph) => {
    hideAll(lHi, lLo, lPop, lUp2, lLo2, lKong, lShoong);
    LR.grp.visible = LB.grp.visible = street.visible = false;
    play.visible = true; shell.visible = false; bori.visible = false; L.grp.visible = true;
    if (ph === 1) {
      setMorph(0, t); bori.visible = true; setOpacity(bori, 1);
      L.els.forEach(e => e.visible = false); L.holes.forEach(h => h.visible = false);
      const arm = bori.userData.armR;
      if (t < 2) { bori.position.set(-2.1, 2.55, 0); bori.rotation.set(0, 0, 0); arm.rotation.z = -1 - .4 * Math.sin(t * 6); }
      else if (t < 4) { const f = ease((t - 2) / 2); bori.position.set(lerp(-1.8, 1.4, f), lerp(2.6, .97, f), 0); bori.rotation.set(0, 0, -.46); arm.rotation.z = -2.4; lShoong.visible = true; lShoong.position.copy(bori.position).add(V(0, 1.3, 0)); }
      else { const h = t < 4.6 ? Math.sin((t - 4) / .6 * Math.PI) * .35 : 0; bori.position.set(1.9, .95 + h, 0); bori.rotation.set(0, 0, 0); arm.rotation.z = -1.5; }
      lHi.visible = lLo.visible = true; lHi.position.set(-2.6, 3.7, 0); lLo.position.set(2.2, 1.9, 0);
      if (t >= 4 && t < 6.5) { lKong.visible = true; lKong.position.set(1.9, 2.2, 0); }
    } else if (ph === 2) {
      morphScene(t, seg(t, 1.5, 5));
    } else if (ph === 3) {
      const i = ledOn(t, 1, 2.2);
      if (i >= 0) { lPop.visible = true; lPop.position.copy(L.phs[i].position).add(V(0, .5, 0)); }
    } else if (ph === 4) {
      ctx.bg(C_IN); play.visible = false; L.grp.visible = false;
      LR.grp.visible = LB.grp.visible = true;
      const tt = t % 6;
      LR.run(tt, 1, 2.6); LB.run(tt, 2.2, 2.6);
    } else if (ph === 5) {
      ctx.bg(C_DAY); play.visible = false; L.grp.visible = false; street.visible = true;
      const on = t < 4 ? 0 : t < 5 ? 1 : 2;
      lamps.forEach((m, i) => { m.material.emissiveIntensity = i === on ? 1.4 : 0; m.material.color.set(i === on ? lampCols[i] : '#334155'); });
      const sh = Math.floor(t * 3) % 9;
      dots.forEach(([d, c, r]) => { const lit = ARROW[4 - r][(c - sh + 9) % 9] === '1'; d.material.emissiveIntensity = lit ? 1.3 : 0; d.material.color.set(lit ? '#ef4444' : '#3f1d1d'); });
      const w = seg(t, 5.4, 9);
      bori2.position.set(lerp(-1.4, 1.4, w), 0, 1 + .0); bori2.rotation.y = w > 0 && w < 1 ? Math.PI / 2 : 0;
      if (w > 0 && w < 1) waddle(bori2, t, 1); else { bori2.userData.body.rotation.z = 0; bori2.userData.body.position.y = 0; }
      lGo.visible = !naming();
    } else { // ph 0: 바뀌는 장면 → 콩! 뿅!
      if (t < 7.5) morphScene(t, seg(t, 1, 4.5));
      else { const i = ledOn(t - 7.5, .8, 1.4); if (i >= 0) { lPop.visible = true; lPop.position.copy(L.phs[i].position).add(V(0, .5, 0)); } }
    }
    if (naming()) hideAll(lHi, lLo, lPop, lUp2, lLo2, lKong, lShoong);
  };
  const ledPt = (x, y) => () => g.localToWorld(V(x, y, 0));
  draw.spots = {
    1: [['🔍 슝 미끄럼틀', [-.2, 1.8, 0], 3.6, '보리가 높은 칸에서 낮은 칸으로 슝!', null, { loop: [1.8, 4.8], slow: .5 }], ['🔍 높은 칸', [-2.6, 2.6, 0], 3]],
    2: [['🔍 바뀌는 보리', L.els[0], 2.6, '보리가 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [1.5, 5], slow: .5 }], ['🔍 두 층', [0, 1.6, 0], 5, '파란 위층은 전자 길, 보라 아래층은 빈자리예요']],
    3: [['🔍 콩! 뿅!', ledPt(-2.1, 1.5), 2.8, '전자가 아래층 빈자리로 콩 내려오며 빛이 뿅!', null, { loop: [.8, 3], slow: .5 }], ['🔍 다음 전자', ledPt(-.7, 1.6), 2.8, '또 콩! 또 뿅!', null, { loop: [3, 5.2], slow: .5 }]],
    4: [['🔍 빨간 빛', [-2.0, 1.3, 0], 2.8, '두 층 사이가 낮으면 빨간 빛!', null, { loop: [.8, 3], slow: .5 }], ['🔍 파란 빛', [2.0, 1.9, 0], 3.4, '두 층 사이가 높으면 파란 빛!', null, { loop: [2, 4.2], slow: .5 }]],
    5: [['🔍 반짝 신호등', lamps[2], 2.4, '초록 LED가 반짝!', null, { loop: [4.5, 6.5], slow: .5 }], ['🔍 전광판', board, 2.8, '작은 LED가 줄줄이 반짝!']],
    0: [['🔍 바뀌는 보리', L.els[0], 2.6, '보리가 하늘색 전자로 바뀌어요', null, { loop: [1, 4.5], slow: .5 }], ['🔍 콩! 뿅!', ledPt(-2.1, 1.5), 2.8, '전자가 콩 내려오며 빛이 뿅!', null, { loop: [8.2, 10.2], slow: .5 }]],
  };
  draw.cam = {
    2: [[1.5, 0], [6, -1]],
    3: [[.9, 0], [3.1, 1], [5.4, -1]],
    4: [[.7, 0], [2.0, 1], [3.6, -1]],
    5: [[4.4, 0], [7, -1]],
    0: [[1.2, 0], [5, -1], [8.3, 1], [10.5, -1]],
  };
  return draw;
};
