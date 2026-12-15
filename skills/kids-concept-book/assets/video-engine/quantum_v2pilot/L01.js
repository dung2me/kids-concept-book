// 양자물리 4권 1. 광자 — 공 던지기(가벼운 빨간 솜공 많이 vs 단단한 파란 야구공 하나) → 같은 자리에서 인형=하늘색 전자, 선반=회색 판, 솜공=빨간 빛, 야구공=파란 빛 → 태양광 판: 빛 알갱이가 전자를 톡 → 전구 반짝
// 색 짝: 빨간 솜공 #ef4444 = 빨간 빛 알갱이 / 파란 야구공 #3b82f6 = 파란 빛 알갱이 / 분홍 인형 → 하늘색 전자 #38bdf8 / 나무 선반 → 회색 판 #94a3b8 / 반짝 노랑 #fde047
LESSONS[0] = {
  scene: 'q4_photon', law: '빛은 알갱이로 와요', title: '공 던지기와 빛 알갱이',
  cam: [0, 1.9, 7.6], tgt: [.1, 1.25, 0], fit: 1.15, T: 11,
  story: '이번 권은 진짜 양자 세상이에요! 첫 번째는 빛이에요.',
  ask: '약한 공 많이, 센 공 하나. 누가 이길까?',
  watch: [
    ['말랑 솜공을 많이많이 던져요. 인형은 그대로!', 10, '🔍 「콩! 솜공」을 누르면 솜공이 맞고 튕기는 순간이 천천히 되풀이돼요'],
    ['이번엔 딱딱한 파란 공 딱 하나를 던져요.', 9, '🔍 「파란 공 톡」을 누르면 공이 맞는 순간이 천천히 되풀이돼요'],
    ['솜공은 빨간 빛 알갱이, 파란 공은 파란 빛 알갱이!', 8, '🔍 돋보기를 누르면 공이 빛 알갱이로 바뀌는 순간을 다시 봐요'],
    ['인형은 전자예요. 빨간 빛은 많아도 그대로, 파란 빛은 하나로 톡!', 11, '🔍 「파란 빛 톡」을 누르면 전자가 떨어지는 순간이 천천히 되풀이돼요'],
  ],
  predict: { scene: 1, at: 2.08, q: '딱딱한 공 딱 하나면 인형은?',
    choices: [['👇', '톡 떨어져 버려요!'], ['🧍', '그대로 있어요!'], ['〰️', '흔들리기만 해요!']], answer: 0,
    after: '톡! 인형이 떨어졌어요.' },
  q: '빨간 빛은 왜 많이 와도 전자를 못 떼어 냈을까?',
  choices: [['🤏', '알갱이 힘이 작아서!'], ['🔢', '개수가 아직 모자라서!'], ['🐢', '너무 느릿느릿 와서!']], answer: 0, back: 4,
  hint: '빨간 빛 알갱이가 여러 번 와도 전자는 그대로였어요. 알갱이 하나하나는 어땠을까요?',
  q2: '전자 셋에 파란 빛 알갱이 세 개가 오면?',
  choices2: [['3️⃣', '전자 세 개가 톡!'], ['1️⃣', '전자 한 개만 톡!'], ['💨', '한 개가 멀리 슝!']], answer2: 0,
  hint2: '파란 빛 알갱이 하나가 전자 하나를 톡 떼어 내요. 알갱이가 셋이면 전자도 셋!',
  kid: '빛은 알갱이! 파란 알갱이 하나가 힘이 더 커요.',
  name: { term: '광자', kid: '빛 알갱이', what: '빛은 아주 작은 알갱이로 와요. 파란 빛 알갱이 하나는 빨간 빛 알갱이보다 힘이 커서, 하나만으로도 전자를 톡 떼어 내요!' },
  habit: '해가 쨍한 날에는 모자를 쓰고, 해를 똑바로 쳐다보지 않아요.',
  adult: {
    core: '광자: 빛은 에너지 덩어리(광자)로 오며, 광자 하나의 에너지는 빛의 색(진동수)에 따라 정해진다(E = hf).',
    cond: ['밝기 = 광자의 수, 색 = 광자 하나의 에너지. 아이에게 "세다"는 "밝다"로 들리므로 "알갱이 하나의 힘이 크다"로 말한다.', '금속에서 전자를 떼어 내려면 광자 하나의 에너지가 일정 값(일함수)보다 커야 한다. 빨간 빛은 아무리 밝게 비춰도 전자가 나오지 않고, 파란·보라·자외선은 약하게 비춰도 나온다(광전 효과).', '경계가 되는 색은 금속 종류마다 다르다. 광자 하나는 전자 하나에 에너지를 통째로 준다(그래서 도전 문제: 알갱이 셋 = 전자 셋).'],
    life: '태양 전지, 카메라·휴대폰 이미지 센서, 자동문·가로등 빛 센서가 모두 빛 알갱이가 전자를 떼어 내는 원리를 쓴다.',
    map: '빨간 솜공 = 빨간 빛 광자(에너지 작음), 파란 공 = 파란 빛 광자(에너지 큼, 크기는 같게 그림), 인형·하늘색 공 = 금속 속 전자, 나무 선반 = 금속판',
    more: '아인슈타인이 1905년 광전 효과를 빛 알갱이로 설명했고, 이 업적으로 1921년 노벨 물리학상을 받았다. 플랑크 상수 h ≈ 6.63×10⁻³⁴ J·s. 공 던지기는 비유이며, 공은 무게 차이로 힘이 다르지만 광자는 질량이 없고 진동수가 에너지를 정한다.',
  },
};

