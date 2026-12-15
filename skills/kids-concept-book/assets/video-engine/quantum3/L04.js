// 양자물리 3권 4. 제어봉 — 갈래 도미노에 남색 칸막이 → 빼면 와르르 → 같은 자리에서 칸막이가 남색 막대로, 도미노가 원자로 → 막대가 알갱이를 붙잡아 하나씩 꾸준히 → 열 → 김 → 바람개비 → 전구
// 색 짝: 초록 도미노 = 초록 큰 원자 / 회색 구슬 = 회색 알갱이 / 남색 칸막이 = 남색 막대 / 나무 판 = 연보라 원자 마당 / 주황 = 따뜻한 열
LESSONS[3] = {
  scene: 'q3_rod', law: '천천히 하게 하는 막대', title: '남색 칸막이와 남색 막대',
  cam: [.1, 2.9, 4.3], tgt: [.1, .45, 0], fit: 1.2, T: 13,
  story: '지난번엔 원자가 아주 많으면 점점 빨리 많아졌지요? 너무 빨라지면 위험해요. 어떻게 천천히 하게 할까요?',
  watch: [
    ['보리가 갈래 도미노 사이에 남색 칸막이를 꽂아요. 그러면 도미노가 하나씩만 천천히 넘어져요.', 9, '🔍 「하나씩」을 누르면 도미노가 하나씩 넘어지는 순간이 천천히 되풀이돼요'],
    ['칸막이를 쏙 빼면? 하나가 앞의 둘을 넘어뜨려서, 줄마다 점점 많이 와르르 넘어져요.', 8, '🔍 「하나가 둘을」을 누르면 하나가 둘을 넘어뜨리는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 초록 도미노는 초록 원자, 남색 칸막이는 남색 막대가 돼요. 막대가 회색 알갱이를 쏙 붙잡아요.', 13, '🔍 「쏙 붙잡는 막대」를 누르면 막대가 알갱이를 붙잡는 순간이 천천히 되풀이돼요'],
    ['그래서 원자가 하나씩 꾸준히 쪼개져요. 쪼개질 때마다 주황색 따뜻한 열이 나와요.', 11, '🔍 「따뜻한 열」을 누르면 열이 모이는 순간이 천천히 되풀이돼요'],
    ['따뜻한 열로 물을 데우면 김이 나요. 김이 바람개비를 돌리고, 전구가 반짝! 너무 빨라지면 위험해서 어른들이 막대로 꼭 조절해요.', 13, '🔍 「반짝 전구」를 누르면 전구가 켜지는 순간이 천천히 되풀이돼요'],
    ['⚛️ 양자 한 조각 · 남색 막대가 회색 알갱이를 붙잡을지도 동전 던지기처럼 매번 몰라요. 막대가 많으면 붙잡을 기회가 많아서 더 천천히 이어져요.', 12.5, '🔍 「동전 던지는 곳」을 누르면 붙잡을지 지나갈지 정해지는 순간이 천천히 되풀이돼요'],
  ],
  q: '남색 칸막이를 꽂으면 도미노는 어떻게 됐나요?',
  choices: [['🐢', '하나씩 천천히!'], ['💨', '더 빨리 와르르!'], ['🧍', '다시 일어나요!']], answer: 0,
  hint: '칸막이가 옆 도미노를 막아서, 한 줄로만 차례차례 넘어졌지요?',
  q2: '남색 막대는 회색 알갱이를 어떻게 하나요?',
  choices2: [['✋', '쏙 붙잡아요!'], ['🚀', '더 멀리 던져요!'], ['🔪', '둘로 쪼개요!']], answer2: 0,
  hint2: '남색 칸막이가 도미노를 막았듯이, 남색 막대는 회색 알갱이를 쏙 붙잡아요.',
  kid: '막대가 알갱이를 붙잡아서 천천히!',
  name: { term: '제어봉', kid: '붙잡는 막대', what: '원자 마당에 꽂아서 작은 알갱이를 붙잡는 막대예요. 그래서 원자가 하나씩 천천히 쪼개지고, 발전소는 그 따뜻한 열로 전기를 만들어요.' },
  habit: '전기는 아껴 쓰고, 콘센트에는 손가락이나 물건을 넣지 않아요.',
  adult: {
    core: '제어봉: 원자로에 넣고 빼며 중성자를 흡수해 연쇄 반응의 빠르기를 조절하는 막대.',
    cond: ['중성자를 잘 흡수하는 물질(붕소, 카드뮴, 하프늄)로 만든다.', '깊이 넣으면 느려지고 빼면 빨라진다. 감속재(물 등)와 함께 k ≈ 1(임계)을 유지해 일정한 열을 낸다.', '이상이 생기면 제어봉을 한꺼번에 넣어 원자로를 멈춘다(스크램).', '양자 한 조각: 제어봉이 중성자를 흡수할지도 확률로 정해진다(흡수 단면적, 붕소-10이 특히 크다). 제어봉을 더 깊이 넣을수록 흡수될 확률이 커져 k가 줄어든다.'],
    life: '원자력 발전: 핵분열 열 → 물을 끓여 증기 → 터빈 회전 → 발전기 → 전기. 화력 발전과는 열을 만드는 방법만 다르다.',
    map: '남색 칸막이·막대 = 제어봉, 회색 구슬·알갱이 = 중성자, 초록 도미노·원자 = 우라늄-235 원자핵',
    more: '핵무기는 제어 없이 순간적으로 초임계를 만드는 것으로, 핵확산금지조약(NPT)으로 관리한다.',
  },
};

