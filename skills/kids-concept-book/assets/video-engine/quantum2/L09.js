// 양자물리 2권 9. 확률 — "퀀텀은 우연일까, 규칙일까?"
//  ① 보리의 동전: 한 번은 몰라요, 많이 던지면 금색 탑·회색 탑이 반반 → ② 다리: 동전이 그 자리에서 8편의 빨간 공으로,
//  금색 탑 = 쏙 통과 바구니, 회색 탑 = 데굴 튕김 바구니 → ③ 많이 굴리면 열에 하나쯤 금색, 또 해도 비슷(규칙)
//  → ④ 얇은 언덕은 자주, 두꺼운 언덕은 드물게(규칙) → ⑤ 해 속: 하나는 몰라도 알갱이가 아주 많아 날마다 똑같이 빛나요
//  색 짝: 금색 동전 앞 = 금색 바구니 = 쏙 통과 = 해 속 금색 반짝, 회색 동전 뒤 = 회색 바구니 = 데굴 튕김,
//         빨간 공 = 빨간 수소 알갱이(8편), 초록 언덕(8편과 같은 색)
//  (다른 파일의 도우미를 쓰지 않아요: 혼자서 동작. 무작위는 미리 정해 둔 배열이라 되감기해도 같아요)
LESSONS[8] = {
  scene: 'q2_chance', law: '우연일까, 규칙일까', title: '동전과 빨간 공 바구니',
  cam: [0, 1.5, 6.6], tgt: [0, .9, 0], fit: 1.3, T: 19,
  story: '지난번엔 빨간 공이 초록 언덕을 아주 가끔 쏙 통과했지요? 그럼 언제 통과할까요? 정말 우연일까요?',
  watch: [
    ['보리가 동전을 던져요. 금색 앞일까, 회색 뒤일까? 떨어져 봐야 알아요. 그런데 많이 던지니 금색 탑과 회색 탑이 거의 반반!', 12, '🔍 「던진 동전」을 누르면 떨어지는 순간이 천천히 되풀이돼요'],
    ['동전이 그 자리에서 빨간 공으로 바뀌어요. 금색 탑은 쏙 통과 바구니, 회색 탑은 데굴 튕김 바구니예요. 이 공은 통과할까요? 몰라요!', 12, '🔍 「바뀌는 곳」을 누르면 동전이 빨간 공이 되는 순간이 천천히 되풀이돼요'],
    ['공을 많이 굴려 봐요. 하나하나는 몰라도, 열 개에 하나쯤 금색 바구니에 모여요. 또 해도 비슷해요! 이게 규칙이에요.', 14.2, '🔍 「금색 바구니」를 누르면 쌓이는 모습이 천천히 되풀이돼요'],
    ['얇은 초록 언덕은 자주 쏙, 두꺼운 언덕은 아주 드물게 쏙. 얇으면 자주, 두꺼우면 드물게. 이것도 규칙이에요!', 13.5, '🔍 「얇은 언덕」과 「두꺼운 언덕」을 눌러 금색 바구니를 비교해 봐요'],
    ['해 속에서도 똑같아요! 알갱이 하나하나는 언제 쏙 합쳐질지 몰라요. 그래도 알갱이가 아주아주 많아서 해는 날마다 똑같이 빛나요.', 13, '🔍 「금색 바구니」를 누르면 날마다 같은 높이로 차는 모습이 되풀이돼요'],
  ],
  q: '보리가 빨간 공 하나를 굴리면, 통과할지 알 수 있나요?',
  choices: [['🤷', '아무도 몰라요!'], ['🐻', '보리는 알 수 있어요!'], ['✅', '언제나 통과해요!']], answer: 0,
  hint: '빨간 공이 언덕에 올라갈 때 "몰라요!"가 떴지요? 굴려 봐야 알아요.',
  q2: '얇은 초록 언덕과 두꺼운 언덕, 금색 바구니는?',
  choices2: [['🟡', '얇은 쪽이 많아요!'], ['⚖️', '둘이 똑같아요!'], ['⛰️', '두꺼운 쪽이 많아요!']], answer2: 0,
  hint2: '얇은 언덕 쪽 금색 바구니가 더 높이 쌓였지요?',
  kid: '하나는 몰라도 많으면 알아요!',
  name: { term: '확률', kid: '얼마나 자주', what: '한 번은 아무도 몰라요. 그래도 여러 번 하면 얼마나 자주 일어나는지는 규칙대로 정해져 있어요. 양자 세상도 그래요!' },
  habit: '궁금한 건 여러 번 해 보고 세어 봐요. 놀이 차례는 가위바위보로 공평하게 정해요.',
  adult: '어른용 · 확률(probability): 양자역학에서 개별 사건(이 입자가 지금 장벽을 통과할지)은 본질적으로 무작위이고, 일어날 확률만 정확히 정해진다(보른 규칙: 확률 = 파동함수 진폭의 제곱). 터널링 확률은 장벽이 두껍고 높을수록 지수적으로 줄어든다(T ≈ e^(−2κd)). 아인슈타인은 "신은 주사위를 던지지 않는다"며 숨은 변수를 기대했지만, 벨 부등식 실험(2022 노벨 물리학상: 아스페·클라우저·차일링거)이 국소적 숨은 변수를 배제했다. 방사성 붕괴도 같은 예: 원자 하나가 언제 붕괴할지는 모르지만 반감기는 정확하다. 태양에는 양성자가 약 10^57개나 있어, 하나하나의 터널링은 드물어도 전체 핵융합은 꾸준해 날마다 같은 밝기로 빛난다. 비유: 동전 앞 = 통과, 바구니 높이 = 상대 빈도, 언덕 두께 = 장벽 두께.',
};

