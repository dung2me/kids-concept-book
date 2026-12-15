// 양자물리 4권 3. 중첩 — "동시에 두 가지"
//  ① 보리가 동전을 빙글: 도는 동안은 금색도 회색도 섞여 보여요(금·회색 반짝) → 멈추면 하나로
//  ② 또 돌려요(이번엔 회색), 자동 확대로 섞인 반짝과 멈추는 순간
//  ③ 다리: 빙글 동전이 그 자리에서 하늘색 전자로, 금·회색 반짝은 그대로
//  ④ 전자 하나가 두 틈을 한꺼번에 지나 물결처럼 퍼졌다 다시 만나요
//  ⑤ 천천히 보면: 동전은 사실 한쪽씩, 전자는 정말로 둘 다
//  색 짝: 금색 동전 면 = 금색 반쪽 반짝, 회색 면 = 회색 반쪽 반짝, 빙글 동전 = 하늘색 전자, 파란 물결
LESSONS[2] = {
  scene: 'q4_superpos', law: '동시에 두 가지', title: '빙글 동전과 하늘색 전자',
  cam: [0, 3.0, 5.0], tgt: [0, .75, -.4], fit: 1.05, T: 14,
  story: '지난번엔 빛 알갱이가 알갱이이면서 물결이었지요? 오늘은 보리가 탁자 위에서 동전을 빙글 돌려요.',
  watch: [
    ['보리가 동전을 빙글! 빨리 도는 동안은 금색도 회색도 섞여 보여요. 멈추면 하나로 딱!', 12, '🔍 「빙글 동전」을 누르면 섞여 보이는 모습이 천천히 되풀이돼요'],
    ['또 돌려 봐요. 금색과 회색이 섞인 반짝! 이번엔 회색으로 멈췄어요.', 11, '🔍 「멈추는 순간」을 누르면 하나로 정해지는 순간이 천천히 되풀이돼요'],
    ['빙글 동전이 그 자리에서 하늘색 전자로 바뀌어요. 금·회색 반짝은 그대로예요. 전자는 두 가지를 한꺼번에 가져요!', 12, '🔍 「바뀌는 동전」을 누르면 동전이 전자가 되는 순간이 천천히 되풀이돼요'],
    ['전자 하나를 두 틈 쪽으로 쏘아요. 전자는 두 틈을 한꺼번에 지나 물결처럼 퍼졌다가 다시 만나요!', 13, '🔍 「두 틈」을 누르면 두 길로 갈라지는 순간이 천천히 되풀이돼요'],
    ['천천히 보면 동전은 사실 한쪽씩만 보여요. 하지만 전자는 천천히 봐도 정말로 둘 다예요!', 12, '🔍 「천천히 도는 동전」과 「하늘색 전자」를 번갈아 눌러 봐요'],
  ],
  q: '빙글 도는 동전은 어떻게 보였나요?',
  choices: [['🪙', '금·회색이 섞여요!'], ['🟡', '금색만 반짝 보였어요!'], ['🫥', '아무 색도 안 보여요!']], answer: 0,
  hint: '빨리 돌 때 동전 둘레에 금색 반쪽, 회색 반쪽 반짝이 있었지요?',
  q2: '하늘색 전자는 두 틈을 어떻게 지났나요?',
  choices2: [['✌️', '두 틈을 한꺼번에!'], ['⬅️', '왼쪽 틈으로만 갔어요!'], ['🧱', '벽에 막혀 못 갔어요!']], answer2: 0,
  hint2: '전자가 벽에 닿자 두 틈으로 동시에 갈라졌다가 다시 만났지요?',
  kid: '전자는 정말로 둘 다예요!',
  name: { term: '중첩', kid: '동시에 두 가지', what: '아주 작은 양자 알갱이는 두 가지 모습을 한꺼번에 가질 수 있어요. 빙글 도는 동전처럼 보이지만, 전자는 정말로 둘 다예요!' },
  habit: '동전 같은 작은 물건은 입에 넣지 않고, 놀고 나면 통에 담아 정리해요.',
  adult: {
    core: '중첩(superposition): 양자 상태는 가능한 여러 상태가 더해진 것일 수 있다. 전자 하나가 두 틈을 함께 지나는 상태가 그 예다.',
    cond: [
      '도는 동전은 비유일 뿐이다. 동전은 언제나 실제로는 한쪽 면이고 너무 빨라 섞여 보일 뿐이지만, 양자 중첩은 "이미 정해져 있는데 모를 뿐"인 상태가 아니다(두 길이 서로 간섭해 줄무늬를 만드는 것으로 확인된다, → 2편).',
      '중첩은 다른 물체와 부딪히거나 관측되면 쉽게 깨진다(결어긋남, → 4편 측정). 그래서 큰 물체에서는 보기 어렵다.',
    ],
    life: '슈뢰딩거의 고양이(1935)는 이런 중첩을 고양이처럼 큰 물체에 그대로 적용하면 이상해진다는 것을 보여 주려던 사고 실험이다. 양자 컴퓨터의 큐비트도 0과 1의 중첩을 쓴다(→ 10편).',
    map: '빙글 동전 = 하늘색 전자, 금·회색 반쪽 반짝 = 두 상태의 중첩, 두 틈 = 이중 슬릿, 파란 물결 = 확률 진폭의 파동',
    more: '상태를 |ψ⟩ = a|금⟩ + b|회⟩처럼 쓴다. 측정하면 금이 나올 확률은 |a|², 회색은 |b|²이다(보른 규칙, 2권 9편 확률과 연결).',
  },
};

