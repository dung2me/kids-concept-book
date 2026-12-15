// 3. 자기장 (지구 자석 방패) · BRIEF5: 자석 하나로 끝까지, 주황 자석 길은 모든 장면에서 같은 색
LESSONS[2] = {
  scene: 'q2_field', law: '지구가 숨겨 둔 자석 방패', title: '바둑이의 자석 놀이',
  cam: [0, 2.4, 7.6], tgt: [0, 1.15, 0], fit: 1.2, T: 12,
  story: '지난번엔 우주 주소를 알아봤지요? 오늘은 바둑이가 자석 놀이를 해요. 지구가 숨겨 둔 방패를 찾아봐요.',
  watch: [
    ['바둑이가 자석을 클립에 가까이 대요. 클립이 착! 자석에 달라붙어요.', 9.5, '🔍 「착! 붙는 곳」을 누르면 클립이 붙는 순간이 천천히 되풀이돼요'],
    ['같은 자석에 쇳가루를 뿌리면, 보이지 않는 주황 자석 길을 따라 줄을 서요.', 11, '🔍 「쇳가루」를 누르면 쇳가루가 줄 서는 순간이 천천히 되풀이돼요'],
    ['나침반을 자석 둘레로 옮겨 봐요. 빨간 바늘도 주황 자석 길을 따라 빙글 돌아요!', 11, '🔍 「나침반」을 누르면 바늘이 주황 길을 따라 도는 모습이 천천히 되풀이돼요'],
    ['자석과 주황 길을 그대로 지구 속에 넣어 봐요. 지구 속 쇳물이 빙글빙글 돌아 큰 자석이 돼요. 그래서 바늘이 북쪽을 봐요!', 12, '🔍 「지구 속 자석」을 누르면 자석이 지구 속으로 들어가는 순간이 천천히 되풀이돼요'],
    ['지구의 주황 자석 길은 방패예요! 해 바람을 비켜 내고, 끝으로 들어온 알갱이는 오로라로 빛나요.', 12],
    ['⚛️ 양자 한 조각 · 자석 속 전자는 모두 같은 쪽을 보는 빙글 작은 자석이에요. 쇠못 속 작은 자석은 제각각이다가, 자석이 오면 줄을 맞춰 착!', 11, '🔍 「자석 속」을 누르면 작은 자석들이 같은 쪽을 보는 모습이 천천히 되풀이돼요'],
  ],
  q: '쇳가루와 빨간 바늘은 무엇을 따라 줄을 섰나요?',
  choices: [['🟠', '주황 자석 길을요!'], ['🌬️', '부는 바람을 따라요!'], ['🐶', '바둑이 꼬리를요!']], answer: 0,
  hint: '쇳가루도, 나침반의 빨간 바늘도 주황 선을 따라 줄을 섰지요?',
  q2: '지구가 큰 자석인 까닭은?',
  choices2: [['🔥', '속의 쇳물이 돌아서!'], ['🧲', '누가 큰 자석을 붙여서!'], ['🌙', '달이 꼭 붙잡아서!']], answer2: 0,
  hint2: '자석이 지구 속으로 들어가니, 둘레에 주황 쇳물이 빙글빙글 돌았어요.',
  kid: '지구 속 쇳물이 돌아서 큰 자석!',
  name: { term: '자기장', kid: '지구 자석 방패', what: '자석 둘레에 생기는 보이지 않는 자석 길이에요. 지구의 자기장은 해 바람을 막아 주는 방패예요!' },
  habit: '자석은 휴대폰이나 카드 가까이 두지 않아요.',
  adult: '어른용 · 자기장(magnetic field): 자석·전류 둘레에 생기는 힘의 장. 쇳가루와 나침반 바늘은 자기력선 방향으로 정렬한다. 지구 자기장은 외핵의 액체 철·니켈이 대류하며 만드는 지구 다이너모로 생기며(지구 속에 실제 막대자석이 있는 것은 아님, 쌍극자 모양이 비슷할 뿐), 자기권이 태양풍(대전 입자)을 비켜 내 대기를 지킨다. 극지방으로 들어온 입자가 공기 원자(산소·질소)를 들뜨게 하면 오로라가 빛난다(초록은 산소). 나침반 N극(빨강)은 지리상 북극 근처의 자기 S극에 끌린다. 양자 한 조각: 전자 하나하나는 스핀이라는 양자 성질 때문에 아주 작은 자석처럼 행동한다. 철 같은 강자성체 속에서는 이웃한 전자 스핀들이 같은 방향으로 정렬하려 하고(교환 상호작용), 그렇게 정렬한 작은 구역(자기 구역)들이 한 방향을 보면 자석이 된다. 그림의 「제각각인 쇠못」은 구역들의 방향이 제각각인 상태를 단순화한 것이며, 자석을 대면 구역들이 자석 둘레 자기장 방향으로 정렬해 쇠못이 끌려간다(그래서 쇠못 화살표는 자석 아래 자기장 방향인 왼쪽을 본다).',
};

