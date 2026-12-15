// 양자물리 3권 9. 백색 왜성 — 놀이방 칸칸이 상자(한 칸에 한 친구) → 양쪽에서 꾹 밀어도 꽉 차면 더는 못 눌려요 → 같은 자리에서 친구가 하늘색 전자로, 상자가 늙은 해로: 해가 쭈그러들다 전자가 꽉 차서 멈춰요 → 지구만 한 하얀 별 → 아주 무거운 별은 못 버텨 블랙홀로
// 색 짝: 친구 = 하늘색 전자(#38bdf8) / 주황 칸(#f59e0b) = 전자 한 자리(2권 4편 주황 의자) / 분홍 미는 판·보라 화살표 = 별을 쭈그러뜨리는 힘 / 하얀 별 #f8fafc / 블랙홀 #111827 + 주황 고리
LESSONS[8] = {
  scene: 'q3_whiteDwarf', law: '해는 왜 블랙홀이 안 될까', title: '칸칸이 상자와 하얀 별',
  cam: [0, 1.6, 6.6], tgt: [0, 1.45, 0], fit: 1.25, T: 13,
  story: "지난번엔 빨간 고리 안에서는 빛도 못 나왔지요? 그런데 해는 왜 블랙홀이 안 될까요? 2권의 '한 자리에 하나씩'이 답이에요!",
  watch: [
    ['보리네 놀이방 칸칸이 상자! 친구들이 한 칸에 하나씩 쏙. 나비가 찬 칸에 들어가려다 콩!', 10, '🔍 「콩! 찬 칸」을 누르면 나비가 튕겨 나오는 순간이 천천히 되풀이돼요'],
    ['보리와 두리가 양쪽에서 꾹 밀어요. 칸이 다 차니까 아무리 밀어도 더는 안 들어가요!', 11, '🔍 「꽉 찬 칸」을 누르면 밀어도 멈춰 있는 순간이 천천히 되풀이돼요'],
    ['같은 자리에서 바뀌어요! 친구는 하늘색 전자, 상자는 늙은 해예요. 해가 꾹 쭈그러들다가 전자가 꽉 차서 멈춰요.', 13, '🔍 「멈추는 별」을 누르면 쭈그러들다 멈추는 순간이 천천히 되풀이돼요'],
    ['멈춘 별은 지구만큼 작고 하얗게 빛나요. 우리 해도 아주아주 오랜 뒤에 이렇게 돼요.', 12, '🔍 「하얀 별 속」을 누르면 꽉 찬 전자가 천천히 보여요'],
    ['해보다 훨씬 무거운 별은 전자도 못 버텨요. 계속 쭈그러들어 블랙홀이 돼요.', 12, '🔍 「못 버티는 별」을 누르면 쭈그러드는 순간이 천천히 되풀이돼요'],
  ],
  q: '칸칸이 상자가 꽉 차면 어떻게 됐나요?',
  choices: [['🛑', '더는 못 눌려요!'], ['🙌', '친구가 또 들어가요!'], ['💨', '상자가 사라져요!']], answer: 0,
  hint: '보리와 두리가 아무리 밀어도, 칸이 다 차니까 멈췄지요?',
  q2: '하얀 별 속 하늘색 전자는 어떻게 버텼나요?',
  choices2: [['🪑', '한 자리에 하나씩!'], ['🤝', '모두 한곳에 모여서!'], ['✨', '빛을 뿅 내놓아서!']], answer2: 0,
  hint2: '주황 칸마다 하늘색 전자가 하나씩 꽉 차서, 별이 더는 쭈그러들지 못했지요?',
  kid: '전자가 한 자리에 하나씩이라서!',
  name: { term: '백색 왜성', kid: '꽉 찬 하얀 별', what: '연료를 다 쓴 별이 꾹 쭈그러들다가, 속의 전자들이 한 자리에 하나씩이라 더는 못 눌려서 멈춘 작고 하얀 별이에요.' },
  habit: '놀이 상자 한 칸에는 한 친구만 들어가요. 억지로 밀면 다칠 수 있어요!',
  adult: {
    core: '백색 왜성: 연료를 다 쓴 별의 중심이, 전자들이 같은 자리에 둘 들어가지 못해 생기는 버티는 힘(전자 축퇴압, 파울리 배타 원리)으로 쭈그러듦을 멈춘 지구만 한 별.',
    cond: [
      '중심 질량이 해의 약 1.4배(찬드라세카르 한계)를 넘으면 전자도 버티지 못한다 → 중성자가 버티는 중성자별이 되고, 더 무거우면 블랙홀이 된다.',
      '해도 약 50억 년 뒤 적색 거성을 거쳐 바깥 껍질을 날려 보내고 백색 왜성이 된다.',
      '"한 칸에 한 친구"는 비유다. 실제로 전자는 스핀(↑↓) 덕분에 한 에너지 자리에 둘까지 들어간다(4권 6편).',
    ],
    life: '밤하늘에서 가장 밝은 별 시리우스의 짝별 시리우스 B가 백색 왜성이다. 이런 별의 물질은 한 찻숟가락이 수 톤이나 나간다.',
    map: '친구 = 전자, 주황 칸 = 전자가 들어갈 수 있는 자리(양자 상태), 분홍 미는 판·보라 화살표 = 별을 쭈그러뜨리는 중력, 칸칸이 상자 = 늙은 별의 중심',
    more: '밀도는 1 cm³에 약 1톤(약 10^6 g/cm³)이다. 새로 핵융합을 하지 않아 남은 열로 빛나다가 아주 오랜 시간에 걸쳐 식는다.',
  },
};