SCENES.q2_chance = (g, ctx) => {
  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } };
  const C_RED = '#ef4444', C_HILL = '#86efac', GOLD = '#fbbf24', GREY = '#9ca3af';
  const BG_DAY = new THREE.Color(BOOK.sceneBg), BG_Q = new THREE.Color('#ede9fe'), BG_SUN = new THREE.Color('#1c0f2e'), BG_TMP = new THREE.Color();
  const tag = (txt, sz, col) => { const gg = new THREE.Group(), l = label(txt, sz, col), r = l.userData.base[1] * .3, d = ball(r, emat(col, .5)); d.position.x = -l.userData.base[0] / 2 - r * .6; gg.add(l, d); return gg; };
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  // ── 바닥 · 보리 ──
  const ground = floor(9.2, 3.4, '#fde7c4'); g.add(ground);
  const bori = animal('bear', '#c68642', .85); bori.position.set(0, 0, -.35); g.add(bori);

  // ── 공 굴리기 틀(rig): 초록 언덕 + 회색 바구니(튕김) + 금색 바구니(쏙 통과) + 빨간 공 20개 ──
  const domeGeo = new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2);
  function makeRig({ sx = 1, s = 1, pos = [0, 0, 0], critters = true, rb = .17 }) {
    const G = new THREE.Group(); G.position.set(...pos); G.scale.setScalar(s); g.add(G);
    const hw = 1.5 * sx, hh = 1.15, XL = -hw - .5, XM = -hw * .62, XBL = -(hw + 1.3), XBR = hw + 1.3;
    const hillMat = new THREE.MeshStandardMaterial({ color: C_HILL, roughness: .55, transparent: true, opacity: .72 });
    const hill = mesh(domeGeo, hillMat); hill.scale.set(hw, hh, 1.1); G.add(hill);
    const surf = x => (Math.abs(x) < hw ? hh * Math.sqrt(1 - (x / hw) ** 2) : 0);
    const mkBasket = (x, c) => {
      const b = new THREE.Group();
      const wall = mesh(new THREE.CylinderGeometry(.56, .46, .42, 28, 1, true), new THREE.MeshStandardMaterial({ color: c, roughness: .5, side: THREE.DoubleSide }), 0, .21, 0);
      const rim = mesh(new THREE.TorusGeometry(.56, .035, 8, 28), c, 0, .42, 0); rim.rotation.x = Math.PI / 2;
      b.add(wall, cyl(.46, .46, .03, c, 0, .015, 0), rim); b.position.x = x; G.add(b); return b;
    };
    const bL = mkBasket(XBL, GREY), bR = mkBasket(XBR, GOLD);
    const balls = Array.from({ length: 20 }, () => { const b = critters ? critter(rb, C_RED, { squash: 1 }) : ball(rb, C_RED); G.add(b); return b; });
    const yT = surf(XM) + rb;
    const ghost = line([[XM, yT, 0], [XM * .5, yT + .12, .25], [-XM * .5, yT + .12, .25], [-XM, yT, 0]], '#7c3aed', true); G.add(ghost);
    const spark = ball(.2, emat('#fde047', 1)); spark.material.transparent = true; G.add(spark);
    const marker = line([[XBR - .75, 0, .3], [XBR + .75, 0, .3]], GOLD, true); G.add(marker);
    const slot = (pass, k) => V((pass ? XBR : XBL) + ((k % 3) - 1) * rb * 1.9, .3 + rb + Math.floor(k / 3) * rb * 1.8, 0);
    const path = (u, pass, sp) => {
      if (u < .45) { const x = XL + (XM - XL) * Math.sin(Math.PI / 2 * u / .45); return { p: V(x, surf(x) + rb, 0), op: 1 }; }
      if (!pass) {
        const A = XBL + .75;
        if (u < .8) { const v = (u - .45) / .35, x = XM + (A - XM) * (1 - Math.cos(Math.PI / 2 * v)); return { p: V(x, surf(x) + rb, 0), op: 1 }; }
        const w = (Math.min(u, 1) - .8) / .2, p = V(A, rb, 0).lerp(sp, w); p.y += .6 * Math.sin(Math.PI * w); return { p, op: 1 };
      }
      if (u < .53) return { p: V(XM, yT, 0), op: 1 - (u - .45) / .08, tun: 1 };
      if (u < .6) return { p: V(-XM, yT, 0), op: (u - .53) / .07, tun: 2 };
      const A = XBR - .75;
      if (u < .82) { const v = (u - .6) / .22, x = -XM + (A + XM) * Math.sin(Math.PI / 2 * v); return { p: V(x, surf(x) + rb, 0), op: 1 }; }
      const w = (Math.min(u, 1) - .82) / .18, p = V(A, rb, 0).lerp(sp, w); p.y += .6 * Math.sin(Math.PI * w); return { p, op: 1 };
    };
    // sched: [{t0, d, pass}] — 미리 정해 둔 결과. 반환: 지금 굴러가는 공(라벨용)
    function update(t, sched, wob = true) {
      ghost.visible = false; spark.visible = false; let nG = 0, nR = 0, active = null, lastExit = -1;
      balls.forEach((b, i) => {
        const e = sched[i]; if (!e) { b.visible = false; return; }
        const k = e.pass ? nG++ : nR++;
        if (t < e.t0) { b.visible = false; return; }
        const u = (t - e.t0) / e.d, r = path(Math.min(u, 1), e.pass, slot(e.pass, k));
        b.visible = true; b.position.copy(r.p); setOpacity(b, clamp(r.op, 0, 1)); if (wob && critters) wobble(b, t + i, u < 1 ? 1 : .3);
        if (r.tun) ghost.visible = true;
        if (e.pass && u >= .53) lastExit = Math.max(lastExit, e.t0 + .53 * e.d);
        if (u < 1) active = b;
      });
      if (lastExit >= 0) { const a = (t - lastExit) / .5; if (a >= 0 && a < 1) { spark.visible = true; spark.position.set(-XM, yT, .2); spark.scale.setScalar(1 + 3 * a); spark.material.opacity = 1 - a; } }
      return active;
    }
    return { G, hill, hillMat, hw, hh, bL, bR, balls, update, marker, slot, rb, XL, XM, XBL, XBR, surf };
  }
  const mkSched = (n, t0, gap, d, passSet) => Array.from({ length: n }, (_, i) => ({ t0: t0 + i * gap, d, pass: passSet.includes(i) }));

  const main = makeRig({ sx: .85 }), XBL = main.XBL, XBR = main.XBR;
  const S_BRIDGE = [{ t0: 5.4, d: 3, pass: false }, { t0: 8.6, d: 3, pass: true }];
  const S_R1 = mkSched(20, .4, .28, 1.4, [5, 14]), S_R2 = mkSched(20, 7.6, .24, 1.4, [3, 12]);
  const goldTop1 = main.slot(true, 1).y + main.rb + .05; main.marker.position.y = goldTop1;

  // 얇은·두꺼운 언덕 (④)
  const shelf = box(6.4, .08, 1.2, '#d6c4f5', 0, 1.82, 0); g.add(shelf);
  const thin = makeRig({ sx: .42, s: .72, pos: [0, 1.86, 0], critters: false }), thick = makeRig({ sx: 1.2, s: .72, pos: [0, 0, 0], critters: false });
  const S_THIN = mkSched(20, .5, .45, 1.4, [1, 4, 8, 11, 15, 18]), S_THICK = mkSched(20, .5, .45, 1.4, [13]);

  // ── 동전 (①②) ──
  const coinGeo = new THREE.CylinderGeometry(.28, .28, .04, 28);
  const mkCoin = () => { const c = new THREE.Group(); const a = new THREE.Mesh(coinGeo, mat(GOLD)), b = new THREE.Mesh(coinGeo, mat(GREY)); a.position.y = .02; b.position.y = -.02; c.add(a, b); g.add(c); return c; };
  const FLIPS = [1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0]; // 1 = 금색 앞, 0 = 회색 뒤 (6 : 6)
  const coins = FLIPS.map(mkCoin), mcoin = mkCoin();
  const H = V(.38, 1.0, .25);
  const coinSlot = i => { let k = 0; for (let j = 0; j < i; j++) if (FLIPS[j] === FLIPS[i]) k++; return V(FLIPS[i] ? XBR : XBL, .045 + k * .085, 0); };
  const flipStart = i => (i === 0 ? .6 : 4.2 + (i - 1) * .6);
  function coinScene(t) {
    coins.forEach((c, i) => {
      const out = FLIPS[i], end = coinSlot(i), up = out ? 0 : Math.PI; c.visible = true; c.rotation.set(0, 0, 0);
      if (i === 0) {
        if (t < .6) { c.visible = false; return; }
        if (t < 2.8) { const u = (t - .6) / 2.2; c.position.copy(H); c.position.y += 1.8 * Math.sin(Math.PI * u); c.rotation.x = u * (6 * Math.PI + up); return; }
        if (t < 3.6) { c.position.copy(H); c.rotation.x = up; return; }
        if (t < 4.2) { const w = (t - 3.6) / .6; c.position.copy(H).lerp(end, w); c.position.y += .7 * Math.sin(Math.PI * w); c.rotation.x = up; return; }
        c.position.copy(end); c.rotation.x = up; return;
      }
      const s = flipStart(i);
      if (t < s) { c.visible = false; return; }
      const u = Math.min(1, (t - s) / .9);
      c.position.copy(H).lerp(end, u); c.position.y += 1.2 * Math.sin(Math.PI * u); c.rotation.x = u * (4 * Math.PI + up);
    });
    let throwing = false; FLIPS.forEach((_, i) => { const s = flipStart(i); if (t > s - .15 && t < s + .2) throwing = true; });
    bori.userData.armR.rotation.z = throwing ? -2.3 : -.3; waddle(bori, t, .1);
  }
  const towersFull = () => coins.forEach((c, i) => { c.visible = true; c.position.copy(coinSlot(i)); c.rotation.set(FLIPS[i] ? 0 : Math.PI, 0, 0); });

  // ── 해 속 (⑤) ──
  const stars = starField(260, 24); g.add(stars);
  const glowM = new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: .45, depthWrite: false });
  const glow = mesh(new THREE.SphereGeometry(3, 40, 24), glowM, -.7, 1.1, -3.6); g.add(glow);
  const SC = V(-.7, 1.15, 0);
  const parts = Array.from({ length: 26 }, (_, i) => {
    const a = rnd() * Math.PI * 2, r = 1.5 * Math.sqrt(rnd());
    const p = critter(.17, C_RED, { squash: 1 }); p.userData.base = V(SC.x + r * Math.cos(a), SC.y + r * Math.sin(a) * .9, (rnd() - .5) * .6); p.userData.ph = rnd() * 6; g.add(p); return p;
  });
  const partPos = (i, t) => { const p = parts[i]; return p.userData.base.clone().add(V(.07 * Math.sin(t * 3 + p.userData.ph), .07 * Math.cos(t * 2.6 + p.userData.ph), 0)); };
  const DAYS = [[.5, 4.3], [4.5, 8.3], [8.5, 12.3]], PER = 14;
  const EVENTS = []; DAYS.forEach(([a, b]) => { for (let k = 0; k < PER; k++) EVENTS.push({ t: a + (k + .5) * (b - a - .6) / PER + (rnd() - .5) * .14, p: Math.floor(rnd() * parts.length) }); });
  const sparks = Array.from({ length: 4 }, () => { const f = ball(.2, emat(GOLD, 1)); f.material.transparent = true; g.add(f); return f; });
  const dots = Array.from({ length: 4 }, () => { const d = ball(.07, emat(GOLD, .9)); g.add(d); return d; });
  const SB = V(2.45, .35, 0);
  const sunBasket = new THREE.Group();
  { const wall = mesh(new THREE.CylinderGeometry(.56, .46, .6, 28, 1, true), new THREE.MeshStandardMaterial({ color: GOLD, roughness: .5, side: THREE.DoubleSide }), 0, .3, 0); const rim = mesh(new THREE.TorusGeometry(.56, .035, 8, 28), GOLD, 0, .6, 0); rim.rotation.x = Math.PI / 2; sunBasket.add(wall, cyl(.46, .46, .03, GOLD, 0, .015, 0), rim); }
  sunBasket.position.copy(SB); g.add(sunBasket);
  const fill = cyl(.47, .47, 1, emat('#fde047', .6)); g.add(fill);
  const dayLine = line([[SB.x - .75, 0, .3], [SB.x + .75, 0, .3]], '#fde047', true); g.add(dayLine);
  const dayDots = [0, 1, 2].map(d => { const m = ball(.09, mat('#6b7280')); m.position.set(SB.x + (d - 1) * .34, SB.y - .28, 0); g.add(m); return m; });
  const LEVEL_PER = .036;
  function sunScene(t) {
    parts.forEach((p, i) => { p.visible = true; p.position.copy(partPos(i, t)); wobble(p, t + i, .5); });
    EVENTS.forEach((e, k) => {
      const a = (t - e.t) / .5, f = sparks[k % 4];
      if (a >= 0 && a < 1) { f.visible = true; f.position.copy(partPos(e.p, t)).add(V(0, 0, .25)); f.scale.setScalar(.6 + 2.2 * a); f.material.opacity = 1 - a; }
      const b = (t - e.t - .15) / .6, d = dots[k % 4];
      if (b >= 0 && b < 1) { d.visible = true; const p = partPos(e.p, e.t).lerp(V(SB.x, SB.y + .9, 0), b); p.y += .8 * Math.sin(Math.PI * b); d.position.copy(p); }
    });
    let di = DAYS.findIndex(([a, b]) => t >= a && t < b + .2); if (di < 0) di = t < .5 ? 0 : 2;
    const n = EVENTS.filter(e => e.t + .75 <= t && e.t >= DAYS[di][0] - .1 && e.t < DAYS[di][1]).length;
    const h = Math.max(.001, n * LEVEL_PER); fill.visible = n > 0; fill.scale.set(1, h, 1); fill.position.set(SB.x, SB.y + .03 + h / 2, 0);
    dayLine.visible = t > DAYS[1][0]; dayLine.position.y = SB.y + .03 + PER * LEVEL_PER;
    dayDots.forEach((m, d) => { m.material.color.set(d <= di && t >= DAYS[d][0] ? GOLD : '#6b7280'); });
    glowM.opacity = .42 + .04 * Math.sin(t * 2);
  }

  // ── 라벨 (한 화면 2개까지) ──
  const lUnknown = label('앞? 뒤? 몰라요!', .48, '#fde047'), lHalf = label('많이 던지면 반반!', .46, '#fde047');
  const tGoldCoin = tag('금색 앞', .38, GOLD), tGreyCoin = tag('회색 뒤', .38, GREY);
  const tGoldB = tag('금색 = 쏙 통과', .36, GOLD), tGreyB = tag('회색 = 데굴 튕김', .36, GREY);
  const lQ = label('통과할까? 몰라요!', .4, '#fde047'), lPop = label('이번엔 쏙!', .44, '#c4b5fd');
  const lEach = label('하나하나는 몰라요', .42, '#fde047'), lAgain = label('또 해도 비슷해요!', .46, '#fde047');
  const tThin = tag('얇은 언덕', .38, C_HILL), tThick = tag('두꺼운 언덕', .38, C_HILL), lRule = label('얇으면 자주, 두꺼우면 드물게!', .4, '#fde047');
  const tSpark = tag('금색 반짝 = 쏙 합쳐짐', .36, GOLD), lWhen = label('하나는 언제일지 몰라요', .4, '#fde047'), lDaily = label('날마다 똑같이 빛나요!', .46, '#fde047');
  lUnknown.position.set(0, 3.05, 0); lHalf.position.set(0, 2.75, 0);
  tGoldCoin.position.set(XBR - .2, 1.05, .3); tGreyCoin.position.set(XBL + .4, 1.05, .3);
  tGoldB.position.set(XBR - 1.0, 1.95, .3); tGreyB.position.set(XBL + 1.1, 1.55, .3);
  lPop.position.set(1.4, 2.0, .3); lEach.position.set(0, 2.55, .3); lAgain.position.set(1.0, 2.75, .3);
  tThin.position.set(.9, 3.55, .3); tThick.position.set(.9, 1.55, .3); lRule.position.set(0, 3.85, .3);
  tSpark.position.set(-.3, 3.05, .3); lWhen.position.set(-.3, 3.05, .3); lDaily.position.set(0, 3.05, .3);
  const labels = [lUnknown, lHalf, tGoldCoin, tGreyCoin, tGoldB, tGreyB, lQ, lPop, lEach, lAgain, tThin, tThick, lRule, tSpark, lWhen, lDaily];
  g.add(...labels);

  const allBalls = [...main.balls, ...thin.balls, ...thick.balls];
  function reset() {
    hideAll(...labels, ...coins, mcoin, ...allBalls, ...parts, ...sparks, ...dots, ...dayDots, fill, dayLine, sunBasket, stars, glow, shelf,
      main.G, thin.G, thick.G, main.marker, thin.marker, thick.marker, ground, bori);
    setOpacity(bori, 1); coins.forEach(c => setOpacity(c, 1)); setOpacity(mcoin, 1); setOpacity(ground, 1);
    setOpacity(main.bL, 1); setOpacity(main.bR, 1); main.hillMat.opacity = .72; main.hill.scale.y = main.hh; showAll(main.hill, main.bL, main.bR); main.balls[0].scale.setScalar(1);
    bori.userData.armR.rotation.z = -.3;
  }
  const daySet = () => { ctx.bg(BG_DAY); showAll(ground, bori); };

  // ① 동전
  function sc1(t, lab) {
    daySet(); coinScene(t);
    lUnknown.visible = lab && t > 1 && t < 3.6;
    tGoldCoin.visible = tGreyCoin.visible = lab && t > 4.2 && t < 10.6;
    lHalf.visible = lab && t > 10.6;
  }
  // ② 다리: 동전 → 빨간 공, 탑 → 바구니, 보리 자리에 초록 언덕
  function sc2(t, lab) {
    const kBg = seg(t, .5, 2.5); ctx.bg(BG_TMP.copy(BG_DAY).lerp(BG_Q, kBg));
    ground.visible = true;
    bori.visible = kBg < .99; setOpacity(bori, 1 - kBg); bori.userData.armR.rotation.z = -.3;
    const kT = seg(t, 1.5, 3.5);
    if (kT < .99) { towersFull(); coins.forEach(c => setOpacity(c, 1 - kT)); }
    main.G.visible = true;
    const kB = Math.max(.01, kT); setOpacity(main.bL, kT); setOpacity(main.bR, kT); main.bL.visible = main.bR.visible = kT > .01;
    const kH = seg(t, 2.5, 4.5); main.hill.visible = kH > .01; main.hill.scale.y = main.hh * Math.max(.01, kH); main.hillMat.opacity = .72 * kH; void kB;
    // 가운데 동전이 출발점으로 가며 빨간 공으로 바뀌어요
    const b0 = main.balls[0], start = V(main.XL, main.rb, 0);
    if (t < 5.4) {
      const kM = seg(t, 3, 4.6);
      if (kM < .99 && t > .5) {
        mcoin.visible = true; setOpacity(mcoin, 1 - kM);
        const w = seg(t, 1.8, 3); mcoin.position.copy(H).lerp(start, w); mcoin.position.y += .5 * Math.sin(Math.PI * w); mcoin.rotation.set(t * 3, 0, 0);
      }
      main.update(-1, []);
      b0.visible = kM > .01; b0.position.copy(start); setOpacity(b0, kM); b0.scale.setScalar(Math.max(.01, kM)); wobble(b0, t, .6);
    } else {
      b0.scale.setScalar(1);
      const act = main.update(t, S_BRIDGE);
      const q = (t > 5.4 && t < 6.9) || (t > 8.6 && t < 10.1);
      lQ.visible = lab && q && !!act; if (lQ.visible) lQ.position.copy(act.position).add(V(.3, .75, .3));
      lPop.visible = lab && t > 10.2;
    }
    tGoldB.visible = tGreyB.visible = lab && t > 3.8 && t < 7.2;
  }
  // ③ 많이 굴리기: 1번, 2번 (금색 점선 = 1번 높이)
  function sc3(t, lab, onlyR1 = false) {
    ctx.bg(BG_Q); ground.visible = true; main.G.visible = true;
    const r2 = !onlyR1 && t >= 7.4;
    main.update(t, r2 ? S_R2 : S_R1);
    main.marker.visible = r2;
    lEach.visible = lab && t > .8 && t < 6.8; lAgain.visible = lab && t > 12.4 && !onlyR1;
  }
  // ④ 얇은 언덕 · 두꺼운 언덕
  function sc4(t, lab) {
    ctx.bg(BG_Q); ground.visible = true; shelf.visible = true; thin.G.visible = thick.G.visible = true;
    thin.update(t, S_THIN, false); thick.update(t, S_THICK, false);
    tThin.visible = tThick.visible = lab && t < 10.8;
    lRule.visible = lab && t >= 10.8;
  }
  // ⑤ 해 속
  function sc5(t, lab) {
    ctx.bg(BG_SUN); stars.visible = glow.visible = sunBasket.visible = true; showAll(...dayDots);
    sunScene(t);
    tSpark.visible = lab && t > .5 && t < 4.3; lWhen.visible = lab && t >= 4.5 && t < 8.4; lDaily.visible = lab && t >= 8.5;
  }

  const draw = (t, ph) => {
    const lab = !naming(); reset();
    if (ph === 1) return sc1(t, lab);
    if (ph === 2) return sc2(t, lab);
    if (ph === 3) return sc3(t, lab);
    if (ph === 4) return sc4(t, lab);
    if (ph === 5) return sc5(t, lab);
    // 요약(문제·이름표 화면): 동전 → 빨간 공·바구니 → 많이 굴리면 열에 하나 → 얇은/두꺼운 언덕
    if (t < 5.5) return sc2(t, lab);
    if (t < 12.6) return sc3(t - 5.5, lab, true);
    return sc4((t - 12.6) * 1.65, lab);
  };

  // 지금 굴러가는 공을 따라가요 (8.6초 전엔 첫 번째 공, 그 뒤엔 두 번째 공)
  const ballSpot = () => () => { let tt = 0; try { tt = tPlay; } catch (e) {} return main.balls[tt < 8.6 ? 0 : 1].getWorldPosition(V()); };
  draw.spots = {
    1: [['🔍 던진 동전', coins[0], 2.6, '금색 앞일지 회색 뒤일지는 떨어져 봐야 알아요', null, { loop: [.6, 3.6], slow: .5 }],
        ['🔍 금색 탑과 회색 탑', [0, .5, 0], 5.6, '많이 던지면 금색 탑과 회색 탑이 거의 같아져요', null, { loop: [4.2, 11.6], slow: .5 }]],
    2: [['🔍 바뀌는 곳', [-1.4, .7, 0], 2.8, '동전이 그 자리에서 빨간 공으로 바뀌어요', null, { loop: [1.8, 5], slow: .5 }],
        ['🔍 몰라요 공', ballSpot(0), 2.8, '이 공은 통과할까요? 굴려 봐야 알아요', null, { loop: [5.4, 11.6], slow: .5 }]],
    3: [['🔍 금색 바구니', [XBR, .6, 0], 2.8, '열 개에 하나쯤 금색 바구니에 모여요', null, { loop: [.4, 7.2], slow: .5 }],
        ['🔍 쏙 통과하는 곳', [0, 1.1, 0], 3, '어떤 공이 쏙 통과할지는 아무도 몰라요', null, { loop: [1.8, 3.4], slow: .5 }]],
    4: [['🔍 얇은 언덕', [0, 2.3, 0], 3.4, '얇은 언덕은 금색 바구니에 자주 쏙', null, { loop: [.5, 10.6], slow: .5 }],
        ['🔍 두꺼운 언덕', [0, .5, 0], 3.6, '두꺼운 언덕은 아주 드물게 쏙', null, { loop: [.5, 10.6], slow: .5 }]],
    5: [['🔍 반짝이는 곳', [SC.x, SC.y, 0], 3, '어느 알갱이가 언제 반짝할지 몰라요', null, { loop: [.6, 4.2], slow: .5 }],
        ['🔍 금색 바구니', [SB.x, SB.y + .5, 0], 2.8, '그래도 날마다 같은 높이까지 차요', null, { loop: [.5, 12.4], slow: .5 }]],
    0: [['🔍 바뀌는 곳', [-1.4, .7, 0], 2.8, '동전이 그 자리에서 빨간 공으로 바뀌어요', null, { loop: [1.8, 5], slow: .5 }],
        ['🔍 금색 바구니', [XBR, .6, 0], 2.8, '열 개에 하나쯤 금색 바구니에 모여요', null, { loop: [5.5, 12.6], slow: .5 }],
        ['🔍 얇은·두꺼운 언덕', [0, 1.4, 0], 5.2, '얇은 언덕 쪽 금색 바구니가 더 높아요', null, { loop: [12.6, 19], slow: .5 }]],
  };
  draw.cam = {
    1: [[.9, 0], [3.7, -1]],
    2: [[2.4, 0], [5.2, -1], [6.4, 1], [11.6, -1]],
    3: [[1.6, 1], [3.4, -1], [11.6, 0], [13.9, -1]],
    4: [[2.2, 0], [6.2, 1], [10.4, -1]],
    5: [[1.2, 0], [4.3, -1], [8.6, 1], [12.5, -1]],
    0: [[2.4, 0], [5.2, -1], [9, 1], [12.4, -1]],
  };
  return draw;
};
