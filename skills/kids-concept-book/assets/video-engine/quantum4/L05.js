// 양자물리 4권 5. 불확정성 원리 — 굴러가는 하늘색 공을 짧게/길게 찰칵 → 같은 자리에서 하늘색 공이 하늘색 전자로
//  → 노란 고리로 자리를 딱 잡으면 주황 빠르기 화살표가 사방으로 퍼져요 → 빠르기를 딱 정하면 자리가 하늘색 구름처럼 퍼져요
// 색 짝: 하늘색 공 = 하늘색 전자 / 노란 고리 = 자리(어디 있는지) / 주황 화살표 = 빠르기 / 하늘색 점 구름 = 퍼진 자리
LESSONS[4] = {
  scene: 'q4_unsure', law: '둘 다 딱 알 수는 없어요', title: '보리의 사진기와 하늘색 공',
  cam: [0, 1.9, 6.3], tgt: [0, 1.3, 0], fit: 1.12, T: 13,
  story: '지난번엔 상자를 열어 보면 색이 하나로 딱 정해졌지요? 오늘은 보리가 굴러가는 하늘색 공을 사진기로 찍어요.',
  watch: [
    ['보리가 굴러가는 하늘색 공을 짧게 찰칵! 사진 속 공이 또렷해요. 어디 있는지는 딱 알지만, 얼마나 빨랐는지는 몰라요.', 10, '🔍 「짧은 찰칵」을 누르면 또렷한 사진이 찍히는 순간이 천천히 되풀이돼요'],
    ['이번엔 길게 찰-칵! 공이 길쭉한 줄로 찍혀요. 얼마나 빨랐는지는 알지만, 어디 있었는지는 흐릿해요.', 10, '🔍 「길쭉한 사진」을 누르면 길게 찍히는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 하늘색 공이 아주 작은 하늘색 전자가 돼요. 전자도 둘 다 딱 알 수 있을까요?', 12, '🔍 「바뀌는 공」을 누르면 공이 전자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['노란 고리로 전자 자리를 딱 잡아요. 고리가 작아질수록, 주황 빠르기 화살표가 사방으로 퍼져요!', 11, '🔍 「자리 잡는 고리」를 누르면 화살표가 퍼지는 모습이 천천히 되풀이돼요'],
    ['이번엔 빠르기를 딱 정해요. 주황 화살표가 하나로 모이니, 전자 자리가 하늘색 구름처럼 퍼져요!', 12, '🔍 「퍼지는 구름」을 누르면 자리가 구름처럼 퍼지는 모습이 천천히 되풀이돼요'],
  ],
  q: '짧게 찰칵 찍은 하늘색 공 사진은 어땠나요?',
  choices: [['📸', '공이 또렷해요!'], ['〰️', '공이 길쭉하게 늘어나요!'], ['🙈', '공이 하나도 안 보여요!']], answer: 0,
  hint: '짧게 찰칵 찍으면 공이 한 자리에 콕 찍혔지요? 길쭉한 줄은 길게 찍었을 때였어요.',
  q2: '노란 고리로 전자 자리를 딱 잡으면 주황 화살표는?',
  choices2: [['🎆', '사방으로 퍼져요!'], ['➡️', '하나로 똑바로 모여요!'], ['💨', '화살표가 다 사라져요!']], answer2: 0,
  hint2: '노란 고리가 작아질수록 주황 화살표가 어떻게 됐는지 다시 떠올려 봐요.',
  kid: '자리를 딱 잡으면 빠르기가 퍼져요!',
  name: { term: '불확정성 원리', kid: '둘 다 딱 알 수는 없어요', what: '아주 작은 전자는 어디 있는지와 얼마나 빠른지를 둘 다 딱 알 수는 없어요. 하나를 딱 정하면 다른 하나가 퍼져요!' },
  habit: '사진을 찍을 때는 흔들리지 않게 두 손으로 꼭 잡아요.',
  adult: {
    core: '불확정성 원리(하이젠베르크, 1927): 입자의 위치와 운동량(질량×빠르기)을 동시에 정확히 알 수는 없다. 위치가 정확할수록 운동량이 퍼지고, 그 반대도 같다.',
    cond: ['측정 기술이 모자라서가 아니라 자연의 성질이다(Δx·Δp ≥ ħ/2).', '공이나 사람에게도 성립하지만 그 크기가 너무 작아 전자 같은 아주 작은 입자에서만 눈에 띈다.', '사진 비유의 한계: 사진은 우리가 잘 못 찍는 것이지만, 양자에서는 두 값이 처음부터 동시에 딱 정해져 있지 않다.'],
    life: '원자가 쭈그러들지 않는 까닭과 이어진다. 전자가 원자핵에 딱 붙으면(자리가 정해지면) 빠르기가 크게 퍼져 다시 멀어지므로, 원자에는 일정한 크기가 생긴다.',
    map: '하늘색 공 = 전자, 노란 고리 = 위치, 주황 화살표 = 운동량(빠르기), 하늘색 점 구름 = 퍼진 위치(1권 전자구름)',
    more: 'ħ(디랙 상수) ≈ 1.05×10⁻³⁴ J·s. 에너지와 시간 사이에도 비슷한 관계가 있다. 1권 「전자구름」의 구름 모양도 이 원리와 이어진다.',
  },
};

SCENES.q4_unsure = (g, ctx) => {
  const SKY = '#38bdf8', YEL = '#fde047', ORG = '#fb923c', LAV = '#e0e7ff';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const cA = new THREE.Color(BOOK.sceneBg), cB = new THREE.Color(LAV), cT = new THREE.Color();
  const setBg = k => { cT.copy(cA).lerp(cB, k); ctx.bg(cT); };
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const labs = [];
  const L = (txt, sz, col, x, y, z, par = g) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); labs.push(l); return l; };

  // ── 생활: 바닥, 보리, 사진기, 굴러가는 공, 사진 ──
  const life = new THREE.Group(); g.add(life);
  life.add(floor(8.6, 3.2, '#fde7c4'), box(3.9, .04, .55, '#e7c9a0', .35, .02, 0));
  const bori = animal('bear', '#c68642', .9); bori.position.set(-2.05, 0, -.45); bori.rotation.y = 1.0; life.add(bori);
  bori.userData.armR.rotation.z = -1.3;
  const camP = new THREE.Group();
  const lensM = new THREE.MeshStandardMaterial({ color: '#0f172a', emissive: YEL, emissiveIntensity: 0, roughness: .3 });
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .14, 18), lensM); lens.rotation.x = Math.PI / 2; lens.position.z = .15;
  camP.add(box(.44, .28, .2, '#334155'), lens, box(.1, .06, .08, '#94a3b8', -.12, .17, 0));
  camP.position.set(-1.65, .95, -.2); camP.rotation.y = 1.0; life.add(camP);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 12), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: .85, depthWrite: false }));
  flash.position.set(-1.45, 1.05, -.05); life.add(flash);
  const lClick = L('찰칵!', .46, YEL, -1.5, 1.8, 0, life);

  const photo = new THREE.Group(); photo.position.set(.35, 2.55, -.3); life.add(photo);
  photo.add(box(3.4, 1.3, .06, '#ffffff'), box(3.56, 1.46, .04, '#94a3b8', 0, 0, -.03), box(3.0, .04, .02, '#e7c9a0', 0, -.32, .05));
  const pDot = ball(.13, SKY); photo.add(pDot);
  const pStreak = new THREE.Mesh(new THREE.CapsuleGeometry(.1, 1, 6, 14), new THREE.MeshStandardMaterial({ color: SKY, transparent: true, opacity: .6, depthWrite: false })); pStreak.rotation.z = Math.PI / 2; photo.add(pStreak);
  const pRing = mesh(new THREE.TorusGeometry(.22, .03, 8, 36), emat(YEL, .6)); photo.add(pRing);
  const pRingBlur = new THREE.Mesh(new THREE.TorusGeometry(1, .09, 8, 40), new THREE.MeshBasicMaterial({ color: YEL, transparent: true, opacity: .35, depthWrite: false })); photo.add(pRingBlur);
  const pArrow = arrow(1, ORG, .045); pArrow.rotation.z = Math.PI / 2; photo.add(pArrow);
  const lHere = L('여기 딱!', .4, YEL, 0, 0, .1, photo), lSpdQ = L('빠르기는 ?', .4, ORG, 0, 0, .1, photo);
  const lSpd = L('빠르기는 알아요', .4, ORG, 0, 0, .1, photo), lWhere = L('어디 있었지?', .4, YEL, 0, 0, .1, photo);
  const toPhoto = x => (x - .35) / 1.75 * 1.3;

  // ── 공(생활)과 전자(양자) ──
  const ballL = ball(.24, SKY); g.add(ballL);
  const elec = critter(.3, SKY, { squash: 1 }); g.add(elec);
  const lMap = L('● 하늘색 공 = 하늘색 전자', .4, SKY, 0, 2.75, 0), lAsk = L('둘 다 딱 알 수 있을까?', .4, '#1e3a8a', 0, 2.25, 0);
  const EC = V(0, 1.25, 0);

  // ── 자리 고리 · 빠르기 화살표 · 구름 ──
  const ringM = new THREE.MeshStandardMaterial({ color: YEL, emissive: YEL, emissiveIntensity: .5, transparent: true });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 8, 64), ringM); g.add(ring);
  const NA = 13, arrows = [], aRnd = [];
  for (let i = 0; i < NA; i++) { const a = arrow(1, ORG, .05); g.add(a); arrows.push(a); aRnd.push([rnd(), rnd() * 2 - 1]); }
  const cloud = dotCloud(520, () => V(gauss() * .75, gauss() * .55, gauss() * .3), SKY, .075, .85); g.add(cloud);
  const lPin = L('자리를 딱!', .44, YEL, 0, 2.75, 0), lFan = L('빠르기가 퍼져요', .44, ORG, 0, -.35, 0);
  const lSpdFix = L('빠르기를 딱!', .44, ORG, 0, 2.75, 0), lSpread = L('자리가 퍼져요', .44, YEL, 0, -.5, 0);

  const bx = (t, t0, t1, x0, x1) => lerp(x0, x1, clamp((t - t0) / (t1 - t0), 0, 1));
  const placeBall = x => { ballL.position.set(x, .26, 0); ballL.rotation.z = -x / .24; };
  const hideQ = () => { hideAll(ring, cloud, ...arrows); elec.visible = false; };
  // k: 0 = 화살표 하나로 모임, 1 = 사방으로 퍼짐
  const setArrows = (k, t) => arrows.forEach((a, i) => {
    a.visible = true;
    const th = (i - (NA - 1) / 2) / ((NA - 1) / 2) * Math.PI * .97 * k + aRnd[i][1] * .25 * k;
    const len = 1.15 * (1 - .4 * k * aRnd[i][0]) * (1 + .03 * Math.sin(t * 5 + i));
    a.rotation.z = th + Math.PI / 2; a.scale.setScalar(len); a.position.copy(EC);
  });
  const setRing = (r, o = 1) => { ring.visible = true; ring.position.copy(EC); ring.scale.setScalar(r); ringM.opacity = o; };
  const fade = (o, k) => o.traverse(m => { const mm = m.material; if (!mm) return; if (mm.userData.b0 === undefined) mm.userData.b0 = mm.opacity; mm.transparent = true; mm.opacity = mm.userData.b0 * k; });
  const lifeOn = k => { life.visible = k > .01; fade(life, k); };

  // ① 짧게 찰칵
  const s1 = t => {
    setBg(0); lifeOn(1); ballL.visible = true; fade(ballL, 1); ballL.scale.setScalar(1);
    placeBall(bx(t, 0, 6, -1.35, 2.05));
    flash.visible = t > 3 && t < 3.3; flash.scale.setScalar(1 + 2 * (t - 3)); lensM.emissiveIntensity = flash.visible ? 1 : 0;
    const pk = seg(t, 3.2, 3.6); photo.visible = pk > 0; photo.scale.setScalar(pk);
    const px = toPhoto(bx(3, 0, 6, -1.35, 2.05));
    pDot.visible = true; pDot.position.set(px, -.17, .08); pStreak.visible = false; pRingBlur.visible = false;
    pRing.visible = t > 3.9; pRing.position.set(px, -.17, .1);
    pArrow.visible = t > 4.6; pArrow.position.set(px + .1, .25, .1); pArrow.scale.setScalar(.55);
    lClick.visible = t > 3 && t < 3.9;
    lHere.visible = t > 3.9; lHere.position.set(px, -.95, .1);
    lSpdQ.visible = t > 4.6; lSpdQ.position.set(px + .3, .95, .1);
    lSpd.visible = lWhere.visible = false;
  };
  // ② 길게 찰-칵
  const s2 = t => {
    setBg(0); lifeOn(1); ballL.visible = true; fade(ballL, 1); ballL.scale.setScalar(1);
    placeBall(bx(t, .5, 6.5, -1.35, 2.05));
    const open = t > 2 && t < 4.5; lensM.emissiveIntensity = open ? .6 + .4 * Math.sin(t * 12) : 0;
    flash.visible = open; flash.scale.setScalar(.6); flash.material.opacity = .45;
    lClick.visible = open; lClick.position.set(-1.5, 1.8, 0);
    const pk = seg(t, 4.6, 5.0); photo.visible = pk > 0; photo.scale.setScalar(pk);
    const xa = toPhoto(bx(2, .5, 6.5, -1.35, 2.05)), xb = toPhoto(bx(4.5, .5, 6.5, -1.35, 2.05));
    pDot.visible = false; pStreak.visible = true; pStreak.position.set((xa + xb) / 2, -.17, .08); pStreak.scale.set(1, (xb - xa), 1);
    pRing.visible = false; pRingBlur.visible = t > 5.3; pRingBlur.position.set((xa + xb) / 2, -.17, .1); pRingBlur.scale.set((xb - xa) / 2 + .25, .42, 1);
    pArrow.visible = t > 5.3; pArrow.position.set(xa, .22, .1); pArrow.scale.setScalar(xb - xa);
    lHere.visible = lSpdQ.visible = false;
    lSpd.visible = t > 5.3; lSpd.position.set((xa + xb) / 2, .95, .1);
    lWhere.visible = t > 6.2; lWhere.position.set((xa + xb) / 2, -.95, .12);
  };
  // ③ 바뀌는 장면: 공 → 전자
  const s3 = t => {
    const k = seg(t, 1.8, 4.6), up = seg(t, 4.6, 6);
    setBg(k); lifeOn(1 - k); photo.visible = false; flash.visible = false; lClick.visible = false;
    [lHere, lSpdQ, lSpd, lWhere].forEach(l => l.visible = false);
    placeBall(bx(t, 0, 1.5, -1.0, 0)); ballL.visible = k < .99; fade(ballL, 1 - k);
    elec.visible = k > .01; fade(elec, k);
    elec.position.set(0, lerp(.3, EC.y, up), 0); elec.scale.setScalar(lerp(.8, 1, k));
    elec.rotation.z = .1 * Math.sin(t * 4); wobble(elec, t, .5);
    lMap.visible = t > 4 && t < 9; lAsk.visible = t > 7;
    if (t > 7.6) { setRing(.6 + .05 * Math.sin(t * 3), .8); arrows.forEach((a, i) => a.visible = i === 6); setArrows(0, t); arrows.forEach((a, i) => a.visible = i === 6); }
  };
  // ④ 자리를 딱 → 빠르기 퍼짐
  const s4 = t => {
    setBg(1); lifeOn(0); ballL.visible = false;
    elec.visible = true; fade(elec, 1); elec.scale.setScalar(1); elec.position.copy(EC); elec.rotation.z = 0; wobble(elec, t, .3);
    const k = seg(t, 1, 5); setRing(lerp(1.45, .36, k)); setArrows(k, t);
    lPin.visible = t > 1.5; lFan.visible = t > 5;
  };
  // ⑤ 빠르기를 딱 → 자리 퍼짐
  const s5 = t => {
    setBg(1); lifeOn(0); ballL.visible = false;
    const k = seg(t, 1, 5);
    setArrows(1 - k, t); setRing(lerp(.36, 1.5, k), lerp(1, .35, k));
    elec.visible = true; fade(elec, lerp(1, .2, k)); elec.position.copy(EC); elec.scale.setScalar(1); wobble(elec, t, .3);
    cloud.visible = k > .02; cloud.position.copy(EC); cloud.scale.setScalar(.05 + .95 * k); cloud.rotation.y = t * .3;
    lSpdFix.visible = t > 1.5; lSpread.visible = t > 5;
  };

  const draw = (t, ph) => {
    labs.forEach(l => l.visible = false); hideQ(); flash.material.opacity = .85;
    if (ph === 1) s1(t); else if (ph === 2) s2(t); else if (ph === 3) s3(t); else if (ph === 4) s4(t); else if (ph === 5) s5(t);
    else { if (t < 6.5) s3(t); else s4((t - 6.5) * 1.15); }
    if (nm()) labs.forEach(l => l.visible = false);
  };
  const bridgeSpot = ['🔍 바뀌는 공', () => (ballL.visible ? ballL : elec).getWorldPosition(V()), 2.4, '하늘색 공이 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [1.6, 5.4], slow: .5 }];
  const pinSpot = ['🔍 자리 잡는 고리', elec, 3.6, '노란 고리가 작아질수록 주황 화살표가 사방으로 퍼져요', null, { loop: [.8, 5.8], slow: .5 }];
  draw.spots = {
    1: [['🔍 짧은 찰칵', photo, 3.0, '짧게 찍으면 공이 또렷해요. 어디 있는지는 딱 알아요', null, { loop: [2.7, 5.6], slow: .5 }], ['🔍 굴러가는 공', ballL, 2.4, '공은 계속 굴러가요. 얼마나 빠를까요?']],
    2: [['🔍 길쭉한 사진', photo, 3.0, '길게 찍으면 공이 길쭉한 줄이 돼요. 빠르기는 알지만 자리는 흐릿해요', null, { loop: [4.4, 7.4], slow: .5 }], ['🔍 보리의 사진기', camP, 2.0, '사진기 눈이 오래 열려 있어요', null, { loop: [1.8, 4.7], slow: .5 }]],
    3: [bridgeSpot],
    4: [pinSpot],
    5: [['🔍 퍼지는 구름', elec, 3.8, '주황 화살표가 하나로 모이면, 전자 자리가 하늘색 구름처럼 퍼져요', null, { loop: [.8, 5.8], slow: .5 }]],
    0: [bridgeSpot, ['🔍 자리 잡는 고리', elec, 3.6, '노란 고리가 작아질수록 주황 화살표가 사방으로 퍼져요', null, { loop: [6.5, 12.5], slow: .5 }]],
  };
  draw.cam = {
    1: [[3.0, 0], [6.4, -1]], 2: [[4.6, 0], [8.4, -1]], 3: [[1.6, 0], [5.8, -1]],
    4: [[1.0, 0], [7.4, -1]], 5: [[1.0, 0], [7.6, -1]], 0: [[1.6, 0], [5.6, -1], [7.4, 1], [12.0, -1]],
  };
  return draw;
};
