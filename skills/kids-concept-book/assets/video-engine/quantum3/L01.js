// 양자물리 3권 1. 연쇄 반응 — 도미노 한 줄 → 하나가 둘을 넘어뜨리는 갈래 도미노(1→2→4) → 같은 자리에서 도미노가 원자로 → 원자 하나를 크게: 톡 → 쪼개짐 → 알갱이 둘 → 옆 원자 둘을 깨워요
// 색 짝: 초록 도미노 #65a30d = 초록 큰 원자 / 회색 구슬 #94a3b8 = 회색 작은 알갱이 / 나무 판 = 연보라 원자 마당 / 쪼개진 조각 연두 #bef264 / 반짝 노랑 #fde047
LESSONS[0] = {
  scene: 'q3_chain', law: '하나가 둘을 깨워요', title: '갈래 도미노와 쪼개지는 원자',
  cam: [0, 4.0, 4.6], tgt: [0, .2, 0], fit: 1.3, T: 12,
  story: '2권에서 해 속 알갱이가 합쳐져 빛났지요? 이번엔 큰 원자가 쪼개지는 이야기예요. 먼저 보리의 초록 도미노를 볼까요?',
  watch: [
    ['보리가 회색 구슬을 굴려요. 구슬이 첫 초록 도미노를 툭! 앞 도미노가 뒤 도미노를 밀어서 줄줄이 넘어져요.', 9, '🔍 「구슬이 툭」을 누르면 구슬이 첫 도미노를 치는 순간이 천천히 되풀이돼요'],
    ['갈래 도미노! 도미노 하나가 넘어지면 앞의 두 개를 넘어뜨려요. 1개, 2개, 4개!', 10, '🔍 「하나가 둘을」을 누르면 하나가 두 개를 넘어뜨리는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 도미노가 원자로 바뀌어요! 초록 도미노는 큰 원자, 회색 구슬은 작은 알갱이예요.', 12, '🔍 「바뀌는 도미노」를 누르면 도미노가 원자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['원자 하나를 크게 봐요. 회색 알갱이가 톡! 원자가 둘로 쪼개지며 회색 알갱이 두 개가 나가서 옆 원자 둘을 깨워요.', 10, '🔍 「쪼개지는 원자」를 누르면 쪼개지는 순간이 천천히 되풀이돼요'],
  ],
  q: '도미노 하나가 넘어지면 앞의 몇 개가 넘어졌나요?',
  choices: [['✌️', '두 개가 넘어져요!'], ['☝️', '하나도 안 넘어져요!'], ['🔟', '열 개가 한꺼번에!']], answer: 0,
  hint: '갈래 도미노를 다시 봐요. 하나가 넘어지면 앞의 두 도미노가 같이 넘어졌지요? 1개, 2개, 4개!',
  q2: '쪼개진 초록 원자에서 무엇이 나왔나요?',
  choices2: [['⚪', '회색 알갱이 둘!'], ['🌈', '무지개 빛 열 개!'], ['💧', '초록 물방울 하나!']], answer2: 0,
  hint2: '도미노가 앞의 두 개를 넘어뜨리듯, 쪼개진 원자는 회색 알갱이 두 개를 내보내서 옆 원자 둘을 깨워요.',
  kid: '하나가 둘을 깨워요!',
  name: { term: '연쇄 반응', kid: '하나가 다음을 깨워요', what: '하나가 일어나면 그게 다음 것을 깨우고, 또 다음 것을 깨우며 줄줄이 이어지는 거예요. 도미노처럼요!' },
  habit: '도미노와 블록은 놀고 나서 상자에 차곡차곡 정리해요.',
  adult: {
    core: '핵분열 연쇄 반응: 우라늄-235 원자핵이 중성자 하나를 받아 둘로 쪼개지며(핵분열) 중성자 2~3개와 에너지를 내고, 그 중성자가 다음 원자핵을 쪼개며 이어진다.',
    cond: ['쪼개질 수 있는 원자(우라늄-235, 플루토늄-239 등)여야 한다.', '나온 중성자가 밖으로 새거나 다른 물질에 흡수되지 않고 다음 원자핵에 닿아야 이어진다(→ 2편 임계 질량).'],
    life: '도미노, 불이 옆으로 번지는 것, 눈사태처럼 "앞의 것이 뒤의 것을 일으키는" 일을 모두 연쇄 반응이라고 한다.',
    map: '초록 도미노·원자 = 우라늄-235 원자핵, 회색 구슬·알갱이 = 중성자, 연두 조각 = 분열 생성물',
    more: '분열 한 번에 약 200 MeV의 에너지가 나오고 대부분은 조각들의 운동 에너지(열)가 된다. 이번 편은 갈래가 둘씩 늘어나는 모습만 보여 준다.',
  },
};

SCENES.q3_chain = (g, ctx) => {
  const GREEN = '#65a30d', PIECE = '#bef264', GREY = '#94a3b8', WOOD = '#d6a76a', LILAC = '#ddd6fe', YEL = '#fde047';
  const G1 = new THREE.Group(), G2 = new THREE.Group(), G3 = new THREE.Group(), G4 = new THREE.Group();
  g.add(G1, G2, G3, G4);
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const flashG = new THREE.SphereGeometry(.12, 12, 8);
  const mkFlash = par => { const m = new THREE.Mesh(flashG, new THREE.MeshBasicMaterial({ color: YEL, transparent: true, depthWrite: false })); m.visible = false; par.add(m); return m; };
  const fl = (o, t, t0, pos, s = 1) => { const a = t - t0; o.visible = a >= 0 && a < .4; if (o.visible) { o.position.copy(pos); o.scale.setScalar(s * (1 + 2.2 * a)); o.material.opacity = 1 - a / .4; } };
  const lab = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };

  // 갈래 나무: k줄 j번째(줄마다 2^k개). 줄은 오른쪽(+x)으로, 갈래는 앞뒤(z)로 퍼져요. 자식 = (k+1, 2j), (k+1, 2j+1)
  const DX = 1.0, WZ = 2.4;
  const tpos = (k, j, s, c, y = 0) => V(c.x + (k - 1) * DX * s, y, c.z + ((j + .5) / 2 ** k - .5) * WZ * s);
  const treeNodes = rows => { const a = []; for (let k = 0; k < rows; k++) for (let j = 0; j < 2 ** k; j++) a.push([k, j]); return a; };

  // ── 갈래 도미노 판 (장면 2, 3) ──
  const domGeo = new THREE.BoxGeometry(.1, .55, .46);
  const mkTree = (par, s, c, { t0 = 1.4, dt = .9 } = {}) => {
    const BT = .12, rows = 3, domM = mat(GREEN);
    const board = box(3 * DX * s + .9, BT, WZ * s + .7, WOOD, c.x + .05, BT / 2, c.z); par.add(board);
    const pathM = mat('#a16207'), paths = [];
    const list = treeNodes(rows).map(([k, j]) => {
      const p = tpos(k, j, s, c, BT), pv = new THREE.Group(); pv.position.set(p.x + .05 * s, BT, p.z); pv.scale.setScalar(s);
      const m = new THREE.Mesh(domGeo, domM); m.position.set(-.05, .275, 0); pv.add(m); par.add(pv);
      if (k < rows - 1) for (const q of [tpos(k + 1, 2 * j, s, c, BT + .012), tpos(k + 1, 2 * j + 1, s, c, BT + .012)]) { const b = bond(p.clone().setY(BT + .012), q, .03, '#a16207'); b.material = pathM; par.add(b); paths.push(b); }
      return { k, j, p, pv, x0: p.x + .05 * s, tk: t0 + k * dt, last: k === rows - 1, fx: mkFlash(par) };
    });
    const marble = ball(.11 * s, GREY); par.add(marble);
    const root = list[0].p;
    return { board, list, marble, BT, domM, pathM, s, t0, dt, at(t, fade = 1) {
      list.forEach(o => {
        const u = clamp((t - o.tk) / .35, 0, 1);
        o.pv.rotation.z = -(o.last ? Math.PI / 2 - .04 : 1.05) * u * u;
        fl(o.fx, t, o.tk, V(o.p.x + .3 * s, BT + .25 * s, o.p.z), s);
        o.pv.visible = fade > .01;
      });
      domM.transparent = fade < 1; domM.opacity = fade; pathM.transparent = fade < 1; pathM.opacity = fade;
      board.material.transparent = fade < 1; board.material.opacity = fade; board.visible = fade > .01;
      paths.forEach(b => b.visible = fade > .01);
      const mu = ease(seg(t, t0 - 1, t0)); marble.visible = fade > .3; marble.material.transparent = fade < 1; marble.material.opacity = fade;
      marble.position.set(lerp(root.x - .9 * s, root.x - .16 * s, mu) - (t > t0 ? .12 * s * ease(seg(t, t0, t0 + .4)) : 0), BT + .11 * s, root.z);
      marble.rotation.z = -mu * 8;
    } };
  };

  // ── 원자 나무 (장면 3, 4) ──
  const pG = new THREE.SphereGeometry(.07, 12, 8), pM = emat(GREY, .35), hG = new THREE.SphereGeometry(.14, 14, 10);
  const mkAtoms = (par, rows, s, c, { a0 = 5.6, da = .9, disk = true, outLen = 1.2 } = {}) => {
    let dk = null, rim = null;
    if (disk) {
      dk = mesh(new THREE.CircleGeometry(1.9 * s, 48), new THREE.MeshStandardMaterial({ color: LILAC, transparent: true }), c.x + .05, .02, c.z); dk.rotation.x = -Math.PI / 2;
      rim = mesh(new THREE.TorusGeometry(1.9 * s, .04, 8, 64), new THREE.MeshStandardMaterial({ color: '#c4b5fd', transparent: true }), c.x + .05, .03, c.z); rim.rotation.x = Math.PI / 2;
      par.add(dk, rim);
    }
    const Y = .24 * s;
    const list = treeNodes(rows).map(([k, j]) => {
      const p = tpos(k, j, s, c, Y), body = critter(.21 * s, GREEN, { squash: 1 }); body.position.copy(p); par.add(body);
      const a = new THREE.Mesh(hG, mat(PIECE)), b = new THREE.Mesh(hG, mat(PIECE)); a.scale.setScalar(s); b.scale.setScalar(s); par.add(a, b);
      const last = k === rows - 1;
      const outs = last ? [p.clone().add(V(outLen * s, 0, -.35 * s)), p.clone().add(V(outLen * s, 0, .35 * s))] : [tpos(k + 1, 2 * j, s, c, Y), tpos(k + 1, 2 * j + 1, s, c, Y)];
      const ps = outs.map(() => { const m = new THREE.Mesh(pG, pM); m.scale.setScalar(s); par.add(m); return m; });
      return { k, j, p, body, a, b, outs, ps, tS: a0 + k * da, last, fx: mkFlash(par) };
    });
    const inP = new THREE.Mesh(pG, pM); inP.scale.setScalar(s * 1.3); par.add(inP);
    const api = { dk, rim, list, inP, a0, da, s, render(t, fade = 1, grow = 1) {
      const root = list[0].p;
      inP.visible = fade > .01 && t < a0 + .05; inP.position.copy(root).add(V(-1.1 * s * (1 - ease(seg(t, a0 - 1, a0))), 0, 0));
      list.forEach((o, i) => {
        const a = t - o.tS, split = a >= 0;
        o.body.visible = !split && fade > .01;
        if (!split) { setOpacity(o.body, fade); o.body.scale.setScalar(grow); o.body.position.set(o.p.x, o.p.y * grow, o.p.z); wobble(o.body, t + i, a > -.35 ? 2.5 : .5); }
        const u = ease(a / .45);
        for (const [h, sg] of [[o.a, 1], [o.b, -1]]) {
          h.visible = split && fade > .01;
          if (h.visible) { h.position.copy(o.p).add(V(-.08 * s * u, .06 * s * Math.sin(Math.PI * u), sg * .2 * s * u)); h.material.transparent = true; h.material.opacity = fade * (1 - .5 * seg(a, 1, 3)); }
        }
        o.ps.forEach((m, q) => {
          const tr = o.last ? 1.1 : da, w = clamp((a - .05) / tr, 0, 1);
          m.visible = split && fade > .01 && a < .05 + tr + (o.last ? -.05 : .02);
          if (m.visible) { m.position.copy(o.p).lerp(o.outs[q], w); m.position.y += .18 * s * Math.sin(Math.PI * w); m.material = pM; }
        });
        fl(o.fx, t, o.tS, V(o.p.x, o.p.y + .1 * s, o.p.z), .9 * s);
      });
    } };
    return api;
  };

  // ── ① 도미노 한 줄 ──
  G1.add(floor(9, 3.4, '#fde7c4'));
  const bori = animal('bear', '#c68642', .95); bori.position.set(-2.5, 0, .6); bori.rotation.y = Math.PI / 2.2; G1.add(bori);
  const lineN = 10, line1 = Array.from({ length: lineN }, (_, i) => {
    const x = -1.8 + i * .42, pv = new THREE.Group(); pv.position.set(x + .05, 0, 0);
    pv.add(box(.1, .75, .42, GREEN, -.05, .375, 0)); G1.add(pv); return { pv, tk: 1.3 + i * .26, x };
  });
  const marb1 = ball(.13, GREY); G1.add(marb1);
  const f1 = mkFlash(G1);
  const lTuk1 = lab('툭!', .46, YEL, -1.8, 1.3, 0, G1), lAll1 = lab('와르르!', .5, YEL, .3, 1.5, 0, G1);
  const lineAt = t => {
    line1.forEach((o, i) => { const u = clamp((t - o.tk) / .28, 0, 1); o.pv.rotation.z = -(i === lineN - 1 ? Math.PI / 2 - .02 : .64) * u * u; });
    const mu = seg(t, .3, 1.3); marb1.position.set(lerp(-2.4, -1.92, mu) - (t > 1.3 ? .1 * ease(seg(t, 1.3, 1.6)) : 0), .13, 0); marb1.rotation.z = -mu * 6;
    bori.userData.armR.rotation.z = t > .05 && t < .6 ? -1.3 : -.2; waddle(bori, t, .1);
    bori.position.y = t > 4.4 ? .14 * Math.abs(Math.sin(t * 6)) : 0;
    fl(f1, t, 1.3, V(-1.8, .6, 0), 1.2);
    lTuk1.visible = t > 1.3 && t < 2.6 && !nm(); lAll1.visible = t > 3 && !nm();
  };

  // ── ② 갈래 도미노 (1 → 2 → 4) ──
  const C2 = V(.35, 0, 0);
  G2.add(floor(9, 4.4, '#fde7c4'));
  const duri = animal('rabbit', '#f5f5f4', .9); duri.position.set(-2.55, 0, 1.0); duri.rotation.y = Math.PI / 3; G2.add(duri);
  const tree2 = mkTree(G2, 1.05, C2, { t0: 1.4, dt: 1.4 });
  const cnt2 = [1, 2, 4].map((n, k) => lab(`${n}개`, .42, YEL, tpos(k, 0, 1.05, C2).x, 1.25, -.2, G2));
  const lTwo = lab('하나가 둘을!', .42, YEL, .35, 1.95, 0, G2);
  const branchAt = t => {
    tree2.at(t);
    cnt2.forEach((l, k) => l.visible = t > 1.4 + k * 1.4 + .25 && !nm());
    lTwo.visible = t > 3.0 && t < 6.5 && !nm();
    duri.userData.armR.rotation.z = t > 5 ? -.4 - .3 * Math.sin(t * 6) : -.2; waddle(duri, t, .1);
    duri.position.y = t > 5.4 ? .12 * Math.abs(Math.sin(t * 6)) : 0;
  };

  // ── ③ 다리: 같은 자리에서 도미노 → 원자 ──
  const C3 = V(.35, 0, 0);
  G3.add(floor(9, 4.6, '#fde7c4'));
  const tree3 = mkTree(G3, 1.05, C3, { t0: .8, dt: .6 });
  const atoms3 = mkAtoms(G3, 3, 1.05, C3, { a0: 6.0, da: 1.0 });
  const lMorph = lab('도미노 → 원자', .44, YEL, .35, 1.95, 0, G3);
  // 짝 표시(판 앞줄): 초록 도미노 = 초록 원자, 회색 구슬 = 회색 알갱이
  const key = new THREE.Group(); key.position.set(.2, .02, 2.2); G3.add(key);
  key.add(box(.12, .4, .3, GREEN, -1.6, .2, 0), ball(.2, GREEN, -.85, .2, 0), ball(.11, GREY, .55, .11, 0), ball(.09, GREY, 1.25, .11, 0));
  const kA = label('=', .3, '#23324a', '#ffffffcc'); kA.position.set(-1.22, .22, 0); const kB = label('=', .3, '#23324a', '#ffffffcc'); kB.position.set(.9, .22, 0); key.add(kA, kB);
  const lAtom = lab('● 큰 원자', .3, '#a3e635', -1.0, .75, 2.2, G3), lPar = lab('● 작은 알갱이', .3, '#e2e8f0', 1.1, .75, 2.2, G3);
  const bridgeAt = t => {
    const mf = seg(t, 3.0, 5.0);   // 0: 도미노, 1: 원자
    tree3.at(t, 1 - mf);
    atoms3.dk.material.opacity = mf; atoms3.rim.material.opacity = mf; atoms3.dk.visible = atoms3.rim.visible = mf > 0;
    atoms3.render(t, mf, .35 + .65 * mf);
    key.visible = t > 3.4; const kv = !nm() && t > 4.6; lAtom.visible = lPar.visible = kv;
    lMorph.visible = mf > .05 && t < 4.6 && !nm();
  };

  // ── ④ 원자 하나를 크게: 톡 → 쪼개짐 → 알갱이 둘 → 옆 원자 둘을 깨워요 ──
  const C4 = V(0, 0, 0);
  const atoms4 = mkAtoms(G4, 2, 2.0, C4, { a0: 1.8, da: 2.2, disk: false, outLen: .95 });
  const yard4 = mesh(new THREE.CircleGeometry(3.0, 48), new THREE.MeshStandardMaterial({ color: LILAC }), 0, .01, 0); yard4.rotation.x = -Math.PI / 2; G4.add(yard4);
  const r0 = atoms4.list[0].p;
  const lT4 = lab('톡!', .46, YEL, r0.x - .6, 1.0, r0.z, G4), lS4 = lab('쪼개져요!', .44, YEL, r0.x, 1.5, r0.z, G4);
  const lP4 = lab('● 알갱이 두 개!', .38, '#e2e8f0', r0.x + .9, .3, 1.9, G4), lW4 = lab('깨워요!', .46, YEL, r0.x + 1.75, .9, 0, G4);
  const lA4 = lab('또 둘씩!', .42, YEL, r0.x + 3.6, .9, 0, G4);
  const atomAt = t => {
    atoms4.render(t);
    lT4.visible = t > 1.8 && t < 2.25 && !nm(); lS4.visible = t > 2.25 && t < 3.6 && !nm();
    lP4.visible = t > 2.3 && t < 4.2 && !nm(); lW4.visible = t > 3.6 && t < 5.4 && !nm(); lA4.visible = t > 4.4 && t < 7.5 && !nm();
  };

  const draw = (t, ph) => {
    G1.visible = ph === 1; G2.visible = ph === 2; G3.visible = ph === 3 || ph === 0; G4.visible = ph === 4;
    if (ph === 1) lineAt(t); else if (ph === 2) branchAt(t); else if (ph === 4) atomAt(t);
    else bridgeAt(Math.min(t, 12));
  };
  const at3 = (k, j, y = .4) => { const p = tpos(k, j, 1.05, C3); return [p.x, y, p.z]; };
  const bridgeSpots = [
    ['🔍 바뀌는 도미노', at3(1, 0, .4), 2.6, '초록 도미노가 같은 자리에서 초록 원자로 바뀌어요', null, { loop: [2.6, 5.4], slow: .5 }],
    ['🔍 쪼개지는 원자', at3(0, 0, .3), 2.4, '회색 알갱이에 맞은 원자가 둘로 쪼개지며 알갱이 두 개를 내보내요', null, { loop: [5.5, 7.6], slow: .5 }],
  ];
  draw.spots = {
    1: [['🔍 구슬이 툭', [-1.95, .4, 0], 2.3, '회색 구슬이 첫 초록 도미노를 툭 쳐요', null, { loop: [.2, 2.2], slow: .5 }], ['🔍 와르르 줄', [.2, .4, 0], 3.6, '앞 도미노가 뒤 도미노를 밀어 줄줄이 넘어져요']],
    2: [['🔍 하나가 둘을', (() => { const p = tpos(0, 0, 1.05, C2); return [p.x + .5, .35, p.z]; })(), 2.6, '넘어진 도미노가 앞의 두 도미노를 넘어뜨려요', null, { loop: [1.0, 3.3], slow: .5 }],
        ['🔍 넷이 와르르', (() => { const p = tpos(2, 1, 1.05, C2); return [p.x, .35, 0]; })(), 3.0, '두 개가 또 두 개씩, 네 개가 넘어져요', null, { loop: [2.6, 4.9], slow: .5 }]],
    3: bridgeSpots,
    4: [['🔍 쪼개지는 원자', [r0.x, .4, r0.z], 2.6, '회색 알갱이가 톡! 초록 원자가 연두 조각 둘로 쪼개져요', null, { loop: [1.0, 3.4], slow: .5 }],
        ['🔍 깨우는 알갱이', [r0.x + .9, .4, 0], 3.6, '나온 회색 알갱이 두 개가 옆 원자 둘을 깨워요', null, { loop: [2.2, 5.0], slow: .5 }]],
    0: bridgeSpots,
  };
  draw.cam = { 2: [[1.0, 0], [3.4, 1], [6.2, -1]], 3: [[2.4, 0], [5.6, 1], [8.2, -1]], 4: [[1.0, 0], [3.6, 1], [6.6, -1]], 0: [[2.4, 0], [5.6, 1], [8.2, -1]] };
  return draw;
};
