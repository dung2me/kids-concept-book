// 8. 고분자 — 플라스틱의 원자: 조각이 찰칵찰칵 이어져 긴 줄 → 엉켜서 플라스틱 → 분리수거
LESSONS[7] = {
  scene: 'polymer', law: '플라스틱의 원자', title: '찰칵찰칵 원자 기차',
  cam: [0, 1, 9.5], tgt: [0, 0, 0], fit: 1.3, T: 15,
  story: '플라스틱 병, 장난감, 비닐봉지는 무슨 원자로 되어 있을까요?',
  watch: [
    ['탄소와 수소로 된 작은 조각들이 둥둥. 하나씩 찰칵찰칵 이어져 기차처럼 길어져요.', 8.5, '🔍 「찰칵 붙는 곳」을 누르고 🐢 느리게로 봐요!'],
    ['아주 긴 줄들이 국수처럼 엉키면 질기고 튼튼한 플라스틱이 돼요.', 9, '🔍 「엉킨 줄」을 눌러 국수처럼 엉킨 모습을 봐요!'],
    ['다 쓴 병을 분리수거하면 녹여서 새 물건으로 다시 태어나요.', 9],
  ],
  q: '작은 조각들이 어떻게 됐나요?',
  choices: [['🚂', '기차처럼 이어졌어요!'], ['💥', '펑 하고 다 터졌어요!'], ['🫧', '거품처럼 날아갔어요!']], answer: 0,
  hint: '조각이 하나씩 찰칵 붙을 때마다 줄이 어떻게 됐나요?',
  q2: '비닐봉지가 잘 안 찢어지는 까닭은?',
  choices2: [['🍝', '긴 줄이 엉켜 있어서!'], ['🧊', '속이 꽁꽁 얼어 있어서!'], ['🍯', '꿀을 잔뜩 발라 놓아서!']], answer2: 0,
  hint2: '국수 가닥이 엉키면 잘 안 떨어지지요? 긴 원자 줄도 그래요.',
  kid: '긴 줄이 엉켜 있어서!',
  name: { term: '고분자', what: '작은 조각이 기차처럼 아주 길게 이어진 큰 분자예요. 플라스틱도, 고무도 고분자!' },
  habit: '다 쓴 플라스틱은 깨끗이 헹궈서 분리수거해요!',
  adult: '어른용 · 고분자(polymer): 단위체(monomer)가 수천~수만 개 이어진 거대 분자. 폴리에틸렌은 에틸렌(C₂H₄)이 첨가 중합된 –CH₂–CH₂– 사슬로, 사슬끼리 얽혀 질기고 유연하다. 열가소성 플라스틱은 녹여서 다시 성형(재활용)할 수 있다.',
};