SCENES.q2_field = (g, ctx) => {
  const ORANGE = '#f97316';
  const magnetBody = (s = 1) => { const m = new THREE.Group(); m.add(box(.9 * s, .38 * s, .3 * s, '#ef4444', .45 * s, 0, 0), box(.9 * s, .38 * s, .3 * s, '#3b82f6', -.45 * s, 0, 0)); return m; };
  const compass = (s = 1) => {
    const c = new THREE.Group();
    const face = cyl(.34 * s, .34 * s, .06 * s, '#f8fafc'); face.rotation.x = Math.PI / 2; c.add(face);
    const rim = mesh(new THREE.TorusGeometry(.34 * s, .035 * s, 8, 32), '#64748b'); c.add(rim);
    const needle = new THREE.Group(); needle.position.z = .06 * s; c.add(needle);
    const nr = mesh(new THREE.ConeGeometry(.06 * s, .28 * s, 8), '#ef4444', .14 * s, 0, 0); nr.rotation.z = -Math.PI / 2;
    const nw = mesh(new THREE.ConeGeometry(.06 * s, .28 * s, 8), '#e5e7eb', -.14 * s, 0, 0); nw.rotation.z = Math.PI / 2;
    needle.add(nr, nw, ball(.045 * s, '#334155')); c.userData.needle = needle; return c;
  };

  // ── 장면 1: 바둑이와 클립 ──
  const yard = new THREE.Group(); g.add(yard);
  yard.add(floor(9, 4.4, '#bbf7d0'));
  const dog = animal('dog', '#e7c08a', 1.0, { ear2: '#a16207' }); dog.position.set(-2.5, 0, .3); dog.rotation.y = 1.0; yard.add(dog);
  dog.userData.armR.rotation.x = -1.2;
  const hand = magnetBody(); yard.add(hand);
  const clipGeo = new THREE.TorusGeometry(.12, .03, 6, 20);
  const clips = Array.from({ length: 3 }, (_, i) => { const c = mesh(clipGeo, '#64748b'); c.scale.set(1.7, 1, 1); yard.add(c); return { c, a: V(1.25 + .45 * i, .04, .3 + (i % 2 ? .2 : -.05)), b: V(.92, .5 - .26 * i, .3), t0: 3.4 + .5 * i }; });
  const lStick = label('착! 붙어요', .46, '#fde047'); lStick.position.set(1.1, 1.75, .3); g.add(lStick);

  // ── 장면 2~4: 같은 자석, 판 위의 쇳가루 → 나침반 → 지구 속 ──
  const lab = new THREE.Group(); g.add(lab);
  const board = box(6.6, 3.6, .1, '#f8fafc', 0, 1.25, -.3); lab.add(board);
  const dip = new THREE.Group(); dip.position.set(0, 1.25, 0); lab.add(dip);
  const body = magnetBody(); dip.add(body);
  const fil = new THREE.Group(); dip.add(fil);
  const fGeo = new THREE.BoxGeometry(.2, .035, .03), R = Q2A.rnd(3);
  const filings = [];
  for (let x = -2.94; x <= 2.95; x += .42) for (let y = -1.55; y <= 1.56; y += .39) {
    if (Math.abs(x) < 1.15 && Math.abs(y) < .42) continue;
    const r = Math.hypot(x, y), rx = x / r, ry = y / r, bx = 3 * rx * rx - 1, by = 3 * rx * ry;
    const target = Math.atan2(by, bx), a0 = R() * Math.PI;
    const d = ((target - a0) % Math.PI + Math.PI * 1.5) % Math.PI - Math.PI / 2;
    const m = new THREE.Mesh(fGeo, mat('#475569')); m.position.set(x + (R() - .5) * .1, y + (R() - .5) * .1, .02); fil.add(m);
    filings.push({ m, a0, d, delay: .9 + .32 * r });
  }
  const linesG = new THREE.Group(); dip.add(linesG);
  const fLines = [];
  for (const L of [1.3, 1.9, 2.7, 3.7]) for (const sy of [1, -1]) {
    const pts = [];
    for (let k = 0; k <= 80; k++) {
      const p = .05 + (Math.PI - .1) * k / 80, r = L * Math.sin(p) ** 2, x = r * Math.cos(p), y = sy * r * Math.sin(p);
      if (r < .5 || Math.abs(x) > 3.15 || Math.abs(y) > 1.7) continue;
      pts.push(V(x, y, .06));
    }
    if (pts.length < 2) continue;
    const l = line(pts, ORANGE); linesG.add(l); fLines.push(l);
  }
  // 나침반이 따라가는 길 (L = 1.9 위쪽 선): 빨간 끝에서 나와 파란 끝으로
  const pathAt = u => { const p = .32 + (Math.PI - .64) * u, r = 1.9 * Math.sin(p) ** 2; return V(r * Math.cos(p), r * Math.sin(p), .25); };
  const comp3 = compass(.85); dip.add(comp3);
  const lPath = label('● 주황 자석 길', .42, '#ea580c', '#fffbeb'); lPath.position.set(0, 3.7, .1); g.add(lPath);
  const lFollow = label('바늘도 길을 따라요', .42, '#fde047'); lFollow.position.set(0, -.35, .3); g.add(lFollow);
  // 지구 (같은 자리에서 자석을 감싸요)
  const ER4 = 1.05;
  const earth4 = new THREE.Group(); earth4.position.set(0, 1.25, 0); lab.add(earth4);
  earth4.add(mesh(new THREE.SphereGeometry(ER4, 32, 20), tmat('#3b82f6', .38)));
  for (const [x, y, z, s] of [[.6, .4, .5, .35], [-.6, -.2, .6, .33], [.1, -.7, .5, .3]]) { const d = V(x, y, z).normalize().multiplyScalar(ER4 * .86); earth4.add(mesh(new THREE.SphereGeometry(ER4 * s, 16, 10), tmat('#22c55e', .5), d.x, d.y, d.z)); }
  const swirl = new THREE.Group(); earth4.add(swirl);
  const sw = [0, 1, 2].map(i => { const m = mesh(new THREE.TorusGeometry(.42 + .06 * i, .03, 8, 40), emat('#fb923c', .9)); m.rotation.x = Math.PI / 2 + .3 * (i - 1); swirl.add(m); return m; });
  const compE = compass(.5); compE.position.set(.35, .25, ER4 + .02); earth4.add(compE);
  compE.userData.needle.rotation.z = Math.PI / 2;
  const lBig = label('지구도 큰 자석!', .46, '#fde047'), lN = label('북쪽', .4, '#bfdbfe'); lBig.position.set(0, 3.2, 0); lN.position.set(0, 2.62, 0); g.add(lBig, lN);
  const stars = starField(350, 24); g.add(stars);

  // ── 장면 5: 지구 자석 방패 ──
  const sp = new THREE.Group(); sp.position.set(0, 1.15, 0); g.add(sp);
  const sun = Q2A.sun(.6); sun.position.set(-2.7, 0, 0); sp.add(sun);
  const EX = 1.25, ER = .72;
  const earth = new THREE.Group(); earth.position.set(EX, 0, 0); sp.add(earth);
  earth.add(mesh(new THREE.SphereGeometry(ER, 32, 20), tmat('#3b82f6', .4)));
  for (const [x, y, z, s] of [[.6, .4, .5, .35], [-.6, -.2, .6, .33], [.1, -.7, .5, .3]]) { const d = V(x, y, z).normalize().multiplyScalar(ER * .85); earth.add(mesh(new THREE.SphereGeometry(ER * s, 16, 10), tmat('#22c55e', .55), d.x, d.y, d.z)); }
  const core = new THREE.Group(); earth.add(core);
  const mini = magnetBody(.3); mini.rotation.z = -Math.PI / 2; core.add(mini);
  const sw1 = mesh(new THREE.TorusGeometry(.33, .03, 8, 32), emat('#fb923c', .9)), sw2 = mesh(new THREE.TorusGeometry(.37, .03, 8, 32), emat('#fb923c', .9));
  sw1.rotation.x = 1.3; sw2.rotation.x = 1.8; core.add(sw1, sw2);
  const eLines = [];
  for (const L of [1.25, 1.7, 2.3]) for (const sx of [1, -1]) {
    const pmin = Math.asin(Math.sqrt(ER / L)), pts = [];
    for (let k = 0; k <= 60; k++) { const p = pmin + (Math.PI - 2 * pmin) * k / 60, r = L * Math.sin(p) ** 2; pts.push(V(sx * r * Math.sin(p), r * Math.cos(p), 0)); }
    const l = line(pts, ORANGE); earth.add(l); eLines.push(l);
  }
  const aurMat = new THREE.MeshBasicMaterial({ color: '#4ade80', transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false });
  const aurN = new THREE.Group(), aurS = new THREE.Group();
  for (const [a, s] of [[aurN, 1], [aurS, -1]]) { a.position.set(0, s * (ER - .12), 0); earth.add(a); a.add(new THREE.Mesh(new THREE.CylinderGeometry(.42, .34, .32, 32, 1, true), aurMat)); }
  const pGeo = new THREE.SphereGeometry(.06, 10, 8), pMat = emat('#fde047', 1);
  const parts = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(pGeo, pMat); sp.add(m); const lane = i % 9; return { m, i, y0: -1.7 + 3.4 * lane / 8 + (i % 2 ? .07 : -.07), aur: i % 6 === 0 && lane >= 2 && lane <= 6 }; });
  const lShield = label('● 자석 방패', .42, '#fdba74'), lAur = label('오로라', .42, '#86efac');
  lShield.position.set(EX, 2.3, 0); lAur.position.set(EX + 1.1, 1.05, 0); sp.add(lShield, lAur);
  const lightC = new THREE.Color(Q2A.light), darkC = new THREE.Color(Q2A.dark), bgC = new THREE.Color();

  const yardAt = t => {
    const mx = lerp(-1.4, .45, seg(t, 1, 3)); hand.position.set(mx, .78, .3);
    clips.forEach(o => { const f = seg(t, o.t0, o.t0 + .45); o.c.position.lerpVectors(o.a, o.b, f); o.c.position.y += .35 * Math.sin(Math.PI * f); o.c.rotation.set(lerp(Math.PI / 2, 0, f), 0, lerp(0, Math.PI / 2, f)); });
    waddle(dog, t, t > 1 && t < 3 ? 1 : .2); dog.userData.head.rotation.y = t > 3.4 ? -.4 : 0;
    lStick.visible = t > 3.8;
  };
  const filAt = (t, k = 1) => filings.forEach(o => { const f = seg(t, o.delay, o.delay + .8); o.m.rotation.z = o.a0 + o.d * f * k + .25 * Math.sin(t * 13 + o.a0 * 5) * (f > 0 && f < 1 ? 1 : 0); });
  const linesAt = k => fLines.forEach(l => { l.visible = k > 0; l.geometry.setDrawRange(0, Math.ceil(l.geometry.attributes.position.count * k)); });
  const comp3At = u => {
    const p = pathAt(u), q = pathAt(Math.min(1, u + .01)), p2 = pathAt(Math.max(0, u - .01));
    comp3.position.copy(p); comp3.userData.needle.rotation.z = Math.atan2(q.y - p2.y, q.x - p2.x);
  };
  // m: 0 = 판 위 자석, 1 = 지구 속 자석
  const morphAt = (m, ts) => {
    dip.rotation.z = -Math.PI / 2 * m; body.scale.setScalar(lerp(1, .42, m)); linesG.scale.setScalar(lerp(1, .5, m));
    Q2A.show(board, 1 - m); Q2A.show(fil, 1 - m); Q2A.show(comp3, 1 - m);
    Q2A.show(earth4, m); earth4.scale.setScalar(lerp(.5, 1, m));
    Q2A.show(stars, m); bgC.copy(lightC).lerp(darkC, m); ctx.bg(bgC);
    const s = seg(ts, 0, 1); swirl.visible = m > .9; swirl.rotation.y = ts * 2.4; sw.forEach((r, i) => r.scale.setScalar(s * (1 + .05 * Math.sin(ts * 4 + i))));
    compE.userData.needle.rotation.z = Math.PI / 2 + .12 * Math.sin(ts * 6) * Math.exp(-ts);
  };
  const RS = 1.6;
  const spaceAt = ts => {
    core.rotation.y = ts * 2.2; wobble(sun, ts, .5);
    const kl = seg(ts, .3, 1.8); eLines.forEach(l => { l.visible = kl > 0; l.geometry.setDrawRange(0, Math.ceil(61 * kl)); });
    const ka = seg(ts, 5, 6.5); aurN.visible = aurS.visible = ka > 0; aurMat.opacity = ka * (.35 + .2 * Math.sin(ts * 5));
    aurN.scale.y = aurS.scale.y = 1 + .3 * Math.sin(ts * 3);
    parts.forEach(o => {
      const p = (ts * .16 + o.i * .618) % 1, x = -2.0 + 5.6 * p, dx = x - EX, s = Math.sign(o.y0) || 1;
      let y = o.y0;
      if (Math.abs(o.y0) < RS && dx > -RS) {
        if (o.aur) {
          const f = clamp((dx + RS) / 1.3, 0, 1);
          y = lerp(o.y0, s * (ER + .05), f) + s * .7 * Math.sin(Math.PI * f);
          o.m.position.set(lerp(EX - RS, EX - .15, f), y, 0); o.m.visible = f < .98 && ts > .3; return;
        }
        y = s * Math.max(Math.abs(o.y0), Math.sqrt(Math.max(0, RS * RS - dx * dx)));
      }
      o.m.position.set(x, y, 0); o.m.visible = x < 3.5;
    });
    lShield.visible = ts > 1.8; lAur.visible = ts > 6.2;
  };
  const which = w => {
    yard.visible = w === 1; lab.visible = w === 2; sp.visible = w === 3;
    if (w !== 2) { stars.visible = w === 3; if (stars.visible) Q2A.fade(stars, 1); ctx.bg(w === 3 ? Q2A.dark : Q2A.light); }
  };
  // ── 장면 6: ⚛️ 양자 한 조각 · 자석 속 빙글 작은 자석(전자 스핀) ──
  const qz = new THREE.Group(); g.add(qz);
  const spinE = () => { const p = new THREE.Group(); p.add(ball(.1, '#38bdf8')); const a = arrow(.44, '#f97316', .028); a.position.set(0, .22, .1); p.add(a); return p; };
  const mag = new THREE.Group(); mag.position.set(0, 2.15, 0); qz.add(mag);
  const magBody = new THREE.Group(); mag.add(magBody);
  magBody.add(box(1.6, .9, .3, '#ef4444', .8, 0, 0), box(1.6, .9, .3, '#3b82f6', -.8, 0, 0));
  const magE = new THREE.Group(); mag.add(magE);
  const nail = new THREE.Group(); qz.add(nail);
  const nailBody = new THREE.Group(); nail.add(nailBody);
  const shaft = cyl(.38, .38, 3.0, '#9ca3af'); shaft.rotation.z = Math.PI / 2; nailBody.add(shaft);
  const nHead = cyl(.56, .56, .14, '#6b7280', -1.57, 0, 0); nHead.rotation.z = Math.PI / 2; nailBody.add(nHead);
  const nTip = mesh(new THREE.ConeGeometry(.38, .55, 20), '#9ca3af', 1.77, 0, 0); nTip.rotation.z = -Math.PI / 2; nailBody.add(nTip);
  const nailE = new THREE.Group(); nail.add(nailE);
  const QR = Q2A.rnd(77), mE = [], nE = [];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
    const a = spinE(); a.position.set(-1.35 + .54 * i, r ? -.22 : .22, .25); magE.add(a); mE.push({ p: a, ph: QR() * 6 });
    const b = spinE(); b.position.set(-1.35 + .54 * i, r ? -.17 : .17, .45); nailE.add(b); nE.push({ p: b, a0: QR() * Math.PI * 2, ph: QR() * 6 });
  }
  const lE = label('● 전자 = 빙글 작은 자석', .4, '#7dd3fc'), lMag = label('같은 쪽을 봐요!', .46, '#fde047'), lNail = label('쇠못은 제각각', .42, '#e5e7eb'), lAlign = label('쇠못도 줄을 맞춰요!', .46, '#fde047');
  lE.position.set(0, 3.2, .3); lMag.position.set(0, 3.2, .3); lNail.position.set(0, -.5, .5); lAlign.position.set(0, 3.2, .3); qz.add(lE, lMag, lNail, lAlign);
  const qzFl = mesh(new THREE.SphereGeometry(.3, 14, 10), new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0, depthWrite: false })); qz.add(qzFl);
  const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
  const qzAt = t => {
    const m = seg(t, 2, 3.5);
    Q2A.fade(magBody, lerp(1, .22, m)); Q2A.fade(nailBody, lerp(1, .22, m));
    Q2A.show(magE, m); Q2A.show(nailE, m); magE.scale.setScalar(lerp(.4, 1, m)); nailE.scale.setScalar(lerp(.4, 1, m));
    mE.forEach(o => { o.p.rotation.z = Math.PI / 2 + .08 * Math.sin(t * 3 + o.ph); });
    const al = seg(t, 7, 8.5);
    nE.forEach(o => { const free = o.a0 + .5 * Math.sin(t * 1.7 + o.ph), d = wrapA(Math.PI - free); o.p.rotation.z = Math.PI / 2 + free + d * al + .05 * Math.sin(t * 3 + o.ph) * al; });
    const up = ease(seg(t, 8.6, 9.4)); nail.position.set(0, lerp(.35, 1.27, up), 0);
    const fk = (t - 9.4) / .6; qzFl.visible = fk > 0 && fk < 1; if (qzFl.visible) { qzFl.position.set(0, 1.68, .5); qzFl.scale.setScalar(.6 + 2 * fk); qzFl.material.opacity = .7 * (1 - fk); }
    const nm = Q2A.naming();
    lE.visible = !nm && t > 2.5 && t < 4.6; lMag.visible = !nm && t >= 4.6 && t < 7.1; lNail.visible = !nm && t >= 4.6 && t < 7.1; lAlign.visible = !nm && t >= 7.1;
  };
  qz.visible = false;

  const draw = (t, ph) => {
    hideAll(lStick, lPath, lFollow, lBig, lN); qz.visible = false;
    if (ph === 1) { which(1); yardAt(t); }
    else if (ph === 2) { which(2); morphAt(0, 0); comp3.visible = false; filAt(t); linesAt(seg(t, 5, 7.2)); lPath.visible = t > 6; }
    else if (ph === 3) { which(2); morphAt(0, 0); filAt(9); Q2A.fade(fil, .35); linesAt(1); comp3At(seg(t, 1.2, 9.5)); lPath.visible = true; lFollow.visible = t > 2; }
    else if (ph === 4) {
      which(2); const m = seg(t, 1.5, 5.5); morphAt(m, t - 5.5); filAt(9); linesAt(1); comp3At(.5);
      Q2A.show(fil, .35 * (1 - m));
      lPath.visible = t < 1.5; lBig.visible = t > 5.8; lN.visible = t > 7;
    }
    else if (ph === 5) { which(3); spaceAt(t); }
    else if (ph === 6) { which(0); qz.visible = true; qzAt(t); }
    else { which(2); const m = seg(t, 1, 5); morphAt(m, t - 5); filAt(9); linesAt(1); comp3At(.5); Q2A.show(fil, .35 * (1 - m)); lPath.visible = t < 1; lBig.visible = t > 5.3; lN.visible = t > 6.3; }
    if (Q2A.naming()) hideAll(lStick, lPath, lFollow, lBig, lN, lShield, lAur);
  };
  draw.spots = {
    1: [['🔍 착! 붙는 곳', [.95, .45, .3], 2.3, '자석 빨간 끝에 클립이 착 달라붙어요', null, { loop: [3, 5.6], slow: .5 }], ['🔍 바둑이', dog, 2.6, '바둑이가 자석을 클립에 대요']],
    2: [['🔍 쇳가루', [1.6, 2.0, 0], 2.4, '쇳가루가 주황 자석 길을 따라 줄을 서요', null, { loop: [.8, 4.2], slow: .5 }], ['🔍 자석 끝', [1.2, 1.25, 0], 2.4, '주황 길은 빨간 끝에서 나와 파란 끝으로 들어가요', null, { loop: [5, 7.6], slow: .5 }]],
    3: [['🔍 나침반', comp3, 1.9, '빨간 바늘이 주황 길을 따라 빙글 돌아요', null, { loop: [1.2, 6.5], slow: .5 }]],
    4: [['🔍 지구 속 자석', [0, 1.25, 0], 3.0, '판 위 자석이 작아져서 지구 속으로 쏙! 쇳물이 빙글빙글', null, { loop: [1.3, 7], slow: .5 }], ['🔍 나침반', compE, 1.5, '지구 위 나침반 빨간 바늘은 북쪽을 봐요']],
    5: [['🔍 속의 쇳물', core, 2.0, '지구 속 쇳물이 빙글빙글 돌아 큰 자석이 돼요', null, { loop: [0, 3.5], slow: .5 }], ['🔍 오로라', aurN, 2.0, '방패 끝으로 들어온 알갱이가 하늘을 빛나게 해요', null, { loop: [6, 10], slow: .5 }], ['🔍 비켜 가는 곳', () => sp.localToWorld(V(EX - 1.5, 1.0, 0)), 2.8, '해 바람이 주황 방패를 만나 옆으로 비켜 가요', null, { loop: [2, 6], slow: .5 }]],
    6: [['🔍 자석 속', [0, 2.15, .3], 2.6, '자석 속 작은 자석(전자)들은 모두 같은 쪽을 봐요', null, { loop: [2, 6], slow: .5 }], ['🔍 쇠못 속', nail, 2.6, '쇠못 속 작은 자석은 제각각이다가, 자석이 오면 줄을 맞춰요', null, { loop: [6.5, 10], slow: .5 }]],
    0: [['🔍 지구 속 자석', [0, 1.25, 0], 3.0, '판 위 자석이 지구 속으로 쏙!', null, { loop: [.8, 6], slow: .5 }], ['🔍 나침반', compE, 1.5, '빨간 바늘은 북쪽을 봐요', null, { loop: [5, 9], slow: .5 }]],
  };
  draw.cam = { 1: [[3.2, 0], [6.6, -1]], 2: [[1.4, 0], [4.6, -1], [5.2, 1], [9.4, -1]], 3: [[1.5, 0], [9.2, -1]], 4: [[1.6, 0], [6.4, -1], [7.4, 1], [10.6, -1]], 5: [[1.5, 0], [4.2, -1], [6.6, 1], [10.6, -1]], 6: [[2.4, 0], [5.6, -1], [6.8, 1], [10.4, -1]], 0: [[1, 0], [5.4, -1], [6.2, 1], [10, -1]] };
  return draw;
};
