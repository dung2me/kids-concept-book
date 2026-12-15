// 양자물리 2권 10. 임계 질량 — 초록 도미노 줄 → 갈래 도미노 판(작은 판은 밖으로 툭 멈춤, 큰 판은 와르르) → 같은 자리에서 도미노가 원자로 → 원자 세상
// 색 짝: 초록 도미노 = 초록 큰 원자 / 회색 구슬 = 회색 작은 알갱이 / 나무 판 = 보라 원자 마당
LESSONS[9] = {
  scene: 'q2_critical', law: '와르르 이어지려면', title: '갈래 도미노와 원자',
  cam: [.3, 3.1, 4.7], tgt: [.3, .3, 0], fit: 1.3, T: 13,
  story: '지난번엔 수소가 아주 많이 모여서 별이 켜졌지요? 오늘은 보리와 친구들이 초록 도미노로 놀아요.',
  watch: [
    ['보리가 회색 구슬을 굴려요. 구슬이 첫 초록 도미노를 툭! 도미노가 줄줄이 와르르 넘어져요.', 10, '🔍 「구슬이 툭」을 누르면 구슬이 첫 도미노를 치는 순간이 천천히 되풀이돼요'],
    ['갈래 도미노 판! 하나가 넘어지면 앞의 둘을 넘어뜨려요. 그런데 판이 작으면 금방 판 밖으로 툭 떨어지고 멈춰요.', 10, '🔍 「판 끝」을 누르면 밖으로 툭 떨어지는 순간이 천천히 되풀이돼요'],
    ['판이 크면 넘어뜨리기가 끝까지 이어져서 와르르! 훨씬 많이 넘어져요.', 10, '🔍 「하나가 둘을」을 누르면 하나가 둘을 넘어뜨리는 순간이 천천히 되풀이돼요'],
    ['도미노가 원자로 바뀌어요! 초록 도미노는 큰 원자, 회색 구슬은 작은 알갱이예요. 알갱이에 맞은 원자는 둘로 쪼개지며 알갱이 두 개를 또 내보내요.', 12, '🔍 「바뀌는 도미노」를 누르면 도미노가 원자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['원자가 적게 모이면 알갱이가 밖으로 새어 멈추고, 많이 모이면 끝까지 와르르 이어져요.', 11, '🔍 「적게 모인 원자」를 누르면 알갱이가 밖으로 새는 순간이 천천히 되풀이돼요'],
  ],
  q: '작은 판 끝의 초록 도미노는 어떻게 됐나요?',
  choices: [['⬇️', '판 밖으로 툭!'], ['🧍', '다시 벌떡 일어나요!'], ['🛫', '옆 판으로 날아가요!']], answer: 0,
  hint: '작은 판은 금방 끝나요. 맨 끝 도미노가 판 밖으로 떨어졌지요?',
  q2: '초록 원자가 적게 모이면 회색 알갱이는?',
  choices2: [['🚪', '밖으로 새서 멈춰요!'], ['💥', '원자를 끝까지 쪼개요!'], ['🙈', '원자 속에 숨어 버려요!']], answer2: 0,
  hint2: '회색 알갱이가 다음 초록 원자를 못 만나면 밖으로 나가 버려요. 작은 도미노 판처럼요.',
  kid: '적으면 새고, 많으면 와르르!',
  name: { term: '임계 질량', kid: '도미노가 와르르', what: '쪼개지기가 끝까지 와르르 이어지려면 원자가 이만큼은 모여야 해요. 그 "딱 충분한 양"이에요. 그래서 어른들이 아주 조심해서 다뤄요.' },
  habit: '도미노와 블록 놀이가 끝나면 상자에 차곡차곡 정리해요.',
  adult: '어른용 · 임계 질량(critical mass): 핵분열 연쇄 반응이 스스로 유지되는 최소 질량. 우라늄-235 원자핵이 중성자를 흡수하면 둘로 쪼개지며 중성자 2~3개와 큰 에너지를 낸다(비유: 초록 도미노 = 우라늄 원자핵, 회색 구슬 = 중성자, 작은 판 = 중성자가 밖으로 새는 작은 덩어리). 양이 적으면 중성자가 밖으로 새어 나가 반응이 꺼지고, 충분하면 이어진다. 맨 구 기준 임계 질량은 우라늄-235 약 52 kg(지름 약 17 cm), 플루토늄-239 약 10 kg. 원자력 발전소는 제어봉과 감속재로 임계 상태를 천천히 유지하고, 핵무기는 순간적으로 초임계를 만든다(핵확산금지조약으로 관리). 9편 별의 핵융합은 작은 원자가 합쳐지는 것, 이것은 큰 원자가 쪼개지는 핵분열이다.',
};

SCENES.q2_critical = (g, ctx) => {
  const G1 = new THREE.Group(), G2 = new THREE.Group(), G3 = new THREE.Group(), G4 = new THREE.Group(), G5 = new THREE.Group();
  g.add(G1, G2, G3, G4, G5);
  const GREEN = '#65a30d', GREEN2 = '#a3e635', GREY = '#94a3b8', WOOD = '#d6a66a', LILAC = '#ede9fe';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const flashM = new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, depthWrite: false }), flashG = new THREE.SphereGeometry(.12, 12, 8);
  const mkFlash = par => { const m = new THREE.Mesh(flashG, flashM.clone()); m.visible = false; par.add(m); return m; };
  const fl = (o, t, t0, pos, s = 1) => { const a = t - t0; o.visible = a >= 0 && a < .4; if (o.visible) { o.position.copy(pos); o.scale.setScalar(s * (1 + 2.2 * a)); o.material.opacity = 1 - a / .4; } };

  // 갈래 격자: (k, j) k줄의 j번째. 줄은 오른쪽(+x)으로 가요, 하나가 앞의 둘(j, j+1)을 넘어뜨려요
  const SX = .5, SZ = .46;
  const nodes = rows => { const a = []; for (let k = 0; k < rows; k++) for (let j = 0; j <= k; j++) a.push([k, j]); return a; };
  const npos = (k, j, rows, s, c) => V(c.x + (k - (rows - 1) / 2) * SZ * s, c.y, c.z + (j - k / 2) * SX * s);

  // ── 도미노 판 ──
  const domG = new THREE.BoxGeometry(.1, .5, .3), domM = mat(GREEN);
  const mkBoard = (par, rows, s, c, { edgeOff = false, t0 = 1, dt = .45, boardRows = rows } = {}) => {
    const BT = .3 * s, bw = rows * SX * s + .3, xl = c.x - (rows - 1) / 2 * SZ * s - .85 * s, xr = c.x + (rows - 1) / 2 * SZ * s + (edgeOff ? .075 : .45) * s;
    const board = box(xr - xl, BT, bw, WOOD, (xl + xr) / 2, BT / 2, c.z); par.add(board);
    const list = nodes(rows).map(([k, j]) => {
      const p = npos(k, j, rows, s, V(c.x, BT, c.z)), pv = new THREE.Group(); pv.position.set(p.x + .05 * s, BT, p.z); pv.scale.setScalar(s);
      const m = new THREE.Mesh(domG, domM); m.position.set(-.05, .25, 0); pv.add(m); par.add(pv);
      const last = k === rows - 1;
      return { k, j, p, pv, m, x0: p.x + .05 * s, tk: t0 + k * dt, last, off: edgeOff && last, fx: mkFlash(par) };
    });
    const marble = ball(.1 * s, GREY); par.add(marble);
    const root = list[0].p;
    return { board, list, marble, BT, s, t0, dt, rows, at(t, fade = 1) {
      list.forEach(o => {
        const u = clamp((t - o.tk) / .3, 0, 1);
        if (o.off) {
          const d = clamp((t - o.tk - .3) / .35, 0, 1);
          o.pv.rotation.z = -(Math.PI / 2 + .35) * u * u * (1 - .22 * d);
          o.pv.position.y = BT - (BT - .03) * ease(d); o.pv.position.x = o.x0 + .3 * s * ease(d);
        } else { o.pv.rotation.z = -(o.last ? Math.PI / 2 - .03 : Math.PI / 2 - .27) * u * u; o.pv.position.y = BT; o.pv.position.x = o.x0; }
        fl(o.fx, t, o.off ? o.tk + .6 : o.tk, o.off ? V(o.x0 + .45 * s, .1, o.p.z) : V(o.p.x, BT + .35 * s, o.p.z), s);
        o.m.visible = fade > .01;
      });
      domM.transparent = fade < 1; domM.opacity = fade;
      const mu = ease(seg(t, t0 - 1, t0)); marble.visible = fade > .01;
      marble.position.set(lerp(root.x - .75 * s, root.x - .17 * s, mu) - (t > t0 ? .12 * s * ease(seg(t, t0, t0 + .4)) : 0), BT + .1 * s, root.z);
      marble.rotation.z = -mu * 8;
    } };
  };

  // ── 원자 마당 ──
  const hG = new THREE.SphereGeometry(.13, 14, 10), pG = new THREE.SphereGeometry(.065, 12, 8), pM = emat(GREY, .35);
  const mkAtoms = (par, rows, s, c, { a0 = 1, da = .7, Rd = null } = {}) => {
    const R = Rd || (rows * SX * s * .5 + .45 * s);
    const disk = mesh(new THREE.CircleGeometry(R, 48), new THREE.MeshStandardMaterial({ color: LILAC, transparent: true }), c.x, .02, c.z); disk.rotation.x = -Math.PI / 2;
    const rim = mesh(new THREE.TorusGeometry(R, .04, 8, 64), new THREE.MeshStandardMaterial({ color: '#c4b5fd', transparent: true }), c.x, .03, c.z); rim.rotation.x = Math.PI / 2;
    par.add(disk, rim);
    const Y = .2 * s, at = {};
    const list = nodes(rows).map(([k, j]) => {
      const p = npos(k, j, rows, s, V(c.x, Y, c.z)), body = critter(.17 * s, GREEN2, { squash: 1 }); body.position.copy(p); par.add(body);
      const a = new THREE.Mesh(hG, mat(GREEN2)), b = new THREE.Mesh(hG, mat(GREEN)); a.scale.setScalar(s); b.scale.setScalar(s); par.add(a, b);
      const last = k === rows - 1;
      const outs = last ? [p.clone().add(V(.95 * s, 0, -.45 * s)), p.clone().add(V(.95 * s, 0, .45 * s))] : [npos(k + 1, j, rows, s, V(c.x, Y, c.z)), npos(k + 1, j + 1, rows, s, V(c.x, Y, c.z))];
      const ps = outs.map(() => { const m = new THREE.Mesh(pG, pM); m.scale.setScalar(s); par.add(m); return m; });
      const o = { k, j, p, body, a, b, outs, ps, tS: a0 + k * da, last, fx: mkFlash(par) }; at[k + ',' + j] = o; return o;
    });
    const inP = new THREE.Mesh(pG, pM); inP.scale.setScalar(s * 1.3); par.add(inP);
    return { disk, rim, list, inP, R, a0, da, s, render(t, fade = 1) {
      const root = list[0].p;
      inP.visible = fade > .01 && t < a0 + .05; inP.position.copy(root).add(V(-1.0 * s * (1 - ease(seg(t, a0 - 1, a0))), 0, 0));
      list.forEach((o, i) => {
        const a = t - o.tS, split = a >= 0;
        o.body.visible = !split && fade > .01; if (!split) { setOpacity(o.body, fade); o.body.position.set(o.p.x + .02 * Math.sin(t * 5 + i), o.p.y, o.p.z); wobble(o.body, t + i, .5); }
        const u = ease(a / .45);
        for (const [h, sg] of [[o.a, 1], [o.b, -1]]) { h.visible = split && fade > .01; if (h.visible) { h.position.copy(o.p).add(V(sg * .17 * s * u, .05 * s * Math.sin(Math.PI * u), 0)); h.material.transparent = true; h.material.opacity = fade * (1 - .45 * seg(a, .8, 2.5)); } }
        o.ps.forEach((m, q) => { const tr = o.last ? 1.0 : da, w = clamp((a - .05) / tr, 0, 1); m.visible = split && fade > .01 && a < .05 + tr + (o.last ? 0 : .02);
          if (m.visible) { m.position.copy(o.p).lerp(o.outs[q], w); m.position.y += .15 * s * Math.sin(Math.PI * w); } });
        fl(o.fx, t, o.tS, V(o.p.x, o.p.y + .1 * s, o.p.z), .8 * s);
      });
    } };
  };
  const label2 = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };

  // ── ① 도미노 한 줄 ──
  G1.add(floor(9, 3.4, '#fde7c4'));
  const bori = animal('bear', '#c68642', .95); bori.position.set(-2.4, 0, .5); bori.rotation.y = Math.PI / 2.2; G1.add(bori);
  const lineN = 12, line1 = Array.from({ length: lineN }, (_, i) => {
    const x = -1.95 + i * .4, pv = new THREE.Group(); pv.position.set(x + .05, 0, 0);
    const m = box(.1, .75, .4, GREEN, -.05, .375, 0); pv.add(m); G1.add(pv); return { pv, tk: 1.3 + i * .22, x };
  });
  const marb1 = ball(.13, GREY); G1.add(marb1);
  const f1 = mkFlash(G1), lAll1 = label2('와르르!', .5, '#fde047', .4, 1.6, 0, G1);
  const lineAt = (t) => {
    line1.forEach((o, i) => { const u = clamp((t - o.tk) / .25, 0, 1); o.pv.rotation.z = -(i === lineN - 1 ? Math.PI / 2 - .02 : .62) * u * u; });
    const mu = seg(t, .3, 1.3); marb1.position.set(lerp(-2.45, -2.07, mu) - (t > 1.3 ? .1 * ease(seg(t, 1.3, 1.6)) : 0), .13, 0); marb1.rotation.z = -mu * 6;
    bori.userData.armR.rotation.z = t > .1 && t < .6 ? -1.3 : -.2; waddle(bori, t, .1);
    bori.position.y = t > 4.4 ? .14 * Math.abs(Math.sin(t * 6)) : 0;
    fl(f1, t, 1.3, V(-1.95, .6, 0), 1.2);
    lAll1.visible = t > 3.2 && !nm();
  };

  // ── ② 작은 갈래 판 ──
  G2.add(floor(9, 4.4, '#fde7c4'));
  const duri = animal('rabbit', '#f5f5f4', .95); duri.position.set(-2.1, 0, .9); duri.rotation.y = Math.PI / 3; G2.add(duri);
  const small = mkBoard(G2, 3, 1.35, V(.75, 0, 0), { edgeOff: true, t0: 1.2, dt: .55 });
  const lTuk = label2('툭! 밖으로', .44, '#fde047', 1.75, 1.35, 0, G2), lStop = label2('6개만 넘어지고 멈춰요', .4, '#fde047', .2, 2.0, 0, G2);
  const smallAt = (t) => {
    small.at(t);
    duri.userData.armR.rotation.z = t > 3.6 ? -.4 - .3 * Math.sin(t * 6) : -.2; waddle(duri, t, .1);
    lTuk.visible = t > 2.9 && !nm(); lStop.visible = t > 4.4 && !nm();
  };

  // ── ③ 큰 갈래 판 ──
  G3.add(floor(9, 4.6, '#fde7c4'));
  const ggul = animal('pig', '#f9a8d4', .9); ggul.position.set(-2.3, 0, 1.0); ggul.rotation.y = Math.PI / 3; G3.add(ggul);
  const bigB = mkBoard(G3, 6, 1, V(.5, 0, 0), { t0: 1, dt: .5 });
  const lAll3 = label2('와르르! 21개', .46, '#fde047', .3, 1.9, 0, G3), lTwo = label2('하나가 둘을', .4, '#fde047', -.6, 1.4, 0, G3);
  const bigAt = (t) => {
    bigB.at(t); waddle(ggul, t, .1); ggul.position.y = t > 4 ? .14 * Math.abs(Math.sin(t * 6)) : 0;
    lTwo.visible = t > 1.2 && t < 3.2 && !nm(); lAll3.visible = t > 4 && !nm();
  };

  // ── ④ 다리: 같은 자리에서 도미노 → 원자 ──
  const C4 = V(.5, 0, 0);
  const fl4 = floor(9, 4.6, '#fde7c4'); G4.add(fl4);
  const b4 = mkBoard(G4, 6, 1, C4, { t0: .7, dt: .3 });
  const a4 = mkAtoms(G4, 6, 1, C4, { a0: 5.6, da: .65, Rd: 2.05 });
  const glow4 = ball(1.4, tmat('#fde047', .25)); glow4.position.set(C4.x, .4, C4.z); G4.add(glow4);
  const lMorph = label2('도미노 → 원자', .44, '#fde047', .3, 1.9, 0, G4);
  // 짝 표시: 초록 도미노 = 초록 원자, 회색 구슬 = 회색 알갱이
  const key = new THREE.Group(); key.position.set(-1.2, 1.0, 1.5); G4.add(key);
  key.add(box(.16, .26, .04, GREEN, -.55, .32, 0), ball(.13, GREEN2, .35, .32, 0), ball(.08, GREY, -.55, -.12, 0), ball(.06, GREY, .35, -.12, 0));
  const kA = label('=', .3, '#23324a', '#ffffffcc'); kA.position.set(-.1, .32, 0); const kB = label('=', .3, '#23324a', '#ffffffcc'); kB.position.set(-.1, -.12, 0); key.add(kA, kB);
  const lAtom = label2('큰 원자', .3, '#a3e635', -.95, 1.62, 1.5, G4), lPar = label2('작은 알갱이', .3, '#e2e8f0', -.95, .55, 1.7, G4);
  const bridgeAt = (t) => {
    const mf = seg(t, 3.0, 5.0);           // 0: 도미노, 1: 원자
    b4.at(t, 1 - mf); b4.board.material.transparent = true; b4.board.material.opacity = 1 - mf; b4.board.visible = mf < 1;
    a4.disk.material.opacity = mf; a4.rim.material.opacity = mf; a4.disk.visible = a4.rim.visible = mf > 0;
    a4.render(t, mf);
    // 도미노가 쓰러진 자리에서 원자가 쏙 솟아나요
    a4.list.forEach(o => { if (t < o.tS) o.body.scale.setScalar(.3 + .7 * mf); });
    const gk = seg(t, 9.4, 10) * (1 - seg(t, 10.6, 12)); glow4.visible = gk > .01; glow4.material.opacity = .25 * gk; glow4.scale.setScalar(.5 + .4 * gk);
    const kv = !nm() && t > 3.4; key.visible = kv; lAtom.visible = lPar.visible = kv;
    lMorph.visible = mf > .1 && t < 6.2 && !nm();
  };

  // ── ⑤ 원자: 적게 vs 많이 ──
  const few = mkAtoms(G5, 3, .85, V(-1.5, 0, 0), { a0: 1.2, da: .7 });
  const lots = mkAtoms(G5, 6, .62, V(1.5, 0, 0), { a0: 1.2, da: .55 });
  const glow5 = ball(1.0, tmat('#fde047', .25)); glow5.position.set(1.5, .4, 0); G5.add(glow5);
  const lFew = label2('적으면 멈춰요', .38, '#c4b5fd', -1.5, 1.35, 0, G5), lMany = label2('많으면 와르르!', .38, '#fde047', 1.5, 1.35, 0, G5);
  const lOut = label2('밖으로 새요', .3, '#e2e8f0', -.55, .75, .3, G5);
  const twoAt = (t) => {
    few.render(t); lots.render(t);
    const gk = seg(t, 4.6, 5.2) * (1 - seg(t, 6, 8)); glow5.visible = gk > .01; glow5.material.opacity = .25 * gk; glow5.scale.setScalar(.5 + .4 * gk);
    lFew.visible = t > 4 && !nm(); lMany.visible = t > 5 && !nm(); lOut.visible = t > 3.2 && t < 7 && !nm();
  };

  const draw = (t, ph) => {
    G1.visible = ph === 1; G2.visible = ph === 2; G3.visible = ph === 3; G4.visible = ph === 4 || ph === 0; G5.visible = ph === 5;
    if (ph === 1) lineAt(t); else if (ph === 2) smallAt(t); else if (ph === 3) bigAt(t); else if (ph === 5) twoAt(t);
    else bridgeAt(Math.min(t, 12));
  };
  const P = (rows, s, c, k, j, y = .3) => { const p = npos(k, j, rows, s, c); return [p.x, y * s, p.z]; };
  const bridgeSpots = [['🔍 바뀌는 도미노', P(6, 1, C4, 1, 0, .5), 2.6, '초록 도미노가 같은 자리에서 초록 원자로 바뀌어요', null, { loop: [2.6, 5.4], slow: .5 }],
    ['🔍 쪼개지는 원자', P(6, 1, C4, 0, 0, .3), 2.4, '회색 알갱이에 맞은 원자가 둘로 쪼개지며 알갱이 두 개를 내보내요', null, { loop: [5.2, 7.6], slow: .5 }]];
  draw.spots = {
    1: [['🔍 구슬이 툭', [-2.1, .4, 0], 2.4, '회색 구슬이 첫 초록 도미노를 툭 쳐요', null, { loop: [.2, 2.2], slow: .5 }], ['🔍 와르르 줄', [.3, .4, 0], 3.6, '앞 도미노가 뒤 도미노를 밀어 줄줄이 넘어져요']],
    2: [['🔍 판 끝', P(3, 1.35, V(.75, 0, 0), 2, 1, .2), 2.6, '판이 끝나서 밖으로 툭 떨어지고 멈춰요', null, { loop: [2.0, 4.4], slow: .5 }], ['🔍 하나가 둘을', P(3, 1.35, V(.75, 0, 0), 0, 0, .4), 2.4, '넘어진 도미노가 앞의 두 도미노를 넘어뜨려요', null, { loop: [.6, 2.6], slow: .5 }]],
    3: [['🔍 하나가 둘을', P(6, 1, V(.5, 0, 0), 1, 0, .4), 2.4, '넘어진 도미노가 앞의 두 도미노를 넘어뜨려요', null, { loop: [.6, 2.6], slow: .5 }], ['🔍 끝까지 와르르', P(6, 1, V(.5, 0, 0), 4, 2, .3), 3.2, '큰 판은 맨 끝까지 이어져요', null, { loop: [2.0, 4.6], slow: .5 }]],
    4: bridgeSpots,
    5: [['🔍 적게 모인 원자', [-1.2, .3, 0], 2.8, '회색 알갱이가 다음 원자를 못 만나고 밖으로 새어 나가 멈춰요', null, { loop: [1.8, 4.4], slow: .5 }], ['🔍 많이 모인 원자', [1.5, .3, 0], 3.4, '알갱이가 옆 원자를 또 쳐서 끝까지 이어져요', null, { loop: [1, 5.2], slow: .5 }]],
    0: bridgeSpots,
  };
  draw.cam = { 2: [[1.0, 1], [2.8, 0], [5.0, -1]], 3: [[3.0, 1], [6.0, -1]], 4: [[2.4, 0], [5.4, 1], [8.4, -1]], 5: [[2.0, 0], [4.8, -1], [5.4, 1], [8.6, -1]], 0: [[2.4, 0], [5.4, 1], [8.4, -1]] };
  return draw;
};