SCENES.q3_whiteDwarf = (g, ctx) => {
  const SKY = new THREE.Color(BOOK.sceneBg), SPACE = new THREE.Color('#0b1026'), BGC = new THREE.Color();
  const ORG = '#f59e0b', ELEC = '#38bdf8', YEL = '#fde047', PUR = '#8b5cf6', PINK = '#f9a8d4', WARM = '#fdba74', WHITE = '#f8fafc', HOLE = '#111827', RING = '#fb923c';
  const nm = () => typeof mode !== 'undefined' && mode === 'name';
  const G = [0, 1, 2, 3, 4, 5].map(() => { const q = new THREE.Group(); g.add(q); return q; });
  const L2 = (txt, sz, col, x, y, z, par) => { const l = label(txt, sz, col); l.position.set(x, y, z); par.add(l); return l; };
  const sky = starField(500, 26); sky.material.transparent = true; g.add(sky);
  const bgSet = k => { BGC.copy(SKY).lerp(SPACE, k); ctx.bg(BGC); sky.material.opacity = k; sky.visible = k > .01; };
  const BASE = .95, TIGHT = .62, CY = 1.45;

  // ── 칸칸이 상자: 3×3 주황 칸, 칸마다 친구(동물) 또는 하늘색 전자 ──
  const barH = new THREE.BoxGeometry(1, .05, .12), barV = new THREE.BoxGeometry(.05, 1, .12), backG = new THREE.BoxGeometry(1, 1, .06);
  const KINDS = [['bear', '#c68642'], ['rabbit', '#f5f5f4'], ['pig', '#f9a8d4'], ['dog', '#e7c08a'], ['cat', '#fdba74'], ['rabbit', '#f5f5f4'], ['pig', '#f9a8d4'], ['dog', '#e7c08a'], ['bear', '#c68642']];
  function mkShelf(par, { friends = true, elecs = true, back = true } = {}) {
    const grp = new THREE.Group(); par.add(grp);
    const fm = new THREE.MeshStandardMaterial({ color: ORG, roughness: .5, transparent: true });
    const bm = new THREE.MeshStandardMaterial({ color: '#fff7ed', roughness: .9, transparent: true });
    const backM = back ? new THREE.Mesh(backG, bm) : null; if (backM) { backM.position.z = -.12; grp.add(backM); }
    const cells = [];
    for (let i = 0; i < 9; i++) {
      const fr = new THREE.Group(), t1 = new THREE.Mesh(barH, fm), b1 = new THREE.Mesh(barH, fm), l1 = new THREE.Mesh(barV, fm), r1 = new THREE.Mesh(barV, fm);
      fr.add(t1, b1, l1, r1); grp.add(fr);
      const an = friends ? animal(KINDS[i][0], KINDS[i][1], .42) : null; if (an) grp.add(an);
      const el = elecs ? critter(.2, ELEC, { squash: 1 }) : null; if (el) grp.add(el);
      cells.push({ fr, t1, b1, l1, r1, an, el });
    }
    const S = {
      grp, cells, sx: BASE, sy: BASE,
      pos(i, sx = S.sx, sy = S.sy) { const r = Math.floor(i / 3), c = i % 3; return [(c - 1) * sx, (1 - r) * sy]; },
      set(sx, sy, { fOp = 1, eOp = 0, frOp = 1, bOp = 1 } = {}) {
        S.sx = sx; S.sy = sy; fm.opacity = frOp; bm.opacity = bOp;
        if (backM) { backM.scale.set(3 * sx + .1, 3 * sy + .1, 1); backM.visible = bOp > .01; }
        cells.forEach((c, i) => {
          const [x, y] = S.pos(i);
          c.fr.position.set(x, y, 0); c.fr.scale.set(1, 1, 1); c.fr.visible = frOp > .01;
          c.t1.position.set(0, sy / 2, 0); c.t1.scale.x = sx; c.b1.position.set(0, -sy / 2, 0); c.b1.scale.x = sx;
          c.l1.position.set(-sx / 2, 0, 0); c.l1.scale.y = sy; c.r1.position.set(sx / 2, 0, 0); c.r1.scale.y = sy;
          if (c.an) { c.an.position.set(x, y - .25, 0); c.an.scale.set(1, 1, 1); c.an.visible = fOp > .01; if (c.an.visible) setOpacity(c.an, fOp); }
          if (c.el) { c.el.position.set(x, y, 0); c.el.visible = eOp > .01; if (c.el.visible) setOpacity(c.el, eOp); }
        });
      },
    };
    S.set(BASE, BASE); return S;
  }
  // ── 안으로 꾹 미는 보라 화살표 둘레 ──
  function mkArrows(par, n, len, w = .06) {
    const arr = Array.from({ length: n }, () => { const a = arrow(len, PUR, w); par.add(a); return a; });
    return {
      set(cx, cy, R, vis, t, k = 1) {
        arr.forEach((a, i) => {
          a.visible = vis; if (!vis) return;
          const ang = i / n * Math.PI * 2 + Math.PI / n, off = R + len * k + .1 + .06 * Math.sin(t * 6 + i);
          a.position.set(cx + off * Math.cos(ang), cy + off * Math.sin(ang), .3); a.rotation.z = Math.atan2(-Math.cos(ang), Math.sin(ang)); a.scale.setScalar(k);
        });
      },
    };
  }
  // ── 별: 반투명 공 + 테두리 (늙은 해 → 하얀 별 → 검은 구멍) ──
  const starG = new THREE.SphereGeometry(1, 32, 20), outG = new THREE.TorusGeometry(1, .03, 8, 72);
  function mkStar(par) {
    const m = new THREE.MeshStandardMaterial({ color: WARM, emissive: WARM, emissiveIntensity: .5, transparent: true, opacity: .25, depthWrite: false });
    const s = new THREE.Mesh(starG, m); s.renderOrder = -1;
    const om = new THREE.MeshBasicMaterial({ color: WARM, transparent: true }), o = new THREE.Mesh(outG, om);
    par.add(s, o);
    const cW = new THREE.Color(WARM), cWh = new THREE.Color(WHITE), cH = new THREE.Color(HOLE);
    return {
      s, o,
      set(x, y, R, op, white = 0, dark = 0, fill = .25) {
        s.visible = o.visible = op > .01; s.position.set(x, y, 0); o.position.set(x, y, 0); s.scale.setScalar(R); o.scale.setScalar(R);
        m.color.copy(cW).lerp(cWh, white).lerp(cH, dark); m.emissive.copy(m.color); m.emissiveIntensity = (.9 + .3 * white) * (1 - dark);
        m.opacity = lerp(fill, .97, dark) * op; om.color.copy(m.color); om.opacity = op;
      },
    };
  }
  const flashM = emat(YEL, 1); flashM.transparent = true;
  const mkFlash = par => { const f = new THREE.Mesh(new THREE.SphereGeometry(.18, 14, 10), flashM); par.add(f); return f; };
  const flashAt = (f, t, t0, x, y, z = .3) => { const u = (t - t0) / .4; f.visible = u > 0 && u < 1; if (f.visible) { f.position.set(x, y, z); f.scale.setScalar(.5 + 1.6 * u); flashM.opacity = 1 - u; } };

  // ══ ① 칸칸이 상자, 한 칸에 한 친구 ══
  const g1 = G[1];
  g1.add(floor(10, 5, '#fde7c4'));
  const sh1 = mkShelf(g1, { elecs: false }); sh1.grp.position.y = CY;
  const bori1 = animal('bear', '#c68642', .9); bori1.position.set(-2.45, 0, .7); bori1.rotation.y = .5; g1.add(bori1);
  const nabi = animal('cat', '#fbbf24', .42); g1.add(nabi);
  const fl1 = mkFlash(g1);
  const l1a = L2('한 칸에 한 친구!', .42, YEL, 0, 3.25, 0, g1), l1b = L2('콩!', .44, YEL, .7, 2.35, .3, g1);
  const s1 = t => {
    sh1.set(BASE, BASE);
    sh1.cells.forEach((c, i) => {
      const tl = .5 + i * .5, [, y] = sh1.pos(i);
      if (t < tl - .45) { c.an.visible = false; return; }
      const k = ease((t - (tl - .45)) / .45);
      c.an.position.y = lerp(y - .25 + 1.7, y - .25, k) + (t > tl && t < tl + .3 ? .07 * Math.sin((t - tl) / .3 * Math.PI) : 0);
    });
    const mid = sh1.cells[4].an; if (t > 7 && t < 7.6) mid.scale.set(1.08, .9, 1);
    // 나비: 찬 가운데 칸으로 폴짝 → 콩! → 튕겨 나와요
    nabi.rotation.y = -Math.PI / 2;
    if (t < 6) nabi.position.set(2.8, 0, .3);
    else if (t < 7) { const k = (t - 6); nabi.position.set(lerp(2.8, .45, k), lerp(0, CY - .1, k) + 1.0 * Math.sin(Math.PI * k), .3); }
    else if (t < 7.9) { const k = (t - 7) / .9; nabi.position.set(lerp(.45, 2.5, k), lerp(CY - .1, 0, k) + .6 * Math.sin(Math.PI * k), .3); }
    else { nabi.position.set(2.5, 0, .3); nabi.rotation.y = -Math.PI / 2 + .35 * Math.sin(t * 9); }
    flashAt(fl1, t, 7, .3, CY + .15);
    bori1.userData.armR.rotation.z = -1.2 - .4 * Math.sin(t * 5); waddle(bori1, t, .3);
    l1a.visible = t > 8.1 && !nm(); l1b.visible = t > 7 && t < 8 && !nm();
  };

  // ══ ② 양쪽에서 꾹! 그래도 꽉 차면 더는 안 돼요 ══
  const g2 = G[2];
  g2.add(floor(10, 5, '#fde7c4'));
  const sh2 = mkShelf(g2, { elecs: false }); sh2.grp.position.y = CY;
  const bL = box(.18, 3.0, .5, PINK), bR = box(.18, 3.0, .5, PINK); g2.add(bL, bR);
  const bori2 = animal('bear', '#c68642', .8), duri2 = animal('rabbit', '#f5f5f4', .8); g2.add(bori2, duri2);
  const aL = arrow(.7, PUR, .07), aR = arrow(.7, PUR, .07); aL.rotation.z = Math.PI / 2; aR.rotation.z = -Math.PI / 2; g2.add(aL, aR);
  const l2a = L2('꾹 꾹!', .44, YEL, 0, 3.35, 0, g2), l2b = L2('꽉 찼어요! 더는 안 돼요', .42, YEL, 0, 3.35, 0, g2);
  const s2 = t => {
    const sx = lerp(BASE, TIGHT, seg(t, 1.5, 5)), stuck = t > 5 && t < 8.6, sh = stuck ? .035 * Math.abs(Math.sin(t * 22)) : 0;
    sh2.set(sx, BASE);
    sh2.cells.forEach((c, i) => { if (t > 4.4 && t < 8.6) c.an.scale.set(1 - .07 * Math.abs(Math.sin(t * 8 + i)), 1, 1); });
    const bx = 1.5 * sx + .13 - sh;
    bL.position.set(-bx, CY, 0); bR.position.set(bx, CY, 0);
    bori2.position.set(-bx - .42, 0, 0); bori2.rotation.y = Math.PI / 2; duri2.position.set(bx + .42, 0, 0); duri2.rotation.y = -Math.PI / 2;
    for (const a of [bori2, duri2]) { a.userData.armL.rotation.x = a.userData.armR.rotation.x = t > 1 && t < 9 ? -1.35 : 0; }
    const pv = t > 1 && t < 9;
    aL.visible = aR.visible = pv; aL.position.set(-bx - 1.1, 3.0, 0); aR.position.set(bx + 1.1, 3.0, 0); aL.scale.setScalar(pulse(t)); aR.scale.setScalar(pulse(t));
    l2a.visible = t > 1.5 && t < 5 && !nm(); l2b.visible = t > 5.2 && !nm();
  };

  // ══ ③ 바뀌는 장면: 친구 → 하늘색 전자, 상자 → 늙은 해. 쭈그러들다 꽉 차서 멈춰요 → 하얀 별 ══
  const g3 = G[3];
  const fl3floor = floor(10, 5, '#fde7c4'); fl3floor.material.transparent = true; g3.add(fl3floor);
  const sh3 = mkShelf(g3); sh3.grp.position.y = CY;
  const bL3 = box(.18, 3.0, .5, PINK), bR3 = box(.18, 3.0, .5, PINK); bL3.material.transparent = bR3.material.transparent = true; g3.add(bL3, bR3);
  const star3 = mkStar(g3), arr3 = mkArrows(g3, 8, .55), fl3 = mkFlash(g3);
  const l3a = L2('● 친구 = 하늘색 전자', .38, ELEC, 0, 4.15, 0, g3), l3b = L2('● 주황 칸 = 한 자리', .36, ORG, 0, -.35, .4, g3);
  const l3c = L2('꾹 쭈그러들어요', .42, YEL, 0, 4.15, 0, g3), l3d = L2('꽉 차서 멈춰요!', .44, YEL, 0, 4.15, 0, g3), l3e = L2('작고 하얀 별!', .44, WHITE, 0, 4.15, 0, g3);
  const s3 = t => {
    const kF = seg(t, 1.2, 3.6), kS = seg(t, 4.6, 8), white = seg(t, 8.6, 10.4);
    bgSet(kF);
    fl3floor.material.opacity = 1 - kF; fl3floor.visible = kF < .99;
    let s = lerp(BASE, TIGHT, kS); if (t > 8 && t < 9.4) s -= .012 * Math.abs(Math.sin(t * 25));
    sh3.set(s, s, { fOp: 1 - kF, eOp: kF, frOp: 1, bOp: 1 - kF });
    sh3.cells.forEach((c, i) => wobble(c.el, t + i, t > 7.6 && t < 9.4 ? 1.6 : .5));
    const bop = 1 - seg(t, .6, 2.2), bx = 1.5 * BASE + .13;
    bL3.material.opacity = bR3.material.opacity = bop; bL3.visible = bR3.visible = bop > .01; bL3.position.set(-bx, CY, 0); bR3.position.set(bx, CY, 0);
    const R = lerp(2.4, 1.18, kS);
    star3.set(0, CY, R, seg(t, 2.4, 4), white, 0, lerp(.55, .6, white));
    arr3.set(0, CY, R, t > 3.8, t, 1 - .5 * white);
    flashAt(fl3, t, 8, 0, CY, .5);
    const N = nm();
    l3a.visible = l3b.visible = t > 1.5 && t < 4.5 && !N; l3c.visible = t > 4.6 && t < 8 && !N; l3d.visible = t > 8.1 && t < 10.4 && !N; l3e.visible = t > 10.5 && !N;
  };

  // ══ ④ 지구만 한 하얀 별, 속은 꽉 찬 전자. 우리 해도 오랜 뒤에 ══
  const g4 = G[4], XW = -1.1, XE = 1.1, Y4 = 1.25;
  const wd4 = mkStar(g4);
  const in4 = mkShelf(g4, { friends: false, back: false }); in4.grp.position.set(XW, Y4, 0); in4.grp.scale.setScalar(.3);
  const earth = new THREE.Group(); earth.add(ball(.5, '#3b82f6'));
  [[.3, .25, .3], [-.2, -.1, .42], [.05, .38, .1]].forEach(([x, y, z]) => { const p = ball(.17, '#22c55e', x, y, z); p.scale.set(1, .7, .6); p.lookAt(0, 0, 0); earth.add(p); });
  earth.position.set(XE, Y4, 0); g4.add(earth);
  const sun4 = critter(.45, emat('#fbbf24', .5), { squash: 1 }); sun4.position.set(1.3, Y4 + .1, 0); g4.add(sun4);
  const ar4 = arrow(.9, YEL, .07); ar4.rotation.z = -Math.PI / 2; g4.add(ar4);
  const l4a = L2('● 작고 하얀 별', .38, WHITE, XW, 2.25, 0, g4), l4b = L2('● 지구', .38, '#93c5fd', XE, 2.25, 0, g4);
  const l4c = L2('속은 꽉 찬 전자', .4, ELEC, XW, 2.3, 0, g4), l4d = L2('우리 해도 오랜 뒤에', .4, YEL, 0, 2.75, 0, g4);
  const s4 = t => {
    const open = seg(t, 5, 6.2) * (1 - seg(t, 8, 8.6));
    wd4.set(XW, Y4, .5, 1, 1, 0, lerp(.95, .22, open));
    in4.set(TIGHT, TIGHT, { fOp: 0, eOp: open, frOp: open, bOp: 0 }); in4.cells.forEach((c, i) => wobble(c.el, t + i, 1));
    const eOp = 1 - seg(t, 7.8, 8.6); earth.visible = eOp > .01; setOpacity(earth, eOp); earth.rotation.y = t * .6;
    const sOp = seg(t, 8.4, 9.2); sun4.visible = sOp > .01; setOpacity(sun4, sOp); wobble(sun4, t, .6);
    ar4.visible = t > 9.2; ar4.position.set(.65, Y4 + .1, .3); ar4.scale.setScalar(pulse(t));
    const N = nm();
    l4a.visible = l4b.visible = t > .4 && t < 5 && !N; l4c.visible = t > 5.2 && t < 8 && !N; l4d.visible = t > 9 && !N;
  };

  // ══ ⑤ 해만 한 무게는 버텨요 / 아주 무거운 별은 못 버텨서 블랙홀로 ══
  const g5 = G[5], XL5 = -1.35, XR5 = 1.35, Y5 = 1.25, SC = .3;
  const wdL = mkStar(g5), inL = mkShelf(g5, { friends: false, back: false }); inL.grp.position.set(XL5, Y5, 0); inL.grp.scale.setScalar(SC);
  const arrL = mkArrows(g5, 6, .32, .045);
  const stR = mkStar(g5), inR = mkShelf(g5, { friends: false, back: false }); inR.grp.position.set(XR5, Y5, 0);
  const arrR = mkArrows(g5, 8, .45, .06);
  const ringR = new THREE.Mesh(new THREE.TorusGeometry(1, .14, 10, 48), new THREE.MeshStandardMaterial({ color: RING, emissive: RING, emissiveIntensity: .9, transparent: true, depthWrite: false })); g5.add(ringR);
  const l5a = L2('버텨요!', .4, WHITE, XL5, 2.3, 0, g5), l5b = L2('아주 무거운 별', .38, WARM, XR5, 2.45, 0, g5), l5c = L2('못 버텨요!', .42, YEL, XR5, 2.45, 0, g5), l5d = L2('블랙홀이 돼요', .42, RING, XR5, 2.45, 0, g5);
  const s5 = t => {
    wdL.set(XL5, Y5, .55, 1, 1, 0, .35);
    inL.set(TIGHT, TIGHT, { fOp: 0, eOp: 1, frOp: 1, bOp: 0 }); inL.cells.forEach((c, i) => wobble(c.el, t + i, .6));
    arrL.set(XL5, Y5, .55, true, t, 1);
    const k1 = seg(t, .8, 4), k3 = seg(t, 5.6, 8.4), shake = t > 4 && t < 5.6 ? .025 * Math.sin(t * 30) : 0;
    const R = t < 5.6 ? lerp(.95, .55, k1) : lerp(.55, .16, k3);
    stR.set(XR5 + shake, Y5, R, 1, seg(t, 3, 4.6) * (1 - k3 * 0), seg(t, 6.2, 8.4), .3);
    const sp = lerp(BASE, TIGHT, k1), pop = seg(t, 5.4, 6.2);
    inR.grp.position.x = XR5 + shake; inR.grp.scale.setScalar(SC * lerp(1, .15, seg(t, 5.6, 8.2)));
    inR.set(sp, sp, { fOp: 0, eOp: 1 - seg(t, 7, 8.4), frOp: 1 - pop, bOp: 0 });
    inR.cells.forEach((c, i) => { wobble(c.el, t + i, t > 4 && t < 5.6 ? 1.8 : .6); c.fr.position.multiplyScalar(1 + .8 * pop); });
    arrR.set(XR5, Y5, R, t < 9, t, 1 + .6 * seg(t, 4, 5.6));
    const rk = seg(t, 8.2, 9.2); ringR.visible = rk > .01; ringR.material.opacity = .85 * rk; ringR.position.set(XR5, Y5, 0); ringR.scale.setScalar(.32 + .02 * Math.sin(t * 4));
    const N = nm();
    l5a.visible = !N; l5b.visible = t < 5.4 && !N; l5c.visible = t >= 5.4 && t < 8.3 && !N; l5d.visible = t >= 8.3 && !N;
  };

  const draw = (t, ph) => {
    G.forEach((q, i) => q.visible = i === ph || (ph === 0 && i === 3));
    if (ph === 1) { bgSet(0); s1(t); } else if (ph === 2) { bgSet(0); s2(t); } else if (ph === 4) { bgSet(1); s4(t); } else if (ph === 5) { bgSet(1); s5(t); } else s3(t);
  };
  const bridgeSpots = [
    ['🔍 바뀌는 친구', [0, CY, 0], 2.6, '칸 속 친구가 같은 자리에서 하늘색 전자로 바뀌어요', null, { loop: [.8, 4.2], slow: .5 }],
    ['🔍 멈추는 별', [0, CY, 0], 5.2, '해가 쭈그러들다가 전자가 꽉 차서 멈추고 하얗게 빛나요', null, { loop: [4.4, 10.8], slow: .5 }],
  ];
  draw.spots = {
    1: [['🔍 쏙 들어가는 친구', [0, CY + .3, 0], 3.4, '친구들이 한 칸에 하나씩 쏙쏙 들어가요', null, { loop: [.3, 3.4], slow: .5 }],
        ['🔍 콩! 찬 칸', [.2, CY, 0], 2.4, '나비가 찬 칸에 들어가려다 콩! 튕겨 나와요', null, { loop: [6, 8.2], slow: .5 }]],
    2: [['🔍 꽉 찬 칸', [0, CY, 0], 2.5, '칸이 다 차니까 아무리 밀어도 더는 안 들어가요', null, { loop: [4.4, 8.4], slow: .5 }],
        ['🔍 꾹 미는 판', [-1.4, CY, 0], 3, '보리와 두리가 양쪽에서 꾹 밀어요', null, { loop: [1.2, 5.2], slow: .5 }]],
    3: bridgeSpots, 0: bridgeSpots,
    4: [['🔍 하얀 별 속', [XW, Y4 + .3, 0], 2.5, '작고 하얀 별 속에는 하늘색 전자가 칸마다 꽉 차 있어요', null, { loop: [5, 8.2], slow: .5 }],
        ['🔍 지구와 하얀 별', [0, Y4, 0], 3.6, '하얀 별은 지구만큼 작아요', null, { loop: [.4, 4.6], slow: .5 }]],
    5: [['🔍 버티는 별', [XL5, Y5 + .3, 0], 2.9, '해만 한 무게는 전자가 꽉 차서 버텨요', null, { loop: [.5, 4.5], slow: .5 }],
        ['🔍 못 버티는 별', [XR5, Y5 + .3, 0], 3.2, '아주 무거우면 전자도 못 버텨서 계속 쭈그러들어요', null, { loop: [3.6, 9.6], slow: .5 }]],
  };
  draw.cam = { 1: [[6.2, 1], [8.8, -1]], 2: [[5.2, 0], [9.4, -1]], 3: [[1.2, 0], [4.3, -1], [8.2, 0], [10.4, -1]], 0: [[1.2, 0], [4.3, -1], [8.2, 0], [10.4, -1]], 4: [[5.2, 0], [8.3, -1]], 5: [[3.8, 1], [10.4, -1]] };
  return draw;
};
