// 2. 은하 (우주 주소) · BRIEF5: 편지 봉투 주소 한 줄 = 화면의 같은 색 '여기!' 동그라미
LESSONS[1] = {
  scene: 'q2_galaxy', law: '우리 집 우주 주소', title: '보리의 우주 주소 편지',
  cam: [0, 1.5, 8.2], tgt: [0, 1.15, 0], fit: 1.25, T: 15,
  story: '지난번엔 해 가족이 자기 길로 돌았지요? 오늘은 보리가 편지 봉투에 우주 주소를 한 줄씩 써요.',
  watch: [
    ['보리가 편지 봉투에 주소를 써요. 우리 집 → 동네 → 나라! 한 줄 쓸 때마다 멀리멀리 가요.', 12, '🔍 「여기!」를 누르면 우리 집이 작아지는 순간이 천천히 되풀이돼요. 봉투 줄 색과 동그라미 색이 같아요!'],
    ['더 멀리! 지구 → 해 가족 → 별 마을. 파란 줄 지구가 노란 줄 해 가족 속 작은 점이 돼요.', 12, '🔍 「여기!」를 누르면 파란 지구가 작은 점이 되는 순간이 천천히 되풀이돼요'],
    ['분홍 줄 별 마을을 크게 봐요. 노란 동그라미 속 우리 해는 반짝이는 작은 점 하나예요!', 10],
    ['마지막 줄은 우주! 우주에는 이런 별 마을이 아주아주 많아요.', 10],
    ['⚛️ 양자 한 조각 · 별빛을 무지개 띠로 펼치면 검은 줄이 있어요. 별 속 원자의 전자가 그 색 빛만 먹고 계단을 올라가서 생긴 자국이에요!', 10, '🔍 「전자 계단」을 누르면 전자가 초록 빛을 냠 먹고 콩 올라가는 순간이 천천히 되풀이돼요'],
  ],
  q: '우리 집에서 점점 멀리 가면 무엇이 나왔나요?',
  choices: [['🌍', '동네, 나라, 지구!'], ['🍪', '과자 나라만 잔뜩 나와요!'], ['🧱', '큰 벽에 꽉 막혀 끝나요!']], answer: 0,
  hint: '봉투에 한 줄씩 써졌지요? 우리 집 → 동네 → 나라 → 지구 순서였어요.',
  q2: '분홍 줄 별 마을에서 우리 해는 어땠나요?',
  choices2: [['✨', '작은 별 하나예요!'], ['👑', '제일 큰 대장 별이에요!'], ['🌑', '해는 거기 아예 없어요!']], answer2: 0,
  hint2: '노란 동그라미 속을 보세요. 우리 해는 반짝이는 작은 점 하나였어요.',
  kid: '우리 해는 별 마을의 작은 별 하나!',
  name: { term: '은하', kid: '별들의 큰 마을', what: '별이 아주아주 많이 모인 큰 마을이에요. 우리 해는 우리 은하 속 별 하나예요!' },
  habit: '우리 집 주소를 외워 두어요. 길을 잃으면 가까운 어른에게 말해요.',
  adult: '어른용 · 은하(galaxy): 별·가스·먼지가 중력으로 묶인 거대한 무리. 우리은하(Milky Way)는 지름 약 10만 광년의 막대 나선 은하로 별이 1000억~4000억 개, 태양은 중심에서 약 2만 6천 광년 떨어진 나선팔 근처에 있다. 관측 가능한 우주의 은하 수는 약 2조 개로 추정(2016 추정치, 이후 수천억 개로 보는 연구도 있음). 주소 비유: 집 → 동네 → 나라 → 지구 → 태양계 → 우리은하 → 우주. 양자 한 조각: 별빛을 프리즘으로 펼친 스펙트럼의 검은 흡수선(프라운호퍼선)은 별 대기의 원자가 전자 에너지 준위 차이에 꼭 맞는 색(진동수)의 빛만 흡수해서 생기고, 원소마다 선의 위치가 달라 가 보지 않고도 별의 성분을 알 수 있다(분광학).',
};

