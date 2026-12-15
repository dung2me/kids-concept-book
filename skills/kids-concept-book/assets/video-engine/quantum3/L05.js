// 양자물리 3권 5. 시공간 — 평평한 트램펄린(구슬이 곧게) → 진보라 볼링공을 올리면 움푹, 구슬이 또르르 → 구슬이 볼링공 둘레를 빙글빙글 → 같은 자리에서 우주로: 천 = 우주 공간, 볼링공 = 해, 구슬 = 지구 → 해 둘레를 도는 지구, 지구도 조금 움푹해서 달이 돌아요
// 색 짝: 하늘색 격자 #93c5fd / 천 #dbeafe = 시공간, 진보라 볼링공 #4c1d95 = 해, 노란 구슬 #fde047 = 지구(노란 고리)
LESSONS[4] = {
  scene: 'q3_spacetime', law: '휘어지는 우주 천', title: '보리네 트램펄린과 볼링공',
  cam: [0, 3.4, 5.6], tgt: [0, .4, 0], fit: 1.2, T: 12,
  story: '지난번엔 막대로 원자 도미노를 천천히 했지요? 오늘부터는 우주의 아주 깊은 구멍, 블랙홀 이야기를 해요. 먼저 보리네 트램펄린!',
  watch: [
    ['보리네 트램펄린이에요. 평평한 하늘색 천에 노란 구슬을 굴리면 곧게 데굴데굴 가요.', 8, '🔍 「곧게 가는 구슬」을 누르면 구슬이 곧게 굴러가는 모습이 천천히 되풀이돼요'],
    ['보리가 무거운 진보라 볼링공을 가운데에 올려요. 천이 움푹! 구슬을 가장자리에 놓으면 볼링공 쪽으로 또르르 굴러가요.', 10, '🔍 「움푹 들어가는 천」을 누르면 천이 움푹 들어가는 순간이 천천히 되풀이돼요'],
    ['이번엔 구슬을 옆으로 살짝 굴려요. 구슬이 움푹한 길을 따라 볼링공 둘레를 빙글빙글 돌아요!', 12, '🔍 「빙글빙글 구슬」을 누르면 구슬이 둘레를 도는 모습이 천천히 되풀이돼요'],
    ['같은 자리에서 우주로 바뀌어요! 하늘색 천은 우주 공간, 볼링공은 해, 노란 구슬은 지구예요.', 12, '🔍 「바뀌는 볼링공」을 누르면 볼링공이 해로 바뀌는 순간이 천천히 되풀이돼요'],
    ['우주에서도 똑같아요! 무거운 해가 공간을 움푹하게 해서, 지구가 그 길을 따라 해 둘레를 돌아요. 지구도 조금 움푹해서 달이 지구 둘레를 돌아요.', 13, '🔍 「지구와 달」을 누르면 지구 둘레의 작은 움푹과 달이 천천히 되풀이돼요'],
  ],
  q: '진보라 볼링공을 올리니 하늘색 천은 어떻게 됐나요?',
  choices: [['⬇️', '가운데가 움푹!'], ['➖', '그대로 평평해요!'], ['⬆️', '위로 불룩 솟아요!']], answer: 0,
  hint: '무거운 볼링공이 천을 꾹 눌렀지요? 가운데가 아래로 쑥 들어갔어요.',
  q2: '지구는 왜 해 둘레를 빙글빙글 돌까요?',
  choices2: [['🌀', '움푹한 길을 따라서!'], ['🌬️', '바람이 빙글빙글 불어서!'], ['🪢', '해가 끈으로 묶어서!']], answer2: 0,
  hint2: '노란 구슬이 볼링공 둘레의 움푹한 길을 따라 돌았지요? 지구도 해가 만든 움푹한 공간을 따라 돌아요.',
  kid: '움푹한 길을 따라 빙글빙글!',
  name: { term: '시공간', kid: '휘어지는 천', what: '우주의 공간과 시간은 트램펄린 천처럼 휘어질 수 있어요. 무거운 것이 있으면 움푹! 그래서 다른 것들이 끌려가요.' },
  habit: '트램펄린은 한 명씩, 어른이 볼 때 타요.',
  adult: { core: '일반 상대성 이론: 질량이 있는 물체는 시공간을 휘게 하고, 다른 물체와 빛은 그 휘어진 길을 따라 움직인다. 이것이 중력이다.', cond: ['무거울수록(질량이 클수록), 가까울수록 더 많이 휘어진다.', '트램펄린은 2차원 비유이고 실제 시공간은 4차원(공간 3 + 시간 1)이다. 트램펄린 위 구슬이 굴러가는 건 사실 지구 중력 덕분이라는 한계가 있다.'], life: 'GPS 위성의 시계는 지구 중력과 빠른 속도 때문에 지상 시계와 하루 약 38마이크로초씩 달라져서, 상대성 이론으로 보정해야 위치가 맞는다.', map: '하늘색 천·격자 = 시공간, 진보라 볼링공 = 해(무거운 별), 노란 구슬 = 지구', more: '아인슈타인이 1915년에 발표했다. 1919년 개기일식 때 해 근처를 지나는 별빛이 휘는 것이 관측되어 확인되었다.' },
};

