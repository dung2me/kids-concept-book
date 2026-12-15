// 양자물리 2권 4. 파울리 배타 원리 (이어지는 장면판)
// 의자 놀이 → 책상 꾹 → 손 닿은 곳을 크게 크게(손=갈색 알갱이, 책상=나무색 알갱이로 바뀜) → 풍선 옷끼리 꾹… 통! → 풍선 속 의자도 꽉 찼어요
// L04·L05·L08 공용 도우미 (이름 충돌 없게 Q2B 안에). 기존 멤버(flash, pop, naming, hop, vis)는 그대로 두고 fade만 더했어요.
const Q2B = {
  flash(c = '#fde047', r = .2) { const f = ball(r, emat(c, 1)); f.material.transparent = true; f.visible = false; return f; },
  pop(f, t, t0, pos, dur = .45, grow = 2.5) {
    const a = t - t0; f.visible = a >= 0 && a < dur;
    if (f.visible) { f.position.copy(pos); f.scale.setScalar(1 + grow * a / dur); f.material.opacity = 1 - a / dur; }
  },
  naming: () => typeof mode !== 'undefined' && mode === 'name',
  // t0~t0+dur 동안 (x0,y0)→(x1,y1) 깡충, 아니면 null
  hop(t, t0, dur, x0, y0, x1, y1, h = .4) {
    const u = (t - t0) / dur; if (u < 0 || u > 1) return null;
    const k = ease(u); return { x: lerp(x0, x1, k), y: lerp(y0, y1, k) + h * Math.sin(Math.PI * u) };
  },
  vis: (on, ...o) => o.forEach(x => x && (x.visible = on)),
  // 그룹 전체를 k(0~1)만큼 보이게. 처음 불투명도를 기억해 두었다가 k=1이면 원래대로.
  fade(grp, k) {
    grp.visible = k > .01;
    grp.traverse(o => {
      const m = o.material; if (!m || m.isSpriteMaterial) return;
      if (m.userData.o0 === undefined) { m.userData.o0 = m.opacity; m.userData.tr0 = m.transparent; m.userData.dw0 = m.depthWrite; }
      m.opacity = m.userData.o0 * k; m.transparent = m.userData.tr0 || k < .999; m.depthWrite = k < .999 ? false : m.userData.dw0;
    });
  },
};

