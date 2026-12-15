// 1. 원자 · 쪼개고 또 쪼개면
LESSONS[0] = {
  scene: 'atomSplit', law: '쪼개고 또 쪼개면', title: '모래알을 반으로, 또 반으로!',
  cam: [0, 1.1, 8.2], tgt: [0, .2, 0], fit: 1.3, T: 11.5,
  story: '놀이터 모래알 하나를 집었어요. 반으로 쪼개고, 또 반으로 쪼개면 어떻게 될까요?',
  watch: [
    ['모래 조각을 반으로 싹둑! 남은 조각을 돋보기로 크게 보고, 또 반으로!', 11.5, '🐢 느리게로 보면 쪼갤수록 겉에 점점이 보여요!'],
    ['쪼개고 쪼개면 동글동글 아주 작은 알갱이가 나와요. 쉬지 않고 흔들흔들!', 9, '🔍 「알갱이 친구」 돋보기로 인사해 봐요!'],
    ['머리카락 굵기만큼 이 알갱이를 줄 세우면 30만 개나 돼요!', 10],
  ],
  q: '계속 쪼개면 마지막에 뭐가 보였나요?',
  choices: [['⚪', '작은 알갱이들!'], ['💨', '아무것도 없어요!'], ['🧱', '큰 벽돌이 돼요!']], answer: 0,
  hint: '쪼갤수록 겉에 점점이 보이다가, 동글동글한 게 나왔지요?',
  q2: '왜 그 알갱이는 눈에 안 보일까요?',
  choices2: [['🔬', '너무너무 작아서!'], ['🫥', '투명 망토를 써서!'], ['🌙', '밤이라 어두워서!']], answer2: 0,
  hint2: '머리카락 굵기에 30만 개가 들어갈 만큼 작아요.',
  kid: '너무너무 작아서!',
  name: { term: '원자', what: '모든 물건을 이루는 아주아주 작은 알갱이예요. 모래도, 물도, 내 몸도 원자로 되어 있어요!' },
  habit: '손에는 눈에 안 보이는 작은 것들이 묻어 있어요. 밥 먹기 전에 손을 꼭 씻어요!',
  adult: '어른용 · 원자(atom): 원소의 성질을 지닌 가장 작은 입자. 지름 약 0.1~0.3 nm라서 머리카락(약 70~100 µm) 굵기에 수십만 개가 늘어선다. 원자도 양성자·중성자·전자로 이루어져 있지만, 더 쪼개면 그 원소의 성질을 잃는다. 모래는 규소와 산소 원자가 규칙적으로 쌓인 결정이다.',
};