SCENES.q3_rod = (g, ctx) => {
  const GREEN = '#65a30d', LIME = '#bef264', GREY = '#94a3b8', WOOD = '#d6a76a', LILAC = '#ddd6fe', NAVY = '#334155', YEL = '#fde047', ORANGE = '#fb923c';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const G = [0, 1, 2, 3, 4, 5].map(() => { const q = new THREE.Group(); g.add(q); return q; });
  const flashG = new THREE.SphereGeometry(.12, 12, 8);
  const mkFlash = (par, c = YEL) => { const m = new THREE.Mesh(flashG, new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false })); m.visible = false; par.add(m); return m; };
  const fl = (o, t, t0, pos, s = 1) => { const a = t - t0; o.visible = a >= 0 && a < .4; if (o.visible) { o.position.copy(pos); o.scale.setScalar(s * (1 + 2.2 * a)); o.material.opacity = 1 - a / .4; } };
  const L2 = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };

  // 갈래 격자: (k, j) — k줄의 j번째. 넘어지는 방향은 +x. 하나가 앞의 둘 (k+1, j), (k+1, j+1)을 넘어뜨려요
  const ROWS = 5, SX = .5, SZ = .46, C = V(.2, 0, 0);
  const npos = (k, j, y) => V(C.x + (k - (ROWS - 1) / 2) * SZ, y, C.z + (j - k / 2) * SX);
  const NODES = []; for (let k = 0; k < ROWS; k++) for (let j = 0; j <= k; j++) NODES.push([k, j]);
  const BT = .3;
  // 칸막이 k: (k, 0)과 (k+1, 1) 사이 → 한 줄(j=0)로만 이어져요. k=4는 판 끝 바깥 자리(원자 마당에서 마지막 막대)
  const divPos = k => { const c = npos(k + 1, 1, 0); return V(c.x - SZ * .5, 0, c.z + .03); };

  // ── 도미노 판 ──
  const domG = new THREE.BoxGeometry(.1, .5, .3), slabG = new THREE.BoxGeometry(.05, .5, .26);
  function mkBoard(par) {
    const xl = npos(0, 0, 0).x - .85, xr = npos(ROWS - 1, 0, 0).x + .45, bw = ROWS * SX + .3;
    const bm = new THREE.MeshStandardMaterial({ color: WOOD, roughness: .6, transparent: true });
    const board = mesh(new THREE.BoxGeometry(xr - xl, BT, bw), bm, (xl + xr) / 2, BT / 2, C.z); par.add(board);
    const dm = new THREE.MeshStandardMaterial({ color: GREEN, roughness: .5, transparent: true });
    const list = NODES.map(([k, j]) => {
      const p = npos(k, j, BT), pv = new THREE.Group(); pv.position.set(p.x + .05, BT, p.z);
      const m = new THREE.Mesh(domG, dm); m.position.set(-.05, .25, 0); pv.add(m); par.add(pv);
      return { k, j, p, pv, last: k === ROWS - 1, fx: mkFlash(par) };
    });
    const sm = new THREE.MeshStandardMaterial({ color: NAVY, roughness: .4, transparent: true });
    const divs = [0, 1, 2, 3].map(k => { const d = new THREE.Mesh(slabG, sm); const q = divPos(k); d.position.set(q.x, BT + .25, q.z); par.add(d); return { d, q }; });
    const marble = ball(.1, GREY); par.add(marble);
    const root = list[0].p;
    return {
      board, list, divs, marble, dm, sm, bm,
      // tk(k, j): 넘어지기 시작 시각 (Infinity = 안 넘어짐), mt: 구슬이 첫 도미노에 닿는 시각
      at(t, tk, mt, fade = 1) {
        list.forEach(o => {
          const T0 = tk(o.k, o.j), u = clamp((t - T0) / .3, 0, 1);
          o.pv.rotation.z = -(o.last ? Math.PI / 2 - .03 : Math.PI / 2 - .27) * u * u;
          fl(o.fx, t, T0, V(o.p.x, BT + .35, o.p.z), .9);
          o.pv.visible = fade > .01;
        });
        dm.opacity = fade; bm.opacity = fade; board.visible = fade > .01;
        const mu = ease(seg(t, mt - .9, mt)); marble.visible = fade > .01 && t > mt - 1.2;
        marble.position.set(lerp(root.x - .8, root.x - .17, mu) - (t > mt ? .12 * ease(seg(t, mt, mt + .4)) : 0), BT + .1, root.z);
        marble.rotation.z = -mu * 8;
      },
    };
  }

  // ── 원자 마당 (판과 같은 자리) ──
  const hG = new THREE.SphereGeometry(.13, 14, 10), pG = new THREE.SphereGeometry(.065, 12, 8), heatG = new THREE.SphereGeometry(.05, 8, 6);
  const rodG = new THREE.CylinderGeometry(.055, .055, .55, 16), capG = new THREE.SphereGeometry(.07, 12, 8);
  function mkYard(par, { heatTo = null } = {}) {
    const R = 1.8;
    const disk = mesh(new THREE.CircleGeometry(R, 48), new THREE.MeshStandardMaterial({ color: LILAC, transparent: true }), C.x, .02, C.z); disk.rotation.x = -Math.PI / 2;
    const rim = mesh(new THREE.TorusGeometry(R, .04, 8, 64), new THREE.MeshStandardMaterial({ color: '#c4b5fd', transparent: true }), C.x, .03, C.z); rim.rotation.x = Math.PI / 2;
    par.add(disk, rim);
    const Y = .2;
    const atoms = NODES.map(([k, j], i) => {
      const p = npos(k, j, Y), body = critter(.17, GREEN, { squash: 1 }); body.position.copy(p); par.add(body);
      const o = { k, j, p, body, i };
      if (j === 0) {
        o.a = new THREE.Mesh(hG, mat(LIME)); o.b = new THREE.Mesh(hG, mat(LIME)); par.add(o.a, o.b);
        o.p1 = new THREE.Mesh(pG, emat(GREY, .35)); o.p2 = new THREE.Mesh(pG, emat(GREY, .35)); par.add(o.p1, o.p2);
        o.heat = [0, 1, 2].map(() => { const m = new THREE.Mesh(heatG, new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, depthWrite: false })); par.add(m); return m; });
        o.fx = mkFlash(par);
      }
      return o;
    });
    const chain = atoms.filter(o => o.j === 0);
    const rodM = new THREE.MeshStandardMaterial({ color: NAVY, roughness: .35, transparent: true });
    const rods = [0, 1, 2, 3, 4].map(k => {
      const q = divPos(k), grp = new THREE.Group(); grp.position.set(q.x, .02, q.z);
      const r = new THREE.Mesh(rodG, rodM); r.position.y = .28; const cap = new THREE.Mesh(capG, rodM); cap.position.y = .56; grp.add(r, cap); par.add(grp);
      return { grp, q: V(q.x, .3, q.z), fx: mkFlash(par, '#e0e7ff') };
    });
    const inP = new THREE.Mesh(pG, emat(GREY, .35)); inP.scale.setScalar(1.3); par.add(inP);
    return {
      disk, rim, atoms, chain, rods, inP,
      // mf: 0 → 1 (판에서 마당으로), t0: 첫 원자가 쪼개지는 시각, dt: 다음 원자까지 간격
      render(t, mf, t0, dt) {
        disk.material.opacity = mf; rim.material.opacity = mf; disk.visible = rim.visible = mf > .01;
        rodM.opacity = mf;
        rods.forEach((r, k) => {
          r.grp.visible = mf > .01; r.grp.scale.set(1, .45 + .55 * mf, 1);
          const catchT = t0 + k * dt + .85, wig = clamp(1 - Math.abs(t - catchT) / .3, 0, 1);
          r.grp.scale.x = r.grp.scale.z = 1 + .35 * wig;
          fl(r.fx, t, catchT, V(r.q.x, .45, r.q.z), .7);
        });
        const root = chain[0].p;
        inP.visible = mf > .5 && t > t0 - 1 && t < t0 + .05; inP.position.copy(root).add(V(-1.0 * (1 - ease(seg(t, t0 - 1, t0))), 0, 0));
        atoms.forEach(o => {
          const tS = o.j === 0 ? t0 + o.k * dt : Infinity, a = t - tS, split = a >= 0;
          o.body.visible = !split && mf > .01;
          if (o.body.visible) { setOpacity(o.body, mf); o.body.scale.setScalar(.3 + .7 * mf); o.body.position.set(o.p.x + .02 * Math.sin(t * 5 + o.i), o.p.y, o.p.z); wobble(o.body, t + o.i, .5); }
          if (o.j !== 0) return;
          const u = ease(a / .45);
          for (const [h, sg] of [[o.a, 1], [o.b, -1]]) {
            h.visible = split && mf > .01;
            if (h.visible) { h.position.copy(o.p).add(V(0, .05 * Math.sin(Math.PI * u), sg * .17 * u)); h.material.transparent = true; h.material.opacity = 1 - .7 * seg(a, .8, 2.2); }
          }
          // 알갱이 1: 다음 원자로 / 마지막은 마당 밖 오른쪽으로
          const nxt = o.k < ROWS - 1 ? chain[o.k + 1].p : o.p.clone().add(V(1.1, 0, .2));
          const tr = o.k < ROWS - 1 ? dt - .15 : 1.0, w1 = clamp((a - .15) / tr, 0, 1);
          o.p1.visible = split && mf > .5 && a > .1 && a < .15 + tr;
          if (o.p1.visible) { o.p1.position.copy(o.p).lerp(nxt, w1); o.p1.position.y += .15 * Math.sin(Math.PI * w1); }
          // 알갱이 2: 남색 막대로 날아가 쏙 붙잡혀요
          const rq = rods[o.k].q, w2 = clamp((a - .15) / .7, 0, 1), sh = 1 - seg(a, .85, 1.1);
          o.p2.visible = split && mf > .5 && a > .1 && sh > .01;
          if (o.p2.visible) { o.p2.position.copy(o.p).lerp(rq, w2); o.p2.position.y += .12 * Math.sin(Math.PI * w2); o.p2.scale.setScalar(sh); }
          // 따뜻한 열
          o.heat.forEach((m, q) => {
            const b = a - q * .12, life = heatTo ? 1.3 : 1.4, w = clamp(b / life, 0, 1);
            m.visible = split && mf > .5 && b > 0 && b < life;
            if (!m.visible) return;
            if (heatTo) { const dst = heatTo.clone(); m.position.copy(o.p).lerp(dst, ease(w)); m.position.y += .7 * Math.sin(Math.PI * w); m.material.opacity = 1 - .5 * w; }
            else { m.position.copy(o.p).add(V(.12 * Math.sin(q * 2.1 + w * 3), .2 + .9 * w, .12 * Math.cos(q * 2.1))); m.material.opacity = 1 - w; }
          });
          fl(o.fx, t, tS, V(o.p.x, o.p.y + .1, o.p.z), .8);
        });
      },
    };
  }

  // ── ① 칸막이를 꽂으면 하나씩 천천히 ──
  G[1].add(floor(9, 4.6, '#fde7c4'));
  const bori1 = animal('bear', '#c68642', .95); bori1.position.set(-1.35, 0, 1.6); bori1.rotation.y = Math.PI / 3; G[1].add(bori1);
  const b1 = mkBoard(G[1]);
  const lDiv1 = L2('● 남색 칸막이', .36, '#c7d2fe', -.3, 1.5, 0, G[1]), lSlow = L2('하나씩 천천히', .44, YEL, .3, 1.7, 0, G[1]);
  const T1 = 2.6, D1 = .9;
  const s1 = t => {
    b1.at(t, (k, j) => j === 0 ? T1 + k * D1 : Infinity, T1);
    b1.divs.forEach(({ d, q }, k) => { const u = ease(seg(t, .3 + k * .3, .75 + k * .3)); d.position.set(q.x, BT + .25 + 1.6 * (1 - u), q.z); d.visible = t > .3 + k * .3; });
    bori1.userData.armR.rotation.z = t > .2 && t < 1.6 ? -1.3 - .25 * Math.sin(t * 9) : -.2; waddle(bori1, t, .1);
    lDiv1.visible = t > .6 && t < 2.6 && !nm(); lSlow.visible = t > 3.4 && !nm();
  };

  // ── ② 칸막이를 빼면 점점 많이 와르르 ──
  G[2].add(floor(9, 4.6, '#fde7c4'));
  const bori2 = animal('bear', '#c68642', .95); bori2.position.set(-1.35, 0, 1.6); bori2.rotation.y = Math.PI / 3; G[2].add(bori2);
  const b2 = mkBoard(G[2]);
  const lOut = L2('칸막이를 쏙!', .4, '#c7d2fe', -.3, 1.6, 0, G[2]);
  const CNT = [1, 3, 6, 10, 15], lCnt = CNT.map((n, i) => L2(i === 4 ? '와르르 15개!' : `${n}개`, i === 4 ? .46 : .4, YEL, .4, 1.8, 0, G[2]));
  const T2 = 2.2, D2 = .45;
  const s2 = t => {
    b2.at(t, k => T2 + k * D2, T2);
    b2.divs.forEach(({ d, q }, k) => { const u = ease(seg(t, .3 + k * .12, 1.1 + k * .12)); d.position.set(q.x, BT + .25 + 1.8 * u, q.z); d.material.opacity = 1 - u; d.visible = u < .99; });
    bori2.userData.armR.rotation.z = t > .2 && t < 1.4 ? -1.4 : -.2; waddle(bori2, t, .1);
    bori2.position.y = t > 4.6 ? .14 * Math.abs(Math.sin(t * 6)) : 0;
    lOut.visible = t > .3 && t < 1.8 && !nm();
    let n = -1; for (let k = 0; k < ROWS; k++) if (t > T2 + k * D2 + .2) n = k;
    lCnt.forEach((l, i) => l.visible = i === n && !nm());
  };
  b2.sm.transparent = true;

  // ── ③ 다리: 같은 자리에서 도미노 → 원자, 칸막이 → 막대 ──
  G[3].add(floor(9, 4.6, '#fde7c4')); const fl3 = G[3].children[0];
  const b3 = mkBoard(G[3]), y3 = mkYard(G[3]);
  const key = new THREE.Group(); key.position.set(-.95, 1.5, .6); key.scale.setScalar(.85); G[3].add(key);
  const kd = box(.12, .26, .04, GREEN, -.45, .36, 0), ka = ball(.13, GREEN, .35, .36, 0), ks = box(.04, .28, .04, NAVY, -.45, -.08, 0), kr = cyl(.05, .05, .3, NAVY, .35, -.08, 0);
  const kE1 = label('=', .3, '#23324a', '#ffffffcc'), kE2 = label('=', .3, '#23324a', '#ffffffcc'); kE1.position.set(-.05, .36, 0); kE2.position.set(-.05, -.08, 0);
  key.add(kd, ka, ks, kr, kE1, kE2);
  const lMorph = L2('칸막이 → 막대', .42, '#c7d2fe', .3, 1.75, 0, G[3]), lCatch = L2('막대가 쏙!', .42, YEL, .3, 1.75, 0, G[3]);
  const s3 = t => {
    const mf = seg(t, 1.6, 3.6);
    b3.at(t, () => Infinity, 99, 1 - mf); b3.divs.forEach(({ d }) => { d.visible = mf < .99; }); b3.sm.opacity = 1 - mf; b3.marble.visible = false;
    fl3.material.transparent = true; fl3.material.opacity = 1 - mf; fl3.visible = mf < .99;
    y3.render(t, mf, 4.6, 1.6);
    key.visible = t > 2.2 && !nm();
    lMorph.visible = t > 1.2 && t < 4.2 && !nm(); lCatch.visible = t > 5.2 && t < 9 && !nm();
  };

  // ── ④ 하나씩 꾸준히, 따뜻한 열 ──
  const meter = new THREE.Group(); meter.position.set(1.95, 0, -.4); G[4].add(meter);
  const frame = box(.34, 1.4, .1, '#e2e8f0', 0, .72, 0); setOpacity(frame, .7);
  const fillM = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: ORANGE, emissiveIntensity: .35 }), fill = mesh(new THREE.BoxGeometry(.26, 1, .12), fillM, 0, .05, .02);
  meter.add(frame, fill, box(.5, .05, .3, '#94a3b8', 0, .02, 0));
  const meterTop = V(1.95, 1.5, -.4);
  const y4 = mkYard(G[4], { heatTo: meterTop });
  const lSteady = L2('하나씩 꾸준히', .42, YEL, .2, 1.8, 0, G[4]), lHeat = L2('● 따뜻한 열', .34, '#fdba74', 1.7, 1.85, -.4, G[4]);
  const T4 = 1.2, D4 = 1.7;
  const s4 = t => {
    y4.render(t, 1, T4, D4);
    let got = 0; for (let k = 0; k < ROWS; k++) got += seg(t, T4 + k * D4 + .9, T4 + k * D4 + 1.4);
    const h = .08 + .62 * (1 - Math.exp(-got * .55)) + .02 * Math.sin(t * 3);
    fill.scale.y = h * 1.3; fill.position.y = .07 + h * 1.3 / 2;
    lSteady.visible = t > 2.2 && !nm(); lHeat.visible = t > 1.6 && !nm();
  };

  // ── ⑤ 열 → 물 → 김 → 바람개비 → 전구 ──
  G[5].add(floor(9, 4.4, '#fde7c4'));
  const yd = new THREE.Group(); yd.position.set(-2.0, 0, 0); G[5].add(yd);
  const yDisk = mesh(new THREE.CircleGeometry(.7, 40), mat(LILAC), 0, .03, 0); yDisk.rotation.x = -Math.PI / 2; yd.add(yDisk);
  const yRim = mesh(new THREE.TorusGeometry(.7, .035, 8, 48), '#c4b5fd', 0, .04, 0); yRim.rotation.x = Math.PI / 2; yd.add(yRim);
  const mini = [[-.3, -.22], [.27, -.25], [0, .28]].map(([x, z]) => { const c = critter(.15, GREEN, { squash: 1 }); c.position.set(x, .18, z); yd.add(c); return c; });
  [[-.02, -.05], [.32, .18], [-.36, .22]].forEach(([x, z]) => { const r = new THREE.Mesh(rodG, mat(NAVY)); r.position.set(x, .3, z); const cp = new THREE.Mesh(capG, mat(NAVY)); cp.position.set(x, .58, z); yd.add(r, cp); });
  const miniFx = mini.map(() => mkFlash(yd));
  const pipe = rod(.06, ORANGE); stick(pipe, V(-1.3, .18, 0), V(-.98, .18, 0)); G[5].add(pipe);
  const pipeDots = [0, 1, 2].map(() => { const m = new THREE.Mesh(heatG, new THREE.MeshBasicMaterial({ color: '#fff7ed' })); G[5].add(m); return m; });
  const pot = cyl(.42, .36, .55, '#94a3b8', -.6, .28, 0); G[5].add(pot);
  const waterM = new THREE.MeshStandardMaterial({ color: '#60a5fa', roughness: .2 }), water = mesh(new THREE.CylinderGeometry(.38, .38, .04, 28), waterM, -.6, .53, 0); G[5].add(water);
  const bubbles = Array.from({ length: 6 }, () => { const b = ball(.045, '#ffffff', -.6, .5, 0); G[5].add(b); return b; });
  const puffM = () => new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, roughness: .9, depthWrite: false });
  const puffs = Array.from({ length: 7 }, () => { const p = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), puffM()); G[5].add(p); return p; });
  const PW = V(.45, 1.45, 0);
  const pole = cyl(.04, .04, 1.5, '#a16207', PW.x, .75, -.05); G[5].add(pole);
  const blades = new THREE.Group(); blades.position.set(PW.x, PW.y, .05); G[5].add(blades);
  ['#ef4444', '#3b82f6', '#22c55e', '#facc15'].forEach((c, i) => { const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 2; const bl = box(.42, .17, .02, c, .24, .05, 0); bl.rotation.x = .35; arm.add(bl); blades.add(arm); });
  blades.add(ball(.06, '#ffffff'));
  const wireM = '#64748b';
  const w1 = rod(.025, wireM); stick(w1, V(PW.x, .03, .05), V(1.45, .03, .05)); const w2 = rod(.025, wireM); stick(w2, V(1.45, .03, .05), V(1.45, .55, .05)); G[5].add(w1, w2);
  const zaps = [0, 1, 2].map(() => { const m = new THREE.Mesh(heatG, new THREE.MeshBasicMaterial({ color: YEL })); G[5].add(m); return m; });
  const lamp = cyl(.04, .04, .7, '#9ca3af', 1.45, .35, -.05); G[5].add(lamp, cyl(.13, .13, .14, '#9ca3af', 1.45, .74, -.05));
  const bulbM = new THREE.MeshStandardMaterial({ color: '#fef9c3', emissive: '#facc15', emissiveIntensity: 0, roughness: .2, transparent: true, opacity: .95 });
  const bulb = mesh(new THREE.SphereGeometry(.22, 20, 14), bulbM, 1.45, 1.0, -.05); G[5].add(bulb);
  const glow = ball(.5, tmat(YEL, .3), 1.45, 1.0, -.05); G[5].add(glow);
  const bori5 = animal('bear', '#c68642', .85); bori5.position.set(1.95, 0, 1.05); bori5.rotation.y = -Math.PI / 3; G[5].add(bori5);
  const lSteam = L2('김이 바람개비를', .38, '#ffffff', .1, 2.3, 0, G[5]), lBulb = L2('전구가 반짝!', .44, YEL, 1.45, 1.75, -.05, G[5]);
  const lYard = L2('● 남색 막대', .3, '#c7d2fe', -2.0, 1.05, 0, G[5]);
  const s5 = t => {
    // 원자 마당: 하나씩 차례로 반짝 (막대가 천천히 하게 해요)
    mini.forEach((c, i) => { wobble(c, t + i, .5); const n = Math.floor((t - .4) / 1.3), tt = .4 + n * 1.3; fl(miniFx[i], t, n >= 0 && n % 3 === i ? tt : -9, V(c.position.x, .35, c.position.z), .7); });
    pipeDots.forEach((m, i) => { const w = ((t + i * .3) % .9) / .9; m.visible = t > .8; m.position.set(lerp(-1.3, -.98, w), .26, 0); });
    const warm = seg(t, 1, 4); waterM.color.set('#60a5fa').lerp(new THREE.Color('#93c5fd'), warm);
    bubbles.forEach((b, i) => { const w = ((t * .9 + i / 6) % 1); b.visible = t > 2.6; b.position.set(-.6 + .22 * Math.sin(i * 2.3), .12 + .4 * w, .18 * Math.cos(i * 1.7)); b.scale.setScalar(.6 + .6 * w); });
    puffs.forEach((p, i) => {
      const w = ((t - 3.6 + i * (2 / 7)) % 2) / 2, on = t > 3.6 + i * (2 / 7) - 2 && t > 3.6;
      p.visible = on && w >= 0;
      if (!p.visible) return;
      const from = V(-.6, .62, 0), to = V(PW.x - .15, PW.y - .05, .12);
      p.position.copy(from).lerp(to, w); p.position.y += .35 * Math.sin(Math.PI * w);
      p.scale.setScalar(.6 + 1.1 * w); p.material.opacity = .85 * (1 - w * .7);
    });
    // 바람개비: 4.6초부터 빨라져요 (돌아간 각 = 빠르기를 더한 값)
    const u = Math.max(0, t - 4.6), ang = 5 * (u < 1.2 ? u * u / 2.4 : u - .6);
    blades.rotation.z = -ang;
    zaps.forEach((m, i) => { const w = ((t * 1.2 + i / 3) % 1); m.visible = t > 6.4; if (w < .55) { const v = w / .55; m.position.set(lerp(PW.x, 1.45, v), .06, .05); } else { const v = (w - .55) / .45; m.position.set(1.45, lerp(.06, .58, v), .05); } });
    const on = seg(t, 7.2, 8.0); bulbM.emissiveIntensity = 1.5 * on; glow.visible = on > .01; glow.material.opacity = .3 * on; glow.scale.setScalar(.7 + .3 * on + .05 * Math.sin(t * 6));
    bori5.position.y = t > 8.2 ? .14 * Math.abs(Math.sin(t * 6)) : 0; bori5.userData.armR.rotation.z = t > 8.2 ? -1.4 - .3 * Math.sin(t * 8) : -.2;
    lSteam.visible = t > 4 && t < 7.4 && !nm(); lBulb.visible = t > 8 && !nm(); lYard.visible = t < 3.8 && !nm();
  };

  // ── ⑥ ⚛️ 양자 한 조각: 붙을지 지나갈지는 동전처럼 확률 (2권 9편 금색 동전·금색 바구니) ──
  const G6 = new THREE.Group(); g.add(G6); G6.scale.setScalar(1.2); const Q6S = 1.2;
  const q6At = (() => {
    const C_GREEN = '#65a30d', C_LIME = '#bef264', C_GREY = '#94a3b8', C_LILAC = '#ddd6fe', C_RIM = '#c4b5fd', C_NAVY = '#334155', C_GOLD = '#fbbf24', C_COIN2 = '#9ca3af';
    const nm6 = () => typeof mode !== 'undefined' && mode === 'name';
    const SPEC = { t0: .6, tSum: 9.8, sumX: -.2, summary: '막대 많으면 더 많이 붙잡아요!', yards: [
      { cx: -1.45, R: .8, kind: 'rod', src: -2.0, items: [-1.45], end: -.9, out: [[0], [1], [0], [0]], label: '막대 1개' },
      { cx: 1.05, R: 1.25, kind: 'rod', src: .05, items: [.5, 1.0, 1.5], end: 2.05, out: [[1], [0, 1], [0, 0, 1], [0, 0, 0]], label: '막대 3개' }] };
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
    ['🔍 동전 던지는 곳', [q6eR.x * Q6S, .5 * Q6S, 0], 2.4, '회색 알갱이가 남색 막대 옆에서 동전을 던져요. 금색이면 붙잡히고, 회색이면 지나가요', null, { loop: [Math.max(0, q6eR.t - .9), q6eR.t + 1.3], slow: .5 }],
    ['🔍 막대 1개', [q6L.Y.cx * Q6S, .4 * Q6S, 0], 2.8, '막대가 하나뿐이면 붙잡을 기회가 적어서 알갱이가 다음 원자까지 많이 가요', null, { loop: [Math.max(0, q6eL.t - 1.0), q6eL.t + 1.3], slow: .5 }],
    ['🔍 금색 바구니', [(q6L.bx + q6R.bx) / 2 * Q6S, .3 * Q6S, (q6L.bz + q6R.bz) / 2 * Q6S], 3.8, '금색 동전(붙잡힌 알갱이)이 많은 쪽이 막대 3개 마당이에요'],
  ];
  const q6Cam = [[Math.max(0, q6eR.t - .9), 0], [q6eR.t + 1.5, -1], [q6At.SPEC.tSum - .2, 2], [q6At.SPEC.tSum + 1.8, -1]];

  const draw = (t, ph) => {
    G[1].visible = ph === 1; G[2].visible = ph === 2; G[3].visible = ph === 3 || ph === 0; G[4].visible = ph === 4; G[5].visible = ph === 5; G6.visible = ph === 6;
    if (ph === 1) s1(t); else if (ph === 2) s2(t); else if (ph === 4) s4(t); else if (ph === 5) s5(t); else if (ph === 6) q6At(t); else s3(Math.min(t, 13));
  };
  const P = (k, j, y = .4) => { const p = npos(k, j, y); return [p.x, p.y, p.z]; };
  const R = (k, y = .4) => { const q = divPos(k); return [q.x, y, q.z]; };
  const bridgeSpots = [
    ['🔍 바뀌는 칸막이', R(1, .4), 2.4, '남색 칸막이가 같은 자리에서 남색 막대로, 초록 도미노는 초록 원자로 바뀌어요', null, { loop: [1.2, 4.2], slow: .5 }],
    ['🔍 쏙 붙잡는 막대', R(0, .35), 2.2, '쪼개진 원자에서 나온 회색 알갱이 하나는 다음 원자로, 하나는 남색 막대가 쏙 붙잡아요', null, { loop: [4.4, 6.2], slow: .5 }],
  ];
  draw.spots = {
    6: q6Spots,
    1: [['🔍 칸막이', R(0, .5), 2.2, '남색 칸막이가 옆 도미노를 막아요', null, { loop: [.2, 2.2], slow: .5 }], ['🔍 하나씩', P(2, 0), 2.8, '칸막이 때문에 도미노가 한 줄로만, 하나씩 넘어져요', null, { loop: [2.4, 5.4], slow: .5 }]],
    2: [['🔍 하나가 둘을', P(1, 0), 2.4, '넘어진 도미노가 앞의 두 도미노를 넘어뜨려요', null, { loop: [1.8, 3.6], slow: .5 }], ['🔍 끝까지 와르르', P(3, 2, .3), 3.2, '칸막이가 없으면 줄마다 점점 많이 넘어져요', null, { loop: [2.6, 4.8], slow: .5 }]],
    3: bridgeSpots, 0: bridgeSpots,
    4: [['🔍 쏙 붙잡는 막대', R(1, .35), 2.2, '남색 막대가 회색 알갱이를 붙잡아서 하나씩만 이어져요', null, { loop: [2.6, 4.4], slow: .5 }], ['🔍 따뜻한 열', [1.85, .9, -.4], 2.6, '쪼개질 때마다 나온 주황 열이 꾸준히 모여요', null, { loop: [5.2, 8.0], slow: .5 }]],
    5: [['🔍 김과 바람개비', [PW.x - .2, 1.2, 0], 2.4, '물이 데워져 나온 김이 바람개비를 빙글빙글 돌려요', null, { loop: [3.6, 6.6], slow: .5 }], ['🔍 반짝 전구', [1.45, .9, -.05], 2.0, '바람개비가 돌면 전기가 줄을 타고 가서 전구가 반짝 켜져요', null, { loop: [6.4, 9.4], slow: .5 }]],
  };
  draw.cam = { 6: q6Cam, 1: [[3.0, 1], [7.4, -1]], 2: [[1.8, 0], [3.8, -1]], 3: [[1.4, 0], [4.2, -1], [4.5, 1], [6.6, -1]], 0: [[1.4, 0], [4.2, -1], [4.5, 1], [6.6, -1]], 4: [[2.6, 0], [4.6, -1], [5.4, 1], [8.4, -1]], 5: [[3.8, 0], [6.6, 1], [10, -1]] };
  return draw;
};