SCENES.q4_superpos = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const GOLD = '#fbbf24', GREY = '#9ca3af', ESKY = '#38bdf8', WAVE = '#60a5fa';
  const BG_DAY = new THREE.Color(BOOK.sceneBg), BG_Q = new THREE.Color('#ede9fe'), BG_TMP = new THREE.Color();
  const tag = (txt, sz, col) => { const gg = new THREE.Group(), l = label(txt, sz, col), r = l.userData.base[1] * .3, d = ball(r, emat(col, .5)); d.position.x = -l.userData.base[0] / 2 - r * .6; gg.add(l, d); return gg; };
  // 금·회색 반쪽 반짝 (중첩 그림말)
  const mixGlow = r => {
    const gg = new THREE.Group();
    const ma = new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: .55, transparent: true, opacity: .5, depthWrite: false });
    const mb = new THREE.MeshStandardMaterial({ color: GREY, emissive: GREY, emissiveIntensity: .45, transparent: true, opacity: .5, depthWrite: false });
    gg.add(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, 0, Math.PI), ma), new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, Math.PI, Math.PI), mb));
    gg.userData.m = [ma, mb]; g.add(gg); return gg;
  };
  const setGlow = (gg, p, op, t) => { gg.visible = op > .01; gg.position.copy(p); gg.rotation.y = t * 5; gg.userData.m.forEach(m => m.opacity = op); };

  // ── 생활: 바닥, 탁자, 보리, 동전 ──
  const ground = floor(9, 4.4, '#fde7c4'); g.add(ground);
  const CX = .3, TOP = .7;
  const table = box(2.4, .7, 1.2, '#d6a76a', CX, .35, 0); g.add(table);
  const bori = animal('bear', '#c68642', .85); bori.position.set(-1.75, 0, .5); bori.rotation.y = .9; g.add(bori);
  const coinGeo = new THREE.CylinderGeometry(.32, .32, .05, 32);
  const mkCoin = () => {
    const pv = new THREE.Group(), tl = new THREE.Group();
    const a = new THREE.Mesh(coinGeo, mat(GOLD)), b = new THREE.Mesh(coinGeo, mat(GREY)); a.position.y = .026; b.position.y = -.026;
    tl.add(a, b); pv.add(tl); g.add(pv); pv.userData.tl = tl; return pv;
  };
  const coin = mkCoin(), coinSlow = mkCoin();
  const glowC = mixGlow(.52);
  // 빙글 상태: t0에 출발(빠르기 30), tStop부터 2초 동안 느려지고, tFall에 쓰러져요. t만으로 정해져요.
  const spinAt = (t, t0, tStop, tFall) => {
    if (t < t0) return { ang: 0, sp: 0, fall: 0, on: false };
    const S = 30; let ang, sp;
    if (t < tStop) { ang = S * (t - t0); sp = S; }
    else { const u = Math.min(t - tStop, 2); ang = S * (tStop - t0) + S * u - S / 4 * u * u; sp = S * (1 - u / 2); }
    return { ang, sp, fall: seg(t, tFall, tFall + .6), on: true };
  };
  const placeCoin = (c, x, y, st, goldUp, op = 1) => {
    c.visible = op > .01; c.position.set(x, y + lerp(.33, .03, st.fall), 0); c.rotation.y = st.ang;
    const wob = st.sp < 12 && st.fall < 1 ? .3 * Math.sin(st.ang * 1.3) * (1 - st.sp / 12) * (1 - st.fall) : 0;
    c.userData.tl.rotation.z = lerp(Math.PI / 2, goldUp ? 0 : Math.PI, st.fall) + wob; setOpacity(c, op);
  };
  const coinCenter = V(CX, TOP + .33, 0);

  // ── 하늘색 전자 (같은 자리) ──
  const el = critter(.26, ESKY, { squash: 1 }); g.add(el);
  const glowE = mixGlow(.5);
  const elSlow = critter(.26, ESKY, { squash: 1 }); g.add(elSlow); const glowS = mixGlow(.5);

  // ── 두 틈 장치 ──
  const A = new THREE.Group(); g.add(A);
  const plate = box(5.2, .06, 5.6, '#e0e7ff', 0, -.03, 0);
  const gun = box(.55, .5, .6, '#64748b', 0, .75, 2.75);
  const WC = '#a78bfa', WH = 1.2;
  const wl = box(1.95, WH, .14, WC, -1.575, WH / 2, 0), wm = box(.6, WH, .14, WC, 0, WH / 2, 0), wr = box(1.95, WH, .14, WC, 1.575, WH / 2, 0);
  const screen = box(4.8, 1.8, .08, '#f8fafc', 0, .9, -2.45);
  A.add(plate, gun, wl, wm, wr, screen);
  const ringGeo = new THREE.TorusGeometry(1, .025, 6, 48, Math.PI);
  const rings = [];
  for (const sx of [-.45, .45]) for (let k = 0; k < 3; k++) {
    const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: WAVE, transparent: true, opacity: .7, depthWrite: false }));
    r.rotation.x = -Math.PI / 2; r.position.set(sx, .75, 0); r.userData.k = k; A.add(r); rings.push(r);
  }
  const ghosts = [-.45, .45].map(() => { const c = critter(.2, ESKY, { squash: 1 }); A.add(c); return c; });
  const ghostGlows = ghosts.map(() => mixGlow(.36));
  const meet = ball(.28, emat('#fde047', 1)); meet.material.transparent = true; A.add(meet);

  // ── 라벨 (한 화면 2개까지) ──
  const lMix = label('섞여 보여요!', .5, '#fde047'), lOne = label('멈추면 하나로 딱!', .46, '#fde047');
  const tGold = tag('금색', .4, GOLD), tGrey = tag('이번엔 회색!', .42, GREY);
  const tCoinEl = tag('빙글 동전 → 하늘색 전자', .38, ESKY), tBoth = tag('금·회색 반짝 = 두 가지 함께', .36, GOLD);
  const lShoot = label('전자 하나를 쏘아요', .42, '#fde047'), lTwo = label('두 틈을 한꺼번에!', .5, '#fde047');
  const tCoinSlow = tag('동전: 사실 한쪽씩', .36, GOLD), tElBoth = tag('전자: 정말로 둘 다', .36, ESKY);
  lMix.position.set(CX, 2.35, 0); lOne.position.set(CX, 2.35, 0); tGold.position.set(CX + .1, 1.65, .3); tGrey.position.set(CX + .1, 1.65, .3);
  tCoinEl.position.set(CX, 2.55, 0); tBoth.position.set(CX, 2.05, .2);
  lShoot.position.set(0, 2.0, 1.6); lTwo.position.set(0, 2.15, -1.2);
  tCoinSlow.position.set(-.45, 1.75, .2); tElBoth.position.set(1.2, 2.15, .2);
  const labels = [lMix, lOne, tGold, tGrey, tCoinEl, tBoth, lShoot, lTwo, tCoinSlow, tElBoth];
  g.add(...labels);

  function reset() {
    hideAll(...labels, coin, coinSlow, el, elSlow, A, ground, table, bori, meet, ...ghosts, ...rings);
    [glowC, glowE, glowS, ...ghostGlows].forEach(x => x.visible = false);
    setOpacity(ground, 1); setOpacity(table, 1); setOpacity(bori, 1); setOpacity(el, 1);
    bori.userData.armR.rotation.z = -.3;
  }
  const day = () => { ctx.bg(BG_DAY); showAll(ground, table, bori); };
  const flick = (t, t0) => { bori.userData.armR.rotation.z = (t > t0 - .5 && t < t0 + .2) ? -2.2 : -.3; waddle(bori, t, .1); };

  // ① ② 동전 빙글 → 멈춤
  function scCoin(t, lab, goldUp) {
    day(); flick(t, 1);
    const st = spinAt(t, 1, 6.2, 8);
    placeCoin(coin, CX, TOP, st, goldUp);
    if (!st.on) { coin.position.y = TOP + .03; coin.userData.tl.rotation.z = goldUp ? Math.PI : 0; }
    setGlow(glowC, coinCenter, .62 * Math.min(1, st.sp / 14) * (1 - st.fall), t);
    lMix.visible = lab && t > 1.6 && t < 7.2;
    lOne.visible = lab && t > 8.7;
    (goldUp ? tGold : tGrey).visible = lab && t > 8.7;
  }
  // ③ 다리: 동전 → 하늘색 전자 (반짝은 그대로)
  function sc3(t, lab) {
    const k = seg(t, 2, 5);
    ctx.bg(BG_TMP.copy(BG_DAY).lerp(BG_Q, k));
    ground.visible = table.visible = bori.visible = k < .99;
    setOpacity(ground, 1 - k); setOpacity(table, 1 - k); setOpacity(bori, 1 - k); flick(t, .8);
    const st = spinAt(t, .8, 99, 99);
    placeCoin(coin, CX, TOP, st, true, 1 - seg(t, 2.5, 4.6));
    el.visible = t > 2.5; el.position.copy(coinCenter); el.position.y += .06 * Math.sin(t * 2); el.scale.setScalar(Math.max(.01, seg(t, 2.5, 4.6))); setOpacity(el, seg(t, 2.5, 4.6)); wobble(el, t, .4);
    setGlow(glowC, coinCenter, .62 * Math.min(1, st.sp / 14), t);
    tCoinEl.visible = lab && t > 3 && t < 12; tBoth.visible = lab && t > 5.4;
  }
  // ④ 두 틈을 한꺼번에
  const FRONT = V(0, .75, 2.3), WALL = V(0, .75, .25), MEET = V(0, .75, -1.8);
  function sc4(t, lab) {
    ctx.bg(BG_Q); A.visible = true;
    const u1 = seg(t, .5, 3.4);
    if (t < 3.6) {
      el.visible = true; el.scale.setScalar(1); el.position.copy(FRONT).lerp(WALL, u1); wobble(el, t, .5);
      setGlow(glowE, el.position, .55, t);
    }
    // 두 길로 갈라짐 (3.4~8), 다시 만남(8~)
    const s = seg(t, 3.4, 8);
    if (t >= 3.4 && t < 8.6) ghosts.forEach((c, i) => {
      const sx = i ? .45 : -.45, slit = V(sx, .75, 0);
      const p = s < .2 ? WALL.clone().lerp(slit, s / .2) : slit.clone().lerp(MEET, (s - .2) / .8);
      p.x += (s > .2 ? Math.sin(Math.PI * (s - .2) / .8) * sx * .9 : 0);
      c.visible = true; c.position.copy(p); setOpacity(c, .75 * (1 - seg(t, 8, 8.6))); wobble(c, t + i, .5);
      setGlow(ghostGlows[i], A.localToWorld(p.clone()), .42 * (1 - seg(t, 8, 8.6)), t);
    });
    rings.forEach(r => { const a = ((t - 3.9) - r.userData.k * .9); const life = 2.7; if (a < 0 || a > life || t > 9.5) return; r.visible = true; const rad = .15 + 1.3 * a; r.scale.set(rad, rad, 1); r.material.opacity = .75 * (1 - a / life); });
    if (t >= 8) {
      el.visible = true; el.scale.setScalar(1); el.position.copy(MEET); setOpacity(el, seg(t, 8, 8.5)); wobble(el, t, .4);
      setGlow(glowE, el.position, .55 * seg(t, 8, 8.5), t);
      const f = (t - 8) / .6; if (f < 1) { meet.visible = true; meet.position.copy(MEET); meet.scale.setScalar(.6 + 2 * f); meet.material.opacity = 1 - f; }
    }
    lShoot.visible = lab && t > .5 && t < 3.4; lTwo.visible = lab && t > 4.2;
  }
  // ⑤ 천천히: 동전은 한쪽씩, 전자는 둘 다
  function sc5(t, lab) {
    ctx.bg(BG_Q); ground.visible = table.visible = true;
    const st = { ang: 1.4 * t, sp: 1.4, fall: 0, on: true };
    coinSlow.visible = true; coinSlow.position.set(-.45, TOP + .33, 0); coinSlow.rotation.y = st.ang; coinSlow.userData.tl.rotation.z = Math.PI / 2; setOpacity(coinSlow, 1);
    elSlow.visible = true; elSlow.position.set(1.2, 1.35 + .05 * Math.sin(t * 2), 0); wobble(elSlow, t, .3);
    setGlow(glowS, elSlow.position, .58, t * .3);
    tCoinSlow.visible = tElBoth.visible = lab && t > .6;
  }

  const draw = (t, ph) => {
    const lab = !naming(); reset();
    if (ph === 1) return scCoin(t, lab, true);
    if (ph === 2) return scCoin(t, lab, false);
    if (ph === 3) return sc3(t, lab);
    if (ph === 4) return sc4(t, lab);
    if (ph === 5) return sc5(t, lab);
    // 요약(문제·이름표 화면): 빙글 동전 → 하늘색 전자 → 두 틈을 한꺼번에
    if (t < 7) return sc3(t * 1.6, lab);
    return sc4((t - 7) * 1.6, lab);
  };

  draw.spots = {
    1: [['🔍 빙글 동전', coinCenter.toArray(), 2.4, '빨리 돌면 금색과 회색이 섞여 보여요', null, { loop: [1.2, 4.2], slow: .5 }],
        ['🔍 멈추는 순간', coinCenter.toArray(), 2.2, '멈추면 하나로 딱 정해져요', null, { loop: [7, 10], slow: .5 }]],
    2: [['🔍 빙글 동전', coinCenter.toArray(), 2.4, '금색 반쪽, 회색 반쪽 반짝이 함께 보여요', null, { loop: [1.2, 4.2], slow: .5 }],
        ['🔍 멈추는 순간', coinCenter.toArray(), 2.2, '이번엔 회색으로 딱 정해져요', null, { loop: [7, 10], slow: .5 }]],
    3: [['🔍 바뀌는 동전', coinCenter.toArray(), 2.4, '빙글 동전이 그 자리에서 하늘색 전자로 바뀌어요', null, { loop: [1.8, 5.4], slow: .5 }],
        ['🔍 금·회색 반짝', coinCenter.toArray(), 2.0, '전자는 금색과 회색을 한꺼번에 가져요', null, { loop: [6, 10], slow: .5 }]],
    4: [['🔍 두 틈', [0, .75, 0], 2.8, '전자 하나가 두 틈을 한꺼번에 지나요', [0, 1.0], { loop: [3.2, 6.5], slow: .5 }],
        ['🔍 다시 만나는 곳', [0, .75, -1.8], 2.6, '두 길이 다시 하나로 만나요', [0, 1.0], { loop: [6.5, 9.5], slow: .5 }]],
    5: [['🔍 천천히 도는 동전', [-.45, TOP + .33, 0], 2.0, '천천히 보면 동전은 한쪽씩만 보여요', null, { loop: [0, 6], slow: .5 }],
        ['🔍 하늘색 전자', [1.2, 1.35, 0], 2.0, '전자는 천천히 봐도 정말로 둘 다예요', null, { loop: [0, 6], slow: .5 }]],
    0: [['🔍 바뀌는 동전', coinCenter.toArray(), 2.4, '빙글 동전이 하늘색 전자로 바뀌어요', null, { loop: [1, 3.6], slow: .5 }],
        ['🔍 두 틈', [0, .75, 0], 2.8, '전자 하나가 두 틈을 한꺼번에 지나요', [0, 1.0], { loop: [9, 12], slow: .5 }]],
  };
  draw.cam = {
    1: [[1.4, 0], [4.4, -1], [7.2, 1], [10.6, -1]],
    2: [[1.2, 0], [6.6, 1], [10, -1]],
    3: [[1.6, 0], [5.8, -1], [7, 1], [10.6, -1]],
    4: [[3.2, 0], [7, 1], [10.2, -1]],
    5: [[1.4, 0], [5, -1], [6.4, 1], [10, -1]],
    0: [[1, 0], [3.6, -1], [9.2, 1], [12.8, -1]],
  };
  return draw;
};