LESSONS[3] = {
  scene: 'q2_pauli', law: '한 자리에 하나씩', title: '의자 놀이와 보리 손',
  cam: [0, 1.7, 6.3], tgt: [0, .8, 0], fit: 1.2, T: 16.5,
  story: '지난번엔 지구가 커다란 자석이었지요? 오늘은 친구들이 의자 앉기 놀이를 해요.',
  watch: [
    ['빙글빙글 돌다가 앉아요! 나비가 보리 의자에 앉으려다 콩! 의자 하나에는 한 친구만 앉아요.', 12, '🔍 「콩! 부딪힌 곳」을 누르면 콩 부딪히는 순간이 천천히 되풀이돼요'],
    ['보리가 갈색 손으로 나무색 책상을 꾹 눌러요. 아무리 눌러도 손이 책상 속으로 안 들어가요!', 9, '🔍 「꾹 누르는 손」을 누르면 누르는 순간이 천천히 되풀이돼요'],
    ['손이 닿은 곳을 크게, 더 크게! 갈색 손은 갈색 알갱이, 나무색 책상은 나무색 알갱이로 되어 있어요.', 9, '🔍 「바뀌는 곳」을 누르면 손과 책상이 알갱이로 바뀌는 모습이 천천히 되풀이돼요'],
    ['알갱이마다 같은 색 풍선 옷을 입었어요. 갈색 손 풍선이 나무색 책상 풍선에 닿으면 꾹… 통! 밀어내요.', 9, '🔍 「풍선이 닿는 곳」을 누르면 꾹… 통! 순간이 천천히 되풀이돼요'],
    ['풍선 속에도 의자가 있어요. 책상 풍선 의자는 꽉 찼어요. 손 풍선 친구가 앉으려다 콩! 의자 놀이랑 똑같아요.', 9, '🔍 「꽉 찬 의자」를 누르면 콩 부딪히는 순간이 천천히 되풀이돼요'],
  ],
  q: '보리가 손으로 책상을 꾹 누르면?',
  choices: [['✋', '손이 안 들어가요!'], ['🕳️', '책상 속에 쏙 들어가요!'], ['🪵', '책상이 쑥 꺼져요!']], answer: 0,
  hint: '보리가 아무리 눌러도 손은 책상 위에 있었어요.',
  q2: '갈색 손 풍선과 나무색 책상 풍선은?',
  choices2: [['🎈', '꾹 닿고 통 밀어내요!'], ['🫧', '하나로 섞여 버려요!'], ['💥', '나무색 풍선이 터져 버려요!']], answer2: 0,
  hint2: '두 풍선이 닿아서 찌그러졌다가 어떻게 됐지요? 풍선 속 의자도 꽉 차 있었어요.',
  kid: '꾹 닿고 통 밀어내요!',
  name: { term: '파울리 배타 원리', kid: '한 자리에 하나씩', what: '원자 풍선 속 의자 하나에는 전자 친구 하나만 앉아요. 자리가 꽉 차서 손 풍선이 책상 풍선 속으로 못 들어가요. 그래서 땅이 단단하고 우리가 서 있을 수 있어요!' },
  habit: '의자 하나에는 한 명씩 앉아요. 둘이 앉으면 넘어질 수 있어요!',
  adult: '어른용 · 파울리 배타 원리(Pauli exclusion principle, 1925): 같은 양자 상태에 두 페르미온(전자 등)이 동시에 있을 수 없다. 원자가 가까워지면 채워진 전자 구름(오비탈)이 겹치지 못해 강하게 밀어내며(전자기 반발과 함께), 이것이 물질이 단단하고 부피를 갖는 근원이다. 비유: 풍선 옷 = 전자 구름, 풍선 속 의자 = 양자 상태, 작은 파란 친구 = 전자. 실제 원자는 손바닥 한 줄에도 수천만 개가 늘어설 만큼 작다.',
};

