// 양자물리 3권 2. 임계 질량 — 작은 갈래 판(밖으로 툭, 멈춤) → 큰 판(끝까지) → 같은 자리에서 작은 판이 원자 마당으로(알갱이가 밖으로 샘) → 적게 vs 많이 → 원자를 더 모으면 끝까지
// 색 짝: 초록 도미노 #65a30d = 초록 큰 원자 / 회색 구슬 #94a3b8 = 회색 알갱이 / 나무 판 #d6a76a = 연보라 원자 마당 #ddd6fe / 쪼개진 조각 연두 #bef264
LESSONS[1] = {
  scene: 'q3_critical', law: '얼마나 있어야 끝까지?', title: '작은 판, 큰 판, 원자 마당',
  cam: [.3, 3.1, 4.7], tgt: [.3, .3, 0], fit: 1.3, T: 13,
  story: '지난번엔 원자 하나가 쪼개지며 옆 원자를 깨웠지요? 그럼 계속 이어지려면 얼마나 있어야 할까요?',
  watch: [
    ['보리의 작은 갈래 도미노 판! 하나가 앞의 둘을 넘어뜨려요. 그런데 판이 금방 끝나서 맨 끝 도미노는 밖으로 툭! 멈췄어요.', 11, '🔍 「판 끝」을 누르면 밖으로 툭 떨어지는 순간이 천천히 되풀이돼요'],
    ['두리의 큰 판은 넘어뜨릴 도미노가 계속 있어서 끝까지 와르르 이어져요!', 11, '🔍 「하나가 둘을」을 누르면 하나가 둘을 넘어뜨리는 순간이 천천히 되풀이돼요'],
    ['작은 판이 그 자리에서 원자 마당으로 바뀌어요. 초록 도미노는 초록 원자, 회색 구슬은 회색 알갱이! 원자가 적으니 알갱이가 마당 밖으로 새서 멈춰요.', 13, '🔍 「바뀌는 도미노」를 누르면 도미노가 원자로 바뀌는 순간이 천천히 되풀이돼요'],
    ['나란히 봐요. 원자가 적은 마당은 알갱이가 밖으로 새서 멈추고, 많은 마당은 끝까지 이어져요.', 12, '🔍 「밖으로 새는 곳」을 누르면 알갱이가 마당 밖으로 나가는 순간이 천천히 되풀이돼요'],
    ['적은 마당에 초록 원자를 더 모아 볼까요? 딱 충분히 모이니 이번엔 끝까지 이어져요!', 14, '🔍 「모여드는 원자」를 누르면 원자가 날아와 모이는 순간이 천천히 되풀이돼요'],
    ['⚛️ 양자 한 조각 · 회색 알갱이가 원자에 붙을지 그냥 지나갈지는 매번 몰라요. 동전 던지기처럼요! 원자가 많을수록 붙을 기회가 많아서 끝까지 이어져요.', 13.5, '🔍 「동전 던지는 곳」을 누르면 붙을지 지나갈지 정해지는 순간이 천천히 되풀이돼요'],
  ],
  q: '작은 판 맨 끝 초록 도미노는 어떻게 됐나요?',
  choices: [['⬇️', '판 밖으로 툭!'], ['🧍', '다시 벌떡 일어나요!'], ['🛫', '옆 판으로 날아가요!']], answer: 0,
  hint: '작은 판은 금방 끝나요. 맨 끝 도미노는 넘어뜨릴 친구가 없어서 판 밖으로 떨어졌지요?',
  q2: '초록 원자가 적게 모이면 회색 알갱이는?',
  choices2: [['🚪', '밖으로 새서 멈춰요!'], ['💥', '원자를 끝까지 쪼개요!'], ['🙈', '원자 속에 숨어요!']], answer2: 0,
  hint2: '회색 알갱이가 다음 초록 원자를 못 만나면 연보라 마당 밖으로 나가 버려요. 작은 도미노 판처럼요.',
  kid: '적으면 새고, 딱 충분하면 끝까지!',
  name: { term: '임계 질량', kid: '딱 충분한 양', what: '쪼개지기가 끝까지 이어지려면 원자가 이만큼은 모여야 해요. 그 "딱 충분한 양"이에요. 적으면 알갱이가 밖으로 새서 멈춰요.' },
  habit: '간식을 나눌 때는 모두 받을 만큼 충분한지 먼저 세어 봐요.',
  adult: {
    core: '임계 질량: 연쇄 반응이 스스로 꺼지지 않고 이어지는 데 필요한 최소한의 양.',
    cond: ['덩어리가 작으면 겉면 비율이 커서 중성자가 밖으로 많이 샌다 → 반응이 꺼진다(미임계).', '같은 양이라도 공 모양으로 뭉칠수록, 밀도가 높을수록, 둘레에 중성자를 되튕기는 반사체가 있을수록 임계 질량이 작아진다.', '순도도 중요하다. 천연 우라늄은 우라늄-235가 약 0.7%뿐이라 감속재 없이 그냥 모아서는 임계가 되지 않는다.', '양자 한 조각: 중성자 하나가 원자핵에 흡수되어 분열을 일으킬지, 그냥 지나갈지는 확률로 정해진다(반응 단면적). 원자핵이 많고 촘촘할수록 흡수될 기회가 늘어 임계에 가까워진다.'],
    map: '초록 도미노·원자 = 우라늄-235 원자핵, 회색 구슬·알갱이 = 중성자, 작은 판·작은 마당 = 중성자가 많이 새는 작은 덩어리',
    more: '유효 증배 계수 k(이번 세대 중성자 수 ÷ 앞 세대): k = 1이면 임계, k < 1이면 미임계. 반사체 없는 공 기준 우라늄-235 약 52 kg(지름 약 17 cm), 플루토늄-239 약 10 kg.',
  },
};