SCENES.q3_spacetime = (g, ctx) => {
  const GRID = '#93c5fd', SHEET = '#dbeafe', PURPLE = '#4c1d95', YEL = '#fde047', SPACE = '#0b1026';
  const BG0 = new THREE.Color(BOOK.sceneBg), BG1 = new THREE.Color(SPACE), bgc = new THREE.Color();
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const R = 2.3, SY = .7, A2 = .36, B2 = .07;           // 트램펄린 반지름, 천 높이, 해 움푹 폭², 지구 움푹 폭²
  let D = 0, De = 0, ex = 0, ez = 0;                     // 해 움푹 깊이, 지구 움푹 깊이·위치
  const H = (x, z) => -D * A2 / (A2 + x * x + z * z) - De * B2 / (B2 + (x - ex) ** 2 + (z - ez) ** 2);
  const lab = (txt, sz, col, x, y, z) => { const l = label(txt, sz, col); l.position.set(x, y, z); g.add(l); return l; };

  // ── 바닥 · 트램펄린 틀 · 보리 (생활 장면) ──
  const flo = floor(9, 5, '#fde7c4'); g.add(flo);
  const frame = new THREE.Group(); g.add(frame);
  const rim = mesh(new THREE.TorusGeometry(R, .07, 8, 64), '#334155', 0, SY, 0); rim.rotation.x = Math.PI / 2; frame.add(rim);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; frame.add(cyl(.05, .05, SY, '#334155', R * Math.cos(a), SY / 2, R * Math.sin(a))); }
  const bori = animal('bear', '#c68642', .95); bori.position.set(-2.0, 0, 2.25); bori.rotation.y = 2.35; g.add(bori);

  // ── 천(시공간) ──
  const sGeo = new THREE.RingGeometry(.02, R, 48, 14), sBase = sGeo.attributes.position.array.slice();
  const sMat = new THREE.MeshStandardMaterial({ color: SHEET, side: THREE.DoubleSide, transparent: true, opacity: .85, roughness: .7, depthWrite: false });
  const sheet = new THREE.Mesh(sGeo, sMat); sheet.rotation.x = -Math.PI / 2; sheet.position.y = SY; g.add(sheet);
  const gMat = new THREE.LineBasicMaterial({ color: GRID, transparent: true });
  const rings = [.35, .65, .95, 1.25, 1.55, 1.85, 2.15].map(r => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(65 * 3), 3)); const l = new THREE.LineLoop(geo, gMat); g.add(l); return { r, l }; });
  const spokes = Array.from({ length: 16 }, (_, i) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(25 * 3), 3)); const l = new THREE.Line(geo, gMat); g.add(l); return { a: i / 16 * Math.PI * 2, l }; });
  const updateSheet = () => {
    const p = sGeo.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { const x = sBase[i], y = sBase[i + 1]; p[i + 2] = H(x, -y); }
    sGeo.attributes.position.needsUpdate = true; sGeo.computeVertexNormals();
    for (const o of rings) { const p2 = o.l.geometry.attributes.position.array; for (let k = 0; k < 65; k++) { const a = k / 64 * Math.PI * 2, x = o.r * Math.cos(a), z = o.r * Math.sin(a); p2[k * 3] = x; p2[k * 3 + 1] = SY + H(x, z) + .008; p2[k * 3 + 2] = z; } o.l.geometry.attributes.position.needsUpdate = true; }
    for (const o of spokes) { const p2 = o.l.geometry.attributes.position.array; for (let k = 0; k < 25; k++) { const r = .05 + (R - .05) * k / 24, x = r * Math.cos(o.a), z = r * Math.sin(o.a); p2[k * 3] = x; p2[k * 3 + 1] = SY + H(x, z) + .008; p2[k * 3 + 2] = z; } o.l.geometry.attributes.position.needsUpdate = true; }
  };

  // ── 가운데: 볼링공 ↔ 해 (같은 자리, 같은 그룹) ──
  const center = new THREE.Group(); g.add(center);
  const bowl = new THREE.Group(); center.add(bowl);
  bowl.add(ball(.35, PURPLE)); for (const [x, y] of [[-.09, .12], [.09, .12], [0, -.04]]) bowl.add(ball(.05, '#1e1b4b', x, y + .1, .3));
  const sun = new THREE.Group(); center.add(sun);
  sun.add(mesh(new THREE.SphereGeometry(.42, 28, 18), emat('#fbbf24', .9)), mesh(new THREE.SphereGeometry(.62, 24, 16), new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: .25, depthWrite: false })));
  for (const k of [-1, 1]) sun.add(ball(.04, '#7c2d12', k * .13, .08, .39));
  const sunSm = mesh(new THREE.TorusGeometry(.1, .018, 6, 14, Math.PI), '#7c2d12', 0, -.06, .4); sunSm.rotation.z = Math.PI; sun.add(sunSm);

  // ── 구슬 ↔ 지구 (같은 자리, 같은 그룹) ──
  const token = new THREE.Group(); g.add(token);
  const marble = ball(.13, YEL); marble.material = new THREE.MeshStandardMaterial({ color: YEL, roughness: .25, metalness: .1 }); token.add(marble);
  const earth = new THREE.Group(); token.add(earth);
  earth.add(ball(.17, '#3b82f6'));
  for (const [x, y, z] of [[.08, .07, .12], [-.1, -.03, .11], [.02, -.1, -.12]]) { const p = ball(.07, '#22c55e', x, y, z); p.scale.set(1, .6, .6); earth.add(p); }
  const eRing = mesh(new THREE.TorusGeometry(.25, .02, 6, 32), new THREE.MeshBasicMaterial({ color: YEL, transparent: true }), 0, 0, 0); eRing.rotation.x = Math.PI / 2; earth.add(eRing);
  const moon = ball(.06, '#e5e7eb'); g.add(moon);
  const stars = starField(320, 22); stars.material.transparent = true; g.add(stars);

  // 3장면: 빙글빙글 도는 길(시간에 따라 안쪽으로) 미리 계산 + 노란 자취
  const NS = 600, P3 = [], dt3 = 12 / NS; { let th = Math.PI / 2; for (let i = 0; i <= NS; i++) { const t = i * dt3, u = clamp((t - .5) / 10, 0, 1), r = lerp(1.9, .62, u * u * (1.6 - .6 * u)); P3.push([r, th]); if (t > .5) th += 2.0 * (1 / r) ** 1.5 * dt3; } }
  const trGeo = new THREE.BufferGeometry(); trGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NS + 1) * 3), 3));
  const trail = new THREE.Line(trGeo, new THREE.LineBasicMaterial({ color: YEL, transparent: true, opacity: .8 })); g.add(trail);
  const fillTrail = () => { const p = trGeo.attributes.position.array; P3.forEach(([r, th], i) => { const x = r * Math.cos(th), z = r * Math.sin(th); p[i * 3] = x; p[i * 3 + 1] = SY + H(x, z) + .03; p[i * 3 + 2] = z; }); trGeo.attributes.position.needsUpdate = true; };

  // 라벨 (한 화면 2개 이하)
  const lStraight = lab('곧게 데굴데굴', .42, YEL, 0, 1.75, .6), lDent = lab('움푹!', .52, YEL, 0, 1.6, 0), lRoll = lab('또르르', .42, YEL, 1.4, 1.5, 0);
  const lSpin = lab('빙글빙글!', .48, YEL, 0, 1.85, 0), lSpace = lab('● 하늘색 천 = 우주 공간', .36, GRID, 0, 1.9, 0);
  const lSun = lab('● 볼링공 = 해', .36, '#c4b5fd', -1.1, 1.55, 0), lEarth = lab('● 노란 구슬 = 지구', .36, YEL, 1.1, 1.95, 0);
  const lOrbit = lab('움푹한 길을 따라 빙글빙글', .38, YEL, 0, 1.9, 0), lMoon = lab('지구도 조금 움푹!', .3, '#e5e7eb', 0, 1.55, 0);
  const allLabels = [lStraight, lDent, lRoll, lSpin, lSpace, lSun, lEarth, lOrbit, lMoon];

  const setLife = k => { // 1: 생활 장면 완전히, 0: 우주
    flo.visible = frame.visible = bori.visible = k > .02;
    if (k > .02) { setOpacity(flo, k); setOpacity(frame, k); setOpacity(bori, k); }
    sMat.opacity = .12 + .73 * k;
    stars.visible = k < .98; stars.material.opacity = 1 - k;
    bgc.copy(BG1).lerp(BG0, k); ctx.bg(bgc);
  };
  const placeToken = (x, z, lift = 0) => token.position.set(x, SY + H(x, z) + .13 + lift, z);
  const xfade = (m) => { // 0: 볼링공·구슬, 1: 해·지구
    bowl.visible = m < .98; sun.visible = m > .02;
    if (bowl.visible) setOpacity(bowl, 1 - m); if (sun.visible) { setOpacity(sun, m); sun.children[1].material.opacity = .25 * m; }
    sun.scale.setScalar(.35 + .65 * m);
  };
  const xfadeT = (m) => { marble.visible = m < .98; earth.visible = m > .02; marble.material.transparent = true; marble.material.opacity = 1 - m; if (earth.visible) { setOpacity(earth, m); } earth.scale.setScalar(.4 + .6 * m); };
  const centerOn = () => center.position.set(0, SY + H(0, 0) + .35, 0);
  const orbit = (t, r, w, th0 = 0) => { const th = th0 + w * t; return [r * Math.cos(th), r * Math.sin(th)]; };

  // ── ① 평평한 천, 곧게 ──
  const s1 = t => {
    setLife(1); D = 0; De = 0; updateSheet(); center.visible = false; trail.visible = false; moon.visible = false; xfadeT(0);
    const u = clamp((t - .6) / 3.8, 0, 1); const x = lerp(-2.0, 2.0, u); placeToken(x, .6); marble.rotation.z = -x / .13;
    token.visible = t < 6.6; bori.userData.armR.rotation.z = -.4 - .8 * Math.max(0, Math.sin(Math.PI * clamp((t - .1) / .7, 0, 1)));
    lStraight.visible = t > 1.2 && t < 6;
  };
  // ── ② 볼링공을 올리면 움푹, 구슬이 또르르 ──
  const s2 = t => {
    setLife(1); De = 0; trail.visible = false; moon.visible = false; xfade(0); xfadeT(0); center.visible = true;
    D = .9 * ease(seg(t, 2.2, 3.0)); updateSheet();
    if (t < 2.2) { const u = ease(seg(t, .8, 2.2)); center.position.set(lerp(-1.75, 0, u), lerp(1.0, SY + .35, u) + 1.1 * Math.sin(Math.PI * u), lerp(1.95, 0, u)); }
    else centerOn();
    bori.userData.armR.rotation.z = -.4 - 1.2 * Math.sin(Math.PI * clamp((t - .3) / 1.8, 0, 1));
    bori.userData.armL.rotation.z = .4 + 1.2 * Math.sin(Math.PI * clamp((t - .3) / 1.8, 0, 1));
    token.visible = t > 4.4; token.scale.setScalar(ease(seg(t, 4.4, 4.8)));
    const v = clamp((t - 4.8) / 3, 0, 1), r = 2.0 - 1.33 * v * v; placeToken(r, 0); marble.rotation.z = r / .13;
    lDent.visible = t > 2.6 && t < 4.6; lRoll.visible = t > 5.2 && t < 9;
  };
  // ── ③ 둘레를 빙글빙글 ──
  const s3 = t => {
    setLife(1); D = .9; De = 0; updateSheet(); center.visible = true; centerOn(); xfade(0); xfadeT(0); moon.visible = false; token.visible = true; token.scale.setScalar(1);
    const i = clamp(Math.floor(t / dt3), 0, NS), [r, th] = P3[i]; placeToken(r * Math.cos(th), r * Math.sin(th)); marble.rotation.y = th * 3;
    fillTrail(); trail.visible = t > .6; trGeo.setDrawRange(0, i + 1);
    bori.userData.armR.rotation.z = -.4 - .9 * Math.max(0, Math.sin(Math.PI * clamp(t / .6, 0, 1)));
    lSpin.visible = t > 2 && t < 9;
  };
  // ── ④ 같은 자리에서 우주로 (ph 0 도 이 장면) ──
  const s4 = t => {
    const mf = seg(t, 2, 5); setLife(1 - mf); D = .9; De = 0; updateSheet(); center.visible = true; centerOn(); trail.visible = false; moon.visible = false;
    xfade(seg(t, 2.5, 4.5)); xfadeT(seg(t, 3, 5)); token.visible = true; token.scale.setScalar(1);
    const [x, z] = orbit(t, 1.45, 1.26, 1.2); placeToken(x, z);
    gMat.opacity = 1;
    if (!nm()) { lSpace.visible = t > 5 && t < 7.8; lSun.visible = lEarth.visible = t > 7.8 && t < 11.6; }
  };
  // ── ⑤ 우주: 해 둘레를 도는 지구, 지구 둘레를 도는 달 ──
  const s5 = t => {
    setLife(0); D = .9; center.visible = true; centerOn(); xfade(1); xfadeT(1); trail.visible = false; token.visible = true; token.scale.setScalar(1);
    const [x, z] = orbit(t < 6 ? t : 6 + (t - 6) * .15, 1.6, 1.09, -.4); // 달이 나올 때 지구는 천천히
    ex = x; ez = z; De = .2 * ease(seg(t, 6, 7.2)); updateSheet();
    token.position.set(x, SY + H(x, z) + .17, z);
    moon.visible = t > 6.8; if (moon.visible) { const a = (t - 6.8) * 3.2; moon.position.set(x + .38 * Math.cos(a), SY + H(x + .38 * Math.cos(a), z + .38 * Math.sin(a)) + .07, z + .38 * Math.sin(a)); moon.scale.setScalar(ease(seg(t, 6.8, 7.3))); }
    if (!nm()) { lOrbit.visible = t > 1 && t < 6; lMoon.visible = t > 7.2 && t < 12.5; if (lMoon.visible) lMoon.position.set(x, token.position.y + .5, z); }
  };

  const draw = (t, ph) => {
    allLabels.forEach(l => l.visible = false);
    ex = 0; ez = 0; gMat.opacity = 1; token.scale.setScalar(1); earth.rotation.y = t * .8;
    if (ph === 1) s1(t); else if (ph === 2) s2(t); else if (ph === 3) s3(t); else if (ph === 5) s5(t); else s4(Math.min(t, 12));
    if (nm()) allLabels.forEach(l => l.visible = false);
  };
  const cTop = [0, SY - .1, 0];
  draw.spots = {
    1: [['🔍 곧게 가는 구슬', token, 2.4, '평평한 천에서는 구슬이 곧게 굴러가요', null, { loop: [.6, 4.4], slow: .5 }]],
    2: [['🔍 움푹 들어가는 천', cTop, 2.8, '무거운 볼링공이 천을 움푹 눌러요', [0, 1.25], { loop: [1.4, 3.8], slow: .5 }],
        ['🔍 또르르 구슬', token, 2.4, '가장자리 구슬이 움푹한 쪽으로 또르르 굴러가요', null, { loop: [4.6, 8.2], slow: .5 }]],
    3: [['🔍 빙글빙글 구슬', token, 2.6, '구슬이 움푹한 길을 따라 볼링공 둘레를 돌아요', null, { loop: [1, 5], slow: .5 }],
        ['🔍 위에서 보기', cTop, 4.2, '위에서 보면 구슬이 동그랗게 돌며 안쪽으로 들어가요', [0, .35], { loop: [3, 9], slow: .5 }]],
    4: [['🔍 바뀌는 볼링공', center, 2.4, '진보라 볼링공이 같은 자리에서 해로 바뀌어요', null, { loop: [2, 5.5], slow: .5 }],
        ['🔍 바뀌는 구슬', token, 2.0, '노란 구슬이 같은 자리에서 지구로 바뀌어요', null, { loop: [2.5, 6], slow: .5 }]],
    5: [['🔍 도는 지구', token, 2.6, '지구가 해가 만든 움푹한 길을 따라 돌아요', null, { loop: [1, 5], slow: .5 }],
        ['🔍 지구와 달', token, 2.1, '지구도 조금 움푹해서 달이 지구 둘레를 돌아요', null, { loop: [7, 12], slow: .5 }]],
  };
  draw.spots[0] = draw.spots[4];
  draw.cam = { 2: [[1.5, 0], [4.8, 1], [8.6, -1]], 3: [[1.2, 0], [6.2, 1], [10.4, -1]], 4: [[2, 0], [5.4, 1], [8.2, -1]], 5: [[1.4, 0], [7.2, 1], [11.6, -1]], 0: [[2, 0], [5.4, 1], [8.2, -1]] };
  return draw;
};
