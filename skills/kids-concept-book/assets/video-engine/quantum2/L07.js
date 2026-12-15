// 7. 대기 (지구와 화성의 차이) — 이불 하나로 끝까지:
//  ① 두꺼운 하늘색 이불 vs 얇은 분홍 이불 → ② 따뜻함이 빠져나가요 → ③ 밤바람: 닫힌 보라 창문은 그대로, 열린 창문 쪽 얇은 이불은 휘익
//  → ④ 다리: 이불·창문이 그 자리에서 지구·화성·자석 방패로 바뀌어요 → ⑤ 우주: 해 바람, 지구 방패, 화성 공기가 날아가요
//  색 짝: 하늘색 두꺼운 이불 = 지구 공기 껍질, 분홍 얇은 이불 = 화성 공기 껍질, 보라 창문 = 자석 방패, 노란 밤바람 = 노란 해 바람
//  (Q2C 는 L06.js 에 있어요)
LESSONS[6] = {
  scene: 'q2_air', law: '지구와 화성은 뭐가 다를까', title: '두꺼운 이불, 얇은 이불',
  cam: [0, 1.5, 8.2], tgt: [0, .8, 0], fit: 1.2, T: 15,
  story: '지난번엔 화성 땅이 녹슬어서 빨갰지요? 오늘은 추운 밤, 보리와 두리가 이불을 덮고 누웠어요.',
  watch: [
    ['추운 밤이에요. 보리는 두꺼운 하늘색 이불, 두리는 얇은 분홍 이불을 덮었어요. 두리는 덜덜!', 12],
    ['크게 보면, 두꺼운 이불은 따뜻함을 꼭 잡아 줘요. 얇은 이불은 따뜻함이 술술 빠져나가요.', 11, '🔍 「얇은 이불」을 누르면 따뜻함이 빠져나가는 순간이 천천히 되풀이돼요.'],
    ['노란 밤바람이 불어요! 보라 창문을 닫은 보리 이불은 그대로. 창문이 열린 두리의 얇은 이불은 휘익 날아가요.', 13, '🔍 「날아가는 이불」을 누르면 이불이 휘익 날아가는 순간이 천천히 되풀이돼요.'],
    ['이불을 우주로 옮겨 봐요. 하늘색 두꺼운 이불은 지구, 분홍 얇은 이불은 화성, 보라 창문은 지구의 자석 방패가 돼요.', 11, '🔍 「이불이 지구로」를 누르면 이불이 지구로 바뀌는 순간이 천천히 되풀이돼요.'],
    ['우주에서도 똑같아요! 노란 해 바람이 불어도 보라 방패가 지구의 공기 이불을 지켜요. 방패가 없는 화성은 공기가 날아갔어요.', 16],
    ['⚛️ 양자 한 조각 · 방패 둘레로 들어온 노란 알갱이가 산소 원자를 톡 쳐요. 전자가 계단을 올라갔다가 두 칸 콩 내려오며 초록 빛을 뿅! 그게 오로라예요.', 10, '🔍 「산소 원자 계단」을 누르면 전자가 톡 올라갔다 콩 내려오며 초록 빛이 뿅 나오는 순간이 천천히 되풀이돼요.'],
  ],
  q: '보라 창문을 닫은 보리 이불은 어떻게 됐나요?',
  choices: [['🛏️', '그대로 있어요!'], ['🌬️', '휘익 날아갔어요!'], ['🔥', '이불이 타 버렸어요!']], answer: 0,
  hint: '보라 창문이 노란 밤바람을 어떻게 했는지 떠올려 봐요.',
  q2: '보라 방패가 없는 화성의 분홍 공기 이불은?',
  choices2: [['💨', '바람에 날아갔어요!'], ['🌳', '나무가 쑥쑥 자랐어요!'], ['🧊', '두꺼운 얼음이 됐어요!']], answer2: 0,
  hint2: '창문이 열린 두리의 얇은 이불처럼, 방패 없는 화성의 공기도 노란 해 바람에 날아갔어요.',
  kid: '방패가 없어서 공기가 날아갔어요!',
  name: { term: '대기', kid: '공기 이불', what: '행성을 이불처럼 감싼 공기예요. 지구는 두껍고 자석 방패가 지켜 주지만, 화성은 아주 얇아요!' },
  habit: '추운 밤에는 창문을 꼭 닫고 이불을 덮고 자요.',
  adult: '어른용 · 대기(atmosphere): 행성을 둘러싼 기체층. 화성은 지름이 지구의 약 53%, 질량 약 11%라 내부가 빨리 식었고, 약 40억 년 전 전 지구적 자기장이 사라진 뒤 태양풍에 대기가 깎여 나갔다(NASA MAVEN 관측). 지금 표면 기압은 지구의 약 0.6%(평균 약 610 Pa), 대기의 약 95%가 이산화탄소, 평균 기온 약 −60°C라 액체 물이 표면에 오래 머물지 못한다. 지구는 자기장(자기권)과 두꺼운 대기(질소 78%, 산소 21%)가 열을 붙잡고 바다를 지킨다. 비유: 두꺼운/얇은 이불 = 지구/화성 대기, 보라 창문 = 지구 자기장, 노란 바람 = 태양풍. 양자 한 조각: 오로라의 초록빛(557.7 nm)과 붉은빛(630 nm)은 태양풍 입자에 부딪혀 들뜬 산소 원자의 전자가 더 낮은 에너지 준위로 내려오며 내는 빛이고(정해진 계단 높이만큼의 색), 보랏빛·푸른빛은 질소가 낸다.',
};

