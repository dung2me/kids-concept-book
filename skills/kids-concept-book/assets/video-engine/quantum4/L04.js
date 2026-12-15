// 양자물리 4권 4. 측정 — "보면 정해져요"
//  ① 두리의 까꿍 상자: 닫혀 있으면 공은 금·회색 반짝(섞임), 뚜껑을 열면 금색이나 회색 하나로 딱
//  ② 여러 번 열면: 열 때마다 몰라요, 그래도 금색 탑과 회색 탑이 반반(2권 확률)
//  ③ 다리: 반짝 공이 그 자리에서 하늘색 전자로, 뚜껑 열기가 노란 '보는 눈'(작은 등대)으로 → 불빛을 비추면 딱 하나로
//  ④ 두 틈, 안 볼 때: 전자가 하나씩 와서 점이 쌓이면 줄무늬
//  ⑤ 두 틈, 노란 보는 눈을 켜면: 어느 틈인지 반짝 → 줄무늬가 사라지고 두 무더기만
//  색 짝: 금·회색 반쪽 반짝 = 3편 중첩 그림말, 뚜껑 열기 = 노란 보는 눈, 금색/회색 = 정해진 결과, 하늘색 점 = 전자가 닿은 자리
//  (3편 동전 대신 금·회색을 계속 써서 3편과 같은 그림말로 이어지게 했어요)
LESSONS[3] = {
  scene: 'q4_measure', law: '보면 정해져요', title: '까꿍 상자와 노란 보는 눈',
  cam: [0, 3.3, 5.4], tgt: [0, .75, -.6], fit: 1.05, T: 14,
  story: '지난번엔 하늘색 전자가 금색과 회색을 한꺼번에 가졌지요? 그럼 우리가 들여다보면 어떻게 될까요? 오늘은 두리의 까꿍 상자 놀이!',
  watch: [
    ['두리의 까꿍 상자 속 공은 금색과 회색이 섞여 반짝여요. 뚜껑을 열면? 금색 하나로 딱! 다시 열면 이번엔 회색!', 12, '🔍 「까꿍 상자」를 누르면 뚜껑을 여는 순간이 천천히 되풀이돼요'],
    ['여러 번 열어 봐요. 열 때마다 금색일지 회색일지 몰라요. 그래도 많이 열면 금색 탑과 회색 탑이 반반!', 12, '🔍 「여는 순간」을 누르면 하나로 정해지는 순간이 천천히 되풀이돼요'],
    ['반짝 공이 그 자리에서 하늘색 전자로, 뚜껑 열기는 노란 보는 눈으로 바뀌어요. 노란 불빛이 비추면 딱 하나로 정해져요!', 12, '🔍 「딱 정해지는 순간」을 누르면 반짝이 하나로 바뀌는 모습이 천천히 되풀이돼요'],
    ['아무도 안 볼 때, 전자를 하나씩 두 틈으로 쏘아요. 점이 하나씩 콕! 많이 쌓이니 줄무늬가 생겨요.', 12, '🔍 「화면」을 누르면 점이 쌓이는 모습이 천천히 되풀이돼요'],
    ['이번엔 노란 보는 눈을 켜고 어느 틈으로 가는지 봐요. 그러면 줄무늬가 사라지고 두 무더기만 생겨요!', 13, '🔍 「보는 눈」을 누르면 틈에서 반짝 정해지는 순간이 천천히 되풀이돼요'],
  ],
  q: '까꿍 상자 뚜껑을 열면 반짝 공은?',
  choices: [['✨', '한 색으로 딱!'], ['🌈', '계속 섞여 반짝여요!'], ['💨', '공이 사라져요!']], answer: 0,
  hint: '뚜껑을 열자 금색이나 회색 하나만 남았지요?',
  q2: '노란 보는 눈을 켜니 줄무늬는?',
  choices2: [['🫥', '줄무늬가 사라져요!'], ['➕', '줄무늬가 더 많아져요!'], ['⚪', '아무 점도 안 생겨요!']], answer2: 0,
  hint2: '노란 불빛을 켜니 화면에 두 무더기만 생겼지요?',
  kid: '들여다보면 하나로 딱 정해져요!',
  name: { term: '측정', kid: '보면 정해져요', what: '양자 알갱이를 들여다보면 섞여 있던 모습이 하나로 딱 정해져요. 그래서 보는 것만으로 결과가 바뀌어요!' },
  habit: '궁금한 건 직접 살펴보고 확인해요. 다른 사람의 가방이나 상자는 허락받고 열어요.',
  adult: {
    core: '측정: 중첩 상태의 양자 알갱이를 측정하면 가능한 결과 중 하나가 확률에 따라 나오고, 그 뒤 상태는 그 결과로 정해진다(상태 붕괴, 코펜하겐 해석).',
    cond: [
      '"본다"는 사람의 눈이 아니라 빛·공기 분자·측정 장치 같은 다른 물체와 상호작용하는 것이다(결어긋남). 그래서 큰 물체는 늘 하나로 정해져 보인다.',
      '어느 틈으로 갔는지 알 수 있는 정보(경로 정보)가 생기면 간섭 줄무늬가 사라진다(보어의 상보성).',
      '각 결과가 나올 확률은 정해져 있다(보른 규칙, 2권 9편 확률).',
    ],
    life: '양자 암호 통신은 이 성질을 쓴다. 누가 몰래 엿보면(측정하면) 상태가 바뀌어 흔적이 남기 때문에 엿본 사실을 알아챌 수 있다.',
    map: '까꿍 상자 속 금·회색 반짝 공 = 중첩된 전자, 뚜껑 열기·노란 보는 눈(등대 불빛) = 측정, 금색/회색 = 측정 결과, 줄무늬/두 무더기 = 간섭 무늬/경로를 안 무늬',
    more: '측정이 정확히 무엇인지는 아직 해석이 갈린다(코펜하겐 해석, 다세계 해석 등). 전자를 하나씩 쏘아 점이 쌓여 줄무늬가 되는 실험은 1989년 도노무라 아키라 연구팀이 보였다.',
  },
};

