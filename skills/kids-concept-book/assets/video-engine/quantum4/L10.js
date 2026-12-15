// 4권 10편 · 양자 컴퓨터 (빙글 동전 계산기)
LESSONS[9] = {
  scene: 'q4_qc', law: '빙글 동전으로 계산해요', title: '보물 상자와 빙글 동전',
  cam: [0, 2.4, 7.8], tgt: [0, 2.0, 0], fit: 1.15, T: 14,
  story: '지난번엔 전자가 콩 내려오며 LED가 빛났지요? 오늘은 마지막 이야기예요. 3편의 빙글 동전과 2편의 물결이 다시 나와요. 보리가 보물 상자를 열어 볼까요?',
  watch: [
    ['보물 상자는 동전 세 개의 앞뒤 순서가 맞아야 열려요. 보리는 하나씩 놓아 봐요. 여러 번 해야 해요!', 10],
    ['동전 세 개가 빙글빙글 도는 하늘색 전자로 바뀌어요. 빙글 도는 동안은 앞도 뒤도 함께예요.', 11, '🔍 「바뀌는 동전」을 누르면 동전이 전자로 바뀌는 순간을 천천히 봐요!'],
    ['빙글 전자 셋이 함께 물결을 보내요. 틀린 길 물결은 잔잔해지고, 맞는 길 물결은 쑥 커져요.', 12, '🔍 「쑥 커지는 길」을 누르면 물결이 겹쳐 커지는 모습을 천천히 봐요!'],
    ['마지막에 딱 보면 답이 하나 나와요. 맞는 답이 자주 나와요. 모든 답을 한꺼번에 보는 건 아니에요!', 12],
  ],
  q: '보리는 동전 순서를 어떻게 찾았나요?',
  choices: [['🪙', '하나씩 놓아 봤어요!'], ['⚡', '한 번에 바로 알았어요!'], ['🫨', '상자를 흔들어 봤어요!']], answer: 0,
  hint: '보리는 동전 줄을 한 줄씩 차례로 놓아 봤어요.',
  q2: '물결이 겹치면 맞는 길 물결은?',
  choices2: [['🌊', '쑥 커졌어요!'], ['😶', '모두 똑같아졌어요!'], ['💨', '사라져 버렸어요!']], answer2: 0,
  hint2: '금색으로 바뀐 막대를 다시 볼까요? 맞는 길 물결은 어떻게 됐나요?',
  kid: '틀린 길은 잔잔, 맞는 길은 쑥!',
  name: { term: '양자 컴퓨터', kid: '빙글 동전 계산기', what: '빙글 도는 동전 같은 전자들을 함께 써서, 틀린 답 물결은 잔잔하게, 맞는 답 물결은 크게 만들어 답을 찾는 계산기예요. 아직 열심히 만들고 있어요!' },
  habit: '어려운 문제는 여러 방법으로 풀어 보고, 답이 맞는지 다시 확인해요.',
  adult: {
    core: '양자 컴퓨터: 0과 1의 중첩 상태를 갖는 큐비트 여러 개를 얽고, 간섭으로 틀린 답의 확률 진폭은 서로 지우고 맞는 답의 진폭은 키워서, 측정했을 때 답이 나올 확률을 높이는 계산기.',
    cond: ['모든 답을 한꺼번에 읽어 내는 기계가 아니다. 측정하면 결과 하나만 나오므로, 간섭을 잘 설계할 수 있는 특정 문제(소인수분해의 쇼어 알고리즘, 검색의 그로버 알고리즘, 분자·물질 시뮬레이션)에서만 빠르다.', '큐비트는 주변과 조금만 닿아도 중첩이 깨진다(결어긋남). 그래서 초전도 큐비트는 절대 영도 가까이(약 0.01 K)까지 아주 차갑게 유지한다.', '오류가 많아 양자 오류 정정이 핵심 과제이며, 아직 연구·개발 중이다.'],
    life: '은행·인터넷 암호(RSA 등)는 큰 수를 소인수분해하기 어렵다는 점에 기대는데, 충분히 큰 양자 컴퓨터는 이를 빨리 풀 수 있다. 그래서 미리 "양자 내성 암호"로 바꾸는 작업이 진행 중이다.',
    map: '동전 금색 앞·회색 뒤 = 큐비트의 1·0, 빙글 도는 동전·하늘색 전자 = 중첩 상태의 큐비트, 보라 점선 = 얽힘, 파란 물결 = 확률 진폭, 잔잔해지는 길 = 상쇄 간섭, 쑥 커지는 금색 길 = 보강 간섭, 금색 바구니 = 측정 결과',
    more: '큐비트 n개는 2^n가지 상태의 중첩을 다룬다(3개 = 8가지). 그로버 알고리즘은 N개 중 하나를 약 √N번 만에 찾는다(하나씩 찾으면 평균 N/2번). 큐비트 3개로 하면 두 번 반복 후 맞는 답이 나올 확률이 약 95%다. 이 그림은 비유로 단순화했다.',
  },
};