SCENES.q2_air = (g, ctx) => {
  const C_THICK = '#7dd3fc', C_THIN = '#fca5a5', C_SHIELD = '#c084fc', C_WIND = '#fde047';
  const BG_ROOM = new THREE.Color('#3b4a7a'), BG_SPACE = new THREE.Color('#0b1026'), BG_TMP = new THREE.Color();
  // 같은 색 동그라미가 붙은 라벨 (생활 장면과 우주 장면에서 똑같이 보여요)
  const tag = (txt, sz, col) => {
    const gg = new THREE.Group(), l = label(txt, sz, col), r = l.userData.base[1] * .3, d = ball(r, emat(col, .5));
    d.position.x = -l.userData.base[0] / 2 - r * .6; gg.add(l, d); return gg;
  };

  // ── 방 (①②③) ──
  const room = new THREE.Group(); g.add(room); room.scale.setScalar(1.3); const RK = 1.3, RW = (x, y, z) => [x * RK, y * RK, z * RK];
  room.add(floor(8, 3.4, '#a5b4fc'));
  // 뒷벽: 창문 두 개 구멍
  const WALL = '#4f5d95', WZ = -1.7, WY = 2.15, BX = [-1.35, 1.35];
  room.add(box(8, 1.55, .1, WALL, 0, .775, WZ), box(8, .85, .1, WALL, 0, 3.175, WZ),
    box(2.05, 1.2, .1, WALL, -2.975, WY, WZ), box(1.5, 1.2, .1, WALL, 0, WY, WZ), box(2.05, 1.2, .1, WALL, 2.975, WY, WZ));
  // 창밖 밤하늘
  room.add(box(9, 4.2, .05, '#1e2a5a', 0, 2, -3.6), ball(.22, emat('#fde68a', .8), 1.65, 2.45, -3.5));
  for (let i = 0; i < 10; i++) room.add(ball(.03, emat('#ffffff', 1), -3 + i * .66, 2.6 + .4 * Math.sin(i * 2.3), -3.55));
  // 창틀 (보라 = 방패 색)
  const frameM = mat(C_SHIELD);
  const frame = x => { for (const [w, h, fx, fy] of [[1.3, .08, 0, .64], [1.3, .08, 0, -.64], [.08, 1.3, -.64, 0], [.08, 1.3, .64, 0]]) room.add(mesh(new THREE.BoxGeometry(w, h, .1), frameM, x + fx, WY + fy, WZ + .06)); };
  frame(BX[0]); frame(BX[1]);
  const glassL = mesh(new THREE.BoxGeometry(1.2, 1.2, .03), tmat('#c7d2fe', .35), BX[0], WY, WZ + .04); room.add(glassL);
  room.add(mesh(new THREE.BoxGeometry(.05, 1.2, .05), frameM, BX[0], WY, WZ + .06), mesh(new THREE.BoxGeometry(1.2, .05, .05), frameM, BX[0], WY, WZ + .06));
  // 오른쪽 창문: 양쪽으로 열리는 창짝
  const pane = (pivotX, dir) => {
    const p = new THREE.Group(); p.position.set(pivotX, WY, WZ + .08);
    p.add(mesh(new THREE.BoxGeometry(.58, 1.18, .03), tmat('#c7d2fe', .35), dir * .29, 0, 0), mesh(new THREE.BoxGeometry(.05, 1.18, .05), frameM, dir * .56, 0, 0));
    room.add(p); return p;
  };
  const paneA = pane(BX[1] - .6, 1), paneB = pane(BX[1] + .6, -1);
  const setOpen = k => { paneA.rotation.y = -1.35 * k; paneB.rotation.y = 1.35 * k; };
  // 침대 두 개
  for (const x of BX) room.add(box(1.7, .35, 1.0, '#a16207', x, .18, 0), box(1.6, .12, .92, '#f8fafc', x, .41, 0), box(.12, .85, 1.0, '#92400e', x - .85, .42, 0), box(.4, .14, .7, '#e0e7ff', x - .55, .54, 0));
  const lie = (a, x) => { a.rotation.z = Math.PI / 2; a.position.set(x + .45, .71, 0); room.add(a); return a; };
  const bori = lie(animal('bear', '#c68642', .75), BX[0]), durri = lie(animal('rabbit', '#f5f5f4', .75), BX[1]);
  const thickM = new THREE.MeshStandardMaterial({ color: C_THICK, transparent: true, opacity: 1, roughness: .6 });
  const thinM = new THREE.MeshStandardMaterial({ color: C_THIN, transparent: true, opacity: .55, roughness: .4, depthWrite: false });
  const thick = new THREE.Group(); thick.add(mesh(new THREE.BoxGeometry(.95, .72, .98), thickM, 0, 0, 0));
  for (let i = 0; i < 3; i++) thick.add(mesh(new THREE.SphereGeometry(.22, 16, 10), thickM, -.3 + .3 * i, .32, 0));
  const THICK0 = V(BX[0] + .33, .82, 0); thick.position.copy(THICK0); room.add(thick);
  const THIN0 = V(BX[1] + .33, .72, 0), THIN1 = V(BX[1] + .7, .07, 1.1);
  const thin = mesh(new THREE.BoxGeometry(.95, .5, .98), thinM, 0, 0, 0); thin.position.copy(THIN0); room.add(thin);
  // 따뜻함 알갱이
  const heatGeo = new THREE.SphereGeometry(.07, 10, 8), WARM = new THREE.Color('#f97316'), COLD = new THREE.Color('#93c5fd');
  const heat = BX.map(() => Array.from({ length: 8 }, () => { const m = new THREE.MeshStandardMaterial({ color: WARM.clone(), emissive: '#7c2d12', emissiveIntensity: .4, transparent: true }); const h = new THREE.Mesh(heatGeo, m); room.add(h); return h; }));
  // 노란 밤바람 (= 노란 해 바람)
  const windM = new THREE.MeshBasicMaterial({ color: C_WIND, transparent: true }), windGeo = new THREE.SphereGeometry(.06, 8, 6);
  const nightWind = Array.from({ length: 24 }, (_, k) => { const w = new THREE.Mesh(windGeo, windM); w.userData.j = V(((k * 7) % 5 - 2) * .14, ((k * 3) % 5 - 2) * .14, 0); room.add(w); return w; });
  // 라벨
  const lThick = tag('두꺼운 이불', .4, C_THICK), lThin = tag('얇은 이불', .4, C_THIN), lCozy = label('포근!', .46, '#fde047'), lBrr = label('덜덜!', .46, '#bfdbfe'), lKeep = label('따뜻함 꼭!', .42, '#fdba74'), lLeak = label('술술 빠져요', .42, '#bae6fd');
  for (const [l, x] of [[lThick, BX[0]], [lCozy, BX[0]], [lKeep, BX[0]], [lThin, BX[1]], [lBrr, BX[1]], [lLeak, BX[1]]]) { l.position.set(x, 1.85, .3); room.add(l); }
  lLeak.position.y = 1.95; lKeep.position.y = 1.6;
  const lClosed = tag('닫힌 창문', .36, C_SHIELD), lOpen = tag('열린 창문', .36, C_SHIELD), lStay = label('그대로!', .46, '#fde047'), lWhoosh = label('휘익!', .5, '#fde047');
  lClosed.position.set(BX[0], 3.05, -1.3); lOpen.position.set(BX[1], 3.05, -1.3); lStay.position.set(BX[0], 1.75, .4); lWhoosh.position.set(BX[1] + .95, 1.35, .9);
  room.add(lClosed, lOpen, lStay, lWhoosh);
  const roomLabels = [lThick, lThin, lCozy, lBrr, lKeep, lLeak, lClosed, lOpen, lStay, lWhoosh];
  const P = V(), A = V(), B = V();

  function roomAt(t, ph, labels) {
    hideAll(...roomLabels);
    const zoom = ph === 2, gust = ph === 3;
    thickM.opacity = zoom ? .32 : 1; thickM.depthWrite = !zoom; thinM.opacity = zoom ? .28 : .55;
    setOpen(gust ? seg(t, .3, 1.3) : 0);
    // 얇은 이불: ③에서 휘익 날아가 바닥에 떨어져요
    const fly = gust ? seg(t, 3.6, 6.4) : 0;
    thin.position.lerpVectors(THIN0, THIN1, fly); thin.position.y += 1.1 * Math.sin(Math.PI * fly);
    thin.rotation.set(.45 * Math.sin(fly * Math.PI * 3), 0, .7 * Math.sin(fly * Math.PI * 2)); thin.scale.set(1, lerp(1, .3, fly), 1);
    thick.position.copy(THICK0); thick.position.y += gust && t > 2 ? .01 * Math.sin(t * 9) : 0;
    const brr = (!zoom && !gust && t > 5) || (gust && t > 6.4);
    durri.position.x = BX[1] + .45 + (brr ? .025 * Math.sin(t * 45) : 0);
    if (!gust) thin.position.x += brr ? .02 * Math.sin(t * 45) : 0;
    bori.userData.head.rotation.x = .08 * Math.sin(t * 1.5);
    // 바람 알갱이 (③만)
    nightWind.forEach((w, k) => {
      const s = ((t - 1.5) * 1.5 + k * .29) % 3.4, side = k % 2;
      w.visible = gust && t > 1.5 && (t - 1.5) * 1.5 + k * .29 > 0;
      if (!w.visible) return;
      const x = BX[side];
      if (side === 0) {           // 닫힌 창문: 유리에 콩 → 튕겨 나가요
        const hit = 1.1;
        const z = s < hit ? -3.4 + s * 1.55 : -3.4 + hit * 1.55 - (s - hit) * 1.4;
        w.position.set(x + w.userData.j.x + (s > hit ? (s - hit) * w.userData.j.x * 2 : 0), WY + w.userData.j.y, z);
        w.visible = s < 2.3;
      } else {                    // 열린 창문: 들어와서 이불 쪽으로
        A.set(x + w.userData.j.x, WY + w.userData.j.y, -3.4); B.set(x + .5 * w.userData.j.x, WY, WZ);
        if (s < 1.1) P.lerpVectors(A, B, s / 1.1);
        else { A.copy(B); B.set(x + .5 + w.userData.j.x * 2, .95 + w.userData.j.y, 1.4); P.lerpVectors(A, B, Math.min(1, (s - 1.1) / 1.6)); }
        w.position.copy(P); w.visible = s < 2.7;
      }
    });
    // 따뜻함 알갱이 (②만)
    heat.forEach((list, side) => list.forEach((h, k) => {
      h.visible = zoom;
      if (!zoom) return;
      const c = V(BX[side] + .33, .82, .1);
      if (side === 0) { h.position.copy(c).add(V(.33 * Math.sin(t * 1.7 + k * 1.3), .22 * Math.sin(t * 2.3 + k * 2.1), .28 * Math.sin(t * 1.1 + k))); h.material.color.copy(WARM); h.material.opacity = 1; }
      else {
        const p = ((t * .45 + k / 8) % 1);
        h.position.copy(c).add(V(.3 * Math.sin(k * 1.9 + t), -.15 + p * 2.4, .25 * Math.cos(k * 1.3)));
        h.material.color.copy(WARM).lerp(COLD, seg(p, .25, .5)); h.material.opacity = 1 - seg(p, .6, 1);
      }
    }));
    if (!labels) return;
    if (ph === 1) { lThick.visible = lThin.visible = t < 4.5; lCozy.visible = lBrr.visible = t > 5.5; }
    if (zoom) lKeep.visible = lLeak.visible = t > 1.5;
    if (gust) { lClosed.visible = lOpen.visible = t < 3.4; lStay.visible = t > 3.8; lWhoosh.visible = t > 3.8 && t < 9.5; }
  }

  // ── 우주 (④⑤): 해 · 지구 · 화성 ──
  const space = new THREE.Group(); g.add(space);
  const stars = starField(300, 25); stars.material.transparent = true; space.add(stars);
  const sun = ball(.42, emat('#facc15', 1), -3.3, .7, 0), sunGlow = mesh(new THREE.SphereGeometry(.62, 20, 12), tmat('#fde047', .25), -3.3, .7, 0); space.add(sun, sunGlow);
  const EC = V(-.9, .7, 0), MC = V(2.3, .7, 0), RS = 1.55;
  const earth = new THREE.Group(); earth.position.copy(EC); space.add(earth);
  const eSpin = new THREE.Group(); earth.add(eSpin); eSpin.add(ball(.95, '#2563eb'));
  const R = Q2C.rnd(5);
  for (let i = 0; i < 12; i++) { const d = V(R() - .5, R() - .5, R() - .5).normalize(); const p = ball(.2 + .15 * R(), i < 8 ? '#22c55e' : '#ffffff'); p.position.copy(d.multiplyScalar(i < 8 ? .88 : .97)); p.scale.set(1, 1, .3); p.lookAt(0, 0, 0); eSpin.add(p); }
  const eAirM = tmat(C_THICK, .35), eAir = mesh(new THREE.SphereGeometry(1.12, 28, 18), eAirM); earth.add(eAir);
  const shieldM = tmat(C_SHIELD, .45);
  const shield = [0, 1, 2].map(i => { const r = mesh(new THREE.TorusGeometry(RS, .022, 6, 64), shieldM); r.rotation.y = i * Math.PI / 3; r.scale.set(1.08, 1, 1); earth.add(r); return r; });
  void shield;
  const mars = new THREE.Group(); mars.position.copy(MC); space.add(mars);
  const mSpin = new THREE.Group(); mars.add(mSpin); mSpin.add(ball(.5, '#c2410c'));
  const mcap = ball(.18, '#f8fafc', 0, .45, 0); mcap.scale.set(1, .35, 1); mSpin.add(mcap);
  for (let i = 0; i < 5; i++) { const d = V(R() - .5, R() - .5, R() - .5).normalize(); const p = ball(.1, '#9a3412'); p.position.copy(d.multiplyScalar(.47)); p.scale.set(1, 1, .3); p.lookAt(0, 0, 0); mSpin.add(p); }
  const mAirM = tmat(C_THIN, .4), mAir = mesh(new THREE.SphereGeometry(.6, 24, 14), mAirM); mars.add(mAir);
  const airDots = Array.from({ length: 10 }, (_, k) => { const m = new THREE.MeshBasicMaterial({ color: C_THIN, transparent: true }); const d = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), m); const a = k / 10 * Math.PI * 2; d.userData.home = V(.66 * Math.cos(a), .66 * Math.sin(a), .2); mars.add(d); return d; });
  const solarGeo = new THREE.SphereGeometry(.05, 8, 6), solarM = new THREE.MeshBasicMaterial({ color: C_WIND, transparent: true });
  const winds2 = Array.from({ length: 34 }, (_, k) => { const w = new THREE.Mesh(solarGeo, solarM); w.userData.y = .7 - 1.5 + 3.0 * ((k * 7) % 34) / 33; w.userData.z = ((k * 5) % 7 - 3) * .08; space.add(w); return w; });
  const lE = label('지구', .48, '#bfdbfe'), lM = label('화성', .44, '#fdba74'), lS = tag('자석 방패!', .42, C_SHIELD), lF = tag('공기가 날아가요', .36, C_THIN), lT = tag('두꺼운 공기 이불', .36, C_THICK), lN = tag('얇은 공기 이불', .34, C_THIN);
  lE.position.set(-.9, 2.55, .3); lS.position.set(-.9, 2.6, .3); lT.position.set(-.9, 2.6, .3); lM.position.set(2.3, 1.65, .3); lF.position.set(2.3, 1.65, .3); lN.position.set(2.3, 1.65, .3);
  space.add(lE, lM, lS, lF, lT, lN);
  const spaceLabels = [lE, lM, lS, lF, lT, lN];
  const p = V(), d = V();
  function spaceAt(t, labels) {
    eSpin.rotation.y = t * .4; mSpin.rotation.y = t * .5;
    const on = t > 3;
    winds2.forEach((w, k) => {
      const x = -2.8 + ((((t - 3) * 2.0 + k * .53) % 6.6) + 6.6) % 6.6;
      w.visible = on && x < 3.9 && (t - 3) * 2.0 + k * .53 > 0;
      p.set(x, w.userData.y, w.userData.z);
      d.subVectors(p, EC); if (d.length() < RS) p.copy(EC).add(d.setLength(RS));
      d.subVectors(p, MC); if (d.length() < .64) p.copy(MC).add(d.setLength(.64));
      w.position.copy(p);
    });
    shieldM.opacity = .35 + (on ? .25 + .15 * Math.sin(t * 6) : 0);
    mAirM.opacity = lerp(.4, .06, seg(t, 6, 11));
    airDots.forEach((dot, k) => {
      const s = t - (6 + k * .5);
      dot.visible = s < 2.5; dot.material.opacity = 1 - seg(s, 1.2, 2.5);
      dot.position.copy(dot.userData.home).add(V(Math.max(0, s) * 1.1, Math.max(0, s) * .15 * (k % 3 - 1), 0));
    });
    hideAll(...spaceLabels);
    if (!labels) return;
    lE.visible = lM.visible = t < 4.5;
    lS.visible = t > 5 && t < 10.5; lF.visible = t > 6 && t < 10.5;
    lT.visible = lN.visible = t > 11;
  }

  // ── 다리 (④): 이불·창문이 그 자리에서 지구·화성·방패로 바뀌어요 ──
  const bridge = new THREE.Group(); g.add(bridge);
  const miniBed = (quiltM, thickQ, kind, col) => {
    const b = new THREE.Group();
    b.add(box(1.7, .35, 1.0, '#a16207', 0, .18, 0), box(1.6, .12, .92, '#f8fafc', 0, .41, 0), box(.12, .85, 1.0, '#92400e', -.85, .42, 0), box(.4, .14, .7, '#e0e7ff', -.55, .54, 0));
    const a = animal(kind, col, .75); a.rotation.z = Math.PI / 2; a.position.set(.45, .71, 0); b.add(a);
    b.add(thickQ ? mesh(new THREE.BoxGeometry(.95, .72, .98), quiltM, .33, .82, 0) : mesh(new THREE.BoxGeometry(.95, .5, .98), quiltM, .33, .72, 0));
    return b;
  };
  const mbL = miniBed(new THREE.MeshStandardMaterial({ color: C_THICK, roughness: .6 }), true, 'bear', '#c68642');
  const mbR = miniBed(new THREE.MeshStandardMaterial({ color: C_THIN, transparent: true, opacity: .6, roughness: .4 }), false, 'rabbit', '#f5f5f4');
  const QL = V(.33, .82, 0), QR = V(.33, .72, 0);
  const placeBed = (b, c, q, s) => { b.scale.setScalar(s); b.position.copy(c).sub(q.clone().multiplyScalar(s)); };
  placeBed(mbL, EC, QL, 1); placeBed(mbR, MC, QR, 1);
  const miniWin = new THREE.Group(); miniWin.position.copy(EC).add(V(-.3, .25, -.7));
  const mwM = mat(C_SHIELD);
  for (const [w, h, fx, fy] of [[2.1, .09, 0, .8], [2.1, .09, 0, -.8], [.09, 1.68, -1.05, 0], [.09, 1.68, 1.05, 0], [.05, 1.6, 0, 0], [2.1, .05, 0, 0]]) miniWin.add(mesh(new THREE.BoxGeometry(w, h, .06), mwM, fx, fy, 0));
  miniWin.add(mesh(new THREE.BoxGeometry(2.05, 1.58, .02), tmat('#c7d2fe', .3), 0, 0, -.02));
  bridge.add(mbL, mbR, miniWin);
  const bL = tag('두꺼운 이불', .36, C_THICK), bR = tag('얇은 이불', .36, C_THIN), bW = tag('보라 창문 → 자석 방패', .34, C_SHIELD), bE = tag('지구의 공기 이불', .34, C_THICK), bM = tag('화성의 공기 이불', .32, C_THIN);
  bL.position.set(EC.x - .3, 1.75, .4); bR.position.set(MC.x - .3, 1.55, .4); bW.position.set(.4, 2.75, .4); bE.position.set(EC.x, 2.55, .4); bM.position.set(MC.x, 1.65, .4);
  bridge.add(bL, bR, bW, bE, bM);
  function bridgeAt(t, labels) {
    const k = seg(t, 2.5, 6.5);
    spaceAt(Math.max(0, t - 4.5), false);
    const s = lerp(.15, 1, k);
    earth.scale.setScalar(s); mars.scale.setScalar(s);
    shieldM.opacity *= seg(t, 4, 6.5); eAirM.opacity = .35 * k; mAirM.opacity = Math.min(mAirM.opacity, .4 * k + .02);
    stars.material.opacity = k; sun.scale.setScalar(Math.max(.01, k)); sunGlow.scale.setScalar(Math.max(.01, k));
    setOpacity(mbL, 1 - k); setOpacity(mbR, 1 - k);
    placeBed(mbL, EC, QL, lerp(1, .35, k)); placeBed(mbR, MC, QR, lerp(1, .35, k));
    mbL.visible = mbR.visible = k < .99;
    // 창문이 커지며 지구 둘레 방패로
    const kw = seg(t, 3.5, 6.5); miniWin.scale.setScalar(lerp(1, 1.6, kw)); miniWin.position.copy(EC).add(V(-.3 * (1 - kw), .25 * (1 - kw), -.7)); setOpacity(miniWin, 1 - kw); miniWin.visible = kw < .99;
    ctx.bg(BG_TMP.copy(BG_ROOM).lerp(BG_SPACE, k));
    hideAll(bL, bR, bW, bE, bM);
    if (!labels) return;
    bL.visible = bR.visible = t < 2.6;
    bW.visible = t > 3.6 && t < 6.6;
    bE.visible = bM.visible = t > 6.8;
  }
  const resetSpace = () => { earth.scale.setScalar(1); mars.scale.setScalar(1); stars.material.opacity = 1; sun.scale.setScalar(1); sunGlow.scale.setScalar(1); eAirM.opacity = .35; };

  // ── ⑥ 양자 한 조각: 오로라 = 산소 원자 속 전자가 계단을 두 칸 콩 내려오며 내는 초록 빛 ──
  const C_AUR = '#4ade80', C_E = '#38bdf8';
  const aur = new THREE.Group(); earth.add(aur);
  const aurRingM = new THREE.MeshStandardMaterial({ color: C_AUR, emissive: C_AUR, emissiveIntensity: .9, transparent: true, opacity: 0 });
  const aurRing = mesh(new THREE.TorusGeometry(.42, .05, 8, 40), aurRingM, 0, .9, 0); aurRing.rotation.x = Math.PI / 2;
  const aurCurM = new THREE.MeshBasicMaterial({ color: C_AUR, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const aurCur = mesh(new THREE.CylinderGeometry(.42, .52, .38, 32, 1, true), aurCurM, 0, 1.05, 0);
  aur.add(aurRing, aurCur);
  const poleWinds = Array.from({ length: 6 }, (_, k) => { const w = new THREE.Mesh(solarGeo, solarM); w.userData.j = (k % 3 - 1) * .18; aur.add(w); return w; });
  const PW0 = V(-2.6, 1.5, 0), PW1 = V(-1.1, 2.15, 0), PW2 = V(0, 1.02, 0);
  const MAG = new THREE.Group(); MAG.position.set(2.0, 1.55, .5); aur.add(MAG);
  MAG.add(mesh(new THREE.CircleGeometry(.8, 40), new THREE.MeshBasicMaterial({ color: '#16204a', transparent: true, opacity: .92 }), 0, 0, -.02));
  MAG.add(mesh(new THREE.TorusGeometry(.8, .03, 8, 48), emat('#e5e7eb', .4)));
  const oAtom = atomBall('O', 1.15, true); oAtom.position.set(-.4, -.05, .05); MAG.add(oAtom);
  const STEP_Y = [-.45, -.15, .15], STEP_X = [.12, .34, .56], STEP_C = ['#fef3c7', '#fde68a', '#fbbf24'];
  STEP_Y.forEach((top, i) => MAG.add(box(.22, top + .62, .14, STEP_C[i], STEP_X[i], (top - .62) / 2, 0)));
  const eM = emat(C_E, .8), elec = ball(.075, eM); MAG.add(elec);
  for (const sx of [-1, 1]) elec.add(ball(.016, '#1f2937', sx * .028, .02, .07));
  const hitP = ball(.05, emat('#fde047', 1)); MAG.add(hitP);
  const grn = ball(.13, emat(C_AUR, 1)); aur.add(grn);
  const zap = ball(.16, tmat('#fde047', .7)); MAG.add(zap);
  const magLine = line([[0, 1.0, 0], [1.22, 1.4, .5]], '#e5e7eb', true); aur.add(magLine);
  const lO = tag('산소 원자', .3, '#ef4444'), lG = tag('초록 빛 뿅!', .34, C_AUR), lA = tag('오로라', .34, C_AUR);
  lO.position.set(2.0, 2.45, .5); lG.position.set(.9, 2.35, .5); lA.position.set(0, 1.62, .3); aur.add(lO, lG, lA);
  const stepPos = i => V(STEP_X[i], STEP_Y[i] + .075, .06);
  const MAGW = () => aur.localToWorld(MAG.position.clone()), POLEW = () => aur.localToWorld(V(0, 1.0, 0));
  function auroraAt(t, labels) {
    resetSpace(); spaceAt(t + 5, false);
    poleWinds.forEach((w, k) => {
      const u = ((t * .45 + k / 6) % 1); w.visible = true;
      const a = PW0.clone().lerp(PW1, u), b = PW1.clone().lerp(PW2, u); w.position.copy(a.lerp(b, u)); w.position.z += w.userData.j;
    });
    const glow = seg(t, .3, 1.8), boost = Math.exp(-((t - 7.6) ** 2) * 3);
    aurRingM.opacity = .55 * glow + .4 * boost; aurCurM.opacity = (.22 * glow + .3 * boost) * (1 + .15 * Math.sin(t * 7));
    aurRing.scale.setScalar(1 + .25 * boost);
    const mk = seg(t, 1.6, 2.6); MAG.visible = mk > .01; MAG.scale.setScalar(Math.max(.01, mk)); magLine.visible = mk > .5;
    const s0 = stepPos(0), s2 = stepPos(2);
    hitP.visible = t > 2.8 && t < 3.5; hitP.position.copy(V(-.85, .55, .06).lerp(s0, seg(t, 2.8, 3.5)));
    zap.visible = (t > 3.45 && t < 3.75) || (t > 5.35 && t < 5.65); zap.position.copy(s0);
    if (t < 3.5) elec.position.copy(s0);
    else if (t < 4.1) { const u = seg(t, 3.5, 4.1); elec.position.copy(s0).lerp(s2, u); elec.position.y += .25 * Math.sin(Math.PI * u); }
    else if (t < 5.0) elec.position.copy(s2);
    else if (t < 5.5) { const u = seg(t, 5.0, 5.5); elec.position.copy(s2).lerp(s0, u); elec.position.y += .12 * Math.sin(Math.PI * u); }
    else elec.position.copy(s0);
    eM.emissiveIntensity = t > 4.1 && t < 5.0 ? 1.4 + .4 * Math.sin(t * 20) : .8;
    const gU = seg(t, 5.4, 7.4); grn.visible = t > 5.4 && t < 7.5;
    const from = MAG.position.clone().add(s0.clone().multiplyScalar(MAG.scale.x)), to = V(0, 1.0, 0);
    grn.position.copy(from).lerp(to, gU); grn.position.y += .5 * Math.sin(Math.PI * gU); grn.scale.setScalar(1 + .2 * Math.sin(t * 15));
    hideAll(lO, lG, lA);
    if (!labels) return;
    lA.visible = (t > .6 && t < 2.6) || t > 7.4; lO.visible = t > 2.6 && t < 5.4; lG.visible = t > 5.4 && t < 7.6;
  }

  const draw = (t, ph) => {
    const lab = !Q2C.naming();
    let mode_ = 'room';
    if (ph === 1 || ph === 2 || ph === 3) roomAt(t, ph, lab);
    else if (ph === 4) { mode_ = 'bridge'; bridgeAt(t, lab); }
    else if (ph === 5) { mode_ = 'space'; resetSpace(); spaceAt(t, lab); }
    else if (ph === 6) { mode_ = 'space'; auroraAt(t, lab); }
    else if (t < 7) { mode_ = 'bridge'; bridgeAt(t + 1.5, lab); }          // 요약: 이불 → 지구·화성 → 해 바람
    else { mode_ = 'space'; resetSpace(); spaceAt(4 + (t - 7), lab); }
    room.visible = mode_ === 'room'; space.visible = mode_ !== 'room'; bridge.visible = mode_ === 'bridge';
    aur.visible = ph === 6; mars.visible = ph !== 6;
    if (mode_ === 'room') ctx.bg(BG_ROOM); else if (mode_ === 'space') ctx.bg(BG_SPACE);
  };
  const thinW = () => room.localToWorld(thin.position.clone());
  draw.spots = {
    1: [['🔍 덜덜 두리', RW(BX[1] + .1, .85, 0), 3, '얇은 분홍 이불을 덮은 두리는 추워서 덜덜 떨어요', null, { loop: [5, 8], slow: .5 }], ['🔍 포근 보리', RW(BX[0] + .1, .85, 0), 3, '두꺼운 하늘색 이불을 덮은 보리는 포근해요']],
    2: [['🔍 얇은 이불', RW(BX[1] + .33, 1.2, 0), 3.4, '따뜻한 알갱이가 얇은 이불을 뚫고 빠져나가 차가워져요', null, { loop: [2.4, 5.4], slow: .5 }], ['🔍 두꺼운 이불', RW(BX[0] + .33, .85, 0), 3, '두꺼운 이불은 따뜻한 알갱이를 꼭 잡아 줘요', null, { loop: [6, 9], slow: .5 }]],
    3: [['🔍 보라 창문', RW(BX[0], WY - .1, -1.2), 3.4, '닫힌 보라 창문이 노란 바람을 콩 튕겨 내요', null, { loop: [1.6, 4.6], slow: .5 }], ['🔍 날아가는 이불', thinW, 3.8, '열린 창문으로 노란 바람이 들어와 얇은 이불이 휘익', null, { loop: [3, 7], slow: .5 }]],
    4: [['🔍 이불이 지구로', earth, 4.6, '하늘색 두꺼운 이불이 지구의 공기 이불이 되고, 보라 창문이 방패가 돼요', null, { loop: [2, 7], slow: .5 }], ['🔍 이불이 화성으로', mars, 3.4, '분홍 얇은 이불이 화성의 얇은 공기 이불이 돼요', null, { loop: [2, 7], slow: .5 }]],
    5: [['🔍 자석 방패', earth, 5.4, '노란 해 바람을 지구의 보라 방패가 옆으로 비켜 내요', null, { loop: [4.5, 8], slow: .5 }], ['🔍 화성 공기', mars, 4.2, '방패가 없는 화성은 바람에 분홍 공기가 조금씩 날아가요', null, { loop: [6, 9.5], slow: .5 }]],
    6: [['🔍 산소 원자 계단', MAGW, 2.9, '노란 알갱이가 톡! 전자가 두 칸 올라갔다가 콩 내려오며 초록 빛이 뿅 나와요', null, { loop: [2.8, 6.0], slow: .5 }], ['🔍 오로라', POLEW, 2.8, '초록 빛 알갱이가 모여 지구 북쪽에 초록 오로라 커튼이 생겨요', null, { loop: [5.4, 8.4], slow: .5 }]],
    0: [['🔍 이불이 지구로', earth, 4.6, '하늘색 이불이 지구의 공기 이불로 바뀌어요', null, { loop: [.5, 5.5], slow: .5 }], ['🔍 화성 공기', mars, 4.2, '방패가 없는 화성은 공기가 날아가요', null, { loop: [9, 13.5], slow: .5 }]],
  };
  draw.cam = {
    2: [[2.2, 0], [5.8, 1], [9.2, -1]],
    3: [[1.6, 0], [4.6, 1], [8.8, -1]],
    4: [[7.2, 0], [9.8, -1]],
    5: [[5, 0], [8.6, 1], [12.4, -1]],
    6: [[2.2, 0], [6.6, 1], [9.2, -1]],
    0: [[9.4, 1], [13.8, -1]],
  };
  return draw;
};