SCENES.q4_measure = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const GOLD = '#fbbf24', GREY = '#9ca3af', ESKY = '#38bdf8', LAMP = '#fde047', DOT = '#0284c7';
  const BG_DAY = new THREE.Color(BOOK.sceneBg), BG_Q = new THREE.Color('#ede9fe'), BG_TMP = new THREE.Color();
  const tag = (txt, sz, col) => { const gg = new THREE.Group(), l = label(txt, sz, col), r = l.userData.base[1] * .3, d = ball(r, emat(col, .5)); d.position.x = -l.userData.base[0] / 2 - r * .6; gg.add(l, d); return gg; };
  let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const mixGlow = r => {
    const gg = new THREE.Group();
    const ma = new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: .55, transparent: true, opacity: .5, depthWrite: false });
    const mb = new THREE.MeshStandardMaterial({ color: GREY, emissive: GREY, emissiveIntensity: .45, transparent: true, opacity: .5, depthWrite: false });
    gg.add(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, 0, Math.PI), ma), new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, Math.PI, Math.PI), mb));
    gg.userData.m = [ma, mb]; g.add(gg); return gg;
  };
  const setGlow = (gg, p, op, t) => { gg.visible = op > .01; gg.position.copy(p); gg.rotation.y = t * 5; gg.userData.m.forEach(m => m.opacity = op); };
  const flashM = () => { const f = ball(.25, emat(LAMP, 1)); f.material.transparent = true; g.add(f); return f; };
  const pop = (f, p, a) => { if (a < 0 || a >= 1) return; f.visible = true; f.position.copy(p); f.scale.setScalar(.6 + 2.2 * a); f.material.opacity = 1 - a; };

  // ── 생활: 바닥, 두리, 까꿍 상자, 금색·회색 탑 ──
  const ground = floor(9, 4.4, '#fde7c4'); g.add(ground);
  const duri = animal('rabbit', '#f5f5f4', .85); duri.position.set(-1.7, 0, .5); duri.rotation.y = .8; g.add(duri);
  const BX = .1, BS = .9, BC = V(BX, .5, 0);
  const boxG = new THREE.Group(); g.add(boxG);
  const bm = new THREE.MeshStandardMaterial({ color: '#f9a8d4', transparent: true, opacity: .55, roughness: .5, depthWrite: false });
  boxG.add(mesh(new THREE.BoxGeometry(BS, .05, BS), bm, BX, .025, 0), mesh(new THREE.BoxGeometry(BS, BS, .05), bm, BX, BS / 2, BS / 2), mesh(new THREE.BoxGeometry(BS, BS, .05), bm, BX, BS / 2, -BS / 2),
    mesh(new THREE.BoxGeometry(.05, BS, BS), bm, BX - BS / 2, BS / 2, 0), mesh(new THREE.BoxGeometry(.05, BS, BS), bm, BX + BS / 2, BS / 2, 0));
  const lidPv = new THREE.Group(); lidPv.position.set(BX, BS, -BS / 2); g.add(lidPv);
  const lid = box(BS + .06, .07, BS + .06, '#ec4899', 0, .035, BS / 2); lidPv.add(lid);
  const bowGold = ball(.26, GOLD), bowGrey = ball(.26, GREY); g.add(bowGold, bowGrey);
  const glowB = mixGlow(.36);
  const chipGeo = new THREE.CylinderGeometry(.22, .22, .07, 24);
  const TG = V(1.55, 0, .25), TR = V(2.2, 0, .25);
  const R = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1]; // 1 = 금색 (5 : 5)
  const chips = R.map(r => { const c = new THREE.Mesh(chipGeo, mat(r ? GOLD : GREY)); g.add(c); return c; });
  const chipSlot = i => { let k = 0; for (let j = 0; j < i; j++) if (R[j] === R[i]) k++; return (R[i] ? TG : TR).clone().add(V(0, .04 + k * .08, 0)); };
  const fBox = flashM();

  // ── 다리: 하늘색 전자 + 노란 보는 눈(작은 등대) ──
  const el = critter(.26, ESKY, { squash: 1 }); g.add(el);
  const resHalo = ball(.4, new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: .6, transparent: true, opacity: .45, depthWrite: false })); g.add(resHalo);
  const tower = new THREE.Group(); tower.position.set(-1.1, 0, 0); g.add(tower);
  tower.add(cyl(.12, .2, .9, '#f8fafc', 0, .45, 0), box(.12, .12, .5, '#ef4444', 0, .55, 0));
  const lamp = ball(.16, emat(LAMP, .9)); lamp.position.set(0, 1.0, 0); tower.add(lamp);
  const beamM = new THREE.MeshBasicMaterial({ color: LAMP, transparent: true, opacity: .35, depthWrite: false, side: THREE.DoubleSide });
  const beam = mesh(new THREE.ConeGeometry(.35, 1.2, 24, 1, true), beamM); g.add(beam);
  const lampPos = V(-1.1, 1.0, 0);

  // ── 두 틈 장치 ──
  const A = new THREE.Group(); g.add(A);
  const WC = '#a78bfa', WH = 1.2, SZ = -2.45;
  A.add(box(5.2, .06, 5.6, '#e0e7ff', 0, -.03, 0), box(.55, .5, .6, '#64748b', 0, .75, 2.75),
    box(1.95, WH, .14, WC, -1.575, WH / 2, 0), box(.6, WH, .14, WC, 0, WH / 2, 0), box(1.95, WH, .14, WC, 1.575, WH / 2, 0),
    box(4.8, 1.8, .08, '#f8fafc', 0, .9, SZ));
  const eyes = [-.45, .45].map(x => { const e = new THREE.Group(); e.add(cyl(.05, .05, .5, '#475569', 0, 1.45, 0), ball(.13, emat(LAMP, .9), 0, 1.75, 0)); e.position.x = x; A.add(e); return e; });
  const eyeFlash = [flashM(), flashM()];
  // 화면 점: 줄무늬(안 볼 때) / 두 무더기(볼 때). 미리 정해 둔 자리
  const N = 240;
  const stripeX = [], pileX = [];
  while (stripeX.length < N) { const x = (rnd() * 2 - 1) * 2.15; if (rnd() < Math.cos(Math.PI * x / .62) ** 2 * Math.exp(-x * x / 2.4)) stripeX.push(x); }
  for (let i = 0; i < N; i++) pileX.push((i % 2 ? .85 : -.85) + gauss() * .28);
  const mkDots = (xs, op) => {
    const pos = new Float32Array(N * 3); xs.forEach((x, i) => pos.set([x, .4 + rnd() * .95, SZ + .06], i * 3));
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: DOT, size: .1, transparent: true, opacity: op, depthWrite: false })); A.add(p); return p;
  };
  const dotsS = mkDots(stripeX, .95), dotsP = mkDots(pileX, .95), dotsOld = mkDots(stripeX, .22);
  const fly = critter(.2, ESKY, { squash: 1 }); A.add(fly);
  const ghosts = [0, 1].map(() => { const c = critter(.17, ESKY, { squash: 1 }); A.add(c); return c; });
  const flyGlow = mixGlow(.34), ghostGlows = [mixGlow(.28), mixGlow(.28)];

  // ── 라벨 (한 화면 2개까지) ──
  const lWhat = label('뭐가 들었을까?', .46, '#fde047'), tGold = tag('딱! 금색', .44, GOLD), tGrey = tag('이번엔 회색!', .44, GREY);
  const lUnknown = label('열 때마다 몰라요', .44, '#fde047'), lHalf = label('많이 열면 반반!', .46, '#fde047');
  const tBallEl = tag('반짝 공 → 하늘색 전자', .36, ESKY), tEye = tag('뚜껑 열기 = 노란 보는 눈', .36, LAMP), lOne = label('비추면 딱 하나로!', .46, '#fde047');
  const lDot = label('점 하나가 콕!', .44, '#fde047'), lStripe = label('쌓이니 줄무늬!', .48, '#fde047');
  const tEyeOn = tag('노란 보는 눈 켜기', .38, LAMP), lGone = label('보면 줄무늬가 사라져요!', .44, '#fde047');
  lWhat.position.set(BX, 2.05, 0); tGold.position.set(BX + .2, 1.75, .2); tGrey.position.set(BX + .2, 1.75, .2);
  lUnknown.position.set(BX, 2.1, 0); lHalf.position.set(1.4, 2.1, 0);
  tBallEl.position.set(BX + .3, 2.15, 0); tEye.position.set(-.5, 1.7, .4); lOne.position.set(BX, 2.15, 0);
  lDot.position.set(0, 2.55, -2.2); lStripe.position.set(0, 2.55, -2.2); tEyeOn.position.set(.2, 2.35, .3); lGone.position.set(0, 2.55, -2.2);
  const labels = [lWhat, tGold, tGrey, lUnknown, lHalf, tBallEl, tEye, lOne, lDot, lStripe, tEyeOn, lGone];
  g.add(...labels);

  function reset() {
    hideAll(...labels, ground, duri, boxG, lid, bowGold, bowGrey, ...chips, fBox, el, resHalo, tower, beam, A, fly, ...ghosts, ...eyeFlash, ...eyes, dotsOld);
    [glowB, flyGlow, ...ghostGlows].forEach(x => x.visible = false);
    setOpacity(ground, 1); setOpacity(duri, 1); bm.opacity = .55; setOpacity(lid, 1); setOpacity(bowGold, 1); setOpacity(bowGrey, 1); setOpacity(el, 1); setOpacity(tower, 1);
    lidPv.rotation.x = 0; duri.userData.armR.rotation.z = -.3;
  }
  // 상자 그리기: open 0..1, res -1 = 섞임, 1 = 금색, 0 = 회색
  const drawBox = (t, open, res, op = 1) => {
    boxG.visible = lid.visible = op > .01; bm.opacity = .55 * op; setOpacity(lid, op);
    lidPv.rotation.x = -1.9 * ease(open);
    bowGold.visible = res === 1 && op > .01; bowGrey.visible = res === 0 && op > .01;
    bowGold.position.copy(BC); bowGrey.position.copy(BC); setOpacity(bowGold, op); setOpacity(bowGrey, op);
    setGlow(glowB, BC, res === -1 ? .7 * op : 0, t);
    duri.userData.armR.rotation.z = open > .05 ? -2.0 : -.3;
  };
  const lidOpen = (t, a, hold) => t < a ? 0 : t < a + .35 ? (t - a) / .35 : t < a + hold ? 1 : t < a + hold + .35 ? 1 - (t - a - hold) / .35 : 0;
  const day = () => { ctx.bg(BG_DAY); showAll(ground, duri); waddle(duri, 0, 0); };

  // ① 까꿍 상자 두 번
  function sc1(t, lab) {
    day();
    const o = Math.max(lidOpen(t, 3, 2.6), lidOpen(t, 8, 3.4));
    const res = t >= 3.2 && t < 6.2 ? 1 : t >= 8.2 ? 0 : -1;
    drawBox(t, o, res);
    pop(fBox, BC, (t - 3.2) / .5); if (t > 8) pop(fBox, BC, (t - 8.2) / .5);
    lWhat.visible = lab && t < 3; tGold.visible = lab && res === 1; tGrey.visible = lab && res === 0;
  }
  // ② 여러 번 열기 → 탑
  const T0 = .6, GAP = 1.1;
  function sc2(t, lab) {
    day();
    const k = Math.floor((t - T0) / GAP), s = t - T0 - k * GAP;
    let o = 0, res = -1;
    if (k >= 0 && k < R.length) { o = s < .25 ? s / .25 : s < .7 ? 1 : s < .95 ? 1 - (s - .7) / .25 : 0; if (s >= .2 && s < .95) res = R[k]; pop(fBox, BC, (s - .2) / .4); }
    drawBox(t, o, res);
    chips.forEach((c, i) => {
      const ti = T0 + i * GAP + .3;
      if (t < ti) return; c.visible = true;
      const w = Math.min(1, (t - ti) / .45), end = chipSlot(i);
      c.position.copy(BC).lerp(end, w); c.position.y += .7 * Math.sin(Math.PI * w);
    });
    lUnknown.visible = lab && t > .6 && t < 7; lHalf.visible = lab && t > 11.2;
  }
  // ③ 다리: 반짝 공 → 하늘색 전자, 뚜껑 → 노란 보는 눈, 비추면 딱
  function sc3(t, lab) {
    const k = seg(t, 3, 5.6);
    ctx.bg(BG_TMP.copy(BG_DAY).lerp(BG_Q, k));
    ground.visible = duri.visible = k < .99; setOpacity(ground, 1 - k); setOpacity(duri, 1 - k);
    const o = lidOpen(t, 1, 1.2), res = t >= 1.2 && t < 2.5 ? 1 : -1;
    drawBox(t, o, res, 1 - k); if (t < 2) pop(fBox, BC, (t - 1.2) / .5);
    // 전자는 상자 공 자리에서 생겨요
    const ke = seg(t, 3.4, 5.6), collapse = seg(t, 8, 8.6);
    el.visible = ke > .01; el.position.copy(BC); el.position.y += .05 * Math.sin(t * 2); el.scale.setScalar(Math.max(.01, ke)); setOpacity(el, ke); wobble(el, t, .4);
    if (ke > .01) setGlow(glowB, BC, .7 * (1 - collapse), t);
    // 보는 눈: 뚜껑 자리에서 왼쪽으로 옮겨 가며 등대가 돼요
    const kt = seg(t, 4, 6.2); tower.visible = kt > .01; setOpacity(tower, kt); tower.scale.setScalar(Math.max(.01, kt));
    const on = seg(t, 7.2, 7.8);
    if (on > .01) { beam.visible = true; beamM.opacity = .35 * on; const mid = lampPos.clone().lerp(BC, .5); beam.position.copy(mid); beam.lookAt(BC); beam.rotateX(-Math.PI / 2); beam.scale.set(1, lampPos.distanceTo(BC) / 1.2, 1); }
    resHalo.visible = collapse > .01; resHalo.position.copy(BC); resHalo.material.opacity = .45 * collapse;
    if (t > 7.9) pop(fBox, BC, (t - 8) / .5);
    tBallEl.visible = lab && t > 3.6 && t < 7.8; tEye.visible = lab && t > 5 && t < 7.8; lOne.visible = lab && t > 8.3;
  }
  // 두 틈 공통: 지금 날아가는 전자. eye = 보는 눈 켬
  const FRONT = V(0, .75, 2.3), WALL = V(0, .75, .25);
  const landing = (xs, i) => V(xs[i], .85, SZ + .1);
  const countAt = t => t < 3.4 ? 0 : Math.min(N, 1 + Math.floor((t - 3.4) / 8 * N));
  function shot(t, eye, xs) {
    let i, u;
    if (t < 3.4) { i = 0; u = seg(t, .6, 3.4); } else { const c = Math.floor((t - 3.4) / .55); i = Math.min(N - 1, 1 + c); u = ((t - 3.4) % .55) / .55; }
    if (t > 11.5) return;
    const land = landing(xs, i), side = xs[i] < 0 ? -.45 : .45, slit = V(side, .75, 0);
    if (u < .4) { const p = FRONT.clone().lerp(WALL, u / .4); fly.visible = true; fly.position.copy(p); setGlow(flyGlow, p, .5, t); return; }
    if (!eye) {
      const w = (u - .4) / .6;
      ghosts.forEach((c, k) => { const sl = V(k ? .45 : -.45, .75, 0); const p = w < .25 ? WALL.clone().lerp(sl, w / .25) : sl.clone().lerp(land, (w - .25) / .75); c.visible = true; c.position.copy(p); setOpacity(c, .7); setGlow(ghostGlows[k], p, .38, t); });
    } else {
      const w = (u - .4) / .6, p = w < .25 ? WALL.clone().lerp(slit, w / .25) : slit.clone().lerp(land, (w - .25) / .75);
      fly.visible = true; fly.position.copy(p);
      if (w < .25) setGlow(flyGlow, p, .5, t);
      const f = eyeFlash[side < 0 ? 0 : 1]; pop(f, V(side, .9, 0.1), (w - .2) / .35);
    }
  }
  const showDots = (pts, n) => { pts.visible = n > 0; pts.geometry.setDrawRange(0, n); };
  // ④ 안 볼 때 → 줄무늬
  function sc4(t, lab) {
    ctx.bg(BG_Q); A.visible = true; showDots(dotsP, 0);
    shot(t, false, stripeX); showDots(dotsS, countAt(t));
    lDot.visible = lab && t > 3.3 && t < 6; lStripe.visible = lab && t > 8.5;
  }
  // ⑤ 보는 눈 켬 → 두 무더기
  function sc5(t, lab) {
    ctx.bg(BG_Q); A.visible = true; showDots(dotsS, 0); showAll(...eyes);
    dotsOld.visible = true; dotsOld.material.opacity = .22;
    shot(t, true, pileX); showDots(dotsP, countAt(t));
    tEyeOn.visible = lab && t < 4; lGone.visible = lab && t > 8.5;
  }

  const draw = (t, ph) => {
    const lab = !naming(); reset();
    if (ph === 1) return sc1(t, lab);
    if (ph === 2) return sc2(t, lab);
    if (ph === 3) return sc3(t, lab);
    if (ph === 4) return sc4(t, lab);
    if (ph === 5) return sc5(t, lab);
    // 요약(문제·이름표 화면): 상자를 열면 딱 → 전자와 보는 눈 → 보면 줄무늬가 사라져요
    if (t < 6) return sc3(t * 1.6 + .4, lab);
    return sc5((t - 6) * 1.625, lab);
  };

  draw.spots = {
    1: [['🔍 까꿍 상자', BC.toArray(), 2.4, '뚜껑을 열기 전엔 금색·회색이 섞여 반짝여요', null, { loop: [2.2, 5], slow: .5 }],
        ['🔍 다시 열기', BC.toArray(), 2.4, '이번엔 회색으로 딱 정해져요', null, { loop: [7.2, 10], slow: .5 }]],
    2: [['🔍 여는 순간', BC.toArray(), 2.2, '열 때마다 금색일지 회색일지 몰라요', null, { loop: [.6, 2.8], slow: .5 }],
        ['🔍 금색·회색 탑', [1.85, .4, .25], 2.8, '많이 열면 금색과 회색이 반반', null, { loop: [4, 11.6], slow: .5 }]],
    3: [['🔍 바뀌는 공', BC.toArray(), 2.4, '반짝 공이 그 자리에서 하늘색 전자로 바뀌어요', null, { loop: [2.8, 6.2], slow: .5 }],
        ['🔍 딱 정해지는 순간', [-.4, .7, 0], 2.8, '노란 불빛이 비추면 반짝이 하나로 딱 정해져요', null, { loop: [7, 9.6], slow: .5 }]],
    4: [['🔍 두 틈', [0, .75, 0], 2.8, '안 볼 때는 전자 하나가 두 틈을 한꺼번에 지나요', [0, 1.0], { loop: [.6, 3.6], slow: .5 }],
        ['🔍 화면', [0, .85, SZ], 3.2, '점이 하나씩 쌓여 줄무늬가 돼요', [0, 1.25], { loop: [3.4, 11.5], slow: .5 }]],
    5: [['🔍 보는 눈', [0, 1.0, 0], 2.8, '노란 불빛이 어느 틈으로 갔는지 보면 하나로 정해져요', [0, 1.0], { loop: [.6, 3.6], slow: .5 }],
        ['🔍 화면', [0, .85, SZ], 3.2, '보면 줄무늬 대신 두 무더기만 생겨요', [0, 1.25], { loop: [3.4, 12.5], slow: .5 }]],
    0: [['🔍 까꿍 상자', BC.toArray(), 2.4, '열면 하나로 딱 정해져요', null, { loop: [.2, 1.6], slow: .5 }],
        ['🔍 화면', [0, .85, SZ], 3.2, '보면 줄무늬 대신 두 무더기만 생겨요', [0, 1.25], { loop: [8, 13.8], slow: .5 }]],
  };
  draw.cam = {
    1: [[2.2, 0], [6.4, -1], [7.4, 1], [10.8, -1]],
    2: [[.5, 0], [3, -1], [9, 1], [11.8, -1]],
    3: [[.8, 0], [2.8, -1], [7.2, 1], [10.6, -1]],
    4: [[.8, 0], [3.4, -1], [8.4, 1], [11.6, -1]],
    5: [[1, 0], [3.6, -1], [9, 1], [12.6, -1]],
    0: [[.3, 0], [1.6, -1], [10, 1], [13.6, -1]],
  };
  return draw;
};