SCENES.q2_pauli = (g, ctx) => {
  const HAND = '#c68642', DESK = '#f3c98b', DESK_LEG = '#a16207', HAND_B = '#dda36d', DESK_B = '#f8ddb0', ELEC = '#38bdf8', CHAIR = '#f59e0b';
  const S1 = new THREE.Group(), S2 = new THREE.Group(), M = new THREE.Group(), C5 = new THREE.Group(); g.add(S1, S2, M, C5);
  const nm = Q2B.naming;

  // ── 장면 1: 의자 앉기 놀이 ──
  S1.add(floor(8.4, 4.2, '#fde7c4'));
  const chair = (x, c = CHAIR, s = 1, parent = S1) => {
    const ch = new THREE.Group(); ch.position.x = x;
    ch.add(box(.62 * s, .08 * s, .62 * s, c, 0, .42 * s, 0), box(.62 * s, .62 * s, .08 * s, c, 0, .75 * s, -.29 * s));
    for (const [a, b] of [[-.26, -.26], [.26, -.26], [-.26, .26], [.26, .26]]) ch.add(cyl(.035 * s, .035 * s, .42 * s, '#b45309', a * s, .21 * s, b * s));
    parent.add(ch); return ch;
  };
  const CX = [-1.2, 0, 1.2]; CX.forEach(x => chair(x));
  const extra = chair(2.4, '#22c55e');
  const bori = animal('bear', HAND, .85), duri = animal('rabbit', '#f5f5f4', .85), ggul = animal('pig', '#f9a8d4', .85), nabi = animal('cat', '#fbbf24', .85);
  const P = [bori, duri, ggul, nabi]; P.forEach(a => S1.add(a));
  const bump = Q2B.flash('#fde047', .14); S1.add(bump);
  const lBump = label('콩!', .5, '#fde047'), lRule = label('의자 하나에 한 친구만!', .4, '#fde047');
  lBump.position.set(-1.2, 1.9, .3); lRule.position.set(0, 2.3, 0); S1.add(lBump, lRule);
  const chairGame = t => {
    P.forEach((a, i) => {
      const a0 = i * Math.PI / 2 + Math.min(t, 4) * .9;
      const ex = 2.6 * Math.cos(a0), ez = 1.35 * Math.sin(a0), head = Math.atan2(-2.6 * Math.sin(a0), 1.35 * Math.cos(a0));
      a.userData.head.rotation.y = 0;
      if (t < 4) { a.position.set(ex, 0, ez); a.rotation.y = head; waddle(a, t + i, 1); return; }
      if (i < 3) {
        const k = seg(t, 4, 5.2); a.position.set(lerp(ex, CX[i], k), lerp(0, .3, seg(t, 4.9, 5.2)), lerp(ez, .02, k));
        a.rotation.y = lerp(head, 0, k); waddle(a, t + i, k < 1 ? 1 : .1); return;
      }
      const sx = -1.2, sz = 1.0;
      if (t < 5.6) { const k = seg(t, 4, 5.4); a.position.set(lerp(ex, sx, k), 0, lerp(ez, sz, k)); a.rotation.y = lerp(head, 0, k); waddle(a, t, k < 1 ? 1 : .1); return; }
      if (t < 6.8) { const k = seg(t, 5.8, 6.75); a.position.set(sx, .38 * Math.sin(k * Math.PI * .5), lerp(sz, .32, k)); a.rotation.y = Math.PI; waddle(a, t, .3); return; }
      const h = Q2B.hop(t, 6.8, .6, .32, .38, 1.15, 0, .35);
      if (h) { a.position.set(sx, h.y, h.x); a.rotation.y = 0; return; }
      if (t < 9.4) { a.position.set(sx, 0, 1.15); a.rotation.y = 0; a.userData.head.rotation.y = .5 * Math.sin(t * 10) * (t < 8.6 ? 1 : 0); waddle(a, t, .1); return; }
      const k = seg(t, 9.4, 10.8); a.position.set(lerp(sx, 2.4, k), lerp(0, .3, seg(t, 10.6, 10.9)), lerp(1.15, .02, k));
      a.rotation.y = k < 1 ? Math.PI / 2 : 0; waddle(a, t, k < 1 ? 1 : .1);
    });
    extra.visible = t > 8.8; extra.scale.setScalar(ease((t - 8.8) / .5) || .001);
    Q2B.pop(bump, t, 6.75, V(-1.2, 1.0, .5), .5, 1.6);
    lBump.visible = !nm() && t > 6.75 && t < 7.8;
    lRule.visible = !nm() && t > 7.6;
  };

  // ── 장면 2: 갈색 손으로 나무색 책상 꾹 ──
  S2.add(floor(8, 4, '#fde7c4'));
  S2.add(box(1.5, .1, 1, DESK, .55, .72, 0));
  for (const [a, b] of [[-.1, -.4], [1.2, -.4], [-.1, .4], [1.2, .4]]) S2.add(cyl(.05, .05, .72, DESK_LEG, a, .36, b));
  const b2 = animal('bear', HAND, 1.1); b2.position.set(-.85, 0, 0); b2.userData.armR.visible = false; S2.add(b2);
  const paw = ball(.13, HAND), armRod = rod(.075, HAND); S2.add(paw, armRod);
  const pawPad = ball(.06, '#f5deb3'); paw.add(pawPad); pawPad.position.set(0, -.08, .05);
  const lPress = label('꾹! 안 들어가요', .42, '#fde047'); lPress.position.set(.4, 1.9, 0); S2.add(lPress);
  const shoulder = V(-.85 + .28 * 1.1, .6, .02);
  const table = (t, showLabel = true) => {
    let px = .05, py = 1.25;
    if (t > .8 && t < 3) { const k = seg(t, .8, 2.6); px = lerp(.05, .45, k); py = lerp(1.25, .89, k); }
    else if (t >= 3 && t < 6.2) { px = .45; py = .89 - .012 * Math.abs(Math.sin(t * 22)); }
    else if (t >= 6.2) { const k = seg(t, 6.2, 7.4); px = lerp(.45, .05, k); py = lerp(.89, 1.25, k); }
    paw.position.set(px, py, .02); paw.scale.set(1, t >= 3 && t < 6.2 ? .8 : 1, 1);
    stick(armRod, shoulder, paw.position);
    b2.userData.body.rotation.z = t >= 3 && t < 6.2 ? -.1 - .02 * Math.sin(t * 22) : 0;
    lPress.visible = showLabel && !nm() && t > 3.3 && t < 7.4;
  };

  // ── 장면 3: 손 닿은 곳을 크게 → 같은 색 알갱이로 바뀜 ──
  const CP = V(.45, .78, .02), END = V(0, .75, 0), ZMAX = 10;
  const GR = .15, grainGeo = new THREE.SphereGeometry(GR, 18, 12);
  const handG = new THREE.Group(), deskG = new THREE.Group(); M.add(handG, deskG);
  const HROWS = [[1.0, 5], [1.5, 4], [2.0, 3]], DROWS = [[.5, 9], [0, 9]];
  const grains = (rows, c, parent) => rows.flatMap(([y, n]) => Array.from({ length: n }, (_, i) => { const m = new THREE.Mesh(grainGeo, mat(c)); m.position.set((i - (n - 1) / 2) * .5, y, 0); parent.add(m); return m; }));
  const hGr = grains(HROWS, HAND, handG), dGr = grains(DROWS, DESK, deskG);
  const lHandG = label('● 갈색 손 알갱이', .36, HAND), lDeskG = label('● 나무색 책상 알갱이', .36, DESK);
  lHandG.position.set(0, 2.65, .3); lDeskG.position.set(0, -.55, .3); M.add(lHandG, lDeskG);
  // 풍선 옷 (알갱이와 같은 색, 말랑한 파스텔)
  const balGeo = new THREE.SphereGeometry(.25, 24, 16);
  const coat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: .25, metalness: 0, transparent: true, opacity: .85, depthWrite: false });
  const hBal = hGr.map(gm => { const b = new THREE.Mesh(balGeo, coat(HAND_B)); gm.add(b); const hl = ball(.05, '#ffffff'); hl.position.set(-.09, .1, .2); b.add(hl); return b; });
  const dBal = dGr.map(gm => { const b = new THREE.Mesh(balGeo, coat(DESK_B)); gm.add(b); const hl = ball(.05, '#ffffff'); hl.position.set(-.09, .1, .2); b.add(hl); return b; });
  const lHandB = label('● 갈색 손 풍선', .38, HAND), lDeskB = label('● 나무색 책상 풍선', .38, DESK), lTong = label('꾹… 통!', .5, '#fde047');
  lHandB.position.set(0, 2.75, .3); lDeskB.position.set(0, -.6, .3); lTong.position.set(1.25, 1.6, .4); M.add(lHandB, lDeskB, lTong);
  const pushFl = [-1, 0, 1].map(() => { const f = Q2B.flash('#fde047', .1); M.add(f); return f; });

  const morph = t => {
    // 0~.6 꾹 누른 채로 보여 주기, .6~4.2 세상이 커지며 닿은 곳으로 다가가기, 4.2~6.6 알갱이로 바뀌기
    const k = seg(t, .6, 4.2), s = Math.pow(ZMAX, k);
    S2.scale.setScalar(s); S2.position.copy(CP.clone().lerp(END, k)).sub(CP.clone().multiplyScalar(s));
    table(4, false);
    const x = seg(t, 4.2, 6.6);
    Q2B.fade(S2, 1 - x); Q2B.fade(handG, x); Q2B.fade(deskG, x);
    handG.position.y = 0; hBal.forEach(b => b.visible = false); dBal.forEach(b => b.visible = false);
    hGr.forEach((m, i) => m.scale.setScalar(1 + .04 * Math.sin(t * 6 + i)));
    dGr.forEach((m, i) => m.scale.setScalar(1 + .04 * Math.sin(t * 6 + i * 1.7)));
    lHandG.visible = lDeskG.visible = !nm() && t > 6.2;
    lHandB.visible = lDeskB.visible = lTong.visible = false;
  };
  const balloons = t => {
    Q2B.fade(handG, 1); Q2B.fade(deskG, 1);
    // 0~1.6 풍선 옷이 부풀어요, 2~3.6 손 쪽이 살짝 올라갔다가 내려와 닿아요, 3.6~5.4 꾹, 5.4~6.4 통! 밀려 올라가요
    const inflate = ease(t / 1.6);
    [...hBal, ...dBal].forEach((b, i) => { b.visible = inflate > .02; b.scale.setScalar(Math.max(.01, inflate) * (1 + .03 * Math.sin(t * 5 + i))); });
    let y = 0;
    if (t > 1.8 && t < 2.6) y = .5 * seg(t, 1.8, 2.6);
    else if (t >= 2.6 && t < 3.6) y = lerp(.5, -.06, seg(t, 2.6, 3.6));
    else if (t >= 3.6 && t < 5.4) y = -.06 - .012 * Math.sin(t * 20);
    else if (t >= 5.4) y = lerp(-.06, .35, seg(t, 5.4, 6.2)) - .1 * seg(t, 6.6, 8);
    handG.position.y = y;
    const sq = t >= 3.3 && t < 5.6 ? .78 : 1;
    hBal.forEach((b, i) => { if (i < HROWS[0][1]) b.scale.y *= sq; });
    dBal.forEach((b, i) => { if (i < DROWS[0][1]) b.scale.y *= sq; });
    pushFl.forEach((f, i) => Q2B.pop(f, t, 5.4, V(i - .0, .75, .35), .5, 2.2));
    lHandG.visible = lDeskG.visible = false;
    lHandB.visible = lDeskB.visible = !nm() && t > 1.2 && t < 3.4;
    lTong.visible = !nm() && t > 3.6 && t < 7.5;
  };

  // ── 장면 5: 풍선 속 의자 ──
  const bigBal = (c, cn) => {
    const o = new THREE.Group(), shell = mesh(new THREE.SphereGeometry(.95, 32, 22), coat(c));
    shell.material.opacity = .45; o.add(shell);
    const nuc = critter(.2, cn, { squash: 1 }); o.add(nuc);
    o.userData = { shell, nuc }; C5.add(o); return o;
  };
  const HB = bigBal(HAND_B, HAND), DB = bigBal(DESK_B, DESK);
  C5.scale.setScalar(1.3); C5.position.y = -.5;
  const miniChair = (parent, x, y) => { const c = chair(0, CHAIR, .42, parent); c.position.set(x, y - .18, .25); return c; };
  const DCH = [[-.42, .28], [.42, .28]], HCH = [[-.42, -.45], [.42, -.45]];
  DCH.forEach(([x, y]) => miniChair(DB, x, y)); HCH.forEach(([x, y]) => miniChair(HB, x, y));
  const efr = () => { const e = critter(.13, ELEC, { squash: 1 }); C5.add(e); return e; };
  const dE = DCH.map(efr), hE = efr(), hE2 = efr();
  const bump5 = Q2B.flash('#fde047', .12); C5.add(bump5);
  const lE = label('● 전자 친구', .34, ELEC), lFull = label('자리가 꽉 찼어요!', .4, '#fde047');
  C5.add(lE, lFull);
  const chairsScene = t => {
    const hy = t < 2 ? lerp(2.6, 1.95, seg(t, 0, 2)) : (t < 5.2 ? 1.95 : lerp(1.95, 2.25, seg(t, 5.2, 6.2)));
    HB.position.set(0, hy, 0); DB.position.set(0, 0, 0);
    const touch = hy < 1.99; HB.userData.shell.scale.set(1, touch ? .92 : 1, 1); DB.userData.shell.scale.set(1, touch ? .92 : 1, 1);
    wobble(HB.userData.nuc, t, .3); wobble(DB.userData.nuc, t + 1, .3);
    DCH.forEach(([x, y], i) => { dE[i].position.set(x, y + .02, .32); wobble(dE[i], t + i, .4); });
    // 손 풍선의 의자 한 자리 친구(hE2)는 앉아 있고, 다른 친구(hE)가 책상 풍선 빈자리를 찾아 내려가요
    hE2.position.set(HCH[1][0], hy + HCH[1][1] + .02, .32); wobble(hE2, t + 3, .4);
    const home = V(HCH[0][0], hy + HCH[0][1] + .02, .32), tgt = V(DCH[0][0], DCH[0][1] + .3, .42);
    let p = home;
    if (t >= 2 && t < 3.4) { const k = seg(t, 2, 3.4); p = home.clone().lerp(tgt, k); p.y += .25 * Math.sin(Math.PI * k); }
    else if (t >= 3.4 && t < 3.9) p = tgt;
    else if (t >= 3.9 && t < 5) { const k = seg(t, 3.9, 5); p = tgt.clone().lerp(home, k); p.y += .3 * Math.sin(Math.PI * k); }
    hE.position.copy(p); hE.userData.body.rotation.z = t > 3.6 && t < 4.6 ? .4 * Math.sin(t * 14) : 0; wobble(hE, t + 2, .6);
    Q2B.pop(bump5, t, 3.45, V(DCH[0][0] + .2, DCH[0][1] + .45, .5), .4, 1.2);
    lE.position.set(-1.45, hy - .1, .5); lE.visible = !nm() && t < 2.2;
    lFull.position.set(0, -1.12, .6); lFull.visible = !nm() && t > 3.5 && t < 8;
  };

  const only = (...on) => [S1, S2, M, C5].forEach(x => x.visible = on.includes(x));
  const resetS2 = () => { S2.scale.setScalar(1); S2.position.set(0, 0, 0); Q2B.fade(S2, 1); };
  const draw = (t, ph) => {
    const sky = BOOK.sceneBg;
    if (ph === 1) { ctx.bg(sky); resetS2(); only(S1); chairGame(t); return; }
    if (ph === 2) { ctx.bg(sky); resetS2(); only(S2); table(t); return; }
    if (ph === 3) { ctx.bg(sky); only(S2, M); morph(t); S2.visible = S2.visible && seg(t, 4.2, 6.6) < .99; return; }
    if (ph === 4) { ctx.bg('#ede9fe'); resetS2(); only(M); balloons(t); return; }
    if (ph === 5) { ctx.bg('#ede9fe'); resetS2(); only(C5); chairsScene(t); return; }
    // 요약(문제·이름표 화면): 손 닿은 곳이 알갱이로 바뀌고 → 풍선끼리 꾹… 통!
    if (t < 7.5) { ctx.bg(sky); only(S2, M); morph(t); S2.visible = S2.visible && seg(t, 4.2, 6.6) < .99; }
    else { ctx.bg('#ede9fe'); resetS2(); only(M); balloons(t - 7.5); }
  };
  draw.cam = { 2: [[2.2, 0], [7.5, -1]], 4: [[3, 0], [7.6, -1]], 5: [[.01, 1], [2.2, 0], [6.4, 1]], 0: [[10.2, 1], [15, -1]] };
  const pawSpot = ['🔍 꾹 누르는 손', paw, 2.4, '갈색 손으로 꾹 눌러도 나무색 책상 속으로 안 들어가요', [.5, 1.35], { loop: [2.4, 5.8], slow: .5 }];
  const morphSpot = (a, b) => ['🔍 바뀌는 곳', [0, .9, 0], 4.2, '갈색 손은 갈색 알갱이, 나무색 책상은 나무색 알갱이로 바뀌어요', null, { loop: [a, b], slow: .5 }];
  const touchSpot = (a, b) => ['🔍 풍선이 닿는 곳', [.3, .8, 0], 3.6, '갈색 손 풍선과 나무색 책상 풍선이 꾹… 통! 밀어내요', null, { loop: [a, b], slow: .5 }];
  draw.spots = {
    1: [['🔍 콩! 부딪힌 곳', [-1.2, .6, .4], 2.8, '의자 하나에 둘이 앉으려니 콩!', null, { loop: [5.6, 7.8], slow: .5 }], ['🔍 새 의자', [2.4, .5, 0], 3.2, '의자가 하나 더 있으면 나비도 앉아요']],
    2: [pawSpot],
    3: [morphSpot(3.2, 7.2)],
    4: [touchSpot(2.6, 6.6)],
    5: [['🔍 꽉 찬 의자', [DCH[0][0] * 1.3 + .2, -.45, .4], 3.8, '책상 풍선 의자에는 벌써 친구가 앉아 있어요. 콩!', null, { loop: [1.8, 5.2], slow: .5 }], ['🔍 풍선 둘', [0, .85, 0], 5.2, '갈색 손 풍선과 나무색 책상 풍선 속을 봐요']],
    0: [morphSpot(3.2, 7.2), touchSpot(10.1, 14.1)],
  };
  return draw;
};
