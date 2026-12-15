// 양자물리 4권 7. 양자 얽힘 — 보리와 두리의 마법 짝꿍 동전(같이 빙글) → 두리가 기차로 멀리 → 보리 동전을 멈추니 금색, 그 순간 두리 동전은 꼭 회색 → 여러 번 해도 늘 반대 → 같은 자리에서 동전이 하늘색 전자 짝(↑ 주황 / ↓ 보라)으로 → 멀리 떨어져도 하나를 보면 짝은 반대, 하지만 편지는 빨리 못 보내요
// 색 짝: 금색 동전 면 #fbbf24 = ↑ 주황 화살표 #f97316, 회색 동전 면 #9ca3af = ↓ 보라 화살표 #8b5cf6, 동전 = 하늘색 전자 #38bdf8
LESSONS[6] = {
  scene: 'q4_entangle', law: '멀리 있어도 짝꿍', title: '보리와 두리의 마법 짝꿍 동전',
  cam: [0, 2.2, 7.6], tgt: [0, 1.2, .3], fit: 1.2, T: 13,
  story: '지난번엔 전자가 빙글 도는 작은 자석이었지요? 오늘은 보리와 두리가 마법 짝꿍 동전 두 개를 같이 빙글 돌려요.',
  watch: [
    ['보리와 두리가 마법 짝꿍 동전 두 개를 같이 빙글 돌려요. 도는 동안은 금색도 회색도 아니에요.', 10, '🔍 「빙글 짝꿍 동전」을 누르면 두 동전이 함께 도는 모습이 천천히 되풀이돼요'],
    ['두리가 동전을 들고 기차를 타고 멀리 가요. 보리가 동전을 멈추니 금색! 그 순간 두리 동전은 꼭 회색!', 12, '🔍 「멈추는 순간」을 누르면 두 동전이 동시에 정해지는 순간이 천천히 되풀이돼요'],
    ['여러 번 해 봐요. 어떤 때는 보리가 금색, 어떤 때는 회색. 그래도 둘은 늘 반대예요!', 12, '🔍 「늘 반대」를 누르면 짝꿍 동전이 반대로 정해지는 모습이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 동전은 하늘색 전자로, 금색은 위 ↑ 주황, 회색은 아래 ↓ 보라 화살표예요.', 12, '🔍 「바뀌는 동전」을 누르면 동전이 전자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['전자 짝도 똑같아요! 아주 멀리 떨어져도, 하나를 보면 짝은 반대로 정해져요. 하지만 이걸로 편지를 빨리 보낼 수는 없어요.', 12, '🔍 「멀리 있는 짝꿍」을 누르면 두 전자가 반대로 정해지는 순간이 천천히 되풀이돼요'],
  ],
  q: '보리 동전이 금색이면, 멀리 간 두리 동전은?',
  choices: [['⚪', '꼭 회색이에요!'], ['🟡', '똑같이 금색이에요!'], ['🌀', '아무 색도 아니에요!']], answer: 0,
  hint: '보리가 동전을 멈춘 순간 두리 동전을 봤지요? 짝꿍 동전은 늘 반대였어요.',
  q2: '멀리 떨어진 하늘색 전자 짝은 어떻게 돼요?',
  choices2: [['🔁', '늘 반대로 정해져요!'], ['💨', '멀면 짝이 풀려 버려요!'], ['🟰', '둘이 늘 똑같아져요!']], answer2: 0,
  hint2: '한쪽 전자가 ↑ 주황이면 멀리 있는 짝은 ↓ 보라였지요? 아무리 멀어도 반대예요.',
  kid: '하나를 보면 짝꿍은 반대로!',
  name: { term: '양자 얽힘', kid: '멀리 있어도 짝꿍', what: '짝꿍으로 묶인 양자 알갱이는 아무리 멀리 떨어져도, 하나를 보는 순간 다른 하나가 반대로 정해져요. 그래도 이걸로 편지를 빨리 보낼 수는 없어요.' },
  habit: '멀리 사는 할머니, 할아버지께 가끔 안부 전화를 드려요.',
  adult: {
    core: '양자 얽힘: 두 입자가 하나의 양자 상태로 묶여서, 아무리 멀리 떨어져도 한쪽을 측정하면 다른 쪽의 결과가 그에 맞게(이 그림에서는 반대로) 정해지는 현상.',
    cond: ['측정 전에는 각 입자의 결과가 미리 정해져 있지 않다. 장갑 한 짝을 보면 다른 짝을 아는 것(미리 정해진 경우)과 다르다는 것을 벨 부등식 실험이 보여 주었다.', '한쪽 결과는 무작위라서, 얽힘만으로는 정보(편지)를 빛보다 빨리 보낼 수 없다. 결과를 비교하려면 보통의 통신이 필요하다.', '주변과 부딪히면(결어긋남) 얽힘이 쉽게 깨져서, 실험은 아주 조심스럽게 해야 한다.'],
    life: '양자 암호 통신은 얽힘·양자 상태를 이용해 누가 엿들으면 바로 드러나게 한다. 2017년 중국 위성 묵자호가 1,200 km 넘게 떨어진 곳 사이에서 얽힘을 나누는 실험에 성공했다.',
    map: '마법 짝꿍 동전 = 얽힌 전자 짝, 금색 동전 면 = 위 ↑(주황), 회색 동전 면 = 아래 ↓(보라), 동전을 멈추기 = 측정',
    more: '2022년 노벨 물리학상(알랭 아스페, 존 클라우저, 안톤 차일링거)은 얽힘을 실험으로 확인하고 벨 부등식 위반을 보인 공로다. 아인슈타인은 이를 "유령 같은 원격 작용"이라 부르며 의심했다. 빙글 도는 동전은 비유일 뿐, 실제 동전은 늘 한쪽 면이다.',
  },
};

SCENES.q4_entangle = (g, ctx) => {
  const GOLD = '#fbbf24', GREY = '#9ca3af', UP = '#f97316', DN = '#8b5cf6', ELEC = '#38bdf8', SPACE = '#0b1026';
  const BG0 = new THREE.Color(BOOK.sceneBg), BG1 = new THREE.Color(SPACE), bgc = new THREE.Color();
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const allLabels = [];
  const lab = (txt, sz, col) => { const l = label(txt, sz, col); g.add(l); allLabels.push(l); l.visible = false; return l; };

  // ── 생활 장면: 바닥, 기찻길, 보리·두리, 기차 ──
  const life = new THREE.Group(); g.add(life);
  life.add(floor(10, 4.2, '#fde7c4'));
  const track = box(6.4, .04, .5, '#a16207', 1.2, .02, .9); life.add(track);
  for (let i = 0; i < 12; i++) life.add(box(.08, .05, .7, '#78350f', -1.8 + i * .55, .03, .9));
  const bori = animal('bear', '#c68642', .9); bori.position.set(-2.5, 0, .2); bori.rotation.y = .35; life.add(bori);
  const train = new THREE.Group(); life.add(train);
  train.add(box(1.2, .55, .7, '#ef4444', 0, .45, 0), box(.5, .35, .72, '#fde68a', -.25, .78, 0), box(.35, .3, .3, '#334155', .45, .85, 0));
  for (const x of [-.4, .4]) for (const z of [-.37, .37]) { const w = cyl(.14, .14, .08, '#1f2937', x, .17, z); w.rotation.x = Math.PI / 2; train.add(w); }
  const duri = animal('rabbit', '#f5f5f4', .75); duri.position.set(-.1, .72, 0); train.add(duri);
  const puffs = Array.from({ length: 4 }, () => { const p = ball(.12, '#ffffff'); train.add(p); return p; });

  // ── 동전 (앞 금색, 뒤 회색) ──
  const mkCoin = () => {
    const c = new THREE.Group();
    const a = cyl(.3, .3, .03, GOLD); a.rotation.x = Math.PI / 2; a.position.z = .017;
    const b = cyl(.3, .3, .03, GREY); b.rotation.x = Math.PI / 2; b.position.z = -.017;
    const rim = mesh(new THREE.TorusGeometry(.3, .02, 6, 32), '#d6d3d1');
    c.add(a, b, rim); g.add(c); return c;
  };
  const coinA = mkCoin(), coinB = mkCoin();
  // 금색 면이 보이면 rotation.y = 0, 회색 면이 보이면 π
  const setCoin = (c, spin, t, face, k) => { c.rotation.y = spin * t * 14 + (face === 'G' ? 0 : Math.PI); c.visible = true; c.scale.setScalar(k); };

  // ── 양자 그림: 하늘색 전자 + 화살표 ──
  const mkElec = () => {
    const e = new THREE.Group();
    const body = critter(.32, ELEC, { squash: 1 }); e.add(body);
    const ar = new THREE.Group(); const au = arrow(1.1, UP, .08); au.rotation.z = Math.PI; au.position.y = -.55; ar.add(au); ar.position.x = .55; e.add(ar);
    const ad = new THREE.Group(); const dd = arrow(1.1, DN, .08); dd.position.y = .55; ad.add(dd); ad.position.x = .55; e.add(ad);
    const halo = mesh(new THREE.TorusGeometry(.48, .03, 6, 40), '#fde047'); e.add(halo);
    e.userData = { body, ar, ad, halo }; g.add(e); return e;
  };
  const eA = mkElec(), eB = mkElec();
  // spin=1 이면 ↑↓가 번갈아 번쩍(정해지지 않음), spin=0 이면 dir 쪽 하나만
  const setElec = (e, spin, t, dir, k, flash) => {
    const u = e.userData, w = Math.sin(t * 11) > 0;
    if (spin > .5) { u.ar.visible = w; u.ad.visible = !w; } else { u.ar.visible = dir === 'U'; u.ad.visible = dir === 'D'; }
    u.ar.rotation.z = u.ad.rotation.z = spin * .4 * Math.sin(t * 9);
    u.halo.visible = flash > 0; u.halo.scale.setScalar(1 + .6 * flash);
    e.scale.setScalar(k); wobble(u.body, t, spin);
  };

  // 별 (우주 장면)
  const stars = starField(260, 22); g.add(stars);
  // 연결 점선 (짝꿍)
  const link = line([[-2.6, 1.6, 0], [2.6, 1.6, 0]], '#fde047', true); g.add(link);
  const setLink = (a, b) => { const p = link.geometry.attributes.position.array; p.set([a.x, a.y, a.z, b.x, b.y, b.z]); link.geometry.attributes.position.needsUpdate = true; link.computeLineDistances(); };
  // 편지 + ✕
  const letter = new THREE.Group(); g.add(letter);
  letter.add(box(.6, .4, .04, '#ffffff'), line([[-.3, .2, .03], [0, -.02, .03], [.3, .2, .03]], '#94a3b8'));
  const xMark = lab('✕', .6, '#ef4444');

  const lSpin = lab('빙글빙글! 금색? 회색?', .42, '#fde047'), lGold = lab('● 금색!', .44, GOLD), lGrey = lab('● 회색!', .44, '#e5e7eb');
  const lOpp = lab('늘 반대!', .5, '#fde047'), lMorphA = lab('● 금색 = ↑ 주황', .38, UP), lMorphB = lab('● 회색 = ↓ 보라', .38, DN);
  const lFar = lab('아주 멀리 떨어져도', .4, '#fde047'), lMail = lab('편지는 빨리 못 보내요', .4, '#fecaca');
  const tally = Array.from({ length: 4 }, (_, i) => { const a = ball(.13, GOLD), b = ball(.13, GREY); g.add(a, b); return { a, b }; });
  const ROUND = ['G', 'R', 'R', 'G']; // 보리 결과 (두리는 늘 반대)

  const coinPos = { A: V(-1.9, 1.35, .5) };
  const TX = 2.0, trainX = t => lerp(-.4, TX, seg(t, .6, 4.2));

  const bgSet = k => { bgc.copy(BG0).lerp(BG1, k); ctx.bg(bgc); stars.visible = k > .05; stars.material.opacity = k; stars.material.transparent = true; };
  const reset = () => {
    allLabels.forEach(l => l.visible = false); tally.forEach(o => { o.a.visible = o.b.visible = false; });
    life.visible = true; setOpacity(life, 1); bgSet(0); link.visible = false; letter.visible = false;
    eA.visible = eB.visible = false; coinA.visible = coinB.visible = true; setOpacity(coinA, 1); setOpacity(coinB, 1);
    train.position.set(-.4, 0, .9); duri.userData.armR.rotation.z = 0; bori.userData.armR.rotation.z = 0;
    puffs.forEach(p => p.visible = false);
  };
  const trainPuff = (t, moving) => puffs.forEach((p, i) => { const k = (t * 1.4 + i / 4) % 1; p.visible = moving; p.position.set(.45 - k * .6, 1.05 + k * .8, 0); p.scale.setScalar(.5 + k); });

  // 장면 1: 나란히 같이 빙글
  const s1 = t => {
    train.position.set(-.4, 0, .9);
    coinA.position.copy(coinPos.A); coinB.position.set(-.4, 1.95, 1.2);
    setCoin(coinA, 1, t, 'G', 1); setCoin(coinB, 1, t + .7, 'R', 1);
    bori.userData.armR.rotation.z = -1 - .2 * Math.sin(t * 4); duri.userData.armR.rotation.z = -1 - .2 * Math.sin(t * 4 + 1);
    lSpin.visible = t > 1.2; lSpin.position.set(-1.3, 2.75, .5);
  };
  // 장면 2: 기차로 멀리 → 멈추면 금색 / 그 순간 회색
  const STOP2 = 7;
  const s2 = t => {
    const tx = trainX(t); train.position.set(tx, 0, .9); trainPuff(t, t > .6 && t < 4.2);
    waddle(duri, t, t > .6 && t < 4.2 ? .4 : 0);
    coinA.position.copy(coinPos.A); coinB.position.set(tx, 1.95, 1.2);
    const sp = t < STOP2 ? 1 : 1 - seg(t, STOP2, STOP2 + .5);
    setCoin(coinA, sp, t, 'G', t > STOP2 ? 1.25 : 1); setCoin(coinB, sp, t + .7, 'R', t > STOP2 ? 1.25 : 1);
    bori.userData.armR.rotation.z = t > STOP2 - .4 && t < STOP2 + .4 ? -1.6 : -1;
    if (t > STOP2 + .3) { lGold.visible = true; lGold.position.set(-1.9, 2.2, .5); lGrey.visible = true; lGrey.position.set(tx, 2.8, 1.2); }
  };
  // 장면 3: 여러 번 — 늘 반대
  const s3 = t => {
    const tx = TX; train.position.set(tx, 0, .9);
    const r = Math.min(3, Math.floor(t / 3)), tt = t - r * 3;
    coinA.position.copy(coinPos.A); coinB.position.set(tx, 1.95, 1.2);
    const sp = tt < 1.4 ? 1 : 1 - seg(tt, 1.4, 1.8), res = ROUND[r];
    setCoin(coinA, sp, t, res, 1.15); setCoin(coinB, sp, t + .7, res === 'G' ? 'R' : 'G', 1.15);
    for (let i = 0; i < 4; i++) {
      const done = i < r || (i === r && tt > 1.8); const o = tally[i];
      o.a.visible = o.b.visible = done;
      o.a.material.color.set(ROUND[i] === 'G' ? GOLD : GREY); o.b.material.color.set(ROUND[i] === 'G' ? GREY : GOLD);
      o.a.position.set(-2.6 + i * .34, 3.05, 0); o.b.position.set(1.4 + i * .34, 3.05, 0);
    }
    lOpp.visible = t > 4; lOpp.position.set(0, 3.0, 0);
  };
  // 장면 4 (= ph0): 바뀌는 장면 → 측정
  const s4 = t => {
    const tx = TX; train.position.set(tx, 0, .9);
    const m = seg(t, 1.6, 4.4);
    setOpacity(life, 1 - m); life.visible = m < .99; bgSet(.85 * m);
    coinA.position.copy(coinPos.A); coinB.position.set(tx, 1.95, 1.2);
    const sp = t < 8 ? 1 : 1 - seg(t, 8, 8.5), dirA = 'U';
    setCoin(coinA, 1, t, 'G', 1 - .6 * m); setCoin(coinB, 1, t + .7, 'R', 1 - .6 * m);
    setOpacity(coinA, 1 - m); setOpacity(coinB, 1 - m); coinA.visible = coinB.visible = m < .99;
    eA.visible = eB.visible = m > .01; eA.position.copy(coinA.position); eB.position.copy(coinB.position);
    setOpacity(eA, m); setOpacity(eB, m);
    setElec(eA, sp, t, dirA, .4 + .6 * m, t > 8 && t < 9.2 ? seg(t, 8, 9.2) : 0); setElec(eB, sp, t + .5, 'D', .4 + .6 * m, t > 8 && t < 9.2 ? seg(t, 8, 9.2) : 0);
    link.visible = m > .6; setLink(eA.position, eB.position);
    if (t > 4.4 && t < 7.8) { lMorphA.visible = true; lMorphA.position.set(-1.7, 2.6, .5); lMorphB.visible = true; lMorphB.position.set(tx - .6, 3.05, 1.2); }
    if (t > 8.5) { lOpp.visible = true; lOpp.position.set(.3, 2.9, .8); }
  };
  // 장면 5: 아주 멀리, 두 번 측정, 편지 ✕
  const s5 = t => {
    life.visible = false; bgSet(1); coinA.visible = coinB.visible = false;
    eA.visible = eB.visible = true; setOpacity(eA, 1); setOpacity(eB, 1);
    eA.position.set(-2.3, 1.3, 0); eB.position.set(1.9, 1.3, 0);
    link.visible = true; setLink(eA.position, eB.position);
    const run = t < 5.5 ? 0 : 1, tt = t - run * 5.5;
    const sp = tt < 2 ? 1 : 1 - seg(tt, 2, 2.4), fl = tt > 2 && tt < 3.2 ? seg(tt, 2, 3.2) : 0;
    const dA = run === 0 ? 'U' : 'D';
    setElec(eA, sp, t, dA, 1.2, fl); setElec(eB, sp, t + .5, dA === 'U' ? 'D' : 'U', 1.2, fl);
    lFar.visible = t < 2; lFar.position.set(0, 2.5, 0);
    if (tt > 2.4) { lOpp.visible = true; lOpp.position.set(0, 2.6, 0); }
    letter.visible = t > 9.6; letter.position.set(-1.2 + .8 * seg(t, 9.6, 10.6), .3, .3);
    xMark.visible = t > 10.6; xMark.position.set(-.4, .35, .5);
    lMail.visible = t > 10.6; lMail.position.set(0, -.35, .5); if (lMail.visible) lOpp.visible = false;
  };

  const draw = (t, ph) => {
    reset();
    if (ph === 1) s1(t); else if (ph === 2) s2(t); else if (ph === 3) s3(t); else if (ph === 5) s5(t); else s4(Math.min(t, 12));
    if (nm()) allLabels.forEach(l => l.visible = false);
  };
  draw.spots = {
    1: [['🔍 빙글 짝꿍 동전', coinA, 2.4, '두 동전이 같이 빙글 돌아요. 아직 금색도 회색도 아니에요', null, { loop: [1, 4], slow: .5 }]],
    2: [['🔍 멈추는 순간', coinA, 2.4, '보리 동전이 멈추니 금색이에요', null, { loop: [6.2, 8.6], slow: .5 }],
        ['🔍 두리 동전', coinB, 2.4, '그 순간 멀리 있는 두리 동전은 회색이에요', null, { loop: [6.2, 8.6], slow: .5 }]],
    3: [['🔍 늘 반대', [0, 2.2, .5], 5.4, '보리가 금색이면 두리는 회색, 보리가 회색이면 두리는 금색이에요', null, { loop: [3, 7], slow: .5 }]],
    4: [['🔍 바뀌는 동전', coinA, 2.6, '금색 동전이 같은 자리에서 ↑ 주황 화살표 전자로 바뀌어요', null, { loop: [1.4, 5], slow: .5 }],
        ['🔍 짝꿍 전자', eB, 2.6, '보리 전자가 ↑ 주황이면 짝꿍 전자는 ↓ 보라예요', null, { loop: [7.6, 10], slow: .5 }]],
    5: [['🔍 멀리 있는 짝꿍', [0, 1.3, 0], 6.6, '아주 멀리 떨어져도 하나를 보면 짝은 반대로 정해져요', null, { loop: [1.6, 4], slow: .5 }],
        ['🔍 편지', letter, 2.6, '하지만 이걸로 편지를 빨리 보낼 수는 없어요', null, { loop: [9.4, 12], slow: .5 }]],
  };
  draw.spots[0] = draw.spots[4];
  draw.cam = { 2: [[6.4, 0], [7.8, 1], [10.4, -1]], 3: [[3.6, 0], [9.6, -1]], 4: [[1.6, 0], [5, -1], [7.8, 1], [10.6, -1]], 5: [[1.8, 0], [4.4, -1], [9.4, 1]], 0: [[1.6, 0], [5, -1], [7.8, 1], [10.6, -1]] };
  return draw;
};