SCENES.q3_critical = (g, ctx) => {
  const G1 = new THREE.Group(), G2 = new THREE.Group(), G3 = new THREE.Group(), G4 = new THREE.Group(), G5 = new THREE.Group();
  g.add(G1, G2, G3, G4, G5);
  const GREEN = '#65a30d', PIECE = '#bef264', GREY = '#94a3b8', WOOD = '#d6a76a', LILAC = '#ddd6fe', RIM = '#c4b5fd';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const flashM = new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, depthWrite: false }), flashG = new THREE.SphereGeometry(.1, 12, 8);
  const mkFlash = par => { const m = new THREE.Mesh(flashG, flashM.clone()); m.visible = false; par.add(m); return m; };
  const fl = (o, t, t0, pos, s = 1) => { const a = t - t0; o.visible = a >= 0 && a < .4; if (o.visible) { o.position.copy(pos); o.scale.setScalar(s * (1 + 2 * a)); o.material.opacity = 1 - a / .4; } };
  const label2 = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };

  // 갈래 격자: (k, j) k줄의 j번째. 줄은 오른쪽(+x)으로, 하나가 앞의 둘(j, j+1)을 넘어뜨려요
  const SX = .5, SZ = .46;
  const nodes = rows => { const a = []; for (let k = 0; k < rows; k++) for (let j = 0; j <= k; j++) a.push([k, j]); return a; };
  const npos = (k, j, rows, s, c) => V(c.x + (k - (rows - 1) / 2) * SZ * s, c.y, c.z + (j - k / 2) * SX * s);

  // ── 갈래 도미노 판 (edgeOff: 맨 끝 줄은 판 밖으로 툭) ──
  const domG = new THREE.BoxGeometry(.1, .5, .3);
  const mkBoard = (par, rows, s, c, { edgeOff = false, t0 = 1, dt = .45 } = {}) => {
    const domM = mat(GREEN);
    const BT = .3 * s, bw = rows * SX * s + .3, xl = c.x - (rows - 1) / 2 * SZ * s - .85 * s, xr = c.x + (rows - 1) / 2 * SZ * s + (edgeOff ? .075 : .45) * s;
    const board = box(xr - xl, BT, bw, WOOD, (xl + xr) / 2, BT / 2, c.z); board.material.transparent = true; par.add(board);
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
        o.m.visible = fade > .01; if (fade <= .01) o.fx.visible = false;
      });
      domM.transparent = fade < 1; domM.opacity = fade;
      board.material.opacity = fade; board.visible = fade > .01;
      const mu = ease(seg(t, t0 - 1, t0)); marble.visible = fade > .01;
      marble.position.set(lerp(root.x - .75 * s, root.x - .17 * s, mu) - (t > t0 ? .12 * s * ease(seg(t, t0, t0 + .4)) : 0), BT + .1 * s, root.z);
      marble.rotation.z = -mu * 8;
    } };
  };

  // ── 원자 마당: 초록 원자(도미노와 같은 색)가 회색 알갱이에 맞으면 연두 조각 둘로 쪼개지며 알갱이 둘을 내보내요 ──
  const hG = new THREE.SphereGeometry(.13, 14, 10), pG = new THREE.SphereGeometry(.065, 12, 8), pM = emat(GREY, .35);
  const mkAtoms = (par, rows, s, c, { a0 = 1, da = .7, Rd = null } = {}) => {
    const R = Rd || (rows * SX * s * .5 + .45 * s);
    const disk = mesh(new THREE.CircleGeometry(R, 48), new THREE.MeshStandardMaterial({ color: LILAC, transparent: true }), c.x, .02, c.z); disk.rotation.x = -Math.PI / 2;
    const rim = mesh(new THREE.TorusGeometry(R, .04, 8, 64), new THREE.MeshStandardMaterial({ color: RIM, transparent: true }), c.x, .03, c.z); rim.rotation.x = Math.PI / 2;
    par.add(disk, rim);
    const Y = .2 * s;
    const list = nodes(rows).map(([k, j]) => {
      const p = npos(k, j, rows, s, V(c.x, Y, c.z)), body = critter(.17 * s, GREEN, { squash: 1 }); body.position.copy(p); par.add(body);
      const a = new THREE.Mesh(hG, mat(PIECE)), b = new THREE.Mesh(hG, mat(PIECE)); a.scale.setScalar(s); b.scale.setScalar(s); par.add(a, b);
      const last = k === rows - 1;
      const outs = last ? [p.clone().add(V(.95 * s, 0, -.45 * s)), p.clone().add(V(.95 * s, 0, .45 * s))] : [npos(k + 1, j, rows, s, V(c.x, Y, c.z)), npos(k + 1, j + 1, rows, s, V(c.x, Y, c.z))];
      const ps = outs.map(() => { const m = new THREE.Mesh(pG, pM); m.scale.setScalar(s); par.add(m); return m; });
      return { k, j, p, body, a, b, outs, ps, tS: a0 + k * da, last, fx: mkFlash(par) };
    });
    const inP = new THREE.Mesh(pG, pM); inP.scale.setScalar(s * 1.3); par.add(inP);
    return { disk, rim, list, inP, R, c, a0, da, s, render(t, fade = 1) {
      const root = list[0].p;
      inP.visible = fade > .01 && t < a0 + .05; inP.position.copy(root).add(V(-1.0 * s * (1 - ease(seg(t, a0 - 1, a0))), 0, 0));
      list.forEach((o, i) => {
        const a = t - o.tS, split = a >= 0;
        o.body.visible = !split && fade > .01; if (!split) { setOpacity(o.body, fade); o.body.position.set(o.p.x + .02 * Math.sin(t * 5 + i), o.p.y, o.p.z); wobble(o.body, t + i, .5); }
        const u = ease(a / .45);
        for (const [h, sg] of [[o.a, 1], [o.b, -1]]) { h.visible = split && fade > .01; if (h.visible) { h.position.copy(o.p).add(V(sg * .17 * s * u, .05 * s * Math.sin(Math.PI * u), 0)); h.material.transparent = true; h.material.opacity = fade * (1 - .45 * seg(a, .8, 2.5)); } }
        o.ps.forEach((m, q) => { const tr = o.last ? 1.0 : da, w = clamp((a - .05) / tr, 0, 1); m.visible = split && fade > .01 && a < .05 + tr + (o.last ? 0 : .02);
          if (m.visible) { m.position.copy(o.p).lerp(o.outs[q], w); m.position.y += .15 * s * Math.sin(Math.PI * w); } });
        fl(o.fx, t, o.tS, V(o.p.x, o.p.y + .1 * s, o.p.z), .8 * s); if (fade <= .01) o.fx.visible = false;
      });
    } };
  };

  // ── ① 작은 갈래 판 (보리) ──
  G1.add(floor(9, 4.4, '#fde7c4'));
  const bori = animal('bear', '#c68642', .95); bori.position.set(-2.1, 0, .9); bori.rotation.y = Math.PI / 3; G1.add(bori);
  const C1 = V(.75, 0, 0);
  const small = mkBoard(G1, 3, 1.35, C1, { edgeOff: true, t0: 1.4, dt: .6 });
  const lTuk = label2('툭! 밖으로', .44, '#fde047', 1.85, 1.35, 0, G1), lStop = label2('금방 멈췄어요', .42, '#fde047', .3, 2.0, 0, G1);
  const smallAt = t => {
    small.at(t);
    bori.userData.armR.rotation.z = t > .3 && t < .9 ? -1.3 : t > 4.4 ? -.4 - .3 * Math.sin(t * 6) : -.2; waddle(bori, t, .1);
    lTuk.visible = t > 3.4 && !nm(); lStop.visible = t > 4.6 && !nm();
  };

  // ── ② 큰 갈래 판 (두리) ──
  G2.add(floor(9, 4.6, '#fde7c4'));
  const duri = animal('rabbit', '#f5f5f4', .95); duri.position.set(-2.3, 0, 1.0); duri.rotation.y = Math.PI / 3; G2.add(duri);
  const C2 = V(.5, 0, 0);
  const bigB = mkBoard(G2, 6, 1, C2, { t0: 1, dt: .5 });
  const lAll = label2('끝까지 와르르!', .46, '#fde047', .3, 1.9, 0, G2), lTwo = label2('하나가 둘을', .4, '#fde047', -.6, 1.4, 0, G2);
  const bigAt = t => {
    bigB.at(t); waddle(duri, t, .1); duri.position.y = t > 4 ? .14 * Math.abs(Math.sin(t * 6)) : 0;
    lTwo.visible = t > 1.2 && t < 3.2 && !nm(); lAll.visible = t > 4 && !nm();
  };

  // ── ③ 다리: 같은 자리에서 작은 판 → 작은 원자 마당 (알갱이가 밖으로 샘) ──
  G3.add(floor(9, 4.4, '#fde7c4'));
  const b3 = mkBoard(G3, 3, 1.35, C1, { edgeOff: true, t0: .9, dt: .45 });
  const a3 = mkAtoms(G3, 3, 1.35, C1, { a0: 6.0, da: .75 });
  const key = new THREE.Group(); key.position.set(-1.35, 1.0, 1.3); G3.add(key);
  key.add(box(.16, .26, .04, GREEN, -.55, .32, 0), ball(.13, GREEN, .35, .32, 0), ball(.08, GREY, -.55, -.12, 0), ball(.06, GREY, .35, -.12, 0));
  const kA = label('=', .3, '#23324a', '#ffffffcc'); kA.position.set(-.1, .32, 0); const kB = label('=', .3, '#23324a', '#ffffffcc'); kB.position.set(-.1, -.12, 0); key.add(kA, kB);
  const lAtom = label2('● 초록 원자', .3, '#bef264', -1.2, 1.62, 1.3, G3), lPar = label2('● 회색 알갱이', .3, '#e2e8f0', -1.2, .55, 1.5, G3);
  const lMorph = label2('도미노 → 원자', .44, '#fde047', .5, 1.9, 0, G3), lLeak = label2('밖으로 새요! 멈췄어요', .4, '#fde047', .7, 1.75, 0, G3);
  const bridgeAt = t => {
    const mf = seg(t, 3.0, 5.0);           // 0: 도미노, 1: 원자
    b3.at(t, 1 - mf);
    a3.disk.material.opacity = mf; a3.rim.material.opacity = mf; a3.disk.visible = a3.rim.visible = mf > 0;
    a3.render(t, mf);
    a3.list.forEach(o => { if (t < o.tS) o.body.scale.setScalar(.3 + .7 * mf); });   // 쓰러진 도미노 자리에서 원자가 쏙 솟아나요
    const kv = !nm() && t > 3.4; key.visible = kv; lAtom.visible = lPar.visible = kv;
    lMorph.visible = mf > .1 && t < 6.0 && !nm(); lLeak.visible = t > 8.6 && !nm();
  };

  // ── ④ 원자: 적게 vs 많이 ──
  const few = mkAtoms(G4, 3, .85, V(-1.5, 0, 0), { a0: 1.2, da: .7 });
  const lots = mkAtoms(G4, 6, .62, V(1.5, 0, 0), { a0: 1.2, da: .55 });
  const glow4 = ball(1.0, tmat('#fde047', .25)); glow4.position.set(1.5, .4, 0); G4.add(glow4);
  const lFew = label2('적으면 멈춰요', .38, '#c4b5fd', -1.5, 1.35, 0, G4), lMany = label2('많으면 끝까지!', .38, '#fde047', 1.5, 1.35, 0, G4);
  const lOut = label2('밖으로 새요', .3, '#e2e8f0', -.55, .75, .3, G4);
  const twoAt = t => {
    few.render(t); lots.render(t);
    const gk = seg(t, 4.6, 5.2) * (1 - seg(t, 6, 8)); glow4.visible = gk > .01; glow4.material.opacity = .25 * gk; glow4.scale.setScalar(.5 + .4 * gk);
    lFew.visible = t > 4 && !nm(); lMany.visible = t > 5 && !nm(); lOut.visible = t > 3.2 && t < 7 && !nm();
  };

  // ── ⑤ 원자를 더 모으면: 적은 마당(3줄)에 원자가 날아와 6줄이 되고, 이번엔 끝까지 ──
  const C5 = V(.4, 0, 0), S5 = .78;
  const grow = mkAtoms(G5, 6, S5, C5, { a0: 7.4, da: .55 });
  const R3 = 3 * SX * S5 * .5 + .45 * S5;
  const glow5 = ball(1.2, tmat('#fde047', .25)); glow5.position.set(C5.x, .4, C5.z); G5.add(glow5);
  const newcomers = grow.list.filter(o => o.k >= 3).map((o, i) => ({ o, tA: 1.2 + i * .28, from: V(C5.x + 2.6 + .3 * (i % 3), 1.8 + .25 * (i % 4), -1.4 + .35 * i) }));
  const lMore = label2('원자를 더 모아요', .4, '#bef264', C5.x, 1.8, 0, G5), lEnough = label2('딱 충분! 끝까지!', .46, '#fde047', C5.x, 1.8, 0, G5);
  const gatherAt = t => {
    grow.render(t);
    const gr = ease(seg(t, 1.2, 1.2 + newcomers.length * .28 + .6));
    const r = lerp(R3, grow.R, gr) / grow.R; grow.disk.scale.setScalar(r); grow.rim.scale.set(r, r, 1);
    newcomers.forEach(({ o, tA, from }) => {
      if (t >= o.tS) return;
      const u = ease(seg(t, tA, tA + .8));
      o.body.visible = t >= tA - .05; o.body.position.copy(from).lerp(o.p, u); o.body.position.y += .6 * Math.sin(Math.PI * u);
    });
    const gk = seg(t, 10.0, 10.6) * (1 - seg(t, 11.4, 13)); glow5.visible = gk > .01; glow5.material.opacity = .25 * gk; glow5.scale.setScalar(.5 + .5 * gk);
    lMore.visible = t > 1.0 && t < 5.4 && !nm(); lEnough.visible = t > 9.2 && !nm();
  };

  // ── ⑥ ⚛️ 양자 한 조각: 붙을지 지나갈지는 동전처럼 확률 (2권 9편 금색 동전·금색 바구니) ──
  const G6 = new THREE.Group(); g.add(G6); G6.scale.setScalar(1.2); const Q6S = 1.2;
  const q6At = (() => {
    const C_GREEN = '#65a30d', C_LIME = '#bef264', C_GREY = '#94a3b8', C_LILAC = '#ddd6fe', C_RIM = '#c4b5fd', C_NAVY = '#334155', C_GOLD = '#fbbf24', C_COIN2 = '#9ca3af';
    const nm6 = () => typeof mode !== 'undefined' && mode === 'name';
    const SPEC = { t0: .6, tSum: 11.2, sumX: -.2, summary: '많을수록 붙을 기회가 많아요!', yards: [
      { cx: -1.45, R: .8, kind: 'atom', items: [-1.75, -1.15], out: [[0, 0], [0, 0], [0, 1], [0, 0]], label: '적은 마당' },
      { cx: 1.05, R: 1.25, kind: 'atom', items: [.15, .6, 1.05, 1.5, 1.95], out: [[0, 0, 1], [0, 1], [0, 0, 0, 1], [1]], label: '많은 마당', deco: [[.6, .55], [1.5, .55], [.6, -.55], [1.5, -.55], [1.05, .85], [1.05, -.85]] }] };
    const V6 = 1.6, PAUSE = .5, SPIN = .38, FLY = .6;
    const coinG = new THREE.CylinderGeometry(.12, .12, .016, 24), fxG = new THREE.SphereGeometry(.12, 12, 8);
    const mkCoin = () => { const c = new THREE.Group(); const a = new THREE.Mesh(coinG, new THREE.MeshStandardMaterial({ color: C_GOLD, metalness: .3, roughness: .35, transparent: true })); a.position.y = .009; const b = new THREE.Mesh(coinG, new THREE.MeshStandardMaterial({ color: C_COIN2, roughness: .5, transparent: true })); b.position.y = -.009; c.add(a, b); c.visible = false; G6.add(c); return c; };
    const coinOp = (c, o) => c.children.forEach(m => m.material.opacity = o);
    const mkFx = c => { const m = new THREE.Mesh(fxG, new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false })); m.visible = false; G6.add(m); return m; };
    const fx = (m, t, t0, p, s = 1) => { const a = t - t0; if (a < 0 || a >= .45) return false; m.visible = true; m.position.copy(p); m.scale.setScalar(s * (1 + 2 * a)); m.material.opacity = 1 - a / .45; return true; };
    const mkAtom = (x, z) => { const m = mat(C_GREEN); const a = critter(.17, m); a.position.set(x, .2, z); G6.add(a); return { a, m }; };
    const yards = SPEC.yards.map(Y => {
      const disk = cyl(Y.R, Y.R, .04, C_LILAC, Y.cx, .02, 0); G6.add(disk);
      const rim = mesh(new THREE.TorusGeometry(Y.R, .025, 8, 48), C_RIM, Y.cx, .04, 0); rim.rotation.x = Math.PI / 2; G6.add(rim);
      const items = Y.items.map(x => Y.kind === 'rod' ? { x, rod: (() => { const r = cyl(.06, .06, .75, C_NAVY, x, .38, 0); G6.add(r); return r; })() } : Object.assign({ x }, mkAtom(x, 0)));
      const src = Y.src != null ? mkAtom(Y.src, 0) : null, end = Y.end != null ? mkAtom(Y.end, 0) : null;
      (Y.deco || []).forEach(([x, z]) => mkAtom(x, z));
      const bx = Y.cx + Y.R * .55, bz = Y.R + .4;
      const bm = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: .5, side: THREE.DoubleSide });
      const basket = mesh(new THREE.CylinderGeometry(.3, .24, .3, 24, 1, true), bm, bx, .15, bz); G6.add(basket);
      G6.add(cyl(.24, .24, .02, '#f59e0b', bx, .01, bz));
      const part = ball(.075, C_GREY); G6.add(part);
      const x0 = Y.src != null ? Y.src + .2 : Y.cx - Y.R - .15, xEnd = Y.end != null ? Y.end - .2 : Y.cx + Y.R + .25;
      let tc = SPEC.t0, gold = 0; const runs = [], events = [];
      Y.out.forEach(res => {
        const r = { ts: tc, segs: [], stop: null, endHit: null, fxEnd: null };
        let x = x0, tt = tc;
        for (let k = 0; k < res.length; k++) {
          const it = items[k], dt = (it.x - x) / V6;
          r.segs.push([tt, tt + dt, x, it.x]); tt += dt;
          events.push({ t: tt, x: it.x, gold: !!res[k], item: it, coin: mkCoin(), n: res[k] ? gold++ : -1, bx, bz, fxm: mkFx(res[k] ? '#fde047' : '#e2e8f0') });
          r.segs.push([tt, tt + PAUSE, it.x, it.x]); tt += PAUSE; x = it.x;
          if (res[k]) { r.stop = tt - PAUSE + SPIN; break; }
        }
        if (r.stop == null) { const dt = (xEnd - x) / V6; r.segs.push([tt, tt + dt, x, xEnd]); tt += dt; r.endHit = tt; r.fxEnd = mkFx('#fde047'); }
        r.done = tt + .35; runs.push(r); tc = tt + .45;
      });
      const lab = label(Y.label, .34, '#fde047'); lab.position.set(Y.cx, 1.25, 0); G6.add(lab);
      return { Y, items, src, end, part, runs, events, lab, bx, bz, gold, tEnd: tc };
    });
    const sum = label(SPEC.summary, .36, '#fde047'); sum.position.set(SPEC.sumX, 1.75, 0); G6.add(sum);
    const draw6 = t => {
      yards.forEach(Y => {
        let shown = false;
        Y.runs.forEach(r => {
          if (shown || t < r.ts || t >= r.done) return;
          const gone = (r.stop != null && t >= r.stop) || (r.endHit != null && t >= r.endHit);
          if (gone) return;
          let p = r.segs[r.segs.length - 1][3];
          for (const [a, b, xa, xb] of r.segs) if (t >= a && t < b) { p = lerp(xa, xb, (t - a) / Math.max(.001, b - a)); break; }
          Y.part.visible = true; Y.part.position.set(p, .2, 0); shown = true;
        });
        if (!shown) Y.part.visible = false;
        Y.items.forEach(it => { if (it.m) it.m.color.set(C_GREEN); if (it.rod) it.rod.rotation.z = 0; });
        Y.events.forEach(e => {
          const a = t - e.t, c = e.coin;
          if (!fx(e.fxm, t, e.t + SPIN, V(e.x, .3, 0), e.gold ? 1.3 : .6)) e.fxm.visible = false;
          if (a < 0) { c.visible = false; return; }
          const top = V(e.x, .72, 0);
          if (a < SPIN) { c.visible = true; coinOp(c, 1); c.position.copy(top); c.position.y += .12 * Math.sin(Math.PI * a / SPIN); c.rotation.set(a * 28, 0, 0); }
          else if (e.gold) {
            const f = ease(clamp((a - SPIN - .15) / FLY, 0, 1)), dest = V(e.bx, .06 + e.n * .034, e.bz);
            c.visible = true; coinOp(c, 1); c.rotation.set(0, 0, 0); c.position.copy(top).lerp(dest, f); c.position.y += .7 * Math.sin(Math.PI * f);
          } else { const o = 1 - clamp((a - SPIN - .35) / .3, 0, 1); c.visible = o > .01; coinOp(c, o); c.rotation.set(Math.PI, 0, 0); c.position.copy(top); }
          if (e.gold && a >= SPIN) {
            if (e.item.m) e.item.m.color.set(C_GREEN).lerp(new THREE.Color(C_LIME), clamp((a - SPIN) / .3, 0, 1));
            if (e.item.rod && a < SPIN + .5) e.item.rod.rotation.z = .12 * Math.sin((a - SPIN) * 30);
          }
        });
        Y.runs.forEach(r => { if (r.fxEnd && !fx(r.fxEnd, t, r.endHit, V(Y.Y.end, .3, 0), 1.3)) r.fxEnd.visible = false; });
        if (Y.end) Y.end.a.scale.setScalar(Y.runs.some(r => r.endHit != null && t >= r.endHit && t < r.endHit + .5) ? 1.18 : 1);
        if (Y.src) Y.src.a.scale.setScalar(Y.runs.some(r => t >= r.ts && t < r.ts + .3) ? 1.12 : 1);
        Y.lab.visible = t < SPEC.tSum && !nm6();
      });
      sum.visible = t >= SPEC.tSum && !nm6();
    };
    draw6.yards = yards; draw6.SPEC = SPEC; return draw6;
  })();
  const q6R = q6At.yards[1], q6L = q6At.yards[0];
  const q6eR = q6R.events.find(e => e.gold), q6eL = q6L.events.find(e => e.gold);
  const q6Spots = [
    ['🔍 동전 던지는 곳', [q6eR.x * Q6S, .5 * Q6S, 0], 2.4, '회색 알갱이가 원자 옆에서 동전을 던져요. 금색이면 붙고, 회색이면 지나가요', null, { loop: [Math.max(0, q6eR.t - .9), q6eR.t + 1.3], slow: .5 }],
    ['🔍 적은 마당', [q6L.Y.cx * Q6S, .4 * Q6S, 0], 2.8, '원자가 적으면 동전 던질 기회가 적어서 대부분 밖으로 나가요', null, { loop: [Math.max(0, q6eL.t - 1.0), q6eL.t + 1.3], slow: .5 }],
    ['🔍 금색 바구니', [(q6L.bx + q6R.bx) / 2 * Q6S, .3 * Q6S, (q6L.bz + q6R.bz) / 2 * Q6S], 3.8, '금색 동전이 많이 모인 쪽이 원자가 많은 마당이에요'],
  ];
  const q6Cam = [[Math.max(0, q6eR.t - .9), 0], [q6eR.t + 1.5, -1], [q6At.SPEC.tSum - .2, 2], [q6At.SPEC.tSum + 1.8, -1]];

  const draw = (t, ph) => {
    G1.visible = ph === 1; G2.visible = ph === 2; G3.visible = ph === 3 || ph === 0; G4.visible = ph === 4; G5.visible = ph === 5; G6.visible = ph === 6;
    if (ph === 1) smallAt(t); else if (ph === 2) bigAt(t); else if (ph === 4) twoAt(t); else if (ph === 5) gatherAt(t); else if (ph === 6) q6At(t);
    else bridgeAt(Math.min(t, 13));
  };
  const P = (rows, s, c, k, j, y = .3) => { const p = npos(k, j, rows, s, c); return [p.x, y * s, p.z]; };
  const bridgeSpots = [
    ['🔍 바뀌는 도미노', P(3, 1.35, C1, 1, 0, .4), 3.0, '초록 도미노가 같은 자리에서 초록 원자로 바뀌어요', null, { loop: [2.6, 5.4], slow: .5 }],
    ['🔍 밖으로 새는 곳', P(3, 1.35, C1, 2, 1, .2), 3.0, '맨 끝 원자의 회색 알갱이는 만날 원자가 없어서 마당 밖으로 나가요', null, { loop: [7.4, 9.8], slow: .5 }],
  ];
  draw.spots = {
    6: q6Spots,
    1: [['🔍 판 끝', P(3, 1.35, C1, 2, 1, .2), 3.2, '판이 끝나서 밖으로 툭 떨어지고 멈춰요', null, { loop: [2.4, 4.8], slow: .5 }], ['🔍 하나가 둘을', P(3, 1.35, C1, 0, 0, .4), 2.4, '넘어진 도미노가 앞의 두 도미노를 넘어뜨려요', null, { loop: [.6, 2.8], slow: .5 }]],
    2: [['🔍 하나가 둘을', P(6, 1, C2, 1, 0, .4), 2.4, '넘어진 도미노가 앞의 두 도미노를 넘어뜨려요', null, { loop: [.6, 2.6], slow: .5 }], ['🔍 끝까지 와르르', P(6, 1, C2, 4, 2, .3), 3.2, '큰 판은 넘어뜨릴 도미노가 계속 있어서 맨 끝까지 이어져요', null, { loop: [2.0, 4.6], slow: .5 }]],
    3: bridgeSpots,
    4: [['🔍 밖으로 새는 곳', [-1.2, .3, 0], 2.8, '회색 알갱이가 다음 원자를 못 만나고 밖으로 새어 나가 멈춰요', null, { loop: [1.8, 4.4], slow: .5 }], ['🔍 많이 모인 원자', [1.5, .3, 0], 3.4, '알갱이가 옆 원자를 또 쳐서 끝까지 이어져요', null, { loop: [1, 5.2], slow: .5 }]],
    5: [['🔍 모여드는 원자', P(6, S5, C5, 4, 2, .3), 3.4, '초록 원자가 날아와 마당이 커져요', null, { loop: [1.0, 4.4], slow: .5 }], ['🔍 끝까지 이어지는 곳', P(6, S5, C5, 4, 2, .3), 3.4, '딱 충분히 모이니 알갱이가 계속 옆 원자를 만나요', null, { loop: [8.4, 10.6], slow: .5 }]],
    0: bridgeSpots,
  };
  draw.cam = { 6: q6Cam,
    1: [[2.4, 0], [5.4, -1]],
    2: [[1.0, 0], [3.0, 1], [6.0, -1]],
    3: [[2.4, 0], [5.6, -1], [7.2, 1], [10.2, -1]],
    4: [[2.0, 0], [4.8, -1], [5.4, 1], [8.6, -1]],
    5: [[1.2, 0], [4.6, -1], [8.2, 1], [11.4, -1]],
    0: [[2.4, 0], [5.6, -1], [7.2, 1], [10.2, -1]],
  };
  return draw;
};