SCENES.q2_galaxy = (g, ctx) => {
  const stars = starField(350, 24); g.add(stars);
  // 오른쪽: 점점 멀어지는 세상 (작게 줄여서 왼쪽 봉투와 나란히)
  const world = new THREE.Group(); world.position.set(1.6, 0, 0); world.scale.setScalar(.72); g.add(world);
  const mk = (y = 0) => { const x = new THREE.Group(); x.position.set(0, y, 0); world.add(x); return x; };
  const house = (s, c) => {
    const h = new THREE.Group(); h.add(box(1 * s, .8 * s, .8 * s, c, 0, .4 * s, 0));
    const r = mesh(new THREE.ConeGeometry(.82 * s, .55 * s, 4), '#dc2626', 0, 1.07 * s, 0); r.rotation.y = Math.PI / 4; h.add(r);
    h.add(box(.24 * s, .42 * s, .04 * s, '#7c2d12', 0, .21 * s, .41 * s)); return h;
  };
  const tree = (x, z) => { const t = new THREE.Group(); t.add(cyl(.06, .06, .4, '#92400e', 0, .2, 0), ball(.26, '#16a34a', 0, .55, 0)); t.position.set(x, 0, z); return t; };
  // 0 우리 집
  const L0 = mk(); L0.add(floor(4.8, 2.6, '#bbf7d0'));
  const h0 = house(1.6, '#fde68a'); h0.position.set(-.5, 0, -.3); L0.add(h0);
  const bori = animal('bear', '#c68642', 1.2); bori.position.set(1.4, 0, .6); bori.rotation.y = -.4; L0.add(bori);
  // 1 동네
  const L1 = mk(); L1.add(floor(6.4, 3.4, '#bbf7d0'), box(6.4, .02, .5, '#cbd5e1', 0, .01, .5));
  [[-2.4, -.6, '#fca5a5'], [-1.2, -.7, '#93c5fd'], [0, -.5, '#fde68a'], [1.2, -.7, '#c4b5fd'], [2.4, -.6, '#86efac']].forEach(([x, z, c]) => { const h = house(.6, c); h.position.set(x, 0, z); L1.add(h); });
  L1.add(tree(-1.8, 1.2), tree(.7, 1.3), tree(2.1, 1.1));
  // 2 나라 (바다 위 초록 땅, 작은 마을 점)
  const L2 = mk(); L2.add(cyl(3.2, 3.2, .08, '#7dd3fc', 0, 0, 0));
  for (const [x, z, r] of [[0, 0, 1.3], [-.6, -.9, .9], [.7, .8, .8], [.2, -1.6, .55], [-.3, 1.4, .6]]) L2.add(cyl(r, r, .16, '#86efac', x, .06, z));
  for (const [x, z, c] of [[-.7, -.6, '#f87171'], [.6, .5, '#f87171'], [.1, -1.3, '#f87171']]) L2.add(ball(.09, c, x, .2, z));
  const here2 = V(.25, .2, .35);
  // 3 지구
  const L3 = mk(1.25); const e3 = Q2A.earth(1.6); L3.add(e3);
  const here3 = V(.35, .55, .76).normalize().multiplyScalar(1.63);
  // 4 해 가족
  const L4 = mk(1.2); const tilt4 = new THREE.Group(); tilt4.rotation.x = .4; L4.add(tilt4);
  tilt4.add(Q2A.sun(.5));
  const e4 = Q2A.earth(.2, false);
  const p4 = [[1.1, '#a8a29e', .11], [1.65, '#fcd34d', .15], [2.3, null, .2], [3.0, '#ef4444', .14]].map(([Rr, c, r], i) => { tilt4.add(Q2A.ring(Rr, c || '#3b82f6', .7)); const m = c ? ball(r, c) : e4; tilt4.add(m); return { m, R: Rr, w: .9 / Math.pow(Rr, 1.5), ph: i * 1.9 + .8 }; });
  // 5 별 마을 (우리 은하)
  const L5 = mk(1.2); const tilt5 = new THREE.Group(); tilt5.rotation.x = .95; L5.add(tilt5);
  const spin5 = Q2A.galaxy(3.2, 5, '#f9a8d4'); tilt5.add(spin5);
  const sunDot = ball(.11, emat('#fde047', 1.2)); sunDot.position.set(1.95, 0, .44); spin5.add(sunDot);
  // 6 우주
  const L6 = mk(1.1);
  const gal6 = [[-1.0, .2, 0, .95, '#f9a8d4'], [1.5, 1.3, -.3, .65, '#c7d2fe'], [2.6, -.6, 0, .6, '#bae6fd'], [-2.6, 1.4, -.4, .6, '#fde68a'], [.5, -1.3, .3, .55, '#c7d2fe'], [-2.4, -1.1, 0, .5, '#bae6fd'], [2.7, 1.9, -.8, .5, '#c7d2fe'], [.1, 2.0, -.6, .55, '#bae6fd']]
    .map(([x, y, z, Rr, c], i) => { const t = new THREE.Group(); t.position.set(x, y, z); t.rotation.set(.6 + .5 * Math.sin(i * 2), i, .4 * Math.cos(i * 3)); const gx = Q2A.galaxy(Rr, 20 + i, c, 420); t.add(gx); L6.add(t); return { t, gx, i }; });
  const ours = gal6[0].t;
  // 주소 줄 색 (봉투 줄 색 = 그 줄 장소를 가리키는 '여기!' 동그라미 색)
  const levels = [
    { grp: L0, name: '우리 집', c: '#f97316', here: null },
    { grp: L1, name: '동네', c: '#22c55e', here: () => L1.localToWorld(V(0, .5, -.5)) },
    { grp: L2, name: '나라', c: '#a855f7', here: () => L2.localToWorld(here2.clone()) },
    { grp: L3, name: '지구', c: '#3b82f6', here: () => L3.localToWorld(here3.clone()) },
    { grp: L4, name: '해 가족', c: '#facc15', here: () => e4.getWorldPosition(V()) },
    { grp: L5, name: '별 마을', c: '#ec4899', here: () => sunDot.getWorldPosition(V()) },
    { grp: L6, name: '우주', c: '#f8fafc', here: () => ours.getWorldPosition(V()) },
  ];
  levels.forEach(l => { l.base = l.grp.position.clone(); });

  // 왼쪽: 보리의 편지 봉투
  const env = new THREE.Group(); env.position.set(-2.62, 1.35, .6); g.add(env);
  const EW = 2.45, EH = 4.15;
  env.add(box(EW, EH, .05, '#fffbeb'));
  for (let k = 0; k < 14; k++) { const top = k < 7, x = -EW / 2 + .17 + (EW - .34) * (k % 7) / 6; env.add(box(.14, .07, .06, k % 2 ? '#ef4444' : '#3b82f6', x, (top ? 1 : -1) * (EH / 2 - .06), 0)); }
  env.add(box(.36, .42, .06, '#fca5a5', EW / 2 - .3, EH / 2 - .38, .01), ball(.08, '#fde047', EW / 2 - .3, EH / 2 - .38, .05));
  const eTitle = label('우주 주소', .36, '#7c2d12', '#fffbeb'); eTitle.position.set(-.25, EH / 2 - .4, .06); env.add(eTitle);
  const rows = levels.map((l, i) => {
    const y = EH / 2 - .95 - i * .47;
    const bar = box(EW - .2, .42, .02, l.c, 0, y, .035); setOpacity(bar, .28);
    const dot = ball(.12, l.c === '#f8fafc' ? '#cbd5e1' : l.c, -EW / 2 + .27, y, .07);
    const tx = label(l.name, .36, '#23324a', '#fffbeb'); tx.position.set(-EW / 2 + .5 + tx.userData.base[0] / 2, y, .07);
    env.add(bar, dot, tx); return { bar, dot, tx };
  });

  // 여기! 표시: 동그라미 + 화살표, 색은 줄 색과 같아요
  const marker = new THREE.Group(); g.add(marker);
  const mMat = emat('#fde047', 1), mRing = mesh(new THREE.TorusGeometry(.28, .045, 8, 40), mMat); marker.add(mRing);
  const mArr = arrow(.55, '#fde047', .05); mArr.position.set(0, .95, 0); marker.add(mArr);
  const lHere = label('여기!', .4, '#fde047'); lHere.position.set(0, 1.25, 0); marker.add(lHere);
  const lSun = label('● 우리 해', .36, '#fde047'), lMany = label('별 마을이 아주아주 많아요', .4, '#fde047');
  lMany.position.set(1.4, 3.3, 0); g.add(lSun, lMany);
  const lightC = new THREE.Color(Q2A.light), darkC = new THREE.Color(Q2A.dark), bgC = new THREE.Color(), tmpC = new THREE.Color();

  // ── ⚛️ 양자 한 조각 (장면 5): 별빛 → 무지개 띠의 검은 줄 → 전자가 그 색만 먹고 계단 콩 ──
  const qb = new THREE.Group(); g.add(qb);
  const SP = V(-3.2, 1.7, 0), PR = V(-1.55, 1.7, 0), BX = .15, BW = .5, BY = 1.7;
  const qStar = ball(.42, emat('#fde047', 1.2)), qGlow = ball(.62, new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: .3, depthWrite: false }));
  qb.add(qStar, qGlow);
  const beam = rod(.05, emat('#fef9c3', .9)); qb.add(beam);
  const prism = mesh(new THREE.CylinderGeometry(.55, .55, .45, 3), tmat('#e0f2fe', .6), PR.x, PR.y, 0); prism.rotation.x = Math.PI / 2; prism.rotation.y = Math.PI / 2; qb.add(prism);
  const RB = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6'];
  const segs = RB.map((c, i) => { const s = box(BW, .72, .06, emat(c, .5), BX + i * BW + BW / 2, BY, 0); qb.add(s); return s; });
  const fan = RB.map(c => { const r = rod(.025, emat(c, .7)); qb.add(r); return r; });
  const greenX = BX + 3 * BW + BW * .55, blueX = BX + 5 * BW + BW * .3;
  const dark1 = box(.08, .78, .08, '#0f172a', greenX, BY, .03), dark2 = box(.06, .78, .08, '#0f172a', blueX, BY, .03); qb.add(dark1, dark2);
  // 돋보기 속 '별 속 원자' (계단 모양, 2권 5편과 같은 색)
  const inset = new THREE.Group(); inset.position.set(-2.55, -.55, 0); qb.add(inset);
  inset.add(ball(1.05, tmat('#c7d2fe', .28)));
  const ring = mesh(new THREE.TorusGeometry(1.06, .04, 8, 48), '#fde047'); inset.add(ring);
  const steps = [['#fef3c7', -.45, .2], ['#fde68a', 0, .5], ['#fbbf24', .45, .8]].map(([c, x, h]) => { const b = box(.42, h, .4, c, x, -.6 + h / 2, 0); inset.add(b); return { x, top: -.6 + h }; });
  const qE = critter(.15, '#38bdf8', { squash: 1 }); inset.add(qE);
  const qPh = ball(.1, emat('#22c55e', 1)); inset.add(qPh);
  const qFlash = ball(.25, new THREE.MeshBasicMaterial({ color: '#bbf7d0', transparent: true, depthWrite: false })); inset.add(qFlash);
  const link = line([[-3.2, 1.25, 0], [-2.7, .5, 0]], '#fde047', true); qb.add(link);
  const lA = label('무지개 띠에 검은 줄!', .4, '#fde047'); lA.position.set(1.9, 2.75, 0); qb.add(lA);
  const lB = label('전자가 초록 빛만 냠!', .36, '#86efac'); lB.position.set(-2.55, .78, 0); qb.add(lB);
  const quantumBit = t => {
    ctx.bg(Q2A.dark); stars.visible = true; qb.visible = true;
    // 0~2초: 분홍 별 마을 속 우리 해 점이 그 자리에서 커다란 별빛으로
    const k0 = seg(t, .4, 2);
    if (k0 < 1) { L5.visible = true; Q2A.fade(L5, 1 - k0); }
    world.updateMatrixWorld(true);
    const p0 = g.worldToLocal(sunDot.getWorldPosition(V()));
    qStar.position.lerpVectors(p0, SP, k0); qGlow.position.copy(qStar.position);
    qStar.scale.setScalar(lerp(.25, 1, k0)); qGlow.scale.setScalar(lerp(.25, 1, k0) * pulse(t * .7));
    // 2~3.4초: 빛줄기가 유리 세모로, 무지개 띠로 펼쳐져요
    const kb = seg(t, 1.8, 2.6), kf = seg(t, 2.6, 3.6);
    beam.visible = kb > .01; if (beam.visible) stick(beam, SP, SP.clone().lerp(PR, kb));
    prism.visible = t > 1.6; prism.scale.setScalar(Math.max(.01, seg(t, 1.6, 2.2)));
    fan.forEach((r, i) => { r.visible = kf > .01; if (r.visible) stick(r, PR, PR.clone().lerp(segs[i].position, kf)); });
    segs.forEach(s => { s.visible = kf > .05; s.scale.set(1, Math.max(.01, kf), 1); });
    // 3.8~5초: 검은 줄이 나타나요
    const kd = seg(t, 3.8, 4.8);
    dark1.visible = dark2.visible = kd > .01; dark1.scale.y = dark2.scale.y = Math.max(.01, kd);
    lA.visible = t > 4 && t < 9.6;
    // 5.4초~: 돋보기 속 원자, 전자가 초록 빛만 먹고 콩 올라가요
    const ki = seg(t, 5.2, 5.9); inset.visible = link.visible = ki > .01; inset.scale.setScalar(Math.max(.01, ki));
    const hop = seg(t, 7.0, 7.45), sx = lerp(steps[0].x, steps[1].x, hop), sy = lerp(steps[0].top, steps[1].top, hop) + .16 + .35 * Math.sin(hop * Math.PI);
    qE.position.set(sx, sy, .05); wobble(qE, t, .6);
    const kp = seg(t, 6.0, 7.0); qPh.visible = t > 6 && t < 7.05; qPh.position.set(lerp(-1.1, steps[0].x, kp), lerp(.55, steps[0].top + .16, kp), .1);
    const kq = (t - 7) / .5; qFlash.visible = kq >= 0 && kq < 1; qFlash.position.copy(qE.position); qFlash.scale.setScalar(.6 + kq); qFlash.material.opacity = .8 * (1 - kq);
    lB.visible = t > 6.2;
    // 먹힌 초록 줄이 콩 할 때 한 번 반짝
    dark1.scale.x = 1 + .6 * Math.max(0, 1 - Math.abs(t - 7.2) * 2);
  };

  const animate = t => {
    p4.forEach(o => { const a = o.ph + o.w * t; o.m.position.set(Math.cos(a) * o.R, 0, -Math.sin(a) * o.R); });
    spin5.rotation.y = -t * .08;
    gal6.forEach(o => o.gx.rotation.y = -t * (.12 + .03 * o.i));
    e3.rotation.y = .3 * Math.sin(t * .5); wobble(bori, t, .4);
    bori.userData.armR.rotation.z = -.8 - .5 * Math.sin(t * 5);
  };
  const reset = () => levels.forEach(l => { l.grp.visible = false; l.grp.scale.setScalar(1); l.grp.position.copy(l.base); Q2A.fade(l.grp, 1); });
  const showMarker = (pos, c, k = 1, t = 0) => {
    marker.visible = k > .05; if (!marker.visible) return;
    marker.position.copy(pos); mMat.color.set(c); mMat.emissive.set(c);
    mArr.children.forEach(m => { m.material.color.set(c); });
    mRing.scale.setScalar(k * (1 + .15 * Math.sin(t * 6))); mArr.position.y = .55 + .1 * Math.sin(t * 5); Q2A.fade(marker, k);
  };
  // 봉투 줄: 0..L 보여요, L 줄이 반짝
  const envAt = (L, f, t) => rows.forEach((r, i) => {
    const on = i < L ? 1 : i === L ? f : 0;
    r.dot.visible = r.tx.visible = on > .02; r.bar.visible = i === L && f > .02;
    Q2A.fade(r.tx, on); Q2A.fade(r.dot, on);
    r.dot.scale.setScalar(i === L ? 1 + .25 * Math.sin(t * 6) : 1);
    if (i === L) Q2A.fade(r.bar, .3 * f);
  });
  // 주소 따라 멀리 가기: start~end 단계를 D초마다 한 단계
  const address = (t, D, start, end) => {
    const L = Math.min(end, start + Math.floor(t / D)), u = t - (L - start) * D, f = L === 0 ? 1 : seg(u, 0, .9);
    const cur = levels[L]; cur.grp.visible = true;
    cur.grp.scale.setScalar(lerp(2.2, 1, f)); Q2A.fade(cur.grp, f);
    world.updateMatrixWorld(true);
    if (L > 0) {
      const here = g.worldToLocal(cur.here());
      if (f < 1) {
        const old = levels[L - 1]; old.grp.visible = true;
        old.grp.scale.setScalar(lerp(1, .12, f)); old.grp.position.lerpVectors(old.base, world.worldToLocal(cur.here()), f); Q2A.fade(old.grp, 1 - f);
      }
      showMarker(here, levels[L - 1].c, seg(u, .7, 1.2), t);
    }
    envAt(L, L === 0 ? 1 : seg(u, .3, 1.1), t);
    bgC.copy(lightC).lerp(darkC, L < 3 ? 0 : L === 3 ? f : 1); ctx.bg(bgC);
    stars.visible = L >= 3;
    return L;
  };
  const draw = (t, ph) => {
    reset(); marker.visible = false; hideAll(lSun, lMany); animate(t);
    qb.visible = false; env.visible = ph !== 5;
    if (ph === 5) { quantumBit(t); return; }
    if (ph === 1) address(t, 4, 0, 2);
    else if (ph === 2) address(t, 4, 3, 5);
    else if (ph === 0) address(t, 2.1, 0, 6);
    else if (ph === 3) {
      ctx.bg(Q2A.dark); stars.visible = true; L5.visible = true; world.updateMatrixWorld(true); envAt(5, 1, t);
      const p = g.worldToLocal(sunDot.getWorldPosition(V())); lSun.visible = t > 1.8; lSun.position.copy(p).add(V(0, .42, 0));
      showMarker(p, levels[4].c, seg(t, .4, 1.1), t);
    }
    else {
      ctx.bg(Q2A.dark); stars.visible = true; L6.visible = true; world.updateMatrixWorld(true); envAt(6, 1, t);
      showMarker(g.worldToLocal(ours.getWorldPosition(V())), levels[5].c, seg(t, .4, 1.1), t); lMany.visible = t > 1;
    }
    if (Q2A.naming()) { hideAll(lSun, lMany); lHere.visible = false; } else lHere.visible = true;
  };
  const mPos = () => marker.getWorldPosition(V());
  draw.spots = {
    1: [['🔍 여기!', mPos, 3.4, '주황 줄 우리 집이 작아져서 동네 속 한 점이 돼요', null, { loop: [3.8, 6.6], slow: .5 }], ['🔍 봉투', env, 3.6, '한 줄 쓸 때마다 한 걸음 더 멀리!']],
    2: [['🔍 여기!', mPos, 3.6, '파란 줄 지구가 해 가족 속 작은 점이 돼요', null, { loop: [3.8, 6.8], slow: .5 }], ['🔍 봉투', env, 3.6, '지구, 해 가족, 별 마을 줄이 써져요']],
    3: [['🔍 우리 해', sunDot, 1.6, '노란 동그라미 속 작은 점이 우리 해예요. 둘레에 별이 가득!', null, { loop: [.4, 6], slow: .5 }]],
    4: [['🔍 우리 은하', ours, 2.6, '이 분홍 별 마을 어딘가에 우리 해와 지구가 있어요', null, { loop: [0, 6], slow: .5 }], ['🔍 다른 은하', gal6[1].t, 2.0, '다른 별 마을도 빙글빙글 돌아요']],
    0: [['🔍 여기!', mPos, 3.6, '한 줄 쓸 때마다 방금 있던 곳이 작은 점이 돼요', null, { loop: [8.2, 11], slow: .5 }], ['🔍 봉투', env, 3.6, '봉투 줄 색 = 동그라미 색']],
    5: [['🔍 전자 계단', inset, 3.5, '전자가 초록 빛 알갱이만 냠! 먹고 계단을 콩 올라가요', null, { loop: [5.8, 8.4], slow: .5 }], ['🔍 검은 줄', [greenX, BY + .3, 0], 3.6, '먹혀서 빠진 초록 빛 자리가 검은 줄이 돼요', null, { loop: [3.6, 5.4], slow: .5 }]],
  };
  draw.cam = { 1: [[4.2, 0], [7.4, -1]], 2: [[4.2, 0], [7.6, -1]], 3: [[2, 0], [7.4, -1]], 4: [[3, 0], [7, -1]], 0: [[8.6, 0], [11.4, -1]], 5: [[4.0, 1], [5.6, 0], [9.0, -1]] };
  return draw;
};
