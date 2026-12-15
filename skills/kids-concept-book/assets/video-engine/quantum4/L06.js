// 양자물리 4권 6. 스핀 — 보리의 팽이 두 개(반대로 빙글) → 팽이처럼 빙글 도는 막대자석 → 같은 자리에서 빙글 자석이 하늘색 전자로(주황 ↑ / 보라 ↓)
//  → 주황 자석 길을 지나면 위·아래 딱 두 갈래(가운데 없음) → 주황 의자에는 ↑ 하나 ↓ 하나, 둘까지(2권 4편 복습)
// 색 짝: 주황 ↑ = 위 스핀 / 보라 ↓ = 아래 스핀 / 빙글 막대자석 = 하늘색 전자 / 주황 자석 길 = 2권 3편 자석 길 / 주황 의자 = 2권 4편 의자
LESSONS[5] = {
  scene: 'q4_spin', law: '빙글 도는 아주 작은 자석', title: '보리의 팽이와 빙글 자석',
  cam: [0, 2.2, 6.4], tgt: [0, 1.2, 0], fit: 1.15, T: 13,
  story: '지난번엔 전자의 자리와 빠르기를 둘 다 딱 알 수는 없었지요? 오늘은 보리가 팽이를 돌려요.',
  watch: [
    ['보리가 팽이 두 개를 돌려요. 하나는 이쪽, 하나는 저쪽으로 빙글! 도는 방향을 화살표로 그려요. 주황은 위↑, 보라는 아래↓.', 10, '🔍 「주황 팽이」를 누르면 빙글 도는 팽이가 천천히 되풀이돼요'],
    ['막대자석에 클립이 딱! 이 자석도 팽이처럼 빙글 돌려 봐요. 빙글 도는 작은 자석이에요.', 10, '🔍 「빙글 자석」을 누르면 자석이 빙글 도는 모습이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 빙글 자석이 하늘색 전자가 돼요. 전자는 위↑ 아니면 아래↓, 딱 두 가지뿐이에요.', 12, '🔍 「바뀌는 자석」을 누르면 자석이 전자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['하늘색 전자들이 주황 자석 길 사이를 지나가요. 위↑ 전자는 위로, 아래↓ 전자는 아래로! 가운데로 가는 전자는 하나도 없어요.', 12, '🔍 「갈라지는 곳」을 누르면 두 갈래로 나뉘는 순간이 천천히 되풀이돼요'],
    ['2권의 주황 의자 기억나요? 의자 하나에 위↑ 하나, 아래↓ 하나, 둘까지 앉아요. 셋째 전자는 콩! 꽉 찼어요.', 11, '🔍 「꽉 찬 의자」를 누르면 셋째 전자가 콩 튕기는 순간이 천천히 되풀이돼요'],
  ],
  q: '보리의 주황 팽이와 보라 팽이는 어떻게 돌았나요?',
  choices: [['🔄', '서로 반대로 돌아요!'], ['🛑', '둘 다 가만히 서 있었어요!'], ['➡️', '둘 다 같은 쪽으로 돌았어요!']], answer: 0,
  hint: '주황 팽이 화살표는 위↑, 보라 팽이 화살표는 아래↓였지요? 도는 방향이 달랐어요.',
  q2: '주황 자석 길을 지난 하늘색 전자들은?',
  choices2: [['✌️', '딱 두 갈래로 나뉘어요!'], ['🌫️', '여기저기 고루 퍼져 버려요!'], ['🎯', '모두 가운데로 가서 모여요!']], answer2: 0,
  hint2: '화면 자국을 다시 봐요. 위와 아래에만 생기고, 가운데는 비어 있었지요?',
  kid: '위 아니면 아래, 딱 두 가지예요!',
  name: { term: '스핀', kid: '빙글 작은 자석', what: '전자는 빙글 도는 아주 작은 자석 같아요. 방향은 위↑ 아니면 아래↓, 딱 두 가지뿐이에요!' },
  habit: '팽이는 넓은 곳에서 돌리고, 돌아가는 팽이는 손으로 잡지 않아요.',
  adult: {
    core: '스핀: 전자 같은 입자가 타고난 각운동량으로, 입자를 아주 작은 자석처럼 행동하게 한다. 전자의 스핀은 어느 방향으로 재도 위(+½)나 아래(−½) 두 값만 나온다.',
    cond: ['실제로 공처럼 빙글 도는 것은 아니다. 팽이와 빙글 자석은 비유다.', '슈테른-게를라흐 실험(1922): 은 원자 빔을 고르지 않은 자기장에 통과시키자 연속으로 퍼지지 않고 딱 두 갈래로 갈라졌다.', '파울리 배타 원리: 한 자리(같은 오비탈)에는 스핀이 반대인 전자 둘까지만 들어간다.'],
    life: '병원의 MRI는 몸속 물에 있는 수소 원자핵의 스핀을 강한 자석으로 줄 세운 뒤 전파로 흔들어 사진을 만든다. 컴퓨터 하드디스크 읽기 헤드도 전자 스핀을 이용한다(거대 자기 저항, 2007 노벨 물리학상).',
    map: '빙글 도는 막대자석 = 전자 스핀, 주황 ↑ = 위 스핀, 보라 ↓ = 아래 스핀, 주황 자석 길 = 고르지 않은 자기장, 주황 의자 = 한 자리(오비탈)',
    more: '쇠가 자석이 되는 것은 쇠 속 많은 전자의 스핀이 같은 쪽을 보며 줄을 서기 때문이다(강자성). 2권 「자기장」 편의 자석과 이어진다.',
  },
};

SCENES.q4_spin = (g, ctx) => {
  const SKY = '#38bdf8', ORG = '#f97316', PURP = '#8b5cf6', YEL = '#fde047', CHAIR = '#f59e0b', LAV = '#e0e7ff';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const cA = new THREE.Color(BOOK.sceneBg), cB = new THREE.Color(LAV), cT = new THREE.Color();
  const setBg = k => { cT.copy(cA).lerp(cB, k); ctx.bg(cT); };
  const labs = [];
  const L = (txt, sz, col, x, y, z, par = g) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); labs.push(l); return l; };
  const fade = (o, k) => o.traverse(m => { const mm = m.material; if (!mm) return; if (mm.userData.b0 === undefined) mm.userData.b0 = mm.opacity; mm.transparent = true; mm.opacity = mm.userData.b0 * k; });
  const G = [0, 1, 2, 3, 4, 5].map(() => { const q = new THREE.Group(); g.add(q); return q; });
  const upArrow = (col, len = .7) => { const a = arrow(len, col, .05); if (col === ORG) a.rotation.z = Math.PI; return a; }; // 주황 ↑ 위, 보라 ↓ 아래

  // 팽이: 꼭짓점 y=0
  function mkTop(col) {
    const t = new THREE.Group(), spin = new THREE.Group(); t.add(spin);
    const cone = mesh(new THREE.ConeGeometry(.36, .46, 24), col, 0, .26, 0); cone.rotation.x = Math.PI;
    spin.add(cone, cyl(.42, .42, .08, '#ffffff', 0, .52, 0), cyl(.05, .05, .32, col, 0, .72, 0), ball(.06, '#1f2937', .34, .57, 0));
    t.userData.spin = spin; return t;
  }
  // 하늘색 전자 + 스핀 화살표 + 도는 고리
  function mkElec(up) {
    const e = new THREE.Group(), body = critter(.3, SKY, { squash: 1 }); e.add(body);
    const col = up ? ORG : PURP, a = arrow(.6, col, .045);
    if (up) { a.rotation.z = Math.PI; a.position.y = .3; } else a.position.y = .92;
    const ring = mesh(new THREE.TorusGeometry(.44, .018, 6, 48), col); ring.rotation.x = Math.PI / 2;
    const dot = ball(.055, col);
    e.add(a, ring, dot); e.userData = { body, dot, up }; return e;
  }
  const spinDot = (e, t) => { const an = (e.userData.up ? 1 : -1) * t * 4; e.userData.dot.position.set(.44 * Math.cos(an), 0, -.44 * Math.sin(an)); wobble(e.userData.body, t, .3); };

  // ── ① 팽이 두 개 ──
  G[1].add(floor(8, 3.2, '#fde7c4'));
  const bori1 = animal('bear', '#c68642', .95); bori1.position.set(-2.3, 0, -.6); bori1.rotation.y = .8; G[1].add(bori1);
  const topA = mkTop(ORG), topB = mkTop(PURP); topA.position.set(-.6, 0, .3); topB.position.set(1.4, 0, .3); topA.scale.setScalar(1.6); topB.scale.setScalar(1.6); G[1].add(topA, topB);
  const aA = upArrow(ORG, .8), aB = upArrow(PURP, .8); G[1].add(aA, aB);
  const lA = L('↑ 위로 빙글', .42, ORG, -.6, 2.6, .3, G[1]), lB = L('↓ 아래로 빙글', .42, PURP, 1.4, 2.6, .3, G[1]);
  const runTop = (tp, t, dir, t0) => {
    const d = seg(t, t0, t0 + .6); tp.position.y = .8 * (1 - d); tp.userData.spin.rotation.y = dir * Math.max(0, t - t0) * 9;
    tp.rotation.z = .07 * Math.sin(t * 3 + dir) * d; tp.rotation.x = .07 * Math.cos(t * 3 + dir) * d;
  };
  const s1 = t => {
    setBg(0); waddle(bori1, t, .3); bori1.userData.armR.rotation.z = -1.1 - .4 * Math.sin(t * 4);
    runTop(topA, t, 1, .3); runTop(topB, t, -1, 1.0);
    aA.visible = t > 2; aA.position.set(-.6, 1.4, .3); aB.visible = t > 2.6; aB.position.set(1.4, 2.25, .3);
    lA.visible = t > 2.4; lB.visible = t > 3.0;
  };

  // ── ② 빙글 도는 막대자석 ──
  G[2].add(floor(8, 3.2, '#fde7c4'));
  const bori2 = animal('bear', '#c68642', .95); bori2.position.set(-2.3, 0, -.6); bori2.rotation.y = .8; G[2].add(bori2);
  const top2 = mkTop(ORG); top2.position.set(-1.0, 0, .3); top2.scale.setScalar(1.4); G[2].add(top2);
  const stand = cyl(.45, .55, .14, '#94a3b8', 1.0, .07, 0); G[2].add(stand);
  function mkMag() {
    const m = new THREE.Group(), sp = new THREE.Group(); m.add(sp);
    sp.add(box(.3, .5, .3, ORG, 0, .65, 0), box(.3, .5, .3, PURP, 0, .15, 0), (n => (n.position.set(0, .7, .17), n))(label('N', .26, '#ffffff')), (n => (n.position.set(0, .2, .17), n))(label('S', .26, '#ffffff')));
    m.userData.sp = sp; return m;
  }
  const mag = mkMag(); mag.position.set(1.0, .14, 0); mag.scale.setScalar(1.4); G[2].add(mag);
  const clips = [0, 1, 2].map(i => { const c = box(.06, .22, .03, '#64748b'); G[2].add(c); return c; });
  const clipHome = [V(1.9, .1, .3), V(2.1, .1, -.2), V(1.7, .1, -.4)], clipOn = [V(.18, .95, .05), V(-.12, 1.0, .1), V(.0, 1.02, -.17)];
  const aM = upArrow(ORG, .7); G[2].add(aM);
  const lStick = L('딱! 자석이에요', .42, ORG, .6, 2.75, 0, G[2]), lSpinM = L('빙글 도는 작은 자석', .42, ORG, .3, 2.95, 0, G[2]);
  const s2 = t => {
    setBg(0); waddle(bori2, t, .2); runTop(top2, t, 1, -1);
    const spinK = seg(t, 3.2, 4.2); mag.userData.sp.rotation.y = spinK * Math.max(0, t - 3.2) * 8;
    clips.forEach((c, i) => {
      const k = seg(t, .8 + i * .35, 1.4 + i * .35);
      if (k < 1) { c.position.lerpVectors(clipHome[i], clipOn[i].clone().multiplyScalar(1.4).add(mag.position), k); c.rotation.set(0, 0, 0); c.visible = true; }
      else { // 자석과 함께 돌아요
        const an = mag.userData.sp.rotation.y, p = clipOn[i]; c.position.set(mag.position.x + 1.4 * (p.x * Math.cos(an) + p.z * Math.sin(an)), mag.position.y + 1.4 * p.y, 1.4 * (-p.x * Math.sin(an) + p.z * Math.cos(an))); c.rotation.set(0, an, 0);
      }
    });
    aM.visible = t > 4.2; aM.position.set(1.0, 1.95, 0);
    lStick.visible = t > 1.6 && t < 3.6; lSpinM.visible = t > 4.4;
  };

  // ── ③ 바뀌는 장면: 빙글 자석 → 하늘색 전자 ──
  const life3 = new THREE.Group(); G[3].add(life3);
  life3.add(floor(8, 3.2, '#fde7c4'));
  const bori3 = animal('bear', '#c68642', .95); bori3.position.set(-2.3, 0, -.6); bori3.rotation.y = .8; life3.add(bori3);
  const stand3 = cyl(.45, .55, .14, '#94a3b8', 0, .07, 0); life3.add(stand3);
  const mag3 = mkMag(); G[3].add(mag3);
  const aM3 = upArrow(ORG, .7); G[3].add(aM3);
  const e3u = mkElec(true), e3d = mkElec(false); G[3].add(e3u, e3d);
  const lMap3 = L('● 빙글 자석 = 하늘색 전자', .42, SKY, 0, 2.85, 0, G[3]), lTwo = L('위↑ 아니면 아래↓, 딱 두 가지!', .42, '#1e3a8a', 0, 2.85, 0, G[3]);
  const s3 = t => {
    const k = seg(t, 1.6, 4.6), split = seg(t, 6.2, 7.6), up = seg(t, 4.2, 5.4);
    setBg(k); life3.visible = k < .99; fade(life3, 1 - k);
    mag3.visible = k < .99; fade(mag3, 1 - k); mag3.position.set(0, .12 + 1.0 * up, 0); mag3.scale.setScalar(lerp(1.4, .6, k));
    mag3.userData.sp.rotation.y = t * 8;
    aM3.visible = k < .99; fade(aM3, 1 - k); aM3.position.set(0, mag3.position.y + 1.33 * mag3.scale.x, 0); aM3.scale.setScalar(lerp(1, .6, k));
    e3u.visible = k > .01; fade(e3u, k); e3u.position.set(lerp(0, -1.2, split), lerp(.55, 1.15, up), 0); e3u.scale.setScalar(lerp(.8, 1.4, k)); spinDot(e3u, t);
    e3d.visible = split > .01; fade(e3d, split); e3d.scale.setScalar(1.4); e3d.position.set(lerp(0, 1.2, split), 1.15, 0); spinDot(e3d, t);
    lMap3.visible = t > 4.0 && t < 6.6; lTwo.visible = t > 7.4;
  };

  // ── ④ 주황 자석 길: 딱 두 갈래 ──
  const MX = -.2;
  const poleU = box(2.0, .55, 1.0, ORG, MX, 2.35, 0), poleD = box(2.0, .55, 1.0, ORG, MX, .3, 0); G[4].add(poleU, poleD);
  const wedge = mesh(new THREE.ConeGeometry(.3, .4, 4), ORG, MX, 1.92, 0); wedge.rotation.x = Math.PI; wedge.scale.set(3.3, 1, 1.6); G[4].add(wedge);
  for (let i = 0; i < 5; i++) { const x = MX - .8 + i * .4; const pts = []; for (let j = 0; j <= 12; j++) { const y = .58 + (1.68 - .58) * j / 12; pts.push(V(x + .12 * Math.sin(j / 12 * Math.PI) * (i - 2) * .5, y, .45)); } G[4].add(line(pts, ORG)); }
  const gun = box(.5, .4, .4, '#64748b', -2.45, 1.3, 0); G[4].add(gun);
  const screen = box(.08, 2.4, 1.2, '#ffffff', 2.25, 1.3, 0); G[4].add(screen);
  const midBox = new THREE.Mesh(new THREE.BoxGeometry(.04, .5, .9), new THREE.MeshBasicMaterial({ color: '#94a3b8', transparent: true, opacity: .35, depthWrite: false })); midBox.position.set(2.19, 1.3, 0); G[4].add(midBox);
  const SEQ = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1], NE = SEQ.length;
  const es4 = SEQ.map(u => { const e = mkElec(!!u); e.scale.setScalar(.7); G[4].add(e); return e; });
  const marks = SEQ.map((u, i) => { const m = ball(.07, u ? ORG : PURP); m.position.set(2.19, 1.3 + (u ? .78 : -.78) + ((i * 37) % 7 - 3) * .025, ((i * 53) % 9 - 4) * .08); G[4].add(m); return m; });
  const lPath = L('● 주황 자석 길', .42, ORG, MX, 3.0, 0, G[4]), lMid = L('가운데는 없어요!', .42, '#1e3a8a', 1.3, 3.0, 0, G[4]);
  const FT = 1.7;
  const s4 = t => {
    setBg(1);
    es4.forEach((e, i) => {
      const t0 = 1 + i * .9, s = (t - t0) / FT, u = SEQ[i];
      e.visible = s >= 0 && s < 1; marks[i].visible = s >= 1;
      if (!e.visible) return;
      const x = lerp(-2.2, 2.12, s), d = Math.max(0, x - (MX - 1.0)) / (2.12 - (MX - 1.0));
      e.position.set(x, 1.3 + (u ? 1 : -1) * .78 * d * d, 0); spinDot(e, t * 2);
    });
    lPath.visible = t < 6; lMid.visible = t > 8.4;
    midBox.visible = t > 8.4;
  };

  // ── ⑤ 주황 의자: ↑ 하나 ↓ 하나 둘까지 ──
  const chair = new THREE.Group(); G[5].add(chair);
  chair.add(box(2.0, .14, .8, CHAIR, 0, .62, 0), box(2.0, .9, .12, CHAIR, 0, 1.12, -.36));
  [[-.9, .3], [.9, .3], [-.9, -.3], [.9, -.3]].forEach(([x, z]) => chair.add(box(.1, .6, .1, '#b45309', x, .3, z)));
  const eU = mkElec(true), eD = mkElec(false), eX = mkElec(true); G[5].add(eU, eD, eX);
  const bump = new THREE.Mesh(new THREE.SphereGeometry(.35, 14, 10), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: .8, depthWrite: false })); G[5].add(bump);
  const lFull = L('콩! 꽉 찼어요', .44, '#ca8a04', 0, 2.85, 0, G[5]), lTwo5 = L('↑ 하나 ↓ 하나, 둘까지!', .42, '#1e3a8a', 0, 2.85, 0, G[5]);
  const arc = (a, b, k, h) => V(lerp(a.x, b.x, k), lerp(a.y, b.y, k) + h * 4 * k * (1 - k), lerp(a.z, b.z, k));
  const SU = V(-.5, 1.0, .05), SD = V(.5, 1.0, .05);
  const s5 = t => {
    setBg(1);
    eU.position.copy(arc(V(-2.4, 1.0, .5), SU, seg(t, 1, 2.2), 1)); spinDot(eU, t);
    eD.position.copy(arc(V(2.4, 1.0, .5), SD, seg(t, 2.6, 3.8), 1)); spinDot(eD, t);
    let px;
    if (t < 6.4) px = arc(V(-2.3, 2.6, .6), V(0, 1.55, .25), seg(t, 4.8, 6.4), .6);
    else px = arc(V(0, 1.55, .25), V(-2.0, .9, .8), seg(t, 6.4, 8.0), 1.2);
    eX.visible = t > 4.6; eX.position.copy(px); spinDot(eX, t);
    bump.visible = t > 6.3 && t < 6.75; bump.position.set(0, 1.45, .25); bump.scale.setScalar(1 + 3 * (t - 6.3));
    lFull.visible = t > 6.4 && t < 8.6; lTwo5.visible = t > 8.6;
  };

  const draw = (t, ph) => {
    labs.forEach(l => l.visible = false);
    G.forEach((q, i) => q.visible = (i === ph) || (ph === 0 && (i === 3 || i === 4)));
    if (ph === 1) s1(t); else if (ph === 2) s2(t); else if (ph === 3) s3(t); else if (ph === 4) s4(t); else if (ph === 5) s5(t);
    else if (t < 7.6) { G[4].visible = false; s3(t); } else { G[3].visible = false; s4((t - 7.6) * 1.75 + .3); }
    if (nm()) labs.forEach(l => l.visible = false);
  };
  const bridgeSpot = ['🔍 바뀌는 자석', () => (mag3.visible ? mag3 : e3u).getWorldPosition(V()).add(V(0, .5, 0)), 2.6, '빙글 도는 자석이 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [1.4, 5.4], slow: .5 }];
  draw.spots = {
    1: [['🔍 주황 팽이', topA, 2.4, '주황 팽이는 이쪽으로 빙글, 화살표는 위↑', null, { loop: [.2, 3.6], slow: .5 }], ['🔍 보라 팽이', topB, 2.4, '보라 팽이는 반대쪽으로 빙글, 화살표는 아래↓', null, { loop: [.9, 4.2], slow: .5 }]],
    2: [['🔍 빙글 자석', mag, 2.8, '막대자석이 팽이처럼 빙글 돌아요. 빙글 도는 작은 자석!', null, { loop: [3.0, 6.6], slow: .5 }], ['🔍 붙는 클립', mag, 2.2, '클립이 자석에 딱 붙어요', null, { loop: [.6, 2.8], slow: .5 }]],
    3: [bridgeSpot, ['🔍 두 가지 전자', [0, 1.3, 0], 3.6, '위↑ 전자와 아래↓ 전자, 딱 두 가지예요', null, { loop: [6.0, 9.5], slow: .5 }]],
    4: [['🔍 갈라지는 곳', [.9, 1.3, 0], 3.4, '자석 길을 지나며 위↑ 전자는 위로, 아래↓ 전자는 아래로 가요', null, { loop: [1.0, 4.6], slow: .5 }], ['🔍 화면 자국', [2.2, 1.3, 0], 3.0, '자국은 위와 아래에만! 가운데는 비어 있어요', [-.75, 1.45], { loop: [6.5, 12], slow: .5 }]],
    5: [['🔍 꽉 찬 의자', chair, 3.4, '위↑ 하나 아래↓ 하나가 앉으면 꽉 차요. 셋째는 콩!', null, { loop: [5.4, 8.4], slow: .5 }], ['🔍 나란히 앉기', [0, 1, 0], 2.6, '위↑와 아래↓가 나란히 앉아요', null, { loop: [.8, 4.2], slow: .5 }]],
    0: [bridgeSpot, ['🔍 갈라지는 곳', [.9, 1.3, 0], 3.4, '위↑ 전자는 위로, 아래↓ 전자는 아래로!', null, { loop: [7.6, 12.6], slow: .5 }]],
  };
  draw.cam = {
    1: [[.6, 0], [3.4, 1], [6.4, -1]], 2: [[.8, 1], [3.0, 0], [7.6, -1]], 3: [[1.4, 0], [5.6, -1]],
    4: [[2.6, 0], [6.2, -1], [8.4, 1], [11.4, -1]], 5: [[5.2, 0], [9.6, -1]], 0: [[1.4, 0], [5.8, -1], [8.4, 1], [12.4, -1]],
  };
  return draw;
};
