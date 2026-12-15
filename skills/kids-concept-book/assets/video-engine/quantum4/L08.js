// 양자물리 4권 8. 레이저 — 운동회: 제각각 걷던 친구들이 발 맞추니 한 줄로 쭉 → 손전등 빛은 퍼지고, 빛 펜 빛은 한 줄 → 계단 관람석의 친구들이 같은 자리에서 하늘색 전자로 → 빨간 빛 알갱이가 지나가면 위 칸 전자가 아래 칸으로 콩 내려오며 똑같은 빛 알갱이를 같은 박자로 → 거울 사이를 오가며 더 많아져 한 줄 빛이 쭉
// 색 짝: 친구 = 하늘색 전자 #38bdf8, 발맞춤 = 같은 박자 빨간 빛 알갱이 #ef4444, 관람석 계단 = 2권 전자 계단(#fef3c7 / #fbbf24), 거울 = 은색 #cbd5e1
LESSONS[7] = {
  scene: 'q4_laser', law: '줄 맞춘 빛', title: '운동회 발맞춤과 줄 맞춘 빛',
  cam: [0, 2.4, 7.4], tgt: [0, 1.4, 0], fit: 1.2, T: 13,
  story: '지난번엔 멀리 있어도 짝꿍인 전자를 봤지요? 오늘은 운동회 날, 친구들이 발 맞춰 걸어요.',
  watch: [
    ['친구들이 제각각 걸으면 흩어져요. "하나, 둘!" 발 맞춰 걸으니 한 줄로 쭉 나아가요!', 10, '🔍 「발맞춤」을 누르면 친구들이 발 맞춰 걷는 모습이 천천히 되풀이돼요'],
    ['손전등 빛은 여기저기 퍼져서 벽에 크고 흐린 동그라미. 빛 펜의 빛은 같은 박자로 한 줄, 작고 밝은 점!', 12, '🔍 「한 줄 빛」을 누르면 빛 알갱이가 같은 박자로 가는 모습이 천천히 되풀이돼요'],
    ['계단 관람석 위 친구들이 같은 자리에서 하늘색 전자로 바뀌어요. 빨간 빛 알갱이가 지나가면, 전자가 아래 칸으로 콩! 똑같은 빛을 하나 더 내놓아요.', 13, '🔍 「바뀌는 친구」를 누르면 친구가 전자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['크게 봐요. 지나갈 때마다 같은 빛이 하나, 둘, 셋… 같은 박자로 줄 맞춰 늘어나요!', 12, '🔍 「콩! 내려오는 전자」를 누르면 전자가 빛을 보태는 순간이 천천히 되풀이돼요'],
    ['양쪽 거울 사이를 오가며 빛이 점점 많아져요. 한쪽 거울로 줄 맞춘 빛이 쭉 나와서 벽에 반짝!', 12, '🔍 「거울 사이」를 누르면 빛이 오가며 늘어나는 모습이 천천히 되풀이돼요'],
  ],
  q: '발 맞춰 걸은 친구들은 어떻게 갔나요?',
  choices: [['➡️', '한 줄로 쭉 갔어요!'], ['💫', '제각각 흩어졌어요!'], ['🔙', '모두 뒤로 돌아갔어요!']], answer: 0,
  hint: '"하나, 둘!" 하고 발을 맞추니 친구들이 나란히 한 줄로 걸어갔지요?',
  q2: '빨간 빛 알갱이가 지나가면 하늘색 전자는?',
  choices2: [['✨', '똑같은 빛을 내요!'], ['😋', '빛을 꿀꺽 먹어요!'], ['🏃', '멀리 도망가 버려요!']], answer2: 0,
  hint2: '빨간 빛이 지나갈 때 전자가 아래 칸으로 콩 내려오며 똑같은 빨간 빛을 하나 더 내놓았지요?',
  kid: '같은 박자로 빛이 늘어나서!',
  name: { term: '레이저', kid: '줄 맞춘 빛', what: '빛 알갱이들이 발 맞춘 친구들처럼 같은 색, 같은 박자, 같은 방향으로 가는 빛이에요. 그래서 퍼지지 않고 한 줄로 쭉 가요!' },
  habit: '레이저 포인터는 사람이나 동물 눈에 절대 비추지 않아요.',
  adult: {
    core: '레이저: 유도 방출로 같은 색(파장)·같은 박자(위상)·같은 방향의 빛을 계속 불려 만든 빛. LASER = Light Amplification by Stimulated Emission of Radiation.',
    cond: ['유도 방출: 높은 에너지 칸에 있는 전자 곁을 알맞은 빛 알갱이가 지나가면, 전자가 아래 칸으로 내려오며 똑같은 빛 알갱이를 하나 더 낸다.', '빛이 불어나려면 위 칸 전자가 아래 칸보다 많아야 한다(밀도 반전). 그래서 전기나 빛으로 전자를 계속 위 칸으로 올려 준다(펌핑).', '양쪽 거울(공진기) 사이를 오가며 불어나고, 일부만 통과하는 거울로 빛이 나온다.'],
    life: '바코드 스캐너, 광섬유 인터넷, 레이저 프린터, 시력 교정 수술, 공연 조명에 쓴다. 작은 포인터라도 눈에 비추면 망막이 다칠 수 있다.',
    map: '친구 = 위 칸의 전자, 발맞춤 = 같은 박자(결맞음), 관람석 계단 = 2권 전자 계단(에너지 준위), 빨간 빛 알갱이 = 광자, 거울 = 공진기, 빛 펜 = 레이저 포인터',
    more: '아인슈타인이 1917년에 유도 방출을 예언했고, 1960년 시어도어 메이먼이 루비로 첫 레이저를 만들었다. 손전등 빛은 여러 색이 제각각 박자로 나와서 퍼진다.',
  },
};

SCENES.q4_laser = (g, ctx) => {
  const RED = '#ef4444', ELEC = '#38bdf8', STEP1 = '#fef3c7', STEP2 = '#fbbf24';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const allLabels = [];
  const lab = (txt, sz, col) => { const l = label(txt, sz, col); g.add(l); allLabels.push(l); l.visible = false; return l; };
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;

  const flo = floor(10, 5, '#d9f99d'); g.add(flo);
  // ── 친구들 (6명) ──
  const kinds = [['bear', '#c68642'], ['rabbit', '#f5f5f4'], ['pig', '#f9a8d4'], ['dog', '#e7c08a'], ['cat', '#fbbf24'], ['sheep', '#ffffff']];
  const friends = kinds.map(([k, c]) => { const a = animal(k, c, .62); g.add(a); return a; });
  const sp = friends.map(() => .35 + .3 * rnd()), ph0 = friends.map(() => rnd() * 6), zj = friends.map(() => (rnd() - .5) * .6);

  // ── 손전등 · 빛 펜 · 벽 ──
  const TY = 2.3, PY = .7; // 손전등 높이, 빛 펜 높이
  const wall = box(.15, 3.2, 2, '#e2e8f0', 3.3, 1.6, 0); g.add(wall);
  const torch = new THREE.Group(); const tb = cyl(.16, .2, .7, '#475569'); tb.rotation.z = Math.PI / 2; torch.add(tb, cyl(.24, .24, .08, '#fde68a', .37, 0, 0)); torch.children[1].rotation.z = Math.PI / 2; torch.position.set(-3, TY, 0); g.add(torch);
  const pen = new THREE.Group(); const pb = cyl(.06, .06, .8, '#1e293b'); pb.rotation.z = Math.PI / 2; pen.add(pb, ball(.06, RED, .42, 0, 0)); pen.position.set(-3, PY, 0); g.add(pen);
  const bigSpot = mesh(new THREE.CircleGeometry(.75, 32), tmat('#fde68a', .4)); bigSpot.rotation.y = -Math.PI / 2; bigSpot.position.set(3.21, TY, 0); g.add(bigSpot);
  const dot = mesh(new THREE.CircleGeometry(.12, 20), emat(RED, 1)); dot.rotation.y = -Math.PI / 2; dot.position.set(3.21, PY, 0); g.add(dot);
  const tPh = Array.from({ length: 16 }, () => { const b = ball(.07, emat('#fde68a', .8)); g.add(b); return { b, t0: rnd() * 2.4, ay: (rnd() - .5) * .5, az: (rnd() - .5) * .5, v: 1.6 + rnd() * 1.2 }; });

  // ── 관람석 계단 · 전자 · 빛 알갱이 ──
  const steps = new THREE.Group(); g.add(steps);
  steps.add(box(5.6, .85, .7, STEP2, 0, .425, 0), box(5.6, .25, .7, STEP1, 0, .125, .7));
  const XS = [-2, -1, 0, 1, 2], UPY = 1.12, LOY = .52, LOZ = .7;
  const elecs = XS.map(x => { const e = critter(.26, ELEC, { squash: 1 }); e.position.set(x, UPY, 0); g.add(e); return e; });
  const halos = XS.map(() => { const h = mesh(new THREE.TorusGeometry(.38, .03, 6, 32), '#fde047'); g.add(h); return h; });
  const phot = Array.from({ length: 6 }, () => { const b = ball(.11, emat(RED, .9)); g.add(b); return b; });
  const mirrors = [-2.5, 2.5].map((x, i) => { const m = box(.08, 1.7, 1, '#cbd5e1', x, 1.75, 0); m.material.metalness = .7; m.material.roughness = .2; if (i) setOpacity(m, .6); g.add(m); return m; });
  const beam = cyl(.035, .035, 1, emat(RED, 1)); beam.rotation.z = Math.PI / 2; g.add(beam);
  const star = label('⭐', .5, '#fde047'); g.add(star);

  const lMess = lab('제각각!', .5, '#fde047'), lSync = lab('하나, 둘! 발 맞춰요', .46, '#fde047');
  const lTorch = lab('퍼지는 빛', .4, '#fde68a'), lPen = lab('한 줄 빛', .4, '#fecaca');
  const lMap1 = lab('● 친구 = 하늘색 전자', .36, ELEC), lMap2 = lab('● 발맞춤 = 같은 박자 빛', .36, '#fecaca');
  const lCount = lab('1', .5, '#fde047'), lOut = lab('줄 맞춘 빛이 쭉!', .44, '#fde047');

  const showFriends = v => friends.forEach(f => f.visible = v);
  const reset = () => {
    allLabels.forEach(l => l.visible = false); ctx.bg(BOOK.sceneBg);
    showFriends(false); friends.forEach(f => { setOpacity(f, 1); f.rotation.y = 0; f.userData.body.rotation.z = 0; f.userData.body.position.y = 0; });
    [wall, torch, pen, bigSpot, dot, beam, star].forEach(o => o.visible = false); tPh.forEach(o => o.b.visible = false);
    steps.visible = false; elecs.forEach(e => { e.visible = false; setOpacity(e, 1); e.scale.setScalar(1); }); halos.forEach(h => h.visible = false);
    phot.forEach(p => p.visible = false); mirrors.forEach(m => m.visible = false);
  };

  // 장면 1: 제각각 → 발맞춤 (옆으로 나란히, x 쪽으로 걸어요)
  const s1 = t => {
    showFriends(true);
    friends.forEach((f, i) => {
      f.rotation.y = 0; const x = -2.5 + i * 1.0;
      if (t < 5) { const z = -1.8 + sp[i] * 1.5 * t; f.position.set(x + zj[i] * (t / 5), 0, z); waddle(f, t * (1 + sp[i]) + ph0[i], 1); }
      else { const z = -1.8 + .5 * (t - 5); f.position.set(x, 0, z); waddle(f, t, 1); }
    });
    if (t > 1 && t < 4.8) { lMess.visible = true; lMess.position.set(0, 2.2, 0); }
    if (t > 5.4) { lSync.visible = true; lSync.position.set(0, 2.2, 0); }
  };
  // 장면 2: 손전등 vs 빛 펜
  const s2 = t => {
    [wall, torch, pen].forEach(o => o.visible = true);
    tPh.forEach(o => { const a = ((t - o.t0) % 2.6 + 2.6) % 2.6, x = -2.55 + o.v * a; o.b.visible = x < 3.2; o.b.position.set(x, TY + o.ay * (x + 2.55) * .45, o.az * (x + 2.55) * .45); });
    bigSpot.visible = t > 1.5; dot.visible = t > 1.5;
    for (let k = 0; k < 6; k++) { const x = -2.5 + ((t * 2 + k * .95) % 5.7); phot[k].visible = true; phot[k].position.set(x, PY, 0); }
    lTorch.visible = t > 2; lTorch.position.set(-.2, 3.2, 0); lPen.visible = t > 2; lPen.position.set(-.2, 1.25, 0);
  };
  // 빛 불리기: t0에 왼쪽에서 출발, 전자를 지날 때마다 하나씩 더
  const VX = 1.6;
  const multiply = (t, t0, holdLabel) => {
    const xf = -3.6 + VX * (t - t0);
    let n = 0;
    XS.forEach((x, i) => {
      const pi = t0 + (x + 3.6) / VX, d = seg(t, pi, pi + .4), e = elecs[i];
      e.position.set(x, lerp(UPY, LOY, d), lerp(0, LOZ, d)); e.scale.setScalar(1);
      halos[i].visible = t > pi && t < pi + .6; halos[i].position.copy(e.position); halos[i].scale.setScalar(1 + seg(t, pi, pi + .6));
      if (t > pi) n++;
    });
    const live = t > t0 && xf < 4.2;
    for (let k = 0; k < 6; k++) {
      const p = phot[k]; p.visible = false; if (!live) continue;
      const target = V(xf, 1.8 + .27 * k, 0);
      if (k === 0) { p.visible = true; p.position.copy(target); continue; }
      const i = k - 1; if (i >= XS.length) continue;
      const pi = t0 + (XS[i] + 3.6) / VX; if (t < pi) continue;
      p.visible = true; p.position.copy(V(XS[i], UPY, 0).lerp(target, seg(t, pi, pi + .45)));
    }
    if (holdLabel && live) { lCount.visible = true; lCount.position.set(xf, 1.8 + .27 * Math.min(n, 5) + .45, 0); setCount(n + 1); }
    return n;
  };
  let lastCount = -1;
  const setCount = n => { if (n === lastCount) return; lastCount = n; const nl = label(String(n), .5, '#fde047'); lCount.material.map.dispose(); lCount.material.map = nl.material.map; lCount.userData.base = nl.userData.base; lCount.scale.set(...nl.userData.base, 1); nl.material.dispose(); };

  // 장면 3 (= ph0): 관람석 친구 → 전자, 그리고 첫 불리기
  const s3 = t => {
    steps.visible = true;
    const m = seg(t, 2.2, 4.6);
    friends.slice(0, 5).forEach((f, i) => { f.visible = m < .99; f.rotation.y = 0; f.position.set(XS[i], .85 + .12 * Math.abs(Math.sin(t * 5)) * (t < 2.2 ? 1 : 0), 0); setOpacity(f, 1 - m); });
    elecs.forEach((e, i) => { e.visible = m > .01; setOpacity(e, m); e.position.set(XS[i], UPY, 0); e.scale.setScalar(.5 + .5 * m); });
    if (t < 2.2) { lSync.visible = true; lSync.position.set(0, 2.5, 0); }
    if (t > 4.6 && t < 7) { lMap1.visible = true; lMap1.position.set(-1.2, 2.5, 0); lMap2.visible = true; lMap2.position.set(1.2, 2.95, 0); }
    if (t > 6) multiply(t, 6.2, false);
  };
  const s4 = t => { steps.visible = true; elecs.forEach(e => e.visible = true); multiply(t, 1.2, true); };
  // 장면 5: 거울 사이 오가며 늘어나고, 오른쪽 거울로 쭉
  const s5 = t => {
    steps.visible = true; mirrors.forEach(m => m.visible = true); elecs.forEach(e => e.visible = true);
    const L = 4.6, dist = VX * 1.5 * t, leg = Math.floor(dist / L), u = (dist % L) / L, dir = leg % 2 === 0 ? 1 : -1;
    const x = dir > 0 ? -2.3 + L * u : 2.3 - L * u, n = Math.min(6, 1 + leg * 2 + Math.floor(u * 2));
    for (let k = 0; k < 6; k++) { phot[k].visible = k < n; phot[k].position.set(x, 1.8 + .27 * k, 0); }
    elecs.forEach((e, i) => { e.position.set(XS[i], UPY, 0); const near = Math.abs(XS[i] - x) < .25; halos[i].visible = near; halos[i].position.copy(e.position); });
    if (t > 7.5) {
      beam.visible = true; wall.visible = true; wall.position.set(3.6, 1.6, 0); const bl = seg(t, 7.5, 8.3) * .98;
      beam.scale.set(1, bl, 1); beam.position.set(2.54 + bl / 2, 2.35, 0);
      dot.visible = t > 8.3; dot.position.set(3.51, 2.35, 0); star.visible = t > 8.3; star.position.set(3.35, 2.95, .3);
      lOut.visible = t > 8.4; lOut.position.set(.6, 3.5, 0);
    }
  };

  const draw = (t, ph) => {
    reset(); wall.position.set(3.3, 1.6, 0); dot.position.set(3.21, PY, 0);
    if (ph === 1) s1(t); else if (ph === 2) s2(t); else if (ph === 4) s4(t); else if (ph === 5) s5(t); else s3(Math.min(t, 13));
    if (nm()) allLabels.forEach(l => l.visible = false);
  };
  draw.spots = {
    1: [['🔍 발맞춤', friends[2], 3.2, '"하나, 둘!" 발을 맞추니 친구들이 한 줄로 나아가요', null, { loop: [5.2, 8.6], slow: .5 }]],
    2: [['🔍 퍼지는 빛', [0, 2.3, 0], 3.4, '손전등 빛은 여기저기 퍼져요', null, { loop: [1, 4], slow: .5 }],
        ['🔍 한 줄 빛', [0, .7, 0], 3.0, '빛 펜의 빛 알갱이는 같은 박자로 한 줄이에요', null, { loop: [1, 4], slow: .5 }]],
    3: [['🔍 바뀌는 친구', [0, 1.1, 0], 3.0, '관람석 친구가 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [1.8, 5], slow: .5 }],
        ['🔍 콩! 내려오는 전자', elecs[1], 2.6, '빨간 빛이 지나가면 전자가 콩 내려오며 똑같은 빛을 내놓아요', null, { loop: [8, 10.5], slow: .5 }]],
    4: [['🔍 콩! 내려오는 전자', elecs[2], 2.6, '전자가 아래 칸으로 콩, 똑같은 빛이 하나 더!', null, { loop: [4.3, 6.3], slow: .5 }],
        ['🔍 줄 맞춘 빛', () => g.localToWorld(phot[0].position.clone()), 2.8, '빛 알갱이들이 같은 박자로 줄 맞춰 가요', null, { loop: [5, 8], slow: .5 }]],
    5: [['🔍 거울 사이', [0, 2.2, 0], 4.6, '거울 사이를 오가며 빛이 점점 많아져요', null, { loop: [1, 6], slow: .5 }],
        ['🔍 쭉 나온 빛', [3, 2.4, 0], 2.6, '한쪽 거울로 줄 맞춘 빛이 쭉 나와 벽에 반짝!', null, { loop: [7.2, 10], slow: .5 }]],
  };
  draw.spots[0] = draw.spots[3];
  draw.cam = { 1: [[5.4, 0], [9, -1]], 2: [[2, 1], [5.5, 0], [9.5, -1]], 3: [[2, 0], [5.6, -1], [8, 1], [10.6, -1]], 4: [[4.2, 0], [6.6, -1]], 5: [[7.4, 1], [10.6, -1]], 0: [[2, 0], [5.6, -1], [8, 1], [10.6, -1]] };
  return draw;
};