SCENES.q4_photon = (g, ctx) => {
  const RED = '#ef4444', BLUE = '#3b82f6', SKY = '#38bdf8', YEL = '#fde047', PLATE = '#94a3b8', WOOD = '#d6a76a';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const lab = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); l.visible = false; return l; };
  const G12 = new THREE.Group(), G3 = new THREE.Group(), G4 = new THREE.Group();
  g.add(G12, G3, G4, floor(9.4, 3.6, '#fde7c4'));
  const DOLL = V(2.5, 1.27, 0), HIT = V(2.38, 1.6, 0), HAND = V(-2.25, 1.1, .2);
  const throwPos = (p0, p1, u, h = 1.2) => p0.clone().lerp(p1, u).add(V(0, h * 4 * u * (1 - u), 0));
  const flG = new THREE.SphereGeometry(.16, 12, 8);
  const mkFlash = (par, c = YEL) => { const m = new THREE.Mesh(flG, new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false })); m.visible = false; par.add(m); return m; };
  const fl = (o, t, t0, pos, s = 1) => { const a = t - t0; o.visible = a >= 0 && a < .45; if (o.visible) { o.position.copy(pos); o.scale.setScalar(s * (1 + 2.4 * a)); o.material.opacity = 1 - a / .45; } };

  // 인형 맞히기 가게 (선반 + 분홍 판 + 인형 + 보리)
  const mkStall = par => {
    const st = new THREE.Group(); par.add(st);
    st.add(box(1.4, .12, .9, WOOD, 2.5, 1.2, 0), box(1.6, 1.5, .08, '#f9a8d4', 2.5, 1.9, -.5), box(1.6, .2, .1, '#f472b6', 2.5, 2.7, -.48));
    for (const x of [1.95, 3.05]) st.add(cyl(.06, .06, 1.2, '#a16207', x, .6, .2));
    const doll = animal('rabbit', '#f9a8d4', .55); doll.position.copy(DOLL); st.add(doll);
    const bori = animal('bear', '#c68642', .95); bori.position.set(-2.7, 0, .2); bori.rotation.y = .7; st.add(bori);
    return { st, doll, bori };
  };

  // ── ①② 공 던지기 ──
  const S1 = mkStall(G12);
  const SOFT = 8, sT = i => .6 + i * .95, F = .8;
  const rest = i => V(1.35 - .3 * (i % 4), .14, .75 + .3 * Math.floor(i / 4));
  const soft = Array.from({ length: SOFT }, () => { const b = ball(.15, RED); b.material.roughness = .95; G12.add(b); return b; });
  const hard = ball(.15, BLUE); hard.material.roughness = .2; hard.material.metalness = .2; G12.add(hard);
  const fH = mkFlash(G12);
  const l1a = lab('● 말랑 빨간 솜공', .36, '#fca5a5', -1.6, 2.5, 0, G12), l1b = lab('많이많이 던져요', .4, YEL, 0, 2.7, 0, G12), l1c = lab('인형은 그대로!', .42, YEL, 1.6, 2.9, 0, G12);
  const l2a = lab('● 딱딱한 파란 공', .36, '#93c5fd', -1.4, 2.5, 0, G12), l2b = lab('톡!', .5, YEL, 2.5, 2.4, .2, G12), l2c = lab('하나로 툭!', .44, YEL, 2.0, 2.7, 0, G12), l2d = lab('하나의 힘이 더 커요!', .42, YEL, .2, 2.9, 0, G12);
  const softAt = (t, i) => {
    const a = t - sT(i), b = soft[i];
    if (a < 0) { b.visible = false; return; } b.visible = true;
    if (a < F) { b.position.copy(throwPos(HAND, HIT, a / F)); return; }
    const k = clamp((a - F) / .6, 0, 1); b.position.copy(HIT.clone().lerp(rest(i), k).add(V(0, .5 * 4 * k * (1 - k), 0)));
  };
  const storyAt = (t, ph) => {
    const bo = S1.bori, d = S1.doll;
    let w = 0; if (ph === 1) for (let i = 0; i < SOFT; i++) w = Math.max(w, clamp(1 - Math.abs(t - sT(i) + .1) / .35, 0, 1)); else w = clamp(1 - Math.abs(t - 1.4) / .4, 0, 1);
    bo.userData.armR.rotation.z = -.2 - 1.4 * w; waddle(bo, t, .1);
    let wig = 0;
    if (ph === 1) {
      for (let i = 0; i < SOFT; i++) { softAt(t, i); const a = t - sT(i) - F; if (a > 0) wig += .16 * Math.exp(-4 * a) * Math.sin(18 * a); }
      hard.visible = false; fH.visible = false;
      d.position.copy(DOLL); d.rotation.set(0, 0, wig);
      const n = nm(); l1a.visible = !n && t < 3; l1b.visible = !n && t > 3 && t < 8.1; l1c.visible = !n && t > 8.1; l2a.visible = l2b.visible = l2c.visible = l2d.visible = false;
      return;
    }
    for (let i = 0; i < SOFT; i++) { soft[i].visible = true; soft[i].position.copy(rest(i)); }
    const tH = 1.5, FH = .7, hitT = tH + FH;
    hard.visible = t > tH - .3;
    if (t < tH) hard.position.copy(HAND);
    else if (t < hitT) hard.position.copy(throwPos(HAND, HIT, (t - tH) / FH, .9));
    else { const k = clamp((t - hitT) / .5, 0, 1); hard.position.copy(HIT.clone().lerp(V(2.1, .13, .5), k).add(V(0, .3 * 4 * k * (1 - k), 0))); }
    fl(fH, t, hitT, HIT, 1.2);
    const k = seg(t, hitT, hitT + .8);
    d.position.set(DOLL.x + 1.1 * k, DOLL.y * (1 - k * k), DOLL.z + .4 * k); d.rotation.set(0, 0, -1.5 * k);
    const n = nm(); l1a.visible = l1b.visible = l1c.visible = false;
    l2a.visible = !n && t < hitT; l2b.visible = !n && t > hitT && t < hitT + .9; l2c.visible = !n && t > hitT + .9 && t < 5.5; l2d.visible = !n && t > 5.5;
  };

  // ── ③ 바뀌는 장면 ──
  const S3 = mkStall(G3);
  const E0 = V(2.5, 1.62, 0), LAMP = V(-2.05, 1.4, 0);
  const plate = new THREE.Group(); G3.add(plate);
  const pm = new THREE.MeshStandardMaterial({ color: PLATE, metalness: .6, roughness: .3 });
  plate.add(mesh(new THREE.BoxGeometry(1.5, .14, 1.0), pm, 2.5, 1.2, 0), mesh(new THREE.CylinderGeometry(.09, .12, 1.2, 16), pm, 2.5, .6, 0));
  const elec = critter(.3, SKY); elec.position.copy(E0); G3.add(elec);
  const lamp = new THREE.Group(); lamp.position.set(-2.6, 1.4, 0); G3.add(lamp);
  const lb = cyl(.28, .34, .7, '#475569'); lb.rotation.z = -Math.PI / 2; lamp.add(lb, cyl(.05, .05, 1.4, '#475569', 0, -.7, 0));
  const lens = cyl(.24, .24, .04, '#e0f2fe', .37, 0, 0); lens.rotation.z = Math.PI / 2; lamp.add(lens);
  const glowG = new THREE.SphereGeometry(.22, 12, 8), coreG = new THREE.SphereGeometry(.1, 14, 10);
  const mkLight = (par, c) => { const o = new THREE.Group(); o.add(new THREE.Mesh(coreG, emat(c, 1.1)), new THREE.Mesh(glowG, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .3, depthWrite: false }))); o.visible = false; par.add(o); return o; };
  const reds = Array.from({ length: 8 }, () => mkLight(G3, RED)), blueL = mkLight(G3, BLUE);
  const f3 = mkFlash(G3);
  const m3a = lab('● 인형 → 하늘색 전자', .36, '#7dd3fc', 2.4, 2.3, .4, G3), m3b = lab('● 빨간 빛', .36, '#fca5a5', -1.2, 2.55, 0, G3);
  const m3c = lab('빨간 빛은 많아도 그대로', .4, YEL, 1.2, 2.95, 0, G3), m3d = lab('● 파란 빛 하나', .36, '#93c5fd', -1.0, 2.55, 0, G3), m3e = lab('톡! 떨어졌어요', .44, YEL, 2.0, 2.65, 0, G3);
  const fadeObj = (o, k) => { o.visible = k > .02; if (o.visible) setOpacity(o, k); };
  const RT = i => 3.0 + i * .45, LF = .55, BT = 7.4, BHIT = BT + LF, SRC = HAND.clone().add(V(.25, .3, 0));
  const bridgeAt = t => {
    const mf = seg(t, .6, 2.4);
    S3.doll.position.copy(DOLL); fadeObj(S3.doll, 1 - mf);
    plate.visible = false; lamp.visible = false;
    { let w = 0; for (let i = 0; i < 8; i++) w = Math.max(w, clamp(1 - Math.abs(t - RT(i) + .05) / .3, 0, 1)); w = Math.max(w, clamp(1 - Math.abs(t - BT + .05) / .3, 0, 1)); S3.bori.userData.armR.rotation.z = -.2 - 1.4 * w; }
    // 전자: 빨간 빛에 콩콩 흔들 → 파란 빛에 톡!
    let wig = 0;
    reds.forEach((o, i) => {
      const a = t - RT(i); o.visible = a > 0 && a < LF + .15;
      if (!o.visible) return;
      if (a < LF) { o.position.copy(throwPos(SRC, E0.clone().add(V(-.3, 0, 0)), a / LF, .6)); o.scale.setScalar(1); }
      else { o.position.copy(E0).add(V(-.3, 0, 0)); o.scale.setScalar(1 - (a - LF) / .15); }
    });
    for (let i = 0; i < 8; i++) { const a = t - RT(i) - LF; if (a > 0) wig += .18 * Math.exp(-5 * a) * Math.sin(20 * a); }
    const a = t - BT; blueL.visible = a > 0 && a < LF; if (blueL.visible) blueL.position.copy(throwPos(SRC, E0.clone().add(V(-.3, 0, 0)), a / LF, .6));
    fl(f3, t, BHIT, E0, 1.4);
    const k = seg(t, BHIT, BHIT + 1.2);
    elec.position.set(E0.x + 1.0 * k, E0.y + 1.2 * Math.sin(k * Math.PI * .5), E0.z + .5 * k);
    elec.rotation.set(0, 0, wig - 2.5 * k);
    fadeObj(elec, mf); wobble(elec, t, .6);
    const n = nm();
    m3a.visible = !n && t > 1.4 && t < 4.4; m3b.visible = !n && t > 3.0 && t < 4.6; m3c.visible = !n && t > 4.6 && t < 7.0;
    m3d.visible = !n && t > 7.1 && t < BHIT; m3e.visible = !n && t > BHIT;
  };

  // ── ③ 공 → 빛 알갱이 (대응 2개) ──
  const G5 = new THREE.Group(); g.add(G5);
  const b5 = animal('bear', '#c68642', .95); b5.position.set(-2.3, 0, .4); b5.rotation.y = .6; G5.add(b5);
  const SP = V(-.5, 1.45, 0), HP = V(1.5, 1.45, 0);
  G5.add(cyl(.28, .34, 1.1, '#e2e8f0', SP.x, .55, 0), cyl(.28, .34, 1.1, '#e2e8f0', HP.x, .55, 0));
  const sb5 = ball(.3, RED); sb5.material.roughness = .95; const hb5 = ball(.3, BLUE); hb5.material.roughness = .2; hb5.material.metalness = .2;
  sb5.position.copy(SP); hb5.position.copy(HP); G5.add(sb5, hb5);
  const rL5 = mkLight(G5, RED), bL5 = mkLight(G5, BLUE);
  const n5a = lab('● 빨간 솜공 → 빨간 빛', .32, '#fca5a5', SP.x, 2.7, 0, G5), n5b = lab('● 파란 공 → 파란 빛', .32, '#93c5fd', HP.x, 2.3, 0, G5);
  const ballsAt = t => {
    const k1 = seg(t, 1.5, 3.5), k2 = seg(t, 4.5, 6.5), bob = .06 * Math.sin(t * 3);
    fadeObj(sb5, 1 - k1); fadeObj(hb5, 1 - k2); sb5.position.y = hb5.position.y = SP.y + bob;
    rL5.visible = k1 > .02; rL5.position.copy(SP).add(V(0, bob, 0)); rL5.scale.setScalar(Math.max(.01, k1) * 2.6);
    bL5.visible = k2 > .02; bL5.position.copy(HP).add(V(0, bob, 0)); bL5.scale.setScalar(Math.max(.01, k2) * 2.6);
    waddle(b5, t, .08); b5.userData.armR.rotation.z = -.2 - .6 * Math.max(0, Math.sin(t * 2));
    const n = nm(); n5a.visible = !n && t > 1.5; n5b.visible = !n && t > 4.5;
  };

  // ── (예전 ④ 태양광 판, v2에서는 쓰지 않음) ──
  const sun = critter(.55, emat(YEL, .9)); sun.position.set(-2.5, 2.7, -.6); G4.add(sun);
  const panel = new THREE.Group(); panel.position.set(-.4, .75, 0); panel.rotation.x = -.55; panel.rotation.z = .25; G4.add(panel);
  panel.add(box(2.2, .08, 1.3, '#1e3a8a', 0, 0, 0));
  for (const x of [-.55, 0, .55]) panel.add(box(.03, .1, 1.3, '#93c5fd', x, .01, 0));
  for (const z of [-.33, .33]) panel.add(box(2.2, .1, .03, '#93c5fd', 0, .01, z));
  G4.add(cyl(.06, .06, .75, '#475569', -.4, .37, 0));
  const NE = 10, PE = k => panel.localToWorld(V(-.8 + .4 * (k % 5), .12, -.3 + .6 * Math.floor(k / 5)));
  panel.updateMatrixWorld(true);
  const ePos = Array.from({ length: NE }, (_, k) => PE(k));
  const BULB = V(2.3, 1.25, .3);
  const wire = [V(.75, .55, .35), V(1.4, .1, .35), V(2.3, .1, .35), V(2.3, .8, .3)];
  for (let i = 0; i < wire.length - 1; i++) G4.add(bond(wire[i], wire[i + 1], .035, '#334155'));
  const bulbM = new THREE.MeshStandardMaterial({ color: '#fef9c3', emissive: YEL, emissiveIntensity: 0, transparent: true, opacity: .9 });
  G4.add(mesh(new THREE.SphereGeometry(.32, 20, 14), bulbM, BULB.x, BULB.y, BULB.z), cyl(.15, .15, .25, '#64748b', BULB.x, BULB.y - .38, BULB.z));
  const halo = mesh(new THREE.SphereGeometry(.6, 16, 12), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: 0, depthWrite: false }), BULB.x, BULB.y, BULB.z); G4.add(halo);
  const bori4 = animal('bear', '#c68642', .9); bori4.position.set(3.05, 0, .7); bori4.rotation.y = -.5; G4.add(bori4);
  const restE = ePos.map(p => { const e = ball(.09, emat(SKY, .5)); e.position.copy(p); G4.add(e); return e; });
  const runE = ePos.map(() => { const e = critter(.11, SKY); e.visible = false; G4.add(e); return e; });
  const lights = ePos.map((_, k) => mkLight(G4, k % 2 ? BLUE : YEL));
  const f4 = ePos.map(() => mkFlash(G4));
  const l4a = lab('빛 알갱이가 전자를 톡!', .42, YEL, -.6, 2.6, 0, G4), l4b = lab('전구가 반짝!', .44, YEL, 1.5, 2.05, .3, G4);
  const HT = k => 1.0 + k * .75 + .6, TRV = 1.4;
  const path = (u) => { const pts = wire, n = pts.length - 1, x = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)); return pts[i].clone().lerp(pts[i + 1], x - i); };
  const solarAt = t => {
    wobble(sun, t, .4);
    let arrived = 0;
    ePos.forEach((p, k) => {
      const t0 = HT(k) - .6, a = t - t0, L = lights[k];
      L.visible = a > 0 && a < .6; if (L.visible) L.position.copy(sun.position.clone().lerp(p, a / .6));
      fl(f4[k], t, HT(k), p, .8);
      const b = t - HT(k), e = runE[k];
      restE[k].visible = !(b > 0 && b < 2.8);
      e.visible = b > 0 && b < .4 + TRV;
      if (e.visible) { if (b < .4) e.position.copy(p).add(V(0, .5 * Math.sin(b / .4 * Math.PI * .5), 0)); else e.position.copy(p.clone().add(V(0, .5, 0)).lerp(path((b - .4) / TRV), Math.min(1, (b - .4) / .3))); wobble(e, t, .8); }
      if (b > .4 + TRV) arrived++;
    });
    const glow = clamp(arrived / 2, 0, 1) * (.85 + .15 * Math.sin(t * 8));
    bulbM.emissiveIntensity = 1.4 * glow; halo.material.opacity = .35 * glow; halo.scale.setScalar(1 + .15 * glow);
    bori4.position.y = glow > .5 ? .22 * Math.abs(Math.sin(t * 6)) : 0; bori4.userData.armR.rotation.z = glow > .5 ? -1.2 - .3 * Math.sin(t * 6) : -.2;
    const n = nm(); l4a.visible = !n && t > 1.4 && t < 5.2; l4b.visible = !n && glow > .5;
  };

  const draw = (t, ph) => {
    G12.visible = ph === 1 || ph === 2; G5.visible = ph === 3; G3.visible = ph === 4 || ph === 0; G4.visible = false;
    if (ph === 1 || ph === 2) storyAt(t, ph); else if (ph === 3) ballsAt(t); else bridgeAt(t);
  };
  const D = [DOLL.x, DOLL.y + .35, 0];
  const bridgeSpots = [
    ['🔍 바뀌는 인형', D, 2.4, '인형이 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [.4, 2.8], slow: .5 }],
    ['🔍 파란 빛 톡', [1.2, 1.6, 0], 3.4, '빨간 빛은 많아도 그대로, 파란 빛 알갱이 하나가 전자를 톡 떼어 내요', null, { loop: [7.1, 9.6], slow: .5 }],
  ];
  draw.spots = {
    1: [['🔍 콩! 솜공', D, 2.6, '가벼운 빨간 솜공은 인형에 맞아도 콩 튕겨 나가요', null, { loop: [1.0, 2.6], slow: .5 }], ['🔍 보리', [-2.7, 1.0, .2], 2.8]],
    2: [['🔍 파란 공 톡', D, 2.8, '딱딱한 파란 공 하나에 인형이 톡 떨어져요', null, { loop: [1.4, 3.3], slow: .5 }], ['🔍 떨어진 인형', [3.2, .5, .3], 2.6]],
    3: [['🔍 솜공 → 빨간 빛', [SP.x, SP.y + .5, 0], 3.4, '빨간 솜공이 같은 자리에서 빨간 빛 알갱이로 바뀌어요', null, { loop: [1.2, 3.8], slow: .5 }],
        ['🔍 파란 공 → 파란 빛', [HP.x, HP.y + .4, 0], 3.4, '파란 공이 같은 자리에서 파란 빛 알갱이로 바뀌어요. 크기는 똑같아요', null, { loop: [4.2, 6.8], slow: .5 }]],
    4: bridgeSpots,
    0: bridgeSpots,
  };
  draw.cam = { 1: [[1.0, 0], [3.0, -1]], 2: [[1.5, 0], [4.2, -1]], 3: [[1.2, 0], [3.8, -1], [4.3, 1], [6.8, -1]], 4: [[.5, 0], [2.8, -1], [7.0, 1], [10.0, -1]], 0: [[.5, 0], [2.8, -1], [7.0, 1], [10.0, -1]] };
  return draw;
};