SCENES.atomSplit = (g, ctx) => {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // ── 장면 1: 쪼개기 + 돋보기 ──
  const kM = new THREE.MeshStandardMaterial({ color: '#e9c46a', roughness: .8, transparent: true });
  const lM = new THREE.MeshStandardMaterial({ color: '#e9c46a', roughness: .8, transparent: true });
  const K = box(2, 2, 2, kM), Lv = box(2, 2, 2, lM);
  const grains = dotCloud(700, () => { const f = Math.floor(rnd() * 6), v = [rnd() * 2 - 1, rnd() * 2 - 1]; v.splice(f >> 1, 0, f % 2 ? 1.02 : -1.02); return V(...v); }, '#8b4513', .11, 0);
  K.add(grains);
  const knife = new THREE.Group(); knife.add(box(.05, 1.4, 2.9, '#e5e7eb'), box(.24, .5, .55, '#92400e', 0, .25, 1.75));
  const lens = new THREE.Group();
  const hdl = cyl(.13, .13, 1.4, '#7c2d12', 1.85, -1.85, 0); hdl.rotation.z = Math.PI / 4;
  lens.add(mesh(new THREE.TorusGeometry(1.95, .1, 10, 48), '#475569'), mesh(new THREE.CircleGeometry(1.9, 40), tmat('#bae6fd', .1)), hdl);
  lens.position.z = 1.3;
  const splitG = new THREE.Group(); splitG.add(K, Lv, knife, lens); g.add(splitG);
  // ── 알갱이 격자 (모래 = 규소 + 산소) ──
  const lat = new THREE.Group(), siM = new THREE.MeshStandardMaterial({ color: '#d4a373', roughness: .5, transparent: true }), oM = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: .5, transparent: true });
  const sg = new THREE.SphereGeometry(.23, 18, 12), cells = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) {
    const m = new THREE.Mesh(sg, (x + y + z) % 2 ? oM : siM), base = V((x - 1.5) * .55, (y - 1.5) * .55, (z - 1.5) * .55);
    m.position.copy(base); lat.add(m); cells.push({ m, base, ph: rnd() * 6.28 });
  }
  const popIdx = cells.findIndex(c => c.base.x > .8 && c.base.y > .8 && c.base.z > .8);
  const pal = critter(.23, '#ef4444', { squash: 1 });
  g.add(lat, pal);
  // ── 장면 3: 머리카락 ──
  const hair = new THREE.Group(), hc = cyl(1.2, 1.2, 9, '#6b4423'); hc.rotation.z = Math.PI / 2; hair.add(hc);
  const NC = 2400, col = dotCloud(NC, i => V(.1 * (rnd() - .5), -1.2 + 2.4 * i / NC, 1.24 + .04 * rnd()), '#fde047', .06, 1); hair.add(col);
  const tipB = ball(.13, emat('#fef08a', 1)); tipB.position.z = 1.3; hair.add(tipB);
  const stack = Array.from({ length: 12 }, (_, k) => { const b = ball(.1, emat('#fde047', .5), 0, -1.1 + k * .2, 1.32); hair.add(b); return b; });
  g.add(hair);
  // ── 글자 ──
  const L = (s, z, c, x, y, w = 0) => { const l = label(s, z, c); l.position.set(x, y, w); g.add(l); return l; };
  const lHalf = L('반으로 싹둑!', .45, '#fde047', 0, 2.6), lZoom = L('돋보기로 크게!', .4, '#bae6fd', 0, -2.55, 1.3);
  const lCount = ['1번', '2번', '3번', '4번'].map(s => L('쪼개기 ' + s, .42, '#fff', -3.1, 2.3));
  const lGrain = L('동글동글 작은 알갱이!', .45, '#fde047', 0, 2.3);
  const lJig = L('꽉 모여 흔들흔들', .42, '#fde047', 0, 2.6), lHi = L('안녕!', .5, '#fff', 0, 1.6, 2.6), lTiny = L('아주 작은 알갱이', .4, '#fde047', 0, -1.2, 2.6);
  const lHair = L('머리카락 굵기', .42, '#fff', -2.6, 1.75), lStack = L('하나, 둘, 셋…', .38, '#fde047', 1.4, -.7, 1.4);
  const lN = ['1만 개', '10만 개', '30만 개!'].map((s, i) => L(s, .45 + i * .05, '#fde047', 1.5, 0, 1.4));
  const all = [splitG, lat, pal, hair, lHalf, lZoom, ...lCount, lGrain, lJig, lHi, lTiny, lHair, lStack, ...lN];

  const naming = () => { try { return mode === 'name'; } catch (e) { return false; } }; // 이름표가 위에 뜰 때 위쪽 글자 숨기기
  const T0 = 1, D = 2.2, NS = 4, TEND = T0 + NS * D;
  const jiggle = (t, amp) => cells.forEach(c => c.m.position.set(
    c.base.x + amp * Math.sin(t * 9 + c.ph), c.base.y + amp * Math.sin(t * 11 + c.ph * 2), c.base.z + amp * Math.sin(t * 10 + c.ph * 3)));
  const split = t => {
    splitG.visible = true; Lv.visible = false; knife.visible = false;
    let lvl = 0, ks = 1, kx = 0;
    if (t >= T0 && t < TEND) {
      const i = Math.floor((t - T0) / D), u = t - T0 - i * D;
      const sp = seg(u, .45, 1.0), go = seg(u, 1.0, 1.6), zm = seg(u, 1.1, 1.9);
      if (u < .75) { knife.visible = true; knife.position.set(0, lerp(2.9, -.3, ease(u / .45)), 0); }
      lHalf.visible = u < 1.3; lCount[i].visible = true;
      ks = lerp(lerp(1, .79, sp), 1, zm); kx = lerp(.95 * sp, 0, zm);
      Lv.visible = u > .45 && go < 1; Lv.scale.setScalar(lerp(1, .79, sp)); Lv.position.set(-.95 * sp - 3.5 * go, -1.5 * go * go, 0); lM.opacity = 1 - go;
      lZoom.visible = u > 1.1 && u < 2.1; lens.scale.setScalar(lerp(.75, 1, zm) * (1 + .04 * Math.sin(u * 12) * (1 - zm)));
      lvl = i + zm;
    } else if (t >= TEND) lvl = NS;
    lens.visible = t > T0 + 1.0 && t < TEND + .2;
    K.scale.setScalar(ks); K.position.x = kx;
    const fade = seg(t, TEND, TEND + .9);
    grains.material.opacity = Math.min(1, lvl / 3.2) * (1 - fade); kM.opacity = 1 - fade; kM.color.set('#e9c46a').lerp(new THREE.Color('#f4e2b0'), lvl / 4);
    K.visible = fade < 1;
    lat.visible = fade > 0; siM.opacity = oM.opacity = fade; jiggle(t, .03);
    lGrain.visible = t > TEND + .7;
  };
  const latticeScene = t => {
    lat.visible = true; lat.scale.setScalar(1.3); siM.opacity = oM.opacity = 1; jiggle(t, .045);
    const c = cells[popIdx], from = c.m.position.clone().multiplyScalar(1.3), to = V(0, .15, 2.6);
    const out = seg(t, 1.6, 3) * (1 - seg(t, 7.6, 8.6));
    c.m.visible = out <= 0;
    pal.visible = out > 0; pal.position.lerpVectors(from, to, out); pal.position.y += .5 * Math.sin(out * Math.PI) + .15 * Math.abs(Math.sin(t * 5)) * seg(t, 3, 3.4);
    pal.scale.setScalar(lerp(1, 3.2, out)); wobble(pal, t, 1.5); pal.rotation.y = .4 * Math.sin(t * 2) * out;
    lJig.visible = t < 1.8 || t > 8.4; lHi.visible = t > 3.2 && t < 7.6; lTiny.visible = t > 4.4 && t < 7.6;
    if (out <= 0) c.m.visible = true;
  };
  const hairScene = t => {
    hair.visible = true; hair.position.x = lerp(11, 0, seg(t, 0, 1.2));
    lHair.visible = t > 1; const fill = seg(t, 3.4, 8);
    stack.forEach((b, k) => b.visible = t > 1.5 + k * .13 && t < 3.6);
    lStack.visible = t > 1.6 && t < 3.5;
    col.geometry.setDrawRange(0, Math.floor(NC * fill)); col.visible = t > 3.4;
    const yTop = -1.2 + 2.4 * fill; tipB.visible = t > 3.4 && fill < 1; tipB.position.y = yTop; tipB.scale.setScalar(pulse(t * 2));
    lN.forEach((l, i) => { l.visible = i === 2 ? t >= 7.4 : (t >= [4.2, 5.8][i] && t < [5.8, 7.4][i]); l.position.set(1.7, i === 2 ? 1.6 : yTop, 1.4); });
  };
  const draw = (t, ph) => {
    hideAll(...all); cells[popIdx].m.visible = true;
    if (ph === 2) latticeScene(t);
    else if (ph === 3) hairScene(t);
    else { split(t); if (naming()) hideAll(lHalf, ...lCount, lGrain); }
  };
  draw.spots = {
    1: [['🔍 쪼갠 조각', K, 4.6, '쪼갤 때마다 남은 조각을 돋보기로 크게 봐요'], ['🔍 조각 겉면', [0, .5, 1], 1.8, '쪼갤수록 겉에 작은 점들이 보이기 시작해요', [.3, 1.25]]],
    2: [['🔍 알갱이 친구', pal, 3.8, '쪼개고 쪼개면 나오는 아주 작은 알갱이예요'], ['🔍 흔들흔들', [0, 0, 0], 4, '알갱이들은 꽉 붙어서 쉬지 않고 살짝살짝 흔들려요', [1.1, 1.2]]],
    3: [['🔍 줄 선 알갱이', [0, -.7, 1.3], 1.6, '머리카락 굵기를 작은 알갱이로 하나하나 채워요', [0, 1.45]], ['🔍 머리카락', [0, 0, 0], 8.5]],
    0: [['🔍 쪼갠 조각', K, 4.6], ['🔍 조각 겉면', [0, .5, 1], 1.8, null, [.3, 1.25]]],
  };
  return draw;
};