SCENES.q4_qc = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const fade = (o, k) => { o.visible = k > .01; if (o.visible) setOpacity(o, Math.min(1, k)); };
  const GOLD = new THREE.Color('#fbbf24'), GREY = new THREE.Color('#9ca3af'), CY = '#38bdf8', WAVE = new THREE.Color('#60a5fa');
  const ANS = 5; // 정답 순서: 앞(금)·뒤(회)·앞(금)
  const bits = i => [(i >> 2) & 1, (i >> 1) & 1, i & 1];
  const coinGeo = {};
  const coin = (r, on) => { const geo = coinGeo[r] || (coinGeo[r] = new THREE.CylinderGeometry(r, r, r * .22, 24)); const m = new THREE.Mesh(geo, mat(on ? '#fbbf24' : '#9ca3af')); m.rotation.x = Math.PI / 2; return m; };

  // ── 바닥·보리·보물 상자 ──
  const room = new THREE.Group(); g.add(room);
  room.add(floor(11, 5, '#fde7c4'));
  const bori = animal('bear', '#c68642', 1.0); bori.position.set(-3.2, 0, 1.0); bori.rotation.y = .5; room.add(bori);
  const chest = new THREE.Group(); chest.position.set(3.0, 0, .7); g.add(chest);
  chest.add(box(1.1, .6, .75, '#a16207', 0, .3, 0), box(1.12, .08, .77, '#facc15', 0, .45, 0));
  const lid = new THREE.Group(); lid.position.set(0, .6, -.37); chest.add(lid);
  lid.add(box(1.1, .2, .75, '#b45309', 0, .1, .37));
  const glow = ball(.25, emat('#fde047', 1.2), 0, .55, 0); chest.add(glow);
  const setChest = k => { lid.rotation.x = -1.3 * ease(k); glow.visible = k > .3; glow.scale.setScalar(.6 + .6 * ease(k)); };

  // ── 장면 1: 동전 순서 줄 8개 ──
  const wall = new THREE.Group(); room.add(wall);
  wall.add(box(5.6, 3.4, .12, '#fef3c7', -.6, 2.2, -.6));
  const rows = Array.from({ length: 8 }, (_, i) => {
    const r = new THREE.Group(), col = i < 4 ? 0 : 1, rr = i % 4;
    r.position.set(-2.5 + col * 2.6, 3.4 - rr * .7, -.5);
    bits(i).forEach((b, j) => { const c = coin(.24, b); c.position.x = j * .6; r.add(c); });
    const ring = mesh(new THREE.TorusGeometry(.95, .04, 8, 40), '#22c55e', .6, 0, .05); ring.scale.y = .42; r.add(ring); r.userData.ring = ring;
    wall.add(r); return r;
  });

  // ── 장면 2~4: 빙글 동전 → 하늘색 전자 ──
  const P = [-1.5, 0, 1.5], PY = 3.3;
  const big = P.map(x => { const c = coin(.5, 1); c.position.set(x, PY, 0); g.add(c); return c; });
  const els = P.map(x => { const e = critter(.38, CY); e.position.set(x, PY, 0); g.add(e); return e; });
  const rings = P.map(x => { const r = mesh(new THREE.TorusGeometry(.6, .06, 8, 40), '#fbbf24', x, PY, 0); g.add(r); return r; });
  const links = [0, 1].map(i => { const l = line([[P[i] + .6, PY, 0], [P[i + 1] - .6, PY, 0]], '#a78bfa', true); g.add(l); return l; });
  const spinCol = (m, t, i) => m.material.color.copy(GOLD).lerp(GREY, .5 + .5 * Math.sin(t * 14 + i * 2));

  // ── 장면 3: 물결 길 8개와 막대 ──
  const lab = new THREE.Group(); g.add(lab);
  const BX = j => -3.15 + j * .9;
  const bars = Array.from({ length: 8 }, (_, j) => { const b = box(.5, 1, .5, '#60a5fa', BX(j), .5, 0); lab.add(b); return b; });
  Array.from({ length: 8 }, (_, j) => bits(j).forEach((b, k) => { const c = coin(.09, b); c.position.set(BX(j) - .17 + k * .17, .2, .45); lab.add(c); }));
  const dotGeo = new THREE.SphereGeometry(.055, 8, 6), NW = 18;
  const waves = Array.from({ length: 8 }, () => { const m = new THREE.MeshStandardMaterial({ color: '#60a5fa', emissive: '#1e40af', emissiveIntensity: .4 }); return Array.from({ length: NW }, () => { const d = new THREE.Mesh(dotGeo, m); lab.add(d); return d; }); });
  const setWaves = (t, k) => { // k: 0 = 모두 같음, 1 = 틀린 길 잔잔·맞는 길 쑥
    const S = V(0, PY - .6, 0);
    bars.forEach((b, j) => {
      const right = j === ANS, h = right ? lerp(1.2, 2.4, k) : lerp(1.2, .25, k);
      b.scale.y = h; b.position.y = h / 2;
      b.material.color.copy(WAVE).lerp(GOLD, right ? k : 0);
      const E = V(BX(j), h + .15, 0), d = E.clone().sub(S), n = V(-d.y, d.x, 0).normalize();
      const A = right ? lerp(.16, .3, k) : lerp(.16, 0, k);
      waves[j].forEach((dot, q) => { const u = (q + .5) / NW; dot.position.copy(S).addScaledVector(d, u).addScaledVector(n, A * Math.sin(u * 12 - t * 7) * Math.sin(u * Math.PI)); });
      waves[j][0].material.color.copy(WAVE).lerp(GOLD, right ? k : 0);
    });
  };

  // ── 장면 4: 딱 보기 → 바구니 ──
  const meas = new THREE.Group(); g.add(meas);
  const bG = cyl(.62, .45, .5, '#fbbf24', 1.7, .25, .4), bS = cyl(.62, .45, .5, '#9ca3af', -1.7, .25, .4); meas.add(bG, bS);
  const OUT = [5, 5, 5, 2, 5, 5, 5, 5], TM = i => .8 + i * 1.25;
  const drops = OUT.map(o => { const b = ball(.16, o === ANS ? '#fbbf24' : '#9ca3af'); meas.add(b); return b; });
  const burst = mesh(new THREE.TorusGeometry(1, .04, 8, 48), emat('#fde047', 1), 0, PY, 0); meas.add(burst);
  const setMeasure = t => {
    let shown = -1, nG = 0, nS = 0;
    OUT.forEach((o, i) => {
      const a = clamp((t - TM(i)) / .6, 0, 1), b = drops[i];
      if (t >= TM(i) && t < TM(i) + 1.05) shown = i;
      const n = o === ANS ? nG++ : nS++, bx = o === ANS ? 1.7 : -1.7;
      const end = V(bx + ((n % 3) - 1) * .3, .62 + Math.floor(n / 3) * .3, .4);
      b.visible = a > 0; b.position.copy(V(0, PY - .5, 0)).lerp(end, a); b.position.y += Math.sin(a * Math.PI) * .6;
    });
    const fl = shown >= 0 ? clamp((t - TM(shown)) / .5, 0, 1) : 1;
    burst.visible = fl < 1; burst.scale.setScalar(.6 + 1.8 * fl); burst.material.opacity = 1 - fl; burst.material.transparent = true;
    rings.forEach((r, i) => { if (shown >= 0) r.material.color.copy(bits(OUT[shown])[i] ? GOLD : GREY); else spinCol(r, t, i); r.rotation.y = shown >= 0 ? 0 : t * 4; });
  };

  const lA = label('하나씩 8가지?', .42, '#fde047'), lB = label('딱 맞아!', .5, '#86efac');
  const lC = label('● 빙글 동전 = 하늘색 전자', .38, '#7dd3fc'), lD = label('틀린 길은 잔잔', .4, '#93c5fd'), lE = label('맞는 길은 쑥!', .45, '#fde047');
  const lF = label('맞는 답이 자주!', .45, '#fde047');
  g.add(lA, lB, lC, lD, lE, lF);

  const morph = (t, k) => { // 빙글 동전 → 하늘색 전자
    big.forEach((c, i) => { fade(c, 1 - k); c.rotation.z = t * 10 + i; spinCol(c, t, i); });
    els.forEach((e, i) => { fade(e, k); wobble(e, t + i, .5); });
    rings.forEach((r, i) => { fade(r, k); spinCol(r, t, i); r.rotation.y = t * 4 + i; });
    lC.visible = k > .3; lC.position.set(0, PY + 1.1, 0);
  };

  const draw = (t, ph) => {
    hideAll(lA, lB, lC, lD, lE, lF, ...links);
    ctx.bg(BOOK.sceneBg);
    room.visible = true; wall.visible = false; lab.visible = false; meas.visible = false; chest.visible = true; setChest(0);
    big.forEach(c => c.visible = false); els.forEach(e => e.visible = false); rings.forEach(r => r.visible = false);
    setOpacity(room, 1);
    if (ph === 1) {
      wall.visible = true; setOpacity(wall, 1);
      const found = 0.8 + ANS * 1.0;
      rows.forEach((r, i) => {
        const ta = .8 + i * 1.0; r.visible = t >= ta && i <= ANS;
        r.scale.setScalar(clamp((t - ta) / .3, .01, 1)); r.userData.ring.visible = i === ANS && t >= found + .3;
      });
      setChest(seg(t, found + .3, found + 1.2));
      bori.userData.armR.rotation.z = -1 - .5 * Math.abs(Math.sin(t * 3));
      lA.visible = t < found; lA.position.set(-.6, 4.4, 0);
      lB.visible = t >= found + .3; lB.position.set(3.0, 1.9, .7);
    } else if (ph === 2) {
      const k1 = seg(t, .3, 2.2); // 줄 그림이 흐려지고 큰 동전이 나와요
      wall.visible = k1 < 1; setOpacity(wall, 1 - k1);
      rows.forEach((r, i) => { r.visible = i <= ANS; r.scale.setScalar(1); r.userData.ring.visible = false; });
      big.forEach((c, i) => { c.position.lerpVectors(V(-2.5 + i * .6, 3.4, -.4), V(P[i], PY, 0), k1); c.scale.setScalar(lerp(.6, 1, k1)); });
      morph(t, seg(t, 4, 7));
      if (t > 7.6) links.forEach(l => l.visible = true);
      bori.userData.armR.rotation.z = -1.2;
    } else if (ph === 3) {
      room.visible = true; chest.visible = false; lab.visible = true;
      morph(t, 1); links.forEach(l => l.visible = true);
      setWaves(t, seg(t, 4, 8));
      lC.visible = false;
      lD.visible = t > 4 && t < 9; lD.position.set(-1.9, 4.45, 0);
      lE.visible = t > 7.5; lE.position.set(1.6, 4.45, 0);
    } else if (ph === 4) {
      meas.visible = true;
      morph(t, 1); links.forEach(l => l.visible = true);
      setMeasure(t);
      setChest(seg(t, 10.6, 11.4));
      lF.visible = t > 6; lF.position.set(0, 4.5, 0); if (lF.visible) lC.visible = false;
      lB.visible = t > 10.8; lB.position.set(3.0, 1.9, .7);
    } else { // ph 0: 바뀌는 장면 → 물결
      if (t < 6.5) {
        big.forEach((c, i) => { c.position.set(P[i], PY, 0); c.scale.setScalar(1); });
        morph(t, seg(t, 1, 4));
      } else {
        const u = t - 6.5; lab.visible = true; chest.visible = false;
        morph(t, 1); links.forEach(l => l.visible = true);
        setWaves(t, seg(u, 1.5, 5.5));
        lC.visible = false; lE.visible = u > 4.5; lE.position.set(1.6, 4.45, 0);
      }
    }
    if (naming()) hideAll(lA, lB, lC, lD, lE, lF);
  };
  const elMid = els[1];
  draw.spots = {
    1: [['🔍 하나씩 놓기', [-1.3, 2.6, -.4], 3.8, '동전 순서를 한 줄씩 놓아 봐요', null, { loop: [.8, 4.8], slow: .5 }], ['🔍 보물 상자', chest, 2.6, '맞는 순서면 딱 열려요', null, { loop: [5.4, 7.6], slow: .5 }]],
    2: [['🔍 빙글 동전', [0, PY, 0], 2.6, '빙글 도는 동안은 앞도 뒤도 함께예요', null, { loop: [2, 4], slow: .5 }], ['🔍 바뀌는 동전', [0, PY, 0], 3.6, '동전이 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [3.8, 7.2], slow: .5 }]],
    3: [['🔍 잔잔해지는 길', [-1.35, 1.4, 0], 3.2, '틀린 길 물결은 서로 지워져 잔잔해져요', null, { loop: [4, 8], slow: .5 }], ['🔍 쑥 커지는 길', [BX(ANS), 1.8, 0], 3.2, '맞는 길 물결은 겹쳐서 쑥 커져요', null, { loop: [4, 8], slow: .5 }]],
    4: [['🔍 딱 보기', elMid, 3, '보는 순간 답 하나가 정해져요', null, { loop: [.6, 2.2], slow: .5 }], ['🔍 금색 바구니', [1.7, .8, .4], 2.8, '맞는 답이 자주 모여요', null, { loop: [6, 9.6], slow: .5 }]],
    0: [['🔍 바뀌는 동전', [0, PY, 0], 3.6, '빙글 동전이 하늘색 전자로 바뀌어요', null, { loop: [1, 4.2], slow: .5 }], ['🔍 쑥 커지는 길', [BX(ANS), 1.8, 0], 3.2, '맞는 길 물결은 쑥 커져요', null, { loop: [8, 12], slow: .5 }]],
  };
  draw.cam = {
    1: [[5.6, 1], [8.2, -1]],
    2: [[1.2, 0], [3.8, 1], [7.6, -1]],
    3: [[4.2, 0], [6.4, 1], [9, -1]],
    4: [[.6, 0], [2.4, -1], [8, 1], [10.4, -1]],
    0: [[1.2, 0], [4.6, -1], [9.5, 1], [12.5, -1]],
  };
  return draw;
};