SCENES.polymer = (g, ctx) => {
  let sd = 23; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  // ── ① 조각(탄소 둘 + 수소 넷)이 이어져요 ──
  const NU = 8, cMat = mat('#3f3f46'), hMat = mat('#f8fafc'), bMat = mat('#cbd5e1');
  const P = i => V(-3.15 + 2 * i * .45 + .225, 0, 0);
  const units = Array.from({ length: NU }, (_, i) => {
    const u = new THREE.Group(), ca = critter(.25, cMat, { squash: 1 }), cb = ball(.25, cMat);
    ca.position.set(-.225, .18, 0); cb.position.set(.225, -.18, 0); u.add(ca, cb, bond(ca.position, cb.position, .06, '#cbd5e1'));
    for (const [cx, cy, sy] of [[-.225, .18, 1], [.225, -.18, -1]]) for (const z of [-.36, .36]) { const h = mesh(new THREE.SphereGeometry(.17, 14, 10), hMat, cx, cy + sy * .3, z); u.add(h, bond(V(cx, cy, 0), h.position, .045, '#cbd5e1')); }
    u.userData = { S: V(-3.5 + (i % 4) * 2.3 + rnd() * .6, (i % 2 ? -1 : 1) * (1.4 + rnd() * .7), rnd() * 2 - 1), sp: V(rnd() * 3, rnd() * 3, rnd() * 3), a: 1 + i * .7 };
    g.add(u); return u;
  });
  const joints = Array.from({ length: NU - 1 }, () => { const m = rod(.07, bMat); g.add(m); return m; });
  const lClick = label('찰칵!', .5, '#fde047'), lPiece = label('조각 하나', .42, '#e5e7eb'), lTrain = label('원자 기차!', .5, '#fde68a');
  lTrain.position.set(0, 1.5, 0); g.add(lClick, lPiece, lTrain);
  const jp = V(), ta = V(), tb = V();
  const link = t => {
    let last = -1;
    units.forEach((u, i) => {
      const d = u.userData, k = seg(t, d.a, d.a + .6);
      u.visible = true;
      u.position.copy(d.S).add(V(.2 * Math.sin(t * 1.6 + i), .2 * Math.cos(t * 1.3 + i * 2), 0)).lerp(P(i), k);
      u.rotation.set(d.sp.x * (1 - k) + .6 * Math.sin(t + i) * (1 - k), d.sp.y * (1 - k) + t * (1 - k), d.sp.z * (1 - k));
      if (k >= 1) last = i;
    });
    joints.forEach((m, i) => { const ok = i + 1 <= last; m.visible = ok; if (ok) { ta.set(.225, -.18, 0).add(units[i].position); tb.set(-.225, .18, 0).add(units[i + 1].position); stick(m, ta, tb); } });
    const kNew = Math.max(0, last), tj = units[kNew].userData.a + .6;
    jp.copy(units[Math.min(NU - 1, Math.max(1, last + 1))].position).add(V(-.45, 0, 0));
    if (last >= 1) jp.copy(P(last)).add(V(-.45, 0, 0));
    lClick.visible = last >= 1 && t - tj < .55; lClick.position.copy(jp).add(V(0, .9, 0));
    lPiece.visible = t < 1; lPiece.position.copy(units[0].position).add(V(0, .85, 0));
    lTrain.visible = t > 7.2;
  };
  // ── ② 긴 줄이 엉켜요 ──
  const CH = ['#38bdf8', '#f472b6', '#4ade80', '#facc15'].map((c, ci) => { const ch = beadChain('C'.repeat(44), { color: c, colors: c, beadColors: true, br: .11, link: .05 }); g.add(ch.group); return ch; });
  const tp = V(), tq = V();
  const tangleAt = (ci, s, out) => { const a = s * Math.PI * 2 * 2.3 + ci * 1.7; return out.set(1.25 * Math.sin(a) + .45 * Math.sin(3.1 * a + ci), 1.05 * Math.cos(1.3 * a + ci * .7) + .2 * Math.sin(5 * a), .9 * Math.sin(2.2 * a - ci)); };
  const bottle = new THREE.Group(), btMat = tmat('#bae6fd', .3);
  bottle.add(mesh(new THREE.CylinderGeometry(1.95, 1.95, 3.4, 40, 1, true), btMat), mesh(new THREE.CylinderGeometry(.6, 1.95, .9, 40, 1, true), btMat, 0, 2.15, 0), cyl(.62, .62, .45, '#ef4444', 0, 2.82, 0));
  bottle.position.y = -.2; g.add(bottle);
  const lNoodle = label('국수처럼 엉켜요', .45, '#fde68a'), lPlastic = label('플라스틱!', .5, '#fde047'); lNoodle.position.set(0, 2.3, 0); lPlastic.position.set(2.9, 1.9, 0); g.add(lNoodle, lPlastic);
  const tangle = t => {
    const k = seg(t, 1.5, 4.5);
    CH.forEach((ch, ci) => { ch.group.visible = true; ch.place(i => { const s = i / 43; tq.set(-4.1 + 8.2 * s, 1.5 - ci, 0); tangleAt(ci, s, tp); tq.lerp(tp, k); tq.y += .08 * Math.sin(t * 5 + i * .5 + ci); tq.z += .08 * Math.cos(t * 4 + i * .4); return { p: tq }; }); });
    const b = seg(t, 5, 6); bottle.visible = b > 0; btMat.opacity = .3 * b; bottle.children[2].scale.setScalar(Math.max(.01, b));
    lNoodle.visible = t > 3 && t < 5.5; lPlastic.visible = t > 6;
  };
  // ── ③ 분리수거 → 새 물건 ──
  const rabbit = new THREE.Group(), rb = critter(.42, '#fbcfe8', { eyeY: .3 });
  rabbit.add(rb); for (const s of [-1, 1]) { const e = ball(.11, '#fbcfe8', s * .16, .5, 0); e.scale.set(1, 2.6, .8); rabbit.add(e); }
  rabbit.position.set(-3.6, -1.6, 0); g.add(rabbit);
  const small = new THREE.Group(), smMat = tmat('#bae6fd', .55);
  small.add(mesh(new THREE.CylinderGeometry(.35, .35, .9, 20), smMat), mesh(new THREE.CylinderGeometry(.14, .35, .25, 20), smMat, 0, .57, 0), cyl(.15, .15, .14, '#ef4444', 0, .76, 0));
  g.add(small);
  const bin = new THREE.Group(); bin.add(box(1.8, 1.6, 1.4, '#2563eb', 0, 0, 0), box(1.95, .14, 1.55, '#1d4ed8', 0, .82, 0)); bin.position.set(0, -1.3, 0); g.add(bin);
  const lBin = label('분리수거', .42, '#ffffff'), lNew = label('새 물건으로!', .5, '#fde047'); lNew.position.set(3, 1.6, 0); bin.add(lBin); lBin.position.set(0, 0, .8); g.add(lNew);
  const newB = new THREE.Group(), nbMat = tmat('#86efac', .35);
  newB.add(mesh(new THREE.CylinderGeometry(1, 1, 1.9, 32, 1, true), nbMat), mesh(new THREE.CylinderGeometry(.35, 1, .5, 32, 1, true), nbMat, 0, 1.2, 0), cyl(.37, .37, .25, '#facc15', 0, 1.55, 0));
  newB.position.set(3, -.6, 0); g.add(newB);
  const recycle = t => {
    rabbit.visible = true; rabbit.position.set(-3.6, -1.6 + .3 * Math.abs(Math.sin(Math.min(t, 1.4) * 4.5)), 0); wobble(rb, t);
    const f = seg(t, .8, 2.4), x = lerp(-3.2, 0, f);
    small.visible = t < 2.9; small.rotation.z = -f * 4;
    if (t < 2.4) small.position.set(x, f < .78 ? -1.1 + 3 * Math.sin(Math.PI * f / 1.56) : lerp(1.9, .6, (f - .78) / .22), 0); else small.position.set(0, .6 - 2.5 * seg(t, 2.4, 2.9), 0);
    bin.visible = true; bin.rotation.z = t > 2.9 && t < 4.2 ? .08 * Math.sin(t * 30) : 0; bin.position.y = -1.3 + (t > 2.9 && t < 4.2 ? .05 * Math.abs(Math.sin(t * 25)) : 0);
    const ch = CH[0]; ch.group.visible = t > 4;
    ch.place(i => { const q = seg(t, 4 + i * .03, 5.2 + i * .03); if (q <= 0) return { v: false }; tangleAt(0, i / 43, tp).multiplyScalar(.5).add(V(3, -.6, 0)); tq.set(.6, -.4, .5).lerp(tp, q); tq.y += 1.6 * Math.sin(Math.PI * q) * (1 - q * .3); return { p: tq }; });
    const b = seg(t, 6.6, 7.4); newB.visible = b > 0; nbMat.opacity = .35 * b; newB.children[2].scale.setScalar(Math.max(.01, b));
    lNew.visible = t > 7;
  };
  const all = [...units, ...joints, lClick, lPiece, lTrain, ...CH.map(c => c.group), bottle, lNoodle, lPlastic, rabbit, small, bin, newB, lNew];
  const draw = (t, ph) => {
    hideAll(...all);
    if (ph === 1) link(t);
    else if (ph === 2) tangle(t);
    else if (ph === 3) recycle(t);
    else if (t < 8) link(t);
    else tangle(t - 8 + 1.2);
  };
  const jointW = () => g.localToWorld(jp.clone());
  draw.spots = {
    1: [['🔍 찰칵 붙는 곳', jointW, 2.4, '조각과 조각이 손잡으면 줄이 한 칸 길어져요'], ['🔍 조각 하나', units[0], 2.0, '탄소 둘에 수소 넷이 붙은 작은 조각이에요']],
    2: [['🔍 엉킨 줄', [0, 0, 0], 3.6, '긴 줄들이 국수처럼 엉켜서 잘 안 끊어져요']],
    3: [['🔍 분리수거통', [0, -1, 0], 3.4, '모은 플라스틱은 녹여서 다시 써요'], ['🔍 새 물건', [3, -.4, 0], 3.2, '녹은 줄이 다시 모여 새 병이 돼요']],
    0: [['🔍 찰칵 붙는 곳', jointW, 2.4], ['🔍 엉킨 줄', [0, 0, 0], 3.6]],
  };
  return draw;
};
